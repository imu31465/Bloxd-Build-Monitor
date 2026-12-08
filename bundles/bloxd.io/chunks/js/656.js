export const id = 656;
export const ids = [656];
export const modules = {
  57224: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => XJ,
      g: () => hJ,
      h: () => LJ,
      l: () => lP,
      n: () => oJ,
      r: () => wP,
      s: () => jJ
    });
    var AP = RP(57227),
      fP = RP(57233),
      sP = RP(57245);
    class SP {
      constructor(PP, JP, RP, AP) {
        this.state = PP, this.pos = JP, this.explicit = RP, this.view = AP, this.abortListeners = [], this.abortOnDocChange = !1
      }
      tokenBefore(PP) {
        let JP = (0, sP.pb)(this.state).resolveInner(this.pos, -1);
        for (; JP && PP.indexOf(JP.name) < 0;) JP = JP.parent;
        return JP ? {
          from: JP.from,
          to: this.pos,
          text: this.state.sliceDoc(JP.from, this.pos),
          type: JP.type
        } : null
      }
      matchBefore(PP) {
        let JP = this.state.doc.lineAt(this.pos),
          RP = Math.max(JP.from, this.pos - 250),
          AP = JP.text.slice(RP - JP.from, this.pos - JP.from),
          fP = AP.search(jP(PP, !1));
        return fP < 0 ? null : {
          from: RP + fP,
          to: this.pos,
          text: AP.slice(fP)
        }
      }
      get aborted() {
        return null == this.abortListeners
      }
      addEventListener(PP, JP, RP) {
        "abort" == PP && this.abortListeners && (this.abortListeners.push(JP), RP && RP.onDocChange && (this.abortOnDocChange = !0))
      }
    }

    function GP(PP) {
      let JP = Object.keys(PP).join(""),
        RP = /\w/.test(JP);
      return RP && (JP = JP.replace(/\w/g, "")), `[${RP?"\\w":""}${JP.replace(/[^\w\s]/g,"\\$&")}]`
    }

    function lP(PP) {
      let JP = PP.map((PP => "string" == typeof PP ? {
          label: PP
        } : PP)),
        [RP, AP] = JP.every((PP => /^\w+$/.test(PP.label))) ? [/\w*$/, /\w+$/] : function(PP) {
          let JP = Object.create(null),
            RP = Object.create(null);
          for (let {
              label: fP
            }
            of PP) {
            JP[fP[0]] = !0;
            for (let PP = 1; PP < fP.length; PP++) RP[fP[PP]] = !0
          }
          let AP = GP(JP) + GP(RP) + "*$";
          return [new RegExp("^" + AP), new RegExp(AP)]
        }(JP);
      return PP => {
        let fP = PP.matchBefore(AP);
        return fP || PP.explicit ? {
          from: fP ? fP.from : PP.pos,
          options: JP,
          validFor: RP
        } : null
      }
    }

    function wP(PP, JP) {
      return RP => {
        for (let JP = (0, sP.pb)(RP.state).resolveInner(RP.pos, -1); JP; JP = JP.parent) {
          if (PP.indexOf(JP.name) > -1) return null;
          if (JP.type.isTop) break
        }
        return JP(RP)
      }
    }
    class IP {
      constructor(PP, JP, RP, AP) {
        this.completion = PP, this.source = JP, this.match = RP, this.score = AP
      }
    }

    function gP(PP) {
      return PP.selection.main.from
    }

    function jP(PP, JP) {
      var RP;
      let {
        source: AP
      } = PP, fP = JP && "^" != AP[0], sP = "$" != AP[AP.length - 1];
      return fP || sP ? new RegExp(`${fP?"^":""}(?:${AP})${sP?"$":""}`, null !== (RP = PP.flags) && void 0 !== RP ? RP : PP.ignoreCase ? "i" : "") : PP
    }
    const vP = AP.b.define();

    function yP(PP, JP, RP, fP) {
      let {
        main: sP
      } = PP.selection, SP = RP - sP.from, GP = fP - sP.from;
      return {
        ...PP.changeByRange((lP => {
          if (lP != sP && RP != fP && PP.sliceDoc(lP.from + SP, lP.from + GP) != PP.sliceDoc(RP, fP)) return {
            range: lP
          };
          let wP = PP.toText(JP);
          return {
            changes: {
              from: lP.from + SP,
              to: fP == sP.from ? lP.to : lP.from + GP,
              insert: wP
            },
            range: AP.g.cursor(lP.from + SP + wP.length)
          }
        })),
        scrollIntoView: !0,
        userEvent: "input.complete"
      }
    }
    const zP = new WeakMap;

    function pP(PP) {
      if (!Array.isArray(PP)) return PP;
      let JP = zP.get(PP);
      return JP || zP.set(PP, JP = lP(PP)), JP
    }
    const xP = AP.D.define(),
      LP = AP.D.define();
    class HP {
      constructor(PP) {
        this.pattern = PP, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
        for (let JP = 0; JP < PP.length;) {
          let RP = (0, AP.P)(PP, JP),
            fP = (0, AP.R)(RP);
          this.chars.push(RP);
          let sP = PP.slice(JP, JP + fP),
            SP = sP.toUpperCase();
          this.folded.push((0, AP.P)(SP == sP ? sP.toLowerCase() : SP, 0)), JP += fP
        }
        this.astral = PP.length != this.chars.length
      }
      ret(PP, JP) {
        return this.score = PP, this.matched = JP, this
      }
      match(PP) {
        if (0 == this.pattern.length) return this.ret(-100, []);
        if (PP.length < this.pattern.length) return null;
        let {
          chars: JP,
          folded: RP,
          any: fP,
          precise: sP,
          byWord: SP
        } = this;
        if (1 == JP.length) {
          let fP = (0, AP.P)(PP, 0),
            sP = (0, AP.R)(fP),
            SP = sP == PP.length ? 0 : -100;
          if (fP == JP[0]);
          else {
            if (fP != RP[0]) return null;
            SP += -200
          }
          return this.ret(SP, [0, sP])
        }
        let GP = PP.indexOf(this.pattern);
        if (0 == GP) return this.ret(PP.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
        let lP = JP.length,
          wP = 0;
        if (GP < 0) {
          for (let sP = 0, SP = Math.min(PP.length, 200); sP < SP && wP < lP;) {
            let SP = (0, AP.P)(PP, sP);
            SP != JP[wP] && SP != RP[wP] || (fP[wP++] = sP), sP += (0, AP.R)(SP)
          }
          if (wP < lP) return null
        }
        let IP = 0,
          gP = 0,
          jP = !1,
          vP = 0,
          yP = -1,
          zP = -1,
          pP = /[a-z]/.test(PP),
          xP = !0;
        for (let LP = 0, HP = Math.min(PP.length, 200), ZP = 0; LP < HP && gP < lP;) {
          let fP = (0, AP.P)(PP, LP);
          GP < 0 && (IP < lP && fP == JP[IP] && (sP[IP++] = LP), vP < lP && (fP == JP[vP] || fP == RP[vP] ? (0 == vP && (yP = LP), zP = LP + 1, vP++) : vP = 0));
          let wP, HP = fP < 255 ? fP >= 48 && fP <= 57 || fP >= 97 && fP <= 122 ? 2 : fP >= 65 && fP <= 90 ? 1 : 0 : (wP = (0, AP.cb)(fP)) != wP.toLowerCase() ? 1 : wP != wP.toUpperCase() ? 2 : 0;
          (!LP || 1 == HP && pP || 0 == ZP && 0 != HP) && (JP[gP] == fP || RP[gP] == fP && (jP = !0) ? SP[gP++] = LP : SP.length && (xP = !1)), ZP = HP, LP += (0, AP.R)(fP)
        }
        return gP == lP && 0 == SP[0] && xP ? this.result((jP ? -200 : 0) - 100, SP, PP) : vP == lP && 0 == yP ? this.ret(-200 - PP.length + (zP == PP.length ? 0 : -100), [0, zP]) : GP > -1 ? this.ret(-700 - PP.length, [GP, GP + this.pattern.length]) : vP == lP ? this.ret(-900 - PP.length, [yP, zP]) : gP == lP ? this.result((jP ? -200 : 0) - 100 - 700 + (xP ? 0 : -1100), SP, PP) : 2 == JP.length ? null : this.result((fP[0] ? -700 : 0) - 200 - 1100, fP, PP)
      }
      result(PP, JP, RP) {
        let fP = [],
          sP = 0;
        for (let SP of JP) {
          let PP = SP + (this.astral ? (0, AP.R)((0, AP.P)(RP, SP)) : 1);
          sP && fP[sP - 1] == SP ? fP[sP - 1] = PP : (fP[sP++] = SP, fP[sP++] = PP)
        }
        return this.ret(PP - RP.length, fP)
      }
    }
    class ZP {
      constructor(PP) {
        this.pattern = PP, this.matched = [], this.score = 0, this.folded = PP.toLowerCase()
      }
      match(PP) {
        if (PP.length < this.pattern.length) return null;
        let JP = PP.slice(0, this.pattern.length),
          RP = JP == this.pattern ? 0 : JP.toLowerCase() == this.folded ? -200 : null;
        return null == RP ? null : (this.matched = [0, JP.length], this.score = RP + (PP.length == this.pattern.length ? 0 : -100), this)
      }
    }
    const nP = AP.n.define({
      combine: PP => (0, AP.U)(PP, {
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
        positionInfo: TP,
        filterStrict: !1,
        compareCompletions: (PP, JP) => (PP.sortText || PP.label).localeCompare(JP.sortText || JP.label),
        interactionDelay: 75,
        updateSyncTime: 100
      }, {
        defaultKeymap: (PP, JP) => PP && JP,
        closeOnBlur: (PP, JP) => PP && JP,
        icons: (PP, JP) => PP && JP,
        tooltipClass: (PP, JP) => RP => DP(PP(RP), JP(RP)),
        optionClass: (PP, JP) => RP => DP(PP(RP), JP(RP)),
        addToOptions: (PP, JP) => PP.concat(JP),
        filterStrict: (PP, JP) => PP || JP
      })
    });

    function DP(PP, JP) {
      return PP ? JP ? PP + " " + JP : PP : JP
    }

    function TP(PP, JP, RP, AP, sP, SP) {
      let GP, lP, wP = PP.textDirection == fP.d.RTL,
        IP = wP,
        gP = !1,
        jP = "top",
        vP = JP.left - sP.left,
        yP = sP.right - JP.right,
        zP = AP.right - AP.left,
        pP = AP.bottom - AP.top;
      if (IP && vP < Math.min(zP, yP) ? IP = !1 : !IP && yP < Math.min(zP, vP) && (IP = !0), zP <= (IP ? vP : yP)) GP = Math.max(sP.top, Math.min(RP.top, sP.bottom - pP)) - JP.top, lP = Math.min(400, IP ? vP : yP);
      else {
        gP = !0, lP = Math.min(400, (wP ? JP.right : sP.right - JP.left) - 30);
        let PP = sP.bottom - JP.bottom;
        PP >= pP || PP > JP.top ? GP = RP.bottom - JP.top : (jP = "bottom", GP = JP.bottom - RP.top)
      }
      return {
        style: `${jP}: ${GP/((JP.bottom-JP.top)/SP.offsetHeight)}px; max-width: ${lP/((JP.right-JP.left)/SP.offsetWidth)}px`,
        class: "cm-completionInfo-" + (gP ? wP ? "left-narrow" : "right-narrow" : IP ? "left" : "right")
      }
    }
    const hP = AP.D.define();

    function aP(PP, JP, RP) {
      if (PP <= RP) return {
        from: 0,
        to: PP
      };
      if (JP < 0 && (JP = 0), JP <= PP >> 1) {
        let PP = Math.floor(JP / RP);
        return {
          from: PP * RP,
          to: (PP + 1) * RP
        }
      }
      let AP = Math.floor((PP - JP) / RP);
      return {
        from: PP - (AP + 1) * RP,
        to: PP - AP * RP
      }
    }
    class YP {
      constructor(PP, JP, RP) {
        this.view = PP, this.stateField = JP, this.applyCompletion = RP, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
          read: () => this.measureInfo(),
          write: PP => this.placeInfo(PP),
          key: this
        }, this.space = null, this.currentClass = "";
        let AP = PP.state.field(JP),
          {
            options: fP,
            selected: sP
          } = AP.open,
          SP = PP.state.facet(nP);
        this.optionContent = function(PP) {
          let JP = PP.addToOptions.slice();
          return PP.icons && JP.push({
            render(PP) {
              let JP = document.createElement("div");
              return JP.classList.add("cm-completionIcon"), PP.type && JP.classList.add(...PP.type.split(/\s+/g).map((PP => "cm-completionIcon-" + PP))), JP.setAttribute("aria-hidden", "true"), JP
            },
            position: 20
          }), JP.push({
            render(PP, JP, RP, AP) {
              let fP = document.createElement("span");
              fP.className = "cm-completionLabel";
              let sP = PP.displayLabel || PP.label,
                SP = 0;
              for (let GP = 0; GP < AP.length;) {
                let PP = AP[GP++],
                  JP = AP[GP++];
                PP > SP && fP.appendChild(document.createTextNode(sP.slice(SP, PP)));
                let RP = fP.appendChild(document.createElement("span"));
                RP.appendChild(document.createTextNode(sP.slice(PP, JP))), RP.className = "cm-completionMatchedText", SP = JP
              }
              return SP < sP.length && fP.appendChild(document.createTextNode(sP.slice(SP))), fP
            },
            position: 50
          }, {
            render(PP) {
              if (!PP.detail) return null;
              let JP = document.createElement("span");
              return JP.className = "cm-completionDetail", JP.textContent = PP.detail, JP
            },
            position: 80
          }), JP.sort(((PP, JP) => PP.position - JP.position)).map((PP => PP.render))
        }(SP), this.optionClass = SP.optionClass, this.tooltipClass = SP.tooltipClass, this.range = aP(fP.length, sP, SP.maxRenderedOptions), this.dom = document.createElement("div"), this.dom.className = "cm-tooltip-autocomplete", this.updateTooltipClass(PP.state), this.dom.addEventListener("mousedown", (RP => {
          let {
            options: AP
          } = PP.state.field(JP).open;
          for (let JP, fP = RP.target; fP && fP != this.dom; fP = fP.parentNode)
            if ("LI" == fP.nodeName && (JP = /-(\d+)$/.exec(fP.id)) && +JP[1] < AP.length) return this.applyCompletion(PP, AP[+JP[1]]), void RP.preventDefault();
          if (RP.target == this.list) {
            let JP = this.list.classList.contains("cm-completionListIncompleteTop") && RP.clientY < this.list.firstChild.getBoundingClientRect().top ? this.range.from - 1 : this.list.classList.contains("cm-completionListIncompleteBottom") && RP.clientY > this.list.lastChild.getBoundingClientRect().bottom ? this.range.to : null;
            null != JP && (PP.dispatch({
              effects: hP.of(JP)
            }), RP.preventDefault())
          }
        })), this.dom.addEventListener("focusout", (JP => {
          let RP = PP.state.field(this.stateField, !1);
          RP && RP.tooltip && PP.state.facet(nP).closeOnBlur && JP.relatedTarget != PP.contentDOM && PP.dispatch({
            effects: LP.of(null)
          })
        })), this.showOptions(fP, AP.id)
      }
      mount() {
        this.updateSel()
      }
      showOptions(PP, JP) {
        this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(PP, JP, this.range)), this.list.addEventListener("scroll", (() => {
          this.info && this.view.requestMeasure(this.placeInfoReq)
        }))
      }
      update(PP) {
        var JP;
        let RP = PP.state.field(this.stateField),
          AP = PP.startState.field(this.stateField);
        if (this.updateTooltipClass(PP.state), RP != AP) {
          let {
            options: fP,
            selected: sP,
            disabled: SP
          } = RP.open;
          AP.open && AP.open.options == fP || (this.range = aP(fP.length, sP, PP.state.facet(nP).maxRenderedOptions), this.showOptions(fP, RP.id)), this.updateSel(), SP != (null === (JP = AP.open) || void 0 === JP ? void 0 : JP.disabled) && this.dom.classList.toggle("cm-tooltip-autocomplete-disabled", !!SP)
        }
      }
      updateTooltipClass(PP) {
        let JP = this.tooltipClass(PP);
        if (JP != this.currentClass) {
          for (let PP of this.currentClass.split(" ")) PP && this.dom.classList.remove(PP);
          for (let PP of JP.split(" ")) PP && this.dom.classList.add(PP);
          this.currentClass = JP
        }
      }
      positioned(PP) {
        this.space = PP, this.info && this.view.requestMeasure(this.placeInfoReq)
      }
      updateSel() {
        let PP = this.view.state.field(this.stateField),
          JP = PP.open;
        (JP.selected > -1 && JP.selected < this.range.from || JP.selected >= this.range.to) && (this.range = aP(JP.options.length, JP.selected, this.view.state.facet(nP).maxRenderedOptions), this.showOptions(JP.options, PP.id));
        let RP = this.updateSelectedOption(JP.selected);
        if (RP) {
          this.destroyInfo();
          let {
            completion: AP
          } = JP.options[JP.selected], {
            info: sP
          } = AP;
          if (!sP) return;
          let SP = "string" === typeof sP ? document.createTextNode(sP) : sP(AP);
          if (!SP) return;
          "then" in SP ? SP.then((JP => {
            JP && this.view.state.field(this.stateField, !1) == PP && this.addInfoPane(JP, AP)
          })).catch((PP => (0, fP.V)(this.view.state, PP, "completion info"))) : (this.addInfoPane(SP, AP), RP.setAttribute("aria-describedby", this.info.id))
        }
      }
      addInfoPane(PP, JP) {
        this.destroyInfo();
        let RP = this.info = document.createElement("div");
        if (RP.className = "cm-tooltip cm-completionInfo", RP.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != PP.nodeType) RP.appendChild(PP), this.infoDestroy = null;
        else {
          let {
            dom: JP,
            destroy: AP
          } = PP;
          RP.appendChild(JP), this.infoDestroy = AP || null
        }
        this.dom.appendChild(RP), this.view.requestMeasure(this.placeInfoReq)
      }
      updateSelectedOption(PP) {
        let JP = null;
        for (let RP = this.list.firstChild, AP = this.range.from; RP; RP = RP.nextSibling, AP++) "LI" == RP.nodeName && RP.id ? AP == PP ? RP.hasAttribute("aria-selected") || (RP.setAttribute("aria-selected", "true"), JP = RP) : RP.hasAttribute("aria-selected") && (RP.removeAttribute("aria-selected"), RP.removeAttribute("aria-describedby")) : AP--;
        return JP && function(PP, JP) {
          let RP = PP.getBoundingClientRect(),
            AP = JP.getBoundingClientRect(),
            fP = RP.height / PP.offsetHeight;
          AP.top < RP.top ? PP.scrollTop -= (RP.top - AP.top) / fP : AP.bottom > RP.bottom && (PP.scrollTop += (AP.bottom - RP.bottom) / fP)
        }(this.list, JP), JP
      }
      measureInfo() {
        let PP = this.dom.querySelector("[aria-selected]");
        if (!PP || !this.info) return null;
        let JP = this.dom.getBoundingClientRect(),
          RP = this.info.getBoundingClientRect(),
          AP = PP.getBoundingClientRect(),
          fP = this.space;
        if (!fP) {
          let PP = this.dom.ownerDocument.documentElement;
          fP = {
            left: 0,
            top: 0,
            right: PP.clientWidth,
            bottom: PP.clientHeight
          }
        }
        return AP.top > Math.min(fP.bottom, JP.bottom) - 10 || AP.bottom < Math.max(fP.top, JP.top) + 10 ? null : this.view.state.facet(nP).positionInfo(this.view, JP, AP, RP, fP, this.dom)
      }
      placeInfo(PP) {
        this.info && (PP ? (PP.style && (this.info.style.cssText = PP.style), this.info.className = "cm-tooltip cm-completionInfo " + (PP.class || "")) : this.info.style.cssText = "top: -1e6px")
      }
      createListBox(PP, JP, RP) {
        const AP = document.createElement("ul");
        AP.id = JP, AP.setAttribute("role", "listbox"), AP.setAttribute("aria-expanded", "true"), AP.setAttribute("aria-label", this.view.state.phrase("Completions")), AP.addEventListener("mousedown", (PP => {
          PP.target == AP && PP.preventDefault()
        }));
        let fP = null;
        for (let sP = RP.from; sP < RP.to; sP++) {
          let {
            completion: SP,
            match: GP
          } = PP[sP], {
            section: lP
          } = SP;
          if (lP) {
            let PP = "string" == typeof lP ? lP : lP.name;
            if (PP != fP && (sP > RP.from || 0 == RP.from))
              if (fP = PP, "string" != typeof lP && lP.header) AP.appendChild(lP.header(lP));
              else {
                AP.appendChild(document.createElement("completion-section")).textContent = PP
              }
          }
          const wP = AP.appendChild(document.createElement("li"));
          wP.id = JP + "-" + sP, wP.setAttribute("role", "option");
          let IP = this.optionClass(SP);
          IP && (wP.className = IP);
          for (let PP of this.optionContent) {
            let JP = PP(SP, this.view.state, this.view, GP);
            JP && wP.appendChild(JP)
          }
        }
        return RP.from && AP.classList.add("cm-completionListIncompleteTop"), RP.to < PP.length && AP.classList.add("cm-completionListIncompleteBottom"), AP
      }
      destroyInfo() {
        this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
      }
      destroy() {
        this.destroyInfo()
      }
    }

    function iP(PP, JP) {
      return RP => new YP(RP, PP, JP)
    }

    function WP(PP) {
      return 100 * (PP.boost || 0) + (PP.apply ? 10 : 0) + (PP.info ? 5 : 0) + (PP.type ? 1 : 0)
    }
    class mP {
      constructor(PP, JP, RP, AP, fP, sP) {
        this.options = PP, this.attrs = JP, this.tooltip = RP, this.timestamp = AP, this.selected = fP, this.disabled = sP
      }
      setSelected(PP, JP) {
        return PP == this.selected || PP >= this.options.length ? this : new mP(this.options, oP(JP, PP), this.tooltip, this.timestamp, PP, this.disabled)
      }
      static build(PP, JP, RP, AP, fP, sP) {
        if (AP && !sP && PP.some((PP => PP.isPending))) return AP.setDisabled();
        let SP = function(PP, JP) {
          let RP = [],
            AP = null,
            fP = null,
            sP = PP => {
              RP.push(PP);
              let {
                section: JP
              } = PP.completion;
              if (JP) {
                AP || (AP = []);
                let PP = "string" == typeof JP ? JP : JP.name;
                AP.some((JP => JP.name == PP)) || AP.push("string" == typeof JP ? {
                  name: PP
                } : JP)
              }
            },
            SP = JP.facet(nP);
          for (let gP of PP)
            if (gP.hasResult()) {
              let PP = gP.result.getMatch;
              if (!1 === gP.result.filter)
                for (let JP of gP.result.options) sP(new IP(JP, gP.source, PP ? PP(JP) : [], 1e9 - RP.length));
              else {
                let RP, AP = JP.sliceDoc(gP.from, gP.to),
                  GP = SP.filterStrict ? new ZP(AP) : new HP(AP);
                for (let JP of gP.result.options)
                  if (RP = GP.match(JP.label)) {
                    let AP = JP.displayLabel ? PP ? PP(JP, RP.matched) : [] : RP.matched,
                      SP = RP.score + (JP.boost || 0);
                    if (sP(new IP(JP, gP.source, AP, SP)), "object" == typeof JP.section && "dynamic" === JP.section.rank) {
                      let {
                        name: PP
                      } = JP.section;
                      fP || (fP = Object.create(null)), fP[PP] = Math.max(SP, fP[PP] || -1e9)
                    }
                  }
              }
            } if (AP) {
            let PP = Object.create(null),
              JP = 0,
              sP = (PP, JP) => ("dynamic" === PP.rank && "dynamic" === JP.rank ? fP[JP.name] - fP[PP.name] : 0) || ("number" == typeof PP.rank ? PP.rank : 1e9) - ("number" == typeof JP.rank ? JP.rank : 1e9) || (PP.name < JP.name ? -1 : 1);
            for (let RP of AP.sort(sP)) JP -= 1e5, PP[RP.name] = JP;
            for (let AP of RP) {
              let {
                section: JP
              } = AP.completion;
              JP && (AP.score += PP["string" == typeof JP ? JP : JP.name])
            }
          }
          let GP = [],
            lP = null,
            wP = SP.compareCompletions;
          for (let IP of RP.sort(((PP, JP) => JP.score - PP.score || wP(PP.completion, JP.completion)))) {
            let PP = IP.completion;
            !lP || lP.label != PP.label || lP.detail != PP.detail || null != lP.type && null != PP.type && lP.type != PP.type || lP.apply != PP.apply || lP.boost != PP.boost ? GP.push(IP) : WP(IP.completion) > WP(lP) && (GP[GP.length - 1] = IP), lP = IP.completion
          }
          return GP
        }(PP, JP);
        if (!SP.length) return AP && PP.some((PP => PP.isPending)) ? AP.setDisabled() : null;
        let GP = JP.facet(nP).selectOnOpen ? 0 : -1;
        if (AP && AP.selected != GP && -1 != AP.selected) {
          let PP = AP.options[AP.selected].completion;
          for (let JP = 0; JP < SP.length; JP++)
            if (SP[JP].completion == PP) {
              GP = JP;
              break
            }
        }
        return new mP(SP, oP(RP, GP), {
          pos: PP.reduce(((PP, JP) => JP.hasResult() ? Math.min(PP, JP.from) : PP), 1e8),
          create: KP,
          above: fP.aboveCursor
        }, AP ? AP.timestamp : Date.now(), GP, !1)
      }
      map(PP) {
        return new mP(this.options, this.attrs, {
          ...this.tooltip,
          pos: PP.mapPos(this.tooltip.pos)
        }, this.timestamp, this.selected, this.disabled)
      }
      setDisabled() {
        return new mP(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
      }
    }
    class OP {
      constructor(PP, JP, RP) {
        this.active = PP, this.id = JP, this.open = RP
      }
      static start() {
        return new OP(NP, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
      }
      update(PP) {
        let {
          state: JP
        } = PP, RP = JP.facet(nP), AP = (RP.override || JP.languageDataAt("autocomplete", gP(JP)).map(pP)).map((JP => (this.active.find((PP => PP.source == JP)) || new FP(JP, this.active.some((PP => 0 != PP.state)) ? 1 : 0)).update(PP, RP)));
        AP.length == this.active.length && AP.every(((PP, JP) => PP == this.active[JP])) && (AP = this.active);
        let fP = this.open,
          sP = PP.effects.some((PP => PP.is(qP)));
        fP && PP.docChanged && (fP = fP.map(PP.changes)), PP.selection || AP.some((JP => JP.hasResult() && PP.changes.touchesRange(JP.from, JP.to))) || ! function(PP, JP) {
          if (PP == JP) return !0;
          for (let RP = 0, AP = 0;;) {
            for (; RP < PP.length && !PP[RP].hasResult();) RP++;
            for (; AP < JP.length && !JP[AP].hasResult();) AP++;
            let fP = RP == PP.length,
              sP = AP == JP.length;
            if (fP || sP) return fP == sP;
            if (PP[RP++].result != JP[AP++].result) return !1
          }
        }(AP, this.active) || sP ? fP = mP.build(AP, JP, this.id, fP, RP, sP) : fP && fP.disabled && !AP.some((PP => PP.isPending)) && (fP = null), !fP && AP.every((PP => !PP.isPending)) && AP.some((PP => PP.hasResult())) && (AP = AP.map((PP => PP.hasResult() ? new FP(PP.source, 0) : PP)));
        for (let SP of PP.effects) SP.is(hP) && (fP = fP && fP.setSelected(SP.value, this.id));
        return AP == this.active && fP == this.open ? this : new OP(AP, this.id, fP)
      }
      get tooltip() {
        return this.open ? this.open.tooltip : null
      }
      get attrs() {
        return this.open ? this.open.attrs : this.active.length ? rP : XP
      }
    }
    const rP = {
        "aria-autocomplete": "list"
      },
      XP = {};

    function oP(PP, JP) {
      let RP = {
        "aria-autocomplete": "list",
        "aria-haspopup": "listbox",
        "aria-controls": PP
      };
      return JP > -1 && (RP["aria-activedescendant"] = PP + "-" + JP), RP
    }
    const NP = [];

    function cP(PP, JP) {
      if (PP.isUserEvent("input.complete")) {
        let RP = PP.annotation(vP);
        if (RP && JP.activateOnCompletion(RP)) return 12
      }
      let RP = PP.isUserEvent("input.type");
      return RP && JP.activateOnTyping ? 5 : RP ? 1 : PP.isUserEvent("delete.backward") ? 2 : PP.selection ? 8 : PP.docChanged ? 16 : 0
    }
    class FP {
      constructor(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.source = PP, this.state = JP, this.explicit = RP
      }
      hasResult() {
        return !1
      }
      get isPending() {
        return 1 == this.state
      }
      update(PP, JP) {
        let RP = cP(PP, JP),
          AP = this;
        (8 & RP || 16 & RP && this.touches(PP)) && (AP = new FP(AP.source, 0)), 4 & RP && 0 == AP.state && (AP = new FP(this.source, 1)), AP = AP.updateFor(PP, RP);
        for (let fP of PP.effects)
          if (fP.is(xP)) AP = new FP(AP.source, 1, fP.value);
          else if (fP.is(LP)) AP = new FP(AP.source, 0);
        else if (fP.is(qP))
          for (let PP of fP.value) PP.source == AP.source && (AP = PP);
        return AP
      }
      updateFor(PP, JP) {
        return this.map(PP.changes)
      }
      map(PP) {
        return this
      }
      touches(PP) {
        return PP.changes.touchesRange(gP(PP.state))
      }
    }
    class kP extends FP {
      constructor(PP, JP, RP, AP, fP, sP) {
        super(PP, 3, JP), this.limit = RP, this.result = AP, this.from = fP, this.to = sP
      }
      hasResult() {
        return !0
      }
      updateFor(PP, JP) {
        var RP;
        if (!(3 & JP)) return this.map(PP.changes);
        let AP = this.result;
        AP.map && !PP.changes.empty && (AP = AP.map(AP, PP.changes));
        let fP = PP.changes.mapPos(this.from),
          sP = PP.changes.mapPos(this.to, 1),
          GP = gP(PP.state);
        if (GP > sP || !AP || 2 & JP && (gP(PP.startState) == this.from || GP < this.limit)) return new FP(this.source, 4 & JP ? 1 : 0);
        let lP = PP.changes.mapPos(this.limit);
        return function(PP, JP, RP, AP) {
          if (!PP) return !1;
          let fP = JP.sliceDoc(RP, AP);
          return "function" == typeof PP ? PP(fP, RP, AP, JP) : jP(PP, !0).test(fP)
        }(AP.validFor, PP.state, fP, sP) ? new kP(this.source, this.explicit, lP, AP, fP, sP) : AP.update && (AP = AP.update(AP, fP, sP, new SP(PP.state, GP, !1))) ? new kP(this.source, this.explicit, lP, AP, AP.from, null !== (RP = AP.to) && void 0 !== RP ? RP : gP(PP.state)) : new FP(this.source, 1, this.explicit)
      }
      map(PP) {
        if (PP.empty) return this;
        return (this.result.map ? this.result.map(this.result, PP) : this.result) ? new kP(this.source, this.explicit, PP.mapPos(this.limit), this.result, PP.mapPos(this.from), PP.mapPos(this.to, 1)) : new FP(this.source, 0)
      }
      touches(PP) {
        return PP.changes.touchesRange(this.from, this.to)
      }
    }
    const qP = AP.D.define({
        map: (PP, JP) => PP.map((PP => PP.map(JP)))
      }),
      eP = AP.H.define({
        create: () => OP.start(),
        update: (PP, JP) => PP.update(JP),
        provide: PP => [fP.gb.from(PP, (PP => PP.tooltip)), fP.f.contentAttributes.from(PP, (PP => PP.attrs))]
      });

    function dP(PP, JP) {
      const RP = JP.completion.apply || JP.completion.label;
      let AP = PP.state.field(eP).active.find((PP => PP.source == JP.source));
      return AP instanceof kP && ("string" == typeof RP ? PP.dispatch({
        ...yP(PP.state, RP, AP.from, AP.to),
        annotations: vP.of(JP.completion)
      }) : RP(PP, JP.completion, AP.from, AP.to), !0)
    }
    const KP = iP(eP, dP);

    function BP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
      return RP => {
        let AP = RP.state.field(eP, !1);
        if (!AP || !AP.open || AP.open.disabled || Date.now() - AP.open.timestamp < RP.state.facet(nP).interactionDelay) return !1;
        let sP, SP = 1;
        "page" == JP && (sP = (0, fP.A)(RP, AP.open.tooltip)) && (SP = Math.max(2, Math.floor(sP.dom.offsetHeight / sP.dom.querySelector("li").offsetHeight) - 1));
        let {
          length: GP
        } = AP.open.options, lP = AP.open.selected > -1 ? AP.open.selected + SP * (PP ? 1 : -1) : PP ? 0 : GP - 1;
        return lP < 0 ? lP = "page" == JP ? 0 : GP - 1 : lP >= GP && (lP = "page" == JP ? GP - 1 : 0), RP.dispatch({
          effects: hP.of(lP)
        }), !0
      }
    }
    const QP = PP => !!PP.state.field(eP, !1) && (PP.dispatch({
      effects: xP.of(!0)
    }), !0);
    class CP {
      constructor(PP, JP) {
        this.active = PP, this.context = JP, this.time = Date.now(), this.updates = [], this.done = void 0
      }
    }
    const MP = fP.j.fromClass(class {
        constructor(PP) {
          this.view = PP, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = !1, this.composing = 0;
          for (let JP of PP.state.field(eP).active) JP.isPending && this.startQuery(JP)
        }
        update(PP) {
          let JP = PP.state.field(eP),
            RP = PP.state.facet(nP);
          if (!PP.selectionSet && !PP.docChanged && PP.startState.field(eP) == JP) return;
          let AP = PP.transactions.some((PP => {
            let JP = cP(PP, RP);
            return 8 & JP || (PP.selection || PP.docChanged) && !(3 & JP)
          }));
          for (let GP = 0; GP < this.running.length; GP++) {
            let JP = this.running[GP];
            if (AP || JP.context.abortOnDocChange && PP.docChanged || JP.updates.length + PP.transactions.length > 50 && Date.now() - JP.time > 1e3) {
              for (let PP of JP.context.abortListeners) try {
                PP()
              } catch (SP) {
                (0, fP.V)(this.view.state, SP)
              }
              JP.context.abortListeners = null, this.running.splice(GP--, 1)
            } else JP.updates.push(...PP.transactions)
          }
          this.debounceUpdate > -1 && clearTimeout(this.debounceUpdate), PP.transactions.some((PP => PP.effects.some((PP => PP.is(xP))))) && (this.pendingStart = !0);
          let sP = this.pendingStart ? 50 : RP.activateOnTypingDelay;
          if (this.debounceUpdate = JP.active.some((PP => PP.isPending && !this.running.some((JP => JP.active.source == PP.source)))) ? setTimeout((() => this.startUpdate()), sP) : -1, 0 != this.composing)
            for (let fP of PP.transactions) fP.isUserEvent("input.type") ? this.composing = 2 : 2 == this.composing && fP.selection && (this.composing = 3)
        }
        startUpdate() {
          this.debounceUpdate = -1, this.pendingStart = !1;
          let {
            state: PP
          } = this.view, JP = PP.field(eP);
          for (let RP of JP.active) RP.isPending && !this.running.some((PP => PP.active.source == RP.source)) && this.startQuery(RP);
          this.running.length && JP.open && JP.open.disabled && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(nP).updateSyncTime))
        }
        startQuery(PP) {
          let {
            state: JP
          } = this.view, RP = gP(JP), AP = new SP(JP, RP, PP.explicit, this.view), sP = new CP(PP, AP);
          this.running.push(sP), Promise.resolve(PP.source(AP)).then((PP => {
            sP.context.aborted || (sP.done = PP || null, this.scheduleAccept())
          }), (PP => {
            this.view.dispatch({
              effects: LP.of(null)
            }), (0, fP.V)(this.view.state, PP)
          }))
        }
        scheduleAccept() {
          this.running.every((PP => void 0 !== PP.done)) ? this.accept() : this.debounceAccept < 0 && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(nP).updateSyncTime))
        }
        accept() {
          var PP;
          this.debounceAccept > -1 && clearTimeout(this.debounceAccept), this.debounceAccept = -1;
          let JP = [],
            RP = this.view.state.facet(nP),
            AP = this.view.state.field(eP);
          for (let fP = 0; fP < this.running.length; fP++) {
            let sP = this.running[fP];
            if (void 0 === sP.done) continue;
            if (this.running.splice(fP--, 1), sP.done) {
              let AP = gP(sP.updates.length ? sP.updates[0].startState : this.view.state),
                fP = Math.min(AP, sP.done.from + (sP.active.explicit ? 0 : 1)),
                SP = new kP(sP.active.source, sP.active.explicit, fP, sP.done, sP.done.from, null !== (PP = sP.done.to) && void 0 !== PP ? PP : AP);
              for (let PP of sP.updates) SP = SP.update(PP, RP);
              if (SP.hasResult()) {
                JP.push(SP);
                continue
              }
            }
            let SP = AP.active.find((PP => PP.source == sP.active.source));
            if (SP && SP.isPending)
              if (null == sP.done) {
                let PP = new FP(sP.active.source, 0);
                for (let JP of sP.updates) PP = PP.update(JP, RP);
                PP.isPending || JP.push(PP)
              } else this.startQuery(SP)
          }(JP.length || AP.open && AP.open.disabled) && this.view.dispatch({
            effects: qP.of(JP)
          })
        }
      }, {
        eventHandlers: {
          blur(PP) {
            let JP = this.view.state.field(eP, !1);
            if (JP && JP.tooltip && this.view.state.facet(nP).closeOnBlur) {
              let RP = JP.open && (0, fP.A)(this.view, JP.open.tooltip);
              RP && RP.dom.contains(PP.relatedTarget) || setTimeout((() => this.view.dispatch({
                effects: LP.of(null)
              })), 10)
            }
          },
          compositionstart() {
            this.composing = 1
          },
          compositionend() {
            3 == this.composing && setTimeout((() => this.view.dispatch({
              effects: xP.of(!1)
            })), 20), this.composing = 0
          }
        }
      }),
      UP = "object" == typeof navigator && /Win/.test(navigator.platform),
      tP = AP.s.highest(fP.f.domEventHandlers({
        keydown(PP, JP) {
          let RP = JP.state.field(eP, !1);
          if (!RP || !RP.open || RP.open.disabled || RP.open.selected < 0 || PP.key.length > 1 || PP.ctrlKey && (!UP || !PP.altKey) || PP.metaKey) return !1;
          let AP = RP.open.options[RP.open.selected],
            fP = RP.active.find((PP => PP.source == AP.source)),
            sP = AP.completion.commitCharacters || fP.result.commitCharacters;
          return sP && sP.indexOf(PP.key) > -1 && dP(JP, AP), !1
        }
      })),
      bP = fP.f.baseTheme({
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
    class VP {
      constructor(PP, JP, RP, AP) {
        this.field = PP, this.line = JP, this.from = RP, this.to = AP
      }
    }
    class EP {
      constructor(PP, JP, RP) {
        this.field = PP, this.from = JP, this.to = RP
      }
      map(PP) {
        let JP = PP.mapPos(this.from, -1, AP.o.TrackDel),
          RP = PP.mapPos(this.to, 1, AP.o.TrackDel);
        return null == JP || null == RP ? null : new EP(this.field, JP, RP)
      }
    }
    class uP {
      constructor(PP, JP) {
        this.lines = PP, this.fieldPositions = JP
      }
      instantiate(PP, JP) {
        let RP = [],
          AP = [JP],
          fP = PP.doc.lineAt(JP),
          SP = /^\s*/.exec(fP.text)[0];
        for (let lP of this.lines) {
          if (RP.length) {
            let RP = SP,
              fP = /^\t*/.exec(lP)[0].length;
            for (let JP = 0; JP < fP; JP++) RP += PP.facet(sP.fb);
            AP.push(JP + RP.length - fP), lP = RP + lP.slice(fP)
          }
          RP.push(lP), JP += lP.length + 1
        }
        let GP = this.fieldPositions.map((PP => new EP(PP.field, AP[PP.line] + PP.from, AP[PP.line] + PP.to)));
        return {
          text: RP,
          Dp: GP
        }
      }
      static parse(PP) {
        let JP, RP = [],
          AP = [],
          fP = [];
        for (let sP of PP.split(/\r\n?|\n/)) {
          for (; JP = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(sP);) {
            let PP = JP[1] ? +JP[1] : null,
              SP = JP[2] || JP[3] || "",
              GP = -1,
              lP = SP.replace(/\\[{}]/g, (PP => PP[1]));
            for (let JP = 0; JP < RP.length; JP++)(null != PP ? RP[JP].seq == PP : lP && RP[JP].name == lP) && (GP = JP);
            if (GP < 0) {
              let JP = 0;
              for (; JP < RP.length && (null == PP || null != RP[JP].seq && RP[JP].seq < PP);) JP++;
              RP.splice(JP, 0, {
                seq: PP,
                name: lP
              }), GP = JP;
              for (let PP of fP) PP.field >= GP && PP.field++
            }
            for (let RP of fP)
              if (RP.line == AP.length && RP.from > JP.index) {
                let PP = JP[2] ? 3 + (JP[1] || "").length : 2;
                RP.from -= PP, RP.to -= PP
              } fP.push(new VP(GP, AP.length, JP.index, JP.index + lP.length)), sP = sP.slice(0, JP.index) + SP + sP.slice(JP.index + JP[0].length)
          }
          sP = sP.replace(/\\([{}])/g, ((PP, JP, RP) => {
            for (let sP of fP) sP.line == AP.length && sP.from > RP && (sP.from--, sP.to--);
            return JP
          })), AP.push(sP)
        }
        return new uP(AP, fP)
      }
    }
    let PJ = fP.c.widget({
        widget: new class extends fP.n {
          toDOM() {
            let PP = document.createElement("span");
            return PP.className = "cm-snippetFieldPosition", PP
          }
          ignoreEvent() {
            return !1
          }
        }
      }),
      JJ = fP.c.mark({
        class: "cm-snippetField"
      });
    class RJ {
      constructor(PP, JP) {
        this.Dp = PP, this.active = JP, this.deco = fP.c.set(PP.map((PP => (PP.from == PP.to ? PJ : JJ).range(PP.from, PP.to))), !0)
      }
      map(PP) {
        let JP = [];
        for (let RP of this.Dp) {
          let AP = RP.map(PP);
          if (!AP) return null;
          JP.push(AP)
        }
        return new RJ(JP, this.active)
      }
      selectionInsideField(PP) {
        return PP.Dp.every((PP => this.Dp.some((JP => JP.field == this.active && JP.from <= PP.from && JP.to >= PP.to))))
      }
    }
    const AJ = AP.D.define({
        map: (PP, JP) => PP && PP.map(JP)
      }),
      fJ = AP.D.define(),
      sJ = AP.H.define({
        create: () => null,
        update(PP, JP) {
          for (let RP of JP.effects) {
            if (RP.is(AJ)) return RP.value;
            if (RP.is(fJ) && PP) return new RJ(PP.Dp, RP.value)
          }
          return PP && JP.docChanged && (PP = PP.map(JP.changes)), PP && JP.selection && !PP.selectionInsideField(JP.selection) && (PP = null), PP
        },
        provide: PP => fP.f.BA.from(PP, (PP => PP ? PP.deco : fP.c.none))
      });

    function SJ(PP, JP) {
      return AP.g.create(PP.filter((PP => PP.field == JP)).map((PP => AP.g.range(PP.from, PP.to))))
    }

    function GJ(PP) {
      let JP = uP.parse(PP);
      return (PP, RP, fP, sP) => {
        let {
          text: SP,
          Dp: GP
        } = JP.instantiate(PP.state, fP), {
          main: lP
        } = PP.state.selection, wP = {
          changes: {
            from: fP,
            to: sP == lP.from ? lP.to : sP,
            insert: AP.J.of(SP)
          },
          scrollIntoView: !0,
          annotations: RP ? [vP.of(RP), AP.L.userEvent.of("input.complete")] : void 0
        };
        if (GP.length && (wP.selection = SJ(GP, 0)), GP.some((PP => PP.field > 0))) {
          let JP = new RJ(GP, 0),
            RP = wP.effects = [AJ.of(JP)];
          void 0 === PP.state.field(sJ, !1) && RP.push(AP.D.appendConfig.of([sJ, gJ, vJ, bP]))
        }
        PP.dispatch(PP.state.update(wP))
      }
    }

    function lJ(PP) {
      return JP => {
        let {
          state: RP,
          dispatch: AP
        } = JP, fP = RP.field(sJ, !1);
        if (!fP || PP < 0 && 0 == fP.active) return !1;
        let sP = fP.active + PP,
          SP = PP > 0 && !fP.Dp.some((JP => JP.field == sP + PP));
        return AP(RP.update({
          selection: SJ(fP.Dp, sP),
          effects: AJ.of(SP ? null : new RJ(fP.Dp, sP)),
          scrollIntoView: !0
        })), !0
      }
    }
    const wJ = [{
        key: "Tab",
        run: lJ(1),
        shift: lJ(-1)
      }, {
        key: "Escape",
        run: PP => {
          let {
            state: JP,
            dispatch: RP
          } = PP;
          return !!JP.field(sJ, !1) && (RP(JP.update({
            effects: AJ.of(null)
          })), !0)
        }
      }],
      IJ = AP.n.define({
        combine: PP => PP.length ? PP[0] : wJ
      }),
      gJ = AP.s.highest(fP.Q.compute([IJ], (PP => PP.facet(IJ))));

    function jJ(PP, JP) {
      return {
        ...JP,
        apply: GJ(PP)
      }
    }
    const vJ = fP.f.domEventHandlers({
      mousedown(PP, JP) {
        let RP, AP = JP.state.field(sJ, !1);
        if (!AP || null == (RP = JP.posAtCoords({
            x: PP.clientX,
            y: PP.clientY
          }))) return !1;
        let fP = AP.Dp.find((PP => PP.from <= RP && PP.to >= RP));
        return !(!fP || fP.field == AP.active) && (JP.dispatch({
          selection: SJ(AP.Dp, fP.field),
          effects: AJ.of(AP.Dp.some((PP => PP.field > fP.field)) ? new RJ(AP.Dp, fP.field) : null),
          scrollIntoView: !0
        }), !0)
      }
    });
    const yJ = {
        brackets: ["(", "[", "{", "'", '"'],
        before: ")]}:;>",
        stringPrefixes: []
      },
      zJ = AP.D.define({
        map(PP, JP) {
          let RP = JP.mapPos(PP, -1, AP.o.TrackAfter);
          return null == RP ? void 0 : RP
        }
      }),
      pJ = new class extends AP.A {};
    pJ.startSide = 1, pJ.endSide = -1;
    const xJ = AP.H.define({
      create: () => AP.z.empty,
      update(PP, JP) {
        if (PP = PP.map(JP.changes), JP.selection) {
          let RP = JP.state.doc.lineAt(JP.selection.main.head);
          PP = PP.update({
            filter: PP => PP >= RP.from && PP <= RP.to
          })
        }
        for (let RP of JP.effects) RP.is(zJ) && (PP = PP.update({
          add: [pJ.range(RP.value, RP.value + 1)]
        }));
        return PP
      }
    });

    function LJ() {
      return [TJ, xJ]
    }
    const HJ = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";

    function ZJ(PP) {
      for (let JP = 0; JP < 16; JP += 2)
        if (HJ.charCodeAt(JP) == PP) return HJ.charAt(JP + 1);
      return (0, AP.cb)(PP < 128 ? PP : PP + 1)
    }

    function nJ(PP, JP) {
      return PP.languageDataAt("closeBrackets", JP)[0] || yJ
    }
    const DJ = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      TJ = fP.f.inputHandler.of(((PP, JP, RP, fP) => {
        if ((DJ ? PP.composing : PP.compositionStarted) || PP.state.readOnly) return !1;
        let sP = PP.state.selection.main;
        if (fP.length > 2 || 2 == fP.length && 1 == (0, AP.R)((0, AP.P)(fP, 0)) || JP != sP.from || RP != sP.to) return !1;
        let SP = function(PP, JP) {
          let RP = nJ(PP, PP.selection.main.head),
            fP = RP.brackets || yJ.brackets;
          for (let sP of fP) {
            let SP = ZJ((0, AP.P)(sP, 0));
            if (JP == sP) return SP == sP ? mJ(PP, sP, fP.indexOf(sP + sP + sP) > -1, RP) : iJ(PP, sP, SP, RP.before || yJ.before);
            if (JP == SP && aJ(PP, PP.selection.main.from)) return WJ(PP, sP, SP)
          }
          return null
        }(PP.state, fP);
        return !!SP && (PP.dispatch(SP), !0)
      })),
      hJ = [{
        key: "Backspace",
        run: PP => {
          let {
            state: JP,
            dispatch: RP
          } = PP;
          if (JP.readOnly) return !1;
          let fP = nJ(JP, JP.selection.main.head).brackets || yJ.brackets,
            sP = null,
            SP = JP.changeByRange((PP => {
              if (PP.empty) {
                let RP = function(PP, JP) {
                  let RP = PP.sliceString(JP - 2, JP);
                  return (0, AP.R)((0, AP.P)(RP, 0)) == RP.length ? RP : RP.slice(1)
                }(JP.doc, PP.head);
                for (let sP of fP)
                  if (sP == RP && YJ(JP.doc, PP.head) == ZJ((0, AP.P)(sP, 0))) return {
                    changes: {
                      from: PP.head - sP.length,
                      to: PP.head + sP.length
                    },
                    range: AP.g.cursor(PP.head - sP.length)
                  }
              }
              return {
                range: sP = PP
              }
            }));
          return sP || RP(JP.update(SP, {
            scrollIntoView: !0,
            userEvent: "delete.backward"
          })), !sP
        }
      }];

    function aJ(PP, JP) {
      let RP = !1;
      return PP.field(xJ).between(0, PP.doc.length, (PP => {
        PP == JP && (RP = !0)
      })), RP
    }

    function YJ(PP, JP) {
      let RP = PP.sliceString(JP, JP + 2);
      return RP.slice(0, (0, AP.R)((0, AP.P)(RP, 0)))
    }

    function iJ(PP, JP, RP, fP) {
      let sP = null,
        SP = PP.changeByRange((SP => {
          if (!SP.empty) return {
            changes: [{
              insert: JP,
              from: SP.from
            }, {
              insert: RP,
              from: SP.to
            }],
            effects: zJ.of(SP.to + JP.length),
            range: AP.g.range(SP.anchor + JP.length, SP.head + JP.length)
          };
          let GP = YJ(PP.doc, SP.head);
          return !GP || /\s/.test(GP) || fP.indexOf(GP) > -1 ? {
            changes: {
              insert: JP + RP,
              from: SP.head
            },
            effects: zJ.of(SP.head + JP.length),
            range: AP.g.cursor(SP.head + JP.length)
          } : {
            range: sP = SP
          }
        }));
      return sP ? null : PP.update(SP, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function WJ(PP, JP, RP) {
      let fP = null,
        sP = PP.changeByRange((JP => JP.empty && YJ(PP.doc, JP.head) == RP ? {
          changes: {
            from: JP.head,
            to: JP.head + RP.length,
            insert: RP
          },
          range: AP.g.cursor(JP.head + RP.length)
        } : fP = {
          range: JP
        }));
      return fP ? null : PP.update(sP, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function mJ(PP, JP, RP, fP) {
      let SP = fP.stringPrefixes || yJ.stringPrefixes,
        GP = null,
        lP = PP.changeByRange((fP => {
          if (!fP.empty) return {
            changes: [{
              insert: JP,
              from: fP.from
            }, {
              insert: JP,
              from: fP.to
            }],
            effects: zJ.of(fP.to + JP.length),
            range: AP.g.range(fP.anchor + JP.length, fP.head + JP.length)
          };
          let lP, wP = fP.head,
            IP = YJ(PP.doc, wP);
          if (IP == JP) {
            if (OJ(PP, wP)) return {
              changes: {
                insert: JP + JP,
                from: wP
              },
              effects: zJ.of(wP + JP.length),
              range: AP.g.cursor(wP + JP.length)
            };
            if (aJ(PP, wP)) {
              let fP = RP && PP.sliceDoc(wP, wP + 3 * JP.length) == JP + JP + JP ? JP + JP + JP : JP;
              return {
                changes: {
                  from: wP,
                  to: wP + fP.length,
                  insert: fP
                },
                range: AP.g.cursor(wP + fP.length)
              }
            }
          } else {
            if (RP && PP.sliceDoc(wP - 2 * JP.length, wP) == JP + JP && (lP = rJ(PP, wP - 2 * JP.length, SP)) > -1 && OJ(PP, lP)) return {
              changes: {
                insert: JP + JP + JP + JP,
                from: wP
              },
              effects: zJ.of(wP + JP.length),
              range: AP.g.cursor(wP + JP.length)
            };
            if (PP.charCategorizer(wP)(IP) != AP.e.Word && rJ(PP, wP, SP) > -1 && ! function(PP, JP, RP, AP) {
                let fP = (0, sP.pb)(PP).resolveInner(JP, -1),
                  SP = AP.reduce(((PP, JP) => Math.max(PP, JP.length)), 0);
                for (let sP = 0; sP < 5; sP++) {
                  let sP = PP.sliceDoc(fP.from, Math.min(fP.to, fP.from + RP.length + SP)),
                    GP = sP.indexOf(RP);
                  if (!GP || GP > -1 && AP.indexOf(sP.slice(0, GP)) > -1) {
                    let JP = fP.firstChild;
                    for (; JP && JP.from == fP.from && JP.to - JP.from > RP.length + GP;) {
                      if (PP.sliceDoc(JP.to - RP.length, JP.to) == RP) return !1;
                      JP = JP.firstChild
                    }
                    return !0
                  }
                  let lP = fP.to == JP && fP.parent;
                  if (!lP) break;
                  fP = lP
                }
                return !1
              }(PP, wP, JP, SP)) return {
              changes: {
                insert: JP + JP,
                from: wP
              },
              effects: zJ.of(wP + JP.length),
              range: AP.g.cursor(wP + JP.length)
            }
          }
          return {
            range: GP = fP
          }
        }));
      return GP ? null : PP.update(lP, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function OJ(PP, JP) {
      let RP = (0, sP.pb)(PP).resolveInner(JP + 1);
      return RP.parent && RP.from == JP
    }

    function rJ(PP, JP, RP) {
      let fP = PP.charCategorizer(JP);
      if (fP(PP.sliceDoc(JP - 1, JP)) != AP.e.Word) return JP;
      for (let sP of RP) {
        let RP = JP - sP.length;
        if (PP.sliceDoc(RP, JP) == sP && fP(PP.sliceDoc(RP - 1, RP)) != AP.e.Word) return RP
      }
      return -1
    }

    function XJ() {
      let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [tP, eP, nP.of(PP), MP, NJ, bP]
    }
    const oJ = [{
        key: "Ctrl-Space",
        run: QP
      }, {
        mac: "Alt-`",
        run: QP
      }, {
        mac: "Alt-i",
        run: QP
      }, {
        key: "Escape",
        run: PP => {
          let JP = PP.state.field(eP, !1);
          return !(!JP || !JP.active.some((PP => 0 != PP.state))) && (PP.dispatch({
            effects: LP.of(null)
          }), !0)
        }
      }, {
        key: "ArrowDown",
        run: BP(!0)
      }, {
        key: "ArrowUp",
        run: BP(!1)
      }, {
        key: "PageDown",
        run: BP(!0, "page")
      }, {
        key: "PageUp",
        run: BP(!1, "page")
      }, {
        key: "Enter",
        run: PP => {
          let JP = PP.state.field(eP, !1);
          return !(PP.state.readOnly || !JP || !JP.open || JP.open.selected < 0 || JP.open.disabled || Date.now() - JP.open.timestamp < PP.state.facet(nP).interactionDelay) && dP(PP, JP.open.options[JP.open.selected])
        }
      }],
      NJ = AP.s.highest(fP.Q.computeN([nP], (PP => PP.facet(nP).defaultKeymap ? [oJ] : [])))
  },
  57345: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => wP,
      g: () => jP,
      j: () => IP,
      l: () => gP
    });
    var AP = RP(57227);
    class fP {
      constructor(PP, JP, RP, AP) {
        this.origin = PP, this.changes = JP, this.effects = RP, this.clientID = AP
      }
    }
    class sP {
      constructor(PP, JP) {
        this.version = PP, this.unconfirmed = JP
      }
    }
    const SP = AP.n.define({
        combine(PP) {
          let JP = (0, AP.U)(PP, {
            startVersion: 0,
            clientID: null,
            sharedEffects: () => []
          }, {
            generatedID: PP => PP
          });
          return null == JP.clientID && (JP.clientID = PP.length && PP[0].generatedID || ""), JP
        }
      }),
      GP = AP.b.define(),
      lP = AP.H.define({
        create: PP => new sP(PP.facet(SP).startVersion, []),
        update(PP, JP) {
          let RP = JP.annotation(GP);
          if (RP) return RP;
          let {
            sharedEffects: AP,
            clientID: lP
          } = JP.startState.facet(SP), wP = AP(JP);
          return wP.length || !JP.changes.empty ? new sP(PP.version, PP.unconfirmed.concat(new fP(JP, JP.changes, wP, lP))) : PP
        }
      });

    function wP() {
      let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [lP, SP.of(Object.assign({
        generatedID: Math.floor(1e9 * Math.random()).toString(36)
      }, PP))]
    }

    function IP(PP, JP) {
      let {
        version: RP,
        unconfirmed: wP
      } = PP.field(lP), {
        clientID: IP
      } = PP.facet(SP);
      RP += JP.length;
      let gP = [],
        jP = null,
        vP = 0;
      for (let fP of JP) {
        let PP = vP < wP.length ? wP[vP] : null;
        PP && PP.clientID == fP.clientID ? (jP && (jP = jP.map(PP.changes, !0)), gP = AP.D.mapEffects(gP, fP.changes), vP++) : (gP = AP.D.mapEffects(gP, fP.changes), fP.effects && (gP = gP.concat(fP.effects)), jP = jP ? jP.compose(fP.changes) : fP.changes)
      }
      if (vP && (wP = wP.slice(vP)), wP.length && (jP && (wP = wP.map((PP => {
          let JP = PP.changes.map(jP);
          return jP = jP.map(PP.changes, !0), new fP(PP.origin, JP, AP.D.mapEffects(PP.effects, jP), IP)
        }))), gP.length)) {
        let PP = wP.reduce(((PP, JP) => PP.compose(JP.changes)), AP.ChangeSet.empty(wP[0].changes.length));
        gP = AP.D.mapEffects(gP, PP)
      }
      return jP ? PP.update({
        changes: jP,
        effects: gP,
        annotations: [AP.L.addToHistory.of(!1), AP.L.remote.of(!0), GP.of(new sP(RP, wP))],
        filter: !1
      }) : PP.update({
        annotations: [GP.of(new sP(RP, wP))]
      })
    }

    function gP(PP) {
      return PP.field(lP).unconfirmed
    }

    function jP(PP) {
      return PP.field(lP).version
    }
  },
  57264: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => zJ
    });
    var AP = RP(57248);
    class fP {
      constructor(PP, JP, RP, AP, fP, sP, SP, GP, lP) {
        let wP = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          IP = arguments.length > 10 ? arguments[10] : void 0;
        this.p = PP, this.stack = JP, this.state = RP, this.reducePos = AP, this.pos = fP, this.score = sP, this.buffer = SP, this.bufferBase = GP, this.curContext = lP, this.lookAhead = wP, this.parent = IP
      }
      toString() {
        return `[${this.stack.filter(((PP,JP)=>JP%3==0)).concat(this.state)}]@${this.pos}${this.score?"!"+this.score:""}`
      }
      static start(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          AP = PP.parser.context;
        return new fP(PP, [], JP, RP, RP, 0, [], 0, AP ? new sP(AP, AP.start) : null, 0, null)
      }
      get context() {
        return this.curContext ? this.curContext.context : null
      }
      pushState(PP, JP) {
        this.stack.push(this.state, JP, this.bufferBase + this.buffer.length), this.state = PP
      }
      reduce(PP) {
        var JP;
        let RP = PP >> 19,
          AP = 65535 & PP,
          {
            parser: fP
          } = this.p,
          sP = this.reducePos < this.pos - 25 && this.setLookAhead(this.pos),
          SP = fP.dynamicPrecedence(AP);
        if (SP && (this.score += SP), 0 == RP) return this.pushState(fP.getGoto(this.state, AP, !0), this.reducePos), AP < fP.minRepeatTerm && this.storeNode(AP, this.reducePos, this.reducePos, sP ? 8 : 4, !0), void this.reduceContext(AP, this.reducePos);
        let GP = this.stack.length - 3 * (RP - 1) - (262144 & PP ? 6 : 0),
          lP = GP ? this.stack[GP - 2] : this.p.Dp[0].from,
          wP = this.reducePos - lP;
        wP >= 2e3 && !(null === (JP = this.p.parser.nodeSet.types[AP]) || void 0 === JP ? void 0 : JP.isAnonymous) && (lP == this.p.lastBigReductionStart ? (this.p.bigReductionCount++, this.p.lastBigReductionSize = wP) : this.p.lastBigReductionSize < wP && (this.p.bigReductionCount = 1, this.p.lastBigReductionStart = lP, this.p.lastBigReductionSize = wP));
        let IP = GP ? this.stack[GP - 1] : 0,
          gP = this.bufferBase + this.buffer.length - IP;
        if (AP < fP.minRepeatTerm || 131072 & PP) {
          let PP = fP.stateFlag(this.state, 1) ? this.pos : this.reducePos;
          this.storeNode(AP, lP, PP, gP + 4, !0)
        }
        if (262144 & PP) this.state = this.stack[GP];
        else {
          let PP = this.stack[GP - 3];
          this.state = fP.getGoto(PP, AP, !0)
        }
        for (; this.stack.length > GP;) this.stack.pop();
        this.reduceContext(AP, lP)
      }
      storeNode(PP, JP, RP) {
        let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
          fP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (0 == PP && (!this.stack.length || this.stack[this.stack.length - 1] < this.buffer.length + this.bufferBase)) {
          let PP = this,
            AP = this.buffer.length;
          if (0 == AP && PP.parent && (AP = PP.bufferBase - PP.parent.bufferBase, PP = PP.parent), AP > 0 && 0 == PP.buffer[AP - 4] && PP.buffer[AP - 1] > -1) {
            if (JP == RP) return;
            if (PP.buffer[AP - 2] >= JP) return void(PP.buffer[AP - 2] = RP)
          }
        }
        if (fP && this.pos != RP) {
          let fP = this.buffer.length;
          if (fP > 0 && (0 != this.buffer[fP - 4] || this.buffer[fP - 1] < 0)) {
            let PP = !1;
            for (let JP = fP; JP > 0 && this.buffer[JP - 2] > RP; JP -= 4)
              if (this.buffer[JP - 1] >= 0) {
                PP = !0;
                break
              } if (PP)
              for (; fP > 0 && this.buffer[fP - 2] > RP;) this.buffer[fP] = this.buffer[fP - 4], this.buffer[fP + 1] = this.buffer[fP - 3], this.buffer[fP + 2] = this.buffer[fP - 2], this.buffer[fP + 3] = this.buffer[fP - 1], fP -= 4, AP > 4 && (AP -= 4)
          }
          this.buffer[fP] = PP, this.buffer[fP + 1] = JP, this.buffer[fP + 2] = RP, this.buffer[fP + 3] = AP
        } else this.buffer.push(PP, JP, RP, AP)
      }
      shift(PP, JP, RP, AP) {
        if (131072 & PP) this.pushState(65535 & PP, this.pos);
        else if (0 == (262144 & PP)) {
          let fP = PP,
            {
              parser: sP
            } = this.p;
          this.pos = AP;
          let SP = sP.stateFlag(fP, 1);
          !SP && (AP > RP || JP <= sP.maxNode) && (this.reducePos = AP), this.pushState(fP, SP ? RP : Math.min(RP, this.reducePos)), this.shiftContext(JP, RP), JP <= sP.maxNode && this.buffer.push(JP, RP, AP, 4)
        } else this.pos = AP, this.shiftContext(JP, RP), JP <= this.p.parser.maxNode && this.buffer.push(JP, RP, AP, 4)
      }
      apply(PP, JP, RP, AP) {
        65536 & PP ? this.reduce(PP) : this.shift(PP, JP, RP, AP)
      }
      useNode(PP, JP) {
        let RP = this.p.reused.length - 1;
        (RP < 0 || this.p.reused[RP] != PP) && (this.p.reused.push(PP), RP++);
        let AP = this.pos;
        this.reducePos = this.pos = AP + PP.length, this.pushState(JP, AP), this.buffer.push(RP, AP, this.reducePos, -1), this.curContext && this.updateContext(this.curContext.tracker.reuse(this.curContext.context, PP, this, this.p.stream.reset(this.pos - PP.length)))
      }
      split() {
        let PP = this,
          JP = PP.buffer.length;
        for (; JP > 0 && PP.buffer[JP - 2] > PP.reducePos;) JP -= 4;
        let RP = PP.buffer.slice(JP),
          AP = PP.bufferBase + JP;
        for (; PP && AP == PP.bufferBase;) PP = PP.parent;
        return new fP(this.p, this.stack.slice(), this.state, this.reducePos, this.pos, this.score, RP, AP, this.curContext, this.lookAhead, PP)
      }
      recoverByDelete(PP, JP) {
        let RP = PP <= this.p.parser.maxNode;
        RP && this.storeNode(PP, this.pos, JP, 4), this.storeNode(0, this.pos, JP, RP ? 8 : 4), this.pos = this.reducePos = JP, this.score -= 190
      }
      canShift(PP) {
        for (let JP = new SP(this);;) {
          let RP = this.p.parser.stateSlot(JP.state, 4) || this.p.parser.hasAction(JP.state, PP);
          if (0 == RP) return !1;
          if (0 == (65536 & RP)) return !0;
          JP.reduce(RP)
        }
      }
      recoverByInsert(PP) {
        if (this.stack.length >= 300) return [];
        let JP = this.p.parser.nextStates(this.state);
        if (JP.length > 8 || this.stack.length >= 120) {
          let RP = [];
          for (let AP, fP = 0; fP < JP.length; fP += 2)(AP = JP[fP + 1]) != this.state && this.p.parser.hasAction(AP, PP) && RP.push(JP[fP], AP);
          if (this.stack.length < 120)
            for (let PP = 0; RP.length < 8 && PP < JP.length; PP += 2) {
              let AP = JP[PP + 1];
              RP.some(((PP, JP) => 1 & JP && PP == AP)) || RP.push(JP[PP], AP)
            }
          JP = RP
        }
        let RP = [];
        for (let AP = 0; AP < JP.length && RP.length < 4; AP += 2) {
          let PP = JP[AP + 1];
          if (PP == this.state) continue;
          let fP = this.split();
          fP.pushState(PP, this.pos), fP.storeNode(0, fP.pos, fP.pos, 4, !0), fP.shiftContext(JP[AP], this.pos), fP.reducePos = this.pos, fP.score -= 200, RP.push(fP)
        }
        return RP
      }
      forceReduce() {
        let {
          parser: PP
        } = this.p, JP = PP.stateSlot(this.state, 5);
        if (0 == (65536 & JP)) return !1;
        if (!PP.validAction(this.state, JP)) {
          let RP = JP >> 19,
            AP = 65535 & JP,
            fP = this.stack.length - 3 * RP;
          if (fP < 0 || PP.getGoto(this.stack[fP], AP, !1) < 0) {
            let PP = this.findForcedReduction();
            if (null == PP) return !1;
            JP = PP
          }
          this.storeNode(0, this.pos, this.pos, 4, !0), this.score -= 100
        }
        return this.reducePos = this.pos, this.reduce(JP), !0
      }
      findForcedReduction() {
        let {
          parser: PP
        } = this.p, JP = [], RP = (AP, fP) => {
          if (!JP.includes(AP)) return JP.push(AP), PP.allActions(AP, (JP => {
            if (393216 & JP);
            else if (65536 & JP) {
              let RP = (JP >> 19) - fP;
              if (RP > 1) {
                let AP = 65535 & JP,
                  fP = this.stack.length - 3 * RP;
                if (fP >= 0 && PP.getGoto(this.stack[fP], AP, !1) >= 0) return RP << 19 | 65536 | AP
              }
            } else {
              let PP = RP(JP, fP + 1);
              if (null != PP) return PP
            }
          }))
        };
        return RP(this.state, 0)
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
          parser: PP
        } = this.p;
        return 65535 == PP.data[PP.stateSlot(this.state, 1)] && !PP.stateSlot(this.state, 4)
      }
      restart() {
        this.storeNode(0, this.pos, this.pos, 4, !0), this.state = this.stack[0], this.stack.length = 0
      }
      sameState(PP) {
        if (this.state != PP.state || this.stack.length != PP.stack.length) return !1;
        for (let JP = 0; JP < this.stack.length; JP += 3)
          if (this.stack[JP] != PP.stack[JP]) return !1;
        return !0
      }
      get parser() {
        return this.p.parser
      }
      dialectEnabled(PP) {
        return this.p.parser.dialect.flags[PP]
      }
      shiftContext(PP, JP) {
        this.curContext && this.updateContext(this.curContext.tracker.shift(this.curContext.context, PP, this, this.p.stream.reset(JP)))
      }
      reduceContext(PP, JP) {
        this.curContext && this.updateContext(this.curContext.tracker.reduce(this.curContext.context, PP, this, this.p.stream.reset(JP)))
      }
      emitContext() {
        let PP = this.buffer.length - 1;
        (PP < 0 || -3 != this.buffer[PP]) && this.buffer.push(this.curContext.hash, this.pos, this.pos, -3)
      }
      emitLookAhead() {
        let PP = this.buffer.length - 1;
        (PP < 0 || -4 != this.buffer[PP]) && this.buffer.push(this.lookAhead, this.pos, this.pos, -4)
      }
      updateContext(PP) {
        if (PP != this.curContext.context) {
          let JP = new sP(this.curContext.tracker, PP);
          JP.hash != this.curContext.hash && this.emitContext(), this.curContext = JP
        }
      }
      setLookAhead(PP) {
        return !(PP <= this.lookAhead) && (this.emitLookAhead(), this.lookAhead = PP, !0)
      }
      close() {
        this.curContext && this.curContext.tracker.strict && this.emitContext(), this.lookAhead > 0 && this.emitLookAhead()
      }
    }
    class sP {
      constructor(PP, JP) {
        this.tracker = PP, this.context = JP, this.hash = PP.strict ? PP.hash(JP) : 0
      }
    }
    class SP {
      constructor(PP) {
        this.start = PP, this.state = PP.state, this.stack = PP.stack, this.base = this.stack.length
      }
      reduce(PP) {
        let JP = 65535 & PP,
          RP = PP >> 19;
        0 == RP ? (this.stack == this.start.stack && (this.stack = this.stack.slice()), this.stack.push(this.state, 0, 0), this.base += 3) : this.base -= 3 * (RP - 1);
        let AP = this.start.p.parser.getGoto(this.stack[this.base - 3], JP, !0);
        this.state = AP
      }
    }
    class GP {
      constructor(PP, JP, RP) {
        this.stack = PP, this.pos = JP, this.index = RP, this.buffer = PP.buffer, 0 == this.index && this.maybeNext()
      }
      static create(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PP.bufferBase + PP.buffer.length;
        return new GP(PP, JP, JP - PP.bufferBase)
      }
      maybeNext() {
        let PP = this.stack.parent;
        null != PP && (this.index = this.stack.bufferBase - PP.bufferBase, this.stack = PP, this.buffer = PP.buffer)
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
        return new GP(this.stack, this.pos, this.index)
      }
    }

    function lP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uint16Array;
      if ("string" != typeof PP) return PP;
      let RP = null;
      for (let AP = 0, fP = 0; AP < PP.length;) {
        let sP = 0;
        for (;;) {
          let JP = PP.charCodeAt(AP++),
            RP = !1;
          if (126 == JP) {
            sP = 65535;
            break
          }
          JP >= 92 && JP--, JP >= 34 && JP--;
          let fP = JP - 32;
          if (fP >= 46 && (fP -= 46, RP = !0), sP += fP, RP) break;
          sP *= 46
        }
        RP ? RP[fP++] = sP : RP = new JP(sP)
      }
      return RP
    }
    class wP {
      constructor() {
        this.start = -1, this.value = -1, this.end = -1, this.extended = -1, this.lookAhead = 0, this.mask = 0, this.context = 0
      }
    }
    const IP = new wP;
    class gP {
      constructor(PP, JP) {
        this.input = PP, this.Dp = JP, this.chunk = "", this.chunkOff = 0, this.chunk2 = "", this.chunk2Pos = 0, this.next = -1, this.token = IP, this.rangeIndex = 0, this.pos = this.chunkPos = JP[0].from, this.range = JP[0], this.end = JP[JP.length - 1].to, this.readNext()
      }
      resolveOffset(PP, JP) {
        let RP = this.range,
          AP = this.rangeIndex,
          fP = this.pos + PP;
        for (; fP < RP.from;) {
          if (!AP) return null;
          let PP = this.Dp[--AP];
          fP -= RP.from - PP.to, RP = PP
        }
        for (; JP < 0 ? fP > RP.to : fP >= RP.to;) {
          if (AP == this.Dp.length - 1) return null;
          let PP = this.Dp[++AP];
          fP += PP.from - RP.to, RP = PP
        }
        return fP
      }
      clipPos(PP) {
        if (PP >= this.range.from && PP < this.range.to) return PP;
        for (let JP of this.Dp)
          if (JP.to > PP) return Math.max(PP, JP.from);
        return this.end
      }
      peek(PP) {
        let JP, RP, AP = this.chunkOff + PP;
        if (AP >= 0 && AP < this.chunk.length) JP = this.pos + PP, RP = this.chunk.charCodeAt(AP);
        else {
          let AP = this.resolveOffset(PP, 1);
          if (null == AP) return -1;
          if (JP = AP, JP >= this.chunk2Pos && JP < this.chunk2Pos + this.chunk2.length) RP = this.chunk2.charCodeAt(JP - this.chunk2Pos);
          else {
            let PP = this.rangeIndex,
              AP = this.range;
            for (; AP.to <= JP;) AP = this.Dp[++PP];
            this.chunk2 = this.input.chunk(this.chunk2Pos = JP), JP + this.chunk2.length > AP.to && (this.chunk2 = this.chunk2.slice(0, AP.to - JP)), RP = this.chunk2.charCodeAt(0)
          }
        }
        return JP >= this.token.lookAhead && (this.token.lookAhead = JP + 1), RP
      }
      acceptToken(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          RP = JP ? this.resolveOffset(JP, -1) : this.pos;
        if (null == RP || RP < this.token.start) throw new RangeError("Token end out of bounds");
        this.token.value = PP, this.token.end = RP
      }
      acceptTokenTo(PP, JP) {
        this.token.value = PP, this.token.end = JP
      }
      getChunk() {
        if (this.pos >= this.chunk2Pos && this.pos < this.chunk2Pos + this.chunk2.length) {
          let {
            chunk: PP,
            chunkPos: JP
          } = this;
          this.chunk = this.chunk2, this.chunkPos = this.chunk2Pos, this.chunk2 = PP, this.chunk2Pos = JP, this.chunkOff = this.pos - this.chunkPos
        } else {
          this.chunk2 = this.chunk, this.chunk2Pos = this.chunkPos;
          let PP = this.input.chunk(this.pos),
            JP = this.pos + PP.length;
          this.chunk = JP > this.range.to ? PP.slice(0, this.range.to - this.pos) : PP, this.chunkPos = this.pos, this.chunkOff = 0
        }
      }
      readNext() {
        return this.chunkOff >= this.chunk.length && (this.getChunk(), this.chunkOff == this.chunk.length) ? this.next = -1 : this.next = this.chunk.charCodeAt(this.chunkOff)
      }
      advance() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        for (this.chunkOff += PP; this.pos + PP >= this.range.to;) {
          if (this.rangeIndex == this.Dp.length - 1) return this.setDone();
          PP -= this.range.to - this.pos, this.range = this.Dp[++this.rangeIndex], this.pos = this.range.from
        }
        return this.pos += PP, this.pos >= this.token.lookAhead && (this.token.lookAhead = this.pos + 1), this.readNext()
      }
      setDone() {
        return this.pos = this.chunkPos = this.end, this.range = this.Dp[this.rangeIndex = this.Dp.length - 1], this.chunk = "", this.next = -1
      }
      reset(PP, JP) {
        if (JP ? (this.token = JP, JP.start = PP, JP.lookAhead = PP + 1, JP.value = JP.extended = -1) : this.token = IP, this.pos != PP) {
          if (this.pos = PP, PP == this.end) return this.setDone(), this;
          for (; PP < this.range.from;) this.range = this.Dp[--this.rangeIndex];
          for (; PP >= this.range.to;) this.range = this.Dp[++this.rangeIndex];
          PP >= this.chunkPos && PP < this.chunkPos + this.chunk.length ? this.chunkOff = PP - this.chunkPos : (this.chunk = "", this.chunkOff = 0), this.readNext()
        }
        return this
      }
      read(PP, JP) {
        if (PP >= this.chunkPos && JP <= this.chunkPos + this.chunk.length) return this.chunk.slice(PP - this.chunkPos, JP - this.chunkPos);
        if (PP >= this.chunk2Pos && JP <= this.chunk2Pos + this.chunk2.length) return this.chunk2.slice(PP - this.chunk2Pos, JP - this.chunk2Pos);
        if (PP >= this.range.from && JP <= this.range.to) return this.input.read(PP, JP);
        let RP = "";
        for (let AP of this.Dp) {
          if (AP.from >= JP) break;
          AP.to > PP && (RP += this.input.read(Math.max(AP.from, PP), Math.min(AP.to, JP)))
        }
        return RP
      }
    }
    class jP {
      constructor(PP, JP) {
        this.data = PP, this.id = JP
      }
      token(PP, JP) {
        let {
          parser: RP
        } = JP.p;
        zP(this.data, PP, JP, this.id, RP.data, RP.tokenPrecTable)
      }
    }
    jP.prototype.contextual = jP.prototype.fallback = jP.prototype.extend = !1;
    class vP {
      constructor(PP, JP, RP) {
        this.precTable = JP, this.elseToken = RP, this.data = "string" == typeof PP ? lP(PP) : PP
      }
      token(PP, JP) {
        let RP = PP.pos,
          AP = 0;
        for (;;) {
          let RP = PP.next < 0,
            fP = PP.resolveOffset(1, 1);
          if (zP(this.data, PP, JP, 0, this.data, this.precTable), PP.token.value > -1) break;
          if (null == this.elseToken) return;
          if (RP || AP++, null == fP) break;
          PP.reset(fP, PP.token)
        }
        AP && (PP.reset(RP, PP.token), PP.acceptToken(this.elseToken, AP))
      }
    }
    vP.prototype.contextual = jP.prototype.fallback = jP.prototype.extend = !1;
    class yP {
      constructor(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.token = PP, this.contextual = !!JP.contextual, this.fallback = !!JP.fallback, this.extend = !!JP.extend
      }
    }

    function zP(PP, JP, RP, AP, fP, sP) {
      let SP = 0,
        GP = 1 << AP,
        {
          dialect: lP
        } = RP.p.parser;
      PP: for (; 0 != (GP & PP[SP]);) {
        let RP = PP[SP + 1];
        for (let gP = SP + 3; gP < RP; gP += 2)
          if ((PP[gP + 1] & GP) > 0) {
            let RP = PP[gP];
            if (lP.allows(RP) && (-1 == JP.token.value || JP.token.value == RP || xP(RP, JP.token.value, fP, sP))) {
              JP.acceptToken(RP);
              break
            }
          } let AP = JP.next,
          wP = 0,
          IP = PP[SP + 2];
        if (!(JP.next < 0 && IP > wP && 65535 == PP[RP + 3 * IP - 3])) {
          for (; wP < IP;) {
            let fP = wP + IP >> 1,
              sP = RP + fP + (fP << 1),
              GP = PP[sP],
              lP = PP[sP + 1] || 65536;
            if (AP < GP) IP = fP;
            else {
              if (!(AP >= lP)) {
                SP = PP[sP + 2], JP.advance();
                continue PP
              }
              wP = fP + 1
            }
          }
          break
        }
        SP = PP[RP + 3 * IP - 1]
      }
    }

    function pP(PP, JP, RP) {
      for (let AP, fP = JP; 65535 != (AP = PP[fP]); fP++)
        if (AP == RP) return fP - JP;
      return -1
    }

    function xP(PP, JP, RP, AP) {
      let fP = pP(RP, AP, JP);
      return fP < 0 || pP(RP, AP, PP) < fP
    }
    const LP = "undefined" != typeof process && {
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
    let HP = null;

    function ZP(PP, JP, RP) {
      let fP = PP.cursor(AP.d.IncludeAnonymous);
      for (fP.moveTo(JP);;)
        if (!(RP < 0 ? fP.childBefore(JP) : fP.childAfter(JP)))
          for (;;) {
            if ((RP < 0 ? fP.to < JP : fP.from > JP) && !fP.type.isError) return RP < 0 ? Math.max(0, Math.min(fP.to - 1, JP - 25)) : Math.min(PP.length, Math.max(fP.from + 1, JP + 25));
            if (RP < 0 ? fP.prevSibling() : fP.nextSibling()) break;
            if (!fP.parent()) return RP < 0 ? 0 : PP.length
          }
    }
    class nP {
      constructor(PP, JP) {
        this.fragments = PP, this.nodeSet = JP, this.i = 0, this.fragment = null, this.safeFrom = -1, this.safeTo = -1, this.trees = [], this.start = [], this.index = [], this.nextFragment()
      }
      nextFragment() {
        let PP = this.fragment = this.i == this.fragments.length ? null : this.fragments[this.i++];
        if (PP) {
          for (this.safeFrom = PP.openStart ? ZP(PP.tree, PP.from + PP.offset, 1) - PP.offset : PP.from, this.safeTo = PP.openEnd ? ZP(PP.tree, PP.to + PP.offset, -1) - PP.offset : PP.to; this.trees.length;) this.trees.pop(), this.start.pop(), this.index.pop();
          this.trees.push(PP.tree), this.start.push(-PP.offset), this.index.push(0), this.nextStart = this.safeFrom
        } else this.nextStart = 1e9
      }
      nodeAt(PP) {
        if (PP < this.nextStart) return null;
        for (; this.fragment && this.safeTo <= PP;) this.nextFragment();
        if (!this.fragment) return null;
        for (;;) {
          let JP = this.trees.length - 1;
          if (JP < 0) return this.nextFragment(), null;
          let RP = this.trees[JP],
            fP = this.index[JP];
          if (fP == RP.children.length) {
            this.trees.pop(), this.start.pop(), this.index.pop();
            continue
          }
          let sP = RP.children[fP],
            SP = this.start[JP] + RP.positions[fP];
          if (SP > PP) return this.nextStart = SP, null;
          if (sP instanceof AP.z) {
            if (SP == PP) {
              if (SP < this.safeFrom) return null;
              let PP = SP + sP.length;
              if (PP <= this.safeTo) {
                let JP = sP.prop(AP.g.lookAhead);
                if (!JP || PP + JP < this.fragment.to) return sP
              }
            }
            this.index[JP]++, SP + sP.length >= Math.max(this.safeFrom, PP) && (this.trees.push(sP), this.start.push(SP), this.index.push(0))
          } else this.index[JP]++, this.nextStart = SP + sP.length
        }
      }
    }
    class DP {
      constructor(PP, JP) {
        this.stream = JP, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = PP.tokenizers.map((PP => new wP))
      }
      getActions(PP) {
        let JP = 0,
          RP = null,
          {
            parser: AP
          } = PP.p,
          {
            tokenizers: fP
          } = AP,
          sP = AP.stateSlot(PP.state, 3),
          SP = PP.curContext ? PP.curContext.hash : 0,
          GP = 0;
        for (let lP = 0; lP < fP.length; lP++) {
          if (0 == (1 << lP & sP)) continue;
          let AP = fP[lP],
            wP = this.tokens[lP];
          if ((!RP || AP.fallback) && ((AP.contextual || wP.start != PP.pos || wP.mask != sP || wP.context != SP) && (this.updateCachedToken(wP, AP, PP), wP.mask = sP, wP.context = SP), wP.lookAhead > wP.end + 25 && (GP = Math.max(wP.lookAhead, GP)), 0 != wP.value)) {
            let fP = JP;
            if (wP.extended > -1 && (JP = this.addActions(PP, wP.extended, wP.end, JP)), JP = this.addActions(PP, wP.value, wP.end, JP), !AP.extend && (RP = wP, JP > fP)) break
          }
        }
        for (; this.actions.length > JP;) this.actions.pop();
        return GP && PP.setLookAhead(GP), RP || PP.pos != this.stream.end || (RP = new wP, RP.value = PP.p.parser.eofTerm, RP.start = RP.end = PP.pos, JP = this.addActions(PP, RP.value, RP.end, JP)), this.mainToken = RP, this.actions
      }
      getMainToken(PP) {
        if (this.mainToken) return this.mainToken;
        let JP = new wP,
          {
            pos: RP,
            p: AP
          } = PP;
        return JP.start = RP, JP.end = Math.min(RP + 1, AP.stream.end), JP.value = RP == AP.stream.end ? AP.parser.eofTerm : 0, JP
      }
      updateCachedToken(PP, JP, RP) {
        let AP = this.stream.clipPos(RP.pos);
        if (JP.token(this.stream.reset(AP, PP), RP), PP.value > -1) {
          let {
            parser: JP
          } = RP.p;
          for (let AP = 0; AP < JP.specialized.length; AP++)
            if (JP.specialized[AP] == PP.value) {
              let fP = JP.specializers[AP](this.stream.read(PP.start, PP.end), RP);
              if (fP >= 0 && RP.p.parser.dialect.allows(fP >> 1)) {
                0 == (1 & fP) ? PP.value = fP >> 1 : PP.extended = fP >> 1;
                break
              }
            }
        } else PP.value = 0, PP.end = this.stream.clipPos(AP + 1)
      }
      putAction(PP, JP, RP, AP) {
        for (let fP = 0; fP < AP; fP += 3)
          if (this.actions[fP] == PP) return AP;
        return this.actions[AP++] = PP, this.actions[AP++] = JP, this.actions[AP++] = RP, AP
      }
      addActions(PP, JP, RP, AP) {
        let {
          state: fP
        } = PP, {
          parser: sP
        } = PP.p, {
          data: SP
        } = sP;
        for (let GP = 0; GP < 2; GP++)
          for (let PP = sP.stateSlot(fP, GP ? 2 : 1);; PP += 3) {
            if (65535 == SP[PP]) {
              if (1 != SP[PP + 1]) {
                0 == AP && 2 == SP[PP + 1] && (AP = this.putAction(WP(SP, PP + 2), JP, RP, AP));
                break
              }
              PP = WP(SP, PP + 2)
            }
            SP[PP] == JP && (AP = this.putAction(WP(SP, PP + 1), JP, RP, AP))
          }
        return AP
      }
    }
    class TP {
      constructor(PP, JP, RP, AP) {
        this.parser = PP, this.input = JP, this.Dp = AP, this.recovering = 0, this.nextStackID = 9812, this.minStackPos = 0, this.reused = [], this.stoppedAt = null, this.lastBigReductionStart = -1, this.lastBigReductionSize = 0, this.bigReductionCount = 0, this.stream = new gP(JP, AP), this.tokens = new DP(PP, this.stream), this.topTerm = PP.top[1];
        let {
          from: sP
        } = AP[0];
        this.stacks = [fP.start(this, PP.top[0], sP)], this.fragments = RP.length && this.stream.end - sP > 4 * PP.bufferLength ? new nP(RP, PP.nodeSet) : null
      }
      get parsedPos() {
        return this.minStackPos
      }
      advance() {
        let PP, JP, RP = this.stacks,
          AP = this.minStackPos,
          fP = this.stacks = [];
        if (this.bigReductionCount > 300 && 1 == RP.length) {
          let [PP] = RP;
          for (; PP.forceReduce() && PP.stack.length && PP.stack[PP.stack.length - 2] >= this.lastBigReductionStart;);
          this.bigReductionCount = this.lastBigReductionSize = 0
        }
        for (let sP = 0; sP < RP.length; sP++) {
          let SP = RP[sP];
          for (;;) {
            if (this.tokens.mainToken = null, SP.pos > AP) fP.push(SP);
            else {
              if (this.advanceStack(SP, fP, RP)) continue;
              {
                PP || (PP = [], JP = []), PP.push(SP);
                let RP = this.tokens.getMainToken(SP);
                JP.push(RP.value, RP.end)
              }
            }
            break
          }
        }
        if (!fP.length) {
          let JP = PP && function(PP) {
            let JP = null;
            for (let RP of PP) {
              let PP = RP.p.stoppedAt;
              (RP.pos == RP.p.stream.end || null != PP && RP.pos > PP) && RP.p.parser.stateFlag(RP.state, 2) && (!JP || JP.score < RP.score) && (JP = RP)
            }
            return JP
          }(PP);
          if (JP) return LP && console.log("Finish with " + this.stackID(JP)), this.stackToTree(JP);
          if (this.parser.strict) throw LP && PP && console.log("Stuck with token " + (this.tokens.mainToken ? this.parser.getName(this.tokens.mainToken.value) : "none")), new SyntaxError("No parse at " + AP);
          this.recovering || (this.recovering = 5)
        }
        if (this.recovering && PP) {
          let RP = null != this.stoppedAt && PP[0].pos > this.stoppedAt ? PP[0] : this.runRecovery(PP, JP, fP);
          if (RP) return LP && console.log("Force-finish " + this.stackID(RP)), this.stackToTree(RP.forceAll())
        }
        if (this.recovering) {
          let PP = 1 == this.recovering ? 1 : 3 * this.recovering;
          if (fP.length > PP)
            for (fP.sort(((PP, JP) => JP.score - PP.score)); fP.length > PP;) fP.pop();
          fP.some((PP => PP.reducePos > AP)) && this.recovering--
        } else if (fP.length > 1) {
          PP: for (let PP = 0; PP < fP.length - 1; PP++) {
            let JP = fP[PP];
            for (let RP = PP + 1; RP < fP.length; RP++) {
              let AP = fP[RP];
              if (JP.sameState(AP) || JP.buffer.length > 500 && AP.buffer.length > 500) {
                if (!((JP.score - AP.score || JP.buffer.length - AP.buffer.length) > 0)) {
                  fP.splice(PP--, 1);
                  continue PP
                }
                fP.splice(RP--, 1)
              }
            }
          }
          fP.length > 12 && (fP.sort(((PP, JP) => JP.score - PP.score)), fP.splice(12, fP.length - 12))
        }
        this.minStackPos = fP[0].pos;
        for (let sP = 1; sP < fP.length; sP++) fP[sP].pos < this.minStackPos && (this.minStackPos = fP[sP].pos);
        return null
      }
      stopAt(PP) {
        if (null != this.stoppedAt && this.stoppedAt < PP) throw new RangeError("Can't move stoppedAt forward");
        this.stoppedAt = PP
      }
      advanceStack(PP, JP, RP) {
        let fP = PP.pos,
          {
            parser: sP
          } = this,
          SP = LP ? this.stackID(PP) + " -> " : "";
        if (null != this.stoppedAt && fP > this.stoppedAt) return PP.forceReduce() ? PP : null;
        if (this.fragments) {
          let JP = PP.curContext && PP.curContext.tracker.strict,
            RP = JP ? PP.curContext.hash : 0;
          for (let GP = this.fragments.nodeAt(fP); GP;) {
            let fP = this.parser.nodeSet.types[GP.type.id] == GP.type ? sP.getGoto(PP.state, GP.type.id) : -1;
            if (fP > -1 && GP.length && (!JP || (GP.prop(AP.g.contextHash) || 0) == RP)) return PP.useNode(GP, fP), LP && console.log(SP + this.stackID(PP) + ` (via reuse of ${sP.getName(GP.type.id)})`), !0;
            if (!(GP instanceof AP.z) || 0 == GP.children.length || GP.positions[0] > 0) break;
            let lP = GP.children[0];
            if (!(lP instanceof AP.z && 0 == GP.positions[0])) break;
            GP = lP
          }
        }
        let GP = sP.stateSlot(PP.state, 4);
        if (GP > 0) return PP.reduce(GP), LP && console.log(SP + this.stackID(PP) + ` (via always-reduce ${sP.getName(65535&GP)})`), !0;
        if (PP.stack.length >= 8400)
          for (; PP.stack.length > 6e3 && PP.forceReduce(););
        let lP = this.tokens.getActions(PP);
        for (let AP = 0; AP < lP.length;) {
          let GP = lP[AP++],
            wP = lP[AP++],
            IP = lP[AP++],
            gP = AP == lP.length || !RP,
            jP = gP ? PP : PP.split(),
            vP = this.tokens.mainToken;
          if (jP.apply(GP, wP, vP ? vP.start : jP.pos, IP), LP && console.log(SP + this.stackID(jP) + ` (via ${0==(65536&GP)?"shift":`reduce of ${sP.getName(65535&GP)}`} for ${sP.getName(wP)} @ ${fP}${jP==PP?"":", split"})`), gP) return !0;
          jP.pos > fP ? JP.push(jP) : RP.push(jP)
        }
        return !1
      }
      advanceFully(PP, JP) {
        let RP = PP.pos;
        for (;;) {
          if (!this.advanceStack(PP, null, null)) return !1;
          if (PP.pos > RP) return hP(PP, JP), !0
        }
      }
      runRecovery(PP, JP, RP) {
        let AP = null,
          fP = !1;
        for (let sP = 0; sP < PP.length; sP++) {
          let SP = PP[sP],
            GP = JP[sP << 1],
            lP = JP[1 + (sP << 1)],
            wP = LP ? this.stackID(SP) + " -> " : "";
          if (SP.deadEnd) {
            if (fP) continue;
            if (fP = !0, SP.restart(), LP && console.log(wP + this.stackID(SP) + " (restarted)"), this.advanceFully(SP, RP)) continue
          }
          let IP = SP.split(),
            gP = wP;
          for (let PP = 0; PP < 10 && IP.forceReduce(); PP++) {
            if (LP && console.log(gP + this.stackID(IP) + " (via force-reduce)"), this.advanceFully(IP, RP)) break;
            LP && (gP = this.stackID(IP) + " -> ")
          }
          for (let PP of SP.recoverByInsert(GP)) LP && console.log(wP + this.stackID(PP) + " (via recover-insert)"), this.advanceFully(PP, RP);
          this.stream.end > SP.pos ? (lP == SP.pos && (lP++, GP = 0), SP.recoverByDelete(GP, lP), LP && console.log(wP + this.stackID(SP) + ` (via recover-delete ${this.parser.getName(GP)})`), hP(SP, RP)) : (!AP || AP.score < IP.score) && (AP = IP)
        }
        return AP
      }
      stackToTree(PP) {
        return PP.close(), AP.z.build({
          buffer: GP.create(PP),
          nodeSet: this.parser.nodeSet,
          topID: this.topTerm,
          maxBufferLength: this.parser.bufferLength,
          reused: this.reused,
          start: this.Dp[0].from,
          length: PP.pos - this.Dp[0].from,
          minRepeatType: this.parser.minRepeatTerm
        })
      }
      stackID(PP) {
        let JP = (HP || (HP = new WeakMap)).get(PP);
        return JP || HP.set(PP, JP = String.fromCodePoint(this.nextStackID++)), JP + PP
      }
    }

    function hP(PP, JP) {
      for (let RP = 0; RP < JP.length; RP++) {
        let AP = JP[RP];
        if (AP.pos == PP.pos && AP.sameState(PP)) return void(JP[RP].score < PP.score && (JP[RP] = PP))
      }
      JP.push(PP)
    }
    class aP {
      constructor(PP, JP, RP) {
        this.source = PP, this.flags = JP, this.disabled = RP
      }
      allows(PP) {
        return !this.disabled || 0 == this.disabled[PP]
      }
    }
    const YP = PP => PP;
    class iP extends AP.t {
      constructor(PP) {
        if (super(), this.wrappers = [], 14 != PP.version) throw new RangeError(`Parser version (${PP.version}) doesn't match runtime version (14)`);
        let JP = PP.nodeNames.split(" ");
        this.minRepeatTerm = JP.length;
        for (let AP = 0; AP < PP.repeatNodeCount; AP++) JP.push("");
        let RP = Object.keys(PP.topRules).map((JP => PP.topRules[JP][1])),
          fP = [];
        for (let AP = 0; AP < JP.length; AP++) fP.push([]);

        function sP(PP, JP, RP) {
          fP[PP].push([JP, JP.deserialize(String(RP))])
        }
        if (PP.nodeProps)
          for (let GP of PP.nodeProps) {
            let PP = GP[0];
            "string" == typeof PP && (PP = AP.g[PP]);
            for (let JP = 1; JP < GP.length;) {
              let RP = GP[JP++];
              if (RP >= 0) sP(RP, PP, GP[JP++]);
              else {
                let AP = GP[JP + -RP];
                for (let fP = -RP; fP > 0; fP--) sP(GP[JP++], PP, AP);
                JP++
              }
            }
          }
        this.nodeSet = new AP.k(JP.map(((JP, sP) => AP.n.define({
          name: sP >= this.minRepeatTerm ? void 0 : JP,
          id: sP,
          props: fP[sP],
          top: RP.indexOf(sP) > -1,
          error: 0 == sP,
          skipped: PP.skippedNodes && PP.skippedNodes.indexOf(sP) > -1
        })))), PP.propSources && (this.nodeSet = this.nodeSet.extend(...PP.propSources)), this.strict = !1, this.bufferLength = AP.b;
        let SP = lP(PP.tokenData);
        this.context = PP.context, this.specializerSpecs = PP.specialized || [], this.specialized = new Uint16Array(this.specializerSpecs.length);
        for (let AP = 0; AP < this.specializerSpecs.length; AP++) this.specialized[AP] = this.specializerSpecs[AP].term;
        this.specializers = this.specializerSpecs.map(mP), this.states = lP(PP.states, Uint32Array), this.data = lP(PP.stateData), this.goto = lP(PP.goto), this.maxTerm = PP.maxTerm, this.tokenizers = PP.tokenizers.map((PP => "number" == typeof PP ? new jP(SP, PP) : PP)), this.topRules = PP.topRules, this.dialects = PP.dialects || {}, this.dynamicPrecedences = PP.dynamicPrecedences || null, this.tokenPrecTable = PP.tokenPrec, this.termNames = PP.termNames || null, this.maxNode = this.nodeSet.types.length - 1, this.dialect = this.parseDialect(), this.top = this.topRules[Object.keys(this.topRules)[0]]
      }
      createParse(PP, JP, RP) {
        let AP = new TP(this, PP, JP, RP);
        for (let fP of this.wrappers) AP = fP(AP, PP, JP, RP);
        return AP
      }
      getGoto(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          AP = this.goto;
        if (JP >= AP[0]) return -1;
        for (let fP = AP[JP + 1];;) {
          let JP = AP[fP++],
            sP = 1 & JP,
            SP = AP[fP++];
          if (sP && RP) return SP;
          for (let RP = fP + (JP >> 1); fP < RP; fP++)
            if (AP[fP] == PP) return SP;
          if (sP) return -1
        }
      }
      hasAction(PP, JP) {
        let RP = this.data;
        for (let AP = 0; AP < 2; AP++)
          for (let fP, sP = this.stateSlot(PP, AP ? 2 : 1);; sP += 3) {
            if (65535 == (fP = RP[sP])) {
              if (1 != RP[sP + 1]) {
                if (2 == RP[sP + 1]) return WP(RP, sP + 2);
                break
              }
              fP = RP[sP = WP(RP, sP + 2)]
            }
            if (fP == JP || 0 == fP) return WP(RP, sP + 1)
          }
        return 0
      }
      stateSlot(PP, JP) {
        return this.states[6 * PP + JP]
      }
      stateFlag(PP, JP) {
        return (this.stateSlot(PP, 0) & JP) > 0
      }
      validAction(PP, JP) {
        return !!this.allActions(PP, (PP => PP == JP || null))
      }
      allActions(PP, JP) {
        let RP = this.stateSlot(PP, 4),
          AP = RP ? JP(RP) : void 0;
        for (let fP = this.stateSlot(PP, 1); null == AP; fP += 3) {
          if (65535 == this.data[fP]) {
            if (1 != this.data[fP + 1]) break;
            fP = WP(this.data, fP + 2)
          }
          AP = JP(WP(this.data, fP + 1))
        }
        return AP
      }
      nextStates(PP) {
        let JP = [];
        for (let RP = this.stateSlot(PP, 1);; RP += 3) {
          if (65535 == this.data[RP]) {
            if (1 != this.data[RP + 1]) break;
            RP = WP(this.data, RP + 2)
          }
          if (0 == (1 & this.data[RP + 2])) {
            let PP = this.data[RP + 1];
            JP.some(((JP, RP) => 1 & RP && JP == PP)) || JP.push(this.data[RP], PP)
          }
        }
        return JP
      }
      configure(PP) {
        let JP = Object.assign(Object.create(iP.prototype), this);
        if (PP.props && (JP.nodeSet = this.nodeSet.extend(...PP.props)), PP.top) {
          let RP = this.topRules[PP.top];
          if (!RP) throw new RangeError(`Invalid top rule name ${PP.top}`);
          JP.top = RP
        }
        return PP.tokenizers && (JP.tokenizers = this.tokenizers.map((JP => {
          let RP = PP.tokenizers.find((PP => PP.from == JP));
          return RP ? RP.to : JP
        }))), PP.specializers && (JP.specializers = this.specializers.slice(), JP.specializerSpecs = this.specializerSpecs.map(((RP, AP) => {
          let fP = PP.specializers.find((PP => PP.from == RP.external));
          if (!fP) return RP;
          let sP = Object.assign(Object.assign({}, RP), {
            external: fP.to
          });
          return JP.specializers[AP] = mP(sP), sP
        }))), PP.contextTracker && (JP.context = PP.contextTracker), PP.dialect && (JP.dialect = this.parseDialect(PP.dialect)), null != PP.strict && (JP.strict = PP.strict), PP.wrap && (JP.wrappers = JP.wrappers.concat(PP.wrap)), null != PP.bufferLength && (JP.bufferLength = PP.bufferLength), JP
      }
      hasWrappers() {
        return this.wrappers.length > 0
      }
      getName(PP) {
        return this.termNames ? this.termNames[PP] : String(PP <= this.maxNode && this.nodeSet.types[PP].name || PP)
      }
      get eofTerm() {
        return this.maxNode + 1
      }
      get topNode() {
        return this.nodeSet.types[this.top[1]]
      }
      dynamicPrecedence(PP) {
        let JP = this.dynamicPrecedences;
        return null == JP ? 0 : JP[PP] || 0
      }
      parseDialect(PP) {
        let JP = Object.keys(this.dialects),
          RP = JP.map((() => !1));
        if (PP)
          for (let fP of PP.split(" ")) {
            let PP = JP.indexOf(fP);
            PP >= 0 && (RP[PP] = !0)
          }
        let AP = null;
        for (let fP = 0; fP < JP.length; fP++)
          if (!RP[fP])
            for (let PP, RP = this.dialects[JP[fP]]; 65535 != (PP = this.data[RP++]);)(AP || (AP = new Uint8Array(this.maxTerm + 1)))[PP] = 1;
        return new aP(PP, RP, AP)
      }
      static deserialize(PP) {
        return new iP(PP)
      }
    }

    function WP(PP, JP) {
      return PP[JP] | PP[JP + 1] << 16
    }

    function mP(PP) {
      if (PP.external) {
        let JP = PP.extend ? 1 : 0;
        return (RP, AP) => PP.external(RP, AP) << 1 | JP
      }
      return PP.get
    }
    var OP = RP(57256);
    const rP = [9, 10, 11, 12, 13, 32, 133, 160, 5760, 8192, 8193, 8194, 8195, 8196, 8197, 8198, 8199, 8200, 8201, 8202, 8232, 8233, 8239, 8287, 12288],
      XP = new class {
        constructor(PP) {
          this.start = PP.start, this.shift = PP.shift || YP, this.reduce = PP.reduce || YP, this.reuse = PP.reuse || YP, this.hash = PP.hash || (() => 0), this.strict = !1 !== PP.strict
        }
      }({
        start: !1,
        shift: (PP, JP) => 5 == JP || 6 == JP || 320 == JP ? PP : 321 == JP,
        strict: !1
      }),
      oP = new yP(((PP, JP) => {
        let {
          next: RP
        } = PP;
        (125 == RP || -1 == RP || JP.context) && PP.acceptToken(318)
      }), {
        contextual: !0,
        fallback: !0
      }),
      NP = new yP(((PP, JP) => {
        let RP, {
          next: AP
        } = PP;
        rP.indexOf(AP) > -1 || (47 != AP || 47 != (RP = PP.peek(1)) && 42 != RP) && (125 == AP || 59 == AP || -1 == AP || JP.context || PP.acceptToken(316))
      }), {
        contextual: !0
      }),
      cP = new yP(((PP, JP) => {
        91 != PP.next || JP.context || PP.acceptToken(317)
      }), {
        contextual: !0
      }),
      FP = new yP(((PP, JP) => {
        let {
          next: RP
        } = PP;
        if (43 == RP || 45 == RP) {
          if (PP.advance(), RP == PP.next) {
            PP.advance();
            let RP = !JP.context && JP.canShift(1);
            PP.acceptToken(RP ? 1 : 2)
          }
        } else 63 == RP && 46 == PP.peek(1) && (PP.advance(), PP.advance(), (PP.next < 48 || PP.next > 57) && PP.acceptToken(3))
      }), {
        contextual: !0
      });

    function kP(PP, JP) {
      return PP >= 65 && PP <= 90 || PP >= 97 && PP <= 122 || 95 == PP || PP >= 192 || !JP && PP >= 48 && PP <= 57
    }
    const qP = new yP(((PP, JP) => {
        if (60 != PP.next || !JP.dialectEnabled(0)) return;
        if (PP.advance(), 47 == PP.next) return;
        let RP = 0;
        for (; rP.indexOf(PP.next) > -1;) PP.advance(), RP++;
        if (kP(PP.next, !0)) {
          for (PP.advance(), RP++; kP(PP.next, !1);) PP.advance(), RP++;
          for (; rP.indexOf(PP.next) > -1;) PP.advance(), RP++;
          if (44 == PP.next) return;
          for (let JP = 0;; JP++) {
            if (7 == JP) {
              if (!kP(PP.next, !0)) return;
              break
            }
            if (PP.next != "extends".charCodeAt(JP)) break;
            PP.advance(), RP++
          }
        }
        PP.acceptToken(4, -RP)
      })),
      eP = (0, OP.e)({
        "get set async static": OP.k.modifier,
        "for while do if else switch try catch finally return throw break continue default case defer": OP.k.controlKeyword,
        "in of await yield void typeof delete instanceof as satisfies": OP.k.operatorKeyword,
        "let var const using function class extends": OP.k.definitionKeyword,
        "import export from": OP.k.moduleKeyword,
        "with debugger new": OP.k.keyword,
        TemplateString: OP.k.special(OP.k.string),
        super: OP.k.atom,
        BooleanLiteral: OP.k.bool,
        this: OP.k.self,
        null: OP.k.null,
        Star: OP.k.modifier,
        VariableName: OP.k.variableName,
        "CallExpression/VariableName TaggedTemplateExpression/VariableName": OP.k.function(OP.k.variableName),
        VariableDefinition: OP.k.definition(OP.k.variableName),
        Label: OP.k.labelName,
        PropertyName: OP.k.propertyName,
        PrivatePropertyName: OP.k.special(OP.k.propertyName),
        "CallExpression/MemberExpression/PropertyName": OP.k.function(OP.k.propertyName),
        "FunctionDeclaration/VariableDefinition": OP.k.function(OP.k.definition(OP.k.variableName)),
        "ClassDeclaration/VariableDefinition": OP.k.definition(OP.k.className),
        "NewExpression/VariableName": OP.k.className,
        PropertyDefinition: OP.k.definition(OP.k.propertyName),
        PrivatePropertyDefinition: OP.k.definition(OP.k.special(OP.k.propertyName)),
        UpdateOp: OP.k.updateOperator,
        "LineComment Hashbang": OP.k.lineComment,
        BlockComment: OP.k.blockComment,
        Number: OP.k.number,
        String: OP.k.string,
        Escape: OP.k.escape,
        ArithOp: OP.k.arithmeticOperator,
        LogicOp: OP.k.logicOperator,
        BitOp: OP.k.bitwiseOperator,
        CompareOp: OP.k.compareOperator,
        RegExp: OP.k.regexp,
        Equals: OP.k.definitionOperator,
        Arrow: OP.k.function(OP.k.punctuation),
        ": Spread": OP.k.punctuation,
        "( )": OP.k.paren,
        "[ ]": OP.k.squareBracket,
        "{ }": OP.k.brace,
        "InterpolationStart InterpolationEnd": OP.k.special(OP.k.brace),
        ".": OP.k.derefOperator,
        ", ;": OP.k.separator,
        "@": OP.k.meta,
        TypeName: OP.k.typeName,
        TypeDefinition: OP.k.definition(OP.k.typeName),
        "type enum interface implements namespace module declare": OP.k.definitionKeyword,
        "abstract global Privacy readonly override": OP.k.modifier,
        "is keyof unique infer asserts": OP.k.operatorKeyword,
        JSXAttributeValue: OP.k.attributeValue,
        JSXText: OP.k.content,
        "JSXStartTag JSXStartCloseTag JSXSelfCloseEndTag JSXEndTag": OP.k.angleBracket,
        "JSXIdentifier JSXNameSpacedName": OP.k.tagName,
        "JSXAttribute/JSXIdentifier JSXAttribute/JSXNameSpacedName": OP.k.attributeName,
        "JSXBuiltin/JSXIdentifier": OP.k.standard(OP.k.tagName)
      }),
      dP = {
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
      KP = {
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
      BP = {
        __proto__: null,
        "<": 193
      },
      QP = iP.deserialize({
        version: 14,
        states: "$F|Q%TQlOOO%[QlOOO'_QpOOP(lO`OOO*zQ!0MxO'#CiO+RO#tO'#CjO+aO&jO'#CjO+oO#@ItO'#DaO.QQlO'#DgO.bQlO'#DrO%[QlO'#DzO0fQlO'#ESOOQ!0Lf'#E['#E[O1PQ`O'#EXOOQO'#Ep'#EpOOQO'#Il'#IlO1XQ`O'#GsO1dQ`O'#EoO1iQ`O'#EoO3hQ!0MxO'#JrO6[Q!0MxO'#JsO6uQ`O'#F]O6zQ,UO'#FtOOQ!0Lf'#Ff'#FfO7VO7dO'#FfO9XQMhO'#F|O9`Q`O'#F{OOQ!0Lf'#Js'#JsOOQ!0Lb'#Jr'#JrO9eQ`O'#GwOOQ['#K_'#K_O9pQ`O'#IYO9uQ!0LrO'#IZOOQ['#J`'#J`OOQ['#I_'#I_Q`QlOOQ`QlOOO9}Q!L^O'#DvO:UQlO'#EOO:]QlO'#EQO9kQ`O'#GsO:dQMhO'#CoO:rQ`O'#EnO:}Q`O'#EyO;hQMhO'#FeO;xQ`O'#GsOOQO'#K`'#K`O;}Q`O'#K`O<]Q`O'#G{O<]Q`O'#G|O<]Q`O'#HOO9kQ`O'#HRO=SQ`O'#HUO>kQ`O'#CeO>{Q`O'#HcO?TQ`O'#HiO?TQ`O'#HkO`QlO'#HmO?TQ`O'#HoO?TQ`O'#HrO?YQ`O'#HxO?_Q!0LsO'#IOO%[QlO'#IQO?jQ!0LsO'#ISO?uQ!0LsO'#IUO9uQ!0LrO'#IWO@QQ!0MxO'#CiOASQpO'#DlQOQ`OOO%[QlO'#EQOAjQ`O'#ETO:dQMhO'#EnOAuQ`O'#EnOBQQ!bO'#FeOOQ['#Cg'#CgOOQ!0Lb'#Dq'#DqOOQ!0Lb'#Jv'#JvO%[QlO'#JvOOQO'#Jy'#JyOOQO'#Ih'#IhOCQQpO'#EgOOQ!0Lb'#Ef'#EfOOQ!0Lb'#J}'#J}OC|Q!0MSO'#EgODWQpO'#EWOOQO'#Jx'#JxODlQpO'#JyOEyQpO'#EWODWQpO'#EgPFWO&2DjO'#CbPOOO)CD})CD}OOOO'#I`'#I`OFcO#tO,59UOOQ!0Lh,59U,59UOOOO'#Ia'#IaOFqO&jO,59UOGPQ!L^O'#DcOOOO'#Ic'#IcOGWO#@ItO,59{OOQ!0Lf,59{,59{OGfQlO'#IdOGyQ`O'#JtOIxQ!fO'#JtO+}QlO'#JtOJPQ`O,5:ROJgQ`O'#EpOJtQ`O'#KTOKPQ`O'#KSOKPQ`O'#KSOKXQ`O,5;^OK^Q`O'#KROOQ!0Ln,5:^,5:^OKeQlO,5:^OMcQ!0MxO,5:fONSQ`O,5:nONmQ!0LrO'#KQONtQ`O'#KPO9eQ`O'#KPO! YQ`O'#KPO! bQ`O,5;]O! gQ`O'#KPO!#lQ!fO'#JsOOQ!0Lh'#Ci'#CiO%[QlO'#ESO!$[Q!fO,5:sOOQS'#Jz'#JzOOQO-E<j-E<jO9kQ`O,5=_O!$rQ`O,5=_O!$wQlO,5;ZO!&zQMhO'#EkO!(eQ`O,5;ZO!(jQlO'#DyO!(tQpO,5;dO!(|QpO,5;dO%[QlO,5;dOOQ['#FT'#FTOOQ['#FV'#FVO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eOOQ['#FZ'#FZO!)[QlO,5;tOOQ!0Lf,5;y,5;yOOQ!0Lf,5;z,5;zOOQ!0Lf,5;|,5;|O%[QlO'#IpO!+_Q!0LrO,5<iO%[QlO,5;eO!&zQMhO,5;eO!+|QMhO,5;eO!-nQMhO'#E^O%[QlO,5;wOOQ!0Lf,5;{,5;{O!-uQ,UO'#FjO!.rQ,UO'#KXO!.^Q,UO'#KXO!.yQ,UO'#KXOOQO'#KX'#KXO!/_Q,UO,5<SOOOW,5<`,5<`O!/pQlO'#FvOOOW'#Io'#IoO7VO7dO,5<QO!/wQ,UO'#FxOOQ!0Lf,5<Q,5<QO!0hQ$IUO'#CyOOQ!0Lh'#C}'#C}O!0{O#@ItO'#DRO!1iQMjO,5<eO!1pQ`O,5<hO!3YQ(CWO'#GXO!3jQ`O'#GYO!3oQ`O'#GYO!5_Q(CWO'#G^O!6dQpO'#GbOOQO'#Gn'#GnO!,TQMhO'#GmOOQO'#Gp'#GpO!,TQMhO'#GoO!7VQ$IUO'#JlOOQ!0Lh'#Jl'#JlO!7aQ`O'#JkO!7oQ`O'#JjO!7wQ`O'#CuOOQ!0Lh'#C{'#C{O!8YQ`O'#C}OOQ!0Lh'#DV'#DVOOQ!0Lh'#DX'#DXO!8_Q`O,5<eO1SQ`O'#DZO!,TQMhO'#GPO!,TQMhO'#GRO!8gQ`O'#GTO!8lQ`O'#GUO!3oQ`O'#G[O!,TQMhO'#GaO<]Q`O'#JkO!8qQ`O'#EqO!9`Q`O,5<gOOQ!0Lb'#Cr'#CrO!9hQ`O'#ErO!:bQpO'#EsOOQ!0Lb'#KR'#KRO!:iQ!0LrO'#KaO9uQ!0LrO,5=cO`QlO,5>tOOQ['#Jh'#JhOOQ[,5>u,5>uOOQ[-E<]-E<]O!<hQ!0MxO,5:bO!:]QpO,5:`O!?RQ!0MxO,5:jO%[QlO,5:jO!AiQ!0MxO,5:lOOQO,5@z,5@zO!BYQMhO,5=_O!BhQ!0LrO'#JiO9`Q`O'#JiO!ByQ!0LrO,59ZO!CUQpO,59ZO!C^QMhO,59ZO:dQMhO,59ZO!CiQ`O,5;ZO!CqQ`O'#HbO!DVQ`O'#KdO%[QlO,5;}O!:]QpO,5<PO!D_Q`O,5=zO!DdQ`O,5=zO!DiQ`O,5=zO!DwQ`O,5=zO9uQ!0LrO,5=zO<]Q`O,5=jOOQO'#Cy'#CyO!EOQpO,5=gO!EWQMhO,5=hO!EcQ`O,5=jO!EhQ!bO,5=mO!EpQ`O'#K`O?YQ`O'#HWO9kQ`O'#HYO!EuQ`O'#HYO:dQMhO'#H[O!EzQ`O'#H[OOQ[,5=p,5=pO!FPQ`O'#H]O!FbQ`O'#CoO!FgQ`O,59PO!FqQ`O,59PO!HvQlO,59POOQ[,59P,59PO!IWQ!0LrO,59PO%[QlO,59PO!KcQlO'#HeOOQ['#Hf'#HfOOQ['#Hg'#HgO`QlO,5=}O!KyQ`O,5=}O`QlO,5>TO`QlO,5>VO!LOQ`O,5>XO`QlO,5>ZO!LTQ`O,5>^O!LYQlO,5>dOOQ[,5>j,5>jO%[QlO,5>jO9uQ!0LrO,5>lOOQ[,5>n,5>nO#!dQ`O,5>nOOQ[,5>p,5>pO#!dQ`O,5>pOOQ[,5>r,5>rO##QQpO'#D_O%[QlO'#JvO##sQpO'#JvO##}QpO'#DmO#$`QpO'#DmO#&qQlO'#DmO#&xQ`O'#JuO#'QQ`O,5:WO#'VQ`O'#EtO#'eQ`O'#KUO#'mQ`O,5;_O#'rQpO'#DmO#(PQpO'#EVOOQ!0Lf,5:o,5:oO%[QlO,5:oO#(WQ`O,5:oO?YQ`O,5;YO!CUQpO,5;YO!C^QMhO,5;YO:dQMhO,5;YO#(`Q`O,5@bO#(eQ07dO,5:sOOQO-E<f-E<fO#)kQ!0MSO,5;RODWQpO,5:rO#)uQpO,5:rODWQpO,5;RO!ByQ!0LrO,5:rOOQ!0Lb'#Ej'#EjOOQO,5;R,5;RO%[QlO,5;RO#*SQ!0LrO,5;RO#*_Q!0LrO,5;RO!CUQpO,5:rOOQO,5;X,5;XO#*mQ!0LrO,5;RPOOO'#I^'#I^P#+RO&2DjO,58|POOO,58|,58|OOOO-E<^-E<^OOQ!0Lh1G.p1G.pOOOO-E<_-E<_OOOO,59},59}O#+^Q!bO,59}OOOO-E<a-E<aOOQ!0Lf1G/g1G/gO#+cQ!fO,5?OO+}QlO,5?OOOQO,5?U,5?UO#+mQlO'#IdOOQO-E<b-E<bO#+zQ`O,5@`O#,SQ!fO,5@`O#,ZQ`O,5@nOOQ!0Lf1G/m1G/mO%[QlO,5@oO#,cQ`O'#IjOOQO-E<h-E<hO#,ZQ`O,5@nOOQ!0Lb1G0x1G0xOOQ!0Ln1G/x1G/xOOQ!0Ln1G0Y1G0YO%[QlO,5@lO#,wQ!0LrO,5@lO#-YQ!0LrO,5@lO#-aQ`O,5@kO9eQ`O,5@kO#-iQ`O,5@kO#-wQ`O'#ImO#-aQ`O,5@kOOQ!0Lb1G0w1G0wO!(tQpO,5:uO!)PQpO,5:uOOQS,5:w,5:wO#.iQdO,5:wO#.qQMhO1G2yO9kQ`O1G2yOOQ!0Lf1G0u1G0uO#/PQ!0MxO1G0uO#0UQ!0MvO,5;VOOQ!0Lh'#GW'#GWO#0rQ!0MzO'#JlO!$wQlO1G0uO#2}Q!fO'#JwO%[QlO'#JwO#3XQ`O,5:eOOQ!0Lh'#D_'#D_OOQ!0Lf1G1O1G1OO%[QlO1G1OOOQ!0Lf1G1f1G1fO#3^Q`O1G1OO#5rQ!0MxO1G1PO#5yQ!0MxO1G1PO#8aQ!0MxO1G1PO#8hQ!0MxO1G1PO#;OQ!0MxO1G1PO#=fQ!0MxO1G1PO#=mQ!0MxO1G1PO#=tQ!0MxO1G1PO#@[Q!0MxO1G1PO#@cQ!0MxO1G1PO#BpQ?MtO'#CiO#DkQ?MtO1G1`O#DrQ?MtO'#JsO#EVQ!0MxO,5?[OOQ!0Lb-E<n-E<nO#GdQ!0MxO1G1PO#HaQ!0MzO1G1POOQ!0Lf1G1P1G1PO#IdQMjO'#J|O#InQ`O,5:xO#IsQ!0MxO1G1cO#JgQ,UO,5<WO#JoQ,UO,5<XO#JwQ,UO'#FoO#K`Q`O'#FnOOQO'#KY'#KYOOQO'#In'#InO#KeQ,UO1G1nOOQ!0Lf1G1n1G1nOOOW1G1y1G1yO#KvQ?MtO'#JrO#LQQ`O,5<bO!)[QlO,5<bOOOW-E<m-E<mOOQ!0Lf1G1l1G1lO#LVQpO'#KXOOQ!0Lf,5<d,5<dO#L_QpO,5<dO#LdQMhO'#DTOOOO'#Ib'#IbO#LkO#@ItO,59mOOQ!0Lh,59m,59mO%[QlO1G2PO!8lQ`O'#IrO#LvQ`O,5<zOOQ!0Lh,5<w,5<wO!,TQMhO'#IuO#MdQMjO,5=XO!,TQMhO'#IwO#NVQMjO,5=ZO!&zQMhO,5=]OOQO1G2S1G2SO#NaQ!dO'#CrO#NtQ(CWO'#ErO$ |QpO'#GbO$!dQ!dO,5<sO$!kQ`O'#K[O9eQ`O'#K[O$!yQ`O,5<uO$#aQ!dO'#C{O!,TQMhO,5<tO$#kQ`O'#GZO$$PQ`O,5<tO$$UQ!dO'#GWO$$cQ!dO'#K]O$$mQ`O'#K]O!&zQMhO'#K]O$$rQ`O,5<xO$$wQlO'#JvO$%RQpO'#GcO#$`QpO'#GcO$%dQ`O'#GgO!3oQ`O'#GkO$%iQ!0LrO'#ItO$%tQpO,5<|OOQ!0Lp,5<|,5<|O$%{QpO'#GcO$&YQpO'#GdO$&kQpO'#GdO$&pQMjO,5=XO$'QQMjO,5=ZOOQ!0Lh,5=^,5=^O!,TQMhO,5@VO!,TQMhO,5@VO$'bQ`O'#IyO$'vQ`O,5@UO$(OQ`O,59aOOQ!0Lh,59i,59iO$(TQ`O,5@VO$)TQ$IYO,59uOOQ!0Lh'#Jp'#JpO$)vQMjO,5<kO$*iQMjO,5<mO@zQ`O,5<oOOQ!0Lh,5<p,5<pO$*sQ`O,5<vO$*xQMjO,5<{O$+YQ`O'#KPO!$wQlO1G2RO$+_Q`O1G2RO9eQ`O'#KSO9eQ`O'#EtO%[QlO'#EtO9eQ`O'#I{O$+dQ!0LrO,5@{OOQ[1G2}1G2}OOQ[1G4`1G4`OOQ!0Lf1G/|1G/|OOQ!0Lf1G/z1G/zO$-fQ!0MxO1G0UOOQ[1G2y1G2yO!&zQMhO1G2yO%[QlO1G2yO#.tQ`O1G2yO$/jQMhO'#EkOOQ!0Lb,5@T,5@TO$/wQ!0LrO,5@TOOQ[1G.u1G.uO!ByQ!0LrO1G.uO!CUQpO1G.uO!C^QMhO1G.uO$0YQ`O1G0uO$0_Q`O'#CiO$0jQ`O'#KeO$0rQ`O,5=|O$0wQ`O'#KeO$0|Q`O'#KeO$1[Q`O'#JRO$1jQ`O,5AOO$1rQ!fO1G1iOOQ!0Lf1G1k1G1kO9kQ`O1G3fO@zQ`O1G3fO$1yQ`O1G3fO$2OQ`O1G3fO!DiQ`O1G3fO9uQ!0LrO1G3fOOQ[1G3f1G3fO!EcQ`O1G3UO!&zQMhO1G3RO$2TQ`O1G3ROOQ[1G3S1G3SO!&zQMhO1G3SO$2YQ`O1G3SO$2bQpO'#HQOOQ[1G3U1G3UO!6_QpO'#I}O!EhQ!bO1G3XOOQ[1G3X1G3XOOQ[,5=r,5=rO$2jQMhO,5=tO9kQ`O,5=tO$%dQ`O,5=vO9`Q`O,5=vO!CUQpO,5=vO!C^QMhO,5=vO:dQMhO,5=vO$2xQ`O'#KcO$3TQ`O,5=wOOQ[1G.k1G.kO$3YQ!0LrO1G.kO@zQ`O1G.kO$3eQ`O1G.kO9uQ!0LrO1G.kO$5mQ!fO,5AQO$5zQ`O,5AQO9eQ`O,5AQO$6VQlO,5>PO$6^Q`O,5>POOQ[1G3i1G3iO`QlO1G3iOOQ[1G3o1G3oOOQ[1G3q1G3qO?TQ`O1G3sO$6cQlO1G3uO$:gQlO'#HtOOQ[1G3x1G3xO$:tQ`O'#HzO?YQ`O'#H|OOQ[1G4O1G4OO$:|QlO1G4OO9uQ!0LrO1G4UOOQ[1G4W1G4WOOQ!0Lb'#G_'#G_O9uQ!0LrO1G4YO9uQ!0LrO1G4[O$?TQ`O,5@bO!)[QlO,5;`O9eQ`O,5;`O?YQ`O,5:XO!)[QlO,5:XO!CUQpO,5:XO$?YQ?MtO,5:XOOQO,5;`,5;`O$?dQpO'#IeO$?zQ`O,5@aOOQ!0Lf1G/r1G/rO$@SQpO'#IkO$@^Q`O,5@pOOQ!0Lb1G0y1G0yO#$`QpO,5:XOOQO'#Ig'#IgO$@fQpO,5:qOOQ!0Ln,5:q,5:qO#(ZQ`O1G0ZOOQ!0Lf1G0Z1G0ZO%[QlO1G0ZOOQ!0Lf1G0t1G0tO?YQ`O1G0tO!CUQpO1G0tO!C^QMhO1G0tOOQ!0Lb1G5|1G5|O!ByQ!0LrO1G0^OOQO1G0m1G0mO%[QlO1G0mO$@mQ!0LrO1G0mO$@xQ!0LrO1G0mO!CUQpO1G0^ODWQpO1G0^O$AWQ!0LrO1G0mOOQO1G0^1G0^O$AlQ!0MxO1G0mPOOO-E<[-E<[POOO1G.h1G.hOOOO1G/i1G/iO$AvQ!bO,5<iO$BOQ!fO1G4jOOQO1G4p1G4pO%[QlO,5?OO$BYQ`O1G5zO$BbQ`O1G6YO$BjQ!fO1G6ZO9eQ`O,5?UO$BtQ!0MxO1G6WO%[QlO1G6WO$CUQ!0LrO1G6WO$CgQ`O1G6VO$CgQ`O1G6VO9eQ`O1G6VO$CoQ`O,5?XO9eQ`O,5?XOOQO,5?X,5?XO$DTQ`O,5?XO$+YQ`O,5?XOOQO-E<k-E<kOOQS1G0a1G0aOOQS1G0c1G0cO#.lQ`O1G0cOOQ[7+(e7+(eO!&zQMhO7+(eO%[QlO7+(eO$DcQ`O7+(eO$DnQMhO7+(eO$D|Q!0MzO,5=XO$GXQ!0MzO,5=ZO$IdQ!0MzO,5=XO$KuQ!0MzO,5=ZO$NWQ!0MzO,59uO%!]Q!0MzO,5<kO%$hQ!0MzO,5<mO%&sQ!0MzO,5<{OOQ!0Lf7+&a7+&aO%)UQ!0MxO7+&aO%)xQlO'#IfO%*VQ`O,5@cO%*_Q!fO,5@cOOQ!0Lf1G0P1G0PO%*iQ`O7+&jOOQ!0Lf7+&j7+&jO%*nQ?MtO,5:fO%[QlO7+&zO%*xQ?MtO,5:bO%+VQ?MtO,5:jO%+aQ?MtO,5:lO%+kQMhO'#IiO%+uQ`O,5@hOOQ!0Lh1G0d1G0dOOQO1G1r1G1rOOQO1G1s1G1sO%+}Q!jO,5<ZO!)[QlO,5<YOOQO-E<l-E<lOOQ!0Lf7+'Y7+'YOOOW7+'e7+'eOOOW1G1|1G1|O%,YQ`O1G1|OOQ!0Lf1G2O1G2OOOOO,59o,59oO%,_Q!dO,59oOOOO-E<`-E<`OOQ!0Lh1G/X1G/XO%,fQ!0MxO7+'kOOQ!0Lh,5?^,5?^O%-YQMhO1G2fP%-aQ`O'#IrPOQ!0Lh-E<p-E<pO%-}QMjO,5?aOOQ!0Lh-E<s-E<sO%.pQMjO,5?cOOQ!0Lh-E<u-E<uO%.zQ!dO1G2wO%/RQ!dO'#CrO%/iQMhO'#KSO$$wQlO'#JvOOQ!0Lh1G2_1G2_O%/sQ`O'#IqO%0[Q`O,5@vO%0[Q`O,5@vO%0dQ`O,5@vO%0oQ`O,5@vOOQO1G2a1G2aO%0}QMjO1G2`O$+YQ`O'#K[O!,TQMhO1G2`O%1_Q(CWO'#IsO%1lQ`O,5@wO!&zQMhO,5@wO%1tQ!dO,5@wOOQ!0Lh1G2d1G2dO%4UQ!fO'#CiO%4`Q`O,5=POOQ!0Lb,5<},5<}O%4hQpO,5<}OOQ!0Lb,5=O,5=OOCwQ`O,5<}O%4sQpO,5<}OOQ!0Lb,5=R,5=RO$+YQ`O,5=VOOQO,5?`,5?`OOQO-E<r-E<rOOQ!0Lp1G2h1G2hO#$`QpO,5<}O$$wQlO,5=PO%5RQ`O,5=OO%5^QpO,5=OO!,TQMhO'#IuO%6WQMjO1G2sO!,TQMhO'#IwO%6yQMjO1G2uO%7TQMjO1G5qO%7_QMjO1G5qOOQO,5?e,5?eOOQO-E<w-E<wOOQO1G.{1G.{O!,TQMhO1G5qO!,TQMhO1G5qO!:]QpO,59wO%[QlO,59wOOQ!0Lh,5<j,5<jO%7lQ`O1G2ZO!,TQMhO1G2bO%7qQ!0MxO7+'mOOQ!0Lf7+'m7+'mO!$wQlO7+'mO%8eQ`O,5;`OOQ!0Lb,5?g,5?gOOQ!0Lb-E<y-E<yO%8jQ!dO'#K^O#(ZQ`O7+(eO4UQ!fO7+(eO$DfQ`O7+(eO%8tQ!0MvO'#CiO%9XQ!0MvO,5=SO%9lQ`O,5=SO%9tQ`O,5=SOOQ!0Lb1G5o1G5oOOQ[7+$a7+$aO!ByQ!0LrO7+$aO!CUQpO7+$aO!$wQlO7+&aO%9yQ`O'#JQO%:bQ`O,5APOOQO1G3h1G3hO9kQ`O,5APO%:bQ`O,5APO%:jQ`O,5APOOQO,5?m,5?mOOQO-E=P-E=POOQ!0Lf7+'T7+'TO%:oQ`O7+)QO9uQ!0LrO7+)QO9kQ`O7+)QO@zQ`O7+)QO%:tQ`O7+)QOOQ[7+)Q7+)QOOQ[7+(p7+(pO%:yQ!0MvO7+(mO!&zQMhO7+(mO!E^Q`O7+(nOOQ[7+(n7+(nO!&zQMhO7+(nO%;TQ`O'#KbO%;`Q`O,5=lOOQO,5?i,5?iOOQO-E<{-E<{OOQ[7+(s7+(sO%<rQpO'#HZOOQ[1G3`1G3`O!&zQMhO1G3`O%[QlO1G3`O%<yQ`O1G3`O%=UQMhO1G3`O9uQ!0LrO1G3bO$%dQ`O1G3bO9`Q`O1G3bO!CUQpO1G3bO!C^QMhO1G3bO%=dQ`O'#JPO%=xQ`O,5@}O%>QQpO,5@}OOQ!0Lb1G3c1G3cOOQ[7+$V7+$VO@zQ`O7+$VO9uQ!0LrO7+$VO%>]Q`O7+$VO%[QlO1G6lO%[QlO1G6mO%>bQ!0LrO1G6lO%>lQlO1G3kO%>sQ`O1G3kO%>xQlO1G3kOOQ[7+)T7+)TO9uQ!0LrO7+)_O`QlO7+)aOOQ['#Kh'#KhOOQ['#JS'#JSO%?PQlO,5>`OOQ[,5>`,5>`O%[QlO'#HuO%?^Q`O'#HwOOQ[,5>f,5>fO9eQ`O,5>fOOQ[,5>h,5>hOOQ[7+)j7+)jOOQ[7+)p7+)pOOQ[7+)t7+)tOOQ[7+)v7+)vO%?cQpO1G5|O%?}Q?MtO1G0zO%@XQ`O1G0zOOQO1G/s1G/sO%@dQ?MtO1G/sO?YQ`O1G/sO!)[QlO'#DmOOQO,5?P,5?POOQO-E<c-E<cOOQO,5?V,5?VOOQO-E<i-E<iO!CUQpO1G/sOOQO-E<e-E<eOOQ!0Ln1G0]1G0]OOQ!0Lf7+%u7+%uO#(ZQ`O7+%uOOQ!0Lf7+&`7+&`O?YQ`O7+&`O!CUQpO7+&`OOQO7+%x7+%xO$AlQ!0MxO7+&XOOQO7+&X7+&XO%[QlO7+&XO%@nQ!0LrO7+&XO!ByQ!0LrO7+%xO!CUQpO7+%xO%@yQ!0LrO7+&XO%AXQ!0MxO7++rO%[QlO7++rO%AiQ`O7++qO%AiQ`O7++qOOQO1G4s1G4sO9eQ`O1G4sO%AqQ`O1G4sOOQS7+%}7+%}O#(ZQ`O<<LPO4UQ!fO<<LPO%BPQ`O<<LPOOQ[<<LP<<LPO!&zQMhO<<LPO%[QlO<<LPO%BXQ`O<<LPO%BdQ!0MzO,5?aO%DoQ!0MzO,5?cO%FzQ!0MzO1G2`O%I]Q!0MzO1G2sO%KhQ!0MzO1G2uO%MsQ!fO,5?QO%[QlO,5?QOOQO-E<d-E<dO%M}Q`O1G5}OOQ!0Lf<<JU<<JUO%NVQ?MtO1G0uO&!^Q?MtO1G1PO&!eQ?MtO1G1PO&$fQ?MtO1G1PO&$mQ?MtO1G1PO&&nQ?MtO1G1PO&(oQ?MtO1G1PO&(vQ?MtO1G1PO&(}Q?MtO1G1PO&+OQ?MtO1G1PO&+VQ?MtO1G1PO&+^Q!0MxO<<JfO&-UQ?MtO1G1PO&.RQ?MvO1G1PO&/UQ?MvO'#JlO&1[Q?MtO1G1cO&1iQ?MtO1G0UO&1sQMjO,5?TOOQO-E<g-E<gO!)[QlO'#FqOOQO'#KZ'#KZOOQO1G1u1G1uO&1}Q`O1G1tO&2SQ?MtO,5?[OOOW7+'h7+'hOOOO1G/Z1G/ZO&2^Q!dO1G4xOOQ!0Lh7+(Q7+(QP!&zQMhO,5?^O!,TQMhO7+(cO&2eQ`O,5?]O9eQ`O,5?]O$+YQ`O,5?]OOQO-E<o-E<oO&2sQ`O1G6bO&2sQ`O1G6bO&2{Q`O1G6bO&3WQMjO7+'zO&3hQ!dO,5?_O&3rQ`O,5?_O!&zQMhO,5?_OOQO-E<q-E<qO&3wQ!dO1G6cO&4RQ`O1G6cO&4ZQ`O1G2kO!&zQMhO1G2kOOQ!0Lb1G2i1G2iOOQ!0Lb1G2j1G2jO%4hQpO1G2iO!CUQpO1G2iOCwQ`O1G2iOOQ!0Lb1G2q1G2qO&4`QpO1G2iO&4nQ`O1G2kO$+YQ`O1G2jOCwQ`O1G2jO$$wQlO1G2kO&4vQ`O1G2jO&5jQMjO,5?aOOQ!0Lh-E<t-E<tO&6]QMjO,5?cOOQ!0Lh-E<v-E<vO!,TQMhO7++]O&6gQMjO7++]O&6qQMjO7++]OOQ!0Lh1G/c1G/cO&7OQ`O1G/cOOQ!0Lh7+'u7+'uO&7TQMjO7+'|O&7eQ!0MxO<<KXOOQ!0Lf<<KX<<KXO&8XQ`O1G0zO!&zQMhO'#IzO&8^Q`O,5@xO&:`Q!fO<<LPO!&zQMhO1G2nO&:gQ!0LrO1G2nOOQ[<<G{<<G{O!ByQ!0LrO<<G{O&:xQ!0MxO<<I{OOQ!0Lf<<I{<<I{OOQO,5?l,5?lO&;lQ`O,5?lO&;qQ`O,5?lOOQO-E=O-E=OO&<PQ`O1G6kO&<PQ`O1G6kO9kQ`O1G6kO@zQ`O<<LlOOQ[<<Ll<<LlO&<XQ`O<<LlO9uQ!0LrO<<LlO9kQ`O<<LlOOQ[<<LX<<LXO%:yQ!0MvO<<LXOOQ[<<LY<<LYO!E^Q`O<<LYO&<^QpO'#I|O&<iQ`O,5@|O!)[QlO,5@|OOQ[1G3W1G3WOOQO'#JO'#JOO9uQ!0LrO'#JOO&<qQpO,5=uOOQ[,5=u,5=uO&<xQpO'#EgO&=PQpO'#GeO&=UQ`O7+(zO&=ZQ`O7+(zOOQ[7+(z7+(zO!&zQMhO7+(zO%[QlO7+(zO&=cQ`O7+(zOOQ[7+(|7+(|O9uQ!0LrO7+(|O$%dQ`O7+(|O9`Q`O7+(|O!CUQpO7+(|O&=nQ`O,5?kOOQO-E<}-E<}OOQO'#H^'#H^O&=yQ`O1G6iO9uQ!0LrO<<GqOOQ[<<Gq<<GqO@zQ`O<<GqO&>RQ`O7+,WO&>WQ`O7+,XO%[QlO7+,WO%[QlO7+,XOOQ[7+)V7+)VO&>]Q`O7+)VO&>bQlO7+)VO&>iQ`O7+)VOOQ[<<Ly<<LyOOQ[<<L{<<L{OOQ[-E=Q-E=QOOQ[1G3z1G3zO&>nQ`O,5>aOOQ[,5>c,5>cO&>sQ`O1G4QO9eQ`O7+&fO!)[QlO7+&fOOQO7+%_7+%_O&>xQ?MtO1G6ZO?YQ`O7+%_OOQ!0Lf<<Ia<<IaOOQ!0Lf<<Iz<<IzO?YQ`O<<IzOOQO<<Is<<IsO$AlQ!0MxO<<IsO%[QlO<<IsOOQO<<Id<<IdO!ByQ!0LrO<<IdO&?SQ!0LrO<<IsO&?_Q!0MxO<= ^O&?oQ`O<= ]OOQO7+*_7+*_O9eQ`O7+*_OOQ[ANAkANAkO&?wQ!fOANAkO!&zQMhOANAkO#(ZQ`OANAkO4UQ!fOANAkO&@OQ`OANAkO%[QlOANAkO&@WQ!0MzO7+'zO&BiQ!0MzO,5?aO&DtQ!0MzO,5?cO&GPQ!0MzO7+'|O&IbQ!fO1G4lO&IlQ?MtO7+&aO&KpQ?MvO,5=XO&MwQ?MvO,5=ZO&NXQ?MvO,5=XO&NiQ?MvO,5=ZO&NyQ?MvO,59uO'#PQ?MvO,5<kO'%SQ?MvO,5<mO''hQ?MvO,5<{O')^Q?MtO7+'kO')kQ?MtO7+'mO')xQ`O,5<]OOQO7+'`7+'`OOQ!0Lh7+*d7+*dO')}QMjO<<K}OOQO1G4w1G4wO'*UQ`O1G4wO'*aQ`O1G4wO'*oQ`O7++|O'*oQ`O7++|O!&zQMhO1G4yO'*wQ!dO1G4yO'+RQ`O7++}O'+ZQ`O7+(VO'+fQ!dO7+(VOOQ!0Lb7+(T7+(TOOQ!0Lb7+(U7+(UO!CUQpO7+(TOCwQ`O7+(TO'+pQ`O7+(VO!&zQMhO7+(VO$+YQ`O7+(UO'+uQ`O7+(VOCwQ`O7+(UO'+}QMjO<<NwO!,TQMhO<<NwOOQ!0Lh7+$}7+$}O',XQ!dO,5?fOOQO-E<x-E<xO',cQ!0MvO7+(YO!&zQMhO7+(YOOQ[AN=gAN=gO9kQ`O1G5WOOQO1G5W1G5WO',sQ`O1G5WO',xQ`O7+,VO',xQ`O7+,VO9uQ!0LrOANBWO@zQ`OANBWOOQ[ANBWANBWO'-QQ`OANBWOOQ[ANAsANAsOOQ[ANAtANAtO'-VQ`O,5?hOOQO-E<z-E<zO'-bQ?MtO1G6hOOQO,5?j,5?jOOQO-E<|-E<|OOQ[1G3a1G3aO'-lQ`O,5=POOQ[<<Lf<<LfO!&zQMhO<<LfO&=UQ`O<<LfO'-qQ`O<<LfO%[QlO<<LfOOQ[<<Lh<<LhO9uQ!0LrO<<LhO$%dQ`O<<LhO9`Q`O<<LhO'-yQpO1G5VO'.UQ`O7+,TOOQ[AN=]AN=]O9uQ!0LrOAN=]OOQ[<= r<= rOOQ[<= s<= sO'.^Q`O<= rO'.cQ`O<= sOOQ[<<Lq<<LqO'.hQ`O<<LqO'.mQlO<<LqOOQ[1G3{1G3{O?YQ`O7+)lO'.tQ`O<<JQO'/PQ?MtO<<JQOOQO<<Hy<<HyOOQ!0LfAN?fAN?fOOQOAN?_AN?_O$AlQ!0MxOAN?_OOQOAN?OAN?OO%[QlOAN?_OOQO<<My<<MyOOQ[G27VG27VO!&zQMhOG27VO#(ZQ`OG27VO'/ZQ!fOG27VO4UQ!fOG27VO'/bQ`OG27VO'/jQ?MtO<<JfO'/wQ?MvO1G2`O'1mQ?MvO,5?aO'3pQ?MvO,5?cO'5sQ?MvO1G2sO'7vQ?MvO1G2uO'9yQ?MtO<<KXO':WQ?MtO<<I{OOQO1G1w1G1wO!,TQMhOANAiOOQO7+*c7+*cO':eQ`O7+*cO':pQ`O<= hO':xQ!dO7+*eOOQ!0Lb<<Kq<<KqO$+YQ`O<<KqOCwQ`O<<KqO';SQ`O<<KqO!&zQMhO<<KqOOQ!0Lb<<Ko<<KoO!CUQpO<<KoO';_Q!dO<<KqOOQ!0Lb<<Kp<<KpO';iQ`O<<KqO!&zQMhO<<KqO$+YQ`O<<KpO';nQMjOANDcO';xQ!0MvO<<KtOOQO7+*r7+*rO9kQ`O7+*rO'<YQ`O<= qOOQ[G27rG27rO9uQ!0LrOG27rO@zQ`OG27rO!)[QlO1G5SO'<bQ`O7+,SO'<jQ`O1G2kO&=UQ`OANBQOOQ[ANBQANBQO!&zQMhOANBQO'<oQ`OANBQOOQ[ANBSANBSO9uQ!0LrOANBSO$%dQ`OANBSOOQO'#H_'#H_OOQO7+*q7+*qOOQ[G22wG22wOOQ[ANE^ANE^OOQ[ANE_ANE_OOQ[ANB]ANB]O'<wQ`OANB]OOQ[<<MW<<MWO!)[QlOAN?lOOQOG24yG24yO$AlQ!0MxOG24yO#(ZQ`OLD,qOOQ[LD,qLD,qO!&zQMhOLD,qO'<|Q!fOLD,qO'=TQ?MvO7+'zO'>yQ?MvO,5?aO'@|Q?MvO,5?cO'CPQ?MvO7+'|O'DuQMjOG27TOOQO<<M}<<M}OOQ!0LbANA]ANA]O$+YQ`OANA]OCwQ`OANA]O'EVQ!dOANA]OOQ!0LbANAZANAZO'E^Q`OANA]O!&zQMhOANA]O'EiQ!dOANA]OOQ!0LbANA[ANA[OOQO<<N^<<N^OOQ[LD-^LD-^O9uQ!0LrOLD-^O'EsQ?MtO7+*nOOQO'#Gf'#GfOOQ[G27lG27lO&=UQ`OG27lO!&zQMhOG27lOOQ[G27nG27nO9uQ!0LrOG27nOOQ[G27wG27wO'E}Q?MtOG25WOOQOLD*eLD*eOOQ[!$(!]!$(!]O#(ZQ`O!$(!]O!&zQMhO!$(!]O'FXQ!0MzOG27TOOQ!0LbG26wG26wO$+YQ`OG26wO'HjQ`OG26wOCwQ`OG26wO'HuQ!dOG26wO!&zQMhOG26wOOQ[!$(!x!$(!xOOQ[LD-WLD-WO&=UQ`OLD-WOOQ[LD-YLD-YOOQ[!)9Ew!)9EwO#(ZQ`O!)9EwOOQ!0LbLD,cLD,cO$+YQ`OLD,cOCwQ`OLD,cO'H|Q`OLD,cO'IXQ!dOLD,cOOQ[!$(!r!$(!rOOQ[!.K;c!.K;cO'I`Q?MvOG27TOOQ!0Lb!$( }!$( }O$+YQ`O!$( }OCwQ`O!$( }O'KUQ`O!$( }OOQ!0Lb!)9Ei!)9EiO$+YQ`O!)9EiOCwQ`O!)9EiOOQ!0Lb!.K;T!.K;TO$+YQ`O!.K;TOOQ!0Lb!4/0o!4/0oO!)[QlO'#DzO1PQ`O'#EXO'KaQ!fO'#JrO'KhQ!L^O'#DvO'KoQlO'#EOO'KvQ!fO'#CiO'N^Q!fO'#CiO!)[QlO'#EQO'NnQlO,5;ZO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO'#IpO(!qQ`O,5<iO!)[QlO,5;eO(!yQMhO,5;eO($dQMhO,5;eO!)[QlO,5;wO!&zQMhO'#GmO(!yQMhO'#GmO!&zQMhO'#GoO(!yQMhO'#GoO1SQ`O'#DZO1SQ`O'#DZO!&zQMhO'#GPO(!yQMhO'#GPO!&zQMhO'#GRO(!yQMhO'#GRO!&zQMhO'#GaO(!yQMhO'#GaO!)[QlO,5:jO($kQpO'#D_O($uQpO'#JvO!)[QlO,5@oO'NnQlO1G0uO(%PQ?MtO'#CiO!)[QlO1G2PO!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO(%ZQ!dO'#CrO!&zQMhO,5<tO(!yQMhO,5<tO'NnQlO1G2RO!)[QlO7+&zO!&zQMhO1G2`O(!yQMhO1G2`O!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO!&zQMhO1G2bO(!yQMhO1G2bO'NnQlO7+'mO'NnQlO7+&aO!&zQMhOANAiO(!yQMhOANAiO(%nQ`O'#EoO(%sQ`O'#EoO(%{Q`O'#F]O(&QQ`O'#EyO(&VQ`O'#KTO(&bQ`O'#KRO(&mQ`O,5;ZO(&rQMjO,5<eO(&yQ`O'#GYO('OQ`O'#GYO('TQ`O,5<eO(']Q`O,5<gO('eQ`O,5;ZO('mQ?MtO1G1`O('tQ`O,5<tO('yQ`O,5<tO((OQ`O,5<vO((TQ`O,5<vO((YQ`O1G2RO((_Q`O1G0uO((dQMjO<<K}O((kQMjO<<K}O((rQMhO'#F|O9`Q`O'#F{OAuQ`O'#EnO!)[QlO,5;tO!3oQ`O'#GYO!3oQ`O'#GYO!3oQ`O'#G[O!3oQ`O'#G[O!,TQMhO7+(cO!,TQMhO7+(cO%.zQ!dO1G2wO%.zQ!dO1G2wO!&zQMhO,5=]O!&zQMhO,5=]",
        stateData: "()x~O'|OS'}OSTOS(ORQ~OPYOQYOSfOY!VOaqOdzOeyOl!POpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!uwO!xxO!|]O$W|O$niO%h}O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO&W!WO&^!XO&`!YO&b!ZO&d![O&g!]O&m!^O&s!_O&u!`O&w!aO&y!bO&{!cO(TSO(VTO(YUO(aVO(o[O~OWtO~P`OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa!wOs!nO!S!oO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!xO#W!pO#X!pO#[!zO#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O(O!{O~OP]XR]X[]Xa]Xj]Xr]X!Q]X!S]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X'z]X(a]X(r]X(y]X(z]X~O!g%RX~P(qO_!}O(V#PO(W!}O(X#PO~O_#QO(X#PO(Y#PO(Z#QO~Ox#SO!U#TO(b#TO(c#VO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T<ZO(VTO(YUO(aVO(o[O~O![#ZO!]#WO!Y(hP!Y(vP~P+}O!^#cO~P`OPYOQYOSfOd!jOe!iOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(VTO(YUO(aVO(o[O~Op#mO![#iO!|]O#i#lO#j#iO(T<[O!k(sP~P.iO!l#oO(T#nO~O!x#sO!|]O%h#tO~O#k#uO~O!g#vO#k#uO~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!]$_O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa(fX'z(fX'w(fX!k(fX!Y(fX!_(fX%i(fX!g(fX~P1qO#S$dO#`$eO$Q$eOP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX!_(gX%i(gX~Oa(gX'z(gX'w(gX!Y(gX!k(gXv(gX!g(gX~P4UO#`$eO~O$]$hO$_$gO$f$mO~OSfO!_$nO$i$oO$k$qO~Oh%VOj%dOk%dOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T$sO(VTO(YUO(a$uO(y$}O(z%POg(^P~Ol%[O~P7eO!l%eO~O!S%hO!_%iO(T%gO~O!g%mO~Oa%nO'z%nO~O!Q%rO~P%[O(U!lO~P%[O%n%vO~P%[Oh%VO!l%eO(T%gO(U!lO~Oe%}O!l%eO(T%gO~Oj$RO~O!_&PO(T%gO(U!lO(VTO(YUO`)WP~O!Q&SO!l&RO%j&VO&T&WO~P;SO!x#sO~O%s&YO!S)SX!_)SX(T)SX~O(T&ZO~Ol!PO!u&`O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO~Od&eOe&dO!x&bO%h&cO%{&aO~P<bOd&hOeyOl!PO!_&gO!u&`O!xxO!|]O%h}O%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO~Ob&kO#`&nO%j&iO(U!lO~P=gO!l&oO!u&sO~O!l#oO~O!_XO~Oa%nO'x&{O'z%nO~Oa%nO'x'OO'z%nO~Oa%nO'x'QO'z%nO~O'w]X!Y]Xv]X!k]X&[]X!_]X%i]X!g]X~P(qO!b'_O!c'WO!d'WO(U!lO(VTO(YUO~Os'UO!S'TO!['XO(e'SO!^(iP!^(xP~P@nOn'bO!_'`O(T%gO~Oe'gO!l%eO(T%gO~O!Q&SO!l&RO~Os!nO!S!oO!|<VO#T!pO#U!pO#W!pO#X!pO(U!lO(VTO(YUO(e!mO(o!sO~O!b'mO!c'lO!d'lO#V!pO#['nO#]'nO~PBYOa%nOh%VO!g#vO!l%eO'z%nO(r'pO~O!p'tO#`'rO~PChOs!nO!S!oO(VTO(YUO(e!mO(o!sO~O!_XOs(mX!S(mX!b(mX!c(mX!d(mX!|(mX#T(mX#U(mX#V(mX#W(mX#X(mX#[(mX#](mX(U(mX(V(mX(Y(mX(e(mX(o(mX~O!c'lO!d'lO(U!lO~PDWO(P'xO(Q'xO(R'zO~O_!}O(V'|O(W!}O(X'|O~O_#QO(X'|O(Y'|O(Z#QO~Ov(OO~P%[Ox#SO!U#TO(b#TO(c(RO~O![(TO!Y'WX!Y'^X!]'WX!]'^X~P+}O!](VO!Y(hX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!](VO!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~O!Y(hX~PHRO!Y([O~O!Y(uX!](uX!g(uX!k(uX(r(uX~O#`(uX#k#dX!^(uX~PJUO#`(]O!Y(wX!](wX~O!](^O!Y(vX~O!Y(aO~O#`$eO~PJUO!^(bO~P`OR#zO!Q#yO!S#{O!l#xO(aVOP!na[!naj!nar!na!]!na!p!na#R!na#n!na#o!na#p!na#q!na#r!na#s!na#t!na#u!na#v!na#x!na#z!na#{!na(r!na(y!na(z!na~Oa!na'z!na'w!na!Y!na!k!nav!na!_!na%i!na!g!na~PKlO!k(cO~O!g#vO#`(dO(r'pO!](tXa(tX'z(tX~O!k(tX~PNXO!S%hO!_%iO!|]O#i(iO#j(hO(T%gO~O!](jO!k(sX~O!k(lO~O!S%hO!_%iO#j(hO(T%gO~OP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~O!g#vO!k(gX~P! uOR(nO!Q(mO!l#xO#S$dO!|!{a!S!{a~O!x!{a%h!{a!_!{a#i!{a#j!{a(T!{a~P!#vO!x(rO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~O#k(xO~O![(zO!k(kP~P%[O(e(|O(o[O~O!S)OO!l#xO(e(|O(o[O~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]$_Oa$qa'z$qa'w$qa!k$qa!Y$qa!_$qa%i$qa!g$qa~Ol)dO~P!&zOh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Og(pP~P!,TO!Q)iO!g)hO!_$^X$Z$^X$]$^X$_$^X$f$^X~O!g)hO!_({X$Z({X$]({X$_({X$f({X~O!Q)iO~P!.^O!Q)iO!_({X$Z({X$]({X$_({X$f({X~O!_)kO$Z)oO$])jO$_)jO$f)pO~O![)sO~P!)[O$]$hO$_$gO$f)wO~On$zX!Q$zX#S$zX'y$zX(y$zX(z$zX~OgmXg$zXnmX!]mX#`mX~P!0SOx)yO(b)zO(c)|O~On*VO!Q*OO'y*PO(y$}O(z%PO~Og)}O~P!1WOg*WO~Oh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S*YO!_*ZO!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op*`O![*^O(T*XO!k)OP~P!1uO#k*aO~O!l*bO~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T*dO(VTO(YUO(a$uO(y$}O(z%PO~O![*gO!Y)PP~P!3tOr*sOs!nO!S*iO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO(e!mO~O!^*pO~P!5iO#S$dOn(`X!Q(`X'y(`X(y(`X(z(`X!](`X#`(`X~Og(`X$O(`X~P!6kOn*xO#`*wOg(_X!](_X~O!]*yOg(^X~Oj%dOk%dOl%dO(T&ZOg(^P~Os*|O~Og)}O(T&ZO~O!l+SO~O(T(vO~Op+WO!S%hO![#iO!_%iO!|]O#i#lO#j#iO(T%gO!k(sP~O!g#vO#k+XO~O!S%hO![+ZO!](^O!_%iO(T%gO!Y(vP~Os'[O!S+]O![+[O(VTO(YUO(e(|O~O!^(xP~P!9|O!]+^Oa)TX'z)TX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa!ja!]!ja'z!ja'w!ja!Y!ja!k!jav!ja!_!ja%i!ja!g!ja~P!:tOR#zO!Q#yO!S#{O!l#xO(aVOP!ra[!raj!rar!ra!]!ra!p!ra#R!ra#n!ra#o!ra#p!ra#q!ra#r!ra#s!ra#t!ra#u!ra#v!ra#x!ra#z!ra#{!ra(r!ra(y!ra(z!ra~Oa!ra'z!ra'w!ra!Y!ra!k!rav!ra!_!ra%i!ra!g!ra~P!=[OR#zO!Q#yO!S#{O!l#xO(aVOP!ta[!taj!tar!ta!]!ta!p!ta#R!ta#n!ta#o!ta#p!ta#q!ta#r!ta#s!ta#t!ta#u!ta#v!ta#x!ta#z!ta#{!ta(r!ta(y!ta(z!ta~Oa!ta'z!ta'w!ta!Y!ta!k!tav!ta!_!ta%i!ta!g!ta~P!?rOh%VOn+gO!_'`O%i+fO~O!g+iOa(]X!_(]X'z(]X!](]X~Oa%nO!_XO'z%nO~Oh%VO!l%eO~Oh%VO!l%eO(T%gO~O!g#vO#k(xO~Ob+tO%j+uO(T+qO(VTO(YUO!^)XP~O!]+vO`)WX~O[+zO~O`+{O~O!_&PO(T%gO(U!lO`)WP~O%j,OO~P;SOh%VO#`,SO~Oh%VOn,VO!_$|O~O!_,XO~O!Q,ZO!_XO~O%n%vO~O!x,`O~Oe,eO~Ob,fO(T#nO(VTO(YUO!^)VP~Oe%}O~O%j!QO(T&ZO~P=gO[,kO`,jO~OPYOQYOSfOdzOeyOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!iuO!lZO!oYO!pYO!qYO!svO!xxO!|]O$niO%h}O(VTO(YUO(aVO(o[O~O!_!eO!u!gO$W!kO(T!dO~P!FyO`,jOa%nO'z%nO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa,pOl!OO!uwO%l!OO%m!OO%n!OO~P!IcO!l&oO~O&^,vO~O!_,xO~O&o,zO&q,{OP&laQ&laS&laY&laa&lad&lae&lal&lap&lar&las&lat&laz&la|&la!O&la!S&la!W&la!X&la!_&la!i&la!l&la!o&la!p&la!q&la!s&la!u&la!x&la!|&la$W&la$n&la%h&la%j&la%l&la%m&la%n&la%q&la%s&la%v&la%w&la%y&la&W&la&^&la&`&la&b&la&d&la&g&la&m&la&s&la&u&la&w&la&y&la&{&la'w&la(T&la(V&la(Y&la(a&la(o&la!^&la&e&lab&la&j&la~O(T-QO~Oh!eX!]!RX!^!RX!g!RX!g!eX!l!eX#`!RX~O!]!eX!^!eX~P#!iO!g-VO#`-UOh(jX!]#hX!^#hX!g(jX!l(jX~O!](jX!^(jX~P##[Oh%VO!g-XO!l%eO!]!aX!^!aX~Os!nO!S!oO(VTO(YUO(e!mO~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(VTO(YUO(aVO(o[O~O(T=QO~P#$qO!]-]O!^(iX~O!^-_O~O!g-VO#`-UO!]#hX!^#hX~O!]-`O!^(xX~O!^-bO~O!c-cO!d-cO(U!lO~P#$`O!^-fO~P'_On-iO!_'`O~O!Y-nO~Os!{a!b!{a!c!{a!d!{a#T!{a#U!{a#V!{a#W!{a#X!{a#[!{a#]!{a(U!{a(V!{a(Y!{a(e!{a(o!{a~P!#vO!p-sO#`-qO~PChO!c-uO!d-uO(U!lO~PDWOa%nO#`-qO'z%nO~Oa%nO!g#vO#`-qO'z%nO~Oa%nO!g#vO!p-sO#`-qO'z%nO(r'pO~O(P'xO(Q'xO(R-zO~Ov-{O~O!Y'Wa!]'Wa~P!:tO![.PO!Y'WX!]'WX~P%[O!](VO!Y(ha~O!Y(ha~PHRO!](^O!Y(va~O!S%hO![.TO!_%iO(T%gO!Y'^X!]'^X~O#`.VO!](ta!k(taa(ta'z(ta~O!g#vO~P#,wO!](jO!k(sa~O!S%hO!_%iO#j.ZO(T%gO~Op.`O!S%hO![.]O!_%iO!|]O#i._O#j.]O(T%gO!]'aX!k'aX~OR.dO!l#xO~Oh%VOn.gO!_'`O%i.fO~Oa#ci!]#ci'z#ci'w#ci!Y#ci!k#civ#ci!_#ci%i#ci!g#ci~P!:tOn>]O!Q*OO'y*PO(y$}O(z%PO~O#k#_aa#_a#`#_a'z#_a!]#_a!k#_a!_#_a!Y#_a~P#/sO#k(`XP(`XR(`X[(`Xa(`Xj(`Xr(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X'z(`X(a(`X(r(`X!k(`X!Y(`X'w(`Xv(`X!_(`X%i(`X!g(`X~P!6kO!].tO!k(kX~P!:tO!k.wO~O!Y.yO~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mia#mij#mir#mi!]#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#n#mi~P#3cO#n$OO~P#3cOP$[OR#zOr$aO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO[#mia#mij#mi!]#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#r#mi~P#6QO#r$QO~P#6QOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO(aVOa#mi!]#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#v#mi~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO(aVO(z#}Oa#mi!]#mi#z#mi#{#mi'z#mi(r#mi(y#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#x$UO~P#;VO#x#mi~P#;VO#v$SO~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO(aVO(y#|O(z#}Oa#mi!]#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#z#mi~P#={O#z$WO~P#={OP]XR]X[]Xj]Xr]X!Q]X!S]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X!]]X!^]X~O$O]X~P#@jOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO#z<gO#{<hO(aVO(r$YO(y#|O(z#}O~O$O.{O~P#BwO#S$dO#`<nO$Q<nO$O(gX!^(gX~P! uOa'da!]'da'z'da'w'da!k'da!Y'dav'da!_'da%i'da!g'da~P!:tO[#mia#mij#mir#mi!]#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO(y#mi(z#mi~P#EyOn>]O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P#EyO!]/POg(pX~P!1WOg/RO~Oa$Pi!]$Pi'z$Pi'w$Pi!Y$Pi!k$Piv$Pi!_$Pi%i$Pi!g$Pi~P!:tO$]/SO$_/SO~O$]/TO$_/TO~O!g)hO#`/UO!_$cX$Z$cX$]$cX$_$cX$f$cX~O![/VO~O!_)kO$Z/XO$])jO$_)jO$f/YO~O!]<iO!^(fX~P#BwO!^/ZO~O!g)hO$f({X~O$f/]O~Ov/^O~P!&zOx)yO(b)zO(c/aO~O!S/dO~O(y$}On%aa!Q%aa'y%aa(z%aa!]%aa#`%aa~Og%aa$O%aa~P#L{O(z%POn%ca!Q%ca'y%ca(y%ca!]%ca#`%ca~Og%ca$O%ca~P#MnO!]fX!gfX!kfX!k$zX(rfX~P!0SOp%WO![/mO!](^O(T/lO!Y(vP!Y)PP~P!1uOr*sO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO~Os<}O!S/nO![+[O!^*pO(e<|O!^(xP~P$ [O!k/oO~P#/sO!]/pO!g#vO(r'pO!k)OX~O!k/uO~OnoX!QoX'yoX(yoX(zoX~O!g#vO!koX~P$#OOp/wO!S%hO![*^O!_%iO(T%gO!k)OP~O#k/xO~O!Y$zX!]$zX!g%RX~P!0SO!]/yO!Y)PX~P#/sO!g/{O~O!Y/}O~OpkO(T0OO~P.iOh%VOr0TO!g#vO!l%eO(r'pO~O!g+iO~Oa%nO!]0XO'z%nO~O!^0ZO~P!5iO!c0[O!d0[O(U!lO~P#$`Os!nO!S0]O(VTO(YUO(e!mO~O#[0_O~Og%aa!]%aa#`%aa$O%aa~P!1WOg%ca!]%ca#`%ca$O%ca~P!1WOj%dOk%dOl%dO(T&ZOg'mX!]'mX~O!]*yOg(^a~Og0hO~On0jO#`0iOg(_a!](_a~OR0kO!Q0kO!S0lO#S$dOn}a'y}a(y}a(z}a!]}a#`}a~Og}a$O}a~P$(cO!Q*OO'y*POn$sa(y$sa(z$sa!]$sa#`$sa~Og$sa$O$sa~P$)_O!Q*OO'y*POn$ua(y$ua(z$ua!]$ua#`$ua~Og$ua$O$ua~P$*QO#k0oO~Og%Ta!]%Ta#`%Ta$O%Ta~P!1WO!g#vO~O#k0rO~O!]+^Oa)Ta'z)Ta~OR#zO!Q#yO!S#{O!l#xO(aVOP!ri[!rij!rir!ri!]!ri!p!ri#R!ri#n!ri#o!ri#p!ri#q!ri#r!ri#s!ri#t!ri#u!ri#v!ri#x!ri#z!ri#{!ri(r!ri(y!ri(z!ri~Oa!ri'z!ri'w!ri!Y!ri!k!riv!ri!_!ri%i!ri!g!ri~P$+oOh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op0{O%]0|O(T0zO~P$.VO!g+iOa(]a!_(]a'z(]a!](]a~O#k1SO~O[]X!]fX!^fX~O!]1TO!^)XX~O!^1VO~O[1WO~Ob1YO(T+qO(VTO(YUO~O!_&PO(T%gO`'uX!]'uX~O!]+vO`)Wa~O!k1]O~P!:tO[1`O~O`1aO~O#`1fO~On1iO!_$|O~O(e(|O!^)UP~Oh%VOn1rO!_1oO%i1qO~O[1|O!]1zO!^)VX~O!^1}O~O`2POa%nO'z%nO~O(T#nO(VTO(YUO~O#S$dO#`$eO$Q$eOP(gXR(gX[(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~Oj2SO&[2TOa(gX~P$3pOj2SO#`$eO&[2TO~Oa2VO~P%[Oa2XO~O&e2[OP&ciQ&ciS&ciY&cia&cid&cie&cil&cip&cir&cis&cit&ciz&ci|&ci!O&ci!S&ci!W&ci!X&ci!_&ci!i&ci!l&ci!o&ci!p&ci!q&ci!s&ci!u&ci!x&ci!|&ci$W&ci$n&ci%h&ci%j&ci%l&ci%m&ci%n&ci%q&ci%s&ci%v&ci%w&ci%y&ci&W&ci&^&ci&`&ci&b&ci&d&ci&g&ci&m&ci&s&ci&u&ci&w&ci&y&ci&{&ci'w&ci(T&ci(V&ci(Y&ci(a&ci(o&ci!^&cib&ci&j&ci~Ob2bO!^2`O&j2aO~P`O!_XO!l2dO~O&q,{OP&liQ&liS&liY&lia&lid&lie&lil&lip&lir&lis&lit&liz&li|&li!O&li!S&li!W&li!X&li!_&li!i&li!l&li!o&li!p&li!q&li!s&li!u&li!x&li!|&li$W&li$n&li%h&li%j&li%l&li%m&li%n&li%q&li%s&li%v&li%w&li%y&li&W&li&^&li&`&li&b&li&d&li&g&li&m&li&s&li&u&li&w&li&y&li&{&li'w&li(T&li(V&li(Y&li(a&li(o&li!^&li&e&lib&li&j&li~O!Y2jO~O!]!aa!^!aa~P#BwOs!nO!S!oO![2pO(e!mO!]'XX!^'XX~P@nO!]-]O!^(ia~O!]'_X!^'_X~P!9|O!]-`O!^(xa~O!^2wO~P'_Oa%nO#`3QO'z%nO~Oa%nO!g#vO#`3QO'z%nO~Oa%nO!g#vO!p3UO#`3QO'z%nO(r'pO~Oa%nO'z%nO~P!:tO!]$_Ov$qa~O!Y'Wi!]'Wi~P!:tO!](VO!Y(hi~O!](^O!Y(vi~O!Y(wi!](wi~P!:tO!](ti!k(tia(ti'z(ti~P!:tO#`3WO!](ti!k(tia(ti'z(ti~O!](jO!k(si~O!S%hO!_%iO!|]O#i3]O#j3[O(T%gO~O!S%hO!_%iO#j3[O(T%gO~On3dO!_'`O%i3cO~Oh%VOn3dO!_'`O%i3cO~O#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aav%aa!_%aa%i%aa!g%aa~P#L{O#k%caP%caR%ca[%caa%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%cav%ca!_%ca%i%ca!g%ca~P#MnO#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!]%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aa#`%aav%aa!_%aa%i%aa!g%aa~P#/sO#k%caP%caR%ca[%caa%caj%car%ca!S%ca!]%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%ca#`%cav%ca!_%ca%i%ca!g%ca~P#/sO#k}aP}a[}aa}aj}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a'z}a(a}a(r}a!k}a!Y}a'w}av}a!_}a%i}a!g}a~P$(cO#k$saP$saR$sa[$saa$saj$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa'z$sa(a$sa(r$sa!k$sa!Y$sa'w$sav$sa!_$sa%i$sa!g$sa~P$)_O#k$uaP$uaR$ua[$uaa$uaj$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua'z$ua(a$ua(r$ua!k$ua!Y$ua'w$uav$ua!_$ua%i$ua!g$ua~P$*QO#k%TaP%TaR%Ta[%Taa%Taj%Tar%Ta!S%Ta!]%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta'z%Ta(a%Ta(r%Ta!k%Ta!Y%Ta'w%Ta#`%Tav%Ta!_%Ta%i%Ta!g%Ta~P#/sOa#cq!]#cq'z#cq'w#cq!Y#cq!k#cqv#cq!_#cq%i#cq!g#cq~P!:tO![3lO!]'YX!k'YX~P%[O!].tO!k(ka~O!].tO!k(ka~P!:tO!Y3oO~O$O!na!^!na~PKlO$O!ja!]!ja!^!ja~P#BwO$O!ra!^!ra~P!=[O$O!ta!^!ta~P!?rOg']X!]']X~P!,TO!]/POg(pa~OSfO!_4TO$d4UO~O!^4YO~Ov4ZO~P#/sOa$mq!]$mq'z$mq'w$mq!Y$mq!k$mqv$mq!_$mq%i$mq!g$mq~P!:tO!Y4]O~P!&zO!S4^O~O!Q*OO'y*PO(z%POn'ia(y'ia!]'ia#`'ia~Og'ia$O'ia~P%-fO!Q*OO'y*POn'ka(y'ka(z'ka!]'ka#`'ka~Og'ka$O'ka~P%.XO(r$YO~P#/sO!YfX!Y$zX!]fX!]$zX!g%RX#`fX~P!0SOp%WO(T=WO~P!1uOp4bO!S%hO![4aO!_%iO(T%gO!]'eX!k'eX~O!]/pO!k)Oa~O!]/pO!g#vO!k)Oa~O!]/pO!g#vO(r'pO!k)Oa~Og$|i!]$|i#`$|i$O$|i~P!1WO![4jO!Y'gX!]'gX~P!3tO!]/yO!Y)Pa~O!]/yO!Y)Pa~P#/sOP]XR]X[]Xj]Xr]X!Q]X!S]X!Y]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~Oj%YX!g%YX~P%2OOj4oO!g#vO~Oh%VO!g#vO!l%eO~Oh%VOr4tO!l%eO(r'pO~Or4yO!g#vO(r'pO~Os!nO!S4zO(VTO(YUO(e!mO~O(y$}On%ai!Q%ai'y%ai(z%ai!]%ai#`%ai~Og%ai$O%ai~P%5oO(z%POn%ci!Q%ci'y%ci(y%ci!]%ci#`%ci~Og%ci$O%ci~P%6bOg(_i!](_i~P!1WO#`5QOg(_i!](_i~P!1WO!k5VO~Oa$oq!]$oq'z$oq'w$oq!Y$oq!k$oqv$oq!_$oq%i$oq!g$oq~P!:tO!Y5ZO~O!]5[O!_)QX~P#/sOa$zX!_$zX%^]X'z$zX!]$zX~P!0SO%^5_OaoX!_oX'zoX!]oX~P$#OOp5`O(T#nO~O%^5_O~Ob5fO%j5gO(T+qO(VTO(YUO!]'tX!^'tX~O!]1TO!^)Xa~O[5kO~O`5lO~O[5pO~Oa%nO'z%nO~P#/sO!]5uO#`5wO!^)UX~O!^5xO~Or6OOs!nO!S*iO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!pO#W!pO#X!pO#[5}O#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O!^5|O~P%;eOn6TO!_1oO%i6SO~Oh%VOn6TO!_1oO%i6SO~Ob6[O(T#nO(VTO(YUO!]'sX!^'sX~O!]1zO!^)Va~O(VTO(YUO(e6^O~O`6bO~Oj6eO&[6fO~PNXO!k6gO~P%[Oa6iO~Oa6iO~P%[Ob2bO!^6nO&j2aO~P`O!g6pO~O!g6rOh(ji!](ji!^(ji!g(ji!l(jir(ji(r(ji~O!]#hi!^#hi~P#BwO#`6sO!]#hi!^#hi~O!]!ai!^!ai~P#BwOa%nO#`6|O'z%nO~Oa%nO!g#vO#`6|O'z%nO~O!](tq!k(tqa(tq'z(tq~P!:tO!](jO!k(sq~O!S%hO!_%iO#j7TO(T%gO~O!_'`O%i7WO~On7[O!_'`O%i7WO~O#k'iaP'iaR'ia['iaa'iaj'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia'z'ia(a'ia(r'ia!k'ia!Y'ia'w'iav'ia!_'ia%i'ia!g'ia~P%-fO#k'kaP'kaR'ka['kaa'kaj'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka'z'ka(a'ka(r'ka!k'ka!Y'ka'w'kav'ka!_'ka%i'ka!g'ka~P%.XO#k$|iP$|iR$|i[$|ia$|ij$|ir$|i!S$|i!]$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i'z$|i(a$|i(r$|i!k$|i!Y$|i'w$|i#`$|iv$|i!_$|i%i$|i!g$|i~P#/sO#k%aiP%aiR%ai[%aia%aij%air%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai'z%ai(a%ai(r%ai!k%ai!Y%ai'w%aiv%ai!_%ai%i%ai!g%ai~P%5oO#k%ciP%ciR%ci[%cia%cij%cir%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci'z%ci(a%ci(r%ci!k%ci!Y%ci'w%civ%ci!_%ci%i%ci!g%ci~P%6bO!]'Ya!k'Ya~P!:tO!].tO!k(ki~O$O#ci!]#ci!^#ci~P#BwOP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mij#mir#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#n#mi~P%NdO#n<_O~P%NdOP$[OR#zOr<kO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO[#mij#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#r#mi~P&!lO#r<aO~P&!lOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO(aVO#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#v#mi~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO(aVO(z#}O#z#mi#{#mi$O#mi(r#mi(y#mi!]#mi!^#mi~O#x<eO~P&&uO#x#mi~P&&uO#v<cO~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO(aVO(y#|O(z#}O#{#mi$O#mi(r#mi!]#mi!^#mi~O#z#mi~P&)UO#z<gO~P&)UOa#|y!]#|y'z#|y'w#|y!Y#|y!k#|yv#|y!_#|y%i#|y!g#|y~P!:tO[#mij#mir#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi!]#mi!^#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO(y#mi(z#mi~P&,QOn>^O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P&,QO#S$dOP(`XR(`X[(`Xj(`Xn(`Xr(`X!Q(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X$O(`X'y(`X(a(`X(r(`X(y(`X(z(`X!](`X!^(`X~O$O$Pi!]$Pi!^$Pi~P#BwO$O!ri!^!ri~P$+oOg']a!]']a~P!1WO!^7nO~O!]'da!^'da~P#BwO!Y7oO~P#/sO!g#vO(r'pO!]'ea!k'ea~O!]/pO!k)Oi~O!]/pO!g#vO!k)Oi~Og$|q!]$|q#`$|q$O$|q~P!1WO!Y'ga!]'ga~P#/sO!g7vO~O!]/yO!Y)Pi~P#/sO!]/yO!Y)Pi~O!Y7yO~Oh%VOr8OO!l%eO(r'pO~Oj8QO!g#vO~Or8TO!g#vO(r'pO~O!Q*OO'y*PO(z%POn'ja(y'ja!]'ja#`'ja~Og'ja$O'ja~P&5RO!Q*OO'y*POn'la(y'la(z'la!]'la#`'la~Og'la$O'la~P&5tOg(_q!](_q~P!1WO#`8VOg(_q!](_q~P!1WO!Y8WO~Og%Oq!]%Oq#`%Oq$O%Oq~P!1WOa$oy!]$oy'z$oy'w$oy!Y$oy!k$oyv$oy!_$oy%i$oy!g$oy~P!:tO!g6rO~O!]5[O!_)Qa~O!_'`OP$TaR$Ta[$Taj$Tar$Ta!Q$Ta!S$Ta!]$Ta!l$Ta!p$Ta#R$Ta#n$Ta#o$Ta#p$Ta#q$Ta#r$Ta#s$Ta#t$Ta#u$Ta#v$Ta#x$Ta#z$Ta#{$Ta(a$Ta(r$Ta(y$Ta(z$Ta~O%i7WO~P&8fO%^8[Oa%[i!_%[i'z%[i!]%[i~Oa#cy!]#cy'z#cy'w#cy!Y#cy!k#cyv#cy!_#cy%i#cy!g#cy~P!:tO[8^O~Ob8`O(T+qO(VTO(YUO~O!]1TO!^)Xi~O`8dO~O(e(|O!]'pX!^'pX~O!]5uO!^)Ua~O!^8nO~P%;eO(o!sO~P$&YO#[8oO~O!_1oO~O!_1oO%i8qO~On8tO!_1oO%i8qO~O[8yO!]'sa!^'sa~O!]1zO!^)Vi~O!k8}O~O!k9OO~O!k9RO~O!k9RO~P%[Oa9TO~O!g9UO~O!k9VO~O!](wi!^(wi~P#BwOa%nO#`9_O'z%nO~O!](ty!k(tya(ty'z(ty~P!:tO!](jO!k(sy~O%i9bO~P&8fO!_'`O%i9bO~O#k$|qP$|qR$|q[$|qa$|qj$|qr$|q!S$|q!]$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q'z$|q(a$|q(r$|q!k$|q!Y$|q'w$|q#`$|qv$|q!_$|q%i$|q!g$|q~P#/sO#k'jaP'jaR'ja['jaa'jaj'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja'z'ja(a'ja(r'ja!k'ja!Y'ja'w'jav'ja!_'ja%i'ja!g'ja~P&5RO#k'laP'laR'la['laa'laj'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la'z'la(a'la(r'la!k'la!Y'la'w'lav'la!_'la%i'la!g'la~P&5tO#k%OqP%OqR%Oq[%Oqa%Oqj%Oqr%Oq!S%Oq!]%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq'z%Oq(a%Oq(r%Oq!k%Oq!Y%Oq'w%Oq#`%Oqv%Oq!_%Oq%i%Oq!g%Oq~P#/sO!]'Yi!k'Yi~P!:tO$O#cq!]#cq!^#cq~P#BwO(y$}OP%aaR%aa[%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa$O%aa(a%aa(r%aa!]%aa!^%aa~On%aa!Q%aa'y%aa(z%aa~P&IyO(z%POP%caR%ca[%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca$O%ca(a%ca(r%ca!]%ca!^%ca~On%ca!Q%ca'y%ca(y%ca~P&LQOn>^O!Q*OO'y*PO(z%PO~P&IyOn>^O!Q*OO'y*PO(y$}O~P&LQOR0kO!Q0kO!S0lO#S$dOP}a[}aj}an}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a$O}a'y}a(a}a(r}a(y}a(z}a!]}a!^}a~O!Q*OO'y*POP$saR$sa[$saj$san$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa$O$sa(a$sa(r$sa(y$sa(z$sa!]$sa!^$sa~O!Q*OO'y*POP$uaR$ua[$uaj$uan$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua$O$ua(a$ua(r$ua(y$ua(z$ua!]$ua!^$ua~On>^O!Q*OO'y*PO(y$}O(z%PO~OP%TaR%Ta[%Taj%Tar%Ta!S%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta$O%Ta(a%Ta(r%Ta!]%Ta!^%Ta~P''VO$O$mq!]$mq!^$mq~P#BwO$O$oq!]$oq!^$oq~P#BwO!^9oO~O$O9pO~P!1WO!g#vO!]'ei!k'ei~O!g#vO(r'pO!]'ei!k'ei~O!]/pO!k)Oq~O!Y'gi!]'gi~P#/sO!]/yO!Y)Pq~Or9wO!g#vO(r'pO~O[9yO!Y9xO~P#/sO!Y9xO~Oj:PO!g#vO~Og(_y!](_y~P!1WO!]'na!_'na~P#/sOa%[q!_%[q'z%[q!]%[q~P#/sO[:UO~O!]1TO!^)Xq~O`:YO~O#`:ZO!]'pa!^'pa~O!]5uO!^)Ui~P#BwO!S:]O~O!_1oO%i:`O~O(VTO(YUO(e:eO~O!]1zO!^)Vq~O!k:hO~O!k:iO~O!k:jO~O!k:jO~P%[O#`:mO!]#hy!^#hy~O!]#hy!^#hy~P#BwO%i:rO~P&8fO!_'`O%i:rO~O$O#|y!]#|y!^#|y~P#BwOP$|iR$|i[$|ij$|ir$|i!S$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i$O$|i(a$|i(r$|i!]$|i!^$|i~P''VO!Q*OO'y*PO(z%POP'iaR'ia['iaj'ian'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia$O'ia(a'ia(r'ia(y'ia!]'ia!^'ia~O!Q*OO'y*POP'kaR'ka['kaj'kan'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka$O'ka(a'ka(r'ka(y'ka(z'ka!]'ka!^'ka~O(y$}OP%aiR%ai[%aij%ain%air%ai!Q%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai$O%ai'y%ai(a%ai(r%ai(z%ai!]%ai!^%ai~O(z%POP%ciR%ci[%cij%cin%cir%ci!Q%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci$O%ci'y%ci(a%ci(r%ci(y%ci!]%ci!^%ci~O$O$oy!]$oy!^$oy~P#BwO$O#cy!]#cy!^#cy~P#BwO!g#vO!]'eq!k'eq~O!]/pO!k)Oy~O!Y'gq!]'gq~P#/sOr:|O!g#vO(r'pO~O[;QO!Y;PO~P#/sO!Y;PO~Og(_!R!](_!R~P!1WOa%[y!_%[y'z%[y!]%[y~P#/sO!]1TO!^)Xy~O!]5uO!^)Uq~O(T;XO~O!_1oO%i;[O~O!k;_O~O%i;dO~P&8fOP$|qR$|q[$|qj$|qr$|q!S$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q$O$|q(a$|q(r$|q!]$|q!^$|q~P''VO!Q*OO'y*PO(z%POP'jaR'ja['jaj'jan'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja$O'ja(a'ja(r'ja(y'ja!]'ja!^'ja~O!Q*OO'y*POP'laR'la['laj'lan'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la$O'la(a'la(r'la(y'la(z'la!]'la!^'la~OP%OqR%Oq[%Oqj%Oqr%Oq!S%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq$O%Oq(a%Oq(r%Oq!]%Oq!^%Oq~P''VOg%e!Z!]%e!Z#`%e!Z$O%e!Z~P!1WO!Y;hO~P#/sOr;iO!g#vO(r'pO~O[;kO!Y;hO~P#/sO!]'pq!^'pq~P#BwO!]#h!Z!^#h!Z~P#BwO#k%e!ZP%e!ZR%e!Z[%e!Za%e!Zj%e!Zr%e!Z!S%e!Z!]%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z'z%e!Z(a%e!Z(r%e!Z!k%e!Z!Y%e!Z'w%e!Z#`%e!Zv%e!Z!_%e!Z%i%e!Z!g%e!Z~P#/sOr;tO!g#vO(r'pO~O!Y;uO~P#/sOr;|O!g#vO(r'pO~O!Y;}O~P#/sOP%e!ZR%e!Z[%e!Zj%e!Zr%e!Z!S%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z$O%e!Z(a%e!Z(r%e!Z!]%e!Z!^%e!Z~P''VOr<QO!g#vO(r'pO~Ov(fX~P1qO!Q%rO~P!)[O(U!lO~P!)[O!YfX!]fX#`fX~P%2OOP]XR]X[]Xj]Xr]X!Q]X!S]X!]]X!]fX!l]X!p]X#R]X#S]X#`]X#`fX#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~O!gfX!k]X!kfX(rfX~P'LTOP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_XO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]<iO!^$qa~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<tO!S${O!_$|O!i>WO!l$xO#j<zO$W%`O$t<vO$v<xO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Ol)dO~P(!yOr!eX(r!eX~P#!iOr(jX(r(jX~P##[O!^]X!^fX~P'LTO!YfX!Y$zX!]fX!]$zX#`fX~P!0SO#k<^O~O!g#vO#k<^O~O#`<nO~Oj<bO~O#`=OO!](wX!^(wX~O#`<nO!](uX!^(uX~O#k=PO~Og=RO~P!1WO#k=XO~O#k=YO~Og=RO(T&ZO~O!g#vO#k=ZO~O!g#vO#k=PO~O$O=[O~P#BwO#k=]O~O#k=^O~O#k=cO~O#k=dO~O#k=eO~O#k=fO~O$O=gO~P!1WO$O=hO~P!1WOl=sO~P7eOk#S#T#U#W#X#[#i#j#u$n$t$v$y%]%^%h%i%j%q%s%v%w%y%{~(OT#o!X'|(U#ps#n#qr!Q'}$]'}(T$_(e~",
        goto: "$9Y)]PPPPPP)^PP)aP)rP+W/]PPPP6mPP7TPP=QPPP@tPA^PA^PPPA^PCfPA^PA^PA^PCjPCoPD^PIWPPPI[PPPPI[L_PPPLeMVPI[PI[PP! eI[PPPI[PI[P!#lI[P!'S!(X!(bP!)U!)Y!)U!,gPPPPPPP!-W!(XPP!-h!/YP!2iI[I[!2n!5z!:h!:h!>gPPP!>oI[PPPPPPPPP!BOP!C]PPI[!DnPI[PI[I[I[I[I[PI[!FQP!I[P!LbP!Lf!Lp!Lt!LtP!IXP!Lx!LxP#!OP#!SI[PI[#!Y#%_CjA^PA^PA^A^P#&lA^A^#)OA^#+vA^#.SA^A^#.r#1W#1W#1]#1f#1W#1qPP#1WPA^#2ZA^#6YA^A^6mPPP#:_PPP#:x#:xP#:xP#;`#:xPP#;fP#;]P#;]#;y#;]#<e#<k#<n)aP#<q)aP#<z#<z#<zP)aP)aP)aP)aPP)aP#=Q#=TP#=T)aP#=XP#=[P)aP)aP)aP)aP)aP)a)aPP#=b#=h#=s#=y#>P#>V#>]#>k#>q#>{#?R#?]#?c#?s#?y#@k#@}#AT#AZ#Ai#BO#Cs#DR#DY#Et#FS#Gt#HS#HY#H`#Hf#Hp#Hv#H|#IW#Ij#IpPPPPPPPPPPP#IvPPPPPPP#Jk#Mx$ b$ i$ qPPP$']P$'f$*_$0x$0{$1O$1}$2Q$2X$2aP$2g$2jP$3W$3[$4S$5b$5g$5}PP$6S$6Y$6^$6a$6e$6i$7e$7|$8e$8i$8l$8o$8y$8|$9Q$9UR!|RoqOXst!Z#d%m&r&t&u&w,s,x2[2_Y!vQ'`-e1o5{Q%tvQ%|yQ&T|Q&j!VS'W!e-]Q'f!iS'l!r!yU*k$|*Z*oQ+o%}S+|&V&WQ,d&dQ-c'_Q-m'gQ-u'mQ0[*qQ1b,OQ1y,eR<{<Y%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_S#q]<V!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU+P%]<s<tQ+t&PQ,f&gQ,m&oQ0x+gQ0}+iQ1Y+uQ2R,kQ3`.gQ5`0|Q5f1TQ6[1zQ7Y3dQ8`5gR9e7['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S!S!nQ!r!v!y!z$|'W'_'`'l'm'n*k*o*q*r-]-c-e-u0[0_1o5{5}%[$ti#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q&X|Q'U!eS'[%i-`Q+t&PQ,P&WQ,f&gQ0n+SQ1Y+uQ1_+{Q2Q,jQ2R,kQ5f1TQ5o1aQ6[1zQ6_1|Q6`2PQ8`5gQ8c5lQ8|6bQ:X8dQ:f8yQ;V:YR<}*ZrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R,h&k&z^OPXYstuvwz!Z!`!g!j!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'b'r(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>R>S[#]WZ#W#Z'X(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ%wxQ%{yW&Q|&V&W,OQ&_!TQ'c!hQ'e!iQ(q#sS+n%|%}Q+r&PQ,_&bQ,c&dS-l'f'gQ.i(rQ1R+oQ1X+uQ1Z+vQ1^+zQ1t,`S1x,d,eQ2|-mQ5e1TQ5i1WQ5n1`Q6Z1yQ8_5gQ8b5kQ8f5pQ:T8^R;T:U!U$zi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y!^%yy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{Q+h%wQ,T&[Q,W&]Q,b&dQ.h(qQ1s,_U1w,c,d,eQ3e.iQ6U1tS6Y1x1yQ8x6Z#f>T#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o>U<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hW%Ti%V*y>PS&[!Q&iQ&]!RQ&^!SU*}%[%d=sR,R&Y%]%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^T)z$u){V+P%]<s<tW'[!e%i*Z-`S(}#y#zQ+c%rQ+y&SS.b(m(nQ1j,XQ5T0kR8i5u'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S$i$^c#Y#e%q%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.|.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vT#TV#U'RkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ'Y!eR2q-]!W!nQ!e!r!v!y!z$|'W'_'`'l'm'n*Z*k*o*q*r-]-c-e-u0[0_1o5{5}R1l,ZnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&y!^Q'v!xS(s#u<^Q+l%zQ,]&_Q,^&aQ-j'dQ-w'oS.r(x=PS0q+X=ZQ1P+mQ1n,[Q2c,zQ2e,{Q2m-WQ2z-kQ2}-oS5Y0r=eQ5a1QS5d1S=fQ6t2oQ6x2{Q6}3SQ8]5bQ9Y6vQ9Z6yQ9^7OR:l9V$d$]c#Y#e%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vS(o#p'iQ)P#zS+b%q.|S.c(n(pR3^.d'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS#q]<VQ&t!XQ&u!YQ&w![Q&x!]R2Z,vQ'a!hQ+e%wQ-h'cS.e(q+hQ2x-gW3b.h.i0w0yQ6w2yW7U3_3a3e5^U9a7V7X7ZU:q9c9d9fS;b:p:sQ;p;cR;x;qU!wQ'`-eT5y1o5{!Q_OXZ`st!V!Z#d#h%e%m&i&k&r&t&u&w(j,s,x.[2[2_]!pQ!r'`-e1o5{T#q]<V%^{OPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S(}#y#zS.b(m(n!s=l$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU$fd)_,mS(p#p'iU*v%R(w4OU0m+O.n7gQ5^0xQ7V3`Q9d7YR:s9em!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}Q't!uS(f#g2US-s'k'wQ/s*]Q0R*jQ3U-vQ4f/tQ4r0TQ4s0UQ4x0^Q7r4`S7}4t4vS8R4y4{Q9r7sQ9v7yQ9{8OQ:Q8TS:{9w9xS;g:|;PS;s;h;iS;{;t;uS<P;|;}R<S<QQ#wbQ's!uS(e#g2US(g#m+WQ+Y%fQ+j%xQ+p&OU-r'k't'wQ.W(fU/r*]*`/wQ0S*jQ0V*lQ1O+kQ1u,aS3R-s-vQ3Z.`S4e/s/tQ4n0PS4q0R0^Q4u0WQ6W1vQ7P3US7q4`4bQ7u4fU7|4r4x4{Q8P4wQ8v6XS9q7r7sQ9u7yQ9}8RQ:O8SQ:c8wQ:y9rS:z9v9xQ;S:QQ;^:dS;f:{;PS;r;g;hS;z;s;uS<O;{;}Q<R<PQ<T<SQ=o=jQ={=tR=|=uV!wQ'`-e%^aOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S#wz!j!r=i$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=o>R%^bOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Q%fj!^%xy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{S&Oz!jQ+k%yQ,a&dW1v,b,c,d,eU6X1w1x1yS8w6Y6ZQ:d8x!r=j$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ=t>QR=u>R%QeOPXYstuvw!Z!`!g!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Y#bWZ#W#Z(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ,n&o!p=k$Z$n)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=n'XU']!e%i*ZR2s-`%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ,m&oQ0x+gQ3`.gQ7Y3dR9e7[!b$Tc#Y%q(S(Y(t(y)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!P<d)^)q-Z.|2k2n3p3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!f$Vc#Y%q(S(Y(t(y)W)X)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!T<f)^)q-Z.|2k2n3p3v3w3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!^$Zc#Y%q(S(Y(t(y)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<WQ4_/kz>S)^)q-Z.|2k2n3p4P4X6u7b7k7l8k9X9g9m9n;W;`=vQ>X>ZR>Y>['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS$oh$pR4U/U'XgOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$kf$qQ$ifS)j$l)nR)v$qT$jf$qT)l$l)n'XhOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$oh$pQ$rhR)u$p%^jOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_!s>Q$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S#glOPXZst!Z!`!o#S#d#o#{$n%m&k&n&o&r&t&u&w&{'T'b)O)s*i+]+g,p,s,x-i.g/V/n0]0l1r2S2T2V2X2[2_2a3d4T4z6T6e6f6i7[8t9T!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^Q+T%aQ/c*Oo4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!U$yi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>YQ*c$zU*l$|*Z*oQ+U%bQ0W*m#f=q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n=r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hQ=w>TQ=x>UQ=y>VR=z>W!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hnoOXst!Z#d%m&r&t&u&w,s,x2[2_S*f${*YQ-R'OQ-S'QR4i/y%[%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q,U&]Q1h,WQ5s1gR8h5tV*n$|*Z*oU*n$|*Z*oT5z1o5{S0P*i/nQ4w0]T8S4z:]Q+j%xQ0V*lQ1O+kQ1u,aQ6W1vQ8v6XQ:c8wR;^:d!U%Oi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Yx*R$v)e*S*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>OS0`*t0a#f<o#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<p<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!d=S(u)c*[*e.j.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[`=T3}7c7f7j9h:t:w;yS=_.l3iT=`7e9k!U%Qi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y|*T$v)e*U*t+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>OS0b*u0c#f<q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!h=U(u)c*[*e.k.l.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[d=V3}7d7e7j9h9i:t:u:w;yS=a.m3jT=b7f9lrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q&f!UR,p&ornOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R&f!UQ,Y&^R1d,RsnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q1p,_S6R1s1tU8p6P6Q6US:_8r8sS;Y:^:aQ;m;ZR;w;nQ&m!VR,i&iR6_1|R:f8yW&Q|&V&W,OR1Z+vQ&r!WR,s&sR,y&xT2],x2_R,}&yQ,|&yR2f,}Q'y!{R-y'ySsOtQ#dXT%ps#dQ#OTR'{#OQ#RUR'}#RQ){$uR/`){Q#UVR(Q#UQ#XWU(W#X(X.QQ(X#YR.Q(YQ-^'YR2r-^Q.u(yS3m.u3nR3n.vQ-e'`R2v-eY!rQ'`-e1o5{R'j!rQ/Q)eR4S/QU#_W%h*YU(_#_(`.RQ(`#`R.R(ZQ-a']R2t-at`OXst!V!Z#d%m&i&k&r&t&u&w,s,x2[2_S#hZ%eU#r`#h.[R.[(jQ(k#jQ.X(gW.a(k.X3X7RQ3X.YR7R3YQ)n$lR/W)nQ$phR)t$pQ$`cU)a$`-|<jQ-|<WR<j)qQ/q*]W4c/q4d7t9sU4d/r/s/tS7t4e4fR9s7u$e*Q$v(u)c)e*[*e*t*u+Q+R+V.l.m.o.p.q/_/g/i/k/v/|0d0e0v1e3f3g3h3}4R4[4g4h4l4|5O5R5S5W5r7]7^7_7`7e7f7h7i7j7p7w7z8U8X8Z9h9i9j9t9|:R:S:t:u:v:w:x:};R;e;j;v;y=p=}>O>Z>[Q/z*eU4k/z4m7xQ4m/|R7x4lS*o$|*ZR0Y*ox*S$v)e*t*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>O!d.j(u)c*[*e.l.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/h*S.j7ca7c3}7e7f7j9h:t:w;yQ0a*tQ3i.lU4}0a3i9kR9k7e|*U$v)e*t*u+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>O!h.k(u)c*[*e.l.m.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/j*U.k7de7d3}7e7f7j9h9i:t:u:w;yQ0c*uQ3j.mU5P0c3j9lR9l7fQ*z%UR0g*zQ5]0vR8Y5]Q+_%kR0u+_Q5v1jS8j5v:[R:[8kQ,[&_R1m,[Q5{1oR8m5{Q1{,fS6]1{8zR8z6_Q1U+rW5h1U5j8a:VQ5j1XQ8a5iR:V8bQ+w&QR1[+wQ2_,xR6m2_YrOXst#dQ&v!ZQ+a%mQ,r&rQ,t&tQ,u&uQ,w&wQ2Y,sS2],x2_R6l2[Q%opQ&z!_Q&}!aQ'P!bQ'R!cQ'q!uQ+`%lQ+l%zQ,Q&XQ,h&mQ-P&|W-p'k's't'wQ-w'oQ0X*nQ1P+mQ1c,PS2O,i,lQ2g-OQ2h-RQ2i-SQ2}-oW3P-r-s-v-xQ5a1QQ5m1_Q5q1eQ6V1uQ6a2QQ6k2ZU6z3O3R3UQ6}3SQ8]5bQ8e5oQ8g5rQ8l5zQ8u6WQ8{6`S9[6{7PQ9^7OQ:W8cQ:b8vQ:g8|Q:n9]Q;U:XQ;]:cQ;a:oQ;l;VR;o;^Q%zyQ'd!iQ'o!uU+m%{%|%}Q-W'VU-k'e'f'gS-o'k'uQ0Q*jS1Q+n+oQ2o-YS2{-l-mQ3S-tS4p0R0UQ5b1RQ6v2uQ6y2|Q7O3TU7{4r4s4vQ9z7}R;O9{S$wi>PR*{%VU%Ui%V>PR0f*yQ$viS(u#v+iS)c$b$cQ)e$dQ*[$xS*e${*YQ*t%OQ*u%QQ+Q%^Q+R%_Q+V%cQ.l<oQ.m<qQ.o<uQ.p<wQ.q<yQ/_)yQ/g*RQ/i*TQ/k*VQ/v*aS/|*g/mQ0d*wQ0e*xl0v+f,V.f1i1q3c6S7W8q9b:`:r;[;dQ1e,SQ3f=SQ3g=UQ3h=XS3}<l<mQ4R/PS4[/d4^Q4g/xQ4h/yQ4l/{Q4|0`Q5O0bQ5R0iQ5S0jQ5W0oQ5r1fQ7]=]Q7^=_Q7_=aQ7`=cQ7e<pQ7f<rQ7h<vQ7i<xQ7j<zQ7p4_Q7w4jQ7z4oQ8U5QQ8X5[Q8Z5_Q9h=YQ9i=TQ9j=VQ9t7vQ9|8QQ:R8VQ:S8[Q:t=^Q:u=`Q:v=bQ:w=dQ:x9pQ:}9yQ;R:PQ;e=gQ;j;QQ;v;kQ;y=hQ=p>PQ=}>XQ>O>YQ>Z>]R>[>^Q+O%]Q.n<sR7g<tnpOXst!Z#d%m&r&t&u&w,s,x2[2_Q!fPS#fZ#oQ&|!`W'h!o*i0]4zQ(P#SQ)Q#{Q)r$nS,l&k&nQ,q&oQ-O&{S-T'T/nQ-g'bQ.x)OQ/[)sQ0s+]Q0y+gQ2W,pQ2y-iQ3a.gQ4W/VQ5U0lQ6Q1rQ6c2SQ6d2TQ6h2VQ6j2XQ6o2aQ7Z3dQ7m4TQ8s6TQ9P6eQ9Q6fQ9S6iQ9f7[Q:a8tR:k9T#[cOPXZst!Z!`!o#d#o#{%m&k&n&o&r&t&u&w&{'T'b)O*i+]+g,p,s,x-i.g/n0]0l1r2S2T2V2X2[2_2a3d4z6T6e6f6i7[8t9TQ#YWQ#eYQ%quQ%svS%uw!gS(S#W(VQ(Y#ZQ(t#uQ(y#xQ)R$OQ)S$PQ)T$QQ)U$RQ)V$SQ)W$TQ)X$UQ)Y$VQ)Z$WQ)[$XQ)^$ZQ)`$_Q)b$aQ)g$eW)q$n)s/V4TQ+d%tQ+x&RS-Z'X2pQ-x'rS-}(T.PQ.S(]Q.U(dQ.s(xQ.v(zQ.z<UQ.|<XQ.}<YQ/O<]Q/b)}Q0p+XQ2k-UQ2n-XQ3O-qQ3V.VQ3k.tQ3p<^Q3q<_Q3r<`Q3s<aQ3t<bQ3u<cQ3v<dQ3w<eQ3x<fQ3y<gQ3z<hQ3{.{Q3|<kQ4P<nQ4Q<{Q4X<iQ5X0rQ5c1SQ6u=OQ6{3QQ7Q3WQ7a3lQ7b=PQ7k=RQ7l=ZQ8k5wQ9X6sQ9]6|Q9g=[Q9m=eQ9n=fQ:o9_Q;W:ZQ;`:mQ<W#SR=v>SR#[WR'Z!el!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}S'V!e-]U*j$|*Z*oS-Y'W'_S0U*k*qQ0^*rQ2u-cQ4v0[R4{0_R({#xQ!fQT-d'`-e]!qQ!r'`-e1o5{Q#p]R'i<VR)f$dY!uQ'`-e1o5{Q'k!rS'u!v!yS'w!z5}S-t'l'mQ-v'nR3T-uT#kZ%eS#jZ%eS%km,oU(g#h#i#lS.Y(h(iQ.^(jQ0t+^Q3Y.ZU3Z.[.]._S7S3[3]R9`7Td#^W#W#Z%h(T(^*Y+Z.T/mr#gZm#h#i#l%e(h(i(j+^.Z.[.]._3[3]7TS*]$x*bQ/t*^Q2U,oQ2l-VQ4`/pQ6q2dQ7s4aQ9W6rT=m'X+[V#aW%h*YU#`W%h*YS(U#W(^U(Z#Z+Z/mS-['X+[T.O(T.TV'^!e%i*ZQ$lfR)x$qT)m$l)nR4V/UT*_$x*bT*h${*YQ0w+fQ1g,VQ3_.fQ5t1iQ6P1qQ7X3cQ8r6SQ9c7WQ:^8qQ:p9bQ;Z:`Q;c:rQ;n;[R;q;dnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&l!VR,h&itmOXst!U!V!Z#d%m&i&r&t&u&w,s,x2[2_R,o&oT%lm,oR1k,XR,g&gQ&U|S+}&V&WR1^,OR+s&PT&p!W&sT&q!W&sT2^,x2_",
        nodeNames: "\u26a0 ArithOp ArithOp ?. JSXStartTag LineComment BlockComment Script Hashbang ExportDeclaration export Star as VariableName String Escape from ; default FunctionDeclaration async function VariableDefinition > < TypeParamList in out const TypeDefinition extends ThisType this LiteralType ArithOp Number BooleanLiteral TemplateType InterpolationEnd Interpolation InterpolationStart NullType null VoidType void TypeofType typeof MemberExpression . PropertyName [ TemplateString Escape Interpolation super RegExp ] ArrayExpression Spread , } { ObjectExpression Property async get set PropertyDefinition Block : NewTarget new NewExpression ) ( ArgList UnaryExpression delete LogicOp BitOp YieldExpression yield AwaitExpression await ParenthesizedExpression ClassExpression class ClassBody MethodDeclaration Decorator @ MemberExpression PrivatePropertyName CallExpression TypeArgList CompareOp < declare Privacy static abstract override PrivatePropertyDefinition PropertyDeclaration readonly accessor Optional TypeAnnotation Equals StaticBlock FunctionExpression ArrowFunction ParamList ParamList ArrayPattern ObjectPattern PatternProperty Privacy readonly Arrow MemberExpression BinaryExpression ArithOp ArithOp ArithOp ArithOp BitOp CompareOp instanceof satisfies CompareOp BitOp BitOp BitOp LogicOp LogicOp ConditionalExpression LogicOp LogicOp AssignmentExpression UpdateOp PostfixExpression CallExpression InstantiationExpression TaggedTemplateExpression DynamicImport import ImportMeta JSXElement JSXSelfCloseEndTag JSXSelfClosingTag JSXIdentifier JSXBuiltin JSXIdentifier JSXNamespacedName JSXMemberExpression JSXSpreadAttribute JSXAttribute JSXAttributeValue JSXEscape JSXEndTag JSXOpenTag JSXFragmentTag JSXText JSXEscape JSXStartCloseTag JSXCloseTag PrefixCast < ArrowFunction TypeParamList SequenceExpression InstantiationExpression KeyofType keyof UniqueType unique ImportType InferredType infer TypeName ParenthesizedType FunctionSignature ParamList NewSignature IndexedType TupleType Label ArrayType ReadonlyType ObjectType MethodType PropertyType IndexSignature PropertyDefinition CallSignature TypePredicate asserts is NewSignature new UnionType LogicOp IntersectionType LogicOp ConditionalType ParameterizedType ClassDeclaration abstract implements type VariableDeclaration let var using TypeAliasDeclaration InterfaceDeclaration interface EnumDeclaration enum EnumBody NamespaceDeclaration namespace module AmbientDeclaration declare GlobalDeclaration global ClassDeclaration ClassBody AmbientFunctionDeclaration ExportGroup VariableName VariableName ImportDeclaration defer ImportGroup ForStatement for ForSpec ForInSpec ForOfSpec of WhileStatement while WithStatement with DoStatement do IfStatement if else SwitchStatement switch SwitchBody CaseLabel case DefaultLabel TryStatement try CatchClause catch FinallyClause finally ReturnStatement return ThrowStatement throw BreakStatement break ContinueStatement continue DebuggerStatement debugger LabeledStatement ExpressionStatement SingleExpression SingleClassItem",
        maxTerm: 380,
        context: XP,
        nodeProps: [
          ["isolate", -8, 5, 6, 14, 37, 39, 51, 53, 55, ""],
          ["group", -26, 9, 17, 19, 68, 207, 211, 215, 216, 218, 221, 224, 234, 237, 243, 245, 247, 249, 252, 258, 264, 266, 268, 270, 272, 274, 275, "Statement", -34, 13, 14, 32, 35, 36, 42, 51, 54, 55, 57, 62, 70, 72, 76, 80, 82, 84, 85, 110, 111, 120, 121, 136, 139, 141, 142, 143, 144, 145, 147, 148, 167, 169, 171, "Expression", -23, 31, 33, 37, 41, 43, 45, 173, 175, 177, 178, 180, 181, 182, 184, 185, 186, 188, 189, 190, 201, 203, 205, 206, "Type", -3, 88, 103, 109, "ClassItem"],
          ["openedBy", 23, "<", 38, "InterpolationStart", 56, "[", 60, "{", 73, "(", 160, "JSXStartCloseTag"],
          ["closedBy", -2, 24, 168, ">", 40, "InterpolationEnd", 50, "]", 61, "}", 74, ")", 165, "JSXEndTag"]
        ],
        propSources: [eP],
        skippedNodes: [0, 5, 6, 278],
        repeatNodeCount: 37,
        tokenData: "$Fq07[R!bOX%ZXY+gYZ-yZ[+g[]%Z]^.c^p%Zpq+gqr/mrs3cst:_tuEruvJSvwLkwx! Yxy!'iyz!(sz{!)}{|!,q|}!.O}!O!,q!O!P!/Y!P!Q!9j!Q!R#:O!R![#<_![!]#I_!]!^#Jk!^!_#Ku!_!`$![!`!a$$v!a!b$*T!b!c$,r!c!}Er!}#O$-|#O#P$/W#P#Q$4o#Q#R$5y#R#SEr#S#T$7W#T#o$8b#o#p$<r#p#q$=h#q#r$>x#r#s$@U#s$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$I|Er$I|$I}$Dk$I}$JO$Dk$JO$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr(n%d_$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z&j&hT$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c&j&zP;=`<%l&c'|'U]$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!b(SU(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!b(iP;=`<%l'}'|(oP;=`<%l&}'[(y]$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(rp)wU(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)rp*^P;=`<%l)r'[*dP;=`<%l(r#S*nX(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g#S+^P;=`<%l*g(n+dP;=`<%l%Z07[+rq$i&j(Wp(Z!b'|0/lOX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p$f%Z$f$g+g$g#BY%Z#BY#BZ+g#BZ$IS%Z$IS$I_+g$I_$JT%Z$JT$JU+g$JU$KV%Z$KV$KW+g$KW&FU%Z&FU&FV+g&FV;'S%Z;'S;=`+a<%l?HT%Z?HT?HU+g?HUO%Z07[.ST(X#S$i&j'}0/lO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c07[.n_$i&j(Wp(Z!b'}0/lOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)3p/x`$i&j!p),Q(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW1V`#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`2X!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW2d_#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At3l_(V':f$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k(^4r_$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k&z5vX$i&jOr5qrs6cs!^5q!^!_6y!_#o5q#o#p6y#p;'S5q;'S;=`7h<%lO5q&z6jT$d`$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c`6|TOr6yrs7]s;'S6y;'S;=`7b<%lO6y`7bO$d``7eP;=`<%l6y&z7kP;=`<%l5q(^7w]$d`$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!r8uZ(Z!bOY8pYZ6yZr8prs9hsw8pwx6yx#O8p#O#P6y#P;'S8p;'S;=`:R<%lO8p!r9oU$d`(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!r:UP;=`<%l8p(^:[P;=`<%l4k%9[:hh$i&j(Wp(Z!bOY%ZYZ&cZq%Zqr<Srs&}st%ZtuCruw%Zwx(rx!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr(r<__WS$i&j(Wp(Z!bOY<SYZ&cZr<Srs=^sw<Swx@nx!^<S!^!_Bm!_#O<S#O#P>`#P#o<S#o#pBm#p;'S<S;'S;=`Cl<%lO<S(Q=g]WS$i&j(Z!bOY=^YZ&cZw=^wx>`x!^=^!^!_?q!_#O=^#O#P>`#P#o=^#o#p?q#p;'S=^;'S;=`@h<%lO=^&n>gXWS$i&jOY>`YZ&cZ!^>`!^!_?S!_#o>`#o#p?S#p;'S>`;'S;=`?k<%lO>`S?XSWSOY?SZ;'S?S;'S;=`?e<%lO?SS?hP;=`<%l?S&n?nP;=`<%l>`!f?xWWS(Z!bOY?qZw?qwx?Sx#O?q#O#P?S#P;'S?q;'S;=`@b<%lO?q!f@eP;=`<%l?q(Q@kP;=`<%l=^'`@w]WS$i&j(WpOY@nYZ&cZr@nrs>`s!^@n!^!_Ap!_#O@n#O#P>`#P#o@n#o#pAp#p;'S@n;'S;=`Bg<%lO@ntAwWWS(WpOYApZrAprs?Ss#OAp#O#P?S#P;'SAp;'S;=`Ba<%lOAptBdP;=`<%lAp'`BjP;=`<%l@n#WBvYWS(Wp(Z!bOYBmZrBmrs?qswBmwxApx#OBm#O#P?S#P;'SBm;'S;=`Cf<%lOBm#WCiP;=`<%lBm(rCoP;=`<%l<S%9[C}i$i&j(o%1l(Wp(Z!bOY%ZYZ&cZr%Zrs&}st%ZtuCruw%Zwx(rx!Q%Z!Q![Cr![!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr%9[EoP;=`<%lCr07[FRk$i&j(Wp(Z!b$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr+dHRk$i&j(Wp(Z!b$]#tOY%ZYZ&cZr%Zrs&}st%ZtuGvuw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Gv![!^%Z!^!_*g!_!c%Z!c!}Gv!}#O%Z#O#P&c#P#R%Z#R#SGv#S#T%Z#T#oGv#o#p*g#p$g%Z$g;'SGv;'S;=`Iv<%lOGv+dIyP;=`<%lGv07[JPP;=`<%lEr(KWJ_`$i&j(Wp(Z!b#p(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWKl_$i&j$Q(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,#xLva(z+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sv%ZvwM{wx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWNW`$i&j#z(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At! c_(Y';W$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b'l!!i_$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b&z!#mX$i&jOw!#hwx6cx!^!#h!^!_!$Y!_#o!#h#o#p!$Y#p;'S!#h;'S;=`!$r<%lO!#h`!$]TOw!$Ywx7]x;'S!$Y;'S;=`!$l<%lO!$Y`!$oP;=`<%l!$Y&z!$uP;=`<%l!#h'l!%R]$d`$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r!Q!&PZ(WpOY!%zYZ!$YZr!%zrs!$Ysw!%zwx!&rx#O!%z#O#P!$Y#P;'S!%z;'S;=`!']<%lO!%z!Q!&yU$d`(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)r!Q!'`P;=`<%l!%z'l!'fP;=`<%l!!b/5|!'t_!l/.^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#&U!)O_!k!Lf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z-!n!*[b$i&j(Wp(Z!b(U%&f#q(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rxz%Zz{!+d{!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW!+o`$i&j(Wp(Z!b#n(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;x!,|`$i&j(Wp(Z!br+4YOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,$U!.Z_!]+Jf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!/ec$i&j(Wp(Z!b!Q.2^OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!0p!P!Q%Z!Q![!3Y![!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!0ya$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!2O!P!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!2Z_![!L^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!3eg$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!3Y![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S!3Y#S#X%Z#X#Y!4|#Y#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!5Vg$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx{%Z{|!6n|}%Z}!O!6n!O!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!6wc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!8_c$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!9uf$i&j(Wp(Z!b#o(ChOY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcxz!;Zz{#-}{!P!;Z!P!Q#/d!Q!^!;Z!^!_#(i!_!`#7S!`!a#8i!a!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z?O!;fb$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z>^!<w`$i&j(Z!b!X7`OY!<nYZ&cZw!<nwx!=yx!P!<n!P!Q!Eq!Q!^!<n!^!_!Gr!_!}!<n!}#O!KS#O#P!Dy#P#o!<n#o#p!Gr#p;'S!<n;'S;=`!L]<%lO!<n<z!>Q^$i&j!X7`OY!=yYZ&cZ!P!=y!P!Q!>|!Q!^!=y!^!_!@c!_!}!=y!}#O!CW#O#P!Dy#P#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!?Td$i&j!X7`O!^&c!_#W&c#W#X!>|#X#Z&c#Z#[!>|#[#]&c#]#^!>|#^#a&c#a#b!>|#b#g&c#g#h!>|#h#i&c#i#j!>|#j#k!>|#k#m&c#m#n!>|#n#o&c#p;'S&c;'S;=`&w<%lO&c7`!@hX!X7`OY!@cZ!P!@c!P!Q!AT!Q!}!@c!}#O!Ar#O#P!Bq#P;'S!@c;'S;=`!CQ<%lO!@c7`!AYW!X7`#W#X!AT#Z#[!AT#]#^!AT#a#b!AT#g#h!AT#i#j!AT#j#k!AT#m#n!AT7`!AuVOY!ArZ#O!Ar#O#P!B[#P#Q!@c#Q;'S!Ar;'S;=`!Bk<%lO!Ar7`!B_SOY!ArZ;'S!Ar;'S;=`!Bk<%lO!Ar7`!BnP;=`<%l!Ar7`!BtSOY!@cZ;'S!@c;'S;=`!CQ<%lO!@c7`!CTP;=`<%l!@c<z!C][$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#O!CW#O#P!DR#P#Q!=y#Q#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DWX$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DvP;=`<%l!CW<z!EOX$i&jOY!=yYZ&cZ!^!=y!^!_!@c!_#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!EnP;=`<%l!=y>^!Ezl$i&j(Z!b!X7`OY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#W&}#W#X!Eq#X#Z&}#Z#[!Eq#[#]&}#]#^!Eq#^#a&}#a#b!Eq#b#g&}#g#h!Eq#h#i&}#i#j!Eq#j#k!Eq#k#m&}#m#n!Eq#n#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}8r!GyZ(Z!b!X7`OY!GrZw!Grwx!@cx!P!Gr!P!Q!Hl!Q!}!Gr!}#O!JU#O#P!Bq#P;'S!Gr;'S;=`!J|<%lO!Gr8r!Hse(Z!b!X7`OY'}Zw'}x#O'}#P#W'}#W#X!Hl#X#Z'}#Z#[!Hl#[#]'}#]#^!Hl#^#a'}#a#b!Hl#b#g'}#g#h!Hl#h#i'}#i#j!Hl#j#k!Hl#k#m'}#m#n!Hl#n;'S'};'S;=`(f<%lO'}8r!JZX(Z!bOY!JUZw!JUwx!Arx#O!JU#O#P!B[#P#Q!Gr#Q;'S!JU;'S;=`!Jv<%lO!JU8r!JyP;=`<%l!JU8r!KPP;=`<%l!Gr>^!KZ^$i&j(Z!bOY!KSYZ&cZw!KSwx!CWx!^!KS!^!_!JU!_#O!KS#O#P!DR#P#Q!<n#Q#o!KS#o#p!JU#p;'S!KS;'S;=`!LV<%lO!KS>^!LYP;=`<%l!KS>^!L`P;=`<%l!<n=l!Ll`$i&j(Wp!X7`OY!LcYZ&cZr!Lcrs!=ys!P!Lc!P!Q!Mn!Q!^!Lc!^!_# o!_!}!Lc!}#O#%P#O#P!Dy#P#o!Lc#o#p# o#p;'S!Lc;'S;=`#&Y<%lO!Lc=l!Mwl$i&j(Wp!X7`OY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#W(r#W#X!Mn#X#Z(r#Z#[!Mn#[#](r#]#^!Mn#^#a(r#a#b!Mn#b#g(r#g#h!Mn#h#i(r#i#j!Mn#j#k!Mn#k#m(r#m#n!Mn#n#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r8Q# vZ(Wp!X7`OY# oZr# ors!@cs!P# o!P!Q#!i!Q!}# o!}#O#$R#O#P!Bq#P;'S# o;'S;=`#$y<%lO# o8Q#!pe(Wp!X7`OY)rZr)rs#O)r#P#W)r#W#X#!i#X#Z)r#Z#[#!i#[#])r#]#^#!i#^#a)r#a#b#!i#b#g)r#g#h#!i#h#i)r#i#j#!i#j#k#!i#k#m)r#m#n#!i#n;'S)r;'S;=`*Z<%lO)r8Q#$WX(WpOY#$RZr#$Rrs!Ars#O#$R#O#P!B[#P#Q# o#Q;'S#$R;'S;=`#$s<%lO#$R8Q#$vP;=`<%l#$R8Q#$|P;=`<%l# o=l#%W^$i&j(WpOY#%PYZ&cZr#%Prs!CWs!^#%P!^!_#$R!_#O#%P#O#P!DR#P#Q!Lc#Q#o#%P#o#p#$R#p;'S#%P;'S;=`#&S<%lO#%P=l#&VP;=`<%l#%P=l#&]P;=`<%l!Lc?O#&kn$i&j(Wp(Z!b!X7`OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#W%Z#W#X#&`#X#Z%Z#Z#[#&`#[#]%Z#]#^#&`#^#a%Z#a#b#&`#b#g%Z#g#h#&`#h#i%Z#i#j#&`#j#k#&`#k#m%Z#m#n#&`#n#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z9d#(r](Wp(Z!b!X7`OY#(iZr#(irs!Grsw#(iwx# ox!P#(i!P!Q#)k!Q!}#(i!}#O#+`#O#P!Bq#P;'S#(i;'S;=`#,`<%lO#(i9d#)th(Wp(Z!b!X7`OY*gZr*grs'}sw*gwx)rx#O*g#P#W*g#W#X#)k#X#Z*g#Z#[#)k#[#]*g#]#^#)k#^#a*g#a#b#)k#b#g*g#g#h#)k#h#i*g#i#j#)k#j#k#)k#k#m*g#m#n#)k#n;'S*g;'S;=`+Z<%lO*g9d#+gZ(Wp(Z!bOY#+`Zr#+`rs!JUsw#+`wx#$Rx#O#+`#O#P!B[#P#Q#(i#Q;'S#+`;'S;=`#,Y<%lO#+`9d#,]P;=`<%l#+`9d#,cP;=`<%l#(i?O#,o`$i&j(Wp(Z!bOY#,fYZ&cZr#,frs!KSsw#,fwx#%Px!^#,f!^!_#+`!_#O#,f#O#P!DR#P#Q!;Z#Q#o#,f#o#p#+`#p;'S#,f;'S;=`#-q<%lO#,f?O#-tP;=`<%l#,f?O#-zP;=`<%l!;Z07[#.[b$i&j(Wp(Z!b(O0/l!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z07[#/o_$i&j(Wp(Z!bT0/lOY#/dYZ&cZr#/drs#0nsw#/dwx#4Ox!^#/d!^!_#5}!_#O#/d#O#P#1p#P#o#/d#o#p#5}#p;'S#/d;'S;=`#6|<%lO#/d06j#0w]$i&j(Z!bT0/lOY#0nYZ&cZw#0nwx#1px!^#0n!^!_#3R!_#O#0n#O#P#1p#P#o#0n#o#p#3R#p;'S#0n;'S;=`#3x<%lO#0n05W#1wX$i&jT0/lOY#1pYZ&cZ!^#1p!^!_#2d!_#o#1p#o#p#2d#p;'S#1p;'S;=`#2{<%lO#1p0/l#2iST0/lOY#2dZ;'S#2d;'S;=`#2u<%lO#2d0/l#2xP;=`<%l#2d05W#3OP;=`<%l#1p01O#3YW(Z!bT0/lOY#3RZw#3Rwx#2dx#O#3R#O#P#2d#P;'S#3R;'S;=`#3r<%lO#3R01O#3uP;=`<%l#3R06j#3{P;=`<%l#0n05x#4X]$i&j(WpT0/lOY#4OYZ&cZr#4Ors#1ps!^#4O!^!_#5Q!_#O#4O#O#P#1p#P#o#4O#o#p#5Q#p;'S#4O;'S;=`#5w<%lO#4O00^#5XW(WpT0/lOY#5QZr#5Qrs#2ds#O#5Q#O#P#2d#P;'S#5Q;'S;=`#5q<%lO#5Q00^#5tP;=`<%l#5Q05x#5zP;=`<%l#4O01p#6WY(Wp(Z!bT0/lOY#5}Zr#5}rs#3Rsw#5}wx#5Qx#O#5}#O#P#2d#P;'S#5};'S;=`#6v<%lO#5}01p#6yP;=`<%l#5}07[#7PP;=`<%l#/d)3h#7ab$i&j$Q(Ch(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;ZAt#8vb$Z#t$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z'Ad#:Zp$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#U%Z#U#V#?i#V#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#d#Bq#d#l%Z#l#m#Es#m#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#<jk$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#>j_$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#?rd$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#A]f$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Bzc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Dbe$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#E|g$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Gpi$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x#Il_!g$b$i&j$O)Lv(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)[#Jv_al$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f#LS^h#)`#R-<U(Wp(Z!b$n7`OY*gZr*grs'}sw*gwx)rx!P*g!P!Q#MO!Q!^*g!^!_#Mt!_!`$ f!`#O*g#P;'S*g;'S;=`+Z<%lO*g(n#MXX$k&j(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El#M}Z#r(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx!_*g!_!`#Np!`#O*g#P;'S*g;'S;=`+Z<%lO*g(El#NyX$Q(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El$ oX#s(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g*)x$!ga#`*!Y$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`!a$#l!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(K[$#w_#k(Cl$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x$%Vag!*r#s(Ch$f#|$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`$&[!`!a$'f!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$&g_#s(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$'qa#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`!a$(v!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$)R`#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(Kd$*`a(r(Ct$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!a%Z!a!b$+e!b#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$+p`$i&j#{(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z%#`$,}_!|$Ip$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f$.X_!S0,v$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(n$/]Z$i&jO!^$0O!^!_$0f!_#i$0O#i#j$0k#j#l$0O#l#m$2^#m#o$0O#o#p$0f#p;'S$0O;'S;=`$4i<%lO$0O(n$0VT_#S$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c#S$0kO_#S(n$0p[$i&jO!Q&c!Q![$1f![!^&c!_!c&c!c!i$1f!i#T&c#T#Z$1f#Z#o&c#o#p$3|#p;'S&c;'S;=`&w<%lO&c(n$1kZ$i&jO!Q&c!Q![$2^![!^&c!_!c&c!c!i$2^!i#T&c#T#Z$2^#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$2cZ$i&jO!Q&c!Q![$3U![!^&c!_!c&c!c!i$3U!i#T&c#T#Z$3U#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$3ZZ$i&jO!Q&c!Q![$0O![!^&c!_!c&c!c!i$0O!i#T&c#T#Z$0O#Z#o&c#p;'S&c;'S;=`&w<%lO&c#S$4PR!Q![$4Y!c!i$4Y#T#Z$4Y#S$4]S!Q![$4Y!c!i$4Y#T#Z$4Y#q#r$0f(n$4lP;=`<%l$0O#1[$4z_!Y#)l$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$6U`#x(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;p$7c_$i&j(Wp(Z!b(a+4QOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$8qk$i&j(Wp(Z!b(T,2j$_#t(e$I[OY%ZYZ&cZr%Zrs&}st%Ztu$8buw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$8b![!^%Z!^!_*g!_!c%Z!c!}$8b!}#O%Z#O#P&c#P#R%Z#R#S$8b#S#T%Z#T#o$8b#o#p*g#p$g%Z$g;'S$8b;'S;=`$<l<%lO$8b+d$:qk$i&j(Wp(Z!b$_#tOY%ZYZ&cZr%Zrs&}st%Ztu$:fuw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$:f![!^%Z!^!_*g!_!c%Z!c!}$:f!}#O%Z#O#P&c#P#R%Z#R#S$:f#S#T%Z#T#o$:f#o#p*g#p$g%Z$g;'S$:f;'S;=`$<f<%lO$:f+d$<iP;=`<%l$:f07[$<oP;=`<%l$8b#Jf$<{X!_#Hb(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g,#x$=sa(y+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p#q$+e#q;'S%Z;'S;=`+a<%lO%Z)>v$?V_!^(CdvBr$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z?O$@a_!q7`$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$Aq|$i&j(Wp(Z!b'|0/l$]#t(T,2j(e$I[OX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr07[$D|k$i&j(Wp(Z!b'}0/l$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr",
        tokenizers: [NP, cP, FP, qP, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, oP, new vP("$S~RRtu[#O#Pg#S#T#|~_P#o#pb~gOx~~jVO#i!P#i#j!U#j#l!P#l#m!q#m;'S!P;'S;=`#v<%lO!P~!UO!U~~!XS!Q![!e!c!i!e#T#Z!e#o#p#Z~!hR!Q![!q!c!i!q#T#Z!q~!tR!Q![!}!c!i!}#T#Z!}~#QR!Q![!P!c!i!P#T#Z!P~#^R!Q![#g!c!i#g#T#Z#g~#jS!Q![#g!c!i#g#T#Z#g#q#r!P~#yP;=`<%l!P~$RO(c~~", 141, 340), new vP("j~RQYZXz{^~^O(Q~~aP!P!Qd~iO(R~~", 25, 323)],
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
          get: PP => dP[PP] || -1
        }, {
          term: 343,
          get: PP => KP[PP] || -1
        }, {
          term: 95,
          get: PP => BP[PP] || -1
        }],
        tokenPrec: 15201
      });
    var CP = RP(57245),
      MP = RP(57227),
      UP = RP(57233),
      tP = RP(57224);
    const bP = [(0, tP.s)("function ${name}(${params}) {\n\t${}\n}", {
        label: "function",
        detail: "definition",
        type: "keyword"
      }), (0, tP.s)("for (let ${index} = 0; ${index} < ${bound}; ${index}++) {\n\t${}\n}", {
        label: "for",
        detail: "loop",
        type: "keyword"
      }), (0, tP.s)("for (let ${name} of ${collection}) {\n\t${}\n}", {
        label: "for",
        detail: "of loop",
        type: "keyword"
      }), (0, tP.s)("do {\n\t${}\n} while (${})", {
        label: "do",
        detail: "loop",
        type: "keyword"
      }), (0, tP.s)("while (${}) {\n\t${}\n}", {
        label: "while",
        detail: "loop",
        type: "keyword"
      }), (0, tP.s)("try {\n\t${}\n} catch (${error}) {\n\t${}\n}", {
        label: "try",
        detail: "/ catch block",
        type: "keyword"
      }), (0, tP.s)("if (${}) {\n\t${}\n}", {
        label: "if",
        detail: "block",
        type: "keyword"
      }), (0, tP.s)("if (${}) {\n\t${}\n} else {\n\t${}\n}", {
        label: "if",
        detail: "/ else block",
        type: "keyword"
      }), (0, tP.s)("class ${name} {\n\tconstructor(${params}) {\n\t\t${}\n\t}\n}", {
        label: "class",
        detail: "definition",
        type: "keyword"
      }), (0, tP.s)('import {${names}} from "${module}"\n${}', {
        label: "import",
        detail: "named",
        type: "keyword"
      }), (0, tP.s)('import ${name} from "${module}"\n${}', {
        label: "import",
        detail: "default",
        type: "keyword"
      })],
      VP = bP.concat([(0, tP.s)("interface ${name} {\n\t${}\n}", {
        label: "interface",
        detail: "definition",
        type: "keyword"
      }), (0, tP.s)("type ${name} = ${type}", {
        label: "type",
        detail: "definition",
        type: "keyword"
      }), (0, tP.s)("enum ${name} {\n\t${}\n}", {
        label: "enum",
        detail: "definition",
        type: "keyword"
      })]),
      EP = new AP.p,
      uP = new Set(["Script", "Block", "FunctionExpression", "FunctionDeclaration", "ArrowFunction", "MethodDeclaration", "ForStatement"]);

    function PJ(PP) {
      return (JP, RP) => {
        let AP = JP.node.getChild("VariableDefinition");
        return AP && RP(AP, PP), !0
      }
    }
    const JJ = ["FunctionDeclaration"],
      RJ = {
        FunctionDeclaration: PJ("function"),
        ClassDeclaration: PJ("class"),
        ClassExpression: () => !0,
        EnumDeclaration: PJ("constant"),
        TypeAliasDeclaration: PJ("type"),
        NamespaceDeclaration: PJ("namespace"),
        VariableDefinition(PP, JP) {
          PP.matchContext(JJ) || JP(PP, "variable")
        },
        TypeDefinition(PP, JP) {
          JP(PP, "type")
        },
        __proto__: null
      };

    function AJ(PP, JP) {
      let RP = EP.get(JP);
      if (RP) return RP;
      let fP = [],
        sP = !0;

      function SP(JP, RP) {
        let AP = PP.sliceString(JP.from, JP.to);
        fP.push({
          label: AP,
          type: RP
        })
      }
      return JP.cursor(AP.d.IncludeAnonymous).iterate((JP => {
        if (sP) sP = !1;
        else if (JP.name) {
          let PP = RJ[JP.name];
          if (PP && PP(JP, SP) || uP.has(JP.name)) return !1
        } else if (JP.to - JP.from > 8192) {
          for (let RP of AJ(PP, JP.node)) fP.push(RP);
          return !1
        }
      })), EP.set(JP, fP), fP
    }
    const fJ = /^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/,
      sJ = ["TemplateString", "String", "RegExp", "LineComment", "BlockComment", "VariableDefinition", "TypeDefinition", "Label", "PropertyDefinition", "PropertyName", "PrivatePropertyDefinition", "PrivatePropertyName", "JSXText", "JSXAttributeValue", "JSXOpenTag", "JSXCloseTag", "JSXSelfClosingTag", ".", "?."];

    function SJ(PP) {
      let JP = (0, CP.pb)(PP.state).resolveInner(PP.pos, -1);
      if (sJ.indexOf(JP.name) > -1) return null;
      let RP = "VariableName" == JP.name || JP.to - JP.from < 20 && fJ.test(PP.state.sliceDoc(JP.from, JP.to));
      if (!RP && !PP.explicit) return null;
      let AP = [];
      for (let fP = JP; fP; fP = fP.parent) uP.has(fP.name) && (AP = AP.concat(AJ(PP.state.doc, fP)));
      return {
        options: AP,
        from: RP ? JP.from : PP.pos,
        validFor: fJ
      }
    }
    const GJ = CP.h.define({
        name: "javascript",
        parser: QP.configure({
          props: [CP.ab.add({
            IfStatement: (0, CP.r)({
              except: /^\s*({|else\b)/
            }),
            TryStatement: (0, CP.r)({
              except: /^\s*({|catch\b|finally\b)/
            }),
            LabeledStatement: CP.G,
            SwitchBody: PP => {
              let JP = PP.textAfter,
                RP = /^\s*\}/.test(JP),
                AP = /^\s*(case|default)\b/.test(JP);
              return PP.baseIndent + (RP ? 0 : AP ? 1 : 2) * PP.unit
            },
            Block: (0, CP.C)({
              closing: "}"
            }),
            ArrowFunction: PP => PP.baseIndent + PP.unit,
            "TemplateString BlockComment": () => null,
            "Statement Property": (0, CP.r)({
              except: /^\s*{/
            }),
            JSXElement(PP) {
              let JP = /^\s*<\//.test(PP.textAfter);
              return PP.lineIndent(PP.node.from) + (JP ? 0 : PP.unit)
            },
            JSXEscape(PP) {
              let JP = /\s*\}/.test(PP.textAfter);
              return PP.lineIndent(PP.node.from) + (JP ? 0 : PP.unit)
            },
            "JSXOpenTag JSXSelfClosingTag": PP => PP.column(PP.node.from) + PP.unit
          }), CP.Q.add({
            "Block ClassBody SwitchBody EnumBody ObjectExpression ArrayExpression ObjectType": CP.M,
            BlockComment: PP => ({
              from: PP.from + 2,
              to: PP.to - 2
            }),
            JSXElement(PP) {
              let JP = PP.firstChild;
              if (!JP || "JSXSelfClosingTag" == JP.name) return null;
              let RP = PP.lastChild;
              return {
                from: JP.to,
                to: RP.type.isError ? PP.to : RP.from
              }
            },
            "JSXSelfClosingTag JSXOpenTag"(PP) {
              var JP;
              let RP = null === (JP = PP.firstChild) || void 0 === JP ? void 0 : JP.nextSibling,
                AP = PP.lastChild;
              return !RP || RP.type.isError ? null : {
                from: RP.to,
                to: AP.type.isError ? PP.to : AP.from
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
      lJ = {
        test: PP => /^JSX/.test(PP.name),
        facet: (0, CP.z)({
          commentTokens: {
            block: {
              open: "{/*",
              close: "*/}"
            }
          }
        })
      },
      wJ = GJ.configure({
        dialect: "ts"
      }, "typescript"),
      IJ = GJ.configure({
        dialect: "jsx",
        props: [CP.ib.add((PP => PP.isTop ? [lJ] : void 0))]
      }),
      gJ = GJ.configure({
        dialect: "jsx ts",
        props: [CP.ib.add((PP => PP.isTop ? [lJ] : void 0))]
      }, "typescript");
    let jJ = PP => ({
      label: PP,
      type: "keyword"
    });
    const vJ = "break case const continue default delete export extends false finally in instanceof let new return static super switch this throw true typeof var yield".split(" ").map(jJ),
      yJ = vJ.concat(["declare", "implements", "private", "protected", "public"].map(jJ));

    function zJ() {
      let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        JP = PP.jsx ? PP.typescript ? gJ : IJ : PP.typescript ? wJ : GJ,
        RP = PP.typescript ? VP.concat(yJ) : bP.concat(vJ);
      return new CP.l(JP, [GJ.data.of({
        autocomplete: (0, tP.r)(sJ, (0, tP.l)(RP))
      }), GJ.data.of({
        autocomplete: SJ
      }), PP.jsx ? LJ : []])
    }

    function pJ(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : PP.length;
      for (let AP = null === JP || void 0 === JP ? void 0 : JP.firstChild; AP; AP = AP.nextSibling)
        if ("JSXIdentifier" == AP.name || "JSXBuiltin" == AP.name || "JSXNamespacedName" == AP.name || "JSXMemberExpression" == AP.name) return PP.sliceString(AP.from, Math.min(AP.to, RP));
      return ""
    }
    const xJ = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      LJ = UP.f.inputHandler.of(((PP, JP, RP, AP, fP) => {
        if ((xJ ? PP.composing : PP.compositionStarted) || PP.state.readOnly || JP != RP || ">" != AP && "/" != AP || !GJ.isActiveAt(PP.state, JP, -1)) return !1;
        let sP = fP(),
          {
            state: SP
          } = sP,
          GP = SP.changeByRange((PP => {
            var JP;
            let RP, {
                head: fP
              } = PP,
              sP = (0, CP.pb)(SP).resolveInner(fP - 1, -1);
            if ("JSXStartTag" == sP.name && (sP = sP.parent), SP.doc.sliceString(fP - 1, fP) != AP || "JSXAttributeValue" == sP.name && sP.to > fP);
            else {
              if (">" == AP && "JSXFragmentTag" == sP.name) return {
                range: PP,
                changes: {
                  from: fP,
                  insert: "</>"
                }
              };
              if ("/" == AP && "JSXStartCloseTag" == sP.name) {
                let PP = sP.parent,
                  AP = PP.parent;
                if (AP && PP.from == fP - 2 && ((RP = pJ(SP.doc, AP.firstChild, fP)) || "JSXFragmentTag" == (null === (JP = AP.firstChild) || void 0 === JP ? void 0 : JP.name))) {
                  let PP = `${RP}>`;
                  return {
                    range: MP.g.cursor(fP + PP.length, -1),
                    changes: {
                      from: fP,
                      insert: PP
                    }
                  }
                }
              } else if (">" == AP) {
                let JP = function(PP) {
                  for (;;) {
                    if ("JSXOpenTag" == PP.name || "JSXSelfClosingTag" == PP.name || "JSXFragmentTag" == PP.name) return PP;
                    if ("JSXEscape" == PP.name || !PP.parent) return null;
                    PP = PP.parent
                  }
                }(sP);
                if (JP && "JSXOpenTag" == JP.name && !/^\/?>|^<\//.test(SP.doc.sliceString(fP, fP + 2)) && (RP = pJ(SP.doc, JP, fP))) return {
                  range: PP,
                  changes: {
                    from: fP,
                    insert: `</${RP}>`
                  }
                }
              }
            }
            return {
              range: PP
            }
          }));
        return !GP.changes.empty && (PP.dispatch([sP, SP.update(GP, {
          userEvent: "input.complete",
          scrollIntoView: !0
        })]), !0)
      }))
  },
  57245: (PP, JP, RP) => {
    RP.d(JP, {
      C: () => dP,
      G: () => BP,
      J: () => LJ,
      M: () => bP,
      O: () => wJ,
      Q: () => tP,
      U: () => xP,
      W: () => OP,
      Y: () => XP,
      ab: () => NP,
      b: () => ZJ,
      d: () => oP,
      db: () => MP,
      eb: () => rP,
      fb: () => mP,
      gb: () => KJ,
      h: () => yP,
      ib: () => gP,
      l: () => iP,
      mb: () => hJ,
      nb: () => pP,
      o: () => kJ,
      pb: () => zP,
      r: () => QP,
      v: () => iJ,
      z: () => IP
    });
    var AP, fP = RP(57248),
      sP = RP(57227),
      SP = RP(57233),
      GP = RP(57256),
      lP = RP(57235);
    const wP = new fP.g;

    function IP(PP) {
      return sP.n.define({
        combine: PP ? JP => JP.concat(PP) : void 0
      })
    }
    const gP = new fP.g;
    class jP {
      constructor(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this.data = PP, this.name = AP, sP.k.prototype.hasOwnProperty("tree") || Object.defineProperty(sP.k.prototype, "tree", {
          get() {
            return zP(this)
          }
        }), this.parser = JP, this.extension = [YP.of(this), sP.k.languageData.of(((PP, JP, RP) => {
          let AP = vP(PP, JP, RP),
            fP = AP.type.prop(wP);
          if (!fP) return [];
          let sP = PP.facet(fP),
            SP = AP.type.prop(gP);
          if (SP) {
            let fP = AP.resolve(JP - AP.from, RP);
            for (let JP of SP)
              if (JP.test(fP, PP)) {
                let RP = PP.facet(JP.facet);
                return "replace" == JP.type ? RP : RP.concat(sP)
              }
          }
          return sP
        }))].concat(RP)
      }
      isActiveAt(PP, JP) {
        return vP(PP, JP, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1).type.prop(wP) == this.data
      }
      findRegions(PP) {
        let JP = PP.facet(YP);
        if ((null === JP || void 0 === JP ? void 0 : JP.data) == this.data) return [{
          from: 0,
          to: PP.doc.length
        }];
        if (!JP || !JP.allowsNesting) return [];
        let RP = [],
          AP = (PP, JP) => {
            if (PP.prop(wP) == this.data) return void RP.push({
              from: JP,
              to: JP + PP.length
            });
            let sP = PP.prop(fP.g.mounted);
            if (sP) {
              if (sP.tree.prop(wP) == this.data) {
                if (sP.overlay)
                  for (let PP of sP.overlay) RP.push({
                    from: PP.from + JP,
                    to: PP.to + JP
                  });
                else RP.push({
                  from: JP,
                  to: JP + PP.length
                });
                return
              }
              if (sP.overlay) {
                let PP = RP.length;
                if (AP(sP.tree, sP.overlay[0].from + JP), RP.length > PP) return
              }
            }
            for (let RP = 0; RP < PP.children.length; RP++) {
              let sP = PP.children[RP];
              sP instanceof fP.z && AP(sP, PP.positions[RP] + JP)
            }
          };
        return AP(zP(PP), 0), RP
      }
      get allowsNesting() {
        return !0
      }
    }

    function vP(PP, JP, RP) {
      let AP = PP.facet(YP),
        sP = zP(PP).topNode;
      if (!AP || AP.allowsNesting)
        for (let SP = sP; SP; SP = SP.enter(JP, RP, fP.d.ExcludeBuffers | fP.d.EnterBracketed)) SP.type.isTop && (sP = SP);
      return sP
    }
    jP.setState = sP.D.define();
    class yP extends jP {
      constructor(PP, JP, RP) {
        super(PP, JP, [], RP), this.parser = JP
      }
      static define(PP) {
        let JP = IP(PP.languageData);
        return new yP(JP, PP.parser.configure({
          props: [wP.add((PP => PP.isTop ? JP : void 0))]
        }), PP.name)
      }
      configure(PP, JP) {
        return new yP(this.data, this.parser.configure(PP), JP || this.name)
      }
      get allowsNesting() {
        return this.parser.hasWrappers()
      }
    }

    function zP(PP) {
      let JP = PP.field(jP.state, !1);
      return JP ? JP.tree : fP.z.empty
    }

    function pP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PP.doc.length;
      var RP;
      return (null === (RP = PP.field(jP.state, !1)) || void 0 === RP ? void 0 : RP.context.isDone(JP)) || !1
    }

    function xP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PP.viewport.to,
        RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        AP = function(PP, JP) {
          let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
          var AP;
          let fP = null === (AP = PP.field(jP.state, !1)) || void 0 === AP ? void 0 : AP.context;
          if (!fP) return null;
          let sP = fP.viewport;
          fP.updateViewport({
            from: 0,
            to: JP
          });
          let SP = fP.isDone(JP) || fP.work(RP, JP) ? fP.tree : null;
          return fP.updateViewport(sP), SP
        }(PP.state, JP, RP);
      return AP != zP(PP.state) && PP.dispatch({}), !!AP
    }
    class LP {
      constructor(PP) {
        this.doc = PP, this.cursorPos = 0, this.string = "", this.cursor = PP.iter()
      }
      get length() {
        return this.doc.length
      }
      syncTo(PP) {
        return this.string = this.cursor.next(PP - this.cursorPos).value, this.cursorPos = PP + this.string.length, this.cursorPos - this.string.length
      }
      chunk(PP) {
        return this.syncTo(PP), this.string
      }
      get lineChunks() {
        return !0
      }
      read(PP, JP) {
        let RP = this.cursorPos - this.string.length;
        return PP < RP || JP >= this.cursorPos ? this.doc.sliceString(PP, JP) : this.string.slice(PP - RP, JP - RP)
      }
    }
    let HP = null;
    class ZP {
      constructor(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          AP = arguments.length > 3 ? arguments[3] : void 0,
          fP = arguments.length > 4 ? arguments[4] : void 0,
          sP = arguments.length > 5 ? arguments[5] : void 0,
          SP = arguments.length > 6 ? arguments[6] : void 0,
          GP = arguments.length > 7 ? arguments[7] : void 0;
        this.parser = PP, this.state = JP, this.fragments = RP, this.tree = AP, this.treeLen = fP, this.viewport = sP, this.skipped = SP, this.scheduleOn = GP, this.parse = null, this.tempSkipped = []
      }
      static create(PP, JP, RP) {
        return new ZP(PP, JP, [], fP.z.empty, 0, RP, [], null)
      }
      startParse() {
        return this.parser.startParse(new LP(this.state.doc), this.fragments)
      }
      work(PP, JP) {
        return null != JP && JP >= this.state.doc.length && (JP = void 0), this.tree != fP.z.empty && this.isDone(null !== JP && void 0 !== JP ? JP : this.state.doc.length) ? (this.takeTree(), !0) : this.withContext((() => {
          var RP;
          if ("number" == typeof PP) {
            let JP = Date.now() + PP;
            PP = () => Date.now() > JP
          }
          for (this.parse || (this.parse = this.startParse()), null != JP && (null == this.parse.stoppedAt || this.parse.stoppedAt > JP) && JP < this.state.doc.length && this.parse.stopAt(JP);;) {
            let AP = this.parse.advance();
            if (AP) {
              if (this.fragments = this.withoutTempSkipped(fP.x.addTree(AP, this.fragments, null != this.parse.stoppedAt)), this.treeLen = null !== (RP = this.parse.stoppedAt) && void 0 !== RP ? RP : this.state.doc.length, this.tree = AP, this.parse = null, !(this.treeLen < (null !== JP && void 0 !== JP ? JP : this.state.doc.length))) return !0;
              this.parse = this.startParse()
            }
            if (PP()) return !1
          }
        }))
      }
      takeTree() {
        let PP, JP;
        this.parse && (PP = this.parse.parsedPos) >= this.treeLen && ((null == this.parse.stoppedAt || this.parse.stoppedAt > PP) && this.parse.stopAt(PP), this.withContext((() => {
          for (; !(JP = this.parse.advance()););
        })), this.treeLen = PP, this.tree = JP, this.fragments = this.withoutTempSkipped(fP.x.addTree(this.tree, this.fragments, !0)), this.parse = null)
      }
      withContext(PP) {
        let JP = HP;
        HP = this;
        try {
          return PP()
        } finally {
          HP = JP
        }
      }
      withoutTempSkipped(PP) {
        for (let JP; JP = this.tempSkipped.pop();) PP = nP(PP, JP.from, JP.to);
        return PP
      }
      changes(PP, JP) {
        let {
          fragments: RP,
          tree: AP,
          treeLen: sP,
          viewport: SP,
          skipped: GP
        } = this;
        if (this.takeTree(), !PP.empty) {
          let JP = [];
          if (PP.iterChangedRanges(((PP, RP, AP, fP) => JP.push({
              fromA: PP,
              toA: RP,
              fromB: AP,
              toB: fP
            }))), RP = fP.x.applyChanges(RP, JP), AP = fP.z.empty, sP = 0, SP = {
              from: PP.mapPos(SP.from, -1),
              to: PP.mapPos(SP.to, 1)
            }, this.skipped.length) {
            GP = [];
            for (let JP of this.skipped) {
              let RP = PP.mapPos(JP.from, 1),
                AP = PP.mapPos(JP.to, -1);
              RP < AP && GP.push({
                from: RP,
                to: AP
              })
            }
          }
        }
        return new ZP(this.parser, JP, RP, AP, sP, SP, GP, this.scheduleOn)
      }
      updateViewport(PP) {
        if (this.viewport.from == PP.from && this.viewport.to == PP.to) return !1;
        this.viewport = PP;
        let JP = this.skipped.length;
        for (let RP = 0; RP < this.skipped.length; RP++) {
          let {
            from: JP,
            to: AP
          } = this.skipped[RP];
          JP < PP.to && AP > PP.from && (this.fragments = nP(this.fragments, JP, AP), this.skipped.splice(RP--, 1))
        }
        return !(this.skipped.length >= JP) && (this.reset(), !0)
      }
      reset() {
        this.parse && (this.takeTree(), this.parse = null)
      }
      skipUntilInView(PP, JP) {
        this.skipped.push({
          from: PP,
          to: JP
        })
      }
      static getSkippingParser(PP) {
        return new class extends fP.t {
          createParse(JP, RP, AP) {
            let sP = AP[0].from,
              SP = AP[AP.length - 1].to;
            return {
              parsedPos: sP,
              advance() {
                let JP = HP;
                if (JP) {
                  for (let PP of AP) JP.tempSkipped.push(PP);
                  PP && (JP.scheduleOn = JP.scheduleOn ? Promise.all([JP.scheduleOn, PP]) : PP)
                }
                return this.parsedPos = SP, new fP.z(fP.n.none, [], [], SP - sP)
              },
              stoppedAt: null,
              stopAt() {}
            }
          }
        }
      }
      isDone(PP) {
        PP = Math.min(PP, this.state.doc.length);
        let JP = this.fragments;
        return this.treeLen >= PP && JP.length && 0 == JP[0].from && JP[0].to >= PP
      }
      static get() {
        return HP
      }
    }

    function nP(PP, JP, RP) {
      return fP.x.applyChanges(PP, [{
        fromA: JP,
        toA: RP,
        fromB: JP,
        toB: RP
      }])
    }
    class DP {
      constructor(PP) {
        this.context = PP, this.tree = PP.tree
      }
      apply(PP) {
        if (!PP.docChanged && this.tree == this.context.tree) return this;
        let JP = this.context.changes(PP.changes, PP.state),
          RP = this.context.treeLen == PP.startState.doc.length ? void 0 : Math.max(PP.changes.mapPos(this.context.treeLen), JP.viewport.to);
        return JP.work(20, RP) || JP.takeTree(), new DP(JP)
      }
      static init(PP) {
        let JP = Math.min(3e3, PP.doc.length),
          RP = ZP.create(PP.facet(YP).parser, PP, {
            from: 0,
            to: JP
          });
        return RP.work(20, JP) || RP.takeTree(), new DP(RP)
      }
    }
    jP.state = sP.H.define({
      create: DP.init,
      update(PP, JP) {
        for (let RP of JP.effects)
          if (RP.is(jP.setState)) return RP.value;
        return JP.startState.facet(YP) != JP.state.facet(YP) ? DP.init(JP.state) : PP.apply(JP)
      }
    });
    let TP = PP => {
      let JP = setTimeout((() => PP()), 500);
      return () => clearTimeout(JP)
    };
    "undefined" != typeof requestIdleCallback && (TP = PP => {
      let JP = -1,
        RP = setTimeout((() => {
          JP = requestIdleCallback(PP, {
            timeout: 400
          })
        }), 100);
      return () => JP < 0 ? clearTimeout(RP) : cancelIdleCallback(JP)
    });
    const hP = "undefined" != typeof navigator && (null === (AP = navigator.scheduling) || void 0 === AP ? void 0 : AP.isInputPending) ? () => navigator.scheduling.isInputPending() : null,
      aP = SP.j.fromClass(class {
        constructor(PP) {
          this.view = PP, this.working = null, this.workScheduled = 0, this.chunkEnd = -1, this.chunkBudget = -1, this.work = this.work.bind(this), this.scheduleWork()
        }
        update(PP) {
          let JP = this.view.state.field(jP.state).context;
          (JP.updateViewport(PP.view.viewport) || this.view.viewport.to > JP.treeLen) && this.scheduleWork(), (PP.docChanged || PP.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()), this.checkAsyncSchedule(JP)
        }
        scheduleWork() {
          if (this.working) return;
          let {
            state: PP
          } = this.view, JP = PP.field(jP.state);
          JP.tree == JP.context.tree && JP.context.isDone(PP.doc.length) || (this.working = TP(this.work))
        }
        work(PP) {
          this.working = null;
          let JP = Date.now();
          if (this.chunkEnd < JP && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = JP + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0) return;
          let {
            state: RP,
            viewport: {
              to: AP
            }
          } = this.view, fP = RP.field(jP.state);
          if (fP.tree == fP.context.tree && fP.context.isDone(AP + 1e5)) return;
          let sP = Date.now() + Math.min(this.chunkBudget, 100, PP && !hP ? Math.max(25, PP.timeRemaining() - 5) : 1e9),
            SP = fP.context.treeLen < AP && RP.doc.length > AP + 1e3,
            GP = fP.context.work((() => hP && hP() || Date.now() > sP), AP + (SP ? 0 : 1e5));
          this.chunkBudget -= Date.now() - JP, (GP || this.chunkBudget <= 0) && (fP.context.takeTree(), this.view.dispatch({
            effects: jP.setState.of(new DP(fP.context))
          })), this.chunkBudget > 0 && (!GP || SP) && this.scheduleWork(), this.checkAsyncSchedule(fP.context)
        }
        checkAsyncSchedule(PP) {
          PP.scheduleOn && (this.workScheduled++, PP.scheduleOn.then((() => this.scheduleWork())).catch((PP => (0, SP.V)(this.view.state, PP))).then((() => this.workScheduled--)), PP.scheduleOn = null)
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
      YP = sP.n.define({
        combine: PP => PP.length ? PP[0] : null,
        enables: PP => [jP.state, aP, SP.f.contentAttributes.compute([PP], (JP => {
          let RP = JP.facet(PP);
          return RP && RP.name ? {
            "data-language": RP.name
          } : {}
        }))]
      });
    class iP {
      constructor(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        this.language = PP, this.support = JP, this.extension = [PP, JP]
      }
    }
    const WP = sP.n.define(),
      mP = sP.n.define({
        combine: PP => {
          if (!PP.length) return "  ";
          let JP = PP[0];
          if (!JP || /\S/.test(JP) || Array.from(JP).some((PP => PP != JP[0]))) throw new Error("Invalid indent unit: " + JSON.stringify(PP[0]));
          return JP
        }
      });

    function OP(PP) {
      let JP = PP.facet(mP);
      return 9 == JP.charCodeAt(0) ? PP.tabSize * JP.length : JP.length
    }

    function rP(PP, JP) {
      let RP = "",
        AP = PP.tabSize,
        fP = PP.facet(mP)[0];
      if ("\t" == fP) {
        for (; JP >= AP;) RP += "\t", JP -= AP;
        fP = " "
      }
      for (let sP = 0; sP < JP; sP++) RP += fP;
      return RP
    }

    function XP(PP, JP) {
      PP instanceof sP.k && (PP = new oP(PP));
      for (let AP of PP.state.facet(WP)) {
        let RP = AP(PP, JP);
        if (void 0 !== RP) return RP
      }
      let RP = zP(PP.state);
      return RP.length >= JP ? function(PP, JP, RP) {
        let AP = JP.resolveStack(RP),
          fP = JP.resolveInner(RP, -1).resolve(RP, 0).enterUnfinishedNodesBefore(RP);
        if (fP != AP.node) {
          let PP = [];
          for (let JP = fP; JP && !(JP.from < AP.node.from || JP.to > AP.node.to || JP.from == AP.node.from && JP.type == AP.node.type); JP = JP.parent) PP.push(JP);
          for (let JP = PP.length - 1; JP >= 0; JP--) AP = {
            node: PP[JP],
            next: AP
          }
        }
        return cP(AP, PP, RP)
      }(PP, RP, JP) : null
    }
    class oP {
      constructor(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.state = PP, this.options = JP, this.unit = OP(PP)
      }
      lineAt(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          RP = this.state.doc.lineAt(PP),
          {
            simulateBreak: AP,
            simulateDoubleBreak: fP
          } = this.options;
        return null != AP && AP >= RP.from && AP <= RP.to ? fP && AP == PP ? {
          text: "",
          from: PP
        } : (JP < 0 ? AP < PP : AP <= PP) ? {
          text: RP.text.slice(AP - RP.from),
          from: AP
        } : {
          text: RP.text.slice(0, AP - RP.from),
          from: RP.from
        } : RP
      }
      textAfterPos(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        if (this.options.simulateDoubleBreak && PP == this.options.simulateBreak) return "";
        let {
          text: RP,
          from: AP
        } = this.lineAt(PP, JP);
        return RP.slice(PP - AP, Math.min(RP.length, PP + 100 - AP))
      }
      column(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: RP,
            from: AP
          } = this.lineAt(PP, JP),
          fP = this.countColumn(RP, PP - AP),
          sP = this.options.overrideIndentation ? this.options.overrideIndentation(AP) : -1;
        return sP > -1 && (fP += sP - this.countColumn(RP, RP.search(/\S|$/))), fP
      }
      countColumn(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PP.length;
        return (0, sP.X)(PP, this.state.tabSize, JP)
      }
      lineIndent(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: RP,
            from: AP
          } = this.lineAt(PP, JP),
          fP = this.options.overrideIndentation;
        if (fP) {
          let PP = fP(AP);
          if (PP > -1) return PP
        }
        return this.countColumn(RP, RP.search(/\S|$/))
      }
      get simulatedBreak() {
        return this.options.simulateBreak || null
      }
    }
    const NP = new fP.g;

    function cP(PP, JP, RP) {
      for (let AP = PP; AP; AP = AP.next) {
        let PP = FP(AP.node);
        if (PP) return PP(qP.create(JP, RP, AP))
      }
      return 0
    }

    function FP(PP) {
      let JP = PP.type.prop(NP);
      if (JP) return JP;
      let RP, AP = PP.firstChild;
      if (AP && (RP = AP.type.prop(fP.g.closedBy))) {
        let JP = PP.lastChild,
          AP = JP && RP.indexOf(JP.name) > -1;
        return PP => KP(PP, !0, 1, void 0, AP && ! function(PP) {
          return PP.pos == PP.options.simulateBreak && PP.options.simulateDoubleBreak
        }(PP) ? JP.from : void 0)
      }
      return null == PP.parent ? kP : null
    }

    function kP() {
      return 0
    }
    class qP extends oP {
      constructor(PP, JP, RP) {
        super(PP.state, PP.options), this.base = PP, this.pos = JP, this.context = RP
      }
      get node() {
        return this.context.node
      }
      static create(PP, JP, RP) {
        return new qP(PP, JP, RP)
      }
      get textAfter() {
        return this.textAfterPos(this.pos)
      }
      get baseIndent() {
        return this.baseIndentFor(this.node)
      }
      baseIndentFor(PP) {
        let JP = this.state.doc.lineAt(PP.from);
        for (;;) {
          let RP = PP.resolve(JP.from);
          for (; RP.parent && RP.parent.from == RP.from;) RP = RP.parent;
          if (eP(RP, PP)) break;
          JP = this.state.doc.lineAt(RP.from)
        }
        return this.lineIndent(JP.from)
      }
      continue () {
        return cP(this.context.next, this.base, this.pos)
      }
    }

    function eP(PP, JP) {
      for (let RP = JP; RP; RP = RP.parent)
        if (PP == RP) return !0;
      return !1
    }

    function dP(PP) {
      let {
        closing: JP,
        align: RP = !0,
        units: AP = 1
      } = PP;
      return PP => KP(PP, RP, AP, JP)
    }

    function KP(PP, JP, RP, AP, fP) {
      let sP = PP.textAfter,
        SP = sP.match(/^\s*/)[0].length,
        GP = AP && sP.slice(SP, SP + AP.length) == AP || fP == PP.pos + SP,
        lP = JP ? function(PP) {
          let JP = PP.node,
            RP = JP.childAfter(JP.from),
            AP = JP.lastChild;
          if (!RP) return null;
          let fP = PP.options.simulateBreak,
            sP = PP.state.doc.lineAt(RP.from),
            SP = null == fP || fP <= sP.from ? sP.to : Math.min(sP.to, fP);
          for (let GP = RP.to;;) {
            let PP = JP.childAfter(GP);
            if (!PP || PP == AP) return null;
            if (!PP.type.isSkipped) {
              if (PP.from >= SP) return null;
              let JP = /^ */.exec(sP.text.slice(RP.to - sP.from))[0].length;
              return {
                from: RP.from,
                to: RP.to + JP
              }
            }
            GP = PP.to
          }
        }(PP) : null;
      return lP ? GP ? PP.column(lP.from) : PP.column(lP.to) : PP.baseIndent + (GP ? 0 : PP.unit * RP)
    }
    const BP = PP => PP.baseIndent;

    function QP() {
      let {
        except: PP,
        units: JP = 1
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return RP => {
        let AP = PP && PP.test(RP.textAfter);
        return RP.baseIndent + (AP ? 0 : JP * RP.unit)
      }
    }
    const CP = 200;

    function MP() {
      return sP.k.transactionFilter.of((PP => {
        if (!PP.docChanged || !PP.isUserEvent("input.type") && !PP.isUserEvent("input.complete")) return PP;
        let JP = PP.startState.languageDataAt("indentOnInput", PP.startState.selection.main.head);
        if (!JP.length) return PP;
        let RP = PP.newDoc,
          {
            head: AP
          } = PP.newSelection.main,
          fP = RP.lineAt(AP);
        if (AP > fP.from + CP) return PP;
        let sP = RP.sliceString(fP.from, AP);
        if (!JP.some((PP => PP.test(sP)))) return PP;
        let {
          state: SP
        } = PP, GP = -1, lP = [];
        for (let {
            head: wP
          }
          of SP.selection.Dp) {
          let PP = SP.doc.lineAt(wP);
          if (PP.from == GP) continue;
          GP = PP.from;
          let JP = XP(SP, PP.from);
          if (null == JP) continue;
          let RP = /^\s*/.exec(PP.text)[0],
            AP = rP(SP, JP);
          RP != AP && lP.push({
            from: PP.from,
            to: PP.from + RP.length,
            insert: AP
          })
        }
        return lP.length ? [PP, {
          changes: lP,
          sequential: !0
        }] : PP
      }))
    }
    const UP = sP.n.define(),
      tP = new fP.g;

    function bP(PP) {
      let JP = PP.firstChild,
        RP = PP.lastChild;
      return JP && JP.to < RP.from ? {
        from: JP.to,
        to: RP.type.isError ? PP.to : RP.from
      } : null
    }

    function VP(PP) {
      let JP = PP.lastChild;
      return JP && JP.to == PP.to && JP.type.isError
    }

    function EP(PP, JP, RP) {
      for (let AP of PP.facet(UP)) {
        let fP = AP(PP, JP, RP);
        if (fP) return fP
      }
      return function(PP, JP, RP) {
        let AP = zP(PP);
        if (AP.length < RP) return null;
        let fP = null;
        for (let sP = AP.resolveStack(RP, 1); sP; sP = sP.next) {
          let SP = sP.node;
          if (SP.to <= RP || SP.from > RP) continue;
          if (fP && SP.from < JP) break;
          let GP = SP.type.prop(tP);
          if (GP && (SP.to < AP.length - 50 || AP.length == PP.doc.length || !VP(SP))) {
            let AP = GP(SP, PP);
            AP && AP.from <= RP && AP.from >= JP && AP.to > RP && (fP = AP)
          }
        }
        return fP
      }(PP, JP, RP)
    }

    function uP(PP, JP) {
      let RP = JP.mapPos(PP.from, 1),
        AP = JP.mapPos(PP.to, -1);
      return RP >= AP ? void 0 : {
        from: RP,
        to: AP
      }
    }
    const PJ = sP.D.define({
        map: uP
      }),
      JJ = sP.D.define({
        map: uP
      });

    function RJ(PP) {
      let JP = [];
      for (let {
          head: RP
        }
        of PP.state.selection.Dp) JP.some((PP => PP.from <= RP && PP.to >= RP)) || JP.push(PP.lineBlockAt(RP));
      return JP
    }
    const AJ = sP.H.define({
      create: () => SP.c.none,
      update(PP, JP) {
        JP.isUserEvent("delete") && JP.changes.iterChangedRanges(((JP, RP) => PP = fJ(PP, JP, RP))), PP = PP.map(JP.changes);
        for (let RP of JP.effects)
          if (RP.is(PJ) && !SJ(PP, RP.value.from, RP.value.to)) {
            let {
              preparePlaceholder: AP
            } = JP.state.facet(gJ), fP = AP ? SP.c.replace({
              widget: new zJ(AP(JP.state, RP.value))
            }) : yJ;
            PP = PP.update({
              add: [fP.range(RP.value.from, RP.value.to)]
            })
          } else RP.is(JJ) && (PP = PP.update({
            filter: (PP, JP) => RP.value.from != PP || RP.value.to != JP,
            filterFrom: RP.value.from,
            filterTo: RP.value.to
          }));
        return JP.selection && (PP = fJ(PP, JP.selection.main.head)), PP
      },
      provide: PP => SP.f.BA.from(PP),
      toJSON(PP, JP) {
        let RP = [];
        return PP.between(0, JP.doc.length, ((PP, JP) => {
          RP.push(PP, JP)
        })), RP
      },
      fromJSON(PP) {
        if (!Array.isArray(PP) || PP.length % 2) throw new RangeError("Invalid JSON for fold state");
        let JP = [];
        for (let RP = 0; RP < PP.length;) {
          let AP = PP[RP++],
            fP = PP[RP++];
          if ("number" != typeof AP || "number" != typeof fP) throw new RangeError("Invalid JSON for fold state");
          JP.push(yJ.range(AP, fP))
        }
        return SP.c.set(JP, !0)
      }
    });

    function fJ(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : JP,
        AP = !1;
      return PP.between(JP, RP, ((PP, fP) => {
        PP < RP && fP > JP && (AP = !0)
      })), AP ? PP.update({
        filterFrom: JP,
        filterTo: RP,
        filter: (PP, AP) => PP >= RP || AP <= JP
      }) : PP
    }

    function sJ(PP, JP, RP) {
      var AP;
      let fP = null;
      return null === (AP = PP.field(AJ, !1)) || void 0 === AP || AP.between(JP, RP, ((PP, JP) => {
        (!fP || fP.from > PP) && (fP = {
          from: PP,
          to: JP
        })
      })), fP
    }

    function SJ(PP, JP, RP) {
      let AP = !1;
      return PP.between(JP, JP, ((PP, fP) => {
        PP == JP && fP == RP && (AP = !0)
      })), AP
    }

    function GJ(PP, JP) {
      return PP.field(AJ, !1) ? JP : JP.concat(sP.D.appendConfig.of(jJ()))
    }

    function lJ(PP, JP) {
      let RP = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
        AP = PP.state.doc.lineAt(JP.from).number,
        fP = PP.state.doc.lineAt(JP.to).number;
      return SP.f.announce.of(`${PP.state.phrase(RP?"Folded lines":"Unfolded lines")} ${AP} ${PP.state.phrase("to")} ${fP}.`)
    }
    const wJ = [{
        key: "Ctrl-Shift-[",
        mac: "Cmd-Alt-[",
        run: PP => {
          for (let JP of RJ(PP)) {
            let RP = EP(PP.state, JP.from, JP.to);
            if (RP) return PP.dispatch({
              effects: GJ(PP.state, [PJ.of(RP), lJ(PP, RP)])
            }), !0
          }
          return !1
        }
      }, {
        key: "Ctrl-Shift-]",
        mac: "Cmd-Alt-]",
        run: PP => {
          if (!PP.state.field(AJ, !1)) return !1;
          let JP = [];
          for (let RP of RJ(PP)) {
            let AP = sJ(PP.state, RP.from, RP.to);
            AP && JP.push(JJ.of(AP), lJ(PP, AP, !1))
          }
          return JP.length && PP.dispatch({
            effects: JP
          }), JP.length > 0
        }
      }, {
        key: "Ctrl-Alt-[",
        run: PP => {
          let {
            state: JP
          } = PP, RP = [];
          for (let AP = 0; AP < JP.doc.length;) {
            let fP = PP.lineBlockAt(AP),
              sP = EP(JP, fP.from, fP.to);
            sP && RP.push(PJ.of(sP)), AP = (sP ? PP.lineBlockAt(sP.to) : fP).to + 1
          }
          return RP.length && PP.dispatch({
            effects: GJ(PP.state, RP)
          }), !!RP.length
        }
      }, {
        key: "Ctrl-Alt-]",
        run: PP => {
          let JP = PP.state.field(AJ, !1);
          if (!JP || !JP.size) return !1;
          let RP = [];
          return JP.between(0, PP.state.doc.length, ((PP, JP) => {
            RP.push(JJ.of({
              from: PP,
              to: JP
            }))
          })), PP.dispatch({
            effects: RP
          }), !0
        }
      }],
      IJ = {
        placeholderDOM: null,
        preparePlaceholder: null,
        placeholderText: "\u2026"
      },
      gJ = sP.n.define({
        combine: PP => (0, sP.U)(PP, IJ)
      });

    function jJ(PP) {
      let JP = [AJ, HJ];
      return PP && JP.push(gJ.of(PP)), JP
    }

    function vJ(PP, JP) {
      let {
        state: RP
      } = PP, AP = RP.facet(gJ), fP = JP => {
        let RP = PP.lineBlockAt(PP.posAtDOM(JP.target)),
          AP = sJ(PP.state, RP.from, RP.to);
        AP && PP.dispatch({
          effects: JJ.of(AP)
        }), JP.preventDefault()
      };
      if (AP.placeholderDOM) return AP.placeholderDOM(PP, fP, JP);
      let sP = document.createElement("span");
      return sP.textContent = AP.placeholderText, sP.setAttribute("aria-label", RP.phrase("folded code")), sP.title = RP.phrase("unfold"), sP.className = "cm-foldPlaceholder", sP.onclick = fP, sP
    }
    const yJ = SP.c.replace({
      widget: new class extends SP.n {
        toDOM(PP) {
          return vJ(PP, null)
        }
      }
    });
    class zJ extends SP.n {
      constructor(PP) {
        super(), this.value = PP
      }
      eq(PP) {
        return this.value == PP.value
      }
      toDOM(PP) {
        return vJ(PP, this.value)
      }
    }
    const pJ = {
      openText: "\u2304",
      closedText: "\u203a",
      markerDOM: null,
      domEventHandlers: {},
      foldingChanged: () => !1
    };
    class xJ extends SP.i {
      constructor(PP, JP) {
        super(), this.config = PP, this.open = JP
      }
      eq(PP) {
        return this.config == PP.config && this.open == PP.open
      }
      toDOM(PP) {
        if (this.config.markerDOM) return this.config.markerDOM(this.open);
        let JP = document.createElement("span");
        return JP.textContent = this.open ? this.config.openText : this.config.closedText, JP.title = PP.state.phrase(this.open ? "Fold line" : "Unfold line"), JP
      }
    }

    function LJ() {
      let PP = {
          ...pJ,
          ...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
        },
        JP = new xJ(PP, !0),
        RP = new xJ(PP, !1),
        AP = SP.j.fromClass(class {
          constructor(PP) {
            this.from = PP.viewport.from, this.markers = this.buildMarkers(PP)
          }
          update(JP) {
            (JP.docChanged || JP.viewportChanged || JP.startState.facet(YP) != JP.state.facet(YP) || JP.startState.field(AJ, !1) != JP.state.field(AJ, !1) || zP(JP.startState) != zP(JP.state) || PP.foldingChanged(JP)) && (this.markers = this.buildMarkers(JP.view))
          }
          buildMarkers(PP) {
            let AP = new sP.w;
            for (let fP of PP.viewportLineBlocks) {
              let sP = sJ(PP.state, fP.from, fP.to) ? RP : EP(PP.state, fP.from, fP.to) ? JP : null;
              sP && AP.add(fP.from, fP.from, sP)
            }
            return AP.finish()
          }
        }),
        {
          domEventHandlers: fP
        } = PP;
      return [AP, (0, SP.D)({
        class: "cm-foldGutter",
        markers(PP) {
          var JP;
          return (null === (JP = PP.plugin(AP)) || void 0 === JP ? void 0 : JP.markers) || sP.z.empty
        },
        initialSpacer: () => new xJ(PP, !1),
        domEventHandlers: {
          ...fP,
          click: (PP, JP, RP) => {
            if (fP.click && fP.click(PP, JP, RP)) return !0;
            let AP = sJ(PP.state, JP.from, JP.to);
            if (AP) return PP.dispatch({
              effects: JJ.of(AP)
            }), !0;
            let sP = EP(PP.state, JP.from, JP.to);
            return !!sP && (PP.dispatch({
              effects: PJ.of(sP)
            }), !0)
          }
        }
      }), jJ()]
    }
    const HJ = SP.f.baseTheme({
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
    class ZJ {
      constructor(PP, JP) {
        let RP;

        function AP(PP) {
          let JP = lP.b.newName();
          return (RP || (RP = Object.create(null)))["." + JP] = PP, JP
        }
        this.specs = PP;
        const fP = "string" == typeof JP.all ? JP.all : JP.all ? AP(JP.all) : void 0,
          sP = JP.scope;
        this.scope = sP instanceof jP ? PP => PP.prop(wP) == sP.data : sP ? PP => PP == sP : void 0, this.style = (0, GP.h)(PP.map((PP => ({
          tag: PP.tag,
          class: PP.class || AP(Object.assign({}, PP, {
            tag: null
          }))
        }))), {
          all: fP
        }).style, this.module = RP ? new lP.b(RP) : null, this.themeType = JP.themeType
      }
      static define(PP, JP) {
        return new ZJ(PP, JP || {})
      }
    }
    const nJ = sP.n.define(),
      DJ = sP.n.define({
        combine: PP => PP.length ? [PP[0]] : null
      });

    function TJ(PP) {
      let JP = PP.facet(nJ);
      return JP.length ? JP : PP.facet(DJ)
    }

    function hJ(PP, JP) {
      let RP, AP = [YJ];
      return PP instanceof ZJ && (PP.module && AP.push(SP.f.styleModule.of(PP.module)), RP = PP.themeType), (null === JP || void 0 === JP ? void 0 : JP.fallback) ? AP.push(DJ.of(PP)) : RP ? AP.push(nJ.computeN([SP.f.darkTheme], (JP => JP.facet(SP.f.darkTheme) == ("dark" == RP) ? [PP] : []))) : AP.push(nJ.of(PP)), AP
    }
    class aJ {
      constructor(PP) {
        this.markCache = Object.create(null), this.tree = zP(PP.state), this.BA = this.buildDeco(PP, TJ(PP.state)), this.decoratedTo = PP.viewport.to
      }
      update(PP) {
        let JP = zP(PP.state),
          RP = TJ(PP.state),
          AP = RP != TJ(PP.startState),
          {
            viewport: fP
          } = PP.view,
          sP = PP.changes.mapPos(this.decoratedTo, 1);
        JP.length < fP.to && !AP && JP.type == this.tree.type && sP >= fP.to ? (this.BA = this.BA.map(PP.changes), this.decoratedTo = sP) : (JP != this.tree || PP.viewportChanged || AP) && (this.tree = JP, this.BA = this.buildDeco(PP.view, RP), this.decoratedTo = fP.to)
      }
      buildDeco(PP, JP) {
        if (!JP || !this.tree.length) return SP.c.none;
        let RP = new sP.w;
        for (let {
            from: AP,
            to: fP
          }
          of PP.vAP)(0, GP.c)(this.tree, JP, ((PP, JP, AP) => {
          RP.add(PP, JP, this.markCache[AP] || (this.markCache[AP] = SP.c.mark({
            class: AP
          })))
        }), AP, fP);
        return RP.finish()
      }
    }
    const YJ = sP.s.high(SP.j.fromClass(aJ, {
        BA: PP => PP.BA
      })),
      iJ = ZJ.define([{
        tag: GP.k.meta,
        color: "#404740"
      }, {
        tag: GP.k.link,
        textDecoration: "underline"
      }, {
        tag: GP.k.heading,
        textDecoration: "underline",
        fontWeight: "bold"
      }, {
        tag: GP.k.emphasis,
        fontStyle: "italic"
      }, {
        tag: GP.k.strong,
        fontWeight: "bold"
      }, {
        tag: GP.k.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: GP.k.keyword,
        color: "#708"
      }, {
        tag: [GP.k.atom, GP.k.bool, GP.k.url, GP.k.contentSeparator, GP.k.labelName],
        color: "#219"
      }, {
        tag: [GP.k.literal, GP.k.inserted],
        color: "#164"
      }, {
        tag: [GP.k.string, GP.k.deleted],
        color: "#a11"
      }, {
        tag: [GP.k.regexp, GP.k.escape, GP.k.special(GP.k.string)],
        color: "#e40"
      }, {
        tag: GP.k.definition(GP.k.variableName),
        color: "#00f"
      }, {
        tag: GP.k.local(GP.k.variableName),
        color: "#30a"
      }, {
        tag: [GP.k.typeName, GP.k.namespace],
        color: "#085"
      }, {
        tag: GP.k.className,
        color: "#167"
      }, {
        tag: [GP.k.special(GP.k.variableName), GP.k.macroName],
        color: "#256"
      }, {
        tag: GP.k.definition(GP.k.propertyName),
        color: "#00c"
      }, {
        tag: GP.k.comment,
        color: "#940"
      }, {
        tag: GP.k.invalid,
        color: "#f00"
      }]),
      WJ = SP.f.baseTheme({
        "&.cm-focused .cm-matchingBracket": {
          backgroundColor: "#328c8252"
        },
        "&.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#bb555544"
        }
      }),
      mJ = 1e4,
      OJ = "()[]{}",
      rJ = sP.n.define({
        combine: PP => (0, sP.U)(PP, {
          afterCursor: !0,
          brackets: OJ,
          maxScanDistance: mJ,
          renderMatch: NJ
        })
      }),
      XJ = SP.c.mark({
        class: "cm-matchingBracket"
      }),
      oJ = SP.c.mark({
        class: "cm-nonmatchingBracket"
      });

    function NJ(PP) {
      let JP = [],
        RP = PP.matched ? XJ : oJ;
      return JP.push(RP.range(PP.start.from, PP.start.to)), PP.end && JP.push(RP.range(PP.end.from, PP.end.to)), JP
    }

    function cJ(PP) {
      let JP = [],
        RP = PP.facet(rJ);
      for (let AP of PP.selection.Dp) {
        if (!AP.empty) continue;
        let fP = KJ(PP, AP.head, -1, RP) || AP.head > 0 && KJ(PP, AP.head - 1, 1, RP) || RP.afterCursor && (KJ(PP, AP.head, 1, RP) || AP.head < PP.doc.length && KJ(PP, AP.head + 1, -1, RP));
        fP && (JP = JP.concat(RP.renderMatch(fP, PP)))
      }
      return SP.c.set(JP, !0)
    }
    const FJ = [SP.j.fromClass(class {
      constructor(PP) {
        this.paused = !1, this.BA = cJ(PP.state)
      }
      update(PP) {
        (PP.docChanged || PP.selectionSet || this.paused) && (PP.view.composing ? (this.BA = this.BA.map(PP.changes), this.paused = !0) : (this.BA = cJ(PP.state), this.paused = !1))
      }
    }, {
      BA: PP => PP.BA
    }), WJ];

    function kJ() {
      let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [rJ.of(PP), FJ]
    }
    const qJ = new fP.g;

    function eJ(PP, JP, RP) {
      let AP = PP.prop(JP < 0 ? fP.g.openedBy : fP.g.closedBy);
      if (AP) return AP;
      if (1 == PP.name.length) {
        let AP = RP.indexOf(PP.name);
        if (AP > -1 && AP % 2 == (JP < 0 ? 1 : 0)) return [RP[AP + JP]]
      }
      return null
    }

    function dJ(PP) {
      let JP = PP.type.prop(qJ);
      return JP ? JP(PP.node) : PP
    }

    function KJ(PP, JP, RP) {
      let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        fP = AP.maxScanDistance || mJ,
        sP = AP.brackets || OJ,
        SP = zP(PP),
        GP = SP.resolveInner(JP, RP);
      for (let lP = GP; lP; lP = lP.parent) {
        let AP = eJ(lP.type, RP, sP);
        if (AP && lP.from < lP.to) {
          let fP = dJ(lP);
          if (fP && (RP > 0 ? JP >= fP.from && JP < fP.to : JP > fP.from && JP <= fP.to)) return BJ(PP, JP, RP, lP, fP, AP, sP)
        }
      }
      return function(PP, JP, RP, AP, fP, sP, SP) {
        if (RP < 0 ? !JP : JP == PP.doc.length) return null;
        let GP = RP < 0 ? PP.sliceDoc(JP - 1, JP) : PP.sliceDoc(JP, JP + 1),
          lP = SP.indexOf(GP);
        if (lP < 0 || lP % 2 == 0 != RP > 0) return null;
        let wP = {
            from: RP < 0 ? JP - 1 : JP,
            to: RP > 0 ? JP + 1 : JP
          },
          IP = PP.doc.iterRange(JP, RP > 0 ? PP.doc.length : 0),
          gP = 0;
        for (let jP = 0; !IP.next().done && jP <= sP;) {
          let PP = IP.value;
          RP < 0 && (jP += PP.length);
          let sP = JP + jP * RP;
          for (let JP = RP > 0 ? 0 : PP.length - 1, GP = RP > 0 ? PP.length : -1; JP != GP; JP += RP) {
            let GP = SP.indexOf(PP[JP]);
            if (!(GP < 0 || AP.resolveInner(sP + JP, 1).type != fP))
              if (GP % 2 == 0 == RP > 0) gP++;
              else {
                if (1 == gP) return {
                  start: wP,
                  end: {
                    from: sP + JP,
                    to: sP + JP + 1
                  },
                  matched: GP >> 1 == lP >> 1
                };
                gP--
              }
          }
          RP > 0 && (jP += PP.length)
        }
        return IP.done ? {
          start: wP,
          matched: !1
        } : null
      }(PP, JP, RP, SP, GP.type, fP, sP)
    }

    function BJ(PP, JP, RP, AP, fP, sP, SP) {
      let GP = AP.parent,
        lP = {
          from: fP.from,
          to: fP.to
        },
        wP = 0,
        IP = null === GP || void 0 === GP ? void 0 : GP.cursor();
      if (IP && (RP < 0 ? IP.childBefore(AP.from) : IP.childAfter(AP.to)))
        do {
          if (RP < 0 ? IP.to <= AP.from : IP.from >= AP.to) {
            if (0 == wP && sP.indexOf(IP.type.name) > -1 && IP.from < IP.to) {
              let PP = dJ(IP);
              return {
                start: lP,
                end: PP ? {
                  from: PP.from,
                  to: PP.to
                } : void 0,
                matched: !0
              }
            }
            if (eJ(IP.type, RP, SP)) wP++;
            else if (eJ(IP.type, -RP, SP)) {
              if (0 == wP) {
                let PP = dJ(IP);
                return {
                  start: lP,
                  end: PP && PP.from < PP.to ? {
                    from: PP.from,
                    to: PP.to
                  } : void 0,
                  matched: !1
                }
              }
              wP--
            }
          }
        } while (RP < 0 ? IP.prevSibling() : IP.nextSibling());
      return {
        start: lP,
        matched: !1
      }
    }
    const QJ = Object.create(null),
      CJ = [fP.n.none],
      MJ = [],
      UJ = Object.create(null),
      tJ = Object.create(null);
    for (let [EJ, uJ] of [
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
      ]) tJ[EJ] = VJ(QJ, uJ);

    function bJ(PP, JP) {
      MJ.indexOf(PP) > -1 || (MJ.push(PP), console.warn(JP))
    }

    function VJ(PP, JP) {
      let RP = [];
      for (let fP of JP.split(" ")) {
        let JP = [];
        for (let RP of fP.split(".")) {
          let AP = PP[RP] || GP.k[RP];
          AP ? "function" == typeof AP ? JP.length ? JP = JP.map(AP) : bJ(RP, `Modifier ${RP} used at start of tag`) : JP.length ? bJ(RP, `Tag ${RP} used as modifier`) : JP = Array.isArray(AP) ? AP : [AP] : bJ(RP, `Unknown highlighting tag ${RP}`)
        }
        for (let PP of JP) RP.push(PP)
      }
      if (!RP.length) return 0;
      let AP = JP.replace(/ /g, "_"),
        sP = AP + " " + RP.map((PP => PP.id)),
        SP = UJ[sP];
      if (SP) return SP.id;
      let lP = UJ[sP] = fP.n.define({
        id: CJ.length,
        name: AP,
        props: [(0, GP.e)({
          [AP]: RP
        })]
      });
      return CJ.push(lP), lP.id
    }
    SP.d.RTL, SP.d.LTR
  },
  57279: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => HP,
      c: () => TP
    });
    var AP = RP(57233),
      fP = RP(57227),
      sP = RP(57238);
    class SP {
      constructor(PP, JP, RP) {
        this.from = PP, this.to = JP, this.diagnostic = RP
      }
    }
    class GP {
      constructor(PP, JP, RP) {
        this.diagnostics = PP, this.panel = JP, this.selected = RP
      }
      static init(PP, JP, RP) {
        let sP = RP.facet(nP).markerFilter;
        sP && (PP = sP(PP, RP));
        let SP = PP.slice().sort(((PP, JP) => PP.from - JP.from || PP.to - JP.to)),
          wP = new fP.w,
          IP = [],
          gP = 0,
          jP = RP.doc.iter(),
          vP = 0,
          yP = RP.doc.length;
        for (let fP = 0;;) {
          let PP, JP, RP = fP == SP.length ? null : SP[fP];
          if (!RP && !IP.length) break;
          if (IP.length) PP = gP, JP = IP.reduce(((PP, JP) => Math.min(PP, JP.to)), RP && RP.from > PP ? RP.from : 1e8);
          else {
            if (PP = RP.from, PP > yP) break;
            JP = RP.to, IP.push(RP), fP++
          }
          for (; fP < SP.length;) {
            let RP = SP[fP];
            if (RP.from != PP || !(RP.to > RP.from || RP.to == PP)) {
              JP = Math.min(RP.from, JP);
              break
            }
            IP.push(RP), fP++, JP = Math.min(RP.to, JP)
          }
          JP = Math.min(JP, yP);
          let sP = !1;
          if (IP.some((RP => RP.from == PP && (RP.to == JP || JP == yP))) && (sP = PP == JP, !sP && JP - PP < 10)) {
            let RP = PP - (vP + jP.value.length);
            RP > 0 && (jP.next(RP), vP = PP);
            for (let AP = PP;;) {
              if (AP >= JP) {
                sP = !0;
                break
              }
              if (!jP.lineBreak && vP + jP.value.length > AP) break;
              AP = vP + jP.value.length, vP += jP.value.length, jP.next()
            }
          }
          let GP = oP(IP);
          if (sP) wP.add(PP, PP, AP.c.widget({
            widget: new YP(GP),
            diagnostics: IP.slice()
          }));
          else {
            let RP = IP.reduce(((PP, JP) => JP.markClass ? PP + " " + JP.markClass : PP), "");
            wP.add(PP, JP, AP.c.mark({
              class: "cm-lintRange cm-lintRange-" + GP + RP,
              diagnostics: IP.slice(),
              inclusiveEnd: IP.some((PP => PP.to > JP))
            }))
          }
          if (gP = JP, gP == yP) break;
          for (let AP = 0; AP < IP.length; AP++) IP[AP].to <= gP && IP.splice(AP--, 1)
        }
        let zP = wP.finish();
        return new GP(zP, JP, lP(zP))
      }
    }

    function lP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        AP = null;
      return PP.between(RP, 1e9, ((PP, RP, fP) => {
        let {
          spec: sP
        } = fP;
        if (!(JP && sP.diagnostics.indexOf(JP) < 0))
          if (AP) {
            if (sP.diagnostics.indexOf(AP.diagnostic) < 0) return !1;
            AP = new SP(AP.from, RP, AP.diagnostic)
          } else AP = new SP(PP, RP, JP || sP.diagnostics[0])
      })), AP
    }

    function wP(PP, JP) {
      let RP = JP.pos,
        AP = JP.end || RP,
        fP = PP.state.facet(nP).hideOn(PP, RP, AP);
      if (null != fP) return fP;
      let sP = PP.startState.doc.lineAt(JP.pos);
      return !(!PP.effects.some((PP => PP.is(gP))) && !PP.changes.touchesRange(sP.from, Math.max(sP.to, AP)))
    }

    function IP(PP, JP) {
      return PP.field(yP, !1) ? JP : JP.concat(fP.D.appendConfig.of(NP))
    }
    const gP = fP.D.define(),
      jP = fP.D.define(),
      vP = fP.D.define(),
      yP = fP.H.define({
        create: () => new GP(AP.c.none, null, null),
        update(PP, JP) {
          if (JP.docChanged && PP.diagnostics.size) {
            let RP = PP.diagnostics.map(JP.changes),
              AP = null,
              fP = PP.panel;
            if (PP.selected) {
              let fP = JP.changes.mapPos(PP.selected.from, 1);
              AP = lP(RP, PP.selected.diagnostic, fP) || lP(RP, null, fP)
            }!RP.size && fP && JP.state.facet(nP).autoPanel && (fP = null), PP = new GP(RP, fP, AP)
          }
          for (let RP of JP.effects)
            if (RP.is(gP)) {
              let AP = JP.state.facet(nP).autoPanel ? RP.value.length ? WP.open : null : PP.panel;
              PP = GP.init(RP.value, AP, JP.state)
            } else RP.is(jP) ? PP = new GP(PP.diagnostics, RP.value ? WP.open : null, PP.selected) : RP.is(vP) && (PP = new GP(PP.diagnostics, PP.panel, RP.value));
          return PP
        },
        provide: PP => [AP.db.from(PP, (PP => PP.panel)), AP.f.BA.from(PP, (PP => PP.diagnostics))]
      });
    const zP = AP.c.mark({
      class: "cm-lintRange cm-lintRange-active"
    });

    function pP(PP, JP, RP) {
      let AP, {
          diagnostics: fP
        } = PP.state.field(yP),
        sP = -1,
        SP = -1;
      fP.between(JP - (RP < 0 ? 1 : 0), JP + (RP > 0 ? 1 : 0), ((PP, fP, GP) => {
        let {
          spec: lP
        } = GP;
        if (JP >= PP && JP <= fP && (PP == fP || (JP > PP || RP > 0) && (JP < fP || RP < 0))) return AP = lP.diagnostics, sP = PP, SP = fP, !1
      }));
      let GP = PP.state.facet(nP).tooltipFilter;
      return AP && GP && (AP = GP(AP, PP.state)), AP ? {
        pos: sP,
        end: SP,
        above: PP.state.doc.lineAt(sP).to < SP,
        create: () => ({
          dom: xP(PP, AP)
        })
      } : null
    }

    function xP(PP, JP) {
      return (0, sP.d)("ul", {
        class: "cm-tooltip-lint"
      }, JP.map((JP => aP(PP, JP, !1))))
    }
    const LP = PP => {
        let JP = PP.state.field(yP, !1);
        return !(!JP || !JP.panel) && (PP.dispatch({
          effects: jP.of(!1)
        }), !0)
      },
      HP = [{
        key: "Mod-Shift-m",
        run: PP => {
          let JP = PP.state.field(yP, !1);
          JP && JP.panel || PP.dispatch({
            effects: IP(PP.state, [jP.of(!0)])
          });
          let RP = (0, AP.x)(PP, WP.open);
          return RP && RP.dom.querySelector(".cm-panel-lint ul").focus(), !0
        },
        preventDefault: !0
      }, {
        key: "F8",
        run: PP => {
          let JP = PP.state.field(yP, !1);
          if (!JP) return !1;
          let RP = PP.state.selection.main,
            AP = lP(JP.diagnostics, null, RP.to + 1);
          return !(!AP && (AP = lP(JP.diagnostics, null, 0), !AP || AP.from == RP.from && AP.to == RP.to)) && (PP.dispatch({
            selection: {
              anchor: AP.from,
              head: AP.to
            },
            scrollIntoView: !0
          }), !0)
        }
      }],
      ZP = AP.j.fromClass(class {
        constructor(PP) {
          this.view = PP, this.timeout = -1, this.set = !0;
          let {
            delay: JP
          } = PP.state.facet(nP);
          this.lintTime = Date.now() + JP, this.run = this.run.bind(this), this.timeout = setTimeout(this.run, JP)
        }
        run() {
          clearTimeout(this.timeout);
          let PP = Date.now();
          if (PP < this.lintTime - 10) this.timeout = setTimeout(this.run, this.lintTime - PP);
          else {
            this.set = !1;
            let {
              state: PP
            } = this.view, {
              sources: JP
            } = PP.facet(nP);
            JP.length && function(PP, JP, RP) {
              let AP = [],
                fP = -1;
              for (let sP of PP) sP.then((RP => {
                AP.push(RP), clearTimeout(fP), AP.length == PP.length ? JP(AP) : fP = setTimeout((() => JP(AP)), 200)
              }), RP)
            }(JP.map((PP => Promise.resolve(PP(this.view)))), (JP => {
              this.view.state.doc == PP.doc && this.view.dispatch(function(PP, JP) {
                return {
                  effects: IP(PP, [gP.of(JP)])
                }
              }(this.view.state, JP.reduce(((PP, JP) => PP.concat(JP)))))
            }), (PP => {
              (0, AP.V)(this.view.state, PP)
            }))
          }
        }
        update(PP) {
          let JP = PP.state.facet(nP);
          (PP.docChanged || JP != PP.startState.facet(nP) || JP.needsRefresh && JP.needsRefresh(PP)) && (this.lintTime = Date.now() + JP.delay, this.set || (this.set = !0, this.timeout = setTimeout(this.run, JP.delay)))
        }
        force() {
          this.set && (this.lintTime = Date.now(), this.run())
        }
        destroy() {
          clearTimeout(this.timeout)
        }
      });
    const nP = fP.n.define({
      combine: PP => ({
        sources: PP.map((PP => PP.source)).filter((PP => null != PP)),
        ...(0, fP.U)(PP.map((PP => PP.config)), {
          delay: 750,
          markerFilter: null,
          tooltipFilter: null,
          needsRefresh: null,
          hideOn: () => null
        }, {
          delay: Math.max,
          markerFilter: DP,
          tooltipFilter: DP,
          needsRefresh: (PP, JP) => PP ? JP ? RP => PP(RP) || JP(RP) : PP : JP,
          hideOn: (PP, JP) => PP ? JP ? (RP, AP, fP) => PP(RP, AP, fP) || JP(RP, AP, fP) : PP : JP,
          autoPanel: (PP, JP) => PP || JP
        })
      })
    });

    function DP(PP, JP) {
      return PP ? JP ? (RP, AP) => JP(PP(RP, AP), AP) : PP : JP
    }

    function TP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return [nP.of({
        source: PP,
        config: JP
      }), ZP, NP]
    }

    function hP(PP) {
      let JP = [];
      if (PP) PP: for (let {
          name: RP
        }
        of PP) {
        for (let PP = 0; PP < RP.length; PP++) {
          let AP = RP[PP];
          if (/[a-zA-Z]/.test(AP) && !JP.some((PP => PP.toLowerCase() == AP.toLowerCase()))) {
            JP.push(AP);
            continue PP
          }
        }
        JP.push("")
      }
      return JP
    }

    function aP(PP, JP, RP) {
      var AP;
      let fP = RP ? hP(JP.actions) : [];
      return (0, sP.d)("li", {
        class: "cm-diagnostic cm-diagnostic-" + JP.severity
      }, (0, sP.d)("span", {
        class: "cm-diagnosticText"
      }, JP.renderMessage ? JP.renderMessage(PP) : JP.message), null === (AP = JP.actions) || void 0 === AP ? void 0 : AP.map(((RP, AP) => {
        let SP = !1,
          GP = AP => {
            if (AP.preventDefault(), SP) return;
            SP = !0;
            let fP = lP(PP.state.field(yP).diagnostics, JP);
            fP && RP.apply(PP, fP.from, fP.to)
          },
          {
            name: wP
          } = RP,
          IP = fP[AP] ? wP.indexOf(fP[AP]) : -1,
          gP = IP < 0 ? wP : [wP.slice(0, IP), (0, sP.d)("u", wP.slice(IP, IP + 1)), wP.slice(IP + 1)],
          jP = RP.markClass ? " " + RP.markClass : "";
        return (0, sP.d)("button", {
          type: "button",
          class: "cm-diagnosticAction" + jP,
          onclick: GP,
          onmousedown: GP,
          "aria-label": ` Action: ${wP}${IP<0?"":` (access key "${fP[AP]})"`}.`
        }, gP)
      })), JP.source && (0, sP.d)("div", {
        class: "cm-diagnosticSource"
      }, JP.source))
    }
    class YP extends AP.n {
      constructor(PP) {
        super(), this.sev = PP
      }
      eq(PP) {
        return PP.sev == this.sev
      }
      toDOM() {
        return (0, sP.d)("span", {
          class: "cm-lintPoint cm-lintPoint-" + this.sev
        })
      }
    }
    class iP {
      constructor(PP, JP) {
        this.diagnostic = JP, this.id = "item_" + Math.floor(4294967295 * Math.random()).toString(16), this.dom = aP(PP, JP, !0), this.dom.id = this.id, this.dom.setAttribute("role", "option")
      }
    }
    class WP {
      constructor(PP) {
        this.view = PP, this.items = [];
        this.list = (0, sP.d)("ul", {
          tabIndex: 0,
          role: "listbox",
          "aria-label": this.view.state.phrase("Diagnostics"),
          onkeydown: JP => {
            if (!(JP.ctrlKey || JP.altKey || JP.metaKey)) {
              if (27 == JP.keyCode) LP(this.view), this.view.focus();
              else if (38 == JP.keyCode || 33 == JP.keyCode) this.moveSelection((this.selectedIndex - 1 + this.items.length) % this.items.length);
              else if (40 == JP.keyCode || 34 == JP.keyCode) this.moveSelection((this.selectedIndex + 1) % this.items.length);
              else if (36 == JP.keyCode) this.moveSelection(0);
              else if (35 == JP.keyCode) this.moveSelection(this.items.length - 1);
              else if (13 == JP.keyCode) this.view.focus();
              else {
                if (!(JP.keyCode >= 65 && JP.keyCode <= 90 && this.selectedIndex >= 0)) return;
                {
                  let {
                    diagnostic: RP
                  } = this.items[this.selectedIndex], AP = hP(RP.actions);
                  for (let fP = 0; fP < AP.length; fP++)
                    if (AP[fP].toUpperCase().charCodeAt(0) == JP.keyCode) {
                      let JP = lP(this.view.state.field(yP).diagnostics, RP);
                      JP && RP.actions[fP].apply(PP, JP.from, JP.to)
                    }
                }
              }
              JP.preventDefault()
            }
          },
          onclick: PP => {
            for (let JP = 0; JP < this.items.length; JP++) this.items[JP].dom.contains(PP.target) && this.moveSelection(JP)
          }
        }), this.dom = (0, sP.d)("div", {
          class: "cm-panel-lint"
        }, this.list, (0, sP.d)("button", {
          type: "button",
          name: "close",
          "aria-label": this.view.state.phrase("close"),
          onclick: () => LP(this.view)
        }, "\xd7")), this.update()
      }
      get selectedIndex() {
        let PP = this.view.state.field(yP).selected;
        if (!PP) return -1;
        for (let JP = 0; JP < this.items.length; JP++)
          if (this.items[JP].diagnostic == PP.diagnostic) return JP;
        return -1
      }
      update() {
        let {
          diagnostics: PP,
          selected: JP
        } = this.view.state.field(yP), RP = 0, AP = !1, fP = null, sP = new Set;
        for (PP.between(0, this.view.state.doc.length, ((PP, SP, GP) => {
            let {
              spec: lP
            } = GP;
            for (let wP of lP.diagnostics) {
              if (sP.has(wP)) continue;
              sP.add(wP);
              let PP, SP = -1;
              for (let JP = RP; JP < this.items.length; JP++)
                if (this.items[JP].diagnostic == wP) {
                  SP = JP;
                  break
                } SP < 0 ? (PP = new iP(this.view, wP), this.items.splice(RP, 0, PP), AP = !0) : (PP = this.items[SP], SP > RP && (this.items.splice(RP, SP - RP), AP = !0)), JP && PP.diagnostic == JP.diagnostic ? PP.dom.hasAttribute("aria-selected") || (PP.dom.setAttribute("aria-selected", "true"), fP = PP) : PP.dom.hasAttribute("aria-selected") && PP.dom.removeAttribute("aria-selected"), RP++
            }
          })); RP < this.items.length && !(1 == this.items.length && this.items[0].diagnostic.from < 0);) AP = !0, this.items.pop();
        0 == this.items.length && (this.items.push(new iP(this.view, {
          from: -1,
          to: -1,
          severity: "info",
          message: this.view.state.phrase("No diagnostics")
        })), AP = !0), fP ? (this.list.setAttribute("aria-activedescendant", fP.id), this.view.requestMeasure({
          key: this,
          read: () => ({
            sel: fP.dom.getBoundingClientRect(),
            panel: this.list.getBoundingClientRect()
          }),
          write: PP => {
            let {
              sel: JP,
              panel: RP
            } = PP, AP = RP.height / this.list.offsetHeight;
            JP.top < RP.top ? this.list.scrollTop -= (RP.top - JP.top) / AP : JP.bottom > RP.bottom && (this.list.scrollTop += (JP.bottom - RP.bottom) / AP)
          }
        })) : this.selectedIndex < 0 && this.list.removeAttribute("aria-activedescendant"), AP && this.sync()
      }
      sync() {
        let PP = this.list.firstChild;

        function JP() {
          let JP = PP;
          PP = JP.nextSibling, JP.remove()
        }
        for (let RP of this.items)
          if (RP.dom.parentNode == this.list) {
            for (; PP != RP.dom;) JP();
            PP = RP.dom.nextSibling
          } else this.list.insertBefore(RP.dom, PP);
        for (; PP;) JP()
      }
      moveSelection(PP) {
        if (this.selectedIndex < 0) return;
        let JP = lP(this.view.state.field(yP).diagnostics, this.items[PP].diagnostic);
        JP && this.view.dispatch({
          selection: {
            anchor: JP.from,
            head: JP.to
          },
          scrollIntoView: !0,
          effects: vP.of(JP)
        })
      }
      static open(PP) {
        return new WP(PP)
      }
    }

    function mP(PP) {
      return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${arguments.length>1&&void 0!==arguments[1]?arguments[1]:'viewBox="0 0 40 40"'}>${encodeURIComponent(PP)}</svg>')`
    }

    function OP(PP) {
      return mP(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${PP}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"')
    }
    const rP = AP.f.baseTheme({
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
        backgroundImage: OP("#d11")
      },
      ".cm-lintRange-warning": {
        backgroundImage: OP("orange")
      },
      ".cm-lintRange-info": {
        backgroundImage: OP("#999")
      },
      ".cm-lintRange-hint": {
        backgroundImage: OP("#66d")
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

    function XP(PP) {
      return "error" == PP ? 4 : "warning" == PP ? 3 : "info" == PP ? 2 : 1
    }

    function oP(PP) {
      let JP = "hint",
        RP = 1;
      for (let AP of PP) {
        let PP = XP(AP.severity);
        PP > RP && (RP = PP, JP = AP.severity)
      }
      return JP
    }
    AP.i;
    const NP = [yP, AP.f.BA.compute([yP], (PP => {
      let {
        selected: JP,
        panel: RP
      } = PP.field(yP);
      return JP && RP && JP.from != JP.to ? AP.c.set([zP.range(JP.from, JP.to)]) : AP.c.none
    })), (0, AP.M)(pP, {
      hideOn: wP
    }), rP]
  },
  57272: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => EP,
      e: () => xP,
      h: () => uP
    });
    var AP = RP(57233),
      fP = RP(57227),
      sP = RP(57238);
    const SP = "function" == typeof String.prototype.normalize ? PP => PP.normalize("NFKD") : PP => PP;
    class GP {
      constructor(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : PP.length,
          fP = arguments.length > 4 ? arguments[4] : void 0,
          sP = arguments.length > 5 ? arguments[5] : void 0;
        this.test = sP, this.value = {
          from: 0,
          to: 0
        }, this.done = !1, this.matches = [], this.buffer = "", this.bufferPos = 0, this.iter = PP.iterRange(RP, AP), this.bufferStart = RP, this.normalize = fP ? PP => fP(SP(PP)) : SP, this.query = this.normalize(JP)
      }
      peek() {
        if (this.bufferPos == this.buffer.length) {
          if (this.bufferStart += this.buffer.length, this.iter.next(), this.iter.done) return -1;
          this.bufferPos = 0, this.buffer = this.iter.value
        }
        return (0, fP.P)(this.buffer, this.bufferPos)
      }
      next() {
        for (; this.matches.length;) this.matches.pop();
        return this.nextOverlapping()
      }
      nextOverlapping() {
        for (;;) {
          let PP = this.peek();
          if (PP < 0) return this.done = !0, this;
          let JP = (0, fP.cb)(PP),
            RP = this.bufferStart + this.bufferPos;
          this.bufferPos += (0, fP.R)(PP);
          let AP = this.normalize(JP);
          if (AP.length)
            for (let fP = 0, sP = RP;; fP++) {
              let PP = AP.charCodeAt(fP),
                SP = this.match(PP, sP, this.bufferPos + this.bufferStart);
              if (fP == AP.length - 1) {
                if (SP) return this.value = SP, this;
                break
              }
              sP == RP && fP < JP.length && JP.charCodeAt(fP) == PP && sP++
            }
        }
      }
      match(PP, JP, RP) {
        let AP = null;
        for (let fP = 0; fP < this.matches.length; fP += 2) {
          let JP = this.matches[fP],
            sP = !1;
          this.query.charCodeAt(JP) == PP && (JP == this.query.length - 1 ? AP = {
            from: this.matches[fP + 1],
            to: RP
          } : (this.matches[fP]++, sP = !0)), sP || (this.matches.splice(fP, 2), fP -= 2)
        }
        return this.query.charCodeAt(0) == PP && (1 == this.query.length ? AP = {
          from: JP,
          to: RP
        } : this.matches.push(1, JP)), AP && this.test && !this.test(AP.from, AP.to, this.buffer, this.bufferStart) && (AP = null), AP
      }
    }
    "undefined" != typeof Symbol && (GP.prototype[Symbol.iterator] = function() {
      return this
    });
    const lP = {
        from: -1,
        to: -1,
        match: /.*/.exec("")
      },
      wP = "gm" + (null == /x/.unicode ? "" : "u");
    class IP {
      constructor(PP, JP, RP) {
        let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : PP.length;
        if (this.text = PP, this.to = fP, this.curLine = "", this.done = !1, this.value = lP, /\\[sWDnr]|\n|\r|\[\^/.test(JP)) return new vP(PP, JP, RP, AP, fP);
        this.re = new RegExp(JP, wP + ((null === RP || void 0 === RP ? void 0 : RP.ignoreCase) ? "i" : "")), this.test = null === RP || void 0 === RP ? void 0 : RP.test, this.iter = PP.iter();
        let sP = PP.lineAt(AP);
        this.curLineStart = sP.from, this.matchPos = yP(PP, AP), this.getLine(this.curLineStart)
      }
      getLine(PP) {
        this.iter.next(PP), this.iter.lineBreak ? this.curLine = "" : (this.curLine = this.iter.value, this.curLineStart + this.curLine.length > this.to && (this.curLine = this.curLine.slice(0, this.to - this.curLineStart)), this.iter.next())
      }
      nextLine() {
        this.curLineStart = this.curLineStart + this.curLine.length + 1, this.curLineStart > this.to ? this.curLine = "" : this.getLine(0)
      }
      next() {
        for (let PP = this.matchPos - this.curLineStart;;) {
          this.re.lastIndex = PP;
          let JP = this.matchPos <= this.to && this.re.exec(this.curLine);
          if (JP) {
            let RP = this.curLineStart + JP.index,
              AP = RP + JP[0].length;
            if (this.matchPos = yP(this.text, AP + (RP == AP ? 1 : 0)), RP == this.curLineStart + this.curLine.length && this.nextLine(), (RP < AP || RP > this.value.to) && (!this.test || this.test(RP, AP, JP))) return this.value = {
              from: RP,
              to: AP,
              match: JP
            }, this;
            PP = this.matchPos - this.curLineStart
          } else {
            if (!(this.curLineStart + this.curLine.length < this.to)) return this.done = !0, this;
            this.nextLine(), PP = 0
          }
        }
      }
    }
    const gP = new WeakMap;
    class jP {
      constructor(PP, JP) {
        this.from = PP, this.text = JP
      }
      get to() {
        return this.from + this.text.length
      }
      static get(PP, JP, RP) {
        let AP = gP.get(PP);
        if (!AP || AP.from >= RP || AP.to <= JP) {
          let AP = new jP(JP, PP.sliceString(JP, RP));
          return gP.set(PP, AP), AP
        }
        if (AP.from == JP && AP.to == RP) return AP;
        let {
          text: fP,
          from: sP
        } = AP;
        return sP > JP && (fP = PP.sliceString(JP, sP) + fP, sP = JP), AP.to < RP && (fP += PP.sliceString(AP.to, RP)), gP.set(PP, new jP(sP, fP)), new jP(JP, fP.slice(JP - sP, RP - sP))
      }
    }
    class vP {
      constructor(PP, JP, RP, AP, fP) {
        this.text = PP, this.to = fP, this.done = !1, this.value = lP, this.matchPos = yP(PP, AP), this.re = new RegExp(JP, wP + ((null === RP || void 0 === RP ? void 0 : RP.ignoreCase) ? "i" : "")), this.test = null === RP || void 0 === RP ? void 0 : RP.test, this.flat = jP.get(PP, AP, this.chunkEnd(AP + 5e3))
      }
      chunkEnd(PP) {
        return PP >= this.to ? this.to : this.text.lineAt(PP).to
      }
      next() {
        for (;;) {
          let PP = this.re.lastIndex = this.matchPos - this.flat.from,
            JP = this.re.exec(this.flat.text);
          if (JP && !JP[0] && JP.index == PP && (this.re.lastIndex = PP + 1, JP = this.re.exec(this.flat.text)), JP) {
            let PP = this.flat.from + JP.index,
              RP = PP + JP[0].length;
            if ((this.flat.to >= this.to || JP.index + JP[0].length <= this.flat.text.length - 10) && (!this.test || this.test(PP, RP, JP))) return this.value = {
              from: PP,
              to: RP,
              match: JP
            }, this.matchPos = yP(this.text, RP + (PP == RP ? 1 : 0)), this
          }
          if (this.flat.to == this.to) return this.done = !0, this;
          this.flat = jP.get(this.text, this.flat.from, this.chunkEnd(this.flat.from + 2 * this.flat.text.length))
        }
      }
    }

    function yP(PP, JP) {
      if (JP >= PP.length) return JP;
      let RP, AP = PP.lineAt(JP);
      for (; JP < AP.to && (RP = AP.text.charCodeAt(JP - AP.from)) >= 56320 && RP < 57344;) JP++;
      return JP
    }
    "undefined" != typeof Symbol && (IP.prototype[Symbol.iterator] = vP.prototype[Symbol.iterator] = function() {
      return this
    });
    const zP = {
        highlightWordAroundCursor: !1,
        minSelectionLength: 1,
        maxMatches: 100,
        wholeWords: !1
      },
      pP = fP.n.define({
        combine: PP => (0, fP.U)(PP, zP, {
          highlightWordAroundCursor: (PP, JP) => PP || JP,
          minSelectionLength: Math.min,
          maxMatches: Math.min
        })
      });

    function xP(PP) {
      let JP = [DP, nP];
      return PP && JP.push(pP.of(PP)), JP
    }
    const LP = AP.c.mark({
        class: "cm-selectionMatch"
      }),
      HP = AP.c.mark({
        class: "cm-selectionMatch cm-selectionMatch-main"
      });

    function ZP(PP, JP, RP, AP) {
      return (0 == RP || PP(JP.sliceDoc(RP - 1, RP)) != fP.e.Word) && (AP == JP.doc.length || PP(JP.sliceDoc(AP, AP + 1)) != fP.e.Word)
    }
    const nP = AP.j.fromClass(class {
        constructor(PP) {
          this.BA = this.getDeco(PP)
        }
        update(PP) {
          (PP.selectionSet || PP.docChanged || PP.viewportChanged) && (this.BA = this.getDeco(PP.view))
        }
        getDeco(PP) {
          let JP = PP.state.facet(pP),
            {
              state: RP
            } = PP,
            sP = RP.selection;
          if (sP.Dp.length > 1) return AP.c.none;
          let SP, lP = sP.main,
            wP = null;
          if (lP.empty) {
            if (!JP.highlightWordAroundCursor) return AP.c.none;
            let PP = RP.wordAt(lP.head);
            if (!PP) return AP.c.none;
            wP = RP.charCategorizer(lP.head), SP = RP.sliceDoc(PP.from, PP.to)
          } else {
            let PP = lP.to - lP.from;
            if (PP < JP.minSelectionLength || PP > 200) return AP.c.none;
            if (JP.wholeWords) {
              if (SP = RP.sliceDoc(lP.from, lP.to), wP = RP.charCategorizer(lP.head), !ZP(wP, RP, lP.from, lP.to) || ! function(PP, JP, RP, AP) {
                  return PP(JP.sliceDoc(RP, RP + 1)) == fP.e.Word && PP(JP.sliceDoc(AP - 1, AP)) == fP.e.Word
                }(wP, RP, lP.from, lP.to)) return AP.c.none
            } else if (SP = RP.sliceDoc(lP.from, lP.to), !SP) return AP.c.none
          }
          let IP = [];
          for (let fP of PP.vAP) {
            let PP = new GP(RP.doc, SP, fP.from, fP.to);
            for (; !PP.next().done;) {
              let {
                from: fP,
                to: sP
              } = PP.value;
              if ((!wP || ZP(wP, RP, fP, sP)) && (lP.empty && fP <= lP.from && sP >= lP.to ? IP.push(HP.range(fP, sP)) : (fP >= lP.to || sP <= lP.from) && IP.push(LP.range(fP, sP)), IP.length > JP.maxMatches)) return AP.c.none
            }
          }
          return AP.c.set(IP)
        }
      }, {
        BA: PP => PP.BA
      }),
      DP = AP.f.baseTheme({
        ".cm-selectionMatch": {
          backgroundColor: "#99ff7780"
        },
        ".cm-searchMatch .cm-selectionMatch": {
          backgroundColor: "transparent"
        }
      });
    const TP = fP.n.define({
      combine: PP => (0, fP.U)(PP, {
        top: !1,
        caseSensitive: !1,
        literal: !1,
        regexp: !1,
        wholeWord: !1,
        createPanel: PP => new PJ(PP),
        scrollToMatch: PP => AP.f.scrollIntoView(PP)
      })
    });
    class hP {
      constructor(PP) {
        this.search = PP.search, this.caseSensitive = !!PP.caseSensitive, this.literal = !!PP.literal, this.regexp = !!PP.regexp, this.replace = PP.replace || "", this.valid = !!this.search && (!this.regexp || function(PP) {
          try {
            return new RegExp(PP, wP), !0
          } catch (JP) {
            return !1
          }
        }(this.search)), this.unquoted = this.unquote(this.search), this.wholeWord = !!PP.wholeWord, this.test = PP.test
      }
      unquote(PP) {
        return this.literal ? PP : PP.replace(/\\([nrt\\])/g, ((PP, JP) => "n" == JP ? "\n" : "r" == JP ? "\r" : "t" == JP ? "\t" : "\\"))
      }
      eq(PP) {
        return this.search == PP.search && this.replace == PP.replace && this.caseSensitive == PP.caseSensitive && this.regexp == PP.regexp && this.wholeWord == PP.wholeWord && this.test == PP.test
      }
      create() {
        return this.regexp ? new rP(this) : new iP(this)
      }
      getCursor(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          RP = arguments.length > 2 ? arguments[2] : void 0,
          AP = PP.doc ? PP : fP.k.create({
            doc: PP
          });
        return null == RP && (RP = AP.doc.length), this.regexp ? WP(this, AP, JP, RP) : YP(this, AP, JP, RP)
      }
    }
    class aP {
      constructor(PP) {
        this.spec = PP
      }
    }

    function YP(PP, JP, RP, AP) {
      let sP;
      var SP, lP;
      return PP.wholeWord && (SP = JP.doc, lP = JP.charCategorizer(JP.selection.main.head), sP = (PP, JP, RP, AP) => ((AP > PP || AP + RP.length < JP) && (AP = Math.max(0, PP - 2), RP = SP.sliceString(AP, Math.min(SP.length, JP + 2))), (lP(mP(RP, PP - AP)) != fP.e.Word || lP(OP(RP, PP - AP)) != fP.e.Word) && (lP(OP(RP, JP - AP)) != fP.e.Word || lP(mP(RP, JP - AP)) != fP.e.Word))), PP.test && (sP = function(PP, JP, RP) {
        return (AP, fP, sP, SP) => {
          if (RP && !RP(AP, fP, sP, SP)) return !1;
          let GP = AP >= SP && fP <= SP + sP.length ? sP.slice(AP - SP, fP - SP) : JP.doc.sliceString(AP, fP);
          return PP(GP, JP, AP, fP)
        }
      }(PP.test, JP, sP)), new GP(JP.doc, PP.unquoted, RP, AP, PP.caseSensitive ? void 0 : PP => PP.toLowerCase(), sP)
    }
    class iP extends aP {
      constructor(PP) {
        super(PP)
      }
      nextMatch(PP, JP, RP) {
        let AP = YP(this.spec, PP, RP, PP.doc.length).nextOverlapping();
        if (AP.done) {
          let RP = Math.min(PP.doc.length, JP + this.spec.unquoted.length);
          AP = YP(this.spec, PP, 0, RP).nextOverlapping()
        }
        return AP.done || AP.value.from == JP && AP.value.to == RP ? null : AP.value
      }
      prevMatchInRange(PP, JP, RP) {
        for (let AP = RP;;) {
          let RP = Math.max(JP, AP - 1e4 - this.spec.unquoted.length),
            fP = YP(this.spec, PP, RP, AP),
            sP = null;
          for (; !fP.nextOverlapping().done;) sP = fP.value;
          if (sP) return sP;
          if (RP == JP) return null;
          AP -= 1e4
        }
      }
      prevMatch(PP, JP, RP) {
        let AP = this.prevMatchInRange(PP, 0, JP);
        return AP || (AP = this.prevMatchInRange(PP, Math.max(0, RP - this.spec.unquoted.length), PP.doc.length)), !AP || AP.from == JP && AP.to == RP ? null : AP
      }
      getReplacement(PP) {
        return this.spec.unquote(this.spec.replace)
      }
      matchAll(PP, JP) {
        let RP = YP(this.spec, PP, 0, PP.doc.length),
          AP = [];
        for (; !RP.next().done;) {
          if (AP.length >= JP) return null;
          AP.push(RP.value)
        }
        return AP
      }
      highlight(PP, JP, RP, AP) {
        let fP = YP(this.spec, PP, Math.max(0, JP - this.spec.unquoted.length), Math.min(RP + this.spec.unquoted.length, PP.doc.length));
        for (; !fP.next().done;) AP(fP.value.from, fP.value.to)
      }
    }

    function WP(PP, JP, RP, AP) {
      let sP;
      var SP;
      return PP.wholeWord && (SP = JP.charCategorizer(JP.selection.main.head), sP = (PP, JP, RP) => !RP[0].length || (SP(mP(RP.input, RP.index)) != fP.e.Word || SP(OP(RP.input, RP.index)) != fP.e.Word) && (SP(OP(RP.input, RP.index + RP[0].length)) != fP.e.Word || SP(mP(RP.input, RP.index + RP[0].length)) != fP.e.Word)), PP.test && (sP = function(PP, JP, RP) {
        return (AP, fP, sP) => (!RP || RP(AP, fP, sP)) && PP(sP[0], JP, AP, fP)
      }(PP.test, JP, sP)), new IP(JP.doc, PP.search, {
        ignoreCase: !PP.caseSensitive,
        test: sP
      }, RP, AP)
    }

    function mP(PP, JP) {
      return PP.slice((0, fP.Y)(PP, JP, !1), JP)
    }

    function OP(PP, JP) {
      return PP.slice(JP, (0, fP.Y)(PP, JP))
    }
    class rP extends aP {
      nextMatch(PP, JP, RP) {
        let AP = WP(this.spec, PP, RP, PP.doc.length).next();
        return AP.done && (AP = WP(this.spec, PP, 0, JP).next()), AP.done ? null : AP.value
      }
      prevMatchInRange(PP, JP, RP) {
        for (let AP = 1;; AP++) {
          let fP = Math.max(JP, RP - 1e4 * AP),
            sP = WP(this.spec, PP, fP, RP),
            SP = null;
          for (; !sP.next().done;) SP = sP.value;
          if (SP && (fP == JP || SP.from > fP + 10)) return SP;
          if (fP == JP) return null
        }
      }
      prevMatch(PP, JP, RP) {
        return this.prevMatchInRange(PP, 0, JP) || this.prevMatchInRange(PP, RP, PP.doc.length)
      }
      getReplacement(PP) {
        return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g, ((JP, RP) => {
          if ("&" == RP) return PP.match[0];
          if ("$" == RP) return "$";
          for (let AP = RP.length; AP > 0; AP--) {
            let JP = +RP.slice(0, AP);
            if (JP > 0 && JP < PP.match.length) return PP.match[JP] + RP.slice(AP)
          }
          return JP
        }))
      }
      matchAll(PP, JP) {
        let RP = WP(this.spec, PP, 0, PP.doc.length),
          AP = [];
        for (; !RP.next().done;) {
          if (AP.length >= JP) return null;
          AP.push(RP.value)
        }
        return AP
      }
      highlight(PP, JP, RP, AP) {
        let fP = WP(this.spec, PP, Math.max(0, JP - 250), Math.min(RP + 250, PP.doc.length));
        for (; !fP.next().done;) AP(fP.value.from, fP.value.to)
      }
    }
    const XP = fP.D.define(),
      oP = fP.D.define(),
      NP = fP.H.define({
        create: PP => new cP(UP(PP).create(), null),
        update(PP, JP) {
          for (let RP of JP.effects) RP.is(XP) ? PP = new cP(RP.value.create(), PP.panel) : RP.is(oP) && (PP = new cP(PP.query, RP.value ? MP : null));
          return PP
        },
        provide: PP => AP.db.from(PP, (PP => PP.panel))
      });
    class cP {
      constructor(PP, JP) {
        this.query = PP, this.panel = JP
      }
    }
    const FP = AP.c.mark({
        class: "cm-searchMatch"
      }),
      kP = AP.c.mark({
        class: "cm-searchMatch cm-searchMatch-selected"
      }),
      qP = AP.j.fromClass(class {
        constructor(PP) {
          this.view = PP, this.BA = this.highlight(PP.state.field(NP))
        }
        update(PP) {
          let JP = PP.state.field(NP);
          (JP != PP.startState.field(NP) || PP.docChanged || PP.selectionSet || PP.viewportChanged) && (this.BA = this.highlight(JP))
        }
        highlight(PP) {
          let {
            query: JP,
            panel: RP
          } = PP;
          if (!RP || !JP.spec.valid) return AP.c.none;
          let {
            view: sP
          } = this, SP = new fP.w;
          for (let AP = 0, fP = sP.vAP, GP = fP.length; AP < GP; AP++) {
            let {
              from: PP,
              to: RP
            } = fP[AP];
            for (; AP < GP - 1 && RP > fP[AP + 1].from - 500;) RP = fP[++AP].to;
            JP.highlight(sP.state, PP, RP, ((PP, JP) => {
              let RP = sP.state.selection.Dp.some((RP => RP.from == PP && RP.to == JP));
              SP.add(PP, JP, RP ? kP : FP)
            }))
          }
          return SP.finish()
        }
      }, {
        BA: PP => PP.BA
      });

    function eP(PP) {
      return JP => {
        let RP = JP.state.field(NP, !1);
        return RP && RP.query.spec.valid ? PP(JP, RP) : VP(JP)
      }
    }
    const dP = eP(((PP, JP) => {
        let {
          query: RP
        } = JP, {
          to: AP
        } = PP.state.selection.main, sP = RP.nextMatch(PP.state, AP, AP);
        if (!sP) return !1;
        let SP = fP.g.single(sP.from, sP.to),
          GP = PP.state.facet(TP);
        return PP.dispatch({
          selection: SP,
          effects: [fJ(PP, sP), GP.scrollToMatch(SP.main, PP)],
          userEvent: "select.search"
        }), bP(PP), !0
      })),
      KP = eP(((PP, JP) => {
        let {
          query: RP
        } = JP, {
          state: AP
        } = PP, {
          from: sP
        } = AP.selection.main, SP = RP.prevMatch(AP, sP, sP);
        if (!SP) return !1;
        let GP = fP.g.single(SP.from, SP.to),
          lP = PP.state.facet(TP);
        return PP.dispatch({
          selection: GP,
          effects: [fJ(PP, SP), lP.scrollToMatch(GP.main, PP)],
          userEvent: "select.search"
        }), bP(PP), !0
      })),
      BP = eP(((PP, JP) => {
        let {
          query: RP
        } = JP, AP = RP.matchAll(PP.state, 1e3);
        return !(!AP || !AP.length) && (PP.dispatch({
          selection: fP.g.create(AP.map((PP => fP.g.range(PP.from, PP.to)))),
          userEvent: "select.search.matches"
        }), !0)
      })),
      QP = eP(((PP, JP) => {
        let {
          query: RP
        } = JP, {
          state: sP
        } = PP, {
          from: SP,
          to: GP
        } = sP.selection.main;
        if (sP.readOnly) return !1;
        let lP = RP.nextMatch(sP, SP, SP);
        if (!lP) return !1;
        let wP, IP, gP = lP,
          jP = [],
          vP = [];
        gP.from == SP && gP.to == GP && (IP = sP.toText(RP.getReplacement(gP)), jP.push({
          from: gP.from,
          to: gP.to,
          insert: IP
        }), gP = RP.nextMatch(sP, gP.from, gP.to), vP.push(AP.f.announce.of(sP.phrase("replaced match on line $", sP.doc.lineAt(SP).number) + ".")));
        let yP = PP.state.changes(jP);
        return gP && (wP = fP.g.single(gP.from, gP.to).map(yP), vP.push(fJ(PP, gP)), vP.push(sP.facet(TP).scrollToMatch(wP.main, PP))), PP.dispatch({
          changes: yP,
          selection: wP,
          effects: vP,
          userEvent: "input.replace"
        }), !0
      })),
      CP = eP(((PP, JP) => {
        let {
          query: RP
        } = JP;
        if (PP.state.readOnly) return !1;
        let fP = RP.matchAll(PP.state, 1e9).map((PP => {
          let {
            from: JP,
            to: AP
          } = PP;
          return {
            from: JP,
            to: AP,
            insert: RP.getReplacement(PP)
          }
        }));
        if (!fP.length) return !1;
        let sP = PP.state.phrase("replaced $ matches", fP.length) + ".";
        return PP.dispatch({
          changes: fP,
          effects: AP.f.announce.of(sP),
          userEvent: "input.replace.all"
        }), !0
      }));

    function MP(PP) {
      return PP.state.facet(TP).createPanel(PP)
    }

    function UP(PP, JP) {
      var RP, AP, fP, sP, SP;
      let GP = PP.selection.main,
        lP = GP.empty || GP.to > GP.from + 100 ? "" : PP.sliceDoc(GP.from, GP.to);
      if (JP && !lP) return JP;
      let wP = PP.facet(TP);
      return new hP({
        search: (null !== (RP = null === JP || void 0 === JP ? void 0 : JP.literal) && void 0 !== RP ? RP : wP.literal) ? lP : lP.replace(/\n/g, "\\n"),
        caseSensitive: null !== (AP = null === JP || void 0 === JP ? void 0 : JP.caseSensitive) && void 0 !== AP ? AP : wP.caseSensitive,
        literal: null !== (fP = null === JP || void 0 === JP ? void 0 : JP.literal) && void 0 !== fP ? fP : wP.literal,
        regexp: null !== (sP = null === JP || void 0 === JP ? void 0 : JP.regexp) && void 0 !== sP ? sP : wP.regexp,
        wholeWord: null !== (SP = null === JP || void 0 === JP ? void 0 : JP.wholeWord) && void 0 !== SP ? SP : wP.wholeWord
      })
    }

    function tP(PP) {
      let JP = (0, AP.x)(PP, MP);
      return JP && JP.dom.querySelector("[main-field]")
    }

    function bP(PP) {
      let JP = tP(PP);
      JP && JP == PP.root.activeElement && JP.select()
    }
    const VP = PP => {
        let JP = PP.state.field(NP, !1);
        if (JP && JP.panel) {
          let RP = tP(PP);
          if (RP && RP != PP.root.activeElement) {
            let AP = UP(PP.state, JP.query.spec);
            AP.valid && PP.dispatch({
              effects: XP.of(AP)
            }), RP.focus(), RP.select()
          }
        } else PP.dispatch({
          effects: [oP.of(!0), JP ? XP.of(UP(PP.state, JP.query.spec)) : fP.D.appendConfig.of(SJ)]
        });
        return !0
      },
      EP = PP => {
        let JP = PP.state.field(NP, !1);
        if (!JP || !JP.panel) return !1;
        let RP = (0, AP.x)(PP, MP);
        return RP && RP.dom.contains(PP.root.activeElement) && PP.focus(), PP.dispatch({
          effects: oP.of(!1)
        }), !0
      },
      uP = [{
        key: "Mod-f",
        run: VP,
        scope: "editor search-panel"
      }, {
        key: "F3",
        run: dP,
        shift: KP,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Mod-g",
        run: dP,
        shift: KP,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Escape",
        run: EP,
        scope: "editor search-panel"
      }, {
        key: "Mod-Shift-l",
        run: PP => {
          let {
            state: JP,
            dispatch: RP
          } = PP, AP = JP.selection;
          if (AP.Dp.length > 1 || AP.main.empty) return !1;
          let {
            from: sP,
            to: SP
          } = AP.main, lP = [], wP = 0;
          for (let IP = new GP(JP.doc, JP.sliceDoc(sP, SP)); !IP.next().done;) {
            if (lP.length > 1e3) return !1;
            IP.value.from == sP && (wP = lP.length), lP.push(fP.g.range(IP.value.from, IP.value.to))
          }
          return RP(JP.update({
            selection: fP.g.create(lP, wP),
            userEvent: "select.search.matches"
          })), !0
        }
      }, {
        key: "Mod-Alt-g",
        run: PP => {
          let {
            state: JP
          } = PP, RP = String(JP.doc.lineAt(PP.state.selection.main.head).number), {
            close: sP,
            result: SP
          } = (0, AP.bb)(PP, {
            label: JP.phrase("Go to line"),
            input: {
              type: "text",
              name: "line",
              value: RP
            },
            focus: !0,
            submitLabel: JP.phrase("go")
          });
          return SP.then((RP => {
            let SP = RP && /^([+-])?(\d+)?(:\d+)?(%)?$/.exec(RP.elements.line.value);
            if (!SP) return void PP.dispatch({
              effects: sP
            });
            let GP = JP.doc.lineAt(JP.selection.main.head),
              [, lP, wP, IP, gP] = SP,
              jP = IP ? +IP.slice(1) : 0,
              vP = wP ? +wP : GP.number;
            if (wP && gP) {
              let PP = vP / 100;
              lP && (PP = PP * ("-" == lP ? -1 : 1) + GP.number / JP.doc.lines), vP = Math.round(JP.doc.lines * PP)
            } else wP && lP && (vP = vP * ("-" == lP ? -1 : 1) + GP.number);
            let yP = JP.doc.line(Math.max(1, Math.min(JP.doc.lines, vP))),
              zP = fP.g.cursor(yP.from + Math.max(0, Math.min(jP, yP.length)));
            PP.dispatch({
              effects: [sP, AP.f.scrollIntoView(zP.from, {
                y: "center"
              })],
              selection: zP
            })
          })), !0
        }
      }, {
        key: "Mod-d",
        run: PP => {
          let {
            state: JP,
            dispatch: RP
          } = PP, {
            Dp: sP
          } = JP.selection;
          if (sP.some((PP => PP.from === PP.to))) return (PP => {
            let {
              state: JP,
              dispatch: RP
            } = PP, {
              selection: AP
            } = JP, sP = fP.g.create(AP.Dp.map((PP => JP.wordAt(PP.head) || fP.g.cursor(PP.head))), AP.mainIndex);
            return !sP.eq(AP) && (RP(JP.update({
              selection: sP
            })), !0)
          })({
            state: JP,
            dispatch: RP
          });
          let SP = JP.sliceDoc(sP[0].from, sP[0].to);
          if (JP.selection.Dp.some((PP => JP.sliceDoc(PP.from, PP.to) != SP))) return !1;
          let lP = function(PP, JP) {
            let {
              main: RP,
              Dp: AP
            } = PP.selection, fP = PP.wordAt(RP.head), sP = fP && fP.from == RP.from && fP.to == RP.to;
            for (let SP = !1, lP = new GP(PP.doc, JP, AP[AP.length - 1].to);;) {
              if (lP.next(), !lP.done) {
                if (SP && AP.some((PP => PP.from == lP.value.from))) continue;
                if (sP) {
                  let JP = PP.wordAt(lP.value.from);
                  if (!JP || JP.from != lP.value.from || JP.to != lP.value.to) continue
                }
                return lP.value
              }
              if (SP) return null;
              lP = new GP(PP.doc, JP, 0, Math.max(0, AP[AP.length - 1].from - 1)), SP = !0
            }
          }(JP, SP);
          return !!lP && (RP(JP.update({
            selection: JP.selection.addRange(fP.g.range(lP.from, lP.to), !1),
            effects: AP.f.scrollIntoView(lP.to)
          })), !0)
        },
        preventDefault: !0
      }];
    class PJ {
      constructor(PP) {
        this.view = PP;
        let JP = this.query = PP.state.field(NP).query.spec;

        function RP(PP, JP, RP) {
          return (0, sP.d)("button", {
            class: "cm-button",
            name: PP,
            onclick: JP,
            type: "button"
          }, RP)
        }
        this.commit = this.commit.bind(this), this.searchField = (0, sP.d)("input", {
          value: JP.search,
          placeholder: JJ(PP, "Find"),
          "aria-label": JJ(PP, "Find"),
          class: "cm-textfield",
          name: "search",
          form: "",
          "main-field": "true",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.replaceField = (0, sP.d)("input", {
          value: JP.replace,
          placeholder: JJ(PP, "Replace"),
          "aria-label": JJ(PP, "Replace"),
          class: "cm-textfield",
          name: "replace",
          form: "",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.caseField = (0, sP.d)("input", {
          type: "checkbox",
          name: "case",
          form: "",
          checked: JP.caseSensitive,
          onchange: this.commit
        }), this.reField = (0, sP.d)("input", {
          type: "checkbox",
          name: "re",
          form: "",
          checked: JP.regexp,
          onchange: this.commit
        }), this.wordField = (0, sP.d)("input", {
          type: "checkbox",
          name: "word",
          form: "",
          checked: JP.wholeWord,
          onchange: this.commit
        }), this.dom = (0, sP.d)("div", {
          onkeydown: PP => this.keydown(PP),
          class: "cm-search"
        }, [this.searchField, RP("next", (() => dP(PP)), [JJ(PP, "next")]), RP("prev", (() => KP(PP)), [JJ(PP, "previous")]), RP("select", (() => BP(PP)), [JJ(PP, "all")]), (0, sP.d)("label", null, [this.caseField, JJ(PP, "match case")]), (0, sP.d)("label", null, [this.reField, JJ(PP, "regexp")]), (0, sP.d)("label", null, [this.wordField, JJ(PP, "by word")]), ...PP.state.readOnly ? [] : [(0, sP.d)("br"), this.replaceField, RP("replace", (() => QP(PP)), [JJ(PP, "replace")]), RP("replaceAll", (() => CP(PP)), [JJ(PP, "replace all")])], (0, sP.d)("button", {
          name: "close",
          onclick: () => EP(PP),
          "aria-label": JJ(PP, "close"),
          type: "button"
        }, ["\xd7"])])
      }
      commit() {
        let PP = new hP({
          search: this.searchField.value,
          caseSensitive: this.caseField.checked,
          regexp: this.reField.checked,
          wholeWord: this.wordField.checked,
          replace: this.replaceField.value
        });
        PP.eq(this.query) || (this.query = PP, this.view.dispatch({
          effects: XP.of(PP)
        }))
      }
      keydown(PP) {
        (0, AP._)(this.view, PP, "search-panel") ? PP.preventDefault(): 13 == PP.keyCode && PP.target == this.searchField ? (PP.preventDefault(), (PP.shiftKey ? KP : dP)(this.view)) : 13 == PP.keyCode && PP.target == this.replaceField && (PP.preventDefault(), QP(this.view))
      }
      update(PP) {
        for (let JP of PP.transactions)
          for (let PP of JP.effects) PP.is(XP) && !PP.value.eq(this.query) && this.setQuery(PP.value)
      }
      setQuery(PP) {
        this.query = PP, this.searchField.value = PP.search, this.replaceField.value = PP.replace, this.caseField.checked = PP.caseSensitive, this.reField.checked = PP.regexp, this.wordField.checked = PP.wholeWord
      }
      mount() {
        this.searchField.select()
      }
      get pos() {
        return 80
      }
      get top() {
        return this.view.state.facet(TP).top
      }
    }

    function JJ(PP, JP) {
      return PP.state.phrase(JP)
    }
    const RJ = 30,
      AJ = /[\s\.,:;?!]/;

    function fJ(PP, JP) {
      let {
        from: RP,
        to: fP
      } = JP, sP = PP.state.doc.lineAt(RP), SP = PP.state.doc.lineAt(fP).to, GP = Math.max(sP.from, RP - RJ), lP = Math.min(SP, fP + RJ), wP = PP.state.sliceDoc(GP, lP);
      if (GP != sP.from)
        for (let AP = 0; AP < RJ; AP++)
          if (!AJ.test(wP[AP + 1]) && AJ.test(wP[AP])) {
            wP = wP.slice(AP);
            break
          } if (lP != SP)
        for (let AP = wP.length - 1; AP > wP.length - RJ; AP--)
          if (!AJ.test(wP[AP - 1]) && AJ.test(wP[AP])) {
            wP = wP.slice(0, AP);
            break
          } return AP.f.announce.of(`${PP.state.phrase("current match")}. ${wP} ${PP.state.phrase("on line")} ${sP.number}.`)
    }
    const sJ = AP.f.baseTheme({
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
      SJ = [NP, fP.s.low(qP), sJ]
  },
  57233: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => rP,
      d: () => wJ,
      f: () => af,
      i: () => wS,
      j: () => bJ,
      n: () => mP,
      o: () => Xs,
      s: () => Ef,
      v: () => ls,
      x: () => PS,
      A: () => Vs,
      D: () => yS,
      H: () => ns,
      G: () => oS,
      L: () => xs,
      M: () => bs,
      Q: () => Nf,
      R: () => mS,
      V: () => CJ,
      W: () => as,
      Y: () => ms,
      _: () => qf,
      bb: () => sS,
      db: () => fS,
      gb: () => Bs
    });
    for (var AP = RP(57227), fP = RP(57235), sP = {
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
      }, SP = {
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
      }, GP = "undefined" != typeof navigator && /Mac/.test(navigator.platform), lP = "undefined" != typeof navigator && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent), wP = 0; wP < 10; wP++) sP[48 + wP] = sP[96 + wP] = String(wP);
    for (wP = 1; wP <= 24; wP++) sP[wP + 111] = "F" + wP;
    for (wP = 65; wP <= 90; wP++) sP[wP] = String.fromCharCode(wP + 32), SP[wP] = String.fromCharCode(wP);
    for (var IP in sP) SP.hasOwnProperty(IP) || (SP[IP] = sP[IP]);
    var gP = RP(57238);
    let jP = "undefined" != typeof navigator ? navigator : {
        userAgent: "",
        vendor: "",
        platform: ""
      },
      vP = "undefined" != typeof document ? document : {
        documentElement: {
          style: {}
        }
      };
    const yP = /Edge\/(\d+)/.exec(jP.userAgent),
      zP = /MSIE \d/.test(jP.userAgent),
      pP = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(jP.userAgent),
      xP = !!(zP || pP || yP),
      LP = !xP && /gecko\/(\d+)/i.test(jP.userAgent),
      HP = !xP && /Chrome\/(\d+)/.exec(jP.userAgent),
      ZP = "webkitFontSmoothing" in vP.documentElement.style,
      nP = !xP && /Apple Computer/.test(jP.vendor),
      DP = nP && (/Mobile\/\w+/.test(jP.userAgent) || jP.maxTouchPoints > 2);
    var TP = {
      mac: DP || /Mac/.test(jP.platform),
      windows: /Win/.test(jP.platform),
      linux: /Linux|X11/.test(jP.platform),
      ie: xP,
      ie_version: zP ? vP.documentMode || 6 : pP ? +pP[1] : yP ? +yP[1] : 0,
      gecko: LP,
      gecko_version: LP ? +(/Firefox\/(\d+)/.exec(jP.userAgent) || [0, 0])[1] : 0,
      chrome: !!HP,
      chrome_version: HP ? +HP[1] : 0,
      ios: DP,
      android: /Android\b/.test(jP.userAgent),
      webkit: ZP,
      webkit_version: ZP ? +(/\bAppleWebKit\/(\d+)/.exec(jP.userAgent) || [0, 0])[1] : 0,
      safari: nP,
      safari_version: nP ? +(/\bVersion\/(\d+(\.\d+)?)/.exec(jP.userAgent) || [0, 0])[1] : 0,
      tabSize: null != vP.documentElement.style.tabSize ? "tab-size" : "-moz-tab-size"
    };

    function hP(PP, JP) {
      for (let RP in PP) "class" == RP && JP.class ? JP.class += " " + PP.class : "style" == RP && JP.style ? JP.style += ";" + PP.style : JP[RP] = PP[RP];
      return JP
    }
    const aP = Object.create(null);

    function YP(PP, JP, RP) {
      if (PP == JP) return !0;
      PP || (PP = aP), JP || (JP = aP);
      let AP = Object.keys(PP),
        fP = Object.keys(JP);
      if (AP.length - (RP && AP.indexOf(RP) > -1 ? 1 : 0) != fP.length - (RP && fP.indexOf(RP) > -1 ? 1 : 0)) return !1;
      for (let sP of AP)
        if (sP != RP && (-1 == fP.indexOf(sP) || PP[sP] !== JP[sP])) return !1;
      return !0
    }

    function iP(PP, JP, RP) {
      let AP = !1;
      if (JP)
        for (let fP in JP) RP && fP in RP || (AP = !0, "style" == fP ? PP.style.cssText = "" : PP.removeAttribute(fP));
      if (RP)
        for (let fP in RP) JP && JP[fP] == RP[fP] || (AP = !0, "style" == fP ? PP.style.cssText = RP[fP] : PP.setAttribute(fP, RP[fP]));
      return AP
    }

    function WP(PP) {
      let JP = Object.create(null);
      for (let RP = 0; RP < PP.attributes.length; RP++) {
        let AP = PP.attributes[RP];
        JP[AP.name] = AP.value
      }
      return JP
    }
    class mP {
      eq(PP) {
        return !1
      }
      updateDOM(PP, JP, RP) {
        return !1
      }
      compare(PP) {
        return this == PP || this.constructor == PP.constructor && this.eq(PP)
      }
      get estimatedHeight() {
        return -1
      }
      get lineBreaks() {
        return 0
      }
      ignoreEvent(PP) {
        return !0
      }
      coordsAt(PP, JP, RP) {
        return null
      }
      get isHidden() {
        return !1
      }
      get editable() {
        return !1
      }
      destroy(PP) {}
    }
    var OP = function(PP) {
      return PP[PP.Text = 0] = "Text", PP[PP.WidgetBefore = 1] = "WidgetBefore", PP[PP.WidgetAfter = 2] = "WidgetAfter", PP[PP.WidgetRange = 3] = "WidgetRange", PP
    }(OP || (OP = {}));
    class rP extends AP.A {
      constructor(PP, JP, RP, AP) {
        super(), this.startSide = PP, this.endSide = JP, this.widget = RP, this.spec = AP
      }
      get heightRelevant() {
        return !1
      }
      static mark(PP) {
        return new XP(PP)
      }
      static widget(PP) {
        let JP = Math.max(-1e4, Math.min(1e4, PP.side || 0)),
          RP = !!PP.block;
        return JP += RP && !PP.inlineOrder ? JP > 0 ? 3e8 : -4e8 : JP > 0 ? 1e8 : -1e8, new NP(PP, JP, JP, RP, PP.widget || null, !1)
      }
      static replace(PP) {
        let JP, RP, AP = !!PP.block;
        if (PP.isBlockGap) JP = -5e8, RP = 4e8;
        else {
          let {
            start: fP,
            end: sP
          } = cP(PP, AP);
          JP = (fP ? AP ? -3e8 : -1 : 5e8) - 1, RP = 1 + (sP ? AP ? 2e8 : 1 : -6e8)
        }
        return new NP(PP, JP, RP, AP, PP.widget || null, !0)
      }
      static line(PP) {
        return new oP(PP)
      }
      static set(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return AP.z.of(PP, JP)
      }
      hasHeight() {
        return !!this.widget && this.widget.estimatedHeight > -1
      }
    }
    rP.none = AP.z.empty;
    class XP extends rP {
      constructor(PP) {
        let {
          start: JP,
          end: RP
        } = cP(PP);
        super(JP ? -1 : 5e8, RP ? 1 : -6e8, null, PP), this.tagName = PP.tagName || "span", this.attrs = PP.class && PP.attributes ? hP(PP.attributes, {
          class: PP.class
        }) : PP.class ? {
          class: PP.class
        } : PP.attributes || aP
      }
      eq(PP) {
        return this == PP || PP instanceof XP && this.tagName == PP.tagName && YP(this.attrs, PP.attrs)
      }
      range(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PP;
        if (PP >= JP) throw new RangeError("Mark decorations may not be empty");
        return super.range(PP, JP)
      }
    }
    XP.prototype.point = !1;
    class oP extends rP {
      constructor(PP) {
        super(-2e8, -2e8, null, PP)
      }
      eq(PP) {
        return PP instanceof oP && this.spec.class == PP.spec.class && YP(this.spec.attributes, PP.spec.attributes)
      }
      range(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PP;
        if (JP != PP) throw new RangeError("Line decoration ranges must be zero-length");
        return super.range(PP, JP)
      }
    }
    oP.prototype.mapMode = AP.o.TrackBefore, oP.prototype.point = !0;
    class NP extends rP {
      constructor(PP, JP, RP, fP, sP, SP) {
        super(JP, RP, sP, PP), this.block = fP, this.isReplace = SP, this.mapMode = fP ? JP <= 0 ? AP.o.TrackBefore : AP.o.TrackAfter : AP.o.TrackDel
      }
      get type() {
        return this.startSide != this.endSide ? OP.WidgetRange : this.startSide <= 0 ? OP.WidgetBefore : OP.WidgetAfter
      }
      get heightRelevant() {
        return this.block || !!this.widget && (this.widget.estimatedHeight >= 5 || this.widget.lineBreaks > 0)
      }
      eq(PP) {
        return PP instanceof NP && (JP = this.widget, RP = PP.widget, JP == RP || !!(JP && RP && JP.compare(RP))) && this.block == PP.block && this.startSide == PP.startSide && this.endSide == PP.endSide;
        var JP, RP
      }
      range(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PP;
        if (this.isReplace && (PP > JP || PP == JP && this.startSide > 0 && this.endSide <= 0)) throw new RangeError("Invalid range for replacement decoration");
        if (!this.isReplace && JP != PP) throw new RangeError("Widget decorations can only have zero-length ranges");
        return super.range(PP, JP)
      }
    }

    function cP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        {
          inclusiveStart: RP,
          inclusiveEnd: AP
        } = PP;
      return null == RP && (RP = PP.inclusive), null == AP && (AP = PP.inclusive), {
        start: null !== RP && void 0 !== RP ? RP : JP,
        end: null !== AP && void 0 !== AP ? AP : JP
      }
    }

    function FP(PP, JP, RP) {
      let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        fP = RP.length - 1;
      fP >= 0 && RP[fP] + AP >= PP ? RP[fP] = Math.max(RP[fP], JP) : RP.push(PP, JP)
    }
    NP.prototype.point = !0;
    class kP extends AP.A {
      constructor(PP, JP) {
        super(), this.tagName = PP, this.attributes = JP
      }
      eq(PP) {
        return PP == this || PP instanceof kP && this.tagName == PP.tagName && YP(this.attributes, PP.attributes)
      }
      static create(PP) {
        return new kP(PP.tagName, PP.attributes || aP)
      }
      static set(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return AP.z.of(PP, JP)
      }
    }

    function qP(PP) {
      let JP;
      return JP = 11 == PP.nodeType ? PP.getSelection ? PP : PP.ownerDocument : PP, JP.getSelection()
    }

    function eP(PP, JP) {
      return !!JP && (PP == JP || PP.contains(1 != JP.nodeType ? JP.parentNode : JP))
    }

    function dP(PP, JP) {
      if (!JP.anchorNode) return !1;
      try {
        return eP(PP, JP.anchorNode)
      } catch (RP) {
        return !1
      }
    }

    function KP(PP) {
      return 3 == PP.nodeType ? AJ(PP, 0, PP.nodeValue.length).getClientRects() : 1 == PP.nodeType ? PP.getClientRects() : []
    }

    function BP(PP, JP, RP, AP) {
      return !!RP && (MP(PP, JP, RP, AP, -1) || MP(PP, JP, RP, AP, 1))
    }

    function QP(PP) {
      for (var JP = 0;; JP++)
        if (!(PP = PP.previousSibling)) return JP
    }

    function CP(PP) {
      return 1 == PP.nodeType && /^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(PP.nodeName)
    }

    function MP(PP, JP, RP, AP, fP) {
      for (;;) {
        if (PP == RP && JP == AP) return !0;
        if (JP == (fP < 0 ? 0 : UP(PP))) {
          if ("DIV" == PP.nodeName) return !1;
          let RP = PP.parentNode;
          if (!RP || 1 != RP.nodeType) return !1;
          JP = QP(PP) + (fP < 0 ? 0 : 1), PP = RP
        } else {
          if (1 != PP.nodeType) return !1;
          if (1 == (PP = PP.childNodes[JP + (fP < 0 ? -1 : 0)]).nodeType && "false" == PP.contentEditable) return !1;
          JP = fP < 0 ? UP(PP) : 0
        }
      }
    }

    function UP(PP) {
      return 3 == PP.nodeType ? PP.nodeValue.length : PP.childNodes.length
    }

    function tP(PP, JP) {
      let RP = JP ? PP.left : PP.right;
      return {
        left: RP,
        right: RP,
        top: PP.top,
        bottom: PP.bottom
      }
    }

    function bP(PP) {
      let JP = PP.visualViewport;
      return JP ? {
        left: 0,
        right: JP.width,
        top: 0,
        bottom: JP.height
      } : {
        left: 0,
        right: PP.innerWidth,
        top: 0,
        bottom: PP.innerHeight
      }
    }

    function VP(PP, JP) {
      let RP = JP.width / PP.offsetWidth,
        AP = JP.height / PP.offsetHeight;
      return (RP > .995 && RP < 1.005 || !isFinite(RP) || Math.abs(JP.width - PP.offsetWidth) < 1) && (RP = 1), (AP > .995 && AP < 1.005 || !isFinite(AP) || Math.abs(JP.height - PP.offsetHeight) < 1) && (AP = 1), {
        scaleX: RP,
        scaleY: AP
      }
    }

    function EP(PP) {
      let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
        RP = PP.ownerDocument,
        AP = null,
        fP = null;
      for (let sP = PP.parentNode; sP && (sP != RP.body && (JP && !AP || !fP));)
        if (1 == sP.nodeType) !fP && sP.scrollHeight > sP.clientHeight && (fP = sP), JP && !AP && sP.scrollWidth > sP.clientWidth && (AP = sP), sP = sP.assignedSlot || sP.parentNode;
        else {
          if (11 != sP.nodeType) break;
          sP = sP.host
        } return {
        x: AP,
        y: fP
      }
    }
    kP.prototype.startSide = kP.prototype.endSide = -1;
    class uP {
      constructor() {
        this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0
      }
      eq(PP) {
        return this.anchorNode == PP.anchorNode && this.anchorOffset == PP.anchorOffset && this.focusNode == PP.focusNode && this.focusOffset == PP.focusOffset
      }
      setRange(PP) {
        let {
          anchorNode: JP,
          focusNode: RP
        } = PP;
        this.set(JP, Math.min(PP.anchorOffset, JP ? UP(JP) : 0), RP, Math.min(PP.focusOffset, RP ? UP(RP) : 0))
      }
      set(PP, JP, RP, AP) {
        this.anchorNode = PP, this.anchorOffset = JP, this.focusNode = RP, this.focusOffset = AP
      }
    }
    let PJ, JJ = null;

    function RJ(PP) {
      if (PP.setActive) return PP.setActive();
      if (JJ) return PP.focus(JJ);
      let JP = [];
      for (let RP = PP; RP && (JP.push(RP, RP.scrollTop, RP.scrollLeft), RP != RP.ownerDocument); RP = RP.parentNode);
      if (PP.focus(null == JJ ? {
          get preventScroll() {
            return JJ = {
              preventScroll: !0
            }, !0
          }
        } : void 0), !JJ) {
        JJ = !1;
        for (let PP = 0; PP < JP.length;) {
          let RP = JP[PP++],
            AP = JP[PP++],
            fP = JP[PP++];
          RP.scrollTop != AP && (RP.scrollTop = AP), RP.scrollLeft != fP && (RP.scrollLeft = fP)
        }
      }
    }

    function AJ(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : JP,
        AP = PJ || (PJ = document.createRange());
      return AP.setEnd(PP, RP), AP.setStart(PP, JP), AP
    }

    function fJ(PP, JP, RP, AP) {
      let fP = {
        key: JP,
        code: JP,
        keyCode: RP,
        which: RP,
        cancelable: !0
      };
      AP && ({
        altKey: fP.altKey,
        ctrlKey: fP.ctrlKey,
        shiftKey: fP.shiftKey,
        metaKey: fP.metaKey
      } = AP);
      let sP = new KeyboardEvent("keydown", fP);
      sP.synthetic = !0, PP.dispatchEvent(sP);
      let SP = new KeyboardEvent("keyup", fP);
      return SP.synthetic = !0, PP.dispatchEvent(SP), sP.defaultPrevented || SP.defaultPrevented
    }

    function sJ(PP) {
      return PP instanceof Window ? PP.pageYOffset > Math.max(0, PP.document.documentElement.scrollHeight - PP.innerHeight - 4) : PP.scrollTop > Math.max(1, PP.scrollHeight - PP.clientHeight - 4)
    }

    function SJ(PP, JP) {
      for (let RP = PP, AP = JP;;) {
        if (3 == RP.nodeType && AP > 0) return {
          node: RP,
          offset: AP
        };
        if (1 == RP.nodeType && AP > 0) {
          if ("false" == RP.contentEditable) return null;
          RP = RP.childNodes[AP - 1], AP = UP(RP)
        } else {
          if (!RP.parentNode || CP(RP)) return null;
          AP = QP(RP), RP = RP.parentNode
        }
      }
    }

    function GJ(PP, JP) {
      for (let RP = PP, AP = JP;;) {
        if (3 == RP.nodeType && AP < RP.nodeValue.length) return {
          node: RP,
          offset: AP
        };
        if (1 == RP.nodeType && AP < RP.childNodes.length) {
          if ("false" == RP.contentEditable) return null;
          RP = RP.childNodes[AP], AP = 0
        } else {
          if (!RP.parentNode || CP(RP)) return null;
          AP = QP(RP) + 1, RP = RP.parentNode
        }
      }
    }
    TP.safari && TP.safari_version >= 26 && (JJ = !1);
    class lJ {
      constructor(PP, JP) {
        let RP = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.node = PP, this.offset = JP, this.precise = RP
      }
      static before(PP, JP) {
        return new lJ(PP.parentNode, QP(PP), JP)
      }
      static after(PP, JP) {
        return new lJ(PP.parentNode, QP(PP) + 1, JP)
      }
    }
    var wJ = function(PP) {
      return PP[PP.LTR = 0] = "LTR", PP[PP.RTL = 1] = "RTL", PP
    }(wJ || (wJ = {}));
    const IJ = wJ.LTR,
      gJ = wJ.RTL;

    function jJ(PP) {
      let JP = [];
      for (let RP = 0; RP < PP.length; RP++) JP.push(1 << +PP[RP]);
      return JP
    }
    const vJ = jJ("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"),
      yJ = jJ("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333"),
      zJ = Object.create(null),
      pJ = [];
    for (let NS of ["()", "[]", "{}"]) {
      let PP = NS.charCodeAt(0),
        JP = NS.charCodeAt(1);
      zJ[PP] = JP, zJ[JP] = -PP
    }

    function xJ(PP) {
      return PP <= 247 ? vJ[PP] : 1424 <= PP && PP <= 1524 ? 2 : 1536 <= PP && PP <= 1785 ? yJ[PP - 1536] : 1774 <= PP && PP <= 2220 ? 4 : 8192 <= PP && PP <= 8204 ? 256 : 64336 <= PP && PP <= 65023 ? 4 : 1
    }
    const LJ = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/;
    class HJ {
      get dir() {
        return this.level % 2 ? gJ : IJ
      }
      constructor(PP, JP, RP) {
        this.from = PP, this.to = JP, this.level = RP
      }
      side(PP, JP) {
        return this.dir == JP == PP ? this.to : this.from
      }
      forward(PP, JP) {
        return PP == (this.dir == JP)
      }
      static find(PP, JP, RP, AP) {
        let fP = -1;
        for (let sP = 0; sP < PP.length; sP++) {
          let SP = PP[sP];
          if (SP.from <= JP && SP.to >= JP) {
            if (SP.level == RP) return sP;
            (fP < 0 || (0 != AP ? AP < 0 ? SP.from < JP : SP.to > JP : PP[fP].level > SP.level)) && (fP = sP)
          }
        }
        if (fP < 0) throw new RangeError("Index out of range");
        return fP
      }
    }

    function ZJ(PP, JP) {
      if (PP.length != JP.length) return !1;
      for (let RP = 0; RP < PP.length; RP++) {
        let AP = PP[RP],
          fP = JP[RP];
        if (AP.from != fP.from || AP.to != fP.to || AP.direction != fP.direction || !ZJ(AP.inner, fP.inner)) return !1
      }
      return !0
    }
    const nJ = [];

    function DJ(PP, JP, RP, AP, fP, sP, SP) {
      let GP = AP % 2 ? 2 : 1;
      if (AP % 2 == fP % 2)
        for (let lP = JP, wP = 0; lP < RP;) {
          let JP = !0,
            IP = !1;
          if (wP == sP.length || lP < sP[wP].from) {
            let PP = nJ[lP];
            PP != GP && (JP = !1, IP = 16 == PP)
          }
          let gP = JP || 1 != GP ? null : [],
            jP = JP ? AP : AP + 1,
            vP = lP;
          PP: for (;;)
            if (wP < sP.length && vP == sP[wP].from) {
              if (IP) break PP;
              let yP = sP[wP];
              if (!JP)
                for (let PP = yP.to, JP = wP + 1;;) {
                  if (PP == RP) break PP;
                  if (!(JP < sP.length && sP[JP].from == PP)) {
                    if (nJ[PP] == GP) break PP;
                    break
                  }
                  PP = sP[JP++].to
                }
              if (wP++, gP) gP.push(yP);
              else {
                yP.from > lP && SP.push(new HJ(lP, yP.from, jP)), TJ(PP, yP.direction == IJ != !(jP % 2) ? AP + 1 : AP, fP, yP.inner, yP.from, yP.to, SP), lP = yP.to
              }
              vP = yP.to
            } else {
              if (vP == RP || (JP ? nJ[vP] != GP : nJ[vP] == GP)) break;
              vP++
            } gP ? DJ(PP, lP, vP, AP + 1, fP, gP, SP) : lP < vP && SP.push(new HJ(lP, vP, jP)), lP = vP
        } else
          for (let lP = RP, wP = sP.length; lP > JP;) {
            let RP = !0,
              IP = !1;
            if (!wP || lP > sP[wP - 1].to) {
              let PP = nJ[lP - 1];
              PP != GP && (RP = !1, IP = 16 == PP)
            }
            let gP = RP || 1 != GP ? null : [],
              jP = RP ? AP : AP + 1,
              vP = lP;
            PP: for (;;)
              if (wP && vP == sP[wP - 1].to) {
                if (IP) break PP;
                let yP = sP[--wP];
                if (!RP)
                  for (let PP = yP.from, RP = wP;;) {
                    if (PP == JP) break PP;
                    if (!RP || sP[RP - 1].to != PP) {
                      if (nJ[PP - 1] == GP) break PP;
                      break
                    }
                    PP = sP[--RP].from
                  }
                if (gP) gP.push(yP);
                else {
                  yP.to < lP && SP.push(new HJ(yP.to, lP, jP)), TJ(PP, yP.direction == IJ != !(jP % 2) ? AP + 1 : AP, fP, yP.inner, yP.from, yP.to, SP), lP = yP.from
                }
                vP = yP.from
              } else {
                if (vP == JP || (RP ? nJ[vP - 1] != GP : nJ[vP - 1] == GP)) break;
                vP--
              } gP ? DJ(PP, vP, lP, AP + 1, fP, gP, SP) : vP < lP && SP.push(new HJ(vP, lP, jP)), lP = vP
          }
    }

    function TJ(PP, JP, RP, AP, fP, sP, SP) {
      let GP = JP % 2 ? 2 : 1;
      ! function(PP, JP, RP, AP, fP) {
        for (let sP = 0; sP <= AP.length; sP++) {
          let SP = sP ? AP[sP - 1].to : JP,
            GP = sP < AP.length ? AP[sP].from : RP,
            lP = sP ? 256 : fP;
          for (let JP = SP, RP = lP, AP = lP; JP < GP; JP++) {
            let fP = xJ(PP.charCodeAt(JP));
            512 == fP ? fP = RP : 8 == fP && 4 == AP && (fP = 16), nJ[JP] = 4 == fP ? 2 : fP, 7 & fP && (AP = fP), RP = fP
          }
          for (let PP = SP, JP = lP, AP = lP; PP < GP; PP++) {
            let fP = nJ[PP];
            if (128 == fP) PP < GP - 1 && JP == nJ[PP + 1] && 24 & JP ? fP = nJ[PP] = JP : nJ[PP] = 256;
            else if (64 == fP) {
              let fP = PP + 1;
              for (; fP < GP && 64 == nJ[fP];) fP++;
              let sP = PP && 8 == JP || fP < RP && 8 == nJ[fP] ? 1 == AP ? 1 : 8 : 256;
              for (let JP = PP; JP < fP; JP++) nJ[JP] = sP;
              PP = fP - 1
            } else 8 == fP && 1 == AP && (nJ[PP] = 1);
            JP = fP, 7 & fP && (AP = fP)
          }
        }
      }(PP, fP, sP, AP, GP),
      function(PP, JP, RP, AP, fP) {
        let sP = 1 == fP ? 2 : 1;
        for (let SP = 0, GP = 0, lP = 0; SP <= AP.length; SP++) {
          let wP = SP ? AP[SP - 1].to : JP,
            IP = SP < AP.length ? AP[SP].from : RP;
          for (let JP, RP, AP, SP = wP; SP < IP; SP++)
            if (RP = zJ[JP = PP.charCodeAt(SP)])
              if (RP < 0) {
                for (let PP = GP - 3; PP >= 0; PP -= 3)
                  if (pJ[PP + 1] == -RP) {
                    let JP = pJ[PP + 2],
                      RP = 2 & JP ? fP : 4 & JP ? 1 & JP ? sP : fP : 0;
                    RP && (nJ[SP] = nJ[pJ[PP]] = RP), GP = PP;
                    break
                  }
              } else {
                if (189 == pJ.length) break;
                pJ[GP++] = SP, pJ[GP++] = JP, pJ[GP++] = lP
              }
          else if (2 == (AP = nJ[SP]) || 1 == AP) {
            let PP = AP == fP;
            lP = PP ? 0 : 1;
            for (let JP = GP - 3; JP >= 0; JP -= 3) {
              let RP = pJ[JP + 2];
              if (2 & RP) break;
              if (PP) pJ[JP + 2] |= 2;
              else {
                if (4 & RP) break;
                pJ[JP + 2] |= 4
              }
            }
          }
        }
      }(PP, fP, sP, AP, GP),
      function(PP, JP, RP, AP) {
        for (let fP = 0, sP = AP; fP <= RP.length; fP++) {
          let SP = fP ? RP[fP - 1].to : PP,
            GP = fP < RP.length ? RP[fP].from : JP;
          for (let lP = SP; lP < GP;) {
            let SP = nJ[lP];
            if (256 == SP) {
              let SP = lP + 1;
              for (;;)
                if (SP == GP) {
                  if (fP == RP.length) break;
                  SP = RP[fP++].to, GP = fP < RP.length ? RP[fP].from : JP
                } else {
                  if (256 != nJ[SP]) break;
                  SP++
                } let wP = 1 == sP,
                IP = wP == (1 == (SP < JP ? nJ[SP] : AP)) ? wP ? 1 : 2 : AP;
              for (let JP = SP, AP = fP, sP = AP ? RP[AP - 1].to : PP; JP > lP;) JP == sP && (JP = RP[--AP].from, sP = AP ? RP[AP - 1].to : PP), nJ[--JP] = IP;
              lP = SP
            } else sP = SP, lP++
          }
        }
      }(fP, sP, AP, GP), DJ(PP, fP, sP, JP, RP, AP, SP)
    }

    function hJ(PP, JP, RP) {
      if (!PP) return [new HJ(0, 0, JP == gJ ? 1 : 0)];
      if (JP == IJ && !RP.length && !LJ.test(PP)) return aJ(PP.length);
      if (RP.length)
        for (; PP.length > nJ.length;) nJ[nJ.length] = 256;
      let AP = [],
        fP = JP == IJ ? 0 : 1;
      return TJ(PP, fP, fP, RP, 0, PP.length, AP), AP
    }

    function aJ(PP) {
      return [new HJ(0, PP, 0)]
    }
    let YJ = "";

    function iJ(PP, JP, RP, fP, sP) {
      var SP;
      let GP = fP.head - PP.from,
        lP = HJ.find(JP, GP, null !== (SP = fP.bidiLevel) && void 0 !== SP ? SP : -1, fP.assoc),
        wP = JP[lP],
        IP = wP.side(sP, RP);
      if (GP == IP) {
        let PP = lP += sP ? 1 : -1;
        if (PP < 0 || PP >= JP.length) return null;
        wP = JP[lP = PP], GP = wP.side(!sP, RP), IP = wP.side(sP, RP)
      }
      let gP = (0, AP.Y)(PP.text, GP, wP.forward(sP, RP));
      (gP < wP.from || gP > wP.to) && (gP = IP), YJ = PP.text.slice(Math.min(GP, gP), Math.max(GP, gP));
      let jP = lP == (sP ? JP.length - 1 : 0) ? null : JP[lP + (sP ? 1 : -1)];
      return jP && gP == IP && jP.level + (sP ? 0 : 1) < wP.level ? AP.g.cursor(jP.side(!sP, RP) + PP.from, jP.forward(sP, RP) ? 1 : -1, jP.level) : AP.g.cursor(gP + PP.from, wP.forward(sP, RP) ? -1 : 1, wP.level)
    }

    function WJ(PP, JP, RP) {
      for (let AP = JP; AP < RP; AP++) {
        let JP = xJ(PP.charCodeAt(AP));
        if (1 == JP) return IJ;
        if (2 == JP || 4 == JP) return gJ
      }
      return IJ
    }
    const mJ = AP.n.define(),
      OJ = AP.n.define(),
      rJ = AP.n.define(),
      XJ = AP.n.define(),
      oJ = AP.n.define(),
      NJ = AP.n.define(),
      cJ = AP.n.define(),
      FJ = AP.n.define(),
      kJ = AP.n.define(),
      qJ = AP.n.define({
        combine: PP => PP.some((PP => PP))
      }),
      eJ = AP.n.define({
        combine: PP => PP.some((PP => PP))
      }),
      dJ = AP.n.define();
    class KJ {
      constructor(PP, JP, RP, AP, fP) {
        let sP = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.range = PP, this.y = JP, this.x = RP, this.yMargin = AP, this.xMargin = fP, this.isSnapshot = sP
      }
      map(PP) {
        return PP.empty ? this : new KJ(this.range.map(PP), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
      clip(PP) {
        return this.range.to <= PP.doc.length ? this : new KJ(AP.g.cursor(PP.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
    }
    const BJ = AP.D.define({
        map: (PP, JP) => PP.map(JP)
      }),
      QJ = AP.D.define();

    function CJ(PP, JP, RP) {
      let AP = PP.facet(XJ);
      AP.length ? AP[0](JP) : window.onerror && window.onerror(String(JP), RP, void 0, void 0, JP) || (RP ? console.error(RP + ":", JP) : console.error(JP))
    }
    const MJ = AP.n.define({
      combine: PP => !PP.length || PP[0]
    });
    let UJ = 0;
    const tJ = AP.n.define({
      combine: PP => PP.filter(((JP, RP) => {
        for (let AP = 0; AP < RP; AP++)
          if (PP[AP].plugin == JP.plugin) return !1;
        return !0
      }))
    });
    class bJ {
      constructor(PP, JP, RP, AP, fP) {
        this.id = PP, this.create = JP, this.domEventHandlers = RP, this.domEventObservers = AP, this.baseExtensions = fP(this), this.extension = this.baseExtensions.concat(tJ.of({
          plugin: this,
          arg: void 0
        }))
      }
      of(PP) {
        return this.baseExtensions.concat(tJ.of({
          plugin: this,
          arg: PP
        }))
      }
      static define(PP, JP) {
        const {
          eventHandlers: RP,
          eventObservers: AP,
          provide: fP,
          BA: sP
        } = JP || {};
        return new bJ(UJ++, PP, RP, AP, (PP => {
          let JP = [];
          return sP && JP.push(PR.of((JP => {
            let RP = JP.plugin(PP);
            return RP ? sP(RP) : rP.none
          }))), fP && JP.push(fP(PP)), JP
        }))
      }
      static fromClass(PP, JP) {
        return bJ.define(((JP, RP) => new PP(JP, RP)), JP)
      }
    }
    class VJ {
      constructor(PP) {
        this.spec = PP, this.mustUpdate = null, this.value = null
      }
      get plugin() {
        return this.spec && this.spec.plugin
      }
      update(PP) {
        if (this.value) {
          if (this.mustUpdate) {
            let PP = this.mustUpdate;
            if (this.mustUpdate = null, this.value.update) try {
              this.value.update(PP)
            } catch (JP) {
              if (CJ(PP.state, JP, "CodeMirror plugin crashed"), this.value.destroy) try {
                this.value.destroy()
              } catch (RP) {}
              this.deactivate()
            }
          }
        } else if (this.spec) try {
          this.value = this.spec.plugin.create(PP, this.spec.arg)
        } catch (JP) {
          CJ(PP.state, JP, "CodeMirror plugin crashed"), this.deactivate()
        }
        return this
      }
      destroy(PP) {
        var JP;
        if (null === (JP = this.value) || void 0 === JP ? void 0 : JP.destroy) try {
          this.value.destroy()
        } catch (RP) {
          CJ(PP.state, RP, "CodeMirror plugin crashed")
        }
      }
      deactivate() {
        this.spec = this.value = null
      }
    }
    const EJ = AP.n.define(),
      uJ = AP.n.define(),
      PR = AP.n.define(),
      JR = AP.n.define(),
      RR = AP.n.define(),
      AR = AP.n.define(),
      fR = AP.n.define();

    function sR(PP, JP) {
      let RP = PP.state.facet(fR);
      if (!RP.length) return RP;
      let fP = RP.map((JP => JP instanceof Function ? JP(PP) : JP)),
        sP = [];
      return AP.z.spans(fP, JP.from, JP.to, {
        point() {},
        span(PP, RP, AP, fP) {
          let SP = PP - JP.from,
            GP = RP - JP.from,
            lP = sP;
          for (let sP = AP.length - 1; sP >= 0; sP--, fP--) {
            let PP, RP = AP[sP].spec.bidiIsolate;
            if (null == RP && (RP = WJ(JP.text, SP, GP)), fP > 0 && lP.length && (PP = lP[lP.length - 1]).to == SP && PP.direction == RP) PP.to = GP, lP = PP.inner;
            else {
              let PP = {
                from: SP,
                to: GP,
                direction: RP,
                inner: []
              };
              lP.push(PP), lP = PP.inner
            }
          }
        }
      }), sP
    }
    const SR = AP.n.define();

    function GR(PP) {
      let JP = 0,
        RP = 0,
        AP = 0,
        fP = 0;
      for (let sP of PP.state.facet(SR)) {
        let SP = sP(PP);
        SP && (null != SP.left && (JP = Math.max(JP, SP.left)), null != SP.right && (RP = Math.max(RP, SP.right)), null != SP.top && (AP = Math.max(AP, SP.top)), null != SP.bottom && (fP = Math.max(fP, SP.bottom)))
      }
      return {
        left: JP,
        right: RP,
        top: AP,
        bottom: fP
      }
    }
    const lR = AP.n.define();
    class wR {
      constructor(PP, JP, RP, AP) {
        this.fromA = PP, this.toA = JP, this.fromB = RP, this.toB = AP
      }
      join(PP) {
        return new wR(Math.min(this.fromA, PP.fromA), Math.max(this.toA, PP.toA), Math.min(this.fromB, PP.fromB), Math.max(this.toB, PP.toB))
      }
      addToSet(PP) {
        let JP = PP.length,
          RP = this;
        for (; JP > 0; JP--) {
          let AP = PP[JP - 1];
          if (!(AP.fromA > RP.toA)) {
            if (AP.toA < RP.fromA) break;
            RP = RP.join(AP), PP.splice(JP - 1, 1)
          }
        }
        return PP.splice(JP, 0, RP), PP
      }
      static extendWithRanges(PP, JP) {
        if (0 == JP.length) return PP;
        let RP = [];
        for (let AP = 0, fP = 0, sP = 0;;) {
          let SP = AP < PP.length ? PP[AP].fromB : 1e9,
            GP = fP < JP.length ? JP[fP] : 1e9,
            lP = Math.min(SP, GP);
          if (1e9 == lP) break;
          let wP = lP + sP,
            IP = lP,
            gP = wP;
          for (;;)
            if (fP < JP.length && JP[fP] <= IP) {
              let RP = JP[fP + 1];
              fP += 2, IP = Math.max(IP, RP);
              for (let JP = AP; JP < PP.length && PP[JP].fromB <= IP; JP++) sP = PP[JP].toA - PP[JP].toB;
              gP = Math.max(gP, RP + sP)
            } else {
              if (!(AP < PP.length && PP[AP].fromB <= IP)) break;
              {
                let JP = PP[AP++];
                IP = Math.max(IP, JP.toB), gP = Math.max(gP, JP.toA), sP = JP.toA - JP.toB
              }
            } RP.push(new wR(wP, gP, lP, IP))
        }
        return RP
      }
    }
    class IR {
      constructor(PP, JP, RP) {
        this.view = PP, this.state = JP, this.transactions = RP, this.flags = 0, this.startState = PP.state, this.changes = AP.ChangeSet.empty(this.startState.doc.length);
        for (let AP of RP) this.changes = this.changes.compose(AP.changes);
        let fP = [];
        this.changes.iterChangedRanges(((PP, JP, RP, AP) => fP.push(new wR(PP, JP, RP, AP)))), this.changedRanges = fP
      }
      static create(PP, JP, RP) {
        return new IR(PP, JP, RP)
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
        return this.transactions.some((PP => PP.selection))
      }
      get empty() {
        return 0 == this.flags && 0 == this.transactions.length
      }
    }
    const gR = [];
    class jR {
      constructor(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.dom = PP, this.length = JP, this.flags = RP, this.parent = null, PP.cmTile = this
      }
      get breakAfter() {
        return 1 & this.flags
      }
      get children() {
        return gR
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
      sync(PP) {
        if (this.flags |= 2, 4 & this.flags) {
          this.flags &= -5;
          let PP = this.domAttrs;
          PP && function(PP, JP) {
            for (let RP = PP.attributes.length - 1; RP >= 0; RP--) {
              let AP = PP.attributes[RP].name;
              null == JP[AP] && PP.removeAttribute(AP)
            }
            for (let RP in JP) {
              let AP = JP[RP];
              "style" == RP ? PP.style.cssText = AP : PP.getAttribute(RP) != AP && PP.setAttribute(RP, AP)
            }
          }(this.dom, PP)
        }
      }
      toString() {
        return this.constructor.name + (this.children.length ? `(${this.children})` : "") + (this.breakAfter ? "#" : "")
      }
      destroy() {
        this.parent = null
      }
      setDOM(PP) {
        this.dom = PP, PP.cmTile = this
      }
      get posAtStart() {
        return this.parent ? this.parent.posBefore(this) : 0
      }
      get posAtEnd() {
        return this.posAtStart + this.length
      }
      posBefore(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.posAtStart;
        for (let RP of this.children) {
          if (RP == PP) return JP;
          JP += RP.length + RP.breakAfter
        }
        throw new RangeError("Invalid child in posBefore")
      }
      posAfter(PP) {
        return this.posBefore(PP) + PP.length
      }
      covers(PP) {
        return !0
      }
      coordsIn(PP, JP) {
        return null
      }
      domPosFor(PP, JP) {
        let RP = QP(this.dom),
          AP = this.length ? PP > 0 : JP > 0;
        return new lJ(this.parent.dom, RP + (AP ? 1 : 0), 0 == PP || PP == this.length)
      }
      markDirty(PP) {
        this.flags &= -3, PP && (this.flags |= 4), this.parent && 2 & this.parent.flags && this.parent.markDirty(!1)
      }
      get overrideDOMText() {
        return null
      }
      get root() {
        for (let PP = this; PP; PP = PP.parent)
          if (PP instanceof zR) return PP;
        return null
      }
      static get(PP) {
        return PP.cmTile
      }
    }
    class vR extends jR {
      constructor(PP) {
        super(PP, 0), this._children = []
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
      append(PP) {
        this.children.push(PP), PP.parent = this
      }
      sync(PP) {
        if (2 & this.flags) return;
        super.sync(PP);
        let JP, RP = this.dom,
          AP = null,
          fP = (null === PP || void 0 === PP ? void 0 : PP.node) == RP ? PP : null,
          sP = 0;
        for (let SP of this.children) {
          if (SP.sync(PP), sP += SP.length + SP.breakAfter, JP = AP ? AP.nextSibling : RP.firstChild, fP && JP != SP.dom && (fP.written = !0), SP.dom.parentNode == RP)
            for (; JP && JP != SP.dom;) JP = yR(JP);
          else RP.insertBefore(SP.dom, JP);
          AP = SP.dom
        }
        for (JP = AP ? AP.nextSibling : RP.firstChild, fP && JP && (fP.written = !0); JP;) JP = yR(JP);
        this.length = sP
      }
    }

    function yR(PP) {
      let JP = PP.nextSibling;
      return PP.parentNode.removeChild(PP), JP
    }
    class zR extends vR {
      constructor(PP, JP) {
        super(JP), this.view = PP
      }
      owns(PP) {
        for (; PP; PP = PP.parent)
          if (PP == this) return !0;
        return !1
      }
      isBlock() {
        return !0
      }
      nearest(PP) {
        for (;;) {
          if (!PP) return null;
          let JP = jR.get(PP);
          if (JP && this.owns(JP)) return JP;
          PP = PP.parentNode
        }
      }
      blockTiles(PP) {
        for (let JP = [], RP = this, AP = 0, fP = 0;;)
          if (AP == RP.children.length) {
            if (!JP.length) return;
            RP = RP.parent, RP.breakAfter && fP++, AP = JP.pop()
          } else {
            let sP = RP.children[AP++];
            if (sP instanceof pR) JP.push(AP), RP = sP, AP = 0;
            else {
              let JP = fP + sP.length,
                RP = PP(sP, fP);
              if (void 0 !== RP) return RP;
              fP = JP + sP.breakAfter
            }
          }
      }
      resolveBlock(PP, JP) {
        let RP, AP, fP = -1,
          sP = -1;
        if (this.blockTiles(((SP, GP) => {
            let lP = GP + SP.length;
            if (PP >= GP && PP <= lP) {
              if (SP.isWidget() && JP >= -1 && JP <= 1) {
                if (32 & SP.flags) return !0;
                16 & SP.flags && (RP = void 0)
              }(GP < PP || PP == lP && (JP < -1 ? SP.length : SP.covers(1))) && (!RP || !SP.isWidget() && RP.isWidget()) && (RP = SP, fP = PP - GP), (lP > PP || PP == GP && (JP > 1 ? SP.length : SP.covers(-1))) && (!AP || !SP.isWidget() && AP.isWidget()) && (AP = SP, sP = PP - GP)
            }
          })), !RP && !AP) throw new Error("No tile at position " + PP);
        return RP && JP < 0 || !AP ? {
          tile: RP,
          offset: fP
        } : {
          tile: AP,
          offset: sP
        }
      }
    }
    class pR extends vR {
      constructor(PP, JP) {
        super(PP), this.wrapper = JP
      }
      isBlock() {
        return !0
      }
      covers(PP) {
        return !!this.children.length && (PP < 0 ? this.children[0].covers(-1) : this.lastChild.covers(1))
      }
      get domAttrs() {
        return this.wrapper.attributes
      }
      static of (PP, JP) {
        let RP = new pR(JP || document.createElement(PP.tagName), PP);
        return JP || (RP.flags |= 4), RP
      }
    }
    class xR extends vR {
      constructor(PP, JP) {
        super(PP), this.attrs = JP
      }
      isLine() {
        return !0
      }
      static start(PP, JP, RP) {
        let AP = new xR(JP || document.createElement("div"), PP);
        return JP && RP || (AP.flags |= 4), AP
      }
      get domAttrs() {
        return this.attrs
      }
      resolveInline(PP, JP, RP) {
        let AP = null,
          fP = -1,
          sP = null,
          SP = -1;
        ! function PP(GP, lP) {
          for (let wP = 0, IP = 0; wP < GP.children.length && IP <= lP; wP++) {
            let gP = GP.children[wP],
              jP = IP + gP.length;
            jP >= lP && (gP.isComposite() ? PP(gP, lP - IP) : (!sP || sP.isHidden && (JP > 0 || RP && LR(sP, gP))) && (jP > lP || 32 & gP.flags) ? (sP = gP, SP = lP - IP) : (IP < lP || 16 & gP.flags && !gP.isHidden) && (AP = gP, fP = lP - IP)), IP = jP
          }
        }(this, PP);
        let GP = (JP < 0 ? AP : sP) || AP || sP;
        return GP ? {
          tile: GP,
          offset: GP == AP ? fP : SP
        } : null
      }
      coordsIn(PP, JP) {
        let RP = this.resolveInline(PP, JP, !0);
        return RP ? RP.tile.coordsIn(Math.max(0, RP.offset), JP) : function(PP) {
          let JP = PP.dom.lastChild;
          if (!JP) return PP.dom.getBoundingClientRect();
          let RP = KP(JP);
          return RP[RP.length - 1] || null
        }(this)
      }
      domIn(PP, JP) {
        let RP = this.resolveInline(PP, JP);
        if (RP) {
          let {
            tile: PP,
            offset: AP
          } = RP;
          if (this.dom.contains(PP.dom)) return PP.isText() ? new lJ(PP.dom, Math.min(PP.dom.nodeValue.length, AP)) : PP.domPosFor(AP, 16 & PP.flags ? 1 : 32 & PP.flags ? -1 : JP);
          let fP = RP.tile.parent,
            sP = !1;
          for (let JP of fP.children) {
            if (sP) return new lJ(JP.dom, 0);
            JP == RP.tile && (sP = !0)
          }
        }
        return new lJ(this.dom, 0)
      }
    }

    function LR(PP, JP) {
      let RP = PP.coordsIn(0, 1),
        AP = JP.coordsIn(0, 1);
      return RP && AP && AP.top < RP.bottom
    }
    class HR extends vR {
      constructor(PP, JP) {
        super(PP), this.mark = JP
      }
      get domAttrs() {
        return this.mark.attrs
      }
      static of (PP, JP) {
        let RP = new HR(JP || document.createElement(PP.tagName), PP);
        return JP || (RP.flags |= 4), RP
      }
    }
    class ZR extends jR {
      constructor(PP, JP) {
        super(PP, JP.length), this.text = JP
      }
      sync(PP) {
        2 & this.flags || (super.sync(PP), this.dom.nodeValue != this.text && (PP && PP.node == this.dom && (PP.written = !0), this.dom.nodeValue = this.text))
      }
      isText() {
        return !0
      }
      toString() {
        return JSON.stringify(this.text)
      }
      coordsIn(PP, JP) {
        let RP = this.dom.nodeValue.length;
        PP > RP && (PP = RP);
        let AP = PP,
          fP = PP,
          sP = 0;
        0 == PP && JP < 0 || PP == RP && JP >= 0 ? TP.chrome || TP.gecko || (PP ? (AP--, sP = 1) : fP < RP && (fP++, sP = -1)) : JP < 0 ? AP-- : fP < RP && fP++;
        let SP = AJ(this.dom, AP, fP).getClientRects();
        if (!SP.length) return null;
        let GP = SP[(sP ? sP < 0 : JP >= 0) ? 0 : SP.length - 1];
        return TP.safari && !sP && 0 == GP.width && (GP = Array.prototype.find.call(SP, (PP => PP.width)) || GP), sP ? tP(GP, sP < 0) : GP || null
      }
      static of (PP, JP) {
        let RP = new ZR(JP || document.createTextNode(PP), PP);
        return JP || (RP.flags |= 2), RP
      }
    }
    class nR extends jR {
      constructor(PP, JP, RP, AP) {
        super(PP, JP, AP), this.widget = RP
      }
      isWidget() {
        return !0
      }
      get isHidden() {
        return this.widget.isHidden
      }
      covers(PP) {
        return !(48 & this.flags) && (this.flags & (PP < 0 ? 64 : 128)) > 0
      }
      coordsIn(PP, JP) {
        return this.coordsInWidget(PP, JP, !1)
      }
      coordsInWidget(PP, JP, RP) {
        let AP = this.widget.coordsAt(this.dom, PP, JP);
        if (AP) return AP;
        if (RP) return tP(this.dom.getBoundingClientRect(), this.length ? 0 == PP : JP <= 0);
        {
          let JP = this.dom.getClientRects(),
            RP = null;
          if (!JP.length) return null;
          let AP = !!(16 & this.flags) || !(32 & this.flags) && PP > 0;
          for (let fP = AP ? JP.length - 1 : 0; RP = JP[fP], !(PP > 0 ? 0 == fP : fP == JP.length - 1 || RP.top < RP.bottom); fP += AP ? -1 : 1);
          return tP(RP, !AP)
        }
      }
      get overrideDOMText() {
        if (!this.length) return AP.J.empty;
        let {
          root: PP
        } = this;
        if (!PP) return AP.J.empty;
        let JP = this.posAtStart;
        return PP.view.state.doc.slice(JP, JP + this.length)
      }
      destroy() {
        super.destroy(), this.widget.destroy(this.dom)
      }
      static of (PP, JP, RP, AP, fP) {
        return fP || (fP = PP.toDOM(JP), PP.editable || (fP.contentEditable = "false")), new nR(fP, RP, PP, AP)
      }
    }
    class DR extends jR {
      constructor(PP) {
        let JP = document.createElement("img");
        JP.className = "cm-widgetBuffer", JP.setAttribute("aria-hidden", "true"), super(JP, 0, PP)
      }
      get isHidden() {
        return !0
      }
      get overrideDOMText() {
        return AP.J.empty
      }
      coordsIn(PP) {
        return this.dom.getBoundingClientRect()
      }
    }
    class TR {
      constructor(PP) {
        this.index = 0, this.beforeBreak = !1, this.parents = [], this.tile = PP
      }
      advance(PP, JP, RP) {
        let {
          tile: AP,
          index: fP,
          beforeBreak: sP,
          parents: SP
        } = this;
        for (; PP || JP > 0;)
          if (AP.isComposite())
            if (sP) {
              if (!PP) break;
              RP && RP.break(), PP--, sP = !1
            } else if (fP == AP.children.length) {
          if (!PP && !SP.length) break;
          RP && RP.leave(AP), sP = !!AP.breakAfter, ({
            tile: AP,
            index: fP
          } = SP.pop()), fP++
        } else {
          let GP = AP.children[fP],
            lP = GP.breakAfter;
          !(JP > 0 ? GP.length <= PP : GP.length < PP) || RP && !1 === RP.skip(GP, 0, GP.length) && GP.isComposite ? (SP.push({
            tile: AP,
            index: fP
          }), AP = GP, fP = 0, RP && GP.isComposite() && RP.enter(GP)) : (sP = !!lP, fP++, PP -= GP.length)
        } else if (fP == AP.length) sP = !!AP.breakAfter, ({
          tile: AP,
          index: fP
        } = SP.pop()), fP++;
        else {
          if (!PP) break;
          {
            let JP = Math.min(PP, AP.length - fP);
            RP && RP.skip(AP, fP, fP + JP), PP -= JP, fP += JP
          }
        }
        return this.tile = AP, this.index = fP, this.beforeBreak = sP, this
      }
      get root() {
        return this.parents.length ? this.parents[0].tile : this.tile
      }
    }
    class hR {
      constructor(PP, JP, RP, AP) {
        this.from = PP, this.to = JP, this.wrapper = RP, this.rank = AP
      }
    }
    class aR {
      constructor(PP, JP, RP) {
        this.cache = PP, this.root = JP, this.blockWrappers = RP, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.wrappers = [], this.wrapperPos = 0
      }
      addText(PP, JP, RP, AP) {
        var fP;
        this.flushBuffer();
        let sP = this.ensureMarks(JP, RP),
          SP = sP.lastChild;
        if (SP && SP.isText() && !(8 & SP.flags) && SP.length + PP.length < 512) {
          this.cache.reused.set(SP, 2), (sP.children[sP.children.length - 1] = new ZR(SP.dom, SP.text + PP)).parent = sP
        } else sP.append(AP || ZR.of(PP, null === (fP = this.cache.find(ZR)) || void 0 === fP ? void 0 : fP.dom));
        this.pos += PP.length, this.afterWidget = null
      }
      addComposition(PP, JP) {
        let RP = this.curLine;
        RP.dom != JP.line.dom && (RP.setDOM(this.cache.reused.has(JP.line) ? XR(JP.line.dom) : JP.line.dom), this.cache.reused.set(JP.line, 2));
        let AP = RP;
        for (let SP = JP.marks.length - 1; SP >= 0; SP--) {
          let PP = JP.marks[SP],
            RP = AP.lastChild;
          if (RP instanceof HR && RP.mark.eq(PP.mark)) RP.dom != PP.dom && RP.setDOM(XR(PP.dom)), AP = RP;
          else {
            if (this.cache.reused.get(PP)) {
              let JP = jR.get(PP.dom);
              JP && JP.setDOM(XR(PP.dom))
            }
            let JP = HR.of(PP.mark, PP.dom);
            AP.append(JP), AP = JP
          }
          this.cache.reused.set(PP, 2)
        }
        let fP = jR.get(PP.text);
        fP && this.cache.reused.set(fP, 2);
        let sP = new ZR(PP.text, PP.text.nodeValue);
        sP.flags |= 8, AP.append(sP)
      }
      addInlineWidget(PP, JP, RP) {
        let AP = this.afterWidget && 48 & PP.flags && (48 & this.afterWidget.flags) == (48 & PP.flags);
        AP || this.flushBuffer();
        let fP = this.ensureMarks(JP, RP);
        AP || 16 & PP.flags || fP.append(this.getBuffer(1)), fP.append(PP), this.pos += PP.length, this.afterWidget = PP
      }
      addMark(PP, JP, RP) {
        this.flushBuffer(), this.ensureMarks(JP, RP).append(PP), this.pos += PP.length, this.afterWidget = null
      }
      addBlockWidget(PP) {
        this.getBlockPos().append(PP), this.pos += PP.length, this.lastBlock = PP, this.endLine()
      }
      continueWidget(PP) {
        (this.afterWidget || this.lastBlock).length += PP, this.pos += PP
      }
      addLineStart(PP, JP) {
        var RP;
        PP || (PP = rR);
        let AP = xR.start(PP, JP || (null === (RP = this.cache.find(xR)) || void 0 === RP ? void 0 : RP.dom), !!JP);
        this.getBlockPos().append(this.lastBlock = this.curLine = AP)
      }
      addLine(PP) {
        this.getBlockPos().append(PP), this.pos += PP.length, this.lastBlock = PP, this.endLine()
      }
      addBreak() {
        this.lastBlock.flags |= 1, this.endLine(), this.pos++
      }
      addLineStartIfNotCovered(PP) {
        this.blockPosCovered() || this.addLineStart(PP)
      }
      ensureLine(PP) {
        this.curLine || this.addLineStart(PP)
      }
      ensureMarks(PP, JP) {
        var RP;
        let AP = this.curLine;
        for (let fP = PP.length - 1; fP >= 0; fP--) {
          let sP, SP = PP[fP];
          if (JP > 0 && (sP = AP.lastChild) && sP instanceof HR && sP.mark.eq(SP)) AP = sP, JP--;
          else {
            let PP = HR.of(SP, null === (RP = this.cache.find(HR, (PP => PP.mark.eq(SP)))) || void 0 === RP ? void 0 : RP.dom);
            AP.append(PP), AP = PP, JP = 0
          }
        }
        return AP
      }
      endLine() {
        if (this.curLine) {
          this.flushBuffer();
          let PP = this.curLine.lastChild;
          PP && OR(this.curLine, !1) && ("BR" == PP.dom.nodeName || !PP.isWidget() || TP.ios && OR(this.curLine, !0)) || this.curLine.append(this.cache.findWidget(NR, 0, 32) || new nR(NR.toDOM(), 0, NR, 32)), this.curLine = this.afterWidget = null
        }
      }
      updateBlockWrappers() {
        this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), this.wrappers.length = 0);
        for (let PP = this.wrappers.length - 1; PP >= 0; PP--) this.wrappers[PP].to < this.pos && this.wrappers.splice(PP, 1);
        for (let PP = this.blockWrappers; PP.value && PP.from <= this.pos; PP.next())
          if (PP.to >= this.pos) {
            let JP = new hR(PP.from, PP.to, PP.value, PP.rank),
              RP = this.wrappers.length;
            for (; RP > 0 && (this.wrappers[RP - 1].rank - JP.rank || this.wrappers[RP - 1].to - JP.to) < 0;) RP--;
            this.wrappers.splice(RP, 0, JP)
          } this.wrapperPos = this.pos
      }
      getBlockPos() {
        var PP;
        this.updateBlockWrappers();
        let JP = this.root;
        for (let RP of this.wrappers) {
          let AP = JP.lastChild;
          if (RP.from < this.pos && AP instanceof pR && AP.wrapper.eq(RP.wrapper)) JP = AP;
          else {
            let AP = pR.of(RP.wrapper, null === (PP = this.cache.find(pR, (PP => PP.wrapper.eq(RP.wrapper)))) || void 0 === PP ? void 0 : PP.dom);
            JP.append(AP), JP = AP
          }
        }
        return JP
      }
      blockPosCovered() {
        let PP = this.lastBlock;
        return null != PP && !PP.breakAfter && (!PP.isWidget() || (160 & PP.flags) > 0)
      }
      getBuffer(PP) {
        let JP = 2 | (PP < 0 ? 16 : 32),
          RP = this.cache.find(DR, void 0, 1);
        return RP && (RP.flags = JP), RP || new DR(JP)
      }
      flushBuffer() {
        !this.afterWidget || 32 & this.afterWidget.flags || (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null)
      }
    }
    class YR {
      constructor(PP) {
        this.skipCount = 0, this.text = "", this.textOff = 0, this.cursor = PP.iter()
      }
      skip(PP) {
        this.textOff + PP <= this.text.length ? this.textOff += PP : (this.skipCount += PP - (this.text.length - this.textOff), this.text = "", this.textOff = 0)
      }
      next(PP) {
        if (this.textOff == this.text.length) {
          let {
            value: JP,
            lineBreak: RP,
            done: AP
          } = this.cursor.next(this.skipCount);
          if (this.skipCount = 0, AP) throw new Error("Ran out of text content when drawing inline views");
          this.text = JP;
          let fP = this.textOff = Math.min(PP, JP.length);
          return RP ? null : JP.slice(0, fP)
        }
        let JP = Math.min(this.text.length, this.textOff + PP),
          RP = this.text.slice(this.textOff, JP);
        return this.textOff = JP, RP
      }
    }
    const iR = [nR, xR, ZR, HR, DR, pR, zR];
    for (let NS = 0; NS < iR.length; NS++) iR[NS].bucket = NS;
    class WR {
      constructor(PP) {
        this.view = PP, this.buckets = iR.map((() => [])), this.index = iR.map((() => 0)), this.reused = new Map
      }
      add(PP) {
        let JP = PP.constructor.bucket,
          RP = this.buckets[JP];
        RP.length < 6 ? RP.push(PP) : RP[this.index[JP] = (this.index[JP] + 1) % 6] = PP
      }
      find(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
          AP = PP.bucket,
          fP = this.buckets[AP],
          sP = this.index[AP];
        for (let SP = fP.length - 1; SP >= 0; SP--) {
          let PP = (SP + sP) % fP.length,
            GP = fP[PP];
          if ((!JP || JP(GP)) && !this.reused.has(GP)) return fP.splice(PP, 1), PP < sP && this.index[AP]--, this.reused.set(GP, RP), GP
        }
        return null
      }
      findWidget(PP, JP, RP) {
        let AP = this.buckets[0];
        if (AP.length)
          for (let fP = 0, sP = 0;; fP++) {
            if (fP == AP.length) {
              if (sP) return null;
              sP = 1, fP = 0
            }
            let SP = AP[fP];
            if (!this.reused.has(SP) && (0 == sP ? SP.widget.compare(PP) : SP.widget.constructor == PP.constructor && PP.updateDOM(SP.dom, this.view, SP.widget))) return AP.splice(fP, 1), fP < this.index[0] && this.index[0]--, SP.widget == PP && SP.length == JP && (497 & SP.flags) == RP ? (this.reused.set(SP, 1), SP) : (this.reused.set(SP, 2), new nR(SP.dom, JP, PP, -498 & SP.flags | RP))
          }
      }
      reuse(PP) {
        return this.reused.set(PP, 1), PP
      }
      maybeReuse(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        if (!this.reused.has(PP)) return this.reused.set(PP, JP), PP.dom
      }
      clear() {
        for (let PP = 0; PP < this.buckets.length; PP++) this.buckets[PP].length = this.index[PP] = 0
      }
    }
    class mR {
      constructor(PP, JP, RP, fP, sP) {
        this.view = PP, this.BA = fP, this.disallowBlockEffectsFor = sP, this.openWidget = !1, this.openMarks = 0, this.cache = new WR(PP), this.text = new YR(PP.state.doc), this.builder = new aR(this.cache, new zR(PP, PP.contentDOM), AP.z.iter(RP)), this.cache.reused.set(JP, 2), this.old = new TR(JP), this.reuseWalker = {
          skip: (PP, JP, RP) => {
            if (this.cache.add(PP), PP.isComposite()) return !1
          },
          enter: PP => this.cache.add(PP),
          leave: () => {},
          break: () => {}
        }
      }
      run(PP, JP) {
        let RP = JP && this.getCompositionContext(JP.text);
        for (let AP = 0, fP = 0, sP = 0;;) {
          let SP = sP < PP.length ? PP[sP++] : null,
            GP = SP ? SP.fromA : this.old.root.length;
          if (GP > AP) {
            let PP = GP - AP;
            this.preserve(PP, !sP, !SP), AP = GP, fP += PP
          }
          if (!SP) break;
          JP && SP.fromA <= JP.range.fromA && SP.toA >= JP.range.toA ? (this.forward(SP.fromA, JP.range.fromA, JP.range.fromA < JP.range.toA ? 1 : -1), this.emit(fP, JP.range.fromB), this.cache.clear(), this.builder.addComposition(JP, RP), this.text.skip(JP.range.toB - JP.range.fromB), this.forward(JP.range.fromA, SP.toA), this.emit(JP.range.toB, SP.toB)) : (this.forward(SP.fromA, SP.toA), this.emit(fP, SP.toB)), fP = SP.toB, AP = SP.toA
        }
        return this.builder.curLine && this.builder.endLine(), this.builder.root
      }
      preserve(PP, JP, RP) {
        let AP = function(PP) {
            let JP = [];
            for (let RP = PP.parents.length; RP > 1; RP--) {
              let AP = RP == PP.parents.length ? PP.tile : PP.parents[RP].tile;
              AP instanceof HR && JP.push(AP.mark)
            }
            return JP
          }(this.old),
          fP = this.openMarks;
        this.old.advance(PP, RP ? 1 : -1, {
          skip: (PP, JP, RP) => {
            if (PP.isWidget())
              if (this.openWidget) this.builder.continueWidget(RP - JP);
              else {
                let sP = RP > 0 || JP < PP.length ? nR.of(PP.widget, this.view, RP - JP, 496 & PP.flags, this.cache.maybeReuse(PP)) : this.cache.reuse(PP);
                256 & sP.flags ? (sP.flags &= -2, this.builder.addBlockWidget(sP)) : (this.builder.ensureLine(null), this.builder.addInlineWidget(sP, AP, fP), fP = AP.length)
              }
            else if (PP.isText()) this.builder.ensureLine(null), JP || RP != PP.length || this.cache.reused.has(PP) ? (this.cache.add(PP), this.builder.addText(PP.text.slice(JP, RP), AP, fP)) : this.builder.addText(PP.text, AP, fP, this.cache.reuse(PP)), fP = AP.length;
            else if (PP.isLine()) PP.flags &= -2, this.cache.reused.set(PP, 1), this.builder.addLine(PP);
            else if (PP instanceof DR) this.cache.add(PP);
            else {
              if (!(PP instanceof HR)) return !1;
              this.builder.ensureLine(null), this.builder.addMark(PP, AP, fP), this.cache.reused.set(PP, 1), fP = AP.length
            }
            this.openWidget = !1
          },
          enter: PP => {
            PP.isLine() ? this.builder.addLineStart(PP.attrs, this.cache.maybeReuse(PP)) : (this.cache.add(PP), PP instanceof HR && AP.unshift(PP.mark)), this.openWidget = !1
          },
          leave: PP => {
            PP.isLine() ? AP.length && (AP.length = fP = 0) : PP instanceof HR && (AP.shift(), fP = Math.min(fP, AP.length))
          },
          break: () => {
            this.builder.addBreak(), this.openWidget = !1
          }
        }), this.text.skip(PP)
      }
      emit(PP, JP) {
        let RP = null,
          fP = this.builder,
          sP = 0,
          SP = AP.z.spans(this.BA, PP, JP, {
            point: (PP, JP, AP, SP, GP, lP) => {
              if (AP instanceof NP) {
                if (this.disallowBlockEffectsFor[lP]) {
                  if (AP.block) throw new RangeError("Block decorations may not be specified via plugins");
                  if (JP > this.view.state.doc.lineAt(PP).to) throw new RangeError("Decorations that replace line breaks may not be specified via plugins")
                }
                if (sP = SP.length, GP > SP.length) fP.continueWidget(JP - PP);
                else {
                  let sP = AP.widget || (AP.block ? oR.block : oR.inline),
                    lP = function(PP) {
                      let JP = PP.isReplace ? (PP.startSide < 0 ? 64 : 0) | (PP.endSide > 0 ? 128 : 0) : PP.startSide > 0 ? 32 : 16;
                      PP.block && (JP |= 256);
                      return JP
                    }(AP),
                    wP = this.cache.findWidget(sP, JP - PP, lP) || nR.of(sP, this.view, JP - PP, lP);
                  AP.block ? (AP.startSide > 0 && fP.addLineStartIfNotCovered(RP), fP.addBlockWidget(wP)) : (fP.ensureLine(RP), fP.addInlineWidget(wP, SP, GP))
                }
                RP = null
              } else RP = function(PP, JP) {
                let RP = JP.spec.attributes,
                  AP = JP.spec.class;
                if (!RP && !AP) return PP;
                PP || (PP = {
                  class: "cm-line"
                });
                RP && hP(RP, PP);
                AP && (PP.class += " " + AP);
                return PP
              }(RP, AP);
              JP > PP && this.text.skip(JP - PP)
            },
            span: (PP, JP, AP, sP) => {
              for (let SP = PP; SP < JP;) {
                let GP = this.text.next(Math.min(512, JP - SP));
                null == GP ? (fP.addLineStartIfNotCovered(RP), fP.addBreak(), SP++) : (fP.ensureLine(RP), fP.addText(GP, AP, SP == PP ? sP : AP.length), SP += GP.length), RP = null
              }
            }
          });
        fP.addLineStartIfNotCovered(RP), this.openWidget = SP > sP, this.openMarks = SP
      }
      forward(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        JP - PP <= 10 ? this.old.advance(JP - PP, RP, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(JP - PP - 10, -1), this.old.advance(5, RP, this.reuseWalker))
      }
      getCompositionContext(PP) {
        let JP = [],
          RP = null;
        for (let AP = PP.parentNode;; AP = AP.parentNode) {
          let PP = jR.get(AP);
          if (AP == this.view.contentDOM) break;
          PP instanceof HR ? JP.push(PP) : (null === PP || void 0 === PP ? void 0 : PP.isLine()) ? RP = PP : PP instanceof pR || ("DIV" != AP.nodeName || RP || AP == this.view.contentDOM ? RP || JP.push(HR.of(new XP({
            tagName: AP.nodeName.toLowerCase(),
            attributes: WP(AP)
          }), AP)) : RP = new xR(AP, rR))
        }
        return {
          line: RP,
          marks: JP
        }
      }
    }

    function OR(PP, JP) {
      let RP = PP => {
        for (let AP of PP.children)
          if ((JP ? AP.isText() : AP.length) || RP(AP)) return !0;
        return !1
      };
      return RP(PP)
    }
    const rR = {
      class: "cm-line"
    };

    function XR(PP) {
      let JP = jR.get(PP);
      return JP && JP.setDOM(PP.cloneNode()), PP
    }
    class oR extends mP {
      constructor(PP) {
        super(), this.tag = PP
      }
      eq(PP) {
        return PP.tag == this.tag
      }
      toDOM() {
        return document.createElement(this.tag)
      }
      updateDOM(PP) {
        return PP.nodeName.toLowerCase() == this.tag
      }
      get isHidden() {
        return !0
      }
    }
    oR.inline = new oR("span"), oR.block = new oR("div");
    const NR = new class extends mP {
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
    class cR {
      constructor(PP) {
        this.view = PP, this.BA = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = rP.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidthTo = 0, this.impreciseAnchor = null, this.impreciseHead = null, this.forceSelection = !1, this.lastUpdate = Date.now(), this.updateDeco(), this.tile = new zR(PP, PP.contentDOM), this.updateInner([new wR(0, 0, 0, PP.state.doc.length)], null)
      }
      update(PP) {
        var JP;
        let RP = PP.changedRanges;
        this.minWidth > 0 && RP.length && (RP.every((PP => {
          let {
            fromA: JP,
            toA: RP
          } = PP;
          return RP < this.minWidthFrom || JP > this.minWidthTo
        })) ? (this.minWidthFrom = PP.changes.mapPos(this.minWidthFrom, 1), this.minWidthTo = PP.changes.mapPos(this.minWidthTo, 1)) : this.minWidth = this.minWidthFrom = this.minWidthTo = 0), this.updateEditContextFormatting(PP);
        let fP = -1;
        this.view.inputState.composing >= 0 && !this.view.observer.editContext && ((null === (JP = this.domChanged) || void 0 === JP ? void 0 : JP.newSel) ? fP = this.domChanged.newSel.head : function(PP, JP) {
          let RP = !1;
          JP && PP.iterChangedRanges(((PP, AP) => {
            PP < JP.to && AP > JP.from && (RP = !0)
          }));
          return RP
        }(PP.changes, this.hasComposition) || PP.selectionSet || (fP = PP.state.selection.main.head));
        let sP = fP > -1 ? function(PP, JP, RP) {
          let AP = kR(PP, RP);
          if (!AP) return null;
          let {
            node: fP,
            from: sP,
            to: SP
          } = AP, GP = fP.nodeValue;
          if (/[\n\r]/.test(GP)) return null;
          if (PP.state.doc.sliceString(AP.from, AP.to) != GP) return null;
          let lP = JP.invertedDesc;
          return {
            range: new wR(lP.mapPos(sP), lP.mapPos(SP), sP, SP),
            text: fP
          }
        }(this.view, PP.changes, fP) : null;
        if (this.domChanged = null, this.hasComposition) {
          let {
            from: JP,
            to: AP
          } = this.hasComposition;
          RP = new wR(JP, AP, PP.changes.mapPos(JP, -1), PP.changes.mapPos(AP, 1)).addToSet(RP.slice())
        }
        this.hasComposition = sP ? {
          from: sP.range.fromB,
          to: sP.range.toB
        } : null, (TP.ie || TP.chrome) && !sP && PP && PP.state.doc.lines != PP.startState.doc.lines && (this.forceSelection = !0);
        let SP = this.BA,
          GP = this.blockWrappers;
        this.updateDeco();
        let lP = function(PP, JP, RP) {
          let fP = new qR;
          return AP.z.compare(PP, JP, RP, fP), fP.changes
        }(SP, this.BA, PP.changes);
        lP.length && (RP = wR.extendWithRanges(RP, lP));
        let wP = function(PP, JP, RP) {
          let fP = new eR;
          return AP.z.compare(PP, JP, RP, fP), fP.changes
        }(GP, this.blockWrappers, PP.changes);
        return wP.length && (RP = wR.extendWithRanges(RP, wP)), sP && !RP.some((PP => PP.fromA <= sP.range.fromA && PP.toA >= sP.range.toA)) && (RP = sP.range.addToSet(RP.slice())), !(2 & this.tile.flags && 0 == RP.length) && (this.updateInner(RP, sP), PP.transactions.length && (this.lastUpdate = Date.now()), !0)
      }
      updateInner(PP, JP) {
        this.view.viewState.mustMeasureContent = !0;
        let {
          observer: RP
        } = this.view;
        RP.ignore((() => {
          if (JP || PP.length) {
            let RP = this.tile,
              AP = new mR(this.view, RP, this.blockWrappers, this.BA, this.dynamicDecorationMap);
            JP && jR.get(JP.text) && AP.cache.reused.set(jR.get(JP.text), 2), this.tile = AP.run(PP, JP), FR(RP, AP.cache.reused)
          }
          this.tile.dom.style.height = this.view.viewState.contentHeight / this.view.scaleY + "px", this.tile.dom.style.flexBasis = this.minWidth ? this.minWidth + "px" : "";
          let AP = TP.chrome || TP.ios ? {
            node: RP.selectionRange.focusNode,
            written: !1
          } : void 0;
          this.tile.sync(AP), !AP || !AP.written && RP.selectionRange.focusNode == AP.node && this.tile.dom.contains(AP.node) || (this.forceSelection = !0), this.tile.dom.style.height = ""
        }));
        let AP = [];
        if (this.view.viewport.from || this.view.viewport.to < this.view.state.doc.length)
          for (let fP of this.tile.children) fP.isWidget() && fP.widget instanceof dR && AP.push(fP.dom);
        RP.updateGaps(AP)
      }
      updateEditContextFormatting(PP) {
        this.editContextFormatting = this.editContextFormatting.map(PP.changes);
        for (let JP of PP.transactions)
          for (let PP of JP.effects) PP.is(QJ) && (this.editContextFormatting = PP.value)
      }
      updateSelection() {
        let PP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this.view.observer.selectionRange.focusNode || this.view.observer.readSelectionRange();
        let {
          dom: JP
        } = this.tile, RP = this.view.root.activeElement, AP = RP == JP, fP = !AP && !(this.view.state.facet(MJ) || JP.tabIndex > -1) && dP(JP, this.view.observer.selectionRange) && !(RP && JP.contains(RP));
        if (!(AP || PP || fP)) return;
        let sP = this.forceSelection;
        this.forceSelection = !1;
        let SP, GP, lP = this.view.state.selection.main;
        if (lP.empty ? GP = SP = this.inlineDOMNearPos(lP.anchor, lP.assoc || 1) : (GP = this.inlineDOMNearPos(lP.head, lP.head == lP.from ? 1 : -1), SP = this.inlineDOMNearPos(lP.anchor, lP.anchor == lP.from ? 1 : -1)), TP.gecko && lP.empty && !this.hasComposition && (1 == (wP = SP).node.nodeType && wP.node.firstChild && (0 == wP.offset || "false" == wP.node.childNodes[wP.offset - 1].contentEditable) && (wP.offset == wP.node.childNodes.length || "false" == wP.node.childNodes[wP.offset].contentEditable))) {
          let PP = document.createTextNode("");
          this.view.observer.ignore((() => SP.node.insertBefore(PP, SP.node.childNodes[SP.offset] || null))), SP = GP = new lJ(PP, 0), sP = !0
        }
        var wP;
        let IP = this.view.observer.selectionRange;
        !sP && IP.focusNode && (BP(SP.node, SP.offset, IP.anchorNode, IP.anchorOffset) && BP(GP.node, GP.offset, IP.focusNode, IP.focusOffset) || this.suppressWidgetCursorChange(IP, lP)) || (this.view.observer.ignore((() => {
          TP.android && TP.chrome && JP.contains(IP.focusNode) && function(PP, JP) {
            for (let RP = PP; RP && RP != JP; RP = RP.assignedSlot || RP.parentNode)
              if (1 == RP.nodeType && "false" == RP.contentEditable) return !0;
            return !1
          }(IP.focusNode, JP) && (JP.blur(), JP.focus({
            preventScroll: !0
          }));
          let PP = qP(this.view.root);
          if (PP)
            if (lP.empty) {
              if (TP.gecko) {
                let PP = (AP = SP.node, sP = SP.offset, 1 != AP.nodeType ? 0 : (sP && "false" == AP.childNodes[sP - 1].contentEditable ? 1 : 0) | (sP < AP.childNodes.length && "false" == AP.childNodes[sP].contentEditable ? 2 : 0));
                if (PP && 3 != PP) {
                  let JP = (1 == PP ? SJ : GJ)(SP.node, SP.offset);
                  JP && (SP = new lJ(JP.node, JP.offset))
                }
              }
              PP.collapse(SP.node, SP.offset), null != lP.bidiLevel && void 0 !== PP.caretBidiLevel && (PP.caretBidiLevel = lP.bidiLevel)
            } else if (PP.extend) {
            PP.collapse(SP.node, SP.offset);
            try {
              PP.extend(GP.node, GP.offset)
            } catch (wP) {}
          } else {
            let JP = document.createRange();
            lP.anchor > lP.head && ([SP, GP] = [GP, SP]), JP.setEnd(GP.node, GP.offset), JP.setStart(SP.node, SP.offset), PP.removeAllRanges(), PP.addRange(JP)
          } else;
          var AP, sP;
          fP && this.view.root.activeElement == JP && (JP.blur(), RP && RP.focus())
        })), this.view.observer.setSelectionRange(SP, GP)), this.impreciseAnchor = SP.precise ? null : new lJ(IP.anchorNode, IP.anchorOffset), this.impreciseHead = GP.precise ? null : new lJ(IP.focusNode, IP.focusOffset)
      }
      suppressWidgetCursorChange(PP, JP) {
        return this.hasComposition && JP.empty && BP(PP.focusNode, PP.focusOffset, PP.anchorNode, PP.anchorOffset) && this.posFromDOM(PP.focusNode, PP.focusOffset) == JP.head
      }
      enforceCursorAssoc() {
        if (this.hasComposition) return;
        let {
          view: PP
        } = this, JP = PP.state.selection.main, RP = qP(PP.root), {
          anchorNode: AP,
          anchorOffset: fP
        } = PP.observer.selectionRange;
        if (!RP || !JP.empty || !JP.assoc || !RP.modify) return;
        let sP = this.lineAt(JP.head, JP.assoc);
        if (!sP) return;
        let SP = sP.posAtStart;
        if (JP.head == SP || JP.head == SP + sP.length) return;
        let GP = this.coordsAt(JP.head, -1),
          lP = this.coordsAt(JP.head, 1);
        if (!GP || !lP || GP.bottom > lP.top) return;
        let wP = this.domAtPos(JP.head + JP.assoc, JP.assoc);
        RP.collapse(wP.node, wP.offset), RP.modify("move", JP.assoc < 0 ? "forward" : "backward", "lineboundary"), PP.observer.readSelectionRange();
        let IP = PP.observer.selectionRange;
        PP.docView.posFromDOM(IP.anchorNode, IP.anchorOffset) != JP.from && RP.collapse(AP, fP)
      }
      posFromDOM(PP, JP) {
        let RP = this.tile.nearest(PP);
        if (!RP) return 2 & this.tile.dom.compareDocumentPosition(PP) ? 0 : this.view.state.doc.length;
        let AP = RP.posAtStart;
        if (!RP.isComposite()) return RP.isText() ? PP == RP.dom ? AP + JP : AP + (JP ? RP.length : 0) : AP;
        {
          let fP;
          if (PP == RP.dom) fP = RP.dom.childNodes[JP];
          else {
            let AP = 0 == UP(PP) ? 0 : 0 == JP ? -1 : 1;
            for (;;) {
              let JP = PP.parentNode;
              if (JP == RP.dom) break;
              0 == AP && JP.firstChild != JP.lastChild && (AP = PP == JP.firstChild ? -1 : 1), PP = JP
            }
            fP = AP < 0 ? PP : PP.nextSibling
          }
          if (fP == RP.dom.firstChild) return AP;
          for (; fP && !jR.get(fP);) fP = fP.nextSibling;
          if (!fP) return AP + RP.length;
          for (let PP = 0, JP = AP;; PP++) {
            let AP = RP.children[PP];
            if (AP.dom == fP) return JP;
            JP += AP.length + AP.breakAfter
          }
        }
      }
      domAtPos(PP, JP) {
        let {
          tile: RP,
          offset: AP
        } = this.tile.resolveBlock(PP, JP);
        return RP.isWidget() ? RP.domPosFor(PP, JP) : RP.domIn(AP, JP)
      }
      inlineDOMNearPos(PP, JP) {
        let RP, AP, fP = -1,
          sP = !1,
          SP = -1,
          GP = !1;
        return this.tile.blockTiles(((JP, lP) => {
          if (JP.isWidget()) {
            if (32 & JP.flags && lP >= PP) return !0;
            16 & JP.flags && (sP = !0)
          } else {
            let wP = lP + JP.length;
            if (lP <= PP && (RP = JP, fP = PP - lP, sP = wP < PP), wP >= PP && !AP && (AP = JP, SP = PP - lP, GP = lP > PP), lP > PP && AP) return !0
          }
        })), RP || AP ? (sP && AP ? RP = null : GP && RP && (AP = null), RP && JP < 0 || !AP ? RP.domIn(fP, JP) : AP.domIn(SP, JP)) : this.domAtPos(PP, JP)
      }
      coordsAt(PP, JP) {
        let {
          tile: RP,
          offset: AP
        } = this.tile.resolveBlock(PP, JP);
        return RP.isWidget() ? RP.widget instanceof dR ? null : RP.coordsInWidget(AP, JP, !0) : RP.coordsIn(AP, JP)
      }
      lineAt(PP, JP) {
        let {
          tile: RP
        } = this.tile.resolveBlock(PP, JP);
        return RP.isLine() ? RP : null
      }
      coordsForChar(PP) {
        let {
          tile: JP,
          offset: RP
        } = this.tile.resolveBlock(PP, 1);
        if (!JP.isLine()) return null;
        return function PP(JP, RP) {
          if (JP.isComposite())
            for (let AP of JP.children) {
              if (AP.length >= RP) {
                let JP = PP(AP, RP);
                if (JP) return JP
              }
              if ((RP -= AP.length) < 0) break
            } else if (JP.isText() && RP < JP.length) {
              let PP = (0, AP.Y)(JP.text, RP);
              if (PP == RP) return null;
              let fP = AJ(JP.dom, RP, PP).getClientRects();
              for (let JP = 0; JP < fP.length; JP++) {
                let PP = fP[JP];
                if (JP == fP.length - 1 || PP.top < PP.bottom && PP.left < PP.right) return PP
              }
            } return null
        }(JP, RP)
      }
      measureVisibleLineHeights(PP) {
        let JP = [],
          {
            from: RP,
            to: AP
          } = PP,
          fP = this.view.contentDOM.clientWidth,
          sP = fP > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1,
          SP = -1,
          GP = this.view.textDirection == wJ.LTR,
          lP = 0,
          wP = (PP, IP, gP) => {
            for (let jP = 0; jP < PP.children.length && !(IP > AP); jP++) {
              let AP = PP.children[jP],
                vP = IP + AP.length,
                yP = AP.dom.getBoundingClientRect(),
                {
                  height: zP
                } = yP;
              if (gP && !jP && (lP += yP.top - gP.top), AP instanceof pR) vP > RP && wP(AP, IP, yP);
              else if (IP >= RP && (lP > 0 && JP.push(-lP), JP.push(zP + lP), lP = 0, sP)) {
                let PP = AP.dom.lastChild,
                  JP = PP ? KP(PP) : [];
                if (JP.length) {
                  let PP = JP[JP.length - 1],
                    RP = GP ? PP.right - yP.left : yP.right - PP.left;
                  RP > SP && (SP = RP, this.minWidth = fP, this.minWidthFrom = IP, this.minWidthTo = vP)
                }
              }
              gP && jP == PP.children.length - 1 && (lP += gP.bottom - yP.bottom), IP = vP + AP.breakAfter
            }
          };
        return wP(this.tile, 0, null), JP
      }
      textDirectionAt(PP) {
        let {
          tile: JP
        } = this.tile.resolveBlock(PP, 1);
        return "rtl" == getComputedStyle(JP.dom).direction ? wJ.RTL : wJ.LTR
      }
      measureTextSize() {
        let PP = this.tile.blockTiles((PP => {
          if (PP.isLine() && PP.children.length && PP.length <= 20) {
            let JP, RP = 0;
            for (let AP of PP.children) {
              if (!AP.isText() || /[^ -~]/.test(AP.text)) return;
              let PP = KP(AP.dom);
              if (1 != PP.length) return;
              RP += PP[0].width, JP = PP[0].height
            }
            if (RP) return {
              lineHeight: PP.dom.getBoundingClientRect().height,
              charWidth: RP / PP.length,
              textHeight: JP
            }
          }
        }));
        if (PP) return PP;
        let JP, RP, AP, fP = document.createElement("div");
        return fP.className = "cm-line", fP.style.width = "99999px", fP.style.position = "absolute", fP.textContent = "abc def ghi jkl mno pqr stu", this.view.observer.ignore((() => {
          this.tile.dom.appendChild(fP);
          let PP = KP(fP.firstChild)[0];
          JP = fP.getBoundingClientRect().height, RP = PP && PP.width ? PP.width / 27 : 7, AP = PP && PP.height ? PP.height : JP, fP.remove()
        })), {
          lineHeight: JP,
          charWidth: RP,
          textHeight: AP
        }
      }
      computeBlockGapDeco() {
        let PP = [],
          JP = this.view.viewState;
        for (let RP = 0, AP = 0;; AP++) {
          let fP = AP == JP.viewports.length ? null : JP.viewports[AP],
            sP = fP ? fP.from - 1 : this.view.state.doc.length;
          if (sP > RP) {
            let AP = (JP.lineBlockAt(sP).bottom - JP.lineBlockAt(RP).top) / this.view.scaleY;
            PP.push(rP.replace({
              widget: new dR(AP),
              block: !0,
              inclusive: !0,
              isBlockGap: !0
            }).range(RP, sP))
          }
          if (!fP) break;
          RP = fP.to + 1
        }
        return rP.set(PP)
      }
      updateDeco() {
        let PP = 1,
          JP = this.view.state.facet(PR).map((JP => (this.dynamicDecorationMap[PP++] = "function" == typeof JP) ? JP(this.view) : JP)),
          RP = !1,
          fP = this.view.state.facet(RR).map(((PP, JP) => {
            let AP = "function" == typeof PP;
            return AP && (RP = !0), AP ? PP(this.view) : PP
          }));
        for (fP.length && (this.dynamicDecorationMap[PP++] = RP, JP.push(AP.z.join(fP))), this.BA = [this.editContextFormatting, ...JP, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco]; PP < this.BA.length;) this.dynamicDecorationMap[PP++] = !1;
        this.blockWrappers = this.view.state.facet(JR).map((PP => "function" == typeof PP ? PP(this.view) : PP))
      }
      scrollIntoView(PP) {
        var JP;
        if (PP.isSnapshot) {
          let JP = this.view.viewState.lineBlockAt(PP.range.head);
          return this.view.scrollDOM.scrollTop = JP.top - PP.yMargin, void(this.view.scrollDOM.scrollLeft = PP.xMargin)
        }
        for (let IP of this.view.state.facet(dJ)) try {
          if (IP(this.view, PP.range, PP)) return !0
        } catch (wP) {
          CJ(this.view.state, wP, "scroll handler")
        }
        let RP, {
            range: AP
          } = PP,
          fP = this.coordsAt(AP.head, null !== (JP = AP.assoc) && void 0 !== JP ? JP : AP.empty ? 0 : AP.head > AP.anchor ? -1 : 1);
        if (!fP) return;
        !AP.empty && (RP = this.coordsAt(AP.anchor, AP.anchor > AP.head ? -1 : 1)) && (fP = {
          left: Math.min(fP.left, RP.left),
          top: Math.min(fP.top, RP.top),
          right: Math.max(fP.right, RP.right),
          bottom: Math.max(fP.bottom, RP.bottom)
        });
        let sP = GR(this.view),
          SP = {
            left: fP.left - sP.left,
            top: fP.top - sP.top,
            right: fP.right + sP.right,
            bottom: fP.bottom + sP.bottom
          },
          {
            offsetWidth: GP,
            offsetHeight: lP
          } = this.view.scrollDOM;
        if (function(PP, JP, RP, AP, fP, sP, SP, GP) {
            let lP = PP.ownerDocument,
              wP = lP.defaultView || window;
            for (let IP = PP, gP = !1; IP && !gP;)
              if (1 == IP.nodeType) {
                let PP, jP = IP == lP.body,
                  vP = 1,
                  yP = 1;
                if (jP) PP = bP(wP);
                else {
                  if (/^(fixed|sticky)$/.test(getComputedStyle(IP).position) && (gP = !0), IP.scrollHeight <= IP.clientHeight && IP.scrollWidth <= IP.clientWidth) {
                    IP = IP.assignedSlot || IP.parentNode;
                    continue
                  }
                  let JP = IP.getBoundingClientRect();
                  ({
                    scaleX: vP,
                    scaleY: yP
                  } = VP(IP, JP)), PP = {
                    left: JP.left,
                    right: JP.left + IP.clientWidth * vP,
                    top: JP.top,
                    bottom: JP.top + IP.clientHeight * yP
                  }
                }
                let zP = 0,
                  pP = 0;
                if ("nearest" == fP) JP.top < PP.top + SP ? (pP = JP.top - (PP.top + SP), RP > 0 && JP.bottom > PP.bottom + pP && (pP = JP.bottom - PP.bottom + SP)) : JP.bottom > PP.bottom - SP && (pP = JP.bottom - PP.bottom + SP, RP < 0 && JP.top - pP < PP.top && (pP = JP.top - (PP.top + SP)));
                else {
                  let AP = JP.bottom - JP.top,
                    sP = PP.bottom - PP.top;
                  pP = ("center" == fP && AP <= sP ? JP.top + AP / 2 - sP / 2 : "start" == fP || "center" == fP && RP < 0 ? JP.top - SP : JP.bottom - sP + SP) - PP.top
                }
                if ("nearest" == AP ? JP.left < PP.left + sP ? (zP = JP.left - (PP.left + sP), RP > 0 && JP.right > PP.right + zP && (zP = JP.right - PP.right + sP)) : JP.right > PP.right - sP && (zP = JP.right - PP.right + sP, RP < 0 && JP.left < PP.left + zP && (zP = JP.left - (PP.left + sP))) : zP = ("center" == AP ? JP.left + (JP.right - JP.left) / 2 - (PP.right - PP.left) / 2 : "start" == AP == GP ? JP.left - sP : JP.right - (PP.right - PP.left) + sP) - PP.left, zP || pP)
                  if (jP) wP.scrollBy(zP, pP);
                  else {
                    let PP = 0,
                      RP = 0;
                    if (pP) {
                      let PP = IP.scrollTop;
                      IP.scrollTop += pP / yP, RP = (IP.scrollTop - PP) * yP
                    }
                    if (zP) {
                      let JP = IP.scrollLeft;
                      IP.scrollLeft += zP / vP, PP = (IP.scrollLeft - JP) * vP
                    }
                    JP = {
                      left: JP.left - PP,
                      top: JP.top - RP,
                      right: JP.right - PP,
                      bottom: JP.bottom - RP
                    }, PP && Math.abs(PP - zP) < 1 && (AP = "nearest"), RP && Math.abs(RP - pP) < 1 && (fP = "nearest")
                  } if (jP) break;
                (JP.top < PP.top || JP.bottom > PP.bottom || JP.left < PP.left || JP.right > PP.right) && (JP = {
                  left: Math.max(JP.left, PP.left),
                  right: Math.min(JP.right, PP.right),
                  top: Math.max(JP.top, PP.top),
                  bottom: Math.min(JP.bottom, PP.bottom)
                }), IP = IP.assignedSlot || IP.parentNode
              } else {
                if (11 != IP.nodeType) break;
                IP = IP.host
              }
          }(this.view.scrollDOM, SP, AP.head < AP.anchor ? -1 : 1, PP.x, PP.y, Math.max(Math.min(PP.xMargin, GP), -GP), Math.max(Math.min(PP.yMargin, lP), -lP), this.view.textDirection == wJ.LTR), window.visualViewport && window.innerHeight - window.visualViewport.height > 1 && (fP.top > window.pageYOffset + window.visualViewport.offsetTop + window.visualViewport.height || fP.bottom < window.pageYOffset + window.visualViewport.offsetTop)) {
          let PP = this.view.docView.lineAt(AP.head, 1);
          PP && PP.dom.scrollIntoView({
            block: "nearest"
          })
        }
      }
      lineHasWidget(PP) {
        let JP = PP => PP.isWidget() || PP.children.some(JP);
        return JP(this.tile.resolveBlock(PP, 1).tile)
      }
      destroy() {
        FR(this.tile)
      }
    }

    function FR(PP, JP) {
      let RP = null === JP || void 0 === JP ? void 0 : JP.get(PP);
      if (1 != RP) {
        null == RP && PP.destroy();
        for (let RP of PP.children) FR(RP, JP)
      }
    }

    function kR(PP, JP) {
      let RP = PP.observer.selectionRange;
      if (!RP.focusNode) return null;
      let AP = SJ(RP.focusNode, RP.focusOffset),
        fP = GJ(RP.focusNode, RP.focusOffset),
        sP = AP || fP;
      if (fP && AP && fP.node != AP.node) {
        let JP = jR.get(fP.node);
        if (!JP || JP.isText() && JP.text != fP.node.nodeValue) sP = fP;
        else if (PP.docView.lastCompositionAfterCursor) {
          let PP = jR.get(AP.node);
          !PP || PP.isText() && PP.text != AP.node.nodeValue || (sP = fP)
        }
      }
      if (PP.docView.lastCompositionAfterCursor = sP != AP, !sP) return null;
      let SP = JP - sP.offset;
      return {
        from: SP,
        to: SP + sP.node.nodeValue.length,
        node: sP.node
      }
    }
    let qR = class {
      constructor() {
        this.changes = []
      }
      compareRange(PP, JP) {
        FP(PP, JP, this.changes)
      }
      comparePoint(PP, JP) {
        FP(PP, JP, this.changes)
      }
      boundChange(PP) {
        FP(PP, PP, this.changes)
      }
    };
    class eR {
      constructor() {
        this.changes = []
      }
      compareRange(PP, JP) {
        FP(PP, JP, this.changes)
      }
      comparePoint() {}
      boundChange(PP) {
        FP(PP, PP, this.changes)
      }
    }
    class dR extends mP {
      constructor(PP) {
        super(), this.height = PP
      }
      toDOM() {
        let PP = document.createElement("div");
        return PP.className = "cm-gap", this.updateDOM(PP), PP
      }
      eq(PP) {
        return PP.height == this.height
      }
      updateDOM(PP) {
        return PP.style.height = this.height + "px", !0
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

    function KR(PP, JP, RP) {
      let AP = PP.lineBlockAt(JP);
      if (Array.isArray(AP.type)) {
        let PP;
        for (let fP of AP.type) {
          if (fP.from > JP) break;
          if (!(fP.to < JP)) {
            if (fP.from < JP && fP.to > JP) return fP;
            PP && (fP.type != OP.Text || PP.type == fP.type && !(RP < 0 ? fP.from < JP : fP.to > JP)) || (PP = fP)
          }
        }
        return PP || AP
      }
      return AP
    }

    function BR(PP, JP, RP, AP) {
      let fP = PP.state.doc.lineAt(JP.head),
        sP = PP.bidiSpans(fP),
        SP = PP.textDirectionAt(fP.from);
      for (let GP = JP, lP = null;;) {
        let JP = iJ(fP, sP, SP, GP, RP),
          wP = YJ;
        if (!JP) {
          if (fP.number == (RP ? PP.state.doc.lines : 1)) return GP;
          wP = "\n", fP = PP.state.doc.line(fP.number + (RP ? 1 : -1)), sP = PP.bidiSpans(fP), JP = PP.visualLineSide(fP, !RP)
        }
        if (lP) {
          if (!lP(wP)) return GP
        } else {
          if (!AP) return JP;
          lP = AP(wP)
        }
        GP = JP
      }
    }

    function QR(PP, JP, RP) {
      for (;;) {
        let AP = 0;
        for (let fP of PP) fP.between(JP - 1, JP + 1, ((PP, fP, sP) => {
          if (JP > PP && JP < fP) {
            let sP = AP || RP || (JP - PP < fP - JP ? -1 : 1);
            JP = sP < 0 ? PP : fP, AP = sP
          }
        }));
        if (!AP) return JP
      }
    }

    function CR(PP, JP) {
      let RP = null;
      for (let fP = 0; fP < JP.Dp.length; fP++) {
        let sP = JP.Dp[fP],
          SP = null;
        if (sP.empty) {
          let JP = QR(PP, sP.from, 0);
          JP != sP.from && (SP = AP.g.cursor(JP, -1))
        } else {
          let JP = QR(PP, sP.from, -1),
            RP = QR(PP, sP.to, 1);
          JP == sP.from && RP == sP.to || (SP = AP.g.range(sP.from == sP.anchor ? JP : RP, sP.from == sP.head ? JP : RP))
        }
        SP && (RP || (RP = JP.Dp.slice()), RP[fP] = SP)
      }
      return RP ? AP.g.create(RP, JP.mainIndex) : JP
    }

    function MR(PP, JP, RP) {
      let fP = QR(PP.state.facet(AR).map((JP => JP(PP))), RP.from, JP.head > RP.from ? -1 : 1);
      return fP == RP.from ? RP : AP.g.cursor(fP, fP < RP.from ? 1 : -1)
    }
    class UR {
      constructor(PP, JP) {
        this.pos = PP, this.assoc = JP
      }
    }

    function tR(PP, JP, RP, fP) {
      let sP, SP = PP.contentDOM.getBoundingClientRect(),
        GP = SP.top + PP.viewState.paddingTop,
        {
          x: lP,
          y: wP
        } = JP,
        IP = wP - GP;
      for (;;) {
        if (IP < 0) return new UR(0, 1);
        if (IP > PP.viewState.docHeight) return new UR(PP.state.doc.length, -1);
        if (sP = PP.elementAtHeight(IP), null == fP) break;
        if (sP.type == OP.Text) {
          if (fP < 0 ? sP.to < PP.viewport.from : sP.from > PP.viewport.to) break;
          let JP = PP.docView.coordsAt(fP < 0 ? sP.from : sP.to, fP > 0 ? -1 : 1);
          if (JP && (fP < 0 ? JP.top <= IP + GP : JP.bottom >= IP + GP)) break
        }
        let JP = PP.viewState.heightOracle.textHeight / 2;
        IP = fP > 0 ? sP.bottom + JP : sP.top - JP
      }
      if (PP.viewport.from >= sP.to || PP.viewport.to <= sP.from) {
        if (RP) return null;
        if (sP.type == OP.Text) {
          let JP = function(PP, JP, RP, fP, sP) {
            let SP = Math.round((fP - JP.left) * PP.defaultCharacterWidth);
            if (PP.lineWrapping && RP.height > 1.5 * PP.defaultLineHeight) {
              let JP = PP.viewState.heightOracle.textHeight;
              SP += Math.floor((sP - RP.top - .5 * (PP.defaultLineHeight - JP)) / JP) * PP.viewState.heightOracle.lineLength
            }
            let GP = PP.state.sliceDoc(RP.from, RP.to);
            return RP.from + (0, AP._)(GP, SP, PP.state.tabSize)
          }(PP, SP, sP, lP, wP);
          return new UR(JP, JP == sP.from ? 1 : -1)
        }
      }
      if (sP.type != OP.Text) return IP < (sP.top + sP.bottom) / 2 ? new UR(sP.from, 1) : new UR(sP.to, -1);
      let gP = PP.docView.lineAt(sP.from, 2);
      return gP && gP.length == sP.length || (gP = PP.docView.lineAt(sP.from, -2)), new bR(PP, lP, wP, PP.textDirectionAt(sP.from)).scanTile(gP, sP.from)
    }
    class bR {
      constructor(PP, JP, RP, AP) {
        this.view = PP, this.x = JP, this.y = RP, this.baseDir = AP, this.line = null, this.spans = null
      }
      bidiSpansAt(PP) {
        return (!this.line || this.line.from > PP || this.line.to < PP) && (this.line = this.view.state.doc.lineAt(PP), this.spans = this.view.bidiSpans(this.line)), this
      }
      baseDirAt(PP, JP) {
        let {
          line: RP,
          spans: AP
        } = this.bidiSpansAt(PP);
        return AP[HJ.find(AP, PP - RP.from, -1, JP)].level == this.baseDir
      }
      dirAt(PP, JP) {
        let {
          line: RP,
          spans: AP
        } = this.bidiSpansAt(PP);
        return AP[HJ.find(AP, PP - RP.from, -1, JP)].dir
      }
      bidiIn(PP, JP) {
        let {
          spans: RP,
          line: AP
        } = this.bidiSpansAt(PP);
        return RP.length > 1 || RP.length && (RP[0].level != this.baseDir || RP[0].to + AP.from < JP)
      }
      scan(PP, JP) {
        let RP, AP, fP, sP = 0,
          SP = PP.length - 1,
          GP = new Set,
          lP = this.bidiIn(PP[0], PP[SP]),
          wP = -1,
          IP = 1e9;
        PP: for (; sP < SP;) {
          let gP = SP - sP,
            jP = sP + SP >> 1;
          JP: if (GP.has(jP)) {
            let PP = sP + Math.floor(Math.random() * gP);
            for (let JP = 0; JP < gP; JP++) {
              if (!GP.has(PP)) {
                jP = PP;
                break JP
              }
              PP++, PP == SP && (PP = sP)
            }
            break PP
          } GP.add(jP);
          let vP = JP(jP);
          if (vP)
            for (let JP = 0; JP < vP.length; JP++) {
              let GP = vP[JP],
                gP = 0;
              if (!(0 == GP.width && vP.length > 1)) {
                if (GP.bottom < this.y)(!RP || RP.bottom < GP.bottom) && (RP = GP), gP = 1;
                else if (GP.top > this.y)(!AP || AP.top > GP.top) && (AP = GP), gP = -1;
                else {
                  let PP = GP.left > this.x ? this.x - GP.left : GP.right < this.x ? this.x - GP.right : 0,
                    JP = Math.abs(PP);
                  JP < IP && (wP = jP, IP = JP, fP = GP), PP && (gP = PP < 0 == (this.baseDir == wJ.LTR) ? -1 : 1)
                } - 1 != gP || lP && !this.baseDirAt(PP[jP], 1) ? 1 != gP || lP && !this.baseDirAt(PP[jP + 1], -1) || (sP = jP + 1) : SP = jP
              }
            }
        }
        if (!fP) {
          let fP = RP && (!AP || this.y - RP.bottom < AP.top - this.y) ? RP : AP;
          return this.y = (fP.top + fP.bottom) / 2, this.scan(PP, JP)
        }
        if (IP) {
          if (RP && RP.bottom > fP.top) return this.y = RP.bottom - 1, this.scan(PP, JP);
          if (AP && AP.top < fP.bottom) return this.y = AP.top + 1, this.scan(PP, JP)
        }
        let gP = (lP ? this.dirAt(PP[wP], 1) : this.baseDir) == wJ.LTR;
        return {
          i: wP,
          after: this.x > (fP.left + fP.right) / 2 == gP
        }
      }
      scanText(PP, JP) {
        let RP = [];
        for (let sP = 0; sP < PP.length; sP = (0, AP.Y)(PP.text, sP)) RP.push(JP + sP);
        RP.push(JP + PP.length);
        let fP = this.scan(RP, (AP => {
          let fP = RP[AP] - JP,
            sP = RP[AP + 1] - JP;
          return AJ(PP.dom, fP, sP).getClientRects()
        }));
        return fP.after ? new UR(RP[fP.i + 1], -1) : new UR(RP[fP.i], 1)
      }
      scanTile(PP, JP) {
        if (!PP.length) return new UR(JP, 1);
        if (1 == PP.children.length) {
          let RP = PP.children[0];
          if (RP.isText()) return this.scanText(RP, JP);
          if (RP.isComposite()) return this.scanTile(RP, JP)
        }
        let RP = [JP];
        for (let SP = 0, GP = JP; SP < PP.children.length; SP++) RP.push(GP += PP.children[SP].length);
        let AP = this.scan(RP, (JP => {
            let RP = PP.children[JP];
            return 48 & RP.flags ? null : (1 == RP.dom.nodeType ? RP.dom : AJ(RP.dom, 0, RP.length)).getClientRects()
          })),
          fP = PP.children[AP.i],
          sP = RP[AP.i];
        return fP.isText() ? this.scanText(fP, sP) : fP.isComposite() ? this.scanTile(fP, sP) : AP.after ? new UR(RP[AP.i + 1], -1) : new UR(sP, 1)
      }
    }
    const VR = "\uffff";
    class ER {
      constructor(PP, JP) {
        this.points = PP, this.view = JP, this.text = "", this.lineSeparator = JP.state.facet(AP.k.lineSeparator)
      }
      append(PP) {
        this.text += PP
      }
      lineBreak() {
        this.text += VR
      }
      readRange(PP, JP) {
        if (!PP) return this;
        let RP = PP.parentNode;
        for (let AP = PP;;) {
          this.findPointBefore(RP, AP);
          let PP = this.text.length;
          this.readNode(AP);
          let fP = jR.get(AP),
            sP = AP.nextSibling;
          if (sP == JP) {
            (null === fP || void 0 === fP ? void 0 : fP.breakAfter) && !sP && RP != this.view.contentDOM && this.lineBreak();
            break
          }
          let SP = jR.get(sP);
          (fP && SP ? fP.breakAfter : (fP ? fP.breakAfter : CP(AP)) || CP(sP) && ("BR" != AP.nodeName || (null === fP || void 0 === fP ? void 0 : fP.isWidget())) && this.text.length > PP) && !PA(sP, JP) && this.lineBreak(), AP = sP
        }
        return this.findPointBefore(RP, JP), this
      }
      readTextNode(PP) {
        let JP = PP.nodeValue;
        for (let RP of this.points) RP.node == PP && (RP.pos = this.text.length + Math.min(RP.offset, JP.length));
        for (let RP = 0, AP = this.lineSeparator ? null : /\r\n?|\n/g;;) {
          let fP, sP = -1,
            SP = 1;
          if (this.lineSeparator ? (sP = JP.indexOf(this.lineSeparator, RP), SP = this.lineSeparator.length) : (fP = AP.exec(JP)) && (sP = fP.index, SP = fP[0].length), this.append(JP.slice(RP, sP < 0 ? JP.length : sP)), sP < 0) break;
          if (this.lineBreak(), SP > 1)
            for (let JP of this.points) JP.node == PP && JP.pos > this.text.length && (JP.pos -= SP - 1);
          RP = sP + SP
        }
      }
      readNode(PP) {
        let JP = jR.get(PP),
          RP = JP && JP.overrideDOMText;
        if (null != RP) {
          this.findPointInside(PP, RP.length);
          for (let PP = RP.iter(); !PP.next().done;) PP.lineBreak ? this.lineBreak() : this.append(PP.value)
        } else 3 == PP.nodeType ? this.readTextNode(PP) : "BR" == PP.nodeName ? PP.nextSibling && this.lineBreak() : 1 == PP.nodeType && this.readRange(PP.firstChild, null)
      }
      findPointBefore(PP, JP) {
        for (let RP of this.points) RP.node == PP && PP.childNodes[RP.offset] == JP && (RP.pos = this.text.length)
      }
      findPointInside(PP, JP) {
        for (let RP of this.points)(3 == PP.nodeType ? RP.node == PP : PP.contains(RP.node)) && (RP.pos = this.text.length + (uR(PP, RP.node, RP.offset) ? JP : 0))
      }
    }

    function uR(PP, JP, RP) {
      for (;;) {
        if (!JP || RP < UP(JP)) return !1;
        if (JP == PP) return !0;
        RP = QP(JP) + 1, JP = JP.parentNode
      }
    }

    function PA(PP, JP) {
      let RP;
      for (; PP != JP && PP; PP = PP.nextSibling) {
        let JP = jR.get(PP);
        if (!(null === JP || void 0 === JP ? void 0 : JP.isWidget())) return !1;
        JP && (RP || (RP = [])).push(JP)
      }
      if (RP)
        for (let AP of RP) {
          let PP = AP.overrideDOMText;
          if (null === PP || void 0 === PP ? void 0 : PP.length) return !1
        }
      return !0
    }
    class JA {
      constructor(PP, JP) {
        this.node = PP, this.offset = JP, this.pos = -1
      }
    }
    class RA {
      constructor(PP, JP, RP, fP) {
        this.typeOver = fP, this.bounds = null, this.text = "", this.domChanged = JP > -1;
        let {
          impreciseHead: sP,
          impreciseAnchor: SP
        } = PP.docView, GP = PP.state.selection;
        if (PP.state.readOnly && JP > -1) this.newSel = null;
        else if (JP > -1 && (this.bounds = AA(PP.docView.tile, JP, RP, 0))) {
          let JP = sP || SP ? [] : function(PP) {
              let JP = [];
              if (PP.root.activeElement != PP.contentDOM) return JP;
              let {
                anchorNode: RP,
                anchorOffset: AP,
                focusNode: fP,
                focusOffset: sP
              } = PP.observer.selectionRange;
              RP && (JP.push(new JA(RP, AP)), fP == RP && sP == AP || JP.push(new JA(fP, sP)));
              return JP
            }(PP),
            RP = new ER(JP, PP);
          RP.readRange(this.bounds.startDOM, this.bounds.endDOM), this.text = RP.text, this.newSel = function(PP, JP) {
            if (0 == PP.length) return null;
            let RP = PP[0].pos,
              fP = 2 == PP.length ? PP[1].pos : RP;
            return RP > -1 && fP > -1 ? AP.g.single(RP + JP, fP + JP) : null
          }(JP, this.bounds.from)
        } else {
          let JP = PP.observer.selectionRange,
            RP = sP && sP.node == JP.focusNode && sP.offset == JP.focusOffset || !eP(PP.contentDOM, JP.focusNode) ? GP.main.head : PP.docView.posFromDOM(JP.focusNode, JP.focusOffset),
            fP = SP && SP.node == JP.anchorNode && SP.offset == JP.anchorOffset || !eP(PP.contentDOM, JP.anchorNode) ? GP.main.anchor : PP.docView.posFromDOM(JP.anchorNode, JP.anchorOffset),
            lP = PP.viewport;
          if ((TP.ios || TP.chrome) && GP.main.empty && RP != fP && (lP.from > 0 || lP.to < PP.state.doc.length)) {
            let JP = Math.min(RP, fP),
              AP = Math.max(RP, fP),
              sP = lP.from - JP,
              SP = lP.to - AP;
            0 != sP && 1 != sP && 0 != JP || 0 != SP && -1 != SP && AP != PP.state.doc.length || (RP = 0, fP = PP.state.doc.length)
          }
          if (PP.inputState.composing > -1 && GP.Dp.length > 1) this.newSel = GP.replaceRange(AP.g.range(fP, RP));
          else if (PP.lineWrapping && fP == RP && (!GP.main.empty || GP.main.head != RP) && PP.inputState.lastTouchTime > Date.now() - 100) {
            let JP = PP.coordsAtPos(RP, -1),
              fP = 0;
            JP && (fP = PP.inputState.lastTouchY <= JP.bottom ? -1 : 1), this.newSel = AP.g.create([AP.g.cursor(RP, fP)])
          } else this.newSel = AP.g.single(fP, RP)
        }
      }
    }

    function AA(PP, JP, RP, AP) {
      if (PP.isComposite()) {
        let fP = -1,
          sP = -1,
          SP = -1,
          GP = -1;
        for (let lP = 0, wP = AP, IP = AP; lP < PP.children.length; lP++) {
          let AP = PP.children[lP],
            gP = wP + AP.length;
          if (wP < JP && gP > RP) return AA(AP, JP, RP, wP);
          if (gP >= JP && -1 == fP && (fP = lP, sP = wP), wP > RP && AP.dom.parentNode == PP.dom) {
            SP = lP, GP = IP;
            break
          }
          IP = gP, wP = gP + AP.breakAfter
        }
        return {
          from: sP,
          to: GP < 0 ? AP + PP.length : GP,
          startDOM: (fP ? PP.children[fP - 1].dom.nextSibling : null) || PP.dom.firstChild,
          endDOM: SP < PP.children.length && SP >= 0 ? PP.children[SP].dom : null
        }
      }
      return PP.isText() ? {
        from: AP,
        to: AP + PP.length,
        startDOM: PP.dom,
        endDOM: PP.dom.nextSibling
      } : null
    }

    function fA(PP, JP) {
      let RP, {
          newSel: fP
        } = JP,
        {
          state: sP
        } = PP,
        SP = sP.selection.main,
        GP = PP.inputState.lastKeyTime > Date.now() - 100 ? PP.inputState.lastKeyCode : -1;
      if (JP.bounds) {
        let {
          from: PP,
          to: fP
        } = JP.bounds, lP = SP.from, wP = null;
        (8 === GP || TP.android && JP.text.length < fP - PP) && (lP = SP.to, wP = "end");
        let IP, gP, jP = sP.doc.sliceString(PP, fP, VR);
        !SP.empty && SP.from >= PP && SP.to <= fP && (JP.typeOver || jP != JP.text) && jP.slice(0, SP.from - PP) == JP.text.slice(0, SP.from - PP) && jP.slice(SP.to - PP) == JP.text.slice(IP = JP.text.length - (jP.length - (SP.to - PP))) ? RP = {
          from: SP.from,
          to: SP.to,
          insert: AP.J.of(JP.text.slice(SP.from - PP, IP).split(VR))
        } : (gP = SA(jP, JP.text, lP - PP, wP)) && (TP.chrome && 13 == GP && gP.toB == gP.from + 2 && JP.text.slice(gP.from, gP.toB) == VR + VR && gP.toB--, RP = {
          from: PP + gP.from,
          to: PP + gP.toA,
          insert: AP.J.of(JP.text.slice(gP.from, gP.toB).split(VR))
        })
      } else fP && (!PP.hasFocus && sP.facet(MJ) || GA(fP, SP)) && (fP = null);
      if (!RP && !fP) return !1;
      if ((TP.mac || TP.android) && RP && RP.from == RP.to && RP.from == SP.head - 1 && /^\. ?$/.test(RP.insert.toString()) && "off" == PP.contentDOM.getAttribute("autocorrect") ? (fP && 2 == RP.insert.length && (fP = AP.g.single(fP.main.anchor - 1, fP.main.head - 1)), RP = {
          from: RP.from,
          to: RP.to,
          insert: AP.J.of([RP.insert.toString().replace(".", " ")])
        }) : sP.doc.lineAt(SP.from).to < SP.to && PP.docView.lineHasWidget(SP.to) && PP.inputState.insertingTextAt > Date.now() - 50 ? RP = {
          from: SP.from,
          to: SP.to,
          insert: sP.toText(PP.inputState.insertingText)
        } : TP.chrome && RP && RP.from == RP.to && RP.from == SP.head && "\n " == RP.insert.toString() && PP.lineWrapping && (fP && (fP = AP.g.single(fP.main.anchor - 1, fP.main.head - 1)), RP = {
          from: SP.from,
          to: SP.to,
          insert: AP.J.of([" "])
        }), RP) return sA(PP, RP, fP, GP);
      if (fP && !GA(fP, SP)) {
        let JP = !1,
          RP = "select";
        return PP.inputState.lastSelectionTime > Date.now() - 50 && ("select" == PP.inputState.lastSelectionOrigin && (JP = !0), RP = PP.inputState.lastSelectionOrigin, "select.pointer" == RP && (fP = CR(sP.facet(AR).map((JP => JP(PP))), fP))), PP.dispatch({
          selection: fP,
          scrollIntoView: JP,
          userEvent: RP
        }), !0
      }
      return !1
    }

    function sA(PP, JP, RP) {
      let fP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1;
      if (TP.ios && PP.inputState.flushIOSKey(JP)) return !0;
      let sP = PP.state.selection.main;
      if (TP.android && (JP.to == sP.to && (JP.from == sP.from || JP.from == sP.from - 1 && " " == PP.state.sliceDoc(JP.from, sP.from)) && 1 == JP.insert.length && 2 == JP.insert.lines && fJ(PP.contentDOM, "Enter", 13) || (JP.from == sP.from - 1 && JP.to == sP.to && 0 == JP.insert.length || 8 == fP && JP.insert.length < JP.to - JP.from && JP.to > sP.head) && fJ(PP.contentDOM, "Backspace", 8) || JP.from == sP.from && JP.to == sP.to + 1 && 0 == JP.insert.length && fJ(PP.contentDOM, "Delete", 46))) return !0;
      let SP, GP = JP.insert.toString();
      PP.inputState.composing >= 0 && PP.inputState.composing++;
      let lP = () => SP || (SP = function(PP, JP, RP) {
        let fP, sP = PP.state,
          SP = sP.selection.main,
          GP = -1;
        if (JP.from == JP.to && JP.from < SP.from || JP.from > SP.to) {
          let RP = JP.from < SP.from ? -1 : 1,
            AP = RP < 0 ? SP.from : SP.to,
            fP = QR(sP.facet(AR).map((JP => JP(PP))), AP, RP);
          JP.from == fP && (GP = fP)
        }
        if (GP > -1) fP = {
          changes: JP,
          selection: AP.g.cursor(JP.from + JP.insert.length, -1)
        };
        else if (JP.from >= SP.from && JP.to <= SP.to && JP.to - JP.from >= (SP.to - SP.from) / 3 && (!RP || RP.main.empty && RP.main.from == JP.from + JP.insert.length) && PP.inputState.composing < 0) {
          let RP = SP.from < JP.from ? sP.sliceDoc(SP.from, JP.from) : "",
            AP = SP.to > JP.to ? sP.sliceDoc(JP.to, SP.to) : "";
          fP = sP.replaceSelection(PP.state.toText(RP + JP.insert.sliceString(0, void 0, PP.state.lineBreak) + AP))
        } else {
          let GP = sP.changes(JP),
            lP = RP && RP.main.to <= GP.newLength ? RP.main : void 0;
          if (sP.selection.Dp.length > 1 && (PP.inputState.composing >= 0 || PP.inputState.compositionPendingChange) && JP.to <= SP.to + 10 && JP.to >= SP.to - 10) {
            let wP, IP = PP.state.sliceDoc(JP.from, JP.to),
              gP = RP && kR(PP, RP.main.head);
            if (gP) {
              let PP = JP.insert.length - (JP.to - JP.from);
              wP = {
                from: gP.from,
                to: gP.to - PP
              }
            } else wP = PP.state.doc.lineAt(SP.head);
            let jP = SP.to - JP.to;
            fP = sP.changeByRange((RP => {
              if (RP.from == SP.from && RP.to == SP.to) return {
                changes: GP,
                range: lP || RP.map(GP)
              };
              let fP = RP.to - jP,
                gP = fP - IP.length;
              if (PP.state.sliceDoc(gP, fP) != IP || fP >= wP.from && gP <= wP.to) return {
                range: RP
              };
              let vP = sP.changes({
                  from: gP,
                  to: fP,
                  insert: JP.insert
                }),
                yP = RP.to - SP.to;
              return {
                changes: vP,
                range: lP ? AP.g.range(Math.max(0, lP.anchor + yP), Math.max(0, lP.head + yP)) : RP.map(vP)
              }
            }))
          } else fP = {
            changes: GP,
            selection: lP && sP.selection.replaceRange(lP)
          }
        }
        let lP = "input.type";
        (PP.composing || PP.inputState.compositionPendingChange && PP.inputState.compositionEndedAt > Date.now() - 50) && (PP.inputState.compositionPendingChange = !1, lP += ".compose", PP.inputState.compositionFirstChange && (lP += ".start", PP.inputState.compositionFirstChange = !1));
        return sP.update(fP, {
          userEvent: lP,
          scrollIntoView: !0
        })
      }(PP, JP, RP));
      return PP.state.facet(NJ).some((RP => RP(PP, JP.from, JP.to, GP, lP))) || PP.dispatch(lP()), !0
    }

    function SA(PP, JP, RP, AP) {
      let fP = Math.min(PP.length, JP.length),
        sP = 0;
      for (; sP < fP && PP.charCodeAt(sP) == JP.charCodeAt(sP);) sP++;
      if (sP == fP && PP.length == JP.length) return null;
      let SP = PP.length,
        GP = JP.length;
      for (; SP > 0 && GP > 0 && PP.charCodeAt(SP - 1) == JP.charCodeAt(GP - 1);) SP--, GP--;
      if ("end" == AP) {
        RP -= SP + Math.max(0, sP - Math.min(SP, GP)) - sP
      }
      if (SP < sP && PP.length < JP.length) {
        sP -= RP <= sP && RP >= SP ? sP - RP : 0, GP = sP + (GP - SP), SP = sP
      } else if (GP < sP) {
        sP -= RP <= sP && RP >= GP ? sP - RP : 0, SP = sP + (SP - GP), GP = sP
      }
      return {
        from: sP,
        toA: SP,
        toB: GP
      }
    }

    function GA(PP, JP) {
      return JP.head == PP.main.head && JP.anchor == PP.main.anchor
    }
    class lA {
      setSelectionOrigin(PP) {
        this.lastSelectionOrigin = PP, this.lastSelectionTime = Date.now()
      }
      constructor(PP) {
        this.view = PP, this.lastKeyCode = 0, this.lastKeyTime = 0, this.lastTouchTime = 0, this.lastTouchX = 0, this.lastTouchY = 0, this.lastFocusTime = 0, this.lastScrollTop = 0, this.lastScrollLeft = 0, this.lastWheelEvent = 0, this.pendingIOSKey = void 0, this.tabFocusMode = -1, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastContextMenu = 0, this.scrollHandlers = [], this.handlers = Object.create(null), this.composing = -1, this.compositionFirstChange = null, this.compositionEndedAt = 0, this.compositionPendingKey = !1, this.compositionPendingChange = !1, this.insertingText = "", this.insertingTextAt = 0, this.mouseSelection = null, this.draggedContent = null, this.handleEvent = this.handleEvent.bind(this), this.notifiedFocused = PP.hasFocus, TP.safari && PP.contentDOM.addEventListener("input", (() => null)), TP.gecko && function(PP) {
          XA.has(PP) || (XA.add(PP), PP.addEventListener("copy", (() => {})), PP.addEventListener("cut", (() => {})))
        }(PP.contentDOM.ownerDocument)
      }
      handleEvent(PP) {
        (function(PP, JP) {
          if (!JP.bubbles) return !0;
          if (JP.defaultPrevented) return !1;
          for (let RP, AP = JP.target; AP != PP.contentDOM; AP = AP.parentNode)
            if (!AP || 11 == AP.nodeType || (RP = jR.get(AP)) && RP.isWidget() && !RP.isHidden && RP.widget.ignoreEvent(JP)) return !1;
          return !0
        })(this.view, PP) && !this.ignoreDuringComposition(PP) && ("keydown" == PP.type && this.keydown(PP) || (0 != this.view.updateState ? Promise.resolve().then((() => this.runHandlers(PP.type, PP))) : this.runHandlers(PP.type, PP)))
      }
      runHandlers(PP, JP) {
        let RP = this.handlers[PP];
        if (RP) {
          for (let PP of RP.observers) PP(this.view, JP);
          for (let PP of RP.handlers) {
            if (JP.defaultPrevented) break;
            if (PP(this.view, JP)) {
              JP.preventDefault();
              break
            }
          }
        }
      }
      ensureHandlers(PP) {
        let JP = IA(PP),
          RP = this.handlers,
          AP = this.view.contentDOM;
        for (let fP in JP)
          if ("scroll" != fP) {
            let PP = !JP[fP].handlers.length,
              sP = RP[fP];
            sP && PP != !sP.handlers.length && (AP.removeEventListener(fP, this.handleEvent), sP = null), sP || AP.addEventListener(fP, this.handleEvent, {
              passive: PP
            })
          } for (let fP in RP) "scroll" == fP || JP[fP] || AP.removeEventListener(fP, this.handleEvent);
        this.handlers = JP
      }
      keydown(PP) {
        if (this.lastKeyCode = PP.keyCode, this.lastKeyTime = Date.now(), 9 == PP.keyCode && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)) return !0;
        if (this.tabFocusMode > 0 && 27 != PP.keyCode && vA.indexOf(PP.keyCode) < 0 && (this.tabFocusMode = -1), TP.android && TP.chrome && !PP.synthetic && (13 == PP.keyCode || 8 == PP.keyCode)) return this.view.observer.delayAndroidKey(PP.key, PP.keyCode), !0;
        let JP;
        return !TP.ios || PP.synthetic || PP.altKey || PP.metaKey || PP.shiftKey || !((JP = gA.find((JP => JP.keyCode == PP.keyCode))) && !PP.ctrlKey || jA.indexOf(PP.key) > -1 && PP.ctrlKey) ? (229 != PP.keyCode && this.view.observer.forceFlush(), !1) : (this.pendingIOSKey = JP || PP, setTimeout((() => this.flushIOSKey()), 250), !0)
      }
      flushIOSKey(PP) {
        let JP = this.pendingIOSKey;
        return !!JP && (!("Enter" == JP.key && PP && PP.from < PP.to && /^\S+$/.test(PP.insert.toString())) && (this.pendingIOSKey = void 0, fJ(this.view.contentDOM, JP.key, JP.keyCode, JP instanceof KeyboardEvent ? JP : void 0)))
      }
      ignoreDuringComposition(PP) {
        return !(!/^key/.test(PP.type) || PP.synthetic) && (this.composing > 0 || !!(TP.safari && !TP.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100) && (this.compositionPendingKey = !1, !0))
      }
      startMouseSelection(PP) {
        this.mouseSelection && this.mouseSelection.destroy(), this.mouseSelection = PP
      }
      update(PP) {
        this.view.observer.update(PP), this.mouseSelection && this.mouseSelection.update(PP), this.draggedContent && PP.docChanged && (this.draggedContent = this.draggedContent.map(PP.changes)), PP.transactions.length && (this.lastKeyCode = this.lastSelectionTime = 0)
      }
      destroy() {
        this.mouseSelection && this.mouseSelection.destroy()
      }
    }

    function wA(PP, JP) {
      return (RP, AP) => {
        try {
          return JP.call(PP, AP, RP)
        } catch (fP) {
          CJ(RP.state, fP)
        }
      }
    }

    function IA(PP) {
      let JP = Object.create(null);

      function RP(PP) {
        return JP[PP] || (JP[PP] = {
          observers: [],
          handlers: []
        })
      }
      for (let AP of PP) {
        let PP = AP.spec,
          JP = PP && PP.plugin.domEventHandlers,
          fP = PP && PP.plugin.domEventObservers;
        if (JP)
          for (let sP in JP) {
            let PP = JP[sP];
            PP && RP(sP).handlers.push(wA(AP.value, PP))
          }
        if (fP)
          for (let sP in fP) {
            let PP = fP[sP];
            PP && RP(sP).observers.push(wA(AP.value, PP))
          }
      }
      for (let AP in pA) RP(AP).handlers.push(pA[AP]);
      for (let AP in xA) RP(AP).observers.push(xA[AP]);
      return JP
    }
    const gA = [{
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
      jA = "dthko",
      vA = [16, 17, 18, 20, 91, 92, 224, 225];

    function yA(PP) {
      return .7 * Math.max(0, PP) + 8
    }
    class zA {
      constructor(PP, JP, RP, fP) {
        this.view = PP, this.startEvent = JP, this.style = RP, this.mustSelect = fP, this.scrollSpeed = {
          x: 0,
          y: 0
        }, this.scrolling = -1, this.lastEvent = JP, this.scrollParents = EP(PP.contentDOM), this.atoms = PP.state.facet(AR).map((JP => JP(PP)));
        let sP = PP.contentDOM.ownerDocument;
        sP.addEventListener("mousemove", this.move = this.move.bind(this)), sP.addEventListener("mouseup", this.up = this.up.bind(this)), this.extend = JP.shiftKey, this.multiple = PP.state.facet(AP.k.allowMultipleSelections) && function(PP, JP) {
          let RP = PP.state.facet(mJ);
          return RP.length ? RP[0](JP) : TP.mac ? JP.metaKey : JP.ctrlKey
        }(PP, JP), this.dragging = !(! function(PP, JP) {
          let {
            main: RP
          } = PP.state.selection;
          if (RP.empty) return !1;
          let AP = qP(PP.root);
          if (!AP || 0 == AP.rangeCount) return !0;
          let fP = AP.getRangeAt(0).getClientRects();
          for (let sP = 0; sP < fP.length; sP++) {
            let PP = fP[sP];
            if (PP.left <= JP.clientX && PP.right >= JP.clientX && PP.top <= JP.clientY && PP.bottom >= JP.clientY) return !0
          }
          return !1
        }(PP, JP) || 1 != YA(JP)) && null
      }
      start(PP) {
        !1 === this.dragging && this.select(PP)
      }
      move(PP) {
        if (0 == PP.buttons) return this.destroy();
        if (this.dragging || null == this.dragging && (JP = this.startEvent, RP = PP, Math.max(Math.abs(JP.clientX - RP.clientX), Math.abs(JP.clientY - RP.clientY)) < 10)) return;
        var JP, RP;
        this.select(this.lastEvent = PP);
        let AP = 0,
          fP = 0,
          sP = 0,
          SP = 0,
          GP = this.view.win.innerWidth,
          lP = this.view.win.innerHeight;
        this.scrollParents.x && ({
          left: sP,
          right: GP
        } = this.scrollParents.x.getBoundingClientRect()), this.scrollParents.y && ({
          top: SP,
          bottom: lP
        } = this.scrollParents.y.getBoundingClientRect());
        let wP = GR(this.view);
        PP.clientX - wP.left <= sP + 6 ? AP = -yA(sP - PP.clientX) : PP.clientX + wP.right >= GP - 6 && (AP = yA(PP.clientX - GP)), PP.clientY - wP.top <= SP + 6 ? fP = -yA(SP - PP.clientY) : PP.clientY + wP.bottom >= lP - 6 && (fP = yA(PP.clientY - lP)), this.setScrollSpeed(AP, fP)
      }
      up(PP) {
        null == this.dragging && this.select(this.lastEvent), this.dragging || PP.preventDefault(), this.destroy()
      }
      destroy() {
        this.setScrollSpeed(0, 0);
        let PP = this.view.contentDOM.ownerDocument;
        PP.removeEventListener("mousemove", this.move), PP.removeEventListener("mouseup", this.up), this.view.inputState.mouseSelection = this.view.inputState.draggedContent = null
      }
      setScrollSpeed(PP, JP) {
        this.scrollSpeed = {
          x: PP,
          y: JP
        }, PP || JP ? this.scrolling < 0 && (this.scrolling = setInterval((() => this.scroll()), 50)) : this.scrolling > -1 && (clearInterval(this.scrolling), this.scrolling = -1)
      }
      scroll() {
        let {
          x: PP,
          y: JP
        } = this.scrollSpeed;
        PP && this.scrollParents.x && (this.scrollParents.x.scrollLeft += PP, PP = 0), JP && this.scrollParents.y && (this.scrollParents.y.scrollTop += JP, JP = 0), (PP || JP) && this.view.win.scrollBy(PP, JP), !1 === this.dragging && this.select(this.lastEvent)
      }
      select(PP) {
        let {
          view: JP
        } = this, RP = CR(this.atoms, this.style.get(PP, this.extend, this.multiple));
        !this.mustSelect && RP.eq(JP.state.selection, !1 === this.dragging) || this.view.dispatch({
          selection: RP,
          userEvent: "select.pointer"
        }), this.mustSelect = !1
      }
      update(PP) {
        PP.transactions.some((PP => PP.isUserEvent("input.type"))) ? this.destroy() : this.style.update(PP) && setTimeout((() => this.select(this.lastEvent)), 20)
      }
    }
    const pA = Object.create(null),
      xA = Object.create(null),
      LA = TP.ie && TP.ie_version < 15 || TP.ios && TP.webkit_version < 604;

    function HA(PP, JP, RP) {
      for (let AP of PP.facet(JP)) RP = AP(RP, PP);
      return RP
    }

    function ZA(PP, JP) {
      JP = HA(PP.state, FJ, JP);
      let RP, {
          state: fP
        } = PP,
        sP = 1,
        SP = fP.toText(JP),
        GP = SP.lines == fP.selection.Dp.length;
      if (null != WA && fP.selection.Dp.every((PP => PP.empty)) && WA == SP.toString()) {
        let PP = -1;
        RP = fP.changeByRange((RP => {
          let lP = fP.doc.lineAt(RP.from);
          if (lP.from == PP) return {
            range: RP
          };
          PP = lP.from;
          let wP = fP.toText((GP ? SP.line(sP++).text : JP) + fP.lineBreak);
          return {
            changes: {
              from: lP.from,
              insert: wP
            },
            range: AP.g.cursor(RP.from + wP.length)
          }
        }))
      } else RP = GP ? fP.changeByRange((PP => {
        let JP = SP.line(sP++);
        return {
          changes: {
            from: PP.from,
            to: PP.to,
            insert: JP.text
          },
          range: AP.g.cursor(PP.from + JP.length)
        }
      })) : fP.replaceSelection(SP);
      PP.dispatch(RP, {
        userEvent: "input.paste",
        scrollIntoView: !0
      })
    }

    function nA(PP, JP, RP, fP) {
      if (1 == fP) return AP.g.cursor(JP, RP);
      if (2 == fP) return function(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          fP = PP.charCategorizer(JP),
          sP = PP.doc.lineAt(JP),
          SP = JP - sP.from;
        if (0 == sP.length) return AP.g.cursor(JP);
        0 == SP ? RP = 1 : SP == sP.length && (RP = -1);
        let GP = SP,
          lP = SP;
        RP < 0 ? GP = (0, AP.Y)(sP.text, SP, !1) : lP = (0, AP.Y)(sP.text, SP);
        let wP = fP(sP.text.slice(GP, lP));
        for (; GP > 0;) {
          let PP = (0, AP.Y)(sP.text, GP, !1);
          if (fP(sP.text.slice(PP, GP)) != wP) break;
          GP = PP
        }
        for (; lP < sP.length;) {
          let PP = (0, AP.Y)(sP.text, lP);
          if (fP(sP.text.slice(lP, PP)) != wP) break;
          lP = PP
        }
        return AP.g.range(GP + sP.from, lP + sP.from)
      }(PP.state, JP, RP);
      {
        let fP = PP.docView.lineAt(JP, RP),
          sP = PP.state.doc.lineAt(fP ? fP.posAtEnd : JP),
          SP = fP ? fP.posAtStart : sP.from,
          GP = fP ? fP.posAtEnd : sP.to;
        return GP < PP.state.doc.length && GP == sP.to && GP++, AP.g.range(SP, GP)
      }
    }
    xA.scroll = PP => {
      PP.inputState.lastScrollTop = PP.scrollDOM.scrollTop, PP.inputState.lastScrollLeft = PP.scrollDOM.scrollLeft
    }, xA.wheel = xA.mousewheel = PP => {
      PP.inputState.lastWheelEvent = Date.now()
    }, pA.keydown = (PP, JP) => (PP.inputState.setSelectionOrigin("select"), 27 == JP.keyCode && 0 != PP.inputState.tabFocusMode && (PP.inputState.tabFocusMode = Date.now() + 2e3), !1), xA.touchstart = (PP, JP) => {
      let RP = PP.inputState,
        AP = JP.targetTouches[0];
      RP.lastTouchTime = Date.now(), AP && (RP.lastTouchX = AP.clientX, RP.lastTouchY = AP.clientY), RP.setSelectionOrigin("select.pointer")
    }, xA.touchmove = PP => {
      PP.inputState.setSelectionOrigin("select.pointer")
    }, pA.mousedown = (PP, JP) => {
      if (PP.observer.flush(), PP.inputState.lastTouchTime > Date.now() - 2e3) return !1;
      let RP = null;
      for (let AP of PP.state.facet(rJ))
        if (RP = AP(PP, JP), RP) break;
      if (RP || 0 != JP.button || (RP = function(PP, JP) {
          let RP = PP.posAndSideAtCoords({
              x: JP.clientX,
              y: JP.clientY
            }, !1),
            fP = YA(JP),
            sP = PP.state.selection;
          return {
            update(PP) {
              PP.docChanged && (RP.pos = PP.changes.mapPos(RP.pos), sP = sP.map(PP.changes))
            },
            get(JP, SP, GP) {
              let lP, wP = PP.posAndSideAtCoords({
                  x: JP.clientX,
                  y: JP.clientY
                }, !1),
                IP = nA(PP, wP.pos, wP.assoc, fP);
              if (RP.pos != wP.pos && !SP) {
                let JP = nA(PP, RP.pos, RP.assoc, fP),
                  sP = Math.min(JP.from, IP.from),
                  SP = Math.max(JP.to, IP.to);
                IP = sP < IP.from ? AP.g.range(sP, SP, IP.assoc) : AP.g.range(SP, sP, IP.assoc)
              }
              return SP ? sP.replaceRange(sP.main.extend(IP.from, IP.to, IP.assoc)) : GP && 1 == fP && sP.Dp.length > 1 && (lP = function(PP, JP) {
                for (let RP = 0; RP < PP.Dp.length; RP++) {
                  let {
                    from: fP,
                    to: sP
                  } = PP.Dp[RP];
                  if (fP <= JP && sP >= JP) return AP.g.create(PP.Dp.slice(0, RP).concat(PP.Dp.slice(RP + 1)), PP.mainIndex == RP ? 0 : PP.mainIndex - (PP.mainIndex > RP ? 1 : 0))
                }
                return null
              }(sP, wP.pos)) ? lP : GP ? sP.addRange(IP) : AP.g.create([IP])
            }
          }
        }(PP, JP)), RP) {
        let AP = !PP.hasFocus;
        PP.inputState.startMouseSelection(new zA(PP, JP, RP, AP)), AP && PP.observer.ignore((() => {
          RJ(PP.contentDOM);
          let JP = PP.root.activeElement;
          JP && !JP.contains(PP.contentDOM) && JP.blur()
        }));
        let fP = PP.inputState.mouseSelection;
        if (fP) return fP.start(JP), !1 === fP.dragging
      } else PP.inputState.setSelectionOrigin("select.pointer");
      return !1
    };
    const DA = TP.ie && TP.ie_version <= 11;
    let TA = null,
      hA = 0,
      aA = 0;

    function YA(PP) {
      if (!DA) return PP.detail;
      let JP = TA,
        RP = aA;
      return TA = PP, aA = Date.now(), hA = !JP || RP > Date.now() - 400 && Math.abs(JP.clientX - PP.clientX) < 2 && Math.abs(JP.clientY - PP.clientY) < 2 ? (hA + 1) % 3 : 1
    }

    function iA(PP, JP, RP, AP) {
      if (!(RP = HA(PP.state, FJ, RP))) return;
      let fP = PP.posAtCoords({
          x: JP.clientX,
          y: JP.clientY
        }, !1),
        {
          draggedContent: sP
        } = PP.inputState,
        SP = AP && sP && function(PP, JP) {
          let RP = PP.state.facet(OJ);
          return RP.length ? RP[0](JP) : TP.mac ? !JP.altKey : !JP.ctrlKey
        }(PP, JP) ? {
          from: sP.from,
          to: sP.to
        } : null,
        GP = {
          from: fP,
          insert: RP
        },
        lP = PP.state.changes(SP ? [SP, GP] : GP);
      PP.focus(), PP.dispatch({
        changes: lP,
        selection: {
          anchor: lP.mapPos(fP, -1),
          head: lP.mapPos(fP, 1)
        },
        userEvent: SP ? "move.drop" : "input.drop"
      }), PP.inputState.draggedContent = null
    }
    pA.dragstart = (PP, JP) => {
      let {
        selection: {
          main: RP
        }
      } = PP.state;
      if (JP.target.draggable) {
        let fP = PP.docView.tile.nearest(JP.target);
        if (fP && fP.isWidget()) {
          let PP = fP.posAtStart,
            JP = PP + fP.length;
          (PP >= RP.to || JP <= RP.from) && (RP = AP.g.range(PP, JP))
        }
      }
      let {
        inputState: fP
      } = PP;
      return fP.mouseSelection && (fP.mouseSelection.dragging = !0), fP.draggedContent = RP, JP.dataTransfer && (JP.dataTransfer.setData("Text", HA(PP.state, kJ, PP.state.sliceDoc(RP.from, RP.to))), JP.dataTransfer.effectAllowed = "copyMove"), !1
    }, pA.dragend = PP => (PP.inputState.draggedContent = null, !1), pA.drop = (PP, JP) => {
      if (!JP.dataTransfer) return !1;
      if (PP.state.readOnly) return !0;
      let RP = JP.dataTransfer.files;
      if (RP && RP.length) {
        let AP = Array(RP.length),
          fP = 0,
          sP = () => {
            ++fP == RP.length && iA(PP, JP, AP.filter((PP => null != PP)).join(PP.state.lineBreak), !1)
          };
        for (let PP = 0; PP < RP.length; PP++) {
          let JP = new FileReader;
          JP.onerror = sP, JP.onload = () => {
            /[\x00-\x08\x0e-\x1f]{2}/.test(JP.result) || (AP[PP] = JP.result), sP()
          }, JP.readAsText(RP[PP])
        }
        return !0
      } {
        let RP = JP.dataTransfer.getData("Text");
        if (RP) return iA(PP, JP, RP, !0), !0
      }
      return !1
    }, pA.paste = (PP, JP) => {
      if (PP.state.readOnly) return !0;
      PP.observer.flush();
      let RP = LA ? null : JP.clipboardData;
      return RP ? (ZA(PP, RP.getData("text/plain") || RP.getData("text/uri-list")), !0) : (function(PP) {
        let JP = PP.dom.parentNode;
        if (!JP) return;
        let RP = JP.appendChild(document.createElement("textarea"));
        RP.style.cssText = "position: fixed; left: -10000px; top: 10px", RP.focus(), setTimeout((() => {
          PP.focus(), RP.remove(), ZA(PP, RP.value)
        }), 50)
      }(PP), !1)
    };
    let WA = null;
    pA.copy = pA.cut = (PP, JP) => {
      if (!dP(PP.contentDOM, PP.observer.selectionRange)) return !1;
      let {
        text: RP,
        Dp: AP,
        linewise: fP
      } = function(PP) {
        let JP = [],
          RP = [],
          AP = !1;
        for (let fP of PP.selection.Dp) fP.empty || (JP.push(PP.sliceDoc(fP.from, fP.to)), RP.push(fP));
        if (!JP.length) {
          let fP = -1;
          for (let {
              from: AP
            }
            of PP.selection.Dp) {
            let sP = PP.doc.lineAt(AP);
            sP.number > fP && (JP.push(sP.text), RP.push({
              from: sP.from,
              to: Math.min(PP.doc.length, sP.to + 1)
            })), fP = sP.number
          }
          AP = !0
        }
        return {
          text: HA(PP, kJ, JP.join(PP.lineBreak)),
          Dp: RP,
          linewise: AP
        }
      }(PP.state);
      if (!RP && !fP) return !1;
      WA = fP ? RP : null, "cut" != JP.type || PP.state.readOnly || PP.dispatch({
        changes: AP,
        scrollIntoView: !0,
        userEvent: "delete.cut"
      });
      let sP = LA ? null : JP.clipboardData;
      return sP ? (sP.clearData(), sP.setData("text/plain", RP), !0) : (function(PP, JP) {
        let RP = PP.dom.parentNode;
        if (!RP) return;
        let AP = RP.appendChild(document.createElement("textarea"));
        AP.style.cssText = "position: fixed; left: -10000px; top: 10px", AP.value = JP, AP.focus(), AP.selectionEnd = JP.length, AP.selectionStart = 0, setTimeout((() => {
          AP.remove(), PP.focus()
        }), 50)
      }(PP, RP), !1)
    };
    const mA = AP.b.define();

    function OA(PP, JP) {
      let RP = [];
      for (let AP of PP.facet(cJ)) {
        let fP = AP(PP, JP);
        fP && RP.push(fP)
      }
      return RP.length ? PP.update({
        effects: RP,
        annotations: mA.of(!0)
      }) : null
    }

    function rA(PP) {
      setTimeout((() => {
        let JP = PP.hasFocus;
        if (JP != PP.inputState.notifiedFocused) {
          let RP = OA(PP.state, JP);
          RP ? PP.dispatch(RP) : PP.update([])
        }
      }), 10)
    }
    xA.focus = PP => {
      PP.inputState.lastFocusTime = Date.now(), PP.scrollDOM.scrollTop || !PP.inputState.lastScrollTop && !PP.inputState.lastScrollLeft || (PP.scrollDOM.scrollTop = PP.inputState.lastScrollTop, PP.scrollDOM.scrollLeft = PP.inputState.lastScrollLeft), rA(PP)
    }, xA.blur = PP => {
      PP.observer.clearSelectionRange(), rA(PP)
    }, xA.compositionstart = xA.compositionupdate = PP => {
      PP.observer.editContext || (null == PP.inputState.compositionFirstChange && (PP.inputState.compositionFirstChange = !0), PP.inputState.composing < 0 && (PP.inputState.composing = 0))
    }, xA.compositionend = PP => {
      PP.observer.editContext || (PP.inputState.composing = -1, PP.inputState.compositionEndedAt = Date.now(), PP.inputState.compositionPendingKey = !0, PP.inputState.compositionPendingChange = PP.observer.pendingRecords().length > 0, PP.inputState.compositionFirstChange = null, TP.chrome && TP.android ? PP.observer.flushSoon() : PP.inputState.compositionPendingChange ? Promise.resolve().then((() => PP.observer.flush())) : setTimeout((() => {
        PP.inputState.composing < 0 && PP.docView.hasComposition && PP.update([])
      }), 50))
    }, xA.contextmenu = PP => {
      PP.inputState.lastContextMenu = Date.now()
    }, pA.beforeinput = (PP, JP) => {
      var RP, AP;
      if ("insertText" != JP.inputType && "insertCompositionText" != JP.inputType || (PP.inputState.insertingText = JP.data, PP.inputState.insertingTextAt = Date.now()), "insertReplacementText" == JP.inputType && PP.observer.editContext) {
        let AP = null === (RP = JP.dataTransfer) || void 0 === RP ? void 0 : RP.getData("text/plain"),
          fP = JP.getTargetRanges();
        if (AP && fP.length) {
          let JP = fP[0],
            RP = PP.posAtDOM(JP.startContainer, JP.startOffset),
            sP = PP.posAtDOM(JP.endContainer, JP.endOffset);
          return sA(PP, {
            from: RP,
            to: sP,
            insert: PP.state.toText(AP)
          }, null), !0
        }
      }
      let fP;
      if (TP.chrome && TP.android && (fP = gA.find((PP => PP.inputType == JP.inputType))) && (PP.observer.delayAndroidKey(fP.key, fP.keyCode), "Backspace" == fP.key || "Delete" == fP.key)) {
        let JP = (null === (AP = window.visualViewport) || void 0 === AP ? void 0 : AP.height) || 0;
        setTimeout((() => {
          var RP;
          ((null === (RP = window.visualViewport) || void 0 === RP ? void 0 : RP.height) || 0) > JP + 10 && PP.hasFocus && (PP.contentDOM.blur(), PP.focus())
        }), 100)
      }
      return TP.ios && "deleteContentForward" == JP.inputType && PP.observer.flushSoon(), TP.safari && "insertText" == JP.inputType && PP.inputState.composing >= 0 && setTimeout((() => xA.compositionend(PP, JP)), 20), !1
    };
    const XA = new Set;
    const oA = ["pre-wrap", "normal", "pre-line", "break-spaces"];
    let NA = !1;

    function cA() {
      NA = !1
    }
    class FA {
      constructor(PP) {
        this.lineWrapping = PP, this.doc = AP.J.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
      }
      heightForGap(PP, JP) {
        let RP = this.doc.lineAt(JP).number - this.doc.lineAt(PP).number + 1;
        return this.lineWrapping && (RP += Math.max(0, Math.ceil((JP - PP - RP * this.lineLength * .5) / this.lineLength))), this.lineHeight * RP
      }
      heightForLine(PP) {
        if (!this.lineWrapping) return this.lineHeight;
        return (1 + Math.max(0, Math.ceil((PP - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight
      }
      setDoc(PP) {
        return this.doc = PP, this
      }
      mustRefreshForWrapping(PP) {
        return oA.indexOf(PP) > -1 != this.lineWrapping
      }
      mustRefreshForHeights(PP) {
        let JP = !1;
        for (let RP = 0; RP < PP.length; RP++) {
          let AP = PP[RP];
          AP < 0 ? RP++ : this.heightSamples[Math.floor(10 * AP)] || (JP = !0, this.heightSamples[Math.floor(10 * AP)] = !0)
        }
        return JP
      }
      refresh(PP, JP, RP, AP, fP, sP) {
        let SP = oA.indexOf(PP) > -1,
          GP = Math.abs(JP - this.lineHeight) > .3 || this.lineWrapping != SP || Math.abs(RP - this.charWidth) > .1;
        if (this.lineWrapping = SP, this.lineHeight = JP, this.charWidth = RP, this.textHeight = AP, this.lineLength = fP, GP) {
          this.heightSamples = {};
          for (let PP = 0; PP < sP.length; PP++) {
            let JP = sP[PP];
            JP < 0 ? PP++ : this.heightSamples[Math.floor(10 * JP)] = !0
          }
        }
        return GP
      }
    }
    class kA {
      constructor(PP, JP) {
        this.from = PP, this.heights = JP, this.index = 0
      }
      get more() {
        return this.index < this.heights.length
      }
    }
    class qA {
      constructor(PP, JP, RP, AP, fP) {
        this.from = PP, this.length = JP, this.top = RP, this.height = AP, this._content = fP
      }
      get type() {
        return "number" == typeof this._content ? OP.Text : Array.isArray(this._content) ? this._content : this._content.type
      }
      get to() {
        return this.from + this.length
      }
      get bottom() {
        return this.top + this.height
      }
      get widget() {
        return this._content instanceof NP ? this._content.widget : null
      }
      get widgetLineBreaks() {
        return "number" == typeof this._content ? this._content : 0
      }
      join(PP) {
        let JP = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(PP._content) ? PP._content : [PP]);
        return new qA(this.from, this.length + PP.length, this.top, this.height + PP.height, JP)
      }
    }
    var eA = function(PP) {
      return PP[PP.ByPos = 0] = "ByPos", PP[PP.ByHeight = 1] = "ByHeight", PP[PP.ByPosNoHeight = 2] = "ByPosNoHeight", PP
    }(eA || (eA = {}));
    const dA = .001;
    class KA {
      constructor(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.length = PP, this.height = JP, this.flags = RP
      }
      get outdated() {
        return (2 & this.flags) > 0
      }
      set outdated(PP) {
        this.flags = (PP ? 2 : 0) | -3 & this.flags
      }
      setHeight(PP) {
        this.height != PP && (Math.abs(this.height - PP) > dA && (NA = !0), this.height = PP)
      }
      replace(PP, JP, RP) {
        return KA.of(RP)
      }
      decomposeLeft(PP, JP) {
        JP.push(this)
      }
      decomposeRight(PP, JP) {
        JP.push(this)
      }
      applyChanges(PP, JP, RP, AP) {
        let fP = this,
          sP = RP.doc;
        for (let SP = AP.length - 1; SP >= 0; SP--) {
          let {
            fromA: GP,
            toA: lP,
            fromB: wP,
            toB: IP
          } = AP[SP], gP = fP.lineAt(GP, eA.ByPosNoHeight, RP.setDoc(JP), 0, 0), jP = gP.to >= lP ? gP : fP.lineAt(lP, eA.ByPosNoHeight, RP, 0, 0);
          for (IP += jP.to - lP, lP = jP.to; SP > 0 && gP.from <= AP[SP - 1].toA;) GP = AP[SP - 1].fromA, wP = AP[SP - 1].fromB, SP--, GP < gP.from && (gP = fP.lineAt(GP, eA.ByPosNoHeight, RP, 0, 0));
          wP += gP.from - GP, GP = gP.from;
          let vP = VA.build(RP.setDoc(sP), PP, wP, IP);
          fP = BA(fP, fP.replace(GP, lP, vP))
        }
        return fP.updateHeight(RP, 0)
      }
      static empty() {
        return new MA(0, 0, 0)
      }
      static of (PP) {
        if (1 == PP.length) return PP[0];
        let JP = 0,
          RP = PP.length,
          AP = 0,
          fP = 0;
        for (;;)
          if (JP == RP)
            if (AP > 2 * fP) {
              let fP = PP[JP - 1];
              fP.break ? PP.splice(--JP, 1, fP.left, null, fP.right) : PP.splice(--JP, 1, fP.left, fP.right), RP += 1 + fP.break, AP -= fP.size
            } else {
              if (!(fP > 2 * AP)) break;
              {
                let JP = PP[RP];
                JP.break ? PP.splice(RP, 1, JP.left, null, JP.right) : PP.splice(RP, 1, JP.left, JP.right), RP += 2 + JP.break, fP -= JP.size
              }
            }
        else if (AP < fP) {
          let RP = PP[JP++];
          RP && (AP += RP.size)
        } else {
          let JP = PP[--RP];
          JP && (fP += JP.size)
        }
        let sP = 0;
        return null == PP[JP - 1] ? (sP = 1, JP--) : null == PP[JP] && (sP = 1, RP++), new tA(KA.of(PP.slice(0, JP)), sP, KA.of(PP.slice(RP)))
      }
    }

    function BA(PP, JP) {
      return PP == JP ? PP : (PP.constructor != JP.constructor && (NA = !0), JP)
    }
    KA.prototype.size = 1;
    const QA = rP.replace({});
    class CA extends KA {
      constructor(PP, JP, RP) {
        super(PP, JP), this.deco = RP, this.spaceAbove = 0
      }
      mainBlock(PP, JP) {
        return new qA(JP, this.length, PP + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0)
      }
      blockAt(PP, JP, RP, AP) {
        return this.spaceAbove && PP < RP + this.spaceAbove ? new qA(AP, 0, RP, this.spaceAbove, QA) : this.mainBlock(RP, AP)
      }
      lineAt(PP, JP, RP, AP, fP) {
        let sP = this.mainBlock(AP, fP);
        return this.spaceAbove ? this.blockAt(0, RP, AP, fP).join(sP) : sP
      }
      forEachLine(PP, JP, RP, AP, fP, sP) {
        PP <= fP + this.length && JP >= fP && sP(this.lineAt(0, eA.ByPos, RP, AP, fP))
      }
      setMeasuredHeight(PP) {
        let JP = PP.heights[PP.index++];
        JP < 0 ? (this.spaceAbove = -JP, JP = PP.heights[PP.index++]) : this.spaceAbove = 0, this.setHeight(JP)
      }
      updateHeight(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          RP = arguments.length > 3 ? arguments[3] : void 0;
        return RP && RP.from <= JP && RP.more && this.setMeasuredHeight(RP), this.outdated = !1, this
      }
      toString() {
        return `block(${this.length})`
      }
    }
    class MA extends CA {
      constructor(PP, JP, RP) {
        super(PP, JP, null), this.collapsed = 0, this.widgetHeight = 0, this.breaks = 0, this.spaceAbove = RP
      }
      mainBlock(PP, JP) {
        return new qA(JP, this.length, PP + this.spaceAbove, this.height - this.spaceAbove, this.breaks)
      }
      replace(PP, JP, RP) {
        let AP = RP[0];
        return 1 == RP.length && (AP instanceof MA || AP instanceof UA && 4 & AP.flags) && Math.abs(this.length - AP.length) < 10 ? (AP instanceof UA ? AP = new MA(AP.length, this.height, this.spaceAbove) : AP.height = this.height, this.outdated || (AP.outdated = !1), AP) : KA.of(RP)
      }
      updateHeight(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          AP = arguments.length > 3 ? arguments[3] : void 0;
        return AP && AP.from <= JP && AP.more ? this.setMeasuredHeight(AP) : (RP || this.outdated) && (this.spaceAbove = 0, this.setHeight(Math.max(this.widgetHeight, PP.heightForLine(this.length - this.collapsed)) + this.breaks * PP.lineHeight)), this.outdated = !1, this
      }
      toString() {
        return `line(${this.length}${this.collapsed?-this.collapsed:""}${this.widgetHeight?":"+this.widgetHeight:""})`
      }
    }
    class UA extends KA {
      constructor(PP) {
        super(PP, 0)
      }
      heightMetrics(PP, JP) {
        let RP, AP = PP.doc.lineAt(JP).number,
          fP = PP.doc.lineAt(JP + this.length).number,
          sP = fP - AP + 1,
          SP = 0;
        if (PP.lineWrapping) {
          let JP = Math.min(this.height, PP.lineHeight * sP);
          RP = JP / sP, this.length > sP + 1 && (SP = (this.height - JP) / (this.length - sP - 1))
        } else RP = this.height / sP;
        return {
          firstLine: AP,
          lastLine: fP,
          perLine: RP,
          perChar: SP
        }
      }
      blockAt(PP, JP, RP, AP) {
        let {
          firstLine: fP,
          lastLine: sP,
          perLine: SP,
          perChar: GP
        } = this.heightMetrics(JP, AP);
        if (JP.lineWrapping) {
          let fP = AP + (PP < JP.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (PP - RP) / this.height)) * this.length)),
            sP = JP.doc.lineAt(fP),
            lP = SP + sP.length * GP,
            wP = Math.max(RP, PP - lP / 2);
          return new qA(sP.from, sP.length, wP, lP, 0)
        } {
          let AP = Math.max(0, Math.min(sP - fP, Math.floor((PP - RP) / SP))),
            {
              from: GP,
              length: lP
            } = JP.doc.line(fP + AP);
          return new qA(GP, lP, RP + SP * AP, SP, 0)
        }
      }
      lineAt(PP, JP, RP, AP, fP) {
        if (JP == eA.ByHeight) return this.blockAt(PP, RP, AP, fP);
        if (JP == eA.ByPosNoHeight) {
          let {
            from: JP,
            to: AP
          } = RP.doc.lineAt(PP);
          return new qA(JP, AP - JP, 0, 0, 0)
        }
        let {
          firstLine: sP,
          perLine: SP,
          perChar: GP
        } = this.heightMetrics(RP, fP), lP = RP.doc.lineAt(PP), wP = SP + lP.length * GP, IP = lP.number - sP, gP = AP + SP * IP + GP * (lP.from - fP - IP);
        return new qA(lP.from, lP.length, Math.max(AP, Math.min(gP, AP + this.height - wP)), wP, 0)
      }
      forEachLine(PP, JP, RP, AP, fP, sP) {
        PP = Math.max(PP, fP), JP = Math.min(JP, fP + this.length);
        let {
          firstLine: SP,
          perLine: GP,
          perChar: lP
        } = this.heightMetrics(RP, fP);
        for (let wP = PP, IP = AP; wP <= JP;) {
          let JP = RP.doc.lineAt(wP);
          if (wP == PP) {
            let RP = JP.number - SP;
            IP += GP * RP + lP * (PP - fP - RP)
          }
          let AP = GP + lP * JP.length;
          sP(new qA(JP.from, JP.length, IP, AP, 0)), IP += AP, wP = JP.to + 1
        }
      }
      replace(PP, JP, RP) {
        let AP = this.length - JP;
        if (AP > 0) {
          let PP = RP[RP.length - 1];
          PP instanceof UA ? RP[RP.length - 1] = new UA(PP.length + AP) : RP.push(null, new UA(AP - 1))
        }
        if (PP > 0) {
          let JP = RP[0];
          JP instanceof UA ? RP[0] = new UA(PP + JP.length) : RP.unshift(new UA(PP - 1), null)
        }
        return KA.of(RP)
      }
      decomposeLeft(PP, JP) {
        JP.push(new UA(PP - 1), null)
      }
      decomposeRight(PP, JP) {
        JP.push(null, new UA(this.length - PP - 1))
      }
      updateHeight(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          AP = arguments.length > 3 ? arguments[3] : void 0,
          fP = JP + this.length;
        if (AP && AP.from <= JP + this.length && AP.more) {
          let RP = [],
            sP = Math.max(JP, AP.from),
            SP = -1;
          for (AP.from > JP && RP.push(new UA(AP.from - JP - 1).updateHeight(PP, JP)); sP <= fP && AP.more;) {
            let JP = PP.doc.lineAt(sP).length;
            RP.length && RP.push(null);
            let fP = AP.heights[AP.index++],
              GP = 0;
            fP < 0 && (GP = -fP, fP = AP.heights[AP.index++]), -1 == SP ? SP = fP : Math.abs(fP - SP) >= dA && (SP = -2);
            let lP = new MA(JP, fP, GP);
            lP.outdated = !1, RP.push(lP), sP += JP + 1
          }
          sP <= fP && RP.push(null, new UA(fP - sP).updateHeight(PP, sP));
          let GP = KA.of(RP);
          return (SP < 0 || Math.abs(GP.height - this.height) >= dA || Math.abs(SP - this.heightMetrics(PP, JP).perLine) >= dA) && (NA = !0), BA(this, GP)
        }
        return (RP || this.outdated) && (this.setHeight(PP.heightForGap(JP, JP + this.length)), this.outdated = !1), this
      }
      toString() {
        return `gap(${this.length})`
      }
    }
    class tA extends KA {
      constructor(PP, JP, RP) {
        super(PP.length + JP + RP.length, PP.height + RP.height, JP | (PP.outdated || RP.outdated ? 2 : 0)), this.left = PP, this.right = RP, this.size = PP.size + RP.size
      }
      get break() {
        return 1 & this.flags
      }
      blockAt(PP, JP, RP, AP) {
        let fP = RP + this.left.height;
        return PP < fP ? this.left.blockAt(PP, JP, RP, AP) : this.right.blockAt(PP, JP, fP, AP + this.left.length + this.break)
      }
      lineAt(PP, JP, RP, AP, fP) {
        let sP = AP + this.left.height,
          SP = fP + this.left.length + this.break,
          GP = JP == eA.ByHeight ? PP < sP : PP < SP,
          lP = GP ? this.left.lineAt(PP, JP, RP, AP, fP) : this.right.lineAt(PP, JP, RP, sP, SP);
        if (this.break || (GP ? lP.to < SP : lP.from > SP)) return lP;
        let wP = JP == eA.ByPosNoHeight ? eA.ByPosNoHeight : eA.ByPos;
        return GP ? lP.join(this.right.lineAt(SP, wP, RP, sP, SP)) : this.left.lineAt(SP, wP, RP, AP, fP).join(lP)
      }
      forEachLine(PP, JP, RP, AP, fP, sP) {
        let SP = AP + this.left.height,
          GP = fP + this.left.length + this.break;
        if (this.break) PP < GP && this.left.forEachLine(PP, JP, RP, AP, fP, sP), JP >= GP && this.right.forEachLine(PP, JP, RP, SP, GP, sP);
        else {
          let lP = this.lineAt(GP, eA.ByPos, RP, AP, fP);
          PP < lP.from && this.left.forEachLine(PP, lP.from - 1, RP, AP, fP, sP), lP.to >= PP && lP.from <= JP && sP(lP), JP > lP.to && this.right.forEachLine(lP.to + 1, JP, RP, SP, GP, sP)
        }
      }
      replace(PP, JP, RP) {
        let AP = this.left.length + this.break;
        if (JP < AP) return this.balanced(this.left.replace(PP, JP, RP), this.right);
        if (PP > this.left.length) return this.balanced(this.left, this.right.replace(PP - AP, JP - AP, RP));
        let fP = [];
        PP > 0 && this.decomposeLeft(PP, fP);
        let sP = fP.length;
        for (let SP of RP) fP.push(SP);
        if (PP > 0 && bA(fP, sP - 1), JP < this.length) {
          let PP = fP.length;
          this.decomposeRight(JP, fP), bA(fP, PP)
        }
        return KA.of(fP)
      }
      decomposeLeft(PP, JP) {
        let RP = this.left.length;
        if (PP <= RP) return this.left.decomposeLeft(PP, JP);
        JP.push(this.left), this.break && (RP++, PP >= RP && JP.push(null)), PP > RP && this.right.decomposeLeft(PP - RP, JP)
      }
      decomposeRight(PP, JP) {
        let RP = this.left.length,
          AP = RP + this.break;
        if (PP >= AP) return this.right.decomposeRight(PP - AP, JP);
        PP < RP && this.left.decomposeRight(PP, JP), this.break && PP < AP && JP.push(null), JP.push(this.right)
      }
      balanced(PP, JP) {
        return PP.size > 2 * JP.size || JP.size > 2 * PP.size ? KA.of(this.break ? [PP, null, JP] : [PP, JP]) : (this.left = BA(this.left, PP), this.right = BA(this.right, JP), this.setHeight(PP.height + JP.height), this.outdated = PP.outdated || JP.outdated, this.size = PP.size + JP.size, this.length = PP.length + this.break+JP.length, this)
      }
      updateHeight(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          AP = arguments.length > 3 ? arguments[3] : void 0,
          {
            left: fP,
            right: sP
          } = this,
          SP = JP + fP.length + this.break,
          GP = null;
        return AP && AP.from <= JP + fP.length && AP.more ? GP = fP = fP.updateHeight(PP, JP, RP, AP) : fP.updateHeight(PP, JP, RP), AP && AP.from <= SP + sP.length && AP.more ? GP = sP = sP.updateHeight(PP, SP, RP, AP) : sP.updateHeight(PP, SP, RP), GP ? this.balanced(fP, sP) : (this.height = this.left.height + this.right.height, this.outdated = !1, this)
      }
      toString() {
        return this.left + (this.break ? " " : "-") + this.right
      }
    }

    function bA(PP, JP) {
      let RP, AP;
      null == PP[JP] && (RP = PP[JP - 1]) instanceof UA && (AP = PP[JP + 1]) instanceof UA && PP.splice(JP - 1, 3, new UA(RP.length + 1 + AP.length))
    }
    class VA {
      constructor(PP, JP) {
        this.pos = PP, this.oracle = JP, this.nodes = [], this.lineStart = -1, this.lineEnd = -1, this.covering = null, this.writtenTo = PP
      }
      get isCovered() {
        return this.covering && this.nodes[this.nodes.length - 1] == this.covering
      }
      span(PP, JP) {
        if (this.lineStart > -1) {
          let PP = Math.min(JP, this.lineEnd),
            RP = this.nodes[this.nodes.length - 1];
          RP instanceof MA ? RP.length += PP - this.pos : (PP > this.pos || !this.isCovered) && this.nodes.push(new MA(PP - this.pos, -1, 0)), this.writtenTo = PP, JP > PP && (this.nodes.push(null), this.writtenTo++, this.lineStart = -1)
        }
        this.pos = JP
      }
      point(PP, JP, RP) {
        if (PP < JP || RP.heightRelevant) {
          let AP = RP.widget ? RP.widget.estimatedHeight : 0,
            fP = RP.widget ? RP.widget.lineBreaks : 0;
          AP < 0 && (AP = this.oracle.lineHeight);
          let sP = JP - PP;
          RP.block ? this.QfP(new CA(sP, AP, RP)) : (sP || fP || AP >= 5) && this.addLineDeco(AP, fP, sP)
        } else JP > PP && this.span(PP, JP);
        this.lineEnd > -1 && this.lineEnd < this.pos && (this.lineEnd = this.oracle.doc.lineAt(this.pos).to)
      }
      enterLine() {
        if (this.lineStart > -1) return;
        let {
          from: PP,
          to: JP
        } = this.oracle.doc.lineAt(this.pos);
        this.lineStart = PP, this.lineEnd = JP, this.writtenTo < PP && ((this.writtenTo < PP - 1 || null == this.nodes[this.nodes.length - 1]) && this.nodes.push(this.blankContent(this.writtenTo, PP - 1)), this.nodes.push(null)), this.pos > PP && this.nodes.push(new MA(this.pos - PP, -1, 0)), this.writtenTo = this.pos
      }
      blankContent(PP, JP) {
        let RP = new UA(JP - PP);
        return this.oracle.doc.lineAt(PP).to == JP && (RP.flags |= 4), RP
      }
      ensureLine() {
        this.enterLine();
        let PP = this.nodes.length ? this.nodes[this.nodes.length - 1] : null;
        if (PP instanceof MA) return PP;
        let JP = new MA(0, -1, 0);
        return this.nodes.push(JP), JP
      }
      QfP(PP) {
        this.enterLine();
        let JP = PP.deco;
        JP && JP.startSide > 0 && !this.isCovered && this.ensureLine(), this.nodes.push(PP), this.writtenTo = this.pos = this.pos + PP.length, JP && JP.endSide > 0 && (this.covering = PP)
      }
      addLineDeco(PP, JP, RP) {
        let AP = this.ensureLine();
        AP.length += RP, AP.collapsed += RP, AP.widgetHeight = Math.max(AP.widgetHeight, PP), AP.breaks += JP, this.writtenTo = this.pos = this.pos + RP
      }
      finish(PP) {
        let JP = 0 == this.nodes.length ? null : this.nodes[this.nodes.length - 1];
        !(this.lineStart > -1) || JP instanceof MA || this.isCovered ? (this.writtenTo < this.pos || null == JP) && this.nodes.push(this.blankContent(this.writtenTo, this.pos)) : this.nodes.push(new MA(0, -1, 0));
        let RP = PP;
        for (let AP of this.nodes) AP instanceof MA && AP.updateHeight(this.oracle, RP), RP += AP ? AP.length : 1;
        return this.nodes
      }
      static build(PP, JP, RP, fP) {
        let sP = new VA(RP, PP);
        return AP.z.spans(JP, RP, fP, sP, 0), sP.finish(RP)
      }
    }
    class EA {
      constructor() {
        this.changes = []
      }
      compareRange() {}
      comparePoint(PP, JP, RP, AP) {
        (PP < JP || RP && RP.heightRelevant || AP && AP.heightRelevant) && FP(PP, JP, this.changes, 5)
      }
    }

    function uA(PP, JP) {
      let RP = PP.getBoundingClientRect(),
        AP = PP.ownerDocument,
        fP = AP.defaultView || window,
        sP = Math.max(0, RP.left),
        SP = Math.min(fP.innerWidth, RP.right),
        GP = Math.max(0, RP.top),
        lP = Math.min(fP.innerHeight, RP.bottom);
      for (let wP = PP.parentNode; wP && wP != AP.body;)
        if (1 == wP.nodeType) {
          let JP = wP,
            RP = window.getComputedStyle(JP);
          if ((JP.scrollHeight > JP.clientHeight || JP.scrollWidth > JP.clientWidth) && "visible" != RP.overflow) {
            let RP = JP.getBoundingClientRect();
            sP = Math.max(sP, RP.left), SP = Math.min(SP, RP.right), GP = Math.max(GP, RP.top), lP = Math.min(wP == PP.parentNode ? fP.innerHeight : lP, RP.bottom)
          }
          wP = "absolute" == RP.position || "fixed" == RP.position ? JP.offsetParent : JP.parentNode
        } else {
          if (11 != wP.nodeType) break;
          wP = wP.host
        } return {
        left: sP - RP.left,
        right: Math.max(sP, SP) - RP.left,
        top: GP - (RP.top + JP),
        bottom: Math.max(GP, lP) - (RP.top + JP)
      }
    }

    function Pf(PP, JP) {
      let RP = PP.getBoundingClientRect();
      return {
        left: 0,
        right: RP.right - RP.left,
        top: JP,
        bottom: RP.bottom - (RP.top + JP)
      }
    }
    class Jf {
      constructor(PP, JP, RP, AP) {
        this.from = PP, this.to = JP, this.size = RP, this.displaySize = AP
      }
      static same(PP, JP) {
        if (PP.length != JP.length) return !1;
        for (let RP = 0; RP < PP.length; RP++) {
          let AP = PP[RP],
            fP = JP[RP];
          if (AP.from != fP.from || AP.to != fP.to || AP.size != fP.size) return !1
        }
        return !0
      }
      draw(PP, JP) {
        return rP.replace({
          widget: new Rf(this.displaySize * (JP ? PP.scaleY : PP.scaleX), JP)
        }).range(this.from, this.to)
      }
    }
    class Rf extends mP {
      constructor(PP, JP) {
        super(), this.size = PP, this.vertical = JP
      }
      eq(PP) {
        return PP.size == this.size && PP.vertical == this.vertical
      }
      toDOM() {
        let PP = document.createElement("div");
        return this.vertical ? PP.style.height = this.size + "px" : (PP.style.width = this.size + "px", PP.style.height = "2px", PP.style.display = "inline-block"), PP
      }
      get estimatedHeight() {
        return this.vertical ? this.size : -1
      }
    }
    class Af {
      constructor(PP, JP) {
        this.view = PP, this.state = JP, this.pixelViewport = {
          left: 0,
          right: window.innerWidth,
          top: 0,
          bottom: 0
        }, this.inView = !0, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scaleX = 1, this.scaleY = 1, this.scrollOffset = 0, this.scrolledToBottom = !1, this.scrollAnchorPos = 0, this.scrollAnchorHeight = -1, this.scaler = Gf, this.scrollTarget = null, this.printing = !1, this.mustMeasureContent = !0, this.defaultTextDirection = wJ.LTR, this.vAP = [], this.mustEnforceCursorAssoc = !1;
        let RP = JP.facet(uJ).some((PP => "function" != typeof PP && "cm-lineWrapping" == PP.class));
        this.heightOracle = new FA(RP), this.stateDeco = lf(JP), this.heightMap = KA.empty().applyChanges(this.stateDeco, AP.J.empty, this.heightOracle.setDoc(JP.doc), [new wR(0, 0, 0, JP.doc.length)]);
        for (let AP = 0; AP < 2 && (this.viewport = this.getViewport(0, null), this.updateForViewport()); AP++);
        this.updateViewportLines(), this.lineGaps = this.ensureLineGaps([]), this.lineGapDeco = rP.set(this.lineGaps.map((PP => PP.draw(this, !1)))), this.scrollParent = PP.scrollDOM, this.computeVisibleRanges()
      }
      updateForViewport() {
        let PP = [this.viewport],
          {
            main: JP
          } = this.state.selection;
        for (let RP = 0; RP <= 1; RP++) {
          let AP = RP ? JP.head : JP.anchor;
          if (!PP.some((PP => {
              let {
                from: JP,
                to: RP
              } = PP;
              return AP >= JP && AP <= RP
            }))) {
            let {
              from: JP,
              to: RP
            } = this.lineBlockAt(AP);
            PP.push(new ff(JP, RP))
          }
        }
        return this.viewports = PP.sort(((PP, JP) => PP.from - JP.from)), this.updateScaler()
      }
      updateScaler() {
        let PP = this.scaler;
        return this.scaler = this.heightMap.height <= 7e6 ? Gf : new wf(this.heightOracle, this.heightMap, this.viewports), PP.eq(this.scaler) ? 0 : 2
      }
      updateViewportLines() {
        this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (PP => {
          this.viewportLines.push(If(PP, this.scaler))
        }))
      }
      update(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.state = PP.state;
        let RP = this.stateDeco;
        this.stateDeco = lf(this.state);
        let fP = PP.changedRanges,
          sP = wR.extendWithRanges(fP, function(PP, JP, RP) {
            let fP = new EA;
            return AP.z.compare(PP, JP, RP, fP, 0), fP.changes
          }(RP, this.stateDeco, PP ? PP.changes : AP.ChangeSet.empty(this.state.doc.length))),
          SP = this.heightMap.height,
          GP = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollOffset);
        cA(), this.heightMap = this.heightMap.applyChanges(this.stateDeco, PP.startState.doc, this.heightOracle.setDoc(this.state.doc), sP), (this.heightMap.height != SP || NA) && (PP.flags |= 2), GP ? (this.scrollAnchorPos = PP.changes.mapPos(GP.from, -1), this.scrollAnchorHeight = GP.top) : (this.scrollAnchorPos = -1, this.scrollAnchorHeight = SP);
        let lP = sP.length ? this.mapViewport(this.viewport, PP.changes) : this.viewport;
        (JP && (JP.range.head < lP.from || JP.range.head > lP.to) || !this.viewportIsAppropriate(lP)) && (lP = this.getViewport(0, JP));
        let wP = lP.from != this.viewport.from || lP.to != this.viewport.to;
        this.viewport = lP, PP.flags |= this.updateForViewport(), (wP || !PP.changes.empty || 2 & PP.flags) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps, PP.changes))), PP.flags |= this.computeVisibleRanges(PP.changes), JP && (this.scrollTarget = JP), !this.mustEnforceCursorAssoc && (PP.selectionSet || PP.focusChanged) && PP.view.lineWrapping && PP.state.selection.main.empty && PP.state.selection.main.assoc && !PP.state.facet(eJ) && (this.mustEnforceCursorAssoc = !0)
      }
      measure() {
        let {
          view: PP
        } = this, JP = PP.contentDOM, RP = window.getComputedStyle(JP), fP = this.heightOracle, sP = RP.whiteSpace;
        this.defaultTextDirection = "rtl" == RP.direction ? wJ.RTL : wJ.LTR;
        let SP = this.heightOracle.mustRefreshForWrapping(sP) || "refresh" === this.mustMeasureContent,
          GP = JP.getBoundingClientRect(),
          lP = SP || this.mustMeasureContent || this.contentDOMHeight != GP.height;
        this.contentDOMHeight = GP.height, this.mustMeasureContent = !1;
        let wP = 0,
          IP = 0;
        if (GP.width && GP.height) {
          let {
            scaleX: PP,
            scaleY: RP
          } = VP(JP, GP);
          (PP > .005 && Math.abs(this.scaleX - PP) > .005 || RP > .005 && Math.abs(this.scaleY - RP) > .005) && (this.scaleX = PP, this.scaleY = RP, wP |= 16, SP = lP = !0)
        }
        let gP = (parseInt(RP.paddingTop) || 0) * this.scaleY,
          jP = (parseInt(RP.paddingBottom) || 0) * this.scaleY;
        this.paddingTop == gP && this.paddingBottom == jP || (this.paddingTop = gP, this.paddingBottom = jP, wP |= 18), this.editorWidth != PP.scrollDOM.clientWidth && (fP.lineWrapping && (lP = !0), this.editorWidth = PP.scrollDOM.clientWidth, wP |= 16);
        let vP = EP(this.view.contentDOM, !1).y;
        vP != this.scrollParent && (this.scrollParent = vP, this.scrollAnchorHeight = -1, this.scrollOffset = 0);
        let yP = this.getScrollOffset();
        this.scrollOffset != yP && (this.scrollAnchorHeight = -1, this.scrollOffset = yP), this.scrolledToBottom = sJ(this.scrollParent || PP.win);
        let zP = (this.printing ? Pf : uA)(JP, this.paddingTop),
          pP = zP.top - this.pixelViewport.top,
          xP = zP.bottom - this.pixelViewport.bottom;
        this.pixelViewport = zP;
        let LP = this.pixelViewport.bottom > this.pixelViewport.top && this.pixelViewport.right > this.pixelViewport.left;
        if (LP != this.inView && (this.inView = LP, LP && (lP = !0)), !this.inView && !this.scrollTarget && ! function(PP) {
            let JP = PP.getBoundingClientRect(),
              RP = PP.ownerDocument.defaultView || window;
            return JP.left < RP.innerWidth && JP.right > 0 && JP.top < RP.innerHeight && JP.bottom > 0
          }(PP.dom)) return 0;
        let HP = GP.width;
        if (this.contentDOMWidth == HP && this.editorHeight == PP.scrollDOM.clientHeight || (this.contentDOMWidth = GP.width, this.editorHeight = PP.scrollDOM.clientHeight, wP |= 16), lP) {
          let JP = PP.docView.measureVisibleLineHeights(this.viewport);
          if (fP.mustRefreshForHeights(JP) && (SP = !0), SP || fP.lineWrapping && Math.abs(HP - this.contentDOMWidth) > fP.charWidth) {
            let {
              lineHeight: RP,
              charWidth: AP,
              textHeight: GP
            } = PP.docView.measureTextSize();
            SP = RP > 0 && fP.refresh(sP, RP, AP, GP, Math.max(5, HP / AP), JP), SP && (PP.docView.minWidth = 0, wP |= 16)
          }
          pP > 0 && xP > 0 ? IP = Math.max(pP, xP) : pP < 0 && xP < 0 && (IP = Math.min(pP, xP)), cA();
          for (let RP of this.viewports) {
            let sP = RP.from == this.viewport.from ? JP : PP.docView.measureVisibleLineHeights(RP);
            this.heightMap = (SP ? KA.empty().applyChanges(this.stateDeco, AP.J.empty, this.heightOracle, [new wR(0, 0, 0, PP.state.doc.length)]) : this.heightMap).updateHeight(fP, 0, SP, new kA(RP.from, sP))
          }
          NA && (wP |= 2)
        }
        let ZP = !this.viewportIsAppropriate(this.viewport, IP) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
        return ZP && (2 & wP && (wP |= this.updateScaler()), this.viewport = this.getViewport(IP, this.scrollTarget), wP |= this.updateForViewport()), (2 & wP || ZP) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(SP ? [] : this.lineGaps, PP)), wP |= this.computeVisibleRanges(), this.mustEnforceCursorAssoc && (this.mustEnforceCursorAssoc = !1, PP.docView.enforceCursorAssoc()), wP
      }
      get visibleTop() {
        return this.scaler.fromDOM(this.pixelViewport.top)
      }
      get visibleBottom() {
        return this.scaler.fromDOM(this.pixelViewport.bottom)
      }
      getViewport(PP, JP) {
        let RP = .5 - Math.max(-.5, Math.min(.5, PP / 1e3 / 2)),
          AP = this.heightMap,
          fP = this.heightOracle,
          {
            visibleTop: sP,
            visibleBottom: SP
          } = this,
          GP = new ff(AP.lineAt(sP - 1e3 * RP, eA.ByHeight, fP, 0, 0).from, AP.lineAt(SP + 1e3 * (1 - RP), eA.ByHeight, fP, 0, 0).to);
        if (JP) {
          let {
            head: PP
          } = JP.range;
          if (PP < GP.from || PP > GP.to) {
            let RP, sP = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top),
              SP = AP.lineAt(PP, eA.ByPos, fP, 0, 0);
            RP = "center" == JP.y ? (SP.top + SP.bottom) / 2 - sP / 2 : "start" == JP.y || "nearest" == JP.y && PP < GP.from ? SP.top : SP.bottom - sP, GP = new ff(AP.lineAt(RP - 500, eA.ByHeight, fP, 0, 0).from, AP.lineAt(RP + sP + 500, eA.ByHeight, fP, 0, 0).to)
          }
        }
        return GP
      }
      mapViewport(PP, JP) {
        let RP = JP.mapPos(PP.from, -1),
          AP = JP.mapPos(PP.to, 1);
        return new ff(this.heightMap.lineAt(RP, eA.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(AP, eA.ByPos, this.heightOracle, 0, 0).to)
      }
      viewportIsAppropriate(PP) {
        let {
          from: JP,
          to: RP
        } = PP, AP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!this.inView) return !0;
        let {
          top: fP
        } = this.heightMap.lineAt(JP, eA.ByPos, this.heightOracle, 0, 0), {
          bottom: sP
        } = this.heightMap.lineAt(RP, eA.ByPos, this.heightOracle, 0, 0), {
          visibleTop: SP,
          visibleBottom: GP
        } = this;
        return (0 == JP || fP <= SP - Math.max(10, Math.min(-AP, 250))) && (RP == this.state.doc.length || sP >= GP + Math.max(10, Math.min(AP, 250))) && fP > SP - 2e3 && sP < GP + 2e3
      }
      mapLineGaps(PP, JP) {
        if (!PP.length || JP.empty) return PP;
        let RP = [];
        for (let AP of PP) JP.touchesRange(AP.from, AP.to) || RP.push(new Jf(JP.mapPos(AP.from), JP.mapPos(AP.to), AP.size, AP.displaySize));
        return RP
      }
      ensureLineGaps(PP, JP) {
        let RP = this.heightOracle.lineWrapping,
          fP = RP ? 1e4 : 2e3,
          sP = fP >> 1,
          SP = fP << 1;
        if (this.defaultTextDirection != wJ.LTR && !RP) return [];
        let GP = [],
          lP = (fP, SP, wP, IP) => {
            if (SP - fP < sP) return;
            let gP = this.state.selection.main,
              jP = [gP.from];
            gP.empty || jP.push(gP.to);
            for (let PP of jP)
              if (PP > fP && PP < SP) return lP(fP, PP - 10, wP, IP), void lP(PP + 10, SP, wP, IP);
            let vP = function(PP, JP) {
              for (let RP of PP)
                if (JP(RP)) return RP;
              return
            }(PP, (PP => PP.from >= wP.from && PP.to <= wP.to && Math.abs(PP.from - fP) < sP && Math.abs(PP.to - SP) < sP && !jP.some((JP => PP.from < JP && PP.to > JP))));
            if (!vP) {
              if (SP < wP.to && JP && RP && JP.vAP.some((PP => PP.from <= SP && PP.to >= SP))) {
                let PP = JP.moveToLineBoundary(AP.g.cursor(SP), !1, !0).head;
                PP > fP && (SP = PP)
              }
              let PP = this.gapSize(wP, fP, SP, IP);
              vP = new Jf(fP, SP, PP, RP || PP < 2e6 ? PP : 2e6)
            }
            GP.push(vP)
          },
          wP = JP => {
            if (JP.length < SP || JP.type != OP.Text) return;
            let sP = function(PP, JP, RP) {
              let fP = [],
                sP = PP,
                SP = 0;
              AP.z.spans(RP, PP, JP, {
                span() {},
                point(PP, JP) {
                  PP > sP && (fP.push({
                    from: sP,
                    to: PP
                  }), SP += PP - sP), sP = JP
                }
              }, 20), sP < JP && (fP.push({
                from: sP,
                to: JP
              }), SP += JP - sP);
              return {
                total: SP,
                Dp: fP
              }
            }(JP.from, JP.to, this.stateDeco);
            if (sP.total < SP) return;
            let GP, wP, IP = this.scrollTarget ? this.scrollTarget.range.head : null;
            if (RP) {
              let PP, RP, AP = fP / this.heightOracle.lineLength * this.heightOracle.lineHeight;
              if (null != IP) {
                let fP = Sf(sP, IP),
                  SP = ((this.visibleBottom - this.visibleTop) / 2 + AP) / JP.height;
                PP = fP - SP, RP = fP + SP
              } else PP = (this.visibleTop - JP.top - AP) / JP.height, RP = (this.visibleBottom - JP.top + AP) / JP.height;
              GP = sf(sP, PP), wP = sf(sP, RP)
            } else {
              let RP = sP.total * this.heightOracle.charWidth,
                AP = fP * this.heightOracle.charWidth,
                SP = 0;
              if (RP > 2e6)
                for (let fP of PP) fP.from >= JP.from && fP.from < JP.to && fP.size != fP.displaySize && fP.from * this.heightOracle.charWidth + SP < this.pixelViewport.left && (SP = fP.size - fP.displaySize);
              let lP, gP, jP = this.pixelViewport.left + SP,
                vP = this.pixelViewport.right + SP;
              if (null != IP) {
                let PP = Sf(sP, IP),
                  JP = ((vP - jP) / 2 + AP) / RP;
                lP = PP - JP, gP = PP + JP
              } else lP = (jP - AP) / RP, gP = (vP + AP) / RP;
              GP = sf(sP, lP), wP = sf(sP, gP)
            }
            GP > JP.from && lP(JP.from, GP, JP, sP), wP < JP.to && lP(wP, JP.to, JP, sP)
          };
        for (let AP of this.viewportLines) Array.isArray(AP.type) ? AP.type.forEach(wP) : wP(AP);
        return GP
      }
      gapSize(PP, JP, RP, AP) {
        let fP = Sf(AP, RP) - Sf(AP, JP);
        return this.heightOracle.lineWrapping ? PP.height * fP : AP.total * this.heightOracle.charWidth * fP
      }
      updateLineGaps(PP) {
        Jf.same(PP, this.lineGaps) || (this.lineGaps = PP, this.lineGapDeco = rP.set(PP.map((PP => PP.draw(this, this.heightOracle.lineWrapping)))))
      }
      computeVisibleRanges(PP) {
        let JP = this.stateDeco;
        this.lineGaps.length && (JP = JP.concat(this.lineGapDeco));
        let RP = [];
        AP.z.spans(JP, this.viewport.from, this.viewport.to, {
          span(PP, JP) {
            RP.push({
              from: PP,
              to: JP
            })
          },
          point() {}
        }, 20);
        let fP = 0;
        if (RP.length != this.vAP.length) fP = 12;
        else
          for (let AP = 0; AP < RP.length && !(8 & fP); AP++) {
            let JP = this.vAP[AP],
              sP = RP[AP];
            JP.from == sP.from && JP.to == sP.to || (fP |= 4, PP && PP.mapPos(JP.from, -1) == sP.from && PP.mapPos(JP.to, 1) == sP.to || (fP |= 8))
          }
        return this.vAP = RP, fP
      }
      lineBlockAt(PP) {
        return PP >= this.viewport.from && PP <= this.viewport.to && this.viewportLines.find((JP => JP.from <= PP && JP.to >= PP)) || If(this.heightMap.lineAt(PP, eA.ByPos, this.heightOracle, 0, 0), this.scaler)
      }
      lineBlockAtHeight(PP) {
        return PP >= this.viewportLines[0].top && PP <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((JP => JP.top <= PP && JP.bottom >= PP)) || If(this.heightMap.lineAt(this.scaler.fromDOM(PP), eA.ByHeight, this.heightOracle, 0, 0), this.scaler)
      }
      getScrollOffset() {
        return (this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top) * this.scaleY
      }
      scrollAnchorAt(PP) {
        let JP = this.lineBlockAtHeight(PP + 8);
        return JP.from >= this.viewport.from || this.viewportLines[0].top - PP > 200 ? JP : this.viewportLines[0]
      }
      elementAtHeight(PP) {
        return If(this.heightMap.blockAt(this.scaler.fromDOM(PP), this.heightOracle, 0, 0), this.scaler)
      }
      get docHeight() {
        return this.scaler.toDOM(this.heightMap.height)
      }
      get contentHeight() {
        return this.docHeight + this.paddingTop + this.paddingBottom
      }
    }
    class ff {
      constructor(PP, JP) {
        this.from = PP, this.to = JP
      }
    }

    function sf(PP, JP) {
      let {
        total: RP,
        Dp: AP
      } = PP;
      if (JP <= 0) return AP[0].from;
      if (JP >= 1) return AP[AP.length - 1].to;
      let fP = Math.floor(RP * JP);
      for (let sP = 0;; sP++) {
        let {
          from: PP,
          to: JP
        } = AP[sP], RP = JP - PP;
        if (fP <= RP) return PP + fP;
        fP -= RP
      }
    }

    function Sf(PP, JP) {
      let RP = 0;
      for (let {
          from: AP,
          to: fP
        }
        of PP.Dp) {
        if (JP <= fP) {
          RP += JP - AP;
          break
        }
        RP += fP - AP
      }
      return RP / PP.total
    }
    const Gf = {
      toDOM: PP => PP,
      fromDOM: PP => PP,
      scale: 1,
      eq(PP) {
        return PP == this
      }
    };

    function lf(PP) {
      let JP = PP.facet(PR).filter((PP => "function" != typeof PP)),
        RP = PP.facet(RR).filter((PP => "function" != typeof PP));
      return RP.length && JP.push(AP.z.join(RP)), JP
    }
    class wf {
      constructor(PP, JP, RP) {
        let AP = 0,
          fP = 0,
          sP = 0;
        this.viewports = RP.map((RP => {
          let {
            from: fP,
            to: sP
          } = RP, SP = JP.lineAt(fP, eA.ByPos, PP, 0, 0).top, GP = JP.lineAt(sP, eA.ByPos, PP, 0, 0).bottom;
          return AP += GP - SP, {
            from: fP,
            to: sP,
            top: SP,
            bottom: GP,
            domTop: 0,
            domBottom: 0
          }
        })), this.scale = (7e6 - AP) / (JP.height - AP);
        for (let SP of this.viewports) SP.domTop = sP + (SP.top - fP) * this.scale, sP = SP.domBottom = SP.domTop + (SP.bottom - SP.top), fP = SP.bottom
      }
      toDOM(PP) {
        for (let JP = 0, RP = 0, AP = 0;; JP++) {
          let fP = JP < this.viewports.length ? this.viewports[JP] : null;
          if (!fP || PP < fP.top) return AP + (PP - RP) * this.scale;
          if (PP <= fP.bottom) return fP.domTop + (PP - fP.top);
          RP = fP.bottom, AP = fP.domBottom
        }
      }
      fromDOM(PP) {
        for (let JP = 0, RP = 0, AP = 0;; JP++) {
          let fP = JP < this.viewports.length ? this.viewports[JP] : null;
          if (!fP || PP < fP.domTop) return RP + (PP - AP) / this.scale;
          if (PP <= fP.domBottom) return fP.top + (PP - fP.domTop);
          RP = fP.bottom, AP = fP.domBottom
        }
      }
      eq(PP) {
        return PP instanceof wf && (this.scale == PP.scale && this.viewports.length == PP.viewports.length && this.viewports.every(((JP, RP) => JP.from == PP.viewports[RP].from && JP.to == PP.viewports[RP].to)))
      }
    }

    function If(PP, JP) {
      if (1 == JP.scale) return PP;
      let RP = JP.toDOM(PP.top),
        AP = JP.toDOM(PP.bottom);
      return new qA(PP.from, PP.length, RP, AP - RP, Array.isArray(PP._content) ? PP._content.map((PP => If(PP, JP))) : PP._content)
    }
    const gf = AP.n.define({
        combine: PP => PP.join(" ")
      }),
      jf = AP.n.define({
        combine: PP => PP.indexOf(!0) > -1
      }),
      vf = fP.b.newName(),
      yf = fP.b.newName(),
      zf = fP.b.newName(),
      pf = {
        "&light": "." + yf,
        "&dark": "." + zf
      };

    function xf(PP, JP, RP) {
      return new fP.b(JP, {
        finish: JP => /&/.test(JP) ? JP.replace(/&\w*/, (JP => {
          if ("&" == JP) return PP;
          if (!RP || !RP[JP]) throw new RangeError(`Unsupported selector: ${JP}`);
          return RP[JP]
        })) : PP + " " + JP
      })
    }
    const Lf = xf("." + vf, {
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
      }, pf),
      Hf = {
        childList: !0,
        characterData: !0,
        subtree: !0,
        attributes: !0,
        characterDataOldValue: !0
      },
      Zf = TP.ie && TP.ie_version <= 11;
    class nf {
      constructor(PP) {
        this.view = PP, this.active = !1, this.editContext = null, this.selectionRange = new uP, this.selectionChanged = !1, this.delayedFlush = -1, this.resizeTimeout = -1, this.queue = [], this.delayedAndroidKey = null, this.flushingAndroidKey = -1, this.lastChange = 0, this.scrollTargets = [], this.intersection = null, this.resizeScroll = null, this.intersecting = !1, this.gapIntersection = null, this.gaps = [], this.printQuery = null, this.parentCheck = -1, this.dom = PP.contentDOM, this.observer = new MutationObserver((JP => {
          for (let PP of JP) this.queue.push(PP);
          (TP.ie && TP.ie_version <= 11 || TP.ios && PP.composing) && JP.some((PP => "childList" == PP.type && PP.removedNodes.length || "characterData" == PP.type && PP.oldValue.length > PP.target.nodeValue.length)) ? this.flushSoon() : this.flush()
        })), !window.EditContext || !TP.android || !1 === PP.constructor.EDIT_CONTEXT || TP.chrome && TP.chrome_version < 126 || (this.editContext = new hf(PP), PP.state.facet(MJ) && (PP.contentDOM.editContext = this.editContext.editContext)), Zf && (this.onCharData = PP => {
          this.queue.push({
            target: PP.target,
            type: "characterData",
            oldValue: PP.prevValue
          }), this.flushSoon()
        }), this.onSelectionChange = this.onSelectionChange.bind(this), this.ZH = this.ZH.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), window.matchMedia && (this.printQuery = window.matchMedia("print")), "function" == typeof ResizeObserver && (this.resizeScroll = new ResizeObserver((() => {
          var PP;
          (null === (PP = this.view.docView) || void 0 === PP ? void 0 : PP.lastUpdate) < Date.now() - 75 && this.ZH()
        })), this.resizeScroll.observe(PP.scrollDOM)), this.addWindowListeners(this.win = PP.win), this.start(), "function" == typeof IntersectionObserver && (this.intersection = new IntersectionObserver((PP => {
          this.parentCheck < 0 && (this.parentCheck = setTimeout(this.listenForScroll.bind(this), 1e3)), PP.length > 0 && PP[PP.length - 1].intersectionRatio > 0 != this.intersecting && (this.intersecting = !this.intersecting, this.intersecting != this.view.inView && this.onScrollChanged(document.createEvent("Event")))
        }), {
          threshold: [0, .001]
        }), this.intersection.observe(this.dom), this.gapIntersection = new IntersectionObserver((PP => {
          PP.length > 0 && PP[PP.length - 1].intersectionRatio > 0 && this.onScrollChanged(document.createEvent("Event"))
        }), {})), this.listenForScroll(), this.readSelectionRange()
      }
      onScrollChanged(PP) {
        this.view.inputState.runHandlers("scroll", PP), this.intersecting && this.view.measure()
      }
      onScroll(PP) {
        this.intersecting && this.flush(!1), this.editContext && this.view.requestMeasure(this.editContext.measureReq), this.onScrollChanged(PP)
      }
      ZH() {
        this.resizeTimeout < 0 && (this.resizeTimeout = setTimeout((() => {
          this.resizeTimeout = -1, this.view.requestMeasure()
        }), 50))
      }
      onPrint(PP) {
        ("change" != PP.type && PP.type || PP.matches) && (this.view.viewState.printing = !0, this.view.measure(), setTimeout((() => {
          this.view.viewState.printing = !1, this.view.requestMeasure()
        }), 500))
      }
      updateGaps(PP) {
        if (this.gapIntersection && (PP.length != this.gaps.length || this.gaps.some(((JP, RP) => JP != PP[RP])))) {
          this.gapIntersection.disconnect();
          for (let JP of PP) this.gapIntersection.observe(JP);
          this.gaps = PP
        }
      }
      onSelectionChange(PP) {
        let JP = this.selectionChanged;
        if (!this.readSelectionRange() || this.delayedAndroidKey) return;
        let {
          view: RP
        } = this, AP = this.selectionRange;
        if (RP.state.facet(MJ) ? RP.root.activeElement != this.dom : !dP(this.dom, AP)) return;
        let fP = AP.anchorNode && RP.docView.tile.nearest(AP.anchorNode);
        fP && fP.isWidget() && fP.widget.ignoreEvent(PP) ? JP || (this.selectionChanged = !1) : (TP.ie && TP.ie_version <= 11 || TP.android && TP.chrome) && !RP.state.selection.main.empty && AP.focusNode && BP(AP.focusNode, AP.focusOffset, AP.anchorNode, AP.anchorOffset) ? this.flushSoon() : this.flush(!1)
      }
      readSelectionRange() {
        let {
          view: PP
        } = this, JP = qP(PP.root);
        if (!JP) return !1;
        let RP = TP.safari && 11 == PP.root.nodeType && PP.root.activeElement == this.dom && function(PP, JP) {
          if (JP.getComposedRanges) {
            let RP = JP.getComposedRanges(PP.root)[0];
            if (RP) return Tf(PP, RP)
          }
          let RP = null;

          function AP(PP) {
            PP.preventDefault(), PP.stopImmediatePropagation(), RP = PP.getTargetRanges()[0]
          }
          return PP.contentDOM.addEventListener("beforeinput", AP, !0), PP.dom.ownerDocument.execCommand("indent"), PP.contentDOM.removeEventListener("beforeinput", AP, !0), RP ? Tf(PP, RP) : null
        }(this.view, JP) || JP;
        if (!RP || this.selectionRange.eq(RP)) return !1;
        let AP = dP(this.dom, RP);
        return AP && !this.selectionChanged && PP.inputState.lastFocusTime > Date.now() - 200 && PP.inputState.lastTouchTime < Date.now() - 300 && function(PP, JP) {
          let RP = JP.focusNode,
            AP = JP.focusOffset;
          if (!RP || JP.anchorNode != RP || JP.anchorOffset != AP) return !1;
          for (AP = Math.min(AP, UP(RP));;)
            if (AP) {
              if (1 != RP.nodeType) return !1;
              let PP = RP.childNodes[AP - 1];
              "false" == PP.contentEditable ? AP-- : (RP = PP, AP = UP(RP))
            } else {
              if (RP == PP) return !0;
              AP = QP(RP), RP = RP.parentNode
            }
        }(this.dom, RP) ? (this.view.inputState.lastFocusTime = 0, PP.docView.updateSelection(), !1) : (this.selectionRange.setRange(RP), AP && (this.selectionChanged = !0), !0)
      }
      setSelectionRange(PP, JP) {
        this.selectionRange.set(PP.node, PP.offset, JP.node, JP.offset), this.selectionChanged = !1
      }
      clearSelectionRange() {
        this.selectionRange.set(null, 0, null, 0)
      }
      listenForScroll() {
        this.parentCheck = -1;
        let PP = 0,
          JP = null;
        for (let RP = this.dom; RP;)
          if (1 == RP.nodeType) !JP && PP < this.scrollTargets.length && this.scrollTargets[PP] == RP ? PP++ : JP || (JP = this.scrollTargets.slice(0, PP)), JP && JP.push(RP), RP = RP.assignedSlot || RP.parentNode;
          else {
            if (11 != RP.nodeType) break;
            RP = RP.host
          } if (PP < this.scrollTargets.length && !JP && (JP = this.scrollTargets.slice(0, PP)), JP) {
          for (let PP of this.scrollTargets) PP.removeEventListener("scroll", this.onScroll);
          for (let PP of this.scrollTargets = JP) PP.addEventListener("scroll", this.onScroll)
        }
      }
      ignore(PP) {
        if (!this.active) return PP();
        try {
          return this.stop(), PP()
        } finally {
          this.start(), this.clear()
        }
      }
      start() {
        this.active || (this.observer.observe(this.dom, Hf), Zf && this.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.active = !0)
      }
      stop() {
        this.active && (this.active = !1, this.observer.disconnect(), Zf && this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData))
      }
      clear() {
        this.processRecords(), this.queue.length = 0, this.selectionChanged = !1
      }
      delayAndroidKey(PP, JP) {
        var RP;
        if (!this.delayedAndroidKey) {
          let PP = () => {
            let PP = this.delayedAndroidKey;
            if (PP) {
              this.clearDelayedAndroidKey(), this.view.inputState.lastKeyCode = PP.keyCode, this.view.inputState.lastKeyTime = Date.now(), !this.flush() && PP.force && fJ(this.dom, PP.key, PP.keyCode)
            }
          };
          this.flushingAndroidKey = this.view.win.requestAnimationFrame(PP)
        }
        this.delayedAndroidKey && "Enter" != PP || (this.delayedAndroidKey = {
          key: PP,
          keyCode: JP,
          force: this.lastChange < Date.now() - 50 || !!(null === (RP = this.delayedAndroidKey) || void 0 === RP ? void 0 : RP.force)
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
        for (let PP of this.observer.takeRecords()) this.queue.push(PP);
        return this.queue
      }
      processRecords() {
        let PP = this.pendingRecords();
        PP.length && (this.queue = []);
        let JP = -1,
          RP = -1,
          AP = !1;
        for (let fP of PP) {
          let PP = this.readMutation(fP);
          PP && (PP.typeOver && (AP = !0), -1 == JP ? ({
            from: JP,
            to: RP
          } = PP) : (JP = Math.min(PP.from, JP), RP = Math.max(PP.to, RP)))
        }
        return {
          from: JP,
          to: RP,
          typeOver: AP
        }
      }
      readChange() {
        let {
          from: PP,
          to: JP,
          typeOver: RP
        } = this.processRecords(), AP = this.selectionChanged && dP(this.dom, this.selectionRange);
        if (PP < 0 && !AP) return null;
        PP > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1;
        let fP = new RA(this.view, PP, JP, RP);
        return this.view.docView.domChanged = {
          newSel: fP.newSel ? fP.newSel.main : null
        }, fP
      }
      flush() {
        let PP = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.delayedFlush >= 0 || this.delayedAndroidKey) return !1;
        PP && this.readSelectionRange();
        let JP = this.readChange();
        if (!JP) return this.view.requestMeasure(), !1;
        let RP = this.view.state,
          AP = fA(this.view, JP);
        return this.view.state == RP && (JP.domChanged || JP.newSel && !GA(this.view.state.selection, JP.newSel.main)) && this.view.update([]), AP
      }
      readMutation(PP) {
        let JP = this.view.docView.tile.nearest(PP.target);
        if (!JP || JP.isWidget()) return null;
        if (JP.markDirty("attributes" == PP.type), "childList" == PP.type) {
          let RP = Df(JP, PP.previousSibling || PP.target.previousSibling, -1),
            AP = Df(JP, PP.nextSibling || PP.target.nextSibling, 1);
          return {
            from: RP ? JP.posAfter(RP) : JP.posAtStart,
            to: AP ? JP.posBefore(AP) : JP.posAtEnd,
            typeOver: !1
          }
        }
        return "characterData" == PP.type ? {
          from: JP.posAtStart,
          to: JP.posAtEnd,
          typeOver: PP.target.nodeValue == PP.oldValue
        } : null
      }
      setWindow(PP) {
        PP != this.win && (this.removeWindowListeners(this.win), this.win = PP, this.addWindowListeners(this.win))
      }
      addWindowListeners(PP) {
        PP.addEventListener("resize", this.ZH), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : PP.addEventListener("beforeprint", this.onPrint), PP.addEventListener("scroll", this.onScroll), PP.document.addEventListener("selectionchange", this.onSelectionChange)
      }
      removeWindowListeners(PP) {
        PP.removeEventListener("scroll", this.onScroll), PP.removeEventListener("resize", this.ZH), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : PP.removeEventListener("beforeprint", this.onPrint), PP.document.removeEventListener("selectionchange", this.onSelectionChange)
      }
      update(PP) {
        this.editContext && (this.editContext.update(PP), PP.startState.facet(MJ) != PP.state.facet(MJ) && (PP.view.contentDOM.editContext = PP.state.facet(MJ) ? this.editContext.editContext : null))
      }
      destroy() {
        var PP, JP, RP;
        this.stop(), null === (PP = this.intersection) || void 0 === PP || PP.disconnect(), null === (JP = this.gapIntersection) || void 0 === JP || JP.disconnect(), null === (RP = this.resizeScroll) || void 0 === RP || RP.disconnect();
        for (let AP of this.scrollTargets) AP.removeEventListener("scroll", this.onScroll);
        this.removeWindowListeners(this.win), clearTimeout(this.parentCheck), clearTimeout(this.resizeTimeout), this.win.cancelAnimationFrame(this.delayedFlush), this.win.cancelAnimationFrame(this.flushingAndroidKey), this.editContext && (this.view.contentDOM.editContext = null, this.editContext.destroy())
      }
    }

    function Df(PP, JP, RP) {
      for (; JP;) {
        let AP = jR.get(JP);
        if (AP && AP.parent == PP) return AP;
        let fP = JP.parentNode;
        JP = fP != PP.dom ? fP : RP > 0 ? JP.nextSibling : JP.previousSibling
      }
      return null
    }

    function Tf(PP, JP) {
      let RP = JP.startContainer,
        AP = JP.startOffset,
        fP = JP.endContainer,
        sP = JP.endOffset,
        SP = PP.docView.domAtPos(PP.state.selection.main.anchor, 1);
      return BP(SP.node, SP.offset, fP, sP) && ([RP, AP, fP, sP] = [fP, sP, RP, AP]), {
        anchorNode: RP,
        anchorOffset: AP,
        focusNode: fP,
        focusOffset: sP
      }
    }
    class hf {
      constructor(PP) {
        this.from = 0, this.to = 0, this.pendingContextChange = null, this.handlers = Object.create(null), this.composing = null, this.resetRange(PP.state);
        let JP = this.editContext = new window.EditContext({
          text: PP.state.doc.sliceString(this.from, this.to),
          selectionStart: this.toContextPos(Math.max(this.from, Math.min(this.to, PP.state.selection.main.anchor))),
          selectionEnd: this.toContextPos(PP.state.selection.main.head)
        });
        this.handlers.textupdate = RP => {
          let fP = PP.state.selection.main,
            {
              anchor: sP,
              head: SP
            } = fP,
            GP = this.toEditorPos(RP.updateRangeStart),
            lP = this.toEditorPos(RP.updateRangeEnd);
          PP.inputState.composing >= 0 && !this.composing && (this.composing = {
            contextBase: RP.updateRangeStart,
            editorBase: GP,
            drifted: !1
          });
          let wP = lP - GP > RP.text.length;
          GP == this.from && sP < this.from ? GP = sP : lP == this.to && sP > this.to && (lP = sP);
          let IP = SA(PP.state.sliceDoc(GP, lP), RP.text, (wP ? fP.from : fP.to) - GP, wP ? "end" : null);
          if (!IP) {
            let JP = AP.g.single(this.toEditorPos(RP.selectionStart), this.toEditorPos(RP.selectionEnd));
            return void(GA(JP, fP) || PP.dispatch({
              selection: JP,
              userEvent: "select"
            }))
          }
          let gP = {
            from: IP.from + GP,
            to: IP.toA + GP,
            insert: AP.J.of(RP.text.slice(IP.from, IP.toB).split("\n"))
          };
          if ((TP.mac || TP.android) && gP.from == SP - 1 && /^\. ?$/.test(RP.text) && "off" == PP.contentDOM.getAttribute("autocorrect") && (gP = {
              from: GP,
              to: lP,
              insert: AP.J.of([RP.text.replace(".", " ")])
            }), this.pendingContextChange = gP, !PP.state.readOnly) {
            let JP = this.to - this.from + (gP.to - gP.from + gP.insert.length);
            sA(PP, gP, AP.g.single(this.toEditorPos(RP.selectionStart, JP), this.toEditorPos(RP.selectionEnd, JP)))
          }
          this.pendingContextChange && (this.revertPending(PP.state), this.setSelection(PP.state)), gP.from < gP.to && !gP.insert.length && PP.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(JP.text.slice(Math.max(0, RP.updateRangeStart - 1), Math.min(JP.text.length, RP.updateRangeStart + 1))) && this.handlers.compositionend(RP)
        }, this.handlers.characterboundsupdate = RP => {
          let AP = [],
            fP = null;
          for (let JP = this.toEditorPos(RP.rangeStart), sP = this.toEditorPos(RP.rangeEnd); JP < sP; JP++) {
            let RP = PP.coordsForChar(JP);
            fP = RP && new DOMRect(RP.left, RP.top, RP.right - RP.left, RP.bottom - RP.top) || fP || new DOMRect, AP.push(fP)
          }
          JP.updateCharacterBounds(RP.rangeStart, AP)
        }, this.handlers.textformatupdate = JP => {
          let RP = [];
          for (let PP of JP.getTextFormats()) {
            let JP = PP.underlineStyle,
              AP = PP.underlineThickness;
            if (!/none/i.test(JP) && !/none/i.test(AP)) {
              let fP = this.toEditorPos(PP.rangeStart),
                sP = this.toEditorPos(PP.rangeEnd);
              if (fP < sP) {
                let PP = `text-decoration: underline ${/^[a-z]/.test(JP)?JP+" ":"Dashed"==JP?"dashed ":"Squiggle"==JP?"wavy ":""}${/thin/i.test(AP)?1:2}px`;
                RP.push(rP.mark({
                  attributes: {
                    style: PP
                  }
                }).range(fP, sP))
              }
            }
          }
          PP.dispatch({
            effects: QJ.of(rP.set(RP))
          })
        }, this.handlers.compositionstart = () => {
          PP.inputState.composing < 0 && (PP.inputState.composing = 0, PP.inputState.compositionFirstChange = !0)
        }, this.handlers.compositionend = () => {
          if (PP.inputState.composing = -1, PP.inputState.compositionFirstChange = null, this.composing) {
            let {
              drifted: JP
            } = this.composing;
            this.composing = null, JP && this.reset(PP.state)
          }
        };
        for (let RP in this.handlers) JP.addEventListener(RP, this.handlers[RP]);
        this.measureReq = {
          read: PP => {
            this.editContext.updateControlBounds(PP.contentDOM.getBoundingClientRect());
            let JP = qP(PP.root);
            JP && JP.rangeCount && this.editContext.updateSelectionBounds(JP.getRangeAt(0).getBoundingClientRect())
          }
        }
      }
      applyEdits(PP) {
        let JP = 0,
          RP = !1,
          AP = this.pendingContextChange;
        return PP.changes.iterChanges(((fP, sP, SP, GP, lP) => {
          if (RP) return;
          let wP = lP.length - (sP - fP);
          if (AP && sP >= AP.to) {
            if (AP.from == fP && AP.to == sP && AP.insert.eq(lP)) return AP = this.pendingContextChange = null, JP += wP, void(this.to += wP);
            AP = null, this.revertPending(PP.state)
          }
          if (fP += JP, (sP += JP) <= this.from) this.from += wP, this.to += wP;
          else if (fP < this.to) {
            if (fP < this.from || sP > this.to || this.to - this.from + lP.length > 3e4) return void(RP = !0);
            this.editContext.updateText(this.toContextPos(fP), this.toContextPos(sP), lP.toString()), this.to += wP
          }
          JP += wP
        })), AP && !RP && this.revertPending(PP.state), !RP
      }
      update(PP) {
        let JP = this.pendingContextChange,
          RP = PP.startState.selection.main;
        this.composing && (this.composing.drifted || !PP.changes.touchesRange(RP.from, RP.to) && PP.transactions.some((PP => !PP.isUserEvent("input.type") && PP.changes.touchesRange(this.from, this.to)))) ? (this.composing.drifted = !0, this.composing.editorBase = PP.changes.mapPos(this.composing.editorBase)) : this.applyEdits(PP) && this.rangeIsValid(PP.state) ? (PP.docChanged || PP.selectionSet || JP) && this.setSelection(PP.state) : (this.pendingContextChange = null, this.reset(PP.state)), (PP.geometryChanged || PP.docChanged || PP.selectionSet) && PP.view.requestMeasure(this.measureReq)
      }
      resetRange(PP) {
        let {
          head: JP
        } = PP.selection.main;
        this.from = Math.max(0, JP - 1e4), this.to = Math.min(PP.doc.length, JP + 1e4)
      }
      reset(PP) {
        this.resetRange(PP), this.editContext.updateText(0, this.editContext.text.length, PP.doc.sliceString(this.from, this.to)), this.setSelection(PP)
      }
      revertPending(PP) {
        let JP = this.pendingContextChange;
        this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(JP.from), this.toContextPos(JP.from + JP.insert.length), PP.doc.sliceString(JP.from, JP.to))
      }
      setSelection(PP) {
        let {
          main: JP
        } = PP.selection, RP = this.toContextPos(Math.max(this.from, Math.min(this.to, JP.anchor))), AP = this.toContextPos(JP.head);
        this.editContext.selectionStart == RP && this.editContext.selectionEnd == AP || this.editContext.updateSelection(RP, AP)
      }
      rangeIsValid(PP) {
        let {
          head: JP
        } = PP.selection.main;
        return !(this.from > 0 && JP - this.from < 500 || this.to < PP.doc.length && this.to - JP < 500 || this.to - this.from > 3e4)
      }
      toEditorPos(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.to - this.from;
        PP = Math.min(PP, JP);
        let RP = this.composing;
        return RP && RP.drifted ? RP.editorBase + (PP - RP.contextBase) : PP + this.from
      }
      toContextPos(PP) {
        let JP = this.composing;
        return JP && JP.drifted ? JP.contextBase + (PP - JP.editorBase) : PP - this.from
      }
      destroy() {
        for (let PP in this.handlers) this.editContext.removeEventListener(PP, this.handlers[PP])
      }
    }
    class af {
      get state() {
        return this.viewState.state
      }
      get viewport() {
        return this.viewState.viewport
      }
      get vAP() {
        return this.viewState.vAP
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
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var JP;
        this.plugins = [], this.pluginMap = new Map, this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = !1, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.contentDOM = document.createElement("div"), this.scrollDOM = document.createElement("div"), this.scrollDOM.tabIndex = -1, this.scrollDOM.className = "cm-scroller", this.scrollDOM.appendChild(this.contentDOM), this.announceDOM = document.createElement("div"), this.announceDOM.className = "cm-announced", this.announceDOM.setAttribute("aria-live", "polite"), this.dom = document.createElement("div"), this.dom.appendChild(this.announceDOM), this.dom.appendChild(this.scrollDOM), PP.parent && PP.parent.appendChild(this.dom);
        let {
          dispatch: RP
        } = PP;
        this.dispatchTransactions = PP.dispatchTransactions || RP && (PP => PP.forEach((PP => RP(PP, this)))) || (PP => this.update(PP)), this.dispatch = this.dispatch.bind(this), this._root = PP.root || function(PP) {
          for (; PP;) {
            if (PP && (9 == PP.nodeType || 11 == PP.nodeType && PP.host)) return PP;
            PP = PP.assignedSlot || PP.parentNode
          }
          return null
        }(PP.parent) || document, this.viewState = new Af(this, PP.state || AP.k.create(PP)), PP.scrollTo && PP.scrollTo.is(BJ) && (this.viewState.scrollTarget = PP.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(tJ).map((PP => new VJ(PP)));
        for (let AP of this.plugins) AP.update(this);
        this.observer = new nf(this), this.inputState = new lA(this), this.inputState.ensureHandlers(this.plugins), this.docView = new cR(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), (null === (JP = document.fonts) || void 0 === JP ? void 0 : JP.ready) && document.fonts.ready.then((() => {
          this.viewState.mustMeasureContent = "refresh", this.requestMeasure()
        }))
      }
      dispatch() {
        for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
        let fP = 1 == JP.length && JP[0] instanceof AP.L ? JP : 1 == JP.length && Array.isArray(JP[0]) ? JP[0] : [this.state.update(...JP)];
        this.dispatchTransactions(fP, this)
      }
      update(PP) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.update are not allowed while an update is in progress");
        let JP, RP = !1,
          fP = !1,
          sP = this.state;
        for (let AP of PP) {
          if (AP.startState != sP) throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");
          sP = AP.state
        }
        if (this.destroyed) return void(this.viewState.state = sP);
        let SP = this.hasFocus,
          GP = 0,
          lP = null;
        PP.some((PP => PP.annotation(mA))) ? (this.inputState.notifiedFocused = SP, GP = 1) : SP != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = SP, lP = OA(sP, SP), lP || (GP = 1));
        let wP = this.observer.delayedAndroidKey,
          IP = null;
        if (wP ? (this.observer.clearDelayedAndroidKey(), IP = this.observer.readChange(), (IP && !this.state.doc.eq(sP.doc) || !this.state.selection.eq(sP.selection)) && (IP = null)) : this.observer.clear(), sP.facet(AP.k.phrases) != this.state.facet(AP.k.phrases)) return this.setState(sP);
        JP = IR.create(this, sP, PP), JP.flags |= GP;
        let gP = this.viewState.scrollTarget;
        try {
          this.updateState = 2;
          for (let JP of PP) {
            if (gP && (gP = gP.map(JP.changes)), JP.scrollIntoView) {
              let {
                main: PP
              } = JP.state.selection, {
                x: RP,
                y: fP
              } = this.state.facet(af.cursorScrollMargin);
              gP = new KJ(PP.empty ? PP : AP.g.cursor(PP.head, PP.head > PP.anchor ? -1 : 1), "nearest", "nearest", fP, RP)
            }
            for (let PP of JP.effects) PP.is(BJ) && (gP = PP.value.clip(this.state))
          }
          this.viewState.update(JP, gP), this.bidiCache = mf.update(this.bidiCache, JP.changes), JP.empty || (this.updatePlugins(JP), this.inputState.update(JP)), RP = this.docView.update(JP), this.state.facet(lR) != this.styleModules && this.mountStyles(), fP = this.updateAttrs(), this.showAnnouncements(PP), this.docView.updateSelection(RP, PP.some((PP => PP.isUserEvent("select.pointer"))))
        } finally {
          this.updateState = 0
        }
        if (JP.startState.facet(gf) != JP.state.facet(gf) && (this.viewState.mustMeasureContent = !0), (RP || fP || gP || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(), RP && this.docViewUpdate(), !JP.empty)
          for (let AP of this.state.facet(oJ)) try {
            AP(JP)
          } catch (jP) {
            CJ(this.state, jP, "update listener")
          }(lP || IP) && Promise.resolve().then((() => {
            lP && this.state == lP.startState && this.dispatch(lP), IP && !fA(this, IP) && wP.force && fJ(this.contentDOM, wP.key, wP.keyCode)
          }))
      }
      setState(PP) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");
        if (this.destroyed) return void(this.viewState.state = PP);
        this.updateState = 2;
        let JP = this.hasFocus;
        try {
          for (let PP of this.plugins) PP.destroy(this);
          this.viewState = new Af(this, PP), this.plugins = PP.facet(tJ).map((PP => new VJ(PP))), this.pluginMap.clear();
          for (let PP of this.plugins) PP.update(this);
          this.docView.destroy(), this.docView = new cR(this), this.inputState.ensureHandlers(this.plugins), this.mountStyles(), this.updateAttrs(), this.bidiCache = []
        } finally {
          this.updateState = 0
        }
        JP && this.focus(), this.requestMeasure()
      }
      updatePlugins(PP) {
        let JP = PP.startState.facet(tJ),
          RP = PP.state.facet(tJ);
        if (JP != RP) {
          let AP = [];
          for (let fP of RP) {
            let RP = JP.indexOf(fP);
            if (RP < 0) AP.push(new VJ(fP));
            else {
              let JP = this.plugins[RP];
              JP.mustUpdate = PP, AP.push(JP)
            }
          }
          for (let JP of this.plugins) JP.mustUpdate != PP && JP.destroy(this);
          this.plugins = AP, this.pluginMap.clear()
        } else
          for (let AP of this.plugins) AP.mustUpdate = PP;
        for (let AP = 0; AP < this.plugins.length; AP++) this.plugins[AP].update(this);
        JP != RP && this.inputState.ensureHandlers(this.plugins)
      }
      docViewUpdate() {
        for (let JP of this.plugins) {
          let RP = JP.value;
          if (RP && RP.docViewUpdate) try {
            RP.docViewUpdate(this)
          } catch (PP) {
            CJ(this.state, PP, "doc view update listener")
          }
        }
      }
      measure() {
        let PP = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.destroyed) return;
        if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) return this.measureScheduled = -1, void this.requestMeasure();
        this.measureScheduled = 0, PP && this.observer.forceFlush();
        let JP = null,
          RP = this.viewState.scrollParent,
          AP = this.viewState.getScrollOffset(),
          {
            scrollAnchorPos: fP,
            scrollAnchorHeight: sP
          } = this.viewState;
        Math.abs(AP - this.viewState.scrollOffset) > 1 && (sP = -1), this.viewState.scrollAnchorHeight = -1;
        try {
          for (let PP = 0;; PP++) {
            if (sP < 0)
              if (sJ(RP || this.win)) fP = -1, sP = this.viewState.heightMap.height;
              else {
                let PP = this.viewState.scrollAnchorAt(AP);
                fP = PP.from, sP = PP.top
              } this.updateState = 1;
            let GP = this.viewState.measure();
            if (!GP && !this.measureRequests.length && null == this.viewState.scrollTarget) break;
            if (PP > 5) {
              console.warn(this.measureRequests.length ? "Measure loop restarted more than 5 times" : "Viewport failed to stabilize");
              break
            }
            let lP = [];
            4 & GP || ([this.measureRequests, lP] = [lP, this.measureRequests]);
            let wP = lP.map((PP => {
                try {
                  return PP.read(this)
                } catch (JP) {
                  return CJ(this.state, JP), Wf
                }
              })),
              IP = IR.create(this, this.state, []),
              gP = !1;
            IP.flags |= GP, JP ? JP.flags |= GP : JP = IP, this.updateState = 2, IP.empty || (this.updatePlugins(IP), this.inputState.update(IP), this.updateAttrs(), gP = this.docView.update(IP), gP && this.docViewUpdate());
            for (let PP = 0; PP < lP.length; PP++)
              if (wP[PP] != Wf) try {
                let JP = lP[PP];
                JP.write && JP.write(wP[PP], this)
              } catch (SP) {
                CJ(this.state, SP)
              }
            if (gP && this.docView.updateSelection(!0), !IP.viewportChanged && 0 == this.measureRequests.length) {
              if (this.viewState.editorHeight) {
                if (this.viewState.scrollTarget) {
                  this.docView.scrollIntoView(this.viewState.scrollTarget), this.viewState.scrollTarget = null, sP = -1;
                  continue
                } {
                  let PP = ((fP < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(fP).top) - sP) / this.scaleY;
                  if ((PP > 1 || PP < -1) && (RP == this.scrollDOM || this.hasFocus || Math.max(this.inputState.lastWheelEvent, this.inputState.lastTouchTime) > Date.now() - 100)) {
                    AP += PP, RP ? RP.scrollTop += PP : this.win.scrollBy(0, PP), sP = -1;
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
        if (JP && !JP.empty)
          for (let GP of this.state.facet(oJ)) GP(JP)
      }
      get themeClasses() {
        return vf + " " + (this.state.facet(jf) ? zf : yf) + " " + this.state.facet(gf)
      }
      updateAttrs() {
        let PP = Of(this, EJ, {
            class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses
          }),
          JP = {
            spellcheck: "false",
            autocorrect: "off",
            autocapitalize: "off",
            writingsuggestions: "false",
            translate: "no",
            contenteditable: this.state.facet(MJ) ? "true" : "false",
            class: "cm-content",
            style: `${TP.tabSize}: ${this.state.tabSize}`,
            role: "textbox",
            "aria-multiline": "true"
          };
        this.state.readOnly && (JP["aria-readonly"] = "true"), Of(this, uJ, JP);
        let RP = this.observer.ignore((() => {
          let RP = iP(this.contentDOM, this.contentAttrs, JP),
            AP = iP(this.dom, this.editorAttrs, PP);
          return RP || AP
        }));
        return this.editorAttrs = PP, this.contentAttrs = JP, RP
      }
      showAnnouncements(PP) {
        let JP = !0;
        for (let RP of PP)
          for (let PP of RP.effects)
            if (PP.is(af.announce)) {
              JP && (this.announceDOM.textContent = ""), JP = !1, this.announceDOM.appendChild(document.createElement("div")).textContent = PP.value
            }
      }
      mountStyles() {
        this.styleModules = this.state.facet(lR);
        let PP = this.state.facet(af.cspNonce);
        fP.b.mount(this.root, this.styleModules.concat(Lf).reverse(), PP ? {
          nonce: PP
        } : void 0)
      }
      readMeasured() {
        if (2 == this.updateState) throw new Error("Reading the editor layout isn't allowed during an update");
        0 == this.updateState && this.measureScheduled > -1 && this.measure(!1)
      }
      requestMeasure(PP) {
        if (this.measureScheduled < 0 && (this.measureScheduled = this.win.requestAnimationFrame((() => this.measure()))), PP) {
          if (this.measureRequests.indexOf(PP) > -1) return;
          if (null != PP.key)
            for (let JP = 0; JP < this.measureRequests.length; JP++)
              if (this.measureRequests[JP].key === PP.key) return void(this.measureRequests[JP] = PP);
          this.measureRequests.push(PP)
        }
      }
      plugin(PP) {
        let JP = this.pluginMap.get(PP);
        return (void 0 === JP || JP && JP.plugin != PP) && this.pluginMap.set(PP, JP = this.plugins.find((JP => JP.plugin == PP)) || null), JP && JP.update(this).value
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
      elementAtHeight(PP) {
        return this.readMeasured(), this.viewState.elementAtHeight(PP)
      }
      lineBlockAtHeight(PP) {
        return this.readMeasured(), this.viewState.lineBlockAtHeight(PP)
      }
      get viewportLineBlocks() {
        return this.viewState.viewportLines
      }
      lineBlockAt(PP) {
        return this.viewState.lineBlockAt(PP)
      }
      get contentHeight() {
        return this.viewState.contentHeight
      }
      moveByChar(PP, JP, RP) {
        return MR(this, PP, BR(this, PP, JP, RP))
      }
      moveByGroup(PP, JP) {
        return MR(this, PP, BR(this, PP, JP, (JP => function(PP, JP, RP) {
          let fP = PP.state.charCategorizer(JP),
            sP = fP(RP);
          return PP => {
            let JP = fP(PP);
            return sP == AP.e.Space && (sP = JP), sP == JP
          }
        }(this, PP.head, JP))))
      }
      visualLineSide(PP, JP) {
        let RP = this.bidiSpans(PP),
          fP = this.textDirectionAt(PP.from),
          sP = RP[JP ? RP.length - 1 : 0];
        return AP.g.cursor(sP.side(JP, fP) + PP.from, sP.forward(!JP, fP) ? 1 : -1)
      }
      moveToLineBoundary(PP, JP) {
        return function(PP, JP, RP, fP) {
          let sP = KR(PP, JP.head, JP.assoc || -1),
            SP = fP && sP.type == OP.Text && (PP.lineWrapping || sP.widgetLineBreaks) ? PP.coordsAtPos(JP.assoc < 0 && JP.head > sP.from ? JP.head - 1 : JP.head) : null;
          if (SP) {
            let JP = PP.dom.getBoundingClientRect(),
              fP = PP.textDirectionAt(sP.from),
              GP = PP.posAtCoords({
                x: RP == (fP == wJ.LTR) ? JP.right - 1 : JP.left + 1,
                y: (SP.top + SP.bottom) / 2
              });
            if (null != GP) return AP.g.cursor(GP, RP ? -1 : 1)
          }
          return AP.g.cursor(RP ? sP.to : sP.from, RP ? -1 : 1)
        }(this, PP, JP, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2])
      }
      moveVertically(PP, JP, RP) {
        return MR(this, PP, function(PP, JP, RP, fP) {
          let sP = JP.head,
            SP = RP ? 1 : -1;
          if (sP == (RP ? PP.state.doc.length : 0)) return AP.g.cursor(sP, JP.assoc);
          let GP, lP = JP.goalColumn,
            wP = PP.contentDOM.getBoundingClientRect(),
            IP = PP.coordsAtPos(sP, JP.assoc || ((JP.empty ? RP : JP.head == JP.from) ? 1 : -1)),
            gP = PP.documentTop;
          if (IP) null == lP && (lP = IP.left - wP.left), GP = SP < 0 ? IP.top : IP.bottom;
          else {
            let JP = PP.viewState.lineBlockAt(sP);
            null == lP && (lP = Math.min(wP.right - wP.left, PP.defaultCharacterWidth * (sP - JP.from))), GP = (SP < 0 ? JP.top : JP.bottom) + gP
          }
          let jP = wP.left + lP,
            vP = PP.viewState.heightOracle.textHeight >> 1,
            yP = null !== fP && void 0 !== fP ? fP : vP;
          for (let zP = 0;; zP += vP) {
            let JP = GP + (yP + zP) * SP,
              fP = tR(PP, {
                x: jP,
                y: JP
              }, !1, SP);
            if (RP ? JP > wP.bottom : JP < wP.top) return AP.g.cursor(fP.pos, fP.assoc);
            let sP = PP.coordsAtPos(fP.pos, fP.assoc),
              IP = sP ? (sP.top + sP.bottom) / 2 : 0;
            if (!sP || (RP ? IP > GP : IP < GP)) return AP.g.cursor(fP.pos, fP.assoc, void 0, lP)
          }
        }(this, PP, JP, RP))
      }
      domAtPos(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return this.docView.domAtPos(PP, JP)
      }
      posAtDOM(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.docView.posFromDOM(PP, JP)
      }
      posAtCoords(PP) {
        let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this.readMeasured();
        let RP = tR(this, PP, JP);
        return RP && RP.pos
      }
      posAndSideAtCoords(PP) {
        let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return this.readMeasured(), tR(this, PP, JP)
      }
      coordsAtPos(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.readMeasured();
        let RP = this.docView.coordsAt(PP, JP);
        if (!RP || RP.left == RP.right) return RP;
        let AP = this.state.doc.lineAt(PP),
          fP = this.bidiSpans(AP);
        return tP(RP, fP[HJ.find(fP, PP - AP.from, -1, JP)].dir == wJ.LTR == JP > 0)
      }
      coordsForChar(PP) {
        return this.readMeasured(), this.docView.coordsForChar(PP)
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
      textDirectionAt(PP) {
        return !this.state.facet(qJ) || PP < this.viewport.from || PP > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(PP))
      }
      get lineWrapping() {
        return this.viewState.heightOracle.lineWrapping
      }
      bidiSpans(PP) {
        if (PP.length > Yf) return aJ(PP.length);
        let JP, RP = this.textDirectionAt(PP.from);
        for (let fP of this.bidiCache)
          if (fP.from == PP.from && fP.dir == RP && (fP.fresh || ZJ(fP.isolates, JP = sR(this, PP)))) return fP.order;
        JP || (JP = sR(this, PP));
        let AP = hJ(PP.text, RP, JP);
        return this.bidiCache.push(new mf(PP.from, PP.to, RP, JP, !0, AP)), AP
      }
      get hasFocus() {
        var PP;
        return (this.dom.ownerDocument.hasFocus() || TP.safari && (null === (PP = this.inputState) || void 0 === PP ? void 0 : PP.lastContextMenu) > Date.now() - 3e4) && this.root.activeElement == this.contentDOM
      }
      focus() {
        this.observer.ignore((() => {
          RJ(this.contentDOM), this.docView.updateSelection()
        }))
      }
      setRoot(PP) {
        this._root != PP && (this._root = PP, this.observer.setWindow((9 == PP.nodeType ? PP : PP.ownerDocument).defaultView || window), this.mountStyles())
      }
      destroy() {
        this.root.activeElement == this.contentDOM && this.contentDOM.blur();
        for (let PP of this.plugins) PP.destroy(this);
        this.plugins = [], this.inputState.destroy(), this.docView.destroy(), this.dom.remove(), this.observer.destroy(), this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.destroyed = !0
      }
      static scrollIntoView(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var RP, fP, sP, SP;
        return BJ.of(new KJ("number" == typeof PP ? AP.g.cursor(PP) : PP, null !== (RP = JP.y) && void 0 !== RP ? RP : "nearest", null !== (fP = JP.x) && void 0 !== fP ? fP : "nearest", null !== (sP = JP.yMargin) && void 0 !== sP ? sP : 5, null !== (SP = JP.xMargin) && void 0 !== SP ? SP : 5))
      }
      scrollSnapshot() {
        let {
          scrollTop: PP,
          scrollLeft: JP
        } = this.scrollDOM, RP = this.viewState.scrollAnchorAt(PP);
        return BJ.of(new KJ(AP.g.cursor(RP.from), "start", "start", RP.top - PP, JP, !0))
      }
      setTabFocusMode(PP) {
        null == PP ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : "boolean" == typeof PP ? this.inputState.tabFocusMode = PP ? 0 : -1 : 0 != this.inputState.tabFocusMode && (this.inputState.tabFocusMode = Date.now() + PP)
      }
      static domEventHandlers(PP) {
        return bJ.define((() => ({})), {
          eventHandlers: PP
        })
      }
      static domEventObservers(PP) {
        return bJ.define((() => ({})), {
          eventObservers: PP
        })
      }
      static theme(PP, JP) {
        let RP = fP.b.newName(),
          AP = [gf.of(RP), lR.of(xf(`.${RP}`, PP))];
        return JP && JP.dark && AP.push(jf.of(!0)), AP
      }
      static baseTheme(PP) {
        return AP.s.lowest(lR.of(xf("." + vf, PP, pf)))
      }
      static findFromDOM(PP) {
        var JP;
        let RP = PP.querySelector(".cm-content"),
          AP = RP && jR.get(RP) || jR.get(PP);
        return (null === (JP = null === AP || void 0 === AP ? void 0 : AP.root) || void 0 === JP ? void 0 : JP.view) || null
      }
    }
    af.styleModule = lR, af.inputHandler = NJ, af.clipboardInputFilter = FJ, af.clipboardOutputFilter = kJ, af.scrollHandler = dJ, af.focusChangeEffect = cJ, af.perLineTextDirection = qJ, af.exceptionSink = XJ, af.updateListener = oJ, af.editable = MJ, af.mouseSelectionStyle = rJ, af.dragMovesSelection = OJ, af.clickAddsSelectionRange = mJ, af.BA = PR, af.blockWrappers = JR, af.outerDecorations = RR, af.atomicRanges = AR, af.bidiIsolatedRanges = fR, af.cursorScrollMargin = AP.n.define({
      combine: PP => {
        let JP = 5,
          RP = 5;
        for (let AP of PP) "number" == typeof AP ? JP = RP = AP : ({
          x: JP,
          y: RP
        } = AP);
        return {
          x: JP,
          y: RP
        }
      }
    }), af.scrollMargins = SR, af.darkTheme = jf, af.cspNonce = AP.n.define({
      combine: PP => PP.length ? PP[0] : ""
    }), af.contentAttributes = uJ, af.editorAttributes = EJ, af.lineWrapping = af.contentAttributes.of({
      class: "cm-lineWrapping"
    }), af.announce = AP.D.define();
    const Yf = 4096,
      Wf = {};
    class mf {
      constructor(PP, JP, RP, AP, fP, sP) {
        this.from = PP, this.to = JP, this.dir = RP, this.isolates = AP, this.fresh = fP, this.order = sP
      }
      static update(PP, JP) {
        if (JP.empty && !PP.some((PP => PP.fresh))) return PP;
        let RP = [],
          AP = PP.length ? PP[PP.length - 1].dir : wJ.LTR;
        for (let fP = Math.max(0, PP.length - 10); fP < PP.length; fP++) {
          let sP = PP[fP];
          sP.dir != AP || JP.touchesRange(sP.from, sP.to) || RP.push(new mf(JP.mapPos(sP.from, 1), JP.mapPos(sP.to, -1), sP.dir, sP.isolates, !1, sP.order))
        }
        return RP
      }
    }

    function Of(PP, JP, RP) {
      for (let AP = PP.state.facet(JP), fP = AP.length - 1; fP >= 0; fP--) {
        let JP = AP[fP],
          sP = "function" == typeof JP ? JP(PP) : JP;
        sP && hP(sP, RP)
      }
      return RP
    }
    const rf = TP.mac ? "mac" : TP.windows ? "win" : TP.linux ? "linux" : "key";

    function Xf(PP, JP, RP) {
      return JP.altKey && (PP = "Alt-" + PP), JP.ctrlKey && (PP = "Ctrl-" + PP), JP.metaKey && (PP = "Meta-" + PP), !1 !== RP && JP.shiftKey && (PP = "Shift-" + PP), PP
    }
    const of = AP.s.default(af.domEventHandlers({
      keydown: (PP, JP) => Bf(kf(JP.state), PP, JP, "editor")
    })), Nf = AP.n.define({
      enables: of
    }), Ff = new WeakMap;

    function kf(PP) {
      let JP = PP.facet(Nf),
        RP = Ff.get(JP);
      return RP || Ff.set(JP, RP = function(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rf,
          RP = Object.create(null),
          AP = Object.create(null),
          fP = (PP, JP) => {
            let RP = AP[PP];
            if (null == RP) AP[PP] = JP;
            else if (RP != JP) throw new Error("Key binding " + PP + " is used both as a regular binding and as a multi-stroke prefix")
          },
          sP = (PP, AP, sP, SP, GP) => {
            var lP, wP;
            let IP = RP[PP] || (RP[PP] = Object.create(null)),
              gP = AP.split(/ (?!$)/).map((PP => function(PP, JP) {
                const RP = PP.split(/-(?!$)/);
                let AP, fP, sP, SP, GP = RP[RP.length - 1];
                "Space" == GP && (GP = " ");
                for (let lP = 0; lP < RP.length - 1; ++lP) {
                  const PP = RP[lP];
                  if (/^(cmd|meta|m)$/i.test(PP)) SP = !0;
                  else if (/^a(lt)?$/i.test(PP)) AP = !0;
                  else if (/^(c|ctrl|control)$/i.test(PP)) fP = !0;
                  else if (/^s(hift)?$/i.test(PP)) sP = !0;
                  else {
                    if (!/^mod$/i.test(PP)) throw new Error("Unrecognized modifier name: " + PP);
                    "mac" == JP ? SP = !0 : fP = !0
                  }
                }
                return AP && (GP = "Alt-" + GP), fP && (GP = "Ctrl-" + GP), SP && (GP = "Meta-" + GP), sP && (GP = "Shift-" + GP), GP
              }(PP, JP)));
            for (let JP = 1; JP < gP.length; JP++) {
              let RP = gP.slice(0, JP).join(" ");
              fP(RP, !0), IP[RP] || (IP[RP] = {
                preventDefault: !0,
                stopPropagation: !1,
                run: [JP => {
                  let AP = ef = {
                    view: JP,
                    prefix: RP,
                    scope: PP
                  };
                  return setTimeout((() => {
                    ef == AP && (ef = null)
                  }), df), !0
                }]
              })
            }
            let jP = gP.join(" ");
            fP(jP, !1);
            let vP = IP[jP] || (IP[jP] = {
              preventDefault: !1,
              stopPropagation: !1,
              run: (null === (wP = null === (lP = IP._any) || void 0 === lP ? void 0 : lP.run) || void 0 === wP ? void 0 : wP.slice()) || []
            });
            sP && vP.run.push(sP), SP && (vP.preventDefault = !0), GP && (vP.stopPropagation = !0)
          };
        for (let SP of PP) {
          let PP = SP.scope ? SP.scope.split(" ") : ["editor"];
          if (SP.any)
            for (let JP of PP) {
              let PP = RP[JP] || (RP[JP] = Object.create(null));
              PP._any || (PP._any = {
                preventDefault: !1,
                stopPropagation: !1,
                run: []
              });
              let {
                any: AP
              } = SP;
              for (let JP in PP) PP[JP].run.push((PP => AP(PP, Kf)))
            }
          let AP = SP[JP] || SP.key;
          if (AP)
            for (let JP of PP) sP(JP, AP, SP.run, SP.preventDefault, SP.stopPropagation), SP.shift && sP(JP, "Shift-" + AP, SP.shift, SP.preventDefault, SP.stopPropagation)
        }
        return RP
      }(JP.reduce(((PP, JP) => PP.concat(JP)), []))), RP
    }

    function qf(PP, JP, RP) {
      return Bf(kf(PP.state), JP, PP, RP)
    }
    let ef = null;
    const df = 4e3;
    let Kf = null;

    function Bf(PP, JP, RP, fP) {
      Kf = JP;
      let wP = function(PP) {
          var JP = !(GP && PP.metaKey && PP.shiftKey && !PP.ctrlKey && !PP.altKey || lP && PP.shiftKey && PP.key && 1 == PP.key.length || "Unidentified" == PP.key) && PP.key || (PP.shiftKey ? SP : sP)[PP.keyCode] || PP.key || "Unidentified";
          return "Esc" == JP && (JP = "Escape"), "Del" == JP && (JP = "Delete"), "Left" == JP && (JP = "ArrowLeft"), "Up" == JP && (JP = "ArrowUp"), "Right" == JP && (JP = "ArrowRight"), "Down" == JP && (JP = "ArrowDown"), JP
        }(JP),
        IP = (0, AP.P)(wP, 0),
        gP = (0, AP.R)(IP) == wP.length && " " != wP,
        jP = "",
        vP = !1,
        yP = !1,
        zP = !1;
      ef && ef.view == RP && ef.scope == fP && (jP = ef.prefix + " ", vA.indexOf(JP.keyCode) < 0 && (yP = !0, ef = null));
      let pP, xP, LP = new Set,
        HP = PP => {
          if (PP) {
            for (let JP of PP.run)
              if (!LP.has(JP) && (LP.add(JP), JP(RP))) return PP.stopPropagation && (zP = !0), !0;
            PP.preventDefault && (PP.stopPropagation && (zP = !0), yP = !0)
          }
          return !1
        },
        ZP = PP[fP];
      return ZP && (HP(ZP[jP + Xf(wP, JP, !gP)]) ? vP = !0 : !gP || !(JP.altKey || JP.metaKey || JP.ctrlKey) || TP.windows && JP.ctrlKey && JP.altKey || TP.mac && JP.altKey && !JP.ctrlKey && !JP.metaKey || !(pP = sP[JP.keyCode]) || pP == wP ? gP && JP.shiftKey && HP(ZP[jP + Xf(wP, JP, !0)]) && (vP = !0) : (HP(ZP[jP + Xf(pP, JP, !0)]) || JP.shiftKey && (xP = SP[JP.keyCode]) != wP && xP != pP && HP(ZP[jP + Xf(xP, JP, !1)])) && (vP = !0), !vP && HP(ZP._any) && (vP = !0)), yP && (vP = !0), vP && zP && JP.stopPropagation(), Kf = null, vP
    }
    class Qf {
      constructor(PP, JP, RP, AP, fP) {
        this.className = PP, this.left = JP, this.top = RP, this.width = AP, this.height = fP
      }
      draw() {
        let PP = document.createElement("div");
        return PP.className = this.className, this.adjust(PP), PP
      }
      update(PP, JP) {
        return JP.className == this.className && (this.adjust(PP), !0)
      }
      adjust(PP) {
        PP.style.left = this.left + "px", PP.style.top = this.top + "px", null != this.width && (PP.style.width = this.width + "px"), PP.style.height = this.height + "px"
      }
      eq(PP) {
        return this.left == PP.left && this.top == PP.top && this.width == PP.width && this.height == PP.height && this.className == PP.className
      }
      static forRange(PP, JP, RP) {
        if (RP.empty) {
          let AP = PP.coordsAtPos(RP.head, RP.assoc || 1);
          if (!AP) return [];
          let fP = Cf(PP);
          return [new Qf(JP, AP.left - fP.left, AP.top - fP.top, null, AP.bottom - AP.top)]
        }
        return function(PP, JP, RP) {
          if (RP.to <= PP.viewport.from || RP.from >= PP.viewport.to) return [];
          let AP = Math.max(RP.from, PP.viewport.from),
            fP = Math.min(RP.to, PP.viewport.to),
            sP = PP.textDirection == wJ.LTR,
            SP = PP.contentDOM,
            GP = SP.getBoundingClientRect(),
            lP = Cf(PP),
            wP = SP.querySelector(".cm-line"),
            IP = wP && window.getComputedStyle(wP),
            gP = GP.left + (IP ? parseInt(IP.paddingLeft) + Math.min(0, parseInt(IP.textIndent)) : 0),
            jP = GP.right - (IP ? parseInt(IP.paddingRight) : 0),
            vP = KR(PP, AP, 1),
            yP = KR(PP, fP, -1),
            zP = vP.type == OP.Text ? vP : null,
            pP = yP.type == OP.Text ? yP : null;
          zP && (PP.lineWrapping || vP.widgetLineBreaks) && (zP = Mf(PP, AP, 1, zP));
          pP && (PP.lineWrapping || yP.widgetLineBreaks) && (pP = Mf(PP, fP, -1, pP));
          if (zP && pP && zP.from == pP.from && zP.to == pP.to) return LP(HP(RP.from, RP.to, zP));
          {
            let JP = zP ? HP(RP.from, null, zP) : ZP(vP, !1),
              AP = pP ? HP(null, RP.to, pP) : ZP(yP, !0),
              fP = [];
            return (zP || vP).to < (pP || yP).from - (zP && pP ? 1 : 0) || vP.widgetLineBreaks > 1 && JP.bottom + PP.defaultLineHeight / 2 < AP.top ? fP.push(xP(gP, JP.bottom, jP, AP.top)) : JP.bottom < AP.top && PP.elementAtHeight((JP.bottom + AP.top) / 2).type == OP.Text && (JP.bottom = AP.top = (JP.bottom + AP.top) / 2), LP(JP).concat(fP).concat(LP(AP))
          }

          function xP(PP, RP, AP, fP) {
            return new Qf(JP, PP - lP.left, RP - lP.top, Math.max(0, AP - PP), fP - RP)
          }

          function LP(PP) {
            let {
              top: JP,
              bottom: RP,
              horizontal: AP
            } = PP, fP = [];
            for (let sP = 0; sP < AP.length; sP += 2) fP.push(xP(AP[sP], JP, AP[sP + 1], RP));
            return fP
          }

          function HP(JP, RP, AP) {
            let fP = 1e9,
              SP = -1e9,
              GP = [];

            function lP(JP, RP, lP, wP, IP) {
              let vP = PP.coordsAtPos(JP, JP == AP.to ? -2 : 2),
                yP = PP.coordsAtPos(lP, lP == AP.from ? 2 : -2);
              vP && yP && (fP = Math.min(vP.top, yP.top, fP), SP = Math.max(vP.bottom, yP.bottom, SP), IP == wJ.LTR ? GP.push(sP && RP ? gP : vP.left, sP && wP ? jP : yP.right) : GP.push(!sP && wP ? gP : yP.left, !sP && RP ? jP : vP.right))
            }
            let wP = null !== JP && void 0 !== JP ? JP : AP.from,
              IP = null !== RP && void 0 !== RP ? RP : AP.to;
            for (let sP of PP.vAP)
              if (sP.to > wP && sP.from < IP)
                for (let AP = Math.max(sP.from, wP), fP = Math.min(sP.to, IP);;) {
                  let sP = PP.state.doc.lineAt(AP);
                  for (let SP of PP.bidiSpans(sP)) {
                    let PP = SP.from + sP.from,
                      GP = SP.to + sP.from;
                    if (PP >= fP) break;
                    GP > AP && lP(Math.max(PP, AP), null == JP && PP <= wP, Math.min(GP, fP), null == RP && GP >= IP, SP.dir)
                  }
                  if (AP = sP.to + 1, AP >= fP) break
                }
            return 0 == GP.length && lP(wP, null == JP, IP, null == RP, PP.textDirection), {
              top: fP,
              bottom: SP,
              horizontal: GP
            }
          }

          function ZP(PP, JP) {
            let RP = GP.top + (JP ? PP.top : PP.bottom);
            return {
              top: RP,
              bottom: RP,
              horizontal: []
            }
          }
        }(PP, JP, RP)
      }
    }

    function Cf(PP) {
      let JP = PP.scrollDOM.getBoundingClientRect();
      return {
        left: (PP.textDirection == wJ.LTR ? JP.left : JP.right - PP.scrollDOM.clientWidth * PP.scaleX) - PP.scrollDOM.scrollLeft * PP.scaleX,
        top: JP.top - PP.scrollDOM.scrollTop * PP.scaleY
      }
    }

    function Mf(PP, JP, RP, AP) {
      let fP = PP.coordsAtPos(JP, 2 * RP);
      if (!fP) return AP;
      let sP = PP.dom.getBoundingClientRect(),
        SP = (fP.top + fP.bottom) / 2,
        GP = PP.posAtCoords({
          x: sP.left + 1,
          y: SP
        }),
        lP = PP.posAtCoords({
          x: sP.right - 1,
          y: SP
        });
      return null == GP || null == lP ? AP : {
        from: Math.max(AP.from, Math.min(GP, lP)),
        to: Math.min(AP.to, Math.max(GP, lP))
      }
    }
    class Uf {
      constructor(PP, JP) {
        this.view = PP, this.layer = JP, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = {
          read: this.measure.bind(this),
          write: this.draw.bind(this)
        }, this.dom = PP.scrollDOM.appendChild(document.createElement("div")), this.dom.classList.add("cm-layer"), JP.above && this.dom.classList.add("cm-layer-above"), JP.class && this.dom.classList.add(JP.class), this.scale(), this.dom.setAttribute("aria-hidden", "true"), this.setOrder(PP.state), PP.requestMeasure(this.measureReq), JP.mount && JP.mount(this.dom, PP)
      }
      update(PP) {
        PP.startState.facet(tf) != PP.state.facet(tf) && this.setOrder(PP.state), (this.layer.update(PP, this.dom) || PP.geometryChanged) && (this.scale(), PP.view.requestMeasure(this.measureReq))
      }
      docViewUpdate(PP) {
        !1 !== this.layer.updateOnDocViewUpdate && PP.requestMeasure(this.measureReq)
      }
      setOrder(PP) {
        let JP = 0,
          RP = PP.facet(tf);
        for (; JP < RP.length && RP[JP] != this.layer;) JP++;
        this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - JP)
      }
      measure() {
        return this.layer.markers(this.view)
      }
      scale() {
        let {
          scaleX: PP,
          scaleY: JP
        } = this.view;
        PP == this.scaleX && JP == this.scaleY || (this.scaleX = PP, this.scaleY = JP, this.dom.style.transform = `scale(${1/PP}, ${1/JP})`)
      }
      draw(PP) {
        if (PP.length != this.drawn.length || PP.some(((PP, JP) => {
            return RP = PP, AP = this.drawn[JP], !(RP.constructor == AP.constructor && RP.eq(AP));
            var RP, AP
          }))) {
          let JP = this.dom.firstChild,
            RP = 0;
          for (let AP of PP) AP.update && JP && AP.constructor && this.drawn[RP].constructor && AP.update(JP, this.drawn[RP]) ? (JP = JP.nextSibling, RP++) : this.dom.insertBefore(AP.draw(), JP);
          for (; JP;) {
            let PP = JP.nextSibling;
            JP.remove(), JP = PP
          }
          this.drawn = PP, TP.webkit && (this.dom.style.display = this.dom.firstChild ? "" : "none")
        }
      }
      destroy() {
        this.layer.destroy && this.layer.destroy(this.dom, this.view), this.dom.remove()
      }
    }
    const tf = AP.n.define();

    function bf(PP) {
      return [bJ.define((JP => new Uf(JP, PP))), tf.of(PP)]
    }
    const Vf = AP.n.define({
      combine: PP => (0, AP.U)(PP, {
        cursorBlinkRate: 1200,
        drawRangeCursor: !0,
        iosSelectionHandles: !0
      }, {
        cursorBlinkRate: (PP, JP) => Math.min(PP, JP),
        drawRangeCursor: (PP, JP) => PP || JP
      })
    });

    function Ef() {
      let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Vf.of(PP), Ps, As, fs, eJ.of(!0)]
    }

    function uf(PP) {
      return PP.startState.facet(Vf) != PP.state.facet(Vf)
    }
    const Ps = bf({
      above: !0,
      markers(PP) {
        let {
          state: JP
        } = PP, RP = JP.facet(Vf), fP = [];
        for (let sP of JP.selection.Dp) {
          let SP = sP == JP.selection.main;
          if (sP.empty || RP.drawRangeCursor && !(SP && TP.ios && RP.iosSelectionHandles)) {
            let JP = SP ? "cm-cursor cm-cursor-primary" : "cm-cursor cm-cursor-secondary",
              RP = sP.empty ? sP : AP.g.cursor(sP.head, sP.assoc);
            for (let AP of Qf.forRange(PP, JP, RP)) fP.push(AP)
          }
        }
        return fP
      },
      update(PP, JP) {
        PP.transactions.some((PP => PP.selection)) && (JP.style.animationName = "cm-blink" == JP.style.animationName ? "cm-blink2" : "cm-blink");
        let RP = uf(PP);
        return RP && Rs(PP.state, JP), PP.docChanged || PP.selectionSet || RP
      },
      mount(PP, JP) {
        Rs(JP.state, PP)
      },
      class: "cm-cursorLayer"
    });

    function Rs(PP, JP) {
      JP.style.animationDuration = PP.facet(Vf).cursorBlinkRate + "ms"
    }
    const As = bf({
        above: !1,
        markers(PP) {
          let JP = [],
            {
              main: RP,
              Dp: fP
            } = PP.state.selection;
          for (let AP of fP)
            if (!AP.empty)
              for (let RP of Qf.forRange(PP, "cm-selectionBackground", AP)) JP.push(RP);
          if (TP.ios && !RP.empty && PP.state.facet(Vf).iosSelectionHandles) {
            for (let fP of Qf.forRange(PP, "cm-selectionHandle cm-selectionHandle-start", AP.g.cursor(RP.from, 1))) JP.push(fP);
            for (let fP of Qf.forRange(PP, "cm-selectionHandle cm-selectionHandle-end", AP.g.cursor(RP.to, 1))) JP.push(fP)
          }
          return JP
        },
        update: (PP, JP) => PP.docChanged || PP.selectionSet || PP.viewportChanged || uf(PP),
        class: "cm-selectionLayer"
      }),
      fs = AP.s.highest(af.theme({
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
      ss = AP.D.define({
        map: (PP, JP) => null == PP ? null : JP.mapPos(PP)
      }),
      Ss = AP.H.define({
        create: () => null,
        update: (PP, JP) => (null != PP && (PP = JP.changes.mapPos(PP)), JP.effects.reduce(((PP, JP) => JP.is(ss) ? JP.value : PP), PP))
      }),
      Gs = bJ.fromClass(class {
        constructor(PP) {
          this.view = PP, this.cursor = null, this.measureReq = {
            read: this.readPos.bind(this),
            write: this.drawCursor.bind(this)
          }
        }
        update(PP) {
          var JP;
          let RP = PP.state.field(Ss);
          null == RP ? null != this.cursor && (null === (JP = this.cursor) || void 0 === JP || JP.remove(), this.cursor = null) : (this.cursor || (this.cursor = this.view.scrollDOM.appendChild(document.createElement("div")), this.cursor.className = "cm-dropCursor"), (PP.startState.field(Ss) != RP || PP.docChanged || PP.geometryChanged) && this.view.requestMeasure(this.measureReq))
        }
        readPos() {
          let {
            view: PP
          } = this, JP = PP.state.field(Ss), RP = null != JP && PP.coordsAtPos(JP);
          if (!RP) return null;
          let AP = PP.scrollDOM.getBoundingClientRect();
          return {
            left: RP.left - AP.left + PP.scrollDOM.scrollLeft * PP.scaleX,
            top: RP.top - AP.top + PP.scrollDOM.scrollTop * PP.scaleY,
            height: RP.bottom - RP.top
          }
        }
        drawCursor(PP) {
          if (this.cursor) {
            let {
              scaleX: JP,
              scaleY: RP
            } = this.view;
            PP ? (this.cursor.style.left = PP.left / JP + "px", this.cursor.style.top = PP.top / RP + "px", this.cursor.style.height = PP.height / RP + "px") : this.cursor.style.left = "-100000px"
          }
        }
        destroy() {
          this.cursor && this.cursor.remove()
        }
        setDropPos(PP) {
          this.view.state.field(Ss) != PP && this.view.dispatch({
            effects: ss.of(PP)
          })
        }
      }, {
        eventObservers: {
          dragover(PP) {
            this.setDropPos(this.view.posAtCoords({
              x: PP.clientX,
              y: PP.clientY
            }))
          },
          dragleave(PP) {
            PP.target != this.view.contentDOM && this.view.contentDOM.contains(PP.relatedTarget) || this.setDropPos(null)
          },
          dragend() {
            this.setDropPos(null)
          },
          drop() {
            this.setDropPos(null)
          }
        }
      });

    function ls() {
      return [Ss, Gs]
    }

    function ws(PP, JP, RP, AP, fP) {
      JP.lastIndex = 0;
      for (let sP, SP = PP.iterRange(RP, AP), GP = RP; !SP.next().done; GP += SP.value.length)
        if (!SP.lineBreak)
          for (; sP = JP.exec(SP.value);) fP(GP + sP.index, sP)
    }
    class Is {
      constructor(PP) {
        const {
          regexp: JP,
          decoration: RP,
          decorate: AP,
          boundary: fP,
          maxLength: sP = 1e3
        } = PP;
        if (!JP.global) throw new RangeError("The regular expression given to MatchDecorator should have its 'g' flag set");
        if (this.regexp = JP, AP) this.addMatch = (PP, JP, RP, fP) => AP(fP, RP, RP + PP[0].length, PP, JP);
        else if ("function" == typeof RP) this.addMatch = (PP, JP, AP, fP) => {
          let sP = RP(PP, JP, AP);
          sP && fP(AP, AP + PP[0].length, sP)
        };
        else {
          if (!RP) throw new RangeError("Either 'decorate' or 'decoration' should be provided to MatchDecorator");
          this.addMatch = (PP, JP, AP, fP) => fP(AP, AP + PP[0].length, RP)
        }
        this.boundary = fP, this.maxLength = sP
      }
      createDeco(PP) {
        let JP = new AP.w,
          RP = JP.add.bind(JP);
        for (let {
            from: AP,
            to: fP
          }
          of
          function(PP, JP) {
            let RP = PP.vAP;
            if (1 == RP.length && RP[0].from == PP.viewport.from && RP[0].to == PP.viewport.to) return RP;
            let AP = [];
            for (let {
                from: fP,
                to: sP
              }
              of RP) fP = Math.max(PP.state.doc.lineAt(fP).from, fP - JP), sP = Math.min(PP.state.doc.lineAt(sP).to, sP + JP), AP.length && AP[AP.length - 1].to >= fP ? AP[AP.length - 1].to = sP : AP.push({
              from: fP,
              to: sP
            });
            return AP
          }(PP, this.maxLength)) ws(PP.state.doc, this.regexp, AP, fP, ((JP, AP) => this.addMatch(AP, PP, JP, RP)));
        return JP.finish()
      }
      updateDeco(PP, JP) {
        let RP = 1e9,
          AP = -1;
        return PP.docChanged && PP.changes.iterChanges(((JP, fP, sP, SP) => {
          SP >= PP.view.viewport.from && sP <= PP.view.viewport.to && (RP = Math.min(sP, RP), AP = Math.max(SP, AP))
        })), PP.viewportMoved || AP - RP > 1e3 ? this.createDeco(PP.view) : AP > -1 ? this.updateRange(PP.view, JP.map(PP.changes), RP, AP) : JP
      }
      updateRange(PP, JP, RP, AP) {
        for (let fP of PP.vAP) {
          let sP = Math.max(fP.from, RP),
            SP = Math.min(fP.to, AP);
          if (SP >= sP) {
            let RP = PP.state.doc.lineAt(sP),
              AP = RP.to < SP ? PP.state.doc.lineAt(SP) : RP,
              GP = Math.max(fP.from, RP.from),
              lP = Math.min(fP.to, AP.to);
            if (this.boundary) {
              for (; sP > RP.from; sP--)
                if (this.boundary.test(RP.text[sP - 1 - RP.from])) {
                  GP = sP;
                  break
                } for (; SP < AP.to; SP++)
                if (this.boundary.test(AP.text[SP - AP.from])) {
                  lP = SP;
                  break
                }
            }
            let wP, IP = [],
              gP = (PP, JP, RP) => IP.push(RP.range(PP, JP));
            if (RP == AP)
              for (this.regexp.lastIndex = GP - RP.from;
                (wP = this.regexp.exec(RP.text)) && wP.index < lP - RP.from;) this.addMatch(wP, PP, wP.index + RP.from, gP);
            else ws(PP.state.doc, this.regexp, GP, lP, ((JP, RP) => this.addMatch(RP, PP, JP, gP)));
            JP = JP.update({
              filterFrom: GP,
              filterTo: lP,
              filter: (PP, JP) => PP < GP || JP > lP,
              add: IP
            })
          }
        }
        return JP
      }
    }
    const gs = null != /x/.unicode ? "gu" : "g",
      vs = new RegExp("[\0-\b\n-\x1f\x7f-\x9f\xad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]", gs),
      ys = {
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
    let zs = null;
    const ps = AP.n.define({
      combine(PP) {
        let JP = (0, AP.U)(PP, {
          render: null,
          specialChars: vs,
          addSpecialChars: null
        });
        return (JP.replaceTabs = ! function() {
          var PP;
          if (null == zs && "undefined" != typeof document && document.body) {
            let JP = document.body.style;
            zs = null != (null !== (PP = JP.tabSize) && void 0 !== PP ? PP : JP.MozTabSize)
          }
          return zs || !1
        }()) && (JP.specialChars = new RegExp("\t|" + JP.specialChars.source, gs)), JP.addSpecialChars && (JP.specialChars = new RegExp(JP.specialChars.source + "|" + JP.addSpecialChars.source, gs)), JP
      }
    });

    function xs() {
      let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [ps.of(PP), Ls || (Ls = bJ.fromClass(class {
        constructor(PP) {
          this.view = PP, this.BA = rP.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(PP.state.facet(ps)), this.BA = this.decorator.createDeco(PP)
        }
        makeDecorator(PP) {
          return new Is({
            regexp: PP.specialChars,
            decoration: (JP, RP, fP) => {
              let {
                doc: sP
              } = RP.state, SP = (0, AP.P)(JP[0], 0);
              if (9 == SP) {
                let PP = sP.lineAt(fP),
                  JP = RP.state.tabSize,
                  SP = (0, AP.X)(PP.text, JP, fP - PP.from);
                return rP.replace({
                  widget: new Zs((JP - SP % JP) * this.view.defaultCharacterWidth / this.view.scaleX)
                })
              }
              return this.decorationCache[SP] || (this.decorationCache[SP] = rP.replace({
                widget: new Hs(PP, SP)
              }))
            },
            boundary: PP.replaceTabs ? void 0 : /[^]/
          })
        }
        update(PP) {
          let JP = PP.state.facet(ps);
          PP.startState.facet(ps) != JP ? (this.decorator = this.makeDecorator(JP), this.BA = this.decorator.createDeco(PP.view)) : this.BA = this.decorator.updateDeco(PP, this.BA)
        }
      }, {
        BA: PP => PP.BA
      }))]
    }
    let Ls = null;
    class Hs extends mP {
      constructor(PP, JP) {
        super(), this.options = PP, this.code = JP
      }
      eq(PP) {
        return PP.code == this.code
      }
      toDOM(PP) {
        let JP = function(PP) {
            return PP >= 32 ? "\u2022" : 10 == PP ? "\u2424" : String.fromCharCode(9216 + PP)
          }(this.code),
          RP = PP.state.phrase("Control character") + " " + (ys[this.code] || "0x" + this.code.toString(16)),
          AP = this.options.render && this.options.render(this.code, RP, JP);
        if (AP) return AP;
        let fP = document.createElement("span");
        return fP.textContent = JP, fP.title = RP, fP.setAttribute("aria-label", RP), fP.className = "cm-specialChar", fP
      }
      ignoreEvent() {
        return !1
      }
    }
    class Zs extends mP {
      constructor(PP) {
        super(), this.width = PP
      }
      eq(PP) {
        return PP.width == this.width
      }
      toDOM() {
        let PP = document.createElement("span");
        return PP.textContent = "\t", PP.className = "cm-tab", PP.style.width = this.width + "px", PP
      }
      ignoreEvent() {
        return !1
      }
    }

    function ns() {
      return Ts
    }
    const Ds = rP.line({
        class: "cm-activeLine"
      }),
      Ts = bJ.fromClass(class {
        constructor(PP) {
          this.BA = this.getDeco(PP)
        }
        update(PP) {
          (PP.docChanged || PP.selectionSet) && (this.BA = this.getDeco(PP.view))
        }
        getDeco(PP) {
          let JP = -1,
            RP = [];
          for (let AP of PP.state.selection.Dp) {
            let fP = PP.lineBlockAt(AP.head);
            fP.from > JP && (RP.push(Ds.range(fP.from)), JP = fP.from)
          }
          return rP.set(RP)
        }
      }, {
        BA: PP => PP.BA
      });
    class hs extends mP {
      constructor(PP) {
        super(), this.content = PP
      }
      toDOM(PP) {
        let JP = document.createElement("span");
        return JP.className = "cm-placeholder", JP.style.pointerEvents = "none", JP.appendChild("string" == typeof this.content ? document.createTextNode(this.content) : "function" == typeof this.content ? this.content(PP) : this.content.cloneNode(!0)), JP.setAttribute("aria-hidden", "true"), JP
      }
      coordsAt(PP) {
        let JP = PP.firstChild ? KP(PP.firstChild) : [];
        if (!JP.length) return null;
        let RP = window.getComputedStyle(PP.parentNode),
          AP = tP(JP[0], "rtl" != RP.direction),
          fP = parseInt(RP.lineHeight);
        return AP.bottom - AP.top > 1.5 * fP ? {
          left: AP.left,
          right: AP.right,
          top: AP.top,
          bottom: AP.top + fP
        } : AP
      }
      ignoreEvent() {
        return !1
      }
    }

    function as(PP) {
      let JP = bJ.fromClass(class {
        constructor(JP) {
          this.view = JP, this.placeholder = PP ? rP.set([rP.widget({
            widget: new hs(PP),
            side: 1
          }).range(0)]) : rP.none
        }
        get BA() {
          return this.view.state.doc.length ? rP.none : this.placeholder
        }
      }, {
        BA: PP => PP.BA
      });
      return "string" == typeof PP ? [JP, af.contentAttributes.of({
        "aria-placeholder": PP
      })] : JP
    }
    const Ys = 2e3;

    function is(PP, JP) {
      let RP = PP.posAtCoords({
          x: JP.clientX,
          y: JP.clientY
        }, !1),
        fP = PP.state.doc.lineAt(RP),
        sP = RP - fP.from,
        SP = sP > Ys ? -1 : sP == fP.length ? function(PP, JP) {
          let RP = PP.coordsAtPos(PP.viewport.from);
          return RP ? Math.round(Math.abs((RP.left - JP) / PP.defaultCharacterWidth)) : -1
        }(PP, JP.clientX) : (0, AP.X)(fP.text, PP.state.tabSize, RP - fP.from);
      return {
        line: fP.number,
        col: SP,
        off: sP
      }
    }

    function Ws(PP, JP) {
      let RP = is(PP, JP),
        fP = PP.state.selection;
      return RP ? {
        update(PP) {
          if (PP.docChanged) {
            let JP = PP.changes.mapPos(PP.startState.doc.line(RP.line).from),
              AP = PP.state.doc.lineAt(JP);
            RP = {
              line: AP.number,
              col: RP.col,
              off: Math.min(RP.off, AP.length)
            }, fP = fP.map(PP.changes)
          }
        },
        get(JP, sP, SP) {
          let GP = is(PP, JP);
          if (!GP) return fP;
          let lP = function(PP, JP, RP) {
            let fP = Math.min(JP.line, RP.line),
              sP = Math.max(JP.line, RP.line),
              SP = [];
            if (JP.off > Ys || RP.off > Ys || JP.col < 0 || RP.col < 0) {
              let GP = Math.min(JP.off, RP.off),
                lP = Math.max(JP.off, RP.off);
              for (let JP = fP; JP <= sP; JP++) {
                let RP = PP.doc.line(JP);
                RP.length <= lP && SP.push(AP.g.range(RP.from + GP, RP.to + lP))
              }
            } else {
              let GP = Math.min(JP.col, RP.col),
                lP = Math.max(JP.col, RP.col);
              for (let JP = fP; JP <= sP; JP++) {
                let RP = PP.doc.line(JP),
                  fP = (0, AP._)(RP.text, GP, PP.tabSize, !0);
                if (fP < 0) SP.push(AP.g.cursor(RP.to));
                else {
                  let JP = (0, AP._)(RP.text, lP, PP.tabSize);
                  SP.push(AP.g.range(RP.from + fP, RP.from + JP))
                }
              }
            }
            return SP
          }(PP.state, RP, GP);
          return lP.length ? SP ? AP.g.create(lP.concat(fP.Dp)) : AP.g.create(lP) : fP
        }
      } : null
    }

    function ms(PP) {
      let JP = (null === PP || void 0 === PP ? void 0 : PP.eventFilter) || (PP => PP.altKey && 0 == PP.button);
      return af.mouseSelectionStyle.of(((PP, RP) => JP(RP) ? Ws(PP, RP) : null))
    }
    const Os = {
        Alt: [18, PP => !!PP.altKey],
        Control: [17, PP => !!PP.ctrlKey],
        Shift: [16, PP => !!PP.shiftKey],
        Meta: [91, PP => !!PP.metaKey]
      },
      rs = {
        style: "cursor: crosshair"
      };

    function Xs() {
      let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        [JP, RP] = Os[PP.key || "Alt"],
        AP = bJ.fromClass(class {
          constructor(PP) {
            this.view = PP, this.isDown = !1
          }
          set(PP) {
            this.isDown != PP && (this.isDown = PP, this.view.update([]))
          }
        }, {
          eventObservers: {
            keydown(PP) {
              this.set(PP.keyCode == JP || RP(PP))
            },
            keyup(PP) {
              PP.keyCode != JP && RP(PP) || this.set(!1)
            },
            mousemove(PP) {
              this.set(RP(PP))
            }
          }
        });
      return [AP, af.contentAttributes.of((PP => {
        var JP;
        return (null === (JP = PP.plugin(AP)) || void 0 === JP ? void 0 : JP.isDown) ? rs : null
      }))]
    }
    const os = "-10000px";
    class Ns {
      constructor(PP, JP, RP, AP) {
        this.facet = JP, this.createTooltipView = RP, this.removeTooltipView = AP, this.input = PP.state.facet(JP), this.tooltips = this.input.filter((PP => PP));
        let fP = null;
        this.tooltipViews = this.tooltips.map((PP => fP = RP(PP, fP)))
      }
      update(PP, JP) {
        var RP;
        let AP = PP.state.facet(this.facet),
          fP = AP.filter((PP => PP));
        if (AP === this.input) {
          for (let JP of this.tooltipViews) JP.update && JP.update(PP);
          return !1
        }
        let sP = [],
          SP = JP ? [] : null;
        for (let GP = 0; GP < fP.length; GP++) {
          let RP = fP[GP],
            AP = -1;
          if (RP) {
            for (let PP = 0; PP < this.tooltips.length; PP++) {
              let JP = this.tooltips[PP];
              JP && JP.create == RP.create && (AP = PP)
            }
            if (AP < 0) sP[GP] = this.createTooltipView(RP, GP ? sP[GP - 1] : null), SP && (SP[GP] = !!RP.above);
            else {
              let RP = sP[GP] = this.tooltipViews[AP];
              SP && (SP[GP] = JP[AP]), RP.update && RP.update(PP)
            }
          }
        }
        for (let GP of this.tooltipViews) sP.indexOf(GP) < 0 && (this.removeTooltipView(GP), null === (RP = GP.destroy) || void 0 === RP || RP.call(GP));
        return JP && (SP.forEach(((PP, RP) => JP[RP] = PP)), JP.length = SP.length), this.input = AP, this.tooltips = fP, this.tooltipViews = sP, !0
      }
    }

    function cs(PP) {
      let JP = PP.dom.ownerDocument.documentElement;
      return {
        top: 0,
        left: 0,
        bottom: JP.clientHeight,
        right: JP.clientWidth
      }
    }
    const Fs = AP.n.define({
        combine: PP => {
          var JP, RP, AP;
          return {
            position: TP.ios ? "absolute" : (null === (JP = PP.find((PP => PP.position))) || void 0 === JP ? void 0 : JP.position) || "fixed",
            parent: (null === (RP = PP.find((PP => PP.parent))) || void 0 === RP ? void 0 : RP.parent) || null,
            tooltipSpace: (null === (AP = PP.find((PP => PP.tooltipSpace))) || void 0 === AP ? void 0 : AP.tooltipSpace) || cs
          }
        }
      }),
      ks = new WeakMap,
      qs = bJ.fromClass(class {
        constructor(PP) {
          this.view = PP, this.above = [], this.inView = !0, this.madeAbsolute = !1, this.lastTransaction = 0, this.measureTimeout = -1;
          let JP = PP.state.facet(Fs);
          this.position = JP.position, this.parent = JP.parent, this.classes = PP.themeClasses, this.createContainer(), this.measureReq = {
            read: this.readMeasure.bind(this),
            write: this.writeMeasure.bind(this),
            key: this
          }, this.resizeObserver = "function" == typeof ResizeObserver ? new ResizeObserver((() => this.measureSoon())) : null, this.manager = new Ns(PP, Bs, ((PP, JP) => this.createTooltip(PP, JP)), (PP => {
            this.resizeObserver && this.resizeObserver.unobserve(PP.dom), PP.dom.remove()
          })), this.above = this.manager.tooltips.map((PP => !!PP.above)), this.intersectionObserver = "function" == typeof IntersectionObserver ? new IntersectionObserver((PP => {
            Date.now() > this.lastTransaction - 50 && PP.length > 0 && PP[PP.length - 1].intersectionRatio < 1 && this.measureSoon()
          }), {
            threshold: [1]
          }) : null, this.observeIntersection(), PP.win.addEventListener("resize", this.measureSoon = this.measureSoon.bind(this)), this.maybeMeasure()
        }
        createContainer() {
          this.parent ? (this.container = document.createElement("div"), this.container.style.position = "relative", this.container.className = this.view.themeClasses, this.parent.appendChild(this.container)) : this.container = this.view.dom
        }
        observeIntersection() {
          if (this.intersectionObserver) {
            this.intersectionObserver.disconnect();
            for (let PP of this.manager.tooltipViews) this.intersectionObserver.observe(PP.dom)
          }
        }
        measureSoon() {
          this.measureTimeout < 0 && (this.measureTimeout = setTimeout((() => {
            this.measureTimeout = -1, this.maybeMeasure()
          }), 50))
        }
        update(PP) {
          PP.transactions.length && (this.lastTransaction = Date.now());
          let JP = this.manager.update(PP, this.above);
          JP && this.observeIntersection();
          let RP = JP || PP.geometryChanged,
            AP = PP.state.facet(Fs);
          if (AP.position != this.position && !this.madeAbsolute) {
            this.position = AP.position;
            for (let PP of this.manager.tooltipViews) PP.dom.style.position = this.position;
            RP = !0
          }
          if (AP.parent != this.parent) {
            this.parent && this.container.remove(), this.parent = AP.parent, this.createContainer();
            for (let PP of this.manager.tooltipViews) this.container.appendChild(PP.dom);
            RP = !0
          } else this.parent && this.view.themeClasses != this.classes && (this.classes = this.container.className = this.view.themeClasses);
          RP && this.maybeMeasure()
        }
        createTooltip(PP, JP) {
          let RP = PP.create(this.view),
            AP = JP ? JP.dom : null;
          if (RP.dom.classList.add("cm-tooltip"), PP.arrow && !RP.dom.querySelector(".cm-tooltip > .cm-tooltip-arrow")) {
            let PP = document.createElement("div");
            PP.className = "cm-tooltip-arrow", RP.dom.appendChild(PP)
          }
          return RP.dom.style.position = this.position, RP.dom.style.top = os, RP.dom.style.left = "0px", this.container.insertBefore(RP.dom, AP), RP.mount && RP.mount(this.view), this.resizeObserver && this.resizeObserver.observe(RP.dom), RP
        }
        destroy() {
          var PP, JP, RP;
          this.view.win.removeEventListener("resize", this.measureSoon);
          for (let AP of this.manager.tooltipViews) AP.dom.remove(), null === (PP = AP.destroy) || void 0 === PP || PP.call(AP);
          this.parent && this.container.remove(), null === (JP = this.resizeObserver) || void 0 === JP || JP.disconnect(), null === (RP = this.intersectionObserver) || void 0 === RP || RP.disconnect(), clearTimeout(this.measureTimeout)
        }
        readMeasure() {
          let PP = 1,
            JP = 1,
            RP = !1;
          if ("fixed" == this.position && this.manager.tooltipViews.length) {
            let {
              dom: PP
            } = this.manager.tooltipViews[0];
            if (TP.safari) {
              let JP = PP.getBoundingClientRect();
              RP = Math.abs(JP.top + 1e4) > 1 || Math.abs(JP.left) > 1
            } else RP = !!PP.offsetParent && PP.offsetParent != this.container.ownerDocument.body
          }
          if (RP || "absolute" == this.position)
            if (this.parent) {
              let RP = this.parent.getBoundingClientRect();
              RP.width && RP.height && (PP = RP.width / this.parent.offsetWidth, JP = RP.height / this.parent.offsetHeight)
            } else({
              scaleX: PP,
              scaleY: JP
            } = this.view.viewState);
          let AP = this.view.scrollDOM.getBoundingClientRect(),
            fP = GR(this.view);
          return {
            visible: {
              left: AP.left + fP.left,
              top: AP.top + fP.top,
              right: AP.right - fP.right,
              bottom: AP.bottom - fP.bottom
            },
            parent: this.parent ? this.container.getBoundingClientRect() : this.view.dom.getBoundingClientRect(),
            pos: this.manager.tooltips.map(((PP, JP) => {
              let RP = this.manager.tooltipViews[JP];
              return RP.getCoords ? RP.getCoords(PP.pos) : this.view.coordsAtPos(PP.pos)
            })),
            size: this.manager.tooltipViews.map((PP => {
              let {
                dom: JP
              } = PP;
              return JP.getBoundingClientRect()
            })),
            space: this.view.state.facet(Fs).tooltipSpace(this.view),
            scaleX: PP,
            scaleY: JP,
            makeAbsolute: RP
          }
        }
        writeMeasure(PP) {
          var JP;
          if (PP.makeAbsolute) {
            this.madeAbsolute = !0, this.position = "absolute";
            for (let PP of this.manager.tooltipViews) PP.dom.style.position = "absolute"
          }
          let {
            visible: RP,
            space: AP,
            scaleX: fP,
            scaleY: sP
          } = PP, SP = [];
          for (let GP = 0; GP < this.manager.tooltips.length; GP++) {
            let lP = this.manager.tooltips[GP],
              wP = this.manager.tooltipViews[GP],
              {
                dom: IP
              } = wP,
              gP = PP.pos[GP],
              jP = PP.size[GP];
            if (!gP || !1 !== lP.clip && (gP.bottom <= Math.max(RP.top, AP.top) || gP.top >= Math.min(RP.bottom, AP.bottom) || gP.right < Math.max(RP.left, AP.left) - .1 || gP.left > Math.min(RP.right, AP.right) + .1)) {
              IP.style.top = os;
              continue
            }
            let vP = lP.arrow ? wP.dom.querySelector(".cm-tooltip-arrow") : null,
              yP = vP ? 7 : 0,
              zP = jP.right - jP.left,
              pP = null !== (JP = ks.get(wP)) && void 0 !== JP ? JP : jP.bottom - jP.top,
              xP = wP.offset || Ks,
              LP = this.view.textDirection == wJ.LTR,
              HP = jP.width > AP.right - AP.left ? LP ? AP.left : AP.right - jP.width : LP ? Math.max(AP.left, Math.min(gP.left - (vP ? 14 : 0) + xP.x, AP.right - zP)) : Math.min(Math.max(AP.left, gP.left - zP + (vP ? 14 : 0) - xP.x), AP.right - zP),
              ZP = this.above[GP];
            !lP.strictSide && (ZP ? gP.top - pP - yP - xP.y < AP.top : gP.bottom + pP + yP + xP.y > AP.bottom) && ZP == AP.bottom - gP.bottom > gP.top - AP.top && (ZP = this.above[GP] = !ZP);
            let nP = (ZP ? gP.top - AP.top : AP.bottom - gP.bottom) - yP;
            if (nP < pP && !1 !== wP.resize) {
              if (nP < this.view.defaultLineHeight) {
                IP.style.top = os;
                continue
              }
              ks.set(wP, pP), IP.style.height = (pP = nP) / sP + "px"
            } else IP.style.height && (IP.style.height = "");
            let DP = ZP ? gP.top - pP - yP - xP.y : gP.bottom + yP + xP.y,
              TP = HP + zP;
            if (!0 !== wP.overlap)
              for (let PP of SP) PP.left < TP && PP.right > HP && PP.top < DP + pP && PP.bottom > DP && (DP = ZP ? PP.top - pP - 2 - yP : PP.bottom + yP + 2);
            if ("absolute" == this.position ? (IP.style.top = (DP - PP.parent.top) / sP + "px", es(IP, (HP - PP.parent.left) / fP)) : (IP.style.top = DP / sP + "px", es(IP, HP / fP)), vP) {
              let PP = gP.left + (LP ? xP.x : -xP.x) - (HP + 14 - 7);
              vP.style.left = PP / fP + "px"
            }!0 !== wP.overlap && SP.push({
              left: HP,
              top: DP,
              right: TP,
              bottom: DP + pP
            }), IP.classList.toggle("cm-tooltip-above", ZP), IP.classList.toggle("cm-tooltip-below", !ZP), wP.positioned && wP.positioned(PP.space)
          }
        }
        maybeMeasure() {
          if (this.manager.tooltips.length && (this.view.inView && this.view.requestMeasure(this.measureReq), this.inView != this.view.inView && (this.inView = this.view.inView, !this.inView)))
            for (let PP of this.manager.tooltipViews) PP.dom.style.top = os
        }
      }, {
        eventObservers: {
          scroll() {
            this.maybeMeasure()
          }
        }
      });

    function es(PP, JP) {
      let RP = parseInt(PP.style.left, 10);
      (isNaN(RP) || Math.abs(JP - RP) > 1) && (PP.style.left = JP + "px")
    }
    const ds = af.baseTheme({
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
      Ks = {
        x: 0,
        y: 0
      },
      Bs = AP.n.define({
        enables: [qs, ds]
      }),
      Qs = AP.n.define({
        combine: PP => PP.reduce(((PP, JP) => PP.concat(JP)), [])
      });
    class Cs {
      static create(PP) {
        return new Cs(PP)
      }
      constructor(PP) {
        this.view = PP, this.mounted = !1, this.dom = document.createElement("div"), this.dom.classList.add("cm-tooltip-hover"), this.manager = new Ns(PP, Qs, ((PP, JP) => this.createHostedView(PP, JP)), (PP => PP.dom.remove()))
      }
      createHostedView(PP, JP) {
        let RP = PP.create(this.view);
        return RP.dom.classList.add("cm-tooltip-section"), this.dom.insertBefore(RP.dom, JP ? JP.dom.nextSibling : this.dom.firstChild), this.mounted && RP.mount && RP.mount(this.view), RP
      }
      mount(PP) {
        for (let JP of this.manager.tooltipViews) JP.mount && JP.mount(PP);
        this.mounted = !0
      }
      positioned(PP) {
        for (let JP of this.manager.tooltipViews) JP.positioned && JP.positioned(PP)
      }
      update(PP) {
        this.manager.update(PP)
      }
      destroy() {
        var PP;
        for (let JP of this.manager.tooltipViews) null === (PP = JP.destroy) || void 0 === PP || PP.call(JP)
      }
      passProp(PP) {
        let JP;
        for (let RP of this.manager.tooltipViews) {
          let AP = RP[PP];
          if (void 0 !== AP)
            if (void 0 === JP) JP = AP;
            else if (JP !== AP) return
        }
        return JP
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
    const Ms = Bs.compute([Qs], (PP => {
      let JP = PP.facet(Qs);
      return 0 === JP.length ? null : {
        pos: Math.min(...JP.map((PP => PP.pos))),
        end: Math.max(...JP.map((PP => {
          var JP;
          return null !== (JP = PP.end) && void 0 !== JP ? JP : PP.pos
        }))),
        create: Cs.create,
        above: JP[0].above,
        arrow: JP.some((PP => PP.arrow))
      }
    }));
    class Us {
      constructor(PP, JP, RP, AP, fP) {
        this.view = PP, this.source = JP, this.field = RP, this.setHover = AP, this.hoverTime = fP, this.hoverTimeout = -1, this.restartTimeout = -1, this.pending = null, this.lastMove = {
          x: 0,
          y: 0,
          target: PP.dom,
          time: 0
        }, this.checkHover = this.checkHover.bind(this), PP.dom.addEventListener("mouseleave", this.mouseleave = this.mouseleave.bind(this)), PP.dom.addEventListener("mousemove", this.mousemove = this.mousemove.bind(this))
      }
      update() {
        this.pending && (this.pending = null, clearTimeout(this.restartTimeout), this.restartTimeout = setTimeout((() => this.startHover()), 20))
      }
      get active() {
        return this.view.state.field(this.field)
      }
      checkHover() {
        if (this.hoverTimeout = -1, this.active.length) return;
        let PP = Date.now() - this.lastMove.time;
        PP < this.hoverTime ? this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime - PP) : this.startHover()
      }
      startHover() {
        clearTimeout(this.restartTimeout);
        let {
          view: PP,
          lastMove: JP
        } = this, RP = PP.docView.tile.nearest(JP.target);
        if (!RP) return;
        let AP, fP = 1;
        if (RP.isWidget()) AP = RP.posAtStart;
        else {
          if (AP = PP.posAtCoords(JP), null == AP) return;
          let RP = PP.coordsAtPos(AP);
          if (!RP || JP.y < RP.top || JP.y > RP.bottom || JP.x < RP.left - PP.defaultCharacterWidth || JP.x > RP.right + PP.defaultCharacterWidth) return;
          let sP = PP.bidiSpans(PP.state.doc.lineAt(AP)).find((PP => PP.from <= AP && PP.to >= AP)),
            SP = sP && sP.dir == wJ.RTL ? -1 : 1;
          fP = JP.x < RP.left ? -SP : SP
        }
        let sP = this.source(PP, AP, fP);
        if (null === sP || void 0 === sP ? void 0 : sP.then) {
          let JP = this.pending = {
            pos: AP
          };
          sP.then((RP => {
            this.pending == JP && (this.pending = null, !RP || Array.isArray(RP) && !RP.length || PP.dispatch({
              effects: this.setHover.of(Array.isArray(RP) ? RP : [RP])
            }))
          }), (JP => CJ(PP.state, JP, "hover tooltip")))
        } else !sP || Array.isArray(sP) && !sP.length || PP.dispatch({
          effects: this.setHover.of(Array.isArray(sP) ? sP : [sP])
        })
      }
      get tooltip() {
        let PP = this.view.plugin(qs),
          JP = PP ? PP.manager.tooltips.findIndex((PP => PP.create == Cs.create)) : -1;
        return JP > -1 ? PP.manager.tooltipViews[JP] : null
      }
      mousemove(PP) {
        var JP, RP;
        this.lastMove = {
          x: PP.clientX,
          y: PP.clientY,
          target: PP.target,
          time: Date.now()
        }, this.hoverTimeout < 0 && (this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime));
        let {
          active: AP,
          tooltip: fP
        } = this;
        if (AP.length && fP && ! function(PP, JP) {
            let RP, {
              left: AP,
              right: fP,
              top: sP,
              bottom: SP
            } = PP.getBoundingClientRect();
            if (RP = PP.querySelector(".cm-tooltip-arrow")) {
              let PP = RP.getBoundingClientRect();
              sP = Math.min(PP.top, sP), SP = Math.max(PP.bottom, SP)
            }
            return JP.clientX >= AP - ts && JP.clientX <= fP + ts && JP.clientY >= sP - ts && JP.clientY <= SP + ts
          }(fP.dom, PP) || this.pending) {
          let {
            pos: fP
          } = AP[0] || this.pending, sP = null !== (RP = null === (JP = AP[0]) || void 0 === JP ? void 0 : JP.end) && void 0 !== RP ? RP : fP;
          (fP == sP ? this.view.posAtCoords(this.lastMove) == fP : function(PP, JP, RP, AP, fP) {
            let sP = PP.scrollDOM.getBoundingClientRect(),
              SP = PP.documentTop + PP.documentPadding.top + PP.contentHeight;
            if (sP.left > AP || sP.right < AP || sP.top > fP || Math.min(sP.bottom, SP) < fP) return !1;
            let GP = PP.posAtCoords({
              x: AP,
              y: fP
            }, !1);
            return GP >= JP && GP <= RP
          }(this.view, fP, sP, PP.clientX, PP.clientY)) || (this.view.dispatch({
            effects: this.setHover.of([])
          }), this.pending = null)
        }
      }
      mouseleave(PP) {
        clearTimeout(this.hoverTimeout), this.hoverTimeout = -1;
        let {
          active: JP
        } = this;
        if (JP.length) {
          let {
            tooltip: JP
          } = this;
          JP && JP.dom.contains(PP.relatedTarget) ? this.watchTooltipLeave(JP.dom) : this.view.dispatch({
            effects: this.setHover.of([])
          })
        }
      }
      watchTooltipLeave(PP) {
        let JP = RP => {
          PP.removeEventListener("mouseleave", JP), this.active.length && !this.view.dom.contains(RP.relatedTarget) && this.view.dispatch({
            effects: this.setHover.of([])
          })
        };
        PP.addEventListener("mouseleave", JP)
      }
      destroy() {
        clearTimeout(this.hoverTimeout), clearTimeout(this.restartTimeout), this.view.dom.removeEventListener("mouseleave", this.mouseleave), this.view.dom.removeEventListener("mousemove", this.mousemove)
      }
    }
    const ts = 4;

    function bs(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        RP = AP.D.define(),
        fP = AP.H.define({
          create: () => [],
          update(PP, fP) {
            if (PP.length && (JP.hideOnChange && (fP.docChanged || fP.selection) ? PP = [] : JP.hideOn && (PP = PP.filter((PP => !JP.hideOn(fP, PP)))), fP.docChanged)) {
              let JP = [];
              for (let RP of PP) {
                let PP = fP.changes.mapPos(RP.pos, -1, AP.o.TrackDel);
                if (null != PP) {
                  let AP = Object.assign(Object.create(null), RP);
                  AP.pos = PP, null != AP.end && (AP.end = fP.changes.mapPos(AP.end)), JP.push(AP)
                }
              }
              PP = JP
            }
            for (let JP of fP.effects) JP.is(RP) && (PP = JP.value), JP.is(Es) && (PP = []);
            return PP
          },
          provide: PP => Qs.from(PP)
        });
      return {
        active: fP,
        extension: [fP, bJ.define((AP => new Us(AP, PP, fP, RP, JP.hoverTime || 300))), Ms]
      }
    }

    function Vs(PP, JP) {
      let RP = PP.plugin(qs);
      if (!RP) return null;
      let AP = RP.manager.tooltips.indexOf(JP);
      return AP < 0 ? null : RP.manager.tooltipViews[AP]
    }
    const Es = AP.D.define();
    const us = AP.n.define({
      combine(PP) {
        let JP, RP;
        for (let AP of PP) JP = JP || AP.topContainer, RP = RP || AP.bottomContainer;
        return {
          topContainer: JP,
          bottomContainer: RP
        }
      }
    });

    function PS(PP, JP) {
      let RP = PP.plugin(JS),
        AP = RP ? RP.specs.indexOf(JP) : -1;
      return AP > -1 ? RP.panels[AP] : null
    }
    const JS = bJ.fromClass(class {
      constructor(PP) {
        this.input = PP.state.facet(fS), this.specs = this.input.filter((PP => PP)), this.panels = this.specs.map((JP => JP(PP)));
        let JP = PP.state.facet(us);
        this.top = new RS(PP, !0, JP.topContainer), this.bottom = new RS(PP, !1, JP.bottomContainer), this.top.sync(this.panels.filter((PP => PP.top))), this.bottom.sync(this.panels.filter((PP => !PP.top)));
        for (let RP of this.panels) RP.dom.classList.add("cm-panel"), RP.mount && RP.mount()
      }
      update(PP) {
        let JP = PP.state.facet(us);
        this.top.container != JP.topContainer && (this.top.sync([]), this.top = new RS(PP.view, !0, JP.topContainer)), this.bottom.container != JP.bottomContainer && (this.bottom.sync([]), this.bottom = new RS(PP.view, !1, JP.bottomContainer)), this.top.syncClasses(), this.bottom.syncClasses();
        let RP = PP.state.facet(fS);
        if (RP != this.input) {
          let JP = RP.filter((PP => PP)),
            AP = [],
            fP = [],
            sP = [],
            SP = [];
          for (let RP of JP) {
            let JP, GP = this.specs.indexOf(RP);
            GP < 0 ? (JP = RP(PP.view), SP.push(JP)) : (JP = this.panels[GP], JP.update && JP.update(PP)), AP.push(JP), (JP.top ? fP : sP).push(JP)
          }
          this.specs = JP, this.panels = AP, this.top.sync(fP), this.bottom.sync(sP);
          for (let PP of SP) PP.dom.classList.add("cm-panel"), PP.mount && PP.mount()
        } else
          for (let AP of this.panels) AP.update && AP.update(PP)
      }
      destroy() {
        this.top.sync([]), this.bottom.sync([])
      }
    }, {
      provide: PP => af.scrollMargins.of((JP => {
        let RP = JP.plugin(PP);
        return RP && {
          top: RP.top.scrollMargin(),
          bottom: RP.bottom.scrollMargin()
        }
      }))
    });
    class RS {
      constructor(PP, JP, RP) {
        this.view = PP, this.top = JP, this.container = RP, this.dom = void 0, this.classes = "", this.panels = [], this.syncClasses()
      }
      sync(PP) {
        for (let JP of this.panels) JP.destroy && PP.indexOf(JP) < 0 && JP.destroy();
        this.panels = PP, this.syncDOM()
      }
      syncDOM() {
        if (0 == this.panels.length) return void(this.dom && (this.dom.remove(), this.dom = void 0));
        if (!this.dom) {
          this.dom = document.createElement("div"), this.dom.className = this.top ? "cm-panels cm-panels-top" : "cm-panels cm-panels-bottom", this.dom.style[this.top ? "top" : "bottom"] = "0";
          let PP = this.container || this.view.dom;
          PP.insertBefore(this.dom, this.top ? PP.firstChild : null)
        }
        let PP = this.dom.firstChild;
        for (let JP of this.panels)
          if (JP.dom.parentNode == this.dom) {
            for (; PP != JP.dom;) PP = AS(PP);
            PP = PP.nextSibling
          } else this.dom.insertBefore(JP.dom, PP);
        for (; PP;) PP = AS(PP)
      }
      scrollMargin() {
        return !this.dom || this.container ? 0 : Math.max(0, this.top ? this.dom.getBoundingClientRect().bottom - Math.max(0, this.view.scrollDOM.getBoundingClientRect().top) : Math.min(innerHeight, this.view.scrollDOM.getBoundingClientRect().bottom) - this.dom.getBoundingClientRect().top)
      }
      syncClasses() {
        if (this.container && this.classes != this.view.themeClasses) {
          for (let PP of this.classes.split(" ")) PP && this.container.classList.remove(PP);
          for (let PP of (this.classes = this.view.themeClasses).split(" ")) PP && this.container.classList.add(PP)
        }
      }
    }

    function AS(PP) {
      let JP = PP.nextSibling;
      return PP.remove(), JP
    }
    const fS = AP.n.define({
      enables: JS
    });

    function sS(PP, JP) {
      let RP, fP = new Promise((PP => RP = PP)),
        sP = PP => function(PP, JP, RP) {
          let AP = JP.content ? JP.content(PP, (() => SP(null))) : null;
          if (!AP) {
            if (AP = (0, gP.d)("form"), JP.input) {
              let PP = (0, gP.d)("input", JP.input);
              /^(text|password|number|email|tel|url)$/.test(PP.type) && PP.classList.add("cm-textfield"), PP.name || (PP.name = "input"), AP.appendChild((0, gP.d)("label", (JP.label || "") + ": ", PP))
            } else AP.appendChild(document.createTextNode(JP.label || ""));
            AP.appendChild(document.createTextNode(" ")), AP.appendChild((0, gP.d)("button", {
              class: "cm-button",
              type: "submit"
            }, JP.submitLabel || "OK"))
          }
          let fP = "FORM" == AP.nodeName ? [AP] : AP.querySelectorAll("form");
          for (let GP = 0; GP < fP.length; GP++) {
            let PP = fP[GP];
            PP.addEventListener("keydown", (JP => {
              27 == JP.keyCode ? (JP.preventDefault(), SP(null)) : 13 == JP.keyCode && (JP.preventDefault(), SP(PP))
            })), PP.addEventListener("submit", (JP => {
              JP.preventDefault(), SP(PP)
            }))
          }
          let sP = (0, gP.d)("div", AP, (0, gP.d)("button", {
            onclick: () => SP(null),
            "aria-label": PP.state.phrase("close"),
            class: "cm-dialog-close",
            type: "button"
          }, ["\xd7"]));
          JP.class && (sP.className = JP.class);

          function SP(JP) {
            sP.contains(sP.ownerDocument.activeElement) && PP.focus(), RP(JP)
          }
          return sP.classList.add("cm-dialog"), {
            dom: sP,
            top: JP.top,
            mount: () => {
              if (JP.focus) {
                let PP;
                PP = "string" == typeof JP.focus ? AP.querySelector(JP.focus) : AP.querySelector("input") || AP.querySelector("button"), PP && "select" in PP ? PP.select() : PP && "focus" in PP && PP.focus()
              }
            }
          }
        }(PP, JP, RP);
      PP.state.field(SS, !1) ? PP.dispatch({
        effects: GS.of(sP)
      }) : PP.dispatch({
        effects: AP.D.appendConfig.of(SS.init((() => [sP])))
      });
      let SP = lS.of(sP);
      return {
        close: SP,
        result: fP.then((JP => ((PP.win.queueMicrotask || (JP => PP.win.setTimeout(JP, 10)))((() => {
          PP.state.field(SS).indexOf(sP) > -1 && PP.dispatch({
            effects: SP
          })
        })), JP)))
      }
    }
    const SS = AP.H.define({
        create: () => [],
        update(PP, JP) {
          for (let RP of JP.effects) RP.is(GS) ? PP = [RP.value].concat(PP) : RP.is(lS) && (PP = PP.filter((PP => PP != RP.value)));
          return PP
        },
        provide: PP => fS.computeN([PP], (JP => JP.field(PP)))
      }),
      GS = AP.D.define(),
      lS = AP.D.define();
    class wS extends AP.A {
      compare(PP) {
        return this == PP || this.constructor == PP.constructor && this.eq(PP)
      }
      eq(PP) {
        return !1
      }
      destroy(PP) {}
    }
    wS.prototype.elementClass = "", wS.prototype.toDOM = void 0, wS.prototype.mapMode = AP.o.TrackBefore, wS.prototype.startSide = wS.prototype.endSide = -1, wS.prototype.point = !0;
    const IS = AP.n.define(),
      gS = AP.n.define(),
      jS = {
        class: "",
        renderEmptyElements: !1,
        elementStyle: "",
        markers: () => AP.z.empty,
        lineMarker: () => null,
        widgetMarker: () => null,
        lineMarkerChange: null,
        initialSpacer: null,
        updateSpacer: null,
        domEventHandlers: {},
        side: "before"
      },
      vS = AP.n.define();

    function yS(PP) {
      return [pS(), vS.of({
        ...jS,
        ...PP
      })]
    }
    const zS = AP.n.define({
      combine: PP => PP.some((PP => PP))
    });

    function pS(PP) {
      let JP = [xS];
      return PP && !1 === PP.fixed && JP.push(zS.of(!0)), JP
    }
    const xS = bJ.fromClass(class {
      constructor(PP) {
        this.view = PP, this.domAfter = null, this.prevViewport = PP.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.gutters = PP.state.facet(vS).map((JP => new nS(PP, JP))), this.fixed = !PP.state.facet(zS);
        for (let JP of this.gutters) "after" == JP.config.side ? this.getDOMAfter().appendChild(JP.dom) : this.dom.appendChild(JP.dom);
        this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), PP.scrollDOM.insertBefore(this.dom, PP.contentDOM)
      }
      getDOMAfter() {
        return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domAfter.style.position = this.fixed ? "sticky" : "", this.view.scrollDOM.appendChild(this.domAfter)), this.domAfter
      }
      update(PP) {
        if (this.updateGutters(PP)) {
          let JP = this.prevViewport,
            RP = PP.view.viewport,
            AP = Math.min(JP.to, RP.to) - Math.max(JP.from, RP.from);
          this.syncGutters(AP < .8 * (RP.to - RP.from))
        }
        if (PP.geometryChanged) {
          let PP = this.view.contentHeight / this.view.scaleY + "px";
          this.dom.style.minHeight = PP, this.domAfter && (this.domAfter.style.minHeight = PP)
        }
        this.view.state.facet(zS) != !this.fixed && (this.fixed = !this.fixed, this.dom.style.position = this.fixed ? "sticky" : "", this.domAfter && (this.domAfter.style.position = this.fixed ? "sticky" : "")), this.prevViewport = PP.view.viewport
      }
      syncGutters(PP) {
        let JP = this.dom.nextSibling;
        PP && (this.dom.remove(), this.domAfter && this.domAfter.remove());
        let RP = AP.z.iter(this.view.state.facet(IS), this.view.viewport.from),
          fP = [],
          sP = this.gutters.map((PP => new ZS(PP, this.view.viewport, -this.view.documentPadding.top)));
        for (let AP of this.view.viewportLineBlocks)
          if (fP.length && (fP = []), Array.isArray(AP.type)) {
            let PP = !0;
            for (let JP of AP.type)
              if (JP.type == OP.Text && PP) {
                HS(RP, fP, JP.from);
                for (let PP of sP) PP.line(this.view, JP, fP);
                PP = !1
              } else if (JP.widget)
              for (let PP of sP) PP.widget(this.view, JP)
          } else if (AP.type == OP.Text) {
          HS(RP, fP, AP.from);
          for (let PP of sP) PP.line(this.view, AP, fP)
        } else if (AP.widget)
          for (let PP of sP) PP.widget(this.view, AP);
        for (let AP of sP) AP.finish();
        PP && (this.view.scrollDOM.insertBefore(this.dom, JP), this.domAfter && this.view.scrollDOM.appendChild(this.domAfter))
      }
      updateGutters(PP) {
        let JP = PP.startState.facet(vS),
          RP = PP.state.facet(vS),
          fP = PP.docChanged || PP.heightChanged || PP.viewportChanged || !AP.z.eq(PP.startState.facet(IS), PP.state.facet(IS), PP.view.viewport.from, PP.view.viewport.to);
        if (JP == RP)
          for (let AP of this.gutters) AP.update(PP) && (fP = !0);
        else {
          fP = !0;
          let AP = [];
          for (let fP of RP) {
            let RP = JP.indexOf(fP);
            RP < 0 ? AP.push(new nS(this.view, fP)) : (this.gutters[RP].update(PP), AP.push(this.gutters[RP]))
          }
          for (let PP of this.gutters) PP.dom.remove(), AP.indexOf(PP) < 0 && PP.destroy();
          for (let PP of AP) "after" == PP.config.side ? this.getDOMAfter().appendChild(PP.dom) : this.dom.appendChild(PP.dom);
          this.gutters = AP
        }
        return fP
      }
      destroy() {
        for (let PP of this.gutters) PP.destroy();
        this.dom.remove(), this.domAfter && this.domAfter.remove()
      }
    }, {
      provide: PP => af.scrollMargins.of((JP => {
        let RP = JP.plugin(PP);
        if (!RP || 0 == RP.gutters.length || !RP.fixed) return null;
        let AP = RP.dom.offsetWidth * JP.scaleX,
          fP = RP.domAfter ? RP.domAfter.offsetWidth * JP.scaleX : 0;
        return JP.textDirection == wJ.LTR ? {
          left: AP,
          right: fP
        } : {
          right: AP,
          left: fP
        }
      }))
    });

    function LS(PP) {
      return Array.isArray(PP) ? PP : [PP]
    }

    function HS(PP, JP, RP) {
      for (; PP.value && PP.from <= RP;) PP.from == RP && JP.push(PP.value), PP.next()
    }
    class ZS {
      constructor(PP, JP, RP) {
        this.gutter = PP, this.height = RP, this.i = 0, this.cursor = AP.z.iter(PP.markers, JP.from)
      }
      addElement(PP, JP, RP) {
        let {
          gutter: AP
        } = this, fP = (JP.top - this.height) / PP.scaleY, sP = JP.height / PP.scaleY;
        if (this.i == AP.elements.length) {
          let JP = new DS(PP, sP, fP, RP);
          AP.elements.push(JP), AP.dom.appendChild(JP.dom)
        } else AP.elements[this.i].update(PP, sP, fP, RP);
        this.height = JP.bottom, this.i++
      }
      line(PP, JP, RP) {
        let AP = [];
        HS(this.cursor, AP, JP.from), RP.length && (AP = AP.concat(RP));
        let fP = this.gutter.config.lineMarker(PP, JP, AP);
        fP && AP.unshift(fP);
        let sP = this.gutter;
        (0 != AP.length || sP.config.renderEmptyElements) && this.addElement(PP, JP, AP)
      }
      widget(PP, JP) {
        let RP = this.gutter.config.widgetMarker(PP, JP.widget, JP),
          AP = RP ? [RP] : null;
        for (let fP of PP.state.facet(gS)) {
          let RP = fP(PP, JP.widget, JP);
          RP && (AP || (AP = [])).push(RP)
        }
        AP && this.addElement(PP, JP, AP)
      }
      finish() {
        let PP = this.gutter;
        for (; PP.elements.length > this.i;) {
          let JP = PP.elements.pop();
          PP.dom.removeChild(JP.dom), JP.destroy()
        }
      }
    }
    class nS {
      constructor(PP, JP) {
        this.view = PP, this.config = JP, this.elements = [], this.spacer = null, this.dom = document.createElement("div"), this.dom.className = "cm-gutter" + (this.config.class ? " " + this.config.class : "");
        for (let RP in JP.domEventHandlers) this.dom.addEventListener(RP, (AP => {
          let fP, sP = AP.target;
          if (sP != this.dom && this.dom.contains(sP)) {
            for (; sP.parentNode != this.dom;) sP = sP.parentNode;
            let PP = sP.getBoundingClientRect();
            fP = (PP.top + PP.bottom) / 2
          } else fP = AP.clientY;
          let SP = PP.lineBlockAtHeight(fP - PP.documentTop);
          JP.domEventHandlers[RP](PP, SP, AP) && AP.preventDefault()
        }));
        this.markers = LS(JP.markers(PP)), JP.initialSpacer && (this.spacer = new DS(PP, 0, 0, [JP.initialSpacer(PP)]), this.dom.appendChild(this.spacer.dom), this.spacer.dom.style.cssText += "visibility: hidden; pointer-events: none")
      }
      update(PP) {
        let JP = this.markers;
        if (this.markers = LS(this.config.markers(PP.view)), this.spacer && this.config.updateSpacer) {
          let JP = this.config.updateSpacer(this.spacer.markers[0], PP);
          JP != this.spacer.markers[0] && this.spacer.update(PP.view, 0, 0, [JP])
        }
        let RP = PP.view.viewport;
        return !AP.z.eq(this.markers, JP, RP.from, RP.to) || !!this.config.lineMarkerChange && this.config.lineMarkerChange(PP)
      }
      destroy() {
        for (let PP of this.elements) PP.destroy()
      }
    }
    class DS {
      constructor(PP, JP, RP, AP) {
        this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement("div"), this.dom.className = "cm-gutterElement", this.update(PP, JP, RP, AP)
      }
      update(PP, JP, RP, AP) {
        this.height != JP && (this.height = JP, this.dom.style.height = JP + "px"), this.above != RP && (this.dom.style.marginTop = (this.above = RP) ? RP + "px" : ""),
          function(PP, JP) {
            if (PP.length != JP.length) return !1;
            for (let RP = 0; RP < PP.length; RP++)
              if (!PP[RP].compare(JP[RP])) return !1;
            return !0
          }(this.markers, AP) || this.setMarkers(PP, AP)
      }
      setMarkers(PP, JP) {
        let RP = "cm-gutterElement",
          AP = this.dom.firstChild;
        for (let fP = 0, sP = 0;;) {
          let SP = sP,
            GP = fP < JP.length ? JP[fP++] : null,
            lP = !1;
          if (GP) {
            let PP = GP.elementClass;
            PP && (RP += " " + PP);
            for (let JP = sP; JP < this.markers.length; JP++)
              if (this.markers[JP].compare(GP)) {
                SP = JP, lP = !0;
                break
              }
          } else SP = this.markers.length;
          for (; sP < SP;) {
            let PP = this.markers[sP++];
            if (PP.toDOM) {
              PP.destroy(AP);
              let JP = AP.nextSibling;
              AP.remove(), AP = JP
            }
          }
          if (!GP) break;
          GP.toDOM && (lP ? AP = AP.nextSibling : this.dom.insertBefore(GP.toDOM(PP), AP)), lP && sP++
        }
        this.dom.className = RP, this.markers = JP
      }
      destroy() {
        this.setMarkers(null, [])
      }
    }
    const TS = AP.n.define(),
      hS = AP.n.define(),
      aS = AP.n.define({
        combine: PP => (0, AP.U)(PP, {
          formatNumber: String,
          domEventHandlers: {}
        }, {
          domEventHandlers(PP, JP) {
            let RP = Object.assign({}, PP);
            for (let AP in JP) {
              let PP = RP[AP],
                fP = JP[AP];
              RP[AP] = PP ? (JP, RP, AP) => PP(JP, RP, AP) || fP(JP, RP, AP) : fP
            }
            return RP
          }
        })
      });
    class YS extends wS {
      constructor(PP) {
        super(), this.number = PP
      }
      eq(PP) {
        return this.number == PP.number
      }
      toDOM() {
        return document.createTextNode(this.number)
      }
    }

    function iS(PP, JP) {
      return PP.state.facet(aS).formatNumber(JP, PP.state)
    }
    const WS = vS.compute([aS], (PP => ({
      class: "cm-lineNumbers",
      renderEmptyElements: !1,
      markers: PP => PP.state.facet(TS),
      lineMarker: (PP, JP, RP) => RP.some((PP => PP.toDOM)) ? null : new YS(iS(PP, PP.state.doc.lineAt(JP.from).number)),
      widgetMarker: (PP, JP, RP) => {
        for (let AP of PP.state.facet(hS)) {
          let fP = AP(PP, JP, RP);
          if (fP) return fP
        }
        return null
      },
      lineMarkerChange: PP => PP.startState.facet(aS) != PP.state.facet(aS),
      initialSpacer: PP => new YS(iS(PP, OS(PP.state.doc.lines))),
      updateSpacer(PP, JP) {
        let RP = iS(JP.view, OS(JP.view.state.doc.lines));
        return RP == PP.number ? PP : new YS(RP)
      },
      domEventHandlers: PP.facet(aS).domEventHandlers,
      side: "before"
    })));

    function mS() {
      let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [aS.of(PP), pS(), WS]
    }

    function OS(PP) {
      let JP = 9;
      for (; JP < PP;) JP = 10 * JP + 9;
      return JP
    }
    const rS = new class extends wS {
        constructor() {
          super(...arguments), this.elementClass = "cm-activeLineGutter"
        }
      },
      XS = IS.compute(["selection"], (PP => {
        let JP = [],
          RP = -1;
        for (let AP of PP.selection.Dp) {
          let fP = PP.doc.lineAt(AP.head).from;
          fP > RP && (RP = fP, JP.push(rS.range(fP)))
        }
        return AP.z.of(JP)
      }));

    function oS() {
      return XS
    }
  },
  57248: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => AP,
      d: () => vP,
      g: () => SP,
      k: () => IP,
      n: () => wP,
      p: () => XP,
      t: () => NP,
      x: () => oP,
      z: () => yP
    });
    const AP = 1024;
    let fP = 0;
    class sP {
      constructor(PP, JP) {
        this.from = PP, this.to = JP
      }
    }
    class SP {
      constructor() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.id = fP++, this.perNode = !!PP.perNode, this.deserialize = PP.deserialize || (() => {
          throw new Error("This node type doesn't define a deserialize function")
        }), this.combine = PP.combine || null
      }
      add(PP) {
        if (this.perNode) throw new RangeError("Can't add per-node props to node types");
        return "function" != typeof PP && (PP = wP.match(PP)), JP => {
          let RP = PP(JP);
          return void 0 === RP ? null : [this, RP]
        }
      }
    }
    SP.closedBy = new SP({
      deserialize: PP => PP.split(" ")
    }), SP.openedBy = new SP({
      deserialize: PP => PP.split(" ")
    }), SP.group = new SP({
      deserialize: PP => PP.split(" ")
    }), SP.isolate = new SP({
      deserialize: PP => {
        if (PP && "rtl" != PP && "ltr" != PP && "auto" != PP) throw new RangeError("Invalid value for isolate: " + PP);
        return PP || "auto"
      }
    }), SP.contextHash = new SP({
      perNode: !0
    }), SP.lookAhead = new SP({
      perNode: !0
    }), SP.mounted = new SP({
      perNode: !0
    });
    class GP {
      constructor(PP, JP, RP) {
        let AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.tree = PP, this.overlay = JP, this.parser = RP, this.bracketed = AP
      }
      static get(PP) {
        return PP && PP.props && PP.props[SP.mounted.id]
      }
    }
    const lP = Object.create(null);
    class wP {
      constructor(PP, JP, RP) {
        let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.name = PP, this.props = JP, this.id = RP, this.flags = AP
      }
      static define(PP) {
        let JP = PP.props && PP.props.length ? Object.create(null) : lP,
          RP = (PP.top ? 1 : 0) | (PP.skipped ? 2 : 0) | (PP.error ? 4 : 0) | (null == PP.name ? 8 : 0),
          AP = new wP(PP.name || "", JP, PP.id, RP);
        if (PP.props)
          for (let fP of PP.props)
            if (Array.isArray(fP) || (fP = fP(AP)), fP) {
              if (fP[0].perNode) throw new RangeError("Can't store a per-node prop on a node type");
              JP[fP[0].id] = fP[1]
            } return AP
      }
      prop(PP) {
        return this.props[PP.id]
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
      is(PP) {
        if ("string" == typeof PP) {
          if (this.name == PP) return !0;
          let JP = this.prop(SP.group);
          return !!JP && JP.indexOf(PP) > -1
        }
        return this.id == PP
      }
      static match(PP) {
        let JP = Object.create(null);
        for (let RP in PP)
          for (let AP of RP.split(" ")) JP[AP] = PP[RP];
        return PP => {
          for (let RP = PP.prop(SP.group), AP = -1; AP < (RP ? RP.length : 0); AP++) {
            let fP = JP[AP < 0 ? PP.name : RP[AP]];
            if (fP) return fP
          }
        }
      }
    }
    wP.none = new wP("", Object.create(null), 0, 8);
    class IP {
      constructor(PP) {
        this.types = PP;
        for (let JP = 0; JP < PP.length; JP++)
          if (PP[JP].id != JP) throw new RangeError("Node type ids should correspond to array positions when creating a node set")
      }
      extend() {
        let PP = [];
        for (var JP = arguments.length, RP = new Array(JP), AP = 0; AP < JP; AP++) RP[AP] = arguments[AP];
        for (let fP of this.types) {
          let JP = null;
          for (let PP of RP) {
            let RP = PP(fP);
            if (RP) {
              JP || (JP = Object.assign({}, fP.props));
              let PP = RP[1],
                AP = RP[0];
              AP.combine && AP.id in JP && (PP = AP.combine(JP[AP.id], PP)), JP[AP.id] = PP
            }
          }
          PP.push(JP ? new wP(fP.name, JP, fP.id, fP.flags) : fP)
        }
        return new IP(PP)
      }
    }
    const gP = new WeakMap,
      jP = new WeakMap;
    var vP;
    ! function(PP) {
      PP[PP.ExcludeBuffers = 1] = "ExcludeBuffers", PP[PP.IncludeAnonymous = 2] = "IncludeAnonymous", PP[PP.IgnoreMounts = 4] = "IgnoreMounts", PP[PP.IgnoreOverlays = 8] = "IgnoreOverlays", PP[PP.EnterBracketed = 16] = "EnterBracketed"
    }(vP || (vP = {}));
    class yP {
      constructor(PP, JP, RP, AP, fP) {
        if (this.type = PP, this.children = JP, this.positions = RP, this.length = AP, this.props = null, fP && fP.length) {
          this.props = Object.create(null);
          for (let [PP, JP] of fP) this.props["number" == typeof PP ? PP : PP.id] = JP
        }
      }
      toString() {
        let PP = GP.get(this);
        if (PP && !PP.overlay) return PP.tree.toString();
        let JP = "";
        for (let RP of this.children) {
          let PP = RP.toString();
          PP && (JP && (JP += ","), JP += PP)
        }
        return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (JP.length ? "(" + JP + ")" : "") : JP
      }
      cursor() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return new iP(this.topNode, PP)
      }
      cursorAt(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          RP = gP.get(this) || this.topNode,
          AP = new iP(RP);
        return AP.moveTo(PP, JP), gP.set(this, AP._tree), AP
      }
      get topNode() {
        return new ZP(this, 0, 0, null)
      }
      resolve(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          RP = LP(gP.get(this) || this.topNode, PP, JP, !1);
        return gP.set(this, RP), RP
      }
      resolveInner(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          RP = LP(jP.get(this) || this.topNode, PP, JP, !0);
        return jP.set(this, RP), RP
      }
      resolveStack(PP) {
        return function(PP, JP, RP) {
          let AP = PP.resolveInner(JP, RP),
            fP = null;
          for (let sP = AP instanceof ZP ? AP : AP.context.parent; sP; sP = sP.parent)
            if (sP.index < 0) {
              let PP = sP.parent;
              (fP || (fP = [AP])).push(PP.resolve(JP, RP)), sP = PP
            } else {
              let PP = GP.get(sP.tree);
              if (PP && PP.overlay && PP.overlay[0].from <= JP && PP.overlay[PP.overlay.length - 1].to >= JP) {
                let SP = new ZP(PP.tree, PP.overlay[0].from + sP.from, -1, sP);
                (fP || (fP = [AP])).push(LP(SP, JP, RP, !1))
              }
            } return fP ? aP(fP) : AP
        }(this, PP, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0)
      }
      iterate(PP) {
        let {
          enter: JP,
          leave: RP,
          from: AP = 0,
          to: fP = this.length
        } = PP, sP = PP.mode || 0, SP = (sP & vP.IncludeAnonymous) > 0;
        for (let GP = this.cursor(sP | vP.IncludeAnonymous);;) {
          let PP = !1;
          if (GP.from <= fP && GP.to >= AP && (!SP && GP.type.isAnonymous || !1 !== JP(GP))) {
            if (GP.firstChild()) continue;
            PP = !0
          }
          for (; PP && RP && (SP || !GP.type.isAnonymous) && RP(GP), !GP.nextSibling();) {
            if (!GP.parent()) return;
            PP = !0
          }
        }
      }
      prop(PP) {
        return PP.perNode ? this.props ? this.props[PP.id] : void 0 : this.type.prop(PP)
      }
      get propValues() {
        let PP = [];
        if (this.props)
          for (let JP in this.props) PP.push([+JP, this.props[JP]]);
        return PP
      }
      balance() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return this.children.length <= 8 ? this : rP(wP.none, this.children, this.positions, 0, this.children.length, 0, this.length, ((PP, JP, RP) => new yP(this.type, PP, JP, RP, this.propValues)), PP.makeTree || ((PP, JP, RP) => new yP(wP.none, PP, JP, RP)))
      }
      static build(PP) {
        return function(PP) {
          var JP;
          let {
            buffer: RP,
            nodeSet: fP,
            maxBufferLength: sP = AP,
            reused: GP = [],
            minRepeatType: lP = fP.types.length
          } = PP, wP = Array.isArray(RP) ? new zP(RP, RP.length) : RP, IP = fP.types, gP = 0, jP = 0;

          function vP(PP, JP, RP, AP, SP, yP) {
            let {
              id: zP,
              start: TP,
              end: hP,
              size: aP
            } = wP, YP = jP, iP = gP;
            if (aP < 0) {
              if (wP.next(), -1 == aP) {
                let JP = GP[zP];
                return RP.push(JP), void AP.push(TP - PP)
              }
              if (-3 == aP) return void(gP = zP);
              if (-4 == aP) return void(jP = zP);
              throw new RangeError(`Unrecognized record size: ${aP}`)
            }
            let WP, mP, OP = IP[zP],
              XP = TP - PP;
            if (hP - TP <= sP && (mP = nP(wP.pos - JP, SP))) {
              let JP = new Uint16Array(mP.size - mP.skip),
                RP = wP.pos - mP.size,
                AP = JP.length;
              for (; wP.pos > RP;) AP = DP(mP.start, JP, AP);
              WP = new pP(JP, hP - mP.start, fP), XP = mP.start - PP
            } else {
              let PP = wP.pos - aP;
              wP.next();
              let JP = [],
                RP = [],
                AP = zP >= lP ? zP : -1,
                fP = 0,
                SP = hP;
              for (; wP.pos > PP;) AP >= 0 && wP.id == AP && wP.size >= 0 ? (wP.end <= SP - sP && (HP(JP, RP, TP, fP, wP.end, SP, AP, YP, iP), fP = JP.length, SP = wP.end), wP.next()) : yP > 2500 ? xP(TP, PP, JP, RP) : vP(TP, PP, JP, RP, AP, yP + 1);
              if (AP >= 0 && fP > 0 && fP < JP.length && HP(JP, RP, TP, fP, TP, SP, AP, YP, iP), JP.reverse(), RP.reverse(), AP > -1 && fP > 0) {
                let PP = LP(OP, iP);
                WP = rP(OP, JP, RP, 0, JP.length, 0, hP - TP, PP, PP)
              } else WP = ZP(OP, JP, RP, hP - TP, YP - hP, iP)
            }
            RP.push(WP), AP.push(XP)
          }

          function xP(PP, JP, RP, AP) {
            let SP = [],
              GP = 0,
              lP = -1;
            for (; wP.pos > JP;) {
              let {
                id: PP,
                start: JP,
                end: RP,
                size: AP
              } = wP;
              if (AP > 4) wP.next();
              else {
                if (lP > -1 && JP < lP) break;
                lP < 0 && (lP = RP - sP), SP.push(PP, JP, RP), GP++, wP.next()
              }
            }
            if (GP) {
              let JP = new Uint16Array(4 * GP),
                sP = SP[SP.length - 2];
              for (let PP = SP.length - 3, RP = 0; PP >= 0; PP -= 3) JP[RP++] = SP[PP], JP[RP++] = SP[PP + 1] - sP, JP[RP++] = SP[PP + 2] - sP, JP[RP++] = RP;
              RP.push(new pP(JP, SP[2] - sP, fP)), AP.push(sP - PP)
            }
          }

          function LP(PP, JP) {
            return (RP, AP, fP) => {
              let sP, GP, lP = 0,
                wP = RP.length - 1;
              if (wP >= 0 && (sP = RP[wP]) instanceof yP) {
                if (!wP && sP.type == PP && sP.length == fP) return sP;
                (GP = sP.prop(SP.lookAhead)) && (lP = AP[wP] + sP.length + GP)
              }
              return ZP(PP, RP, AP, fP, lP, JP)
            }
          }

          function HP(PP, JP, RP, AP, sP, SP, GP, lP, wP) {
            let IP = [],
              gP = [];
            for (; PP.length > AP;) IP.push(PP.pop()), gP.push(JP.pop() + RP - sP);
            PP.push(ZP(fP.types[GP], IP, gP, SP - sP, lP - SP, wP)), JP.push(sP - RP)
          }

          function ZP(PP, JP, RP, AP, fP, sP, GP) {
            if (sP) {
              let PP = [SP.contextHash, sP];
              GP = GP ? [PP].concat(GP) : [PP]
            }
            if (fP > 25) {
              let PP = [SP.lookAhead, fP];
              GP = GP ? [PP].concat(GP) : [PP]
            }
            return new yP(PP, JP, RP, AP, GP)
          }

          function nP(PP, JP) {
            let RP = wP.fork(),
              AP = 0,
              fP = 0,
              SP = 0,
              GP = RP.end - sP,
              IP = {
                size: 0,
                start: 0,
                skip: 0
              };
            PP: for (let sP = RP.pos - PP; RP.pos > sP;) {
              let PP = RP.size;
              if (RP.id == JP && PP >= 0) {
                IP.size = AP, IP.start = fP, IP.skip = SP, SP += 4, AP += 4, RP.next();
                continue
              }
              let wP = RP.pos - PP;
              if (PP < 0 || wP < sP || RP.start < GP) break;
              let gP = RP.id >= lP ? 4 : 0,
                jP = RP.start;
              for (RP.next(); RP.pos > wP;) {
                if (RP.size < 0) {
                  if (-3 != RP.size && -4 != RP.size) break PP;
                  gP += 4
                } else RP.id >= lP && (gP += 4);
                RP.next()
              }
              fP = jP, AP += PP, SP += gP
            }
            return (JP < 0 || AP == PP) && (IP.size = AP, IP.start = fP, IP.skip = SP), IP.size > 4 ? IP : void 0
          }

          function DP(PP, JP, RP) {
            let {
              id: AP,
              start: fP,
              end: sP,
              size: SP
            } = wP;
            if (wP.next(), SP >= 0 && AP < lP) {
              let GP = RP;
              if (SP > 4) {
                let AP = wP.pos - (SP - 4);
                for (; wP.pos > AP;) RP = DP(PP, JP, RP)
              }
              JP[--RP] = GP, JP[--RP] = sP - PP, JP[--RP] = fP - PP, JP[--RP] = AP
            } else - 3 == SP ? gP = AP : -4 == SP && (jP = AP);
            return RP
          }
          let TP = [],
            hP = [];
          for (; wP.pos > 0;) vP(PP.start || 0, PP.bufferStart || 0, TP, hP, -1, 0);
          let aP = null !== (JP = PP.length) && void 0 !== JP ? JP : TP.length ? hP[0] + TP[0].length : 0;
          return new yP(IP[PP.topID], TP.reverse(), hP.reverse(), aP)
        }(PP)
      }
    }
    yP.empty = new yP(wP.none, [], [], 0);
    class zP {
      constructor(PP, JP) {
        this.buffer = PP, this.index = JP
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
        return new zP(this.buffer, this.index)
      }
    }
    class pP {
      constructor(PP, JP, RP) {
        this.buffer = PP, this.length = JP, this.set = RP
      }
      get type() {
        return wP.none
      }
      toString() {
        let PP = [];
        for (let JP = 0; JP < this.buffer.length;) PP.push(this.childString(JP)), JP = this.buffer[JP + 3];
        return PP.join(",")
      }
      childString(PP) {
        let JP = this.buffer[PP],
          RP = this.buffer[PP + 3],
          AP = this.set.types[JP],
          fP = AP.name;
        if (/\W/.test(fP) && !AP.isError && (fP = JSON.stringify(fP)), RP == (PP += 4)) return fP;
        let sP = [];
        for (; PP < RP;) sP.push(this.childString(PP)), PP = this.buffer[PP + 3];
        return fP + "(" + sP.join(",") + ")"
      }
      findChild(PP, JP, RP, AP, fP) {
        let {
          buffer: sP
        } = this, SP = -1;
        for (let GP = PP; GP != JP && !(xP(fP, AP, sP[GP + 1], sP[GP + 2]) && (SP = GP, RP > 0)); GP = sP[GP + 3]);
        return SP
      }
      slice(PP, JP, RP) {
        let AP = this.buffer,
          fP = new Uint16Array(JP - PP),
          sP = 0;
        for (let SP = PP, GP = 0; SP < JP;) {
          fP[GP++] = AP[SP++], fP[GP++] = AP[SP++] - RP;
          let JP = fP[GP++] = AP[SP++] - RP;
          fP[GP++] = AP[SP++] - PP, sP = Math.max(sP, JP)
        }
        return new pP(fP, sP, this.set)
      }
    }

    function xP(PP, JP, RP, AP) {
      switch (PP) {
        case -2:
          return RP < JP;
        case -1:
          return AP >= JP && RP < JP;
        case 0:
          return RP < JP && AP > JP;
        case 1:
          return RP <= JP && AP > JP;
        case 2:
          return AP > JP;
        case 4:
          return !0
      }
    }

    function LP(PP, JP, RP, AP) {
      for (var fP; PP.from == PP.to || (RP < 1 ? PP.from >= JP : PP.from > JP) || (RP > -1 ? PP.to <= JP : PP.to < JP);) {
        let JP = !AP && PP instanceof ZP && PP.index < 0 ? null : PP.parent;
        if (!JP) return PP;
        PP = JP
      }
      let sP = AP ? 0 : vP.IgnoreOverlays;
      if (AP)
        for (let SP = PP, GP = SP.parent; GP; SP = GP, GP = SP.parent) SP instanceof ZP && SP.index < 0 && (null === (fP = GP.enter(JP, RP, sP)) || void 0 === fP ? void 0 : fP.from) != SP.from && (PP = GP);
      for (;;) {
        let AP = PP.enter(JP, RP, sP);
        if (!AP) return PP;
        PP = AP
      }
    }
    class HP {
      cursor() {
        return new iP(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)
      }
      getChild(PP) {
        let JP = nP(this, PP, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null);
        return JP.length ? JP[0] : null
      }
      getChildren(PP) {
        return nP(this, PP, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
      }
      resolve(PP) {
        return LP(this, PP, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !1)
      }
      resolveInner(PP) {
        return LP(this, PP, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !0)
      }
      matchContext(PP) {
        return DP(this.parent, PP)
      }
      enterUnfinishedNodesBefore(PP) {
        let JP = this.childBefore(PP),
          RP = this;
        for (; JP;) {
          let PP = JP.lastChild;
          if (!PP || PP.to != JP.to) break;
          PP.type.isError && PP.from == PP.to ? (RP = JP, JP = PP.prevSibling) : JP = PP
        }
        return RP
      }
      get node() {
        return this
      }
      get next() {
        return this.parent
      }
    }
    class ZP extends HP {
      constructor(PP, JP, RP, AP) {
        super(), this._tree = PP, this.from = JP, this.index = RP, this._parent = AP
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
      nextChild(PP, JP, RP, AP) {
        let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        for (let sP = this;;) {
          for (let {
              children: SP,
              positions: lP
            } = sP._tree, wP = JP > 0 ? SP.length : -1; PP != wP; PP += JP) {
            let wP, IP = SP[PP],
              gP = lP[PP] + sP.from;
            if (fP & vP.EnterBracketed && IP instanceof yP && (wP = GP.get(IP)) && !wP.overlay && wP.bracketed && RP >= gP && RP <= gP + IP.length || xP(AP, RP, gP, gP + IP.length))
              if (IP instanceof pP) {
                if (fP & vP.ExcludeBuffers) continue;
                let SP = IP.findChild(0, IP.buffer.length, JP, RP - gP, AP);
                if (SP > -1) return new hP(new TP(sP, IP, PP, gP), null, SP)
              } else if (fP & vP.IncludeAnonymous || !IP.type.isAnonymous || WP(IP)) {
              let SP;
              if (!(fP & vP.IgnoreMounts) && (SP = GP.get(IP)) && !SP.overlay) return new ZP(SP.tree, gP, PP, sP);
              let lP = new ZP(IP, gP, PP, sP);
              return fP & vP.IncludeAnonymous || !lP.type.isAnonymous ? lP : lP.nextChild(JP < 0 ? IP.children.length - 1 : 0, JP, RP, AP, fP)
            }
          }
          if (fP & vP.IncludeAnonymous || !sP.type.isAnonymous) return null;
          if (PP = sP.index >= 0 ? sP.index + JP : JP < 0 ? -1 : sP._parent._tree.children.length, sP = sP._parent, !sP) return null
        }
      }
      get firstChild() {
        return this.nextChild(0, 1, 0, 4)
      }
      get lastChild() {
        return this.nextChild(this._tree.children.length - 1, -1, 0, 4)
      }
      childAfter(PP) {
        return this.nextChild(0, 1, PP, 2)
      }
      childBefore(PP) {
        return this.nextChild(this._tree.children.length - 1, -1, PP, -2)
      }
      prop(PP) {
        return this._tree.prop(PP)
      }
      enter(PP, JP) {
        let RP, AP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (!(AP & vP.IgnoreOverlays) && (RP = GP.get(this._tree)) && RP.overlay) {
          let fP = PP - this.from,
            sP = AP & vP.EnterBracketed && RP.bracketed;
          for (let {
              from: PP,
              to: AP
            }
            of RP.overlay)
            if ((JP > 0 || sP ? PP <= fP : PP < fP) && (JP < 0 || sP ? AP >= fP : AP > fP)) return new ZP(RP.tree, RP.overlay[0].from + this.from, -1, this)
        }
        return this.nextChild(0, 1, PP, JP, AP)
      }
      nextSignificantParent() {
        let PP = this;
        for (; PP.type.isAnonymous && PP._parent;) PP = PP._parent;
        return PP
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

    function nP(PP, JP, RP, AP) {
      let fP = PP.cursor(),
        sP = [];
      if (!fP.firstChild()) return sP;
      if (null != RP)
        for (let SP = !1; !SP;)
          if (SP = fP.type.is(RP), !fP.nextSibling()) return sP;
      for (;;) {
        if (null != AP && fP.type.is(AP)) return sP;
        if (fP.type.is(JP) && sP.push(fP.node), !fP.nextSibling()) return null == AP ? sP : []
      }
    }

    function DP(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : JP.length - 1;
      for (let AP = PP; RP >= 0; AP = AP.parent) {
        if (!AP) return !1;
        if (!AP.type.isAnonymous) {
          if (JP[RP] && JP[RP] != AP.name) return !1;
          RP--
        }
      }
      return !0
    }
    class TP {
      constructor(PP, JP, RP, AP) {
        this.parent = PP, this.buffer = JP, this.index = RP, this.start = AP
      }
    }
    class hP extends HP {
      get name() {
        return this.type.name
      }
      get from() {
        return this.context.start + this.context.buffer.buffer[this.index + 1]
      }
      get to() {
        return this.context.start + this.context.buffer.buffer[this.index + 2]
      }
      constructor(PP, JP, RP) {
        super(), this.context = PP, this._parent = JP, this.index = RP, this.type = PP.buffer.set.types[PP.buffer.buffer[RP]]
      }
      child(PP, JP, RP) {
        let {
          buffer: AP
        } = this.context, fP = AP.findChild(this.index + 4, AP.buffer[this.index + 3], PP, JP - this.context.start, RP);
        return fP < 0 ? null : new hP(this.context, this, fP)
      }
      get firstChild() {
        return this.child(1, 0, 4)
      }
      get lastChild() {
        return this.child(-1, 0, 4)
      }
      childAfter(PP) {
        return this.child(1, PP, 2)
      }
      childBefore(PP) {
        return this.child(-1, PP, -2)
      }
      prop(PP) {
        return this.type.prop(PP)
      }
      enter(PP, JP) {
        if ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0) & vP.ExcludeBuffers) return null;
        let {
          buffer: RP
        } = this.context, AP = RP.findChild(this.index + 4, RP.buffer[this.index + 3], JP > 0 ? 1 : -1, PP - this.context.start, JP);
        return AP < 0 ? null : new hP(this.context, this, AP)
      }
      get parent() {
        return this._parent || this.context.parent.nextSignificantParent()
      }
      externalSibling(PP) {
        return this._parent ? null : this.context.parent.nextChild(this.context.index + PP, PP, 0, 4)
      }
      get nextSibling() {
        let {
          buffer: PP
        } = this.context, JP = PP.buffer[this.index + 3];
        return JP < (this._parent ? PP.buffer[this._parent.index + 3] : PP.buffer.length) ? new hP(this.context, this._parent, JP) : this.externalSibling(1)
      }
      get prevSibling() {
        let {
          buffer: PP
        } = this.context, JP = this._parent ? this._parent.index + 4 : 0;
        return this.index == JP ? this.externalSibling(-1) : new hP(this.context, this._parent, PP.findChild(JP, this.index, -1, 0, 4))
      }
      get tree() {
        return null
      }
      toTree() {
        let PP = [],
          JP = [],
          {
            buffer: RP
          } = this.context,
          AP = this.index + 4,
          fP = RP.buffer[this.index + 3];
        if (fP > AP) {
          let sP = RP.buffer[this.index + 1];
          PP.push(RP.slice(AP, fP, sP)), JP.push(0)
        }
        return new yP(this.type, PP, JP, this.to - this.from)
      }
      toString() {
        return this.context.buffer.childString(this.index)
      }
    }

    function aP(PP) {
      if (!PP.length) return null;
      let JP = 0,
        RP = PP[0];
      for (let sP = 1; sP < PP.length; sP++) {
        let AP = PP[sP];
        (AP.from > RP.from || AP.to < RP.to) && (RP = AP, JP = sP)
      }
      let AP = RP instanceof ZP && RP.index < 0 ? null : RP.parent,
        fP = PP.slice();
      return AP ? fP[JP] = AP : fP.splice(JP, 1), new YP(fP, RP)
    }
    class YP {
      constructor(PP, JP) {
        this.heads = PP, this.node = JP
      }
      get next() {
        return aP(this.heads)
      }
    }
    class iP {
      get name() {
        return this.type.name
      }
      constructor(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = JP & ~vP.EnterBracketed, PP instanceof ZP) this.yieldNode(PP);
        else {
          this._tree = PP.context.parent, this.buffer = PP.context;
          for (let JP = PP._parent; JP; JP = JP._parent) this.stack.unshift(JP.index);
          this.bufferNode = PP, this.yieldBuf(PP.index)
        }
      }
      yieldNode(PP) {
        return !!PP && (this._tree = PP, this.type = PP.type, this.from = PP.from, this.to = PP.to, !0)
      }
      yieldBuf(PP, JP) {
        this.index = PP;
        let {
          start: RP,
          buffer: AP
        } = this.buffer;
        return this.type = JP || AP.set.types[AP.buffer[PP]], this.from = RP + AP.buffer[PP + 1], this.to = RP + AP.buffer[PP + 2], !0
      }
      yield(PP) {
        return !!PP && (PP instanceof ZP ? (this.buffer = null, this.yieldNode(PP)) : (this.buffer = PP.context, this.yieldBuf(PP.index, PP.type)))
      }
      toString() {
        return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString()
      }
      enterChild(PP, JP, RP) {
        if (!this.buffer) return this.yield(this._tree.nextChild(PP < 0 ? this._tree._tree.children.length - 1 : 0, PP, JP, RP, this.mode));
        let {
          buffer: AP
        } = this.buffer, fP = AP.findChild(this.index + 4, AP.buffer[this.index + 3], PP, JP - this.buffer.start, RP);
        return !(fP < 0) && (this.stack.push(this.index), this.yieldBuf(fP))
      }
      firstChild() {
        return this.enterChild(1, 0, 4)
      }
      lastChild() {
        return this.enterChild(-1, 0, 4)
      }
      childAfter(PP) {
        return this.enterChild(1, PP, 2)
      }
      childBefore(PP) {
        return this.enterChild(-1, PP, -2)
      }
      enter(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.mode;
        return this.buffer ? !(RP & vP.ExcludeBuffers) && this.enterChild(1, PP, JP) : this.yield(this._tree.enter(PP, JP, RP))
      }
      parent() {
        if (!this.buffer) return this.yieldNode(this.mode & vP.IncludeAnonymous ? this._tree._parent : this._tree.parent);
        if (this.stack.length) return this.yieldBuf(this.stack.pop());
        let PP = this.mode & vP.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
        return this.buffer = null, this.yieldNode(PP)
      }
      sibling(PP) {
        if (!this.buffer) return !!this._tree._parent && this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + PP, PP, 0, 4, this.mode));
        let {
          buffer: JP
        } = this.buffer, RP = this.stack.length - 1;
        if (PP < 0) {
          let PP = RP < 0 ? 0 : this.stack[RP] + 4;
          if (this.index != PP) return this.yieldBuf(JP.findChild(PP, this.index, -1, 0, 4))
        } else {
          let PP = JP.buffer[this.index + 3];
          if (PP < (RP < 0 ? JP.buffer.length : JP.buffer[this.stack[RP] + 3])) return this.yieldBuf(PP)
        }
        return RP < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + PP, PP, 0, 4, this.mode))
      }
      nextSibling() {
        return this.sibling(1)
      }
      prevSibling() {
        return this.sibling(-1)
      }
      atLastNode(PP) {
        let JP, RP, {
          buffer: AP
        } = this;
        if (AP) {
          if (PP > 0) {
            if (this.index < AP.buffer.buffer.length) return !1
          } else
            for (let PP = 0; PP < this.index; PP++)
              if (AP.buffer.buffer[PP + 3] < this.index) return !1;
          ({
            index: JP,
            parent: RP
          } = AP)
        } else({
          index: JP,
          _parent: RP
        } = this._tree);
        for (; RP;
          ({
            index: JP,
            _parent: RP
          } = RP))
          if (JP > -1)
            for (let AP = JP + PP, fP = PP < 0 ? -1 : RP._tree.children.length; AP != fP; AP += PP) {
              let PP = RP._tree.children[AP];
              if (this.mode & vP.IncludeAnonymous || PP instanceof pP || !PP.type.isAnonymous || WP(PP)) return !1
            }
        return !0
      }
      move(PP, JP) {
        if (JP && this.enterChild(PP, 0, 4)) return !0;
        for (;;) {
          if (this.sibling(PP)) return !0;
          if (this.atLastNode(PP) || !this.parent()) return !1
        }
      }
      next() {
        let PP = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(1, PP)
      }
      prev() {
        let PP = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(-1, PP)
      }
      moveTo(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        for (;
          (this.from == this.to || (JP < 1 ? this.from >= PP : this.from > PP) || (JP > -1 ? this.to <= PP : this.to < PP)) && this.parent(););
        for (; this.enterChild(1, PP, JP););
        return this
      }
      get node() {
        if (!this.buffer) return this._tree;
        let PP = this.bufferNode,
          JP = null,
          RP = 0;
        if (PP && PP.context == this.buffer) PP: for (let AP = this.index, fP = this.stack.length; fP >= 0;) {
          for (let sP = PP; sP; sP = sP._parent)
            if (sP.index == AP) {
              if (AP == this.index) return sP;
              JP = sP, RP = fP + 1;
              break PP
            } AP = this.stack[--fP]
        }
        for (let AP = RP; AP < this.stack.length; AP++) JP = new hP(this.buffer, JP, this.stack[AP]);
        return this.bufferNode = new hP(this.buffer, JP, this.index)
      }
      get tree() {
        return this.buffer ? null : this._tree._tree
      }
      iterate(PP, JP) {
        for (let RP = 0;;) {
          let AP = !1;
          if (this.type.isAnonymous || !1 !== PP(this)) {
            if (this.firstChild()) {
              RP++;
              continue
            }
            this.type.isAnonymous || (AP = !0)
          }
          for (;;) {
            if (AP && JP && JP(this), AP = this.type.isAnonymous, !RP) return;
            if (this.nextSibling()) break;
            this.parent(), RP--, AP = !0
          }
        }
      }
      matchContext(PP) {
        if (!this.buffer) return DP(this.node.parent, PP);
        let {
          buffer: JP
        } = this.buffer, {
          types: RP
        } = JP.set;
        for (let AP = PP.length - 1, fP = this.stack.length - 1; AP >= 0; fP--) {
          if (fP < 0) return DP(this._tree, PP, AP);
          let sP = RP[JP.buffer[this.stack[fP]]];
          if (!sP.isAnonymous) {
            if (PP[AP] && PP[AP] != sP.name) return !1;
            AP--
          }
        }
        return !0
      }
    }

    function WP(PP) {
      return PP.children.some((PP => PP instanceof pP || !PP.type.isAnonymous || WP(PP)))
    }
    const mP = new WeakMap;

    function OP(PP, JP) {
      if (!PP.isAnonymous || JP instanceof pP || JP.type != PP) return 1;
      let RP = mP.get(JP);
      if (null == RP) {
        RP = 1;
        for (let AP of JP.children) {
          if (AP.type != PP || !(AP instanceof yP)) {
            RP = 1;
            break
          }
          RP += OP(PP, AP)
        }
        mP.set(JP, RP)
      }
      return RP
    }

    function rP(PP, JP, RP, AP, fP, sP, SP, GP, lP) {
      let wP = 0;
      for (let vP = AP; vP < fP; vP++) wP += OP(PP, JP[vP]);
      let IP = Math.ceil(1.5 * wP / 8),
        gP = [],
        jP = [];
      return function JP(RP, AP, fP, SP, GP) {
        for (let wP = fP; wP < SP;) {
          let fP = wP,
            vP = AP[wP],
            yP = OP(PP, RP[wP]);
          for (wP++; wP < SP; wP++) {
            let JP = OP(PP, RP[wP]);
            if (yP + JP >= IP) break;
            yP += JP
          }
          if (wP == fP + 1) {
            if (yP > IP) {
              let PP = RP[fP];
              JP(PP.children, PP.positions, 0, PP.children.length, AP[fP] + GP);
              continue
            }
            gP.push(RP[fP])
          } else {
            let JP = AP[wP - 1] + RP[wP - 1].length - vP;
            gP.push(rP(PP, RP, AP, fP, wP, vP, JP, null, lP))
          }
          jP.push(vP + GP - sP)
        }
      }(JP, RP, AP, fP, 0), (GP || lP)(gP, jP, SP)
    }
    class XP {
      constructor() {
        this.map = new WeakMap
      }
      setBuffer(PP, JP, RP) {
        let AP = this.map.get(PP);
        AP || this.map.set(PP, AP = new Map), AP.set(JP, RP)
      }
      getBuffer(PP, JP) {
        let RP = this.map.get(PP);
        return RP && RP.get(JP)
      }
      set(PP, JP) {
        PP instanceof hP ? this.setBuffer(PP.context.buffer, PP.index, JP) : PP instanceof ZP && this.map.set(PP.tree, JP)
      }
      get(PP) {
        return PP instanceof hP ? this.getBuffer(PP.context.buffer, PP.index) : PP instanceof ZP ? this.map.get(PP.tree) : void 0
      }
      cursorSet(PP, JP) {
        PP.buffer ? this.setBuffer(PP.buffer.buffer, PP.index, JP) : this.map.set(PP.tree, JP)
      }
      cursorGet(PP) {
        return PP.buffer ? this.getBuffer(PP.buffer.buffer, PP.index) : this.map.get(PP.tree)
      }
    }
    class oP {
      constructor(PP, JP, RP, AP) {
        let fP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          sP = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.from = PP, this.to = JP, this.tree = RP, this.offset = AP, this.open = (fP ? 1 : 0) | (sP ? 2 : 0)
      }
      get openStart() {
        return (1 & this.open) > 0
      }
      get openEnd() {
        return (2 & this.open) > 0
      }
      static addTree(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          AP = [new oP(0, PP.length, PP, 0, !1, RP)];
        for (let fP of JP) fP.to > PP.length && AP.push(fP);
        return AP
      }
      static applyChanges(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 128;
        if (!JP.length) return PP;
        let AP = [],
          fP = 1,
          sP = PP.length ? PP[0] : null;
        for (let SP = 0, GP = 0, lP = 0;; SP++) {
          let wP = SP < JP.length ? JP[SP] : null,
            IP = wP ? wP.fromA : 1e9;
          if (IP - GP >= RP)
            for (; sP && sP.from < IP;) {
              let JP = sP;
              if (GP >= JP.from || IP <= JP.to || lP) {
                let PP = Math.max(JP.from, GP) - lP,
                  RP = Math.min(JP.to, IP) - lP;
                JP = PP >= RP ? null : new oP(PP, RP, JP.tree, JP.offset + lP, SP > 0, !!wP)
              }
              if (JP && AP.push(JP), sP.to > IP) break;
              sP = fP < PP.length ? PP[fP++] : null
            }
          if (!wP) break;
          GP = wP.toA, lP = wP.toA - wP.toB
        }
        return AP
      }
    }
    class NP {
      startParse(PP, JP, RP) {
        return "string" == typeof PP && (PP = new cP(PP)), RP = RP ? RP.length ? RP.map((PP => new sP(PP.from, PP.to))) : [new sP(0, 0)] : [new sP(0, PP.length)], this.createParse(PP, JP || [], RP)
      }
      parse(PP, JP, RP) {
        let AP = this.startParse(PP, JP, RP);
        for (;;) {
          let PP = AP.advance();
          if (PP) return PP
        }
      }
    }
    class cP {
      constructor(PP) {
        this.string = PP
      }
      get length() {
        return this.string.length
      }
      chunk(PP) {
        return this.string.slice(PP)
      }
      get lineChunks() {
        return !1
      }
      read(PP, JP) {
        return this.string.slice(PP, JP)
      }
    }
    new SP({
      perNode: !0
    })
  },
  57256: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => jP,
      e: () => lP,
      h: () => gP,
      k: () => mP
    });
    var AP = RP(57248);
    let fP = 0;
    class sP {
      constructor(PP, JP, RP, AP) {
        this.name = PP, this.set = JP, this.base = RP, this.modified = AP, this.id = fP++
      }
      toString() {
        let {
          name: PP
        } = this;
        for (let JP of this.modified) JP.name && (PP = `${JP.name}(${PP})`);
        return PP
      }
      static define(PP, JP) {
        let RP = "string" == typeof PP ? PP : "?";
        if (PP instanceof sP && (JP = PP), null === JP || void 0 === JP ? void 0 : JP.base) throw new Error("Can not derive from a modified tag");
        let AP = new sP(RP, [], null, []);
        if (AP.set.push(AP), JP)
          for (let fP of JP.set) AP.set.push(fP);
        return AP
      }
      static defineModifier(PP) {
        let JP = new GP(PP);
        return PP => PP.modified.indexOf(JP) > -1 ? PP : GP.get(PP.base || PP, PP.modified.concat(JP).sort(((PP, JP) => PP.id - JP.id)))
      }
    }
    let SP = 0;
    class GP {
      constructor(PP) {
        this.name = PP, this.instances = [], this.id = SP++
      }
      static get(PP, JP) {
        if (!JP.length) return PP;
        let RP = JP[0].instances.find((RP => {
          return RP.base == PP && (AP = JP, fP = RP.modified, AP.length == fP.length && AP.every(((PP, JP) => PP == fP[JP])));
          var AP, fP
        }));
        if (RP) return RP;
        let AP = [],
          fP = new sP(PP.name, AP, PP, JP);
        for (let sP of JP) sP.instances.push(fP);
        let SP = function(PP) {
          let JP = [
            []
          ];
          for (let RP = 0; RP < PP.length; RP++)
            for (let AP = 0, fP = JP.length; AP < fP; AP++) JP.push(JP[AP].concat(PP[RP]));
          return JP.sort(((PP, JP) => JP.length - PP.length))
        }(JP);
        for (let sP of PP.set)
          if (!sP.modified.length)
            for (let PP of SP) AP.push(GP.get(sP, PP));
        return fP
      }
    }

    function lP(PP) {
      let JP = Object.create(null);
      for (let RP in PP) {
        let AP = PP[RP];
        Array.isArray(AP) || (AP = [AP]);
        for (let PP of RP.split(" "))
          if (PP) {
            let RP = [],
              fP = 2,
              sP = PP;
            for (let JP = 0;;) {
              if ("..." == sP && JP > 0 && JP + 3 == PP.length) {
                fP = 1;
                break
              }
              let AP = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(sP);
              if (!AP) throw new RangeError("Invalid path: " + PP);
              if (RP.push("*" == AP[0] ? "" : '"' == AP[0][0] ? JSON.parse(AP[0]) : AP[0]), JP += AP[0].length, JP == PP.length) break;
              let SP = PP[JP++];
              if (JP == PP.length && "!" == SP) {
                fP = 0;
                break
              }
              if ("/" != SP) throw new RangeError("Invalid path: " + PP);
              sP = PP.slice(JP)
            }
            let SP = RP.length - 1,
              GP = RP[SP];
            if (!GP) throw new RangeError("Invalid path: " + PP);
            let lP = new IP(AP, fP, SP > 0 ? RP.slice(0, SP) : null);
            JP[GP] = lP.sort(JP[GP])
          }
      }
      return wP.add(JP)
    }
    const wP = new AP.g({
      combine(PP, JP) {
        let RP, AP, fP;
        for (; PP || JP;) {
          if (!PP || JP && PP.depth >= JP.depth ? (fP = JP, JP = JP.next) : (fP = PP, PP = PP.next), RP && RP.mode == fP.mode && !fP.context && !RP.context) continue;
          let sP = new IP(fP.tags, fP.mode, fP.context);
          RP ? RP.next = sP : AP = sP, RP = sP
        }
        return AP
      }
    });
    class IP {
      constructor(PP, JP, RP, AP) {
        this.tags = PP, this.mode = JP, this.context = RP, this.next = AP
      }
      get opaque() {
        return 0 == this.mode
      }
      get inherit() {
        return 1 == this.mode
      }
      sort(PP) {
        return !PP || PP.depth < this.depth ? (this.next = PP, this) : (PP.next = this.sort(PP.next), PP)
      }
      get depth() {
        return this.context ? this.context.length : 0
      }
    }

    function gP(PP, JP) {
      let RP = Object.create(null);
      for (let sP of PP)
        if (Array.isArray(sP.tag))
          for (let PP of sP.tag) RP[PP.id] = sP.class;
        else RP[sP.tag.id] = sP.class;
      let {
        scope: AP,
        all: fP = null
      } = JP || {};
      return {
        style: PP => {
          let JP = fP;
          for (let AP of PP)
            for (let PP of AP.set) {
              let AP = RP[PP.id];
              if (AP) {
                JP = JP ? JP + " " + AP : AP;
                break
              }
            }
          return JP
        },
        scope: AP
      }
    }

    function jP(PP, JP, RP) {
      let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : PP.length,
        sP = new vP(AP, Array.isArray(JP) ? JP : [JP], RP);
      sP.highlightRange(PP.cursor(), AP, fP, "", sP.highlighters), sP.flush(fP)
    }
    IP.empty = new IP([], 2, null);
    class vP {
      constructor(PP, JP, RP) {
        this.at = PP, this.highlighters = JP, this.span = RP, this.class = ""
      }
      startSpan(PP, JP) {
        JP != this.class && (this.flush(PP), PP > this.at && (this.at = PP), this.class = JP)
      }
      flush(PP) {
        PP > this.at && this.class && this.span(this.at, PP, this.class)
      }
      highlightRange(PP, JP, RP, fP, sP) {
        let {
          type: SP,
          from: GP,
          to: lP
        } = PP;
        if (GP >= RP || lP <= JP) return;
        SP.isTop && (sP = this.highlighters.filter((PP => !PP.scope || PP.scope(SP))));
        let gP = fP,
          jP = function(PP) {
            let JP = PP.type.prop(wP);
            for (; JP && JP.context && !PP.matchContext(JP.context);) JP = JP.next;
            return JP || null
          }(PP) || IP.empty,
          vP = function(PP, JP) {
            let RP = null;
            for (let AP of PP) {
              let PP = AP.style(JP);
              PP && (RP = RP ? RP + " " + PP : PP)
            }
            return RP
          }(sP, jP.tags);
        if (vP && (gP && (gP += " "), gP += vP, 1 == jP.mode && (fP += (fP ? " " : "") + vP)), this.startSpan(Math.max(JP, GP), gP), jP.opaque) return;
        let yP = PP.tree && PP.tree.prop(AP.g.mounted);
        if (yP && yP.overlay) {
          let AP = PP.node.enter(yP.overlay[0].from + GP, 1),
            SP = this.highlighters.filter((PP => !PP.scope || PP.scope(yP.tree.type))),
            wP = PP.firstChild();
          for (let IP = 0, jP = GP;; IP++) {
            let vP = IP < yP.overlay.length ? yP.overlay[IP] : null,
              zP = vP ? vP.from + GP : lP,
              pP = Math.max(JP, jP),
              xP = Math.min(RP, zP);
            if (pP < xP && wP)
              for (; PP.from < xP && (this.highlightRange(PP, pP, xP, fP, sP), this.startSpan(Math.min(xP, PP.to), gP), !(PP.to >= zP) && PP.nextSibling()););
            if (!vP || zP > RP) break;
            jP = vP.to + GP, jP > JP && (this.highlightRange(AP.cursor(), Math.max(JP, vP.from + GP), Math.min(RP, jP), "", SP), this.startSpan(Math.min(RP, jP), gP))
          }
          wP && PP.parent()
        } else if (PP.firstChild()) {
          yP && (fP = "");
          do {
            if (!(PP.to <= JP)) {
              if (PP.from >= RP) break;
              this.highlightRange(PP, JP, RP, fP, sP), this.startSpan(Math.min(RP, PP.to), gP)
            }
          } while (PP.nextSibling());
          PP.parent()
        }
      }
    }
    const yP = sP.define,
      zP = yP(),
      pP = yP(),
      xP = yP(pP),
      LP = yP(pP),
      HP = yP(),
      ZP = yP(HP),
      nP = yP(HP),
      DP = yP(),
      TP = yP(DP),
      hP = yP(),
      aP = yP(),
      YP = yP(),
      iP = yP(YP),
      WP = yP(),
      mP = {
        comment: zP,
        lineComment: yP(zP),
        blockComment: yP(zP),
        docComment: yP(zP),
        name: pP,
        variableName: yP(pP),
        typeName: xP,
        tagName: yP(xP),
        propertyName: LP,
        attributeName: yP(LP),
        className: yP(pP),
        labelName: yP(pP),
        namespace: yP(pP),
        macroName: yP(pP),
        literal: HP,
        string: ZP,
        docString: yP(ZP),
        character: yP(ZP),
        attributeValue: yP(ZP),
        number: nP,
        integer: yP(nP),
        float: yP(nP),
        bool: yP(HP),
        regexp: yP(HP),
        escape: yP(HP),
        color: yP(HP),
        url: yP(HP),
        keyword: hP,
        self: yP(hP),
        null: yP(hP),
        atom: yP(hP),
        unit: yP(hP),
        modifier: yP(hP),
        operatorKeyword: yP(hP),
        controlKeyword: yP(hP),
        definitionKeyword: yP(hP),
        moduleKeyword: yP(hP),
        operator: aP,
        derefOperator: yP(aP),
        arithmeticOperator: yP(aP),
        logicOperator: yP(aP),
        bitwiseOperator: yP(aP),
        compareOperator: yP(aP),
        updateOperator: yP(aP),
        definitionOperator: yP(aP),
        typeOperator: yP(aP),
        controlOperator: yP(aP),
        punctuation: YP,
        separator: yP(YP),
        bracket: iP,
        angleBracket: yP(iP),
        squareBracket: yP(iP),
        paren: yP(iP),
        brace: yP(iP),
        content: DP,
        heading: TP,
        heading1: yP(TP),
        heading2: yP(TP),
        heading3: yP(TP),
        heading4: yP(TP),
        heading5: yP(TP),
        heading6: yP(TP),
        contentSeparator: yP(DP),
        list: yP(DP),
        quote: yP(DP),
        emphasis: yP(DP),
        strong: yP(DP),
        link: yP(DP),
        monospace: yP(DP),
        strikethrough: yP(DP),
        inserted: yP(),
        deleted: yP(),
        changed: yP(),
        invalid: yP(),
        meta: WP,
        documentMeta: yP(WP),
        annotation: yP(WP),
        processingInstruction: yP(WP),
        definition: sP.defineModifier("definition"),
        constant: sP.defineModifier("constant"),
        function: sP.defineModifier("function"),
        standard: sP.defineModifier("standard"),
        local: sP.defineModifier("local"),
        special: sP.defineModifier("special")
      };
    for (let OP in mP) {
      let PP = mP[OP];
      PP instanceof sP && (PP.name = OP)
    }
    gP([{
      tag: mP.link,
      class: "tok-link"
    }, {
      tag: mP.heading,
      class: "tok-heading"
    }, {
      tag: mP.emphasis,
      class: "tok-emphasis"
    }, {
      tag: mP.strong,
      class: "tok-strong"
    }, {
      tag: mP.keyword,
      class: "tok-keyword"
    }, {
      tag: mP.atom,
      class: "tok-atom"
    }, {
      tag: mP.bool,
      class: "tok-bool"
    }, {
      tag: mP.url,
      class: "tok-url"
    }, {
      tag: mP.labelName,
      class: "tok-labelName"
    }, {
      tag: mP.inserted,
      class: "tok-inserted"
    }, {
      tag: mP.deleted,
      class: "tok-deleted"
    }, {
      tag: mP.literal,
      class: "tok-literal"
    }, {
      tag: mP.string,
      class: "tok-string"
    }, {
      tag: mP.number,
      class: "tok-number"
    }, {
      tag: [mP.regexp, mP.escape, mP.special(mP.string)],
      class: "tok-string2"
    }, {
      tag: mP.variableName,
      class: "tok-variableName"
    }, {
      tag: mP.local(mP.variableName),
      class: "tok-variableName tok-local"
    }, {
      tag: mP.definition(mP.variableName),
      class: "tok-variableName tok-definition"
    }, {
      tag: mP.special(mP.variableName),
      class: "tok-variableName2"
    }, {
      tag: mP.definition(mP.propertyName),
      class: "tok-propertyName tok-definition"
    }, {
      tag: mP.typeName,
      class: "tok-typeName"
    }, {
      tag: mP.namespace,
      class: "tok-namespace"
    }, {
      tag: mP.className,
      class: "tok-className"
    }, {
      tag: mP.macroName,
      class: "tok-macroName"
    }, {
      tag: mP.propertyName,
      class: "tok-propertyName"
    }, {
      tag: mP.operator,
      class: "tok-operator"
    }, {
      tag: mP.comment,
      class: "tok-comment"
    }, {
      tag: mP.meta,
      class: "tok-meta"
    }, {
      tag: mP.invalid,
      class: "tok-invalid"
    }, {
      tag: mP.punctuation,
      class: "tok-punctuation"
    }])
  },
  57270: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => GP.f,
      i: () => SP.s,
      m: () => SP.D,
      o: () => SP.H,
      p: () => GP.j,
      t: () => TR,
      x: () => GP.M,
      A: () => GP.gb
    });
    var AP = RP(1697),
      fP = RP(1690),
      sP = RP(71),
      SP = RP(57227),
      GP = RP(57233),
      lP = RP(57245),
      wP = RP(57248);

    function IP(PP, JP) {
      return RP => {
        let {
          state: AP,
          dispatch: fP
        } = RP;
        if (AP.readOnly) return !1;
        let sP = PP(JP, AP);
        return !!sP && (fP(AP.update(sP)), !0)
      }
    }
    const gP = IP(xP, 0),
      jP = IP(pP, 0),
      vP = IP(((PP, JP) => pP(PP, JP, function(PP) {
        let JP = [];
        for (let RP of PP.selection.Dp) {
          let AP = PP.doc.lineAt(RP.from),
            fP = RP.to <= AP.to ? AP : PP.doc.lineAt(RP.to);
          fP.from > AP.from && fP.from == RP.to && (fP = RP.to == AP.to + 1 ? AP : PP.doc.lineAt(RP.to - 1));
          let sP = JP.length - 1;
          sP >= 0 && JP[sP].to > AP.from ? JP[sP].to = fP.to : JP.push({
            from: AP.from + /^\s*/.exec(AP.text)[0].length,
            to: fP.to
          })
        }
        return JP
      }(JP))), 0);

    function yP(PP, JP) {
      let RP = PP.languageDataAt("commentTokens", JP, 1);
      return RP.length ? RP[0] : {}
    }
    const zP = 50;

    function pP(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : JP.selection.Dp,
        AP = RP.map((PP => yP(JP, PP.from).block));
      if (!AP.every((PP => PP))) return null;
      let fP = RP.map(((PP, RP) => function(PP, JP, RP, AP) {
        let fP, sP, {
            open: SP,
            close: GP
          } = JP,
          lP = PP.sliceDoc(RP - zP, RP),
          wP = PP.sliceDoc(AP, AP + zP),
          IP = /\s*$/.exec(lP)[0].length,
          gP = /^\s*/.exec(wP)[0].length,
          jP = lP.length - IP;
        if (lP.slice(jP - SP.length, jP) == SP && wP.slice(gP, gP + GP.length) == GP) return {
          open: {
            pos: RP - IP,
            margin: IP && 1
          },
          close: {
            pos: AP + gP,
            margin: gP && 1
          }
        };
        AP - RP <= 2 * zP ? fP = sP = PP.sliceDoc(RP, AP) : (fP = PP.sliceDoc(RP, RP + zP), sP = PP.sliceDoc(AP - zP, AP));
        let vP = /^\s*/.exec(fP)[0].length,
          yP = /\s*$/.exec(sP)[0].length,
          pP = sP.length - yP - GP.length;
        return fP.slice(vP, vP + SP.length) == SP && sP.slice(pP, pP + GP.length) == GP ? {
          open: {
            pos: RP + vP + SP.length,
            margin: /\s/.test(fP.charAt(vP + SP.length)) ? 1 : 0
          },
          close: {
            pos: AP - yP - GP.length,
            margin: /\s/.test(sP.charAt(pP - 1)) ? 1 : 0
          }
        } : null
      }(JP, AP[RP], PP.from, PP.to)));
      if (2 != PP && !fP.every((PP => PP))) return {
        changes: JP.changes(RP.map(((PP, JP) => fP[JP] ? [] : [{
          from: PP.from,
          insert: AP[JP].open + " "
        }, {
          from: PP.to,
          insert: " " + AP[JP].close
        }])))
      };
      if (1 != PP && fP.some((PP => PP))) {
        let PP = [];
        for (let JP, RP = 0; RP < fP.length; RP++)
          if (JP = fP[RP]) {
            let fP = AP[RP],
              {
                open: sP,
                close: SP
              } = JP;
            PP.push({
              from: sP.pos - fP.open.length,
              to: sP.pos + sP.margin
            }, {
              from: SP.pos - SP.margin,
              to: SP.pos + fP.close.length
            })
          } return {
          changes: PP
        }
      }
      return null
    }

    function xP(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : JP.selection.Dp,
        AP = [],
        fP = -1;
      PP: for (let {
          from: sP,
          to: SP
        }
        of RP) {
        let PP, RP = AP.length,
          GP = 1e9;
        for (let lP = sP; lP <= SP;) {
          let RP = JP.doc.lineAt(lP);
          if (void 0 == PP && (PP = yP(JP, RP.from).line, !PP)) continue PP;
          if (RP.from > fP && (sP == SP || SP > RP.from)) {
            fP = RP.from;
            let JP = /^\s*/.exec(RP.text)[0].length,
              sP = JP == RP.length,
              SP = RP.text.slice(JP, JP + PP.length) == PP ? JP : -1;
            JP < RP.text.length && JP < GP && (GP = JP), AP.push({
              line: RP,
              comment: SP,
              token: PP,
              indent: JP,
              empty: sP,
              single: !1
            })
          }
          lP = RP.to + 1
        }
        if (GP < 1e9)
          for (let JP = RP; JP < AP.length; JP++) AP[JP].indent < AP[JP].line.text.length && (AP[JP].indent = GP);
        AP.length == RP + 1 && (AP[RP].single = !0)
      }
      if (2 != PP && AP.some((PP => PP.comment < 0 && (!PP.empty || PP.single)))) {
        let PP = [];
        for (let {
            line: JP,
            token: fP,
            indent: sP,
            empty: SP,
            single: GP
          }
          of AP) !GP && SP || PP.push({
          from: JP.from + sP,
          insert: fP + " "
        });
        let RP = JP.changes(PP);
        return {
          changes: RP,
          selection: JP.selection.map(RP, 1)
        }
      }
      if (1 != PP && AP.some((PP => PP.comment >= 0))) {
        let PP = [];
        for (let {
            line: JP,
            comment: RP,
            token: fP
          }
          of AP)
          if (RP >= 0) {
            let AP = JP.from + RP,
              sP = AP + fP.length;
            " " == JP.text[sP - JP.from] && sP++, PP.push({
              from: AP,
              to: sP
            })
          } return {
          changes: PP
        }
      }
      return null
    }
    const LP = SP.b.define(),
      HP = SP.b.define(),
      ZP = SP.n.define(),
      nP = SP.n.define({
        combine: PP => (0, SP.U)(PP, {
          minDepth: 100,
          newGroupDelay: 500,
          joinToEvent: (PP, JP) => JP
        }, {
          minDepth: Math.max,
          newGroupDelay: Math.min,
          joinToEvent: (PP, JP) => (RP, AP) => PP(RP, AP) || JP(RP, AP)
        })
      }),
      DP = SP.H.define({
        create: () => qP.empty,
        update(PP, JP) {
          let RP = JP.state.facet(nP),
            AP = JP.annotation(LP);
          if (AP) {
            let fP = WP.fromTransaction(JP, AP.selection),
              sP = AP.side,
              SP = 0 == sP ? PP.undone : PP.done;
            return SP = fP ? mP(SP, SP.length, RP.minDepth, fP) : oP(SP, JP.startState.selection), new qP(0 == sP ? AP.rest : SP, 0 == sP ? SP : AP.rest)
          }
          let fP = JP.annotation(HP);
          if ("full" != fP && "before" != fP || (PP = PP.isolate()), !1 === JP.annotation(SP.L.addToHistory)) return JP.changes.empty ? PP : PP.addMapping(JP.changes.desc);
          let sP = WP.fromTransaction(JP),
            GP = JP.annotation(SP.L.time),
            lP = JP.annotation(SP.L.userEvent);
          return sP ? PP = PP.addChanges(sP, GP, lP, RP, JP) : JP.selection && (PP = PP.addSelection(JP.startState.selection, GP, lP, RP.newGroupDelay)), "full" != fP && "after" != fP || (PP = PP.isolate()), PP
        },
        toJSON: PP => ({
          done: PP.done.map((PP => PP.toJSON())),
          undone: PP.undone.map((PP => PP.toJSON()))
        }),
        fromJSON: PP => new qP(PP.done.map(WP.fromJSON), PP.undone.map(WP.fromJSON))
      });

    function TP(PP, JP) {
      return function(RP) {
        let {
          state: AP,
          dispatch: fP
        } = RP;
        if (!JP && AP.readOnly) return !1;
        let sP = AP.field(DP, !1);
        if (!sP) return !1;
        let SP = sP.pop(PP, AP, JP);
        return !!SP && (fP(SP), !0)
      }
    }
    const hP = TP(0, !1),
      aP = TP(1, !1),
      YP = TP(0, !0),
      iP = TP(1, !0);
    class WP {
      constructor(PP, JP, RP, AP, fP) {
        this.changes = PP, this.effects = JP, this.mapped = RP, this.startSelection = AP, this.selectionsAfter = fP
      }
      setSelAfter(PP) {
        return new WP(this.changes, this.effects, this.mapped, this.startSelection, PP)
      }
      toJSON() {
        var PP, JP, RP;
        return {
          changes: null === (PP = this.changes) || void 0 === PP ? void 0 : PP.toJSON(),
          mapped: null === (JP = this.mapped) || void 0 === JP ? void 0 : JP.toJSON(),
          startSelection: null === (RP = this.startSelection) || void 0 === RP ? void 0 : RP.toJSON(),
          selectionsAfter: this.selectionsAfter.map((PP => PP.toJSON()))
        }
      }
      static fromJSON(PP) {
        return new WP(PP.changes && SP.ChangeSet.fromJSON(PP.changes), [], PP.mapped && SP.d.fromJSON(PP.mapped), PP.startSelection && SP.g.fromJSON(PP.startSelection), PP.selectionsAfter.map(SP.g.fromJSON))
      }
      static fromTransaction(PP, JP) {
        let RP = rP;
        for (let AP of PP.startState.facet(ZP)) {
          let JP = AP(PP);
          JP.length && (RP = RP.concat(JP))
        }
        return !RP.length && PP.changes.empty ? null : new WP(PP.changes.invert(PP.startState.doc), RP, void 0, JP || PP.startState.selection, rP)
      }
      static selection(PP) {
        return new WP(void 0, rP, void 0, void 0, PP)
      }
    }

    function mP(PP, JP, RP, AP) {
      let fP = JP + 1 > RP + 20 ? JP - RP - 1 : 0,
        sP = PP.slice(fP, JP);
      return sP.push(AP), sP
    }

    function OP(PP, JP) {
      return PP.length ? JP.length ? PP.concat(JP) : PP : JP
    }
    const rP = [],
      XP = 200;

    function oP(PP, JP) {
      if (PP.length) {
        let RP = PP[PP.length - 1],
          AP = RP.selectionsAfter.slice(Math.max(0, RP.selectionsAfter.length - XP));
        return AP.length && AP[AP.length - 1].eq(JP) ? PP : (AP.push(JP), mP(PP, PP.length - 1, 1e9, RP.setSelAfter(AP)))
      }
      return [WP.selection([JP])]
    }

    function NP(PP) {
      let JP = PP[PP.length - 1],
        RP = PP.slice();
      return RP[PP.length - 1] = JP.setSelAfter(JP.selectionsAfter.slice(0, JP.selectionsAfter.length - 1)), RP
    }

    function cP(PP, JP) {
      if (!PP.length) return PP;
      let RP = PP.length,
        AP = rP;
      for (; RP;) {
        let fP = FP(PP[RP - 1], JP, AP);
        if (fP.changes && !fP.changes.empty || fP.effects.length) {
          let JP = PP.slice(0, RP);
          return JP[RP - 1] = fP, JP
        }
        JP = fP.mapped, RP--, AP = fP.selectionsAfter
      }
      return AP.length ? [WP.selection(AP)] : rP
    }

    function FP(PP, JP, RP) {
      let AP = OP(PP.selectionsAfter.length ? PP.selectionsAfter.map((PP => PP.map(JP))) : rP, RP);
      if (!PP.changes) return WP.selection(AP);
      let fP = PP.changes.map(JP),
        sP = JP.mapDesc(PP.changes, !0),
        GP = PP.mapped ? PP.mapped.composeDesc(sP) : sP;
      return new WP(fP, SP.D.mapEffects(PP.effects, JP), GP, PP.startSelection.map(sP), AP)
    }
    const kP = /^(input\.type|delete)($|\.)/;
    class qP {
      constructor(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
        this.done = PP, this.undone = JP, this.prevTime = RP, this.prevUserEvent = AP
      }
      isolate() {
        return this.prevTime ? new qP(this.done, this.undone) : this
      }
      addChanges(PP, JP, RP, AP, fP) {
        let sP = this.done,
          GP = sP[sP.length - 1];
        return sP = GP && GP.changes && !GP.changes.empty && PP.changes && (!RP || kP.test(RP)) && (!GP.selectionsAfter.length && JP - this.prevTime < AP.newGroupDelay && AP.joinToEvent(fP, function(PP, JP) {
          let RP = [],
            AP = !1;
          return PP.iterChangedRanges(((PP, JP) => RP.push(PP, JP))), JP.iterChangedRanges(((PP, JP, fP, sP) => {
            for (let SP = 0; SP < RP.length;) {
              let PP = RP[SP++],
                JP = RP[SP++];
              sP >= PP && fP <= JP && (AP = !0)
            }
          })), AP
        }(GP.changes, PP.changes)) || "input.type.compose" == RP) ? mP(sP, sP.length - 1, AP.minDepth, new WP(PP.changes.compose(GP.changes), OP(SP.D.mapEffects(PP.effects, GP.changes), GP.effects), GP.mapped, GP.startSelection, rP)) : mP(sP, sP.length, AP.minDepth, PP), new qP(sP, rP, JP, RP)
      }
      addSelection(PP, JP, RP, AP) {
        let fP = this.done.length ? this.done[this.done.length - 1].selectionsAfter : rP;
        return fP.length > 0 && JP - this.prevTime < AP && RP == this.prevUserEvent && RP && /^select($|\.)/.test(RP) && (sP = fP[fP.length - 1], SP = PP, sP.Dp.length == SP.Dp.length && 0 === sP.Dp.filter(((PP, JP) => PP.empty != SP.Dp[JP].empty)).length) ? this : new qP(oP(this.done, PP), this.undone, JP, RP);
        var sP, SP
      }
      addMapping(PP) {
        return new qP(cP(this.done, PP), cP(this.undone, PP), this.prevTime, this.prevUserEvent)
      }
      pop(PP, JP, RP) {
        let AP = 0 == PP ? this.done : this.undone;
        if (0 == AP.length) return null;
        let fP = AP[AP.length - 1],
          sP = fP.selectionsAfter[0] || (fP.startSelection ? fP.startSelection.map(fP.changes.invertedDesc, 1) : JP.selection);
        if (RP && fP.selectionsAfter.length) return JP.update({
          selection: fP.selectionsAfter[fP.selectionsAfter.length - 1],
          annotations: LP.of({
            side: PP,
            rest: NP(AP),
            selection: sP
          }),
          userEvent: 0 == PP ? "select.undo" : "select.redo",
          scrollIntoView: !0
        });
        if (fP.changes) {
          let RP = 1 == AP.length ? rP : AP.slice(0, AP.length - 1);
          return fP.mapped && (RP = cP(RP, fP.mapped)), JP.update({
            changes: fP.changes,
            selection: fP.startSelection,
            effects: fP.effects,
            annotations: LP.of({
              side: PP,
              rest: RP,
              selection: sP
            }),
            filter: !1,
            userEvent: 0 == PP ? "undo" : "redo",
            scrollIntoView: !0
          })
        }
        return null
      }
    }
    qP.empty = new qP(rP, rP);
    const eP = [{
      key: "Mod-z",
      run: hP,
      preventDefault: !0
    }, {
      key: "Mod-y",
      mac: "Mod-Shift-z",
      run: aP,
      preventDefault: !0
    }, {
      linux: "Ctrl-Shift-z",
      run: aP,
      preventDefault: !0
    }, {
      key: "Mod-u",
      run: YP,
      preventDefault: !0
    }, {
      key: "Alt-u",
      mac: "Mod-Shift-u",
      run: iP,
      preventDefault: !0
    }];

    function dP(PP, JP) {
      return SP.g.create(PP.Dp.map(JP), PP.mainIndex)
    }

    function KP(PP, JP) {
      return PP.update({
        selection: JP,
        scrollIntoView: !0,
        userEvent: "select"
      })
    }

    function BP(PP, JP) {
      let {
        state: RP,
        dispatch: AP
      } = PP, fP = dP(RP.selection, JP);
      return !fP.eq(RP.selection, !0) && (AP(KP(RP, fP)), !0)
    }

    function QP(PP, JP) {
      return SP.g.cursor(JP ? PP.to : PP.from)
    }

    function CP(PP, JP) {
      return BP(PP, (RP => RP.empty ? PP.moveByChar(RP, JP) : QP(RP, JP)))
    }

    function MP(PP) {
      return PP.textDirectionAt(PP.state.selection.main.head) == GP.d.LTR
    }
    const UP = PP => CP(PP, !MP(PP)),
      tP = PP => CP(PP, MP(PP));

    function bP(PP, JP) {
      return BP(PP, (RP => RP.empty ? PP.moveByGroup(RP, JP) : QP(RP, JP)))
    }
    "undefined" != typeof Intl && Intl.Segmenter;

    function VP(PP, JP, RP) {
      if (JP.type.prop(RP)) return !0;
      let AP = JP.to - JP.from;
      return AP && (AP > 2 || /[^\s,.;:]/.test(PP.sliceDoc(JP.from, JP.to))) || JP.firstChild
    }

    function EP(PP, JP, RP) {
      let AP, fP, sP = (0, lP.pb)(PP).resolveInner(JP.head),
        GP = RP ? wP.g.closedBy : wP.g.openedBy;
      for (let SP = JP.head;;) {
        let JP = RP ? sP.childAfter(SP) : sP.childBefore(SP);
        if (!JP) break;
        VP(PP, JP, GP) ? sP = JP : SP = RP ? JP.to : JP.from
      }
      return fP = sP.type.prop(GP) && (AP = RP ? (0, lP.gb)(PP, sP.from, 1) : (0, lP.gb)(PP, sP.to, -1)) && AP.matched ? RP ? AP.end.to : AP.end.from : RP ? sP.to : sP.from, SP.g.cursor(fP, RP ? -1 : 1)
    }

    function uP(PP, JP) {
      return BP(PP, (RP => {
        if (!RP.empty) return QP(RP, JP);
        let AP = PP.moveVertically(RP, JP);
        return AP.head != RP.head ? AP : PP.moveToLineBoundary(RP, JP)
      }))
    }
    const PJ = PP => uP(PP, !1),
      JJ = PP => uP(PP, !0);

    function RJ(PP) {
      let JP, RP = PP.scrollDOM.clientHeight < PP.scrollDOM.scrollHeight - 2,
        AP = 0,
        fP = 0;
      if (RP) {
        for (let JP of PP.state.facet(GP.f.scrollMargins)) {
          let RP = JP(PP);
          (null === RP || void 0 === RP ? void 0 : RP.top) && (AP = Math.max(null === RP || void 0 === RP ? void 0 : RP.top, AP)), (null === RP || void 0 === RP ? void 0 : RP.bottom) && (fP = Math.max(null === RP || void 0 === RP ? void 0 : RP.bottom, fP))
        }
        JP = PP.scrollDOM.clientHeight - AP - fP
      } else JP = (PP.dom.ownerDocument.defaultView || window).innerHeight;
      return {
        marginTop: AP,
        marginBottom: fP,
        selfScroll: RP,
        height: Math.max(PP.defaultLineHeight, JP - 5)
      }
    }

    function AJ(PP, JP) {
      let RP, AP = RJ(PP),
        {
          state: fP
        } = PP,
        sP = dP(fP.selection, (RP => RP.empty ? PP.moveVertically(RP, JP, AP.height) : QP(RP, JP)));
      if (sP.eq(fP.selection)) return !1;
      if (AP.selfScroll) {
        let JP = PP.coordsAtPos(fP.selection.main.head),
          SP = PP.scrollDOM.getBoundingClientRect(),
          lP = SP.top + AP.marginTop,
          wP = SP.bottom - AP.marginBottom;
        JP && JP.top > lP && JP.bottom < wP && (RP = GP.f.scrollIntoView(sP.main.head, {
          y: "start",
          yMargin: JP.top - lP
        }))
      }
      return PP.dispatch(KP(fP, sP), {
        effects: RP
      }), !0
    }
    const fJ = PP => AJ(PP, !1),
      sJ = PP => AJ(PP, !0);

    function SJ(PP, JP, RP) {
      let AP = PP.lineBlockAt(JP.head),
        fP = PP.moveToLineBoundary(JP, RP);
      if (fP.head == JP.head && fP.head != (RP ? AP.to : AP.from) && (fP = PP.moveToLineBoundary(JP, RP, !1)), !RP && fP.head == AP.from && AP.length) {
        let RP = /^\s*/.exec(PP.state.sliceDoc(AP.from, Math.min(AP.from + 100, AP.to)))[0].length;
        RP && JP.head != AP.from + RP && (fP = SP.g.cursor(AP.from + RP))
      }
      return fP
    }

    function GJ(PP, JP, RP) {
      let AP = !1,
        fP = dP(PP.selection, (JP => {
          let fP = (0, lP.gb)(PP, JP.head, -1) || (0, lP.gb)(PP, JP.head, 1) || JP.head > 0 && (0, lP.gb)(PP, JP.head - 1, 1) || JP.head < PP.doc.length && (0, lP.gb)(PP, JP.head + 1, -1);
          if (!fP || !fP.end) return JP;
          AP = !0;
          let sP = fP.start.from == JP.head ? fP.end.to : fP.end.from;
          return RP ? SP.g.range(JP.anchor, sP) : SP.g.cursor(sP)
        }));
      return !!AP && (JP(KP(PP, fP)), !0)
    }

    function lJ(PP, JP) {
      let RP = dP(PP.state.selection, (PP => {
        let RP = JP(PP);
        return SP.g.range(PP.anchor, RP.head, RP.goalColumn, RP.bidiLevel || void 0, RP.assoc)
      }));
      return !RP.eq(PP.state.selection) && (PP.dispatch(KP(PP.state, RP)), !0)
    }

    function wJ(PP, JP) {
      return lJ(PP, (RP => PP.moveByChar(RP, JP)))
    }
    const IJ = PP => wJ(PP, !MP(PP)),
      gJ = PP => wJ(PP, MP(PP));

    function jJ(PP, JP) {
      return lJ(PP, (RP => PP.moveByGroup(RP, JP)))
    }

    function vJ(PP, JP) {
      return lJ(PP, (RP => PP.moveVertically(RP, JP)))
    }
    const yJ = PP => vJ(PP, !1),
      zJ = PP => vJ(PP, !0);

    function pJ(PP, JP) {
      return lJ(PP, (RP => PP.moveVertically(RP, JP, RJ(PP).height)))
    }
    const xJ = PP => pJ(PP, !1),
      LJ = PP => pJ(PP, !0),
      HJ = PP => {
        let {
          state: JP,
          dispatch: RP
        } = PP;
        return RP(KP(JP, {
          anchor: 0
        })), !0
      },
      ZJ = PP => {
        let {
          state: JP,
          dispatch: RP
        } = PP;
        return RP(KP(JP, {
          anchor: JP.doc.length
        })), !0
      },
      nJ = PP => {
        let {
          state: JP,
          dispatch: RP
        } = PP;
        return RP(KP(JP, {
          anchor: JP.selection.main.anchor,
          head: 0
        })), !0
      },
      DJ = PP => {
        let {
          state: JP,
          dispatch: RP
        } = PP;
        return RP(KP(JP, {
          anchor: JP.selection.main.anchor,
          head: JP.doc.length
        })), !0
      };

    function TJ(PP, JP) {
      let {
        state: RP
      } = PP, AP = RP.selection, fP = RP.selection.Dp.slice();
      for (let sP of RP.selection.Dp) {
        let AP = RP.doc.lineAt(sP.head);
        if (JP ? AP.to < PP.state.doc.length : AP.from > 0)
          for (let RP = sP;;) {
            let sP = PP.moveVertically(RP, JP);
            if (sP.head < AP.from || sP.head > AP.to) {
              fP.some((PP => PP.head == sP.head)) || fP.push(sP);
              break
            }
            if (sP.head == RP.head) break;
            RP = sP
          }
      }
      return fP.length != AP.Dp.length && (PP.dispatch(KP(RP, SP.g.create(fP, fP.length - 1))), !0)
    }

    function hJ(PP, JP) {
      if (PP.state.readOnly) return !1;
      let RP = "delete.selection",
        {
          state: AP
        } = PP,
        fP = AP.changeByRange((AP => {
          let {
            from: fP,
            to: sP
          } = AP;
          if (fP == sP) {
            let SP = JP(AP);
            SP < fP ? (RP = "delete.backward", SP = aJ(PP, SP, !1)) : SP > fP && (RP = "delete.forward", SP = aJ(PP, SP, !0)), fP = Math.min(fP, SP), sP = Math.max(sP, SP)
          } else fP = aJ(PP, fP, !1), sP = aJ(PP, sP, !0);
          return fP == sP ? {
            range: AP
          } : {
            changes: {
              from: fP,
              to: sP
            },
            range: SP.g.cursor(fP, fP < AP.head ? -1 : 1)
          }
        }));
      return !fP.changes.empty && (PP.dispatch(AP.update(fP, {
        scrollIntoView: !0,
        userEvent: RP,
        effects: "delete.selection" == RP ? GP.f.announce.of(AP.phrase("Selection deleted")) : void 0
      })), !0)
    }

    function aJ(PP, JP, RP) {
      if (PP instanceof GP.f)
        for (let AP of PP.state.facet(GP.f.atomicRanges).map((JP => JP(PP)))) AP.between(JP, JP, ((PP, AP) => {
          PP < JP && AP > JP && (JP = RP ? AP : PP)
        }));
      return JP
    }
    const YJ = (PP, JP, RP) => hJ(PP, (AP => {
        let fP, sP, GP = AP.from,
          {
            state: wP
          } = PP,
          IP = wP.doc.lineAt(GP);
        if (RP && !JP && GP > IP.from && GP < IP.from + 200 && !/[^ \t]/.test(fP = IP.text.slice(0, GP - IP.from))) {
          if ("\t" == fP[fP.length - 1]) return GP - 1;
          let PP = (0, SP.X)(fP, wP.tabSize) % (0, lP.W)(wP) || (0, lP.W)(wP);
          for (let JP = 0; JP < PP && " " == fP[fP.length - 1 - JP]; JP++) GP--;
          sP = GP
        } else sP = (0, SP.Y)(IP.text, GP - IP.from, JP, JP) + IP.from, sP == GP && IP.number != (JP ? wP.doc.lines : 1) ? sP += JP ? 1 : -1 : !JP && /[\ufe00-\ufe0f]/.test(IP.text.slice(sP - IP.from, GP - IP.from)) && (sP = (0, SP.Y)(IP.text, sP - IP.from, !1, !1) + IP.from);
        return sP
      })),
      iJ = PP => YJ(PP, !1, !0),
      WJ = PP => YJ(PP, !0, !1),
      mJ = (PP, JP) => hJ(PP, (RP => {
        let AP = RP.head,
          {
            state: fP
          } = PP,
          sP = fP.doc.lineAt(AP),
          GP = fP.charCategorizer(AP);
        for (let PP = null;;) {
          if (AP == (JP ? sP.to : sP.from)) {
            AP == RP.head && sP.number != (JP ? fP.doc.lines : 1) && (AP += JP ? 1 : -1);
            break
          }
          let lP = (0, SP.Y)(sP.text, AP - sP.from, JP) + sP.from,
            wP = sP.text.slice(Math.min(AP, lP) - sP.from, Math.max(AP, lP) - sP.from),
            IP = GP(wP);
          if (null != PP && IP != PP) break;
          " " == wP && AP == RP.head || (PP = IP), AP = lP
        }
        return AP
      })),
      OJ = PP => mJ(PP, !1);

    function rJ(PP) {
      let JP = [],
        RP = -1;
      for (let AP of PP.selection.Dp) {
        let fP = PP.doc.lineAt(AP.from),
          sP = PP.doc.lineAt(AP.to);
        if (AP.empty || AP.to != sP.from || (sP = PP.doc.lineAt(AP.to - 1)), RP >= fP.number) {
          let PP = JP[JP.length - 1];
          PP.to = sP.to, PP.Dp.push(AP)
        } else JP.push({
          from: fP.from,
          to: sP.to,
          Dp: [AP]
        });
        RP = sP.number + 1
      }
      return JP
    }

    function XJ(PP, JP, RP) {
      if (PP.readOnly) return !1;
      let AP = [],
        fP = [];
      for (let sP of rJ(PP)) {
        if (RP ? sP.to == PP.doc.length : 0 == sP.from) continue;
        let JP = PP.doc.lineAt(RP ? sP.to + 1 : sP.from - 1),
          GP = JP.length + 1;
        if (RP) {
          AP.push({
            from: sP.to,
            to: JP.to
          }, {
            from: sP.from,
            insert: JP.text + PP.lineBreak
          });
          for (let JP of sP.Dp) fP.push(SP.g.range(Math.min(PP.doc.length, JP.anchor + GP), Math.min(PP.doc.length, JP.head + GP)))
        } else {
          AP.push({
            from: JP.from,
            to: sP.from
          }, {
            from: sP.to,
            insert: PP.lineBreak + JP.text
          });
          for (let PP of sP.Dp) fP.push(SP.g.range(PP.anchor - GP, PP.head - GP))
        }
      }
      return !!AP.length && (JP(PP.update({
        changes: AP,
        scrollIntoView: !0,
        selection: SP.g.create(fP, PP.selection.mainIndex),
        userEvent: "move.line"
      })), !0)
    }

    function oJ(PP, JP, RP) {
      if (PP.readOnly) return !1;
      let AP = [];
      for (let sP of rJ(PP)) RP ? AP.push({
        from: sP.from,
        insert: PP.doc.slice(sP.from, sP.to) + PP.lineBreak
      }) : AP.push({
        from: sP.to,
        insert: PP.lineBreak + PP.doc.slice(sP.from, sP.to)
      });
      let fP = PP.changes(AP);
      return JP(PP.update({
        changes: fP,
        selection: PP.selection.map(fP, RP ? 1 : -1),
        scrollIntoView: !0,
        userEvent: "input.copyline"
      })), !0
    }
    const NJ = cJ(!1);

    function cJ(PP) {
      return JP => {
        let {
          state: RP,
          dispatch: AP
        } = JP;
        if (RP.readOnly) return !1;
        let fP = RP.changeByRange((JP => {
          let {
            from: AP,
            to: fP
          } = JP, sP = RP.doc.lineAt(AP), GP = !PP && AP == fP && function(PP, JP) {
            if (/\(\)|\[\]|\{\}/.test(PP.sliceDoc(JP - 1, JP + 1))) return {
              from: JP,
              to: JP
            };
            let RP, AP = (0, lP.pb)(PP).resolveInner(JP),
              fP = AP.childBefore(JP),
              sP = AP.childAfter(JP);
            return fP && sP && fP.to <= JP && sP.from >= JP && (RP = fP.type.prop(wP.g.closedBy)) && RP.indexOf(sP.name) > -1 && PP.doc.lineAt(fP.to).from == PP.doc.lineAt(sP.from).from && !/\S/.test(PP.sliceDoc(fP.to, sP.from)) ? {
              from: fP.to,
              to: sP.from
            } : null
          }(RP, AP);
          PP && (AP = fP = (fP <= sP.to ? sP : RP.doc.lineAt(fP)).to);
          let IP = new lP.d(RP, {
              simulateBreak: AP,
              simulateDoubleBreak: !!GP
            }),
            gP = (0, lP.Y)(IP, AP);
          for (null == gP && (gP = (0, SP.X)(/^\s*/.exec(RP.doc.lineAt(AP).text)[0], RP.tabSize)); fP < sP.to && /\s/.test(sP.text[fP - sP.from]);) fP++;
          GP ? ({
            from: AP,
            to: fP
          } = GP) : AP > sP.from && AP < sP.from + 100 && !/\S/.test(sP.text.slice(0, AP)) && (AP = sP.from);
          let jP = ["", (0, lP.eb)(RP, gP)];
          return GP && jP.push((0, lP.eb)(RP, IP.lineIndent(sP.from, -1))), {
            changes: {
              from: AP,
              to: fP,
              insert: SP.J.of(jP)
            },
            range: SP.g.cursor(AP + 1 + jP[1].length)
          }
        }));
        return AP(RP.update(fP, {
          scrollIntoView: !0,
          userEvent: "input"
        })), !0
      }
    }

    function FJ(PP, JP) {
      let RP = -1;
      return PP.changeByRange((AP => {
        let fP = [];
        for (let SP = AP.from; SP <= AP.to;) {
          let sP = PP.doc.lineAt(SP);
          sP.number > RP && (AP.empty || AP.to > sP.from) && (JP(sP, fP, AP), RP = sP.number), SP = sP.to + 1
        }
        let sP = PP.changes(fP);
        return {
          changes: fP,
          range: SP.g.range(sP.mapPos(AP.anchor, 1), sP.mapPos(AP.head, 1))
        }
      }))
    }
    const kJ = PP => {
        let {
          state: JP,
          dispatch: RP
        } = PP;
        return !JP.readOnly && (RP(JP.update(FJ(JP, ((PP, RP) => {
          RP.push({
            from: PP.from,
            insert: JP.facet(lP.fb)
          })
        })), {
          userEvent: "input.indent"
        })), !0)
      },
      qJ = PP => {
        let {
          state: JP,
          dispatch: RP
        } = PP;
        return !JP.readOnly && (RP(JP.update(FJ(JP, ((PP, RP) => {
          let AP = /^\s*/.exec(PP.text)[0];
          if (!AP) return;
          let fP = (0, SP.X)(AP, JP.tabSize),
            sP = 0,
            GP = (0, lP.eb)(JP, Math.max(0, fP - (0, lP.W)(JP)));
          for (; sP < AP.length && sP < GP.length && AP.charCodeAt(sP) == GP.charCodeAt(sP);) sP++;
          RP.push({
            from: PP.from + sP,
            to: PP.from + AP.length,
            insert: GP.slice(sP)
          })
        })), {
          userEvent: "delete.dedent"
        })), !0)
      },
      eJ = [{
        key: "Alt-ArrowLeft",
        mac: "Ctrl-ArrowLeft",
        run: PP => BP(PP, (JP => EP(PP.state, JP, !MP(PP)))),
        shift: PP => lJ(PP, (JP => EP(PP.state, JP, !MP(PP))))
      }, {
        key: "Alt-ArrowRight",
        mac: "Ctrl-ArrowRight",
        run: PP => BP(PP, (JP => EP(PP.state, JP, MP(PP)))),
        shift: PP => lJ(PP, (JP => EP(PP.state, JP, MP(PP))))
      }, {
        key: "Alt-ArrowUp",
        run: PP => {
          let {
            state: JP,
            dispatch: RP
          } = PP;
          return XJ(JP, RP, !1)
        }
      }, {
        key: "Shift-Alt-ArrowUp",
        run: PP => {
          let {
            state: JP,
            dispatch: RP
          } = PP;
          return oJ(JP, RP, !1)
        }
      }, {
        key: "Alt-ArrowDown",
        run: PP => {
          let {
            state: JP,
            dispatch: RP
          } = PP;
          return XJ(JP, RP, !0)
        }
      }, {
        key: "Shift-Alt-ArrowDown",
        run: PP => {
          let {
            state: JP,
            dispatch: RP
          } = PP;
          return oJ(JP, RP, !0)
        }
      }, {
        key: "Mod-Alt-ArrowUp",
        run: PP => TJ(PP, !1)
      }, {
        key: "Mod-Alt-ArrowDown",
        run: PP => TJ(PP, !0)
      }, {
        key: "Escape",
        run: PP => {
          let {
            state: JP,
            dispatch: RP
          } = PP, AP = JP.selection, fP = null;
          return AP.Dp.length > 1 ? fP = SP.g.create([AP.main]) : AP.main.empty || (fP = SP.g.create([SP.g.cursor(AP.main.head)])), !!fP && (RP(KP(JP, fP)), !0)
        }
      }, {
        key: "Mod-Enter",
        run: cJ(!0)
      }, {
        key: "Alt-l",
        mac: "Ctrl-l",
        run: PP => {
          let {
            state: JP,
            dispatch: RP
          } = PP, AP = rJ(JP).map((PP => {
            let {
              from: RP,
              to: AP
            } = PP;
            return SP.g.range(RP, Math.min(AP + 1, JP.doc.length))
          }));
          return RP(JP.update({
            selection: SP.g.create(AP),
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Mod-i",
        run: PP => {
          let {
            state: JP,
            dispatch: RP
          } = PP, AP = dP(JP.selection, (PP => {
            let RP = (0, lP.pb)(JP),
              AP = RP.resolveStack(PP.from, 1);
            if (PP.empty) {
              let JP = RP.resolveStack(PP.from, -1);
              JP.node.from >= AP.node.from && JP.node.to <= AP.node.to && (AP = JP)
            }
            for (let JP = AP; JP; JP = JP.next) {
              let {
                node: RP
              } = JP;
              if ((RP.from < PP.from && RP.to >= PP.to || RP.to > PP.to && RP.from <= PP.from) && JP.next) return SP.g.range(RP.to, RP.from)
            }
            return PP
          }));
          return !AP.eq(JP.selection) && (RP(KP(JP, AP)), !0)
        },
        preventDefault: !0
      }, {
        key: "Mod-[",
        run: qJ
      }, {
        key: "Mod-]",
        run: kJ
      }, {
        key: "Mod-Alt-\\",
        run: PP => {
          let {
            state: JP,
            dispatch: RP
          } = PP;
          if (JP.readOnly) return !1;
          let AP = Object.create(null),
            fP = new lP.d(JP, {
              overrideIndentation: PP => {
                let JP = AP[PP];
                return null == JP ? -1 : JP
              }
            }),
            sP = FJ(JP, ((PP, RP, sP) => {
              let SP = (0, lP.Y)(fP, PP.from);
              if (null == SP) return;
              /\S/.test(PP.text) || (SP = 0);
              let GP = /^\s*/.exec(PP.text)[0],
                wP = (0, lP.eb)(JP, SP);
              (GP != wP || sP.from < PP.from + GP.length) && (AP[PP.from] = SP, RP.push({
                from: PP.from,
                to: PP.from + GP.length,
                insert: wP
              }))
            }));
          return sP.changes.empty || RP(JP.update(sP, {
            userEvent: "indent"
          })), !0
        }
      }, {
        key: "Shift-Mod-k",
        run: PP => {
          if (PP.state.readOnly) return !1;
          let {
            state: JP
          } = PP, RP = JP.changes(rJ(JP).map((PP => {
            let {
              from: RP,
              to: AP
            } = PP;
            return RP > 0 ? RP-- : AP < JP.doc.length && AP++, {
              from: RP,
              to: AP
            }
          }))), AP = dP(JP.selection, (JP => {
            let RP;
            if (PP.lineWrapping) {
              let AP = PP.lineBlockAt(JP.head),
                fP = PP.coordsAtPos(JP.head, JP.assoc || 1);
              fP && (RP = AP.bottom + PP.documentTop - fP.bottom + PP.defaultLineHeight / 2)
            }
            return PP.moveVertically(JP, !0, RP)
          })).map(RP);
          return PP.dispatch({
            changes: RP,
            selection: AP,
            scrollIntoView: !0,
            userEvent: "delete.line"
          }), !0
        }
      }, {
        key: "Shift-Mod-\\",
        run: PP => {
          let {
            state: JP,
            dispatch: RP
          } = PP;
          return GJ(JP, RP, !1)
        }
      }, {
        key: "Mod-/",
        run: PP => {
          let {
            state: JP
          } = PP, RP = JP.doc.lineAt(JP.selection.main.from), AP = yP(PP.state, RP.from);
          return AP.line ? gP(PP) : !!AP.block && vP(PP)
        }
      }, {
        key: "Alt-A",
        run: jP
      }, {
        key: "Ctrl-m",
        mac: "Shift-Alt-m",
        run: PP => (PP.setTabFocusMode(), !0)
      }].concat([{
        key: "ArrowLeft",
        run: UP,
        shift: IJ,
        preventDefault: !0
      }, {
        key: "Mod-ArrowLeft",
        mac: "Alt-ArrowLeft",
        run: PP => bP(PP, !MP(PP)),
        shift: PP => jJ(PP, !MP(PP)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowLeft",
        run: PP => BP(PP, (JP => SJ(PP, JP, !MP(PP)))),
        shift: PP => lJ(PP, (JP => SJ(PP, JP, !MP(PP)))),
        preventDefault: !0
      }, {
        key: "ArrowRight",
        run: tP,
        shift: gJ,
        preventDefault: !0
      }, {
        key: "Mod-ArrowRight",
        mac: "Alt-ArrowRight",
        run: PP => bP(PP, MP(PP)),
        shift: PP => jJ(PP, MP(PP)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowRight",
        run: PP => BP(PP, (JP => SJ(PP, JP, MP(PP)))),
        shift: PP => lJ(PP, (JP => SJ(PP, JP, MP(PP)))),
        preventDefault: !0
      }, {
        key: "ArrowUp",
        run: PJ,
        shift: yJ,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowUp",
        run: HJ,
        shift: nJ
      }, {
        mac: "Ctrl-ArrowUp",
        run: fJ,
        shift: xJ
      }, {
        key: "ArrowDown",
        run: JJ,
        shift: zJ,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowDown",
        run: ZJ,
        shift: DJ
      }, {
        mac: "Ctrl-ArrowDown",
        run: sJ,
        shift: LJ
      }, {
        key: "PageUp",
        run: fJ,
        shift: xJ
      }, {
        key: "PageDown",
        run: sJ,
        shift: LJ
      }, {
        key: "Home",
        run: PP => BP(PP, (JP => SJ(PP, JP, !1))),
        shift: PP => lJ(PP, (JP => SJ(PP, JP, !1))),
        preventDefault: !0
      }, {
        key: "Mod-Home",
        run: HJ,
        shift: nJ
      }, {
        key: "End",
        run: PP => BP(PP, (JP => SJ(PP, JP, !0))),
        shift: PP => lJ(PP, (JP => SJ(PP, JP, !0))),
        preventDefault: !0
      }, {
        key: "Mod-End",
        run: ZJ,
        shift: DJ
      }, {
        key: "Enter",
        run: NJ,
        shift: NJ
      }, {
        key: "Mod-a",
        run: PP => {
          let {
            state: JP,
            dispatch: RP
          } = PP;
          return RP(JP.update({
            selection: {
              anchor: 0,
              head: JP.doc.length
            },
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Backspace",
        run: iJ,
        shift: iJ,
        preventDefault: !0
      }, {
        key: "Delete",
        run: WJ,
        preventDefault: !0
      }, {
        key: "Mod-Backspace",
        mac: "Alt-Backspace",
        run: OJ,
        preventDefault: !0
      }, {
        key: "Mod-Delete",
        mac: "Alt-Delete",
        run: PP => mJ(PP, !0),
        preventDefault: !0
      }, {
        mac: "Mod-Backspace",
        run: PP => hJ(PP, (JP => {
          let RP = PP.moveToLineBoundary(JP, !1).head;
          return JP.head > RP ? RP : Math.max(0, JP.head - 1)
        })),
        preventDefault: !0
      }, {
        mac: "Mod-Delete",
        run: PP => hJ(PP, (JP => {
          let RP = PP.moveToLineBoundary(JP, !0).head;
          return JP.head < RP ? RP : Math.min(PP.state.doc.length, JP.head + 1)
        })),
        preventDefault: !0
      }].concat([{
        key: "Ctrl-b",
        run: UP,
        shift: IJ,
        preventDefault: !0
      }, {
        key: "Ctrl-f",
        run: tP,
        shift: gJ
      }, {
        key: "Ctrl-p",
        run: PJ,
        shift: yJ
      }, {
        key: "Ctrl-n",
        run: JJ,
        shift: zJ
      }, {
        key: "Ctrl-a",
        run: PP => BP(PP, (JP => SP.g.cursor(PP.lineBlockAt(JP.head).from, 1))),
        shift: PP => lJ(PP, (JP => SP.g.cursor(PP.lineBlockAt(JP.head).from)))
      }, {
        key: "Ctrl-e",
        run: PP => BP(PP, (JP => SP.g.cursor(PP.lineBlockAt(JP.head).to, -1))),
        shift: PP => lJ(PP, (JP => SP.g.cursor(PP.lineBlockAt(JP.head).to)))
      }, {
        key: "Ctrl-d",
        run: WJ
      }, {
        key: "Ctrl-h",
        run: iJ
      }, {
        key: "Ctrl-k",
        run: PP => hJ(PP, (JP => {
          let RP = PP.lineBlockAt(JP.head).to;
          return JP.head < RP ? RP : Math.min(PP.state.doc.length, JP.head + 1)
        }))
      }, {
        key: "Ctrl-Alt-h",
        run: OJ
      }, {
        key: "Ctrl-o",
        run: PP => {
          let {
            state: JP,
            dispatch: RP
          } = PP;
          if (JP.readOnly) return !1;
          let AP = JP.changeByRange((PP => ({
            changes: {
              from: PP.from,
              to: PP.to,
              insert: SP.J.of(["", ""])
            },
            range: SP.g.cursor(PP.from)
          })));
          return RP(JP.update(AP, {
            scrollIntoView: !0,
            userEvent: "input"
          })), !0
        }
      }, {
        key: "Ctrl-t",
        run: PP => {
          let {
            state: JP,
            dispatch: RP
          } = PP;
          if (JP.readOnly) return !1;
          let AP = JP.changeByRange((PP => {
            if (!PP.empty || 0 == PP.from || PP.from == JP.doc.length) return {
              range: PP
            };
            let RP = PP.from,
              AP = JP.doc.lineAt(RP),
              fP = RP == AP.from ? RP - 1 : (0, SP.Y)(AP.text, RP - AP.from, !1) + AP.from,
              sP = RP == AP.to ? RP + 1 : (0, SP.Y)(AP.text, RP - AP.from, !0) + AP.from;
            return {
              changes: {
                from: fP,
                to: sP,
                insert: JP.doc.slice(RP, sP).append(JP.doc.slice(fP, RP))
              },
              range: SP.g.cursor(sP)
            }
          }));
          return !AP.changes.empty && (RP(JP.update(AP, {
            scrollIntoView: !0,
            userEvent: "move.character"
          })), !0)
        }
      }, {
        key: "Ctrl-v",
        run: sJ
      }].map((PP => ({
        mac: PP.key,
        run: PP.run,
        shift: PP.shift
      }))))),
      dJ = {
        key: "Tab",
        run: kJ,
        shift: qJ
      };
    var KJ = RP(57272),
      BJ = RP(57224),
      QJ = RP(57279),
      CJ = function(PP) {
        void 0 === PP && (PP = {});
        var {
          crosshairCursor: JP = !1
        } = PP, RP = [];
        !1 !== PP.closeBracketsKeymap && (RP = RP.concat(BJ.g)), !1 !== PP.defaultKeymap && (RP = RP.concat(eJ)), !1 !== PP.searchKeymap && (RP = RP.concat(KJ.h)), !1 !== PP.historyKeymap && (RP = RP.concat(eP)), !1 !== PP.foldKeymap && (RP = RP.concat(lP.O)), !1 !== PP.completionKeymap && (RP = RP.concat(BJ.n)), !1 !== PP.lintKeymap && (RP = RP.concat(QJ.b));
        var AP = [];
        return !1 !== PP.lineNumbers && AP.push((0, GP.R)()), !1 !== PP.highlightActiveLineGutter && AP.push((0, GP.G)()), !1 !== PP.highlightSpecialChars && AP.push((0, GP.L)()), !1 !== PP.history && AP.push(function() {
          let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return [DP, nP.of(PP), GP.f.domEventHandlers({
            beforeinput(PP, JP) {
              let RP = "historyUndo" == PP.inputType ? hP : "historyRedo" == PP.inputType ? aP : null;
              return !!RP && (PP.preventDefault(), RP(JP))
            }
          })]
        }()), !1 !== PP.foldGutter && AP.push((0, lP.J)()), !1 !== PP.drawSelection && AP.push((0, GP.s)()), !1 !== PP.dropCursor && AP.push((0, GP.v)()), !1 !== PP.allowMultipleSelections && AP.push(SP.k.allowMultipleSelections.of(!0)), !1 !== PP.indentOnInput && AP.push((0, lP.db)()), !1 !== PP.syntaxHighlighting && AP.push((0, lP.mb)(lP.v, {
          fallback: !0
        })), !1 !== PP.bracketMatching && AP.push((0, lP.o)()), !1 !== PP.closeBrackets && AP.push((0, BJ.h)()), !1 !== PP.autocompletion && AP.push((0, BJ.e)()), !1 !== PP.rectangularSelection && AP.push((0, GP.Y)()), !1 !== JP && AP.push((0, GP.o)()), !1 !== PP.highlightActiveLine && AP.push((0, GP.H)()), !1 !== PP.highlightSelectionMatches && AP.push((0, KJ.e)()), PP.tabSize && "number" === typeof PP.tabSize && AP.push(lP.fb.of(" ".repeat(PP.tabSize))), AP.concat([GP.Q.of(RP.flat())]).filter(Boolean)
      },
      MJ = RP(57256);
    const UJ = "#e5c07b",
      tJ = "#e06c75",
      bJ = "#56b6c2",
      VJ = "#ffffff",
      EJ = "#abb2bf",
      uJ = "#7d8799",
      PR = "#61afef",
      JR = "#98c379",
      RR = "#d19a66",
      AR = "#c678dd",
      fR = "#21252b",
      sR = "#2c313a",
      SR = "#282c34",
      GR = "#353a42",
      lR = "#3E4451",
      wR = "#528bff",
      IR = GP.f.theme({
        "&": {
          color: EJ,
          backgroundColor: SR
        },
        ".cm-content": {
          caretColor: wR
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: wR
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: lR
        },
        ".cm-panels": {
          backgroundColor: fR,
          color: EJ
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
          backgroundColor: SR,
          color: uJ,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: sR
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#ddd"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: GR
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: GR,
          borderBottomColor: GR
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: sR,
            color: EJ
          }
        }
      }, {
        dark: !0
      }),
      gR = lP.b.define([{
        tag: MJ.k.keyword,
        color: AR
      }, {
        tag: [MJ.k.name, MJ.k.deleted, MJ.k.character, MJ.k.propertyName, MJ.k.macroName],
        color: tJ
      }, {
        tag: [MJ.k.function(MJ.k.variableName), MJ.k.labelName],
        color: PR
      }, {
        tag: [MJ.k.color, MJ.k.constant(MJ.k.name), MJ.k.standard(MJ.k.name)],
        color: RR
      }, {
        tag: [MJ.k.definition(MJ.k.name), MJ.k.separator],
        color: EJ
      }, {
        tag: [MJ.k.typeName, MJ.k.className, MJ.k.number, MJ.k.changed, MJ.k.annotation, MJ.k.modifier, MJ.k.self, MJ.k.namespace],
        color: UJ
      }, {
        tag: [MJ.k.operator, MJ.k.operatorKeyword, MJ.k.url, MJ.k.escape, MJ.k.regexp, MJ.k.link, MJ.k.special(MJ.k.string)],
        color: bJ
      }, {
        tag: [MJ.k.meta, MJ.k.comment],
        color: uJ
      }, {
        tag: MJ.k.strong,
        fontWeight: "bold"
      }, {
        tag: MJ.k.emphasis,
        fontStyle: "italic"
      }, {
        tag: MJ.k.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: MJ.k.link,
        color: uJ,
        textDecoration: "underline"
      }, {
        tag: MJ.k.heading,
        fontWeight: "bold",
        color: tJ
      }, {
        tag: [MJ.k.atom, MJ.k.bool, MJ.k.special(MJ.k.variableName)],
        color: RR
      }, {
        tag: [MJ.k.processingInstruction, MJ.k.string, MJ.k.inserted],
        color: JR
      }, {
        tag: MJ.k.invalid,
        color: VJ
      }]),
      jR = [IR, (0, lP.mb)(gR)];
    var vR = GP.f.theme({
      "&": {
        backgroundColor: "#fff"
      }
    }, {
      dark: !1
    });
    class yR {
      constructor(PP, JP) {
        this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = JP, this.timeoutMS = JP, this.callbacks.push(PP)
      }
      cg() {
        if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
          this.isTimeExhausted = !0;
          var PP = this.callbacks.slice();
          this.callbacks.length = 0, PP.forEach((PP => {
            try {
              PP()
            } catch (JP) {
              console.error("TimeoutLatch callback error:", JP)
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
    class zR {
      constructor() {
        this.interval = null, this.latches = new Set
      }
      add(PP) {
        this.latches.add(PP), this.start()
      }
      remove(PP) {
        this.latches.delete(PP), 0 === this.latches.size && this.stop()
      }
      start() {
        null === this.interval && (this.interval = setInterval((() => {
          this.latches.forEach((PP => {
            PP.cg(), PP.isDone && this.remove(PP)
          }))
        }), 1))
      }
      stop() {
        null !== this.interval && (clearInterval(this.interval), this.interval = null)
      }
    }
    var pR = null,
      xR = SP.b.define(),
      LR = [];

    function HR(PP) {
      var {
        value: JP,
        selection: RP,
        onChange: AP,
        onStatistics: fP,
        onCreateEditor: lP,
        onUpdate: wP,
        extensions: IP = LR,
        autoFocus: gP,
        theme: jP = "light",
        height: vP = null,
        minHeight: yP = null,
        maxHeight: zP = null,
        width: pP = null,
        minWidth: xP = null,
        maxWidth: LP = null,
        placeholder: HP = "",
        editable: ZP = !0,
        readOnly: nP = !1,
        indentWithTab: DP = !0,
        basicSetup: TP = !0,
        root: hP,
        initialState: aP
      } = PP, [YP, iP] = (0, sP.useState)(), [WP, mP] = (0, sP.useState)(), [OP, rP] = (0, sP.useState)(), XP = (0, sP.useState)((() => ({
        current: null
      })))[0], oP = (0, sP.useState)((() => ({
        current: null
      })))[0], NP = GP.f.theme({
        "&": {
          height: vP,
          minHeight: yP,
          maxHeight: zP,
          width: pP,
          minWidth: xP,
          maxWidth: LP
        },
        "& .cm-scroller": {
          height: "100% !important"
        }
      }), cP = GP.f.updateListener.of((PP => {
        if (PP.docChanged && "function" === typeof AP && !PP.transactions.some((PP => PP.annotation(xR)))) {
          XP.current ? XP.current.reset() : (XP.current = new yR((() => {
            if (oP.current) {
              var PP = oP.current;
              oP.current = null, PP()
            }
            XP.current = null
          }), 200), ("undefined" === typeof window ? new zR : (pR || (pR = new zR), pR)).add(XP.current));
          var JP = PP.state.doc.toString();
          AP(JP, PP)
        }
        fP && fP((PP => ({
          line: PP.state.doc.lineAt(PP.state.selection.main.from),
          lineCount: PP.state.doc.lines,
          lineBreak: PP.state.lineBreak,
          length: PP.state.doc.length,
          readOnly: PP.state.readOnly,
          tabSize: PP.state.tabSize,
          selection: PP.state.selection,
          selectionAsSingle: PP.state.selection.asSingle().main,
          Dp: PP.state.selection.Dp,
          selectionCode: PP.state.sliceDoc(PP.state.selection.main.from, PP.state.selection.main.to),
          selections: PP.state.selection.Dp.map((JP => PP.state.sliceDoc(JP.from, JP.to))),
          selectedText: PP.state.selection.Dp.some((PP => !PP.empty))
        }))(PP))
      })), FP = function(PP) {
        void 0 === PP && (PP = {});
        var {
          indentWithTab: JP = !0,
          editable: RP = !0,
          readOnly: AP = !1,
          theme: fP = "light",
          placeholder: sP = "",
          basicSetup: lP = !0
        } = PP, wP = [];
        switch (JP && wP.unshift(GP.Q.of([dJ])), lP && ("boolean" === typeof lP ? wP.unshift(CJ()) : wP.unshift(CJ(lP))), sP && wP.unshift((0, GP.W)(sP)), fP) {
          case "light":
            wP.push(vR);
            break;
          case "dark":
            wP.push(jR);
            break;
          case "none":
            break;
          default:
            wP.push(fP)
        }
        return !1 === RP && wP.push(GP.f.editable.of(!1)), AP && wP.push(SP.k.readOnly.of(!0)), [...wP]
      }({
        theme: jP,
        editable: ZP,
        readOnly: nP,
        placeholder: HP,
        indentWithTab: DP,
        basicSetup: TP
      }), kP = [cP, NP, ...FP];
      return wP && "function" === typeof wP && kP.push(GP.f.updateListener.of(wP)), kP = kP.concat(IP), (0, sP.useLayoutEffect)((() => {
        if (YP && !OP) {
          var PP = {
              doc: JP,
              selection: RP,
              extensions: kP
            },
            AP = aP ? SP.k.fromJSON(aP.json, PP, aP.fields) : SP.k.create(PP);
          if (rP(AP), !WP) {
            var fP = new GP.f({
              state: AP,
              parent: YP,
              root: hP
            });
            mP(fP), lP && lP(fP, AP)
          }
        }
        return () => {
          WP && (rP(void 0), mP(void 0))
        }
      }), [YP, OP]), (0, sP.useEffect)((() => {
        PP.container && iP(PP.container)
      }), [PP.container]), (0, sP.useEffect)((() => () => {
        WP && (WP.destroy(), mP(void 0)), XP.current && (XP.current.cancel(), XP.current = null)
      }), [WP]), (0, sP.useEffect)((() => {
        gP && WP && WP.focus()
      }), [gP, WP]), (0, sP.useEffect)((() => {
        WP && WP.dispatch({
          effects: SP.D.reconfigure.of(kP)
        })
      }), [jP, IP, vP, yP, zP, pP, xP, LP, HP, ZP, nP, DP, TP, AP, wP]), (0, sP.useEffect)((() => {
        if (void 0 !== JP) {
          var PP = WP ? WP.state.doc.toString() : "";
          if (WP && JP !== PP) {
            var RP = () => {
              WP && JP !== WP.state.doc.toString() && WP.dispatch({
                changes: {
                  from: 0,
                  to: WP.state.doc.toString().length,
                  insert: JP || ""
                },
                annotations: [xR.of(!0)]
              })
            };
            XP.current && !XP.current.isDone ? oP.current = RP : RP()
          }
        }
      }), [JP, WP]), {
        state: OP,
        setState: rP,
        view: WP,
        setView: mP,
        container: YP,
        setContainer: iP
      }
    }
    var ZR = RP(1536),
      nR = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly", "root", "initialState"],
      DR = (0, sP.forwardRef)(((PP, JP) => {
        var {
          className: RP,
          value: SP = "",
          selection: GP,
          extensions: lP = [],
          onChange: wP,
          onStatistics: IP,
          onCreateEditor: gP,
          onUpdate: jP,
          autoFocus: vP,
          theme: yP = "light",
          height: zP,
          minHeight: pP,
          maxHeight: xP,
          width: LP,
          minWidth: HP,
          maxWidth: ZP,
          basicSetup: nP,
          placeholder: DP,
          indentWithTab: TP,
          editable: hP,
          readOnly: aP,
          root: YP,
          initialState: iP
        } = PP, WP = (0, fP.b)(PP, nR), mP = (0, sP.useRef)(null), {
          state: OP,
          view: rP,
          container: XP,
          setContainer: oP
        } = HR({
          root: YP,
          value: SP,
          autoFocus: vP,
          theme: yP,
          height: zP,
          minHeight: pP,
          maxHeight: xP,
          width: LP,
          minWidth: HP,
          maxWidth: ZP,
          basicSetup: nP,
          placeholder: DP,
          indentWithTab: TP,
          editable: hP,
          readOnly: aP,
          selection: GP,
          onChange: wP,
          onStatistics: IP,
          onCreateEditor: gP,
          onUpdate: jP,
          extensions: lP,
          initialState: iP
        });
        (0, sP.useImperativeHandle)(JP, (() => ({
          editor: mP.current,
          state: OP,
          view: rP
        })), [mP, XP, OP, rP]);
        var NP = (0, sP.useCallback)((PP => {
          mP.current = PP, oP(PP)
        }), [oP]);
        if ("string" !== typeof SP) throw new Error("value must be typeof string but got " + typeof SP);
        var cP = "string" === typeof yP ? "cm-theme-" + yP : "cm-theme";
        return (0, ZR.jsx)("div", (0, AP.d)({
          ref: NP,
          className: cP + (RP ? " " + RP : "")
        }, WP))
      }));
    DR.displayName = "CodeMirror";
    const TR = DR
  },
  57238: (PP, JP, RP) => {
    function AP() {
      var PP = arguments[0];
      "string" == typeof PP && (PP = document.createElement(PP));
      var JP = 1,
        RP = arguments[1];
      if (RP && "object" == typeof RP && null == RP.nodeType && !Array.isArray(RP)) {
        for (var AP in RP)
          if (Object.prototype.hasOwnProperty.call(RP, AP)) {
            var sP = RP[AP];
            "string" == typeof sP ? PP.setAttribute(AP, sP) : null != sP && (PP[AP] = sP)
          } JP++
      }
      for (; JP < arguments.length; JP++) fP(PP, arguments[JP]);
      return PP
    }

    function fP(PP, JP) {
      if ("string" == typeof JP) PP.appendChild(document.createTextNode(JP));
      else if (null == JP);
      else if (null != JP.nodeType) PP.appendChild(JP);
      else {
        if (!Array.isArray(JP)) throw new RangeError("Unsupported child node: " + JP);
        for (var RP = 0; RP < JP.length; RP++) fP(PP, JP[RP])
      }
    }
    RP.d(JP, {
      d: () => AP
    })
  },
  57235: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => SP
    });
    const AP = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
      fP = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
      sP = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
    class SP {
      constructor(PP, JP) {
        this.rules = [];
        let {
          finish: RP
        } = JP || {};

        function AP(PP) {
          return /^@/.test(PP) ? [PP] : PP.split(/,\s*/)
        }

        function fP(PP, JP, sP, SP) {
          let GP = [],
            lP = /^@(\w+)\b/.exec(PP[0]),
            wP = lP && "keyframes" == lP[1];
          if (lP && null == JP) return sP.push(PP[0] + ";");
          for (let RP in JP) {
            let SP = JP[RP];
            if (/&/.test(RP)) fP(RP.split(/,\s*/).map((JP => PP.map((PP => JP.replace(/&/, PP))))).reduce(((PP, JP) => PP.concat(JP))), SP, sP);
            else if (SP && "object" == typeof SP) {
              if (!lP) throw new RangeError("The value of a property (" + RP + ") should be a primitive value.");
              fP(AP(RP), SP, GP, wP)
            } else null != SP && GP.push(RP.replace(/_.*/, "").replace(/[A-Z]/g, (PP => "-" + PP.toLowerCase())) + ": " + SP + ";")
          }(GP.length || wP) && sP.push((!RP || lP || SP ? PP : PP.map(RP)).join(", ") + " {" + GP.join(" ") + "}")
        }
        for (let sP in PP) fP(AP(sP), PP[sP], this.rules)
      }
      getRules() {
        return this.rules.join("\n")
      }
      static newName() {
        let PP = sP[AP] || 1;
        return sP[AP] = PP + 1, "\u037c" + PP.toString(36)
      }
      static mount(PP, JP, RP) {
        let AP = PP[fP],
          sP = RP && RP.nonce;
        AP ? sP && AP.setNonce(sP) : AP = new lP(PP, sP), AP.mount(Array.isArray(JP) ? JP : [JP], PP)
      }
    }
    let GP = new Map;
    class lP {
      constructor(PP, JP) {
        let RP = PP.ownerDocument || PP,
          AP = RP.defaultView;
        if (!PP.head && PP.adoptedStyleSheets && AP.CSSStyleSheet) {
          let JP = GP.get(RP);
          if (JP) return PP[fP] = JP;
          this.sheet = new AP.CSSStyleSheet, GP.set(RP, this)
        } else this.styleTag = RP.createElement("style"), JP && this.styleTag.setAttribute("nonce", JP);
        this.modules = [], PP[fP] = this
      }
      mount(PP, JP) {
        let RP = this.sheet,
          AP = 0,
          fP = 0;
        for (let sP = 0; sP < PP.length; sP++) {
          let JP = PP[sP],
            SP = this.modules.indexOf(JP);
          if (SP < fP && SP > -1 && (this.modules.splice(SP, 1), fP--, SP = -1), -1 == SP) {
            if (this.modules.splice(fP++, 0, JP), RP)
              for (let PP = 0; PP < JP.rules.length; PP++) RP.insertRule(JP.rules[PP], AP++)
          } else {
            for (; fP < SP;) AP += this.modules[fP++].rules.length;
            AP += JP.rules.length, fP++
          }
        }
        if (RP) JP.adoptedStyleSheets.indexOf(this.sheet) < 0 && (JP.adoptedStyleSheets = [this.sheet, ...JP.adoptedStyleSheets]);
        else {
          let PP = "";
          for (let JP = 0; JP < this.modules.length; JP++) PP += this.modules[JP].getRules() + "\n";
          this.styleTag.textContent = PP;
          let RP = JP.head || JP;
          this.styleTag.parentNode != RP && RP.insertBefore(this.styleTag, RP.firstChild)
        }
      }
      setNonce(PP) {
        this.styleTag && this.styleTag.getAttribute("nonce") != PP && this.styleTag.setAttribute("nonce", PP)
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);