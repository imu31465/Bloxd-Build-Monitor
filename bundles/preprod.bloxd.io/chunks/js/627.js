export const id = 627;
export const ids = [627];
export const modules = {
  54707: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => xj,
      h: () => Yj,
      j: () => Jj,
      m: () => KF,
      q: () => fj,
      u: () => zF,
      x: () => gj
    });
    var HF = pF(54709),
      oF = pF(54715),
      vF = pF(54734);
    class WF {
      constructor(FF, jF, pF, HF) {
        this.state = FF, this.pos = jF, this.explicit = pF, this.view = HF, this.abortListeners = [], this.abortOnDocChange = !1
      }
      tokenBefore(FF) {
        let jF = (0, vF.lb)(this.state).resolveInner(this.pos, -1);
        for (; jF && FF.indexOf(jF.name) < 0;) jF = jF.parent;
        return jF ? {
          from: jF.from,
          to: this.pos,
          text: this.state.sliceDoc(jF.from, this.pos),
          type: jF.type
        } : null
      }
      matchBefore(FF) {
        let jF = this.state.doc.lineAt(this.pos),
          pF = Math.max(jF.from, this.pos - 250),
          HF = jF.text.slice(pF - jF.from, this.pos - jF.from),
          oF = HF.search(gF(FF, !1));
        return oF < 0 ? null : {
          from: pF + oF,
          to: this.pos,
          text: HF.slice(oF)
        }
      }
      get aborted() {
        return null == this.abortListeners
      }
      addEventListener(FF, jF, pF) {
        "abort" == FF && this.abortListeners && (this.abortListeners.push(jF), pF && pF.onDocChange && (this.abortOnDocChange = !0))
      }
    }

    function tF(FF) {
      let jF = Object.keys(FF).join(""),
        pF = /\w/.test(jF);
      return pF && (jF = jF.replace(/\w/g, "")), `[${pF?"\\w":""}${jF.replace(/[^\w\s]/g,"\\$&")}]`
    }

    function KF(FF) {
      let jF = FF.map((FF => "string" == typeof FF ? {
          label: FF
        } : FF)),
        [pF, HF] = jF.every((FF => /^\w+$/.test(FF.label))) ? [/\w*$/, /\w+$/] : function(FF) {
          let jF = Object.create(null),
            pF = Object.create(null);
          for (let {
              label: oF
            }
            of FF) {
            jF[oF[0]] = !0;
            for (let FF = 1; FF < oF.length; FF++) pF[oF[FF]] = !0
          }
          let HF = tF(jF) + tF(pF) + "*$";
          return [new RegExp("^" + HF), new RegExp(HF)]
        }(jF);
      return FF => {
        let oF = FF.matchBefore(HF);
        return oF || FF.explicit ? {
          from: oF ? oF.from : FF.pos,
          options: jF,
          validFor: pF
        } : null
      }
    }

    function zF(FF, jF) {
      return pF => {
        for (let jF = (0, vF.lb)(pF.state).resolveInner(pF.pos, -1); jF; jF = jF.parent) {
          if (FF.indexOf(jF.name) > -1) return null;
          if (jF.type.isTop) break
        }
        return jF(pF)
      }
    }
    class CF {
      constructor(FF, jF, pF, HF) {
        this.completion = FF, this.source = jF, this.match = pF, this.score = HF
      }
    }

    function qF(FF) {
      return FF.selection.main.from
    }

    function gF(FF, jF) {
      var pF;
      let {
        source: HF
      } = FF, oF = jF && "^" != HF[0], vF = "$" != HF[HF.length - 1];
      return oF || vF ? new RegExp(`${oF?"^":""}(?:${HF})${vF?"$":""}`, null !== (pF = FF.flags) && void 0 !== pF ? pF : FF.ignoreCase ? "i" : "") : FF
    }
    const iF = HF.b.define();

    function lF(FF, jF, pF, oF) {
      let {
        main: vF
      } = FF.selection, WF = pF - vF.from, tF = oF - vF.from;
      return {
        ...FF.changeByRange((KF => {
          if (KF != vF && pF != oF && FF.sliceDoc(KF.from + WF, KF.from + tF) != FF.sliceDoc(pF, oF)) return {
            range: KF
          };
          let zF = FF.toText(jF);
          return {
            changes: {
              from: KF.from + WF,
              to: oF == vF.from ? KF.to : KF.from + tF,
              insert: zF
            },
            range: HF.l.cursor(KF.from + WF + zF.length)
          }
        })),
        scrollIntoView: !0,
        userEvent: "input.complete"
      }
    }
    const sF = new WeakMap;

    function ZF(FF) {
      if (!Array.isArray(FF)) return FF;
      let jF = sF.get(FF);
      return jF || sF.set(FF, jF = KF(FF)), jF
    }
    const yF = HF.D.define(),
      JF = HF.D.define();
    class RF {
      constructor(FF) {
        this.pattern = FF, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
        for (let jF = 0; jF < FF.length;) {
          let pF = (0, HF.P)(FF, jF),
            oF = (0, HF.R)(pF);
          this.chars.push(pF);
          let vF = FF.slice(jF, jF + oF),
            WF = vF.toUpperCase();
          this.folded.push((0, HF.P)(WF == vF ? vF.toLowerCase() : WF, 0)), jF += oF
        }
        this.astral = FF.length != this.chars.length
      }
      ret(FF, jF) {
        return this.score = FF, this.matched = jF, this
      }
      match(FF) {
        if (0 == this.pattern.length) return this.ret(-100, []);
        if (FF.length < this.pattern.length) return null;
        let {
          chars: jF,
          folded: pF,
          any: oF,
          precise: vF,
          byWord: WF
        } = this;
        if (1 == jF.length) {
          let oF = (0, HF.P)(FF, 0),
            vF = (0, HF.R)(oF),
            WF = vF == FF.length ? 0 : -100;
          if (oF == jF[0]);
          else {
            if (oF != pF[0]) return null;
            WF += -200
          }
          return this.ret(WF, [0, vF])
        }
        let tF = FF.indexOf(this.pattern);
        if (0 == tF) return this.ret(FF.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
        let KF = jF.length,
          zF = 0;
        if (tF < 0) {
          for (let vF = 0, WF = Math.min(FF.length, 200); vF < WF && zF < KF;) {
            let WF = (0, HF.P)(FF, vF);
            WF != jF[zF] && WF != pF[zF] || (oF[zF++] = vF), vF += (0, HF.R)(WF)
          }
          if (zF < KF) return null
        }
        let CF = 0,
          qF = 0,
          gF = !1,
          iF = 0,
          lF = -1,
          sF = -1,
          ZF = /[a-z]/.test(FF),
          yF = !0;
        for (let JF = 0, RF = Math.min(FF.length, 200), DF = 0; JF < RF && qF < KF;) {
          let oF = (0, HF.P)(FF, JF);
          tF < 0 && (CF < KF && oF == jF[CF] && (vF[CF++] = JF), iF < KF && (oF == jF[iF] || oF == pF[iF] ? (0 == iF && (lF = JF), sF = JF + 1, iF++) : iF = 0));
          let zF, RF = oF < 255 ? oF >= 48 && oF <= 57 || oF >= 97 && oF <= 122 ? 2 : oF >= 65 && oF <= 90 ? 1 : 0 : (zF = (0, HF.$)(oF)) != zF.toLowerCase() ? 1 : zF != zF.toUpperCase() ? 2 : 0;
          (!JF || 1 == RF && ZF || 0 == DF && 0 != RF) && (jF[qF] == oF || pF[qF] == oF && (gF = !0) ? WF[qF++] = JF : WF.length && (yF = !1)), DF = RF, JF += (0, HF.R)(oF)
        }
        return qF == KF && 0 == WF[0] && yF ? this.result((gF ? -200 : 0) - 100, WF, FF) : iF == KF && 0 == lF ? this.ret(-200 - FF.length + (sF == FF.length ? 0 : -100), [0, sF]) : tF > -1 ? this.ret(-700 - FF.length, [tF, tF + this.pattern.length]) : iF == KF ? this.ret(-900 - FF.length, [lF, sF]) : qF == KF ? this.result((gF ? -200 : 0) - 100 - 700 + (yF ? 0 : -1100), WF, FF) : 2 == jF.length ? null : this.result((oF[0] ? -700 : 0) - 200 - 1100, oF, FF)
      }
      result(FF, jF, pF) {
        let oF = [],
          vF = 0;
        for (let WF of jF) {
          let FF = WF + (this.astral ? (0, HF.R)((0, HF.P)(pF, WF)) : 1);
          vF && oF[vF - 1] == WF ? oF[vF - 1] = FF : (oF[vF++] = WF, oF[vF++] = FF)
        }
        return this.ret(FF - pF.length, oF)
      }
    }
    class DF {
      constructor(FF) {
        this.pattern = FF, this.matched = [], this.score = 0, this.folded = FF.toLowerCase()
      }
      match(FF) {
        if (FF.length < this.pattern.length) return null;
        let jF = FF.slice(0, this.pattern.length),
          pF = jF == this.pattern ? 0 : jF.toLowerCase() == this.folded ? -200 : null;
        return null == pF ? null : (this.matched = [0, jF.length], this.score = pF + (FF.length == this.pattern.length ? 0 : -100), this)
      }
    }
    const hF = HF.r.define({
      combine: FF => (0, HF.S)(FF, {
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
        positionInfo: OF,
        filterStrict: !1,
        compareCompletions: (FF, jF) => (FF.sortText || FF.label).localeCompare(jF.sortText || jF.label),
        interactionDelay: 75,
        updateSyncTime: 100
      }, {
        defaultKeymap: (FF, jF) => FF && jF,
        closeOnBlur: (FF, jF) => FF && jF,
        icons: (FF, jF) => FF && jF,
        tooltipClass: (FF, jF) => pF => bF(FF(pF), jF(pF)),
        optionClass: (FF, jF) => pF => bF(FF(pF), jF(pF)),
        addToOptions: (FF, jF) => FF.concat(jF),
        filterStrict: (FF, jF) => FF || jF
      })
    });

    function bF(FF, jF) {
      return FF ? jF ? FF + " " + jF : FF : jF
    }

    function OF(FF, jF, pF, HF, vF, WF) {
      let tF, KF, zF = FF.textDirection == oF.i.RTL,
        CF = zF,
        qF = !1,
        gF = "top",
        iF = jF.left - vF.left,
        lF = vF.right - jF.right,
        sF = HF.right - HF.left,
        ZF = HF.bottom - HF.top;
      if (CF && iF < Math.min(sF, lF) ? CF = !1 : !CF && lF < Math.min(sF, iF) && (CF = !0), sF <= (CF ? iF : lF)) tF = Math.max(vF.top, Math.min(pF.top, vF.bottom - ZF)) - jF.top, KF = Math.min(400, CF ? iF : lF);
      else {
        qF = !0, KF = Math.min(400, (zF ? jF.right : vF.right - jF.left) - 30);
        let FF = vF.bottom - jF.bottom;
        FF >= ZF || FF > jF.top ? tF = pF.bottom - jF.top : (gF = "bottom", tF = jF.bottom - pF.top)
      }
      return {
        style: `${gF}: ${tF/((jF.bottom-jF.top)/WF.offsetHeight)}px; max-width: ${KF/((jF.right-jF.left)/WF.offsetWidth)}px`,
        class: "cm-completionInfo-" + (qF ? zF ? "left-narrow" : "right-narrow" : CF ? "left" : "right")
      }
    }
    const YF = HF.D.define();

    function XF(FF, jF, pF) {
      if (FF <= pF) return {
        from: 0,
        to: FF
      };
      if (jF < 0 && (jF = 0), jF <= FF >> 1) {
        let FF = Math.floor(jF / pF);
        return {
          from: FF * pF,
          to: (FF + 1) * pF
        }
      }
      let HF = Math.floor((FF - jF) / pF);
      return {
        from: FF - (HF + 1) * pF,
        to: FF - HF * pF
      }
    }
    class QF {
      constructor(FF, jF, pF) {
        this.view = FF, this.stateField = jF, this.applyCompletion = pF, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
          read: () => this.measureInfo(),
          write: FF => this.placeInfo(FF),
          key: this
        }, this.space = null, this.currentClass = "";
        let HF = FF.state.field(jF),
          {
            options: oF,
            selected: vF
          } = HF.open,
          WF = FF.state.facet(hF);
        this.optionContent = function(FF) {
          let jF = FF.addToOptions.slice();
          return FF.icons && jF.push({
            render(FF) {
              let jF = document.createElement("div");
              return jF.classList.add("cm-completionIcon"), FF.type && jF.classList.add(...FF.type.split(/\s+/g).map((FF => "cm-completionIcon-" + FF))), jF.setAttribute("aria-hidden", "true"), jF
            },
            position: 20
          }), jF.push({
            render(FF, jF, pF, HF) {
              let oF = document.createElement("span");
              oF.className = "cm-completionLabel";
              let vF = FF.displayLabel || FF.label,
                WF = 0;
              for (let tF = 0; tF < HF.length;) {
                let FF = HF[tF++],
                  jF = HF[tF++];
                FF > WF && oF.appendChild(document.createTextNode(vF.slice(WF, FF)));
                let pF = oF.appendChild(document.createElement("span"));
                pF.appendChild(document.createTextNode(vF.slice(FF, jF))), pF.className = "cm-completionMatchedText", WF = jF
              }
              return WF < vF.length && oF.appendChild(document.createTextNode(vF.slice(WF))), oF
            },
            position: 50
          }, {
            render(FF) {
              if (!FF.detail) return null;
              let jF = document.createElement("span");
              return jF.className = "cm-completionDetail", jF.textContent = FF.detail, jF
            },
            position: 80
          }), jF.sort(((FF, jF) => FF.position - jF.position)).map((FF => FF.render))
        }(WF), this.optionClass = WF.optionClass, this.tooltipClass = WF.tooltipClass, this.range = XF(oF.length, vF, WF.maxRenderedOptions), this.dom = document.createElement("div"), this.dom.className = "cm-tooltip-autocomplete", this.updateTooltipClass(FF.state), this.dom.addEventListener("mousedown", (pF => {
          let {
            options: HF
          } = FF.state.field(jF).open;
          for (let jF, oF = pF.target; oF && oF != this.dom; oF = oF.parentNode)
            if ("LI" == oF.nodeName && (jF = /-(\d+)$/.exec(oF.id)) && +jF[1] < HF.length) return this.applyCompletion(FF, HF[+jF[1]]), void pF.preventDefault();
          if (pF.target == this.list) {
            let jF = this.list.classList.contains("cm-completionListIncompleteTop") && pF.clientY < this.list.firstChild.getBoundingClientRect().top ? this.range.from - 1 : this.list.classList.contains("cm-completionListIncompleteBottom") && pF.clientY > this.list.lastChild.getBoundingClientRect().bottom ? this.range.to : null;
            null != jF && (FF.dispatch({
              effects: YF.of(jF)
            }), pF.preventDefault())
          }
        })), this.dom.addEventListener("focusout", (jF => {
          let pF = FF.state.field(this.stateField, !1);
          pF && pF.tooltip && FF.state.facet(hF).closeOnBlur && jF.relatedTarget != FF.contentDOM && FF.dispatch({
            effects: JF.of(null)
          })
        })), this.showOptions(oF, HF.id)
      }
      mount() {
        this.updateSel()
      }
      showOptions(FF, jF) {
        this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(FF, jF, this.range)), this.list.addEventListener("scroll", (() => {
          this.info && this.view.requestMeasure(this.placeInfoReq)
        }))
      }
      update(FF) {
        var jF;
        let pF = FF.state.field(this.stateField),
          HF = FF.startState.field(this.stateField);
        if (this.updateTooltipClass(FF.state), pF != HF) {
          let {
            options: oF,
            selected: vF,
            disabled: WF
          } = pF.open;
          HF.open && HF.open.options == oF || (this.range = XF(oF.length, vF, FF.state.facet(hF).maxRenderedOptions), this.showOptions(oF, pF.id)), this.updateSel(), WF != (null === (jF = HF.open) || void 0 === jF ? void 0 : jF.disabled) && this.dom.classList.toggle("cm-tooltip-autocomplete-disabled", !!WF)
        }
      }
      updateTooltipClass(FF) {
        let jF = this.tooltipClass(FF);
        if (jF != this.currentClass) {
          for (let FF of this.currentClass.split(" ")) FF && this.dom.classList.remove(FF);
          for (let FF of jF.split(" ")) FF && this.dom.classList.add(FF);
          this.currentClass = jF
        }
      }
      positioned(FF) {
        this.space = FF, this.info && this.view.requestMeasure(this.placeInfoReq)
      }
      updateSel() {
        let FF = this.view.state.field(this.stateField),
          jF = FF.open;
        (jF.selected > -1 && jF.selected < this.range.from || jF.selected >= this.range.to) && (this.range = XF(jF.options.length, jF.selected, this.view.state.facet(hF).maxRenderedOptions), this.showOptions(jF.options, FF.id));
        let pF = this.updateSelectedOption(jF.selected);
        if (pF) {
          this.destroyInfo();
          let {
            completion: HF
          } = jF.options[jF.selected], {
            info: vF
          } = HF;
          if (!vF) return;
          let WF = "string" === typeof vF ? document.createTextNode(vF) : vF(HF);
          if (!WF) return;
          "then" in WF ? WF.then((jF => {
            jF && this.view.state.field(this.stateField, !1) == FF && this.addInfoPane(jF, HF)
          })).catch((FF => (0, oF.$)(this.view.state, FF, "completion info"))) : (this.addInfoPane(WF, HF), pF.setAttribute("aria-describedby", this.info.id))
        }
      }
      addInfoPane(FF, jF) {
        this.destroyInfo();
        let pF = this.info = document.createElement("div");
        if (pF.className = "cm-tooltip cm-completionInfo", pF.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != FF.nodeType) pF.appendChild(FF), this.infoDestroy = null;
        else {
          let {
            dom: jF,
            destroy: HF
          } = FF;
          pF.appendChild(jF), this.infoDestroy = HF || null
        }
        this.dom.appendChild(pF), this.view.requestMeasure(this.placeInfoReq)
      }
      updateSelectedOption(FF) {
        let jF = null;
        for (let pF = this.list.firstChild, HF = this.range.from; pF; pF = pF.nextSibling, HF++) "LI" == pF.nodeName && pF.id ? HF == FF ? pF.hasAttribute("aria-selected") || (pF.setAttribute("aria-selected", "true"), jF = pF) : pF.hasAttribute("aria-selected") && (pF.removeAttribute("aria-selected"), pF.removeAttribute("aria-describedby")) : HF--;
        return jF && function(FF, jF) {
          let pF = FF.getBoundingClientRect(),
            HF = jF.getBoundingClientRect(),
            oF = pF.height / FF.offsetHeight;
          HF.top < pF.top ? FF.scrollTop -= (pF.top - HF.top) / oF : HF.bottom > pF.bottom && (FF.scrollTop += (HF.bottom - pF.bottom) / oF)
        }(this.list, jF), jF
      }
      measureInfo() {
        let FF = this.dom.querySelector("[aria-selected]");
        if (!FF || !this.info) return null;
        let jF = this.dom.getBoundingClientRect(),
          pF = this.info.getBoundingClientRect(),
          HF = FF.getBoundingClientRect(),
          oF = this.space;
        if (!oF) {
          let FF = this.dom.ownerDocument.documentElement;
          oF = {
            left: 0,
            top: 0,
            right: FF.clientWidth,
            bottom: FF.clientHeight
          }
        }
        return HF.top > Math.min(oF.bottom, jF.bottom) - 10 || HF.bottom < Math.max(oF.top, jF.top) + 10 ? null : this.view.state.facet(hF).positionInfo(this.view, jF, HF, pF, oF, this.dom)
      }
      placeInfo(FF) {
        this.info && (FF ? (FF.style && (this.info.style.cssText = FF.style), this.info.className = "cm-tooltip cm-completionInfo " + (FF.class || "")) : this.info.style.cssText = "top: -1e6px")
      }
      createListBox(FF, jF, pF) {
        const HF = document.createElement("ul");
        HF.id = jF, HF.setAttribute("role", "listbox"), HF.setAttribute("aria-expanded", "true"), HF.setAttribute("aria-label", this.view.state.phrase("Completions")), HF.addEventListener("mousedown", (FF => {
          FF.target == HF && FF.preventDefault()
        }));
        let oF = null;
        for (let vF = pF.from; vF < pF.to; vF++) {
          let {
            completion: WF,
            match: tF
          } = FF[vF], {
            section: KF
          } = WF;
          if (KF) {
            let FF = "string" == typeof KF ? KF : KF.name;
            if (FF != oF && (vF > pF.from || 0 == pF.from))
              if (oF = FF, "string" != typeof KF && KF.header) HF.appendChild(KF.header(KF));
              else {
                HF.appendChild(document.createElement("completion-section")).textContent = FF
              }
          }
          const zF = HF.appendChild(document.createElement("li"));
          zF.id = jF + "-" + vF, zF.setAttribute("role", "option");
          let CF = this.optionClass(WF);
          CF && (zF.className = CF);
          for (let FF of this.optionContent) {
            let jF = FF(WF, this.view.state, this.view, tF);
            jF && zF.appendChild(jF)
          }
        }
        return pF.from && HF.classList.add("cm-completionListIncompleteTop"), pF.to < FF.length && HF.classList.add("cm-completionListIncompleteBottom"), HF
      }
      destroyInfo() {
        this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
      }
      destroy() {
        this.destroyInfo()
      }
    }

    function mF(FF, jF) {
      return pF => new QF(pF, FF, jF)
    }

    function IF(FF) {
      return 100 * (FF.boost || 0) + (FF.apply ? 10 : 0) + (FF.info ? 5 : 0) + (FF.type ? 1 : 0)
    }
    class MF {
      constructor(FF, jF, pF, HF, oF, vF) {
        this.options = FF, this.attrs = jF, this.tooltip = pF, this.timestamp = HF, this.selected = oF, this.disabled = vF
      }
      setSelected(FF, jF) {
        return FF == this.selected || FF >= this.options.length ? this : new MF(this.options, fF(jF, FF), this.tooltip, this.timestamp, FF, this.disabled)
      }
      static build(FF, jF, pF, HF, oF, vF) {
        if (HF && !vF && FF.some((FF => FF.isPending))) return HF.setDisabled();
        let WF = function(FF, jF) {
          let pF = [],
            HF = null,
            oF = null,
            vF = FF => {
              pF.push(FF);
              let {
                section: jF
              } = FF.completion;
              if (jF) {
                HF || (HF = []);
                let FF = "string" == typeof jF ? jF : jF.name;
                HF.some((jF => jF.name == FF)) || HF.push("string" == typeof jF ? {
                  name: FF
                } : jF)
              }
            },
            WF = jF.facet(hF);
          for (let qF of FF)
            if (qF.hasResult()) {
              let FF = qF.result.getMatch;
              if (!1 === qF.result.filter)
                for (let jF of qF.result.options) vF(new CF(jF, qF.source, FF ? FF(jF) : [], 1e9 - pF.length));
              else {
                let pF, HF = jF.sliceDoc(qF.from, qF.to),
                  tF = WF.filterStrict ? new DF(HF) : new RF(HF);
                for (let jF of qF.result.options)
                  if (pF = tF.match(jF.label)) {
                    let HF = jF.displayLabel ? FF ? FF(jF, pF.matched) : [] : pF.matched,
                      WF = pF.score + (jF.boost || 0);
                    if (vF(new CF(jF, qF.source, HF, WF)), "object" == typeof jF.section && "dynamic" === jF.section.rank) {
                      let {
                        name: FF
                      } = jF.section;
                      oF || (oF = Object.create(null)), oF[FF] = Math.max(WF, oF[FF] || -1e9)
                    }
                  }
              }
            } if (HF) {
            let FF = Object.create(null),
              jF = 0,
              vF = (FF, jF) => ("dynamic" === FF.rank && "dynamic" === jF.rank ? oF[jF.name] - oF[FF.name] : 0) || ("number" == typeof FF.rank ? FF.rank : 1e9) - ("number" == typeof jF.rank ? jF.rank : 1e9) || (FF.name < jF.name ? -1 : 1);
            for (let pF of HF.sort(vF)) jF -= 1e5, FF[pF.name] = jF;
            for (let HF of pF) {
              let {
                section: jF
              } = HF.completion;
              jF && (HF.score += FF["string" == typeof jF ? jF : jF.name])
            }
          }
          let tF = [],
            KF = null,
            zF = WF.compareCompletions;
          for (let CF of pF.sort(((FF, jF) => jF.score - FF.score || zF(FF.completion, jF.completion)))) {
            let FF = CF.completion;
            !KF || KF.label != FF.label || KF.detail != FF.detail || null != KF.type && null != FF.type && KF.type != FF.type || KF.apply != FF.apply || KF.boost != FF.boost ? tF.push(CF) : IF(CF.completion) > IF(KF) && (tF[tF.length - 1] = CF), KF = CF.completion
          }
          return tF
        }(FF, jF);
        if (!WF.length) return HF && FF.some((FF => FF.isPending)) ? HF.setDisabled() : null;
        let tF = jF.facet(hF).selectOnOpen ? 0 : -1;
        if (HF && HF.selected != tF && -1 != HF.selected) {
          let FF = HF.options[HF.selected].completion;
          for (let jF = 0; jF < WF.length; jF++)
            if (WF[jF].completion == FF) {
              tF = jF;
              break
            }
        }
        return new MF(WF, fF(pF, tF), {
          pos: FF.reduce(((FF, jF) => jF.hasResult() ? Math.min(FF, jF.from) : FF), 1e8),
          create: UF,
          above: oF.aboveCursor
        }, HF ? HF.timestamp : Date.now(), tF, !1)
      }
      map(FF) {
        return new MF(this.options, this.attrs, {
          ...this.tooltip,
          pos: FF.mapPos(this.tooltip.pos)
        }, this.timestamp, this.selected, this.disabled)
      }
      setDisabled() {
        return new MF(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
      }
    }
    class TF {
      constructor(FF, jF, pF) {
        this.active = FF, this.id = jF, this.open = pF
      }
      static start() {
        return new TF(aF, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
      }
      update(FF) {
        let {
          state: jF
        } = FF, pF = jF.facet(hF), HF = (pF.override || jF.languageDataAt("autocomplete", qF(jF)).map(ZF)).map((jF => (this.active.find((FF => FF.source == jF)) || new EF(jF, this.active.some((FF => 0 != FF.state)) ? 1 : 0)).update(FF, pF)));
        HF.length == this.active.length && HF.every(((FF, jF) => FF == this.active[jF])) && (HF = this.active);
        let oF = this.open,
          vF = FF.effects.some((FF => FF.is(nF)));
        oF && FF.docChanged && (oF = oF.map(FF.changes)), FF.selection || HF.some((jF => jF.hasResult() && FF.changes.touchesRange(jF.from, jF.to))) || ! function(FF, jF) {
          if (FF == jF) return !0;
          for (let pF = 0, HF = 0;;) {
            for (; pF < FF.length && !FF[pF].hasResult();) pF++;
            for (; HF < jF.length && !jF[HF].hasResult();) HF++;
            let oF = pF == FF.length,
              vF = HF == jF.length;
            if (oF || vF) return oF == vF;
            if (FF[pF++].result != jF[HF++].result) return !1
          }
        }(HF, this.active) || vF ? oF = MF.build(HF, jF, this.id, oF, pF, vF) : oF && oF.disabled && !HF.some((FF => FF.isPending)) && (oF = null), !oF && HF.every((FF => !FF.isPending)) && HF.some((FF => FF.hasResult())) && (HF = HF.map((FF => FF.hasResult() ? new EF(FF.source, 0) : FF)));
        for (let WF of FF.effects) WF.is(YF) && (oF = oF && oF.setSelected(WF.value, this.id));
        return HF == this.active && oF == this.open ? this : new TF(HF, this.id, oF)
      }
      get tooltip() {
        return this.open ? this.open.tooltip : null
      }
      get attrs() {
        return this.open ? this.open.attrs : this.active.length ? LF : xF
      }
    }
    const LF = {
        "aria-autocomplete": "list"
      },
      xF = {};

    function fF(FF, jF) {
      let pF = {
        "aria-autocomplete": "list",
        "aria-haspopup": "listbox",
        "aria-controls": FF
      };
      return jF > -1 && (pF["aria-activedescendant"] = FF + "-" + jF), pF
    }
    const aF = [];

    function VF(FF, jF) {
      if (FF.isUserEvent("input.complete")) {
        let pF = FF.annotation(iF);
        if (pF && jF.activateOnCompletion(pF)) return 12
      }
      let pF = FF.isUserEvent("input.type");
      return pF && jF.activateOnTyping ? 5 : pF ? 1 : FF.isUserEvent("delete.backward") ? 2 : FF.selection ? 8 : FF.docChanged ? 16 : 0
    }
    class EF {
      constructor(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.source = FF, this.state = jF, this.explicit = pF
      }
      hasResult() {
        return !1
      }
      get isPending() {
        return 1 == this.state
      }
      update(FF, jF) {
        let pF = VF(FF, jF),
          HF = this;
        (8 & pF || 16 & pF && this.touches(FF)) && (HF = new EF(HF.source, 0)), 4 & pF && 0 == HF.state && (HF = new EF(this.source, 1)), HF = HF.updateFor(FF, pF);
        for (let oF of FF.effects)
          if (oF.is(yF)) HF = new EF(HF.source, 1, oF.value);
          else if (oF.is(JF)) HF = new EF(HF.source, 0);
        else if (oF.is(nF))
          for (let FF of oF.value) FF.source == HF.source && (HF = FF);
        return HF
      }
      updateFor(FF, jF) {
        return this.map(FF.changes)
      }
      map(FF) {
        return this
      }
      touches(FF) {
        return FF.changes.touchesRange(qF(FF.state))
      }
    }
    class dF extends EF {
      constructor(FF, jF, pF, HF, oF, vF) {
        super(FF, 3, jF), this.limit = pF, this.result = HF, this.from = oF, this.to = vF
      }
      hasResult() {
        return !0
      }
      updateFor(FF, jF) {
        var pF;
        if (!(3 & jF)) return this.map(FF.changes);
        let HF = this.result;
        HF.map && !FF.changes.empty && (HF = HF.map(HF, FF.changes));
        let oF = FF.changes.mapPos(this.from),
          vF = FF.changes.mapPos(this.to, 1),
          tF = qF(FF.state);
        if (tF > vF || !HF || 2 & jF && (qF(FF.startState) == this.from || tF < this.limit)) return new EF(this.source, 4 & jF ? 1 : 0);
        let KF = FF.changes.mapPos(this.limit);
        return function(FF, jF, pF, HF) {
          if (!FF) return !1;
          let oF = jF.sliceDoc(pF, HF);
          return "function" == typeof FF ? FF(oF, pF, HF, jF) : gF(FF, !0).test(oF)
        }(HF.validFor, FF.state, oF, vF) ? new dF(this.source, this.explicit, KF, HF, oF, vF) : HF.update && (HF = HF.update(HF, oF, vF, new WF(FF.state, tF, !1))) ? new dF(this.source, this.explicit, KF, HF, HF.from, null !== (pF = HF.to) && void 0 !== pF ? pF : qF(FF.state)) : new EF(this.source, 1, this.explicit)
      }
      map(FF) {
        if (FF.empty) return this;
        return (this.result.map ? this.result.map(this.result, FF) : this.result) ? new dF(this.source, this.explicit, FF.mapPos(this.limit), this.result, FF.mapPos(this.from), FF.mapPos(this.to, 1)) : new EF(this.source, 0)
      }
      touches(FF) {
        return FF.changes.touchesRange(this.from, this.to)
      }
    }
    const nF = HF.D.define({
        map: (FF, jF) => FF.map((FF => FF.map(jF)))
      }),
      BF = HF.H.define({
        create: () => TF.start(),
        update: (FF, jF) => FF.update(jF),
        provide: FF => [oF.pb.from(FF, (FF => FF.tooltip)), oF.j.contentAttributes.from(FF, (FF => FF.attrs))]
      });

    function AF(FF, jF) {
      const pF = jF.completion.apply || jF.completion.label;
      let HF = FF.state.field(BF).active.find((FF => FF.source == jF.source));
      return HF instanceof dF && ("string" == typeof pF ? FF.dispatch({
        ...lF(FF.state, pF, HF.from, HF.to),
        annotations: iF.of(jF.completion)
      }) : pF(FF, jF.completion, HF.from, HF.to), !0)
    }
    const UF = mF(BF, AF);

    function eF(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
      return pF => {
        let HF = pF.state.field(BF, !1);
        if (!HF || !HF.open || HF.open.disabled || Date.now() - HF.open.timestamp < pF.state.facet(hF).interactionDelay) return !1;
        let vF, WF = 1;
        "page" == jF && (vF = (0, oF.E)(pF, HF.open.tooltip)) && (WF = Math.max(2, Math.floor(vF.dom.offsetHeight / vF.dom.querySelector("li").offsetHeight) - 1));
        let {
          length: tF
        } = HF.open.options, KF = HF.open.selected > -1 ? HF.open.selected + WF * (FF ? 1 : -1) : FF ? 0 : tF - 1;
        return KF < 0 ? KF = "page" == jF ? 0 : tF - 1 : KF >= tF && (KF = "page" == jF ? tF - 1 : 0), pF.dispatch({
          effects: YF.of(KF)
        }), !0
      }
    }
    const GF = FF => !!FF.state.field(BF, !1) && (FF.dispatch({
      effects: yF.of(!0)
    }), !0);
    class SF {
      constructor(FF, jF) {
        this.active = FF, this.context = jF, this.time = Date.now(), this.updates = [], this.done = void 0
      }
    }
    const wF = oF.q.fromClass(class {
        constructor(FF) {
          this.view = FF, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = !1, this.composing = 0;
          for (let jF of FF.state.field(BF).active) jF.isPending && this.startQuery(jF)
        }
        update(FF) {
          let jF = FF.state.field(BF),
            pF = FF.state.facet(hF);
          if (!FF.selectionSet && !FF.docChanged && FF.startState.field(BF) == jF) return;
          let HF = FF.transactions.some((FF => {
            let jF = VF(FF, pF);
            return 8 & jF || (FF.selection || FF.docChanged) && !(3 & jF)
          }));
          for (let tF = 0; tF < this.running.length; tF++) {
            let jF = this.running[tF];
            if (HF || jF.context.abortOnDocChange && FF.docChanged || jF.updates.length + FF.transactions.length > 50 && Date.now() - jF.time > 1e3) {
              for (let FF of jF.context.abortListeners) try {
                FF()
              } catch (WF) {
                (0, oF.$)(this.view.state, WF)
              }
              jF.context.abortListeners = null, this.running.splice(tF--, 1)
            } else jF.updates.push(...FF.transactions)
          }
          this.debounceUpdate > -1 && clearTimeout(this.debounceUpdate), FF.transactions.some((FF => FF.effects.some((FF => FF.is(yF))))) && (this.pendingStart = !0);
          let vF = this.pendingStart ? 50 : pF.activateOnTypingDelay;
          if (this.debounceUpdate = jF.active.some((FF => FF.isPending && !this.running.some((jF => jF.active.source == FF.source)))) ? setTimeout((() => this.startUpdate()), vF) : -1, 0 != this.composing)
            for (let oF of FF.transactions) oF.isUserEvent("input.type") ? this.composing = 2 : 2 == this.composing && oF.selection && (this.composing = 3)
        }
        startUpdate() {
          this.debounceUpdate = -1, this.pendingStart = !1;
          let {
            state: FF
          } = this.view, jF = FF.field(BF);
          for (let pF of jF.active) pF.isPending && !this.running.some((FF => FF.active.source == pF.source)) && this.startQuery(pF);
          this.running.length && jF.open && jF.open.disabled && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(hF).updateSyncTime))
        }
        startQuery(FF) {
          let {
            state: jF
          } = this.view, pF = qF(jF), HF = new WF(jF, pF, FF.explicit, this.view), vF = new SF(FF, HF);
          this.running.push(vF), Promise.resolve(FF.source(HF)).then((FF => {
            vF.context.aborted || (vF.done = FF || null, this.scheduleAccept())
          }), (FF => {
            this.view.dispatch({
              effects: JF.of(null)
            }), (0, oF.$)(this.view.state, FF)
          }))
        }
        scheduleAccept() {
          this.running.every((FF => void 0 !== FF.done)) ? this.accept() : this.debounceAccept < 0 && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(hF).updateSyncTime))
        }
        accept() {
          var FF;
          this.debounceAccept > -1 && clearTimeout(this.debounceAccept), this.debounceAccept = -1;
          let jF = [],
            pF = this.view.state.facet(hF),
            HF = this.view.state.field(BF);
          for (let oF = 0; oF < this.running.length; oF++) {
            let vF = this.running[oF];
            if (void 0 === vF.done) continue;
            if (this.running.splice(oF--, 1), vF.done) {
              let HF = qF(vF.updates.length ? vF.updates[0].startState : this.view.state),
                oF = Math.min(HF, vF.done.from + (vF.active.explicit ? 0 : 1)),
                WF = new dF(vF.active.source, vF.active.explicit, oF, vF.done, vF.done.from, null !== (FF = vF.done.to) && void 0 !== FF ? FF : HF);
              for (let FF of vF.updates) WF = WF.update(FF, pF);
              if (WF.hasResult()) {
                jF.push(WF);
                continue
              }
            }
            let WF = HF.active.find((FF => FF.source == vF.active.source));
            if (WF && WF.isPending)
              if (null == vF.done) {
                let FF = new EF(vF.active.source, 0);
                for (let jF of vF.updates) FF = FF.update(jF, pF);
                FF.isPending || jF.push(FF)
              } else this.startQuery(WF)
          }(jF.length || HF.open && HF.open.disabled) && this.view.dispatch({
            effects: nF.of(jF)
          })
        }
      }, {
        eventHandlers: {
          blur(FF) {
            let jF = this.view.state.field(BF, !1);
            if (jF && jF.tooltip && this.view.state.facet(hF).closeOnBlur) {
              let pF = jF.open && (0, oF.E)(this.view, jF.open.tooltip);
              pF && pF.dom.contains(FF.relatedTarget) || setTimeout((() => this.view.dispatch({
                effects: JF.of(null)
              })), 10)
            }
          },
          compositionstart() {
            this.composing = 1
          },
          compositionend() {
            3 == this.composing && setTimeout((() => this.view.dispatch({
              effects: yF.of(!1)
            })), 20), this.composing = 0
          }
        }
      }),
      cF = "object" == typeof navigator && /Win/.test(navigator.platform),
      uF = HF.v.highest(oF.j.domEventHandlers({
        keydown(FF, jF) {
          let pF = jF.state.field(BF, !1);
          if (!pF || !pF.open || pF.open.disabled || pF.open.selected < 0 || FF.key.length > 1 || FF.ctrlKey && (!cF || !FF.altKey) || FF.metaKey) return !1;
          let HF = pF.open.options[pF.open.selected],
            oF = pF.active.find((FF => FF.source == HF.source)),
            vF = HF.completion.commitCharacters || oF.result.commitCharacters;
          return vF && vF.indexOf(FF.key) > -1 && AF(jF, HF), !1
        }
      })),
      rF = oF.j.baseTheme({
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
    class kF {
      constructor(FF, jF, pF, HF) {
        this.field = FF, this.line = jF, this.from = pF, this.to = HF
      }
    }
    class PF {
      constructor(FF, jF, pF) {
        this.field = FF, this.from = jF, this.to = pF
      }
      map(FF) {
        let jF = FF.mapPos(this.from, -1, HF.s.TrackDel),
          pF = FF.mapPos(this.to, 1, HF.s.TrackDel);
        return null == jF || null == pF ? null : new PF(this.field, jF, pF)
      }
    }
    class NF {
      constructor(FF, jF) {
        this.lines = FF, this.fieldPositions = jF
      }
      instantiate(FF, jF) {
        let pF = [],
          HF = [jF],
          oF = FF.doc.lineAt(jF),
          WF = /^\s*/.exec(oF.text)[0];
        for (let KF of this.lines) {
          if (pF.length) {
            let pF = WF,
              oF = /^\t*/.exec(KF)[0].length;
            for (let jF = 0; jF < oF; jF++) pF += FF.facet(vF.$);
            HF.push(jF + pF.length - oF), KF = pF + KF.slice(oF)
          }
          pF.push(KF), jF += KF.length + 1
        }
        let tF = this.fieldPositions.map((FF => new PF(FF.field, HF[FF.line] + FF.from, HF[FF.line] + FF.to)));
        return {
          text: pF,
          TZ: tF
        }
      }
      static parse(FF) {
        let jF, pF = [],
          HF = [],
          oF = [];
        for (let vF of FF.split(/\r\n?|\n/)) {
          for (; jF = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(vF);) {
            let FF = jF[1] ? +jF[1] : null,
              WF = jF[2] || jF[3] || "",
              tF = -1,
              KF = WF.replace(/\\[{}]/g, (FF => FF[1]));
            for (let jF = 0; jF < pF.length; jF++)(null != FF ? pF[jF].seq == FF : KF && pF[jF].name == KF) && (tF = jF);
            if (tF < 0) {
              let jF = 0;
              for (; jF < pF.length && (null == FF || null != pF[jF].seq && pF[jF].seq < FF);) jF++;
              pF.splice(jF, 0, {
                seq: FF,
                name: KF
              }), tF = jF;
              for (let FF of oF) FF.field >= tF && FF.field++
            }
            for (let pF of oF)
              if (pF.line == HF.length && pF.from > jF.index) {
                let FF = jF[2] ? 3 + (jF[1] || "").length : 2;
                pF.from -= FF, pF.to -= FF
              } oF.push(new kF(tF, HF.length, jF.index, jF.index + KF.length)), vF = vF.slice(0, jF.index) + WF + vF.slice(jF.index + jF[0].length)
          }
          vF = vF.replace(/\\([{}])/g, ((FF, jF, pF) => {
            for (let vF of oF) vF.line == HF.length && vF.from > pF && (vF.from--, vF.to--);
            return jF
          })), HF.push(vF)
        }
        return new NF(HF, oF)
      }
    }
    let Fj = oF.e.widget({
        widget: new class extends oF.t {
          toDOM() {
            let FF = document.createElement("span");
            return FF.className = "cm-snippetFieldPosition", FF
          }
          ignoreEvent() {
            return !1
          }
        }
      }),
      jj = oF.e.mark({
        class: "cm-snippetField"
      });
    class pj {
      constructor(FF, jF) {
        this.TZ = FF, this.active = jF, this.deco = oF.e.set(FF.map((FF => (FF.from == FF.to ? Fj : jj).range(FF.from, FF.to))), !0)
      }
      map(FF) {
        let jF = [];
        for (let pF of this.TZ) {
          let HF = pF.map(FF);
          if (!HF) return null;
          jF.push(HF)
        }
        return new pj(jF, this.active)
      }
      selectionInsideField(FF) {
        return FF.TZ.every((FF => this.TZ.some((jF => jF.field == this.active && jF.from <= FF.from && jF.to >= FF.to))))
      }
    }
    const Hj = HF.D.define({
        map: (FF, jF) => FF && FF.map(jF)
      }),
      oj = HF.D.define(),
      vj = HF.H.define({
        create: () => null,
        update(FF, jF) {
          for (let pF of jF.effects) {
            if (pF.is(Hj)) return pF.value;
            if (pF.is(oj) && FF) return new pj(FF.TZ, pF.value)
          }
          return FF && jF.docChanged && (FF = FF.map(jF.changes)), FF && jF.selection && !FF.selectionInsideField(jF.selection) && (FF = null), FF
        },
        provide: FF => oF.j.hj.from(FF, (FF => FF ? FF.deco : oF.e.none))
      });

    function Wj(FF, jF) {
      return HF.l.create(FF.filter((FF => FF.field == jF)).map((FF => HF.l.range(FF.from, FF.to))))
    }

    function tj(FF) {
      let jF = NF.parse(FF);
      return (FF, pF, oF, vF) => {
        let {
          text: WF,
          TZ: tF
        } = jF.instantiate(FF.state, oF), {
          main: KF
        } = FF.state.selection, zF = {
          changes: {
            from: oF,
            to: vF == KF.from ? KF.to : vF,
            insert: HF.J.of(WF)
          },
          scrollIntoView: !0,
          annotations: pF ? [iF.of(pF), HF.N.userEvent.of("input.complete")] : void 0
        };
        if (tF.length && (zF.selection = Wj(tF, 0)), tF.some((FF => FF.field > 0))) {
          let jF = new pj(tF, 0),
            pF = zF.effects = [Hj.of(jF)];
          void 0 === FF.state.field(vj, !1) && pF.push(HF.D.appendConfig.of([vj, qj, ij, rF]))
        }
        FF.dispatch(FF.state.update(zF))
      }
    }

    function Kj(FF) {
      return jF => {
        let {
          state: pF,
          dispatch: HF
        } = jF, oF = pF.field(vj, !1);
        if (!oF || FF < 0 && 0 == oF.active) return !1;
        let vF = oF.active + FF,
          WF = FF > 0 && !oF.TZ.some((jF => jF.field == vF + FF));
        return HF(pF.update({
          selection: Wj(oF.TZ, vF),
          effects: Hj.of(WF ? null : new pj(oF.TZ, vF)),
          scrollIntoView: !0
        })), !0
      }
    }
    const zj = [{
        key: "Tab",
        run: Kj(1),
        shift: Kj(-1)
      }, {
        key: "Escape",
        run: FF => {
          let {
            state: jF,
            dispatch: pF
          } = FF;
          return !!jF.field(vj, !1) && (pF(jF.update({
            effects: Hj.of(null)
          })), !0)
        }
      }],
      Cj = HF.r.define({
        combine: FF => FF.length ? FF[0] : zj
      }),
      qj = HF.v.highest(oF.V.compute([Cj], (FF => FF.facet(Cj))));

    function gj(FF, jF) {
      return {
        ...jF,
        apply: tj(FF)
      }
    }
    const ij = oF.j.domEventHandlers({
      mousedown(FF, jF) {
        let pF, HF = jF.state.field(vj, !1);
        if (!HF || null == (pF = jF.posAtCoords({
            x: FF.clientX,
            y: FF.clientY
          }))) return !1;
        let oF = HF.TZ.find((FF => FF.from <= pF && FF.to >= pF));
        return !(!oF || oF.field == HF.active) && (jF.dispatch({
          selection: Wj(HF.TZ, oF.field),
          effects: Hj.of(HF.TZ.some((FF => FF.field > oF.field)) ? new pj(HF.TZ, oF.field) : null),
          scrollIntoView: !0
        }), !0)
      }
    });
    const lj = {
        brackets: ["(", "[", "{", "'", '"'],
        before: ")]}:;>",
        stringPrefixes: []
      },
      sj = HF.D.define({
        map(FF, jF) {
          let pF = jF.mapPos(FF, -1, HF.s.TrackAfter);
          return null == pF ? void 0 : pF
        }
      }),
      Zj = new class extends HF.A {};
    Zj.startSide = 1, Zj.endSide = -1;
    const yj = HF.H.define({
      create: () => HF.y.empty,
      update(FF, jF) {
        if (FF = FF.map(jF.changes), jF.selection) {
          let pF = jF.state.doc.lineAt(jF.selection.main.head);
          FF = FF.update({
            filter: FF => FF >= pF.from && FF <= pF.to
          })
        }
        for (let pF of jF.effects) pF.is(sj) && (FF = FF.update({
          add: [Zj.range(pF.value, pF.value + 1)]
        }));
        return FF
      }
    });

    function Jj() {
      return [Oj, yj]
    }
    const Rj = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";

    function Dj(FF) {
      for (let jF = 0; jF < 16; jF += 2)
        if (Rj.charCodeAt(jF) == FF) return Rj.charAt(jF + 1);
      return (0, HF.$)(FF < 128 ? FF : FF + 1)
    }

    function hj(FF, jF) {
      return FF.languageDataAt("closeBrackets", jF)[0] || lj
    }
    const bj = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      Oj = oF.j.inputHandler.of(((FF, jF, pF, oF) => {
        if ((bj ? FF.composing : FF.compositionStarted) || FF.state.readOnly) return !1;
        let vF = FF.state.selection.main;
        if (oF.length > 2 || 2 == oF.length && 1 == (0, HF.R)((0, HF.P)(oF, 0)) || jF != vF.from || pF != vF.to) return !1;
        let WF = function(FF, jF) {
          let pF = hj(FF, FF.selection.main.head),
            oF = pF.brackets || lj.brackets;
          for (let vF of oF) {
            let WF = Dj((0, HF.P)(vF, 0));
            if (jF == vF) return WF == vF ? Mj(FF, vF, oF.indexOf(vF + vF + vF) > -1, pF) : mj(FF, vF, WF, pF.before || lj.before);
            if (jF == WF && Xj(FF, FF.selection.main.from)) return Ij(FF, vF, WF)
          }
          return null
        }(FF.state, oF);
        return !!WF && (FF.dispatch(WF), !0)
      })),
      Yj = [{
        key: "Backspace",
        run: FF => {
          let {
            state: jF,
            dispatch: pF
          } = FF;
          if (jF.readOnly) return !1;
          let oF = hj(jF, jF.selection.main.head).brackets || lj.brackets,
            vF = null,
            WF = jF.changeByRange((FF => {
              if (FF.empty) {
                let pF = function(FF, jF) {
                  let pF = FF.sliceString(jF - 2, jF);
                  return (0, HF.R)((0, HF.P)(pF, 0)) == pF.length ? pF : pF.slice(1)
                }(jF.doc, FF.head);
                for (let vF of oF)
                  if (vF == pF && Qj(jF.doc, FF.head) == Dj((0, HF.P)(vF, 0))) return {
                    changes: {
                      from: FF.head - vF.length,
                      to: FF.head + vF.length
                    },
                    range: HF.l.cursor(FF.head - vF.length)
                  }
              }
              return {
                range: vF = FF
              }
            }));
          return vF || pF(jF.update(WF, {
            scrollIntoView: !0,
            userEvent: "delete.backward"
          })), !vF
        }
      }];

    function Xj(FF, jF) {
      let pF = !1;
      return FF.field(yj).between(0, FF.doc.length, (FF => {
        FF == jF && (pF = !0)
      })), pF
    }

    function Qj(FF, jF) {
      let pF = FF.sliceString(jF, jF + 2);
      return pF.slice(0, (0, HF.R)((0, HF.P)(pF, 0)))
    }

    function mj(FF, jF, pF, oF) {
      let vF = null,
        WF = FF.changeByRange((WF => {
          if (!WF.empty) return {
            changes: [{
              insert: jF,
              from: WF.from
            }, {
              insert: pF,
              from: WF.to
            }],
            effects: sj.of(WF.to + jF.length),
            range: HF.l.range(WF.anchor + jF.length, WF.head + jF.length)
          };
          let tF = Qj(FF.doc, WF.head);
          return !tF || /\s/.test(tF) || oF.indexOf(tF) > -1 ? {
            changes: {
              insert: jF + pF,
              from: WF.head
            },
            effects: sj.of(WF.head + jF.length),
            range: HF.l.cursor(WF.head + jF.length)
          } : {
            range: vF = WF
          }
        }));
      return vF ? null : FF.update(WF, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function Ij(FF, jF, pF) {
      let oF = null,
        vF = FF.changeByRange((jF => jF.empty && Qj(FF.doc, jF.head) == pF ? {
          changes: {
            from: jF.head,
            to: jF.head + pF.length,
            insert: pF
          },
          range: HF.l.cursor(jF.head + pF.length)
        } : oF = {
          range: jF
        }));
      return oF ? null : FF.update(vF, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function Mj(FF, jF, pF, oF) {
      let WF = oF.stringPrefixes || lj.stringPrefixes,
        tF = null,
        KF = FF.changeByRange((oF => {
          if (!oF.empty) return {
            changes: [{
              insert: jF,
              from: oF.from
            }, {
              insert: jF,
              from: oF.to
            }],
            effects: sj.of(oF.to + jF.length),
            range: HF.l.range(oF.anchor + jF.length, oF.head + jF.length)
          };
          let KF, zF = oF.head,
            CF = Qj(FF.doc, zF);
          if (CF == jF) {
            if (Tj(FF, zF)) return {
              changes: {
                insert: jF + jF,
                from: zF
              },
              effects: sj.of(zF + jF.length),
              range: HF.l.cursor(zF + jF.length)
            };
            if (Xj(FF, zF)) {
              let oF = pF && FF.sliceDoc(zF, zF + 3 * jF.length) == jF + jF + jF ? jF + jF + jF : jF;
              return {
                changes: {
                  from: zF,
                  to: zF + oF.length,
                  insert: oF
                },
                range: HF.l.cursor(zF + oF.length)
              }
            }
          } else {
            if (pF && FF.sliceDoc(zF - 2 * jF.length, zF) == jF + jF && (KF = Lj(FF, zF - 2 * jF.length, WF)) > -1 && Tj(FF, KF)) return {
              changes: {
                insert: jF + jF + jF + jF,
                from: zF
              },
              effects: sj.of(zF + jF.length),
              range: HF.l.cursor(zF + jF.length)
            };
            if (FF.charCategorizer(zF)(CF) != HF.i.Word && Lj(FF, zF, WF) > -1 && ! function(FF, jF, pF, HF) {
                let oF = (0, vF.lb)(FF).resolveInner(jF, -1),
                  WF = HF.reduce(((FF, jF) => Math.max(FF, jF.length)), 0);
                for (let vF = 0; vF < 5; vF++) {
                  let vF = FF.sliceDoc(oF.from, Math.min(oF.to, oF.from + pF.length + WF)),
                    tF = vF.indexOf(pF);
                  if (!tF || tF > -1 && HF.indexOf(vF.slice(0, tF)) > -1) {
                    let jF = oF.firstChild;
                    for (; jF && jF.from == oF.from && jF.to - jF.from > pF.length + tF;) {
                      if (FF.sliceDoc(jF.to - pF.length, jF.to) == pF) return !1;
                      jF = jF.firstChild
                    }
                    return !0
                  }
                  let KF = oF.to == jF && oF.parent;
                  if (!KF) break;
                  oF = KF
                }
                return !1
              }(FF, zF, jF, WF)) return {
              changes: {
                insert: jF + jF,
                from: zF
              },
              effects: sj.of(zF + jF.length),
              range: HF.l.cursor(zF + jF.length)
            }
          }
          return {
            range: tF = oF
          }
        }));
      return tF ? null : FF.update(KF, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function Tj(FF, jF) {
      let pF = (0, vF.lb)(FF).resolveInner(jF + 1);
      return pF.parent && pF.from == jF
    }

    function Lj(FF, jF, pF) {
      let oF = FF.charCategorizer(jF);
      if (oF(FF.sliceDoc(jF - 1, jF)) != HF.i.Word) return jF;
      for (let vF of pF) {
        let pF = jF - vF.length;
        if (FF.sliceDoc(pF, jF) == vF && oF(FF.sliceDoc(pF - 1, pF)) != HF.i.Word) return pF
      }
      return -1
    }

    function xj() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [uF, BF, hF.of(FF), wF, aj, rF]
    }
    const fj = [{
        key: "Ctrl-Space",
        run: GF
      }, {
        mac: "Alt-`",
        run: GF
      }, {
        mac: "Alt-i",
        run: GF
      }, {
        key: "Escape",
        run: FF => {
          let jF = FF.state.field(BF, !1);
          return !(!jF || !jF.active.some((FF => 0 != FF.state))) && (FF.dispatch({
            effects: JF.of(null)
          }), !0)
        }
      }, {
        key: "ArrowDown",
        run: eF(!0)
      }, {
        key: "ArrowUp",
        run: eF(!1)
      }, {
        key: "PageDown",
        run: eF(!0, "page")
      }, {
        key: "PageUp",
        run: eF(!1, "page")
      }, {
        key: "Enter",
        run: FF => {
          let jF = FF.state.field(BF, !1);
          return !(FF.state.readOnly || !jF || !jF.open || jF.open.selected < 0 || jF.open.disabled || Date.now() - jF.open.timestamp < FF.state.facet(hF).interactionDelay) && AF(FF, jF.open.options[jF.open.selected])
        }
      }],
      aj = HF.v.highest(oF.V.computeN([hF], (FF => FF.facet(hF).defaultKeymap ? [fj] : [])))
  },
  54856: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => zF,
      f: () => gF,
      j: () => CF,
      m: () => qF
    });
    var HF = pF(54709);
    class oF {
      constructor(FF, jF, pF, HF) {
        this.origin = FF, this.changes = jF, this.effects = pF, this.clientID = HF
      }
    }
    class vF {
      constructor(FF, jF) {
        this.version = FF, this.unconfirmed = jF
      }
    }
    const WF = HF.r.define({
        combine(FF) {
          let jF = (0, HF.S)(FF, {
            startVersion: 0,
            clientID: null,
            sharedEffects: () => []
          }, {
            generatedID: FF => FF
          });
          return null == jF.clientID && (jF.clientID = FF.length && FF[0].generatedID || ""), jF
        }
      }),
      tF = HF.b.define(),
      KF = HF.H.define({
        create: FF => new vF(FF.facet(WF).startVersion, []),
        update(FF, jF) {
          let pF = jF.annotation(tF);
          if (pF) return pF;
          let {
            sharedEffects: HF,
            clientID: KF
          } = jF.startState.facet(WF), zF = HF(jF);
          return zF.length || !jF.changes.empty ? new vF(FF.version, FF.unconfirmed.concat(new oF(jF, jF.changes, zF, KF))) : FF
        }
      });

    function zF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [KF, WF.of(Object.assign({
        generatedID: Math.floor(1e9 * Math.random()).toString(36)
      }, FF))]
    }

    function CF(FF, jF) {
      let {
        version: pF,
        unconfirmed: zF
      } = FF.field(KF), {
        clientID: CF
      } = FF.facet(WF);
      pF += jF.length;
      let qF = [],
        gF = null,
        iF = 0;
      for (let oF of jF) {
        let FF = iF < zF.length ? zF[iF] : null;
        FF && FF.clientID == oF.clientID ? (gF && (gF = gF.map(FF.changes, !0)), qF = HF.D.mapEffects(qF, oF.changes), iF++) : (qF = HF.D.mapEffects(qF, oF.changes), oF.effects && (qF = qF.concat(oF.effects)), gF = gF ? gF.compose(oF.changes) : oF.changes)
      }
      if (iF && (zF = zF.slice(iF)), zF.length && (gF && (zF = zF.map((FF => {
          let jF = FF.changes.map(gF);
          return gF = gF.map(FF.changes, !0), new oF(FF.origin, jF, HF.D.mapEffects(FF.effects, gF), CF)
        }))), qF.length)) {
        let FF = zF.reduce(((FF, jF) => FF.compose(jF.changes)), HF.ChangeSet.empty(zF[0].changes.length));
        qF = HF.D.mapEffects(qF, FF)
      }
      return gF ? FF.update({
        changes: gF,
        effects: qF,
        annotations: [HF.N.addToHistory.of(!1), HF.N.remote.of(!0), tF.of(new vF(pF, zF))],
        filter: !1
      }) : FF.update({
        annotations: [tF.of(new vF(pF, zF))]
      })
    }

    function qF(FF) {
      return FF.field(KF).unconfirmed
    }

    function gF(FF) {
      return FF.field(KF).version
    }
  },
  54757: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => sj
    });
    var HF = pF(54742);
    class oF {
      constructor(FF, jF, pF, HF, oF, vF, WF, tF, KF) {
        let zF = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          CF = arguments.length > 10 ? arguments[10] : void 0;
        this.p = FF, this.stack = jF, this.state = pF, this.reducePos = HF, this.pos = oF, this.score = vF, this.buffer = WF, this.bufferBase = tF, this.curContext = KF, this.lookAhead = zF, this.parent = CF
      }
      toString() {
        return `[${this.stack.filter(((FF,jF)=>jF%3==0)).concat(this.state)}]@${this.pos}${this.score?"!"+this.score:""}`
      }
      static start(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          HF = FF.parser.context;
        return new oF(FF, [], jF, pF, pF, 0, [], 0, HF ? new vF(HF, HF.start) : null, 0, null)
      }
      get context() {
        return this.curContext ? this.curContext.context : null
      }
      pushState(FF, jF) {
        this.stack.push(this.state, jF, this.bufferBase + this.buffer.length), this.state = FF
      }
      reduce(FF) {
        var jF;
        let pF = FF >> 19,
          HF = 65535 & FF,
          {
            parser: oF
          } = this.p,
          vF = this.reducePos < this.pos - 25 && this.setLookAhead(this.pos),
          WF = oF.dynamicPrecedence(HF);
        if (WF && (this.score += WF), 0 == pF) return this.pushState(oF.getGoto(this.state, HF, !0), this.reducePos), HF < oF.minRepeatTerm && this.storeNode(HF, this.reducePos, this.reducePos, vF ? 8 : 4, !0), void this.reduceContext(HF, this.reducePos);
        let tF = this.stack.length - 3 * (pF - 1) - (262144 & FF ? 6 : 0),
          KF = tF ? this.stack[tF - 2] : this.p.TZ[0].from,
          zF = this.reducePos - KF;
        zF >= 2e3 && !(null === (jF = this.p.parser.nodeSet.types[HF]) || void 0 === jF ? void 0 : jF.isAnonymous) && (KF == this.p.lastBigReductionStart ? (this.p.bigReductionCount++, this.p.lastBigReductionSize = zF) : this.p.lastBigReductionSize < zF && (this.p.bigReductionCount = 1, this.p.lastBigReductionStart = KF, this.p.lastBigReductionSize = zF));
        let CF = tF ? this.stack[tF - 1] : 0,
          qF = this.bufferBase + this.buffer.length - CF;
        if (HF < oF.minRepeatTerm || 131072 & FF) {
          let FF = oF.stateFlag(this.state, 1) ? this.pos : this.reducePos;
          this.storeNode(HF, KF, FF, qF + 4, !0)
        }
        if (262144 & FF) this.state = this.stack[tF];
        else {
          let FF = this.stack[tF - 3];
          this.state = oF.getGoto(FF, HF, !0)
        }
        for (; this.stack.length > tF;) this.stack.pop();
        this.reduceContext(HF, KF)
      }
      storeNode(FF, jF, pF) {
        let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
          oF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (0 == FF && (!this.stack.length || this.stack[this.stack.length - 1] < this.buffer.length + this.bufferBase)) {
          let FF = this,
            HF = this.buffer.length;
          if (0 == HF && FF.parent && (HF = FF.bufferBase - FF.parent.bufferBase, FF = FF.parent), HF > 0 && 0 == FF.buffer[HF - 4] && FF.buffer[HF - 1] > -1) {
            if (jF == pF) return;
            if (FF.buffer[HF - 2] >= jF) return void(FF.buffer[HF - 2] = pF)
          }
        }
        if (oF && this.pos != pF) {
          let oF = this.buffer.length;
          if (oF > 0 && (0 != this.buffer[oF - 4] || this.buffer[oF - 1] < 0)) {
            let FF = !1;
            for (let jF = oF; jF > 0 && this.buffer[jF - 2] > pF; jF -= 4)
              if (this.buffer[jF - 1] >= 0) {
                FF = !0;
                break
              } if (FF)
              for (; oF > 0 && this.buffer[oF - 2] > pF;) this.buffer[oF] = this.buffer[oF - 4], this.buffer[oF + 1] = this.buffer[oF - 3], this.buffer[oF + 2] = this.buffer[oF - 2], this.buffer[oF + 3] = this.buffer[oF - 1], oF -= 4, HF > 4 && (HF -= 4)
          }
          this.buffer[oF] = FF, this.buffer[oF + 1] = jF, this.buffer[oF + 2] = pF, this.buffer[oF + 3] = HF
        } else this.buffer.push(FF, jF, pF, HF)
      }
      shift(FF, jF, pF, HF) {
        if (131072 & FF) this.pushState(65535 & FF, this.pos);
        else if (0 == (262144 & FF)) {
          let oF = FF,
            {
              parser: vF
            } = this.p;
          this.pos = HF;
          let WF = vF.stateFlag(oF, 1);
          !WF && (HF > pF || jF <= vF.maxNode) && (this.reducePos = HF), this.pushState(oF, WF ? pF : Math.min(pF, this.reducePos)), this.shiftContext(jF, pF), jF <= vF.maxNode && this.buffer.push(jF, pF, HF, 4)
        } else this.pos = HF, this.shiftContext(jF, pF), jF <= this.p.parser.maxNode && this.buffer.push(jF, pF, HF, 4)
      }
      apply(FF, jF, pF, HF) {
        65536 & FF ? this.reduce(FF) : this.shift(FF, jF, pF, HF)
      }
      useNode(FF, jF) {
        let pF = this.p.reused.length - 1;
        (pF < 0 || this.p.reused[pF] != FF) && (this.p.reused.push(FF), pF++);
        let HF = this.pos;
        this.reducePos = this.pos = HF + FF.length, this.pushState(jF, HF), this.buffer.push(pF, HF, this.reducePos, -1), this.curContext && this.updateContext(this.curContext.tracker.reuse(this.curContext.context, FF, this, this.p.stream.reset(this.pos - FF.length)))
      }
      split() {
        let FF = this,
          jF = FF.buffer.length;
        for (; jF > 0 && FF.buffer[jF - 2] > FF.reducePos;) jF -= 4;
        let pF = FF.buffer.slice(jF),
          HF = FF.bufferBase + jF;
        for (; FF && HF == FF.bufferBase;) FF = FF.parent;
        return new oF(this.p, this.stack.slice(), this.state, this.reducePos, this.pos, this.score, pF, HF, this.curContext, this.lookAhead, FF)
      }
      recoverByDelete(FF, jF) {
        let pF = FF <= this.p.parser.maxNode;
        pF && this.storeNode(FF, this.pos, jF, 4), this.storeNode(0, this.pos, jF, pF ? 8 : 4), this.pos = this.reducePos = jF, this.score -= 190
      }
      canShift(FF) {
        for (let jF = new WF(this);;) {
          let pF = this.p.parser.stateSlot(jF.state, 4) || this.p.parser.hasAction(jF.state, FF);
          if (0 == pF) return !1;
          if (0 == (65536 & pF)) return !0;
          jF.reduce(pF)
        }
      }
      recoverByInsert(FF) {
        if (this.stack.length >= 300) return [];
        let jF = this.p.parser.nextStates(this.state);
        if (jF.length > 8 || this.stack.length >= 120) {
          let pF = [];
          for (let HF, oF = 0; oF < jF.length; oF += 2)(HF = jF[oF + 1]) != this.state && this.p.parser.hasAction(HF, FF) && pF.push(jF[oF], HF);
          if (this.stack.length < 120)
            for (let FF = 0; pF.length < 8 && FF < jF.length; FF += 2) {
              let HF = jF[FF + 1];
              pF.some(((FF, jF) => 1 & jF && FF == HF)) || pF.push(jF[FF], HF)
            }
          jF = pF
        }
        let pF = [];
        for (let HF = 0; HF < jF.length && pF.length < 4; HF += 2) {
          let FF = jF[HF + 1];
          if (FF == this.state) continue;
          let oF = this.split();
          oF.pushState(FF, this.pos), oF.storeNode(0, oF.pos, oF.pos, 4, !0), oF.shiftContext(jF[HF], this.pos), oF.reducePos = this.pos, oF.score -= 200, pF.push(oF)
        }
        return pF
      }
      forceReduce() {
        let {
          parser: FF
        } = this.p, jF = FF.stateSlot(this.state, 5);
        if (0 == (65536 & jF)) return !1;
        if (!FF.validAction(this.state, jF)) {
          let pF = jF >> 19,
            HF = 65535 & jF,
            oF = this.stack.length - 3 * pF;
          if (oF < 0 || FF.getGoto(this.stack[oF], HF, !1) < 0) {
            let FF = this.findForcedReduction();
            if (null == FF) return !1;
            jF = FF
          }
          this.storeNode(0, this.pos, this.pos, 4, !0), this.score -= 100
        }
        return this.reducePos = this.pos, this.reduce(jF), !0
      }
      findForcedReduction() {
        let {
          parser: FF
        } = this.p, jF = [], pF = (HF, oF) => {
          if (!jF.includes(HF)) return jF.push(HF), FF.allActions(HF, (jF => {
            if (393216 & jF);
            else if (65536 & jF) {
              let pF = (jF >> 19) - oF;
              if (pF > 1) {
                let HF = 65535 & jF,
                  oF = this.stack.length - 3 * pF;
                if (oF >= 0 && FF.getGoto(this.stack[oF], HF, !1) >= 0) return pF << 19 | 65536 | HF
              }
            } else {
              let FF = pF(jF, oF + 1);
              if (null != FF) return FF
            }
          }))
        };
        return pF(this.state, 0)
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
          parser: FF
        } = this.p;
        return 65535 == FF.data[FF.stateSlot(this.state, 1)] && !FF.stateSlot(this.state, 4)
      }
      restart() {
        this.storeNode(0, this.pos, this.pos, 4, !0), this.state = this.stack[0], this.stack.length = 0
      }
      sameState(FF) {
        if (this.state != FF.state || this.stack.length != FF.stack.length) return !1;
        for (let jF = 0; jF < this.stack.length; jF += 3)
          if (this.stack[jF] != FF.stack[jF]) return !1;
        return !0
      }
      get parser() {
        return this.p.parser
      }
      dialectEnabled(FF) {
        return this.p.parser.dialect.flags[FF]
      }
      shiftContext(FF, jF) {
        this.curContext && this.updateContext(this.curContext.tracker.shift(this.curContext.context, FF, this, this.p.stream.reset(jF)))
      }
      reduceContext(FF, jF) {
        this.curContext && this.updateContext(this.curContext.tracker.reduce(this.curContext.context, FF, this, this.p.stream.reset(jF)))
      }
      emitContext() {
        let FF = this.buffer.length - 1;
        (FF < 0 || -3 != this.buffer[FF]) && this.buffer.push(this.curContext.hash, this.pos, this.pos, -3)
      }
      emitLookAhead() {
        let FF = this.buffer.length - 1;
        (FF < 0 || -4 != this.buffer[FF]) && this.buffer.push(this.lookAhead, this.pos, this.pos, -4)
      }
      updateContext(FF) {
        if (FF != this.curContext.context) {
          let jF = new vF(this.curContext.tracker, FF);
          jF.hash != this.curContext.hash && this.emitContext(), this.curContext = jF
        }
      }
      setLookAhead(FF) {
        return !(FF <= this.lookAhead) && (this.emitLookAhead(), this.lookAhead = FF, !0)
      }
      close() {
        this.curContext && this.curContext.tracker.strict && this.emitContext(), this.lookAhead > 0 && this.emitLookAhead()
      }
    }
    class vF {
      constructor(FF, jF) {
        this.tracker = FF, this.context = jF, this.hash = FF.strict ? FF.hash(jF) : 0
      }
    }
    class WF {
      constructor(FF) {
        this.start = FF, this.state = FF.state, this.stack = FF.stack, this.base = this.stack.length
      }
      reduce(FF) {
        let jF = 65535 & FF,
          pF = FF >> 19;
        0 == pF ? (this.stack == this.start.stack && (this.stack = this.stack.slice()), this.stack.push(this.state, 0, 0), this.base += 3) : this.base -= 3 * (pF - 1);
        let HF = this.start.p.parser.getGoto(this.stack[this.base - 3], jF, !0);
        this.state = HF
      }
    }
    class tF {
      constructor(FF, jF, pF) {
        this.stack = FF, this.pos = jF, this.index = pF, this.buffer = FF.buffer, 0 == this.index && this.maybeNext()
      }
      static create(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF.bufferBase + FF.buffer.length;
        return new tF(FF, jF, jF - FF.bufferBase)
      }
      maybeNext() {
        let FF = this.stack.parent;
        null != FF && (this.index = this.stack.bufferBase - FF.bufferBase, this.stack = FF, this.buffer = FF.buffer)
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
        return new tF(this.stack, this.pos, this.index)
      }
    }

    function KF(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uint16Array;
      if ("string" != typeof FF) return FF;
      let pF = null;
      for (let HF = 0, oF = 0; HF < FF.length;) {
        let vF = 0;
        for (;;) {
          let jF = FF.charCodeAt(HF++),
            pF = !1;
          if (126 == jF) {
            vF = 65535;
            break
          }
          jF >= 92 && jF--, jF >= 34 && jF--;
          let oF = jF - 32;
          if (oF >= 46 && (oF -= 46, pF = !0), vF += oF, pF) break;
          vF *= 46
        }
        pF ? pF[oF++] = vF : pF = new jF(vF)
      }
      return pF
    }
    class zF {
      constructor() {
        this.start = -1, this.value = -1, this.end = -1, this.extended = -1, this.lookAhead = 0, this.mask = 0, this.context = 0
      }
    }
    const CF = new zF;
    class qF {
      constructor(FF, jF) {
        this.input = FF, this.TZ = jF, this.chunk = "", this.chunkOff = 0, this.chunk2 = "", this.chunk2Pos = 0, this.next = -1, this.token = CF, this.rangeIndex = 0, this.pos = this.chunkPos = jF[0].from, this.range = jF[0], this.end = jF[jF.length - 1].to, this.readNext()
      }
      resolveOffset(FF, jF) {
        let pF = this.range,
          HF = this.rangeIndex,
          oF = this.pos + FF;
        for (; oF < pF.from;) {
          if (!HF) return null;
          let FF = this.TZ[--HF];
          oF -= pF.from - FF.to, pF = FF
        }
        for (; jF < 0 ? oF > pF.to : oF >= pF.to;) {
          if (HF == this.TZ.length - 1) return null;
          let FF = this.TZ[++HF];
          oF += FF.from - pF.to, pF = FF
        }
        return oF
      }
      clipPos(FF) {
        if (FF >= this.range.from && FF < this.range.to) return FF;
        for (let jF of this.TZ)
          if (jF.to > FF) return Math.max(FF, jF.from);
        return this.end
      }
      peek(FF) {
        let jF, pF, HF = this.chunkOff + FF;
        if (HF >= 0 && HF < this.chunk.length) jF = this.pos + FF, pF = this.chunk.charCodeAt(HF);
        else {
          let HF = this.resolveOffset(FF, 1);
          if (null == HF) return -1;
          if (jF = HF, jF >= this.chunk2Pos && jF < this.chunk2Pos + this.chunk2.length) pF = this.chunk2.charCodeAt(jF - this.chunk2Pos);
          else {
            let FF = this.rangeIndex,
              HF = this.range;
            for (; HF.to <= jF;) HF = this.TZ[++FF];
            this.chunk2 = this.input.chunk(this.chunk2Pos = jF), jF + this.chunk2.length > HF.to && (this.chunk2 = this.chunk2.slice(0, HF.to - jF)), pF = this.chunk2.charCodeAt(0)
          }
        }
        return jF >= this.token.lookAhead && (this.token.lookAhead = jF + 1), pF
      }
      acceptToken(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          pF = jF ? this.resolveOffset(jF, -1) : this.pos;
        if (null == pF || pF < this.token.start) throw new RangeError("Token end out of bounds");
        this.token.value = FF, this.token.end = pF
      }
      acceptTokenTo(FF, jF) {
        this.token.value = FF, this.token.end = jF
      }
      getChunk() {
        if (this.pos >= this.chunk2Pos && this.pos < this.chunk2Pos + this.chunk2.length) {
          let {
            chunk: FF,
            chunkPos: jF
          } = this;
          this.chunk = this.chunk2, this.chunkPos = this.chunk2Pos, this.chunk2 = FF, this.chunk2Pos = jF, this.chunkOff = this.pos - this.chunkPos
        } else {
          this.chunk2 = this.chunk, this.chunk2Pos = this.chunkPos;
          let FF = this.input.chunk(this.pos),
            jF = this.pos + FF.length;
          this.chunk = jF > this.range.to ? FF.slice(0, this.range.to - this.pos) : FF, this.chunkPos = this.pos, this.chunkOff = 0
        }
      }
      readNext() {
        return this.chunkOff >= this.chunk.length && (this.getChunk(), this.chunkOff == this.chunk.length) ? this.next = -1 : this.next = this.chunk.charCodeAt(this.chunkOff)
      }
      advance() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        for (this.chunkOff += FF; this.pos + FF >= this.range.to;) {
          if (this.rangeIndex == this.TZ.length - 1) return this.setDone();
          FF -= this.range.to - this.pos, this.range = this.TZ[++this.rangeIndex], this.pos = this.range.from
        }
        return this.pos += FF, this.pos >= this.token.lookAhead && (this.token.lookAhead = this.pos + 1), this.readNext()
      }
      setDone() {
        return this.pos = this.chunkPos = this.end, this.range = this.TZ[this.rangeIndex = this.TZ.length - 1], this.chunk = "", this.next = -1
      }
      reset(FF, jF) {
        if (jF ? (this.token = jF, jF.start = FF, jF.lookAhead = FF + 1, jF.value = jF.extended = -1) : this.token = CF, this.pos != FF) {
          if (this.pos = FF, FF == this.end) return this.setDone(), this;
          for (; FF < this.range.from;) this.range = this.TZ[--this.rangeIndex];
          for (; FF >= this.range.to;) this.range = this.TZ[++this.rangeIndex];
          FF >= this.chunkPos && FF < this.chunkPos + this.chunk.length ? this.chunkOff = FF - this.chunkPos : (this.chunk = "", this.chunkOff = 0), this.readNext()
        }
        return this
      }
      read(FF, jF) {
        if (FF >= this.chunkPos && jF <= this.chunkPos + this.chunk.length) return this.chunk.slice(FF - this.chunkPos, jF - this.chunkPos);
        if (FF >= this.chunk2Pos && jF <= this.chunk2Pos + this.chunk2.length) return this.chunk2.slice(FF - this.chunk2Pos, jF - this.chunk2Pos);
        if (FF >= this.range.from && jF <= this.range.to) return this.input.read(FF, jF);
        let pF = "";
        for (let HF of this.TZ) {
          if (HF.from >= jF) break;
          HF.to > FF && (pF += this.input.read(Math.max(HF.from, FF), Math.min(HF.to, jF)))
        }
        return pF
      }
    }
    class gF {
      constructor(FF, jF) {
        this.data = FF, this.id = jF
      }
      token(FF, jF) {
        let {
          parser: pF
        } = jF.p;
        sF(this.data, FF, jF, this.id, pF.data, pF.tokenPrecTable)
      }
    }
    gF.prototype.contextual = gF.prototype.fallback = gF.prototype.extend = !1;
    class iF {
      constructor(FF, jF, pF) {
        this.precTable = jF, this.elseToken = pF, this.data = "string" == typeof FF ? KF(FF) : FF
      }
      token(FF, jF) {
        let pF = FF.pos,
          HF = 0;
        for (;;) {
          let pF = FF.next < 0,
            oF = FF.resolveOffset(1, 1);
          if (sF(this.data, FF, jF, 0, this.data, this.precTable), FF.token.value > -1) break;
          if (null == this.elseToken) return;
          if (pF || HF++, null == oF) break;
          FF.reset(oF, FF.token)
        }
        HF && (FF.reset(pF, FF.token), FF.acceptToken(this.elseToken, HF))
      }
    }
    iF.prototype.contextual = gF.prototype.fallback = gF.prototype.extend = !1;
    class lF {
      constructor(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.token = FF, this.contextual = !!jF.contextual, this.fallback = !!jF.fallback, this.extend = !!jF.extend
      }
    }

    function sF(FF, jF, pF, HF, oF, vF) {
      let WF = 0,
        tF = 1 << HF,
        {
          dialect: KF
        } = pF.p.parser;
      FF: for (; 0 != (tF & FF[WF]);) {
        let pF = FF[WF + 1];
        for (let qF = WF + 3; qF < pF; qF += 2)
          if ((FF[qF + 1] & tF) > 0) {
            let pF = FF[qF];
            if (KF.allows(pF) && (-1 == jF.token.value || jF.token.value == pF || yF(pF, jF.token.value, oF, vF))) {
              jF.acceptToken(pF);
              break
            }
          } let HF = jF.next,
          zF = 0,
          CF = FF[WF + 2];
        if (!(jF.next < 0 && CF > zF && 65535 == FF[pF + 3 * CF - 3])) {
          for (; zF < CF;) {
            let oF = zF + CF >> 1,
              vF = pF + oF + (oF << 1),
              tF = FF[vF],
              KF = FF[vF + 1] || 65536;
            if (HF < tF) CF = oF;
            else {
              if (!(HF >= KF)) {
                WF = FF[vF + 2], jF.advance();
                continue FF
              }
              zF = oF + 1
            }
          }
          break
        }
        WF = FF[pF + 3 * CF - 1]
      }
    }

    function ZF(FF, jF, pF) {
      for (let HF, oF = jF; 65535 != (HF = FF[oF]); oF++)
        if (HF == pF) return oF - jF;
      return -1
    }

    function yF(FF, jF, pF, HF) {
      let oF = ZF(pF, HF, jF);
      return oF < 0 || ZF(pF, HF, FF) < oF
    }
    const JF = "undefined" != typeof process && {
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
    let RF = null;

    function DF(FF, jF, pF) {
      let oF = FF.cursor(HF.f.IncludeAnonymous);
      for (oF.moveTo(jF);;)
        if (!(pF < 0 ? oF.childBefore(jF) : oF.childAfter(jF)))
          for (;;) {
            if ((pF < 0 ? oF.to < jF : oF.from > jF) && !oF.type.isError) return pF < 0 ? Math.max(0, Math.min(oF.to - 1, jF - 25)) : Math.min(FF.length, Math.max(oF.from + 1, jF + 25));
            if (pF < 0 ? oF.prevSibling() : oF.nextSibling()) break;
            if (!oF.parent()) return pF < 0 ? 0 : FF.length
          }
    }
    class hF {
      constructor(FF, jF) {
        this.fragments = FF, this.nodeSet = jF, this.i = 0, this.fragment = null, this.safeFrom = -1, this.safeTo = -1, this.trees = [], this.start = [], this.index = [], this.nextFragment()
      }
      nextFragment() {
        let FF = this.fragment = this.i == this.fragments.length ? null : this.fragments[this.i++];
        if (FF) {
          for (this.safeFrom = FF.openStart ? DF(FF.tree, FF.from + FF.offset, 1) - FF.offset : FF.from, this.safeTo = FF.openEnd ? DF(FF.tree, FF.to + FF.offset, -1) - FF.offset : FF.to; this.trees.length;) this.trees.pop(), this.start.pop(), this.index.pop();
          this.trees.push(FF.tree), this.start.push(-FF.offset), this.index.push(0), this.nextStart = this.safeFrom
        } else this.nextStart = 1e9
      }
      nodeAt(FF) {
        if (FF < this.nextStart) return null;
        for (; this.fragment && this.safeTo <= FF;) this.nextFragment();
        if (!this.fragment) return null;
        for (;;) {
          let jF = this.trees.length - 1;
          if (jF < 0) return this.nextFragment(), null;
          let pF = this.trees[jF],
            oF = this.index[jF];
          if (oF == pF.children.length) {
            this.trees.pop(), this.start.pop(), this.index.pop();
            continue
          }
          let vF = pF.children[oF],
            WF = this.start[jF] + pF.positions[oF];
          if (WF > FF) return this.nextStart = WF, null;
          if (vF instanceof HF.B) {
            if (WF == FF) {
              if (WF < this.safeFrom) return null;
              let FF = WF + vF.length;
              if (FF <= this.safeTo) {
                let jF = vF.prop(HF.g.lookAhead);
                if (!jF || FF + jF < this.fragment.to) return vF
              }
            }
            this.index[jF]++, WF + vF.length >= Math.max(this.safeFrom, FF) && (this.trees.push(vF), this.start.push(WF), this.index.push(0))
          } else this.index[jF]++, this.nextStart = WF + vF.length
        }
      }
    }
    class bF {
      constructor(FF, jF) {
        this.stream = jF, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = FF.tokenizers.map((FF => new zF))
      }
      getActions(FF) {
        let jF = 0,
          pF = null,
          {
            parser: HF
          } = FF.p,
          {
            tokenizers: oF
          } = HF,
          vF = HF.stateSlot(FF.state, 3),
          WF = FF.curContext ? FF.curContext.hash : 0,
          tF = 0;
        for (let KF = 0; KF < oF.length; KF++) {
          if (0 == (1 << KF & vF)) continue;
          let HF = oF[KF],
            zF = this.tokens[KF];
          if ((!pF || HF.fallback) && ((HF.contextual || zF.start != FF.pos || zF.mask != vF || zF.context != WF) && (this.updateCachedToken(zF, HF, FF), zF.mask = vF, zF.context = WF), zF.lookAhead > zF.end + 25 && (tF = Math.max(zF.lookAhead, tF)), 0 != zF.value)) {
            let oF = jF;
            if (zF.extended > -1 && (jF = this.addActions(FF, zF.extended, zF.end, jF)), jF = this.addActions(FF, zF.value, zF.end, jF), !HF.extend && (pF = zF, jF > oF)) break
          }
        }
        for (; this.actions.length > jF;) this.actions.pop();
        return tF && FF.setLookAhead(tF), pF || FF.pos != this.stream.end || (pF = new zF, pF.value = FF.p.parser.eofTerm, pF.start = pF.end = FF.pos, jF = this.addActions(FF, pF.value, pF.end, jF)), this.mainToken = pF, this.actions
      }
      getMainToken(FF) {
        if (this.mainToken) return this.mainToken;
        let jF = new zF,
          {
            pos: pF,
            p: HF
          } = FF;
        return jF.start = pF, jF.end = Math.min(pF + 1, HF.stream.end), jF.value = pF == HF.stream.end ? HF.parser.eofTerm : 0, jF
      }
      updateCachedToken(FF, jF, pF) {
        let HF = this.stream.clipPos(pF.pos);
        if (jF.token(this.stream.reset(HF, FF), pF), FF.value > -1) {
          let {
            parser: jF
          } = pF.p;
          for (let HF = 0; HF < jF.specialized.length; HF++)
            if (jF.specialized[HF] == FF.value) {
              let oF = jF.specializers[HF](this.stream.read(FF.start, FF.end), pF);
              if (oF >= 0 && pF.p.parser.dialect.allows(oF >> 1)) {
                0 == (1 & oF) ? FF.value = oF >> 1 : FF.extended = oF >> 1;
                break
              }
            }
        } else FF.value = 0, FF.end = this.stream.clipPos(HF + 1)
      }
      putAction(FF, jF, pF, HF) {
        for (let oF = 0; oF < HF; oF += 3)
          if (this.actions[oF] == FF) return HF;
        return this.actions[HF++] = FF, this.actions[HF++] = jF, this.actions[HF++] = pF, HF
      }
      addActions(FF, jF, pF, HF) {
        let {
          state: oF
        } = FF, {
          parser: vF
        } = FF.p, {
          data: WF
        } = vF;
        for (let tF = 0; tF < 2; tF++)
          for (let FF = vF.stateSlot(oF, tF ? 2 : 1);; FF += 3) {
            if (65535 == WF[FF]) {
              if (1 != WF[FF + 1]) {
                0 == HF && 2 == WF[FF + 1] && (HF = this.putAction(IF(WF, FF + 2), jF, pF, HF));
                break
              }
              FF = IF(WF, FF + 2)
            }
            WF[FF] == jF && (HF = this.putAction(IF(WF, FF + 1), jF, pF, HF))
          }
        return HF
      }
    }
    class OF {
      constructor(FF, jF, pF, HF) {
        this.parser = FF, this.input = jF, this.TZ = HF, this.recovering = 0, this.nextStackID = 9812, this.minStackPos = 0, this.reused = [], this.stoppedAt = null, this.lastBigReductionStart = -1, this.lastBigReductionSize = 0, this.bigReductionCount = 0, this.stream = new qF(jF, HF), this.tokens = new bF(FF, this.stream), this.topTerm = FF.top[1];
        let {
          from: vF
        } = HF[0];
        this.stacks = [oF.start(this, FF.top[0], vF)], this.fragments = pF.length && this.stream.end - vF > 4 * FF.bufferLength ? new hF(pF, FF.nodeSet) : null
      }
      get parsedPos() {
        return this.minStackPos
      }
      advance() {
        let FF, jF, pF = this.stacks,
          HF = this.minStackPos,
          oF = this.stacks = [];
        if (this.bigReductionCount > 300 && 1 == pF.length) {
          let [FF] = pF;
          for (; FF.forceReduce() && FF.stack.length && FF.stack[FF.stack.length - 2] >= this.lastBigReductionStart;);
          this.bigReductionCount = this.lastBigReductionSize = 0
        }
        for (let vF = 0; vF < pF.length; vF++) {
          let WF = pF[vF];
          for (;;) {
            if (this.tokens.mainToken = null, WF.pos > HF) oF.push(WF);
            else {
              if (this.advanceStack(WF, oF, pF)) continue;
              {
                FF || (FF = [], jF = []), FF.push(WF);
                let pF = this.tokens.getMainToken(WF);
                jF.push(pF.value, pF.end)
              }
            }
            break
          }
        }
        if (!oF.length) {
          let jF = FF && function(FF) {
            let jF = null;
            for (let pF of FF) {
              let FF = pF.p.stoppedAt;
              (pF.pos == pF.p.stream.end || null != FF && pF.pos > FF) && pF.p.parser.stateFlag(pF.state, 2) && (!jF || jF.score < pF.score) && (jF = pF)
            }
            return jF
          }(FF);
          if (jF) return JF && console.log("Finish with " + this.stackID(jF)), this.stackToTree(jF);
          if (this.parser.strict) throw JF && FF && console.log("Stuck with token " + (this.tokens.mainToken ? this.parser.getName(this.tokens.mainToken.value) : "none")), new SyntaxError("No parse at " + HF);
          this.recovering || (this.recovering = 5)
        }
        if (this.recovering && FF) {
          let pF = null != this.stoppedAt && FF[0].pos > this.stoppedAt ? FF[0] : this.runRecovery(FF, jF, oF);
          if (pF) return JF && console.log("Force-finish " + this.stackID(pF)), this.stackToTree(pF.forceAll())
        }
        if (this.recovering) {
          let FF = 1 == this.recovering ? 1 : 3 * this.recovering;
          if (oF.length > FF)
            for (oF.sort(((FF, jF) => jF.score - FF.score)); oF.length > FF;) oF.pop();
          oF.some((FF => FF.reducePos > HF)) && this.recovering--
        } else if (oF.length > 1) {
          FF: for (let FF = 0; FF < oF.length - 1; FF++) {
            let jF = oF[FF];
            for (let pF = FF + 1; pF < oF.length; pF++) {
              let HF = oF[pF];
              if (jF.sameState(HF) || jF.buffer.length > 500 && HF.buffer.length > 500) {
                if (!((jF.score - HF.score || jF.buffer.length - HF.buffer.length) > 0)) {
                  oF.splice(FF--, 1);
                  continue FF
                }
                oF.splice(pF--, 1)
              }
            }
          }
          oF.length > 12 && (oF.sort(((FF, jF) => jF.score - FF.score)), oF.splice(12, oF.length - 12))
        }
        this.minStackPos = oF[0].pos;
        for (let vF = 1; vF < oF.length; vF++) oF[vF].pos < this.minStackPos && (this.minStackPos = oF[vF].pos);
        return null
      }
      stopAt(FF) {
        if (null != this.stoppedAt && this.stoppedAt < FF) throw new RangeError("Can't move stoppedAt forward");
        this.stoppedAt = FF
      }
      advanceStack(FF, jF, pF) {
        let oF = FF.pos,
          {
            parser: vF
          } = this,
          WF = JF ? this.stackID(FF) + " -> " : "";
        if (null != this.stoppedAt && oF > this.stoppedAt) return FF.forceReduce() ? FF : null;
        if (this.fragments) {
          let jF = FF.curContext && FF.curContext.tracker.strict,
            pF = jF ? FF.curContext.hash : 0;
          for (let tF = this.fragments.nodeAt(oF); tF;) {
            let oF = this.parser.nodeSet.types[tF.type.id] == tF.type ? vF.getGoto(FF.state, tF.type.id) : -1;
            if (oF > -1 && tF.length && (!jF || (tF.prop(HF.g.contextHash) || 0) == pF)) return FF.useNode(tF, oF), JF && console.log(WF + this.stackID(FF) + ` (via reuse of ${vF.getName(tF.type.id)})`), !0;
            if (!(tF instanceof HF.B) || 0 == tF.children.length || tF.positions[0] > 0) break;
            let KF = tF.children[0];
            if (!(KF instanceof HF.B && 0 == tF.positions[0])) break;
            tF = KF
          }
        }
        let tF = vF.stateSlot(FF.state, 4);
        if (tF > 0) return FF.reduce(tF), JF && console.log(WF + this.stackID(FF) + ` (via always-reduce ${vF.getName(65535&tF)})`), !0;
        if (FF.stack.length >= 8400)
          for (; FF.stack.length > 6e3 && FF.forceReduce(););
        let KF = this.tokens.getActions(FF);
        for (let HF = 0; HF < KF.length;) {
          let tF = KF[HF++],
            zF = KF[HF++],
            CF = KF[HF++],
            qF = HF == KF.length || !pF,
            gF = qF ? FF : FF.split(),
            iF = this.tokens.mainToken;
          if (gF.apply(tF, zF, iF ? iF.start : gF.pos, CF), JF && console.log(WF + this.stackID(gF) + ` (via ${0==(65536&tF)?"shift":`reduce of ${vF.getName(65535&tF)}`} for ${vF.getName(zF)} @ ${oF}${gF==FF?"":", split"})`), qF) return !0;
          gF.pos > oF ? jF.push(gF) : pF.push(gF)
        }
        return !1
      }
      advanceFully(FF, jF) {
        let pF = FF.pos;
        for (;;) {
          if (!this.advanceStack(FF, null, null)) return !1;
          if (FF.pos > pF) return YF(FF, jF), !0
        }
      }
      runRecovery(FF, jF, pF) {
        let HF = null,
          oF = !1;
        for (let vF = 0; vF < FF.length; vF++) {
          let WF = FF[vF],
            tF = jF[vF << 1],
            KF = jF[1 + (vF << 1)],
            zF = JF ? this.stackID(WF) + " -> " : "";
          if (WF.deadEnd) {
            if (oF) continue;
            if (oF = !0, WF.restart(), JF && console.log(zF + this.stackID(WF) + " (restarted)"), this.advanceFully(WF, pF)) continue
          }
          let CF = WF.split(),
            qF = zF;
          for (let FF = 0; FF < 10 && CF.forceReduce(); FF++) {
            if (JF && console.log(qF + this.stackID(CF) + " (via force-reduce)"), this.advanceFully(CF, pF)) break;
            JF && (qF = this.stackID(CF) + " -> ")
          }
          for (let FF of WF.recoverByInsert(tF)) JF && console.log(zF + this.stackID(FF) + " (via recover-insert)"), this.advanceFully(FF, pF);
          this.stream.end > WF.pos ? (KF == WF.pos && (KF++, tF = 0), WF.recoverByDelete(tF, KF), JF && console.log(zF + this.stackID(WF) + ` (via recover-delete ${this.parser.getName(tF)})`), YF(WF, pF)) : (!HF || HF.score < CF.score) && (HF = CF)
        }
        return HF
      }
      stackToTree(FF) {
        return FF.close(), HF.B.build({
          buffer: tF.create(FF),
          nodeSet: this.parser.nodeSet,
          topID: this.topTerm,
          maxBufferLength: this.parser.bufferLength,
          reused: this.reused,
          start: this.TZ[0].from,
          length: FF.pos - this.TZ[0].from,
          minRepeatType: this.parser.minRepeatTerm
        })
      }
      stackID(FF) {
        let jF = (RF || (RF = new WeakMap)).get(FF);
        return jF || RF.set(FF, jF = String.fromCodePoint(this.nextStackID++)), jF + FF
      }
    }

    function YF(FF, jF) {
      for (let pF = 0; pF < jF.length; pF++) {
        let HF = jF[pF];
        if (HF.pos == FF.pos && HF.sameState(FF)) return void(jF[pF].score < FF.score && (jF[pF] = FF))
      }
      jF.push(FF)
    }
    class XF {
      constructor(FF, jF, pF) {
        this.source = FF, this.flags = jF, this.disabled = pF
      }
      allows(FF) {
        return !this.disabled || 0 == this.disabled[FF]
      }
    }
    const QF = FF => FF;
    class mF extends HF.u {
      constructor(FF) {
        if (super(), this.wrappers = [], 14 != FF.version) throw new RangeError(`Parser version (${FF.version}) doesn't match runtime version (14)`);
        let jF = FF.nodeNames.split(" ");
        this.minRepeatTerm = jF.length;
        for (let HF = 0; HF < FF.repeatNodeCount; HF++) jF.push("");
        let pF = Object.keys(FF.topRules).map((jF => FF.topRules[jF][1])),
          oF = [];
        for (let HF = 0; HF < jF.length; HF++) oF.push([]);

        function vF(FF, jF, pF) {
          oF[FF].push([jF, jF.deserialize(String(pF))])
        }
        if (FF.nodeProps)
          for (let tF of FF.nodeProps) {
            let FF = tF[0];
            "string" == typeof FF && (FF = HF.g[FF]);
            for (let jF = 1; jF < tF.length;) {
              let pF = tF[jF++];
              if (pF >= 0) vF(pF, FF, tF[jF++]);
              else {
                let HF = tF[jF + -pF];
                for (let oF = -pF; oF > 0; oF--) vF(tF[jF++], FF, HF);
                jF++
              }
            }
          }
        this.nodeSet = new HF.j(jF.map(((jF, vF) => HF.m.define({
          name: vF >= this.minRepeatTerm ? void 0 : jF,
          id: vF,
          props: oF[vF],
          top: pF.indexOf(vF) > -1,
          error: 0 == vF,
          skipped: FF.skippedNodes && FF.skippedNodes.indexOf(vF) > -1
        })))), FF.propSources && (this.nodeSet = this.nodeSet.extend(...FF.propSources)), this.strict = !1, this.bufferLength = HF.d;
        let WF = KF(FF.tokenData);
        this.context = FF.context, this.specializerSpecs = FF.specialized || [], this.specialized = new Uint16Array(this.specializerSpecs.length);
        for (let HF = 0; HF < this.specializerSpecs.length; HF++) this.specialized[HF] = this.specializerSpecs[HF].term;
        this.specializers = this.specializerSpecs.map(MF), this.states = KF(FF.states, Uint32Array), this.data = KF(FF.stateData), this.goto = KF(FF.goto), this.maxTerm = FF.maxTerm, this.tokenizers = FF.tokenizers.map((FF => "number" == typeof FF ? new gF(WF, FF) : FF)), this.topRules = FF.topRules, this.dialects = FF.dialects || {}, this.dynamicPrecedences = FF.dynamicPrecedences || null, this.tokenPrecTable = FF.tokenPrec, this.termNames = FF.termNames || null, this.maxNode = this.nodeSet.types.length - 1, this.dialect = this.parseDialect(), this.top = this.topRules[Object.keys(this.topRules)[0]]
      }
      createParse(FF, jF, pF) {
        let HF = new OF(this, FF, jF, pF);
        for (let oF of this.wrappers) HF = oF(HF, FF, jF, pF);
        return HF
      }
      getGoto(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          HF = this.goto;
        if (jF >= HF[0]) return -1;
        for (let oF = HF[jF + 1];;) {
          let jF = HF[oF++],
            vF = 1 & jF,
            WF = HF[oF++];
          if (vF && pF) return WF;
          for (let pF = oF + (jF >> 1); oF < pF; oF++)
            if (HF[oF] == FF) return WF;
          if (vF) return -1
        }
      }
      hasAction(FF, jF) {
        let pF = this.data;
        for (let HF = 0; HF < 2; HF++)
          for (let oF, vF = this.stateSlot(FF, HF ? 2 : 1);; vF += 3) {
            if (65535 == (oF = pF[vF])) {
              if (1 != pF[vF + 1]) {
                if (2 == pF[vF + 1]) return IF(pF, vF + 2);
                break
              }
              oF = pF[vF = IF(pF, vF + 2)]
            }
            if (oF == jF || 0 == oF) return IF(pF, vF + 1)
          }
        return 0
      }
      stateSlot(FF, jF) {
        return this.states[6 * FF + jF]
      }
      stateFlag(FF, jF) {
        return (this.stateSlot(FF, 0) & jF) > 0
      }
      validAction(FF, jF) {
        return !!this.allActions(FF, (FF => FF == jF || null))
      }
      allActions(FF, jF) {
        let pF = this.stateSlot(FF, 4),
          HF = pF ? jF(pF) : void 0;
        for (let oF = this.stateSlot(FF, 1); null == HF; oF += 3) {
          if (65535 == this.data[oF]) {
            if (1 != this.data[oF + 1]) break;
            oF = IF(this.data, oF + 2)
          }
          HF = jF(IF(this.data, oF + 1))
        }
        return HF
      }
      nextStates(FF) {
        let jF = [];
        for (let pF = this.stateSlot(FF, 1);; pF += 3) {
          if (65535 == this.data[pF]) {
            if (1 != this.data[pF + 1]) break;
            pF = IF(this.data, pF + 2)
          }
          if (0 == (1 & this.data[pF + 2])) {
            let FF = this.data[pF + 1];
            jF.some(((jF, pF) => 1 & pF && jF == FF)) || jF.push(this.data[pF], FF)
          }
        }
        return jF
      }
      configure(FF) {
        let jF = Object.assign(Object.create(mF.prototype), this);
        if (FF.props && (jF.nodeSet = this.nodeSet.extend(...FF.props)), FF.top) {
          let pF = this.topRules[FF.top];
          if (!pF) throw new RangeError(`Invalid top rule name ${FF.top}`);
          jF.top = pF
        }
        return FF.tokenizers && (jF.tokenizers = this.tokenizers.map((jF => {
          let pF = FF.tokenizers.find((FF => FF.from == jF));
          return pF ? pF.to : jF
        }))), FF.specializers && (jF.specializers = this.specializers.slice(), jF.specializerSpecs = this.specializerSpecs.map(((pF, HF) => {
          let oF = FF.specializers.find((FF => FF.from == pF.external));
          if (!oF) return pF;
          let vF = Object.assign(Object.assign({}, pF), {
            external: oF.to
          });
          return jF.specializers[HF] = MF(vF), vF
        }))), FF.contextTracker && (jF.context = FF.contextTracker), FF.dialect && (jF.dialect = this.parseDialect(FF.dialect)), null != FF.strict && (jF.strict = FF.strict), FF.wrap && (jF.wrappers = jF.wrappers.concat(FF.wrap)), null != FF.bufferLength && (jF.bufferLength = FF.bufferLength), jF
      }
      hasWrappers() {
        return this.wrappers.length > 0
      }
      getName(FF) {
        return this.termNames ? this.termNames[FF] : String(FF <= this.maxNode && this.nodeSet.types[FF].name || FF)
      }
      get eofTerm() {
        return this.maxNode + 1
      }
      get topNode() {
        return this.nodeSet.types[this.top[1]]
      }
      dynamicPrecedence(FF) {
        let jF = this.dynamicPrecedences;
        return null == jF ? 0 : jF[FF] || 0
      }
      parseDialect(FF) {
        let jF = Object.keys(this.dialects),
          pF = jF.map((() => !1));
        if (FF)
          for (let oF of FF.split(" ")) {
            let FF = jF.indexOf(oF);
            FF >= 0 && (pF[FF] = !0)
          }
        let HF = null;
        for (let oF = 0; oF < jF.length; oF++)
          if (!pF[oF])
            for (let FF, pF = this.dialects[jF[oF]]; 65535 != (FF = this.data[pF++]);)(HF || (HF = new Uint8Array(this.maxTerm + 1)))[FF] = 1;
        return new XF(FF, pF, HF)
      }
      static deserialize(FF) {
        return new mF(FF)
      }
    }

    function IF(FF, jF) {
      return FF[jF] | FF[jF + 1] << 16
    }

    function MF(FF) {
      if (FF.external) {
        let jF = FF.extend ? 1 : 0;
        return (pF, HF) => FF.external(pF, HF) << 1 | jF
      }
      return FF.get
    }
    var TF = pF(54748);
    const LF = [9, 10, 11, 12, 13, 32, 133, 160, 5760, 8192, 8193, 8194, 8195, 8196, 8197, 8198, 8199, 8200, 8201, 8202, 8232, 8233, 8239, 8287, 12288],
      xF = new class {
        constructor(FF) {
          this.start = FF.start, this.shift = FF.shift || QF, this.reduce = FF.reduce || QF, this.reuse = FF.reuse || QF, this.hash = FF.hash || (() => 0), this.strict = !1 !== FF.strict
        }
      }({
        start: !1,
        shift: (FF, jF) => 5 == jF || 6 == jF || 320 == jF ? FF : 321 == jF,
        strict: !1
      }),
      fF = new lF(((FF, jF) => {
        let {
          next: pF
        } = FF;
        (125 == pF || -1 == pF || jF.context) && FF.acceptToken(318)
      }), {
        contextual: !0,
        fallback: !0
      }),
      aF = new lF(((FF, jF) => {
        let pF, {
          next: HF
        } = FF;
        LF.indexOf(HF) > -1 || (47 != HF || 47 != (pF = FF.peek(1)) && 42 != pF) && (125 == HF || 59 == HF || -1 == HF || jF.context || FF.acceptToken(316))
      }), {
        contextual: !0
      }),
      VF = new lF(((FF, jF) => {
        91 != FF.next || jF.context || FF.acceptToken(317)
      }), {
        contextual: !0
      }),
      EF = new lF(((FF, jF) => {
        let {
          next: pF
        } = FF;
        if (43 == pF || 45 == pF) {
          if (FF.advance(), pF == FF.next) {
            FF.advance();
            let pF = !jF.context && jF.canShift(1);
            FF.acceptToken(pF ? 1 : 2)
          }
        } else 63 == pF && 46 == FF.peek(1) && (FF.advance(), FF.advance(), (FF.next < 48 || FF.next > 57) && FF.acceptToken(3))
      }), {
        contextual: !0
      });

    function dF(FF, jF) {
      return FF >= 65 && FF <= 90 || FF >= 97 && FF <= 122 || 95 == FF || FF >= 192 || !jF && FF >= 48 && FF <= 57
    }
    const nF = new lF(((FF, jF) => {
        if (60 != FF.next || !jF.dialectEnabled(0)) return;
        if (FF.advance(), 47 == FF.next) return;
        let pF = 0;
        for (; LF.indexOf(FF.next) > -1;) FF.advance(), pF++;
        if (dF(FF.next, !0)) {
          for (FF.advance(), pF++; dF(FF.next, !1);) FF.advance(), pF++;
          for (; LF.indexOf(FF.next) > -1;) FF.advance(), pF++;
          if (44 == FF.next) return;
          for (let jF = 0;; jF++) {
            if (7 == jF) {
              if (!dF(FF.next, !0)) return;
              break
            }
            if (FF.next != "extends".charCodeAt(jF)) break;
            FF.advance(), pF++
          }
        }
        FF.acceptToken(4, -pF)
      })),
      BF = (0, TF.f)({
        "get set async static": TF.l.modifier,
        "for while do if else switch try catch finally return throw break continue default case defer": TF.l.controlKeyword,
        "in of await yield void typeof delete instanceof as satisfies": TF.l.operatorKeyword,
        "let var const using function class extends": TF.l.definitionKeyword,
        "import export from": TF.l.moduleKeyword,
        "with debugger new": TF.l.keyword,
        TemplateString: TF.l.special(TF.l.string),
        super: TF.l.atom,
        BooleanLiteral: TF.l.bool,
        this: TF.l.self,
        null: TF.l.null,
        Star: TF.l.modifier,
        VariableName: TF.l.variableName,
        "CallExpression/VariableName TaggedTemplateExpression/VariableName": TF.l.function(TF.l.variableName),
        VariableDefinition: TF.l.definition(TF.l.variableName),
        Label: TF.l.labelName,
        PropertyName: TF.l.propertyName,
        PrivatePropertyName: TF.l.special(TF.l.propertyName),
        "CallExpression/MemberExpression/PropertyName": TF.l.function(TF.l.propertyName),
        "FunctionDeclaration/VariableDefinition": TF.l.function(TF.l.definition(TF.l.variableName)),
        "ClassDeclaration/VariableDefinition": TF.l.definition(TF.l.className),
        "NewExpression/VariableName": TF.l.className,
        PropertyDefinition: TF.l.definition(TF.l.propertyName),
        PrivatePropertyDefinition: TF.l.definition(TF.l.special(TF.l.propertyName)),
        UpdateOp: TF.l.updateOperator,
        "LineComment Hashbang": TF.l.lineComment,
        BlockComment: TF.l.blockComment,
        Number: TF.l.number,
        String: TF.l.string,
        Escape: TF.l.escape,
        ArithOp: TF.l.arithmeticOperator,
        LogicOp: TF.l.logicOperator,
        BitOp: TF.l.bitwiseOperator,
        CompareOp: TF.l.compareOperator,
        RegExp: TF.l.regexp,
        Equals: TF.l.definitionOperator,
        Arrow: TF.l.function(TF.l.punctuation),
        ": Spread": TF.l.punctuation,
        "( )": TF.l.paren,
        "[ ]": TF.l.squareBracket,
        "{ }": TF.l.brace,
        "InterpolationStart InterpolationEnd": TF.l.special(TF.l.brace),
        ".": TF.l.derefOperator,
        ", ;": TF.l.separator,
        "@": TF.l.meta,
        TypeName: TF.l.typeName,
        TypeDefinition: TF.l.definition(TF.l.typeName),
        "type enum interface implements namespace module declare": TF.l.definitionKeyword,
        "abstract global Privacy readonly override": TF.l.modifier,
        "is keyof unique infer asserts": TF.l.operatorKeyword,
        JSXAttributeValue: TF.l.attributeValue,
        JSXText: TF.l.content,
        "JSXStartTag JSXStartCloseTag JSXSelfCloseEndTag JSXEndTag": TF.l.angleBracket,
        "JSXIdentifier JSXNameSpacedName": TF.l.tagName,
        "JSXAttribute/JSXIdentifier JSXAttribute/JSXNameSpacedName": TF.l.attributeName,
        "JSXBuiltin/JSXIdentifier": TF.l.standard(TF.l.tagName)
      }),
      AF = {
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
      UF = {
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
      eF = {
        __proto__: null,
        "<": 193
      },
      GF = mF.deserialize({
        version: 14,
        states: "$F|Q%TQlOOO%[QlOOO'_QpOOP(lO`OOO*zQ!0MxO'#CiO+RO#tO'#CjO+aO&jO'#CjO+oO#@ItO'#DaO.QQlO'#DgO.bQlO'#DrO%[QlO'#DzO0fQlO'#ESOOQ!0Lf'#E['#E[O1PQ`O'#EXOOQO'#Ep'#EpOOQO'#Il'#IlO1XQ`O'#GsO1dQ`O'#EoO1iQ`O'#EoO3hQ!0MxO'#JrO6[Q!0MxO'#JsO6uQ`O'#F]O6zQ,UO'#FtOOQ!0Lf'#Ff'#FfO7VO7dO'#FfO9XQMhO'#F|O9`Q`O'#F{OOQ!0Lf'#Js'#JsOOQ!0Lb'#Jr'#JrO9eQ`O'#GwOOQ['#K_'#K_O9pQ`O'#IYO9uQ!0LrO'#IZOOQ['#J`'#J`OOQ['#I_'#I_Q`QlOOQ`QlOOO9}Q!L^O'#DvO:UQlO'#EOO:]QlO'#EQO9kQ`O'#GsO:dQMhO'#CoO:rQ`O'#EnO:}Q`O'#EyO;hQMhO'#FeO;xQ`O'#GsOOQO'#K`'#K`O;}Q`O'#K`O<]Q`O'#G{O<]Q`O'#G|O<]Q`O'#HOO9kQ`O'#HRO=SQ`O'#HUO>kQ`O'#CeO>{Q`O'#HcO?TQ`O'#HiO?TQ`O'#HkO`QlO'#HmO?TQ`O'#HoO?TQ`O'#HrO?YQ`O'#HxO?_Q!0LsO'#IOO%[QlO'#IQO?jQ!0LsO'#ISO?uQ!0LsO'#IUO9uQ!0LrO'#IWO@QQ!0MxO'#CiOASQpO'#DlQOQ`OOO%[QlO'#EQOAjQ`O'#ETO:dQMhO'#EnOAuQ`O'#EnOBQQ!bO'#FeOOQ['#Cg'#CgOOQ!0Lb'#Dq'#DqOOQ!0Lb'#Jv'#JvO%[QlO'#JvOOQO'#Jy'#JyOOQO'#Ih'#IhOCQQpO'#EgOOQ!0Lb'#Ef'#EfOOQ!0Lb'#J}'#J}OC|Q!0MSO'#EgODWQpO'#EWOOQO'#Jx'#JxODlQpO'#JyOEyQpO'#EWODWQpO'#EgPFWO&2DjO'#CbPOOO)CD})CD}OOOO'#I`'#I`OFcO#tO,59UOOQ!0Lh,59U,59UOOOO'#Ia'#IaOFqO&jO,59UOGPQ!L^O'#DcOOOO'#Ic'#IcOGWO#@ItO,59{OOQ!0Lf,59{,59{OGfQlO'#IdOGyQ`O'#JtOIxQ!fO'#JtO+}QlO'#JtOJPQ`O,5:ROJgQ`O'#EpOJtQ`O'#KTOKPQ`O'#KSOKPQ`O'#KSOKXQ`O,5;^OK^Q`O'#KROOQ!0Ln,5:^,5:^OKeQlO,5:^OMcQ!0MxO,5:fONSQ`O,5:nONmQ!0LrO'#KQONtQ`O'#KPO9eQ`O'#KPO! YQ`O'#KPO! bQ`O,5;]O! gQ`O'#KPO!#lQ!fO'#JsOOQ!0Lh'#Ci'#CiO%[QlO'#ESO!$[Q!fO,5:sOOQS'#Jz'#JzOOQO-E<j-E<jO9kQ`O,5=_O!$rQ`O,5=_O!$wQlO,5;ZO!&zQMhO'#EkO!(eQ`O,5;ZO!(jQlO'#DyO!(tQpO,5;dO!(|QpO,5;dO%[QlO,5;dOOQ['#FT'#FTOOQ['#FV'#FVO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eOOQ['#FZ'#FZO!)[QlO,5;tOOQ!0Lf,5;y,5;yOOQ!0Lf,5;z,5;zOOQ!0Lf,5;|,5;|O%[QlO'#IpO!+_Q!0LrO,5<iO%[QlO,5;eO!&zQMhO,5;eO!+|QMhO,5;eO!-nQMhO'#E^O%[QlO,5;wOOQ!0Lf,5;{,5;{O!-uQ,UO'#FjO!.rQ,UO'#KXO!.^Q,UO'#KXO!.yQ,UO'#KXOOQO'#KX'#KXO!/_Q,UO,5<SOOOW,5<`,5<`O!/pQlO'#FvOOOW'#Io'#IoO7VO7dO,5<QO!/wQ,UO'#FxOOQ!0Lf,5<Q,5<QO!0hQ$IUO'#CyOOQ!0Lh'#C}'#C}O!0{O#@ItO'#DRO!1iQMjO,5<eO!1pQ`O,5<hO!3YQ(CWO'#GXO!3jQ`O'#GYO!3oQ`O'#GYO!5_Q(CWO'#G^O!6dQpO'#GbOOQO'#Gn'#GnO!,TQMhO'#GmOOQO'#Gp'#GpO!,TQMhO'#GoO!7VQ$IUO'#JlOOQ!0Lh'#Jl'#JlO!7aQ`O'#JkO!7oQ`O'#JjO!7wQ`O'#CuOOQ!0Lh'#C{'#C{O!8YQ`O'#C}OOQ!0Lh'#DV'#DVOOQ!0Lh'#DX'#DXO!8_Q`O,5<eO1SQ`O'#DZO!,TQMhO'#GPO!,TQMhO'#GRO!8gQ`O'#GTO!8lQ`O'#GUO!3oQ`O'#G[O!,TQMhO'#GaO<]Q`O'#JkO!8qQ`O'#EqO!9`Q`O,5<gOOQ!0Lb'#Cr'#CrO!9hQ`O'#ErO!:bQpO'#EsOOQ!0Lb'#KR'#KRO!:iQ!0LrO'#KaO9uQ!0LrO,5=cO`QlO,5>tOOQ['#Jh'#JhOOQ[,5>u,5>uOOQ[-E<]-E<]O!<hQ!0MxO,5:bO!:]QpO,5:`O!?RQ!0MxO,5:jO%[QlO,5:jO!AiQ!0MxO,5:lOOQO,5@z,5@zO!BYQMhO,5=_O!BhQ!0LrO'#JiO9`Q`O'#JiO!ByQ!0LrO,59ZO!CUQpO,59ZO!C^QMhO,59ZO:dQMhO,59ZO!CiQ`O,5;ZO!CqQ`O'#HbO!DVQ`O'#KdO%[QlO,5;}O!:]QpO,5<PO!D_Q`O,5=zO!DdQ`O,5=zO!DiQ`O,5=zO!DwQ`O,5=zO9uQ!0LrO,5=zO<]Q`O,5=jOOQO'#Cy'#CyO!EOQpO,5=gO!EWQMhO,5=hO!EcQ`O,5=jO!EhQ!bO,5=mO!EpQ`O'#K`O?YQ`O'#HWO9kQ`O'#HYO!EuQ`O'#HYO:dQMhO'#H[O!EzQ`O'#H[OOQ[,5=p,5=pO!FPQ`O'#H]O!FbQ`O'#CoO!FgQ`O,59PO!FqQ`O,59PO!HvQlO,59POOQ[,59P,59PO!IWQ!0LrO,59PO%[QlO,59PO!KcQlO'#HeOOQ['#Hf'#HfOOQ['#Hg'#HgO`QlO,5=}O!KyQ`O,5=}O`QlO,5>TO`QlO,5>VO!LOQ`O,5>XO`QlO,5>ZO!LTQ`O,5>^O!LYQlO,5>dOOQ[,5>j,5>jO%[QlO,5>jO9uQ!0LrO,5>lOOQ[,5>n,5>nO#!dQ`O,5>nOOQ[,5>p,5>pO#!dQ`O,5>pOOQ[,5>r,5>rO##QQpO'#D_O%[QlO'#JvO##sQpO'#JvO##}QpO'#DmO#$`QpO'#DmO#&qQlO'#DmO#&xQ`O'#JuO#'QQ`O,5:WO#'VQ`O'#EtO#'eQ`O'#KUO#'mQ`O,5;_O#'rQpO'#DmO#(PQpO'#EVOOQ!0Lf,5:o,5:oO%[QlO,5:oO#(WQ`O,5:oO?YQ`O,5;YO!CUQpO,5;YO!C^QMhO,5;YO:dQMhO,5;YO#(`Q`O,5@bO#(eQ07dO,5:sOOQO-E<f-E<fO#)kQ!0MSO,5;RODWQpO,5:rO#)uQpO,5:rODWQpO,5;RO!ByQ!0LrO,5:rOOQ!0Lb'#Ej'#EjOOQO,5;R,5;RO%[QlO,5;RO#*SQ!0LrO,5;RO#*_Q!0LrO,5;RO!CUQpO,5:rOOQO,5;X,5;XO#*mQ!0LrO,5;RPOOO'#I^'#I^P#+RO&2DjO,58|POOO,58|,58|OOOO-E<^-E<^OOQ!0Lh1G.p1G.pOOOO-E<_-E<_OOOO,59},59}O#+^Q!bO,59}OOOO-E<a-E<aOOQ!0Lf1G/g1G/gO#+cQ!fO,5?OO+}QlO,5?OOOQO,5?U,5?UO#+mQlO'#IdOOQO-E<b-E<bO#+zQ`O,5@`O#,SQ!fO,5@`O#,ZQ`O,5@nOOQ!0Lf1G/m1G/mO%[QlO,5@oO#,cQ`O'#IjOOQO-E<h-E<hO#,ZQ`O,5@nOOQ!0Lb1G0x1G0xOOQ!0Ln1G/x1G/xOOQ!0Ln1G0Y1G0YO%[QlO,5@lO#,wQ!0LrO,5@lO#-YQ!0LrO,5@lO#-aQ`O,5@kO9eQ`O,5@kO#-iQ`O,5@kO#-wQ`O'#ImO#-aQ`O,5@kOOQ!0Lb1G0w1G0wO!(tQpO,5:uO!)PQpO,5:uOOQS,5:w,5:wO#.iQdO,5:wO#.qQMhO1G2yO9kQ`O1G2yOOQ!0Lf1G0u1G0uO#/PQ!0MxO1G0uO#0UQ!0MvO,5;VOOQ!0Lh'#GW'#GWO#0rQ!0MzO'#JlO!$wQlO1G0uO#2}Q!fO'#JwO%[QlO'#JwO#3XQ`O,5:eOOQ!0Lh'#D_'#D_OOQ!0Lf1G1O1G1OO%[QlO1G1OOOQ!0Lf1G1f1G1fO#3^Q`O1G1OO#5rQ!0MxO1G1PO#5yQ!0MxO1G1PO#8aQ!0MxO1G1PO#8hQ!0MxO1G1PO#;OQ!0MxO1G1PO#=fQ!0MxO1G1PO#=mQ!0MxO1G1PO#=tQ!0MxO1G1PO#@[Q!0MxO1G1PO#@cQ!0MxO1G1PO#BpQ?MtO'#CiO#DkQ?MtO1G1`O#DrQ?MtO'#JsO#EVQ!0MxO,5?[OOQ!0Lb-E<n-E<nO#GdQ!0MxO1G1PO#HaQ!0MzO1G1POOQ!0Lf1G1P1G1PO#IdQMjO'#J|O#InQ`O,5:xO#IsQ!0MxO1G1cO#JgQ,UO,5<WO#JoQ,UO,5<XO#JwQ,UO'#FoO#K`Q`O'#FnOOQO'#KY'#KYOOQO'#In'#InO#KeQ,UO1G1nOOQ!0Lf1G1n1G1nOOOW1G1y1G1yO#KvQ?MtO'#JrO#LQQ`O,5<bO!)[QlO,5<bOOOW-E<m-E<mOOQ!0Lf1G1l1G1lO#LVQpO'#KXOOQ!0Lf,5<d,5<dO#L_QpO,5<dO#LdQMhO'#DTOOOO'#Ib'#IbO#LkO#@ItO,59mOOQ!0Lh,59m,59mO%[QlO1G2PO!8lQ`O'#IrO#LvQ`O,5<zOOQ!0Lh,5<w,5<wO!,TQMhO'#IuO#MdQMjO,5=XO!,TQMhO'#IwO#NVQMjO,5=ZO!&zQMhO,5=]OOQO1G2S1G2SO#NaQ!dO'#CrO#NtQ(CWO'#ErO$ |QpO'#GbO$!dQ!dO,5<sO$!kQ`O'#K[O9eQ`O'#K[O$!yQ`O,5<uO$#aQ!dO'#C{O!,TQMhO,5<tO$#kQ`O'#GZO$$PQ`O,5<tO$$UQ!dO'#GWO$$cQ!dO'#K]O$$mQ`O'#K]O!&zQMhO'#K]O$$rQ`O,5<xO$$wQlO'#JvO$%RQpO'#GcO#$`QpO'#GcO$%dQ`O'#GgO!3oQ`O'#GkO$%iQ!0LrO'#ItO$%tQpO,5<|OOQ!0Lp,5<|,5<|O$%{QpO'#GcO$&YQpO'#GdO$&kQpO'#GdO$&pQMjO,5=XO$'QQMjO,5=ZOOQ!0Lh,5=^,5=^O!,TQMhO,5@VO!,TQMhO,5@VO$'bQ`O'#IyO$'vQ`O,5@UO$(OQ`O,59aOOQ!0Lh,59i,59iO$(TQ`O,5@VO$)TQ$IYO,59uOOQ!0Lh'#Jp'#JpO$)vQMjO,5<kO$*iQMjO,5<mO@zQ`O,5<oOOQ!0Lh,5<p,5<pO$*sQ`O,5<vO$*xQMjO,5<{O$+YQ`O'#KPO!$wQlO1G2RO$+_Q`O1G2RO9eQ`O'#KSO9eQ`O'#EtO%[QlO'#EtO9eQ`O'#I{O$+dQ!0LrO,5@{OOQ[1G2}1G2}OOQ[1G4`1G4`OOQ!0Lf1G/|1G/|OOQ!0Lf1G/z1G/zO$-fQ!0MxO1G0UOOQ[1G2y1G2yO!&zQMhO1G2yO%[QlO1G2yO#.tQ`O1G2yO$/jQMhO'#EkOOQ!0Lb,5@T,5@TO$/wQ!0LrO,5@TOOQ[1G.u1G.uO!ByQ!0LrO1G.uO!CUQpO1G.uO!C^QMhO1G.uO$0YQ`O1G0uO$0_Q`O'#CiO$0jQ`O'#KeO$0rQ`O,5=|O$0wQ`O'#KeO$0|Q`O'#KeO$1[Q`O'#JRO$1jQ`O,5AOO$1rQ!fO1G1iOOQ!0Lf1G1k1G1kO9kQ`O1G3fO@zQ`O1G3fO$1yQ`O1G3fO$2OQ`O1G3fO!DiQ`O1G3fO9uQ!0LrO1G3fOOQ[1G3f1G3fO!EcQ`O1G3UO!&zQMhO1G3RO$2TQ`O1G3ROOQ[1G3S1G3SO!&zQMhO1G3SO$2YQ`O1G3SO$2bQpO'#HQOOQ[1G3U1G3UO!6_QpO'#I}O!EhQ!bO1G3XOOQ[1G3X1G3XOOQ[,5=r,5=rO$2jQMhO,5=tO9kQ`O,5=tO$%dQ`O,5=vO9`Q`O,5=vO!CUQpO,5=vO!C^QMhO,5=vO:dQMhO,5=vO$2xQ`O'#KcO$3TQ`O,5=wOOQ[1G.k1G.kO$3YQ!0LrO1G.kO@zQ`O1G.kO$3eQ`O1G.kO9uQ!0LrO1G.kO$5mQ!fO,5AQO$5zQ`O,5AQO9eQ`O,5AQO$6VQlO,5>PO$6^Q`O,5>POOQ[1G3i1G3iO`QlO1G3iOOQ[1G3o1G3oOOQ[1G3q1G3qO?TQ`O1G3sO$6cQlO1G3uO$:gQlO'#HtOOQ[1G3x1G3xO$:tQ`O'#HzO?YQ`O'#H|OOQ[1G4O1G4OO$:|QlO1G4OO9uQ!0LrO1G4UOOQ[1G4W1G4WOOQ!0Lb'#G_'#G_O9uQ!0LrO1G4YO9uQ!0LrO1G4[O$?TQ`O,5@bO!)[QlO,5;`O9eQ`O,5;`O?YQ`O,5:XO!)[QlO,5:XO!CUQpO,5:XO$?YQ?MtO,5:XOOQO,5;`,5;`O$?dQpO'#IeO$?zQ`O,5@aOOQ!0Lf1G/r1G/rO$@SQpO'#IkO$@^Q`O,5@pOOQ!0Lb1G0y1G0yO#$`QpO,5:XOOQO'#Ig'#IgO$@fQpO,5:qOOQ!0Ln,5:q,5:qO#(ZQ`O1G0ZOOQ!0Lf1G0Z1G0ZO%[QlO1G0ZOOQ!0Lf1G0t1G0tO?YQ`O1G0tO!CUQpO1G0tO!C^QMhO1G0tOOQ!0Lb1G5|1G5|O!ByQ!0LrO1G0^OOQO1G0m1G0mO%[QlO1G0mO$@mQ!0LrO1G0mO$@xQ!0LrO1G0mO!CUQpO1G0^ODWQpO1G0^O$AWQ!0LrO1G0mOOQO1G0^1G0^O$AlQ!0MxO1G0mPOOO-E<[-E<[POOO1G.h1G.hOOOO1G/i1G/iO$AvQ!bO,5<iO$BOQ!fO1G4jOOQO1G4p1G4pO%[QlO,5?OO$BYQ`O1G5zO$BbQ`O1G6YO$BjQ!fO1G6ZO9eQ`O,5?UO$BtQ!0MxO1G6WO%[QlO1G6WO$CUQ!0LrO1G6WO$CgQ`O1G6VO$CgQ`O1G6VO9eQ`O1G6VO$CoQ`O,5?XO9eQ`O,5?XOOQO,5?X,5?XO$DTQ`O,5?XO$+YQ`O,5?XOOQO-E<k-E<kOOQS1G0a1G0aOOQS1G0c1G0cO#.lQ`O1G0cOOQ[7+(e7+(eO!&zQMhO7+(eO%[QlO7+(eO$DcQ`O7+(eO$DnQMhO7+(eO$D|Q!0MzO,5=XO$GXQ!0MzO,5=ZO$IdQ!0MzO,5=XO$KuQ!0MzO,5=ZO$NWQ!0MzO,59uO%!]Q!0MzO,5<kO%$hQ!0MzO,5<mO%&sQ!0MzO,5<{OOQ!0Lf7+&a7+&aO%)UQ!0MxO7+&aO%)xQlO'#IfO%*VQ`O,5@cO%*_Q!fO,5@cOOQ!0Lf1G0P1G0PO%*iQ`O7+&jOOQ!0Lf7+&j7+&jO%*nQ?MtO,5:fO%[QlO7+&zO%*xQ?MtO,5:bO%+VQ?MtO,5:jO%+aQ?MtO,5:lO%+kQMhO'#IiO%+uQ`O,5@hOOQ!0Lh1G0d1G0dOOQO1G1r1G1rOOQO1G1s1G1sO%+}Q!jO,5<ZO!)[QlO,5<YOOQO-E<l-E<lOOQ!0Lf7+'Y7+'YOOOW7+'e7+'eOOOW1G1|1G1|O%,YQ`O1G1|OOQ!0Lf1G2O1G2OOOOO,59o,59oO%,_Q!dO,59oOOOO-E<`-E<`OOQ!0Lh1G/X1G/XO%,fQ!0MxO7+'kOOQ!0Lh,5?^,5?^O%-YQMhO1G2fP%-aQ`O'#IrPOQ!0Lh-E<p-E<pO%-}QMjO,5?aOOQ!0Lh-E<s-E<sO%.pQMjO,5?cOOQ!0Lh-E<u-E<uO%.zQ!dO1G2wO%/RQ!dO'#CrO%/iQMhO'#KSO$$wQlO'#JvOOQ!0Lh1G2_1G2_O%/sQ`O'#IqO%0[Q`O,5@vO%0[Q`O,5@vO%0dQ`O,5@vO%0oQ`O,5@vOOQO1G2a1G2aO%0}QMjO1G2`O$+YQ`O'#K[O!,TQMhO1G2`O%1_Q(CWO'#IsO%1lQ`O,5@wO!&zQMhO,5@wO%1tQ!dO,5@wOOQ!0Lh1G2d1G2dO%4UQ!fO'#CiO%4`Q`O,5=POOQ!0Lb,5<},5<}O%4hQpO,5<}OOQ!0Lb,5=O,5=OOCwQ`O,5<}O%4sQpO,5<}OOQ!0Lb,5=R,5=RO$+YQ`O,5=VOOQO,5?`,5?`OOQO-E<r-E<rOOQ!0Lp1G2h1G2hO#$`QpO,5<}O$$wQlO,5=PO%5RQ`O,5=OO%5^QpO,5=OO!,TQMhO'#IuO%6WQMjO1G2sO!,TQMhO'#IwO%6yQMjO1G2uO%7TQMjO1G5qO%7_QMjO1G5qOOQO,5?e,5?eOOQO-E<w-E<wOOQO1G.{1G.{O!,TQMhO1G5qO!,TQMhO1G5qO!:]QpO,59wO%[QlO,59wOOQ!0Lh,5<j,5<jO%7lQ`O1G2ZO!,TQMhO1G2bO%7qQ!0MxO7+'mOOQ!0Lf7+'m7+'mO!$wQlO7+'mO%8eQ`O,5;`OOQ!0Lb,5?g,5?gOOQ!0Lb-E<y-E<yO%8jQ!dO'#K^O#(ZQ`O7+(eO4UQ!fO7+(eO$DfQ`O7+(eO%8tQ!0MvO'#CiO%9XQ!0MvO,5=SO%9lQ`O,5=SO%9tQ`O,5=SOOQ!0Lb1G5o1G5oOOQ[7+$a7+$aO!ByQ!0LrO7+$aO!CUQpO7+$aO!$wQlO7+&aO%9yQ`O'#JQO%:bQ`O,5APOOQO1G3h1G3hO9kQ`O,5APO%:bQ`O,5APO%:jQ`O,5APOOQO,5?m,5?mOOQO-E=P-E=POOQ!0Lf7+'T7+'TO%:oQ`O7+)QO9uQ!0LrO7+)QO9kQ`O7+)QO@zQ`O7+)QO%:tQ`O7+)QOOQ[7+)Q7+)QOOQ[7+(p7+(pO%:yQ!0MvO7+(mO!&zQMhO7+(mO!E^Q`O7+(nOOQ[7+(n7+(nO!&zQMhO7+(nO%;TQ`O'#KbO%;`Q`O,5=lOOQO,5?i,5?iOOQO-E<{-E<{OOQ[7+(s7+(sO%<rQpO'#HZOOQ[1G3`1G3`O!&zQMhO1G3`O%[QlO1G3`O%<yQ`O1G3`O%=UQMhO1G3`O9uQ!0LrO1G3bO$%dQ`O1G3bO9`Q`O1G3bO!CUQpO1G3bO!C^QMhO1G3bO%=dQ`O'#JPO%=xQ`O,5@}O%>QQpO,5@}OOQ!0Lb1G3c1G3cOOQ[7+$V7+$VO@zQ`O7+$VO9uQ!0LrO7+$VO%>]Q`O7+$VO%[QlO1G6lO%[QlO1G6mO%>bQ!0LrO1G6lO%>lQlO1G3kO%>sQ`O1G3kO%>xQlO1G3kOOQ[7+)T7+)TO9uQ!0LrO7+)_O`QlO7+)aOOQ['#Kh'#KhOOQ['#JS'#JSO%?PQlO,5>`OOQ[,5>`,5>`O%[QlO'#HuO%?^Q`O'#HwOOQ[,5>f,5>fO9eQ`O,5>fOOQ[,5>h,5>hOOQ[7+)j7+)jOOQ[7+)p7+)pOOQ[7+)t7+)tOOQ[7+)v7+)vO%?cQpO1G5|O%?}Q?MtO1G0zO%@XQ`O1G0zOOQO1G/s1G/sO%@dQ?MtO1G/sO?YQ`O1G/sO!)[QlO'#DmOOQO,5?P,5?POOQO-E<c-E<cOOQO,5?V,5?VOOQO-E<i-E<iO!CUQpO1G/sOOQO-E<e-E<eOOQ!0Ln1G0]1G0]OOQ!0Lf7+%u7+%uO#(ZQ`O7+%uOOQ!0Lf7+&`7+&`O?YQ`O7+&`O!CUQpO7+&`OOQO7+%x7+%xO$AlQ!0MxO7+&XOOQO7+&X7+&XO%[QlO7+&XO%@nQ!0LrO7+&XO!ByQ!0LrO7+%xO!CUQpO7+%xO%@yQ!0LrO7+&XO%AXQ!0MxO7++rO%[QlO7++rO%AiQ`O7++qO%AiQ`O7++qOOQO1G4s1G4sO9eQ`O1G4sO%AqQ`O1G4sOOQS7+%}7+%}O#(ZQ`O<<LPO4UQ!fO<<LPO%BPQ`O<<LPOOQ[<<LP<<LPO!&zQMhO<<LPO%[QlO<<LPO%BXQ`O<<LPO%BdQ!0MzO,5?aO%DoQ!0MzO,5?cO%FzQ!0MzO1G2`O%I]Q!0MzO1G2sO%KhQ!0MzO1G2uO%MsQ!fO,5?QO%[QlO,5?QOOQO-E<d-E<dO%M}Q`O1G5}OOQ!0Lf<<JU<<JUO%NVQ?MtO1G0uO&!^Q?MtO1G1PO&!eQ?MtO1G1PO&$fQ?MtO1G1PO&$mQ?MtO1G1PO&&nQ?MtO1G1PO&(oQ?MtO1G1PO&(vQ?MtO1G1PO&(}Q?MtO1G1PO&+OQ?MtO1G1PO&+VQ?MtO1G1PO&+^Q!0MxO<<JfO&-UQ?MtO1G1PO&.RQ?MvO1G1PO&/UQ?MvO'#JlO&1[Q?MtO1G1cO&1iQ?MtO1G0UO&1sQMjO,5?TOOQO-E<g-E<gO!)[QlO'#FqOOQO'#KZ'#KZOOQO1G1u1G1uO&1}Q`O1G1tO&2SQ?MtO,5?[OOOW7+'h7+'hOOOO1G/Z1G/ZO&2^Q!dO1G4xOOQ!0Lh7+(Q7+(QP!&zQMhO,5?^O!,TQMhO7+(cO&2eQ`O,5?]O9eQ`O,5?]O$+YQ`O,5?]OOQO-E<o-E<oO&2sQ`O1G6bO&2sQ`O1G6bO&2{Q`O1G6bO&3WQMjO7+'zO&3hQ!dO,5?_O&3rQ`O,5?_O!&zQMhO,5?_OOQO-E<q-E<qO&3wQ!dO1G6cO&4RQ`O1G6cO&4ZQ`O1G2kO!&zQMhO1G2kOOQ!0Lb1G2i1G2iOOQ!0Lb1G2j1G2jO%4hQpO1G2iO!CUQpO1G2iOCwQ`O1G2iOOQ!0Lb1G2q1G2qO&4`QpO1G2iO&4nQ`O1G2kO$+YQ`O1G2jOCwQ`O1G2jO$$wQlO1G2kO&4vQ`O1G2jO&5jQMjO,5?aOOQ!0Lh-E<t-E<tO&6]QMjO,5?cOOQ!0Lh-E<v-E<vO!,TQMhO7++]O&6gQMjO7++]O&6qQMjO7++]OOQ!0Lh1G/c1G/cO&7OQ`O1G/cOOQ!0Lh7+'u7+'uO&7TQMjO7+'|O&7eQ!0MxO<<KXOOQ!0Lf<<KX<<KXO&8XQ`O1G0zO!&zQMhO'#IzO&8^Q`O,5@xO&:`Q!fO<<LPO!&zQMhO1G2nO&:gQ!0LrO1G2nOOQ[<<G{<<G{O!ByQ!0LrO<<G{O&:xQ!0MxO<<I{OOQ!0Lf<<I{<<I{OOQO,5?l,5?lO&;lQ`O,5?lO&;qQ`O,5?lOOQO-E=O-E=OO&<PQ`O1G6kO&<PQ`O1G6kO9kQ`O1G6kO@zQ`O<<LlOOQ[<<Ll<<LlO&<XQ`O<<LlO9uQ!0LrO<<LlO9kQ`O<<LlOOQ[<<LX<<LXO%:yQ!0MvO<<LXOOQ[<<LY<<LYO!E^Q`O<<LYO&<^QpO'#I|O&<iQ`O,5@|O!)[QlO,5@|OOQ[1G3W1G3WOOQO'#JO'#JOO9uQ!0LrO'#JOO&<qQpO,5=uOOQ[,5=u,5=uO&<xQpO'#EgO&=PQpO'#GeO&=UQ`O7+(zO&=ZQ`O7+(zOOQ[7+(z7+(zO!&zQMhO7+(zO%[QlO7+(zO&=cQ`O7+(zOOQ[7+(|7+(|O9uQ!0LrO7+(|O$%dQ`O7+(|O9`Q`O7+(|O!CUQpO7+(|O&=nQ`O,5?kOOQO-E<}-E<}OOQO'#H^'#H^O&=yQ`O1G6iO9uQ!0LrO<<GqOOQ[<<Gq<<GqO@zQ`O<<GqO&>RQ`O7+,WO&>WQ`O7+,XO%[QlO7+,WO%[QlO7+,XOOQ[7+)V7+)VO&>]Q`O7+)VO&>bQlO7+)VO&>iQ`O7+)VOOQ[<<Ly<<LyOOQ[<<L{<<L{OOQ[-E=Q-E=QOOQ[1G3z1G3zO&>nQ`O,5>aOOQ[,5>c,5>cO&>sQ`O1G4QO9eQ`O7+&fO!)[QlO7+&fOOQO7+%_7+%_O&>xQ?MtO1G6ZO?YQ`O7+%_OOQ!0Lf<<Ia<<IaOOQ!0Lf<<Iz<<IzO?YQ`O<<IzOOQO<<Is<<IsO$AlQ!0MxO<<IsO%[QlO<<IsOOQO<<Id<<IdO!ByQ!0LrO<<IdO&?SQ!0LrO<<IsO&?_Q!0MxO<= ^O&?oQ`O<= ]OOQO7+*_7+*_O9eQ`O7+*_OOQ[ANAkANAkO&?wQ!fOANAkO!&zQMhOANAkO#(ZQ`OANAkO4UQ!fOANAkO&@OQ`OANAkO%[QlOANAkO&@WQ!0MzO7+'zO&BiQ!0MzO,5?aO&DtQ!0MzO,5?cO&GPQ!0MzO7+'|O&IbQ!fO1G4lO&IlQ?MtO7+&aO&KpQ?MvO,5=XO&MwQ?MvO,5=ZO&NXQ?MvO,5=XO&NiQ?MvO,5=ZO&NyQ?MvO,59uO'#PQ?MvO,5<kO'%SQ?MvO,5<mO''hQ?MvO,5<{O')^Q?MtO7+'kO')kQ?MtO7+'mO')xQ`O,5<]OOQO7+'`7+'`OOQ!0Lh7+*d7+*dO')}QMjO<<K}OOQO1G4w1G4wO'*UQ`O1G4wO'*aQ`O1G4wO'*oQ`O7++|O'*oQ`O7++|O!&zQMhO1G4yO'*wQ!dO1G4yO'+RQ`O7++}O'+ZQ`O7+(VO'+fQ!dO7+(VOOQ!0Lb7+(T7+(TOOQ!0Lb7+(U7+(UO!CUQpO7+(TOCwQ`O7+(TO'+pQ`O7+(VO!&zQMhO7+(VO$+YQ`O7+(UO'+uQ`O7+(VOCwQ`O7+(UO'+}QMjO<<NwO!,TQMhO<<NwOOQ!0Lh7+$}7+$}O',XQ!dO,5?fOOQO-E<x-E<xO',cQ!0MvO7+(YO!&zQMhO7+(YOOQ[AN=gAN=gO9kQ`O1G5WOOQO1G5W1G5WO',sQ`O1G5WO',xQ`O7+,VO',xQ`O7+,VO9uQ!0LrOANBWO@zQ`OANBWOOQ[ANBWANBWO'-QQ`OANBWOOQ[ANAsANAsOOQ[ANAtANAtO'-VQ`O,5?hOOQO-E<z-E<zO'-bQ?MtO1G6hOOQO,5?j,5?jOOQO-E<|-E<|OOQ[1G3a1G3aO'-lQ`O,5=POOQ[<<Lf<<LfO!&zQMhO<<LfO&=UQ`O<<LfO'-qQ`O<<LfO%[QlO<<LfOOQ[<<Lh<<LhO9uQ!0LrO<<LhO$%dQ`O<<LhO9`Q`O<<LhO'-yQpO1G5VO'.UQ`O7+,TOOQ[AN=]AN=]O9uQ!0LrOAN=]OOQ[<= r<= rOOQ[<= s<= sO'.^Q`O<= rO'.cQ`O<= sOOQ[<<Lq<<LqO'.hQ`O<<LqO'.mQlO<<LqOOQ[1G3{1G3{O?YQ`O7+)lO'.tQ`O<<JQO'/PQ?MtO<<JQOOQO<<Hy<<HyOOQ!0LfAN?fAN?fOOQOAN?_AN?_O$AlQ!0MxOAN?_OOQOAN?OAN?OO%[QlOAN?_OOQO<<My<<MyOOQ[G27VG27VO!&zQMhOG27VO#(ZQ`OG27VO'/ZQ!fOG27VO4UQ!fOG27VO'/bQ`OG27VO'/jQ?MtO<<JfO'/wQ?MvO1G2`O'1mQ?MvO,5?aO'3pQ?MvO,5?cO'5sQ?MvO1G2sO'7vQ?MvO1G2uO'9yQ?MtO<<KXO':WQ?MtO<<I{OOQO1G1w1G1wO!,TQMhOANAiOOQO7+*c7+*cO':eQ`O7+*cO':pQ`O<= hO':xQ!dO7+*eOOQ!0Lb<<Kq<<KqO$+YQ`O<<KqOCwQ`O<<KqO';SQ`O<<KqO!&zQMhO<<KqOOQ!0Lb<<Ko<<KoO!CUQpO<<KoO';_Q!dO<<KqOOQ!0Lb<<Kp<<KpO';iQ`O<<KqO!&zQMhO<<KqO$+YQ`O<<KpO';nQMjOANDcO';xQ!0MvO<<KtOOQO7+*r7+*rO9kQ`O7+*rO'<YQ`O<= qOOQ[G27rG27rO9uQ!0LrOG27rO@zQ`OG27rO!)[QlO1G5SO'<bQ`O7+,SO'<jQ`O1G2kO&=UQ`OANBQOOQ[ANBQANBQO!&zQMhOANBQO'<oQ`OANBQOOQ[ANBSANBSO9uQ!0LrOANBSO$%dQ`OANBSOOQO'#H_'#H_OOQO7+*q7+*qOOQ[G22wG22wOOQ[ANE^ANE^OOQ[ANE_ANE_OOQ[ANB]ANB]O'<wQ`OANB]OOQ[<<MW<<MWO!)[QlOAN?lOOQOG24yG24yO$AlQ!0MxOG24yO#(ZQ`OLD,qOOQ[LD,qLD,qO!&zQMhOLD,qO'<|Q!fOLD,qO'=TQ?MvO7+'zO'>yQ?MvO,5?aO'@|Q?MvO,5?cO'CPQ?MvO7+'|O'DuQMjOG27TOOQO<<M}<<M}OOQ!0LbANA]ANA]O$+YQ`OANA]OCwQ`OANA]O'EVQ!dOANA]OOQ!0LbANAZANAZO'E^Q`OANA]O!&zQMhOANA]O'EiQ!dOANA]OOQ!0LbANA[ANA[OOQO<<N^<<N^OOQ[LD-^LD-^O9uQ!0LrOLD-^O'EsQ?MtO7+*nOOQO'#Gf'#GfOOQ[G27lG27lO&=UQ`OG27lO!&zQMhOG27lOOQ[G27nG27nO9uQ!0LrOG27nOOQ[G27wG27wO'E}Q?MtOG25WOOQOLD*eLD*eOOQ[!$(!]!$(!]O#(ZQ`O!$(!]O!&zQMhO!$(!]O'FXQ!0MzOG27TOOQ!0LbG26wG26wO$+YQ`OG26wO'HjQ`OG26wOCwQ`OG26wO'HuQ!dOG26wO!&zQMhOG26wOOQ[!$(!x!$(!xOOQ[LD-WLD-WO&=UQ`OLD-WOOQ[LD-YLD-YOOQ[!)9Ew!)9EwO#(ZQ`O!)9EwOOQ!0LbLD,cLD,cO$+YQ`OLD,cOCwQ`OLD,cO'H|Q`OLD,cO'IXQ!dOLD,cOOQ[!$(!r!$(!rOOQ[!.K;c!.K;cO'I`Q?MvOG27TOOQ!0Lb!$( }!$( }O$+YQ`O!$( }OCwQ`O!$( }O'KUQ`O!$( }OOQ!0Lb!)9Ei!)9EiO$+YQ`O!)9EiOCwQ`O!)9EiOOQ!0Lb!.K;T!.K;TO$+YQ`O!.K;TOOQ!0Lb!4/0o!4/0oO!)[QlO'#DzO1PQ`O'#EXO'KaQ!fO'#JrO'KhQ!L^O'#DvO'KoQlO'#EOO'KvQ!fO'#CiO'N^Q!fO'#CiO!)[QlO'#EQO'NnQlO,5;ZO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO'#IpO(!qQ`O,5<iO!)[QlO,5;eO(!yQMhO,5;eO($dQMhO,5;eO!)[QlO,5;wO!&zQMhO'#GmO(!yQMhO'#GmO!&zQMhO'#GoO(!yQMhO'#GoO1SQ`O'#DZO1SQ`O'#DZO!&zQMhO'#GPO(!yQMhO'#GPO!&zQMhO'#GRO(!yQMhO'#GRO!&zQMhO'#GaO(!yQMhO'#GaO!)[QlO,5:jO($kQpO'#D_O($uQpO'#JvO!)[QlO,5@oO'NnQlO1G0uO(%PQ?MtO'#CiO!)[QlO1G2PO!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO(%ZQ!dO'#CrO!&zQMhO,5<tO(!yQMhO,5<tO'NnQlO1G2RO!)[QlO7+&zO!&zQMhO1G2`O(!yQMhO1G2`O!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO!&zQMhO1G2bO(!yQMhO1G2bO'NnQlO7+'mO'NnQlO7+&aO!&zQMhOANAiO(!yQMhOANAiO(%nQ`O'#EoO(%sQ`O'#EoO(%{Q`O'#F]O(&QQ`O'#EyO(&VQ`O'#KTO(&bQ`O'#KRO(&mQ`O,5;ZO(&rQMjO,5<eO(&yQ`O'#GYO('OQ`O'#GYO('TQ`O,5<eO(']Q`O,5<gO('eQ`O,5;ZO('mQ?MtO1G1`O('tQ`O,5<tO('yQ`O,5<tO((OQ`O,5<vO((TQ`O,5<vO((YQ`O1G2RO((_Q`O1G0uO((dQMjO<<K}O((kQMjO<<K}O((rQMhO'#F|O9`Q`O'#F{OAuQ`O'#EnO!)[QlO,5;tO!3oQ`O'#GYO!3oQ`O'#GYO!3oQ`O'#G[O!3oQ`O'#G[O!,TQMhO7+(cO!,TQMhO7+(cO%.zQ!dO1G2wO%.zQ!dO1G2wO!&zQMhO,5=]O!&zQMhO,5=]",
        stateData: "()x~O'|OS'}OSTOS(ORQ~OPYOQYOSfOY!VOaqOdzOeyOl!POpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!uwO!xxO!|]O$W|O$niO%h}O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO&W!WO&^!XO&`!YO&b!ZO&d![O&g!]O&m!^O&s!_O&u!`O&w!aO&y!bO&{!cO(TSO(VTO(YUO(aVO(o[O~OWtO~P`OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa!wOs!nO!S!oO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!xO#W!pO#X!pO#[!zO#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O(O!{O~OP]XR]X[]Xa]Xj]Xr]X!Q]X!S]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X'z]X(a]X(r]X(y]X(z]X~O!g%RX~P(qO_!}O(V#PO(W!}O(X#PO~O_#QO(X#PO(Y#PO(Z#QO~Ox#SO!U#TO(b#TO(c#VO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T<ZO(VTO(YUO(aVO(o[O~O![#ZO!]#WO!Y(hP!Y(vP~P+}O!^#cO~P`OPYOQYOSfOd!jOe!iOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(VTO(YUO(aVO(o[O~Op#mO![#iO!|]O#i#lO#j#iO(T<[O!k(sP~P.iO!l#oO(T#nO~O!x#sO!|]O%h#tO~O#k#uO~O!g#vO#k#uO~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!]$_O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa(fX'z(fX'w(fX!k(fX!Y(fX!_(fX%i(fX!g(fX~P1qO#S$dO#`$eO$Q$eOP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX!_(gX%i(gX~Oa(gX'z(gX'w(gX!Y(gX!k(gXv(gX!g(gX~P4UO#`$eO~O$]$hO$_$gO$f$mO~OSfO!_$nO$i$oO$k$qO~Oh%VOj%dOk%dOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T$sO(VTO(YUO(a$uO(y$}O(z%POg(^P~Ol%[O~P7eO!l%eO~O!S%hO!_%iO(T%gO~O!g%mO~Oa%nO'z%nO~O!Q%rO~P%[O(U!lO~P%[O%n%vO~P%[Oh%VO!l%eO(T%gO(U!lO~Oe%}O!l%eO(T%gO~Oj$RO~O!_&PO(T%gO(U!lO(VTO(YUO`)WP~O!Q&SO!l&RO%j&VO&T&WO~P;SO!x#sO~O%s&YO!S)SX!_)SX(T)SX~O(T&ZO~Ol!PO!u&`O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO~Od&eOe&dO!x&bO%h&cO%{&aO~P<bOd&hOeyOl!PO!_&gO!u&`O!xxO!|]O%h}O%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO~Ob&kO#`&nO%j&iO(U!lO~P=gO!l&oO!u&sO~O!l#oO~O!_XO~Oa%nO'x&{O'z%nO~Oa%nO'x'OO'z%nO~Oa%nO'x'QO'z%nO~O'w]X!Y]Xv]X!k]X&[]X!_]X%i]X!g]X~P(qO!b'_O!c'WO!d'WO(U!lO(VTO(YUO~Os'UO!S'TO!['XO(e'SO!^(iP!^(xP~P@nOn'bO!_'`O(T%gO~Oe'gO!l%eO(T%gO~O!Q&SO!l&RO~Os!nO!S!oO!|<VO#T!pO#U!pO#W!pO#X!pO(U!lO(VTO(YUO(e!mO(o!sO~O!b'mO!c'lO!d'lO#V!pO#['nO#]'nO~PBYOa%nOh%VO!g#vO!l%eO'z%nO(r'pO~O!p'tO#`'rO~PChOs!nO!S!oO(VTO(YUO(e!mO(o!sO~O!_XOs(mX!S(mX!b(mX!c(mX!d(mX!|(mX#T(mX#U(mX#V(mX#W(mX#X(mX#[(mX#](mX(U(mX(V(mX(Y(mX(e(mX(o(mX~O!c'lO!d'lO(U!lO~PDWO(P'xO(Q'xO(R'zO~O_!}O(V'|O(W!}O(X'|O~O_#QO(X'|O(Y'|O(Z#QO~Ov(OO~P%[Ox#SO!U#TO(b#TO(c(RO~O![(TO!Y'WX!Y'^X!]'WX!]'^X~P+}O!](VO!Y(hX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!](VO!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~O!Y(hX~PHRO!Y([O~O!Y(uX!](uX!g(uX!k(uX(r(uX~O#`(uX#k#dX!^(uX~PJUO#`(]O!Y(wX!](wX~O!](^O!Y(vX~O!Y(aO~O#`$eO~PJUO!^(bO~P`OR#zO!Q#yO!S#{O!l#xO(aVOP!na[!naj!nar!na!]!na!p!na#R!na#n!na#o!na#p!na#q!na#r!na#s!na#t!na#u!na#v!na#x!na#z!na#{!na(r!na(y!na(z!na~Oa!na'z!na'w!na!Y!na!k!nav!na!_!na%i!na!g!na~PKlO!k(cO~O!g#vO#`(dO(r'pO!](tXa(tX'z(tX~O!k(tX~PNXO!S%hO!_%iO!|]O#i(iO#j(hO(T%gO~O!](jO!k(sX~O!k(lO~O!S%hO!_%iO#j(hO(T%gO~OP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~O!g#vO!k(gX~P! uOR(nO!Q(mO!l#xO#S$dO!|!{a!S!{a~O!x!{a%h!{a!_!{a#i!{a#j!{a(T!{a~P!#vO!x(rO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~O#k(xO~O![(zO!k(kP~P%[O(e(|O(o[O~O!S)OO!l#xO(e(|O(o[O~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]$_Oa$qa'z$qa'w$qa!k$qa!Y$qa!_$qa%i$qa!g$qa~Ol)dO~P!&zOh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Og(pP~P!,TO!Q)iO!g)hO!_$^X$Z$^X$]$^X$_$^X$f$^X~O!g)hO!_({X$Z({X$]({X$_({X$f({X~O!Q)iO~P!.^O!Q)iO!_({X$Z({X$]({X$_({X$f({X~O!_)kO$Z)oO$])jO$_)jO$f)pO~O![)sO~P!)[O$]$hO$_$gO$f)wO~On$zX!Q$zX#S$zX'y$zX(y$zX(z$zX~OgmXg$zXnmX!]mX#`mX~P!0SOx)yO(b)zO(c)|O~On*VO!Q*OO'y*PO(y$}O(z%PO~Og)}O~P!1WOg*WO~Oh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S*YO!_*ZO!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op*`O![*^O(T*XO!k)OP~P!1uO#k*aO~O!l*bO~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T*dO(VTO(YUO(a$uO(y$}O(z%PO~O![*gO!Y)PP~P!3tOr*sOs!nO!S*iO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO(e!mO~O!^*pO~P!5iO#S$dOn(`X!Q(`X'y(`X(y(`X(z(`X!](`X#`(`X~Og(`X$O(`X~P!6kOn*xO#`*wOg(_X!](_X~O!]*yOg(^X~Oj%dOk%dOl%dO(T&ZOg(^P~Os*|O~Og)}O(T&ZO~O!l+SO~O(T(vO~Op+WO!S%hO![#iO!_%iO!|]O#i#lO#j#iO(T%gO!k(sP~O!g#vO#k+XO~O!S%hO![+ZO!](^O!_%iO(T%gO!Y(vP~Os'[O!S+]O![+[O(VTO(YUO(e(|O~O!^(xP~P!9|O!]+^Oa)TX'z)TX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa!ja!]!ja'z!ja'w!ja!Y!ja!k!jav!ja!_!ja%i!ja!g!ja~P!:tOR#zO!Q#yO!S#{O!l#xO(aVOP!ra[!raj!rar!ra!]!ra!p!ra#R!ra#n!ra#o!ra#p!ra#q!ra#r!ra#s!ra#t!ra#u!ra#v!ra#x!ra#z!ra#{!ra(r!ra(y!ra(z!ra~Oa!ra'z!ra'w!ra!Y!ra!k!rav!ra!_!ra%i!ra!g!ra~P!=[OR#zO!Q#yO!S#{O!l#xO(aVOP!ta[!taj!tar!ta!]!ta!p!ta#R!ta#n!ta#o!ta#p!ta#q!ta#r!ta#s!ta#t!ta#u!ta#v!ta#x!ta#z!ta#{!ta(r!ta(y!ta(z!ta~Oa!ta'z!ta'w!ta!Y!ta!k!tav!ta!_!ta%i!ta!g!ta~P!?rOh%VOn+gO!_'`O%i+fO~O!g+iOa(]X!_(]X'z(]X!](]X~Oa%nO!_XO'z%nO~Oh%VO!l%eO~Oh%VO!l%eO(T%gO~O!g#vO#k(xO~Ob+tO%j+uO(T+qO(VTO(YUO!^)XP~O!]+vO`)WX~O[+zO~O`+{O~O!_&PO(T%gO(U!lO`)WP~O%j,OO~P;SOh%VO#`,SO~Oh%VOn,VO!_$|O~O!_,XO~O!Q,ZO!_XO~O%n%vO~O!x,`O~Oe,eO~Ob,fO(T#nO(VTO(YUO!^)VP~Oe%}O~O%j!QO(T&ZO~P=gO[,kO`,jO~OPYOQYOSfOdzOeyOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!iuO!lZO!oYO!pYO!qYO!svO!xxO!|]O$niO%h}O(VTO(YUO(aVO(o[O~O!_!eO!u!gO$W!kO(T!dO~P!FyO`,jOa%nO'z%nO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa,pOl!OO!uwO%l!OO%m!OO%n!OO~P!IcO!l&oO~O&^,vO~O!_,xO~O&o,zO&q,{OP&laQ&laS&laY&laa&lad&lae&lal&lap&lar&las&lat&laz&la|&la!O&la!S&la!W&la!X&la!_&la!i&la!l&la!o&la!p&la!q&la!s&la!u&la!x&la!|&la$W&la$n&la%h&la%j&la%l&la%m&la%n&la%q&la%s&la%v&la%w&la%y&la&W&la&^&la&`&la&b&la&d&la&g&la&m&la&s&la&u&la&w&la&y&la&{&la'w&la(T&la(V&la(Y&la(a&la(o&la!^&la&e&lab&la&j&la~O(T-QO~Oh!eX!]!RX!^!RX!g!RX!g!eX!l!eX#`!RX~O!]!eX!^!eX~P#!iO!g-VO#`-UOh(jX!]#hX!^#hX!g(jX!l(jX~O!](jX!^(jX~P##[Oh%VO!g-XO!l%eO!]!aX!^!aX~Os!nO!S!oO(VTO(YUO(e!mO~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(VTO(YUO(aVO(o[O~O(T=QO~P#$qO!]-]O!^(iX~O!^-_O~O!g-VO#`-UO!]#hX!^#hX~O!]-`O!^(xX~O!^-bO~O!c-cO!d-cO(U!lO~P#$`O!^-fO~P'_On-iO!_'`O~O!Y-nO~Os!{a!b!{a!c!{a!d!{a#T!{a#U!{a#V!{a#W!{a#X!{a#[!{a#]!{a(U!{a(V!{a(Y!{a(e!{a(o!{a~P!#vO!p-sO#`-qO~PChO!c-uO!d-uO(U!lO~PDWOa%nO#`-qO'z%nO~Oa%nO!g#vO#`-qO'z%nO~Oa%nO!g#vO!p-sO#`-qO'z%nO(r'pO~O(P'xO(Q'xO(R-zO~Ov-{O~O!Y'Wa!]'Wa~P!:tO![.PO!Y'WX!]'WX~P%[O!](VO!Y(ha~O!Y(ha~PHRO!](^O!Y(va~O!S%hO![.TO!_%iO(T%gO!Y'^X!]'^X~O#`.VO!](ta!k(taa(ta'z(ta~O!g#vO~P#,wO!](jO!k(sa~O!S%hO!_%iO#j.ZO(T%gO~Op.`O!S%hO![.]O!_%iO!|]O#i._O#j.]O(T%gO!]'aX!k'aX~OR.dO!l#xO~Oh%VOn.gO!_'`O%i.fO~Oa#ci!]#ci'z#ci'w#ci!Y#ci!k#civ#ci!_#ci%i#ci!g#ci~P!:tOn>]O!Q*OO'y*PO(y$}O(z%PO~O#k#_aa#_a#`#_a'z#_a!]#_a!k#_a!_#_a!Y#_a~P#/sO#k(`XP(`XR(`X[(`Xa(`Xj(`Xr(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X'z(`X(a(`X(r(`X!k(`X!Y(`X'w(`Xv(`X!_(`X%i(`X!g(`X~P!6kO!].tO!k(kX~P!:tO!k.wO~O!Y.yO~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mia#mij#mir#mi!]#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#n#mi~P#3cO#n$OO~P#3cOP$[OR#zOr$aO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO[#mia#mij#mi!]#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#r#mi~P#6QO#r$QO~P#6QOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO(aVOa#mi!]#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#v#mi~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO(aVO(z#}Oa#mi!]#mi#z#mi#{#mi'z#mi(r#mi(y#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#x$UO~P#;VO#x#mi~P#;VO#v$SO~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO(aVO(y#|O(z#}Oa#mi!]#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#z#mi~P#={O#z$WO~P#={OP]XR]X[]Xj]Xr]X!Q]X!S]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X!]]X!^]X~O$O]X~P#@jOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO#z<gO#{<hO(aVO(r$YO(y#|O(z#}O~O$O.{O~P#BwO#S$dO#`<nO$Q<nO$O(gX!^(gX~P! uOa'da!]'da'z'da'w'da!k'da!Y'dav'da!_'da%i'da!g'da~P!:tO[#mia#mij#mir#mi!]#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO(y#mi(z#mi~P#EyOn>]O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P#EyO!]/POg(pX~P!1WOg/RO~Oa$Pi!]$Pi'z$Pi'w$Pi!Y$Pi!k$Piv$Pi!_$Pi%i$Pi!g$Pi~P!:tO$]/SO$_/SO~O$]/TO$_/TO~O!g)hO#`/UO!_$cX$Z$cX$]$cX$_$cX$f$cX~O![/VO~O!_)kO$Z/XO$])jO$_)jO$f/YO~O!]<iO!^(fX~P#BwO!^/ZO~O!g)hO$f({X~O$f/]O~Ov/^O~P!&zOx)yO(b)zO(c/aO~O!S/dO~O(y$}On%aa!Q%aa'y%aa(z%aa!]%aa#`%aa~Og%aa$O%aa~P#L{O(z%POn%ca!Q%ca'y%ca(y%ca!]%ca#`%ca~Og%ca$O%ca~P#MnO!]fX!gfX!kfX!k$zX(rfX~P!0SOp%WO![/mO!](^O(T/lO!Y(vP!Y)PP~P!1uOr*sO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO~Os<}O!S/nO![+[O!^*pO(e<|O!^(xP~P$ [O!k/oO~P#/sO!]/pO!g#vO(r'pO!k)OX~O!k/uO~OnoX!QoX'yoX(yoX(zoX~O!g#vO!koX~P$#OOp/wO!S%hO![*^O!_%iO(T%gO!k)OP~O#k/xO~O!Y$zX!]$zX!g%RX~P!0SO!]/yO!Y)PX~P#/sO!g/{O~O!Y/}O~OpkO(T0OO~P.iOh%VOr0TO!g#vO!l%eO(r'pO~O!g+iO~Oa%nO!]0XO'z%nO~O!^0ZO~P!5iO!c0[O!d0[O(U!lO~P#$`Os!nO!S0]O(VTO(YUO(e!mO~O#[0_O~Og%aa!]%aa#`%aa$O%aa~P!1WOg%ca!]%ca#`%ca$O%ca~P!1WOj%dOk%dOl%dO(T&ZOg'mX!]'mX~O!]*yOg(^a~Og0hO~On0jO#`0iOg(_a!](_a~OR0kO!Q0kO!S0lO#S$dOn}a'y}a(y}a(z}a!]}a#`}a~Og}a$O}a~P$(cO!Q*OO'y*POn$sa(y$sa(z$sa!]$sa#`$sa~Og$sa$O$sa~P$)_O!Q*OO'y*POn$ua(y$ua(z$ua!]$ua#`$ua~Og$ua$O$ua~P$*QO#k0oO~Og%Ta!]%Ta#`%Ta$O%Ta~P!1WO!g#vO~O#k0rO~O!]+^Oa)Ta'z)Ta~OR#zO!Q#yO!S#{O!l#xO(aVOP!ri[!rij!rir!ri!]!ri!p!ri#R!ri#n!ri#o!ri#p!ri#q!ri#r!ri#s!ri#t!ri#u!ri#v!ri#x!ri#z!ri#{!ri(r!ri(y!ri(z!ri~Oa!ri'z!ri'w!ri!Y!ri!k!riv!ri!_!ri%i!ri!g!ri~P$+oOh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op0{O%]0|O(T0zO~P$.VO!g+iOa(]a!_(]a'z(]a!](]a~O#k1SO~O[]X!]fX!^fX~O!]1TO!^)XX~O!^1VO~O[1WO~Ob1YO(T+qO(VTO(YUO~O!_&PO(T%gO`'uX!]'uX~O!]+vO`)Wa~O!k1]O~P!:tO[1`O~O`1aO~O#`1fO~On1iO!_$|O~O(e(|O!^)UP~Oh%VOn1rO!_1oO%i1qO~O[1|O!]1zO!^)VX~O!^1}O~O`2POa%nO'z%nO~O(T#nO(VTO(YUO~O#S$dO#`$eO$Q$eOP(gXR(gX[(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~Oj2SO&[2TOa(gX~P$3pOj2SO#`$eO&[2TO~Oa2VO~P%[Oa2XO~O&e2[OP&ciQ&ciS&ciY&cia&cid&cie&cil&cip&cir&cis&cit&ciz&ci|&ci!O&ci!S&ci!W&ci!X&ci!_&ci!i&ci!l&ci!o&ci!p&ci!q&ci!s&ci!u&ci!x&ci!|&ci$W&ci$n&ci%h&ci%j&ci%l&ci%m&ci%n&ci%q&ci%s&ci%v&ci%w&ci%y&ci&W&ci&^&ci&`&ci&b&ci&d&ci&g&ci&m&ci&s&ci&u&ci&w&ci&y&ci&{&ci'w&ci(T&ci(V&ci(Y&ci(a&ci(o&ci!^&cib&ci&j&ci~Ob2bO!^2`O&j2aO~P`O!_XO!l2dO~O&q,{OP&liQ&liS&liY&lia&lid&lie&lil&lip&lir&lis&lit&liz&li|&li!O&li!S&li!W&li!X&li!_&li!i&li!l&li!o&li!p&li!q&li!s&li!u&li!x&li!|&li$W&li$n&li%h&li%j&li%l&li%m&li%n&li%q&li%s&li%v&li%w&li%y&li&W&li&^&li&`&li&b&li&d&li&g&li&m&li&s&li&u&li&w&li&y&li&{&li'w&li(T&li(V&li(Y&li(a&li(o&li!^&li&e&lib&li&j&li~O!Y2jO~O!]!aa!^!aa~P#BwOs!nO!S!oO![2pO(e!mO!]'XX!^'XX~P@nO!]-]O!^(ia~O!]'_X!^'_X~P!9|O!]-`O!^(xa~O!^2wO~P'_Oa%nO#`3QO'z%nO~Oa%nO!g#vO#`3QO'z%nO~Oa%nO!g#vO!p3UO#`3QO'z%nO(r'pO~Oa%nO'z%nO~P!:tO!]$_Ov$qa~O!Y'Wi!]'Wi~P!:tO!](VO!Y(hi~O!](^O!Y(vi~O!Y(wi!](wi~P!:tO!](ti!k(tia(ti'z(ti~P!:tO#`3WO!](ti!k(tia(ti'z(ti~O!](jO!k(si~O!S%hO!_%iO!|]O#i3]O#j3[O(T%gO~O!S%hO!_%iO#j3[O(T%gO~On3dO!_'`O%i3cO~Oh%VOn3dO!_'`O%i3cO~O#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aav%aa!_%aa%i%aa!g%aa~P#L{O#k%caP%caR%ca[%caa%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%cav%ca!_%ca%i%ca!g%ca~P#MnO#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!]%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aa#`%aav%aa!_%aa%i%aa!g%aa~P#/sO#k%caP%caR%ca[%caa%caj%car%ca!S%ca!]%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%ca#`%cav%ca!_%ca%i%ca!g%ca~P#/sO#k}aP}a[}aa}aj}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a'z}a(a}a(r}a!k}a!Y}a'w}av}a!_}a%i}a!g}a~P$(cO#k$saP$saR$sa[$saa$saj$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa'z$sa(a$sa(r$sa!k$sa!Y$sa'w$sav$sa!_$sa%i$sa!g$sa~P$)_O#k$uaP$uaR$ua[$uaa$uaj$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua'z$ua(a$ua(r$ua!k$ua!Y$ua'w$uav$ua!_$ua%i$ua!g$ua~P$*QO#k%TaP%TaR%Ta[%Taa%Taj%Tar%Ta!S%Ta!]%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta'z%Ta(a%Ta(r%Ta!k%Ta!Y%Ta'w%Ta#`%Tav%Ta!_%Ta%i%Ta!g%Ta~P#/sOa#cq!]#cq'z#cq'w#cq!Y#cq!k#cqv#cq!_#cq%i#cq!g#cq~P!:tO![3lO!]'YX!k'YX~P%[O!].tO!k(ka~O!].tO!k(ka~P!:tO!Y3oO~O$O!na!^!na~PKlO$O!ja!]!ja!^!ja~P#BwO$O!ra!^!ra~P!=[O$O!ta!^!ta~P!?rOg']X!]']X~P!,TO!]/POg(pa~OSfO!_4TO$d4UO~O!^4YO~Ov4ZO~P#/sOa$mq!]$mq'z$mq'w$mq!Y$mq!k$mqv$mq!_$mq%i$mq!g$mq~P!:tO!Y4]O~P!&zO!S4^O~O!Q*OO'y*PO(z%POn'ia(y'ia!]'ia#`'ia~Og'ia$O'ia~P%-fO!Q*OO'y*POn'ka(y'ka(z'ka!]'ka#`'ka~Og'ka$O'ka~P%.XO(r$YO~P#/sO!YfX!Y$zX!]fX!]$zX!g%RX#`fX~P!0SOp%WO(T=WO~P!1uOp4bO!S%hO![4aO!_%iO(T%gO!]'eX!k'eX~O!]/pO!k)Oa~O!]/pO!g#vO!k)Oa~O!]/pO!g#vO(r'pO!k)Oa~Og$|i!]$|i#`$|i$O$|i~P!1WO![4jO!Y'gX!]'gX~P!3tO!]/yO!Y)Pa~O!]/yO!Y)Pa~P#/sOP]XR]X[]Xj]Xr]X!Q]X!S]X!Y]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~Oj%YX!g%YX~P%2OOj4oO!g#vO~Oh%VO!g#vO!l%eO~Oh%VOr4tO!l%eO(r'pO~Or4yO!g#vO(r'pO~Os!nO!S4zO(VTO(YUO(e!mO~O(y$}On%ai!Q%ai'y%ai(z%ai!]%ai#`%ai~Og%ai$O%ai~P%5oO(z%POn%ci!Q%ci'y%ci(y%ci!]%ci#`%ci~Og%ci$O%ci~P%6bOg(_i!](_i~P!1WO#`5QOg(_i!](_i~P!1WO!k5VO~Oa$oq!]$oq'z$oq'w$oq!Y$oq!k$oqv$oq!_$oq%i$oq!g$oq~P!:tO!Y5ZO~O!]5[O!_)QX~P#/sOa$zX!_$zX%^]X'z$zX!]$zX~P!0SO%^5_OaoX!_oX'zoX!]oX~P$#OOp5`O(T#nO~O%^5_O~Ob5fO%j5gO(T+qO(VTO(YUO!]'tX!^'tX~O!]1TO!^)Xa~O[5kO~O`5lO~O[5pO~Oa%nO'z%nO~P#/sO!]5uO#`5wO!^)UX~O!^5xO~Or6OOs!nO!S*iO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!pO#W!pO#X!pO#[5}O#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O!^5|O~P%;eOn6TO!_1oO%i6SO~Oh%VOn6TO!_1oO%i6SO~Ob6[O(T#nO(VTO(YUO!]'sX!^'sX~O!]1zO!^)Va~O(VTO(YUO(e6^O~O`6bO~Oj6eO&[6fO~PNXO!k6gO~P%[Oa6iO~Oa6iO~P%[Ob2bO!^6nO&j2aO~P`O!g6pO~O!g6rOh(ji!](ji!^(ji!g(ji!l(jir(ji(r(ji~O!]#hi!^#hi~P#BwO#`6sO!]#hi!^#hi~O!]!ai!^!ai~P#BwOa%nO#`6|O'z%nO~Oa%nO!g#vO#`6|O'z%nO~O!](tq!k(tqa(tq'z(tq~P!:tO!](jO!k(sq~O!S%hO!_%iO#j7TO(T%gO~O!_'`O%i7WO~On7[O!_'`O%i7WO~O#k'iaP'iaR'ia['iaa'iaj'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia'z'ia(a'ia(r'ia!k'ia!Y'ia'w'iav'ia!_'ia%i'ia!g'ia~P%-fO#k'kaP'kaR'ka['kaa'kaj'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka'z'ka(a'ka(r'ka!k'ka!Y'ka'w'kav'ka!_'ka%i'ka!g'ka~P%.XO#k$|iP$|iR$|i[$|ia$|ij$|ir$|i!S$|i!]$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i'z$|i(a$|i(r$|i!k$|i!Y$|i'w$|i#`$|iv$|i!_$|i%i$|i!g$|i~P#/sO#k%aiP%aiR%ai[%aia%aij%air%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai'z%ai(a%ai(r%ai!k%ai!Y%ai'w%aiv%ai!_%ai%i%ai!g%ai~P%5oO#k%ciP%ciR%ci[%cia%cij%cir%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci'z%ci(a%ci(r%ci!k%ci!Y%ci'w%civ%ci!_%ci%i%ci!g%ci~P%6bO!]'Ya!k'Ya~P!:tO!].tO!k(ki~O$O#ci!]#ci!^#ci~P#BwOP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mij#mir#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#n#mi~P%NdO#n<_O~P%NdOP$[OR#zOr<kO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO[#mij#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#r#mi~P&!lO#r<aO~P&!lOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO(aVO#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#v#mi~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO(aVO(z#}O#z#mi#{#mi$O#mi(r#mi(y#mi!]#mi!^#mi~O#x<eO~P&&uO#x#mi~P&&uO#v<cO~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO(aVO(y#|O(z#}O#{#mi$O#mi(r#mi!]#mi!^#mi~O#z#mi~P&)UO#z<gO~P&)UOa#|y!]#|y'z#|y'w#|y!Y#|y!k#|yv#|y!_#|y%i#|y!g#|y~P!:tO[#mij#mir#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi!]#mi!^#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO(y#mi(z#mi~P&,QOn>^O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P&,QO#S$dOP(`XR(`X[(`Xj(`Xn(`Xr(`X!Q(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X$O(`X'y(`X(a(`X(r(`X(y(`X(z(`X!](`X!^(`X~O$O$Pi!]$Pi!^$Pi~P#BwO$O!ri!^!ri~P$+oOg']a!]']a~P!1WO!^7nO~O!]'da!^'da~P#BwO!Y7oO~P#/sO!g#vO(r'pO!]'ea!k'ea~O!]/pO!k)Oi~O!]/pO!g#vO!k)Oi~Og$|q!]$|q#`$|q$O$|q~P!1WO!Y'ga!]'ga~P#/sO!g7vO~O!]/yO!Y)Pi~P#/sO!]/yO!Y)Pi~O!Y7yO~Oh%VOr8OO!l%eO(r'pO~Oj8QO!g#vO~Or8TO!g#vO(r'pO~O!Q*OO'y*PO(z%POn'ja(y'ja!]'ja#`'ja~Og'ja$O'ja~P&5RO!Q*OO'y*POn'la(y'la(z'la!]'la#`'la~Og'la$O'la~P&5tOg(_q!](_q~P!1WO#`8VOg(_q!](_q~P!1WO!Y8WO~Og%Oq!]%Oq#`%Oq$O%Oq~P!1WOa$oy!]$oy'z$oy'w$oy!Y$oy!k$oyv$oy!_$oy%i$oy!g$oy~P!:tO!g6rO~O!]5[O!_)Qa~O!_'`OP$TaR$Ta[$Taj$Tar$Ta!Q$Ta!S$Ta!]$Ta!l$Ta!p$Ta#R$Ta#n$Ta#o$Ta#p$Ta#q$Ta#r$Ta#s$Ta#t$Ta#u$Ta#v$Ta#x$Ta#z$Ta#{$Ta(a$Ta(r$Ta(y$Ta(z$Ta~O%i7WO~P&8fO%^8[Oa%[i!_%[i'z%[i!]%[i~Oa#cy!]#cy'z#cy'w#cy!Y#cy!k#cyv#cy!_#cy%i#cy!g#cy~P!:tO[8^O~Ob8`O(T+qO(VTO(YUO~O!]1TO!^)Xi~O`8dO~O(e(|O!]'pX!^'pX~O!]5uO!^)Ua~O!^8nO~P%;eO(o!sO~P$&YO#[8oO~O!_1oO~O!_1oO%i8qO~On8tO!_1oO%i8qO~O[8yO!]'sa!^'sa~O!]1zO!^)Vi~O!k8}O~O!k9OO~O!k9RO~O!k9RO~P%[Oa9TO~O!g9UO~O!k9VO~O!](wi!^(wi~P#BwOa%nO#`9_O'z%nO~O!](ty!k(tya(ty'z(ty~P!:tO!](jO!k(sy~O%i9bO~P&8fO!_'`O%i9bO~O#k$|qP$|qR$|q[$|qa$|qj$|qr$|q!S$|q!]$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q'z$|q(a$|q(r$|q!k$|q!Y$|q'w$|q#`$|qv$|q!_$|q%i$|q!g$|q~P#/sO#k'jaP'jaR'ja['jaa'jaj'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja'z'ja(a'ja(r'ja!k'ja!Y'ja'w'jav'ja!_'ja%i'ja!g'ja~P&5RO#k'laP'laR'la['laa'laj'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la'z'la(a'la(r'la!k'la!Y'la'w'lav'la!_'la%i'la!g'la~P&5tO#k%OqP%OqR%Oq[%Oqa%Oqj%Oqr%Oq!S%Oq!]%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq'z%Oq(a%Oq(r%Oq!k%Oq!Y%Oq'w%Oq#`%Oqv%Oq!_%Oq%i%Oq!g%Oq~P#/sO!]'Yi!k'Yi~P!:tO$O#cq!]#cq!^#cq~P#BwO(y$}OP%aaR%aa[%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa$O%aa(a%aa(r%aa!]%aa!^%aa~On%aa!Q%aa'y%aa(z%aa~P&IyO(z%POP%caR%ca[%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca$O%ca(a%ca(r%ca!]%ca!^%ca~On%ca!Q%ca'y%ca(y%ca~P&LQOn>^O!Q*OO'y*PO(z%PO~P&IyOn>^O!Q*OO'y*PO(y$}O~P&LQOR0kO!Q0kO!S0lO#S$dOP}a[}aj}an}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a$O}a'y}a(a}a(r}a(y}a(z}a!]}a!^}a~O!Q*OO'y*POP$saR$sa[$saj$san$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa$O$sa(a$sa(r$sa(y$sa(z$sa!]$sa!^$sa~O!Q*OO'y*POP$uaR$ua[$uaj$uan$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua$O$ua(a$ua(r$ua(y$ua(z$ua!]$ua!^$ua~On>^O!Q*OO'y*PO(y$}O(z%PO~OP%TaR%Ta[%Taj%Tar%Ta!S%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta$O%Ta(a%Ta(r%Ta!]%Ta!^%Ta~P''VO$O$mq!]$mq!^$mq~P#BwO$O$oq!]$oq!^$oq~P#BwO!^9oO~O$O9pO~P!1WO!g#vO!]'ei!k'ei~O!g#vO(r'pO!]'ei!k'ei~O!]/pO!k)Oq~O!Y'gi!]'gi~P#/sO!]/yO!Y)Pq~Or9wO!g#vO(r'pO~O[9yO!Y9xO~P#/sO!Y9xO~Oj:PO!g#vO~Og(_y!](_y~P!1WO!]'na!_'na~P#/sOa%[q!_%[q'z%[q!]%[q~P#/sO[:UO~O!]1TO!^)Xq~O`:YO~O#`:ZO!]'pa!^'pa~O!]5uO!^)Ui~P#BwO!S:]O~O!_1oO%i:`O~O(VTO(YUO(e:eO~O!]1zO!^)Vq~O!k:hO~O!k:iO~O!k:jO~O!k:jO~P%[O#`:mO!]#hy!^#hy~O!]#hy!^#hy~P#BwO%i:rO~P&8fO!_'`O%i:rO~O$O#|y!]#|y!^#|y~P#BwOP$|iR$|i[$|ij$|ir$|i!S$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i$O$|i(a$|i(r$|i!]$|i!^$|i~P''VO!Q*OO'y*PO(z%POP'iaR'ia['iaj'ian'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia$O'ia(a'ia(r'ia(y'ia!]'ia!^'ia~O!Q*OO'y*POP'kaR'ka['kaj'kan'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka$O'ka(a'ka(r'ka(y'ka(z'ka!]'ka!^'ka~O(y$}OP%aiR%ai[%aij%ain%air%ai!Q%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai$O%ai'y%ai(a%ai(r%ai(z%ai!]%ai!^%ai~O(z%POP%ciR%ci[%cij%cin%cir%ci!Q%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci$O%ci'y%ci(a%ci(r%ci(y%ci!]%ci!^%ci~O$O$oy!]$oy!^$oy~P#BwO$O#cy!]#cy!^#cy~P#BwO!g#vO!]'eq!k'eq~O!]/pO!k)Oy~O!Y'gq!]'gq~P#/sOr:|O!g#vO(r'pO~O[;QO!Y;PO~P#/sO!Y;PO~Og(_!R!](_!R~P!1WOa%[y!_%[y'z%[y!]%[y~P#/sO!]1TO!^)Xy~O!]5uO!^)Uq~O(T;XO~O!_1oO%i;[O~O!k;_O~O%i;dO~P&8fOP$|qR$|q[$|qj$|qr$|q!S$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q$O$|q(a$|q(r$|q!]$|q!^$|q~P''VO!Q*OO'y*PO(z%POP'jaR'ja['jaj'jan'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja$O'ja(a'ja(r'ja(y'ja!]'ja!^'ja~O!Q*OO'y*POP'laR'la['laj'lan'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la$O'la(a'la(r'la(y'la(z'la!]'la!^'la~OP%OqR%Oq[%Oqj%Oqr%Oq!S%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq$O%Oq(a%Oq(r%Oq!]%Oq!^%Oq~P''VOg%e!Z!]%e!Z#`%e!Z$O%e!Z~P!1WO!Y;hO~P#/sOr;iO!g#vO(r'pO~O[;kO!Y;hO~P#/sO!]'pq!^'pq~P#BwO!]#h!Z!^#h!Z~P#BwO#k%e!ZP%e!ZR%e!Z[%e!Za%e!Zj%e!Zr%e!Z!S%e!Z!]%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z'z%e!Z(a%e!Z(r%e!Z!k%e!Z!Y%e!Z'w%e!Z#`%e!Zv%e!Z!_%e!Z%i%e!Z!g%e!Z~P#/sOr;tO!g#vO(r'pO~O!Y;uO~P#/sOr;|O!g#vO(r'pO~O!Y;}O~P#/sOP%e!ZR%e!Z[%e!Zj%e!Zr%e!Z!S%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z$O%e!Z(a%e!Z(r%e!Z!]%e!Z!^%e!Z~P''VOr<QO!g#vO(r'pO~Ov(fX~P1qO!Q%rO~P!)[O(U!lO~P!)[O!YfX!]fX#`fX~P%2OOP]XR]X[]Xj]Xr]X!Q]X!S]X!]]X!]fX!l]X!p]X#R]X#S]X#`]X#`fX#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~O!gfX!k]X!kfX(rfX~P'LTOP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_XO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]<iO!^$qa~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<tO!S${O!_$|O!i>WO!l$xO#j<zO$W%`O$t<vO$v<xO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Ol)dO~P(!yOr!eX(r!eX~P#!iOr(jX(r(jX~P##[O!^]X!^fX~P'LTO!YfX!Y$zX!]fX!]$zX#`fX~P!0SO#k<^O~O!g#vO#k<^O~O#`<nO~Oj<bO~O#`=OO!](wX!^(wX~O#`<nO!](uX!^(uX~O#k=PO~Og=RO~P!1WO#k=XO~O#k=YO~Og=RO(T&ZO~O!g#vO#k=ZO~O!g#vO#k=PO~O$O=[O~P#BwO#k=]O~O#k=^O~O#k=cO~O#k=dO~O#k=eO~O#k=fO~O$O=gO~P!1WO$O=hO~P!1WOl=sO~P7eOk#S#T#U#W#X#[#i#j#u$n$t$v$y%]%^%h%i%j%q%s%v%w%y%{~(OT#o!X'|(U#ps#n#qr!Q'}$]'}(T$_(e~",
        goto: "$9Y)]PPPPPP)^PP)aP)rP+W/]PPPP6mPP7TPP=QPPP@tPA^PA^PPPA^PCfPA^PA^PA^PCjPCoPD^PIWPPPI[PPPPI[L_PPPLeMVPI[PI[PP! eI[PPPI[PI[P!#lI[P!'S!(X!(bP!)U!)Y!)U!,gPPPPPPP!-W!(XPP!-h!/YP!2iI[I[!2n!5z!:h!:h!>gPPP!>oI[PPPPPPPPP!BOP!C]PPI[!DnPI[PI[I[I[I[I[PI[!FQP!I[P!LbP!Lf!Lp!Lt!LtP!IXP!Lx!LxP#!OP#!SI[PI[#!Y#%_CjA^PA^PA^A^P#&lA^A^#)OA^#+vA^#.SA^A^#.r#1W#1W#1]#1f#1W#1qPP#1WPA^#2ZA^#6YA^A^6mPPP#:_PPP#:x#:xP#:xP#;`#:xPP#;fP#;]P#;]#;y#;]#<e#<k#<n)aP#<q)aP#<z#<z#<zP)aP)aP)aP)aPP)aP#=Q#=TP#=T)aP#=XP#=[P)aP)aP)aP)aP)aP)a)aPP#=b#=h#=s#=y#>P#>V#>]#>k#>q#>{#?R#?]#?c#?s#?y#@k#@}#AT#AZ#Ai#BO#Cs#DR#DY#Et#FS#Gt#HS#HY#H`#Hf#Hp#Hv#H|#IW#Ij#IpPPPPPPPPPPP#IvPPPPPPP#Jk#Mx$ b$ i$ qPPP$']P$'f$*_$0x$0{$1O$1}$2Q$2X$2aP$2g$2jP$3W$3[$4S$5b$5g$5}PP$6S$6Y$6^$6a$6e$6i$7e$7|$8e$8i$8l$8o$8y$8|$9Q$9UR!|RoqOXst!Z#d%m&r&t&u&w,s,x2[2_Y!vQ'`-e1o5{Q%tvQ%|yQ&T|Q&j!VS'W!e-]Q'f!iS'l!r!yU*k$|*Z*oQ+o%}S+|&V&WQ,d&dQ-c'_Q-m'gQ-u'mQ0[*qQ1b,OQ1y,eR<{<Y%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_S#q]<V!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU+P%]<s<tQ+t&PQ,f&gQ,m&oQ0x+gQ0}+iQ1Y+uQ2R,kQ3`.gQ5`0|Q5f1TQ6[1zQ7Y3dQ8`5gR9e7['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S!S!nQ!r!v!y!z$|'W'_'`'l'm'n*k*o*q*r-]-c-e-u0[0_1o5{5}%[$ti#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q&X|Q'U!eS'[%i-`Q+t&PQ,P&WQ,f&gQ0n+SQ1Y+uQ1_+{Q2Q,jQ2R,kQ5f1TQ5o1aQ6[1zQ6_1|Q6`2PQ8`5gQ8c5lQ8|6bQ:X8dQ:f8yQ;V:YR<}*ZrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R,h&k&z^OPXYstuvwz!Z!`!g!j!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'b'r(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>R>S[#]WZ#W#Z'X(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ%wxQ%{yW&Q|&V&W,OQ&_!TQ'c!hQ'e!iQ(q#sS+n%|%}Q+r&PQ,_&bQ,c&dS-l'f'gQ.i(rQ1R+oQ1X+uQ1Z+vQ1^+zQ1t,`S1x,d,eQ2|-mQ5e1TQ5i1WQ5n1`Q6Z1yQ8_5gQ8b5kQ8f5pQ:T8^R;T:U!U$zi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y!^%yy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{Q+h%wQ,T&[Q,W&]Q,b&dQ.h(qQ1s,_U1w,c,d,eQ3e.iQ6U1tS6Y1x1yQ8x6Z#f>T#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o>U<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hW%Ti%V*y>PS&[!Q&iQ&]!RQ&^!SU*}%[%d=sR,R&Y%]%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^T)z$u){V+P%]<s<tW'[!e%i*Z-`S(}#y#zQ+c%rQ+y&SS.b(m(nQ1j,XQ5T0kR8i5u'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S$i$^c#Y#e%q%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.|.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vT#TV#U'RkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ'Y!eR2q-]!W!nQ!e!r!v!y!z$|'W'_'`'l'm'n*Z*k*o*q*r-]-c-e-u0[0_1o5{5}R1l,ZnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&y!^Q'v!xS(s#u<^Q+l%zQ,]&_Q,^&aQ-j'dQ-w'oS.r(x=PS0q+X=ZQ1P+mQ1n,[Q2c,zQ2e,{Q2m-WQ2z-kQ2}-oS5Y0r=eQ5a1QS5d1S=fQ6t2oQ6x2{Q6}3SQ8]5bQ9Y6vQ9Z6yQ9^7OR:l9V$d$]c#Y#e%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vS(o#p'iQ)P#zS+b%q.|S.c(n(pR3^.d'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS#q]<VQ&t!XQ&u!YQ&w![Q&x!]R2Z,vQ'a!hQ+e%wQ-h'cS.e(q+hQ2x-gW3b.h.i0w0yQ6w2yW7U3_3a3e5^U9a7V7X7ZU:q9c9d9fS;b:p:sQ;p;cR;x;qU!wQ'`-eT5y1o5{!Q_OXZ`st!V!Z#d#h%e%m&i&k&r&t&u&w(j,s,x.[2[2_]!pQ!r'`-e1o5{T#q]<V%^{OPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S(}#y#zS.b(m(n!s=l$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU$fd)_,mS(p#p'iU*v%R(w4OU0m+O.n7gQ5^0xQ7V3`Q9d7YR:s9em!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}Q't!uS(f#g2US-s'k'wQ/s*]Q0R*jQ3U-vQ4f/tQ4r0TQ4s0UQ4x0^Q7r4`S7}4t4vS8R4y4{Q9r7sQ9v7yQ9{8OQ:Q8TS:{9w9xS;g:|;PS;s;h;iS;{;t;uS<P;|;}R<S<QQ#wbQ's!uS(e#g2US(g#m+WQ+Y%fQ+j%xQ+p&OU-r'k't'wQ.W(fU/r*]*`/wQ0S*jQ0V*lQ1O+kQ1u,aS3R-s-vQ3Z.`S4e/s/tQ4n0PS4q0R0^Q4u0WQ6W1vQ7P3US7q4`4bQ7u4fU7|4r4x4{Q8P4wQ8v6XS9q7r7sQ9u7yQ9}8RQ:O8SQ:c8wQ:y9rS:z9v9xQ;S:QQ;^:dS;f:{;PS;r;g;hS;z;s;uS<O;{;}Q<R<PQ<T<SQ=o=jQ={=tR=|=uV!wQ'`-e%^aOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S#wz!j!r=i$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=o>R%^bOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Q%fj!^%xy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{S&Oz!jQ+k%yQ,a&dW1v,b,c,d,eU6X1w1x1yS8w6Y6ZQ:d8x!r=j$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ=t>QR=u>R%QeOPXYstuvw!Z!`!g!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Y#bWZ#W#Z(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ,n&o!p=k$Z$n)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=n'XU']!e%i*ZR2s-`%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ,m&oQ0x+gQ3`.gQ7Y3dR9e7[!b$Tc#Y%q(S(Y(t(y)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!P<d)^)q-Z.|2k2n3p3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!f$Vc#Y%q(S(Y(t(y)W)X)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!T<f)^)q-Z.|2k2n3p3v3w3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!^$Zc#Y%q(S(Y(t(y)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<WQ4_/kz>S)^)q-Z.|2k2n3p4P4X6u7b7k7l8k9X9g9m9n;W;`=vQ>X>ZR>Y>['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS$oh$pR4U/U'XgOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$kf$qQ$ifS)j$l)nR)v$qT$jf$qT)l$l)n'XhOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$oh$pQ$rhR)u$p%^jOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_!s>Q$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S#glOPXZst!Z!`!o#S#d#o#{$n%m&k&n&o&r&t&u&w&{'T'b)O)s*i+]+g,p,s,x-i.g/V/n0]0l1r2S2T2V2X2[2_2a3d4T4z6T6e6f6i7[8t9T!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^Q+T%aQ/c*Oo4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!U$yi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>YQ*c$zU*l$|*Z*oQ+U%bQ0W*m#f=q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n=r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hQ=w>TQ=x>UQ=y>VR=z>W!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hnoOXst!Z#d%m&r&t&u&w,s,x2[2_S*f${*YQ-R'OQ-S'QR4i/y%[%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q,U&]Q1h,WQ5s1gR8h5tV*n$|*Z*oU*n$|*Z*oT5z1o5{S0P*i/nQ4w0]T8S4z:]Q+j%xQ0V*lQ1O+kQ1u,aQ6W1vQ8v6XQ:c8wR;^:d!U%Oi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Yx*R$v)e*S*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>OS0`*t0a#f<o#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<p<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!d=S(u)c*[*e.j.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[`=T3}7c7f7j9h:t:w;yS=_.l3iT=`7e9k!U%Qi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y|*T$v)e*U*t+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>OS0b*u0c#f<q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!h=U(u)c*[*e.k.l.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[d=V3}7d7e7j9h9i:t:u:w;yS=a.m3jT=b7f9lrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q&f!UR,p&ornOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R&f!UQ,Y&^R1d,RsnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q1p,_S6R1s1tU8p6P6Q6US:_8r8sS;Y:^:aQ;m;ZR;w;nQ&m!VR,i&iR6_1|R:f8yW&Q|&V&W,OR1Z+vQ&r!WR,s&sR,y&xT2],x2_R,}&yQ,|&yR2f,}Q'y!{R-y'ySsOtQ#dXT%ps#dQ#OTR'{#OQ#RUR'}#RQ){$uR/`){Q#UVR(Q#UQ#XWU(W#X(X.QQ(X#YR.Q(YQ-^'YR2r-^Q.u(yS3m.u3nR3n.vQ-e'`R2v-eY!rQ'`-e1o5{R'j!rQ/Q)eR4S/QU#_W%h*YU(_#_(`.RQ(`#`R.R(ZQ-a']R2t-at`OXst!V!Z#d%m&i&k&r&t&u&w,s,x2[2_S#hZ%eU#r`#h.[R.[(jQ(k#jQ.X(gW.a(k.X3X7RQ3X.YR7R3YQ)n$lR/W)nQ$phR)t$pQ$`cU)a$`-|<jQ-|<WR<j)qQ/q*]W4c/q4d7t9sU4d/r/s/tS7t4e4fR9s7u$e*Q$v(u)c)e*[*e*t*u+Q+R+V.l.m.o.p.q/_/g/i/k/v/|0d0e0v1e3f3g3h3}4R4[4g4h4l4|5O5R5S5W5r7]7^7_7`7e7f7h7i7j7p7w7z8U8X8Z9h9i9j9t9|:R:S:t:u:v:w:x:};R;e;j;v;y=p=}>O>Z>[Q/z*eU4k/z4m7xQ4m/|R7x4lS*o$|*ZR0Y*ox*S$v)e*t*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>O!d.j(u)c*[*e.l.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/h*S.j7ca7c3}7e7f7j9h:t:w;yQ0a*tQ3i.lU4}0a3i9kR9k7e|*U$v)e*t*u+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>O!h.k(u)c*[*e.l.m.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/j*U.k7de7d3}7e7f7j9h9i:t:u:w;yQ0c*uQ3j.mU5P0c3j9lR9l7fQ*z%UR0g*zQ5]0vR8Y5]Q+_%kR0u+_Q5v1jS8j5v:[R:[8kQ,[&_R1m,[Q5{1oR8m5{Q1{,fS6]1{8zR8z6_Q1U+rW5h1U5j8a:VQ5j1XQ8a5iR:V8bQ+w&QR1[+wQ2_,xR6m2_YrOXst#dQ&v!ZQ+a%mQ,r&rQ,t&tQ,u&uQ,w&wQ2Y,sS2],x2_R6l2[Q%opQ&z!_Q&}!aQ'P!bQ'R!cQ'q!uQ+`%lQ+l%zQ,Q&XQ,h&mQ-P&|W-p'k's't'wQ-w'oQ0X*nQ1P+mQ1c,PS2O,i,lQ2g-OQ2h-RQ2i-SQ2}-oW3P-r-s-v-xQ5a1QQ5m1_Q5q1eQ6V1uQ6a2QQ6k2ZU6z3O3R3UQ6}3SQ8]5bQ8e5oQ8g5rQ8l5zQ8u6WQ8{6`S9[6{7PQ9^7OQ:W8cQ:b8vQ:g8|Q:n9]Q;U:XQ;]:cQ;a:oQ;l;VR;o;^Q%zyQ'd!iQ'o!uU+m%{%|%}Q-W'VU-k'e'f'gS-o'k'uQ0Q*jS1Q+n+oQ2o-YS2{-l-mQ3S-tS4p0R0UQ5b1RQ6v2uQ6y2|Q7O3TU7{4r4s4vQ9z7}R;O9{S$wi>PR*{%VU%Ui%V>PR0f*yQ$viS(u#v+iS)c$b$cQ)e$dQ*[$xS*e${*YQ*t%OQ*u%QQ+Q%^Q+R%_Q+V%cQ.l<oQ.m<qQ.o<uQ.p<wQ.q<yQ/_)yQ/g*RQ/i*TQ/k*VQ/v*aS/|*g/mQ0d*wQ0e*xl0v+f,V.f1i1q3c6S7W8q9b:`:r;[;dQ1e,SQ3f=SQ3g=UQ3h=XS3}<l<mQ4R/PS4[/d4^Q4g/xQ4h/yQ4l/{Q4|0`Q5O0bQ5R0iQ5S0jQ5W0oQ5r1fQ7]=]Q7^=_Q7_=aQ7`=cQ7e<pQ7f<rQ7h<vQ7i<xQ7j<zQ7p4_Q7w4jQ7z4oQ8U5QQ8X5[Q8Z5_Q9h=YQ9i=TQ9j=VQ9t7vQ9|8QQ:R8VQ:S8[Q:t=^Q:u=`Q:v=bQ:w=dQ:x9pQ:}9yQ;R:PQ;e=gQ;j;QQ;v;kQ;y=hQ=p>PQ=}>XQ>O>YQ>Z>]R>[>^Q+O%]Q.n<sR7g<tnpOXst!Z#d%m&r&t&u&w,s,x2[2_Q!fPS#fZ#oQ&|!`W'h!o*i0]4zQ(P#SQ)Q#{Q)r$nS,l&k&nQ,q&oQ-O&{S-T'T/nQ-g'bQ.x)OQ/[)sQ0s+]Q0y+gQ2W,pQ2y-iQ3a.gQ4W/VQ5U0lQ6Q1rQ6c2SQ6d2TQ6h2VQ6j2XQ6o2aQ7Z3dQ7m4TQ8s6TQ9P6eQ9Q6fQ9S6iQ9f7[Q:a8tR:k9T#[cOPXZst!Z!`!o#d#o#{%m&k&n&o&r&t&u&w&{'T'b)O*i+]+g,p,s,x-i.g/n0]0l1r2S2T2V2X2[2_2a3d4z6T6e6f6i7[8t9TQ#YWQ#eYQ%quQ%svS%uw!gS(S#W(VQ(Y#ZQ(t#uQ(y#xQ)R$OQ)S$PQ)T$QQ)U$RQ)V$SQ)W$TQ)X$UQ)Y$VQ)Z$WQ)[$XQ)^$ZQ)`$_Q)b$aQ)g$eW)q$n)s/V4TQ+d%tQ+x&RS-Z'X2pQ-x'rS-}(T.PQ.S(]Q.U(dQ.s(xQ.v(zQ.z<UQ.|<XQ.}<YQ/O<]Q/b)}Q0p+XQ2k-UQ2n-XQ3O-qQ3V.VQ3k.tQ3p<^Q3q<_Q3r<`Q3s<aQ3t<bQ3u<cQ3v<dQ3w<eQ3x<fQ3y<gQ3z<hQ3{.{Q3|<kQ4P<nQ4Q<{Q4X<iQ5X0rQ5c1SQ6u=OQ6{3QQ7Q3WQ7a3lQ7b=PQ7k=RQ7l=ZQ8k5wQ9X6sQ9]6|Q9g=[Q9m=eQ9n=fQ:o9_Q;W:ZQ;`:mQ<W#SR=v>SR#[WR'Z!el!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}S'V!e-]U*j$|*Z*oS-Y'W'_S0U*k*qQ0^*rQ2u-cQ4v0[R4{0_R({#xQ!fQT-d'`-e]!qQ!r'`-e1o5{Q#p]R'i<VR)f$dY!uQ'`-e1o5{Q'k!rS'u!v!yS'w!z5}S-t'l'mQ-v'nR3T-uT#kZ%eS#jZ%eS%km,oU(g#h#i#lS.Y(h(iQ.^(jQ0t+^Q3Y.ZU3Z.[.]._S7S3[3]R9`7Td#^W#W#Z%h(T(^*Y+Z.T/mr#gZm#h#i#l%e(h(i(j+^.Z.[.]._3[3]7TS*]$x*bQ/t*^Q2U,oQ2l-VQ4`/pQ6q2dQ7s4aQ9W6rT=m'X+[V#aW%h*YU#`W%h*YS(U#W(^U(Z#Z+Z/mS-['X+[T.O(T.TV'^!e%i*ZQ$lfR)x$qT)m$l)nR4V/UT*_$x*bT*h${*YQ0w+fQ1g,VQ3_.fQ5t1iQ6P1qQ7X3cQ8r6SQ9c7WQ:^8qQ:p9bQ;Z:`Q;c:rQ;n;[R;q;dnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&l!VR,h&itmOXst!U!V!Z#d%m&i&r&t&u&w,s,x2[2_R,o&oT%lm,oR1k,XR,g&gQ&U|S+}&V&WR1^,OR+s&PT&p!W&sT&q!W&sT2^,x2_",
        nodeNames: "\u26a0 ArithOp ArithOp ?. JSXStartTag LineComment BlockComment Script Hashbang ExportDeclaration export Star as VariableName String Escape from ; default FunctionDeclaration async function VariableDefinition > < TypeParamList in out const TypeDefinition extends ThisType this LiteralType ArithOp Number BooleanLiteral TemplateType InterpolationEnd Interpolation InterpolationStart NullType null VoidType void TypeofType typeof MemberExpression . PropertyName [ TemplateString Escape Interpolation super RegExp ] ArrayExpression Spread , } { ObjectExpression Property async get set PropertyDefinition Block : NewTarget new NewExpression ) ( ArgList UnaryExpression delete LogicOp BitOp YieldExpression yield AwaitExpression await ParenthesizedExpression ClassExpression class ClassBody MethodDeclaration Decorator @ MemberExpression PrivatePropertyName CallExpression TypeArgList CompareOp < declare Privacy static abstract override PrivatePropertyDefinition PropertyDeclaration readonly accessor Optional TypeAnnotation Equals StaticBlock FunctionExpression ArrowFunction ParamList ParamList ArrayPattern ObjectPattern PatternProperty Privacy readonly Arrow MemberExpression BinaryExpression ArithOp ArithOp ArithOp ArithOp BitOp CompareOp instanceof satisfies CompareOp BitOp BitOp BitOp LogicOp LogicOp ConditionalExpression LogicOp LogicOp AssignmentExpression UpdateOp PostfixExpression CallExpression InstantiationExpression TaggedTemplateExpression DynamicImport import ImportMeta JSXElement JSXSelfCloseEndTag JSXSelfClosingTag JSXIdentifier JSXBuiltin JSXIdentifier JSXNamespacedName JSXMemberExpression JSXSpreadAttribute JSXAttribute JSXAttributeValue JSXEscape JSXEndTag JSXOpenTag JSXFragmentTag JSXText JSXEscape JSXStartCloseTag JSXCloseTag PrefixCast < ArrowFunction TypeParamList SequenceExpression InstantiationExpression KeyofType keyof UniqueType unique ImportType InferredType infer TypeName ParenthesizedType FunctionSignature ParamList NewSignature IndexedType TupleType Label ArrayType ReadonlyType ObjectType MethodType PropertyType IndexSignature PropertyDefinition CallSignature TypePredicate asserts is NewSignature new UnionType LogicOp IntersectionType LogicOp ConditionalType ParameterizedType ClassDeclaration abstract implements type VariableDeclaration let var using TypeAliasDeclaration InterfaceDeclaration interface EnumDeclaration enum EnumBody NamespaceDeclaration namespace module AmbientDeclaration declare GlobalDeclaration global ClassDeclaration ClassBody AmbientFunctionDeclaration ExportGroup VariableName VariableName ImportDeclaration defer ImportGroup ForStatement for ForSpec ForInSpec ForOfSpec of WhileStatement while WithStatement with DoStatement do IfStatement if else SwitchStatement switch SwitchBody CaseLabel case DefaultLabel TryStatement try CatchClause catch FinallyClause finally ReturnStatement return ThrowStatement throw BreakStatement break ContinueStatement continue DebuggerStatement debugger LabeledStatement ExpressionStatement SingleExpression SingleClassItem",
        maxTerm: 380,
        context: xF,
        nodeProps: [
          ["isolate", -8, 5, 6, 14, 37, 39, 51, 53, 55, ""],
          ["group", -26, 9, 17, 19, 68, 207, 211, 215, 216, 218, 221, 224, 234, 237, 243, 245, 247, 249, 252, 258, 264, 266, 268, 270, 272, 274, 275, "Statement", -34, 13, 14, 32, 35, 36, 42, 51, 54, 55, 57, 62, 70, 72, 76, 80, 82, 84, 85, 110, 111, 120, 121, 136, 139, 141, 142, 143, 144, 145, 147, 148, 167, 169, 171, "Expression", -23, 31, 33, 37, 41, 43, 45, 173, 175, 177, 178, 180, 181, 182, 184, 185, 186, 188, 189, 190, 201, 203, 205, 206, "Type", -3, 88, 103, 109, "ClassItem"],
          ["openedBy", 23, "<", 38, "InterpolationStart", 56, "[", 60, "{", 73, "(", 160, "JSXStartCloseTag"],
          ["closedBy", -2, 24, 168, ">", 40, "InterpolationEnd", 50, "]", 61, "}", 74, ")", 165, "JSXEndTag"]
        ],
        propSources: [BF],
        skippedNodes: [0, 5, 6, 278],
        repeatNodeCount: 37,
        tokenData: "$Fq07[R!bOX%ZXY+gYZ-yZ[+g[]%Z]^.c^p%Zpq+gqr/mrs3cst:_tuEruvJSvwLkwx! Yxy!'iyz!(sz{!)}{|!,q|}!.O}!O!,q!O!P!/Y!P!Q!9j!Q!R#:O!R![#<_![!]#I_!]!^#Jk!^!_#Ku!_!`$![!`!a$$v!a!b$*T!b!c$,r!c!}Er!}#O$-|#O#P$/W#P#Q$4o#Q#R$5y#R#SEr#S#T$7W#T#o$8b#o#p$<r#p#q$=h#q#r$>x#r#s$@U#s$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$I|Er$I|$I}$Dk$I}$JO$Dk$JO$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr(n%d_$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z&j&hT$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c&j&zP;=`<%l&c'|'U]$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!b(SU(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!b(iP;=`<%l'}'|(oP;=`<%l&}'[(y]$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(rp)wU(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)rp*^P;=`<%l)r'[*dP;=`<%l(r#S*nX(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g#S+^P;=`<%l*g(n+dP;=`<%l%Z07[+rq$i&j(Wp(Z!b'|0/lOX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p$f%Z$f$g+g$g#BY%Z#BY#BZ+g#BZ$IS%Z$IS$I_+g$I_$JT%Z$JT$JU+g$JU$KV%Z$KV$KW+g$KW&FU%Z&FU&FV+g&FV;'S%Z;'S;=`+a<%l?HT%Z?HT?HU+g?HUO%Z07[.ST(X#S$i&j'}0/lO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c07[.n_$i&j(Wp(Z!b'}0/lOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)3p/x`$i&j!p),Q(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW1V`#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`2X!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW2d_#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At3l_(V':f$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k(^4r_$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k&z5vX$i&jOr5qrs6cs!^5q!^!_6y!_#o5q#o#p6y#p;'S5q;'S;=`7h<%lO5q&z6jT$d`$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c`6|TOr6yrs7]s;'S6y;'S;=`7b<%lO6y`7bO$d``7eP;=`<%l6y&z7kP;=`<%l5q(^7w]$d`$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!r8uZ(Z!bOY8pYZ6yZr8prs9hsw8pwx6yx#O8p#O#P6y#P;'S8p;'S;=`:R<%lO8p!r9oU$d`(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!r:UP;=`<%l8p(^:[P;=`<%l4k%9[:hh$i&j(Wp(Z!bOY%ZYZ&cZq%Zqr<Srs&}st%ZtuCruw%Zwx(rx!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr(r<__WS$i&j(Wp(Z!bOY<SYZ&cZr<Srs=^sw<Swx@nx!^<S!^!_Bm!_#O<S#O#P>`#P#o<S#o#pBm#p;'S<S;'S;=`Cl<%lO<S(Q=g]WS$i&j(Z!bOY=^YZ&cZw=^wx>`x!^=^!^!_?q!_#O=^#O#P>`#P#o=^#o#p?q#p;'S=^;'S;=`@h<%lO=^&n>gXWS$i&jOY>`YZ&cZ!^>`!^!_?S!_#o>`#o#p?S#p;'S>`;'S;=`?k<%lO>`S?XSWSOY?SZ;'S?S;'S;=`?e<%lO?SS?hP;=`<%l?S&n?nP;=`<%l>`!f?xWWS(Z!bOY?qZw?qwx?Sx#O?q#O#P?S#P;'S?q;'S;=`@b<%lO?q!f@eP;=`<%l?q(Q@kP;=`<%l=^'`@w]WS$i&j(WpOY@nYZ&cZr@nrs>`s!^@n!^!_Ap!_#O@n#O#P>`#P#o@n#o#pAp#p;'S@n;'S;=`Bg<%lO@ntAwWWS(WpOYApZrAprs?Ss#OAp#O#P?S#P;'SAp;'S;=`Ba<%lOAptBdP;=`<%lAp'`BjP;=`<%l@n#WBvYWS(Wp(Z!bOYBmZrBmrs?qswBmwxApx#OBm#O#P?S#P;'SBm;'S;=`Cf<%lOBm#WCiP;=`<%lBm(rCoP;=`<%l<S%9[C}i$i&j(o%1l(Wp(Z!bOY%ZYZ&cZr%Zrs&}st%ZtuCruw%Zwx(rx!Q%Z!Q![Cr![!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr%9[EoP;=`<%lCr07[FRk$i&j(Wp(Z!b$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr+dHRk$i&j(Wp(Z!b$]#tOY%ZYZ&cZr%Zrs&}st%ZtuGvuw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Gv![!^%Z!^!_*g!_!c%Z!c!}Gv!}#O%Z#O#P&c#P#R%Z#R#SGv#S#T%Z#T#oGv#o#p*g#p$g%Z$g;'SGv;'S;=`Iv<%lOGv+dIyP;=`<%lGv07[JPP;=`<%lEr(KWJ_`$i&j(Wp(Z!b#p(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWKl_$i&j$Q(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,#xLva(z+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sv%ZvwM{wx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWNW`$i&j#z(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At! c_(Y';W$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b'l!!i_$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b&z!#mX$i&jOw!#hwx6cx!^!#h!^!_!$Y!_#o!#h#o#p!$Y#p;'S!#h;'S;=`!$r<%lO!#h`!$]TOw!$Ywx7]x;'S!$Y;'S;=`!$l<%lO!$Y`!$oP;=`<%l!$Y&z!$uP;=`<%l!#h'l!%R]$d`$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r!Q!&PZ(WpOY!%zYZ!$YZr!%zrs!$Ysw!%zwx!&rx#O!%z#O#P!$Y#P;'S!%z;'S;=`!']<%lO!%z!Q!&yU$d`(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)r!Q!'`P;=`<%l!%z'l!'fP;=`<%l!!b/5|!'t_!l/.^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#&U!)O_!k!Lf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z-!n!*[b$i&j(Wp(Z!b(U%&f#q(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rxz%Zz{!+d{!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW!+o`$i&j(Wp(Z!b#n(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;x!,|`$i&j(Wp(Z!br+4YOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,$U!.Z_!]+Jf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!/ec$i&j(Wp(Z!b!Q.2^OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!0p!P!Q%Z!Q![!3Y![!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!0ya$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!2O!P!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!2Z_![!L^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!3eg$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!3Y![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S!3Y#S#X%Z#X#Y!4|#Y#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!5Vg$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx{%Z{|!6n|}%Z}!O!6n!O!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!6wc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!8_c$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!9uf$i&j(Wp(Z!b#o(ChOY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcxz!;Zz{#-}{!P!;Z!P!Q#/d!Q!^!;Z!^!_#(i!_!`#7S!`!a#8i!a!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z?O!;fb$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z>^!<w`$i&j(Z!b!X7`OY!<nYZ&cZw!<nwx!=yx!P!<n!P!Q!Eq!Q!^!<n!^!_!Gr!_!}!<n!}#O!KS#O#P!Dy#P#o!<n#o#p!Gr#p;'S!<n;'S;=`!L]<%lO!<n<z!>Q^$i&j!X7`OY!=yYZ&cZ!P!=y!P!Q!>|!Q!^!=y!^!_!@c!_!}!=y!}#O!CW#O#P!Dy#P#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!?Td$i&j!X7`O!^&c!_#W&c#W#X!>|#X#Z&c#Z#[!>|#[#]&c#]#^!>|#^#a&c#a#b!>|#b#g&c#g#h!>|#h#i&c#i#j!>|#j#k!>|#k#m&c#m#n!>|#n#o&c#p;'S&c;'S;=`&w<%lO&c7`!@hX!X7`OY!@cZ!P!@c!P!Q!AT!Q!}!@c!}#O!Ar#O#P!Bq#P;'S!@c;'S;=`!CQ<%lO!@c7`!AYW!X7`#W#X!AT#Z#[!AT#]#^!AT#a#b!AT#g#h!AT#i#j!AT#j#k!AT#m#n!AT7`!AuVOY!ArZ#O!Ar#O#P!B[#P#Q!@c#Q;'S!Ar;'S;=`!Bk<%lO!Ar7`!B_SOY!ArZ;'S!Ar;'S;=`!Bk<%lO!Ar7`!BnP;=`<%l!Ar7`!BtSOY!@cZ;'S!@c;'S;=`!CQ<%lO!@c7`!CTP;=`<%l!@c<z!C][$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#O!CW#O#P!DR#P#Q!=y#Q#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DWX$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DvP;=`<%l!CW<z!EOX$i&jOY!=yYZ&cZ!^!=y!^!_!@c!_#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!EnP;=`<%l!=y>^!Ezl$i&j(Z!b!X7`OY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#W&}#W#X!Eq#X#Z&}#Z#[!Eq#[#]&}#]#^!Eq#^#a&}#a#b!Eq#b#g&}#g#h!Eq#h#i&}#i#j!Eq#j#k!Eq#k#m&}#m#n!Eq#n#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}8r!GyZ(Z!b!X7`OY!GrZw!Grwx!@cx!P!Gr!P!Q!Hl!Q!}!Gr!}#O!JU#O#P!Bq#P;'S!Gr;'S;=`!J|<%lO!Gr8r!Hse(Z!b!X7`OY'}Zw'}x#O'}#P#W'}#W#X!Hl#X#Z'}#Z#[!Hl#[#]'}#]#^!Hl#^#a'}#a#b!Hl#b#g'}#g#h!Hl#h#i'}#i#j!Hl#j#k!Hl#k#m'}#m#n!Hl#n;'S'};'S;=`(f<%lO'}8r!JZX(Z!bOY!JUZw!JUwx!Arx#O!JU#O#P!B[#P#Q!Gr#Q;'S!JU;'S;=`!Jv<%lO!JU8r!JyP;=`<%l!JU8r!KPP;=`<%l!Gr>^!KZ^$i&j(Z!bOY!KSYZ&cZw!KSwx!CWx!^!KS!^!_!JU!_#O!KS#O#P!DR#P#Q!<n#Q#o!KS#o#p!JU#p;'S!KS;'S;=`!LV<%lO!KS>^!LYP;=`<%l!KS>^!L`P;=`<%l!<n=l!Ll`$i&j(Wp!X7`OY!LcYZ&cZr!Lcrs!=ys!P!Lc!P!Q!Mn!Q!^!Lc!^!_# o!_!}!Lc!}#O#%P#O#P!Dy#P#o!Lc#o#p# o#p;'S!Lc;'S;=`#&Y<%lO!Lc=l!Mwl$i&j(Wp!X7`OY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#W(r#W#X!Mn#X#Z(r#Z#[!Mn#[#](r#]#^!Mn#^#a(r#a#b!Mn#b#g(r#g#h!Mn#h#i(r#i#j!Mn#j#k!Mn#k#m(r#m#n!Mn#n#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r8Q# vZ(Wp!X7`OY# oZr# ors!@cs!P# o!P!Q#!i!Q!}# o!}#O#$R#O#P!Bq#P;'S# o;'S;=`#$y<%lO# o8Q#!pe(Wp!X7`OY)rZr)rs#O)r#P#W)r#W#X#!i#X#Z)r#Z#[#!i#[#])r#]#^#!i#^#a)r#a#b#!i#b#g)r#g#h#!i#h#i)r#i#j#!i#j#k#!i#k#m)r#m#n#!i#n;'S)r;'S;=`*Z<%lO)r8Q#$WX(WpOY#$RZr#$Rrs!Ars#O#$R#O#P!B[#P#Q# o#Q;'S#$R;'S;=`#$s<%lO#$R8Q#$vP;=`<%l#$R8Q#$|P;=`<%l# o=l#%W^$i&j(WpOY#%PYZ&cZr#%Prs!CWs!^#%P!^!_#$R!_#O#%P#O#P!DR#P#Q!Lc#Q#o#%P#o#p#$R#p;'S#%P;'S;=`#&S<%lO#%P=l#&VP;=`<%l#%P=l#&]P;=`<%l!Lc?O#&kn$i&j(Wp(Z!b!X7`OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#W%Z#W#X#&`#X#Z%Z#Z#[#&`#[#]%Z#]#^#&`#^#a%Z#a#b#&`#b#g%Z#g#h#&`#h#i%Z#i#j#&`#j#k#&`#k#m%Z#m#n#&`#n#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z9d#(r](Wp(Z!b!X7`OY#(iZr#(irs!Grsw#(iwx# ox!P#(i!P!Q#)k!Q!}#(i!}#O#+`#O#P!Bq#P;'S#(i;'S;=`#,`<%lO#(i9d#)th(Wp(Z!b!X7`OY*gZr*grs'}sw*gwx)rx#O*g#P#W*g#W#X#)k#X#Z*g#Z#[#)k#[#]*g#]#^#)k#^#a*g#a#b#)k#b#g*g#g#h#)k#h#i*g#i#j#)k#j#k#)k#k#m*g#m#n#)k#n;'S*g;'S;=`+Z<%lO*g9d#+gZ(Wp(Z!bOY#+`Zr#+`rs!JUsw#+`wx#$Rx#O#+`#O#P!B[#P#Q#(i#Q;'S#+`;'S;=`#,Y<%lO#+`9d#,]P;=`<%l#+`9d#,cP;=`<%l#(i?O#,o`$i&j(Wp(Z!bOY#,fYZ&cZr#,frs!KSsw#,fwx#%Px!^#,f!^!_#+`!_#O#,f#O#P!DR#P#Q!;Z#Q#o#,f#o#p#+`#p;'S#,f;'S;=`#-q<%lO#,f?O#-tP;=`<%l#,f?O#-zP;=`<%l!;Z07[#.[b$i&j(Wp(Z!b(O0/l!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z07[#/o_$i&j(Wp(Z!bT0/lOY#/dYZ&cZr#/drs#0nsw#/dwx#4Ox!^#/d!^!_#5}!_#O#/d#O#P#1p#P#o#/d#o#p#5}#p;'S#/d;'S;=`#6|<%lO#/d06j#0w]$i&j(Z!bT0/lOY#0nYZ&cZw#0nwx#1px!^#0n!^!_#3R!_#O#0n#O#P#1p#P#o#0n#o#p#3R#p;'S#0n;'S;=`#3x<%lO#0n05W#1wX$i&jT0/lOY#1pYZ&cZ!^#1p!^!_#2d!_#o#1p#o#p#2d#p;'S#1p;'S;=`#2{<%lO#1p0/l#2iST0/lOY#2dZ;'S#2d;'S;=`#2u<%lO#2d0/l#2xP;=`<%l#2d05W#3OP;=`<%l#1p01O#3YW(Z!bT0/lOY#3RZw#3Rwx#2dx#O#3R#O#P#2d#P;'S#3R;'S;=`#3r<%lO#3R01O#3uP;=`<%l#3R06j#3{P;=`<%l#0n05x#4X]$i&j(WpT0/lOY#4OYZ&cZr#4Ors#1ps!^#4O!^!_#5Q!_#O#4O#O#P#1p#P#o#4O#o#p#5Q#p;'S#4O;'S;=`#5w<%lO#4O00^#5XW(WpT0/lOY#5QZr#5Qrs#2ds#O#5Q#O#P#2d#P;'S#5Q;'S;=`#5q<%lO#5Q00^#5tP;=`<%l#5Q05x#5zP;=`<%l#4O01p#6WY(Wp(Z!bT0/lOY#5}Zr#5}rs#3Rsw#5}wx#5Qx#O#5}#O#P#2d#P;'S#5};'S;=`#6v<%lO#5}01p#6yP;=`<%l#5}07[#7PP;=`<%l#/d)3h#7ab$i&j$Q(Ch(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;ZAt#8vb$Z#t$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z'Ad#:Zp$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#U%Z#U#V#?i#V#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#d#Bq#d#l%Z#l#m#Es#m#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#<jk$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#>j_$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#?rd$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#A]f$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Bzc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Dbe$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#E|g$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Gpi$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x#Il_!g$b$i&j$O)Lv(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)[#Jv_al$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f#LS^h#)`#R-<U(Wp(Z!b$n7`OY*gZr*grs'}sw*gwx)rx!P*g!P!Q#MO!Q!^*g!^!_#Mt!_!`$ f!`#O*g#P;'S*g;'S;=`+Z<%lO*g(n#MXX$k&j(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El#M}Z#r(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx!_*g!_!`#Np!`#O*g#P;'S*g;'S;=`+Z<%lO*g(El#NyX$Q(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El$ oX#s(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g*)x$!ga#`*!Y$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`!a$#l!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(K[$#w_#k(Cl$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x$%Vag!*r#s(Ch$f#|$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`$&[!`!a$'f!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$&g_#s(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$'qa#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`!a$(v!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$)R`#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(Kd$*`a(r(Ct$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!a%Z!a!b$+e!b#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$+p`$i&j#{(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z%#`$,}_!|$Ip$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f$.X_!S0,v$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(n$/]Z$i&jO!^$0O!^!_$0f!_#i$0O#i#j$0k#j#l$0O#l#m$2^#m#o$0O#o#p$0f#p;'S$0O;'S;=`$4i<%lO$0O(n$0VT_#S$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c#S$0kO_#S(n$0p[$i&jO!Q&c!Q![$1f![!^&c!_!c&c!c!i$1f!i#T&c#T#Z$1f#Z#o&c#o#p$3|#p;'S&c;'S;=`&w<%lO&c(n$1kZ$i&jO!Q&c!Q![$2^![!^&c!_!c&c!c!i$2^!i#T&c#T#Z$2^#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$2cZ$i&jO!Q&c!Q![$3U![!^&c!_!c&c!c!i$3U!i#T&c#T#Z$3U#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$3ZZ$i&jO!Q&c!Q![$0O![!^&c!_!c&c!c!i$0O!i#T&c#T#Z$0O#Z#o&c#p;'S&c;'S;=`&w<%lO&c#S$4PR!Q![$4Y!c!i$4Y#T#Z$4Y#S$4]S!Q![$4Y!c!i$4Y#T#Z$4Y#q#r$0f(n$4lP;=`<%l$0O#1[$4z_!Y#)l$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$6U`#x(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;p$7c_$i&j(Wp(Z!b(a+4QOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$8qk$i&j(Wp(Z!b(T,2j$_#t(e$I[OY%ZYZ&cZr%Zrs&}st%Ztu$8buw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$8b![!^%Z!^!_*g!_!c%Z!c!}$8b!}#O%Z#O#P&c#P#R%Z#R#S$8b#S#T%Z#T#o$8b#o#p*g#p$g%Z$g;'S$8b;'S;=`$<l<%lO$8b+d$:qk$i&j(Wp(Z!b$_#tOY%ZYZ&cZr%Zrs&}st%Ztu$:fuw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$:f![!^%Z!^!_*g!_!c%Z!c!}$:f!}#O%Z#O#P&c#P#R%Z#R#S$:f#S#T%Z#T#o$:f#o#p*g#p$g%Z$g;'S$:f;'S;=`$<f<%lO$:f+d$<iP;=`<%l$:f07[$<oP;=`<%l$8b#Jf$<{X!_#Hb(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g,#x$=sa(y+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p#q$+e#q;'S%Z;'S;=`+a<%lO%Z)>v$?V_!^(CdvBr$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z?O$@a_!q7`$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$Aq|$i&j(Wp(Z!b'|0/l$]#t(T,2j(e$I[OX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr07[$D|k$i&j(Wp(Z!b'}0/l$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr",
        tokenizers: [aF, VF, EF, nF, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, fF, new iF("$S~RRtu[#O#Pg#S#T#|~_P#o#pb~gOx~~jVO#i!P#i#j!U#j#l!P#l#m!q#m;'S!P;'S;=`#v<%lO!P~!UO!U~~!XS!Q![!e!c!i!e#T#Z!e#o#p#Z~!hR!Q![!q!c!i!q#T#Z!q~!tR!Q![!}!c!i!}#T#Z!}~#QR!Q![!P!c!i!P#T#Z!P~#^R!Q![#g!c!i#g#T#Z#g~#jS!Q![#g!c!i#g#T#Z#g#q#r!P~#yP;=`<%l!P~$RO(c~~", 141, 340), new iF("j~RQYZXz{^~^O(Q~~aP!P!Qd~iO(R~~", 25, 323)],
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
          get: FF => AF[FF] || -1
        }, {
          term: 343,
          get: FF => UF[FF] || -1
        }, {
          term: 95,
          get: FF => eF[FF] || -1
        }],
        tokenPrec: 15201
      });
    var SF = pF(54734),
      wF = pF(54709),
      cF = pF(54715),
      uF = pF(54707);
    const rF = [(0, uF.x)("function ${name}(${params}) {\n\t${}\n}", {
        label: "function",
        detail: "definition",
        type: "keyword"
      }), (0, uF.x)("for (let ${index} = 0; ${index} < ${bound}; ${index}++) {\n\t${}\n}", {
        label: "for",
        detail: "loop",
        type: "keyword"
      }), (0, uF.x)("for (let ${name} of ${collection}) {\n\t${}\n}", {
        label: "for",
        detail: "of loop",
        type: "keyword"
      }), (0, uF.x)("do {\n\t${}\n} while (${})", {
        label: "do",
        detail: "loop",
        type: "keyword"
      }), (0, uF.x)("while (${}) {\n\t${}\n}", {
        label: "while",
        detail: "loop",
        type: "keyword"
      }), (0, uF.x)("try {\n\t${}\n} catch (${error}) {\n\t${}\n}", {
        label: "try",
        detail: "/ catch block",
        type: "keyword"
      }), (0, uF.x)("if (${}) {\n\t${}\n}", {
        label: "if",
        detail: "block",
        type: "keyword"
      }), (0, uF.x)("if (${}) {\n\t${}\n} else {\n\t${}\n}", {
        label: "if",
        detail: "/ else block",
        type: "keyword"
      }), (0, uF.x)("class ${name} {\n\tconstructor(${params}) {\n\t\t${}\n\t}\n}", {
        label: "class",
        detail: "definition",
        type: "keyword"
      }), (0, uF.x)('import {${names}} from "${module}"\n${}', {
        label: "import",
        detail: "named",
        type: "keyword"
      }), (0, uF.x)('import ${name} from "${module}"\n${}', {
        label: "import",
        detail: "default",
        type: "keyword"
      })],
      kF = rF.concat([(0, uF.x)("interface ${name} {\n\t${}\n}", {
        label: "interface",
        detail: "definition",
        type: "keyword"
      }), (0, uF.x)("type ${name} = ${type}", {
        label: "type",
        detail: "definition",
        type: "keyword"
      }), (0, uF.x)("enum ${name} {\n\t${}\n}", {
        label: "enum",
        detail: "definition",
        type: "keyword"
      })]),
      PF = new HF.q,
      NF = new Set(["Script", "Block", "FunctionExpression", "FunctionDeclaration", "ArrowFunction", "MethodDeclaration", "ForStatement"]);

    function Fj(FF) {
      return (jF, pF) => {
        let HF = jF.node.getChild("VariableDefinition");
        return HF && pF(HF, FF), !0
      }
    }
    const jj = ["FunctionDeclaration"],
      pj = {
        FunctionDeclaration: Fj("function"),
        ClassDeclaration: Fj("class"),
        ClassExpression: () => !0,
        EnumDeclaration: Fj("constant"),
        TypeAliasDeclaration: Fj("type"),
        NamespaceDeclaration: Fj("namespace"),
        VariableDefinition(FF, jF) {
          FF.matchContext(jj) || jF(FF, "variable")
        },
        TypeDefinition(FF, jF) {
          jF(FF, "type")
        },
        __proto__: null
      };

    function Hj(FF, jF) {
      let pF = PF.get(jF);
      if (pF) return pF;
      let oF = [],
        vF = !0;

      function WF(jF, pF) {
        let HF = FF.sliceString(jF.from, jF.to);
        oF.push({
          label: HF,
          type: pF
        })
      }
      return jF.cursor(HF.f.IncludeAnonymous).iterate((jF => {
        if (vF) vF = !1;
        else if (jF.name) {
          let FF = pj[jF.name];
          if (FF && FF(jF, WF) || NF.has(jF.name)) return !1
        } else if (jF.to - jF.from > 8192) {
          for (let pF of Hj(FF, jF.node)) oF.push(pF);
          return !1
        }
      })), PF.set(jF, oF), oF
    }
    const oj = /^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/,
      vj = ["TemplateString", "String", "RegExp", "LineComment", "BlockComment", "VariableDefinition", "TypeDefinition", "Label", "PropertyDefinition", "PropertyName", "PrivatePropertyDefinition", "PrivatePropertyName", "JSXText", "JSXAttributeValue", "JSXOpenTag", "JSXCloseTag", "JSXSelfClosingTag", ".", "?."];

    function Wj(FF) {
      let jF = (0, SF.lb)(FF.state).resolveInner(FF.pos, -1);
      if (vj.indexOf(jF.name) > -1) return null;
      let pF = "VariableName" == jF.name || jF.to - jF.from < 20 && oj.test(FF.state.sliceDoc(jF.from, jF.to));
      if (!pF && !FF.explicit) return null;
      let HF = [];
      for (let oF = jF; oF; oF = oF.parent) NF.has(oF.name) && (HF = HF.concat(Hj(FF.state.doc, oF)));
      return {
        options: HF,
        from: pF ? jF.from : FF.pos,
        validFor: oj
      }
    }
    const tj = SF.f.define({
        name: "javascript",
        parser: GF.configure({
          props: [SF.V.add({
            IfStatement: (0, SF.n)({
              except: /^\s*({|else\b)/
            }),
            TryStatement: (0, SF.n)({
              except: /^\s*({|catch\b|finally\b)/
            }),
            LabeledStatement: SF.x,
            SwitchBody: FF => {
              let jF = FF.textAfter,
                pF = /^\s*\}/.test(jF),
                HF = /^\s*(case|default)\b/.test(jF);
              return FF.baseIndent + (pF ? 0 : HF ? 1 : 2) * FF.unit
            },
            Block: (0, SF.v)({
              closing: "}"
            }),
            ArrowFunction: FF => FF.baseIndent + FF.unit,
            "TemplateString BlockComment": () => null,
            "Statement Property": (0, SF.n)({
              except: /^\s*{/
            }),
            JSXElement(FF) {
              let jF = /^\s*<\//.test(FF.textAfter);
              return FF.lineIndent(FF.node.from) + (jF ? 0 : FF.unit)
            },
            JSXEscape(FF) {
              let jF = /\s*\}/.test(FF.textAfter);
              return FF.lineIndent(FF.node.from) + (jF ? 0 : FF.unit)
            },
            "JSXOpenTag JSXSelfClosingTag": FF => FF.column(FF.node.from) + FF.unit
          }), SF.H.add({
            "Block ClassBody SwitchBody EnumBody ObjectExpression ArrayExpression ObjectType": SF.B,
            BlockComment: FF => ({
              from: FF.from + 2,
              to: FF.to - 2
            }),
            JSXElement(FF) {
              let jF = FF.firstChild;
              if (!jF || "JSXSelfClosingTag" == jF.name) return null;
              let pF = FF.lastChild;
              return {
                from: jF.to,
                to: pF.type.isError ? FF.to : pF.from
              }
            },
            "JSXSelfClosingTag JSXOpenTag"(FF) {
              var jF;
              let pF = null === (jF = FF.firstChild) || void 0 === jF ? void 0 : jF.nextSibling,
                HF = FF.lastChild;
              return !pF || pF.type.isError ? null : {
                from: pF.to,
                to: HF.type.isError ? FF.to : HF.from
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
      Kj = {
        test: FF => /^JSX/.test(FF.name),
        facet: (0, SF.s)({
          commentTokens: {
            block: {
              open: "{/*",
              close: "*/}"
            }
          }
        })
      },
      zj = tj.configure({
        dialect: "ts"
      }, "typescript"),
      Cj = tj.configure({
        dialect: "jsx",
        props: [SF.db.add((FF => FF.isTop ? [Kj] : void 0))]
      }),
      qj = tj.configure({
        dialect: "jsx ts",
        props: [SF.db.add((FF => FF.isTop ? [Kj] : void 0))]
      }, "typescript");
    let gj = FF => ({
      label: FF,
      type: "keyword"
    });
    const ij = "break case const continue default delete export extends false finally in instanceof let new return static super switch this throw true typeof var yield".split(" ").map(gj),
      lj = ij.concat(["declare", "implements", "private", "protected", "public"].map(gj));

    function sj() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        jF = FF.jsx ? FF.typescript ? qj : Cj : FF.typescript ? zj : tj,
        pF = FF.typescript ? kF.concat(lj) : rF.concat(ij);
      return new SF.j(jF, [tj.data.of({
        autocomplete: (0, uF.u)(vj, (0, uF.m)(pF))
      }), tj.data.of({
        autocomplete: Wj
      }), FF.jsx ? Jj : []])
    }

    function Zj(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : FF.length;
      for (let HF = null === jF || void 0 === jF ? void 0 : jF.firstChild; HF; HF = HF.nextSibling)
        if ("JSXIdentifier" == HF.name || "JSXBuiltin" == HF.name || "JSXNamespacedName" == HF.name || "JSXMemberExpression" == HF.name) return FF.sliceString(HF.from, Math.min(HF.to, pF));
      return ""
    }
    const yj = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      Jj = cF.j.inputHandler.of(((FF, jF, pF, HF, oF) => {
        if ((yj ? FF.composing : FF.compositionStarted) || FF.state.readOnly || jF != pF || ">" != HF && "/" != HF || !tj.isActiveAt(FF.state, jF, -1)) return !1;
        let vF = oF(),
          {
            state: WF
          } = vF,
          tF = WF.changeByRange((FF => {
            var jF;
            let pF, {
                head: oF
              } = FF,
              vF = (0, SF.lb)(WF).resolveInner(oF - 1, -1);
            if ("JSXStartTag" == vF.name && (vF = vF.parent), WF.doc.sliceString(oF - 1, oF) != HF || "JSXAttributeValue" == vF.name && vF.to > oF);
            else {
              if (">" == HF && "JSXFragmentTag" == vF.name) return {
                range: FF,
                changes: {
                  from: oF,
                  insert: "</>"
                }
              };
              if ("/" == HF && "JSXStartCloseTag" == vF.name) {
                let FF = vF.parent,
                  HF = FF.parent;
                if (HF && FF.from == oF - 2 && ((pF = Zj(WF.doc, HF.firstChild, oF)) || "JSXFragmentTag" == (null === (jF = HF.firstChild) || void 0 === jF ? void 0 : jF.name))) {
                  let FF = `${pF}>`;
                  return {
                    range: wF.l.cursor(oF + FF.length, -1),
                    changes: {
                      from: oF,
                      insert: FF
                    }
                  }
                }
              } else if (">" == HF) {
                let jF = function(FF) {
                  for (;;) {
                    if ("JSXOpenTag" == FF.name || "JSXSelfClosingTag" == FF.name || "JSXFragmentTag" == FF.name) return FF;
                    if ("JSXEscape" == FF.name || !FF.parent) return null;
                    FF = FF.parent
                  }
                }(vF);
                if (jF && "JSXOpenTag" == jF.name && !/^\/?>|^<\//.test(WF.doc.sliceString(oF, oF + 2)) && (pF = Zj(WF.doc, jF, oF))) return {
                  range: FF,
                  changes: {
                    from: oF,
                    insert: `</${pF}>`
                  }
                }
              }
            }
            return {
              range: FF
            }
          }));
        return !tF.changes.empty && (FF.dispatch([vF, WF.update(tF, {
          userEvent: "input.complete",
          scrollIntoView: !0
        })]), !0)
      }))
  },
  54734: (FF, jF, pF) => {
    pF.d(jF, {
      $: () => MF,
      A: () => Jj,
      B: () => rF,
      F: () => zj,
      H: () => uF,
      K: () => yF,
      N: () => TF,
      R: () => xF,
      V: () => aF,
      Z: () => wF,
      _: () => LF,
      c: () => Dj,
      cb: () => Uj,
      d: () => fF,
      db: () => qF,
      f: () => lF,
      hb: () => Yj,
      ib: () => ZF,
      j: () => mF,
      k: () => dj,
      lb: () => sF,
      n: () => GF,
      o: () => mj,
      s: () => CF,
      v: () => AF,
      x: () => eF
    });
    var HF, oF = pF(54742),
      vF = pF(54709),
      WF = pF(54715),
      tF = pF(54748),
      KF = pF(54723);
    const zF = new oF.g;

    function CF(FF) {
      return vF.r.define({
        combine: FF ? jF => jF.concat(FF) : void 0
      })
    }
    const qF = new oF.g;
    class gF {
      constructor(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this.data = FF, this.name = HF, vF.p.prototype.hasOwnProperty("tree") || Object.defineProperty(vF.p.prototype, "tree", {
          get() {
            return sF(this)
          }
        }), this.parser = jF, this.extension = [QF.of(this), vF.p.languageData.of(((FF, jF, pF) => {
          let HF = iF(FF, jF, pF),
            oF = HF.type.prop(zF);
          if (!oF) return [];
          let vF = FF.facet(oF),
            WF = HF.type.prop(qF);
          if (WF) {
            let oF = HF.resolve(jF - HF.from, pF);
            for (let jF of WF)
              if (jF.test(oF, FF)) {
                let pF = FF.facet(jF.facet);
                return "replace" == jF.type ? pF : pF.concat(vF)
              }
          }
          return vF
        }))].concat(pF)
      }
      isActiveAt(FF, jF) {
        return iF(FF, jF, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1).type.prop(zF) == this.data
      }
      findRegions(FF) {
        let jF = FF.facet(QF);
        if ((null === jF || void 0 === jF ? void 0 : jF.data) == this.data) return [{
          from: 0,
          to: FF.doc.length
        }];
        if (!jF || !jF.allowsNesting) return [];
        let pF = [],
          HF = (FF, jF) => {
            if (FF.prop(zF) == this.data) return void pF.push({
              from: jF,
              to: jF + FF.length
            });
            let vF = FF.prop(oF.g.mounted);
            if (vF) {
              if (vF.tree.prop(zF) == this.data) {
                if (vF.overlay)
                  for (let FF of vF.overlay) pF.push({
                    from: FF.from + jF,
                    to: FF.to + jF
                  });
                else pF.push({
                  from: jF,
                  to: jF + FF.length
                });
                return
              }
              if (vF.overlay) {
                let FF = pF.length;
                if (HF(vF.tree, vF.overlay[0].from + jF), pF.length > FF) return
              }
            }
            for (let pF = 0; pF < FF.children.length; pF++) {
              let vF = FF.children[pF];
              vF instanceof oF.B && HF(vF, FF.positions[pF] + jF)
            }
          };
        return HF(sF(FF), 0), pF
      }
      get allowsNesting() {
        return !0
      }
    }

    function iF(FF, jF, pF) {
      let HF = FF.facet(QF),
        vF = sF(FF).topNode;
      if (!HF || HF.allowsNesting)
        for (let WF = vF; WF; WF = WF.enter(jF, pF, oF.f.ExcludeBuffers | oF.f.EnterBracketed)) WF.type.isTop && (vF = WF);
      return vF
    }
    gF.setState = vF.D.define();
    class lF extends gF {
      constructor(FF, jF, pF) {
        super(FF, jF, [], pF), this.parser = jF
      }
      static define(FF) {
        let jF = CF(FF.languageData);
        return new lF(jF, FF.parser.configure({
          props: [zF.add((FF => FF.isTop ? jF : void 0))]
        }), FF.name)
      }
      configure(FF, jF) {
        return new lF(this.data, this.parser.configure(FF), jF || this.name)
      }
      get allowsNesting() {
        return this.parser.hasWrappers()
      }
    }

    function sF(FF) {
      let jF = FF.field(gF.state, !1);
      return jF ? jF.tree : oF.B.empty
    }

    function ZF(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF.doc.length;
      var pF;
      return (null === (pF = FF.field(gF.state, !1)) || void 0 === pF ? void 0 : pF.context.isDone(jF)) || !1
    }

    function yF(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF.viewport.to,
        pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        HF = function(FF, jF) {
          let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
          var HF;
          let oF = null === (HF = FF.field(gF.state, !1)) || void 0 === HF ? void 0 : HF.context;
          if (!oF) return null;
          let vF = oF.viewport;
          oF.updateViewport({
            from: 0,
            to: jF
          });
          let WF = oF.isDone(jF) || oF.work(pF, jF) ? oF.tree : null;
          return oF.updateViewport(vF), WF
        }(FF.state, jF, pF);
      return HF != sF(FF.state) && FF.dispatch({}), !!HF
    }
    class JF {
      constructor(FF) {
        this.doc = FF, this.cursorPos = 0, this.string = "", this.cursor = FF.iter()
      }
      get length() {
        return this.doc.length
      }
      syncTo(FF) {
        return this.string = this.cursor.next(FF - this.cursorPos).value, this.cursorPos = FF + this.string.length, this.cursorPos - this.string.length
      }
      chunk(FF) {
        return this.syncTo(FF), this.string
      }
      get lineChunks() {
        return !0
      }
      read(FF, jF) {
        let pF = this.cursorPos - this.string.length;
        return FF < pF || jF >= this.cursorPos ? this.doc.sliceString(FF, jF) : this.string.slice(FF - pF, jF - pF)
      }
    }
    let RF = null;
    class DF {
      constructor(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          HF = arguments.length > 3 ? arguments[3] : void 0,
          oF = arguments.length > 4 ? arguments[4] : void 0,
          vF = arguments.length > 5 ? arguments[5] : void 0,
          WF = arguments.length > 6 ? arguments[6] : void 0,
          tF = arguments.length > 7 ? arguments[7] : void 0;
        this.parser = FF, this.state = jF, this.fragments = pF, this.tree = HF, this.treeLen = oF, this.viewport = vF, this.skipped = WF, this.scheduleOn = tF, this.parse = null, this.tempSkipped = []
      }
      static create(FF, jF, pF) {
        return new DF(FF, jF, [], oF.B.empty, 0, pF, [], null)
      }
      startParse() {
        return this.parser.startParse(new JF(this.state.doc), this.fragments)
      }
      work(FF, jF) {
        return null != jF && jF >= this.state.doc.length && (jF = void 0), this.tree != oF.B.empty && this.isDone(null !== jF && void 0 !== jF ? jF : this.state.doc.length) ? (this.takeTree(), !0) : this.withContext((() => {
          var pF;
          if ("number" == typeof FF) {
            let jF = Date.now() + FF;
            FF = () => Date.now() > jF
          }
          for (this.parse || (this.parse = this.startParse()), null != jF && (null == this.parse.stoppedAt || this.parse.stoppedAt > jF) && jF < this.state.doc.length && this.parse.stopAt(jF);;) {
            let HF = this.parse.advance();
            if (HF) {
              if (this.fragments = this.withoutTempSkipped(oF.x.addTree(HF, this.fragments, null != this.parse.stoppedAt)), this.treeLen = null !== (pF = this.parse.stoppedAt) && void 0 !== pF ? pF : this.state.doc.length, this.tree = HF, this.parse = null, !(this.treeLen < (null !== jF && void 0 !== jF ? jF : this.state.doc.length))) return !0;
              this.parse = this.startParse()
            }
            if (FF()) return !1
          }
        }))
      }
      takeTree() {
        let FF, jF;
        this.parse && (FF = this.parse.parsedPos) >= this.treeLen && ((null == this.parse.stoppedAt || this.parse.stoppedAt > FF) && this.parse.stopAt(FF), this.withContext((() => {
          for (; !(jF = this.parse.advance()););
        })), this.treeLen = FF, this.tree = jF, this.fragments = this.withoutTempSkipped(oF.x.addTree(this.tree, this.fragments, !0)), this.parse = null)
      }
      withContext(FF) {
        let jF = RF;
        RF = this;
        try {
          return FF()
        } finally {
          RF = jF
        }
      }
      withoutTempSkipped(FF) {
        for (let jF; jF = this.tempSkipped.pop();) FF = hF(FF, jF.from, jF.to);
        return FF
      }
      changes(FF, jF) {
        let {
          fragments: pF,
          tree: HF,
          treeLen: vF,
          viewport: WF,
          skipped: tF
        } = this;
        if (this.takeTree(), !FF.empty) {
          let jF = [];
          if (FF.iterChangedRanges(((FF, pF, HF, oF) => jF.push({
              fromA: FF,
              toA: pF,
              fromB: HF,
              toB: oF
            }))), pF = oF.x.applyChanges(pF, jF), HF = oF.B.empty, vF = 0, WF = {
              from: FF.mapPos(WF.from, -1),
              to: FF.mapPos(WF.to, 1)
            }, this.skipped.length) {
            tF = [];
            for (let jF of this.skipped) {
              let pF = FF.mapPos(jF.from, 1),
                HF = FF.mapPos(jF.to, -1);
              pF < HF && tF.push({
                from: pF,
                to: HF
              })
            }
          }
        }
        return new DF(this.parser, jF, pF, HF, vF, WF, tF, this.scheduleOn)
      }
      updateViewport(FF) {
        if (this.viewport.from == FF.from && this.viewport.to == FF.to) return !1;
        this.viewport = FF;
        let jF = this.skipped.length;
        for (let pF = 0; pF < this.skipped.length; pF++) {
          let {
            from: jF,
            to: HF
          } = this.skipped[pF];
          jF < FF.to && HF > FF.from && (this.fragments = hF(this.fragments, jF, HF), this.skipped.splice(pF--, 1))
        }
        return !(this.skipped.length >= jF) && (this.reset(), !0)
      }
      reset() {
        this.parse && (this.takeTree(), this.parse = null)
      }
      skipUntilInView(FF, jF) {
        this.skipped.push({
          from: FF,
          to: jF
        })
      }
      static getSkippingParser(FF) {
        return new class extends oF.u {
          createParse(jF, pF, HF) {
            let vF = HF[0].from,
              WF = HF[HF.length - 1].to;
            return {
              parsedPos: vF,
              advance() {
                let jF = RF;
                if (jF) {
                  for (let FF of HF) jF.tempSkipped.push(FF);
                  FF && (jF.scheduleOn = jF.scheduleOn ? Promise.all([jF.scheduleOn, FF]) : FF)
                }
                return this.parsedPos = WF, new oF.B(oF.m.none, [], [], WF - vF)
              },
              stoppedAt: null,
              stopAt() {}
            }
          }
        }
      }
      isDone(FF) {
        FF = Math.min(FF, this.state.doc.length);
        let jF = this.fragments;
        return this.treeLen >= FF && jF.length && 0 == jF[0].from && jF[0].to >= FF
      }
      static get() {
        return RF
      }
    }

    function hF(FF, jF, pF) {
      return oF.x.applyChanges(FF, [{
        fromA: jF,
        toA: pF,
        fromB: jF,
        toB: pF
      }])
    }
    class bF {
      constructor(FF) {
        this.context = FF, this.tree = FF.tree
      }
      apply(FF) {
        if (!FF.docChanged && this.tree == this.context.tree) return this;
        let jF = this.context.changes(FF.changes, FF.state),
          pF = this.context.treeLen == FF.startState.doc.length ? void 0 : Math.max(FF.changes.mapPos(this.context.treeLen), jF.viewport.to);
        return jF.work(20, pF) || jF.takeTree(), new bF(jF)
      }
      static init(FF) {
        let jF = Math.min(3e3, FF.doc.length),
          pF = DF.create(FF.facet(QF).parser, FF, {
            from: 0,
            to: jF
          });
        return pF.work(20, jF) || pF.takeTree(), new bF(pF)
      }
    }
    gF.state = vF.H.define({
      create: bF.init,
      update(FF, jF) {
        for (let pF of jF.effects)
          if (pF.is(gF.setState)) return pF.value;
        return jF.startState.facet(QF) != jF.state.facet(QF) ? bF.init(jF.state) : FF.apply(jF)
      }
    });
    let OF = FF => {
      let jF = setTimeout((() => FF()), 500);
      return () => clearTimeout(jF)
    };
    "undefined" != typeof requestIdleCallback && (OF = FF => {
      let jF = -1,
        pF = setTimeout((() => {
          jF = requestIdleCallback(FF, {
            timeout: 400
          })
        }), 100);
      return () => jF < 0 ? clearTimeout(pF) : cancelIdleCallback(jF)
    });
    const YF = "undefined" != typeof navigator && (null === (HF = navigator.scheduling) || void 0 === HF ? void 0 : HF.isInputPending) ? () => navigator.scheduling.isInputPending() : null,
      XF = WF.q.fromClass(class {
        constructor(FF) {
          this.view = FF, this.working = null, this.workScheduled = 0, this.chunkEnd = -1, this.chunkBudget = -1, this.work = this.work.bind(this), this.scheduleWork()
        }
        update(FF) {
          let jF = this.view.state.field(gF.state).context;
          (jF.updateViewport(FF.view.viewport) || this.view.viewport.to > jF.treeLen) && this.scheduleWork(), (FF.docChanged || FF.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()), this.checkAsyncSchedule(jF)
        }
        scheduleWork() {
          if (this.working) return;
          let {
            state: FF
          } = this.view, jF = FF.field(gF.state);
          jF.tree == jF.context.tree && jF.context.isDone(FF.doc.length) || (this.working = OF(this.work))
        }
        work(FF) {
          this.working = null;
          let jF = Date.now();
          if (this.chunkEnd < jF && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = jF + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0) return;
          let {
            state: pF,
            viewport: {
              to: HF
            }
          } = this.view, oF = pF.field(gF.state);
          if (oF.tree == oF.context.tree && oF.context.isDone(HF + 1e5)) return;
          let vF = Date.now() + Math.min(this.chunkBudget, 100, FF && !YF ? Math.max(25, FF.timeRemaining() - 5) : 1e9),
            WF = oF.context.treeLen < HF && pF.doc.length > HF + 1e3,
            tF = oF.context.work((() => YF && YF() || Date.now() > vF), HF + (WF ? 0 : 1e5));
          this.chunkBudget -= Date.now() - jF, (tF || this.chunkBudget <= 0) && (oF.context.takeTree(), this.view.dispatch({
            effects: gF.setState.of(new bF(oF.context))
          })), this.chunkBudget > 0 && (!tF || WF) && this.scheduleWork(), this.checkAsyncSchedule(oF.context)
        }
        checkAsyncSchedule(FF) {
          FF.scheduleOn && (this.workScheduled++, FF.scheduleOn.then((() => this.scheduleWork())).catch((FF => (0, WF.$)(this.view.state, FF))).then((() => this.workScheduled--)), FF.scheduleOn = null)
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
      QF = vF.r.define({
        combine: FF => FF.length ? FF[0] : null,
        enables: FF => [gF.state, XF, WF.j.contentAttributes.compute([FF], (jF => {
          let pF = jF.facet(FF);
          return pF && pF.name ? {
            "data-language": pF.name
          } : {}
        }))]
      });
    class mF {
      constructor(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        this.language = FF, this.support = jF, this.extension = [FF, jF]
      }
    }
    const IF = vF.r.define(),
      MF = vF.r.define({
        combine: FF => {
          if (!FF.length) return "  ";
          let jF = FF[0];
          if (!jF || /\S/.test(jF) || Array.from(jF).some((FF => FF != jF[0]))) throw new Error("Invalid indent unit: " + JSON.stringify(FF[0]));
          return jF
        }
      });

    function TF(FF) {
      let jF = FF.facet(MF);
      return 9 == jF.charCodeAt(0) ? FF.tabSize * jF.length : jF.length
    }

    function LF(FF, jF) {
      let pF = "",
        HF = FF.tabSize,
        oF = FF.facet(MF)[0];
      if ("\t" == oF) {
        for (; jF >= HF;) pF += "\t", jF -= HF;
        oF = " "
      }
      for (let vF = 0; vF < jF; vF++) pF += oF;
      return pF
    }

    function xF(FF, jF) {
      FF instanceof vF.p && (FF = new fF(FF));
      for (let HF of FF.state.facet(IF)) {
        let pF = HF(FF, jF);
        if (void 0 !== pF) return pF
      }
      let pF = sF(FF.state);
      return pF.length >= jF ? function(FF, jF, pF) {
        let HF = jF.resolveStack(pF),
          oF = jF.resolveInner(pF, -1).resolve(pF, 0).enterUnfinishedNodesBefore(pF);
        if (oF != HF.node) {
          let FF = [];
          for (let jF = oF; jF && !(jF.from < HF.node.from || jF.to > HF.node.to || jF.from == HF.node.from && jF.type == HF.node.type); jF = jF.parent) FF.push(jF);
          for (let jF = FF.length - 1; jF >= 0; jF--) HF = {
            node: FF[jF],
            next: HF
          }
        }
        return VF(HF, FF, pF)
      }(FF, pF, jF) : null
    }
    class fF {
      constructor(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.state = FF, this.options = jF, this.unit = TF(FF)
      }
      lineAt(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          pF = this.state.doc.lineAt(FF),
          {
            simulateBreak: HF,
            simulateDoubleBreak: oF
          } = this.options;
        return null != HF && HF >= pF.from && HF <= pF.to ? oF && HF == FF ? {
          text: "",
          from: FF
        } : (jF < 0 ? HF < FF : HF <= FF) ? {
          text: pF.text.slice(HF - pF.from),
          from: HF
        } : {
          text: pF.text.slice(0, HF - pF.from),
          from: pF.from
        } : pF
      }
      textAfterPos(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        if (this.options.simulateDoubleBreak && FF == this.options.simulateBreak) return "";
        let {
          text: pF,
          from: HF
        } = this.lineAt(FF, jF);
        return pF.slice(FF - HF, Math.min(pF.length, FF + 100 - HF))
      }
      column(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: pF,
            from: HF
          } = this.lineAt(FF, jF),
          oF = this.countColumn(pF, FF - HF),
          vF = this.options.overrideIndentation ? this.options.overrideIndentation(HF) : -1;
        return vF > -1 && (oF += vF - this.countColumn(pF, pF.search(/\S|$/))), oF
      }
      countColumn(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF.length;
        return (0, vF.U)(FF, this.state.tabSize, jF)
      }
      lineIndent(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: pF,
            from: HF
          } = this.lineAt(FF, jF),
          oF = this.options.overrideIndentation;
        if (oF) {
          let FF = oF(HF);
          if (FF > -1) return FF
        }
        return this.countColumn(pF, pF.search(/\S|$/))
      }
      get simulatedBreak() {
        return this.options.simulateBreak || null
      }
    }
    const aF = new oF.g;

    function VF(FF, jF, pF) {
      for (let HF = FF; HF; HF = HF.next) {
        let FF = EF(HF.node);
        if (FF) return FF(nF.create(jF, pF, HF))
      }
      return 0
    }

    function EF(FF) {
      let jF = FF.type.prop(aF);
      if (jF) return jF;
      let pF, HF = FF.firstChild;
      if (HF && (pF = HF.type.prop(oF.g.closedBy))) {
        let jF = FF.lastChild,
          HF = jF && pF.indexOf(jF.name) > -1;
        return FF => UF(FF, !0, 1, void 0, HF && ! function(FF) {
          return FF.pos == FF.options.simulateBreak && FF.options.simulateDoubleBreak
        }(FF) ? jF.from : void 0)
      }
      return null == FF.parent ? dF : null
    }

    function dF() {
      return 0
    }
    class nF extends fF {
      constructor(FF, jF, pF) {
        super(FF.state, FF.options), this.base = FF, this.pos = jF, this.context = pF
      }
      get node() {
        return this.context.node
      }
      static create(FF, jF, pF) {
        return new nF(FF, jF, pF)
      }
      get textAfter() {
        return this.textAfterPos(this.pos)
      }
      get baseIndent() {
        return this.baseIndentFor(this.node)
      }
      baseIndentFor(FF) {
        let jF = this.state.doc.lineAt(FF.from);
        for (;;) {
          let pF = FF.resolve(jF.from);
          for (; pF.parent && pF.parent.from == pF.from;) pF = pF.parent;
          if (BF(pF, FF)) break;
          jF = this.state.doc.lineAt(pF.from)
        }
        return this.lineIndent(jF.from)
      }
      continue () {
        return VF(this.context.next, this.base, this.pos)
      }
    }

    function BF(FF, jF) {
      for (let pF = jF; pF; pF = pF.parent)
        if (FF == pF) return !0;
      return !1
    }

    function AF(FF) {
      let {
        closing: jF,
        align: pF = !0,
        units: HF = 1
      } = FF;
      return FF => UF(FF, pF, HF, jF)
    }

    function UF(FF, jF, pF, HF, oF) {
      let vF = FF.textAfter,
        WF = vF.match(/^\s*/)[0].length,
        tF = HF && vF.slice(WF, WF + HF.length) == HF || oF == FF.pos + WF,
        KF = jF ? function(FF) {
          let jF = FF.node,
            pF = jF.childAfter(jF.from),
            HF = jF.lastChild;
          if (!pF) return null;
          let oF = FF.options.simulateBreak,
            vF = FF.state.doc.lineAt(pF.from),
            WF = null == oF || oF <= vF.from ? vF.to : Math.min(vF.to, oF);
          for (let tF = pF.to;;) {
            let FF = jF.childAfter(tF);
            if (!FF || FF == HF) return null;
            if (!FF.type.isSkipped) {
              if (FF.from >= WF) return null;
              let jF = /^ */.exec(vF.text.slice(pF.to - vF.from))[0].length;
              return {
                from: pF.from,
                to: pF.to + jF
              }
            }
            tF = FF.to
          }
        }(FF) : null;
      return KF ? tF ? FF.column(KF.from) : FF.column(KF.to) : FF.baseIndent + (tF ? 0 : FF.unit * pF)
    }
    const eF = FF => FF.baseIndent;

    function GF() {
      let {
        except: FF,
        units: jF = 1
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return pF => {
        let HF = FF && FF.test(pF.textAfter);
        return pF.baseIndent + (HF ? 0 : jF * pF.unit)
      }
    }
    const SF = 200;

    function wF() {
      return vF.p.transactionFilter.of((FF => {
        if (!FF.docChanged || !FF.isUserEvent("input.type") && !FF.isUserEvent("input.complete")) return FF;
        let jF = FF.startState.languageDataAt("indentOnInput", FF.startState.selection.main.head);
        if (!jF.length) return FF;
        let pF = FF.newDoc,
          {
            head: HF
          } = FF.newSelection.main,
          oF = pF.lineAt(HF);
        if (HF > oF.from + SF) return FF;
        let vF = pF.sliceString(oF.from, HF);
        if (!jF.some((FF => FF.test(vF)))) return FF;
        let {
          state: WF
        } = FF, tF = -1, KF = [];
        for (let {
            head: zF
          }
          of WF.selection.TZ) {
          let FF = WF.doc.lineAt(zF);
          if (FF.from == tF) continue;
          tF = FF.from;
          let jF = xF(WF, FF.from);
          if (null == jF) continue;
          let pF = /^\s*/.exec(FF.text)[0],
            HF = LF(WF, jF);
          pF != HF && KF.push({
            from: FF.from,
            to: FF.from + pF.length,
            insert: HF
          })
        }
        return KF.length ? [FF, {
          changes: KF,
          sequential: !0
        }] : FF
      }))
    }
    const cF = vF.r.define(),
      uF = new oF.g;

    function rF(FF) {
      let jF = FF.firstChild,
        pF = FF.lastChild;
      return jF && jF.to < pF.from ? {
        from: jF.to,
        to: pF.type.isError ? FF.to : pF.from
      } : null
    }

    function kF(FF) {
      let jF = FF.lastChild;
      return jF && jF.to == FF.to && jF.type.isError
    }

    function PF(FF, jF, pF) {
      for (let HF of FF.facet(cF)) {
        let oF = HF(FF, jF, pF);
        if (oF) return oF
      }
      return function(FF, jF, pF) {
        let HF = sF(FF);
        if (HF.length < pF) return null;
        let oF = null;
        for (let vF = HF.resolveStack(pF, 1); vF; vF = vF.next) {
          let WF = vF.node;
          if (WF.to <= pF || WF.from > pF) continue;
          if (oF && WF.from < jF) break;
          let tF = WF.type.prop(uF);
          if (tF && (WF.to < HF.length - 50 || HF.length == FF.doc.length || !kF(WF))) {
            let HF = tF(WF, FF);
            HF && HF.from <= pF && HF.from >= jF && HF.to > pF && (oF = HF)
          }
        }
        return oF
      }(FF, jF, pF)
    }

    function NF(FF, jF) {
      let pF = jF.mapPos(FF.from, 1),
        HF = jF.mapPos(FF.to, -1);
      return pF >= HF ? void 0 : {
        from: pF,
        to: HF
      }
    }
    const Fj = vF.D.define({
        map: NF
      }),
      jj = vF.D.define({
        map: NF
      });

    function pj(FF) {
      let jF = [];
      for (let {
          head: pF
        }
        of FF.state.selection.TZ) jF.some((FF => FF.from <= pF && FF.to >= pF)) || jF.push(FF.lineBlockAt(pF));
      return jF
    }
    const Hj = vF.H.define({
      create: () => WF.e.none,
      update(FF, jF) {
        jF.isUserEvent("delete") && jF.changes.iterChangedRanges(((jF, pF) => FF = oj(FF, jF, pF))), FF = FF.map(jF.changes);
        for (let pF of jF.effects)
          if (pF.is(Fj) && !Wj(FF, pF.value.from, pF.value.to)) {
            let {
              preparePlaceholder: HF
            } = jF.state.facet(qj), oF = HF ? WF.e.replace({
              widget: new sj(HF(jF.state, pF.value))
            }) : lj;
            FF = FF.update({
              add: [oF.range(pF.value.from, pF.value.to)]
            })
          } else pF.is(jj) && (FF = FF.update({
            filter: (FF, jF) => pF.value.from != FF || pF.value.to != jF,
            filterFrom: pF.value.from,
            filterTo: pF.value.to
          }));
        return jF.selection && (FF = oj(FF, jF.selection.main.head)), FF
      },
      provide: FF => WF.j.hj.from(FF),
      toJSON(FF, jF) {
        let pF = [];
        return FF.between(0, jF.doc.length, ((FF, jF) => {
          pF.push(FF, jF)
        })), pF
      },
      fromJSON(FF) {
        if (!Array.isArray(FF) || FF.length % 2) throw new RangeError("Invalid JSON for fold state");
        let jF = [];
        for (let pF = 0; pF < FF.length;) {
          let HF = FF[pF++],
            oF = FF[pF++];
          if ("number" != typeof HF || "number" != typeof oF) throw new RangeError("Invalid JSON for fold state");
          jF.push(lj.range(HF, oF))
        }
        return WF.e.set(jF, !0)
      }
    });

    function oj(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : jF,
        HF = !1;
      return FF.between(jF, pF, ((FF, oF) => {
        FF < pF && oF > jF && (HF = !0)
      })), HF ? FF.update({
        filterFrom: jF,
        filterTo: pF,
        filter: (FF, HF) => FF >= pF || HF <= jF
      }) : FF
    }

    function vj(FF, jF, pF) {
      var HF;
      let oF = null;
      return null === (HF = FF.field(Hj, !1)) || void 0 === HF || HF.between(jF, pF, ((FF, jF) => {
        (!oF || oF.from > FF) && (oF = {
          from: FF,
          to: jF
        })
      })), oF
    }

    function Wj(FF, jF, pF) {
      let HF = !1;
      return FF.between(jF, jF, ((FF, oF) => {
        FF == jF && oF == pF && (HF = !0)
      })), HF
    }

    function tj(FF, jF) {
      return FF.field(Hj, !1) ? jF : jF.concat(vF.D.appendConfig.of(gj()))
    }

    function Kj(FF, jF) {
      let pF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
        HF = FF.state.doc.lineAt(jF.from).number,
        oF = FF.state.doc.lineAt(jF.to).number;
      return WF.j.announce.of(`${FF.state.phrase(pF?"Folded lines":"Unfolded lines")} ${HF} ${FF.state.phrase("to")} ${oF}.`)
    }
    const zj = [{
        key: "Ctrl-Shift-[",
        mac: "Cmd-Alt-[",
        run: FF => {
          for (let jF of pj(FF)) {
            let pF = PF(FF.state, jF.from, jF.to);
            if (pF) return FF.dispatch({
              effects: tj(FF.state, [Fj.of(pF), Kj(FF, pF)])
            }), !0
          }
          return !1
        }
      }, {
        key: "Ctrl-Shift-]",
        mac: "Cmd-Alt-]",
        run: FF => {
          if (!FF.state.field(Hj, !1)) return !1;
          let jF = [];
          for (let pF of pj(FF)) {
            let HF = vj(FF.state, pF.from, pF.to);
            HF && jF.push(jj.of(HF), Kj(FF, HF, !1))
          }
          return jF.length && FF.dispatch({
            effects: jF
          }), jF.length > 0
        }
      }, {
        key: "Ctrl-Alt-[",
        run: FF => {
          let {
            state: jF
          } = FF, pF = [];
          for (let HF = 0; HF < jF.doc.length;) {
            let oF = FF.lineBlockAt(HF),
              vF = PF(jF, oF.from, oF.to);
            vF && pF.push(Fj.of(vF)), HF = (vF ? FF.lineBlockAt(vF.to) : oF).to + 1
          }
          return pF.length && FF.dispatch({
            effects: tj(FF.state, pF)
          }), !!pF.length
        }
      }, {
        key: "Ctrl-Alt-]",
        run: FF => {
          let jF = FF.state.field(Hj, !1);
          if (!jF || !jF.size) return !1;
          let pF = [];
          return jF.between(0, FF.state.doc.length, ((FF, jF) => {
            pF.push(jj.of({
              from: FF,
              to: jF
            }))
          })), FF.dispatch({
            effects: pF
          }), !0
        }
      }],
      Cj = {
        placeholderDOM: null,
        preparePlaceholder: null,
        placeholderText: "\u2026"
      },
      qj = vF.r.define({
        combine: FF => (0, vF.S)(FF, Cj)
      });

    function gj(FF) {
      let jF = [Hj, Rj];
      return FF && jF.push(qj.of(FF)), jF
    }

    function ij(FF, jF) {
      let {
        state: pF
      } = FF, HF = pF.facet(qj), oF = jF => {
        let pF = FF.lineBlockAt(FF.posAtDOM(jF.target)),
          HF = vj(FF.state, pF.from, pF.to);
        HF && FF.dispatch({
          effects: jj.of(HF)
        }), jF.preventDefault()
      };
      if (HF.placeholderDOM) return HF.placeholderDOM(FF, oF, jF);
      let vF = document.createElement("span");
      return vF.textContent = HF.placeholderText, vF.setAttribute("aria-label", pF.phrase("folded code")), vF.title = pF.phrase("unfold"), vF.className = "cm-foldPlaceholder", vF.onclick = oF, vF
    }
    const lj = WF.e.replace({
      widget: new class extends WF.t {
        toDOM(FF) {
          return ij(FF, null)
        }
      }
    });
    class sj extends WF.t {
      constructor(FF) {
        super(), this.value = FF
      }
      eq(FF) {
        return this.value == FF.value
      }
      toDOM(FF) {
        return ij(FF, this.value)
      }
    }
    const Zj = {
      openText: "\u2304",
      closedText: "\u203a",
      markerDOM: null,
      domEventHandlers: {},
      foldingChanged: () => !1
    };
    class yj extends WF.n {
      constructor(FF, jF) {
        super(), this.config = FF, this.open = jF
      }
      eq(FF) {
        return this.config == FF.config && this.open == FF.open
      }
      toDOM(FF) {
        if (this.config.markerDOM) return this.config.markerDOM(this.open);
        let jF = document.createElement("span");
        return jF.textContent = this.open ? this.config.openText : this.config.closedText, jF.title = FF.state.phrase(this.open ? "Fold line" : "Unfold line"), jF
      }
    }

    function Jj() {
      let FF = {
          ...Zj,
          ...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
        },
        jF = new yj(FF, !0),
        pF = new yj(FF, !1),
        HF = WF.q.fromClass(class {
          constructor(FF) {
            this.from = FF.viewport.from, this.markers = this.buildMarkers(FF)
          }
          update(jF) {
            (jF.docChanged || jF.viewportChanged || jF.startState.facet(QF) != jF.state.facet(QF) || jF.startState.field(Hj, !1) != jF.state.field(Hj, !1) || sF(jF.startState) != sF(jF.state) || FF.foldingChanged(jF)) && (this.markers = this.buildMarkers(jF.view))
          }
          buildMarkers(FF) {
            let HF = new vF.w;
            for (let oF of FF.viewportLineBlocks) {
              let vF = vj(FF.state, oF.from, oF.to) ? pF : PF(FF.state, oF.from, oF.to) ? jF : null;
              vF && HF.add(oF.from, oF.from, vF)
            }
            return HF.finish()
          }
        }),
        {
          domEventHandlers: oF
        } = FF;
      return [HF, (0, WF.G)({
        class: "cm-foldGutter",
        markers(FF) {
          var jF;
          return (null === (jF = FF.plugin(HF)) || void 0 === jF ? void 0 : jF.markers) || vF.y.empty
        },
        initialSpacer: () => new yj(FF, !1),
        domEventHandlers: {
          ...oF,
          click: (FF, jF, pF) => {
            if (oF.click && oF.click(FF, jF, pF)) return !0;
            let HF = vj(FF.state, jF.from, jF.to);
            if (HF) return FF.dispatch({
              effects: jj.of(HF)
            }), !0;
            let vF = PF(FF.state, jF.from, jF.to);
            return !!vF && (FF.dispatch({
              effects: Fj.of(vF)
            }), !0)
          }
        }
      }), gj()]
    }
    const Rj = WF.j.baseTheme({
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
    class Dj {
      constructor(FF, jF) {
        let pF;

        function HF(FF) {
          let jF = KF.e.newName();
          return (pF || (pF = Object.create(null)))["." + jF] = FF, jF
        }
        this.specs = FF;
        const oF = "string" == typeof jF.all ? jF.all : jF.all ? HF(jF.all) : void 0,
          vF = jF.scope;
        this.scope = vF instanceof gF ? FF => FF.prop(zF) == vF.data : vF ? FF => FF == vF : void 0, this.style = (0, tF.h)(FF.map((FF => ({
          tag: FF.tag,
          class: FF.class || HF(Object.assign({}, FF, {
            tag: null
          }))
        }))), {
          all: oF
        }).style, this.module = pF ? new KF.e(pF) : null, this.themeType = jF.themeType
      }
      static define(FF, jF) {
        return new Dj(FF, jF || {})
      }
    }
    const hj = vF.r.define(),
      bj = vF.r.define({
        combine: FF => FF.length ? [FF[0]] : null
      });

    function Oj(FF) {
      let jF = FF.facet(hj);
      return jF.length ? jF : FF.facet(bj)
    }

    function Yj(FF, jF) {
      let pF, HF = [Qj];
      return FF instanceof Dj && (FF.module && HF.push(WF.j.styleModule.of(FF.module)), pF = FF.themeType), (null === jF || void 0 === jF ? void 0 : jF.fallback) ? HF.push(bj.of(FF)) : pF ? HF.push(hj.computeN([WF.j.darkTheme], (jF => jF.facet(WF.j.darkTheme) == ("dark" == pF) ? [FF] : []))) : HF.push(hj.of(FF)), HF
    }
    class Xj {
      constructor(FF) {
        this.markCache = Object.create(null), this.tree = sF(FF.state), this.hj = this.buildDeco(FF, Oj(FF.state)), this.decoratedTo = FF.viewport.to
      }
      update(FF) {
        let jF = sF(FF.state),
          pF = Oj(FF.state),
          HF = pF != Oj(FF.startState),
          {
            viewport: oF
          } = FF.view,
          vF = FF.changes.mapPos(this.decoratedTo, 1);
        jF.length < oF.to && !HF && jF.type == this.tree.type && vF >= oF.to ? (this.hj = this.hj.map(FF.changes), this.decoratedTo = vF) : (jF != this.tree || FF.viewportChanged || HF) && (this.tree = jF, this.hj = this.buildDeco(FF.view, pF), this.decoratedTo = oF.to)
      }
      buildDeco(FF, jF) {
        if (!jF || !this.tree.length) return WF.e.none;
        let pF = new vF.w;
        for (let {
            from: HF,
            to: oF
          }
          of FF.GjF)(0, tF.d)(this.tree, jF, ((FF, jF, HF) => {
          pF.add(FF, jF, this.markCache[HF] || (this.markCache[HF] = WF.e.mark({
            class: HF
          })))
        }), HF, oF);
        return pF.finish()
      }
    }
    const Qj = vF.v.high(WF.q.fromClass(Xj, {
        hj: FF => FF.hj
      })),
      mj = Dj.define([{
        tag: tF.l.meta,
        color: "#404740"
      }, {
        tag: tF.l.link,
        textDecoration: "underline"
      }, {
        tag: tF.l.heading,
        textDecoration: "underline",
        fontWeight: "bold"
      }, {
        tag: tF.l.emphasis,
        fontStyle: "italic"
      }, {
        tag: tF.l.strong,
        fontWeight: "bold"
      }, {
        tag: tF.l.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: tF.l.keyword,
        color: "#708"
      }, {
        tag: [tF.l.atom, tF.l.bool, tF.l.url, tF.l.contentSeparator, tF.l.labelName],
        color: "#219"
      }, {
        tag: [tF.l.literal, tF.l.inserted],
        color: "#164"
      }, {
        tag: [tF.l.string, tF.l.deleted],
        color: "#a11"
      }, {
        tag: [tF.l.regexp, tF.l.escape, tF.l.special(tF.l.string)],
        color: "#e40"
      }, {
        tag: tF.l.definition(tF.l.variableName),
        color: "#00f"
      }, {
        tag: tF.l.local(tF.l.variableName),
        color: "#30a"
      }, {
        tag: [tF.l.typeName, tF.l.namespace],
        color: "#085"
      }, {
        tag: tF.l.className,
        color: "#167"
      }, {
        tag: [tF.l.special(tF.l.variableName), tF.l.macroName],
        color: "#256"
      }, {
        tag: tF.l.definition(tF.l.propertyName),
        color: "#00c"
      }, {
        tag: tF.l.comment,
        color: "#940"
      }, {
        tag: tF.l.invalid,
        color: "#f00"
      }]),
      Ij = WF.j.baseTheme({
        "&.cm-focused .cm-matchingBracket": {
          backgroundColor: "#328c8252"
        },
        "&.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#bb555544"
        }
      }),
      Mj = 1e4,
      Tj = "()[]{}",
      Lj = vF.r.define({
        combine: FF => (0, vF.S)(FF, {
          afterCursor: !0,
          brackets: Tj,
          maxScanDistance: Mj,
          renderMatch: aj
        })
      }),
      xj = WF.e.mark({
        class: "cm-matchingBracket"
      }),
      fj = WF.e.mark({
        class: "cm-nonmatchingBracket"
      });

    function aj(FF) {
      let jF = [],
        pF = FF.matched ? xj : fj;
      return jF.push(pF.range(FF.start.from, FF.start.to)), FF.end && jF.push(pF.range(FF.end.from, FF.end.to)), jF
    }

    function Vj(FF) {
      let jF = [],
        pF = FF.facet(Lj);
      for (let HF of FF.selection.TZ) {
        if (!HF.empty) continue;
        let oF = Uj(FF, HF.head, -1, pF) || HF.head > 0 && Uj(FF, HF.head - 1, 1, pF) || pF.afterCursor && (Uj(FF, HF.head, 1, pF) || HF.head < FF.doc.length && Uj(FF, HF.head + 1, -1, pF));
        oF && (jF = jF.concat(pF.renderMatch(oF, FF)))
      }
      return WF.e.set(jF, !0)
    }
    const Ej = [WF.q.fromClass(class {
      constructor(FF) {
        this.paused = !1, this.hj = Vj(FF.state)
      }
      update(FF) {
        (FF.docChanged || FF.selectionSet || this.paused) && (FF.view.composing ? (this.hj = this.hj.map(FF.changes), this.paused = !0) : (this.hj = Vj(FF.state), this.paused = !1))
      }
    }, {
      hj: FF => FF.hj
    }), Ij];

    function dj() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Lj.of(FF), Ej]
    }
    const nj = new oF.g;

    function Bj(FF, jF, pF) {
      let HF = FF.prop(jF < 0 ? oF.g.openedBy : oF.g.closedBy);
      if (HF) return HF;
      if (1 == FF.name.length) {
        let HF = pF.indexOf(FF.name);
        if (HF > -1 && HF % 2 == (jF < 0 ? 1 : 0)) return [pF[HF + jF]]
      }
      return null
    }

    function Aj(FF) {
      let jF = FF.type.prop(nj);
      return jF ? jF(FF.node) : FF
    }

    function Uj(FF, jF, pF) {
      let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        oF = HF.maxScanDistance || Mj,
        vF = HF.brackets || Tj,
        WF = sF(FF),
        tF = WF.resolveInner(jF, pF);
      for (let KF = tF; KF; KF = KF.parent) {
        let HF = Bj(KF.type, pF, vF);
        if (HF && KF.from < KF.to) {
          let oF = Aj(KF);
          if (oF && (pF > 0 ? jF >= oF.from && jF < oF.to : jF > oF.from && jF <= oF.to)) return ej(FF, jF, pF, KF, oF, HF, vF)
        }
      }
      return function(FF, jF, pF, HF, oF, vF, WF) {
        if (pF < 0 ? !jF : jF == FF.doc.length) return null;
        let tF = pF < 0 ? FF.sliceDoc(jF - 1, jF) : FF.sliceDoc(jF, jF + 1),
          KF = WF.indexOf(tF);
        if (KF < 0 || KF % 2 == 0 != pF > 0) return null;
        let zF = {
            from: pF < 0 ? jF - 1 : jF,
            to: pF > 0 ? jF + 1 : jF
          },
          CF = FF.doc.iterRange(jF, pF > 0 ? FF.doc.length : 0),
          qF = 0;
        for (let gF = 0; !CF.next().done && gF <= vF;) {
          let FF = CF.value;
          pF < 0 && (gF += FF.length);
          let vF = jF + gF * pF;
          for (let jF = pF > 0 ? 0 : FF.length - 1, tF = pF > 0 ? FF.length : -1; jF != tF; jF += pF) {
            let tF = WF.indexOf(FF[jF]);
            if (!(tF < 0 || HF.resolveInner(vF + jF, 1).type != oF))
              if (tF % 2 == 0 == pF > 0) qF++;
              else {
                if (1 == qF) return {
                  start: zF,
                  end: {
                    from: vF + jF,
                    to: vF + jF + 1
                  },
                  matched: tF >> 1 == KF >> 1
                };
                qF--
              }
          }
          pF > 0 && (gF += FF.length)
        }
        return CF.done ? {
          start: zF,
          matched: !1
        } : null
      }(FF, jF, pF, WF, tF.type, oF, vF)
    }

    function ej(FF, jF, pF, HF, oF, vF, WF) {
      let tF = HF.parent,
        KF = {
          from: oF.from,
          to: oF.to
        },
        zF = 0,
        CF = null === tF || void 0 === tF ? void 0 : tF.cursor();
      if (CF && (pF < 0 ? CF.childBefore(HF.from) : CF.childAfter(HF.to)))
        do {
          if (pF < 0 ? CF.to <= HF.from : CF.from >= HF.to) {
            if (0 == zF && vF.indexOf(CF.type.name) > -1 && CF.from < CF.to) {
              let FF = Aj(CF);
              return {
                start: KF,
                end: FF ? {
                  from: FF.from,
                  to: FF.to
                } : void 0,
                matched: !0
              }
            }
            if (Bj(CF.type, pF, WF)) zF++;
            else if (Bj(CF.type, -pF, WF)) {
              if (0 == zF) {
                let FF = Aj(CF);
                return {
                  start: KF,
                  end: FF && FF.from < FF.to ? {
                    from: FF.from,
                    to: FF.to
                  } : void 0,
                  matched: !1
                }
              }
              zF--
            }
          }
        } while (pF < 0 ? CF.prevSibling() : CF.nextSibling());
      return {
        start: KF,
        matched: !1
      }
    }
    const Gj = Object.create(null),
      Sj = [oF.m.none],
      wj = [],
      cj = Object.create(null),
      uj = Object.create(null);
    for (let [Pj, Nj] of [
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
      ]) uj[Pj] = kj(Gj, Nj);

    function rj(FF, jF) {
      wj.indexOf(FF) > -1 || (wj.push(FF), console.warn(jF))
    }

    function kj(FF, jF) {
      let pF = [];
      for (let oF of jF.split(" ")) {
        let jF = [];
        for (let pF of oF.split(".")) {
          let HF = FF[pF] || tF.l[pF];
          HF ? "function" == typeof HF ? jF.length ? jF = jF.map(HF) : rj(pF, `Modifier ${pF} used at start of tag`) : jF.length ? rj(pF, `Tag ${pF} used as modifier`) : jF = Array.isArray(HF) ? HF : [HF] : rj(pF, `Unknown highlighting tag ${pF}`)
        }
        for (let FF of jF) pF.push(FF)
      }
      if (!pF.length) return 0;
      let HF = jF.replace(/ /g, "_"),
        vF = HF + " " + pF.map((FF => FF.id)),
        WF = cj[vF];
      if (WF) return WF.id;
      let KF = cj[vF] = oF.m.define({
        id: Sj.length,
        name: HF,
        props: [(0, tF.f)({
          [HF]: pF
        })]
      });
      return Sj.push(KF), KF.id
    }
    WF.i.RTL, WF.i.LTR
  },
  54776: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => RF,
      d: () => OF
    });
    var HF = pF(54715),
      oF = pF(54709),
      vF = pF(54726);
    class WF {
      constructor(FF, jF, pF) {
        this.from = FF, this.to = jF, this.diagnostic = pF
      }
    }
    class tF {
      constructor(FF, jF, pF) {
        this.diagnostics = FF, this.panel = jF, this.selected = pF
      }
      static init(FF, jF, pF) {
        let vF = pF.facet(hF).markerFilter;
        vF && (FF = vF(FF, pF));
        let WF = FF.slice().sort(((FF, jF) => FF.from - jF.from || FF.to - jF.to)),
          zF = new oF.w,
          CF = [],
          qF = 0,
          gF = pF.doc.iter(),
          iF = 0,
          lF = pF.doc.length;
        for (let oF = 0;;) {
          let FF, jF, pF = oF == WF.length ? null : WF[oF];
          if (!pF && !CF.length) break;
          if (CF.length) FF = qF, jF = CF.reduce(((FF, jF) => Math.min(FF, jF.to)), pF && pF.from > FF ? pF.from : 1e8);
          else {
            if (FF = pF.from, FF > lF) break;
            jF = pF.to, CF.push(pF), oF++
          }
          for (; oF < WF.length;) {
            let pF = WF[oF];
            if (pF.from != FF || !(pF.to > pF.from || pF.to == FF)) {
              jF = Math.min(pF.from, jF);
              break
            }
            CF.push(pF), oF++, jF = Math.min(pF.to, jF)
          }
          jF = Math.min(jF, lF);
          let vF = !1;
          if (CF.some((pF => pF.from == FF && (pF.to == jF || jF == lF))) && (vF = FF == jF, !vF && jF - FF < 10)) {
            let pF = FF - (iF + gF.value.length);
            pF > 0 && (gF.next(pF), iF = FF);
            for (let HF = FF;;) {
              if (HF >= jF) {
                vF = !0;
                break
              }
              if (!gF.lineBreak && iF + gF.value.length > HF) break;
              HF = iF + gF.value.length, iF += gF.value.length, gF.next()
            }
          }
          let tF = fF(CF);
          if (vF) zF.add(FF, FF, HF.e.widget({
            widget: new QF(tF),
            diagnostics: CF.slice()
          }));
          else {
            let pF = CF.reduce(((FF, jF) => jF.markClass ? FF + " " + jF.markClass : FF), "");
            zF.add(FF, jF, HF.e.mark({
              class: "cm-lintRange cm-lintRange-" + tF + pF,
              diagnostics: CF.slice(),
              inclusiveEnd: CF.some((FF => FF.to > jF))
            }))
          }
          if (qF = jF, qF == lF) break;
          for (let HF = 0; HF < CF.length; HF++) CF[HF].to <= qF && CF.splice(HF--, 1)
        }
        let sF = zF.finish();
        return new tF(sF, jF, KF(sF))
      }
    }

    function KF(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        HF = null;
      return FF.between(pF, 1e9, ((FF, pF, oF) => {
        let {
          spec: vF
        } = oF;
        if (!(jF && vF.diagnostics.indexOf(jF) < 0))
          if (HF) {
            if (vF.diagnostics.indexOf(HF.diagnostic) < 0) return !1;
            HF = new WF(HF.from, pF, HF.diagnostic)
          } else HF = new WF(FF, pF, jF || vF.diagnostics[0])
      })), HF
    }

    function zF(FF, jF) {
      let pF = jF.pos,
        HF = jF.end || pF,
        oF = FF.state.facet(hF).hideOn(FF, pF, HF);
      if (null != oF) return oF;
      let vF = FF.startState.doc.lineAt(jF.pos);
      return !(!FF.effects.some((FF => FF.is(qF))) && !FF.changes.touchesRange(vF.from, Math.max(vF.to, HF)))
    }

    function CF(FF, jF) {
      return FF.field(lF, !1) ? jF : jF.concat(oF.D.appendConfig.of(aF))
    }
    const qF = oF.D.define(),
      gF = oF.D.define(),
      iF = oF.D.define(),
      lF = oF.H.define({
        create: () => new tF(HF.e.none, null, null),
        update(FF, jF) {
          if (jF.docChanged && FF.diagnostics.size) {
            let pF = FF.diagnostics.map(jF.changes),
              HF = null,
              oF = FF.panel;
            if (FF.selected) {
              let oF = jF.changes.mapPos(FF.selected.from, 1);
              HF = KF(pF, FF.selected.diagnostic, oF) || KF(pF, null, oF)
            }!pF.size && oF && jF.state.facet(hF).autoPanel && (oF = null), FF = new tF(pF, oF, HF)
          }
          for (let pF of jF.effects)
            if (pF.is(qF)) {
              let HF = jF.state.facet(hF).autoPanel ? pF.value.length ? IF.open : null : FF.panel;
              FF = tF.init(pF.value, HF, jF.state)
            } else pF.is(gF) ? FF = new tF(FF.diagnostics, pF.value ? IF.open : null, FF.selected) : pF.is(iF) && (FF = new tF(FF.diagnostics, FF.panel, pF.value));
          return FF
        },
        provide: FF => [HF.nb.from(FF, (FF => FF.panel)), HF.j.hj.from(FF, (FF => FF.diagnostics))]
      });
    const sF = HF.e.mark({
      class: "cm-lintRange cm-lintRange-active"
    });

    function ZF(FF, jF, pF) {
      let HF, {
          diagnostics: oF
        } = FF.state.field(lF),
        vF = -1,
        WF = -1;
      oF.between(jF - (pF < 0 ? 1 : 0), jF + (pF > 0 ? 1 : 0), ((FF, oF, tF) => {
        let {
          spec: KF
        } = tF;
        if (jF >= FF && jF <= oF && (FF == oF || (jF > FF || pF > 0) && (jF < oF || pF < 0))) return HF = KF.diagnostics, vF = FF, WF = oF, !1
      }));
      let tF = FF.state.facet(hF).tooltipFilter;
      return HF && tF && (HF = tF(HF, FF.state)), HF ? {
        pos: vF,
        end: WF,
        above: FF.state.doc.lineAt(vF).to < WF,
        create: () => ({
          dom: yF(FF, HF)
        })
      } : null
    }

    function yF(FF, jF) {
      return (0, vF.d)("ul", {
        class: "cm-tooltip-lint"
      }, jF.map((jF => XF(FF, jF, !1))))
    }
    const JF = FF => {
        let jF = FF.state.field(lF, !1);
        return !(!jF || !jF.panel) && (FF.dispatch({
          effects: gF.of(!1)
        }), !0)
      },
      RF = [{
        key: "Mod-Shift-m",
        run: FF => {
          let jF = FF.state.field(lF, !1);
          jF && jF.panel || FF.dispatch({
            effects: CF(FF.state, [gF.of(!0)])
          });
          let pF = (0, HF.C)(FF, IF.open);
          return pF && pF.dom.querySelector(".cm-panel-lint ul").focus(), !0
        },
        preventDefault: !0
      }, {
        key: "F8",
        run: FF => {
          let jF = FF.state.field(lF, !1);
          if (!jF) return !1;
          let pF = FF.state.selection.main,
            HF = KF(jF.diagnostics, null, pF.to + 1);
          return !(!HF && (HF = KF(jF.diagnostics, null, 0), !HF || HF.from == pF.from && HF.to == pF.to)) && (FF.dispatch({
            selection: {
              anchor: HF.from,
              head: HF.to
            },
            scrollIntoView: !0
          }), !0)
        }
      }],
      DF = HF.q.fromClass(class {
        constructor(FF) {
          this.view = FF, this.timeout = -1, this.set = !0;
          let {
            delay: jF
          } = FF.state.facet(hF);
          this.lintTime = Date.now() + jF, this.run = this.run.bind(this), this.timeout = setTimeout(this.run, jF)
        }
        run() {
          clearTimeout(this.timeout);
          let FF = Date.now();
          if (FF < this.lintTime - 10) this.timeout = setTimeout(this.run, this.lintTime - FF);
          else {
            this.set = !1;
            let {
              state: FF
            } = this.view, {
              sources: jF
            } = FF.facet(hF);
            jF.length && function(FF, jF, pF) {
              let HF = [],
                oF = -1;
              for (let vF of FF) vF.then((pF => {
                HF.push(pF), clearTimeout(oF), HF.length == FF.length ? jF(HF) : oF = setTimeout((() => jF(HF)), 200)
              }), pF)
            }(jF.map((FF => Promise.resolve(FF(this.view)))), (jF => {
              this.view.state.doc == FF.doc && this.view.dispatch(function(FF, jF) {
                return {
                  effects: CF(FF, [qF.of(jF)])
                }
              }(this.view.state, jF.reduce(((FF, jF) => FF.concat(jF)))))
            }), (FF => {
              (0, HF.$)(this.view.state, FF)
            }))
          }
        }
        update(FF) {
          let jF = FF.state.facet(hF);
          (FF.docChanged || jF != FF.startState.facet(hF) || jF.needsRefresh && jF.needsRefresh(FF)) && (this.lintTime = Date.now() + jF.delay, this.set || (this.set = !0, this.timeout = setTimeout(this.run, jF.delay)))
        }
        force() {
          this.set && (this.lintTime = Date.now(), this.run())
        }
        destroy() {
          clearTimeout(this.timeout)
        }
      });
    const hF = oF.r.define({
      combine: FF => ({
        sources: FF.map((FF => FF.source)).filter((FF => null != FF)),
        ...(0, oF.S)(FF.map((FF => FF.config)), {
          delay: 750,
          markerFilter: null,
          tooltipFilter: null,
          needsRefresh: null,
          hideOn: () => null
        }, {
          delay: Math.max,
          markerFilter: bF,
          tooltipFilter: bF,
          needsRefresh: (FF, jF) => FF ? jF ? pF => FF(pF) || jF(pF) : FF : jF,
          hideOn: (FF, jF) => FF ? jF ? (pF, HF, oF) => FF(pF, HF, oF) || jF(pF, HF, oF) : FF : jF,
          autoPanel: (FF, jF) => FF || jF
        })
      })
    });

    function bF(FF, jF) {
      return FF ? jF ? (pF, HF) => jF(FF(pF, HF), HF) : FF : jF
    }

    function OF(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return [hF.of({
        source: FF,
        config: jF
      }), DF, aF]
    }

    function YF(FF) {
      let jF = [];
      if (FF) FF: for (let {
          name: pF
        }
        of FF) {
        for (let FF = 0; FF < pF.length; FF++) {
          let HF = pF[FF];
          if (/[a-zA-Z]/.test(HF) && !jF.some((FF => FF.toLowerCase() == HF.toLowerCase()))) {
            jF.push(HF);
            continue FF
          }
        }
        jF.push("")
      }
      return jF
    }

    function XF(FF, jF, pF) {
      var HF;
      let oF = pF ? YF(jF.actions) : [];
      return (0, vF.d)("li", {
        class: "cm-diagnostic cm-diagnostic-" + jF.severity
      }, (0, vF.d)("span", {
        class: "cm-diagnosticText"
      }, jF.renderMessage ? jF.renderMessage(FF) : jF.message), null === (HF = jF.actions) || void 0 === HF ? void 0 : HF.map(((pF, HF) => {
        let WF = !1,
          tF = HF => {
            if (HF.preventDefault(), WF) return;
            WF = !0;
            let oF = KF(FF.state.field(lF).diagnostics, jF);
            oF && pF.apply(FF, oF.from, oF.to)
          },
          {
            name: zF
          } = pF,
          CF = oF[HF] ? zF.indexOf(oF[HF]) : -1,
          qF = CF < 0 ? zF : [zF.slice(0, CF), (0, vF.d)("u", zF.slice(CF, CF + 1)), zF.slice(CF + 1)],
          gF = pF.markClass ? " " + pF.markClass : "";
        return (0, vF.d)("button", {
          type: "button",
          class: "cm-diagnosticAction" + gF,
          onclick: tF,
          onmousedown: tF,
          "aria-label": ` Action: ${zF}${CF<0?"":` (access key "${oF[HF]})"`}.`
        }, qF)
      })), jF.source && (0, vF.d)("div", {
        class: "cm-diagnosticSource"
      }, jF.source))
    }
    class QF extends HF.t {
      constructor(FF) {
        super(), this.sev = FF
      }
      eq(FF) {
        return FF.sev == this.sev
      }
      toDOM() {
        return (0, vF.d)("span", {
          class: "cm-lintPoint cm-lintPoint-" + this.sev
        })
      }
    }
    class mF {
      constructor(FF, jF) {
        this.diagnostic = jF, this.id = "item_" + Math.floor(4294967295 * Math.random()).toString(16), this.dom = XF(FF, jF, !0), this.dom.id = this.id, this.dom.setAttribute("role", "option")
      }
    }
    class IF {
      constructor(FF) {
        this.view = FF, this.items = [];
        this.list = (0, vF.d)("ul", {
          tabIndex: 0,
          role: "listbox",
          "aria-label": this.view.state.phrase("Diagnostics"),
          onkeydown: jF => {
            if (!(jF.ctrlKey || jF.altKey || jF.metaKey)) {
              if (27 == jF.keyCode) JF(this.view), this.view.focus();
              else if (38 == jF.keyCode || 33 == jF.keyCode) this.moveSelection((this.selectedIndex - 1 + this.items.length) % this.items.length);
              else if (40 == jF.keyCode || 34 == jF.keyCode) this.moveSelection((this.selectedIndex + 1) % this.items.length);
              else if (36 == jF.keyCode) this.moveSelection(0);
              else if (35 == jF.keyCode) this.moveSelection(this.items.length - 1);
              else if (13 == jF.keyCode) this.view.focus();
              else {
                if (!(jF.keyCode >= 65 && jF.keyCode <= 90 && this.selectedIndex >= 0)) return;
                {
                  let {
                    diagnostic: pF
                  } = this.items[this.selectedIndex], HF = YF(pF.actions);
                  for (let oF = 0; oF < HF.length; oF++)
                    if (HF[oF].toUpperCase().charCodeAt(0) == jF.keyCode) {
                      let jF = KF(this.view.state.field(lF).diagnostics, pF);
                      jF && pF.actions[oF].apply(FF, jF.from, jF.to)
                    }
                }
              }
              jF.preventDefault()
            }
          },
          onclick: FF => {
            for (let jF = 0; jF < this.items.length; jF++) this.items[jF].dom.contains(FF.target) && this.moveSelection(jF)
          }
        }), this.dom = (0, vF.d)("div", {
          class: "cm-panel-lint"
        }, this.list, (0, vF.d)("button", {
          type: "button",
          name: "close",
          "aria-label": this.view.state.phrase("close"),
          onclick: () => JF(this.view)
        }, "\xd7")), this.update()
      }
      get selectedIndex() {
        let FF = this.view.state.field(lF).selected;
        if (!FF) return -1;
        for (let jF = 0; jF < this.items.length; jF++)
          if (this.items[jF].diagnostic == FF.diagnostic) return jF;
        return -1
      }
      update() {
        let {
          diagnostics: FF,
          selected: jF
        } = this.view.state.field(lF), pF = 0, HF = !1, oF = null, vF = new Set;
        for (FF.between(0, this.view.state.doc.length, ((FF, WF, tF) => {
            let {
              spec: KF
            } = tF;
            for (let zF of KF.diagnostics) {
              if (vF.has(zF)) continue;
              vF.add(zF);
              let FF, WF = -1;
              for (let jF = pF; jF < this.items.length; jF++)
                if (this.items[jF].diagnostic == zF) {
                  WF = jF;
                  break
                } WF < 0 ? (FF = new mF(this.view, zF), this.items.splice(pF, 0, FF), HF = !0) : (FF = this.items[WF], WF > pF && (this.items.splice(pF, WF - pF), HF = !0)), jF && FF.diagnostic == jF.diagnostic ? FF.dom.hasAttribute("aria-selected") || (FF.dom.setAttribute("aria-selected", "true"), oF = FF) : FF.dom.hasAttribute("aria-selected") && FF.dom.removeAttribute("aria-selected"), pF++
            }
          })); pF < this.items.length && !(1 == this.items.length && this.items[0].diagnostic.from < 0);) HF = !0, this.items.pop();
        0 == this.items.length && (this.items.push(new mF(this.view, {
          from: -1,
          to: -1,
          severity: "info",
          message: this.view.state.phrase("No diagnostics")
        })), HF = !0), oF ? (this.list.setAttribute("aria-activedescendant", oF.id), this.view.requestMeasure({
          key: this,
          read: () => ({
            sel: oF.dom.getBoundingClientRect(),
            panel: this.list.getBoundingClientRect()
          }),
          write: FF => {
            let {
              sel: jF,
              panel: pF
            } = FF, HF = pF.height / this.list.offsetHeight;
            jF.top < pF.top ? this.list.scrollTop -= (pF.top - jF.top) / HF : jF.bottom > pF.bottom && (this.list.scrollTop += (jF.bottom - pF.bottom) / HF)
          }
        })) : this.selectedIndex < 0 && this.list.removeAttribute("aria-activedescendant"), HF && this.sync()
      }
      sync() {
        let FF = this.list.firstChild;

        function jF() {
          let jF = FF;
          FF = jF.nextSibling, jF.remove()
        }
        for (let pF of this.items)
          if (pF.dom.parentNode == this.list) {
            for (; FF != pF.dom;) jF();
            FF = pF.dom.nextSibling
          } else this.list.insertBefore(pF.dom, FF);
        for (; FF;) jF()
      }
      moveSelection(FF) {
        if (this.selectedIndex < 0) return;
        let jF = KF(this.view.state.field(lF).diagnostics, this.items[FF].diagnostic);
        jF && this.view.dispatch({
          selection: {
            anchor: jF.from,
            head: jF.to
          },
          scrollIntoView: !0,
          effects: iF.of(jF)
        })
      }
      static open(FF) {
        return new IF(FF)
      }
    }

    function MF(FF) {
      return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${arguments.length>1&&void 0!==arguments[1]?arguments[1]:'viewBox="0 0 40 40"'}>${encodeURIComponent(FF)}</svg>')`
    }

    function TF(FF) {
      return MF(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${FF}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"')
    }
    const LF = HF.j.baseTheme({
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
        backgroundImage: TF("#d11")
      },
      ".cm-lintRange-warning": {
        backgroundImage: TF("orange")
      },
      ".cm-lintRange-info": {
        backgroundImage: TF("#999")
      },
      ".cm-lintRange-hint": {
        backgroundImage: TF("#66d")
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

    function xF(FF) {
      return "error" == FF ? 4 : "warning" == FF ? 3 : "info" == FF ? 2 : 1
    }

    function fF(FF) {
      let jF = "hint",
        pF = 1;
      for (let HF of FF) {
        let FF = xF(HF.severity);
        FF > pF && (pF = FF, jF = HF.severity)
      }
      return jF
    }
    HF.n;
    const aF = [lF, HF.j.hj.compute([lF], (FF => {
      let {
        selected: jF,
        panel: pF
      } = FF.field(lF);
      return jF && pF && jF.from != jF.to ? HF.e.set([sF.range(jF.from, jF.to)]) : HF.e.none
    })), (0, HF.R)(ZF, {
      hideOn: zF
    }), LF]
  },
  54769: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => PF,
      d: () => yF,
      g: () => NF
    });
    var HF = pF(54715),
      oF = pF(54709),
      vF = pF(54726);
    const WF = "function" == typeof String.prototype.normalize ? FF => FF.normalize("NFKD") : FF => FF;
    class tF {
      constructor(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : FF.length,
          oF = arguments.length > 4 ? arguments[4] : void 0,
          vF = arguments.length > 5 ? arguments[5] : void 0;
        this.test = vF, this.value = {
          from: 0,
          to: 0
        }, this.done = !1, this.matches = [], this.buffer = "", this.bufferPos = 0, this.iter = FF.iterRange(pF, HF), this.bufferStart = pF, this.normalize = oF ? FF => oF(WF(FF)) : WF, this.query = this.normalize(jF)
      }
      peek() {
        if (this.bufferPos == this.buffer.length) {
          if (this.bufferStart += this.buffer.length, this.iter.next(), this.iter.done) return -1;
          this.bufferPos = 0, this.buffer = this.iter.value
        }
        return (0, oF.P)(this.buffer, this.bufferPos)
      }
      next() {
        for (; this.matches.length;) this.matches.pop();
        return this.nextOverlapping()
      }
      nextOverlapping() {
        for (;;) {
          let FF = this.peek();
          if (FF < 0) return this.done = !0, this;
          let jF = (0, oF.$)(FF),
            pF = this.bufferStart + this.bufferPos;
          this.bufferPos += (0, oF.R)(FF);
          let HF = this.normalize(jF);
          if (HF.length)
            for (let oF = 0, vF = pF;; oF++) {
              let FF = HF.charCodeAt(oF),
                WF = this.match(FF, vF, this.bufferPos + this.bufferStart);
              if (oF == HF.length - 1) {
                if (WF) return this.value = WF, this;
                break
              }
              vF == pF && oF < jF.length && jF.charCodeAt(oF) == FF && vF++
            }
        }
      }
      match(FF, jF, pF) {
        let HF = null;
        for (let oF = 0; oF < this.matches.length; oF += 2) {
          let jF = this.matches[oF],
            vF = !1;
          this.query.charCodeAt(jF) == FF && (jF == this.query.length - 1 ? HF = {
            from: this.matches[oF + 1],
            to: pF
          } : (this.matches[oF]++, vF = !0)), vF || (this.matches.splice(oF, 2), oF -= 2)
        }
        return this.query.charCodeAt(0) == FF && (1 == this.query.length ? HF = {
          from: jF,
          to: pF
        } : this.matches.push(1, jF)), HF && this.test && !this.test(HF.from, HF.to, this.buffer, this.bufferStart) && (HF = null), HF
      }
    }
    "undefined" != typeof Symbol && (tF.prototype[Symbol.iterator] = function() {
      return this
    });
    const KF = {
        from: -1,
        to: -1,
        match: /.*/.exec("")
      },
      zF = "gm" + (null == /x/.unicode ? "" : "u");
    class CF {
      constructor(FF, jF, pF) {
        let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : FF.length;
        if (this.text = FF, this.to = oF, this.curLine = "", this.done = !1, this.value = KF, /\\[sWDnr]|\n|\r|\[\^/.test(jF)) return new iF(FF, jF, pF, HF, oF);
        this.re = new RegExp(jF, zF + ((null === pF || void 0 === pF ? void 0 : pF.ignoreCase) ? "i" : "")), this.test = null === pF || void 0 === pF ? void 0 : pF.test, this.iter = FF.iter();
        let vF = FF.lineAt(HF);
        this.curLineStart = vF.from, this.matchPos = lF(FF, HF), this.getLine(this.curLineStart)
      }
      getLine(FF) {
        this.iter.next(FF), this.iter.lineBreak ? this.curLine = "" : (this.curLine = this.iter.value, this.curLineStart + this.curLine.length > this.to && (this.curLine = this.curLine.slice(0, this.to - this.curLineStart)), this.iter.next())
      }
      nextLine() {
        this.curLineStart = this.curLineStart + this.curLine.length + 1, this.curLineStart > this.to ? this.curLine = "" : this.getLine(0)
      }
      next() {
        for (let FF = this.matchPos - this.curLineStart;;) {
          this.re.lastIndex = FF;
          let jF = this.matchPos <= this.to && this.re.exec(this.curLine);
          if (jF) {
            let pF = this.curLineStart + jF.index,
              HF = pF + jF[0].length;
            if (this.matchPos = lF(this.text, HF + (pF == HF ? 1 : 0)), pF == this.curLineStart + this.curLine.length && this.nextLine(), (pF < HF || pF > this.value.to) && (!this.test || this.test(pF, HF, jF))) return this.value = {
              from: pF,
              to: HF,
              match: jF
            }, this;
            FF = this.matchPos - this.curLineStart
          } else {
            if (!(this.curLineStart + this.curLine.length < this.to)) return this.done = !0, this;
            this.nextLine(), FF = 0
          }
        }
      }
    }
    const qF = new WeakMap;
    class gF {
      constructor(FF, jF) {
        this.from = FF, this.text = jF
      }
      get to() {
        return this.from + this.text.length
      }
      static get(FF, jF, pF) {
        let HF = qF.get(FF);
        if (!HF || HF.from >= pF || HF.to <= jF) {
          let HF = new gF(jF, FF.sliceString(jF, pF));
          return qF.set(FF, HF), HF
        }
        if (HF.from == jF && HF.to == pF) return HF;
        let {
          text: oF,
          from: vF
        } = HF;
        return vF > jF && (oF = FF.sliceString(jF, vF) + oF, vF = jF), HF.to < pF && (oF += FF.sliceString(HF.to, pF)), qF.set(FF, new gF(vF, oF)), new gF(jF, oF.slice(jF - vF, pF - vF))
      }
    }
    class iF {
      constructor(FF, jF, pF, HF, oF) {
        this.text = FF, this.to = oF, this.done = !1, this.value = KF, this.matchPos = lF(FF, HF), this.re = new RegExp(jF, zF + ((null === pF || void 0 === pF ? void 0 : pF.ignoreCase) ? "i" : "")), this.test = null === pF || void 0 === pF ? void 0 : pF.test, this.flat = gF.get(FF, HF, this.chunkEnd(HF + 5e3))
      }
      chunkEnd(FF) {
        return FF >= this.to ? this.to : this.text.lineAt(FF).to
      }
      next() {
        for (;;) {
          let FF = this.re.lastIndex = this.matchPos - this.flat.from,
            jF = this.re.exec(this.flat.text);
          if (jF && !jF[0] && jF.index == FF && (this.re.lastIndex = FF + 1, jF = this.re.exec(this.flat.text)), jF) {
            let FF = this.flat.from + jF.index,
              pF = FF + jF[0].length;
            if ((this.flat.to >= this.to || jF.index + jF[0].length <= this.flat.text.length - 10) && (!this.test || this.test(FF, pF, jF))) return this.value = {
              from: FF,
              to: pF,
              match: jF
            }, this.matchPos = lF(this.text, pF + (FF == pF ? 1 : 0)), this
          }
          if (this.flat.to == this.to) return this.done = !0, this;
          this.flat = gF.get(this.text, this.flat.from, this.chunkEnd(this.flat.from + 2 * this.flat.text.length))
        }
      }
    }

    function lF(FF, jF) {
      if (jF >= FF.length) return jF;
      let pF, HF = FF.lineAt(jF);
      for (; jF < HF.to && (pF = HF.text.charCodeAt(jF - HF.from)) >= 56320 && pF < 57344;) jF++;
      return jF
    }
    "undefined" != typeof Symbol && (CF.prototype[Symbol.iterator] = iF.prototype[Symbol.iterator] = function() {
      return this
    });
    const sF = {
        highlightWordAroundCursor: !1,
        minSelectionLength: 1,
        maxMatches: 100,
        wholeWords: !1
      },
      ZF = oF.r.define({
        combine: FF => (0, oF.S)(FF, sF, {
          highlightWordAroundCursor: (FF, jF) => FF || jF,
          minSelectionLength: Math.min,
          maxMatches: Math.min
        })
      });

    function yF(FF) {
      let jF = [bF, hF];
      return FF && jF.push(ZF.of(FF)), jF
    }
    const JF = HF.e.mark({
        class: "cm-selectionMatch"
      }),
      RF = HF.e.mark({
        class: "cm-selectionMatch cm-selectionMatch-main"
      });

    function DF(FF, jF, pF, HF) {
      return (0 == pF || FF(jF.sliceDoc(pF - 1, pF)) != oF.i.Word) && (HF == jF.doc.length || FF(jF.sliceDoc(HF, HF + 1)) != oF.i.Word)
    }
    const hF = HF.q.fromClass(class {
        constructor(FF) {
          this.hj = this.getDeco(FF)
        }
        update(FF) {
          (FF.selectionSet || FF.docChanged || FF.viewportChanged) && (this.hj = this.getDeco(FF.view))
        }
        getDeco(FF) {
          let jF = FF.state.facet(ZF),
            {
              state: pF
            } = FF,
            vF = pF.selection;
          if (vF.TZ.length > 1) return HF.e.none;
          let WF, KF = vF.main,
            zF = null;
          if (KF.empty) {
            if (!jF.highlightWordAroundCursor) return HF.e.none;
            let FF = pF.wordAt(KF.head);
            if (!FF) return HF.e.none;
            zF = pF.charCategorizer(KF.head), WF = pF.sliceDoc(FF.from, FF.to)
          } else {
            let FF = KF.to - KF.from;
            if (FF < jF.minSelectionLength || FF > 200) return HF.e.none;
            if (jF.wholeWords) {
              if (WF = pF.sliceDoc(KF.from, KF.to), zF = pF.charCategorizer(KF.head), !DF(zF, pF, KF.from, KF.to) || ! function(FF, jF, pF, HF) {
                  return FF(jF.sliceDoc(pF, pF + 1)) == oF.i.Word && FF(jF.sliceDoc(HF - 1, HF)) == oF.i.Word
                }(zF, pF, KF.from, KF.to)) return HF.e.none
            } else if (WF = pF.sliceDoc(KF.from, KF.to), !WF) return HF.e.none
          }
          let CF = [];
          for (let oF of FF.GjF) {
            let FF = new tF(pF.doc, WF, oF.from, oF.to);
            for (; !FF.next().done;) {
              let {
                from: oF,
                to: vF
              } = FF.value;
              if ((!zF || DF(zF, pF, oF, vF)) && (KF.empty && oF <= KF.from && vF >= KF.to ? CF.push(RF.range(oF, vF)) : (oF >= KF.to || vF <= KF.from) && CF.push(JF.range(oF, vF)), CF.length > jF.maxMatches)) return HF.e.none
            }
          }
          return HF.e.set(CF)
        }
      }, {
        hj: FF => FF.hj
      }),
      bF = HF.j.baseTheme({
        ".cm-selectionMatch": {
          backgroundColor: "#99ff7780"
        },
        ".cm-searchMatch .cm-selectionMatch": {
          backgroundColor: "transparent"
        }
      });
    const OF = oF.r.define({
      combine: FF => (0, oF.S)(FF, {
        top: !1,
        caseSensitive: !1,
        literal: !1,
        regexp: !1,
        wholeWord: !1,
        createPanel: FF => new Fj(FF),
        scrollToMatch: FF => HF.j.scrollIntoView(FF)
      })
    });
    class YF {
      constructor(FF) {
        this.search = FF.search, this.caseSensitive = !!FF.caseSensitive, this.literal = !!FF.literal, this.regexp = !!FF.regexp, this.replace = FF.replace || "", this.valid = !!this.search && (!this.regexp || function(FF) {
          try {
            return new RegExp(FF, zF), !0
          } catch (jF) {
            return !1
          }
        }(this.search)), this.unquoted = this.unquote(this.search), this.wholeWord = !!FF.wholeWord, this.test = FF.test
      }
      unquote(FF) {
        return this.literal ? FF : FF.replace(/\\([nrt\\])/g, ((FF, jF) => "n" == jF ? "\n" : "r" == jF ? "\r" : "t" == jF ? "\t" : "\\"))
      }
      eq(FF) {
        return this.search == FF.search && this.replace == FF.replace && this.caseSensitive == FF.caseSensitive && this.regexp == FF.regexp && this.wholeWord == FF.wholeWord && this.test == FF.test
      }
      create() {
        return this.regexp ? new LF(this) : new mF(this)
      }
      getCursor(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          pF = arguments.length > 2 ? arguments[2] : void 0,
          HF = FF.doc ? FF : oF.p.create({
            doc: FF
          });
        return null == pF && (pF = HF.doc.length), this.regexp ? IF(this, HF, jF, pF) : QF(this, HF, jF, pF)
      }
    }
    class XF {
      constructor(FF) {
        this.spec = FF
      }
    }

    function QF(FF, jF, pF, HF) {
      let vF;
      var WF, KF;
      return FF.wholeWord && (WF = jF.doc, KF = jF.charCategorizer(jF.selection.main.head), vF = (FF, jF, pF, HF) => ((HF > FF || HF + pF.length < jF) && (HF = Math.max(0, FF - 2), pF = WF.sliceString(HF, Math.min(WF.length, jF + 2))), (KF(MF(pF, FF - HF)) != oF.i.Word || KF(TF(pF, FF - HF)) != oF.i.Word) && (KF(TF(pF, jF - HF)) != oF.i.Word || KF(MF(pF, jF - HF)) != oF.i.Word))), FF.test && (vF = function(FF, jF, pF) {
        return (HF, oF, vF, WF) => {
          if (pF && !pF(HF, oF, vF, WF)) return !1;
          let tF = HF >= WF && oF <= WF + vF.length ? vF.slice(HF - WF, oF - WF) : jF.doc.sliceString(HF, oF);
          return FF(tF, jF, HF, oF)
        }
      }(FF.test, jF, vF)), new tF(jF.doc, FF.unquoted, pF, HF, FF.caseSensitive ? void 0 : FF => FF.toLowerCase(), vF)
    }
    class mF extends XF {
      constructor(FF) {
        super(FF)
      }
      nextMatch(FF, jF, pF) {
        let HF = QF(this.spec, FF, pF, FF.doc.length).nextOverlapping();
        if (HF.done) {
          let pF = Math.min(FF.doc.length, jF + this.spec.unquoted.length);
          HF = QF(this.spec, FF, 0, pF).nextOverlapping()
        }
        return HF.done || HF.value.from == jF && HF.value.to == pF ? null : HF.value
      }
      prevMatchInRange(FF, jF, pF) {
        for (let HF = pF;;) {
          let pF = Math.max(jF, HF - 1e4 - this.spec.unquoted.length),
            oF = QF(this.spec, FF, pF, HF),
            vF = null;
          for (; !oF.nextOverlapping().done;) vF = oF.value;
          if (vF) return vF;
          if (pF == jF) return null;
          HF -= 1e4
        }
      }
      prevMatch(FF, jF, pF) {
        let HF = this.prevMatchInRange(FF, 0, jF);
        return HF || (HF = this.prevMatchInRange(FF, Math.max(0, pF - this.spec.unquoted.length), FF.doc.length)), !HF || HF.from == jF && HF.to == pF ? null : HF
      }
      getReplacement(FF) {
        return this.spec.unquote(this.spec.replace)
      }
      matchAll(FF, jF) {
        let pF = QF(this.spec, FF, 0, FF.doc.length),
          HF = [];
        for (; !pF.next().done;) {
          if (HF.length >= jF) return null;
          HF.push(pF.value)
        }
        return HF
      }
      highlight(FF, jF, pF, HF) {
        let oF = QF(this.spec, FF, Math.max(0, jF - this.spec.unquoted.length), Math.min(pF + this.spec.unquoted.length, FF.doc.length));
        for (; !oF.next().done;) HF(oF.value.from, oF.value.to)
      }
    }

    function IF(FF, jF, pF, HF) {
      let vF;
      var WF;
      return FF.wholeWord && (WF = jF.charCategorizer(jF.selection.main.head), vF = (FF, jF, pF) => !pF[0].length || (WF(MF(pF.input, pF.index)) != oF.i.Word || WF(TF(pF.input, pF.index)) != oF.i.Word) && (WF(TF(pF.input, pF.index + pF[0].length)) != oF.i.Word || WF(MF(pF.input, pF.index + pF[0].length)) != oF.i.Word)), FF.test && (vF = function(FF, jF, pF) {
        return (HF, oF, vF) => (!pF || pF(HF, oF, vF)) && FF(vF[0], jF, HF, oF)
      }(FF.test, jF, vF)), new CF(jF.doc, FF.search, {
        ignoreCase: !FF.caseSensitive,
        test: vF
      }, pF, HF)
    }

    function MF(FF, jF) {
      return FF.slice((0, oF.W)(FF, jF, !1), jF)
    }

    function TF(FF, jF) {
      return FF.slice(jF, (0, oF.W)(FF, jF))
    }
    class LF extends XF {
      nextMatch(FF, jF, pF) {
        let HF = IF(this.spec, FF, pF, FF.doc.length).next();
        return HF.done && (HF = IF(this.spec, FF, 0, jF).next()), HF.done ? null : HF.value
      }
      prevMatchInRange(FF, jF, pF) {
        for (let HF = 1;; HF++) {
          let oF = Math.max(jF, pF - 1e4 * HF),
            vF = IF(this.spec, FF, oF, pF),
            WF = null;
          for (; !vF.next().done;) WF = vF.value;
          if (WF && (oF == jF || WF.from > oF + 10)) return WF;
          if (oF == jF) return null
        }
      }
      prevMatch(FF, jF, pF) {
        return this.prevMatchInRange(FF, 0, jF) || this.prevMatchInRange(FF, pF, FF.doc.length)
      }
      getReplacement(FF) {
        return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g, ((jF, pF) => {
          if ("&" == pF) return FF.match[0];
          if ("$" == pF) return "$";
          for (let HF = pF.length; HF > 0; HF--) {
            let jF = +pF.slice(0, HF);
            if (jF > 0 && jF < FF.match.length) return FF.match[jF] + pF.slice(HF)
          }
          return jF
        }))
      }
      matchAll(FF, jF) {
        let pF = IF(this.spec, FF, 0, FF.doc.length),
          HF = [];
        for (; !pF.next().done;) {
          if (HF.length >= jF) return null;
          HF.push(pF.value)
        }
        return HF
      }
      highlight(FF, jF, pF, HF) {
        let oF = IF(this.spec, FF, Math.max(0, jF - 250), Math.min(pF + 250, FF.doc.length));
        for (; !oF.next().done;) HF(oF.value.from, oF.value.to)
      }
    }
    const xF = oF.D.define(),
      fF = oF.D.define(),
      aF = oF.H.define({
        create: FF => new VF(cF(FF).create(), null),
        update(FF, jF) {
          for (let pF of jF.effects) pF.is(xF) ? FF = new VF(pF.value.create(), FF.panel) : pF.is(fF) && (FF = new VF(FF.query, pF.value ? wF : null));
          return FF
        },
        provide: FF => HF.nb.from(FF, (FF => FF.panel))
      });
    class VF {
      constructor(FF, jF) {
        this.query = FF, this.panel = jF
      }
    }
    const EF = HF.e.mark({
        class: "cm-searchMatch"
      }),
      dF = HF.e.mark({
        class: "cm-searchMatch cm-searchMatch-selected"
      }),
      nF = HF.q.fromClass(class {
        constructor(FF) {
          this.view = FF, this.hj = this.highlight(FF.state.field(aF))
        }
        update(FF) {
          let jF = FF.state.field(aF);
          (jF != FF.startState.field(aF) || FF.docChanged || FF.selectionSet || FF.viewportChanged) && (this.hj = this.highlight(jF))
        }
        highlight(FF) {
          let {
            query: jF,
            panel: pF
          } = FF;
          if (!pF || !jF.spec.valid) return HF.e.none;
          let {
            view: vF
          } = this, WF = new oF.w;
          for (let HF = 0, oF = vF.GjF, tF = oF.length; HF < tF; HF++) {
            let {
              from: FF,
              to: pF
            } = oF[HF];
            for (; HF < tF - 1 && pF > oF[HF + 1].from - 500;) pF = oF[++HF].to;
            jF.highlight(vF.state, FF, pF, ((FF, jF) => {
              let pF = vF.state.selection.TZ.some((pF => pF.from == FF && pF.to == jF));
              WF.add(FF, jF, pF ? dF : EF)
            }))
          }
          return WF.finish()
        }
      }, {
        hj: FF => FF.hj
      });

    function BF(FF) {
      return jF => {
        let pF = jF.state.field(aF, !1);
        return pF && pF.query.spec.valid ? FF(jF, pF) : kF(jF)
      }
    }
    const AF = BF(((FF, jF) => {
        let {
          query: pF
        } = jF, {
          to: HF
        } = FF.state.selection.main, vF = pF.nextMatch(FF.state, HF, HF);
        if (!vF) return !1;
        let WF = oF.l.single(vF.from, vF.to),
          tF = FF.state.facet(OF);
        return FF.dispatch({
          selection: WF,
          effects: [oj(FF, vF), tF.scrollToMatch(WF.main, FF)],
          userEvent: "select.search"
        }), rF(FF), !0
      })),
      UF = BF(((FF, jF) => {
        let {
          query: pF
        } = jF, {
          state: HF
        } = FF, {
          from: vF
        } = HF.selection.main, WF = pF.prevMatch(HF, vF, vF);
        if (!WF) return !1;
        let tF = oF.l.single(WF.from, WF.to),
          KF = FF.state.facet(OF);
        return FF.dispatch({
          selection: tF,
          effects: [oj(FF, WF), KF.scrollToMatch(tF.main, FF)],
          userEvent: "select.search"
        }), rF(FF), !0
      })),
      eF = BF(((FF, jF) => {
        let {
          query: pF
        } = jF, HF = pF.matchAll(FF.state, 1e3);
        return !(!HF || !HF.length) && (FF.dispatch({
          selection: oF.l.create(HF.map((FF => oF.l.range(FF.from, FF.to)))),
          userEvent: "select.search.matches"
        }), !0)
      })),
      GF = BF(((FF, jF) => {
        let {
          query: pF
        } = jF, {
          state: vF
        } = FF, {
          from: WF,
          to: tF
        } = vF.selection.main;
        if (vF.readOnly) return !1;
        let KF = pF.nextMatch(vF, WF, WF);
        if (!KF) return !1;
        let zF, CF, qF = KF,
          gF = [],
          iF = [];
        qF.from == WF && qF.to == tF && (CF = vF.toText(pF.getReplacement(qF)), gF.push({
          from: qF.from,
          to: qF.to,
          insert: CF
        }), qF = pF.nextMatch(vF, qF.from, qF.to), iF.push(HF.j.announce.of(vF.phrase("replaced match on line $", vF.doc.lineAt(WF).number) + ".")));
        let lF = FF.state.changes(gF);
        return qF && (zF = oF.l.single(qF.from, qF.to).map(lF), iF.push(oj(FF, qF)), iF.push(vF.facet(OF).scrollToMatch(zF.main, FF))), FF.dispatch({
          changes: lF,
          selection: zF,
          effects: iF,
          userEvent: "input.replace"
        }), !0
      })),
      SF = BF(((FF, jF) => {
        let {
          query: pF
        } = jF;
        if (FF.state.readOnly) return !1;
        let oF = pF.matchAll(FF.state, 1e9).map((FF => {
          let {
            from: jF,
            to: HF
          } = FF;
          return {
            from: jF,
            to: HF,
            insert: pF.getReplacement(FF)
          }
        }));
        if (!oF.length) return !1;
        let vF = FF.state.phrase("replaced $ matches", oF.length) + ".";
        return FF.dispatch({
          changes: oF,
          effects: HF.j.announce.of(vF),
          userEvent: "input.replace.all"
        }), !0
      }));

    function wF(FF) {
      return FF.state.facet(OF).createPanel(FF)
    }

    function cF(FF, jF) {
      var pF, HF, oF, vF, WF;
      let tF = FF.selection.main,
        KF = tF.empty || tF.to > tF.from + 100 ? "" : FF.sliceDoc(tF.from, tF.to);
      if (jF && !KF) return jF;
      let zF = FF.facet(OF);
      return new YF({
        search: (null !== (pF = null === jF || void 0 === jF ? void 0 : jF.literal) && void 0 !== pF ? pF : zF.literal) ? KF : KF.replace(/\n/g, "\\n"),
        caseSensitive: null !== (HF = null === jF || void 0 === jF ? void 0 : jF.caseSensitive) && void 0 !== HF ? HF : zF.caseSensitive,
        literal: null !== (oF = null === jF || void 0 === jF ? void 0 : jF.literal) && void 0 !== oF ? oF : zF.literal,
        regexp: null !== (vF = null === jF || void 0 === jF ? void 0 : jF.regexp) && void 0 !== vF ? vF : zF.regexp,
        wholeWord: null !== (WF = null === jF || void 0 === jF ? void 0 : jF.wholeWord) && void 0 !== WF ? WF : zF.wholeWord
      })
    }

    function uF(FF) {
      let jF = (0, HF.C)(FF, wF);
      return jF && jF.dom.querySelector("[main-field]")
    }

    function rF(FF) {
      let jF = uF(FF);
      jF && jF == FF.root.activeElement && jF.select()
    }
    const kF = FF => {
        let jF = FF.state.field(aF, !1);
        if (jF && jF.panel) {
          let pF = uF(FF);
          if (pF && pF != FF.root.activeElement) {
            let HF = cF(FF.state, jF.query.spec);
            HF.valid && FF.dispatch({
              effects: xF.of(HF)
            }), pF.focus(), pF.select()
          }
        } else FF.dispatch({
          effects: [fF.of(!0), jF ? xF.of(cF(FF.state, jF.query.spec)) : oF.D.appendConfig.of(Wj)]
        });
        return !0
      },
      PF = FF => {
        let jF = FF.state.field(aF, !1);
        if (!jF || !jF.panel) return !1;
        let pF = (0, HF.C)(FF, wF);
        return pF && pF.dom.contains(FF.root.activeElement) && FF.focus(), FF.dispatch({
          effects: fF.of(!1)
        }), !0
      },
      NF = [{
        key: "Mod-f",
        run: kF,
        scope: "editor search-panel"
      }, {
        key: "F3",
        run: AF,
        shift: UF,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Mod-g",
        run: AF,
        shift: UF,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Escape",
        run: PF,
        scope: "editor search-panel"
      }, {
        key: "Mod-Shift-l",
        run: FF => {
          let {
            state: jF,
            dispatch: pF
          } = FF, HF = jF.selection;
          if (HF.TZ.length > 1 || HF.main.empty) return !1;
          let {
            from: vF,
            to: WF
          } = HF.main, KF = [], zF = 0;
          for (let CF = new tF(jF.doc, jF.sliceDoc(vF, WF)); !CF.next().done;) {
            if (KF.length > 1e3) return !1;
            CF.value.from == vF && (zF = KF.length), KF.push(oF.l.range(CF.value.from, CF.value.to))
          }
          return pF(jF.update({
            selection: oF.l.create(KF, zF),
            userEvent: "select.search.matches"
          })), !0
        }
      }, {
        key: "Mod-Alt-g",
        run: FF => {
          let {
            state: jF
          } = FF, pF = String(jF.doc.lineAt(FF.state.selection.main.head).number), {
            close: vF,
            result: WF
          } = (0, HF.jb)(FF, {
            label: jF.phrase("Go to line"),
            input: {
              type: "text",
              name: "line",
              value: pF
            },
            focus: !0,
            submitLabel: jF.phrase("go")
          });
          return WF.then((pF => {
            let WF = pF && /^([+-])?(\d+)?(:\d+)?(%)?$/.exec(pF.elements.line.value);
            if (!WF) return void FF.dispatch({
              effects: vF
            });
            let tF = jF.doc.lineAt(jF.selection.main.head),
              [, KF, zF, CF, qF] = WF,
              gF = CF ? +CF.slice(1) : 0,
              iF = zF ? +zF : tF.number;
            if (zF && qF) {
              let FF = iF / 100;
              KF && (FF = FF * ("-" == KF ? -1 : 1) + tF.number / jF.doc.lines), iF = Math.round(jF.doc.lines * FF)
            } else zF && KF && (iF = iF * ("-" == KF ? -1 : 1) + tF.number);
            let lF = jF.doc.line(Math.max(1, Math.min(jF.doc.lines, iF))),
              sF = oF.l.cursor(lF.from + Math.max(0, Math.min(gF, lF.length)));
            FF.dispatch({
              effects: [vF, HF.j.scrollIntoView(sF.from, {
                y: "center"
              })],
              selection: sF
            })
          })), !0
        }
      }, {
        key: "Mod-d",
        run: FF => {
          let {
            state: jF,
            dispatch: pF
          } = FF, {
            TZ: vF
          } = jF.selection;
          if (vF.some((FF => FF.from === FF.to))) return (FF => {
            let {
              state: jF,
              dispatch: pF
            } = FF, {
              selection: HF
            } = jF, vF = oF.l.create(HF.TZ.map((FF => jF.wordAt(FF.head) || oF.l.cursor(FF.head))), HF.mainIndex);
            return !vF.eq(HF) && (pF(jF.update({
              selection: vF
            })), !0)
          })({
            state: jF,
            dispatch: pF
          });
          let WF = jF.sliceDoc(vF[0].from, vF[0].to);
          if (jF.selection.TZ.some((FF => jF.sliceDoc(FF.from, FF.to) != WF))) return !1;
          let KF = function(FF, jF) {
            let {
              main: pF,
              TZ: HF
            } = FF.selection, oF = FF.wordAt(pF.head), vF = oF && oF.from == pF.from && oF.to == pF.to;
            for (let WF = !1, KF = new tF(FF.doc, jF, HF[HF.length - 1].to);;) {
              if (KF.next(), !KF.done) {
                if (WF && HF.some((FF => FF.from == KF.value.from))) continue;
                if (vF) {
                  let jF = FF.wordAt(KF.value.from);
                  if (!jF || jF.from != KF.value.from || jF.to != KF.value.to) continue
                }
                return KF.value
              }
              if (WF) return null;
              KF = new tF(FF.doc, jF, 0, Math.max(0, HF[HF.length - 1].from - 1)), WF = !0
            }
          }(jF, WF);
          return !!KF && (pF(jF.update({
            selection: jF.selection.addRange(oF.l.range(KF.from, KF.to), !1),
            effects: HF.j.scrollIntoView(KF.to)
          })), !0)
        },
        preventDefault: !0
      }];
    class Fj {
      constructor(FF) {
        this.view = FF;
        let jF = this.query = FF.state.field(aF).query.spec;

        function pF(FF, jF, pF) {
          return (0, vF.d)("button", {
            class: "cm-button",
            name: FF,
            onclick: jF,
            type: "button"
          }, pF)
        }
        this.commit = this.commit.bind(this), this.searchField = (0, vF.d)("input", {
          value: jF.search,
          placeholder: jj(FF, "Find"),
          "aria-label": jj(FF, "Find"),
          class: "cm-textfield",
          name: "search",
          form: "",
          "main-field": "true",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.replaceField = (0, vF.d)("input", {
          value: jF.replace,
          placeholder: jj(FF, "Replace"),
          "aria-label": jj(FF, "Replace"),
          class: "cm-textfield",
          name: "replace",
          form: "",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.caseField = (0, vF.d)("input", {
          type: "checkbox",
          name: "case",
          form: "",
          checked: jF.caseSensitive,
          onchange: this.commit
        }), this.reField = (0, vF.d)("input", {
          type: "checkbox",
          name: "re",
          form: "",
          checked: jF.regexp,
          onchange: this.commit
        }), this.wordField = (0, vF.d)("input", {
          type: "checkbox",
          name: "word",
          form: "",
          checked: jF.wholeWord,
          onchange: this.commit
        }), this.dom = (0, vF.d)("div", {
          onkeydown: FF => this.keydown(FF),
          class: "cm-search"
        }, [this.searchField, pF("next", (() => AF(FF)), [jj(FF, "next")]), pF("prev", (() => UF(FF)), [jj(FF, "previous")]), pF("select", (() => eF(FF)), [jj(FF, "all")]), (0, vF.d)("label", null, [this.caseField, jj(FF, "match case")]), (0, vF.d)("label", null, [this.reField, jj(FF, "regexp")]), (0, vF.d)("label", null, [this.wordField, jj(FF, "by word")]), ...FF.state.readOnly ? [] : [(0, vF.d)("br"), this.replaceField, pF("replace", (() => GF(FF)), [jj(FF, "replace")]), pF("replaceAll", (() => SF(FF)), [jj(FF, "replace all")])], (0, vF.d)("button", {
          name: "close",
          onclick: () => PF(FF),
          "aria-label": jj(FF, "close"),
          type: "button"
        }, ["\xd7"])])
      }
      commit() {
        let FF = new YF({
          search: this.searchField.value,
          caseSensitive: this.caseField.checked,
          regexp: this.reField.checked,
          wholeWord: this.wordField.checked,
          replace: this.replaceField.value
        });
        FF.eq(this.query) || (this.query = FF, this.view.dispatch({
          effects: xF.of(FF)
        }))
      }
      keydown(FF) {
        (0, HF.hb)(this.view, FF, "search-panel") ? FF.preventDefault(): 13 == FF.keyCode && FF.target == this.searchField ? (FF.preventDefault(), (FF.shiftKey ? UF : AF)(this.view)) : 13 == FF.keyCode && FF.target == this.replaceField && (FF.preventDefault(), GF(this.view))
      }
      update(FF) {
        for (let jF of FF.transactions)
          for (let FF of jF.effects) FF.is(xF) && !FF.value.eq(this.query) && this.setQuery(FF.value)
      }
      setQuery(FF) {
        this.query = FF, this.searchField.value = FF.search, this.replaceField.value = FF.replace, this.caseField.checked = FF.caseSensitive, this.reField.checked = FF.regexp, this.wordField.checked = FF.wholeWord
      }
      mount() {
        this.searchField.select()
      }
      get pos() {
        return 80
      }
      get top() {
        return this.view.state.facet(OF).top
      }
    }

    function jj(FF, jF) {
      return FF.state.phrase(jF)
    }
    const pj = 30,
      Hj = /[\s\.,:;?!]/;

    function oj(FF, jF) {
      let {
        from: pF,
        to: oF
      } = jF, vF = FF.state.doc.lineAt(pF), WF = FF.state.doc.lineAt(oF).to, tF = Math.max(vF.from, pF - pj), KF = Math.min(WF, oF + pj), zF = FF.state.sliceDoc(tF, KF);
      if (tF != vF.from)
        for (let HF = 0; HF < pj; HF++)
          if (!Hj.test(zF[HF + 1]) && Hj.test(zF[HF])) {
            zF = zF.slice(HF);
            break
          } if (KF != WF)
        for (let HF = zF.length - 1; HF > zF.length - pj; HF--)
          if (!Hj.test(zF[HF - 1]) && Hj.test(zF[HF])) {
            zF = zF.slice(0, HF);
            break
          } return HF.j.announce.of(`${FF.state.phrase("current match")}. ${zF} ${FF.state.phrase("on line")} ${vF.number}.`)
    }
    const vj = HF.j.baseTheme({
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
      Wj = [aF, oF.v.low(nF), vj]
  },
  54715: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => LF,
      i: () => zj,
      j: () => mo,
      n: () => KW,
      q: () => rj,
      t: () => MF,
      v: () => Lv,
      y: () => No,
      z: () => Kv,
      C: () => Nv,
      E: () => rv,
      G: () => iW,
      M: () => Dv,
      K: () => xW,
      N: () => Zv,
      R: () => uv,
      V: () => Vo,
      X: () => IW,
      $: () => Sj,
      ab: () => Yv,
      db: () => Iv,
      hb: () => Bo,
      jb: () => oW,
      nb: () => HW,
      pb: () => Uv
    });
    for (var HF = pF(54709), oF = pF(54723), vF = {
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
      }, WF = {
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
      }, tF = "undefined" != typeof navigator && /Mac/.test(navigator.platform), KF = "undefined" != typeof navigator && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent), zF = 0; zF < 10; zF++) vF[48 + zF] = vF[96 + zF] = String(zF);
    for (zF = 1; zF <= 24; zF++) vF[zF + 111] = "F" + zF;
    for (zF = 65; zF <= 90; zF++) vF[zF] = String.fromCharCode(zF + 32), WF[zF] = String.fromCharCode(zF);
    for (var CF in vF) WF.hasOwnProperty(CF) || (WF[CF] = vF[CF]);
    var qF = pF(54726);
    let gF = "undefined" != typeof navigator ? navigator : {
        userAgent: "",
        vendor: "",
        platform: ""
      },
      iF = "undefined" != typeof document ? document : {
        documentElement: {
          style: {}
        }
      };
    const lF = /Edge\/(\d+)/.exec(gF.userAgent),
      sF = /MSIE \d/.test(gF.userAgent),
      ZF = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(gF.userAgent),
      yF = !!(sF || ZF || lF),
      JF = !yF && /gecko\/(\d+)/i.test(gF.userAgent),
      RF = !yF && /Chrome\/(\d+)/.exec(gF.userAgent),
      DF = "webkitFontSmoothing" in iF.documentElement.style,
      hF = !yF && /Apple Computer/.test(gF.vendor),
      bF = hF && (/Mobile\/\w+/.test(gF.userAgent) || gF.maxTouchPoints > 2);
    var OF = {
      mac: bF || /Mac/.test(gF.platform),
      windows: /Win/.test(gF.platform),
      linux: /Linux|X11/.test(gF.platform),
      ie: yF,
      ie_version: sF ? iF.documentMode || 6 : ZF ? +ZF[1] : lF ? +lF[1] : 0,
      gecko: JF,
      gecko_version: JF ? +(/Firefox\/(\d+)/.exec(gF.userAgent) || [0, 0])[1] : 0,
      chrome: !!RF,
      chrome_version: RF ? +RF[1] : 0,
      ios: bF,
      android: /Android\b/.test(gF.userAgent),
      webkit: DF,
      webkit_version: DF ? +(/\bAppleWebKit\/(\d+)/.exec(gF.userAgent) || [0, 0])[1] : 0,
      safari: hF,
      safari_version: hF ? +(/\bVersion\/(\d+(\.\d+)?)/.exec(gF.userAgent) || [0, 0])[1] : 0,
      tabSize: null != iF.documentElement.style.tabSize ? "tab-size" : "-moz-tab-size"
    };

    function YF(FF, jF) {
      for (let pF in FF) "class" == pF && jF.class ? jF.class += " " + FF.class : "style" == pF && jF.style ? jF.style += ";" + FF.style : jF[pF] = FF[pF];
      return jF
    }
    const XF = Object.create(null);

    function QF(FF, jF, pF) {
      if (FF == jF) return !0;
      FF || (FF = XF), jF || (jF = XF);
      let HF = Object.keys(FF),
        oF = Object.keys(jF);
      if (HF.length - (pF && HF.indexOf(pF) > -1 ? 1 : 0) != oF.length - (pF && oF.indexOf(pF) > -1 ? 1 : 0)) return !1;
      for (let vF of HF)
        if (vF != pF && (-1 == oF.indexOf(vF) || FF[vF] !== jF[vF])) return !1;
      return !0
    }

    function mF(FF, jF, pF) {
      let HF = !1;
      if (jF)
        for (let oF in jF) pF && oF in pF || (HF = !0, "style" == oF ? FF.style.cssText = "" : FF.removeAttribute(oF));
      if (pF)
        for (let oF in pF) jF && jF[oF] == pF[oF] || (HF = !0, "style" == oF ? FF.style.cssText = pF[oF] : FF.setAttribute(oF, pF[oF]));
      return HF
    }

    function IF(FF) {
      let jF = Object.create(null);
      for (let pF = 0; pF < FF.attributes.length; pF++) {
        let HF = FF.attributes[pF];
        jF[HF.name] = HF.value
      }
      return jF
    }
    class MF {
      eq(FF) {
        return !1
      }
      updateDOM(FF, jF, pF) {
        return !1
      }
      compare(FF) {
        return this == FF || this.constructor == FF.constructor && this.eq(FF)
      }
      get estimatedHeight() {
        return -1
      }
      get lineBreaks() {
        return 0
      }
      ignoreEvent(FF) {
        return !0
      }
      coordsAt(FF, jF, pF) {
        return null
      }
      get isHidden() {
        return !1
      }
      get editable() {
        return !1
      }
      destroy(FF) {}
    }
    var TF = function(FF) {
      return FF[FF.Text = 0] = "Text", FF[FF.WidgetBefore = 1] = "WidgetBefore", FF[FF.WidgetAfter = 2] = "WidgetAfter", FF[FF.WidgetRange = 3] = "WidgetRange", FF
    }(TF || (TF = {}));
    class LF extends HF.A {
      constructor(FF, jF, pF, HF) {
        super(), this.startSide = FF, this.endSide = jF, this.widget = pF, this.spec = HF
      }
      get heightRelevant() {
        return !1
      }
      static mark(FF) {
        return new xF(FF)
      }
      static widget(FF) {
        let jF = Math.max(-1e4, Math.min(1e4, FF.side || 0)),
          pF = !!FF.block;
        return jF += pF && !FF.inlineOrder ? jF > 0 ? 3e8 : -4e8 : jF > 0 ? 1e8 : -1e8, new aF(FF, jF, jF, pF, FF.widget || null, !1)
      }
      static replace(FF) {
        let jF, pF, HF = !!FF.block;
        if (FF.isBlockGap) jF = -5e8, pF = 4e8;
        else {
          let {
            start: oF,
            end: vF
          } = VF(FF, HF);
          jF = (oF ? HF ? -3e8 : -1 : 5e8) - 1, pF = 1 + (vF ? HF ? 2e8 : 1 : -6e8)
        }
        return new aF(FF, jF, pF, HF, FF.widget || null, !0)
      }
      static line(FF) {
        return new fF(FF)
      }
      static set(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return HF.y.of(FF, jF)
      }
      hasHeight() {
        return !!this.widget && this.widget.estimatedHeight > -1
      }
    }
    LF.none = HF.y.empty;
    class xF extends LF {
      constructor(FF) {
        let {
          start: jF,
          end: pF
        } = VF(FF);
        super(jF ? -1 : 5e8, pF ? 1 : -6e8, null, FF), this.tagName = FF.tagName || "span", this.attrs = FF.class && FF.attributes ? YF(FF.attributes, {
          class: FF.class
        }) : FF.class ? {
          class: FF.class
        } : FF.attributes || XF
      }
      eq(FF) {
        return this == FF || FF instanceof xF && this.tagName == FF.tagName && QF(this.attrs, FF.attrs)
      }
      range(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF;
        if (FF >= jF) throw new RangeError("Mark decorations may not be empty");
        return super.range(FF, jF)
      }
    }
    xF.prototype.point = !1;
    class fF extends LF {
      constructor(FF) {
        super(-2e8, -2e8, null, FF)
      }
      eq(FF) {
        return FF instanceof fF && this.spec.class == FF.spec.class && QF(this.spec.attributes, FF.spec.attributes)
      }
      range(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF;
        if (jF != FF) throw new RangeError("Line decoration ranges must be zero-length");
        return super.range(FF, jF)
      }
    }
    fF.prototype.mapMode = HF.s.TrackBefore, fF.prototype.point = !0;
    class aF extends LF {
      constructor(FF, jF, pF, oF, vF, WF) {
        super(jF, pF, vF, FF), this.block = oF, this.isReplace = WF, this.mapMode = oF ? jF <= 0 ? HF.s.TrackBefore : HF.s.TrackAfter : HF.s.TrackDel
      }
      get type() {
        return this.startSide != this.endSide ? TF.WidgetRange : this.startSide <= 0 ? TF.WidgetBefore : TF.WidgetAfter
      }
      get heightRelevant() {
        return this.block || !!this.widget && (this.widget.estimatedHeight >= 5 || this.widget.lineBreaks > 0)
      }
      eq(FF) {
        return FF instanceof aF && (jF = this.widget, pF = FF.widget, jF == pF || !!(jF && pF && jF.compare(pF))) && this.block == FF.block && this.startSide == FF.startSide && this.endSide == FF.endSide;
        var jF, pF
      }
      range(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF;
        if (this.isReplace && (FF > jF || FF == jF && this.startSide > 0 && this.endSide <= 0)) throw new RangeError("Invalid range for replacement decoration");
        if (!this.isReplace && jF != FF) throw new RangeError("Widget decorations can only have zero-length ranges");
        return super.range(FF, jF)
      }
    }

    function VF(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        {
          inclusiveStart: pF,
          inclusiveEnd: HF
        } = FF;
      return null == pF && (pF = FF.inclusive), null == HF && (HF = FF.inclusive), {
        start: null !== pF && void 0 !== pF ? pF : jF,
        end: null !== HF && void 0 !== HF ? HF : jF
      }
    }

    function EF(FF, jF, pF) {
      let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        oF = pF.length - 1;
      oF >= 0 && pF[oF] + HF >= FF ? pF[oF] = Math.max(pF[oF], jF) : pF.push(FF, jF)
    }
    aF.prototype.point = !0;
    class dF extends HF.A {
      constructor(FF, jF) {
        super(), this.tagName = FF, this.attributes = jF
      }
      eq(FF) {
        return FF == this || FF instanceof dF && this.tagName == FF.tagName && QF(this.attributes, FF.attributes)
      }
      static create(FF) {
        return new dF(FF.tagName, FF.attributes || XF)
      }
      static set(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return HF.y.of(FF, jF)
      }
    }

    function nF(FF) {
      let jF;
      return jF = 11 == FF.nodeType ? FF.getSelection ? FF : FF.ownerDocument : FF, jF.getSelection()
    }

    function BF(FF, jF) {
      return !!jF && (FF == jF || FF.contains(1 != jF.nodeType ? jF.parentNode : jF))
    }

    function AF(FF, jF) {
      if (!jF.anchorNode) return !1;
      try {
        return BF(FF, jF.anchorNode)
      } catch (pF) {
        return !1
      }
    }

    function UF(FF) {
      return 3 == FF.nodeType ? Hj(FF, 0, FF.nodeValue.length).getClientRects() : 1 == FF.nodeType ? FF.getClientRects() : []
    }

    function eF(FF, jF, pF, HF) {
      return !!pF && (wF(FF, jF, pF, HF, -1) || wF(FF, jF, pF, HF, 1))
    }

    function GF(FF) {
      for (var jF = 0;; jF++)
        if (!(FF = FF.previousSibling)) return jF
    }

    function SF(FF) {
      return 1 == FF.nodeType && /^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(FF.nodeName)
    }

    function wF(FF, jF, pF, HF, oF) {
      for (;;) {
        if (FF == pF && jF == HF) return !0;
        if (jF == (oF < 0 ? 0 : cF(FF))) {
          if ("DIV" == FF.nodeName) return !1;
          let pF = FF.parentNode;
          if (!pF || 1 != pF.nodeType) return !1;
          jF = GF(FF) + (oF < 0 ? 0 : 1), FF = pF
        } else {
          if (1 != FF.nodeType) return !1;
          if (1 == (FF = FF.childNodes[jF + (oF < 0 ? -1 : 0)]).nodeType && "false" == FF.contentEditable) return !1;
          jF = oF < 0 ? cF(FF) : 0
        }
      }
    }

    function cF(FF) {
      return 3 == FF.nodeType ? FF.nodeValue.length : FF.childNodes.length
    }

    function uF(FF, jF) {
      let pF = jF ? FF.left : FF.right;
      return {
        left: pF,
        right: pF,
        top: FF.top,
        bottom: FF.bottom
      }
    }

    function rF(FF) {
      let jF = FF.visualViewport;
      return jF ? {
        left: 0,
        right: jF.width,
        top: 0,
        bottom: jF.height
      } : {
        left: 0,
        right: FF.innerWidth,
        top: 0,
        bottom: FF.innerHeight
      }
    }

    function kF(FF, jF) {
      let pF = jF.width / FF.offsetWidth,
        HF = jF.height / FF.offsetHeight;
      return (pF > .995 && pF < 1.005 || !isFinite(pF) || Math.abs(jF.width - FF.offsetWidth) < 1) && (pF = 1), (HF > .995 && HF < 1.005 || !isFinite(HF) || Math.abs(jF.height - FF.offsetHeight) < 1) && (HF = 1), {
        scaleX: pF,
        scaleY: HF
      }
    }

    function PF(FF) {
      let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
        pF = FF.ownerDocument,
        HF = null,
        oF = null;
      for (let vF = FF.parentNode; vF && (vF != pF.body && (jF && !HF || !oF));)
        if (1 == vF.nodeType) !oF && vF.scrollHeight > vF.clientHeight && (oF = vF), jF && !HF && vF.scrollWidth > vF.clientWidth && (HF = vF), vF = vF.assignedSlot || vF.parentNode;
        else {
          if (11 != vF.nodeType) break;
          vF = vF.host
        } return {
        x: HF,
        y: oF
      }
    }
    dF.prototype.startSide = dF.prototype.endSide = -1;
    class NF {
      constructor() {
        this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0
      }
      eq(FF) {
        return this.anchorNode == FF.anchorNode && this.anchorOffset == FF.anchorOffset && this.focusNode == FF.focusNode && this.focusOffset == FF.focusOffset
      }
      setRange(FF) {
        let {
          anchorNode: jF,
          focusNode: pF
        } = FF;
        this.set(jF, Math.min(FF.anchorOffset, jF ? cF(jF) : 0), pF, Math.min(FF.focusOffset, pF ? cF(pF) : 0))
      }
      set(FF, jF, pF, HF) {
        this.anchorNode = FF, this.anchorOffset = jF, this.focusNode = pF, this.focusOffset = HF
      }
    }
    let Fj, jj = null;

    function pj(FF) {
      if (FF.setActive) return FF.setActive();
      if (jj) return FF.focus(jj);
      let jF = [];
      for (let pF = FF; pF && (jF.push(pF, pF.scrollTop, pF.scrollLeft), pF != pF.ownerDocument); pF = pF.parentNode);
      if (FF.focus(null == jj ? {
          get preventScroll() {
            return jj = {
              preventScroll: !0
            }, !0
          }
        } : void 0), !jj) {
        jj = !1;
        for (let FF = 0; FF < jF.length;) {
          let pF = jF[FF++],
            HF = jF[FF++],
            oF = jF[FF++];
          pF.scrollTop != HF && (pF.scrollTop = HF), pF.scrollLeft != oF && (pF.scrollLeft = oF)
        }
      }
    }

    function Hj(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : jF,
        HF = Fj || (Fj = document.createRange());
      return HF.setEnd(FF, pF), HF.setStart(FF, jF), HF
    }

    function oj(FF, jF, pF, HF) {
      let oF = {
        key: jF,
        code: jF,
        keyCode: pF,
        which: pF,
        cancelable: !0
      };
      HF && ({
        altKey: oF.altKey,
        ctrlKey: oF.ctrlKey,
        shiftKey: oF.shiftKey,
        metaKey: oF.metaKey
      } = HF);
      let vF = new KeyboardEvent("keydown", oF);
      vF.synthetic = !0, FF.dispatchEvent(vF);
      let WF = new KeyboardEvent("keyup", oF);
      return WF.synthetic = !0, FF.dispatchEvent(WF), vF.defaultPrevented || WF.defaultPrevented
    }

    function vj(FF) {
      return FF instanceof Window ? FF.pageYOffset > Math.max(0, FF.document.documentElement.scrollHeight - FF.innerHeight - 4) : FF.scrollTop > Math.max(1, FF.scrollHeight - FF.clientHeight - 4)
    }

    function Wj(FF, jF) {
      for (let pF = FF, HF = jF;;) {
        if (3 == pF.nodeType && HF > 0) return {
          node: pF,
          offset: HF
        };
        if (1 == pF.nodeType && HF > 0) {
          if ("false" == pF.contentEditable) return null;
          pF = pF.childNodes[HF - 1], HF = cF(pF)
        } else {
          if (!pF.parentNode || SF(pF)) return null;
          HF = GF(pF), pF = pF.parentNode
        }
      }
    }

    function tj(FF, jF) {
      for (let pF = FF, HF = jF;;) {
        if (3 == pF.nodeType && HF < pF.nodeValue.length) return {
          node: pF,
          offset: HF
        };
        if (1 == pF.nodeType && HF < pF.childNodes.length) {
          if ("false" == pF.contentEditable) return null;
          pF = pF.childNodes[HF], HF = 0
        } else {
          if (!pF.parentNode || SF(pF)) return null;
          HF = GF(pF) + 1, pF = pF.parentNode
        }
      }
    }
    OF.safari && OF.safari_version >= 26 && (jj = !1);
    class Kj {
      constructor(FF, jF) {
        let pF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.node = FF, this.offset = jF, this.precise = pF
      }
      static before(FF, jF) {
        return new Kj(FF.parentNode, GF(FF), jF)
      }
      static after(FF, jF) {
        return new Kj(FF.parentNode, GF(FF) + 1, jF)
      }
    }
    var zj = function(FF) {
      return FF[FF.LTR = 0] = "LTR", FF[FF.RTL = 1] = "RTL", FF
    }(zj || (zj = {}));
    const Cj = zj.LTR,
      qj = zj.RTL;

    function gj(FF) {
      let jF = [];
      for (let pF = 0; pF < FF.length; pF++) jF.push(1 << +FF[pF]);
      return jF
    }
    const ij = gj("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"),
      lj = gj("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333"),
      sj = Object.create(null),
      Zj = [];
    for (let fW of ["()", "[]", "{}"]) {
      let FF = fW.charCodeAt(0),
        jF = fW.charCodeAt(1);
      sj[FF] = jF, sj[jF] = -FF
    }

    function yj(FF) {
      return FF <= 247 ? ij[FF] : 1424 <= FF && FF <= 1524 ? 2 : 1536 <= FF && FF <= 1785 ? lj[FF - 1536] : 1774 <= FF && FF <= 2220 ? 4 : 8192 <= FF && FF <= 8204 ? 256 : 64336 <= FF && FF <= 65023 ? 4 : 1
    }
    const Jj = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/;
    class Rj {
      get dir() {
        return this.level % 2 ? qj : Cj
      }
      constructor(FF, jF, pF) {
        this.from = FF, this.to = jF, this.level = pF
      }
      side(FF, jF) {
        return this.dir == jF == FF ? this.to : this.from
      }
      forward(FF, jF) {
        return FF == (this.dir == jF)
      }
      static find(FF, jF, pF, HF) {
        let oF = -1;
        for (let vF = 0; vF < FF.length; vF++) {
          let WF = FF[vF];
          if (WF.from <= jF && WF.to >= jF) {
            if (WF.level == pF) return vF;
            (oF < 0 || (0 != HF ? HF < 0 ? WF.from < jF : WF.to > jF : FF[oF].level > WF.level)) && (oF = vF)
          }
        }
        if (oF < 0) throw new RangeError("Index out of range");
        return oF
      }
    }

    function Dj(FF, jF) {
      if (FF.length != jF.length) return !1;
      for (let pF = 0; pF < FF.length; pF++) {
        let HF = FF[pF],
          oF = jF[pF];
        if (HF.from != oF.from || HF.to != oF.to || HF.direction != oF.direction || !Dj(HF.inner, oF.inner)) return !1
      }
      return !0
    }
    const hj = [];

    function bj(FF, jF, pF, HF, oF, vF, WF) {
      let tF = HF % 2 ? 2 : 1;
      if (HF % 2 == oF % 2)
        for (let KF = jF, zF = 0; KF < pF;) {
          let jF = !0,
            CF = !1;
          if (zF == vF.length || KF < vF[zF].from) {
            let FF = hj[KF];
            FF != tF && (jF = !1, CF = 16 == FF)
          }
          let qF = jF || 1 != tF ? null : [],
            gF = jF ? HF : HF + 1,
            iF = KF;
          FF: for (;;)
            if (zF < vF.length && iF == vF[zF].from) {
              if (CF) break FF;
              let lF = vF[zF];
              if (!jF)
                for (let FF = lF.to, jF = zF + 1;;) {
                  if (FF == pF) break FF;
                  if (!(jF < vF.length && vF[jF].from == FF)) {
                    if (hj[FF] == tF) break FF;
                    break
                  }
                  FF = vF[jF++].to
                }
              if (zF++, qF) qF.push(lF);
              else {
                lF.from > KF && WF.push(new Rj(KF, lF.from, gF)), Oj(FF, lF.direction == Cj != !(gF % 2) ? HF + 1 : HF, oF, lF.inner, lF.from, lF.to, WF), KF = lF.to
              }
              iF = lF.to
            } else {
              if (iF == pF || (jF ? hj[iF] != tF : hj[iF] == tF)) break;
              iF++
            } qF ? bj(FF, KF, iF, HF + 1, oF, qF, WF) : KF < iF && WF.push(new Rj(KF, iF, gF)), KF = iF
        } else
          for (let KF = pF, zF = vF.length; KF > jF;) {
            let pF = !0,
              CF = !1;
            if (!zF || KF > vF[zF - 1].to) {
              let FF = hj[KF - 1];
              FF != tF && (pF = !1, CF = 16 == FF)
            }
            let qF = pF || 1 != tF ? null : [],
              gF = pF ? HF : HF + 1,
              iF = KF;
            FF: for (;;)
              if (zF && iF == vF[zF - 1].to) {
                if (CF) break FF;
                let lF = vF[--zF];
                if (!pF)
                  for (let FF = lF.from, pF = zF;;) {
                    if (FF == jF) break FF;
                    if (!pF || vF[pF - 1].to != FF) {
                      if (hj[FF - 1] == tF) break FF;
                      break
                    }
                    FF = vF[--pF].from
                  }
                if (qF) qF.push(lF);
                else {
                  lF.to < KF && WF.push(new Rj(lF.to, KF, gF)), Oj(FF, lF.direction == Cj != !(gF % 2) ? HF + 1 : HF, oF, lF.inner, lF.from, lF.to, WF), KF = lF.from
                }
                iF = lF.from
              } else {
                if (iF == jF || (pF ? hj[iF - 1] != tF : hj[iF - 1] == tF)) break;
                iF--
              } qF ? bj(FF, iF, KF, HF + 1, oF, qF, WF) : iF < KF && WF.push(new Rj(iF, KF, gF)), KF = iF
          }
    }

    function Oj(FF, jF, pF, HF, oF, vF, WF) {
      let tF = jF % 2 ? 2 : 1;
      ! function(FF, jF, pF, HF, oF) {
        for (let vF = 0; vF <= HF.length; vF++) {
          let WF = vF ? HF[vF - 1].to : jF,
            tF = vF < HF.length ? HF[vF].from : pF,
            KF = vF ? 256 : oF;
          for (let jF = WF, pF = KF, HF = KF; jF < tF; jF++) {
            let oF = yj(FF.charCodeAt(jF));
            512 == oF ? oF = pF : 8 == oF && 4 == HF && (oF = 16), hj[jF] = 4 == oF ? 2 : oF, 7 & oF && (HF = oF), pF = oF
          }
          for (let FF = WF, jF = KF, HF = KF; FF < tF; FF++) {
            let oF = hj[FF];
            if (128 == oF) FF < tF - 1 && jF == hj[FF + 1] && 24 & jF ? oF = hj[FF] = jF : hj[FF] = 256;
            else if (64 == oF) {
              let oF = FF + 1;
              for (; oF < tF && 64 == hj[oF];) oF++;
              let vF = FF && 8 == jF || oF < pF && 8 == hj[oF] ? 1 == HF ? 1 : 8 : 256;
              for (let jF = FF; jF < oF; jF++) hj[jF] = vF;
              FF = oF - 1
            } else 8 == oF && 1 == HF && (hj[FF] = 1);
            jF = oF, 7 & oF && (HF = oF)
          }
        }
      }(FF, oF, vF, HF, tF),
      function(FF, jF, pF, HF, oF) {
        let vF = 1 == oF ? 2 : 1;
        for (let WF = 0, tF = 0, KF = 0; WF <= HF.length; WF++) {
          let zF = WF ? HF[WF - 1].to : jF,
            CF = WF < HF.length ? HF[WF].from : pF;
          for (let jF, pF, HF, WF = zF; WF < CF; WF++)
            if (pF = sj[jF = FF.charCodeAt(WF)])
              if (pF < 0) {
                for (let FF = tF - 3; FF >= 0; FF -= 3)
                  if (Zj[FF + 1] == -pF) {
                    let jF = Zj[FF + 2],
                      pF = 2 & jF ? oF : 4 & jF ? 1 & jF ? vF : oF : 0;
                    pF && (hj[WF] = hj[Zj[FF]] = pF), tF = FF;
                    break
                  }
              } else {
                if (189 == Zj.length) break;
                Zj[tF++] = WF, Zj[tF++] = jF, Zj[tF++] = KF
              }
          else if (2 == (HF = hj[WF]) || 1 == HF) {
            let FF = HF == oF;
            KF = FF ? 0 : 1;
            for (let jF = tF - 3; jF >= 0; jF -= 3) {
              let pF = Zj[jF + 2];
              if (2 & pF) break;
              if (FF) Zj[jF + 2] |= 2;
              else {
                if (4 & pF) break;
                Zj[jF + 2] |= 4
              }
            }
          }
        }
      }(FF, oF, vF, HF, tF),
      function(FF, jF, pF, HF) {
        for (let oF = 0, vF = HF; oF <= pF.length; oF++) {
          let WF = oF ? pF[oF - 1].to : FF,
            tF = oF < pF.length ? pF[oF].from : jF;
          for (let KF = WF; KF < tF;) {
            let WF = hj[KF];
            if (256 == WF) {
              let WF = KF + 1;
              for (;;)
                if (WF == tF) {
                  if (oF == pF.length) break;
                  WF = pF[oF++].to, tF = oF < pF.length ? pF[oF].from : jF
                } else {
                  if (256 != hj[WF]) break;
                  WF++
                } let zF = 1 == vF,
                CF = zF == (1 == (WF < jF ? hj[WF] : HF)) ? zF ? 1 : 2 : HF;
              for (let jF = WF, HF = oF, vF = HF ? pF[HF - 1].to : FF; jF > KF;) jF == vF && (jF = pF[--HF].from, vF = HF ? pF[HF - 1].to : FF), hj[--jF] = CF;
              KF = WF
            } else vF = WF, KF++
          }
        }
      }(oF, vF, HF, tF), bj(FF, oF, vF, jF, pF, HF, WF)
    }

    function Yj(FF, jF, pF) {
      if (!FF) return [new Rj(0, 0, jF == qj ? 1 : 0)];
      if (jF == Cj && !pF.length && !Jj.test(FF)) return Xj(FF.length);
      if (pF.length)
        for (; FF.length > hj.length;) hj[hj.length] = 256;
      let HF = [],
        oF = jF == Cj ? 0 : 1;
      return Oj(FF, oF, oF, pF, 0, FF.length, HF), HF
    }

    function Xj(FF) {
      return [new Rj(0, FF, 0)]
    }
    let Qj = "";

    function mj(FF, jF, pF, oF, vF) {
      var WF;
      let tF = oF.head - FF.from,
        KF = Rj.find(jF, tF, null !== (WF = oF.bidiLevel) && void 0 !== WF ? WF : -1, oF.assoc),
        zF = jF[KF],
        CF = zF.side(vF, pF);
      if (tF == CF) {
        let FF = KF += vF ? 1 : -1;
        if (FF < 0 || FF >= jF.length) return null;
        zF = jF[KF = FF], tF = zF.side(!vF, pF), CF = zF.side(vF, pF)
      }
      let qF = (0, HF.W)(FF.text, tF, zF.forward(vF, pF));
      (qF < zF.from || qF > zF.to) && (qF = CF), Qj = FF.text.slice(Math.min(tF, qF), Math.max(tF, qF));
      let gF = KF == (vF ? jF.length - 1 : 0) ? null : jF[KF + (vF ? 1 : -1)];
      return gF && qF == CF && gF.level + (vF ? 0 : 1) < zF.level ? HF.l.cursor(gF.side(!vF, pF) + FF.from, gF.forward(vF, pF) ? 1 : -1, gF.level) : HF.l.cursor(qF + FF.from, zF.forward(vF, pF) ? -1 : 1, zF.level)
    }

    function Ij(FF, jF, pF) {
      for (let HF = jF; HF < pF; HF++) {
        let jF = yj(FF.charCodeAt(HF));
        if (1 == jF) return Cj;
        if (2 == jF || 4 == jF) return qj
      }
      return Cj
    }
    const Mj = HF.r.define(),
      Tj = HF.r.define(),
      Lj = HF.r.define(),
      xj = HF.r.define(),
      fj = HF.r.define(),
      aj = HF.r.define(),
      Vj = HF.r.define(),
      Ej = HF.r.define(),
      dj = HF.r.define(),
      nj = HF.r.define({
        combine: FF => FF.some((FF => FF))
      }),
      Bj = HF.r.define({
        combine: FF => FF.some((FF => FF))
      }),
      Aj = HF.r.define();
    class Uj {
      constructor(FF, jF, pF, HF, oF) {
        let vF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.range = FF, this.y = jF, this.x = pF, this.yMargin = HF, this.xMargin = oF, this.isSnapshot = vF
      }
      map(FF) {
        return FF.empty ? this : new Uj(this.range.map(FF), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
      clip(FF) {
        return this.range.to <= FF.doc.length ? this : new Uj(HF.l.cursor(FF.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
    }
    const ej = HF.D.define({
        map: (FF, jF) => FF.map(jF)
      }),
      Gj = HF.D.define();

    function Sj(FF, jF, pF) {
      let HF = FF.facet(xj);
      HF.length ? HF[0](jF) : window.onerror && window.onerror(String(jF), pF, void 0, void 0, jF) || (pF ? console.error(pF + ":", jF) : console.error(jF))
    }
    const wj = HF.r.define({
      combine: FF => !FF.length || FF[0]
    });
    let cj = 0;
    const uj = HF.r.define({
      combine: FF => FF.filter(((jF, pF) => {
        for (let HF = 0; HF < pF; HF++)
          if (FF[HF].plugin == jF.plugin) return !1;
        return !0
      }))
    });
    class rj {
      constructor(FF, jF, pF, HF, oF) {
        this.id = FF, this.create = jF, this.domEventHandlers = pF, this.domEventObservers = HF, this.baseExtensions = oF(this), this.extension = this.baseExtensions.concat(uj.of({
          plugin: this,
          arg: void 0
        }))
      }
      of(FF) {
        return this.baseExtensions.concat(uj.of({
          plugin: this,
          arg: FF
        }))
      }
      static define(FF, jF) {
        const {
          eventHandlers: pF,
          eventObservers: HF,
          provide: oF,
          hj: vF
        } = jF || {};
        return new rj(cj++, FF, pF, HF, (FF => {
          let jF = [];
          return vF && jF.push(Fp.of((jF => {
            let pF = jF.plugin(FF);
            return pF ? vF(pF) : LF.none
          }))), oF && jF.push(oF(FF)), jF
        }))
      }
      static fromClass(FF, jF) {
        return rj.define(((jF, pF) => new FF(jF, pF)), jF)
      }
    }
    class kj {
      constructor(FF) {
        this.spec = FF, this.mustUpdate = null, this.value = null
      }
      get plugin() {
        return this.spec && this.spec.plugin
      }
      update(FF) {
        if (this.value) {
          if (this.mustUpdate) {
            let FF = this.mustUpdate;
            if (this.mustUpdate = null, this.value.update) try {
              this.value.update(FF)
            } catch (jF) {
              if (Sj(FF.state, jF, "CodeMirror plugin crashed"), this.value.destroy) try {
                this.value.destroy()
              } catch (pF) {}
              this.deactivate()
            }
          }
        } else if (this.spec) try {
          this.value = this.spec.plugin.create(FF, this.spec.arg)
        } catch (jF) {
          Sj(FF.state, jF, "CodeMirror plugin crashed"), this.deactivate()
        }
        return this
      }
      destroy(FF) {
        var jF;
        if (null === (jF = this.value) || void 0 === jF ? void 0 : jF.destroy) try {
          this.value.destroy()
        } catch (pF) {
          Sj(FF.state, pF, "CodeMirror plugin crashed")
        }
      }
      deactivate() {
        this.spec = this.value = null
      }
    }
    const Pj = HF.r.define(),
      Nj = HF.r.define(),
      Fp = HF.r.define(),
      jp = HF.r.define(),
      pp = HF.r.define(),
      Hp = HF.r.define(),
      op = HF.r.define();

    function vp(FF, jF) {
      let pF = FF.state.facet(op);
      if (!pF.length) return pF;
      let oF = pF.map((jF => jF instanceof Function ? jF(FF) : jF)),
        vF = [];
      return HF.y.spans(oF, jF.from, jF.to, {
        point() {},
        span(FF, pF, HF, oF) {
          let WF = FF - jF.from,
            tF = pF - jF.from,
            KF = vF;
          for (let vF = HF.length - 1; vF >= 0; vF--, oF--) {
            let FF, pF = HF[vF].spec.bidiIsolate;
            if (null == pF && (pF = Ij(jF.text, WF, tF)), oF > 0 && KF.length && (FF = KF[KF.length - 1]).to == WF && FF.direction == pF) FF.to = tF, KF = FF.inner;
            else {
              let FF = {
                from: WF,
                to: tF,
                direction: pF,
                inner: []
              };
              KF.push(FF), KF = FF.inner
            }
          }
        }
      }), vF
    }
    const Wp = HF.r.define();

    function tp(FF) {
      let jF = 0,
        pF = 0,
        HF = 0,
        oF = 0;
      for (let vF of FF.state.facet(Wp)) {
        let WF = vF(FF);
        WF && (null != WF.left && (jF = Math.max(jF, WF.left)), null != WF.right && (pF = Math.max(pF, WF.right)), null != WF.top && (HF = Math.max(HF, WF.top)), null != WF.bottom && (oF = Math.max(oF, WF.bottom)))
      }
      return {
        left: jF,
        right: pF,
        top: HF,
        bottom: oF
      }
    }
    const Kp = HF.r.define();
    class zp {
      constructor(FF, jF, pF, HF) {
        this.fromA = FF, this.toA = jF, this.fromB = pF, this.toB = HF
      }
      join(FF) {
        return new zp(Math.min(this.fromA, FF.fromA), Math.max(this.toA, FF.toA), Math.min(this.fromB, FF.fromB), Math.max(this.toB, FF.toB))
      }
      addToSet(FF) {
        let jF = FF.length,
          pF = this;
        for (; jF > 0; jF--) {
          let HF = FF[jF - 1];
          if (!(HF.fromA > pF.toA)) {
            if (HF.toA < pF.fromA) break;
            pF = pF.join(HF), FF.splice(jF - 1, 1)
          }
        }
        return FF.splice(jF, 0, pF), FF
      }
      static extendWithRanges(FF, jF) {
        if (0 == jF.length) return FF;
        let pF = [];
        for (let HF = 0, oF = 0, vF = 0;;) {
          let WF = HF < FF.length ? FF[HF].fromB : 1e9,
            tF = oF < jF.length ? jF[oF] : 1e9,
            KF = Math.min(WF, tF);
          if (1e9 == KF) break;
          let zF = KF + vF,
            CF = KF,
            qF = zF;
          for (;;)
            if (oF < jF.length && jF[oF] <= CF) {
              let pF = jF[oF + 1];
              oF += 2, CF = Math.max(CF, pF);
              for (let jF = HF; jF < FF.length && FF[jF].fromB <= CF; jF++) vF = FF[jF].toA - FF[jF].toB;
              qF = Math.max(qF, pF + vF)
            } else {
              if (!(HF < FF.length && FF[HF].fromB <= CF)) break;
              {
                let jF = FF[HF++];
                CF = Math.max(CF, jF.toB), qF = Math.max(qF, jF.toA), vF = jF.toA - jF.toB
              }
            } pF.push(new zp(zF, qF, KF, CF))
        }
        return pF
      }
    }
    class Cp {
      constructor(FF, jF, pF) {
        this.view = FF, this.state = jF, this.transactions = pF, this.flags = 0, this.startState = FF.state, this.changes = HF.ChangeSet.empty(this.startState.doc.length);
        for (let HF of pF) this.changes = this.changes.compose(HF.changes);
        let oF = [];
        this.changes.iterChangedRanges(((FF, jF, pF, HF) => oF.push(new zp(FF, jF, pF, HF)))), this.changedRanges = oF
      }
      static create(FF, jF, pF) {
        return new Cp(FF, jF, pF)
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
        return this.transactions.some((FF => FF.selection))
      }
      get empty() {
        return 0 == this.flags && 0 == this.transactions.length
      }
    }
    const qp = [];
    class gp {
      constructor(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.dom = FF, this.length = jF, this.flags = pF, this.parent = null, FF.cmTile = this
      }
      get breakAfter() {
        return 1 & this.flags
      }
      get children() {
        return qp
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
      sync(FF) {
        if (this.flags |= 2, 4 & this.flags) {
          this.flags &= -5;
          let FF = this.domAttrs;
          FF && function(FF, jF) {
            for (let pF = FF.attributes.length - 1; pF >= 0; pF--) {
              let HF = FF.attributes[pF].name;
              null == jF[HF] && FF.removeAttribute(HF)
            }
            for (let pF in jF) {
              let HF = jF[pF];
              "style" == pF ? FF.style.cssText = HF : FF.getAttribute(pF) != HF && FF.setAttribute(pF, HF)
            }
          }(this.dom, FF)
        }
      }
      toString() {
        return this.constructor.name + (this.children.length ? `(${this.children})` : "") + (this.breakAfter ? "#" : "")
      }
      destroy() {
        this.parent = null
      }
      setDOM(FF) {
        this.dom = FF, FF.cmTile = this
      }
      get posAtStart() {
        return this.parent ? this.parent.posBefore(this) : 0
      }
      get posAtEnd() {
        return this.posAtStart + this.length
      }
      posBefore(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.posAtStart;
        for (let pF of this.children) {
          if (pF == FF) return jF;
          jF += pF.length + pF.breakAfter
        }
        throw new RangeError("Invalid child in posBefore")
      }
      posAfter(FF) {
        return this.posBefore(FF) + FF.length
      }
      covers(FF) {
        return !0
      }
      coordsIn(FF, jF) {
        return null
      }
      domPosFor(FF, jF) {
        let pF = GF(this.dom),
          HF = this.length ? FF > 0 : jF > 0;
        return new Kj(this.parent.dom, pF + (HF ? 1 : 0), 0 == FF || FF == this.length)
      }
      markDirty(FF) {
        this.flags &= -3, FF && (this.flags |= 4), this.parent && 2 & this.parent.flags && this.parent.markDirty(!1)
      }
      get overrideDOMText() {
        return null
      }
      get root() {
        for (let FF = this; FF; FF = FF.parent)
          if (FF instanceof sp) return FF;
        return null
      }
      static get(FF) {
        return FF.cmTile
      }
    }
    class ip extends gp {
      constructor(FF) {
        super(FF, 0), this._children = []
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
      append(FF) {
        this.children.push(FF), FF.parent = this
      }
      sync(FF) {
        if (2 & this.flags) return;
        super.sync(FF);
        let jF, pF = this.dom,
          HF = null,
          oF = (null === FF || void 0 === FF ? void 0 : FF.node) == pF ? FF : null,
          vF = 0;
        for (let WF of this.children) {
          if (WF.sync(FF), vF += WF.length + WF.breakAfter, jF = HF ? HF.nextSibling : pF.firstChild, oF && jF != WF.dom && (oF.written = !0), WF.dom.parentNode == pF)
            for (; jF && jF != WF.dom;) jF = lp(jF);
          else pF.insertBefore(WF.dom, jF);
          HF = WF.dom
        }
        for (jF = HF ? HF.nextSibling : pF.firstChild, oF && jF && (oF.written = !0); jF;) jF = lp(jF);
        this.length = vF
      }
    }

    function lp(FF) {
      let jF = FF.nextSibling;
      return FF.parentNode.removeChild(FF), jF
    }
    class sp extends ip {
      constructor(FF, jF) {
        super(jF), this.view = FF
      }
      owns(FF) {
        for (; FF; FF = FF.parent)
          if (FF == this) return !0;
        return !1
      }
      isBlock() {
        return !0
      }
      nearest(FF) {
        for (;;) {
          if (!FF) return null;
          let jF = gp.get(FF);
          if (jF && this.owns(jF)) return jF;
          FF = FF.parentNode
        }
      }
      blockTiles(FF) {
        for (let jF = [], pF = this, HF = 0, oF = 0;;)
          if (HF == pF.children.length) {
            if (!jF.length) return;
            pF = pF.parent, pF.breakAfter && oF++, HF = jF.pop()
          } else {
            let vF = pF.children[HF++];
            if (vF instanceof Zp) jF.push(HF), pF = vF, HF = 0;
            else {
              let jF = oF + vF.length,
                pF = FF(vF, oF);
              if (void 0 !== pF) return pF;
              oF = jF + vF.breakAfter
            }
          }
      }
      resolveBlock(FF, jF) {
        let pF, HF, oF = -1,
          vF = -1;
        if (this.blockTiles(((WF, tF) => {
            let KF = tF + WF.length;
            if (FF >= tF && FF <= KF) {
              if (WF.isWidget() && jF >= -1 && jF <= 1) {
                if (32 & WF.flags) return !0;
                16 & WF.flags && (pF = void 0)
              }(tF < FF || FF == KF && (jF < -1 ? WF.length : WF.covers(1))) && (!pF || !WF.isWidget() && pF.isWidget()) && (pF = WF, oF = FF - tF), (KF > FF || FF == tF && (jF > 1 ? WF.length : WF.covers(-1))) && (!HF || !WF.isWidget() && HF.isWidget()) && (HF = WF, vF = FF - tF)
            }
          })), !pF && !HF) throw new Error("No tile at position " + FF);
        return pF && jF < 0 || !HF ? {
          tile: pF,
          offset: oF
        } : {
          tile: HF,
          offset: vF
        }
      }
    }
    class Zp extends ip {
      constructor(FF, jF) {
        super(FF), this.wrapper = jF
      }
      isBlock() {
        return !0
      }
      covers(FF) {
        return !!this.children.length && (FF < 0 ? this.children[0].covers(-1) : this.lastChild.covers(1))
      }
      get domAttrs() {
        return this.wrapper.attributes
      }
      static of (FF, jF) {
        let pF = new Zp(jF || document.createElement(FF.tagName), FF);
        return jF || (pF.flags |= 4), pF
      }
    }
    class yp extends ip {
      constructor(FF, jF) {
        super(FF), this.attrs = jF
      }
      isLine() {
        return !0
      }
      static start(FF, jF, pF) {
        let HF = new yp(jF || document.createElement("div"), FF);
        return jF && pF || (HF.flags |= 4), HF
      }
      get domAttrs() {
        return this.attrs
      }
      resolveInline(FF, jF, pF) {
        let HF = null,
          oF = -1,
          vF = null,
          WF = -1;
        ! function FF(tF, KF) {
          for (let zF = 0, CF = 0; zF < tF.children.length && CF <= KF; zF++) {
            let qF = tF.children[zF],
              gF = CF + qF.length;
            gF >= KF && (qF.isComposite() ? FF(qF, KF - CF) : (!vF || vF.isHidden && (jF > 0 || pF && Jp(vF, qF))) && (gF > KF || 32 & qF.flags) ? (vF = qF, WF = KF - CF) : (CF < KF || 16 & qF.flags && !qF.isHidden) && (HF = qF, oF = KF - CF)), CF = gF
          }
        }(this, FF);
        let tF = (jF < 0 ? HF : vF) || HF || vF;
        return tF ? {
          tile: tF,
          offset: tF == HF ? oF : WF
        } : null
      }
      coordsIn(FF, jF) {
        let pF = this.resolveInline(FF, jF, !0);
        return pF ? pF.tile.coordsIn(Math.max(0, pF.offset), jF) : function(FF) {
          let jF = FF.dom.lastChild;
          if (!jF) return FF.dom.getBoundingClientRect();
          let pF = UF(jF);
          return pF[pF.length - 1] || null
        }(this)
      }
      domIn(FF, jF) {
        let pF = this.resolveInline(FF, jF);
        if (pF) {
          let {
            tile: FF,
            offset: HF
          } = pF;
          if (this.dom.contains(FF.dom)) return FF.isText() ? new Kj(FF.dom, Math.min(FF.dom.nodeValue.length, HF)) : FF.domPosFor(HF, 16 & FF.flags ? 1 : 32 & FF.flags ? -1 : jF);
          let oF = pF.tile.parent,
            vF = !1;
          for (let jF of oF.children) {
            if (vF) return new Kj(jF.dom, 0);
            jF == pF.tile && (vF = !0)
          }
        }
        return new Kj(this.dom, 0)
      }
    }

    function Jp(FF, jF) {
      let pF = FF.coordsIn(0, 1),
        HF = jF.coordsIn(0, 1);
      return pF && HF && HF.top < pF.bottom
    }
    class Rp extends ip {
      constructor(FF, jF) {
        super(FF), this.mark = jF
      }
      get domAttrs() {
        return this.mark.attrs
      }
      static of (FF, jF) {
        let pF = new Rp(jF || document.createElement(FF.tagName), FF);
        return jF || (pF.flags |= 4), pF
      }
    }
    class Dp extends gp {
      constructor(FF, jF) {
        super(FF, jF.length), this.text = jF
      }
      sync(FF) {
        2 & this.flags || (super.sync(FF), this.dom.nodeValue != this.text && (FF && FF.node == this.dom && (FF.written = !0), this.dom.nodeValue = this.text))
      }
      isText() {
        return !0
      }
      toString() {
        return JSON.stringify(this.text)
      }
      coordsIn(FF, jF) {
        let pF = this.dom.nodeValue.length;
        FF > pF && (FF = pF);
        let HF = FF,
          oF = FF,
          vF = 0;
        0 == FF && jF < 0 || FF == pF && jF >= 0 ? OF.chrome || OF.gecko || (FF ? (HF--, vF = 1) : oF < pF && (oF++, vF = -1)) : jF < 0 ? HF-- : oF < pF && oF++;
        let WF = Hj(this.dom, HF, oF).getClientRects();
        if (!WF.length) return null;
        let tF = WF[(vF ? vF < 0 : jF >= 0) ? 0 : WF.length - 1];
        return OF.safari && !vF && 0 == tF.width && (tF = Array.prototype.find.call(WF, (FF => FF.width)) || tF), vF ? uF(tF, vF < 0) : tF || null
      }
      static of (FF, jF) {
        let pF = new Dp(jF || document.createTextNode(FF), FF);
        return jF || (pF.flags |= 2), pF
      }
    }
    class hp extends gp {
      constructor(FF, jF, pF, HF) {
        super(FF, jF, HF), this.widget = pF
      }
      isWidget() {
        return !0
      }
      get isHidden() {
        return this.widget.isHidden
      }
      covers(FF) {
        return !(48 & this.flags) && (this.flags & (FF < 0 ? 64 : 128)) > 0
      }
      coordsIn(FF, jF) {
        return this.coordsInWidget(FF, jF, !1)
      }
      coordsInWidget(FF, jF, pF) {
        let HF = this.widget.coordsAt(this.dom, FF, jF);
        if (HF) return HF;
        if (pF) return uF(this.dom.getBoundingClientRect(), this.length ? 0 == FF : jF <= 0);
        {
          let jF = this.dom.getClientRects(),
            pF = null;
          if (!jF.length) return null;
          let HF = !!(16 & this.flags) || !(32 & this.flags) && FF > 0;
          for (let oF = HF ? jF.length - 1 : 0; pF = jF[oF], !(FF > 0 ? 0 == oF : oF == jF.length - 1 || pF.top < pF.bottom); oF += HF ? -1 : 1);
          return uF(pF, !HF)
        }
      }
      get overrideDOMText() {
        if (!this.length) return HF.J.empty;
        let {
          root: FF
        } = this;
        if (!FF) return HF.J.empty;
        let jF = this.posAtStart;
        return FF.view.state.doc.slice(jF, jF + this.length)
      }
      destroy() {
        super.destroy(), this.widget.destroy(this.dom)
      }
      static of (FF, jF, pF, HF, oF) {
        return oF || (oF = FF.toDOM(jF), FF.editable || (oF.contentEditable = "false")), new hp(oF, pF, FF, HF)
      }
    }
    class bp extends gp {
      constructor(FF) {
        let jF = document.createElement("img");
        jF.className = "cm-widgetBuffer", jF.setAttribute("aria-hidden", "true"), super(jF, 0, FF)
      }
      get isHidden() {
        return !0
      }
      get overrideDOMText() {
        return HF.J.empty
      }
      coordsIn(FF) {
        return this.dom.getBoundingClientRect()
      }
    }
    class Op {
      constructor(FF) {
        this.index = 0, this.beforeBreak = !1, this.parents = [], this.tile = FF
      }
      advance(FF, jF, pF) {
        let {
          tile: HF,
          index: oF,
          beforeBreak: vF,
          parents: WF
        } = this;
        for (; FF || jF > 0;)
          if (HF.isComposite())
            if (vF) {
              if (!FF) break;
              pF && pF.break(), FF--, vF = !1
            } else if (oF == HF.children.length) {
          if (!FF && !WF.length) break;
          pF && pF.leave(HF), vF = !!HF.breakAfter, ({
            tile: HF,
            index: oF
          } = WF.pop()), oF++
        } else {
          let tF = HF.children[oF],
            KF = tF.breakAfter;
          !(jF > 0 ? tF.length <= FF : tF.length < FF) || pF && !1 === pF.skip(tF, 0, tF.length) && tF.isComposite ? (WF.push({
            tile: HF,
            index: oF
          }), HF = tF, oF = 0, pF && tF.isComposite() && pF.enter(tF)) : (vF = !!KF, oF++, FF -= tF.length)
        } else if (oF == HF.length) vF = !!HF.breakAfter, ({
          tile: HF,
          index: oF
        } = WF.pop()), oF++;
        else {
          if (!FF) break;
          {
            let jF = Math.min(FF, HF.length - oF);
            pF && pF.skip(HF, oF, oF + jF), FF -= jF, oF += jF
          }
        }
        return this.tile = HF, this.index = oF, this.beforeBreak = vF, this
      }
      get root() {
        return this.parents.length ? this.parents[0].tile : this.tile
      }
    }
    class Yp {
      constructor(FF, jF, pF, HF) {
        this.from = FF, this.to = jF, this.wrapper = pF, this.rank = HF
      }
    }
    class Xp {
      constructor(FF, jF, pF) {
        this.cache = FF, this.root = jF, this.blockWrappers = pF, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.wrappers = [], this.wrapperPos = 0
      }
      addText(FF, jF, pF, HF) {
        var oF;
        this.flushBuffer();
        let vF = this.ensureMarks(jF, pF),
          WF = vF.lastChild;
        if (WF && WF.isText() && !(8 & WF.flags) && WF.length + FF.length < 512) {
          this.cache.reused.set(WF, 2), (vF.children[vF.children.length - 1] = new Dp(WF.dom, WF.text + FF)).parent = vF
        } else vF.append(HF || Dp.of(FF, null === (oF = this.cache.find(Dp)) || void 0 === oF ? void 0 : oF.dom));
        this.pos += FF.length, this.afterWidget = null
      }
      addComposition(FF, jF) {
        let pF = this.curLine;
        pF.dom != jF.line.dom && (pF.setDOM(this.cache.reused.has(jF.line) ? xp(jF.line.dom) : jF.line.dom), this.cache.reused.set(jF.line, 2));
        let HF = pF;
        for (let WF = jF.marks.length - 1; WF >= 0; WF--) {
          let FF = jF.marks[WF],
            pF = HF.lastChild;
          if (pF instanceof Rp && pF.mark.eq(FF.mark)) pF.dom != FF.dom && pF.setDOM(xp(FF.dom)), HF = pF;
          else {
            if (this.cache.reused.get(FF)) {
              let jF = gp.get(FF.dom);
              jF && jF.setDOM(xp(FF.dom))
            }
            let jF = Rp.of(FF.mark, FF.dom);
            HF.append(jF), HF = jF
          }
          this.cache.reused.set(FF, 2)
        }
        let oF = gp.get(FF.text);
        oF && this.cache.reused.set(oF, 2);
        let vF = new Dp(FF.text, FF.text.nodeValue);
        vF.flags |= 8, HF.append(vF)
      }
      addInlineWidget(FF, jF, pF) {
        let HF = this.afterWidget && 48 & FF.flags && (48 & this.afterWidget.flags) == (48 & FF.flags);
        HF || this.flushBuffer();
        let oF = this.ensureMarks(jF, pF);
        HF || 16 & FF.flags || oF.append(this.getBuffer(1)), oF.append(FF), this.pos += FF.length, this.afterWidget = FF
      }
      addMark(FF, jF, pF) {
        this.flushBuffer(), this.ensureMarks(jF, pF).append(FF), this.pos += FF.length, this.afterWidget = null
      }
      addBlockWidget(FF) {
        this.getBlockPos().append(FF), this.pos += FF.length, this.lastBlock = FF, this.endLine()
      }
      continueWidget(FF) {
        (this.afterWidget || this.lastBlock).length += FF, this.pos += FF
      }
      addLineStart(FF, jF) {
        var pF;
        FF || (FF = Lp);
        let HF = yp.start(FF, jF || (null === (pF = this.cache.find(yp)) || void 0 === pF ? void 0 : pF.dom), !!jF);
        this.getBlockPos().append(this.lastBlock = this.curLine = HF)
      }
      addLine(FF) {
        this.getBlockPos().append(FF), this.pos += FF.length, this.lastBlock = FF, this.endLine()
      }
      addBreak() {
        this.lastBlock.flags |= 1, this.endLine(), this.pos++
      }
      addLineStartIfNotCovered(FF) {
        this.blockPosCovered() || this.addLineStart(FF)
      }
      ensureLine(FF) {
        this.curLine || this.addLineStart(FF)
      }
      ensureMarks(FF, jF) {
        var pF;
        let HF = this.curLine;
        for (let oF = FF.length - 1; oF >= 0; oF--) {
          let vF, WF = FF[oF];
          if (jF > 0 && (vF = HF.lastChild) && vF instanceof Rp && vF.mark.eq(WF)) HF = vF, jF--;
          else {
            let FF = Rp.of(WF, null === (pF = this.cache.find(Rp, (FF => FF.mark.eq(WF)))) || void 0 === pF ? void 0 : pF.dom);
            HF.append(FF), HF = FF, jF = 0
          }
        }
        return HF
      }
      endLine() {
        if (this.curLine) {
          this.flushBuffer();
          let FF = this.curLine.lastChild;
          FF && Tp(this.curLine, !1) && ("BR" == FF.dom.nodeName || !FF.isWidget() || OF.ios && Tp(this.curLine, !0)) || this.curLine.append(this.cache.findWidget(ap, 0, 32) || new hp(ap.toDOM(), 0, ap, 32)), this.curLine = this.afterWidget = null
        }
      }
      updateBlockWrappers() {
        this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), this.wrappers.length = 0);
        for (let FF = this.wrappers.length - 1; FF >= 0; FF--) this.wrappers[FF].to < this.pos && this.wrappers.splice(FF, 1);
        for (let FF = this.blockWrappers; FF.value && FF.from <= this.pos; FF.next())
          if (FF.to >= this.pos) {
            let jF = new Yp(FF.from, FF.to, FF.value, FF.rank),
              pF = this.wrappers.length;
            for (; pF > 0 && (this.wrappers[pF - 1].rank - jF.rank || this.wrappers[pF - 1].to - jF.to) < 0;) pF--;
            this.wrappers.splice(pF, 0, jF)
          } this.wrapperPos = this.pos
      }
      getBlockPos() {
        var FF;
        this.updateBlockWrappers();
        let jF = this.root;
        for (let pF of this.wrappers) {
          let HF = jF.lastChild;
          if (pF.from < this.pos && HF instanceof Zp && HF.wrapper.eq(pF.wrapper)) jF = HF;
          else {
            let HF = Zp.of(pF.wrapper, null === (FF = this.cache.find(Zp, (FF => FF.wrapper.eq(pF.wrapper)))) || void 0 === FF ? void 0 : FF.dom);
            jF.append(HF), jF = HF
          }
        }
        return jF
      }
      blockPosCovered() {
        let FF = this.lastBlock;
        return null != FF && !FF.breakAfter && (!FF.isWidget() || (160 & FF.flags) > 0)
      }
      getBuffer(FF) {
        let jF = 2 | (FF < 0 ? 16 : 32),
          pF = this.cache.find(bp, void 0, 1);
        return pF && (pF.flags = jF), pF || new bp(jF)
      }
      flushBuffer() {
        !this.afterWidget || 32 & this.afterWidget.flags || (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null)
      }
    }
    class Qp {
      constructor(FF) {
        this.skipCount = 0, this.text = "", this.textOff = 0, this.cursor = FF.iter()
      }
      skip(FF) {
        this.textOff + FF <= this.text.length ? this.textOff += FF : (this.skipCount += FF - (this.text.length - this.textOff), this.text = "", this.textOff = 0)
      }
      next(FF) {
        if (this.textOff == this.text.length) {
          let {
            value: jF,
            lineBreak: pF,
            done: HF
          } = this.cursor.next(this.skipCount);
          if (this.skipCount = 0, HF) throw new Error("Ran out of text content when drawing inline views");
          this.text = jF;
          let oF = this.textOff = Math.min(FF, jF.length);
          return pF ? null : jF.slice(0, oF)
        }
        let jF = Math.min(this.text.length, this.textOff + FF),
          pF = this.text.slice(this.textOff, jF);
        return this.textOff = jF, pF
      }
    }
    const mp = [hp, yp, Dp, Rp, bp, Zp, sp];
    for (let fW = 0; fW < mp.length; fW++) mp[fW].bucket = fW;
    class Ip {
      constructor(FF) {
        this.view = FF, this.buckets = mp.map((() => [])), this.index = mp.map((() => 0)), this.reused = new Map
      }
      add(FF) {
        let jF = FF.constructor.bucket,
          pF = this.buckets[jF];
        pF.length < 6 ? pF.push(FF) : pF[this.index[jF] = (this.index[jF] + 1) % 6] = FF
      }
      find(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
          HF = FF.bucket,
          oF = this.buckets[HF],
          vF = this.index[HF];
        for (let WF = oF.length - 1; WF >= 0; WF--) {
          let FF = (WF + vF) % oF.length,
            tF = oF[FF];
          if ((!jF || jF(tF)) && !this.reused.has(tF)) return oF.splice(FF, 1), FF < vF && this.index[HF]--, this.reused.set(tF, pF), tF
        }
        return null
      }
      findWidget(FF, jF, pF) {
        let HF = this.buckets[0];
        if (HF.length)
          for (let oF = 0, vF = 0;; oF++) {
            if (oF == HF.length) {
              if (vF) return null;
              vF = 1, oF = 0
            }
            let WF = HF[oF];
            if (!this.reused.has(WF) && (0 == vF ? WF.widget.compare(FF) : WF.widget.constructor == FF.constructor && FF.updateDOM(WF.dom, this.view, WF.widget))) return HF.splice(oF, 1), oF < this.index[0] && this.index[0]--, WF.widget == FF && WF.length == jF && (497 & WF.flags) == pF ? (this.reused.set(WF, 1), WF) : (this.reused.set(WF, 2), new hp(WF.dom, jF, FF, -498 & WF.flags | pF))
          }
      }
      reuse(FF) {
        return this.reused.set(FF, 1), FF
      }
      maybeReuse(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        if (!this.reused.has(FF)) return this.reused.set(FF, jF), FF.dom
      }
      clear() {
        for (let FF = 0; FF < this.buckets.length; FF++) this.buckets[FF].length = this.index[FF] = 0
      }
    }
    class Mp {
      constructor(FF, jF, pF, oF, vF) {
        this.view = FF, this.hj = oF, this.disallowBlockEffectsFor = vF, this.openWidget = !1, this.openMarks = 0, this.cache = new Ip(FF), this.text = new Qp(FF.state.doc), this.builder = new Xp(this.cache, new sp(FF, FF.contentDOM), HF.y.iter(pF)), this.cache.reused.set(jF, 2), this.old = new Op(jF), this.reuseWalker = {
          skip: (FF, jF, pF) => {
            if (this.cache.add(FF), FF.isComposite()) return !1
          },
          enter: FF => this.cache.add(FF),
          leave: () => {},
          break: () => {}
        }
      }
      run(FF, jF) {
        let pF = jF && this.getCompositionContext(jF.text);
        for (let HF = 0, oF = 0, vF = 0;;) {
          let WF = vF < FF.length ? FF[vF++] : null,
            tF = WF ? WF.fromA : this.old.root.length;
          if (tF > HF) {
            let FF = tF - HF;
            this.preserve(FF, !vF, !WF), HF = tF, oF += FF
          }
          if (!WF) break;
          jF && WF.fromA <= jF.range.fromA && WF.toA >= jF.range.toA ? (this.forward(WF.fromA, jF.range.fromA, jF.range.fromA < jF.range.toA ? 1 : -1), this.emit(oF, jF.range.fromB), this.cache.clear(), this.builder.addComposition(jF, pF), this.text.skip(jF.range.toB - jF.range.fromB), this.forward(jF.range.fromA, WF.toA), this.emit(jF.range.toB, WF.toB)) : (this.forward(WF.fromA, WF.toA), this.emit(oF, WF.toB)), oF = WF.toB, HF = WF.toA
        }
        return this.builder.curLine && this.builder.endLine(), this.builder.root
      }
      preserve(FF, jF, pF) {
        let HF = function(FF) {
            let jF = [];
            for (let pF = FF.parents.length; pF > 1; pF--) {
              let HF = pF == FF.parents.length ? FF.tile : FF.parents[pF].tile;
              HF instanceof Rp && jF.push(HF.mark)
            }
            return jF
          }(this.old),
          oF = this.openMarks;
        this.old.advance(FF, pF ? 1 : -1, {
          skip: (FF, jF, pF) => {
            if (FF.isWidget())
              if (this.openWidget) this.builder.continueWidget(pF - jF);
              else {
                let vF = pF > 0 || jF < FF.length ? hp.of(FF.widget, this.view, pF - jF, 496 & FF.flags, this.cache.maybeReuse(FF)) : this.cache.reuse(FF);
                256 & vF.flags ? (vF.flags &= -2, this.builder.addBlockWidget(vF)) : (this.builder.ensureLine(null), this.builder.addInlineWidget(vF, HF, oF), oF = HF.length)
              }
            else if (FF.isText()) this.builder.ensureLine(null), jF || pF != FF.length || this.cache.reused.has(FF) ? (this.cache.add(FF), this.builder.addText(FF.text.slice(jF, pF), HF, oF)) : this.builder.addText(FF.text, HF, oF, this.cache.reuse(FF)), oF = HF.length;
            else if (FF.isLine()) FF.flags &= -2, this.cache.reused.set(FF, 1), this.builder.addLine(FF);
            else if (FF instanceof bp) this.cache.add(FF);
            else {
              if (!(FF instanceof Rp)) return !1;
              this.builder.ensureLine(null), this.builder.addMark(FF, HF, oF), this.cache.reused.set(FF, 1), oF = HF.length
            }
            this.openWidget = !1
          },
          enter: FF => {
            FF.isLine() ? this.builder.addLineStart(FF.attrs, this.cache.maybeReuse(FF)) : (this.cache.add(FF), FF instanceof Rp && HF.unshift(FF.mark)), this.openWidget = !1
          },
          leave: FF => {
            FF.isLine() ? HF.length && (HF.length = oF = 0) : FF instanceof Rp && (HF.shift(), oF = Math.min(oF, HF.length))
          },
          break: () => {
            this.builder.addBreak(), this.openWidget = !1
          }
        }), this.text.skip(FF)
      }
      emit(FF, jF) {
        let pF = null,
          oF = this.builder,
          vF = 0,
          WF = HF.y.spans(this.hj, FF, jF, {
            point: (FF, jF, HF, WF, tF, KF) => {
              if (HF instanceof aF) {
                if (this.disallowBlockEffectsFor[KF]) {
                  if (HF.block) throw new RangeError("Block decorations may not be specified via plugins");
                  if (jF > this.view.state.doc.lineAt(FF).to) throw new RangeError("Decorations that replace line breaks may not be specified via plugins")
                }
                if (vF = WF.length, tF > WF.length) oF.continueWidget(jF - FF);
                else {
                  let vF = HF.widget || (HF.block ? fp.block : fp.inline),
                    KF = function(FF) {
                      let jF = FF.isReplace ? (FF.startSide < 0 ? 64 : 0) | (FF.endSide > 0 ? 128 : 0) : FF.startSide > 0 ? 32 : 16;
                      FF.block && (jF |= 256);
                      return jF
                    }(HF),
                    zF = this.cache.findWidget(vF, jF - FF, KF) || hp.of(vF, this.view, jF - FF, KF);
                  HF.block ? (HF.startSide > 0 && oF.addLineStartIfNotCovered(pF), oF.addBlockWidget(zF)) : (oF.ensureLine(pF), oF.addInlineWidget(zF, WF, tF))
                }
                pF = null
              } else pF = function(FF, jF) {
                let pF = jF.spec.attributes,
                  HF = jF.spec.class;
                if (!pF && !HF) return FF;
                FF || (FF = {
                  class: "cm-line"
                });
                pF && YF(pF, FF);
                HF && (FF.class += " " + HF);
                return FF
              }(pF, HF);
              jF > FF && this.text.skip(jF - FF)
            },
            span: (FF, jF, HF, vF) => {
              for (let WF = FF; WF < jF;) {
                let tF = this.text.next(Math.min(512, jF - WF));
                null == tF ? (oF.addLineStartIfNotCovered(pF), oF.addBreak(), WF++) : (oF.ensureLine(pF), oF.addText(tF, HF, WF == FF ? vF : HF.length), WF += tF.length), pF = null
              }
            }
          });
        oF.addLineStartIfNotCovered(pF), this.openWidget = WF > vF, this.openMarks = WF
      }
      forward(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        jF - FF <= 10 ? this.old.advance(jF - FF, pF, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(jF - FF - 10, -1), this.old.advance(5, pF, this.reuseWalker))
      }
      getCompositionContext(FF) {
        let jF = [],
          pF = null;
        for (let HF = FF.parentNode;; HF = HF.parentNode) {
          let FF = gp.get(HF);
          if (HF == this.view.contentDOM) break;
          FF instanceof Rp ? jF.push(FF) : (null === FF || void 0 === FF ? void 0 : FF.isLine()) ? pF = FF : FF instanceof Zp || ("DIV" != HF.nodeName || pF || HF == this.view.contentDOM ? pF || jF.push(Rp.of(new xF({
            tagName: HF.nodeName.toLowerCase(),
            attributes: IF(HF)
          }), HF)) : pF = new yp(HF, Lp))
        }
        return {
          line: pF,
          marks: jF
        }
      }
    }

    function Tp(FF, jF) {
      let pF = FF => {
        for (let HF of FF.children)
          if ((jF ? HF.isText() : HF.length) || pF(HF)) return !0;
        return !1
      };
      return pF(FF)
    }
    const Lp = {
      class: "cm-line"
    };

    function xp(FF) {
      let jF = gp.get(FF);
      return jF && jF.setDOM(FF.cloneNode()), FF
    }
    class fp extends MF {
      constructor(FF) {
        super(), this.tag = FF
      }
      eq(FF) {
        return FF.tag == this.tag
      }
      toDOM() {
        return document.createElement(this.tag)
      }
      updateDOM(FF) {
        return FF.nodeName.toLowerCase() == this.tag
      }
      get isHidden() {
        return !0
      }
    }
    fp.inline = new fp("span"), fp.block = new fp("div");
    const ap = new class extends MF {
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
    class Vp {
      constructor(FF) {
        this.view = FF, this.hj = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = LF.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidthTo = 0, this.impreciseAnchor = null, this.impreciseHead = null, this.forceSelection = !1, this.lastUpdate = Date.now(), this.updateDeco(), this.tile = new sp(FF, FF.contentDOM), this.updateInner([new zp(0, 0, 0, FF.state.doc.length)], null)
      }
      update(FF) {
        var jF;
        let pF = FF.changedRanges;
        this.minWidth > 0 && pF.length && (pF.every((FF => {
          let {
            fromA: jF,
            toA: pF
          } = FF;
          return pF < this.minWidthFrom || jF > this.minWidthTo
        })) ? (this.minWidthFrom = FF.changes.mapPos(this.minWidthFrom, 1), this.minWidthTo = FF.changes.mapPos(this.minWidthTo, 1)) : this.minWidth = this.minWidthFrom = this.minWidthTo = 0), this.updateEditContextFormatting(FF);
        let oF = -1;
        this.view.inputState.composing >= 0 && !this.view.observer.editContext && ((null === (jF = this.domChanged) || void 0 === jF ? void 0 : jF.newSel) ? oF = this.domChanged.newSel.head : function(FF, jF) {
          let pF = !1;
          jF && FF.iterChangedRanges(((FF, HF) => {
            FF < jF.to && HF > jF.from && (pF = !0)
          }));
          return pF
        }(FF.changes, this.hasComposition) || FF.selectionSet || (oF = FF.state.selection.main.head));
        let vF = oF > -1 ? function(FF, jF, pF) {
          let HF = dp(FF, pF);
          if (!HF) return null;
          let {
            node: oF,
            from: vF,
            to: WF
          } = HF, tF = oF.nodeValue;
          if (/[\n\r]/.test(tF)) return null;
          if (FF.state.doc.sliceString(HF.from, HF.to) != tF) return null;
          let KF = jF.invertedDesc;
          return {
            range: new zp(KF.mapPos(vF), KF.mapPos(WF), vF, WF),
            text: oF
          }
        }(this.view, FF.changes, oF) : null;
        if (this.domChanged = null, this.hasComposition) {
          let {
            from: jF,
            to: HF
          } = this.hasComposition;
          pF = new zp(jF, HF, FF.changes.mapPos(jF, -1), FF.changes.mapPos(HF, 1)).addToSet(pF.slice())
        }
        this.hasComposition = vF ? {
          from: vF.range.fromB,
          to: vF.range.toB
        } : null, (OF.ie || OF.chrome) && !vF && FF && FF.state.doc.lines != FF.startState.doc.lines && (this.forceSelection = !0);
        let WF = this.hj,
          tF = this.blockWrappers;
        this.updateDeco();
        let KF = function(FF, jF, pF) {
          let oF = new np;
          return HF.y.compare(FF, jF, pF, oF), oF.changes
        }(WF, this.hj, FF.changes);
        KF.length && (pF = zp.extendWithRanges(pF, KF));
        let zF = function(FF, jF, pF) {
          let oF = new Bp;
          return HF.y.compare(FF, jF, pF, oF), oF.changes
        }(tF, this.blockWrappers, FF.changes);
        return zF.length && (pF = zp.extendWithRanges(pF, zF)), vF && !pF.some((FF => FF.fromA <= vF.range.fromA && FF.toA >= vF.range.toA)) && (pF = vF.range.addToSet(pF.slice())), !(2 & this.tile.flags && 0 == pF.length) && (this.updateInner(pF, vF), FF.transactions.length && (this.lastUpdate = Date.now()), !0)
      }
      updateInner(FF, jF) {
        this.view.viewState.mustMeasureContent = !0;
        let {
          observer: pF
        } = this.view;
        pF.ignore((() => {
          if (jF || FF.length) {
            let pF = this.tile,
              HF = new Mp(this.view, pF, this.blockWrappers, this.hj, this.dynamicDecorationMap);
            jF && gp.get(jF.text) && HF.cache.reused.set(gp.get(jF.text), 2), this.tile = HF.run(FF, jF), Ep(pF, HF.cache.reused)
          }
          this.tile.dom.style.height = this.view.viewState.contentHeight / this.view.scaleY + "px", this.tile.dom.style.flexBasis = this.minWidth ? this.minWidth + "px" : "";
          let HF = OF.chrome || OF.ios ? {
            node: pF.selectionRange.focusNode,
            written: !1
          } : void 0;
          this.tile.sync(HF), !HF || !HF.written && pF.selectionRange.focusNode == HF.node && this.tile.dom.contains(HF.node) || (this.forceSelection = !0), this.tile.dom.style.height = ""
        }));
        let HF = [];
        if (this.view.viewport.from || this.view.viewport.to < this.view.state.doc.length)
          for (let oF of this.tile.children) oF.isWidget() && oF.widget instanceof Ap && HF.push(oF.dom);
        pF.updateGaps(HF)
      }
      updateEditContextFormatting(FF) {
        this.editContextFormatting = this.editContextFormatting.map(FF.changes);
        for (let jF of FF.transactions)
          for (let FF of jF.effects) FF.is(Gj) && (this.editContextFormatting = FF.value)
      }
      updateSelection() {
        let FF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this.view.observer.selectionRange.focusNode || this.view.observer.readSelectionRange();
        let {
          dom: jF
        } = this.tile, pF = this.view.root.activeElement, HF = pF == jF, oF = !HF && !(this.view.state.facet(wj) || jF.tabIndex > -1) && AF(jF, this.view.observer.selectionRange) && !(pF && jF.contains(pF));
        if (!(HF || FF || oF)) return;
        let vF = this.forceSelection;
        this.forceSelection = !1;
        let WF, tF, KF = this.view.state.selection.main;
        if (KF.empty ? tF = WF = this.inlineDOMNearPos(KF.anchor, KF.assoc || 1) : (tF = this.inlineDOMNearPos(KF.head, KF.head == KF.from ? 1 : -1), WF = this.inlineDOMNearPos(KF.anchor, KF.anchor == KF.from ? 1 : -1)), OF.gecko && KF.empty && !this.hasComposition && (1 == (zF = WF).node.nodeType && zF.node.firstChild && (0 == zF.offset || "false" == zF.node.childNodes[zF.offset - 1].contentEditable) && (zF.offset == zF.node.childNodes.length || "false" == zF.node.childNodes[zF.offset].contentEditable))) {
          let FF = document.createTextNode("");
          this.view.observer.ignore((() => WF.node.insertBefore(FF, WF.node.childNodes[WF.offset] || null))), WF = tF = new Kj(FF, 0), vF = !0
        }
        var zF;
        let CF = this.view.observer.selectionRange;
        !vF && CF.focusNode && (eF(WF.node, WF.offset, CF.anchorNode, CF.anchorOffset) && eF(tF.node, tF.offset, CF.focusNode, CF.focusOffset) || this.suppressWidgetCursorChange(CF, KF)) || (this.view.observer.ignore((() => {
          OF.android && OF.chrome && jF.contains(CF.focusNode) && function(FF, jF) {
            for (let pF = FF; pF && pF != jF; pF = pF.assignedSlot || pF.parentNode)
              if (1 == pF.nodeType && "false" == pF.contentEditable) return !0;
            return !1
          }(CF.focusNode, jF) && (jF.blur(), jF.focus({
            preventScroll: !0
          }));
          let FF = nF(this.view.root);
          if (FF)
            if (KF.empty) {
              if (OF.gecko) {
                let FF = (HF = WF.node, vF = WF.offset, 1 != HF.nodeType ? 0 : (vF && "false" == HF.childNodes[vF - 1].contentEditable ? 1 : 0) | (vF < HF.childNodes.length && "false" == HF.childNodes[vF].contentEditable ? 2 : 0));
                if (FF && 3 != FF) {
                  let jF = (1 == FF ? Wj : tj)(WF.node, WF.offset);
                  jF && (WF = new Kj(jF.node, jF.offset))
                }
              }
              FF.collapse(WF.node, WF.offset), null != KF.bidiLevel && void 0 !== FF.caretBidiLevel && (FF.caretBidiLevel = KF.bidiLevel)
            } else if (FF.extend) {
            FF.collapse(WF.node, WF.offset);
            try {
              FF.extend(tF.node, tF.offset)
            } catch (zF) {}
          } else {
            let jF = document.createRange();
            KF.anchor > KF.head && ([WF, tF] = [tF, WF]), jF.setEnd(tF.node, tF.offset), jF.setStart(WF.node, WF.offset), FF.removeAllRanges(), FF.addRange(jF)
          } else;
          var HF, vF;
          oF && this.view.root.activeElement == jF && (jF.blur(), pF && pF.focus())
        })), this.view.observer.setSelectionRange(WF, tF)), this.impreciseAnchor = WF.precise ? null : new Kj(CF.anchorNode, CF.anchorOffset), this.impreciseHead = tF.precise ? null : new Kj(CF.focusNode, CF.focusOffset)
      }
      suppressWidgetCursorChange(FF, jF) {
        return this.hasComposition && jF.empty && eF(FF.focusNode, FF.focusOffset, FF.anchorNode, FF.anchorOffset) && this.posFromDOM(FF.focusNode, FF.focusOffset) == jF.head
      }
      enforceCursorAssoc() {
        if (this.hasComposition) return;
        let {
          view: FF
        } = this, jF = FF.state.selection.main, pF = nF(FF.root), {
          anchorNode: HF,
          anchorOffset: oF
        } = FF.observer.selectionRange;
        if (!pF || !jF.empty || !jF.assoc || !pF.modify) return;
        let vF = this.lineAt(jF.head, jF.assoc);
        if (!vF) return;
        let WF = vF.posAtStart;
        if (jF.head == WF || jF.head == WF + vF.length) return;
        let tF = this.coordsAt(jF.head, -1),
          KF = this.coordsAt(jF.head, 1);
        if (!tF || !KF || tF.bottom > KF.top) return;
        let zF = this.domAtPos(jF.head + jF.assoc, jF.assoc);
        pF.collapse(zF.node, zF.offset), pF.modify("move", jF.assoc < 0 ? "forward" : "backward", "lineboundary"), FF.observer.readSelectionRange();
        let CF = FF.observer.selectionRange;
        FF.docView.posFromDOM(CF.anchorNode, CF.anchorOffset) != jF.from && pF.collapse(HF, oF)
      }
      posFromDOM(FF, jF) {
        let pF = this.tile.nearest(FF);
        if (!pF) return 2 & this.tile.dom.compareDocumentPosition(FF) ? 0 : this.view.state.doc.length;
        let HF = pF.posAtStart;
        if (!pF.isComposite()) return pF.isText() ? FF == pF.dom ? HF + jF : HF + (jF ? pF.length : 0) : HF;
        {
          let oF;
          if (FF == pF.dom) oF = pF.dom.childNodes[jF];
          else {
            let HF = 0 == cF(FF) ? 0 : 0 == jF ? -1 : 1;
            for (;;) {
              let jF = FF.parentNode;
              if (jF == pF.dom) break;
              0 == HF && jF.firstChild != jF.lastChild && (HF = FF == jF.firstChild ? -1 : 1), FF = jF
            }
            oF = HF < 0 ? FF : FF.nextSibling
          }
          if (oF == pF.dom.firstChild) return HF;
          for (; oF && !gp.get(oF);) oF = oF.nextSibling;
          if (!oF) return HF + pF.length;
          for (let FF = 0, jF = HF;; FF++) {
            let HF = pF.children[FF];
            if (HF.dom == oF) return jF;
            jF += HF.length + HF.breakAfter
          }
        }
      }
      domAtPos(FF, jF) {
        let {
          tile: pF,
          offset: HF
        } = this.tile.resolveBlock(FF, jF);
        return pF.isWidget() ? pF.domPosFor(FF, jF) : pF.domIn(HF, jF)
      }
      inlineDOMNearPos(FF, jF) {
        let pF, HF, oF = -1,
          vF = !1,
          WF = -1,
          tF = !1;
        return this.tile.blockTiles(((jF, KF) => {
          if (jF.isWidget()) {
            if (32 & jF.flags && KF >= FF) return !0;
            16 & jF.flags && (vF = !0)
          } else {
            let zF = KF + jF.length;
            if (KF <= FF && (pF = jF, oF = FF - KF, vF = zF < FF), zF >= FF && !HF && (HF = jF, WF = FF - KF, tF = KF > FF), KF > FF && HF) return !0
          }
        })), pF || HF ? (vF && HF ? pF = null : tF && pF && (HF = null), pF && jF < 0 || !HF ? pF.domIn(oF, jF) : HF.domIn(WF, jF)) : this.domAtPos(FF, jF)
      }
      coordsAt(FF, jF) {
        let {
          tile: pF,
          offset: HF
        } = this.tile.resolveBlock(FF, jF);
        return pF.isWidget() ? pF.widget instanceof Ap ? null : pF.coordsInWidget(HF, jF, !0) : pF.coordsIn(HF, jF)
      }
      lineAt(FF, jF) {
        let {
          tile: pF
        } = this.tile.resolveBlock(FF, jF);
        return pF.isLine() ? pF : null
      }
      coordsForChar(FF) {
        let {
          tile: jF,
          offset: pF
        } = this.tile.resolveBlock(FF, 1);
        if (!jF.isLine()) return null;
        return function FF(jF, pF) {
          if (jF.isComposite())
            for (let HF of jF.children) {
              if (HF.length >= pF) {
                let jF = FF(HF, pF);
                if (jF) return jF
              }
              if ((pF -= HF.length) < 0) break
            } else if (jF.isText() && pF < jF.length) {
              let FF = (0, HF.W)(jF.text, pF);
              if (FF == pF) return null;
              let oF = Hj(jF.dom, pF, FF).getClientRects();
              for (let jF = 0; jF < oF.length; jF++) {
                let FF = oF[jF];
                if (jF == oF.length - 1 || FF.top < FF.bottom && FF.left < FF.right) return FF
              }
            } return null
        }(jF, pF)
      }
      measureVisibleLineHeights(FF) {
        let jF = [],
          {
            from: pF,
            to: HF
          } = FF,
          oF = this.view.contentDOM.clientWidth,
          vF = oF > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1,
          WF = -1,
          tF = this.view.textDirection == zj.LTR,
          KF = 0,
          zF = (FF, CF, qF) => {
            for (let gF = 0; gF < FF.children.length && !(CF > HF); gF++) {
              let HF = FF.children[gF],
                iF = CF + HF.length,
                lF = HF.dom.getBoundingClientRect(),
                {
                  height: sF
                } = lF;
              if (qF && !gF && (KF += lF.top - qF.top), HF instanceof Zp) iF > pF && zF(HF, CF, lF);
              else if (CF >= pF && (KF > 0 && jF.push(-KF), jF.push(sF + KF), KF = 0, vF)) {
                let FF = HF.dom.lastChild,
                  jF = FF ? UF(FF) : [];
                if (jF.length) {
                  let FF = jF[jF.length - 1],
                    pF = tF ? FF.right - lF.left : lF.right - FF.left;
                  pF > WF && (WF = pF, this.minWidth = oF, this.minWidthFrom = CF, this.minWidthTo = iF)
                }
              }
              qF && gF == FF.children.length - 1 && (KF += qF.bottom - lF.bottom), CF = iF + HF.breakAfter
            }
          };
        return zF(this.tile, 0, null), jF
      }
      textDirectionAt(FF) {
        let {
          tile: jF
        } = this.tile.resolveBlock(FF, 1);
        return "rtl" == getComputedStyle(jF.dom).direction ? zj.RTL : zj.LTR
      }
      measureTextSize() {
        let FF = this.tile.blockTiles((FF => {
          if (FF.isLine() && FF.children.length && FF.length <= 20) {
            let jF, pF = 0;
            for (let HF of FF.children) {
              if (!HF.isText() || /[^ -~]/.test(HF.text)) return;
              let FF = UF(HF.dom);
              if (1 != FF.length) return;
              pF += FF[0].width, jF = FF[0].height
            }
            if (pF) return {
              lineHeight: FF.dom.getBoundingClientRect().height,
              charWidth: pF / FF.length,
              textHeight: jF
            }
          }
        }));
        if (FF) return FF;
        let jF, pF, HF, oF = document.createElement("div");
        return oF.className = "cm-line", oF.style.width = "99999px", oF.style.position = "absolute", oF.textContent = "abc def ghi jkl mno pqr stu", this.view.observer.ignore((() => {
          this.tile.dom.appendChild(oF);
          let FF = UF(oF.firstChild)[0];
          jF = oF.getBoundingClientRect().height, pF = FF && FF.width ? FF.width / 27 : 7, HF = FF && FF.height ? FF.height : jF, oF.remove()
        })), {
          lineHeight: jF,
          charWidth: pF,
          textHeight: HF
        }
      }
      computeBlockGapDeco() {
        let FF = [],
          jF = this.view.viewState;
        for (let pF = 0, HF = 0;; HF++) {
          let oF = HF == jF.viewports.length ? null : jF.viewports[HF],
            vF = oF ? oF.from - 1 : this.view.state.doc.length;
          if (vF > pF) {
            let HF = (jF.lineBlockAt(vF).bottom - jF.lineBlockAt(pF).top) / this.view.scaleY;
            FF.push(LF.replace({
              widget: new Ap(HF),
              block: !0,
              inclusive: !0,
              isBlockGap: !0
            }).range(pF, vF))
          }
          if (!oF) break;
          pF = oF.to + 1
        }
        return LF.set(FF)
      }
      updateDeco() {
        let FF = 1,
          jF = this.view.state.facet(Fp).map((jF => (this.dynamicDecorationMap[FF++] = "function" == typeof jF) ? jF(this.view) : jF)),
          pF = !1,
          oF = this.view.state.facet(pp).map(((FF, jF) => {
            let HF = "function" == typeof FF;
            return HF && (pF = !0), HF ? FF(this.view) : FF
          }));
        for (oF.length && (this.dynamicDecorationMap[FF++] = pF, jF.push(HF.y.join(oF))), this.hj = [this.editContextFormatting, ...jF, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco]; FF < this.hj.length;) this.dynamicDecorationMap[FF++] = !1;
        this.blockWrappers = this.view.state.facet(jp).map((FF => "function" == typeof FF ? FF(this.view) : FF))
      }
      scrollIntoView(FF) {
        var jF;
        if (FF.isSnapshot) {
          let jF = this.view.viewState.lineBlockAt(FF.range.head);
          return this.view.scrollDOM.scrollTop = jF.top - FF.yMargin, void(this.view.scrollDOM.scrollLeft = FF.xMargin)
        }
        for (let CF of this.view.state.facet(Aj)) try {
          if (CF(this.view, FF.range, FF)) return !0
        } catch (zF) {
          Sj(this.view.state, zF, "scroll handler")
        }
        let pF, {
            range: HF
          } = FF,
          oF = this.coordsAt(HF.head, null !== (jF = HF.assoc) && void 0 !== jF ? jF : HF.empty ? 0 : HF.head > HF.anchor ? -1 : 1);
        if (!oF) return;
        !HF.empty && (pF = this.coordsAt(HF.anchor, HF.anchor > HF.head ? -1 : 1)) && (oF = {
          left: Math.min(oF.left, pF.left),
          top: Math.min(oF.top, pF.top),
          right: Math.max(oF.right, pF.right),
          bottom: Math.max(oF.bottom, pF.bottom)
        });
        let vF = tp(this.view),
          WF = {
            left: oF.left - vF.left,
            top: oF.top - vF.top,
            right: oF.right + vF.right,
            bottom: oF.bottom + vF.bottom
          },
          {
            offsetWidth: tF,
            offsetHeight: KF
          } = this.view.scrollDOM;
        if (function(FF, jF, pF, HF, oF, vF, WF, tF) {
            let KF = FF.ownerDocument,
              zF = KF.defaultView || window;
            for (let CF = FF, qF = !1; CF && !qF;)
              if (1 == CF.nodeType) {
                let FF, gF = CF == KF.body,
                  iF = 1,
                  lF = 1;
                if (gF) FF = rF(zF);
                else {
                  if (/^(fixed|sticky)$/.test(getComputedStyle(CF).position) && (qF = !0), CF.scrollHeight <= CF.clientHeight && CF.scrollWidth <= CF.clientWidth) {
                    CF = CF.assignedSlot || CF.parentNode;
                    continue
                  }
                  let jF = CF.getBoundingClientRect();
                  ({
                    scaleX: iF,
                    scaleY: lF
                  } = kF(CF, jF)), FF = {
                    left: jF.left,
                    right: jF.left + CF.clientWidth * iF,
                    top: jF.top,
                    bottom: jF.top + CF.clientHeight * lF
                  }
                }
                let sF = 0,
                  ZF = 0;
                if ("nearest" == oF) jF.top < FF.top + WF ? (ZF = jF.top - (FF.top + WF), pF > 0 && jF.bottom > FF.bottom + ZF && (ZF = jF.bottom - FF.bottom + WF)) : jF.bottom > FF.bottom - WF && (ZF = jF.bottom - FF.bottom + WF, pF < 0 && jF.top - ZF < FF.top && (ZF = jF.top - (FF.top + WF)));
                else {
                  let HF = jF.bottom - jF.top,
                    vF = FF.bottom - FF.top;
                  ZF = ("center" == oF && HF <= vF ? jF.top + HF / 2 - vF / 2 : "start" == oF || "center" == oF && pF < 0 ? jF.top - WF : jF.bottom - vF + WF) - FF.top
                }
                if ("nearest" == HF ? jF.left < FF.left + vF ? (sF = jF.left - (FF.left + vF), pF > 0 && jF.right > FF.right + sF && (sF = jF.right - FF.right + vF)) : jF.right > FF.right - vF && (sF = jF.right - FF.right + vF, pF < 0 && jF.left < FF.left + sF && (sF = jF.left - (FF.left + vF))) : sF = ("center" == HF ? jF.left + (jF.right - jF.left) / 2 - (FF.right - FF.left) / 2 : "start" == HF == tF ? jF.left - vF : jF.right - (FF.right - FF.left) + vF) - FF.left, sF || ZF)
                  if (gF) zF.scrollBy(sF, ZF);
                  else {
                    let FF = 0,
                      pF = 0;
                    if (ZF) {
                      let FF = CF.scrollTop;
                      CF.scrollTop += ZF / lF, pF = (CF.scrollTop - FF) * lF
                    }
                    if (sF) {
                      let jF = CF.scrollLeft;
                      CF.scrollLeft += sF / iF, FF = (CF.scrollLeft - jF) * iF
                    }
                    jF = {
                      left: jF.left - FF,
                      top: jF.top - pF,
                      right: jF.right - FF,
                      bottom: jF.bottom - pF
                    }, FF && Math.abs(FF - sF) < 1 && (HF = "nearest"), pF && Math.abs(pF - ZF) < 1 && (oF = "nearest")
                  } if (gF) break;
                (jF.top < FF.top || jF.bottom > FF.bottom || jF.left < FF.left || jF.right > FF.right) && (jF = {
                  left: Math.max(jF.left, FF.left),
                  right: Math.min(jF.right, FF.right),
                  top: Math.max(jF.top, FF.top),
                  bottom: Math.min(jF.bottom, FF.bottom)
                }), CF = CF.assignedSlot || CF.parentNode
              } else {
                if (11 != CF.nodeType) break;
                CF = CF.host
              }
          }(this.view.scrollDOM, WF, HF.head < HF.anchor ? -1 : 1, FF.x, FF.y, Math.max(Math.min(FF.xMargin, tF), -tF), Math.max(Math.min(FF.yMargin, KF), -KF), this.view.textDirection == zj.LTR), window.visualViewport && window.innerHeight - window.visualViewport.height > 1 && (oF.top > window.pageYOffset + window.visualViewport.offsetTop + window.visualViewport.height || oF.bottom < window.pageYOffset + window.visualViewport.offsetTop)) {
          let FF = this.view.docView.lineAt(HF.head, 1);
          FF && FF.dom.scrollIntoView({
            block: "nearest"
          })
        }
      }
      lineHasWidget(FF) {
        let jF = FF => FF.isWidget() || FF.children.some(jF);
        return jF(this.tile.resolveBlock(FF, 1).tile)
      }
      destroy() {
        Ep(this.tile)
      }
    }

    function Ep(FF, jF) {
      let pF = null === jF || void 0 === jF ? void 0 : jF.get(FF);
      if (1 != pF) {
        null == pF && FF.destroy();
        for (let pF of FF.children) Ep(pF, jF)
      }
    }

    function dp(FF, jF) {
      let pF = FF.observer.selectionRange;
      if (!pF.focusNode) return null;
      let HF = Wj(pF.focusNode, pF.focusOffset),
        oF = tj(pF.focusNode, pF.focusOffset),
        vF = HF || oF;
      if (oF && HF && oF.node != HF.node) {
        let jF = gp.get(oF.node);
        if (!jF || jF.isText() && jF.text != oF.node.nodeValue) vF = oF;
        else if (FF.docView.lastCompositionAfterCursor) {
          let FF = gp.get(HF.node);
          !FF || FF.isText() && FF.text != HF.node.nodeValue || (vF = oF)
        }
      }
      if (FF.docView.lastCompositionAfterCursor = vF != HF, !vF) return null;
      let WF = jF - vF.offset;
      return {
        from: WF,
        to: WF + vF.node.nodeValue.length,
        node: vF.node
      }
    }
    let np = class {
      constructor() {
        this.changes = []
      }
      compareRange(FF, jF) {
        EF(FF, jF, this.changes)
      }
      comparePoint(FF, jF) {
        EF(FF, jF, this.changes)
      }
      boundChange(FF) {
        EF(FF, FF, this.changes)
      }
    };
    class Bp {
      constructor() {
        this.changes = []
      }
      compareRange(FF, jF) {
        EF(FF, jF, this.changes)
      }
      comparePoint() {}
      boundChange(FF) {
        EF(FF, FF, this.changes)
      }
    }
    class Ap extends MF {
      constructor(FF) {
        super(), this.height = FF
      }
      toDOM() {
        let FF = document.createElement("div");
        return FF.className = "cm-gap", this.updateDOM(FF), FF
      }
      eq(FF) {
        return FF.height == this.height
      }
      updateDOM(FF) {
        return FF.style.height = this.height + "px", !0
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

    function Up(FF, jF, pF) {
      let HF = FF.lineBlockAt(jF);
      if (Array.isArray(HF.type)) {
        let FF;
        for (let oF of HF.type) {
          if (oF.from > jF) break;
          if (!(oF.to < jF)) {
            if (oF.from < jF && oF.to > jF) return oF;
            FF && (oF.type != TF.Text || FF.type == oF.type && !(pF < 0 ? oF.from < jF : oF.to > jF)) || (FF = oF)
          }
        }
        return FF || HF
      }
      return HF
    }

    function ep(FF, jF, pF, HF) {
      let oF = FF.state.doc.lineAt(jF.head),
        vF = FF.bidiSpans(oF),
        WF = FF.textDirectionAt(oF.from);
      for (let tF = jF, KF = null;;) {
        let jF = mj(oF, vF, WF, tF, pF),
          zF = Qj;
        if (!jF) {
          if (oF.number == (pF ? FF.state.doc.lines : 1)) return tF;
          zF = "\n", oF = FF.state.doc.line(oF.number + (pF ? 1 : -1)), vF = FF.bidiSpans(oF), jF = FF.visualLineSide(oF, !pF)
        }
        if (KF) {
          if (!KF(zF)) return tF
        } else {
          if (!HF) return jF;
          KF = HF(zF)
        }
        tF = jF
      }
    }

    function Gp(FF, jF, pF) {
      for (;;) {
        let HF = 0;
        for (let oF of FF) oF.between(jF - 1, jF + 1, ((FF, oF, vF) => {
          if (jF > FF && jF < oF) {
            let vF = HF || pF || (jF - FF < oF - jF ? -1 : 1);
            jF = vF < 0 ? FF : oF, HF = vF
          }
        }));
        if (!HF) return jF
      }
    }

    function Sp(FF, jF) {
      let pF = null;
      for (let oF = 0; oF < jF.TZ.length; oF++) {
        let vF = jF.TZ[oF],
          WF = null;
        if (vF.empty) {
          let jF = Gp(FF, vF.from, 0);
          jF != vF.from && (WF = HF.l.cursor(jF, -1))
        } else {
          let jF = Gp(FF, vF.from, -1),
            pF = Gp(FF, vF.to, 1);
          jF == vF.from && pF == vF.to || (WF = HF.l.range(vF.from == vF.anchor ? jF : pF, vF.from == vF.head ? jF : pF))
        }
        WF && (pF || (pF = jF.TZ.slice()), pF[oF] = WF)
      }
      return pF ? HF.l.create(pF, jF.mainIndex) : jF
    }

    function wp(FF, jF, pF) {
      let oF = Gp(FF.state.facet(Hp).map((jF => jF(FF))), pF.from, jF.head > pF.from ? -1 : 1);
      return oF == pF.from ? pF : HF.l.cursor(oF, oF < pF.from ? 1 : -1)
    }
    class cp {
      constructor(FF, jF) {
        this.pos = FF, this.assoc = jF
      }
    }

    function rp(FF, jF, pF, oF) {
      let vF, WF = FF.contentDOM.getBoundingClientRect(),
        tF = WF.top + FF.viewState.paddingTop,
        {
          x: KF,
          y: zF
        } = jF,
        CF = zF - tF;
      for (;;) {
        if (CF < 0) return new cp(0, 1);
        if (CF > FF.viewState.docHeight) return new cp(FF.state.doc.length, -1);
        if (vF = FF.elementAtHeight(CF), null == oF) break;
        if (vF.type == TF.Text) {
          if (oF < 0 ? vF.to < FF.viewport.from : vF.from > FF.viewport.to) break;
          let jF = FF.docView.coordsAt(oF < 0 ? vF.from : vF.to, oF > 0 ? -1 : 1);
          if (jF && (oF < 0 ? jF.top <= CF + tF : jF.bottom >= CF + tF)) break
        }
        let jF = FF.viewState.heightOracle.textHeight / 2;
        CF = oF > 0 ? vF.bottom + jF : vF.top - jF
      }
      if (FF.viewport.from >= vF.to || FF.viewport.to <= vF.from) {
        if (pF) return null;
        if (vF.type == TF.Text) {
          let jF = function(FF, jF, pF, oF, vF) {
            let WF = Math.round((oF - jF.left) * FF.defaultCharacterWidth);
            if (FF.lineWrapping && pF.height > 1.5 * FF.defaultLineHeight) {
              let jF = FF.viewState.heightOracle.textHeight;
              WF += Math.floor((vF - pF.top - .5 * (FF.defaultLineHeight - jF)) / jF) * FF.viewState.heightOracle.lineLength
            }
            let tF = FF.state.sliceDoc(pF.from, pF.to);
            return pF.from + (0, HF.Y)(tF, WF, FF.state.tabSize)
          }(FF, WF, vF, KF, zF);
          return new cp(jF, jF == vF.from ? 1 : -1)
        }
      }
      if (vF.type != TF.Text) return CF < (vF.top + vF.bottom) / 2 ? new cp(vF.from, 1) : new cp(vF.to, -1);
      let qF = FF.docView.lineAt(vF.from, 2);
      return qF && qF.length == vF.length || (qF = FF.docView.lineAt(vF.from, -2)), new kp(FF, KF, zF, FF.textDirectionAt(vF.from)).scanTile(qF, vF.from)
    }
    class kp {
      constructor(FF, jF, pF, HF) {
        this.view = FF, this.x = jF, this.y = pF, this.baseDir = HF, this.line = null, this.spans = null
      }
      bidiSpansAt(FF) {
        return (!this.line || this.line.from > FF || this.line.to < FF) && (this.line = this.view.state.doc.lineAt(FF), this.spans = this.view.bidiSpans(this.line)), this
      }
      baseDirAt(FF, jF) {
        let {
          line: pF,
          spans: HF
        } = this.bidiSpansAt(FF);
        return HF[Rj.find(HF, FF - pF.from, -1, jF)].level == this.baseDir
      }
      dirAt(FF, jF) {
        let {
          line: pF,
          spans: HF
        } = this.bidiSpansAt(FF);
        return HF[Rj.find(HF, FF - pF.from, -1, jF)].dir
      }
      bidiIn(FF, jF) {
        let {
          spans: pF,
          line: HF
        } = this.bidiSpansAt(FF);
        return pF.length > 1 || pF.length && (pF[0].level != this.baseDir || pF[0].to + HF.from < jF)
      }
      scan(FF, jF) {
        let pF, HF, oF, vF = 0,
          WF = FF.length - 1,
          tF = new Set,
          KF = this.bidiIn(FF[0], FF[WF]),
          zF = -1,
          CF = 1e9;
        FF: for (; vF < WF;) {
          let qF = WF - vF,
            gF = vF + WF >> 1;
          jF: if (tF.has(gF)) {
            let FF = vF + Math.floor(Math.random() * qF);
            for (let jF = 0; jF < qF; jF++) {
              if (!tF.has(FF)) {
                gF = FF;
                break jF
              }
              FF++, FF == WF && (FF = vF)
            }
            break FF
          } tF.add(gF);
          let iF = jF(gF);
          if (iF)
            for (let jF = 0; jF < iF.length; jF++) {
              let tF = iF[jF],
                qF = 0;
              if (!(0 == tF.width && iF.length > 1)) {
                if (tF.bottom < this.y)(!pF || pF.bottom < tF.bottom) && (pF = tF), qF = 1;
                else if (tF.top > this.y)(!HF || HF.top > tF.top) && (HF = tF), qF = -1;
                else {
                  let FF = tF.left > this.x ? this.x - tF.left : tF.right < this.x ? this.x - tF.right : 0,
                    jF = Math.abs(FF);
                  jF < CF && (zF = gF, CF = jF, oF = tF), FF && (qF = FF < 0 == (this.baseDir == zj.LTR) ? -1 : 1)
                } - 1 != qF || KF && !this.baseDirAt(FF[gF], 1) ? 1 != qF || KF && !this.baseDirAt(FF[gF + 1], -1) || (vF = gF + 1) : WF = gF
              }
            }
        }
        if (!oF) {
          let oF = pF && (!HF || this.y - pF.bottom < HF.top - this.y) ? pF : HF;
          return this.y = (oF.top + oF.bottom) / 2, this.scan(FF, jF)
        }
        if (CF) {
          if (pF && pF.bottom > oF.top) return this.y = pF.bottom - 1, this.scan(FF, jF);
          if (HF && HF.top < oF.bottom) return this.y = HF.top + 1, this.scan(FF, jF)
        }
        let qF = (KF ? this.dirAt(FF[zF], 1) : this.baseDir) == zj.LTR;
        return {
          i: zF,
          after: this.x > (oF.left + oF.right) / 2 == qF
        }
      }
      scanText(FF, jF) {
        let pF = [];
        for (let vF = 0; vF < FF.length; vF = (0, HF.W)(FF.text, vF)) pF.push(jF + vF);
        pF.push(jF + FF.length);
        let oF = this.scan(pF, (HF => {
          let oF = pF[HF] - jF,
            vF = pF[HF + 1] - jF;
          return Hj(FF.dom, oF, vF).getClientRects()
        }));
        return oF.after ? new cp(pF[oF.i + 1], -1) : new cp(pF[oF.i], 1)
      }
      scanTile(FF, jF) {
        if (!FF.length) return new cp(jF, 1);
        if (1 == FF.children.length) {
          let pF = FF.children[0];
          if (pF.isText()) return this.scanText(pF, jF);
          if (pF.isComposite()) return this.scanTile(pF, jF)
        }
        let pF = [jF];
        for (let WF = 0, tF = jF; WF < FF.children.length; WF++) pF.push(tF += FF.children[WF].length);
        let HF = this.scan(pF, (jF => {
            let pF = FF.children[jF];
            return 48 & pF.flags ? null : (1 == pF.dom.nodeType ? pF.dom : Hj(pF.dom, 0, pF.length)).getClientRects()
          })),
          oF = FF.children[HF.i],
          vF = pF[HF.i];
        return oF.isText() ? this.scanText(oF, vF) : oF.isComposite() ? this.scanTile(oF, vF) : HF.after ? new cp(pF[HF.i + 1], -1) : new cp(vF, 1)
      }
    }
    const Pp = "\uffff";
    class Np {
      constructor(FF, jF) {
        this.points = FF, this.view = jF, this.text = "", this.lineSeparator = jF.state.facet(HF.p.lineSeparator)
      }
      append(FF) {
        this.text += FF
      }
      lineBreak() {
        this.text += Pp
      }
      readRange(FF, jF) {
        if (!FF) return this;
        let pF = FF.parentNode;
        for (let HF = FF;;) {
          this.findPointBefore(pF, HF);
          let FF = this.text.length;
          this.readNode(HF);
          let oF = gp.get(HF),
            vF = HF.nextSibling;
          if (vF == jF) {
            (null === oF || void 0 === oF ? void 0 : oF.breakAfter) && !vF && pF != this.view.contentDOM && this.lineBreak();
            break
          }
          let WF = gp.get(vF);
          (oF && WF ? oF.breakAfter : (oF ? oF.breakAfter : SF(HF)) || SF(vF) && ("BR" != HF.nodeName || (null === oF || void 0 === oF ? void 0 : oF.isWidget())) && this.text.length > FF) && !jH(vF, jF) && this.lineBreak(), HF = vF
        }
        return this.findPointBefore(pF, jF), this
      }
      readTextNode(FF) {
        let jF = FF.nodeValue;
        for (let pF of this.points) pF.node == FF && (pF.pos = this.text.length + Math.min(pF.offset, jF.length));
        for (let pF = 0, HF = this.lineSeparator ? null : /\r\n?|\n/g;;) {
          let oF, vF = -1,
            WF = 1;
          if (this.lineSeparator ? (vF = jF.indexOf(this.lineSeparator, pF), WF = this.lineSeparator.length) : (oF = HF.exec(jF)) && (vF = oF.index, WF = oF[0].length), this.append(jF.slice(pF, vF < 0 ? jF.length : vF)), vF < 0) break;
          if (this.lineBreak(), WF > 1)
            for (let jF of this.points) jF.node == FF && jF.pos > this.text.length && (jF.pos -= WF - 1);
          pF = vF + WF
        }
      }
      readNode(FF) {
        let jF = gp.get(FF),
          pF = jF && jF.overrideDOMText;
        if (null != pF) {
          this.findPointInside(FF, pF.length);
          for (let FF = pF.iter(); !FF.next().done;) FF.lineBreak ? this.lineBreak() : this.append(FF.value)
        } else 3 == FF.nodeType ? this.readTextNode(FF) : "BR" == FF.nodeName ? FF.nextSibling && this.lineBreak() : 1 == FF.nodeType && this.readRange(FF.firstChild, null)
      }
      findPointBefore(FF, jF) {
        for (let pF of this.points) pF.node == FF && FF.childNodes[pF.offset] == jF && (pF.pos = this.text.length)
      }
      findPointInside(FF, jF) {
        for (let pF of this.points)(3 == FF.nodeType ? pF.node == FF : FF.contains(pF.node)) && (pF.pos = this.text.length + (FH(FF, pF.node, pF.offset) ? jF : 0))
      }
    }

    function FH(FF, jF, pF) {
      for (;;) {
        if (!jF || pF < cF(jF)) return !1;
        if (jF == FF) return !0;
        pF = GF(jF) + 1, jF = jF.parentNode
      }
    }

    function jH(FF, jF) {
      let pF;
      for (; FF != jF && FF; FF = FF.nextSibling) {
        let jF = gp.get(FF);
        if (!(null === jF || void 0 === jF ? void 0 : jF.isWidget())) return !1;
        jF && (pF || (pF = [])).push(jF)
      }
      if (pF)
        for (let HF of pF) {
          let FF = HF.overrideDOMText;
          if (null === FF || void 0 === FF ? void 0 : FF.length) return !1
        }
      return !0
    }
    class pH {
      constructor(FF, jF) {
        this.node = FF, this.offset = jF, this.pos = -1
      }
    }
    class HH {
      constructor(FF, jF, pF, oF) {
        this.typeOver = oF, this.bounds = null, this.text = "", this.domChanged = jF > -1;
        let {
          impreciseHead: vF,
          impreciseAnchor: WF
        } = FF.docView, tF = FF.state.selection;
        if (FF.state.readOnly && jF > -1) this.newSel = null;
        else if (jF > -1 && (this.bounds = oH(FF.docView.tile, jF, pF, 0))) {
          let jF = vF || WF ? [] : function(FF) {
              let jF = [];
              if (FF.root.activeElement != FF.contentDOM) return jF;
              let {
                anchorNode: pF,
                anchorOffset: HF,
                focusNode: oF,
                focusOffset: vF
              } = FF.observer.selectionRange;
              pF && (jF.push(new pH(pF, HF)), oF == pF && vF == HF || jF.push(new pH(oF, vF)));
              return jF
            }(FF),
            pF = new Np(jF, FF);
          pF.readRange(this.bounds.startDOM, this.bounds.endDOM), this.text = pF.text, this.newSel = function(FF, jF) {
            if (0 == FF.length) return null;
            let pF = FF[0].pos,
              oF = 2 == FF.length ? FF[1].pos : pF;
            return pF > -1 && oF > -1 ? HF.l.single(pF + jF, oF + jF) : null
          }(jF, this.bounds.from)
        } else {
          let jF = FF.observer.selectionRange,
            pF = vF && vF.node == jF.focusNode && vF.offset == jF.focusOffset || !BF(FF.contentDOM, jF.focusNode) ? tF.main.head : FF.docView.posFromDOM(jF.focusNode, jF.focusOffset),
            oF = WF && WF.node == jF.anchorNode && WF.offset == jF.anchorOffset || !BF(FF.contentDOM, jF.anchorNode) ? tF.main.anchor : FF.docView.posFromDOM(jF.anchorNode, jF.anchorOffset),
            KF = FF.viewport;
          if ((OF.ios || OF.chrome) && tF.main.empty && pF != oF && (KF.from > 0 || KF.to < FF.state.doc.length)) {
            let jF = Math.min(pF, oF),
              HF = Math.max(pF, oF),
              vF = KF.from - jF,
              WF = KF.to - HF;
            0 != vF && 1 != vF && 0 != jF || 0 != WF && -1 != WF && HF != FF.state.doc.length || (pF = 0, oF = FF.state.doc.length)
          }
          if (FF.inputState.composing > -1 && tF.TZ.length > 1) this.newSel = tF.replaceRange(HF.l.range(oF, pF));
          else if (FF.lineWrapping && oF == pF && (!tF.main.empty || tF.main.head != pF) && FF.inputState.lastTouchTime > Date.now() - 100) {
            let jF = FF.coordsAtPos(pF, -1),
              oF = 0;
            jF && (oF = FF.inputState.lastTouchY <= jF.bottom ? -1 : 1), this.newSel = HF.l.create([HF.l.cursor(pF, oF)])
          } else this.newSel = HF.l.single(oF, pF)
        }
      }
    }

    function oH(FF, jF, pF, HF) {
      if (FF.isComposite()) {
        let oF = -1,
          vF = -1,
          WF = -1,
          tF = -1;
        for (let KF = 0, zF = HF, CF = HF; KF < FF.children.length; KF++) {
          let HF = FF.children[KF],
            qF = zF + HF.length;
          if (zF < jF && qF > pF) return oH(HF, jF, pF, zF);
          if (qF >= jF && -1 == oF && (oF = KF, vF = zF), zF > pF && HF.dom.parentNode == FF.dom) {
            WF = KF, tF = CF;
            break
          }
          CF = qF, zF = qF + HF.breakAfter
        }
        return {
          from: vF,
          to: tF < 0 ? HF + FF.length : tF,
          startDOM: (oF ? FF.children[oF - 1].dom.nextSibling : null) || FF.dom.firstChild,
          endDOM: WF < FF.children.length && WF >= 0 ? FF.children[WF].dom : null
        }
      }
      return FF.isText() ? {
        from: HF,
        to: HF + FF.length,
        startDOM: FF.dom,
        endDOM: FF.dom.nextSibling
      } : null
    }

    function vH(FF, jF) {
      let pF, {
          newSel: oF
        } = jF,
        {
          state: vF
        } = FF,
        WF = vF.selection.main,
        tF = FF.inputState.lastKeyTime > Date.now() - 100 ? FF.inputState.lastKeyCode : -1;
      if (jF.bounds) {
        let {
          from: FF,
          to: oF
        } = jF.bounds, KF = WF.from, zF = null;
        (8 === tF || OF.android && jF.text.length < oF - FF) && (KF = WF.to, zF = "end");
        let CF, qF, gF = vF.doc.sliceString(FF, oF, Pp);
        !WF.empty && WF.from >= FF && WF.to <= oF && (jF.typeOver || gF != jF.text) && gF.slice(0, WF.from - FF) == jF.text.slice(0, WF.from - FF) && gF.slice(WF.to - FF) == jF.text.slice(CF = jF.text.length - (gF.length - (WF.to - FF))) ? pF = {
          from: WF.from,
          to: WF.to,
          insert: HF.J.of(jF.text.slice(WF.from - FF, CF).split(Pp))
        } : (qF = tH(gF, jF.text, KF - FF, zF)) && (OF.chrome && 13 == tF && qF.toB == qF.from + 2 && jF.text.slice(qF.from, qF.toB) == Pp + Pp && qF.toB--, pF = {
          from: FF + qF.from,
          to: FF + qF.toA,
          insert: HF.J.of(jF.text.slice(qF.from, qF.toB).split(Pp))
        })
      } else oF && (!FF.hasFocus && vF.facet(wj) || KH(oF, WF)) && (oF = null);
      if (!pF && !oF) return !1;
      if ((OF.mac || OF.android) && pF && pF.from == pF.to && pF.from == WF.head - 1 && /^\. ?$/.test(pF.insert.toString()) && "off" == FF.contentDOM.getAttribute("autocorrect") ? (oF && 2 == pF.insert.length && (oF = HF.l.single(oF.main.anchor - 1, oF.main.head - 1)), pF = {
          from: pF.from,
          to: pF.to,
          insert: HF.J.of([pF.insert.toString().replace(".", " ")])
        }) : vF.doc.lineAt(WF.from).to < WF.to && FF.docView.lineHasWidget(WF.to) && FF.inputState.insertingTextAt > Date.now() - 50 ? pF = {
          from: WF.from,
          to: WF.to,
          insert: vF.toText(FF.inputState.insertingText)
        } : OF.chrome && pF && pF.from == pF.to && pF.from == WF.head && "\n " == pF.insert.toString() && FF.lineWrapping && (oF && (oF = HF.l.single(oF.main.anchor - 1, oF.main.head - 1)), pF = {
          from: WF.from,
          to: WF.to,
          insert: HF.J.of([" "])
        }), pF) return WH(FF, pF, oF, tF);
      if (oF && !KH(oF, WF)) {
        let jF = !1,
          pF = "select";
        return FF.inputState.lastSelectionTime > Date.now() - 50 && ("select" == FF.inputState.lastSelectionOrigin && (jF = !0), pF = FF.inputState.lastSelectionOrigin, "select.pointer" == pF && (oF = Sp(vF.facet(Hp).map((jF => jF(FF))), oF))), FF.dispatch({
          selection: oF,
          scrollIntoView: jF,
          userEvent: pF
        }), !0
      }
      return !1
    }

    function WH(FF, jF, pF) {
      let oF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1;
      if (OF.ios && FF.inputState.flushIOSKey(jF)) return !0;
      let vF = FF.state.selection.main;
      if (OF.android && (jF.to == vF.to && (jF.from == vF.from || jF.from == vF.from - 1 && " " == FF.state.sliceDoc(jF.from, vF.from)) && 1 == jF.insert.length && 2 == jF.insert.lines && oj(FF.contentDOM, "Enter", 13) || (jF.from == vF.from - 1 && jF.to == vF.to && 0 == jF.insert.length || 8 == oF && jF.insert.length < jF.to - jF.from && jF.to > vF.head) && oj(FF.contentDOM, "Backspace", 8) || jF.from == vF.from && jF.to == vF.to + 1 && 0 == jF.insert.length && oj(FF.contentDOM, "Delete", 46))) return !0;
      let WF, tF = jF.insert.toString();
      FF.inputState.composing >= 0 && FF.inputState.composing++;
      let KF = () => WF || (WF = function(FF, jF, pF) {
        let oF, vF = FF.state,
          WF = vF.selection.main,
          tF = -1;
        if (jF.from == jF.to && jF.from < WF.from || jF.from > WF.to) {
          let pF = jF.from < WF.from ? -1 : 1,
            HF = pF < 0 ? WF.from : WF.to,
            oF = Gp(vF.facet(Hp).map((jF => jF(FF))), HF, pF);
          jF.from == oF && (tF = oF)
        }
        if (tF > -1) oF = {
          changes: jF,
          selection: HF.l.cursor(jF.from + jF.insert.length, -1)
        };
        else if (jF.from >= WF.from && jF.to <= WF.to && jF.to - jF.from >= (WF.to - WF.from) / 3 && (!pF || pF.main.empty && pF.main.from == jF.from + jF.insert.length) && FF.inputState.composing < 0) {
          let pF = WF.from < jF.from ? vF.sliceDoc(WF.from, jF.from) : "",
            HF = WF.to > jF.to ? vF.sliceDoc(jF.to, WF.to) : "";
          oF = vF.replaceSelection(FF.state.toText(pF + jF.insert.sliceString(0, void 0, FF.state.lineBreak) + HF))
        } else {
          let tF = vF.changes(jF),
            KF = pF && pF.main.to <= tF.newLength ? pF.main : void 0;
          if (vF.selection.TZ.length > 1 && (FF.inputState.composing >= 0 || FF.inputState.compositionPendingChange) && jF.to <= WF.to + 10 && jF.to >= WF.to - 10) {
            let zF, CF = FF.state.sliceDoc(jF.from, jF.to),
              qF = pF && dp(FF, pF.main.head);
            if (qF) {
              let FF = jF.insert.length - (jF.to - jF.from);
              zF = {
                from: qF.from,
                to: qF.to - FF
              }
            } else zF = FF.state.doc.lineAt(WF.head);
            let gF = WF.to - jF.to;
            oF = vF.changeByRange((pF => {
              if (pF.from == WF.from && pF.to == WF.to) return {
                changes: tF,
                range: KF || pF.map(tF)
              };
              let oF = pF.to - gF,
                qF = oF - CF.length;
              if (FF.state.sliceDoc(qF, oF) != CF || oF >= zF.from && qF <= zF.to) return {
                range: pF
              };
              let iF = vF.changes({
                  from: qF,
                  to: oF,
                  insert: jF.insert
                }),
                lF = pF.to - WF.to;
              return {
                changes: iF,
                range: KF ? HF.l.range(Math.max(0, KF.anchor + lF), Math.max(0, KF.head + lF)) : pF.map(iF)
              }
            }))
          } else oF = {
            changes: tF,
            selection: KF && vF.selection.replaceRange(KF)
          }
        }
        let KF = "input.type";
        (FF.composing || FF.inputState.compositionPendingChange && FF.inputState.compositionEndedAt > Date.now() - 50) && (FF.inputState.compositionPendingChange = !1, KF += ".compose", FF.inputState.compositionFirstChange && (KF += ".start", FF.inputState.compositionFirstChange = !1));
        return vF.update(oF, {
          userEvent: KF,
          scrollIntoView: !0
        })
      }(FF, jF, pF));
      return FF.state.facet(aj).some((pF => pF(FF, jF.from, jF.to, tF, KF))) || FF.dispatch(KF()), !0
    }

    function tH(FF, jF, pF, HF) {
      let oF = Math.min(FF.length, jF.length),
        vF = 0;
      for (; vF < oF && FF.charCodeAt(vF) == jF.charCodeAt(vF);) vF++;
      if (vF == oF && FF.length == jF.length) return null;
      let WF = FF.length,
        tF = jF.length;
      for (; WF > 0 && tF > 0 && FF.charCodeAt(WF - 1) == jF.charCodeAt(tF - 1);) WF--, tF--;
      if ("end" == HF) {
        pF -= WF + Math.max(0, vF - Math.min(WF, tF)) - vF
      }
      if (WF < vF && FF.length < jF.length) {
        vF -= pF <= vF && pF >= WF ? vF - pF : 0, tF = vF + (tF - WF), WF = vF
      } else if (tF < vF) {
        vF -= pF <= vF && pF >= tF ? vF - pF : 0, WF = vF + (WF - tF), tF = vF
      }
      return {
        from: vF,
        toA: WF,
        toB: tF
      }
    }

    function KH(FF, jF) {
      return jF.head == FF.main.head && jF.anchor == FF.main.anchor
    }
    class zH {
      setSelectionOrigin(FF) {
        this.lastSelectionOrigin = FF, this.lastSelectionTime = Date.now()
      }
      constructor(FF) {
        this.view = FF, this.lastKeyCode = 0, this.lastKeyTime = 0, this.lastTouchTime = 0, this.lastTouchX = 0, this.lastTouchY = 0, this.lastFocusTime = 0, this.lastScrollTop = 0, this.lastScrollLeft = 0, this.lastWheelEvent = 0, this.pendingIOSKey = void 0, this.tabFocusMode = -1, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastContextMenu = 0, this.scrollHandlers = [], this.handlers = Object.create(null), this.composing = -1, this.compositionFirstChange = null, this.compositionEndedAt = 0, this.compositionPendingKey = !1, this.compositionPendingChange = !1, this.insertingText = "", this.insertingTextAt = 0, this.mouseSelection = null, this.draggedContent = null, this.handleEvent = this.handleEvent.bind(this), this.notifiedFocused = FF.hasFocus, OF.safari && FF.contentDOM.addEventListener("input", (() => null)), OF.gecko && function(FF) {
          fH.has(FF) || (fH.add(FF), FF.addEventListener("copy", (() => {})), FF.addEventListener("cut", (() => {})))
        }(FF.contentDOM.ownerDocument)
      }
      handleEvent(FF) {
        (function(FF, jF) {
          if (!jF.bubbles) return !0;
          if (jF.defaultPrevented) return !1;
          for (let pF, HF = jF.target; HF != FF.contentDOM; HF = HF.parentNode)
            if (!HF || 11 == HF.nodeType || (pF = gp.get(HF)) && pF.isWidget() && !pF.isHidden && pF.widget.ignoreEvent(jF)) return !1;
          return !0
        })(this.view, FF) && !this.ignoreDuringComposition(FF) && ("keydown" == FF.type && this.keydown(FF) || (0 != this.view.updateState ? Promise.resolve().then((() => this.runHandlers(FF.type, FF))) : this.runHandlers(FF.type, FF)))
      }
      runHandlers(FF, jF) {
        let pF = this.handlers[FF];
        if (pF) {
          for (let FF of pF.observers) FF(this.view, jF);
          for (let FF of pF.handlers) {
            if (jF.defaultPrevented) break;
            if (FF(this.view, jF)) {
              jF.preventDefault();
              break
            }
          }
        }
      }
      ensureHandlers(FF) {
        let jF = qH(FF),
          pF = this.handlers,
          HF = this.view.contentDOM;
        for (let oF in jF)
          if ("scroll" != oF) {
            let FF = !jF[oF].handlers.length,
              vF = pF[oF];
            vF && FF != !vF.handlers.length && (HF.removeEventListener(oF, this.handleEvent), vF = null), vF || HF.addEventListener(oF, this.handleEvent, {
              passive: FF
            })
          } for (let oF in pF) "scroll" == oF || jF[oF] || HF.removeEventListener(oF, this.handleEvent);
        this.handlers = jF
      }
      keydown(FF) {
        if (this.lastKeyCode = FF.keyCode, this.lastKeyTime = Date.now(), 9 == FF.keyCode && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)) return !0;
        if (this.tabFocusMode > 0 && 27 != FF.keyCode && lH.indexOf(FF.keyCode) < 0 && (this.tabFocusMode = -1), OF.android && OF.chrome && !FF.synthetic && (13 == FF.keyCode || 8 == FF.keyCode)) return this.view.observer.delayAndroidKey(FF.key, FF.keyCode), !0;
        let jF;
        return !OF.ios || FF.synthetic || FF.altKey || FF.metaKey || FF.shiftKey || !((jF = gH.find((jF => jF.keyCode == FF.keyCode))) && !FF.ctrlKey || iH.indexOf(FF.key) > -1 && FF.ctrlKey) ? (229 != FF.keyCode && this.view.observer.forceFlush(), !1) : (this.pendingIOSKey = jF || FF, setTimeout((() => this.flushIOSKey()), 250), !0)
      }
      flushIOSKey(FF) {
        let jF = this.pendingIOSKey;
        return !!jF && (!("Enter" == jF.key && FF && FF.from < FF.to && /^\S+$/.test(FF.insert.toString())) && (this.pendingIOSKey = void 0, oj(this.view.contentDOM, jF.key, jF.keyCode, jF instanceof KeyboardEvent ? jF : void 0)))
      }
      ignoreDuringComposition(FF) {
        return !(!/^key/.test(FF.type) || FF.synthetic) && (this.composing > 0 || !!(OF.safari && !OF.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100) && (this.compositionPendingKey = !1, !0))
      }
      startMouseSelection(FF) {
        this.mouseSelection && this.mouseSelection.destroy(), this.mouseSelection = FF
      }
      update(FF) {
        this.view.observer.update(FF), this.mouseSelection && this.mouseSelection.update(FF), this.draggedContent && FF.docChanged && (this.draggedContent = this.draggedContent.map(FF.changes)), FF.transactions.length && (this.lastKeyCode = this.lastSelectionTime = 0)
      }
      destroy() {
        this.mouseSelection && this.mouseSelection.destroy()
      }
    }

    function CH(FF, jF) {
      return (pF, HF) => {
        try {
          return jF.call(FF, HF, pF)
        } catch (oF) {
          Sj(pF.state, oF)
        }
      }
    }

    function qH(FF) {
      let jF = Object.create(null);

      function pF(FF) {
        return jF[FF] || (jF[FF] = {
          observers: [],
          handlers: []
        })
      }
      for (let HF of FF) {
        let FF = HF.spec,
          jF = FF && FF.plugin.domEventHandlers,
          oF = FF && FF.plugin.domEventObservers;
        if (jF)
          for (let vF in jF) {
            let FF = jF[vF];
            FF && pF(vF).handlers.push(CH(HF.value, FF))
          }
        if (oF)
          for (let vF in oF) {
            let FF = oF[vF];
            FF && pF(vF).observers.push(CH(HF.value, FF))
          }
      }
      for (let HF in yH) pF(HF).handlers.push(yH[HF]);
      for (let HF in JH) pF(HF).observers.push(JH[HF]);
      return jF
    }
    const gH = [{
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
      iH = "dthko",
      lH = [16, 17, 18, 20, 91, 92, 224, 225];

    function sH(FF) {
      return .7 * Math.max(0, FF) + 8
    }
    class ZH {
      constructor(FF, jF, pF, oF) {
        this.view = FF, this.startEvent = jF, this.style = pF, this.mustSelect = oF, this.scrollSpeed = {
          x: 0,
          y: 0
        }, this.scrolling = -1, this.lastEvent = jF, this.scrollParents = PF(FF.contentDOM), this.atoms = FF.state.facet(Hp).map((jF => jF(FF)));
        let vF = FF.contentDOM.ownerDocument;
        vF.addEventListener("mousemove", this.move = this.move.bind(this)), vF.addEventListener("mouseup", this.up = this.up.bind(this)), this.extend = jF.shiftKey, this.multiple = FF.state.facet(HF.p.allowMultipleSelections) && function(FF, jF) {
          let pF = FF.state.facet(Mj);
          return pF.length ? pF[0](jF) : OF.mac ? jF.metaKey : jF.ctrlKey
        }(FF, jF), this.dragging = !(! function(FF, jF) {
          let {
            main: pF
          } = FF.state.selection;
          if (pF.empty) return !1;
          let HF = nF(FF.root);
          if (!HF || 0 == HF.rangeCount) return !0;
          let oF = HF.getRangeAt(0).getClientRects();
          for (let vF = 0; vF < oF.length; vF++) {
            let FF = oF[vF];
            if (FF.left <= jF.clientX && FF.right >= jF.clientX && FF.top <= jF.clientY && FF.bottom >= jF.clientY) return !0
          }
          return !1
        }(FF, jF) || 1 != mH(jF)) && null
      }
      start(FF) {
        !1 === this.dragging && this.select(FF)
      }
      move(FF) {
        if (0 == FF.buttons) return this.destroy();
        if (this.dragging || null == this.dragging && (jF = this.startEvent, pF = FF, Math.max(Math.abs(jF.clientX - pF.clientX), Math.abs(jF.clientY - pF.clientY)) < 10)) return;
        var jF, pF;
        this.select(this.lastEvent = FF);
        let HF = 0,
          oF = 0,
          vF = 0,
          WF = 0,
          tF = this.view.win.innerWidth,
          KF = this.view.win.innerHeight;
        this.scrollParents.x && ({
          left: vF,
          right: tF
        } = this.scrollParents.x.getBoundingClientRect()), this.scrollParents.y && ({
          top: WF,
          bottom: KF
        } = this.scrollParents.y.getBoundingClientRect());
        let zF = tp(this.view);
        FF.clientX - zF.left <= vF + 6 ? HF = -sH(vF - FF.clientX) : FF.clientX + zF.right >= tF - 6 && (HF = sH(FF.clientX - tF)), FF.clientY - zF.top <= WF + 6 ? oF = -sH(WF - FF.clientY) : FF.clientY + zF.bottom >= KF - 6 && (oF = sH(FF.clientY - KF)), this.setScrollSpeed(HF, oF)
      }
      up(FF) {
        null == this.dragging && this.select(this.lastEvent), this.dragging || FF.preventDefault(), this.destroy()
      }
      destroy() {
        this.setScrollSpeed(0, 0);
        let FF = this.view.contentDOM.ownerDocument;
        FF.removeEventListener("mousemove", this.move), FF.removeEventListener("mouseup", this.up), this.view.inputState.mouseSelection = this.view.inputState.draggedContent = null
      }
      setScrollSpeed(FF, jF) {
        this.scrollSpeed = {
          x: FF,
          y: jF
        }, FF || jF ? this.scrolling < 0 && (this.scrolling = setInterval((() => this.scroll()), 50)) : this.scrolling > -1 && (clearInterval(this.scrolling), this.scrolling = -1)
      }
      scroll() {
        let {
          x: FF,
          y: jF
        } = this.scrollSpeed;
        FF && this.scrollParents.x && (this.scrollParents.x.scrollLeft += FF, FF = 0), jF && this.scrollParents.y && (this.scrollParents.y.scrollTop += jF, jF = 0), (FF || jF) && this.view.win.scrollBy(FF, jF), !1 === this.dragging && this.select(this.lastEvent)
      }
      select(FF) {
        let {
          view: jF
        } = this, pF = Sp(this.atoms, this.style.get(FF, this.extend, this.multiple));
        !this.mustSelect && pF.eq(jF.state.selection, !1 === this.dragging) || this.view.dispatch({
          selection: pF,
          userEvent: "select.pointer"
        }), this.mustSelect = !1
      }
      update(FF) {
        FF.transactions.some((FF => FF.isUserEvent("input.type"))) ? this.destroy() : this.style.update(FF) && setTimeout((() => this.select(this.lastEvent)), 20)
      }
    }
    const yH = Object.create(null),
      JH = Object.create(null),
      RH = OF.ie && OF.ie_version < 15 || OF.ios && OF.webkit_version < 604;

    function DH(FF, jF, pF) {
      for (let HF of FF.facet(jF)) pF = HF(pF, FF);
      return pF
    }

    function hH(FF, jF) {
      jF = DH(FF.state, Ej, jF);
      let pF, {
          state: oF
        } = FF,
        vF = 1,
        WF = oF.toText(jF),
        tF = WF.lines == oF.selection.TZ.length;
      if (null != MH && oF.selection.TZ.every((FF => FF.empty)) && MH == WF.toString()) {
        let FF = -1;
        pF = oF.changeByRange((pF => {
          let KF = oF.doc.lineAt(pF.from);
          if (KF.from == FF) return {
            range: pF
          };
          FF = KF.from;
          let zF = oF.toText((tF ? WF.line(vF++).text : jF) + oF.lineBreak);
          return {
            changes: {
              from: KF.from,
              insert: zF
            },
            range: HF.l.cursor(pF.from + zF.length)
          }
        }))
      } else pF = tF ? oF.changeByRange((FF => {
        let jF = WF.line(vF++);
        return {
          changes: {
            from: FF.from,
            to: FF.to,
            insert: jF.text
          },
          range: HF.l.cursor(FF.from + jF.length)
        }
      })) : oF.replaceSelection(WF);
      FF.dispatch(pF, {
        userEvent: "input.paste",
        scrollIntoView: !0
      })
    }

    function bH(FF, jF, pF, oF) {
      if (1 == oF) return HF.l.cursor(jF, pF);
      if (2 == oF) return function(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          oF = FF.charCategorizer(jF),
          vF = FF.doc.lineAt(jF),
          WF = jF - vF.from;
        if (0 == vF.length) return HF.l.cursor(jF);
        0 == WF ? pF = 1 : WF == vF.length && (pF = -1);
        let tF = WF,
          KF = WF;
        pF < 0 ? tF = (0, HF.W)(vF.text, WF, !1) : KF = (0, HF.W)(vF.text, WF);
        let zF = oF(vF.text.slice(tF, KF));
        for (; tF > 0;) {
          let FF = (0, HF.W)(vF.text, tF, !1);
          if (oF(vF.text.slice(FF, tF)) != zF) break;
          tF = FF
        }
        for (; KF < vF.length;) {
          let FF = (0, HF.W)(vF.text, KF);
          if (oF(vF.text.slice(KF, FF)) != zF) break;
          KF = FF
        }
        return HF.l.range(tF + vF.from, KF + vF.from)
      }(FF.state, jF, pF);
      {
        let oF = FF.docView.lineAt(jF, pF),
          vF = FF.state.doc.lineAt(oF ? oF.posAtEnd : jF),
          WF = oF ? oF.posAtStart : vF.from,
          tF = oF ? oF.posAtEnd : vF.to;
        return tF < FF.state.doc.length && tF == vF.to && tF++, HF.l.range(WF, tF)
      }
    }
    JH.scroll = FF => {
      FF.inputState.lastScrollTop = FF.scrollDOM.scrollTop, FF.inputState.lastScrollLeft = FF.scrollDOM.scrollLeft
    }, JH.wheel = JH.mousewheel = FF => {
      FF.inputState.lastWheelEvent = Date.now()
    }, yH.keydown = (FF, jF) => (FF.inputState.setSelectionOrigin("select"), 27 == jF.keyCode && 0 != FF.inputState.tabFocusMode && (FF.inputState.tabFocusMode = Date.now() + 2e3), !1), JH.touchstart = (FF, jF) => {
      let pF = FF.inputState,
        HF = jF.targetTouches[0];
      pF.lastTouchTime = Date.now(), HF && (pF.lastTouchX = HF.clientX, pF.lastTouchY = HF.clientY), pF.setSelectionOrigin("select.pointer")
    }, JH.touchmove = FF => {
      FF.inputState.setSelectionOrigin("select.pointer")
    }, yH.mousedown = (FF, jF) => {
      if (FF.observer.flush(), FF.inputState.lastTouchTime > Date.now() - 2e3) return !1;
      let pF = null;
      for (let HF of FF.state.facet(Lj))
        if (pF = HF(FF, jF), pF) break;
      if (pF || 0 != jF.button || (pF = function(FF, jF) {
          let pF = FF.posAndSideAtCoords({
              x: jF.clientX,
              y: jF.clientY
            }, !1),
            oF = mH(jF),
            vF = FF.state.selection;
          return {
            update(FF) {
              FF.docChanged && (pF.pos = FF.changes.mapPos(pF.pos), vF = vF.map(FF.changes))
            },
            get(jF, WF, tF) {
              let KF, zF = FF.posAndSideAtCoords({
                  x: jF.clientX,
                  y: jF.clientY
                }, !1),
                CF = bH(FF, zF.pos, zF.assoc, oF);
              if (pF.pos != zF.pos && !WF) {
                let jF = bH(FF, pF.pos, pF.assoc, oF),
                  vF = Math.min(jF.from, CF.from),
                  WF = Math.max(jF.to, CF.to);
                CF = vF < CF.from ? HF.l.range(vF, WF, CF.assoc) : HF.l.range(WF, vF, CF.assoc)
              }
              return WF ? vF.replaceRange(vF.main.extend(CF.from, CF.to, CF.assoc)) : tF && 1 == oF && vF.TZ.length > 1 && (KF = function(FF, jF) {
                for (let pF = 0; pF < FF.TZ.length; pF++) {
                  let {
                    from: oF,
                    to: vF
                  } = FF.TZ[pF];
                  if (oF <= jF && vF >= jF) return HF.l.create(FF.TZ.slice(0, pF).concat(FF.TZ.slice(pF + 1)), FF.mainIndex == pF ? 0 : FF.mainIndex - (FF.mainIndex > pF ? 1 : 0))
                }
                return null
              }(vF, zF.pos)) ? KF : tF ? vF.addRange(CF) : HF.l.create([CF])
            }
          }
        }(FF, jF)), pF) {
        let HF = !FF.hasFocus;
        FF.inputState.startMouseSelection(new ZH(FF, jF, pF, HF)), HF && FF.observer.ignore((() => {
          pj(FF.contentDOM);
          let jF = FF.root.activeElement;
          jF && !jF.contains(FF.contentDOM) && jF.blur()
        }));
        let oF = FF.inputState.mouseSelection;
        if (oF) return oF.start(jF), !1 === oF.dragging
      } else FF.inputState.setSelectionOrigin("select.pointer");
      return !1
    };
    const OH = OF.ie && OF.ie_version <= 11;
    let YH = null,
      XH = 0,
      QH = 0;

    function mH(FF) {
      if (!OH) return FF.detail;
      let jF = YH,
        pF = QH;
      return YH = FF, QH = Date.now(), XH = !jF || pF > Date.now() - 400 && Math.abs(jF.clientX - FF.clientX) < 2 && Math.abs(jF.clientY - FF.clientY) < 2 ? (XH + 1) % 3 : 1
    }

    function IH(FF, jF, pF, HF) {
      if (!(pF = DH(FF.state, Ej, pF))) return;
      let oF = FF.posAtCoords({
          x: jF.clientX,
          y: jF.clientY
        }, !1),
        {
          draggedContent: vF
        } = FF.inputState,
        WF = HF && vF && function(FF, jF) {
          let pF = FF.state.facet(Tj);
          return pF.length ? pF[0](jF) : OF.mac ? !jF.altKey : !jF.ctrlKey
        }(FF, jF) ? {
          from: vF.from,
          to: vF.to
        } : null,
        tF = {
          from: oF,
          insert: pF
        },
        KF = FF.state.changes(WF ? [WF, tF] : tF);
      FF.focus(), FF.dispatch({
        changes: KF,
        selection: {
          anchor: KF.mapPos(oF, -1),
          head: KF.mapPos(oF, 1)
        },
        userEvent: WF ? "move.drop" : "input.drop"
      }), FF.inputState.draggedContent = null
    }
    yH.dragstart = (FF, jF) => {
      let {
        selection: {
          main: pF
        }
      } = FF.state;
      if (jF.target.draggable) {
        let oF = FF.docView.tile.nearest(jF.target);
        if (oF && oF.isWidget()) {
          let FF = oF.posAtStart,
            jF = FF + oF.length;
          (FF >= pF.to || jF <= pF.from) && (pF = HF.l.range(FF, jF))
        }
      }
      let {
        inputState: oF
      } = FF;
      return oF.mouseSelection && (oF.mouseSelection.dragging = !0), oF.draggedContent = pF, jF.dataTransfer && (jF.dataTransfer.setData("Text", DH(FF.state, dj, FF.state.sliceDoc(pF.from, pF.to))), jF.dataTransfer.effectAllowed = "copyMove"), !1
    }, yH.dragend = FF => (FF.inputState.draggedContent = null, !1), yH.drop = (FF, jF) => {
      if (!jF.dataTransfer) return !1;
      if (FF.state.readOnly) return !0;
      let pF = jF.dataTransfer.files;
      if (pF && pF.length) {
        let HF = Array(pF.length),
          oF = 0,
          vF = () => {
            ++oF == pF.length && IH(FF, jF, HF.filter((FF => null != FF)).join(FF.state.lineBreak), !1)
          };
        for (let FF = 0; FF < pF.length; FF++) {
          let jF = new FileReader;
          jF.onerror = vF, jF.onload = () => {
            /[\x00-\x08\x0e-\x1f]{2}/.test(jF.result) || (HF[FF] = jF.result), vF()
          }, jF.readAsText(pF[FF])
        }
        return !0
      } {
        let pF = jF.dataTransfer.getData("Text");
        if (pF) return IH(FF, jF, pF, !0), !0
      }
      return !1
    }, yH.paste = (FF, jF) => {
      if (FF.state.readOnly) return !0;
      FF.observer.flush();
      let pF = RH ? null : jF.clipboardData;
      return pF ? (hH(FF, pF.getData("text/plain") || pF.getData("text/uri-list")), !0) : (function(FF) {
        let jF = FF.dom.parentNode;
        if (!jF) return;
        let pF = jF.appendChild(document.createElement("textarea"));
        pF.style.cssText = "position: fixed; left: -10000px; top: 10px", pF.focus(), setTimeout((() => {
          FF.focus(), pF.remove(), hH(FF, pF.value)
        }), 50)
      }(FF), !1)
    };
    let MH = null;
    yH.copy = yH.cut = (FF, jF) => {
      if (!AF(FF.contentDOM, FF.observer.selectionRange)) return !1;
      let {
        text: pF,
        TZ: HF,
        linewise: oF
      } = function(FF) {
        let jF = [],
          pF = [],
          HF = !1;
        for (let oF of FF.selection.TZ) oF.empty || (jF.push(FF.sliceDoc(oF.from, oF.to)), pF.push(oF));
        if (!jF.length) {
          let oF = -1;
          for (let {
              from: HF
            }
            of FF.selection.TZ) {
            let vF = FF.doc.lineAt(HF);
            vF.number > oF && (jF.push(vF.text), pF.push({
              from: vF.from,
              to: Math.min(FF.doc.length, vF.to + 1)
            })), oF = vF.number
          }
          HF = !0
        }
        return {
          text: DH(FF, dj, jF.join(FF.lineBreak)),
          TZ: pF,
          linewise: HF
        }
      }(FF.state);
      if (!pF && !oF) return !1;
      MH = oF ? pF : null, "cut" != jF.type || FF.state.readOnly || FF.dispatch({
        changes: HF,
        scrollIntoView: !0,
        userEvent: "delete.cut"
      });
      let vF = RH ? null : jF.clipboardData;
      return vF ? (vF.clearData(), vF.setData("text/plain", pF), !0) : (function(FF, jF) {
        let pF = FF.dom.parentNode;
        if (!pF) return;
        let HF = pF.appendChild(document.createElement("textarea"));
        HF.style.cssText = "position: fixed; left: -10000px; top: 10px", HF.value = jF, HF.focus(), HF.selectionEnd = jF.length, HF.selectionStart = 0, setTimeout((() => {
          HF.remove(), FF.focus()
        }), 50)
      }(FF, pF), !1)
    };
    const TH = HF.b.define();

    function LH(FF, jF) {
      let pF = [];
      for (let HF of FF.facet(Vj)) {
        let oF = HF(FF, jF);
        oF && pF.push(oF)
      }
      return pF.length ? FF.update({
        effects: pF,
        annotations: TH.of(!0)
      }) : null
    }

    function xH(FF) {
      setTimeout((() => {
        let jF = FF.hasFocus;
        if (jF != FF.inputState.notifiedFocused) {
          let pF = LH(FF.state, jF);
          pF ? FF.dispatch(pF) : FF.update([])
        }
      }), 10)
    }
    JH.focus = FF => {
      FF.inputState.lastFocusTime = Date.now(), FF.scrollDOM.scrollTop || !FF.inputState.lastScrollTop && !FF.inputState.lastScrollLeft || (FF.scrollDOM.scrollTop = FF.inputState.lastScrollTop, FF.scrollDOM.scrollLeft = FF.inputState.lastScrollLeft), xH(FF)
    }, JH.blur = FF => {
      FF.observer.clearSelectionRange(), xH(FF)
    }, JH.compositionstart = JH.compositionupdate = FF => {
      FF.observer.editContext || (null == FF.inputState.compositionFirstChange && (FF.inputState.compositionFirstChange = !0), FF.inputState.composing < 0 && (FF.inputState.composing = 0))
    }, JH.compositionend = FF => {
      FF.observer.editContext || (FF.inputState.composing = -1, FF.inputState.compositionEndedAt = Date.now(), FF.inputState.compositionPendingKey = !0, FF.inputState.compositionPendingChange = FF.observer.pendingRecords().length > 0, FF.inputState.compositionFirstChange = null, OF.chrome && OF.android ? FF.observer.flushSoon() : FF.inputState.compositionPendingChange ? Promise.resolve().then((() => FF.observer.flush())) : setTimeout((() => {
        FF.inputState.composing < 0 && FF.docView.hasComposition && FF.update([])
      }), 50))
    }, JH.contextmenu = FF => {
      FF.inputState.lastContextMenu = Date.now()
    }, yH.beforeinput = (FF, jF) => {
      var pF, HF;
      if ("insertText" != jF.inputType && "insertCompositionText" != jF.inputType || (FF.inputState.insertingText = jF.data, FF.inputState.insertingTextAt = Date.now()), "insertReplacementText" == jF.inputType && FF.observer.editContext) {
        let HF = null === (pF = jF.dataTransfer) || void 0 === pF ? void 0 : pF.getData("text/plain"),
          oF = jF.getTargetRanges();
        if (HF && oF.length) {
          let jF = oF[0],
            pF = FF.posAtDOM(jF.startContainer, jF.startOffset),
            vF = FF.posAtDOM(jF.endContainer, jF.endOffset);
          return WH(FF, {
            from: pF,
            to: vF,
            insert: FF.state.toText(HF)
          }, null), !0
        }
      }
      let oF;
      if (OF.chrome && OF.android && (oF = gH.find((FF => FF.inputType == jF.inputType))) && (FF.observer.delayAndroidKey(oF.key, oF.keyCode), "Backspace" == oF.key || "Delete" == oF.key)) {
        let jF = (null === (HF = window.visualViewport) || void 0 === HF ? void 0 : HF.height) || 0;
        setTimeout((() => {
          var pF;
          ((null === (pF = window.visualViewport) || void 0 === pF ? void 0 : pF.height) || 0) > jF + 10 && FF.hasFocus && (FF.contentDOM.blur(), FF.focus())
        }), 100)
      }
      return OF.ios && "deleteContentForward" == jF.inputType && FF.observer.flushSoon(), OF.safari && "insertText" == jF.inputType && FF.inputState.composing >= 0 && setTimeout((() => JH.compositionend(FF, jF)), 20), !1
    };
    const fH = new Set;
    const aH = ["pre-wrap", "normal", "pre-line", "break-spaces"];
    let VH = !1;

    function EH() {
      VH = !1
    }
    class dH {
      constructor(FF) {
        this.lineWrapping = FF, this.doc = HF.J.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
      }
      heightForGap(FF, jF) {
        let pF = this.doc.lineAt(jF).number - this.doc.lineAt(FF).number + 1;
        return this.lineWrapping && (pF += Math.max(0, Math.ceil((jF - FF - pF * this.lineLength * .5) / this.lineLength))), this.lineHeight * pF
      }
      heightForLine(FF) {
        if (!this.lineWrapping) return this.lineHeight;
        return (1 + Math.max(0, Math.ceil((FF - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight
      }
      setDoc(FF) {
        return this.doc = FF, this
      }
      mustRefreshForWrapping(FF) {
        return aH.indexOf(FF) > -1 != this.lineWrapping
      }
      mustRefreshForHeights(FF) {
        let jF = !1;
        for (let pF = 0; pF < FF.length; pF++) {
          let HF = FF[pF];
          HF < 0 ? pF++ : this.heightSamples[Math.floor(10 * HF)] || (jF = !0, this.heightSamples[Math.floor(10 * HF)] = !0)
        }
        return jF
      }
      refresh(FF, jF, pF, HF, oF, vF) {
        let WF = aH.indexOf(FF) > -1,
          tF = Math.abs(jF - this.lineHeight) > .3 || this.lineWrapping != WF || Math.abs(pF - this.charWidth) > .1;
        if (this.lineWrapping = WF, this.lineHeight = jF, this.charWidth = pF, this.textHeight = HF, this.lineLength = oF, tF) {
          this.heightSamples = {};
          for (let FF = 0; FF < vF.length; FF++) {
            let jF = vF[FF];
            jF < 0 ? FF++ : this.heightSamples[Math.floor(10 * jF)] = !0
          }
        }
        return tF
      }
    }
    class nH {
      constructor(FF, jF) {
        this.from = FF, this.heights = jF, this.index = 0
      }
      get more() {
        return this.index < this.heights.length
      }
    }
    class BH {
      constructor(FF, jF, pF, HF, oF) {
        this.from = FF, this.length = jF, this.top = pF, this.height = HF, this._content = oF
      }
      get type() {
        return "number" == typeof this._content ? TF.Text : Array.isArray(this._content) ? this._content : this._content.type
      }
      get to() {
        return this.from + this.length
      }
      get bottom() {
        return this.top + this.height
      }
      get widget() {
        return this._content instanceof aF ? this._content.widget : null
      }
      get widgetLineBreaks() {
        return "number" == typeof this._content ? this._content : 0
      }
      join(FF) {
        let jF = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(FF._content) ? FF._content : [FF]);
        return new BH(this.from, this.length + FF.length, this.top, this.height + FF.height, jF)
      }
    }
    var AH = function(FF) {
      return FF[FF.ByPos = 0] = "ByPos", FF[FF.ByHeight = 1] = "ByHeight", FF[FF.ByPosNoHeight = 2] = "ByPosNoHeight", FF
    }(AH || (AH = {}));
    const UH = .001;
    class eH {
      constructor(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.length = FF, this.height = jF, this.flags = pF
      }
      get outdated() {
        return (2 & this.flags) > 0
      }
      set outdated(FF) {
        this.flags = (FF ? 2 : 0) | -3 & this.flags
      }
      setHeight(FF) {
        this.height != FF && (Math.abs(this.height - FF) > UH && (VH = !0), this.height = FF)
      }
      replace(FF, jF, pF) {
        return eH.of(pF)
      }
      decomposeLeft(FF, jF) {
        jF.push(this)
      }
      decomposeRight(FF, jF) {
        jF.push(this)
      }
      applyChanges(FF, jF, pF, HF) {
        let oF = this,
          vF = pF.doc;
        for (let WF = HF.length - 1; WF >= 0; WF--) {
          let {
            fromA: tF,
            toA: KF,
            fromB: zF,
            toB: CF
          } = HF[WF], qF = oF.lineAt(tF, AH.ByPosNoHeight, pF.setDoc(jF), 0, 0), gF = qF.to >= KF ? qF : oF.lineAt(KF, AH.ByPosNoHeight, pF, 0, 0);
          for (CF += gF.to - KF, KF = gF.to; WF > 0 && qF.from <= HF[WF - 1].toA;) tF = HF[WF - 1].fromA, zF = HF[WF - 1].fromB, WF--, tF < qF.from && (qF = oF.lineAt(tF, AH.ByPosNoHeight, pF, 0, 0));
          zF += qF.from - tF, tF = qF.from;
          let iF = PH.build(pF.setDoc(vF), FF, zF, CF);
          oF = GH(oF, oF.replace(tF, KF, iF))
        }
        return oF.updateHeight(pF, 0)
      }
      static empty() {
        return new cH(0, 0, 0)
      }
      static of (FF) {
        if (1 == FF.length) return FF[0];
        let jF = 0,
          pF = FF.length,
          HF = 0,
          oF = 0;
        for (;;)
          if (jF == pF)
            if (HF > 2 * oF) {
              let oF = FF[jF - 1];
              oF.break ? FF.splice(--jF, 1, oF.left, null, oF.right) : FF.splice(--jF, 1, oF.left, oF.right), pF += 1 + oF.break, HF -= oF.size
            } else {
              if (!(oF > 2 * HF)) break;
              {
                let jF = FF[pF];
                jF.break ? FF.splice(pF, 1, jF.left, null, jF.right) : FF.splice(pF, 1, jF.left, jF.right), pF += 2 + jF.break, oF -= jF.size
              }
            }
        else if (HF < oF) {
          let pF = FF[jF++];
          pF && (HF += pF.size)
        } else {
          let jF = FF[--pF];
          jF && (oF += jF.size)
        }
        let vF = 0;
        return null == FF[jF - 1] ? (vF = 1, jF--) : null == FF[jF] && (vF = 1, pF++), new rH(eH.of(FF.slice(0, jF)), vF, eH.of(FF.slice(pF)))
      }
    }

    function GH(FF, jF) {
      return FF == jF ? FF : (FF.constructor != jF.constructor && (VH = !0), jF)
    }
    eH.prototype.size = 1;
    const SH = LF.replace({});
    class wH extends eH {
      constructor(FF, jF, pF) {
        super(FF, jF), this.deco = pF, this.spaceAbove = 0
      }
      mainBlock(FF, jF) {
        return new BH(jF, this.length, FF + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0)
      }
      blockAt(FF, jF, pF, HF) {
        return this.spaceAbove && FF < pF + this.spaceAbove ? new BH(HF, 0, pF, this.spaceAbove, SH) : this.mainBlock(pF, HF)
      }
      lineAt(FF, jF, pF, HF, oF) {
        let vF = this.mainBlock(HF, oF);
        return this.spaceAbove ? this.blockAt(0, pF, HF, oF).join(vF) : vF
      }
      forEachLine(FF, jF, pF, HF, oF, vF) {
        FF <= oF + this.length && jF >= oF && vF(this.lineAt(0, AH.ByPos, pF, HF, oF))
      }
      setMeasuredHeight(FF) {
        let jF = FF.heights[FF.index++];
        jF < 0 ? (this.spaceAbove = -jF, jF = FF.heights[FF.index++]) : this.spaceAbove = 0, this.setHeight(jF)
      }
      updateHeight(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          pF = arguments.length > 3 ? arguments[3] : void 0;
        return pF && pF.from <= jF && pF.more && this.setMeasuredHeight(pF), this.outdated = !1, this
      }
      toString() {
        return `block(${this.length})`
      }
    }
    class cH extends wH {
      constructor(FF, jF, pF) {
        super(FF, jF, null), this.collapsed = 0, this.widgetHeight = 0, this.breaks = 0, this.spaceAbove = pF
      }
      mainBlock(FF, jF) {
        return new BH(jF, this.length, FF + this.spaceAbove, this.height - this.spaceAbove, this.breaks)
      }
      replace(FF, jF, pF) {
        let HF = pF[0];
        return 1 == pF.length && (HF instanceof cH || HF instanceof uH && 4 & HF.flags) && Math.abs(this.length - HF.length) < 10 ? (HF instanceof uH ? HF = new cH(HF.length, this.height, this.spaceAbove) : HF.height = this.height, this.outdated || (HF.outdated = !1), HF) : eH.of(pF)
      }
      updateHeight(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          HF = arguments.length > 3 ? arguments[3] : void 0;
        return HF && HF.from <= jF && HF.more ? this.setMeasuredHeight(HF) : (pF || this.outdated) && (this.spaceAbove = 0, this.setHeight(Math.max(this.widgetHeight, FF.heightForLine(this.length - this.collapsed)) + this.breaks * FF.lineHeight)), this.outdated = !1, this
      }
      toString() {
        return `line(${this.length}${this.collapsed?-this.collapsed:""}${this.widgetHeight?":"+this.widgetHeight:""})`
      }
    }
    class uH extends eH {
      constructor(FF) {
        super(FF, 0)
      }
      heightMetrics(FF, jF) {
        let pF, HF = FF.doc.lineAt(jF).number,
          oF = FF.doc.lineAt(jF + this.length).number,
          vF = oF - HF + 1,
          WF = 0;
        if (FF.lineWrapping) {
          let jF = Math.min(this.height, FF.lineHeight * vF);
          pF = jF / vF, this.length > vF + 1 && (WF = (this.height - jF) / (this.length - vF - 1))
        } else pF = this.height / vF;
        return {
          firstLine: HF,
          lastLine: oF,
          perLine: pF,
          perChar: WF
        }
      }
      blockAt(FF, jF, pF, HF) {
        let {
          firstLine: oF,
          lastLine: vF,
          perLine: WF,
          perChar: tF
        } = this.heightMetrics(jF, HF);
        if (jF.lineWrapping) {
          let oF = HF + (FF < jF.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (FF - pF) / this.height)) * this.length)),
            vF = jF.doc.lineAt(oF),
            KF = WF + vF.length * tF,
            zF = Math.max(pF, FF - KF / 2);
          return new BH(vF.from, vF.length, zF, KF, 0)
        } {
          let HF = Math.max(0, Math.min(vF - oF, Math.floor((FF - pF) / WF))),
            {
              from: tF,
              length: KF
            } = jF.doc.line(oF + HF);
          return new BH(tF, KF, pF + WF * HF, WF, 0)
        }
      }
      lineAt(FF, jF, pF, HF, oF) {
        if (jF == AH.ByHeight) return this.blockAt(FF, pF, HF, oF);
        if (jF == AH.ByPosNoHeight) {
          let {
            from: jF,
            to: HF
          } = pF.doc.lineAt(FF);
          return new BH(jF, HF - jF, 0, 0, 0)
        }
        let {
          firstLine: vF,
          perLine: WF,
          perChar: tF
        } = this.heightMetrics(pF, oF), KF = pF.doc.lineAt(FF), zF = WF + KF.length * tF, CF = KF.number - vF, qF = HF + WF * CF + tF * (KF.from - oF - CF);
        return new BH(KF.from, KF.length, Math.max(HF, Math.min(qF, HF + this.height - zF)), zF, 0)
      }
      forEachLine(FF, jF, pF, HF, oF, vF) {
        FF = Math.max(FF, oF), jF = Math.min(jF, oF + this.length);
        let {
          firstLine: WF,
          perLine: tF,
          perChar: KF
        } = this.heightMetrics(pF, oF);
        for (let zF = FF, CF = HF; zF <= jF;) {
          let jF = pF.doc.lineAt(zF);
          if (zF == FF) {
            let pF = jF.number - WF;
            CF += tF * pF + KF * (FF - oF - pF)
          }
          let HF = tF + KF * jF.length;
          vF(new BH(jF.from, jF.length, CF, HF, 0)), CF += HF, zF = jF.to + 1
        }
      }
      replace(FF, jF, pF) {
        let HF = this.length - jF;
        if (HF > 0) {
          let FF = pF[pF.length - 1];
          FF instanceof uH ? pF[pF.length - 1] = new uH(FF.length + HF) : pF.push(null, new uH(HF - 1))
        }
        if (FF > 0) {
          let jF = pF[0];
          jF instanceof uH ? pF[0] = new uH(FF + jF.length) : pF.unshift(new uH(FF - 1), null)
        }
        return eH.of(pF)
      }
      decomposeLeft(FF, jF) {
        jF.push(new uH(FF - 1), null)
      }
      decomposeRight(FF, jF) {
        jF.push(null, new uH(this.length - FF - 1))
      }
      updateHeight(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          HF = arguments.length > 3 ? arguments[3] : void 0,
          oF = jF + this.length;
        if (HF && HF.from <= jF + this.length && HF.more) {
          let pF = [],
            vF = Math.max(jF, HF.from),
            WF = -1;
          for (HF.from > jF && pF.push(new uH(HF.from - jF - 1).updateHeight(FF, jF)); vF <= oF && HF.more;) {
            let jF = FF.doc.lineAt(vF).length;
            pF.length && pF.push(null);
            let oF = HF.heights[HF.index++],
              tF = 0;
            oF < 0 && (tF = -oF, oF = HF.heights[HF.index++]), -1 == WF ? WF = oF : Math.abs(oF - WF) >= UH && (WF = -2);
            let KF = new cH(jF, oF, tF);
            KF.outdated = !1, pF.push(KF), vF += jF + 1
          }
          vF <= oF && pF.push(null, new uH(oF - vF).updateHeight(FF, vF));
          let tF = eH.of(pF);
          return (WF < 0 || Math.abs(tF.height - this.height) >= UH || Math.abs(WF - this.heightMetrics(FF, jF).perLine) >= UH) && (VH = !0), GH(this, tF)
        }
        return (pF || this.outdated) && (this.setHeight(FF.heightForGap(jF, jF + this.length)), this.outdated = !1), this
      }
      toString() {
        return `gap(${this.length})`
      }
    }
    class rH extends eH {
      constructor(FF, jF, pF) {
        super(FF.length + jF + pF.length, FF.height + pF.height, jF | (FF.outdated || pF.outdated ? 2 : 0)), this.left = FF, this.right = pF, this.size = FF.size + pF.size
      }
      get break() {
        return 1 & this.flags
      }
      blockAt(FF, jF, pF, HF) {
        let oF = pF + this.left.height;
        return FF < oF ? this.left.blockAt(FF, jF, pF, HF) : this.right.blockAt(FF, jF, oF, HF + this.left.length + this.break)
      }
      lineAt(FF, jF, pF, HF, oF) {
        let vF = HF + this.left.height,
          WF = oF + this.left.length + this.break,
          tF = jF == AH.ByHeight ? FF < vF : FF < WF,
          KF = tF ? this.left.lineAt(FF, jF, pF, HF, oF) : this.right.lineAt(FF, jF, pF, vF, WF);
        if (this.break || (tF ? KF.to < WF : KF.from > WF)) return KF;
        let zF = jF == AH.ByPosNoHeight ? AH.ByPosNoHeight : AH.ByPos;
        return tF ? KF.join(this.right.lineAt(WF, zF, pF, vF, WF)) : this.left.lineAt(WF, zF, pF, HF, oF).join(KF)
      }
      forEachLine(FF, jF, pF, HF, oF, vF) {
        let WF = HF + this.left.height,
          tF = oF + this.left.length + this.break;
        if (this.break) FF < tF && this.left.forEachLine(FF, jF, pF, HF, oF, vF), jF >= tF && this.right.forEachLine(FF, jF, pF, WF, tF, vF);
        else {
          let KF = this.lineAt(tF, AH.ByPos, pF, HF, oF);
          FF < KF.from && this.left.forEachLine(FF, KF.from - 1, pF, HF, oF, vF), KF.to >= FF && KF.from <= jF && vF(KF), jF > KF.to && this.right.forEachLine(KF.to + 1, jF, pF, WF, tF, vF)
        }
      }
      replace(FF, jF, pF) {
        let HF = this.left.length + this.break;
        if (jF < HF) return this.balanced(this.left.replace(FF, jF, pF), this.right);
        if (FF > this.left.length) return this.balanced(this.left, this.right.replace(FF - HF, jF - HF, pF));
        let oF = [];
        FF > 0 && this.decomposeLeft(FF, oF);
        let vF = oF.length;
        for (let WF of pF) oF.push(WF);
        if (FF > 0 && kH(oF, vF - 1), jF < this.length) {
          let FF = oF.length;
          this.decomposeRight(jF, oF), kH(oF, FF)
        }
        return eH.of(oF)
      }
      decomposeLeft(FF, jF) {
        let pF = this.left.length;
        if (FF <= pF) return this.left.decomposeLeft(FF, jF);
        jF.push(this.left), this.break && (pF++, FF >= pF && jF.push(null)), FF > pF && this.right.decomposeLeft(FF - pF, jF)
      }
      decomposeRight(FF, jF) {
        let pF = this.left.length,
          HF = pF + this.break;
        if (FF >= HF) return this.right.decomposeRight(FF - HF, jF);
        FF < pF && this.left.decomposeRight(FF, jF), this.break && FF < HF && jF.push(null), jF.push(this.right)
      }
      balanced(FF, jF) {
        return FF.size > 2 * jF.size || jF.size > 2 * FF.size ? eH.of(this.break ? [FF, null, jF] : [FF, jF]) : (this.left = GH(this.left, FF), this.right = GH(this.right, jF), this.setHeight(FF.height + jF.height), this.outdated = FF.outdated || jF.outdated, this.size = FF.size + jF.size, this.length = FF.length + this.break+jF.length, this)
      }
      updateHeight(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          HF = arguments.length > 3 ? arguments[3] : void 0,
          {
            left: oF,
            right: vF
          } = this,
          WF = jF + oF.length + this.break,
          tF = null;
        return HF && HF.from <= jF + oF.length && HF.more ? tF = oF = oF.updateHeight(FF, jF, pF, HF) : oF.updateHeight(FF, jF, pF), HF && HF.from <= WF + vF.length && HF.more ? tF = vF = vF.updateHeight(FF, WF, pF, HF) : vF.updateHeight(FF, WF, pF), tF ? this.balanced(oF, vF) : (this.height = this.left.height + this.right.height, this.outdated = !1, this)
      }
      toString() {
        return this.left + (this.break ? " " : "-") + this.right
      }
    }

    function kH(FF, jF) {
      let pF, HF;
      null == FF[jF] && (pF = FF[jF - 1]) instanceof uH && (HF = FF[jF + 1]) instanceof uH && FF.splice(jF - 1, 3, new uH(pF.length + 1 + HF.length))
    }
    class PH {
      constructor(FF, jF) {
        this.pos = FF, this.oracle = jF, this.nodes = [], this.lineStart = -1, this.lineEnd = -1, this.covering = null, this.writtenTo = FF
      }
      get isCovered() {
        return this.covering && this.nodes[this.nodes.length - 1] == this.covering
      }
      span(FF, jF) {
        if (this.lineStart > -1) {
          let FF = Math.min(jF, this.lineEnd),
            pF = this.nodes[this.nodes.length - 1];
          pF instanceof cH ? pF.length += FF - this.pos : (FF > this.pos || !this.isCovered) && this.nodes.push(new cH(FF - this.pos, -1, 0)), this.writtenTo = FF, jF > FF && (this.nodes.push(null), this.writtenTo++, this.lineStart = -1)
        }
        this.pos = jF
      }
      point(FF, jF, pF) {
        if (FF < jF || pF.heightRelevant) {
          let HF = pF.widget ? pF.widget.estimatedHeight : 0,
            oF = pF.widget ? pF.widget.lineBreaks : 0;
          HF < 0 && (HF = this.oracle.lineHeight);
          let vF = jF - FF;
          pF.block ? this.lHF(new wH(vF, HF, pF)) : (vF || oF || HF >= 5) && this.addLineDeco(HF, oF, vF)
        } else jF > FF && this.span(FF, jF);
        this.lineEnd > -1 && this.lineEnd < this.pos && (this.lineEnd = this.oracle.doc.lineAt(this.pos).to)
      }
      enterLine() {
        if (this.lineStart > -1) return;
        let {
          from: FF,
          to: jF
        } = this.oracle.doc.lineAt(this.pos);
        this.lineStart = FF, this.lineEnd = jF, this.writtenTo < FF && ((this.writtenTo < FF - 1 || null == this.nodes[this.nodes.length - 1]) && this.nodes.push(this.blankContent(this.writtenTo, FF - 1)), this.nodes.push(null)), this.pos > FF && this.nodes.push(new cH(this.pos - FF, -1, 0)), this.writtenTo = this.pos
      }
      blankContent(FF, jF) {
        let pF = new uH(jF - FF);
        return this.oracle.doc.lineAt(FF).to == jF && (pF.flags |= 4), pF
      }
      ensureLine() {
        this.enterLine();
        let FF = this.nodes.length ? this.nodes[this.nodes.length - 1] : null;
        if (FF instanceof cH) return FF;
        let jF = new cH(0, -1, 0);
        return this.nodes.push(jF), jF
      }
      lHF(FF) {
        this.enterLine();
        let jF = FF.deco;
        jF && jF.startSide > 0 && !this.isCovered && this.ensureLine(), this.nodes.push(FF), this.writtenTo = this.pos = this.pos + FF.length, jF && jF.endSide > 0 && (this.covering = FF)
      }
      addLineDeco(FF, jF, pF) {
        let HF = this.ensureLine();
        HF.length += pF, HF.collapsed += pF, HF.widgetHeight = Math.max(HF.widgetHeight, FF), HF.breaks += jF, this.writtenTo = this.pos = this.pos + pF
      }
      finish(FF) {
        let jF = 0 == this.nodes.length ? null : this.nodes[this.nodes.length - 1];
        !(this.lineStart > -1) || jF instanceof cH || this.isCovered ? (this.writtenTo < this.pos || null == jF) && this.nodes.push(this.blankContent(this.writtenTo, this.pos)) : this.nodes.push(new cH(0, -1, 0));
        let pF = FF;
        for (let HF of this.nodes) HF instanceof cH && HF.updateHeight(this.oracle, pF), pF += HF ? HF.length : 1;
        return this.nodes
      }
      static build(FF, jF, pF, oF) {
        let vF = new PH(pF, FF);
        return HF.y.spans(jF, pF, oF, vF, 0), vF.finish(pF)
      }
    }
    class NH {
      constructor() {
        this.changes = []
      }
      compareRange() {}
      comparePoint(FF, jF, pF, HF) {
        (FF < jF || pF && pF.heightRelevant || HF && HF.heightRelevant) && EF(FF, jF, this.changes, 5)
      }
    }

    function Fo(FF, jF) {
      let pF = FF.getBoundingClientRect(),
        HF = FF.ownerDocument,
        oF = HF.defaultView || window,
        vF = Math.max(0, pF.left),
        WF = Math.min(oF.innerWidth, pF.right),
        tF = Math.max(0, pF.top),
        KF = Math.min(oF.innerHeight, pF.bottom);
      for (let zF = FF.parentNode; zF && zF != HF.body;)
        if (1 == zF.nodeType) {
          let jF = zF,
            pF = window.getComputedStyle(jF);
          if ((jF.scrollHeight > jF.clientHeight || jF.scrollWidth > jF.clientWidth) && "visible" != pF.overflow) {
            let pF = jF.getBoundingClientRect();
            vF = Math.max(vF, pF.left), WF = Math.min(WF, pF.right), tF = Math.max(tF, pF.top), KF = Math.min(zF == FF.parentNode ? oF.innerHeight : KF, pF.bottom)
          }
          zF = "absolute" == pF.position || "fixed" == pF.position ? jF.offsetParent : jF.parentNode
        } else {
          if (11 != zF.nodeType) break;
          zF = zF.host
        } return {
        left: vF - pF.left,
        right: Math.max(vF, WF) - pF.left,
        top: tF - (pF.top + jF),
        bottom: Math.max(tF, KF) - (pF.top + jF)
      }
    }

    function jo(FF, jF) {
      let pF = FF.getBoundingClientRect();
      return {
        left: 0,
        right: pF.right - pF.left,
        top: jF,
        bottom: pF.bottom - (pF.top + jF)
      }
    }
    class po {
      constructor(FF, jF, pF, HF) {
        this.from = FF, this.to = jF, this.size = pF, this.displaySize = HF
      }
      static same(FF, jF) {
        if (FF.length != jF.length) return !1;
        for (let pF = 0; pF < FF.length; pF++) {
          let HF = FF[pF],
            oF = jF[pF];
          if (HF.from != oF.from || HF.to != oF.to || HF.size != oF.size) return !1
        }
        return !0
      }
      draw(FF, jF) {
        return LF.replace({
          widget: new Ho(this.displaySize * (jF ? FF.scaleY : FF.scaleX), jF)
        }).range(this.from, this.to)
      }
    }
    class Ho extends MF {
      constructor(FF, jF) {
        super(), this.size = FF, this.vertical = jF
      }
      eq(FF) {
        return FF.size == this.size && FF.vertical == this.vertical
      }
      toDOM() {
        let FF = document.createElement("div");
        return this.vertical ? FF.style.height = this.size + "px" : (FF.style.width = this.size + "px", FF.style.height = "2px", FF.style.display = "inline-block"), FF
      }
      get estimatedHeight() {
        return this.vertical ? this.size : -1
      }
    }
    class oo {
      constructor(FF, jF) {
        this.view = FF, this.state = jF, this.pixelViewport = {
          left: 0,
          right: window.innerWidth,
          top: 0,
          bottom: 0
        }, this.inView = !0, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scaleX = 1, this.scaleY = 1, this.scrollOffset = 0, this.scrolledToBottom = !1, this.scrollAnchorPos = 0, this.scrollAnchorHeight = -1, this.scaler = Ko, this.scrollTarget = null, this.printing = !1, this.mustMeasureContent = !0, this.defaultTextDirection = zj.LTR, this.GjF = [], this.mustEnforceCursorAssoc = !1;
        let pF = jF.facet(Nj).some((FF => "function" != typeof FF && "cm-lineWrapping" == FF.class));
        this.heightOracle = new dH(pF), this.stateDeco = zo(jF), this.heightMap = eH.empty().applyChanges(this.stateDeco, HF.J.empty, this.heightOracle.setDoc(jF.doc), [new zp(0, 0, 0, jF.doc.length)]);
        for (let HF = 0; HF < 2 && (this.viewport = this.getViewport(0, null), this.updateForViewport()); HF++);
        this.updateViewportLines(), this.lineGaps = this.ensureLineGaps([]), this.lineGapDeco = LF.set(this.lineGaps.map((FF => FF.draw(this, !1)))), this.scrollParent = FF.scrollDOM, this.computeVisibleRanges()
      }
      updateForViewport() {
        let FF = [this.viewport],
          {
            main: jF
          } = this.state.selection;
        for (let pF = 0; pF <= 1; pF++) {
          let HF = pF ? jF.head : jF.anchor;
          if (!FF.some((FF => {
              let {
                from: jF,
                to: pF
              } = FF;
              return HF >= jF && HF <= pF
            }))) {
            let {
              from: jF,
              to: pF
            } = this.lineBlockAt(HF);
            FF.push(new vo(jF, pF))
          }
        }
        return this.viewports = FF.sort(((FF, jF) => FF.from - jF.from)), this.updateScaler()
      }
      updateScaler() {
        let FF = this.scaler;
        return this.scaler = this.heightMap.height <= 7e6 ? Ko : new Co(this.heightOracle, this.heightMap, this.viewports), FF.eq(this.scaler) ? 0 : 2
      }
      updateViewportLines() {
        this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (FF => {
          this.viewportLines.push(qo(FF, this.scaler))
        }))
      }
      update(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.state = FF.state;
        let pF = this.stateDeco;
        this.stateDeco = zo(this.state);
        let oF = FF.changedRanges,
          vF = zp.extendWithRanges(oF, function(FF, jF, pF) {
            let oF = new NH;
            return HF.y.compare(FF, jF, pF, oF, 0), oF.changes
          }(pF, this.stateDeco, FF ? FF.changes : HF.ChangeSet.empty(this.state.doc.length))),
          WF = this.heightMap.height,
          tF = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollOffset);
        EH(), this.heightMap = this.heightMap.applyChanges(this.stateDeco, FF.startState.doc, this.heightOracle.setDoc(this.state.doc), vF), (this.heightMap.height != WF || VH) && (FF.flags |= 2), tF ? (this.scrollAnchorPos = FF.changes.mapPos(tF.from, -1), this.scrollAnchorHeight = tF.top) : (this.scrollAnchorPos = -1, this.scrollAnchorHeight = WF);
        let KF = vF.length ? this.mapViewport(this.viewport, FF.changes) : this.viewport;
        (jF && (jF.range.head < KF.from || jF.range.head > KF.to) || !this.viewportIsAppropriate(KF)) && (KF = this.getViewport(0, jF));
        let zF = KF.from != this.viewport.from || KF.to != this.viewport.to;
        this.viewport = KF, FF.flags |= this.updateForViewport(), (zF || !FF.changes.empty || 2 & FF.flags) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps, FF.changes))), FF.flags |= this.computeVisibleRanges(FF.changes), jF && (this.scrollTarget = jF), !this.mustEnforceCursorAssoc && (FF.selectionSet || FF.focusChanged) && FF.view.lineWrapping && FF.state.selection.main.empty && FF.state.selection.main.assoc && !FF.state.facet(Bj) && (this.mustEnforceCursorAssoc = !0)
      }
      measure() {
        let {
          view: FF
        } = this, jF = FF.contentDOM, pF = window.getComputedStyle(jF), oF = this.heightOracle, vF = pF.whiteSpace;
        this.defaultTextDirection = "rtl" == pF.direction ? zj.RTL : zj.LTR;
        let WF = this.heightOracle.mustRefreshForWrapping(vF) || "refresh" === this.mustMeasureContent,
          tF = jF.getBoundingClientRect(),
          KF = WF || this.mustMeasureContent || this.contentDOMHeight != tF.height;
        this.contentDOMHeight = tF.height, this.mustMeasureContent = !1;
        let zF = 0,
          CF = 0;
        if (tF.width && tF.height) {
          let {
            scaleX: FF,
            scaleY: pF
          } = kF(jF, tF);
          (FF > .005 && Math.abs(this.scaleX - FF) > .005 || pF > .005 && Math.abs(this.scaleY - pF) > .005) && (this.scaleX = FF, this.scaleY = pF, zF |= 16, WF = KF = !0)
        }
        let qF = (parseInt(pF.paddingTop) || 0) * this.scaleY,
          gF = (parseInt(pF.paddingBottom) || 0) * this.scaleY;
        this.paddingTop == qF && this.paddingBottom == gF || (this.paddingTop = qF, this.paddingBottom = gF, zF |= 18), this.editorWidth != FF.scrollDOM.clientWidth && (oF.lineWrapping && (KF = !0), this.editorWidth = FF.scrollDOM.clientWidth, zF |= 16);
        let iF = PF(this.view.contentDOM, !1).y;
        iF != this.scrollParent && (this.scrollParent = iF, this.scrollAnchorHeight = -1, this.scrollOffset = 0);
        let lF = this.getScrollOffset();
        this.scrollOffset != lF && (this.scrollAnchorHeight = -1, this.scrollOffset = lF), this.scrolledToBottom = vj(this.scrollParent || FF.win);
        let sF = (this.printing ? jo : Fo)(jF, this.paddingTop),
          ZF = sF.top - this.pixelViewport.top,
          yF = sF.bottom - this.pixelViewport.bottom;
        this.pixelViewport = sF;
        let JF = this.pixelViewport.bottom > this.pixelViewport.top && this.pixelViewport.right > this.pixelViewport.left;
        if (JF != this.inView && (this.inView = JF, JF && (KF = !0)), !this.inView && !this.scrollTarget && ! function(FF) {
            let jF = FF.getBoundingClientRect(),
              pF = FF.ownerDocument.defaultView || window;
            return jF.left < pF.innerWidth && jF.right > 0 && jF.top < pF.innerHeight && jF.bottom > 0
          }(FF.dom)) return 0;
        let RF = tF.width;
        if (this.contentDOMWidth == RF && this.editorHeight == FF.scrollDOM.clientHeight || (this.contentDOMWidth = tF.width, this.editorHeight = FF.scrollDOM.clientHeight, zF |= 16), KF) {
          let jF = FF.docView.measureVisibleLineHeights(this.viewport);
          if (oF.mustRefreshForHeights(jF) && (WF = !0), WF || oF.lineWrapping && Math.abs(RF - this.contentDOMWidth) > oF.charWidth) {
            let {
              lineHeight: pF,
              charWidth: HF,
              textHeight: tF
            } = FF.docView.measureTextSize();
            WF = pF > 0 && oF.refresh(vF, pF, HF, tF, Math.max(5, RF / HF), jF), WF && (FF.docView.minWidth = 0, zF |= 16)
          }
          ZF > 0 && yF > 0 ? CF = Math.max(ZF, yF) : ZF < 0 && yF < 0 && (CF = Math.min(ZF, yF)), EH();
          for (let pF of this.viewports) {
            let vF = pF.from == this.viewport.from ? jF : FF.docView.measureVisibleLineHeights(pF);
            this.heightMap = (WF ? eH.empty().applyChanges(this.stateDeco, HF.J.empty, this.heightOracle, [new zp(0, 0, 0, FF.state.doc.length)]) : this.heightMap).updateHeight(oF, 0, WF, new nH(pF.from, vF))
          }
          VH && (zF |= 2)
        }
        let DF = !this.viewportIsAppropriate(this.viewport, CF) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
        return DF && (2 & zF && (zF |= this.updateScaler()), this.viewport = this.getViewport(CF, this.scrollTarget), zF |= this.updateForViewport()), (2 & zF || DF) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(WF ? [] : this.lineGaps, FF)), zF |= this.computeVisibleRanges(), this.mustEnforceCursorAssoc && (this.mustEnforceCursorAssoc = !1, FF.docView.enforceCursorAssoc()), zF
      }
      get visibleTop() {
        return this.scaler.fromDOM(this.pixelViewport.top)
      }
      get visibleBottom() {
        return this.scaler.fromDOM(this.pixelViewport.bottom)
      }
      getViewport(FF, jF) {
        let pF = .5 - Math.max(-.5, Math.min(.5, FF / 1e3 / 2)),
          HF = this.heightMap,
          oF = this.heightOracle,
          {
            visibleTop: vF,
            visibleBottom: WF
          } = this,
          tF = new vo(HF.lineAt(vF - 1e3 * pF, AH.ByHeight, oF, 0, 0).from, HF.lineAt(WF + 1e3 * (1 - pF), AH.ByHeight, oF, 0, 0).to);
        if (jF) {
          let {
            head: FF
          } = jF.range;
          if (FF < tF.from || FF > tF.to) {
            let pF, vF = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top),
              WF = HF.lineAt(FF, AH.ByPos, oF, 0, 0);
            pF = "center" == jF.y ? (WF.top + WF.bottom) / 2 - vF / 2 : "start" == jF.y || "nearest" == jF.y && FF < tF.from ? WF.top : WF.bottom - vF, tF = new vo(HF.lineAt(pF - 500, AH.ByHeight, oF, 0, 0).from, HF.lineAt(pF + vF + 500, AH.ByHeight, oF, 0, 0).to)
          }
        }
        return tF
      }
      mapViewport(FF, jF) {
        let pF = jF.mapPos(FF.from, -1),
          HF = jF.mapPos(FF.to, 1);
        return new vo(this.heightMap.lineAt(pF, AH.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(HF, AH.ByPos, this.heightOracle, 0, 0).to)
      }
      viewportIsAppropriate(FF) {
        let {
          from: jF,
          to: pF
        } = FF, HF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!this.inView) return !0;
        let {
          top: oF
        } = this.heightMap.lineAt(jF, AH.ByPos, this.heightOracle, 0, 0), {
          bottom: vF
        } = this.heightMap.lineAt(pF, AH.ByPos, this.heightOracle, 0, 0), {
          visibleTop: WF,
          visibleBottom: tF
        } = this;
        return (0 == jF || oF <= WF - Math.max(10, Math.min(-HF, 250))) && (pF == this.state.doc.length || vF >= tF + Math.max(10, Math.min(HF, 250))) && oF > WF - 2e3 && vF < tF + 2e3
      }
      mapLineGaps(FF, jF) {
        if (!FF.length || jF.empty) return FF;
        let pF = [];
        for (let HF of FF) jF.touchesRange(HF.from, HF.to) || pF.push(new po(jF.mapPos(HF.from), jF.mapPos(HF.to), HF.size, HF.displaySize));
        return pF
      }
      ensureLineGaps(FF, jF) {
        let pF = this.heightOracle.lineWrapping,
          oF = pF ? 1e4 : 2e3,
          vF = oF >> 1,
          WF = oF << 1;
        if (this.defaultTextDirection != zj.LTR && !pF) return [];
        let tF = [],
          KF = (oF, WF, zF, CF) => {
            if (WF - oF < vF) return;
            let qF = this.state.selection.main,
              gF = [qF.from];
            qF.empty || gF.push(qF.to);
            for (let FF of gF)
              if (FF > oF && FF < WF) return KF(oF, FF - 10, zF, CF), void KF(FF + 10, WF, zF, CF);
            let iF = function(FF, jF) {
              for (let pF of FF)
                if (jF(pF)) return pF;
              return
            }(FF, (FF => FF.from >= zF.from && FF.to <= zF.to && Math.abs(FF.from - oF) < vF && Math.abs(FF.to - WF) < vF && !gF.some((jF => FF.from < jF && FF.to > jF))));
            if (!iF) {
              if (WF < zF.to && jF && pF && jF.GjF.some((FF => FF.from <= WF && FF.to >= WF))) {
                let FF = jF.moveToLineBoundary(HF.l.cursor(WF), !1, !0).head;
                FF > oF && (WF = FF)
              }
              let FF = this.gapSize(zF, oF, WF, CF);
              iF = new po(oF, WF, FF, pF || FF < 2e6 ? FF : 2e6)
            }
            tF.push(iF)
          },
          zF = jF => {
            if (jF.length < WF || jF.type != TF.Text) return;
            let vF = function(FF, jF, pF) {
              let oF = [],
                vF = FF,
                WF = 0;
              HF.y.spans(pF, FF, jF, {
                span() {},
                point(FF, jF) {
                  FF > vF && (oF.push({
                    from: vF,
                    to: FF
                  }), WF += FF - vF), vF = jF
                }
              }, 20), vF < jF && (oF.push({
                from: vF,
                to: jF
              }), WF += jF - vF);
              return {
                total: WF,
                TZ: oF
              }
            }(jF.from, jF.to, this.stateDeco);
            if (vF.total < WF) return;
            let tF, zF, CF = this.scrollTarget ? this.scrollTarget.range.head : null;
            if (pF) {
              let FF, pF, HF = oF / this.heightOracle.lineLength * this.heightOracle.lineHeight;
              if (null != CF) {
                let oF = to(vF, CF),
                  WF = ((this.visibleBottom - this.visibleTop) / 2 + HF) / jF.height;
                FF = oF - WF, pF = oF + WF
              } else FF = (this.visibleTop - jF.top - HF) / jF.height, pF = (this.visibleBottom - jF.top + HF) / jF.height;
              tF = Wo(vF, FF), zF = Wo(vF, pF)
            } else {
              let pF = vF.total * this.heightOracle.charWidth,
                HF = oF * this.heightOracle.charWidth,
                WF = 0;
              if (pF > 2e6)
                for (let oF of FF) oF.from >= jF.from && oF.from < jF.to && oF.size != oF.displaySize && oF.from * this.heightOracle.charWidth + WF < this.pixelViewport.left && (WF = oF.size - oF.displaySize);
              let KF, qF, gF = this.pixelViewport.left + WF,
                iF = this.pixelViewport.right + WF;
              if (null != CF) {
                let FF = to(vF, CF),
                  jF = ((iF - gF) / 2 + HF) / pF;
                KF = FF - jF, qF = FF + jF
              } else KF = (gF - HF) / pF, qF = (iF + HF) / pF;
              tF = Wo(vF, KF), zF = Wo(vF, qF)
            }
            tF > jF.from && KF(jF.from, tF, jF, vF), zF < jF.to && KF(zF, jF.to, jF, vF)
          };
        for (let HF of this.viewportLines) Array.isArray(HF.type) ? HF.type.forEach(zF) : zF(HF);
        return tF
      }
      gapSize(FF, jF, pF, HF) {
        let oF = to(HF, pF) - to(HF, jF);
        return this.heightOracle.lineWrapping ? FF.height * oF : HF.total * this.heightOracle.charWidth * oF
      }
      updateLineGaps(FF) {
        po.same(FF, this.lineGaps) || (this.lineGaps = FF, this.lineGapDeco = LF.set(FF.map((FF => FF.draw(this, this.heightOracle.lineWrapping)))))
      }
      computeVisibleRanges(FF) {
        let jF = this.stateDeco;
        this.lineGaps.length && (jF = jF.concat(this.lineGapDeco));
        let pF = [];
        HF.y.spans(jF, this.viewport.from, this.viewport.to, {
          span(FF, jF) {
            pF.push({
              from: FF,
              to: jF
            })
          },
          point() {}
        }, 20);
        let oF = 0;
        if (pF.length != this.GjF.length) oF = 12;
        else
          for (let HF = 0; HF < pF.length && !(8 & oF); HF++) {
            let jF = this.GjF[HF],
              vF = pF[HF];
            jF.from == vF.from && jF.to == vF.to || (oF |= 4, FF && FF.mapPos(jF.from, -1) == vF.from && FF.mapPos(jF.to, 1) == vF.to || (oF |= 8))
          }
        return this.GjF = pF, oF
      }
      lineBlockAt(FF) {
        return FF >= this.viewport.from && FF <= this.viewport.to && this.viewportLines.find((jF => jF.from <= FF && jF.to >= FF)) || qo(this.heightMap.lineAt(FF, AH.ByPos, this.heightOracle, 0, 0), this.scaler)
      }
      lineBlockAtHeight(FF) {
        return FF >= this.viewportLines[0].top && FF <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((jF => jF.top <= FF && jF.bottom >= FF)) || qo(this.heightMap.lineAt(this.scaler.fromDOM(FF), AH.ByHeight, this.heightOracle, 0, 0), this.scaler)
      }
      getScrollOffset() {
        return (this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top) * this.scaleY
      }
      scrollAnchorAt(FF) {
        let jF = this.lineBlockAtHeight(FF + 8);
        return jF.from >= this.viewport.from || this.viewportLines[0].top - FF > 200 ? jF : this.viewportLines[0]
      }
      elementAtHeight(FF) {
        return qo(this.heightMap.blockAt(this.scaler.fromDOM(FF), this.heightOracle, 0, 0), this.scaler)
      }
      get docHeight() {
        return this.scaler.toDOM(this.heightMap.height)
      }
      get contentHeight() {
        return this.docHeight + this.paddingTop + this.paddingBottom
      }
    }
    class vo {
      constructor(FF, jF) {
        this.from = FF, this.to = jF
      }
    }

    function Wo(FF, jF) {
      let {
        total: pF,
        TZ: HF
      } = FF;
      if (jF <= 0) return HF[0].from;
      if (jF >= 1) return HF[HF.length - 1].to;
      let oF = Math.floor(pF * jF);
      for (let vF = 0;; vF++) {
        let {
          from: FF,
          to: jF
        } = HF[vF], pF = jF - FF;
        if (oF <= pF) return FF + oF;
        oF -= pF
      }
    }

    function to(FF, jF) {
      let pF = 0;
      for (let {
          from: HF,
          to: oF
        }
        of FF.TZ) {
        if (jF <= oF) {
          pF += jF - HF;
          break
        }
        pF += oF - HF
      }
      return pF / FF.total
    }
    const Ko = {
      toDOM: FF => FF,
      fromDOM: FF => FF,
      scale: 1,
      eq(FF) {
        return FF == this
      }
    };

    function zo(FF) {
      let jF = FF.facet(Fp).filter((FF => "function" != typeof FF)),
        pF = FF.facet(pp).filter((FF => "function" != typeof FF));
      return pF.length && jF.push(HF.y.join(pF)), jF
    }
    class Co {
      constructor(FF, jF, pF) {
        let HF = 0,
          oF = 0,
          vF = 0;
        this.viewports = pF.map((pF => {
          let {
            from: oF,
            to: vF
          } = pF, WF = jF.lineAt(oF, AH.ByPos, FF, 0, 0).top, tF = jF.lineAt(vF, AH.ByPos, FF, 0, 0).bottom;
          return HF += tF - WF, {
            from: oF,
            to: vF,
            top: WF,
            bottom: tF,
            domTop: 0,
            domBottom: 0
          }
        })), this.scale = (7e6 - HF) / (jF.height - HF);
        for (let WF of this.viewports) WF.domTop = vF + (WF.top - oF) * this.scale, vF = WF.domBottom = WF.domTop + (WF.bottom - WF.top), oF = WF.bottom
      }
      toDOM(FF) {
        for (let jF = 0, pF = 0, HF = 0;; jF++) {
          let oF = jF < this.viewports.length ? this.viewports[jF] : null;
          if (!oF || FF < oF.top) return HF + (FF - pF) * this.scale;
          if (FF <= oF.bottom) return oF.domTop + (FF - oF.top);
          pF = oF.bottom, HF = oF.domBottom
        }
      }
      fromDOM(FF) {
        for (let jF = 0, pF = 0, HF = 0;; jF++) {
          let oF = jF < this.viewports.length ? this.viewports[jF] : null;
          if (!oF || FF < oF.domTop) return pF + (FF - HF) / this.scale;
          if (FF <= oF.domBottom) return oF.top + (FF - oF.domTop);
          pF = oF.bottom, HF = oF.domBottom
        }
      }
      eq(FF) {
        return FF instanceof Co && (this.scale == FF.scale && this.viewports.length == FF.viewports.length && this.viewports.every(((jF, pF) => jF.from == FF.viewports[pF].from && jF.to == FF.viewports[pF].to)))
      }
    }

    function qo(FF, jF) {
      if (1 == jF.scale) return FF;
      let pF = jF.toDOM(FF.top),
        HF = jF.toDOM(FF.bottom);
      return new BH(FF.from, FF.length, pF, HF - pF, Array.isArray(FF._content) ? FF._content.map((FF => qo(FF, jF))) : FF._content)
    }
    const go = HF.r.define({
        combine: FF => FF.join(" ")
      }),
      io = HF.r.define({
        combine: FF => FF.indexOf(!0) > -1
      }),
      so = oF.e.newName(),
      Zo = oF.e.newName(),
      yo = oF.e.newName(),
      Jo = {
        "&light": "." + Zo,
        "&dark": "." + yo
      };

    function Ro(FF, jF, pF) {
      return new oF.e(jF, {
        finish: jF => /&/.test(jF) ? jF.replace(/&\w*/, (jF => {
          if ("&" == jF) return FF;
          if (!pF || !pF[jF]) throw new RangeError(`Unsupported selector: ${jF}`);
          return pF[jF]
        })) : FF + " " + jF
      })
    }
    const Do = Ro("." + so, {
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
      }, Jo),
      ho = {
        childList: !0,
        characterData: !0,
        subtree: !0,
        attributes: !0,
        characterDataOldValue: !0
      },
      bo = OF.ie && OF.ie_version <= 11;
    class Oo {
      constructor(FF) {
        this.view = FF, this.active = !1, this.editContext = null, this.selectionRange = new NF, this.selectionChanged = !1, this.delayedFlush = -1, this.resizeTimeout = -1, this.queue = [], this.delayedAndroidKey = null, this.flushingAndroidKey = -1, this.lastChange = 0, this.scrollTargets = [], this.intersection = null, this.resizeScroll = null, this.intersecting = !1, this.gapIntersection = null, this.gaps = [], this.printQuery = null, this.parentCheck = -1, this.dom = FF.contentDOM, this.observer = new MutationObserver((jF => {
          for (let FF of jF) this.queue.push(FF);
          (OF.ie && OF.ie_version <= 11 || OF.ios && FF.composing) && jF.some((FF => "childList" == FF.type && FF.removedNodes.length || "characterData" == FF.type && FF.oldValue.length > FF.target.nodeValue.length)) ? this.flushSoon() : this.flush()
        })), !window.EditContext || !OF.android || !1 === FF.constructor.EDIT_CONTEXT || OF.chrome && OF.chrome_version < 126 || (this.editContext = new Qo(FF), FF.state.facet(wj) && (FF.contentDOM.editContext = this.editContext.editContext)), bo && (this.onCharData = FF => {
          this.queue.push({
            target: FF.target,
            type: "characterData",
            oldValue: FF.prevValue
          }), this.flushSoon()
        }), this.onSelectionChange = this.onSelectionChange.bind(this), this.RJ = this.RJ.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), window.matchMedia && (this.printQuery = window.matchMedia("print")), "function" == typeof ResizeObserver && (this.resizeScroll = new ResizeObserver((() => {
          var FF;
          (null === (FF = this.view.docView) || void 0 === FF ? void 0 : FF.lastUpdate) < Date.now() - 75 && this.RJ()
        })), this.resizeScroll.observe(FF.scrollDOM)), this.addWindowListeners(this.win = FF.win), this.start(), "function" == typeof IntersectionObserver && (this.intersection = new IntersectionObserver((FF => {
          this.parentCheck < 0 && (this.parentCheck = setTimeout(this.listenForScroll.bind(this), 1e3)), FF.length > 0 && FF[FF.length - 1].intersectionRatio > 0 != this.intersecting && (this.intersecting = !this.intersecting, this.intersecting != this.view.inView && this.onScrollChanged(document.createEvent("Event")))
        }), {
          threshold: [0, .001]
        }), this.intersection.observe(this.dom), this.gapIntersection = new IntersectionObserver((FF => {
          FF.length > 0 && FF[FF.length - 1].intersectionRatio > 0 && this.onScrollChanged(document.createEvent("Event"))
        }), {})), this.listenForScroll(), this.readSelectionRange()
      }
      onScrollChanged(FF) {
        this.view.inputState.runHandlers("scroll", FF), this.intersecting && this.view.measure()
      }
      onScroll(FF) {
        this.intersecting && this.flush(!1), this.editContext && this.view.requestMeasure(this.editContext.measureReq), this.onScrollChanged(FF)
      }
      RJ() {
        this.resizeTimeout < 0 && (this.resizeTimeout = setTimeout((() => {
          this.resizeTimeout = -1, this.view.requestMeasure()
        }), 50))
      }
      onPrint(FF) {
        ("change" != FF.type && FF.type || FF.matches) && (this.view.viewState.printing = !0, this.view.measure(), setTimeout((() => {
          this.view.viewState.printing = !1, this.view.requestMeasure()
        }), 500))
      }
      updateGaps(FF) {
        if (this.gapIntersection && (FF.length != this.gaps.length || this.gaps.some(((jF, pF) => jF != FF[pF])))) {
          this.gapIntersection.disconnect();
          for (let jF of FF) this.gapIntersection.observe(jF);
          this.gaps = FF
        }
      }
      onSelectionChange(FF) {
        let jF = this.selectionChanged;
        if (!this.readSelectionRange() || this.delayedAndroidKey) return;
        let {
          view: pF
        } = this, HF = this.selectionRange;
        if (pF.state.facet(wj) ? pF.root.activeElement != this.dom : !AF(this.dom, HF)) return;
        let oF = HF.anchorNode && pF.docView.tile.nearest(HF.anchorNode);
        oF && oF.isWidget() && oF.widget.ignoreEvent(FF) ? jF || (this.selectionChanged = !1) : (OF.ie && OF.ie_version <= 11 || OF.android && OF.chrome) && !pF.state.selection.main.empty && HF.focusNode && eF(HF.focusNode, HF.focusOffset, HF.anchorNode, HF.anchorOffset) ? this.flushSoon() : this.flush(!1)
      }
      readSelectionRange() {
        let {
          view: FF
        } = this, jF = nF(FF.root);
        if (!jF) return !1;
        let pF = OF.safari && 11 == FF.root.nodeType && FF.root.activeElement == this.dom && function(FF, jF) {
          if (jF.getComposedRanges) {
            let pF = jF.getComposedRanges(FF.root)[0];
            if (pF) return Xo(FF, pF)
          }
          let pF = null;

          function HF(FF) {
            FF.preventDefault(), FF.stopImmediatePropagation(), pF = FF.getTargetRanges()[0]
          }
          return FF.contentDOM.addEventListener("beforeinput", HF, !0), FF.dom.ownerDocument.execCommand("indent"), FF.contentDOM.removeEventListener("beforeinput", HF, !0), pF ? Xo(FF, pF) : null
        }(this.view, jF) || jF;
        if (!pF || this.selectionRange.eq(pF)) return !1;
        let HF = AF(this.dom, pF);
        return HF && !this.selectionChanged && FF.inputState.lastFocusTime > Date.now() - 200 && FF.inputState.lastTouchTime < Date.now() - 300 && function(FF, jF) {
          let pF = jF.focusNode,
            HF = jF.focusOffset;
          if (!pF || jF.anchorNode != pF || jF.anchorOffset != HF) return !1;
          for (HF = Math.min(HF, cF(pF));;)
            if (HF) {
              if (1 != pF.nodeType) return !1;
              let FF = pF.childNodes[HF - 1];
              "false" == FF.contentEditable ? HF-- : (pF = FF, HF = cF(pF))
            } else {
              if (pF == FF) return !0;
              HF = GF(pF), pF = pF.parentNode
            }
        }(this.dom, pF) ? (this.view.inputState.lastFocusTime = 0, FF.docView.updateSelection(), !1) : (this.selectionRange.setRange(pF), HF && (this.selectionChanged = !0), !0)
      }
      setSelectionRange(FF, jF) {
        this.selectionRange.set(FF.node, FF.offset, jF.node, jF.offset), this.selectionChanged = !1
      }
      clearSelectionRange() {
        this.selectionRange.set(null, 0, null, 0)
      }
      listenForScroll() {
        this.parentCheck = -1;
        let FF = 0,
          jF = null;
        for (let pF = this.dom; pF;)
          if (1 == pF.nodeType) !jF && FF < this.scrollTargets.length && this.scrollTargets[FF] == pF ? FF++ : jF || (jF = this.scrollTargets.slice(0, FF)), jF && jF.push(pF), pF = pF.assignedSlot || pF.parentNode;
          else {
            if (11 != pF.nodeType) break;
            pF = pF.host
          } if (FF < this.scrollTargets.length && !jF && (jF = this.scrollTargets.slice(0, FF)), jF) {
          for (let FF of this.scrollTargets) FF.removeEventListener("scroll", this.onScroll);
          for (let FF of this.scrollTargets = jF) FF.addEventListener("scroll", this.onScroll)
        }
      }
      ignore(FF) {
        if (!this.active) return FF();
        try {
          return this.stop(), FF()
        } finally {
          this.start(), this.clear()
        }
      }
      start() {
        this.active || (this.observer.observe(this.dom, ho), bo && this.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.active = !0)
      }
      stop() {
        this.active && (this.active = !1, this.observer.disconnect(), bo && this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData))
      }
      clear() {
        this.processRecords(), this.queue.length = 0, this.selectionChanged = !1
      }
      delayAndroidKey(FF, jF) {
        var pF;
        if (!this.delayedAndroidKey) {
          let FF = () => {
            let FF = this.delayedAndroidKey;
            if (FF) {
              this.clearDelayedAndroidKey(), this.view.inputState.lastKeyCode = FF.keyCode, this.view.inputState.lastKeyTime = Date.now(), !this.flush() && FF.force && oj(this.dom, FF.key, FF.keyCode)
            }
          };
          this.flushingAndroidKey = this.view.win.requestAnimationFrame(FF)
        }
        this.delayedAndroidKey && "Enter" != FF || (this.delayedAndroidKey = {
          key: FF,
          keyCode: jF,
          force: this.lastChange < Date.now() - 50 || !!(null === (pF = this.delayedAndroidKey) || void 0 === pF ? void 0 : pF.force)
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
        for (let FF of this.observer.takeRecords()) this.queue.push(FF);
        return this.queue
      }
      processRecords() {
        let FF = this.pendingRecords();
        FF.length && (this.queue = []);
        let jF = -1,
          pF = -1,
          HF = !1;
        for (let oF of FF) {
          let FF = this.readMutation(oF);
          FF && (FF.typeOver && (HF = !0), -1 == jF ? ({
            from: jF,
            to: pF
          } = FF) : (jF = Math.min(FF.from, jF), pF = Math.max(FF.to, pF)))
        }
        return {
          from: jF,
          to: pF,
          typeOver: HF
        }
      }
      readChange() {
        let {
          from: FF,
          to: jF,
          typeOver: pF
        } = this.processRecords(), HF = this.selectionChanged && AF(this.dom, this.selectionRange);
        if (FF < 0 && !HF) return null;
        FF > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1;
        let oF = new HH(this.view, FF, jF, pF);
        return this.view.docView.domChanged = {
          newSel: oF.newSel ? oF.newSel.main : null
        }, oF
      }
      flush() {
        let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.delayedFlush >= 0 || this.delayedAndroidKey) return !1;
        FF && this.readSelectionRange();
        let jF = this.readChange();
        if (!jF) return this.view.requestMeasure(), !1;
        let pF = this.view.state,
          HF = vH(this.view, jF);
        return this.view.state == pF && (jF.domChanged || jF.newSel && !KH(this.view.state.selection, jF.newSel.main)) && this.view.update([]), HF
      }
      readMutation(FF) {
        let jF = this.view.docView.tile.nearest(FF.target);
        if (!jF || jF.isWidget()) return null;
        if (jF.markDirty("attributes" == FF.type), "childList" == FF.type) {
          let pF = Yo(jF, FF.previousSibling || FF.target.previousSibling, -1),
            HF = Yo(jF, FF.nextSibling || FF.target.nextSibling, 1);
          return {
            from: pF ? jF.posAfter(pF) : jF.posAtStart,
            to: HF ? jF.posBefore(HF) : jF.posAtEnd,
            typeOver: !1
          }
        }
        return "characterData" == FF.type ? {
          from: jF.posAtStart,
          to: jF.posAtEnd,
          typeOver: FF.target.nodeValue == FF.oldValue
        } : null
      }
      setWindow(FF) {
        FF != this.win && (this.removeWindowListeners(this.win), this.win = FF, this.addWindowListeners(this.win))
      }
      addWindowListeners(FF) {
        FF.addEventListener("resize", this.RJ), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : FF.addEventListener("beforeprint", this.onPrint), FF.addEventListener("scroll", this.onScroll), FF.document.addEventListener("selectionchange", this.onSelectionChange)
      }
      removeWindowListeners(FF) {
        FF.removeEventListener("scroll", this.onScroll), FF.removeEventListener("resize", this.RJ), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : FF.removeEventListener("beforeprint", this.onPrint), FF.document.removeEventListener("selectionchange", this.onSelectionChange)
      }
      update(FF) {
        this.editContext && (this.editContext.update(FF), FF.startState.facet(wj) != FF.state.facet(wj) && (FF.view.contentDOM.editContext = FF.state.facet(wj) ? this.editContext.editContext : null))
      }
      destroy() {
        var FF, jF, pF;
        this.stop(), null === (FF = this.intersection) || void 0 === FF || FF.disconnect(), null === (jF = this.gapIntersection) || void 0 === jF || jF.disconnect(), null === (pF = this.resizeScroll) || void 0 === pF || pF.disconnect();
        for (let HF of this.scrollTargets) HF.removeEventListener("scroll", this.onScroll);
        this.removeWindowListeners(this.win), clearTimeout(this.parentCheck), clearTimeout(this.resizeTimeout), this.win.cancelAnimationFrame(this.delayedFlush), this.win.cancelAnimationFrame(this.flushingAndroidKey), this.editContext && (this.view.contentDOM.editContext = null, this.editContext.destroy())
      }
    }

    function Yo(FF, jF, pF) {
      for (; jF;) {
        let HF = gp.get(jF);
        if (HF && HF.parent == FF) return HF;
        let oF = jF.parentNode;
        jF = oF != FF.dom ? oF : pF > 0 ? jF.nextSibling : jF.previousSibling
      }
      return null
    }

    function Xo(FF, jF) {
      let pF = jF.startContainer,
        HF = jF.startOffset,
        oF = jF.endContainer,
        vF = jF.endOffset,
        WF = FF.docView.domAtPos(FF.state.selection.main.anchor, 1);
      return eF(WF.node, WF.offset, oF, vF) && ([pF, HF, oF, vF] = [oF, vF, pF, HF]), {
        anchorNode: pF,
        anchorOffset: HF,
        focusNode: oF,
        focusOffset: vF
      }
    }
    class Qo {
      constructor(FF) {
        this.from = 0, this.to = 0, this.pendingContextChange = null, this.handlers = Object.create(null), this.composing = null, this.resetRange(FF.state);
        let jF = this.editContext = new window.EditContext({
          text: FF.state.doc.sliceString(this.from, this.to),
          selectionStart: this.toContextPos(Math.max(this.from, Math.min(this.to, FF.state.selection.main.anchor))),
          selectionEnd: this.toContextPos(FF.state.selection.main.head)
        });
        this.handlers.textupdate = pF => {
          let oF = FF.state.selection.main,
            {
              anchor: vF,
              head: WF
            } = oF,
            tF = this.toEditorPos(pF.updateRangeStart),
            KF = this.toEditorPos(pF.updateRangeEnd);
          FF.inputState.composing >= 0 && !this.composing && (this.composing = {
            contextBase: pF.updateRangeStart,
            editorBase: tF,
            drifted: !1
          });
          let zF = KF - tF > pF.text.length;
          tF == this.from && vF < this.from ? tF = vF : KF == this.to && vF > this.to && (KF = vF);
          let CF = tH(FF.state.sliceDoc(tF, KF), pF.text, (zF ? oF.from : oF.to) - tF, zF ? "end" : null);
          if (!CF) {
            let jF = HF.l.single(this.toEditorPos(pF.selectionStart), this.toEditorPos(pF.selectionEnd));
            return void(KH(jF, oF) || FF.dispatch({
              selection: jF,
              userEvent: "select"
            }))
          }
          let qF = {
            from: CF.from + tF,
            to: CF.toA + tF,
            insert: HF.J.of(pF.text.slice(CF.from, CF.toB).split("\n"))
          };
          if ((OF.mac || OF.android) && qF.from == WF - 1 && /^\. ?$/.test(pF.text) && "off" == FF.contentDOM.getAttribute("autocorrect") && (qF = {
              from: tF,
              to: KF,
              insert: HF.J.of([pF.text.replace(".", " ")])
            }), this.pendingContextChange = qF, !FF.state.readOnly) {
            let jF = this.to - this.from + (qF.to - qF.from + qF.insert.length);
            WH(FF, qF, HF.l.single(this.toEditorPos(pF.selectionStart, jF), this.toEditorPos(pF.selectionEnd, jF)))
          }
          this.pendingContextChange && (this.revertPending(FF.state), this.setSelection(FF.state)), qF.from < qF.to && !qF.insert.length && FF.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(jF.text.slice(Math.max(0, pF.updateRangeStart - 1), Math.min(jF.text.length, pF.updateRangeStart + 1))) && this.handlers.compositionend(pF)
        }, this.handlers.characterboundsupdate = pF => {
          let HF = [],
            oF = null;
          for (let jF = this.toEditorPos(pF.rangeStart), vF = this.toEditorPos(pF.rangeEnd); jF < vF; jF++) {
            let pF = FF.coordsForChar(jF);
            oF = pF && new DOMRect(pF.left, pF.top, pF.right - pF.left, pF.bottom - pF.top) || oF || new DOMRect, HF.push(oF)
          }
          jF.updateCharacterBounds(pF.rangeStart, HF)
        }, this.handlers.textformatupdate = jF => {
          let pF = [];
          for (let FF of jF.getTextFormats()) {
            let jF = FF.underlineStyle,
              HF = FF.underlineThickness;
            if (!/none/i.test(jF) && !/none/i.test(HF)) {
              let oF = this.toEditorPos(FF.rangeStart),
                vF = this.toEditorPos(FF.rangeEnd);
              if (oF < vF) {
                let FF = `text-decoration: underline ${/^[a-z]/.test(jF)?jF+" ":"Dashed"==jF?"dashed ":"Squiggle"==jF?"wavy ":""}${/thin/i.test(HF)?1:2}px`;
                pF.push(LF.mark({
                  attributes: {
                    style: FF
                  }
                }).range(oF, vF))
              }
            }
          }
          FF.dispatch({
            effects: Gj.of(LF.set(pF))
          })
        }, this.handlers.compositionstart = () => {
          FF.inputState.composing < 0 && (FF.inputState.composing = 0, FF.inputState.compositionFirstChange = !0)
        }, this.handlers.compositionend = () => {
          if (FF.inputState.composing = -1, FF.inputState.compositionFirstChange = null, this.composing) {
            let {
              drifted: jF
            } = this.composing;
            this.composing = null, jF && this.reset(FF.state)
          }
        };
        for (let pF in this.handlers) jF.addEventListener(pF, this.handlers[pF]);
        this.measureReq = {
          read: FF => {
            this.editContext.updateControlBounds(FF.contentDOM.getBoundingClientRect());
            let jF = nF(FF.root);
            jF && jF.rangeCount && this.editContext.updateSelectionBounds(jF.getRangeAt(0).getBoundingClientRect())
          }
        }
      }
      applyEdits(FF) {
        let jF = 0,
          pF = !1,
          HF = this.pendingContextChange;
        return FF.changes.iterChanges(((oF, vF, WF, tF, KF) => {
          if (pF) return;
          let zF = KF.length - (vF - oF);
          if (HF && vF >= HF.to) {
            if (HF.from == oF && HF.to == vF && HF.insert.eq(KF)) return HF = this.pendingContextChange = null, jF += zF, void(this.to += zF);
            HF = null, this.revertPending(FF.state)
          }
          if (oF += jF, (vF += jF) <= this.from) this.from += zF, this.to += zF;
          else if (oF < this.to) {
            if (oF < this.from || vF > this.to || this.to - this.from + KF.length > 3e4) return void(pF = !0);
            this.editContext.updateText(this.toContextPos(oF), this.toContextPos(vF), KF.toString()), this.to += zF
          }
          jF += zF
        })), HF && !pF && this.revertPending(FF.state), !pF
      }
      update(FF) {
        let jF = this.pendingContextChange,
          pF = FF.startState.selection.main;
        this.composing && (this.composing.drifted || !FF.changes.touchesRange(pF.from, pF.to) && FF.transactions.some((FF => !FF.isUserEvent("input.type") && FF.changes.touchesRange(this.from, this.to)))) ? (this.composing.drifted = !0, this.composing.editorBase = FF.changes.mapPos(this.composing.editorBase)) : this.applyEdits(FF) && this.rangeIsValid(FF.state) ? (FF.docChanged || FF.selectionSet || jF) && this.setSelection(FF.state) : (this.pendingContextChange = null, this.reset(FF.state)), (FF.geometryChanged || FF.docChanged || FF.selectionSet) && FF.view.requestMeasure(this.measureReq)
      }
      resetRange(FF) {
        let {
          head: jF
        } = FF.selection.main;
        this.from = Math.max(0, jF - 1e4), this.to = Math.min(FF.doc.length, jF + 1e4)
      }
      reset(FF) {
        this.resetRange(FF), this.editContext.updateText(0, this.editContext.text.length, FF.doc.sliceString(this.from, this.to)), this.setSelection(FF)
      }
      revertPending(FF) {
        let jF = this.pendingContextChange;
        this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(jF.from), this.toContextPos(jF.from + jF.insert.length), FF.doc.sliceString(jF.from, jF.to))
      }
      setSelection(FF) {
        let {
          main: jF
        } = FF.selection, pF = this.toContextPos(Math.max(this.from, Math.min(this.to, jF.anchor))), HF = this.toContextPos(jF.head);
        this.editContext.selectionStart == pF && this.editContext.selectionEnd == HF || this.editContext.updateSelection(pF, HF)
      }
      rangeIsValid(FF) {
        let {
          head: jF
        } = FF.selection.main;
        return !(this.from > 0 && jF - this.from < 500 || this.to < FF.doc.length && this.to - jF < 500 || this.to - this.from > 3e4)
      }
      toEditorPos(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.to - this.from;
        FF = Math.min(FF, jF);
        let pF = this.composing;
        return pF && pF.drifted ? pF.editorBase + (FF - pF.contextBase) : FF + this.from
      }
      toContextPos(FF) {
        let jF = this.composing;
        return jF && jF.drifted ? jF.contextBase + (FF - jF.editorBase) : FF - this.from
      }
      destroy() {
        for (let FF in this.handlers) this.editContext.removeEventListener(FF, this.handlers[FF])
      }
    }
    class mo {
      get state() {
        return this.viewState.state
      }
      get viewport() {
        return this.viewState.viewport
      }
      get GjF() {
        return this.viewState.GjF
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
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var jF;
        this.plugins = [], this.pluginMap = new Map, this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = !1, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.contentDOM = document.createElement("div"), this.scrollDOM = document.createElement("div"), this.scrollDOM.tabIndex = -1, this.scrollDOM.className = "cm-scroller", this.scrollDOM.appendChild(this.contentDOM), this.announceDOM = document.createElement("div"), this.announceDOM.className = "cm-announced", this.announceDOM.setAttribute("aria-live", "polite"), this.dom = document.createElement("div"), this.dom.appendChild(this.announceDOM), this.dom.appendChild(this.scrollDOM), FF.parent && FF.parent.appendChild(this.dom);
        let {
          dispatch: pF
        } = FF;
        this.dispatchTransactions = FF.dispatchTransactions || pF && (FF => FF.forEach((FF => pF(FF, this)))) || (FF => this.update(FF)), this.dispatch = this.dispatch.bind(this), this._root = FF.root || function(FF) {
          for (; FF;) {
            if (FF && (9 == FF.nodeType || 11 == FF.nodeType && FF.host)) return FF;
            FF = FF.assignedSlot || FF.parentNode
          }
          return null
        }(FF.parent) || document, this.viewState = new oo(this, FF.state || HF.p.create(FF)), FF.scrollTo && FF.scrollTo.is(ej) && (this.viewState.scrollTarget = FF.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(uj).map((FF => new kj(FF)));
        for (let HF of this.plugins) HF.update(this);
        this.observer = new Oo(this), this.inputState = new zH(this), this.inputState.ensureHandlers(this.plugins), this.docView = new Vp(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), (null === (jF = document.fonts) || void 0 === jF ? void 0 : jF.ready) && document.fonts.ready.then((() => {
          this.viewState.mustMeasureContent = "refresh", this.requestMeasure()
        }))
      }
      dispatch() {
        for (var FF = arguments.length, jF = new Array(FF), pF = 0; pF < FF; pF++) jF[pF] = arguments[pF];
        let oF = 1 == jF.length && jF[0] instanceof HF.N ? jF : 1 == jF.length && Array.isArray(jF[0]) ? jF[0] : [this.state.update(...jF)];
        this.dispatchTransactions(oF, this)
      }
      update(FF) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.update are not allowed while an update is in progress");
        let jF, pF = !1,
          oF = !1,
          vF = this.state;
        for (let HF of FF) {
          if (HF.startState != vF) throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");
          vF = HF.state
        }
        if (this.destroyed) return void(this.viewState.state = vF);
        let WF = this.hasFocus,
          tF = 0,
          KF = null;
        FF.some((FF => FF.annotation(TH))) ? (this.inputState.notifiedFocused = WF, tF = 1) : WF != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = WF, KF = LH(vF, WF), KF || (tF = 1));
        let zF = this.observer.delayedAndroidKey,
          CF = null;
        if (zF ? (this.observer.clearDelayedAndroidKey(), CF = this.observer.readChange(), (CF && !this.state.doc.eq(vF.doc) || !this.state.selection.eq(vF.selection)) && (CF = null)) : this.observer.clear(), vF.facet(HF.p.phrases) != this.state.facet(HF.p.phrases)) return this.setState(vF);
        jF = Cp.create(this, vF, FF), jF.flags |= tF;
        let qF = this.viewState.scrollTarget;
        try {
          this.updateState = 2;
          for (let jF of FF) {
            if (qF && (qF = qF.map(jF.changes)), jF.scrollIntoView) {
              let {
                main: FF
              } = jF.state.selection, {
                x: pF,
                y: oF
              } = this.state.facet(mo.cursorScrollMargin);
              qF = new Uj(FF.empty ? FF : HF.l.cursor(FF.head, FF.head > FF.anchor ? -1 : 1), "nearest", "nearest", oF, pF)
            }
            for (let FF of jF.effects) FF.is(ej) && (qF = FF.value.clip(this.state))
          }
          this.viewState.update(jF, qF), this.bidiCache = To.update(this.bidiCache, jF.changes), jF.empty || (this.updatePlugins(jF), this.inputState.update(jF)), pF = this.docView.update(jF), this.state.facet(Kp) != this.styleModules && this.mountStyles(), oF = this.updateAttrs(), this.showAnnouncements(FF), this.docView.updateSelection(pF, FF.some((FF => FF.isUserEvent("select.pointer"))))
        } finally {
          this.updateState = 0
        }
        if (jF.startState.facet(go) != jF.state.facet(go) && (this.viewState.mustMeasureContent = !0), (pF || oF || qF || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(), pF && this.docViewUpdate(), !jF.empty)
          for (let HF of this.state.facet(fj)) try {
            HF(jF)
          } catch (gF) {
            Sj(this.state, gF, "update listener")
          }(KF || CF) && Promise.resolve().then((() => {
            KF && this.state == KF.startState && this.dispatch(KF), CF && !vH(this, CF) && zF.force && oj(this.contentDOM, zF.key, zF.keyCode)
          }))
      }
      setState(FF) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");
        if (this.destroyed) return void(this.viewState.state = FF);
        this.updateState = 2;
        let jF = this.hasFocus;
        try {
          for (let FF of this.plugins) FF.destroy(this);
          this.viewState = new oo(this, FF), this.plugins = FF.facet(uj).map((FF => new kj(FF))), this.pluginMap.clear();
          for (let FF of this.plugins) FF.update(this);
          this.docView.destroy(), this.docView = new Vp(this), this.inputState.ensureHandlers(this.plugins), this.mountStyles(), this.updateAttrs(), this.bidiCache = []
        } finally {
          this.updateState = 0
        }
        jF && this.focus(), this.requestMeasure()
      }
      updatePlugins(FF) {
        let jF = FF.startState.facet(uj),
          pF = FF.state.facet(uj);
        if (jF != pF) {
          let HF = [];
          for (let oF of pF) {
            let pF = jF.indexOf(oF);
            if (pF < 0) HF.push(new kj(oF));
            else {
              let jF = this.plugins[pF];
              jF.mustUpdate = FF, HF.push(jF)
            }
          }
          for (let jF of this.plugins) jF.mustUpdate != FF && jF.destroy(this);
          this.plugins = HF, this.pluginMap.clear()
        } else
          for (let HF of this.plugins) HF.mustUpdate = FF;
        for (let HF = 0; HF < this.plugins.length; HF++) this.plugins[HF].update(this);
        jF != pF && this.inputState.ensureHandlers(this.plugins)
      }
      docViewUpdate() {
        for (let jF of this.plugins) {
          let pF = jF.value;
          if (pF && pF.docViewUpdate) try {
            pF.docViewUpdate(this)
          } catch (FF) {
            Sj(this.state, FF, "doc view update listener")
          }
        }
      }
      measure() {
        let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.destroyed) return;
        if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) return this.measureScheduled = -1, void this.requestMeasure();
        this.measureScheduled = 0, FF && this.observer.forceFlush();
        let jF = null,
          pF = this.viewState.scrollParent,
          HF = this.viewState.getScrollOffset(),
          {
            scrollAnchorPos: oF,
            scrollAnchorHeight: vF
          } = this.viewState;
        Math.abs(HF - this.viewState.scrollOffset) > 1 && (vF = -1), this.viewState.scrollAnchorHeight = -1;
        try {
          for (let FF = 0;; FF++) {
            if (vF < 0)
              if (vj(pF || this.win)) oF = -1, vF = this.viewState.heightMap.height;
              else {
                let FF = this.viewState.scrollAnchorAt(HF);
                oF = FF.from, vF = FF.top
              } this.updateState = 1;
            let tF = this.viewState.measure();
            if (!tF && !this.measureRequests.length && null == this.viewState.scrollTarget) break;
            if (FF > 5) {
              console.warn(this.measureRequests.length ? "Measure loop restarted more than 5 times" : "Viewport failed to stabilize");
              break
            }
            let KF = [];
            4 & tF || ([this.measureRequests, KF] = [KF, this.measureRequests]);
            let zF = KF.map((FF => {
                try {
                  return FF.read(this)
                } catch (jF) {
                  return Sj(this.state, jF), Mo
                }
              })),
              CF = Cp.create(this, this.state, []),
              qF = !1;
            CF.flags |= tF, jF ? jF.flags |= tF : jF = CF, this.updateState = 2, CF.empty || (this.updatePlugins(CF), this.inputState.update(CF), this.updateAttrs(), qF = this.docView.update(CF), qF && this.docViewUpdate());
            for (let FF = 0; FF < KF.length; FF++)
              if (zF[FF] != Mo) try {
                let jF = KF[FF];
                jF.write && jF.write(zF[FF], this)
              } catch (WF) {
                Sj(this.state, WF)
              }
            if (qF && this.docView.updateSelection(!0), !CF.viewportChanged && 0 == this.measureRequests.length) {
              if (this.viewState.editorHeight) {
                if (this.viewState.scrollTarget) {
                  this.docView.scrollIntoView(this.viewState.scrollTarget), this.viewState.scrollTarget = null, vF = -1;
                  continue
                } {
                  let FF = ((oF < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(oF).top) - vF) / this.scaleY;
                  if ((FF > 1 || FF < -1) && (pF == this.scrollDOM || this.hasFocus || Math.max(this.inputState.lastWheelEvent, this.inputState.lastTouchTime) > Date.now() - 100)) {
                    HF += FF, pF ? pF.scrollTop += FF : this.win.scrollBy(0, FF), vF = -1;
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
        if (jF && !jF.empty)
          for (let tF of this.state.facet(fj)) tF(jF)
      }
      get themeClasses() {
        return so + " " + (this.state.facet(io) ? yo : Zo) + " " + this.state.facet(go)
      }
      updateAttrs() {
        let FF = Lo(this, Pj, {
            class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses
          }),
          jF = {
            spellcheck: "false",
            autocorrect: "off",
            autocapitalize: "off",
            writingsuggestions: "false",
            translate: "no",
            contenteditable: this.state.facet(wj) ? "true" : "false",
            class: "cm-content",
            style: `${OF.tabSize}: ${this.state.tabSize}`,
            role: "textbox",
            "aria-multiline": "true"
          };
        this.state.readOnly && (jF["aria-readonly"] = "true"), Lo(this, Nj, jF);
        let pF = this.observer.ignore((() => {
          let pF = mF(this.contentDOM, this.contentAttrs, jF),
            HF = mF(this.dom, this.editorAttrs, FF);
          return pF || HF
        }));
        return this.editorAttrs = FF, this.contentAttrs = jF, pF
      }
      showAnnouncements(FF) {
        let jF = !0;
        for (let pF of FF)
          for (let FF of pF.effects)
            if (FF.is(mo.announce)) {
              jF && (this.announceDOM.textContent = ""), jF = !1, this.announceDOM.appendChild(document.createElement("div")).textContent = FF.value
            }
      }
      mountStyles() {
        this.styleModules = this.state.facet(Kp);
        let FF = this.state.facet(mo.cspNonce);
        oF.e.mount(this.root, this.styleModules.concat(Do).reverse(), FF ? {
          nonce: FF
        } : void 0)
      }
      readMeasured() {
        if (2 == this.updateState) throw new Error("Reading the editor layout isn't allowed during an update");
        0 == this.updateState && this.measureScheduled > -1 && this.measure(!1)
      }
      requestMeasure(FF) {
        if (this.measureScheduled < 0 && (this.measureScheduled = this.win.requestAnimationFrame((() => this.measure()))), FF) {
          if (this.measureRequests.indexOf(FF) > -1) return;
          if (null != FF.key)
            for (let jF = 0; jF < this.measureRequests.length; jF++)
              if (this.measureRequests[jF].key === FF.key) return void(this.measureRequests[jF] = FF);
          this.measureRequests.push(FF)
        }
      }
      plugin(FF) {
        let jF = this.pluginMap.get(FF);
        return (void 0 === jF || jF && jF.plugin != FF) && this.pluginMap.set(FF, jF = this.plugins.find((jF => jF.plugin == FF)) || null), jF && jF.update(this).value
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
      elementAtHeight(FF) {
        return this.readMeasured(), this.viewState.elementAtHeight(FF)
      }
      lineBlockAtHeight(FF) {
        return this.readMeasured(), this.viewState.lineBlockAtHeight(FF)
      }
      get viewportLineBlocks() {
        return this.viewState.viewportLines
      }
      lineBlockAt(FF) {
        return this.viewState.lineBlockAt(FF)
      }
      get contentHeight() {
        return this.viewState.contentHeight
      }
      moveByChar(FF, jF, pF) {
        return wp(this, FF, ep(this, FF, jF, pF))
      }
      moveByGroup(FF, jF) {
        return wp(this, FF, ep(this, FF, jF, (jF => function(FF, jF, pF) {
          let oF = FF.state.charCategorizer(jF),
            vF = oF(pF);
          return FF => {
            let jF = oF(FF);
            return vF == HF.i.Space && (vF = jF), vF == jF
          }
        }(this, FF.head, jF))))
      }
      visualLineSide(FF, jF) {
        let pF = this.bidiSpans(FF),
          oF = this.textDirectionAt(FF.from),
          vF = pF[jF ? pF.length - 1 : 0];
        return HF.l.cursor(vF.side(jF, oF) + FF.from, vF.forward(!jF, oF) ? 1 : -1)
      }
      moveToLineBoundary(FF, jF) {
        return function(FF, jF, pF, oF) {
          let vF = Up(FF, jF.head, jF.assoc || -1),
            WF = oF && vF.type == TF.Text && (FF.lineWrapping || vF.widgetLineBreaks) ? FF.coordsAtPos(jF.assoc < 0 && jF.head > vF.from ? jF.head - 1 : jF.head) : null;
          if (WF) {
            let jF = FF.dom.getBoundingClientRect(),
              oF = FF.textDirectionAt(vF.from),
              tF = FF.posAtCoords({
                x: pF == (oF == zj.LTR) ? jF.right - 1 : jF.left + 1,
                y: (WF.top + WF.bottom) / 2
              });
            if (null != tF) return HF.l.cursor(tF, pF ? -1 : 1)
          }
          return HF.l.cursor(pF ? vF.to : vF.from, pF ? -1 : 1)
        }(this, FF, jF, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2])
      }
      moveVertically(FF, jF, pF) {
        return wp(this, FF, function(FF, jF, pF, oF) {
          let vF = jF.head,
            WF = pF ? 1 : -1;
          if (vF == (pF ? FF.state.doc.length : 0)) return HF.l.cursor(vF, jF.assoc);
          let tF, KF = jF.goalColumn,
            zF = FF.contentDOM.getBoundingClientRect(),
            CF = FF.coordsAtPos(vF, jF.assoc || ((jF.empty ? pF : jF.head == jF.from) ? 1 : -1)),
            qF = FF.documentTop;
          if (CF) null == KF && (KF = CF.left - zF.left), tF = WF < 0 ? CF.top : CF.bottom;
          else {
            let jF = FF.viewState.lineBlockAt(vF);
            null == KF && (KF = Math.min(zF.right - zF.left, FF.defaultCharacterWidth * (vF - jF.from))), tF = (WF < 0 ? jF.top : jF.bottom) + qF
          }
          let gF = zF.left + KF,
            iF = FF.viewState.heightOracle.textHeight >> 1,
            lF = null !== oF && void 0 !== oF ? oF : iF;
          for (let sF = 0;; sF += iF) {
            let jF = tF + (lF + sF) * WF,
              oF = rp(FF, {
                x: gF,
                y: jF
              }, !1, WF);
            if (pF ? jF > zF.bottom : jF < zF.top) return HF.l.cursor(oF.pos, oF.assoc);
            let vF = FF.coordsAtPos(oF.pos, oF.assoc),
              CF = vF ? (vF.top + vF.bottom) / 2 : 0;
            if (!vF || (pF ? CF > tF : CF < tF)) return HF.l.cursor(oF.pos, oF.assoc, void 0, KF)
          }
        }(this, FF, jF, pF))
      }
      domAtPos(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return this.docView.domAtPos(FF, jF)
      }
      posAtDOM(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.docView.posFromDOM(FF, jF)
      }
      posAtCoords(FF) {
        let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this.readMeasured();
        let pF = rp(this, FF, jF);
        return pF && pF.pos
      }
      posAndSideAtCoords(FF) {
        let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return this.readMeasured(), rp(this, FF, jF)
      }
      coordsAtPos(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.readMeasured();
        let pF = this.docView.coordsAt(FF, jF);
        if (!pF || pF.left == pF.right) return pF;
        let HF = this.state.doc.lineAt(FF),
          oF = this.bidiSpans(HF);
        return uF(pF, oF[Rj.find(oF, FF - HF.from, -1, jF)].dir == zj.LTR == jF > 0)
      }
      coordsForChar(FF) {
        return this.readMeasured(), this.docView.coordsForChar(FF)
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
      textDirectionAt(FF) {
        return !this.state.facet(nj) || FF < this.viewport.from || FF > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(FF))
      }
      get lineWrapping() {
        return this.viewState.heightOracle.lineWrapping
      }
      bidiSpans(FF) {
        if (FF.length > Io) return Xj(FF.length);
        let jF, pF = this.textDirectionAt(FF.from);
        for (let oF of this.bidiCache)
          if (oF.from == FF.from && oF.dir == pF && (oF.fresh || Dj(oF.isolates, jF = vp(this, FF)))) return oF.order;
        jF || (jF = vp(this, FF));
        let HF = Yj(FF.text, pF, jF);
        return this.bidiCache.push(new To(FF.from, FF.to, pF, jF, !0, HF)), HF
      }
      get hasFocus() {
        var FF;
        return (this.dom.ownerDocument.hasFocus() || OF.safari && (null === (FF = this.inputState) || void 0 === FF ? void 0 : FF.lastContextMenu) > Date.now() - 3e4) && this.root.activeElement == this.contentDOM
      }
      focus() {
        this.observer.ignore((() => {
          pj(this.contentDOM), this.docView.updateSelection()
        }))
      }
      setRoot(FF) {
        this._root != FF && (this._root = FF, this.observer.setWindow((9 == FF.nodeType ? FF : FF.ownerDocument).defaultView || window), this.mountStyles())
      }
      destroy() {
        this.root.activeElement == this.contentDOM && this.contentDOM.blur();
        for (let FF of this.plugins) FF.destroy(this);
        this.plugins = [], this.inputState.destroy(), this.docView.destroy(), this.dom.remove(), this.observer.destroy(), this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.destroyed = !0
      }
      static scrollIntoView(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var pF, oF, vF, WF;
        return ej.of(new Uj("number" == typeof FF ? HF.l.cursor(FF) : FF, null !== (pF = jF.y) && void 0 !== pF ? pF : "nearest", null !== (oF = jF.x) && void 0 !== oF ? oF : "nearest", null !== (vF = jF.yMargin) && void 0 !== vF ? vF : 5, null !== (WF = jF.xMargin) && void 0 !== WF ? WF : 5))
      }
      scrollSnapshot() {
        let {
          scrollTop: FF,
          scrollLeft: jF
        } = this.scrollDOM, pF = this.viewState.scrollAnchorAt(FF);
        return ej.of(new Uj(HF.l.cursor(pF.from), "start", "start", pF.top - FF, jF, !0))
      }
      setTabFocusMode(FF) {
        null == FF ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : "boolean" == typeof FF ? this.inputState.tabFocusMode = FF ? 0 : -1 : 0 != this.inputState.tabFocusMode && (this.inputState.tabFocusMode = Date.now() + FF)
      }
      static domEventHandlers(FF) {
        return rj.define((() => ({})), {
          eventHandlers: FF
        })
      }
      static domEventObservers(FF) {
        return rj.define((() => ({})), {
          eventObservers: FF
        })
      }
      static theme(FF, jF) {
        let pF = oF.e.newName(),
          HF = [go.of(pF), Kp.of(Ro(`.${pF}`, FF))];
        return jF && jF.dark && HF.push(io.of(!0)), HF
      }
      static baseTheme(FF) {
        return HF.v.lowest(Kp.of(Ro("." + so, FF, Jo)))
      }
      static findFromDOM(FF) {
        var jF;
        let pF = FF.querySelector(".cm-content"),
          HF = pF && gp.get(pF) || gp.get(FF);
        return (null === (jF = null === HF || void 0 === HF ? void 0 : HF.root) || void 0 === jF ? void 0 : jF.view) || null
      }
    }
    mo.styleModule = Kp, mo.inputHandler = aj, mo.clipboardInputFilter = Ej, mo.clipboardOutputFilter = dj, mo.scrollHandler = Aj, mo.focusChangeEffect = Vj, mo.perLineTextDirection = nj, mo.exceptionSink = xj, mo.updateListener = fj, mo.editable = wj, mo.mouseSelectionStyle = Lj, mo.dragMovesSelection = Tj, mo.clickAddsSelectionRange = Mj, mo.hj = Fp, mo.blockWrappers = jp, mo.outerDecorations = pp, mo.atomicRanges = Hp, mo.bidiIsolatedRanges = op, mo.cursorScrollMargin = HF.r.define({
      combine: FF => {
        let jF = 5,
          pF = 5;
        for (let HF of FF) "number" == typeof HF ? jF = pF = HF : ({
          x: jF,
          y: pF
        } = HF);
        return {
          x: jF,
          y: pF
        }
      }
    }), mo.scrollMargins = Wp, mo.darkTheme = io, mo.cspNonce = HF.r.define({
      combine: FF => FF.length ? FF[0] : ""
    }), mo.contentAttributes = Nj, mo.editorAttributes = Pj, mo.lineWrapping = mo.contentAttributes.of({
      class: "cm-lineWrapping"
    }), mo.announce = HF.D.define();
    const Io = 4096,
      Mo = {};
    class To {
      constructor(FF, jF, pF, HF, oF, vF) {
        this.from = FF, this.to = jF, this.dir = pF, this.isolates = HF, this.fresh = oF, this.order = vF
      }
      static update(FF, jF) {
        if (jF.empty && !FF.some((FF => FF.fresh))) return FF;
        let pF = [],
          HF = FF.length ? FF[FF.length - 1].dir : zj.LTR;
        for (let oF = Math.max(0, FF.length - 10); oF < FF.length; oF++) {
          let vF = FF[oF];
          vF.dir != HF || jF.touchesRange(vF.from, vF.to) || pF.push(new To(jF.mapPos(vF.from, 1), jF.mapPos(vF.to, -1), vF.dir, vF.isolates, !1, vF.order))
        }
        return pF
      }
    }

    function Lo(FF, jF, pF) {
      for (let HF = FF.state.facet(jF), oF = HF.length - 1; oF >= 0; oF--) {
        let jF = HF[oF],
          vF = "function" == typeof jF ? jF(FF) : jF;
        vF && YF(vF, pF)
      }
      return pF
    }
    const xo = OF.mac ? "mac" : OF.windows ? "win" : OF.linux ? "linux" : "key";

    function fo(FF, jF, pF) {
      return jF.altKey && (FF = "Alt-" + FF), jF.ctrlKey && (FF = "Ctrl-" + FF), jF.metaKey && (FF = "Meta-" + FF), !1 !== pF && jF.shiftKey && (FF = "Shift-" + FF), FF
    }
    const ao = HF.v.default(mo.domEventHandlers({
        keydown: (FF, jF) => Go(no(jF.state), FF, jF, "editor")
      })),
      Vo = HF.r.define({
        enables: ao
      }),
      Eo = new WeakMap;

    function no(FF) {
      let jF = FF.facet(Vo),
        pF = Eo.get(jF);
      return pF || Eo.set(jF, pF = function(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xo,
          pF = Object.create(null),
          HF = Object.create(null),
          oF = (FF, jF) => {
            let pF = HF[FF];
            if (null == pF) HF[FF] = jF;
            else if (pF != jF) throw new Error("Key binding " + FF + " is used both as a regular binding and as a multi-stroke prefix")
          },
          vF = (FF, HF, vF, WF, tF) => {
            var KF, zF;
            let CF = pF[FF] || (pF[FF] = Object.create(null)),
              qF = HF.split(/ (?!$)/).map((FF => function(FF, jF) {
                const pF = FF.split(/-(?!$)/);
                let HF, oF, vF, WF, tF = pF[pF.length - 1];
                "Space" == tF && (tF = " ");
                for (let KF = 0; KF < pF.length - 1; ++KF) {
                  const FF = pF[KF];
                  if (/^(cmd|meta|m)$/i.test(FF)) WF = !0;
                  else if (/^a(lt)?$/i.test(FF)) HF = !0;
                  else if (/^(c|ctrl|control)$/i.test(FF)) oF = !0;
                  else if (/^s(hift)?$/i.test(FF)) vF = !0;
                  else {
                    if (!/^mod$/i.test(FF)) throw new Error("Unrecognized modifier name: " + FF);
                    "mac" == jF ? WF = !0 : oF = !0
                  }
                }
                return HF && (tF = "Alt-" + tF), oF && (tF = "Ctrl-" + tF), WF && (tF = "Meta-" + tF), vF && (tF = "Shift-" + tF), tF
              }(FF, jF)));
            for (let jF = 1; jF < qF.length; jF++) {
              let pF = qF.slice(0, jF).join(" ");
              oF(pF, !0), CF[pF] || (CF[pF] = {
                preventDefault: !0,
                stopPropagation: !1,
                run: [jF => {
                  let HF = Ao = {
                    view: jF,
                    prefix: pF,
                    scope: FF
                  };
                  return setTimeout((() => {
                    Ao == HF && (Ao = null)
                  }), Uo), !0
                }]
              })
            }
            let gF = qF.join(" ");
            oF(gF, !1);
            let iF = CF[gF] || (CF[gF] = {
              preventDefault: !1,
              stopPropagation: !1,
              run: (null === (zF = null === (KF = CF._any) || void 0 === KF ? void 0 : KF.run) || void 0 === zF ? void 0 : zF.slice()) || []
            });
            vF && iF.run.push(vF), WF && (iF.preventDefault = !0), tF && (iF.stopPropagation = !0)
          };
        for (let WF of FF) {
          let FF = WF.scope ? WF.scope.split(" ") : ["editor"];
          if (WF.any)
            for (let jF of FF) {
              let FF = pF[jF] || (pF[jF] = Object.create(null));
              FF._any || (FF._any = {
                preventDefault: !1,
                stopPropagation: !1,
                run: []
              });
              let {
                any: HF
              } = WF;
              for (let jF in FF) FF[jF].run.push((FF => HF(FF, eo)))
            }
          let HF = WF[jF] || WF.key;
          if (HF)
            for (let jF of FF) vF(jF, HF, WF.run, WF.preventDefault, WF.stopPropagation), WF.shift && vF(jF, "Shift-" + HF, WF.shift, WF.preventDefault, WF.stopPropagation)
        }
        return pF
      }(jF.reduce(((FF, jF) => FF.concat(jF)), []))), pF
    }

    function Bo(FF, jF, pF) {
      return Go(no(FF.state), jF, FF, pF)
    }
    let Ao = null;
    const Uo = 4e3;
    let eo = null;

    function Go(FF, jF, pF, oF) {
      eo = jF;
      let zF = function(FF) {
          var jF = !(tF && FF.metaKey && FF.shiftKey && !FF.ctrlKey && !FF.altKey || KF && FF.shiftKey && FF.key && 1 == FF.key.length || "Unidentified" == FF.key) && FF.key || (FF.shiftKey ? WF : vF)[FF.keyCode] || FF.key || "Unidentified";
          return "Esc" == jF && (jF = "Escape"), "Del" == jF && (jF = "Delete"), "Left" == jF && (jF = "ArrowLeft"), "Up" == jF && (jF = "ArrowUp"), "Right" == jF && (jF = "ArrowRight"), "Down" == jF && (jF = "ArrowDown"), jF
        }(jF),
        CF = (0, HF.P)(zF, 0),
        qF = (0, HF.R)(CF) == zF.length && " " != zF,
        gF = "",
        iF = !1,
        lF = !1,
        sF = !1;
      Ao && Ao.view == pF && Ao.scope == oF && (gF = Ao.prefix + " ", lH.indexOf(jF.keyCode) < 0 && (lF = !0, Ao = null));
      let ZF, yF, JF = new Set,
        RF = FF => {
          if (FF) {
            for (let jF of FF.run)
              if (!JF.has(jF) && (JF.add(jF), jF(pF))) return FF.stopPropagation && (sF = !0), !0;
            FF.preventDefault && (FF.stopPropagation && (sF = !0), lF = !0)
          }
          return !1
        },
        DF = FF[oF];
      return DF && (RF(DF[gF + fo(zF, jF, !qF)]) ? iF = !0 : !qF || !(jF.altKey || jF.metaKey || jF.ctrlKey) || OF.windows && jF.ctrlKey && jF.altKey || OF.mac && jF.altKey && !jF.ctrlKey && !jF.metaKey || !(ZF = vF[jF.keyCode]) || ZF == zF ? qF && jF.shiftKey && RF(DF[gF + fo(zF, jF, !0)]) && (iF = !0) : (RF(DF[gF + fo(ZF, jF, !0)]) || jF.shiftKey && (yF = WF[jF.keyCode]) != zF && yF != ZF && RF(DF[gF + fo(yF, jF, !1)])) && (iF = !0), !iF && RF(DF._any) && (iF = !0)), lF && (iF = !0), iF && sF && jF.stopPropagation(), eo = null, iF
    }
    class So {
      constructor(FF, jF, pF, HF, oF) {
        this.className = FF, this.left = jF, this.top = pF, this.width = HF, this.height = oF
      }
      draw() {
        let FF = document.createElement("div");
        return FF.className = this.className, this.adjust(FF), FF
      }
      update(FF, jF) {
        return jF.className == this.className && (this.adjust(FF), !0)
      }
      adjust(FF) {
        FF.style.left = this.left + "px", FF.style.top = this.top + "px", null != this.width && (FF.style.width = this.width + "px"), FF.style.height = this.height + "px"
      }
      eq(FF) {
        return this.left == FF.left && this.top == FF.top && this.width == FF.width && this.height == FF.height && this.className == FF.className
      }
      static forRange(FF, jF, pF) {
        if (pF.empty) {
          let HF = FF.coordsAtPos(pF.head, pF.assoc || 1);
          if (!HF) return [];
          let oF = wo(FF);
          return [new So(jF, HF.left - oF.left, HF.top - oF.top, null, HF.bottom - HF.top)]
        }
        return function(FF, jF, pF) {
          if (pF.to <= FF.viewport.from || pF.from >= FF.viewport.to) return [];
          let HF = Math.max(pF.from, FF.viewport.from),
            oF = Math.min(pF.to, FF.viewport.to),
            vF = FF.textDirection == zj.LTR,
            WF = FF.contentDOM,
            tF = WF.getBoundingClientRect(),
            KF = wo(FF),
            zF = WF.querySelector(".cm-line"),
            CF = zF && window.getComputedStyle(zF),
            qF = tF.left + (CF ? parseInt(CF.paddingLeft) + Math.min(0, parseInt(CF.textIndent)) : 0),
            gF = tF.right - (CF ? parseInt(CF.paddingRight) : 0),
            iF = Up(FF, HF, 1),
            lF = Up(FF, oF, -1),
            sF = iF.type == TF.Text ? iF : null,
            ZF = lF.type == TF.Text ? lF : null;
          sF && (FF.lineWrapping || iF.widgetLineBreaks) && (sF = co(FF, HF, 1, sF));
          ZF && (FF.lineWrapping || lF.widgetLineBreaks) && (ZF = co(FF, oF, -1, ZF));
          if (sF && ZF && sF.from == ZF.from && sF.to == ZF.to) return JF(RF(pF.from, pF.to, sF));
          {
            let jF = sF ? RF(pF.from, null, sF) : DF(iF, !1),
              HF = ZF ? RF(null, pF.to, ZF) : DF(lF, !0),
              oF = [];
            return (sF || iF).to < (ZF || lF).from - (sF && ZF ? 1 : 0) || iF.widgetLineBreaks > 1 && jF.bottom + FF.defaultLineHeight / 2 < HF.top ? oF.push(yF(qF, jF.bottom, gF, HF.top)) : jF.bottom < HF.top && FF.elementAtHeight((jF.bottom + HF.top) / 2).type == TF.Text && (jF.bottom = HF.top = (jF.bottom + HF.top) / 2), JF(jF).concat(oF).concat(JF(HF))
          }

          function yF(FF, pF, HF, oF) {
            return new So(jF, FF - KF.left, pF - KF.top, Math.max(0, HF - FF), oF - pF)
          }

          function JF(FF) {
            let {
              top: jF,
              bottom: pF,
              horizontal: HF
            } = FF, oF = [];
            for (let vF = 0; vF < HF.length; vF += 2) oF.push(yF(HF[vF], jF, HF[vF + 1], pF));
            return oF
          }

          function RF(jF, pF, HF) {
            let oF = 1e9,
              WF = -1e9,
              tF = [];

            function KF(jF, pF, KF, zF, CF) {
              let iF = FF.coordsAtPos(jF, jF == HF.to ? -2 : 2),
                lF = FF.coordsAtPos(KF, KF == HF.from ? 2 : -2);
              iF && lF && (oF = Math.min(iF.top, lF.top, oF), WF = Math.max(iF.bottom, lF.bottom, WF), CF == zj.LTR ? tF.push(vF && pF ? qF : iF.left, vF && zF ? gF : lF.right) : tF.push(!vF && zF ? qF : lF.left, !vF && pF ? gF : iF.right))
            }
            let zF = null !== jF && void 0 !== jF ? jF : HF.from,
              CF = null !== pF && void 0 !== pF ? pF : HF.to;
            for (let vF of FF.GjF)
              if (vF.to > zF && vF.from < CF)
                for (let HF = Math.max(vF.from, zF), oF = Math.min(vF.to, CF);;) {
                  let vF = FF.state.doc.lineAt(HF);
                  for (let WF of FF.bidiSpans(vF)) {
                    let FF = WF.from + vF.from,
                      tF = WF.to + vF.from;
                    if (FF >= oF) break;
                    tF > HF && KF(Math.max(FF, HF), null == jF && FF <= zF, Math.min(tF, oF), null == pF && tF >= CF, WF.dir)
                  }
                  if (HF = vF.to + 1, HF >= oF) break
                }
            return 0 == tF.length && KF(zF, null == jF, CF, null == pF, FF.textDirection), {
              top: oF,
              bottom: WF,
              horizontal: tF
            }
          }

          function DF(FF, jF) {
            let pF = tF.top + (jF ? FF.top : FF.bottom);
            return {
              top: pF,
              bottom: pF,
              horizontal: []
            }
          }
        }(FF, jF, pF)
      }
    }

    function wo(FF) {
      let jF = FF.scrollDOM.getBoundingClientRect();
      return {
        left: (FF.textDirection == zj.LTR ? jF.left : jF.right - FF.scrollDOM.clientWidth * FF.scaleX) - FF.scrollDOM.scrollLeft * FF.scaleX,
        top: jF.top - FF.scrollDOM.scrollTop * FF.scaleY
      }
    }

    function co(FF, jF, pF, HF) {
      let oF = FF.coordsAtPos(jF, 2 * pF);
      if (!oF) return HF;
      let vF = FF.dom.getBoundingClientRect(),
        WF = (oF.top + oF.bottom) / 2,
        tF = FF.posAtCoords({
          x: vF.left + 1,
          y: WF
        }),
        KF = FF.posAtCoords({
          x: vF.right - 1,
          y: WF
        });
      return null == tF || null == KF ? HF : {
        from: Math.max(HF.from, Math.min(tF, KF)),
        to: Math.min(HF.to, Math.max(tF, KF))
      }
    }
    class uo {
      constructor(FF, jF) {
        this.view = FF, this.layer = jF, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = {
          read: this.measure.bind(this),
          write: this.draw.bind(this)
        }, this.dom = FF.scrollDOM.appendChild(document.createElement("div")), this.dom.classList.add("cm-layer"), jF.above && this.dom.classList.add("cm-layer-above"), jF.class && this.dom.classList.add(jF.class), this.scale(), this.dom.setAttribute("aria-hidden", "true"), this.setOrder(FF.state), FF.requestMeasure(this.measureReq), jF.mount && jF.mount(this.dom, FF)
      }
      update(FF) {
        FF.startState.facet(ro) != FF.state.facet(ro) && this.setOrder(FF.state), (this.layer.update(FF, this.dom) || FF.geometryChanged) && (this.scale(), FF.view.requestMeasure(this.measureReq))
      }
      docViewUpdate(FF) {
        !1 !== this.layer.updateOnDocViewUpdate && FF.requestMeasure(this.measureReq)
      }
      setOrder(FF) {
        let jF = 0,
          pF = FF.facet(ro);
        for (; jF < pF.length && pF[jF] != this.layer;) jF++;
        this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - jF)
      }
      measure() {
        return this.layer.markers(this.view)
      }
      scale() {
        let {
          scaleX: FF,
          scaleY: jF
        } = this.view;
        FF == this.scaleX && jF == this.scaleY || (this.scaleX = FF, this.scaleY = jF, this.dom.style.transform = `scale(${1/FF}, ${1/jF})`)
      }
      draw(FF) {
        if (FF.length != this.drawn.length || FF.some(((FF, jF) => {
            return pF = FF, HF = this.drawn[jF], !(pF.constructor == HF.constructor && pF.eq(HF));
            var pF, HF
          }))) {
          let jF = this.dom.firstChild,
            pF = 0;
          for (let HF of FF) HF.update && jF && HF.constructor && this.drawn[pF].constructor && HF.update(jF, this.drawn[pF]) ? (jF = jF.nextSibling, pF++) : this.dom.insertBefore(HF.draw(), jF);
          for (; jF;) {
            let FF = jF.nextSibling;
            jF.remove(), jF = FF
          }
          this.drawn = FF, OF.webkit && (this.dom.style.display = this.dom.firstChild ? "" : "none")
        }
      }
      destroy() {
        this.layer.destroy && this.layer.destroy(this.dom, this.view), this.dom.remove()
      }
    }
    const ro = HF.r.define();

    function ko(FF) {
      return [rj.define((jF => new uo(jF, FF))), ro.of(FF)]
    }
    const Po = HF.r.define({
      combine: FF => (0, HF.S)(FF, {
        cursorBlinkRate: 1200,
        drawRangeCursor: !0,
        iosSelectionHandles: !0
      }, {
        cursorBlinkRate: (FF, jF) => Math.min(FF, jF),
        drawRangeCursor: (FF, jF) => FF || jF
      })
    });

    function No() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Po.of(FF), jv, Hv, ov, Bj.of(!0)]
    }

    function Fv(FF) {
      return FF.startState.facet(Po) != FF.state.facet(Po)
    }
    const jv = ko({
      above: !0,
      markers(FF) {
        let {
          state: jF
        } = FF, pF = jF.facet(Po), oF = [];
        for (let vF of jF.selection.TZ) {
          let WF = vF == jF.selection.main;
          if (vF.empty || pF.drawRangeCursor && !(WF && OF.ios && pF.iosSelectionHandles)) {
            let jF = WF ? "cm-cursor cm-cursor-primary" : "cm-cursor cm-cursor-secondary",
              pF = vF.empty ? vF : HF.l.cursor(vF.head, vF.assoc);
            for (let HF of So.forRange(FF, jF, pF)) oF.push(HF)
          }
        }
        return oF
      },
      update(FF, jF) {
        FF.transactions.some((FF => FF.selection)) && (jF.style.animationName = "cm-blink" == jF.style.animationName ? "cm-blink2" : "cm-blink");
        let pF = Fv(FF);
        return pF && pv(FF.state, jF), FF.docChanged || FF.selectionSet || pF
      },
      mount(FF, jF) {
        pv(jF.state, FF)
      },
      class: "cm-cursorLayer"
    });

    function pv(FF, jF) {
      jF.style.animationDuration = FF.facet(Po).cursorBlinkRate + "ms"
    }
    const Hv = ko({
        above: !1,
        markers(FF) {
          let jF = [],
            {
              main: pF,
              TZ: oF
            } = FF.state.selection;
          for (let HF of oF)
            if (!HF.empty)
              for (let pF of So.forRange(FF, "cm-selectionBackground", HF)) jF.push(pF);
          if (OF.ios && !pF.empty && FF.state.facet(Po).iosSelectionHandles) {
            for (let oF of So.forRange(FF, "cm-selectionHandle cm-selectionHandle-start", HF.l.cursor(pF.from, 1))) jF.push(oF);
            for (let oF of So.forRange(FF, "cm-selectionHandle cm-selectionHandle-end", HF.l.cursor(pF.to, 1))) jF.push(oF)
          }
          return jF
        },
        update: (FF, jF) => FF.docChanged || FF.selectionSet || FF.viewportChanged || Fv(FF),
        class: "cm-selectionLayer"
      }),
      ov = HF.v.highest(mo.theme({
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
      vv = HF.D.define({
        map: (FF, jF) => null == FF ? null : jF.mapPos(FF)
      }),
      Wv = HF.H.define({
        create: () => null,
        update: (FF, jF) => (null != FF && (FF = jF.changes.mapPos(FF)), jF.effects.reduce(((FF, jF) => jF.is(vv) ? jF.value : FF), FF))
      }),
      tv = rj.fromClass(class {
        constructor(FF) {
          this.view = FF, this.cursor = null, this.measureReq = {
            read: this.readPos.bind(this),
            write: this.drawCursor.bind(this)
          }
        }
        update(FF) {
          var jF;
          let pF = FF.state.field(Wv);
          null == pF ? null != this.cursor && (null === (jF = this.cursor) || void 0 === jF || jF.remove(), this.cursor = null) : (this.cursor || (this.cursor = this.view.scrollDOM.appendChild(document.createElement("div")), this.cursor.className = "cm-dropCursor"), (FF.startState.field(Wv) != pF || FF.docChanged || FF.geometryChanged) && this.view.requestMeasure(this.measureReq))
        }
        readPos() {
          let {
            view: FF
          } = this, jF = FF.state.field(Wv), pF = null != jF && FF.coordsAtPos(jF);
          if (!pF) return null;
          let HF = FF.scrollDOM.getBoundingClientRect();
          return {
            left: pF.left - HF.left + FF.scrollDOM.scrollLeft * FF.scaleX,
            top: pF.top - HF.top + FF.scrollDOM.scrollTop * FF.scaleY,
            height: pF.bottom - pF.top
          }
        }
        drawCursor(FF) {
          if (this.cursor) {
            let {
              scaleX: jF,
              scaleY: pF
            } = this.view;
            FF ? (this.cursor.style.left = FF.left / jF + "px", this.cursor.style.top = FF.top / pF + "px", this.cursor.style.height = FF.height / pF + "px") : this.cursor.style.left = "-100000px"
          }
        }
        destroy() {
          this.cursor && this.cursor.remove()
        }
        setDropPos(FF) {
          this.view.state.field(Wv) != FF && this.view.dispatch({
            effects: vv.of(FF)
          })
        }
      }, {
        eventObservers: {
          dragover(FF) {
            this.setDropPos(this.view.posAtCoords({
              x: FF.clientX,
              y: FF.clientY
            }))
          },
          dragleave(FF) {
            FF.target != this.view.contentDOM && this.view.contentDOM.contains(FF.relatedTarget) || this.setDropPos(null)
          },
          dragend() {
            this.setDropPos(null)
          },
          drop() {
            this.setDropPos(null)
          }
        }
      });

    function Kv() {
      return [Wv, tv]
    }

    function zv(FF, jF, pF, HF, oF) {
      jF.lastIndex = 0;
      for (let vF, WF = FF.iterRange(pF, HF), tF = pF; !WF.next().done; tF += WF.value.length)
        if (!WF.lineBreak)
          for (; vF = jF.exec(WF.value);) oF(tF + vF.index, vF)
    }
    class Cv {
      constructor(FF) {
        const {
          regexp: jF,
          decoration: pF,
          decorate: HF,
          boundary: oF,
          maxLength: vF = 1e3
        } = FF;
        if (!jF.global) throw new RangeError("The regular expression given to MatchDecorator should have its 'g' flag set");
        if (this.regexp = jF, HF) this.addMatch = (FF, jF, pF, oF) => HF(oF, pF, pF + FF[0].length, FF, jF);
        else if ("function" == typeof pF) this.addMatch = (FF, jF, HF, oF) => {
          let vF = pF(FF, jF, HF);
          vF && oF(HF, HF + FF[0].length, vF)
        };
        else {
          if (!pF) throw new RangeError("Either 'decorate' or 'decoration' should be provided to MatchDecorator");
          this.addMatch = (FF, jF, HF, oF) => oF(HF, HF + FF[0].length, pF)
        }
        this.boundary = oF, this.maxLength = vF
      }
      createDeco(FF) {
        let jF = new HF.w,
          pF = jF.add.bind(jF);
        for (let {
            from: HF,
            to: oF
          }
          of
          function(FF, jF) {
            let pF = FF.GjF;
            if (1 == pF.length && pF[0].from == FF.viewport.from && pF[0].to == FF.viewport.to) return pF;
            let HF = [];
            for (let {
                from: oF,
                to: vF
              }
              of pF) oF = Math.max(FF.state.doc.lineAt(oF).from, oF - jF), vF = Math.min(FF.state.doc.lineAt(vF).to, vF + jF), HF.length && HF[HF.length - 1].to >= oF ? HF[HF.length - 1].to = vF : HF.push({
              from: oF,
              to: vF
            });
            return HF
          }(FF, this.maxLength)) zv(FF.state.doc, this.regexp, HF, oF, ((jF, HF) => this.addMatch(HF, FF, jF, pF)));
        return jF.finish()
      }
      updateDeco(FF, jF) {
        let pF = 1e9,
          HF = -1;
        return FF.docChanged && FF.changes.iterChanges(((jF, oF, vF, WF) => {
          WF >= FF.view.viewport.from && vF <= FF.view.viewport.to && (pF = Math.min(vF, pF), HF = Math.max(WF, HF))
        })), FF.viewportMoved || HF - pF > 1e3 ? this.createDeco(FF.view) : HF > -1 ? this.updateRange(FF.view, jF.map(FF.changes), pF, HF) : jF
      }
      updateRange(FF, jF, pF, HF) {
        for (let oF of FF.GjF) {
          let vF = Math.max(oF.from, pF),
            WF = Math.min(oF.to, HF);
          if (WF >= vF) {
            let pF = FF.state.doc.lineAt(vF),
              HF = pF.to < WF ? FF.state.doc.lineAt(WF) : pF,
              tF = Math.max(oF.from, pF.from),
              KF = Math.min(oF.to, HF.to);
            if (this.boundary) {
              for (; vF > pF.from; vF--)
                if (this.boundary.test(pF.text[vF - 1 - pF.from])) {
                  tF = vF;
                  break
                } for (; WF < HF.to; WF++)
                if (this.boundary.test(HF.text[WF - HF.from])) {
                  KF = WF;
                  break
                }
            }
            let zF, CF = [],
              qF = (FF, jF, pF) => CF.push(pF.range(FF, jF));
            if (pF == HF)
              for (this.regexp.lastIndex = tF - pF.from;
                (zF = this.regexp.exec(pF.text)) && zF.index < KF - pF.from;) this.addMatch(zF, FF, zF.index + pF.from, qF);
            else zv(FF.state.doc, this.regexp, tF, KF, ((jF, pF) => this.addMatch(pF, FF, jF, qF)));
            jF = jF.update({
              filterFrom: tF,
              filterTo: KF,
              filter: (FF, jF) => FF < tF || jF > KF,
              add: CF
            })
          }
        }
        return jF
      }
    }
    const qv = null != /x/.unicode ? "gu" : "g",
      gv = new RegExp("[\0-\b\n-\x1f\x7f-\x9f\xad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]", qv),
      iv = {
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
    let lv = null;
    const sv = HF.r.define({
      combine(FF) {
        let jF = (0, HF.S)(FF, {
          render: null,
          specialChars: gv,
          addSpecialChars: null
        });
        return (jF.replaceTabs = ! function() {
          var FF;
          if (null == lv && "undefined" != typeof document && document.body) {
            let jF = document.body.style;
            lv = null != (null !== (FF = jF.tabSize) && void 0 !== FF ? FF : jF.MozTabSize)
          }
          return lv || !1
        }()) && (jF.specialChars = new RegExp("\t|" + jF.specialChars.source, qv)), jF.addSpecialChars && (jF.specialChars = new RegExp(jF.specialChars.source + "|" + jF.addSpecialChars.source, qv)), jF
      }
    });

    function Zv() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [sv.of(FF), yv || (yv = rj.fromClass(class {
        constructor(FF) {
          this.view = FF, this.hj = LF.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(FF.state.facet(sv)), this.hj = this.decorator.createDeco(FF)
        }
        makeDecorator(FF) {
          return new Cv({
            regexp: FF.specialChars,
            decoration: (jF, pF, oF) => {
              let {
                doc: vF
              } = pF.state, WF = (0, HF.P)(jF[0], 0);
              if (9 == WF) {
                let FF = vF.lineAt(oF),
                  jF = pF.state.tabSize,
                  WF = (0, HF.U)(FF.text, jF, oF - FF.from);
                return LF.replace({
                  widget: new Rv((jF - WF % jF) * this.view.defaultCharacterWidth / this.view.scaleX)
                })
              }
              return this.decorationCache[WF] || (this.decorationCache[WF] = LF.replace({
                widget: new Jv(FF, WF)
              }))
            },
            boundary: FF.replaceTabs ? void 0 : /[^]/
          })
        }
        update(FF) {
          let jF = FF.state.facet(sv);
          FF.startState.facet(sv) != jF ? (this.decorator = this.makeDecorator(jF), this.hj = this.decorator.createDeco(FF.view)) : this.hj = this.decorator.updateDeco(FF, this.hj)
        }
      }, {
        hj: FF => FF.hj
      }))]
    }
    let yv = null;
    class Jv extends MF {
      constructor(FF, jF) {
        super(), this.options = FF, this.code = jF
      }
      eq(FF) {
        return FF.code == this.code
      }
      toDOM(FF) {
        let jF = function(FF) {
            return FF >= 32 ? "\u2022" : 10 == FF ? "\u2424" : String.fromCharCode(9216 + FF)
          }(this.code),
          pF = FF.state.phrase("Control character") + " " + (iv[this.code] || "0x" + this.code.toString(16)),
          HF = this.options.render && this.options.render(this.code, pF, jF);
        if (HF) return HF;
        let oF = document.createElement("span");
        return oF.textContent = jF, oF.title = pF, oF.setAttribute("aria-label", pF), oF.className = "cm-specialChar", oF
      }
      ignoreEvent() {
        return !1
      }
    }
    class Rv extends MF {
      constructor(FF) {
        super(), this.width = FF
      }
      eq(FF) {
        return FF.width == this.width
      }
      toDOM() {
        let FF = document.createElement("span");
        return FF.textContent = "\t", FF.className = "cm-tab", FF.style.width = this.width + "px", FF
      }
      ignoreEvent() {
        return !1
      }
    }

    function Dv() {
      return bv
    }
    const hv = LF.line({
        class: "cm-activeLine"
      }),
      bv = rj.fromClass(class {
        constructor(FF) {
          this.hj = this.getDeco(FF)
        }
        update(FF) {
          (FF.docChanged || FF.selectionSet) && (this.hj = this.getDeco(FF.view))
        }
        getDeco(FF) {
          let jF = -1,
            pF = [];
          for (let HF of FF.state.selection.TZ) {
            let oF = FF.lineBlockAt(HF.head);
            oF.from > jF && (pF.push(hv.range(oF.from)), jF = oF.from)
          }
          return LF.set(pF)
        }
      }, {
        hj: FF => FF.hj
      });
    class Ov extends MF {
      constructor(FF) {
        super(), this.content = FF
      }
      toDOM(FF) {
        let jF = document.createElement("span");
        return jF.className = "cm-placeholder", jF.style.pointerEvents = "none", jF.appendChild("string" == typeof this.content ? document.createTextNode(this.content) : "function" == typeof this.content ? this.content(FF) : this.content.cloneNode(!0)), jF.setAttribute("aria-hidden", "true"), jF
      }
      coordsAt(FF) {
        let jF = FF.firstChild ? UF(FF.firstChild) : [];
        if (!jF.length) return null;
        let pF = window.getComputedStyle(FF.parentNode),
          HF = uF(jF[0], "rtl" != pF.direction),
          oF = parseInt(pF.lineHeight);
        return HF.bottom - HF.top > 1.5 * oF ? {
          left: HF.left,
          right: HF.right,
          top: HF.top,
          bottom: HF.top + oF
        } : HF
      }
      ignoreEvent() {
        return !1
      }
    }

    function Yv(FF) {
      let jF = rj.fromClass(class {
        constructor(jF) {
          this.view = jF, this.placeholder = FF ? LF.set([LF.widget({
            widget: new Ov(FF),
            side: 1
          }).range(0)]) : LF.none
        }
        get hj() {
          return this.view.state.doc.length ? LF.none : this.placeholder
        }
      }, {
        hj: FF => FF.hj
      });
      return "string" == typeof FF ? [jF, mo.contentAttributes.of({
        "aria-placeholder": FF
      })] : jF
    }
    const Xv = 2e3;

    function Qv(FF, jF) {
      let pF = FF.posAtCoords({
          x: jF.clientX,
          y: jF.clientY
        }, !1),
        oF = FF.state.doc.lineAt(pF),
        vF = pF - oF.from,
        WF = vF > Xv ? -1 : vF == oF.length ? function(FF, jF) {
          let pF = FF.coordsAtPos(FF.viewport.from);
          return pF ? Math.round(Math.abs((pF.left - jF) / FF.defaultCharacterWidth)) : -1
        }(FF, jF.clientX) : (0, HF.U)(oF.text, FF.state.tabSize, pF - oF.from);
      return {
        line: oF.number,
        col: WF,
        off: vF
      }
    }

    function mv(FF, jF) {
      let pF = Qv(FF, jF),
        oF = FF.state.selection;
      return pF ? {
        update(FF) {
          if (FF.docChanged) {
            let jF = FF.changes.mapPos(FF.startState.doc.line(pF.line).from),
              HF = FF.state.doc.lineAt(jF);
            pF = {
              line: HF.number,
              col: pF.col,
              off: Math.min(pF.off, HF.length)
            }, oF = oF.map(FF.changes)
          }
        },
        get(jF, vF, WF) {
          let tF = Qv(FF, jF);
          if (!tF) return oF;
          let KF = function(FF, jF, pF) {
            let oF = Math.min(jF.line, pF.line),
              vF = Math.max(jF.line, pF.line),
              WF = [];
            if (jF.off > Xv || pF.off > Xv || jF.col < 0 || pF.col < 0) {
              let tF = Math.min(jF.off, pF.off),
                KF = Math.max(jF.off, pF.off);
              for (let jF = oF; jF <= vF; jF++) {
                let pF = FF.doc.line(jF);
                pF.length <= KF && WF.push(HF.l.range(pF.from + tF, pF.to + KF))
              }
            } else {
              let tF = Math.min(jF.col, pF.col),
                KF = Math.max(jF.col, pF.col);
              for (let jF = oF; jF <= vF; jF++) {
                let pF = FF.doc.line(jF),
                  oF = (0, HF.Y)(pF.text, tF, FF.tabSize, !0);
                if (oF < 0) WF.push(HF.l.cursor(pF.to));
                else {
                  let jF = (0, HF.Y)(pF.text, KF, FF.tabSize);
                  WF.push(HF.l.range(pF.from + oF, pF.from + jF))
                }
              }
            }
            return WF
          }(FF.state, pF, tF);
          return KF.length ? WF ? HF.l.create(KF.concat(oF.TZ)) : HF.l.create(KF) : oF
        }
      } : null
    }

    function Iv(FF) {
      let jF = (null === FF || void 0 === FF ? void 0 : FF.eventFilter) || (FF => FF.altKey && 0 == FF.button);
      return mo.mouseSelectionStyle.of(((FF, pF) => jF(pF) ? mv(FF, pF) : null))
    }
    const Mv = {
        Alt: [18, FF => !!FF.altKey],
        Control: [17, FF => !!FF.ctrlKey],
        Shift: [16, FF => !!FF.shiftKey],
        Meta: [91, FF => !!FF.metaKey]
      },
      Tv = {
        style: "cursor: crosshair"
      };

    function Lv() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        [jF, pF] = Mv[FF.key || "Alt"],
        HF = rj.fromClass(class {
          constructor(FF) {
            this.view = FF, this.isDown = !1
          }
          set(FF) {
            this.isDown != FF && (this.isDown = FF, this.view.update([]))
          }
        }, {
          eventObservers: {
            keydown(FF) {
              this.set(FF.keyCode == jF || pF(FF))
            },
            keyup(FF) {
              FF.keyCode != jF && pF(FF) || this.set(!1)
            },
            mousemove(FF) {
              this.set(pF(FF))
            }
          }
        });
      return [HF, mo.contentAttributes.of((FF => {
        var jF;
        return (null === (jF = FF.plugin(HF)) || void 0 === jF ? void 0 : jF.isDown) ? Tv : null
      }))]
    }
    const xv = "-10000px";
    class fv {
      constructor(FF, jF, pF, HF) {
        this.facet = jF, this.createTooltipView = pF, this.removeTooltipView = HF, this.input = FF.state.facet(jF), this.tooltips = this.input.filter((FF => FF));
        let oF = null;
        this.tooltipViews = this.tooltips.map((FF => oF = pF(FF, oF)))
      }
      update(FF, jF) {
        var pF;
        let HF = FF.state.facet(this.facet),
          oF = HF.filter((FF => FF));
        if (HF === this.input) {
          for (let jF of this.tooltipViews) jF.update && jF.update(FF);
          return !1
        }
        let vF = [],
          WF = jF ? [] : null;
        for (let tF = 0; tF < oF.length; tF++) {
          let pF = oF[tF],
            HF = -1;
          if (pF) {
            for (let FF = 0; FF < this.tooltips.length; FF++) {
              let jF = this.tooltips[FF];
              jF && jF.create == pF.create && (HF = FF)
            }
            if (HF < 0) vF[tF] = this.createTooltipView(pF, tF ? vF[tF - 1] : null), WF && (WF[tF] = !!pF.above);
            else {
              let pF = vF[tF] = this.tooltipViews[HF];
              WF && (WF[tF] = jF[HF]), pF.update && pF.update(FF)
            }
          }
        }
        for (let tF of this.tooltipViews) vF.indexOf(tF) < 0 && (this.removeTooltipView(tF), null === (pF = tF.destroy) || void 0 === pF || pF.call(tF));
        return jF && (WF.forEach(((FF, pF) => jF[pF] = FF)), jF.length = WF.length), this.input = HF, this.tooltips = oF, this.tooltipViews = vF, !0
      }
    }

    function av(FF) {
      let jF = FF.dom.ownerDocument.documentElement;
      return {
        top: 0,
        left: 0,
        bottom: jF.clientHeight,
        right: jF.clientWidth
      }
    }
    const Vv = HF.r.define({
        combine: FF => {
          var jF, pF, HF;
          return {
            position: OF.ios ? "absolute" : (null === (jF = FF.find((FF => FF.position))) || void 0 === jF ? void 0 : jF.position) || "fixed",
            parent: (null === (pF = FF.find((FF => FF.parent))) || void 0 === pF ? void 0 : pF.parent) || null,
            tooltipSpace: (null === (HF = FF.find((FF => FF.tooltipSpace))) || void 0 === HF ? void 0 : HF.tooltipSpace) || av
          }
        }
      }),
      Ev = new WeakMap,
      dv = rj.fromClass(class {
        constructor(FF) {
          this.view = FF, this.above = [], this.inView = !0, this.madeAbsolute = !1, this.lastTransaction = 0, this.measureTimeout = -1;
          let jF = FF.state.facet(Vv);
          this.position = jF.position, this.parent = jF.parent, this.classes = FF.themeClasses, this.createContainer(), this.measureReq = {
            read: this.readMeasure.bind(this),
            write: this.writeMeasure.bind(this),
            key: this
          }, this.resizeObserver = "function" == typeof ResizeObserver ? new ResizeObserver((() => this.measureSoon())) : null, this.manager = new fv(FF, Uv, ((FF, jF) => this.createTooltip(FF, jF)), (FF => {
            this.resizeObserver && this.resizeObserver.unobserve(FF.dom), FF.dom.remove()
          })), this.above = this.manager.tooltips.map((FF => !!FF.above)), this.intersectionObserver = "function" == typeof IntersectionObserver ? new IntersectionObserver((FF => {
            Date.now() > this.lastTransaction - 50 && FF.length > 0 && FF[FF.length - 1].intersectionRatio < 1 && this.measureSoon()
          }), {
            threshold: [1]
          }) : null, this.observeIntersection(), FF.win.addEventListener("resize", this.measureSoon = this.measureSoon.bind(this)), this.maybeMeasure()
        }
        createContainer() {
          this.parent ? (this.container = document.createElement("div"), this.container.style.position = "relative", this.container.className = this.view.themeClasses, this.parent.appendChild(this.container)) : this.container = this.view.dom
        }
        observeIntersection() {
          if (this.intersectionObserver) {
            this.intersectionObserver.disconnect();
            for (let FF of this.manager.tooltipViews) this.intersectionObserver.observe(FF.dom)
          }
        }
        measureSoon() {
          this.measureTimeout < 0 && (this.measureTimeout = setTimeout((() => {
            this.measureTimeout = -1, this.maybeMeasure()
          }), 50))
        }
        update(FF) {
          FF.transactions.length && (this.lastTransaction = Date.now());
          let jF = this.manager.update(FF, this.above);
          jF && this.observeIntersection();
          let pF = jF || FF.geometryChanged,
            HF = FF.state.facet(Vv);
          if (HF.position != this.position && !this.madeAbsolute) {
            this.position = HF.position;
            for (let FF of this.manager.tooltipViews) FF.dom.style.position = this.position;
            pF = !0
          }
          if (HF.parent != this.parent) {
            this.parent && this.container.remove(), this.parent = HF.parent, this.createContainer();
            for (let FF of this.manager.tooltipViews) this.container.appendChild(FF.dom);
            pF = !0
          } else this.parent && this.view.themeClasses != this.classes && (this.classes = this.container.className = this.view.themeClasses);
          pF && this.maybeMeasure()
        }
        createTooltip(FF, jF) {
          let pF = FF.create(this.view),
            HF = jF ? jF.dom : null;
          if (pF.dom.classList.add("cm-tooltip"), FF.arrow && !pF.dom.querySelector(".cm-tooltip > .cm-tooltip-arrow")) {
            let FF = document.createElement("div");
            FF.className = "cm-tooltip-arrow", pF.dom.appendChild(FF)
          }
          return pF.dom.style.position = this.position, pF.dom.style.top = xv, pF.dom.style.left = "0px", this.container.insertBefore(pF.dom, HF), pF.mount && pF.mount(this.view), this.resizeObserver && this.resizeObserver.observe(pF.dom), pF
        }
        destroy() {
          var FF, jF, pF;
          this.view.win.removeEventListener("resize", this.measureSoon);
          for (let HF of this.manager.tooltipViews) HF.dom.remove(), null === (FF = HF.destroy) || void 0 === FF || FF.call(HF);
          this.parent && this.container.remove(), null === (jF = this.resizeObserver) || void 0 === jF || jF.disconnect(), null === (pF = this.intersectionObserver) || void 0 === pF || pF.disconnect(), clearTimeout(this.measureTimeout)
        }
        readMeasure() {
          let FF = 1,
            jF = 1,
            pF = !1;
          if ("fixed" == this.position && this.manager.tooltipViews.length) {
            let {
              dom: FF
            } = this.manager.tooltipViews[0];
            if (OF.safari) {
              let jF = FF.getBoundingClientRect();
              pF = Math.abs(jF.top + 1e4) > 1 || Math.abs(jF.left) > 1
            } else pF = !!FF.offsetParent && FF.offsetParent != this.container.ownerDocument.body
          }
          if (pF || "absolute" == this.position)
            if (this.parent) {
              let pF = this.parent.getBoundingClientRect();
              pF.width && pF.height && (FF = pF.width / this.parent.offsetWidth, jF = pF.height / this.parent.offsetHeight)
            } else({
              scaleX: FF,
              scaleY: jF
            } = this.view.viewState);
          let HF = this.view.scrollDOM.getBoundingClientRect(),
            oF = tp(this.view);
          return {
            visible: {
              left: HF.left + oF.left,
              top: HF.top + oF.top,
              right: HF.right - oF.right,
              bottom: HF.bottom - oF.bottom
            },
            parent: this.parent ? this.container.getBoundingClientRect() : this.view.dom.getBoundingClientRect(),
            pos: this.manager.tooltips.map(((FF, jF) => {
              let pF = this.manager.tooltipViews[jF];
              return pF.getCoords ? pF.getCoords(FF.pos) : this.view.coordsAtPos(FF.pos)
            })),
            size: this.manager.tooltipViews.map((FF => {
              let {
                dom: jF
              } = FF;
              return jF.getBoundingClientRect()
            })),
            space: this.view.state.facet(Vv).tooltipSpace(this.view),
            scaleX: FF,
            scaleY: jF,
            makeAbsolute: pF
          }
        }
        writeMeasure(FF) {
          var jF;
          if (FF.makeAbsolute) {
            this.madeAbsolute = !0, this.position = "absolute";
            for (let FF of this.manager.tooltipViews) FF.dom.style.position = "absolute"
          }
          let {
            visible: pF,
            space: HF,
            scaleX: oF,
            scaleY: vF
          } = FF, WF = [];
          for (let tF = 0; tF < this.manager.tooltips.length; tF++) {
            let KF = this.manager.tooltips[tF],
              zF = this.manager.tooltipViews[tF],
              {
                dom: CF
              } = zF,
              qF = FF.pos[tF],
              gF = FF.size[tF];
            if (!qF || !1 !== KF.clip && (qF.bottom <= Math.max(pF.top, HF.top) || qF.top >= Math.min(pF.bottom, HF.bottom) || qF.right < Math.max(pF.left, HF.left) - .1 || qF.left > Math.min(pF.right, HF.right) + .1)) {
              CF.style.top = xv;
              continue
            }
            let iF = KF.arrow ? zF.dom.querySelector(".cm-tooltip-arrow") : null,
              lF = iF ? 7 : 0,
              sF = gF.right - gF.left,
              ZF = null !== (jF = Ev.get(zF)) && void 0 !== jF ? jF : gF.bottom - gF.top,
              yF = zF.offset || Av,
              JF = this.view.textDirection == zj.LTR,
              RF = gF.width > HF.right - HF.left ? JF ? HF.left : HF.right - gF.width : JF ? Math.max(HF.left, Math.min(qF.left - (iF ? 14 : 0) + yF.x, HF.right - sF)) : Math.min(Math.max(HF.left, qF.left - sF + (iF ? 14 : 0) - yF.x), HF.right - sF),
              DF = this.above[tF];
            !KF.strictSide && (DF ? qF.top - ZF - lF - yF.y < HF.top : qF.bottom + ZF + lF + yF.y > HF.bottom) && DF == HF.bottom - qF.bottom > qF.top - HF.top && (DF = this.above[tF] = !DF);
            let hF = (DF ? qF.top - HF.top : HF.bottom - qF.bottom) - lF;
            if (hF < ZF && !1 !== zF.resize) {
              if (hF < this.view.defaultLineHeight) {
                CF.style.top = xv;
                continue
              }
              Ev.set(zF, ZF), CF.style.height = (ZF = hF) / vF + "px"
            } else CF.style.height && (CF.style.height = "");
            let bF = DF ? qF.top - ZF - lF - yF.y : qF.bottom + lF + yF.y,
              OF = RF + sF;
            if (!0 !== zF.overlap)
              for (let FF of WF) FF.left < OF && FF.right > RF && FF.top < bF + ZF && FF.bottom > bF && (bF = DF ? FF.top - ZF - 2 - lF : FF.bottom + lF + 2);
            if ("absolute" == this.position ? (CF.style.top = (bF - FF.parent.top) / vF + "px", nv(CF, (RF - FF.parent.left) / oF)) : (CF.style.top = bF / vF + "px", nv(CF, RF / oF)), iF) {
              let FF = qF.left + (JF ? yF.x : -yF.x) - (RF + 14 - 7);
              iF.style.left = FF / oF + "px"
            }!0 !== zF.overlap && WF.push({
              left: RF,
              top: bF,
              right: OF,
              bottom: bF + ZF
            }), CF.classList.toggle("cm-tooltip-above", DF), CF.classList.toggle("cm-tooltip-below", !DF), zF.positioned && zF.positioned(FF.space)
          }
        }
        maybeMeasure() {
          if (this.manager.tooltips.length && (this.view.inView && this.view.requestMeasure(this.measureReq), this.inView != this.view.inView && (this.inView = this.view.inView, !this.inView)))
            for (let FF of this.manager.tooltipViews) FF.dom.style.top = xv
        }
      }, {
        eventObservers: {
          scroll() {
            this.maybeMeasure()
          }
        }
      });

    function nv(FF, jF) {
      let pF = parseInt(FF.style.left, 10);
      (isNaN(pF) || Math.abs(jF - pF) > 1) && (FF.style.left = jF + "px")
    }
    const Bv = mo.baseTheme({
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
      Av = {
        x: 0,
        y: 0
      },
      Uv = HF.r.define({
        enables: [dv, Bv]
      }),
      ev = HF.r.define({
        combine: FF => FF.reduce(((FF, jF) => FF.concat(jF)), [])
      });
    class Gv {
      static create(FF) {
        return new Gv(FF)
      }
      constructor(FF) {
        this.view = FF, this.mounted = !1, this.dom = document.createElement("div"), this.dom.classList.add("cm-tooltip-hover"), this.manager = new fv(FF, ev, ((FF, jF) => this.createHostedView(FF, jF)), (FF => FF.dom.remove()))
      }
      createHostedView(FF, jF) {
        let pF = FF.create(this.view);
        return pF.dom.classList.add("cm-tooltip-section"), this.dom.insertBefore(pF.dom, jF ? jF.dom.nextSibling : this.dom.firstChild), this.mounted && pF.mount && pF.mount(this.view), pF
      }
      mount(FF) {
        for (let jF of this.manager.tooltipViews) jF.mount && jF.mount(FF);
        this.mounted = !0
      }
      positioned(FF) {
        for (let jF of this.manager.tooltipViews) jF.positioned && jF.positioned(FF)
      }
      update(FF) {
        this.manager.update(FF)
      }
      destroy() {
        var FF;
        for (let jF of this.manager.tooltipViews) null === (FF = jF.destroy) || void 0 === FF || FF.call(jF)
      }
      passProp(FF) {
        let jF;
        for (let pF of this.manager.tooltipViews) {
          let HF = pF[FF];
          if (void 0 !== HF)
            if (void 0 === jF) jF = HF;
            else if (jF !== HF) return
        }
        return jF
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
    const Sv = Uv.compute([ev], (FF => {
      let jF = FF.facet(ev);
      return 0 === jF.length ? null : {
        pos: Math.min(...jF.map((FF => FF.pos))),
        end: Math.max(...jF.map((FF => {
          var jF;
          return null !== (jF = FF.end) && void 0 !== jF ? jF : FF.pos
        }))),
        create: Gv.create,
        above: jF[0].above,
        arrow: jF.some((FF => FF.arrow))
      }
    }));
    class wv {
      constructor(FF, jF, pF, HF, oF) {
        this.view = FF, this.source = jF, this.field = pF, this.setHover = HF, this.hoverTime = oF, this.hoverTimeout = -1, this.restartTimeout = -1, this.pending = null, this.lastMove = {
          x: 0,
          y: 0,
          target: FF.dom,
          time: 0
        }, this.checkHover = this.checkHover.bind(this), FF.dom.addEventListener("mouseleave", this.mouseleave = this.mouseleave.bind(this)), FF.dom.addEventListener("mousemove", this.mousemove = this.mousemove.bind(this))
      }
      update() {
        this.pending && (this.pending = null, clearTimeout(this.restartTimeout), this.restartTimeout = setTimeout((() => this.startHover()), 20))
      }
      get active() {
        return this.view.state.field(this.field)
      }
      checkHover() {
        if (this.hoverTimeout = -1, this.active.length) return;
        let FF = Date.now() - this.lastMove.time;
        FF < this.hoverTime ? this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime - FF) : this.startHover()
      }
      startHover() {
        clearTimeout(this.restartTimeout);
        let {
          view: FF,
          lastMove: jF
        } = this, pF = FF.docView.tile.nearest(jF.target);
        if (!pF) return;
        let HF, oF = 1;
        if (pF.isWidget()) HF = pF.posAtStart;
        else {
          if (HF = FF.posAtCoords(jF), null == HF) return;
          let pF = FF.coordsAtPos(HF);
          if (!pF || jF.y < pF.top || jF.y > pF.bottom || jF.x < pF.left - FF.defaultCharacterWidth || jF.x > pF.right + FF.defaultCharacterWidth) return;
          let vF = FF.bidiSpans(FF.state.doc.lineAt(HF)).find((FF => FF.from <= HF && FF.to >= HF)),
            WF = vF && vF.dir == zj.RTL ? -1 : 1;
          oF = jF.x < pF.left ? -WF : WF
        }
        let vF = this.source(FF, HF, oF);
        if (null === vF || void 0 === vF ? void 0 : vF.then) {
          let jF = this.pending = {
            pos: HF
          };
          vF.then((pF => {
            this.pending == jF && (this.pending = null, !pF || Array.isArray(pF) && !pF.length || FF.dispatch({
              effects: this.setHover.of(Array.isArray(pF) ? pF : [pF])
            }))
          }), (jF => Sj(FF.state, jF, "hover tooltip")))
        } else !vF || Array.isArray(vF) && !vF.length || FF.dispatch({
          effects: this.setHover.of(Array.isArray(vF) ? vF : [vF])
        })
      }
      get tooltip() {
        let FF = this.view.plugin(dv),
          jF = FF ? FF.manager.tooltips.findIndex((FF => FF.create == Gv.create)) : -1;
        return jF > -1 ? FF.manager.tooltipViews[jF] : null
      }
      mousemove(FF) {
        var jF, pF;
        this.lastMove = {
          x: FF.clientX,
          y: FF.clientY,
          target: FF.target,
          time: Date.now()
        }, this.hoverTimeout < 0 && (this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime));
        let {
          active: HF,
          tooltip: oF
        } = this;
        if (HF.length && oF && ! function(FF, jF) {
            let pF, {
              left: HF,
              right: oF,
              top: vF,
              bottom: WF
            } = FF.getBoundingClientRect();
            if (pF = FF.querySelector(".cm-tooltip-arrow")) {
              let FF = pF.getBoundingClientRect();
              vF = Math.min(FF.top, vF), WF = Math.max(FF.bottom, WF)
            }
            return jF.clientX >= HF - cv && jF.clientX <= oF + cv && jF.clientY >= vF - cv && jF.clientY <= WF + cv
          }(oF.dom, FF) || this.pending) {
          let {
            pos: oF
          } = HF[0] || this.pending, vF = null !== (pF = null === (jF = HF[0]) || void 0 === jF ? void 0 : jF.end) && void 0 !== pF ? pF : oF;
          (oF == vF ? this.view.posAtCoords(this.lastMove) == oF : function(FF, jF, pF, HF, oF) {
            let vF = FF.scrollDOM.getBoundingClientRect(),
              WF = FF.documentTop + FF.documentPadding.top + FF.contentHeight;
            if (vF.left > HF || vF.right < HF || vF.top > oF || Math.min(vF.bottom, WF) < oF) return !1;
            let tF = FF.posAtCoords({
              x: HF,
              y: oF
            }, !1);
            return tF >= jF && tF <= pF
          }(this.view, oF, vF, FF.clientX, FF.clientY)) || (this.view.dispatch({
            effects: this.setHover.of([])
          }), this.pending = null)
        }
      }
      mouseleave(FF) {
        clearTimeout(this.hoverTimeout), this.hoverTimeout = -1;
        let {
          active: jF
        } = this;
        if (jF.length) {
          let {
            tooltip: jF
          } = this;
          jF && jF.dom.contains(FF.relatedTarget) ? this.watchTooltipLeave(jF.dom) : this.view.dispatch({
            effects: this.setHover.of([])
          })
        }
      }
      watchTooltipLeave(FF) {
        let jF = pF => {
          FF.removeEventListener("mouseleave", jF), this.active.length && !this.view.dom.contains(pF.relatedTarget) && this.view.dispatch({
            effects: this.setHover.of([])
          })
        };
        FF.addEventListener("mouseleave", jF)
      }
      destroy() {
        clearTimeout(this.hoverTimeout), clearTimeout(this.restartTimeout), this.view.dom.removeEventListener("mouseleave", this.mouseleave), this.view.dom.removeEventListener("mousemove", this.mousemove)
      }
    }
    const cv = 4;

    function uv(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        pF = HF.D.define(),
        oF = HF.H.define({
          create: () => [],
          update(FF, oF) {
            if (FF.length && (jF.hideOnChange && (oF.docChanged || oF.selection) ? FF = [] : jF.hideOn && (FF = FF.filter((FF => !jF.hideOn(oF, FF)))), oF.docChanged)) {
              let jF = [];
              for (let pF of FF) {
                let FF = oF.changes.mapPos(pF.pos, -1, HF.s.TrackDel);
                if (null != FF) {
                  let HF = Object.assign(Object.create(null), pF);
                  HF.pos = FF, null != HF.end && (HF.end = oF.changes.mapPos(HF.end)), jF.push(HF)
                }
              }
              FF = jF
            }
            for (let jF of oF.effects) jF.is(pF) && (FF = jF.value), jF.is(kv) && (FF = []);
            return FF
          },
          provide: FF => ev.from(FF)
        });
      return {
        active: oF,
        extension: [oF, rj.define((HF => new wv(HF, FF, oF, pF, jF.hoverTime || 300))), Sv]
      }
    }

    function rv(FF, jF) {
      let pF = FF.plugin(dv);
      if (!pF) return null;
      let HF = pF.manager.tooltips.indexOf(jF);
      return HF < 0 ? null : pF.manager.tooltipViews[HF]
    }
    const kv = HF.D.define();
    const Pv = HF.r.define({
      combine(FF) {
        let jF, pF;
        for (let HF of FF) jF = jF || HF.topContainer, pF = pF || HF.bottomContainer;
        return {
          topContainer: jF,
          bottomContainer: pF
        }
      }
    });

    function Nv(FF, jF) {
      let pF = FF.plugin(FW),
        HF = pF ? pF.specs.indexOf(jF) : -1;
      return HF > -1 ? pF.panels[HF] : null
    }
    const FW = rj.fromClass(class {
      constructor(FF) {
        this.input = FF.state.facet(HW), this.specs = this.input.filter((FF => FF)), this.panels = this.specs.map((jF => jF(FF)));
        let jF = FF.state.facet(Pv);
        this.top = new jW(FF, !0, jF.topContainer), this.bottom = new jW(FF, !1, jF.bottomContainer), this.top.sync(this.panels.filter((FF => FF.top))), this.bottom.sync(this.panels.filter((FF => !FF.top)));
        for (let pF of this.panels) pF.dom.classList.add("cm-panel"), pF.mount && pF.mount()
      }
      update(FF) {
        let jF = FF.state.facet(Pv);
        this.top.container != jF.topContainer && (this.top.sync([]), this.top = new jW(FF.view, !0, jF.topContainer)), this.bottom.container != jF.bottomContainer && (this.bottom.sync([]), this.bottom = new jW(FF.view, !1, jF.bottomContainer)), this.top.syncClasses(), this.bottom.syncClasses();
        let pF = FF.state.facet(HW);
        if (pF != this.input) {
          let jF = pF.filter((FF => FF)),
            HF = [],
            oF = [],
            vF = [],
            WF = [];
          for (let pF of jF) {
            let jF, tF = this.specs.indexOf(pF);
            tF < 0 ? (jF = pF(FF.view), WF.push(jF)) : (jF = this.panels[tF], jF.update && jF.update(FF)), HF.push(jF), (jF.top ? oF : vF).push(jF)
          }
          this.specs = jF, this.panels = HF, this.top.sync(oF), this.bottom.sync(vF);
          for (let FF of WF) FF.dom.classList.add("cm-panel"), FF.mount && FF.mount()
        } else
          for (let HF of this.panels) HF.update && HF.update(FF)
      }
      destroy() {
        this.top.sync([]), this.bottom.sync([])
      }
    }, {
      provide: FF => mo.scrollMargins.of((jF => {
        let pF = jF.plugin(FF);
        return pF && {
          top: pF.top.scrollMargin(),
          bottom: pF.bottom.scrollMargin()
        }
      }))
    });
    class jW {
      constructor(FF, jF, pF) {
        this.view = FF, this.top = jF, this.container = pF, this.dom = void 0, this.classes = "", this.panels = [], this.syncClasses()
      }
      sync(FF) {
        for (let jF of this.panels) jF.destroy && FF.indexOf(jF) < 0 && jF.destroy();
        this.panels = FF, this.syncDOM()
      }
      syncDOM() {
        if (0 == this.panels.length) return void(this.dom && (this.dom.remove(), this.dom = void 0));
        if (!this.dom) {
          this.dom = document.createElement("div"), this.dom.className = this.top ? "cm-panels cm-panels-top" : "cm-panels cm-panels-bottom", this.dom.style[this.top ? "top" : "bottom"] = "0";
          let FF = this.container || this.view.dom;
          FF.insertBefore(this.dom, this.top ? FF.firstChild : null)
        }
        let FF = this.dom.firstChild;
        for (let jF of this.panels)
          if (jF.dom.parentNode == this.dom) {
            for (; FF != jF.dom;) FF = pW(FF);
            FF = FF.nextSibling
          } else this.dom.insertBefore(jF.dom, FF);
        for (; FF;) FF = pW(FF)
      }
      scrollMargin() {
        return !this.dom || this.container ? 0 : Math.max(0, this.top ? this.dom.getBoundingClientRect().bottom - Math.max(0, this.view.scrollDOM.getBoundingClientRect().top) : Math.min(innerHeight, this.view.scrollDOM.getBoundingClientRect().bottom) - this.dom.getBoundingClientRect().top)
      }
      syncClasses() {
        if (this.container && this.classes != this.view.themeClasses) {
          for (let FF of this.classes.split(" ")) FF && this.container.classList.remove(FF);
          for (let FF of (this.classes = this.view.themeClasses).split(" ")) FF && this.container.classList.add(FF)
        }
      }
    }

    function pW(FF) {
      let jF = FF.nextSibling;
      return FF.remove(), jF
    }
    const HW = HF.r.define({
      enables: FW
    });

    function oW(FF, jF) {
      let pF, oF = new Promise((FF => pF = FF)),
        vF = FF => function(FF, jF, pF) {
          let HF = jF.content ? jF.content(FF, (() => WF(null))) : null;
          if (!HF) {
            if (HF = (0, qF.d)("form"), jF.input) {
              let FF = (0, qF.d)("input", jF.input);
              /^(text|password|number|email|tel|url)$/.test(FF.type) && FF.classList.add("cm-textfield"), FF.name || (FF.name = "input"), HF.appendChild((0, qF.d)("label", (jF.label || "") + ": ", FF))
            } else HF.appendChild(document.createTextNode(jF.label || ""));
            HF.appendChild(document.createTextNode(" ")), HF.appendChild((0, qF.d)("button", {
              class: "cm-button",
              type: "submit"
            }, jF.submitLabel || "OK"))
          }
          let oF = "FORM" == HF.nodeName ? [HF] : HF.querySelectorAll("form");
          for (let tF = 0; tF < oF.length; tF++) {
            let FF = oF[tF];
            FF.addEventListener("keydown", (jF => {
              27 == jF.keyCode ? (jF.preventDefault(), WF(null)) : 13 == jF.keyCode && (jF.preventDefault(), WF(FF))
            })), FF.addEventListener("submit", (jF => {
              jF.preventDefault(), WF(FF)
            }))
          }
          let vF = (0, qF.d)("div", HF, (0, qF.d)("button", {
            onclick: () => WF(null),
            "aria-label": FF.state.phrase("close"),
            class: "cm-dialog-close",
            type: "button"
          }, ["\xd7"]));
          jF.class && (vF.className = jF.class);

          function WF(jF) {
            vF.contains(vF.ownerDocument.activeElement) && FF.focus(), pF(jF)
          }
          return vF.classList.add("cm-dialog"), {
            dom: vF,
            top: jF.top,
            mount: () => {
              if (jF.focus) {
                let FF;
                FF = "string" == typeof jF.focus ? HF.querySelector(jF.focus) : HF.querySelector("input") || HF.querySelector("button"), FF && "select" in FF ? FF.select() : FF && "focus" in FF && FF.focus()
              }
            }
          }
        }(FF, jF, pF);
      FF.state.field(vW, !1) ? FF.dispatch({
        effects: WW.of(vF)
      }) : FF.dispatch({
        effects: HF.D.appendConfig.of(vW.init((() => [vF])))
      });
      let WF = tW.of(vF);
      return {
        close: WF,
        result: oF.then((jF => ((FF.win.queueMicrotask || (jF => FF.win.setTimeout(jF, 10)))((() => {
          FF.state.field(vW).indexOf(vF) > -1 && FF.dispatch({
            effects: WF
          })
        })), jF)))
      }
    }
    const vW = HF.H.define({
        create: () => [],
        update(FF, jF) {
          for (let pF of jF.effects) pF.is(WW) ? FF = [pF.value].concat(FF) : pF.is(tW) && (FF = FF.filter((FF => FF != pF.value)));
          return FF
        },
        provide: FF => HW.computeN([FF], (jF => jF.field(FF)))
      }),
      WW = HF.D.define(),
      tW = HF.D.define();
    class KW extends HF.A {
      compare(FF) {
        return this == FF || this.constructor == FF.constructor && this.eq(FF)
      }
      eq(FF) {
        return !1
      }
      destroy(FF) {}
    }
    KW.prototype.elementClass = "", KW.prototype.toDOM = void 0, KW.prototype.mapMode = HF.s.TrackBefore, KW.prototype.startSide = KW.prototype.endSide = -1, KW.prototype.point = !0;
    const zW = HF.r.define(),
      CW = HF.r.define(),
      qW = {
        class: "",
        renderEmptyElements: !1,
        elementStyle: "",
        markers: () => HF.y.empty,
        lineMarker: () => null,
        widgetMarker: () => null,
        lineMarkerChange: null,
        initialSpacer: null,
        updateSpacer: null,
        domEventHandlers: {},
        side: "before"
      },
      gW = HF.r.define();

    function iW(FF) {
      return [sW(), gW.of({
        ...qW,
        ...FF
      })]
    }
    const lW = HF.r.define({
      combine: FF => FF.some((FF => FF))
    });

    function sW(FF) {
      let jF = [ZW];
      return FF && !1 === FF.fixed && jF.push(lW.of(!0)), jF
    }
    const ZW = rj.fromClass(class {
      constructor(FF) {
        this.view = FF, this.domAfter = null, this.prevViewport = FF.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.gutters = FF.state.facet(gW).map((jF => new DW(FF, jF))), this.fixed = !FF.state.facet(lW);
        for (let jF of this.gutters) "after" == jF.config.side ? this.getDOMAfter().appendChild(jF.dom) : this.dom.appendChild(jF.dom);
        this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), FF.scrollDOM.insertBefore(this.dom, FF.contentDOM)
      }
      getDOMAfter() {
        return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domAfter.style.position = this.fixed ? "sticky" : "", this.view.scrollDOM.appendChild(this.domAfter)), this.domAfter
      }
      update(FF) {
        if (this.updateGutters(FF)) {
          let jF = this.prevViewport,
            pF = FF.view.viewport,
            HF = Math.min(jF.to, pF.to) - Math.max(jF.from, pF.from);
          this.syncGutters(HF < .8 * (pF.to - pF.from))
        }
        if (FF.geometryChanged) {
          let FF = this.view.contentHeight / this.view.scaleY + "px";
          this.dom.style.minHeight = FF, this.domAfter && (this.domAfter.style.minHeight = FF)
        }
        this.view.state.facet(lW) != !this.fixed && (this.fixed = !this.fixed, this.dom.style.position = this.fixed ? "sticky" : "", this.domAfter && (this.domAfter.style.position = this.fixed ? "sticky" : "")), this.prevViewport = FF.view.viewport
      }
      syncGutters(FF) {
        let jF = this.dom.nextSibling;
        FF && (this.dom.remove(), this.domAfter && this.domAfter.remove());
        let pF = HF.y.iter(this.view.state.facet(zW), this.view.viewport.from),
          oF = [],
          vF = this.gutters.map((FF => new RW(FF, this.view.viewport, -this.view.documentPadding.top)));
        for (let HF of this.view.viewportLineBlocks)
          if (oF.length && (oF = []), Array.isArray(HF.type)) {
            let FF = !0;
            for (let jF of HF.type)
              if (jF.type == TF.Text && FF) {
                JW(pF, oF, jF.from);
                for (let FF of vF) FF.line(this.view, jF, oF);
                FF = !1
              } else if (jF.widget)
              for (let FF of vF) FF.widget(this.view, jF)
          } else if (HF.type == TF.Text) {
          JW(pF, oF, HF.from);
          for (let FF of vF) FF.line(this.view, HF, oF)
        } else if (HF.widget)
          for (let FF of vF) FF.widget(this.view, HF);
        for (let HF of vF) HF.finish();
        FF && (this.view.scrollDOM.insertBefore(this.dom, jF), this.domAfter && this.view.scrollDOM.appendChild(this.domAfter))
      }
      updateGutters(FF) {
        let jF = FF.startState.facet(gW),
          pF = FF.state.facet(gW),
          oF = FF.docChanged || FF.heightChanged || FF.viewportChanged || !HF.y.eq(FF.startState.facet(zW), FF.state.facet(zW), FF.view.viewport.from, FF.view.viewport.to);
        if (jF == pF)
          for (let HF of this.gutters) HF.update(FF) && (oF = !0);
        else {
          oF = !0;
          let HF = [];
          for (let oF of pF) {
            let pF = jF.indexOf(oF);
            pF < 0 ? HF.push(new DW(this.view, oF)) : (this.gutters[pF].update(FF), HF.push(this.gutters[pF]))
          }
          for (let FF of this.gutters) FF.dom.remove(), HF.indexOf(FF) < 0 && FF.destroy();
          for (let FF of HF) "after" == FF.config.side ? this.getDOMAfter().appendChild(FF.dom) : this.dom.appendChild(FF.dom);
          this.gutters = HF
        }
        return oF
      }
      destroy() {
        for (let FF of this.gutters) FF.destroy();
        this.dom.remove(), this.domAfter && this.domAfter.remove()
      }
    }, {
      provide: FF => mo.scrollMargins.of((jF => {
        let pF = jF.plugin(FF);
        if (!pF || 0 == pF.gutters.length || !pF.fixed) return null;
        let HF = pF.dom.offsetWidth * jF.scaleX,
          oF = pF.domAfter ? pF.domAfter.offsetWidth * jF.scaleX : 0;
        return jF.textDirection == zj.LTR ? {
          left: HF,
          right: oF
        } : {
          right: HF,
          left: oF
        }
      }))
    });

    function yW(FF) {
      return Array.isArray(FF) ? FF : [FF]
    }

    function JW(FF, jF, pF) {
      for (; FF.value && FF.from <= pF;) FF.from == pF && jF.push(FF.value), FF.next()
    }
    class RW {
      constructor(FF, jF, pF) {
        this.gutter = FF, this.height = pF, this.i = 0, this.cursor = HF.y.iter(FF.markers, jF.from)
      }
      addElement(FF, jF, pF) {
        let {
          gutter: HF
        } = this, oF = (jF.top - this.height) / FF.scaleY, vF = jF.height / FF.scaleY;
        if (this.i == HF.elements.length) {
          let jF = new hW(FF, vF, oF, pF);
          HF.elements.push(jF), HF.dom.appendChild(jF.dom)
        } else HF.elements[this.i].update(FF, vF, oF, pF);
        this.height = jF.bottom, this.i++
      }
      line(FF, jF, pF) {
        let HF = [];
        JW(this.cursor, HF, jF.from), pF.length && (HF = HF.concat(pF));
        let oF = this.gutter.config.lineMarker(FF, jF, HF);
        oF && HF.unshift(oF);
        let vF = this.gutter;
        (0 != HF.length || vF.config.renderEmptyElements) && this.addElement(FF, jF, HF)
      }
      widget(FF, jF) {
        let pF = this.gutter.config.widgetMarker(FF, jF.widget, jF),
          HF = pF ? [pF] : null;
        for (let oF of FF.state.facet(CW)) {
          let pF = oF(FF, jF.widget, jF);
          pF && (HF || (HF = [])).push(pF)
        }
        HF && this.addElement(FF, jF, HF)
      }
      finish() {
        let FF = this.gutter;
        for (; FF.elements.length > this.i;) {
          let jF = FF.elements.pop();
          FF.dom.removeChild(jF.dom), jF.destroy()
        }
      }
    }
    class DW {
      constructor(FF, jF) {
        this.view = FF, this.config = jF, this.elements = [], this.spacer = null, this.dom = document.createElement("div"), this.dom.className = "cm-gutter" + (this.config.class ? " " + this.config.class : "");
        for (let pF in jF.domEventHandlers) this.dom.addEventListener(pF, (HF => {
          let oF, vF = HF.target;
          if (vF != this.dom && this.dom.contains(vF)) {
            for (; vF.parentNode != this.dom;) vF = vF.parentNode;
            let FF = vF.getBoundingClientRect();
            oF = (FF.top + FF.bottom) / 2
          } else oF = HF.clientY;
          let WF = FF.lineBlockAtHeight(oF - FF.documentTop);
          jF.domEventHandlers[pF](FF, WF, HF) && HF.preventDefault()
        }));
        this.markers = yW(jF.markers(FF)), jF.initialSpacer && (this.spacer = new hW(FF, 0, 0, [jF.initialSpacer(FF)]), this.dom.appendChild(this.spacer.dom), this.spacer.dom.style.cssText += "visibility: hidden; pointer-events: none")
      }
      update(FF) {
        let jF = this.markers;
        if (this.markers = yW(this.config.markers(FF.view)), this.spacer && this.config.updateSpacer) {
          let jF = this.config.updateSpacer(this.spacer.markers[0], FF);
          jF != this.spacer.markers[0] && this.spacer.update(FF.view, 0, 0, [jF])
        }
        let pF = FF.view.viewport;
        return !HF.y.eq(this.markers, jF, pF.from, pF.to) || !!this.config.lineMarkerChange && this.config.lineMarkerChange(FF)
      }
      destroy() {
        for (let FF of this.elements) FF.destroy()
      }
    }
    class hW {
      constructor(FF, jF, pF, HF) {
        this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement("div"), this.dom.className = "cm-gutterElement", this.update(FF, jF, pF, HF)
      }
      update(FF, jF, pF, HF) {
        this.height != jF && (this.height = jF, this.dom.style.height = jF + "px"), this.above != pF && (this.dom.style.marginTop = (this.above = pF) ? pF + "px" : ""),
          function(FF, jF) {
            if (FF.length != jF.length) return !1;
            for (let pF = 0; pF < FF.length; pF++)
              if (!FF[pF].compare(jF[pF])) return !1;
            return !0
          }(this.markers, HF) || this.setMarkers(FF, HF)
      }
      setMarkers(FF, jF) {
        let pF = "cm-gutterElement",
          HF = this.dom.firstChild;
        for (let oF = 0, vF = 0;;) {
          let WF = vF,
            tF = oF < jF.length ? jF[oF++] : null,
            KF = !1;
          if (tF) {
            let FF = tF.elementClass;
            FF && (pF += " " + FF);
            for (let jF = vF; jF < this.markers.length; jF++)
              if (this.markers[jF].compare(tF)) {
                WF = jF, KF = !0;
                break
              }
          } else WF = this.markers.length;
          for (; vF < WF;) {
            let FF = this.markers[vF++];
            if (FF.toDOM) {
              FF.destroy(HF);
              let jF = HF.nextSibling;
              HF.remove(), HF = jF
            }
          }
          if (!tF) break;
          tF.toDOM && (KF ? HF = HF.nextSibling : this.dom.insertBefore(tF.toDOM(FF), HF)), KF && vF++
        }
        this.dom.className = pF, this.markers = jF
      }
      destroy() {
        this.setMarkers(null, [])
      }
    }
    const bW = HF.r.define(),
      OW = HF.r.define(),
      YW = HF.r.define({
        combine: FF => (0, HF.S)(FF, {
          formatNumber: String,
          domEventHandlers: {}
        }, {
          domEventHandlers(FF, jF) {
            let pF = Object.assign({}, FF);
            for (let HF in jF) {
              let FF = pF[HF],
                oF = jF[HF];
              pF[HF] = FF ? (jF, pF, HF) => FF(jF, pF, HF) || oF(jF, pF, HF) : oF
            }
            return pF
          }
        })
      });
    class XW extends KW {
      constructor(FF) {
        super(), this.number = FF
      }
      eq(FF) {
        return this.number == FF.number
      }
      toDOM() {
        return document.createTextNode(this.number)
      }
    }

    function QW(FF, jF) {
      return FF.state.facet(YW).formatNumber(jF, FF.state)
    }
    const mW = gW.compute([YW], (FF => ({
      class: "cm-lineNumbers",
      renderEmptyElements: !1,
      markers: FF => FF.state.facet(bW),
      lineMarker: (FF, jF, pF) => pF.some((FF => FF.toDOM)) ? null : new XW(QW(FF, FF.state.doc.lineAt(jF.from).number)),
      widgetMarker: (FF, jF, pF) => {
        for (let HF of FF.state.facet(OW)) {
          let oF = HF(FF, jF, pF);
          if (oF) return oF
        }
        return null
      },
      lineMarkerChange: FF => FF.startState.facet(YW) != FF.state.facet(YW),
      initialSpacer: FF => new XW(QW(FF, MW(FF.state.doc.lines))),
      updateSpacer(FF, jF) {
        let pF = QW(jF.view, MW(jF.view.state.doc.lines));
        return pF == FF.number ? FF : new XW(pF)
      },
      domEventHandlers: FF.facet(YW).domEventHandlers,
      side: "before"
    })));

    function IW() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [YW.of(FF), sW(), mW]
    }

    function MW(FF) {
      let jF = 9;
      for (; jF < FF;) jF = 10 * jF + 9;
      return jF
    }
    const TW = new class extends KW {
        constructor() {
          super(...arguments), this.elementClass = "cm-activeLineGutter"
        }
      },
      LW = zW.compute(["selection"], (FF => {
        let jF = [],
          pF = -1;
        for (let HF of FF.selection.TZ) {
          let oF = FF.doc.lineAt(HF.head).from;
          oF > pF && (pF = oF, jF.push(TW.range(oF)))
        }
        return HF.y.of(jF)
      }));

    function xW() {
      return LW
    }
  },
  54742: (FF, jF, pF) => {
    pF.d(jF, {
      B: () => lF,
      d: () => HF,
      f: () => iF,
      g: () => WF,
      j: () => CF,
      m: () => zF,
      q: () => xF,
      u: () => aF,
      x: () => fF
    });
    const HF = 1024;
    let oF = 0;
    class vF {
      constructor(FF, jF) {
        this.from = FF, this.to = jF
      }
    }
    class WF {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.id = oF++, this.perNode = !!FF.perNode, this.deserialize = FF.deserialize || (() => {
          throw new Error("This node type doesn't define a deserialize function")
        }), this.combine = FF.combine || null
      }
      add(FF) {
        if (this.perNode) throw new RangeError("Can't add per-node props to node types");
        return "function" != typeof FF && (FF = zF.match(FF)), jF => {
          let pF = FF(jF);
          return void 0 === pF ? null : [this, pF]
        }
      }
    }
    WF.closedBy = new WF({
      deserialize: FF => FF.split(" ")
    }), WF.openedBy = new WF({
      deserialize: FF => FF.split(" ")
    }), WF.group = new WF({
      deserialize: FF => FF.split(" ")
    }), WF.isolate = new WF({
      deserialize: FF => {
        if (FF && "rtl" != FF && "ltr" != FF && "auto" != FF) throw new RangeError("Invalid value for isolate: " + FF);
        return FF || "auto"
      }
    }), WF.contextHash = new WF({
      perNode: !0
    }), WF.lookAhead = new WF({
      perNode: !0
    }), WF.mounted = new WF({
      perNode: !0
    });
    class tF {
      constructor(FF, jF, pF) {
        let HF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.tree = FF, this.overlay = jF, this.parser = pF, this.bracketed = HF
      }
      static get(FF) {
        return FF && FF.props && FF.props[WF.mounted.id]
      }
    }
    const KF = Object.create(null);
    class zF {
      constructor(FF, jF, pF) {
        let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.name = FF, this.props = jF, this.id = pF, this.flags = HF
      }
      static define(FF) {
        let jF = FF.props && FF.props.length ? Object.create(null) : KF,
          pF = (FF.top ? 1 : 0) | (FF.skipped ? 2 : 0) | (FF.error ? 4 : 0) | (null == FF.name ? 8 : 0),
          HF = new zF(FF.name || "", jF, FF.id, pF);
        if (FF.props)
          for (let oF of FF.props)
            if (Array.isArray(oF) || (oF = oF(HF)), oF) {
              if (oF[0].perNode) throw new RangeError("Can't store a per-node prop on a node type");
              jF[oF[0].id] = oF[1]
            } return HF
      }
      prop(FF) {
        return this.props[FF.id]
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
      is(FF) {
        if ("string" == typeof FF) {
          if (this.name == FF) return !0;
          let jF = this.prop(WF.group);
          return !!jF && jF.indexOf(FF) > -1
        }
        return this.id == FF
      }
      static match(FF) {
        let jF = Object.create(null);
        for (let pF in FF)
          for (let HF of pF.split(" ")) jF[HF] = FF[pF];
        return FF => {
          for (let pF = FF.prop(WF.group), HF = -1; HF < (pF ? pF.length : 0); HF++) {
            let oF = jF[HF < 0 ? FF.name : pF[HF]];
            if (oF) return oF
          }
        }
      }
    }
    zF.none = new zF("", Object.create(null), 0, 8);
    class CF {
      constructor(FF) {
        this.types = FF;
        for (let jF = 0; jF < FF.length; jF++)
          if (FF[jF].id != jF) throw new RangeError("Node type ids should correspond to array positions when creating a node set")
      }
      extend() {
        let FF = [];
        for (var jF = arguments.length, pF = new Array(jF), HF = 0; HF < jF; HF++) pF[HF] = arguments[HF];
        for (let oF of this.types) {
          let jF = null;
          for (let FF of pF) {
            let pF = FF(oF);
            if (pF) {
              jF || (jF = Object.assign({}, oF.props));
              let FF = pF[1],
                HF = pF[0];
              HF.combine && HF.id in jF && (FF = HF.combine(jF[HF.id], FF)), jF[HF.id] = FF
            }
          }
          FF.push(jF ? new zF(oF.name, jF, oF.id, oF.flags) : oF)
        }
        return new CF(FF)
      }
    }
    const qF = new WeakMap,
      gF = new WeakMap;
    var iF;
    ! function(FF) {
      FF[FF.ExcludeBuffers = 1] = "ExcludeBuffers", FF[FF.IncludeAnonymous = 2] = "IncludeAnonymous", FF[FF.IgnoreMounts = 4] = "IgnoreMounts", FF[FF.IgnoreOverlays = 8] = "IgnoreOverlays", FF[FF.EnterBracketed = 16] = "EnterBracketed"
    }(iF || (iF = {}));
    class lF {
      constructor(FF, jF, pF, HF, oF) {
        if (this.type = FF, this.children = jF, this.positions = pF, this.length = HF, this.props = null, oF && oF.length) {
          this.props = Object.create(null);
          for (let [FF, jF] of oF) this.props["number" == typeof FF ? FF : FF.id] = jF
        }
      }
      toString() {
        let FF = tF.get(this);
        if (FF && !FF.overlay) return FF.tree.toString();
        let jF = "";
        for (let pF of this.children) {
          let FF = pF.toString();
          FF && (jF && (jF += ","), jF += FF)
        }
        return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (jF.length ? "(" + jF + ")" : "") : jF
      }
      cursor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return new mF(this.topNode, FF)
      }
      cursorAt(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          pF = qF.get(this) || this.topNode,
          HF = new mF(pF);
        return HF.moveTo(FF, jF), qF.set(this, HF._tree), HF
      }
      get topNode() {
        return new DF(this, 0, 0, null)
      }
      resolve(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          pF = JF(qF.get(this) || this.topNode, FF, jF, !1);
        return qF.set(this, pF), pF
      }
      resolveInner(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          pF = JF(gF.get(this) || this.topNode, FF, jF, !0);
        return gF.set(this, pF), pF
      }
      resolveStack(FF) {
        return function(FF, jF, pF) {
          let HF = FF.resolveInner(jF, pF),
            oF = null;
          for (let vF = HF instanceof DF ? HF : HF.context.parent; vF; vF = vF.parent)
            if (vF.index < 0) {
              let FF = vF.parent;
              (oF || (oF = [HF])).push(FF.resolve(jF, pF)), vF = FF
            } else {
              let FF = tF.get(vF.tree);
              if (FF && FF.overlay && FF.overlay[0].from <= jF && FF.overlay[FF.overlay.length - 1].to >= jF) {
                let WF = new DF(FF.tree, FF.overlay[0].from + vF.from, -1, vF);
                (oF || (oF = [HF])).push(JF(WF, jF, pF, !1))
              }
            } return oF ? XF(oF) : HF
        }(this, FF, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0)
      }
      iterate(FF) {
        let {
          enter: jF,
          leave: pF,
          from: HF = 0,
          to: oF = this.length
        } = FF, vF = FF.mode || 0, WF = (vF & iF.IncludeAnonymous) > 0;
        for (let tF = this.cursor(vF | iF.IncludeAnonymous);;) {
          let FF = !1;
          if (tF.from <= oF && tF.to >= HF && (!WF && tF.type.isAnonymous || !1 !== jF(tF))) {
            if (tF.firstChild()) continue;
            FF = !0
          }
          for (; FF && pF && (WF || !tF.type.isAnonymous) && pF(tF), !tF.nextSibling();) {
            if (!tF.parent()) return;
            FF = !0
          }
        }
      }
      prop(FF) {
        return FF.perNode ? this.props ? this.props[FF.id] : void 0 : this.type.prop(FF)
      }
      get propValues() {
        let FF = [];
        if (this.props)
          for (let jF in this.props) FF.push([+jF, this.props[jF]]);
        return FF
      }
      balance() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return this.children.length <= 8 ? this : LF(zF.none, this.children, this.positions, 0, this.children.length, 0, this.length, ((FF, jF, pF) => new lF(this.type, FF, jF, pF, this.propValues)), FF.makeTree || ((FF, jF, pF) => new lF(zF.none, FF, jF, pF)))
      }
      static build(FF) {
        return function(FF) {
          var jF;
          let {
            buffer: pF,
            nodeSet: oF,
            maxBufferLength: vF = HF,
            reused: tF = [],
            minRepeatType: KF = oF.types.length
          } = FF, zF = Array.isArray(pF) ? new sF(pF, pF.length) : pF, CF = oF.types, qF = 0, gF = 0;

          function iF(FF, jF, pF, HF, WF, lF) {
            let {
              id: sF,
              start: OF,
              end: YF,
              size: XF
            } = zF, QF = gF, mF = qF;
            if (XF < 0) {
              if (zF.next(), -1 == XF) {
                let jF = tF[sF];
                return pF.push(jF), void HF.push(OF - FF)
              }
              if (-3 == XF) return void(qF = sF);
              if (-4 == XF) return void(gF = sF);
              throw new RangeError(`Unrecognized record size: ${XF}`)
            }
            let IF, MF, TF = CF[sF],
              xF = OF - FF;
            if (YF - OF <= vF && (MF = hF(zF.pos - jF, WF))) {
              let jF = new Uint16Array(MF.size - MF.skip),
                pF = zF.pos - MF.size,
                HF = jF.length;
              for (; zF.pos > pF;) HF = bF(MF.start, jF, HF);
              IF = new ZF(jF, YF - MF.start, oF), xF = MF.start - FF
            } else {
              let FF = zF.pos - XF;
              zF.next();
              let jF = [],
                pF = [],
                HF = sF >= KF ? sF : -1,
                oF = 0,
                WF = YF;
              for (; zF.pos > FF;) HF >= 0 && zF.id == HF && zF.size >= 0 ? (zF.end <= WF - vF && (RF(jF, pF, OF, oF, zF.end, WF, HF, QF, mF), oF = jF.length, WF = zF.end), zF.next()) : lF > 2500 ? yF(OF, FF, jF, pF) : iF(OF, FF, jF, pF, HF, lF + 1);
              if (HF >= 0 && oF > 0 && oF < jF.length && RF(jF, pF, OF, oF, OF, WF, HF, QF, mF), jF.reverse(), pF.reverse(), HF > -1 && oF > 0) {
                let FF = JF(TF, mF);
                IF = LF(TF, jF, pF, 0, jF.length, 0, YF - OF, FF, FF)
              } else IF = DF(TF, jF, pF, YF - OF, QF - YF, mF)
            }
            pF.push(IF), HF.push(xF)
          }

          function yF(FF, jF, pF, HF) {
            let WF = [],
              tF = 0,
              KF = -1;
            for (; zF.pos > jF;) {
              let {
                id: FF,
                start: jF,
                end: pF,
                size: HF
              } = zF;
              if (HF > 4) zF.next();
              else {
                if (KF > -1 && jF < KF) break;
                KF < 0 && (KF = pF - vF), WF.push(FF, jF, pF), tF++, zF.next()
              }
            }
            if (tF) {
              let jF = new Uint16Array(4 * tF),
                vF = WF[WF.length - 2];
              for (let FF = WF.length - 3, pF = 0; FF >= 0; FF -= 3) jF[pF++] = WF[FF], jF[pF++] = WF[FF + 1] - vF, jF[pF++] = WF[FF + 2] - vF, jF[pF++] = pF;
              pF.push(new ZF(jF, WF[2] - vF, oF)), HF.push(vF - FF)
            }
          }

          function JF(FF, jF) {
            return (pF, HF, oF) => {
              let vF, tF, KF = 0,
                zF = pF.length - 1;
              if (zF >= 0 && (vF = pF[zF]) instanceof lF) {
                if (!zF && vF.type == FF && vF.length == oF) return vF;
                (tF = vF.prop(WF.lookAhead)) && (KF = HF[zF] + vF.length + tF)
              }
              return DF(FF, pF, HF, oF, KF, jF)
            }
          }

          function RF(FF, jF, pF, HF, vF, WF, tF, KF, zF) {
            let CF = [],
              qF = [];
            for (; FF.length > HF;) CF.push(FF.pop()), qF.push(jF.pop() + pF - vF);
            FF.push(DF(oF.types[tF], CF, qF, WF - vF, KF - WF, zF)), jF.push(vF - pF)
          }

          function DF(FF, jF, pF, HF, oF, vF, tF) {
            if (vF) {
              let FF = [WF.contextHash, vF];
              tF = tF ? [FF].concat(tF) : [FF]
            }
            if (oF > 25) {
              let FF = [WF.lookAhead, oF];
              tF = tF ? [FF].concat(tF) : [FF]
            }
            return new lF(FF, jF, pF, HF, tF)
          }

          function hF(FF, jF) {
            let pF = zF.fork(),
              HF = 0,
              oF = 0,
              WF = 0,
              tF = pF.end - vF,
              CF = {
                size: 0,
                start: 0,
                skip: 0
              };
            FF: for (let vF = pF.pos - FF; pF.pos > vF;) {
              let FF = pF.size;
              if (pF.id == jF && FF >= 0) {
                CF.size = HF, CF.start = oF, CF.skip = WF, WF += 4, HF += 4, pF.next();
                continue
              }
              let zF = pF.pos - FF;
              if (FF < 0 || zF < vF || pF.start < tF) break;
              let qF = pF.id >= KF ? 4 : 0,
                gF = pF.start;
              for (pF.next(); pF.pos > zF;) {
                if (pF.size < 0) {
                  if (-3 != pF.size && -4 != pF.size) break FF;
                  qF += 4
                } else pF.id >= KF && (qF += 4);
                pF.next()
              }
              oF = gF, HF += FF, WF += qF
            }
            return (jF < 0 || HF == FF) && (CF.size = HF, CF.start = oF, CF.skip = WF), CF.size > 4 ? CF : void 0
          }

          function bF(FF, jF, pF) {
            let {
              id: HF,
              start: oF,
              end: vF,
              size: WF
            } = zF;
            if (zF.next(), WF >= 0 && HF < KF) {
              let tF = pF;
              if (WF > 4) {
                let HF = zF.pos - (WF - 4);
                for (; zF.pos > HF;) pF = bF(FF, jF, pF)
              }
              jF[--pF] = tF, jF[--pF] = vF - FF, jF[--pF] = oF - FF, jF[--pF] = HF
            } else - 3 == WF ? qF = HF : -4 == WF && (gF = HF);
            return pF
          }
          let OF = [],
            YF = [];
          for (; zF.pos > 0;) iF(FF.start || 0, FF.bufferStart || 0, OF, YF, -1, 0);
          let XF = null !== (jF = FF.length) && void 0 !== jF ? jF : OF.length ? YF[0] + OF[0].length : 0;
          return new lF(CF[FF.topID], OF.reverse(), YF.reverse(), XF)
        }(FF)
      }
    }
    lF.empty = new lF(zF.none, [], [], 0);
    class sF {
      constructor(FF, jF) {
        this.buffer = FF, this.index = jF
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
        return new sF(this.buffer, this.index)
      }
    }
    class ZF {
      constructor(FF, jF, pF) {
        this.buffer = FF, this.length = jF, this.set = pF
      }
      get type() {
        return zF.none
      }
      toString() {
        let FF = [];
        for (let jF = 0; jF < this.buffer.length;) FF.push(this.childString(jF)), jF = this.buffer[jF + 3];
        return FF.join(",")
      }
      childString(FF) {
        let jF = this.buffer[FF],
          pF = this.buffer[FF + 3],
          HF = this.set.types[jF],
          oF = HF.name;
        if (/\W/.test(oF) && !HF.isError && (oF = JSON.stringify(oF)), pF == (FF += 4)) return oF;
        let vF = [];
        for (; FF < pF;) vF.push(this.childString(FF)), FF = this.buffer[FF + 3];
        return oF + "(" + vF.join(",") + ")"
      }
      findChild(FF, jF, pF, HF, oF) {
        let {
          buffer: vF
        } = this, WF = -1;
        for (let tF = FF; tF != jF && !(yF(oF, HF, vF[tF + 1], vF[tF + 2]) && (WF = tF, pF > 0)); tF = vF[tF + 3]);
        return WF
      }
      slice(FF, jF, pF) {
        let HF = this.buffer,
          oF = new Uint16Array(jF - FF),
          vF = 0;
        for (let WF = FF, tF = 0; WF < jF;) {
          oF[tF++] = HF[WF++], oF[tF++] = HF[WF++] - pF;
          let jF = oF[tF++] = HF[WF++] - pF;
          oF[tF++] = HF[WF++] - FF, vF = Math.max(vF, jF)
        }
        return new ZF(oF, vF, this.set)
      }
    }

    function yF(FF, jF, pF, HF) {
      switch (FF) {
        case -2:
          return pF < jF;
        case -1:
          return HF >= jF && pF < jF;
        case 0:
          return pF < jF && HF > jF;
        case 1:
          return pF <= jF && HF > jF;
        case 2:
          return HF > jF;
        case 4:
          return !0
      }
    }

    function JF(FF, jF, pF, HF) {
      for (var oF; FF.from == FF.to || (pF < 1 ? FF.from >= jF : FF.from > jF) || (pF > -1 ? FF.to <= jF : FF.to < jF);) {
        let jF = !HF && FF instanceof DF && FF.index < 0 ? null : FF.parent;
        if (!jF) return FF;
        FF = jF
      }
      let vF = HF ? 0 : iF.IgnoreOverlays;
      if (HF)
        for (let WF = FF, tF = WF.parent; tF; WF = tF, tF = WF.parent) WF instanceof DF && WF.index < 0 && (null === (oF = tF.enter(jF, pF, vF)) || void 0 === oF ? void 0 : oF.from) != WF.from && (FF = tF);
      for (;;) {
        let HF = FF.enter(jF, pF, vF);
        if (!HF) return FF;
        FF = HF
      }
    }
    class RF {
      cursor() {
        return new mF(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)
      }
      getChild(FF) {
        let jF = hF(this, FF, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null);
        return jF.length ? jF[0] : null
      }
      getChildren(FF) {
        return hF(this, FF, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
      }
      resolve(FF) {
        return JF(this, FF, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !1)
      }
      resolveInner(FF) {
        return JF(this, FF, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !0)
      }
      matchContext(FF) {
        return bF(this.parent, FF)
      }
      enterUnfinishedNodesBefore(FF) {
        let jF = this.childBefore(FF),
          pF = this;
        for (; jF;) {
          let FF = jF.lastChild;
          if (!FF || FF.to != jF.to) break;
          FF.type.isError && FF.from == FF.to ? (pF = jF, jF = FF.prevSibling) : jF = FF
        }
        return pF
      }
      get node() {
        return this
      }
      get next() {
        return this.parent
      }
    }
    class DF extends RF {
      constructor(FF, jF, pF, HF) {
        super(), this._tree = FF, this.from = jF, this.index = pF, this._parent = HF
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
      nextChild(FF, jF, pF, HF) {
        let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        for (let vF = this;;) {
          for (let {
              children: WF,
              positions: KF
            } = vF._tree, zF = jF > 0 ? WF.length : -1; FF != zF; FF += jF) {
            let zF, CF = WF[FF],
              qF = KF[FF] + vF.from;
            if (oF & iF.EnterBracketed && CF instanceof lF && (zF = tF.get(CF)) && !zF.overlay && zF.bracketed && pF >= qF && pF <= qF + CF.length || yF(HF, pF, qF, qF + CF.length))
              if (CF instanceof ZF) {
                if (oF & iF.ExcludeBuffers) continue;
                let WF = CF.findChild(0, CF.buffer.length, jF, pF - qF, HF);
                if (WF > -1) return new YF(new OF(vF, CF, FF, qF), null, WF)
              } else if (oF & iF.IncludeAnonymous || !CF.type.isAnonymous || IF(CF)) {
              let WF;
              if (!(oF & iF.IgnoreMounts) && (WF = tF.get(CF)) && !WF.overlay) return new DF(WF.tree, qF, FF, vF);
              let KF = new DF(CF, qF, FF, vF);
              return oF & iF.IncludeAnonymous || !KF.type.isAnonymous ? KF : KF.nextChild(jF < 0 ? CF.children.length - 1 : 0, jF, pF, HF, oF)
            }
          }
          if (oF & iF.IncludeAnonymous || !vF.type.isAnonymous) return null;
          if (FF = vF.index >= 0 ? vF.index + jF : jF < 0 ? -1 : vF._parent._tree.children.length, vF = vF._parent, !vF) return null
        }
      }
      get firstChild() {
        return this.nextChild(0, 1, 0, 4)
      }
      get lastChild() {
        return this.nextChild(this._tree.children.length - 1, -1, 0, 4)
      }
      childAfter(FF) {
        return this.nextChild(0, 1, FF, 2)
      }
      childBefore(FF) {
        return this.nextChild(this._tree.children.length - 1, -1, FF, -2)
      }
      prop(FF) {
        return this._tree.prop(FF)
      }
      enter(FF, jF) {
        let pF, HF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (!(HF & iF.IgnoreOverlays) && (pF = tF.get(this._tree)) && pF.overlay) {
          let oF = FF - this.from,
            vF = HF & iF.EnterBracketed && pF.bracketed;
          for (let {
              from: FF,
              to: HF
            }
            of pF.overlay)
            if ((jF > 0 || vF ? FF <= oF : FF < oF) && (jF < 0 || vF ? HF >= oF : HF > oF)) return new DF(pF.tree, pF.overlay[0].from + this.from, -1, this)
        }
        return this.nextChild(0, 1, FF, jF, HF)
      }
      nextSignificantParent() {
        let FF = this;
        for (; FF.type.isAnonymous && FF._parent;) FF = FF._parent;
        return FF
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

    function hF(FF, jF, pF, HF) {
      let oF = FF.cursor(),
        vF = [];
      if (!oF.firstChild()) return vF;
      if (null != pF)
        for (let WF = !1; !WF;)
          if (WF = oF.type.is(pF), !oF.nextSibling()) return vF;
      for (;;) {
        if (null != HF && oF.type.is(HF)) return vF;
        if (oF.type.is(jF) && vF.push(oF.node), !oF.nextSibling()) return null == HF ? vF : []
      }
    }

    function bF(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : jF.length - 1;
      for (let HF = FF; pF >= 0; HF = HF.parent) {
        if (!HF) return !1;
        if (!HF.type.isAnonymous) {
          if (jF[pF] && jF[pF] != HF.name) return !1;
          pF--
        }
      }
      return !0
    }
    class OF {
      constructor(FF, jF, pF, HF) {
        this.parent = FF, this.buffer = jF, this.index = pF, this.start = HF
      }
    }
    class YF extends RF {
      get name() {
        return this.type.name
      }
      get from() {
        return this.context.start + this.context.buffer.buffer[this.index + 1]
      }
      get to() {
        return this.context.start + this.context.buffer.buffer[this.index + 2]
      }
      constructor(FF, jF, pF) {
        super(), this.context = FF, this._parent = jF, this.index = pF, this.type = FF.buffer.set.types[FF.buffer.buffer[pF]]
      }
      child(FF, jF, pF) {
        let {
          buffer: HF
        } = this.context, oF = HF.findChild(this.index + 4, HF.buffer[this.index + 3], FF, jF - this.context.start, pF);
        return oF < 0 ? null : new YF(this.context, this, oF)
      }
      get firstChild() {
        return this.child(1, 0, 4)
      }
      get lastChild() {
        return this.child(-1, 0, 4)
      }
      childAfter(FF) {
        return this.child(1, FF, 2)
      }
      childBefore(FF) {
        return this.child(-1, FF, -2)
      }
      prop(FF) {
        return this.type.prop(FF)
      }
      enter(FF, jF) {
        if ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0) & iF.ExcludeBuffers) return null;
        let {
          buffer: pF
        } = this.context, HF = pF.findChild(this.index + 4, pF.buffer[this.index + 3], jF > 0 ? 1 : -1, FF - this.context.start, jF);
        return HF < 0 ? null : new YF(this.context, this, HF)
      }
      get parent() {
        return this._parent || this.context.parent.nextSignificantParent()
      }
      externalSibling(FF) {
        return this._parent ? null : this.context.parent.nextChild(this.context.index + FF, FF, 0, 4)
      }
      get nextSibling() {
        let {
          buffer: FF
        } = this.context, jF = FF.buffer[this.index + 3];
        return jF < (this._parent ? FF.buffer[this._parent.index + 3] : FF.buffer.length) ? new YF(this.context, this._parent, jF) : this.externalSibling(1)
      }
      get prevSibling() {
        let {
          buffer: FF
        } = this.context, jF = this._parent ? this._parent.index + 4 : 0;
        return this.index == jF ? this.externalSibling(-1) : new YF(this.context, this._parent, FF.findChild(jF, this.index, -1, 0, 4))
      }
      get tree() {
        return null
      }
      toTree() {
        let FF = [],
          jF = [],
          {
            buffer: pF
          } = this.context,
          HF = this.index + 4,
          oF = pF.buffer[this.index + 3];
        if (oF > HF) {
          let vF = pF.buffer[this.index + 1];
          FF.push(pF.slice(HF, oF, vF)), jF.push(0)
        }
        return new lF(this.type, FF, jF, this.to - this.from)
      }
      toString() {
        return this.context.buffer.childString(this.index)
      }
    }

    function XF(FF) {
      if (!FF.length) return null;
      let jF = 0,
        pF = FF[0];
      for (let vF = 1; vF < FF.length; vF++) {
        let HF = FF[vF];
        (HF.from > pF.from || HF.to < pF.to) && (pF = HF, jF = vF)
      }
      let HF = pF instanceof DF && pF.index < 0 ? null : pF.parent,
        oF = FF.slice();
      return HF ? oF[jF] = HF : oF.splice(jF, 1), new QF(oF, pF)
    }
    class QF {
      constructor(FF, jF) {
        this.heads = FF, this.node = jF
      }
      get next() {
        return XF(this.heads)
      }
    }
    class mF {
      get name() {
        return this.type.name
      }
      constructor(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = jF & ~iF.EnterBracketed, FF instanceof DF) this.yieldNode(FF);
        else {
          this._tree = FF.context.parent, this.buffer = FF.context;
          for (let jF = FF._parent; jF; jF = jF._parent) this.stack.unshift(jF.index);
          this.bufferNode = FF, this.yieldBuf(FF.index)
        }
      }
      yieldNode(FF) {
        return !!FF && (this._tree = FF, this.type = FF.type, this.from = FF.from, this.to = FF.to, !0)
      }
      yieldBuf(FF, jF) {
        this.index = FF;
        let {
          start: pF,
          buffer: HF
        } = this.buffer;
        return this.type = jF || HF.set.types[HF.buffer[FF]], this.from = pF + HF.buffer[FF + 1], this.to = pF + HF.buffer[FF + 2], !0
      }
      yield(FF) {
        return !!FF && (FF instanceof DF ? (this.buffer = null, this.yieldNode(FF)) : (this.buffer = FF.context, this.yieldBuf(FF.index, FF.type)))
      }
      toString() {
        return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString()
      }
      enterChild(FF, jF, pF) {
        if (!this.buffer) return this.yield(this._tree.nextChild(FF < 0 ? this._tree._tree.children.length - 1 : 0, FF, jF, pF, this.mode));
        let {
          buffer: HF
        } = this.buffer, oF = HF.findChild(this.index + 4, HF.buffer[this.index + 3], FF, jF - this.buffer.start, pF);
        return !(oF < 0) && (this.stack.push(this.index), this.yieldBuf(oF))
      }
      firstChild() {
        return this.enterChild(1, 0, 4)
      }
      lastChild() {
        return this.enterChild(-1, 0, 4)
      }
      childAfter(FF) {
        return this.enterChild(1, FF, 2)
      }
      childBefore(FF) {
        return this.enterChild(-1, FF, -2)
      }
      enter(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.mode;
        return this.buffer ? !(pF & iF.ExcludeBuffers) && this.enterChild(1, FF, jF) : this.yield(this._tree.enter(FF, jF, pF))
      }
      parent() {
        if (!this.buffer) return this.yieldNode(this.mode & iF.IncludeAnonymous ? this._tree._parent : this._tree.parent);
        if (this.stack.length) return this.yieldBuf(this.stack.pop());
        let FF = this.mode & iF.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
        return this.buffer = null, this.yieldNode(FF)
      }
      sibling(FF) {
        if (!this.buffer) return !!this._tree._parent && this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + FF, FF, 0, 4, this.mode));
        let {
          buffer: jF
        } = this.buffer, pF = this.stack.length - 1;
        if (FF < 0) {
          let FF = pF < 0 ? 0 : this.stack[pF] + 4;
          if (this.index != FF) return this.yieldBuf(jF.findChild(FF, this.index, -1, 0, 4))
        } else {
          let FF = jF.buffer[this.index + 3];
          if (FF < (pF < 0 ? jF.buffer.length : jF.buffer[this.stack[pF] + 3])) return this.yieldBuf(FF)
        }
        return pF < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + FF, FF, 0, 4, this.mode))
      }
      nextSibling() {
        return this.sibling(1)
      }
      prevSibling() {
        return this.sibling(-1)
      }
      atLastNode(FF) {
        let jF, pF, {
          buffer: HF
        } = this;
        if (HF) {
          if (FF > 0) {
            if (this.index < HF.buffer.buffer.length) return !1
          } else
            for (let FF = 0; FF < this.index; FF++)
              if (HF.buffer.buffer[FF + 3] < this.index) return !1;
          ({
            index: jF,
            parent: pF
          } = HF)
        } else({
          index: jF,
          _parent: pF
        } = this._tree);
        for (; pF;
          ({
            index: jF,
            _parent: pF
          } = pF))
          if (jF > -1)
            for (let HF = jF + FF, oF = FF < 0 ? -1 : pF._tree.children.length; HF != oF; HF += FF) {
              let FF = pF._tree.children[HF];
              if (this.mode & iF.IncludeAnonymous || FF instanceof ZF || !FF.type.isAnonymous || IF(FF)) return !1
            }
        return !0
      }
      move(FF, jF) {
        if (jF && this.enterChild(FF, 0, 4)) return !0;
        for (;;) {
          if (this.sibling(FF)) return !0;
          if (this.atLastNode(FF) || !this.parent()) return !1
        }
      }
      next() {
        let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(1, FF)
      }
      prev() {
        let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(-1, FF)
      }
      moveTo(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        for (;
          (this.from == this.to || (jF < 1 ? this.from >= FF : this.from > FF) || (jF > -1 ? this.to <= FF : this.to < FF)) && this.parent(););
        for (; this.enterChild(1, FF, jF););
        return this
      }
      get node() {
        if (!this.buffer) return this._tree;
        let FF = this.bufferNode,
          jF = null,
          pF = 0;
        if (FF && FF.context == this.buffer) FF: for (let HF = this.index, oF = this.stack.length; oF >= 0;) {
          for (let vF = FF; vF; vF = vF._parent)
            if (vF.index == HF) {
              if (HF == this.index) return vF;
              jF = vF, pF = oF + 1;
              break FF
            } HF = this.stack[--oF]
        }
        for (let HF = pF; HF < this.stack.length; HF++) jF = new YF(this.buffer, jF, this.stack[HF]);
        return this.bufferNode = new YF(this.buffer, jF, this.index)
      }
      get tree() {
        return this.buffer ? null : this._tree._tree
      }
      iterate(FF, jF) {
        for (let pF = 0;;) {
          let HF = !1;
          if (this.type.isAnonymous || !1 !== FF(this)) {
            if (this.firstChild()) {
              pF++;
              continue
            }
            this.type.isAnonymous || (HF = !0)
          }
          for (;;) {
            if (HF && jF && jF(this), HF = this.type.isAnonymous, !pF) return;
            if (this.nextSibling()) break;
            this.parent(), pF--, HF = !0
          }
        }
      }
      matchContext(FF) {
        if (!this.buffer) return bF(this.node.parent, FF);
        let {
          buffer: jF
        } = this.buffer, {
          types: pF
        } = jF.set;
        for (let HF = FF.length - 1, oF = this.stack.length - 1; HF >= 0; oF--) {
          if (oF < 0) return bF(this._tree, FF, HF);
          let vF = pF[jF.buffer[this.stack[oF]]];
          if (!vF.isAnonymous) {
            if (FF[HF] && FF[HF] != vF.name) return !1;
            HF--
          }
        }
        return !0
      }
    }

    function IF(FF) {
      return FF.children.some((FF => FF instanceof ZF || !FF.type.isAnonymous || IF(FF)))
    }
    const MF = new WeakMap;

    function TF(FF, jF) {
      if (!FF.isAnonymous || jF instanceof ZF || jF.type != FF) return 1;
      let pF = MF.get(jF);
      if (null == pF) {
        pF = 1;
        for (let HF of jF.children) {
          if (HF.type != FF || !(HF instanceof lF)) {
            pF = 1;
            break
          }
          pF += TF(FF, HF)
        }
        MF.set(jF, pF)
      }
      return pF
    }

    function LF(FF, jF, pF, HF, oF, vF, WF, tF, KF) {
      let zF = 0;
      for (let iF = HF; iF < oF; iF++) zF += TF(FF, jF[iF]);
      let CF = Math.ceil(1.5 * zF / 8),
        qF = [],
        gF = [];
      return function jF(pF, HF, oF, WF, tF) {
        for (let zF = oF; zF < WF;) {
          let oF = zF,
            iF = HF[zF],
            lF = TF(FF, pF[zF]);
          for (zF++; zF < WF; zF++) {
            let jF = TF(FF, pF[zF]);
            if (lF + jF >= CF) break;
            lF += jF
          }
          if (zF == oF + 1) {
            if (lF > CF) {
              let FF = pF[oF];
              jF(FF.children, FF.positions, 0, FF.children.length, HF[oF] + tF);
              continue
            }
            qF.push(pF[oF])
          } else {
            let jF = HF[zF - 1] + pF[zF - 1].length - iF;
            qF.push(LF(FF, pF, HF, oF, zF, iF, jF, null, KF))
          }
          gF.push(iF + tF - vF)
        }
      }(jF, pF, HF, oF, 0), (tF || KF)(qF, gF, WF)
    }
    class xF {
      constructor() {
        this.map = new WeakMap
      }
      setBuffer(FF, jF, pF) {
        let HF = this.map.get(FF);
        HF || this.map.set(FF, HF = new Map), HF.set(jF, pF)
      }
      getBuffer(FF, jF) {
        let pF = this.map.get(FF);
        return pF && pF.get(jF)
      }
      set(FF, jF) {
        FF instanceof YF ? this.setBuffer(FF.context.buffer, FF.index, jF) : FF instanceof DF && this.map.set(FF.tree, jF)
      }
      get(FF) {
        return FF instanceof YF ? this.getBuffer(FF.context.buffer, FF.index) : FF instanceof DF ? this.map.get(FF.tree) : void 0
      }
      cursorSet(FF, jF) {
        FF.buffer ? this.setBuffer(FF.buffer.buffer, FF.index, jF) : this.map.set(FF.tree, jF)
      }
      cursorGet(FF) {
        return FF.buffer ? this.getBuffer(FF.buffer.buffer, FF.index) : this.map.get(FF.tree)
      }
    }
    class fF {
      constructor(FF, jF, pF, HF) {
        let oF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          vF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.from = FF, this.to = jF, this.tree = pF, this.offset = HF, this.open = (oF ? 1 : 0) | (vF ? 2 : 0)
      }
      get openStart() {
        return (1 & this.open) > 0
      }
      get openEnd() {
        return (2 & this.open) > 0
      }
      static addTree(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          HF = [new fF(0, FF.length, FF, 0, !1, pF)];
        for (let oF of jF) oF.to > FF.length && HF.push(oF);
        return HF
      }
      static applyChanges(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 128;
        if (!jF.length) return FF;
        let HF = [],
          oF = 1,
          vF = FF.length ? FF[0] : null;
        for (let WF = 0, tF = 0, KF = 0;; WF++) {
          let zF = WF < jF.length ? jF[WF] : null,
            CF = zF ? zF.fromA : 1e9;
          if (CF - tF >= pF)
            for (; vF && vF.from < CF;) {
              let jF = vF;
              if (tF >= jF.from || CF <= jF.to || KF) {
                let FF = Math.max(jF.from, tF) - KF,
                  pF = Math.min(jF.to, CF) - KF;
                jF = FF >= pF ? null : new fF(FF, pF, jF.tree, jF.offset + KF, WF > 0, !!zF)
              }
              if (jF && HF.push(jF), vF.to > CF) break;
              vF = oF < FF.length ? FF[oF++] : null
            }
          if (!zF) break;
          tF = zF.toA, KF = zF.toA - zF.toB
        }
        return HF
      }
    }
    class aF {
      startParse(FF, jF, pF) {
        return "string" == typeof FF && (FF = new VF(FF)), pF = pF ? pF.length ? pF.map((FF => new vF(FF.from, FF.to))) : [new vF(0, 0)] : [new vF(0, FF.length)], this.createParse(FF, jF || [], pF)
      }
      parse(FF, jF, pF) {
        let HF = this.startParse(FF, jF, pF);
        for (;;) {
          let FF = HF.advance();
          if (FF) return FF
        }
      }
    }
    class VF {
      constructor(FF) {
        this.string = FF
      }
      get length() {
        return this.string.length
      }
      chunk(FF) {
        return this.string.slice(FF)
      }
      get lineChunks() {
        return !1
      }
      read(FF, jF) {
        return this.string.slice(FF, jF)
      }
    }
    new WF({
      perNode: !0
    })
  },
  54748: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => gF,
      f: () => KF,
      h: () => qF,
      l: () => MF
    });
    var HF = pF(54742);
    let oF = 0;
    class vF {
      constructor(FF, jF, pF, HF) {
        this.name = FF, this.set = jF, this.base = pF, this.modified = HF, this.id = oF++
      }
      toString() {
        let {
          name: FF
        } = this;
        for (let jF of this.modified) jF.name && (FF = `${jF.name}(${FF})`);
        return FF
      }
      static define(FF, jF) {
        let pF = "string" == typeof FF ? FF : "?";
        if (FF instanceof vF && (jF = FF), null === jF || void 0 === jF ? void 0 : jF.base) throw new Error("Can not derive from a modified tag");
        let HF = new vF(pF, [], null, []);
        if (HF.set.push(HF), jF)
          for (let oF of jF.set) HF.set.push(oF);
        return HF
      }
      static defineModifier(FF) {
        let jF = new tF(FF);
        return FF => FF.modified.indexOf(jF) > -1 ? FF : tF.get(FF.base || FF, FF.modified.concat(jF).sort(((FF, jF) => FF.id - jF.id)))
      }
    }
    let WF = 0;
    class tF {
      constructor(FF) {
        this.name = FF, this.instances = [], this.id = WF++
      }
      static get(FF, jF) {
        if (!jF.length) return FF;
        let pF = jF[0].instances.find((pF => {
          return pF.base == FF && (HF = jF, oF = pF.modified, HF.length == oF.length && HF.every(((FF, jF) => FF == oF[jF])));
          var HF, oF
        }));
        if (pF) return pF;
        let HF = [],
          oF = new vF(FF.name, HF, FF, jF);
        for (let vF of jF) vF.instances.push(oF);
        let WF = function(FF) {
          let jF = [
            []
          ];
          for (let pF = 0; pF < FF.length; pF++)
            for (let HF = 0, oF = jF.length; HF < oF; HF++) jF.push(jF[HF].concat(FF[pF]));
          return jF.sort(((FF, jF) => jF.length - FF.length))
        }(jF);
        for (let vF of FF.set)
          if (!vF.modified.length)
            for (let FF of WF) HF.push(tF.get(vF, FF));
        return oF
      }
    }

    function KF(FF) {
      let jF = Object.create(null);
      for (let pF in FF) {
        let HF = FF[pF];
        Array.isArray(HF) || (HF = [HF]);
        for (let FF of pF.split(" "))
          if (FF) {
            let pF = [],
              oF = 2,
              vF = FF;
            for (let jF = 0;;) {
              if ("..." == vF && jF > 0 && jF + 3 == FF.length) {
                oF = 1;
                break
              }
              let HF = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(vF);
              if (!HF) throw new RangeError("Invalid path: " + FF);
              if (pF.push("*" == HF[0] ? "" : '"' == HF[0][0] ? JSON.parse(HF[0]) : HF[0]), jF += HF[0].length, jF == FF.length) break;
              let WF = FF[jF++];
              if (jF == FF.length && "!" == WF) {
                oF = 0;
                break
              }
              if ("/" != WF) throw new RangeError("Invalid path: " + FF);
              vF = FF.slice(jF)
            }
            let WF = pF.length - 1,
              tF = pF[WF];
            if (!tF) throw new RangeError("Invalid path: " + FF);
            let KF = new CF(HF, oF, WF > 0 ? pF.slice(0, WF) : null);
            jF[tF] = KF.sort(jF[tF])
          }
      }
      return zF.add(jF)
    }
    const zF = new HF.g({
      combine(FF, jF) {
        let pF, HF, oF;
        for (; FF || jF;) {
          if (!FF || jF && FF.depth >= jF.depth ? (oF = jF, jF = jF.next) : (oF = FF, FF = FF.next), pF && pF.mode == oF.mode && !oF.context && !pF.context) continue;
          let vF = new CF(oF.tags, oF.mode, oF.context);
          pF ? pF.next = vF : HF = vF, pF = vF
        }
        return HF
      }
    });
    class CF {
      constructor(FF, jF, pF, HF) {
        this.tags = FF, this.mode = jF, this.context = pF, this.next = HF
      }
      get opaque() {
        return 0 == this.mode
      }
      get inherit() {
        return 1 == this.mode
      }
      sort(FF) {
        return !FF || FF.depth < this.depth ? (this.next = FF, this) : (FF.next = this.sort(FF.next), FF)
      }
      get depth() {
        return this.context ? this.context.length : 0
      }
    }

    function qF(FF, jF) {
      let pF = Object.create(null);
      for (let vF of FF)
        if (Array.isArray(vF.tag))
          for (let FF of vF.tag) pF[FF.id] = vF.class;
        else pF[vF.tag.id] = vF.class;
      let {
        scope: HF,
        all: oF = null
      } = jF || {};
      return {
        style: FF => {
          let jF = oF;
          for (let HF of FF)
            for (let FF of HF.set) {
              let HF = pF[FF.id];
              if (HF) {
                jF = jF ? jF + " " + HF : HF;
                break
              }
            }
          return jF
        },
        scope: HF
      }
    }

    function gF(FF, jF, pF) {
      let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : FF.length,
        vF = new iF(HF, Array.isArray(jF) ? jF : [jF], pF);
      vF.highlightRange(FF.cursor(), HF, oF, "", vF.highlighters), vF.flush(oF)
    }
    CF.empty = new CF([], 2, null);
    class iF {
      constructor(FF, jF, pF) {
        this.at = FF, this.highlighters = jF, this.span = pF, this.class = ""
      }
      startSpan(FF, jF) {
        jF != this.class && (this.flush(FF), FF > this.at && (this.at = FF), this.class = jF)
      }
      flush(FF) {
        FF > this.at && this.class && this.span(this.at, FF, this.class)
      }
      highlightRange(FF, jF, pF, oF, vF) {
        let {
          type: WF,
          from: tF,
          to: KF
        } = FF;
        if (tF >= pF || KF <= jF) return;
        WF.isTop && (vF = this.highlighters.filter((FF => !FF.scope || FF.scope(WF))));
        let qF = oF,
          gF = function(FF) {
            let jF = FF.type.prop(zF);
            for (; jF && jF.context && !FF.matchContext(jF.context);) jF = jF.next;
            return jF || null
          }(FF) || CF.empty,
          iF = function(FF, jF) {
            let pF = null;
            for (let HF of FF) {
              let FF = HF.style(jF);
              FF && (pF = pF ? pF + " " + FF : FF)
            }
            return pF
          }(vF, gF.tags);
        if (iF && (qF && (qF += " "), qF += iF, 1 == gF.mode && (oF += (oF ? " " : "") + iF)), this.startSpan(Math.max(jF, tF), qF), gF.opaque) return;
        let lF = FF.tree && FF.tree.prop(HF.g.mounted);
        if (lF && lF.overlay) {
          let HF = FF.node.enter(lF.overlay[0].from + tF, 1),
            WF = this.highlighters.filter((FF => !FF.scope || FF.scope(lF.tree.type))),
            zF = FF.firstChild();
          for (let CF = 0, gF = tF;; CF++) {
            let iF = CF < lF.overlay.length ? lF.overlay[CF] : null,
              sF = iF ? iF.from + tF : KF,
              ZF = Math.max(jF, gF),
              yF = Math.min(pF, sF);
            if (ZF < yF && zF)
              for (; FF.from < yF && (this.highlightRange(FF, ZF, yF, oF, vF), this.startSpan(Math.min(yF, FF.to), qF), !(FF.to >= sF) && FF.nextSibling()););
            if (!iF || sF > pF) break;
            gF = iF.to + tF, gF > jF && (this.highlightRange(HF.cursor(), Math.max(jF, iF.from + tF), Math.min(pF, gF), "", WF), this.startSpan(Math.min(pF, gF), qF))
          }
          zF && FF.parent()
        } else if (FF.firstChild()) {
          lF && (oF = "");
          do {
            if (!(FF.to <= jF)) {
              if (FF.from >= pF) break;
              this.highlightRange(FF, jF, pF, oF, vF), this.startSpan(Math.min(pF, FF.to), qF)
            }
          } while (FF.nextSibling());
          FF.parent()
        }
      }
    }
    const lF = vF.define,
      sF = lF(),
      ZF = lF(),
      yF = lF(ZF),
      JF = lF(ZF),
      RF = lF(),
      DF = lF(RF),
      hF = lF(RF),
      bF = lF(),
      OF = lF(bF),
      YF = lF(),
      XF = lF(),
      QF = lF(),
      mF = lF(QF),
      IF = lF(),
      MF = {
        comment: sF,
        lineComment: lF(sF),
        blockComment: lF(sF),
        docComment: lF(sF),
        name: ZF,
        variableName: lF(ZF),
        typeName: yF,
        tagName: lF(yF),
        propertyName: JF,
        attributeName: lF(JF),
        className: lF(ZF),
        labelName: lF(ZF),
        namespace: lF(ZF),
        macroName: lF(ZF),
        literal: RF,
        string: DF,
        docString: lF(DF),
        character: lF(DF),
        attributeValue: lF(DF),
        number: hF,
        integer: lF(hF),
        float: lF(hF),
        bool: lF(RF),
        regexp: lF(RF),
        escape: lF(RF),
        color: lF(RF),
        url: lF(RF),
        keyword: YF,
        self: lF(YF),
        null: lF(YF),
        atom: lF(YF),
        unit: lF(YF),
        modifier: lF(YF),
        operatorKeyword: lF(YF),
        controlKeyword: lF(YF),
        definitionKeyword: lF(YF),
        moduleKeyword: lF(YF),
        operator: XF,
        derefOperator: lF(XF),
        arithmeticOperator: lF(XF),
        logicOperator: lF(XF),
        bitwiseOperator: lF(XF),
        compareOperator: lF(XF),
        updateOperator: lF(XF),
        definitionOperator: lF(XF),
        typeOperator: lF(XF),
        controlOperator: lF(XF),
        punctuation: QF,
        separator: lF(QF),
        bracket: mF,
        angleBracket: lF(mF),
        squareBracket: lF(mF),
        paren: lF(mF),
        brace: lF(mF),
        content: bF,
        heading: OF,
        heading1: lF(OF),
        heading2: lF(OF),
        heading3: lF(OF),
        heading4: lF(OF),
        heading5: lF(OF),
        heading6: lF(OF),
        contentSeparator: lF(bF),
        list: lF(bF),
        quote: lF(bF),
        emphasis: lF(bF),
        strong: lF(bF),
        link: lF(bF),
        monospace: lF(bF),
        strikethrough: lF(bF),
        inserted: lF(),
        deleted: lF(),
        changed: lF(),
        invalid: lF(),
        meta: IF,
        documentMeta: lF(IF),
        annotation: lF(IF),
        processingInstruction: lF(IF),
        definition: vF.defineModifier("definition"),
        constant: vF.defineModifier("constant"),
        function: vF.defineModifier("function"),
        standard: vF.defineModifier("standard"),
        local: vF.defineModifier("local"),
        special: vF.defineModifier("special")
      };
    for (let TF in MF) {
      let FF = MF[TF];
      FF instanceof vF && (FF.name = TF)
    }
    qF([{
      tag: MF.link,
      class: "tok-link"
    }, {
      tag: MF.heading,
      class: "tok-heading"
    }, {
      tag: MF.emphasis,
      class: "tok-emphasis"
    }, {
      tag: MF.strong,
      class: "tok-strong"
    }, {
      tag: MF.keyword,
      class: "tok-keyword"
    }, {
      tag: MF.atom,
      class: "tok-atom"
    }, {
      tag: MF.bool,
      class: "tok-bool"
    }, {
      tag: MF.url,
      class: "tok-url"
    }, {
      tag: MF.labelName,
      class: "tok-labelName"
    }, {
      tag: MF.inserted,
      class: "tok-inserted"
    }, {
      tag: MF.deleted,
      class: "tok-deleted"
    }, {
      tag: MF.literal,
      class: "tok-literal"
    }, {
      tag: MF.string,
      class: "tok-string"
    }, {
      tag: MF.number,
      class: "tok-number"
    }, {
      tag: [MF.regexp, MF.escape, MF.special(MF.string)],
      class: "tok-string2"
    }, {
      tag: MF.variableName,
      class: "tok-variableName"
    }, {
      tag: MF.local(MF.variableName),
      class: "tok-variableName tok-local"
    }, {
      tag: MF.definition(MF.variableName),
      class: "tok-variableName tok-definition"
    }, {
      tag: MF.special(MF.variableName),
      class: "tok-variableName2"
    }, {
      tag: MF.definition(MF.propertyName),
      class: "tok-propertyName tok-definition"
    }, {
      tag: MF.typeName,
      class: "tok-typeName"
    }, {
      tag: MF.namespace,
      class: "tok-namespace"
    }, {
      tag: MF.className,
      class: "tok-className"
    }, {
      tag: MF.macroName,
      class: "tok-macroName"
    }, {
      tag: MF.propertyName,
      class: "tok-propertyName"
    }, {
      tag: MF.operator,
      class: "tok-operator"
    }, {
      tag: MF.comment,
      class: "tok-comment"
    }, {
      tag: MF.meta,
      class: "tok-meta"
    }, {
      tag: MF.invalid,
      class: "tok-invalid"
    }, {
      tag: MF.punctuation,
      class: "tok-punctuation"
    }])
  },
  54763: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => tF.j,
      e: () => WF.v,
      g: () => WF.D,
      k: () => WF.H,
      m: () => tF.q,
      o: () => Op,
      r: () => tF.R,
      s: () => tF.pb
    });
    var HF = pF(1598),
      oF = pF(1591),
      vF = pF(51),
      WF = pF(54709),
      tF = pF(54715),
      KF = pF(54734),
      zF = pF(54742);

    function CF(FF, jF) {
      return pF => {
        let {
          state: HF,
          dispatch: oF
        } = pF;
        if (HF.readOnly) return !1;
        let vF = FF(jF, HF);
        return !!vF && (oF(HF.update(vF)), !0)
      }
    }
    const qF = CF(yF, 0),
      gF = CF(ZF, 0),
      iF = CF(((FF, jF) => ZF(FF, jF, function(FF) {
        let jF = [];
        for (let pF of FF.selection.TZ) {
          let HF = FF.doc.lineAt(pF.from),
            oF = pF.to <= HF.to ? HF : FF.doc.lineAt(pF.to);
          oF.from > HF.from && oF.from == pF.to && (oF = pF.to == HF.to + 1 ? HF : FF.doc.lineAt(pF.to - 1));
          let vF = jF.length - 1;
          vF >= 0 && jF[vF].to > HF.from ? jF[vF].to = oF.to : jF.push({
            from: HF.from + /^\s*/.exec(HF.text)[0].length,
            to: oF.to
          })
        }
        return jF
      }(jF))), 0);

    function lF(FF, jF) {
      let pF = FF.languageDataAt("commentTokens", jF, 1);
      return pF.length ? pF[0] : {}
    }
    const sF = 50;

    function ZF(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : jF.selection.TZ,
        HF = pF.map((FF => lF(jF, FF.from).block));
      if (!HF.every((FF => FF))) return null;
      let oF = pF.map(((FF, pF) => function(FF, jF, pF, HF) {
        let oF, vF, {
            open: WF,
            close: tF
          } = jF,
          KF = FF.sliceDoc(pF - sF, pF),
          zF = FF.sliceDoc(HF, HF + sF),
          CF = /\s*$/.exec(KF)[0].length,
          qF = /^\s*/.exec(zF)[0].length,
          gF = KF.length - CF;
        if (KF.slice(gF - WF.length, gF) == WF && zF.slice(qF, qF + tF.length) == tF) return {
          open: {
            pos: pF - CF,
            margin: CF && 1
          },
          close: {
            pos: HF + qF,
            margin: qF && 1
          }
        };
        HF - pF <= 2 * sF ? oF = vF = FF.sliceDoc(pF, HF) : (oF = FF.sliceDoc(pF, pF + sF), vF = FF.sliceDoc(HF - sF, HF));
        let iF = /^\s*/.exec(oF)[0].length,
          lF = /\s*$/.exec(vF)[0].length,
          ZF = vF.length - lF - tF.length;
        return oF.slice(iF, iF + WF.length) == WF && vF.slice(ZF, ZF + tF.length) == tF ? {
          open: {
            pos: pF + iF + WF.length,
            margin: /\s/.test(oF.charAt(iF + WF.length)) ? 1 : 0
          },
          close: {
            pos: HF - lF - tF.length,
            margin: /\s/.test(vF.charAt(ZF - 1)) ? 1 : 0
          }
        } : null
      }(jF, HF[pF], FF.from, FF.to)));
      if (2 != FF && !oF.every((FF => FF))) return {
        changes: jF.changes(pF.map(((FF, jF) => oF[jF] ? [] : [{
          from: FF.from,
          insert: HF[jF].open + " "
        }, {
          from: FF.to,
          insert: " " + HF[jF].close
        }])))
      };
      if (1 != FF && oF.some((FF => FF))) {
        let FF = [];
        for (let jF, pF = 0; pF < oF.length; pF++)
          if (jF = oF[pF]) {
            let oF = HF[pF],
              {
                open: vF,
                close: WF
              } = jF;
            FF.push({
              from: vF.pos - oF.open.length,
              to: vF.pos + vF.margin
            }, {
              from: WF.pos - WF.margin,
              to: WF.pos + oF.close.length
            })
          } return {
          changes: FF
        }
      }
      return null
    }

    function yF(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : jF.selection.TZ,
        HF = [],
        oF = -1;
      FF: for (let {
          from: vF,
          to: WF
        }
        of pF) {
        let FF, pF = HF.length,
          tF = 1e9;
        for (let KF = vF; KF <= WF;) {
          let pF = jF.doc.lineAt(KF);
          if (void 0 == FF && (FF = lF(jF, pF.from).line, !FF)) continue FF;
          if (pF.from > oF && (vF == WF || WF > pF.from)) {
            oF = pF.from;
            let jF = /^\s*/.exec(pF.text)[0].length,
              vF = jF == pF.length,
              WF = pF.text.slice(jF, jF + FF.length) == FF ? jF : -1;
            jF < pF.text.length && jF < tF && (tF = jF), HF.push({
              line: pF,
              comment: WF,
              token: FF,
              indent: jF,
              empty: vF,
              single: !1
            })
          }
          KF = pF.to + 1
        }
        if (tF < 1e9)
          for (let jF = pF; jF < HF.length; jF++) HF[jF].indent < HF[jF].line.text.length && (HF[jF].indent = tF);
        HF.length == pF + 1 && (HF[pF].single = !0)
      }
      if (2 != FF && HF.some((FF => FF.comment < 0 && (!FF.empty || FF.single)))) {
        let FF = [];
        for (let {
            line: jF,
            token: oF,
            indent: vF,
            empty: WF,
            single: tF
          }
          of HF) !tF && WF || FF.push({
          from: jF.from + vF,
          insert: oF + " "
        });
        let pF = jF.changes(FF);
        return {
          changes: pF,
          selection: jF.selection.map(pF, 1)
        }
      }
      if (1 != FF && HF.some((FF => FF.comment >= 0))) {
        let FF = [];
        for (let {
            line: jF,
            comment: pF,
            token: oF
          }
          of HF)
          if (pF >= 0) {
            let HF = jF.from + pF,
              vF = HF + oF.length;
            " " == jF.text[vF - jF.from] && vF++, FF.push({
              from: HF,
              to: vF
            })
          } return {
          changes: FF
        }
      }
      return null
    }
    const JF = WF.b.define(),
      RF = WF.b.define(),
      DF = WF.r.define(),
      hF = WF.r.define({
        combine: FF => (0, WF.S)(FF, {
          minDepth: 100,
          newGroupDelay: 500,
          joinToEvent: (FF, jF) => jF
        }, {
          minDepth: Math.max,
          newGroupDelay: Math.min,
          joinToEvent: (FF, jF) => (pF, HF) => FF(pF, HF) || jF(pF, HF)
        })
      }),
      bF = WF.H.define({
        create: () => nF.empty,
        update(FF, jF) {
          let pF = jF.state.facet(hF),
            HF = jF.annotation(JF);
          if (HF) {
            let oF = IF.fromTransaction(jF, HF.selection),
              vF = HF.side,
              WF = 0 == vF ? FF.undone : FF.done;
            return WF = oF ? MF(WF, WF.length, pF.minDepth, oF) : fF(WF, jF.startState.selection), new nF(0 == vF ? HF.rest : WF, 0 == vF ? WF : HF.rest)
          }
          let oF = jF.annotation(RF);
          if ("full" != oF && "before" != oF || (FF = FF.isolate()), !1 === jF.annotation(WF.N.addToHistory)) return jF.changes.empty ? FF : FF.addMapping(jF.changes.desc);
          let vF = IF.fromTransaction(jF),
            tF = jF.annotation(WF.N.time),
            KF = jF.annotation(WF.N.userEvent);
          return vF ? FF = FF.addChanges(vF, tF, KF, pF, jF) : jF.selection && (FF = FF.addSelection(jF.startState.selection, tF, KF, pF.newGroupDelay)), "full" != oF && "after" != oF || (FF = FF.isolate()), FF
        },
        toJSON: FF => ({
          done: FF.done.map((FF => FF.toJSON())),
          undone: FF.undone.map((FF => FF.toJSON()))
        }),
        fromJSON: FF => new nF(FF.done.map(IF.fromJSON), FF.undone.map(IF.fromJSON))
      });

    function OF(FF, jF) {
      return function(pF) {
        let {
          state: HF,
          dispatch: oF
        } = pF;
        if (!jF && HF.readOnly) return !1;
        let vF = HF.field(bF, !1);
        if (!vF) return !1;
        let WF = vF.pop(FF, HF, jF);
        return !!WF && (oF(WF), !0)
      }
    }
    const YF = OF(0, !1),
      XF = OF(1, !1),
      QF = OF(0, !0),
      mF = OF(1, !0);
    class IF {
      constructor(FF, jF, pF, HF, oF) {
        this.changes = FF, this.effects = jF, this.mapped = pF, this.startSelection = HF, this.selectionsAfter = oF
      }
      setSelAfter(FF) {
        return new IF(this.changes, this.effects, this.mapped, this.startSelection, FF)
      }
      toJSON() {
        var FF, jF, pF;
        return {
          changes: null === (FF = this.changes) || void 0 === FF ? void 0 : FF.toJSON(),
          mapped: null === (jF = this.mapped) || void 0 === jF ? void 0 : jF.toJSON(),
          startSelection: null === (pF = this.startSelection) || void 0 === pF ? void 0 : pF.toJSON(),
          selectionsAfter: this.selectionsAfter.map((FF => FF.toJSON()))
        }
      }
      static fromJSON(FF) {
        return new IF(FF.changes && WF.ChangeSet.fromJSON(FF.changes), [], FF.mapped && WF.e.fromJSON(FF.mapped), FF.startSelection && WF.l.fromJSON(FF.startSelection), FF.selectionsAfter.map(WF.l.fromJSON))
      }
      static fromTransaction(FF, jF) {
        let pF = LF;
        for (let HF of FF.startState.facet(DF)) {
          let jF = HF(FF);
          jF.length && (pF = pF.concat(jF))
        }
        return !pF.length && FF.changes.empty ? null : new IF(FF.changes.invert(FF.startState.doc), pF, void 0, jF || FF.startState.selection, LF)
      }
      static selection(FF) {
        return new IF(void 0, LF, void 0, void 0, FF)
      }
    }

    function MF(FF, jF, pF, HF) {
      let oF = jF + 1 > pF + 20 ? jF - pF - 1 : 0,
        vF = FF.slice(oF, jF);
      return vF.push(HF), vF
    }

    function TF(FF, jF) {
      return FF.length ? jF.length ? FF.concat(jF) : FF : jF
    }
    const LF = [],
      xF = 200;

    function fF(FF, jF) {
      if (FF.length) {
        let pF = FF[FF.length - 1],
          HF = pF.selectionsAfter.slice(Math.max(0, pF.selectionsAfter.length - xF));
        return HF.length && HF[HF.length - 1].eq(jF) ? FF : (HF.push(jF), MF(FF, FF.length - 1, 1e9, pF.setSelAfter(HF)))
      }
      return [IF.selection([jF])]
    }

    function aF(FF) {
      let jF = FF[FF.length - 1],
        pF = FF.slice();
      return pF[FF.length - 1] = jF.setSelAfter(jF.selectionsAfter.slice(0, jF.selectionsAfter.length - 1)), pF
    }

    function VF(FF, jF) {
      if (!FF.length) return FF;
      let pF = FF.length,
        HF = LF;
      for (; pF;) {
        let oF = EF(FF[pF - 1], jF, HF);
        if (oF.changes && !oF.changes.empty || oF.effects.length) {
          let jF = FF.slice(0, pF);
          return jF[pF - 1] = oF, jF
        }
        jF = oF.mapped, pF--, HF = oF.selectionsAfter
      }
      return HF.length ? [IF.selection(HF)] : LF
    }

    function EF(FF, jF, pF) {
      let HF = TF(FF.selectionsAfter.length ? FF.selectionsAfter.map((FF => FF.map(jF))) : LF, pF);
      if (!FF.changes) return IF.selection(HF);
      let oF = FF.changes.map(jF),
        vF = jF.mapDesc(FF.changes, !0),
        tF = FF.mapped ? FF.mapped.composeDesc(vF) : vF;
      return new IF(oF, WF.D.mapEffects(FF.effects, jF), tF, FF.startSelection.map(vF), HF)
    }
    const dF = /^(input\.type|delete)($|\.)/;
    class nF {
      constructor(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
        this.done = FF, this.undone = jF, this.prevTime = pF, this.prevUserEvent = HF
      }
      isolate() {
        return this.prevTime ? new nF(this.done, this.undone) : this
      }
      addChanges(FF, jF, pF, HF, oF) {
        let vF = this.done,
          tF = vF[vF.length - 1];
        return vF = tF && tF.changes && !tF.changes.empty && FF.changes && (!pF || dF.test(pF)) && (!tF.selectionsAfter.length && jF - this.prevTime < HF.newGroupDelay && HF.joinToEvent(oF, function(FF, jF) {
          let pF = [],
            HF = !1;
          return FF.iterChangedRanges(((FF, jF) => pF.push(FF, jF))), jF.iterChangedRanges(((FF, jF, oF, vF) => {
            for (let WF = 0; WF < pF.length;) {
              let FF = pF[WF++],
                jF = pF[WF++];
              vF >= FF && oF <= jF && (HF = !0)
            }
          })), HF
        }(tF.changes, FF.changes)) || "input.type.compose" == pF) ? MF(vF, vF.length - 1, HF.minDepth, new IF(FF.changes.compose(tF.changes), TF(WF.D.mapEffects(FF.effects, tF.changes), tF.effects), tF.mapped, tF.startSelection, LF)) : MF(vF, vF.length, HF.minDepth, FF), new nF(vF, LF, jF, pF)
      }
      addSelection(FF, jF, pF, HF) {
        let oF = this.done.length ? this.done[this.done.length - 1].selectionsAfter : LF;
        return oF.length > 0 && jF - this.prevTime < HF && pF == this.prevUserEvent && pF && /^select($|\.)/.test(pF) && (vF = oF[oF.length - 1], WF = FF, vF.TZ.length == WF.TZ.length && 0 === vF.TZ.filter(((FF, jF) => FF.empty != WF.TZ[jF].empty)).length) ? this : new nF(fF(this.done, FF), this.undone, jF, pF);
        var vF, WF
      }
      addMapping(FF) {
        return new nF(VF(this.done, FF), VF(this.undone, FF), this.prevTime, this.prevUserEvent)
      }
      pop(FF, jF, pF) {
        let HF = 0 == FF ? this.done : this.undone;
        if (0 == HF.length) return null;
        let oF = HF[HF.length - 1],
          vF = oF.selectionsAfter[0] || (oF.startSelection ? oF.startSelection.map(oF.changes.invertedDesc, 1) : jF.selection);
        if (pF && oF.selectionsAfter.length) return jF.update({
          selection: oF.selectionsAfter[oF.selectionsAfter.length - 1],
          annotations: JF.of({
            side: FF,
            rest: aF(HF),
            selection: vF
          }),
          userEvent: 0 == FF ? "select.undo" : "select.redo",
          scrollIntoView: !0
        });
        if (oF.changes) {
          let pF = 1 == HF.length ? LF : HF.slice(0, HF.length - 1);
          return oF.mapped && (pF = VF(pF, oF.mapped)), jF.update({
            changes: oF.changes,
            selection: oF.startSelection,
            effects: oF.effects,
            annotations: JF.of({
              side: FF,
              rest: pF,
              selection: vF
            }),
            filter: !1,
            userEvent: 0 == FF ? "undo" : "redo",
            scrollIntoView: !0
          })
        }
        return null
      }
    }
    nF.empty = new nF(LF, LF);
    const BF = [{
      key: "Mod-z",
      run: YF,
      preventDefault: !0
    }, {
      key: "Mod-y",
      mac: "Mod-Shift-z",
      run: XF,
      preventDefault: !0
    }, {
      linux: "Ctrl-Shift-z",
      run: XF,
      preventDefault: !0
    }, {
      key: "Mod-u",
      run: QF,
      preventDefault: !0
    }, {
      key: "Alt-u",
      mac: "Mod-Shift-u",
      run: mF,
      preventDefault: !0
    }];

    function AF(FF, jF) {
      return WF.l.create(FF.TZ.map(jF), FF.mainIndex)
    }

    function UF(FF, jF) {
      return FF.update({
        selection: jF,
        scrollIntoView: !0,
        userEvent: "select"
      })
    }

    function eF(FF, jF) {
      let {
        state: pF,
        dispatch: HF
      } = FF, oF = AF(pF.selection, jF);
      return !oF.eq(pF.selection, !0) && (HF(UF(pF, oF)), !0)
    }

    function GF(FF, jF) {
      return WF.l.cursor(jF ? FF.to : FF.from)
    }

    function SF(FF, jF) {
      return eF(FF, (pF => pF.empty ? FF.moveByChar(pF, jF) : GF(pF, jF)))
    }

    function wF(FF) {
      return FF.textDirectionAt(FF.state.selection.main.head) == tF.i.LTR
    }
    const cF = FF => SF(FF, !wF(FF)),
      uF = FF => SF(FF, wF(FF));

    function rF(FF, jF) {
      return eF(FF, (pF => pF.empty ? FF.moveByGroup(pF, jF) : GF(pF, jF)))
    }
    "undefined" != typeof Intl && Intl.Segmenter;

    function kF(FF, jF, pF) {
      if (jF.type.prop(pF)) return !0;
      let HF = jF.to - jF.from;
      return HF && (HF > 2 || /[^\s,.;:]/.test(FF.sliceDoc(jF.from, jF.to))) || jF.firstChild
    }

    function PF(FF, jF, pF) {
      let HF, oF, vF = (0, KF.lb)(FF).resolveInner(jF.head),
        tF = pF ? zF.g.closedBy : zF.g.openedBy;
      for (let WF = jF.head;;) {
        let jF = pF ? vF.childAfter(WF) : vF.childBefore(WF);
        if (!jF) break;
        kF(FF, jF, tF) ? vF = jF : WF = pF ? jF.to : jF.from
      }
      return oF = vF.type.prop(tF) && (HF = pF ? (0, KF.cb)(FF, vF.from, 1) : (0, KF.cb)(FF, vF.to, -1)) && HF.matched ? pF ? HF.end.to : HF.end.from : pF ? vF.to : vF.from, WF.l.cursor(oF, pF ? -1 : 1)
    }

    function NF(FF, jF) {
      return eF(FF, (pF => {
        if (!pF.empty) return GF(pF, jF);
        let HF = FF.moveVertically(pF, jF);
        return HF.head != pF.head ? HF : FF.moveToLineBoundary(pF, jF)
      }))
    }
    const Fj = FF => NF(FF, !1),
      jj = FF => NF(FF, !0);

    function pj(FF) {
      let jF, pF = FF.scrollDOM.clientHeight < FF.scrollDOM.scrollHeight - 2,
        HF = 0,
        oF = 0;
      if (pF) {
        for (let jF of FF.state.facet(tF.j.scrollMargins)) {
          let pF = jF(FF);
          (null === pF || void 0 === pF ? void 0 : pF.top) && (HF = Math.max(null === pF || void 0 === pF ? void 0 : pF.top, HF)), (null === pF || void 0 === pF ? void 0 : pF.bottom) && (oF = Math.max(null === pF || void 0 === pF ? void 0 : pF.bottom, oF))
        }
        jF = FF.scrollDOM.clientHeight - HF - oF
      } else jF = (FF.dom.ownerDocument.defaultView || window).innerHeight;
      return {
        marginTop: HF,
        marginBottom: oF,
        selfScroll: pF,
        height: Math.max(FF.defaultLineHeight, jF - 5)
      }
    }

    function Hj(FF, jF) {
      let pF, HF = pj(FF),
        {
          state: oF
        } = FF,
        vF = AF(oF.selection, (pF => pF.empty ? FF.moveVertically(pF, jF, HF.height) : GF(pF, jF)));
      if (vF.eq(oF.selection)) return !1;
      if (HF.selfScroll) {
        let jF = FF.coordsAtPos(oF.selection.main.head),
          WF = FF.scrollDOM.getBoundingClientRect(),
          KF = WF.top + HF.marginTop,
          zF = WF.bottom - HF.marginBottom;
        jF && jF.top > KF && jF.bottom < zF && (pF = tF.j.scrollIntoView(vF.main.head, {
          y: "start",
          yMargin: jF.top - KF
        }))
      }
      return FF.dispatch(UF(oF, vF), {
        effects: pF
      }), !0
    }
    const oj = FF => Hj(FF, !1),
      vj = FF => Hj(FF, !0);

    function Wj(FF, jF, pF) {
      let HF = FF.lineBlockAt(jF.head),
        oF = FF.moveToLineBoundary(jF, pF);
      if (oF.head == jF.head && oF.head != (pF ? HF.to : HF.from) && (oF = FF.moveToLineBoundary(jF, pF, !1)), !pF && oF.head == HF.from && HF.length) {
        let pF = /^\s*/.exec(FF.state.sliceDoc(HF.from, Math.min(HF.from + 100, HF.to)))[0].length;
        pF && jF.head != HF.from + pF && (oF = WF.l.cursor(HF.from + pF))
      }
      return oF
    }

    function tj(FF, jF, pF) {
      let HF = !1,
        oF = AF(FF.selection, (jF => {
          let oF = (0, KF.cb)(FF, jF.head, -1) || (0, KF.cb)(FF, jF.head, 1) || jF.head > 0 && (0, KF.cb)(FF, jF.head - 1, 1) || jF.head < FF.doc.length && (0, KF.cb)(FF, jF.head + 1, -1);
          if (!oF || !oF.end) return jF;
          HF = !0;
          let vF = oF.start.from == jF.head ? oF.end.to : oF.end.from;
          return pF ? WF.l.range(jF.anchor, vF) : WF.l.cursor(vF)
        }));
      return !!HF && (jF(UF(FF, oF)), !0)
    }

    function Kj(FF, jF) {
      let pF = AF(FF.state.selection, (FF => {
        let pF = jF(FF);
        return WF.l.range(FF.anchor, pF.head, pF.goalColumn, pF.bidiLevel || void 0, pF.assoc)
      }));
      return !pF.eq(FF.state.selection) && (FF.dispatch(UF(FF.state, pF)), !0)
    }

    function zj(FF, jF) {
      return Kj(FF, (pF => FF.moveByChar(pF, jF)))
    }
    const Cj = FF => zj(FF, !wF(FF)),
      qj = FF => zj(FF, wF(FF));

    function gj(FF, jF) {
      return Kj(FF, (pF => FF.moveByGroup(pF, jF)))
    }

    function ij(FF, jF) {
      return Kj(FF, (pF => FF.moveVertically(pF, jF)))
    }
    const lj = FF => ij(FF, !1),
      sj = FF => ij(FF, !0);

    function Zj(FF, jF) {
      return Kj(FF, (pF => FF.moveVertically(pF, jF, pj(FF).height)))
    }
    const yj = FF => Zj(FF, !1),
      Jj = FF => Zj(FF, !0),
      Rj = FF => {
        let {
          state: jF,
          dispatch: pF
        } = FF;
        return pF(UF(jF, {
          anchor: 0
        })), !0
      },
      Dj = FF => {
        let {
          state: jF,
          dispatch: pF
        } = FF;
        return pF(UF(jF, {
          anchor: jF.doc.length
        })), !0
      },
      hj = FF => {
        let {
          state: jF,
          dispatch: pF
        } = FF;
        return pF(UF(jF, {
          anchor: jF.selection.main.anchor,
          head: 0
        })), !0
      },
      bj = FF => {
        let {
          state: jF,
          dispatch: pF
        } = FF;
        return pF(UF(jF, {
          anchor: jF.selection.main.anchor,
          head: jF.doc.length
        })), !0
      };

    function Oj(FF, jF) {
      let {
        state: pF
      } = FF, HF = pF.selection, oF = pF.selection.TZ.slice();
      for (let vF of pF.selection.TZ) {
        let HF = pF.doc.lineAt(vF.head);
        if (jF ? HF.to < FF.state.doc.length : HF.from > 0)
          for (let pF = vF;;) {
            let vF = FF.moveVertically(pF, jF);
            if (vF.head < HF.from || vF.head > HF.to) {
              oF.some((FF => FF.head == vF.head)) || oF.push(vF);
              break
            }
            if (vF.head == pF.head) break;
            pF = vF
          }
      }
      return oF.length != HF.TZ.length && (FF.dispatch(UF(pF, WF.l.create(oF, oF.length - 1))), !0)
    }

    function Yj(FF, jF) {
      if (FF.state.readOnly) return !1;
      let pF = "delete.selection",
        {
          state: HF
        } = FF,
        oF = HF.changeByRange((HF => {
          let {
            from: oF,
            to: vF
          } = HF;
          if (oF == vF) {
            let WF = jF(HF);
            WF < oF ? (pF = "delete.backward", WF = Xj(FF, WF, !1)) : WF > oF && (pF = "delete.forward", WF = Xj(FF, WF, !0)), oF = Math.min(oF, WF), vF = Math.max(vF, WF)
          } else oF = Xj(FF, oF, !1), vF = Xj(FF, vF, !0);
          return oF == vF ? {
            range: HF
          } : {
            changes: {
              from: oF,
              to: vF
            },
            range: WF.l.cursor(oF, oF < HF.head ? -1 : 1)
          }
        }));
      return !oF.changes.empty && (FF.dispatch(HF.update(oF, {
        scrollIntoView: !0,
        userEvent: pF,
        effects: "delete.selection" == pF ? tF.j.announce.of(HF.phrase("Selection deleted")) : void 0
      })), !0)
    }

    function Xj(FF, jF, pF) {
      if (FF instanceof tF.j)
        for (let HF of FF.state.facet(tF.j.atomicRanges).map((jF => jF(FF)))) HF.between(jF, jF, ((FF, HF) => {
          FF < jF && HF > jF && (jF = pF ? HF : FF)
        }));
      return jF
    }
    const Qj = (FF, jF, pF) => Yj(FF, (HF => {
        let oF, vF, tF = HF.from,
          {
            state: zF
          } = FF,
          CF = zF.doc.lineAt(tF);
        if (pF && !jF && tF > CF.from && tF < CF.from + 200 && !/[^ \t]/.test(oF = CF.text.slice(0, tF - CF.from))) {
          if ("\t" == oF[oF.length - 1]) return tF - 1;
          let FF = (0, WF.U)(oF, zF.tabSize) % (0, KF.N)(zF) || (0, KF.N)(zF);
          for (let jF = 0; jF < FF && " " == oF[oF.length - 1 - jF]; jF++) tF--;
          vF = tF
        } else vF = (0, WF.W)(CF.text, tF - CF.from, jF, jF) + CF.from, vF == tF && CF.number != (jF ? zF.doc.lines : 1) ? vF += jF ? 1 : -1 : !jF && /[\ufe00-\ufe0f]/.test(CF.text.slice(vF - CF.from, tF - CF.from)) && (vF = (0, WF.W)(CF.text, vF - CF.from, !1, !1) + CF.from);
        return vF
      })),
      mj = FF => Qj(FF, !1, !0),
      Ij = FF => Qj(FF, !0, !1),
      Mj = (FF, jF) => Yj(FF, (pF => {
        let HF = pF.head,
          {
            state: oF
          } = FF,
          vF = oF.doc.lineAt(HF),
          tF = oF.charCategorizer(HF);
        for (let FF = null;;) {
          if (HF == (jF ? vF.to : vF.from)) {
            HF == pF.head && vF.number != (jF ? oF.doc.lines : 1) && (HF += jF ? 1 : -1);
            break
          }
          let KF = (0, WF.W)(vF.text, HF - vF.from, jF) + vF.from,
            zF = vF.text.slice(Math.min(HF, KF) - vF.from, Math.max(HF, KF) - vF.from),
            CF = tF(zF);
          if (null != FF && CF != FF) break;
          " " == zF && HF == pF.head || (FF = CF), HF = KF
        }
        return HF
      })),
      Tj = FF => Mj(FF, !1);

    function Lj(FF) {
      let jF = [],
        pF = -1;
      for (let HF of FF.selection.TZ) {
        let oF = FF.doc.lineAt(HF.from),
          vF = FF.doc.lineAt(HF.to);
        if (HF.empty || HF.to != vF.from || (vF = FF.doc.lineAt(HF.to - 1)), pF >= oF.number) {
          let FF = jF[jF.length - 1];
          FF.to = vF.to, FF.TZ.push(HF)
        } else jF.push({
          from: oF.from,
          to: vF.to,
          TZ: [HF]
        });
        pF = vF.number + 1
      }
      return jF
    }

    function xj(FF, jF, pF) {
      if (FF.readOnly) return !1;
      let HF = [],
        oF = [];
      for (let vF of Lj(FF)) {
        if (pF ? vF.to == FF.doc.length : 0 == vF.from) continue;
        let jF = FF.doc.lineAt(pF ? vF.to + 1 : vF.from - 1),
          tF = jF.length + 1;
        if (pF) {
          HF.push({
            from: vF.to,
            to: jF.to
          }, {
            from: vF.from,
            insert: jF.text + FF.lineBreak
          });
          for (let jF of vF.TZ) oF.push(WF.l.range(Math.min(FF.doc.length, jF.anchor + tF), Math.min(FF.doc.length, jF.head + tF)))
        } else {
          HF.push({
            from: jF.from,
            to: vF.from
          }, {
            from: vF.to,
            insert: FF.lineBreak + jF.text
          });
          for (let FF of vF.TZ) oF.push(WF.l.range(FF.anchor - tF, FF.head - tF))
        }
      }
      return !!HF.length && (jF(FF.update({
        changes: HF,
        scrollIntoView: !0,
        selection: WF.l.create(oF, FF.selection.mainIndex),
        userEvent: "move.line"
      })), !0)
    }

    function fj(FF, jF, pF) {
      if (FF.readOnly) return !1;
      let HF = [];
      for (let vF of Lj(FF)) pF ? HF.push({
        from: vF.from,
        insert: FF.doc.slice(vF.from, vF.to) + FF.lineBreak
      }) : HF.push({
        from: vF.to,
        insert: FF.lineBreak + FF.doc.slice(vF.from, vF.to)
      });
      let oF = FF.changes(HF);
      return jF(FF.update({
        changes: oF,
        selection: FF.selection.map(oF, pF ? 1 : -1),
        scrollIntoView: !0,
        userEvent: "input.copyline"
      })), !0
    }
    const aj = Vj(!1);

    function Vj(FF) {
      return jF => {
        let {
          state: pF,
          dispatch: HF
        } = jF;
        if (pF.readOnly) return !1;
        let oF = pF.changeByRange((jF => {
          let {
            from: HF,
            to: oF
          } = jF, vF = pF.doc.lineAt(HF), tF = !FF && HF == oF && function(FF, jF) {
            if (/\(\)|\[\]|\{\}/.test(FF.sliceDoc(jF - 1, jF + 1))) return {
              from: jF,
              to: jF
            };
            let pF, HF = (0, KF.lb)(FF).resolveInner(jF),
              oF = HF.childBefore(jF),
              vF = HF.childAfter(jF);
            return oF && vF && oF.to <= jF && vF.from >= jF && (pF = oF.type.prop(zF.g.closedBy)) && pF.indexOf(vF.name) > -1 && FF.doc.lineAt(oF.to).from == FF.doc.lineAt(vF.from).from && !/\S/.test(FF.sliceDoc(oF.to, vF.from)) ? {
              from: oF.to,
              to: vF.from
            } : null
          }(pF, HF);
          FF && (HF = oF = (oF <= vF.to ? vF : pF.doc.lineAt(oF)).to);
          let CF = new KF.d(pF, {
              simulateBreak: HF,
              simulateDoubleBreak: !!tF
            }),
            qF = (0, KF.R)(CF, HF);
          for (null == qF && (qF = (0, WF.U)(/^\s*/.exec(pF.doc.lineAt(HF).text)[0], pF.tabSize)); oF < vF.to && /\s/.test(vF.text[oF - vF.from]);) oF++;
          tF ? ({
            from: HF,
            to: oF
          } = tF) : HF > vF.from && HF < vF.from + 100 && !/\S/.test(vF.text.slice(0, HF)) && (HF = vF.from);
          let gF = ["", (0, KF._)(pF, qF)];
          return tF && gF.push((0, KF._)(pF, CF.lineIndent(vF.from, -1))), {
            changes: {
              from: HF,
              to: oF,
              insert: WF.J.of(gF)
            },
            range: WF.l.cursor(HF + 1 + gF[1].length)
          }
        }));
        return HF(pF.update(oF, {
          scrollIntoView: !0,
          userEvent: "input"
        })), !0
      }
    }

    function Ej(FF, jF) {
      let pF = -1;
      return FF.changeByRange((HF => {
        let oF = [];
        for (let WF = HF.from; WF <= HF.to;) {
          let vF = FF.doc.lineAt(WF);
          vF.number > pF && (HF.empty || HF.to > vF.from) && (jF(vF, oF, HF), pF = vF.number), WF = vF.to + 1
        }
        let vF = FF.changes(oF);
        return {
          changes: oF,
          range: WF.l.range(vF.mapPos(HF.anchor, 1), vF.mapPos(HF.head, 1))
        }
      }))
    }
    const dj = FF => {
        let {
          state: jF,
          dispatch: pF
        } = FF;
        return !jF.readOnly && (pF(jF.update(Ej(jF, ((FF, pF) => {
          pF.push({
            from: FF.from,
            insert: jF.facet(KF.$)
          })
        })), {
          userEvent: "input.indent"
        })), !0)
      },
      nj = FF => {
        let {
          state: jF,
          dispatch: pF
        } = FF;
        return !jF.readOnly && (pF(jF.update(Ej(jF, ((FF, pF) => {
          let HF = /^\s*/.exec(FF.text)[0];
          if (!HF) return;
          let oF = (0, WF.U)(HF, jF.tabSize),
            vF = 0,
            tF = (0, KF._)(jF, Math.max(0, oF - (0, KF.N)(jF)));
          for (; vF < HF.length && vF < tF.length && HF.charCodeAt(vF) == tF.charCodeAt(vF);) vF++;
          pF.push({
            from: FF.from + vF,
            to: FF.from + HF.length,
            insert: tF.slice(vF)
          })
        })), {
          userEvent: "delete.dedent"
        })), !0)
      },
      Bj = [{
        key: "Alt-ArrowLeft",
        mac: "Ctrl-ArrowLeft",
        run: FF => eF(FF, (jF => PF(FF.state, jF, !wF(FF)))),
        shift: FF => Kj(FF, (jF => PF(FF.state, jF, !wF(FF))))
      }, {
        key: "Alt-ArrowRight",
        mac: "Ctrl-ArrowRight",
        run: FF => eF(FF, (jF => PF(FF.state, jF, wF(FF)))),
        shift: FF => Kj(FF, (jF => PF(FF.state, jF, wF(FF))))
      }, {
        key: "Alt-ArrowUp",
        run: FF => {
          let {
            state: jF,
            dispatch: pF
          } = FF;
          return xj(jF, pF, !1)
        }
      }, {
        key: "Shift-Alt-ArrowUp",
        run: FF => {
          let {
            state: jF,
            dispatch: pF
          } = FF;
          return fj(jF, pF, !1)
        }
      }, {
        key: "Alt-ArrowDown",
        run: FF => {
          let {
            state: jF,
            dispatch: pF
          } = FF;
          return xj(jF, pF, !0)
        }
      }, {
        key: "Shift-Alt-ArrowDown",
        run: FF => {
          let {
            state: jF,
            dispatch: pF
          } = FF;
          return fj(jF, pF, !0)
        }
      }, {
        key: "Mod-Alt-ArrowUp",
        run: FF => Oj(FF, !1)
      }, {
        key: "Mod-Alt-ArrowDown",
        run: FF => Oj(FF, !0)
      }, {
        key: "Escape",
        run: FF => {
          let {
            state: jF,
            dispatch: pF
          } = FF, HF = jF.selection, oF = null;
          return HF.TZ.length > 1 ? oF = WF.l.create([HF.main]) : HF.main.empty || (oF = WF.l.create([WF.l.cursor(HF.main.head)])), !!oF && (pF(UF(jF, oF)), !0)
        }
      }, {
        key: "Mod-Enter",
        run: Vj(!0)
      }, {
        key: "Alt-l",
        mac: "Ctrl-l",
        run: FF => {
          let {
            state: jF,
            dispatch: pF
          } = FF, HF = Lj(jF).map((FF => {
            let {
              from: pF,
              to: HF
            } = FF;
            return WF.l.range(pF, Math.min(HF + 1, jF.doc.length))
          }));
          return pF(jF.update({
            selection: WF.l.create(HF),
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Mod-i",
        run: FF => {
          let {
            state: jF,
            dispatch: pF
          } = FF, HF = AF(jF.selection, (FF => {
            let pF = (0, KF.lb)(jF),
              HF = pF.resolveStack(FF.from, 1);
            if (FF.empty) {
              let jF = pF.resolveStack(FF.from, -1);
              jF.node.from >= HF.node.from && jF.node.to <= HF.node.to && (HF = jF)
            }
            for (let jF = HF; jF; jF = jF.next) {
              let {
                node: pF
              } = jF;
              if ((pF.from < FF.from && pF.to >= FF.to || pF.to > FF.to && pF.from <= FF.from) && jF.next) return WF.l.range(pF.to, pF.from)
            }
            return FF
          }));
          return !HF.eq(jF.selection) && (pF(UF(jF, HF)), !0)
        },
        preventDefault: !0
      }, {
        key: "Mod-[",
        run: nj
      }, {
        key: "Mod-]",
        run: dj
      }, {
        key: "Mod-Alt-\\",
        run: FF => {
          let {
            state: jF,
            dispatch: pF
          } = FF;
          if (jF.readOnly) return !1;
          let HF = Object.create(null),
            oF = new KF.d(jF, {
              overrideIndentation: FF => {
                let jF = HF[FF];
                return null == jF ? -1 : jF
              }
            }),
            vF = Ej(jF, ((FF, pF, vF) => {
              let WF = (0, KF.R)(oF, FF.from);
              if (null == WF) return;
              /\S/.test(FF.text) || (WF = 0);
              let tF = /^\s*/.exec(FF.text)[0],
                zF = (0, KF._)(jF, WF);
              (tF != zF || vF.from < FF.from + tF.length) && (HF[FF.from] = WF, pF.push({
                from: FF.from,
                to: FF.from + tF.length,
                insert: zF
              }))
            }));
          return vF.changes.empty || pF(jF.update(vF, {
            userEvent: "indent"
          })), !0
        }
      }, {
        key: "Shift-Mod-k",
        run: FF => {
          if (FF.state.readOnly) return !1;
          let {
            state: jF
          } = FF, pF = jF.changes(Lj(jF).map((FF => {
            let {
              from: pF,
              to: HF
            } = FF;
            return pF > 0 ? pF-- : HF < jF.doc.length && HF++, {
              from: pF,
              to: HF
            }
          }))), HF = AF(jF.selection, (jF => {
            let pF;
            if (FF.lineWrapping) {
              let HF = FF.lineBlockAt(jF.head),
                oF = FF.coordsAtPos(jF.head, jF.assoc || 1);
              oF && (pF = HF.bottom + FF.documentTop - oF.bottom + FF.defaultLineHeight / 2)
            }
            return FF.moveVertically(jF, !0, pF)
          })).map(pF);
          return FF.dispatch({
            changes: pF,
            selection: HF,
            scrollIntoView: !0,
            userEvent: "delete.line"
          }), !0
        }
      }, {
        key: "Shift-Mod-\\",
        run: FF => {
          let {
            state: jF,
            dispatch: pF
          } = FF;
          return tj(jF, pF, !1)
        }
      }, {
        key: "Mod-/",
        run: FF => {
          let {
            state: jF
          } = FF, pF = jF.doc.lineAt(jF.selection.main.from), HF = lF(FF.state, pF.from);
          return HF.line ? qF(FF) : !!HF.block && iF(FF)
        }
      }, {
        key: "Alt-A",
        run: gF
      }, {
        key: "Ctrl-m",
        mac: "Shift-Alt-m",
        run: FF => (FF.setTabFocusMode(), !0)
      }].concat([{
        key: "ArrowLeft",
        run: cF,
        shift: Cj,
        preventDefault: !0
      }, {
        key: "Mod-ArrowLeft",
        mac: "Alt-ArrowLeft",
        run: FF => rF(FF, !wF(FF)),
        shift: FF => gj(FF, !wF(FF)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowLeft",
        run: FF => eF(FF, (jF => Wj(FF, jF, !wF(FF)))),
        shift: FF => Kj(FF, (jF => Wj(FF, jF, !wF(FF)))),
        preventDefault: !0
      }, {
        key: "ArrowRight",
        run: uF,
        shift: qj,
        preventDefault: !0
      }, {
        key: "Mod-ArrowRight",
        mac: "Alt-ArrowRight",
        run: FF => rF(FF, wF(FF)),
        shift: FF => gj(FF, wF(FF)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowRight",
        run: FF => eF(FF, (jF => Wj(FF, jF, wF(FF)))),
        shift: FF => Kj(FF, (jF => Wj(FF, jF, wF(FF)))),
        preventDefault: !0
      }, {
        key: "ArrowUp",
        run: Fj,
        shift: lj,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowUp",
        run: Rj,
        shift: hj
      }, {
        mac: "Ctrl-ArrowUp",
        run: oj,
        shift: yj
      }, {
        key: "ArrowDown",
        run: jj,
        shift: sj,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowDown",
        run: Dj,
        shift: bj
      }, {
        mac: "Ctrl-ArrowDown",
        run: vj,
        shift: Jj
      }, {
        key: "PageUp",
        run: oj,
        shift: yj
      }, {
        key: "PageDown",
        run: vj,
        shift: Jj
      }, {
        key: "Home",
        run: FF => eF(FF, (jF => Wj(FF, jF, !1))),
        shift: FF => Kj(FF, (jF => Wj(FF, jF, !1))),
        preventDefault: !0
      }, {
        key: "Mod-Home",
        run: Rj,
        shift: hj
      }, {
        key: "End",
        run: FF => eF(FF, (jF => Wj(FF, jF, !0))),
        shift: FF => Kj(FF, (jF => Wj(FF, jF, !0))),
        preventDefault: !0
      }, {
        key: "Mod-End",
        run: Dj,
        shift: bj
      }, {
        key: "Enter",
        run: aj,
        shift: aj
      }, {
        key: "Mod-a",
        run: FF => {
          let {
            state: jF,
            dispatch: pF
          } = FF;
          return pF(jF.update({
            selection: {
              anchor: 0,
              head: jF.doc.length
            },
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Backspace",
        run: mj,
        shift: mj,
        preventDefault: !0
      }, {
        key: "Delete",
        run: Ij,
        preventDefault: !0
      }, {
        key: "Mod-Backspace",
        mac: "Alt-Backspace",
        run: Tj,
        preventDefault: !0
      }, {
        key: "Mod-Delete",
        mac: "Alt-Delete",
        run: FF => Mj(FF, !0),
        preventDefault: !0
      }, {
        mac: "Mod-Backspace",
        run: FF => Yj(FF, (jF => {
          let pF = FF.moveToLineBoundary(jF, !1).head;
          return jF.head > pF ? pF : Math.max(0, jF.head - 1)
        })),
        preventDefault: !0
      }, {
        mac: "Mod-Delete",
        run: FF => Yj(FF, (jF => {
          let pF = FF.moveToLineBoundary(jF, !0).head;
          return jF.head < pF ? pF : Math.min(FF.state.doc.length, jF.head + 1)
        })),
        preventDefault: !0
      }].concat([{
        key: "Ctrl-b",
        run: cF,
        shift: Cj,
        preventDefault: !0
      }, {
        key: "Ctrl-f",
        run: uF,
        shift: qj
      }, {
        key: "Ctrl-p",
        run: Fj,
        shift: lj
      }, {
        key: "Ctrl-n",
        run: jj,
        shift: sj
      }, {
        key: "Ctrl-a",
        run: FF => eF(FF, (jF => WF.l.cursor(FF.lineBlockAt(jF.head).from, 1))),
        shift: FF => Kj(FF, (jF => WF.l.cursor(FF.lineBlockAt(jF.head).from)))
      }, {
        key: "Ctrl-e",
        run: FF => eF(FF, (jF => WF.l.cursor(FF.lineBlockAt(jF.head).to, -1))),
        shift: FF => Kj(FF, (jF => WF.l.cursor(FF.lineBlockAt(jF.head).to)))
      }, {
        key: "Ctrl-d",
        run: Ij
      }, {
        key: "Ctrl-h",
        run: mj
      }, {
        key: "Ctrl-k",
        run: FF => Yj(FF, (jF => {
          let pF = FF.lineBlockAt(jF.head).to;
          return jF.head < pF ? pF : Math.min(FF.state.doc.length, jF.head + 1)
        }))
      }, {
        key: "Ctrl-Alt-h",
        run: Tj
      }, {
        key: "Ctrl-o",
        run: FF => {
          let {
            state: jF,
            dispatch: pF
          } = FF;
          if (jF.readOnly) return !1;
          let HF = jF.changeByRange((FF => ({
            changes: {
              from: FF.from,
              to: FF.to,
              insert: WF.J.of(["", ""])
            },
            range: WF.l.cursor(FF.from)
          })));
          return pF(jF.update(HF, {
            scrollIntoView: !0,
            userEvent: "input"
          })), !0
        }
      }, {
        key: "Ctrl-t",
        run: FF => {
          let {
            state: jF,
            dispatch: pF
          } = FF;
          if (jF.readOnly) return !1;
          let HF = jF.changeByRange((FF => {
            if (!FF.empty || 0 == FF.from || FF.from == jF.doc.length) return {
              range: FF
            };
            let pF = FF.from,
              HF = jF.doc.lineAt(pF),
              oF = pF == HF.from ? pF - 1 : (0, WF.W)(HF.text, pF - HF.from, !1) + HF.from,
              vF = pF == HF.to ? pF + 1 : (0, WF.W)(HF.text, pF - HF.from, !0) + HF.from;
            return {
              changes: {
                from: oF,
                to: vF,
                insert: jF.doc.slice(pF, vF).append(jF.doc.slice(oF, pF))
              },
              range: WF.l.cursor(vF)
            }
          }));
          return !HF.changes.empty && (pF(jF.update(HF, {
            scrollIntoView: !0,
            userEvent: "move.character"
          })), !0)
        }
      }, {
        key: "Ctrl-v",
        run: vj
      }].map((FF => ({
        mac: FF.key,
        run: FF.run,
        shift: FF.shift
      }))))),
      Aj = {
        key: "Tab",
        run: dj,
        shift: nj
      };
    var Uj = pF(54769),
      ej = pF(54707),
      Gj = pF(54776),
      Sj = function(FF) {
        void 0 === FF && (FF = {});
        var {
          crosshairCursor: jF = !1
        } = FF, pF = [];
        !1 !== FF.closeBracketsKeymap && (pF = pF.concat(ej.h)), !1 !== FF.defaultKeymap && (pF = pF.concat(Bj)), !1 !== FF.searchKeymap && (pF = pF.concat(Uj.g)), !1 !== FF.historyKeymap && (pF = pF.concat(BF)), !1 !== FF.foldKeymap && (pF = pF.concat(KF.F)), !1 !== FF.completionKeymap && (pF = pF.concat(ej.q)), !1 !== FF.lintKeymap && (pF = pF.concat(Gj.c));
        var HF = [];
        return !1 !== FF.lineNumbers && HF.push((0, tF.X)()), !1 !== FF.highlightActiveLineGutter && HF.push((0, tF.K)()), !1 !== FF.highlightSpecialChars && HF.push((0, tF.N)()), !1 !== FF.history && HF.push(function() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return [bF, hF.of(FF), tF.j.domEventHandlers({
            beforeinput(FF, jF) {
              let pF = "historyUndo" == FF.inputType ? YF : "historyRedo" == FF.inputType ? XF : null;
              return !!pF && (FF.preventDefault(), pF(jF))
            }
          })]
        }()), !1 !== FF.foldGutter && HF.push((0, KF.A)()), !1 !== FF.drawSelection && HF.push((0, tF.y)()), !1 !== FF.dropCursor && HF.push((0, tF.z)()), !1 !== FF.allowMultipleSelections && HF.push(WF.p.allowMultipleSelections.of(!0)), !1 !== FF.indentOnInput && HF.push((0, KF.Z)()), !1 !== FF.syntaxHighlighting && HF.push((0, KF.hb)(KF.o, {
          fallback: !0
        })), !1 !== FF.bracketMatching && HF.push((0, KF.k)()), !1 !== FF.closeBrackets && HF.push((0, ej.j)()), !1 !== FF.autocompletion && HF.push((0, ej.d)()), !1 !== FF.rectangularSelection && HF.push((0, tF.db)()), !1 !== jF && HF.push((0, tF.v)()), !1 !== FF.highlightActiveLine && HF.push((0, tF.M)()), !1 !== FF.highlightSelectionMatches && HF.push((0, Uj.d)()), FF.tabSize && "number" === typeof FF.tabSize && HF.push(KF.$.of(" ".repeat(FF.tabSize))), HF.concat([tF.V.of(pF.flat())]).filter(Boolean)
      },
      wj = pF(54748);
    const cj = "#e5c07b",
      uj = "#e06c75",
      rj = "#56b6c2",
      kj = "#ffffff",
      Pj = "#abb2bf",
      Nj = "#7d8799",
      Fp = "#61afef",
      jp = "#98c379",
      pp = "#d19a66",
      Hp = "#c678dd",
      op = "#21252b",
      vp = "#2c313a",
      Wp = "#282c34",
      tp = "#353a42",
      Kp = "#3E4451",
      zp = "#528bff",
      Cp = tF.j.theme({
        "&": {
          color: Pj,
          backgroundColor: Wp
        },
        ".cm-content": {
          caretColor: zp
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: zp
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: Kp
        },
        ".cm-panels": {
          backgroundColor: op,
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
          backgroundColor: Wp,
          color: Nj,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: vp
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#ddd"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: tp
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: tp,
          borderBottomColor: tp
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: vp,
            color: Pj
          }
        }
      }, {
        dark: !0
      }),
      qp = KF.c.define([{
        tag: wj.l.keyword,
        color: Hp
      }, {
        tag: [wj.l.name, wj.l.deleted, wj.l.character, wj.l.propertyName, wj.l.macroName],
        color: uj
      }, {
        tag: [wj.l.function(wj.l.variableName), wj.l.labelName],
        color: Fp
      }, {
        tag: [wj.l.color, wj.l.constant(wj.l.name), wj.l.standard(wj.l.name)],
        color: pp
      }, {
        tag: [wj.l.definition(wj.l.name), wj.l.separator],
        color: Pj
      }, {
        tag: [wj.l.typeName, wj.l.className, wj.l.number, wj.l.changed, wj.l.annotation, wj.l.modifier, wj.l.self, wj.l.namespace],
        color: cj
      }, {
        tag: [wj.l.operator, wj.l.operatorKeyword, wj.l.url, wj.l.escape, wj.l.regexp, wj.l.link, wj.l.special(wj.l.string)],
        color: rj
      }, {
        tag: [wj.l.meta, wj.l.comment],
        color: Nj
      }, {
        tag: wj.l.strong,
        fontWeight: "bold"
      }, {
        tag: wj.l.emphasis,
        fontStyle: "italic"
      }, {
        tag: wj.l.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: wj.l.link,
        color: Nj,
        textDecoration: "underline"
      }, {
        tag: wj.l.heading,
        fontWeight: "bold",
        color: uj
      }, {
        tag: [wj.l.atom, wj.l.bool, wj.l.special(wj.l.variableName)],
        color: pp
      }, {
        tag: [wj.l.processingInstruction, wj.l.string, wj.l.inserted],
        color: jp
      }, {
        tag: wj.l.invalid,
        color: kj
      }]),
      gp = [Cp, (0, KF.hb)(qp)];
    var ip = tF.j.theme({
      "&": {
        backgroundColor: "#fff"
      }
    }, {
      dark: !1
    });
    class lp {
      constructor(FF, jF) {
        this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = jF, this.timeoutMS = jF, this.callbacks.push(FF)
      }
      Mq() {
        if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
          this.isTimeExhausted = !0;
          var FF = this.callbacks.slice();
          this.callbacks.length = 0, FF.forEach((FF => {
            try {
              FF()
            } catch (jF) {
              console.error("TimeoutLatch callback error:", jF)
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
    class sp {
      constructor() {
        this.interval = null, this.latches = new Set
      }
      add(FF) {
        this.latches.add(FF), this.start()
      }
      remove(FF) {
        this.latches.delete(FF), 0 === this.latches.size && this.stop()
      }
      start() {
        null === this.interval && (this.interval = setInterval((() => {
          this.latches.forEach((FF => {
            FF.Mq(), FF.isDone && this.remove(FF)
          }))
        }), 1))
      }
      stop() {
        null !== this.interval && (clearInterval(this.interval), this.interval = null)
      }
    }
    var Zp = null,
      yp = WF.b.define(),
      Jp = [];

    function Rp(FF) {
      var {
        value: jF,
        selection: pF,
        onChange: HF,
        onStatistics: oF,
        onCreateEditor: KF,
        onUpdate: zF,
        extensions: CF = Jp,
        autoFocus: qF,
        theme: gF = "light",
        height: iF = null,
        minHeight: lF = null,
        maxHeight: sF = null,
        width: ZF = null,
        minWidth: yF = null,
        maxWidth: JF = null,
        placeholder: RF = "",
        editable: DF = !0,
        readOnly: hF = !1,
        indentWithTab: bF = !0,
        basicSetup: OF = !0,
        root: YF,
        initialState: XF
      } = FF, [QF, mF] = (0, vF.useState)(), [IF, MF] = (0, vF.useState)(), [TF, LF] = (0, vF.useState)(), xF = (0, vF.useState)((() => ({
        current: null
      })))[0], fF = (0, vF.useState)((() => ({
        current: null
      })))[0], aF = tF.j.theme({
        "&": {
          height: iF,
          minHeight: lF,
          maxHeight: sF,
          width: ZF,
          minWidth: yF,
          maxWidth: JF
        },
        "& .cm-scroller": {
          height: "100% !important"
        }
      }), VF = tF.j.updateListener.of((FF => {
        if (FF.docChanged && "function" === typeof HF && !FF.transactions.some((FF => FF.annotation(yp)))) {
          xF.current ? xF.current.reset() : (xF.current = new lp((() => {
            if (fF.current) {
              var FF = fF.current;
              fF.current = null, FF()
            }
            xF.current = null
          }), 200), ("undefined" === typeof window ? new sp : (Zp || (Zp = new sp), Zp)).add(xF.current));
          var jF = FF.state.doc.toString();
          HF(jF, FF)
        }
        oF && oF((FF => ({
          line: FF.state.doc.lineAt(FF.state.selection.main.from),
          lineCount: FF.state.doc.lines,
          lineBreak: FF.state.lineBreak,
          length: FF.state.doc.length,
          readOnly: FF.state.readOnly,
          tabSize: FF.state.tabSize,
          selection: FF.state.selection,
          selectionAsSingle: FF.state.selection.asSingle().main,
          TZ: FF.state.selection.TZ,
          selectionCode: FF.state.sliceDoc(FF.state.selection.main.from, FF.state.selection.main.to),
          selections: FF.state.selection.TZ.map((jF => FF.state.sliceDoc(jF.from, jF.to))),
          selectedText: FF.state.selection.TZ.some((FF => !FF.empty))
        }))(FF))
      })), EF = function(FF) {
        void 0 === FF && (FF = {});
        var {
          indentWithTab: jF = !0,
          editable: pF = !0,
          readOnly: HF = !1,
          theme: oF = "light",
          placeholder: vF = "",
          basicSetup: KF = !0
        } = FF, zF = [];
        switch (jF && zF.unshift(tF.V.of([Aj])), KF && ("boolean" === typeof KF ? zF.unshift(Sj()) : zF.unshift(Sj(KF))), vF && zF.unshift((0, tF.ab)(vF)), oF) {
          case "light":
            zF.push(ip);
            break;
          case "dark":
            zF.push(gp);
            break;
          case "none":
            break;
          default:
            zF.push(oF)
        }
        return !1 === pF && zF.push(tF.j.editable.of(!1)), HF && zF.push(WF.p.readOnly.of(!0)), [...zF]
      }({
        theme: gF,
        editable: DF,
        readOnly: hF,
        placeholder: RF,
        indentWithTab: bF,
        basicSetup: OF
      }), dF = [VF, aF, ...EF];
      return zF && "function" === typeof zF && dF.push(tF.j.updateListener.of(zF)), dF = dF.concat(CF), (0, vF.useLayoutEffect)((() => {
        if (QF && !TF) {
          var FF = {
              doc: jF,
              selection: pF,
              extensions: dF
            },
            HF = XF ? WF.p.fromJSON(XF.json, FF, XF.fields) : WF.p.create(FF);
          if (LF(HF), !IF) {
            var oF = new tF.j({
              state: HF,
              parent: QF,
              root: YF
            });
            MF(oF), KF && KF(oF, HF)
          }
        }
        return () => {
          IF && (LF(void 0), MF(void 0))
        }
      }), [QF, TF]), (0, vF.useEffect)((() => {
        FF.container && mF(FF.container)
      }), [FF.container]), (0, vF.useEffect)((() => () => {
        IF && (IF.destroy(), MF(void 0)), xF.current && (xF.current.cancel(), xF.current = null)
      }), [IF]), (0, vF.useEffect)((() => {
        qF && IF && IF.focus()
      }), [qF, IF]), (0, vF.useEffect)((() => {
        IF && IF.dispatch({
          effects: WF.D.reconfigure.of(dF)
        })
      }), [gF, CF, iF, lF, sF, ZF, yF, JF, RF, DF, hF, bF, OF, HF, zF]), (0, vF.useEffect)((() => {
        if (void 0 !== jF) {
          var FF = IF ? IF.state.doc.toString() : "";
          if (IF && jF !== FF) {
            var pF = () => {
              IF && jF !== IF.state.doc.toString() && IF.dispatch({
                changes: {
                  from: 0,
                  to: IF.state.doc.toString().length,
                  insert: jF || ""
                },
                annotations: [yp.of(!0)]
              })
            };
            xF.current && !xF.current.isDone ? fF.current = pF : pF()
          }
        }
      }), [jF, IF]), {
        state: TF,
        setState: LF,
        view: IF,
        setView: MF,
        container: QF,
        setContainer: mF
      }
    }
    var Dp = pF(1429),
      hp = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly", "root", "initialState"],
      bp = (0, vF.forwardRef)(((FF, jF) => {
        var {
          className: pF,
          value: WF = "",
          selection: tF,
          extensions: KF = [],
          onChange: zF,
          onStatistics: CF,
          onCreateEditor: qF,
          onUpdate: gF,
          autoFocus: iF,
          theme: lF = "light",
          height: sF,
          minHeight: ZF,
          maxHeight: yF,
          width: JF,
          minWidth: RF,
          maxWidth: DF,
          basicSetup: hF,
          placeholder: bF,
          indentWithTab: OF,
          editable: YF,
          readOnly: XF,
          root: QF,
          initialState: mF
        } = FF, IF = (0, oF.c)(FF, hp), MF = (0, vF.useRef)(null), {
          state: TF,
          view: LF,
          container: xF,
          setContainer: fF
        } = Rp({
          root: QF,
          value: WF,
          autoFocus: iF,
          theme: lF,
          height: sF,
          minHeight: ZF,
          maxHeight: yF,
          width: JF,
          minWidth: RF,
          maxWidth: DF,
          basicSetup: hF,
          placeholder: bF,
          indentWithTab: OF,
          editable: YF,
          readOnly: XF,
          selection: tF,
          onChange: zF,
          onStatistics: CF,
          onCreateEditor: qF,
          onUpdate: gF,
          extensions: KF,
          initialState: mF
        });
        (0, vF.useImperativeHandle)(jF, (() => ({
          editor: MF.current,
          state: TF,
          view: LF
        })), [MF, xF, TF, LF]);
        var aF = (0, vF.useCallback)((FF => {
          MF.current = FF, fF(FF)
        }), [fF]);
        if ("string" !== typeof WF) throw new Error("value must be typeof string but got " + typeof WF);
        var VF = "string" === typeof lF ? "cm-theme-" + lF : "cm-theme";
        return (0, Dp.jsx)("div", (0, HF.e)({
          ref: aF,
          className: VF + (pF ? " " + pF : "")
        }, IF))
      }));
    bp.displayName = "CodeMirror";
    const Op = bp
  },
  54726: (FF, jF, pF) => {
    function HF() {
      var FF = arguments[0];
      "string" == typeof FF && (FF = document.createElement(FF));
      var jF = 1,
        pF = arguments[1];
      if (pF && "object" == typeof pF && null == pF.nodeType && !Array.isArray(pF)) {
        for (var HF in pF)
          if (Object.prototype.hasOwnProperty.call(pF, HF)) {
            var vF = pF[HF];
            "string" == typeof vF ? FF.setAttribute(HF, vF) : null != vF && (FF[HF] = vF)
          } jF++
      }
      for (; jF < arguments.length; jF++) oF(FF, arguments[jF]);
      return FF
    }

    function oF(FF, jF) {
      if ("string" == typeof jF) FF.appendChild(document.createTextNode(jF));
      else if (null == jF);
      else if (null != jF.nodeType) FF.appendChild(jF);
      else {
        if (!Array.isArray(jF)) throw new RangeError("Unsupported child node: " + jF);
        for (var pF = 0; pF < jF.length; pF++) oF(FF, jF[pF])
      }
    }
    pF.d(jF, {
      d: () => HF
    })
  },
  54723: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => WF
    });
    const HF = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
      oF = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
      vF = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
    class WF {
      constructor(FF, jF) {
        this.rules = [];
        let {
          finish: pF
        } = jF || {};

        function HF(FF) {
          return /^@/.test(FF) ? [FF] : FF.split(/,\s*/)
        }

        function oF(FF, jF, vF, WF) {
          let tF = [],
            KF = /^@(\w+)\b/.exec(FF[0]),
            zF = KF && "keyframes" == KF[1];
          if (KF && null == jF) return vF.push(FF[0] + ";");
          for (let pF in jF) {
            let WF = jF[pF];
            if (/&/.test(pF)) oF(pF.split(/,\s*/).map((jF => FF.map((FF => jF.replace(/&/, FF))))).reduce(((FF, jF) => FF.concat(jF))), WF, vF);
            else if (WF && "object" == typeof WF) {
              if (!KF) throw new RangeError("The value of a property (" + pF + ") should be a primitive value.");
              oF(HF(pF), WF, tF, zF)
            } else null != WF && tF.push(pF.replace(/_.*/, "").replace(/[A-Z]/g, (FF => "-" + FF.toLowerCase())) + ": " + WF + ";")
          }(tF.length || zF) && vF.push((!pF || KF || WF ? FF : FF.map(pF)).join(", ") + " {" + tF.join(" ") + "}")
        }
        for (let vF in FF) oF(HF(vF), FF[vF], this.rules)
      }
      getRules() {
        return this.rules.join("\n")
      }
      static newName() {
        let FF = vF[HF] || 1;
        return vF[HF] = FF + 1, "\u037c" + FF.toString(36)
      }
      static mount(FF, jF, pF) {
        let HF = FF[oF],
          vF = pF && pF.nonce;
        HF ? vF && HF.setNonce(vF) : HF = new KF(FF, vF), HF.mount(Array.isArray(jF) ? jF : [jF], FF)
      }
    }
    let tF = new Map;
    class KF {
      constructor(FF, jF) {
        let pF = FF.ownerDocument || FF,
          HF = pF.defaultView;
        if (!FF.head && FF.adoptedStyleSheets && HF.CSSStyleSheet) {
          let jF = tF.get(pF);
          if (jF) return FF[oF] = jF;
          this.sheet = new HF.CSSStyleSheet, tF.set(pF, this)
        } else this.styleTag = pF.createElement("style"), jF && this.styleTag.setAttribute("nonce", jF);
        this.modules = [], FF[oF] = this
      }
      mount(FF, jF) {
        let pF = this.sheet,
          HF = 0,
          oF = 0;
        for (let vF = 0; vF < FF.length; vF++) {
          let jF = FF[vF],
            WF = this.modules.indexOf(jF);
          if (WF < oF && WF > -1 && (this.modules.splice(WF, 1), oF--, WF = -1), -1 == WF) {
            if (this.modules.splice(oF++, 0, jF), pF)
              for (let FF = 0; FF < jF.rules.length; FF++) pF.insertRule(jF.rules[FF], HF++)
          } else {
            for (; oF < WF;) HF += this.modules[oF++].rules.length;
            HF += jF.rules.length, oF++
          }
        }
        if (pF) jF.adoptedStyleSheets.indexOf(this.sheet) < 0 && (jF.adoptedStyleSheets = [this.sheet, ...jF.adoptedStyleSheets]);
        else {
          let FF = "";
          for (let jF = 0; jF < this.modules.length; jF++) FF += this.modules[jF].getRules() + "\n";
          this.styleTag.textContent = FF;
          let pF = jF.head || jF;
          this.styleTag.parentNode != pF && pF.insertBefore(this.styleTag, pF.firstChild)
        }
      }
      setNonce(FF) {
        this.styleTag && this.styleTag.getAttribute("nonce") != FF && this.styleTag.setAttribute("nonce", FF)
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);