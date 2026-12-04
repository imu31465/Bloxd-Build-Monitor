export const id = 646;
export const ids = [646];
export const modules = {
  55938: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => Pc,
      i: () => Mc,
      m: () => Sc,
      p: () => bF,
      r: () => Tc,
      s: () => oF,
      u: () => kc
    });
    var KF = IF(55946),
      sF = IF(55955),
      AF = IF(55967);
    class uF {
      constructor(FF, cF, IF, KF) {
        this.state = FF, this.pos = cF, this.explicit = IF, this.view = KF, this.abortListeners = [], this.abortOnDocChange = !1
      }
      tokenBefore(FF) {
        let cF = (0, AF.wb)(this.state).resolveInner(this.pos, -1);
        for (; cF && FF.indexOf(cF.name) < 0;) cF = cF.parent;
        return cF ? {
          from: cF.from,
          to: this.pos,
          text: this.state.sliceDoc(cF.from, this.pos),
          type: cF.type
        } : null
      }
      matchBefore(FF) {
        let cF = this.state.doc.lineAt(this.pos),
          IF = Math.max(cF.from, this.pos - 250),
          KF = cF.text.slice(IF - cF.from, this.pos - cF.from),
          sF = KF.search(kF(FF, !1));
        return sF < 0 ? null : {
          from: IF + sF,
          to: this.pos,
          text: KF.slice(sF)
        }
      }
      get aborted() {
        return null == this.abortListeners
      }
      addEventListener(FF, cF, IF) {
        "abort" == FF && this.abortListeners && (this.abortListeners.push(cF), IF && IF.onDocChange && (this.abortOnDocChange = !0))
      }
    }

    function iF(FF) {
      let cF = Object.keys(FF).join(""),
        IF = /\w/.test(cF);
      return IF && (cF = cF.replace(/\w/g, "")), `[${IF?"\\w":""}${cF.replace(/[^\w\s]/g,"\\$&")}]`
    }

    function bF(FF) {
      let cF = FF.map((FF => "string" == typeof FF ? {
          label: FF
        } : FF)),
        [IF, KF] = cF.every((FF => /^\w+$/.test(FF.label))) ? [/\w*$/, /\w+$/] : function(FF) {
          let cF = Object.create(null),
            IF = Object.create(null);
          for (let {
              label: sF
            }
            of FF) {
            cF[sF[0]] = !0;
            for (let FF = 1; FF < sF.length; FF++) IF[sF[FF]] = !0
          }
          let KF = iF(cF) + iF(IF) + "*$";
          return [new RegExp("^" + KF), new RegExp(KF)]
        }(cF);
      return FF => {
        let sF = FF.matchBefore(KF);
        return sF || FF.explicit ? {
          from: sF ? sF.from : FF.pos,
          options: cF,
          validFor: IF
        } : null
      }
    }

    function oF(FF, cF) {
      return IF => {
        for (let cF = (0, AF.wb)(IF.state).resolveInner(IF.pos, -1); cF; cF = cF.parent) {
          if (FF.indexOf(cF.name) > -1) return null;
          if (cF.type.isTop) break
        }
        return cF(IF)
      }
    }
    class rF {
      constructor(FF, cF, IF, KF) {
        this.completion = FF, this.source = cF, this.match = IF, this.score = KF
      }
    }

    function GF(FF) {
      return FF.selection.main.from
    }

    function kF(FF, cF) {
      var IF;
      let {
        source: KF
      } = FF, sF = cF && "^" != KF[0], AF = "$" != KF[KF.length - 1];
      return sF || AF ? new RegExp(`${sF?"^":""}(?:${KF})${AF?"$":""}`, null !== (IF = FF.flags) && void 0 !== IF ? IF : FF.ignoreCase ? "i" : "") : FF
    }
    const QF = KF.c.define();

    function YF(FF, cF, IF, sF) {
      let {
        main: AF
      } = FF.selection, uF = IF - AF.from, iF = sF - AF.from;
      return {
        ...FF.changeByRange((bF => {
          if (bF != AF && IF != sF && FF.sliceDoc(bF.from + uF, bF.from + iF) != FF.sliceDoc(IF, sF)) return {
            range: bF
          };
          let oF = FF.toText(cF);
          return {
            changes: {
              from: bF.from + uF,
              to: sF == AF.from ? bF.to : bF.from + iF,
              insert: oF
            },
            range: KF.j.cursor(bF.from + uF + oF.length)
          }
        })),
        scrollIntoView: !0,
        userEvent: "input.complete"
      }
    }
    const zF = new WeakMap;

    function BF(FF) {
      if (!Array.isArray(FF)) return FF;
      let cF = zF.get(FF);
      return cF || zF.set(FF, cF = bF(FF)), cF
    }
    const JF = KF.C.define(),
      SF = KF.C.define();
    class VF {
      constructor(FF) {
        this.pattern = FF, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
        for (let cF = 0; cF < FF.length;) {
          let IF = (0, KF.O)(FF, cF),
            sF = (0, KF.R)(IF);
          this.chars.push(IF);
          let AF = FF.slice(cF, cF + sF),
            uF = AF.toUpperCase();
          this.folded.push((0, KF.O)(uF == AF ? AF.toLowerCase() : uF, 0)), cF += sF
        }
        this.astral = FF.length != this.chars.length
      }
      ret(FF, cF) {
        return this.score = FF, this.matched = cF, this
      }
      match(FF) {
        if (0 == this.pattern.length) return this.ret(-100, []);
        if (FF.length < this.pattern.length) return null;
        let {
          chars: cF,
          folded: IF,
          any: sF,
          precise: AF,
          byWord: uF
        } = this;
        if (1 == cF.length) {
          let sF = (0, KF.O)(FF, 0),
            AF = (0, KF.R)(sF),
            uF = AF == FF.length ? 0 : -100;
          if (sF == cF[0]);
          else {
            if (sF != IF[0]) return null;
            uF += -200
          }
          return this.ret(uF, [0, AF])
        }
        let iF = FF.indexOf(this.pattern);
        if (0 == iF) return this.ret(FF.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
        let bF = cF.length,
          oF = 0;
        if (iF < 0) {
          for (let AF = 0, uF = Math.min(FF.length, 200); AF < uF && oF < bF;) {
            let uF = (0, KF.O)(FF, AF);
            uF != cF[oF] && uF != IF[oF] || (sF[oF++] = AF), AF += (0, KF.R)(uF)
          }
          if (oF < bF) return null
        }
        let rF = 0,
          GF = 0,
          kF = !1,
          QF = 0,
          YF = -1,
          zF = -1,
          BF = /[a-z]/.test(FF),
          JF = !0;
        for (let SF = 0, VF = Math.min(FF.length, 200), tF = 0; SF < VF && GF < bF;) {
          let sF = (0, KF.O)(FF, SF);
          iF < 0 && (rF < bF && sF == cF[rF] && (AF[rF++] = SF), QF < bF && (sF == cF[QF] || sF == IF[QF] ? (0 == QF && (YF = SF), zF = SF + 1, QF++) : QF = 0));
          let oF, VF = sF < 255 ? sF >= 48 && sF <= 57 || sF >= 97 && sF <= 122 ? 2 : sF >= 65 && sF <= 90 ? 1 : 0 : (oF = (0, KF.ab)(sF)) != oF.toLowerCase() ? 1 : oF != oF.toUpperCase() ? 2 : 0;
          (!SF || 1 == VF && BF || 0 == tF && 0 != VF) && (cF[GF] == sF || IF[GF] == sF && (kF = !0) ? uF[GF++] = SF : uF.length && (JF = !1)), tF = VF, SF += (0, KF.R)(sF)
        }
        return GF == bF && 0 == uF[0] && JF ? this.result((kF ? -200 : 0) - 100, uF, FF) : QF == bF && 0 == YF ? this.ret(-200 - FF.length + (zF == FF.length ? 0 : -100), [0, zF]) : iF > -1 ? this.ret(-700 - FF.length, [iF, iF + this.pattern.length]) : QF == bF ? this.ret(-900 - FF.length, [YF, zF]) : GF == bF ? this.result((kF ? -200 : 0) - 100 - 700 + (JF ? 0 : -1100), uF, FF) : 2 == cF.length ? null : this.result((sF[0] ? -700 : 0) - 200 - 1100, sF, FF)
      }
      result(FF, cF, IF) {
        let sF = [],
          AF = 0;
        for (let uF of cF) {
          let FF = uF + (this.astral ? (0, KF.R)((0, KF.O)(IF, uF)) : 1);
          AF && sF[AF - 1] == uF ? sF[AF - 1] = FF : (sF[AF++] = uF, sF[AF++] = FF)
        }
        return this.ret(FF - IF.length, sF)
      }
    }
    class tF {
      constructor(FF) {
        this.pattern = FF, this.matched = [], this.score = 0, this.folded = FF.toLowerCase()
      }
      match(FF) {
        if (FF.length < this.pattern.length) return null;
        let cF = FF.slice(0, this.pattern.length),
          IF = cF == this.pattern ? 0 : cF.toLowerCase() == this.folded ? -200 : null;
        return null == IF ? null : (this.matched = [0, cF.length], this.score = IF + (FF.length == this.pattern.length ? 0 : -100), this)
      }
    }
    const RF = KF.n.define({
      combine: FF => (0, KF.S)(FF, {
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
        positionInfo: fF,
        filterStrict: !1,
        compareCompletions: (FF, cF) => (FF.sortText || FF.label).localeCompare(cF.sortText || cF.label),
        interactionDelay: 75,
        updateSyncTime: 100
      }, {
        defaultKeymap: (FF, cF) => FF && cF,
        closeOnBlur: (FF, cF) => FF && cF,
        icons: (FF, cF) => FF && cF,
        tooltipClass: (FF, cF) => IF => pF(FF(IF), cF(IF)),
        optionClass: (FF, cF) => IF => pF(FF(IF), cF(IF)),
        addToOptions: (FF, cF) => FF.concat(cF),
        filterStrict: (FF, cF) => FF || cF
      })
    });

    function pF(FF, cF) {
      return FF ? cF ? FF + " " + cF : FF : cF
    }

    function fF(FF, cF, IF, KF, AF, uF) {
      let iF, bF, oF = FF.textDirection == sF.g.RTL,
        rF = oF,
        GF = !1,
        kF = "top",
        QF = cF.left - AF.left,
        YF = AF.right - cF.right,
        zF = KF.right - KF.left,
        BF = KF.bottom - KF.top;
      if (rF && QF < Math.min(zF, YF) ? rF = !1 : !rF && YF < Math.min(zF, QF) && (rF = !0), zF <= (rF ? QF : YF)) iF = Math.max(AF.top, Math.min(IF.top, AF.bottom - BF)) - cF.top, bF = Math.min(400, rF ? QF : YF);
      else {
        GF = !0, bF = Math.min(400, (oF ? cF.right : AF.right - cF.left) - 30);
        let FF = AF.bottom - cF.bottom;
        FF >= BF || FF > cF.top ? iF = IF.bottom - cF.top : (kF = "bottom", iF = cF.bottom - IF.top)
      }
      return {
        style: `${kF}: ${iF/((cF.bottom-cF.top)/uF.offsetHeight)}px; max-width: ${bF/((cF.right-cF.left)/uF.offsetWidth)}px`,
        class: "cm-completionInfo-" + (GF ? oF ? "left-narrow" : "right-narrow" : rF ? "left" : "right")
      }
    }
    const MF = KF.C.define();

    function eF(FF, cF, IF) {
      if (FF <= IF) return {
        from: 0,
        to: FF
      };
      if (cF < 0 && (cF = 0), cF <= FF >> 1) {
        let FF = Math.floor(cF / IF);
        return {
          from: FF * IF,
          to: (FF + 1) * IF
        }
      }
      let KF = Math.floor((FF - cF) / IF);
      return {
        from: FF - (KF + 1) * IF,
        to: FF - KF * IF
      }
    }
    class DF {
      constructor(FF, cF, IF) {
        this.view = FF, this.stateField = cF, this.applyCompletion = IF, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
          read: () => this.measureInfo(),
          write: FF => this.placeInfo(FF),
          key: this
        }, this.space = null, this.currentClass = "";
        let KF = FF.state.field(cF),
          {
            options: sF,
            selected: AF
          } = KF.open,
          uF = FF.state.facet(RF);
        this.optionContent = function(FF) {
          let cF = FF.addToOptions.slice();
          return FF.icons && cF.push({
            render(FF) {
              let cF = document.createElement("div");
              return cF.classList.add("cm-completionIcon"), FF.type && cF.classList.add(...FF.type.split(/\s+/g).map((FF => "cm-completionIcon-" + FF))), cF.setAttribute("aria-hidden", "true"), cF
            },
            position: 20
          }), cF.push({
            render(FF, cF, IF, KF) {
              let sF = document.createElement("span");
              sF.className = "cm-completionLabel";
              let AF = FF.displayLabel || FF.label,
                uF = 0;
              for (let iF = 0; iF < KF.length;) {
                let FF = KF[iF++],
                  cF = KF[iF++];
                FF > uF && sF.appendChild(document.createTextNode(AF.slice(uF, FF)));
                let IF = sF.appendChild(document.createElement("span"));
                IF.appendChild(document.createTextNode(AF.slice(FF, cF))), IF.className = "cm-completionMatchedText", uF = cF
              }
              return uF < AF.length && sF.appendChild(document.createTextNode(AF.slice(uF))), sF
            },
            position: 50
          }, {
            render(FF) {
              if (!FF.detail) return null;
              let cF = document.createElement("span");
              return cF.className = "cm-completionDetail", cF.textContent = FF.detail, cF
            },
            position: 80
          }), cF.sort(((FF, cF) => FF.position - cF.position)).map((FF => FF.render))
        }(uF), this.optionClass = uF.optionClass, this.tooltipClass = uF.tooltipClass, this.range = eF(sF.length, AF, uF.maxRenderedOptions), this.dom = document.createElement("div"), this.dom.className = "cm-tooltip-autocomplete", this.updateTooltipClass(FF.state), this.dom.addEventListener("mousedown", (IF => {
          let {
            options: KF
          } = FF.state.field(cF).open;
          for (let cF, sF = IF.target; sF && sF != this.dom; sF = sF.parentNode)
            if ("LI" == sF.nodeName && (cF = /-(\d+)$/.exec(sF.id)) && +cF[1] < KF.length) return this.applyCompletion(FF, KF[+cF[1]]), void IF.preventDefault();
          if (IF.target == this.list) {
            let cF = this.list.classList.contains("cm-completionListIncompleteTop") && IF.clientY < this.list.firstChild.getBoundingClientRect().top ? this.range.from - 1 : this.list.classList.contains("cm-completionListIncompleteBottom") && IF.clientY > this.list.lastChild.getBoundingClientRect().bottom ? this.range.to : null;
            null != cF && (FF.dispatch({
              effects: MF.of(cF)
            }), IF.preventDefault())
          }
        })), this.dom.addEventListener("focusout", (cF => {
          let IF = FF.state.field(this.stateField, !1);
          IF && IF.tooltip && FF.state.facet(RF).closeOnBlur && cF.relatedTarget != FF.contentDOM && FF.dispatch({
            effects: SF.of(null)
          })
        })), this.showOptions(sF, KF.id)
      }
      mount() {
        this.updateSel()
      }
      showOptions(FF, cF) {
        this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(FF, cF, this.range)), this.list.addEventListener("scroll", (() => {
          this.info && this.view.requestMeasure(this.placeInfoReq)
        }))
      }
      update(FF) {
        var cF;
        let IF = FF.state.field(this.stateField),
          KF = FF.startState.field(this.stateField);
        if (this.updateTooltipClass(FF.state), IF != KF) {
          let {
            options: sF,
            selected: AF,
            disabled: uF
          } = IF.open;
          KF.open && KF.open.options == sF || (this.range = eF(sF.length, AF, FF.state.facet(RF).maxRenderedOptions), this.showOptions(sF, IF.id)), this.updateSel(), uF != (null === (cF = KF.open) || void 0 === cF ? void 0 : cF.disabled) && this.dom.classList.toggle("cm-tooltip-autocomplete-disabled", !!uF)
        }
      }
      updateTooltipClass(FF) {
        let cF = this.tooltipClass(FF);
        if (cF != this.currentClass) {
          for (let FF of this.currentClass.split(" ")) FF && this.dom.classList.remove(FF);
          for (let FF of cF.split(" ")) FF && this.dom.classList.add(FF);
          this.currentClass = cF
        }
      }
      positioned(FF) {
        this.space = FF, this.info && this.view.requestMeasure(this.placeInfoReq)
      }
      updateSel() {
        let FF = this.view.state.field(this.stateField),
          cF = FF.open;
        (cF.selected > -1 && cF.selected < this.range.from || cF.selected >= this.range.to) && (this.range = eF(cF.options.length, cF.selected, this.view.state.facet(RF).maxRenderedOptions), this.showOptions(cF.options, FF.id));
        let IF = this.updateSelectedOption(cF.selected);
        if (IF) {
          this.destroyInfo();
          let {
            completion: KF
          } = cF.options[cF.selected], {
            info: AF
          } = KF;
          if (!AF) return;
          let uF = "string" === typeof AF ? document.createTextNode(AF) : AF(KF);
          if (!uF) return;
          "then" in uF ? uF.then((cF => {
            cF && this.view.state.field(this.stateField, !1) == FF && this.addInfoPane(cF, KF)
          })).catch((FF => (0, sF.R)(this.view.state, FF, "completion info"))) : (this.addInfoPane(uF, KF), IF.setAttribute("aria-describedby", this.info.id))
        }
      }
      addInfoPane(FF, cF) {
        this.destroyInfo();
        let IF = this.info = document.createElement("div");
        if (IF.className = "cm-tooltip cm-completionInfo", IF.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != FF.nodeType) IF.appendChild(FF), this.infoDestroy = null;
        else {
          let {
            dom: cF,
            destroy: KF
          } = FF;
          IF.appendChild(cF), this.infoDestroy = KF || null
        }
        this.dom.appendChild(IF), this.view.requestMeasure(this.placeInfoReq)
      }
      updateSelectedOption(FF) {
        let cF = null;
        for (let IF = this.list.firstChild, KF = this.range.from; IF; IF = IF.nextSibling, KF++) "LI" == IF.nodeName && IF.id ? KF == FF ? IF.hasAttribute("aria-selected") || (IF.setAttribute("aria-selected", "true"), cF = IF) : IF.hasAttribute("aria-selected") && (IF.removeAttribute("aria-selected"), IF.removeAttribute("aria-describedby")) : KF--;
        return cF && function(FF, cF) {
          let IF = FF.getBoundingClientRect(),
            KF = cF.getBoundingClientRect(),
            sF = IF.height / FF.offsetHeight;
          KF.top < IF.top ? FF.scrollTop -= (IF.top - KF.top) / sF : KF.bottom > IF.bottom && (FF.scrollTop += (KF.bottom - IF.bottom) / sF)
        }(this.list, cF), cF
      }
      measureInfo() {
        let FF = this.dom.querySelector("[aria-selected]");
        if (!FF || !this.info) return null;
        let cF = this.dom.getBoundingClientRect(),
          IF = this.info.getBoundingClientRect(),
          KF = FF.getBoundingClientRect(),
          sF = this.space;
        if (!sF) {
          let FF = this.dom.ownerDocument.documentElement;
          sF = {
            left: 0,
            top: 0,
            right: FF.clientWidth,
            bottom: FF.clientHeight
          }
        }
        return KF.top > Math.min(sF.bottom, cF.bottom) - 10 || KF.bottom < Math.max(sF.top, cF.top) + 10 ? null : this.view.state.facet(RF).positionInfo(this.view, cF, KF, IF, sF, this.dom)
      }
      placeInfo(FF) {
        this.info && (FF ? (FF.style && (this.info.style.cssText = FF.style), this.info.className = "cm-tooltip cm-completionInfo " + (FF.class || "")) : this.info.style.cssText = "top: -1e6px")
      }
      createListBox(FF, cF, IF) {
        const KF = document.createElement("ul");
        KF.id = cF, KF.setAttribute("role", "listbox"), KF.setAttribute("aria-expanded", "true"), KF.setAttribute("aria-label", this.view.state.phrase("Completions")), KF.addEventListener("mousedown", (FF => {
          FF.target == KF && FF.preventDefault()
        }));
        let sF = null;
        for (let AF = IF.from; AF < IF.to; AF++) {
          let {
            completion: uF,
            match: iF
          } = FF[AF], {
            section: bF
          } = uF;
          if (bF) {
            let FF = "string" == typeof bF ? bF : bF.name;
            if (FF != sF && (AF > IF.from || 0 == IF.from))
              if (sF = FF, "string" != typeof bF && bF.header) KF.appendChild(bF.header(bF));
              else {
                KF.appendChild(document.createElement("completion-section")).textContent = FF
              }
          }
          const oF = KF.appendChild(document.createElement("li"));
          oF.id = cF + "-" + AF, oF.setAttribute("role", "option");
          let rF = this.optionClass(uF);
          rF && (oF.className = rF);
          for (let FF of this.optionContent) {
            let cF = FF(uF, this.view.state, this.view, iF);
            cF && oF.appendChild(cF)
          }
        }
        return IF.from && KF.classList.add("cm-completionListIncompleteTop"), IF.to < FF.length && KF.classList.add("cm-completionListIncompleteBottom"), KF
      }
      destroyInfo() {
        this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
      }
      destroy() {
        this.destroyInfo()
      }
    }

    function LF(FF, cF) {
      return IF => new DF(IF, FF, cF)
    }

    function CF(FF) {
      return 100 * (FF.boost || 0) + (FF.apply ? 10 : 0) + (FF.info ? 5 : 0) + (FF.type ? 1 : 0)
    }
    class xF {
      constructor(FF, cF, IF, KF, sF, AF) {
        this.options = FF, this.attrs = cF, this.tooltip = IF, this.timestamp = KF, this.selected = sF, this.disabled = AF
      }
      setSelected(FF, cF) {
        return FF == this.selected || FF >= this.options.length ? this : new xF(this.options, TF(cF, FF), this.tooltip, this.timestamp, FF, this.disabled)
      }
      static build(FF, cF, IF, KF, sF, AF) {
        if (KF && !AF && FF.some((FF => FF.isPending))) return KF.setDisabled();
        let uF = function(FF, cF) {
          let IF = [],
            KF = null,
            sF = null,
            AF = FF => {
              IF.push(FF);
              let {
                section: cF
              } = FF.completion;
              if (cF) {
                KF || (KF = []);
                let FF = "string" == typeof cF ? cF : cF.name;
                KF.some((cF => cF.name == FF)) || KF.push("string" == typeof cF ? {
                  name: FF
                } : cF)
              }
            },
            uF = cF.facet(RF);
          for (let GF of FF)
            if (GF.hasResult()) {
              let FF = GF.result.getMatch;
              if (!1 === GF.result.filter)
                for (let cF of GF.result.options) AF(new rF(cF, GF.source, FF ? FF(cF) : [], 1e9 - IF.length));
              else {
                let IF, KF = cF.sliceDoc(GF.from, GF.to),
                  iF = uF.filterStrict ? new tF(KF) : new VF(KF);
                for (let cF of GF.result.options)
                  if (IF = iF.match(cF.label)) {
                    let KF = cF.displayLabel ? FF ? FF(cF, IF.matched) : [] : IF.matched,
                      uF = IF.score + (cF.boost || 0);
                    if (AF(new rF(cF, GF.source, KF, uF)), "object" == typeof cF.section && "dynamic" === cF.section.rank) {
                      let {
                        name: FF
                      } = cF.section;
                      sF || (sF = Object.create(null)), sF[FF] = Math.max(uF, sF[FF] || -1e9)
                    }
                  }
              }
            } if (KF) {
            let FF = Object.create(null),
              cF = 0,
              AF = (FF, cF) => ("dynamic" === FF.rank && "dynamic" === cF.rank ? sF[cF.name] - sF[FF.name] : 0) || ("number" == typeof FF.rank ? FF.rank : 1e9) - ("number" == typeof cF.rank ? cF.rank : 1e9) || (FF.name < cF.name ? -1 : 1);
            for (let IF of KF.sort(AF)) cF -= 1e5, FF[IF.name] = cF;
            for (let KF of IF) {
              let {
                section: cF
              } = KF.completion;
              cF && (KF.score += FF["string" == typeof cF ? cF : cF.name])
            }
          }
          let iF = [],
            bF = null,
            oF = uF.compareCompletions;
          for (let rF of IF.sort(((FF, cF) => cF.score - FF.score || oF(FF.completion, cF.completion)))) {
            let FF = rF.completion;
            !bF || bF.label != FF.label || bF.detail != FF.detail || null != bF.type && null != FF.type && bF.type != FF.type || bF.apply != FF.apply || bF.boost != FF.boost ? iF.push(rF) : CF(rF.completion) > CF(bF) && (iF[iF.length - 1] = rF), bF = rF.completion
          }
          return iF
        }(FF, cF);
        if (!uF.length) return KF && FF.some((FF => FF.isPending)) ? KF.setDisabled() : null;
        let iF = cF.facet(RF).selectOnOpen ? 0 : -1;
        if (KF && KF.selected != iF && -1 != KF.selected) {
          let FF = KF.options[KF.selected].completion;
          for (let cF = 0; cF < uF.length; cF++)
            if (uF[cF].completion == FF) {
              iF = cF;
              break
            }
        }
        return new xF(uF, TF(IF, iF), {
          pos: FF.reduce(((FF, cF) => cF.hasResult() ? Math.min(FF, cF.from) : FF), 1e8),
          create: hF,
          above: sF.aboveCursor
        }, KF ? KF.timestamp : Date.now(), iF, !1)
      }
      map(FF) {
        return new xF(this.options, this.attrs, {
          ...this.tooltip,
          pos: FF.mapPos(this.tooltip.pos)
        }, this.timestamp, this.selected, this.disabled)
      }
      setDisabled() {
        return new xF(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
      }
    }
    class aF {
      constructor(FF, cF, IF) {
        this.active = FF, this.id = cF, this.open = IF
      }
      static start() {
        return new aF(dF, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
      }
      update(FF) {
        let {
          state: cF
        } = FF, IF = cF.facet(RF), KF = (IF.override || cF.languageDataAt("autocomplete", GF(cF)).map(BF)).map((cF => (this.active.find((FF => FF.source == cF)) || new yF(cF, this.active.some((FF => 0 != FF.state)) ? 1 : 0)).update(FF, IF)));
        KF.length == this.active.length && KF.every(((FF, cF) => FF == this.active[cF])) && (KF = this.active);
        let sF = this.open,
          AF = FF.effects.some((FF => FF.is(HF)));
        sF && FF.docChanged && (sF = sF.map(FF.changes)), FF.selection || KF.some((cF => cF.hasResult() && FF.changes.touchesRange(cF.from, cF.to))) || ! function(FF, cF) {
          if (FF == cF) return !0;
          for (let IF = 0, KF = 0;;) {
            for (; IF < FF.length && !FF[IF].hasResult();) IF++;
            for (; KF < cF.length && !cF[KF].hasResult();) KF++;
            let sF = IF == FF.length,
              AF = KF == cF.length;
            if (sF || AF) return sF == AF;
            if (FF[IF++].result != cF[KF++].result) return !1
          }
        }(KF, this.active) || AF ? sF = xF.build(KF, cF, this.id, sF, IF, AF) : sF && sF.disabled && !KF.some((FF => FF.isPending)) && (sF = null), !sF && KF.every((FF => !FF.isPending)) && KF.some((FF => FF.hasResult())) && (KF = KF.map((FF => FF.hasResult() ? new yF(FF.source, 0) : FF)));
        for (let uF of FF.effects) uF.is(MF) && (sF = sF && sF.setSelected(uF.value, this.id));
        return KF == this.active && sF == this.open ? this : new aF(KF, this.id, sF)
      }
      get tooltip() {
        return this.open ? this.open.tooltip : null
      }
      get attrs() {
        return this.open ? this.open.attrs : this.active.length ? qF : PF
      }
    }
    const qF = {
        "aria-autocomplete": "list"
      },
      PF = {};

    function TF(FF, cF) {
      let IF = {
        "aria-autocomplete": "list",
        "aria-haspopup": "listbox",
        "aria-controls": FF
      };
      return cF > -1 && (IF["aria-activedescendant"] = FF + "-" + cF), IF
    }
    const dF = [];

    function XF(FF, cF) {
      if (FF.isUserEvent("input.complete")) {
        let IF = FF.annotation(QF);
        if (IF && cF.activateOnCompletion(IF)) return 12
      }
      let IF = FF.isUserEvent("input.type");
      return IF && cF.activateOnTyping ? 5 : IF ? 1 : FF.isUserEvent("delete.backward") ? 2 : FF.selection ? 8 : FF.docChanged ? 16 : 0
    }
    class yF {
      constructor(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.source = FF, this.state = cF, this.explicit = IF
      }
      hasResult() {
        return !1
      }
      get isPending() {
        return 1 == this.state
      }
      update(FF, cF) {
        let IF = XF(FF, cF),
          KF = this;
        (8 & IF || 16 & IF && this.touches(FF)) && (KF = new yF(KF.source, 0)), 4 & IF && 0 == KF.state && (KF = new yF(this.source, 1)), KF = KF.updateFor(FF, IF);
        for (let sF of FF.effects)
          if (sF.is(JF)) KF = new yF(KF.source, 1, sF.value);
          else if (sF.is(SF)) KF = new yF(KF.source, 0);
        else if (sF.is(HF))
          for (let FF of sF.value) FF.source == KF.source && (KF = FF);
        return KF
      }
      updateFor(FF, cF) {
        return this.map(FF.changes)
      }
      map(FF) {
        return this
      }
      touches(FF) {
        return FF.changes.touchesRange(GF(FF.state))
      }
    }
    class lF extends yF {
      constructor(FF, cF, IF, KF, sF, AF) {
        super(FF, 3, cF), this.limit = IF, this.result = KF, this.from = sF, this.to = AF
      }
      hasResult() {
        return !0
      }
      updateFor(FF, cF) {
        var IF;
        if (!(3 & cF)) return this.map(FF.changes);
        let KF = this.result;
        KF.map && !FF.changes.empty && (KF = KF.map(KF, FF.changes));
        let sF = FF.changes.mapPos(this.from),
          AF = FF.changes.mapPos(this.to, 1),
          iF = GF(FF.state);
        if (iF > AF || !KF || 2 & cF && (GF(FF.startState) == this.from || iF < this.limit)) return new yF(this.source, 4 & cF ? 1 : 0);
        let bF = FF.changes.mapPos(this.limit);
        return function(FF, cF, IF, KF) {
          if (!FF) return !1;
          let sF = cF.sliceDoc(IF, KF);
          return "function" == typeof FF ? FF(sF, IF, KF, cF) : kF(FF, !0).test(sF)
        }(KF.validFor, FF.state, sF, AF) ? new lF(this.source, this.explicit, bF, KF, sF, AF) : KF.update && (KF = KF.update(KF, sF, AF, new uF(FF.state, iF, !1))) ? new lF(this.source, this.explicit, bF, KF, KF.from, null !== (IF = KF.to) && void 0 !== IF ? IF : GF(FF.state)) : new yF(this.source, 1, this.explicit)
      }
      map(FF) {
        if (FF.empty) return this;
        return (this.result.map ? this.result.map(this.result, FF) : this.result) ? new lF(this.source, this.explicit, FF.mapPos(this.limit), this.result, FF.mapPos(this.from), FF.mapPos(this.to, 1)) : new yF(this.source, 0)
      }
      touches(FF) {
        return FF.changes.touchesRange(this.from, this.to)
      }
    }
    const HF = KF.C.define({
        map: (FF, cF) => FF.map((FF => FF.map(cF)))
      }),
      OF = KF.D.define({
        create: () => aF.start(),
        update: (FF, cF) => FF.update(cF),
        provide: FF => [sF.gb.from(FF, (FF => FF.tooltip)), sF.j.contentAttributes.from(FF, (FF => FF.attrs))]
      });

    function UF(FF, cF) {
      const IF = cF.completion.apply || cF.completion.label;
      let KF = FF.state.field(OF).active.find((FF => FF.source == cF.source));
      return KF instanceof lF && ("string" == typeof IF ? FF.dispatch({
        ...YF(FF.state, IF, KF.from, KF.to),
        annotations: QF.of(cF.completion)
      }) : IF(FF, cF.completion, KF.from, KF.to), !0)
    }
    const hF = LF(OF, UF);

    function mF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
      return IF => {
        let KF = IF.state.field(OF, !1);
        if (!KF || !KF.open || KF.open.disabled || Date.now() - KF.open.timestamp < IF.state.facet(RF).interactionDelay) return !1;
        let AF, uF = 1;
        "page" == cF && (AF = (0, sF.B)(IF, KF.open.tooltip)) && (uF = Math.max(2, Math.floor(AF.dom.offsetHeight / AF.dom.querySelector("li").offsetHeight) - 1));
        let {
          length: iF
        } = KF.open.options, bF = KF.open.selected > -1 ? KF.open.selected + uF * (FF ? 1 : -1) : FF ? 0 : iF - 1;
        return bF < 0 ? bF = "page" == cF ? 0 : iF - 1 : bF >= iF && (bF = "page" == cF ? iF - 1 : 0), IF.dispatch({
          effects: MF.of(bF)
        }), !0
      }
    }
    const nF = FF => !!FF.state.field(OF, !1) && (FF.dispatch({
      effects: JF.of(!0)
    }), !0);
    class ZF {
      constructor(FF, cF) {
        this.active = FF, this.context = cF, this.time = Date.now(), this.updates = [], this.done = void 0
      }
    }
    const jF = sF.r.fromClass(class {
        constructor(FF) {
          this.view = FF, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = !1, this.composing = 0;
          for (let cF of FF.state.field(OF).active) cF.isPending && this.startQuery(cF)
        }
        update(FF) {
          let cF = FF.state.field(OF),
            IF = FF.state.facet(RF);
          if (!FF.selectionSet && !FF.docChanged && FF.startState.field(OF) == cF) return;
          let KF = FF.transactions.some((FF => {
            let cF = XF(FF, IF);
            return 8 & cF || (FF.selection || FF.docChanged) && !(3 & cF)
          }));
          for (let iF = 0; iF < this.running.length; iF++) {
            let cF = this.running[iF];
            if (KF || cF.context.abortOnDocChange && FF.docChanged || cF.updates.length + FF.transactions.length > 50 && Date.now() - cF.time > 1e3) {
              for (let FF of cF.context.abortListeners) try {
                FF()
              } catch (uF) {
                (0, sF.R)(this.view.state, uF)
              }
              cF.context.abortListeners = null, this.running.splice(iF--, 1)
            } else cF.updates.push(...FF.transactions)
          }
          this.debounceUpdate > -1 && clearTimeout(this.debounceUpdate), FF.transactions.some((FF => FF.effects.some((FF => FF.is(JF))))) && (this.pendingStart = !0);
          let AF = this.pendingStart ? 50 : IF.activateOnTypingDelay;
          if (this.debounceUpdate = cF.active.some((FF => FF.isPending && !this.running.some((cF => cF.active.source == FF.source)))) ? setTimeout((() => this.startUpdate()), AF) : -1, 0 != this.composing)
            for (let sF of FF.transactions) sF.isUserEvent("input.type") ? this.composing = 2 : 2 == this.composing && sF.selection && (this.composing = 3)
        }
        startUpdate() {
          this.debounceUpdate = -1, this.pendingStart = !1;
          let {
            state: FF
          } = this.view, cF = FF.field(OF);
          for (let IF of cF.active) IF.isPending && !this.running.some((FF => FF.active.source == IF.source)) && this.startQuery(IF);
          this.running.length && cF.open && cF.open.disabled && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(RF).updateSyncTime))
        }
        startQuery(FF) {
          let {
            state: cF
          } = this.view, IF = GF(cF), KF = new uF(cF, IF, FF.explicit, this.view), AF = new ZF(FF, KF);
          this.running.push(AF), Promise.resolve(FF.source(KF)).then((FF => {
            AF.context.aborted || (AF.done = FF || null, this.scheduleAccept())
          }), (FF => {
            this.view.dispatch({
              effects: SF.of(null)
            }), (0, sF.R)(this.view.state, FF)
          }))
        }
        scheduleAccept() {
          this.running.every((FF => void 0 !== FF.done)) ? this.accept() : this.debounceAccept < 0 && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(RF).updateSyncTime))
        }
        accept() {
          var FF;
          this.debounceAccept > -1 && clearTimeout(this.debounceAccept), this.debounceAccept = -1;
          let cF = [],
            IF = this.view.state.facet(RF),
            KF = this.view.state.field(OF);
          for (let sF = 0; sF < this.running.length; sF++) {
            let AF = this.running[sF];
            if (void 0 === AF.done) continue;
            if (this.running.splice(sF--, 1), AF.done) {
              let KF = GF(AF.updates.length ? AF.updates[0].startState : this.view.state),
                sF = Math.min(KF, AF.done.from + (AF.active.explicit ? 0 : 1)),
                uF = new lF(AF.active.source, AF.active.explicit, sF, AF.done, AF.done.from, null !== (FF = AF.done.to) && void 0 !== FF ? FF : KF);
              for (let FF of AF.updates) uF = uF.update(FF, IF);
              if (uF.hasResult()) {
                cF.push(uF);
                continue
              }
            }
            let uF = KF.active.find((FF => FF.source == AF.active.source));
            if (uF && uF.isPending)
              if (null == AF.done) {
                let FF = new yF(AF.active.source, 0);
                for (let cF of AF.updates) FF = FF.update(cF, IF);
                FF.isPending || cF.push(FF)
              } else this.startQuery(uF)
          }(cF.length || KF.open && KF.open.disabled) && this.view.dispatch({
            effects: HF.of(cF)
          })
        }
      }, {
        eventHandlers: {
          blur(FF) {
            let cF = this.view.state.field(OF, !1);
            if (cF && cF.tooltip && this.view.state.facet(RF).closeOnBlur) {
              let IF = cF.open && (0, sF.B)(this.view, cF.open.tooltip);
              IF && IF.dom.contains(FF.relatedTarget) || setTimeout((() => this.view.dispatch({
                effects: SF.of(null)
              })), 10)
            }
          },
          compositionstart() {
            this.composing = 1
          },
          compositionend() {
            3 == this.composing && setTimeout((() => this.view.dispatch({
              effects: JF.of(!1)
            })), 20), this.composing = 0
          }
        }
      }),
      NF = "object" == typeof navigator && /Win/.test(navigator.platform),
      wF = KF.q.highest(sF.j.domEventHandlers({
        keydown(FF, cF) {
          let IF = cF.state.field(OF, !1);
          if (!IF || !IF.open || IF.open.disabled || IF.open.selected < 0 || FF.key.length > 1 || FF.ctrlKey && (!NF || !FF.altKey) || FF.metaKey) return !1;
          let KF = IF.open.options[IF.open.selected],
            sF = IF.active.find((FF => FF.source == KF.source)),
            AF = KF.completion.commitCharacters || sF.result.commitCharacters;
          return AF && AF.indexOf(FF.key) > -1 && UF(cF, KF), !1
        }
      })),
      EF = sF.j.baseTheme({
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
    class gF {
      constructor(FF, cF, IF, KF) {
        this.field = FF, this.line = cF, this.from = IF, this.to = KF
      }
    }
    class WF {
      constructor(FF, cF, IF) {
        this.field = FF, this.from = cF, this.to = IF
      }
      map(FF) {
        let cF = FF.mapPos(this.from, -1, KF.p.TrackDel),
          IF = FF.mapPos(this.to, 1, KF.p.TrackDel);
        return null == cF || null == IF ? null : new WF(this.field, cF, IF)
      }
    }
    class vF {
      constructor(FF, cF) {
        this.lines = FF, this.fieldPositions = cF
      }
      instantiate(FF, cF) {
        let IF = [],
          KF = [cF],
          sF = FF.doc.lineAt(cF),
          uF = /^\s*/.exec(sF.text)[0];
        for (let bF of this.lines) {
          if (IF.length) {
            let IF = uF,
              sF = /^\t*/.exec(bF)[0].length;
            for (let cF = 0; cF < sF; cF++) IF += FF.facet(AF.ib);
            KF.push(cF + IF.length - sF), bF = IF + bF.slice(sF)
          }
          IF.push(bF), cF += bF.length + 1
        }
        let iF = this.fieldPositions.map((FF => new WF(FF.field, KF[FF.line] + FF.from, KF[FF.line] + FF.to)));
        return {
          text: IF,
          xB: iF
        }
      }
      static parse(FF) {
        let cF, IF = [],
          KF = [],
          sF = [];
        for (let AF of FF.split(/\r\n?|\n/)) {
          for (; cF = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(AF);) {
            let FF = cF[1] ? +cF[1] : null,
              uF = cF[2] || cF[3] || "",
              iF = -1,
              bF = uF.replace(/\\[{}]/g, (FF => FF[1]));
            for (let cF = 0; cF < IF.length; cF++)(null != FF ? IF[cF].seq == FF : bF && IF[cF].name == bF) && (iF = cF);
            if (iF < 0) {
              let cF = 0;
              for (; cF < IF.length && (null == FF || null != IF[cF].seq && IF[cF].seq < FF);) cF++;
              IF.splice(cF, 0, {
                seq: FF,
                name: bF
              }), iF = cF;
              for (let FF of sF) FF.field >= iF && FF.field++
            }
            for (let IF of sF)
              if (IF.line == KF.length && IF.from > cF.index) {
                let FF = cF[2] ? 3 + (cF[1] || "").length : 2;
                IF.from -= FF, IF.to -= FF
              } sF.push(new gF(iF, KF.length, cF.index, cF.index + bF.length)), AF = AF.slice(0, cF.index) + uF + AF.slice(cF.index + cF[0].length)
          }
          AF = AF.replace(/\\([{}])/g, ((FF, cF, IF) => {
            for (let AF of sF) AF.line == KF.length && AF.from > IF && (AF.from--, AF.to--);
            return cF
          })), KF.push(AF)
        }
        return new vF(KF, sF)
      }
    }
    let Fc = sF.c.widget({
        widget: new class extends sF.t {
          toDOM() {
            let FF = document.createElement("span");
            return FF.className = "cm-snippetFieldPosition", FF
          }
          ignoreEvent() {
            return !1
          }
        }
      }),
      cc = sF.c.mark({
        class: "cm-snippetField"
      });
    class Ic {
      constructor(FF, cF) {
        this.xB = FF, this.active = cF, this.deco = sF.c.set(FF.map((FF => (FF.from == FF.to ? Fc : cc).range(FF.from, FF.to))), !0)
      }
      map(FF) {
        let cF = [];
        for (let IF of this.xB) {
          let KF = IF.map(FF);
          if (!KF) return null;
          cF.push(KF)
        }
        return new Ic(cF, this.active)
      }
      selectionInsideField(FF) {
        return FF.xB.every((FF => this.xB.some((cF => cF.field == this.active && cF.from <= FF.from && cF.to >= FF.to))))
      }
    }
    const Kc = KF.C.define({
        map: (FF, cF) => FF && FF.map(cF)
      }),
      sc = KF.C.define(),
      Ac = KF.D.define({
        create: () => null,
        update(FF, cF) {
          for (let IF of cF.effects) {
            if (IF.is(Kc)) return IF.value;
            if (IF.is(sc) && FF) return new Ic(FF.xB, IF.value)
          }
          return FF && cF.docChanged && (FF = FF.map(cF.changes)), FF && cF.selection && !FF.selectionInsideField(cF.selection) && (FF = null), FF
        },
        provide: FF => sF.j.dK.from(FF, (FF => FF ? FF.deco : sF.c.none))
      });

    function uc(FF, cF) {
      return KF.j.create(FF.filter((FF => FF.field == cF)).map((FF => KF.j.range(FF.from, FF.to))))
    }

    function ic(FF) {
      let cF = vF.parse(FF);
      return (FF, IF, sF, AF) => {
        let {
          text: uF,
          xB: iF
        } = cF.instantiate(FF.state, sF), {
          main: bF
        } = FF.state.selection, oF = {
          changes: {
            from: sF,
            to: AF == bF.from ? bF.to : AF,
            insert: KF.H.of(uF)
          },
          scrollIntoView: !0,
          annotations: IF ? [QF.of(IF), KF.L.userEvent.of("input.complete")] : void 0
        };
        if (iF.length && (oF.selection = uc(iF, 0)), iF.some((FF => FF.field > 0))) {
          let cF = new Ic(iF, 0),
            IF = oF.effects = [Kc.of(cF)];
          void 0 === FF.state.field(Ac, !1) && IF.push(KF.C.appendConfig.of([Ac, Gc, Qc, EF]))
        }
        FF.dispatch(FF.state.update(oF))
      }
    }

    function bc(FF) {
      return cF => {
        let {
          state: IF,
          dispatch: KF
        } = cF, sF = IF.field(Ac, !1);
        if (!sF || FF < 0 && 0 == sF.active) return !1;
        let AF = sF.active + FF,
          uF = FF > 0 && !sF.xB.some((cF => cF.field == AF + FF));
        return KF(IF.update({
          selection: uc(sF.xB, AF),
          effects: Kc.of(uF ? null : new Ic(sF.xB, AF)),
          scrollIntoView: !0
        })), !0
      }
    }
    const oc = [{
        key: "Tab",
        run: bc(1),
        shift: bc(-1)
      }, {
        key: "Escape",
        run: FF => {
          let {
            state: cF,
            dispatch: IF
          } = FF;
          return !!cF.field(Ac, !1) && (IF(cF.update({
            effects: Kc.of(null)
          })), !0)
        }
      }],
      rc = KF.n.define({
        combine: FF => FF.length ? FF[0] : oc
      }),
      Gc = KF.q.highest(sF.P.compute([rc], (FF => FF.facet(rc))));

    function kc(FF, cF) {
      return {
        ...cF,
        apply: ic(FF)
      }
    }
    const Qc = sF.j.domEventHandlers({
      mousedown(FF, cF) {
        let IF, KF = cF.state.field(Ac, !1);
        if (!KF || null == (IF = cF.posAtCoords({
            x: FF.clientX,
            y: FF.clientY
          }))) return !1;
        let sF = KF.xB.find((FF => FF.from <= IF && FF.to >= IF));
        return !(!sF || sF.field == KF.active) && (cF.dispatch({
          selection: uc(KF.xB, sF.field),
          effects: Kc.of(KF.xB.some((FF => FF.field > sF.field)) ? new Ic(KF.xB, sF.field) : null),
          scrollIntoView: !0
        }), !0)
      }
    });
    const Yc = {
        brackets: ["(", "[", "{", "'", '"'],
        before: ")]}:;>",
        stringPrefixes: []
      },
      zc = KF.C.define({
        map(FF, cF) {
          let IF = cF.mapPos(FF, -1, KF.p.TrackAfter);
          return null == IF ? void 0 : IF
        }
      }),
      Bc = new class extends KF.y {};
    Bc.startSide = 1, Bc.endSide = -1;
    const Jc = KF.D.define({
      create: () => KF.w.empty,
      update(FF, cF) {
        if (FF = FF.map(cF.changes), cF.selection) {
          let IF = cF.state.doc.lineAt(cF.selection.main.head);
          FF = FF.update({
            filter: FF => FF >= IF.from && FF <= IF.to
          })
        }
        for (let IF of cF.effects) IF.is(zc) && (FF = FF.update({
          add: [Bc.range(IF.value, IF.value + 1)]
        }));
        return FF
      }
    });

    function Sc() {
      return [fc, Jc]
    }
    const Vc = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";

    function tc(FF) {
      for (let cF = 0; cF < 16; cF += 2)
        if (Vc.charCodeAt(cF) == FF) return Vc.charAt(cF + 1);
      return (0, KF.ab)(FF < 128 ? FF : FF + 1)
    }

    function Rc(FF, cF) {
      return FF.languageDataAt("closeBrackets", cF)[0] || Yc
    }
    const pc = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      fc = sF.j.inputHandler.of(((FF, cF, IF, sF) => {
        if ((pc ? FF.composing : FF.compositionStarted) || FF.state.readOnly) return !1;
        let AF = FF.state.selection.main;
        if (sF.length > 2 || 2 == sF.length && 1 == (0, KF.R)((0, KF.O)(sF, 0)) || cF != AF.from || IF != AF.to) return !1;
        let uF = function(FF, cF) {
          let IF = Rc(FF, FF.selection.main.head),
            sF = IF.brackets || Yc.brackets;
          for (let AF of sF) {
            let uF = tc((0, KF.O)(AF, 0));
            if (cF == AF) return uF == AF ? xc(FF, AF, sF.indexOf(AF + AF + AF) > -1, IF) : Lc(FF, AF, uF, IF.before || Yc.before);
            if (cF == uF && ec(FF, FF.selection.main.from)) return Cc(FF, AF, uF)
          }
          return null
        }(FF.state, sF);
        return !!uF && (FF.dispatch(uF), !0)
      })),
      Mc = [{
        key: "Backspace",
        run: FF => {
          let {
            state: cF,
            dispatch: IF
          } = FF;
          if (cF.readOnly) return !1;
          let sF = Rc(cF, cF.selection.main.head).brackets || Yc.brackets,
            AF = null,
            uF = cF.changeByRange((FF => {
              if (FF.empty) {
                let IF = function(FF, cF) {
                  let IF = FF.sliceString(cF - 2, cF);
                  return (0, KF.R)((0, KF.O)(IF, 0)) == IF.length ? IF : IF.slice(1)
                }(cF.doc, FF.head);
                for (let AF of sF)
                  if (AF == IF && Dc(cF.doc, FF.head) == tc((0, KF.O)(AF, 0))) return {
                    changes: {
                      from: FF.head - AF.length,
                      to: FF.head + AF.length
                    },
                    range: KF.j.cursor(FF.head - AF.length)
                  }
              }
              return {
                range: AF = FF
              }
            }));
          return AF || IF(cF.update(uF, {
            scrollIntoView: !0,
            userEvent: "delete.backward"
          })), !AF
        }
      }];

    function ec(FF, cF) {
      let IF = !1;
      return FF.field(Jc).between(0, FF.doc.length, (FF => {
        FF == cF && (IF = !0)
      })), IF
    }

    function Dc(FF, cF) {
      let IF = FF.sliceString(cF, cF + 2);
      return IF.slice(0, (0, KF.R)((0, KF.O)(IF, 0)))
    }

    function Lc(FF, cF, IF, sF) {
      let AF = null,
        uF = FF.changeByRange((uF => {
          if (!uF.empty) return {
            changes: [{
              insert: cF,
              from: uF.from
            }, {
              insert: IF,
              from: uF.to
            }],
            effects: zc.of(uF.to + cF.length),
            range: KF.j.range(uF.anchor + cF.length, uF.head + cF.length)
          };
          let iF = Dc(FF.doc, uF.head);
          return !iF || /\s/.test(iF) || sF.indexOf(iF) > -1 ? {
            changes: {
              insert: cF + IF,
              from: uF.head
            },
            effects: zc.of(uF.head + cF.length),
            range: KF.j.cursor(uF.head + cF.length)
          } : {
            range: AF = uF
          }
        }));
      return AF ? null : FF.update(uF, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function Cc(FF, cF, IF) {
      let sF = null,
        AF = FF.changeByRange((cF => cF.empty && Dc(FF.doc, cF.head) == IF ? {
          changes: {
            from: cF.head,
            to: cF.head + IF.length,
            insert: IF
          },
          range: KF.j.cursor(cF.head + IF.length)
        } : sF = {
          range: cF
        }));
      return sF ? null : FF.update(AF, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function xc(FF, cF, IF, sF) {
      let uF = sF.stringPrefixes || Yc.stringPrefixes,
        iF = null,
        bF = FF.changeByRange((sF => {
          if (!sF.empty) return {
            changes: [{
              insert: cF,
              from: sF.from
            }, {
              insert: cF,
              from: sF.to
            }],
            effects: zc.of(sF.to + cF.length),
            range: KF.j.range(sF.anchor + cF.length, sF.head + cF.length)
          };
          let bF, oF = sF.head,
            rF = Dc(FF.doc, oF);
          if (rF == cF) {
            if (ac(FF, oF)) return {
              changes: {
                insert: cF + cF,
                from: oF
              },
              effects: zc.of(oF + cF.length),
              range: KF.j.cursor(oF + cF.length)
            };
            if (ec(FF, oF)) {
              let sF = IF && FF.sliceDoc(oF, oF + 3 * cF.length) == cF + cF + cF ? cF + cF + cF : cF;
              return {
                changes: {
                  from: oF,
                  to: oF + sF.length,
                  insert: sF
                },
                range: KF.j.cursor(oF + sF.length)
              }
            }
          } else {
            if (IF && FF.sliceDoc(oF - 2 * cF.length, oF) == cF + cF && (bF = qc(FF, oF - 2 * cF.length, uF)) > -1 && ac(FF, bF)) return {
              changes: {
                insert: cF + cF + cF + cF,
                from: oF
              },
              effects: zc.of(oF + cF.length),
              range: KF.j.cursor(oF + cF.length)
            };
            if (FF.charCategorizer(oF)(rF) != KF.h.Word && qc(FF, oF, uF) > -1 && ! function(FF, cF, IF, KF) {
                let sF = (0, AF.wb)(FF).resolveInner(cF, -1),
                  uF = KF.reduce(((FF, cF) => Math.max(FF, cF.length)), 0);
                for (let AF = 0; AF < 5; AF++) {
                  let AF = FF.sliceDoc(sF.from, Math.min(sF.to, sF.from + IF.length + uF)),
                    iF = AF.indexOf(IF);
                  if (!iF || iF > -1 && KF.indexOf(AF.slice(0, iF)) > -1) {
                    let cF = sF.firstChild;
                    for (; cF && cF.from == sF.from && cF.to - cF.from > IF.length + iF;) {
                      if (FF.sliceDoc(cF.to - IF.length, cF.to) == IF) return !1;
                      cF = cF.firstChild
                    }
                    return !0
                  }
                  let bF = sF.to == cF && sF.parent;
                  if (!bF) break;
                  sF = bF
                }
                return !1
              }(FF, oF, cF, uF)) return {
              changes: {
                insert: cF + cF,
                from: oF
              },
              effects: zc.of(oF + cF.length),
              range: KF.j.cursor(oF + cF.length)
            }
          }
          return {
            range: iF = sF
          }
        }));
      return iF ? null : FF.update(bF, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function ac(FF, cF) {
      let IF = (0, AF.wb)(FF).resolveInner(cF + 1);
      return IF.parent && IF.from == cF
    }

    function qc(FF, cF, IF) {
      let sF = FF.charCategorizer(cF);
      if (sF(FF.sliceDoc(cF - 1, cF)) != KF.h.Word) return cF;
      for (let AF of IF) {
        let IF = cF - AF.length;
        if (FF.sliceDoc(IF, cF) == AF && sF(FF.sliceDoc(IF - 1, IF)) != KF.h.Word) return IF
      }
      return -1
    }

    function Pc() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [wF, OF, RF.of(FF), jF, dc, EF]
    }
    const Tc = [{
        key: "Ctrl-Space",
        run: nF
      }, {
        mac: "Alt-`",
        run: nF
      }, {
        mac: "Alt-i",
        run: nF
      }, {
        key: "Escape",
        run: FF => {
          let cF = FF.state.field(OF, !1);
          return !(!cF || !cF.active.some((FF => 0 != FF.state))) && (FF.dispatch({
            effects: SF.of(null)
          }), !0)
        }
      }, {
        key: "ArrowDown",
        run: mF(!0)
      }, {
        key: "ArrowUp",
        run: mF(!1)
      }, {
        key: "PageDown",
        run: mF(!0, "page")
      }, {
        key: "PageUp",
        run: mF(!1, "page")
      }, {
        key: "Enter",
        run: FF => {
          let cF = FF.state.field(OF, !1);
          return !(FF.state.readOnly || !cF || !cF.open || cF.open.selected < 0 || cF.open.disabled || Date.now() - cF.open.timestamp < FF.state.facet(RF).interactionDelay) && UF(FF, cF.open.options[cF.open.selected])
        }
      }],
      dc = KF.q.highest(sF.P.computeN([RF], (FF => FF.facet(RF).defaultKeymap ? [Tc] : [])))
  },
  56104: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => oF,
      e: () => kF,
      f: () => rF,
      h: () => GF
    });
    var KF = IF(55946);
    class sF {
      constructor(FF, cF, IF, KF) {
        this.origin = FF, this.changes = cF, this.effects = IF, this.clientID = KF
      }
    }
    class AF {
      constructor(FF, cF) {
        this.version = FF, this.unconfirmed = cF
      }
    }
    const uF = KF.n.define({
        combine(FF) {
          let cF = (0, KF.S)(FF, {
            startVersion: 0,
            clientID: null,
            sharedEffects: () => []
          }, {
            generatedID: FF => FF
          });
          return null == cF.clientID && (cF.clientID = FF.length && FF[0].generatedID || ""), cF
        }
      }),
      iF = KF.c.define(),
      bF = KF.D.define({
        create: FF => new AF(FF.facet(uF).startVersion, []),
        update(FF, cF) {
          let IF = cF.annotation(iF);
          if (IF) return IF;
          let {
            sharedEffects: KF,
            clientID: bF
          } = cF.startState.facet(uF), oF = KF(cF);
          return oF.length || !cF.changes.empty ? new AF(FF.version, FF.unconfirmed.concat(new sF(cF, cF.changes, oF, bF))) : FF
        }
      });

    function oF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [bF, uF.of(Object.assign({
        generatedID: Math.floor(1e9 * Math.random()).toString(36)
      }, FF))]
    }

    function rF(FF, cF) {
      let {
        version: IF,
        unconfirmed: oF
      } = FF.field(bF), {
        clientID: rF
      } = FF.facet(uF);
      IF += cF.length;
      let GF = [],
        kF = null,
        QF = 0;
      for (let sF of cF) {
        let FF = QF < oF.length ? oF[QF] : null;
        FF && FF.clientID == sF.clientID ? (kF && (kF = kF.map(FF.changes, !0)), GF = KF.C.mapEffects(GF, sF.changes), QF++) : (GF = KF.C.mapEffects(GF, sF.changes), sF.effects && (GF = GF.concat(sF.effects)), kF = kF ? kF.compose(sF.changes) : sF.changes)
      }
      if (QF && (oF = oF.slice(QF)), oF.length && (kF && (oF = oF.map((FF => {
          let cF = FF.changes.map(kF);
          return kF = kF.map(FF.changes, !0), new sF(FF.origin, cF, KF.C.mapEffects(FF.effects, kF), rF)
        }))), GF.length)) {
        let FF = oF.reduce(((FF, cF) => FF.compose(cF.changes)), KF.ChangeSet.empty(oF[0].changes.length));
        GF = KF.C.mapEffects(GF, FF)
      }
      return kF ? FF.update({
        changes: kF,
        effects: GF,
        annotations: [KF.L.addToHistory.of(!1), KF.L.remote.of(!0), iF.of(new AF(IF, oF))],
        filter: !1
      }) : FF.update({
        annotations: [iF.of(new AF(IF, oF))]
      })
    }

    function GF(FF) {
      return FF.field(bF).unconfirmed
    }

    function kF(FF) {
      return FF.field(bF).version
    }
  },
  55982: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => zc
    });
    var KF = IF(55970);
    class sF {
      constructor(FF, cF, IF, KF, sF, AF, uF, iF, bF) {
        let oF = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          rF = arguments.length > 10 ? arguments[10] : void 0;
        this.p = FF, this.stack = cF, this.state = IF, this.reducePos = KF, this.pos = sF, this.score = AF, this.buffer = uF, this.bufferBase = iF, this.curContext = bF, this.lookAhead = oF, this.parent = rF
      }
      toString() {
        return `[${this.stack.filter(((FF,cF)=>cF%3==0)).concat(this.state)}]@${this.pos}${this.score?"!"+this.score:""}`
      }
      static start(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          KF = FF.parser.context;
        return new sF(FF, [], cF, IF, IF, 0, [], 0, KF ? new AF(KF, KF.start) : null, 0, null)
      }
      get context() {
        return this.curContext ? this.curContext.context : null
      }
      pushState(FF, cF) {
        this.stack.push(this.state, cF, this.bufferBase + this.buffer.length), this.state = FF
      }
      reduce(FF) {
        var cF;
        let IF = FF >> 19,
          KF = 65535 & FF,
          {
            parser: sF
          } = this.p,
          AF = this.reducePos < this.pos - 25 && this.setLookAhead(this.pos),
          uF = sF.dynamicPrecedence(KF);
        if (uF && (this.score += uF), 0 == IF) return this.pushState(sF.getGoto(this.state, KF, !0), this.reducePos), KF < sF.minRepeatTerm && this.storeNode(KF, this.reducePos, this.reducePos, AF ? 8 : 4, !0), void this.reduceContext(KF, this.reducePos);
        let iF = this.stack.length - 3 * (IF - 1) - (262144 & FF ? 6 : 0),
          bF = iF ? this.stack[iF - 2] : this.p.xB[0].from,
          oF = this.reducePos - bF;
        oF >= 2e3 && !(null === (cF = this.p.parser.nodeSet.types[KF]) || void 0 === cF ? void 0 : cF.isAnonymous) && (bF == this.p.lastBigReductionStart ? (this.p.bigReductionCount++, this.p.lastBigReductionSize = oF) : this.p.lastBigReductionSize < oF && (this.p.bigReductionCount = 1, this.p.lastBigReductionStart = bF, this.p.lastBigReductionSize = oF));
        let rF = iF ? this.stack[iF - 1] : 0,
          GF = this.bufferBase + this.buffer.length - rF;
        if (KF < sF.minRepeatTerm || 131072 & FF) {
          let FF = sF.stateFlag(this.state, 1) ? this.pos : this.reducePos;
          this.storeNode(KF, bF, FF, GF + 4, !0)
        }
        if (262144 & FF) this.state = this.stack[iF];
        else {
          let FF = this.stack[iF - 3];
          this.state = sF.getGoto(FF, KF, !0)
        }
        for (; this.stack.length > iF;) this.stack.pop();
        this.reduceContext(KF, bF)
      }
      storeNode(FF, cF, IF) {
        let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
          sF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (0 == FF && (!this.stack.length || this.stack[this.stack.length - 1] < this.buffer.length + this.bufferBase)) {
          let FF = this,
            KF = this.buffer.length;
          if (0 == KF && FF.parent && (KF = FF.bufferBase - FF.parent.bufferBase, FF = FF.parent), KF > 0 && 0 == FF.buffer[KF - 4] && FF.buffer[KF - 1] > -1) {
            if (cF == IF) return;
            if (FF.buffer[KF - 2] >= cF) return void(FF.buffer[KF - 2] = IF)
          }
        }
        if (sF && this.pos != IF) {
          let sF = this.buffer.length;
          if (sF > 0 && (0 != this.buffer[sF - 4] || this.buffer[sF - 1] < 0)) {
            let FF = !1;
            for (let cF = sF; cF > 0 && this.buffer[cF - 2] > IF; cF -= 4)
              if (this.buffer[cF - 1] >= 0) {
                FF = !0;
                break
              } if (FF)
              for (; sF > 0 && this.buffer[sF - 2] > IF;) this.buffer[sF] = this.buffer[sF - 4], this.buffer[sF + 1] = this.buffer[sF - 3], this.buffer[sF + 2] = this.buffer[sF - 2], this.buffer[sF + 3] = this.buffer[sF - 1], sF -= 4, KF > 4 && (KF -= 4)
          }
          this.buffer[sF] = FF, this.buffer[sF + 1] = cF, this.buffer[sF + 2] = IF, this.buffer[sF + 3] = KF
        } else this.buffer.push(FF, cF, IF, KF)
      }
      shift(FF, cF, IF, KF) {
        if (131072 & FF) this.pushState(65535 & FF, this.pos);
        else if (0 == (262144 & FF)) {
          let sF = FF,
            {
              parser: AF
            } = this.p;
          this.pos = KF;
          let uF = AF.stateFlag(sF, 1);
          !uF && (KF > IF || cF <= AF.maxNode) && (this.reducePos = KF), this.pushState(sF, uF ? IF : Math.min(IF, this.reducePos)), this.shiftContext(cF, IF), cF <= AF.maxNode && this.buffer.push(cF, IF, KF, 4)
        } else this.pos = KF, this.shiftContext(cF, IF), cF <= this.p.parser.maxNode && this.buffer.push(cF, IF, KF, 4)
      }
      apply(FF, cF, IF, KF) {
        65536 & FF ? this.reduce(FF) : this.shift(FF, cF, IF, KF)
      }
      useNode(FF, cF) {
        let IF = this.p.reused.length - 1;
        (IF < 0 || this.p.reused[IF] != FF) && (this.p.reused.push(FF), IF++);
        let KF = this.pos;
        this.reducePos = this.pos = KF + FF.length, this.pushState(cF, KF), this.buffer.push(IF, KF, this.reducePos, -1), this.curContext && this.updateContext(this.curContext.tracker.reuse(this.curContext.context, FF, this, this.p.stream.reset(this.pos - FF.length)))
      }
      split() {
        let FF = this,
          cF = FF.buffer.length;
        for (; cF > 0 && FF.buffer[cF - 2] > FF.reducePos;) cF -= 4;
        let IF = FF.buffer.slice(cF),
          KF = FF.bufferBase + cF;
        for (; FF && KF == FF.bufferBase;) FF = FF.parent;
        return new sF(this.p, this.stack.slice(), this.state, this.reducePos, this.pos, this.score, IF, KF, this.curContext, this.lookAhead, FF)
      }
      recoverByDelete(FF, cF) {
        let IF = FF <= this.p.parser.maxNode;
        IF && this.storeNode(FF, this.pos, cF, 4), this.storeNode(0, this.pos, cF, IF ? 8 : 4), this.pos = this.reducePos = cF, this.score -= 190
      }
      canShift(FF) {
        for (let cF = new uF(this);;) {
          let IF = this.p.parser.stateSlot(cF.state, 4) || this.p.parser.hasAction(cF.state, FF);
          if (0 == IF) return !1;
          if (0 == (65536 & IF)) return !0;
          cF.reduce(IF)
        }
      }
      recoverByInsert(FF) {
        if (this.stack.length >= 300) return [];
        let cF = this.p.parser.nextStates(this.state);
        if (cF.length > 8 || this.stack.length >= 120) {
          let IF = [];
          for (let KF, sF = 0; sF < cF.length; sF += 2)(KF = cF[sF + 1]) != this.state && this.p.parser.hasAction(KF, FF) && IF.push(cF[sF], KF);
          if (this.stack.length < 120)
            for (let FF = 0; IF.length < 8 && FF < cF.length; FF += 2) {
              let KF = cF[FF + 1];
              IF.some(((FF, cF) => 1 & cF && FF == KF)) || IF.push(cF[FF], KF)
            }
          cF = IF
        }
        let IF = [];
        for (let KF = 0; KF < cF.length && IF.length < 4; KF += 2) {
          let FF = cF[KF + 1];
          if (FF == this.state) continue;
          let sF = this.split();
          sF.pushState(FF, this.pos), sF.storeNode(0, sF.pos, sF.pos, 4, !0), sF.shiftContext(cF[KF], this.pos), sF.reducePos = this.pos, sF.score -= 200, IF.push(sF)
        }
        return IF
      }
      forceReduce() {
        let {
          parser: FF
        } = this.p, cF = FF.stateSlot(this.state, 5);
        if (0 == (65536 & cF)) return !1;
        if (!FF.validAction(this.state, cF)) {
          let IF = cF >> 19,
            KF = 65535 & cF,
            sF = this.stack.length - 3 * IF;
          if (sF < 0 || FF.getGoto(this.stack[sF], KF, !1) < 0) {
            let FF = this.findForcedReduction();
            if (null == FF) return !1;
            cF = FF
          }
          this.storeNode(0, this.pos, this.pos, 4, !0), this.score -= 100
        }
        return this.reducePos = this.pos, this.reduce(cF), !0
      }
      findForcedReduction() {
        let {
          parser: FF
        } = this.p, cF = [], IF = (KF, sF) => {
          if (!cF.includes(KF)) return cF.push(KF), FF.allActions(KF, (cF => {
            if (393216 & cF);
            else if (65536 & cF) {
              let IF = (cF >> 19) - sF;
              if (IF > 1) {
                let KF = 65535 & cF,
                  sF = this.stack.length - 3 * IF;
                if (sF >= 0 && FF.getGoto(this.stack[sF], KF, !1) >= 0) return IF << 19 | 65536 | KF
              }
            } else {
              let FF = IF(cF, sF + 1);
              if (null != FF) return FF
            }
          }))
        };
        return IF(this.state, 0)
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
        for (let cF = 0; cF < this.stack.length; cF += 3)
          if (this.stack[cF] != FF.stack[cF]) return !1;
        return !0
      }
      get parser() {
        return this.p.parser
      }
      dialectEnabled(FF) {
        return this.p.parser.dialect.flags[FF]
      }
      shiftContext(FF, cF) {
        this.curContext && this.updateContext(this.curContext.tracker.shift(this.curContext.context, FF, this, this.p.stream.reset(cF)))
      }
      reduceContext(FF, cF) {
        this.curContext && this.updateContext(this.curContext.tracker.reduce(this.curContext.context, FF, this, this.p.stream.reset(cF)))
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
          let cF = new AF(this.curContext.tracker, FF);
          cF.hash != this.curContext.hash && this.emitContext(), this.curContext = cF
        }
      }
      setLookAhead(FF) {
        return !(FF <= this.lookAhead) && (this.emitLookAhead(), this.lookAhead = FF, !0)
      }
      close() {
        this.curContext && this.curContext.tracker.strict && this.emitContext(), this.lookAhead > 0 && this.emitLookAhead()
      }
    }
    class AF {
      constructor(FF, cF) {
        this.tracker = FF, this.context = cF, this.hash = FF.strict ? FF.hash(cF) : 0
      }
    }
    class uF {
      constructor(FF) {
        this.start = FF, this.state = FF.state, this.stack = FF.stack, this.base = this.stack.length
      }
      reduce(FF) {
        let cF = 65535 & FF,
          IF = FF >> 19;
        0 == IF ? (this.stack == this.start.stack && (this.stack = this.stack.slice()), this.stack.push(this.state, 0, 0), this.base += 3) : this.base -= 3 * (IF - 1);
        let KF = this.start.p.parser.getGoto(this.stack[this.base - 3], cF, !0);
        this.state = KF
      }
    }
    class iF {
      constructor(FF, cF, IF) {
        this.stack = FF, this.pos = cF, this.index = IF, this.buffer = FF.buffer, 0 == this.index && this.maybeNext()
      }
      static create(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF.bufferBase + FF.buffer.length;
        return new iF(FF, cF, cF - FF.bufferBase)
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
        return new iF(this.stack, this.pos, this.index)
      }
    }

    function bF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uint16Array;
      if ("string" != typeof FF) return FF;
      let IF = null;
      for (let KF = 0, sF = 0; KF < FF.length;) {
        let AF = 0;
        for (;;) {
          let cF = FF.charCodeAt(KF++),
            IF = !1;
          if (126 == cF) {
            AF = 65535;
            break
          }
          cF >= 92 && cF--, cF >= 34 && cF--;
          let sF = cF - 32;
          if (sF >= 46 && (sF -= 46, IF = !0), AF += sF, IF) break;
          AF *= 46
        }
        IF ? IF[sF++] = AF : IF = new cF(AF)
      }
      return IF
    }
    class oF {
      constructor() {
        this.start = -1, this.value = -1, this.end = -1, this.extended = -1, this.lookAhead = 0, this.mask = 0, this.context = 0
      }
    }
    const rF = new oF;
    class GF {
      constructor(FF, cF) {
        this.input = FF, this.xB = cF, this.chunk = "", this.chunkOff = 0, this.chunk2 = "", this.chunk2Pos = 0, this.next = -1, this.token = rF, this.rangeIndex = 0, this.pos = this.chunkPos = cF[0].from, this.range = cF[0], this.end = cF[cF.length - 1].to, this.readNext()
      }
      resolveOffset(FF, cF) {
        let IF = this.range,
          KF = this.rangeIndex,
          sF = this.pos + FF;
        for (; sF < IF.from;) {
          if (!KF) return null;
          let FF = this.xB[--KF];
          sF -= IF.from - FF.to, IF = FF
        }
        for (; cF < 0 ? sF > IF.to : sF >= IF.to;) {
          if (KF == this.xB.length - 1) return null;
          let FF = this.xB[++KF];
          sF += FF.from - IF.to, IF = FF
        }
        return sF
      }
      clipPos(FF) {
        if (FF >= this.range.from && FF < this.range.to) return FF;
        for (let cF of this.xB)
          if (cF.to > FF) return Math.max(FF, cF.from);
        return this.end
      }
      peek(FF) {
        let cF, IF, KF = this.chunkOff + FF;
        if (KF >= 0 && KF < this.chunk.length) cF = this.pos + FF, IF = this.chunk.charCodeAt(KF);
        else {
          let KF = this.resolveOffset(FF, 1);
          if (null == KF) return -1;
          if (cF = KF, cF >= this.chunk2Pos && cF < this.chunk2Pos + this.chunk2.length) IF = this.chunk2.charCodeAt(cF - this.chunk2Pos);
          else {
            let FF = this.rangeIndex,
              KF = this.range;
            for (; KF.to <= cF;) KF = this.xB[++FF];
            this.chunk2 = this.input.chunk(this.chunk2Pos = cF), cF + this.chunk2.length > KF.to && (this.chunk2 = this.chunk2.slice(0, KF.to - cF)), IF = this.chunk2.charCodeAt(0)
          }
        }
        return cF >= this.token.lookAhead && (this.token.lookAhead = cF + 1), IF
      }
      acceptToken(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          IF = cF ? this.resolveOffset(cF, -1) : this.pos;
        if (null == IF || IF < this.token.start) throw new RangeError("Token end out of bounds");
        this.token.value = FF, this.token.end = IF
      }
      acceptTokenTo(FF, cF) {
        this.token.value = FF, this.token.end = cF
      }
      getChunk() {
        if (this.pos >= this.chunk2Pos && this.pos < this.chunk2Pos + this.chunk2.length) {
          let {
            chunk: FF,
            chunkPos: cF
          } = this;
          this.chunk = this.chunk2, this.chunkPos = this.chunk2Pos, this.chunk2 = FF, this.chunk2Pos = cF, this.chunkOff = this.pos - this.chunkPos
        } else {
          this.chunk2 = this.chunk, this.chunk2Pos = this.chunkPos;
          let FF = this.input.chunk(this.pos),
            cF = this.pos + FF.length;
          this.chunk = cF > this.range.to ? FF.slice(0, this.range.to - this.pos) : FF, this.chunkPos = this.pos, this.chunkOff = 0
        }
      }
      readNext() {
        return this.chunkOff >= this.chunk.length && (this.getChunk(), this.chunkOff == this.chunk.length) ? this.next = -1 : this.next = this.chunk.charCodeAt(this.chunkOff)
      }
      advance() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        for (this.chunkOff += FF; this.pos + FF >= this.range.to;) {
          if (this.rangeIndex == this.xB.length - 1) return this.setDone();
          FF -= this.range.to - this.pos, this.range = this.xB[++this.rangeIndex], this.pos = this.range.from
        }
        return this.pos += FF, this.pos >= this.token.lookAhead && (this.token.lookAhead = this.pos + 1), this.readNext()
      }
      setDone() {
        return this.pos = this.chunkPos = this.end, this.range = this.xB[this.rangeIndex = this.xB.length - 1], this.chunk = "", this.next = -1
      }
      reset(FF, cF) {
        if (cF ? (this.token = cF, cF.start = FF, cF.lookAhead = FF + 1, cF.value = cF.extended = -1) : this.token = rF, this.pos != FF) {
          if (this.pos = FF, FF == this.end) return this.setDone(), this;
          for (; FF < this.range.from;) this.range = this.xB[--this.rangeIndex];
          for (; FF >= this.range.to;) this.range = this.xB[++this.rangeIndex];
          FF >= this.chunkPos && FF < this.chunkPos + this.chunk.length ? this.chunkOff = FF - this.chunkPos : (this.chunk = "", this.chunkOff = 0), this.readNext()
        }
        return this
      }
      read(FF, cF) {
        if (FF >= this.chunkPos && cF <= this.chunkPos + this.chunk.length) return this.chunk.slice(FF - this.chunkPos, cF - this.chunkPos);
        if (FF >= this.chunk2Pos && cF <= this.chunk2Pos + this.chunk2.length) return this.chunk2.slice(FF - this.chunk2Pos, cF - this.chunk2Pos);
        if (FF >= this.range.from && cF <= this.range.to) return this.input.read(FF, cF);
        let IF = "";
        for (let KF of this.xB) {
          if (KF.from >= cF) break;
          KF.to > FF && (IF += this.input.read(Math.max(KF.from, FF), Math.min(KF.to, cF)))
        }
        return IF
      }
    }
    class kF {
      constructor(FF, cF) {
        this.data = FF, this.id = cF
      }
      token(FF, cF) {
        let {
          parser: IF
        } = cF.p;
        zF(this.data, FF, cF, this.id, IF.data, IF.tokenPrecTable)
      }
    }
    kF.prototype.contextual = kF.prototype.fallback = kF.prototype.extend = !1;
    class QF {
      constructor(FF, cF, IF) {
        this.precTable = cF, this.elseToken = IF, this.data = "string" == typeof FF ? bF(FF) : FF
      }
      token(FF, cF) {
        let IF = FF.pos,
          KF = 0;
        for (;;) {
          let IF = FF.next < 0,
            sF = FF.resolveOffset(1, 1);
          if (zF(this.data, FF, cF, 0, this.data, this.precTable), FF.token.value > -1) break;
          if (null == this.elseToken) return;
          if (IF || KF++, null == sF) break;
          FF.reset(sF, FF.token)
        }
        KF && (FF.reset(IF, FF.token), FF.acceptToken(this.elseToken, KF))
      }
    }
    QF.prototype.contextual = kF.prototype.fallback = kF.prototype.extend = !1;
    class YF {
      constructor(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.token = FF, this.contextual = !!cF.contextual, this.fallback = !!cF.fallback, this.extend = !!cF.extend
      }
    }

    function zF(FF, cF, IF, KF, sF, AF) {
      let uF = 0,
        iF = 1 << KF,
        {
          dialect: bF
        } = IF.p.parser;
      FF: for (; 0 != (iF & FF[uF]);) {
        let IF = FF[uF + 1];
        for (let GF = uF + 3; GF < IF; GF += 2)
          if ((FF[GF + 1] & iF) > 0) {
            let IF = FF[GF];
            if (bF.allows(IF) && (-1 == cF.token.value || cF.token.value == IF || JF(IF, cF.token.value, sF, AF))) {
              cF.acceptToken(IF);
              break
            }
          } let KF = cF.next,
          oF = 0,
          rF = FF[uF + 2];
        if (!(cF.next < 0 && rF > oF && 65535 == FF[IF + 3 * rF - 3])) {
          for (; oF < rF;) {
            let sF = oF + rF >> 1,
              AF = IF + sF + (sF << 1),
              iF = FF[AF],
              bF = FF[AF + 1] || 65536;
            if (KF < iF) rF = sF;
            else {
              if (!(KF >= bF)) {
                uF = FF[AF + 2], cF.advance();
                continue FF
              }
              oF = sF + 1
            }
          }
          break
        }
        uF = FF[IF + 3 * rF - 1]
      }
    }

    function BF(FF, cF, IF) {
      for (let KF, sF = cF; 65535 != (KF = FF[sF]); sF++)
        if (KF == IF) return sF - cF;
      return -1
    }

    function JF(FF, cF, IF, KF) {
      let sF = BF(IF, KF, cF);
      return sF < 0 || BF(IF, KF, FF) < sF
    }
    const SF = "undefined" != typeof process && {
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
    let VF = null;

    function tF(FF, cF, IF) {
      let sF = FF.cursor(KF.g.IncludeAnonymous);
      for (sF.moveTo(cF);;)
        if (!(IF < 0 ? sF.childBefore(cF) : sF.childAfter(cF)))
          for (;;) {
            if ((IF < 0 ? sF.to < cF : sF.from > cF) && !sF.type.isError) return IF < 0 ? Math.max(0, Math.min(sF.to - 1, cF - 25)) : Math.min(FF.length, Math.max(sF.from + 1, cF + 25));
            if (IF < 0 ? sF.prevSibling() : sF.nextSibling()) break;
            if (!sF.parent()) return IF < 0 ? 0 : FF.length
          }
    }
    class RF {
      constructor(FF, cF) {
        this.fragments = FF, this.nodeSet = cF, this.i = 0, this.fragment = null, this.safeFrom = -1, this.safeTo = -1, this.trees = [], this.start = [], this.index = [], this.nextFragment()
      }
      nextFragment() {
        let FF = this.fragment = this.i == this.fragments.length ? null : this.fragments[this.i++];
        if (FF) {
          for (this.safeFrom = FF.openStart ? tF(FF.tree, FF.from + FF.offset, 1) - FF.offset : FF.from, this.safeTo = FF.openEnd ? tF(FF.tree, FF.to + FF.offset, -1) - FF.offset : FF.to; this.trees.length;) this.trees.pop(), this.start.pop(), this.index.pop();
          this.trees.push(FF.tree), this.start.push(-FF.offset), this.index.push(0), this.nextStart = this.safeFrom
        } else this.nextStart = 1e9
      }
      nodeAt(FF) {
        if (FF < this.nextStart) return null;
        for (; this.fragment && this.safeTo <= FF;) this.nextFragment();
        if (!this.fragment) return null;
        for (;;) {
          let cF = this.trees.length - 1;
          if (cF < 0) return this.nextFragment(), null;
          let IF = this.trees[cF],
            sF = this.index[cF];
          if (sF == IF.children.length) {
            this.trees.pop(), this.start.pop(), this.index.pop();
            continue
          }
          let AF = IF.children[sF],
            uF = this.start[cF] + IF.positions[sF];
          if (uF > FF) return this.nextStart = uF, null;
          if (AF instanceof KF.z) {
            if (uF == FF) {
              if (uF < this.safeFrom) return null;
              let FF = uF + AF.length;
              if (FF <= this.safeTo) {
                let cF = AF.prop(KF.j.lookAhead);
                if (!cF || FF + cF < this.fragment.to) return AF
              }
            }
            this.index[cF]++, uF + AF.length >= Math.max(this.safeFrom, FF) && (this.trees.push(AF), this.start.push(uF), this.index.push(0))
          } else this.index[cF]++, this.nextStart = uF + AF.length
        }
      }
    }
    class pF {
      constructor(FF, cF) {
        this.stream = cF, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = FF.tokenizers.map((FF => new oF))
      }
      getActions(FF) {
        let cF = 0,
          IF = null,
          {
            parser: KF
          } = FF.p,
          {
            tokenizers: sF
          } = KF,
          AF = KF.stateSlot(FF.state, 3),
          uF = FF.curContext ? FF.curContext.hash : 0,
          iF = 0;
        for (let bF = 0; bF < sF.length; bF++) {
          if (0 == (1 << bF & AF)) continue;
          let KF = sF[bF],
            oF = this.tokens[bF];
          if ((!IF || KF.fallback) && ((KF.contextual || oF.start != FF.pos || oF.mask != AF || oF.context != uF) && (this.updateCachedToken(oF, KF, FF), oF.mask = AF, oF.context = uF), oF.lookAhead > oF.end + 25 && (iF = Math.max(oF.lookAhead, iF)), 0 != oF.value)) {
            let sF = cF;
            if (oF.extended > -1 && (cF = this.addActions(FF, oF.extended, oF.end, cF)), cF = this.addActions(FF, oF.value, oF.end, cF), !KF.extend && (IF = oF, cF > sF)) break
          }
        }
        for (; this.actions.length > cF;) this.actions.pop();
        return iF && FF.setLookAhead(iF), IF || FF.pos != this.stream.end || (IF = new oF, IF.value = FF.p.parser.eofTerm, IF.start = IF.end = FF.pos, cF = this.addActions(FF, IF.value, IF.end, cF)), this.mainToken = IF, this.actions
      }
      getMainToken(FF) {
        if (this.mainToken) return this.mainToken;
        let cF = new oF,
          {
            pos: IF,
            p: KF
          } = FF;
        return cF.start = IF, cF.end = Math.min(IF + 1, KF.stream.end), cF.value = IF == KF.stream.end ? KF.parser.eofTerm : 0, cF
      }
      updateCachedToken(FF, cF, IF) {
        let KF = this.stream.clipPos(IF.pos);
        if (cF.token(this.stream.reset(KF, FF), IF), FF.value > -1) {
          let {
            parser: cF
          } = IF.p;
          for (let KF = 0; KF < cF.specialized.length; KF++)
            if (cF.specialized[KF] == FF.value) {
              let sF = cF.specializers[KF](this.stream.read(FF.start, FF.end), IF);
              if (sF >= 0 && IF.p.parser.dialect.allows(sF >> 1)) {
                0 == (1 & sF) ? FF.value = sF >> 1 : FF.extended = sF >> 1;
                break
              }
            }
        } else FF.value = 0, FF.end = this.stream.clipPos(KF + 1)
      }
      putAction(FF, cF, IF, KF) {
        for (let sF = 0; sF < KF; sF += 3)
          if (this.actions[sF] == FF) return KF;
        return this.actions[KF++] = FF, this.actions[KF++] = cF, this.actions[KF++] = IF, KF
      }
      addActions(FF, cF, IF, KF) {
        let {
          state: sF
        } = FF, {
          parser: AF
        } = FF.p, {
          data: uF
        } = AF;
        for (let iF = 0; iF < 2; iF++)
          for (let FF = AF.stateSlot(sF, iF ? 2 : 1);; FF += 3) {
            if (65535 == uF[FF]) {
              if (1 != uF[FF + 1]) {
                0 == KF && 2 == uF[FF + 1] && (KF = this.putAction(CF(uF, FF + 2), cF, IF, KF));
                break
              }
              FF = CF(uF, FF + 2)
            }
            uF[FF] == cF && (KF = this.putAction(CF(uF, FF + 1), cF, IF, KF))
          }
        return KF
      }
    }
    class fF {
      constructor(FF, cF, IF, KF) {
        this.parser = FF, this.input = cF, this.xB = KF, this.recovering = 0, this.nextStackID = 9812, this.minStackPos = 0, this.reused = [], this.stoppedAt = null, this.lastBigReductionStart = -1, this.lastBigReductionSize = 0, this.bigReductionCount = 0, this.stream = new GF(cF, KF), this.tokens = new pF(FF, this.stream), this.topTerm = FF.top[1];
        let {
          from: AF
        } = KF[0];
        this.stacks = [sF.start(this, FF.top[0], AF)], this.fragments = IF.length && this.stream.end - AF > 4 * FF.bufferLength ? new RF(IF, FF.nodeSet) : null
      }
      get parsedPos() {
        return this.minStackPos
      }
      advance() {
        let FF, cF, IF = this.stacks,
          KF = this.minStackPos,
          sF = this.stacks = [];
        if (this.bigReductionCount > 300 && 1 == IF.length) {
          let [FF] = IF;
          for (; FF.forceReduce() && FF.stack.length && FF.stack[FF.stack.length - 2] >= this.lastBigReductionStart;);
          this.bigReductionCount = this.lastBigReductionSize = 0
        }
        for (let AF = 0; AF < IF.length; AF++) {
          let uF = IF[AF];
          for (;;) {
            if (this.tokens.mainToken = null, uF.pos > KF) sF.push(uF);
            else {
              if (this.advanceStack(uF, sF, IF)) continue;
              {
                FF || (FF = [], cF = []), FF.push(uF);
                let IF = this.tokens.getMainToken(uF);
                cF.push(IF.value, IF.end)
              }
            }
            break
          }
        }
        if (!sF.length) {
          let cF = FF && function(FF) {
            let cF = null;
            for (let IF of FF) {
              let FF = IF.p.stoppedAt;
              (IF.pos == IF.p.stream.end || null != FF && IF.pos > FF) && IF.p.parser.stateFlag(IF.state, 2) && (!cF || cF.score < IF.score) && (cF = IF)
            }
            return cF
          }(FF);
          if (cF) return SF && console.log("Finish with " + this.stackID(cF)), this.stackToTree(cF);
          if (this.parser.strict) throw SF && FF && console.log("Stuck with token " + (this.tokens.mainToken ? this.parser.getName(this.tokens.mainToken.value) : "none")), new SyntaxError("No parse at " + KF);
          this.recovering || (this.recovering = 5)
        }
        if (this.recovering && FF) {
          let IF = null != this.stoppedAt && FF[0].pos > this.stoppedAt ? FF[0] : this.runRecovery(FF, cF, sF);
          if (IF) return SF && console.log("Force-finish " + this.stackID(IF)), this.stackToTree(IF.forceAll())
        }
        if (this.recovering) {
          let FF = 1 == this.recovering ? 1 : 3 * this.recovering;
          if (sF.length > FF)
            for (sF.sort(((FF, cF) => cF.score - FF.score)); sF.length > FF;) sF.pop();
          sF.some((FF => FF.reducePos > KF)) && this.recovering--
        } else if (sF.length > 1) {
          FF: for (let FF = 0; FF < sF.length - 1; FF++) {
            let cF = sF[FF];
            for (let IF = FF + 1; IF < sF.length; IF++) {
              let KF = sF[IF];
              if (cF.sameState(KF) || cF.buffer.length > 500 && KF.buffer.length > 500) {
                if (!((cF.score - KF.score || cF.buffer.length - KF.buffer.length) > 0)) {
                  sF.splice(FF--, 1);
                  continue FF
                }
                sF.splice(IF--, 1)
              }
            }
          }
          sF.length > 12 && (sF.sort(((FF, cF) => cF.score - FF.score)), sF.splice(12, sF.length - 12))
        }
        this.minStackPos = sF[0].pos;
        for (let AF = 1; AF < sF.length; AF++) sF[AF].pos < this.minStackPos && (this.minStackPos = sF[AF].pos);
        return null
      }
      stopAt(FF) {
        if (null != this.stoppedAt && this.stoppedAt < FF) throw new RangeError("Can't move stoppedAt forward");
        this.stoppedAt = FF
      }
      advanceStack(FF, cF, IF) {
        let sF = FF.pos,
          {
            parser: AF
          } = this,
          uF = SF ? this.stackID(FF) + " -> " : "";
        if (null != this.stoppedAt && sF > this.stoppedAt) return FF.forceReduce() ? FF : null;
        if (this.fragments) {
          let cF = FF.curContext && FF.curContext.tracker.strict,
            IF = cF ? FF.curContext.hash : 0;
          for (let iF = this.fragments.nodeAt(sF); iF;) {
            let sF = this.parser.nodeSet.types[iF.type.id] == iF.type ? AF.getGoto(FF.state, iF.type.id) : -1;
            if (sF > -1 && iF.length && (!cF || (iF.prop(KF.j.contextHash) || 0) == IF)) return FF.useNode(iF, sF), SF && console.log(uF + this.stackID(FF) + ` (via reuse of ${AF.getName(iF.type.id)})`), !0;
            if (!(iF instanceof KF.z) || 0 == iF.children.length || iF.positions[0] > 0) break;
            let bF = iF.children[0];
            if (!(bF instanceof KF.z && 0 == iF.positions[0])) break;
            iF = bF
          }
        }
        let iF = AF.stateSlot(FF.state, 4);
        if (iF > 0) return FF.reduce(iF), SF && console.log(uF + this.stackID(FF) + ` (via always-reduce ${AF.getName(65535&iF)})`), !0;
        if (FF.stack.length >= 8400)
          for (; FF.stack.length > 6e3 && FF.forceReduce(););
        let bF = this.tokens.getActions(FF);
        for (let KF = 0; KF < bF.length;) {
          let iF = bF[KF++],
            oF = bF[KF++],
            rF = bF[KF++],
            GF = KF == bF.length || !IF,
            kF = GF ? FF : FF.split(),
            QF = this.tokens.mainToken;
          if (kF.apply(iF, oF, QF ? QF.start : kF.pos, rF), SF && console.log(uF + this.stackID(kF) + ` (via ${0==(65536&iF)?"shift":`reduce of ${AF.getName(65535&iF)}`} for ${AF.getName(oF)} @ ${sF}${kF==FF?"":", split"})`), GF) return !0;
          kF.pos > sF ? cF.push(kF) : IF.push(kF)
        }
        return !1
      }
      advanceFully(FF, cF) {
        let IF = FF.pos;
        for (;;) {
          if (!this.advanceStack(FF, null, null)) return !1;
          if (FF.pos > IF) return MF(FF, cF), !0
        }
      }
      runRecovery(FF, cF, IF) {
        let KF = null,
          sF = !1;
        for (let AF = 0; AF < FF.length; AF++) {
          let uF = FF[AF],
            iF = cF[AF << 1],
            bF = cF[1 + (AF << 1)],
            oF = SF ? this.stackID(uF) + " -> " : "";
          if (uF.deadEnd) {
            if (sF) continue;
            if (sF = !0, uF.restart(), SF && console.log(oF + this.stackID(uF) + " (restarted)"), this.advanceFully(uF, IF)) continue
          }
          let rF = uF.split(),
            GF = oF;
          for (let FF = 0; FF < 10 && rF.forceReduce(); FF++) {
            if (SF && console.log(GF + this.stackID(rF) + " (via force-reduce)"), this.advanceFully(rF, IF)) break;
            SF && (GF = this.stackID(rF) + " -> ")
          }
          for (let FF of uF.recoverByInsert(iF)) SF && console.log(oF + this.stackID(FF) + " (via recover-insert)"), this.advanceFully(FF, IF);
          this.stream.end > uF.pos ? (bF == uF.pos && (bF++, iF = 0), uF.recoverByDelete(iF, bF), SF && console.log(oF + this.stackID(uF) + ` (via recover-delete ${this.parser.getName(iF)})`), MF(uF, IF)) : (!KF || KF.score < rF.score) && (KF = rF)
        }
        return KF
      }
      stackToTree(FF) {
        return FF.close(), KF.z.build({
          buffer: iF.create(FF),
          nodeSet: this.parser.nodeSet,
          topID: this.topTerm,
          maxBufferLength: this.parser.bufferLength,
          reused: this.reused,
          start: this.xB[0].from,
          length: FF.pos - this.xB[0].from,
          minRepeatType: this.parser.minRepeatTerm
        })
      }
      stackID(FF) {
        let cF = (VF || (VF = new WeakMap)).get(FF);
        return cF || VF.set(FF, cF = String.fromCodePoint(this.nextStackID++)), cF + FF
      }
    }

    function MF(FF, cF) {
      for (let IF = 0; IF < cF.length; IF++) {
        let KF = cF[IF];
        if (KF.pos == FF.pos && KF.sameState(FF)) return void(cF[IF].score < FF.score && (cF[IF] = FF))
      }
      cF.push(FF)
    }
    class eF {
      constructor(FF, cF, IF) {
        this.source = FF, this.flags = cF, this.disabled = IF
      }
      allows(FF) {
        return !this.disabled || 0 == this.disabled[FF]
      }
    }
    const DF = FF => FF;
    class LF extends KF.w {
      constructor(FF) {
        if (super(), this.wrappers = [], 14 != FF.version) throw new RangeError(`Parser version (${FF.version}) doesn't match runtime version (14)`);
        let cF = FF.nodeNames.split(" ");
        this.minRepeatTerm = cF.length;
        for (let KF = 0; KF < FF.repeatNodeCount; KF++) cF.push("");
        let IF = Object.keys(FF.topRules).map((cF => FF.topRules[cF][1])),
          sF = [];
        for (let KF = 0; KF < cF.length; KF++) sF.push([]);

        function AF(FF, cF, IF) {
          sF[FF].push([cF, cF.deserialize(String(IF))])
        }
        if (FF.nodeProps)
          for (let iF of FF.nodeProps) {
            let FF = iF[0];
            "string" == typeof FF && (FF = KF.j[FF]);
            for (let cF = 1; cF < iF.length;) {
              let IF = iF[cF++];
              if (IF >= 0) AF(IF, FF, iF[cF++]);
              else {
                let KF = iF[cF + -IF];
                for (let sF = -IF; sF > 0; sF--) AF(iF[cF++], FF, KF);
                cF++
              }
            }
          }
        this.nodeSet = new KF.n(cF.map(((cF, AF) => KF.p.define({
          name: AF >= this.minRepeatTerm ? void 0 : cF,
          id: AF,
          props: sF[AF],
          top: IF.indexOf(AF) > -1,
          error: 0 == AF,
          skipped: FF.skippedNodes && FF.skippedNodes.indexOf(AF) > -1
        })))), FF.propSources && (this.nodeSet = this.nodeSet.extend(...FF.propSources)), this.strict = !1, this.bufferLength = KF.d;
        let uF = bF(FF.tokenData);
        this.context = FF.context, this.specializerSpecs = FF.specialized || [], this.specialized = new Uint16Array(this.specializerSpecs.length);
        for (let KF = 0; KF < this.specializerSpecs.length; KF++) this.specialized[KF] = this.specializerSpecs[KF].term;
        this.specializers = this.specializerSpecs.map(xF), this.states = bF(FF.states, Uint32Array), this.data = bF(FF.stateData), this.goto = bF(FF.goto), this.maxTerm = FF.maxTerm, this.tokenizers = FF.tokenizers.map((FF => "number" == typeof FF ? new kF(uF, FF) : FF)), this.topRules = FF.topRules, this.dialects = FF.dialects || {}, this.dynamicPrecedences = FF.dynamicPrecedences || null, this.tokenPrecTable = FF.tokenPrec, this.termNames = FF.termNames || null, this.maxNode = this.nodeSet.types.length - 1, this.dialect = this.parseDialect(), this.top = this.topRules[Object.keys(this.topRules)[0]]
      }
      createParse(FF, cF, IF) {
        let KF = new fF(this, FF, cF, IF);
        for (let sF of this.wrappers) KF = sF(KF, FF, cF, IF);
        return KF
      }
      getGoto(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          KF = this.goto;
        if (cF >= KF[0]) return -1;
        for (let sF = KF[cF + 1];;) {
          let cF = KF[sF++],
            AF = 1 & cF,
            uF = KF[sF++];
          if (AF && IF) return uF;
          for (let IF = sF + (cF >> 1); sF < IF; sF++)
            if (KF[sF] == FF) return uF;
          if (AF) return -1
        }
      }
      hasAction(FF, cF) {
        let IF = this.data;
        for (let KF = 0; KF < 2; KF++)
          for (let sF, AF = this.stateSlot(FF, KF ? 2 : 1);; AF += 3) {
            if (65535 == (sF = IF[AF])) {
              if (1 != IF[AF + 1]) {
                if (2 == IF[AF + 1]) return CF(IF, AF + 2);
                break
              }
              sF = IF[AF = CF(IF, AF + 2)]
            }
            if (sF == cF || 0 == sF) return CF(IF, AF + 1)
          }
        return 0
      }
      stateSlot(FF, cF) {
        return this.states[6 * FF + cF]
      }
      stateFlag(FF, cF) {
        return (this.stateSlot(FF, 0) & cF) > 0
      }
      validAction(FF, cF) {
        return !!this.allActions(FF, (FF => FF == cF || null))
      }
      allActions(FF, cF) {
        let IF = this.stateSlot(FF, 4),
          KF = IF ? cF(IF) : void 0;
        for (let sF = this.stateSlot(FF, 1); null == KF; sF += 3) {
          if (65535 == this.data[sF]) {
            if (1 != this.data[sF + 1]) break;
            sF = CF(this.data, sF + 2)
          }
          KF = cF(CF(this.data, sF + 1))
        }
        return KF
      }
      nextStates(FF) {
        let cF = [];
        for (let IF = this.stateSlot(FF, 1);; IF += 3) {
          if (65535 == this.data[IF]) {
            if (1 != this.data[IF + 1]) break;
            IF = CF(this.data, IF + 2)
          }
          if (0 == (1 & this.data[IF + 2])) {
            let FF = this.data[IF + 1];
            cF.some(((cF, IF) => 1 & IF && cF == FF)) || cF.push(this.data[IF], FF)
          }
        }
        return cF
      }
      configure(FF) {
        let cF = Object.assign(Object.create(LF.prototype), this);
        if (FF.props && (cF.nodeSet = this.nodeSet.extend(...FF.props)), FF.top) {
          let IF = this.topRules[FF.top];
          if (!IF) throw new RangeError(`Invalid top rule name ${FF.top}`);
          cF.top = IF
        }
        return FF.tokenizers && (cF.tokenizers = this.tokenizers.map((cF => {
          let IF = FF.tokenizers.find((FF => FF.from == cF));
          return IF ? IF.to : cF
        }))), FF.specializers && (cF.specializers = this.specializers.slice(), cF.specializerSpecs = this.specializerSpecs.map(((IF, KF) => {
          let sF = FF.specializers.find((FF => FF.from == IF.external));
          if (!sF) return IF;
          let AF = Object.assign(Object.assign({}, IF), {
            external: sF.to
          });
          return cF.specializers[KF] = xF(AF), AF
        }))), FF.contextTracker && (cF.context = FF.contextTracker), FF.dialect && (cF.dialect = this.parseDialect(FF.dialect)), null != FF.strict && (cF.strict = FF.strict), FF.wrap && (cF.wrappers = cF.wrappers.concat(FF.wrap)), null != FF.bufferLength && (cF.bufferLength = FF.bufferLength), cF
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
        let cF = this.dynamicPrecedences;
        return null == cF ? 0 : cF[FF] || 0
      }
      parseDialect(FF) {
        let cF = Object.keys(this.dialects),
          IF = cF.map((() => !1));
        if (FF)
          for (let sF of FF.split(" ")) {
            let FF = cF.indexOf(sF);
            FF >= 0 && (IF[FF] = !0)
          }
        let KF = null;
        for (let sF = 0; sF < cF.length; sF++)
          if (!IF[sF])
            for (let FF, IF = this.dialects[cF[sF]]; 65535 != (FF = this.data[IF++]);)(KF || (KF = new Uint8Array(this.maxTerm + 1)))[FF] = 1;
        return new eF(FF, IF, KF)
      }
      static deserialize(FF) {
        return new LF(FF)
      }
    }

    function CF(FF, cF) {
      return FF[cF] | FF[cF + 1] << 16
    }

    function xF(FF) {
      if (FF.external) {
        let cF = FF.extend ? 1 : 0;
        return (IF, KF) => FF.external(IF, KF) << 1 | cF
      }
      return FF.get
    }
    var aF = IF(55974);
    const qF = [9, 10, 11, 12, 13, 32, 133, 160, 5760, 8192, 8193, 8194, 8195, 8196, 8197, 8198, 8199, 8200, 8201, 8202, 8232, 8233, 8239, 8287, 12288],
      PF = new class {
        constructor(FF) {
          this.start = FF.start, this.shift = FF.shift || DF, this.reduce = FF.reduce || DF, this.reuse = FF.reuse || DF, this.hash = FF.hash || (() => 0), this.strict = !1 !== FF.strict
        }
      }({
        start: !1,
        shift: (FF, cF) => 5 == cF || 6 == cF || 320 == cF ? FF : 321 == cF,
        strict: !1
      }),
      TF = new YF(((FF, cF) => {
        let {
          next: IF
        } = FF;
        (125 == IF || -1 == IF || cF.context) && FF.acceptToken(318)
      }), {
        contextual: !0,
        fallback: !0
      }),
      dF = new YF(((FF, cF) => {
        let IF, {
          next: KF
        } = FF;
        qF.indexOf(KF) > -1 || (47 != KF || 47 != (IF = FF.peek(1)) && 42 != IF) && (125 == KF || 59 == KF || -1 == KF || cF.context || FF.acceptToken(316))
      }), {
        contextual: !0
      }),
      XF = new YF(((FF, cF) => {
        91 != FF.next || cF.context || FF.acceptToken(317)
      }), {
        contextual: !0
      }),
      yF = new YF(((FF, cF) => {
        let {
          next: IF
        } = FF;
        if (43 == IF || 45 == IF) {
          if (FF.advance(), IF == FF.next) {
            FF.advance();
            let IF = !cF.context && cF.canShift(1);
            FF.acceptToken(IF ? 1 : 2)
          }
        } else 63 == IF && 46 == FF.peek(1) && (FF.advance(), FF.advance(), (FF.next < 48 || FF.next > 57) && FF.acceptToken(3))
      }), {
        contextual: !0
      });

    function lF(FF, cF) {
      return FF >= 65 && FF <= 90 || FF >= 97 && FF <= 122 || 95 == FF || FF >= 192 || !cF && FF >= 48 && FF <= 57
    }
    const HF = new YF(((FF, cF) => {
        if (60 != FF.next || !cF.dialectEnabled(0)) return;
        if (FF.advance(), 47 == FF.next) return;
        let IF = 0;
        for (; qF.indexOf(FF.next) > -1;) FF.advance(), IF++;
        if (lF(FF.next, !0)) {
          for (FF.advance(), IF++; lF(FF.next, !1);) FF.advance(), IF++;
          for (; qF.indexOf(FF.next) > -1;) FF.advance(), IF++;
          if (44 == FF.next) return;
          for (let cF = 0;; cF++) {
            if (7 == cF) {
              if (!lF(FF.next, !0)) return;
              break
            }
            if (FF.next != "extends".charCodeAt(cF)) break;
            FF.advance(), IF++
          }
        }
        FF.acceptToken(4, -IF)
      })),
      OF = (0, aF.c)({
        "get set async static": aF.h.modifier,
        "for while do if else switch try catch finally return throw break continue default case defer": aF.h.controlKeyword,
        "in of await yield void typeof delete instanceof as satisfies": aF.h.operatorKeyword,
        "let var const using function class extends": aF.h.definitionKeyword,
        "import export from": aF.h.moduleKeyword,
        "with debugger new": aF.h.keyword,
        TemplateString: aF.h.special(aF.h.string),
        super: aF.h.atom,
        BooleanLiteral: aF.h.bool,
        this: aF.h.self,
        null: aF.h.null,
        Star: aF.h.modifier,
        VariableName: aF.h.variableName,
        "CallExpression/VariableName TaggedTemplateExpression/VariableName": aF.h.function(aF.h.variableName),
        VariableDefinition: aF.h.definition(aF.h.variableName),
        Label: aF.h.labelName,
        PropertyName: aF.h.propertyName,
        PrivatePropertyName: aF.h.special(aF.h.propertyName),
        "CallExpression/MemberExpression/PropertyName": aF.h.function(aF.h.propertyName),
        "FunctionDeclaration/VariableDefinition": aF.h.function(aF.h.definition(aF.h.variableName)),
        "ClassDeclaration/VariableDefinition": aF.h.definition(aF.h.className),
        "NewExpression/VariableName": aF.h.className,
        PropertyDefinition: aF.h.definition(aF.h.propertyName),
        PrivatePropertyDefinition: aF.h.definition(aF.h.special(aF.h.propertyName)),
        UpdateOp: aF.h.updateOperator,
        "LineComment Hashbang": aF.h.lineComment,
        BlockComment: aF.h.blockComment,
        Number: aF.h.number,
        String: aF.h.string,
        Escape: aF.h.escape,
        ArithOp: aF.h.arithmeticOperator,
        LogicOp: aF.h.logicOperator,
        BitOp: aF.h.bitwiseOperator,
        CompareOp: aF.h.compareOperator,
        RegExp: aF.h.regexp,
        Equals: aF.h.definitionOperator,
        Arrow: aF.h.function(aF.h.punctuation),
        ": Spread": aF.h.punctuation,
        "( )": aF.h.paren,
        "[ ]": aF.h.squareBracket,
        "{ }": aF.h.brace,
        "InterpolationStart InterpolationEnd": aF.h.special(aF.h.brace),
        ".": aF.h.derefOperator,
        ", ;": aF.h.separator,
        "@": aF.h.meta,
        TypeName: aF.h.typeName,
        TypeDefinition: aF.h.definition(aF.h.typeName),
        "type enum interface implements namespace module declare": aF.h.definitionKeyword,
        "abstract global Privacy readonly override": aF.h.modifier,
        "is keyof unique infer asserts": aF.h.operatorKeyword,
        JSXAttributeValue: aF.h.attributeValue,
        JSXText: aF.h.content,
        "JSXStartTag JSXStartCloseTag JSXSelfCloseEndTag JSXEndTag": aF.h.angleBracket,
        "JSXIdentifier JSXNameSpacedName": aF.h.tagName,
        "JSXAttribute/JSXIdentifier JSXAttribute/JSXNameSpacedName": aF.h.attributeName,
        "JSXBuiltin/JSXIdentifier": aF.h.standard(aF.h.tagName)
      }),
      UF = {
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
      hF = {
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
      mF = {
        __proto__: null,
        "<": 193
      },
      nF = LF.deserialize({
        version: 14,
        states: "$F|Q%TQlOOO%[QlOOO'_QpOOP(lO`OOO*zQ!0MxO'#CiO+RO#tO'#CjO+aO&jO'#CjO+oO#@ItO'#DaO.QQlO'#DgO.bQlO'#DrO%[QlO'#DzO0fQlO'#ESOOQ!0Lf'#E['#E[O1PQ`O'#EXOOQO'#Ep'#EpOOQO'#Il'#IlO1XQ`O'#GsO1dQ`O'#EoO1iQ`O'#EoO3hQ!0MxO'#JrO6[Q!0MxO'#JsO6uQ`O'#F]O6zQ,UO'#FtOOQ!0Lf'#Ff'#FfO7VO7dO'#FfO9XQMhO'#F|O9`Q`O'#F{OOQ!0Lf'#Js'#JsOOQ!0Lb'#Jr'#JrO9eQ`O'#GwOOQ['#K_'#K_O9pQ`O'#IYO9uQ!0LrO'#IZOOQ['#J`'#J`OOQ['#I_'#I_Q`QlOOQ`QlOOO9}Q!L^O'#DvO:UQlO'#EOO:]QlO'#EQO9kQ`O'#GsO:dQMhO'#CoO:rQ`O'#EnO:}Q`O'#EyO;hQMhO'#FeO;xQ`O'#GsOOQO'#K`'#K`O;}Q`O'#K`O<]Q`O'#G{O<]Q`O'#G|O<]Q`O'#HOO9kQ`O'#HRO=SQ`O'#HUO>kQ`O'#CeO>{Q`O'#HcO?TQ`O'#HiO?TQ`O'#HkO`QlO'#HmO?TQ`O'#HoO?TQ`O'#HrO?YQ`O'#HxO?_Q!0LsO'#IOO%[QlO'#IQO?jQ!0LsO'#ISO?uQ!0LsO'#IUO9uQ!0LrO'#IWO@QQ!0MxO'#CiOASQpO'#DlQOQ`OOO%[QlO'#EQOAjQ`O'#ETO:dQMhO'#EnOAuQ`O'#EnOBQQ!bO'#FeOOQ['#Cg'#CgOOQ!0Lb'#Dq'#DqOOQ!0Lb'#Jv'#JvO%[QlO'#JvOOQO'#Jy'#JyOOQO'#Ih'#IhOCQQpO'#EgOOQ!0Lb'#Ef'#EfOOQ!0Lb'#J}'#J}OC|Q!0MSO'#EgODWQpO'#EWOOQO'#Jx'#JxODlQpO'#JyOEyQpO'#EWODWQpO'#EgPFWO&2DjO'#CbPOOO)CD})CD}OOOO'#I`'#I`OFcO#tO,59UOOQ!0Lh,59U,59UOOOO'#Ia'#IaOFqO&jO,59UOGPQ!L^O'#DcOOOO'#Ic'#IcOGWO#@ItO,59{OOQ!0Lf,59{,59{OGfQlO'#IdOGyQ`O'#JtOIxQ!fO'#JtO+}QlO'#JtOJPQ`O,5:ROJgQ`O'#EpOJtQ`O'#KTOKPQ`O'#KSOKPQ`O'#KSOKXQ`O,5;^OK^Q`O'#KROOQ!0Ln,5:^,5:^OKeQlO,5:^OMcQ!0MxO,5:fONSQ`O,5:nONmQ!0LrO'#KQONtQ`O'#KPO9eQ`O'#KPO! YQ`O'#KPO! bQ`O,5;]O! gQ`O'#KPO!#lQ!fO'#JsOOQ!0Lh'#Ci'#CiO%[QlO'#ESO!$[Q!fO,5:sOOQS'#Jz'#JzOOQO-E<j-E<jO9kQ`O,5=_O!$rQ`O,5=_O!$wQlO,5;ZO!&zQMhO'#EkO!(eQ`O,5;ZO!(jQlO'#DyO!(tQpO,5;dO!(|QpO,5;dO%[QlO,5;dOOQ['#FT'#FTOOQ['#FV'#FVO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eOOQ['#FZ'#FZO!)[QlO,5;tOOQ!0Lf,5;y,5;yOOQ!0Lf,5;z,5;zOOQ!0Lf,5;|,5;|O%[QlO'#IpO!+_Q!0LrO,5<iO%[QlO,5;eO!&zQMhO,5;eO!+|QMhO,5;eO!-nQMhO'#E^O%[QlO,5;wOOQ!0Lf,5;{,5;{O!-uQ,UO'#FjO!.rQ,UO'#KXO!.^Q,UO'#KXO!.yQ,UO'#KXOOQO'#KX'#KXO!/_Q,UO,5<SOOOW,5<`,5<`O!/pQlO'#FvOOOW'#Io'#IoO7VO7dO,5<QO!/wQ,UO'#FxOOQ!0Lf,5<Q,5<QO!0hQ$IUO'#CyOOQ!0Lh'#C}'#C}O!0{O#@ItO'#DRO!1iQMjO,5<eO!1pQ`O,5<hO!3YQ(CWO'#GXO!3jQ`O'#GYO!3oQ`O'#GYO!5_Q(CWO'#G^O!6dQpO'#GbOOQO'#Gn'#GnO!,TQMhO'#GmOOQO'#Gp'#GpO!,TQMhO'#GoO!7VQ$IUO'#JlOOQ!0Lh'#Jl'#JlO!7aQ`O'#JkO!7oQ`O'#JjO!7wQ`O'#CuOOQ!0Lh'#C{'#C{O!8YQ`O'#C}OOQ!0Lh'#DV'#DVOOQ!0Lh'#DX'#DXO!8_Q`O,5<eO1SQ`O'#DZO!,TQMhO'#GPO!,TQMhO'#GRO!8gQ`O'#GTO!8lQ`O'#GUO!3oQ`O'#G[O!,TQMhO'#GaO<]Q`O'#JkO!8qQ`O'#EqO!9`Q`O,5<gOOQ!0Lb'#Cr'#CrO!9hQ`O'#ErO!:bQpO'#EsOOQ!0Lb'#KR'#KRO!:iQ!0LrO'#KaO9uQ!0LrO,5=cO`QlO,5>tOOQ['#Jh'#JhOOQ[,5>u,5>uOOQ[-E<]-E<]O!<hQ!0MxO,5:bO!:]QpO,5:`O!?RQ!0MxO,5:jO%[QlO,5:jO!AiQ!0MxO,5:lOOQO,5@z,5@zO!BYQMhO,5=_O!BhQ!0LrO'#JiO9`Q`O'#JiO!ByQ!0LrO,59ZO!CUQpO,59ZO!C^QMhO,59ZO:dQMhO,59ZO!CiQ`O,5;ZO!CqQ`O'#HbO!DVQ`O'#KdO%[QlO,5;}O!:]QpO,5<PO!D_Q`O,5=zO!DdQ`O,5=zO!DiQ`O,5=zO!DwQ`O,5=zO9uQ!0LrO,5=zO<]Q`O,5=jOOQO'#Cy'#CyO!EOQpO,5=gO!EWQMhO,5=hO!EcQ`O,5=jO!EhQ!bO,5=mO!EpQ`O'#K`O?YQ`O'#HWO9kQ`O'#HYO!EuQ`O'#HYO:dQMhO'#H[O!EzQ`O'#H[OOQ[,5=p,5=pO!FPQ`O'#H]O!FbQ`O'#CoO!FgQ`O,59PO!FqQ`O,59PO!HvQlO,59POOQ[,59P,59PO!IWQ!0LrO,59PO%[QlO,59PO!KcQlO'#HeOOQ['#Hf'#HfOOQ['#Hg'#HgO`QlO,5=}O!KyQ`O,5=}O`QlO,5>TO`QlO,5>VO!LOQ`O,5>XO`QlO,5>ZO!LTQ`O,5>^O!LYQlO,5>dOOQ[,5>j,5>jO%[QlO,5>jO9uQ!0LrO,5>lOOQ[,5>n,5>nO#!dQ`O,5>nOOQ[,5>p,5>pO#!dQ`O,5>pOOQ[,5>r,5>rO##QQpO'#D_O%[QlO'#JvO##sQpO'#JvO##}QpO'#DmO#$`QpO'#DmO#&qQlO'#DmO#&xQ`O'#JuO#'QQ`O,5:WO#'VQ`O'#EtO#'eQ`O'#KUO#'mQ`O,5;_O#'rQpO'#DmO#(PQpO'#EVOOQ!0Lf,5:o,5:oO%[QlO,5:oO#(WQ`O,5:oO?YQ`O,5;YO!CUQpO,5;YO!C^QMhO,5;YO:dQMhO,5;YO#(`Q`O,5@bO#(eQ07dO,5:sOOQO-E<f-E<fO#)kQ!0MSO,5;RODWQpO,5:rO#)uQpO,5:rODWQpO,5;RO!ByQ!0LrO,5:rOOQ!0Lb'#Ej'#EjOOQO,5;R,5;RO%[QlO,5;RO#*SQ!0LrO,5;RO#*_Q!0LrO,5;RO!CUQpO,5:rOOQO,5;X,5;XO#*mQ!0LrO,5;RPOOO'#I^'#I^P#+RO&2DjO,58|POOO,58|,58|OOOO-E<^-E<^OOQ!0Lh1G.p1G.pOOOO-E<_-E<_OOOO,59},59}O#+^Q!bO,59}OOOO-E<a-E<aOOQ!0Lf1G/g1G/gO#+cQ!fO,5?OO+}QlO,5?OOOQO,5?U,5?UO#+mQlO'#IdOOQO-E<b-E<bO#+zQ`O,5@`O#,SQ!fO,5@`O#,ZQ`O,5@nOOQ!0Lf1G/m1G/mO%[QlO,5@oO#,cQ`O'#IjOOQO-E<h-E<hO#,ZQ`O,5@nOOQ!0Lb1G0x1G0xOOQ!0Ln1G/x1G/xOOQ!0Ln1G0Y1G0YO%[QlO,5@lO#,wQ!0LrO,5@lO#-YQ!0LrO,5@lO#-aQ`O,5@kO9eQ`O,5@kO#-iQ`O,5@kO#-wQ`O'#ImO#-aQ`O,5@kOOQ!0Lb1G0w1G0wO!(tQpO,5:uO!)PQpO,5:uOOQS,5:w,5:wO#.iQdO,5:wO#.qQMhO1G2yO9kQ`O1G2yOOQ!0Lf1G0u1G0uO#/PQ!0MxO1G0uO#0UQ!0MvO,5;VOOQ!0Lh'#GW'#GWO#0rQ!0MzO'#JlO!$wQlO1G0uO#2}Q!fO'#JwO%[QlO'#JwO#3XQ`O,5:eOOQ!0Lh'#D_'#D_OOQ!0Lf1G1O1G1OO%[QlO1G1OOOQ!0Lf1G1f1G1fO#3^Q`O1G1OO#5rQ!0MxO1G1PO#5yQ!0MxO1G1PO#8aQ!0MxO1G1PO#8hQ!0MxO1G1PO#;OQ!0MxO1G1PO#=fQ!0MxO1G1PO#=mQ!0MxO1G1PO#=tQ!0MxO1G1PO#@[Q!0MxO1G1PO#@cQ!0MxO1G1PO#BpQ?MtO'#CiO#DkQ?MtO1G1`O#DrQ?MtO'#JsO#EVQ!0MxO,5?[OOQ!0Lb-E<n-E<nO#GdQ!0MxO1G1PO#HaQ!0MzO1G1POOQ!0Lf1G1P1G1PO#IdQMjO'#J|O#InQ`O,5:xO#IsQ!0MxO1G1cO#JgQ,UO,5<WO#JoQ,UO,5<XO#JwQ,UO'#FoO#K`Q`O'#FnOOQO'#KY'#KYOOQO'#In'#InO#KeQ,UO1G1nOOQ!0Lf1G1n1G1nOOOW1G1y1G1yO#KvQ?MtO'#JrO#LQQ`O,5<bO!)[QlO,5<bOOOW-E<m-E<mOOQ!0Lf1G1l1G1lO#LVQpO'#KXOOQ!0Lf,5<d,5<dO#L_QpO,5<dO#LdQMhO'#DTOOOO'#Ib'#IbO#LkO#@ItO,59mOOQ!0Lh,59m,59mO%[QlO1G2PO!8lQ`O'#IrO#LvQ`O,5<zOOQ!0Lh,5<w,5<wO!,TQMhO'#IuO#MdQMjO,5=XO!,TQMhO'#IwO#NVQMjO,5=ZO!&zQMhO,5=]OOQO1G2S1G2SO#NaQ!dO'#CrO#NtQ(CWO'#ErO$ |QpO'#GbO$!dQ!dO,5<sO$!kQ`O'#K[O9eQ`O'#K[O$!yQ`O,5<uO$#aQ!dO'#C{O!,TQMhO,5<tO$#kQ`O'#GZO$$PQ`O,5<tO$$UQ!dO'#GWO$$cQ!dO'#K]O$$mQ`O'#K]O!&zQMhO'#K]O$$rQ`O,5<xO$$wQlO'#JvO$%RQpO'#GcO#$`QpO'#GcO$%dQ`O'#GgO!3oQ`O'#GkO$%iQ!0LrO'#ItO$%tQpO,5<|OOQ!0Lp,5<|,5<|O$%{QpO'#GcO$&YQpO'#GdO$&kQpO'#GdO$&pQMjO,5=XO$'QQMjO,5=ZOOQ!0Lh,5=^,5=^O!,TQMhO,5@VO!,TQMhO,5@VO$'bQ`O'#IyO$'vQ`O,5@UO$(OQ`O,59aOOQ!0Lh,59i,59iO$(TQ`O,5@VO$)TQ$IYO,59uOOQ!0Lh'#Jp'#JpO$)vQMjO,5<kO$*iQMjO,5<mO@zQ`O,5<oOOQ!0Lh,5<p,5<pO$*sQ`O,5<vO$*xQMjO,5<{O$+YQ`O'#KPO!$wQlO1G2RO$+_Q`O1G2RO9eQ`O'#KSO9eQ`O'#EtO%[QlO'#EtO9eQ`O'#I{O$+dQ!0LrO,5@{OOQ[1G2}1G2}OOQ[1G4`1G4`OOQ!0Lf1G/|1G/|OOQ!0Lf1G/z1G/zO$-fQ!0MxO1G0UOOQ[1G2y1G2yO!&zQMhO1G2yO%[QlO1G2yO#.tQ`O1G2yO$/jQMhO'#EkOOQ!0Lb,5@T,5@TO$/wQ!0LrO,5@TOOQ[1G.u1G.uO!ByQ!0LrO1G.uO!CUQpO1G.uO!C^QMhO1G.uO$0YQ`O1G0uO$0_Q`O'#CiO$0jQ`O'#KeO$0rQ`O,5=|O$0wQ`O'#KeO$0|Q`O'#KeO$1[Q`O'#JRO$1jQ`O,5AOO$1rQ!fO1G1iOOQ!0Lf1G1k1G1kO9kQ`O1G3fO@zQ`O1G3fO$1yQ`O1G3fO$2OQ`O1G3fO!DiQ`O1G3fO9uQ!0LrO1G3fOOQ[1G3f1G3fO!EcQ`O1G3UO!&zQMhO1G3RO$2TQ`O1G3ROOQ[1G3S1G3SO!&zQMhO1G3SO$2YQ`O1G3SO$2bQpO'#HQOOQ[1G3U1G3UO!6_QpO'#I}O!EhQ!bO1G3XOOQ[1G3X1G3XOOQ[,5=r,5=rO$2jQMhO,5=tO9kQ`O,5=tO$%dQ`O,5=vO9`Q`O,5=vO!CUQpO,5=vO!C^QMhO,5=vO:dQMhO,5=vO$2xQ`O'#KcO$3TQ`O,5=wOOQ[1G.k1G.kO$3YQ!0LrO1G.kO@zQ`O1G.kO$3eQ`O1G.kO9uQ!0LrO1G.kO$5mQ!fO,5AQO$5zQ`O,5AQO9eQ`O,5AQO$6VQlO,5>PO$6^Q`O,5>POOQ[1G3i1G3iO`QlO1G3iOOQ[1G3o1G3oOOQ[1G3q1G3qO?TQ`O1G3sO$6cQlO1G3uO$:gQlO'#HtOOQ[1G3x1G3xO$:tQ`O'#HzO?YQ`O'#H|OOQ[1G4O1G4OO$:|QlO1G4OO9uQ!0LrO1G4UOOQ[1G4W1G4WOOQ!0Lb'#G_'#G_O9uQ!0LrO1G4YO9uQ!0LrO1G4[O$?TQ`O,5@bO!)[QlO,5;`O9eQ`O,5;`O?YQ`O,5:XO!)[QlO,5:XO!CUQpO,5:XO$?YQ?MtO,5:XOOQO,5;`,5;`O$?dQpO'#IeO$?zQ`O,5@aOOQ!0Lf1G/r1G/rO$@SQpO'#IkO$@^Q`O,5@pOOQ!0Lb1G0y1G0yO#$`QpO,5:XOOQO'#Ig'#IgO$@fQpO,5:qOOQ!0Ln,5:q,5:qO#(ZQ`O1G0ZOOQ!0Lf1G0Z1G0ZO%[QlO1G0ZOOQ!0Lf1G0t1G0tO?YQ`O1G0tO!CUQpO1G0tO!C^QMhO1G0tOOQ!0Lb1G5|1G5|O!ByQ!0LrO1G0^OOQO1G0m1G0mO%[QlO1G0mO$@mQ!0LrO1G0mO$@xQ!0LrO1G0mO!CUQpO1G0^ODWQpO1G0^O$AWQ!0LrO1G0mOOQO1G0^1G0^O$AlQ!0MxO1G0mPOOO-E<[-E<[POOO1G.h1G.hOOOO1G/i1G/iO$AvQ!bO,5<iO$BOQ!fO1G4jOOQO1G4p1G4pO%[QlO,5?OO$BYQ`O1G5zO$BbQ`O1G6YO$BjQ!fO1G6ZO9eQ`O,5?UO$BtQ!0MxO1G6WO%[QlO1G6WO$CUQ!0LrO1G6WO$CgQ`O1G6VO$CgQ`O1G6VO9eQ`O1G6VO$CoQ`O,5?XO9eQ`O,5?XOOQO,5?X,5?XO$DTQ`O,5?XO$+YQ`O,5?XOOQO-E<k-E<kOOQS1G0a1G0aOOQS1G0c1G0cO#.lQ`O1G0cOOQ[7+(e7+(eO!&zQMhO7+(eO%[QlO7+(eO$DcQ`O7+(eO$DnQMhO7+(eO$D|Q!0MzO,5=XO$GXQ!0MzO,5=ZO$IdQ!0MzO,5=XO$KuQ!0MzO,5=ZO$NWQ!0MzO,59uO%!]Q!0MzO,5<kO%$hQ!0MzO,5<mO%&sQ!0MzO,5<{OOQ!0Lf7+&a7+&aO%)UQ!0MxO7+&aO%)xQlO'#IfO%*VQ`O,5@cO%*_Q!fO,5@cOOQ!0Lf1G0P1G0PO%*iQ`O7+&jOOQ!0Lf7+&j7+&jO%*nQ?MtO,5:fO%[QlO7+&zO%*xQ?MtO,5:bO%+VQ?MtO,5:jO%+aQ?MtO,5:lO%+kQMhO'#IiO%+uQ`O,5@hOOQ!0Lh1G0d1G0dOOQO1G1r1G1rOOQO1G1s1G1sO%+}Q!jO,5<ZO!)[QlO,5<YOOQO-E<l-E<lOOQ!0Lf7+'Y7+'YOOOW7+'e7+'eOOOW1G1|1G1|O%,YQ`O1G1|OOQ!0Lf1G2O1G2OOOOO,59o,59oO%,_Q!dO,59oOOOO-E<`-E<`OOQ!0Lh1G/X1G/XO%,fQ!0MxO7+'kOOQ!0Lh,5?^,5?^O%-YQMhO1G2fP%-aQ`O'#IrPOQ!0Lh-E<p-E<pO%-}QMjO,5?aOOQ!0Lh-E<s-E<sO%.pQMjO,5?cOOQ!0Lh-E<u-E<uO%.zQ!dO1G2wO%/RQ!dO'#CrO%/iQMhO'#KSO$$wQlO'#JvOOQ!0Lh1G2_1G2_O%/sQ`O'#IqO%0[Q`O,5@vO%0[Q`O,5@vO%0dQ`O,5@vO%0oQ`O,5@vOOQO1G2a1G2aO%0}QMjO1G2`O$+YQ`O'#K[O!,TQMhO1G2`O%1_Q(CWO'#IsO%1lQ`O,5@wO!&zQMhO,5@wO%1tQ!dO,5@wOOQ!0Lh1G2d1G2dO%4UQ!fO'#CiO%4`Q`O,5=POOQ!0Lb,5<},5<}O%4hQpO,5<}OOQ!0Lb,5=O,5=OOCwQ`O,5<}O%4sQpO,5<}OOQ!0Lb,5=R,5=RO$+YQ`O,5=VOOQO,5?`,5?`OOQO-E<r-E<rOOQ!0Lp1G2h1G2hO#$`QpO,5<}O$$wQlO,5=PO%5RQ`O,5=OO%5^QpO,5=OO!,TQMhO'#IuO%6WQMjO1G2sO!,TQMhO'#IwO%6yQMjO1G2uO%7TQMjO1G5qO%7_QMjO1G5qOOQO,5?e,5?eOOQO-E<w-E<wOOQO1G.{1G.{O!,TQMhO1G5qO!,TQMhO1G5qO!:]QpO,59wO%[QlO,59wOOQ!0Lh,5<j,5<jO%7lQ`O1G2ZO!,TQMhO1G2bO%7qQ!0MxO7+'mOOQ!0Lf7+'m7+'mO!$wQlO7+'mO%8eQ`O,5;`OOQ!0Lb,5?g,5?gOOQ!0Lb-E<y-E<yO%8jQ!dO'#K^O#(ZQ`O7+(eO4UQ!fO7+(eO$DfQ`O7+(eO%8tQ!0MvO'#CiO%9XQ!0MvO,5=SO%9lQ`O,5=SO%9tQ`O,5=SOOQ!0Lb1G5o1G5oOOQ[7+$a7+$aO!ByQ!0LrO7+$aO!CUQpO7+$aO!$wQlO7+&aO%9yQ`O'#JQO%:bQ`O,5APOOQO1G3h1G3hO9kQ`O,5APO%:bQ`O,5APO%:jQ`O,5APOOQO,5?m,5?mOOQO-E=P-E=POOQ!0Lf7+'T7+'TO%:oQ`O7+)QO9uQ!0LrO7+)QO9kQ`O7+)QO@zQ`O7+)QO%:tQ`O7+)QOOQ[7+)Q7+)QOOQ[7+(p7+(pO%:yQ!0MvO7+(mO!&zQMhO7+(mO!E^Q`O7+(nOOQ[7+(n7+(nO!&zQMhO7+(nO%;TQ`O'#KbO%;`Q`O,5=lOOQO,5?i,5?iOOQO-E<{-E<{OOQ[7+(s7+(sO%<rQpO'#HZOOQ[1G3`1G3`O!&zQMhO1G3`O%[QlO1G3`O%<yQ`O1G3`O%=UQMhO1G3`O9uQ!0LrO1G3bO$%dQ`O1G3bO9`Q`O1G3bO!CUQpO1G3bO!C^QMhO1G3bO%=dQ`O'#JPO%=xQ`O,5@}O%>QQpO,5@}OOQ!0Lb1G3c1G3cOOQ[7+$V7+$VO@zQ`O7+$VO9uQ!0LrO7+$VO%>]Q`O7+$VO%[QlO1G6lO%[QlO1G6mO%>bQ!0LrO1G6lO%>lQlO1G3kO%>sQ`O1G3kO%>xQlO1G3kOOQ[7+)T7+)TO9uQ!0LrO7+)_O`QlO7+)aOOQ['#Kh'#KhOOQ['#JS'#JSO%?PQlO,5>`OOQ[,5>`,5>`O%[QlO'#HuO%?^Q`O'#HwOOQ[,5>f,5>fO9eQ`O,5>fOOQ[,5>h,5>hOOQ[7+)j7+)jOOQ[7+)p7+)pOOQ[7+)t7+)tOOQ[7+)v7+)vO%?cQpO1G5|O%?}Q?MtO1G0zO%@XQ`O1G0zOOQO1G/s1G/sO%@dQ?MtO1G/sO?YQ`O1G/sO!)[QlO'#DmOOQO,5?P,5?POOQO-E<c-E<cOOQO,5?V,5?VOOQO-E<i-E<iO!CUQpO1G/sOOQO-E<e-E<eOOQ!0Ln1G0]1G0]OOQ!0Lf7+%u7+%uO#(ZQ`O7+%uOOQ!0Lf7+&`7+&`O?YQ`O7+&`O!CUQpO7+&`OOQO7+%x7+%xO$AlQ!0MxO7+&XOOQO7+&X7+&XO%[QlO7+&XO%@nQ!0LrO7+&XO!ByQ!0LrO7+%xO!CUQpO7+%xO%@yQ!0LrO7+&XO%AXQ!0MxO7++rO%[QlO7++rO%AiQ`O7++qO%AiQ`O7++qOOQO1G4s1G4sO9eQ`O1G4sO%AqQ`O1G4sOOQS7+%}7+%}O#(ZQ`O<<LPO4UQ!fO<<LPO%BPQ`O<<LPOOQ[<<LP<<LPO!&zQMhO<<LPO%[QlO<<LPO%BXQ`O<<LPO%BdQ!0MzO,5?aO%DoQ!0MzO,5?cO%FzQ!0MzO1G2`O%I]Q!0MzO1G2sO%KhQ!0MzO1G2uO%MsQ!fO,5?QO%[QlO,5?QOOQO-E<d-E<dO%M}Q`O1G5}OOQ!0Lf<<JU<<JUO%NVQ?MtO1G0uO&!^Q?MtO1G1PO&!eQ?MtO1G1PO&$fQ?MtO1G1PO&$mQ?MtO1G1PO&&nQ?MtO1G1PO&(oQ?MtO1G1PO&(vQ?MtO1G1PO&(}Q?MtO1G1PO&+OQ?MtO1G1PO&+VQ?MtO1G1PO&+^Q!0MxO<<JfO&-UQ?MtO1G1PO&.RQ?MvO1G1PO&/UQ?MvO'#JlO&1[Q?MtO1G1cO&1iQ?MtO1G0UO&1sQMjO,5?TOOQO-E<g-E<gO!)[QlO'#FqOOQO'#KZ'#KZOOQO1G1u1G1uO&1}Q`O1G1tO&2SQ?MtO,5?[OOOW7+'h7+'hOOOO1G/Z1G/ZO&2^Q!dO1G4xOOQ!0Lh7+(Q7+(QP!&zQMhO,5?^O!,TQMhO7+(cO&2eQ`O,5?]O9eQ`O,5?]O$+YQ`O,5?]OOQO-E<o-E<oO&2sQ`O1G6bO&2sQ`O1G6bO&2{Q`O1G6bO&3WQMjO7+'zO&3hQ!dO,5?_O&3rQ`O,5?_O!&zQMhO,5?_OOQO-E<q-E<qO&3wQ!dO1G6cO&4RQ`O1G6cO&4ZQ`O1G2kO!&zQMhO1G2kOOQ!0Lb1G2i1G2iOOQ!0Lb1G2j1G2jO%4hQpO1G2iO!CUQpO1G2iOCwQ`O1G2iOOQ!0Lb1G2q1G2qO&4`QpO1G2iO&4nQ`O1G2kO$+YQ`O1G2jOCwQ`O1G2jO$$wQlO1G2kO&4vQ`O1G2jO&5jQMjO,5?aOOQ!0Lh-E<t-E<tO&6]QMjO,5?cOOQ!0Lh-E<v-E<vO!,TQMhO7++]O&6gQMjO7++]O&6qQMjO7++]OOQ!0Lh1G/c1G/cO&7OQ`O1G/cOOQ!0Lh7+'u7+'uO&7TQMjO7+'|O&7eQ!0MxO<<KXOOQ!0Lf<<KX<<KXO&8XQ`O1G0zO!&zQMhO'#IzO&8^Q`O,5@xO&:`Q!fO<<LPO!&zQMhO1G2nO&:gQ!0LrO1G2nOOQ[<<G{<<G{O!ByQ!0LrO<<G{O&:xQ!0MxO<<I{OOQ!0Lf<<I{<<I{OOQO,5?l,5?lO&;lQ`O,5?lO&;qQ`O,5?lOOQO-E=O-E=OO&<PQ`O1G6kO&<PQ`O1G6kO9kQ`O1G6kO@zQ`O<<LlOOQ[<<Ll<<LlO&<XQ`O<<LlO9uQ!0LrO<<LlO9kQ`O<<LlOOQ[<<LX<<LXO%:yQ!0MvO<<LXOOQ[<<LY<<LYO!E^Q`O<<LYO&<^QpO'#I|O&<iQ`O,5@|O!)[QlO,5@|OOQ[1G3W1G3WOOQO'#JO'#JOO9uQ!0LrO'#JOO&<qQpO,5=uOOQ[,5=u,5=uO&<xQpO'#EgO&=PQpO'#GeO&=UQ`O7+(zO&=ZQ`O7+(zOOQ[7+(z7+(zO!&zQMhO7+(zO%[QlO7+(zO&=cQ`O7+(zOOQ[7+(|7+(|O9uQ!0LrO7+(|O$%dQ`O7+(|O9`Q`O7+(|O!CUQpO7+(|O&=nQ`O,5?kOOQO-E<}-E<}OOQO'#H^'#H^O&=yQ`O1G6iO9uQ!0LrO<<GqOOQ[<<Gq<<GqO@zQ`O<<GqO&>RQ`O7+,WO&>WQ`O7+,XO%[QlO7+,WO%[QlO7+,XOOQ[7+)V7+)VO&>]Q`O7+)VO&>bQlO7+)VO&>iQ`O7+)VOOQ[<<Ly<<LyOOQ[<<L{<<L{OOQ[-E=Q-E=QOOQ[1G3z1G3zO&>nQ`O,5>aOOQ[,5>c,5>cO&>sQ`O1G4QO9eQ`O7+&fO!)[QlO7+&fOOQO7+%_7+%_O&>xQ?MtO1G6ZO?YQ`O7+%_OOQ!0Lf<<Ia<<IaOOQ!0Lf<<Iz<<IzO?YQ`O<<IzOOQO<<Is<<IsO$AlQ!0MxO<<IsO%[QlO<<IsOOQO<<Id<<IdO!ByQ!0LrO<<IdO&?SQ!0LrO<<IsO&?_Q!0MxO<= ^O&?oQ`O<= ]OOQO7+*_7+*_O9eQ`O7+*_OOQ[ANAkANAkO&?wQ!fOANAkO!&zQMhOANAkO#(ZQ`OANAkO4UQ!fOANAkO&@OQ`OANAkO%[QlOANAkO&@WQ!0MzO7+'zO&BiQ!0MzO,5?aO&DtQ!0MzO,5?cO&GPQ!0MzO7+'|O&IbQ!fO1G4lO&IlQ?MtO7+&aO&KpQ?MvO,5=XO&MwQ?MvO,5=ZO&NXQ?MvO,5=XO&NiQ?MvO,5=ZO&NyQ?MvO,59uO'#PQ?MvO,5<kO'%SQ?MvO,5<mO''hQ?MvO,5<{O')^Q?MtO7+'kO')kQ?MtO7+'mO')xQ`O,5<]OOQO7+'`7+'`OOQ!0Lh7+*d7+*dO')}QMjO<<K}OOQO1G4w1G4wO'*UQ`O1G4wO'*aQ`O1G4wO'*oQ`O7++|O'*oQ`O7++|O!&zQMhO1G4yO'*wQ!dO1G4yO'+RQ`O7++}O'+ZQ`O7+(VO'+fQ!dO7+(VOOQ!0Lb7+(T7+(TOOQ!0Lb7+(U7+(UO!CUQpO7+(TOCwQ`O7+(TO'+pQ`O7+(VO!&zQMhO7+(VO$+YQ`O7+(UO'+uQ`O7+(VOCwQ`O7+(UO'+}QMjO<<NwO!,TQMhO<<NwOOQ!0Lh7+$}7+$}O',XQ!dO,5?fOOQO-E<x-E<xO',cQ!0MvO7+(YO!&zQMhO7+(YOOQ[AN=gAN=gO9kQ`O1G5WOOQO1G5W1G5WO',sQ`O1G5WO',xQ`O7+,VO',xQ`O7+,VO9uQ!0LrOANBWO@zQ`OANBWOOQ[ANBWANBWO'-QQ`OANBWOOQ[ANAsANAsOOQ[ANAtANAtO'-VQ`O,5?hOOQO-E<z-E<zO'-bQ?MtO1G6hOOQO,5?j,5?jOOQO-E<|-E<|OOQ[1G3a1G3aO'-lQ`O,5=POOQ[<<Lf<<LfO!&zQMhO<<LfO&=UQ`O<<LfO'-qQ`O<<LfO%[QlO<<LfOOQ[<<Lh<<LhO9uQ!0LrO<<LhO$%dQ`O<<LhO9`Q`O<<LhO'-yQpO1G5VO'.UQ`O7+,TOOQ[AN=]AN=]O9uQ!0LrOAN=]OOQ[<= r<= rOOQ[<= s<= sO'.^Q`O<= rO'.cQ`O<= sOOQ[<<Lq<<LqO'.hQ`O<<LqO'.mQlO<<LqOOQ[1G3{1G3{O?YQ`O7+)lO'.tQ`O<<JQO'/PQ?MtO<<JQOOQO<<Hy<<HyOOQ!0LfAN?fAN?fOOQOAN?_AN?_O$AlQ!0MxOAN?_OOQOAN?OAN?OO%[QlOAN?_OOQO<<My<<MyOOQ[G27VG27VO!&zQMhOG27VO#(ZQ`OG27VO'/ZQ!fOG27VO4UQ!fOG27VO'/bQ`OG27VO'/jQ?MtO<<JfO'/wQ?MvO1G2`O'1mQ?MvO,5?aO'3pQ?MvO,5?cO'5sQ?MvO1G2sO'7vQ?MvO1G2uO'9yQ?MtO<<KXO':WQ?MtO<<I{OOQO1G1w1G1wO!,TQMhOANAiOOQO7+*c7+*cO':eQ`O7+*cO':pQ`O<= hO':xQ!dO7+*eOOQ!0Lb<<Kq<<KqO$+YQ`O<<KqOCwQ`O<<KqO';SQ`O<<KqO!&zQMhO<<KqOOQ!0Lb<<Ko<<KoO!CUQpO<<KoO';_Q!dO<<KqOOQ!0Lb<<Kp<<KpO';iQ`O<<KqO!&zQMhO<<KqO$+YQ`O<<KpO';nQMjOANDcO';xQ!0MvO<<KtOOQO7+*r7+*rO9kQ`O7+*rO'<YQ`O<= qOOQ[G27rG27rO9uQ!0LrOG27rO@zQ`OG27rO!)[QlO1G5SO'<bQ`O7+,SO'<jQ`O1G2kO&=UQ`OANBQOOQ[ANBQANBQO!&zQMhOANBQO'<oQ`OANBQOOQ[ANBSANBSO9uQ!0LrOANBSO$%dQ`OANBSOOQO'#H_'#H_OOQO7+*q7+*qOOQ[G22wG22wOOQ[ANE^ANE^OOQ[ANE_ANE_OOQ[ANB]ANB]O'<wQ`OANB]OOQ[<<MW<<MWO!)[QlOAN?lOOQOG24yG24yO$AlQ!0MxOG24yO#(ZQ`OLD,qOOQ[LD,qLD,qO!&zQMhOLD,qO'<|Q!fOLD,qO'=TQ?MvO7+'zO'>yQ?MvO,5?aO'@|Q?MvO,5?cO'CPQ?MvO7+'|O'DuQMjOG27TOOQO<<M}<<M}OOQ!0LbANA]ANA]O$+YQ`OANA]OCwQ`OANA]O'EVQ!dOANA]OOQ!0LbANAZANAZO'E^Q`OANA]O!&zQMhOANA]O'EiQ!dOANA]OOQ!0LbANA[ANA[OOQO<<N^<<N^OOQ[LD-^LD-^O9uQ!0LrOLD-^O'EsQ?MtO7+*nOOQO'#Gf'#GfOOQ[G27lG27lO&=UQ`OG27lO!&zQMhOG27lOOQ[G27nG27nO9uQ!0LrOG27nOOQ[G27wG27wO'E}Q?MtOG25WOOQOLD*eLD*eOOQ[!$(!]!$(!]O#(ZQ`O!$(!]O!&zQMhO!$(!]O'FXQ!0MzOG27TOOQ!0LbG26wG26wO$+YQ`OG26wO'HjQ`OG26wOCwQ`OG26wO'HuQ!dOG26wO!&zQMhOG26wOOQ[!$(!x!$(!xOOQ[LD-WLD-WO&=UQ`OLD-WOOQ[LD-YLD-YOOQ[!)9Ew!)9EwO#(ZQ`O!)9EwOOQ!0LbLD,cLD,cO$+YQ`OLD,cOCwQ`OLD,cO'H|Q`OLD,cO'IXQ!dOLD,cOOQ[!$(!r!$(!rOOQ[!.K;c!.K;cO'I`Q?MvOG27TOOQ!0Lb!$( }!$( }O$+YQ`O!$( }OCwQ`O!$( }O'KUQ`O!$( }OOQ!0Lb!)9Ei!)9EiO$+YQ`O!)9EiOCwQ`O!)9EiOOQ!0Lb!.K;T!.K;TO$+YQ`O!.K;TOOQ!0Lb!4/0o!4/0oO!)[QlO'#DzO1PQ`O'#EXO'KaQ!fO'#JrO'KhQ!L^O'#DvO'KoQlO'#EOO'KvQ!fO'#CiO'N^Q!fO'#CiO!)[QlO'#EQO'NnQlO,5;ZO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO'#IpO(!qQ`O,5<iO!)[QlO,5;eO(!yQMhO,5;eO($dQMhO,5;eO!)[QlO,5;wO!&zQMhO'#GmO(!yQMhO'#GmO!&zQMhO'#GoO(!yQMhO'#GoO1SQ`O'#DZO1SQ`O'#DZO!&zQMhO'#GPO(!yQMhO'#GPO!&zQMhO'#GRO(!yQMhO'#GRO!&zQMhO'#GaO(!yQMhO'#GaO!)[QlO,5:jO($kQpO'#D_O($uQpO'#JvO!)[QlO,5@oO'NnQlO1G0uO(%PQ?MtO'#CiO!)[QlO1G2PO!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO(%ZQ!dO'#CrO!&zQMhO,5<tO(!yQMhO,5<tO'NnQlO1G2RO!)[QlO7+&zO!&zQMhO1G2`O(!yQMhO1G2`O!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO!&zQMhO1G2bO(!yQMhO1G2bO'NnQlO7+'mO'NnQlO7+&aO!&zQMhOANAiO(!yQMhOANAiO(%nQ`O'#EoO(%sQ`O'#EoO(%{Q`O'#F]O(&QQ`O'#EyO(&VQ`O'#KTO(&bQ`O'#KRO(&mQ`O,5;ZO(&rQMjO,5<eO(&yQ`O'#GYO('OQ`O'#GYO('TQ`O,5<eO(']Q`O,5<gO('eQ`O,5;ZO('mQ?MtO1G1`O('tQ`O,5<tO('yQ`O,5<tO((OQ`O,5<vO((TQ`O,5<vO((YQ`O1G2RO((_Q`O1G0uO((dQMjO<<K}O((kQMjO<<K}O((rQMhO'#F|O9`Q`O'#F{OAuQ`O'#EnO!)[QlO,5;tO!3oQ`O'#GYO!3oQ`O'#GYO!3oQ`O'#G[O!3oQ`O'#G[O!,TQMhO7+(cO!,TQMhO7+(cO%.zQ!dO1G2wO%.zQ!dO1G2wO!&zQMhO,5=]O!&zQMhO,5=]",
        stateData: "()x~O'|OS'}OSTOS(ORQ~OPYOQYOSfOY!VOaqOdzOeyOl!POpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!uwO!xxO!|]O$W|O$niO%h}O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO&W!WO&^!XO&`!YO&b!ZO&d![O&g!]O&m!^O&s!_O&u!`O&w!aO&y!bO&{!cO(TSO(VTO(YUO(aVO(o[O~OWtO~P`OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa!wOs!nO!S!oO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!xO#W!pO#X!pO#[!zO#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O(O!{O~OP]XR]X[]Xa]Xj]Xr]X!Q]X!S]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X'z]X(a]X(r]X(y]X(z]X~O!g%RX~P(qO_!}O(V#PO(W!}O(X#PO~O_#QO(X#PO(Y#PO(Z#QO~Ox#SO!U#TO(b#TO(c#VO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T<ZO(VTO(YUO(aVO(o[O~O![#ZO!]#WO!Y(hP!Y(vP~P+}O!^#cO~P`OPYOQYOSfOd!jOe!iOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(VTO(YUO(aVO(o[O~Op#mO![#iO!|]O#i#lO#j#iO(T<[O!k(sP~P.iO!l#oO(T#nO~O!x#sO!|]O%h#tO~O#k#uO~O!g#vO#k#uO~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!]$_O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa(fX'z(fX'w(fX!k(fX!Y(fX!_(fX%i(fX!g(fX~P1qO#S$dO#`$eO$Q$eOP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX!_(gX%i(gX~Oa(gX'z(gX'w(gX!Y(gX!k(gXv(gX!g(gX~P4UO#`$eO~O$]$hO$_$gO$f$mO~OSfO!_$nO$i$oO$k$qO~Oh%VOj%dOk%dOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T$sO(VTO(YUO(a$uO(y$}O(z%POg(^P~Ol%[O~P7eO!l%eO~O!S%hO!_%iO(T%gO~O!g%mO~Oa%nO'z%nO~O!Q%rO~P%[O(U!lO~P%[O%n%vO~P%[Oh%VO!l%eO(T%gO(U!lO~Oe%}O!l%eO(T%gO~Oj$RO~O!_&PO(T%gO(U!lO(VTO(YUO`)WP~O!Q&SO!l&RO%j&VO&T&WO~P;SO!x#sO~O%s&YO!S)SX!_)SX(T)SX~O(T&ZO~Ol!PO!u&`O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO~Od&eOe&dO!x&bO%h&cO%{&aO~P<bOd&hOeyOl!PO!_&gO!u&`O!xxO!|]O%h}O%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO~Ob&kO#`&nO%j&iO(U!lO~P=gO!l&oO!u&sO~O!l#oO~O!_XO~Oa%nO'x&{O'z%nO~Oa%nO'x'OO'z%nO~Oa%nO'x'QO'z%nO~O'w]X!Y]Xv]X!k]X&[]X!_]X%i]X!g]X~P(qO!b'_O!c'WO!d'WO(U!lO(VTO(YUO~Os'UO!S'TO!['XO(e'SO!^(iP!^(xP~P@nOn'bO!_'`O(T%gO~Oe'gO!l%eO(T%gO~O!Q&SO!l&RO~Os!nO!S!oO!|<VO#T!pO#U!pO#W!pO#X!pO(U!lO(VTO(YUO(e!mO(o!sO~O!b'mO!c'lO!d'lO#V!pO#['nO#]'nO~PBYOa%nOh%VO!g#vO!l%eO'z%nO(r'pO~O!p'tO#`'rO~PChOs!nO!S!oO(VTO(YUO(e!mO(o!sO~O!_XOs(mX!S(mX!b(mX!c(mX!d(mX!|(mX#T(mX#U(mX#V(mX#W(mX#X(mX#[(mX#](mX(U(mX(V(mX(Y(mX(e(mX(o(mX~O!c'lO!d'lO(U!lO~PDWO(P'xO(Q'xO(R'zO~O_!}O(V'|O(W!}O(X'|O~O_#QO(X'|O(Y'|O(Z#QO~Ov(OO~P%[Ox#SO!U#TO(b#TO(c(RO~O![(TO!Y'WX!Y'^X!]'WX!]'^X~P+}O!](VO!Y(hX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!](VO!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~O!Y(hX~PHRO!Y([O~O!Y(uX!](uX!g(uX!k(uX(r(uX~O#`(uX#k#dX!^(uX~PJUO#`(]O!Y(wX!](wX~O!](^O!Y(vX~O!Y(aO~O#`$eO~PJUO!^(bO~P`OR#zO!Q#yO!S#{O!l#xO(aVOP!na[!naj!nar!na!]!na!p!na#R!na#n!na#o!na#p!na#q!na#r!na#s!na#t!na#u!na#v!na#x!na#z!na#{!na(r!na(y!na(z!na~Oa!na'z!na'w!na!Y!na!k!nav!na!_!na%i!na!g!na~PKlO!k(cO~O!g#vO#`(dO(r'pO!](tXa(tX'z(tX~O!k(tX~PNXO!S%hO!_%iO!|]O#i(iO#j(hO(T%gO~O!](jO!k(sX~O!k(lO~O!S%hO!_%iO#j(hO(T%gO~OP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~O!g#vO!k(gX~P! uOR(nO!Q(mO!l#xO#S$dO!|!{a!S!{a~O!x!{a%h!{a!_!{a#i!{a#j!{a(T!{a~P!#vO!x(rO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~O#k(xO~O![(zO!k(kP~P%[O(e(|O(o[O~O!S)OO!l#xO(e(|O(o[O~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]$_Oa$qa'z$qa'w$qa!k$qa!Y$qa!_$qa%i$qa!g$qa~Ol)dO~P!&zOh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Og(pP~P!,TO!Q)iO!g)hO!_$^X$Z$^X$]$^X$_$^X$f$^X~O!g)hO!_({X$Z({X$]({X$_({X$f({X~O!Q)iO~P!.^O!Q)iO!_({X$Z({X$]({X$_({X$f({X~O!_)kO$Z)oO$])jO$_)jO$f)pO~O![)sO~P!)[O$]$hO$_$gO$f)wO~On$zX!Q$zX#S$zX'y$zX(y$zX(z$zX~OgmXg$zXnmX!]mX#`mX~P!0SOx)yO(b)zO(c)|O~On*VO!Q*OO'y*PO(y$}O(z%PO~Og)}O~P!1WOg*WO~Oh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S*YO!_*ZO!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op*`O![*^O(T*XO!k)OP~P!1uO#k*aO~O!l*bO~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T*dO(VTO(YUO(a$uO(y$}O(z%PO~O![*gO!Y)PP~P!3tOr*sOs!nO!S*iO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO(e!mO~O!^*pO~P!5iO#S$dOn(`X!Q(`X'y(`X(y(`X(z(`X!](`X#`(`X~Og(`X$O(`X~P!6kOn*xO#`*wOg(_X!](_X~O!]*yOg(^X~Oj%dOk%dOl%dO(T&ZOg(^P~Os*|O~Og)}O(T&ZO~O!l+SO~O(T(vO~Op+WO!S%hO![#iO!_%iO!|]O#i#lO#j#iO(T%gO!k(sP~O!g#vO#k+XO~O!S%hO![+ZO!](^O!_%iO(T%gO!Y(vP~Os'[O!S+]O![+[O(VTO(YUO(e(|O~O!^(xP~P!9|O!]+^Oa)TX'z)TX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa!ja!]!ja'z!ja'w!ja!Y!ja!k!jav!ja!_!ja%i!ja!g!ja~P!:tOR#zO!Q#yO!S#{O!l#xO(aVOP!ra[!raj!rar!ra!]!ra!p!ra#R!ra#n!ra#o!ra#p!ra#q!ra#r!ra#s!ra#t!ra#u!ra#v!ra#x!ra#z!ra#{!ra(r!ra(y!ra(z!ra~Oa!ra'z!ra'w!ra!Y!ra!k!rav!ra!_!ra%i!ra!g!ra~P!=[OR#zO!Q#yO!S#{O!l#xO(aVOP!ta[!taj!tar!ta!]!ta!p!ta#R!ta#n!ta#o!ta#p!ta#q!ta#r!ta#s!ta#t!ta#u!ta#v!ta#x!ta#z!ta#{!ta(r!ta(y!ta(z!ta~Oa!ta'z!ta'w!ta!Y!ta!k!tav!ta!_!ta%i!ta!g!ta~P!?rOh%VOn+gO!_'`O%i+fO~O!g+iOa(]X!_(]X'z(]X!](]X~Oa%nO!_XO'z%nO~Oh%VO!l%eO~Oh%VO!l%eO(T%gO~O!g#vO#k(xO~Ob+tO%j+uO(T+qO(VTO(YUO!^)XP~O!]+vO`)WX~O[+zO~O`+{O~O!_&PO(T%gO(U!lO`)WP~O%j,OO~P;SOh%VO#`,SO~Oh%VOn,VO!_$|O~O!_,XO~O!Q,ZO!_XO~O%n%vO~O!x,`O~Oe,eO~Ob,fO(T#nO(VTO(YUO!^)VP~Oe%}O~O%j!QO(T&ZO~P=gO[,kO`,jO~OPYOQYOSfOdzOeyOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!iuO!lZO!oYO!pYO!qYO!svO!xxO!|]O$niO%h}O(VTO(YUO(aVO(o[O~O!_!eO!u!gO$W!kO(T!dO~P!FyO`,jOa%nO'z%nO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa,pOl!OO!uwO%l!OO%m!OO%n!OO~P!IcO!l&oO~O&^,vO~O!_,xO~O&o,zO&q,{OP&laQ&laS&laY&laa&lad&lae&lal&lap&lar&las&lat&laz&la|&la!O&la!S&la!W&la!X&la!_&la!i&la!l&la!o&la!p&la!q&la!s&la!u&la!x&la!|&la$W&la$n&la%h&la%j&la%l&la%m&la%n&la%q&la%s&la%v&la%w&la%y&la&W&la&^&la&`&la&b&la&d&la&g&la&m&la&s&la&u&la&w&la&y&la&{&la'w&la(T&la(V&la(Y&la(a&la(o&la!^&la&e&lab&la&j&la~O(T-QO~Oh!eX!]!RX!^!RX!g!RX!g!eX!l!eX#`!RX~O!]!eX!^!eX~P#!iO!g-VO#`-UOh(jX!]#hX!^#hX!g(jX!l(jX~O!](jX!^(jX~P##[Oh%VO!g-XO!l%eO!]!aX!^!aX~Os!nO!S!oO(VTO(YUO(e!mO~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(VTO(YUO(aVO(o[O~O(T=QO~P#$qO!]-]O!^(iX~O!^-_O~O!g-VO#`-UO!]#hX!^#hX~O!]-`O!^(xX~O!^-bO~O!c-cO!d-cO(U!lO~P#$`O!^-fO~P'_On-iO!_'`O~O!Y-nO~Os!{a!b!{a!c!{a!d!{a#T!{a#U!{a#V!{a#W!{a#X!{a#[!{a#]!{a(U!{a(V!{a(Y!{a(e!{a(o!{a~P!#vO!p-sO#`-qO~PChO!c-uO!d-uO(U!lO~PDWOa%nO#`-qO'z%nO~Oa%nO!g#vO#`-qO'z%nO~Oa%nO!g#vO!p-sO#`-qO'z%nO(r'pO~O(P'xO(Q'xO(R-zO~Ov-{O~O!Y'Wa!]'Wa~P!:tO![.PO!Y'WX!]'WX~P%[O!](VO!Y(ha~O!Y(ha~PHRO!](^O!Y(va~O!S%hO![.TO!_%iO(T%gO!Y'^X!]'^X~O#`.VO!](ta!k(taa(ta'z(ta~O!g#vO~P#,wO!](jO!k(sa~O!S%hO!_%iO#j.ZO(T%gO~Op.`O!S%hO![.]O!_%iO!|]O#i._O#j.]O(T%gO!]'aX!k'aX~OR.dO!l#xO~Oh%VOn.gO!_'`O%i.fO~Oa#ci!]#ci'z#ci'w#ci!Y#ci!k#civ#ci!_#ci%i#ci!g#ci~P!:tOn>]O!Q*OO'y*PO(y$}O(z%PO~O#k#_aa#_a#`#_a'z#_a!]#_a!k#_a!_#_a!Y#_a~P#/sO#k(`XP(`XR(`X[(`Xa(`Xj(`Xr(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X'z(`X(a(`X(r(`X!k(`X!Y(`X'w(`Xv(`X!_(`X%i(`X!g(`X~P!6kO!].tO!k(kX~P!:tO!k.wO~O!Y.yO~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mia#mij#mir#mi!]#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#n#mi~P#3cO#n$OO~P#3cOP$[OR#zOr$aO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO[#mia#mij#mi!]#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#r#mi~P#6QO#r$QO~P#6QOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO(aVOa#mi!]#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#v#mi~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO(aVO(z#}Oa#mi!]#mi#z#mi#{#mi'z#mi(r#mi(y#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#x$UO~P#;VO#x#mi~P#;VO#v$SO~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO(aVO(y#|O(z#}Oa#mi!]#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#z#mi~P#={O#z$WO~P#={OP]XR]X[]Xj]Xr]X!Q]X!S]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X!]]X!^]X~O$O]X~P#@jOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO#z<gO#{<hO(aVO(r$YO(y#|O(z#}O~O$O.{O~P#BwO#S$dO#`<nO$Q<nO$O(gX!^(gX~P! uOa'da!]'da'z'da'w'da!k'da!Y'dav'da!_'da%i'da!g'da~P!:tO[#mia#mij#mir#mi!]#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO(y#mi(z#mi~P#EyOn>]O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P#EyO!]/POg(pX~P!1WOg/RO~Oa$Pi!]$Pi'z$Pi'w$Pi!Y$Pi!k$Piv$Pi!_$Pi%i$Pi!g$Pi~P!:tO$]/SO$_/SO~O$]/TO$_/TO~O!g)hO#`/UO!_$cX$Z$cX$]$cX$_$cX$f$cX~O![/VO~O!_)kO$Z/XO$])jO$_)jO$f/YO~O!]<iO!^(fX~P#BwO!^/ZO~O!g)hO$f({X~O$f/]O~Ov/^O~P!&zOx)yO(b)zO(c/aO~O!S/dO~O(y$}On%aa!Q%aa'y%aa(z%aa!]%aa#`%aa~Og%aa$O%aa~P#L{O(z%POn%ca!Q%ca'y%ca(y%ca!]%ca#`%ca~Og%ca$O%ca~P#MnO!]fX!gfX!kfX!k$zX(rfX~P!0SOp%WO![/mO!](^O(T/lO!Y(vP!Y)PP~P!1uOr*sO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO~Os<}O!S/nO![+[O!^*pO(e<|O!^(xP~P$ [O!k/oO~P#/sO!]/pO!g#vO(r'pO!k)OX~O!k/uO~OnoX!QoX'yoX(yoX(zoX~O!g#vO!koX~P$#OOp/wO!S%hO![*^O!_%iO(T%gO!k)OP~O#k/xO~O!Y$zX!]$zX!g%RX~P!0SO!]/yO!Y)PX~P#/sO!g/{O~O!Y/}O~OpkO(T0OO~P.iOh%VOr0TO!g#vO!l%eO(r'pO~O!g+iO~Oa%nO!]0XO'z%nO~O!^0ZO~P!5iO!c0[O!d0[O(U!lO~P#$`Os!nO!S0]O(VTO(YUO(e!mO~O#[0_O~Og%aa!]%aa#`%aa$O%aa~P!1WOg%ca!]%ca#`%ca$O%ca~P!1WOj%dOk%dOl%dO(T&ZOg'mX!]'mX~O!]*yOg(^a~Og0hO~On0jO#`0iOg(_a!](_a~OR0kO!Q0kO!S0lO#S$dOn}a'y}a(y}a(z}a!]}a#`}a~Og}a$O}a~P$(cO!Q*OO'y*POn$sa(y$sa(z$sa!]$sa#`$sa~Og$sa$O$sa~P$)_O!Q*OO'y*POn$ua(y$ua(z$ua!]$ua#`$ua~Og$ua$O$ua~P$*QO#k0oO~Og%Ta!]%Ta#`%Ta$O%Ta~P!1WO!g#vO~O#k0rO~O!]+^Oa)Ta'z)Ta~OR#zO!Q#yO!S#{O!l#xO(aVOP!ri[!rij!rir!ri!]!ri!p!ri#R!ri#n!ri#o!ri#p!ri#q!ri#r!ri#s!ri#t!ri#u!ri#v!ri#x!ri#z!ri#{!ri(r!ri(y!ri(z!ri~Oa!ri'z!ri'w!ri!Y!ri!k!riv!ri!_!ri%i!ri!g!ri~P$+oOh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op0{O%]0|O(T0zO~P$.VO!g+iOa(]a!_(]a'z(]a!](]a~O#k1SO~O[]X!]fX!^fX~O!]1TO!^)XX~O!^1VO~O[1WO~Ob1YO(T+qO(VTO(YUO~O!_&PO(T%gO`'uX!]'uX~O!]+vO`)Wa~O!k1]O~P!:tO[1`O~O`1aO~O#`1fO~On1iO!_$|O~O(e(|O!^)UP~Oh%VOn1rO!_1oO%i1qO~O[1|O!]1zO!^)VX~O!^1}O~O`2POa%nO'z%nO~O(T#nO(VTO(YUO~O#S$dO#`$eO$Q$eOP(gXR(gX[(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~Oj2SO&[2TOa(gX~P$3pOj2SO#`$eO&[2TO~Oa2VO~P%[Oa2XO~O&e2[OP&ciQ&ciS&ciY&cia&cid&cie&cil&cip&cir&cis&cit&ciz&ci|&ci!O&ci!S&ci!W&ci!X&ci!_&ci!i&ci!l&ci!o&ci!p&ci!q&ci!s&ci!u&ci!x&ci!|&ci$W&ci$n&ci%h&ci%j&ci%l&ci%m&ci%n&ci%q&ci%s&ci%v&ci%w&ci%y&ci&W&ci&^&ci&`&ci&b&ci&d&ci&g&ci&m&ci&s&ci&u&ci&w&ci&y&ci&{&ci'w&ci(T&ci(V&ci(Y&ci(a&ci(o&ci!^&cib&ci&j&ci~Ob2bO!^2`O&j2aO~P`O!_XO!l2dO~O&q,{OP&liQ&liS&liY&lia&lid&lie&lil&lip&lir&lis&lit&liz&li|&li!O&li!S&li!W&li!X&li!_&li!i&li!l&li!o&li!p&li!q&li!s&li!u&li!x&li!|&li$W&li$n&li%h&li%j&li%l&li%m&li%n&li%q&li%s&li%v&li%w&li%y&li&W&li&^&li&`&li&b&li&d&li&g&li&m&li&s&li&u&li&w&li&y&li&{&li'w&li(T&li(V&li(Y&li(a&li(o&li!^&li&e&lib&li&j&li~O!Y2jO~O!]!aa!^!aa~P#BwOs!nO!S!oO![2pO(e!mO!]'XX!^'XX~P@nO!]-]O!^(ia~O!]'_X!^'_X~P!9|O!]-`O!^(xa~O!^2wO~P'_Oa%nO#`3QO'z%nO~Oa%nO!g#vO#`3QO'z%nO~Oa%nO!g#vO!p3UO#`3QO'z%nO(r'pO~Oa%nO'z%nO~P!:tO!]$_Ov$qa~O!Y'Wi!]'Wi~P!:tO!](VO!Y(hi~O!](^O!Y(vi~O!Y(wi!](wi~P!:tO!](ti!k(tia(ti'z(ti~P!:tO#`3WO!](ti!k(tia(ti'z(ti~O!](jO!k(si~O!S%hO!_%iO!|]O#i3]O#j3[O(T%gO~O!S%hO!_%iO#j3[O(T%gO~On3dO!_'`O%i3cO~Oh%VOn3dO!_'`O%i3cO~O#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aav%aa!_%aa%i%aa!g%aa~P#L{O#k%caP%caR%ca[%caa%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%cav%ca!_%ca%i%ca!g%ca~P#MnO#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!]%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aa#`%aav%aa!_%aa%i%aa!g%aa~P#/sO#k%caP%caR%ca[%caa%caj%car%ca!S%ca!]%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%ca#`%cav%ca!_%ca%i%ca!g%ca~P#/sO#k}aP}a[}aa}aj}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a'z}a(a}a(r}a!k}a!Y}a'w}av}a!_}a%i}a!g}a~P$(cO#k$saP$saR$sa[$saa$saj$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa'z$sa(a$sa(r$sa!k$sa!Y$sa'w$sav$sa!_$sa%i$sa!g$sa~P$)_O#k$uaP$uaR$ua[$uaa$uaj$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua'z$ua(a$ua(r$ua!k$ua!Y$ua'w$uav$ua!_$ua%i$ua!g$ua~P$*QO#k%TaP%TaR%Ta[%Taa%Taj%Tar%Ta!S%Ta!]%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta'z%Ta(a%Ta(r%Ta!k%Ta!Y%Ta'w%Ta#`%Tav%Ta!_%Ta%i%Ta!g%Ta~P#/sOa#cq!]#cq'z#cq'w#cq!Y#cq!k#cqv#cq!_#cq%i#cq!g#cq~P!:tO![3lO!]'YX!k'YX~P%[O!].tO!k(ka~O!].tO!k(ka~P!:tO!Y3oO~O$O!na!^!na~PKlO$O!ja!]!ja!^!ja~P#BwO$O!ra!^!ra~P!=[O$O!ta!^!ta~P!?rOg']X!]']X~P!,TO!]/POg(pa~OSfO!_4TO$d4UO~O!^4YO~Ov4ZO~P#/sOa$mq!]$mq'z$mq'w$mq!Y$mq!k$mqv$mq!_$mq%i$mq!g$mq~P!:tO!Y4]O~P!&zO!S4^O~O!Q*OO'y*PO(z%POn'ia(y'ia!]'ia#`'ia~Og'ia$O'ia~P%-fO!Q*OO'y*POn'ka(y'ka(z'ka!]'ka#`'ka~Og'ka$O'ka~P%.XO(r$YO~P#/sO!YfX!Y$zX!]fX!]$zX!g%RX#`fX~P!0SOp%WO(T=WO~P!1uOp4bO!S%hO![4aO!_%iO(T%gO!]'eX!k'eX~O!]/pO!k)Oa~O!]/pO!g#vO!k)Oa~O!]/pO!g#vO(r'pO!k)Oa~Og$|i!]$|i#`$|i$O$|i~P!1WO![4jO!Y'gX!]'gX~P!3tO!]/yO!Y)Pa~O!]/yO!Y)Pa~P#/sOP]XR]X[]Xj]Xr]X!Q]X!S]X!Y]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~Oj%YX!g%YX~P%2OOj4oO!g#vO~Oh%VO!g#vO!l%eO~Oh%VOr4tO!l%eO(r'pO~Or4yO!g#vO(r'pO~Os!nO!S4zO(VTO(YUO(e!mO~O(y$}On%ai!Q%ai'y%ai(z%ai!]%ai#`%ai~Og%ai$O%ai~P%5oO(z%POn%ci!Q%ci'y%ci(y%ci!]%ci#`%ci~Og%ci$O%ci~P%6bOg(_i!](_i~P!1WO#`5QOg(_i!](_i~P!1WO!k5VO~Oa$oq!]$oq'z$oq'w$oq!Y$oq!k$oqv$oq!_$oq%i$oq!g$oq~P!:tO!Y5ZO~O!]5[O!_)QX~P#/sOa$zX!_$zX%^]X'z$zX!]$zX~P!0SO%^5_OaoX!_oX'zoX!]oX~P$#OOp5`O(T#nO~O%^5_O~Ob5fO%j5gO(T+qO(VTO(YUO!]'tX!^'tX~O!]1TO!^)Xa~O[5kO~O`5lO~O[5pO~Oa%nO'z%nO~P#/sO!]5uO#`5wO!^)UX~O!^5xO~Or6OOs!nO!S*iO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!pO#W!pO#X!pO#[5}O#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O!^5|O~P%;eOn6TO!_1oO%i6SO~Oh%VOn6TO!_1oO%i6SO~Ob6[O(T#nO(VTO(YUO!]'sX!^'sX~O!]1zO!^)Va~O(VTO(YUO(e6^O~O`6bO~Oj6eO&[6fO~PNXO!k6gO~P%[Oa6iO~Oa6iO~P%[Ob2bO!^6nO&j2aO~P`O!g6pO~O!g6rOh(ji!](ji!^(ji!g(ji!l(jir(ji(r(ji~O!]#hi!^#hi~P#BwO#`6sO!]#hi!^#hi~O!]!ai!^!ai~P#BwOa%nO#`6|O'z%nO~Oa%nO!g#vO#`6|O'z%nO~O!](tq!k(tqa(tq'z(tq~P!:tO!](jO!k(sq~O!S%hO!_%iO#j7TO(T%gO~O!_'`O%i7WO~On7[O!_'`O%i7WO~O#k'iaP'iaR'ia['iaa'iaj'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia'z'ia(a'ia(r'ia!k'ia!Y'ia'w'iav'ia!_'ia%i'ia!g'ia~P%-fO#k'kaP'kaR'ka['kaa'kaj'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka'z'ka(a'ka(r'ka!k'ka!Y'ka'w'kav'ka!_'ka%i'ka!g'ka~P%.XO#k$|iP$|iR$|i[$|ia$|ij$|ir$|i!S$|i!]$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i'z$|i(a$|i(r$|i!k$|i!Y$|i'w$|i#`$|iv$|i!_$|i%i$|i!g$|i~P#/sO#k%aiP%aiR%ai[%aia%aij%air%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai'z%ai(a%ai(r%ai!k%ai!Y%ai'w%aiv%ai!_%ai%i%ai!g%ai~P%5oO#k%ciP%ciR%ci[%cia%cij%cir%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci'z%ci(a%ci(r%ci!k%ci!Y%ci'w%civ%ci!_%ci%i%ci!g%ci~P%6bO!]'Ya!k'Ya~P!:tO!].tO!k(ki~O$O#ci!]#ci!^#ci~P#BwOP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mij#mir#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#n#mi~P%NdO#n<_O~P%NdOP$[OR#zOr<kO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO[#mij#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#r#mi~P&!lO#r<aO~P&!lOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO(aVO#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#v#mi~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO(aVO(z#}O#z#mi#{#mi$O#mi(r#mi(y#mi!]#mi!^#mi~O#x<eO~P&&uO#x#mi~P&&uO#v<cO~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO(aVO(y#|O(z#}O#{#mi$O#mi(r#mi!]#mi!^#mi~O#z#mi~P&)UO#z<gO~P&)UOa#|y!]#|y'z#|y'w#|y!Y#|y!k#|yv#|y!_#|y%i#|y!g#|y~P!:tO[#mij#mir#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi!]#mi!^#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO(y#mi(z#mi~P&,QOn>^O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P&,QO#S$dOP(`XR(`X[(`Xj(`Xn(`Xr(`X!Q(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X$O(`X'y(`X(a(`X(r(`X(y(`X(z(`X!](`X!^(`X~O$O$Pi!]$Pi!^$Pi~P#BwO$O!ri!^!ri~P$+oOg']a!]']a~P!1WO!^7nO~O!]'da!^'da~P#BwO!Y7oO~P#/sO!g#vO(r'pO!]'ea!k'ea~O!]/pO!k)Oi~O!]/pO!g#vO!k)Oi~Og$|q!]$|q#`$|q$O$|q~P!1WO!Y'ga!]'ga~P#/sO!g7vO~O!]/yO!Y)Pi~P#/sO!]/yO!Y)Pi~O!Y7yO~Oh%VOr8OO!l%eO(r'pO~Oj8QO!g#vO~Or8TO!g#vO(r'pO~O!Q*OO'y*PO(z%POn'ja(y'ja!]'ja#`'ja~Og'ja$O'ja~P&5RO!Q*OO'y*POn'la(y'la(z'la!]'la#`'la~Og'la$O'la~P&5tOg(_q!](_q~P!1WO#`8VOg(_q!](_q~P!1WO!Y8WO~Og%Oq!]%Oq#`%Oq$O%Oq~P!1WOa$oy!]$oy'z$oy'w$oy!Y$oy!k$oyv$oy!_$oy%i$oy!g$oy~P!:tO!g6rO~O!]5[O!_)Qa~O!_'`OP$TaR$Ta[$Taj$Tar$Ta!Q$Ta!S$Ta!]$Ta!l$Ta!p$Ta#R$Ta#n$Ta#o$Ta#p$Ta#q$Ta#r$Ta#s$Ta#t$Ta#u$Ta#v$Ta#x$Ta#z$Ta#{$Ta(a$Ta(r$Ta(y$Ta(z$Ta~O%i7WO~P&8fO%^8[Oa%[i!_%[i'z%[i!]%[i~Oa#cy!]#cy'z#cy'w#cy!Y#cy!k#cyv#cy!_#cy%i#cy!g#cy~P!:tO[8^O~Ob8`O(T+qO(VTO(YUO~O!]1TO!^)Xi~O`8dO~O(e(|O!]'pX!^'pX~O!]5uO!^)Ua~O!^8nO~P%;eO(o!sO~P$&YO#[8oO~O!_1oO~O!_1oO%i8qO~On8tO!_1oO%i8qO~O[8yO!]'sa!^'sa~O!]1zO!^)Vi~O!k8}O~O!k9OO~O!k9RO~O!k9RO~P%[Oa9TO~O!g9UO~O!k9VO~O!](wi!^(wi~P#BwOa%nO#`9_O'z%nO~O!](ty!k(tya(ty'z(ty~P!:tO!](jO!k(sy~O%i9bO~P&8fO!_'`O%i9bO~O#k$|qP$|qR$|q[$|qa$|qj$|qr$|q!S$|q!]$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q'z$|q(a$|q(r$|q!k$|q!Y$|q'w$|q#`$|qv$|q!_$|q%i$|q!g$|q~P#/sO#k'jaP'jaR'ja['jaa'jaj'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja'z'ja(a'ja(r'ja!k'ja!Y'ja'w'jav'ja!_'ja%i'ja!g'ja~P&5RO#k'laP'laR'la['laa'laj'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la'z'la(a'la(r'la!k'la!Y'la'w'lav'la!_'la%i'la!g'la~P&5tO#k%OqP%OqR%Oq[%Oqa%Oqj%Oqr%Oq!S%Oq!]%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq'z%Oq(a%Oq(r%Oq!k%Oq!Y%Oq'w%Oq#`%Oqv%Oq!_%Oq%i%Oq!g%Oq~P#/sO!]'Yi!k'Yi~P!:tO$O#cq!]#cq!^#cq~P#BwO(y$}OP%aaR%aa[%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa$O%aa(a%aa(r%aa!]%aa!^%aa~On%aa!Q%aa'y%aa(z%aa~P&IyO(z%POP%caR%ca[%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca$O%ca(a%ca(r%ca!]%ca!^%ca~On%ca!Q%ca'y%ca(y%ca~P&LQOn>^O!Q*OO'y*PO(z%PO~P&IyOn>^O!Q*OO'y*PO(y$}O~P&LQOR0kO!Q0kO!S0lO#S$dOP}a[}aj}an}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a$O}a'y}a(a}a(r}a(y}a(z}a!]}a!^}a~O!Q*OO'y*POP$saR$sa[$saj$san$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa$O$sa(a$sa(r$sa(y$sa(z$sa!]$sa!^$sa~O!Q*OO'y*POP$uaR$ua[$uaj$uan$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua$O$ua(a$ua(r$ua(y$ua(z$ua!]$ua!^$ua~On>^O!Q*OO'y*PO(y$}O(z%PO~OP%TaR%Ta[%Taj%Tar%Ta!S%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta$O%Ta(a%Ta(r%Ta!]%Ta!^%Ta~P''VO$O$mq!]$mq!^$mq~P#BwO$O$oq!]$oq!^$oq~P#BwO!^9oO~O$O9pO~P!1WO!g#vO!]'ei!k'ei~O!g#vO(r'pO!]'ei!k'ei~O!]/pO!k)Oq~O!Y'gi!]'gi~P#/sO!]/yO!Y)Pq~Or9wO!g#vO(r'pO~O[9yO!Y9xO~P#/sO!Y9xO~Oj:PO!g#vO~Og(_y!](_y~P!1WO!]'na!_'na~P#/sOa%[q!_%[q'z%[q!]%[q~P#/sO[:UO~O!]1TO!^)Xq~O`:YO~O#`:ZO!]'pa!^'pa~O!]5uO!^)Ui~P#BwO!S:]O~O!_1oO%i:`O~O(VTO(YUO(e:eO~O!]1zO!^)Vq~O!k:hO~O!k:iO~O!k:jO~O!k:jO~P%[O#`:mO!]#hy!^#hy~O!]#hy!^#hy~P#BwO%i:rO~P&8fO!_'`O%i:rO~O$O#|y!]#|y!^#|y~P#BwOP$|iR$|i[$|ij$|ir$|i!S$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i$O$|i(a$|i(r$|i!]$|i!^$|i~P''VO!Q*OO'y*PO(z%POP'iaR'ia['iaj'ian'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia$O'ia(a'ia(r'ia(y'ia!]'ia!^'ia~O!Q*OO'y*POP'kaR'ka['kaj'kan'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka$O'ka(a'ka(r'ka(y'ka(z'ka!]'ka!^'ka~O(y$}OP%aiR%ai[%aij%ain%air%ai!Q%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai$O%ai'y%ai(a%ai(r%ai(z%ai!]%ai!^%ai~O(z%POP%ciR%ci[%cij%cin%cir%ci!Q%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci$O%ci'y%ci(a%ci(r%ci(y%ci!]%ci!^%ci~O$O$oy!]$oy!^$oy~P#BwO$O#cy!]#cy!^#cy~P#BwO!g#vO!]'eq!k'eq~O!]/pO!k)Oy~O!Y'gq!]'gq~P#/sOr:|O!g#vO(r'pO~O[;QO!Y;PO~P#/sO!Y;PO~Og(_!R!](_!R~P!1WOa%[y!_%[y'z%[y!]%[y~P#/sO!]1TO!^)Xy~O!]5uO!^)Uq~O(T;XO~O!_1oO%i;[O~O!k;_O~O%i;dO~P&8fOP$|qR$|q[$|qj$|qr$|q!S$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q$O$|q(a$|q(r$|q!]$|q!^$|q~P''VO!Q*OO'y*PO(z%POP'jaR'ja['jaj'jan'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja$O'ja(a'ja(r'ja(y'ja!]'ja!^'ja~O!Q*OO'y*POP'laR'la['laj'lan'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la$O'la(a'la(r'la(y'la(z'la!]'la!^'la~OP%OqR%Oq[%Oqj%Oqr%Oq!S%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq$O%Oq(a%Oq(r%Oq!]%Oq!^%Oq~P''VOg%e!Z!]%e!Z#`%e!Z$O%e!Z~P!1WO!Y;hO~P#/sOr;iO!g#vO(r'pO~O[;kO!Y;hO~P#/sO!]'pq!^'pq~P#BwO!]#h!Z!^#h!Z~P#BwO#k%e!ZP%e!ZR%e!Z[%e!Za%e!Zj%e!Zr%e!Z!S%e!Z!]%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z'z%e!Z(a%e!Z(r%e!Z!k%e!Z!Y%e!Z'w%e!Z#`%e!Zv%e!Z!_%e!Z%i%e!Z!g%e!Z~P#/sOr;tO!g#vO(r'pO~O!Y;uO~P#/sOr;|O!g#vO(r'pO~O!Y;}O~P#/sOP%e!ZR%e!Z[%e!Zj%e!Zr%e!Z!S%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z$O%e!Z(a%e!Z(r%e!Z!]%e!Z!^%e!Z~P''VOr<QO!g#vO(r'pO~Ov(fX~P1qO!Q%rO~P!)[O(U!lO~P!)[O!YfX!]fX#`fX~P%2OOP]XR]X[]Xj]Xr]X!Q]X!S]X!]]X!]fX!l]X!p]X#R]X#S]X#`]X#`fX#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~O!gfX!k]X!kfX(rfX~P'LTOP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_XO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]<iO!^$qa~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<tO!S${O!_$|O!i>WO!l$xO#j<zO$W%`O$t<vO$v<xO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Ol)dO~P(!yOr!eX(r!eX~P#!iOr(jX(r(jX~P##[O!^]X!^fX~P'LTO!YfX!Y$zX!]fX!]$zX#`fX~P!0SO#k<^O~O!g#vO#k<^O~O#`<nO~Oj<bO~O#`=OO!](wX!^(wX~O#`<nO!](uX!^(uX~O#k=PO~Og=RO~P!1WO#k=XO~O#k=YO~Og=RO(T&ZO~O!g#vO#k=ZO~O!g#vO#k=PO~O$O=[O~P#BwO#k=]O~O#k=^O~O#k=cO~O#k=dO~O#k=eO~O#k=fO~O$O=gO~P!1WO$O=hO~P!1WOl=sO~P7eOk#S#T#U#W#X#[#i#j#u$n$t$v$y%]%^%h%i%j%q%s%v%w%y%{~(OT#o!X'|(U#ps#n#qr!Q'}$]'}(T$_(e~",
        goto: "$9Y)]PPPPPP)^PP)aP)rP+W/]PPPP6mPP7TPP=QPPP@tPA^PA^PPPA^PCfPA^PA^PA^PCjPCoPD^PIWPPPI[PPPPI[L_PPPLeMVPI[PI[PP! eI[PPPI[PI[P!#lI[P!'S!(X!(bP!)U!)Y!)U!,gPPPPPPP!-W!(XPP!-h!/YP!2iI[I[!2n!5z!:h!:h!>gPPP!>oI[PPPPPPPPP!BOP!C]PPI[!DnPI[PI[I[I[I[I[PI[!FQP!I[P!LbP!Lf!Lp!Lt!LtP!IXP!Lx!LxP#!OP#!SI[PI[#!Y#%_CjA^PA^PA^A^P#&lA^A^#)OA^#+vA^#.SA^A^#.r#1W#1W#1]#1f#1W#1qPP#1WPA^#2ZA^#6YA^A^6mPPP#:_PPP#:x#:xP#:xP#;`#:xPP#;fP#;]P#;]#;y#;]#<e#<k#<n)aP#<q)aP#<z#<z#<zP)aP)aP)aP)aPP)aP#=Q#=TP#=T)aP#=XP#=[P)aP)aP)aP)aP)aP)a)aPP#=b#=h#=s#=y#>P#>V#>]#>k#>q#>{#?R#?]#?c#?s#?y#@k#@}#AT#AZ#Ai#BO#Cs#DR#DY#Et#FS#Gt#HS#HY#H`#Hf#Hp#Hv#H|#IW#Ij#IpPPPPPPPPPPP#IvPPPPPPP#Jk#Mx$ b$ i$ qPPP$']P$'f$*_$0x$0{$1O$1}$2Q$2X$2aP$2g$2jP$3W$3[$4S$5b$5g$5}PP$6S$6Y$6^$6a$6e$6i$7e$7|$8e$8i$8l$8o$8y$8|$9Q$9UR!|RoqOXst!Z#d%m&r&t&u&w,s,x2[2_Y!vQ'`-e1o5{Q%tvQ%|yQ&T|Q&j!VS'W!e-]Q'f!iS'l!r!yU*k$|*Z*oQ+o%}S+|&V&WQ,d&dQ-c'_Q-m'gQ-u'mQ0[*qQ1b,OQ1y,eR<{<Y%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_S#q]<V!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU+P%]<s<tQ+t&PQ,f&gQ,m&oQ0x+gQ0}+iQ1Y+uQ2R,kQ3`.gQ5`0|Q5f1TQ6[1zQ7Y3dQ8`5gR9e7['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S!S!nQ!r!v!y!z$|'W'_'`'l'm'n*k*o*q*r-]-c-e-u0[0_1o5{5}%[$ti#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q&X|Q'U!eS'[%i-`Q+t&PQ,P&WQ,f&gQ0n+SQ1Y+uQ1_+{Q2Q,jQ2R,kQ5f1TQ5o1aQ6[1zQ6_1|Q6`2PQ8`5gQ8c5lQ8|6bQ:X8dQ:f8yQ;V:YR<}*ZrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R,h&k&z^OPXYstuvwz!Z!`!g!j!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'b'r(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>R>S[#]WZ#W#Z'X(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ%wxQ%{yW&Q|&V&W,OQ&_!TQ'c!hQ'e!iQ(q#sS+n%|%}Q+r&PQ,_&bQ,c&dS-l'f'gQ.i(rQ1R+oQ1X+uQ1Z+vQ1^+zQ1t,`S1x,d,eQ2|-mQ5e1TQ5i1WQ5n1`Q6Z1yQ8_5gQ8b5kQ8f5pQ:T8^R;T:U!U$zi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y!^%yy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{Q+h%wQ,T&[Q,W&]Q,b&dQ.h(qQ1s,_U1w,c,d,eQ3e.iQ6U1tS6Y1x1yQ8x6Z#f>T#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o>U<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hW%Ti%V*y>PS&[!Q&iQ&]!RQ&^!SU*}%[%d=sR,R&Y%]%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^T)z$u){V+P%]<s<tW'[!e%i*Z-`S(}#y#zQ+c%rQ+y&SS.b(m(nQ1j,XQ5T0kR8i5u'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S$i$^c#Y#e%q%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.|.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vT#TV#U'RkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ'Y!eR2q-]!W!nQ!e!r!v!y!z$|'W'_'`'l'm'n*Z*k*o*q*r-]-c-e-u0[0_1o5{5}R1l,ZnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&y!^Q'v!xS(s#u<^Q+l%zQ,]&_Q,^&aQ-j'dQ-w'oS.r(x=PS0q+X=ZQ1P+mQ1n,[Q2c,zQ2e,{Q2m-WQ2z-kQ2}-oS5Y0r=eQ5a1QS5d1S=fQ6t2oQ6x2{Q6}3SQ8]5bQ9Y6vQ9Z6yQ9^7OR:l9V$d$]c#Y#e%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vS(o#p'iQ)P#zS+b%q.|S.c(n(pR3^.d'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS#q]<VQ&t!XQ&u!YQ&w![Q&x!]R2Z,vQ'a!hQ+e%wQ-h'cS.e(q+hQ2x-gW3b.h.i0w0yQ6w2yW7U3_3a3e5^U9a7V7X7ZU:q9c9d9fS;b:p:sQ;p;cR;x;qU!wQ'`-eT5y1o5{!Q_OXZ`st!V!Z#d#h%e%m&i&k&r&t&u&w(j,s,x.[2[2_]!pQ!r'`-e1o5{T#q]<V%^{OPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S(}#y#zS.b(m(n!s=l$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU$fd)_,mS(p#p'iU*v%R(w4OU0m+O.n7gQ5^0xQ7V3`Q9d7YR:s9em!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}Q't!uS(f#g2US-s'k'wQ/s*]Q0R*jQ3U-vQ4f/tQ4r0TQ4s0UQ4x0^Q7r4`S7}4t4vS8R4y4{Q9r7sQ9v7yQ9{8OQ:Q8TS:{9w9xS;g:|;PS;s;h;iS;{;t;uS<P;|;}R<S<QQ#wbQ's!uS(e#g2US(g#m+WQ+Y%fQ+j%xQ+p&OU-r'k't'wQ.W(fU/r*]*`/wQ0S*jQ0V*lQ1O+kQ1u,aS3R-s-vQ3Z.`S4e/s/tQ4n0PS4q0R0^Q4u0WQ6W1vQ7P3US7q4`4bQ7u4fU7|4r4x4{Q8P4wQ8v6XS9q7r7sQ9u7yQ9}8RQ:O8SQ:c8wQ:y9rS:z9v9xQ;S:QQ;^:dS;f:{;PS;r;g;hS;z;s;uS<O;{;}Q<R<PQ<T<SQ=o=jQ={=tR=|=uV!wQ'`-e%^aOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S#wz!j!r=i$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=o>R%^bOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Q%fj!^%xy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{S&Oz!jQ+k%yQ,a&dW1v,b,c,d,eU6X1w1x1yS8w6Y6ZQ:d8x!r=j$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ=t>QR=u>R%QeOPXYstuvw!Z!`!g!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Y#bWZ#W#Z(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ,n&o!p=k$Z$n)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=n'XU']!e%i*ZR2s-`%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ,m&oQ0x+gQ3`.gQ7Y3dR9e7[!b$Tc#Y%q(S(Y(t(y)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!P<d)^)q-Z.|2k2n3p3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!f$Vc#Y%q(S(Y(t(y)W)X)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!T<f)^)q-Z.|2k2n3p3v3w3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!^$Zc#Y%q(S(Y(t(y)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<WQ4_/kz>S)^)q-Z.|2k2n3p4P4X6u7b7k7l8k9X9g9m9n;W;`=vQ>X>ZR>Y>['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS$oh$pR4U/U'XgOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$kf$qQ$ifS)j$l)nR)v$qT$jf$qT)l$l)n'XhOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$oh$pQ$rhR)u$p%^jOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_!s>Q$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S#glOPXZst!Z!`!o#S#d#o#{$n%m&k&n&o&r&t&u&w&{'T'b)O)s*i+]+g,p,s,x-i.g/V/n0]0l1r2S2T2V2X2[2_2a3d4T4z6T6e6f6i7[8t9T!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^Q+T%aQ/c*Oo4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!U$yi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>YQ*c$zU*l$|*Z*oQ+U%bQ0W*m#f=q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n=r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hQ=w>TQ=x>UQ=y>VR=z>W!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hnoOXst!Z#d%m&r&t&u&w,s,x2[2_S*f${*YQ-R'OQ-S'QR4i/y%[%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q,U&]Q1h,WQ5s1gR8h5tV*n$|*Z*oU*n$|*Z*oT5z1o5{S0P*i/nQ4w0]T8S4z:]Q+j%xQ0V*lQ1O+kQ1u,aQ6W1vQ8v6XQ:c8wR;^:d!U%Oi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Yx*R$v)e*S*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>OS0`*t0a#f<o#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<p<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!d=S(u)c*[*e.j.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[`=T3}7c7f7j9h:t:w;yS=_.l3iT=`7e9k!U%Qi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y|*T$v)e*U*t+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>OS0b*u0c#f<q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!h=U(u)c*[*e.k.l.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[d=V3}7d7e7j9h9i:t:u:w;yS=a.m3jT=b7f9lrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q&f!UR,p&ornOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R&f!UQ,Y&^R1d,RsnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q1p,_S6R1s1tU8p6P6Q6US:_8r8sS;Y:^:aQ;m;ZR;w;nQ&m!VR,i&iR6_1|R:f8yW&Q|&V&W,OR1Z+vQ&r!WR,s&sR,y&xT2],x2_R,}&yQ,|&yR2f,}Q'y!{R-y'ySsOtQ#dXT%ps#dQ#OTR'{#OQ#RUR'}#RQ){$uR/`){Q#UVR(Q#UQ#XWU(W#X(X.QQ(X#YR.Q(YQ-^'YR2r-^Q.u(yS3m.u3nR3n.vQ-e'`R2v-eY!rQ'`-e1o5{R'j!rQ/Q)eR4S/QU#_W%h*YU(_#_(`.RQ(`#`R.R(ZQ-a']R2t-at`OXst!V!Z#d%m&i&k&r&t&u&w,s,x2[2_S#hZ%eU#r`#h.[R.[(jQ(k#jQ.X(gW.a(k.X3X7RQ3X.YR7R3YQ)n$lR/W)nQ$phR)t$pQ$`cU)a$`-|<jQ-|<WR<j)qQ/q*]W4c/q4d7t9sU4d/r/s/tS7t4e4fR9s7u$e*Q$v(u)c)e*[*e*t*u+Q+R+V.l.m.o.p.q/_/g/i/k/v/|0d0e0v1e3f3g3h3}4R4[4g4h4l4|5O5R5S5W5r7]7^7_7`7e7f7h7i7j7p7w7z8U8X8Z9h9i9j9t9|:R:S:t:u:v:w:x:};R;e;j;v;y=p=}>O>Z>[Q/z*eU4k/z4m7xQ4m/|R7x4lS*o$|*ZR0Y*ox*S$v)e*t*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>O!d.j(u)c*[*e.l.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/h*S.j7ca7c3}7e7f7j9h:t:w;yQ0a*tQ3i.lU4}0a3i9kR9k7e|*U$v)e*t*u+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>O!h.k(u)c*[*e.l.m.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/j*U.k7de7d3}7e7f7j9h9i:t:u:w;yQ0c*uQ3j.mU5P0c3j9lR9l7fQ*z%UR0g*zQ5]0vR8Y5]Q+_%kR0u+_Q5v1jS8j5v:[R:[8kQ,[&_R1m,[Q5{1oR8m5{Q1{,fS6]1{8zR8z6_Q1U+rW5h1U5j8a:VQ5j1XQ8a5iR:V8bQ+w&QR1[+wQ2_,xR6m2_YrOXst#dQ&v!ZQ+a%mQ,r&rQ,t&tQ,u&uQ,w&wQ2Y,sS2],x2_R6l2[Q%opQ&z!_Q&}!aQ'P!bQ'R!cQ'q!uQ+`%lQ+l%zQ,Q&XQ,h&mQ-P&|W-p'k's't'wQ-w'oQ0X*nQ1P+mQ1c,PS2O,i,lQ2g-OQ2h-RQ2i-SQ2}-oW3P-r-s-v-xQ5a1QQ5m1_Q5q1eQ6V1uQ6a2QQ6k2ZU6z3O3R3UQ6}3SQ8]5bQ8e5oQ8g5rQ8l5zQ8u6WQ8{6`S9[6{7PQ9^7OQ:W8cQ:b8vQ:g8|Q:n9]Q;U:XQ;]:cQ;a:oQ;l;VR;o;^Q%zyQ'd!iQ'o!uU+m%{%|%}Q-W'VU-k'e'f'gS-o'k'uQ0Q*jS1Q+n+oQ2o-YS2{-l-mQ3S-tS4p0R0UQ5b1RQ6v2uQ6y2|Q7O3TU7{4r4s4vQ9z7}R;O9{S$wi>PR*{%VU%Ui%V>PR0f*yQ$viS(u#v+iS)c$b$cQ)e$dQ*[$xS*e${*YQ*t%OQ*u%QQ+Q%^Q+R%_Q+V%cQ.l<oQ.m<qQ.o<uQ.p<wQ.q<yQ/_)yQ/g*RQ/i*TQ/k*VQ/v*aS/|*g/mQ0d*wQ0e*xl0v+f,V.f1i1q3c6S7W8q9b:`:r;[;dQ1e,SQ3f=SQ3g=UQ3h=XS3}<l<mQ4R/PS4[/d4^Q4g/xQ4h/yQ4l/{Q4|0`Q5O0bQ5R0iQ5S0jQ5W0oQ5r1fQ7]=]Q7^=_Q7_=aQ7`=cQ7e<pQ7f<rQ7h<vQ7i<xQ7j<zQ7p4_Q7w4jQ7z4oQ8U5QQ8X5[Q8Z5_Q9h=YQ9i=TQ9j=VQ9t7vQ9|8QQ:R8VQ:S8[Q:t=^Q:u=`Q:v=bQ:w=dQ:x9pQ:}9yQ;R:PQ;e=gQ;j;QQ;v;kQ;y=hQ=p>PQ=}>XQ>O>YQ>Z>]R>[>^Q+O%]Q.n<sR7g<tnpOXst!Z#d%m&r&t&u&w,s,x2[2_Q!fPS#fZ#oQ&|!`W'h!o*i0]4zQ(P#SQ)Q#{Q)r$nS,l&k&nQ,q&oQ-O&{S-T'T/nQ-g'bQ.x)OQ/[)sQ0s+]Q0y+gQ2W,pQ2y-iQ3a.gQ4W/VQ5U0lQ6Q1rQ6c2SQ6d2TQ6h2VQ6j2XQ6o2aQ7Z3dQ7m4TQ8s6TQ9P6eQ9Q6fQ9S6iQ9f7[Q:a8tR:k9T#[cOPXZst!Z!`!o#d#o#{%m&k&n&o&r&t&u&w&{'T'b)O*i+]+g,p,s,x-i.g/n0]0l1r2S2T2V2X2[2_2a3d4z6T6e6f6i7[8t9TQ#YWQ#eYQ%quQ%svS%uw!gS(S#W(VQ(Y#ZQ(t#uQ(y#xQ)R$OQ)S$PQ)T$QQ)U$RQ)V$SQ)W$TQ)X$UQ)Y$VQ)Z$WQ)[$XQ)^$ZQ)`$_Q)b$aQ)g$eW)q$n)s/V4TQ+d%tQ+x&RS-Z'X2pQ-x'rS-}(T.PQ.S(]Q.U(dQ.s(xQ.v(zQ.z<UQ.|<XQ.}<YQ/O<]Q/b)}Q0p+XQ2k-UQ2n-XQ3O-qQ3V.VQ3k.tQ3p<^Q3q<_Q3r<`Q3s<aQ3t<bQ3u<cQ3v<dQ3w<eQ3x<fQ3y<gQ3z<hQ3{.{Q3|<kQ4P<nQ4Q<{Q4X<iQ5X0rQ5c1SQ6u=OQ6{3QQ7Q3WQ7a3lQ7b=PQ7k=RQ7l=ZQ8k5wQ9X6sQ9]6|Q9g=[Q9m=eQ9n=fQ:o9_Q;W:ZQ;`:mQ<W#SR=v>SR#[WR'Z!el!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}S'V!e-]U*j$|*Z*oS-Y'W'_S0U*k*qQ0^*rQ2u-cQ4v0[R4{0_R({#xQ!fQT-d'`-e]!qQ!r'`-e1o5{Q#p]R'i<VR)f$dY!uQ'`-e1o5{Q'k!rS'u!v!yS'w!z5}S-t'l'mQ-v'nR3T-uT#kZ%eS#jZ%eS%km,oU(g#h#i#lS.Y(h(iQ.^(jQ0t+^Q3Y.ZU3Z.[.]._S7S3[3]R9`7Td#^W#W#Z%h(T(^*Y+Z.T/mr#gZm#h#i#l%e(h(i(j+^.Z.[.]._3[3]7TS*]$x*bQ/t*^Q2U,oQ2l-VQ4`/pQ6q2dQ7s4aQ9W6rT=m'X+[V#aW%h*YU#`W%h*YS(U#W(^U(Z#Z+Z/mS-['X+[T.O(T.TV'^!e%i*ZQ$lfR)x$qT)m$l)nR4V/UT*_$x*bT*h${*YQ0w+fQ1g,VQ3_.fQ5t1iQ6P1qQ7X3cQ8r6SQ9c7WQ:^8qQ:p9bQ;Z:`Q;c:rQ;n;[R;q;dnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&l!VR,h&itmOXst!U!V!Z#d%m&i&r&t&u&w,s,x2[2_R,o&oT%lm,oR1k,XR,g&gQ&U|S+}&V&WR1^,OR+s&PT&p!W&sT&q!W&sT2^,x2_",
        nodeNames: "\u26a0 ArithOp ArithOp ?. JSXStartTag LineComment BlockComment Script Hashbang ExportDeclaration export Star as VariableName String Escape from ; default FunctionDeclaration async function VariableDefinition > < TypeParamList in out const TypeDefinition extends ThisType this LiteralType ArithOp Number BooleanLiteral TemplateType InterpolationEnd Interpolation InterpolationStart NullType null VoidType void TypeofType typeof MemberExpression . PropertyName [ TemplateString Escape Interpolation super RegExp ] ArrayExpression Spread , } { ObjectExpression Property async get set PropertyDefinition Block : NewTarget new NewExpression ) ( ArgList UnaryExpression delete LogicOp BitOp YieldExpression yield AwaitExpression await ParenthesizedExpression ClassExpression class ClassBody MethodDeclaration Decorator @ MemberExpression PrivatePropertyName CallExpression TypeArgList CompareOp < declare Privacy static abstract override PrivatePropertyDefinition PropertyDeclaration readonly accessor Optional TypeAnnotation Equals StaticBlock FunctionExpression ArrowFunction ParamList ParamList ArrayPattern ObjectPattern PatternProperty Privacy readonly Arrow MemberExpression BinaryExpression ArithOp ArithOp ArithOp ArithOp BitOp CompareOp instanceof satisfies CompareOp BitOp BitOp BitOp LogicOp LogicOp ConditionalExpression LogicOp LogicOp AssignmentExpression UpdateOp PostfixExpression CallExpression InstantiationExpression TaggedTemplateExpression DynamicImport import ImportMeta JSXElement JSXSelfCloseEndTag JSXSelfClosingTag JSXIdentifier JSXBuiltin JSXIdentifier JSXNamespacedName JSXMemberExpression JSXSpreadAttribute JSXAttribute JSXAttributeValue JSXEscape JSXEndTag JSXOpenTag JSXFragmentTag JSXText JSXEscape JSXStartCloseTag JSXCloseTag PrefixCast < ArrowFunction TypeParamList SequenceExpression InstantiationExpression KeyofType keyof UniqueType unique ImportType InferredType infer TypeName ParenthesizedType FunctionSignature ParamList NewSignature IndexedType TupleType Label ArrayType ReadonlyType ObjectType MethodType PropertyType IndexSignature PropertyDefinition CallSignature TypePredicate asserts is NewSignature new UnionType LogicOp IntersectionType LogicOp ConditionalType ParameterizedType ClassDeclaration abstract implements type VariableDeclaration let var using TypeAliasDeclaration InterfaceDeclaration interface EnumDeclaration enum EnumBody NamespaceDeclaration namespace module AmbientDeclaration declare GlobalDeclaration global ClassDeclaration ClassBody AmbientFunctionDeclaration ExportGroup VariableName VariableName ImportDeclaration defer ImportGroup ForStatement for ForSpec ForInSpec ForOfSpec of WhileStatement while WithStatement with DoStatement do IfStatement if else SwitchStatement switch SwitchBody CaseLabel case DefaultLabel TryStatement try CatchClause catch FinallyClause finally ReturnStatement return ThrowStatement throw BreakStatement break ContinueStatement continue DebuggerStatement debugger LabeledStatement ExpressionStatement SingleExpression SingleClassItem",
        maxTerm: 380,
        context: PF,
        nodeProps: [
          ["isolate", -8, 5, 6, 14, 37, 39, 51, 53, 55, ""],
          ["group", -26, 9, 17, 19, 68, 207, 211, 215, 216, 218, 221, 224, 234, 237, 243, 245, 247, 249, 252, 258, 264, 266, 268, 270, 272, 274, 275, "Statement", -34, 13, 14, 32, 35, 36, 42, 51, 54, 55, 57, 62, 70, 72, 76, 80, 82, 84, 85, 110, 111, 120, 121, 136, 139, 141, 142, 143, 144, 145, 147, 148, 167, 169, 171, "Expression", -23, 31, 33, 37, 41, 43, 45, 173, 175, 177, 178, 180, 181, 182, 184, 185, 186, 188, 189, 190, 201, 203, 205, 206, "Type", -3, 88, 103, 109, "ClassItem"],
          ["openedBy", 23, "<", 38, "InterpolationStart", 56, "[", 60, "{", 73, "(", 160, "JSXStartCloseTag"],
          ["closedBy", -2, 24, 168, ">", 40, "InterpolationEnd", 50, "]", 61, "}", 74, ")", 165, "JSXEndTag"]
        ],
        propSources: [OF],
        skippedNodes: [0, 5, 6, 278],
        repeatNodeCount: 37,
        tokenData: "$Fq07[R!bOX%ZXY+gYZ-yZ[+g[]%Z]^.c^p%Zpq+gqr/mrs3cst:_tuEruvJSvwLkwx! Yxy!'iyz!(sz{!)}{|!,q|}!.O}!O!,q!O!P!/Y!P!Q!9j!Q!R#:O!R![#<_![!]#I_!]!^#Jk!^!_#Ku!_!`$![!`!a$$v!a!b$*T!b!c$,r!c!}Er!}#O$-|#O#P$/W#P#Q$4o#Q#R$5y#R#SEr#S#T$7W#T#o$8b#o#p$<r#p#q$=h#q#r$>x#r#s$@U#s$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$I|Er$I|$I}$Dk$I}$JO$Dk$JO$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr(n%d_$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z&j&hT$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c&j&zP;=`<%l&c'|'U]$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!b(SU(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!b(iP;=`<%l'}'|(oP;=`<%l&}'[(y]$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(rp)wU(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)rp*^P;=`<%l)r'[*dP;=`<%l(r#S*nX(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g#S+^P;=`<%l*g(n+dP;=`<%l%Z07[+rq$i&j(Wp(Z!b'|0/lOX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p$f%Z$f$g+g$g#BY%Z#BY#BZ+g#BZ$IS%Z$IS$I_+g$I_$JT%Z$JT$JU+g$JU$KV%Z$KV$KW+g$KW&FU%Z&FU&FV+g&FV;'S%Z;'S;=`+a<%l?HT%Z?HT?HU+g?HUO%Z07[.ST(X#S$i&j'}0/lO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c07[.n_$i&j(Wp(Z!b'}0/lOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)3p/x`$i&j!p),Q(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW1V`#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`2X!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW2d_#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At3l_(V':f$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k(^4r_$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k&z5vX$i&jOr5qrs6cs!^5q!^!_6y!_#o5q#o#p6y#p;'S5q;'S;=`7h<%lO5q&z6jT$d`$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c`6|TOr6yrs7]s;'S6y;'S;=`7b<%lO6y`7bO$d``7eP;=`<%l6y&z7kP;=`<%l5q(^7w]$d`$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!r8uZ(Z!bOY8pYZ6yZr8prs9hsw8pwx6yx#O8p#O#P6y#P;'S8p;'S;=`:R<%lO8p!r9oU$d`(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!r:UP;=`<%l8p(^:[P;=`<%l4k%9[:hh$i&j(Wp(Z!bOY%ZYZ&cZq%Zqr<Srs&}st%ZtuCruw%Zwx(rx!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr(r<__WS$i&j(Wp(Z!bOY<SYZ&cZr<Srs=^sw<Swx@nx!^<S!^!_Bm!_#O<S#O#P>`#P#o<S#o#pBm#p;'S<S;'S;=`Cl<%lO<S(Q=g]WS$i&j(Z!bOY=^YZ&cZw=^wx>`x!^=^!^!_?q!_#O=^#O#P>`#P#o=^#o#p?q#p;'S=^;'S;=`@h<%lO=^&n>gXWS$i&jOY>`YZ&cZ!^>`!^!_?S!_#o>`#o#p?S#p;'S>`;'S;=`?k<%lO>`S?XSWSOY?SZ;'S?S;'S;=`?e<%lO?SS?hP;=`<%l?S&n?nP;=`<%l>`!f?xWWS(Z!bOY?qZw?qwx?Sx#O?q#O#P?S#P;'S?q;'S;=`@b<%lO?q!f@eP;=`<%l?q(Q@kP;=`<%l=^'`@w]WS$i&j(WpOY@nYZ&cZr@nrs>`s!^@n!^!_Ap!_#O@n#O#P>`#P#o@n#o#pAp#p;'S@n;'S;=`Bg<%lO@ntAwWWS(WpOYApZrAprs?Ss#OAp#O#P?S#P;'SAp;'S;=`Ba<%lOAptBdP;=`<%lAp'`BjP;=`<%l@n#WBvYWS(Wp(Z!bOYBmZrBmrs?qswBmwxApx#OBm#O#P?S#P;'SBm;'S;=`Cf<%lOBm#WCiP;=`<%lBm(rCoP;=`<%l<S%9[C}i$i&j(o%1l(Wp(Z!bOY%ZYZ&cZr%Zrs&}st%ZtuCruw%Zwx(rx!Q%Z!Q![Cr![!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr%9[EoP;=`<%lCr07[FRk$i&j(Wp(Z!b$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr+dHRk$i&j(Wp(Z!b$]#tOY%ZYZ&cZr%Zrs&}st%ZtuGvuw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Gv![!^%Z!^!_*g!_!c%Z!c!}Gv!}#O%Z#O#P&c#P#R%Z#R#SGv#S#T%Z#T#oGv#o#p*g#p$g%Z$g;'SGv;'S;=`Iv<%lOGv+dIyP;=`<%lGv07[JPP;=`<%lEr(KWJ_`$i&j(Wp(Z!b#p(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWKl_$i&j$Q(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,#xLva(z+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sv%ZvwM{wx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWNW`$i&j#z(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At! c_(Y';W$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b'l!!i_$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b&z!#mX$i&jOw!#hwx6cx!^!#h!^!_!$Y!_#o!#h#o#p!$Y#p;'S!#h;'S;=`!$r<%lO!#h`!$]TOw!$Ywx7]x;'S!$Y;'S;=`!$l<%lO!$Y`!$oP;=`<%l!$Y&z!$uP;=`<%l!#h'l!%R]$d`$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r!Q!&PZ(WpOY!%zYZ!$YZr!%zrs!$Ysw!%zwx!&rx#O!%z#O#P!$Y#P;'S!%z;'S;=`!']<%lO!%z!Q!&yU$d`(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)r!Q!'`P;=`<%l!%z'l!'fP;=`<%l!!b/5|!'t_!l/.^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#&U!)O_!k!Lf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z-!n!*[b$i&j(Wp(Z!b(U%&f#q(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rxz%Zz{!+d{!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW!+o`$i&j(Wp(Z!b#n(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;x!,|`$i&j(Wp(Z!br+4YOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,$U!.Z_!]+Jf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!/ec$i&j(Wp(Z!b!Q.2^OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!0p!P!Q%Z!Q![!3Y![!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!0ya$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!2O!P!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!2Z_![!L^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!3eg$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!3Y![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S!3Y#S#X%Z#X#Y!4|#Y#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!5Vg$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx{%Z{|!6n|}%Z}!O!6n!O!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!6wc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!8_c$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!9uf$i&j(Wp(Z!b#o(ChOY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcxz!;Zz{#-}{!P!;Z!P!Q#/d!Q!^!;Z!^!_#(i!_!`#7S!`!a#8i!a!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z?O!;fb$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z>^!<w`$i&j(Z!b!X7`OY!<nYZ&cZw!<nwx!=yx!P!<n!P!Q!Eq!Q!^!<n!^!_!Gr!_!}!<n!}#O!KS#O#P!Dy#P#o!<n#o#p!Gr#p;'S!<n;'S;=`!L]<%lO!<n<z!>Q^$i&j!X7`OY!=yYZ&cZ!P!=y!P!Q!>|!Q!^!=y!^!_!@c!_!}!=y!}#O!CW#O#P!Dy#P#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!?Td$i&j!X7`O!^&c!_#W&c#W#X!>|#X#Z&c#Z#[!>|#[#]&c#]#^!>|#^#a&c#a#b!>|#b#g&c#g#h!>|#h#i&c#i#j!>|#j#k!>|#k#m&c#m#n!>|#n#o&c#p;'S&c;'S;=`&w<%lO&c7`!@hX!X7`OY!@cZ!P!@c!P!Q!AT!Q!}!@c!}#O!Ar#O#P!Bq#P;'S!@c;'S;=`!CQ<%lO!@c7`!AYW!X7`#W#X!AT#Z#[!AT#]#^!AT#a#b!AT#g#h!AT#i#j!AT#j#k!AT#m#n!AT7`!AuVOY!ArZ#O!Ar#O#P!B[#P#Q!@c#Q;'S!Ar;'S;=`!Bk<%lO!Ar7`!B_SOY!ArZ;'S!Ar;'S;=`!Bk<%lO!Ar7`!BnP;=`<%l!Ar7`!BtSOY!@cZ;'S!@c;'S;=`!CQ<%lO!@c7`!CTP;=`<%l!@c<z!C][$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#O!CW#O#P!DR#P#Q!=y#Q#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DWX$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DvP;=`<%l!CW<z!EOX$i&jOY!=yYZ&cZ!^!=y!^!_!@c!_#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!EnP;=`<%l!=y>^!Ezl$i&j(Z!b!X7`OY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#W&}#W#X!Eq#X#Z&}#Z#[!Eq#[#]&}#]#^!Eq#^#a&}#a#b!Eq#b#g&}#g#h!Eq#h#i&}#i#j!Eq#j#k!Eq#k#m&}#m#n!Eq#n#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}8r!GyZ(Z!b!X7`OY!GrZw!Grwx!@cx!P!Gr!P!Q!Hl!Q!}!Gr!}#O!JU#O#P!Bq#P;'S!Gr;'S;=`!J|<%lO!Gr8r!Hse(Z!b!X7`OY'}Zw'}x#O'}#P#W'}#W#X!Hl#X#Z'}#Z#[!Hl#[#]'}#]#^!Hl#^#a'}#a#b!Hl#b#g'}#g#h!Hl#h#i'}#i#j!Hl#j#k!Hl#k#m'}#m#n!Hl#n;'S'};'S;=`(f<%lO'}8r!JZX(Z!bOY!JUZw!JUwx!Arx#O!JU#O#P!B[#P#Q!Gr#Q;'S!JU;'S;=`!Jv<%lO!JU8r!JyP;=`<%l!JU8r!KPP;=`<%l!Gr>^!KZ^$i&j(Z!bOY!KSYZ&cZw!KSwx!CWx!^!KS!^!_!JU!_#O!KS#O#P!DR#P#Q!<n#Q#o!KS#o#p!JU#p;'S!KS;'S;=`!LV<%lO!KS>^!LYP;=`<%l!KS>^!L`P;=`<%l!<n=l!Ll`$i&j(Wp!X7`OY!LcYZ&cZr!Lcrs!=ys!P!Lc!P!Q!Mn!Q!^!Lc!^!_# o!_!}!Lc!}#O#%P#O#P!Dy#P#o!Lc#o#p# o#p;'S!Lc;'S;=`#&Y<%lO!Lc=l!Mwl$i&j(Wp!X7`OY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#W(r#W#X!Mn#X#Z(r#Z#[!Mn#[#](r#]#^!Mn#^#a(r#a#b!Mn#b#g(r#g#h!Mn#h#i(r#i#j!Mn#j#k!Mn#k#m(r#m#n!Mn#n#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r8Q# vZ(Wp!X7`OY# oZr# ors!@cs!P# o!P!Q#!i!Q!}# o!}#O#$R#O#P!Bq#P;'S# o;'S;=`#$y<%lO# o8Q#!pe(Wp!X7`OY)rZr)rs#O)r#P#W)r#W#X#!i#X#Z)r#Z#[#!i#[#])r#]#^#!i#^#a)r#a#b#!i#b#g)r#g#h#!i#h#i)r#i#j#!i#j#k#!i#k#m)r#m#n#!i#n;'S)r;'S;=`*Z<%lO)r8Q#$WX(WpOY#$RZr#$Rrs!Ars#O#$R#O#P!B[#P#Q# o#Q;'S#$R;'S;=`#$s<%lO#$R8Q#$vP;=`<%l#$R8Q#$|P;=`<%l# o=l#%W^$i&j(WpOY#%PYZ&cZr#%Prs!CWs!^#%P!^!_#$R!_#O#%P#O#P!DR#P#Q!Lc#Q#o#%P#o#p#$R#p;'S#%P;'S;=`#&S<%lO#%P=l#&VP;=`<%l#%P=l#&]P;=`<%l!Lc?O#&kn$i&j(Wp(Z!b!X7`OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#W%Z#W#X#&`#X#Z%Z#Z#[#&`#[#]%Z#]#^#&`#^#a%Z#a#b#&`#b#g%Z#g#h#&`#h#i%Z#i#j#&`#j#k#&`#k#m%Z#m#n#&`#n#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z9d#(r](Wp(Z!b!X7`OY#(iZr#(irs!Grsw#(iwx# ox!P#(i!P!Q#)k!Q!}#(i!}#O#+`#O#P!Bq#P;'S#(i;'S;=`#,`<%lO#(i9d#)th(Wp(Z!b!X7`OY*gZr*grs'}sw*gwx)rx#O*g#P#W*g#W#X#)k#X#Z*g#Z#[#)k#[#]*g#]#^#)k#^#a*g#a#b#)k#b#g*g#g#h#)k#h#i*g#i#j#)k#j#k#)k#k#m*g#m#n#)k#n;'S*g;'S;=`+Z<%lO*g9d#+gZ(Wp(Z!bOY#+`Zr#+`rs!JUsw#+`wx#$Rx#O#+`#O#P!B[#P#Q#(i#Q;'S#+`;'S;=`#,Y<%lO#+`9d#,]P;=`<%l#+`9d#,cP;=`<%l#(i?O#,o`$i&j(Wp(Z!bOY#,fYZ&cZr#,frs!KSsw#,fwx#%Px!^#,f!^!_#+`!_#O#,f#O#P!DR#P#Q!;Z#Q#o#,f#o#p#+`#p;'S#,f;'S;=`#-q<%lO#,f?O#-tP;=`<%l#,f?O#-zP;=`<%l!;Z07[#.[b$i&j(Wp(Z!b(O0/l!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z07[#/o_$i&j(Wp(Z!bT0/lOY#/dYZ&cZr#/drs#0nsw#/dwx#4Ox!^#/d!^!_#5}!_#O#/d#O#P#1p#P#o#/d#o#p#5}#p;'S#/d;'S;=`#6|<%lO#/d06j#0w]$i&j(Z!bT0/lOY#0nYZ&cZw#0nwx#1px!^#0n!^!_#3R!_#O#0n#O#P#1p#P#o#0n#o#p#3R#p;'S#0n;'S;=`#3x<%lO#0n05W#1wX$i&jT0/lOY#1pYZ&cZ!^#1p!^!_#2d!_#o#1p#o#p#2d#p;'S#1p;'S;=`#2{<%lO#1p0/l#2iST0/lOY#2dZ;'S#2d;'S;=`#2u<%lO#2d0/l#2xP;=`<%l#2d05W#3OP;=`<%l#1p01O#3YW(Z!bT0/lOY#3RZw#3Rwx#2dx#O#3R#O#P#2d#P;'S#3R;'S;=`#3r<%lO#3R01O#3uP;=`<%l#3R06j#3{P;=`<%l#0n05x#4X]$i&j(WpT0/lOY#4OYZ&cZr#4Ors#1ps!^#4O!^!_#5Q!_#O#4O#O#P#1p#P#o#4O#o#p#5Q#p;'S#4O;'S;=`#5w<%lO#4O00^#5XW(WpT0/lOY#5QZr#5Qrs#2ds#O#5Q#O#P#2d#P;'S#5Q;'S;=`#5q<%lO#5Q00^#5tP;=`<%l#5Q05x#5zP;=`<%l#4O01p#6WY(Wp(Z!bT0/lOY#5}Zr#5}rs#3Rsw#5}wx#5Qx#O#5}#O#P#2d#P;'S#5};'S;=`#6v<%lO#5}01p#6yP;=`<%l#5}07[#7PP;=`<%l#/d)3h#7ab$i&j$Q(Ch(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;ZAt#8vb$Z#t$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z'Ad#:Zp$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#U%Z#U#V#?i#V#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#d#Bq#d#l%Z#l#m#Es#m#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#<jk$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#>j_$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#?rd$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#A]f$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Bzc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Dbe$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#E|g$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Gpi$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x#Il_!g$b$i&j$O)Lv(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)[#Jv_al$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f#LS^h#)`#R-<U(Wp(Z!b$n7`OY*gZr*grs'}sw*gwx)rx!P*g!P!Q#MO!Q!^*g!^!_#Mt!_!`$ f!`#O*g#P;'S*g;'S;=`+Z<%lO*g(n#MXX$k&j(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El#M}Z#r(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx!_*g!_!`#Np!`#O*g#P;'S*g;'S;=`+Z<%lO*g(El#NyX$Q(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El$ oX#s(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g*)x$!ga#`*!Y$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`!a$#l!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(K[$#w_#k(Cl$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x$%Vag!*r#s(Ch$f#|$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`$&[!`!a$'f!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$&g_#s(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$'qa#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`!a$(v!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$)R`#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(Kd$*`a(r(Ct$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!a%Z!a!b$+e!b#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$+p`$i&j#{(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z%#`$,}_!|$Ip$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f$.X_!S0,v$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(n$/]Z$i&jO!^$0O!^!_$0f!_#i$0O#i#j$0k#j#l$0O#l#m$2^#m#o$0O#o#p$0f#p;'S$0O;'S;=`$4i<%lO$0O(n$0VT_#S$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c#S$0kO_#S(n$0p[$i&jO!Q&c!Q![$1f![!^&c!_!c&c!c!i$1f!i#T&c#T#Z$1f#Z#o&c#o#p$3|#p;'S&c;'S;=`&w<%lO&c(n$1kZ$i&jO!Q&c!Q![$2^![!^&c!_!c&c!c!i$2^!i#T&c#T#Z$2^#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$2cZ$i&jO!Q&c!Q![$3U![!^&c!_!c&c!c!i$3U!i#T&c#T#Z$3U#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$3ZZ$i&jO!Q&c!Q![$0O![!^&c!_!c&c!c!i$0O!i#T&c#T#Z$0O#Z#o&c#p;'S&c;'S;=`&w<%lO&c#S$4PR!Q![$4Y!c!i$4Y#T#Z$4Y#S$4]S!Q![$4Y!c!i$4Y#T#Z$4Y#q#r$0f(n$4lP;=`<%l$0O#1[$4z_!Y#)l$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$6U`#x(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;p$7c_$i&j(Wp(Z!b(a+4QOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$8qk$i&j(Wp(Z!b(T,2j$_#t(e$I[OY%ZYZ&cZr%Zrs&}st%Ztu$8buw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$8b![!^%Z!^!_*g!_!c%Z!c!}$8b!}#O%Z#O#P&c#P#R%Z#R#S$8b#S#T%Z#T#o$8b#o#p*g#p$g%Z$g;'S$8b;'S;=`$<l<%lO$8b+d$:qk$i&j(Wp(Z!b$_#tOY%ZYZ&cZr%Zrs&}st%Ztu$:fuw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$:f![!^%Z!^!_*g!_!c%Z!c!}$:f!}#O%Z#O#P&c#P#R%Z#R#S$:f#S#T%Z#T#o$:f#o#p*g#p$g%Z$g;'S$:f;'S;=`$<f<%lO$:f+d$<iP;=`<%l$:f07[$<oP;=`<%l$8b#Jf$<{X!_#Hb(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g,#x$=sa(y+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p#q$+e#q;'S%Z;'S;=`+a<%lO%Z)>v$?V_!^(CdvBr$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z?O$@a_!q7`$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$Aq|$i&j(Wp(Z!b'|0/l$]#t(T,2j(e$I[OX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr07[$D|k$i&j(Wp(Z!b'}0/l$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr",
        tokenizers: [dF, XF, yF, HF, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, TF, new QF("$S~RRtu[#O#Pg#S#T#|~_P#o#pb~gOx~~jVO#i!P#i#j!U#j#l!P#l#m!q#m;'S!P;'S;=`#v<%lO!P~!UO!U~~!XS!Q![!e!c!i!e#T#Z!e#o#p#Z~!hR!Q![!q!c!i!q#T#Z!q~!tR!Q![!}!c!i!}#T#Z!}~#QR!Q![!P!c!i!P#T#Z!P~#^R!Q![#g!c!i#g#T#Z#g~#jS!Q![#g!c!i#g#T#Z#g#q#r!P~#yP;=`<%l!P~$RO(c~~", 141, 340), new QF("j~RQYZXz{^~^O(Q~~aP!P!Qd~iO(R~~", 25, 323)],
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
          get: FF => UF[FF] || -1
        }, {
          term: 343,
          get: FF => hF[FF] || -1
        }, {
          term: 95,
          get: FF => mF[FF] || -1
        }],
        tokenPrec: 15201
      });
    var ZF = IF(55967),
      jF = IF(55946),
      NF = IF(55955),
      wF = IF(55938);
    const EF = [(0, wF.u)("function ${name}(${params}) {\n\t${}\n}", {
        label: "function",
        detail: "definition",
        type: "keyword"
      }), (0, wF.u)("for (let ${index} = 0; ${index} < ${bound}; ${index}++) {\n\t${}\n}", {
        label: "for",
        detail: "loop",
        type: "keyword"
      }), (0, wF.u)("for (let ${name} of ${collection}) {\n\t${}\n}", {
        label: "for",
        detail: "of loop",
        type: "keyword"
      }), (0, wF.u)("do {\n\t${}\n} while (${})", {
        label: "do",
        detail: "loop",
        type: "keyword"
      }), (0, wF.u)("while (${}) {\n\t${}\n}", {
        label: "while",
        detail: "loop",
        type: "keyword"
      }), (0, wF.u)("try {\n\t${}\n} catch (${error}) {\n\t${}\n}", {
        label: "try",
        detail: "/ catch block",
        type: "keyword"
      }), (0, wF.u)("if (${}) {\n\t${}\n}", {
        label: "if",
        detail: "block",
        type: "keyword"
      }), (0, wF.u)("if (${}) {\n\t${}\n} else {\n\t${}\n}", {
        label: "if",
        detail: "/ else block",
        type: "keyword"
      }), (0, wF.u)("class ${name} {\n\tconstructor(${params}) {\n\t\t${}\n\t}\n}", {
        label: "class",
        detail: "definition",
        type: "keyword"
      }), (0, wF.u)('import {${names}} from "${module}"\n${}', {
        label: "import",
        detail: "named",
        type: "keyword"
      }), (0, wF.u)('import ${name} from "${module}"\n${}', {
        label: "import",
        detail: "default",
        type: "keyword"
      })],
      gF = EF.concat([(0, wF.u)("interface ${name} {\n\t${}\n}", {
        label: "interface",
        detail: "definition",
        type: "keyword"
      }), (0, wF.u)("type ${name} = ${type}", {
        label: "type",
        detail: "definition",
        type: "keyword"
      }), (0, wF.u)("enum ${name} {\n\t${}\n}", {
        label: "enum",
        detail: "definition",
        type: "keyword"
      })]),
      WF = new KF.t,
      vF = new Set(["Script", "Block", "FunctionExpression", "FunctionDeclaration", "ArrowFunction", "MethodDeclaration", "ForStatement"]);

    function Fc(FF) {
      return (cF, IF) => {
        let KF = cF.node.getChild("VariableDefinition");
        return KF && IF(KF, FF), !0
      }
    }
    const cc = ["FunctionDeclaration"],
      Ic = {
        FunctionDeclaration: Fc("function"),
        ClassDeclaration: Fc("class"),
        ClassExpression: () => !0,
        EnumDeclaration: Fc("constant"),
        TypeAliasDeclaration: Fc("type"),
        NamespaceDeclaration: Fc("namespace"),
        VariableDefinition(FF, cF) {
          FF.matchContext(cc) || cF(FF, "variable")
        },
        TypeDefinition(FF, cF) {
          cF(FF, "type")
        },
        __proto__: null
      };

    function Kc(FF, cF) {
      let IF = WF.get(cF);
      if (IF) return IF;
      let sF = [],
        AF = !0;

      function uF(cF, IF) {
        let KF = FF.sliceString(cF.from, cF.to);
        sF.push({
          label: KF,
          type: IF
        })
      }
      return cF.cursor(KF.g.IncludeAnonymous).iterate((cF => {
        if (AF) AF = !1;
        else if (cF.name) {
          let FF = Ic[cF.name];
          if (FF && FF(cF, uF) || vF.has(cF.name)) return !1
        } else if (cF.to - cF.from > 8192) {
          for (let IF of Kc(FF, cF.node)) sF.push(IF);
          return !1
        }
      })), WF.set(cF, sF), sF
    }
    const sc = /^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/,
      Ac = ["TemplateString", "String", "RegExp", "LineComment", "BlockComment", "VariableDefinition", "TypeDefinition", "Label", "PropertyDefinition", "PropertyName", "PrivatePropertyDefinition", "PrivatePropertyName", "JSXText", "JSXAttributeValue", "JSXOpenTag", "JSXCloseTag", "JSXSelfClosingTag", ".", "?."];

    function uc(FF) {
      let cF = (0, ZF.wb)(FF.state).resolveInner(FF.pos, -1);
      if (Ac.indexOf(cF.name) > -1) return null;
      let IF = "VariableName" == cF.name || cF.to - cF.from < 20 && sc.test(FF.state.sliceDoc(cF.from, cF.to));
      if (!IF && !FF.explicit) return null;
      let KF = [];
      for (let sF = cF; sF; sF = sF.parent) vF.has(sF.name) && (KF = KF.concat(Kc(FF.state.doc, sF)));
      return {
        options: KF,
        from: IF ? cF.from : FF.pos,
        validFor: sc
      }
    }
    const ic = ZF.g.define({
        name: "javascript",
        parser: nF.configure({
          props: [ZF.cb.add({
            IfStatement: (0, ZF.r)({
              except: /^\s*({|else\b)/
            }),
            TryStatement: (0, ZF.r)({
              except: /^\s*({|catch\b|finally\b)/
            }),
            LabeledStatement: ZF.E,
            SwitchBody: FF => {
              let cF = FF.textAfter,
                IF = /^\s*\}/.test(cF),
                KF = /^\s*(case|default)\b/.test(cF);
              return FF.baseIndent + (IF ? 0 : KF ? 1 : 2) * FF.unit
            },
            Block: (0, ZF.A)({
              closing: "}"
            }),
            ArrowFunction: FF => FF.baseIndent + FF.unit,
            "TemplateString BlockComment": () => null,
            "Statement Property": (0, ZF.r)({
              except: /^\s*{/
            }),
            JSXElement(FF) {
              let cF = /^\s*<\//.test(FF.textAfter);
              return FF.lineIndent(FF.node.from) + (cF ? 0 : FF.unit)
            },
            JSXEscape(FF) {
              let cF = /\s*\}/.test(FF.textAfter);
              return FF.lineIndent(FF.node.from) + (cF ? 0 : FF.unit)
            },
            "JSXOpenTag JSXSelfClosingTag": FF => FF.column(FF.node.from) + FF.unit
          }), ZF.Q.add({
            "Block ClassBody SwitchBody EnumBody ObjectExpression ArrayExpression ObjectType": ZF.J,
            BlockComment: FF => ({
              from: FF.from + 2,
              to: FF.to - 2
            }),
            JSXElement(FF) {
              let cF = FF.firstChild;
              if (!cF || "JSXSelfClosingTag" == cF.name) return null;
              let IF = FF.lastChild;
              return {
                from: cF.to,
                to: IF.type.isError ? FF.to : IF.from
              }
            },
            "JSXSelfClosingTag JSXOpenTag"(FF) {
              var cF;
              let IF = null === (cF = FF.firstChild) || void 0 === cF ? void 0 : cF.nextSibling,
                KF = FF.lastChild;
              return !IF || IF.type.isError ? null : {
                from: IF.to,
                to: KF.type.isError ? FF.to : KF.from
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
      bc = {
        test: FF => /^JSX/.test(FF.name),
        facet: (0, ZF.w)({
          commentTokens: {
            block: {
              open: "{/*",
              close: "*/}"
            }
          }
        })
      },
      oc = ic.configure({
        dialect: "ts"
      }, "typescript"),
      rc = ic.configure({
        dialect: "jsx",
        props: [ZF.mb.add((FF => FF.isTop ? [bc] : void 0))]
      }),
      Gc = ic.configure({
        dialect: "jsx ts",
        props: [ZF.mb.add((FF => FF.isTop ? [bc] : void 0))]
      }, "typescript");
    let kc = FF => ({
      label: FF,
      type: "keyword"
    });
    const Qc = "break case const continue default delete export extends false finally in instanceof let new return static super switch this throw true typeof var yield".split(" ").map(kc),
      Yc = Qc.concat(["declare", "implements", "private", "protected", "public"].map(kc));

    function zc() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        cF = FF.jsx ? FF.typescript ? Gc : rc : FF.typescript ? oc : ic,
        IF = FF.typescript ? gF.concat(Yc) : EF.concat(Qc);
      return new ZF.k(cF, [ic.data.of({
        autocomplete: (0, wF.s)(Ac, (0, wF.p)(IF))
      }), ic.data.of({
        autocomplete: uc
      }), FF.jsx ? Sc : []])
    }

    function Bc(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : FF.length;
      for (let KF = null === cF || void 0 === cF ? void 0 : cF.firstChild; KF; KF = KF.nextSibling)
        if ("JSXIdentifier" == KF.name || "JSXBuiltin" == KF.name || "JSXNamespacedName" == KF.name || "JSXMemberExpression" == KF.name) return FF.sliceString(KF.from, Math.min(KF.to, IF));
      return ""
    }
    const Jc = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      Sc = NF.j.inputHandler.of(((FF, cF, IF, KF, sF) => {
        if ((Jc ? FF.composing : FF.compositionStarted) || FF.state.readOnly || cF != IF || ">" != KF && "/" != KF || !ic.isActiveAt(FF.state, cF, -1)) return !1;
        let AF = sF(),
          {
            state: uF
          } = AF,
          iF = uF.changeByRange((FF => {
            var cF;
            let IF, {
                head: sF
              } = FF,
              AF = (0, ZF.wb)(uF).resolveInner(sF - 1, -1);
            if ("JSXStartTag" == AF.name && (AF = AF.parent), uF.doc.sliceString(sF - 1, sF) != KF || "JSXAttributeValue" == AF.name && AF.to > sF);
            else {
              if (">" == KF && "JSXFragmentTag" == AF.name) return {
                range: FF,
                changes: {
                  from: sF,
                  insert: "</>"
                }
              };
              if ("/" == KF && "JSXStartCloseTag" == AF.name) {
                let FF = AF.parent,
                  KF = FF.parent;
                if (KF && FF.from == sF - 2 && ((IF = Bc(uF.doc, KF.firstChild, sF)) || "JSXFragmentTag" == (null === (cF = KF.firstChild) || void 0 === cF ? void 0 : cF.name))) {
                  let FF = `${IF}>`;
                  return {
                    range: jF.j.cursor(sF + FF.length, -1),
                    changes: {
                      from: sF,
                      insert: FF
                    }
                  }
                }
              } else if (">" == KF) {
                let cF = function(FF) {
                  for (;;) {
                    if ("JSXOpenTag" == FF.name || "JSXSelfClosingTag" == FF.name || "JSXFragmentTag" == FF.name) return FF;
                    if ("JSXEscape" == FF.name || !FF.parent) return null;
                    FF = FF.parent
                  }
                }(AF);
                if (cF && "JSXOpenTag" == cF.name && !/^\/?>|^<\//.test(uF.doc.sliceString(sF, sF + 2)) && (IF = Bc(uF.doc, cF, sF))) return {
                  range: FF,
                  changes: {
                    from: sF,
                    insert: `</${IF}>`
                  }
                }
              }
            }
            return {
              range: FF
            }
          }));
        return !iF.changes.empty && (FF.dispatch([AF, uF.update(iF, {
          userEvent: "input.complete",
          scrollIntoView: !0
        })]), !0)
      }))
  },
  55967: (FF, cF, IF) => {
    IF.d(cF, {
      $: () => PF,
      A: () => UF,
      E: () => mF,
      I: () => Sc,
      J: () => EF,
      N: () => oc,
      Q: () => wF,
      U: () => JF,
      Y: () => aF,
      b: () => tc,
      c: () => TF,
      cb: () => dF,
      db: () => jF,
      g: () => YF,
      gb: () => qF,
      ib: () => xF,
      k: () => LF,
      lb: () => hc,
      mb: () => GF,
      n: () => lc,
      ob: () => Mc,
      r: () => nF,
      sb: () => BF,
      v: () => Lc,
      w: () => rF,
      wb: () => zF
    });
    var KF, sF = IF(55970),
      AF = IF(55946),
      uF = IF(55955),
      iF = IF(55974),
      bF = IF(55958);
    const oF = new sF.j;

    function rF(FF) {
      return AF.n.define({
        combine: FF ? cF => cF.concat(FF) : void 0
      })
    }
    const GF = new sF.j;
    class kF {
      constructor(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this.data = FF, this.name = KF, AF.m.prototype.hasOwnProperty("tree") || Object.defineProperty(AF.m.prototype, "tree", {
          get() {
            return zF(this)
          }
        }), this.parser = cF, this.extension = [DF.of(this), AF.m.languageData.of(((FF, cF, IF) => {
          let KF = QF(FF, cF, IF),
            sF = KF.type.prop(oF);
          if (!sF) return [];
          let AF = FF.facet(sF),
            uF = KF.type.prop(GF);
          if (uF) {
            let sF = KF.resolve(cF - KF.from, IF);
            for (let cF of uF)
              if (cF.test(sF, FF)) {
                let IF = FF.facet(cF.facet);
                return "replace" == cF.type ? IF : IF.concat(AF)
              }
          }
          return AF
        }))].concat(IF)
      }
      isActiveAt(FF, cF) {
        return QF(FF, cF, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1).type.prop(oF) == this.data
      }
      findRegions(FF) {
        let cF = FF.facet(DF);
        if ((null === cF || void 0 === cF ? void 0 : cF.data) == this.data) return [{
          from: 0,
          to: FF.doc.length
        }];
        if (!cF || !cF.allowsNesting) return [];
        let IF = [],
          KF = (FF, cF) => {
            if (FF.prop(oF) == this.data) return void IF.push({
              from: cF,
              to: cF + FF.length
            });
            let AF = FF.prop(sF.j.mounted);
            if (AF) {
              if (AF.tree.prop(oF) == this.data) {
                if (AF.overlay)
                  for (let FF of AF.overlay) IF.push({
                    from: FF.from + cF,
                    to: FF.to + cF
                  });
                else IF.push({
                  from: cF,
                  to: cF + FF.length
                });
                return
              }
              if (AF.overlay) {
                let FF = IF.length;
                if (KF(AF.tree, AF.overlay[0].from + cF), IF.length > FF) return
              }
            }
            for (let IF = 0; IF < FF.children.length; IF++) {
              let AF = FF.children[IF];
              AF instanceof sF.z && KF(AF, FF.positions[IF] + cF)
            }
          };
        return KF(zF(FF), 0), IF
      }
      get allowsNesting() {
        return !0
      }
    }

    function QF(FF, cF, IF) {
      let KF = FF.facet(DF),
        AF = zF(FF).topNode;
      if (!KF || KF.allowsNesting)
        for (let uF = AF; uF; uF = uF.enter(cF, IF, sF.g.ExcludeBuffers | sF.g.EnterBracketed)) uF.type.isTop && (AF = uF);
      return AF
    }
    kF.setState = AF.C.define();
    class YF extends kF {
      constructor(FF, cF, IF) {
        super(FF, cF, [], IF), this.parser = cF
      }
      static define(FF) {
        let cF = rF(FF.languageData);
        return new YF(cF, FF.parser.configure({
          props: [oF.add((FF => FF.isTop ? cF : void 0))]
        }), FF.name)
      }
      configure(FF, cF) {
        return new YF(this.data, this.parser.configure(FF), cF || this.name)
      }
      get allowsNesting() {
        return this.parser.hasWrappers()
      }
    }

    function zF(FF) {
      let cF = FF.field(kF.state, !1);
      return cF ? cF.tree : sF.z.empty
    }

    function BF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF.doc.length;
      var IF;
      return (null === (IF = FF.field(kF.state, !1)) || void 0 === IF ? void 0 : IF.context.isDone(cF)) || !1
    }

    function JF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF.viewport.to,
        IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        KF = function(FF, cF) {
          let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
          var KF;
          let sF = null === (KF = FF.field(kF.state, !1)) || void 0 === KF ? void 0 : KF.context;
          if (!sF) return null;
          let AF = sF.viewport;
          sF.updateViewport({
            from: 0,
            to: cF
          });
          let uF = sF.isDone(cF) || sF.work(IF, cF) ? sF.tree : null;
          return sF.updateViewport(AF), uF
        }(FF.state, cF, IF);
      return KF != zF(FF.state) && FF.dispatch({}), !!KF
    }
    class SF {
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
      read(FF, cF) {
        let IF = this.cursorPos - this.string.length;
        return FF < IF || cF >= this.cursorPos ? this.doc.sliceString(FF, cF) : this.string.slice(FF - IF, cF - IF)
      }
    }
    let VF = null;
    class tF {
      constructor(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          KF = arguments.length > 3 ? arguments[3] : void 0,
          sF = arguments.length > 4 ? arguments[4] : void 0,
          AF = arguments.length > 5 ? arguments[5] : void 0,
          uF = arguments.length > 6 ? arguments[6] : void 0,
          iF = arguments.length > 7 ? arguments[7] : void 0;
        this.parser = FF, this.state = cF, this.fragments = IF, this.tree = KF, this.treeLen = sF, this.viewport = AF, this.skipped = uF, this.scheduleOn = iF, this.parse = null, this.tempSkipped = []
      }
      static create(FF, cF, IF) {
        return new tF(FF, cF, [], sF.z.empty, 0, IF, [], null)
      }
      startParse() {
        return this.parser.startParse(new SF(this.state.doc), this.fragments)
      }
      work(FF, cF) {
        return null != cF && cF >= this.state.doc.length && (cF = void 0), this.tree != sF.z.empty && this.isDone(null !== cF && void 0 !== cF ? cF : this.state.doc.length) ? (this.takeTree(), !0) : this.withContext((() => {
          var IF;
          if ("number" == typeof FF) {
            let cF = Date.now() + FF;
            FF = () => Date.now() > cF
          }
          for (this.parse || (this.parse = this.startParse()), null != cF && (null == this.parse.stoppedAt || this.parse.stoppedAt > cF) && cF < this.state.doc.length && this.parse.stopAt(cF);;) {
            let KF = this.parse.advance();
            if (KF) {
              if (this.fragments = this.withoutTempSkipped(sF.y.addTree(KF, this.fragments, null != this.parse.stoppedAt)), this.treeLen = null !== (IF = this.parse.stoppedAt) && void 0 !== IF ? IF : this.state.doc.length, this.tree = KF, this.parse = null, !(this.treeLen < (null !== cF && void 0 !== cF ? cF : this.state.doc.length))) return !0;
              this.parse = this.startParse()
            }
            if (FF()) return !1
          }
        }))
      }
      takeTree() {
        let FF, cF;
        this.parse && (FF = this.parse.parsedPos) >= this.treeLen && ((null == this.parse.stoppedAt || this.parse.stoppedAt > FF) && this.parse.stopAt(FF), this.withContext((() => {
          for (; !(cF = this.parse.advance()););
        })), this.treeLen = FF, this.tree = cF, this.fragments = this.withoutTempSkipped(sF.y.addTree(this.tree, this.fragments, !0)), this.parse = null)
      }
      withContext(FF) {
        let cF = VF;
        VF = this;
        try {
          return FF()
        } finally {
          VF = cF
        }
      }
      withoutTempSkipped(FF) {
        for (let cF; cF = this.tempSkipped.pop();) FF = RF(FF, cF.from, cF.to);
        return FF
      }
      changes(FF, cF) {
        let {
          fragments: IF,
          tree: KF,
          treeLen: AF,
          viewport: uF,
          skipped: iF
        } = this;
        if (this.takeTree(), !FF.empty) {
          let cF = [];
          if (FF.iterChangedRanges(((FF, IF, KF, sF) => cF.push({
              fromA: FF,
              toA: IF,
              fromB: KF,
              toB: sF
            }))), IF = sF.y.applyChanges(IF, cF), KF = sF.z.empty, AF = 0, uF = {
              from: FF.mapPos(uF.from, -1),
              to: FF.mapPos(uF.to, 1)
            }, this.skipped.length) {
            iF = [];
            for (let cF of this.skipped) {
              let IF = FF.mapPos(cF.from, 1),
                KF = FF.mapPos(cF.to, -1);
              IF < KF && iF.push({
                from: IF,
                to: KF
              })
            }
          }
        }
        return new tF(this.parser, cF, IF, KF, AF, uF, iF, this.scheduleOn)
      }
      updateViewport(FF) {
        if (this.viewport.from == FF.from && this.viewport.to == FF.to) return !1;
        this.viewport = FF;
        let cF = this.skipped.length;
        for (let IF = 0; IF < this.skipped.length; IF++) {
          let {
            from: cF,
            to: KF
          } = this.skipped[IF];
          cF < FF.to && KF > FF.from && (this.fragments = RF(this.fragments, cF, KF), this.skipped.splice(IF--, 1))
        }
        return !(this.skipped.length >= cF) && (this.reset(), !0)
      }
      reset() {
        this.parse && (this.takeTree(), this.parse = null)
      }
      skipUntilInView(FF, cF) {
        this.skipped.push({
          from: FF,
          to: cF
        })
      }
      static getSkippingParser(FF) {
        return new class extends sF.w {
          createParse(cF, IF, KF) {
            let AF = KF[0].from,
              uF = KF[KF.length - 1].to;
            return {
              parsedPos: AF,
              advance() {
                let cF = VF;
                if (cF) {
                  for (let FF of KF) cF.tempSkipped.push(FF);
                  FF && (cF.scheduleOn = cF.scheduleOn ? Promise.all([cF.scheduleOn, FF]) : FF)
                }
                return this.parsedPos = uF, new sF.z(sF.p.none, [], [], uF - AF)
              },
              stoppedAt: null,
              stopAt() {}
            }
          }
        }
      }
      isDone(FF) {
        FF = Math.min(FF, this.state.doc.length);
        let cF = this.fragments;
        return this.treeLen >= FF && cF.length && 0 == cF[0].from && cF[0].to >= FF
      }
      static get() {
        return VF
      }
    }

    function RF(FF, cF, IF) {
      return sF.y.applyChanges(FF, [{
        fromA: cF,
        toA: IF,
        fromB: cF,
        toB: IF
      }])
    }
    class pF {
      constructor(FF) {
        this.context = FF, this.tree = FF.tree
      }
      apply(FF) {
        if (!FF.docChanged && this.tree == this.context.tree) return this;
        let cF = this.context.changes(FF.changes, FF.state),
          IF = this.context.treeLen == FF.startState.doc.length ? void 0 : Math.max(FF.changes.mapPos(this.context.treeLen), cF.viewport.to);
        return cF.work(20, IF) || cF.takeTree(), new pF(cF)
      }
      static init(FF) {
        let cF = Math.min(3e3, FF.doc.length),
          IF = tF.create(FF.facet(DF).parser, FF, {
            from: 0,
            to: cF
          });
        return IF.work(20, cF) || IF.takeTree(), new pF(IF)
      }
    }
    kF.state = AF.D.define({
      create: pF.init,
      update(FF, cF) {
        for (let IF of cF.effects)
          if (IF.is(kF.setState)) return IF.value;
        return cF.startState.facet(DF) != cF.state.facet(DF) ? pF.init(cF.state) : FF.apply(cF)
      }
    });
    let fF = FF => {
      let cF = setTimeout((() => FF()), 500);
      return () => clearTimeout(cF)
    };
    "undefined" != typeof requestIdleCallback && (fF = FF => {
      let cF = -1,
        IF = setTimeout((() => {
          cF = requestIdleCallback(FF, {
            timeout: 400
          })
        }), 100);
      return () => cF < 0 ? clearTimeout(IF) : cancelIdleCallback(cF)
    });
    const MF = "undefined" != typeof navigator && (null === (KF = navigator.scheduling) || void 0 === KF ? void 0 : KF.isInputPending) ? () => navigator.scheduling.isInputPending() : null,
      eF = uF.r.fromClass(class {
        constructor(FF) {
          this.view = FF, this.working = null, this.workScheduled = 0, this.chunkEnd = -1, this.chunkBudget = -1, this.work = this.work.bind(this), this.scheduleWork()
        }
        update(FF) {
          let cF = this.view.state.field(kF.state).context;
          (cF.updateViewport(FF.view.viewport) || this.view.viewport.to > cF.treeLen) && this.scheduleWork(), (FF.docChanged || FF.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()), this.checkAsyncSchedule(cF)
        }
        scheduleWork() {
          if (this.working) return;
          let {
            state: FF
          } = this.view, cF = FF.field(kF.state);
          cF.tree == cF.context.tree && cF.context.isDone(FF.doc.length) || (this.working = fF(this.work))
        }
        work(FF) {
          this.working = null;
          let cF = Date.now();
          if (this.chunkEnd < cF && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = cF + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0) return;
          let {
            state: IF,
            viewport: {
              to: KF
            }
          } = this.view, sF = IF.field(kF.state);
          if (sF.tree == sF.context.tree && sF.context.isDone(KF + 1e5)) return;
          let AF = Date.now() + Math.min(this.chunkBudget, 100, FF && !MF ? Math.max(25, FF.timeRemaining() - 5) : 1e9),
            uF = sF.context.treeLen < KF && IF.doc.length > KF + 1e3,
            iF = sF.context.work((() => MF && MF() || Date.now() > AF), KF + (uF ? 0 : 1e5));
          this.chunkBudget -= Date.now() - cF, (iF || this.chunkBudget <= 0) && (sF.context.takeTree(), this.view.dispatch({
            effects: kF.setState.of(new pF(sF.context))
          })), this.chunkBudget > 0 && (!iF || uF) && this.scheduleWork(), this.checkAsyncSchedule(sF.context)
        }
        checkAsyncSchedule(FF) {
          FF.scheduleOn && (this.workScheduled++, FF.scheduleOn.then((() => this.scheduleWork())).catch((FF => (0, uF.R)(this.view.state, FF))).then((() => this.workScheduled--)), FF.scheduleOn = null)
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
      DF = AF.n.define({
        combine: FF => FF.length ? FF[0] : null,
        enables: FF => [kF.state, eF, uF.j.contentAttributes.compute([FF], (cF => {
          let IF = cF.facet(FF);
          return IF && IF.name ? {
            "data-language": IF.name
          } : {}
        }))]
      });
    class LF {
      constructor(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        this.language = FF, this.support = cF, this.extension = [FF, cF]
      }
    }
    const CF = AF.n.define(),
      xF = AF.n.define({
        combine: FF => {
          if (!FF.length) return "  ";
          let cF = FF[0];
          if (!cF || /\S/.test(cF) || Array.from(cF).some((FF => FF != cF[0]))) throw new Error("Invalid indent unit: " + JSON.stringify(FF[0]));
          return cF
        }
      });

    function aF(FF) {
      let cF = FF.facet(xF);
      return 9 == cF.charCodeAt(0) ? FF.tabSize * cF.length : cF.length
    }

    function qF(FF, cF) {
      let IF = "",
        KF = FF.tabSize,
        sF = FF.facet(xF)[0];
      if ("\t" == sF) {
        for (; cF >= KF;) IF += "\t", cF -= KF;
        sF = " "
      }
      for (let AF = 0; AF < cF; AF++) IF += sF;
      return IF
    }

    function PF(FF, cF) {
      FF instanceof AF.m && (FF = new TF(FF));
      for (let KF of FF.state.facet(CF)) {
        let IF = KF(FF, cF);
        if (void 0 !== IF) return IF
      }
      let IF = zF(FF.state);
      return IF.length >= cF ? function(FF, cF, IF) {
        let KF = cF.resolveStack(IF),
          sF = cF.resolveInner(IF, -1).resolve(IF, 0).enterUnfinishedNodesBefore(IF);
        if (sF != KF.node) {
          let FF = [];
          for (let cF = sF; cF && !(cF.from < KF.node.from || cF.to > KF.node.to || cF.from == KF.node.from && cF.type == KF.node.type); cF = cF.parent) FF.push(cF);
          for (let cF = FF.length - 1; cF >= 0; cF--) KF = {
            node: FF[cF],
            next: KF
          }
        }
        return XF(KF, FF, IF)
      }(FF, IF, cF) : null
    }
    class TF {
      constructor(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.state = FF, this.options = cF, this.unit = aF(FF)
      }
      lineAt(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          IF = this.state.doc.lineAt(FF),
          {
            simulateBreak: KF,
            simulateDoubleBreak: sF
          } = this.options;
        return null != KF && KF >= IF.from && KF <= IF.to ? sF && KF == FF ? {
          text: "",
          from: FF
        } : (cF < 0 ? KF < FF : KF <= FF) ? {
          text: IF.text.slice(KF - IF.from),
          from: KF
        } : {
          text: IF.text.slice(0, KF - IF.from),
          from: IF.from
        } : IF
      }
      textAfterPos(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        if (this.options.simulateDoubleBreak && FF == this.options.simulateBreak) return "";
        let {
          text: IF,
          from: KF
        } = this.lineAt(FF, cF);
        return IF.slice(FF - KF, Math.min(IF.length, FF + 100 - KF))
      }
      column(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: IF,
            from: KF
          } = this.lineAt(FF, cF),
          sF = this.countColumn(IF, FF - KF),
          AF = this.options.overrideIndentation ? this.options.overrideIndentation(KF) : -1;
        return AF > -1 && (sF += AF - this.countColumn(IF, IF.search(/\S|$/))), sF
      }
      countColumn(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF.length;
        return (0, AF.W)(FF, this.state.tabSize, cF)
      }
      lineIndent(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: IF,
            from: KF
          } = this.lineAt(FF, cF),
          sF = this.options.overrideIndentation;
        if (sF) {
          let FF = sF(KF);
          if (FF > -1) return FF
        }
        return this.countColumn(IF, IF.search(/\S|$/))
      }
      get simulatedBreak() {
        return this.options.simulateBreak || null
      }
    }
    const dF = new sF.j;

    function XF(FF, cF, IF) {
      for (let KF = FF; KF; KF = KF.next) {
        let FF = yF(KF.node);
        if (FF) return FF(HF.create(cF, IF, KF))
      }
      return 0
    }

    function yF(FF) {
      let cF = FF.type.prop(dF);
      if (cF) return cF;
      let IF, KF = FF.firstChild;
      if (KF && (IF = KF.type.prop(sF.j.closedBy))) {
        let cF = FF.lastChild,
          KF = cF && IF.indexOf(cF.name) > -1;
        return FF => hF(FF, !0, 1, void 0, KF && ! function(FF) {
          return FF.pos == FF.options.simulateBreak && FF.options.simulateDoubleBreak
        }(FF) ? cF.from : void 0)
      }
      return null == FF.parent ? lF : null
    }

    function lF() {
      return 0
    }
    class HF extends TF {
      constructor(FF, cF, IF) {
        super(FF.state, FF.options), this.base = FF, this.pos = cF, this.context = IF
      }
      get node() {
        return this.context.node
      }
      static create(FF, cF, IF) {
        return new HF(FF, cF, IF)
      }
      get textAfter() {
        return this.textAfterPos(this.pos)
      }
      get baseIndent() {
        return this.baseIndentFor(this.node)
      }
      baseIndentFor(FF) {
        let cF = this.state.doc.lineAt(FF.from);
        for (;;) {
          let IF = FF.resolve(cF.from);
          for (; IF.parent && IF.parent.from == IF.from;) IF = IF.parent;
          if (OF(IF, FF)) break;
          cF = this.state.doc.lineAt(IF.from)
        }
        return this.lineIndent(cF.from)
      }
      continue () {
        return XF(this.context.next, this.base, this.pos)
      }
    }

    function OF(FF, cF) {
      for (let IF = cF; IF; IF = IF.parent)
        if (FF == IF) return !0;
      return !1
    }

    function UF(FF) {
      let {
        closing: cF,
        align: IF = !0,
        units: KF = 1
      } = FF;
      return FF => hF(FF, IF, KF, cF)
    }

    function hF(FF, cF, IF, KF, sF) {
      let AF = FF.textAfter,
        uF = AF.match(/^\s*/)[0].length,
        iF = KF && AF.slice(uF, uF + KF.length) == KF || sF == FF.pos + uF,
        bF = cF ? function(FF) {
          let cF = FF.node,
            IF = cF.childAfter(cF.from),
            KF = cF.lastChild;
          if (!IF) return null;
          let sF = FF.options.simulateBreak,
            AF = FF.state.doc.lineAt(IF.from),
            uF = null == sF || sF <= AF.from ? AF.to : Math.min(AF.to, sF);
          for (let iF = IF.to;;) {
            let FF = cF.childAfter(iF);
            if (!FF || FF == KF) return null;
            if (!FF.type.isSkipped) {
              if (FF.from >= uF) return null;
              let cF = /^ */.exec(AF.text.slice(IF.to - AF.from))[0].length;
              return {
                from: IF.from,
                to: IF.to + cF
              }
            }
            iF = FF.to
          }
        }(FF) : null;
      return bF ? iF ? FF.column(bF.from) : FF.column(bF.to) : FF.baseIndent + (iF ? 0 : FF.unit * IF)
    }
    const mF = FF => FF.baseIndent;

    function nF() {
      let {
        except: FF,
        units: cF = 1
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return IF => {
        let KF = FF && FF.test(IF.textAfter);
        return IF.baseIndent + (KF ? 0 : cF * IF.unit)
      }
    }
    const ZF = 200;

    function jF() {
      return AF.m.transactionFilter.of((FF => {
        if (!FF.docChanged || !FF.isUserEvent("input.type") && !FF.isUserEvent("input.complete")) return FF;
        let cF = FF.startState.languageDataAt("indentOnInput", FF.startState.selection.main.head);
        if (!cF.length) return FF;
        let IF = FF.newDoc,
          {
            head: KF
          } = FF.newSelection.main,
          sF = IF.lineAt(KF);
        if (KF > sF.from + ZF) return FF;
        let AF = IF.sliceString(sF.from, KF);
        if (!cF.some((FF => FF.test(AF)))) return FF;
        let {
          state: uF
        } = FF, iF = -1, bF = [];
        for (let {
            head: oF
          }
          of uF.selection.xB) {
          let FF = uF.doc.lineAt(oF);
          if (FF.from == iF) continue;
          iF = FF.from;
          let cF = PF(uF, FF.from);
          if (null == cF) continue;
          let IF = /^\s*/.exec(FF.text)[0],
            KF = qF(uF, cF);
          IF != KF && bF.push({
            from: FF.from,
            to: FF.from + IF.length,
            insert: KF
          })
        }
        return bF.length ? [FF, {
          changes: bF,
          sequential: !0
        }] : FF
      }))
    }
    const NF = AF.n.define(),
      wF = new sF.j;

    function EF(FF) {
      let cF = FF.firstChild,
        IF = FF.lastChild;
      return cF && cF.to < IF.from ? {
        from: cF.to,
        to: IF.type.isError ? FF.to : IF.from
      } : null
    }

    function gF(FF) {
      let cF = FF.lastChild;
      return cF && cF.to == FF.to && cF.type.isError
    }

    function WF(FF, cF, IF) {
      for (let KF of FF.facet(NF)) {
        let sF = KF(FF, cF, IF);
        if (sF) return sF
      }
      return function(FF, cF, IF) {
        let KF = zF(FF);
        if (KF.length < IF) return null;
        let sF = null;
        for (let AF = KF.resolveStack(IF, 1); AF; AF = AF.next) {
          let uF = AF.node;
          if (uF.to <= IF || uF.from > IF) continue;
          if (sF && uF.from < cF) break;
          let iF = uF.type.prop(wF);
          if (iF && (uF.to < KF.length - 50 || KF.length == FF.doc.length || !gF(uF))) {
            let KF = iF(uF, FF);
            KF && KF.from <= IF && KF.from >= cF && KF.to > IF && (sF = KF)
          }
        }
        return sF
      }(FF, cF, IF)
    }

    function vF(FF, cF) {
      let IF = cF.mapPos(FF.from, 1),
        KF = cF.mapPos(FF.to, -1);
      return IF >= KF ? void 0 : {
        from: IF,
        to: KF
      }
    }
    const Fc = AF.C.define({
        map: vF
      }),
      cc = AF.C.define({
        map: vF
      });

    function Ic(FF) {
      let cF = [];
      for (let {
          head: IF
        }
        of FF.state.selection.xB) cF.some((FF => FF.from <= IF && FF.to >= IF)) || cF.push(FF.lineBlockAt(IF));
      return cF
    }
    const Kc = AF.D.define({
      create: () => uF.c.none,
      update(FF, cF) {
        cF.isUserEvent("delete") && cF.changes.iterChangedRanges(((cF, IF) => FF = sc(FF, cF, IF))), FF = FF.map(cF.changes);
        for (let IF of cF.effects)
          if (IF.is(Fc) && !uc(FF, IF.value.from, IF.value.to)) {
            let {
              preparePlaceholder: KF
            } = cF.state.facet(Gc), sF = KF ? uF.c.replace({
              widget: new zc(KF(cF.state, IF.value))
            }) : Yc;
            FF = FF.update({
              add: [sF.range(IF.value.from, IF.value.to)]
            })
          } else IF.is(cc) && (FF = FF.update({
            filter: (FF, cF) => IF.value.from != FF || IF.value.to != cF,
            filterFrom: IF.value.from,
            filterTo: IF.value.to
          }));
        return cF.selection && (FF = sc(FF, cF.selection.main.head)), FF
      },
      provide: FF => uF.j.dK.from(FF),
      toJSON(FF, cF) {
        let IF = [];
        return FF.between(0, cF.doc.length, ((FF, cF) => {
          IF.push(FF, cF)
        })), IF
      },
      fromJSON(FF) {
        if (!Array.isArray(FF) || FF.length % 2) throw new RangeError("Invalid JSON for fold state");
        let cF = [];
        for (let IF = 0; IF < FF.length;) {
          let KF = FF[IF++],
            sF = FF[IF++];
          if ("number" != typeof KF || "number" != typeof sF) throw new RangeError("Invalid JSON for fold state");
          cF.push(Yc.range(KF, sF))
        }
        return uF.c.set(cF, !0)
      }
    });

    function sc(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cF,
        KF = !1;
      return FF.between(cF, IF, ((FF, sF) => {
        FF < IF && sF > cF && (KF = !0)
      })), KF ? FF.update({
        filterFrom: cF,
        filterTo: IF,
        filter: (FF, KF) => FF >= IF || KF <= cF
      }) : FF
    }

    function Ac(FF, cF, IF) {
      var KF;
      let sF = null;
      return null === (KF = FF.field(Kc, !1)) || void 0 === KF || KF.between(cF, IF, ((FF, cF) => {
        (!sF || sF.from > FF) && (sF = {
          from: FF,
          to: cF
        })
      })), sF
    }

    function uc(FF, cF, IF) {
      let KF = !1;
      return FF.between(cF, cF, ((FF, sF) => {
        FF == cF && sF == IF && (KF = !0)
      })), KF
    }

    function ic(FF, cF) {
      return FF.field(Kc, !1) ? cF : cF.concat(AF.C.appendConfig.of(kc()))
    }

    function bc(FF, cF) {
      let IF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
        KF = FF.state.doc.lineAt(cF.from).number,
        sF = FF.state.doc.lineAt(cF.to).number;
      return uF.j.announce.of(`${FF.state.phrase(IF?"Folded lines":"Unfolded lines")} ${KF} ${FF.state.phrase("to")} ${sF}.`)
    }
    const oc = [{
        key: "Ctrl-Shift-[",
        mac: "Cmd-Alt-[",
        run: FF => {
          for (let cF of Ic(FF)) {
            let IF = WF(FF.state, cF.from, cF.to);
            if (IF) return FF.dispatch({
              effects: ic(FF.state, [Fc.of(IF), bc(FF, IF)])
            }), !0
          }
          return !1
        }
      }, {
        key: "Ctrl-Shift-]",
        mac: "Cmd-Alt-]",
        run: FF => {
          if (!FF.state.field(Kc, !1)) return !1;
          let cF = [];
          for (let IF of Ic(FF)) {
            let KF = Ac(FF.state, IF.from, IF.to);
            KF && cF.push(cc.of(KF), bc(FF, KF, !1))
          }
          return cF.length && FF.dispatch({
            effects: cF
          }), cF.length > 0
        }
      }, {
        key: "Ctrl-Alt-[",
        run: FF => {
          let {
            state: cF
          } = FF, IF = [];
          for (let KF = 0; KF < cF.doc.length;) {
            let sF = FF.lineBlockAt(KF),
              AF = WF(cF, sF.from, sF.to);
            AF && IF.push(Fc.of(AF)), KF = (AF ? FF.lineBlockAt(AF.to) : sF).to + 1
          }
          return IF.length && FF.dispatch({
            effects: ic(FF.state, IF)
          }), !!IF.length
        }
      }, {
        key: "Ctrl-Alt-]",
        run: FF => {
          let cF = FF.state.field(Kc, !1);
          if (!cF || !cF.size) return !1;
          let IF = [];
          return cF.between(0, FF.state.doc.length, ((FF, cF) => {
            IF.push(cc.of({
              from: FF,
              to: cF
            }))
          })), FF.dispatch({
            effects: IF
          }), !0
        }
      }],
      rc = {
        placeholderDOM: null,
        preparePlaceholder: null,
        placeholderText: "\u2026"
      },
      Gc = AF.n.define({
        combine: FF => (0, AF.S)(FF, rc)
      });

    function kc(FF) {
      let cF = [Kc, Vc];
      return FF && cF.push(Gc.of(FF)), cF
    }

    function Qc(FF, cF) {
      let {
        state: IF
      } = FF, KF = IF.facet(Gc), sF = cF => {
        let IF = FF.lineBlockAt(FF.posAtDOM(cF.target)),
          KF = Ac(FF.state, IF.from, IF.to);
        KF && FF.dispatch({
          effects: cc.of(KF)
        }), cF.preventDefault()
      };
      if (KF.placeholderDOM) return KF.placeholderDOM(FF, sF, cF);
      let AF = document.createElement("span");
      return AF.textContent = KF.placeholderText, AF.setAttribute("aria-label", IF.phrase("folded code")), AF.title = IF.phrase("unfold"), AF.className = "cm-foldPlaceholder", AF.onclick = sF, AF
    }
    const Yc = uF.c.replace({
      widget: new class extends uF.t {
        toDOM(FF) {
          return Qc(FF, null)
        }
      }
    });
    class zc extends uF.t {
      constructor(FF) {
        super(), this.value = FF
      }
      eq(FF) {
        return this.value == FF.value
      }
      toDOM(FF) {
        return Qc(FF, this.value)
      }
    }
    const Bc = {
      openText: "\u2304",
      closedText: "\u203a",
      markerDOM: null,
      domEventHandlers: {},
      foldingChanged: () => !1
    };
    class Jc extends uF.n {
      constructor(FF, cF) {
        super(), this.config = FF, this.open = cF
      }
      eq(FF) {
        return this.config == FF.config && this.open == FF.open
      }
      toDOM(FF) {
        if (this.config.markerDOM) return this.config.markerDOM(this.open);
        let cF = document.createElement("span");
        return cF.textContent = this.open ? this.config.openText : this.config.closedText, cF.title = FF.state.phrase(this.open ? "Fold line" : "Unfold line"), cF
      }
    }

    function Sc() {
      let FF = {
          ...Bc,
          ...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
        },
        cF = new Jc(FF, !0),
        IF = new Jc(FF, !1),
        KF = uF.r.fromClass(class {
          constructor(FF) {
            this.from = FF.viewport.from, this.markers = this.buildMarkers(FF)
          }
          update(cF) {
            (cF.docChanged || cF.viewportChanged || cF.startState.facet(DF) != cF.state.facet(DF) || cF.startState.field(Kc, !1) != cF.state.field(Kc, !1) || zF(cF.startState) != zF(cF.state) || FF.foldingChanged(cF)) && (this.markers = this.buildMarkers(cF.view))
          }
          buildMarkers(FF) {
            let KF = new AF.t;
            for (let sF of FF.viewportLineBlocks) {
              let AF = Ac(FF.state, sF.from, sF.to) ? IF : WF(FF.state, sF.from, sF.to) ? cF : null;
              AF && KF.add(sF.from, sF.from, AF)
            }
            return KF.finish()
          }
        }),
        {
          domEventHandlers: sF
        } = FF;
      return [KF, (0, uF.F)({
        class: "cm-foldGutter",
        markers(FF) {
          var cF;
          return (null === (cF = FF.plugin(KF)) || void 0 === cF ? void 0 : cF.markers) || AF.w.empty
        },
        initialSpacer: () => new Jc(FF, !1),
        domEventHandlers: {
          ...sF,
          click: (FF, cF, IF) => {
            if (sF.click && sF.click(FF, cF, IF)) return !0;
            let KF = Ac(FF.state, cF.from, cF.to);
            if (KF) return FF.dispatch({
              effects: cc.of(KF)
            }), !0;
            let AF = WF(FF.state, cF.from, cF.to);
            return !!AF && (FF.dispatch({
              effects: Fc.of(AF)
            }), !0)
          }
        }
      }), kc()]
    }
    const Vc = uF.j.baseTheme({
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
    class tc {
      constructor(FF, cF) {
        let IF;

        function KF(FF) {
          let cF = bF.b.newName();
          return (IF || (IF = Object.create(null)))["." + cF] = FF, cF
        }
        this.specs = FF;
        const sF = "string" == typeof cF.all ? cF.all : cF.all ? KF(cF.all) : void 0,
          AF = cF.scope;
        this.scope = AF instanceof kF ? FF => FF.prop(oF) == AF.data : AF ? FF => FF == AF : void 0, this.style = (0, iF.e)(FF.map((FF => ({
          tag: FF.tag,
          class: FF.class || KF(Object.assign({}, FF, {
            tag: null
          }))
        }))), {
          all: sF
        }).style, this.module = IF ? new bF.b(IF) : null, this.themeType = cF.themeType
      }
      static define(FF, cF) {
        return new tc(FF, cF || {})
      }
    }
    const Rc = AF.n.define(),
      pc = AF.n.define({
        combine: FF => FF.length ? [FF[0]] : null
      });

    function fc(FF) {
      let cF = FF.facet(Rc);
      return cF.length ? cF : FF.facet(pc)
    }

    function Mc(FF, cF) {
      let IF, KF = [Dc];
      return FF instanceof tc && (FF.module && KF.push(uF.j.styleModule.of(FF.module)), IF = FF.themeType), (null === cF || void 0 === cF ? void 0 : cF.fallback) ? KF.push(pc.of(FF)) : IF ? KF.push(Rc.computeN([uF.j.darkTheme], (cF => cF.facet(uF.j.darkTheme) == ("dark" == IF) ? [FF] : []))) : KF.push(Rc.of(FF)), KF
    }
    class ec {
      constructor(FF) {
        this.markCache = Object.create(null), this.tree = zF(FF.state), this.dK = this.buildDeco(FF, fc(FF.state)), this.decoratedTo = FF.viewport.to
      }
      update(FF) {
        let cF = zF(FF.state),
          IF = fc(FF.state),
          KF = IF != fc(FF.startState),
          {
            viewport: sF
          } = FF.view,
          AF = FF.changes.mapPos(this.decoratedTo, 1);
        cF.length < sF.to && !KF && cF.type == this.tree.type && AF >= sF.to ? (this.dK = this.dK.map(FF.changes), this.decoratedTo = AF) : (cF != this.tree || FF.viewportChanged || KF) && (this.tree = cF, this.dK = this.buildDeco(FF.view, IF), this.decoratedTo = sF.to)
      }
      buildDeco(FF, cF) {
        if (!cF || !this.tree.length) return uF.c.none;
        let IF = new AF.t;
        for (let {
            from: KF,
            to: sF
          }
          of FF.UIF)(0, iF.b)(this.tree, cF, ((FF, cF, KF) => {
          IF.add(FF, cF, this.markCache[KF] || (this.markCache[KF] = uF.c.mark({
            class: KF
          })))
        }), KF, sF);
        return IF.finish()
      }
    }
    const Dc = AF.q.high(uF.r.fromClass(ec, {
        dK: FF => FF.dK
      })),
      Lc = tc.define([{
        tag: iF.h.meta,
        color: "#404740"
      }, {
        tag: iF.h.link,
        textDecoration: "underline"
      }, {
        tag: iF.h.heading,
        textDecoration: "underline",
        fontWeight: "bold"
      }, {
        tag: iF.h.emphasis,
        fontStyle: "italic"
      }, {
        tag: iF.h.strong,
        fontWeight: "bold"
      }, {
        tag: iF.h.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: iF.h.keyword,
        color: "#708"
      }, {
        tag: [iF.h.atom, iF.h.bool, iF.h.url, iF.h.contentSeparator, iF.h.labelName],
        color: "#219"
      }, {
        tag: [iF.h.literal, iF.h.inserted],
        color: "#164"
      }, {
        tag: [iF.h.string, iF.h.deleted],
        color: "#a11"
      }, {
        tag: [iF.h.regexp, iF.h.escape, iF.h.special(iF.h.string)],
        color: "#e40"
      }, {
        tag: iF.h.definition(iF.h.variableName),
        color: "#00f"
      }, {
        tag: iF.h.local(iF.h.variableName),
        color: "#30a"
      }, {
        tag: [iF.h.typeName, iF.h.namespace],
        color: "#085"
      }, {
        tag: iF.h.className,
        color: "#167"
      }, {
        tag: [iF.h.special(iF.h.variableName), iF.h.macroName],
        color: "#256"
      }, {
        tag: iF.h.definition(iF.h.propertyName),
        color: "#00c"
      }, {
        tag: iF.h.comment,
        color: "#940"
      }, {
        tag: iF.h.invalid,
        color: "#f00"
      }]),
      Cc = uF.j.baseTheme({
        "&.cm-focused .cm-matchingBracket": {
          backgroundColor: "#328c8252"
        },
        "&.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#bb555544"
        }
      }),
      xc = 1e4,
      ac = "()[]{}",
      qc = AF.n.define({
        combine: FF => (0, AF.S)(FF, {
          afterCursor: !0,
          brackets: ac,
          maxScanDistance: xc,
          renderMatch: dc
        })
      }),
      Pc = uF.c.mark({
        class: "cm-matchingBracket"
      }),
      Tc = uF.c.mark({
        class: "cm-nonmatchingBracket"
      });

    function dc(FF) {
      let cF = [],
        IF = FF.matched ? Pc : Tc;
      return cF.push(IF.range(FF.start.from, FF.start.to)), FF.end && cF.push(IF.range(FF.end.from, FF.end.to)), cF
    }

    function Xc(FF) {
      let cF = [],
        IF = FF.facet(qc);
      for (let KF of FF.selection.xB) {
        if (!KF.empty) continue;
        let sF = hc(FF, KF.head, -1, IF) || KF.head > 0 && hc(FF, KF.head - 1, 1, IF) || IF.afterCursor && (hc(FF, KF.head, 1, IF) || KF.head < FF.doc.length && hc(FF, KF.head + 1, -1, IF));
        sF && (cF = cF.concat(IF.renderMatch(sF, FF)))
      }
      return uF.c.set(cF, !0)
    }
    const yc = [uF.r.fromClass(class {
      constructor(FF) {
        this.paused = !1, this.dK = Xc(FF.state)
      }
      update(FF) {
        (FF.docChanged || FF.selectionSet || this.paused) && (FF.view.composing ? (this.dK = this.dK.map(FF.changes), this.paused = !0) : (this.dK = Xc(FF.state), this.paused = !1))
      }
    }, {
      dK: FF => FF.dK
    }), Cc];

    function lc() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [qc.of(FF), yc]
    }
    const Hc = new sF.j;

    function Oc(FF, cF, IF) {
      let KF = FF.prop(cF < 0 ? sF.j.openedBy : sF.j.closedBy);
      if (KF) return KF;
      if (1 == FF.name.length) {
        let KF = IF.indexOf(FF.name);
        if (KF > -1 && KF % 2 == (cF < 0 ? 1 : 0)) return [IF[KF + cF]]
      }
      return null
    }

    function Uc(FF) {
      let cF = FF.type.prop(Hc);
      return cF ? cF(FF.node) : FF
    }

    function hc(FF, cF, IF) {
      let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        sF = KF.maxScanDistance || xc,
        AF = KF.brackets || ac,
        uF = zF(FF),
        iF = uF.resolveInner(cF, IF);
      for (let bF = iF; bF; bF = bF.parent) {
        let KF = Oc(bF.type, IF, AF);
        if (KF && bF.from < bF.to) {
          let sF = Uc(bF);
          if (sF && (IF > 0 ? cF >= sF.from && cF < sF.to : cF > sF.from && cF <= sF.to)) return mc(FF, cF, IF, bF, sF, KF, AF)
        }
      }
      return function(FF, cF, IF, KF, sF, AF, uF) {
        if (IF < 0 ? !cF : cF == FF.doc.length) return null;
        let iF = IF < 0 ? FF.sliceDoc(cF - 1, cF) : FF.sliceDoc(cF, cF + 1),
          bF = uF.indexOf(iF);
        if (bF < 0 || bF % 2 == 0 != IF > 0) return null;
        let oF = {
            from: IF < 0 ? cF - 1 : cF,
            to: IF > 0 ? cF + 1 : cF
          },
          rF = FF.doc.iterRange(cF, IF > 0 ? FF.doc.length : 0),
          GF = 0;
        for (let kF = 0; !rF.next().done && kF <= AF;) {
          let FF = rF.value;
          IF < 0 && (kF += FF.length);
          let AF = cF + kF * IF;
          for (let cF = IF > 0 ? 0 : FF.length - 1, iF = IF > 0 ? FF.length : -1; cF != iF; cF += IF) {
            let iF = uF.indexOf(FF[cF]);
            if (!(iF < 0 || KF.resolveInner(AF + cF, 1).type != sF))
              if (iF % 2 == 0 == IF > 0) GF++;
              else {
                if (1 == GF) return {
                  start: oF,
                  end: {
                    from: AF + cF,
                    to: AF + cF + 1
                  },
                  matched: iF >> 1 == bF >> 1
                };
                GF--
              }
          }
          IF > 0 && (kF += FF.length)
        }
        return rF.done ? {
          start: oF,
          matched: !1
        } : null
      }(FF, cF, IF, uF, iF.type, sF, AF)
    }

    function mc(FF, cF, IF, KF, sF, AF, uF) {
      let iF = KF.parent,
        bF = {
          from: sF.from,
          to: sF.to
        },
        oF = 0,
        rF = null === iF || void 0 === iF ? void 0 : iF.cursor();
      if (rF && (IF < 0 ? rF.childBefore(KF.from) : rF.childAfter(KF.to)))
        do {
          if (IF < 0 ? rF.to <= KF.from : rF.from >= KF.to) {
            if (0 == oF && AF.indexOf(rF.type.name) > -1 && rF.from < rF.to) {
              let FF = Uc(rF);
              return {
                start: bF,
                end: FF ? {
                  from: FF.from,
                  to: FF.to
                } : void 0,
                matched: !0
              }
            }
            if (Oc(rF.type, IF, uF)) oF++;
            else if (Oc(rF.type, -IF, uF)) {
              if (0 == oF) {
                let FF = Uc(rF);
                return {
                  start: bF,
                  end: FF && FF.from < FF.to ? {
                    from: FF.from,
                    to: FF.to
                  } : void 0,
                  matched: !1
                }
              }
              oF--
            }
          }
        } while (IF < 0 ? rF.prevSibling() : rF.nextSibling());
      return {
        start: bF,
        matched: !1
      }
    }
    const nc = Object.create(null),
      Zc = [sF.p.none],
      jc = [],
      Nc = Object.create(null),
      wc = Object.create(null);
    for (let [Wc, vc] of [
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
      ]) wc[Wc] = gc(nc, vc);

    function Ec(FF, cF) {
      jc.indexOf(FF) > -1 || (jc.push(FF), console.warn(cF))
    }

    function gc(FF, cF) {
      let IF = [];
      for (let sF of cF.split(" ")) {
        let cF = [];
        for (let IF of sF.split(".")) {
          let KF = FF[IF] || iF.h[IF];
          KF ? "function" == typeof KF ? cF.length ? cF = cF.map(KF) : Ec(IF, `Modifier ${IF} used at start of tag`) : cF.length ? Ec(IF, `Tag ${IF} used as modifier`) : cF = Array.isArray(KF) ? KF : [KF] : Ec(IF, `Unknown highlighting tag ${IF}`)
        }
        for (let FF of cF) IF.push(FF)
      }
      if (!IF.length) return 0;
      let KF = cF.replace(/ /g, "_"),
        AF = KF + " " + IF.map((FF => FF.id)),
        uF = Nc[AF];
      if (uF) return uF.id;
      let bF = Nc[AF] = sF.p.define({
        id: Zc.length,
        name: KF,
        props: [(0, iF.c)({
          [KF]: IF
        })]
      });
      return Zc.push(bF), bF.id
    }
    uF.g.RTL, uF.g.LTR
  },
  56004: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => VF,
      g: () => fF
    });
    var KF = IF(55955),
      sF = IF(55946),
      AF = IF(55963);
    class uF {
      constructor(FF, cF, IF) {
        this.from = FF, this.to = cF, this.diagnostic = IF
      }
    }
    class iF {
      constructor(FF, cF, IF) {
        this.diagnostics = FF, this.panel = cF, this.selected = IF
      }
      static init(FF, cF, IF) {
        let AF = IF.facet(RF).markerFilter;
        AF && (FF = AF(FF, IF));
        let uF = FF.slice().sort(((FF, cF) => FF.from - cF.from || FF.to - cF.to)),
          oF = new sF.t,
          rF = [],
          GF = 0,
          kF = IF.doc.iter(),
          QF = 0,
          YF = IF.doc.length;
        for (let sF = 0;;) {
          let FF, cF, IF = sF == uF.length ? null : uF[sF];
          if (!IF && !rF.length) break;
          if (rF.length) FF = GF, cF = rF.reduce(((FF, cF) => Math.min(FF, cF.to)), IF && IF.from > FF ? IF.from : 1e8);
          else {
            if (FF = IF.from, FF > YF) break;
            cF = IF.to, rF.push(IF), sF++
          }
          for (; sF < uF.length;) {
            let IF = uF[sF];
            if (IF.from != FF || !(IF.to > IF.from || IF.to == FF)) {
              cF = Math.min(IF.from, cF);
              break
            }
            rF.push(IF), sF++, cF = Math.min(IF.to, cF)
          }
          cF = Math.min(cF, YF);
          let AF = !1;
          if (rF.some((IF => IF.from == FF && (IF.to == cF || cF == YF))) && (AF = FF == cF, !AF && cF - FF < 10)) {
            let IF = FF - (QF + kF.value.length);
            IF > 0 && (kF.next(IF), QF = FF);
            for (let KF = FF;;) {
              if (KF >= cF) {
                AF = !0;
                break
              }
              if (!kF.lineBreak && QF + kF.value.length > KF) break;
              KF = QF + kF.value.length, QF += kF.value.length, kF.next()
            }
          }
          let iF = TF(rF);
          if (AF) oF.add(FF, FF, KF.c.widget({
            widget: new DF(iF),
            diagnostics: rF.slice()
          }));
          else {
            let IF = rF.reduce(((FF, cF) => cF.markClass ? FF + " " + cF.markClass : FF), "");
            oF.add(FF, cF, KF.c.mark({
              class: "cm-lintRange cm-lintRange-" + iF + IF,
              diagnostics: rF.slice(),
              inclusiveEnd: rF.some((FF => FF.to > cF))
            }))
          }
          if (GF = cF, GF == YF) break;
          for (let KF = 0; KF < rF.length; KF++) rF[KF].to <= GF && rF.splice(KF--, 1)
        }
        let zF = oF.finish();
        return new iF(zF, cF, bF(zF))
      }
    }

    function bF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        KF = null;
      return FF.between(IF, 1e9, ((FF, IF, sF) => {
        let {
          spec: AF
        } = sF;
        if (!(cF && AF.diagnostics.indexOf(cF) < 0))
          if (KF) {
            if (AF.diagnostics.indexOf(KF.diagnostic) < 0) return !1;
            KF = new uF(KF.from, IF, KF.diagnostic)
          } else KF = new uF(FF, IF, cF || AF.diagnostics[0])
      })), KF
    }

    function oF(FF, cF) {
      let IF = cF.pos,
        KF = cF.end || IF,
        sF = FF.state.facet(RF).hideOn(FF, IF, KF);
      if (null != sF) return sF;
      let AF = FF.startState.doc.lineAt(cF.pos);
      return !(!FF.effects.some((FF => FF.is(GF))) && !FF.changes.touchesRange(AF.from, Math.max(AF.to, KF)))
    }

    function rF(FF, cF) {
      return FF.field(YF, !1) ? cF : cF.concat(sF.C.appendConfig.of(dF))
    }
    const GF = sF.C.define(),
      kF = sF.C.define(),
      QF = sF.C.define(),
      YF = sF.D.define({
        create: () => new iF(KF.c.none, null, null),
        update(FF, cF) {
          if (cF.docChanged && FF.diagnostics.size) {
            let IF = FF.diagnostics.map(cF.changes),
              KF = null,
              sF = FF.panel;
            if (FF.selected) {
              let sF = cF.changes.mapPos(FF.selected.from, 1);
              KF = bF(IF, FF.selected.diagnostic, sF) || bF(IF, null, sF)
            }!IF.size && sF && cF.state.facet(RF).autoPanel && (sF = null), FF = new iF(IF, sF, KF)
          }
          for (let IF of cF.effects)
            if (IF.is(GF)) {
              let KF = cF.state.facet(RF).autoPanel ? IF.value.length ? CF.open : null : FF.panel;
              FF = iF.init(IF.value, KF, cF.state)
            } else IF.is(kF) ? FF = new iF(FF.diagnostics, IF.value ? CF.open : null, FF.selected) : IF.is(QF) && (FF = new iF(FF.diagnostics, FF.panel, IF.value));
          return FF
        },
        provide: FF => [KF.cb.from(FF, (FF => FF.panel)), KF.j.dK.from(FF, (FF => FF.diagnostics))]
      });
    const zF = KF.c.mark({
      class: "cm-lintRange cm-lintRange-active"
    });

    function BF(FF, cF, IF) {
      let KF, {
          diagnostics: sF
        } = FF.state.field(YF),
        AF = -1,
        uF = -1;
      sF.between(cF - (IF < 0 ? 1 : 0), cF + (IF > 0 ? 1 : 0), ((FF, sF, iF) => {
        let {
          spec: bF
        } = iF;
        if (cF >= FF && cF <= sF && (FF == sF || (cF > FF || IF > 0) && (cF < sF || IF < 0))) return KF = bF.diagnostics, AF = FF, uF = sF, !1
      }));
      let iF = FF.state.facet(RF).tooltipFilter;
      return KF && iF && (KF = iF(KF, FF.state)), KF ? {
        pos: AF,
        end: uF,
        above: FF.state.doc.lineAt(AF).to < uF,
        create: () => ({
          dom: JF(FF, KF)
        })
      } : null
    }

    function JF(FF, cF) {
      return (0, AF.d)("ul", {
        class: "cm-tooltip-lint"
      }, cF.map((cF => eF(FF, cF, !1))))
    }
    const SF = FF => {
        let cF = FF.state.field(YF, !1);
        return !(!cF || !cF.panel) && (FF.dispatch({
          effects: kF.of(!1)
        }), !0)
      },
      VF = [{
        key: "Mod-Shift-m",
        run: FF => {
          let cF = FF.state.field(YF, !1);
          cF && cF.panel || FF.dispatch({
            effects: rF(FF.state, [kF.of(!0)])
          });
          let IF = (0, KF.A)(FF, CF.open);
          return IF && IF.dom.querySelector(".cm-panel-lint ul").focus(), !0
        },
        preventDefault: !0
      }, {
        key: "F8",
        run: FF => {
          let cF = FF.state.field(YF, !1);
          if (!cF) return !1;
          let IF = FF.state.selection.main,
            KF = bF(cF.diagnostics, null, IF.to + 1);
          return !(!KF && (KF = bF(cF.diagnostics, null, 0), !KF || KF.from == IF.from && KF.to == IF.to)) && (FF.dispatch({
            selection: {
              anchor: KF.from,
              head: KF.to
            },
            scrollIntoView: !0
          }), !0)
        }
      }],
      tF = KF.r.fromClass(class {
        constructor(FF) {
          this.view = FF, this.timeout = -1, this.set = !0;
          let {
            delay: cF
          } = FF.state.facet(RF);
          this.lintTime = Date.now() + cF, this.run = this.run.bind(this), this.timeout = setTimeout(this.run, cF)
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
              sources: cF
            } = FF.facet(RF);
            cF.length && function(FF, cF, IF) {
              let KF = [],
                sF = -1;
              for (let AF of FF) AF.then((IF => {
                KF.push(IF), clearTimeout(sF), KF.length == FF.length ? cF(KF) : sF = setTimeout((() => cF(KF)), 200)
              }), IF)
            }(cF.map((FF => Promise.resolve(FF(this.view)))), (cF => {
              this.view.state.doc == FF.doc && this.view.dispatch(function(FF, cF) {
                return {
                  effects: rF(FF, [GF.of(cF)])
                }
              }(this.view.state, cF.reduce(((FF, cF) => FF.concat(cF)))))
            }), (FF => {
              (0, KF.R)(this.view.state, FF)
            }))
          }
        }
        update(FF) {
          let cF = FF.state.facet(RF);
          (FF.docChanged || cF != FF.startState.facet(RF) || cF.needsRefresh && cF.needsRefresh(FF)) && (this.lintTime = Date.now() + cF.delay, this.set || (this.set = !0, this.timeout = setTimeout(this.run, cF.delay)))
        }
        force() {
          this.set && (this.lintTime = Date.now(), this.run())
        }
        destroy() {
          clearTimeout(this.timeout)
        }
      });
    const RF = sF.n.define({
      combine: FF => ({
        sources: FF.map((FF => FF.source)).filter((FF => null != FF)),
        ...(0, sF.S)(FF.map((FF => FF.config)), {
          delay: 750,
          markerFilter: null,
          tooltipFilter: null,
          needsRefresh: null,
          hideOn: () => null
        }, {
          delay: Math.max,
          markerFilter: pF,
          tooltipFilter: pF,
          needsRefresh: (FF, cF) => FF ? cF ? IF => FF(IF) || cF(IF) : FF : cF,
          hideOn: (FF, cF) => FF ? cF ? (IF, KF, sF) => FF(IF, KF, sF) || cF(IF, KF, sF) : FF : cF,
          autoPanel: (FF, cF) => FF || cF
        })
      })
    });

    function pF(FF, cF) {
      return FF ? cF ? (IF, KF) => cF(FF(IF, KF), KF) : FF : cF
    }

    function fF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return [RF.of({
        source: FF,
        config: cF
      }), tF, dF]
    }

    function MF(FF) {
      let cF = [];
      if (FF) FF: for (let {
          name: IF
        }
        of FF) {
        for (let FF = 0; FF < IF.length; FF++) {
          let KF = IF[FF];
          if (/[a-zA-Z]/.test(KF) && !cF.some((FF => FF.toLowerCase() == KF.toLowerCase()))) {
            cF.push(KF);
            continue FF
          }
        }
        cF.push("")
      }
      return cF
    }

    function eF(FF, cF, IF) {
      var KF;
      let sF = IF ? MF(cF.actions) : [];
      return (0, AF.d)("li", {
        class: "cm-diagnostic cm-diagnostic-" + cF.severity
      }, (0, AF.d)("span", {
        class: "cm-diagnosticText"
      }, cF.renderMessage ? cF.renderMessage(FF) : cF.message), null === (KF = cF.actions) || void 0 === KF ? void 0 : KF.map(((IF, KF) => {
        let uF = !1,
          iF = KF => {
            if (KF.preventDefault(), uF) return;
            uF = !0;
            let sF = bF(FF.state.field(YF).diagnostics, cF);
            sF && IF.apply(FF, sF.from, sF.to)
          },
          {
            name: oF
          } = IF,
          rF = sF[KF] ? oF.indexOf(sF[KF]) : -1,
          GF = rF < 0 ? oF : [oF.slice(0, rF), (0, AF.d)("u", oF.slice(rF, rF + 1)), oF.slice(rF + 1)],
          kF = IF.markClass ? " " + IF.markClass : "";
        return (0, AF.d)("button", {
          type: "button",
          class: "cm-diagnosticAction" + kF,
          onclick: iF,
          onmousedown: iF,
          "aria-label": ` Action: ${oF}${rF<0?"":` (access key "${sF[KF]})"`}.`
        }, GF)
      })), cF.source && (0, AF.d)("div", {
        class: "cm-diagnosticSource"
      }, cF.source))
    }
    class DF extends KF.t {
      constructor(FF) {
        super(), this.sev = FF
      }
      eq(FF) {
        return FF.sev == this.sev
      }
      toDOM() {
        return (0, AF.d)("span", {
          class: "cm-lintPoint cm-lintPoint-" + this.sev
        })
      }
    }
    class LF {
      constructor(FF, cF) {
        this.diagnostic = cF, this.id = "item_" + Math.floor(4294967295 * Math.random()).toString(16), this.dom = eF(FF, cF, !0), this.dom.id = this.id, this.dom.setAttribute("role", "option")
      }
    }
    class CF {
      constructor(FF) {
        this.view = FF, this.items = [];
        this.list = (0, AF.d)("ul", {
          tabIndex: 0,
          role: "listbox",
          "aria-label": this.view.state.phrase("Diagnostics"),
          onkeydown: cF => {
            if (!(cF.ctrlKey || cF.altKey || cF.metaKey)) {
              if (27 == cF.keyCode) SF(this.view), this.view.focus();
              else if (38 == cF.keyCode || 33 == cF.keyCode) this.moveSelection((this.selectedIndex - 1 + this.items.length) % this.items.length);
              else if (40 == cF.keyCode || 34 == cF.keyCode) this.moveSelection((this.selectedIndex + 1) % this.items.length);
              else if (36 == cF.keyCode) this.moveSelection(0);
              else if (35 == cF.keyCode) this.moveSelection(this.items.length - 1);
              else if (13 == cF.keyCode) this.view.focus();
              else {
                if (!(cF.keyCode >= 65 && cF.keyCode <= 90 && this.selectedIndex >= 0)) return;
                {
                  let {
                    diagnostic: IF
                  } = this.items[this.selectedIndex], KF = MF(IF.actions);
                  for (let sF = 0; sF < KF.length; sF++)
                    if (KF[sF].toUpperCase().charCodeAt(0) == cF.keyCode) {
                      let cF = bF(this.view.state.field(YF).diagnostics, IF);
                      cF && IF.actions[sF].apply(FF, cF.from, cF.to)
                    }
                }
              }
              cF.preventDefault()
            }
          },
          onclick: FF => {
            for (let cF = 0; cF < this.items.length; cF++) this.items[cF].dom.contains(FF.target) && this.moveSelection(cF)
          }
        }), this.dom = (0, AF.d)("div", {
          class: "cm-panel-lint"
        }, this.list, (0, AF.d)("button", {
          type: "button",
          name: "close",
          "aria-label": this.view.state.phrase("close"),
          onclick: () => SF(this.view)
        }, "\xd7")), this.update()
      }
      get selectedIndex() {
        let FF = this.view.state.field(YF).selected;
        if (!FF) return -1;
        for (let cF = 0; cF < this.items.length; cF++)
          if (this.items[cF].diagnostic == FF.diagnostic) return cF;
        return -1
      }
      update() {
        let {
          diagnostics: FF,
          selected: cF
        } = this.view.state.field(YF), IF = 0, KF = !1, sF = null, AF = new Set;
        for (FF.between(0, this.view.state.doc.length, ((FF, uF, iF) => {
            let {
              spec: bF
            } = iF;
            for (let oF of bF.diagnostics) {
              if (AF.has(oF)) continue;
              AF.add(oF);
              let FF, uF = -1;
              for (let cF = IF; cF < this.items.length; cF++)
                if (this.items[cF].diagnostic == oF) {
                  uF = cF;
                  break
                } uF < 0 ? (FF = new LF(this.view, oF), this.items.splice(IF, 0, FF), KF = !0) : (FF = this.items[uF], uF > IF && (this.items.splice(IF, uF - IF), KF = !0)), cF && FF.diagnostic == cF.diagnostic ? FF.dom.hasAttribute("aria-selected") || (FF.dom.setAttribute("aria-selected", "true"), sF = FF) : FF.dom.hasAttribute("aria-selected") && FF.dom.removeAttribute("aria-selected"), IF++
            }
          })); IF < this.items.length && !(1 == this.items.length && this.items[0].diagnostic.from < 0);) KF = !0, this.items.pop();
        0 == this.items.length && (this.items.push(new LF(this.view, {
          from: -1,
          to: -1,
          severity: "info",
          message: this.view.state.phrase("No diagnostics")
        })), KF = !0), sF ? (this.list.setAttribute("aria-activedescendant", sF.id), this.view.requestMeasure({
          key: this,
          read: () => ({
            sel: sF.dom.getBoundingClientRect(),
            panel: this.list.getBoundingClientRect()
          }),
          write: FF => {
            let {
              sel: cF,
              panel: IF
            } = FF, KF = IF.height / this.list.offsetHeight;
            cF.top < IF.top ? this.list.scrollTop -= (IF.top - cF.top) / KF : cF.bottom > IF.bottom && (this.list.scrollTop += (cF.bottom - IF.bottom) / KF)
          }
        })) : this.selectedIndex < 0 && this.list.removeAttribute("aria-activedescendant"), KF && this.sync()
      }
      sync() {
        let FF = this.list.firstChild;

        function cF() {
          let cF = FF;
          FF = cF.nextSibling, cF.remove()
        }
        for (let IF of this.items)
          if (IF.dom.parentNode == this.list) {
            for (; FF != IF.dom;) cF();
            FF = IF.dom.nextSibling
          } else this.list.insertBefore(IF.dom, FF);
        for (; FF;) cF()
      }
      moveSelection(FF) {
        if (this.selectedIndex < 0) return;
        let cF = bF(this.view.state.field(YF).diagnostics, this.items[FF].diagnostic);
        cF && this.view.dispatch({
          selection: {
            anchor: cF.from,
            head: cF.to
          },
          scrollIntoView: !0,
          effects: QF.of(cF)
        })
      }
      static open(FF) {
        return new CF(FF)
      }
    }

    function xF(FF) {
      return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${arguments.length>1&&void 0!==arguments[1]?arguments[1]:'viewBox="0 0 40 40"'}>${encodeURIComponent(FF)}</svg>')`
    }

    function aF(FF) {
      return xF(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${FF}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"')
    }
    const qF = KF.j.baseTheme({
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
        backgroundImage: aF("#d11")
      },
      ".cm-lintRange-warning": {
        backgroundImage: aF("orange")
      },
      ".cm-lintRange-info": {
        backgroundImage: aF("#999")
      },
      ".cm-lintRange-hint": {
        backgroundImage: aF("#66d")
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

    function PF(FF) {
      return "error" == FF ? 4 : "warning" == FF ? 3 : "info" == FF ? 2 : 1
    }

    function TF(FF) {
      let cF = "hint",
        IF = 1;
      for (let KF of FF) {
        let FF = PF(KF.severity);
        FF > IF && (IF = FF, cF = KF.severity)
      }
      return cF
    }
    KF.n;
    const dF = [YF, KF.j.dK.compute([YF], (FF => {
      let {
        selected: cF,
        panel: IF
      } = FF.field(YF);
      return cF && IF && cF.from != cF.to ? KF.c.set([zF.range(cF.from, cF.to)]) : KF.c.none
    })), (0, KF.M)(BF, {
      hideOn: oF
    }), qF]
  },
  55997: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => WF,
      f: () => JF,
      g: () => vF
    });
    var KF = IF(55955),
      sF = IF(55946),
      AF = IF(55963);
    const uF = "function" == typeof String.prototype.normalize ? FF => FF.normalize("NFKD") : FF => FF;
    class iF {
      constructor(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : FF.length,
          sF = arguments.length > 4 ? arguments[4] : void 0,
          AF = arguments.length > 5 ? arguments[5] : void 0;
        this.test = AF, this.value = {
          from: 0,
          to: 0
        }, this.done = !1, this.matches = [], this.buffer = "", this.bufferPos = 0, this.iter = FF.iterRange(IF, KF), this.bufferStart = IF, this.normalize = sF ? FF => sF(uF(FF)) : uF, this.query = this.normalize(cF)
      }
      peek() {
        if (this.bufferPos == this.buffer.length) {
          if (this.bufferStart += this.buffer.length, this.iter.next(), this.iter.done) return -1;
          this.bufferPos = 0, this.buffer = this.iter.value
        }
        return (0, sF.O)(this.buffer, this.bufferPos)
      }
      next() {
        for (; this.matches.length;) this.matches.pop();
        return this.nextOverlapping()
      }
      nextOverlapping() {
        for (;;) {
          let FF = this.peek();
          if (FF < 0) return this.done = !0, this;
          let cF = (0, sF.ab)(FF),
            IF = this.bufferStart + this.bufferPos;
          this.bufferPos += (0, sF.R)(FF);
          let KF = this.normalize(cF);
          if (KF.length)
            for (let sF = 0, AF = IF;; sF++) {
              let FF = KF.charCodeAt(sF),
                uF = this.match(FF, AF, this.bufferPos + this.bufferStart);
              if (sF == KF.length - 1) {
                if (uF) return this.value = uF, this;
                break
              }
              AF == IF && sF < cF.length && cF.charCodeAt(sF) == FF && AF++
            }
        }
      }
      match(FF, cF, IF) {
        let KF = null;
        for (let sF = 0; sF < this.matches.length; sF += 2) {
          let cF = this.matches[sF],
            AF = !1;
          this.query.charCodeAt(cF) == FF && (cF == this.query.length - 1 ? KF = {
            from: this.matches[sF + 1],
            to: IF
          } : (this.matches[sF]++, AF = !0)), AF || (this.matches.splice(sF, 2), sF -= 2)
        }
        return this.query.charCodeAt(0) == FF && (1 == this.query.length ? KF = {
          from: cF,
          to: IF
        } : this.matches.push(1, cF)), KF && this.test && !this.test(KF.from, KF.to, this.buffer, this.bufferStart) && (KF = null), KF
      }
    }
    "undefined" != typeof Symbol && (iF.prototype[Symbol.iterator] = function() {
      return this
    });
    const bF = {
        from: -1,
        to: -1,
        match: /.*/.exec("")
      },
      oF = "gm" + (null == /x/.unicode ? "" : "u");
    class rF {
      constructor(FF, cF, IF) {
        let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : FF.length;
        if (this.text = FF, this.to = sF, this.curLine = "", this.done = !1, this.value = bF, /\\[sWDnr]|\n|\r|\[\^/.test(cF)) return new QF(FF, cF, IF, KF, sF);
        this.re = new RegExp(cF, oF + ((null === IF || void 0 === IF ? void 0 : IF.ignoreCase) ? "i" : "")), this.test = null === IF || void 0 === IF ? void 0 : IF.test, this.iter = FF.iter();
        let AF = FF.lineAt(KF);
        this.curLineStart = AF.from, this.matchPos = YF(FF, KF), this.getLine(this.curLineStart)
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
          let cF = this.matchPos <= this.to && this.re.exec(this.curLine);
          if (cF) {
            let IF = this.curLineStart + cF.index,
              KF = IF + cF[0].length;
            if (this.matchPos = YF(this.text, KF + (IF == KF ? 1 : 0)), IF == this.curLineStart + this.curLine.length && this.nextLine(), (IF < KF || IF > this.value.to) && (!this.test || this.test(IF, KF, cF))) return this.value = {
              from: IF,
              to: KF,
              match: cF
            }, this;
            FF = this.matchPos - this.curLineStart
          } else {
            if (!(this.curLineStart + this.curLine.length < this.to)) return this.done = !0, this;
            this.nextLine(), FF = 0
          }
        }
      }
    }
    const GF = new WeakMap;
    class kF {
      constructor(FF, cF) {
        this.from = FF, this.text = cF
      }
      get to() {
        return this.from + this.text.length
      }
      static get(FF, cF, IF) {
        let KF = GF.get(FF);
        if (!KF || KF.from >= IF || KF.to <= cF) {
          let KF = new kF(cF, FF.sliceString(cF, IF));
          return GF.set(FF, KF), KF
        }
        if (KF.from == cF && KF.to == IF) return KF;
        let {
          text: sF,
          from: AF
        } = KF;
        return AF > cF && (sF = FF.sliceString(cF, AF) + sF, AF = cF), KF.to < IF && (sF += FF.sliceString(KF.to, IF)), GF.set(FF, new kF(AF, sF)), new kF(cF, sF.slice(cF - AF, IF - AF))
      }
    }
    class QF {
      constructor(FF, cF, IF, KF, sF) {
        this.text = FF, this.to = sF, this.done = !1, this.value = bF, this.matchPos = YF(FF, KF), this.re = new RegExp(cF, oF + ((null === IF || void 0 === IF ? void 0 : IF.ignoreCase) ? "i" : "")), this.test = null === IF || void 0 === IF ? void 0 : IF.test, this.flat = kF.get(FF, KF, this.chunkEnd(KF + 5e3))
      }
      chunkEnd(FF) {
        return FF >= this.to ? this.to : this.text.lineAt(FF).to
      }
      next() {
        for (;;) {
          let FF = this.re.lastIndex = this.matchPos - this.flat.from,
            cF = this.re.exec(this.flat.text);
          if (cF && !cF[0] && cF.index == FF && (this.re.lastIndex = FF + 1, cF = this.re.exec(this.flat.text)), cF) {
            let FF = this.flat.from + cF.index,
              IF = FF + cF[0].length;
            if ((this.flat.to >= this.to || cF.index + cF[0].length <= this.flat.text.length - 10) && (!this.test || this.test(FF, IF, cF))) return this.value = {
              from: FF,
              to: IF,
              match: cF
            }, this.matchPos = YF(this.text, IF + (FF == IF ? 1 : 0)), this
          }
          if (this.flat.to == this.to) return this.done = !0, this;
          this.flat = kF.get(this.text, this.flat.from, this.chunkEnd(this.flat.from + 2 * this.flat.text.length))
        }
      }
    }

    function YF(FF, cF) {
      if (cF >= FF.length) return cF;
      let IF, KF = FF.lineAt(cF);
      for (; cF < KF.to && (IF = KF.text.charCodeAt(cF - KF.from)) >= 56320 && IF < 57344;) cF++;
      return cF
    }
    "undefined" != typeof Symbol && (rF.prototype[Symbol.iterator] = QF.prototype[Symbol.iterator] = function() {
      return this
    });
    const zF = {
        highlightWordAroundCursor: !1,
        minSelectionLength: 1,
        maxMatches: 100,
        wholeWords: !1
      },
      BF = sF.n.define({
        combine: FF => (0, sF.S)(FF, zF, {
          highlightWordAroundCursor: (FF, cF) => FF || cF,
          minSelectionLength: Math.min,
          maxMatches: Math.min
        })
      });

    function JF(FF) {
      let cF = [pF, RF];
      return FF && cF.push(BF.of(FF)), cF
    }
    const SF = KF.c.mark({
        class: "cm-selectionMatch"
      }),
      VF = KF.c.mark({
        class: "cm-selectionMatch cm-selectionMatch-main"
      });

    function tF(FF, cF, IF, KF) {
      return (0 == IF || FF(cF.sliceDoc(IF - 1, IF)) != sF.h.Word) && (KF == cF.doc.length || FF(cF.sliceDoc(KF, KF + 1)) != sF.h.Word)
    }
    const RF = KF.r.fromClass(class {
        constructor(FF) {
          this.dK = this.getDeco(FF)
        }
        update(FF) {
          (FF.selectionSet || FF.docChanged || FF.viewportChanged) && (this.dK = this.getDeco(FF.view))
        }
        getDeco(FF) {
          let cF = FF.state.facet(BF),
            {
              state: IF
            } = FF,
            AF = IF.selection;
          if (AF.xB.length > 1) return KF.c.none;
          let uF, bF = AF.main,
            oF = null;
          if (bF.empty) {
            if (!cF.highlightWordAroundCursor) return KF.c.none;
            let FF = IF.wordAt(bF.head);
            if (!FF) return KF.c.none;
            oF = IF.charCategorizer(bF.head), uF = IF.sliceDoc(FF.from, FF.to)
          } else {
            let FF = bF.to - bF.from;
            if (FF < cF.minSelectionLength || FF > 200) return KF.c.none;
            if (cF.wholeWords) {
              if (uF = IF.sliceDoc(bF.from, bF.to), oF = IF.charCategorizer(bF.head), !tF(oF, IF, bF.from, bF.to) || ! function(FF, cF, IF, KF) {
                  return FF(cF.sliceDoc(IF, IF + 1)) == sF.h.Word && FF(cF.sliceDoc(KF - 1, KF)) == sF.h.Word
                }(oF, IF, bF.from, bF.to)) return KF.c.none
            } else if (uF = IF.sliceDoc(bF.from, bF.to), !uF) return KF.c.none
          }
          let rF = [];
          for (let sF of FF.UIF) {
            let FF = new iF(IF.doc, uF, sF.from, sF.to);
            for (; !FF.next().done;) {
              let {
                from: sF,
                to: AF
              } = FF.value;
              if ((!oF || tF(oF, IF, sF, AF)) && (bF.empty && sF <= bF.from && AF >= bF.to ? rF.push(VF.range(sF, AF)) : (sF >= bF.to || AF <= bF.from) && rF.push(SF.range(sF, AF)), rF.length > cF.maxMatches)) return KF.c.none
            }
          }
          return KF.c.set(rF)
        }
      }, {
        dK: FF => FF.dK
      }),
      pF = KF.j.baseTheme({
        ".cm-selectionMatch": {
          backgroundColor: "#99ff7780"
        },
        ".cm-searchMatch .cm-selectionMatch": {
          backgroundColor: "transparent"
        }
      });
    const fF = sF.n.define({
      combine: FF => (0, sF.S)(FF, {
        top: !1,
        caseSensitive: !1,
        literal: !1,
        regexp: !1,
        wholeWord: !1,
        createPanel: FF => new Fc(FF),
        scrollToMatch: FF => KF.j.scrollIntoView(FF)
      })
    });
    class MF {
      constructor(FF) {
        this.search = FF.search, this.caseSensitive = !!FF.caseSensitive, this.literal = !!FF.literal, this.regexp = !!FF.regexp, this.replace = FF.replace || "", this.valid = !!this.search && (!this.regexp || function(FF) {
          try {
            return new RegExp(FF, oF), !0
          } catch (cF) {
            return !1
          }
        }(this.search)), this.unquoted = this.unquote(this.search), this.wholeWord = !!FF.wholeWord, this.test = FF.test
      }
      unquote(FF) {
        return this.literal ? FF : FF.replace(/\\([nrt\\])/g, ((FF, cF) => "n" == cF ? "\n" : "r" == cF ? "\r" : "t" == cF ? "\t" : "\\"))
      }
      eq(FF) {
        return this.search == FF.search && this.replace == FF.replace && this.caseSensitive == FF.caseSensitive && this.regexp == FF.regexp && this.wholeWord == FF.wholeWord && this.test == FF.test
      }
      create() {
        return this.regexp ? new qF(this) : new LF(this)
      }
      getCursor(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          IF = arguments.length > 2 ? arguments[2] : void 0,
          KF = FF.doc ? FF : sF.m.create({
            doc: FF
          });
        return null == IF && (IF = KF.doc.length), this.regexp ? CF(this, KF, cF, IF) : DF(this, KF, cF, IF)
      }
    }
    class eF {
      constructor(FF) {
        this.spec = FF
      }
    }

    function DF(FF, cF, IF, KF) {
      let AF;
      var uF, bF;
      return FF.wholeWord && (uF = cF.doc, bF = cF.charCategorizer(cF.selection.main.head), AF = (FF, cF, IF, KF) => ((KF > FF || KF + IF.length < cF) && (KF = Math.max(0, FF - 2), IF = uF.sliceString(KF, Math.min(uF.length, cF + 2))), (bF(xF(IF, FF - KF)) != sF.h.Word || bF(aF(IF, FF - KF)) != sF.h.Word) && (bF(aF(IF, cF - KF)) != sF.h.Word || bF(xF(IF, cF - KF)) != sF.h.Word))), FF.test && (AF = function(FF, cF, IF) {
        return (KF, sF, AF, uF) => {
          if (IF && !IF(KF, sF, AF, uF)) return !1;
          let iF = KF >= uF && sF <= uF + AF.length ? AF.slice(KF - uF, sF - uF) : cF.doc.sliceString(KF, sF);
          return FF(iF, cF, KF, sF)
        }
      }(FF.test, cF, AF)), new iF(cF.doc, FF.unquoted, IF, KF, FF.caseSensitive ? void 0 : FF => FF.toLowerCase(), AF)
    }
    class LF extends eF {
      constructor(FF) {
        super(FF)
      }
      nextMatch(FF, cF, IF) {
        let KF = DF(this.spec, FF, IF, FF.doc.length).nextOverlapping();
        if (KF.done) {
          let IF = Math.min(FF.doc.length, cF + this.spec.unquoted.length);
          KF = DF(this.spec, FF, 0, IF).nextOverlapping()
        }
        return KF.done || KF.value.from == cF && KF.value.to == IF ? null : KF.value
      }
      prevMatchInRange(FF, cF, IF) {
        for (let KF = IF;;) {
          let IF = Math.max(cF, KF - 1e4 - this.spec.unquoted.length),
            sF = DF(this.spec, FF, IF, KF),
            AF = null;
          for (; !sF.nextOverlapping().done;) AF = sF.value;
          if (AF) return AF;
          if (IF == cF) return null;
          KF -= 1e4
        }
      }
      prevMatch(FF, cF, IF) {
        let KF = this.prevMatchInRange(FF, 0, cF);
        return KF || (KF = this.prevMatchInRange(FF, Math.max(0, IF - this.spec.unquoted.length), FF.doc.length)), !KF || KF.from == cF && KF.to == IF ? null : KF
      }
      getReplacement(FF) {
        return this.spec.unquote(this.spec.replace)
      }
      matchAll(FF, cF) {
        let IF = DF(this.spec, FF, 0, FF.doc.length),
          KF = [];
        for (; !IF.next().done;) {
          if (KF.length >= cF) return null;
          KF.push(IF.value)
        }
        return KF
      }
      highlight(FF, cF, IF, KF) {
        let sF = DF(this.spec, FF, Math.max(0, cF - this.spec.unquoted.length), Math.min(IF + this.spec.unquoted.length, FF.doc.length));
        for (; !sF.next().done;) KF(sF.value.from, sF.value.to)
      }
    }

    function CF(FF, cF, IF, KF) {
      let AF;
      var uF;
      return FF.wholeWord && (uF = cF.charCategorizer(cF.selection.main.head), AF = (FF, cF, IF) => !IF[0].length || (uF(xF(IF.input, IF.index)) != sF.h.Word || uF(aF(IF.input, IF.index)) != sF.h.Word) && (uF(aF(IF.input, IF.index + IF[0].length)) != sF.h.Word || uF(xF(IF.input, IF.index + IF[0].length)) != sF.h.Word)), FF.test && (AF = function(FF, cF, IF) {
        return (KF, sF, AF) => (!IF || IF(KF, sF, AF)) && FF(AF[0], cF, KF, sF)
      }(FF.test, cF, AF)), new rF(cF.doc, FF.search, {
        ignoreCase: !FF.caseSensitive,
        test: AF
      }, IF, KF)
    }

    function xF(FF, cF) {
      return FF.slice((0, sF.Y)(FF, cF, !1), cF)
    }

    function aF(FF, cF) {
      return FF.slice(cF, (0, sF.Y)(FF, cF))
    }
    class qF extends eF {
      nextMatch(FF, cF, IF) {
        let KF = CF(this.spec, FF, IF, FF.doc.length).next();
        return KF.done && (KF = CF(this.spec, FF, 0, cF).next()), KF.done ? null : KF.value
      }
      prevMatchInRange(FF, cF, IF) {
        for (let KF = 1;; KF++) {
          let sF = Math.max(cF, IF - 1e4 * KF),
            AF = CF(this.spec, FF, sF, IF),
            uF = null;
          for (; !AF.next().done;) uF = AF.value;
          if (uF && (sF == cF || uF.from > sF + 10)) return uF;
          if (sF == cF) return null
        }
      }
      prevMatch(FF, cF, IF) {
        return this.prevMatchInRange(FF, 0, cF) || this.prevMatchInRange(FF, IF, FF.doc.length)
      }
      getReplacement(FF) {
        return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g, ((cF, IF) => {
          if ("&" == IF) return FF.match[0];
          if ("$" == IF) return "$";
          for (let KF = IF.length; KF > 0; KF--) {
            let cF = +IF.slice(0, KF);
            if (cF > 0 && cF < FF.match.length) return FF.match[cF] + IF.slice(KF)
          }
          return cF
        }))
      }
      matchAll(FF, cF) {
        let IF = CF(this.spec, FF, 0, FF.doc.length),
          KF = [];
        for (; !IF.next().done;) {
          if (KF.length >= cF) return null;
          KF.push(IF.value)
        }
        return KF
      }
      highlight(FF, cF, IF, KF) {
        let sF = CF(this.spec, FF, Math.max(0, cF - 250), Math.min(IF + 250, FF.doc.length));
        for (; !sF.next().done;) KF(sF.value.from, sF.value.to)
      }
    }
    const PF = sF.C.define(),
      TF = sF.C.define(),
      dF = sF.D.define({
        create: FF => new XF(NF(FF).create(), null),
        update(FF, cF) {
          for (let IF of cF.effects) IF.is(PF) ? FF = new XF(IF.value.create(), FF.panel) : IF.is(TF) && (FF = new XF(FF.query, IF.value ? jF : null));
          return FF
        },
        provide: FF => KF.cb.from(FF, (FF => FF.panel))
      });
    class XF {
      constructor(FF, cF) {
        this.query = FF, this.panel = cF
      }
    }
    const yF = KF.c.mark({
        class: "cm-searchMatch"
      }),
      lF = KF.c.mark({
        class: "cm-searchMatch cm-searchMatch-selected"
      }),
      HF = KF.r.fromClass(class {
        constructor(FF) {
          this.view = FF, this.dK = this.highlight(FF.state.field(dF))
        }
        update(FF) {
          let cF = FF.state.field(dF);
          (cF != FF.startState.field(dF) || FF.docChanged || FF.selectionSet || FF.viewportChanged) && (this.dK = this.highlight(cF))
        }
        highlight(FF) {
          let {
            query: cF,
            panel: IF
          } = FF;
          if (!IF || !cF.spec.valid) return KF.c.none;
          let {
            view: AF
          } = this, uF = new sF.t;
          for (let KF = 0, sF = AF.UIF, iF = sF.length; KF < iF; KF++) {
            let {
              from: FF,
              to: IF
            } = sF[KF];
            for (; KF < iF - 1 && IF > sF[KF + 1].from - 500;) IF = sF[++KF].to;
            cF.highlight(AF.state, FF, IF, ((FF, cF) => {
              let IF = AF.state.selection.xB.some((IF => IF.from == FF && IF.to == cF));
              uF.add(FF, cF, IF ? lF : yF)
            }))
          }
          return uF.finish()
        }
      }, {
        dK: FF => FF.dK
      });

    function OF(FF) {
      return cF => {
        let IF = cF.state.field(dF, !1);
        return IF && IF.query.spec.valid ? FF(cF, IF) : gF(cF)
      }
    }
    const UF = OF(((FF, cF) => {
        let {
          query: IF
        } = cF, {
          to: KF
        } = FF.state.selection.main, AF = IF.nextMatch(FF.state, KF, KF);
        if (!AF) return !1;
        let uF = sF.j.single(AF.from, AF.to),
          iF = FF.state.facet(fF);
        return FF.dispatch({
          selection: uF,
          effects: [sc(FF, AF), iF.scrollToMatch(uF.main, FF)],
          userEvent: "select.search"
        }), EF(FF), !0
      })),
      hF = OF(((FF, cF) => {
        let {
          query: IF
        } = cF, {
          state: KF
        } = FF, {
          from: AF
        } = KF.selection.main, uF = IF.prevMatch(KF, AF, AF);
        if (!uF) return !1;
        let iF = sF.j.single(uF.from, uF.to),
          bF = FF.state.facet(fF);
        return FF.dispatch({
          selection: iF,
          effects: [sc(FF, uF), bF.scrollToMatch(iF.main, FF)],
          userEvent: "select.search"
        }), EF(FF), !0
      })),
      mF = OF(((FF, cF) => {
        let {
          query: IF
        } = cF, KF = IF.matchAll(FF.state, 1e3);
        return !(!KF || !KF.length) && (FF.dispatch({
          selection: sF.j.create(KF.map((FF => sF.j.range(FF.from, FF.to)))),
          userEvent: "select.search.matches"
        }), !0)
      })),
      nF = OF(((FF, cF) => {
        let {
          query: IF
        } = cF, {
          state: AF
        } = FF, {
          from: uF,
          to: iF
        } = AF.selection.main;
        if (AF.readOnly) return !1;
        let bF = IF.nextMatch(AF, uF, uF);
        if (!bF) return !1;
        let oF, rF, GF = bF,
          kF = [],
          QF = [];
        GF.from == uF && GF.to == iF && (rF = AF.toText(IF.getReplacement(GF)), kF.push({
          from: GF.from,
          to: GF.to,
          insert: rF
        }), GF = IF.nextMatch(AF, GF.from, GF.to), QF.push(KF.j.announce.of(AF.phrase("replaced match on line $", AF.doc.lineAt(uF).number) + ".")));
        let YF = FF.state.changes(kF);
        return GF && (oF = sF.j.single(GF.from, GF.to).map(YF), QF.push(sc(FF, GF)), QF.push(AF.facet(fF).scrollToMatch(oF.main, FF))), FF.dispatch({
          changes: YF,
          selection: oF,
          effects: QF,
          userEvent: "input.replace"
        }), !0
      })),
      ZF = OF(((FF, cF) => {
        let {
          query: IF
        } = cF;
        if (FF.state.readOnly) return !1;
        let sF = IF.matchAll(FF.state, 1e9).map((FF => {
          let {
            from: cF,
            to: KF
          } = FF;
          return {
            from: cF,
            to: KF,
            insert: IF.getReplacement(FF)
          }
        }));
        if (!sF.length) return !1;
        let AF = FF.state.phrase("replaced $ matches", sF.length) + ".";
        return FF.dispatch({
          changes: sF,
          effects: KF.j.announce.of(AF),
          userEvent: "input.replace.all"
        }), !0
      }));

    function jF(FF) {
      return FF.state.facet(fF).createPanel(FF)
    }

    function NF(FF, cF) {
      var IF, KF, sF, AF, uF;
      let iF = FF.selection.main,
        bF = iF.empty || iF.to > iF.from + 100 ? "" : FF.sliceDoc(iF.from, iF.to);
      if (cF && !bF) return cF;
      let oF = FF.facet(fF);
      return new MF({
        search: (null !== (IF = null === cF || void 0 === cF ? void 0 : cF.literal) && void 0 !== IF ? IF : oF.literal) ? bF : bF.replace(/\n/g, "\\n"),
        caseSensitive: null !== (KF = null === cF || void 0 === cF ? void 0 : cF.caseSensitive) && void 0 !== KF ? KF : oF.caseSensitive,
        literal: null !== (sF = null === cF || void 0 === cF ? void 0 : cF.literal) && void 0 !== sF ? sF : oF.literal,
        regexp: null !== (AF = null === cF || void 0 === cF ? void 0 : cF.regexp) && void 0 !== AF ? AF : oF.regexp,
        wholeWord: null !== (uF = null === cF || void 0 === cF ? void 0 : cF.wholeWord) && void 0 !== uF ? uF : oF.wholeWord
      })
    }

    function wF(FF) {
      let cF = (0, KF.A)(FF, jF);
      return cF && cF.dom.querySelector("[main-field]")
    }

    function EF(FF) {
      let cF = wF(FF);
      cF && cF == FF.root.activeElement && cF.select()
    }
    const gF = FF => {
        let cF = FF.state.field(dF, !1);
        if (cF && cF.panel) {
          let IF = wF(FF);
          if (IF && IF != FF.root.activeElement) {
            let KF = NF(FF.state, cF.query.spec);
            KF.valid && FF.dispatch({
              effects: PF.of(KF)
            }), IF.focus(), IF.select()
          }
        } else FF.dispatch({
          effects: [TF.of(!0), cF ? PF.of(NF(FF.state, cF.query.spec)) : sF.C.appendConfig.of(uc)]
        });
        return !0
      },
      WF = FF => {
        let cF = FF.state.field(dF, !1);
        if (!cF || !cF.panel) return !1;
        let IF = (0, KF.A)(FF, jF);
        return IF && IF.dom.contains(FF.root.activeElement) && FF.focus(), FF.dispatch({
          effects: TF.of(!1)
        }), !0
      },
      vF = [{
        key: "Mod-f",
        run: gF,
        scope: "editor search-panel"
      }, {
        key: "F3",
        run: UF,
        shift: hF,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Mod-g",
        run: UF,
        shift: hF,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Escape",
        run: WF,
        scope: "editor search-panel"
      }, {
        key: "Mod-Shift-l",
        run: FF => {
          let {
            state: cF,
            dispatch: IF
          } = FF, KF = cF.selection;
          if (KF.xB.length > 1 || KF.main.empty) return !1;
          let {
            from: AF,
            to: uF
          } = KF.main, bF = [], oF = 0;
          for (let rF = new iF(cF.doc, cF.sliceDoc(AF, uF)); !rF.next().done;) {
            if (bF.length > 1e3) return !1;
            rF.value.from == AF && (oF = bF.length), bF.push(sF.j.range(rF.value.from, rF.value.to))
          }
          return IF(cF.update({
            selection: sF.j.create(bF, oF),
            userEvent: "select.search.matches"
          })), !0
        }
      }, {
        key: "Mod-Alt-g",
        run: FF => {
          let {
            state: cF
          } = FF, IF = String(cF.doc.lineAt(FF.state.selection.main.head).number), {
            close: AF,
            result: uF
          } = (0, KF._)(FF, {
            label: cF.phrase("Go to line"),
            input: {
              type: "text",
              name: "line",
              value: IF
            },
            focus: !0,
            submitLabel: cF.phrase("go")
          });
          return uF.then((IF => {
            let uF = IF && /^([+-])?(\d+)?(:\d+)?(%)?$/.exec(IF.elements.line.value);
            if (!uF) return void FF.dispatch({
              effects: AF
            });
            let iF = cF.doc.lineAt(cF.selection.main.head),
              [, bF, oF, rF, GF] = uF,
              kF = rF ? +rF.slice(1) : 0,
              QF = oF ? +oF : iF.number;
            if (oF && GF) {
              let FF = QF / 100;
              bF && (FF = FF * ("-" == bF ? -1 : 1) + iF.number / cF.doc.lines), QF = Math.round(cF.doc.lines * FF)
            } else oF && bF && (QF = QF * ("-" == bF ? -1 : 1) + iF.number);
            let YF = cF.doc.line(Math.max(1, Math.min(cF.doc.lines, QF))),
              zF = sF.j.cursor(YF.from + Math.max(0, Math.min(kF, YF.length)));
            FF.dispatch({
              effects: [AF, KF.j.scrollIntoView(zF.from, {
                y: "center"
              })],
              selection: zF
            })
          })), !0
        }
      }, {
        key: "Mod-d",
        run: FF => {
          let {
            state: cF,
            dispatch: IF
          } = FF, {
            xB: AF
          } = cF.selection;
          if (AF.some((FF => FF.from === FF.to))) return (FF => {
            let {
              state: cF,
              dispatch: IF
            } = FF, {
              selection: KF
            } = cF, AF = sF.j.create(KF.xB.map((FF => cF.wordAt(FF.head) || sF.j.cursor(FF.head))), KF.mainIndex);
            return !AF.eq(KF) && (IF(cF.update({
              selection: AF
            })), !0)
          })({
            state: cF,
            dispatch: IF
          });
          let uF = cF.sliceDoc(AF[0].from, AF[0].to);
          if (cF.selection.xB.some((FF => cF.sliceDoc(FF.from, FF.to) != uF))) return !1;
          let bF = function(FF, cF) {
            let {
              main: IF,
              xB: KF
            } = FF.selection, sF = FF.wordAt(IF.head), AF = sF && sF.from == IF.from && sF.to == IF.to;
            for (let uF = !1, bF = new iF(FF.doc, cF, KF[KF.length - 1].to);;) {
              if (bF.next(), !bF.done) {
                if (uF && KF.some((FF => FF.from == bF.value.from))) continue;
                if (AF) {
                  let cF = FF.wordAt(bF.value.from);
                  if (!cF || cF.from != bF.value.from || cF.to != bF.value.to) continue
                }
                return bF.value
              }
              if (uF) return null;
              bF = new iF(FF.doc, cF, 0, Math.max(0, KF[KF.length - 1].from - 1)), uF = !0
            }
          }(cF, uF);
          return !!bF && (IF(cF.update({
            selection: cF.selection.addRange(sF.j.range(bF.from, bF.to), !1),
            effects: KF.j.scrollIntoView(bF.to)
          })), !0)
        },
        preventDefault: !0
      }];
    class Fc {
      constructor(FF) {
        this.view = FF;
        let cF = this.query = FF.state.field(dF).query.spec;

        function IF(FF, cF, IF) {
          return (0, AF.d)("button", {
            class: "cm-button",
            name: FF,
            onclick: cF,
            type: "button"
          }, IF)
        }
        this.commit = this.commit.bind(this), this.searchField = (0, AF.d)("input", {
          value: cF.search,
          placeholder: cc(FF, "Find"),
          "aria-label": cc(FF, "Find"),
          class: "cm-textfield",
          name: "search",
          form: "",
          "main-field": "true",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.replaceField = (0, AF.d)("input", {
          value: cF.replace,
          placeholder: cc(FF, "Replace"),
          "aria-label": cc(FF, "Replace"),
          class: "cm-textfield",
          name: "replace",
          form: "",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.caseField = (0, AF.d)("input", {
          type: "checkbox",
          name: "case",
          form: "",
          checked: cF.caseSensitive,
          onchange: this.commit
        }), this.reField = (0, AF.d)("input", {
          type: "checkbox",
          name: "re",
          form: "",
          checked: cF.regexp,
          onchange: this.commit
        }), this.wordField = (0, AF.d)("input", {
          type: "checkbox",
          name: "word",
          form: "",
          checked: cF.wholeWord,
          onchange: this.commit
        }), this.dom = (0, AF.d)("div", {
          onkeydown: FF => this.keydown(FF),
          class: "cm-search"
        }, [this.searchField, IF("next", (() => UF(FF)), [cc(FF, "next")]), IF("prev", (() => hF(FF)), [cc(FF, "previous")]), IF("select", (() => mF(FF)), [cc(FF, "all")]), (0, AF.d)("label", null, [this.caseField, cc(FF, "match case")]), (0, AF.d)("label", null, [this.reField, cc(FF, "regexp")]), (0, AF.d)("label", null, [this.wordField, cc(FF, "by word")]), ...FF.state.readOnly ? [] : [(0, AF.d)("br"), this.replaceField, IF("replace", (() => nF(FF)), [cc(FF, "replace")]), IF("replaceAll", (() => ZF(FF)), [cc(FF, "replace all")])], (0, AF.d)("button", {
          name: "close",
          onclick: () => WF(FF),
          "aria-label": cc(FF, "close"),
          type: "button"
        }, ["\xd7"])])
      }
      commit() {
        let FF = new MF({
          search: this.searchField.value,
          caseSensitive: this.caseField.checked,
          regexp: this.reField.checked,
          wholeWord: this.wordField.checked,
          replace: this.replaceField.value
        });
        FF.eq(this.query) || (this.query = FF, this.view.dispatch({
          effects: PF.of(FF)
        }))
      }
      keydown(FF) {
        (0, KF.Y)(this.view, FF, "search-panel") ? FF.preventDefault(): 13 == FF.keyCode && FF.target == this.searchField ? (FF.preventDefault(), (FF.shiftKey ? hF : UF)(this.view)) : 13 == FF.keyCode && FF.target == this.replaceField && (FF.preventDefault(), nF(this.view))
      }
      update(FF) {
        for (let cF of FF.transactions)
          for (let FF of cF.effects) FF.is(PF) && !FF.value.eq(this.query) && this.setQuery(FF.value)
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
        return this.view.state.facet(fF).top
      }
    }

    function cc(FF, cF) {
      return FF.state.phrase(cF)
    }
    const Ic = 30,
      Kc = /[\s\.,:;?!]/;

    function sc(FF, cF) {
      let {
        from: IF,
        to: sF
      } = cF, AF = FF.state.doc.lineAt(IF), uF = FF.state.doc.lineAt(sF).to, iF = Math.max(AF.from, IF - Ic), bF = Math.min(uF, sF + Ic), oF = FF.state.sliceDoc(iF, bF);
      if (iF != AF.from)
        for (let KF = 0; KF < Ic; KF++)
          if (!Kc.test(oF[KF + 1]) && Kc.test(oF[KF])) {
            oF = oF.slice(KF);
            break
          } if (bF != uF)
        for (let KF = oF.length - 1; KF > oF.length - Ic; KF--)
          if (!Kc.test(oF[KF - 1]) && Kc.test(oF[KF])) {
            oF = oF.slice(0, KF);
            break
          } return KF.j.announce.of(`${FF.state.phrase("current match")}. ${oF} ${FF.state.phrase("on line")} ${AF.number}.`)
    }
    const Ac = KF.j.baseTheme({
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
      uc = [dF, sF.q.low(HF), Ac]
  },
  55955: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => qF,
      g: () => oc,
      j: () => Ds,
      n: () => iu,
      r: () => Ec,
      t: () => xF,
      w: () => aA,
      x: () => Ws,
      y: () => iA,
      A: () => WA,
      B: () => wA,
      F: () => ku,
      I: () => VA,
      G: () => qu,
      J: () => zA,
      M: () => NA,
      P: () => ds,
      Q: () => Lu,
      R: () => Zc,
      T: () => fA,
      V: () => LA,
      Y: () => ls,
      _: () => Ku,
      cb: () => Iu,
      gb: () => UA
    });
    for (var KF = IF(55946), sF = IF(55958), AF = {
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
      }, uF = {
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
      }, iF = "undefined" != typeof navigator && /Mac/.test(navigator.platform), bF = "undefined" != typeof navigator && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent), oF = 0; oF < 10; oF++) AF[48 + oF] = AF[96 + oF] = String(oF);
    for (oF = 1; oF <= 24; oF++) AF[oF + 111] = "F" + oF;
    for (oF = 65; oF <= 90; oF++) AF[oF] = String.fromCharCode(oF + 32), uF[oF] = String.fromCharCode(oF);
    for (var rF in AF) uF.hasOwnProperty(rF) || (uF[rF] = AF[rF]);
    var GF = IF(55963);
    let kF = "undefined" != typeof navigator ? navigator : {
        userAgent: "",
        vendor: "",
        platform: ""
      },
      QF = "undefined" != typeof document ? document : {
        documentElement: {
          style: {}
        }
      };
    const YF = /Edge\/(\d+)/.exec(kF.userAgent),
      zF = /MSIE \d/.test(kF.userAgent),
      BF = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(kF.userAgent),
      JF = !!(zF || BF || YF),
      SF = !JF && /gecko\/(\d+)/i.test(kF.userAgent),
      VF = !JF && /Chrome\/(\d+)/.exec(kF.userAgent),
      tF = "webkitFontSmoothing" in QF.documentElement.style,
      RF = !JF && /Apple Computer/.test(kF.vendor),
      pF = RF && (/Mobile\/\w+/.test(kF.userAgent) || kF.maxTouchPoints > 2);
    var fF = {
      mac: pF || /Mac/.test(kF.platform),
      windows: /Win/.test(kF.platform),
      linux: /Linux|X11/.test(kF.platform),
      ie: JF,
      ie_version: zF ? QF.documentMode || 6 : BF ? +BF[1] : YF ? +YF[1] : 0,
      gecko: SF,
      gecko_version: SF ? +(/Firefox\/(\d+)/.exec(kF.userAgent) || [0, 0])[1] : 0,
      chrome: !!VF,
      chrome_version: VF ? +VF[1] : 0,
      ios: pF,
      android: /Android\b/.test(kF.userAgent),
      webkit: tF,
      webkit_version: tF ? +(/\bAppleWebKit\/(\d+)/.exec(kF.userAgent) || [0, 0])[1] : 0,
      safari: RF,
      safari_version: RF ? +(/\bVersion\/(\d+(\.\d+)?)/.exec(kF.userAgent) || [0, 0])[1] : 0,
      tabSize: null != QF.documentElement.style.tabSize ? "tab-size" : "-moz-tab-size"
    };

    function MF(FF, cF) {
      for (let IF in FF) "class" == IF && cF.class ? cF.class += " " + FF.class : "style" == IF && cF.style ? cF.style += ";" + FF.style : cF[IF] = FF[IF];
      return cF
    }
    const eF = Object.create(null);

    function DF(FF, cF, IF) {
      if (FF == cF) return !0;
      FF || (FF = eF), cF || (cF = eF);
      let KF = Object.keys(FF),
        sF = Object.keys(cF);
      if (KF.length - (IF && KF.indexOf(IF) > -1 ? 1 : 0) != sF.length - (IF && sF.indexOf(IF) > -1 ? 1 : 0)) return !1;
      for (let AF of KF)
        if (AF != IF && (-1 == sF.indexOf(AF) || FF[AF] !== cF[AF])) return !1;
      return !0
    }

    function LF(FF, cF, IF) {
      let KF = !1;
      if (cF)
        for (let sF in cF) IF && sF in IF || (KF = !0, "style" == sF ? FF.style.cssText = "" : FF.removeAttribute(sF));
      if (IF)
        for (let sF in IF) cF && cF[sF] == IF[sF] || (KF = !0, "style" == sF ? FF.style.cssText = IF[sF] : FF.setAttribute(sF, IF[sF]));
      return KF
    }

    function CF(FF) {
      let cF = Object.create(null);
      for (let IF = 0; IF < FF.attributes.length; IF++) {
        let KF = FF.attributes[IF];
        cF[KF.name] = KF.value
      }
      return cF
    }
    class xF {
      eq(FF) {
        return !1
      }
      updateDOM(FF, cF, IF) {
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
      coordsAt(FF, cF, IF) {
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
    var aF = function(FF) {
      return FF[FF.Text = 0] = "Text", FF[FF.WidgetBefore = 1] = "WidgetBefore", FF[FF.WidgetAfter = 2] = "WidgetAfter", FF[FF.WidgetRange = 3] = "WidgetRange", FF
    }(aF || (aF = {}));
    class qF extends KF.y {
      constructor(FF, cF, IF, KF) {
        super(), this.startSide = FF, this.endSide = cF, this.widget = IF, this.spec = KF
      }
      get heightRelevant() {
        return !1
      }
      static mark(FF) {
        return new PF(FF)
      }
      static widget(FF) {
        let cF = Math.max(-1e4, Math.min(1e4, FF.side || 0)),
          IF = !!FF.block;
        return cF += IF && !FF.inlineOrder ? cF > 0 ? 3e8 : -4e8 : cF > 0 ? 1e8 : -1e8, new dF(FF, cF, cF, IF, FF.widget || null, !1)
      }
      static replace(FF) {
        let cF, IF, KF = !!FF.block;
        if (FF.isBlockGap) cF = -5e8, IF = 4e8;
        else {
          let {
            start: sF,
            end: AF
          } = XF(FF, KF);
          cF = (sF ? KF ? -3e8 : -1 : 5e8) - 1, IF = 1 + (AF ? KF ? 2e8 : 1 : -6e8)
        }
        return new dF(FF, cF, IF, KF, FF.widget || null, !0)
      }
      static line(FF) {
        return new TF(FF)
      }
      static set(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return KF.w.of(FF, cF)
      }
      hasHeight() {
        return !!this.widget && this.widget.estimatedHeight > -1
      }
    }
    qF.none = KF.w.empty;
    class PF extends qF {
      constructor(FF) {
        let {
          start: cF,
          end: IF
        } = XF(FF);
        super(cF ? -1 : 5e8, IF ? 1 : -6e8, null, FF), this.tagName = FF.tagName || "span", this.attrs = FF.class && FF.attributes ? MF(FF.attributes, {
          class: FF.class
        }) : FF.class ? {
          class: FF.class
        } : FF.attributes || eF
      }
      eq(FF) {
        return this == FF || FF instanceof PF && this.tagName == FF.tagName && DF(this.attrs, FF.attrs)
      }
      range(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF;
        if (FF >= cF) throw new RangeError("Mark decorations may not be empty");
        return super.range(FF, cF)
      }
    }
    PF.prototype.point = !1;
    class TF extends qF {
      constructor(FF) {
        super(-2e8, -2e8, null, FF)
      }
      eq(FF) {
        return FF instanceof TF && this.spec.class == FF.spec.class && DF(this.spec.attributes, FF.spec.attributes)
      }
      range(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF;
        if (cF != FF) throw new RangeError("Line decoration ranges must be zero-length");
        return super.range(FF, cF)
      }
    }
    TF.prototype.mapMode = KF.p.TrackBefore, TF.prototype.point = !0;
    class dF extends qF {
      constructor(FF, cF, IF, sF, AF, uF) {
        super(cF, IF, AF, FF), this.block = sF, this.isReplace = uF, this.mapMode = sF ? cF <= 0 ? KF.p.TrackBefore : KF.p.TrackAfter : KF.p.TrackDel
      }
      get type() {
        return this.startSide != this.endSide ? aF.WidgetRange : this.startSide <= 0 ? aF.WidgetBefore : aF.WidgetAfter
      }
      get heightRelevant() {
        return this.block || !!this.widget && (this.widget.estimatedHeight >= 5 || this.widget.lineBreaks > 0)
      }
      eq(FF) {
        return FF instanceof dF && (cF = this.widget, IF = FF.widget, cF == IF || !!(cF && IF && cF.compare(IF))) && this.block == FF.block && this.startSide == FF.startSide && this.endSide == FF.endSide;
        var cF, IF
      }
      range(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF;
        if (this.isReplace && (FF > cF || FF == cF && this.startSide > 0 && this.endSide <= 0)) throw new RangeError("Invalid range for replacement decoration");
        if (!this.isReplace && cF != FF) throw new RangeError("Widget decorations can only have zero-length ranges");
        return super.range(FF, cF)
      }
    }

    function XF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        {
          inclusiveStart: IF,
          inclusiveEnd: KF
        } = FF;
      return null == IF && (IF = FF.inclusive), null == KF && (KF = FF.inclusive), {
        start: null !== IF && void 0 !== IF ? IF : cF,
        end: null !== KF && void 0 !== KF ? KF : cF
      }
    }

    function yF(FF, cF, IF) {
      let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        sF = IF.length - 1;
      sF >= 0 && IF[sF] + KF >= FF ? IF[sF] = Math.max(IF[sF], cF) : IF.push(FF, cF)
    }
    dF.prototype.point = !0;
    class lF extends KF.y {
      constructor(FF, cF) {
        super(), this.tagName = FF, this.attributes = cF
      }
      eq(FF) {
        return FF == this || FF instanceof lF && this.tagName == FF.tagName && DF(this.attributes, FF.attributes)
      }
      static create(FF) {
        return new lF(FF.tagName, FF.attributes || eF)
      }
      static set(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return KF.w.of(FF, cF)
      }
    }

    function HF(FF) {
      let cF;
      return cF = 11 == FF.nodeType ? FF.getSelection ? FF : FF.ownerDocument : FF, cF.getSelection()
    }

    function OF(FF, cF) {
      return !!cF && (FF == cF || FF.contains(1 != cF.nodeType ? cF.parentNode : cF))
    }

    function UF(FF, cF) {
      if (!cF.anchorNode) return !1;
      try {
        return OF(FF, cF.anchorNode)
      } catch (IF) {
        return !1
      }
    }

    function hF(FF) {
      return 3 == FF.nodeType ? Kc(FF, 0, FF.nodeValue.length).getClientRects() : 1 == FF.nodeType ? FF.getClientRects() : []
    }

    function mF(FF, cF, IF, KF) {
      return !!IF && (jF(FF, cF, IF, KF, -1) || jF(FF, cF, IF, KF, 1))
    }

    function nF(FF) {
      for (var cF = 0;; cF++)
        if (!(FF = FF.previousSibling)) return cF
    }

    function ZF(FF) {
      return 1 == FF.nodeType && /^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(FF.nodeName)
    }

    function jF(FF, cF, IF, KF, sF) {
      for (;;) {
        if (FF == IF && cF == KF) return !0;
        if (cF == (sF < 0 ? 0 : NF(FF))) {
          if ("DIV" == FF.nodeName) return !1;
          let IF = FF.parentNode;
          if (!IF || 1 != IF.nodeType) return !1;
          cF = nF(FF) + (sF < 0 ? 0 : 1), FF = IF
        } else {
          if (1 != FF.nodeType) return !1;
          if (1 == (FF = FF.childNodes[cF + (sF < 0 ? -1 : 0)]).nodeType && "false" == FF.contentEditable) return !1;
          cF = sF < 0 ? NF(FF) : 0
        }
      }
    }

    function NF(FF) {
      return 3 == FF.nodeType ? FF.nodeValue.length : FF.childNodes.length
    }

    function wF(FF, cF) {
      let IF = cF ? FF.left : FF.right;
      return {
        left: IF,
        right: IF,
        top: FF.top,
        bottom: FF.bottom
      }
    }

    function EF(FF) {
      let cF = FF.visualViewport;
      return cF ? {
        left: 0,
        right: cF.width,
        top: 0,
        bottom: cF.height
      } : {
        left: 0,
        right: FF.innerWidth,
        top: 0,
        bottom: FF.innerHeight
      }
    }

    function gF(FF, cF) {
      let IF = cF.width / FF.offsetWidth,
        KF = cF.height / FF.offsetHeight;
      return (IF > .995 && IF < 1.005 || !isFinite(IF) || Math.abs(cF.width - FF.offsetWidth) < 1) && (IF = 1), (KF > .995 && KF < 1.005 || !isFinite(KF) || Math.abs(cF.height - FF.offsetHeight) < 1) && (KF = 1), {
        scaleX: IF,
        scaleY: KF
      }
    }

    function WF(FF) {
      let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
        IF = FF.ownerDocument,
        KF = null,
        sF = null;
      for (let AF = FF.parentNode; AF && (AF != IF.body && (cF && !KF || !sF));)
        if (1 == AF.nodeType) !sF && AF.scrollHeight > AF.clientHeight && (sF = AF), cF && !KF && AF.scrollWidth > AF.clientWidth && (KF = AF), AF = AF.assignedSlot || AF.parentNode;
        else {
          if (11 != AF.nodeType) break;
          AF = AF.host
        } return {
        x: KF,
        y: sF
      }
    }
    lF.prototype.startSide = lF.prototype.endSide = -1;
    class vF {
      constructor() {
        this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0
      }
      eq(FF) {
        return this.anchorNode == FF.anchorNode && this.anchorOffset == FF.anchorOffset && this.focusNode == FF.focusNode && this.focusOffset == FF.focusOffset
      }
      setRange(FF) {
        let {
          anchorNode: cF,
          focusNode: IF
        } = FF;
        this.set(cF, Math.min(FF.anchorOffset, cF ? NF(cF) : 0), IF, Math.min(FF.focusOffset, IF ? NF(IF) : 0))
      }
      set(FF, cF, IF, KF) {
        this.anchorNode = FF, this.anchorOffset = cF, this.focusNode = IF, this.focusOffset = KF
      }
    }
    let Fc, cc = null;

    function Ic(FF) {
      if (FF.setActive) return FF.setActive();
      if (cc) return FF.focus(cc);
      let cF = [];
      for (let IF = FF; IF && (cF.push(IF, IF.scrollTop, IF.scrollLeft), IF != IF.ownerDocument); IF = IF.parentNode);
      if (FF.focus(null == cc ? {
          get preventScroll() {
            return cc = {
              preventScroll: !0
            }, !0
          }
        } : void 0), !cc) {
        cc = !1;
        for (let FF = 0; FF < cF.length;) {
          let IF = cF[FF++],
            KF = cF[FF++],
            sF = cF[FF++];
          IF.scrollTop != KF && (IF.scrollTop = KF), IF.scrollLeft != sF && (IF.scrollLeft = sF)
        }
      }
    }

    function Kc(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cF,
        KF = Fc || (Fc = document.createRange());
      return KF.setEnd(FF, IF), KF.setStart(FF, cF), KF
    }

    function sc(FF, cF, IF, KF) {
      let sF = {
        key: cF,
        code: cF,
        keyCode: IF,
        which: IF,
        cancelable: !0
      };
      KF && ({
        altKey: sF.altKey,
        ctrlKey: sF.ctrlKey,
        shiftKey: sF.shiftKey,
        metaKey: sF.metaKey
      } = KF);
      let AF = new KeyboardEvent("keydown", sF);
      AF.synthetic = !0, FF.dispatchEvent(AF);
      let uF = new KeyboardEvent("keyup", sF);
      return uF.synthetic = !0, FF.dispatchEvent(uF), AF.defaultPrevented || uF.defaultPrevented
    }

    function Ac(FF) {
      return FF instanceof Window ? FF.pageYOffset > Math.max(0, FF.document.documentElement.scrollHeight - FF.innerHeight - 4) : FF.scrollTop > Math.max(1, FF.scrollHeight - FF.clientHeight - 4)
    }

    function uc(FF, cF) {
      for (let IF = FF, KF = cF;;) {
        if (3 == IF.nodeType && KF > 0) return {
          node: IF,
          offset: KF
        };
        if (1 == IF.nodeType && KF > 0) {
          if ("false" == IF.contentEditable) return null;
          IF = IF.childNodes[KF - 1], KF = NF(IF)
        } else {
          if (!IF.parentNode || ZF(IF)) return null;
          KF = nF(IF), IF = IF.parentNode
        }
      }
    }

    function ic(FF, cF) {
      for (let IF = FF, KF = cF;;) {
        if (3 == IF.nodeType && KF < IF.nodeValue.length) return {
          node: IF,
          offset: KF
        };
        if (1 == IF.nodeType && KF < IF.childNodes.length) {
          if ("false" == IF.contentEditable) return null;
          IF = IF.childNodes[KF], KF = 0
        } else {
          if (!IF.parentNode || ZF(IF)) return null;
          KF = nF(IF) + 1, IF = IF.parentNode
        }
      }
    }
    fF.safari && fF.safari_version >= 26 && (cc = !1);
    class bc {
      constructor(FF, cF) {
        let IF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.node = FF, this.offset = cF, this.precise = IF
      }
      static before(FF, cF) {
        return new bc(FF.parentNode, nF(FF), cF)
      }
      static after(FF, cF) {
        return new bc(FF.parentNode, nF(FF) + 1, cF)
      }
    }
    var oc = function(FF) {
      return FF[FF.LTR = 0] = "LTR", FF[FF.RTL = 1] = "RTL", FF
    }(oc || (oc = {}));
    const rc = oc.LTR,
      Gc = oc.RTL;

    function kc(FF) {
      let cF = [];
      for (let IF = 0; IF < FF.length; IF++) cF.push(1 << +FF[IF]);
      return cF
    }
    const Qc = kc("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"),
      Yc = kc("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333"),
      zc = Object.create(null),
      Bc = [];
    for (let Pu of ["()", "[]", "{}"]) {
      let FF = Pu.charCodeAt(0),
        cF = Pu.charCodeAt(1);
      zc[FF] = cF, zc[cF] = -FF
    }

    function Jc(FF) {
      return FF <= 247 ? Qc[FF] : 1424 <= FF && FF <= 1524 ? 2 : 1536 <= FF && FF <= 1785 ? Yc[FF - 1536] : 1774 <= FF && FF <= 2220 ? 4 : 8192 <= FF && FF <= 8204 ? 256 : 64336 <= FF && FF <= 65023 ? 4 : 1
    }
    const Sc = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/;
    class Vc {
      get dir() {
        return this.level % 2 ? Gc : rc
      }
      constructor(FF, cF, IF) {
        this.from = FF, this.to = cF, this.level = IF
      }
      side(FF, cF) {
        return this.dir == cF == FF ? this.to : this.from
      }
      forward(FF, cF) {
        return FF == (this.dir == cF)
      }
      static find(FF, cF, IF, KF) {
        let sF = -1;
        for (let AF = 0; AF < FF.length; AF++) {
          let uF = FF[AF];
          if (uF.from <= cF && uF.to >= cF) {
            if (uF.level == IF) return AF;
            (sF < 0 || (0 != KF ? KF < 0 ? uF.from < cF : uF.to > cF : FF[sF].level > uF.level)) && (sF = AF)
          }
        }
        if (sF < 0) throw new RangeError("Index out of range");
        return sF
      }
    }

    function tc(FF, cF) {
      if (FF.length != cF.length) return !1;
      for (let IF = 0; IF < FF.length; IF++) {
        let KF = FF[IF],
          sF = cF[IF];
        if (KF.from != sF.from || KF.to != sF.to || KF.direction != sF.direction || !tc(KF.inner, sF.inner)) return !1
      }
      return !0
    }
    const Rc = [];

    function pc(FF, cF, IF, KF, sF, AF, uF) {
      let iF = KF % 2 ? 2 : 1;
      if (KF % 2 == sF % 2)
        for (let bF = cF, oF = 0; bF < IF;) {
          let cF = !0,
            rF = !1;
          if (oF == AF.length || bF < AF[oF].from) {
            let FF = Rc[bF];
            FF != iF && (cF = !1, rF = 16 == FF)
          }
          let GF = cF || 1 != iF ? null : [],
            kF = cF ? KF : KF + 1,
            QF = bF;
          FF: for (;;)
            if (oF < AF.length && QF == AF[oF].from) {
              if (rF) break FF;
              let YF = AF[oF];
              if (!cF)
                for (let FF = YF.to, cF = oF + 1;;) {
                  if (FF == IF) break FF;
                  if (!(cF < AF.length && AF[cF].from == FF)) {
                    if (Rc[FF] == iF) break FF;
                    break
                  }
                  FF = AF[cF++].to
                }
              if (oF++, GF) GF.push(YF);
              else {
                YF.from > bF && uF.push(new Vc(bF, YF.from, kF)), fc(FF, YF.direction == rc != !(kF % 2) ? KF + 1 : KF, sF, YF.inner, YF.from, YF.to, uF), bF = YF.to
              }
              QF = YF.to
            } else {
              if (QF == IF || (cF ? Rc[QF] != iF : Rc[QF] == iF)) break;
              QF++
            } GF ? pc(FF, bF, QF, KF + 1, sF, GF, uF) : bF < QF && uF.push(new Vc(bF, QF, kF)), bF = QF
        } else
          for (let bF = IF, oF = AF.length; bF > cF;) {
            let IF = !0,
              rF = !1;
            if (!oF || bF > AF[oF - 1].to) {
              let FF = Rc[bF - 1];
              FF != iF && (IF = !1, rF = 16 == FF)
            }
            let GF = IF || 1 != iF ? null : [],
              kF = IF ? KF : KF + 1,
              QF = bF;
            FF: for (;;)
              if (oF && QF == AF[oF - 1].to) {
                if (rF) break FF;
                let YF = AF[--oF];
                if (!IF)
                  for (let FF = YF.from, IF = oF;;) {
                    if (FF == cF) break FF;
                    if (!IF || AF[IF - 1].to != FF) {
                      if (Rc[FF - 1] == iF) break FF;
                      break
                    }
                    FF = AF[--IF].from
                  }
                if (GF) GF.push(YF);
                else {
                  YF.to < bF && uF.push(new Vc(YF.to, bF, kF)), fc(FF, YF.direction == rc != !(kF % 2) ? KF + 1 : KF, sF, YF.inner, YF.from, YF.to, uF), bF = YF.from
                }
                QF = YF.from
              } else {
                if (QF == cF || (IF ? Rc[QF - 1] != iF : Rc[QF - 1] == iF)) break;
                QF--
              } GF ? pc(FF, QF, bF, KF + 1, sF, GF, uF) : QF < bF && uF.push(new Vc(QF, bF, kF)), bF = QF
          }
    }

    function fc(FF, cF, IF, KF, sF, AF, uF) {
      let iF = cF % 2 ? 2 : 1;
      ! function(FF, cF, IF, KF, sF) {
        for (let AF = 0; AF <= KF.length; AF++) {
          let uF = AF ? KF[AF - 1].to : cF,
            iF = AF < KF.length ? KF[AF].from : IF,
            bF = AF ? 256 : sF;
          for (let cF = uF, IF = bF, KF = bF; cF < iF; cF++) {
            let sF = Jc(FF.charCodeAt(cF));
            512 == sF ? sF = IF : 8 == sF && 4 == KF && (sF = 16), Rc[cF] = 4 == sF ? 2 : sF, 7 & sF && (KF = sF), IF = sF
          }
          for (let FF = uF, cF = bF, KF = bF; FF < iF; FF++) {
            let sF = Rc[FF];
            if (128 == sF) FF < iF - 1 && cF == Rc[FF + 1] && 24 & cF ? sF = Rc[FF] = cF : Rc[FF] = 256;
            else if (64 == sF) {
              let sF = FF + 1;
              for (; sF < iF && 64 == Rc[sF];) sF++;
              let AF = FF && 8 == cF || sF < IF && 8 == Rc[sF] ? 1 == KF ? 1 : 8 : 256;
              for (let cF = FF; cF < sF; cF++) Rc[cF] = AF;
              FF = sF - 1
            } else 8 == sF && 1 == KF && (Rc[FF] = 1);
            cF = sF, 7 & sF && (KF = sF)
          }
        }
      }(FF, sF, AF, KF, iF),
      function(FF, cF, IF, KF, sF) {
        let AF = 1 == sF ? 2 : 1;
        for (let uF = 0, iF = 0, bF = 0; uF <= KF.length; uF++) {
          let oF = uF ? KF[uF - 1].to : cF,
            rF = uF < KF.length ? KF[uF].from : IF;
          for (let cF, IF, KF, uF = oF; uF < rF; uF++)
            if (IF = zc[cF = FF.charCodeAt(uF)])
              if (IF < 0) {
                for (let FF = iF - 3; FF >= 0; FF -= 3)
                  if (Bc[FF + 1] == -IF) {
                    let cF = Bc[FF + 2],
                      IF = 2 & cF ? sF : 4 & cF ? 1 & cF ? AF : sF : 0;
                    IF && (Rc[uF] = Rc[Bc[FF]] = IF), iF = FF;
                    break
                  }
              } else {
                if (189 == Bc.length) break;
                Bc[iF++] = uF, Bc[iF++] = cF, Bc[iF++] = bF
              }
          else if (2 == (KF = Rc[uF]) || 1 == KF) {
            let FF = KF == sF;
            bF = FF ? 0 : 1;
            for (let cF = iF - 3; cF >= 0; cF -= 3) {
              let IF = Bc[cF + 2];
              if (2 & IF) break;
              if (FF) Bc[cF + 2] |= 2;
              else {
                if (4 & IF) break;
                Bc[cF + 2] |= 4
              }
            }
          }
        }
      }(FF, sF, AF, KF, iF),
      function(FF, cF, IF, KF) {
        for (let sF = 0, AF = KF; sF <= IF.length; sF++) {
          let uF = sF ? IF[sF - 1].to : FF,
            iF = sF < IF.length ? IF[sF].from : cF;
          for (let bF = uF; bF < iF;) {
            let uF = Rc[bF];
            if (256 == uF) {
              let uF = bF + 1;
              for (;;)
                if (uF == iF) {
                  if (sF == IF.length) break;
                  uF = IF[sF++].to, iF = sF < IF.length ? IF[sF].from : cF
                } else {
                  if (256 != Rc[uF]) break;
                  uF++
                } let oF = 1 == AF,
                rF = oF == (1 == (uF < cF ? Rc[uF] : KF)) ? oF ? 1 : 2 : KF;
              for (let cF = uF, KF = sF, AF = KF ? IF[KF - 1].to : FF; cF > bF;) cF == AF && (cF = IF[--KF].from, AF = KF ? IF[KF - 1].to : FF), Rc[--cF] = rF;
              bF = uF
            } else AF = uF, bF++
          }
        }
      }(sF, AF, KF, iF), pc(FF, sF, AF, cF, IF, KF, uF)
    }

    function Mc(FF, cF, IF) {
      if (!FF) return [new Vc(0, 0, cF == Gc ? 1 : 0)];
      if (cF == rc && !IF.length && !Sc.test(FF)) return ec(FF.length);
      if (IF.length)
        for (; FF.length > Rc.length;) Rc[Rc.length] = 256;
      let KF = [],
        sF = cF == rc ? 0 : 1;
      return fc(FF, sF, sF, IF, 0, FF.length, KF), KF
    }

    function ec(FF) {
      return [new Vc(0, FF, 0)]
    }
    let Dc = "";

    function Lc(FF, cF, IF, sF, AF) {
      var uF;
      let iF = sF.head - FF.from,
        bF = Vc.find(cF, iF, null !== (uF = sF.bidiLevel) && void 0 !== uF ? uF : -1, sF.assoc),
        oF = cF[bF],
        rF = oF.side(AF, IF);
      if (iF == rF) {
        let FF = bF += AF ? 1 : -1;
        if (FF < 0 || FF >= cF.length) return null;
        oF = cF[bF = FF], iF = oF.side(!AF, IF), rF = oF.side(AF, IF)
      }
      let GF = (0, KF.Y)(FF.text, iF, oF.forward(AF, IF));
      (GF < oF.from || GF > oF.to) && (GF = rF), Dc = FF.text.slice(Math.min(iF, GF), Math.max(iF, GF));
      let kF = bF == (AF ? cF.length - 1 : 0) ? null : cF[bF + (AF ? 1 : -1)];
      return kF && GF == rF && kF.level + (AF ? 0 : 1) < oF.level ? KF.j.cursor(kF.side(!AF, IF) + FF.from, kF.forward(AF, IF) ? 1 : -1, kF.level) : KF.j.cursor(GF + FF.from, oF.forward(AF, IF) ? -1 : 1, oF.level)
    }

    function Cc(FF, cF, IF) {
      for (let KF = cF; KF < IF; KF++) {
        let cF = Jc(FF.charCodeAt(KF));
        if (1 == cF) return rc;
        if (2 == cF || 4 == cF) return Gc
      }
      return rc
    }
    const xc = KF.n.define(),
      ac = KF.n.define(),
      qc = KF.n.define(),
      Pc = KF.n.define(),
      Tc = KF.n.define(),
      dc = KF.n.define(),
      Xc = KF.n.define(),
      yc = KF.n.define(),
      lc = KF.n.define(),
      Hc = KF.n.define({
        combine: FF => FF.some((FF => FF))
      }),
      Oc = KF.n.define({
        combine: FF => FF.some((FF => FF))
      }),
      Uc = KF.n.define();
    class hc {
      constructor(FF, cF, IF, KF, sF) {
        let AF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.range = FF, this.y = cF, this.x = IF, this.yMargin = KF, this.xMargin = sF, this.isSnapshot = AF
      }
      map(FF) {
        return FF.empty ? this : new hc(this.range.map(FF), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
      clip(FF) {
        return this.range.to <= FF.doc.length ? this : new hc(KF.j.cursor(FF.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
    }
    const mc = KF.C.define({
        map: (FF, cF) => FF.map(cF)
      }),
      nc = KF.C.define();

    function Zc(FF, cF, IF) {
      let KF = FF.facet(Pc);
      KF.length ? KF[0](cF) : window.onerror && window.onerror(String(cF), IF, void 0, void 0, cF) || (IF ? console.error(IF + ":", cF) : console.error(cF))
    }
    const jc = KF.n.define({
      combine: FF => !FF.length || FF[0]
    });
    let Nc = 0;
    const wc = KF.n.define({
      combine: FF => FF.filter(((cF, IF) => {
        for (let KF = 0; KF < IF; KF++)
          if (FF[KF].plugin == cF.plugin) return !1;
        return !0
      }))
    });
    class Ec {
      constructor(FF, cF, IF, KF, sF) {
        this.id = FF, this.create = cF, this.domEventHandlers = IF, this.domEventObservers = KF, this.baseExtensions = sF(this), this.extension = this.baseExtensions.concat(wc.of({
          plugin: this,
          arg: void 0
        }))
      }
      of(FF) {
        return this.baseExtensions.concat(wc.of({
          plugin: this,
          arg: FF
        }))
      }
      static define(FF, cF) {
        const {
          eventHandlers: IF,
          eventObservers: KF,
          provide: sF,
          dK: AF
        } = cF || {};
        return new Ec(Nc++, FF, IF, KF, (FF => {
          let cF = [];
          return AF && cF.push(FI.of((cF => {
            let IF = cF.plugin(FF);
            return IF ? AF(IF) : qF.none
          }))), sF && cF.push(sF(FF)), cF
        }))
      }
      static fromClass(FF, cF) {
        return Ec.define(((cF, IF) => new FF(cF, IF)), cF)
      }
    }
    class gc {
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
            } catch (cF) {
              if (Zc(FF.state, cF, "CodeMirror plugin crashed"), this.value.destroy) try {
                this.value.destroy()
              } catch (IF) {}
              this.deactivate()
            }
          }
        } else if (this.spec) try {
          this.value = this.spec.plugin.create(FF, this.spec.arg)
        } catch (cF) {
          Zc(FF.state, cF, "CodeMirror plugin crashed"), this.deactivate()
        }
        return this
      }
      destroy(FF) {
        var cF;
        if (null === (cF = this.value) || void 0 === cF ? void 0 : cF.destroy) try {
          this.value.destroy()
        } catch (IF) {
          Zc(FF.state, IF, "CodeMirror plugin crashed")
        }
      }
      deactivate() {
        this.spec = this.value = null
      }
    }
    const Wc = KF.n.define(),
      vc = KF.n.define(),
      FI = KF.n.define(),
      cI = KF.n.define(),
      II = KF.n.define(),
      KI = KF.n.define(),
      sI = KF.n.define();

    function AI(FF, cF) {
      let IF = FF.state.facet(sI);
      if (!IF.length) return IF;
      let sF = IF.map((cF => cF instanceof Function ? cF(FF) : cF)),
        AF = [];
      return KF.w.spans(sF, cF.from, cF.to, {
        point() {},
        span(FF, IF, KF, sF) {
          let uF = FF - cF.from,
            iF = IF - cF.from,
            bF = AF;
          for (let AF = KF.length - 1; AF >= 0; AF--, sF--) {
            let FF, IF = KF[AF].spec.bidiIsolate;
            if (null == IF && (IF = Cc(cF.text, uF, iF)), sF > 0 && bF.length && (FF = bF[bF.length - 1]).to == uF && FF.direction == IF) FF.to = iF, bF = FF.inner;
            else {
              let FF = {
                from: uF,
                to: iF,
                direction: IF,
                inner: []
              };
              bF.push(FF), bF = FF.inner
            }
          }
        }
      }), AF
    }
    const uI = KF.n.define();

    function iI(FF) {
      let cF = 0,
        IF = 0,
        KF = 0,
        sF = 0;
      for (let AF of FF.state.facet(uI)) {
        let uF = AF(FF);
        uF && (null != uF.left && (cF = Math.max(cF, uF.left)), null != uF.right && (IF = Math.max(IF, uF.right)), null != uF.top && (KF = Math.max(KF, uF.top)), null != uF.bottom && (sF = Math.max(sF, uF.bottom)))
      }
      return {
        left: cF,
        right: IF,
        top: KF,
        bottom: sF
      }
    }
    const bI = KF.n.define();
    class oI {
      constructor(FF, cF, IF, KF) {
        this.fromA = FF, this.toA = cF, this.fromB = IF, this.toB = KF
      }
      join(FF) {
        return new oI(Math.min(this.fromA, FF.fromA), Math.max(this.toA, FF.toA), Math.min(this.fromB, FF.fromB), Math.max(this.toB, FF.toB))
      }
      addToSet(FF) {
        let cF = FF.length,
          IF = this;
        for (; cF > 0; cF--) {
          let KF = FF[cF - 1];
          if (!(KF.fromA > IF.toA)) {
            if (KF.toA < IF.fromA) break;
            IF = IF.join(KF), FF.splice(cF - 1, 1)
          }
        }
        return FF.splice(cF, 0, IF), FF
      }
      static extendWithRanges(FF, cF) {
        if (0 == cF.length) return FF;
        let IF = [];
        for (let KF = 0, sF = 0, AF = 0;;) {
          let uF = KF < FF.length ? FF[KF].fromB : 1e9,
            iF = sF < cF.length ? cF[sF] : 1e9,
            bF = Math.min(uF, iF);
          if (1e9 == bF) break;
          let oF = bF + AF,
            rF = bF,
            GF = oF;
          for (;;)
            if (sF < cF.length && cF[sF] <= rF) {
              let IF = cF[sF + 1];
              sF += 2, rF = Math.max(rF, IF);
              for (let cF = KF; cF < FF.length && FF[cF].fromB <= rF; cF++) AF = FF[cF].toA - FF[cF].toB;
              GF = Math.max(GF, IF + AF)
            } else {
              if (!(KF < FF.length && FF[KF].fromB <= rF)) break;
              {
                let cF = FF[KF++];
                rF = Math.max(rF, cF.toB), GF = Math.max(GF, cF.toA), AF = cF.toA - cF.toB
              }
            } IF.push(new oI(oF, GF, bF, rF))
        }
        return IF
      }
    }
    class rI {
      constructor(FF, cF, IF) {
        this.view = FF, this.state = cF, this.transactions = IF, this.flags = 0, this.startState = FF.state, this.changes = KF.ChangeSet.empty(this.startState.doc.length);
        for (let KF of IF) this.changes = this.changes.compose(KF.changes);
        let sF = [];
        this.changes.iterChangedRanges(((FF, cF, IF, KF) => sF.push(new oI(FF, cF, IF, KF)))), this.changedRanges = sF
      }
      static create(FF, cF, IF) {
        return new rI(FF, cF, IF)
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
    const GI = [];
    class kI {
      constructor(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.dom = FF, this.length = cF, this.flags = IF, this.parent = null, FF.cmTile = this
      }
      get breakAfter() {
        return 1 & this.flags
      }
      get children() {
        return GI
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
          FF && function(FF, cF) {
            for (let IF = FF.attributes.length - 1; IF >= 0; IF--) {
              let KF = FF.attributes[IF].name;
              null == cF[KF] && FF.removeAttribute(KF)
            }
            for (let IF in cF) {
              let KF = cF[IF];
              "style" == IF ? FF.style.cssText = KF : FF.getAttribute(IF) != KF && FF.setAttribute(IF, KF)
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
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.posAtStart;
        for (let IF of this.children) {
          if (IF == FF) return cF;
          cF += IF.length + IF.breakAfter
        }
        throw new RangeError("Invalid child in posBefore")
      }
      posAfter(FF) {
        return this.posBefore(FF) + FF.length
      }
      covers(FF) {
        return !0
      }
      coordsIn(FF, cF) {
        return null
      }
      domPosFor(FF, cF) {
        let IF = nF(this.dom),
          KF = this.length ? FF > 0 : cF > 0;
        return new bc(this.parent.dom, IF + (KF ? 1 : 0), 0 == FF || FF == this.length)
      }
      markDirty(FF) {
        this.flags &= -3, FF && (this.flags |= 4), this.parent && 2 & this.parent.flags && this.parent.markDirty(!1)
      }
      get overrideDOMText() {
        return null
      }
      get root() {
        for (let FF = this; FF; FF = FF.parent)
          if (FF instanceof zI) return FF;
        return null
      }
      static get(FF) {
        return FF.cmTile
      }
    }
    class QI extends kI {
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
        let cF, IF = this.dom,
          KF = null,
          sF = (null === FF || void 0 === FF ? void 0 : FF.node) == IF ? FF : null,
          AF = 0;
        for (let uF of this.children) {
          if (uF.sync(FF), AF += uF.length + uF.breakAfter, cF = KF ? KF.nextSibling : IF.firstChild, sF && cF != uF.dom && (sF.written = !0), uF.dom.parentNode == IF)
            for (; cF && cF != uF.dom;) cF = YI(cF);
          else IF.insertBefore(uF.dom, cF);
          KF = uF.dom
        }
        for (cF = KF ? KF.nextSibling : IF.firstChild, sF && cF && (sF.written = !0); cF;) cF = YI(cF);
        this.length = AF
      }
    }

    function YI(FF) {
      let cF = FF.nextSibling;
      return FF.parentNode.removeChild(FF), cF
    }
    class zI extends QI {
      constructor(FF, cF) {
        super(cF), this.view = FF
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
          let cF = kI.get(FF);
          if (cF && this.owns(cF)) return cF;
          FF = FF.parentNode
        }
      }
      blockTiles(FF) {
        for (let cF = [], IF = this, KF = 0, sF = 0;;)
          if (KF == IF.children.length) {
            if (!cF.length) return;
            IF = IF.parent, IF.breakAfter && sF++, KF = cF.pop()
          } else {
            let AF = IF.children[KF++];
            if (AF instanceof BI) cF.push(KF), IF = AF, KF = 0;
            else {
              let cF = sF + AF.length,
                IF = FF(AF, sF);
              if (void 0 !== IF) return IF;
              sF = cF + AF.breakAfter
            }
          }
      }
      resolveBlock(FF, cF) {
        let IF, KF, sF = -1,
          AF = -1;
        if (this.blockTiles(((uF, iF) => {
            let bF = iF + uF.length;
            if (FF >= iF && FF <= bF) {
              if (uF.isWidget() && cF >= -1 && cF <= 1) {
                if (32 & uF.flags) return !0;
                16 & uF.flags && (IF = void 0)
              }(iF < FF || FF == bF && (cF < -1 ? uF.length : uF.covers(1))) && (!IF || !uF.isWidget() && IF.isWidget()) && (IF = uF, sF = FF - iF), (bF > FF || FF == iF && (cF > 1 ? uF.length : uF.covers(-1))) && (!KF || !uF.isWidget() && KF.isWidget()) && (KF = uF, AF = FF - iF)
            }
          })), !IF && !KF) throw new Error("No tile at position " + FF);
        return IF && cF < 0 || !KF ? {
          tile: IF,
          offset: sF
        } : {
          tile: KF,
          offset: AF
        }
      }
    }
    class BI extends QI {
      constructor(FF, cF) {
        super(FF), this.wrapper = cF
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
      static of (FF, cF) {
        let IF = new BI(cF || document.createElement(FF.tagName), FF);
        return cF || (IF.flags |= 4), IF
      }
    }
    class JI extends QI {
      constructor(FF, cF) {
        super(FF), this.attrs = cF
      }
      isLine() {
        return !0
      }
      static start(FF, cF, IF) {
        let KF = new JI(cF || document.createElement("div"), FF);
        return cF && IF || (KF.flags |= 4), KF
      }
      get domAttrs() {
        return this.attrs
      }
      resolveInline(FF, cF, IF) {
        let KF = null,
          sF = -1,
          AF = null,
          uF = -1;
        ! function FF(iF, bF) {
          for (let oF = 0, rF = 0; oF < iF.children.length && rF <= bF; oF++) {
            let GF = iF.children[oF],
              kF = rF + GF.length;
            kF >= bF && (GF.isComposite() ? FF(GF, bF - rF) : (!AF || AF.isHidden && (cF > 0 || IF && SI(AF, GF))) && (kF > bF || 32 & GF.flags) ? (AF = GF, uF = bF - rF) : (rF < bF || 16 & GF.flags && !GF.isHidden) && (KF = GF, sF = bF - rF)), rF = kF
          }
        }(this, FF);
        let iF = (cF < 0 ? KF : AF) || KF || AF;
        return iF ? {
          tile: iF,
          offset: iF == KF ? sF : uF
        } : null
      }
      coordsIn(FF, cF) {
        let IF = this.resolveInline(FF, cF, !0);
        return IF ? IF.tile.coordsIn(Math.max(0, IF.offset), cF) : function(FF) {
          let cF = FF.dom.lastChild;
          if (!cF) return FF.dom.getBoundingClientRect();
          let IF = hF(cF);
          return IF[IF.length - 1] || null
        }(this)
      }
      domIn(FF, cF) {
        let IF = this.resolveInline(FF, cF);
        if (IF) {
          let {
            tile: FF,
            offset: KF
          } = IF;
          if (this.dom.contains(FF.dom)) return FF.isText() ? new bc(FF.dom, Math.min(FF.dom.nodeValue.length, KF)) : FF.domPosFor(KF, 16 & FF.flags ? 1 : 32 & FF.flags ? -1 : cF);
          let sF = IF.tile.parent,
            AF = !1;
          for (let cF of sF.children) {
            if (AF) return new bc(cF.dom, 0);
            cF == IF.tile && (AF = !0)
          }
        }
        return new bc(this.dom, 0)
      }
    }

    function SI(FF, cF) {
      let IF = FF.coordsIn(0, 1),
        KF = cF.coordsIn(0, 1);
      return IF && KF && KF.top < IF.bottom
    }
    class VI extends QI {
      constructor(FF, cF) {
        super(FF), this.mark = cF
      }
      get domAttrs() {
        return this.mark.attrs
      }
      static of (FF, cF) {
        let IF = new VI(cF || document.createElement(FF.tagName), FF);
        return cF || (IF.flags |= 4), IF
      }
    }
    class tI extends kI {
      constructor(FF, cF) {
        super(FF, cF.length), this.text = cF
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
      coordsIn(FF, cF) {
        let IF = this.dom.nodeValue.length;
        FF > IF && (FF = IF);
        let KF = FF,
          sF = FF,
          AF = 0;
        0 == FF && cF < 0 || FF == IF && cF >= 0 ? fF.chrome || fF.gecko || (FF ? (KF--, AF = 1) : sF < IF && (sF++, AF = -1)) : cF < 0 ? KF-- : sF < IF && sF++;
        let uF = Kc(this.dom, KF, sF).getClientRects();
        if (!uF.length) return null;
        let iF = uF[(AF ? AF < 0 : cF >= 0) ? 0 : uF.length - 1];
        return fF.safari && !AF && 0 == iF.width && (iF = Array.prototype.find.call(uF, (FF => FF.width)) || iF), AF ? wF(iF, AF < 0) : iF || null
      }
      static of (FF, cF) {
        let IF = new tI(cF || document.createTextNode(FF), FF);
        return cF || (IF.flags |= 2), IF
      }
    }
    class RI extends kI {
      constructor(FF, cF, IF, KF) {
        super(FF, cF, KF), this.widget = IF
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
      coordsIn(FF, cF) {
        return this.coordsInWidget(FF, cF, !1)
      }
      coordsInWidget(FF, cF, IF) {
        let KF = this.widget.coordsAt(this.dom, FF, cF);
        if (KF) return KF;
        if (IF) return wF(this.dom.getBoundingClientRect(), this.length ? 0 == FF : cF <= 0);
        {
          let cF = this.dom.getClientRects(),
            IF = null;
          if (!cF.length) return null;
          let KF = !!(16 & this.flags) || !(32 & this.flags) && FF > 0;
          for (let sF = KF ? cF.length - 1 : 0; IF = cF[sF], !(FF > 0 ? 0 == sF : sF == cF.length - 1 || IF.top < IF.bottom); sF += KF ? -1 : 1);
          return wF(IF, !KF)
        }
      }
      get overrideDOMText() {
        if (!this.length) return KF.H.empty;
        let {
          root: FF
        } = this;
        if (!FF) return KF.H.empty;
        let cF = this.posAtStart;
        return FF.view.state.doc.slice(cF, cF + this.length)
      }
      destroy() {
        super.destroy(), this.widget.destroy(this.dom)
      }
      static of (FF, cF, IF, KF, sF) {
        return sF || (sF = FF.toDOM(cF), FF.editable || (sF.contentEditable = "false")), new RI(sF, IF, FF, KF)
      }
    }
    class pI extends kI {
      constructor(FF) {
        let cF = document.createElement("img");
        cF.className = "cm-widgetBuffer", cF.setAttribute("aria-hidden", "true"), super(cF, 0, FF)
      }
      get isHidden() {
        return !0
      }
      get overrideDOMText() {
        return KF.H.empty
      }
      coordsIn(FF) {
        return this.dom.getBoundingClientRect()
      }
    }
    class fI {
      constructor(FF) {
        this.index = 0, this.beforeBreak = !1, this.parents = [], this.tile = FF
      }
      advance(FF, cF, IF) {
        let {
          tile: KF,
          index: sF,
          beforeBreak: AF,
          parents: uF
        } = this;
        for (; FF || cF > 0;)
          if (KF.isComposite())
            if (AF) {
              if (!FF) break;
              IF && IF.break(), FF--, AF = !1
            } else if (sF == KF.children.length) {
          if (!FF && !uF.length) break;
          IF && IF.leave(KF), AF = !!KF.breakAfter, ({
            tile: KF,
            index: sF
          } = uF.pop()), sF++
        } else {
          let iF = KF.children[sF],
            bF = iF.breakAfter;
          !(cF > 0 ? iF.length <= FF : iF.length < FF) || IF && !1 === IF.skip(iF, 0, iF.length) && iF.isComposite ? (uF.push({
            tile: KF,
            index: sF
          }), KF = iF, sF = 0, IF && iF.isComposite() && IF.enter(iF)) : (AF = !!bF, sF++, FF -= iF.length)
        } else if (sF == KF.length) AF = !!KF.breakAfter, ({
          tile: KF,
          index: sF
        } = uF.pop()), sF++;
        else {
          if (!FF) break;
          {
            let cF = Math.min(FF, KF.length - sF);
            IF && IF.skip(KF, sF, sF + cF), FF -= cF, sF += cF
          }
        }
        return this.tile = KF, this.index = sF, this.beforeBreak = AF, this
      }
      get root() {
        return this.parents.length ? this.parents[0].tile : this.tile
      }
    }
    class MI {
      constructor(FF, cF, IF, KF) {
        this.from = FF, this.to = cF, this.wrapper = IF, this.rank = KF
      }
    }
    class eI {
      constructor(FF, cF, IF) {
        this.cache = FF, this.root = cF, this.blockWrappers = IF, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.wrappers = [], this.wrapperPos = 0
      }
      addText(FF, cF, IF, KF) {
        var sF;
        this.flushBuffer();
        let AF = this.ensureMarks(cF, IF),
          uF = AF.lastChild;
        if (uF && uF.isText() && !(8 & uF.flags) && uF.length + FF.length < 512) {
          this.cache.reused.set(uF, 2), (AF.children[AF.children.length - 1] = new tI(uF.dom, uF.text + FF)).parent = AF
        } else AF.append(KF || tI.of(FF, null === (sF = this.cache.find(tI)) || void 0 === sF ? void 0 : sF.dom));
        this.pos += FF.length, this.afterWidget = null
      }
      addComposition(FF, cF) {
        let IF = this.curLine;
        IF.dom != cF.line.dom && (IF.setDOM(this.cache.reused.has(cF.line) ? PI(cF.line.dom) : cF.line.dom), this.cache.reused.set(cF.line, 2));
        let KF = IF;
        for (let uF = cF.marks.length - 1; uF >= 0; uF--) {
          let FF = cF.marks[uF],
            IF = KF.lastChild;
          if (IF instanceof VI && IF.mark.eq(FF.mark)) IF.dom != FF.dom && IF.setDOM(PI(FF.dom)), KF = IF;
          else {
            if (this.cache.reused.get(FF)) {
              let cF = kI.get(FF.dom);
              cF && cF.setDOM(PI(FF.dom))
            }
            let cF = VI.of(FF.mark, FF.dom);
            KF.append(cF), KF = cF
          }
          this.cache.reused.set(FF, 2)
        }
        let sF = kI.get(FF.text);
        sF && this.cache.reused.set(sF, 2);
        let AF = new tI(FF.text, FF.text.nodeValue);
        AF.flags |= 8, KF.append(AF)
      }
      addInlineWidget(FF, cF, IF) {
        let KF = this.afterWidget && 48 & FF.flags && (48 & this.afterWidget.flags) == (48 & FF.flags);
        KF || this.flushBuffer();
        let sF = this.ensureMarks(cF, IF);
        KF || 16 & FF.flags || sF.append(this.getBuffer(1)), sF.append(FF), this.pos += FF.length, this.afterWidget = FF
      }
      addMark(FF, cF, IF) {
        this.flushBuffer(), this.ensureMarks(cF, IF).append(FF), this.pos += FF.length, this.afterWidget = null
      }
      addBlockWidget(FF) {
        this.getBlockPos().append(FF), this.pos += FF.length, this.lastBlock = FF, this.endLine()
      }
      continueWidget(FF) {
        (this.afterWidget || this.lastBlock).length += FF, this.pos += FF
      }
      addLineStart(FF, cF) {
        var IF;
        FF || (FF = qI);
        let KF = JI.start(FF, cF || (null === (IF = this.cache.find(JI)) || void 0 === IF ? void 0 : IF.dom), !!cF);
        this.getBlockPos().append(this.lastBlock = this.curLine = KF)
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
      ensureMarks(FF, cF) {
        var IF;
        let KF = this.curLine;
        for (let sF = FF.length - 1; sF >= 0; sF--) {
          let AF, uF = FF[sF];
          if (cF > 0 && (AF = KF.lastChild) && AF instanceof VI && AF.mark.eq(uF)) KF = AF, cF--;
          else {
            let FF = VI.of(uF, null === (IF = this.cache.find(VI, (FF => FF.mark.eq(uF)))) || void 0 === IF ? void 0 : IF.dom);
            KF.append(FF), KF = FF, cF = 0
          }
        }
        return KF
      }
      endLine() {
        if (this.curLine) {
          this.flushBuffer();
          let FF = this.curLine.lastChild;
          FF && aI(this.curLine, !1) && ("BR" == FF.dom.nodeName || !FF.isWidget() || fF.ios && aI(this.curLine, !0)) || this.curLine.append(this.cache.findWidget(dI, 0, 32) || new RI(dI.toDOM(), 0, dI, 32)), this.curLine = this.afterWidget = null
        }
      }
      updateBlockWrappers() {
        this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), this.wrappers.length = 0);
        for (let FF = this.wrappers.length - 1; FF >= 0; FF--) this.wrappers[FF].to < this.pos && this.wrappers.splice(FF, 1);
        for (let FF = this.blockWrappers; FF.value && FF.from <= this.pos; FF.next())
          if (FF.to >= this.pos) {
            let cF = new MI(FF.from, FF.to, FF.value, FF.rank),
              IF = this.wrappers.length;
            for (; IF > 0 && (this.wrappers[IF - 1].rank - cF.rank || this.wrappers[IF - 1].to - cF.to) < 0;) IF--;
            this.wrappers.splice(IF, 0, cF)
          } this.wrapperPos = this.pos
      }
      getBlockPos() {
        var FF;
        this.updateBlockWrappers();
        let cF = this.root;
        for (let IF of this.wrappers) {
          let KF = cF.lastChild;
          if (IF.from < this.pos && KF instanceof BI && KF.wrapper.eq(IF.wrapper)) cF = KF;
          else {
            let KF = BI.of(IF.wrapper, null === (FF = this.cache.find(BI, (FF => FF.wrapper.eq(IF.wrapper)))) || void 0 === FF ? void 0 : FF.dom);
            cF.append(KF), cF = KF
          }
        }
        return cF
      }
      blockPosCovered() {
        let FF = this.lastBlock;
        return null != FF && !FF.breakAfter && (!FF.isWidget() || (160 & FF.flags) > 0)
      }
      getBuffer(FF) {
        let cF = 2 | (FF < 0 ? 16 : 32),
          IF = this.cache.find(pI, void 0, 1);
        return IF && (IF.flags = cF), IF || new pI(cF)
      }
      flushBuffer() {
        !this.afterWidget || 32 & this.afterWidget.flags || (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null)
      }
    }
    class DI {
      constructor(FF) {
        this.skipCount = 0, this.text = "", this.textOff = 0, this.cursor = FF.iter()
      }
      skip(FF) {
        this.textOff + FF <= this.text.length ? this.textOff += FF : (this.skipCount += FF - (this.text.length - this.textOff), this.text = "", this.textOff = 0)
      }
      next(FF) {
        if (this.textOff == this.text.length) {
          let {
            value: cF,
            lineBreak: IF,
            done: KF
          } = this.cursor.next(this.skipCount);
          if (this.skipCount = 0, KF) throw new Error("Ran out of text content when drawing inline views");
          this.text = cF;
          let sF = this.textOff = Math.min(FF, cF.length);
          return IF ? null : cF.slice(0, sF)
        }
        let cF = Math.min(this.text.length, this.textOff + FF),
          IF = this.text.slice(this.textOff, cF);
        return this.textOff = cF, IF
      }
    }
    const LI = [RI, JI, tI, VI, pI, BI, zI];
    for (let Pu = 0; Pu < LI.length; Pu++) LI[Pu].bucket = Pu;
    class CI {
      constructor(FF) {
        this.view = FF, this.buckets = LI.map((() => [])), this.index = LI.map((() => 0)), this.reused = new Map
      }
      add(FF) {
        let cF = FF.constructor.bucket,
          IF = this.buckets[cF];
        IF.length < 6 ? IF.push(FF) : IF[this.index[cF] = (this.index[cF] + 1) % 6] = FF
      }
      find(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
          KF = FF.bucket,
          sF = this.buckets[KF],
          AF = this.index[KF];
        for (let uF = sF.length - 1; uF >= 0; uF--) {
          let FF = (uF + AF) % sF.length,
            iF = sF[FF];
          if ((!cF || cF(iF)) && !this.reused.has(iF)) return sF.splice(FF, 1), FF < AF && this.index[KF]--, this.reused.set(iF, IF), iF
        }
        return null
      }
      findWidget(FF, cF, IF) {
        let KF = this.buckets[0];
        if (KF.length)
          for (let sF = 0, AF = 0;; sF++) {
            if (sF == KF.length) {
              if (AF) return null;
              AF = 1, sF = 0
            }
            let uF = KF[sF];
            if (!this.reused.has(uF) && (0 == AF ? uF.widget.compare(FF) : uF.widget.constructor == FF.constructor && FF.updateDOM(uF.dom, this.view, uF.widget))) return KF.splice(sF, 1), sF < this.index[0] && this.index[0]--, uF.widget == FF && uF.length == cF && (497 & uF.flags) == IF ? (this.reused.set(uF, 1), uF) : (this.reused.set(uF, 2), new RI(uF.dom, cF, FF, -498 & uF.flags | IF))
          }
      }
      reuse(FF) {
        return this.reused.set(FF, 1), FF
      }
      maybeReuse(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        if (!this.reused.has(FF)) return this.reused.set(FF, cF), FF.dom
      }
      clear() {
        for (let FF = 0; FF < this.buckets.length; FF++) this.buckets[FF].length = this.index[FF] = 0
      }
    }
    class xI {
      constructor(FF, cF, IF, sF, AF) {
        this.view = FF, this.dK = sF, this.disallowBlockEffectsFor = AF, this.openWidget = !1, this.openMarks = 0, this.cache = new CI(FF), this.text = new DI(FF.state.doc), this.builder = new eI(this.cache, new zI(FF, FF.contentDOM), KF.w.iter(IF)), this.cache.reused.set(cF, 2), this.old = new fI(cF), this.reuseWalker = {
          skip: (FF, cF, IF) => {
            if (this.cache.add(FF), FF.isComposite()) return !1
          },
          enter: FF => this.cache.add(FF),
          leave: () => {},
          break: () => {}
        }
      }
      run(FF, cF) {
        let IF = cF && this.getCompositionContext(cF.text);
        for (let KF = 0, sF = 0, AF = 0;;) {
          let uF = AF < FF.length ? FF[AF++] : null,
            iF = uF ? uF.fromA : this.old.root.length;
          if (iF > KF) {
            let FF = iF - KF;
            this.preserve(FF, !AF, !uF), KF = iF, sF += FF
          }
          if (!uF) break;
          cF && uF.fromA <= cF.range.fromA && uF.toA >= cF.range.toA ? (this.forward(uF.fromA, cF.range.fromA, cF.range.fromA < cF.range.toA ? 1 : -1), this.emit(sF, cF.range.fromB), this.cache.clear(), this.builder.addComposition(cF, IF), this.text.skip(cF.range.toB - cF.range.fromB), this.forward(cF.range.fromA, uF.toA), this.emit(cF.range.toB, uF.toB)) : (this.forward(uF.fromA, uF.toA), this.emit(sF, uF.toB)), sF = uF.toB, KF = uF.toA
        }
        return this.builder.curLine && this.builder.endLine(), this.builder.root
      }
      preserve(FF, cF, IF) {
        let KF = function(FF) {
            let cF = [];
            for (let IF = FF.parents.length; IF > 1; IF--) {
              let KF = IF == FF.parents.length ? FF.tile : FF.parents[IF].tile;
              KF instanceof VI && cF.push(KF.mark)
            }
            return cF
          }(this.old),
          sF = this.openMarks;
        this.old.advance(FF, IF ? 1 : -1, {
          skip: (FF, cF, IF) => {
            if (FF.isWidget())
              if (this.openWidget) this.builder.continueWidget(IF - cF);
              else {
                let AF = IF > 0 || cF < FF.length ? RI.of(FF.widget, this.view, IF - cF, 496 & FF.flags, this.cache.maybeReuse(FF)) : this.cache.reuse(FF);
                256 & AF.flags ? (AF.flags &= -2, this.builder.addBlockWidget(AF)) : (this.builder.ensureLine(null), this.builder.addInlineWidget(AF, KF, sF), sF = KF.length)
              }
            else if (FF.isText()) this.builder.ensureLine(null), cF || IF != FF.length || this.cache.reused.has(FF) ? (this.cache.add(FF), this.builder.addText(FF.text.slice(cF, IF), KF, sF)) : this.builder.addText(FF.text, KF, sF, this.cache.reuse(FF)), sF = KF.length;
            else if (FF.isLine()) FF.flags &= -2, this.cache.reused.set(FF, 1), this.builder.addLine(FF);
            else if (FF instanceof pI) this.cache.add(FF);
            else {
              if (!(FF instanceof VI)) return !1;
              this.builder.ensureLine(null), this.builder.addMark(FF, KF, sF), this.cache.reused.set(FF, 1), sF = KF.length
            }
            this.openWidget = !1
          },
          enter: FF => {
            FF.isLine() ? this.builder.addLineStart(FF.attrs, this.cache.maybeReuse(FF)) : (this.cache.add(FF), FF instanceof VI && KF.unshift(FF.mark)), this.openWidget = !1
          },
          leave: FF => {
            FF.isLine() ? KF.length && (KF.length = sF = 0) : FF instanceof VI && (KF.shift(), sF = Math.min(sF, KF.length))
          },
          break: () => {
            this.builder.addBreak(), this.openWidget = !1
          }
        }), this.text.skip(FF)
      }
      emit(FF, cF) {
        let IF = null,
          sF = this.builder,
          AF = 0,
          uF = KF.w.spans(this.dK, FF, cF, {
            point: (FF, cF, KF, uF, iF, bF) => {
              if (KF instanceof dF) {
                if (this.disallowBlockEffectsFor[bF]) {
                  if (KF.block) throw new RangeError("Block decorations may not be specified via plugins");
                  if (cF > this.view.state.doc.lineAt(FF).to) throw new RangeError("Decorations that replace line breaks may not be specified via plugins")
                }
                if (AF = uF.length, iF > uF.length) sF.continueWidget(cF - FF);
                else {
                  let AF = KF.widget || (KF.block ? TI.block : TI.inline),
                    bF = function(FF) {
                      let cF = FF.isReplace ? (FF.startSide < 0 ? 64 : 0) | (FF.endSide > 0 ? 128 : 0) : FF.startSide > 0 ? 32 : 16;
                      FF.block && (cF |= 256);
                      return cF
                    }(KF),
                    oF = this.cache.findWidget(AF, cF - FF, bF) || RI.of(AF, this.view, cF - FF, bF);
                  KF.block ? (KF.startSide > 0 && sF.addLineStartIfNotCovered(IF), sF.addBlockWidget(oF)) : (sF.ensureLine(IF), sF.addInlineWidget(oF, uF, iF))
                }
                IF = null
              } else IF = function(FF, cF) {
                let IF = cF.spec.attributes,
                  KF = cF.spec.class;
                if (!IF && !KF) return FF;
                FF || (FF = {
                  class: "cm-line"
                });
                IF && MF(IF, FF);
                KF && (FF.class += " " + KF);
                return FF
              }(IF, KF);
              cF > FF && this.text.skip(cF - FF)
            },
            span: (FF, cF, KF, AF) => {
              for (let uF = FF; uF < cF;) {
                let iF = this.text.next(Math.min(512, cF - uF));
                null == iF ? (sF.addLineStartIfNotCovered(IF), sF.addBreak(), uF++) : (sF.ensureLine(IF), sF.addText(iF, KF, uF == FF ? AF : KF.length), uF += iF.length), IF = null
              }
            }
          });
        sF.addLineStartIfNotCovered(IF), this.openWidget = uF > AF, this.openMarks = uF
      }
      forward(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        cF - FF <= 10 ? this.old.advance(cF - FF, IF, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(cF - FF - 10, -1), this.old.advance(5, IF, this.reuseWalker))
      }
      getCompositionContext(FF) {
        let cF = [],
          IF = null;
        for (let KF = FF.parentNode;; KF = KF.parentNode) {
          let FF = kI.get(KF);
          if (KF == this.view.contentDOM) break;
          FF instanceof VI ? cF.push(FF) : (null === FF || void 0 === FF ? void 0 : FF.isLine()) ? IF = FF : FF instanceof BI || ("DIV" != KF.nodeName || IF || KF == this.view.contentDOM ? IF || cF.push(VI.of(new PF({
            tagName: KF.nodeName.toLowerCase(),
            attributes: CF(KF)
          }), KF)) : IF = new JI(KF, qI))
        }
        return {
          line: IF,
          marks: cF
        }
      }
    }

    function aI(FF, cF) {
      let IF = FF => {
        for (let KF of FF.children)
          if ((cF ? KF.isText() : KF.length) || IF(KF)) return !0;
        return !1
      };
      return IF(FF)
    }
    const qI = {
      class: "cm-line"
    };

    function PI(FF) {
      let cF = kI.get(FF);
      return cF && cF.setDOM(FF.cloneNode()), FF
    }
    class TI extends xF {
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
    TI.inline = new TI("span"), TI.block = new TI("div");
    const dI = new class extends xF {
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
    class XI {
      constructor(FF) {
        this.view = FF, this.dK = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = qF.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidthTo = 0, this.impreciseAnchor = null, this.impreciseHead = null, this.forceSelection = !1, this.lastUpdate = Date.now(), this.updateDeco(), this.tile = new zI(FF, FF.contentDOM), this.updateInner([new oI(0, 0, 0, FF.state.doc.length)], null)
      }
      update(FF) {
        var cF;
        let IF = FF.changedRanges;
        this.minWidth > 0 && IF.length && (IF.every((FF => {
          let {
            fromA: cF,
            toA: IF
          } = FF;
          return IF < this.minWidthFrom || cF > this.minWidthTo
        })) ? (this.minWidthFrom = FF.changes.mapPos(this.minWidthFrom, 1), this.minWidthTo = FF.changes.mapPos(this.minWidthTo, 1)) : this.minWidth = this.minWidthFrom = this.minWidthTo = 0), this.updateEditContextFormatting(FF);
        let sF = -1;
        this.view.inputState.composing >= 0 && !this.view.observer.editContext && ((null === (cF = this.domChanged) || void 0 === cF ? void 0 : cF.newSel) ? sF = this.domChanged.newSel.head : function(FF, cF) {
          let IF = !1;
          cF && FF.iterChangedRanges(((FF, KF) => {
            FF < cF.to && KF > cF.from && (IF = !0)
          }));
          return IF
        }(FF.changes, this.hasComposition) || FF.selectionSet || (sF = FF.state.selection.main.head));
        let AF = sF > -1 ? function(FF, cF, IF) {
          let KF = lI(FF, IF);
          if (!KF) return null;
          let {
            node: sF,
            from: AF,
            to: uF
          } = KF, iF = sF.nodeValue;
          if (/[\n\r]/.test(iF)) return null;
          if (FF.state.doc.sliceString(KF.from, KF.to) != iF) return null;
          let bF = cF.invertedDesc;
          return {
            range: new oI(bF.mapPos(AF), bF.mapPos(uF), AF, uF),
            text: sF
          }
        }(this.view, FF.changes, sF) : null;
        if (this.domChanged = null, this.hasComposition) {
          let {
            from: cF,
            to: KF
          } = this.hasComposition;
          IF = new oI(cF, KF, FF.changes.mapPos(cF, -1), FF.changes.mapPos(KF, 1)).addToSet(IF.slice())
        }
        this.hasComposition = AF ? {
          from: AF.range.fromB,
          to: AF.range.toB
        } : null, (fF.ie || fF.chrome) && !AF && FF && FF.state.doc.lines != FF.startState.doc.lines && (this.forceSelection = !0);
        let uF = this.dK,
          iF = this.blockWrappers;
        this.updateDeco();
        let bF = function(FF, cF, IF) {
          let sF = new HI;
          return KF.w.compare(FF, cF, IF, sF), sF.changes
        }(uF, this.dK, FF.changes);
        bF.length && (IF = oI.extendWithRanges(IF, bF));
        let oF = function(FF, cF, IF) {
          let sF = new OI;
          return KF.w.compare(FF, cF, IF, sF), sF.changes
        }(iF, this.blockWrappers, FF.changes);
        return oF.length && (IF = oI.extendWithRanges(IF, oF)), AF && !IF.some((FF => FF.fromA <= AF.range.fromA && FF.toA >= AF.range.toA)) && (IF = AF.range.addToSet(IF.slice())), !(2 & this.tile.flags && 0 == IF.length) && (this.updateInner(IF, AF), FF.transactions.length && (this.lastUpdate = Date.now()), !0)
      }
      updateInner(FF, cF) {
        this.view.viewState.mustMeasureContent = !0;
        let {
          observer: IF
        } = this.view;
        IF.ignore((() => {
          if (cF || FF.length) {
            let IF = this.tile,
              KF = new xI(this.view, IF, this.blockWrappers, this.dK, this.dynamicDecorationMap);
            cF && kI.get(cF.text) && KF.cache.reused.set(kI.get(cF.text), 2), this.tile = KF.run(FF, cF), yI(IF, KF.cache.reused)
          }
          this.tile.dom.style.height = this.view.viewState.contentHeight / this.view.scaleY + "px", this.tile.dom.style.flexBasis = this.minWidth ? this.minWidth + "px" : "";
          let KF = fF.chrome || fF.ios ? {
            node: IF.selectionRange.focusNode,
            written: !1
          } : void 0;
          this.tile.sync(KF), !KF || !KF.written && IF.selectionRange.focusNode == KF.node && this.tile.dom.contains(KF.node) || (this.forceSelection = !0), this.tile.dom.style.height = ""
        }));
        let KF = [];
        if (this.view.viewport.from || this.view.viewport.to < this.view.state.doc.length)
          for (let sF of this.tile.children) sF.isWidget() && sF.widget instanceof UI && KF.push(sF.dom);
        IF.updateGaps(KF)
      }
      updateEditContextFormatting(FF) {
        this.editContextFormatting = this.editContextFormatting.map(FF.changes);
        for (let cF of FF.transactions)
          for (let FF of cF.effects) FF.is(nc) && (this.editContextFormatting = FF.value)
      }
      updateSelection() {
        let FF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this.view.observer.selectionRange.focusNode || this.view.observer.readSelectionRange();
        let {
          dom: cF
        } = this.tile, IF = this.view.root.activeElement, KF = IF == cF, sF = !KF && !(this.view.state.facet(jc) || cF.tabIndex > -1) && UF(cF, this.view.observer.selectionRange) && !(IF && cF.contains(IF));
        if (!(KF || FF || sF)) return;
        let AF = this.forceSelection;
        this.forceSelection = !1;
        let uF, iF, bF = this.view.state.selection.main;
        if (bF.empty ? iF = uF = this.inlineDOMNearPos(bF.anchor, bF.assoc || 1) : (iF = this.inlineDOMNearPos(bF.head, bF.head == bF.from ? 1 : -1), uF = this.inlineDOMNearPos(bF.anchor, bF.anchor == bF.from ? 1 : -1)), fF.gecko && bF.empty && !this.hasComposition && (1 == (oF = uF).node.nodeType && oF.node.firstChild && (0 == oF.offset || "false" == oF.node.childNodes[oF.offset - 1].contentEditable) && (oF.offset == oF.node.childNodes.length || "false" == oF.node.childNodes[oF.offset].contentEditable))) {
          let FF = document.createTextNode("");
          this.view.observer.ignore((() => uF.node.insertBefore(FF, uF.node.childNodes[uF.offset] || null))), uF = iF = new bc(FF, 0), AF = !0
        }
        var oF;
        let rF = this.view.observer.selectionRange;
        !AF && rF.focusNode && (mF(uF.node, uF.offset, rF.anchorNode, rF.anchorOffset) && mF(iF.node, iF.offset, rF.focusNode, rF.focusOffset) || this.suppressWidgetCursorChange(rF, bF)) || (this.view.observer.ignore((() => {
          fF.android && fF.chrome && cF.contains(rF.focusNode) && function(FF, cF) {
            for (let IF = FF; IF && IF != cF; IF = IF.assignedSlot || IF.parentNode)
              if (1 == IF.nodeType && "false" == IF.contentEditable) return !0;
            return !1
          }(rF.focusNode, cF) && (cF.blur(), cF.focus({
            preventScroll: !0
          }));
          let FF = HF(this.view.root);
          if (FF)
            if (bF.empty) {
              if (fF.gecko) {
                let FF = (KF = uF.node, AF = uF.offset, 1 != KF.nodeType ? 0 : (AF && "false" == KF.childNodes[AF - 1].contentEditable ? 1 : 0) | (AF < KF.childNodes.length && "false" == KF.childNodes[AF].contentEditable ? 2 : 0));
                if (FF && 3 != FF) {
                  let cF = (1 == FF ? uc : ic)(uF.node, uF.offset);
                  cF && (uF = new bc(cF.node, cF.offset))
                }
              }
              FF.collapse(uF.node, uF.offset), null != bF.bidiLevel && void 0 !== FF.caretBidiLevel && (FF.caretBidiLevel = bF.bidiLevel)
            } else if (FF.extend) {
            FF.collapse(uF.node, uF.offset);
            try {
              FF.extend(iF.node, iF.offset)
            } catch (oF) {}
          } else {
            let cF = document.createRange();
            bF.anchor > bF.head && ([uF, iF] = [iF, uF]), cF.setEnd(iF.node, iF.offset), cF.setStart(uF.node, uF.offset), FF.removeAllRanges(), FF.addRange(cF)
          } else;
          var KF, AF;
          sF && this.view.root.activeElement == cF && (cF.blur(), IF && IF.focus())
        })), this.view.observer.setSelectionRange(uF, iF)), this.impreciseAnchor = uF.precise ? null : new bc(rF.anchorNode, rF.anchorOffset), this.impreciseHead = iF.precise ? null : new bc(rF.focusNode, rF.focusOffset)
      }
      suppressWidgetCursorChange(FF, cF) {
        return this.hasComposition && cF.empty && mF(FF.focusNode, FF.focusOffset, FF.anchorNode, FF.anchorOffset) && this.posFromDOM(FF.focusNode, FF.focusOffset) == cF.head
      }
      enforceCursorAssoc() {
        if (this.hasComposition) return;
        let {
          view: FF
        } = this, cF = FF.state.selection.main, IF = HF(FF.root), {
          anchorNode: KF,
          anchorOffset: sF
        } = FF.observer.selectionRange;
        if (!IF || !cF.empty || !cF.assoc || !IF.modify) return;
        let AF = this.lineAt(cF.head, cF.assoc);
        if (!AF) return;
        let uF = AF.posAtStart;
        if (cF.head == uF || cF.head == uF + AF.length) return;
        let iF = this.coordsAt(cF.head, -1),
          bF = this.coordsAt(cF.head, 1);
        if (!iF || !bF || iF.bottom > bF.top) return;
        let oF = this.domAtPos(cF.head + cF.assoc, cF.assoc);
        IF.collapse(oF.node, oF.offset), IF.modify("move", cF.assoc < 0 ? "forward" : "backward", "lineboundary"), FF.observer.readSelectionRange();
        let rF = FF.observer.selectionRange;
        FF.docView.posFromDOM(rF.anchorNode, rF.anchorOffset) != cF.from && IF.collapse(KF, sF)
      }
      posFromDOM(FF, cF) {
        let IF = this.tile.nearest(FF);
        if (!IF) return 2 & this.tile.dom.compareDocumentPosition(FF) ? 0 : this.view.state.doc.length;
        let KF = IF.posAtStart;
        if (!IF.isComposite()) return IF.isText() ? FF == IF.dom ? KF + cF : KF + (cF ? IF.length : 0) : KF;
        {
          let sF;
          if (FF == IF.dom) sF = IF.dom.childNodes[cF];
          else {
            let KF = 0 == NF(FF) ? 0 : 0 == cF ? -1 : 1;
            for (;;) {
              let cF = FF.parentNode;
              if (cF == IF.dom) break;
              0 == KF && cF.firstChild != cF.lastChild && (KF = FF == cF.firstChild ? -1 : 1), FF = cF
            }
            sF = KF < 0 ? FF : FF.nextSibling
          }
          if (sF == IF.dom.firstChild) return KF;
          for (; sF && !kI.get(sF);) sF = sF.nextSibling;
          if (!sF) return KF + IF.length;
          for (let FF = 0, cF = KF;; FF++) {
            let KF = IF.children[FF];
            if (KF.dom == sF) return cF;
            cF += KF.length + KF.breakAfter
          }
        }
      }
      domAtPos(FF, cF) {
        let {
          tile: IF,
          offset: KF
        } = this.tile.resolveBlock(FF, cF);
        return IF.isWidget() ? IF.domPosFor(FF, cF) : IF.domIn(KF, cF)
      }
      inlineDOMNearPos(FF, cF) {
        let IF, KF, sF = -1,
          AF = !1,
          uF = -1,
          iF = !1;
        return this.tile.blockTiles(((cF, bF) => {
          if (cF.isWidget()) {
            if (32 & cF.flags && bF >= FF) return !0;
            16 & cF.flags && (AF = !0)
          } else {
            let oF = bF + cF.length;
            if (bF <= FF && (IF = cF, sF = FF - bF, AF = oF < FF), oF >= FF && !KF && (KF = cF, uF = FF - bF, iF = bF > FF), bF > FF && KF) return !0
          }
        })), IF || KF ? (AF && KF ? IF = null : iF && IF && (KF = null), IF && cF < 0 || !KF ? IF.domIn(sF, cF) : KF.domIn(uF, cF)) : this.domAtPos(FF, cF)
      }
      coordsAt(FF, cF) {
        let {
          tile: IF,
          offset: KF
        } = this.tile.resolveBlock(FF, cF);
        return IF.isWidget() ? IF.widget instanceof UI ? null : IF.coordsInWidget(KF, cF, !0) : IF.coordsIn(KF, cF)
      }
      lineAt(FF, cF) {
        let {
          tile: IF
        } = this.tile.resolveBlock(FF, cF);
        return IF.isLine() ? IF : null
      }
      coordsForChar(FF) {
        let {
          tile: cF,
          offset: IF
        } = this.tile.resolveBlock(FF, 1);
        if (!cF.isLine()) return null;
        return function FF(cF, IF) {
          if (cF.isComposite())
            for (let KF of cF.children) {
              if (KF.length >= IF) {
                let cF = FF(KF, IF);
                if (cF) return cF
              }
              if ((IF -= KF.length) < 0) break
            } else if (cF.isText() && IF < cF.length) {
              let FF = (0, KF.Y)(cF.text, IF);
              if (FF == IF) return null;
              let sF = Kc(cF.dom, IF, FF).getClientRects();
              for (let cF = 0; cF < sF.length; cF++) {
                let FF = sF[cF];
                if (cF == sF.length - 1 || FF.top < FF.bottom && FF.left < FF.right) return FF
              }
            } return null
        }(cF, IF)
      }
      measureVisibleLineHeights(FF) {
        let cF = [],
          {
            from: IF,
            to: KF
          } = FF,
          sF = this.view.contentDOM.clientWidth,
          AF = sF > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1,
          uF = -1,
          iF = this.view.textDirection == oc.LTR,
          bF = 0,
          oF = (FF, rF, GF) => {
            for (let kF = 0; kF < FF.children.length && !(rF > KF); kF++) {
              let KF = FF.children[kF],
                QF = rF + KF.length,
                YF = KF.dom.getBoundingClientRect(),
                {
                  height: zF
                } = YF;
              if (GF && !kF && (bF += YF.top - GF.top), KF instanceof BI) QF > IF && oF(KF, rF, YF);
              else if (rF >= IF && (bF > 0 && cF.push(-bF), cF.push(zF + bF), bF = 0, AF)) {
                let FF = KF.dom.lastChild,
                  cF = FF ? hF(FF) : [];
                if (cF.length) {
                  let FF = cF[cF.length - 1],
                    IF = iF ? FF.right - YF.left : YF.right - FF.left;
                  IF > uF && (uF = IF, this.minWidth = sF, this.minWidthFrom = rF, this.minWidthTo = QF)
                }
              }
              GF && kF == FF.children.length - 1 && (bF += GF.bottom - YF.bottom), rF = QF + KF.breakAfter
            }
          };
        return oF(this.tile, 0, null), cF
      }
      textDirectionAt(FF) {
        let {
          tile: cF
        } = this.tile.resolveBlock(FF, 1);
        return "rtl" == getComputedStyle(cF.dom).direction ? oc.RTL : oc.LTR
      }
      measureTextSize() {
        let FF = this.tile.blockTiles((FF => {
          if (FF.isLine() && FF.children.length && FF.length <= 20) {
            let cF, IF = 0;
            for (let KF of FF.children) {
              if (!KF.isText() || /[^ -~]/.test(KF.text)) return;
              let FF = hF(KF.dom);
              if (1 != FF.length) return;
              IF += FF[0].width, cF = FF[0].height
            }
            if (IF) return {
              lineHeight: FF.dom.getBoundingClientRect().height,
              charWidth: IF / FF.length,
              textHeight: cF
            }
          }
        }));
        if (FF) return FF;
        let cF, IF, KF, sF = document.createElement("div");
        return sF.className = "cm-line", sF.style.width = "99999px", sF.style.position = "absolute", sF.textContent = "abc def ghi jkl mno pqr stu", this.view.observer.ignore((() => {
          this.tile.dom.appendChild(sF);
          let FF = hF(sF.firstChild)[0];
          cF = sF.getBoundingClientRect().height, IF = FF && FF.width ? FF.width / 27 : 7, KF = FF && FF.height ? FF.height : cF, sF.remove()
        })), {
          lineHeight: cF,
          charWidth: IF,
          textHeight: KF
        }
      }
      computeBlockGapDeco() {
        let FF = [],
          cF = this.view.viewState;
        for (let IF = 0, KF = 0;; KF++) {
          let sF = KF == cF.viewports.length ? null : cF.viewports[KF],
            AF = sF ? sF.from - 1 : this.view.state.doc.length;
          if (AF > IF) {
            let KF = (cF.lineBlockAt(AF).bottom - cF.lineBlockAt(IF).top) / this.view.scaleY;
            FF.push(qF.replace({
              widget: new UI(KF),
              block: !0,
              inclusive: !0,
              isBlockGap: !0
            }).range(IF, AF))
          }
          if (!sF) break;
          IF = sF.to + 1
        }
        return qF.set(FF)
      }
      updateDeco() {
        let FF = 1,
          cF = this.view.state.facet(FI).map((cF => (this.dynamicDecorationMap[FF++] = "function" == typeof cF) ? cF(this.view) : cF)),
          IF = !1,
          sF = this.view.state.facet(II).map(((FF, cF) => {
            let KF = "function" == typeof FF;
            return KF && (IF = !0), KF ? FF(this.view) : FF
          }));
        for (sF.length && (this.dynamicDecorationMap[FF++] = IF, cF.push(KF.w.join(sF))), this.dK = [this.editContextFormatting, ...cF, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco]; FF < this.dK.length;) this.dynamicDecorationMap[FF++] = !1;
        this.blockWrappers = this.view.state.facet(cI).map((FF => "function" == typeof FF ? FF(this.view) : FF))
      }
      scrollIntoView(FF) {
        var cF;
        if (FF.isSnapshot) {
          let cF = this.view.viewState.lineBlockAt(FF.range.head);
          return this.view.scrollDOM.scrollTop = cF.top - FF.yMargin, void(this.view.scrollDOM.scrollLeft = FF.xMargin)
        }
        for (let rF of this.view.state.facet(Uc)) try {
          if (rF(this.view, FF.range, FF)) return !0
        } catch (oF) {
          Zc(this.view.state, oF, "scroll handler")
        }
        let IF, {
            range: KF
          } = FF,
          sF = this.coordsAt(KF.head, null !== (cF = KF.assoc) && void 0 !== cF ? cF : KF.empty ? 0 : KF.head > KF.anchor ? -1 : 1);
        if (!sF) return;
        !KF.empty && (IF = this.coordsAt(KF.anchor, KF.anchor > KF.head ? -1 : 1)) && (sF = {
          left: Math.min(sF.left, IF.left),
          top: Math.min(sF.top, IF.top),
          right: Math.max(sF.right, IF.right),
          bottom: Math.max(sF.bottom, IF.bottom)
        });
        let AF = iI(this.view),
          uF = {
            left: sF.left - AF.left,
            top: sF.top - AF.top,
            right: sF.right + AF.right,
            bottom: sF.bottom + AF.bottom
          },
          {
            offsetWidth: iF,
            offsetHeight: bF
          } = this.view.scrollDOM;
        if (function(FF, cF, IF, KF, sF, AF, uF, iF) {
            let bF = FF.ownerDocument,
              oF = bF.defaultView || window;
            for (let rF = FF, GF = !1; rF && !GF;)
              if (1 == rF.nodeType) {
                let FF, kF = rF == bF.body,
                  QF = 1,
                  YF = 1;
                if (kF) FF = EF(oF);
                else {
                  if (/^(fixed|sticky)$/.test(getComputedStyle(rF).position) && (GF = !0), rF.scrollHeight <= rF.clientHeight && rF.scrollWidth <= rF.clientWidth) {
                    rF = rF.assignedSlot || rF.parentNode;
                    continue
                  }
                  let cF = rF.getBoundingClientRect();
                  ({
                    scaleX: QF,
                    scaleY: YF
                  } = gF(rF, cF)), FF = {
                    left: cF.left,
                    right: cF.left + rF.clientWidth * QF,
                    top: cF.top,
                    bottom: cF.top + rF.clientHeight * YF
                  }
                }
                let zF = 0,
                  BF = 0;
                if ("nearest" == sF) cF.top < FF.top + uF ? (BF = cF.top - (FF.top + uF), IF > 0 && cF.bottom > FF.bottom + BF && (BF = cF.bottom - FF.bottom + uF)) : cF.bottom > FF.bottom - uF && (BF = cF.bottom - FF.bottom + uF, IF < 0 && cF.top - BF < FF.top && (BF = cF.top - (FF.top + uF)));
                else {
                  let KF = cF.bottom - cF.top,
                    AF = FF.bottom - FF.top;
                  BF = ("center" == sF && KF <= AF ? cF.top + KF / 2 - AF / 2 : "start" == sF || "center" == sF && IF < 0 ? cF.top - uF : cF.bottom - AF + uF) - FF.top
                }
                if ("nearest" == KF ? cF.left < FF.left + AF ? (zF = cF.left - (FF.left + AF), IF > 0 && cF.right > FF.right + zF && (zF = cF.right - FF.right + AF)) : cF.right > FF.right - AF && (zF = cF.right - FF.right + AF, IF < 0 && cF.left < FF.left + zF && (zF = cF.left - (FF.left + AF))) : zF = ("center" == KF ? cF.left + (cF.right - cF.left) / 2 - (FF.right - FF.left) / 2 : "start" == KF == iF ? cF.left - AF : cF.right - (FF.right - FF.left) + AF) - FF.left, zF || BF)
                  if (kF) oF.scrollBy(zF, BF);
                  else {
                    let FF = 0,
                      IF = 0;
                    if (BF) {
                      let FF = rF.scrollTop;
                      rF.scrollTop += BF / YF, IF = (rF.scrollTop - FF) * YF
                    }
                    if (zF) {
                      let cF = rF.scrollLeft;
                      rF.scrollLeft += zF / QF, FF = (rF.scrollLeft - cF) * QF
                    }
                    cF = {
                      left: cF.left - FF,
                      top: cF.top - IF,
                      right: cF.right - FF,
                      bottom: cF.bottom - IF
                    }, FF && Math.abs(FF - zF) < 1 && (KF = "nearest"), IF && Math.abs(IF - BF) < 1 && (sF = "nearest")
                  } if (kF) break;
                (cF.top < FF.top || cF.bottom > FF.bottom || cF.left < FF.left || cF.right > FF.right) && (cF = {
                  left: Math.max(cF.left, FF.left),
                  right: Math.min(cF.right, FF.right),
                  top: Math.max(cF.top, FF.top),
                  bottom: Math.min(cF.bottom, FF.bottom)
                }), rF = rF.assignedSlot || rF.parentNode
              } else {
                if (11 != rF.nodeType) break;
                rF = rF.host
              }
          }(this.view.scrollDOM, uF, KF.head < KF.anchor ? -1 : 1, FF.x, FF.y, Math.max(Math.min(FF.xMargin, iF), -iF), Math.max(Math.min(FF.yMargin, bF), -bF), this.view.textDirection == oc.LTR), window.visualViewport && window.innerHeight - window.visualViewport.height > 1 && (sF.top > window.pageYOffset + window.visualViewport.offsetTop + window.visualViewport.height || sF.bottom < window.pageYOffset + window.visualViewport.offsetTop)) {
          let FF = this.view.docView.lineAt(KF.head, 1);
          FF && FF.dom.scrollIntoView({
            block: "nearest"
          })
        }
      }
      lineHasWidget(FF) {
        let cF = FF => FF.isWidget() || FF.children.some(cF);
        return cF(this.tile.resolveBlock(FF, 1).tile)
      }
      destroy() {
        yI(this.tile)
      }
    }

    function yI(FF, cF) {
      let IF = null === cF || void 0 === cF ? void 0 : cF.get(FF);
      if (1 != IF) {
        null == IF && FF.destroy();
        for (let IF of FF.children) yI(IF, cF)
      }
    }

    function lI(FF, cF) {
      let IF = FF.observer.selectionRange;
      if (!IF.focusNode) return null;
      let KF = uc(IF.focusNode, IF.focusOffset),
        sF = ic(IF.focusNode, IF.focusOffset),
        AF = KF || sF;
      if (sF && KF && sF.node != KF.node) {
        let cF = kI.get(sF.node);
        if (!cF || cF.isText() && cF.text != sF.node.nodeValue) AF = sF;
        else if (FF.docView.lastCompositionAfterCursor) {
          let FF = kI.get(KF.node);
          !FF || FF.isText() && FF.text != KF.node.nodeValue || (AF = sF)
        }
      }
      if (FF.docView.lastCompositionAfterCursor = AF != KF, !AF) return null;
      let uF = cF - AF.offset;
      return {
        from: uF,
        to: uF + AF.node.nodeValue.length,
        node: AF.node
      }
    }
    let HI = class {
      constructor() {
        this.changes = []
      }
      compareRange(FF, cF) {
        yF(FF, cF, this.changes)
      }
      comparePoint(FF, cF) {
        yF(FF, cF, this.changes)
      }
      boundChange(FF) {
        yF(FF, FF, this.changes)
      }
    };
    class OI {
      constructor() {
        this.changes = []
      }
      compareRange(FF, cF) {
        yF(FF, cF, this.changes)
      }
      comparePoint() {}
      boundChange(FF) {
        yF(FF, FF, this.changes)
      }
    }
    class UI extends xF {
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

    function hI(FF, cF, IF) {
      let KF = FF.lineBlockAt(cF);
      if (Array.isArray(KF.type)) {
        let FF;
        for (let sF of KF.type) {
          if (sF.from > cF) break;
          if (!(sF.to < cF)) {
            if (sF.from < cF && sF.to > cF) return sF;
            FF && (sF.type != aF.Text || FF.type == sF.type && !(IF < 0 ? sF.from < cF : sF.to > cF)) || (FF = sF)
          }
        }
        return FF || KF
      }
      return KF
    }

    function mI(FF, cF, IF, KF) {
      let sF = FF.state.doc.lineAt(cF.head),
        AF = FF.bidiSpans(sF),
        uF = FF.textDirectionAt(sF.from);
      for (let iF = cF, bF = null;;) {
        let cF = Lc(sF, AF, uF, iF, IF),
          oF = Dc;
        if (!cF) {
          if (sF.number == (IF ? FF.state.doc.lines : 1)) return iF;
          oF = "\n", sF = FF.state.doc.line(sF.number + (IF ? 1 : -1)), AF = FF.bidiSpans(sF), cF = FF.visualLineSide(sF, !IF)
        }
        if (bF) {
          if (!bF(oF)) return iF
        } else {
          if (!KF) return cF;
          bF = KF(oF)
        }
        iF = cF
      }
    }

    function nI(FF, cF, IF) {
      for (;;) {
        let KF = 0;
        for (let sF of FF) sF.between(cF - 1, cF + 1, ((FF, sF, AF) => {
          if (cF > FF && cF < sF) {
            let AF = KF || IF || (cF - FF < sF - cF ? -1 : 1);
            cF = AF < 0 ? FF : sF, KF = AF
          }
        }));
        if (!KF) return cF
      }
    }

    function ZI(FF, cF) {
      let IF = null;
      for (let sF = 0; sF < cF.xB.length; sF++) {
        let AF = cF.xB[sF],
          uF = null;
        if (AF.empty) {
          let cF = nI(FF, AF.from, 0);
          cF != AF.from && (uF = KF.j.cursor(cF, -1))
        } else {
          let cF = nI(FF, AF.from, -1),
            IF = nI(FF, AF.to, 1);
          cF == AF.from && IF == AF.to || (uF = KF.j.range(AF.from == AF.anchor ? cF : IF, AF.from == AF.head ? cF : IF))
        }
        uF && (IF || (IF = cF.xB.slice()), IF[sF] = uF)
      }
      return IF ? KF.j.create(IF, cF.mainIndex) : cF
    }

    function jI(FF, cF, IF) {
      let sF = nI(FF.state.facet(KI).map((cF => cF(FF))), IF.from, cF.head > IF.from ? -1 : 1);
      return sF == IF.from ? IF : KF.j.cursor(sF, sF < IF.from ? 1 : -1)
    }
    class NI {
      constructor(FF, cF) {
        this.pos = FF, this.assoc = cF
      }
    }

    function wI(FF, cF, IF, sF) {
      let AF, uF = FF.contentDOM.getBoundingClientRect(),
        iF = uF.top + FF.viewState.paddingTop,
        {
          x: bF,
          y: oF
        } = cF,
        rF = oF - iF;
      for (;;) {
        if (rF < 0) return new NI(0, 1);
        if (rF > FF.viewState.docHeight) return new NI(FF.state.doc.length, -1);
        if (AF = FF.elementAtHeight(rF), null == sF) break;
        if (AF.type == aF.Text) {
          if (sF < 0 ? AF.to < FF.viewport.from : AF.from > FF.viewport.to) break;
          let cF = FF.docView.coordsAt(sF < 0 ? AF.from : AF.to, sF > 0 ? -1 : 1);
          if (cF && (sF < 0 ? cF.top <= rF + iF : cF.bottom >= rF + iF)) break
        }
        let cF = FF.viewState.heightOracle.textHeight / 2;
        rF = sF > 0 ? AF.bottom + cF : AF.top - cF
      }
      if (FF.viewport.from >= AF.to || FF.viewport.to <= AF.from) {
        if (IF) return null;
        if (AF.type == aF.Text) {
          let cF = function(FF, cF, IF, sF, AF) {
            let uF = Math.round((sF - cF.left) * FF.defaultCharacterWidth);
            if (FF.lineWrapping && IF.height > 1.5 * FF.defaultLineHeight) {
              let cF = FF.viewState.heightOracle.textHeight;
              uF += Math.floor((AF - IF.top - .5 * (FF.defaultLineHeight - cF)) / cF) * FF.viewState.heightOracle.lineLength
            }
            let iF = FF.state.sliceDoc(IF.from, IF.to);
            return IF.from + (0, KF._)(iF, uF, FF.state.tabSize)
          }(FF, uF, AF, bF, oF);
          return new NI(cF, cF == AF.from ? 1 : -1)
        }
      }
      if (AF.type != aF.Text) return rF < (AF.top + AF.bottom) / 2 ? new NI(AF.from, 1) : new NI(AF.to, -1);
      let GF = FF.docView.lineAt(AF.from, 2);
      return GF && GF.length == AF.length || (GF = FF.docView.lineAt(AF.from, -2)), new EI(FF, bF, oF, FF.textDirectionAt(AF.from)).scanTile(GF, AF.from)
    }
    class EI {
      constructor(FF, cF, IF, KF) {
        this.view = FF, this.x = cF, this.y = IF, this.baseDir = KF, this.line = null, this.spans = null
      }
      bidiSpansAt(FF) {
        return (!this.line || this.line.from > FF || this.line.to < FF) && (this.line = this.view.state.doc.lineAt(FF), this.spans = this.view.bidiSpans(this.line)), this
      }
      baseDirAt(FF, cF) {
        let {
          line: IF,
          spans: KF
        } = this.bidiSpansAt(FF);
        return KF[Vc.find(KF, FF - IF.from, -1, cF)].level == this.baseDir
      }
      dirAt(FF, cF) {
        let {
          line: IF,
          spans: KF
        } = this.bidiSpansAt(FF);
        return KF[Vc.find(KF, FF - IF.from, -1, cF)].dir
      }
      bidiIn(FF, cF) {
        let {
          spans: IF,
          line: KF
        } = this.bidiSpansAt(FF);
        return IF.length > 1 || IF.length && (IF[0].level != this.baseDir || IF[0].to + KF.from < cF)
      }
      scan(FF, cF) {
        let IF, KF, sF, AF = 0,
          uF = FF.length - 1,
          iF = new Set,
          bF = this.bidiIn(FF[0], FF[uF]),
          oF = -1,
          rF = 1e9;
        FF: for (; AF < uF;) {
          let GF = uF - AF,
            kF = AF + uF >> 1;
          cF: if (iF.has(kF)) {
            let FF = AF + Math.floor(Math.random() * GF);
            for (let cF = 0; cF < GF; cF++) {
              if (!iF.has(FF)) {
                kF = FF;
                break cF
              }
              FF++, FF == uF && (FF = AF)
            }
            break FF
          } iF.add(kF);
          let QF = cF(kF);
          if (QF)
            for (let cF = 0; cF < QF.length; cF++) {
              let iF = QF[cF],
                GF = 0;
              if (!(0 == iF.width && QF.length > 1)) {
                if (iF.bottom < this.y)(!IF || IF.bottom < iF.bottom) && (IF = iF), GF = 1;
                else if (iF.top > this.y)(!KF || KF.top > iF.top) && (KF = iF), GF = -1;
                else {
                  let FF = iF.left > this.x ? this.x - iF.left : iF.right < this.x ? this.x - iF.right : 0,
                    cF = Math.abs(FF);
                  cF < rF && (oF = kF, rF = cF, sF = iF), FF && (GF = FF < 0 == (this.baseDir == oc.LTR) ? -1 : 1)
                } - 1 != GF || bF && !this.baseDirAt(FF[kF], 1) ? 1 != GF || bF && !this.baseDirAt(FF[kF + 1], -1) || (AF = kF + 1) : uF = kF
              }
            }
        }
        if (!sF) {
          let sF = IF && (!KF || this.y - IF.bottom < KF.top - this.y) ? IF : KF;
          return this.y = (sF.top + sF.bottom) / 2, this.scan(FF, cF)
        }
        if (rF) {
          if (IF && IF.bottom > sF.top) return this.y = IF.bottom - 1, this.scan(FF, cF);
          if (KF && KF.top < sF.bottom) return this.y = KF.top + 1, this.scan(FF, cF)
        }
        let GF = (bF ? this.dirAt(FF[oF], 1) : this.baseDir) == oc.LTR;
        return {
          i: oF,
          after: this.x > (sF.left + sF.right) / 2 == GF
        }
      }
      scanText(FF, cF) {
        let IF = [];
        for (let AF = 0; AF < FF.length; AF = (0, KF.Y)(FF.text, AF)) IF.push(cF + AF);
        IF.push(cF + FF.length);
        let sF = this.scan(IF, (KF => {
          let sF = IF[KF] - cF,
            AF = IF[KF + 1] - cF;
          return Kc(FF.dom, sF, AF).getClientRects()
        }));
        return sF.after ? new NI(IF[sF.i + 1], -1) : new NI(IF[sF.i], 1)
      }
      scanTile(FF, cF) {
        if (!FF.length) return new NI(cF, 1);
        if (1 == FF.children.length) {
          let IF = FF.children[0];
          if (IF.isText()) return this.scanText(IF, cF);
          if (IF.isComposite()) return this.scanTile(IF, cF)
        }
        let IF = [cF];
        for (let uF = 0, iF = cF; uF < FF.children.length; uF++) IF.push(iF += FF.children[uF].length);
        let KF = this.scan(IF, (cF => {
            let IF = FF.children[cF];
            return 48 & IF.flags ? null : (1 == IF.dom.nodeType ? IF.dom : Kc(IF.dom, 0, IF.length)).getClientRects()
          })),
          sF = FF.children[KF.i],
          AF = IF[KF.i];
        return sF.isText() ? this.scanText(sF, AF) : sF.isComposite() ? this.scanTile(sF, AF) : KF.after ? new NI(IF[KF.i + 1], -1) : new NI(AF, 1)
      }
    }
    const gI = "\uffff";
    class WI {
      constructor(FF, cF) {
        this.points = FF, this.view = cF, this.text = "", this.lineSeparator = cF.state.facet(KF.m.lineSeparator)
      }
      append(FF) {
        this.text += FF
      }
      lineBreak() {
        this.text += gI
      }
      readRange(FF, cF) {
        if (!FF) return this;
        let IF = FF.parentNode;
        for (let KF = FF;;) {
          this.findPointBefore(IF, KF);
          let FF = this.text.length;
          this.readNode(KF);
          let sF = kI.get(KF),
            AF = KF.nextSibling;
          if (AF == cF) {
            (null === sF || void 0 === sF ? void 0 : sF.breakAfter) && !AF && IF != this.view.contentDOM && this.lineBreak();
            break
          }
          let uF = kI.get(AF);
          (sF && uF ? sF.breakAfter : (sF ? sF.breakAfter : ZF(KF)) || ZF(AF) && ("BR" != KF.nodeName || (null === sF || void 0 === sF ? void 0 : sF.isWidget())) && this.text.length > FF) && !FK(AF, cF) && this.lineBreak(), KF = AF
        }
        return this.findPointBefore(IF, cF), this
      }
      readTextNode(FF) {
        let cF = FF.nodeValue;
        for (let IF of this.points) IF.node == FF && (IF.pos = this.text.length + Math.min(IF.offset, cF.length));
        for (let IF = 0, KF = this.lineSeparator ? null : /\r\n?|\n/g;;) {
          let sF, AF = -1,
            uF = 1;
          if (this.lineSeparator ? (AF = cF.indexOf(this.lineSeparator, IF), uF = this.lineSeparator.length) : (sF = KF.exec(cF)) && (AF = sF.index, uF = sF[0].length), this.append(cF.slice(IF, AF < 0 ? cF.length : AF)), AF < 0) break;
          if (this.lineBreak(), uF > 1)
            for (let cF of this.points) cF.node == FF && cF.pos > this.text.length && (cF.pos -= uF - 1);
          IF = AF + uF
        }
      }
      readNode(FF) {
        let cF = kI.get(FF),
          IF = cF && cF.overrideDOMText;
        if (null != IF) {
          this.findPointInside(FF, IF.length);
          for (let FF = IF.iter(); !FF.next().done;) FF.lineBreak ? this.lineBreak() : this.append(FF.value)
        } else 3 == FF.nodeType ? this.readTextNode(FF) : "BR" == FF.nodeName ? FF.nextSibling && this.lineBreak() : 1 == FF.nodeType && this.readRange(FF.firstChild, null)
      }
      findPointBefore(FF, cF) {
        for (let IF of this.points) IF.node == FF && FF.childNodes[IF.offset] == cF && (IF.pos = this.text.length)
      }
      findPointInside(FF, cF) {
        for (let IF of this.points)(3 == FF.nodeType ? IF.node == FF : FF.contains(IF.node)) && (IF.pos = this.text.length + (vI(FF, IF.node, IF.offset) ? cF : 0))
      }
    }

    function vI(FF, cF, IF) {
      for (;;) {
        if (!cF || IF < NF(cF)) return !1;
        if (cF == FF) return !0;
        IF = nF(cF) + 1, cF = cF.parentNode
      }
    }

    function FK(FF, cF) {
      let IF;
      for (; FF != cF && FF; FF = FF.nextSibling) {
        let cF = kI.get(FF);
        if (!(null === cF || void 0 === cF ? void 0 : cF.isWidget())) return !1;
        cF && (IF || (IF = [])).push(cF)
      }
      if (IF)
        for (let KF of IF) {
          let FF = KF.overrideDOMText;
          if (null === FF || void 0 === FF ? void 0 : FF.length) return !1
        }
      return !0
    }
    class cK {
      constructor(FF, cF) {
        this.node = FF, this.offset = cF, this.pos = -1
      }
    }
    class IK {
      constructor(FF, cF, IF, sF) {
        this.typeOver = sF, this.bounds = null, this.text = "", this.domChanged = cF > -1;
        let {
          impreciseHead: AF,
          impreciseAnchor: uF
        } = FF.docView, iF = FF.state.selection;
        if (FF.state.readOnly && cF > -1) this.newSel = null;
        else if (cF > -1 && (this.bounds = KK(FF.docView.tile, cF, IF, 0))) {
          let cF = AF || uF ? [] : function(FF) {
              let cF = [];
              if (FF.root.activeElement != FF.contentDOM) return cF;
              let {
                anchorNode: IF,
                anchorOffset: KF,
                focusNode: sF,
                focusOffset: AF
              } = FF.observer.selectionRange;
              IF && (cF.push(new cK(IF, KF)), sF == IF && AF == KF || cF.push(new cK(sF, AF)));
              return cF
            }(FF),
            IF = new WI(cF, FF);
          IF.readRange(this.bounds.startDOM, this.bounds.endDOM), this.text = IF.text, this.newSel = function(FF, cF) {
            if (0 == FF.length) return null;
            let IF = FF[0].pos,
              sF = 2 == FF.length ? FF[1].pos : IF;
            return IF > -1 && sF > -1 ? KF.j.single(IF + cF, sF + cF) : null
          }(cF, this.bounds.from)
        } else {
          let cF = FF.observer.selectionRange,
            IF = AF && AF.node == cF.focusNode && AF.offset == cF.focusOffset || !OF(FF.contentDOM, cF.focusNode) ? iF.main.head : FF.docView.posFromDOM(cF.focusNode, cF.focusOffset),
            sF = uF && uF.node == cF.anchorNode && uF.offset == cF.anchorOffset || !OF(FF.contentDOM, cF.anchorNode) ? iF.main.anchor : FF.docView.posFromDOM(cF.anchorNode, cF.anchorOffset),
            bF = FF.viewport;
          if ((fF.ios || fF.chrome) && iF.main.empty && IF != sF && (bF.from > 0 || bF.to < FF.state.doc.length)) {
            let cF = Math.min(IF, sF),
              KF = Math.max(IF, sF),
              AF = bF.from - cF,
              uF = bF.to - KF;
            0 != AF && 1 != AF && 0 != cF || 0 != uF && -1 != uF && KF != FF.state.doc.length || (IF = 0, sF = FF.state.doc.length)
          }
          if (FF.inputState.composing > -1 && iF.xB.length > 1) this.newSel = iF.replaceRange(KF.j.range(sF, IF));
          else if (FF.lineWrapping && sF == IF && (!iF.main.empty || iF.main.head != IF) && FF.inputState.lastTouchTime > Date.now() - 100) {
            let cF = FF.coordsAtPos(IF, -1),
              sF = 0;
            cF && (sF = FF.inputState.lastTouchY <= cF.bottom ? -1 : 1), this.newSel = KF.j.create([KF.j.cursor(IF, sF)])
          } else this.newSel = KF.j.single(sF, IF)
        }
      }
    }

    function KK(FF, cF, IF, KF) {
      if (FF.isComposite()) {
        let sF = -1,
          AF = -1,
          uF = -1,
          iF = -1;
        for (let bF = 0, oF = KF, rF = KF; bF < FF.children.length; bF++) {
          let KF = FF.children[bF],
            GF = oF + KF.length;
          if (oF < cF && GF > IF) return KK(KF, cF, IF, oF);
          if (GF >= cF && -1 == sF && (sF = bF, AF = oF), oF > IF && KF.dom.parentNode == FF.dom) {
            uF = bF, iF = rF;
            break
          }
          rF = GF, oF = GF + KF.breakAfter
        }
        return {
          from: AF,
          to: iF < 0 ? KF + FF.length : iF,
          startDOM: (sF ? FF.children[sF - 1].dom.nextSibling : null) || FF.dom.firstChild,
          endDOM: uF < FF.children.length && uF >= 0 ? FF.children[uF].dom : null
        }
      }
      return FF.isText() ? {
        from: KF,
        to: KF + FF.length,
        startDOM: FF.dom,
        endDOM: FF.dom.nextSibling
      } : null
    }

    function sK(FF, cF) {
      let IF, {
          newSel: sF
        } = cF,
        {
          state: AF
        } = FF,
        uF = AF.selection.main,
        iF = FF.inputState.lastKeyTime > Date.now() - 100 ? FF.inputState.lastKeyCode : -1;
      if (cF.bounds) {
        let {
          from: FF,
          to: sF
        } = cF.bounds, bF = uF.from, oF = null;
        (8 === iF || fF.android && cF.text.length < sF - FF) && (bF = uF.to, oF = "end");
        let rF, GF, kF = AF.doc.sliceString(FF, sF, gI);
        !uF.empty && uF.from >= FF && uF.to <= sF && (cF.typeOver || kF != cF.text) && kF.slice(0, uF.from - FF) == cF.text.slice(0, uF.from - FF) && kF.slice(uF.to - FF) == cF.text.slice(rF = cF.text.length - (kF.length - (uF.to - FF))) ? IF = {
          from: uF.from,
          to: uF.to,
          insert: KF.H.of(cF.text.slice(uF.from - FF, rF).split(gI))
        } : (GF = uK(kF, cF.text, bF - FF, oF)) && (fF.chrome && 13 == iF && GF.toB == GF.from + 2 && cF.text.slice(GF.from, GF.toB) == gI + gI && GF.toB--, IF = {
          from: FF + GF.from,
          to: FF + GF.toA,
          insert: KF.H.of(cF.text.slice(GF.from, GF.toB).split(gI))
        })
      } else sF && (!FF.hasFocus && AF.facet(jc) || iK(sF, uF)) && (sF = null);
      if (!IF && !sF) return !1;
      if ((fF.mac || fF.android) && IF && IF.from == IF.to && IF.from == uF.head - 1 && /^\. ?$/.test(IF.insert.toString()) && "off" == FF.contentDOM.getAttribute("autocorrect") ? (sF && 2 == IF.insert.length && (sF = KF.j.single(sF.main.anchor - 1, sF.main.head - 1)), IF = {
          from: IF.from,
          to: IF.to,
          insert: KF.H.of([IF.insert.toString().replace(".", " ")])
        }) : AF.doc.lineAt(uF.from).to < uF.to && FF.docView.lineHasWidget(uF.to) && FF.inputState.insertingTextAt > Date.now() - 50 ? IF = {
          from: uF.from,
          to: uF.to,
          insert: AF.toText(FF.inputState.insertingText)
        } : fF.chrome && IF && IF.from == IF.to && IF.from == uF.head && "\n " == IF.insert.toString() && FF.lineWrapping && (sF && (sF = KF.j.single(sF.main.anchor - 1, sF.main.head - 1)), IF = {
          from: uF.from,
          to: uF.to,
          insert: KF.H.of([" "])
        }), IF) return AK(FF, IF, sF, iF);
      if (sF && !iK(sF, uF)) {
        let cF = !1,
          IF = "select";
        return FF.inputState.lastSelectionTime > Date.now() - 50 && ("select" == FF.inputState.lastSelectionOrigin && (cF = !0), IF = FF.inputState.lastSelectionOrigin, "select.pointer" == IF && (sF = ZI(AF.facet(KI).map((cF => cF(FF))), sF))), FF.dispatch({
          selection: sF,
          scrollIntoView: cF,
          userEvent: IF
        }), !0
      }
      return !1
    }

    function AK(FF, cF, IF) {
      let sF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1;
      if (fF.ios && FF.inputState.flushIOSKey(cF)) return !0;
      let AF = FF.state.selection.main;
      if (fF.android && (cF.to == AF.to && (cF.from == AF.from || cF.from == AF.from - 1 && " " == FF.state.sliceDoc(cF.from, AF.from)) && 1 == cF.insert.length && 2 == cF.insert.lines && sc(FF.contentDOM, "Enter", 13) || (cF.from == AF.from - 1 && cF.to == AF.to && 0 == cF.insert.length || 8 == sF && cF.insert.length < cF.to - cF.from && cF.to > AF.head) && sc(FF.contentDOM, "Backspace", 8) || cF.from == AF.from && cF.to == AF.to + 1 && 0 == cF.insert.length && sc(FF.contentDOM, "Delete", 46))) return !0;
      let uF, iF = cF.insert.toString();
      FF.inputState.composing >= 0 && FF.inputState.composing++;
      let bF = () => uF || (uF = function(FF, cF, IF) {
        let sF, AF = FF.state,
          uF = AF.selection.main,
          iF = -1;
        if (cF.from == cF.to && cF.from < uF.from || cF.from > uF.to) {
          let IF = cF.from < uF.from ? -1 : 1,
            KF = IF < 0 ? uF.from : uF.to,
            sF = nI(AF.facet(KI).map((cF => cF(FF))), KF, IF);
          cF.from == sF && (iF = sF)
        }
        if (iF > -1) sF = {
          changes: cF,
          selection: KF.j.cursor(cF.from + cF.insert.length, -1)
        };
        else if (cF.from >= uF.from && cF.to <= uF.to && cF.to - cF.from >= (uF.to - uF.from) / 3 && (!IF || IF.main.empty && IF.main.from == cF.from + cF.insert.length) && FF.inputState.composing < 0) {
          let IF = uF.from < cF.from ? AF.sliceDoc(uF.from, cF.from) : "",
            KF = uF.to > cF.to ? AF.sliceDoc(cF.to, uF.to) : "";
          sF = AF.replaceSelection(FF.state.toText(IF + cF.insert.sliceString(0, void 0, FF.state.lineBreak) + KF))
        } else {
          let iF = AF.changes(cF),
            bF = IF && IF.main.to <= iF.newLength ? IF.main : void 0;
          if (AF.selection.xB.length > 1 && (FF.inputState.composing >= 0 || FF.inputState.compositionPendingChange) && cF.to <= uF.to + 10 && cF.to >= uF.to - 10) {
            let oF, rF = FF.state.sliceDoc(cF.from, cF.to),
              GF = IF && lI(FF, IF.main.head);
            if (GF) {
              let FF = cF.insert.length - (cF.to - cF.from);
              oF = {
                from: GF.from,
                to: GF.to - FF
              }
            } else oF = FF.state.doc.lineAt(uF.head);
            let kF = uF.to - cF.to;
            sF = AF.changeByRange((IF => {
              if (IF.from == uF.from && IF.to == uF.to) return {
                changes: iF,
                range: bF || IF.map(iF)
              };
              let sF = IF.to - kF,
                GF = sF - rF.length;
              if (FF.state.sliceDoc(GF, sF) != rF || sF >= oF.from && GF <= oF.to) return {
                range: IF
              };
              let QF = AF.changes({
                  from: GF,
                  to: sF,
                  insert: cF.insert
                }),
                YF = IF.to - uF.to;
              return {
                changes: QF,
                range: bF ? KF.j.range(Math.max(0, bF.anchor + YF), Math.max(0, bF.head + YF)) : IF.map(QF)
              }
            }))
          } else sF = {
            changes: iF,
            selection: bF && AF.selection.replaceRange(bF)
          }
        }
        let bF = "input.type";
        (FF.composing || FF.inputState.compositionPendingChange && FF.inputState.compositionEndedAt > Date.now() - 50) && (FF.inputState.compositionPendingChange = !1, bF += ".compose", FF.inputState.compositionFirstChange && (bF += ".start", FF.inputState.compositionFirstChange = !1));
        return AF.update(sF, {
          userEvent: bF,
          scrollIntoView: !0
        })
      }(FF, cF, IF));
      return FF.state.facet(dc).some((IF => IF(FF, cF.from, cF.to, iF, bF))) || FF.dispatch(bF()), !0
    }

    function uK(FF, cF, IF, KF) {
      let sF = Math.min(FF.length, cF.length),
        AF = 0;
      for (; AF < sF && FF.charCodeAt(AF) == cF.charCodeAt(AF);) AF++;
      if (AF == sF && FF.length == cF.length) return null;
      let uF = FF.length,
        iF = cF.length;
      for (; uF > 0 && iF > 0 && FF.charCodeAt(uF - 1) == cF.charCodeAt(iF - 1);) uF--, iF--;
      if ("end" == KF) {
        IF -= uF + Math.max(0, AF - Math.min(uF, iF)) - AF
      }
      if (uF < AF && FF.length < cF.length) {
        AF -= IF <= AF && IF >= uF ? AF - IF : 0, iF = AF + (iF - uF), uF = AF
      } else if (iF < AF) {
        AF -= IF <= AF && IF >= iF ? AF - IF : 0, uF = AF + (uF - iF), iF = AF
      }
      return {
        from: AF,
        toA: uF,
        toB: iF
      }
    }

    function iK(FF, cF) {
      return cF.head == FF.main.head && cF.anchor == FF.main.anchor
    }
    class bK {
      setSelectionOrigin(FF) {
        this.lastSelectionOrigin = FF, this.lastSelectionTime = Date.now()
      }
      constructor(FF) {
        this.view = FF, this.lastKeyCode = 0, this.lastKeyTime = 0, this.lastTouchTime = 0, this.lastTouchX = 0, this.lastTouchY = 0, this.lastFocusTime = 0, this.lastScrollTop = 0, this.lastScrollLeft = 0, this.lastWheelEvent = 0, this.pendingIOSKey = void 0, this.tabFocusMode = -1, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastContextMenu = 0, this.scrollHandlers = [], this.handlers = Object.create(null), this.composing = -1, this.compositionFirstChange = null, this.compositionEndedAt = 0, this.compositionPendingKey = !1, this.compositionPendingChange = !1, this.insertingText = "", this.insertingTextAt = 0, this.mouseSelection = null, this.draggedContent = null, this.handleEvent = this.handleEvent.bind(this), this.notifiedFocused = FF.hasFocus, fF.safari && FF.contentDOM.addEventListener("input", (() => null)), fF.gecko && function(FF) {
          PK.has(FF) || (PK.add(FF), FF.addEventListener("copy", (() => {})), FF.addEventListener("cut", (() => {})))
        }(FF.contentDOM.ownerDocument)
      }
      handleEvent(FF) {
        (function(FF, cF) {
          if (!cF.bubbles) return !0;
          if (cF.defaultPrevented) return !1;
          for (let IF, KF = cF.target; KF != FF.contentDOM; KF = KF.parentNode)
            if (!KF || 11 == KF.nodeType || (IF = kI.get(KF)) && IF.isWidget() && !IF.isHidden && IF.widget.ignoreEvent(cF)) return !1;
          return !0
        })(this.view, FF) && !this.ignoreDuringComposition(FF) && ("keydown" == FF.type && this.keydown(FF) || (0 != this.view.updateState ? Promise.resolve().then((() => this.runHandlers(FF.type, FF))) : this.runHandlers(FF.type, FF)))
      }
      runHandlers(FF, cF) {
        let IF = this.handlers[FF];
        if (IF) {
          for (let FF of IF.observers) FF(this.view, cF);
          for (let FF of IF.handlers) {
            if (cF.defaultPrevented) break;
            if (FF(this.view, cF)) {
              cF.preventDefault();
              break
            }
          }
        }
      }
      ensureHandlers(FF) {
        let cF = rK(FF),
          IF = this.handlers,
          KF = this.view.contentDOM;
        for (let sF in cF)
          if ("scroll" != sF) {
            let FF = !cF[sF].handlers.length,
              AF = IF[sF];
            AF && FF != !AF.handlers.length && (KF.removeEventListener(sF, this.handleEvent), AF = null), AF || KF.addEventListener(sF, this.handleEvent, {
              passive: FF
            })
          } for (let sF in IF) "scroll" == sF || cF[sF] || KF.removeEventListener(sF, this.handleEvent);
        this.handlers = cF
      }
      keydown(FF) {
        if (this.lastKeyCode = FF.keyCode, this.lastKeyTime = Date.now(), 9 == FF.keyCode && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)) return !0;
        if (this.tabFocusMode > 0 && 27 != FF.keyCode && QK.indexOf(FF.keyCode) < 0 && (this.tabFocusMode = -1), fF.android && fF.chrome && !FF.synthetic && (13 == FF.keyCode || 8 == FF.keyCode)) return this.view.observer.delayAndroidKey(FF.key, FF.keyCode), !0;
        let cF;
        return !fF.ios || FF.synthetic || FF.altKey || FF.metaKey || FF.shiftKey || !((cF = GK.find((cF => cF.keyCode == FF.keyCode))) && !FF.ctrlKey || kK.indexOf(FF.key) > -1 && FF.ctrlKey) ? (229 != FF.keyCode && this.view.observer.forceFlush(), !1) : (this.pendingIOSKey = cF || FF, setTimeout((() => this.flushIOSKey()), 250), !0)
      }
      flushIOSKey(FF) {
        let cF = this.pendingIOSKey;
        return !!cF && (!("Enter" == cF.key && FF && FF.from < FF.to && /^\S+$/.test(FF.insert.toString())) && (this.pendingIOSKey = void 0, sc(this.view.contentDOM, cF.key, cF.keyCode, cF instanceof KeyboardEvent ? cF : void 0)))
      }
      ignoreDuringComposition(FF) {
        return !(!/^key/.test(FF.type) || FF.synthetic) && (this.composing > 0 || !!(fF.safari && !fF.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100) && (this.compositionPendingKey = !1, !0))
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

    function oK(FF, cF) {
      return (IF, KF) => {
        try {
          return cF.call(FF, KF, IF)
        } catch (sF) {
          Zc(IF.state, sF)
        }
      }
    }

    function rK(FF) {
      let cF = Object.create(null);

      function IF(FF) {
        return cF[FF] || (cF[FF] = {
          observers: [],
          handlers: []
        })
      }
      for (let KF of FF) {
        let FF = KF.spec,
          cF = FF && FF.plugin.domEventHandlers,
          sF = FF && FF.plugin.domEventObservers;
        if (cF)
          for (let AF in cF) {
            let FF = cF[AF];
            FF && IF(AF).handlers.push(oK(KF.value, FF))
          }
        if (sF)
          for (let AF in sF) {
            let FF = sF[AF];
            FF && IF(AF).observers.push(oK(KF.value, FF))
          }
      }
      for (let KF in BK) IF(KF).handlers.push(BK[KF]);
      for (let KF in JK) IF(KF).observers.push(JK[KF]);
      return cF
    }
    const GK = [{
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
      kK = "dthko",
      QK = [16, 17, 18, 20, 91, 92, 224, 225];

    function YK(FF) {
      return .7 * Math.max(0, FF) + 8
    }
    class zK {
      constructor(FF, cF, IF, sF) {
        this.view = FF, this.startEvent = cF, this.style = IF, this.mustSelect = sF, this.scrollSpeed = {
          x: 0,
          y: 0
        }, this.scrolling = -1, this.lastEvent = cF, this.scrollParents = WF(FF.contentDOM), this.atoms = FF.state.facet(KI).map((cF => cF(FF)));
        let AF = FF.contentDOM.ownerDocument;
        AF.addEventListener("mousemove", this.move = this.move.bind(this)), AF.addEventListener("mouseup", this.up = this.up.bind(this)), this.extend = cF.shiftKey, this.multiple = FF.state.facet(KF.m.allowMultipleSelections) && function(FF, cF) {
          let IF = FF.state.facet(xc);
          return IF.length ? IF[0](cF) : fF.mac ? cF.metaKey : cF.ctrlKey
        }(FF, cF), this.dragging = !(! function(FF, cF) {
          let {
            main: IF
          } = FF.state.selection;
          if (IF.empty) return !1;
          let KF = HF(FF.root);
          if (!KF || 0 == KF.rangeCount) return !0;
          let sF = KF.getRangeAt(0).getClientRects();
          for (let AF = 0; AF < sF.length; AF++) {
            let FF = sF[AF];
            if (FF.left <= cF.clientX && FF.right >= cF.clientX && FF.top <= cF.clientY && FF.bottom >= cF.clientY) return !0
          }
          return !1
        }(FF, cF) || 1 != DK(cF)) && null
      }
      start(FF) {
        !1 === this.dragging && this.select(FF)
      }
      move(FF) {
        if (0 == FF.buttons) return this.destroy();
        if (this.dragging || null == this.dragging && (cF = this.startEvent, IF = FF, Math.max(Math.abs(cF.clientX - IF.clientX), Math.abs(cF.clientY - IF.clientY)) < 10)) return;
        var cF, IF;
        this.select(this.lastEvent = FF);
        let KF = 0,
          sF = 0,
          AF = 0,
          uF = 0,
          iF = this.view.win.innerWidth,
          bF = this.view.win.innerHeight;
        this.scrollParents.x && ({
          left: AF,
          right: iF
        } = this.scrollParents.x.getBoundingClientRect()), this.scrollParents.y && ({
          top: uF,
          bottom: bF
        } = this.scrollParents.y.getBoundingClientRect());
        let oF = iI(this.view);
        FF.clientX - oF.left <= AF + 6 ? KF = -YK(AF - FF.clientX) : FF.clientX + oF.right >= iF - 6 && (KF = YK(FF.clientX - iF)), FF.clientY - oF.top <= uF + 6 ? sF = -YK(uF - FF.clientY) : FF.clientY + oF.bottom >= bF - 6 && (sF = YK(FF.clientY - bF)), this.setScrollSpeed(KF, sF)
      }
      up(FF) {
        null == this.dragging && this.select(this.lastEvent), this.dragging || FF.preventDefault(), this.destroy()
      }
      destroy() {
        this.setScrollSpeed(0, 0);
        let FF = this.view.contentDOM.ownerDocument;
        FF.removeEventListener("mousemove", this.move), FF.removeEventListener("mouseup", this.up), this.view.inputState.mouseSelection = this.view.inputState.draggedContent = null
      }
      setScrollSpeed(FF, cF) {
        this.scrollSpeed = {
          x: FF,
          y: cF
        }, FF || cF ? this.scrolling < 0 && (this.scrolling = setInterval((() => this.scroll()), 50)) : this.scrolling > -1 && (clearInterval(this.scrolling), this.scrolling = -1)
      }
      scroll() {
        let {
          x: FF,
          y: cF
        } = this.scrollSpeed;
        FF && this.scrollParents.x && (this.scrollParents.x.scrollLeft += FF, FF = 0), cF && this.scrollParents.y && (this.scrollParents.y.scrollTop += cF, cF = 0), (FF || cF) && this.view.win.scrollBy(FF, cF), !1 === this.dragging && this.select(this.lastEvent)
      }
      select(FF) {
        let {
          view: cF
        } = this, IF = ZI(this.atoms, this.style.get(FF, this.extend, this.multiple));
        !this.mustSelect && IF.eq(cF.state.selection, !1 === this.dragging) || this.view.dispatch({
          selection: IF,
          userEvent: "select.pointer"
        }), this.mustSelect = !1
      }
      update(FF) {
        FF.transactions.some((FF => FF.isUserEvent("input.type"))) ? this.destroy() : this.style.update(FF) && setTimeout((() => this.select(this.lastEvent)), 20)
      }
    }
    const BK = Object.create(null),
      JK = Object.create(null),
      SK = fF.ie && fF.ie_version < 15 || fF.ios && fF.webkit_version < 604;

    function VK(FF, cF, IF) {
      for (let KF of FF.facet(cF)) IF = KF(IF, FF);
      return IF
    }

    function tK(FF, cF) {
      cF = VK(FF.state, yc, cF);
      let IF, {
          state: sF
        } = FF,
        AF = 1,
        uF = sF.toText(cF),
        iF = uF.lines == sF.selection.xB.length;
      if (null != CK && sF.selection.xB.every((FF => FF.empty)) && CK == uF.toString()) {
        let FF = -1;
        IF = sF.changeByRange((IF => {
          let bF = sF.doc.lineAt(IF.from);
          if (bF.from == FF) return {
            range: IF
          };
          FF = bF.from;
          let oF = sF.toText((iF ? uF.line(AF++).text : cF) + sF.lineBreak);
          return {
            changes: {
              from: bF.from,
              insert: oF
            },
            range: KF.j.cursor(IF.from + oF.length)
          }
        }))
      } else IF = iF ? sF.changeByRange((FF => {
        let cF = uF.line(AF++);
        return {
          changes: {
            from: FF.from,
            to: FF.to,
            insert: cF.text
          },
          range: KF.j.cursor(FF.from + cF.length)
        }
      })) : sF.replaceSelection(uF);
      FF.dispatch(IF, {
        userEvent: "input.paste",
        scrollIntoView: !0
      })
    }

    function RK(FF, cF, IF, sF) {
      if (1 == sF) return KF.j.cursor(cF, IF);
      if (2 == sF) return function(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          sF = FF.charCategorizer(cF),
          AF = FF.doc.lineAt(cF),
          uF = cF - AF.from;
        if (0 == AF.length) return KF.j.cursor(cF);
        0 == uF ? IF = 1 : uF == AF.length && (IF = -1);
        let iF = uF,
          bF = uF;
        IF < 0 ? iF = (0, KF.Y)(AF.text, uF, !1) : bF = (0, KF.Y)(AF.text, uF);
        let oF = sF(AF.text.slice(iF, bF));
        for (; iF > 0;) {
          let FF = (0, KF.Y)(AF.text, iF, !1);
          if (sF(AF.text.slice(FF, iF)) != oF) break;
          iF = FF
        }
        for (; bF < AF.length;) {
          let FF = (0, KF.Y)(AF.text, bF);
          if (sF(AF.text.slice(bF, FF)) != oF) break;
          bF = FF
        }
        return KF.j.range(iF + AF.from, bF + AF.from)
      }(FF.state, cF, IF);
      {
        let sF = FF.docView.lineAt(cF, IF),
          AF = FF.state.doc.lineAt(sF ? sF.posAtEnd : cF),
          uF = sF ? sF.posAtStart : AF.from,
          iF = sF ? sF.posAtEnd : AF.to;
        return iF < FF.state.doc.length && iF == AF.to && iF++, KF.j.range(uF, iF)
      }
    }
    JK.scroll = FF => {
      FF.inputState.lastScrollTop = FF.scrollDOM.scrollTop, FF.inputState.lastScrollLeft = FF.scrollDOM.scrollLeft
    }, JK.wheel = JK.mousewheel = FF => {
      FF.inputState.lastWheelEvent = Date.now()
    }, BK.keydown = (FF, cF) => (FF.inputState.setSelectionOrigin("select"), 27 == cF.keyCode && 0 != FF.inputState.tabFocusMode && (FF.inputState.tabFocusMode = Date.now() + 2e3), !1), JK.touchstart = (FF, cF) => {
      let IF = FF.inputState,
        KF = cF.targetTouches[0];
      IF.lastTouchTime = Date.now(), KF && (IF.lastTouchX = KF.clientX, IF.lastTouchY = KF.clientY), IF.setSelectionOrigin("select.pointer")
    }, JK.touchmove = FF => {
      FF.inputState.setSelectionOrigin("select.pointer")
    }, BK.mousedown = (FF, cF) => {
      if (FF.observer.flush(), FF.inputState.lastTouchTime > Date.now() - 2e3) return !1;
      let IF = null;
      for (let KF of FF.state.facet(qc))
        if (IF = KF(FF, cF), IF) break;
      if (IF || 0 != cF.button || (IF = function(FF, cF) {
          let IF = FF.posAndSideAtCoords({
              x: cF.clientX,
              y: cF.clientY
            }, !1),
            sF = DK(cF),
            AF = FF.state.selection;
          return {
            update(FF) {
              FF.docChanged && (IF.pos = FF.changes.mapPos(IF.pos), AF = AF.map(FF.changes))
            },
            get(cF, uF, iF) {
              let bF, oF = FF.posAndSideAtCoords({
                  x: cF.clientX,
                  y: cF.clientY
                }, !1),
                rF = RK(FF, oF.pos, oF.assoc, sF);
              if (IF.pos != oF.pos && !uF) {
                let cF = RK(FF, IF.pos, IF.assoc, sF),
                  AF = Math.min(cF.from, rF.from),
                  uF = Math.max(cF.to, rF.to);
                rF = AF < rF.from ? KF.j.range(AF, uF, rF.assoc) : KF.j.range(uF, AF, rF.assoc)
              }
              return uF ? AF.replaceRange(AF.main.extend(rF.from, rF.to, rF.assoc)) : iF && 1 == sF && AF.xB.length > 1 && (bF = function(FF, cF) {
                for (let IF = 0; IF < FF.xB.length; IF++) {
                  let {
                    from: sF,
                    to: AF
                  } = FF.xB[IF];
                  if (sF <= cF && AF >= cF) return KF.j.create(FF.xB.slice(0, IF).concat(FF.xB.slice(IF + 1)), FF.mainIndex == IF ? 0 : FF.mainIndex - (FF.mainIndex > IF ? 1 : 0))
                }
                return null
              }(AF, oF.pos)) ? bF : iF ? AF.addRange(rF) : KF.j.create([rF])
            }
          }
        }(FF, cF)), IF) {
        let KF = !FF.hasFocus;
        FF.inputState.startMouseSelection(new zK(FF, cF, IF, KF)), KF && FF.observer.ignore((() => {
          Ic(FF.contentDOM);
          let cF = FF.root.activeElement;
          cF && !cF.contains(FF.contentDOM) && cF.blur()
        }));
        let sF = FF.inputState.mouseSelection;
        if (sF) return sF.start(cF), !1 === sF.dragging
      } else FF.inputState.setSelectionOrigin("select.pointer");
      return !1
    };
    const pK = fF.ie && fF.ie_version <= 11;
    let fK = null,
      MK = 0,
      eK = 0;

    function DK(FF) {
      if (!pK) return FF.detail;
      let cF = fK,
        IF = eK;
      return fK = FF, eK = Date.now(), MK = !cF || IF > Date.now() - 400 && Math.abs(cF.clientX - FF.clientX) < 2 && Math.abs(cF.clientY - FF.clientY) < 2 ? (MK + 1) % 3 : 1
    }

    function LK(FF, cF, IF, KF) {
      if (!(IF = VK(FF.state, yc, IF))) return;
      let sF = FF.posAtCoords({
          x: cF.clientX,
          y: cF.clientY
        }, !1),
        {
          draggedContent: AF
        } = FF.inputState,
        uF = KF && AF && function(FF, cF) {
          let IF = FF.state.facet(ac);
          return IF.length ? IF[0](cF) : fF.mac ? !cF.altKey : !cF.ctrlKey
        }(FF, cF) ? {
          from: AF.from,
          to: AF.to
        } : null,
        iF = {
          from: sF,
          insert: IF
        },
        bF = FF.state.changes(uF ? [uF, iF] : iF);
      FF.focus(), FF.dispatch({
        changes: bF,
        selection: {
          anchor: bF.mapPos(sF, -1),
          head: bF.mapPos(sF, 1)
        },
        userEvent: uF ? "move.drop" : "input.drop"
      }), FF.inputState.draggedContent = null
    }
    BK.dragstart = (FF, cF) => {
      let {
        selection: {
          main: IF
        }
      } = FF.state;
      if (cF.target.draggable) {
        let sF = FF.docView.tile.nearest(cF.target);
        if (sF && sF.isWidget()) {
          let FF = sF.posAtStart,
            cF = FF + sF.length;
          (FF >= IF.to || cF <= IF.from) && (IF = KF.j.range(FF, cF))
        }
      }
      let {
        inputState: sF
      } = FF;
      return sF.mouseSelection && (sF.mouseSelection.dragging = !0), sF.draggedContent = IF, cF.dataTransfer && (cF.dataTransfer.setData("Text", VK(FF.state, lc, FF.state.sliceDoc(IF.from, IF.to))), cF.dataTransfer.effectAllowed = "copyMove"), !1
    }, BK.dragend = FF => (FF.inputState.draggedContent = null, !1), BK.drop = (FF, cF) => {
      if (!cF.dataTransfer) return !1;
      if (FF.state.readOnly) return !0;
      let IF = cF.dataTransfer.files;
      if (IF && IF.length) {
        let KF = Array(IF.length),
          sF = 0,
          AF = () => {
            ++sF == IF.length && LK(FF, cF, KF.filter((FF => null != FF)).join(FF.state.lineBreak), !1)
          };
        for (let FF = 0; FF < IF.length; FF++) {
          let cF = new FileReader;
          cF.onerror = AF, cF.onload = () => {
            /[\x00-\x08\x0e-\x1f]{2}/.test(cF.result) || (KF[FF] = cF.result), AF()
          }, cF.readAsText(IF[FF])
        }
        return !0
      } {
        let IF = cF.dataTransfer.getData("Text");
        if (IF) return LK(FF, cF, IF, !0), !0
      }
      return !1
    }, BK.paste = (FF, cF) => {
      if (FF.state.readOnly) return !0;
      FF.observer.flush();
      let IF = SK ? null : cF.clipboardData;
      return IF ? (tK(FF, IF.getData("text/plain") || IF.getData("text/uri-list")), !0) : (function(FF) {
        let cF = FF.dom.parentNode;
        if (!cF) return;
        let IF = cF.appendChild(document.createElement("textarea"));
        IF.style.cssText = "position: fixed; left: -10000px; top: 10px", IF.focus(), setTimeout((() => {
          FF.focus(), IF.remove(), tK(FF, IF.value)
        }), 50)
      }(FF), !1)
    };
    let CK = null;
    BK.copy = BK.cut = (FF, cF) => {
      if (!UF(FF.contentDOM, FF.observer.selectionRange)) return !1;
      let {
        text: IF,
        xB: KF,
        linewise: sF
      } = function(FF) {
        let cF = [],
          IF = [],
          KF = !1;
        for (let sF of FF.selection.xB) sF.empty || (cF.push(FF.sliceDoc(sF.from, sF.to)), IF.push(sF));
        if (!cF.length) {
          let sF = -1;
          for (let {
              from: KF
            }
            of FF.selection.xB) {
            let AF = FF.doc.lineAt(KF);
            AF.number > sF && (cF.push(AF.text), IF.push({
              from: AF.from,
              to: Math.min(FF.doc.length, AF.to + 1)
            })), sF = AF.number
          }
          KF = !0
        }
        return {
          text: VK(FF, lc, cF.join(FF.lineBreak)),
          xB: IF,
          linewise: KF
        }
      }(FF.state);
      if (!IF && !sF) return !1;
      CK = sF ? IF : null, "cut" != cF.type || FF.state.readOnly || FF.dispatch({
        changes: KF,
        scrollIntoView: !0,
        userEvent: "delete.cut"
      });
      let AF = SK ? null : cF.clipboardData;
      return AF ? (AF.clearData(), AF.setData("text/plain", IF), !0) : (function(FF, cF) {
        let IF = FF.dom.parentNode;
        if (!IF) return;
        let KF = IF.appendChild(document.createElement("textarea"));
        KF.style.cssText = "position: fixed; left: -10000px; top: 10px", KF.value = cF, KF.focus(), KF.selectionEnd = cF.length, KF.selectionStart = 0, setTimeout((() => {
          KF.remove(), FF.focus()
        }), 50)
      }(FF, IF), !1)
    };
    const xK = KF.c.define();

    function aK(FF, cF) {
      let IF = [];
      for (let KF of FF.facet(Xc)) {
        let sF = KF(FF, cF);
        sF && IF.push(sF)
      }
      return IF.length ? FF.update({
        effects: IF,
        annotations: xK.of(!0)
      }) : null
    }

    function qK(FF) {
      setTimeout((() => {
        let cF = FF.hasFocus;
        if (cF != FF.inputState.notifiedFocused) {
          let IF = aK(FF.state, cF);
          IF ? FF.dispatch(IF) : FF.update([])
        }
      }), 10)
    }
    JK.focus = FF => {
      FF.inputState.lastFocusTime = Date.now(), FF.scrollDOM.scrollTop || !FF.inputState.lastScrollTop && !FF.inputState.lastScrollLeft || (FF.scrollDOM.scrollTop = FF.inputState.lastScrollTop, FF.scrollDOM.scrollLeft = FF.inputState.lastScrollLeft), qK(FF)
    }, JK.blur = FF => {
      FF.observer.clearSelectionRange(), qK(FF)
    }, JK.compositionstart = JK.compositionupdate = FF => {
      FF.observer.editContext || (null == FF.inputState.compositionFirstChange && (FF.inputState.compositionFirstChange = !0), FF.inputState.composing < 0 && (FF.inputState.composing = 0))
    }, JK.compositionend = FF => {
      FF.observer.editContext || (FF.inputState.composing = -1, FF.inputState.compositionEndedAt = Date.now(), FF.inputState.compositionPendingKey = !0, FF.inputState.compositionPendingChange = FF.observer.pendingRecords().length > 0, FF.inputState.compositionFirstChange = null, fF.chrome && fF.android ? FF.observer.flushSoon() : FF.inputState.compositionPendingChange ? Promise.resolve().then((() => FF.observer.flush())) : setTimeout((() => {
        FF.inputState.composing < 0 && FF.docView.hasComposition && FF.update([])
      }), 50))
    }, JK.contextmenu = FF => {
      FF.inputState.lastContextMenu = Date.now()
    }, BK.beforeinput = (FF, cF) => {
      var IF, KF;
      if ("insertText" != cF.inputType && "insertCompositionText" != cF.inputType || (FF.inputState.insertingText = cF.data, FF.inputState.insertingTextAt = Date.now()), "insertReplacementText" == cF.inputType && FF.observer.editContext) {
        let KF = null === (IF = cF.dataTransfer) || void 0 === IF ? void 0 : IF.getData("text/plain"),
          sF = cF.getTargetRanges();
        if (KF && sF.length) {
          let cF = sF[0],
            IF = FF.posAtDOM(cF.startContainer, cF.startOffset),
            AF = FF.posAtDOM(cF.endContainer, cF.endOffset);
          return AK(FF, {
            from: IF,
            to: AF,
            insert: FF.state.toText(KF)
          }, null), !0
        }
      }
      let sF;
      if (fF.chrome && fF.android && (sF = GK.find((FF => FF.inputType == cF.inputType))) && (FF.observer.delayAndroidKey(sF.key, sF.keyCode), "Backspace" == sF.key || "Delete" == sF.key)) {
        let cF = (null === (KF = window.visualViewport) || void 0 === KF ? void 0 : KF.height) || 0;
        setTimeout((() => {
          var IF;
          ((null === (IF = window.visualViewport) || void 0 === IF ? void 0 : IF.height) || 0) > cF + 10 && FF.hasFocus && (FF.contentDOM.blur(), FF.focus())
        }), 100)
      }
      return fF.ios && "deleteContentForward" == cF.inputType && FF.observer.flushSoon(), fF.safari && "insertText" == cF.inputType && FF.inputState.composing >= 0 && setTimeout((() => JK.compositionend(FF, cF)), 20), !1
    };
    const PK = new Set;
    const TK = ["pre-wrap", "normal", "pre-line", "break-spaces"];
    let dK = !1;

    function XK() {
      dK = !1
    }
    class yK {
      constructor(FF) {
        this.lineWrapping = FF, this.doc = KF.H.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
      }
      heightForGap(FF, cF) {
        let IF = this.doc.lineAt(cF).number - this.doc.lineAt(FF).number + 1;
        return this.lineWrapping && (IF += Math.max(0, Math.ceil((cF - FF - IF * this.lineLength * .5) / this.lineLength))), this.lineHeight * IF
      }
      heightForLine(FF) {
        if (!this.lineWrapping) return this.lineHeight;
        return (1 + Math.max(0, Math.ceil((FF - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight
      }
      setDoc(FF) {
        return this.doc = FF, this
      }
      mustRefreshForWrapping(FF) {
        return TK.indexOf(FF) > -1 != this.lineWrapping
      }
      mustRefreshForHeights(FF) {
        let cF = !1;
        for (let IF = 0; IF < FF.length; IF++) {
          let KF = FF[IF];
          KF < 0 ? IF++ : this.heightSamples[Math.floor(10 * KF)] || (cF = !0, this.heightSamples[Math.floor(10 * KF)] = !0)
        }
        return cF
      }
      refresh(FF, cF, IF, KF, sF, AF) {
        let uF = TK.indexOf(FF) > -1,
          iF = Math.abs(cF - this.lineHeight) > .3 || this.lineWrapping != uF || Math.abs(IF - this.charWidth) > .1;
        if (this.lineWrapping = uF, this.lineHeight = cF, this.charWidth = IF, this.textHeight = KF, this.lineLength = sF, iF) {
          this.heightSamples = {};
          for (let FF = 0; FF < AF.length; FF++) {
            let cF = AF[FF];
            cF < 0 ? FF++ : this.heightSamples[Math.floor(10 * cF)] = !0
          }
        }
        return iF
      }
    }
    class lK {
      constructor(FF, cF) {
        this.from = FF, this.heights = cF, this.index = 0
      }
      get more() {
        return this.index < this.heights.length
      }
    }
    class HK {
      constructor(FF, cF, IF, KF, sF) {
        this.from = FF, this.length = cF, this.top = IF, this.height = KF, this._content = sF
      }
      get type() {
        return "number" == typeof this._content ? aF.Text : Array.isArray(this._content) ? this._content : this._content.type
      }
      get to() {
        return this.from + this.length
      }
      get bottom() {
        return this.top + this.height
      }
      get widget() {
        return this._content instanceof dF ? this._content.widget : null
      }
      get widgetLineBreaks() {
        return "number" == typeof this._content ? this._content : 0
      }
      join(FF) {
        let cF = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(FF._content) ? FF._content : [FF]);
        return new HK(this.from, this.length + FF.length, this.top, this.height + FF.height, cF)
      }
    }
    var OK = function(FF) {
      return FF[FF.ByPos = 0] = "ByPos", FF[FF.ByHeight = 1] = "ByHeight", FF[FF.ByPosNoHeight = 2] = "ByPosNoHeight", FF
    }(OK || (OK = {}));
    const UK = .001;
    class hK {
      constructor(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.length = FF, this.height = cF, this.flags = IF
      }
      get outdated() {
        return (2 & this.flags) > 0
      }
      set outdated(FF) {
        this.flags = (FF ? 2 : 0) | -3 & this.flags
      }
      setHeight(FF) {
        this.height != FF && (Math.abs(this.height - FF) > UK && (dK = !0), this.height = FF)
      }
      replace(FF, cF, IF) {
        return hK.of(IF)
      }
      decomposeLeft(FF, cF) {
        cF.push(this)
      }
      decomposeRight(FF, cF) {
        cF.push(this)
      }
      applyChanges(FF, cF, IF, KF) {
        let sF = this,
          AF = IF.doc;
        for (let uF = KF.length - 1; uF >= 0; uF--) {
          let {
            fromA: iF,
            toA: bF,
            fromB: oF,
            toB: rF
          } = KF[uF], GF = sF.lineAt(iF, OK.ByPosNoHeight, IF.setDoc(cF), 0, 0), kF = GF.to >= bF ? GF : sF.lineAt(bF, OK.ByPosNoHeight, IF, 0, 0);
          for (rF += kF.to - bF, bF = kF.to; uF > 0 && GF.from <= KF[uF - 1].toA;) iF = KF[uF - 1].fromA, oF = KF[uF - 1].fromB, uF--, iF < GF.from && (GF = sF.lineAt(iF, OK.ByPosNoHeight, IF, 0, 0));
          oF += GF.from - iF, iF = GF.from;
          let QF = gK.build(IF.setDoc(AF), FF, oF, rF);
          sF = mK(sF, sF.replace(iF, bF, QF))
        }
        return sF.updateHeight(IF, 0)
      }
      static empty() {
        return new jK(0, 0, 0)
      }
      static of (FF) {
        if (1 == FF.length) return FF[0];
        let cF = 0,
          IF = FF.length,
          KF = 0,
          sF = 0;
        for (;;)
          if (cF == IF)
            if (KF > 2 * sF) {
              let sF = FF[cF - 1];
              sF.break ? FF.splice(--cF, 1, sF.left, null, sF.right) : FF.splice(--cF, 1, sF.left, sF.right), IF += 1 + sF.break, KF -= sF.size
            } else {
              if (!(sF > 2 * KF)) break;
              {
                let cF = FF[IF];
                cF.break ? FF.splice(IF, 1, cF.left, null, cF.right) : FF.splice(IF, 1, cF.left, cF.right), IF += 2 + cF.break, sF -= cF.size
              }
            }
        else if (KF < sF) {
          let IF = FF[cF++];
          IF && (KF += IF.size)
        } else {
          let cF = FF[--IF];
          cF && (sF += cF.size)
        }
        let AF = 0;
        return null == FF[cF - 1] ? (AF = 1, cF--) : null == FF[cF] && (AF = 1, IF++), new wK(hK.of(FF.slice(0, cF)), AF, hK.of(FF.slice(IF)))
      }
    }

    function mK(FF, cF) {
      return FF == cF ? FF : (FF.constructor != cF.constructor && (dK = !0), cF)
    }
    hK.prototype.size = 1;
    const nK = qF.replace({});
    class ZK extends hK {
      constructor(FF, cF, IF) {
        super(FF, cF), this.deco = IF, this.spaceAbove = 0
      }
      mainBlock(FF, cF) {
        return new HK(cF, this.length, FF + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0)
      }
      blockAt(FF, cF, IF, KF) {
        return this.spaceAbove && FF < IF + this.spaceAbove ? new HK(KF, 0, IF, this.spaceAbove, nK) : this.mainBlock(IF, KF)
      }
      lineAt(FF, cF, IF, KF, sF) {
        let AF = this.mainBlock(KF, sF);
        return this.spaceAbove ? this.blockAt(0, IF, KF, sF).join(AF) : AF
      }
      forEachLine(FF, cF, IF, KF, sF, AF) {
        FF <= sF + this.length && cF >= sF && AF(this.lineAt(0, OK.ByPos, IF, KF, sF))
      }
      setMeasuredHeight(FF) {
        let cF = FF.heights[FF.index++];
        cF < 0 ? (this.spaceAbove = -cF, cF = FF.heights[FF.index++]) : this.spaceAbove = 0, this.setHeight(cF)
      }
      updateHeight(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          IF = arguments.length > 3 ? arguments[3] : void 0;
        return IF && IF.from <= cF && IF.more && this.setMeasuredHeight(IF), this.outdated = !1, this
      }
      toString() {
        return `block(${this.length})`
      }
    }
    class jK extends ZK {
      constructor(FF, cF, IF) {
        super(FF, cF, null), this.collapsed = 0, this.widgetHeight = 0, this.breaks = 0, this.spaceAbove = IF
      }
      mainBlock(FF, cF) {
        return new HK(cF, this.length, FF + this.spaceAbove, this.height - this.spaceAbove, this.breaks)
      }
      replace(FF, cF, IF) {
        let KF = IF[0];
        return 1 == IF.length && (KF instanceof jK || KF instanceof NK && 4 & KF.flags) && Math.abs(this.length - KF.length) < 10 ? (KF instanceof NK ? KF = new jK(KF.length, this.height, this.spaceAbove) : KF.height = this.height, this.outdated || (KF.outdated = !1), KF) : hK.of(IF)
      }
      updateHeight(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          KF = arguments.length > 3 ? arguments[3] : void 0;
        return KF && KF.from <= cF && KF.more ? this.setMeasuredHeight(KF) : (IF || this.outdated) && (this.spaceAbove = 0, this.setHeight(Math.max(this.widgetHeight, FF.heightForLine(this.length - this.collapsed)) + this.breaks * FF.lineHeight)), this.outdated = !1, this
      }
      toString() {
        return `line(${this.length}${this.collapsed?-this.collapsed:""}${this.widgetHeight?":"+this.widgetHeight:""})`
      }
    }
    class NK extends hK {
      constructor(FF) {
        super(FF, 0)
      }
      heightMetrics(FF, cF) {
        let IF, KF = FF.doc.lineAt(cF).number,
          sF = FF.doc.lineAt(cF + this.length).number,
          AF = sF - KF + 1,
          uF = 0;
        if (FF.lineWrapping) {
          let cF = Math.min(this.height, FF.lineHeight * AF);
          IF = cF / AF, this.length > AF + 1 && (uF = (this.height - cF) / (this.length - AF - 1))
        } else IF = this.height / AF;
        return {
          firstLine: KF,
          lastLine: sF,
          perLine: IF,
          perChar: uF
        }
      }
      blockAt(FF, cF, IF, KF) {
        let {
          firstLine: sF,
          lastLine: AF,
          perLine: uF,
          perChar: iF
        } = this.heightMetrics(cF, KF);
        if (cF.lineWrapping) {
          let sF = KF + (FF < cF.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (FF - IF) / this.height)) * this.length)),
            AF = cF.doc.lineAt(sF),
            bF = uF + AF.length * iF,
            oF = Math.max(IF, FF - bF / 2);
          return new HK(AF.from, AF.length, oF, bF, 0)
        } {
          let KF = Math.max(0, Math.min(AF - sF, Math.floor((FF - IF) / uF))),
            {
              from: iF,
              length: bF
            } = cF.doc.line(sF + KF);
          return new HK(iF, bF, IF + uF * KF, uF, 0)
        }
      }
      lineAt(FF, cF, IF, KF, sF) {
        if (cF == OK.ByHeight) return this.blockAt(FF, IF, KF, sF);
        if (cF == OK.ByPosNoHeight) {
          let {
            from: cF,
            to: KF
          } = IF.doc.lineAt(FF);
          return new HK(cF, KF - cF, 0, 0, 0)
        }
        let {
          firstLine: AF,
          perLine: uF,
          perChar: iF
        } = this.heightMetrics(IF, sF), bF = IF.doc.lineAt(FF), oF = uF + bF.length * iF, rF = bF.number - AF, GF = KF + uF * rF + iF * (bF.from - sF - rF);
        return new HK(bF.from, bF.length, Math.max(KF, Math.min(GF, KF + this.height - oF)), oF, 0)
      }
      forEachLine(FF, cF, IF, KF, sF, AF) {
        FF = Math.max(FF, sF), cF = Math.min(cF, sF + this.length);
        let {
          firstLine: uF,
          perLine: iF,
          perChar: bF
        } = this.heightMetrics(IF, sF);
        for (let oF = FF, rF = KF; oF <= cF;) {
          let cF = IF.doc.lineAt(oF);
          if (oF == FF) {
            let IF = cF.number - uF;
            rF += iF * IF + bF * (FF - sF - IF)
          }
          let KF = iF + bF * cF.length;
          AF(new HK(cF.from, cF.length, rF, KF, 0)), rF += KF, oF = cF.to + 1
        }
      }
      replace(FF, cF, IF) {
        let KF = this.length - cF;
        if (KF > 0) {
          let FF = IF[IF.length - 1];
          FF instanceof NK ? IF[IF.length - 1] = new NK(FF.length + KF) : IF.push(null, new NK(KF - 1))
        }
        if (FF > 0) {
          let cF = IF[0];
          cF instanceof NK ? IF[0] = new NK(FF + cF.length) : IF.unshift(new NK(FF - 1), null)
        }
        return hK.of(IF)
      }
      decomposeLeft(FF, cF) {
        cF.push(new NK(FF - 1), null)
      }
      decomposeRight(FF, cF) {
        cF.push(null, new NK(this.length - FF - 1))
      }
      updateHeight(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          KF = arguments.length > 3 ? arguments[3] : void 0,
          sF = cF + this.length;
        if (KF && KF.from <= cF + this.length && KF.more) {
          let IF = [],
            AF = Math.max(cF, KF.from),
            uF = -1;
          for (KF.from > cF && IF.push(new NK(KF.from - cF - 1).updateHeight(FF, cF)); AF <= sF && KF.more;) {
            let cF = FF.doc.lineAt(AF).length;
            IF.length && IF.push(null);
            let sF = KF.heights[KF.index++],
              iF = 0;
            sF < 0 && (iF = -sF, sF = KF.heights[KF.index++]), -1 == uF ? uF = sF : Math.abs(sF - uF) >= UK && (uF = -2);
            let bF = new jK(cF, sF, iF);
            bF.outdated = !1, IF.push(bF), AF += cF + 1
          }
          AF <= sF && IF.push(null, new NK(sF - AF).updateHeight(FF, AF));
          let iF = hK.of(IF);
          return (uF < 0 || Math.abs(iF.height - this.height) >= UK || Math.abs(uF - this.heightMetrics(FF, cF).perLine) >= UK) && (dK = !0), mK(this, iF)
        }
        return (IF || this.outdated) && (this.setHeight(FF.heightForGap(cF, cF + this.length)), this.outdated = !1), this
      }
      toString() {
        return `gap(${this.length})`
      }
    }
    class wK extends hK {
      constructor(FF, cF, IF) {
        super(FF.length + cF + IF.length, FF.height + IF.height, cF | (FF.outdated || IF.outdated ? 2 : 0)), this.left = FF, this.right = IF, this.size = FF.size + IF.size
      }
      get break() {
        return 1 & this.flags
      }
      blockAt(FF, cF, IF, KF) {
        let sF = IF + this.left.height;
        return FF < sF ? this.left.blockAt(FF, cF, IF, KF) : this.right.blockAt(FF, cF, sF, KF + this.left.length + this.break)
      }
      lineAt(FF, cF, IF, KF, sF) {
        let AF = KF + this.left.height,
          uF = sF + this.left.length + this.break,
          iF = cF == OK.ByHeight ? FF < AF : FF < uF,
          bF = iF ? this.left.lineAt(FF, cF, IF, KF, sF) : this.right.lineAt(FF, cF, IF, AF, uF);
        if (this.break || (iF ? bF.to < uF : bF.from > uF)) return bF;
        let oF = cF == OK.ByPosNoHeight ? OK.ByPosNoHeight : OK.ByPos;
        return iF ? bF.join(this.right.lineAt(uF, oF, IF, AF, uF)) : this.left.lineAt(uF, oF, IF, KF, sF).join(bF)
      }
      forEachLine(FF, cF, IF, KF, sF, AF) {
        let uF = KF + this.left.height,
          iF = sF + this.left.length + this.break;
        if (this.break) FF < iF && this.left.forEachLine(FF, cF, IF, KF, sF, AF), cF >= iF && this.right.forEachLine(FF, cF, IF, uF, iF, AF);
        else {
          let bF = this.lineAt(iF, OK.ByPos, IF, KF, sF);
          FF < bF.from && this.left.forEachLine(FF, bF.from - 1, IF, KF, sF, AF), bF.to >= FF && bF.from <= cF && AF(bF), cF > bF.to && this.right.forEachLine(bF.to + 1, cF, IF, uF, iF, AF)
        }
      }
      replace(FF, cF, IF) {
        let KF = this.left.length + this.break;
        if (cF < KF) return this.balanced(this.left.replace(FF, cF, IF), this.right);
        if (FF > this.left.length) return this.balanced(this.left, this.right.replace(FF - KF, cF - KF, IF));
        let sF = [];
        FF > 0 && this.decomposeLeft(FF, sF);
        let AF = sF.length;
        for (let uF of IF) sF.push(uF);
        if (FF > 0 && EK(sF, AF - 1), cF < this.length) {
          let FF = sF.length;
          this.decomposeRight(cF, sF), EK(sF, FF)
        }
        return hK.of(sF)
      }
      decomposeLeft(FF, cF) {
        let IF = this.left.length;
        if (FF <= IF) return this.left.decomposeLeft(FF, cF);
        cF.push(this.left), this.break && (IF++, FF >= IF && cF.push(null)), FF > IF && this.right.decomposeLeft(FF - IF, cF)
      }
      decomposeRight(FF, cF) {
        let IF = this.left.length,
          KF = IF + this.break;
        if (FF >= KF) return this.right.decomposeRight(FF - KF, cF);
        FF < IF && this.left.decomposeRight(FF, cF), this.break && FF < KF && cF.push(null), cF.push(this.right)
      }
      balanced(FF, cF) {
        return FF.size > 2 * cF.size || cF.size > 2 * FF.size ? hK.of(this.break ? [FF, null, cF] : [FF, cF]) : (this.left = mK(this.left, FF), this.right = mK(this.right, cF), this.setHeight(FF.height + cF.height), this.outdated = FF.outdated || cF.outdated, this.size = FF.size + cF.size, this.length = FF.length + this.break+cF.length, this)
      }
      updateHeight(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          KF = arguments.length > 3 ? arguments[3] : void 0,
          {
            left: sF,
            right: AF
          } = this,
          uF = cF + sF.length + this.break,
          iF = null;
        return KF && KF.from <= cF + sF.length && KF.more ? iF = sF = sF.updateHeight(FF, cF, IF, KF) : sF.updateHeight(FF, cF, IF), KF && KF.from <= uF + AF.length && KF.more ? iF = AF = AF.updateHeight(FF, uF, IF, KF) : AF.updateHeight(FF, uF, IF), iF ? this.balanced(sF, AF) : (this.height = this.left.height + this.right.height, this.outdated = !1, this)
      }
      toString() {
        return this.left + (this.break ? " " : "-") + this.right
      }
    }

    function EK(FF, cF) {
      let IF, KF;
      null == FF[cF] && (IF = FF[cF - 1]) instanceof NK && (KF = FF[cF + 1]) instanceof NK && FF.splice(cF - 1, 3, new NK(IF.length + 1 + KF.length))
    }
    class gK {
      constructor(FF, cF) {
        this.pos = FF, this.oracle = cF, this.nodes = [], this.lineStart = -1, this.lineEnd = -1, this.covering = null, this.writtenTo = FF
      }
      get isCovered() {
        return this.covering && this.nodes[this.nodes.length - 1] == this.covering
      }
      span(FF, cF) {
        if (this.lineStart > -1) {
          let FF = Math.min(cF, this.lineEnd),
            IF = this.nodes[this.nodes.length - 1];
          IF instanceof jK ? IF.length += FF - this.pos : (FF > this.pos || !this.isCovered) && this.nodes.push(new jK(FF - this.pos, -1, 0)), this.writtenTo = FF, cF > FF && (this.nodes.push(null), this.writtenTo++, this.lineStart = -1)
        }
        this.pos = cF
      }
      point(FF, cF, IF) {
        if (FF < cF || IF.heightRelevant) {
          let KF = IF.widget ? IF.widget.estimatedHeight : 0,
            sF = IF.widget ? IF.widget.lineBreaks : 0;
          KF < 0 && (KF = this.oracle.lineHeight);
          let AF = cF - FF;
          IF.block ? this.rsF(new ZK(AF, KF, IF)) : (AF || sF || KF >= 5) && this.addLineDeco(KF, sF, AF)
        } else cF > FF && this.span(FF, cF);
        this.lineEnd > -1 && this.lineEnd < this.pos && (this.lineEnd = this.oracle.doc.lineAt(this.pos).to)
      }
      enterLine() {
        if (this.lineStart > -1) return;
        let {
          from: FF,
          to: cF
        } = this.oracle.doc.lineAt(this.pos);
        this.lineStart = FF, this.lineEnd = cF, this.writtenTo < FF && ((this.writtenTo < FF - 1 || null == this.nodes[this.nodes.length - 1]) && this.nodes.push(this.blankContent(this.writtenTo, FF - 1)), this.nodes.push(null)), this.pos > FF && this.nodes.push(new jK(this.pos - FF, -1, 0)), this.writtenTo = this.pos
      }
      blankContent(FF, cF) {
        let IF = new NK(cF - FF);
        return this.oracle.doc.lineAt(FF).to == cF && (IF.flags |= 4), IF
      }
      ensureLine() {
        this.enterLine();
        let FF = this.nodes.length ? this.nodes[this.nodes.length - 1] : null;
        if (FF instanceof jK) return FF;
        let cF = new jK(0, -1, 0);
        return this.nodes.push(cF), cF
      }
      rsF(FF) {
        this.enterLine();
        let cF = FF.deco;
        cF && cF.startSide > 0 && !this.isCovered && this.ensureLine(), this.nodes.push(FF), this.writtenTo = this.pos = this.pos + FF.length, cF && cF.endSide > 0 && (this.covering = FF)
      }
      addLineDeco(FF, cF, IF) {
        let KF = this.ensureLine();
        KF.length += IF, KF.collapsed += IF, KF.widgetHeight = Math.max(KF.widgetHeight, FF), KF.breaks += cF, this.writtenTo = this.pos = this.pos + IF
      }
      finish(FF) {
        let cF = 0 == this.nodes.length ? null : this.nodes[this.nodes.length - 1];
        !(this.lineStart > -1) || cF instanceof jK || this.isCovered ? (this.writtenTo < this.pos || null == cF) && this.nodes.push(this.blankContent(this.writtenTo, this.pos)) : this.nodes.push(new jK(0, -1, 0));
        let IF = FF;
        for (let KF of this.nodes) KF instanceof jK && KF.updateHeight(this.oracle, IF), IF += KF ? KF.length : 1;
        return this.nodes
      }
      static build(FF, cF, IF, sF) {
        let AF = new gK(IF, FF);
        return KF.w.spans(cF, IF, sF, AF, 0), AF.finish(IF)
      }
    }
    class WK {
      constructor() {
        this.changes = []
      }
      compareRange() {}
      comparePoint(FF, cF, IF, KF) {
        (FF < cF || IF && IF.heightRelevant || KF && KF.heightRelevant) && yF(FF, cF, this.changes, 5)
      }
    }

    function vK(FF, cF) {
      let IF = FF.getBoundingClientRect(),
        KF = FF.ownerDocument,
        sF = KF.defaultView || window,
        AF = Math.max(0, IF.left),
        uF = Math.min(sF.innerWidth, IF.right),
        iF = Math.max(0, IF.top),
        bF = Math.min(sF.innerHeight, IF.bottom);
      for (let oF = FF.parentNode; oF && oF != KF.body;)
        if (1 == oF.nodeType) {
          let cF = oF,
            IF = window.getComputedStyle(cF);
          if ((cF.scrollHeight > cF.clientHeight || cF.scrollWidth > cF.clientWidth) && "visible" != IF.overflow) {
            let IF = cF.getBoundingClientRect();
            AF = Math.max(AF, IF.left), uF = Math.min(uF, IF.right), iF = Math.max(iF, IF.top), bF = Math.min(oF == FF.parentNode ? sF.innerHeight : bF, IF.bottom)
          }
          oF = "absolute" == IF.position || "fixed" == IF.position ? cF.offsetParent : cF.parentNode
        } else {
          if (11 != oF.nodeType) break;
          oF = oF.host
        } return {
        left: AF - IF.left,
        right: Math.max(AF, uF) - IF.left,
        top: iF - (IF.top + cF),
        bottom: Math.max(iF, bF) - (IF.top + cF)
      }
    }

    function Fs(FF, cF) {
      let IF = FF.getBoundingClientRect();
      return {
        left: 0,
        right: IF.right - IF.left,
        top: cF,
        bottom: IF.bottom - (IF.top + cF)
      }
    }
    class cs {
      constructor(FF, cF, IF, KF) {
        this.from = FF, this.to = cF, this.size = IF, this.displaySize = KF
      }
      static same(FF, cF) {
        if (FF.length != cF.length) return !1;
        for (let IF = 0; IF < FF.length; IF++) {
          let KF = FF[IF],
            sF = cF[IF];
          if (KF.from != sF.from || KF.to != sF.to || KF.size != sF.size) return !1
        }
        return !0
      }
      draw(FF, cF) {
        return qF.replace({
          widget: new Is(this.displaySize * (cF ? FF.scaleY : FF.scaleX), cF)
        }).range(this.from, this.to)
      }
    }
    class Is extends xF {
      constructor(FF, cF) {
        super(), this.size = FF, this.vertical = cF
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
    class Ks {
      constructor(FF, cF) {
        this.view = FF, this.state = cF, this.pixelViewport = {
          left: 0,
          right: window.innerWidth,
          top: 0,
          bottom: 0
        }, this.inView = !0, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scaleX = 1, this.scaleY = 1, this.scrollOffset = 0, this.scrolledToBottom = !1, this.scrollAnchorPos = 0, this.scrollAnchorHeight = -1, this.scaler = is, this.scrollTarget = null, this.printing = !1, this.mustMeasureContent = !0, this.defaultTextDirection = oc.LTR, this.UIF = [], this.mustEnforceCursorAssoc = !1;
        let IF = cF.facet(vc).some((FF => "function" != typeof FF && "cm-lineWrapping" == FF.class));
        this.heightOracle = new yK(IF), this.stateDeco = bs(cF), this.heightMap = hK.empty().applyChanges(this.stateDeco, KF.H.empty, this.heightOracle.setDoc(cF.doc), [new oI(0, 0, 0, cF.doc.length)]);
        for (let KF = 0; KF < 2 && (this.viewport = this.getViewport(0, null), this.updateForViewport()); KF++);
        this.updateViewportLines(), this.lineGaps = this.ensureLineGaps([]), this.lineGapDeco = qF.set(this.lineGaps.map((FF => FF.draw(this, !1)))), this.scrollParent = FF.scrollDOM, this.computeVisibleRanges()
      }
      updateForViewport() {
        let FF = [this.viewport],
          {
            main: cF
          } = this.state.selection;
        for (let IF = 0; IF <= 1; IF++) {
          let KF = IF ? cF.head : cF.anchor;
          if (!FF.some((FF => {
              let {
                from: cF,
                to: IF
              } = FF;
              return KF >= cF && KF <= IF
            }))) {
            let {
              from: cF,
              to: IF
            } = this.lineBlockAt(KF);
            FF.push(new ss(cF, IF))
          }
        }
        return this.viewports = FF.sort(((FF, cF) => FF.from - cF.from)), this.updateScaler()
      }
      updateScaler() {
        let FF = this.scaler;
        return this.scaler = this.heightMap.height <= 7e6 ? is : new os(this.heightOracle, this.heightMap, this.viewports), FF.eq(this.scaler) ? 0 : 2
      }
      updateViewportLines() {
        this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (FF => {
          this.viewportLines.push(rs(FF, this.scaler))
        }))
      }
      update(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.state = FF.state;
        let IF = this.stateDeco;
        this.stateDeco = bs(this.state);
        let sF = FF.changedRanges,
          AF = oI.extendWithRanges(sF, function(FF, cF, IF) {
            let sF = new WK;
            return KF.w.compare(FF, cF, IF, sF, 0), sF.changes
          }(IF, this.stateDeco, FF ? FF.changes : KF.ChangeSet.empty(this.state.doc.length))),
          uF = this.heightMap.height,
          iF = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollOffset);
        XK(), this.heightMap = this.heightMap.applyChanges(this.stateDeco, FF.startState.doc, this.heightOracle.setDoc(this.state.doc), AF), (this.heightMap.height != uF || dK) && (FF.flags |= 2), iF ? (this.scrollAnchorPos = FF.changes.mapPos(iF.from, -1), this.scrollAnchorHeight = iF.top) : (this.scrollAnchorPos = -1, this.scrollAnchorHeight = uF);
        let bF = AF.length ? this.mapViewport(this.viewport, FF.changes) : this.viewport;
        (cF && (cF.range.head < bF.from || cF.range.head > bF.to) || !this.viewportIsAppropriate(bF)) && (bF = this.getViewport(0, cF));
        let oF = bF.from != this.viewport.from || bF.to != this.viewport.to;
        this.viewport = bF, FF.flags |= this.updateForViewport(), (oF || !FF.changes.empty || 2 & FF.flags) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps, FF.changes))), FF.flags |= this.computeVisibleRanges(FF.changes), cF && (this.scrollTarget = cF), !this.mustEnforceCursorAssoc && (FF.selectionSet || FF.focusChanged) && FF.view.lineWrapping && FF.state.selection.main.empty && FF.state.selection.main.assoc && !FF.state.facet(Oc) && (this.mustEnforceCursorAssoc = !0)
      }
      measure() {
        let {
          view: FF
        } = this, cF = FF.contentDOM, IF = window.getComputedStyle(cF), sF = this.heightOracle, AF = IF.whiteSpace;
        this.defaultTextDirection = "rtl" == IF.direction ? oc.RTL : oc.LTR;
        let uF = this.heightOracle.mustRefreshForWrapping(AF) || "refresh" === this.mustMeasureContent,
          iF = cF.getBoundingClientRect(),
          bF = uF || this.mustMeasureContent || this.contentDOMHeight != iF.height;
        this.contentDOMHeight = iF.height, this.mustMeasureContent = !1;
        let oF = 0,
          rF = 0;
        if (iF.width && iF.height) {
          let {
            scaleX: FF,
            scaleY: IF
          } = gF(cF, iF);
          (FF > .005 && Math.abs(this.scaleX - FF) > .005 || IF > .005 && Math.abs(this.scaleY - IF) > .005) && (this.scaleX = FF, this.scaleY = IF, oF |= 16, uF = bF = !0)
        }
        let GF = (parseInt(IF.paddingTop) || 0) * this.scaleY,
          kF = (parseInt(IF.paddingBottom) || 0) * this.scaleY;
        this.paddingTop == GF && this.paddingBottom == kF || (this.paddingTop = GF, this.paddingBottom = kF, oF |= 18), this.editorWidth != FF.scrollDOM.clientWidth && (sF.lineWrapping && (bF = !0), this.editorWidth = FF.scrollDOM.clientWidth, oF |= 16);
        let QF = WF(this.view.contentDOM, !1).y;
        QF != this.scrollParent && (this.scrollParent = QF, this.scrollAnchorHeight = -1, this.scrollOffset = 0);
        let YF = this.getScrollOffset();
        this.scrollOffset != YF && (this.scrollAnchorHeight = -1, this.scrollOffset = YF), this.scrolledToBottom = Ac(this.scrollParent || FF.win);
        let zF = (this.printing ? Fs : vK)(cF, this.paddingTop),
          BF = zF.top - this.pixelViewport.top,
          JF = zF.bottom - this.pixelViewport.bottom;
        this.pixelViewport = zF;
        let SF = this.pixelViewport.bottom > this.pixelViewport.top && this.pixelViewport.right > this.pixelViewport.left;
        if (SF != this.inView && (this.inView = SF, SF && (bF = !0)), !this.inView && !this.scrollTarget && ! function(FF) {
            let cF = FF.getBoundingClientRect(),
              IF = FF.ownerDocument.defaultView || window;
            return cF.left < IF.innerWidth && cF.right > 0 && cF.top < IF.innerHeight && cF.bottom > 0
          }(FF.dom)) return 0;
        let VF = iF.width;
        if (this.contentDOMWidth == VF && this.editorHeight == FF.scrollDOM.clientHeight || (this.contentDOMWidth = iF.width, this.editorHeight = FF.scrollDOM.clientHeight, oF |= 16), bF) {
          let cF = FF.docView.measureVisibleLineHeights(this.viewport);
          if (sF.mustRefreshForHeights(cF) && (uF = !0), uF || sF.lineWrapping && Math.abs(VF - this.contentDOMWidth) > sF.charWidth) {
            let {
              lineHeight: IF,
              charWidth: KF,
              textHeight: iF
            } = FF.docView.measureTextSize();
            uF = IF > 0 && sF.refresh(AF, IF, KF, iF, Math.max(5, VF / KF), cF), uF && (FF.docView.minWidth = 0, oF |= 16)
          }
          BF > 0 && JF > 0 ? rF = Math.max(BF, JF) : BF < 0 && JF < 0 && (rF = Math.min(BF, JF)), XK();
          for (let IF of this.viewports) {
            let AF = IF.from == this.viewport.from ? cF : FF.docView.measureVisibleLineHeights(IF);
            this.heightMap = (uF ? hK.empty().applyChanges(this.stateDeco, KF.H.empty, this.heightOracle, [new oI(0, 0, 0, FF.state.doc.length)]) : this.heightMap).updateHeight(sF, 0, uF, new lK(IF.from, AF))
          }
          dK && (oF |= 2)
        }
        let tF = !this.viewportIsAppropriate(this.viewport, rF) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
        return tF && (2 & oF && (oF |= this.updateScaler()), this.viewport = this.getViewport(rF, this.scrollTarget), oF |= this.updateForViewport()), (2 & oF || tF) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(uF ? [] : this.lineGaps, FF)), oF |= this.computeVisibleRanges(), this.mustEnforceCursorAssoc && (this.mustEnforceCursorAssoc = !1, FF.docView.enforceCursorAssoc()), oF
      }
      get visibleTop() {
        return this.scaler.fromDOM(this.pixelViewport.top)
      }
      get visibleBottom() {
        return this.scaler.fromDOM(this.pixelViewport.bottom)
      }
      getViewport(FF, cF) {
        let IF = .5 - Math.max(-.5, Math.min(.5, FF / 1e3 / 2)),
          KF = this.heightMap,
          sF = this.heightOracle,
          {
            visibleTop: AF,
            visibleBottom: uF
          } = this,
          iF = new ss(KF.lineAt(AF - 1e3 * IF, OK.ByHeight, sF, 0, 0).from, KF.lineAt(uF + 1e3 * (1 - IF), OK.ByHeight, sF, 0, 0).to);
        if (cF) {
          let {
            head: FF
          } = cF.range;
          if (FF < iF.from || FF > iF.to) {
            let IF, AF = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top),
              uF = KF.lineAt(FF, OK.ByPos, sF, 0, 0);
            IF = "center" == cF.y ? (uF.top + uF.bottom) / 2 - AF / 2 : "start" == cF.y || "nearest" == cF.y && FF < iF.from ? uF.top : uF.bottom - AF, iF = new ss(KF.lineAt(IF - 500, OK.ByHeight, sF, 0, 0).from, KF.lineAt(IF + AF + 500, OK.ByHeight, sF, 0, 0).to)
          }
        }
        return iF
      }
      mapViewport(FF, cF) {
        let IF = cF.mapPos(FF.from, -1),
          KF = cF.mapPos(FF.to, 1);
        return new ss(this.heightMap.lineAt(IF, OK.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(KF, OK.ByPos, this.heightOracle, 0, 0).to)
      }
      viewportIsAppropriate(FF) {
        let {
          from: cF,
          to: IF
        } = FF, KF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!this.inView) return !0;
        let {
          top: sF
        } = this.heightMap.lineAt(cF, OK.ByPos, this.heightOracle, 0, 0), {
          bottom: AF
        } = this.heightMap.lineAt(IF, OK.ByPos, this.heightOracle, 0, 0), {
          visibleTop: uF,
          visibleBottom: iF
        } = this;
        return (0 == cF || sF <= uF - Math.max(10, Math.min(-KF, 250))) && (IF == this.state.doc.length || AF >= iF + Math.max(10, Math.min(KF, 250))) && sF > uF - 2e3 && AF < iF + 2e3
      }
      mapLineGaps(FF, cF) {
        if (!FF.length || cF.empty) return FF;
        let IF = [];
        for (let KF of FF) cF.touchesRange(KF.from, KF.to) || IF.push(new cs(cF.mapPos(KF.from), cF.mapPos(KF.to), KF.size, KF.displaySize));
        return IF
      }
      ensureLineGaps(FF, cF) {
        let IF = this.heightOracle.lineWrapping,
          sF = IF ? 1e4 : 2e3,
          AF = sF >> 1,
          uF = sF << 1;
        if (this.defaultTextDirection != oc.LTR && !IF) return [];
        let iF = [],
          bF = (sF, uF, oF, rF) => {
            if (uF - sF < AF) return;
            let GF = this.state.selection.main,
              kF = [GF.from];
            GF.empty || kF.push(GF.to);
            for (let FF of kF)
              if (FF > sF && FF < uF) return bF(sF, FF - 10, oF, rF), void bF(FF + 10, uF, oF, rF);
            let QF = function(FF, cF) {
              for (let IF of FF)
                if (cF(IF)) return IF;
              return
            }(FF, (FF => FF.from >= oF.from && FF.to <= oF.to && Math.abs(FF.from - sF) < AF && Math.abs(FF.to - uF) < AF && !kF.some((cF => FF.from < cF && FF.to > cF))));
            if (!QF) {
              if (uF < oF.to && cF && IF && cF.UIF.some((FF => FF.from <= uF && FF.to >= uF))) {
                let FF = cF.moveToLineBoundary(KF.j.cursor(uF), !1, !0).head;
                FF > sF && (uF = FF)
              }
              let FF = this.gapSize(oF, sF, uF, rF);
              QF = new cs(sF, uF, FF, IF || FF < 2e6 ? FF : 2e6)
            }
            iF.push(QF)
          },
          oF = cF => {
            if (cF.length < uF || cF.type != aF.Text) return;
            let AF = function(FF, cF, IF) {
              let sF = [],
                AF = FF,
                uF = 0;
              KF.w.spans(IF, FF, cF, {
                span() {},
                point(FF, cF) {
                  FF > AF && (sF.push({
                    from: AF,
                    to: FF
                  }), uF += FF - AF), AF = cF
                }
              }, 20), AF < cF && (sF.push({
                from: AF,
                to: cF
              }), uF += cF - AF);
              return {
                total: uF,
                xB: sF
              }
            }(cF.from, cF.to, this.stateDeco);
            if (AF.total < uF) return;
            let iF, oF, rF = this.scrollTarget ? this.scrollTarget.range.head : null;
            if (IF) {
              let FF, IF, KF = sF / this.heightOracle.lineLength * this.heightOracle.lineHeight;
              if (null != rF) {
                let sF = us(AF, rF),
                  uF = ((this.visibleBottom - this.visibleTop) / 2 + KF) / cF.height;
                FF = sF - uF, IF = sF + uF
              } else FF = (this.visibleTop - cF.top - KF) / cF.height, IF = (this.visibleBottom - cF.top + KF) / cF.height;
              iF = As(AF, FF), oF = As(AF, IF)
            } else {
              let IF = AF.total * this.heightOracle.charWidth,
                KF = sF * this.heightOracle.charWidth,
                uF = 0;
              if (IF > 2e6)
                for (let sF of FF) sF.from >= cF.from && sF.from < cF.to && sF.size != sF.displaySize && sF.from * this.heightOracle.charWidth + uF < this.pixelViewport.left && (uF = sF.size - sF.displaySize);
              let bF, GF, kF = this.pixelViewport.left + uF,
                QF = this.pixelViewport.right + uF;
              if (null != rF) {
                let FF = us(AF, rF),
                  cF = ((QF - kF) / 2 + KF) / IF;
                bF = FF - cF, GF = FF + cF
              } else bF = (kF - KF) / IF, GF = (QF + KF) / IF;
              iF = As(AF, bF), oF = As(AF, GF)
            }
            iF > cF.from && bF(cF.from, iF, cF, AF), oF < cF.to && bF(oF, cF.to, cF, AF)
          };
        for (let KF of this.viewportLines) Array.isArray(KF.type) ? KF.type.forEach(oF) : oF(KF);
        return iF
      }
      gapSize(FF, cF, IF, KF) {
        let sF = us(KF, IF) - us(KF, cF);
        return this.heightOracle.lineWrapping ? FF.height * sF : KF.total * this.heightOracle.charWidth * sF
      }
      updateLineGaps(FF) {
        cs.same(FF, this.lineGaps) || (this.lineGaps = FF, this.lineGapDeco = qF.set(FF.map((FF => FF.draw(this, this.heightOracle.lineWrapping)))))
      }
      computeVisibleRanges(FF) {
        let cF = this.stateDeco;
        this.lineGaps.length && (cF = cF.concat(this.lineGapDeco));
        let IF = [];
        KF.w.spans(cF, this.viewport.from, this.viewport.to, {
          span(FF, cF) {
            IF.push({
              from: FF,
              to: cF
            })
          },
          point() {}
        }, 20);
        let sF = 0;
        if (IF.length != this.UIF.length) sF = 12;
        else
          for (let KF = 0; KF < IF.length && !(8 & sF); KF++) {
            let cF = this.UIF[KF],
              AF = IF[KF];
            cF.from == AF.from && cF.to == AF.to || (sF |= 4, FF && FF.mapPos(cF.from, -1) == AF.from && FF.mapPos(cF.to, 1) == AF.to || (sF |= 8))
          }
        return this.UIF = IF, sF
      }
      lineBlockAt(FF) {
        return FF >= this.viewport.from && FF <= this.viewport.to && this.viewportLines.find((cF => cF.from <= FF && cF.to >= FF)) || rs(this.heightMap.lineAt(FF, OK.ByPos, this.heightOracle, 0, 0), this.scaler)
      }
      lineBlockAtHeight(FF) {
        return FF >= this.viewportLines[0].top && FF <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((cF => cF.top <= FF && cF.bottom >= FF)) || rs(this.heightMap.lineAt(this.scaler.fromDOM(FF), OK.ByHeight, this.heightOracle, 0, 0), this.scaler)
      }
      getScrollOffset() {
        return (this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top) * this.scaleY
      }
      scrollAnchorAt(FF) {
        let cF = this.lineBlockAtHeight(FF + 8);
        return cF.from >= this.viewport.from || this.viewportLines[0].top - FF > 200 ? cF : this.viewportLines[0]
      }
      elementAtHeight(FF) {
        return rs(this.heightMap.blockAt(this.scaler.fromDOM(FF), this.heightOracle, 0, 0), this.scaler)
      }
      get docHeight() {
        return this.scaler.toDOM(this.heightMap.height)
      }
      get contentHeight() {
        return this.docHeight + this.paddingTop + this.paddingBottom
      }
    }
    class ss {
      constructor(FF, cF) {
        this.from = FF, this.to = cF
      }
    }

    function As(FF, cF) {
      let {
        total: IF,
        xB: KF
      } = FF;
      if (cF <= 0) return KF[0].from;
      if (cF >= 1) return KF[KF.length - 1].to;
      let sF = Math.floor(IF * cF);
      for (let AF = 0;; AF++) {
        let {
          from: FF,
          to: cF
        } = KF[AF], IF = cF - FF;
        if (sF <= IF) return FF + sF;
        sF -= IF
      }
    }

    function us(FF, cF) {
      let IF = 0;
      for (let {
          from: KF,
          to: sF
        }
        of FF.xB) {
        if (cF <= sF) {
          IF += cF - KF;
          break
        }
        IF += sF - KF
      }
      return IF / FF.total
    }
    const is = {
      toDOM: FF => FF,
      fromDOM: FF => FF,
      scale: 1,
      eq(FF) {
        return FF == this
      }
    };

    function bs(FF) {
      let cF = FF.facet(FI).filter((FF => "function" != typeof FF)),
        IF = FF.facet(II).filter((FF => "function" != typeof FF));
      return IF.length && cF.push(KF.w.join(IF)), cF
    }
    class os {
      constructor(FF, cF, IF) {
        let KF = 0,
          sF = 0,
          AF = 0;
        this.viewports = IF.map((IF => {
          let {
            from: sF,
            to: AF
          } = IF, uF = cF.lineAt(sF, OK.ByPos, FF, 0, 0).top, iF = cF.lineAt(AF, OK.ByPos, FF, 0, 0).bottom;
          return KF += iF - uF, {
            from: sF,
            to: AF,
            top: uF,
            bottom: iF,
            domTop: 0,
            domBottom: 0
          }
        })), this.scale = (7e6 - KF) / (cF.height - KF);
        for (let uF of this.viewports) uF.domTop = AF + (uF.top - sF) * this.scale, AF = uF.domBottom = uF.domTop + (uF.bottom - uF.top), sF = uF.bottom
      }
      toDOM(FF) {
        for (let cF = 0, IF = 0, KF = 0;; cF++) {
          let sF = cF < this.viewports.length ? this.viewports[cF] : null;
          if (!sF || FF < sF.top) return KF + (FF - IF) * this.scale;
          if (FF <= sF.bottom) return sF.domTop + (FF - sF.top);
          IF = sF.bottom, KF = sF.domBottom
        }
      }
      fromDOM(FF) {
        for (let cF = 0, IF = 0, KF = 0;; cF++) {
          let sF = cF < this.viewports.length ? this.viewports[cF] : null;
          if (!sF || FF < sF.domTop) return IF + (FF - KF) / this.scale;
          if (FF <= sF.domBottom) return sF.top + (FF - sF.domTop);
          IF = sF.bottom, KF = sF.domBottom
        }
      }
      eq(FF) {
        return FF instanceof os && (this.scale == FF.scale && this.viewports.length == FF.viewports.length && this.viewports.every(((cF, IF) => cF.from == FF.viewports[IF].from && cF.to == FF.viewports[IF].to)))
      }
    }

    function rs(FF, cF) {
      if (1 == cF.scale) return FF;
      let IF = cF.toDOM(FF.top),
        KF = cF.toDOM(FF.bottom);
      return new HK(FF.from, FF.length, IF, KF - IF, Array.isArray(FF._content) ? FF._content.map((FF => rs(FF, cF))) : FF._content)
    }
    const Gs = KF.n.define({
        combine: FF => FF.join(" ")
      }),
      ks = KF.n.define({
        combine: FF => FF.indexOf(!0) > -1
      }),
      Qs = sF.b.newName(),
      Ys = sF.b.newName(),
      zs = sF.b.newName(),
      Bs = {
        "&light": "." + Ys,
        "&dark": "." + zs
      };

    function Ss(FF, cF, IF) {
      return new sF.b(cF, {
        finish: cF => /&/.test(cF) ? cF.replace(/&\w*/, (cF => {
          if ("&" == cF) return FF;
          if (!IF || !IF[cF]) throw new RangeError(`Unsupported selector: ${cF}`);
          return IF[cF]
        })) : FF + " " + cF
      })
    }
    const Vs = Ss("." + Qs, {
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
      }, Bs),
      ts = {
        childList: !0,
        characterData: !0,
        subtree: !0,
        attributes: !0,
        characterDataOldValue: !0
      },
      Rs = fF.ie && fF.ie_version <= 11;
    class ps {
      constructor(FF) {
        this.view = FF, this.active = !1, this.editContext = null, this.selectionRange = new vF, this.selectionChanged = !1, this.delayedFlush = -1, this.resizeTimeout = -1, this.queue = [], this.delayedAndroidKey = null, this.flushingAndroidKey = -1, this.lastChange = 0, this.scrollTargets = [], this.intersection = null, this.resizeScroll = null, this.intersecting = !1, this.gapIntersection = null, this.gaps = [], this.printQuery = null, this.parentCheck = -1, this.dom = FF.contentDOM, this.observer = new MutationObserver((cF => {
          for (let FF of cF) this.queue.push(FF);
          (fF.ie && fF.ie_version <= 11 || fF.ios && FF.composing) && cF.some((FF => "childList" == FF.type && FF.removedNodes.length || "characterData" == FF.type && FF.oldValue.length > FF.target.nodeValue.length)) ? this.flushSoon() : this.flush()
        })), !window.EditContext || !fF.android || !1 === FF.constructor.EDIT_CONTEXT || fF.chrome && fF.chrome_version < 126 || (this.editContext = new es(FF), FF.state.facet(jc) && (FF.contentDOM.editContext = this.editContext.editContext)), Rs && (this.onCharData = FF => {
          this.queue.push({
            target: FF.target,
            type: "characterData",
            oldValue: FF.prevValue
          }), this.flushSoon()
        }), this.onSelectionChange = this.onSelectionChange.bind(this), this.GV = this.GV.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), window.matchMedia && (this.printQuery = window.matchMedia("print")), "function" == typeof ResizeObserver && (this.resizeScroll = new ResizeObserver((() => {
          var FF;
          (null === (FF = this.view.docView) || void 0 === FF ? void 0 : FF.lastUpdate) < Date.now() - 75 && this.GV()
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
      GV() {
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
        if (this.gapIntersection && (FF.length != this.gaps.length || this.gaps.some(((cF, IF) => cF != FF[IF])))) {
          this.gapIntersection.disconnect();
          for (let cF of FF) this.gapIntersection.observe(cF);
          this.gaps = FF
        }
      }
      onSelectionChange(FF) {
        let cF = this.selectionChanged;
        if (!this.readSelectionRange() || this.delayedAndroidKey) return;
        let {
          view: IF
        } = this, KF = this.selectionRange;
        if (IF.state.facet(jc) ? IF.root.activeElement != this.dom : !UF(this.dom, KF)) return;
        let sF = KF.anchorNode && IF.docView.tile.nearest(KF.anchorNode);
        sF && sF.isWidget() && sF.widget.ignoreEvent(FF) ? cF || (this.selectionChanged = !1) : (fF.ie && fF.ie_version <= 11 || fF.android && fF.chrome) && !IF.state.selection.main.empty && KF.focusNode && mF(KF.focusNode, KF.focusOffset, KF.anchorNode, KF.anchorOffset) ? this.flushSoon() : this.flush(!1)
      }
      readSelectionRange() {
        let {
          view: FF
        } = this, cF = HF(FF.root);
        if (!cF) return !1;
        let IF = fF.safari && 11 == FF.root.nodeType && FF.root.activeElement == this.dom && function(FF, cF) {
          if (cF.getComposedRanges) {
            let IF = cF.getComposedRanges(FF.root)[0];
            if (IF) return Ms(FF, IF)
          }
          let IF = null;

          function KF(FF) {
            FF.preventDefault(), FF.stopImmediatePropagation(), IF = FF.getTargetRanges()[0]
          }
          return FF.contentDOM.addEventListener("beforeinput", KF, !0), FF.dom.ownerDocument.execCommand("indent"), FF.contentDOM.removeEventListener("beforeinput", KF, !0), IF ? Ms(FF, IF) : null
        }(this.view, cF) || cF;
        if (!IF || this.selectionRange.eq(IF)) return !1;
        let KF = UF(this.dom, IF);
        return KF && !this.selectionChanged && FF.inputState.lastFocusTime > Date.now() - 200 && FF.inputState.lastTouchTime < Date.now() - 300 && function(FF, cF) {
          let IF = cF.focusNode,
            KF = cF.focusOffset;
          if (!IF || cF.anchorNode != IF || cF.anchorOffset != KF) return !1;
          for (KF = Math.min(KF, NF(IF));;)
            if (KF) {
              if (1 != IF.nodeType) return !1;
              let FF = IF.childNodes[KF - 1];
              "false" == FF.contentEditable ? KF-- : (IF = FF, KF = NF(IF))
            } else {
              if (IF == FF) return !0;
              KF = nF(IF), IF = IF.parentNode
            }
        }(this.dom, IF) ? (this.view.inputState.lastFocusTime = 0, FF.docView.updateSelection(), !1) : (this.selectionRange.setRange(IF), KF && (this.selectionChanged = !0), !0)
      }
      setSelectionRange(FF, cF) {
        this.selectionRange.set(FF.node, FF.offset, cF.node, cF.offset), this.selectionChanged = !1
      }
      clearSelectionRange() {
        this.selectionRange.set(null, 0, null, 0)
      }
      listenForScroll() {
        this.parentCheck = -1;
        let FF = 0,
          cF = null;
        for (let IF = this.dom; IF;)
          if (1 == IF.nodeType) !cF && FF < this.scrollTargets.length && this.scrollTargets[FF] == IF ? FF++ : cF || (cF = this.scrollTargets.slice(0, FF)), cF && cF.push(IF), IF = IF.assignedSlot || IF.parentNode;
          else {
            if (11 != IF.nodeType) break;
            IF = IF.host
          } if (FF < this.scrollTargets.length && !cF && (cF = this.scrollTargets.slice(0, FF)), cF) {
          for (let FF of this.scrollTargets) FF.removeEventListener("scroll", this.onScroll);
          for (let FF of this.scrollTargets = cF) FF.addEventListener("scroll", this.onScroll)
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
        this.active || (this.observer.observe(this.dom, ts), Rs && this.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.active = !0)
      }
      stop() {
        this.active && (this.active = !1, this.observer.disconnect(), Rs && this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData))
      }
      clear() {
        this.processRecords(), this.queue.length = 0, this.selectionChanged = !1
      }
      delayAndroidKey(FF, cF) {
        var IF;
        if (!this.delayedAndroidKey) {
          let FF = () => {
            let FF = this.delayedAndroidKey;
            if (FF) {
              this.clearDelayedAndroidKey(), this.view.inputState.lastKeyCode = FF.keyCode, this.view.inputState.lastKeyTime = Date.now(), !this.flush() && FF.force && sc(this.dom, FF.key, FF.keyCode)
            }
          };
          this.flushingAndroidKey = this.view.win.requestAnimationFrame(FF)
        }
        this.delayedAndroidKey && "Enter" != FF || (this.delayedAndroidKey = {
          key: FF,
          keyCode: cF,
          force: this.lastChange < Date.now() - 50 || !!(null === (IF = this.delayedAndroidKey) || void 0 === IF ? void 0 : IF.force)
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
        let cF = -1,
          IF = -1,
          KF = !1;
        for (let sF of FF) {
          let FF = this.readMutation(sF);
          FF && (FF.typeOver && (KF = !0), -1 == cF ? ({
            from: cF,
            to: IF
          } = FF) : (cF = Math.min(FF.from, cF), IF = Math.max(FF.to, IF)))
        }
        return {
          from: cF,
          to: IF,
          typeOver: KF
        }
      }
      readChange() {
        let {
          from: FF,
          to: cF,
          typeOver: IF
        } = this.processRecords(), KF = this.selectionChanged && UF(this.dom, this.selectionRange);
        if (FF < 0 && !KF) return null;
        FF > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1;
        let sF = new IK(this.view, FF, cF, IF);
        return this.view.docView.domChanged = {
          newSel: sF.newSel ? sF.newSel.main : null
        }, sF
      }
      flush() {
        let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.delayedFlush >= 0 || this.delayedAndroidKey) return !1;
        FF && this.readSelectionRange();
        let cF = this.readChange();
        if (!cF) return this.view.requestMeasure(), !1;
        let IF = this.view.state,
          KF = sK(this.view, cF);
        return this.view.state == IF && (cF.domChanged || cF.newSel && !iK(this.view.state.selection, cF.newSel.main)) && this.view.update([]), KF
      }
      readMutation(FF) {
        let cF = this.view.docView.tile.nearest(FF.target);
        if (!cF || cF.isWidget()) return null;
        if (cF.markDirty("attributes" == FF.type), "childList" == FF.type) {
          let IF = fs(cF, FF.previousSibling || FF.target.previousSibling, -1),
            KF = fs(cF, FF.nextSibling || FF.target.nextSibling, 1);
          return {
            from: IF ? cF.posAfter(IF) : cF.posAtStart,
            to: KF ? cF.posBefore(KF) : cF.posAtEnd,
            typeOver: !1
          }
        }
        return "characterData" == FF.type ? {
          from: cF.posAtStart,
          to: cF.posAtEnd,
          typeOver: FF.target.nodeValue == FF.oldValue
        } : null
      }
      setWindow(FF) {
        FF != this.win && (this.removeWindowListeners(this.win), this.win = FF, this.addWindowListeners(this.win))
      }
      addWindowListeners(FF) {
        FF.addEventListener("resize", this.GV), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : FF.addEventListener("beforeprint", this.onPrint), FF.addEventListener("scroll", this.onScroll), FF.document.addEventListener("selectionchange", this.onSelectionChange)
      }
      removeWindowListeners(FF) {
        FF.removeEventListener("scroll", this.onScroll), FF.removeEventListener("resize", this.GV), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : FF.removeEventListener("beforeprint", this.onPrint), FF.document.removeEventListener("selectionchange", this.onSelectionChange)
      }
      update(FF) {
        this.editContext && (this.editContext.update(FF), FF.startState.facet(jc) != FF.state.facet(jc) && (FF.view.contentDOM.editContext = FF.state.facet(jc) ? this.editContext.editContext : null))
      }
      destroy() {
        var FF, cF, IF;
        this.stop(), null === (FF = this.intersection) || void 0 === FF || FF.disconnect(), null === (cF = this.gapIntersection) || void 0 === cF || cF.disconnect(), null === (IF = this.resizeScroll) || void 0 === IF || IF.disconnect();
        for (let KF of this.scrollTargets) KF.removeEventListener("scroll", this.onScroll);
        this.removeWindowListeners(this.win), clearTimeout(this.parentCheck), clearTimeout(this.resizeTimeout), this.win.cancelAnimationFrame(this.delayedFlush), this.win.cancelAnimationFrame(this.flushingAndroidKey), this.editContext && (this.view.contentDOM.editContext = null, this.editContext.destroy())
      }
    }

    function fs(FF, cF, IF) {
      for (; cF;) {
        let KF = kI.get(cF);
        if (KF && KF.parent == FF) return KF;
        let sF = cF.parentNode;
        cF = sF != FF.dom ? sF : IF > 0 ? cF.nextSibling : cF.previousSibling
      }
      return null
    }

    function Ms(FF, cF) {
      let IF = cF.startContainer,
        KF = cF.startOffset,
        sF = cF.endContainer,
        AF = cF.endOffset,
        uF = FF.docView.domAtPos(FF.state.selection.main.anchor, 1);
      return mF(uF.node, uF.offset, sF, AF) && ([IF, KF, sF, AF] = [sF, AF, IF, KF]), {
        anchorNode: IF,
        anchorOffset: KF,
        focusNode: sF,
        focusOffset: AF
      }
    }
    class es {
      constructor(FF) {
        this.from = 0, this.to = 0, this.pendingContextChange = null, this.handlers = Object.create(null), this.composing = null, this.resetRange(FF.state);
        let cF = this.editContext = new window.EditContext({
          text: FF.state.doc.sliceString(this.from, this.to),
          selectionStart: this.toContextPos(Math.max(this.from, Math.min(this.to, FF.state.selection.main.anchor))),
          selectionEnd: this.toContextPos(FF.state.selection.main.head)
        });
        this.handlers.textupdate = IF => {
          let sF = FF.state.selection.main,
            {
              anchor: AF,
              head: uF
            } = sF,
            iF = this.toEditorPos(IF.updateRangeStart),
            bF = this.toEditorPos(IF.updateRangeEnd);
          FF.inputState.composing >= 0 && !this.composing && (this.composing = {
            contextBase: IF.updateRangeStart,
            editorBase: iF,
            drifted: !1
          });
          let oF = bF - iF > IF.text.length;
          iF == this.from && AF < this.from ? iF = AF : bF == this.to && AF > this.to && (bF = AF);
          let rF = uK(FF.state.sliceDoc(iF, bF), IF.text, (oF ? sF.from : sF.to) - iF, oF ? "end" : null);
          if (!rF) {
            let cF = KF.j.single(this.toEditorPos(IF.selectionStart), this.toEditorPos(IF.selectionEnd));
            return void(iK(cF, sF) || FF.dispatch({
              selection: cF,
              userEvent: "select"
            }))
          }
          let GF = {
            from: rF.from + iF,
            to: rF.toA + iF,
            insert: KF.H.of(IF.text.slice(rF.from, rF.toB).split("\n"))
          };
          if ((fF.mac || fF.android) && GF.from == uF - 1 && /^\. ?$/.test(IF.text) && "off" == FF.contentDOM.getAttribute("autocorrect") && (GF = {
              from: iF,
              to: bF,
              insert: KF.H.of([IF.text.replace(".", " ")])
            }), this.pendingContextChange = GF, !FF.state.readOnly) {
            let cF = this.to - this.from + (GF.to - GF.from + GF.insert.length);
            AK(FF, GF, KF.j.single(this.toEditorPos(IF.selectionStart, cF), this.toEditorPos(IF.selectionEnd, cF)))
          }
          this.pendingContextChange && (this.revertPending(FF.state), this.setSelection(FF.state)), GF.from < GF.to && !GF.insert.length && FF.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(cF.text.slice(Math.max(0, IF.updateRangeStart - 1), Math.min(cF.text.length, IF.updateRangeStart + 1))) && this.handlers.compositionend(IF)
        }, this.handlers.characterboundsupdate = IF => {
          let KF = [],
            sF = null;
          for (let cF = this.toEditorPos(IF.rangeStart), AF = this.toEditorPos(IF.rangeEnd); cF < AF; cF++) {
            let IF = FF.coordsForChar(cF);
            sF = IF && new DOMRect(IF.left, IF.top, IF.right - IF.left, IF.bottom - IF.top) || sF || new DOMRect, KF.push(sF)
          }
          cF.updateCharacterBounds(IF.rangeStart, KF)
        }, this.handlers.textformatupdate = cF => {
          let IF = [];
          for (let FF of cF.getTextFormats()) {
            let cF = FF.underlineStyle,
              KF = FF.underlineThickness;
            if (!/none/i.test(cF) && !/none/i.test(KF)) {
              let sF = this.toEditorPos(FF.rangeStart),
                AF = this.toEditorPos(FF.rangeEnd);
              if (sF < AF) {
                let FF = `text-decoration: underline ${/^[a-z]/.test(cF)?cF+" ":"Dashed"==cF?"dashed ":"Squiggle"==cF?"wavy ":""}${/thin/i.test(KF)?1:2}px`;
                IF.push(qF.mark({
                  attributes: {
                    style: FF
                  }
                }).range(sF, AF))
              }
            }
          }
          FF.dispatch({
            effects: nc.of(qF.set(IF))
          })
        }, this.handlers.compositionstart = () => {
          FF.inputState.composing < 0 && (FF.inputState.composing = 0, FF.inputState.compositionFirstChange = !0)
        }, this.handlers.compositionend = () => {
          if (FF.inputState.composing = -1, FF.inputState.compositionFirstChange = null, this.composing) {
            let {
              drifted: cF
            } = this.composing;
            this.composing = null, cF && this.reset(FF.state)
          }
        };
        for (let IF in this.handlers) cF.addEventListener(IF, this.handlers[IF]);
        this.measureReq = {
          read: FF => {
            this.editContext.updateControlBounds(FF.contentDOM.getBoundingClientRect());
            let cF = HF(FF.root);
            cF && cF.rangeCount && this.editContext.updateSelectionBounds(cF.getRangeAt(0).getBoundingClientRect())
          }
        }
      }
      applyEdits(FF) {
        let cF = 0,
          IF = !1,
          KF = this.pendingContextChange;
        return FF.changes.iterChanges(((sF, AF, uF, iF, bF) => {
          if (IF) return;
          let oF = bF.length - (AF - sF);
          if (KF && AF >= KF.to) {
            if (KF.from == sF && KF.to == AF && KF.insert.eq(bF)) return KF = this.pendingContextChange = null, cF += oF, void(this.to += oF);
            KF = null, this.revertPending(FF.state)
          }
          if (sF += cF, (AF += cF) <= this.from) this.from += oF, this.to += oF;
          else if (sF < this.to) {
            if (sF < this.from || AF > this.to || this.to - this.from + bF.length > 3e4) return void(IF = !0);
            this.editContext.updateText(this.toContextPos(sF), this.toContextPos(AF), bF.toString()), this.to += oF
          }
          cF += oF
        })), KF && !IF && this.revertPending(FF.state), !IF
      }
      update(FF) {
        let cF = this.pendingContextChange,
          IF = FF.startState.selection.main;
        this.composing && (this.composing.drifted || !FF.changes.touchesRange(IF.from, IF.to) && FF.transactions.some((FF => !FF.isUserEvent("input.type") && FF.changes.touchesRange(this.from, this.to)))) ? (this.composing.drifted = !0, this.composing.editorBase = FF.changes.mapPos(this.composing.editorBase)) : this.applyEdits(FF) && this.rangeIsValid(FF.state) ? (FF.docChanged || FF.selectionSet || cF) && this.setSelection(FF.state) : (this.pendingContextChange = null, this.reset(FF.state)), (FF.geometryChanged || FF.docChanged || FF.selectionSet) && FF.view.requestMeasure(this.measureReq)
      }
      resetRange(FF) {
        let {
          head: cF
        } = FF.selection.main;
        this.from = Math.max(0, cF - 1e4), this.to = Math.min(FF.doc.length, cF + 1e4)
      }
      reset(FF) {
        this.resetRange(FF), this.editContext.updateText(0, this.editContext.text.length, FF.doc.sliceString(this.from, this.to)), this.setSelection(FF)
      }
      revertPending(FF) {
        let cF = this.pendingContextChange;
        this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(cF.from), this.toContextPos(cF.from + cF.insert.length), FF.doc.sliceString(cF.from, cF.to))
      }
      setSelection(FF) {
        let {
          main: cF
        } = FF.selection, IF = this.toContextPos(Math.max(this.from, Math.min(this.to, cF.anchor))), KF = this.toContextPos(cF.head);
        this.editContext.selectionStart == IF && this.editContext.selectionEnd == KF || this.editContext.updateSelection(IF, KF)
      }
      rangeIsValid(FF) {
        let {
          head: cF
        } = FF.selection.main;
        return !(this.from > 0 && cF - this.from < 500 || this.to < FF.doc.length && this.to - cF < 500 || this.to - this.from > 3e4)
      }
      toEditorPos(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.to - this.from;
        FF = Math.min(FF, cF);
        let IF = this.composing;
        return IF && IF.drifted ? IF.editorBase + (FF - IF.contextBase) : FF + this.from
      }
      toContextPos(FF) {
        let cF = this.composing;
        return cF && cF.drifted ? cF.contextBase + (FF - cF.editorBase) : FF - this.from
      }
      destroy() {
        for (let FF in this.handlers) this.editContext.removeEventListener(FF, this.handlers[FF])
      }
    }
    class Ds {
      get state() {
        return this.viewState.state
      }
      get viewport() {
        return this.viewState.viewport
      }
      get UIF() {
        return this.viewState.UIF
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
        var cF;
        this.plugins = [], this.pluginMap = new Map, this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = !1, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.contentDOM = document.createElement("div"), this.scrollDOM = document.createElement("div"), this.scrollDOM.tabIndex = -1, this.scrollDOM.className = "cm-scroller", this.scrollDOM.appendChild(this.contentDOM), this.announceDOM = document.createElement("div"), this.announceDOM.className = "cm-announced", this.announceDOM.setAttribute("aria-live", "polite"), this.dom = document.createElement("div"), this.dom.appendChild(this.announceDOM), this.dom.appendChild(this.scrollDOM), FF.parent && FF.parent.appendChild(this.dom);
        let {
          dispatch: IF
        } = FF;
        this.dispatchTransactions = FF.dispatchTransactions || IF && (FF => FF.forEach((FF => IF(FF, this)))) || (FF => this.update(FF)), this.dispatch = this.dispatch.bind(this), this._root = FF.root || function(FF) {
          for (; FF;) {
            if (FF && (9 == FF.nodeType || 11 == FF.nodeType && FF.host)) return FF;
            FF = FF.assignedSlot || FF.parentNode
          }
          return null
        }(FF.parent) || document, this.viewState = new Ks(this, FF.state || KF.m.create(FF)), FF.scrollTo && FF.scrollTo.is(mc) && (this.viewState.scrollTarget = FF.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(wc).map((FF => new gc(FF)));
        for (let KF of this.plugins) KF.update(this);
        this.observer = new ps(this), this.inputState = new bK(this), this.inputState.ensureHandlers(this.plugins), this.docView = new XI(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), (null === (cF = document.fonts) || void 0 === cF ? void 0 : cF.ready) && document.fonts.ready.then((() => {
          this.viewState.mustMeasureContent = "refresh", this.requestMeasure()
        }))
      }
      dispatch() {
        for (var FF = arguments.length, cF = new Array(FF), IF = 0; IF < FF; IF++) cF[IF] = arguments[IF];
        let sF = 1 == cF.length && cF[0] instanceof KF.L ? cF : 1 == cF.length && Array.isArray(cF[0]) ? cF[0] : [this.state.update(...cF)];
        this.dispatchTransactions(sF, this)
      }
      update(FF) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.update are not allowed while an update is in progress");
        let cF, IF = !1,
          sF = !1,
          AF = this.state;
        for (let KF of FF) {
          if (KF.startState != AF) throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");
          AF = KF.state
        }
        if (this.destroyed) return void(this.viewState.state = AF);
        let uF = this.hasFocus,
          iF = 0,
          bF = null;
        FF.some((FF => FF.annotation(xK))) ? (this.inputState.notifiedFocused = uF, iF = 1) : uF != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = uF, bF = aK(AF, uF), bF || (iF = 1));
        let oF = this.observer.delayedAndroidKey,
          rF = null;
        if (oF ? (this.observer.clearDelayedAndroidKey(), rF = this.observer.readChange(), (rF && !this.state.doc.eq(AF.doc) || !this.state.selection.eq(AF.selection)) && (rF = null)) : this.observer.clear(), AF.facet(KF.m.phrases) != this.state.facet(KF.m.phrases)) return this.setState(AF);
        cF = rI.create(this, AF, FF), cF.flags |= iF;
        let GF = this.viewState.scrollTarget;
        try {
          this.updateState = 2;
          for (let cF of FF) {
            if (GF && (GF = GF.map(cF.changes)), cF.scrollIntoView) {
              let {
                main: FF
              } = cF.state.selection, {
                x: IF,
                y: sF
              } = this.state.facet(Ds.cursorScrollMargin);
              GF = new hc(FF.empty ? FF : KF.j.cursor(FF.head, FF.head > FF.anchor ? -1 : 1), "nearest", "nearest", sF, IF)
            }
            for (let FF of cF.effects) FF.is(mc) && (GF = FF.value.clip(this.state))
          }
          this.viewState.update(cF, GF), this.bidiCache = xs.update(this.bidiCache, cF.changes), cF.empty || (this.updatePlugins(cF), this.inputState.update(cF)), IF = this.docView.update(cF), this.state.facet(bI) != this.styleModules && this.mountStyles(), sF = this.updateAttrs(), this.showAnnouncements(FF), this.docView.updateSelection(IF, FF.some((FF => FF.isUserEvent("select.pointer"))))
        } finally {
          this.updateState = 0
        }
        if (cF.startState.facet(Gs) != cF.state.facet(Gs) && (this.viewState.mustMeasureContent = !0), (IF || sF || GF || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(), IF && this.docViewUpdate(), !cF.empty)
          for (let KF of this.state.facet(Tc)) try {
            KF(cF)
          } catch (kF) {
            Zc(this.state, kF, "update listener")
          }(bF || rF) && Promise.resolve().then((() => {
            bF && this.state == bF.startState && this.dispatch(bF), rF && !sK(this, rF) && oF.force && sc(this.contentDOM, oF.key, oF.keyCode)
          }))
      }
      setState(FF) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");
        if (this.destroyed) return void(this.viewState.state = FF);
        this.updateState = 2;
        let cF = this.hasFocus;
        try {
          for (let FF of this.plugins) FF.destroy(this);
          this.viewState = new Ks(this, FF), this.plugins = FF.facet(wc).map((FF => new gc(FF))), this.pluginMap.clear();
          for (let FF of this.plugins) FF.update(this);
          this.docView.destroy(), this.docView = new XI(this), this.inputState.ensureHandlers(this.plugins), this.mountStyles(), this.updateAttrs(), this.bidiCache = []
        } finally {
          this.updateState = 0
        }
        cF && this.focus(), this.requestMeasure()
      }
      updatePlugins(FF) {
        let cF = FF.startState.facet(wc),
          IF = FF.state.facet(wc);
        if (cF != IF) {
          let KF = [];
          for (let sF of IF) {
            let IF = cF.indexOf(sF);
            if (IF < 0) KF.push(new gc(sF));
            else {
              let cF = this.plugins[IF];
              cF.mustUpdate = FF, KF.push(cF)
            }
          }
          for (let cF of this.plugins) cF.mustUpdate != FF && cF.destroy(this);
          this.plugins = KF, this.pluginMap.clear()
        } else
          for (let KF of this.plugins) KF.mustUpdate = FF;
        for (let KF = 0; KF < this.plugins.length; KF++) this.plugins[KF].update(this);
        cF != IF && this.inputState.ensureHandlers(this.plugins)
      }
      docViewUpdate() {
        for (let cF of this.plugins) {
          let IF = cF.value;
          if (IF && IF.docViewUpdate) try {
            IF.docViewUpdate(this)
          } catch (FF) {
            Zc(this.state, FF, "doc view update listener")
          }
        }
      }
      measure() {
        let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.destroyed) return;
        if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) return this.measureScheduled = -1, void this.requestMeasure();
        this.measureScheduled = 0, FF && this.observer.forceFlush();
        let cF = null,
          IF = this.viewState.scrollParent,
          KF = this.viewState.getScrollOffset(),
          {
            scrollAnchorPos: sF,
            scrollAnchorHeight: AF
          } = this.viewState;
        Math.abs(KF - this.viewState.scrollOffset) > 1 && (AF = -1), this.viewState.scrollAnchorHeight = -1;
        try {
          for (let FF = 0;; FF++) {
            if (AF < 0)
              if (Ac(IF || this.win)) sF = -1, AF = this.viewState.heightMap.height;
              else {
                let FF = this.viewState.scrollAnchorAt(KF);
                sF = FF.from, AF = FF.top
              } this.updateState = 1;
            let iF = this.viewState.measure();
            if (!iF && !this.measureRequests.length && null == this.viewState.scrollTarget) break;
            if (FF > 5) {
              console.warn(this.measureRequests.length ? "Measure loop restarted more than 5 times" : "Viewport failed to stabilize");
              break
            }
            let bF = [];
            4 & iF || ([this.measureRequests, bF] = [bF, this.measureRequests]);
            let oF = bF.map((FF => {
                try {
                  return FF.read(this)
                } catch (cF) {
                  return Zc(this.state, cF), Cs
                }
              })),
              rF = rI.create(this, this.state, []),
              GF = !1;
            rF.flags |= iF, cF ? cF.flags |= iF : cF = rF, this.updateState = 2, rF.empty || (this.updatePlugins(rF), this.inputState.update(rF), this.updateAttrs(), GF = this.docView.update(rF), GF && this.docViewUpdate());
            for (let FF = 0; FF < bF.length; FF++)
              if (oF[FF] != Cs) try {
                let cF = bF[FF];
                cF.write && cF.write(oF[FF], this)
              } catch (uF) {
                Zc(this.state, uF)
              }
            if (GF && this.docView.updateSelection(!0), !rF.viewportChanged && 0 == this.measureRequests.length) {
              if (this.viewState.editorHeight) {
                if (this.viewState.scrollTarget) {
                  this.docView.scrollIntoView(this.viewState.scrollTarget), this.viewState.scrollTarget = null, AF = -1;
                  continue
                } {
                  let FF = ((sF < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(sF).top) - AF) / this.scaleY;
                  if ((FF > 1 || FF < -1) && (IF == this.scrollDOM || this.hasFocus || Math.max(this.inputState.lastWheelEvent, this.inputState.lastTouchTime) > Date.now() - 100)) {
                    KF += FF, IF ? IF.scrollTop += FF : this.win.scrollBy(0, FF), AF = -1;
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
        if (cF && !cF.empty)
          for (let iF of this.state.facet(Tc)) iF(cF)
      }
      get themeClasses() {
        return Qs + " " + (this.state.facet(ks) ? zs : Ys) + " " + this.state.facet(Gs)
      }
      updateAttrs() {
        let FF = as(this, Wc, {
            class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses
          }),
          cF = {
            spellcheck: "false",
            autocorrect: "off",
            autocapitalize: "off",
            writingsuggestions: "false",
            translate: "no",
            contenteditable: this.state.facet(jc) ? "true" : "false",
            class: "cm-content",
            style: `${fF.tabSize}: ${this.state.tabSize}`,
            role: "textbox",
            "aria-multiline": "true"
          };
        this.state.readOnly && (cF["aria-readonly"] = "true"), as(this, vc, cF);
        let IF = this.observer.ignore((() => {
          let IF = LF(this.contentDOM, this.contentAttrs, cF),
            KF = LF(this.dom, this.editorAttrs, FF);
          return IF || KF
        }));
        return this.editorAttrs = FF, this.contentAttrs = cF, IF
      }
      showAnnouncements(FF) {
        let cF = !0;
        for (let IF of FF)
          for (let FF of IF.effects)
            if (FF.is(Ds.announce)) {
              cF && (this.announceDOM.textContent = ""), cF = !1, this.announceDOM.appendChild(document.createElement("div")).textContent = FF.value
            }
      }
      mountStyles() {
        this.styleModules = this.state.facet(bI);
        let FF = this.state.facet(Ds.cspNonce);
        sF.b.mount(this.root, this.styleModules.concat(Vs).reverse(), FF ? {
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
            for (let cF = 0; cF < this.measureRequests.length; cF++)
              if (this.measureRequests[cF].key === FF.key) return void(this.measureRequests[cF] = FF);
          this.measureRequests.push(FF)
        }
      }
      plugin(FF) {
        let cF = this.pluginMap.get(FF);
        return (void 0 === cF || cF && cF.plugin != FF) && this.pluginMap.set(FF, cF = this.plugins.find((cF => cF.plugin == FF)) || null), cF && cF.update(this).value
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
      moveByChar(FF, cF, IF) {
        return jI(this, FF, mI(this, FF, cF, IF))
      }
      moveByGroup(FF, cF) {
        return jI(this, FF, mI(this, FF, cF, (cF => function(FF, cF, IF) {
          let sF = FF.state.charCategorizer(cF),
            AF = sF(IF);
          return FF => {
            let cF = sF(FF);
            return AF == KF.h.Space && (AF = cF), AF == cF
          }
        }(this, FF.head, cF))))
      }
      visualLineSide(FF, cF) {
        let IF = this.bidiSpans(FF),
          sF = this.textDirectionAt(FF.from),
          AF = IF[cF ? IF.length - 1 : 0];
        return KF.j.cursor(AF.side(cF, sF) + FF.from, AF.forward(!cF, sF) ? 1 : -1)
      }
      moveToLineBoundary(FF, cF) {
        return function(FF, cF, IF, sF) {
          let AF = hI(FF, cF.head, cF.assoc || -1),
            uF = sF && AF.type == aF.Text && (FF.lineWrapping || AF.widgetLineBreaks) ? FF.coordsAtPos(cF.assoc < 0 && cF.head > AF.from ? cF.head - 1 : cF.head) : null;
          if (uF) {
            let cF = FF.dom.getBoundingClientRect(),
              sF = FF.textDirectionAt(AF.from),
              iF = FF.posAtCoords({
                x: IF == (sF == oc.LTR) ? cF.right - 1 : cF.left + 1,
                y: (uF.top + uF.bottom) / 2
              });
            if (null != iF) return KF.j.cursor(iF, IF ? -1 : 1)
          }
          return KF.j.cursor(IF ? AF.to : AF.from, IF ? -1 : 1)
        }(this, FF, cF, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2])
      }
      moveVertically(FF, cF, IF) {
        return jI(this, FF, function(FF, cF, IF, sF) {
          let AF = cF.head,
            uF = IF ? 1 : -1;
          if (AF == (IF ? FF.state.doc.length : 0)) return KF.j.cursor(AF, cF.assoc);
          let iF, bF = cF.goalColumn,
            oF = FF.contentDOM.getBoundingClientRect(),
            rF = FF.coordsAtPos(AF, cF.assoc || ((cF.empty ? IF : cF.head == cF.from) ? 1 : -1)),
            GF = FF.documentTop;
          if (rF) null == bF && (bF = rF.left - oF.left), iF = uF < 0 ? rF.top : rF.bottom;
          else {
            let cF = FF.viewState.lineBlockAt(AF);
            null == bF && (bF = Math.min(oF.right - oF.left, FF.defaultCharacterWidth * (AF - cF.from))), iF = (uF < 0 ? cF.top : cF.bottom) + GF
          }
          let kF = oF.left + bF,
            QF = FF.viewState.heightOracle.textHeight >> 1,
            YF = null !== sF && void 0 !== sF ? sF : QF;
          for (let zF = 0;; zF += QF) {
            let cF = iF + (YF + zF) * uF,
              sF = wI(FF, {
                x: kF,
                y: cF
              }, !1, uF);
            if (IF ? cF > oF.bottom : cF < oF.top) return KF.j.cursor(sF.pos, sF.assoc);
            let AF = FF.coordsAtPos(sF.pos, sF.assoc),
              rF = AF ? (AF.top + AF.bottom) / 2 : 0;
            if (!AF || (IF ? rF > iF : rF < iF)) return KF.j.cursor(sF.pos, sF.assoc, void 0, bF)
          }
        }(this, FF, cF, IF))
      }
      domAtPos(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return this.docView.domAtPos(FF, cF)
      }
      posAtDOM(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.docView.posFromDOM(FF, cF)
      }
      posAtCoords(FF) {
        let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this.readMeasured();
        let IF = wI(this, FF, cF);
        return IF && IF.pos
      }
      posAndSideAtCoords(FF) {
        let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return this.readMeasured(), wI(this, FF, cF)
      }
      coordsAtPos(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.readMeasured();
        let IF = this.docView.coordsAt(FF, cF);
        if (!IF || IF.left == IF.right) return IF;
        let KF = this.state.doc.lineAt(FF),
          sF = this.bidiSpans(KF);
        return wF(IF, sF[Vc.find(sF, FF - KF.from, -1, cF)].dir == oc.LTR == cF > 0)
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
        return !this.state.facet(Hc) || FF < this.viewport.from || FF > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(FF))
      }
      get lineWrapping() {
        return this.viewState.heightOracle.lineWrapping
      }
      bidiSpans(FF) {
        if (FF.length > Ls) return ec(FF.length);
        let cF, IF = this.textDirectionAt(FF.from);
        for (let sF of this.bidiCache)
          if (sF.from == FF.from && sF.dir == IF && (sF.fresh || tc(sF.isolates, cF = AI(this, FF)))) return sF.order;
        cF || (cF = AI(this, FF));
        let KF = Mc(FF.text, IF, cF);
        return this.bidiCache.push(new xs(FF.from, FF.to, IF, cF, !0, KF)), KF
      }
      get hasFocus() {
        var FF;
        return (this.dom.ownerDocument.hasFocus() || fF.safari && (null === (FF = this.inputState) || void 0 === FF ? void 0 : FF.lastContextMenu) > Date.now() - 3e4) && this.root.activeElement == this.contentDOM
      }
      focus() {
        this.observer.ignore((() => {
          Ic(this.contentDOM), this.docView.updateSelection()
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
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var IF, sF, AF, uF;
        return mc.of(new hc("number" == typeof FF ? KF.j.cursor(FF) : FF, null !== (IF = cF.y) && void 0 !== IF ? IF : "nearest", null !== (sF = cF.x) && void 0 !== sF ? sF : "nearest", null !== (AF = cF.yMargin) && void 0 !== AF ? AF : 5, null !== (uF = cF.xMargin) && void 0 !== uF ? uF : 5))
      }
      scrollSnapshot() {
        let {
          scrollTop: FF,
          scrollLeft: cF
        } = this.scrollDOM, IF = this.viewState.scrollAnchorAt(FF);
        return mc.of(new hc(KF.j.cursor(IF.from), "start", "start", IF.top - FF, cF, !0))
      }
      setTabFocusMode(FF) {
        null == FF ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : "boolean" == typeof FF ? this.inputState.tabFocusMode = FF ? 0 : -1 : 0 != this.inputState.tabFocusMode && (this.inputState.tabFocusMode = Date.now() + FF)
      }
      static domEventHandlers(FF) {
        return Ec.define((() => ({})), {
          eventHandlers: FF
        })
      }
      static domEventObservers(FF) {
        return Ec.define((() => ({})), {
          eventObservers: FF
        })
      }
      static theme(FF, cF) {
        let IF = sF.b.newName(),
          KF = [Gs.of(IF), bI.of(Ss(`.${IF}`, FF))];
        return cF && cF.dark && KF.push(ks.of(!0)), KF
      }
      static baseTheme(FF) {
        return KF.q.lowest(bI.of(Ss("." + Qs, FF, Bs)))
      }
      static findFromDOM(FF) {
        var cF;
        let IF = FF.querySelector(".cm-content"),
          KF = IF && kI.get(IF) || kI.get(FF);
        return (null === (cF = null === KF || void 0 === KF ? void 0 : KF.root) || void 0 === cF ? void 0 : cF.view) || null
      }
    }
    Ds.styleModule = bI, Ds.inputHandler = dc, Ds.clipboardInputFilter = yc, Ds.clipboardOutputFilter = lc, Ds.scrollHandler = Uc, Ds.focusChangeEffect = Xc, Ds.perLineTextDirection = Hc, Ds.exceptionSink = Pc, Ds.updateListener = Tc, Ds.editable = jc, Ds.mouseSelectionStyle = qc, Ds.dragMovesSelection = ac, Ds.clickAddsSelectionRange = xc, Ds.dK = FI, Ds.blockWrappers = cI, Ds.outerDecorations = II, Ds.atomicRanges = KI, Ds.bidiIsolatedRanges = sI, Ds.cursorScrollMargin = KF.n.define({
      combine: FF => {
        let cF = 5,
          IF = 5;
        for (let KF of FF) "number" == typeof KF ? cF = IF = KF : ({
          x: cF,
          y: IF
        } = KF);
        return {
          x: cF,
          y: IF
        }
      }
    }), Ds.scrollMargins = uI, Ds.darkTheme = ks, Ds.cspNonce = KF.n.define({
      combine: FF => FF.length ? FF[0] : ""
    }), Ds.contentAttributes = vc, Ds.editorAttributes = Wc, Ds.lineWrapping = Ds.contentAttributes.of({
      class: "cm-lineWrapping"
    }), Ds.announce = KF.C.define();
    const Ls = 4096,
      Cs = {};
    class xs {
      constructor(FF, cF, IF, KF, sF, AF) {
        this.from = FF, this.to = cF, this.dir = IF, this.isolates = KF, this.fresh = sF, this.order = AF
      }
      static update(FF, cF) {
        if (cF.empty && !FF.some((FF => FF.fresh))) return FF;
        let IF = [],
          KF = FF.length ? FF[FF.length - 1].dir : oc.LTR;
        for (let sF = Math.max(0, FF.length - 10); sF < FF.length; sF++) {
          let AF = FF[sF];
          AF.dir != KF || cF.touchesRange(AF.from, AF.to) || IF.push(new xs(cF.mapPos(AF.from, 1), cF.mapPos(AF.to, -1), AF.dir, AF.isolates, !1, AF.order))
        }
        return IF
      }
    }

    function as(FF, cF, IF) {
      for (let KF = FF.state.facet(cF), sF = KF.length - 1; sF >= 0; sF--) {
        let cF = KF[sF],
          AF = "function" == typeof cF ? cF(FF) : cF;
        AF && MF(AF, IF)
      }
      return IF
    }
    const qs = fF.mac ? "mac" : fF.windows ? "win" : fF.linux ? "linux" : "key";

    function Ps(FF, cF, IF) {
      return cF.altKey && (FF = "Alt-" + FF), cF.ctrlKey && (FF = "Ctrl-" + FF), cF.metaKey && (FF = "Meta-" + FF), !1 !== IF && cF.shiftKey && (FF = "Shift-" + FF), FF
    }
    const Ts = KF.q.default(Ds.domEventHandlers({
        keydown: (FF, cF) => hs(ys(cF.state), FF, cF, "editor")
      })),
      ds = KF.n.define({
        enables: Ts
      }),
      Xs = new WeakMap;

    function ys(FF) {
      let cF = FF.facet(ds),
        IF = Xs.get(cF);
      return IF || Xs.set(cF, IF = function(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qs,
          IF = Object.create(null),
          KF = Object.create(null),
          sF = (FF, cF) => {
            let IF = KF[FF];
            if (null == IF) KF[FF] = cF;
            else if (IF != cF) throw new Error("Key binding " + FF + " is used both as a regular binding and as a multi-stroke prefix")
          },
          AF = (FF, KF, AF, uF, iF) => {
            var bF, oF;
            let rF = IF[FF] || (IF[FF] = Object.create(null)),
              GF = KF.split(/ (?!$)/).map((FF => function(FF, cF) {
                const IF = FF.split(/-(?!$)/);
                let KF, sF, AF, uF, iF = IF[IF.length - 1];
                "Space" == iF && (iF = " ");
                for (let bF = 0; bF < IF.length - 1; ++bF) {
                  const FF = IF[bF];
                  if (/^(cmd|meta|m)$/i.test(FF)) uF = !0;
                  else if (/^a(lt)?$/i.test(FF)) KF = !0;
                  else if (/^(c|ctrl|control)$/i.test(FF)) sF = !0;
                  else if (/^s(hift)?$/i.test(FF)) AF = !0;
                  else {
                    if (!/^mod$/i.test(FF)) throw new Error("Unrecognized modifier name: " + FF);
                    "mac" == cF ? uF = !0 : sF = !0
                  }
                }
                return KF && (iF = "Alt-" + iF), sF && (iF = "Ctrl-" + iF), uF && (iF = "Meta-" + iF), AF && (iF = "Shift-" + iF), iF
              }(FF, cF)));
            for (let cF = 1; cF < GF.length; cF++) {
              let IF = GF.slice(0, cF).join(" ");
              sF(IF, !0), rF[IF] || (rF[IF] = {
                preventDefault: !0,
                stopPropagation: !1,
                run: [cF => {
                  let KF = Hs = {
                    view: cF,
                    prefix: IF,
                    scope: FF
                  };
                  return setTimeout((() => {
                    Hs == KF && (Hs = null)
                  }), Os), !0
                }]
              })
            }
            let kF = GF.join(" ");
            sF(kF, !1);
            let QF = rF[kF] || (rF[kF] = {
              preventDefault: !1,
              stopPropagation: !1,
              run: (null === (oF = null === (bF = rF._any) || void 0 === bF ? void 0 : bF.run) || void 0 === oF ? void 0 : oF.slice()) || []
            });
            AF && QF.run.push(AF), uF && (QF.preventDefault = !0), iF && (QF.stopPropagation = !0)
          };
        for (let uF of FF) {
          let FF = uF.scope ? uF.scope.split(" ") : ["editor"];
          if (uF.any)
            for (let cF of FF) {
              let FF = IF[cF] || (IF[cF] = Object.create(null));
              FF._any || (FF._any = {
                preventDefault: !1,
                stopPropagation: !1,
                run: []
              });
              let {
                any: KF
              } = uF;
              for (let cF in FF) FF[cF].run.push((FF => KF(FF, Us)))
            }
          let KF = uF[cF] || uF.key;
          if (KF)
            for (let cF of FF) AF(cF, KF, uF.run, uF.preventDefault, uF.stopPropagation), uF.shift && AF(cF, "Shift-" + KF, uF.shift, uF.preventDefault, uF.stopPropagation)
        }
        return IF
      }(cF.reduce(((FF, cF) => FF.concat(cF)), []))), IF
    }

    function ls(FF, cF, IF) {
      return hs(ys(FF.state), cF, FF, IF)
    }
    let Hs = null;
    const Os = 4e3;
    let Us = null;

    function hs(FF, cF, IF, sF) {
      Us = cF;
      let oF = function(FF) {
          var cF = !(iF && FF.metaKey && FF.shiftKey && !FF.ctrlKey && !FF.altKey || bF && FF.shiftKey && FF.key && 1 == FF.key.length || "Unidentified" == FF.key) && FF.key || (FF.shiftKey ? uF : AF)[FF.keyCode] || FF.key || "Unidentified";
          return "Esc" == cF && (cF = "Escape"), "Del" == cF && (cF = "Delete"), "Left" == cF && (cF = "ArrowLeft"), "Up" == cF && (cF = "ArrowUp"), "Right" == cF && (cF = "ArrowRight"), "Down" == cF && (cF = "ArrowDown"), cF
        }(cF),
        rF = (0, KF.O)(oF, 0),
        GF = (0, KF.R)(rF) == oF.length && " " != oF,
        kF = "",
        QF = !1,
        YF = !1,
        zF = !1;
      Hs && Hs.view == IF && Hs.scope == sF && (kF = Hs.prefix + " ", QK.indexOf(cF.keyCode) < 0 && (YF = !0, Hs = null));
      let BF, JF, SF = new Set,
        VF = FF => {
          if (FF) {
            for (let cF of FF.run)
              if (!SF.has(cF) && (SF.add(cF), cF(IF))) return FF.stopPropagation && (zF = !0), !0;
            FF.preventDefault && (FF.stopPropagation && (zF = !0), YF = !0)
          }
          return !1
        },
        tF = FF[sF];
      return tF && (VF(tF[kF + Ps(oF, cF, !GF)]) ? QF = !0 : !GF || !(cF.altKey || cF.metaKey || cF.ctrlKey) || fF.windows && cF.ctrlKey && cF.altKey || fF.mac && cF.altKey && !cF.ctrlKey && !cF.metaKey || !(BF = AF[cF.keyCode]) || BF == oF ? GF && cF.shiftKey && VF(tF[kF + Ps(oF, cF, !0)]) && (QF = !0) : (VF(tF[kF + Ps(BF, cF, !0)]) || cF.shiftKey && (JF = uF[cF.keyCode]) != oF && JF != BF && VF(tF[kF + Ps(JF, cF, !1)])) && (QF = !0), !QF && VF(tF._any) && (QF = !0)), YF && (QF = !0), QF && zF && cF.stopPropagation(), Us = null, QF
    }
    class ms {
      constructor(FF, cF, IF, KF, sF) {
        this.className = FF, this.left = cF, this.top = IF, this.width = KF, this.height = sF
      }
      draw() {
        let FF = document.createElement("div");
        return FF.className = this.className, this.adjust(FF), FF
      }
      update(FF, cF) {
        return cF.className == this.className && (this.adjust(FF), !0)
      }
      adjust(FF) {
        FF.style.left = this.left + "px", FF.style.top = this.top + "px", null != this.width && (FF.style.width = this.width + "px"), FF.style.height = this.height + "px"
      }
      eq(FF) {
        return this.left == FF.left && this.top == FF.top && this.width == FF.width && this.height == FF.height && this.className == FF.className
      }
      static forRange(FF, cF, IF) {
        if (IF.empty) {
          let KF = FF.coordsAtPos(IF.head, IF.assoc || 1);
          if (!KF) return [];
          let sF = ns(FF);
          return [new ms(cF, KF.left - sF.left, KF.top - sF.top, null, KF.bottom - KF.top)]
        }
        return function(FF, cF, IF) {
          if (IF.to <= FF.viewport.from || IF.from >= FF.viewport.to) return [];
          let KF = Math.max(IF.from, FF.viewport.from),
            sF = Math.min(IF.to, FF.viewport.to),
            AF = FF.textDirection == oc.LTR,
            uF = FF.contentDOM,
            iF = uF.getBoundingClientRect(),
            bF = ns(FF),
            oF = uF.querySelector(".cm-line"),
            rF = oF && window.getComputedStyle(oF),
            GF = iF.left + (rF ? parseInt(rF.paddingLeft) + Math.min(0, parseInt(rF.textIndent)) : 0),
            kF = iF.right - (rF ? parseInt(rF.paddingRight) : 0),
            QF = hI(FF, KF, 1),
            YF = hI(FF, sF, -1),
            zF = QF.type == aF.Text ? QF : null,
            BF = YF.type == aF.Text ? YF : null;
          zF && (FF.lineWrapping || QF.widgetLineBreaks) && (zF = Zs(FF, KF, 1, zF));
          BF && (FF.lineWrapping || YF.widgetLineBreaks) && (BF = Zs(FF, sF, -1, BF));
          if (zF && BF && zF.from == BF.from && zF.to == BF.to) return SF(VF(IF.from, IF.to, zF));
          {
            let cF = zF ? VF(IF.from, null, zF) : tF(QF, !1),
              KF = BF ? VF(null, IF.to, BF) : tF(YF, !0),
              sF = [];
            return (zF || QF).to < (BF || YF).from - (zF && BF ? 1 : 0) || QF.widgetLineBreaks > 1 && cF.bottom + FF.defaultLineHeight / 2 < KF.top ? sF.push(JF(GF, cF.bottom, kF, KF.top)) : cF.bottom < KF.top && FF.elementAtHeight((cF.bottom + KF.top) / 2).type == aF.Text && (cF.bottom = KF.top = (cF.bottom + KF.top) / 2), SF(cF).concat(sF).concat(SF(KF))
          }

          function JF(FF, IF, KF, sF) {
            return new ms(cF, FF - bF.left, IF - bF.top, Math.max(0, KF - FF), sF - IF)
          }

          function SF(FF) {
            let {
              top: cF,
              bottom: IF,
              horizontal: KF
            } = FF, sF = [];
            for (let AF = 0; AF < KF.length; AF += 2) sF.push(JF(KF[AF], cF, KF[AF + 1], IF));
            return sF
          }

          function VF(cF, IF, KF) {
            let sF = 1e9,
              uF = -1e9,
              iF = [];

            function bF(cF, IF, bF, oF, rF) {
              let QF = FF.coordsAtPos(cF, cF == KF.to ? -2 : 2),
                YF = FF.coordsAtPos(bF, bF == KF.from ? 2 : -2);
              QF && YF && (sF = Math.min(QF.top, YF.top, sF), uF = Math.max(QF.bottom, YF.bottom, uF), rF == oc.LTR ? iF.push(AF && IF ? GF : QF.left, AF && oF ? kF : YF.right) : iF.push(!AF && oF ? GF : YF.left, !AF && IF ? kF : QF.right))
            }
            let oF = null !== cF && void 0 !== cF ? cF : KF.from,
              rF = null !== IF && void 0 !== IF ? IF : KF.to;
            for (let AF of FF.UIF)
              if (AF.to > oF && AF.from < rF)
                for (let KF = Math.max(AF.from, oF), sF = Math.min(AF.to, rF);;) {
                  let AF = FF.state.doc.lineAt(KF);
                  for (let uF of FF.bidiSpans(AF)) {
                    let FF = uF.from + AF.from,
                      iF = uF.to + AF.from;
                    if (FF >= sF) break;
                    iF > KF && bF(Math.max(FF, KF), null == cF && FF <= oF, Math.min(iF, sF), null == IF && iF >= rF, uF.dir)
                  }
                  if (KF = AF.to + 1, KF >= sF) break
                }
            return 0 == iF.length && bF(oF, null == cF, rF, null == IF, FF.textDirection), {
              top: sF,
              bottom: uF,
              horizontal: iF
            }
          }

          function tF(FF, cF) {
            let IF = iF.top + (cF ? FF.top : FF.bottom);
            return {
              top: IF,
              bottom: IF,
              horizontal: []
            }
          }
        }(FF, cF, IF)
      }
    }

    function ns(FF) {
      let cF = FF.scrollDOM.getBoundingClientRect();
      return {
        left: (FF.textDirection == oc.LTR ? cF.left : cF.right - FF.scrollDOM.clientWidth * FF.scaleX) - FF.scrollDOM.scrollLeft * FF.scaleX,
        top: cF.top - FF.scrollDOM.scrollTop * FF.scaleY
      }
    }

    function Zs(FF, cF, IF, KF) {
      let sF = FF.coordsAtPos(cF, 2 * IF);
      if (!sF) return KF;
      let AF = FF.dom.getBoundingClientRect(),
        uF = (sF.top + sF.bottom) / 2,
        iF = FF.posAtCoords({
          x: AF.left + 1,
          y: uF
        }),
        bF = FF.posAtCoords({
          x: AF.right - 1,
          y: uF
        });
      return null == iF || null == bF ? KF : {
        from: Math.max(KF.from, Math.min(iF, bF)),
        to: Math.min(KF.to, Math.max(iF, bF))
      }
    }
    class Ns {
      constructor(FF, cF) {
        this.view = FF, this.layer = cF, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = {
          read: this.measure.bind(this),
          write: this.draw.bind(this)
        }, this.dom = FF.scrollDOM.appendChild(document.createElement("div")), this.dom.classList.add("cm-layer"), cF.above && this.dom.classList.add("cm-layer-above"), cF.class && this.dom.classList.add(cF.class), this.scale(), this.dom.setAttribute("aria-hidden", "true"), this.setOrder(FF.state), FF.requestMeasure(this.measureReq), cF.mount && cF.mount(this.dom, FF)
      }
      update(FF) {
        FF.startState.facet(ws) != FF.state.facet(ws) && this.setOrder(FF.state), (this.layer.update(FF, this.dom) || FF.geometryChanged) && (this.scale(), FF.view.requestMeasure(this.measureReq))
      }
      docViewUpdate(FF) {
        !1 !== this.layer.updateOnDocViewUpdate && FF.requestMeasure(this.measureReq)
      }
      setOrder(FF) {
        let cF = 0,
          IF = FF.facet(ws);
        for (; cF < IF.length && IF[cF] != this.layer;) cF++;
        this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - cF)
      }
      measure() {
        return this.layer.markers(this.view)
      }
      scale() {
        let {
          scaleX: FF,
          scaleY: cF
        } = this.view;
        FF == this.scaleX && cF == this.scaleY || (this.scaleX = FF, this.scaleY = cF, this.dom.style.transform = `scale(${1/FF}, ${1/cF})`)
      }
      draw(FF) {
        if (FF.length != this.drawn.length || FF.some(((FF, cF) => {
            return IF = FF, KF = this.drawn[cF], !(IF.constructor == KF.constructor && IF.eq(KF));
            var IF, KF
          }))) {
          let cF = this.dom.firstChild,
            IF = 0;
          for (let KF of FF) KF.update && cF && KF.constructor && this.drawn[IF].constructor && KF.update(cF, this.drawn[IF]) ? (cF = cF.nextSibling, IF++) : this.dom.insertBefore(KF.draw(), cF);
          for (; cF;) {
            let FF = cF.nextSibling;
            cF.remove(), cF = FF
          }
          this.drawn = FF, fF.webkit && (this.dom.style.display = this.dom.firstChild ? "" : "none")
        }
      }
      destroy() {
        this.layer.destroy && this.layer.destroy(this.dom, this.view), this.dom.remove()
      }
    }
    const ws = KF.n.define();

    function Es(FF) {
      return [Ec.define((cF => new Ns(cF, FF))), ws.of(FF)]
    }
    const gs = KF.n.define({
      combine: FF => (0, KF.S)(FF, {
        cursorBlinkRate: 1200,
        drawRangeCursor: !0,
        iosSelectionHandles: !0
      }, {
        cursorBlinkRate: (FF, cF) => Math.min(FF, cF),
        drawRangeCursor: (FF, cF) => FF || cF
      })
    });

    function Ws() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [gs.of(FF), FA, IA, KA, Oc.of(!0)]
    }

    function vs(FF) {
      return FF.startState.facet(gs) != FF.state.facet(gs)
    }
    const FA = Es({
      above: !0,
      markers(FF) {
        let {
          state: cF
        } = FF, IF = cF.facet(gs), sF = [];
        for (let AF of cF.selection.xB) {
          let uF = AF == cF.selection.main;
          if (AF.empty || IF.drawRangeCursor && !(uF && fF.ios && IF.iosSelectionHandles)) {
            let cF = uF ? "cm-cursor cm-cursor-primary" : "cm-cursor cm-cursor-secondary",
              IF = AF.empty ? AF : KF.j.cursor(AF.head, AF.assoc);
            for (let KF of ms.forRange(FF, cF, IF)) sF.push(KF)
          }
        }
        return sF
      },
      update(FF, cF) {
        FF.transactions.some((FF => FF.selection)) && (cF.style.animationName = "cm-blink" == cF.style.animationName ? "cm-blink2" : "cm-blink");
        let IF = vs(FF);
        return IF && cA(FF.state, cF), FF.docChanged || FF.selectionSet || IF
      },
      mount(FF, cF) {
        cA(cF.state, FF)
      },
      class: "cm-cursorLayer"
    });

    function cA(FF, cF) {
      cF.style.animationDuration = FF.facet(gs).cursorBlinkRate + "ms"
    }
    const IA = Es({
        above: !1,
        markers(FF) {
          let cF = [],
            {
              main: IF,
              xB: sF
            } = FF.state.selection;
          for (let KF of sF)
            if (!KF.empty)
              for (let IF of ms.forRange(FF, "cm-selectionBackground", KF)) cF.push(IF);
          if (fF.ios && !IF.empty && FF.state.facet(gs).iosSelectionHandles) {
            for (let sF of ms.forRange(FF, "cm-selectionHandle cm-selectionHandle-start", KF.j.cursor(IF.from, 1))) cF.push(sF);
            for (let sF of ms.forRange(FF, "cm-selectionHandle cm-selectionHandle-end", KF.j.cursor(IF.to, 1))) cF.push(sF)
          }
          return cF
        },
        update: (FF, cF) => FF.docChanged || FF.selectionSet || FF.viewportChanged || vs(FF),
        class: "cm-selectionLayer"
      }),
      KA = KF.q.highest(Ds.theme({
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
      sA = KF.C.define({
        map: (FF, cF) => null == FF ? null : cF.mapPos(FF)
      }),
      AA = KF.D.define({
        create: () => null,
        update: (FF, cF) => (null != FF && (FF = cF.changes.mapPos(FF)), cF.effects.reduce(((FF, cF) => cF.is(sA) ? cF.value : FF), FF))
      }),
      uA = Ec.fromClass(class {
        constructor(FF) {
          this.view = FF, this.cursor = null, this.measureReq = {
            read: this.readPos.bind(this),
            write: this.drawCursor.bind(this)
          }
        }
        update(FF) {
          var cF;
          let IF = FF.state.field(AA);
          null == IF ? null != this.cursor && (null === (cF = this.cursor) || void 0 === cF || cF.remove(), this.cursor = null) : (this.cursor || (this.cursor = this.view.scrollDOM.appendChild(document.createElement("div")), this.cursor.className = "cm-dropCursor"), (FF.startState.field(AA) != IF || FF.docChanged || FF.geometryChanged) && this.view.requestMeasure(this.measureReq))
        }
        readPos() {
          let {
            view: FF
          } = this, cF = FF.state.field(AA), IF = null != cF && FF.coordsAtPos(cF);
          if (!IF) return null;
          let KF = FF.scrollDOM.getBoundingClientRect();
          return {
            left: IF.left - KF.left + FF.scrollDOM.scrollLeft * FF.scaleX,
            top: IF.top - KF.top + FF.scrollDOM.scrollTop * FF.scaleY,
            height: IF.bottom - IF.top
          }
        }
        drawCursor(FF) {
          if (this.cursor) {
            let {
              scaleX: cF,
              scaleY: IF
            } = this.view;
            FF ? (this.cursor.style.left = FF.left / cF + "px", this.cursor.style.top = FF.top / IF + "px", this.cursor.style.height = FF.height / IF + "px") : this.cursor.style.left = "-100000px"
          }
        }
        destroy() {
          this.cursor && this.cursor.remove()
        }
        setDropPos(FF) {
          this.view.state.field(AA) != FF && this.view.dispatch({
            effects: sA.of(FF)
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

    function iA() {
      return [AA, uA]
    }

    function bA(FF, cF, IF, KF, sF) {
      cF.lastIndex = 0;
      for (let AF, uF = FF.iterRange(IF, KF), iF = IF; !uF.next().done; iF += uF.value.length)
        if (!uF.lineBreak)
          for (; AF = cF.exec(uF.value);) sF(iF + AF.index, AF)
    }
    class oA {
      constructor(FF) {
        const {
          regexp: cF,
          decoration: IF,
          decorate: KF,
          boundary: sF,
          maxLength: AF = 1e3
        } = FF;
        if (!cF.global) throw new RangeError("The regular expression given to MatchDecorator should have its 'g' flag set");
        if (this.regexp = cF, KF) this.addMatch = (FF, cF, IF, sF) => KF(sF, IF, IF + FF[0].length, FF, cF);
        else if ("function" == typeof IF) this.addMatch = (FF, cF, KF, sF) => {
          let AF = IF(FF, cF, KF);
          AF && sF(KF, KF + FF[0].length, AF)
        };
        else {
          if (!IF) throw new RangeError("Either 'decorate' or 'decoration' should be provided to MatchDecorator");
          this.addMatch = (FF, cF, KF, sF) => sF(KF, KF + FF[0].length, IF)
        }
        this.boundary = sF, this.maxLength = AF
      }
      createDeco(FF) {
        let cF = new KF.t,
          IF = cF.add.bind(cF);
        for (let {
            from: KF,
            to: sF
          }
          of
          function(FF, cF) {
            let IF = FF.UIF;
            if (1 == IF.length && IF[0].from == FF.viewport.from && IF[0].to == FF.viewport.to) return IF;
            let KF = [];
            for (let {
                from: sF,
                to: AF
              }
              of IF) sF = Math.max(FF.state.doc.lineAt(sF).from, sF - cF), AF = Math.min(FF.state.doc.lineAt(AF).to, AF + cF), KF.length && KF[KF.length - 1].to >= sF ? KF[KF.length - 1].to = AF : KF.push({
              from: sF,
              to: AF
            });
            return KF
          }(FF, this.maxLength)) bA(FF.state.doc, this.regexp, KF, sF, ((cF, KF) => this.addMatch(KF, FF, cF, IF)));
        return cF.finish()
      }
      updateDeco(FF, cF) {
        let IF = 1e9,
          KF = -1;
        return FF.docChanged && FF.changes.iterChanges(((cF, sF, AF, uF) => {
          uF >= FF.view.viewport.from && AF <= FF.view.viewport.to && (IF = Math.min(AF, IF), KF = Math.max(uF, KF))
        })), FF.viewportMoved || KF - IF > 1e3 ? this.createDeco(FF.view) : KF > -1 ? this.updateRange(FF.view, cF.map(FF.changes), IF, KF) : cF
      }
      updateRange(FF, cF, IF, KF) {
        for (let sF of FF.UIF) {
          let AF = Math.max(sF.from, IF),
            uF = Math.min(sF.to, KF);
          if (uF >= AF) {
            let IF = FF.state.doc.lineAt(AF),
              KF = IF.to < uF ? FF.state.doc.lineAt(uF) : IF,
              iF = Math.max(sF.from, IF.from),
              bF = Math.min(sF.to, KF.to);
            if (this.boundary) {
              for (; AF > IF.from; AF--)
                if (this.boundary.test(IF.text[AF - 1 - IF.from])) {
                  iF = AF;
                  break
                } for (; uF < KF.to; uF++)
                if (this.boundary.test(KF.text[uF - KF.from])) {
                  bF = uF;
                  break
                }
            }
            let oF, rF = [],
              GF = (FF, cF, IF) => rF.push(IF.range(FF, cF));
            if (IF == KF)
              for (this.regexp.lastIndex = iF - IF.from;
                (oF = this.regexp.exec(IF.text)) && oF.index < bF - IF.from;) this.addMatch(oF, FF, oF.index + IF.from, GF);
            else bA(FF.state.doc, this.regexp, iF, bF, ((cF, IF) => this.addMatch(IF, FF, cF, GF)));
            cF = cF.update({
              filterFrom: iF,
              filterTo: bF,
              filter: (FF, cF) => FF < iF || cF > bF,
              add: rF
            })
          }
        }
        return cF
      }
    }
    const rA = null != /x/.unicode ? "gu" : "g",
      GA = new RegExp("[\0-\b\n-\x1f\x7f-\x9f\xad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]", rA),
      kA = {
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
    let QA = null;
    const YA = KF.n.define({
      combine(FF) {
        let cF = (0, KF.S)(FF, {
          render: null,
          specialChars: GA,
          addSpecialChars: null
        });
        return (cF.replaceTabs = ! function() {
          var FF;
          if (null == QA && "undefined" != typeof document && document.body) {
            let cF = document.body.style;
            QA = null != (null !== (FF = cF.tabSize) && void 0 !== FF ? FF : cF.MozTabSize)
          }
          return QA || !1
        }()) && (cF.specialChars = new RegExp("\t|" + cF.specialChars.source, rA)), cF.addSpecialChars && (cF.specialChars = new RegExp(cF.specialChars.source + "|" + cF.addSpecialChars.source, rA)), cF
      }
    });

    function zA() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [YA.of(FF), BA || (BA = Ec.fromClass(class {
        constructor(FF) {
          this.view = FF, this.dK = qF.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(FF.state.facet(YA)), this.dK = this.decorator.createDeco(FF)
        }
        makeDecorator(FF) {
          return new oA({
            regexp: FF.specialChars,
            decoration: (cF, IF, sF) => {
              let {
                doc: AF
              } = IF.state, uF = (0, KF.O)(cF[0], 0);
              if (9 == uF) {
                let FF = AF.lineAt(sF),
                  cF = IF.state.tabSize,
                  uF = (0, KF.W)(FF.text, cF, sF - FF.from);
                return qF.replace({
                  widget: new SA((cF - uF % cF) * this.view.defaultCharacterWidth / this.view.scaleX)
                })
              }
              return this.decorationCache[uF] || (this.decorationCache[uF] = qF.replace({
                widget: new JA(FF, uF)
              }))
            },
            boundary: FF.replaceTabs ? void 0 : /[^]/
          })
        }
        update(FF) {
          let cF = FF.state.facet(YA);
          FF.startState.facet(YA) != cF ? (this.decorator = this.makeDecorator(cF), this.dK = this.decorator.createDeco(FF.view)) : this.dK = this.decorator.updateDeco(FF, this.dK)
        }
      }, {
        dK: FF => FF.dK
      }))]
    }
    let BA = null;
    class JA extends xF {
      constructor(FF, cF) {
        super(), this.options = FF, this.code = cF
      }
      eq(FF) {
        return FF.code == this.code
      }
      toDOM(FF) {
        let cF = function(FF) {
            return FF >= 32 ? "\u2022" : 10 == FF ? "\u2424" : String.fromCharCode(9216 + FF)
          }(this.code),
          IF = FF.state.phrase("Control character") + " " + (kA[this.code] || "0x" + this.code.toString(16)),
          KF = this.options.render && this.options.render(this.code, IF, cF);
        if (KF) return KF;
        let sF = document.createElement("span");
        return sF.textContent = cF, sF.title = IF, sF.setAttribute("aria-label", IF), sF.className = "cm-specialChar", sF
      }
      ignoreEvent() {
        return !1
      }
    }
    class SA extends xF {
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

    function VA() {
      return RA
    }
    const tA = qF.line({
        class: "cm-activeLine"
      }),
      RA = Ec.fromClass(class {
        constructor(FF) {
          this.dK = this.getDeco(FF)
        }
        update(FF) {
          (FF.docChanged || FF.selectionSet) && (this.dK = this.getDeco(FF.view))
        }
        getDeco(FF) {
          let cF = -1,
            IF = [];
          for (let KF of FF.state.selection.xB) {
            let sF = FF.lineBlockAt(KF.head);
            sF.from > cF && (IF.push(tA.range(sF.from)), cF = sF.from)
          }
          return qF.set(IF)
        }
      }, {
        dK: FF => FF.dK
      });
    class pA extends xF {
      constructor(FF) {
        super(), this.content = FF
      }
      toDOM(FF) {
        let cF = document.createElement("span");
        return cF.className = "cm-placeholder", cF.style.pointerEvents = "none", cF.appendChild("string" == typeof this.content ? document.createTextNode(this.content) : "function" == typeof this.content ? this.content(FF) : this.content.cloneNode(!0)), cF.setAttribute("aria-hidden", "true"), cF
      }
      coordsAt(FF) {
        let cF = FF.firstChild ? hF(FF.firstChild) : [];
        if (!cF.length) return null;
        let IF = window.getComputedStyle(FF.parentNode),
          KF = wF(cF[0], "rtl" != IF.direction),
          sF = parseInt(IF.lineHeight);
        return KF.bottom - KF.top > 1.5 * sF ? {
          left: KF.left,
          right: KF.right,
          top: KF.top,
          bottom: KF.top + sF
        } : KF
      }
      ignoreEvent() {
        return !1
      }
    }

    function fA(FF) {
      let cF = Ec.fromClass(class {
        constructor(cF) {
          this.view = cF, this.placeholder = FF ? qF.set([qF.widget({
            widget: new pA(FF),
            side: 1
          }).range(0)]) : qF.none
        }
        get dK() {
          return this.view.state.doc.length ? qF.none : this.placeholder
        }
      }, {
        dK: FF => FF.dK
      });
      return "string" == typeof FF ? [cF, Ds.contentAttributes.of({
        "aria-placeholder": FF
      })] : cF
    }
    const MA = 2e3;

    function eA(FF, cF) {
      let IF = FF.posAtCoords({
          x: cF.clientX,
          y: cF.clientY
        }, !1),
        sF = FF.state.doc.lineAt(IF),
        AF = IF - sF.from,
        uF = AF > MA ? -1 : AF == sF.length ? function(FF, cF) {
          let IF = FF.coordsAtPos(FF.viewport.from);
          return IF ? Math.round(Math.abs((IF.left - cF) / FF.defaultCharacterWidth)) : -1
        }(FF, cF.clientX) : (0, KF.W)(sF.text, FF.state.tabSize, IF - sF.from);
      return {
        line: sF.number,
        col: uF,
        off: AF
      }
    }

    function DA(FF, cF) {
      let IF = eA(FF, cF),
        sF = FF.state.selection;
      return IF ? {
        update(FF) {
          if (FF.docChanged) {
            let cF = FF.changes.mapPos(FF.startState.doc.line(IF.line).from),
              KF = FF.state.doc.lineAt(cF);
            IF = {
              line: KF.number,
              col: IF.col,
              off: Math.min(IF.off, KF.length)
            }, sF = sF.map(FF.changes)
          }
        },
        get(cF, AF, uF) {
          let iF = eA(FF, cF);
          if (!iF) return sF;
          let bF = function(FF, cF, IF) {
            let sF = Math.min(cF.line, IF.line),
              AF = Math.max(cF.line, IF.line),
              uF = [];
            if (cF.off > MA || IF.off > MA || cF.col < 0 || IF.col < 0) {
              let iF = Math.min(cF.off, IF.off),
                bF = Math.max(cF.off, IF.off);
              for (let cF = sF; cF <= AF; cF++) {
                let IF = FF.doc.line(cF);
                IF.length <= bF && uF.push(KF.j.range(IF.from + iF, IF.to + bF))
              }
            } else {
              let iF = Math.min(cF.col, IF.col),
                bF = Math.max(cF.col, IF.col);
              for (let cF = sF; cF <= AF; cF++) {
                let IF = FF.doc.line(cF),
                  sF = (0, KF._)(IF.text, iF, FF.tabSize, !0);
                if (sF < 0) uF.push(KF.j.cursor(IF.to));
                else {
                  let cF = (0, KF._)(IF.text, bF, FF.tabSize);
                  uF.push(KF.j.range(IF.from + sF, IF.from + cF))
                }
              }
            }
            return uF
          }(FF.state, IF, iF);
          return bF.length ? uF ? KF.j.create(bF.concat(sF.xB)) : KF.j.create(bF) : sF
        }
      } : null
    }

    function LA(FF) {
      let cF = (null === FF || void 0 === FF ? void 0 : FF.eventFilter) || (FF => FF.altKey && 0 == FF.button);
      return Ds.mouseSelectionStyle.of(((FF, IF) => cF(IF) ? DA(FF, IF) : null))
    }
    const CA = {
        Alt: [18, FF => !!FF.altKey],
        Control: [17, FF => !!FF.ctrlKey],
        Shift: [16, FF => !!FF.shiftKey],
        Meta: [91, FF => !!FF.metaKey]
      },
      xA = {
        style: "cursor: crosshair"
      };

    function aA() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        [cF, IF] = CA[FF.key || "Alt"],
        KF = Ec.fromClass(class {
          constructor(FF) {
            this.view = FF, this.isDown = !1
          }
          set(FF) {
            this.isDown != FF && (this.isDown = FF, this.view.update([]))
          }
        }, {
          eventObservers: {
            keydown(FF) {
              this.set(FF.keyCode == cF || IF(FF))
            },
            keyup(FF) {
              FF.keyCode != cF && IF(FF) || this.set(!1)
            },
            mousemove(FF) {
              this.set(IF(FF))
            }
          }
        });
      return [KF, Ds.contentAttributes.of((FF => {
        var cF;
        return (null === (cF = FF.plugin(KF)) || void 0 === cF ? void 0 : cF.isDown) ? xA : null
      }))]
    }
    const qA = "-10000px";
    class PA {
      constructor(FF, cF, IF, KF) {
        this.facet = cF, this.createTooltipView = IF, this.removeTooltipView = KF, this.input = FF.state.facet(cF), this.tooltips = this.input.filter((FF => FF));
        let sF = null;
        this.tooltipViews = this.tooltips.map((FF => sF = IF(FF, sF)))
      }
      update(FF, cF) {
        var IF;
        let KF = FF.state.facet(this.facet),
          sF = KF.filter((FF => FF));
        if (KF === this.input) {
          for (let cF of this.tooltipViews) cF.update && cF.update(FF);
          return !1
        }
        let AF = [],
          uF = cF ? [] : null;
        for (let iF = 0; iF < sF.length; iF++) {
          let IF = sF[iF],
            KF = -1;
          if (IF) {
            for (let FF = 0; FF < this.tooltips.length; FF++) {
              let cF = this.tooltips[FF];
              cF && cF.create == IF.create && (KF = FF)
            }
            if (KF < 0) AF[iF] = this.createTooltipView(IF, iF ? AF[iF - 1] : null), uF && (uF[iF] = !!IF.above);
            else {
              let IF = AF[iF] = this.tooltipViews[KF];
              uF && (uF[iF] = cF[KF]), IF.update && IF.update(FF)
            }
          }
        }
        for (let iF of this.tooltipViews) AF.indexOf(iF) < 0 && (this.removeTooltipView(iF), null === (IF = iF.destroy) || void 0 === IF || IF.call(iF));
        return cF && (uF.forEach(((FF, IF) => cF[IF] = FF)), cF.length = uF.length), this.input = KF, this.tooltips = sF, this.tooltipViews = AF, !0
      }
    }

    function TA(FF) {
      let cF = FF.dom.ownerDocument.documentElement;
      return {
        top: 0,
        left: 0,
        bottom: cF.clientHeight,
        right: cF.clientWidth
      }
    }
    const dA = KF.n.define({
        combine: FF => {
          var cF, IF, KF;
          return {
            position: fF.ios ? "absolute" : (null === (cF = FF.find((FF => FF.position))) || void 0 === cF ? void 0 : cF.position) || "fixed",
            parent: (null === (IF = FF.find((FF => FF.parent))) || void 0 === IF ? void 0 : IF.parent) || null,
            tooltipSpace: (null === (KF = FF.find((FF => FF.tooltipSpace))) || void 0 === KF ? void 0 : KF.tooltipSpace) || TA
          }
        }
      }),
      XA = new WeakMap,
      yA = Ec.fromClass(class {
        constructor(FF) {
          this.view = FF, this.above = [], this.inView = !0, this.madeAbsolute = !1, this.lastTransaction = 0, this.measureTimeout = -1;
          let cF = FF.state.facet(dA);
          this.position = cF.position, this.parent = cF.parent, this.classes = FF.themeClasses, this.createContainer(), this.measureReq = {
            read: this.readMeasure.bind(this),
            write: this.writeMeasure.bind(this),
            key: this
          }, this.resizeObserver = "function" == typeof ResizeObserver ? new ResizeObserver((() => this.measureSoon())) : null, this.manager = new PA(FF, UA, ((FF, cF) => this.createTooltip(FF, cF)), (FF => {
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
          let cF = this.manager.update(FF, this.above);
          cF && this.observeIntersection();
          let IF = cF || FF.geometryChanged,
            KF = FF.state.facet(dA);
          if (KF.position != this.position && !this.madeAbsolute) {
            this.position = KF.position;
            for (let FF of this.manager.tooltipViews) FF.dom.style.position = this.position;
            IF = !0
          }
          if (KF.parent != this.parent) {
            this.parent && this.container.remove(), this.parent = KF.parent, this.createContainer();
            for (let FF of this.manager.tooltipViews) this.container.appendChild(FF.dom);
            IF = !0
          } else this.parent && this.view.themeClasses != this.classes && (this.classes = this.container.className = this.view.themeClasses);
          IF && this.maybeMeasure()
        }
        createTooltip(FF, cF) {
          let IF = FF.create(this.view),
            KF = cF ? cF.dom : null;
          if (IF.dom.classList.add("cm-tooltip"), FF.arrow && !IF.dom.querySelector(".cm-tooltip > .cm-tooltip-arrow")) {
            let FF = document.createElement("div");
            FF.className = "cm-tooltip-arrow", IF.dom.appendChild(FF)
          }
          return IF.dom.style.position = this.position, IF.dom.style.top = qA, IF.dom.style.left = "0px", this.container.insertBefore(IF.dom, KF), IF.mount && IF.mount(this.view), this.resizeObserver && this.resizeObserver.observe(IF.dom), IF
        }
        destroy() {
          var FF, cF, IF;
          this.view.win.removeEventListener("resize", this.measureSoon);
          for (let KF of this.manager.tooltipViews) KF.dom.remove(), null === (FF = KF.destroy) || void 0 === FF || FF.call(KF);
          this.parent && this.container.remove(), null === (cF = this.resizeObserver) || void 0 === cF || cF.disconnect(), null === (IF = this.intersectionObserver) || void 0 === IF || IF.disconnect(), clearTimeout(this.measureTimeout)
        }
        readMeasure() {
          let FF = 1,
            cF = 1,
            IF = !1;
          if ("fixed" == this.position && this.manager.tooltipViews.length) {
            let {
              dom: FF
            } = this.manager.tooltipViews[0];
            if (fF.safari) {
              let cF = FF.getBoundingClientRect();
              IF = Math.abs(cF.top + 1e4) > 1 || Math.abs(cF.left) > 1
            } else IF = !!FF.offsetParent && FF.offsetParent != this.container.ownerDocument.body
          }
          if (IF || "absolute" == this.position)
            if (this.parent) {
              let IF = this.parent.getBoundingClientRect();
              IF.width && IF.height && (FF = IF.width / this.parent.offsetWidth, cF = IF.height / this.parent.offsetHeight)
            } else({
              scaleX: FF,
              scaleY: cF
            } = this.view.viewState);
          let KF = this.view.scrollDOM.getBoundingClientRect(),
            sF = iI(this.view);
          return {
            visible: {
              left: KF.left + sF.left,
              top: KF.top + sF.top,
              right: KF.right - sF.right,
              bottom: KF.bottom - sF.bottom
            },
            parent: this.parent ? this.container.getBoundingClientRect() : this.view.dom.getBoundingClientRect(),
            pos: this.manager.tooltips.map(((FF, cF) => {
              let IF = this.manager.tooltipViews[cF];
              return IF.getCoords ? IF.getCoords(FF.pos) : this.view.coordsAtPos(FF.pos)
            })),
            size: this.manager.tooltipViews.map((FF => {
              let {
                dom: cF
              } = FF;
              return cF.getBoundingClientRect()
            })),
            space: this.view.state.facet(dA).tooltipSpace(this.view),
            scaleX: FF,
            scaleY: cF,
            makeAbsolute: IF
          }
        }
        writeMeasure(FF) {
          var cF;
          if (FF.makeAbsolute) {
            this.madeAbsolute = !0, this.position = "absolute";
            for (let FF of this.manager.tooltipViews) FF.dom.style.position = "absolute"
          }
          let {
            visible: IF,
            space: KF,
            scaleX: sF,
            scaleY: AF
          } = FF, uF = [];
          for (let iF = 0; iF < this.manager.tooltips.length; iF++) {
            let bF = this.manager.tooltips[iF],
              oF = this.manager.tooltipViews[iF],
              {
                dom: rF
              } = oF,
              GF = FF.pos[iF],
              kF = FF.size[iF];
            if (!GF || !1 !== bF.clip && (GF.bottom <= Math.max(IF.top, KF.top) || GF.top >= Math.min(IF.bottom, KF.bottom) || GF.right < Math.max(IF.left, KF.left) - .1 || GF.left > Math.min(IF.right, KF.right) + .1)) {
              rF.style.top = qA;
              continue
            }
            let QF = bF.arrow ? oF.dom.querySelector(".cm-tooltip-arrow") : null,
              YF = QF ? 7 : 0,
              zF = kF.right - kF.left,
              BF = null !== (cF = XA.get(oF)) && void 0 !== cF ? cF : kF.bottom - kF.top,
              JF = oF.offset || OA,
              SF = this.view.textDirection == oc.LTR,
              VF = kF.width > KF.right - KF.left ? SF ? KF.left : KF.right - kF.width : SF ? Math.max(KF.left, Math.min(GF.left - (QF ? 14 : 0) + JF.x, KF.right - zF)) : Math.min(Math.max(KF.left, GF.left - zF + (QF ? 14 : 0) - JF.x), KF.right - zF),
              tF = this.above[iF];
            !bF.strictSide && (tF ? GF.top - BF - YF - JF.y < KF.top : GF.bottom + BF + YF + JF.y > KF.bottom) && tF == KF.bottom - GF.bottom > GF.top - KF.top && (tF = this.above[iF] = !tF);
            let RF = (tF ? GF.top - KF.top : KF.bottom - GF.bottom) - YF;
            if (RF < BF && !1 !== oF.resize) {
              if (RF < this.view.defaultLineHeight) {
                rF.style.top = qA;
                continue
              }
              XA.set(oF, BF), rF.style.height = (BF = RF) / AF + "px"
            } else rF.style.height && (rF.style.height = "");
            let pF = tF ? GF.top - BF - YF - JF.y : GF.bottom + YF + JF.y,
              fF = VF + zF;
            if (!0 !== oF.overlap)
              for (let FF of uF) FF.left < fF && FF.right > VF && FF.top < pF + BF && FF.bottom > pF && (pF = tF ? FF.top - BF - 2 - YF : FF.bottom + YF + 2);
            if ("absolute" == this.position ? (rF.style.top = (pF - FF.parent.top) / AF + "px", lA(rF, (VF - FF.parent.left) / sF)) : (rF.style.top = pF / AF + "px", lA(rF, VF / sF)), QF) {
              let FF = GF.left + (SF ? JF.x : -JF.x) - (VF + 14 - 7);
              QF.style.left = FF / sF + "px"
            }!0 !== oF.overlap && uF.push({
              left: VF,
              top: pF,
              right: fF,
              bottom: pF + BF
            }), rF.classList.toggle("cm-tooltip-above", tF), rF.classList.toggle("cm-tooltip-below", !tF), oF.positioned && oF.positioned(FF.space)
          }
        }
        maybeMeasure() {
          if (this.manager.tooltips.length && (this.view.inView && this.view.requestMeasure(this.measureReq), this.inView != this.view.inView && (this.inView = this.view.inView, !this.inView)))
            for (let FF of this.manager.tooltipViews) FF.dom.style.top = qA
        }
      }, {
        eventObservers: {
          scroll() {
            this.maybeMeasure()
          }
        }
      });

    function lA(FF, cF) {
      let IF = parseInt(FF.style.left, 10);
      (isNaN(IF) || Math.abs(cF - IF) > 1) && (FF.style.left = cF + "px")
    }
    const HA = Ds.baseTheme({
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
      OA = {
        x: 0,
        y: 0
      },
      UA = KF.n.define({
        enables: [yA, HA]
      }),
      hA = KF.n.define({
        combine: FF => FF.reduce(((FF, cF) => FF.concat(cF)), [])
      });
    class mA {
      static create(FF) {
        return new mA(FF)
      }
      constructor(FF) {
        this.view = FF, this.mounted = !1, this.dom = document.createElement("div"), this.dom.classList.add("cm-tooltip-hover"), this.manager = new PA(FF, hA, ((FF, cF) => this.createHostedView(FF, cF)), (FF => FF.dom.remove()))
      }
      createHostedView(FF, cF) {
        let IF = FF.create(this.view);
        return IF.dom.classList.add("cm-tooltip-section"), this.dom.insertBefore(IF.dom, cF ? cF.dom.nextSibling : this.dom.firstChild), this.mounted && IF.mount && IF.mount(this.view), IF
      }
      mount(FF) {
        for (let cF of this.manager.tooltipViews) cF.mount && cF.mount(FF);
        this.mounted = !0
      }
      positioned(FF) {
        for (let cF of this.manager.tooltipViews) cF.positioned && cF.positioned(FF)
      }
      update(FF) {
        this.manager.update(FF)
      }
      destroy() {
        var FF;
        for (let cF of this.manager.tooltipViews) null === (FF = cF.destroy) || void 0 === FF || FF.call(cF)
      }
      passProp(FF) {
        let cF;
        for (let IF of this.manager.tooltipViews) {
          let KF = IF[FF];
          if (void 0 !== KF)
            if (void 0 === cF) cF = KF;
            else if (cF !== KF) return
        }
        return cF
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
    const nA = UA.compute([hA], (FF => {
      let cF = FF.facet(hA);
      return 0 === cF.length ? null : {
        pos: Math.min(...cF.map((FF => FF.pos))),
        end: Math.max(...cF.map((FF => {
          var cF;
          return null !== (cF = FF.end) && void 0 !== cF ? cF : FF.pos
        }))),
        create: mA.create,
        above: cF[0].above,
        arrow: cF.some((FF => FF.arrow))
      }
    }));
    class ZA {
      constructor(FF, cF, IF, KF, sF) {
        this.view = FF, this.source = cF, this.field = IF, this.setHover = KF, this.hoverTime = sF, this.hoverTimeout = -1, this.restartTimeout = -1, this.pending = null, this.lastMove = {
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
          lastMove: cF
        } = this, IF = FF.docView.tile.nearest(cF.target);
        if (!IF) return;
        let KF, sF = 1;
        if (IF.isWidget()) KF = IF.posAtStart;
        else {
          if (KF = FF.posAtCoords(cF), null == KF) return;
          let IF = FF.coordsAtPos(KF);
          if (!IF || cF.y < IF.top || cF.y > IF.bottom || cF.x < IF.left - FF.defaultCharacterWidth || cF.x > IF.right + FF.defaultCharacterWidth) return;
          let AF = FF.bidiSpans(FF.state.doc.lineAt(KF)).find((FF => FF.from <= KF && FF.to >= KF)),
            uF = AF && AF.dir == oc.RTL ? -1 : 1;
          sF = cF.x < IF.left ? -uF : uF
        }
        let AF = this.source(FF, KF, sF);
        if (null === AF || void 0 === AF ? void 0 : AF.then) {
          let cF = this.pending = {
            pos: KF
          };
          AF.then((IF => {
            this.pending == cF && (this.pending = null, !IF || Array.isArray(IF) && !IF.length || FF.dispatch({
              effects: this.setHover.of(Array.isArray(IF) ? IF : [IF])
            }))
          }), (cF => Zc(FF.state, cF, "hover tooltip")))
        } else !AF || Array.isArray(AF) && !AF.length || FF.dispatch({
          effects: this.setHover.of(Array.isArray(AF) ? AF : [AF])
        })
      }
      get tooltip() {
        let FF = this.view.plugin(yA),
          cF = FF ? FF.manager.tooltips.findIndex((FF => FF.create == mA.create)) : -1;
        return cF > -1 ? FF.manager.tooltipViews[cF] : null
      }
      mousemove(FF) {
        var cF, IF;
        this.lastMove = {
          x: FF.clientX,
          y: FF.clientY,
          target: FF.target,
          time: Date.now()
        }, this.hoverTimeout < 0 && (this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime));
        let {
          active: KF,
          tooltip: sF
        } = this;
        if (KF.length && sF && ! function(FF, cF) {
            let IF, {
              left: KF,
              right: sF,
              top: AF,
              bottom: uF
            } = FF.getBoundingClientRect();
            if (IF = FF.querySelector(".cm-tooltip-arrow")) {
              let FF = IF.getBoundingClientRect();
              AF = Math.min(FF.top, AF), uF = Math.max(FF.bottom, uF)
            }
            return cF.clientX >= KF - jA && cF.clientX <= sF + jA && cF.clientY >= AF - jA && cF.clientY <= uF + jA
          }(sF.dom, FF) || this.pending) {
          let {
            pos: sF
          } = KF[0] || this.pending, AF = null !== (IF = null === (cF = KF[0]) || void 0 === cF ? void 0 : cF.end) && void 0 !== IF ? IF : sF;
          (sF == AF ? this.view.posAtCoords(this.lastMove) == sF : function(FF, cF, IF, KF, sF) {
            let AF = FF.scrollDOM.getBoundingClientRect(),
              uF = FF.documentTop + FF.documentPadding.top + FF.contentHeight;
            if (AF.left > KF || AF.right < KF || AF.top > sF || Math.min(AF.bottom, uF) < sF) return !1;
            let iF = FF.posAtCoords({
              x: KF,
              y: sF
            }, !1);
            return iF >= cF && iF <= IF
          }(this.view, sF, AF, FF.clientX, FF.clientY)) || (this.view.dispatch({
            effects: this.setHover.of([])
          }), this.pending = null)
        }
      }
      mouseleave(FF) {
        clearTimeout(this.hoverTimeout), this.hoverTimeout = -1;
        let {
          active: cF
        } = this;
        if (cF.length) {
          let {
            tooltip: cF
          } = this;
          cF && cF.dom.contains(FF.relatedTarget) ? this.watchTooltipLeave(cF.dom) : this.view.dispatch({
            effects: this.setHover.of([])
          })
        }
      }
      watchTooltipLeave(FF) {
        let cF = IF => {
          FF.removeEventListener("mouseleave", cF), this.active.length && !this.view.dom.contains(IF.relatedTarget) && this.view.dispatch({
            effects: this.setHover.of([])
          })
        };
        FF.addEventListener("mouseleave", cF)
      }
      destroy() {
        clearTimeout(this.hoverTimeout), clearTimeout(this.restartTimeout), this.view.dom.removeEventListener("mouseleave", this.mouseleave), this.view.dom.removeEventListener("mousemove", this.mousemove)
      }
    }
    const jA = 4;

    function NA(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        IF = KF.C.define(),
        sF = KF.D.define({
          create: () => [],
          update(FF, sF) {
            if (FF.length && (cF.hideOnChange && (sF.docChanged || sF.selection) ? FF = [] : cF.hideOn && (FF = FF.filter((FF => !cF.hideOn(sF, FF)))), sF.docChanged)) {
              let cF = [];
              for (let IF of FF) {
                let FF = sF.changes.mapPos(IF.pos, -1, KF.p.TrackDel);
                if (null != FF) {
                  let KF = Object.assign(Object.create(null), IF);
                  KF.pos = FF, null != KF.end && (KF.end = sF.changes.mapPos(KF.end)), cF.push(KF)
                }
              }
              FF = cF
            }
            for (let cF of sF.effects) cF.is(IF) && (FF = cF.value), cF.is(EA) && (FF = []);
            return FF
          },
          provide: FF => hA.from(FF)
        });
      return {
        active: sF,
        extension: [sF, Ec.define((KF => new ZA(KF, FF, sF, IF, cF.hoverTime || 300))), nA]
      }
    }

    function wA(FF, cF) {
      let IF = FF.plugin(yA);
      if (!IF) return null;
      let KF = IF.manager.tooltips.indexOf(cF);
      return KF < 0 ? null : IF.manager.tooltipViews[KF]
    }
    const EA = KF.C.define();
    const gA = KF.n.define({
      combine(FF) {
        let cF, IF;
        for (let KF of FF) cF = cF || KF.topContainer, IF = IF || KF.bottomContainer;
        return {
          topContainer: cF,
          bottomContainer: IF
        }
      }
    });

    function WA(FF, cF) {
      let IF = FF.plugin(vA),
        KF = IF ? IF.specs.indexOf(cF) : -1;
      return KF > -1 ? IF.panels[KF] : null
    }
    const vA = Ec.fromClass(class {
      constructor(FF) {
        this.input = FF.state.facet(Iu), this.specs = this.input.filter((FF => FF)), this.panels = this.specs.map((cF => cF(FF)));
        let cF = FF.state.facet(gA);
        this.top = new Fu(FF, !0, cF.topContainer), this.bottom = new Fu(FF, !1, cF.bottomContainer), this.top.sync(this.panels.filter((FF => FF.top))), this.bottom.sync(this.panels.filter((FF => !FF.top)));
        for (let IF of this.panels) IF.dom.classList.add("cm-panel"), IF.mount && IF.mount()
      }
      update(FF) {
        let cF = FF.state.facet(gA);
        this.top.container != cF.topContainer && (this.top.sync([]), this.top = new Fu(FF.view, !0, cF.topContainer)), this.bottom.container != cF.bottomContainer && (this.bottom.sync([]), this.bottom = new Fu(FF.view, !1, cF.bottomContainer)), this.top.syncClasses(), this.bottom.syncClasses();
        let IF = FF.state.facet(Iu);
        if (IF != this.input) {
          let cF = IF.filter((FF => FF)),
            KF = [],
            sF = [],
            AF = [],
            uF = [];
          for (let IF of cF) {
            let cF, iF = this.specs.indexOf(IF);
            iF < 0 ? (cF = IF(FF.view), uF.push(cF)) : (cF = this.panels[iF], cF.update && cF.update(FF)), KF.push(cF), (cF.top ? sF : AF).push(cF)
          }
          this.specs = cF, this.panels = KF, this.top.sync(sF), this.bottom.sync(AF);
          for (let FF of uF) FF.dom.classList.add("cm-panel"), FF.mount && FF.mount()
        } else
          for (let KF of this.panels) KF.update && KF.update(FF)
      }
      destroy() {
        this.top.sync([]), this.bottom.sync([])
      }
    }, {
      provide: FF => Ds.scrollMargins.of((cF => {
        let IF = cF.plugin(FF);
        return IF && {
          top: IF.top.scrollMargin(),
          bottom: IF.bottom.scrollMargin()
        }
      }))
    });
    class Fu {
      constructor(FF, cF, IF) {
        this.view = FF, this.top = cF, this.container = IF, this.dom = void 0, this.classes = "", this.panels = [], this.syncClasses()
      }
      sync(FF) {
        for (let cF of this.panels) cF.destroy && FF.indexOf(cF) < 0 && cF.destroy();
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
        for (let cF of this.panels)
          if (cF.dom.parentNode == this.dom) {
            for (; FF != cF.dom;) FF = cu(FF);
            FF = FF.nextSibling
          } else this.dom.insertBefore(cF.dom, FF);
        for (; FF;) FF = cu(FF)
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

    function cu(FF) {
      let cF = FF.nextSibling;
      return FF.remove(), cF
    }
    const Iu = KF.n.define({
      enables: vA
    });

    function Ku(FF, cF) {
      let IF, sF = new Promise((FF => IF = FF)),
        AF = FF => function(FF, cF, IF) {
          let KF = cF.content ? cF.content(FF, (() => uF(null))) : null;
          if (!KF) {
            if (KF = (0, GF.d)("form"), cF.input) {
              let FF = (0, GF.d)("input", cF.input);
              /^(text|password|number|email|tel|url)$/.test(FF.type) && FF.classList.add("cm-textfield"), FF.name || (FF.name = "input"), KF.appendChild((0, GF.d)("label", (cF.label || "") + ": ", FF))
            } else KF.appendChild(document.createTextNode(cF.label || ""));
            KF.appendChild(document.createTextNode(" ")), KF.appendChild((0, GF.d)("button", {
              class: "cm-button",
              type: "submit"
            }, cF.submitLabel || "OK"))
          }
          let sF = "FORM" == KF.nodeName ? [KF] : KF.querySelectorAll("form");
          for (let iF = 0; iF < sF.length; iF++) {
            let FF = sF[iF];
            FF.addEventListener("keydown", (cF => {
              27 == cF.keyCode ? (cF.preventDefault(), uF(null)) : 13 == cF.keyCode && (cF.preventDefault(), uF(FF))
            })), FF.addEventListener("submit", (cF => {
              cF.preventDefault(), uF(FF)
            }))
          }
          let AF = (0, GF.d)("div", KF, (0, GF.d)("button", {
            onclick: () => uF(null),
            "aria-label": FF.state.phrase("close"),
            class: "cm-dialog-close",
            type: "button"
          }, ["\xd7"]));
          cF.class && (AF.className = cF.class);

          function uF(cF) {
            AF.contains(AF.ownerDocument.activeElement) && FF.focus(), IF(cF)
          }
          return AF.classList.add("cm-dialog"), {
            dom: AF,
            top: cF.top,
            mount: () => {
              if (cF.focus) {
                let FF;
                FF = "string" == typeof cF.focus ? KF.querySelector(cF.focus) : KF.querySelector("input") || KF.querySelector("button"), FF && "select" in FF ? FF.select() : FF && "focus" in FF && FF.focus()
              }
            }
          }
        }(FF, cF, IF);
      FF.state.field(su, !1) ? FF.dispatch({
        effects: Au.of(AF)
      }) : FF.dispatch({
        effects: KF.C.appendConfig.of(su.init((() => [AF])))
      });
      let uF = uu.of(AF);
      return {
        close: uF,
        result: sF.then((cF => ((FF.win.queueMicrotask || (cF => FF.win.setTimeout(cF, 10)))((() => {
          FF.state.field(su).indexOf(AF) > -1 && FF.dispatch({
            effects: uF
          })
        })), cF)))
      }
    }
    const su = KF.D.define({
        create: () => [],
        update(FF, cF) {
          for (let IF of cF.effects) IF.is(Au) ? FF = [IF.value].concat(FF) : IF.is(uu) && (FF = FF.filter((FF => FF != IF.value)));
          return FF
        },
        provide: FF => Iu.computeN([FF], (cF => cF.field(FF)))
      }),
      Au = KF.C.define(),
      uu = KF.C.define();
    class iu extends KF.y {
      compare(FF) {
        return this == FF || this.constructor == FF.constructor && this.eq(FF)
      }
      eq(FF) {
        return !1
      }
      destroy(FF) {}
    }
    iu.prototype.elementClass = "", iu.prototype.toDOM = void 0, iu.prototype.mapMode = KF.p.TrackBefore, iu.prototype.startSide = iu.prototype.endSide = -1, iu.prototype.point = !0;
    const bu = KF.n.define(),
      ou = KF.n.define(),
      ru = {
        class: "",
        renderEmptyElements: !1,
        elementStyle: "",
        markers: () => KF.w.empty,
        lineMarker: () => null,
        widgetMarker: () => null,
        lineMarkerChange: null,
        initialSpacer: null,
        updateSpacer: null,
        domEventHandlers: {},
        side: "before"
      },
      Gu = KF.n.define();

    function ku(FF) {
      return [Yu(), Gu.of({
        ...ru,
        ...FF
      })]
    }
    const Qu = KF.n.define({
      combine: FF => FF.some((FF => FF))
    });

    function Yu(FF) {
      let cF = [zu];
      return FF && !1 === FF.fixed && cF.push(Qu.of(!0)), cF
    }
    const zu = Ec.fromClass(class {
      constructor(FF) {
        this.view = FF, this.domAfter = null, this.prevViewport = FF.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.gutters = FF.state.facet(Gu).map((cF => new Vu(FF, cF))), this.fixed = !FF.state.facet(Qu);
        for (let cF of this.gutters) "after" == cF.config.side ? this.getDOMAfter().appendChild(cF.dom) : this.dom.appendChild(cF.dom);
        this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), FF.scrollDOM.insertBefore(this.dom, FF.contentDOM)
      }
      getDOMAfter() {
        return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domAfter.style.position = this.fixed ? "sticky" : "", this.view.scrollDOM.appendChild(this.domAfter)), this.domAfter
      }
      update(FF) {
        if (this.updateGutters(FF)) {
          let cF = this.prevViewport,
            IF = FF.view.viewport,
            KF = Math.min(cF.to, IF.to) - Math.max(cF.from, IF.from);
          this.syncGutters(KF < .8 * (IF.to - IF.from))
        }
        if (FF.geometryChanged) {
          let FF = this.view.contentHeight / this.view.scaleY + "px";
          this.dom.style.minHeight = FF, this.domAfter && (this.domAfter.style.minHeight = FF)
        }
        this.view.state.facet(Qu) != !this.fixed && (this.fixed = !this.fixed, this.dom.style.position = this.fixed ? "sticky" : "", this.domAfter && (this.domAfter.style.position = this.fixed ? "sticky" : "")), this.prevViewport = FF.view.viewport
      }
      syncGutters(FF) {
        let cF = this.dom.nextSibling;
        FF && (this.dom.remove(), this.domAfter && this.domAfter.remove());
        let IF = KF.w.iter(this.view.state.facet(bu), this.view.viewport.from),
          sF = [],
          AF = this.gutters.map((FF => new Su(FF, this.view.viewport, -this.view.documentPadding.top)));
        for (let KF of this.view.viewportLineBlocks)
          if (sF.length && (sF = []), Array.isArray(KF.type)) {
            let FF = !0;
            for (let cF of KF.type)
              if (cF.type == aF.Text && FF) {
                Ju(IF, sF, cF.from);
                for (let FF of AF) FF.line(this.view, cF, sF);
                FF = !1
              } else if (cF.widget)
              for (let FF of AF) FF.widget(this.view, cF)
          } else if (KF.type == aF.Text) {
          Ju(IF, sF, KF.from);
          for (let FF of AF) FF.line(this.view, KF, sF)
        } else if (KF.widget)
          for (let FF of AF) FF.widget(this.view, KF);
        for (let KF of AF) KF.finish();
        FF && (this.view.scrollDOM.insertBefore(this.dom, cF), this.domAfter && this.view.scrollDOM.appendChild(this.domAfter))
      }
      updateGutters(FF) {
        let cF = FF.startState.facet(Gu),
          IF = FF.state.facet(Gu),
          sF = FF.docChanged || FF.heightChanged || FF.viewportChanged || !KF.w.eq(FF.startState.facet(bu), FF.state.facet(bu), FF.view.viewport.from, FF.view.viewport.to);
        if (cF == IF)
          for (let KF of this.gutters) KF.update(FF) && (sF = !0);
        else {
          sF = !0;
          let KF = [];
          for (let sF of IF) {
            let IF = cF.indexOf(sF);
            IF < 0 ? KF.push(new Vu(this.view, sF)) : (this.gutters[IF].update(FF), KF.push(this.gutters[IF]))
          }
          for (let FF of this.gutters) FF.dom.remove(), KF.indexOf(FF) < 0 && FF.destroy();
          for (let FF of KF) "after" == FF.config.side ? this.getDOMAfter().appendChild(FF.dom) : this.dom.appendChild(FF.dom);
          this.gutters = KF
        }
        return sF
      }
      destroy() {
        for (let FF of this.gutters) FF.destroy();
        this.dom.remove(), this.domAfter && this.domAfter.remove()
      }
    }, {
      provide: FF => Ds.scrollMargins.of((cF => {
        let IF = cF.plugin(FF);
        if (!IF || 0 == IF.gutters.length || !IF.fixed) return null;
        let KF = IF.dom.offsetWidth * cF.scaleX,
          sF = IF.domAfter ? IF.domAfter.offsetWidth * cF.scaleX : 0;
        return cF.textDirection == oc.LTR ? {
          left: KF,
          right: sF
        } : {
          right: KF,
          left: sF
        }
      }))
    });

    function Bu(FF) {
      return Array.isArray(FF) ? FF : [FF]
    }

    function Ju(FF, cF, IF) {
      for (; FF.value && FF.from <= IF;) FF.from == IF && cF.push(FF.value), FF.next()
    }
    class Su {
      constructor(FF, cF, IF) {
        this.gutter = FF, this.height = IF, this.i = 0, this.cursor = KF.w.iter(FF.markers, cF.from)
      }
      addElement(FF, cF, IF) {
        let {
          gutter: KF
        } = this, sF = (cF.top - this.height) / FF.scaleY, AF = cF.height / FF.scaleY;
        if (this.i == KF.elements.length) {
          let cF = new tu(FF, AF, sF, IF);
          KF.elements.push(cF), KF.dom.appendChild(cF.dom)
        } else KF.elements[this.i].update(FF, AF, sF, IF);
        this.height = cF.bottom, this.i++
      }
      line(FF, cF, IF) {
        let KF = [];
        Ju(this.cursor, KF, cF.from), IF.length && (KF = KF.concat(IF));
        let sF = this.gutter.config.lineMarker(FF, cF, KF);
        sF && KF.unshift(sF);
        let AF = this.gutter;
        (0 != KF.length || AF.config.renderEmptyElements) && this.addElement(FF, cF, KF)
      }
      widget(FF, cF) {
        let IF = this.gutter.config.widgetMarker(FF, cF.widget, cF),
          KF = IF ? [IF] : null;
        for (let sF of FF.state.facet(ou)) {
          let IF = sF(FF, cF.widget, cF);
          IF && (KF || (KF = [])).push(IF)
        }
        KF && this.addElement(FF, cF, KF)
      }
      finish() {
        let FF = this.gutter;
        for (; FF.elements.length > this.i;) {
          let cF = FF.elements.pop();
          FF.dom.removeChild(cF.dom), cF.destroy()
        }
      }
    }
    class Vu {
      constructor(FF, cF) {
        this.view = FF, this.config = cF, this.elements = [], this.spacer = null, this.dom = document.createElement("div"), this.dom.className = "cm-gutter" + (this.config.class ? " " + this.config.class : "");
        for (let IF in cF.domEventHandlers) this.dom.addEventListener(IF, (KF => {
          let sF, AF = KF.target;
          if (AF != this.dom && this.dom.contains(AF)) {
            for (; AF.parentNode != this.dom;) AF = AF.parentNode;
            let FF = AF.getBoundingClientRect();
            sF = (FF.top + FF.bottom) / 2
          } else sF = KF.clientY;
          let uF = FF.lineBlockAtHeight(sF - FF.documentTop);
          cF.domEventHandlers[IF](FF, uF, KF) && KF.preventDefault()
        }));
        this.markers = Bu(cF.markers(FF)), cF.initialSpacer && (this.spacer = new tu(FF, 0, 0, [cF.initialSpacer(FF)]), this.dom.appendChild(this.spacer.dom), this.spacer.dom.style.cssText += "visibility: hidden; pointer-events: none")
      }
      update(FF) {
        let cF = this.markers;
        if (this.markers = Bu(this.config.markers(FF.view)), this.spacer && this.config.updateSpacer) {
          let cF = this.config.updateSpacer(this.spacer.markers[0], FF);
          cF != this.spacer.markers[0] && this.spacer.update(FF.view, 0, 0, [cF])
        }
        let IF = FF.view.viewport;
        return !KF.w.eq(this.markers, cF, IF.from, IF.to) || !!this.config.lineMarkerChange && this.config.lineMarkerChange(FF)
      }
      destroy() {
        for (let FF of this.elements) FF.destroy()
      }
    }
    class tu {
      constructor(FF, cF, IF, KF) {
        this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement("div"), this.dom.className = "cm-gutterElement", this.update(FF, cF, IF, KF)
      }
      update(FF, cF, IF, KF) {
        this.height != cF && (this.height = cF, this.dom.style.height = cF + "px"), this.above != IF && (this.dom.style.marginTop = (this.above = IF) ? IF + "px" : ""),
          function(FF, cF) {
            if (FF.length != cF.length) return !1;
            for (let IF = 0; IF < FF.length; IF++)
              if (!FF[IF].compare(cF[IF])) return !1;
            return !0
          }(this.markers, KF) || this.setMarkers(FF, KF)
      }
      setMarkers(FF, cF) {
        let IF = "cm-gutterElement",
          KF = this.dom.firstChild;
        for (let sF = 0, AF = 0;;) {
          let uF = AF,
            iF = sF < cF.length ? cF[sF++] : null,
            bF = !1;
          if (iF) {
            let FF = iF.elementClass;
            FF && (IF += " " + FF);
            for (let cF = AF; cF < this.markers.length; cF++)
              if (this.markers[cF].compare(iF)) {
                uF = cF, bF = !0;
                break
              }
          } else uF = this.markers.length;
          for (; AF < uF;) {
            let FF = this.markers[AF++];
            if (FF.toDOM) {
              FF.destroy(KF);
              let cF = KF.nextSibling;
              KF.remove(), KF = cF
            }
          }
          if (!iF) break;
          iF.toDOM && (bF ? KF = KF.nextSibling : this.dom.insertBefore(iF.toDOM(FF), KF)), bF && AF++
        }
        this.dom.className = IF, this.markers = cF
      }
      destroy() {
        this.setMarkers(null, [])
      }
    }
    const Ru = KF.n.define(),
      pu = KF.n.define(),
      fu = KF.n.define({
        combine: FF => (0, KF.S)(FF, {
          formatNumber: String,
          domEventHandlers: {}
        }, {
          domEventHandlers(FF, cF) {
            let IF = Object.assign({}, FF);
            for (let KF in cF) {
              let FF = IF[KF],
                sF = cF[KF];
              IF[KF] = FF ? (cF, IF, KF) => FF(cF, IF, KF) || sF(cF, IF, KF) : sF
            }
            return IF
          }
        })
      });
    class Mu extends iu {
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

    function eu(FF, cF) {
      return FF.state.facet(fu).formatNumber(cF, FF.state)
    }
    const Du = Gu.compute([fu], (FF => ({
      class: "cm-lineNumbers",
      renderEmptyElements: !1,
      markers: FF => FF.state.facet(Ru),
      lineMarker: (FF, cF, IF) => IF.some((FF => FF.toDOM)) ? null : new Mu(eu(FF, FF.state.doc.lineAt(cF.from).number)),
      widgetMarker: (FF, cF, IF) => {
        for (let KF of FF.state.facet(pu)) {
          let sF = KF(FF, cF, IF);
          if (sF) return sF
        }
        return null
      },
      lineMarkerChange: FF => FF.startState.facet(fu) != FF.state.facet(fu),
      initialSpacer: FF => new Mu(eu(FF, Cu(FF.state.doc.lines))),
      updateSpacer(FF, cF) {
        let IF = eu(cF.view, Cu(cF.view.state.doc.lines));
        return IF == FF.number ? FF : new Mu(IF)
      },
      domEventHandlers: FF.facet(fu).domEventHandlers,
      side: "before"
    })));

    function Lu() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [fu.of(FF), Yu(), Du]
    }

    function Cu(FF) {
      let cF = 9;
      for (; cF < FF;) cF = 10 * cF + 9;
      return cF
    }
    const xu = new class extends iu {
        constructor() {
          super(...arguments), this.elementClass = "cm-activeLineGutter"
        }
      },
      au = bu.compute(["selection"], (FF => {
        let cF = [],
          IF = -1;
        for (let KF of FF.selection.xB) {
          let sF = FF.doc.lineAt(KF.head).from;
          sF > IF && (IF = sF, cF.push(xu.range(sF)))
        }
        return KF.w.of(cF)
      }));

    function qu() {
      return au
    }
  },
  55970: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => KF,
      g: () => QF,
      j: () => uF,
      n: () => rF,
      p: () => oF,
      t: () => PF,
      w: () => dF,
      y: () => TF,
      z: () => YF
    });
    const KF = 1024;
    let sF = 0;
    class AF {
      constructor(FF, cF) {
        this.from = FF, this.to = cF
      }
    }
    class uF {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.id = sF++, this.perNode = !!FF.perNode, this.deserialize = FF.deserialize || (() => {
          throw new Error("This node type doesn't define a deserialize function")
        }), this.combine = FF.combine || null
      }
      add(FF) {
        if (this.perNode) throw new RangeError("Can't add per-node props to node types");
        return "function" != typeof FF && (FF = oF.match(FF)), cF => {
          let IF = FF(cF);
          return void 0 === IF ? null : [this, IF]
        }
      }
    }
    uF.closedBy = new uF({
      deserialize: FF => FF.split(" ")
    }), uF.openedBy = new uF({
      deserialize: FF => FF.split(" ")
    }), uF.group = new uF({
      deserialize: FF => FF.split(" ")
    }), uF.isolate = new uF({
      deserialize: FF => {
        if (FF && "rtl" != FF && "ltr" != FF && "auto" != FF) throw new RangeError("Invalid value for isolate: " + FF);
        return FF || "auto"
      }
    }), uF.contextHash = new uF({
      perNode: !0
    }), uF.lookAhead = new uF({
      perNode: !0
    }), uF.mounted = new uF({
      perNode: !0
    });
    class iF {
      constructor(FF, cF, IF) {
        let KF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.tree = FF, this.overlay = cF, this.parser = IF, this.bracketed = KF
      }
      static get(FF) {
        return FF && FF.props && FF.props[uF.mounted.id]
      }
    }
    const bF = Object.create(null);
    class oF {
      constructor(FF, cF, IF) {
        let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.name = FF, this.props = cF, this.id = IF, this.flags = KF
      }
      static define(FF) {
        let cF = FF.props && FF.props.length ? Object.create(null) : bF,
          IF = (FF.top ? 1 : 0) | (FF.skipped ? 2 : 0) | (FF.error ? 4 : 0) | (null == FF.name ? 8 : 0),
          KF = new oF(FF.name || "", cF, FF.id, IF);
        if (FF.props)
          for (let sF of FF.props)
            if (Array.isArray(sF) || (sF = sF(KF)), sF) {
              if (sF[0].perNode) throw new RangeError("Can't store a per-node prop on a node type");
              cF[sF[0].id] = sF[1]
            } return KF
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
          let cF = this.prop(uF.group);
          return !!cF && cF.indexOf(FF) > -1
        }
        return this.id == FF
      }
      static match(FF) {
        let cF = Object.create(null);
        for (let IF in FF)
          for (let KF of IF.split(" ")) cF[KF] = FF[IF];
        return FF => {
          for (let IF = FF.prop(uF.group), KF = -1; KF < (IF ? IF.length : 0); KF++) {
            let sF = cF[KF < 0 ? FF.name : IF[KF]];
            if (sF) return sF
          }
        }
      }
    }
    oF.none = new oF("", Object.create(null), 0, 8);
    class rF {
      constructor(FF) {
        this.types = FF;
        for (let cF = 0; cF < FF.length; cF++)
          if (FF[cF].id != cF) throw new RangeError("Node type ids should correspond to array positions when creating a node set")
      }
      extend() {
        let FF = [];
        for (var cF = arguments.length, IF = new Array(cF), KF = 0; KF < cF; KF++) IF[KF] = arguments[KF];
        for (let sF of this.types) {
          let cF = null;
          for (let FF of IF) {
            let IF = FF(sF);
            if (IF) {
              cF || (cF = Object.assign({}, sF.props));
              let FF = IF[1],
                KF = IF[0];
              KF.combine && KF.id in cF && (FF = KF.combine(cF[KF.id], FF)), cF[KF.id] = FF
            }
          }
          FF.push(cF ? new oF(sF.name, cF, sF.id, sF.flags) : sF)
        }
        return new rF(FF)
      }
    }
    const GF = new WeakMap,
      kF = new WeakMap;
    var QF;
    ! function(FF) {
      FF[FF.ExcludeBuffers = 1] = "ExcludeBuffers", FF[FF.IncludeAnonymous = 2] = "IncludeAnonymous", FF[FF.IgnoreMounts = 4] = "IgnoreMounts", FF[FF.IgnoreOverlays = 8] = "IgnoreOverlays", FF[FF.EnterBracketed = 16] = "EnterBracketed"
    }(QF || (QF = {}));
    class YF {
      constructor(FF, cF, IF, KF, sF) {
        if (this.type = FF, this.children = cF, this.positions = IF, this.length = KF, this.props = null, sF && sF.length) {
          this.props = Object.create(null);
          for (let [FF, cF] of sF) this.props["number" == typeof FF ? FF : FF.id] = cF
        }
      }
      toString() {
        let FF = iF.get(this);
        if (FF && !FF.overlay) return FF.tree.toString();
        let cF = "";
        for (let IF of this.children) {
          let FF = IF.toString();
          FF && (cF && (cF += ","), cF += FF)
        }
        return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (cF.length ? "(" + cF + ")" : "") : cF
      }
      cursor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return new LF(this.topNode, FF)
      }
      cursorAt(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          IF = GF.get(this) || this.topNode,
          KF = new LF(IF);
        return KF.moveTo(FF, cF), GF.set(this, KF._tree), KF
      }
      get topNode() {
        return new tF(this, 0, 0, null)
      }
      resolve(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          IF = SF(GF.get(this) || this.topNode, FF, cF, !1);
        return GF.set(this, IF), IF
      }
      resolveInner(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          IF = SF(kF.get(this) || this.topNode, FF, cF, !0);
        return kF.set(this, IF), IF
      }
      resolveStack(FF) {
        return function(FF, cF, IF) {
          let KF = FF.resolveInner(cF, IF),
            sF = null;
          for (let AF = KF instanceof tF ? KF : KF.context.parent; AF; AF = AF.parent)
            if (AF.index < 0) {
              let FF = AF.parent;
              (sF || (sF = [KF])).push(FF.resolve(cF, IF)), AF = FF
            } else {
              let FF = iF.get(AF.tree);
              if (FF && FF.overlay && FF.overlay[0].from <= cF && FF.overlay[FF.overlay.length - 1].to >= cF) {
                let uF = new tF(FF.tree, FF.overlay[0].from + AF.from, -1, AF);
                (sF || (sF = [KF])).push(SF(uF, cF, IF, !1))
              }
            } return sF ? eF(sF) : KF
        }(this, FF, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0)
      }
      iterate(FF) {
        let {
          enter: cF,
          leave: IF,
          from: KF = 0,
          to: sF = this.length
        } = FF, AF = FF.mode || 0, uF = (AF & QF.IncludeAnonymous) > 0;
        for (let iF = this.cursor(AF | QF.IncludeAnonymous);;) {
          let FF = !1;
          if (iF.from <= sF && iF.to >= KF && (!uF && iF.type.isAnonymous || !1 !== cF(iF))) {
            if (iF.firstChild()) continue;
            FF = !0
          }
          for (; FF && IF && (uF || !iF.type.isAnonymous) && IF(iF), !iF.nextSibling();) {
            if (!iF.parent()) return;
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
          for (let cF in this.props) FF.push([+cF, this.props[cF]]);
        return FF
      }
      balance() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return this.children.length <= 8 ? this : qF(oF.none, this.children, this.positions, 0, this.children.length, 0, this.length, ((FF, cF, IF) => new YF(this.type, FF, cF, IF, this.propValues)), FF.makeTree || ((FF, cF, IF) => new YF(oF.none, FF, cF, IF)))
      }
      static build(FF) {
        return function(FF) {
          var cF;
          let {
            buffer: IF,
            nodeSet: sF,
            maxBufferLength: AF = KF,
            reused: iF = [],
            minRepeatType: bF = sF.types.length
          } = FF, oF = Array.isArray(IF) ? new zF(IF, IF.length) : IF, rF = sF.types, GF = 0, kF = 0;

          function QF(FF, cF, IF, KF, uF, YF) {
            let {
              id: zF,
              start: fF,
              end: MF,
              size: eF
            } = oF, DF = kF, LF = GF;
            if (eF < 0) {
              if (oF.next(), -1 == eF) {
                let cF = iF[zF];
                return IF.push(cF), void KF.push(fF - FF)
              }
              if (-3 == eF) return void(GF = zF);
              if (-4 == eF) return void(kF = zF);
              throw new RangeError(`Unrecognized record size: ${eF}`)
            }
            let CF, xF, aF = rF[zF],
              PF = fF - FF;
            if (MF - fF <= AF && (xF = RF(oF.pos - cF, uF))) {
              let cF = new Uint16Array(xF.size - xF.skip),
                IF = oF.pos - xF.size,
                KF = cF.length;
              for (; oF.pos > IF;) KF = pF(xF.start, cF, KF);
              CF = new BF(cF, MF - xF.start, sF), PF = xF.start - FF
            } else {
              let FF = oF.pos - eF;
              oF.next();
              let cF = [],
                IF = [],
                KF = zF >= bF ? zF : -1,
                sF = 0,
                uF = MF;
              for (; oF.pos > FF;) KF >= 0 && oF.id == KF && oF.size >= 0 ? (oF.end <= uF - AF && (VF(cF, IF, fF, sF, oF.end, uF, KF, DF, LF), sF = cF.length, uF = oF.end), oF.next()) : YF > 2500 ? JF(fF, FF, cF, IF) : QF(fF, FF, cF, IF, KF, YF + 1);
              if (KF >= 0 && sF > 0 && sF < cF.length && VF(cF, IF, fF, sF, fF, uF, KF, DF, LF), cF.reverse(), IF.reverse(), KF > -1 && sF > 0) {
                let FF = SF(aF, LF);
                CF = qF(aF, cF, IF, 0, cF.length, 0, MF - fF, FF, FF)
              } else CF = tF(aF, cF, IF, MF - fF, DF - MF, LF)
            }
            IF.push(CF), KF.push(PF)
          }

          function JF(FF, cF, IF, KF) {
            let uF = [],
              iF = 0,
              bF = -1;
            for (; oF.pos > cF;) {
              let {
                id: FF,
                start: cF,
                end: IF,
                size: KF
              } = oF;
              if (KF > 4) oF.next();
              else {
                if (bF > -1 && cF < bF) break;
                bF < 0 && (bF = IF - AF), uF.push(FF, cF, IF), iF++, oF.next()
              }
            }
            if (iF) {
              let cF = new Uint16Array(4 * iF),
                AF = uF[uF.length - 2];
              for (let FF = uF.length - 3, IF = 0; FF >= 0; FF -= 3) cF[IF++] = uF[FF], cF[IF++] = uF[FF + 1] - AF, cF[IF++] = uF[FF + 2] - AF, cF[IF++] = IF;
              IF.push(new BF(cF, uF[2] - AF, sF)), KF.push(AF - FF)
            }
          }

          function SF(FF, cF) {
            return (IF, KF, sF) => {
              let AF, iF, bF = 0,
                oF = IF.length - 1;
              if (oF >= 0 && (AF = IF[oF]) instanceof YF) {
                if (!oF && AF.type == FF && AF.length == sF) return AF;
                (iF = AF.prop(uF.lookAhead)) && (bF = KF[oF] + AF.length + iF)
              }
              return tF(FF, IF, KF, sF, bF, cF)
            }
          }

          function VF(FF, cF, IF, KF, AF, uF, iF, bF, oF) {
            let rF = [],
              GF = [];
            for (; FF.length > KF;) rF.push(FF.pop()), GF.push(cF.pop() + IF - AF);
            FF.push(tF(sF.types[iF], rF, GF, uF - AF, bF - uF, oF)), cF.push(AF - IF)
          }

          function tF(FF, cF, IF, KF, sF, AF, iF) {
            if (AF) {
              let FF = [uF.contextHash, AF];
              iF = iF ? [FF].concat(iF) : [FF]
            }
            if (sF > 25) {
              let FF = [uF.lookAhead, sF];
              iF = iF ? [FF].concat(iF) : [FF]
            }
            return new YF(FF, cF, IF, KF, iF)
          }

          function RF(FF, cF) {
            let IF = oF.fork(),
              KF = 0,
              sF = 0,
              uF = 0,
              iF = IF.end - AF,
              rF = {
                size: 0,
                start: 0,
                skip: 0
              };
            FF: for (let AF = IF.pos - FF; IF.pos > AF;) {
              let FF = IF.size;
              if (IF.id == cF && FF >= 0) {
                rF.size = KF, rF.start = sF, rF.skip = uF, uF += 4, KF += 4, IF.next();
                continue
              }
              let oF = IF.pos - FF;
              if (FF < 0 || oF < AF || IF.start < iF) break;
              let GF = IF.id >= bF ? 4 : 0,
                kF = IF.start;
              for (IF.next(); IF.pos > oF;) {
                if (IF.size < 0) {
                  if (-3 != IF.size && -4 != IF.size) break FF;
                  GF += 4
                } else IF.id >= bF && (GF += 4);
                IF.next()
              }
              sF = kF, KF += FF, uF += GF
            }
            return (cF < 0 || KF == FF) && (rF.size = KF, rF.start = sF, rF.skip = uF), rF.size > 4 ? rF : void 0
          }

          function pF(FF, cF, IF) {
            let {
              id: KF,
              start: sF,
              end: AF,
              size: uF
            } = oF;
            if (oF.next(), uF >= 0 && KF < bF) {
              let iF = IF;
              if (uF > 4) {
                let KF = oF.pos - (uF - 4);
                for (; oF.pos > KF;) IF = pF(FF, cF, IF)
              }
              cF[--IF] = iF, cF[--IF] = AF - FF, cF[--IF] = sF - FF, cF[--IF] = KF
            } else - 3 == uF ? GF = KF : -4 == uF && (kF = KF);
            return IF
          }
          let fF = [],
            MF = [];
          for (; oF.pos > 0;) QF(FF.start || 0, FF.bufferStart || 0, fF, MF, -1, 0);
          let eF = null !== (cF = FF.length) && void 0 !== cF ? cF : fF.length ? MF[0] + fF[0].length : 0;
          return new YF(rF[FF.topID], fF.reverse(), MF.reverse(), eF)
        }(FF)
      }
    }
    YF.empty = new YF(oF.none, [], [], 0);
    class zF {
      constructor(FF, cF) {
        this.buffer = FF, this.index = cF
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
        return new zF(this.buffer, this.index)
      }
    }
    class BF {
      constructor(FF, cF, IF) {
        this.buffer = FF, this.length = cF, this.set = IF
      }
      get type() {
        return oF.none
      }
      toString() {
        let FF = [];
        for (let cF = 0; cF < this.buffer.length;) FF.push(this.childString(cF)), cF = this.buffer[cF + 3];
        return FF.join(",")
      }
      childString(FF) {
        let cF = this.buffer[FF],
          IF = this.buffer[FF + 3],
          KF = this.set.types[cF],
          sF = KF.name;
        if (/\W/.test(sF) && !KF.isError && (sF = JSON.stringify(sF)), IF == (FF += 4)) return sF;
        let AF = [];
        for (; FF < IF;) AF.push(this.childString(FF)), FF = this.buffer[FF + 3];
        return sF + "(" + AF.join(",") + ")"
      }
      findChild(FF, cF, IF, KF, sF) {
        let {
          buffer: AF
        } = this, uF = -1;
        for (let iF = FF; iF != cF && !(JF(sF, KF, AF[iF + 1], AF[iF + 2]) && (uF = iF, IF > 0)); iF = AF[iF + 3]);
        return uF
      }
      slice(FF, cF, IF) {
        let KF = this.buffer,
          sF = new Uint16Array(cF - FF),
          AF = 0;
        for (let uF = FF, iF = 0; uF < cF;) {
          sF[iF++] = KF[uF++], sF[iF++] = KF[uF++] - IF;
          let cF = sF[iF++] = KF[uF++] - IF;
          sF[iF++] = KF[uF++] - FF, AF = Math.max(AF, cF)
        }
        return new BF(sF, AF, this.set)
      }
    }

    function JF(FF, cF, IF, KF) {
      switch (FF) {
        case -2:
          return IF < cF;
        case -1:
          return KF >= cF && IF < cF;
        case 0:
          return IF < cF && KF > cF;
        case 1:
          return IF <= cF && KF > cF;
        case 2:
          return KF > cF;
        case 4:
          return !0
      }
    }

    function SF(FF, cF, IF, KF) {
      for (var sF; FF.from == FF.to || (IF < 1 ? FF.from >= cF : FF.from > cF) || (IF > -1 ? FF.to <= cF : FF.to < cF);) {
        let cF = !KF && FF instanceof tF && FF.index < 0 ? null : FF.parent;
        if (!cF) return FF;
        FF = cF
      }
      let AF = KF ? 0 : QF.IgnoreOverlays;
      if (KF)
        for (let uF = FF, iF = uF.parent; iF; uF = iF, iF = uF.parent) uF instanceof tF && uF.index < 0 && (null === (sF = iF.enter(cF, IF, AF)) || void 0 === sF ? void 0 : sF.from) != uF.from && (FF = iF);
      for (;;) {
        let KF = FF.enter(cF, IF, AF);
        if (!KF) return FF;
        FF = KF
      }
    }
    class VF {
      cursor() {
        return new LF(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)
      }
      getChild(FF) {
        let cF = RF(this, FF, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null);
        return cF.length ? cF[0] : null
      }
      getChildren(FF) {
        return RF(this, FF, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
      }
      resolve(FF) {
        return SF(this, FF, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !1)
      }
      resolveInner(FF) {
        return SF(this, FF, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !0)
      }
      matchContext(FF) {
        return pF(this.parent, FF)
      }
      enterUnfinishedNodesBefore(FF) {
        let cF = this.childBefore(FF),
          IF = this;
        for (; cF;) {
          let FF = cF.lastChild;
          if (!FF || FF.to != cF.to) break;
          FF.type.isError && FF.from == FF.to ? (IF = cF, cF = FF.prevSibling) : cF = FF
        }
        return IF
      }
      get node() {
        return this
      }
      get next() {
        return this.parent
      }
    }
    class tF extends VF {
      constructor(FF, cF, IF, KF) {
        super(), this._tree = FF, this.from = cF, this.index = IF, this._parent = KF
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
      nextChild(FF, cF, IF, KF) {
        let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        for (let AF = this;;) {
          for (let {
              children: uF,
              positions: bF
            } = AF._tree, oF = cF > 0 ? uF.length : -1; FF != oF; FF += cF) {
            let oF, rF = uF[FF],
              GF = bF[FF] + AF.from;
            if (sF & QF.EnterBracketed && rF instanceof YF && (oF = iF.get(rF)) && !oF.overlay && oF.bracketed && IF >= GF && IF <= GF + rF.length || JF(KF, IF, GF, GF + rF.length))
              if (rF instanceof BF) {
                if (sF & QF.ExcludeBuffers) continue;
                let uF = rF.findChild(0, rF.buffer.length, cF, IF - GF, KF);
                if (uF > -1) return new MF(new fF(AF, rF, FF, GF), null, uF)
              } else if (sF & QF.IncludeAnonymous || !rF.type.isAnonymous || CF(rF)) {
              let uF;
              if (!(sF & QF.IgnoreMounts) && (uF = iF.get(rF)) && !uF.overlay) return new tF(uF.tree, GF, FF, AF);
              let bF = new tF(rF, GF, FF, AF);
              return sF & QF.IncludeAnonymous || !bF.type.isAnonymous ? bF : bF.nextChild(cF < 0 ? rF.children.length - 1 : 0, cF, IF, KF, sF)
            }
          }
          if (sF & QF.IncludeAnonymous || !AF.type.isAnonymous) return null;
          if (FF = AF.index >= 0 ? AF.index + cF : cF < 0 ? -1 : AF._parent._tree.children.length, AF = AF._parent, !AF) return null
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
      enter(FF, cF) {
        let IF, KF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (!(KF & QF.IgnoreOverlays) && (IF = iF.get(this._tree)) && IF.overlay) {
          let sF = FF - this.from,
            AF = KF & QF.EnterBracketed && IF.bracketed;
          for (let {
              from: FF,
              to: KF
            }
            of IF.overlay)
            if ((cF > 0 || AF ? FF <= sF : FF < sF) && (cF < 0 || AF ? KF >= sF : KF > sF)) return new tF(IF.tree, IF.overlay[0].from + this.from, -1, this)
        }
        return this.nextChild(0, 1, FF, cF, KF)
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

    function RF(FF, cF, IF, KF) {
      let sF = FF.cursor(),
        AF = [];
      if (!sF.firstChild()) return AF;
      if (null != IF)
        for (let uF = !1; !uF;)
          if (uF = sF.type.is(IF), !sF.nextSibling()) return AF;
      for (;;) {
        if (null != KF && sF.type.is(KF)) return AF;
        if (sF.type.is(cF) && AF.push(sF.node), !sF.nextSibling()) return null == KF ? AF : []
      }
    }

    function pF(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cF.length - 1;
      for (let KF = FF; IF >= 0; KF = KF.parent) {
        if (!KF) return !1;
        if (!KF.type.isAnonymous) {
          if (cF[IF] && cF[IF] != KF.name) return !1;
          IF--
        }
      }
      return !0
    }
    class fF {
      constructor(FF, cF, IF, KF) {
        this.parent = FF, this.buffer = cF, this.index = IF, this.start = KF
      }
    }
    class MF extends VF {
      get name() {
        return this.type.name
      }
      get from() {
        return this.context.start + this.context.buffer.buffer[this.index + 1]
      }
      get to() {
        return this.context.start + this.context.buffer.buffer[this.index + 2]
      }
      constructor(FF, cF, IF) {
        super(), this.context = FF, this._parent = cF, this.index = IF, this.type = FF.buffer.set.types[FF.buffer.buffer[IF]]
      }
      child(FF, cF, IF) {
        let {
          buffer: KF
        } = this.context, sF = KF.findChild(this.index + 4, KF.buffer[this.index + 3], FF, cF - this.context.start, IF);
        return sF < 0 ? null : new MF(this.context, this, sF)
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
      enter(FF, cF) {
        if ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0) & QF.ExcludeBuffers) return null;
        let {
          buffer: IF
        } = this.context, KF = IF.findChild(this.index + 4, IF.buffer[this.index + 3], cF > 0 ? 1 : -1, FF - this.context.start, cF);
        return KF < 0 ? null : new MF(this.context, this, KF)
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
        } = this.context, cF = FF.buffer[this.index + 3];
        return cF < (this._parent ? FF.buffer[this._parent.index + 3] : FF.buffer.length) ? new MF(this.context, this._parent, cF) : this.externalSibling(1)
      }
      get prevSibling() {
        let {
          buffer: FF
        } = this.context, cF = this._parent ? this._parent.index + 4 : 0;
        return this.index == cF ? this.externalSibling(-1) : new MF(this.context, this._parent, FF.findChild(cF, this.index, -1, 0, 4))
      }
      get tree() {
        return null
      }
      toTree() {
        let FF = [],
          cF = [],
          {
            buffer: IF
          } = this.context,
          KF = this.index + 4,
          sF = IF.buffer[this.index + 3];
        if (sF > KF) {
          let AF = IF.buffer[this.index + 1];
          FF.push(IF.slice(KF, sF, AF)), cF.push(0)
        }
        return new YF(this.type, FF, cF, this.to - this.from)
      }
      toString() {
        return this.context.buffer.childString(this.index)
      }
    }

    function eF(FF) {
      if (!FF.length) return null;
      let cF = 0,
        IF = FF[0];
      for (let AF = 1; AF < FF.length; AF++) {
        let KF = FF[AF];
        (KF.from > IF.from || KF.to < IF.to) && (IF = KF, cF = AF)
      }
      let KF = IF instanceof tF && IF.index < 0 ? null : IF.parent,
        sF = FF.slice();
      return KF ? sF[cF] = KF : sF.splice(cF, 1), new DF(sF, IF)
    }
    class DF {
      constructor(FF, cF) {
        this.heads = FF, this.node = cF
      }
      get next() {
        return eF(this.heads)
      }
    }
    class LF {
      get name() {
        return this.type.name
      }
      constructor(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = cF & ~QF.EnterBracketed, FF instanceof tF) this.yieldNode(FF);
        else {
          this._tree = FF.context.parent, this.buffer = FF.context;
          for (let cF = FF._parent; cF; cF = cF._parent) this.stack.unshift(cF.index);
          this.bufferNode = FF, this.yieldBuf(FF.index)
        }
      }
      yieldNode(FF) {
        return !!FF && (this._tree = FF, this.type = FF.type, this.from = FF.from, this.to = FF.to, !0)
      }
      yieldBuf(FF, cF) {
        this.index = FF;
        let {
          start: IF,
          buffer: KF
        } = this.buffer;
        return this.type = cF || KF.set.types[KF.buffer[FF]], this.from = IF + KF.buffer[FF + 1], this.to = IF + KF.buffer[FF + 2], !0
      }
      yield(FF) {
        return !!FF && (FF instanceof tF ? (this.buffer = null, this.yieldNode(FF)) : (this.buffer = FF.context, this.yieldBuf(FF.index, FF.type)))
      }
      toString() {
        return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString()
      }
      enterChild(FF, cF, IF) {
        if (!this.buffer) return this.yield(this._tree.nextChild(FF < 0 ? this._tree._tree.children.length - 1 : 0, FF, cF, IF, this.mode));
        let {
          buffer: KF
        } = this.buffer, sF = KF.findChild(this.index + 4, KF.buffer[this.index + 3], FF, cF - this.buffer.start, IF);
        return !(sF < 0) && (this.stack.push(this.index), this.yieldBuf(sF))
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
      enter(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.mode;
        return this.buffer ? !(IF & QF.ExcludeBuffers) && this.enterChild(1, FF, cF) : this.yield(this._tree.enter(FF, cF, IF))
      }
      parent() {
        if (!this.buffer) return this.yieldNode(this.mode & QF.IncludeAnonymous ? this._tree._parent : this._tree.parent);
        if (this.stack.length) return this.yieldBuf(this.stack.pop());
        let FF = this.mode & QF.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
        return this.buffer = null, this.yieldNode(FF)
      }
      sibling(FF) {
        if (!this.buffer) return !!this._tree._parent && this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + FF, FF, 0, 4, this.mode));
        let {
          buffer: cF
        } = this.buffer, IF = this.stack.length - 1;
        if (FF < 0) {
          let FF = IF < 0 ? 0 : this.stack[IF] + 4;
          if (this.index != FF) return this.yieldBuf(cF.findChild(FF, this.index, -1, 0, 4))
        } else {
          let FF = cF.buffer[this.index + 3];
          if (FF < (IF < 0 ? cF.buffer.length : cF.buffer[this.stack[IF] + 3])) return this.yieldBuf(FF)
        }
        return IF < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + FF, FF, 0, 4, this.mode))
      }
      nextSibling() {
        return this.sibling(1)
      }
      prevSibling() {
        return this.sibling(-1)
      }
      atLastNode(FF) {
        let cF, IF, {
          buffer: KF
        } = this;
        if (KF) {
          if (FF > 0) {
            if (this.index < KF.buffer.buffer.length) return !1
          } else
            for (let FF = 0; FF < this.index; FF++)
              if (KF.buffer.buffer[FF + 3] < this.index) return !1;
          ({
            index: cF,
            parent: IF
          } = KF)
        } else({
          index: cF,
          _parent: IF
        } = this._tree);
        for (; IF;
          ({
            index: cF,
            _parent: IF
          } = IF))
          if (cF > -1)
            for (let KF = cF + FF, sF = FF < 0 ? -1 : IF._tree.children.length; KF != sF; KF += FF) {
              let FF = IF._tree.children[KF];
              if (this.mode & QF.IncludeAnonymous || FF instanceof BF || !FF.type.isAnonymous || CF(FF)) return !1
            }
        return !0
      }
      move(FF, cF) {
        if (cF && this.enterChild(FF, 0, 4)) return !0;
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
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        for (;
          (this.from == this.to || (cF < 1 ? this.from >= FF : this.from > FF) || (cF > -1 ? this.to <= FF : this.to < FF)) && this.parent(););
        for (; this.enterChild(1, FF, cF););
        return this
      }
      get node() {
        if (!this.buffer) return this._tree;
        let FF = this.bufferNode,
          cF = null,
          IF = 0;
        if (FF && FF.context == this.buffer) FF: for (let KF = this.index, sF = this.stack.length; sF >= 0;) {
          for (let AF = FF; AF; AF = AF._parent)
            if (AF.index == KF) {
              if (KF == this.index) return AF;
              cF = AF, IF = sF + 1;
              break FF
            } KF = this.stack[--sF]
        }
        for (let KF = IF; KF < this.stack.length; KF++) cF = new MF(this.buffer, cF, this.stack[KF]);
        return this.bufferNode = new MF(this.buffer, cF, this.index)
      }
      get tree() {
        return this.buffer ? null : this._tree._tree
      }
      iterate(FF, cF) {
        for (let IF = 0;;) {
          let KF = !1;
          if (this.type.isAnonymous || !1 !== FF(this)) {
            if (this.firstChild()) {
              IF++;
              continue
            }
            this.type.isAnonymous || (KF = !0)
          }
          for (;;) {
            if (KF && cF && cF(this), KF = this.type.isAnonymous, !IF) return;
            if (this.nextSibling()) break;
            this.parent(), IF--, KF = !0
          }
        }
      }
      matchContext(FF) {
        if (!this.buffer) return pF(this.node.parent, FF);
        let {
          buffer: cF
        } = this.buffer, {
          types: IF
        } = cF.set;
        for (let KF = FF.length - 1, sF = this.stack.length - 1; KF >= 0; sF--) {
          if (sF < 0) return pF(this._tree, FF, KF);
          let AF = IF[cF.buffer[this.stack[sF]]];
          if (!AF.isAnonymous) {
            if (FF[KF] && FF[KF] != AF.name) return !1;
            KF--
          }
        }
        return !0
      }
    }

    function CF(FF) {
      return FF.children.some((FF => FF instanceof BF || !FF.type.isAnonymous || CF(FF)))
    }
    const xF = new WeakMap;

    function aF(FF, cF) {
      if (!FF.isAnonymous || cF instanceof BF || cF.type != FF) return 1;
      let IF = xF.get(cF);
      if (null == IF) {
        IF = 1;
        for (let KF of cF.children) {
          if (KF.type != FF || !(KF instanceof YF)) {
            IF = 1;
            break
          }
          IF += aF(FF, KF)
        }
        xF.set(cF, IF)
      }
      return IF
    }

    function qF(FF, cF, IF, KF, sF, AF, uF, iF, bF) {
      let oF = 0;
      for (let QF = KF; QF < sF; QF++) oF += aF(FF, cF[QF]);
      let rF = Math.ceil(1.5 * oF / 8),
        GF = [],
        kF = [];
      return function cF(IF, KF, sF, uF, iF) {
        for (let oF = sF; oF < uF;) {
          let sF = oF,
            QF = KF[oF],
            YF = aF(FF, IF[oF]);
          for (oF++; oF < uF; oF++) {
            let cF = aF(FF, IF[oF]);
            if (YF + cF >= rF) break;
            YF += cF
          }
          if (oF == sF + 1) {
            if (YF > rF) {
              let FF = IF[sF];
              cF(FF.children, FF.positions, 0, FF.children.length, KF[sF] + iF);
              continue
            }
            GF.push(IF[sF])
          } else {
            let cF = KF[oF - 1] + IF[oF - 1].length - QF;
            GF.push(qF(FF, IF, KF, sF, oF, QF, cF, null, bF))
          }
          kF.push(QF + iF - AF)
        }
      }(cF, IF, KF, sF, 0), (iF || bF)(GF, kF, uF)
    }
    class PF {
      constructor() {
        this.map = new WeakMap
      }
      setBuffer(FF, cF, IF) {
        let KF = this.map.get(FF);
        KF || this.map.set(FF, KF = new Map), KF.set(cF, IF)
      }
      getBuffer(FF, cF) {
        let IF = this.map.get(FF);
        return IF && IF.get(cF)
      }
      set(FF, cF) {
        FF instanceof MF ? this.setBuffer(FF.context.buffer, FF.index, cF) : FF instanceof tF && this.map.set(FF.tree, cF)
      }
      get(FF) {
        return FF instanceof MF ? this.getBuffer(FF.context.buffer, FF.index) : FF instanceof tF ? this.map.get(FF.tree) : void 0
      }
      cursorSet(FF, cF) {
        FF.buffer ? this.setBuffer(FF.buffer.buffer, FF.index, cF) : this.map.set(FF.tree, cF)
      }
      cursorGet(FF) {
        return FF.buffer ? this.getBuffer(FF.buffer.buffer, FF.index) : this.map.get(FF.tree)
      }
    }
    class TF {
      constructor(FF, cF, IF, KF) {
        let sF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          AF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.from = FF, this.to = cF, this.tree = IF, this.offset = KF, this.open = (sF ? 1 : 0) | (AF ? 2 : 0)
      }
      get openStart() {
        return (1 & this.open) > 0
      }
      get openEnd() {
        return (2 & this.open) > 0
      }
      static addTree(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          KF = [new TF(0, FF.length, FF, 0, !1, IF)];
        for (let sF of cF) sF.to > FF.length && KF.push(sF);
        return KF
      }
      static applyChanges(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 128;
        if (!cF.length) return FF;
        let KF = [],
          sF = 1,
          AF = FF.length ? FF[0] : null;
        for (let uF = 0, iF = 0, bF = 0;; uF++) {
          let oF = uF < cF.length ? cF[uF] : null,
            rF = oF ? oF.fromA : 1e9;
          if (rF - iF >= IF)
            for (; AF && AF.from < rF;) {
              let cF = AF;
              if (iF >= cF.from || rF <= cF.to || bF) {
                let FF = Math.max(cF.from, iF) - bF,
                  IF = Math.min(cF.to, rF) - bF;
                cF = FF >= IF ? null : new TF(FF, IF, cF.tree, cF.offset + bF, uF > 0, !!oF)
              }
              if (cF && KF.push(cF), AF.to > rF) break;
              AF = sF < FF.length ? FF[sF++] : null
            }
          if (!oF) break;
          iF = oF.toA, bF = oF.toA - oF.toB
        }
        return KF
      }
    }
    class dF {
      startParse(FF, cF, IF) {
        return "string" == typeof FF && (FF = new XF(FF)), IF = IF ? IF.length ? IF.map((FF => new AF(FF.from, FF.to))) : [new AF(0, 0)] : [new AF(0, FF.length)], this.createParse(FF, cF || [], IF)
      }
      parse(FF, cF, IF) {
        let KF = this.startParse(FF, cF, IF);
        for (;;) {
          let FF = KF.advance();
          if (FF) return FF
        }
      }
    }
    class XF {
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
      read(FF, cF) {
        return this.string.slice(FF, cF)
      }
    }
    new uF({
      perNode: !0
    })
  },
  55974: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => kF,
      c: () => bF,
      e: () => GF,
      h: () => xF
    });
    var KF = IF(55970);
    let sF = 0;
    class AF {
      constructor(FF, cF, IF, KF) {
        this.name = FF, this.set = cF, this.base = IF, this.modified = KF, this.id = sF++
      }
      toString() {
        let {
          name: FF
        } = this;
        for (let cF of this.modified) cF.name && (FF = `${cF.name}(${FF})`);
        return FF
      }
      static define(FF, cF) {
        let IF = "string" == typeof FF ? FF : "?";
        if (FF instanceof AF && (cF = FF), null === cF || void 0 === cF ? void 0 : cF.base) throw new Error("Can not derive from a modified tag");
        let KF = new AF(IF, [], null, []);
        if (KF.set.push(KF), cF)
          for (let sF of cF.set) KF.set.push(sF);
        return KF
      }
      static defineModifier(FF) {
        let cF = new iF(FF);
        return FF => FF.modified.indexOf(cF) > -1 ? FF : iF.get(FF.base || FF, FF.modified.concat(cF).sort(((FF, cF) => FF.id - cF.id)))
      }
    }
    let uF = 0;
    class iF {
      constructor(FF) {
        this.name = FF, this.instances = [], this.id = uF++
      }
      static get(FF, cF) {
        if (!cF.length) return FF;
        let IF = cF[0].instances.find((IF => {
          return IF.base == FF && (KF = cF, sF = IF.modified, KF.length == sF.length && KF.every(((FF, cF) => FF == sF[cF])));
          var KF, sF
        }));
        if (IF) return IF;
        let KF = [],
          sF = new AF(FF.name, KF, FF, cF);
        for (let AF of cF) AF.instances.push(sF);
        let uF = function(FF) {
          let cF = [
            []
          ];
          for (let IF = 0; IF < FF.length; IF++)
            for (let KF = 0, sF = cF.length; KF < sF; KF++) cF.push(cF[KF].concat(FF[IF]));
          return cF.sort(((FF, cF) => cF.length - FF.length))
        }(cF);
        for (let AF of FF.set)
          if (!AF.modified.length)
            for (let FF of uF) KF.push(iF.get(AF, FF));
        return sF
      }
    }

    function bF(FF) {
      let cF = Object.create(null);
      for (let IF in FF) {
        let KF = FF[IF];
        Array.isArray(KF) || (KF = [KF]);
        for (let FF of IF.split(" "))
          if (FF) {
            let IF = [],
              sF = 2,
              AF = FF;
            for (let cF = 0;;) {
              if ("..." == AF && cF > 0 && cF + 3 == FF.length) {
                sF = 1;
                break
              }
              let KF = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(AF);
              if (!KF) throw new RangeError("Invalid path: " + FF);
              if (IF.push("*" == KF[0] ? "" : '"' == KF[0][0] ? JSON.parse(KF[0]) : KF[0]), cF += KF[0].length, cF == FF.length) break;
              let uF = FF[cF++];
              if (cF == FF.length && "!" == uF) {
                sF = 0;
                break
              }
              if ("/" != uF) throw new RangeError("Invalid path: " + FF);
              AF = FF.slice(cF)
            }
            let uF = IF.length - 1,
              iF = IF[uF];
            if (!iF) throw new RangeError("Invalid path: " + FF);
            let bF = new rF(KF, sF, uF > 0 ? IF.slice(0, uF) : null);
            cF[iF] = bF.sort(cF[iF])
          }
      }
      return oF.add(cF)
    }
    const oF = new KF.j({
      combine(FF, cF) {
        let IF, KF, sF;
        for (; FF || cF;) {
          if (!FF || cF && FF.depth >= cF.depth ? (sF = cF, cF = cF.next) : (sF = FF, FF = FF.next), IF && IF.mode == sF.mode && !sF.context && !IF.context) continue;
          let AF = new rF(sF.tags, sF.mode, sF.context);
          IF ? IF.next = AF : KF = AF, IF = AF
        }
        return KF
      }
    });
    class rF {
      constructor(FF, cF, IF, KF) {
        this.tags = FF, this.mode = cF, this.context = IF, this.next = KF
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

    function GF(FF, cF) {
      let IF = Object.create(null);
      for (let AF of FF)
        if (Array.isArray(AF.tag))
          for (let FF of AF.tag) IF[FF.id] = AF.class;
        else IF[AF.tag.id] = AF.class;
      let {
        scope: KF,
        all: sF = null
      } = cF || {};
      return {
        style: FF => {
          let cF = sF;
          for (let KF of FF)
            for (let FF of KF.set) {
              let KF = IF[FF.id];
              if (KF) {
                cF = cF ? cF + " " + KF : KF;
                break
              }
            }
          return cF
        },
        scope: KF
      }
    }

    function kF(FF, cF, IF) {
      let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : FF.length,
        AF = new QF(KF, Array.isArray(cF) ? cF : [cF], IF);
      AF.highlightRange(FF.cursor(), KF, sF, "", AF.highlighters), AF.flush(sF)
    }
    rF.empty = new rF([], 2, null);
    class QF {
      constructor(FF, cF, IF) {
        this.at = FF, this.highlighters = cF, this.span = IF, this.class = ""
      }
      startSpan(FF, cF) {
        cF != this.class && (this.flush(FF), FF > this.at && (this.at = FF), this.class = cF)
      }
      flush(FF) {
        FF > this.at && this.class && this.span(this.at, FF, this.class)
      }
      highlightRange(FF, cF, IF, sF, AF) {
        let {
          type: uF,
          from: iF,
          to: bF
        } = FF;
        if (iF >= IF || bF <= cF) return;
        uF.isTop && (AF = this.highlighters.filter((FF => !FF.scope || FF.scope(uF))));
        let GF = sF,
          kF = function(FF) {
            let cF = FF.type.prop(oF);
            for (; cF && cF.context && !FF.matchContext(cF.context);) cF = cF.next;
            return cF || null
          }(FF) || rF.empty,
          QF = function(FF, cF) {
            let IF = null;
            for (let KF of FF) {
              let FF = KF.style(cF);
              FF && (IF = IF ? IF + " " + FF : FF)
            }
            return IF
          }(AF, kF.tags);
        if (QF && (GF && (GF += " "), GF += QF, 1 == kF.mode && (sF += (sF ? " " : "") + QF)), this.startSpan(Math.max(cF, iF), GF), kF.opaque) return;
        let YF = FF.tree && FF.tree.prop(KF.j.mounted);
        if (YF && YF.overlay) {
          let KF = FF.node.enter(YF.overlay[0].from + iF, 1),
            uF = this.highlighters.filter((FF => !FF.scope || FF.scope(YF.tree.type))),
            oF = FF.firstChild();
          for (let rF = 0, kF = iF;; rF++) {
            let QF = rF < YF.overlay.length ? YF.overlay[rF] : null,
              zF = QF ? QF.from + iF : bF,
              BF = Math.max(cF, kF),
              JF = Math.min(IF, zF);
            if (BF < JF && oF)
              for (; FF.from < JF && (this.highlightRange(FF, BF, JF, sF, AF), this.startSpan(Math.min(JF, FF.to), GF), !(FF.to >= zF) && FF.nextSibling()););
            if (!QF || zF > IF) break;
            kF = QF.to + iF, kF > cF && (this.highlightRange(KF.cursor(), Math.max(cF, QF.from + iF), Math.min(IF, kF), "", uF), this.startSpan(Math.min(IF, kF), GF))
          }
          oF && FF.parent()
        } else if (FF.firstChild()) {
          YF && (sF = "");
          do {
            if (!(FF.to <= cF)) {
              if (FF.from >= IF) break;
              this.highlightRange(FF, cF, IF, sF, AF), this.startSpan(Math.min(IF, FF.to), GF)
            }
          } while (FF.nextSibling());
          FF.parent()
        }
      }
    }
    const YF = AF.define,
      zF = YF(),
      BF = YF(),
      JF = YF(BF),
      SF = YF(BF),
      VF = YF(),
      tF = YF(VF),
      RF = YF(VF),
      pF = YF(),
      fF = YF(pF),
      MF = YF(),
      eF = YF(),
      DF = YF(),
      LF = YF(DF),
      CF = YF(),
      xF = {
        comment: zF,
        lineComment: YF(zF),
        blockComment: YF(zF),
        docComment: YF(zF),
        name: BF,
        variableName: YF(BF),
        typeName: JF,
        tagName: YF(JF),
        propertyName: SF,
        attributeName: YF(SF),
        className: YF(BF),
        labelName: YF(BF),
        namespace: YF(BF),
        macroName: YF(BF),
        literal: VF,
        string: tF,
        docString: YF(tF),
        character: YF(tF),
        attributeValue: YF(tF),
        number: RF,
        integer: YF(RF),
        float: YF(RF),
        bool: YF(VF),
        regexp: YF(VF),
        escape: YF(VF),
        color: YF(VF),
        url: YF(VF),
        keyword: MF,
        self: YF(MF),
        null: YF(MF),
        atom: YF(MF),
        unit: YF(MF),
        modifier: YF(MF),
        operatorKeyword: YF(MF),
        controlKeyword: YF(MF),
        definitionKeyword: YF(MF),
        moduleKeyword: YF(MF),
        operator: eF,
        derefOperator: YF(eF),
        arithmeticOperator: YF(eF),
        logicOperator: YF(eF),
        bitwiseOperator: YF(eF),
        compareOperator: YF(eF),
        updateOperator: YF(eF),
        definitionOperator: YF(eF),
        typeOperator: YF(eF),
        controlOperator: YF(eF),
        punctuation: DF,
        separator: YF(DF),
        bracket: LF,
        angleBracket: YF(LF),
        squareBracket: YF(LF),
        paren: YF(LF),
        brace: YF(LF),
        content: pF,
        heading: fF,
        heading1: YF(fF),
        heading2: YF(fF),
        heading3: YF(fF),
        heading4: YF(fF),
        heading5: YF(fF),
        heading6: YF(fF),
        contentSeparator: YF(pF),
        list: YF(pF),
        quote: YF(pF),
        emphasis: YF(pF),
        strong: YF(pF),
        link: YF(pF),
        monospace: YF(pF),
        strikethrough: YF(pF),
        inserted: YF(),
        deleted: YF(),
        changed: YF(),
        invalid: YF(),
        meta: CF,
        documentMeta: YF(CF),
        annotation: YF(CF),
        processingInstruction: YF(CF),
        definition: AF.defineModifier("definition"),
        constant: AF.defineModifier("constant"),
        function: AF.defineModifier("function"),
        standard: AF.defineModifier("standard"),
        local: AF.defineModifier("local"),
        special: AF.defineModifier("special")
      };
    for (let aF in xF) {
      let FF = xF[aF];
      FF instanceof AF && (FF.name = aF)
    }
    GF([{
      tag: xF.link,
      class: "tok-link"
    }, {
      tag: xF.heading,
      class: "tok-heading"
    }, {
      tag: xF.emphasis,
      class: "tok-emphasis"
    }, {
      tag: xF.strong,
      class: "tok-strong"
    }, {
      tag: xF.keyword,
      class: "tok-keyword"
    }, {
      tag: xF.atom,
      class: "tok-atom"
    }, {
      tag: xF.bool,
      class: "tok-bool"
    }, {
      tag: xF.url,
      class: "tok-url"
    }, {
      tag: xF.labelName,
      class: "tok-labelName"
    }, {
      tag: xF.inserted,
      class: "tok-inserted"
    }, {
      tag: xF.deleted,
      class: "tok-deleted"
    }, {
      tag: xF.literal,
      class: "tok-literal"
    }, {
      tag: xF.string,
      class: "tok-string"
    }, {
      tag: xF.number,
      class: "tok-number"
    }, {
      tag: [xF.regexp, xF.escape, xF.special(xF.string)],
      class: "tok-string2"
    }, {
      tag: xF.variableName,
      class: "tok-variableName"
    }, {
      tag: xF.local(xF.variableName),
      class: "tok-variableName tok-local"
    }, {
      tag: xF.definition(xF.variableName),
      class: "tok-variableName tok-definition"
    }, {
      tag: xF.special(xF.variableName),
      class: "tok-variableName2"
    }, {
      tag: xF.definition(xF.propertyName),
      class: "tok-propertyName tok-definition"
    }, {
      tag: xF.typeName,
      class: "tok-typeName"
    }, {
      tag: xF.namespace,
      class: "tok-namespace"
    }, {
      tag: xF.className,
      class: "tok-className"
    }, {
      tag: xF.macroName,
      class: "tok-macroName"
    }, {
      tag: xF.propertyName,
      class: "tok-propertyName"
    }, {
      tag: xF.operator,
      class: "tok-operator"
    }, {
      tag: xF.comment,
      class: "tok-comment"
    }, {
      tag: xF.meta,
      class: "tok-meta"
    }, {
      tag: xF.invalid,
      class: "tok-invalid"
    }, {
      tag: xF.punctuation,
      class: "tok-punctuation"
    }])
  },
  55988: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => iF.j,
      f: () => uF.q,
      j: () => uF.C,
      l: () => uF.D,
      o: () => iF.r,
      q: () => fI,
      s: () => iF.M,
      u: () => iF.gb
    });
    var KF = IF(1614),
      sF = IF(1611),
      AF = IF(83),
      uF = IF(55946),
      iF = IF(55955),
      bF = IF(55967),
      oF = IF(55970);

    function rF(FF, cF) {
      return IF => {
        let {
          state: KF,
          dispatch: sF
        } = IF;
        if (KF.readOnly) return !1;
        let AF = FF(cF, KF);
        return !!AF && (sF(KF.update(AF)), !0)
      }
    }
    const GF = rF(JF, 0),
      kF = rF(BF, 0),
      QF = rF(((FF, cF) => BF(FF, cF, function(FF) {
        let cF = [];
        for (let IF of FF.selection.xB) {
          let KF = FF.doc.lineAt(IF.from),
            sF = IF.to <= KF.to ? KF : FF.doc.lineAt(IF.to);
          sF.from > KF.from && sF.from == IF.to && (sF = IF.to == KF.to + 1 ? KF : FF.doc.lineAt(IF.to - 1));
          let AF = cF.length - 1;
          AF >= 0 && cF[AF].to > KF.from ? cF[AF].to = sF.to : cF.push({
            from: KF.from + /^\s*/.exec(KF.text)[0].length,
            to: sF.to
          })
        }
        return cF
      }(cF))), 0);

    function YF(FF, cF) {
      let IF = FF.languageDataAt("commentTokens", cF, 1);
      return IF.length ? IF[0] : {}
    }
    const zF = 50;

    function BF(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cF.selection.xB,
        KF = IF.map((FF => YF(cF, FF.from).block));
      if (!KF.every((FF => FF))) return null;
      let sF = IF.map(((FF, IF) => function(FF, cF, IF, KF) {
        let sF, AF, {
            open: uF,
            close: iF
          } = cF,
          bF = FF.sliceDoc(IF - zF, IF),
          oF = FF.sliceDoc(KF, KF + zF),
          rF = /\s*$/.exec(bF)[0].length,
          GF = /^\s*/.exec(oF)[0].length,
          kF = bF.length - rF;
        if (bF.slice(kF - uF.length, kF) == uF && oF.slice(GF, GF + iF.length) == iF) return {
          open: {
            pos: IF - rF,
            margin: rF && 1
          },
          close: {
            pos: KF + GF,
            margin: GF && 1
          }
        };
        KF - IF <= 2 * zF ? sF = AF = FF.sliceDoc(IF, KF) : (sF = FF.sliceDoc(IF, IF + zF), AF = FF.sliceDoc(KF - zF, KF));
        let QF = /^\s*/.exec(sF)[0].length,
          YF = /\s*$/.exec(AF)[0].length,
          BF = AF.length - YF - iF.length;
        return sF.slice(QF, QF + uF.length) == uF && AF.slice(BF, BF + iF.length) == iF ? {
          open: {
            pos: IF + QF + uF.length,
            margin: /\s/.test(sF.charAt(QF + uF.length)) ? 1 : 0
          },
          close: {
            pos: KF - YF - iF.length,
            margin: /\s/.test(AF.charAt(BF - 1)) ? 1 : 0
          }
        } : null
      }(cF, KF[IF], FF.from, FF.to)));
      if (2 != FF && !sF.every((FF => FF))) return {
        changes: cF.changes(IF.map(((FF, cF) => sF[cF] ? [] : [{
          from: FF.from,
          insert: KF[cF].open + " "
        }, {
          from: FF.to,
          insert: " " + KF[cF].close
        }])))
      };
      if (1 != FF && sF.some((FF => FF))) {
        let FF = [];
        for (let cF, IF = 0; IF < sF.length; IF++)
          if (cF = sF[IF]) {
            let sF = KF[IF],
              {
                open: AF,
                close: uF
              } = cF;
            FF.push({
              from: AF.pos - sF.open.length,
              to: AF.pos + AF.margin
            }, {
              from: uF.pos - uF.margin,
              to: uF.pos + sF.close.length
            })
          } return {
          changes: FF
        }
      }
      return null
    }

    function JF(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cF.selection.xB,
        KF = [],
        sF = -1;
      FF: for (let {
          from: AF,
          to: uF
        }
        of IF) {
        let FF, IF = KF.length,
          iF = 1e9;
        for (let bF = AF; bF <= uF;) {
          let IF = cF.doc.lineAt(bF);
          if (void 0 == FF && (FF = YF(cF, IF.from).line, !FF)) continue FF;
          if (IF.from > sF && (AF == uF || uF > IF.from)) {
            sF = IF.from;
            let cF = /^\s*/.exec(IF.text)[0].length,
              AF = cF == IF.length,
              uF = IF.text.slice(cF, cF + FF.length) == FF ? cF : -1;
            cF < IF.text.length && cF < iF && (iF = cF), KF.push({
              line: IF,
              comment: uF,
              token: FF,
              indent: cF,
              empty: AF,
              single: !1
            })
          }
          bF = IF.to + 1
        }
        if (iF < 1e9)
          for (let cF = IF; cF < KF.length; cF++) KF[cF].indent < KF[cF].line.text.length && (KF[cF].indent = iF);
        KF.length == IF + 1 && (KF[IF].single = !0)
      }
      if (2 != FF && KF.some((FF => FF.comment < 0 && (!FF.empty || FF.single)))) {
        let FF = [];
        for (let {
            line: cF,
            token: sF,
            indent: AF,
            empty: uF,
            single: iF
          }
          of KF) !iF && uF || FF.push({
          from: cF.from + AF,
          insert: sF + " "
        });
        let IF = cF.changes(FF);
        return {
          changes: IF,
          selection: cF.selection.map(IF, 1)
        }
      }
      if (1 != FF && KF.some((FF => FF.comment >= 0))) {
        let FF = [];
        for (let {
            line: cF,
            comment: IF,
            token: sF
          }
          of KF)
          if (IF >= 0) {
            let KF = cF.from + IF,
              AF = KF + sF.length;
            " " == cF.text[AF - cF.from] && AF++, FF.push({
              from: KF,
              to: AF
            })
          } return {
          changes: FF
        }
      }
      return null
    }
    const SF = uF.c.define(),
      VF = uF.c.define(),
      tF = uF.n.define(),
      RF = uF.n.define({
        combine: FF => (0, uF.S)(FF, {
          minDepth: 100,
          newGroupDelay: 500,
          joinToEvent: (FF, cF) => cF
        }, {
          minDepth: Math.max,
          newGroupDelay: Math.min,
          joinToEvent: (FF, cF) => (IF, KF) => FF(IF, KF) || cF(IF, KF)
        })
      }),
      pF = uF.D.define({
        create: () => HF.empty,
        update(FF, cF) {
          let IF = cF.state.facet(RF),
            KF = cF.annotation(SF);
          if (KF) {
            let sF = CF.fromTransaction(cF, KF.selection),
              AF = KF.side,
              uF = 0 == AF ? FF.undone : FF.done;
            return uF = sF ? xF(uF, uF.length, IF.minDepth, sF) : TF(uF, cF.startState.selection), new HF(0 == AF ? KF.rest : uF, 0 == AF ? uF : KF.rest)
          }
          let sF = cF.annotation(VF);
          if ("full" != sF && "before" != sF || (FF = FF.isolate()), !1 === cF.annotation(uF.L.addToHistory)) return cF.changes.empty ? FF : FF.addMapping(cF.changes.desc);
          let AF = CF.fromTransaction(cF),
            iF = cF.annotation(uF.L.time),
            bF = cF.annotation(uF.L.userEvent);
          return AF ? FF = FF.addChanges(AF, iF, bF, IF, cF) : cF.selection && (FF = FF.addSelection(cF.startState.selection, iF, bF, IF.newGroupDelay)), "full" != sF && "after" != sF || (FF = FF.isolate()), FF
        },
        toJSON: FF => ({
          done: FF.done.map((FF => FF.toJSON())),
          undone: FF.undone.map((FF => FF.toJSON()))
        }),
        fromJSON: FF => new HF(FF.done.map(CF.fromJSON), FF.undone.map(CF.fromJSON))
      });

    function fF(FF, cF) {
      return function(IF) {
        let {
          state: KF,
          dispatch: sF
        } = IF;
        if (!cF && KF.readOnly) return !1;
        let AF = KF.field(pF, !1);
        if (!AF) return !1;
        let uF = AF.pop(FF, KF, cF);
        return !!uF && (sF(uF), !0)
      }
    }
    const MF = fF(0, !1),
      eF = fF(1, !1),
      DF = fF(0, !0),
      LF = fF(1, !0);
    class CF {
      constructor(FF, cF, IF, KF, sF) {
        this.changes = FF, this.effects = cF, this.mapped = IF, this.startSelection = KF, this.selectionsAfter = sF
      }
      setSelAfter(FF) {
        return new CF(this.changes, this.effects, this.mapped, this.startSelection, FF)
      }
      toJSON() {
        var FF, cF, IF;
        return {
          changes: null === (FF = this.changes) || void 0 === FF ? void 0 : FF.toJSON(),
          mapped: null === (cF = this.mapped) || void 0 === cF ? void 0 : cF.toJSON(),
          startSelection: null === (IF = this.startSelection) || void 0 === IF ? void 0 : IF.toJSON(),
          selectionsAfter: this.selectionsAfter.map((FF => FF.toJSON()))
        }
      }
      static fromJSON(FF) {
        return new CF(FF.changes && uF.ChangeSet.fromJSON(FF.changes), [], FF.mapped && uF.d.fromJSON(FF.mapped), FF.startSelection && uF.j.fromJSON(FF.startSelection), FF.selectionsAfter.map(uF.j.fromJSON))
      }
      static fromTransaction(FF, cF) {
        let IF = qF;
        for (let KF of FF.startState.facet(tF)) {
          let cF = KF(FF);
          cF.length && (IF = IF.concat(cF))
        }
        return !IF.length && FF.changes.empty ? null : new CF(FF.changes.invert(FF.startState.doc), IF, void 0, cF || FF.startState.selection, qF)
      }
      static selection(FF) {
        return new CF(void 0, qF, void 0, void 0, FF)
      }
    }

    function xF(FF, cF, IF, KF) {
      let sF = cF + 1 > IF + 20 ? cF - IF - 1 : 0,
        AF = FF.slice(sF, cF);
      return AF.push(KF), AF
    }

    function aF(FF, cF) {
      return FF.length ? cF.length ? FF.concat(cF) : FF : cF
    }
    const qF = [],
      PF = 200;

    function TF(FF, cF) {
      if (FF.length) {
        let IF = FF[FF.length - 1],
          KF = IF.selectionsAfter.slice(Math.max(0, IF.selectionsAfter.length - PF));
        return KF.length && KF[KF.length - 1].eq(cF) ? FF : (KF.push(cF), xF(FF, FF.length - 1, 1e9, IF.setSelAfter(KF)))
      }
      return [CF.selection([cF])]
    }

    function dF(FF) {
      let cF = FF[FF.length - 1],
        IF = FF.slice();
      return IF[FF.length - 1] = cF.setSelAfter(cF.selectionsAfter.slice(0, cF.selectionsAfter.length - 1)), IF
    }

    function XF(FF, cF) {
      if (!FF.length) return FF;
      let IF = FF.length,
        KF = qF;
      for (; IF;) {
        let sF = yF(FF[IF - 1], cF, KF);
        if (sF.changes && !sF.changes.empty || sF.effects.length) {
          let cF = FF.slice(0, IF);
          return cF[IF - 1] = sF, cF
        }
        cF = sF.mapped, IF--, KF = sF.selectionsAfter
      }
      return KF.length ? [CF.selection(KF)] : qF
    }

    function yF(FF, cF, IF) {
      let KF = aF(FF.selectionsAfter.length ? FF.selectionsAfter.map((FF => FF.map(cF))) : qF, IF);
      if (!FF.changes) return CF.selection(KF);
      let sF = FF.changes.map(cF),
        AF = cF.mapDesc(FF.changes, !0),
        iF = FF.mapped ? FF.mapped.composeDesc(AF) : AF;
      return new CF(sF, uF.C.mapEffects(FF.effects, cF), iF, FF.startSelection.map(AF), KF)
    }
    const lF = /^(input\.type|delete)($|\.)/;
    class HF {
      constructor(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
        this.done = FF, this.undone = cF, this.prevTime = IF, this.prevUserEvent = KF
      }
      isolate() {
        return this.prevTime ? new HF(this.done, this.undone) : this
      }
      addChanges(FF, cF, IF, KF, sF) {
        let AF = this.done,
          iF = AF[AF.length - 1];
        return AF = iF && iF.changes && !iF.changes.empty && FF.changes && (!IF || lF.test(IF)) && (!iF.selectionsAfter.length && cF - this.prevTime < KF.newGroupDelay && KF.joinToEvent(sF, function(FF, cF) {
          let IF = [],
            KF = !1;
          return FF.iterChangedRanges(((FF, cF) => IF.push(FF, cF))), cF.iterChangedRanges(((FF, cF, sF, AF) => {
            for (let uF = 0; uF < IF.length;) {
              let FF = IF[uF++],
                cF = IF[uF++];
              AF >= FF && sF <= cF && (KF = !0)
            }
          })), KF
        }(iF.changes, FF.changes)) || "input.type.compose" == IF) ? xF(AF, AF.length - 1, KF.minDepth, new CF(FF.changes.compose(iF.changes), aF(uF.C.mapEffects(FF.effects, iF.changes), iF.effects), iF.mapped, iF.startSelection, qF)) : xF(AF, AF.length, KF.minDepth, FF), new HF(AF, qF, cF, IF)
      }
      addSelection(FF, cF, IF, KF) {
        let sF = this.done.length ? this.done[this.done.length - 1].selectionsAfter : qF;
        return sF.length > 0 && cF - this.prevTime < KF && IF == this.prevUserEvent && IF && /^select($|\.)/.test(IF) && (AF = sF[sF.length - 1], uF = FF, AF.xB.length == uF.xB.length && 0 === AF.xB.filter(((FF, cF) => FF.empty != uF.xB[cF].empty)).length) ? this : new HF(TF(this.done, FF), this.undone, cF, IF);
        var AF, uF
      }
      addMapping(FF) {
        return new HF(XF(this.done, FF), XF(this.undone, FF), this.prevTime, this.prevUserEvent)
      }
      pop(FF, cF, IF) {
        let KF = 0 == FF ? this.done : this.undone;
        if (0 == KF.length) return null;
        let sF = KF[KF.length - 1],
          AF = sF.selectionsAfter[0] || (sF.startSelection ? sF.startSelection.map(sF.changes.invertedDesc, 1) : cF.selection);
        if (IF && sF.selectionsAfter.length) return cF.update({
          selection: sF.selectionsAfter[sF.selectionsAfter.length - 1],
          annotations: SF.of({
            side: FF,
            rest: dF(KF),
            selection: AF
          }),
          userEvent: 0 == FF ? "select.undo" : "select.redo",
          scrollIntoView: !0
        });
        if (sF.changes) {
          let IF = 1 == KF.length ? qF : KF.slice(0, KF.length - 1);
          return sF.mapped && (IF = XF(IF, sF.mapped)), cF.update({
            changes: sF.changes,
            selection: sF.startSelection,
            effects: sF.effects,
            annotations: SF.of({
              side: FF,
              rest: IF,
              selection: AF
            }),
            filter: !1,
            userEvent: 0 == FF ? "undo" : "redo",
            scrollIntoView: !0
          })
        }
        return null
      }
    }
    HF.empty = new HF(qF, qF);
    const OF = [{
      key: "Mod-z",
      run: MF,
      preventDefault: !0
    }, {
      key: "Mod-y",
      mac: "Mod-Shift-z",
      run: eF,
      preventDefault: !0
    }, {
      linux: "Ctrl-Shift-z",
      run: eF,
      preventDefault: !0
    }, {
      key: "Mod-u",
      run: DF,
      preventDefault: !0
    }, {
      key: "Alt-u",
      mac: "Mod-Shift-u",
      run: LF,
      preventDefault: !0
    }];

    function UF(FF, cF) {
      return uF.j.create(FF.xB.map(cF), FF.mainIndex)
    }

    function hF(FF, cF) {
      return FF.update({
        selection: cF,
        scrollIntoView: !0,
        userEvent: "select"
      })
    }

    function mF(FF, cF) {
      let {
        state: IF,
        dispatch: KF
      } = FF, sF = UF(IF.selection, cF);
      return !sF.eq(IF.selection, !0) && (KF(hF(IF, sF)), !0)
    }

    function nF(FF, cF) {
      return uF.j.cursor(cF ? FF.to : FF.from)
    }

    function ZF(FF, cF) {
      return mF(FF, (IF => IF.empty ? FF.moveByChar(IF, cF) : nF(IF, cF)))
    }

    function jF(FF) {
      return FF.textDirectionAt(FF.state.selection.main.head) == iF.g.LTR
    }
    const NF = FF => ZF(FF, !jF(FF)),
      wF = FF => ZF(FF, jF(FF));

    function EF(FF, cF) {
      return mF(FF, (IF => IF.empty ? FF.moveByGroup(IF, cF) : nF(IF, cF)))
    }
    "undefined" != typeof Intl && Intl.Segmenter;

    function gF(FF, cF, IF) {
      if (cF.type.prop(IF)) return !0;
      let KF = cF.to - cF.from;
      return KF && (KF > 2 || /[^\s,.;:]/.test(FF.sliceDoc(cF.from, cF.to))) || cF.firstChild
    }

    function WF(FF, cF, IF) {
      let KF, sF, AF = (0, bF.wb)(FF).resolveInner(cF.head),
        iF = IF ? oF.j.closedBy : oF.j.openedBy;
      for (let uF = cF.head;;) {
        let cF = IF ? AF.childAfter(uF) : AF.childBefore(uF);
        if (!cF) break;
        gF(FF, cF, iF) ? AF = cF : uF = IF ? cF.to : cF.from
      }
      return sF = AF.type.prop(iF) && (KF = IF ? (0, bF.lb)(FF, AF.from, 1) : (0, bF.lb)(FF, AF.to, -1)) && KF.matched ? IF ? KF.end.to : KF.end.from : IF ? AF.to : AF.from, uF.j.cursor(sF, IF ? -1 : 1)
    }

    function vF(FF, cF) {
      return mF(FF, (IF => {
        if (!IF.empty) return nF(IF, cF);
        let KF = FF.moveVertically(IF, cF);
        return KF.head != IF.head ? KF : FF.moveToLineBoundary(IF, cF)
      }))
    }
    const Fc = FF => vF(FF, !1),
      cc = FF => vF(FF, !0);

    function Ic(FF) {
      let cF, IF = FF.scrollDOM.clientHeight < FF.scrollDOM.scrollHeight - 2,
        KF = 0,
        sF = 0;
      if (IF) {
        for (let cF of FF.state.facet(iF.j.scrollMargins)) {
          let IF = cF(FF);
          (null === IF || void 0 === IF ? void 0 : IF.top) && (KF = Math.max(null === IF || void 0 === IF ? void 0 : IF.top, KF)), (null === IF || void 0 === IF ? void 0 : IF.bottom) && (sF = Math.max(null === IF || void 0 === IF ? void 0 : IF.bottom, sF))
        }
        cF = FF.scrollDOM.clientHeight - KF - sF
      } else cF = (FF.dom.ownerDocument.defaultView || window).innerHeight;
      return {
        marginTop: KF,
        marginBottom: sF,
        selfScroll: IF,
        height: Math.max(FF.defaultLineHeight, cF - 5)
      }
    }

    function Kc(FF, cF) {
      let IF, KF = Ic(FF),
        {
          state: sF
        } = FF,
        AF = UF(sF.selection, (IF => IF.empty ? FF.moveVertically(IF, cF, KF.height) : nF(IF, cF)));
      if (AF.eq(sF.selection)) return !1;
      if (KF.selfScroll) {
        let cF = FF.coordsAtPos(sF.selection.main.head),
          uF = FF.scrollDOM.getBoundingClientRect(),
          bF = uF.top + KF.marginTop,
          oF = uF.bottom - KF.marginBottom;
        cF && cF.top > bF && cF.bottom < oF && (IF = iF.j.scrollIntoView(AF.main.head, {
          y: "start",
          yMargin: cF.top - bF
        }))
      }
      return FF.dispatch(hF(sF, AF), {
        effects: IF
      }), !0
    }
    const sc = FF => Kc(FF, !1),
      Ac = FF => Kc(FF, !0);

    function uc(FF, cF, IF) {
      let KF = FF.lineBlockAt(cF.head),
        sF = FF.moveToLineBoundary(cF, IF);
      if (sF.head == cF.head && sF.head != (IF ? KF.to : KF.from) && (sF = FF.moveToLineBoundary(cF, IF, !1)), !IF && sF.head == KF.from && KF.length) {
        let IF = /^\s*/.exec(FF.state.sliceDoc(KF.from, Math.min(KF.from + 100, KF.to)))[0].length;
        IF && cF.head != KF.from + IF && (sF = uF.j.cursor(KF.from + IF))
      }
      return sF
    }

    function ic(FF, cF, IF) {
      let KF = !1,
        sF = UF(FF.selection, (cF => {
          let sF = (0, bF.lb)(FF, cF.head, -1) || (0, bF.lb)(FF, cF.head, 1) || cF.head > 0 && (0, bF.lb)(FF, cF.head - 1, 1) || cF.head < FF.doc.length && (0, bF.lb)(FF, cF.head + 1, -1);
          if (!sF || !sF.end) return cF;
          KF = !0;
          let AF = sF.start.from == cF.head ? sF.end.to : sF.end.from;
          return IF ? uF.j.range(cF.anchor, AF) : uF.j.cursor(AF)
        }));
      return !!KF && (cF(hF(FF, sF)), !0)
    }

    function bc(FF, cF) {
      let IF = UF(FF.state.selection, (FF => {
        let IF = cF(FF);
        return uF.j.range(FF.anchor, IF.head, IF.goalColumn, IF.bidiLevel || void 0, IF.assoc)
      }));
      return !IF.eq(FF.state.selection) && (FF.dispatch(hF(FF.state, IF)), !0)
    }

    function oc(FF, cF) {
      return bc(FF, (IF => FF.moveByChar(IF, cF)))
    }
    const rc = FF => oc(FF, !jF(FF)),
      Gc = FF => oc(FF, jF(FF));

    function kc(FF, cF) {
      return bc(FF, (IF => FF.moveByGroup(IF, cF)))
    }

    function Qc(FF, cF) {
      return bc(FF, (IF => FF.moveVertically(IF, cF)))
    }
    const Yc = FF => Qc(FF, !1),
      zc = FF => Qc(FF, !0);

    function Bc(FF, cF) {
      return bc(FF, (IF => FF.moveVertically(IF, cF, Ic(FF).height)))
    }
    const Jc = FF => Bc(FF, !1),
      Sc = FF => Bc(FF, !0),
      Vc = FF => {
        let {
          state: cF,
          dispatch: IF
        } = FF;
        return IF(hF(cF, {
          anchor: 0
        })), !0
      },
      tc = FF => {
        let {
          state: cF,
          dispatch: IF
        } = FF;
        return IF(hF(cF, {
          anchor: cF.doc.length
        })), !0
      },
      Rc = FF => {
        let {
          state: cF,
          dispatch: IF
        } = FF;
        return IF(hF(cF, {
          anchor: cF.selection.main.anchor,
          head: 0
        })), !0
      },
      pc = FF => {
        let {
          state: cF,
          dispatch: IF
        } = FF;
        return IF(hF(cF, {
          anchor: cF.selection.main.anchor,
          head: cF.doc.length
        })), !0
      };

    function fc(FF, cF) {
      let {
        state: IF
      } = FF, KF = IF.selection, sF = IF.selection.xB.slice();
      for (let AF of IF.selection.xB) {
        let KF = IF.doc.lineAt(AF.head);
        if (cF ? KF.to < FF.state.doc.length : KF.from > 0)
          for (let IF = AF;;) {
            let AF = FF.moveVertically(IF, cF);
            if (AF.head < KF.from || AF.head > KF.to) {
              sF.some((FF => FF.head == AF.head)) || sF.push(AF);
              break
            }
            if (AF.head == IF.head) break;
            IF = AF
          }
      }
      return sF.length != KF.xB.length && (FF.dispatch(hF(IF, uF.j.create(sF, sF.length - 1))), !0)
    }

    function Mc(FF, cF) {
      if (FF.state.readOnly) return !1;
      let IF = "delete.selection",
        {
          state: KF
        } = FF,
        sF = KF.changeByRange((KF => {
          let {
            from: sF,
            to: AF
          } = KF;
          if (sF == AF) {
            let uF = cF(KF);
            uF < sF ? (IF = "delete.backward", uF = ec(FF, uF, !1)) : uF > sF && (IF = "delete.forward", uF = ec(FF, uF, !0)), sF = Math.min(sF, uF), AF = Math.max(AF, uF)
          } else sF = ec(FF, sF, !1), AF = ec(FF, AF, !0);
          return sF == AF ? {
            range: KF
          } : {
            changes: {
              from: sF,
              to: AF
            },
            range: uF.j.cursor(sF, sF < KF.head ? -1 : 1)
          }
        }));
      return !sF.changes.empty && (FF.dispatch(KF.update(sF, {
        scrollIntoView: !0,
        userEvent: IF,
        effects: "delete.selection" == IF ? iF.j.announce.of(KF.phrase("Selection deleted")) : void 0
      })), !0)
    }

    function ec(FF, cF, IF) {
      if (FF instanceof iF.j)
        for (let KF of FF.state.facet(iF.j.atomicRanges).map((cF => cF(FF)))) KF.between(cF, cF, ((FF, KF) => {
          FF < cF && KF > cF && (cF = IF ? KF : FF)
        }));
      return cF
    }
    const Dc = (FF, cF, IF) => Mc(FF, (KF => {
        let sF, AF, iF = KF.from,
          {
            state: oF
          } = FF,
          rF = oF.doc.lineAt(iF);
        if (IF && !cF && iF > rF.from && iF < rF.from + 200 && !/[^ \t]/.test(sF = rF.text.slice(0, iF - rF.from))) {
          if ("\t" == sF[sF.length - 1]) return iF - 1;
          let FF = (0, uF.W)(sF, oF.tabSize) % (0, bF.Y)(oF) || (0, bF.Y)(oF);
          for (let cF = 0; cF < FF && " " == sF[sF.length - 1 - cF]; cF++) iF--;
          AF = iF
        } else AF = (0, uF.Y)(rF.text, iF - rF.from, cF, cF) + rF.from, AF == iF && rF.number != (cF ? oF.doc.lines : 1) ? AF += cF ? 1 : -1 : !cF && /[\ufe00-\ufe0f]/.test(rF.text.slice(AF - rF.from, iF - rF.from)) && (AF = (0, uF.Y)(rF.text, AF - rF.from, !1, !1) + rF.from);
        return AF
      })),
      Lc = FF => Dc(FF, !1, !0),
      Cc = FF => Dc(FF, !0, !1),
      xc = (FF, cF) => Mc(FF, (IF => {
        let KF = IF.head,
          {
            state: sF
          } = FF,
          AF = sF.doc.lineAt(KF),
          iF = sF.charCategorizer(KF);
        for (let FF = null;;) {
          if (KF == (cF ? AF.to : AF.from)) {
            KF == IF.head && AF.number != (cF ? sF.doc.lines : 1) && (KF += cF ? 1 : -1);
            break
          }
          let bF = (0, uF.Y)(AF.text, KF - AF.from, cF) + AF.from,
            oF = AF.text.slice(Math.min(KF, bF) - AF.from, Math.max(KF, bF) - AF.from),
            rF = iF(oF);
          if (null != FF && rF != FF) break;
          " " == oF && KF == IF.head || (FF = rF), KF = bF
        }
        return KF
      })),
      ac = FF => xc(FF, !1);

    function qc(FF) {
      let cF = [],
        IF = -1;
      for (let KF of FF.selection.xB) {
        let sF = FF.doc.lineAt(KF.from),
          AF = FF.doc.lineAt(KF.to);
        if (KF.empty || KF.to != AF.from || (AF = FF.doc.lineAt(KF.to - 1)), IF >= sF.number) {
          let FF = cF[cF.length - 1];
          FF.to = AF.to, FF.xB.push(KF)
        } else cF.push({
          from: sF.from,
          to: AF.to,
          xB: [KF]
        });
        IF = AF.number + 1
      }
      return cF
    }

    function Pc(FF, cF, IF) {
      if (FF.readOnly) return !1;
      let KF = [],
        sF = [];
      for (let AF of qc(FF)) {
        if (IF ? AF.to == FF.doc.length : 0 == AF.from) continue;
        let cF = FF.doc.lineAt(IF ? AF.to + 1 : AF.from - 1),
          iF = cF.length + 1;
        if (IF) {
          KF.push({
            from: AF.to,
            to: cF.to
          }, {
            from: AF.from,
            insert: cF.text + FF.lineBreak
          });
          for (let cF of AF.xB) sF.push(uF.j.range(Math.min(FF.doc.length, cF.anchor + iF), Math.min(FF.doc.length, cF.head + iF)))
        } else {
          KF.push({
            from: cF.from,
            to: AF.from
          }, {
            from: AF.to,
            insert: FF.lineBreak + cF.text
          });
          for (let FF of AF.xB) sF.push(uF.j.range(FF.anchor - iF, FF.head - iF))
        }
      }
      return !!KF.length && (cF(FF.update({
        changes: KF,
        scrollIntoView: !0,
        selection: uF.j.create(sF, FF.selection.mainIndex),
        userEvent: "move.line"
      })), !0)
    }

    function Tc(FF, cF, IF) {
      if (FF.readOnly) return !1;
      let KF = [];
      for (let AF of qc(FF)) IF ? KF.push({
        from: AF.from,
        insert: FF.doc.slice(AF.from, AF.to) + FF.lineBreak
      }) : KF.push({
        from: AF.to,
        insert: FF.lineBreak + FF.doc.slice(AF.from, AF.to)
      });
      let sF = FF.changes(KF);
      return cF(FF.update({
        changes: sF,
        selection: FF.selection.map(sF, IF ? 1 : -1),
        scrollIntoView: !0,
        userEvent: "input.copyline"
      })), !0
    }
    const dc = Xc(!1);

    function Xc(FF) {
      return cF => {
        let {
          state: IF,
          dispatch: KF
        } = cF;
        if (IF.readOnly) return !1;
        let sF = IF.changeByRange((cF => {
          let {
            from: KF,
            to: sF
          } = cF, AF = IF.doc.lineAt(KF), iF = !FF && KF == sF && function(FF, cF) {
            if (/\(\)|\[\]|\{\}/.test(FF.sliceDoc(cF - 1, cF + 1))) return {
              from: cF,
              to: cF
            };
            let IF, KF = (0, bF.wb)(FF).resolveInner(cF),
              sF = KF.childBefore(cF),
              AF = KF.childAfter(cF);
            return sF && AF && sF.to <= cF && AF.from >= cF && (IF = sF.type.prop(oF.j.closedBy)) && IF.indexOf(AF.name) > -1 && FF.doc.lineAt(sF.to).from == FF.doc.lineAt(AF.from).from && !/\S/.test(FF.sliceDoc(sF.to, AF.from)) ? {
              from: sF.to,
              to: AF.from
            } : null
          }(IF, KF);
          FF && (KF = sF = (sF <= AF.to ? AF : IF.doc.lineAt(sF)).to);
          let rF = new bF.c(IF, {
              simulateBreak: KF,
              simulateDoubleBreak: !!iF
            }),
            GF = (0, bF.$)(rF, KF);
          for (null == GF && (GF = (0, uF.W)(/^\s*/.exec(IF.doc.lineAt(KF).text)[0], IF.tabSize)); sF < AF.to && /\s/.test(AF.text[sF - AF.from]);) sF++;
          iF ? ({
            from: KF,
            to: sF
          } = iF) : KF > AF.from && KF < AF.from + 100 && !/\S/.test(AF.text.slice(0, KF)) && (KF = AF.from);
          let kF = ["", (0, bF.gb)(IF, GF)];
          return iF && kF.push((0, bF.gb)(IF, rF.lineIndent(AF.from, -1))), {
            changes: {
              from: KF,
              to: sF,
              insert: uF.H.of(kF)
            },
            range: uF.j.cursor(KF + 1 + kF[1].length)
          }
        }));
        return KF(IF.update(sF, {
          scrollIntoView: !0,
          userEvent: "input"
        })), !0
      }
    }

    function yc(FF, cF) {
      let IF = -1;
      return FF.changeByRange((KF => {
        let sF = [];
        for (let uF = KF.from; uF <= KF.to;) {
          let AF = FF.doc.lineAt(uF);
          AF.number > IF && (KF.empty || KF.to > AF.from) && (cF(AF, sF, KF), IF = AF.number), uF = AF.to + 1
        }
        let AF = FF.changes(sF);
        return {
          changes: sF,
          range: uF.j.range(AF.mapPos(KF.anchor, 1), AF.mapPos(KF.head, 1))
        }
      }))
    }
    const lc = FF => {
        let {
          state: cF,
          dispatch: IF
        } = FF;
        return !cF.readOnly && (IF(cF.update(yc(cF, ((FF, IF) => {
          IF.push({
            from: FF.from,
            insert: cF.facet(bF.ib)
          })
        })), {
          userEvent: "input.indent"
        })), !0)
      },
      Hc = FF => {
        let {
          state: cF,
          dispatch: IF
        } = FF;
        return !cF.readOnly && (IF(cF.update(yc(cF, ((FF, IF) => {
          let KF = /^\s*/.exec(FF.text)[0];
          if (!KF) return;
          let sF = (0, uF.W)(KF, cF.tabSize),
            AF = 0,
            iF = (0, bF.gb)(cF, Math.max(0, sF - (0, bF.Y)(cF)));
          for (; AF < KF.length && AF < iF.length && KF.charCodeAt(AF) == iF.charCodeAt(AF);) AF++;
          IF.push({
            from: FF.from + AF,
            to: FF.from + KF.length,
            insert: iF.slice(AF)
          })
        })), {
          userEvent: "delete.dedent"
        })), !0)
      },
      Oc = [{
        key: "Alt-ArrowLeft",
        mac: "Ctrl-ArrowLeft",
        run: FF => mF(FF, (cF => WF(FF.state, cF, !jF(FF)))),
        shift: FF => bc(FF, (cF => WF(FF.state, cF, !jF(FF))))
      }, {
        key: "Alt-ArrowRight",
        mac: "Ctrl-ArrowRight",
        run: FF => mF(FF, (cF => WF(FF.state, cF, jF(FF)))),
        shift: FF => bc(FF, (cF => WF(FF.state, cF, jF(FF))))
      }, {
        key: "Alt-ArrowUp",
        run: FF => {
          let {
            state: cF,
            dispatch: IF
          } = FF;
          return Pc(cF, IF, !1)
        }
      }, {
        key: "Shift-Alt-ArrowUp",
        run: FF => {
          let {
            state: cF,
            dispatch: IF
          } = FF;
          return Tc(cF, IF, !1)
        }
      }, {
        key: "Alt-ArrowDown",
        run: FF => {
          let {
            state: cF,
            dispatch: IF
          } = FF;
          return Pc(cF, IF, !0)
        }
      }, {
        key: "Shift-Alt-ArrowDown",
        run: FF => {
          let {
            state: cF,
            dispatch: IF
          } = FF;
          return Tc(cF, IF, !0)
        }
      }, {
        key: "Mod-Alt-ArrowUp",
        run: FF => fc(FF, !1)
      }, {
        key: "Mod-Alt-ArrowDown",
        run: FF => fc(FF, !0)
      }, {
        key: "Escape",
        run: FF => {
          let {
            state: cF,
            dispatch: IF
          } = FF, KF = cF.selection, sF = null;
          return KF.xB.length > 1 ? sF = uF.j.create([KF.main]) : KF.main.empty || (sF = uF.j.create([uF.j.cursor(KF.main.head)])), !!sF && (IF(hF(cF, sF)), !0)
        }
      }, {
        key: "Mod-Enter",
        run: Xc(!0)
      }, {
        key: "Alt-l",
        mac: "Ctrl-l",
        run: FF => {
          let {
            state: cF,
            dispatch: IF
          } = FF, KF = qc(cF).map((FF => {
            let {
              from: IF,
              to: KF
            } = FF;
            return uF.j.range(IF, Math.min(KF + 1, cF.doc.length))
          }));
          return IF(cF.update({
            selection: uF.j.create(KF),
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Mod-i",
        run: FF => {
          let {
            state: cF,
            dispatch: IF
          } = FF, KF = UF(cF.selection, (FF => {
            let IF = (0, bF.wb)(cF),
              KF = IF.resolveStack(FF.from, 1);
            if (FF.empty) {
              let cF = IF.resolveStack(FF.from, -1);
              cF.node.from >= KF.node.from && cF.node.to <= KF.node.to && (KF = cF)
            }
            for (let cF = KF; cF; cF = cF.next) {
              let {
                node: IF
              } = cF;
              if ((IF.from < FF.from && IF.to >= FF.to || IF.to > FF.to && IF.from <= FF.from) && cF.next) return uF.j.range(IF.to, IF.from)
            }
            return FF
          }));
          return !KF.eq(cF.selection) && (IF(hF(cF, KF)), !0)
        },
        preventDefault: !0
      }, {
        key: "Mod-[",
        run: Hc
      }, {
        key: "Mod-]",
        run: lc
      }, {
        key: "Mod-Alt-\\",
        run: FF => {
          let {
            state: cF,
            dispatch: IF
          } = FF;
          if (cF.readOnly) return !1;
          let KF = Object.create(null),
            sF = new bF.c(cF, {
              overrideIndentation: FF => {
                let cF = KF[FF];
                return null == cF ? -1 : cF
              }
            }),
            AF = yc(cF, ((FF, IF, AF) => {
              let uF = (0, bF.$)(sF, FF.from);
              if (null == uF) return;
              /\S/.test(FF.text) || (uF = 0);
              let iF = /^\s*/.exec(FF.text)[0],
                oF = (0, bF.gb)(cF, uF);
              (iF != oF || AF.from < FF.from + iF.length) && (KF[FF.from] = uF, IF.push({
                from: FF.from,
                to: FF.from + iF.length,
                insert: oF
              }))
            }));
          return AF.changes.empty || IF(cF.update(AF, {
            userEvent: "indent"
          })), !0
        }
      }, {
        key: "Shift-Mod-k",
        run: FF => {
          if (FF.state.readOnly) return !1;
          let {
            state: cF
          } = FF, IF = cF.changes(qc(cF).map((FF => {
            let {
              from: IF,
              to: KF
            } = FF;
            return IF > 0 ? IF-- : KF < cF.doc.length && KF++, {
              from: IF,
              to: KF
            }
          }))), KF = UF(cF.selection, (cF => {
            let IF;
            if (FF.lineWrapping) {
              let KF = FF.lineBlockAt(cF.head),
                sF = FF.coordsAtPos(cF.head, cF.assoc || 1);
              sF && (IF = KF.bottom + FF.documentTop - sF.bottom + FF.defaultLineHeight / 2)
            }
            return FF.moveVertically(cF, !0, IF)
          })).map(IF);
          return FF.dispatch({
            changes: IF,
            selection: KF,
            scrollIntoView: !0,
            userEvent: "delete.line"
          }), !0
        }
      }, {
        key: "Shift-Mod-\\",
        run: FF => {
          let {
            state: cF,
            dispatch: IF
          } = FF;
          return ic(cF, IF, !1)
        }
      }, {
        key: "Mod-/",
        run: FF => {
          let {
            state: cF
          } = FF, IF = cF.doc.lineAt(cF.selection.main.from), KF = YF(FF.state, IF.from);
          return KF.line ? GF(FF) : !!KF.block && QF(FF)
        }
      }, {
        key: "Alt-A",
        run: kF
      }, {
        key: "Ctrl-m",
        mac: "Shift-Alt-m",
        run: FF => (FF.setTabFocusMode(), !0)
      }].concat([{
        key: "ArrowLeft",
        run: NF,
        shift: rc,
        preventDefault: !0
      }, {
        key: "Mod-ArrowLeft",
        mac: "Alt-ArrowLeft",
        run: FF => EF(FF, !jF(FF)),
        shift: FF => kc(FF, !jF(FF)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowLeft",
        run: FF => mF(FF, (cF => uc(FF, cF, !jF(FF)))),
        shift: FF => bc(FF, (cF => uc(FF, cF, !jF(FF)))),
        preventDefault: !0
      }, {
        key: "ArrowRight",
        run: wF,
        shift: Gc,
        preventDefault: !0
      }, {
        key: "Mod-ArrowRight",
        mac: "Alt-ArrowRight",
        run: FF => EF(FF, jF(FF)),
        shift: FF => kc(FF, jF(FF)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowRight",
        run: FF => mF(FF, (cF => uc(FF, cF, jF(FF)))),
        shift: FF => bc(FF, (cF => uc(FF, cF, jF(FF)))),
        preventDefault: !0
      }, {
        key: "ArrowUp",
        run: Fc,
        shift: Yc,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowUp",
        run: Vc,
        shift: Rc
      }, {
        mac: "Ctrl-ArrowUp",
        run: sc,
        shift: Jc
      }, {
        key: "ArrowDown",
        run: cc,
        shift: zc,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowDown",
        run: tc,
        shift: pc
      }, {
        mac: "Ctrl-ArrowDown",
        run: Ac,
        shift: Sc
      }, {
        key: "PageUp",
        run: sc,
        shift: Jc
      }, {
        key: "PageDown",
        run: Ac,
        shift: Sc
      }, {
        key: "Home",
        run: FF => mF(FF, (cF => uc(FF, cF, !1))),
        shift: FF => bc(FF, (cF => uc(FF, cF, !1))),
        preventDefault: !0
      }, {
        key: "Mod-Home",
        run: Vc,
        shift: Rc
      }, {
        key: "End",
        run: FF => mF(FF, (cF => uc(FF, cF, !0))),
        shift: FF => bc(FF, (cF => uc(FF, cF, !0))),
        preventDefault: !0
      }, {
        key: "Mod-End",
        run: tc,
        shift: pc
      }, {
        key: "Enter",
        run: dc,
        shift: dc
      }, {
        key: "Mod-a",
        run: FF => {
          let {
            state: cF,
            dispatch: IF
          } = FF;
          return IF(cF.update({
            selection: {
              anchor: 0,
              head: cF.doc.length
            },
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Backspace",
        run: Lc,
        shift: Lc,
        preventDefault: !0
      }, {
        key: "Delete",
        run: Cc,
        preventDefault: !0
      }, {
        key: "Mod-Backspace",
        mac: "Alt-Backspace",
        run: ac,
        preventDefault: !0
      }, {
        key: "Mod-Delete",
        mac: "Alt-Delete",
        run: FF => xc(FF, !0),
        preventDefault: !0
      }, {
        mac: "Mod-Backspace",
        run: FF => Mc(FF, (cF => {
          let IF = FF.moveToLineBoundary(cF, !1).head;
          return cF.head > IF ? IF : Math.max(0, cF.head - 1)
        })),
        preventDefault: !0
      }, {
        mac: "Mod-Delete",
        run: FF => Mc(FF, (cF => {
          let IF = FF.moveToLineBoundary(cF, !0).head;
          return cF.head < IF ? IF : Math.min(FF.state.doc.length, cF.head + 1)
        })),
        preventDefault: !0
      }].concat([{
        key: "Ctrl-b",
        run: NF,
        shift: rc,
        preventDefault: !0
      }, {
        key: "Ctrl-f",
        run: wF,
        shift: Gc
      }, {
        key: "Ctrl-p",
        run: Fc,
        shift: Yc
      }, {
        key: "Ctrl-n",
        run: cc,
        shift: zc
      }, {
        key: "Ctrl-a",
        run: FF => mF(FF, (cF => uF.j.cursor(FF.lineBlockAt(cF.head).from, 1))),
        shift: FF => bc(FF, (cF => uF.j.cursor(FF.lineBlockAt(cF.head).from)))
      }, {
        key: "Ctrl-e",
        run: FF => mF(FF, (cF => uF.j.cursor(FF.lineBlockAt(cF.head).to, -1))),
        shift: FF => bc(FF, (cF => uF.j.cursor(FF.lineBlockAt(cF.head).to)))
      }, {
        key: "Ctrl-d",
        run: Cc
      }, {
        key: "Ctrl-h",
        run: Lc
      }, {
        key: "Ctrl-k",
        run: FF => Mc(FF, (cF => {
          let IF = FF.lineBlockAt(cF.head).to;
          return cF.head < IF ? IF : Math.min(FF.state.doc.length, cF.head + 1)
        }))
      }, {
        key: "Ctrl-Alt-h",
        run: ac
      }, {
        key: "Ctrl-o",
        run: FF => {
          let {
            state: cF,
            dispatch: IF
          } = FF;
          if (cF.readOnly) return !1;
          let KF = cF.changeByRange((FF => ({
            changes: {
              from: FF.from,
              to: FF.to,
              insert: uF.H.of(["", ""])
            },
            range: uF.j.cursor(FF.from)
          })));
          return IF(cF.update(KF, {
            scrollIntoView: !0,
            userEvent: "input"
          })), !0
        }
      }, {
        key: "Ctrl-t",
        run: FF => {
          let {
            state: cF,
            dispatch: IF
          } = FF;
          if (cF.readOnly) return !1;
          let KF = cF.changeByRange((FF => {
            if (!FF.empty || 0 == FF.from || FF.from == cF.doc.length) return {
              range: FF
            };
            let IF = FF.from,
              KF = cF.doc.lineAt(IF),
              sF = IF == KF.from ? IF - 1 : (0, uF.Y)(KF.text, IF - KF.from, !1) + KF.from,
              AF = IF == KF.to ? IF + 1 : (0, uF.Y)(KF.text, IF - KF.from, !0) + KF.from;
            return {
              changes: {
                from: sF,
                to: AF,
                insert: cF.doc.slice(IF, AF).append(cF.doc.slice(sF, IF))
              },
              range: uF.j.cursor(AF)
            }
          }));
          return !KF.changes.empty && (IF(cF.update(KF, {
            scrollIntoView: !0,
            userEvent: "move.character"
          })), !0)
        }
      }, {
        key: "Ctrl-v",
        run: Ac
      }].map((FF => ({
        mac: FF.key,
        run: FF.run,
        shift: FF.shift
      }))))),
      Uc = {
        key: "Tab",
        run: lc,
        shift: Hc
      };
    var hc = IF(55997),
      mc = IF(55938),
      nc = IF(56004),
      Zc = function(FF) {
        void 0 === FF && (FF = {});
        var {
          crosshairCursor: cF = !1
        } = FF, IF = [];
        !1 !== FF.closeBracketsKeymap && (IF = IF.concat(mc.i)), !1 !== FF.defaultKeymap && (IF = IF.concat(Oc)), !1 !== FF.searchKeymap && (IF = IF.concat(hc.g)), !1 !== FF.historyKeymap && (IF = IF.concat(OF)), !1 !== FF.foldKeymap && (IF = IF.concat(bF.N)), !1 !== FF.completionKeymap && (IF = IF.concat(mc.r)), !1 !== FF.lintKeymap && (IF = IF.concat(nc.d));
        var KF = [];
        return !1 !== FF.lineNumbers && KF.push((0, iF.Q)()), !1 !== FF.highlightActiveLineGutter && KF.push((0, iF.G)()), !1 !== FF.highlightSpecialChars && KF.push((0, iF.J)()), !1 !== FF.history && KF.push(function() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return [pF, RF.of(FF), iF.j.domEventHandlers({
            beforeinput(FF, cF) {
              let IF = "historyUndo" == FF.inputType ? MF : "historyRedo" == FF.inputType ? eF : null;
              return !!IF && (FF.preventDefault(), IF(cF))
            }
          })]
        }()), !1 !== FF.foldGutter && KF.push((0, bF.I)()), !1 !== FF.drawSelection && KF.push((0, iF.x)()), !1 !== FF.dropCursor && KF.push((0, iF.y)()), !1 !== FF.allowMultipleSelections && KF.push(uF.m.allowMultipleSelections.of(!0)), !1 !== FF.indentOnInput && KF.push((0, bF.db)()), !1 !== FF.syntaxHighlighting && KF.push((0, bF.ob)(bF.v, {
          fallback: !0
        })), !1 !== FF.bracketMatching && KF.push((0, bF.n)()), !1 !== FF.closeBrackets && KF.push((0, mc.m)()), !1 !== FF.autocompletion && KF.push((0, mc.e)()), !1 !== FF.rectangularSelection && KF.push((0, iF.V)()), !1 !== cF && KF.push((0, iF.w)()), !1 !== FF.highlightActiveLine && KF.push((0, iF.I)()), !1 !== FF.highlightSelectionMatches && KF.push((0, hc.f)()), FF.tabSize && "number" === typeof FF.tabSize && KF.push(bF.ib.of(" ".repeat(FF.tabSize))), KF.concat([iF.P.of(IF.flat())]).filter(Boolean)
      },
      jc = IF(55974);
    const Nc = "#e5c07b",
      wc = "#e06c75",
      Ec = "#56b6c2",
      gc = "#ffffff",
      Wc = "#abb2bf",
      vc = "#7d8799",
      FI = "#61afef",
      cI = "#98c379",
      II = "#d19a66",
      KI = "#c678dd",
      sI = "#21252b",
      AI = "#2c313a",
      uI = "#282c34",
      iI = "#353a42",
      bI = "#3E4451",
      oI = "#528bff",
      rI = iF.j.theme({
        "&": {
          color: Wc,
          backgroundColor: uI
        },
        ".cm-content": {
          caretColor: oI
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: oI
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: bI
        },
        ".cm-panels": {
          backgroundColor: sI,
          color: Wc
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
          backgroundColor: uI,
          color: vc,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: AI
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#ddd"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: iI
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: iI,
          borderBottomColor: iI
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: AI,
            color: Wc
          }
        }
      }, {
        dark: !0
      }),
      GI = bF.b.define([{
        tag: jc.h.keyword,
        color: KI
      }, {
        tag: [jc.h.name, jc.h.deleted, jc.h.character, jc.h.propertyName, jc.h.macroName],
        color: wc
      }, {
        tag: [jc.h.function(jc.h.variableName), jc.h.labelName],
        color: FI
      }, {
        tag: [jc.h.color, jc.h.constant(jc.h.name), jc.h.standard(jc.h.name)],
        color: II
      }, {
        tag: [jc.h.definition(jc.h.name), jc.h.separator],
        color: Wc
      }, {
        tag: [jc.h.typeName, jc.h.className, jc.h.number, jc.h.changed, jc.h.annotation, jc.h.modifier, jc.h.self, jc.h.namespace],
        color: Nc
      }, {
        tag: [jc.h.operator, jc.h.operatorKeyword, jc.h.url, jc.h.escape, jc.h.regexp, jc.h.link, jc.h.special(jc.h.string)],
        color: Ec
      }, {
        tag: [jc.h.meta, jc.h.comment],
        color: vc
      }, {
        tag: jc.h.strong,
        fontWeight: "bold"
      }, {
        tag: jc.h.emphasis,
        fontStyle: "italic"
      }, {
        tag: jc.h.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: jc.h.link,
        color: vc,
        textDecoration: "underline"
      }, {
        tag: jc.h.heading,
        fontWeight: "bold",
        color: wc
      }, {
        tag: [jc.h.atom, jc.h.bool, jc.h.special(jc.h.variableName)],
        color: II
      }, {
        tag: [jc.h.processingInstruction, jc.h.string, jc.h.inserted],
        color: cI
      }, {
        tag: jc.h.invalid,
        color: gc
      }]),
      kI = [rI, (0, bF.ob)(GI)];
    var QI = iF.j.theme({
      "&": {
        backgroundColor: "#fff"
      }
    }, {
      dark: !1
    });
    class YI {
      constructor(FF, cF) {
        this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = cF, this.timeoutMS = cF, this.callbacks.push(FF)
      }
      mG() {
        if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
          this.isTimeExhausted = !0;
          var FF = this.callbacks.slice();
          this.callbacks.length = 0, FF.forEach((FF => {
            try {
              FF()
            } catch (cF) {
              console.error("TimeoutLatch callback error:", cF)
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
    class zI {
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
            FF.mG(), FF.isDone && this.remove(FF)
          }))
        }), 1))
      }
      stop() {
        null !== this.interval && (clearInterval(this.interval), this.interval = null)
      }
    }
    var BI = null,
      JI = uF.c.define(),
      SI = [];

    function VI(FF) {
      var {
        value: cF,
        selection: IF,
        onChange: KF,
        onStatistics: sF,
        onCreateEditor: bF,
        onUpdate: oF,
        extensions: rF = SI,
        autoFocus: GF,
        theme: kF = "light",
        height: QF = null,
        minHeight: YF = null,
        maxHeight: zF = null,
        width: BF = null,
        minWidth: JF = null,
        maxWidth: SF = null,
        placeholder: VF = "",
        editable: tF = !0,
        readOnly: RF = !1,
        indentWithTab: pF = !0,
        basicSetup: fF = !0,
        root: MF,
        initialState: eF
      } = FF, [DF, LF] = (0, AF.useState)(), [CF, xF] = (0, AF.useState)(), [aF, qF] = (0, AF.useState)(), PF = (0, AF.useState)((() => ({
        current: null
      })))[0], TF = (0, AF.useState)((() => ({
        current: null
      })))[0], dF = iF.j.theme({
        "&": {
          height: QF,
          minHeight: YF,
          maxHeight: zF,
          width: BF,
          minWidth: JF,
          maxWidth: SF
        },
        "& .cm-scroller": {
          height: "100% !important"
        }
      }), XF = iF.j.updateListener.of((FF => {
        if (FF.docChanged && "function" === typeof KF && !FF.transactions.some((FF => FF.annotation(JI)))) {
          PF.current ? PF.current.reset() : (PF.current = new YI((() => {
            if (TF.current) {
              var FF = TF.current;
              TF.current = null, FF()
            }
            PF.current = null
          }), 200), ("undefined" === typeof window ? new zI : (BI || (BI = new zI), BI)).add(PF.current));
          var cF = FF.state.doc.toString();
          KF(cF, FF)
        }
        sF && sF((FF => ({
          line: FF.state.doc.lineAt(FF.state.selection.main.from),
          lineCount: FF.state.doc.lines,
          lineBreak: FF.state.lineBreak,
          length: FF.state.doc.length,
          readOnly: FF.state.readOnly,
          tabSize: FF.state.tabSize,
          selection: FF.state.selection,
          selectionAsSingle: FF.state.selection.asSingle().main,
          xB: FF.state.selection.xB,
          selectionCode: FF.state.sliceDoc(FF.state.selection.main.from, FF.state.selection.main.to),
          selections: FF.state.selection.xB.map((cF => FF.state.sliceDoc(cF.from, cF.to))),
          selectedText: FF.state.selection.xB.some((FF => !FF.empty))
        }))(FF))
      })), yF = function(FF) {
        void 0 === FF && (FF = {});
        var {
          indentWithTab: cF = !0,
          editable: IF = !0,
          readOnly: KF = !1,
          theme: sF = "light",
          placeholder: AF = "",
          basicSetup: bF = !0
        } = FF, oF = [];
        switch (cF && oF.unshift(iF.P.of([Uc])), bF && ("boolean" === typeof bF ? oF.unshift(Zc()) : oF.unshift(Zc(bF))), AF && oF.unshift((0, iF.T)(AF)), sF) {
          case "light":
            oF.push(QI);
            break;
          case "dark":
            oF.push(kI);
            break;
          case "none":
            break;
          default:
            oF.push(sF)
        }
        return !1 === IF && oF.push(iF.j.editable.of(!1)), KF && oF.push(uF.m.readOnly.of(!0)), [...oF]
      }({
        theme: kF,
        editable: tF,
        readOnly: RF,
        placeholder: VF,
        indentWithTab: pF,
        basicSetup: fF
      }), lF = [XF, dF, ...yF];
      return oF && "function" === typeof oF && lF.push(iF.j.updateListener.of(oF)), lF = lF.concat(rF), (0, AF.useLayoutEffect)((() => {
        if (DF && !aF) {
          var FF = {
              doc: cF,
              selection: IF,
              extensions: lF
            },
            KF = eF ? uF.m.fromJSON(eF.json, FF, eF.fields) : uF.m.create(FF);
          if (qF(KF), !CF) {
            var sF = new iF.j({
              state: KF,
              parent: DF,
              root: MF
            });
            xF(sF), bF && bF(sF, KF)
          }
        }
        return () => {
          CF && (qF(void 0), xF(void 0))
        }
      }), [DF, aF]), (0, AF.useEffect)((() => {
        FF.container && LF(FF.container)
      }), [FF.container]), (0, AF.useEffect)((() => () => {
        CF && (CF.destroy(), xF(void 0)), PF.current && (PF.current.cancel(), PF.current = null)
      }), [CF]), (0, AF.useEffect)((() => {
        GF && CF && CF.focus()
      }), [GF, CF]), (0, AF.useEffect)((() => {
        CF && CF.dispatch({
          effects: uF.C.reconfigure.of(lF)
        })
      }), [kF, rF, QF, YF, zF, BF, JF, SF, VF, tF, RF, pF, fF, KF, oF]), (0, AF.useEffect)((() => {
        if (void 0 !== cF) {
          var FF = CF ? CF.state.doc.toString() : "";
          if (CF && cF !== FF) {
            var IF = () => {
              CF && cF !== CF.state.doc.toString() && CF.dispatch({
                changes: {
                  from: 0,
                  to: CF.state.doc.toString().length,
                  insert: cF || ""
                },
                annotations: [JI.of(!0)]
              })
            };
            PF.current && !PF.current.isDone ? TF.current = IF : IF()
          }
        }
      }), [cF, CF]), {
        state: aF,
        setState: qF,
        view: CF,
        setView: xF,
        container: DF,
        setContainer: LF
      }
    }
    var tI = IF(1490),
      RI = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly", "root", "initialState"],
      pI = (0, AF.forwardRef)(((FF, cF) => {
        var {
          className: IF,
          value: uF = "",
          selection: iF,
          extensions: bF = [],
          onChange: oF,
          onStatistics: rF,
          onCreateEditor: GF,
          onUpdate: kF,
          autoFocus: QF,
          theme: YF = "light",
          height: zF,
          minHeight: BF,
          maxHeight: JF,
          width: SF,
          minWidth: VF,
          maxWidth: tF,
          basicSetup: RF,
          placeholder: pF,
          indentWithTab: fF,
          editable: MF,
          readOnly: eF,
          root: DF,
          initialState: LF
        } = FF, CF = (0, sF.d)(FF, RI), xF = (0, AF.useRef)(null), {
          state: aF,
          view: qF,
          container: PF,
          setContainer: TF
        } = VI({
          root: DF,
          value: uF,
          autoFocus: QF,
          theme: YF,
          height: zF,
          minHeight: BF,
          maxHeight: JF,
          width: SF,
          minWidth: VF,
          maxWidth: tF,
          basicSetup: RF,
          placeholder: pF,
          indentWithTab: fF,
          editable: MF,
          readOnly: eF,
          selection: iF,
          onChange: oF,
          onStatistics: rF,
          onCreateEditor: GF,
          onUpdate: kF,
          extensions: bF,
          initialState: LF
        });
        (0, AF.useImperativeHandle)(cF, (() => ({
          editor: xF.current,
          state: aF,
          view: qF
        })), [xF, PF, aF, qF]);
        var dF = (0, AF.useCallback)((FF => {
          xF.current = FF, TF(FF)
        }), [TF]);
        if ("string" !== typeof uF) throw new Error("value must be typeof string but got " + typeof uF);
        var XF = "string" === typeof YF ? "cm-theme-" + YF : "cm-theme";
        return (0, tI.jsx)("div", (0, KF.c)({
          ref: dF,
          className: XF + (IF ? " " + IF : "")
        }, CF))
      }));
    pI.displayName = "CodeMirror";
    const fI = pI
  },
  55963: (FF, cF, IF) => {
    function KF() {
      var FF = arguments[0];
      "string" == typeof FF && (FF = document.createElement(FF));
      var cF = 1,
        IF = arguments[1];
      if (IF && "object" == typeof IF && null == IF.nodeType && !Array.isArray(IF)) {
        for (var KF in IF)
          if (Object.prototype.hasOwnProperty.call(IF, KF)) {
            var AF = IF[KF];
            "string" == typeof AF ? FF.setAttribute(KF, AF) : null != AF && (FF[KF] = AF)
          } cF++
      }
      for (; cF < arguments.length; cF++) sF(FF, arguments[cF]);
      return FF
    }

    function sF(FF, cF) {
      if ("string" == typeof cF) FF.appendChild(document.createTextNode(cF));
      else if (null == cF);
      else if (null != cF.nodeType) FF.appendChild(cF);
      else {
        if (!Array.isArray(cF)) throw new RangeError("Unsupported child node: " + cF);
        for (var IF = 0; IF < cF.length; IF++) sF(FF, cF[IF])
      }
    }
    IF.d(cF, {
      d: () => KF
    })
  },
  55958: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => uF
    });
    const KF = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
      sF = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
      AF = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
    class uF {
      constructor(FF, cF) {
        this.rules = [];
        let {
          finish: IF
        } = cF || {};

        function KF(FF) {
          return /^@/.test(FF) ? [FF] : FF.split(/,\s*/)
        }

        function sF(FF, cF, AF, uF) {
          let iF = [],
            bF = /^@(\w+)\b/.exec(FF[0]),
            oF = bF && "keyframes" == bF[1];
          if (bF && null == cF) return AF.push(FF[0] + ";");
          for (let IF in cF) {
            let uF = cF[IF];
            if (/&/.test(IF)) sF(IF.split(/,\s*/).map((cF => FF.map((FF => cF.replace(/&/, FF))))).reduce(((FF, cF) => FF.concat(cF))), uF, AF);
            else if (uF && "object" == typeof uF) {
              if (!bF) throw new RangeError("The value of a property (" + IF + ") should be a primitive value.");
              sF(KF(IF), uF, iF, oF)
            } else null != uF && iF.push(IF.replace(/_.*/, "").replace(/[A-Z]/g, (FF => "-" + FF.toLowerCase())) + ": " + uF + ";")
          }(iF.length || oF) && AF.push((!IF || bF || uF ? FF : FF.map(IF)).join(", ") + " {" + iF.join(" ") + "}")
        }
        for (let AF in FF) sF(KF(AF), FF[AF], this.rules)
      }
      getRules() {
        return this.rules.join("\n")
      }
      static newName() {
        let FF = AF[KF] || 1;
        return AF[KF] = FF + 1, "\u037c" + FF.toString(36)
      }
      static mount(FF, cF, IF) {
        let KF = FF[sF],
          AF = IF && IF.nonce;
        KF ? AF && KF.setNonce(AF) : KF = new bF(FF, AF), KF.mount(Array.isArray(cF) ? cF : [cF], FF)
      }
    }
    let iF = new Map;
    class bF {
      constructor(FF, cF) {
        let IF = FF.ownerDocument || FF,
          KF = IF.defaultView;
        if (!FF.head && FF.adoptedStyleSheets && KF.CSSStyleSheet) {
          let cF = iF.get(IF);
          if (cF) return FF[sF] = cF;
          this.sheet = new KF.CSSStyleSheet, iF.set(IF, this)
        } else this.styleTag = IF.createElement("style"), cF && this.styleTag.setAttribute("nonce", cF);
        this.modules = [], FF[sF] = this
      }
      mount(FF, cF) {
        let IF = this.sheet,
          KF = 0,
          sF = 0;
        for (let AF = 0; AF < FF.length; AF++) {
          let cF = FF[AF],
            uF = this.modules.indexOf(cF);
          if (uF < sF && uF > -1 && (this.modules.splice(uF, 1), sF--, uF = -1), -1 == uF) {
            if (this.modules.splice(sF++, 0, cF), IF)
              for (let FF = 0; FF < cF.rules.length; FF++) IF.insertRule(cF.rules[FF], KF++)
          } else {
            for (; sF < uF;) KF += this.modules[sF++].rules.length;
            KF += cF.rules.length, sF++
          }
        }
        if (IF) cF.adoptedStyleSheets.indexOf(this.sheet) < 0 && (cF.adoptedStyleSheets = [this.sheet, ...cF.adoptedStyleSheets]);
        else {
          let FF = "";
          for (let cF = 0; cF < this.modules.length; cF++) FF += this.modules[cF].getRules() + "\n";
          this.styleTag.textContent = FF;
          let IF = cF.head || cF;
          this.styleTag.parentNode != IF && IF.insertBefore(this.styleTag, IF.firstChild)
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