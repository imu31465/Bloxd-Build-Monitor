export const id = 370;
export const ids = [370];
export const modules = {
  55383: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => SP,
      f: () => HP,
      j: () => nP,
      m: () => ow,
      q: () => iP,
      u: () => Lw,
      v: () => QP
    });
    var Fw = Uw(55385),
      Dw = Uw(55391),
      uw = Uw(55407);
    class jw {
      constructor(ww, Pw, Uw, Fw) {
        this.state = ww, this.pos = Pw, this.explicit = Uw, this.view = Fw, this.abortListeners = [], this.abortOnDocChange = !1
      }
      tokenBefore(ww) {
        let Pw = (0, uw.sb)(this.state).resolveInner(this.pos, -1);
        for (; Pw && ww.indexOf(Pw.name) < 0;) Pw = Pw.parent;
        return Pw ? {
          from: Pw.from,
          to: this.pos,
          text: this.state.sliceDoc(Pw.from, this.pos),
          type: Pw.type
        } : null
      }
      matchBefore(ww) {
        let Pw = this.state.doc.lineAt(this.pos),
          Uw = Math.max(Pw.from, this.pos - 250),
          Fw = Pw.text.slice(Uw - Pw.from, this.pos - Pw.from),
          Dw = Fw.search(ew(ww, !1));
        return Dw < 0 ? null : {
          from: Uw + Dw,
          to: this.pos,
          text: Fw.slice(Dw)
        }
      }
      get aborted() {
        return null == this.abortListeners
      }
      addEventListener(ww, Pw, Uw) {
        "abort" == ww && this.abortListeners && (this.abortListeners.push(Pw), Uw && Uw.onDocChange && (this.abortOnDocChange = !0))
      }
    }

    function pw(ww) {
      let Pw = Object.keys(ww).join(""),
        Uw = /\w/.test(Pw);
      return Uw && (Pw = Pw.replace(/\w/g, "")), `[${Uw?"\\w":""}${Pw.replace(/[^\w\s]/g,"\\$&")}]`
    }

    function ow(ww) {
      let Pw = ww.map((ww => "string" == typeof ww ? {
          label: ww
        } : ww)),
        [Uw, Fw] = Pw.every((ww => /^\w+$/.test(ww.label))) ? [/\w*$/, /\w+$/] : function(ww) {
          let Pw = Object.create(null),
            Uw = Object.create(null);
          for (let {
              label: Dw
            }
            of ww) {
            Pw[Dw[0]] = !0;
            for (let ww = 1; ww < Dw.length; ww++) Uw[Dw[ww]] = !0
          }
          let Fw = pw(Pw) + pw(Uw) + "*$";
          return [new RegExp("^" + Fw), new RegExp(Fw)]
        }(Pw);
      return ww => {
        let Dw = ww.matchBefore(Fw);
        return Dw || ww.explicit ? {
          from: Dw ? Dw.from : ww.pos,
          options: Pw,
          validFor: Uw
        } : null
      }
    }

    function Lw(ww, Pw) {
      return Uw => {
        for (let Pw = (0, uw.sb)(Uw.state).resolveInner(Uw.pos, -1); Pw; Pw = Pw.parent) {
          if (ww.indexOf(Pw.name) > -1) return null;
          if (Pw.type.isTop) break
        }
        return Pw(Uw)
      }
    }
    class Kw {
      constructor(ww, Pw, Uw, Fw) {
        this.completion = ww, this.source = Pw, this.match = Uw, this.score = Fw
      }
    }

    function tw(ww) {
      return ww.selection.main.from
    }

    function ew(ww, Pw) {
      var Uw;
      let {
        source: Fw
      } = ww, Dw = Pw && "^" != Fw[0], uw = "$" != Fw[Fw.length - 1];
      return Dw || uw ? new RegExp(`${Dw?"^":""}(?:${Fw})${uw?"$":""}`, null !== (Uw = ww.flags) && void 0 !== Uw ? Uw : ww.ignoreCase ? "i" : "") : ww
    }
    const Qw = Fw.c.define();

    function hw(ww, Pw, Uw, Dw) {
      let {
        main: uw
      } = ww.selection, jw = Uw - uw.from, pw = Dw - uw.from;
      return {
        ...ww.changeByRange((ow => {
          if (ow != uw && Uw != Dw && ww.sliceDoc(ow.from + jw, ow.from + pw) != ww.sliceDoc(Uw, Dw)) return {
            range: ow
          };
          let Lw = ww.toText(Pw);
          return {
            changes: {
              from: ow.from + jw,
              to: Dw == uw.from ? ow.to : ow.from + pw,
              insert: Lw
            },
            range: Fw.j.cursor(ow.from + jw + Lw.length)
          }
        })),
        scrollIntoView: !0,
        userEvent: "input.complete"
      }
    }
    const Ew = new WeakMap;

    function Zw(ww) {
      if (!Array.isArray(ww)) return ww;
      let Pw = Ew.get(ww);
      return Pw || Ew.set(ww, Pw = ow(ww)), Pw
    }
    const gw = Fw.H.define(),
      Ww = Fw.H.define();
    class nw {
      constructor(ww) {
        this.pattern = ww, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
        for (let Pw = 0; Pw < ww.length;) {
          let Uw = (0, Fw.R)(ww, Pw),
            Dw = (0, Fw.T)(Uw);
          this.chars.push(Uw);
          let uw = ww.slice(Pw, Pw + Dw),
            jw = uw.toUpperCase();
          this.folded.push((0, Fw.R)(jw == uw ? uw.toLowerCase() : jw, 0)), Pw += Dw
        }
        this.astral = ww.length != this.chars.length
      }
      ret(ww, Pw) {
        return this.score = ww, this.matched = Pw, this
      }
      match(ww) {
        if (0 == this.pattern.length) return this.ret(-100, []);
        if (ww.length < this.pattern.length) return null;
        let {
          chars: Pw,
          folded: Uw,
          any: Dw,
          precise: uw,
          byWord: jw
        } = this;
        if (1 == Pw.length) {
          let Dw = (0, Fw.R)(ww, 0),
            uw = (0, Fw.T)(Dw),
            jw = uw == ww.length ? 0 : -100;
          if (Dw == Pw[0]);
          else {
            if (Dw != Uw[0]) return null;
            jw += -200
          }
          return this.ret(jw, [0, uw])
        }
        let pw = ww.indexOf(this.pattern);
        if (0 == pw) return this.ret(ww.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
        let ow = Pw.length,
          Lw = 0;
        if (pw < 0) {
          for (let uw = 0, jw = Math.min(ww.length, 200); uw < jw && Lw < ow;) {
            let jw = (0, Fw.R)(ww, uw);
            jw != Pw[Lw] && jw != Uw[Lw] || (Dw[Lw++] = uw), uw += (0, Fw.T)(jw)
          }
          if (Lw < ow) return null
        }
        let Kw = 0,
          tw = 0,
          ew = !1,
          Qw = 0,
          hw = -1,
          Ew = -1,
          Zw = /[a-z]/.test(ww),
          gw = !0;
        for (let Ww = 0, nw = Math.min(ww.length, 200), sw = 0; Ww < nw && tw < ow;) {
          let Dw = (0, Fw.R)(ww, Ww);
          pw < 0 && (Kw < ow && Dw == Pw[Kw] && (uw[Kw++] = Ww), Qw < ow && (Dw == Pw[Qw] || Dw == Uw[Qw] ? (0 == Qw && (hw = Ww), Ew = Ww + 1, Qw++) : Qw = 0));
          let Lw, nw = Dw < 255 ? Dw >= 48 && Dw <= 57 || Dw >= 97 && Dw <= 122 ? 2 : Dw >= 65 && Dw <= 90 ? 1 : 0 : (Lw = (0, Fw.eb)(Dw)) != Lw.toLowerCase() ? 1 : Lw != Lw.toUpperCase() ? 2 : 0;
          (!Ww || 1 == nw && Zw || 0 == sw && 0 != nw) && (Pw[tw] == Dw || Uw[tw] == Dw && (ew = !0) ? jw[tw++] = Ww : jw.length && (gw = !1)), sw = nw, Ww += (0, Fw.T)(Dw)
        }
        return tw == ow && 0 == jw[0] && gw ? this.result((ew ? -200 : 0) - 100, jw, ww) : Qw == ow && 0 == hw ? this.ret(-200 - ww.length + (Ew == ww.length ? 0 : -100), [0, Ew]) : pw > -1 ? this.ret(-700 - ww.length, [pw, pw + this.pattern.length]) : Qw == ow ? this.ret(-900 - ww.length, [hw, Ew]) : tw == ow ? this.result((ew ? -200 : 0) - 100 - 700 + (gw ? 0 : -1100), jw, ww) : 2 == Pw.length ? null : this.result((Dw[0] ? -700 : 0) - 200 - 1100, Dw, ww)
      }
      result(ww, Pw, Uw) {
        let Dw = [],
          uw = 0;
        for (let jw of Pw) {
          let ww = jw + (this.astral ? (0, Fw.T)((0, Fw.R)(Uw, jw)) : 1);
          uw && Dw[uw - 1] == jw ? Dw[uw - 1] = ww : (Dw[uw++] = jw, Dw[uw++] = ww)
        }
        return this.ret(ww - Uw.length, Dw)
      }
    }
    class sw {
      constructor(ww) {
        this.pattern = ww, this.matched = [], this.score = 0, this.folded = ww.toLowerCase()
      }
      match(ww) {
        if (ww.length < this.pattern.length) return null;
        let Pw = ww.slice(0, this.pattern.length),
          Uw = Pw == this.pattern ? 0 : Pw.toLowerCase() == this.folded ? -200 : null;
        return null == Uw ? null : (this.matched = [0, Pw.length], this.score = Uw + (ww.length == this.pattern.length ? 0 : -100), this)
      }
    }
    const aw = Fw.p.define({
      combine: ww => (0, Fw.X)(ww, {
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
        positionInfo: lw,
        filterStrict: !1,
        compareCompletions: (ww, Pw) => (ww.sortText || ww.label).localeCompare(Pw.sortText || Pw.label),
        interactionDelay: 75,
        updateSyncTime: 100
      }, {
        defaultKeymap: (ww, Pw) => ww && Pw,
        closeOnBlur: (ww, Pw) => ww && Pw,
        icons: (ww, Pw) => ww && Pw,
        tooltipClass: (ww, Pw) => Uw => Aw(ww(Uw), Pw(Uw)),
        optionClass: (ww, Pw) => Uw => Aw(ww(Uw), Pw(Uw)),
        addToOptions: (ww, Pw) => ww.concat(Pw),
        filterStrict: (ww, Pw) => ww || Pw
      })
    });

    function Aw(ww, Pw) {
      return ww ? Pw ? ww + " " + Pw : ww : Pw
    }

    function lw(ww, Pw, Uw, Fw, uw, jw) {
      let pw, ow, Lw = ww.textDirection == Dw.h.RTL,
        Kw = Lw,
        tw = !1,
        ew = "top",
        Qw = Pw.left - uw.left,
        hw = uw.right - Pw.right,
        Ew = Fw.right - Fw.left,
        Zw = Fw.bottom - Fw.top;
      if (Kw && Qw < Math.min(Ew, hw) ? Kw = !1 : !Kw && hw < Math.min(Ew, Qw) && (Kw = !0), Ew <= (Kw ? Qw : hw)) pw = Math.max(uw.top, Math.min(Uw.top, uw.bottom - Zw)) - Pw.top, ow = Math.min(400, Kw ? Qw : hw);
      else {
        tw = !0, ow = Math.min(400, (Lw ? Pw.right : uw.right - Pw.left) - 30);
        let ww = uw.bottom - Pw.bottom;
        ww >= Zw || ww > Pw.top ? pw = Uw.bottom - Pw.top : (ew = "bottom", pw = Pw.bottom - Uw.top)
      }
      return {
        style: `${ew}: ${pw/((Pw.bottom-Pw.top)/jw.offsetHeight)}px; max-width: ${ow/((Pw.right-Pw.left)/jw.offsetWidth)}px`,
        class: "cm-completionInfo-" + (tw ? Lw ? "left-narrow" : "right-narrow" : Kw ? "left" : "right")
      }
    }
    const dw = Fw.H.define();

    function Hw(ww, Pw, Uw) {
      if (ww <= Uw) return {
        from: 0,
        to: ww
      };
      if (Pw < 0 && (Pw = 0), Pw <= ww >> 1) {
        let ww = Math.floor(Pw / Uw);
        return {
          from: ww * Uw,
          to: (ww + 1) * Uw
        }
      }
      let Fw = Math.floor((ww - Pw) / Uw);
      return {
        from: ww - (Fw + 1) * Uw,
        to: ww - Fw * Uw
      }
    }
    class qw {
      constructor(ww, Pw, Uw) {
        this.view = ww, this.stateField = Pw, this.applyCompletion = Uw, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
          read: () => this.measureInfo(),
          write: ww => this.placeInfo(ww),
          key: this
        }, this.space = null, this.currentClass = "";
        let Fw = ww.state.field(Pw),
          {
            options: Dw,
            selected: uw
          } = Fw.open,
          jw = ww.state.facet(aw);
        this.optionContent = function(ww) {
          let Pw = ww.addToOptions.slice();
          return ww.icons && Pw.push({
            render(ww) {
              let Pw = document.createElement("div");
              return Pw.classList.add("cm-completionIcon"), ww.type && Pw.classList.add(...ww.type.split(/\s+/g).map((ww => "cm-completionIcon-" + ww))), Pw.setAttribute("aria-hidden", "true"), Pw
            },
            position: 20
          }), Pw.push({
            render(ww, Pw, Uw, Fw) {
              let Dw = document.createElement("span");
              Dw.className = "cm-completionLabel";
              let uw = ww.displayLabel || ww.label,
                jw = 0;
              for (let pw = 0; pw < Fw.length;) {
                let ww = Fw[pw++],
                  Pw = Fw[pw++];
                ww > jw && Dw.appendChild(document.createTextNode(uw.slice(jw, ww)));
                let Uw = Dw.appendChild(document.createElement("span"));
                Uw.appendChild(document.createTextNode(uw.slice(ww, Pw))), Uw.className = "cm-completionMatchedText", jw = Pw
              }
              return jw < uw.length && Dw.appendChild(document.createTextNode(uw.slice(jw))), Dw
            },
            position: 50
          }, {
            render(ww) {
              if (!ww.detail) return null;
              let Pw = document.createElement("span");
              return Pw.className = "cm-completionDetail", Pw.textContent = ww.detail, Pw
            },
            position: 80
          }), Pw.sort(((ww, Pw) => ww.position - Pw.position)).map((ww => ww.render))
        }(jw), this.optionClass = jw.optionClass, this.tooltipClass = jw.tooltipClass, this.range = Hw(Dw.length, uw, jw.maxRenderedOptions), this.dom = document.createElement("div"), this.dom.className = "cm-tooltip-autocomplete", this.updateTooltipClass(ww.state), this.dom.addEventListener("mousedown", (Uw => {
          let {
            options: Fw
          } = ww.state.field(Pw).open;
          for (let Pw, Dw = Uw.target; Dw && Dw != this.dom; Dw = Dw.parentNode)
            if ("LI" == Dw.nodeName && (Pw = /-(\d+)$/.exec(Dw.id)) && +Pw[1] < Fw.length) return this.applyCompletion(ww, Fw[+Pw[1]]), void Uw.preventDefault();
          if (Uw.target == this.list) {
            let Pw = this.list.classList.contains("cm-completionListIncompleteTop") && Uw.clientY < this.list.firstChild.getBoundingClientRect().top ? this.range.from - 1 : this.list.classList.contains("cm-completionListIncompleteBottom") && Uw.clientY > this.list.lastChild.getBoundingClientRect().bottom ? this.range.to : null;
            null != Pw && (ww.dispatch({
              effects: dw.of(Pw)
            }), Uw.preventDefault())
          }
        })), this.dom.addEventListener("focusout", (Pw => {
          let Uw = ww.state.field(this.stateField, !1);
          Uw && Uw.tooltip && ww.state.facet(aw).closeOnBlur && Pw.relatedTarget != ww.contentDOM && ww.dispatch({
            effects: Ww.of(null)
          })
        })), this.showOptions(Dw, Fw.id)
      }
      mount() {
        this.updateSel()
      }
      showOptions(ww, Pw) {
        this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(ww, Pw, this.range)), this.list.addEventListener("scroll", (() => {
          this.info && this.view.requestMeasure(this.placeInfoReq)
        }))
      }
      update(ww) {
        var Pw;
        let Uw = ww.state.field(this.stateField),
          Fw = ww.startState.field(this.stateField);
        if (this.updateTooltipClass(ww.state), Uw != Fw) {
          let {
            options: Dw,
            selected: uw,
            disabled: jw
          } = Uw.open;
          Fw.open && Fw.open.options == Dw || (this.range = Hw(Dw.length, uw, ww.state.facet(aw).maxRenderedOptions), this.showOptions(Dw, Uw.id)), this.updateSel(), jw != (null === (Pw = Fw.open) || void 0 === Pw ? void 0 : Pw.disabled) && this.dom.classList.toggle("cm-tooltip-autocomplete-disabled", !!jw)
        }
      }
      updateTooltipClass(ww) {
        let Pw = this.tooltipClass(ww);
        if (Pw != this.currentClass) {
          for (let ww of this.currentClass.split(" ")) ww && this.dom.classList.remove(ww);
          for (let ww of Pw.split(" ")) ww && this.dom.classList.add(ww);
          this.currentClass = Pw
        }
      }
      positioned(ww) {
        this.space = ww, this.info && this.view.requestMeasure(this.placeInfoReq)
      }
      updateSel() {
        let ww = this.view.state.field(this.stateField),
          Pw = ww.open;
        (Pw.selected > -1 && Pw.selected < this.range.from || Pw.selected >= this.range.to) && (this.range = Hw(Pw.options.length, Pw.selected, this.view.state.facet(aw).maxRenderedOptions), this.showOptions(Pw.options, ww.id));
        let Uw = this.updateSelectedOption(Pw.selected);
        if (Uw) {
          this.destroyInfo();
          let {
            completion: Fw
          } = Pw.options[Pw.selected], {
            info: uw
          } = Fw;
          if (!uw) return;
          let jw = "string" === typeof uw ? document.createTextNode(uw) : uw(Fw);
          if (!jw) return;
          "then" in jw ? jw.then((Pw => {
            Pw && this.view.state.field(this.stateField, !1) == ww && this.addInfoPane(Pw, Fw)
          })).catch((ww => (0, Dw.Z)(this.view.state, ww, "completion info"))) : (this.addInfoPane(jw, Fw), Uw.setAttribute("aria-describedby", this.info.id))
        }
      }
      addInfoPane(ww, Pw) {
        this.destroyInfo();
        let Uw = this.info = document.createElement("div");
        if (Uw.className = "cm-tooltip cm-completionInfo", Uw.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != ww.nodeType) Uw.appendChild(ww), this.infoDestroy = null;
        else {
          let {
            dom: Pw,
            destroy: Fw
          } = ww;
          Uw.appendChild(Pw), this.infoDestroy = Fw || null
        }
        this.dom.appendChild(Uw), this.view.requestMeasure(this.placeInfoReq)
      }
      updateSelectedOption(ww) {
        let Pw = null;
        for (let Uw = this.list.firstChild, Fw = this.range.from; Uw; Uw = Uw.nextSibling, Fw++) "LI" == Uw.nodeName && Uw.id ? Fw == ww ? Uw.hasAttribute("aria-selected") || (Uw.setAttribute("aria-selected", "true"), Pw = Uw) : Uw.hasAttribute("aria-selected") && (Uw.removeAttribute("aria-selected"), Uw.removeAttribute("aria-describedby")) : Fw--;
        return Pw && function(ww, Pw) {
          let Uw = ww.getBoundingClientRect(),
            Fw = Pw.getBoundingClientRect(),
            Dw = Uw.height / ww.offsetHeight;
          Fw.top < Uw.top ? ww.scrollTop -= (Uw.top - Fw.top) / Dw : Fw.bottom > Uw.bottom && (ww.scrollTop += (Fw.bottom - Uw.bottom) / Dw)
        }(this.list, Pw), Pw
      }
      measureInfo() {
        let ww = this.dom.querySelector("[aria-selected]");
        if (!ww || !this.info) return null;
        let Pw = this.dom.getBoundingClientRect(),
          Uw = this.info.getBoundingClientRect(),
          Fw = ww.getBoundingClientRect(),
          Dw = this.space;
        if (!Dw) {
          let ww = this.dom.ownerDocument.documentElement;
          Dw = {
            left: 0,
            top: 0,
            right: ww.clientWidth,
            bottom: ww.clientHeight
          }
        }
        return Fw.top > Math.min(Dw.bottom, Pw.bottom) - 10 || Fw.bottom < Math.max(Dw.top, Pw.top) + 10 ? null : this.view.state.facet(aw).positionInfo(this.view, Pw, Fw, Uw, Dw, this.dom)
      }
      placeInfo(ww) {
        this.info && (ww ? (ww.style && (this.info.style.cssText = ww.style), this.info.className = "cm-tooltip cm-completionInfo " + (ww.class || "")) : this.info.style.cssText = "top: -1e6px")
      }
      createListBox(ww, Pw, Uw) {
        const Fw = document.createElement("ul");
        Fw.id = Pw, Fw.setAttribute("role", "listbox"), Fw.setAttribute("aria-expanded", "true"), Fw.setAttribute("aria-label", this.view.state.phrase("Completions")), Fw.addEventListener("mousedown", (ww => {
          ww.target == Fw && ww.preventDefault()
        }));
        let Dw = null;
        for (let uw = Uw.from; uw < Uw.to; uw++) {
          let {
            completion: jw,
            match: pw
          } = ww[uw], {
            section: ow
          } = jw;
          if (ow) {
            let ww = "string" == typeof ow ? ow : ow.name;
            if (ww != Dw && (uw > Uw.from || 0 == Uw.from))
              if (Dw = ww, "string" != typeof ow && ow.header) Fw.appendChild(ow.header(ow));
              else {
                Fw.appendChild(document.createElement("completion-section")).textContent = ww
              }
          }
          const Lw = Fw.appendChild(document.createElement("li"));
          Lw.id = Pw + "-" + uw, Lw.setAttribute("role", "option");
          let Kw = this.optionClass(jw);
          Kw && (Lw.className = Kw);
          for (let ww of this.optionContent) {
            let Pw = ww(jw, this.view.state, this.view, pw);
            Pw && Lw.appendChild(Pw)
          }
        }
        return Uw.from && Fw.classList.add("cm-completionListIncompleteTop"), Uw.to < ww.length && Fw.classList.add("cm-completionListIncompleteBottom"), Fw
      }
      destroyInfo() {
        this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
      }
      destroy() {
        this.destroyInfo()
      }
    }

    function Mw(ww, Pw) {
      return Uw => new qw(Uw, ww, Pw)
    }

    function mw(ww) {
      return 100 * (ww.boost || 0) + (ww.apply ? 10 : 0) + (ww.info ? 5 : 0) + (ww.type ? 1 : 0)
    }
    class fw {
      constructor(ww, Pw, Uw, Fw, Dw, uw) {
        this.options = ww, this.attrs = Pw, this.tooltip = Uw, this.timestamp = Fw, this.selected = Dw, this.disabled = uw
      }
      setSelected(ww, Pw) {
        return ww == this.selected || ww >= this.options.length ? this : new fw(this.options, Sw(Pw, ww), this.tooltip, this.timestamp, ww, this.disabled)
      }
      static build(ww, Pw, Uw, Fw, Dw, uw) {
        if (Fw && !uw && ww.some((ww => ww.isPending))) return Fw.setDisabled();
        let jw = function(ww, Pw) {
          let Uw = [],
            Fw = null,
            Dw = null,
            uw = ww => {
              Uw.push(ww);
              let {
                section: Pw
              } = ww.completion;
              if (Pw) {
                Fw || (Fw = []);
                let ww = "string" == typeof Pw ? Pw : Pw.name;
                Fw.some((Pw => Pw.name == ww)) || Fw.push("string" == typeof Pw ? {
                  name: ww
                } : Pw)
              }
            },
            jw = Pw.facet(aw);
          for (let tw of ww)
            if (tw.hasResult()) {
              let ww = tw.result.getMatch;
              if (!1 === tw.result.filter)
                for (let Pw of tw.result.options) uw(new Kw(Pw, tw.source, ww ? ww(Pw) : [], 1e9 - Uw.length));
              else {
                let Uw, Fw = Pw.sliceDoc(tw.from, tw.to),
                  pw = jw.filterStrict ? new sw(Fw) : new nw(Fw);
                for (let Pw of tw.result.options)
                  if (Uw = pw.match(Pw.label)) {
                    let Fw = Pw.displayLabel ? ww ? ww(Pw, Uw.matched) : [] : Uw.matched,
                      jw = Uw.score + (Pw.boost || 0);
                    if (uw(new Kw(Pw, tw.source, Fw, jw)), "object" == typeof Pw.section && "dynamic" === Pw.section.rank) {
                      let {
                        name: ww
                      } = Pw.section;
                      Dw || (Dw = Object.create(null)), Dw[ww] = Math.max(jw, Dw[ww] || -1e9)
                    }
                  }
              }
            } if (Fw) {
            let ww = Object.create(null),
              Pw = 0,
              uw = (ww, Pw) => ("dynamic" === ww.rank && "dynamic" === Pw.rank ? Dw[Pw.name] - Dw[ww.name] : 0) || ("number" == typeof ww.rank ? ww.rank : 1e9) - ("number" == typeof Pw.rank ? Pw.rank : 1e9) || (ww.name < Pw.name ? -1 : 1);
            for (let Uw of Fw.sort(uw)) Pw -= 1e5, ww[Uw.name] = Pw;
            for (let Fw of Uw) {
              let {
                section: Pw
              } = Fw.completion;
              Pw && (Fw.score += ww["string" == typeof Pw ? Pw : Pw.name])
            }
          }
          let pw = [],
            ow = null,
            Lw = jw.compareCompletions;
          for (let Kw of Uw.sort(((ww, Pw) => Pw.score - ww.score || Lw(ww.completion, Pw.completion)))) {
            let ww = Kw.completion;
            !ow || ow.label != ww.label || ow.detail != ww.detail || null != ow.type && null != ww.type && ow.type != ww.type || ow.apply != ww.apply || ow.boost != ww.boost ? pw.push(Kw) : mw(Kw.completion) > mw(ow) && (pw[pw.length - 1] = Kw), ow = Kw.completion
          }
          return pw
        }(ww, Pw);
        if (!jw.length) return Fw && ww.some((ww => ww.isPending)) ? Fw.setDisabled() : null;
        let pw = Pw.facet(aw).selectOnOpen ? 0 : -1;
        if (Fw && Fw.selected != pw && -1 != Fw.selected) {
          let ww = Fw.options[Fw.selected].completion;
          for (let Pw = 0; Pw < jw.length; Pw++)
            if (jw[Pw].completion == ww) {
              pw = Pw;
              break
            }
        }
        return new fw(jw, Sw(Uw, pw), {
          pos: ww.reduce(((ww, Pw) => Pw.hasResult() ? Math.min(ww, Pw.from) : ww), 1e8),
          create: Rw,
          above: Dw.aboveCursor
        }, Fw ? Fw.timestamp : Date.now(), pw, !1)
      }
      map(ww) {
        return new fw(this.options, this.attrs, {
          ...this.tooltip,
          pos: ww.mapPos(this.tooltip.pos)
        }, this.timestamp, this.selected, this.disabled)
      }
      setDisabled() {
        return new fw(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
      }
    }
    class Bw {
      constructor(ww, Pw, Uw) {
        this.active = ww, this.id = Pw, this.open = Uw
      }
      static start() {
        return new Bw(iw, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
      }
      update(ww) {
        let {
          state: Pw
        } = ww, Uw = Pw.facet(aw), Fw = (Uw.override || Pw.languageDataAt("autocomplete", tw(Pw)).map(Zw)).map((Pw => (this.active.find((ww => ww.source == Pw)) || new xw(Pw, this.active.some((ww => 0 != ww.state)) ? 1 : 0)).update(ww, Uw)));
        Fw.length == this.active.length && Fw.every(((ww, Pw) => ww == this.active[Pw])) && (Fw = this.active);
        let Dw = this.open,
          uw = ww.effects.some((ww => ww.is(vw)));
        Dw && ww.docChanged && (Dw = Dw.map(ww.changes)), ww.selection || Fw.some((Pw => Pw.hasResult() && ww.changes.touchesRange(Pw.from, Pw.to))) || ! function(ww, Pw) {
          if (ww == Pw) return !0;
          for (let Uw = 0, Fw = 0;;) {
            for (; Uw < ww.length && !ww[Uw].hasResult();) Uw++;
            for (; Fw < Pw.length && !Pw[Fw].hasResult();) Fw++;
            let Dw = Uw == ww.length,
              uw = Fw == Pw.length;
            if (Dw || uw) return Dw == uw;
            if (ww[Uw++].result != Pw[Fw++].result) return !1
          }
        }(Fw, this.active) || uw ? Dw = fw.build(Fw, Pw, this.id, Dw, Uw, uw) : Dw && Dw.disabled && !Fw.some((ww => ww.isPending)) && (Dw = null), !Dw && Fw.every((ww => !ww.isPending)) && Fw.some((ww => ww.hasResult())) && (Fw = Fw.map((ww => ww.hasResult() ? new xw(ww.source, 0) : ww)));
        for (let jw of ww.effects) jw.is(dw) && (Dw = Dw && Dw.setSelected(jw.value, this.id));
        return Fw == this.active && Dw == this.open ? this : new Bw(Fw, this.id, Dw)
      }
      get tooltip() {
        return this.open ? this.open.tooltip : null
      }
      get attrs() {
        return this.open ? this.open.attrs : this.active.length ? zw : Yw
      }
    }
    const zw = {
        "aria-autocomplete": "list"
      },
      Yw = {};

    function Sw(ww, Pw) {
      let Uw = {
        "aria-autocomplete": "list",
        "aria-haspopup": "listbox",
        "aria-controls": ww
      };
      return Pw > -1 && (Uw["aria-activedescendant"] = ww + "-" + Pw), Uw
    }
    const iw = [];

    function kw(ww, Pw) {
      if (ww.isUserEvent("input.complete")) {
        let Uw = ww.annotation(Qw);
        if (Uw && Pw.activateOnCompletion(Uw)) return 12
      }
      let Uw = ww.isUserEvent("input.type");
      return Uw && Pw.activateOnTyping ? 5 : Uw ? 1 : ww.isUserEvent("delete.backward") ? 2 : ww.selection ? 8 : ww.docChanged ? 16 : 0
    }
    class xw {
      constructor(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.source = ww, this.state = Pw, this.explicit = Uw
      }
      hasResult() {
        return !1
      }
      get isPending() {
        return 1 == this.state
      }
      update(ww, Pw) {
        let Uw = kw(ww, Pw),
          Fw = this;
        (8 & Uw || 16 & Uw && this.touches(ww)) && (Fw = new xw(Fw.source, 0)), 4 & Uw && 0 == Fw.state && (Fw = new xw(this.source, 1)), Fw = Fw.updateFor(ww, Uw);
        for (let Dw of ww.effects)
          if (Dw.is(gw)) Fw = new xw(Fw.source, 1, Dw.value);
          else if (Dw.is(Ww)) Fw = new xw(Fw.source, 0);
        else if (Dw.is(vw))
          for (let ww of Dw.value) ww.source == Fw.source && (Fw = ww);
        return Fw
      }
      updateFor(ww, Pw) {
        return this.map(ww.changes)
      }
      map(ww) {
        return this
      }
      touches(ww) {
        return ww.changes.touchesRange(tw(ww.state))
      }
    }
    class Gw extends xw {
      constructor(ww, Pw, Uw, Fw, Dw, uw) {
        super(ww, 3, Pw), this.limit = Uw, this.result = Fw, this.from = Dw, this.to = uw
      }
      hasResult() {
        return !0
      }
      updateFor(ww, Pw) {
        var Uw;
        if (!(3 & Pw)) return this.map(ww.changes);
        let Fw = this.result;
        Fw.map && !ww.changes.empty && (Fw = Fw.map(Fw, ww.changes));
        let Dw = ww.changes.mapPos(this.from),
          uw = ww.changes.mapPos(this.to, 1),
          pw = tw(ww.state);
        if (pw > uw || !Fw || 2 & Pw && (tw(ww.startState) == this.from || pw < this.limit)) return new xw(this.source, 4 & Pw ? 1 : 0);
        let ow = ww.changes.mapPos(this.limit);
        return function(ww, Pw, Uw, Fw) {
          if (!ww) return !1;
          let Dw = Pw.sliceDoc(Uw, Fw);
          return "function" == typeof ww ? ww(Dw, Uw, Fw, Pw) : ew(ww, !0).test(Dw)
        }(Fw.validFor, ww.state, Dw, uw) ? new Gw(this.source, this.explicit, ow, Fw, Dw, uw) : Fw.update && (Fw = Fw.update(Fw, Dw, uw, new jw(ww.state, pw, !1))) ? new Gw(this.source, this.explicit, ow, Fw, Fw.from, null !== (Uw = Fw.to) && void 0 !== Uw ? Uw : tw(ww.state)) : new xw(this.source, 1, this.explicit)
      }
      map(ww) {
        if (ww.empty) return this;
        return (this.result.map ? this.result.map(this.result, ww) : this.result) ? new Gw(this.source, this.explicit, ww.mapPos(this.limit), this.result, ww.mapPos(this.from), ww.mapPos(this.to, 1)) : new xw(this.source, 0)
      }
      touches(ww) {
        return ww.changes.touchesRange(this.from, this.to)
      }
    }
    const vw = Fw.H.define({
        map: (ww, Pw) => ww.map((ww => ww.map(Pw)))
      }),
      Cw = Fw.K.define({
        create: () => Bw.start(),
        update: (ww, Pw) => ww.update(Pw),
        provide: ww => [Dw.nb.from(ww, (ww => ww.tooltip)), Dw.l.contentAttributes.from(ww, (ww => ww.attrs))]
      });

    function yw(ww, Pw) {
      const Uw = Pw.completion.apply || Pw.completion.label;
      let Fw = ww.state.field(Cw).active.find((ww => ww.source == Pw.source));
      return Fw instanceof Gw && ("string" == typeof Uw ? ww.dispatch({
        ...hw(ww.state, Uw, Fw.from, Fw.to),
        annotations: Qw.of(Pw.completion)
      }) : Uw(ww, Pw.completion, Fw.from, Fw.to), !0)
    }
    const Rw = Mw(Cw, yw);

    function Ow(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
      return Uw => {
        let Fw = Uw.state.field(Cw, !1);
        if (!Fw || !Fw.open || Fw.open.disabled || Date.now() - Fw.open.timestamp < Uw.state.facet(aw).interactionDelay) return !1;
        let uw, jw = 1;
        "page" == Pw && (uw = (0, Dw.E)(Uw, Fw.open.tooltip)) && (jw = Math.max(2, Math.floor(uw.dom.offsetHeight / uw.dom.querySelector("li").offsetHeight) - 1));
        let {
          length: pw
        } = Fw.open.options, ow = Fw.open.selected > -1 ? Fw.open.selected + jw * (ww ? 1 : -1) : ww ? 0 : pw - 1;
        return ow < 0 ? ow = "page" == Pw ? 0 : pw - 1 : ow >= pw && (ow = "page" == Pw ? pw - 1 : 0), Uw.dispatch({
          effects: dw.of(ow)
        }), !0
      }
    }
    const Tw = ww => !!ww.state.field(Cw, !1) && (ww.dispatch({
      effects: gw.of(!0)
    }), !0);
    class Jw {
      constructor(ww, Pw) {
        this.active = ww, this.context = Pw, this.time = Date.now(), this.updates = [], this.done = void 0
      }
    }
    const Vw = Dw.p.fromClass(class {
        constructor(ww) {
          this.view = ww, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = !1, this.composing = 0;
          for (let Pw of ww.state.field(Cw).active) Pw.isPending && this.startQuery(Pw)
        }
        update(ww) {
          let Pw = ww.state.field(Cw),
            Uw = ww.state.facet(aw);
          if (!ww.selectionSet && !ww.docChanged && ww.startState.field(Cw) == Pw) return;
          let Fw = ww.transactions.some((ww => {
            let Pw = kw(ww, Uw);
            return 8 & Pw || (ww.selection || ww.docChanged) && !(3 & Pw)
          }));
          for (let pw = 0; pw < this.running.length; pw++) {
            let Pw = this.running[pw];
            if (Fw || Pw.context.abortOnDocChange && ww.docChanged || Pw.updates.length + ww.transactions.length > 50 && Date.now() - Pw.time > 1e3) {
              for (let ww of Pw.context.abortListeners) try {
                ww()
              } catch (jw) {
                (0, Dw.Z)(this.view.state, jw)
              }
              Pw.context.abortListeners = null, this.running.splice(pw--, 1)
            } else Pw.updates.push(...ww.transactions)
          }
          this.debounceUpdate > -1 && clearTimeout(this.debounceUpdate), ww.transactions.some((ww => ww.effects.some((ww => ww.is(gw))))) && (this.pendingStart = !0);
          let uw = this.pendingStart ? 50 : Uw.activateOnTypingDelay;
          if (this.debounceUpdate = Pw.active.some((ww => ww.isPending && !this.running.some((Pw => Pw.active.source == ww.source)))) ? setTimeout((() => this.startUpdate()), uw) : -1, 0 != this.composing)
            for (let Dw of ww.transactions) Dw.isUserEvent("input.type") ? this.composing = 2 : 2 == this.composing && Dw.selection && (this.composing = 3)
        }
        startUpdate() {
          this.debounceUpdate = -1, this.pendingStart = !1;
          let {
            state: ww
          } = this.view, Pw = ww.field(Cw);
          for (let Uw of Pw.active) Uw.isPending && !this.running.some((ww => ww.active.source == Uw.source)) && this.startQuery(Uw);
          this.running.length && Pw.open && Pw.open.disabled && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(aw).updateSyncTime))
        }
        startQuery(ww) {
          let {
            state: Pw
          } = this.view, Uw = tw(Pw), Fw = new jw(Pw, Uw, ww.explicit, this.view), uw = new Jw(ww, Fw);
          this.running.push(uw), Promise.resolve(ww.source(Fw)).then((ww => {
            uw.context.aborted || (uw.done = ww || null, this.scheduleAccept())
          }), (ww => {
            this.view.dispatch({
              effects: Ww.of(null)
            }), (0, Dw.Z)(this.view.state, ww)
          }))
        }
        scheduleAccept() {
          this.running.every((ww => void 0 !== ww.done)) ? this.accept() : this.debounceAccept < 0 && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(aw).updateSyncTime))
        }
        accept() {
          var ww;
          this.debounceAccept > -1 && clearTimeout(this.debounceAccept), this.debounceAccept = -1;
          let Pw = [],
            Uw = this.view.state.facet(aw),
            Fw = this.view.state.field(Cw);
          for (let Dw = 0; Dw < this.running.length; Dw++) {
            let uw = this.running[Dw];
            if (void 0 === uw.done) continue;
            if (this.running.splice(Dw--, 1), uw.done) {
              let Fw = tw(uw.updates.length ? uw.updates[0].startState : this.view.state),
                Dw = Math.min(Fw, uw.done.from + (uw.active.explicit ? 0 : 1)),
                jw = new Gw(uw.active.source, uw.active.explicit, Dw, uw.done, uw.done.from, null !== (ww = uw.done.to) && void 0 !== ww ? ww : Fw);
              for (let ww of uw.updates) jw = jw.update(ww, Uw);
              if (jw.hasResult()) {
                Pw.push(jw);
                continue
              }
            }
            let jw = Fw.active.find((ww => ww.source == uw.active.source));
            if (jw && jw.isPending)
              if (null == uw.done) {
                let ww = new xw(uw.active.source, 0);
                for (let Pw of uw.updates) ww = ww.update(Pw, Uw);
                ww.isPending || Pw.push(ww)
              } else this.startQuery(jw)
          }(Pw.length || Fw.open && Fw.open.disabled) && this.view.dispatch({
            effects: vw.of(Pw)
          })
        }
      }, {
        eventHandlers: {
          blur(ww) {
            let Pw = this.view.state.field(Cw, !1);
            if (Pw && Pw.tooltip && this.view.state.facet(aw).closeOnBlur) {
              let Uw = Pw.open && (0, Dw.E)(this.view, Pw.open.tooltip);
              Uw && Uw.dom.contains(ww.relatedTarget) || setTimeout((() => this.view.dispatch({
                effects: Ww.of(null)
              })), 10)
            }
          },
          compositionstart() {
            this.composing = 1
          },
          compositionend() {
            3 == this.composing && setTimeout((() => this.view.dispatch({
              effects: gw.of(!1)
            })), 20), this.composing = 0
          }
        }
      }),
      rw = "object" == typeof navigator && /Win/.test(navigator.platform),
      Iw = Fw.u.highest(Dw.l.domEventHandlers({
        keydown(ww, Pw) {
          let Uw = Pw.state.field(Cw, !1);
          if (!Uw || !Uw.open || Uw.open.disabled || Uw.open.selected < 0 || ww.key.length > 1 || ww.ctrlKey && (!rw || !ww.altKey) || ww.metaKey) return !1;
          let Fw = Uw.open.options[Uw.open.selected],
            Dw = Uw.active.find((ww => ww.source == Fw.source)),
            uw = Fw.completion.commitCharacters || Dw.result.commitCharacters;
          return uw && uw.indexOf(ww.key) > -1 && yw(Pw, Fw), !1
        }
      })),
      Xw = Dw.l.baseTheme({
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
    class Nw {
      constructor(ww, Pw, Uw, Fw) {
        this.field = ww, this.line = Pw, this.from = Uw, this.to = Fw
      }
    }
    class bw {
      constructor(ww, Pw, Uw) {
        this.field = ww, this.from = Pw, this.to = Uw
      }
      map(ww) {
        let Pw = ww.mapPos(this.from, -1, Fw.t.TrackDel),
          Uw = ww.mapPos(this.to, 1, Fw.t.TrackDel);
        return null == Pw || null == Uw ? null : new bw(this.field, Pw, Uw)
      }
    }
    class wP {
      constructor(ww, Pw) {
        this.lines = ww, this.fieldPositions = Pw
      }
      instantiate(ww, Pw) {
        let Uw = [],
          Fw = [Pw],
          Dw = ww.doc.lineAt(Pw),
          jw = /^\s*/.exec(Dw.text)[0];
        for (let ow of this.lines) {
          if (Uw.length) {
            let Uw = jw,
              Dw = /^\t*/.exec(ow)[0].length;
            for (let Pw = 0; Pw < Dw; Pw++) Uw += ww.facet(uw.fb);
            Fw.push(Pw + Uw.length - Dw), ow = Uw + ow.slice(Dw)
          }
          Uw.push(ow), Pw += ow.length + 1
        }
        let pw = this.fieldPositions.map((ww => new bw(ww.field, Fw[ww.line] + ww.from, Fw[ww.line] + ww.to)));
        return {
          text: Uw,
          Le: pw
        }
      }
      static parse(ww) {
        let Pw, Uw = [],
          Fw = [],
          Dw = [];
        for (let uw of ww.split(/\r\n?|\n/)) {
          for (; Pw = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(uw);) {
            let ww = Pw[1] ? +Pw[1] : null,
              jw = Pw[2] || Pw[3] || "",
              pw = -1,
              ow = jw.replace(/\\[{}]/g, (ww => ww[1]));
            for (let Pw = 0; Pw < Uw.length; Pw++)(null != ww ? Uw[Pw].seq == ww : ow && Uw[Pw].name == ow) && (pw = Pw);
            if (pw < 0) {
              let Pw = 0;
              for (; Pw < Uw.length && (null == ww || null != Uw[Pw].seq && Uw[Pw].seq < ww);) Pw++;
              Uw.splice(Pw, 0, {
                seq: ww,
                name: ow
              }), pw = Pw;
              for (let ww of Dw) ww.field >= pw && ww.field++
            }
            for (let Uw of Dw)
              if (Uw.line == Fw.length && Uw.from > Pw.index) {
                let ww = Pw[2] ? 3 + (Pw[1] || "").length : 2;
                Uw.from -= ww, Uw.to -= ww
              } Dw.push(new Nw(pw, Fw.length, Pw.index, Pw.index + ow.length)), uw = uw.slice(0, Pw.index) + jw + uw.slice(Pw.index + Pw[0].length)
          }
          uw = uw.replace(/\\([{}])/g, ((ww, Pw, Uw) => {
            for (let uw of Dw) uw.line == Fw.length && uw.from > Uw && (uw.from--, uw.to--);
            return Pw
          })), Fw.push(uw)
        }
        return new wP(Fw, Dw)
      }
    }
    let PP = Dw.e.widget({
        widget: new class extends Dw.q {
          toDOM() {
            let ww = document.createElement("span");
            return ww.className = "cm-snippetFieldPosition", ww
          }
          ignoreEvent() {
            return !1
          }
        }
      }),
      UP = Dw.e.mark({
        class: "cm-snippetField"
      });
    class FP {
      constructor(ww, Pw) {
        this.Le = ww, this.active = Pw, this.deco = Dw.e.set(ww.map((ww => (ww.from == ww.to ? PP : UP).range(ww.from, ww.to))), !0)
      }
      map(ww) {
        let Pw = [];
        for (let Uw of this.Le) {
          let Fw = Uw.map(ww);
          if (!Fw) return null;
          Pw.push(Fw)
        }
        return new FP(Pw, this.active)
      }
      selectionInsideField(ww) {
        return ww.Le.every((ww => this.Le.some((Pw => Pw.field == this.active && Pw.from <= ww.from && Pw.to >= ww.to))))
      }
    }
    const DP = Fw.H.define({
        map: (ww, Pw) => ww && ww.map(Pw)
      }),
      uP = Fw.H.define(),
      jP = Fw.K.define({
        create: () => null,
        update(ww, Pw) {
          for (let Uw of Pw.effects) {
            if (Uw.is(DP)) return Uw.value;
            if (Uw.is(uP) && ww) return new FP(ww.Le, Uw.value)
          }
          return ww && Pw.docChanged && (ww = ww.map(Pw.changes)), ww && Pw.selection && !ww.selectionInsideField(Pw.selection) && (ww = null), ww
        },
        provide: ww => Dw.l.cD.from(ww, (ww => ww ? ww.deco : Dw.e.none))
      });

    function pP(ww, Pw) {
      return Fw.j.create(ww.filter((ww => ww.field == Pw)).map((ww => Fw.j.range(ww.from, ww.to))))
    }

    function oP(ww) {
      let Pw = wP.parse(ww);
      return (ww, Uw, Dw, uw) => {
        let {
          text: jw,
          Le: pw
        } = Pw.instantiate(ww.state, Dw), {
          main: ow
        } = ww.state.selection, Lw = {
          changes: {
            from: Dw,
            to: uw == ow.from ? ow.to : uw,
            insert: Fw.N.of(jw)
          },
          scrollIntoView: !0,
          annotations: Uw ? [Qw.of(Uw), Fw.Q.userEvent.of("input.complete")] : void 0
        };
        if (pw.length && (Lw.selection = pP(pw, 0)), pw.some((ww => ww.field > 0))) {
          let Pw = new FP(pw, 0),
            Uw = Lw.effects = [DP.of(Pw)];
          void 0 === ww.state.field(jP, !1) && Uw.push(Fw.H.appendConfig.of([jP, eP, hP, Xw]))
        }
        ww.dispatch(ww.state.update(Lw))
      }
    }

    function LP(ww) {
      return Pw => {
        let {
          state: Uw,
          dispatch: Fw
        } = Pw, Dw = Uw.field(jP, !1);
        if (!Dw || ww < 0 && 0 == Dw.active) return !1;
        let uw = Dw.active + ww,
          jw = ww > 0 && !Dw.Le.some((Pw => Pw.field == uw + ww));
        return Fw(Uw.update({
          selection: pP(Dw.Le, uw),
          effects: DP.of(jw ? null : new FP(Dw.Le, uw)),
          scrollIntoView: !0
        })), !0
      }
    }
    const KP = [{
        key: "Tab",
        run: LP(1),
        shift: LP(-1)
      }, {
        key: "Escape",
        run: ww => {
          let {
            state: Pw,
            dispatch: Uw
          } = ww;
          return !!Pw.field(jP, !1) && (Uw(Pw.update({
            effects: DP.of(null)
          })), !0)
        }
      }],
      tP = Fw.p.define({
        combine: ww => ww.length ? ww[0] : KP
      }),
      eP = Fw.u.highest(Dw.S.compute([tP], (ww => ww.facet(tP))));

    function QP(ww, Pw) {
      return {
        ...Pw,
        apply: oP(ww)
      }
    }
    const hP = Dw.l.domEventHandlers({
      mousedown(ww, Pw) {
        let Uw, Fw = Pw.state.field(jP, !1);
        if (!Fw || null == (Uw = Pw.posAtCoords({
            x: ww.clientX,
            y: ww.clientY
          }))) return !1;
        let Dw = Fw.Le.find((ww => ww.from <= Uw && ww.to >= Uw));
        return !(!Dw || Dw.field == Fw.active) && (Pw.dispatch({
          selection: pP(Fw.Le, Dw.field),
          effects: DP.of(Fw.Le.some((ww => ww.field > Dw.field)) ? new FP(Fw.Le, Dw.field) : null),
          scrollIntoView: !0
        }), !0)
      }
    });
    const EP = {
        brackets: ["(", "[", "{", "'", '"'],
        before: ")]}:;>",
        stringPrefixes: []
      },
      ZP = Fw.H.define({
        map(ww, Pw) {
          let Uw = Pw.mapPos(ww, -1, Fw.t.TrackAfter);
          return null == Uw ? void 0 : Uw
        }
      }),
      gP = new class extends Fw.E {};
    gP.startSide = 1, gP.endSide = -1;
    const WP = Fw.K.define({
      create: () => Fw.A.empty,
      update(ww, Pw) {
        if (ww = ww.map(Pw.changes), Pw.selection) {
          let Uw = Pw.state.doc.lineAt(Pw.selection.main.head);
          ww = ww.update({
            filter: ww => ww >= Uw.from && ww <= Uw.to
          })
        }
        for (let Uw of Pw.effects) Uw.is(ZP) && (ww = ww.update({
          add: [gP.range(Uw.value, Uw.value + 1)]
        }));
        return ww
      }
    });

    function nP() {
      return [dP, WP]
    }
    const sP = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";

    function aP(ww) {
      for (let Pw = 0; Pw < 16; Pw += 2)
        if (sP.charCodeAt(Pw) == ww) return sP.charAt(Pw + 1);
      return (0, Fw.eb)(ww < 128 ? ww : ww + 1)
    }

    function AP(ww, Pw) {
      return ww.languageDataAt("closeBrackets", Pw)[0] || EP
    }
    const lP = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      dP = Dw.l.inputHandler.of(((ww, Pw, Uw, Dw) => {
        if ((lP ? ww.composing : ww.compositionStarted) || ww.state.readOnly) return !1;
        let uw = ww.state.selection.main;
        if (Dw.length > 2 || 2 == Dw.length && 1 == (0, Fw.T)((0, Fw.R)(Dw, 0)) || Pw != uw.from || Uw != uw.to) return !1;
        let jw = function(ww, Pw) {
          let Uw = AP(ww, ww.selection.main.head),
            Dw = Uw.brackets || EP.brackets;
          for (let uw of Dw) {
            let jw = aP((0, Fw.R)(uw, 0));
            if (Pw == uw) return jw == uw ? BP(ww, uw, Dw.indexOf(uw + uw + uw) > -1, Uw) : mP(ww, uw, jw, Uw.before || EP.before);
            if (Pw == jw && qP(ww, ww.selection.main.from)) return fP(ww, uw, jw)
          }
          return null
        }(ww.state, Dw);
        return !!jw && (ww.dispatch(jw), !0)
      })),
      HP = [{
        key: "Backspace",
        run: ww => {
          let {
            state: Pw,
            dispatch: Uw
          } = ww;
          if (Pw.readOnly) return !1;
          let Dw = AP(Pw, Pw.selection.main.head).brackets || EP.brackets,
            uw = null,
            jw = Pw.changeByRange((ww => {
              if (ww.empty) {
                let Uw = function(ww, Pw) {
                  let Uw = ww.sliceString(Pw - 2, Pw);
                  return (0, Fw.T)((0, Fw.R)(Uw, 0)) == Uw.length ? Uw : Uw.slice(1)
                }(Pw.doc, ww.head);
                for (let uw of Dw)
                  if (uw == Uw && MP(Pw.doc, ww.head) == aP((0, Fw.R)(uw, 0))) return {
                    changes: {
                      from: ww.head - uw.length,
                      to: ww.head + uw.length
                    },
                    range: Fw.j.cursor(ww.head - uw.length)
                  }
              }
              return {
                range: uw = ww
              }
            }));
          return uw || Uw(Pw.update(jw, {
            scrollIntoView: !0,
            userEvent: "delete.backward"
          })), !uw
        }
      }];

    function qP(ww, Pw) {
      let Uw = !1;
      return ww.field(WP).between(0, ww.doc.length, (ww => {
        ww == Pw && (Uw = !0)
      })), Uw
    }

    function MP(ww, Pw) {
      let Uw = ww.sliceString(Pw, Pw + 2);
      return Uw.slice(0, (0, Fw.T)((0, Fw.R)(Uw, 0)))
    }

    function mP(ww, Pw, Uw, Dw) {
      let uw = null,
        jw = ww.changeByRange((jw => {
          if (!jw.empty) return {
            changes: [{
              insert: Pw,
              from: jw.from
            }, {
              insert: Uw,
              from: jw.to
            }],
            effects: ZP.of(jw.to + Pw.length),
            range: Fw.j.range(jw.anchor + Pw.length, jw.head + Pw.length)
          };
          let pw = MP(ww.doc, jw.head);
          return !pw || /\s/.test(pw) || Dw.indexOf(pw) > -1 ? {
            changes: {
              insert: Pw + Uw,
              from: jw.head
            },
            effects: ZP.of(jw.head + Pw.length),
            range: Fw.j.cursor(jw.head + Pw.length)
          } : {
            range: uw = jw
          }
        }));
      return uw ? null : ww.update(jw, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function fP(ww, Pw, Uw) {
      let Dw = null,
        uw = ww.changeByRange((Pw => Pw.empty && MP(ww.doc, Pw.head) == Uw ? {
          changes: {
            from: Pw.head,
            to: Pw.head + Uw.length,
            insert: Uw
          },
          range: Fw.j.cursor(Pw.head + Uw.length)
        } : Dw = {
          range: Pw
        }));
      return Dw ? null : ww.update(uw, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function BP(ww, Pw, Uw, Dw) {
      let jw = Dw.stringPrefixes || EP.stringPrefixes,
        pw = null,
        ow = ww.changeByRange((Dw => {
          if (!Dw.empty) return {
            changes: [{
              insert: Pw,
              from: Dw.from
            }, {
              insert: Pw,
              from: Dw.to
            }],
            effects: ZP.of(Dw.to + Pw.length),
            range: Fw.j.range(Dw.anchor + Pw.length, Dw.head + Pw.length)
          };
          let ow, Lw = Dw.head,
            Kw = MP(ww.doc, Lw);
          if (Kw == Pw) {
            if (zP(ww, Lw)) return {
              changes: {
                insert: Pw + Pw,
                from: Lw
              },
              effects: ZP.of(Lw + Pw.length),
              range: Fw.j.cursor(Lw + Pw.length)
            };
            if (qP(ww, Lw)) {
              let Dw = Uw && ww.sliceDoc(Lw, Lw + 3 * Pw.length) == Pw + Pw + Pw ? Pw + Pw + Pw : Pw;
              return {
                changes: {
                  from: Lw,
                  to: Lw + Dw.length,
                  insert: Dw
                },
                range: Fw.j.cursor(Lw + Dw.length)
              }
            }
          } else {
            if (Uw && ww.sliceDoc(Lw - 2 * Pw.length, Lw) == Pw + Pw && (ow = YP(ww, Lw - 2 * Pw.length, jw)) > -1 && zP(ww, ow)) return {
              changes: {
                insert: Pw + Pw + Pw + Pw,
                from: Lw
              },
              effects: ZP.of(Lw + Pw.length),
              range: Fw.j.cursor(Lw + Pw.length)
            };
            if (ww.charCategorizer(Lw)(Kw) != Fw.i.Word && YP(ww, Lw, jw) > -1 && ! function(ww, Pw, Uw, Fw) {
                let Dw = (0, uw.sb)(ww).resolveInner(Pw, -1),
                  jw = Fw.reduce(((ww, Pw) => Math.max(ww, Pw.length)), 0);
                for (let uw = 0; uw < 5; uw++) {
                  let uw = ww.sliceDoc(Dw.from, Math.min(Dw.to, Dw.from + Uw.length + jw)),
                    pw = uw.indexOf(Uw);
                  if (!pw || pw > -1 && Fw.indexOf(uw.slice(0, pw)) > -1) {
                    let Pw = Dw.firstChild;
                    for (; Pw && Pw.from == Dw.from && Pw.to - Pw.from > Uw.length + pw;) {
                      if (ww.sliceDoc(Pw.to - Uw.length, Pw.to) == Uw) return !1;
                      Pw = Pw.firstChild
                    }
                    return !0
                  }
                  let ow = Dw.to == Pw && Dw.parent;
                  if (!ow) break;
                  Dw = ow
                }
                return !1
              }(ww, Lw, Pw, jw)) return {
              changes: {
                insert: Pw + Pw,
                from: Lw
              },
              effects: ZP.of(Lw + Pw.length),
              range: Fw.j.cursor(Lw + Pw.length)
            }
          }
          return {
            range: pw = Dw
          }
        }));
      return pw ? null : ww.update(ow, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function zP(ww, Pw) {
      let Uw = (0, uw.sb)(ww).resolveInner(Pw + 1);
      return Uw.parent && Uw.from == Pw
    }

    function YP(ww, Pw, Uw) {
      let Dw = ww.charCategorizer(Pw);
      if (Dw(ww.sliceDoc(Pw - 1, Pw)) != Fw.i.Word) return Pw;
      for (let uw of Uw) {
        let Uw = Pw - uw.length;
        if (ww.sliceDoc(Uw, Pw) == uw && Dw(ww.sliceDoc(Uw - 1, Uw)) != Fw.i.Word) return Uw
      }
      return -1
    }

    function SP() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Iw, Cw, aw.of(ww), Vw, kP, Xw]
    }
    const iP = [{
        key: "Ctrl-Space",
        run: Tw
      }, {
        mac: "Alt-`",
        run: Tw
      }, {
        mac: "Alt-i",
        run: Tw
      }, {
        key: "Escape",
        run: ww => {
          let Pw = ww.state.field(Cw, !1);
          return !(!Pw || !Pw.active.some((ww => 0 != ww.state))) && (ww.dispatch({
            effects: Ww.of(null)
          }), !0)
        }
      }, {
        key: "ArrowDown",
        run: Ow(!0)
      }, {
        key: "ArrowUp",
        run: Ow(!1)
      }, {
        key: "PageDown",
        run: Ow(!0, "page")
      }, {
        key: "PageUp",
        run: Ow(!1, "page")
      }, {
        key: "Enter",
        run: ww => {
          let Pw = ww.state.field(Cw, !1);
          return !(ww.state.readOnly || !Pw || !Pw.open || Pw.open.selected < 0 || Pw.open.disabled || Date.now() - Pw.open.timestamp < ww.state.facet(aw).interactionDelay) && yw(ww, Pw.open.options[Pw.open.selected])
        }
      }],
      kP = Fw.u.highest(Dw.S.computeN([aw], (ww => ww.facet(aw).defaultKeymap ? [iP] : [])))
  },
  55553: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Lw,
      g: () => ew,
      h: () => Kw,
      k: () => tw
    });
    var Fw = Uw(55385);
    class Dw {
      constructor(ww, Pw, Uw, Fw) {
        this.origin = ww, this.changes = Pw, this.effects = Uw, this.clientID = Fw
      }
    }
    class uw {
      constructor(ww, Pw) {
        this.version = ww, this.unconfirmed = Pw
      }
    }
    const jw = Fw.p.define({
        combine(ww) {
          let Pw = (0, Fw.X)(ww, {
            startVersion: 0,
            clientID: null,
            sharedEffects: () => []
          }, {
            generatedID: ww => ww
          });
          return null == Pw.clientID && (Pw.clientID = ww.length && ww[0].generatedID || ""), Pw
        }
      }),
      pw = Fw.c.define(),
      ow = Fw.K.define({
        create: ww => new uw(ww.facet(jw).startVersion, []),
        update(ww, Pw) {
          let Uw = Pw.annotation(pw);
          if (Uw) return Uw;
          let {
            sharedEffects: Fw,
            clientID: ow
          } = Pw.startState.facet(jw), Lw = Fw(Pw);
          return Lw.length || !Pw.changes.empty ? new uw(ww.version, ww.unconfirmed.concat(new Dw(Pw, Pw.changes, Lw, ow))) : ww
        }
      });

    function Lw() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [ow, jw.of(Object.assign({
        generatedID: Math.floor(1e9 * Math.random()).toString(36)
      }, ww))]
    }

    function Kw(ww, Pw) {
      let {
        version: Uw,
        unconfirmed: Lw
      } = ww.field(ow), {
        clientID: Kw
      } = ww.facet(jw);
      Uw += Pw.length;
      let tw = [],
        ew = null,
        Qw = 0;
      for (let Dw of Pw) {
        let ww = Qw < Lw.length ? Lw[Qw] : null;
        ww && ww.clientID == Dw.clientID ? (ew && (ew = ew.map(ww.changes, !0)), tw = Fw.H.mapEffects(tw, Dw.changes), Qw++) : (tw = Fw.H.mapEffects(tw, Dw.changes), Dw.effects && (tw = tw.concat(Dw.effects)), ew = ew ? ew.compose(Dw.changes) : Dw.changes)
      }
      if (Qw && (Lw = Lw.slice(Qw)), Lw.length && (ew && (Lw = Lw.map((ww => {
          let Pw = ww.changes.map(ew);
          return ew = ew.map(ww.changes, !0), new Dw(ww.origin, Pw, Fw.H.mapEffects(ww.effects, ew), Kw)
        }))), tw.length)) {
        let ww = Lw.reduce(((ww, Pw) => ww.compose(Pw.changes)), Fw.ChangeSet.empty(Lw[0].changes.length));
        tw = Fw.H.mapEffects(tw, ww)
      }
      return ew ? ww.update({
        changes: ew,
        effects: tw,
        annotations: [Fw.Q.addToHistory.of(!1), Fw.Q.remote.of(!0), pw.of(new uw(Uw, Lw))],
        filter: !1
      }) : ww.update({
        annotations: [pw.of(new uw(Uw, Lw))]
      })
    }

    function tw(ww) {
      return ww.field(ow).unconfirmed
    }

    function ew(ww) {
      return ww.field(ow).version
    }
  },
  55427: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => ZP
    });
    var Fw = Uw(55411);
    class Dw {
      constructor(ww, Pw, Uw, Fw, Dw, uw, jw, pw, ow) {
        let Lw = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          Kw = arguments.length > 10 ? arguments[10] : void 0;
        this.p = ww, this.stack = Pw, this.state = Uw, this.reducePos = Fw, this.pos = Dw, this.score = uw, this.buffer = jw, this.bufferBase = pw, this.curContext = ow, this.lookAhead = Lw, this.parent = Kw
      }
      toString() {
        return `[${this.stack.filter(((ww,Pw)=>Pw%3==0)).concat(this.state)}]@${this.pos}${this.score?"!"+this.score:""}`
      }
      static start(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Fw = ww.parser.context;
        return new Dw(ww, [], Pw, Uw, Uw, 0, [], 0, Fw ? new uw(Fw, Fw.start) : null, 0, null)
      }
      get context() {
        return this.curContext ? this.curContext.context : null
      }
      pushState(ww, Pw) {
        this.stack.push(this.state, Pw, this.bufferBase + this.buffer.length), this.state = ww
      }
      reduce(ww) {
        var Pw;
        let Uw = ww >> 19,
          Fw = 65535 & ww,
          {
            parser: Dw
          } = this.p,
          uw = this.reducePos < this.pos - 25 && this.setLookAhead(this.pos),
          jw = Dw.dynamicPrecedence(Fw);
        if (jw && (this.score += jw), 0 == Uw) return this.pushState(Dw.getGoto(this.state, Fw, !0), this.reducePos), Fw < Dw.minRepeatTerm && this.storeNode(Fw, this.reducePos, this.reducePos, uw ? 8 : 4, !0), void this.reduceContext(Fw, this.reducePos);
        let pw = this.stack.length - 3 * (Uw - 1) - (262144 & ww ? 6 : 0),
          ow = pw ? this.stack[pw - 2] : this.p.Le[0].from,
          Lw = this.reducePos - ow;
        Lw >= 2e3 && !(null === (Pw = this.p.parser.nodeSet.types[Fw]) || void 0 === Pw ? void 0 : Pw.isAnonymous) && (ow == this.p.lastBigReductionStart ? (this.p.bigReductionCount++, this.p.lastBigReductionSize = Lw) : this.p.lastBigReductionSize < Lw && (this.p.bigReductionCount = 1, this.p.lastBigReductionStart = ow, this.p.lastBigReductionSize = Lw));
        let Kw = pw ? this.stack[pw - 1] : 0,
          tw = this.bufferBase + this.buffer.length - Kw;
        if (Fw < Dw.minRepeatTerm || 131072 & ww) {
          let ww = Dw.stateFlag(this.state, 1) ? this.pos : this.reducePos;
          this.storeNode(Fw, ow, ww, tw + 4, !0)
        }
        if (262144 & ww) this.state = this.stack[pw];
        else {
          let ww = this.stack[pw - 3];
          this.state = Dw.getGoto(ww, Fw, !0)
        }
        for (; this.stack.length > pw;) this.stack.pop();
        this.reduceContext(Fw, ow)
      }
      storeNode(ww, Pw, Uw) {
        let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
          Dw = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (0 == ww && (!this.stack.length || this.stack[this.stack.length - 1] < this.buffer.length + this.bufferBase)) {
          let ww = this,
            Fw = this.buffer.length;
          if (0 == Fw && ww.parent && (Fw = ww.bufferBase - ww.parent.bufferBase, ww = ww.parent), Fw > 0 && 0 == ww.buffer[Fw - 4] && ww.buffer[Fw - 1] > -1) {
            if (Pw == Uw) return;
            if (ww.buffer[Fw - 2] >= Pw) return void(ww.buffer[Fw - 2] = Uw)
          }
        }
        if (Dw && this.pos != Uw) {
          let Dw = this.buffer.length;
          if (Dw > 0 && (0 != this.buffer[Dw - 4] || this.buffer[Dw - 1] < 0)) {
            let ww = !1;
            for (let Pw = Dw; Pw > 0 && this.buffer[Pw - 2] > Uw; Pw -= 4)
              if (this.buffer[Pw - 1] >= 0) {
                ww = !0;
                break
              } if (ww)
              for (; Dw > 0 && this.buffer[Dw - 2] > Uw;) this.buffer[Dw] = this.buffer[Dw - 4], this.buffer[Dw + 1] = this.buffer[Dw - 3], this.buffer[Dw + 2] = this.buffer[Dw - 2], this.buffer[Dw + 3] = this.buffer[Dw - 1], Dw -= 4, Fw > 4 && (Fw -= 4)
          }
          this.buffer[Dw] = ww, this.buffer[Dw + 1] = Pw, this.buffer[Dw + 2] = Uw, this.buffer[Dw + 3] = Fw
        } else this.buffer.push(ww, Pw, Uw, Fw)
      }
      shift(ww, Pw, Uw, Fw) {
        if (131072 & ww) this.pushState(65535 & ww, this.pos);
        else if (0 == (262144 & ww)) {
          let Dw = ww,
            {
              parser: uw
            } = this.p;
          this.pos = Fw;
          let jw = uw.stateFlag(Dw, 1);
          !jw && (Fw > Uw || Pw <= uw.maxNode) && (this.reducePos = Fw), this.pushState(Dw, jw ? Uw : Math.min(Uw, this.reducePos)), this.shiftContext(Pw, Uw), Pw <= uw.maxNode && this.buffer.push(Pw, Uw, Fw, 4)
        } else this.pos = Fw, this.shiftContext(Pw, Uw), Pw <= this.p.parser.maxNode && this.buffer.push(Pw, Uw, Fw, 4)
      }
      apply(ww, Pw, Uw, Fw) {
        65536 & ww ? this.reduce(ww) : this.shift(ww, Pw, Uw, Fw)
      }
      useNode(ww, Pw) {
        let Uw = this.p.reused.length - 1;
        (Uw < 0 || this.p.reused[Uw] != ww) && (this.p.reused.push(ww), Uw++);
        let Fw = this.pos;
        this.reducePos = this.pos = Fw + ww.length, this.pushState(Pw, Fw), this.buffer.push(Uw, Fw, this.reducePos, -1), this.curContext && this.updateContext(this.curContext.tracker.reuse(this.curContext.context, ww, this, this.p.stream.reset(this.pos - ww.length)))
      }
      split() {
        let ww = this,
          Pw = ww.buffer.length;
        for (; Pw > 0 && ww.buffer[Pw - 2] > ww.reducePos;) Pw -= 4;
        let Uw = ww.buffer.slice(Pw),
          Fw = ww.bufferBase + Pw;
        for (; ww && Fw == ww.bufferBase;) ww = ww.parent;
        return new Dw(this.p, this.stack.slice(), this.state, this.reducePos, this.pos, this.score, Uw, Fw, this.curContext, this.lookAhead, ww)
      }
      recoverByDelete(ww, Pw) {
        let Uw = ww <= this.p.parser.maxNode;
        Uw && this.storeNode(ww, this.pos, Pw, 4), this.storeNode(0, this.pos, Pw, Uw ? 8 : 4), this.pos = this.reducePos = Pw, this.score -= 190
      }
      canShift(ww) {
        for (let Pw = new jw(this);;) {
          let Uw = this.p.parser.stateSlot(Pw.state, 4) || this.p.parser.hasAction(Pw.state, ww);
          if (0 == Uw) return !1;
          if (0 == (65536 & Uw)) return !0;
          Pw.reduce(Uw)
        }
      }
      recoverByInsert(ww) {
        if (this.stack.length >= 300) return [];
        let Pw = this.p.parser.nextStates(this.state);
        if (Pw.length > 8 || this.stack.length >= 120) {
          let Uw = [];
          for (let Fw, Dw = 0; Dw < Pw.length; Dw += 2)(Fw = Pw[Dw + 1]) != this.state && this.p.parser.hasAction(Fw, ww) && Uw.push(Pw[Dw], Fw);
          if (this.stack.length < 120)
            for (let ww = 0; Uw.length < 8 && ww < Pw.length; ww += 2) {
              let Fw = Pw[ww + 1];
              Uw.some(((ww, Pw) => 1 & Pw && ww == Fw)) || Uw.push(Pw[ww], Fw)
            }
          Pw = Uw
        }
        let Uw = [];
        for (let Fw = 0; Fw < Pw.length && Uw.length < 4; Fw += 2) {
          let ww = Pw[Fw + 1];
          if (ww == this.state) continue;
          let Dw = this.split();
          Dw.pushState(ww, this.pos), Dw.storeNode(0, Dw.pos, Dw.pos, 4, !0), Dw.shiftContext(Pw[Fw], this.pos), Dw.reducePos = this.pos, Dw.score -= 200, Uw.push(Dw)
        }
        return Uw
      }
      forceReduce() {
        let {
          parser: ww
        } = this.p, Pw = ww.stateSlot(this.state, 5);
        if (0 == (65536 & Pw)) return !1;
        if (!ww.validAction(this.state, Pw)) {
          let Uw = Pw >> 19,
            Fw = 65535 & Pw,
            Dw = this.stack.length - 3 * Uw;
          if (Dw < 0 || ww.getGoto(this.stack[Dw], Fw, !1) < 0) {
            let ww = this.findForcedReduction();
            if (null == ww) return !1;
            Pw = ww
          }
          this.storeNode(0, this.pos, this.pos, 4, !0), this.score -= 100
        }
        return this.reducePos = this.pos, this.reduce(Pw), !0
      }
      findForcedReduction() {
        let {
          parser: ww
        } = this.p, Pw = [], Uw = (Fw, Dw) => {
          if (!Pw.includes(Fw)) return Pw.push(Fw), ww.allActions(Fw, (Pw => {
            if (393216 & Pw);
            else if (65536 & Pw) {
              let Uw = (Pw >> 19) - Dw;
              if (Uw > 1) {
                let Fw = 65535 & Pw,
                  Dw = this.stack.length - 3 * Uw;
                if (Dw >= 0 && ww.getGoto(this.stack[Dw], Fw, !1) >= 0) return Uw << 19 | 65536 | Fw
              }
            } else {
              let ww = Uw(Pw, Dw + 1);
              if (null != ww) return ww
            }
          }))
        };
        return Uw(this.state, 0)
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
          parser: ww
        } = this.p;
        return 65535 == ww.data[ww.stateSlot(this.state, 1)] && !ww.stateSlot(this.state, 4)
      }
      restart() {
        this.storeNode(0, this.pos, this.pos, 4, !0), this.state = this.stack[0], this.stack.length = 0
      }
      sameState(ww) {
        if (this.state != ww.state || this.stack.length != ww.stack.length) return !1;
        for (let Pw = 0; Pw < this.stack.length; Pw += 3)
          if (this.stack[Pw] != ww.stack[Pw]) return !1;
        return !0
      }
      get parser() {
        return this.p.parser
      }
      dialectEnabled(ww) {
        return this.p.parser.dialect.flags[ww]
      }
      shiftContext(ww, Pw) {
        this.curContext && this.updateContext(this.curContext.tracker.shift(this.curContext.context, ww, this, this.p.stream.reset(Pw)))
      }
      reduceContext(ww, Pw) {
        this.curContext && this.updateContext(this.curContext.tracker.reduce(this.curContext.context, ww, this, this.p.stream.reset(Pw)))
      }
      emitContext() {
        let ww = this.buffer.length - 1;
        (ww < 0 || -3 != this.buffer[ww]) && this.buffer.push(this.curContext.hash, this.pos, this.pos, -3)
      }
      emitLookAhead() {
        let ww = this.buffer.length - 1;
        (ww < 0 || -4 != this.buffer[ww]) && this.buffer.push(this.lookAhead, this.pos, this.pos, -4)
      }
      updateContext(ww) {
        if (ww != this.curContext.context) {
          let Pw = new uw(this.curContext.tracker, ww);
          Pw.hash != this.curContext.hash && this.emitContext(), this.curContext = Pw
        }
      }
      setLookAhead(ww) {
        return !(ww <= this.lookAhead) && (this.emitLookAhead(), this.lookAhead = ww, !0)
      }
      close() {
        this.curContext && this.curContext.tracker.strict && this.emitContext(), this.lookAhead > 0 && this.emitLookAhead()
      }
    }
    class uw {
      constructor(ww, Pw) {
        this.tracker = ww, this.context = Pw, this.hash = ww.strict ? ww.hash(Pw) : 0
      }
    }
    class jw {
      constructor(ww) {
        this.start = ww, this.state = ww.state, this.stack = ww.stack, this.base = this.stack.length
      }
      reduce(ww) {
        let Pw = 65535 & ww,
          Uw = ww >> 19;
        0 == Uw ? (this.stack == this.start.stack && (this.stack = this.stack.slice()), this.stack.push(this.state, 0, 0), this.base += 3) : this.base -= 3 * (Uw - 1);
        let Fw = this.start.p.parser.getGoto(this.stack[this.base - 3], Pw, !0);
        this.state = Fw
      }
    }
    class pw {
      constructor(ww, Pw, Uw) {
        this.stack = ww, this.pos = Pw, this.index = Uw, this.buffer = ww.buffer, 0 == this.index && this.maybeNext()
      }
      static create(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ww.bufferBase + ww.buffer.length;
        return new pw(ww, Pw, Pw - ww.bufferBase)
      }
      maybeNext() {
        let ww = this.stack.parent;
        null != ww && (this.index = this.stack.bufferBase - ww.bufferBase, this.stack = ww, this.buffer = ww.buffer)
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
        return new pw(this.stack, this.pos, this.index)
      }
    }

    function ow(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uint16Array;
      if ("string" != typeof ww) return ww;
      let Uw = null;
      for (let Fw = 0, Dw = 0; Fw < ww.length;) {
        let uw = 0;
        for (;;) {
          let Pw = ww.charCodeAt(Fw++),
            Uw = !1;
          if (126 == Pw) {
            uw = 65535;
            break
          }
          Pw >= 92 && Pw--, Pw >= 34 && Pw--;
          let Dw = Pw - 32;
          if (Dw >= 46 && (Dw -= 46, Uw = !0), uw += Dw, Uw) break;
          uw *= 46
        }
        Uw ? Uw[Dw++] = uw : Uw = new Pw(uw)
      }
      return Uw
    }
    class Lw {
      constructor() {
        this.start = -1, this.value = -1, this.end = -1, this.extended = -1, this.lookAhead = 0, this.mask = 0, this.context = 0
      }
    }
    const Kw = new Lw;
    class tw {
      constructor(ww, Pw) {
        this.input = ww, this.Le = Pw, this.chunk = "", this.chunkOff = 0, this.chunk2 = "", this.chunk2Pos = 0, this.next = -1, this.token = Kw, this.rangeIndex = 0, this.pos = this.chunkPos = Pw[0].from, this.range = Pw[0], this.end = Pw[Pw.length - 1].to, this.readNext()
      }
      resolveOffset(ww, Pw) {
        let Uw = this.range,
          Fw = this.rangeIndex,
          Dw = this.pos + ww;
        for (; Dw < Uw.from;) {
          if (!Fw) return null;
          let ww = this.Le[--Fw];
          Dw -= Uw.from - ww.to, Uw = ww
        }
        for (; Pw < 0 ? Dw > Uw.to : Dw >= Uw.to;) {
          if (Fw == this.Le.length - 1) return null;
          let ww = this.Le[++Fw];
          Dw += ww.from - Uw.to, Uw = ww
        }
        return Dw
      }
      clipPos(ww) {
        if (ww >= this.range.from && ww < this.range.to) return ww;
        for (let Pw of this.Le)
          if (Pw.to > ww) return Math.max(ww, Pw.from);
        return this.end
      }
      peek(ww) {
        let Pw, Uw, Fw = this.chunkOff + ww;
        if (Fw >= 0 && Fw < this.chunk.length) Pw = this.pos + ww, Uw = this.chunk.charCodeAt(Fw);
        else {
          let Fw = this.resolveOffset(ww, 1);
          if (null == Fw) return -1;
          if (Pw = Fw, Pw >= this.chunk2Pos && Pw < this.chunk2Pos + this.chunk2.length) Uw = this.chunk2.charCodeAt(Pw - this.chunk2Pos);
          else {
            let ww = this.rangeIndex,
              Fw = this.range;
            for (; Fw.to <= Pw;) Fw = this.Le[++ww];
            this.chunk2 = this.input.chunk(this.chunk2Pos = Pw), Pw + this.chunk2.length > Fw.to && (this.chunk2 = this.chunk2.slice(0, Fw.to - Pw)), Uw = this.chunk2.charCodeAt(0)
          }
        }
        return Pw >= this.token.lookAhead && (this.token.lookAhead = Pw + 1), Uw
      }
      acceptToken(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Uw = Pw ? this.resolveOffset(Pw, -1) : this.pos;
        if (null == Uw || Uw < this.token.start) throw new RangeError("Token end out of bounds");
        this.token.value = ww, this.token.end = Uw
      }
      acceptTokenTo(ww, Pw) {
        this.token.value = ww, this.token.end = Pw
      }
      getChunk() {
        if (this.pos >= this.chunk2Pos && this.pos < this.chunk2Pos + this.chunk2.length) {
          let {
            chunk: ww,
            chunkPos: Pw
          } = this;
          this.chunk = this.chunk2, this.chunkPos = this.chunk2Pos, this.chunk2 = ww, this.chunk2Pos = Pw, this.chunkOff = this.pos - this.chunkPos
        } else {
          this.chunk2 = this.chunk, this.chunk2Pos = this.chunkPos;
          let ww = this.input.chunk(this.pos),
            Pw = this.pos + ww.length;
          this.chunk = Pw > this.range.to ? ww.slice(0, this.range.to - this.pos) : ww, this.chunkPos = this.pos, this.chunkOff = 0
        }
      }
      readNext() {
        return this.chunkOff >= this.chunk.length && (this.getChunk(), this.chunkOff == this.chunk.length) ? this.next = -1 : this.next = this.chunk.charCodeAt(this.chunkOff)
      }
      advance() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        for (this.chunkOff += ww; this.pos + ww >= this.range.to;) {
          if (this.rangeIndex == this.Le.length - 1) return this.setDone();
          ww -= this.range.to - this.pos, this.range = this.Le[++this.rangeIndex], this.pos = this.range.from
        }
        return this.pos += ww, this.pos >= this.token.lookAhead && (this.token.lookAhead = this.pos + 1), this.readNext()
      }
      setDone() {
        return this.pos = this.chunkPos = this.end, this.range = this.Le[this.rangeIndex = this.Le.length - 1], this.chunk = "", this.next = -1
      }
      reset(ww, Pw) {
        if (Pw ? (this.token = Pw, Pw.start = ww, Pw.lookAhead = ww + 1, Pw.value = Pw.extended = -1) : this.token = Kw, this.pos != ww) {
          if (this.pos = ww, ww == this.end) return this.setDone(), this;
          for (; ww < this.range.from;) this.range = this.Le[--this.rangeIndex];
          for (; ww >= this.range.to;) this.range = this.Le[++this.rangeIndex];
          ww >= this.chunkPos && ww < this.chunkPos + this.chunk.length ? this.chunkOff = ww - this.chunkPos : (this.chunk = "", this.chunkOff = 0), this.readNext()
        }
        return this
      }
      read(ww, Pw) {
        if (ww >= this.chunkPos && Pw <= this.chunkPos + this.chunk.length) return this.chunk.slice(ww - this.chunkPos, Pw - this.chunkPos);
        if (ww >= this.chunk2Pos && Pw <= this.chunk2Pos + this.chunk2.length) return this.chunk2.slice(ww - this.chunk2Pos, Pw - this.chunk2Pos);
        if (ww >= this.range.from && Pw <= this.range.to) return this.input.read(ww, Pw);
        let Uw = "";
        for (let Fw of this.Le) {
          if (Fw.from >= Pw) break;
          Fw.to > ww && (Uw += this.input.read(Math.max(Fw.from, ww), Math.min(Fw.to, Pw)))
        }
        return Uw
      }
    }
    class ew {
      constructor(ww, Pw) {
        this.data = ww, this.id = Pw
      }
      token(ww, Pw) {
        let {
          parser: Uw
        } = Pw.p;
        Ew(this.data, ww, Pw, this.id, Uw.data, Uw.tokenPrecTable)
      }
    }
    ew.prototype.contextual = ew.prototype.fallback = ew.prototype.extend = !1;
    class Qw {
      constructor(ww, Pw, Uw) {
        this.precTable = Pw, this.elseToken = Uw, this.data = "string" == typeof ww ? ow(ww) : ww
      }
      token(ww, Pw) {
        let Uw = ww.pos,
          Fw = 0;
        for (;;) {
          let Uw = ww.next < 0,
            Dw = ww.resolveOffset(1, 1);
          if (Ew(this.data, ww, Pw, 0, this.data, this.precTable), ww.token.value > -1) break;
          if (null == this.elseToken) return;
          if (Uw || Fw++, null == Dw) break;
          ww.reset(Dw, ww.token)
        }
        Fw && (ww.reset(Uw, ww.token), ww.acceptToken(this.elseToken, Fw))
      }
    }
    Qw.prototype.contextual = ew.prototype.fallback = ew.prototype.extend = !1;
    class hw {
      constructor(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.token = ww, this.contextual = !!Pw.contextual, this.fallback = !!Pw.fallback, this.extend = !!Pw.extend
      }
    }

    function Ew(ww, Pw, Uw, Fw, Dw, uw) {
      let jw = 0,
        pw = 1 << Fw,
        {
          dialect: ow
        } = Uw.p.parser;
      ww: for (; 0 != (pw & ww[jw]);) {
        let Uw = ww[jw + 1];
        for (let tw = jw + 3; tw < Uw; tw += 2)
          if ((ww[tw + 1] & pw) > 0) {
            let Uw = ww[tw];
            if (ow.allows(Uw) && (-1 == Pw.token.value || Pw.token.value == Uw || gw(Uw, Pw.token.value, Dw, uw))) {
              Pw.acceptToken(Uw);
              break
            }
          } let Fw = Pw.next,
          Lw = 0,
          Kw = ww[jw + 2];
        if (!(Pw.next < 0 && Kw > Lw && 65535 == ww[Uw + 3 * Kw - 3])) {
          for (; Lw < Kw;) {
            let Dw = Lw + Kw >> 1,
              uw = Uw + Dw + (Dw << 1),
              pw = ww[uw],
              ow = ww[uw + 1] || 65536;
            if (Fw < pw) Kw = Dw;
            else {
              if (!(Fw >= ow)) {
                jw = ww[uw + 2], Pw.advance();
                continue ww
              }
              Lw = Dw + 1
            }
          }
          break
        }
        jw = ww[Uw + 3 * Kw - 1]
      }
    }

    function Zw(ww, Pw, Uw) {
      for (let Fw, Dw = Pw; 65535 != (Fw = ww[Dw]); Dw++)
        if (Fw == Uw) return Dw - Pw;
      return -1
    }

    function gw(ww, Pw, Uw, Fw) {
      let Dw = Zw(Uw, Fw, Pw);
      return Dw < 0 || Zw(Uw, Fw, ww) < Dw
    }
    const Ww = "undefined" != typeof process && {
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
    let nw = null;

    function sw(ww, Pw, Uw) {
      let Dw = ww.cursor(Fw.c.IncludeAnonymous);
      for (Dw.moveTo(Pw);;)
        if (!(Uw < 0 ? Dw.childBefore(Pw) : Dw.childAfter(Pw)))
          for (;;) {
            if ((Uw < 0 ? Dw.to < Pw : Dw.from > Pw) && !Dw.type.isError) return Uw < 0 ? Math.max(0, Math.min(Dw.to - 1, Pw - 25)) : Math.min(ww.length, Math.max(Dw.from + 1, Pw + 25));
            if (Uw < 0 ? Dw.prevSibling() : Dw.nextSibling()) break;
            if (!Dw.parent()) return Uw < 0 ? 0 : ww.length
          }
    }
    class aw {
      constructor(ww, Pw) {
        this.fragments = ww, this.nodeSet = Pw, this.i = 0, this.fragment = null, this.safeFrom = -1, this.safeTo = -1, this.trees = [], this.start = [], this.index = [], this.nextFragment()
      }
      nextFragment() {
        let ww = this.fragment = this.i == this.fragments.length ? null : this.fragments[this.i++];
        if (ww) {
          for (this.safeFrom = ww.openStart ? sw(ww.tree, ww.from + ww.offset, 1) - ww.offset : ww.from, this.safeTo = ww.openEnd ? sw(ww.tree, ww.to + ww.offset, -1) - ww.offset : ww.to; this.trees.length;) this.trees.pop(), this.start.pop(), this.index.pop();
          this.trees.push(ww.tree), this.start.push(-ww.offset), this.index.push(0), this.nextStart = this.safeFrom
        } else this.nextStart = 1e9
      }
      nodeAt(ww) {
        if (ww < this.nextStart) return null;
        for (; this.fragment && this.safeTo <= ww;) this.nextFragment();
        if (!this.fragment) return null;
        for (;;) {
          let Pw = this.trees.length - 1;
          if (Pw < 0) return this.nextFragment(), null;
          let Uw = this.trees[Pw],
            Dw = this.index[Pw];
          if (Dw == Uw.children.length) {
            this.trees.pop(), this.start.pop(), this.index.pop();
            continue
          }
          let uw = Uw.children[Dw],
            jw = this.start[Pw] + Uw.positions[Dw];
          if (jw > ww) return this.nextStart = jw, null;
          if (uw instanceof Fw.u) {
            if (jw == ww) {
              if (jw < this.safeFrom) return null;
              let ww = jw + uw.length;
              if (ww <= this.safeTo) {
                let Pw = uw.prop(Fw.f.lookAhead);
                if (!Pw || ww + Pw < this.fragment.to) return uw
              }
            }
            this.index[Pw]++, jw + uw.length >= Math.max(this.safeFrom, ww) && (this.trees.push(uw), this.start.push(jw), this.index.push(0))
          } else this.index[Pw]++, this.nextStart = jw + uw.length
        }
      }
    }
    class Aw {
      constructor(ww, Pw) {
        this.stream = Pw, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = ww.tokenizers.map((ww => new Lw))
      }
      getActions(ww) {
        let Pw = 0,
          Uw = null,
          {
            parser: Fw
          } = ww.p,
          {
            tokenizers: Dw
          } = Fw,
          uw = Fw.stateSlot(ww.state, 3),
          jw = ww.curContext ? ww.curContext.hash : 0,
          pw = 0;
        for (let ow = 0; ow < Dw.length; ow++) {
          if (0 == (1 << ow & uw)) continue;
          let Fw = Dw[ow],
            Lw = this.tokens[ow];
          if ((!Uw || Fw.fallback) && ((Fw.contextual || Lw.start != ww.pos || Lw.mask != uw || Lw.context != jw) && (this.updateCachedToken(Lw, Fw, ww), Lw.mask = uw, Lw.context = jw), Lw.lookAhead > Lw.end + 25 && (pw = Math.max(Lw.lookAhead, pw)), 0 != Lw.value)) {
            let Dw = Pw;
            if (Lw.extended > -1 && (Pw = this.addActions(ww, Lw.extended, Lw.end, Pw)), Pw = this.addActions(ww, Lw.value, Lw.end, Pw), !Fw.extend && (Uw = Lw, Pw > Dw)) break
          }
        }
        for (; this.actions.length > Pw;) this.actions.pop();
        return pw && ww.setLookAhead(pw), Uw || ww.pos != this.stream.end || (Uw = new Lw, Uw.value = ww.p.parser.eofTerm, Uw.start = Uw.end = ww.pos, Pw = this.addActions(ww, Uw.value, Uw.end, Pw)), this.mainToken = Uw, this.actions
      }
      getMainToken(ww) {
        if (this.mainToken) return this.mainToken;
        let Pw = new Lw,
          {
            pos: Uw,
            p: Fw
          } = ww;
        return Pw.start = Uw, Pw.end = Math.min(Uw + 1, Fw.stream.end), Pw.value = Uw == Fw.stream.end ? Fw.parser.eofTerm : 0, Pw
      }
      updateCachedToken(ww, Pw, Uw) {
        let Fw = this.stream.clipPos(Uw.pos);
        if (Pw.token(this.stream.reset(Fw, ww), Uw), ww.value > -1) {
          let {
            parser: Pw
          } = Uw.p;
          for (let Fw = 0; Fw < Pw.specialized.length; Fw++)
            if (Pw.specialized[Fw] == ww.value) {
              let Dw = Pw.specializers[Fw](this.stream.read(ww.start, ww.end), Uw);
              if (Dw >= 0 && Uw.p.parser.dialect.allows(Dw >> 1)) {
                0 == (1 & Dw) ? ww.value = Dw >> 1 : ww.extended = Dw >> 1;
                break
              }
            }
        } else ww.value = 0, ww.end = this.stream.clipPos(Fw + 1)
      }
      putAction(ww, Pw, Uw, Fw) {
        for (let Dw = 0; Dw < Fw; Dw += 3)
          if (this.actions[Dw] == ww) return Fw;
        return this.actions[Fw++] = ww, this.actions[Fw++] = Pw, this.actions[Fw++] = Uw, Fw
      }
      addActions(ww, Pw, Uw, Fw) {
        let {
          state: Dw
        } = ww, {
          parser: uw
        } = ww.p, {
          data: jw
        } = uw;
        for (let pw = 0; pw < 2; pw++)
          for (let ww = uw.stateSlot(Dw, pw ? 2 : 1);; ww += 3) {
            if (65535 == jw[ww]) {
              if (1 != jw[ww + 1]) {
                0 == Fw && 2 == jw[ww + 1] && (Fw = this.putAction(mw(jw, ww + 2), Pw, Uw, Fw));
                break
              }
              ww = mw(jw, ww + 2)
            }
            jw[ww] == Pw && (Fw = this.putAction(mw(jw, ww + 1), Pw, Uw, Fw))
          }
        return Fw
      }
    }
    class lw {
      constructor(ww, Pw, Uw, Fw) {
        this.parser = ww, this.input = Pw, this.Le = Fw, this.recovering = 0, this.nextStackID = 9812, this.minStackPos = 0, this.reused = [], this.stoppedAt = null, this.lastBigReductionStart = -1, this.lastBigReductionSize = 0, this.bigReductionCount = 0, this.stream = new tw(Pw, Fw), this.tokens = new Aw(ww, this.stream), this.topTerm = ww.top[1];
        let {
          from: uw
        } = Fw[0];
        this.stacks = [Dw.start(this, ww.top[0], uw)], this.fragments = Uw.length && this.stream.end - uw > 4 * ww.bufferLength ? new aw(Uw, ww.nodeSet) : null
      }
      get parsedPos() {
        return this.minStackPos
      }
      advance() {
        let ww, Pw, Uw = this.stacks,
          Fw = this.minStackPos,
          Dw = this.stacks = [];
        if (this.bigReductionCount > 300 && 1 == Uw.length) {
          let [ww] = Uw;
          for (; ww.forceReduce() && ww.stack.length && ww.stack[ww.stack.length - 2] >= this.lastBigReductionStart;);
          this.bigReductionCount = this.lastBigReductionSize = 0
        }
        for (let uw = 0; uw < Uw.length; uw++) {
          let jw = Uw[uw];
          for (;;) {
            if (this.tokens.mainToken = null, jw.pos > Fw) Dw.push(jw);
            else {
              if (this.advanceStack(jw, Dw, Uw)) continue;
              {
                ww || (ww = [], Pw = []), ww.push(jw);
                let Uw = this.tokens.getMainToken(jw);
                Pw.push(Uw.value, Uw.end)
              }
            }
            break
          }
        }
        if (!Dw.length) {
          let Pw = ww && function(ww) {
            let Pw = null;
            for (let Uw of ww) {
              let ww = Uw.p.stoppedAt;
              (Uw.pos == Uw.p.stream.end || null != ww && Uw.pos > ww) && Uw.p.parser.stateFlag(Uw.state, 2) && (!Pw || Pw.score < Uw.score) && (Pw = Uw)
            }
            return Pw
          }(ww);
          if (Pw) return Ww && console.log("Finish with " + this.stackID(Pw)), this.stackToTree(Pw);
          if (this.parser.strict) throw Ww && ww && console.log("Stuck with token " + (this.tokens.mainToken ? this.parser.getName(this.tokens.mainToken.value) : "none")), new SyntaxError("No parse at " + Fw);
          this.recovering || (this.recovering = 5)
        }
        if (this.recovering && ww) {
          let Uw = null != this.stoppedAt && ww[0].pos > this.stoppedAt ? ww[0] : this.runRecovery(ww, Pw, Dw);
          if (Uw) return Ww && console.log("Force-finish " + this.stackID(Uw)), this.stackToTree(Uw.forceAll())
        }
        if (this.recovering) {
          let ww = 1 == this.recovering ? 1 : 3 * this.recovering;
          if (Dw.length > ww)
            for (Dw.sort(((ww, Pw) => Pw.score - ww.score)); Dw.length > ww;) Dw.pop();
          Dw.some((ww => ww.reducePos > Fw)) && this.recovering--
        } else if (Dw.length > 1) {
          ww: for (let ww = 0; ww < Dw.length - 1; ww++) {
            let Pw = Dw[ww];
            for (let Uw = ww + 1; Uw < Dw.length; Uw++) {
              let Fw = Dw[Uw];
              if (Pw.sameState(Fw) || Pw.buffer.length > 500 && Fw.buffer.length > 500) {
                if (!((Pw.score - Fw.score || Pw.buffer.length - Fw.buffer.length) > 0)) {
                  Dw.splice(ww--, 1);
                  continue ww
                }
                Dw.splice(Uw--, 1)
              }
            }
          }
          Dw.length > 12 && (Dw.sort(((ww, Pw) => Pw.score - ww.score)), Dw.splice(12, Dw.length - 12))
        }
        this.minStackPos = Dw[0].pos;
        for (let uw = 1; uw < Dw.length; uw++) Dw[uw].pos < this.minStackPos && (this.minStackPos = Dw[uw].pos);
        return null
      }
      stopAt(ww) {
        if (null != this.stoppedAt && this.stoppedAt < ww) throw new RangeError("Can't move stoppedAt forward");
        this.stoppedAt = ww
      }
      advanceStack(ww, Pw, Uw) {
        let Dw = ww.pos,
          {
            parser: uw
          } = this,
          jw = Ww ? this.stackID(ww) + " -> " : "";
        if (null != this.stoppedAt && Dw > this.stoppedAt) return ww.forceReduce() ? ww : null;
        if (this.fragments) {
          let Pw = ww.curContext && ww.curContext.tracker.strict,
            Uw = Pw ? ww.curContext.hash : 0;
          for (let pw = this.fragments.nodeAt(Dw); pw;) {
            let Dw = this.parser.nodeSet.types[pw.type.id] == pw.type ? uw.getGoto(ww.state, pw.type.id) : -1;
            if (Dw > -1 && pw.length && (!Pw || (pw.prop(Fw.f.contextHash) || 0) == Uw)) return ww.useNode(pw, Dw), Ww && console.log(jw + this.stackID(ww) + ` (via reuse of ${uw.getName(pw.type.id)})`), !0;
            if (!(pw instanceof Fw.u) || 0 == pw.children.length || pw.positions[0] > 0) break;
            let ow = pw.children[0];
            if (!(ow instanceof Fw.u && 0 == pw.positions[0])) break;
            pw = ow
          }
        }
        let pw = uw.stateSlot(ww.state, 4);
        if (pw > 0) return ww.reduce(pw), Ww && console.log(jw + this.stackID(ww) + ` (via always-reduce ${uw.getName(65535&pw)})`), !0;
        if (ww.stack.length >= 8400)
          for (; ww.stack.length > 6e3 && ww.forceReduce(););
        let ow = this.tokens.getActions(ww);
        for (let Fw = 0; Fw < ow.length;) {
          let pw = ow[Fw++],
            Lw = ow[Fw++],
            Kw = ow[Fw++],
            tw = Fw == ow.length || !Uw,
            ew = tw ? ww : ww.split(),
            Qw = this.tokens.mainToken;
          if (ew.apply(pw, Lw, Qw ? Qw.start : ew.pos, Kw), Ww && console.log(jw + this.stackID(ew) + ` (via ${0==(65536&pw)?"shift":`reduce of ${uw.getName(65535&pw)}`} for ${uw.getName(Lw)} @ ${Dw}${ew==ww?"":", split"})`), tw) return !0;
          ew.pos > Dw ? Pw.push(ew) : Uw.push(ew)
        }
        return !1
      }
      advanceFully(ww, Pw) {
        let Uw = ww.pos;
        for (;;) {
          if (!this.advanceStack(ww, null, null)) return !1;
          if (ww.pos > Uw) return dw(ww, Pw), !0
        }
      }
      runRecovery(ww, Pw, Uw) {
        let Fw = null,
          Dw = !1;
        for (let uw = 0; uw < ww.length; uw++) {
          let jw = ww[uw],
            pw = Pw[uw << 1],
            ow = Pw[1 + (uw << 1)],
            Lw = Ww ? this.stackID(jw) + " -> " : "";
          if (jw.deadEnd) {
            if (Dw) continue;
            if (Dw = !0, jw.restart(), Ww && console.log(Lw + this.stackID(jw) + " (restarted)"), this.advanceFully(jw, Uw)) continue
          }
          let Kw = jw.split(),
            tw = Lw;
          for (let ww = 0; ww < 10 && Kw.forceReduce(); ww++) {
            if (Ww && console.log(tw + this.stackID(Kw) + " (via force-reduce)"), this.advanceFully(Kw, Uw)) break;
            Ww && (tw = this.stackID(Kw) + " -> ")
          }
          for (let ww of jw.recoverByInsert(pw)) Ww && console.log(Lw + this.stackID(ww) + " (via recover-insert)"), this.advanceFully(ww, Uw);
          this.stream.end > jw.pos ? (ow == jw.pos && (ow++, pw = 0), jw.recoverByDelete(pw, ow), Ww && console.log(Lw + this.stackID(jw) + ` (via recover-delete ${this.parser.getName(pw)})`), dw(jw, Uw)) : (!Fw || Fw.score < Kw.score) && (Fw = Kw)
        }
        return Fw
      }
      stackToTree(ww) {
        return ww.close(), Fw.u.build({
          buffer: pw.create(ww),
          nodeSet: this.parser.nodeSet,
          topID: this.topTerm,
          maxBufferLength: this.parser.bufferLength,
          reused: this.reused,
          start: this.Le[0].from,
          length: ww.pos - this.Le[0].from,
          minRepeatType: this.parser.minRepeatTerm
        })
      }
      stackID(ww) {
        let Pw = (nw || (nw = new WeakMap)).get(ww);
        return Pw || nw.set(ww, Pw = String.fromCodePoint(this.nextStackID++)), Pw + ww
      }
    }

    function dw(ww, Pw) {
      for (let Uw = 0; Uw < Pw.length; Uw++) {
        let Fw = Pw[Uw];
        if (Fw.pos == ww.pos && Fw.sameState(ww)) return void(Pw[Uw].score < ww.score && (Pw[Uw] = ww))
      }
      Pw.push(ww)
    }
    class Hw {
      constructor(ww, Pw, Uw) {
        this.source = ww, this.flags = Pw, this.disabled = Uw
      }
      allows(ww) {
        return !this.disabled || 0 == this.disabled[ww]
      }
    }
    const qw = ww => ww;
    class Mw extends Fw.p {
      constructor(ww) {
        if (super(), this.wrappers = [], 14 != ww.version) throw new RangeError(`Parser version (${ww.version}) doesn't match runtime version (14)`);
        let Pw = ww.nodeNames.split(" ");
        this.minRepeatTerm = Pw.length;
        for (let Fw = 0; Fw < ww.repeatNodeCount; Fw++) Pw.push("");
        let Uw = Object.keys(ww.topRules).map((Pw => ww.topRules[Pw][1])),
          Dw = [];
        for (let Fw = 0; Fw < Pw.length; Fw++) Dw.push([]);

        function uw(ww, Pw, Uw) {
          Dw[ww].push([Pw, Pw.deserialize(String(Uw))])
        }
        if (ww.nodeProps)
          for (let pw of ww.nodeProps) {
            let ww = pw[0];
            "string" == typeof ww && (ww = Fw.f[ww]);
            for (let Pw = 1; Pw < pw.length;) {
              let Uw = pw[Pw++];
              if (Uw >= 0) uw(Uw, ww, pw[Pw++]);
              else {
                let Fw = pw[Pw + -Uw];
                for (let Dw = -Uw; Dw > 0; Dw--) uw(pw[Pw++], ww, Fw);
                Pw++
              }
            }
          }
        this.nodeSet = new Fw.i(Pw.map(((Pw, uw) => Fw.j.define({
          name: uw >= this.minRepeatTerm ? void 0 : Pw,
          id: uw,
          props: Dw[uw],
          top: Uw.indexOf(uw) > -1,
          error: 0 == uw,
          skipped: ww.skippedNodes && ww.skippedNodes.indexOf(uw) > -1
        })))), ww.propSources && (this.nodeSet = this.nodeSet.extend(...ww.propSources)), this.strict = !1, this.bufferLength = Fw.b;
        let jw = ow(ww.tokenData);
        this.context = ww.context, this.specializerSpecs = ww.specialized || [], this.specialized = new Uint16Array(this.specializerSpecs.length);
        for (let Fw = 0; Fw < this.specializerSpecs.length; Fw++) this.specialized[Fw] = this.specializerSpecs[Fw].term;
        this.specializers = this.specializerSpecs.map(fw), this.states = ow(ww.states, Uint32Array), this.data = ow(ww.stateData), this.goto = ow(ww.goto), this.maxTerm = ww.maxTerm, this.tokenizers = ww.tokenizers.map((ww => "number" == typeof ww ? new ew(jw, ww) : ww)), this.topRules = ww.topRules, this.dialects = ww.dialects || {}, this.dynamicPrecedences = ww.dynamicPrecedences || null, this.tokenPrecTable = ww.tokenPrec, this.termNames = ww.termNames || null, this.maxNode = this.nodeSet.types.length - 1, this.dialect = this.parseDialect(), this.top = this.topRules[Object.keys(this.topRules)[0]]
      }
      createParse(ww, Pw, Uw) {
        let Fw = new lw(this, ww, Pw, Uw);
        for (let Dw of this.wrappers) Fw = Dw(Fw, ww, Pw, Uw);
        return Fw
      }
      getGoto(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Fw = this.goto;
        if (Pw >= Fw[0]) return -1;
        for (let Dw = Fw[Pw + 1];;) {
          let Pw = Fw[Dw++],
            uw = 1 & Pw,
            jw = Fw[Dw++];
          if (uw && Uw) return jw;
          for (let Uw = Dw + (Pw >> 1); Dw < Uw; Dw++)
            if (Fw[Dw] == ww) return jw;
          if (uw) return -1
        }
      }
      hasAction(ww, Pw) {
        let Uw = this.data;
        for (let Fw = 0; Fw < 2; Fw++)
          for (let Dw, uw = this.stateSlot(ww, Fw ? 2 : 1);; uw += 3) {
            if (65535 == (Dw = Uw[uw])) {
              if (1 != Uw[uw + 1]) {
                if (2 == Uw[uw + 1]) return mw(Uw, uw + 2);
                break
              }
              Dw = Uw[uw = mw(Uw, uw + 2)]
            }
            if (Dw == Pw || 0 == Dw) return mw(Uw, uw + 1)
          }
        return 0
      }
      stateSlot(ww, Pw) {
        return this.states[6 * ww + Pw]
      }
      stateFlag(ww, Pw) {
        return (this.stateSlot(ww, 0) & Pw) > 0
      }
      validAction(ww, Pw) {
        return !!this.allActions(ww, (ww => ww == Pw || null))
      }
      allActions(ww, Pw) {
        let Uw = this.stateSlot(ww, 4),
          Fw = Uw ? Pw(Uw) : void 0;
        for (let Dw = this.stateSlot(ww, 1); null == Fw; Dw += 3) {
          if (65535 == this.data[Dw]) {
            if (1 != this.data[Dw + 1]) break;
            Dw = mw(this.data, Dw + 2)
          }
          Fw = Pw(mw(this.data, Dw + 1))
        }
        return Fw
      }
      nextStates(ww) {
        let Pw = [];
        for (let Uw = this.stateSlot(ww, 1);; Uw += 3) {
          if (65535 == this.data[Uw]) {
            if (1 != this.data[Uw + 1]) break;
            Uw = mw(this.data, Uw + 2)
          }
          if (0 == (1 & this.data[Uw + 2])) {
            let ww = this.data[Uw + 1];
            Pw.some(((Pw, Uw) => 1 & Uw && Pw == ww)) || Pw.push(this.data[Uw], ww)
          }
        }
        return Pw
      }
      configure(ww) {
        let Pw = Object.assign(Object.create(Mw.prototype), this);
        if (ww.props && (Pw.nodeSet = this.nodeSet.extend(...ww.props)), ww.top) {
          let Uw = this.topRules[ww.top];
          if (!Uw) throw new RangeError(`Invalid top rule name ${ww.top}`);
          Pw.top = Uw
        }
        return ww.tokenizers && (Pw.tokenizers = this.tokenizers.map((Pw => {
          let Uw = ww.tokenizers.find((ww => ww.from == Pw));
          return Uw ? Uw.to : Pw
        }))), ww.specializers && (Pw.specializers = this.specializers.slice(), Pw.specializerSpecs = this.specializerSpecs.map(((Uw, Fw) => {
          let Dw = ww.specializers.find((ww => ww.from == Uw.external));
          if (!Dw) return Uw;
          let uw = Object.assign(Object.assign({}, Uw), {
            external: Dw.to
          });
          return Pw.specializers[Fw] = fw(uw), uw
        }))), ww.contextTracker && (Pw.context = ww.contextTracker), ww.dialect && (Pw.dialect = this.parseDialect(ww.dialect)), null != ww.strict && (Pw.strict = ww.strict), ww.wrap && (Pw.wrappers = Pw.wrappers.concat(ww.wrap)), null != ww.bufferLength && (Pw.bufferLength = ww.bufferLength), Pw
      }
      hasWrappers() {
        return this.wrappers.length > 0
      }
      getName(ww) {
        return this.termNames ? this.termNames[ww] : String(ww <= this.maxNode && this.nodeSet.types[ww].name || ww)
      }
      get eofTerm() {
        return this.maxNode + 1
      }
      get topNode() {
        return this.nodeSet.types[this.top[1]]
      }
      dynamicPrecedence(ww) {
        let Pw = this.dynamicPrecedences;
        return null == Pw ? 0 : Pw[ww] || 0
      }
      parseDialect(ww) {
        let Pw = Object.keys(this.dialects),
          Uw = Pw.map((() => !1));
        if (ww)
          for (let Dw of ww.split(" ")) {
            let ww = Pw.indexOf(Dw);
            ww >= 0 && (Uw[ww] = !0)
          }
        let Fw = null;
        for (let Dw = 0; Dw < Pw.length; Dw++)
          if (!Uw[Dw])
            for (let ww, Uw = this.dialects[Pw[Dw]]; 65535 != (ww = this.data[Uw++]);)(Fw || (Fw = new Uint8Array(this.maxTerm + 1)))[ww] = 1;
        return new Hw(ww, Uw, Fw)
      }
      static deserialize(ww) {
        return new Mw(ww)
      }
    }

    function mw(ww, Pw) {
      return ww[Pw] | ww[Pw + 1] << 16
    }

    function fw(ww) {
      if (ww.external) {
        let Pw = ww.extend ? 1 : 0;
        return (Uw, Fw) => ww.external(Uw, Fw) << 1 | Pw
      }
      return ww.get
    }
    var Bw = Uw(55420);
    const zw = [9, 10, 11, 12, 13, 32, 133, 160, 5760, 8192, 8193, 8194, 8195, 8196, 8197, 8198, 8199, 8200, 8201, 8202, 8232, 8233, 8239, 8287, 12288],
      Yw = new class {
        constructor(ww) {
          this.start = ww.start, this.shift = ww.shift || qw, this.reduce = ww.reduce || qw, this.reuse = ww.reuse || qw, this.hash = ww.hash || (() => 0), this.strict = !1 !== ww.strict
        }
      }({
        start: !1,
        shift: (ww, Pw) => 5 == Pw || 6 == Pw || 320 == Pw ? ww : 321 == Pw,
        strict: !1
      }),
      Sw = new hw(((ww, Pw) => {
        let {
          next: Uw
        } = ww;
        (125 == Uw || -1 == Uw || Pw.context) && ww.acceptToken(318)
      }), {
        contextual: !0,
        fallback: !0
      }),
      iw = new hw(((ww, Pw) => {
        let Uw, {
          next: Fw
        } = ww;
        zw.indexOf(Fw) > -1 || (47 != Fw || 47 != (Uw = ww.peek(1)) && 42 != Uw) && (125 == Fw || 59 == Fw || -1 == Fw || Pw.context || ww.acceptToken(316))
      }), {
        contextual: !0
      }),
      kw = new hw(((ww, Pw) => {
        91 != ww.next || Pw.context || ww.acceptToken(317)
      }), {
        contextual: !0
      }),
      xw = new hw(((ww, Pw) => {
        let {
          next: Uw
        } = ww;
        if (43 == Uw || 45 == Uw) {
          if (ww.advance(), Uw == ww.next) {
            ww.advance();
            let Uw = !Pw.context && Pw.canShift(1);
            ww.acceptToken(Uw ? 1 : 2)
          }
        } else 63 == Uw && 46 == ww.peek(1) && (ww.advance(), ww.advance(), (ww.next < 48 || ww.next > 57) && ww.acceptToken(3))
      }), {
        contextual: !0
      });

    function Gw(ww, Pw) {
      return ww >= 65 && ww <= 90 || ww >= 97 && ww <= 122 || 95 == ww || ww >= 192 || !Pw && ww >= 48 && ww <= 57
    }
    const vw = new hw(((ww, Pw) => {
        if (60 != ww.next || !Pw.dialectEnabled(0)) return;
        if (ww.advance(), 47 == ww.next) return;
        let Uw = 0;
        for (; zw.indexOf(ww.next) > -1;) ww.advance(), Uw++;
        if (Gw(ww.next, !0)) {
          for (ww.advance(), Uw++; Gw(ww.next, !1);) ww.advance(), Uw++;
          for (; zw.indexOf(ww.next) > -1;) ww.advance(), Uw++;
          if (44 == ww.next) return;
          for (let Pw = 0;; Pw++) {
            if (7 == Pw) {
              if (!Gw(ww.next, !0)) return;
              break
            }
            if (ww.next != "extends".charCodeAt(Pw)) break;
            ww.advance(), Uw++
          }
        }
        ww.acceptToken(4, -Uw)
      })),
      Cw = (0, Bw.g)({
        "get set async static": Bw.m.modifier,
        "for while do if else switch try catch finally return throw break continue default case defer": Bw.m.controlKeyword,
        "in of await yield void typeof delete instanceof as satisfies": Bw.m.operatorKeyword,
        "let var const using function class extends": Bw.m.definitionKeyword,
        "import export from": Bw.m.moduleKeyword,
        "with debugger new": Bw.m.keyword,
        TemplateString: Bw.m.special(Bw.m.string),
        super: Bw.m.atom,
        BooleanLiteral: Bw.m.bool,
        this: Bw.m.self,
        null: Bw.m.null,
        Star: Bw.m.modifier,
        VariableName: Bw.m.variableName,
        "CallExpression/VariableName TaggedTemplateExpression/VariableName": Bw.m.function(Bw.m.variableName),
        VariableDefinition: Bw.m.definition(Bw.m.variableName),
        Label: Bw.m.labelName,
        PropertyName: Bw.m.propertyName,
        PrivatePropertyName: Bw.m.special(Bw.m.propertyName),
        "CallExpression/MemberExpression/PropertyName": Bw.m.function(Bw.m.propertyName),
        "FunctionDeclaration/VariableDefinition": Bw.m.function(Bw.m.definition(Bw.m.variableName)),
        "ClassDeclaration/VariableDefinition": Bw.m.definition(Bw.m.className),
        "NewExpression/VariableName": Bw.m.className,
        PropertyDefinition: Bw.m.definition(Bw.m.propertyName),
        PrivatePropertyDefinition: Bw.m.definition(Bw.m.special(Bw.m.propertyName)),
        UpdateOp: Bw.m.updateOperator,
        "LineComment Hashbang": Bw.m.lineComment,
        BlockComment: Bw.m.blockComment,
        Number: Bw.m.number,
        String: Bw.m.string,
        Escape: Bw.m.escape,
        ArithOp: Bw.m.arithmeticOperator,
        LogicOp: Bw.m.logicOperator,
        BitOp: Bw.m.bitwiseOperator,
        CompareOp: Bw.m.compareOperator,
        RegExp: Bw.m.regexp,
        Equals: Bw.m.definitionOperator,
        Arrow: Bw.m.function(Bw.m.punctuation),
        ": Spread": Bw.m.punctuation,
        "( )": Bw.m.paren,
        "[ ]": Bw.m.squareBracket,
        "{ }": Bw.m.brace,
        "InterpolationStart InterpolationEnd": Bw.m.special(Bw.m.brace),
        ".": Bw.m.derefOperator,
        ", ;": Bw.m.separator,
        "@": Bw.m.meta,
        TypeName: Bw.m.typeName,
        TypeDefinition: Bw.m.definition(Bw.m.typeName),
        "type enum interface implements namespace module declare": Bw.m.definitionKeyword,
        "abstract global Privacy readonly override": Bw.m.modifier,
        "is keyof unique infer asserts": Bw.m.operatorKeyword,
        JSXAttributeValue: Bw.m.attributeValue,
        JSXText: Bw.m.content,
        "JSXStartTag JSXStartCloseTag JSXSelfCloseEndTag JSXEndTag": Bw.m.angleBracket,
        "JSXIdentifier JSXNameSpacedName": Bw.m.tagName,
        "JSXAttribute/JSXIdentifier JSXAttribute/JSXNameSpacedName": Bw.m.attributeName,
        "JSXBuiltin/JSXIdentifier": Bw.m.standard(Bw.m.tagName)
      }),
      yw = {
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
      Rw = {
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
      Ow = {
        __proto__: null,
        "<": 193
      },
      Tw = Mw.deserialize({
        version: 14,
        states: "$F|Q%TQlOOO%[QlOOO'_QpOOP(lO`OOO*zQ!0MxO'#CiO+RO#tO'#CjO+aO&jO'#CjO+oO#@ItO'#DaO.QQlO'#DgO.bQlO'#DrO%[QlO'#DzO0fQlO'#ESOOQ!0Lf'#E['#E[O1PQ`O'#EXOOQO'#Ep'#EpOOQO'#Il'#IlO1XQ`O'#GsO1dQ`O'#EoO1iQ`O'#EoO3hQ!0MxO'#JrO6[Q!0MxO'#JsO6uQ`O'#F]O6zQ,UO'#FtOOQ!0Lf'#Ff'#FfO7VO7dO'#FfO9XQMhO'#F|O9`Q`O'#F{OOQ!0Lf'#Js'#JsOOQ!0Lb'#Jr'#JrO9eQ`O'#GwOOQ['#K_'#K_O9pQ`O'#IYO9uQ!0LrO'#IZOOQ['#J`'#J`OOQ['#I_'#I_Q`QlOOQ`QlOOO9}Q!L^O'#DvO:UQlO'#EOO:]QlO'#EQO9kQ`O'#GsO:dQMhO'#CoO:rQ`O'#EnO:}Q`O'#EyO;hQMhO'#FeO;xQ`O'#GsOOQO'#K`'#K`O;}Q`O'#K`O<]Q`O'#G{O<]Q`O'#G|O<]Q`O'#HOO9kQ`O'#HRO=SQ`O'#HUO>kQ`O'#CeO>{Q`O'#HcO?TQ`O'#HiO?TQ`O'#HkO`QlO'#HmO?TQ`O'#HoO?TQ`O'#HrO?YQ`O'#HxO?_Q!0LsO'#IOO%[QlO'#IQO?jQ!0LsO'#ISO?uQ!0LsO'#IUO9uQ!0LrO'#IWO@QQ!0MxO'#CiOASQpO'#DlQOQ`OOO%[QlO'#EQOAjQ`O'#ETO:dQMhO'#EnOAuQ`O'#EnOBQQ!bO'#FeOOQ['#Cg'#CgOOQ!0Lb'#Dq'#DqOOQ!0Lb'#Jv'#JvO%[QlO'#JvOOQO'#Jy'#JyOOQO'#Ih'#IhOCQQpO'#EgOOQ!0Lb'#Ef'#EfOOQ!0Lb'#J}'#J}OC|Q!0MSO'#EgODWQpO'#EWOOQO'#Jx'#JxODlQpO'#JyOEyQpO'#EWODWQpO'#EgPFWO&2DjO'#CbPOOO)CD})CD}OOOO'#I`'#I`OFcO#tO,59UOOQ!0Lh,59U,59UOOOO'#Ia'#IaOFqO&jO,59UOGPQ!L^O'#DcOOOO'#Ic'#IcOGWO#@ItO,59{OOQ!0Lf,59{,59{OGfQlO'#IdOGyQ`O'#JtOIxQ!fO'#JtO+}QlO'#JtOJPQ`O,5:ROJgQ`O'#EpOJtQ`O'#KTOKPQ`O'#KSOKPQ`O'#KSOKXQ`O,5;^OK^Q`O'#KROOQ!0Ln,5:^,5:^OKeQlO,5:^OMcQ!0MxO,5:fONSQ`O,5:nONmQ!0LrO'#KQONtQ`O'#KPO9eQ`O'#KPO! YQ`O'#KPO! bQ`O,5;]O! gQ`O'#KPO!#lQ!fO'#JsOOQ!0Lh'#Ci'#CiO%[QlO'#ESO!$[Q!fO,5:sOOQS'#Jz'#JzOOQO-E<j-E<jO9kQ`O,5=_O!$rQ`O,5=_O!$wQlO,5;ZO!&zQMhO'#EkO!(eQ`O,5;ZO!(jQlO'#DyO!(tQpO,5;dO!(|QpO,5;dO%[QlO,5;dOOQ['#FT'#FTOOQ['#FV'#FVO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eOOQ['#FZ'#FZO!)[QlO,5;tOOQ!0Lf,5;y,5;yOOQ!0Lf,5;z,5;zOOQ!0Lf,5;|,5;|O%[QlO'#IpO!+_Q!0LrO,5<iO%[QlO,5;eO!&zQMhO,5;eO!+|QMhO,5;eO!-nQMhO'#E^O%[QlO,5;wOOQ!0Lf,5;{,5;{O!-uQ,UO'#FjO!.rQ,UO'#KXO!.^Q,UO'#KXO!.yQ,UO'#KXOOQO'#KX'#KXO!/_Q,UO,5<SOOOW,5<`,5<`O!/pQlO'#FvOOOW'#Io'#IoO7VO7dO,5<QO!/wQ,UO'#FxOOQ!0Lf,5<Q,5<QO!0hQ$IUO'#CyOOQ!0Lh'#C}'#C}O!0{O#@ItO'#DRO!1iQMjO,5<eO!1pQ`O,5<hO!3YQ(CWO'#GXO!3jQ`O'#GYO!3oQ`O'#GYO!5_Q(CWO'#G^O!6dQpO'#GbOOQO'#Gn'#GnO!,TQMhO'#GmOOQO'#Gp'#GpO!,TQMhO'#GoO!7VQ$IUO'#JlOOQ!0Lh'#Jl'#JlO!7aQ`O'#JkO!7oQ`O'#JjO!7wQ`O'#CuOOQ!0Lh'#C{'#C{O!8YQ`O'#C}OOQ!0Lh'#DV'#DVOOQ!0Lh'#DX'#DXO!8_Q`O,5<eO1SQ`O'#DZO!,TQMhO'#GPO!,TQMhO'#GRO!8gQ`O'#GTO!8lQ`O'#GUO!3oQ`O'#G[O!,TQMhO'#GaO<]Q`O'#JkO!8qQ`O'#EqO!9`Q`O,5<gOOQ!0Lb'#Cr'#CrO!9hQ`O'#ErO!:bQpO'#EsOOQ!0Lb'#KR'#KRO!:iQ!0LrO'#KaO9uQ!0LrO,5=cO`QlO,5>tOOQ['#Jh'#JhOOQ[,5>u,5>uOOQ[-E<]-E<]O!<hQ!0MxO,5:bO!:]QpO,5:`O!?RQ!0MxO,5:jO%[QlO,5:jO!AiQ!0MxO,5:lOOQO,5@z,5@zO!BYQMhO,5=_O!BhQ!0LrO'#JiO9`Q`O'#JiO!ByQ!0LrO,59ZO!CUQpO,59ZO!C^QMhO,59ZO:dQMhO,59ZO!CiQ`O,5;ZO!CqQ`O'#HbO!DVQ`O'#KdO%[QlO,5;}O!:]QpO,5<PO!D_Q`O,5=zO!DdQ`O,5=zO!DiQ`O,5=zO!DwQ`O,5=zO9uQ!0LrO,5=zO<]Q`O,5=jOOQO'#Cy'#CyO!EOQpO,5=gO!EWQMhO,5=hO!EcQ`O,5=jO!EhQ!bO,5=mO!EpQ`O'#K`O?YQ`O'#HWO9kQ`O'#HYO!EuQ`O'#HYO:dQMhO'#H[O!EzQ`O'#H[OOQ[,5=p,5=pO!FPQ`O'#H]O!FbQ`O'#CoO!FgQ`O,59PO!FqQ`O,59PO!HvQlO,59POOQ[,59P,59PO!IWQ!0LrO,59PO%[QlO,59PO!KcQlO'#HeOOQ['#Hf'#HfOOQ['#Hg'#HgO`QlO,5=}O!KyQ`O,5=}O`QlO,5>TO`QlO,5>VO!LOQ`O,5>XO`QlO,5>ZO!LTQ`O,5>^O!LYQlO,5>dOOQ[,5>j,5>jO%[QlO,5>jO9uQ!0LrO,5>lOOQ[,5>n,5>nO#!dQ`O,5>nOOQ[,5>p,5>pO#!dQ`O,5>pOOQ[,5>r,5>rO##QQpO'#D_O%[QlO'#JvO##sQpO'#JvO##}QpO'#DmO#$`QpO'#DmO#&qQlO'#DmO#&xQ`O'#JuO#'QQ`O,5:WO#'VQ`O'#EtO#'eQ`O'#KUO#'mQ`O,5;_O#'rQpO'#DmO#(PQpO'#EVOOQ!0Lf,5:o,5:oO%[QlO,5:oO#(WQ`O,5:oO?YQ`O,5;YO!CUQpO,5;YO!C^QMhO,5;YO:dQMhO,5;YO#(`Q`O,5@bO#(eQ07dO,5:sOOQO-E<f-E<fO#)kQ!0MSO,5;RODWQpO,5:rO#)uQpO,5:rODWQpO,5;RO!ByQ!0LrO,5:rOOQ!0Lb'#Ej'#EjOOQO,5;R,5;RO%[QlO,5;RO#*SQ!0LrO,5;RO#*_Q!0LrO,5;RO!CUQpO,5:rOOQO,5;X,5;XO#*mQ!0LrO,5;RPOOO'#I^'#I^P#+RO&2DjO,58|POOO,58|,58|OOOO-E<^-E<^OOQ!0Lh1G.p1G.pOOOO-E<_-E<_OOOO,59},59}O#+^Q!bO,59}OOOO-E<a-E<aOOQ!0Lf1G/g1G/gO#+cQ!fO,5?OO+}QlO,5?OOOQO,5?U,5?UO#+mQlO'#IdOOQO-E<b-E<bO#+zQ`O,5@`O#,SQ!fO,5@`O#,ZQ`O,5@nOOQ!0Lf1G/m1G/mO%[QlO,5@oO#,cQ`O'#IjOOQO-E<h-E<hO#,ZQ`O,5@nOOQ!0Lb1G0x1G0xOOQ!0Ln1G/x1G/xOOQ!0Ln1G0Y1G0YO%[QlO,5@lO#,wQ!0LrO,5@lO#-YQ!0LrO,5@lO#-aQ`O,5@kO9eQ`O,5@kO#-iQ`O,5@kO#-wQ`O'#ImO#-aQ`O,5@kOOQ!0Lb1G0w1G0wO!(tQpO,5:uO!)PQpO,5:uOOQS,5:w,5:wO#.iQdO,5:wO#.qQMhO1G2yO9kQ`O1G2yOOQ!0Lf1G0u1G0uO#/PQ!0MxO1G0uO#0UQ!0MvO,5;VOOQ!0Lh'#GW'#GWO#0rQ!0MzO'#JlO!$wQlO1G0uO#2}Q!fO'#JwO%[QlO'#JwO#3XQ`O,5:eOOQ!0Lh'#D_'#D_OOQ!0Lf1G1O1G1OO%[QlO1G1OOOQ!0Lf1G1f1G1fO#3^Q`O1G1OO#5rQ!0MxO1G1PO#5yQ!0MxO1G1PO#8aQ!0MxO1G1PO#8hQ!0MxO1G1PO#;OQ!0MxO1G1PO#=fQ!0MxO1G1PO#=mQ!0MxO1G1PO#=tQ!0MxO1G1PO#@[Q!0MxO1G1PO#@cQ!0MxO1G1PO#BpQ?MtO'#CiO#DkQ?MtO1G1`O#DrQ?MtO'#JsO#EVQ!0MxO,5?[OOQ!0Lb-E<n-E<nO#GdQ!0MxO1G1PO#HaQ!0MzO1G1POOQ!0Lf1G1P1G1PO#IdQMjO'#J|O#InQ`O,5:xO#IsQ!0MxO1G1cO#JgQ,UO,5<WO#JoQ,UO,5<XO#JwQ,UO'#FoO#K`Q`O'#FnOOQO'#KY'#KYOOQO'#In'#InO#KeQ,UO1G1nOOQ!0Lf1G1n1G1nOOOW1G1y1G1yO#KvQ?MtO'#JrO#LQQ`O,5<bO!)[QlO,5<bOOOW-E<m-E<mOOQ!0Lf1G1l1G1lO#LVQpO'#KXOOQ!0Lf,5<d,5<dO#L_QpO,5<dO#LdQMhO'#DTOOOO'#Ib'#IbO#LkO#@ItO,59mOOQ!0Lh,59m,59mO%[QlO1G2PO!8lQ`O'#IrO#LvQ`O,5<zOOQ!0Lh,5<w,5<wO!,TQMhO'#IuO#MdQMjO,5=XO!,TQMhO'#IwO#NVQMjO,5=ZO!&zQMhO,5=]OOQO1G2S1G2SO#NaQ!dO'#CrO#NtQ(CWO'#ErO$ |QpO'#GbO$!dQ!dO,5<sO$!kQ`O'#K[O9eQ`O'#K[O$!yQ`O,5<uO$#aQ!dO'#C{O!,TQMhO,5<tO$#kQ`O'#GZO$$PQ`O,5<tO$$UQ!dO'#GWO$$cQ!dO'#K]O$$mQ`O'#K]O!&zQMhO'#K]O$$rQ`O,5<xO$$wQlO'#JvO$%RQpO'#GcO#$`QpO'#GcO$%dQ`O'#GgO!3oQ`O'#GkO$%iQ!0LrO'#ItO$%tQpO,5<|OOQ!0Lp,5<|,5<|O$%{QpO'#GcO$&YQpO'#GdO$&kQpO'#GdO$&pQMjO,5=XO$'QQMjO,5=ZOOQ!0Lh,5=^,5=^O!,TQMhO,5@VO!,TQMhO,5@VO$'bQ`O'#IyO$'vQ`O,5@UO$(OQ`O,59aOOQ!0Lh,59i,59iO$(TQ`O,5@VO$)TQ$IYO,59uOOQ!0Lh'#Jp'#JpO$)vQMjO,5<kO$*iQMjO,5<mO@zQ`O,5<oOOQ!0Lh,5<p,5<pO$*sQ`O,5<vO$*xQMjO,5<{O$+YQ`O'#KPO!$wQlO1G2RO$+_Q`O1G2RO9eQ`O'#KSO9eQ`O'#EtO%[QlO'#EtO9eQ`O'#I{O$+dQ!0LrO,5@{OOQ[1G2}1G2}OOQ[1G4`1G4`OOQ!0Lf1G/|1G/|OOQ!0Lf1G/z1G/zO$-fQ!0MxO1G0UOOQ[1G2y1G2yO!&zQMhO1G2yO%[QlO1G2yO#.tQ`O1G2yO$/jQMhO'#EkOOQ!0Lb,5@T,5@TO$/wQ!0LrO,5@TOOQ[1G.u1G.uO!ByQ!0LrO1G.uO!CUQpO1G.uO!C^QMhO1G.uO$0YQ`O1G0uO$0_Q`O'#CiO$0jQ`O'#KeO$0rQ`O,5=|O$0wQ`O'#KeO$0|Q`O'#KeO$1[Q`O'#JRO$1jQ`O,5AOO$1rQ!fO1G1iOOQ!0Lf1G1k1G1kO9kQ`O1G3fO@zQ`O1G3fO$1yQ`O1G3fO$2OQ`O1G3fO!DiQ`O1G3fO9uQ!0LrO1G3fOOQ[1G3f1G3fO!EcQ`O1G3UO!&zQMhO1G3RO$2TQ`O1G3ROOQ[1G3S1G3SO!&zQMhO1G3SO$2YQ`O1G3SO$2bQpO'#HQOOQ[1G3U1G3UO!6_QpO'#I}O!EhQ!bO1G3XOOQ[1G3X1G3XOOQ[,5=r,5=rO$2jQMhO,5=tO9kQ`O,5=tO$%dQ`O,5=vO9`Q`O,5=vO!CUQpO,5=vO!C^QMhO,5=vO:dQMhO,5=vO$2xQ`O'#KcO$3TQ`O,5=wOOQ[1G.k1G.kO$3YQ!0LrO1G.kO@zQ`O1G.kO$3eQ`O1G.kO9uQ!0LrO1G.kO$5mQ!fO,5AQO$5zQ`O,5AQO9eQ`O,5AQO$6VQlO,5>PO$6^Q`O,5>POOQ[1G3i1G3iO`QlO1G3iOOQ[1G3o1G3oOOQ[1G3q1G3qO?TQ`O1G3sO$6cQlO1G3uO$:gQlO'#HtOOQ[1G3x1G3xO$:tQ`O'#HzO?YQ`O'#H|OOQ[1G4O1G4OO$:|QlO1G4OO9uQ!0LrO1G4UOOQ[1G4W1G4WOOQ!0Lb'#G_'#G_O9uQ!0LrO1G4YO9uQ!0LrO1G4[O$?TQ`O,5@bO!)[QlO,5;`O9eQ`O,5;`O?YQ`O,5:XO!)[QlO,5:XO!CUQpO,5:XO$?YQ?MtO,5:XOOQO,5;`,5;`O$?dQpO'#IeO$?zQ`O,5@aOOQ!0Lf1G/r1G/rO$@SQpO'#IkO$@^Q`O,5@pOOQ!0Lb1G0y1G0yO#$`QpO,5:XOOQO'#Ig'#IgO$@fQpO,5:qOOQ!0Ln,5:q,5:qO#(ZQ`O1G0ZOOQ!0Lf1G0Z1G0ZO%[QlO1G0ZOOQ!0Lf1G0t1G0tO?YQ`O1G0tO!CUQpO1G0tO!C^QMhO1G0tOOQ!0Lb1G5|1G5|O!ByQ!0LrO1G0^OOQO1G0m1G0mO%[QlO1G0mO$@mQ!0LrO1G0mO$@xQ!0LrO1G0mO!CUQpO1G0^ODWQpO1G0^O$AWQ!0LrO1G0mOOQO1G0^1G0^O$AlQ!0MxO1G0mPOOO-E<[-E<[POOO1G.h1G.hOOOO1G/i1G/iO$AvQ!bO,5<iO$BOQ!fO1G4jOOQO1G4p1G4pO%[QlO,5?OO$BYQ`O1G5zO$BbQ`O1G6YO$BjQ!fO1G6ZO9eQ`O,5?UO$BtQ!0MxO1G6WO%[QlO1G6WO$CUQ!0LrO1G6WO$CgQ`O1G6VO$CgQ`O1G6VO9eQ`O1G6VO$CoQ`O,5?XO9eQ`O,5?XOOQO,5?X,5?XO$DTQ`O,5?XO$+YQ`O,5?XOOQO-E<k-E<kOOQS1G0a1G0aOOQS1G0c1G0cO#.lQ`O1G0cOOQ[7+(e7+(eO!&zQMhO7+(eO%[QlO7+(eO$DcQ`O7+(eO$DnQMhO7+(eO$D|Q!0MzO,5=XO$GXQ!0MzO,5=ZO$IdQ!0MzO,5=XO$KuQ!0MzO,5=ZO$NWQ!0MzO,59uO%!]Q!0MzO,5<kO%$hQ!0MzO,5<mO%&sQ!0MzO,5<{OOQ!0Lf7+&a7+&aO%)UQ!0MxO7+&aO%)xQlO'#IfO%*VQ`O,5@cO%*_Q!fO,5@cOOQ!0Lf1G0P1G0PO%*iQ`O7+&jOOQ!0Lf7+&j7+&jO%*nQ?MtO,5:fO%[QlO7+&zO%*xQ?MtO,5:bO%+VQ?MtO,5:jO%+aQ?MtO,5:lO%+kQMhO'#IiO%+uQ`O,5@hOOQ!0Lh1G0d1G0dOOQO1G1r1G1rOOQO1G1s1G1sO%+}Q!jO,5<ZO!)[QlO,5<YOOQO-E<l-E<lOOQ!0Lf7+'Y7+'YOOOW7+'e7+'eOOOW1G1|1G1|O%,YQ`O1G1|OOQ!0Lf1G2O1G2OOOOO,59o,59oO%,_Q!dO,59oOOOO-E<`-E<`OOQ!0Lh1G/X1G/XO%,fQ!0MxO7+'kOOQ!0Lh,5?^,5?^O%-YQMhO1G2fP%-aQ`O'#IrPOQ!0Lh-E<p-E<pO%-}QMjO,5?aOOQ!0Lh-E<s-E<sO%.pQMjO,5?cOOQ!0Lh-E<u-E<uO%.zQ!dO1G2wO%/RQ!dO'#CrO%/iQMhO'#KSO$$wQlO'#JvOOQ!0Lh1G2_1G2_O%/sQ`O'#IqO%0[Q`O,5@vO%0[Q`O,5@vO%0dQ`O,5@vO%0oQ`O,5@vOOQO1G2a1G2aO%0}QMjO1G2`O$+YQ`O'#K[O!,TQMhO1G2`O%1_Q(CWO'#IsO%1lQ`O,5@wO!&zQMhO,5@wO%1tQ!dO,5@wOOQ!0Lh1G2d1G2dO%4UQ!fO'#CiO%4`Q`O,5=POOQ!0Lb,5<},5<}O%4hQpO,5<}OOQ!0Lb,5=O,5=OOCwQ`O,5<}O%4sQpO,5<}OOQ!0Lb,5=R,5=RO$+YQ`O,5=VOOQO,5?`,5?`OOQO-E<r-E<rOOQ!0Lp1G2h1G2hO#$`QpO,5<}O$$wQlO,5=PO%5RQ`O,5=OO%5^QpO,5=OO!,TQMhO'#IuO%6WQMjO1G2sO!,TQMhO'#IwO%6yQMjO1G2uO%7TQMjO1G5qO%7_QMjO1G5qOOQO,5?e,5?eOOQO-E<w-E<wOOQO1G.{1G.{O!,TQMhO1G5qO!,TQMhO1G5qO!:]QpO,59wO%[QlO,59wOOQ!0Lh,5<j,5<jO%7lQ`O1G2ZO!,TQMhO1G2bO%7qQ!0MxO7+'mOOQ!0Lf7+'m7+'mO!$wQlO7+'mO%8eQ`O,5;`OOQ!0Lb,5?g,5?gOOQ!0Lb-E<y-E<yO%8jQ!dO'#K^O#(ZQ`O7+(eO4UQ!fO7+(eO$DfQ`O7+(eO%8tQ!0MvO'#CiO%9XQ!0MvO,5=SO%9lQ`O,5=SO%9tQ`O,5=SOOQ!0Lb1G5o1G5oOOQ[7+$a7+$aO!ByQ!0LrO7+$aO!CUQpO7+$aO!$wQlO7+&aO%9yQ`O'#JQO%:bQ`O,5APOOQO1G3h1G3hO9kQ`O,5APO%:bQ`O,5APO%:jQ`O,5APOOQO,5?m,5?mOOQO-E=P-E=POOQ!0Lf7+'T7+'TO%:oQ`O7+)QO9uQ!0LrO7+)QO9kQ`O7+)QO@zQ`O7+)QO%:tQ`O7+)QOOQ[7+)Q7+)QOOQ[7+(p7+(pO%:yQ!0MvO7+(mO!&zQMhO7+(mO!E^Q`O7+(nOOQ[7+(n7+(nO!&zQMhO7+(nO%;TQ`O'#KbO%;`Q`O,5=lOOQO,5?i,5?iOOQO-E<{-E<{OOQ[7+(s7+(sO%<rQpO'#HZOOQ[1G3`1G3`O!&zQMhO1G3`O%[QlO1G3`O%<yQ`O1G3`O%=UQMhO1G3`O9uQ!0LrO1G3bO$%dQ`O1G3bO9`Q`O1G3bO!CUQpO1G3bO!C^QMhO1G3bO%=dQ`O'#JPO%=xQ`O,5@}O%>QQpO,5@}OOQ!0Lb1G3c1G3cOOQ[7+$V7+$VO@zQ`O7+$VO9uQ!0LrO7+$VO%>]Q`O7+$VO%[QlO1G6lO%[QlO1G6mO%>bQ!0LrO1G6lO%>lQlO1G3kO%>sQ`O1G3kO%>xQlO1G3kOOQ[7+)T7+)TO9uQ!0LrO7+)_O`QlO7+)aOOQ['#Kh'#KhOOQ['#JS'#JSO%?PQlO,5>`OOQ[,5>`,5>`O%[QlO'#HuO%?^Q`O'#HwOOQ[,5>f,5>fO9eQ`O,5>fOOQ[,5>h,5>hOOQ[7+)j7+)jOOQ[7+)p7+)pOOQ[7+)t7+)tOOQ[7+)v7+)vO%?cQpO1G5|O%?}Q?MtO1G0zO%@XQ`O1G0zOOQO1G/s1G/sO%@dQ?MtO1G/sO?YQ`O1G/sO!)[QlO'#DmOOQO,5?P,5?POOQO-E<c-E<cOOQO,5?V,5?VOOQO-E<i-E<iO!CUQpO1G/sOOQO-E<e-E<eOOQ!0Ln1G0]1G0]OOQ!0Lf7+%u7+%uO#(ZQ`O7+%uOOQ!0Lf7+&`7+&`O?YQ`O7+&`O!CUQpO7+&`OOQO7+%x7+%xO$AlQ!0MxO7+&XOOQO7+&X7+&XO%[QlO7+&XO%@nQ!0LrO7+&XO!ByQ!0LrO7+%xO!CUQpO7+%xO%@yQ!0LrO7+&XO%AXQ!0MxO7++rO%[QlO7++rO%AiQ`O7++qO%AiQ`O7++qOOQO1G4s1G4sO9eQ`O1G4sO%AqQ`O1G4sOOQS7+%}7+%}O#(ZQ`O<<LPO4UQ!fO<<LPO%BPQ`O<<LPOOQ[<<LP<<LPO!&zQMhO<<LPO%[QlO<<LPO%BXQ`O<<LPO%BdQ!0MzO,5?aO%DoQ!0MzO,5?cO%FzQ!0MzO1G2`O%I]Q!0MzO1G2sO%KhQ!0MzO1G2uO%MsQ!fO,5?QO%[QlO,5?QOOQO-E<d-E<dO%M}Q`O1G5}OOQ!0Lf<<JU<<JUO%NVQ?MtO1G0uO&!^Q?MtO1G1PO&!eQ?MtO1G1PO&$fQ?MtO1G1PO&$mQ?MtO1G1PO&&nQ?MtO1G1PO&(oQ?MtO1G1PO&(vQ?MtO1G1PO&(}Q?MtO1G1PO&+OQ?MtO1G1PO&+VQ?MtO1G1PO&+^Q!0MxO<<JfO&-UQ?MtO1G1PO&.RQ?MvO1G1PO&/UQ?MvO'#JlO&1[Q?MtO1G1cO&1iQ?MtO1G0UO&1sQMjO,5?TOOQO-E<g-E<gO!)[QlO'#FqOOQO'#KZ'#KZOOQO1G1u1G1uO&1}Q`O1G1tO&2SQ?MtO,5?[OOOW7+'h7+'hOOOO1G/Z1G/ZO&2^Q!dO1G4xOOQ!0Lh7+(Q7+(QP!&zQMhO,5?^O!,TQMhO7+(cO&2eQ`O,5?]O9eQ`O,5?]O$+YQ`O,5?]OOQO-E<o-E<oO&2sQ`O1G6bO&2sQ`O1G6bO&2{Q`O1G6bO&3WQMjO7+'zO&3hQ!dO,5?_O&3rQ`O,5?_O!&zQMhO,5?_OOQO-E<q-E<qO&3wQ!dO1G6cO&4RQ`O1G6cO&4ZQ`O1G2kO!&zQMhO1G2kOOQ!0Lb1G2i1G2iOOQ!0Lb1G2j1G2jO%4hQpO1G2iO!CUQpO1G2iOCwQ`O1G2iOOQ!0Lb1G2q1G2qO&4`QpO1G2iO&4nQ`O1G2kO$+YQ`O1G2jOCwQ`O1G2jO$$wQlO1G2kO&4vQ`O1G2jO&5jQMjO,5?aOOQ!0Lh-E<t-E<tO&6]QMjO,5?cOOQ!0Lh-E<v-E<vO!,TQMhO7++]O&6gQMjO7++]O&6qQMjO7++]OOQ!0Lh1G/c1G/cO&7OQ`O1G/cOOQ!0Lh7+'u7+'uO&7TQMjO7+'|O&7eQ!0MxO<<KXOOQ!0Lf<<KX<<KXO&8XQ`O1G0zO!&zQMhO'#IzO&8^Q`O,5@xO&:`Q!fO<<LPO!&zQMhO1G2nO&:gQ!0LrO1G2nOOQ[<<G{<<G{O!ByQ!0LrO<<G{O&:xQ!0MxO<<I{OOQ!0Lf<<I{<<I{OOQO,5?l,5?lO&;lQ`O,5?lO&;qQ`O,5?lOOQO-E=O-E=OO&<PQ`O1G6kO&<PQ`O1G6kO9kQ`O1G6kO@zQ`O<<LlOOQ[<<Ll<<LlO&<XQ`O<<LlO9uQ!0LrO<<LlO9kQ`O<<LlOOQ[<<LX<<LXO%:yQ!0MvO<<LXOOQ[<<LY<<LYO!E^Q`O<<LYO&<^QpO'#I|O&<iQ`O,5@|O!)[QlO,5@|OOQ[1G3W1G3WOOQO'#JO'#JOO9uQ!0LrO'#JOO&<qQpO,5=uOOQ[,5=u,5=uO&<xQpO'#EgO&=PQpO'#GeO&=UQ`O7+(zO&=ZQ`O7+(zOOQ[7+(z7+(zO!&zQMhO7+(zO%[QlO7+(zO&=cQ`O7+(zOOQ[7+(|7+(|O9uQ!0LrO7+(|O$%dQ`O7+(|O9`Q`O7+(|O!CUQpO7+(|O&=nQ`O,5?kOOQO-E<}-E<}OOQO'#H^'#H^O&=yQ`O1G6iO9uQ!0LrO<<GqOOQ[<<Gq<<GqO@zQ`O<<GqO&>RQ`O7+,WO&>WQ`O7+,XO%[QlO7+,WO%[QlO7+,XOOQ[7+)V7+)VO&>]Q`O7+)VO&>bQlO7+)VO&>iQ`O7+)VOOQ[<<Ly<<LyOOQ[<<L{<<L{OOQ[-E=Q-E=QOOQ[1G3z1G3zO&>nQ`O,5>aOOQ[,5>c,5>cO&>sQ`O1G4QO9eQ`O7+&fO!)[QlO7+&fOOQO7+%_7+%_O&>xQ?MtO1G6ZO?YQ`O7+%_OOQ!0Lf<<Ia<<IaOOQ!0Lf<<Iz<<IzO?YQ`O<<IzOOQO<<Is<<IsO$AlQ!0MxO<<IsO%[QlO<<IsOOQO<<Id<<IdO!ByQ!0LrO<<IdO&?SQ!0LrO<<IsO&?_Q!0MxO<= ^O&?oQ`O<= ]OOQO7+*_7+*_O9eQ`O7+*_OOQ[ANAkANAkO&?wQ!fOANAkO!&zQMhOANAkO#(ZQ`OANAkO4UQ!fOANAkO&@OQ`OANAkO%[QlOANAkO&@WQ!0MzO7+'zO&BiQ!0MzO,5?aO&DtQ!0MzO,5?cO&GPQ!0MzO7+'|O&IbQ!fO1G4lO&IlQ?MtO7+&aO&KpQ?MvO,5=XO&MwQ?MvO,5=ZO&NXQ?MvO,5=XO&NiQ?MvO,5=ZO&NyQ?MvO,59uO'#PQ?MvO,5<kO'%SQ?MvO,5<mO''hQ?MvO,5<{O')^Q?MtO7+'kO')kQ?MtO7+'mO')xQ`O,5<]OOQO7+'`7+'`OOQ!0Lh7+*d7+*dO')}QMjO<<K}OOQO1G4w1G4wO'*UQ`O1G4wO'*aQ`O1G4wO'*oQ`O7++|O'*oQ`O7++|O!&zQMhO1G4yO'*wQ!dO1G4yO'+RQ`O7++}O'+ZQ`O7+(VO'+fQ!dO7+(VOOQ!0Lb7+(T7+(TOOQ!0Lb7+(U7+(UO!CUQpO7+(TOCwQ`O7+(TO'+pQ`O7+(VO!&zQMhO7+(VO$+YQ`O7+(UO'+uQ`O7+(VOCwQ`O7+(UO'+}QMjO<<NwO!,TQMhO<<NwOOQ!0Lh7+$}7+$}O',XQ!dO,5?fOOQO-E<x-E<xO',cQ!0MvO7+(YO!&zQMhO7+(YOOQ[AN=gAN=gO9kQ`O1G5WOOQO1G5W1G5WO',sQ`O1G5WO',xQ`O7+,VO',xQ`O7+,VO9uQ!0LrOANBWO@zQ`OANBWOOQ[ANBWANBWO'-QQ`OANBWOOQ[ANAsANAsOOQ[ANAtANAtO'-VQ`O,5?hOOQO-E<z-E<zO'-bQ?MtO1G6hOOQO,5?j,5?jOOQO-E<|-E<|OOQ[1G3a1G3aO'-lQ`O,5=POOQ[<<Lf<<LfO!&zQMhO<<LfO&=UQ`O<<LfO'-qQ`O<<LfO%[QlO<<LfOOQ[<<Lh<<LhO9uQ!0LrO<<LhO$%dQ`O<<LhO9`Q`O<<LhO'-yQpO1G5VO'.UQ`O7+,TOOQ[AN=]AN=]O9uQ!0LrOAN=]OOQ[<= r<= rOOQ[<= s<= sO'.^Q`O<= rO'.cQ`O<= sOOQ[<<Lq<<LqO'.hQ`O<<LqO'.mQlO<<LqOOQ[1G3{1G3{O?YQ`O7+)lO'.tQ`O<<JQO'/PQ?MtO<<JQOOQO<<Hy<<HyOOQ!0LfAN?fAN?fOOQOAN?_AN?_O$AlQ!0MxOAN?_OOQOAN?OAN?OO%[QlOAN?_OOQO<<My<<MyOOQ[G27VG27VO!&zQMhOG27VO#(ZQ`OG27VO'/ZQ!fOG27VO4UQ!fOG27VO'/bQ`OG27VO'/jQ?MtO<<JfO'/wQ?MvO1G2`O'1mQ?MvO,5?aO'3pQ?MvO,5?cO'5sQ?MvO1G2sO'7vQ?MvO1G2uO'9yQ?MtO<<KXO':WQ?MtO<<I{OOQO1G1w1G1wO!,TQMhOANAiOOQO7+*c7+*cO':eQ`O7+*cO':pQ`O<= hO':xQ!dO7+*eOOQ!0Lb<<Kq<<KqO$+YQ`O<<KqOCwQ`O<<KqO';SQ`O<<KqO!&zQMhO<<KqOOQ!0Lb<<Ko<<KoO!CUQpO<<KoO';_Q!dO<<KqOOQ!0Lb<<Kp<<KpO';iQ`O<<KqO!&zQMhO<<KqO$+YQ`O<<KpO';nQMjOANDcO';xQ!0MvO<<KtOOQO7+*r7+*rO9kQ`O7+*rO'<YQ`O<= qOOQ[G27rG27rO9uQ!0LrOG27rO@zQ`OG27rO!)[QlO1G5SO'<bQ`O7+,SO'<jQ`O1G2kO&=UQ`OANBQOOQ[ANBQANBQO!&zQMhOANBQO'<oQ`OANBQOOQ[ANBSANBSO9uQ!0LrOANBSO$%dQ`OANBSOOQO'#H_'#H_OOQO7+*q7+*qOOQ[G22wG22wOOQ[ANE^ANE^OOQ[ANE_ANE_OOQ[ANB]ANB]O'<wQ`OANB]OOQ[<<MW<<MWO!)[QlOAN?lOOQOG24yG24yO$AlQ!0MxOG24yO#(ZQ`OLD,qOOQ[LD,qLD,qO!&zQMhOLD,qO'<|Q!fOLD,qO'=TQ?MvO7+'zO'>yQ?MvO,5?aO'@|Q?MvO,5?cO'CPQ?MvO7+'|O'DuQMjOG27TOOQO<<M}<<M}OOQ!0LbANA]ANA]O$+YQ`OANA]OCwQ`OANA]O'EVQ!dOANA]OOQ!0LbANAZANAZO'E^Q`OANA]O!&zQMhOANA]O'EiQ!dOANA]OOQ!0LbANA[ANA[OOQO<<N^<<N^OOQ[LD-^LD-^O9uQ!0LrOLD-^O'EsQ?MtO7+*nOOQO'#Gf'#GfOOQ[G27lG27lO&=UQ`OG27lO!&zQMhOG27lOOQ[G27nG27nO9uQ!0LrOG27nOOQ[G27wG27wO'E}Q?MtOG25WOOQOLD*eLD*eOOQ[!$(!]!$(!]O#(ZQ`O!$(!]O!&zQMhO!$(!]O'FXQ!0MzOG27TOOQ!0LbG26wG26wO$+YQ`OG26wO'HjQ`OG26wOCwQ`OG26wO'HuQ!dOG26wO!&zQMhOG26wOOQ[!$(!x!$(!xOOQ[LD-WLD-WO&=UQ`OLD-WOOQ[LD-YLD-YOOQ[!)9Ew!)9EwO#(ZQ`O!)9EwOOQ!0LbLD,cLD,cO$+YQ`OLD,cOCwQ`OLD,cO'H|Q`OLD,cO'IXQ!dOLD,cOOQ[!$(!r!$(!rOOQ[!.K;c!.K;cO'I`Q?MvOG27TOOQ!0Lb!$( }!$( }O$+YQ`O!$( }OCwQ`O!$( }O'KUQ`O!$( }OOQ!0Lb!)9Ei!)9EiO$+YQ`O!)9EiOCwQ`O!)9EiOOQ!0Lb!.K;T!.K;TO$+YQ`O!.K;TOOQ!0Lb!4/0o!4/0oO!)[QlO'#DzO1PQ`O'#EXO'KaQ!fO'#JrO'KhQ!L^O'#DvO'KoQlO'#EOO'KvQ!fO'#CiO'N^Q!fO'#CiO!)[QlO'#EQO'NnQlO,5;ZO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO'#IpO(!qQ`O,5<iO!)[QlO,5;eO(!yQMhO,5;eO($dQMhO,5;eO!)[QlO,5;wO!&zQMhO'#GmO(!yQMhO'#GmO!&zQMhO'#GoO(!yQMhO'#GoO1SQ`O'#DZO1SQ`O'#DZO!&zQMhO'#GPO(!yQMhO'#GPO!&zQMhO'#GRO(!yQMhO'#GRO!&zQMhO'#GaO(!yQMhO'#GaO!)[QlO,5:jO($kQpO'#D_O($uQpO'#JvO!)[QlO,5@oO'NnQlO1G0uO(%PQ?MtO'#CiO!)[QlO1G2PO!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO(%ZQ!dO'#CrO!&zQMhO,5<tO(!yQMhO,5<tO'NnQlO1G2RO!)[QlO7+&zO!&zQMhO1G2`O(!yQMhO1G2`O!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO!&zQMhO1G2bO(!yQMhO1G2bO'NnQlO7+'mO'NnQlO7+&aO!&zQMhOANAiO(!yQMhOANAiO(%nQ`O'#EoO(%sQ`O'#EoO(%{Q`O'#F]O(&QQ`O'#EyO(&VQ`O'#KTO(&bQ`O'#KRO(&mQ`O,5;ZO(&rQMjO,5<eO(&yQ`O'#GYO('OQ`O'#GYO('TQ`O,5<eO(']Q`O,5<gO('eQ`O,5;ZO('mQ?MtO1G1`O('tQ`O,5<tO('yQ`O,5<tO((OQ`O,5<vO((TQ`O,5<vO((YQ`O1G2RO((_Q`O1G0uO((dQMjO<<K}O((kQMjO<<K}O((rQMhO'#F|O9`Q`O'#F{OAuQ`O'#EnO!)[QlO,5;tO!3oQ`O'#GYO!3oQ`O'#GYO!3oQ`O'#G[O!3oQ`O'#G[O!,TQMhO7+(cO!,TQMhO7+(cO%.zQ!dO1G2wO%.zQ!dO1G2wO!&zQMhO,5=]O!&zQMhO,5=]",
        stateData: "()x~O'|OS'}OSTOS(ORQ~OPYOQYOSfOY!VOaqOdzOeyOl!POpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!uwO!xxO!|]O$W|O$niO%h}O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO&W!WO&^!XO&`!YO&b!ZO&d![O&g!]O&m!^O&s!_O&u!`O&w!aO&y!bO&{!cO(TSO(VTO(YUO(aVO(o[O~OWtO~P`OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa!wOs!nO!S!oO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!xO#W!pO#X!pO#[!zO#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O(O!{O~OP]XR]X[]Xa]Xj]Xr]X!Q]X!S]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X'z]X(a]X(r]X(y]X(z]X~O!g%RX~P(qO_!}O(V#PO(W!}O(X#PO~O_#QO(X#PO(Y#PO(Z#QO~Ox#SO!U#TO(b#TO(c#VO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T<ZO(VTO(YUO(aVO(o[O~O![#ZO!]#WO!Y(hP!Y(vP~P+}O!^#cO~P`OPYOQYOSfOd!jOe!iOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(VTO(YUO(aVO(o[O~Op#mO![#iO!|]O#i#lO#j#iO(T<[O!k(sP~P.iO!l#oO(T#nO~O!x#sO!|]O%h#tO~O#k#uO~O!g#vO#k#uO~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!]$_O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa(fX'z(fX'w(fX!k(fX!Y(fX!_(fX%i(fX!g(fX~P1qO#S$dO#`$eO$Q$eOP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX!_(gX%i(gX~Oa(gX'z(gX'w(gX!Y(gX!k(gXv(gX!g(gX~P4UO#`$eO~O$]$hO$_$gO$f$mO~OSfO!_$nO$i$oO$k$qO~Oh%VOj%dOk%dOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T$sO(VTO(YUO(a$uO(y$}O(z%POg(^P~Ol%[O~P7eO!l%eO~O!S%hO!_%iO(T%gO~O!g%mO~Oa%nO'z%nO~O!Q%rO~P%[O(U!lO~P%[O%n%vO~P%[Oh%VO!l%eO(T%gO(U!lO~Oe%}O!l%eO(T%gO~Oj$RO~O!_&PO(T%gO(U!lO(VTO(YUO`)WP~O!Q&SO!l&RO%j&VO&T&WO~P;SO!x#sO~O%s&YO!S)SX!_)SX(T)SX~O(T&ZO~Ol!PO!u&`O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO~Od&eOe&dO!x&bO%h&cO%{&aO~P<bOd&hOeyOl!PO!_&gO!u&`O!xxO!|]O%h}O%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO~Ob&kO#`&nO%j&iO(U!lO~P=gO!l&oO!u&sO~O!l#oO~O!_XO~Oa%nO'x&{O'z%nO~Oa%nO'x'OO'z%nO~Oa%nO'x'QO'z%nO~O'w]X!Y]Xv]X!k]X&[]X!_]X%i]X!g]X~P(qO!b'_O!c'WO!d'WO(U!lO(VTO(YUO~Os'UO!S'TO!['XO(e'SO!^(iP!^(xP~P@nOn'bO!_'`O(T%gO~Oe'gO!l%eO(T%gO~O!Q&SO!l&RO~Os!nO!S!oO!|<VO#T!pO#U!pO#W!pO#X!pO(U!lO(VTO(YUO(e!mO(o!sO~O!b'mO!c'lO!d'lO#V!pO#['nO#]'nO~PBYOa%nOh%VO!g#vO!l%eO'z%nO(r'pO~O!p'tO#`'rO~PChOs!nO!S!oO(VTO(YUO(e!mO(o!sO~O!_XOs(mX!S(mX!b(mX!c(mX!d(mX!|(mX#T(mX#U(mX#V(mX#W(mX#X(mX#[(mX#](mX(U(mX(V(mX(Y(mX(e(mX(o(mX~O!c'lO!d'lO(U!lO~PDWO(P'xO(Q'xO(R'zO~O_!}O(V'|O(W!}O(X'|O~O_#QO(X'|O(Y'|O(Z#QO~Ov(OO~P%[Ox#SO!U#TO(b#TO(c(RO~O![(TO!Y'WX!Y'^X!]'WX!]'^X~P+}O!](VO!Y(hX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!](VO!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~O!Y(hX~PHRO!Y([O~O!Y(uX!](uX!g(uX!k(uX(r(uX~O#`(uX#k#dX!^(uX~PJUO#`(]O!Y(wX!](wX~O!](^O!Y(vX~O!Y(aO~O#`$eO~PJUO!^(bO~P`OR#zO!Q#yO!S#{O!l#xO(aVOP!na[!naj!nar!na!]!na!p!na#R!na#n!na#o!na#p!na#q!na#r!na#s!na#t!na#u!na#v!na#x!na#z!na#{!na(r!na(y!na(z!na~Oa!na'z!na'w!na!Y!na!k!nav!na!_!na%i!na!g!na~PKlO!k(cO~O!g#vO#`(dO(r'pO!](tXa(tX'z(tX~O!k(tX~PNXO!S%hO!_%iO!|]O#i(iO#j(hO(T%gO~O!](jO!k(sX~O!k(lO~O!S%hO!_%iO#j(hO(T%gO~OP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~O!g#vO!k(gX~P! uOR(nO!Q(mO!l#xO#S$dO!|!{a!S!{a~O!x!{a%h!{a!_!{a#i!{a#j!{a(T!{a~P!#vO!x(rO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~O#k(xO~O![(zO!k(kP~P%[O(e(|O(o[O~O!S)OO!l#xO(e(|O(o[O~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]$_Oa$qa'z$qa'w$qa!k$qa!Y$qa!_$qa%i$qa!g$qa~Ol)dO~P!&zOh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Og(pP~P!,TO!Q)iO!g)hO!_$^X$Z$^X$]$^X$_$^X$f$^X~O!g)hO!_({X$Z({X$]({X$_({X$f({X~O!Q)iO~P!.^O!Q)iO!_({X$Z({X$]({X$_({X$f({X~O!_)kO$Z)oO$])jO$_)jO$f)pO~O![)sO~P!)[O$]$hO$_$gO$f)wO~On$zX!Q$zX#S$zX'y$zX(y$zX(z$zX~OgmXg$zXnmX!]mX#`mX~P!0SOx)yO(b)zO(c)|O~On*VO!Q*OO'y*PO(y$}O(z%PO~Og)}O~P!1WOg*WO~Oh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S*YO!_*ZO!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op*`O![*^O(T*XO!k)OP~P!1uO#k*aO~O!l*bO~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T*dO(VTO(YUO(a$uO(y$}O(z%PO~O![*gO!Y)PP~P!3tOr*sOs!nO!S*iO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO(e!mO~O!^*pO~P!5iO#S$dOn(`X!Q(`X'y(`X(y(`X(z(`X!](`X#`(`X~Og(`X$O(`X~P!6kOn*xO#`*wOg(_X!](_X~O!]*yOg(^X~Oj%dOk%dOl%dO(T&ZOg(^P~Os*|O~Og)}O(T&ZO~O!l+SO~O(T(vO~Op+WO!S%hO![#iO!_%iO!|]O#i#lO#j#iO(T%gO!k(sP~O!g#vO#k+XO~O!S%hO![+ZO!](^O!_%iO(T%gO!Y(vP~Os'[O!S+]O![+[O(VTO(YUO(e(|O~O!^(xP~P!9|O!]+^Oa)TX'z)TX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa!ja!]!ja'z!ja'w!ja!Y!ja!k!jav!ja!_!ja%i!ja!g!ja~P!:tOR#zO!Q#yO!S#{O!l#xO(aVOP!ra[!raj!rar!ra!]!ra!p!ra#R!ra#n!ra#o!ra#p!ra#q!ra#r!ra#s!ra#t!ra#u!ra#v!ra#x!ra#z!ra#{!ra(r!ra(y!ra(z!ra~Oa!ra'z!ra'w!ra!Y!ra!k!rav!ra!_!ra%i!ra!g!ra~P!=[OR#zO!Q#yO!S#{O!l#xO(aVOP!ta[!taj!tar!ta!]!ta!p!ta#R!ta#n!ta#o!ta#p!ta#q!ta#r!ta#s!ta#t!ta#u!ta#v!ta#x!ta#z!ta#{!ta(r!ta(y!ta(z!ta~Oa!ta'z!ta'w!ta!Y!ta!k!tav!ta!_!ta%i!ta!g!ta~P!?rOh%VOn+gO!_'`O%i+fO~O!g+iOa(]X!_(]X'z(]X!](]X~Oa%nO!_XO'z%nO~Oh%VO!l%eO~Oh%VO!l%eO(T%gO~O!g#vO#k(xO~Ob+tO%j+uO(T+qO(VTO(YUO!^)XP~O!]+vO`)WX~O[+zO~O`+{O~O!_&PO(T%gO(U!lO`)WP~O%j,OO~P;SOh%VO#`,SO~Oh%VOn,VO!_$|O~O!_,XO~O!Q,ZO!_XO~O%n%vO~O!x,`O~Oe,eO~Ob,fO(T#nO(VTO(YUO!^)VP~Oe%}O~O%j!QO(T&ZO~P=gO[,kO`,jO~OPYOQYOSfOdzOeyOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!iuO!lZO!oYO!pYO!qYO!svO!xxO!|]O$niO%h}O(VTO(YUO(aVO(o[O~O!_!eO!u!gO$W!kO(T!dO~P!FyO`,jOa%nO'z%nO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa,pOl!OO!uwO%l!OO%m!OO%n!OO~P!IcO!l&oO~O&^,vO~O!_,xO~O&o,zO&q,{OP&laQ&laS&laY&laa&lad&lae&lal&lap&lar&las&lat&laz&la|&la!O&la!S&la!W&la!X&la!_&la!i&la!l&la!o&la!p&la!q&la!s&la!u&la!x&la!|&la$W&la$n&la%h&la%j&la%l&la%m&la%n&la%q&la%s&la%v&la%w&la%y&la&W&la&^&la&`&la&b&la&d&la&g&la&m&la&s&la&u&la&w&la&y&la&{&la'w&la(T&la(V&la(Y&la(a&la(o&la!^&la&e&lab&la&j&la~O(T-QO~Oh!eX!]!RX!^!RX!g!RX!g!eX!l!eX#`!RX~O!]!eX!^!eX~P#!iO!g-VO#`-UOh(jX!]#hX!^#hX!g(jX!l(jX~O!](jX!^(jX~P##[Oh%VO!g-XO!l%eO!]!aX!^!aX~Os!nO!S!oO(VTO(YUO(e!mO~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(VTO(YUO(aVO(o[O~O(T=QO~P#$qO!]-]O!^(iX~O!^-_O~O!g-VO#`-UO!]#hX!^#hX~O!]-`O!^(xX~O!^-bO~O!c-cO!d-cO(U!lO~P#$`O!^-fO~P'_On-iO!_'`O~O!Y-nO~Os!{a!b!{a!c!{a!d!{a#T!{a#U!{a#V!{a#W!{a#X!{a#[!{a#]!{a(U!{a(V!{a(Y!{a(e!{a(o!{a~P!#vO!p-sO#`-qO~PChO!c-uO!d-uO(U!lO~PDWOa%nO#`-qO'z%nO~Oa%nO!g#vO#`-qO'z%nO~Oa%nO!g#vO!p-sO#`-qO'z%nO(r'pO~O(P'xO(Q'xO(R-zO~Ov-{O~O!Y'Wa!]'Wa~P!:tO![.PO!Y'WX!]'WX~P%[O!](VO!Y(ha~O!Y(ha~PHRO!](^O!Y(va~O!S%hO![.TO!_%iO(T%gO!Y'^X!]'^X~O#`.VO!](ta!k(taa(ta'z(ta~O!g#vO~P#,wO!](jO!k(sa~O!S%hO!_%iO#j.ZO(T%gO~Op.`O!S%hO![.]O!_%iO!|]O#i._O#j.]O(T%gO!]'aX!k'aX~OR.dO!l#xO~Oh%VOn.gO!_'`O%i.fO~Oa#ci!]#ci'z#ci'w#ci!Y#ci!k#civ#ci!_#ci%i#ci!g#ci~P!:tOn>]O!Q*OO'y*PO(y$}O(z%PO~O#k#_aa#_a#`#_a'z#_a!]#_a!k#_a!_#_a!Y#_a~P#/sO#k(`XP(`XR(`X[(`Xa(`Xj(`Xr(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X'z(`X(a(`X(r(`X!k(`X!Y(`X'w(`Xv(`X!_(`X%i(`X!g(`X~P!6kO!].tO!k(kX~P!:tO!k.wO~O!Y.yO~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mia#mij#mir#mi!]#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#n#mi~P#3cO#n$OO~P#3cOP$[OR#zOr$aO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO[#mia#mij#mi!]#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#r#mi~P#6QO#r$QO~P#6QOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO(aVOa#mi!]#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#v#mi~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO(aVO(z#}Oa#mi!]#mi#z#mi#{#mi'z#mi(r#mi(y#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#x$UO~P#;VO#x#mi~P#;VO#v$SO~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO(aVO(y#|O(z#}Oa#mi!]#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#z#mi~P#={O#z$WO~P#={OP]XR]X[]Xj]Xr]X!Q]X!S]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X!]]X!^]X~O$O]X~P#@jOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO#z<gO#{<hO(aVO(r$YO(y#|O(z#}O~O$O.{O~P#BwO#S$dO#`<nO$Q<nO$O(gX!^(gX~P! uOa'da!]'da'z'da'w'da!k'da!Y'dav'da!_'da%i'da!g'da~P!:tO[#mia#mij#mir#mi!]#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO(y#mi(z#mi~P#EyOn>]O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P#EyO!]/POg(pX~P!1WOg/RO~Oa$Pi!]$Pi'z$Pi'w$Pi!Y$Pi!k$Piv$Pi!_$Pi%i$Pi!g$Pi~P!:tO$]/SO$_/SO~O$]/TO$_/TO~O!g)hO#`/UO!_$cX$Z$cX$]$cX$_$cX$f$cX~O![/VO~O!_)kO$Z/XO$])jO$_)jO$f/YO~O!]<iO!^(fX~P#BwO!^/ZO~O!g)hO$f({X~O$f/]O~Ov/^O~P!&zOx)yO(b)zO(c/aO~O!S/dO~O(y$}On%aa!Q%aa'y%aa(z%aa!]%aa#`%aa~Og%aa$O%aa~P#L{O(z%POn%ca!Q%ca'y%ca(y%ca!]%ca#`%ca~Og%ca$O%ca~P#MnO!]fX!gfX!kfX!k$zX(rfX~P!0SOp%WO![/mO!](^O(T/lO!Y(vP!Y)PP~P!1uOr*sO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO~Os<}O!S/nO![+[O!^*pO(e<|O!^(xP~P$ [O!k/oO~P#/sO!]/pO!g#vO(r'pO!k)OX~O!k/uO~OnoX!QoX'yoX(yoX(zoX~O!g#vO!koX~P$#OOp/wO!S%hO![*^O!_%iO(T%gO!k)OP~O#k/xO~O!Y$zX!]$zX!g%RX~P!0SO!]/yO!Y)PX~P#/sO!g/{O~O!Y/}O~OpkO(T0OO~P.iOh%VOr0TO!g#vO!l%eO(r'pO~O!g+iO~Oa%nO!]0XO'z%nO~O!^0ZO~P!5iO!c0[O!d0[O(U!lO~P#$`Os!nO!S0]O(VTO(YUO(e!mO~O#[0_O~Og%aa!]%aa#`%aa$O%aa~P!1WOg%ca!]%ca#`%ca$O%ca~P!1WOj%dOk%dOl%dO(T&ZOg'mX!]'mX~O!]*yOg(^a~Og0hO~On0jO#`0iOg(_a!](_a~OR0kO!Q0kO!S0lO#S$dOn}a'y}a(y}a(z}a!]}a#`}a~Og}a$O}a~P$(cO!Q*OO'y*POn$sa(y$sa(z$sa!]$sa#`$sa~Og$sa$O$sa~P$)_O!Q*OO'y*POn$ua(y$ua(z$ua!]$ua#`$ua~Og$ua$O$ua~P$*QO#k0oO~Og%Ta!]%Ta#`%Ta$O%Ta~P!1WO!g#vO~O#k0rO~O!]+^Oa)Ta'z)Ta~OR#zO!Q#yO!S#{O!l#xO(aVOP!ri[!rij!rir!ri!]!ri!p!ri#R!ri#n!ri#o!ri#p!ri#q!ri#r!ri#s!ri#t!ri#u!ri#v!ri#x!ri#z!ri#{!ri(r!ri(y!ri(z!ri~Oa!ri'z!ri'w!ri!Y!ri!k!riv!ri!_!ri%i!ri!g!ri~P$+oOh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op0{O%]0|O(T0zO~P$.VO!g+iOa(]a!_(]a'z(]a!](]a~O#k1SO~O[]X!]fX!^fX~O!]1TO!^)XX~O!^1VO~O[1WO~Ob1YO(T+qO(VTO(YUO~O!_&PO(T%gO`'uX!]'uX~O!]+vO`)Wa~O!k1]O~P!:tO[1`O~O`1aO~O#`1fO~On1iO!_$|O~O(e(|O!^)UP~Oh%VOn1rO!_1oO%i1qO~O[1|O!]1zO!^)VX~O!^1}O~O`2POa%nO'z%nO~O(T#nO(VTO(YUO~O#S$dO#`$eO$Q$eOP(gXR(gX[(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~Oj2SO&[2TOa(gX~P$3pOj2SO#`$eO&[2TO~Oa2VO~P%[Oa2XO~O&e2[OP&ciQ&ciS&ciY&cia&cid&cie&cil&cip&cir&cis&cit&ciz&ci|&ci!O&ci!S&ci!W&ci!X&ci!_&ci!i&ci!l&ci!o&ci!p&ci!q&ci!s&ci!u&ci!x&ci!|&ci$W&ci$n&ci%h&ci%j&ci%l&ci%m&ci%n&ci%q&ci%s&ci%v&ci%w&ci%y&ci&W&ci&^&ci&`&ci&b&ci&d&ci&g&ci&m&ci&s&ci&u&ci&w&ci&y&ci&{&ci'w&ci(T&ci(V&ci(Y&ci(a&ci(o&ci!^&cib&ci&j&ci~Ob2bO!^2`O&j2aO~P`O!_XO!l2dO~O&q,{OP&liQ&liS&liY&lia&lid&lie&lil&lip&lir&lis&lit&liz&li|&li!O&li!S&li!W&li!X&li!_&li!i&li!l&li!o&li!p&li!q&li!s&li!u&li!x&li!|&li$W&li$n&li%h&li%j&li%l&li%m&li%n&li%q&li%s&li%v&li%w&li%y&li&W&li&^&li&`&li&b&li&d&li&g&li&m&li&s&li&u&li&w&li&y&li&{&li'w&li(T&li(V&li(Y&li(a&li(o&li!^&li&e&lib&li&j&li~O!Y2jO~O!]!aa!^!aa~P#BwOs!nO!S!oO![2pO(e!mO!]'XX!^'XX~P@nO!]-]O!^(ia~O!]'_X!^'_X~P!9|O!]-`O!^(xa~O!^2wO~P'_Oa%nO#`3QO'z%nO~Oa%nO!g#vO#`3QO'z%nO~Oa%nO!g#vO!p3UO#`3QO'z%nO(r'pO~Oa%nO'z%nO~P!:tO!]$_Ov$qa~O!Y'Wi!]'Wi~P!:tO!](VO!Y(hi~O!](^O!Y(vi~O!Y(wi!](wi~P!:tO!](ti!k(tia(ti'z(ti~P!:tO#`3WO!](ti!k(tia(ti'z(ti~O!](jO!k(si~O!S%hO!_%iO!|]O#i3]O#j3[O(T%gO~O!S%hO!_%iO#j3[O(T%gO~On3dO!_'`O%i3cO~Oh%VOn3dO!_'`O%i3cO~O#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aav%aa!_%aa%i%aa!g%aa~P#L{O#k%caP%caR%ca[%caa%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%cav%ca!_%ca%i%ca!g%ca~P#MnO#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!]%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aa#`%aav%aa!_%aa%i%aa!g%aa~P#/sO#k%caP%caR%ca[%caa%caj%car%ca!S%ca!]%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%ca#`%cav%ca!_%ca%i%ca!g%ca~P#/sO#k}aP}a[}aa}aj}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a'z}a(a}a(r}a!k}a!Y}a'w}av}a!_}a%i}a!g}a~P$(cO#k$saP$saR$sa[$saa$saj$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa'z$sa(a$sa(r$sa!k$sa!Y$sa'w$sav$sa!_$sa%i$sa!g$sa~P$)_O#k$uaP$uaR$ua[$uaa$uaj$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua'z$ua(a$ua(r$ua!k$ua!Y$ua'w$uav$ua!_$ua%i$ua!g$ua~P$*QO#k%TaP%TaR%Ta[%Taa%Taj%Tar%Ta!S%Ta!]%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta'z%Ta(a%Ta(r%Ta!k%Ta!Y%Ta'w%Ta#`%Tav%Ta!_%Ta%i%Ta!g%Ta~P#/sOa#cq!]#cq'z#cq'w#cq!Y#cq!k#cqv#cq!_#cq%i#cq!g#cq~P!:tO![3lO!]'YX!k'YX~P%[O!].tO!k(ka~O!].tO!k(ka~P!:tO!Y3oO~O$O!na!^!na~PKlO$O!ja!]!ja!^!ja~P#BwO$O!ra!^!ra~P!=[O$O!ta!^!ta~P!?rOg']X!]']X~P!,TO!]/POg(pa~OSfO!_4TO$d4UO~O!^4YO~Ov4ZO~P#/sOa$mq!]$mq'z$mq'w$mq!Y$mq!k$mqv$mq!_$mq%i$mq!g$mq~P!:tO!Y4]O~P!&zO!S4^O~O!Q*OO'y*PO(z%POn'ia(y'ia!]'ia#`'ia~Og'ia$O'ia~P%-fO!Q*OO'y*POn'ka(y'ka(z'ka!]'ka#`'ka~Og'ka$O'ka~P%.XO(r$YO~P#/sO!YfX!Y$zX!]fX!]$zX!g%RX#`fX~P!0SOp%WO(T=WO~P!1uOp4bO!S%hO![4aO!_%iO(T%gO!]'eX!k'eX~O!]/pO!k)Oa~O!]/pO!g#vO!k)Oa~O!]/pO!g#vO(r'pO!k)Oa~Og$|i!]$|i#`$|i$O$|i~P!1WO![4jO!Y'gX!]'gX~P!3tO!]/yO!Y)Pa~O!]/yO!Y)Pa~P#/sOP]XR]X[]Xj]Xr]X!Q]X!S]X!Y]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~Oj%YX!g%YX~P%2OOj4oO!g#vO~Oh%VO!g#vO!l%eO~Oh%VOr4tO!l%eO(r'pO~Or4yO!g#vO(r'pO~Os!nO!S4zO(VTO(YUO(e!mO~O(y$}On%ai!Q%ai'y%ai(z%ai!]%ai#`%ai~Og%ai$O%ai~P%5oO(z%POn%ci!Q%ci'y%ci(y%ci!]%ci#`%ci~Og%ci$O%ci~P%6bOg(_i!](_i~P!1WO#`5QOg(_i!](_i~P!1WO!k5VO~Oa$oq!]$oq'z$oq'w$oq!Y$oq!k$oqv$oq!_$oq%i$oq!g$oq~P!:tO!Y5ZO~O!]5[O!_)QX~P#/sOa$zX!_$zX%^]X'z$zX!]$zX~P!0SO%^5_OaoX!_oX'zoX!]oX~P$#OOp5`O(T#nO~O%^5_O~Ob5fO%j5gO(T+qO(VTO(YUO!]'tX!^'tX~O!]1TO!^)Xa~O[5kO~O`5lO~O[5pO~Oa%nO'z%nO~P#/sO!]5uO#`5wO!^)UX~O!^5xO~Or6OOs!nO!S*iO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!pO#W!pO#X!pO#[5}O#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O!^5|O~P%;eOn6TO!_1oO%i6SO~Oh%VOn6TO!_1oO%i6SO~Ob6[O(T#nO(VTO(YUO!]'sX!^'sX~O!]1zO!^)Va~O(VTO(YUO(e6^O~O`6bO~Oj6eO&[6fO~PNXO!k6gO~P%[Oa6iO~Oa6iO~P%[Ob2bO!^6nO&j2aO~P`O!g6pO~O!g6rOh(ji!](ji!^(ji!g(ji!l(jir(ji(r(ji~O!]#hi!^#hi~P#BwO#`6sO!]#hi!^#hi~O!]!ai!^!ai~P#BwOa%nO#`6|O'z%nO~Oa%nO!g#vO#`6|O'z%nO~O!](tq!k(tqa(tq'z(tq~P!:tO!](jO!k(sq~O!S%hO!_%iO#j7TO(T%gO~O!_'`O%i7WO~On7[O!_'`O%i7WO~O#k'iaP'iaR'ia['iaa'iaj'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia'z'ia(a'ia(r'ia!k'ia!Y'ia'w'iav'ia!_'ia%i'ia!g'ia~P%-fO#k'kaP'kaR'ka['kaa'kaj'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka'z'ka(a'ka(r'ka!k'ka!Y'ka'w'kav'ka!_'ka%i'ka!g'ka~P%.XO#k$|iP$|iR$|i[$|ia$|ij$|ir$|i!S$|i!]$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i'z$|i(a$|i(r$|i!k$|i!Y$|i'w$|i#`$|iv$|i!_$|i%i$|i!g$|i~P#/sO#k%aiP%aiR%ai[%aia%aij%air%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai'z%ai(a%ai(r%ai!k%ai!Y%ai'w%aiv%ai!_%ai%i%ai!g%ai~P%5oO#k%ciP%ciR%ci[%cia%cij%cir%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci'z%ci(a%ci(r%ci!k%ci!Y%ci'w%civ%ci!_%ci%i%ci!g%ci~P%6bO!]'Ya!k'Ya~P!:tO!].tO!k(ki~O$O#ci!]#ci!^#ci~P#BwOP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mij#mir#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#n#mi~P%NdO#n<_O~P%NdOP$[OR#zOr<kO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO[#mij#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#r#mi~P&!lO#r<aO~P&!lOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO(aVO#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#v#mi~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO(aVO(z#}O#z#mi#{#mi$O#mi(r#mi(y#mi!]#mi!^#mi~O#x<eO~P&&uO#x#mi~P&&uO#v<cO~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO(aVO(y#|O(z#}O#{#mi$O#mi(r#mi!]#mi!^#mi~O#z#mi~P&)UO#z<gO~P&)UOa#|y!]#|y'z#|y'w#|y!Y#|y!k#|yv#|y!_#|y%i#|y!g#|y~P!:tO[#mij#mir#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi!]#mi!^#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO(y#mi(z#mi~P&,QOn>^O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P&,QO#S$dOP(`XR(`X[(`Xj(`Xn(`Xr(`X!Q(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X$O(`X'y(`X(a(`X(r(`X(y(`X(z(`X!](`X!^(`X~O$O$Pi!]$Pi!^$Pi~P#BwO$O!ri!^!ri~P$+oOg']a!]']a~P!1WO!^7nO~O!]'da!^'da~P#BwO!Y7oO~P#/sO!g#vO(r'pO!]'ea!k'ea~O!]/pO!k)Oi~O!]/pO!g#vO!k)Oi~Og$|q!]$|q#`$|q$O$|q~P!1WO!Y'ga!]'ga~P#/sO!g7vO~O!]/yO!Y)Pi~P#/sO!]/yO!Y)Pi~O!Y7yO~Oh%VOr8OO!l%eO(r'pO~Oj8QO!g#vO~Or8TO!g#vO(r'pO~O!Q*OO'y*PO(z%POn'ja(y'ja!]'ja#`'ja~Og'ja$O'ja~P&5RO!Q*OO'y*POn'la(y'la(z'la!]'la#`'la~Og'la$O'la~P&5tOg(_q!](_q~P!1WO#`8VOg(_q!](_q~P!1WO!Y8WO~Og%Oq!]%Oq#`%Oq$O%Oq~P!1WOa$oy!]$oy'z$oy'w$oy!Y$oy!k$oyv$oy!_$oy%i$oy!g$oy~P!:tO!g6rO~O!]5[O!_)Qa~O!_'`OP$TaR$Ta[$Taj$Tar$Ta!Q$Ta!S$Ta!]$Ta!l$Ta!p$Ta#R$Ta#n$Ta#o$Ta#p$Ta#q$Ta#r$Ta#s$Ta#t$Ta#u$Ta#v$Ta#x$Ta#z$Ta#{$Ta(a$Ta(r$Ta(y$Ta(z$Ta~O%i7WO~P&8fO%^8[Oa%[i!_%[i'z%[i!]%[i~Oa#cy!]#cy'z#cy'w#cy!Y#cy!k#cyv#cy!_#cy%i#cy!g#cy~P!:tO[8^O~Ob8`O(T+qO(VTO(YUO~O!]1TO!^)Xi~O`8dO~O(e(|O!]'pX!^'pX~O!]5uO!^)Ua~O!^8nO~P%;eO(o!sO~P$&YO#[8oO~O!_1oO~O!_1oO%i8qO~On8tO!_1oO%i8qO~O[8yO!]'sa!^'sa~O!]1zO!^)Vi~O!k8}O~O!k9OO~O!k9RO~O!k9RO~P%[Oa9TO~O!g9UO~O!k9VO~O!](wi!^(wi~P#BwOa%nO#`9_O'z%nO~O!](ty!k(tya(ty'z(ty~P!:tO!](jO!k(sy~O%i9bO~P&8fO!_'`O%i9bO~O#k$|qP$|qR$|q[$|qa$|qj$|qr$|q!S$|q!]$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q'z$|q(a$|q(r$|q!k$|q!Y$|q'w$|q#`$|qv$|q!_$|q%i$|q!g$|q~P#/sO#k'jaP'jaR'ja['jaa'jaj'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja'z'ja(a'ja(r'ja!k'ja!Y'ja'w'jav'ja!_'ja%i'ja!g'ja~P&5RO#k'laP'laR'la['laa'laj'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la'z'la(a'la(r'la!k'la!Y'la'w'lav'la!_'la%i'la!g'la~P&5tO#k%OqP%OqR%Oq[%Oqa%Oqj%Oqr%Oq!S%Oq!]%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq'z%Oq(a%Oq(r%Oq!k%Oq!Y%Oq'w%Oq#`%Oqv%Oq!_%Oq%i%Oq!g%Oq~P#/sO!]'Yi!k'Yi~P!:tO$O#cq!]#cq!^#cq~P#BwO(y$}OP%aaR%aa[%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa$O%aa(a%aa(r%aa!]%aa!^%aa~On%aa!Q%aa'y%aa(z%aa~P&IyO(z%POP%caR%ca[%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca$O%ca(a%ca(r%ca!]%ca!^%ca~On%ca!Q%ca'y%ca(y%ca~P&LQOn>^O!Q*OO'y*PO(z%PO~P&IyOn>^O!Q*OO'y*PO(y$}O~P&LQOR0kO!Q0kO!S0lO#S$dOP}a[}aj}an}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a$O}a'y}a(a}a(r}a(y}a(z}a!]}a!^}a~O!Q*OO'y*POP$saR$sa[$saj$san$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa$O$sa(a$sa(r$sa(y$sa(z$sa!]$sa!^$sa~O!Q*OO'y*POP$uaR$ua[$uaj$uan$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua$O$ua(a$ua(r$ua(y$ua(z$ua!]$ua!^$ua~On>^O!Q*OO'y*PO(y$}O(z%PO~OP%TaR%Ta[%Taj%Tar%Ta!S%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta$O%Ta(a%Ta(r%Ta!]%Ta!^%Ta~P''VO$O$mq!]$mq!^$mq~P#BwO$O$oq!]$oq!^$oq~P#BwO!^9oO~O$O9pO~P!1WO!g#vO!]'ei!k'ei~O!g#vO(r'pO!]'ei!k'ei~O!]/pO!k)Oq~O!Y'gi!]'gi~P#/sO!]/yO!Y)Pq~Or9wO!g#vO(r'pO~O[9yO!Y9xO~P#/sO!Y9xO~Oj:PO!g#vO~Og(_y!](_y~P!1WO!]'na!_'na~P#/sOa%[q!_%[q'z%[q!]%[q~P#/sO[:UO~O!]1TO!^)Xq~O`:YO~O#`:ZO!]'pa!^'pa~O!]5uO!^)Ui~P#BwO!S:]O~O!_1oO%i:`O~O(VTO(YUO(e:eO~O!]1zO!^)Vq~O!k:hO~O!k:iO~O!k:jO~O!k:jO~P%[O#`:mO!]#hy!^#hy~O!]#hy!^#hy~P#BwO%i:rO~P&8fO!_'`O%i:rO~O$O#|y!]#|y!^#|y~P#BwOP$|iR$|i[$|ij$|ir$|i!S$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i$O$|i(a$|i(r$|i!]$|i!^$|i~P''VO!Q*OO'y*PO(z%POP'iaR'ia['iaj'ian'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia$O'ia(a'ia(r'ia(y'ia!]'ia!^'ia~O!Q*OO'y*POP'kaR'ka['kaj'kan'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka$O'ka(a'ka(r'ka(y'ka(z'ka!]'ka!^'ka~O(y$}OP%aiR%ai[%aij%ain%air%ai!Q%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai$O%ai'y%ai(a%ai(r%ai(z%ai!]%ai!^%ai~O(z%POP%ciR%ci[%cij%cin%cir%ci!Q%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci$O%ci'y%ci(a%ci(r%ci(y%ci!]%ci!^%ci~O$O$oy!]$oy!^$oy~P#BwO$O#cy!]#cy!^#cy~P#BwO!g#vO!]'eq!k'eq~O!]/pO!k)Oy~O!Y'gq!]'gq~P#/sOr:|O!g#vO(r'pO~O[;QO!Y;PO~P#/sO!Y;PO~Og(_!R!](_!R~P!1WOa%[y!_%[y'z%[y!]%[y~P#/sO!]1TO!^)Xy~O!]5uO!^)Uq~O(T;XO~O!_1oO%i;[O~O!k;_O~O%i;dO~P&8fOP$|qR$|q[$|qj$|qr$|q!S$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q$O$|q(a$|q(r$|q!]$|q!^$|q~P''VO!Q*OO'y*PO(z%POP'jaR'ja['jaj'jan'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja$O'ja(a'ja(r'ja(y'ja!]'ja!^'ja~O!Q*OO'y*POP'laR'la['laj'lan'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la$O'la(a'la(r'la(y'la(z'la!]'la!^'la~OP%OqR%Oq[%Oqj%Oqr%Oq!S%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq$O%Oq(a%Oq(r%Oq!]%Oq!^%Oq~P''VOg%e!Z!]%e!Z#`%e!Z$O%e!Z~P!1WO!Y;hO~P#/sOr;iO!g#vO(r'pO~O[;kO!Y;hO~P#/sO!]'pq!^'pq~P#BwO!]#h!Z!^#h!Z~P#BwO#k%e!ZP%e!ZR%e!Z[%e!Za%e!Zj%e!Zr%e!Z!S%e!Z!]%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z'z%e!Z(a%e!Z(r%e!Z!k%e!Z!Y%e!Z'w%e!Z#`%e!Zv%e!Z!_%e!Z%i%e!Z!g%e!Z~P#/sOr;tO!g#vO(r'pO~O!Y;uO~P#/sOr;|O!g#vO(r'pO~O!Y;}O~P#/sOP%e!ZR%e!Z[%e!Zj%e!Zr%e!Z!S%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z$O%e!Z(a%e!Z(r%e!Z!]%e!Z!^%e!Z~P''VOr<QO!g#vO(r'pO~Ov(fX~P1qO!Q%rO~P!)[O(U!lO~P!)[O!YfX!]fX#`fX~P%2OOP]XR]X[]Xj]Xr]X!Q]X!S]X!]]X!]fX!l]X!p]X#R]X#S]X#`]X#`fX#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~O!gfX!k]X!kfX(rfX~P'LTOP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_XO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]<iO!^$qa~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<tO!S${O!_$|O!i>WO!l$xO#j<zO$W%`O$t<vO$v<xO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Ol)dO~P(!yOr!eX(r!eX~P#!iOr(jX(r(jX~P##[O!^]X!^fX~P'LTO!YfX!Y$zX!]fX!]$zX#`fX~P!0SO#k<^O~O!g#vO#k<^O~O#`<nO~Oj<bO~O#`=OO!](wX!^(wX~O#`<nO!](uX!^(uX~O#k=PO~Og=RO~P!1WO#k=XO~O#k=YO~Og=RO(T&ZO~O!g#vO#k=ZO~O!g#vO#k=PO~O$O=[O~P#BwO#k=]O~O#k=^O~O#k=cO~O#k=dO~O#k=eO~O#k=fO~O$O=gO~P!1WO$O=hO~P!1WOl=sO~P7eOk#S#T#U#W#X#[#i#j#u$n$t$v$y%]%^%h%i%j%q%s%v%w%y%{~(OT#o!X'|(U#ps#n#qr!Q'}$]'}(T$_(e~",
        goto: "$9Y)]PPPPPP)^PP)aP)rP+W/]PPPP6mPP7TPP=QPPP@tPA^PA^PPPA^PCfPA^PA^PA^PCjPCoPD^PIWPPPI[PPPPI[L_PPPLeMVPI[PI[PP! eI[PPPI[PI[P!#lI[P!'S!(X!(bP!)U!)Y!)U!,gPPPPPPP!-W!(XPP!-h!/YP!2iI[I[!2n!5z!:h!:h!>gPPP!>oI[PPPPPPPPP!BOP!C]PPI[!DnPI[PI[I[I[I[I[PI[!FQP!I[P!LbP!Lf!Lp!Lt!LtP!IXP!Lx!LxP#!OP#!SI[PI[#!Y#%_CjA^PA^PA^A^P#&lA^A^#)OA^#+vA^#.SA^A^#.r#1W#1W#1]#1f#1W#1qPP#1WPA^#2ZA^#6YA^A^6mPPP#:_PPP#:x#:xP#:xP#;`#:xPP#;fP#;]P#;]#;y#;]#<e#<k#<n)aP#<q)aP#<z#<z#<zP)aP)aP)aP)aPP)aP#=Q#=TP#=T)aP#=XP#=[P)aP)aP)aP)aP)aP)a)aPP#=b#=h#=s#=y#>P#>V#>]#>k#>q#>{#?R#?]#?c#?s#?y#@k#@}#AT#AZ#Ai#BO#Cs#DR#DY#Et#FS#Gt#HS#HY#H`#Hf#Hp#Hv#H|#IW#Ij#IpPPPPPPPPPPP#IvPPPPPPP#Jk#Mx$ b$ i$ qPPP$']P$'f$*_$0x$0{$1O$1}$2Q$2X$2aP$2g$2jP$3W$3[$4S$5b$5g$5}PP$6S$6Y$6^$6a$6e$6i$7e$7|$8e$8i$8l$8o$8y$8|$9Q$9UR!|RoqOXst!Z#d%m&r&t&u&w,s,x2[2_Y!vQ'`-e1o5{Q%tvQ%|yQ&T|Q&j!VS'W!e-]Q'f!iS'l!r!yU*k$|*Z*oQ+o%}S+|&V&WQ,d&dQ-c'_Q-m'gQ-u'mQ0[*qQ1b,OQ1y,eR<{<Y%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_S#q]<V!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU+P%]<s<tQ+t&PQ,f&gQ,m&oQ0x+gQ0}+iQ1Y+uQ2R,kQ3`.gQ5`0|Q5f1TQ6[1zQ7Y3dQ8`5gR9e7['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S!S!nQ!r!v!y!z$|'W'_'`'l'm'n*k*o*q*r-]-c-e-u0[0_1o5{5}%[$ti#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q&X|Q'U!eS'[%i-`Q+t&PQ,P&WQ,f&gQ0n+SQ1Y+uQ1_+{Q2Q,jQ2R,kQ5f1TQ5o1aQ6[1zQ6_1|Q6`2PQ8`5gQ8c5lQ8|6bQ:X8dQ:f8yQ;V:YR<}*ZrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R,h&k&z^OPXYstuvwz!Z!`!g!j!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'b'r(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>R>S[#]WZ#W#Z'X(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ%wxQ%{yW&Q|&V&W,OQ&_!TQ'c!hQ'e!iQ(q#sS+n%|%}Q+r&PQ,_&bQ,c&dS-l'f'gQ.i(rQ1R+oQ1X+uQ1Z+vQ1^+zQ1t,`S1x,d,eQ2|-mQ5e1TQ5i1WQ5n1`Q6Z1yQ8_5gQ8b5kQ8f5pQ:T8^R;T:U!U$zi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y!^%yy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{Q+h%wQ,T&[Q,W&]Q,b&dQ.h(qQ1s,_U1w,c,d,eQ3e.iQ6U1tS6Y1x1yQ8x6Z#f>T#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o>U<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hW%Ti%V*y>PS&[!Q&iQ&]!RQ&^!SU*}%[%d=sR,R&Y%]%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^T)z$u){V+P%]<s<tW'[!e%i*Z-`S(}#y#zQ+c%rQ+y&SS.b(m(nQ1j,XQ5T0kR8i5u'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S$i$^c#Y#e%q%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.|.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vT#TV#U'RkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ'Y!eR2q-]!W!nQ!e!r!v!y!z$|'W'_'`'l'm'n*Z*k*o*q*r-]-c-e-u0[0_1o5{5}R1l,ZnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&y!^Q'v!xS(s#u<^Q+l%zQ,]&_Q,^&aQ-j'dQ-w'oS.r(x=PS0q+X=ZQ1P+mQ1n,[Q2c,zQ2e,{Q2m-WQ2z-kQ2}-oS5Y0r=eQ5a1QS5d1S=fQ6t2oQ6x2{Q6}3SQ8]5bQ9Y6vQ9Z6yQ9^7OR:l9V$d$]c#Y#e%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vS(o#p'iQ)P#zS+b%q.|S.c(n(pR3^.d'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS#q]<VQ&t!XQ&u!YQ&w![Q&x!]R2Z,vQ'a!hQ+e%wQ-h'cS.e(q+hQ2x-gW3b.h.i0w0yQ6w2yW7U3_3a3e5^U9a7V7X7ZU:q9c9d9fS;b:p:sQ;p;cR;x;qU!wQ'`-eT5y1o5{!Q_OXZ`st!V!Z#d#h%e%m&i&k&r&t&u&w(j,s,x.[2[2_]!pQ!r'`-e1o5{T#q]<V%^{OPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S(}#y#zS.b(m(n!s=l$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU$fd)_,mS(p#p'iU*v%R(w4OU0m+O.n7gQ5^0xQ7V3`Q9d7YR:s9em!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}Q't!uS(f#g2US-s'k'wQ/s*]Q0R*jQ3U-vQ4f/tQ4r0TQ4s0UQ4x0^Q7r4`S7}4t4vS8R4y4{Q9r7sQ9v7yQ9{8OQ:Q8TS:{9w9xS;g:|;PS;s;h;iS;{;t;uS<P;|;}R<S<QQ#wbQ's!uS(e#g2US(g#m+WQ+Y%fQ+j%xQ+p&OU-r'k't'wQ.W(fU/r*]*`/wQ0S*jQ0V*lQ1O+kQ1u,aS3R-s-vQ3Z.`S4e/s/tQ4n0PS4q0R0^Q4u0WQ6W1vQ7P3US7q4`4bQ7u4fU7|4r4x4{Q8P4wQ8v6XS9q7r7sQ9u7yQ9}8RQ:O8SQ:c8wQ:y9rS:z9v9xQ;S:QQ;^:dS;f:{;PS;r;g;hS;z;s;uS<O;{;}Q<R<PQ<T<SQ=o=jQ={=tR=|=uV!wQ'`-e%^aOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S#wz!j!r=i$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=o>R%^bOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Q%fj!^%xy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{S&Oz!jQ+k%yQ,a&dW1v,b,c,d,eU6X1w1x1yS8w6Y6ZQ:d8x!r=j$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ=t>QR=u>R%QeOPXYstuvw!Z!`!g!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Y#bWZ#W#Z(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ,n&o!p=k$Z$n)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=n'XU']!e%i*ZR2s-`%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ,m&oQ0x+gQ3`.gQ7Y3dR9e7[!b$Tc#Y%q(S(Y(t(y)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!P<d)^)q-Z.|2k2n3p3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!f$Vc#Y%q(S(Y(t(y)W)X)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!T<f)^)q-Z.|2k2n3p3v3w3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!^$Zc#Y%q(S(Y(t(y)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<WQ4_/kz>S)^)q-Z.|2k2n3p4P4X6u7b7k7l8k9X9g9m9n;W;`=vQ>X>ZR>Y>['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS$oh$pR4U/U'XgOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$kf$qQ$ifS)j$l)nR)v$qT$jf$qT)l$l)n'XhOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$oh$pQ$rhR)u$p%^jOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_!s>Q$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S#glOPXZst!Z!`!o#S#d#o#{$n%m&k&n&o&r&t&u&w&{'T'b)O)s*i+]+g,p,s,x-i.g/V/n0]0l1r2S2T2V2X2[2_2a3d4T4z6T6e6f6i7[8t9T!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^Q+T%aQ/c*Oo4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!U$yi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>YQ*c$zU*l$|*Z*oQ+U%bQ0W*m#f=q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n=r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hQ=w>TQ=x>UQ=y>VR=z>W!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hnoOXst!Z#d%m&r&t&u&w,s,x2[2_S*f${*YQ-R'OQ-S'QR4i/y%[%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q,U&]Q1h,WQ5s1gR8h5tV*n$|*Z*oU*n$|*Z*oT5z1o5{S0P*i/nQ4w0]T8S4z:]Q+j%xQ0V*lQ1O+kQ1u,aQ6W1vQ8v6XQ:c8wR;^:d!U%Oi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Yx*R$v)e*S*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>OS0`*t0a#f<o#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<p<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!d=S(u)c*[*e.j.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[`=T3}7c7f7j9h:t:w;yS=_.l3iT=`7e9k!U%Qi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y|*T$v)e*U*t+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>OS0b*u0c#f<q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!h=U(u)c*[*e.k.l.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[d=V3}7d7e7j9h9i:t:u:w;yS=a.m3jT=b7f9lrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q&f!UR,p&ornOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R&f!UQ,Y&^R1d,RsnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q1p,_S6R1s1tU8p6P6Q6US:_8r8sS;Y:^:aQ;m;ZR;w;nQ&m!VR,i&iR6_1|R:f8yW&Q|&V&W,OR1Z+vQ&r!WR,s&sR,y&xT2],x2_R,}&yQ,|&yR2f,}Q'y!{R-y'ySsOtQ#dXT%ps#dQ#OTR'{#OQ#RUR'}#RQ){$uR/`){Q#UVR(Q#UQ#XWU(W#X(X.QQ(X#YR.Q(YQ-^'YR2r-^Q.u(yS3m.u3nR3n.vQ-e'`R2v-eY!rQ'`-e1o5{R'j!rQ/Q)eR4S/QU#_W%h*YU(_#_(`.RQ(`#`R.R(ZQ-a']R2t-at`OXst!V!Z#d%m&i&k&r&t&u&w,s,x2[2_S#hZ%eU#r`#h.[R.[(jQ(k#jQ.X(gW.a(k.X3X7RQ3X.YR7R3YQ)n$lR/W)nQ$phR)t$pQ$`cU)a$`-|<jQ-|<WR<j)qQ/q*]W4c/q4d7t9sU4d/r/s/tS7t4e4fR9s7u$e*Q$v(u)c)e*[*e*t*u+Q+R+V.l.m.o.p.q/_/g/i/k/v/|0d0e0v1e3f3g3h3}4R4[4g4h4l4|5O5R5S5W5r7]7^7_7`7e7f7h7i7j7p7w7z8U8X8Z9h9i9j9t9|:R:S:t:u:v:w:x:};R;e;j;v;y=p=}>O>Z>[Q/z*eU4k/z4m7xQ4m/|R7x4lS*o$|*ZR0Y*ox*S$v)e*t*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>O!d.j(u)c*[*e.l.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/h*S.j7ca7c3}7e7f7j9h:t:w;yQ0a*tQ3i.lU4}0a3i9kR9k7e|*U$v)e*t*u+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>O!h.k(u)c*[*e.l.m.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/j*U.k7de7d3}7e7f7j9h9i:t:u:w;yQ0c*uQ3j.mU5P0c3j9lR9l7fQ*z%UR0g*zQ5]0vR8Y5]Q+_%kR0u+_Q5v1jS8j5v:[R:[8kQ,[&_R1m,[Q5{1oR8m5{Q1{,fS6]1{8zR8z6_Q1U+rW5h1U5j8a:VQ5j1XQ8a5iR:V8bQ+w&QR1[+wQ2_,xR6m2_YrOXst#dQ&v!ZQ+a%mQ,r&rQ,t&tQ,u&uQ,w&wQ2Y,sS2],x2_R6l2[Q%opQ&z!_Q&}!aQ'P!bQ'R!cQ'q!uQ+`%lQ+l%zQ,Q&XQ,h&mQ-P&|W-p'k's't'wQ-w'oQ0X*nQ1P+mQ1c,PS2O,i,lQ2g-OQ2h-RQ2i-SQ2}-oW3P-r-s-v-xQ5a1QQ5m1_Q5q1eQ6V1uQ6a2QQ6k2ZU6z3O3R3UQ6}3SQ8]5bQ8e5oQ8g5rQ8l5zQ8u6WQ8{6`S9[6{7PQ9^7OQ:W8cQ:b8vQ:g8|Q:n9]Q;U:XQ;]:cQ;a:oQ;l;VR;o;^Q%zyQ'd!iQ'o!uU+m%{%|%}Q-W'VU-k'e'f'gS-o'k'uQ0Q*jS1Q+n+oQ2o-YS2{-l-mQ3S-tS4p0R0UQ5b1RQ6v2uQ6y2|Q7O3TU7{4r4s4vQ9z7}R;O9{S$wi>PR*{%VU%Ui%V>PR0f*yQ$viS(u#v+iS)c$b$cQ)e$dQ*[$xS*e${*YQ*t%OQ*u%QQ+Q%^Q+R%_Q+V%cQ.l<oQ.m<qQ.o<uQ.p<wQ.q<yQ/_)yQ/g*RQ/i*TQ/k*VQ/v*aS/|*g/mQ0d*wQ0e*xl0v+f,V.f1i1q3c6S7W8q9b:`:r;[;dQ1e,SQ3f=SQ3g=UQ3h=XS3}<l<mQ4R/PS4[/d4^Q4g/xQ4h/yQ4l/{Q4|0`Q5O0bQ5R0iQ5S0jQ5W0oQ5r1fQ7]=]Q7^=_Q7_=aQ7`=cQ7e<pQ7f<rQ7h<vQ7i<xQ7j<zQ7p4_Q7w4jQ7z4oQ8U5QQ8X5[Q8Z5_Q9h=YQ9i=TQ9j=VQ9t7vQ9|8QQ:R8VQ:S8[Q:t=^Q:u=`Q:v=bQ:w=dQ:x9pQ:}9yQ;R:PQ;e=gQ;j;QQ;v;kQ;y=hQ=p>PQ=}>XQ>O>YQ>Z>]R>[>^Q+O%]Q.n<sR7g<tnpOXst!Z#d%m&r&t&u&w,s,x2[2_Q!fPS#fZ#oQ&|!`W'h!o*i0]4zQ(P#SQ)Q#{Q)r$nS,l&k&nQ,q&oQ-O&{S-T'T/nQ-g'bQ.x)OQ/[)sQ0s+]Q0y+gQ2W,pQ2y-iQ3a.gQ4W/VQ5U0lQ6Q1rQ6c2SQ6d2TQ6h2VQ6j2XQ6o2aQ7Z3dQ7m4TQ8s6TQ9P6eQ9Q6fQ9S6iQ9f7[Q:a8tR:k9T#[cOPXZst!Z!`!o#d#o#{%m&k&n&o&r&t&u&w&{'T'b)O*i+]+g,p,s,x-i.g/n0]0l1r2S2T2V2X2[2_2a3d4z6T6e6f6i7[8t9TQ#YWQ#eYQ%quQ%svS%uw!gS(S#W(VQ(Y#ZQ(t#uQ(y#xQ)R$OQ)S$PQ)T$QQ)U$RQ)V$SQ)W$TQ)X$UQ)Y$VQ)Z$WQ)[$XQ)^$ZQ)`$_Q)b$aQ)g$eW)q$n)s/V4TQ+d%tQ+x&RS-Z'X2pQ-x'rS-}(T.PQ.S(]Q.U(dQ.s(xQ.v(zQ.z<UQ.|<XQ.}<YQ/O<]Q/b)}Q0p+XQ2k-UQ2n-XQ3O-qQ3V.VQ3k.tQ3p<^Q3q<_Q3r<`Q3s<aQ3t<bQ3u<cQ3v<dQ3w<eQ3x<fQ3y<gQ3z<hQ3{.{Q3|<kQ4P<nQ4Q<{Q4X<iQ5X0rQ5c1SQ6u=OQ6{3QQ7Q3WQ7a3lQ7b=PQ7k=RQ7l=ZQ8k5wQ9X6sQ9]6|Q9g=[Q9m=eQ9n=fQ:o9_Q;W:ZQ;`:mQ<W#SR=v>SR#[WR'Z!el!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}S'V!e-]U*j$|*Z*oS-Y'W'_S0U*k*qQ0^*rQ2u-cQ4v0[R4{0_R({#xQ!fQT-d'`-e]!qQ!r'`-e1o5{Q#p]R'i<VR)f$dY!uQ'`-e1o5{Q'k!rS'u!v!yS'w!z5}S-t'l'mQ-v'nR3T-uT#kZ%eS#jZ%eS%km,oU(g#h#i#lS.Y(h(iQ.^(jQ0t+^Q3Y.ZU3Z.[.]._S7S3[3]R9`7Td#^W#W#Z%h(T(^*Y+Z.T/mr#gZm#h#i#l%e(h(i(j+^.Z.[.]._3[3]7TS*]$x*bQ/t*^Q2U,oQ2l-VQ4`/pQ6q2dQ7s4aQ9W6rT=m'X+[V#aW%h*YU#`W%h*YS(U#W(^U(Z#Z+Z/mS-['X+[T.O(T.TV'^!e%i*ZQ$lfR)x$qT)m$l)nR4V/UT*_$x*bT*h${*YQ0w+fQ1g,VQ3_.fQ5t1iQ6P1qQ7X3cQ8r6SQ9c7WQ:^8qQ:p9bQ;Z:`Q;c:rQ;n;[R;q;dnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&l!VR,h&itmOXst!U!V!Z#d%m&i&r&t&u&w,s,x2[2_R,o&oT%lm,oR1k,XR,g&gQ&U|S+}&V&WR1^,OR+s&PT&p!W&sT&q!W&sT2^,x2_",
        nodeNames: "\u26a0 ArithOp ArithOp ?. JSXStartTag LineComment BlockComment Script Hashbang ExportDeclaration export Star as VariableName String Escape from ; default FunctionDeclaration async function VariableDefinition > < TypeParamList in out const TypeDefinition extends ThisType this LiteralType ArithOp Number BooleanLiteral TemplateType InterpolationEnd Interpolation InterpolationStart NullType null VoidType void TypeofType typeof MemberExpression . PropertyName [ TemplateString Escape Interpolation super RegExp ] ArrayExpression Spread , } { ObjectExpression Property async get set PropertyDefinition Block : NewTarget new NewExpression ) ( ArgList UnaryExpression delete LogicOp BitOp YieldExpression yield AwaitExpression await ParenthesizedExpression ClassExpression class ClassBody MethodDeclaration Decorator @ MemberExpression PrivatePropertyName CallExpression TypeArgList CompareOp < declare Privacy static abstract override PrivatePropertyDefinition PropertyDeclaration readonly accessor Optional TypeAnnotation Equals StaticBlock FunctionExpression ArrowFunction ParamList ParamList ArrayPattern ObjectPattern PatternProperty Privacy readonly Arrow MemberExpression BinaryExpression ArithOp ArithOp ArithOp ArithOp BitOp CompareOp instanceof satisfies CompareOp BitOp BitOp BitOp LogicOp LogicOp ConditionalExpression LogicOp LogicOp AssignmentExpression UpdateOp PostfixExpression CallExpression InstantiationExpression TaggedTemplateExpression DynamicImport import ImportMeta JSXElement JSXSelfCloseEndTag JSXSelfClosingTag JSXIdentifier JSXBuiltin JSXIdentifier JSXNamespacedName JSXMemberExpression JSXSpreadAttribute JSXAttribute JSXAttributeValue JSXEscape JSXEndTag JSXOpenTag JSXFragmentTag JSXText JSXEscape JSXStartCloseTag JSXCloseTag PrefixCast < ArrowFunction TypeParamList SequenceExpression InstantiationExpression KeyofType keyof UniqueType unique ImportType InferredType infer TypeName ParenthesizedType FunctionSignature ParamList NewSignature IndexedType TupleType Label ArrayType ReadonlyType ObjectType MethodType PropertyType IndexSignature PropertyDefinition CallSignature TypePredicate asserts is NewSignature new UnionType LogicOp IntersectionType LogicOp ConditionalType ParameterizedType ClassDeclaration abstract implements type VariableDeclaration let var using TypeAliasDeclaration InterfaceDeclaration interface EnumDeclaration enum EnumBody NamespaceDeclaration namespace module AmbientDeclaration declare GlobalDeclaration global ClassDeclaration ClassBody AmbientFunctionDeclaration ExportGroup VariableName VariableName ImportDeclaration defer ImportGroup ForStatement for ForSpec ForInSpec ForOfSpec of WhileStatement while WithStatement with DoStatement do IfStatement if else SwitchStatement switch SwitchBody CaseLabel case DefaultLabel TryStatement try CatchClause catch FinallyClause finally ReturnStatement return ThrowStatement throw BreakStatement break ContinueStatement continue DebuggerStatement debugger LabeledStatement ExpressionStatement SingleExpression SingleClassItem",
        maxTerm: 380,
        context: Yw,
        nodeProps: [
          ["isolate", -8, 5, 6, 14, 37, 39, 51, 53, 55, ""],
          ["group", -26, 9, 17, 19, 68, 207, 211, 215, 216, 218, 221, 224, 234, 237, 243, 245, 247, 249, 252, 258, 264, 266, 268, 270, 272, 274, 275, "Statement", -34, 13, 14, 32, 35, 36, 42, 51, 54, 55, 57, 62, 70, 72, 76, 80, 82, 84, 85, 110, 111, 120, 121, 136, 139, 141, 142, 143, 144, 145, 147, 148, 167, 169, 171, "Expression", -23, 31, 33, 37, 41, 43, 45, 173, 175, 177, 178, 180, 181, 182, 184, 185, 186, 188, 189, 190, 201, 203, 205, 206, "Type", -3, 88, 103, 109, "ClassItem"],
          ["openedBy", 23, "<", 38, "InterpolationStart", 56, "[", 60, "{", 73, "(", 160, "JSXStartCloseTag"],
          ["closedBy", -2, 24, 168, ">", 40, "InterpolationEnd", 50, "]", 61, "}", 74, ")", 165, "JSXEndTag"]
        ],
        propSources: [Cw],
        skippedNodes: [0, 5, 6, 278],
        repeatNodeCount: 37,
        tokenData: "$Fq07[R!bOX%ZXY+gYZ-yZ[+g[]%Z]^.c^p%Zpq+gqr/mrs3cst:_tuEruvJSvwLkwx! Yxy!'iyz!(sz{!)}{|!,q|}!.O}!O!,q!O!P!/Y!P!Q!9j!Q!R#:O!R![#<_![!]#I_!]!^#Jk!^!_#Ku!_!`$![!`!a$$v!a!b$*T!b!c$,r!c!}Er!}#O$-|#O#P$/W#P#Q$4o#Q#R$5y#R#SEr#S#T$7W#T#o$8b#o#p$<r#p#q$=h#q#r$>x#r#s$@U#s$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$I|Er$I|$I}$Dk$I}$JO$Dk$JO$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr(n%d_$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z&j&hT$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c&j&zP;=`<%l&c'|'U]$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!b(SU(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!b(iP;=`<%l'}'|(oP;=`<%l&}'[(y]$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(rp)wU(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)rp*^P;=`<%l)r'[*dP;=`<%l(r#S*nX(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g#S+^P;=`<%l*g(n+dP;=`<%l%Z07[+rq$i&j(Wp(Z!b'|0/lOX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p$f%Z$f$g+g$g#BY%Z#BY#BZ+g#BZ$IS%Z$IS$I_+g$I_$JT%Z$JT$JU+g$JU$KV%Z$KV$KW+g$KW&FU%Z&FU&FV+g&FV;'S%Z;'S;=`+a<%l?HT%Z?HT?HU+g?HUO%Z07[.ST(X#S$i&j'}0/lO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c07[.n_$i&j(Wp(Z!b'}0/lOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)3p/x`$i&j!p),Q(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW1V`#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`2X!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW2d_#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At3l_(V':f$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k(^4r_$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k&z5vX$i&jOr5qrs6cs!^5q!^!_6y!_#o5q#o#p6y#p;'S5q;'S;=`7h<%lO5q&z6jT$d`$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c`6|TOr6yrs7]s;'S6y;'S;=`7b<%lO6y`7bO$d``7eP;=`<%l6y&z7kP;=`<%l5q(^7w]$d`$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!r8uZ(Z!bOY8pYZ6yZr8prs9hsw8pwx6yx#O8p#O#P6y#P;'S8p;'S;=`:R<%lO8p!r9oU$d`(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!r:UP;=`<%l8p(^:[P;=`<%l4k%9[:hh$i&j(Wp(Z!bOY%ZYZ&cZq%Zqr<Srs&}st%ZtuCruw%Zwx(rx!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr(r<__WS$i&j(Wp(Z!bOY<SYZ&cZr<Srs=^sw<Swx@nx!^<S!^!_Bm!_#O<S#O#P>`#P#o<S#o#pBm#p;'S<S;'S;=`Cl<%lO<S(Q=g]WS$i&j(Z!bOY=^YZ&cZw=^wx>`x!^=^!^!_?q!_#O=^#O#P>`#P#o=^#o#p?q#p;'S=^;'S;=`@h<%lO=^&n>gXWS$i&jOY>`YZ&cZ!^>`!^!_?S!_#o>`#o#p?S#p;'S>`;'S;=`?k<%lO>`S?XSWSOY?SZ;'S?S;'S;=`?e<%lO?SS?hP;=`<%l?S&n?nP;=`<%l>`!f?xWWS(Z!bOY?qZw?qwx?Sx#O?q#O#P?S#P;'S?q;'S;=`@b<%lO?q!f@eP;=`<%l?q(Q@kP;=`<%l=^'`@w]WS$i&j(WpOY@nYZ&cZr@nrs>`s!^@n!^!_Ap!_#O@n#O#P>`#P#o@n#o#pAp#p;'S@n;'S;=`Bg<%lO@ntAwWWS(WpOYApZrAprs?Ss#OAp#O#P?S#P;'SAp;'S;=`Ba<%lOAptBdP;=`<%lAp'`BjP;=`<%l@n#WBvYWS(Wp(Z!bOYBmZrBmrs?qswBmwxApx#OBm#O#P?S#P;'SBm;'S;=`Cf<%lOBm#WCiP;=`<%lBm(rCoP;=`<%l<S%9[C}i$i&j(o%1l(Wp(Z!bOY%ZYZ&cZr%Zrs&}st%ZtuCruw%Zwx(rx!Q%Z!Q![Cr![!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr%9[EoP;=`<%lCr07[FRk$i&j(Wp(Z!b$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr+dHRk$i&j(Wp(Z!b$]#tOY%ZYZ&cZr%Zrs&}st%ZtuGvuw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Gv![!^%Z!^!_*g!_!c%Z!c!}Gv!}#O%Z#O#P&c#P#R%Z#R#SGv#S#T%Z#T#oGv#o#p*g#p$g%Z$g;'SGv;'S;=`Iv<%lOGv+dIyP;=`<%lGv07[JPP;=`<%lEr(KWJ_`$i&j(Wp(Z!b#p(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWKl_$i&j$Q(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,#xLva(z+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sv%ZvwM{wx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWNW`$i&j#z(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At! c_(Y';W$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b'l!!i_$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b&z!#mX$i&jOw!#hwx6cx!^!#h!^!_!$Y!_#o!#h#o#p!$Y#p;'S!#h;'S;=`!$r<%lO!#h`!$]TOw!$Ywx7]x;'S!$Y;'S;=`!$l<%lO!$Y`!$oP;=`<%l!$Y&z!$uP;=`<%l!#h'l!%R]$d`$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r!Q!&PZ(WpOY!%zYZ!$YZr!%zrs!$Ysw!%zwx!&rx#O!%z#O#P!$Y#P;'S!%z;'S;=`!']<%lO!%z!Q!&yU$d`(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)r!Q!'`P;=`<%l!%z'l!'fP;=`<%l!!b/5|!'t_!l/.^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#&U!)O_!k!Lf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z-!n!*[b$i&j(Wp(Z!b(U%&f#q(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rxz%Zz{!+d{!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW!+o`$i&j(Wp(Z!b#n(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;x!,|`$i&j(Wp(Z!br+4YOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,$U!.Z_!]+Jf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!/ec$i&j(Wp(Z!b!Q.2^OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!0p!P!Q%Z!Q![!3Y![!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!0ya$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!2O!P!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!2Z_![!L^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!3eg$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!3Y![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S!3Y#S#X%Z#X#Y!4|#Y#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!5Vg$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx{%Z{|!6n|}%Z}!O!6n!O!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!6wc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!8_c$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!9uf$i&j(Wp(Z!b#o(ChOY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcxz!;Zz{#-}{!P!;Z!P!Q#/d!Q!^!;Z!^!_#(i!_!`#7S!`!a#8i!a!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z?O!;fb$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z>^!<w`$i&j(Z!b!X7`OY!<nYZ&cZw!<nwx!=yx!P!<n!P!Q!Eq!Q!^!<n!^!_!Gr!_!}!<n!}#O!KS#O#P!Dy#P#o!<n#o#p!Gr#p;'S!<n;'S;=`!L]<%lO!<n<z!>Q^$i&j!X7`OY!=yYZ&cZ!P!=y!P!Q!>|!Q!^!=y!^!_!@c!_!}!=y!}#O!CW#O#P!Dy#P#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!?Td$i&j!X7`O!^&c!_#W&c#W#X!>|#X#Z&c#Z#[!>|#[#]&c#]#^!>|#^#a&c#a#b!>|#b#g&c#g#h!>|#h#i&c#i#j!>|#j#k!>|#k#m&c#m#n!>|#n#o&c#p;'S&c;'S;=`&w<%lO&c7`!@hX!X7`OY!@cZ!P!@c!P!Q!AT!Q!}!@c!}#O!Ar#O#P!Bq#P;'S!@c;'S;=`!CQ<%lO!@c7`!AYW!X7`#W#X!AT#Z#[!AT#]#^!AT#a#b!AT#g#h!AT#i#j!AT#j#k!AT#m#n!AT7`!AuVOY!ArZ#O!Ar#O#P!B[#P#Q!@c#Q;'S!Ar;'S;=`!Bk<%lO!Ar7`!B_SOY!ArZ;'S!Ar;'S;=`!Bk<%lO!Ar7`!BnP;=`<%l!Ar7`!BtSOY!@cZ;'S!@c;'S;=`!CQ<%lO!@c7`!CTP;=`<%l!@c<z!C][$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#O!CW#O#P!DR#P#Q!=y#Q#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DWX$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DvP;=`<%l!CW<z!EOX$i&jOY!=yYZ&cZ!^!=y!^!_!@c!_#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!EnP;=`<%l!=y>^!Ezl$i&j(Z!b!X7`OY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#W&}#W#X!Eq#X#Z&}#Z#[!Eq#[#]&}#]#^!Eq#^#a&}#a#b!Eq#b#g&}#g#h!Eq#h#i&}#i#j!Eq#j#k!Eq#k#m&}#m#n!Eq#n#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}8r!GyZ(Z!b!X7`OY!GrZw!Grwx!@cx!P!Gr!P!Q!Hl!Q!}!Gr!}#O!JU#O#P!Bq#P;'S!Gr;'S;=`!J|<%lO!Gr8r!Hse(Z!b!X7`OY'}Zw'}x#O'}#P#W'}#W#X!Hl#X#Z'}#Z#[!Hl#[#]'}#]#^!Hl#^#a'}#a#b!Hl#b#g'}#g#h!Hl#h#i'}#i#j!Hl#j#k!Hl#k#m'}#m#n!Hl#n;'S'};'S;=`(f<%lO'}8r!JZX(Z!bOY!JUZw!JUwx!Arx#O!JU#O#P!B[#P#Q!Gr#Q;'S!JU;'S;=`!Jv<%lO!JU8r!JyP;=`<%l!JU8r!KPP;=`<%l!Gr>^!KZ^$i&j(Z!bOY!KSYZ&cZw!KSwx!CWx!^!KS!^!_!JU!_#O!KS#O#P!DR#P#Q!<n#Q#o!KS#o#p!JU#p;'S!KS;'S;=`!LV<%lO!KS>^!LYP;=`<%l!KS>^!L`P;=`<%l!<n=l!Ll`$i&j(Wp!X7`OY!LcYZ&cZr!Lcrs!=ys!P!Lc!P!Q!Mn!Q!^!Lc!^!_# o!_!}!Lc!}#O#%P#O#P!Dy#P#o!Lc#o#p# o#p;'S!Lc;'S;=`#&Y<%lO!Lc=l!Mwl$i&j(Wp!X7`OY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#W(r#W#X!Mn#X#Z(r#Z#[!Mn#[#](r#]#^!Mn#^#a(r#a#b!Mn#b#g(r#g#h!Mn#h#i(r#i#j!Mn#j#k!Mn#k#m(r#m#n!Mn#n#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r8Q# vZ(Wp!X7`OY# oZr# ors!@cs!P# o!P!Q#!i!Q!}# o!}#O#$R#O#P!Bq#P;'S# o;'S;=`#$y<%lO# o8Q#!pe(Wp!X7`OY)rZr)rs#O)r#P#W)r#W#X#!i#X#Z)r#Z#[#!i#[#])r#]#^#!i#^#a)r#a#b#!i#b#g)r#g#h#!i#h#i)r#i#j#!i#j#k#!i#k#m)r#m#n#!i#n;'S)r;'S;=`*Z<%lO)r8Q#$WX(WpOY#$RZr#$Rrs!Ars#O#$R#O#P!B[#P#Q# o#Q;'S#$R;'S;=`#$s<%lO#$R8Q#$vP;=`<%l#$R8Q#$|P;=`<%l# o=l#%W^$i&j(WpOY#%PYZ&cZr#%Prs!CWs!^#%P!^!_#$R!_#O#%P#O#P!DR#P#Q!Lc#Q#o#%P#o#p#$R#p;'S#%P;'S;=`#&S<%lO#%P=l#&VP;=`<%l#%P=l#&]P;=`<%l!Lc?O#&kn$i&j(Wp(Z!b!X7`OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#W%Z#W#X#&`#X#Z%Z#Z#[#&`#[#]%Z#]#^#&`#^#a%Z#a#b#&`#b#g%Z#g#h#&`#h#i%Z#i#j#&`#j#k#&`#k#m%Z#m#n#&`#n#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z9d#(r](Wp(Z!b!X7`OY#(iZr#(irs!Grsw#(iwx# ox!P#(i!P!Q#)k!Q!}#(i!}#O#+`#O#P!Bq#P;'S#(i;'S;=`#,`<%lO#(i9d#)th(Wp(Z!b!X7`OY*gZr*grs'}sw*gwx)rx#O*g#P#W*g#W#X#)k#X#Z*g#Z#[#)k#[#]*g#]#^#)k#^#a*g#a#b#)k#b#g*g#g#h#)k#h#i*g#i#j#)k#j#k#)k#k#m*g#m#n#)k#n;'S*g;'S;=`+Z<%lO*g9d#+gZ(Wp(Z!bOY#+`Zr#+`rs!JUsw#+`wx#$Rx#O#+`#O#P!B[#P#Q#(i#Q;'S#+`;'S;=`#,Y<%lO#+`9d#,]P;=`<%l#+`9d#,cP;=`<%l#(i?O#,o`$i&j(Wp(Z!bOY#,fYZ&cZr#,frs!KSsw#,fwx#%Px!^#,f!^!_#+`!_#O#,f#O#P!DR#P#Q!;Z#Q#o#,f#o#p#+`#p;'S#,f;'S;=`#-q<%lO#,f?O#-tP;=`<%l#,f?O#-zP;=`<%l!;Z07[#.[b$i&j(Wp(Z!b(O0/l!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z07[#/o_$i&j(Wp(Z!bT0/lOY#/dYZ&cZr#/drs#0nsw#/dwx#4Ox!^#/d!^!_#5}!_#O#/d#O#P#1p#P#o#/d#o#p#5}#p;'S#/d;'S;=`#6|<%lO#/d06j#0w]$i&j(Z!bT0/lOY#0nYZ&cZw#0nwx#1px!^#0n!^!_#3R!_#O#0n#O#P#1p#P#o#0n#o#p#3R#p;'S#0n;'S;=`#3x<%lO#0n05W#1wX$i&jT0/lOY#1pYZ&cZ!^#1p!^!_#2d!_#o#1p#o#p#2d#p;'S#1p;'S;=`#2{<%lO#1p0/l#2iST0/lOY#2dZ;'S#2d;'S;=`#2u<%lO#2d0/l#2xP;=`<%l#2d05W#3OP;=`<%l#1p01O#3YW(Z!bT0/lOY#3RZw#3Rwx#2dx#O#3R#O#P#2d#P;'S#3R;'S;=`#3r<%lO#3R01O#3uP;=`<%l#3R06j#3{P;=`<%l#0n05x#4X]$i&j(WpT0/lOY#4OYZ&cZr#4Ors#1ps!^#4O!^!_#5Q!_#O#4O#O#P#1p#P#o#4O#o#p#5Q#p;'S#4O;'S;=`#5w<%lO#4O00^#5XW(WpT0/lOY#5QZr#5Qrs#2ds#O#5Q#O#P#2d#P;'S#5Q;'S;=`#5q<%lO#5Q00^#5tP;=`<%l#5Q05x#5zP;=`<%l#4O01p#6WY(Wp(Z!bT0/lOY#5}Zr#5}rs#3Rsw#5}wx#5Qx#O#5}#O#P#2d#P;'S#5};'S;=`#6v<%lO#5}01p#6yP;=`<%l#5}07[#7PP;=`<%l#/d)3h#7ab$i&j$Q(Ch(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;ZAt#8vb$Z#t$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z'Ad#:Zp$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#U%Z#U#V#?i#V#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#d#Bq#d#l%Z#l#m#Es#m#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#<jk$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#>j_$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#?rd$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#A]f$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Bzc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Dbe$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#E|g$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Gpi$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x#Il_!g$b$i&j$O)Lv(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)[#Jv_al$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f#LS^h#)`#R-<U(Wp(Z!b$n7`OY*gZr*grs'}sw*gwx)rx!P*g!P!Q#MO!Q!^*g!^!_#Mt!_!`$ f!`#O*g#P;'S*g;'S;=`+Z<%lO*g(n#MXX$k&j(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El#M}Z#r(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx!_*g!_!`#Np!`#O*g#P;'S*g;'S;=`+Z<%lO*g(El#NyX$Q(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El$ oX#s(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g*)x$!ga#`*!Y$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`!a$#l!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(K[$#w_#k(Cl$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x$%Vag!*r#s(Ch$f#|$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`$&[!`!a$'f!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$&g_#s(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$'qa#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`!a$(v!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$)R`#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(Kd$*`a(r(Ct$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!a%Z!a!b$+e!b#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$+p`$i&j#{(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z%#`$,}_!|$Ip$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f$.X_!S0,v$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(n$/]Z$i&jO!^$0O!^!_$0f!_#i$0O#i#j$0k#j#l$0O#l#m$2^#m#o$0O#o#p$0f#p;'S$0O;'S;=`$4i<%lO$0O(n$0VT_#S$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c#S$0kO_#S(n$0p[$i&jO!Q&c!Q![$1f![!^&c!_!c&c!c!i$1f!i#T&c#T#Z$1f#Z#o&c#o#p$3|#p;'S&c;'S;=`&w<%lO&c(n$1kZ$i&jO!Q&c!Q![$2^![!^&c!_!c&c!c!i$2^!i#T&c#T#Z$2^#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$2cZ$i&jO!Q&c!Q![$3U![!^&c!_!c&c!c!i$3U!i#T&c#T#Z$3U#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$3ZZ$i&jO!Q&c!Q![$0O![!^&c!_!c&c!c!i$0O!i#T&c#T#Z$0O#Z#o&c#p;'S&c;'S;=`&w<%lO&c#S$4PR!Q![$4Y!c!i$4Y#T#Z$4Y#S$4]S!Q![$4Y!c!i$4Y#T#Z$4Y#q#r$0f(n$4lP;=`<%l$0O#1[$4z_!Y#)l$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$6U`#x(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;p$7c_$i&j(Wp(Z!b(a+4QOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$8qk$i&j(Wp(Z!b(T,2j$_#t(e$I[OY%ZYZ&cZr%Zrs&}st%Ztu$8buw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$8b![!^%Z!^!_*g!_!c%Z!c!}$8b!}#O%Z#O#P&c#P#R%Z#R#S$8b#S#T%Z#T#o$8b#o#p*g#p$g%Z$g;'S$8b;'S;=`$<l<%lO$8b+d$:qk$i&j(Wp(Z!b$_#tOY%ZYZ&cZr%Zrs&}st%Ztu$:fuw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$:f![!^%Z!^!_*g!_!c%Z!c!}$:f!}#O%Z#O#P&c#P#R%Z#R#S$:f#S#T%Z#T#o$:f#o#p*g#p$g%Z$g;'S$:f;'S;=`$<f<%lO$:f+d$<iP;=`<%l$:f07[$<oP;=`<%l$8b#Jf$<{X!_#Hb(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g,#x$=sa(y+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p#q$+e#q;'S%Z;'S;=`+a<%lO%Z)>v$?V_!^(CdvBr$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z?O$@a_!q7`$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$Aq|$i&j(Wp(Z!b'|0/l$]#t(T,2j(e$I[OX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr07[$D|k$i&j(Wp(Z!b'}0/l$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr",
        tokenizers: [iw, kw, xw, vw, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, Sw, new Qw("$S~RRtu[#O#Pg#S#T#|~_P#o#pb~gOx~~jVO#i!P#i#j!U#j#l!P#l#m!q#m;'S!P;'S;=`#v<%lO!P~!UO!U~~!XS!Q![!e!c!i!e#T#Z!e#o#p#Z~!hR!Q![!q!c!i!q#T#Z!q~!tR!Q![!}!c!i!}#T#Z!}~#QR!Q![!P!c!i!P#T#Z!P~#^R!Q![#g!c!i#g#T#Z#g~#jS!Q![#g!c!i#g#T#Z#g#q#r!P~#yP;=`<%l!P~$RO(c~~", 141, 340), new Qw("j~RQYZXz{^~^O(Q~~aP!P!Qd~iO(R~~", 25, 323)],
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
          get: ww => yw[ww] || -1
        }, {
          term: 343,
          get: ww => Rw[ww] || -1
        }, {
          term: 95,
          get: ww => Ow[ww] || -1
        }],
        tokenPrec: 15201
      });
    var Jw = Uw(55407),
      Vw = Uw(55385),
      rw = Uw(55391),
      Iw = Uw(55383);
    const Xw = [(0, Iw.v)("function ${name}(${params}) {\n\t${}\n}", {
        label: "function",
        detail: "definition",
        type: "keyword"
      }), (0, Iw.v)("for (let ${index} = 0; ${index} < ${bound}; ${index}++) {\n\t${}\n}", {
        label: "for",
        detail: "loop",
        type: "keyword"
      }), (0, Iw.v)("for (let ${name} of ${collection}) {\n\t${}\n}", {
        label: "for",
        detail: "of loop",
        type: "keyword"
      }), (0, Iw.v)("do {\n\t${}\n} while (${})", {
        label: "do",
        detail: "loop",
        type: "keyword"
      }), (0, Iw.v)("while (${}) {\n\t${}\n}", {
        label: "while",
        detail: "loop",
        type: "keyword"
      }), (0, Iw.v)("try {\n\t${}\n} catch (${error}) {\n\t${}\n}", {
        label: "try",
        detail: "/ catch block",
        type: "keyword"
      }), (0, Iw.v)("if (${}) {\n\t${}\n}", {
        label: "if",
        detail: "block",
        type: "keyword"
      }), (0, Iw.v)("if (${}) {\n\t${}\n} else {\n\t${}\n}", {
        label: "if",
        detail: "/ else block",
        type: "keyword"
      }), (0, Iw.v)("class ${name} {\n\tconstructor(${params}) {\n\t\t${}\n\t}\n}", {
        label: "class",
        detail: "definition",
        type: "keyword"
      }), (0, Iw.v)('import {${names}} from "${module}"\n${}', {
        label: "import",
        detail: "named",
        type: "keyword"
      }), (0, Iw.v)('import ${name} from "${module}"\n${}', {
        label: "import",
        detail: "default",
        type: "keyword"
      })],
      Nw = Xw.concat([(0, Iw.v)("interface ${name} {\n\t${}\n}", {
        label: "interface",
        detail: "definition",
        type: "keyword"
      }), (0, Iw.v)("type ${name} = ${type}", {
        label: "type",
        detail: "definition",
        type: "keyword"
      }), (0, Iw.v)("enum ${name} {\n\t${}\n}", {
        label: "enum",
        detail: "definition",
        type: "keyword"
      })]),
      bw = new Fw.n,
      wP = new Set(["Script", "Block", "FunctionExpression", "FunctionDeclaration", "ArrowFunction", "MethodDeclaration", "ForStatement"]);

    function PP(ww) {
      return (Pw, Uw) => {
        let Fw = Pw.node.getChild("VariableDefinition");
        return Fw && Uw(Fw, ww), !0
      }
    }
    const UP = ["FunctionDeclaration"],
      FP = {
        FunctionDeclaration: PP("function"),
        ClassDeclaration: PP("class"),
        ClassExpression: () => !0,
        EnumDeclaration: PP("constant"),
        TypeAliasDeclaration: PP("type"),
        NamespaceDeclaration: PP("namespace"),
        VariableDefinition(ww, Pw) {
          ww.matchContext(UP) || Pw(ww, "variable")
        },
        TypeDefinition(ww, Pw) {
          Pw(ww, "type")
        },
        __proto__: null
      };

    function DP(ww, Pw) {
      let Uw = bw.get(Pw);
      if (Uw) return Uw;
      let Dw = [],
        uw = !0;

      function jw(Pw, Uw) {
        let Fw = ww.sliceString(Pw.from, Pw.to);
        Dw.push({
          label: Fw,
          type: Uw
        })
      }
      return Pw.cursor(Fw.c.IncludeAnonymous).iterate((Pw => {
        if (uw) uw = !1;
        else if (Pw.name) {
          let ww = FP[Pw.name];
          if (ww && ww(Pw, jw) || wP.has(Pw.name)) return !1
        } else if (Pw.to - Pw.from > 8192) {
          for (let Uw of DP(ww, Pw.node)) Dw.push(Uw);
          return !1
        }
      })), bw.set(Pw, Dw), Dw
    }
    const uP = /^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/,
      jP = ["TemplateString", "String", "RegExp", "LineComment", "BlockComment", "VariableDefinition", "TypeDefinition", "Label", "PropertyDefinition", "PropertyName", "PrivatePropertyDefinition", "PrivatePropertyName", "JSXText", "JSXAttributeValue", "JSXOpenTag", "JSXCloseTag", "JSXSelfClosingTag", ".", "?."];

    function pP(ww) {
      let Pw = (0, Jw.sb)(ww.state).resolveInner(ww.pos, -1);
      if (jP.indexOf(Pw.name) > -1) return null;
      let Uw = "VariableName" == Pw.name || Pw.to - Pw.from < 20 && uP.test(ww.state.sliceDoc(Pw.from, Pw.to));
      if (!Uw && !ww.explicit) return null;
      let Fw = [];
      for (let Dw = Pw; Dw; Dw = Dw.parent) wP.has(Dw.name) && (Fw = Fw.concat(DP(ww.state.doc, Dw)));
      return {
        options: Fw,
        from: Uw ? Pw.from : ww.pos,
        validFor: uP
      }
    }
    const oP = Jw.g.define({
        name: "javascript",
        parser: Tw.configure({
          props: [Jw.Z.add({
            IfStatement: (0, Jw.s)({
              except: /^\s*({|else\b)/
            }),
            TryStatement: (0, Jw.s)({
              except: /^\s*({|catch\b|finally\b)/
            }),
            LabeledStatement: Jw.D,
            SwitchBody: ww => {
              let Pw = ww.textAfter,
                Uw = /^\s*\}/.test(Pw),
                Fw = /^\s*(case|default)\b/.test(Pw);
              return ww.baseIndent + (Uw ? 0 : Fw ? 1 : 2) * ww.unit
            },
            Block: (0, Jw.A)({
              closing: "}"
            }),
            ArrowFunction: ww => ww.baseIndent + ww.unit,
            "TemplateString BlockComment": () => null,
            "Statement Property": (0, Jw.s)({
              except: /^\s*{/
            }),
            JSXElement(ww) {
              let Pw = /^\s*<\//.test(ww.textAfter);
              return ww.lineIndent(ww.node.from) + (Pw ? 0 : ww.unit)
            },
            JSXEscape(ww) {
              let Pw = /\s*\}/.test(ww.textAfter);
              return ww.lineIndent(ww.node.from) + (Pw ? 0 : ww.unit)
            },
            "JSXOpenTag JSXSelfClosingTag": ww => ww.column(ww.node.from) + ww.unit
          }), Jw.P.add({
            "Block ClassBody SwitchBody EnumBody ObjectExpression ArrayExpression ObjectType": Jw.J,
            BlockComment: ww => ({
              from: ww.from + 2,
              to: ww.to - 2
            }),
            JSXElement(ww) {
              let Pw = ww.firstChild;
              if (!Pw || "JSXSelfClosingTag" == Pw.name) return null;
              let Uw = ww.lastChild;
              return {
                from: Pw.to,
                to: Uw.type.isError ? ww.to : Uw.from
              }
            },
            "JSXSelfClosingTag JSXOpenTag"(ww) {
              var Pw;
              let Uw = null === (Pw = ww.firstChild) || void 0 === Pw ? void 0 : Pw.nextSibling,
                Fw = ww.lastChild;
              return !Uw || Uw.type.isError ? null : {
                from: Uw.to,
                to: Fw.type.isError ? ww.to : Fw.from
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
      LP = {
        test: ww => /^JSX/.test(ww.name),
        facet: (0, Jw.y)({
          commentTokens: {
            block: {
              open: "{/*",
              close: "*/}"
            }
          }
        })
      },
      KP = oP.configure({
        dialect: "ts"
      }, "typescript"),
      tP = oP.configure({
        dialect: "jsx",
        props: [Jw.ib.add((ww => ww.isTop ? [LP] : void 0))]
      }),
      eP = oP.configure({
        dialect: "jsx ts",
        props: [Jw.ib.add((ww => ww.isTop ? [LP] : void 0))]
      }, "typescript");
    let QP = ww => ({
      label: ww,
      type: "keyword"
    });
    const hP = "break case const continue default delete export extends false finally in instanceof let new return static super switch this throw true typeof var yield".split(" ").map(QP),
      EP = hP.concat(["declare", "implements", "private", "protected", "public"].map(QP));

    function ZP() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        Pw = ww.jsx ? ww.typescript ? eP : tP : ww.typescript ? KP : oP,
        Uw = ww.typescript ? Nw.concat(EP) : Xw.concat(hP);
      return new Jw.k(Pw, [oP.data.of({
        autocomplete: (0, Iw.u)(jP, (0, Iw.m)(Uw))
      }), oP.data.of({
        autocomplete: pP
      }), ww.jsx ? nP : []])
    }

    function gP(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ww.length;
      for (let Fw = null === Pw || void 0 === Pw ? void 0 : Pw.firstChild; Fw; Fw = Fw.nextSibling)
        if ("JSXIdentifier" == Fw.name || "JSXBuiltin" == Fw.name || "JSXNamespacedName" == Fw.name || "JSXMemberExpression" == Fw.name) return ww.sliceString(Fw.from, Math.min(Fw.to, Uw));
      return ""
    }
    const WP = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      nP = rw.l.inputHandler.of(((ww, Pw, Uw, Fw, Dw) => {
        if ((WP ? ww.composing : ww.compositionStarted) || ww.state.readOnly || Pw != Uw || ">" != Fw && "/" != Fw || !oP.isActiveAt(ww.state, Pw, -1)) return !1;
        let uw = Dw(),
          {
            state: jw
          } = uw,
          pw = jw.changeByRange((ww => {
            var Pw;
            let Uw, {
                head: Dw
              } = ww,
              uw = (0, Jw.sb)(jw).resolveInner(Dw - 1, -1);
            if ("JSXStartTag" == uw.name && (uw = uw.parent), jw.doc.sliceString(Dw - 1, Dw) != Fw || "JSXAttributeValue" == uw.name && uw.to > Dw);
            else {
              if (">" == Fw && "JSXFragmentTag" == uw.name) return {
                range: ww,
                changes: {
                  from: Dw,
                  insert: "</>"
                }
              };
              if ("/" == Fw && "JSXStartCloseTag" == uw.name) {
                let ww = uw.parent,
                  Fw = ww.parent;
                if (Fw && ww.from == Dw - 2 && ((Uw = gP(jw.doc, Fw.firstChild, Dw)) || "JSXFragmentTag" == (null === (Pw = Fw.firstChild) || void 0 === Pw ? void 0 : Pw.name))) {
                  let ww = `${Uw}>`;
                  return {
                    range: Vw.j.cursor(Dw + ww.length, -1),
                    changes: {
                      from: Dw,
                      insert: ww
                    }
                  }
                }
              } else if (">" == Fw) {
                let Pw = function(ww) {
                  for (;;) {
                    if ("JSXOpenTag" == ww.name || "JSXSelfClosingTag" == ww.name || "JSXFragmentTag" == ww.name) return ww;
                    if ("JSXEscape" == ww.name || !ww.parent) return null;
                    ww = ww.parent
                  }
                }(uw);
                if (Pw && "JSXOpenTag" == Pw.name && !/^\/?>|^<\//.test(jw.doc.sliceString(Dw, Dw + 2)) && (Uw = gP(jw.doc, Pw, Dw))) return {
                  range: ww,
                  changes: {
                    from: Dw,
                    insert: `</${Uw}>`
                  }
                }
              }
            }
            return {
              range: ww
            }
          }));
        return !pw.changes.empty && (ww.dispatch([uw, jw.update(pw, {
          userEvent: "input.complete",
          scrollIntoView: !0
        })]), !0)
      }))
  },
  55407: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      A: () => yw,
      D: () => Ow,
      H: () => nP,
      J: () => Xw,
      L: () => KP,
      P: () => Iw,
      R: () => gw,
      T: () => Bw,
      V: () => Yw,
      Z: () => iw,
      ab: () => Vw,
      b: () => aP,
      e: () => Sw,
      eb: () => zw,
      fb: () => fw,
      g: () => hw,
      hb: () => OP,
      ib: () => tw,
      k: () => Mw,
      mb: () => HP,
      o: () => vP,
      ob: () => Zw,
      s: () => Tw,
      sb: () => Ew,
      v: () => mP,
      y: () => Kw
    });
    var Fw, Dw = Uw(55411),
      uw = Uw(55385),
      jw = Uw(55391),
      pw = Uw(55420),
      ow = Uw(55399);
    const Lw = new Dw.f;

    function Kw(ww) {
      return uw.p.define({
        combine: ww ? Pw => Pw.concat(ww) : void 0
      })
    }
    const tw = new Dw.f;
    class ew {
      constructor(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this.data = ww, this.name = Fw, uw.n.prototype.hasOwnProperty("tree") || Object.defineProperty(uw.n.prototype, "tree", {
          get() {
            return Ew(this)
          }
        }), this.parser = Pw, this.extension = [qw.of(this), uw.n.languageData.of(((ww, Pw, Uw) => {
          let Fw = Qw(ww, Pw, Uw),
            Dw = Fw.type.prop(Lw);
          if (!Dw) return [];
          let uw = ww.facet(Dw),
            jw = Fw.type.prop(tw);
          if (jw) {
            let Dw = Fw.resolve(Pw - Fw.from, Uw);
            for (let Pw of jw)
              if (Pw.test(Dw, ww)) {
                let Uw = ww.facet(Pw.facet);
                return "replace" == Pw.type ? Uw : Uw.concat(uw)
              }
          }
          return uw
        }))].concat(Uw)
      }
      isActiveAt(ww, Pw) {
        return Qw(ww, Pw, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1).type.prop(Lw) == this.data
      }
      findRegions(ww) {
        let Pw = ww.facet(qw);
        if ((null === Pw || void 0 === Pw ? void 0 : Pw.data) == this.data) return [{
          from: 0,
          to: ww.doc.length
        }];
        if (!Pw || !Pw.allowsNesting) return [];
        let Uw = [],
          Fw = (ww, Pw) => {
            if (ww.prop(Lw) == this.data) return void Uw.push({
              from: Pw,
              to: Pw + ww.length
            });
            let uw = ww.prop(Dw.f.mounted);
            if (uw) {
              if (uw.tree.prop(Lw) == this.data) {
                if (uw.overlay)
                  for (let ww of uw.overlay) Uw.push({
                    from: ww.from + Pw,
                    to: ww.to + Pw
                  });
                else Uw.push({
                  from: Pw,
                  to: Pw + ww.length
                });
                return
              }
              if (uw.overlay) {
                let ww = Uw.length;
                if (Fw(uw.tree, uw.overlay[0].from + Pw), Uw.length > ww) return
              }
            }
            for (let Uw = 0; Uw < ww.children.length; Uw++) {
              let uw = ww.children[Uw];
              uw instanceof Dw.u && Fw(uw, ww.positions[Uw] + Pw)
            }
          };
        return Fw(Ew(ww), 0), Uw
      }
      get allowsNesting() {
        return !0
      }
    }

    function Qw(ww, Pw, Uw) {
      let Fw = ww.facet(qw),
        uw = Ew(ww).topNode;
      if (!Fw || Fw.allowsNesting)
        for (let jw = uw; jw; jw = jw.enter(Pw, Uw, Dw.c.ExcludeBuffers | Dw.c.EnterBracketed)) jw.type.isTop && (uw = jw);
      return uw
    }
    ew.setState = uw.H.define();
    class hw extends ew {
      constructor(ww, Pw, Uw) {
        super(ww, Pw, [], Uw), this.parser = Pw
      }
      static define(ww) {
        let Pw = Kw(ww.languageData);
        return new hw(Pw, ww.parser.configure({
          props: [Lw.add((ww => ww.isTop ? Pw : void 0))]
        }), ww.name)
      }
      configure(ww, Pw) {
        return new hw(this.data, this.parser.configure(ww), Pw || this.name)
      }
      get allowsNesting() {
        return this.parser.hasWrappers()
      }
    }

    function Ew(ww) {
      let Pw = ww.field(ew.state, !1);
      return Pw ? Pw.tree : Dw.u.empty
    }

    function Zw(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ww.doc.length;
      var Uw;
      return (null === (Uw = ww.field(ew.state, !1)) || void 0 === Uw ? void 0 : Uw.context.isDone(Pw)) || !1
    }

    function gw(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ww.viewport.to,
        Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        Fw = function(ww, Pw) {
          let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
          var Fw;
          let Dw = null === (Fw = ww.field(ew.state, !1)) || void 0 === Fw ? void 0 : Fw.context;
          if (!Dw) return null;
          let uw = Dw.viewport;
          Dw.updateViewport({
            from: 0,
            to: Pw
          });
          let jw = Dw.isDone(Pw) || Dw.work(Uw, Pw) ? Dw.tree : null;
          return Dw.updateViewport(uw), jw
        }(ww.state, Pw, Uw);
      return Fw != Ew(ww.state) && ww.dispatch({}), !!Fw
    }
    class Ww {
      constructor(ww) {
        this.doc = ww, this.cursorPos = 0, this.string = "", this.cursor = ww.iter()
      }
      get length() {
        return this.doc.length
      }
      syncTo(ww) {
        return this.string = this.cursor.next(ww - this.cursorPos).value, this.cursorPos = ww + this.string.length, this.cursorPos - this.string.length
      }
      chunk(ww) {
        return this.syncTo(ww), this.string
      }
      get lineChunks() {
        return !0
      }
      read(ww, Pw) {
        let Uw = this.cursorPos - this.string.length;
        return ww < Uw || Pw >= this.cursorPos ? this.doc.sliceString(ww, Pw) : this.string.slice(ww - Uw, Pw - Uw)
      }
    }
    let nw = null;
    class sw {
      constructor(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          Fw = arguments.length > 3 ? arguments[3] : void 0,
          Dw = arguments.length > 4 ? arguments[4] : void 0,
          uw = arguments.length > 5 ? arguments[5] : void 0,
          jw = arguments.length > 6 ? arguments[6] : void 0,
          pw = arguments.length > 7 ? arguments[7] : void 0;
        this.parser = ww, this.state = Pw, this.fragments = Uw, this.tree = Fw, this.treeLen = Dw, this.viewport = uw, this.skipped = jw, this.scheduleOn = pw, this.parse = null, this.tempSkipped = []
      }
      static create(ww, Pw, Uw) {
        return new sw(ww, Pw, [], Dw.u.empty, 0, Uw, [], null)
      }
      startParse() {
        return this.parser.startParse(new Ww(this.state.doc), this.fragments)
      }
      work(ww, Pw) {
        return null != Pw && Pw >= this.state.doc.length && (Pw = void 0), this.tree != Dw.u.empty && this.isDone(null !== Pw && void 0 !== Pw ? Pw : this.state.doc.length) ? (this.takeTree(), !0) : this.withContext((() => {
          var Uw;
          if ("number" == typeof ww) {
            let Pw = Date.now() + ww;
            ww = () => Date.now() > Pw
          }
          for (this.parse || (this.parse = this.startParse()), null != Pw && (null == this.parse.stoppedAt || this.parse.stoppedAt > Pw) && Pw < this.state.doc.length && this.parse.stopAt(Pw);;) {
            let Fw = this.parse.advance();
            if (Fw) {
              if (this.fragments = this.withoutTempSkipped(Dw.q.addTree(Fw, this.fragments, null != this.parse.stoppedAt)), this.treeLen = null !== (Uw = this.parse.stoppedAt) && void 0 !== Uw ? Uw : this.state.doc.length, this.tree = Fw, this.parse = null, !(this.treeLen < (null !== Pw && void 0 !== Pw ? Pw : this.state.doc.length))) return !0;
              this.parse = this.startParse()
            }
            if (ww()) return !1
          }
        }))
      }
      takeTree() {
        let ww, Pw;
        this.parse && (ww = this.parse.parsedPos) >= this.treeLen && ((null == this.parse.stoppedAt || this.parse.stoppedAt > ww) && this.parse.stopAt(ww), this.withContext((() => {
          for (; !(Pw = this.parse.advance()););
        })), this.treeLen = ww, this.tree = Pw, this.fragments = this.withoutTempSkipped(Dw.q.addTree(this.tree, this.fragments, !0)), this.parse = null)
      }
      withContext(ww) {
        let Pw = nw;
        nw = this;
        try {
          return ww()
        } finally {
          nw = Pw
        }
      }
      withoutTempSkipped(ww) {
        for (let Pw; Pw = this.tempSkipped.pop();) ww = aw(ww, Pw.from, Pw.to);
        return ww
      }
      changes(ww, Pw) {
        let {
          fragments: Uw,
          tree: Fw,
          treeLen: uw,
          viewport: jw,
          skipped: pw
        } = this;
        if (this.takeTree(), !ww.empty) {
          let Pw = [];
          if (ww.iterChangedRanges(((ww, Uw, Fw, Dw) => Pw.push({
              fromA: ww,
              toA: Uw,
              fromB: Fw,
              toB: Dw
            }))), Uw = Dw.q.applyChanges(Uw, Pw), Fw = Dw.u.empty, uw = 0, jw = {
              from: ww.mapPos(jw.from, -1),
              to: ww.mapPos(jw.to, 1)
            }, this.skipped.length) {
            pw = [];
            for (let Pw of this.skipped) {
              let Uw = ww.mapPos(Pw.from, 1),
                Fw = ww.mapPos(Pw.to, -1);
              Uw < Fw && pw.push({
                from: Uw,
                to: Fw
              })
            }
          }
        }
        return new sw(this.parser, Pw, Uw, Fw, uw, jw, pw, this.scheduleOn)
      }
      updateViewport(ww) {
        if (this.viewport.from == ww.from && this.viewport.to == ww.to) return !1;
        this.viewport = ww;
        let Pw = this.skipped.length;
        for (let Uw = 0; Uw < this.skipped.length; Uw++) {
          let {
            from: Pw,
            to: Fw
          } = this.skipped[Uw];
          Pw < ww.to && Fw > ww.from && (this.fragments = aw(this.fragments, Pw, Fw), this.skipped.splice(Uw--, 1))
        }
        return !(this.skipped.length >= Pw) && (this.reset(), !0)
      }
      reset() {
        this.parse && (this.takeTree(), this.parse = null)
      }
      skipUntilInView(ww, Pw) {
        this.skipped.push({
          from: ww,
          to: Pw
        })
      }
      static getSkippingParser(ww) {
        return new class extends Dw.p {
          createParse(Pw, Uw, Fw) {
            let uw = Fw[0].from,
              jw = Fw[Fw.length - 1].to;
            return {
              parsedPos: uw,
              advance() {
                let Pw = nw;
                if (Pw) {
                  for (let ww of Fw) Pw.tempSkipped.push(ww);
                  ww && (Pw.scheduleOn = Pw.scheduleOn ? Promise.all([Pw.scheduleOn, ww]) : ww)
                }
                return this.parsedPos = jw, new Dw.u(Dw.j.none, [], [], jw - uw)
              },
              stoppedAt: null,
              stopAt() {}
            }
          }
        }
      }
      isDone(ww) {
        ww = Math.min(ww, this.state.doc.length);
        let Pw = this.fragments;
        return this.treeLen >= ww && Pw.length && 0 == Pw[0].from && Pw[0].to >= ww
      }
      static get() {
        return nw
      }
    }

    function aw(ww, Pw, Uw) {
      return Dw.q.applyChanges(ww, [{
        fromA: Pw,
        toA: Uw,
        fromB: Pw,
        toB: Uw
      }])
    }
    class Aw {
      constructor(ww) {
        this.context = ww, this.tree = ww.tree
      }
      apply(ww) {
        if (!ww.docChanged && this.tree == this.context.tree) return this;
        let Pw = this.context.changes(ww.changes, ww.state),
          Uw = this.context.treeLen == ww.startState.doc.length ? void 0 : Math.max(ww.changes.mapPos(this.context.treeLen), Pw.viewport.to);
        return Pw.work(20, Uw) || Pw.takeTree(), new Aw(Pw)
      }
      static init(ww) {
        let Pw = Math.min(3e3, ww.doc.length),
          Uw = sw.create(ww.facet(qw).parser, ww, {
            from: 0,
            to: Pw
          });
        return Uw.work(20, Pw) || Uw.takeTree(), new Aw(Uw)
      }
    }
    ew.state = uw.K.define({
      create: Aw.init,
      update(ww, Pw) {
        for (let Uw of Pw.effects)
          if (Uw.is(ew.setState)) return Uw.value;
        return Pw.startState.facet(qw) != Pw.state.facet(qw) ? Aw.init(Pw.state) : ww.apply(Pw)
      }
    });
    let lw = ww => {
      let Pw = setTimeout((() => ww()), 500);
      return () => clearTimeout(Pw)
    };
    "undefined" != typeof requestIdleCallback && (lw = ww => {
      let Pw = -1,
        Uw = setTimeout((() => {
          Pw = requestIdleCallback(ww, {
            timeout: 400
          })
        }), 100);
      return () => Pw < 0 ? clearTimeout(Uw) : cancelIdleCallback(Pw)
    });
    const dw = "undefined" != typeof navigator && (null === (Fw = navigator.scheduling) || void 0 === Fw ? void 0 : Fw.isInputPending) ? () => navigator.scheduling.isInputPending() : null,
      Hw = jw.p.fromClass(class {
        constructor(ww) {
          this.view = ww, this.working = null, this.workScheduled = 0, this.chunkEnd = -1, this.chunkBudget = -1, this.work = this.work.bind(this), this.scheduleWork()
        }
        update(ww) {
          let Pw = this.view.state.field(ew.state).context;
          (Pw.updateViewport(ww.view.viewport) || this.view.viewport.to > Pw.treeLen) && this.scheduleWork(), (ww.docChanged || ww.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()), this.checkAsyncSchedule(Pw)
        }
        scheduleWork() {
          if (this.working) return;
          let {
            state: ww
          } = this.view, Pw = ww.field(ew.state);
          Pw.tree == Pw.context.tree && Pw.context.isDone(ww.doc.length) || (this.working = lw(this.work))
        }
        work(ww) {
          this.working = null;
          let Pw = Date.now();
          if (this.chunkEnd < Pw && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = Pw + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0) return;
          let {
            state: Uw,
            viewport: {
              to: Fw
            }
          } = this.view, Dw = Uw.field(ew.state);
          if (Dw.tree == Dw.context.tree && Dw.context.isDone(Fw + 1e5)) return;
          let uw = Date.now() + Math.min(this.chunkBudget, 100, ww && !dw ? Math.max(25, ww.timeRemaining() - 5) : 1e9),
            jw = Dw.context.treeLen < Fw && Uw.doc.length > Fw + 1e3,
            pw = Dw.context.work((() => dw && dw() || Date.now() > uw), Fw + (jw ? 0 : 1e5));
          this.chunkBudget -= Date.now() - Pw, (pw || this.chunkBudget <= 0) && (Dw.context.takeTree(), this.view.dispatch({
            effects: ew.setState.of(new Aw(Dw.context))
          })), this.chunkBudget > 0 && (!pw || jw) && this.scheduleWork(), this.checkAsyncSchedule(Dw.context)
        }
        checkAsyncSchedule(ww) {
          ww.scheduleOn && (this.workScheduled++, ww.scheduleOn.then((() => this.scheduleWork())).catch((ww => (0, jw.Z)(this.view.state, ww))).then((() => this.workScheduled--)), ww.scheduleOn = null)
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
      qw = uw.p.define({
        combine: ww => ww.length ? ww[0] : null,
        enables: ww => [ew.state, Hw, jw.l.contentAttributes.compute([ww], (Pw => {
          let Uw = Pw.facet(ww);
          return Uw && Uw.name ? {
            "data-language": Uw.name
          } : {}
        }))]
      });
    class Mw {
      constructor(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        this.language = ww, this.support = Pw, this.extension = [ww, Pw]
      }
    }
    const mw = uw.p.define(),
      fw = uw.p.define({
        combine: ww => {
          if (!ww.length) return "  ";
          let Pw = ww[0];
          if (!Pw || /\S/.test(Pw) || Array.from(Pw).some((ww => ww != Pw[0]))) throw new Error("Invalid indent unit: " + JSON.stringify(ww[0]));
          return Pw
        }
      });

    function Bw(ww) {
      let Pw = ww.facet(fw);
      return 9 == Pw.charCodeAt(0) ? ww.tabSize * Pw.length : Pw.length
    }

    function zw(ww, Pw) {
      let Uw = "",
        Fw = ww.tabSize,
        Dw = ww.facet(fw)[0];
      if ("\t" == Dw) {
        for (; Pw >= Fw;) Uw += "\t", Pw -= Fw;
        Dw = " "
      }
      for (let uw = 0; uw < Pw; uw++) Uw += Dw;
      return Uw
    }

    function Yw(ww, Pw) {
      ww instanceof uw.n && (ww = new Sw(ww));
      for (let Fw of ww.state.facet(mw)) {
        let Uw = Fw(ww, Pw);
        if (void 0 !== Uw) return Uw
      }
      let Uw = Ew(ww.state);
      return Uw.length >= Pw ? function(ww, Pw, Uw) {
        let Fw = Pw.resolveStack(Uw),
          Dw = Pw.resolveInner(Uw, -1).resolve(Uw, 0).enterUnfinishedNodesBefore(Uw);
        if (Dw != Fw.node) {
          let ww = [];
          for (let Pw = Dw; Pw && !(Pw.from < Fw.node.from || Pw.to > Fw.node.to || Pw.from == Fw.node.from && Pw.type == Fw.node.type); Pw = Pw.parent) ww.push(Pw);
          for (let Pw = ww.length - 1; Pw >= 0; Pw--) Fw = {
            node: ww[Pw],
            next: Fw
          }
        }
        return kw(Fw, ww, Uw)
      }(ww, Uw, Pw) : null
    }
    class Sw {
      constructor(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.state = ww, this.options = Pw, this.unit = Bw(ww)
      }
      lineAt(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Uw = this.state.doc.lineAt(ww),
          {
            simulateBreak: Fw,
            simulateDoubleBreak: Dw
          } = this.options;
        return null != Fw && Fw >= Uw.from && Fw <= Uw.to ? Dw && Fw == ww ? {
          text: "",
          from: ww
        } : (Pw < 0 ? Fw < ww : Fw <= ww) ? {
          text: Uw.text.slice(Fw - Uw.from),
          from: Fw
        } : {
          text: Uw.text.slice(0, Fw - Uw.from),
          from: Uw.from
        } : Uw
      }
      textAfterPos(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        if (this.options.simulateDoubleBreak && ww == this.options.simulateBreak) return "";
        let {
          text: Uw,
          from: Fw
        } = this.lineAt(ww, Pw);
        return Uw.slice(ww - Fw, Math.min(Uw.length, ww + 100 - Fw))
      }
      column(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: Uw,
            from: Fw
          } = this.lineAt(ww, Pw),
          Dw = this.countColumn(Uw, ww - Fw),
          uw = this.options.overrideIndentation ? this.options.overrideIndentation(Fw) : -1;
        return uw > -1 && (Dw += uw - this.countColumn(Uw, Uw.search(/\S|$/))), Dw
      }
      countColumn(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ww.length;
        return (0, uw.Y)(ww, this.state.tabSize, Pw)
      }
      lineIndent(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: Uw,
            from: Fw
          } = this.lineAt(ww, Pw),
          Dw = this.options.overrideIndentation;
        if (Dw) {
          let ww = Dw(Fw);
          if (ww > -1) return ww
        }
        return this.countColumn(Uw, Uw.search(/\S|$/))
      }
      get simulatedBreak() {
        return this.options.simulateBreak || null
      }
    }
    const iw = new Dw.f;

    function kw(ww, Pw, Uw) {
      for (let Fw = ww; Fw; Fw = Fw.next) {
        let ww = xw(Fw.node);
        if (ww) return ww(vw.create(Pw, Uw, Fw))
      }
      return 0
    }

    function xw(ww) {
      let Pw = ww.type.prop(iw);
      if (Pw) return Pw;
      let Uw, Fw = ww.firstChild;
      if (Fw && (Uw = Fw.type.prop(Dw.f.closedBy))) {
        let Pw = ww.lastChild,
          Fw = Pw && Uw.indexOf(Pw.name) > -1;
        return ww => Rw(ww, !0, 1, void 0, Fw && ! function(ww) {
          return ww.pos == ww.options.simulateBreak && ww.options.simulateDoubleBreak
        }(ww) ? Pw.from : void 0)
      }
      return null == ww.parent ? Gw : null
    }

    function Gw() {
      return 0
    }
    class vw extends Sw {
      constructor(ww, Pw, Uw) {
        super(ww.state, ww.options), this.base = ww, this.pos = Pw, this.context = Uw
      }
      get node() {
        return this.context.node
      }
      static create(ww, Pw, Uw) {
        return new vw(ww, Pw, Uw)
      }
      get textAfter() {
        return this.textAfterPos(this.pos)
      }
      get baseIndent() {
        return this.baseIndentFor(this.node)
      }
      baseIndentFor(ww) {
        let Pw = this.state.doc.lineAt(ww.from);
        for (;;) {
          let Uw = ww.resolve(Pw.from);
          for (; Uw.parent && Uw.parent.from == Uw.from;) Uw = Uw.parent;
          if (Cw(Uw, ww)) break;
          Pw = this.state.doc.lineAt(Uw.from)
        }
        return this.lineIndent(Pw.from)
      }
      continue () {
        return kw(this.context.next, this.base, this.pos)
      }
    }

    function Cw(ww, Pw) {
      for (let Uw = Pw; Uw; Uw = Uw.parent)
        if (ww == Uw) return !0;
      return !1
    }

    function yw(ww) {
      let {
        closing: Pw,
        align: Uw = !0,
        units: Fw = 1
      } = ww;
      return ww => Rw(ww, Uw, Fw, Pw)
    }

    function Rw(ww, Pw, Uw, Fw, Dw) {
      let uw = ww.textAfter,
        jw = uw.match(/^\s*/)[0].length,
        pw = Fw && uw.slice(jw, jw + Fw.length) == Fw || Dw == ww.pos + jw,
        ow = Pw ? function(ww) {
          let Pw = ww.node,
            Uw = Pw.childAfter(Pw.from),
            Fw = Pw.lastChild;
          if (!Uw) return null;
          let Dw = ww.options.simulateBreak,
            uw = ww.state.doc.lineAt(Uw.from),
            jw = null == Dw || Dw <= uw.from ? uw.to : Math.min(uw.to, Dw);
          for (let pw = Uw.to;;) {
            let ww = Pw.childAfter(pw);
            if (!ww || ww == Fw) return null;
            if (!ww.type.isSkipped) {
              if (ww.from >= jw) return null;
              let Pw = /^ */.exec(uw.text.slice(Uw.to - uw.from))[0].length;
              return {
                from: Uw.from,
                to: Uw.to + Pw
              }
            }
            pw = ww.to
          }
        }(ww) : null;
      return ow ? pw ? ww.column(ow.from) : ww.column(ow.to) : ww.baseIndent + (pw ? 0 : ww.unit * Uw)
    }
    const Ow = ww => ww.baseIndent;

    function Tw() {
      let {
        except: ww,
        units: Pw = 1
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return Uw => {
        let Fw = ww && ww.test(Uw.textAfter);
        return Uw.baseIndent + (Fw ? 0 : Pw * Uw.unit)
      }
    }
    const Jw = 200;

    function Vw() {
      return uw.n.transactionFilter.of((ww => {
        if (!ww.docChanged || !ww.isUserEvent("input.type") && !ww.isUserEvent("input.complete")) return ww;
        let Pw = ww.startState.languageDataAt("indentOnInput", ww.startState.selection.main.head);
        if (!Pw.length) return ww;
        let Uw = ww.newDoc,
          {
            head: Fw
          } = ww.newSelection.main,
          Dw = Uw.lineAt(Fw);
        if (Fw > Dw.from + Jw) return ww;
        let uw = Uw.sliceString(Dw.from, Fw);
        if (!Pw.some((ww => ww.test(uw)))) return ww;
        let {
          state: jw
        } = ww, pw = -1, ow = [];
        for (let {
            head: Lw
          }
          of jw.selection.Le) {
          let ww = jw.doc.lineAt(Lw);
          if (ww.from == pw) continue;
          pw = ww.from;
          let Pw = Yw(jw, ww.from);
          if (null == Pw) continue;
          let Uw = /^\s*/.exec(ww.text)[0],
            Fw = zw(jw, Pw);
          Uw != Fw && ow.push({
            from: ww.from,
            to: ww.from + Uw.length,
            insert: Fw
          })
        }
        return ow.length ? [ww, {
          changes: ow,
          sequential: !0
        }] : ww
      }))
    }
    const rw = uw.p.define(),
      Iw = new Dw.f;

    function Xw(ww) {
      let Pw = ww.firstChild,
        Uw = ww.lastChild;
      return Pw && Pw.to < Uw.from ? {
        from: Pw.to,
        to: Uw.type.isError ? ww.to : Uw.from
      } : null
    }

    function Nw(ww) {
      let Pw = ww.lastChild;
      return Pw && Pw.to == ww.to && Pw.type.isError
    }

    function bw(ww, Pw, Uw) {
      for (let Fw of ww.facet(rw)) {
        let Dw = Fw(ww, Pw, Uw);
        if (Dw) return Dw
      }
      return function(ww, Pw, Uw) {
        let Fw = Ew(ww);
        if (Fw.length < Uw) return null;
        let Dw = null;
        for (let uw = Fw.resolveStack(Uw, 1); uw; uw = uw.next) {
          let jw = uw.node;
          if (jw.to <= Uw || jw.from > Uw) continue;
          if (Dw && jw.from < Pw) break;
          let pw = jw.type.prop(Iw);
          if (pw && (jw.to < Fw.length - 50 || Fw.length == ww.doc.length || !Nw(jw))) {
            let Fw = pw(jw, ww);
            Fw && Fw.from <= Uw && Fw.from >= Pw && Fw.to > Uw && (Dw = Fw)
          }
        }
        return Dw
      }(ww, Pw, Uw)
    }

    function wP(ww, Pw) {
      let Uw = Pw.mapPos(ww.from, 1),
        Fw = Pw.mapPos(ww.to, -1);
      return Uw >= Fw ? void 0 : {
        from: Uw,
        to: Fw
      }
    }
    const PP = uw.H.define({
        map: wP
      }),
      UP = uw.H.define({
        map: wP
      });

    function FP(ww) {
      let Pw = [];
      for (let {
          head: Uw
        }
        of ww.state.selection.Le) Pw.some((ww => ww.from <= Uw && ww.to >= Uw)) || Pw.push(ww.lineBlockAt(Uw));
      return Pw
    }
    const DP = uw.K.define({
      create: () => jw.e.none,
      update(ww, Pw) {
        Pw.isUserEvent("delete") && Pw.changes.iterChangedRanges(((Pw, Uw) => ww = uP(ww, Pw, Uw))), ww = ww.map(Pw.changes);
        for (let Uw of Pw.effects)
          if (Uw.is(PP) && !pP(ww, Uw.value.from, Uw.value.to)) {
            let {
              preparePlaceholder: Fw
            } = Pw.state.facet(eP), Dw = Fw ? jw.e.replace({
              widget: new ZP(Fw(Pw.state, Uw.value))
            }) : EP;
            ww = ww.update({
              add: [Dw.range(Uw.value.from, Uw.value.to)]
            })
          } else Uw.is(UP) && (ww = ww.update({
            filter: (ww, Pw) => Uw.value.from != ww || Uw.value.to != Pw,
            filterFrom: Uw.value.from,
            filterTo: Uw.value.to
          }));
        return Pw.selection && (ww = uP(ww, Pw.selection.main.head)), ww
      },
      provide: ww => jw.l.cD.from(ww),
      toJSON(ww, Pw) {
        let Uw = [];
        return ww.between(0, Pw.doc.length, ((ww, Pw) => {
          Uw.push(ww, Pw)
        })), Uw
      },
      fromJSON(ww) {
        if (!Array.isArray(ww) || ww.length % 2) throw new RangeError("Invalid JSON for fold state");
        let Pw = [];
        for (let Uw = 0; Uw < ww.length;) {
          let Fw = ww[Uw++],
            Dw = ww[Uw++];
          if ("number" != typeof Fw || "number" != typeof Dw) throw new RangeError("Invalid JSON for fold state");
          Pw.push(EP.range(Fw, Dw))
        }
        return jw.e.set(Pw, !0)
      }
    });

    function uP(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Pw,
        Fw = !1;
      return ww.between(Pw, Uw, ((ww, Dw) => {
        ww < Uw && Dw > Pw && (Fw = !0)
      })), Fw ? ww.update({
        filterFrom: Pw,
        filterTo: Uw,
        filter: (ww, Fw) => ww >= Uw || Fw <= Pw
      }) : ww
    }

    function jP(ww, Pw, Uw) {
      var Fw;
      let Dw = null;
      return null === (Fw = ww.field(DP, !1)) || void 0 === Fw || Fw.between(Pw, Uw, ((ww, Pw) => {
        (!Dw || Dw.from > ww) && (Dw = {
          from: ww,
          to: Pw
        })
      })), Dw
    }

    function pP(ww, Pw, Uw) {
      let Fw = !1;
      return ww.between(Pw, Pw, ((ww, Dw) => {
        ww == Pw && Dw == Uw && (Fw = !0)
      })), Fw
    }

    function oP(ww, Pw) {
      return ww.field(DP, !1) ? Pw : Pw.concat(uw.H.appendConfig.of(QP()))
    }

    function LP(ww, Pw) {
      let Uw = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
        Fw = ww.state.doc.lineAt(Pw.from).number,
        Dw = ww.state.doc.lineAt(Pw.to).number;
      return jw.l.announce.of(`${ww.state.phrase(Uw?"Folded lines":"Unfolded lines")} ${Fw} ${ww.state.phrase("to")} ${Dw}.`)
    }
    const KP = [{
        key: "Ctrl-Shift-[",
        mac: "Cmd-Alt-[",
        run: ww => {
          for (let Pw of FP(ww)) {
            let Uw = bw(ww.state, Pw.from, Pw.to);
            if (Uw) return ww.dispatch({
              effects: oP(ww.state, [PP.of(Uw), LP(ww, Uw)])
            }), !0
          }
          return !1
        }
      }, {
        key: "Ctrl-Shift-]",
        mac: "Cmd-Alt-]",
        run: ww => {
          if (!ww.state.field(DP, !1)) return !1;
          let Pw = [];
          for (let Uw of FP(ww)) {
            let Fw = jP(ww.state, Uw.from, Uw.to);
            Fw && Pw.push(UP.of(Fw), LP(ww, Fw, !1))
          }
          return Pw.length && ww.dispatch({
            effects: Pw
          }), Pw.length > 0
        }
      }, {
        key: "Ctrl-Alt-[",
        run: ww => {
          let {
            state: Pw
          } = ww, Uw = [];
          for (let Fw = 0; Fw < Pw.doc.length;) {
            let Dw = ww.lineBlockAt(Fw),
              uw = bw(Pw, Dw.from, Dw.to);
            uw && Uw.push(PP.of(uw)), Fw = (uw ? ww.lineBlockAt(uw.to) : Dw).to + 1
          }
          return Uw.length && ww.dispatch({
            effects: oP(ww.state, Uw)
          }), !!Uw.length
        }
      }, {
        key: "Ctrl-Alt-]",
        run: ww => {
          let Pw = ww.state.field(DP, !1);
          if (!Pw || !Pw.size) return !1;
          let Uw = [];
          return Pw.between(0, ww.state.doc.length, ((ww, Pw) => {
            Uw.push(UP.of({
              from: ww,
              to: Pw
            }))
          })), ww.dispatch({
            effects: Uw
          }), !0
        }
      }],
      tP = {
        placeholderDOM: null,
        preparePlaceholder: null,
        placeholderText: "\u2026"
      },
      eP = uw.p.define({
        combine: ww => (0, uw.X)(ww, tP)
      });

    function QP(ww) {
      let Pw = [DP, sP];
      return ww && Pw.push(eP.of(ww)), Pw
    }

    function hP(ww, Pw) {
      let {
        state: Uw
      } = ww, Fw = Uw.facet(eP), Dw = Pw => {
        let Uw = ww.lineBlockAt(ww.posAtDOM(Pw.target)),
          Fw = jP(ww.state, Uw.from, Uw.to);
        Fw && ww.dispatch({
          effects: UP.of(Fw)
        }), Pw.preventDefault()
      };
      if (Fw.placeholderDOM) return Fw.placeholderDOM(ww, Dw, Pw);
      let uw = document.createElement("span");
      return uw.textContent = Fw.placeholderText, uw.setAttribute("aria-label", Uw.phrase("folded code")), uw.title = Uw.phrase("unfold"), uw.className = "cm-foldPlaceholder", uw.onclick = Dw, uw
    }
    const EP = jw.e.replace({
      widget: new class extends jw.q {
        toDOM(ww) {
          return hP(ww, null)
        }
      }
    });
    class ZP extends jw.q {
      constructor(ww) {
        super(), this.value = ww
      }
      eq(ww) {
        return this.value == ww.value
      }
      toDOM(ww) {
        return hP(ww, this.value)
      }
    }
    const gP = {
      openText: "\u2304",
      closedText: "\u203a",
      markerDOM: null,
      domEventHandlers: {},
      foldingChanged: () => !1
    };
    class WP extends jw.n {
      constructor(ww, Pw) {
        super(), this.config = ww, this.open = Pw
      }
      eq(ww) {
        return this.config == ww.config && this.open == ww.open
      }
      toDOM(ww) {
        if (this.config.markerDOM) return this.config.markerDOM(this.open);
        let Pw = document.createElement("span");
        return Pw.textContent = this.open ? this.config.openText : this.config.closedText, Pw.title = ww.state.phrase(this.open ? "Fold line" : "Unfold line"), Pw
      }
    }

    function nP() {
      let ww = {
          ...gP,
          ...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
        },
        Pw = new WP(ww, !0),
        Uw = new WP(ww, !1),
        Fw = jw.p.fromClass(class {
          constructor(ww) {
            this.from = ww.viewport.from, this.markers = this.buildMarkers(ww)
          }
          update(Pw) {
            (Pw.docChanged || Pw.viewportChanged || Pw.startState.facet(qw) != Pw.state.facet(qw) || Pw.startState.field(DP, !1) != Pw.state.field(DP, !1) || Ew(Pw.startState) != Ew(Pw.state) || ww.foldingChanged(Pw)) && (this.markers = this.buildMarkers(Pw.view))
          }
          buildMarkers(ww) {
            let Fw = new uw.y;
            for (let Dw of ww.viewportLineBlocks) {
              let uw = jP(ww.state, Dw.from, Dw.to) ? Uw : bw(ww.state, Dw.from, Dw.to) ? Pw : null;
              uw && Fw.add(Dw.from, Dw.from, uw)
            }
            return Fw.finish()
          }
        }),
        {
          domEventHandlers: Dw
        } = ww;
      return [Fw, (0, jw.F)({
        class: "cm-foldGutter",
        markers(ww) {
          var Pw;
          return (null === (Pw = ww.plugin(Fw)) || void 0 === Pw ? void 0 : Pw.markers) || uw.A.empty
        },
        initialSpacer: () => new WP(ww, !1),
        domEventHandlers: {
          ...Dw,
          click: (ww, Pw, Uw) => {
            if (Dw.click && Dw.click(ww, Pw, Uw)) return !0;
            let Fw = jP(ww.state, Pw.from, Pw.to);
            if (Fw) return ww.dispatch({
              effects: UP.of(Fw)
            }), !0;
            let uw = bw(ww.state, Pw.from, Pw.to);
            return !!uw && (ww.dispatch({
              effects: PP.of(uw)
            }), !0)
          }
        }
      }), QP()]
    }
    const sP = jw.l.baseTheme({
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
    class aP {
      constructor(ww, Pw) {
        let Uw;

        function Fw(ww) {
          let Pw = ow.c.newName();
          return (Uw || (Uw = Object.create(null)))["." + Pw] = ww, Pw
        }
        this.specs = ww;
        const Dw = "string" == typeof Pw.all ? Pw.all : Pw.all ? Fw(Pw.all) : void 0,
          uw = Pw.scope;
        this.scope = uw instanceof ew ? ww => ww.prop(Lw) == uw.data : uw ? ww => ww == uw : void 0, this.style = (0, pw.i)(ww.map((ww => ({
          tag: ww.tag,
          class: ww.class || Fw(Object.assign({}, ww, {
            tag: null
          }))
        }))), {
          all: Dw
        }).style, this.module = Uw ? new ow.c(Uw) : null, this.themeType = Pw.themeType
      }
      static define(ww, Pw) {
        return new aP(ww, Pw || {})
      }
    }
    const AP = uw.p.define(),
      lP = uw.p.define({
        combine: ww => ww.length ? [ww[0]] : null
      });

    function dP(ww) {
      let Pw = ww.facet(AP);
      return Pw.length ? Pw : ww.facet(lP)
    }

    function HP(ww, Pw) {
      let Uw, Fw = [MP];
      return ww instanceof aP && (ww.module && Fw.push(jw.l.styleModule.of(ww.module)), Uw = ww.themeType), (null === Pw || void 0 === Pw ? void 0 : Pw.fallback) ? Fw.push(lP.of(ww)) : Uw ? Fw.push(AP.computeN([jw.l.darkTheme], (Pw => Pw.facet(jw.l.darkTheme) == ("dark" == Uw) ? [ww] : []))) : Fw.push(AP.of(ww)), Fw
    }
    class qP {
      constructor(ww) {
        this.markCache = Object.create(null), this.tree = Ew(ww.state), this.cD = this.buildDeco(ww, dP(ww.state)), this.decoratedTo = ww.viewport.to
      }
      update(ww) {
        let Pw = Ew(ww.state),
          Uw = dP(ww.state),
          Fw = Uw != dP(ww.startState),
          {
            viewport: Dw
          } = ww.view,
          uw = ww.changes.mapPos(this.decoratedTo, 1);
        Pw.length < Dw.to && !Fw && Pw.type == this.tree.type && uw >= Dw.to ? (this.cD = this.cD.map(ww.changes), this.decoratedTo = uw) : (Pw != this.tree || ww.viewportChanged || Fw) && (this.tree = Pw, this.cD = this.buildDeco(ww.view, Uw), this.decoratedTo = Dw.to)
      }
      buildDeco(ww, Pw) {
        if (!Pw || !this.tree.length) return jw.e.none;
        let Uw = new uw.y;
        for (let {
            from: Fw,
            to: Dw
          }
          of ww.gUw)(0, pw.c)(this.tree, Pw, ((ww, Pw, Fw) => {
          Uw.add(ww, Pw, this.markCache[Fw] || (this.markCache[Fw] = jw.e.mark({
            class: Fw
          })))
        }), Fw, Dw);
        return Uw.finish()
      }
    }
    const MP = uw.u.high(jw.p.fromClass(qP, {
        cD: ww => ww.cD
      })),
      mP = aP.define([{
        tag: pw.m.meta,
        color: "#404740"
      }, {
        tag: pw.m.link,
        textDecoration: "underline"
      }, {
        tag: pw.m.heading,
        textDecoration: "underline",
        fontWeight: "bold"
      }, {
        tag: pw.m.emphasis,
        fontStyle: "italic"
      }, {
        tag: pw.m.strong,
        fontWeight: "bold"
      }, {
        tag: pw.m.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: pw.m.keyword,
        color: "#708"
      }, {
        tag: [pw.m.atom, pw.m.bool, pw.m.url, pw.m.contentSeparator, pw.m.labelName],
        color: "#219"
      }, {
        tag: [pw.m.literal, pw.m.inserted],
        color: "#164"
      }, {
        tag: [pw.m.string, pw.m.deleted],
        color: "#a11"
      }, {
        tag: [pw.m.regexp, pw.m.escape, pw.m.special(pw.m.string)],
        color: "#e40"
      }, {
        tag: pw.m.definition(pw.m.variableName),
        color: "#00f"
      }, {
        tag: pw.m.local(pw.m.variableName),
        color: "#30a"
      }, {
        tag: [pw.m.typeName, pw.m.namespace],
        color: "#085"
      }, {
        tag: pw.m.className,
        color: "#167"
      }, {
        tag: [pw.m.special(pw.m.variableName), pw.m.macroName],
        color: "#256"
      }, {
        tag: pw.m.definition(pw.m.propertyName),
        color: "#00c"
      }, {
        tag: pw.m.comment,
        color: "#940"
      }, {
        tag: pw.m.invalid,
        color: "#f00"
      }]),
      fP = jw.l.baseTheme({
        "&.cm-focused .cm-matchingBracket": {
          backgroundColor: "#328c8252"
        },
        "&.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#bb555544"
        }
      }),
      BP = 1e4,
      zP = "()[]{}",
      YP = uw.p.define({
        combine: ww => (0, uw.X)(ww, {
          afterCursor: !0,
          brackets: zP,
          maxScanDistance: BP,
          renderMatch: kP
        })
      }),
      SP = jw.e.mark({
        class: "cm-matchingBracket"
      }),
      iP = jw.e.mark({
        class: "cm-nonmatchingBracket"
      });

    function kP(ww) {
      let Pw = [],
        Uw = ww.matched ? SP : iP;
      return Pw.push(Uw.range(ww.start.from, ww.start.to)), ww.end && Pw.push(Uw.range(ww.end.from, ww.end.to)), Pw
    }

    function xP(ww) {
      let Pw = [],
        Uw = ww.facet(YP);
      for (let Fw of ww.selection.Le) {
        if (!Fw.empty) continue;
        let Dw = OP(ww, Fw.head, -1, Uw) || Fw.head > 0 && OP(ww, Fw.head - 1, 1, Uw) || Uw.afterCursor && (OP(ww, Fw.head, 1, Uw) || Fw.head < ww.doc.length && OP(ww, Fw.head + 1, -1, Uw));
        Dw && (Pw = Pw.concat(Uw.renderMatch(Dw, ww)))
      }
      return jw.e.set(Pw, !0)
    }
    const GP = [jw.p.fromClass(class {
      constructor(ww) {
        this.paused = !1, this.cD = xP(ww.state)
      }
      update(ww) {
        (ww.docChanged || ww.selectionSet || this.paused) && (ww.view.composing ? (this.cD = this.cD.map(ww.changes), this.paused = !0) : (this.cD = xP(ww.state), this.paused = !1))
      }
    }, {
      cD: ww => ww.cD
    }), fP];

    function vP() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [YP.of(ww), GP]
    }
    const CP = new Dw.f;

    function yP(ww, Pw, Uw) {
      let Fw = ww.prop(Pw < 0 ? Dw.f.openedBy : Dw.f.closedBy);
      if (Fw) return Fw;
      if (1 == ww.name.length) {
        let Fw = Uw.indexOf(ww.name);
        if (Fw > -1 && Fw % 2 == (Pw < 0 ? 1 : 0)) return [Uw[Fw + Pw]]
      }
      return null
    }

    function RP(ww) {
      let Pw = ww.type.prop(CP);
      return Pw ? Pw(ww.node) : ww
    }

    function OP(ww, Pw, Uw) {
      let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        Dw = Fw.maxScanDistance || BP,
        uw = Fw.brackets || zP,
        jw = Ew(ww),
        pw = jw.resolveInner(Pw, Uw);
      for (let ow = pw; ow; ow = ow.parent) {
        let Fw = yP(ow.type, Uw, uw);
        if (Fw && ow.from < ow.to) {
          let Dw = RP(ow);
          if (Dw && (Uw > 0 ? Pw >= Dw.from && Pw < Dw.to : Pw > Dw.from && Pw <= Dw.to)) return cP(ww, Pw, Uw, ow, Dw, Fw, uw)
        }
      }
      return function(ww, Pw, Uw, Fw, Dw, uw, jw) {
        if (Uw < 0 ? !Pw : Pw == ww.doc.length) return null;
        let pw = Uw < 0 ? ww.sliceDoc(Pw - 1, Pw) : ww.sliceDoc(Pw, Pw + 1),
          ow = jw.indexOf(pw);
        if (ow < 0 || ow % 2 == 0 != Uw > 0) return null;
        let Lw = {
            from: Uw < 0 ? Pw - 1 : Pw,
            to: Uw > 0 ? Pw + 1 : Pw
          },
          Kw = ww.doc.iterRange(Pw, Uw > 0 ? ww.doc.length : 0),
          tw = 0;
        for (let ew = 0; !Kw.next().done && ew <= uw;) {
          let ww = Kw.value;
          Uw < 0 && (ew += ww.length);
          let uw = Pw + ew * Uw;
          for (let Pw = Uw > 0 ? 0 : ww.length - 1, pw = Uw > 0 ? ww.length : -1; Pw != pw; Pw += Uw) {
            let pw = jw.indexOf(ww[Pw]);
            if (!(pw < 0 || Fw.resolveInner(uw + Pw, 1).type != Dw))
              if (pw % 2 == 0 == Uw > 0) tw++;
              else {
                if (1 == tw) return {
                  start: Lw,
                  end: {
                    from: uw + Pw,
                    to: uw + Pw + 1
                  },
                  matched: pw >> 1 == ow >> 1
                };
                tw--
              }
          }
          Uw > 0 && (ew += ww.length)
        }
        return Kw.done ? {
          start: Lw,
          matched: !1
        } : null
      }(ww, Pw, Uw, jw, pw.type, Dw, uw)
    }

    function cP(ww, Pw, Uw, Fw, Dw, uw, jw) {
      let pw = Fw.parent,
        ow = {
          from: Dw.from,
          to: Dw.to
        },
        Lw = 0,
        Kw = null === pw || void 0 === pw ? void 0 : pw.cursor();
      if (Kw && (Uw < 0 ? Kw.childBefore(Fw.from) : Kw.childAfter(Fw.to)))
        do {
          if (Uw < 0 ? Kw.to <= Fw.from : Kw.from >= Fw.to) {
            if (0 == Lw && uw.indexOf(Kw.type.name) > -1 && Kw.from < Kw.to) {
              let ww = RP(Kw);
              return {
                start: ow,
                end: ww ? {
                  from: ww.from,
                  to: ww.to
                } : void 0,
                matched: !0
              }
            }
            if (yP(Kw.type, Uw, jw)) Lw++;
            else if (yP(Kw.type, -Uw, jw)) {
              if (0 == Lw) {
                let ww = RP(Kw);
                return {
                  start: ow,
                  end: ww && ww.from < ww.to ? {
                    from: ww.from,
                    to: ww.to
                  } : void 0,
                  matched: !1
                }
              }
              Lw--
            }
          }
        } while (Uw < 0 ? Kw.prevSibling() : Kw.nextSibling());
      return {
        start: ow,
        matched: !1
      }
    }
    const TP = Object.create(null),
      JP = [Dw.j.none],
      VP = [],
      rP = Object.create(null),
      IP = Object.create(null);
    for (let [bP, wU] of [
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
      ]) IP[bP] = NP(TP, wU);

    function XP(ww, Pw) {
      VP.indexOf(ww) > -1 || (VP.push(ww), console.warn(Pw))
    }

    function NP(ww, Pw) {
      let Uw = [];
      for (let Dw of Pw.split(" ")) {
        let Pw = [];
        for (let Uw of Dw.split(".")) {
          let Fw = ww[Uw] || pw.m[Uw];
          Fw ? "function" == typeof Fw ? Pw.length ? Pw = Pw.map(Fw) : XP(Uw, `Modifier ${Uw} used at start of tag`) : Pw.length ? XP(Uw, `Tag ${Uw} used as modifier`) : Pw = Array.isArray(Fw) ? Fw : [Fw] : XP(Uw, `Unknown highlighting tag ${Uw}`)
        }
        for (let ww of Pw) Uw.push(ww)
      }
      if (!Uw.length) return 0;
      let Fw = Pw.replace(/ /g, "_"),
        uw = Fw + " " + Uw.map((ww => ww.id)),
        jw = rP[uw];
      if (jw) return jw.id;
      let ow = rP[uw] = Dw.j.define({
        id: JP.length,
        name: Fw,
        props: [(0, pw.g)({
          [Fw]: Uw
        })]
      });
      return JP.push(ow), ow.id
    }
    jw.h.RTL, jw.h.LTR
  },
  55444: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => nw,
      h: () => lw
    });
    var Fw = Uw(55391),
      Dw = Uw(55385),
      uw = Uw(55403);
    class jw {
      constructor(ww, Pw, Uw) {
        this.from = ww, this.to = Pw, this.diagnostic = Uw
      }
    }
    class pw {
      constructor(ww, Pw, Uw) {
        this.diagnostics = ww, this.panel = Pw, this.selected = Uw
      }
      static init(ww, Pw, Uw) {
        let uw = Uw.facet(aw).markerFilter;
        uw && (ww = uw(ww, Uw));
        let jw = ww.slice().sort(((ww, Pw) => ww.from - Pw.from || ww.to - Pw.to)),
          Lw = new Dw.y,
          Kw = [],
          tw = 0,
          ew = Uw.doc.iter(),
          Qw = 0,
          hw = Uw.doc.length;
        for (let Dw = 0;;) {
          let ww, Pw, Uw = Dw == jw.length ? null : jw[Dw];
          if (!Uw && !Kw.length) break;
          if (Kw.length) ww = tw, Pw = Kw.reduce(((ww, Pw) => Math.min(ww, Pw.to)), Uw && Uw.from > ww ? Uw.from : 1e8);
          else {
            if (ww = Uw.from, ww > hw) break;
            Pw = Uw.to, Kw.push(Uw), Dw++
          }
          for (; Dw < jw.length;) {
            let Uw = jw[Dw];
            if (Uw.from != ww || !(Uw.to > Uw.from || Uw.to == ww)) {
              Pw = Math.min(Uw.from, Pw);
              break
            }
            Kw.push(Uw), Dw++, Pw = Math.min(Uw.to, Pw)
          }
          Pw = Math.min(Pw, hw);
          let uw = !1;
          if (Kw.some((Uw => Uw.from == ww && (Uw.to == Pw || Pw == hw))) && (uw = ww == Pw, !uw && Pw - ww < 10)) {
            let Uw = ww - (Qw + ew.value.length);
            Uw > 0 && (ew.next(Uw), Qw = ww);
            for (let Fw = ww;;) {
              if (Fw >= Pw) {
                uw = !0;
                break
              }
              if (!ew.lineBreak && Qw + ew.value.length > Fw) break;
              Fw = Qw + ew.value.length, Qw += ew.value.length, ew.next()
            }
          }
          let pw = Sw(Kw);
          if (uw) Lw.add(ww, ww, Fw.e.widget({
            widget: new qw(pw),
            diagnostics: Kw.slice()
          }));
          else {
            let Uw = Kw.reduce(((ww, Pw) => Pw.markClass ? ww + " " + Pw.markClass : ww), "");
            Lw.add(ww, Pw, Fw.e.mark({
              class: "cm-lintRange cm-lintRange-" + pw + Uw,
              diagnostics: Kw.slice(),
              inclusiveEnd: Kw.some((ww => ww.to > Pw))
            }))
          }
          if (tw = Pw, tw == hw) break;
          for (let Fw = 0; Fw < Kw.length; Fw++) Kw[Fw].to <= tw && Kw.splice(Fw--, 1)
        }
        let Ew = Lw.finish();
        return new pw(Ew, Pw, ow(Ew))
      }
    }

    function ow(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        Fw = null;
      return ww.between(Uw, 1e9, ((ww, Uw, Dw) => {
        let {
          spec: uw
        } = Dw;
        if (!(Pw && uw.diagnostics.indexOf(Pw) < 0))
          if (Fw) {
            if (uw.diagnostics.indexOf(Fw.diagnostic) < 0) return !1;
            Fw = new jw(Fw.from, Uw, Fw.diagnostic)
          } else Fw = new jw(ww, Uw, Pw || uw.diagnostics[0])
      })), Fw
    }

    function Lw(ww, Pw) {
      let Uw = Pw.pos,
        Fw = Pw.end || Uw,
        Dw = ww.state.facet(aw).hideOn(ww, Uw, Fw);
      if (null != Dw) return Dw;
      let uw = ww.startState.doc.lineAt(Pw.pos);
      return !(!ww.effects.some((ww => ww.is(tw))) && !ww.changes.touchesRange(uw.from, Math.max(uw.to, Fw)))
    }

    function Kw(ww, Pw) {
      return ww.field(hw, !1) ? Pw : Pw.concat(Dw.H.appendConfig.of(iw))
    }
    const tw = Dw.H.define(),
      ew = Dw.H.define(),
      Qw = Dw.H.define(),
      hw = Dw.K.define({
        create: () => new pw(Fw.e.none, null, null),
        update(ww, Pw) {
          if (Pw.docChanged && ww.diagnostics.size) {
            let Uw = ww.diagnostics.map(Pw.changes),
              Fw = null,
              Dw = ww.panel;
            if (ww.selected) {
              let Dw = Pw.changes.mapPos(ww.selected.from, 1);
              Fw = ow(Uw, ww.selected.diagnostic, Dw) || ow(Uw, null, Dw)
            }!Uw.size && Dw && Pw.state.facet(aw).autoPanel && (Dw = null), ww = new pw(Uw, Dw, Fw)
          }
          for (let Uw of Pw.effects)
            if (Uw.is(tw)) {
              let Fw = Pw.state.facet(aw).autoPanel ? Uw.value.length ? mw.open : null : ww.panel;
              ww = pw.init(Uw.value, Fw, Pw.state)
            } else Uw.is(ew) ? ww = new pw(ww.diagnostics, Uw.value ? mw.open : null, ww.selected) : Uw.is(Qw) && (ww = new pw(ww.diagnostics, ww.panel, Uw.value));
          return ww
        },
        provide: ww => [Fw.jb.from(ww, (ww => ww.panel)), Fw.l.cD.from(ww, (ww => ww.diagnostics))]
      });
    const Ew = Fw.e.mark({
      class: "cm-lintRange cm-lintRange-active"
    });

    function Zw(ww, Pw, Uw) {
      let Fw, {
          diagnostics: Dw
        } = ww.state.field(hw),
        uw = -1,
        jw = -1;
      Dw.between(Pw - (Uw < 0 ? 1 : 0), Pw + (Uw > 0 ? 1 : 0), ((ww, Dw, pw) => {
        let {
          spec: ow
        } = pw;
        if (Pw >= ww && Pw <= Dw && (ww == Dw || (Pw > ww || Uw > 0) && (Pw < Dw || Uw < 0))) return Fw = ow.diagnostics, uw = ww, jw = Dw, !1
      }));
      let pw = ww.state.facet(aw).tooltipFilter;
      return Fw && pw && (Fw = pw(Fw, ww.state)), Fw ? {
        pos: uw,
        end: jw,
        above: ww.state.doc.lineAt(uw).to < jw,
        create: () => ({
          dom: gw(ww, Fw)
        })
      } : null
    }

    function gw(ww, Pw) {
      return (0, uw.d)("ul", {
        class: "cm-tooltip-lint"
      }, Pw.map((Pw => Hw(ww, Pw, !1))))
    }
    const Ww = ww => {
        let Pw = ww.state.field(hw, !1);
        return !(!Pw || !Pw.panel) && (ww.dispatch({
          effects: ew.of(!1)
        }), !0)
      },
      nw = [{
        key: "Mod-Shift-m",
        run: ww => {
          let Pw = ww.state.field(hw, !1);
          Pw && Pw.panel || ww.dispatch({
            effects: Kw(ww.state, [ew.of(!0)])
          });
          let Uw = (0, Fw.D)(ww, mw.open);
          return Uw && Uw.dom.querySelector(".cm-panel-lint ul").focus(), !0
        },
        preventDefault: !0
      }, {
        key: "F8",
        run: ww => {
          let Pw = ww.state.field(hw, !1);
          if (!Pw) return !1;
          let Uw = ww.state.selection.main,
            Fw = ow(Pw.diagnostics, null, Uw.to + 1);
          return !(!Fw && (Fw = ow(Pw.diagnostics, null, 0), !Fw || Fw.from == Uw.from && Fw.to == Uw.to)) && (ww.dispatch({
            selection: {
              anchor: Fw.from,
              head: Fw.to
            },
            scrollIntoView: !0
          }), !0)
        }
      }],
      sw = Fw.p.fromClass(class {
        constructor(ww) {
          this.view = ww, this.timeout = -1, this.set = !0;
          let {
            delay: Pw
          } = ww.state.facet(aw);
          this.lintTime = Date.now() + Pw, this.run = this.run.bind(this), this.timeout = setTimeout(this.run, Pw)
        }
        run() {
          clearTimeout(this.timeout);
          let ww = Date.now();
          if (ww < this.lintTime - 10) this.timeout = setTimeout(this.run, this.lintTime - ww);
          else {
            this.set = !1;
            let {
              state: ww
            } = this.view, {
              sources: Pw
            } = ww.facet(aw);
            Pw.length && function(ww, Pw, Uw) {
              let Fw = [],
                Dw = -1;
              for (let uw of ww) uw.then((Uw => {
                Fw.push(Uw), clearTimeout(Dw), Fw.length == ww.length ? Pw(Fw) : Dw = setTimeout((() => Pw(Fw)), 200)
              }), Uw)
            }(Pw.map((ww => Promise.resolve(ww(this.view)))), (Pw => {
              this.view.state.doc == ww.doc && this.view.dispatch(function(ww, Pw) {
                return {
                  effects: Kw(ww, [tw.of(Pw)])
                }
              }(this.view.state, Pw.reduce(((ww, Pw) => ww.concat(Pw)))))
            }), (ww => {
              (0, Fw.Z)(this.view.state, ww)
            }))
          }
        }
        update(ww) {
          let Pw = ww.state.facet(aw);
          (ww.docChanged || Pw != ww.startState.facet(aw) || Pw.needsRefresh && Pw.needsRefresh(ww)) && (this.lintTime = Date.now() + Pw.delay, this.set || (this.set = !0, this.timeout = setTimeout(this.run, Pw.delay)))
        }
        force() {
          this.set && (this.lintTime = Date.now(), this.run())
        }
        destroy() {
          clearTimeout(this.timeout)
        }
      });
    const aw = Dw.p.define({
      combine: ww => ({
        sources: ww.map((ww => ww.source)).filter((ww => null != ww)),
        ...(0, Dw.X)(ww.map((ww => ww.config)), {
          delay: 750,
          markerFilter: null,
          tooltipFilter: null,
          needsRefresh: null,
          hideOn: () => null
        }, {
          delay: Math.max,
          markerFilter: Aw,
          tooltipFilter: Aw,
          needsRefresh: (ww, Pw) => ww ? Pw ? Uw => ww(Uw) || Pw(Uw) : ww : Pw,
          hideOn: (ww, Pw) => ww ? Pw ? (Uw, Fw, Dw) => ww(Uw, Fw, Dw) || Pw(Uw, Fw, Dw) : ww : Pw,
          autoPanel: (ww, Pw) => ww || Pw
        })
      })
    });

    function Aw(ww, Pw) {
      return ww ? Pw ? (Uw, Fw) => Pw(ww(Uw, Fw), Fw) : ww : Pw
    }

    function lw(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return [aw.of({
        source: ww,
        config: Pw
      }), sw, iw]
    }

    function dw(ww) {
      let Pw = [];
      if (ww) ww: for (let {
          name: Uw
        }
        of ww) {
        for (let ww = 0; ww < Uw.length; ww++) {
          let Fw = Uw[ww];
          if (/[a-zA-Z]/.test(Fw) && !Pw.some((ww => ww.toLowerCase() == Fw.toLowerCase()))) {
            Pw.push(Fw);
            continue ww
          }
        }
        Pw.push("")
      }
      return Pw
    }

    function Hw(ww, Pw, Uw) {
      var Fw;
      let Dw = Uw ? dw(Pw.actions) : [];
      return (0, uw.d)("li", {
        class: "cm-diagnostic cm-diagnostic-" + Pw.severity
      }, (0, uw.d)("span", {
        class: "cm-diagnosticText"
      }, Pw.renderMessage ? Pw.renderMessage(ww) : Pw.message), null === (Fw = Pw.actions) || void 0 === Fw ? void 0 : Fw.map(((Uw, Fw) => {
        let jw = !1,
          pw = Fw => {
            if (Fw.preventDefault(), jw) return;
            jw = !0;
            let Dw = ow(ww.state.field(hw).diagnostics, Pw);
            Dw && Uw.apply(ww, Dw.from, Dw.to)
          },
          {
            name: Lw
          } = Uw,
          Kw = Dw[Fw] ? Lw.indexOf(Dw[Fw]) : -1,
          tw = Kw < 0 ? Lw : [Lw.slice(0, Kw), (0, uw.d)("u", Lw.slice(Kw, Kw + 1)), Lw.slice(Kw + 1)],
          ew = Uw.markClass ? " " + Uw.markClass : "";
        return (0, uw.d)("button", {
          type: "button",
          class: "cm-diagnosticAction" + ew,
          onclick: pw,
          onmousedown: pw,
          "aria-label": ` Action: ${Lw}${Kw<0?"":` (access key "${Dw[Fw]})"`}.`
        }, tw)
      })), Pw.source && (0, uw.d)("div", {
        class: "cm-diagnosticSource"
      }, Pw.source))
    }
    class qw extends Fw.q {
      constructor(ww) {
        super(), this.sev = ww
      }
      eq(ww) {
        return ww.sev == this.sev
      }
      toDOM() {
        return (0, uw.d)("span", {
          class: "cm-lintPoint cm-lintPoint-" + this.sev
        })
      }
    }
    class Mw {
      constructor(ww, Pw) {
        this.diagnostic = Pw, this.id = "item_" + Math.floor(4294967295 * Math.random()).toString(16), this.dom = Hw(ww, Pw, !0), this.dom.id = this.id, this.dom.setAttribute("role", "option")
      }
    }
    class mw {
      constructor(ww) {
        this.view = ww, this.items = [];
        this.list = (0, uw.d)("ul", {
          tabIndex: 0,
          role: "listbox",
          "aria-label": this.view.state.phrase("Diagnostics"),
          onkeydown: Pw => {
            if (!(Pw.ctrlKey || Pw.altKey || Pw.metaKey)) {
              if (27 == Pw.keyCode) Ww(this.view), this.view.focus();
              else if (38 == Pw.keyCode || 33 == Pw.keyCode) this.moveSelection((this.selectedIndex - 1 + this.items.length) % this.items.length);
              else if (40 == Pw.keyCode || 34 == Pw.keyCode) this.moveSelection((this.selectedIndex + 1) % this.items.length);
              else if (36 == Pw.keyCode) this.moveSelection(0);
              else if (35 == Pw.keyCode) this.moveSelection(this.items.length - 1);
              else if (13 == Pw.keyCode) this.view.focus();
              else {
                if (!(Pw.keyCode >= 65 && Pw.keyCode <= 90 && this.selectedIndex >= 0)) return;
                {
                  let {
                    diagnostic: Uw
                  } = this.items[this.selectedIndex], Fw = dw(Uw.actions);
                  for (let Dw = 0; Dw < Fw.length; Dw++)
                    if (Fw[Dw].toUpperCase().charCodeAt(0) == Pw.keyCode) {
                      let Pw = ow(this.view.state.field(hw).diagnostics, Uw);
                      Pw && Uw.actions[Dw].apply(ww, Pw.from, Pw.to)
                    }
                }
              }
              Pw.preventDefault()
            }
          },
          onclick: ww => {
            for (let Pw = 0; Pw < this.items.length; Pw++) this.items[Pw].dom.contains(ww.target) && this.moveSelection(Pw)
          }
        }), this.dom = (0, uw.d)("div", {
          class: "cm-panel-lint"
        }, this.list, (0, uw.d)("button", {
          type: "button",
          name: "close",
          "aria-label": this.view.state.phrase("close"),
          onclick: () => Ww(this.view)
        }, "\xd7")), this.update()
      }
      get selectedIndex() {
        let ww = this.view.state.field(hw).selected;
        if (!ww) return -1;
        for (let Pw = 0; Pw < this.items.length; Pw++)
          if (this.items[Pw].diagnostic == ww.diagnostic) return Pw;
        return -1
      }
      update() {
        let {
          diagnostics: ww,
          selected: Pw
        } = this.view.state.field(hw), Uw = 0, Fw = !1, Dw = null, uw = new Set;
        for (ww.between(0, this.view.state.doc.length, ((ww, jw, pw) => {
            let {
              spec: ow
            } = pw;
            for (let Lw of ow.diagnostics) {
              if (uw.has(Lw)) continue;
              uw.add(Lw);
              let ww, jw = -1;
              for (let Pw = Uw; Pw < this.items.length; Pw++)
                if (this.items[Pw].diagnostic == Lw) {
                  jw = Pw;
                  break
                } jw < 0 ? (ww = new Mw(this.view, Lw), this.items.splice(Uw, 0, ww), Fw = !0) : (ww = this.items[jw], jw > Uw && (this.items.splice(Uw, jw - Uw), Fw = !0)), Pw && ww.diagnostic == Pw.diagnostic ? ww.dom.hasAttribute("aria-selected") || (ww.dom.setAttribute("aria-selected", "true"), Dw = ww) : ww.dom.hasAttribute("aria-selected") && ww.dom.removeAttribute("aria-selected"), Uw++
            }
          })); Uw < this.items.length && !(1 == this.items.length && this.items[0].diagnostic.from < 0);) Fw = !0, this.items.pop();
        0 == this.items.length && (this.items.push(new Mw(this.view, {
          from: -1,
          to: -1,
          severity: "info",
          message: this.view.state.phrase("No diagnostics")
        })), Fw = !0), Dw ? (this.list.setAttribute("aria-activedescendant", Dw.id), this.view.requestMeasure({
          key: this,
          read: () => ({
            sel: Dw.dom.getBoundingClientRect(),
            panel: this.list.getBoundingClientRect()
          }),
          write: ww => {
            let {
              sel: Pw,
              panel: Uw
            } = ww, Fw = Uw.height / this.list.offsetHeight;
            Pw.top < Uw.top ? this.list.scrollTop -= (Uw.top - Pw.top) / Fw : Pw.bottom > Uw.bottom && (this.list.scrollTop += (Pw.bottom - Uw.bottom) / Fw)
          }
        })) : this.selectedIndex < 0 && this.list.removeAttribute("aria-activedescendant"), Fw && this.sync()
      }
      sync() {
        let ww = this.list.firstChild;

        function Pw() {
          let Pw = ww;
          ww = Pw.nextSibling, Pw.remove()
        }
        for (let Uw of this.items)
          if (Uw.dom.parentNode == this.list) {
            for (; ww != Uw.dom;) Pw();
            ww = Uw.dom.nextSibling
          } else this.list.insertBefore(Uw.dom, ww);
        for (; ww;) Pw()
      }
      moveSelection(ww) {
        if (this.selectedIndex < 0) return;
        let Pw = ow(this.view.state.field(hw).diagnostics, this.items[ww].diagnostic);
        Pw && this.view.dispatch({
          selection: {
            anchor: Pw.from,
            head: Pw.to
          },
          scrollIntoView: !0,
          effects: Qw.of(Pw)
        })
      }
      static open(ww) {
        return new mw(ww)
      }
    }

    function fw(ww) {
      return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${arguments.length>1&&void 0!==arguments[1]?arguments[1]:'viewBox="0 0 40 40"'}>${encodeURIComponent(ww)}</svg>')`
    }

    function Bw(ww) {
      return fw(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${ww}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"')
    }
    const zw = Fw.l.baseTheme({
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
        backgroundImage: Bw("#d11")
      },
      ".cm-lintRange-warning": {
        backgroundImage: Bw("orange")
      },
      ".cm-lintRange-info": {
        backgroundImage: Bw("#999")
      },
      ".cm-lintRange-hint": {
        backgroundImage: Bw("#66d")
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

    function Yw(ww) {
      return "error" == ww ? 4 : "warning" == ww ? 3 : "info" == ww ? 2 : 1
    }

    function Sw(ww) {
      let Pw = "hint",
        Uw = 1;
      for (let Fw of ww) {
        let ww = Yw(Fw.severity);
        ww > Uw && (Uw = ww, Pw = Fw.severity)
      }
      return Pw
    }
    Fw.n;
    const iw = [hw, Fw.l.cD.compute([hw], (ww => {
      let {
        selected: Pw,
        panel: Uw
      } = ww.field(hw);
      return Pw && Uw && Pw.from != Pw.to ? Fw.e.set([Ew.range(Pw.from, Pw.to)]) : Fw.e.none
    })), (0, Fw.Q)(Zw, {
      hideOn: Lw
    }), zw]
  },
  55439: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => bw,
      i: () => gw,
      j: () => wP
    });
    var Fw = Uw(55391),
      Dw = Uw(55385),
      uw = Uw(55403);
    const jw = "function" == typeof String.prototype.normalize ? ww => ww.normalize("NFKD") : ww => ww;
    class pw {
      constructor(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ww.length,
          Dw = arguments.length > 4 ? arguments[4] : void 0,
          uw = arguments.length > 5 ? arguments[5] : void 0;
        this.test = uw, this.value = {
          from: 0,
          to: 0
        }, this.done = !1, this.matches = [], this.buffer = "", this.bufferPos = 0, this.iter = ww.iterRange(Uw, Fw), this.bufferStart = Uw, this.normalize = Dw ? ww => Dw(jw(ww)) : jw, this.query = this.normalize(Pw)
      }
      peek() {
        if (this.bufferPos == this.buffer.length) {
          if (this.bufferStart += this.buffer.length, this.iter.next(), this.iter.done) return -1;
          this.bufferPos = 0, this.buffer = this.iter.value
        }
        return (0, Dw.R)(this.buffer, this.bufferPos)
      }
      next() {
        for (; this.matches.length;) this.matches.pop();
        return this.nextOverlapping()
      }
      nextOverlapping() {
        for (;;) {
          let ww = this.peek();
          if (ww < 0) return this.done = !0, this;
          let Pw = (0, Dw.eb)(ww),
            Uw = this.bufferStart + this.bufferPos;
          this.bufferPos += (0, Dw.T)(ww);
          let Fw = this.normalize(Pw);
          if (Fw.length)
            for (let Dw = 0, uw = Uw;; Dw++) {
              let ww = Fw.charCodeAt(Dw),
                jw = this.match(ww, uw, this.bufferPos + this.bufferStart);
              if (Dw == Fw.length - 1) {
                if (jw) return this.value = jw, this;
                break
              }
              uw == Uw && Dw < Pw.length && Pw.charCodeAt(Dw) == ww && uw++
            }
        }
      }
      match(ww, Pw, Uw) {
        let Fw = null;
        for (let Dw = 0; Dw < this.matches.length; Dw += 2) {
          let Pw = this.matches[Dw],
            uw = !1;
          this.query.charCodeAt(Pw) == ww && (Pw == this.query.length - 1 ? Fw = {
            from: this.matches[Dw + 1],
            to: Uw
          } : (this.matches[Dw]++, uw = !0)), uw || (this.matches.splice(Dw, 2), Dw -= 2)
        }
        return this.query.charCodeAt(0) == ww && (1 == this.query.length ? Fw = {
          from: Pw,
          to: Uw
        } : this.matches.push(1, Pw)), Fw && this.test && !this.test(Fw.from, Fw.to, this.buffer, this.bufferStart) && (Fw = null), Fw
      }
    }
    "undefined" != typeof Symbol && (pw.prototype[Symbol.iterator] = function() {
      return this
    });
    const ow = {
        from: -1,
        to: -1,
        match: /.*/.exec("")
      },
      Lw = "gm" + (null == /x/.unicode ? "" : "u");
    class Kw {
      constructor(ww, Pw, Uw) {
        let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Dw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ww.length;
        if (this.text = ww, this.to = Dw, this.curLine = "", this.done = !1, this.value = ow, /\\[sWDnr]|\n|\r|\[\^/.test(Pw)) return new Qw(ww, Pw, Uw, Fw, Dw);
        this.re = new RegExp(Pw, Lw + ((null === Uw || void 0 === Uw ? void 0 : Uw.ignoreCase) ? "i" : "")), this.test = null === Uw || void 0 === Uw ? void 0 : Uw.test, this.iter = ww.iter();
        let uw = ww.lineAt(Fw);
        this.curLineStart = uw.from, this.matchPos = hw(ww, Fw), this.getLine(this.curLineStart)
      }
      getLine(ww) {
        this.iter.next(ww), this.iter.lineBreak ? this.curLine = "" : (this.curLine = this.iter.value, this.curLineStart + this.curLine.length > this.to && (this.curLine = this.curLine.slice(0, this.to - this.curLineStart)), this.iter.next())
      }
      nextLine() {
        this.curLineStart = this.curLineStart + this.curLine.length + 1, this.curLineStart > this.to ? this.curLine = "" : this.getLine(0)
      }
      next() {
        for (let ww = this.matchPos - this.curLineStart;;) {
          this.re.lastIndex = ww;
          let Pw = this.matchPos <= this.to && this.re.exec(this.curLine);
          if (Pw) {
            let Uw = this.curLineStart + Pw.index,
              Fw = Uw + Pw[0].length;
            if (this.matchPos = hw(this.text, Fw + (Uw == Fw ? 1 : 0)), Uw == this.curLineStart + this.curLine.length && this.nextLine(), (Uw < Fw || Uw > this.value.to) && (!this.test || this.test(Uw, Fw, Pw))) return this.value = {
              from: Uw,
              to: Fw,
              match: Pw
            }, this;
            ww = this.matchPos - this.curLineStart
          } else {
            if (!(this.curLineStart + this.curLine.length < this.to)) return this.done = !0, this;
            this.nextLine(), ww = 0
          }
        }
      }
    }
    const tw = new WeakMap;
    class ew {
      constructor(ww, Pw) {
        this.from = ww, this.text = Pw
      }
      get to() {
        return this.from + this.text.length
      }
      static get(ww, Pw, Uw) {
        let Fw = tw.get(ww);
        if (!Fw || Fw.from >= Uw || Fw.to <= Pw) {
          let Fw = new ew(Pw, ww.sliceString(Pw, Uw));
          return tw.set(ww, Fw), Fw
        }
        if (Fw.from == Pw && Fw.to == Uw) return Fw;
        let {
          text: Dw,
          from: uw
        } = Fw;
        return uw > Pw && (Dw = ww.sliceString(Pw, uw) + Dw, uw = Pw), Fw.to < Uw && (Dw += ww.sliceString(Fw.to, Uw)), tw.set(ww, new ew(uw, Dw)), new ew(Pw, Dw.slice(Pw - uw, Uw - uw))
      }
    }
    class Qw {
      constructor(ww, Pw, Uw, Fw, Dw) {
        this.text = ww, this.to = Dw, this.done = !1, this.value = ow, this.matchPos = hw(ww, Fw), this.re = new RegExp(Pw, Lw + ((null === Uw || void 0 === Uw ? void 0 : Uw.ignoreCase) ? "i" : "")), this.test = null === Uw || void 0 === Uw ? void 0 : Uw.test, this.flat = ew.get(ww, Fw, this.chunkEnd(Fw + 5e3))
      }
      chunkEnd(ww) {
        return ww >= this.to ? this.to : this.text.lineAt(ww).to
      }
      next() {
        for (;;) {
          let ww = this.re.lastIndex = this.matchPos - this.flat.from,
            Pw = this.re.exec(this.flat.text);
          if (Pw && !Pw[0] && Pw.index == ww && (this.re.lastIndex = ww + 1, Pw = this.re.exec(this.flat.text)), Pw) {
            let ww = this.flat.from + Pw.index,
              Uw = ww + Pw[0].length;
            if ((this.flat.to >= this.to || Pw.index + Pw[0].length <= this.flat.text.length - 10) && (!this.test || this.test(ww, Uw, Pw))) return this.value = {
              from: ww,
              to: Uw,
              match: Pw
            }, this.matchPos = hw(this.text, Uw + (ww == Uw ? 1 : 0)), this
          }
          if (this.flat.to == this.to) return this.done = !0, this;
          this.flat = ew.get(this.text, this.flat.from, this.chunkEnd(this.flat.from + 2 * this.flat.text.length))
        }
      }
    }

    function hw(ww, Pw) {
      if (Pw >= ww.length) return Pw;
      let Uw, Fw = ww.lineAt(Pw);
      for (; Pw < Fw.to && (Uw = Fw.text.charCodeAt(Pw - Fw.from)) >= 56320 && Uw < 57344;) Pw++;
      return Pw
    }
    "undefined" != typeof Symbol && (Kw.prototype[Symbol.iterator] = Qw.prototype[Symbol.iterator] = function() {
      return this
    });
    const Ew = {
        highlightWordAroundCursor: !1,
        minSelectionLength: 1,
        maxMatches: 100,
        wholeWords: !1
      },
      Zw = Dw.p.define({
        combine: ww => (0, Dw.X)(ww, Ew, {
          highlightWordAroundCursor: (ww, Pw) => ww || Pw,
          minSelectionLength: Math.min,
          maxMatches: Math.min
        })
      });

    function gw(ww) {
      let Pw = [Aw, aw];
      return ww && Pw.push(Zw.of(ww)), Pw
    }
    const Ww = Fw.e.mark({
        class: "cm-selectionMatch"
      }),
      nw = Fw.e.mark({
        class: "cm-selectionMatch cm-selectionMatch-main"
      });

    function sw(ww, Pw, Uw, Fw) {
      return (0 == Uw || ww(Pw.sliceDoc(Uw - 1, Uw)) != Dw.i.Word) && (Fw == Pw.doc.length || ww(Pw.sliceDoc(Fw, Fw + 1)) != Dw.i.Word)
    }
    const aw = Fw.p.fromClass(class {
        constructor(ww) {
          this.cD = this.getDeco(ww)
        }
        update(ww) {
          (ww.selectionSet || ww.docChanged || ww.viewportChanged) && (this.cD = this.getDeco(ww.view))
        }
        getDeco(ww) {
          let Pw = ww.state.facet(Zw),
            {
              state: Uw
            } = ww,
            uw = Uw.selection;
          if (uw.Le.length > 1) return Fw.e.none;
          let jw, ow = uw.main,
            Lw = null;
          if (ow.empty) {
            if (!Pw.highlightWordAroundCursor) return Fw.e.none;
            let ww = Uw.wordAt(ow.head);
            if (!ww) return Fw.e.none;
            Lw = Uw.charCategorizer(ow.head), jw = Uw.sliceDoc(ww.from, ww.to)
          } else {
            let ww = ow.to - ow.from;
            if (ww < Pw.minSelectionLength || ww > 200) return Fw.e.none;
            if (Pw.wholeWords) {
              if (jw = Uw.sliceDoc(ow.from, ow.to), Lw = Uw.charCategorizer(ow.head), !sw(Lw, Uw, ow.from, ow.to) || ! function(ww, Pw, Uw, Fw) {
                  return ww(Pw.sliceDoc(Uw, Uw + 1)) == Dw.i.Word && ww(Pw.sliceDoc(Fw - 1, Fw)) == Dw.i.Word
                }(Lw, Uw, ow.from, ow.to)) return Fw.e.none
            } else if (jw = Uw.sliceDoc(ow.from, ow.to), !jw) return Fw.e.none
          }
          let Kw = [];
          for (let Dw of ww.gUw) {
            let ww = new pw(Uw.doc, jw, Dw.from, Dw.to);
            for (; !ww.next().done;) {
              let {
                from: Dw,
                to: uw
              } = ww.value;
              if ((!Lw || sw(Lw, Uw, Dw, uw)) && (ow.empty && Dw <= ow.from && uw >= ow.to ? Kw.push(nw.range(Dw, uw)) : (Dw >= ow.to || uw <= ow.from) && Kw.push(Ww.range(Dw, uw)), Kw.length > Pw.maxMatches)) return Fw.e.none
            }
          }
          return Fw.e.set(Kw)
        }
      }, {
        cD: ww => ww.cD
      }),
      Aw = Fw.l.baseTheme({
        ".cm-selectionMatch": {
          backgroundColor: "#99ff7780"
        },
        ".cm-searchMatch .cm-selectionMatch": {
          backgroundColor: "transparent"
        }
      });
    const lw = Dw.p.define({
      combine: ww => (0, Dw.X)(ww, {
        top: !1,
        caseSensitive: !1,
        literal: !1,
        regexp: !1,
        wholeWord: !1,
        createPanel: ww => new PP(ww),
        scrollToMatch: ww => Fw.l.scrollIntoView(ww)
      })
    });
    class dw {
      constructor(ww) {
        this.search = ww.search, this.caseSensitive = !!ww.caseSensitive, this.literal = !!ww.literal, this.regexp = !!ww.regexp, this.replace = ww.replace || "", this.valid = !!this.search && (!this.regexp || function(ww) {
          try {
            return new RegExp(ww, Lw), !0
          } catch (Pw) {
            return !1
          }
        }(this.search)), this.unquoted = this.unquote(this.search), this.wholeWord = !!ww.wholeWord, this.test = ww.test
      }
      unquote(ww) {
        return this.literal ? ww : ww.replace(/\\([nrt\\])/g, ((ww, Pw) => "n" == Pw ? "\n" : "r" == Pw ? "\r" : "t" == Pw ? "\t" : "\\"))
      }
      eq(ww) {
        return this.search == ww.search && this.replace == ww.replace && this.caseSensitive == ww.caseSensitive && this.regexp == ww.regexp && this.wholeWord == ww.wholeWord && this.test == ww.test
      }
      create() {
        return this.regexp ? new zw(this) : new Mw(this)
      }
      getCursor(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Uw = arguments.length > 2 ? arguments[2] : void 0,
          Fw = ww.doc ? ww : Dw.n.create({
            doc: ww
          });
        return null == Uw && (Uw = Fw.doc.length), this.regexp ? mw(this, Fw, Pw, Uw) : qw(this, Fw, Pw, Uw)
      }
    }
    class Hw {
      constructor(ww) {
        this.spec = ww
      }
    }

    function qw(ww, Pw, Uw, Fw) {
      let uw;
      var jw, ow;
      return ww.wholeWord && (jw = Pw.doc, ow = Pw.charCategorizer(Pw.selection.main.head), uw = (ww, Pw, Uw, Fw) => ((Fw > ww || Fw + Uw.length < Pw) && (Fw = Math.max(0, ww - 2), Uw = jw.sliceString(Fw, Math.min(jw.length, Pw + 2))), (ow(fw(Uw, ww - Fw)) != Dw.i.Word || ow(Bw(Uw, ww - Fw)) != Dw.i.Word) && (ow(Bw(Uw, Pw - Fw)) != Dw.i.Word || ow(fw(Uw, Pw - Fw)) != Dw.i.Word))), ww.test && (uw = function(ww, Pw, Uw) {
        return (Fw, Dw, uw, jw) => {
          if (Uw && !Uw(Fw, Dw, uw, jw)) return !1;
          let pw = Fw >= jw && Dw <= jw + uw.length ? uw.slice(Fw - jw, Dw - jw) : Pw.doc.sliceString(Fw, Dw);
          return ww(pw, Pw, Fw, Dw)
        }
      }(ww.test, Pw, uw)), new pw(Pw.doc, ww.unquoted, Uw, Fw, ww.caseSensitive ? void 0 : ww => ww.toLowerCase(), uw)
    }
    class Mw extends Hw {
      constructor(ww) {
        super(ww)
      }
      nextMatch(ww, Pw, Uw) {
        let Fw = qw(this.spec, ww, Uw, ww.doc.length).nextOverlapping();
        if (Fw.done) {
          let Uw = Math.min(ww.doc.length, Pw + this.spec.unquoted.length);
          Fw = qw(this.spec, ww, 0, Uw).nextOverlapping()
        }
        return Fw.done || Fw.value.from == Pw && Fw.value.to == Uw ? null : Fw.value
      }
      prevMatchInRange(ww, Pw, Uw) {
        for (let Fw = Uw;;) {
          let Uw = Math.max(Pw, Fw - 1e4 - this.spec.unquoted.length),
            Dw = qw(this.spec, ww, Uw, Fw),
            uw = null;
          for (; !Dw.nextOverlapping().done;) uw = Dw.value;
          if (uw) return uw;
          if (Uw == Pw) return null;
          Fw -= 1e4
        }
      }
      prevMatch(ww, Pw, Uw) {
        let Fw = this.prevMatchInRange(ww, 0, Pw);
        return Fw || (Fw = this.prevMatchInRange(ww, Math.max(0, Uw - this.spec.unquoted.length), ww.doc.length)), !Fw || Fw.from == Pw && Fw.to == Uw ? null : Fw
      }
      getReplacement(ww) {
        return this.spec.unquote(this.spec.replace)
      }
      matchAll(ww, Pw) {
        let Uw = qw(this.spec, ww, 0, ww.doc.length),
          Fw = [];
        for (; !Uw.next().done;) {
          if (Fw.length >= Pw) return null;
          Fw.push(Uw.value)
        }
        return Fw
      }
      highlight(ww, Pw, Uw, Fw) {
        let Dw = qw(this.spec, ww, Math.max(0, Pw - this.spec.unquoted.length), Math.min(Uw + this.spec.unquoted.length, ww.doc.length));
        for (; !Dw.next().done;) Fw(Dw.value.from, Dw.value.to)
      }
    }

    function mw(ww, Pw, Uw, Fw) {
      let uw;
      var jw;
      return ww.wholeWord && (jw = Pw.charCategorizer(Pw.selection.main.head), uw = (ww, Pw, Uw) => !Uw[0].length || (jw(fw(Uw.input, Uw.index)) != Dw.i.Word || jw(Bw(Uw.input, Uw.index)) != Dw.i.Word) && (jw(Bw(Uw.input, Uw.index + Uw[0].length)) != Dw.i.Word || jw(fw(Uw.input, Uw.index + Uw[0].length)) != Dw.i.Word)), ww.test && (uw = function(ww, Pw, Uw) {
        return (Fw, Dw, uw) => (!Uw || Uw(Fw, Dw, uw)) && ww(uw[0], Pw, Fw, Dw)
      }(ww.test, Pw, uw)), new Kw(Pw.doc, ww.search, {
        ignoreCase: !ww.caseSensitive,
        test: uw
      }, Uw, Fw)
    }

    function fw(ww, Pw) {
      return ww.slice((0, Dw.Z)(ww, Pw, !1), Pw)
    }

    function Bw(ww, Pw) {
      return ww.slice(Pw, (0, Dw.Z)(ww, Pw))
    }
    class zw extends Hw {
      nextMatch(ww, Pw, Uw) {
        let Fw = mw(this.spec, ww, Uw, ww.doc.length).next();
        return Fw.done && (Fw = mw(this.spec, ww, 0, Pw).next()), Fw.done ? null : Fw.value
      }
      prevMatchInRange(ww, Pw, Uw) {
        for (let Fw = 1;; Fw++) {
          let Dw = Math.max(Pw, Uw - 1e4 * Fw),
            uw = mw(this.spec, ww, Dw, Uw),
            jw = null;
          for (; !uw.next().done;) jw = uw.value;
          if (jw && (Dw == Pw || jw.from > Dw + 10)) return jw;
          if (Dw == Pw) return null
        }
      }
      prevMatch(ww, Pw, Uw) {
        return this.prevMatchInRange(ww, 0, Pw) || this.prevMatchInRange(ww, Uw, ww.doc.length)
      }
      getReplacement(ww) {
        return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g, ((Pw, Uw) => {
          if ("&" == Uw) return ww.match[0];
          if ("$" == Uw) return "$";
          for (let Fw = Uw.length; Fw > 0; Fw--) {
            let Pw = +Uw.slice(0, Fw);
            if (Pw > 0 && Pw < ww.match.length) return ww.match[Pw] + Uw.slice(Fw)
          }
          return Pw
        }))
      }
      matchAll(ww, Pw) {
        let Uw = mw(this.spec, ww, 0, ww.doc.length),
          Fw = [];
        for (; !Uw.next().done;) {
          if (Fw.length >= Pw) return null;
          Fw.push(Uw.value)
        }
        return Fw
      }
      highlight(ww, Pw, Uw, Fw) {
        let Dw = mw(this.spec, ww, Math.max(0, Pw - 250), Math.min(Uw + 250, ww.doc.length));
        for (; !Dw.next().done;) Fw(Dw.value.from, Dw.value.to)
      }
    }
    const Yw = Dw.H.define(),
      Sw = Dw.H.define(),
      iw = Dw.K.define({
        create: ww => new kw(rw(ww).create(), null),
        update(ww, Pw) {
          for (let Uw of Pw.effects) Uw.is(Yw) ? ww = new kw(Uw.value.create(), ww.panel) : Uw.is(Sw) && (ww = new kw(ww.query, Uw.value ? Vw : null));
          return ww
        },
        provide: ww => Fw.jb.from(ww, (ww => ww.panel))
      });
    class kw {
      constructor(ww, Pw) {
        this.query = ww, this.panel = Pw
      }
    }
    const xw = Fw.e.mark({
        class: "cm-searchMatch"
      }),
      Gw = Fw.e.mark({
        class: "cm-searchMatch cm-searchMatch-selected"
      }),
      vw = Fw.p.fromClass(class {
        constructor(ww) {
          this.view = ww, this.cD = this.highlight(ww.state.field(iw))
        }
        update(ww) {
          let Pw = ww.state.field(iw);
          (Pw != ww.startState.field(iw) || ww.docChanged || ww.selectionSet || ww.viewportChanged) && (this.cD = this.highlight(Pw))
        }
        highlight(ww) {
          let {
            query: Pw,
            panel: Uw
          } = ww;
          if (!Uw || !Pw.spec.valid) return Fw.e.none;
          let {
            view: uw
          } = this, jw = new Dw.y;
          for (let Fw = 0, Dw = uw.gUw, pw = Dw.length; Fw < pw; Fw++) {
            let {
              from: ww,
              to: Uw
            } = Dw[Fw];
            for (; Fw < pw - 1 && Uw > Dw[Fw + 1].from - 500;) Uw = Dw[++Fw].to;
            Pw.highlight(uw.state, ww, Uw, ((ww, Pw) => {
              let Uw = uw.state.selection.Le.some((Uw => Uw.from == ww && Uw.to == Pw));
              jw.add(ww, Pw, Uw ? Gw : xw)
            }))
          }
          return jw.finish()
        }
      }, {
        cD: ww => ww.cD
      });

    function Cw(ww) {
      return Pw => {
        let Uw = Pw.state.field(iw, !1);
        return Uw && Uw.query.spec.valid ? ww(Pw, Uw) : Nw(Pw)
      }
    }
    const yw = Cw(((ww, Pw) => {
        let {
          query: Uw
        } = Pw, {
          to: Fw
        } = ww.state.selection.main, uw = Uw.nextMatch(ww.state, Fw, Fw);
        if (!uw) return !1;
        let jw = Dw.j.single(uw.from, uw.to),
          pw = ww.state.facet(lw);
        return ww.dispatch({
          selection: jw,
          effects: [uP(ww, uw), pw.scrollToMatch(jw.main, ww)],
          userEvent: "select.search"
        }), Xw(ww), !0
      })),
      Rw = Cw(((ww, Pw) => {
        let {
          query: Uw
        } = Pw, {
          state: Fw
        } = ww, {
          from: uw
        } = Fw.selection.main, jw = Uw.prevMatch(Fw, uw, uw);
        if (!jw) return !1;
        let pw = Dw.j.single(jw.from, jw.to),
          ow = ww.state.facet(lw);
        return ww.dispatch({
          selection: pw,
          effects: [uP(ww, jw), ow.scrollToMatch(pw.main, ww)],
          userEvent: "select.search"
        }), Xw(ww), !0
      })),
      Ow = Cw(((ww, Pw) => {
        let {
          query: Uw
        } = Pw, Fw = Uw.matchAll(ww.state, 1e3);
        return !(!Fw || !Fw.length) && (ww.dispatch({
          selection: Dw.j.create(Fw.map((ww => Dw.j.range(ww.from, ww.to)))),
          userEvent: "select.search.matches"
        }), !0)
      })),
      Tw = Cw(((ww, Pw) => {
        let {
          query: Uw
        } = Pw, {
          state: uw
        } = ww, {
          from: jw,
          to: pw
        } = uw.selection.main;
        if (uw.readOnly) return !1;
        let ow = Uw.nextMatch(uw, jw, jw);
        if (!ow) return !1;
        let Lw, Kw, tw = ow,
          ew = [],
          Qw = [];
        tw.from == jw && tw.to == pw && (Kw = uw.toText(Uw.getReplacement(tw)), ew.push({
          from: tw.from,
          to: tw.to,
          insert: Kw
        }), tw = Uw.nextMatch(uw, tw.from, tw.to), Qw.push(Fw.l.announce.of(uw.phrase("replaced match on line $", uw.doc.lineAt(jw).number) + ".")));
        let hw = ww.state.changes(ew);
        return tw && (Lw = Dw.j.single(tw.from, tw.to).map(hw), Qw.push(uP(ww, tw)), Qw.push(uw.facet(lw).scrollToMatch(Lw.main, ww))), ww.dispatch({
          changes: hw,
          selection: Lw,
          effects: Qw,
          userEvent: "input.replace"
        }), !0
      })),
      Jw = Cw(((ww, Pw) => {
        let {
          query: Uw
        } = Pw;
        if (ww.state.readOnly) return !1;
        let Dw = Uw.matchAll(ww.state, 1e9).map((ww => {
          let {
            from: Pw,
            to: Fw
          } = ww;
          return {
            from: Pw,
            to: Fw,
            insert: Uw.getReplacement(ww)
          }
        }));
        if (!Dw.length) return !1;
        let uw = ww.state.phrase("replaced $ matches", Dw.length) + ".";
        return ww.dispatch({
          changes: Dw,
          effects: Fw.l.announce.of(uw),
          userEvent: "input.replace.all"
        }), !0
      }));

    function Vw(ww) {
      return ww.state.facet(lw).createPanel(ww)
    }

    function rw(ww, Pw) {
      var Uw, Fw, Dw, uw, jw;
      let pw = ww.selection.main,
        ow = pw.empty || pw.to > pw.from + 100 ? "" : ww.sliceDoc(pw.from, pw.to);
      if (Pw && !ow) return Pw;
      let Lw = ww.facet(lw);
      return new dw({
        search: (null !== (Uw = null === Pw || void 0 === Pw ? void 0 : Pw.literal) && void 0 !== Uw ? Uw : Lw.literal) ? ow : ow.replace(/\n/g, "\\n"),
        caseSensitive: null !== (Fw = null === Pw || void 0 === Pw ? void 0 : Pw.caseSensitive) && void 0 !== Fw ? Fw : Lw.caseSensitive,
        literal: null !== (Dw = null === Pw || void 0 === Pw ? void 0 : Pw.literal) && void 0 !== Dw ? Dw : Lw.literal,
        regexp: null !== (uw = null === Pw || void 0 === Pw ? void 0 : Pw.regexp) && void 0 !== uw ? uw : Lw.regexp,
        wholeWord: null !== (jw = null === Pw || void 0 === Pw ? void 0 : Pw.wholeWord) && void 0 !== jw ? jw : Lw.wholeWord
      })
    }

    function Iw(ww) {
      let Pw = (0, Fw.D)(ww, Vw);
      return Pw && Pw.dom.querySelector("[main-field]")
    }

    function Xw(ww) {
      let Pw = Iw(ww);
      Pw && Pw == ww.root.activeElement && Pw.select()
    }
    const Nw = ww => {
        let Pw = ww.state.field(iw, !1);
        if (Pw && Pw.panel) {
          let Uw = Iw(ww);
          if (Uw && Uw != ww.root.activeElement) {
            let Fw = rw(ww.state, Pw.query.spec);
            Fw.valid && ww.dispatch({
              effects: Yw.of(Fw)
            }), Uw.focus(), Uw.select()
          }
        } else ww.dispatch({
          effects: [Sw.of(!0), Pw ? Yw.of(rw(ww.state, Pw.query.spec)) : Dw.H.appendConfig.of(pP)]
        });
        return !0
      },
      bw = ww => {
        let Pw = ww.state.field(iw, !1);
        if (!Pw || !Pw.panel) return !1;
        let Uw = (0, Fw.D)(ww, Vw);
        return Uw && Uw.dom.contains(ww.root.activeElement) && ww.focus(), ww.dispatch({
          effects: Sw.of(!1)
        }), !0
      },
      wP = [{
        key: "Mod-f",
        run: Nw,
        scope: "editor search-panel"
      }, {
        key: "F3",
        run: yw,
        shift: Rw,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Mod-g",
        run: yw,
        shift: Rw,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Escape",
        run: bw,
        scope: "editor search-panel"
      }, {
        key: "Mod-Shift-l",
        run: ww => {
          let {
            state: Pw,
            dispatch: Uw
          } = ww, Fw = Pw.selection;
          if (Fw.Le.length > 1 || Fw.main.empty) return !1;
          let {
            from: uw,
            to: jw
          } = Fw.main, ow = [], Lw = 0;
          for (let Kw = new pw(Pw.doc, Pw.sliceDoc(uw, jw)); !Kw.next().done;) {
            if (ow.length > 1e3) return !1;
            Kw.value.from == uw && (Lw = ow.length), ow.push(Dw.j.range(Kw.value.from, Kw.value.to))
          }
          return Uw(Pw.update({
            selection: Dw.j.create(ow, Lw),
            userEvent: "select.search.matches"
          })), !0
        }
      }, {
        key: "Mod-Alt-g",
        run: ww => {
          let {
            state: Pw
          } = ww, Uw = String(Pw.doc.lineAt(ww.state.selection.main.head).number), {
            close: uw,
            result: jw
          } = (0, Fw.ib)(ww, {
            label: Pw.phrase("Go to line"),
            input: {
              type: "text",
              name: "line",
              value: Uw
            },
            focus: !0,
            submitLabel: Pw.phrase("go")
          });
          return jw.then((Uw => {
            let jw = Uw && /^([+-])?(\d+)?(:\d+)?(%)?$/.exec(Uw.elements.line.value);
            if (!jw) return void ww.dispatch({
              effects: uw
            });
            let pw = Pw.doc.lineAt(Pw.selection.main.head),
              [, ow, Lw, Kw, tw] = jw,
              ew = Kw ? +Kw.slice(1) : 0,
              Qw = Lw ? +Lw : pw.number;
            if (Lw && tw) {
              let ww = Qw / 100;
              ow && (ww = ww * ("-" == ow ? -1 : 1) + pw.number / Pw.doc.lines), Qw = Math.round(Pw.doc.lines * ww)
            } else Lw && ow && (Qw = Qw * ("-" == ow ? -1 : 1) + pw.number);
            let hw = Pw.doc.line(Math.max(1, Math.min(Pw.doc.lines, Qw))),
              Ew = Dw.j.cursor(hw.from + Math.max(0, Math.min(ew, hw.length)));
            ww.dispatch({
              effects: [uw, Fw.l.scrollIntoView(Ew.from, {
                y: "center"
              })],
              selection: Ew
            })
          })), !0
        }
      }, {
        key: "Mod-d",
        run: ww => {
          let {
            state: Pw,
            dispatch: Uw
          } = ww, {
            Le: uw
          } = Pw.selection;
          if (uw.some((ww => ww.from === ww.to))) return (ww => {
            let {
              state: Pw,
              dispatch: Uw
            } = ww, {
              selection: Fw
            } = Pw, uw = Dw.j.create(Fw.Le.map((ww => Pw.wordAt(ww.head) || Dw.j.cursor(ww.head))), Fw.mainIndex);
            return !uw.eq(Fw) && (Uw(Pw.update({
              selection: uw
            })), !0)
          })({
            state: Pw,
            dispatch: Uw
          });
          let jw = Pw.sliceDoc(uw[0].from, uw[0].to);
          if (Pw.selection.Le.some((ww => Pw.sliceDoc(ww.from, ww.to) != jw))) return !1;
          let ow = function(ww, Pw) {
            let {
              main: Uw,
              Le: Fw
            } = ww.selection, Dw = ww.wordAt(Uw.head), uw = Dw && Dw.from == Uw.from && Dw.to == Uw.to;
            for (let jw = !1, ow = new pw(ww.doc, Pw, Fw[Fw.length - 1].to);;) {
              if (ow.next(), !ow.done) {
                if (jw && Fw.some((ww => ww.from == ow.value.from))) continue;
                if (uw) {
                  let Pw = ww.wordAt(ow.value.from);
                  if (!Pw || Pw.from != ow.value.from || Pw.to != ow.value.to) continue
                }
                return ow.value
              }
              if (jw) return null;
              ow = new pw(ww.doc, Pw, 0, Math.max(0, Fw[Fw.length - 1].from - 1)), jw = !0
            }
          }(Pw, jw);
          return !!ow && (Uw(Pw.update({
            selection: Pw.selection.addRange(Dw.j.range(ow.from, ow.to), !1),
            effects: Fw.l.scrollIntoView(ow.to)
          })), !0)
        },
        preventDefault: !0
      }];
    class PP {
      constructor(ww) {
        this.view = ww;
        let Pw = this.query = ww.state.field(iw).query.spec;

        function Uw(ww, Pw, Uw) {
          return (0, uw.d)("button", {
            class: "cm-button",
            name: ww,
            onclick: Pw,
            type: "button"
          }, Uw)
        }
        this.commit = this.commit.bind(this), this.searchField = (0, uw.d)("input", {
          value: Pw.search,
          placeholder: UP(ww, "Find"),
          "aria-label": UP(ww, "Find"),
          class: "cm-textfield",
          name: "search",
          form: "",
          "main-field": "true",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.replaceField = (0, uw.d)("input", {
          value: Pw.replace,
          placeholder: UP(ww, "Replace"),
          "aria-label": UP(ww, "Replace"),
          class: "cm-textfield",
          name: "replace",
          form: "",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.caseField = (0, uw.d)("input", {
          type: "checkbox",
          name: "case",
          form: "",
          checked: Pw.caseSensitive,
          onchange: this.commit
        }), this.reField = (0, uw.d)("input", {
          type: "checkbox",
          name: "re",
          form: "",
          checked: Pw.regexp,
          onchange: this.commit
        }), this.wordField = (0, uw.d)("input", {
          type: "checkbox",
          name: "word",
          form: "",
          checked: Pw.wholeWord,
          onchange: this.commit
        }), this.dom = (0, uw.d)("div", {
          onkeydown: ww => this.keydown(ww),
          class: "cm-search"
        }, [this.searchField, Uw("next", (() => yw(ww)), [UP(ww, "next")]), Uw("prev", (() => Rw(ww)), [UP(ww, "previous")]), Uw("select", (() => Ow(ww)), [UP(ww, "all")]), (0, uw.d)("label", null, [this.caseField, UP(ww, "match case")]), (0, uw.d)("label", null, [this.reField, UP(ww, "regexp")]), (0, uw.d)("label", null, [this.wordField, UP(ww, "by word")]), ...ww.state.readOnly ? [] : [(0, uw.d)("br"), this.replaceField, Uw("replace", (() => Tw(ww)), [UP(ww, "replace")]), Uw("replaceAll", (() => Jw(ww)), [UP(ww, "replace all")])], (0, uw.d)("button", {
          name: "close",
          onclick: () => bw(ww),
          "aria-label": UP(ww, "close"),
          type: "button"
        }, ["\xd7"])])
      }
      commit() {
        let ww = new dw({
          search: this.searchField.value,
          caseSensitive: this.caseField.checked,
          regexp: this.reField.checked,
          wholeWord: this.wordField.checked,
          replace: this.replaceField.value
        });
        ww.eq(this.query) || (this.query = ww, this.view.dispatch({
          effects: Yw.of(ww)
        }))
      }
      keydown(ww) {
        (0, Fw.hb)(this.view, ww, "search-panel") ? ww.preventDefault(): 13 == ww.keyCode && ww.target == this.searchField ? (ww.preventDefault(), (ww.shiftKey ? Rw : yw)(this.view)) : 13 == ww.keyCode && ww.target == this.replaceField && (ww.preventDefault(), Tw(this.view))
      }
      update(ww) {
        for (let Pw of ww.transactions)
          for (let ww of Pw.effects) ww.is(Yw) && !ww.value.eq(this.query) && this.setQuery(ww.value)
      }
      setQuery(ww) {
        this.query = ww, this.searchField.value = ww.search, this.replaceField.value = ww.replace, this.caseField.checked = ww.caseSensitive, this.reField.checked = ww.regexp, this.wordField.checked = ww.wholeWord
      }
      mount() {
        this.searchField.select()
      }
      get pos() {
        return 80
      }
      get top() {
        return this.view.state.facet(lw).top
      }
    }

    function UP(ww, Pw) {
      return ww.state.phrase(Pw)
    }
    const FP = 30,
      DP = /[\s\.,:;?!]/;

    function uP(ww, Pw) {
      let {
        from: Uw,
        to: Dw
      } = Pw, uw = ww.state.doc.lineAt(Uw), jw = ww.state.doc.lineAt(Dw).to, pw = Math.max(uw.from, Uw - FP), ow = Math.min(jw, Dw + FP), Lw = ww.state.sliceDoc(pw, ow);
      if (pw != uw.from)
        for (let Fw = 0; Fw < FP; Fw++)
          if (!DP.test(Lw[Fw + 1]) && DP.test(Lw[Fw])) {
            Lw = Lw.slice(Fw);
            break
          } if (ow != jw)
        for (let Fw = Lw.length - 1; Fw > Lw.length - FP; Fw--)
          if (!DP.test(Lw[Fw - 1]) && DP.test(Lw[Fw])) {
            Lw = Lw.slice(0, Fw);
            break
          } return Fw.l.announce.of(`${ww.state.phrase("current match")}. ${Lw} ${ww.state.phrase("on line")} ${uw.number}.`)
    }
    const jP = Fw.l.baseTheme({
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
      pP = [iw, Dw.u.low(vw), jP]
  },
  55391: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => zw,
      h: () => KP,
      l: () => qD,
      n: () => jj,
      p: () => XP,
      q: () => fw,
      u: () => fu,
      x: () => XD,
      z: () => ju,
      D: () => Xu,
      E: () => Vu,
      F: () => tj,
      J: () => Wu,
      I: () => Bj,
      N: () => hu,
      Q: () => Ju,
      S: () => iD,
      W: () => qj,
      Z: () => JP,
      bb: () => Au,
      fb: () => qu,
      hb: () => GD,
      ib: () => Uj,
      jb: () => Pj,
      nb: () => Cu
    });
    for (var Fw = Uw(55385), Dw = Uw(55399), uw = {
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
      }, jw = {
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
      }, pw = "undefined" != typeof navigator && /Mac/.test(navigator.platform), ow = "undefined" != typeof navigator && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent), Lw = 0; Lw < 10; Lw++) uw[48 + Lw] = uw[96 + Lw] = String(Lw);
    for (Lw = 1; Lw <= 24; Lw++) uw[Lw + 111] = "F" + Lw;
    for (Lw = 65; Lw <= 90; Lw++) uw[Lw] = String.fromCharCode(Lw + 32), jw[Lw] = String.fromCharCode(Lw);
    for (var Kw in uw) jw.hasOwnProperty(Kw) || (jw[Kw] = uw[Kw]);
    var tw = Uw(55403);
    let ew = "undefined" != typeof navigator ? navigator : {
        userAgent: "",
        vendor: "",
        platform: ""
      },
      Qw = "undefined" != typeof document ? document : {
        documentElement: {
          style: {}
        }
      };
    const hw = /Edge\/(\d+)/.exec(ew.userAgent),
      Ew = /MSIE \d/.test(ew.userAgent),
      Zw = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(ew.userAgent),
      gw = !!(Ew || Zw || hw),
      Ww = !gw && /gecko\/(\d+)/i.test(ew.userAgent),
      nw = !gw && /Chrome\/(\d+)/.exec(ew.userAgent),
      sw = "webkitFontSmoothing" in Qw.documentElement.style,
      aw = !gw && /Apple Computer/.test(ew.vendor),
      Aw = aw && (/Mobile\/\w+/.test(ew.userAgent) || ew.maxTouchPoints > 2);
    var lw = {
      mac: Aw || /Mac/.test(ew.platform),
      windows: /Win/.test(ew.platform),
      linux: /Linux|X11/.test(ew.platform),
      ie: gw,
      ie_version: Ew ? Qw.documentMode || 6 : Zw ? +Zw[1] : hw ? +hw[1] : 0,
      gecko: Ww,
      gecko_version: Ww ? +(/Firefox\/(\d+)/.exec(ew.userAgent) || [0, 0])[1] : 0,
      chrome: !!nw,
      chrome_version: nw ? +nw[1] : 0,
      ios: Aw,
      android: /Android\b/.test(ew.userAgent),
      webkit: sw,
      webkit_version: sw ? +(/\bAppleWebKit\/(\d+)/.exec(ew.userAgent) || [0, 0])[1] : 0,
      safari: aw,
      safari_version: aw ? +(/\bVersion\/(\d+(\.\d+)?)/.exec(ew.userAgent) || [0, 0])[1] : 0,
      tabSize: null != Qw.documentElement.style.tabSize ? "tab-size" : "-moz-tab-size"
    };

    function dw(ww, Pw) {
      for (let Uw in ww) "class" == Uw && Pw.class ? Pw.class += " " + ww.class : "style" == Uw && Pw.style ? Pw.style += ";" + ww.style : Pw[Uw] = ww[Uw];
      return Pw
    }
    const Hw = Object.create(null);

    function qw(ww, Pw, Uw) {
      if (ww == Pw) return !0;
      ww || (ww = Hw), Pw || (Pw = Hw);
      let Fw = Object.keys(ww),
        Dw = Object.keys(Pw);
      if (Fw.length - (Uw && Fw.indexOf(Uw) > -1 ? 1 : 0) != Dw.length - (Uw && Dw.indexOf(Uw) > -1 ? 1 : 0)) return !1;
      for (let uw of Fw)
        if (uw != Uw && (-1 == Dw.indexOf(uw) || ww[uw] !== Pw[uw])) return !1;
      return !0
    }

    function Mw(ww, Pw, Uw) {
      let Fw = !1;
      if (Pw)
        for (let Dw in Pw) Uw && Dw in Uw || (Fw = !0, "style" == Dw ? ww.style.cssText = "" : ww.removeAttribute(Dw));
      if (Uw)
        for (let Dw in Uw) Pw && Pw[Dw] == Uw[Dw] || (Fw = !0, "style" == Dw ? ww.style.cssText = Uw[Dw] : ww.setAttribute(Dw, Uw[Dw]));
      return Fw
    }

    function mw(ww) {
      let Pw = Object.create(null);
      for (let Uw = 0; Uw < ww.attributes.length; Uw++) {
        let Fw = ww.attributes[Uw];
        Pw[Fw.name] = Fw.value
      }
      return Pw
    }
    class fw {
      eq(ww) {
        return !1
      }
      updateDOM(ww, Pw, Uw) {
        return !1
      }
      compare(ww) {
        return this == ww || this.constructor == ww.constructor && this.eq(ww)
      }
      get estimatedHeight() {
        return -1
      }
      get lineBreaks() {
        return 0
      }
      ignoreEvent(ww) {
        return !0
      }
      coordsAt(ww, Pw, Uw) {
        return null
      }
      get isHidden() {
        return !1
      }
      get editable() {
        return !1
      }
      destroy(ww) {}
    }
    var Bw = function(ww) {
      return ww[ww.Text = 0] = "Text", ww[ww.WidgetBefore = 1] = "WidgetBefore", ww[ww.WidgetAfter = 2] = "WidgetAfter", ww[ww.WidgetRange = 3] = "WidgetRange", ww
    }(Bw || (Bw = {}));
    class zw extends Fw.E {
      constructor(ww, Pw, Uw, Fw) {
        super(), this.startSide = ww, this.endSide = Pw, this.widget = Uw, this.spec = Fw
      }
      get heightRelevant() {
        return !1
      }
      static mark(ww) {
        return new Yw(ww)
      }
      static widget(ww) {
        let Pw = Math.max(-1e4, Math.min(1e4, ww.side || 0)),
          Uw = !!ww.block;
        return Pw += Uw && !ww.inlineOrder ? Pw > 0 ? 3e8 : -4e8 : Pw > 0 ? 1e8 : -1e8, new iw(ww, Pw, Pw, Uw, ww.widget || null, !1)
      }
      static replace(ww) {
        let Pw, Uw, Fw = !!ww.block;
        if (ww.isBlockGap) Pw = -5e8, Uw = 4e8;
        else {
          let {
            start: Dw,
            end: uw
          } = kw(ww, Fw);
          Pw = (Dw ? Fw ? -3e8 : -1 : 5e8) - 1, Uw = 1 + (uw ? Fw ? 2e8 : 1 : -6e8)
        }
        return new iw(ww, Pw, Uw, Fw, ww.widget || null, !0)
      }
      static line(ww) {
        return new Sw(ww)
      }
      static set(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return Fw.A.of(ww, Pw)
      }
      hasHeight() {
        return !!this.widget && this.widget.estimatedHeight > -1
      }
    }
    zw.none = Fw.A.empty;
    class Yw extends zw {
      constructor(ww) {
        let {
          start: Pw,
          end: Uw
        } = kw(ww);
        super(Pw ? -1 : 5e8, Uw ? 1 : -6e8, null, ww), this.tagName = ww.tagName || "span", this.attrs = ww.class && ww.attributes ? dw(ww.attributes, {
          class: ww.class
        }) : ww.class ? {
          class: ww.class
        } : ww.attributes || Hw
      }
      eq(ww) {
        return this == ww || ww instanceof Yw && this.tagName == ww.tagName && qw(this.attrs, ww.attrs)
      }
      range(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ww;
        if (ww >= Pw) throw new RangeError("Mark decorations may not be empty");
        return super.range(ww, Pw)
      }
    }
    Yw.prototype.point = !1;
    class Sw extends zw {
      constructor(ww) {
        super(-2e8, -2e8, null, ww)
      }
      eq(ww) {
        return ww instanceof Sw && this.spec.class == ww.spec.class && qw(this.spec.attributes, ww.spec.attributes)
      }
      range(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ww;
        if (Pw != ww) throw new RangeError("Line decoration ranges must be zero-length");
        return super.range(ww, Pw)
      }
    }
    Sw.prototype.mapMode = Fw.t.TrackBefore, Sw.prototype.point = !0;
    class iw extends zw {
      constructor(ww, Pw, Uw, Dw, uw, jw) {
        super(Pw, Uw, uw, ww), this.block = Dw, this.isReplace = jw, this.mapMode = Dw ? Pw <= 0 ? Fw.t.TrackBefore : Fw.t.TrackAfter : Fw.t.TrackDel
      }
      get type() {
        return this.startSide != this.endSide ? Bw.WidgetRange : this.startSide <= 0 ? Bw.WidgetBefore : Bw.WidgetAfter
      }
      get heightRelevant() {
        return this.block || !!this.widget && (this.widget.estimatedHeight >= 5 || this.widget.lineBreaks > 0)
      }
      eq(ww) {
        return ww instanceof iw && (Pw = this.widget, Uw = ww.widget, Pw == Uw || !!(Pw && Uw && Pw.compare(Uw))) && this.block == ww.block && this.startSide == ww.startSide && this.endSide == ww.endSide;
        var Pw, Uw
      }
      range(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ww;
        if (this.isReplace && (ww > Pw || ww == Pw && this.startSide > 0 && this.endSide <= 0)) throw new RangeError("Invalid range for replacement decoration");
        if (!this.isReplace && Pw != ww) throw new RangeError("Widget decorations can only have zero-length ranges");
        return super.range(ww, Pw)
      }
    }

    function kw(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        {
          inclusiveStart: Uw,
          inclusiveEnd: Fw
        } = ww;
      return null == Uw && (Uw = ww.inclusive), null == Fw && (Fw = ww.inclusive), {
        start: null !== Uw && void 0 !== Uw ? Uw : Pw,
        end: null !== Fw && void 0 !== Fw ? Fw : Pw
      }
    }

    function xw(ww, Pw, Uw) {
      let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Dw = Uw.length - 1;
      Dw >= 0 && Uw[Dw] + Fw >= ww ? Uw[Dw] = Math.max(Uw[Dw], Pw) : Uw.push(ww, Pw)
    }
    iw.prototype.point = !0;
    class Gw extends Fw.E {
      constructor(ww, Pw) {
        super(), this.tagName = ww, this.attributes = Pw
      }
      eq(ww) {
        return ww == this || ww instanceof Gw && this.tagName == ww.tagName && qw(this.attributes, ww.attributes)
      }
      static create(ww) {
        return new Gw(ww.tagName, ww.attributes || Hw)
      }
      static set(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return Fw.A.of(ww, Pw)
      }
    }

    function vw(ww) {
      let Pw;
      return Pw = 11 == ww.nodeType ? ww.getSelection ? ww : ww.ownerDocument : ww, Pw.getSelection()
    }

    function Cw(ww, Pw) {
      return !!Pw && (ww == Pw || ww.contains(1 != Pw.nodeType ? Pw.parentNode : Pw))
    }

    function yw(ww, Pw) {
      if (!Pw.anchorNode) return !1;
      try {
        return Cw(ww, Pw.anchorNode)
      } catch (Uw) {
        return !1
      }
    }

    function Rw(ww) {
      return 3 == ww.nodeType ? DP(ww, 0, ww.nodeValue.length).getClientRects() : 1 == ww.nodeType ? ww.getClientRects() : []
    }

    function Ow(ww, Pw, Uw, Fw) {
      return !!Uw && (Vw(ww, Pw, Uw, Fw, -1) || Vw(ww, Pw, Uw, Fw, 1))
    }

    function Tw(ww) {
      for (var Pw = 0;; Pw++)
        if (!(ww = ww.previousSibling)) return Pw
    }

    function Jw(ww) {
      return 1 == ww.nodeType && /^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(ww.nodeName)
    }

    function Vw(ww, Pw, Uw, Fw, Dw) {
      for (;;) {
        if (ww == Uw && Pw == Fw) return !0;
        if (Pw == (Dw < 0 ? 0 : rw(ww))) {
          if ("DIV" == ww.nodeName) return !1;
          let Uw = ww.parentNode;
          if (!Uw || 1 != Uw.nodeType) return !1;
          Pw = Tw(ww) + (Dw < 0 ? 0 : 1), ww = Uw
        } else {
          if (1 != ww.nodeType) return !1;
          if (1 == (ww = ww.childNodes[Pw + (Dw < 0 ? -1 : 0)]).nodeType && "false" == ww.contentEditable) return !1;
          Pw = Dw < 0 ? rw(ww) : 0
        }
      }
    }

    function rw(ww) {
      return 3 == ww.nodeType ? ww.nodeValue.length : ww.childNodes.length
    }

    function Iw(ww, Pw) {
      let Uw = Pw ? ww.left : ww.right;
      return {
        left: Uw,
        right: Uw,
        top: ww.top,
        bottom: ww.bottom
      }
    }

    function Xw(ww) {
      let Pw = ww.visualViewport;
      return Pw ? {
        left: 0,
        right: Pw.width,
        top: 0,
        bottom: Pw.height
      } : {
        left: 0,
        right: ww.innerWidth,
        top: 0,
        bottom: ww.innerHeight
      }
    }

    function Nw(ww, Pw) {
      let Uw = Pw.width / ww.offsetWidth,
        Fw = Pw.height / ww.offsetHeight;
      return (Uw > .995 && Uw < 1.005 || !isFinite(Uw) || Math.abs(Pw.width - ww.offsetWidth) < 1) && (Uw = 1), (Fw > .995 && Fw < 1.005 || !isFinite(Fw) || Math.abs(Pw.height - ww.offsetHeight) < 1) && (Fw = 1), {
        scaleX: Uw,
        scaleY: Fw
      }
    }

    function bw(ww) {
      let Pw = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
        Uw = ww.ownerDocument,
        Fw = null,
        Dw = null;
      for (let uw = ww.parentNode; uw && (uw != Uw.body && (Pw && !Fw || !Dw));)
        if (1 == uw.nodeType) !Dw && uw.scrollHeight > uw.clientHeight && (Dw = uw), Pw && !Fw && uw.scrollWidth > uw.clientWidth && (Fw = uw), uw = uw.assignedSlot || uw.parentNode;
        else {
          if (11 != uw.nodeType) break;
          uw = uw.host
        } return {
        x: Fw,
        y: Dw
      }
    }
    Gw.prototype.startSide = Gw.prototype.endSide = -1;
    class wP {
      constructor() {
        this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0
      }
      eq(ww) {
        return this.anchorNode == ww.anchorNode && this.anchorOffset == ww.anchorOffset && this.focusNode == ww.focusNode && this.focusOffset == ww.focusOffset
      }
      setRange(ww) {
        let {
          anchorNode: Pw,
          focusNode: Uw
        } = ww;
        this.set(Pw, Math.min(ww.anchorOffset, Pw ? rw(Pw) : 0), Uw, Math.min(ww.focusOffset, Uw ? rw(Uw) : 0))
      }
      set(ww, Pw, Uw, Fw) {
        this.anchorNode = ww, this.anchorOffset = Pw, this.focusNode = Uw, this.focusOffset = Fw
      }
    }
    let PP, UP = null;

    function FP(ww) {
      if (ww.setActive) return ww.setActive();
      if (UP) return ww.focus(UP);
      let Pw = [];
      for (let Uw = ww; Uw && (Pw.push(Uw, Uw.scrollTop, Uw.scrollLeft), Uw != Uw.ownerDocument); Uw = Uw.parentNode);
      if (ww.focus(null == UP ? {
          get preventScroll() {
            return UP = {
              preventScroll: !0
            }, !0
          }
        } : void 0), !UP) {
        UP = !1;
        for (let ww = 0; ww < Pw.length;) {
          let Uw = Pw[ww++],
            Fw = Pw[ww++],
            Dw = Pw[ww++];
          Uw.scrollTop != Fw && (Uw.scrollTop = Fw), Uw.scrollLeft != Dw && (Uw.scrollLeft = Dw)
        }
      }
    }

    function DP(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Pw,
        Fw = PP || (PP = document.createRange());
      return Fw.setEnd(ww, Uw), Fw.setStart(ww, Pw), Fw
    }

    function uP(ww, Pw, Uw, Fw) {
      let Dw = {
        key: Pw,
        code: Pw,
        keyCode: Uw,
        which: Uw,
        cancelable: !0
      };
      Fw && ({
        altKey: Dw.altKey,
        ctrlKey: Dw.ctrlKey,
        shiftKey: Dw.shiftKey,
        metaKey: Dw.metaKey
      } = Fw);
      let uw = new KeyboardEvent("keydown", Dw);
      uw.synthetic = !0, ww.dispatchEvent(uw);
      let jw = new KeyboardEvent("keyup", Dw);
      return jw.synthetic = !0, ww.dispatchEvent(jw), uw.defaultPrevented || jw.defaultPrevented
    }

    function jP(ww) {
      return ww instanceof Window ? ww.pageYOffset > Math.max(0, ww.document.documentElement.scrollHeight - ww.innerHeight - 4) : ww.scrollTop > Math.max(1, ww.scrollHeight - ww.clientHeight - 4)
    }

    function pP(ww, Pw) {
      for (let Uw = ww, Fw = Pw;;) {
        if (3 == Uw.nodeType && Fw > 0) return {
          node: Uw,
          offset: Fw
        };
        if (1 == Uw.nodeType && Fw > 0) {
          if ("false" == Uw.contentEditable) return null;
          Uw = Uw.childNodes[Fw - 1], Fw = rw(Uw)
        } else {
          if (!Uw.parentNode || Jw(Uw)) return null;
          Fw = Tw(Uw), Uw = Uw.parentNode
        }
      }
    }

    function oP(ww, Pw) {
      for (let Uw = ww, Fw = Pw;;) {
        if (3 == Uw.nodeType && Fw < Uw.nodeValue.length) return {
          node: Uw,
          offset: Fw
        };
        if (1 == Uw.nodeType && Fw < Uw.childNodes.length) {
          if ("false" == Uw.contentEditable) return null;
          Uw = Uw.childNodes[Fw], Fw = 0
        } else {
          if (!Uw.parentNode || Jw(Uw)) return null;
          Fw = Tw(Uw) + 1, Uw = Uw.parentNode
        }
      }
    }
    lw.safari && lw.safari_version >= 26 && (UP = !1);
    class LP {
      constructor(ww, Pw) {
        let Uw = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.node = ww, this.offset = Pw, this.precise = Uw
      }
      static before(ww, Pw) {
        return new LP(ww.parentNode, Tw(ww), Pw)
      }
      static after(ww, Pw) {
        return new LP(ww.parentNode, Tw(ww) + 1, Pw)
      }
    }
    var KP = function(ww) {
      return ww[ww.LTR = 0] = "LTR", ww[ww.RTL = 1] = "RTL", ww
    }(KP || (KP = {}));
    const tP = KP.LTR,
      eP = KP.RTL;

    function QP(ww) {
      let Pw = [];
      for (let Uw = 0; Uw < ww.length; Uw++) Pw.push(1 << +ww[Uw]);
      return Pw
    }
    const hP = QP("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"),
      EP = QP("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333"),
      ZP = Object.create(null),
      gP = [];
    for (let zj of ["()", "[]", "{}"]) {
      let ww = zj.charCodeAt(0),
        Pw = zj.charCodeAt(1);
      ZP[ww] = Pw, ZP[Pw] = -ww
    }

    function WP(ww) {
      return ww <= 247 ? hP[ww] : 1424 <= ww && ww <= 1524 ? 2 : 1536 <= ww && ww <= 1785 ? EP[ww - 1536] : 1774 <= ww && ww <= 2220 ? 4 : 8192 <= ww && ww <= 8204 ? 256 : 64336 <= ww && ww <= 65023 ? 4 : 1
    }
    const nP = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/;
    class sP {
      get dir() {
        return this.level % 2 ? eP : tP
      }
      constructor(ww, Pw, Uw) {
        this.from = ww, this.to = Pw, this.level = Uw
      }
      side(ww, Pw) {
        return this.dir == Pw == ww ? this.to : this.from
      }
      forward(ww, Pw) {
        return ww == (this.dir == Pw)
      }
      static find(ww, Pw, Uw, Fw) {
        let Dw = -1;
        for (let uw = 0; uw < ww.length; uw++) {
          let jw = ww[uw];
          if (jw.from <= Pw && jw.to >= Pw) {
            if (jw.level == Uw) return uw;
            (Dw < 0 || (0 != Fw ? Fw < 0 ? jw.from < Pw : jw.to > Pw : ww[Dw].level > jw.level)) && (Dw = uw)
          }
        }
        if (Dw < 0) throw new RangeError("Index out of range");
        return Dw
      }
    }

    function aP(ww, Pw) {
      if (ww.length != Pw.length) return !1;
      for (let Uw = 0; Uw < ww.length; Uw++) {
        let Fw = ww[Uw],
          Dw = Pw[Uw];
        if (Fw.from != Dw.from || Fw.to != Dw.to || Fw.direction != Dw.direction || !aP(Fw.inner, Dw.inner)) return !1
      }
      return !0
    }
    const AP = [];

    function lP(ww, Pw, Uw, Fw, Dw, uw, jw) {
      let pw = Fw % 2 ? 2 : 1;
      if (Fw % 2 == Dw % 2)
        for (let ow = Pw, Lw = 0; ow < Uw;) {
          let Pw = !0,
            Kw = !1;
          if (Lw == uw.length || ow < uw[Lw].from) {
            let ww = AP[ow];
            ww != pw && (Pw = !1, Kw = 16 == ww)
          }
          let tw = Pw || 1 != pw ? null : [],
            ew = Pw ? Fw : Fw + 1,
            Qw = ow;
          ww: for (;;)
            if (Lw < uw.length && Qw == uw[Lw].from) {
              if (Kw) break ww;
              let hw = uw[Lw];
              if (!Pw)
                for (let ww = hw.to, Pw = Lw + 1;;) {
                  if (ww == Uw) break ww;
                  if (!(Pw < uw.length && uw[Pw].from == ww)) {
                    if (AP[ww] == pw) break ww;
                    break
                  }
                  ww = uw[Pw++].to
                }
              if (Lw++, tw) tw.push(hw);
              else {
                hw.from > ow && jw.push(new sP(ow, hw.from, ew)), dP(ww, hw.direction == tP != !(ew % 2) ? Fw + 1 : Fw, Dw, hw.inner, hw.from, hw.to, jw), ow = hw.to
              }
              Qw = hw.to
            } else {
              if (Qw == Uw || (Pw ? AP[Qw] != pw : AP[Qw] == pw)) break;
              Qw++
            } tw ? lP(ww, ow, Qw, Fw + 1, Dw, tw, jw) : ow < Qw && jw.push(new sP(ow, Qw, ew)), ow = Qw
        } else
          for (let ow = Uw, Lw = uw.length; ow > Pw;) {
            let Uw = !0,
              Kw = !1;
            if (!Lw || ow > uw[Lw - 1].to) {
              let ww = AP[ow - 1];
              ww != pw && (Uw = !1, Kw = 16 == ww)
            }
            let tw = Uw || 1 != pw ? null : [],
              ew = Uw ? Fw : Fw + 1,
              Qw = ow;
            ww: for (;;)
              if (Lw && Qw == uw[Lw - 1].to) {
                if (Kw) break ww;
                let hw = uw[--Lw];
                if (!Uw)
                  for (let ww = hw.from, Uw = Lw;;) {
                    if (ww == Pw) break ww;
                    if (!Uw || uw[Uw - 1].to != ww) {
                      if (AP[ww - 1] == pw) break ww;
                      break
                    }
                    ww = uw[--Uw].from
                  }
                if (tw) tw.push(hw);
                else {
                  hw.to < ow && jw.push(new sP(hw.to, ow, ew)), dP(ww, hw.direction == tP != !(ew % 2) ? Fw + 1 : Fw, Dw, hw.inner, hw.from, hw.to, jw), ow = hw.from
                }
                Qw = hw.from
              } else {
                if (Qw == Pw || (Uw ? AP[Qw - 1] != pw : AP[Qw - 1] == pw)) break;
                Qw--
              } tw ? lP(ww, Qw, ow, Fw + 1, Dw, tw, jw) : Qw < ow && jw.push(new sP(Qw, ow, ew)), ow = Qw
          }
    }

    function dP(ww, Pw, Uw, Fw, Dw, uw, jw) {
      let pw = Pw % 2 ? 2 : 1;
      ! function(ww, Pw, Uw, Fw, Dw) {
        for (let uw = 0; uw <= Fw.length; uw++) {
          let jw = uw ? Fw[uw - 1].to : Pw,
            pw = uw < Fw.length ? Fw[uw].from : Uw,
            ow = uw ? 256 : Dw;
          for (let Pw = jw, Uw = ow, Fw = ow; Pw < pw; Pw++) {
            let Dw = WP(ww.charCodeAt(Pw));
            512 == Dw ? Dw = Uw : 8 == Dw && 4 == Fw && (Dw = 16), AP[Pw] = 4 == Dw ? 2 : Dw, 7 & Dw && (Fw = Dw), Uw = Dw
          }
          for (let ww = jw, Pw = ow, Fw = ow; ww < pw; ww++) {
            let Dw = AP[ww];
            if (128 == Dw) ww < pw - 1 && Pw == AP[ww + 1] && 24 & Pw ? Dw = AP[ww] = Pw : AP[ww] = 256;
            else if (64 == Dw) {
              let Dw = ww + 1;
              for (; Dw < pw && 64 == AP[Dw];) Dw++;
              let uw = ww && 8 == Pw || Dw < Uw && 8 == AP[Dw] ? 1 == Fw ? 1 : 8 : 256;
              for (let Pw = ww; Pw < Dw; Pw++) AP[Pw] = uw;
              ww = Dw - 1
            } else 8 == Dw && 1 == Fw && (AP[ww] = 1);
            Pw = Dw, 7 & Dw && (Fw = Dw)
          }
        }
      }(ww, Dw, uw, Fw, pw),
      function(ww, Pw, Uw, Fw, Dw) {
        let uw = 1 == Dw ? 2 : 1;
        for (let jw = 0, pw = 0, ow = 0; jw <= Fw.length; jw++) {
          let Lw = jw ? Fw[jw - 1].to : Pw,
            Kw = jw < Fw.length ? Fw[jw].from : Uw;
          for (let Pw, Uw, Fw, jw = Lw; jw < Kw; jw++)
            if (Uw = ZP[Pw = ww.charCodeAt(jw)])
              if (Uw < 0) {
                for (let ww = pw - 3; ww >= 0; ww -= 3)
                  if (gP[ww + 1] == -Uw) {
                    let Pw = gP[ww + 2],
                      Uw = 2 & Pw ? Dw : 4 & Pw ? 1 & Pw ? uw : Dw : 0;
                    Uw && (AP[jw] = AP[gP[ww]] = Uw), pw = ww;
                    break
                  }
              } else {
                if (189 == gP.length) break;
                gP[pw++] = jw, gP[pw++] = Pw, gP[pw++] = ow
              }
          else if (2 == (Fw = AP[jw]) || 1 == Fw) {
            let ww = Fw == Dw;
            ow = ww ? 0 : 1;
            for (let Pw = pw - 3; Pw >= 0; Pw -= 3) {
              let Uw = gP[Pw + 2];
              if (2 & Uw) break;
              if (ww) gP[Pw + 2] |= 2;
              else {
                if (4 & Uw) break;
                gP[Pw + 2] |= 4
              }
            }
          }
        }
      }(ww, Dw, uw, Fw, pw),
      function(ww, Pw, Uw, Fw) {
        for (let Dw = 0, uw = Fw; Dw <= Uw.length; Dw++) {
          let jw = Dw ? Uw[Dw - 1].to : ww,
            pw = Dw < Uw.length ? Uw[Dw].from : Pw;
          for (let ow = jw; ow < pw;) {
            let jw = AP[ow];
            if (256 == jw) {
              let jw = ow + 1;
              for (;;)
                if (jw == pw) {
                  if (Dw == Uw.length) break;
                  jw = Uw[Dw++].to, pw = Dw < Uw.length ? Uw[Dw].from : Pw
                } else {
                  if (256 != AP[jw]) break;
                  jw++
                } let Lw = 1 == uw,
                Kw = Lw == (1 == (jw < Pw ? AP[jw] : Fw)) ? Lw ? 1 : 2 : Fw;
              for (let Pw = jw, Fw = Dw, uw = Fw ? Uw[Fw - 1].to : ww; Pw > ow;) Pw == uw && (Pw = Uw[--Fw].from, uw = Fw ? Uw[Fw - 1].to : ww), AP[--Pw] = Kw;
              ow = jw
            } else uw = jw, ow++
          }
        }
      }(Dw, uw, Fw, pw), lP(ww, Dw, uw, Pw, Uw, Fw, jw)
    }

    function HP(ww, Pw, Uw) {
      if (!ww) return [new sP(0, 0, Pw == eP ? 1 : 0)];
      if (Pw == tP && !Uw.length && !nP.test(ww)) return qP(ww.length);
      if (Uw.length)
        for (; ww.length > AP.length;) AP[AP.length] = 256;
      let Fw = [],
        Dw = Pw == tP ? 0 : 1;
      return dP(ww, Dw, Dw, Uw, 0, ww.length, Fw), Fw
    }

    function qP(ww) {
      return [new sP(0, ww, 0)]
    }
    let MP = "";

    function mP(ww, Pw, Uw, Dw, uw) {
      var jw;
      let pw = Dw.head - ww.from,
        ow = sP.find(Pw, pw, null !== (jw = Dw.bidiLevel) && void 0 !== jw ? jw : -1, Dw.assoc),
        Lw = Pw[ow],
        Kw = Lw.side(uw, Uw);
      if (pw == Kw) {
        let ww = ow += uw ? 1 : -1;
        if (ww < 0 || ww >= Pw.length) return null;
        Lw = Pw[ow = ww], pw = Lw.side(!uw, Uw), Kw = Lw.side(uw, Uw)
      }
      let tw = (0, Fw.Z)(ww.text, pw, Lw.forward(uw, Uw));
      (tw < Lw.from || tw > Lw.to) && (tw = Kw), MP = ww.text.slice(Math.min(pw, tw), Math.max(pw, tw));
      let ew = ow == (uw ? Pw.length - 1 : 0) ? null : Pw[ow + (uw ? 1 : -1)];
      return ew && tw == Kw && ew.level + (uw ? 0 : 1) < Lw.level ? Fw.j.cursor(ew.side(!uw, Uw) + ww.from, ew.forward(uw, Uw) ? 1 : -1, ew.level) : Fw.j.cursor(tw + ww.from, Lw.forward(uw, Uw) ? -1 : 1, Lw.level)
    }

    function fP(ww, Pw, Uw) {
      for (let Fw = Pw; Fw < Uw; Fw++) {
        let Pw = WP(ww.charCodeAt(Fw));
        if (1 == Pw) return tP;
        if (2 == Pw || 4 == Pw) return eP
      }
      return tP
    }
    const BP = Fw.p.define(),
      zP = Fw.p.define(),
      YP = Fw.p.define(),
      SP = Fw.p.define(),
      iP = Fw.p.define(),
      kP = Fw.p.define(),
      xP = Fw.p.define(),
      GP = Fw.p.define(),
      vP = Fw.p.define(),
      CP = Fw.p.define({
        combine: ww => ww.some((ww => ww))
      }),
      yP = Fw.p.define({
        combine: ww => ww.some((ww => ww))
      }),
      RP = Fw.p.define();
    class OP {
      constructor(ww, Pw, Uw, Fw, Dw) {
        let uw = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.range = ww, this.y = Pw, this.x = Uw, this.yMargin = Fw, this.xMargin = Dw, this.isSnapshot = uw
      }
      map(ww) {
        return ww.empty ? this : new OP(this.range.map(ww), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
      clip(ww) {
        return this.range.to <= ww.doc.length ? this : new OP(Fw.j.cursor(ww.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
    }
    const cP = Fw.H.define({
        map: (ww, Pw) => ww.map(Pw)
      }),
      TP = Fw.H.define();

    function JP(ww, Pw, Uw) {
      let Fw = ww.facet(SP);
      Fw.length ? Fw[0](Pw) : window.onerror && window.onerror(String(Pw), Uw, void 0, void 0, Pw) || (Uw ? console.error(Uw + ":", Pw) : console.error(Pw))
    }
    const VP = Fw.p.define({
      combine: ww => !ww.length || ww[0]
    });
    let rP = 0;
    const IP = Fw.p.define({
      combine: ww => ww.filter(((Pw, Uw) => {
        for (let Fw = 0; Fw < Uw; Fw++)
          if (ww[Fw].plugin == Pw.plugin) return !1;
        return !0
      }))
    });
    class XP {
      constructor(ww, Pw, Uw, Fw, Dw) {
        this.id = ww, this.create = Pw, this.domEventHandlers = Uw, this.domEventObservers = Fw, this.baseExtensions = Dw(this), this.extension = this.baseExtensions.concat(IP.of({
          plugin: this,
          arg: void 0
        }))
      }
      of(ww) {
        return this.baseExtensions.concat(IP.of({
          plugin: this,
          arg: ww
        }))
      }
      static define(ww, Pw) {
        const {
          eventHandlers: Uw,
          eventObservers: Fw,
          provide: Dw,
          cD: uw
        } = Pw || {};
        return new XP(rP++, ww, Uw, Fw, (ww => {
          let Pw = [];
          return uw && Pw.push(PU.of((Pw => {
            let Uw = Pw.plugin(ww);
            return Uw ? uw(Uw) : zw.none
          }))), Dw && Pw.push(Dw(ww)), Pw
        }))
      }
      static fromClass(ww, Pw) {
        return XP.define(((Pw, Uw) => new ww(Pw, Uw)), Pw)
      }
    }
    class NP {
      constructor(ww) {
        this.spec = ww, this.mustUpdate = null, this.value = null
      }
      get plugin() {
        return this.spec && this.spec.plugin
      }
      update(ww) {
        if (this.value) {
          if (this.mustUpdate) {
            let ww = this.mustUpdate;
            if (this.mustUpdate = null, this.value.update) try {
              this.value.update(ww)
            } catch (Pw) {
              if (JP(ww.state, Pw, "CodeMirror plugin crashed"), this.value.destroy) try {
                this.value.destroy()
              } catch (Uw) {}
              this.deactivate()
            }
          }
        } else if (this.spec) try {
          this.value = this.spec.plugin.create(ww, this.spec.arg)
        } catch (Pw) {
          JP(ww.state, Pw, "CodeMirror plugin crashed"), this.deactivate()
        }
        return this
      }
      destroy(ww) {
        var Pw;
        if (null === (Pw = this.value) || void 0 === Pw ? void 0 : Pw.destroy) try {
          this.value.destroy()
        } catch (Uw) {
          JP(ww.state, Uw, "CodeMirror plugin crashed")
        }
      }
      deactivate() {
        this.spec = this.value = null
      }
    }
    const bP = Fw.p.define(),
      wU = Fw.p.define(),
      PU = Fw.p.define(),
      UU = Fw.p.define(),
      FU = Fw.p.define(),
      DU = Fw.p.define(),
      uU = Fw.p.define();

    function jU(ww, Pw) {
      let Uw = ww.state.facet(uU);
      if (!Uw.length) return Uw;
      let Dw = Uw.map((Pw => Pw instanceof Function ? Pw(ww) : Pw)),
        uw = [];
      return Fw.A.spans(Dw, Pw.from, Pw.to, {
        point() {},
        span(ww, Uw, Fw, Dw) {
          let jw = ww - Pw.from,
            pw = Uw - Pw.from,
            ow = uw;
          for (let uw = Fw.length - 1; uw >= 0; uw--, Dw--) {
            let ww, Uw = Fw[uw].spec.bidiIsolate;
            if (null == Uw && (Uw = fP(Pw.text, jw, pw)), Dw > 0 && ow.length && (ww = ow[ow.length - 1]).to == jw && ww.direction == Uw) ww.to = pw, ow = ww.inner;
            else {
              let ww = {
                from: jw,
                to: pw,
                direction: Uw,
                inner: []
              };
              ow.push(ww), ow = ww.inner
            }
          }
        }
      }), uw
    }
    const pU = Fw.p.define();

    function oU(ww) {
      let Pw = 0,
        Uw = 0,
        Fw = 0,
        Dw = 0;
      for (let uw of ww.state.facet(pU)) {
        let jw = uw(ww);
        jw && (null != jw.left && (Pw = Math.max(Pw, jw.left)), null != jw.right && (Uw = Math.max(Uw, jw.right)), null != jw.top && (Fw = Math.max(Fw, jw.top)), null != jw.bottom && (Dw = Math.max(Dw, jw.bottom)))
      }
      return {
        left: Pw,
        right: Uw,
        top: Fw,
        bottom: Dw
      }
    }
    const LU = Fw.p.define();
    class KU {
      constructor(ww, Pw, Uw, Fw) {
        this.fromA = ww, this.toA = Pw, this.fromB = Uw, this.toB = Fw
      }
      join(ww) {
        return new KU(Math.min(this.fromA, ww.fromA), Math.max(this.toA, ww.toA), Math.min(this.fromB, ww.fromB), Math.max(this.toB, ww.toB))
      }
      addToSet(ww) {
        let Pw = ww.length,
          Uw = this;
        for (; Pw > 0; Pw--) {
          let Fw = ww[Pw - 1];
          if (!(Fw.fromA > Uw.toA)) {
            if (Fw.toA < Uw.fromA) break;
            Uw = Uw.join(Fw), ww.splice(Pw - 1, 1)
          }
        }
        return ww.splice(Pw, 0, Uw), ww
      }
      static extendWithRanges(ww, Pw) {
        if (0 == Pw.length) return ww;
        let Uw = [];
        for (let Fw = 0, Dw = 0, uw = 0;;) {
          let jw = Fw < ww.length ? ww[Fw].fromB : 1e9,
            pw = Dw < Pw.length ? Pw[Dw] : 1e9,
            ow = Math.min(jw, pw);
          if (1e9 == ow) break;
          let Lw = ow + uw,
            Kw = ow,
            tw = Lw;
          for (;;)
            if (Dw < Pw.length && Pw[Dw] <= Kw) {
              let Uw = Pw[Dw + 1];
              Dw += 2, Kw = Math.max(Kw, Uw);
              for (let Pw = Fw; Pw < ww.length && ww[Pw].fromB <= Kw; Pw++) uw = ww[Pw].toA - ww[Pw].toB;
              tw = Math.max(tw, Uw + uw)
            } else {
              if (!(Fw < ww.length && ww[Fw].fromB <= Kw)) break;
              {
                let Pw = ww[Fw++];
                Kw = Math.max(Kw, Pw.toB), tw = Math.max(tw, Pw.toA), uw = Pw.toA - Pw.toB
              }
            } Uw.push(new KU(Lw, tw, ow, Kw))
        }
        return Uw
      }
    }
    class tU {
      constructor(ww, Pw, Uw) {
        this.view = ww, this.state = Pw, this.transactions = Uw, this.flags = 0, this.startState = ww.state, this.changes = Fw.ChangeSet.empty(this.startState.doc.length);
        for (let Fw of Uw) this.changes = this.changes.compose(Fw.changes);
        let Dw = [];
        this.changes.iterChangedRanges(((ww, Pw, Uw, Fw) => Dw.push(new KU(ww, Pw, Uw, Fw)))), this.changedRanges = Dw
      }
      static create(ww, Pw, Uw) {
        return new tU(ww, Pw, Uw)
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
        return this.transactions.some((ww => ww.selection))
      }
      get empty() {
        return 0 == this.flags && 0 == this.transactions.length
      }
    }
    const eU = [];
    class QU {
      constructor(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.dom = ww, this.length = Pw, this.flags = Uw, this.parent = null, ww.cmTile = this
      }
      get breakAfter() {
        return 1 & this.flags
      }
      get children() {
        return eU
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
      sync(ww) {
        if (this.flags |= 2, 4 & this.flags) {
          this.flags &= -5;
          let ww = this.domAttrs;
          ww && function(ww, Pw) {
            for (let Uw = ww.attributes.length - 1; Uw >= 0; Uw--) {
              let Fw = ww.attributes[Uw].name;
              null == Pw[Fw] && ww.removeAttribute(Fw)
            }
            for (let Uw in Pw) {
              let Fw = Pw[Uw];
              "style" == Uw ? ww.style.cssText = Fw : ww.getAttribute(Uw) != Fw && ww.setAttribute(Uw, Fw)
            }
          }(this.dom, ww)
        }
      }
      toString() {
        return this.constructor.name + (this.children.length ? `(${this.children})` : "") + (this.breakAfter ? "#" : "")
      }
      destroy() {
        this.parent = null
      }
      setDOM(ww) {
        this.dom = ww, ww.cmTile = this
      }
      get posAtStart() {
        return this.parent ? this.parent.posBefore(this) : 0
      }
      get posAtEnd() {
        return this.posAtStart + this.length
      }
      posBefore(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.posAtStart;
        for (let Uw of this.children) {
          if (Uw == ww) return Pw;
          Pw += Uw.length + Uw.breakAfter
        }
        throw new RangeError("Invalid child in posBefore")
      }
      posAfter(ww) {
        return this.posBefore(ww) + ww.length
      }
      covers(ww) {
        return !0
      }
      coordsIn(ww, Pw) {
        return null
      }
      domPosFor(ww, Pw) {
        let Uw = Tw(this.dom),
          Fw = this.length ? ww > 0 : Pw > 0;
        return new LP(this.parent.dom, Uw + (Fw ? 1 : 0), 0 == ww || ww == this.length)
      }
      markDirty(ww) {
        this.flags &= -3, ww && (this.flags |= 4), this.parent && 2 & this.parent.flags && this.parent.markDirty(!1)
      }
      get overrideDOMText() {
        return null
      }
      get root() {
        for (let ww = this; ww; ww = ww.parent)
          if (ww instanceof ZU) return ww;
        return null
      }
      static get(ww) {
        return ww.cmTile
      }
    }
    class hU extends QU {
      constructor(ww) {
        super(ww, 0), this._children = []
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
      append(ww) {
        this.children.push(ww), ww.parent = this
      }
      sync(ww) {
        if (2 & this.flags) return;
        super.sync(ww);
        let Pw, Uw = this.dom,
          Fw = null,
          Dw = (null === ww || void 0 === ww ? void 0 : ww.node) == Uw ? ww : null,
          uw = 0;
        for (let jw of this.children) {
          if (jw.sync(ww), uw += jw.length + jw.breakAfter, Pw = Fw ? Fw.nextSibling : Uw.firstChild, Dw && Pw != jw.dom && (Dw.written = !0), jw.dom.parentNode == Uw)
            for (; Pw && Pw != jw.dom;) Pw = EU(Pw);
          else Uw.insertBefore(jw.dom, Pw);
          Fw = jw.dom
        }
        for (Pw = Fw ? Fw.nextSibling : Uw.firstChild, Dw && Pw && (Dw.written = !0); Pw;) Pw = EU(Pw);
        this.length = uw
      }
    }

    function EU(ww) {
      let Pw = ww.nextSibling;
      return ww.parentNode.removeChild(ww), Pw
    }
    class ZU extends hU {
      constructor(ww, Pw) {
        super(Pw), this.view = ww
      }
      owns(ww) {
        for (; ww; ww = ww.parent)
          if (ww == this) return !0;
        return !1
      }
      isBlock() {
        return !0
      }
      nearest(ww) {
        for (;;) {
          if (!ww) return null;
          let Pw = QU.get(ww);
          if (Pw && this.owns(Pw)) return Pw;
          ww = ww.parentNode
        }
      }
      blockTiles(ww) {
        for (let Pw = [], Uw = this, Fw = 0, Dw = 0;;)
          if (Fw == Uw.children.length) {
            if (!Pw.length) return;
            Uw = Uw.parent, Uw.breakAfter && Dw++, Fw = Pw.pop()
          } else {
            let uw = Uw.children[Fw++];
            if (uw instanceof gU) Pw.push(Fw), Uw = uw, Fw = 0;
            else {
              let Pw = Dw + uw.length,
                Uw = ww(uw, Dw);
              if (void 0 !== Uw) return Uw;
              Dw = Pw + uw.breakAfter
            }
          }
      }
      resolveBlock(ww, Pw) {
        let Uw, Fw, Dw = -1,
          uw = -1;
        if (this.blockTiles(((jw, pw) => {
            let ow = pw + jw.length;
            if (ww >= pw && ww <= ow) {
              if (jw.isWidget() && Pw >= -1 && Pw <= 1) {
                if (32 & jw.flags) return !0;
                16 & jw.flags && (Uw = void 0)
              }(pw < ww || ww == ow && (Pw < -1 ? jw.length : jw.covers(1))) && (!Uw || !jw.isWidget() && Uw.isWidget()) && (Uw = jw, Dw = ww - pw), (ow > ww || ww == pw && (Pw > 1 ? jw.length : jw.covers(-1))) && (!Fw || !jw.isWidget() && Fw.isWidget()) && (Fw = jw, uw = ww - pw)
            }
          })), !Uw && !Fw) throw new Error("No tile at position " + ww);
        return Uw && Pw < 0 || !Fw ? {
          tile: Uw,
          offset: Dw
        } : {
          tile: Fw,
          offset: uw
        }
      }
    }
    class gU extends hU {
      constructor(ww, Pw) {
        super(ww), this.wrapper = Pw
      }
      isBlock() {
        return !0
      }
      covers(ww) {
        return !!this.children.length && (ww < 0 ? this.children[0].covers(-1) : this.lastChild.covers(1))
      }
      get domAttrs() {
        return this.wrapper.attributes
      }
      static of (ww, Pw) {
        let Uw = new gU(Pw || document.createElement(ww.tagName), ww);
        return Pw || (Uw.flags |= 4), Uw
      }
    }
    class WU extends hU {
      constructor(ww, Pw) {
        super(ww), this.attrs = Pw
      }
      isLine() {
        return !0
      }
      static start(ww, Pw, Uw) {
        let Fw = new WU(Pw || document.createElement("div"), ww);
        return Pw && Uw || (Fw.flags |= 4), Fw
      }
      get domAttrs() {
        return this.attrs
      }
      resolveInline(ww, Pw, Uw) {
        let Fw = null,
          Dw = -1,
          uw = null,
          jw = -1;
        ! function ww(pw, ow) {
          for (let Lw = 0, Kw = 0; Lw < pw.children.length && Kw <= ow; Lw++) {
            let tw = pw.children[Lw],
              ew = Kw + tw.length;
            ew >= ow && (tw.isComposite() ? ww(tw, ow - Kw) : (!uw || uw.isHidden && (Pw > 0 || Uw && nU(uw, tw))) && (ew > ow || 32 & tw.flags) ? (uw = tw, jw = ow - Kw) : (Kw < ow || 16 & tw.flags && !tw.isHidden) && (Fw = tw, Dw = ow - Kw)), Kw = ew
          }
        }(this, ww);
        let pw = (Pw < 0 ? Fw : uw) || Fw || uw;
        return pw ? {
          tile: pw,
          offset: pw == Fw ? Dw : jw
        } : null
      }
      coordsIn(ww, Pw) {
        let Uw = this.resolveInline(ww, Pw, !0);
        return Uw ? Uw.tile.coordsIn(Math.max(0, Uw.offset), Pw) : function(ww) {
          let Pw = ww.dom.lastChild;
          if (!Pw) return ww.dom.getBoundingClientRect();
          let Uw = Rw(Pw);
          return Uw[Uw.length - 1] || null
        }(this)
      }
      domIn(ww, Pw) {
        let Uw = this.resolveInline(ww, Pw);
        if (Uw) {
          let {
            tile: ww,
            offset: Fw
          } = Uw;
          if (this.dom.contains(ww.dom)) return ww.isText() ? new LP(ww.dom, Math.min(ww.dom.nodeValue.length, Fw)) : ww.domPosFor(Fw, 16 & ww.flags ? 1 : 32 & ww.flags ? -1 : Pw);
          let Dw = Uw.tile.parent,
            uw = !1;
          for (let Pw of Dw.children) {
            if (uw) return new LP(Pw.dom, 0);
            Pw == Uw.tile && (uw = !0)
          }
        }
        return new LP(this.dom, 0)
      }
    }

    function nU(ww, Pw) {
      let Uw = ww.coordsIn(0, 1),
        Fw = Pw.coordsIn(0, 1);
      return Uw && Fw && Fw.top < Uw.bottom
    }
    class sU extends hU {
      constructor(ww, Pw) {
        super(ww), this.mark = Pw
      }
      get domAttrs() {
        return this.mark.attrs
      }
      static of (ww, Pw) {
        let Uw = new sU(Pw || document.createElement(ww.tagName), ww);
        return Pw || (Uw.flags |= 4), Uw
      }
    }
    class aU extends QU {
      constructor(ww, Pw) {
        super(ww, Pw.length), this.text = Pw
      }
      sync(ww) {
        2 & this.flags || (super.sync(ww), this.dom.nodeValue != this.text && (ww && ww.node == this.dom && (ww.written = !0), this.dom.nodeValue = this.text))
      }
      isText() {
        return !0
      }
      toString() {
        return JSON.stringify(this.text)
      }
      coordsIn(ww, Pw) {
        let Uw = this.dom.nodeValue.length;
        ww > Uw && (ww = Uw);
        let Fw = ww,
          Dw = ww,
          uw = 0;
        0 == ww && Pw < 0 || ww == Uw && Pw >= 0 ? lw.chrome || lw.gecko || (ww ? (Fw--, uw = 1) : Dw < Uw && (Dw++, uw = -1)) : Pw < 0 ? Fw-- : Dw < Uw && Dw++;
        let jw = DP(this.dom, Fw, Dw).getClientRects();
        if (!jw.length) return null;
        let pw = jw[(uw ? uw < 0 : Pw >= 0) ? 0 : jw.length - 1];
        return lw.safari && !uw && 0 == pw.width && (pw = Array.prototype.find.call(jw, (ww => ww.width)) || pw), uw ? Iw(pw, uw < 0) : pw || null
      }
      static of (ww, Pw) {
        let Uw = new aU(Pw || document.createTextNode(ww), ww);
        return Pw || (Uw.flags |= 2), Uw
      }
    }
    class AU extends QU {
      constructor(ww, Pw, Uw, Fw) {
        super(ww, Pw, Fw), this.widget = Uw
      }
      isWidget() {
        return !0
      }
      get isHidden() {
        return this.widget.isHidden
      }
      covers(ww) {
        return !(48 & this.flags) && (this.flags & (ww < 0 ? 64 : 128)) > 0
      }
      coordsIn(ww, Pw) {
        return this.coordsInWidget(ww, Pw, !1)
      }
      coordsInWidget(ww, Pw, Uw) {
        let Fw = this.widget.coordsAt(this.dom, ww, Pw);
        if (Fw) return Fw;
        if (Uw) return Iw(this.dom.getBoundingClientRect(), this.length ? 0 == ww : Pw <= 0);
        {
          let Pw = this.dom.getClientRects(),
            Uw = null;
          if (!Pw.length) return null;
          let Fw = !!(16 & this.flags) || !(32 & this.flags) && ww > 0;
          for (let Dw = Fw ? Pw.length - 1 : 0; Uw = Pw[Dw], !(ww > 0 ? 0 == Dw : Dw == Pw.length - 1 || Uw.top < Uw.bottom); Dw += Fw ? -1 : 1);
          return Iw(Uw, !Fw)
        }
      }
      get overrideDOMText() {
        if (!this.length) return Fw.N.empty;
        let {
          root: ww
        } = this;
        if (!ww) return Fw.N.empty;
        let Pw = this.posAtStart;
        return ww.view.state.doc.slice(Pw, Pw + this.length)
      }
      destroy() {
        super.destroy(), this.widget.destroy(this.dom)
      }
      static of (ww, Pw, Uw, Fw, Dw) {
        return Dw || (Dw = ww.toDOM(Pw), ww.editable || (Dw.contentEditable = "false")), new AU(Dw, Uw, ww, Fw)
      }
    }
    class lU extends QU {
      constructor(ww) {
        let Pw = document.createElement("img");
        Pw.className = "cm-widgetBuffer", Pw.setAttribute("aria-hidden", "true"), super(Pw, 0, ww)
      }
      get isHidden() {
        return !0
      }
      get overrideDOMText() {
        return Fw.N.empty
      }
      coordsIn(ww) {
        return this.dom.getBoundingClientRect()
      }
    }
    class dU {
      constructor(ww) {
        this.index = 0, this.beforeBreak = !1, this.parents = [], this.tile = ww
      }
      advance(ww, Pw, Uw) {
        let {
          tile: Fw,
          index: Dw,
          beforeBreak: uw,
          parents: jw
        } = this;
        for (; ww || Pw > 0;)
          if (Fw.isComposite())
            if (uw) {
              if (!ww) break;
              Uw && Uw.break(), ww--, uw = !1
            } else if (Dw == Fw.children.length) {
          if (!ww && !jw.length) break;
          Uw && Uw.leave(Fw), uw = !!Fw.breakAfter, ({
            tile: Fw,
            index: Dw
          } = jw.pop()), Dw++
        } else {
          let pw = Fw.children[Dw],
            ow = pw.breakAfter;
          !(Pw > 0 ? pw.length <= ww : pw.length < ww) || Uw && !1 === Uw.skip(pw, 0, pw.length) && pw.isComposite ? (jw.push({
            tile: Fw,
            index: Dw
          }), Fw = pw, Dw = 0, Uw && pw.isComposite() && Uw.enter(pw)) : (uw = !!ow, Dw++, ww -= pw.length)
        } else if (Dw == Fw.length) uw = !!Fw.breakAfter, ({
          tile: Fw,
          index: Dw
        } = jw.pop()), Dw++;
        else {
          if (!ww) break;
          {
            let Pw = Math.min(ww, Fw.length - Dw);
            Uw && Uw.skip(Fw, Dw, Dw + Pw), ww -= Pw, Dw += Pw
          }
        }
        return this.tile = Fw, this.index = Dw, this.beforeBreak = uw, this
      }
      get root() {
        return this.parents.length ? this.parents[0].tile : this.tile
      }
    }
    class HU {
      constructor(ww, Pw, Uw, Fw) {
        this.from = ww, this.to = Pw, this.wrapper = Uw, this.rank = Fw
      }
    }
    class qU {
      constructor(ww, Pw, Uw) {
        this.cache = ww, this.root = Pw, this.blockWrappers = Uw, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.wrappers = [], this.wrapperPos = 0
      }
      addText(ww, Pw, Uw, Fw) {
        var Dw;
        this.flushBuffer();
        let uw = this.ensureMarks(Pw, Uw),
          jw = uw.lastChild;
        if (jw && jw.isText() && !(8 & jw.flags) && jw.length + ww.length < 512) {
          this.cache.reused.set(jw, 2), (uw.children[uw.children.length - 1] = new aU(jw.dom, jw.text + ww)).parent = uw
        } else uw.append(Fw || aU.of(ww, null === (Dw = this.cache.find(aU)) || void 0 === Dw ? void 0 : Dw.dom));
        this.pos += ww.length, this.afterWidget = null
      }
      addComposition(ww, Pw) {
        let Uw = this.curLine;
        Uw.dom != Pw.line.dom && (Uw.setDOM(this.cache.reused.has(Pw.line) ? SU(Pw.line.dom) : Pw.line.dom), this.cache.reused.set(Pw.line, 2));
        let Fw = Uw;
        for (let jw = Pw.marks.length - 1; jw >= 0; jw--) {
          let ww = Pw.marks[jw],
            Uw = Fw.lastChild;
          if (Uw instanceof sU && Uw.mark.eq(ww.mark)) Uw.dom != ww.dom && Uw.setDOM(SU(ww.dom)), Fw = Uw;
          else {
            if (this.cache.reused.get(ww)) {
              let Pw = QU.get(ww.dom);
              Pw && Pw.setDOM(SU(ww.dom))
            }
            let Pw = sU.of(ww.mark, ww.dom);
            Fw.append(Pw), Fw = Pw
          }
          this.cache.reused.set(ww, 2)
        }
        let Dw = QU.get(ww.text);
        Dw && this.cache.reused.set(Dw, 2);
        let uw = new aU(ww.text, ww.text.nodeValue);
        uw.flags |= 8, Fw.append(uw)
      }
      addInlineWidget(ww, Pw, Uw) {
        let Fw = this.afterWidget && 48 & ww.flags && (48 & this.afterWidget.flags) == (48 & ww.flags);
        Fw || this.flushBuffer();
        let Dw = this.ensureMarks(Pw, Uw);
        Fw || 16 & ww.flags || Dw.append(this.getBuffer(1)), Dw.append(ww), this.pos += ww.length, this.afterWidget = ww
      }
      addMark(ww, Pw, Uw) {
        this.flushBuffer(), this.ensureMarks(Pw, Uw).append(ww), this.pos += ww.length, this.afterWidget = null
      }
      addBlockWidget(ww) {
        this.getBlockPos().append(ww), this.pos += ww.length, this.lastBlock = ww, this.endLine()
      }
      continueWidget(ww) {
        (this.afterWidget || this.lastBlock).length += ww, this.pos += ww
      }
      addLineStart(ww, Pw) {
        var Uw;
        ww || (ww = YU);
        let Fw = WU.start(ww, Pw || (null === (Uw = this.cache.find(WU)) || void 0 === Uw ? void 0 : Uw.dom), !!Pw);
        this.getBlockPos().append(this.lastBlock = this.curLine = Fw)
      }
      addLine(ww) {
        this.getBlockPos().append(ww), this.pos += ww.length, this.lastBlock = ww, this.endLine()
      }
      addBreak() {
        this.lastBlock.flags |= 1, this.endLine(), this.pos++
      }
      addLineStartIfNotCovered(ww) {
        this.blockPosCovered() || this.addLineStart(ww)
      }
      ensureLine(ww) {
        this.curLine || this.addLineStart(ww)
      }
      ensureMarks(ww, Pw) {
        var Uw;
        let Fw = this.curLine;
        for (let Dw = ww.length - 1; Dw >= 0; Dw--) {
          let uw, jw = ww[Dw];
          if (Pw > 0 && (uw = Fw.lastChild) && uw instanceof sU && uw.mark.eq(jw)) Fw = uw, Pw--;
          else {
            let ww = sU.of(jw, null === (Uw = this.cache.find(sU, (ww => ww.mark.eq(jw)))) || void 0 === Uw ? void 0 : Uw.dom);
            Fw.append(ww), Fw = ww, Pw = 0
          }
        }
        return Fw
      }
      endLine() {
        if (this.curLine) {
          this.flushBuffer();
          let ww = this.curLine.lastChild;
          ww && zU(this.curLine, !1) && ("BR" == ww.dom.nodeName || !ww.isWidget() || lw.ios && zU(this.curLine, !0)) || this.curLine.append(this.cache.findWidget(kU, 0, 32) || new AU(kU.toDOM(), 0, kU, 32)), this.curLine = this.afterWidget = null
        }
      }
      updateBlockWrappers() {
        this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), this.wrappers.length = 0);
        for (let ww = this.wrappers.length - 1; ww >= 0; ww--) this.wrappers[ww].to < this.pos && this.wrappers.splice(ww, 1);
        for (let ww = this.blockWrappers; ww.value && ww.from <= this.pos; ww.next())
          if (ww.to >= this.pos) {
            let Pw = new HU(ww.from, ww.to, ww.value, ww.rank),
              Uw = this.wrappers.length;
            for (; Uw > 0 && (this.wrappers[Uw - 1].rank - Pw.rank || this.wrappers[Uw - 1].to - Pw.to) < 0;) Uw--;
            this.wrappers.splice(Uw, 0, Pw)
          } this.wrapperPos = this.pos
      }
      getBlockPos() {
        var ww;
        this.updateBlockWrappers();
        let Pw = this.root;
        for (let Uw of this.wrappers) {
          let Fw = Pw.lastChild;
          if (Uw.from < this.pos && Fw instanceof gU && Fw.wrapper.eq(Uw.wrapper)) Pw = Fw;
          else {
            let Fw = gU.of(Uw.wrapper, null === (ww = this.cache.find(gU, (ww => ww.wrapper.eq(Uw.wrapper)))) || void 0 === ww ? void 0 : ww.dom);
            Pw.append(Fw), Pw = Fw
          }
        }
        return Pw
      }
      blockPosCovered() {
        let ww = this.lastBlock;
        return null != ww && !ww.breakAfter && (!ww.isWidget() || (160 & ww.flags) > 0)
      }
      getBuffer(ww) {
        let Pw = 2 | (ww < 0 ? 16 : 32),
          Uw = this.cache.find(lU, void 0, 1);
        return Uw && (Uw.flags = Pw), Uw || new lU(Pw)
      }
      flushBuffer() {
        !this.afterWidget || 32 & this.afterWidget.flags || (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null)
      }
    }
    class MU {
      constructor(ww) {
        this.skipCount = 0, this.text = "", this.textOff = 0, this.cursor = ww.iter()
      }
      skip(ww) {
        this.textOff + ww <= this.text.length ? this.textOff += ww : (this.skipCount += ww - (this.text.length - this.textOff), this.text = "", this.textOff = 0)
      }
      next(ww) {
        if (this.textOff == this.text.length) {
          let {
            value: Pw,
            lineBreak: Uw,
            done: Fw
          } = this.cursor.next(this.skipCount);
          if (this.skipCount = 0, Fw) throw new Error("Ran out of text content when drawing inline views");
          this.text = Pw;
          let Dw = this.textOff = Math.min(ww, Pw.length);
          return Uw ? null : Pw.slice(0, Dw)
        }
        let Pw = Math.min(this.text.length, this.textOff + ww),
          Uw = this.text.slice(this.textOff, Pw);
        return this.textOff = Pw, Uw
      }
    }
    const mU = [AU, WU, aU, sU, lU, gU, ZU];
    for (let zj = 0; zj < mU.length; zj++) mU[zj].bucket = zj;
    class fU {
      constructor(ww) {
        this.view = ww, this.buckets = mU.map((() => [])), this.index = mU.map((() => 0)), this.reused = new Map
      }
      add(ww) {
        let Pw = ww.constructor.bucket,
          Uw = this.buckets[Pw];
        Uw.length < 6 ? Uw.push(ww) : Uw[this.index[Pw] = (this.index[Pw] + 1) % 6] = ww
      }
      find(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
          Fw = ww.bucket,
          Dw = this.buckets[Fw],
          uw = this.index[Fw];
        for (let jw = Dw.length - 1; jw >= 0; jw--) {
          let ww = (jw + uw) % Dw.length,
            pw = Dw[ww];
          if ((!Pw || Pw(pw)) && !this.reused.has(pw)) return Dw.splice(ww, 1), ww < uw && this.index[Fw]--, this.reused.set(pw, Uw), pw
        }
        return null
      }
      findWidget(ww, Pw, Uw) {
        let Fw = this.buckets[0];
        if (Fw.length)
          for (let Dw = 0, uw = 0;; Dw++) {
            if (Dw == Fw.length) {
              if (uw) return null;
              uw = 1, Dw = 0
            }
            let jw = Fw[Dw];
            if (!this.reused.has(jw) && (0 == uw ? jw.widget.compare(ww) : jw.widget.constructor == ww.constructor && ww.updateDOM(jw.dom, this.view, jw.widget))) return Fw.splice(Dw, 1), Dw < this.index[0] && this.index[0]--, jw.widget == ww && jw.length == Pw && (497 & jw.flags) == Uw ? (this.reused.set(jw, 1), jw) : (this.reused.set(jw, 2), new AU(jw.dom, Pw, ww, -498 & jw.flags | Uw))
          }
      }
      reuse(ww) {
        return this.reused.set(ww, 1), ww
      }
      maybeReuse(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        if (!this.reused.has(ww)) return this.reused.set(ww, Pw), ww.dom
      }
      clear() {
        for (let ww = 0; ww < this.buckets.length; ww++) this.buckets[ww].length = this.index[ww] = 0
      }
    }
    class BU {
      constructor(ww, Pw, Uw, Dw, uw) {
        this.view = ww, this.cD = Dw, this.disallowBlockEffectsFor = uw, this.openWidget = !1, this.openMarks = 0, this.cache = new fU(ww), this.text = new MU(ww.state.doc), this.builder = new qU(this.cache, new ZU(ww, ww.contentDOM), Fw.A.iter(Uw)), this.cache.reused.set(Pw, 2), this.old = new dU(Pw), this.reuseWalker = {
          skip: (ww, Pw, Uw) => {
            if (this.cache.add(ww), ww.isComposite()) return !1
          },
          enter: ww => this.cache.add(ww),
          leave: () => {},
          break: () => {}
        }
      }
      run(ww, Pw) {
        let Uw = Pw && this.getCompositionContext(Pw.text);
        for (let Fw = 0, Dw = 0, uw = 0;;) {
          let jw = uw < ww.length ? ww[uw++] : null,
            pw = jw ? jw.fromA : this.old.root.length;
          if (pw > Fw) {
            let ww = pw - Fw;
            this.preserve(ww, !uw, !jw), Fw = pw, Dw += ww
          }
          if (!jw) break;
          Pw && jw.fromA <= Pw.range.fromA && jw.toA >= Pw.range.toA ? (this.forward(jw.fromA, Pw.range.fromA, Pw.range.fromA < Pw.range.toA ? 1 : -1), this.emit(Dw, Pw.range.fromB), this.cache.clear(), this.builder.addComposition(Pw, Uw), this.text.skip(Pw.range.toB - Pw.range.fromB), this.forward(Pw.range.fromA, jw.toA), this.emit(Pw.range.toB, jw.toB)) : (this.forward(jw.fromA, jw.toA), this.emit(Dw, jw.toB)), Dw = jw.toB, Fw = jw.toA
        }
        return this.builder.curLine && this.builder.endLine(), this.builder.root
      }
      preserve(ww, Pw, Uw) {
        let Fw = function(ww) {
            let Pw = [];
            for (let Uw = ww.parents.length; Uw > 1; Uw--) {
              let Fw = Uw == ww.parents.length ? ww.tile : ww.parents[Uw].tile;
              Fw instanceof sU && Pw.push(Fw.mark)
            }
            return Pw
          }(this.old),
          Dw = this.openMarks;
        this.old.advance(ww, Uw ? 1 : -1, {
          skip: (ww, Pw, Uw) => {
            if (ww.isWidget())
              if (this.openWidget) this.builder.continueWidget(Uw - Pw);
              else {
                let uw = Uw > 0 || Pw < ww.length ? AU.of(ww.widget, this.view, Uw - Pw, 496 & ww.flags, this.cache.maybeReuse(ww)) : this.cache.reuse(ww);
                256 & uw.flags ? (uw.flags &= -2, this.builder.addBlockWidget(uw)) : (this.builder.ensureLine(null), this.builder.addInlineWidget(uw, Fw, Dw), Dw = Fw.length)
              }
            else if (ww.isText()) this.builder.ensureLine(null), Pw || Uw != ww.length || this.cache.reused.has(ww) ? (this.cache.add(ww), this.builder.addText(ww.text.slice(Pw, Uw), Fw, Dw)) : this.builder.addText(ww.text, Fw, Dw, this.cache.reuse(ww)), Dw = Fw.length;
            else if (ww.isLine()) ww.flags &= -2, this.cache.reused.set(ww, 1), this.builder.addLine(ww);
            else if (ww instanceof lU) this.cache.add(ww);
            else {
              if (!(ww instanceof sU)) return !1;
              this.builder.ensureLine(null), this.builder.addMark(ww, Fw, Dw), this.cache.reused.set(ww, 1), Dw = Fw.length
            }
            this.openWidget = !1
          },
          enter: ww => {
            ww.isLine() ? this.builder.addLineStart(ww.attrs, this.cache.maybeReuse(ww)) : (this.cache.add(ww), ww instanceof sU && Fw.unshift(ww.mark)), this.openWidget = !1
          },
          leave: ww => {
            ww.isLine() ? Fw.length && (Fw.length = Dw = 0) : ww instanceof sU && (Fw.shift(), Dw = Math.min(Dw, Fw.length))
          },
          break: () => {
            this.builder.addBreak(), this.openWidget = !1
          }
        }), this.text.skip(ww)
      }
      emit(ww, Pw) {
        let Uw = null,
          Dw = this.builder,
          uw = 0,
          jw = Fw.A.spans(this.cD, ww, Pw, {
            point: (ww, Pw, Fw, jw, pw, ow) => {
              if (Fw instanceof iw) {
                if (this.disallowBlockEffectsFor[ow]) {
                  if (Fw.block) throw new RangeError("Block decorations may not be specified via plugins");
                  if (Pw > this.view.state.doc.lineAt(ww).to) throw new RangeError("Decorations that replace line breaks may not be specified via plugins")
                }
                if (uw = jw.length, pw > jw.length) Dw.continueWidget(Pw - ww);
                else {
                  let uw = Fw.widget || (Fw.block ? iU.block : iU.inline),
                    ow = function(ww) {
                      let Pw = ww.isReplace ? (ww.startSide < 0 ? 64 : 0) | (ww.endSide > 0 ? 128 : 0) : ww.startSide > 0 ? 32 : 16;
                      ww.block && (Pw |= 256);
                      return Pw
                    }(Fw),
                    Lw = this.cache.findWidget(uw, Pw - ww, ow) || AU.of(uw, this.view, Pw - ww, ow);
                  Fw.block ? (Fw.startSide > 0 && Dw.addLineStartIfNotCovered(Uw), Dw.addBlockWidget(Lw)) : (Dw.ensureLine(Uw), Dw.addInlineWidget(Lw, jw, pw))
                }
                Uw = null
              } else Uw = function(ww, Pw) {
                let Uw = Pw.spec.attributes,
                  Fw = Pw.spec.class;
                if (!Uw && !Fw) return ww;
                ww || (ww = {
                  class: "cm-line"
                });
                Uw && dw(Uw, ww);
                Fw && (ww.class += " " + Fw);
                return ww
              }(Uw, Fw);
              Pw > ww && this.text.skip(Pw - ww)
            },
            span: (ww, Pw, Fw, uw) => {
              for (let jw = ww; jw < Pw;) {
                let pw = this.text.next(Math.min(512, Pw - jw));
                null == pw ? (Dw.addLineStartIfNotCovered(Uw), Dw.addBreak(), jw++) : (Dw.ensureLine(Uw), Dw.addText(pw, Fw, jw == ww ? uw : Fw.length), jw += pw.length), Uw = null
              }
            }
          });
        Dw.addLineStartIfNotCovered(Uw), this.openWidget = jw > uw, this.openMarks = jw
      }
      forward(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        Pw - ww <= 10 ? this.old.advance(Pw - ww, Uw, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(Pw - ww - 10, -1), this.old.advance(5, Uw, this.reuseWalker))
      }
      getCompositionContext(ww) {
        let Pw = [],
          Uw = null;
        for (let Fw = ww.parentNode;; Fw = Fw.parentNode) {
          let ww = QU.get(Fw);
          if (Fw == this.view.contentDOM) break;
          ww instanceof sU ? Pw.push(ww) : (null === ww || void 0 === ww ? void 0 : ww.isLine()) ? Uw = ww : ww instanceof gU || ("DIV" != Fw.nodeName || Uw || Fw == this.view.contentDOM ? Uw || Pw.push(sU.of(new Yw({
            tagName: Fw.nodeName.toLowerCase(),
            attributes: mw(Fw)
          }), Fw)) : Uw = new WU(Fw, YU))
        }
        return {
          line: Uw,
          marks: Pw
        }
      }
    }

    function zU(ww, Pw) {
      let Uw = ww => {
        for (let Fw of ww.children)
          if ((Pw ? Fw.isText() : Fw.length) || Uw(Fw)) return !0;
        return !1
      };
      return Uw(ww)
    }
    const YU = {
      class: "cm-line"
    };

    function SU(ww) {
      let Pw = QU.get(ww);
      return Pw && Pw.setDOM(ww.cloneNode()), ww
    }
    class iU extends fw {
      constructor(ww) {
        super(), this.tag = ww
      }
      eq(ww) {
        return ww.tag == this.tag
      }
      toDOM() {
        return document.createElement(this.tag)
      }
      updateDOM(ww) {
        return ww.nodeName.toLowerCase() == this.tag
      }
      get isHidden() {
        return !0
      }
    }
    iU.inline = new iU("span"), iU.block = new iU("div");
    const kU = new class extends fw {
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
    class xU {
      constructor(ww) {
        this.view = ww, this.cD = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = zw.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidthTo = 0, this.impreciseAnchor = null, this.impreciseHead = null, this.forceSelection = !1, this.lastUpdate = Date.now(), this.updateDeco(), this.tile = new ZU(ww, ww.contentDOM), this.updateInner([new KU(0, 0, 0, ww.state.doc.length)], null)
      }
      update(ww) {
        var Pw;
        let Uw = ww.changedRanges;
        this.minWidth > 0 && Uw.length && (Uw.every((ww => {
          let {
            fromA: Pw,
            toA: Uw
          } = ww;
          return Uw < this.minWidthFrom || Pw > this.minWidthTo
        })) ? (this.minWidthFrom = ww.changes.mapPos(this.minWidthFrom, 1), this.minWidthTo = ww.changes.mapPos(this.minWidthTo, 1)) : this.minWidth = this.minWidthFrom = this.minWidthTo = 0), this.updateEditContextFormatting(ww);
        let Dw = -1;
        this.view.inputState.composing >= 0 && !this.view.observer.editContext && ((null === (Pw = this.domChanged) || void 0 === Pw ? void 0 : Pw.newSel) ? Dw = this.domChanged.newSel.head : function(ww, Pw) {
          let Uw = !1;
          Pw && ww.iterChangedRanges(((ww, Fw) => {
            ww < Pw.to && Fw > Pw.from && (Uw = !0)
          }));
          return Uw
        }(ww.changes, this.hasComposition) || ww.selectionSet || (Dw = ww.state.selection.main.head));
        let uw = Dw > -1 ? function(ww, Pw, Uw) {
          let Fw = vU(ww, Uw);
          if (!Fw) return null;
          let {
            node: Dw,
            from: uw,
            to: jw
          } = Fw, pw = Dw.nodeValue;
          if (/[\n\r]/.test(pw)) return null;
          if (ww.state.doc.sliceString(Fw.from, Fw.to) != pw) return null;
          let ow = Pw.invertedDesc;
          return {
            range: new KU(ow.mapPos(uw), ow.mapPos(jw), uw, jw),
            text: Dw
          }
        }(this.view, ww.changes, Dw) : null;
        if (this.domChanged = null, this.hasComposition) {
          let {
            from: Pw,
            to: Fw
          } = this.hasComposition;
          Uw = new KU(Pw, Fw, ww.changes.mapPos(Pw, -1), ww.changes.mapPos(Fw, 1)).addToSet(Uw.slice())
        }
        this.hasComposition = uw ? {
          from: uw.range.fromB,
          to: uw.range.toB
        } : null, (lw.ie || lw.chrome) && !uw && ww && ww.state.doc.lines != ww.startState.doc.lines && (this.forceSelection = !0);
        let jw = this.cD,
          pw = this.blockWrappers;
        this.updateDeco();
        let ow = function(ww, Pw, Uw) {
          let Dw = new CU;
          return Fw.A.compare(ww, Pw, Uw, Dw), Dw.changes
        }(jw, this.cD, ww.changes);
        ow.length && (Uw = KU.extendWithRanges(Uw, ow));
        let Lw = function(ww, Pw, Uw) {
          let Dw = new yU;
          return Fw.A.compare(ww, Pw, Uw, Dw), Dw.changes
        }(pw, this.blockWrappers, ww.changes);
        return Lw.length && (Uw = KU.extendWithRanges(Uw, Lw)), uw && !Uw.some((ww => ww.fromA <= uw.range.fromA && ww.toA >= uw.range.toA)) && (Uw = uw.range.addToSet(Uw.slice())), !(2 & this.tile.flags && 0 == Uw.length) && (this.updateInner(Uw, uw), ww.transactions.length && (this.lastUpdate = Date.now()), !0)
      }
      updateInner(ww, Pw) {
        this.view.viewState.mustMeasureContent = !0;
        let {
          observer: Uw
        } = this.view;
        Uw.ignore((() => {
          if (Pw || ww.length) {
            let Uw = this.tile,
              Fw = new BU(this.view, Uw, this.blockWrappers, this.cD, this.dynamicDecorationMap);
            Pw && QU.get(Pw.text) && Fw.cache.reused.set(QU.get(Pw.text), 2), this.tile = Fw.run(ww, Pw), GU(Uw, Fw.cache.reused)
          }
          this.tile.dom.style.height = this.view.viewState.contentHeight / this.view.scaleY + "px", this.tile.dom.style.flexBasis = this.minWidth ? this.minWidth + "px" : "";
          let Fw = lw.chrome || lw.ios ? {
            node: Uw.selectionRange.focusNode,
            written: !1
          } : void 0;
          this.tile.sync(Fw), !Fw || !Fw.written && Uw.selectionRange.focusNode == Fw.node && this.tile.dom.contains(Fw.node) || (this.forceSelection = !0), this.tile.dom.style.height = ""
        }));
        let Fw = [];
        if (this.view.viewport.from || this.view.viewport.to < this.view.state.doc.length)
          for (let Dw of this.tile.children) Dw.isWidget() && Dw.widget instanceof RU && Fw.push(Dw.dom);
        Uw.updateGaps(Fw)
      }
      updateEditContextFormatting(ww) {
        this.editContextFormatting = this.editContextFormatting.map(ww.changes);
        for (let Pw of ww.transactions)
          for (let ww of Pw.effects) ww.is(TP) && (this.editContextFormatting = ww.value)
      }
      updateSelection() {
        let ww = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this.view.observer.selectionRange.focusNode || this.view.observer.readSelectionRange();
        let {
          dom: Pw
        } = this.tile, Uw = this.view.root.activeElement, Fw = Uw == Pw, Dw = !Fw && !(this.view.state.facet(VP) || Pw.tabIndex > -1) && yw(Pw, this.view.observer.selectionRange) && !(Uw && Pw.contains(Uw));
        if (!(Fw || ww || Dw)) return;
        let uw = this.forceSelection;
        this.forceSelection = !1;
        let jw, pw, ow = this.view.state.selection.main;
        if (ow.empty ? pw = jw = this.inlineDOMNearPos(ow.anchor, ow.assoc || 1) : (pw = this.inlineDOMNearPos(ow.head, ow.head == ow.from ? 1 : -1), jw = this.inlineDOMNearPos(ow.anchor, ow.anchor == ow.from ? 1 : -1)), lw.gecko && ow.empty && !this.hasComposition && (1 == (Lw = jw).node.nodeType && Lw.node.firstChild && (0 == Lw.offset || "false" == Lw.node.childNodes[Lw.offset - 1].contentEditable) && (Lw.offset == Lw.node.childNodes.length || "false" == Lw.node.childNodes[Lw.offset].contentEditable))) {
          let ww = document.createTextNode("");
          this.view.observer.ignore((() => jw.node.insertBefore(ww, jw.node.childNodes[jw.offset] || null))), jw = pw = new LP(ww, 0), uw = !0
        }
        var Lw;
        let Kw = this.view.observer.selectionRange;
        !uw && Kw.focusNode && (Ow(jw.node, jw.offset, Kw.anchorNode, Kw.anchorOffset) && Ow(pw.node, pw.offset, Kw.focusNode, Kw.focusOffset) || this.suppressWidgetCursorChange(Kw, ow)) || (this.view.observer.ignore((() => {
          lw.android && lw.chrome && Pw.contains(Kw.focusNode) && function(ww, Pw) {
            for (let Uw = ww; Uw && Uw != Pw; Uw = Uw.assignedSlot || Uw.parentNode)
              if (1 == Uw.nodeType && "false" == Uw.contentEditable) return !0;
            return !1
          }(Kw.focusNode, Pw) && (Pw.blur(), Pw.focus({
            preventScroll: !0
          }));
          let ww = vw(this.view.root);
          if (ww)
            if (ow.empty) {
              if (lw.gecko) {
                let ww = (Fw = jw.node, uw = jw.offset, 1 != Fw.nodeType ? 0 : (uw && "false" == Fw.childNodes[uw - 1].contentEditable ? 1 : 0) | (uw < Fw.childNodes.length && "false" == Fw.childNodes[uw].contentEditable ? 2 : 0));
                if (ww && 3 != ww) {
                  let Pw = (1 == ww ? pP : oP)(jw.node, jw.offset);
                  Pw && (jw = new LP(Pw.node, Pw.offset))
                }
              }
              ww.collapse(jw.node, jw.offset), null != ow.bidiLevel && void 0 !== ww.caretBidiLevel && (ww.caretBidiLevel = ow.bidiLevel)
            } else if (ww.extend) {
            ww.collapse(jw.node, jw.offset);
            try {
              ww.extend(pw.node, pw.offset)
            } catch (Lw) {}
          } else {
            let Pw = document.createRange();
            ow.anchor > ow.head && ([jw, pw] = [pw, jw]), Pw.setEnd(pw.node, pw.offset), Pw.setStart(jw.node, jw.offset), ww.removeAllRanges(), ww.addRange(Pw)
          } else;
          var Fw, uw;
          Dw && this.view.root.activeElement == Pw && (Pw.blur(), Uw && Uw.focus())
        })), this.view.observer.setSelectionRange(jw, pw)), this.impreciseAnchor = jw.precise ? null : new LP(Kw.anchorNode, Kw.anchorOffset), this.impreciseHead = pw.precise ? null : new LP(Kw.focusNode, Kw.focusOffset)
      }
      suppressWidgetCursorChange(ww, Pw) {
        return this.hasComposition && Pw.empty && Ow(ww.focusNode, ww.focusOffset, ww.anchorNode, ww.anchorOffset) && this.posFromDOM(ww.focusNode, ww.focusOffset) == Pw.head
      }
      enforceCursorAssoc() {
        if (this.hasComposition) return;
        let {
          view: ww
        } = this, Pw = ww.state.selection.main, Uw = vw(ww.root), {
          anchorNode: Fw,
          anchorOffset: Dw
        } = ww.observer.selectionRange;
        if (!Uw || !Pw.empty || !Pw.assoc || !Uw.modify) return;
        let uw = this.lineAt(Pw.head, Pw.assoc);
        if (!uw) return;
        let jw = uw.posAtStart;
        if (Pw.head == jw || Pw.head == jw + uw.length) return;
        let pw = this.coordsAt(Pw.head, -1),
          ow = this.coordsAt(Pw.head, 1);
        if (!pw || !ow || pw.bottom > ow.top) return;
        let Lw = this.domAtPos(Pw.head + Pw.assoc, Pw.assoc);
        Uw.collapse(Lw.node, Lw.offset), Uw.modify("move", Pw.assoc < 0 ? "forward" : "backward", "lineboundary"), ww.observer.readSelectionRange();
        let Kw = ww.observer.selectionRange;
        ww.docView.posFromDOM(Kw.anchorNode, Kw.anchorOffset) != Pw.from && Uw.collapse(Fw, Dw)
      }
      posFromDOM(ww, Pw) {
        let Uw = this.tile.nearest(ww);
        if (!Uw) return 2 & this.tile.dom.compareDocumentPosition(ww) ? 0 : this.view.state.doc.length;
        let Fw = Uw.posAtStart;
        if (!Uw.isComposite()) return Uw.isText() ? ww == Uw.dom ? Fw + Pw : Fw + (Pw ? Uw.length : 0) : Fw;
        {
          let Dw;
          if (ww == Uw.dom) Dw = Uw.dom.childNodes[Pw];
          else {
            let Fw = 0 == rw(ww) ? 0 : 0 == Pw ? -1 : 1;
            for (;;) {
              let Pw = ww.parentNode;
              if (Pw == Uw.dom) break;
              0 == Fw && Pw.firstChild != Pw.lastChild && (Fw = ww == Pw.firstChild ? -1 : 1), ww = Pw
            }
            Dw = Fw < 0 ? ww : ww.nextSibling
          }
          if (Dw == Uw.dom.firstChild) return Fw;
          for (; Dw && !QU.get(Dw);) Dw = Dw.nextSibling;
          if (!Dw) return Fw + Uw.length;
          for (let ww = 0, Pw = Fw;; ww++) {
            let Fw = Uw.children[ww];
            if (Fw.dom == Dw) return Pw;
            Pw += Fw.length + Fw.breakAfter
          }
        }
      }
      domAtPos(ww, Pw) {
        let {
          tile: Uw,
          offset: Fw
        } = this.tile.resolveBlock(ww, Pw);
        return Uw.isWidget() ? Uw.domPosFor(ww, Pw) : Uw.domIn(Fw, Pw)
      }
      inlineDOMNearPos(ww, Pw) {
        let Uw, Fw, Dw = -1,
          uw = !1,
          jw = -1,
          pw = !1;
        return this.tile.blockTiles(((Pw, ow) => {
          if (Pw.isWidget()) {
            if (32 & Pw.flags && ow >= ww) return !0;
            16 & Pw.flags && (uw = !0)
          } else {
            let Lw = ow + Pw.length;
            if (ow <= ww && (Uw = Pw, Dw = ww - ow, uw = Lw < ww), Lw >= ww && !Fw && (Fw = Pw, jw = ww - ow, pw = ow > ww), ow > ww && Fw) return !0
          }
        })), Uw || Fw ? (uw && Fw ? Uw = null : pw && Uw && (Fw = null), Uw && Pw < 0 || !Fw ? Uw.domIn(Dw, Pw) : Fw.domIn(jw, Pw)) : this.domAtPos(ww, Pw)
      }
      coordsAt(ww, Pw) {
        let {
          tile: Uw,
          offset: Fw
        } = this.tile.resolveBlock(ww, Pw);
        return Uw.isWidget() ? Uw.widget instanceof RU ? null : Uw.coordsInWidget(Fw, Pw, !0) : Uw.coordsIn(Fw, Pw)
      }
      lineAt(ww, Pw) {
        let {
          tile: Uw
        } = this.tile.resolveBlock(ww, Pw);
        return Uw.isLine() ? Uw : null
      }
      coordsForChar(ww) {
        let {
          tile: Pw,
          offset: Uw
        } = this.tile.resolveBlock(ww, 1);
        if (!Pw.isLine()) return null;
        return function ww(Pw, Uw) {
          if (Pw.isComposite())
            for (let Fw of Pw.children) {
              if (Fw.length >= Uw) {
                let Pw = ww(Fw, Uw);
                if (Pw) return Pw
              }
              if ((Uw -= Fw.length) < 0) break
            } else if (Pw.isText() && Uw < Pw.length) {
              let ww = (0, Fw.Z)(Pw.text, Uw);
              if (ww == Uw) return null;
              let Dw = DP(Pw.dom, Uw, ww).getClientRects();
              for (let Pw = 0; Pw < Dw.length; Pw++) {
                let ww = Dw[Pw];
                if (Pw == Dw.length - 1 || ww.top < ww.bottom && ww.left < ww.right) return ww
              }
            } return null
        }(Pw, Uw)
      }
      measureVisibleLineHeights(ww) {
        let Pw = [],
          {
            from: Uw,
            to: Fw
          } = ww,
          Dw = this.view.contentDOM.clientWidth,
          uw = Dw > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1,
          jw = -1,
          pw = this.view.textDirection == KP.LTR,
          ow = 0,
          Lw = (ww, Kw, tw) => {
            for (let ew = 0; ew < ww.children.length && !(Kw > Fw); ew++) {
              let Fw = ww.children[ew],
                Qw = Kw + Fw.length,
                hw = Fw.dom.getBoundingClientRect(),
                {
                  height: Ew
                } = hw;
              if (tw && !ew && (ow += hw.top - tw.top), Fw instanceof gU) Qw > Uw && Lw(Fw, Kw, hw);
              else if (Kw >= Uw && (ow > 0 && Pw.push(-ow), Pw.push(Ew + ow), ow = 0, uw)) {
                let ww = Fw.dom.lastChild,
                  Pw = ww ? Rw(ww) : [];
                if (Pw.length) {
                  let ww = Pw[Pw.length - 1],
                    Uw = pw ? ww.right - hw.left : hw.right - ww.left;
                  Uw > jw && (jw = Uw, this.minWidth = Dw, this.minWidthFrom = Kw, this.minWidthTo = Qw)
                }
              }
              tw && ew == ww.children.length - 1 && (ow += tw.bottom - hw.bottom), Kw = Qw + Fw.breakAfter
            }
          };
        return Lw(this.tile, 0, null), Pw
      }
      textDirectionAt(ww) {
        let {
          tile: Pw
        } = this.tile.resolveBlock(ww, 1);
        return "rtl" == getComputedStyle(Pw.dom).direction ? KP.RTL : KP.LTR
      }
      measureTextSize() {
        let ww = this.tile.blockTiles((ww => {
          if (ww.isLine() && ww.children.length && ww.length <= 20) {
            let Pw, Uw = 0;
            for (let Fw of ww.children) {
              if (!Fw.isText() || /[^ -~]/.test(Fw.text)) return;
              let ww = Rw(Fw.dom);
              if (1 != ww.length) return;
              Uw += ww[0].width, Pw = ww[0].height
            }
            if (Uw) return {
              lineHeight: ww.dom.getBoundingClientRect().height,
              charWidth: Uw / ww.length,
              textHeight: Pw
            }
          }
        }));
        if (ww) return ww;
        let Pw, Uw, Fw, Dw = document.createElement("div");
        return Dw.className = "cm-line", Dw.style.width = "99999px", Dw.style.position = "absolute", Dw.textContent = "abc def ghi jkl mno pqr stu", this.view.observer.ignore((() => {
          this.tile.dom.appendChild(Dw);
          let ww = Rw(Dw.firstChild)[0];
          Pw = Dw.getBoundingClientRect().height, Uw = ww && ww.width ? ww.width / 27 : 7, Fw = ww && ww.height ? ww.height : Pw, Dw.remove()
        })), {
          lineHeight: Pw,
          charWidth: Uw,
          textHeight: Fw
        }
      }
      computeBlockGapDeco() {
        let ww = [],
          Pw = this.view.viewState;
        for (let Uw = 0, Fw = 0;; Fw++) {
          let Dw = Fw == Pw.viewports.length ? null : Pw.viewports[Fw],
            uw = Dw ? Dw.from - 1 : this.view.state.doc.length;
          if (uw > Uw) {
            let Fw = (Pw.lineBlockAt(uw).bottom - Pw.lineBlockAt(Uw).top) / this.view.scaleY;
            ww.push(zw.replace({
              widget: new RU(Fw),
              block: !0,
              inclusive: !0,
              isBlockGap: !0
            }).range(Uw, uw))
          }
          if (!Dw) break;
          Uw = Dw.to + 1
        }
        return zw.set(ww)
      }
      updateDeco() {
        let ww = 1,
          Pw = this.view.state.facet(PU).map((Pw => (this.dynamicDecorationMap[ww++] = "function" == typeof Pw) ? Pw(this.view) : Pw)),
          Uw = !1,
          Dw = this.view.state.facet(FU).map(((ww, Pw) => {
            let Fw = "function" == typeof ww;
            return Fw && (Uw = !0), Fw ? ww(this.view) : ww
          }));
        for (Dw.length && (this.dynamicDecorationMap[ww++] = Uw, Pw.push(Fw.A.join(Dw))), this.cD = [this.editContextFormatting, ...Pw, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco]; ww < this.cD.length;) this.dynamicDecorationMap[ww++] = !1;
        this.blockWrappers = this.view.state.facet(UU).map((ww => "function" == typeof ww ? ww(this.view) : ww))
      }
      scrollIntoView(ww) {
        var Pw;
        if (ww.isSnapshot) {
          let Pw = this.view.viewState.lineBlockAt(ww.range.head);
          return this.view.scrollDOM.scrollTop = Pw.top - ww.yMargin, void(this.view.scrollDOM.scrollLeft = ww.xMargin)
        }
        for (let Kw of this.view.state.facet(RP)) try {
          if (Kw(this.view, ww.range, ww)) return !0
        } catch (Lw) {
          JP(this.view.state, Lw, "scroll handler")
        }
        let Uw, {
            range: Fw
          } = ww,
          Dw = this.coordsAt(Fw.head, null !== (Pw = Fw.assoc) && void 0 !== Pw ? Pw : Fw.empty ? 0 : Fw.head > Fw.anchor ? -1 : 1);
        if (!Dw) return;
        !Fw.empty && (Uw = this.coordsAt(Fw.anchor, Fw.anchor > Fw.head ? -1 : 1)) && (Dw = {
          left: Math.min(Dw.left, Uw.left),
          top: Math.min(Dw.top, Uw.top),
          right: Math.max(Dw.right, Uw.right),
          bottom: Math.max(Dw.bottom, Uw.bottom)
        });
        let uw = oU(this.view),
          jw = {
            left: Dw.left - uw.left,
            top: Dw.top - uw.top,
            right: Dw.right + uw.right,
            bottom: Dw.bottom + uw.bottom
          },
          {
            offsetWidth: pw,
            offsetHeight: ow
          } = this.view.scrollDOM;
        if (function(ww, Pw, Uw, Fw, Dw, uw, jw, pw) {
            let ow = ww.ownerDocument,
              Lw = ow.defaultView || window;
            for (let Kw = ww, tw = !1; Kw && !tw;)
              if (1 == Kw.nodeType) {
                let ww, ew = Kw == ow.body,
                  Qw = 1,
                  hw = 1;
                if (ew) ww = Xw(Lw);
                else {
                  if (/^(fixed|sticky)$/.test(getComputedStyle(Kw).position) && (tw = !0), Kw.scrollHeight <= Kw.clientHeight && Kw.scrollWidth <= Kw.clientWidth) {
                    Kw = Kw.assignedSlot || Kw.parentNode;
                    continue
                  }
                  let Pw = Kw.getBoundingClientRect();
                  ({
                    scaleX: Qw,
                    scaleY: hw
                  } = Nw(Kw, Pw)), ww = {
                    left: Pw.left,
                    right: Pw.left + Kw.clientWidth * Qw,
                    top: Pw.top,
                    bottom: Pw.top + Kw.clientHeight * hw
                  }
                }
                let Ew = 0,
                  Zw = 0;
                if ("nearest" == Dw) Pw.top < ww.top + jw ? (Zw = Pw.top - (ww.top + jw), Uw > 0 && Pw.bottom > ww.bottom + Zw && (Zw = Pw.bottom - ww.bottom + jw)) : Pw.bottom > ww.bottom - jw && (Zw = Pw.bottom - ww.bottom + jw, Uw < 0 && Pw.top - Zw < ww.top && (Zw = Pw.top - (ww.top + jw)));
                else {
                  let Fw = Pw.bottom - Pw.top,
                    uw = ww.bottom - ww.top;
                  Zw = ("center" == Dw && Fw <= uw ? Pw.top + Fw / 2 - uw / 2 : "start" == Dw || "center" == Dw && Uw < 0 ? Pw.top - jw : Pw.bottom - uw + jw) - ww.top
                }
                if ("nearest" == Fw ? Pw.left < ww.left + uw ? (Ew = Pw.left - (ww.left + uw), Uw > 0 && Pw.right > ww.right + Ew && (Ew = Pw.right - ww.right + uw)) : Pw.right > ww.right - uw && (Ew = Pw.right - ww.right + uw, Uw < 0 && Pw.left < ww.left + Ew && (Ew = Pw.left - (ww.left + uw))) : Ew = ("center" == Fw ? Pw.left + (Pw.right - Pw.left) / 2 - (ww.right - ww.left) / 2 : "start" == Fw == pw ? Pw.left - uw : Pw.right - (ww.right - ww.left) + uw) - ww.left, Ew || Zw)
                  if (ew) Lw.scrollBy(Ew, Zw);
                  else {
                    let ww = 0,
                      Uw = 0;
                    if (Zw) {
                      let ww = Kw.scrollTop;
                      Kw.scrollTop += Zw / hw, Uw = (Kw.scrollTop - ww) * hw
                    }
                    if (Ew) {
                      let Pw = Kw.scrollLeft;
                      Kw.scrollLeft += Ew / Qw, ww = (Kw.scrollLeft - Pw) * Qw
                    }
                    Pw = {
                      left: Pw.left - ww,
                      top: Pw.top - Uw,
                      right: Pw.right - ww,
                      bottom: Pw.bottom - Uw
                    }, ww && Math.abs(ww - Ew) < 1 && (Fw = "nearest"), Uw && Math.abs(Uw - Zw) < 1 && (Dw = "nearest")
                  } if (ew) break;
                (Pw.top < ww.top || Pw.bottom > ww.bottom || Pw.left < ww.left || Pw.right > ww.right) && (Pw = {
                  left: Math.max(Pw.left, ww.left),
                  right: Math.min(Pw.right, ww.right),
                  top: Math.max(Pw.top, ww.top),
                  bottom: Math.min(Pw.bottom, ww.bottom)
                }), Kw = Kw.assignedSlot || Kw.parentNode
              } else {
                if (11 != Kw.nodeType) break;
                Kw = Kw.host
              }
          }(this.view.scrollDOM, jw, Fw.head < Fw.anchor ? -1 : 1, ww.x, ww.y, Math.max(Math.min(ww.xMargin, pw), -pw), Math.max(Math.min(ww.yMargin, ow), -ow), this.view.textDirection == KP.LTR), window.visualViewport && window.innerHeight - window.visualViewport.height > 1 && (Dw.top > window.pageYOffset + window.visualViewport.offsetTop + window.visualViewport.height || Dw.bottom < window.pageYOffset + window.visualViewport.offsetTop)) {
          let ww = this.view.docView.lineAt(Fw.head, 1);
          ww && ww.dom.scrollIntoView({
            block: "nearest"
          })
        }
      }
      lineHasWidget(ww) {
        let Pw = ww => ww.isWidget() || ww.children.some(Pw);
        return Pw(this.tile.resolveBlock(ww, 1).tile)
      }
      destroy() {
        GU(this.tile)
      }
    }

    function GU(ww, Pw) {
      let Uw = null === Pw || void 0 === Pw ? void 0 : Pw.get(ww);
      if (1 != Uw) {
        null == Uw && ww.destroy();
        for (let Uw of ww.children) GU(Uw, Pw)
      }
    }

    function vU(ww, Pw) {
      let Uw = ww.observer.selectionRange;
      if (!Uw.focusNode) return null;
      let Fw = pP(Uw.focusNode, Uw.focusOffset),
        Dw = oP(Uw.focusNode, Uw.focusOffset),
        uw = Fw || Dw;
      if (Dw && Fw && Dw.node != Fw.node) {
        let Pw = QU.get(Dw.node);
        if (!Pw || Pw.isText() && Pw.text != Dw.node.nodeValue) uw = Dw;
        else if (ww.docView.lastCompositionAfterCursor) {
          let ww = QU.get(Fw.node);
          !ww || ww.isText() && ww.text != Fw.node.nodeValue || (uw = Dw)
        }
      }
      if (ww.docView.lastCompositionAfterCursor = uw != Fw, !uw) return null;
      let jw = Pw - uw.offset;
      return {
        from: jw,
        to: jw + uw.node.nodeValue.length,
        node: uw.node
      }
    }
    let CU = class {
      constructor() {
        this.changes = []
      }
      compareRange(ww, Pw) {
        xw(ww, Pw, this.changes)
      }
      comparePoint(ww, Pw) {
        xw(ww, Pw, this.changes)
      }
      boundChange(ww) {
        xw(ww, ww, this.changes)
      }
    };
    class yU {
      constructor() {
        this.changes = []
      }
      compareRange(ww, Pw) {
        xw(ww, Pw, this.changes)
      }
      comparePoint() {}
      boundChange(ww) {
        xw(ww, ww, this.changes)
      }
    }
    class RU extends fw {
      constructor(ww) {
        super(), this.height = ww
      }
      toDOM() {
        let ww = document.createElement("div");
        return ww.className = "cm-gap", this.updateDOM(ww), ww
      }
      eq(ww) {
        return ww.height == this.height
      }
      updateDOM(ww) {
        return ww.style.height = this.height + "px", !0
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

    function OU(ww, Pw, Uw) {
      let Fw = ww.lineBlockAt(Pw);
      if (Array.isArray(Fw.type)) {
        let ww;
        for (let Dw of Fw.type) {
          if (Dw.from > Pw) break;
          if (!(Dw.to < Pw)) {
            if (Dw.from < Pw && Dw.to > Pw) return Dw;
            ww && (Dw.type != Bw.Text || ww.type == Dw.type && !(Uw < 0 ? Dw.from < Pw : Dw.to > Pw)) || (ww = Dw)
          }
        }
        return ww || Fw
      }
      return Fw
    }

    function cU(ww, Pw, Uw, Fw) {
      let Dw = ww.state.doc.lineAt(Pw.head),
        uw = ww.bidiSpans(Dw),
        jw = ww.textDirectionAt(Dw.from);
      for (let pw = Pw, ow = null;;) {
        let Pw = mP(Dw, uw, jw, pw, Uw),
          Lw = MP;
        if (!Pw) {
          if (Dw.number == (Uw ? ww.state.doc.lines : 1)) return pw;
          Lw = "\n", Dw = ww.state.doc.line(Dw.number + (Uw ? 1 : -1)), uw = ww.bidiSpans(Dw), Pw = ww.visualLineSide(Dw, !Uw)
        }
        if (ow) {
          if (!ow(Lw)) return pw
        } else {
          if (!Fw) return Pw;
          ow = Fw(Lw)
        }
        pw = Pw
      }
    }

    function TU(ww, Pw, Uw) {
      for (;;) {
        let Fw = 0;
        for (let Dw of ww) Dw.between(Pw - 1, Pw + 1, ((ww, Dw, uw) => {
          if (Pw > ww && Pw < Dw) {
            let uw = Fw || Uw || (Pw - ww < Dw - Pw ? -1 : 1);
            Pw = uw < 0 ? ww : Dw, Fw = uw
          }
        }));
        if (!Fw) return Pw
      }
    }

    function JU(ww, Pw) {
      let Uw = null;
      for (let Dw = 0; Dw < Pw.Le.length; Dw++) {
        let uw = Pw.Le[Dw],
          jw = null;
        if (uw.empty) {
          let Pw = TU(ww, uw.from, 0);
          Pw != uw.from && (jw = Fw.j.cursor(Pw, -1))
        } else {
          let Pw = TU(ww, uw.from, -1),
            Uw = TU(ww, uw.to, 1);
          Pw == uw.from && Uw == uw.to || (jw = Fw.j.range(uw.from == uw.anchor ? Pw : Uw, uw.from == uw.head ? Pw : Uw))
        }
        jw && (Uw || (Uw = Pw.Le.slice()), Uw[Dw] = jw)
      }
      return Uw ? Fw.j.create(Uw, Pw.mainIndex) : Pw
    }

    function VU(ww, Pw, Uw) {
      let Dw = TU(ww.state.facet(DU).map((Pw => Pw(ww))), Uw.from, Pw.head > Uw.from ? -1 : 1);
      return Dw == Uw.from ? Uw : Fw.j.cursor(Dw, Dw < Uw.from ? 1 : -1)
    }
    class rU {
      constructor(ww, Pw) {
        this.pos = ww, this.assoc = Pw
      }
    }

    function IU(ww, Pw, Uw, Dw) {
      let uw, jw = ww.contentDOM.getBoundingClientRect(),
        pw = jw.top + ww.viewState.paddingTop,
        {
          x: ow,
          y: Lw
        } = Pw,
        Kw = Lw - pw;
      for (;;) {
        if (Kw < 0) return new rU(0, 1);
        if (Kw > ww.viewState.docHeight) return new rU(ww.state.doc.length, -1);
        if (uw = ww.elementAtHeight(Kw), null == Dw) break;
        if (uw.type == Bw.Text) {
          if (Dw < 0 ? uw.to < ww.viewport.from : uw.from > ww.viewport.to) break;
          let Pw = ww.docView.coordsAt(Dw < 0 ? uw.from : uw.to, Dw > 0 ? -1 : 1);
          if (Pw && (Dw < 0 ? Pw.top <= Kw + pw : Pw.bottom >= Kw + pw)) break
        }
        let Pw = ww.viewState.heightOracle.textHeight / 2;
        Kw = Dw > 0 ? uw.bottom + Pw : uw.top - Pw
      }
      if (ww.viewport.from >= uw.to || ww.viewport.to <= uw.from) {
        if (Uw) return null;
        if (uw.type == Bw.Text) {
          let Pw = function(ww, Pw, Uw, Dw, uw) {
            let jw = Math.round((Dw - Pw.left) * ww.defaultCharacterWidth);
            if (ww.lineWrapping && Uw.height > 1.5 * ww.defaultLineHeight) {
              let Pw = ww.viewState.heightOracle.textHeight;
              jw += Math.floor((uw - Uw.top - .5 * (ww.defaultLineHeight - Pw)) / Pw) * ww.viewState.heightOracle.lineLength
            }
            let pw = ww.state.sliceDoc(Uw.from, Uw.to);
            return Uw.from + (0, Fw.bb)(pw, jw, ww.state.tabSize)
          }(ww, jw, uw, ow, Lw);
          return new rU(Pw, Pw == uw.from ? 1 : -1)
        }
      }
      if (uw.type != Bw.Text) return Kw < (uw.top + uw.bottom) / 2 ? new rU(uw.from, 1) : new rU(uw.to, -1);
      let tw = ww.docView.lineAt(uw.from, 2);
      return tw && tw.length == uw.length || (tw = ww.docView.lineAt(uw.from, -2)), new XU(ww, ow, Lw, ww.textDirectionAt(uw.from)).scanTile(tw, uw.from)
    }
    class XU {
      constructor(ww, Pw, Uw, Fw) {
        this.view = ww, this.x = Pw, this.y = Uw, this.baseDir = Fw, this.line = null, this.spans = null
      }
      bidiSpansAt(ww) {
        return (!this.line || this.line.from > ww || this.line.to < ww) && (this.line = this.view.state.doc.lineAt(ww), this.spans = this.view.bidiSpans(this.line)), this
      }
      baseDirAt(ww, Pw) {
        let {
          line: Uw,
          spans: Fw
        } = this.bidiSpansAt(ww);
        return Fw[sP.find(Fw, ww - Uw.from, -1, Pw)].level == this.baseDir
      }
      dirAt(ww, Pw) {
        let {
          line: Uw,
          spans: Fw
        } = this.bidiSpansAt(ww);
        return Fw[sP.find(Fw, ww - Uw.from, -1, Pw)].dir
      }
      bidiIn(ww, Pw) {
        let {
          spans: Uw,
          line: Fw
        } = this.bidiSpansAt(ww);
        return Uw.length > 1 || Uw.length && (Uw[0].level != this.baseDir || Uw[0].to + Fw.from < Pw)
      }
      scan(ww, Pw) {
        let Uw, Fw, Dw, uw = 0,
          jw = ww.length - 1,
          pw = new Set,
          ow = this.bidiIn(ww[0], ww[jw]),
          Lw = -1,
          Kw = 1e9;
        ww: for (; uw < jw;) {
          let tw = jw - uw,
            ew = uw + jw >> 1;
          Pw: if (pw.has(ew)) {
            let ww = uw + Math.floor(Math.random() * tw);
            for (let Pw = 0; Pw < tw; Pw++) {
              if (!pw.has(ww)) {
                ew = ww;
                break Pw
              }
              ww++, ww == jw && (ww = uw)
            }
            break ww
          } pw.add(ew);
          let Qw = Pw(ew);
          if (Qw)
            for (let Pw = 0; Pw < Qw.length; Pw++) {
              let pw = Qw[Pw],
                tw = 0;
              if (!(0 == pw.width && Qw.length > 1)) {
                if (pw.bottom < this.y)(!Uw || Uw.bottom < pw.bottom) && (Uw = pw), tw = 1;
                else if (pw.top > this.y)(!Fw || Fw.top > pw.top) && (Fw = pw), tw = -1;
                else {
                  let ww = pw.left > this.x ? this.x - pw.left : pw.right < this.x ? this.x - pw.right : 0,
                    Pw = Math.abs(ww);
                  Pw < Kw && (Lw = ew, Kw = Pw, Dw = pw), ww && (tw = ww < 0 == (this.baseDir == KP.LTR) ? -1 : 1)
                } - 1 != tw || ow && !this.baseDirAt(ww[ew], 1) ? 1 != tw || ow && !this.baseDirAt(ww[ew + 1], -1) || (uw = ew + 1) : jw = ew
              }
            }
        }
        if (!Dw) {
          let Dw = Uw && (!Fw || this.y - Uw.bottom < Fw.top - this.y) ? Uw : Fw;
          return this.y = (Dw.top + Dw.bottom) / 2, this.scan(ww, Pw)
        }
        if (Kw) {
          if (Uw && Uw.bottom > Dw.top) return this.y = Uw.bottom - 1, this.scan(ww, Pw);
          if (Fw && Fw.top < Dw.bottom) return this.y = Fw.top + 1, this.scan(ww, Pw)
        }
        let tw = (ow ? this.dirAt(ww[Lw], 1) : this.baseDir) == KP.LTR;
        return {
          i: Lw,
          after: this.x > (Dw.left + Dw.right) / 2 == tw
        }
      }
      scanText(ww, Pw) {
        let Uw = [];
        for (let uw = 0; uw < ww.length; uw = (0, Fw.Z)(ww.text, uw)) Uw.push(Pw + uw);
        Uw.push(Pw + ww.length);
        let Dw = this.scan(Uw, (Fw => {
          let Dw = Uw[Fw] - Pw,
            uw = Uw[Fw + 1] - Pw;
          return DP(ww.dom, Dw, uw).getClientRects()
        }));
        return Dw.after ? new rU(Uw[Dw.i + 1], -1) : new rU(Uw[Dw.i], 1)
      }
      scanTile(ww, Pw) {
        if (!ww.length) return new rU(Pw, 1);
        if (1 == ww.children.length) {
          let Uw = ww.children[0];
          if (Uw.isText()) return this.scanText(Uw, Pw);
          if (Uw.isComposite()) return this.scanTile(Uw, Pw)
        }
        let Uw = [Pw];
        for (let jw = 0, pw = Pw; jw < ww.children.length; jw++) Uw.push(pw += ww.children[jw].length);
        let Fw = this.scan(Uw, (Pw => {
            let Uw = ww.children[Pw];
            return 48 & Uw.flags ? null : (1 == Uw.dom.nodeType ? Uw.dom : DP(Uw.dom, 0, Uw.length)).getClientRects()
          })),
          Dw = ww.children[Fw.i],
          uw = Uw[Fw.i];
        return Dw.isText() ? this.scanText(Dw, uw) : Dw.isComposite() ? this.scanTile(Dw, uw) : Fw.after ? new rU(Uw[Fw.i + 1], -1) : new rU(uw, 1)
      }
    }
    const NU = "\uffff";
    class bU {
      constructor(ww, Pw) {
        this.points = ww, this.view = Pw, this.text = "", this.lineSeparator = Pw.state.facet(Fw.n.lineSeparator)
      }
      append(ww) {
        this.text += ww
      }
      lineBreak() {
        this.text += NU
      }
      readRange(ww, Pw) {
        if (!ww) return this;
        let Uw = ww.parentNode;
        for (let Fw = ww;;) {
          this.findPointBefore(Uw, Fw);
          let ww = this.text.length;
          this.readNode(Fw);
          let Dw = QU.get(Fw),
            uw = Fw.nextSibling;
          if (uw == Pw) {
            (null === Dw || void 0 === Dw ? void 0 : Dw.breakAfter) && !uw && Uw != this.view.contentDOM && this.lineBreak();
            break
          }
          let jw = QU.get(uw);
          (Dw && jw ? Dw.breakAfter : (Dw ? Dw.breakAfter : Jw(Fw)) || Jw(uw) && ("BR" != Fw.nodeName || (null === Dw || void 0 === Dw ? void 0 : Dw.isWidget())) && this.text.length > ww) && !PF(uw, Pw) && this.lineBreak(), Fw = uw
        }
        return this.findPointBefore(Uw, Pw), this
      }
      readTextNode(ww) {
        let Pw = ww.nodeValue;
        for (let Uw of this.points) Uw.node == ww && (Uw.pos = this.text.length + Math.min(Uw.offset, Pw.length));
        for (let Uw = 0, Fw = this.lineSeparator ? null : /\r\n?|\n/g;;) {
          let Dw, uw = -1,
            jw = 1;
          if (this.lineSeparator ? (uw = Pw.indexOf(this.lineSeparator, Uw), jw = this.lineSeparator.length) : (Dw = Fw.exec(Pw)) && (uw = Dw.index, jw = Dw[0].length), this.append(Pw.slice(Uw, uw < 0 ? Pw.length : uw)), uw < 0) break;
          if (this.lineBreak(), jw > 1)
            for (let Pw of this.points) Pw.node == ww && Pw.pos > this.text.length && (Pw.pos -= jw - 1);
          Uw = uw + jw
        }
      }
      readNode(ww) {
        let Pw = QU.get(ww),
          Uw = Pw && Pw.overrideDOMText;
        if (null != Uw) {
          this.findPointInside(ww, Uw.length);
          for (let ww = Uw.iter(); !ww.next().done;) ww.lineBreak ? this.lineBreak() : this.append(ww.value)
        } else 3 == ww.nodeType ? this.readTextNode(ww) : "BR" == ww.nodeName ? ww.nextSibling && this.lineBreak() : 1 == ww.nodeType && this.readRange(ww.firstChild, null)
      }
      findPointBefore(ww, Pw) {
        for (let Uw of this.points) Uw.node == ww && ww.childNodes[Uw.offset] == Pw && (Uw.pos = this.text.length)
      }
      findPointInside(ww, Pw) {
        for (let Uw of this.points)(3 == ww.nodeType ? Uw.node == ww : ww.contains(Uw.node)) && (Uw.pos = this.text.length + (wF(ww, Uw.node, Uw.offset) ? Pw : 0))
      }
    }

    function wF(ww, Pw, Uw) {
      for (;;) {
        if (!Pw || Uw < rw(Pw)) return !1;
        if (Pw == ww) return !0;
        Uw = Tw(Pw) + 1, Pw = Pw.parentNode
      }
    }

    function PF(ww, Pw) {
      let Uw;
      for (; ww != Pw && ww; ww = ww.nextSibling) {
        let Pw = QU.get(ww);
        if (!(null === Pw || void 0 === Pw ? void 0 : Pw.isWidget())) return !1;
        Pw && (Uw || (Uw = [])).push(Pw)
      }
      if (Uw)
        for (let Fw of Uw) {
          let ww = Fw.overrideDOMText;
          if (null === ww || void 0 === ww ? void 0 : ww.length) return !1
        }
      return !0
    }
    class UF {
      constructor(ww, Pw) {
        this.node = ww, this.offset = Pw, this.pos = -1
      }
    }
    class FF {
      constructor(ww, Pw, Uw, Dw) {
        this.typeOver = Dw, this.bounds = null, this.text = "", this.domChanged = Pw > -1;
        let {
          impreciseHead: uw,
          impreciseAnchor: jw
        } = ww.docView, pw = ww.state.selection;
        if (ww.state.readOnly && Pw > -1) this.newSel = null;
        else if (Pw > -1 && (this.bounds = DF(ww.docView.tile, Pw, Uw, 0))) {
          let Pw = uw || jw ? [] : function(ww) {
              let Pw = [];
              if (ww.root.activeElement != ww.contentDOM) return Pw;
              let {
                anchorNode: Uw,
                anchorOffset: Fw,
                focusNode: Dw,
                focusOffset: uw
              } = ww.observer.selectionRange;
              Uw && (Pw.push(new UF(Uw, Fw)), Dw == Uw && uw == Fw || Pw.push(new UF(Dw, uw)));
              return Pw
            }(ww),
            Uw = new bU(Pw, ww);
          Uw.readRange(this.bounds.startDOM, this.bounds.endDOM), this.text = Uw.text, this.newSel = function(ww, Pw) {
            if (0 == ww.length) return null;
            let Uw = ww[0].pos,
              Dw = 2 == ww.length ? ww[1].pos : Uw;
            return Uw > -1 && Dw > -1 ? Fw.j.single(Uw + Pw, Dw + Pw) : null
          }(Pw, this.bounds.from)
        } else {
          let Pw = ww.observer.selectionRange,
            Uw = uw && uw.node == Pw.focusNode && uw.offset == Pw.focusOffset || !Cw(ww.contentDOM, Pw.focusNode) ? pw.main.head : ww.docView.posFromDOM(Pw.focusNode, Pw.focusOffset),
            Dw = jw && jw.node == Pw.anchorNode && jw.offset == Pw.anchorOffset || !Cw(ww.contentDOM, Pw.anchorNode) ? pw.main.anchor : ww.docView.posFromDOM(Pw.anchorNode, Pw.anchorOffset),
            ow = ww.viewport;
          if ((lw.ios || lw.chrome) && pw.main.empty && Uw != Dw && (ow.from > 0 || ow.to < ww.state.doc.length)) {
            let Pw = Math.min(Uw, Dw),
              Fw = Math.max(Uw, Dw),
              uw = ow.from - Pw,
              jw = ow.to - Fw;
            0 != uw && 1 != uw && 0 != Pw || 0 != jw && -1 != jw && Fw != ww.state.doc.length || (Uw = 0, Dw = ww.state.doc.length)
          }
          if (ww.inputState.composing > -1 && pw.Le.length > 1) this.newSel = pw.replaceRange(Fw.j.range(Dw, Uw));
          else if (ww.lineWrapping && Dw == Uw && (!pw.main.empty || pw.main.head != Uw) && ww.inputState.lastTouchTime > Date.now() - 100) {
            let Pw = ww.coordsAtPos(Uw, -1),
              Dw = 0;
            Pw && (Dw = ww.inputState.lastTouchY <= Pw.bottom ? -1 : 1), this.newSel = Fw.j.create([Fw.j.cursor(Uw, Dw)])
          } else this.newSel = Fw.j.single(Dw, Uw)
        }
      }
    }

    function DF(ww, Pw, Uw, Fw) {
      if (ww.isComposite()) {
        let Dw = -1,
          uw = -1,
          jw = -1,
          pw = -1;
        for (let ow = 0, Lw = Fw, Kw = Fw; ow < ww.children.length; ow++) {
          let Fw = ww.children[ow],
            tw = Lw + Fw.length;
          if (Lw < Pw && tw > Uw) return DF(Fw, Pw, Uw, Lw);
          if (tw >= Pw && -1 == Dw && (Dw = ow, uw = Lw), Lw > Uw && Fw.dom.parentNode == ww.dom) {
            jw = ow, pw = Kw;
            break
          }
          Kw = tw, Lw = tw + Fw.breakAfter
        }
        return {
          from: uw,
          to: pw < 0 ? Fw + ww.length : pw,
          startDOM: (Dw ? ww.children[Dw - 1].dom.nextSibling : null) || ww.dom.firstChild,
          endDOM: jw < ww.children.length && jw >= 0 ? ww.children[jw].dom : null
        }
      }
      return ww.isText() ? {
        from: Fw,
        to: Fw + ww.length,
        startDOM: ww.dom,
        endDOM: ww.dom.nextSibling
      } : null
    }

    function uF(ww, Pw) {
      let Uw, {
          newSel: Dw
        } = Pw,
        {
          state: uw
        } = ww,
        jw = uw.selection.main,
        pw = ww.inputState.lastKeyTime > Date.now() - 100 ? ww.inputState.lastKeyCode : -1;
      if (Pw.bounds) {
        let {
          from: ww,
          to: Dw
        } = Pw.bounds, ow = jw.from, Lw = null;
        (8 === pw || lw.android && Pw.text.length < Dw - ww) && (ow = jw.to, Lw = "end");
        let Kw, tw, ew = uw.doc.sliceString(ww, Dw, NU);
        !jw.empty && jw.from >= ww && jw.to <= Dw && (Pw.typeOver || ew != Pw.text) && ew.slice(0, jw.from - ww) == Pw.text.slice(0, jw.from - ww) && ew.slice(jw.to - ww) == Pw.text.slice(Kw = Pw.text.length - (ew.length - (jw.to - ww))) ? Uw = {
          from: jw.from,
          to: jw.to,
          insert: Fw.N.of(Pw.text.slice(jw.from - ww, Kw).split(NU))
        } : (tw = pF(ew, Pw.text, ow - ww, Lw)) && (lw.chrome && 13 == pw && tw.toB == tw.from + 2 && Pw.text.slice(tw.from, tw.toB) == NU + NU && tw.toB--, Uw = {
          from: ww + tw.from,
          to: ww + tw.toA,
          insert: Fw.N.of(Pw.text.slice(tw.from, tw.toB).split(NU))
        })
      } else Dw && (!ww.hasFocus && uw.facet(VP) || oF(Dw, jw)) && (Dw = null);
      if (!Uw && !Dw) return !1;
      if ((lw.mac || lw.android) && Uw && Uw.from == Uw.to && Uw.from == jw.head - 1 && /^\. ?$/.test(Uw.insert.toString()) && "off" == ww.contentDOM.getAttribute("autocorrect") ? (Dw && 2 == Uw.insert.length && (Dw = Fw.j.single(Dw.main.anchor - 1, Dw.main.head - 1)), Uw = {
          from: Uw.from,
          to: Uw.to,
          insert: Fw.N.of([Uw.insert.toString().replace(".", " ")])
        }) : uw.doc.lineAt(jw.from).to < jw.to && ww.docView.lineHasWidget(jw.to) && ww.inputState.insertingTextAt > Date.now() - 50 ? Uw = {
          from: jw.from,
          to: jw.to,
          insert: uw.toText(ww.inputState.insertingText)
        } : lw.chrome && Uw && Uw.from == Uw.to && Uw.from == jw.head && "\n " == Uw.insert.toString() && ww.lineWrapping && (Dw && (Dw = Fw.j.single(Dw.main.anchor - 1, Dw.main.head - 1)), Uw = {
          from: jw.from,
          to: jw.to,
          insert: Fw.N.of([" "])
        }), Uw) return jF(ww, Uw, Dw, pw);
      if (Dw && !oF(Dw, jw)) {
        let Pw = !1,
          Uw = "select";
        return ww.inputState.lastSelectionTime > Date.now() - 50 && ("select" == ww.inputState.lastSelectionOrigin && (Pw = !0), Uw = ww.inputState.lastSelectionOrigin, "select.pointer" == Uw && (Dw = JU(uw.facet(DU).map((Pw => Pw(ww))), Dw))), ww.dispatch({
          selection: Dw,
          scrollIntoView: Pw,
          userEvent: Uw
        }), !0
      }
      return !1
    }

    function jF(ww, Pw, Uw) {
      let Dw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1;
      if (lw.ios && ww.inputState.flushIOSKey(Pw)) return !0;
      let uw = ww.state.selection.main;
      if (lw.android && (Pw.to == uw.to && (Pw.from == uw.from || Pw.from == uw.from - 1 && " " == ww.state.sliceDoc(Pw.from, uw.from)) && 1 == Pw.insert.length && 2 == Pw.insert.lines && uP(ww.contentDOM, "Enter", 13) || (Pw.from == uw.from - 1 && Pw.to == uw.to && 0 == Pw.insert.length || 8 == Dw && Pw.insert.length < Pw.to - Pw.from && Pw.to > uw.head) && uP(ww.contentDOM, "Backspace", 8) || Pw.from == uw.from && Pw.to == uw.to + 1 && 0 == Pw.insert.length && uP(ww.contentDOM, "Delete", 46))) return !0;
      let jw, pw = Pw.insert.toString();
      ww.inputState.composing >= 0 && ww.inputState.composing++;
      let ow = () => jw || (jw = function(ww, Pw, Uw) {
        let Dw, uw = ww.state,
          jw = uw.selection.main,
          pw = -1;
        if (Pw.from == Pw.to && Pw.from < jw.from || Pw.from > jw.to) {
          let Uw = Pw.from < jw.from ? -1 : 1,
            Fw = Uw < 0 ? jw.from : jw.to,
            Dw = TU(uw.facet(DU).map((Pw => Pw(ww))), Fw, Uw);
          Pw.from == Dw && (pw = Dw)
        }
        if (pw > -1) Dw = {
          changes: Pw,
          selection: Fw.j.cursor(Pw.from + Pw.insert.length, -1)
        };
        else if (Pw.from >= jw.from && Pw.to <= jw.to && Pw.to - Pw.from >= (jw.to - jw.from) / 3 && (!Uw || Uw.main.empty && Uw.main.from == Pw.from + Pw.insert.length) && ww.inputState.composing < 0) {
          let Uw = jw.from < Pw.from ? uw.sliceDoc(jw.from, Pw.from) : "",
            Fw = jw.to > Pw.to ? uw.sliceDoc(Pw.to, jw.to) : "";
          Dw = uw.replaceSelection(ww.state.toText(Uw + Pw.insert.sliceString(0, void 0, ww.state.lineBreak) + Fw))
        } else {
          let pw = uw.changes(Pw),
            ow = Uw && Uw.main.to <= pw.newLength ? Uw.main : void 0;
          if (uw.selection.Le.length > 1 && (ww.inputState.composing >= 0 || ww.inputState.compositionPendingChange) && Pw.to <= jw.to + 10 && Pw.to >= jw.to - 10) {
            let Lw, Kw = ww.state.sliceDoc(Pw.from, Pw.to),
              tw = Uw && vU(ww, Uw.main.head);
            if (tw) {
              let ww = Pw.insert.length - (Pw.to - Pw.from);
              Lw = {
                from: tw.from,
                to: tw.to - ww
              }
            } else Lw = ww.state.doc.lineAt(jw.head);
            let ew = jw.to - Pw.to;
            Dw = uw.changeByRange((Uw => {
              if (Uw.from == jw.from && Uw.to == jw.to) return {
                changes: pw,
                range: ow || Uw.map(pw)
              };
              let Dw = Uw.to - ew,
                tw = Dw - Kw.length;
              if (ww.state.sliceDoc(tw, Dw) != Kw || Dw >= Lw.from && tw <= Lw.to) return {
                range: Uw
              };
              let Qw = uw.changes({
                  from: tw,
                  to: Dw,
                  insert: Pw.insert
                }),
                hw = Uw.to - jw.to;
              return {
                changes: Qw,
                range: ow ? Fw.j.range(Math.max(0, ow.anchor + hw), Math.max(0, ow.head + hw)) : Uw.map(Qw)
              }
            }))
          } else Dw = {
            changes: pw,
            selection: ow && uw.selection.replaceRange(ow)
          }
        }
        let ow = "input.type";
        (ww.composing || ww.inputState.compositionPendingChange && ww.inputState.compositionEndedAt > Date.now() - 50) && (ww.inputState.compositionPendingChange = !1, ow += ".compose", ww.inputState.compositionFirstChange && (ow += ".start", ww.inputState.compositionFirstChange = !1));
        return uw.update(Dw, {
          userEvent: ow,
          scrollIntoView: !0
        })
      }(ww, Pw, Uw));
      return ww.state.facet(kP).some((Uw => Uw(ww, Pw.from, Pw.to, pw, ow))) || ww.dispatch(ow()), !0
    }

    function pF(ww, Pw, Uw, Fw) {
      let Dw = Math.min(ww.length, Pw.length),
        uw = 0;
      for (; uw < Dw && ww.charCodeAt(uw) == Pw.charCodeAt(uw);) uw++;
      if (uw == Dw && ww.length == Pw.length) return null;
      let jw = ww.length,
        pw = Pw.length;
      for (; jw > 0 && pw > 0 && ww.charCodeAt(jw - 1) == Pw.charCodeAt(pw - 1);) jw--, pw--;
      if ("end" == Fw) {
        Uw -= jw + Math.max(0, uw - Math.min(jw, pw)) - uw
      }
      if (jw < uw && ww.length < Pw.length) {
        uw -= Uw <= uw && Uw >= jw ? uw - Uw : 0, pw = uw + (pw - jw), jw = uw
      } else if (pw < uw) {
        uw -= Uw <= uw && Uw >= pw ? uw - Uw : 0, jw = uw + (jw - pw), pw = uw
      }
      return {
        from: uw,
        toA: jw,
        toB: pw
      }
    }

    function oF(ww, Pw) {
      return Pw.head == ww.main.head && Pw.anchor == ww.main.anchor
    }
    class LF {
      setSelectionOrigin(ww) {
        this.lastSelectionOrigin = ww, this.lastSelectionTime = Date.now()
      }
      constructor(ww) {
        this.view = ww, this.lastKeyCode = 0, this.lastKeyTime = 0, this.lastTouchTime = 0, this.lastTouchX = 0, this.lastTouchY = 0, this.lastFocusTime = 0, this.lastScrollTop = 0, this.lastScrollLeft = 0, this.lastWheelEvent = 0, this.pendingIOSKey = void 0, this.tabFocusMode = -1, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastContextMenu = 0, this.scrollHandlers = [], this.handlers = Object.create(null), this.composing = -1, this.compositionFirstChange = null, this.compositionEndedAt = 0, this.compositionPendingKey = !1, this.compositionPendingChange = !1, this.insertingText = "", this.insertingTextAt = 0, this.mouseSelection = null, this.draggedContent = null, this.handleEvent = this.handleEvent.bind(this), this.notifiedFocused = ww.hasFocus, lw.safari && ww.contentDOM.addEventListener("input", (() => null)), lw.gecko && function(ww) {
          SF.has(ww) || (SF.add(ww), ww.addEventListener("copy", (() => {})), ww.addEventListener("cut", (() => {})))
        }(ww.contentDOM.ownerDocument)
      }
      handleEvent(ww) {
        (function(ww, Pw) {
          if (!Pw.bubbles) return !0;
          if (Pw.defaultPrevented) return !1;
          for (let Uw, Fw = Pw.target; Fw != ww.contentDOM; Fw = Fw.parentNode)
            if (!Fw || 11 == Fw.nodeType || (Uw = QU.get(Fw)) && Uw.isWidget() && !Uw.isHidden && Uw.widget.ignoreEvent(Pw)) return !1;
          return !0
        })(this.view, ww) && !this.ignoreDuringComposition(ww) && ("keydown" == ww.type && this.keydown(ww) || (0 != this.view.updateState ? Promise.resolve().then((() => this.runHandlers(ww.type, ww))) : this.runHandlers(ww.type, ww)))
      }
      runHandlers(ww, Pw) {
        let Uw = this.handlers[ww];
        if (Uw) {
          for (let ww of Uw.observers) ww(this.view, Pw);
          for (let ww of Uw.handlers) {
            if (Pw.defaultPrevented) break;
            if (ww(this.view, Pw)) {
              Pw.preventDefault();
              break
            }
          }
        }
      }
      ensureHandlers(ww) {
        let Pw = tF(ww),
          Uw = this.handlers,
          Fw = this.view.contentDOM;
        for (let Dw in Pw)
          if ("scroll" != Dw) {
            let ww = !Pw[Dw].handlers.length,
              uw = Uw[Dw];
            uw && ww != !uw.handlers.length && (Fw.removeEventListener(Dw, this.handleEvent), uw = null), uw || Fw.addEventListener(Dw, this.handleEvent, {
              passive: ww
            })
          } for (let Dw in Uw) "scroll" == Dw || Pw[Dw] || Fw.removeEventListener(Dw, this.handleEvent);
        this.handlers = Pw
      }
      keydown(ww) {
        if (this.lastKeyCode = ww.keyCode, this.lastKeyTime = Date.now(), 9 == ww.keyCode && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)) return !0;
        if (this.tabFocusMode > 0 && 27 != ww.keyCode && hF.indexOf(ww.keyCode) < 0 && (this.tabFocusMode = -1), lw.android && lw.chrome && !ww.synthetic && (13 == ww.keyCode || 8 == ww.keyCode)) return this.view.observer.delayAndroidKey(ww.key, ww.keyCode), !0;
        let Pw;
        return !lw.ios || ww.synthetic || ww.altKey || ww.metaKey || ww.shiftKey || !((Pw = eF.find((Pw => Pw.keyCode == ww.keyCode))) && !ww.ctrlKey || QF.indexOf(ww.key) > -1 && ww.ctrlKey) ? (229 != ww.keyCode && this.view.observer.forceFlush(), !1) : (this.pendingIOSKey = Pw || ww, setTimeout((() => this.flushIOSKey()), 250), !0)
      }
      flushIOSKey(ww) {
        let Pw = this.pendingIOSKey;
        return !!Pw && (!("Enter" == Pw.key && ww && ww.from < ww.to && /^\S+$/.test(ww.insert.toString())) && (this.pendingIOSKey = void 0, uP(this.view.contentDOM, Pw.key, Pw.keyCode, Pw instanceof KeyboardEvent ? Pw : void 0)))
      }
      ignoreDuringComposition(ww) {
        return !(!/^key/.test(ww.type) || ww.synthetic) && (this.composing > 0 || !!(lw.safari && !lw.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100) && (this.compositionPendingKey = !1, !0))
      }
      startMouseSelection(ww) {
        this.mouseSelection && this.mouseSelection.destroy(), this.mouseSelection = ww
      }
      update(ww) {
        this.view.observer.update(ww), this.mouseSelection && this.mouseSelection.update(ww), this.draggedContent && ww.docChanged && (this.draggedContent = this.draggedContent.map(ww.changes)), ww.transactions.length && (this.lastKeyCode = this.lastSelectionTime = 0)
      }
      destroy() {
        this.mouseSelection && this.mouseSelection.destroy()
      }
    }

    function KF(ww, Pw) {
      return (Uw, Fw) => {
        try {
          return Pw.call(ww, Fw, Uw)
        } catch (Dw) {
          JP(Uw.state, Dw)
        }
      }
    }

    function tF(ww) {
      let Pw = Object.create(null);

      function Uw(ww) {
        return Pw[ww] || (Pw[ww] = {
          observers: [],
          handlers: []
        })
      }
      for (let Fw of ww) {
        let ww = Fw.spec,
          Pw = ww && ww.plugin.domEventHandlers,
          Dw = ww && ww.plugin.domEventObservers;
        if (Pw)
          for (let uw in Pw) {
            let ww = Pw[uw];
            ww && Uw(uw).handlers.push(KF(Fw.value, ww))
          }
        if (Dw)
          for (let uw in Dw) {
            let ww = Dw[uw];
            ww && Uw(uw).observers.push(KF(Fw.value, ww))
          }
      }
      for (let Fw in gF) Uw(Fw).handlers.push(gF[Fw]);
      for (let Fw in WF) Uw(Fw).observers.push(WF[Fw]);
      return Pw
    }
    const eF = [{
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
      QF = "dthko",
      hF = [16, 17, 18, 20, 91, 92, 224, 225];

    function EF(ww) {
      return .7 * Math.max(0, ww) + 8
    }
    class ZF {
      constructor(ww, Pw, Uw, Dw) {
        this.view = ww, this.startEvent = Pw, this.style = Uw, this.mustSelect = Dw, this.scrollSpeed = {
          x: 0,
          y: 0
        }, this.scrolling = -1, this.lastEvent = Pw, this.scrollParents = bw(ww.contentDOM), this.atoms = ww.state.facet(DU).map((Pw => Pw(ww)));
        let uw = ww.contentDOM.ownerDocument;
        uw.addEventListener("mousemove", this.move = this.move.bind(this)), uw.addEventListener("mouseup", this.up = this.up.bind(this)), this.extend = Pw.shiftKey, this.multiple = ww.state.facet(Fw.n.allowMultipleSelections) && function(ww, Pw) {
          let Uw = ww.state.facet(BP);
          return Uw.length ? Uw[0](Pw) : lw.mac ? Pw.metaKey : Pw.ctrlKey
        }(ww, Pw), this.dragging = !(! function(ww, Pw) {
          let {
            main: Uw
          } = ww.state.selection;
          if (Uw.empty) return !1;
          let Fw = vw(ww.root);
          if (!Fw || 0 == Fw.rangeCount) return !0;
          let Dw = Fw.getRangeAt(0).getClientRects();
          for (let uw = 0; uw < Dw.length; uw++) {
            let ww = Dw[uw];
            if (ww.left <= Pw.clientX && ww.right >= Pw.clientX && ww.top <= Pw.clientY && ww.bottom >= Pw.clientY) return !0
          }
          return !1
        }(ww, Pw) || 1 != MF(Pw)) && null
      }
      start(ww) {
        !1 === this.dragging && this.select(ww)
      }
      move(ww) {
        if (0 == ww.buttons) return this.destroy();
        if (this.dragging || null == this.dragging && (Pw = this.startEvent, Uw = ww, Math.max(Math.abs(Pw.clientX - Uw.clientX), Math.abs(Pw.clientY - Uw.clientY)) < 10)) return;
        var Pw, Uw;
        this.select(this.lastEvent = ww);
        let Fw = 0,
          Dw = 0,
          uw = 0,
          jw = 0,
          pw = this.view.win.innerWidth,
          ow = this.view.win.innerHeight;
        this.scrollParents.x && ({
          left: uw,
          right: pw
        } = this.scrollParents.x.getBoundingClientRect()), this.scrollParents.y && ({
          top: jw,
          bottom: ow
        } = this.scrollParents.y.getBoundingClientRect());
        let Lw = oU(this.view);
        ww.clientX - Lw.left <= uw + 6 ? Fw = -EF(uw - ww.clientX) : ww.clientX + Lw.right >= pw - 6 && (Fw = EF(ww.clientX - pw)), ww.clientY - Lw.top <= jw + 6 ? Dw = -EF(jw - ww.clientY) : ww.clientY + Lw.bottom >= ow - 6 && (Dw = EF(ww.clientY - ow)), this.setScrollSpeed(Fw, Dw)
      }
      up(ww) {
        null == this.dragging && this.select(this.lastEvent), this.dragging || ww.preventDefault(), this.destroy()
      }
      destroy() {
        this.setScrollSpeed(0, 0);
        let ww = this.view.contentDOM.ownerDocument;
        ww.removeEventListener("mousemove", this.move), ww.removeEventListener("mouseup", this.up), this.view.inputState.mouseSelection = this.view.inputState.draggedContent = null
      }
      setScrollSpeed(ww, Pw) {
        this.scrollSpeed = {
          x: ww,
          y: Pw
        }, ww || Pw ? this.scrolling < 0 && (this.scrolling = setInterval((() => this.scroll()), 50)) : this.scrolling > -1 && (clearInterval(this.scrolling), this.scrolling = -1)
      }
      scroll() {
        let {
          x: ww,
          y: Pw
        } = this.scrollSpeed;
        ww && this.scrollParents.x && (this.scrollParents.x.scrollLeft += ww, ww = 0), Pw && this.scrollParents.y && (this.scrollParents.y.scrollTop += Pw, Pw = 0), (ww || Pw) && this.view.win.scrollBy(ww, Pw), !1 === this.dragging && this.select(this.lastEvent)
      }
      select(ww) {
        let {
          view: Pw
        } = this, Uw = JU(this.atoms, this.style.get(ww, this.extend, this.multiple));
        !this.mustSelect && Uw.eq(Pw.state.selection, !1 === this.dragging) || this.view.dispatch({
          selection: Uw,
          userEvent: "select.pointer"
        }), this.mustSelect = !1
      }
      update(ww) {
        ww.transactions.some((ww => ww.isUserEvent("input.type"))) ? this.destroy() : this.style.update(ww) && setTimeout((() => this.select(this.lastEvent)), 20)
      }
    }
    const gF = Object.create(null),
      WF = Object.create(null),
      nF = lw.ie && lw.ie_version < 15 || lw.ios && lw.webkit_version < 604;

    function sF(ww, Pw, Uw) {
      for (let Fw of ww.facet(Pw)) Uw = Fw(Uw, ww);
      return Uw
    }

    function aF(ww, Pw) {
      Pw = sF(ww.state, GP, Pw);
      let Uw, {
          state: Dw
        } = ww,
        uw = 1,
        jw = Dw.toText(Pw),
        pw = jw.lines == Dw.selection.Le.length;
      if (null != fF && Dw.selection.Le.every((ww => ww.empty)) && fF == jw.toString()) {
        let ww = -1;
        Uw = Dw.changeByRange((Uw => {
          let ow = Dw.doc.lineAt(Uw.from);
          if (ow.from == ww) return {
            range: Uw
          };
          ww = ow.from;
          let Lw = Dw.toText((pw ? jw.line(uw++).text : Pw) + Dw.lineBreak);
          return {
            changes: {
              from: ow.from,
              insert: Lw
            },
            range: Fw.j.cursor(Uw.from + Lw.length)
          }
        }))
      } else Uw = pw ? Dw.changeByRange((ww => {
        let Pw = jw.line(uw++);
        return {
          changes: {
            from: ww.from,
            to: ww.to,
            insert: Pw.text
          },
          range: Fw.j.cursor(ww.from + Pw.length)
        }
      })) : Dw.replaceSelection(jw);
      ww.dispatch(Uw, {
        userEvent: "input.paste",
        scrollIntoView: !0
      })
    }

    function AF(ww, Pw, Uw, Dw) {
      if (1 == Dw) return Fw.j.cursor(Pw, Uw);
      if (2 == Dw) return function(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          Dw = ww.charCategorizer(Pw),
          uw = ww.doc.lineAt(Pw),
          jw = Pw - uw.from;
        if (0 == uw.length) return Fw.j.cursor(Pw);
        0 == jw ? Uw = 1 : jw == uw.length && (Uw = -1);
        let pw = jw,
          ow = jw;
        Uw < 0 ? pw = (0, Fw.Z)(uw.text, jw, !1) : ow = (0, Fw.Z)(uw.text, jw);
        let Lw = Dw(uw.text.slice(pw, ow));
        for (; pw > 0;) {
          let ww = (0, Fw.Z)(uw.text, pw, !1);
          if (Dw(uw.text.slice(ww, pw)) != Lw) break;
          pw = ww
        }
        for (; ow < uw.length;) {
          let ww = (0, Fw.Z)(uw.text, ow);
          if (Dw(uw.text.slice(ow, ww)) != Lw) break;
          ow = ww
        }
        return Fw.j.range(pw + uw.from, ow + uw.from)
      }(ww.state, Pw, Uw);
      {
        let Dw = ww.docView.lineAt(Pw, Uw),
          uw = ww.state.doc.lineAt(Dw ? Dw.posAtEnd : Pw),
          jw = Dw ? Dw.posAtStart : uw.from,
          pw = Dw ? Dw.posAtEnd : uw.to;
        return pw < ww.state.doc.length && pw == uw.to && pw++, Fw.j.range(jw, pw)
      }
    }
    WF.scroll = ww => {
      ww.inputState.lastScrollTop = ww.scrollDOM.scrollTop, ww.inputState.lastScrollLeft = ww.scrollDOM.scrollLeft
    }, WF.wheel = WF.mousewheel = ww => {
      ww.inputState.lastWheelEvent = Date.now()
    }, gF.keydown = (ww, Pw) => (ww.inputState.setSelectionOrigin("select"), 27 == Pw.keyCode && 0 != ww.inputState.tabFocusMode && (ww.inputState.tabFocusMode = Date.now() + 2e3), !1), WF.touchstart = (ww, Pw) => {
      let Uw = ww.inputState,
        Fw = Pw.targetTouches[0];
      Uw.lastTouchTime = Date.now(), Fw && (Uw.lastTouchX = Fw.clientX, Uw.lastTouchY = Fw.clientY), Uw.setSelectionOrigin("select.pointer")
    }, WF.touchmove = ww => {
      ww.inputState.setSelectionOrigin("select.pointer")
    }, gF.mousedown = (ww, Pw) => {
      if (ww.observer.flush(), ww.inputState.lastTouchTime > Date.now() - 2e3) return !1;
      let Uw = null;
      for (let Fw of ww.state.facet(YP))
        if (Uw = Fw(ww, Pw), Uw) break;
      if (Uw || 0 != Pw.button || (Uw = function(ww, Pw) {
          let Uw = ww.posAndSideAtCoords({
              x: Pw.clientX,
              y: Pw.clientY
            }, !1),
            Dw = MF(Pw),
            uw = ww.state.selection;
          return {
            update(ww) {
              ww.docChanged && (Uw.pos = ww.changes.mapPos(Uw.pos), uw = uw.map(ww.changes))
            },
            get(Pw, jw, pw) {
              let ow, Lw = ww.posAndSideAtCoords({
                  x: Pw.clientX,
                  y: Pw.clientY
                }, !1),
                Kw = AF(ww, Lw.pos, Lw.assoc, Dw);
              if (Uw.pos != Lw.pos && !jw) {
                let Pw = AF(ww, Uw.pos, Uw.assoc, Dw),
                  uw = Math.min(Pw.from, Kw.from),
                  jw = Math.max(Pw.to, Kw.to);
                Kw = uw < Kw.from ? Fw.j.range(uw, jw, Kw.assoc) : Fw.j.range(jw, uw, Kw.assoc)
              }
              return jw ? uw.replaceRange(uw.main.extend(Kw.from, Kw.to, Kw.assoc)) : pw && 1 == Dw && uw.Le.length > 1 && (ow = function(ww, Pw) {
                for (let Uw = 0; Uw < ww.Le.length; Uw++) {
                  let {
                    from: Dw,
                    to: uw
                  } = ww.Le[Uw];
                  if (Dw <= Pw && uw >= Pw) return Fw.j.create(ww.Le.slice(0, Uw).concat(ww.Le.slice(Uw + 1)), ww.mainIndex == Uw ? 0 : ww.mainIndex - (ww.mainIndex > Uw ? 1 : 0))
                }
                return null
              }(uw, Lw.pos)) ? ow : pw ? uw.addRange(Kw) : Fw.j.create([Kw])
            }
          }
        }(ww, Pw)), Uw) {
        let Fw = !ww.hasFocus;
        ww.inputState.startMouseSelection(new ZF(ww, Pw, Uw, Fw)), Fw && ww.observer.ignore((() => {
          FP(ww.contentDOM);
          let Pw = ww.root.activeElement;
          Pw && !Pw.contains(ww.contentDOM) && Pw.blur()
        }));
        let Dw = ww.inputState.mouseSelection;
        if (Dw) return Dw.start(Pw), !1 === Dw.dragging
      } else ww.inputState.setSelectionOrigin("select.pointer");
      return !1
    };
    const lF = lw.ie && lw.ie_version <= 11;
    let dF = null,
      HF = 0,
      qF = 0;

    function MF(ww) {
      if (!lF) return ww.detail;
      let Pw = dF,
        Uw = qF;
      return dF = ww, qF = Date.now(), HF = !Pw || Uw > Date.now() - 400 && Math.abs(Pw.clientX - ww.clientX) < 2 && Math.abs(Pw.clientY - ww.clientY) < 2 ? (HF + 1) % 3 : 1
    }

    function mF(ww, Pw, Uw, Fw) {
      if (!(Uw = sF(ww.state, GP, Uw))) return;
      let Dw = ww.posAtCoords({
          x: Pw.clientX,
          y: Pw.clientY
        }, !1),
        {
          draggedContent: uw
        } = ww.inputState,
        jw = Fw && uw && function(ww, Pw) {
          let Uw = ww.state.facet(zP);
          return Uw.length ? Uw[0](Pw) : lw.mac ? !Pw.altKey : !Pw.ctrlKey
        }(ww, Pw) ? {
          from: uw.from,
          to: uw.to
        } : null,
        pw = {
          from: Dw,
          insert: Uw
        },
        ow = ww.state.changes(jw ? [jw, pw] : pw);
      ww.focus(), ww.dispatch({
        changes: ow,
        selection: {
          anchor: ow.mapPos(Dw, -1),
          head: ow.mapPos(Dw, 1)
        },
        userEvent: jw ? "move.drop" : "input.drop"
      }), ww.inputState.draggedContent = null
    }
    gF.dragstart = (ww, Pw) => {
      let {
        selection: {
          main: Uw
        }
      } = ww.state;
      if (Pw.target.draggable) {
        let Dw = ww.docView.tile.nearest(Pw.target);
        if (Dw && Dw.isWidget()) {
          let ww = Dw.posAtStart,
            Pw = ww + Dw.length;
          (ww >= Uw.to || Pw <= Uw.from) && (Uw = Fw.j.range(ww, Pw))
        }
      }
      let {
        inputState: Dw
      } = ww;
      return Dw.mouseSelection && (Dw.mouseSelection.dragging = !0), Dw.draggedContent = Uw, Pw.dataTransfer && (Pw.dataTransfer.setData("Text", sF(ww.state, vP, ww.state.sliceDoc(Uw.from, Uw.to))), Pw.dataTransfer.effectAllowed = "copyMove"), !1
    }, gF.dragend = ww => (ww.inputState.draggedContent = null, !1), gF.drop = (ww, Pw) => {
      if (!Pw.dataTransfer) return !1;
      if (ww.state.readOnly) return !0;
      let Uw = Pw.dataTransfer.files;
      if (Uw && Uw.length) {
        let Fw = Array(Uw.length),
          Dw = 0,
          uw = () => {
            ++Dw == Uw.length && mF(ww, Pw, Fw.filter((ww => null != ww)).join(ww.state.lineBreak), !1)
          };
        for (let ww = 0; ww < Uw.length; ww++) {
          let Pw = new FileReader;
          Pw.onerror = uw, Pw.onload = () => {
            /[\x00-\x08\x0e-\x1f]{2}/.test(Pw.result) || (Fw[ww] = Pw.result), uw()
          }, Pw.readAsText(Uw[ww])
        }
        return !0
      } {
        let Uw = Pw.dataTransfer.getData("Text");
        if (Uw) return mF(ww, Pw, Uw, !0), !0
      }
      return !1
    }, gF.paste = (ww, Pw) => {
      if (ww.state.readOnly) return !0;
      ww.observer.flush();
      let Uw = nF ? null : Pw.clipboardData;
      return Uw ? (aF(ww, Uw.getData("text/plain") || Uw.getData("text/uri-list")), !0) : (function(ww) {
        let Pw = ww.dom.parentNode;
        if (!Pw) return;
        let Uw = Pw.appendChild(document.createElement("textarea"));
        Uw.style.cssText = "position: fixed; left: -10000px; top: 10px", Uw.focus(), setTimeout((() => {
          ww.focus(), Uw.remove(), aF(ww, Uw.value)
        }), 50)
      }(ww), !1)
    };
    let fF = null;
    gF.copy = gF.cut = (ww, Pw) => {
      if (!yw(ww.contentDOM, ww.observer.selectionRange)) return !1;
      let {
        text: Uw,
        Le: Fw,
        linewise: Dw
      } = function(ww) {
        let Pw = [],
          Uw = [],
          Fw = !1;
        for (let Dw of ww.selection.Le) Dw.empty || (Pw.push(ww.sliceDoc(Dw.from, Dw.to)), Uw.push(Dw));
        if (!Pw.length) {
          let Dw = -1;
          for (let {
              from: Fw
            }
            of ww.selection.Le) {
            let uw = ww.doc.lineAt(Fw);
            uw.number > Dw && (Pw.push(uw.text), Uw.push({
              from: uw.from,
              to: Math.min(ww.doc.length, uw.to + 1)
            })), Dw = uw.number
          }
          Fw = !0
        }
        return {
          text: sF(ww, vP, Pw.join(ww.lineBreak)),
          Le: Uw,
          linewise: Fw
        }
      }(ww.state);
      if (!Uw && !Dw) return !1;
      fF = Dw ? Uw : null, "cut" != Pw.type || ww.state.readOnly || ww.dispatch({
        changes: Fw,
        scrollIntoView: !0,
        userEvent: "delete.cut"
      });
      let uw = nF ? null : Pw.clipboardData;
      return uw ? (uw.clearData(), uw.setData("text/plain", Uw), !0) : (function(ww, Pw) {
        let Uw = ww.dom.parentNode;
        if (!Uw) return;
        let Fw = Uw.appendChild(document.createElement("textarea"));
        Fw.style.cssText = "position: fixed; left: -10000px; top: 10px", Fw.value = Pw, Fw.focus(), Fw.selectionEnd = Pw.length, Fw.selectionStart = 0, setTimeout((() => {
          Fw.remove(), ww.focus()
        }), 50)
      }(ww, Uw), !1)
    };
    const BF = Fw.c.define();

    function zF(ww, Pw) {
      let Uw = [];
      for (let Fw of ww.facet(xP)) {
        let Dw = Fw(ww, Pw);
        Dw && Uw.push(Dw)
      }
      return Uw.length ? ww.update({
        effects: Uw,
        annotations: BF.of(!0)
      }) : null
    }

    function YF(ww) {
      setTimeout((() => {
        let Pw = ww.hasFocus;
        if (Pw != ww.inputState.notifiedFocused) {
          let Uw = zF(ww.state, Pw);
          Uw ? ww.dispatch(Uw) : ww.update([])
        }
      }), 10)
    }
    WF.focus = ww => {
      ww.inputState.lastFocusTime = Date.now(), ww.scrollDOM.scrollTop || !ww.inputState.lastScrollTop && !ww.inputState.lastScrollLeft || (ww.scrollDOM.scrollTop = ww.inputState.lastScrollTop, ww.scrollDOM.scrollLeft = ww.inputState.lastScrollLeft), YF(ww)
    }, WF.blur = ww => {
      ww.observer.clearSelectionRange(), YF(ww)
    }, WF.compositionstart = WF.compositionupdate = ww => {
      ww.observer.editContext || (null == ww.inputState.compositionFirstChange && (ww.inputState.compositionFirstChange = !0), ww.inputState.composing < 0 && (ww.inputState.composing = 0))
    }, WF.compositionend = ww => {
      ww.observer.editContext || (ww.inputState.composing = -1, ww.inputState.compositionEndedAt = Date.now(), ww.inputState.compositionPendingKey = !0, ww.inputState.compositionPendingChange = ww.observer.pendingRecords().length > 0, ww.inputState.compositionFirstChange = null, lw.chrome && lw.android ? ww.observer.flushSoon() : ww.inputState.compositionPendingChange ? Promise.resolve().then((() => ww.observer.flush())) : setTimeout((() => {
        ww.inputState.composing < 0 && ww.docView.hasComposition && ww.update([])
      }), 50))
    }, WF.contextmenu = ww => {
      ww.inputState.lastContextMenu = Date.now()
    }, gF.beforeinput = (ww, Pw) => {
      var Uw, Fw;
      if ("insertText" != Pw.inputType && "insertCompositionText" != Pw.inputType || (ww.inputState.insertingText = Pw.data, ww.inputState.insertingTextAt = Date.now()), "insertReplacementText" == Pw.inputType && ww.observer.editContext) {
        let Fw = null === (Uw = Pw.dataTransfer) || void 0 === Uw ? void 0 : Uw.getData("text/plain"),
          Dw = Pw.getTargetRanges();
        if (Fw && Dw.length) {
          let Pw = Dw[0],
            Uw = ww.posAtDOM(Pw.startContainer, Pw.startOffset),
            uw = ww.posAtDOM(Pw.endContainer, Pw.endOffset);
          return jF(ww, {
            from: Uw,
            to: uw,
            insert: ww.state.toText(Fw)
          }, null), !0
        }
      }
      let Dw;
      if (lw.chrome && lw.android && (Dw = eF.find((ww => ww.inputType == Pw.inputType))) && (ww.observer.delayAndroidKey(Dw.key, Dw.keyCode), "Backspace" == Dw.key || "Delete" == Dw.key)) {
        let Pw = (null === (Fw = window.visualViewport) || void 0 === Fw ? void 0 : Fw.height) || 0;
        setTimeout((() => {
          var Uw;
          ((null === (Uw = window.visualViewport) || void 0 === Uw ? void 0 : Uw.height) || 0) > Pw + 10 && ww.hasFocus && (ww.contentDOM.blur(), ww.focus())
        }), 100)
      }
      return lw.ios && "deleteContentForward" == Pw.inputType && ww.observer.flushSoon(), lw.safari && "insertText" == Pw.inputType && ww.inputState.composing >= 0 && setTimeout((() => WF.compositionend(ww, Pw)), 20), !1
    };
    const SF = new Set;
    const iF = ["pre-wrap", "normal", "pre-line", "break-spaces"];
    let kF = !1;

    function xF() {
      kF = !1
    }
    class GF {
      constructor(ww) {
        this.lineWrapping = ww, this.doc = Fw.N.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
      }
      heightForGap(ww, Pw) {
        let Uw = this.doc.lineAt(Pw).number - this.doc.lineAt(ww).number + 1;
        return this.lineWrapping && (Uw += Math.max(0, Math.ceil((Pw - ww - Uw * this.lineLength * .5) / this.lineLength))), this.lineHeight * Uw
      }
      heightForLine(ww) {
        if (!this.lineWrapping) return this.lineHeight;
        return (1 + Math.max(0, Math.ceil((ww - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight
      }
      setDoc(ww) {
        return this.doc = ww, this
      }
      mustRefreshForWrapping(ww) {
        return iF.indexOf(ww) > -1 != this.lineWrapping
      }
      mustRefreshForHeights(ww) {
        let Pw = !1;
        for (let Uw = 0; Uw < ww.length; Uw++) {
          let Fw = ww[Uw];
          Fw < 0 ? Uw++ : this.heightSamples[Math.floor(10 * Fw)] || (Pw = !0, this.heightSamples[Math.floor(10 * Fw)] = !0)
        }
        return Pw
      }
      refresh(ww, Pw, Uw, Fw, Dw, uw) {
        let jw = iF.indexOf(ww) > -1,
          pw = Math.abs(Pw - this.lineHeight) > .3 || this.lineWrapping != jw || Math.abs(Uw - this.charWidth) > .1;
        if (this.lineWrapping = jw, this.lineHeight = Pw, this.charWidth = Uw, this.textHeight = Fw, this.lineLength = Dw, pw) {
          this.heightSamples = {};
          for (let ww = 0; ww < uw.length; ww++) {
            let Pw = uw[ww];
            Pw < 0 ? ww++ : this.heightSamples[Math.floor(10 * Pw)] = !0
          }
        }
        return pw
      }
    }
    class vF {
      constructor(ww, Pw) {
        this.from = ww, this.heights = Pw, this.index = 0
      }
      get more() {
        return this.index < this.heights.length
      }
    }
    class CF {
      constructor(ww, Pw, Uw, Fw, Dw) {
        this.from = ww, this.length = Pw, this.top = Uw, this.height = Fw, this._content = Dw
      }
      get type() {
        return "number" == typeof this._content ? Bw.Text : Array.isArray(this._content) ? this._content : this._content.type
      }
      get to() {
        return this.from + this.length
      }
      get bottom() {
        return this.top + this.height
      }
      get widget() {
        return this._content instanceof iw ? this._content.widget : null
      }
      get widgetLineBreaks() {
        return "number" == typeof this._content ? this._content : 0
      }
      join(ww) {
        let Pw = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(ww._content) ? ww._content : [ww]);
        return new CF(this.from, this.length + ww.length, this.top, this.height + ww.height, Pw)
      }
    }
    var yF = function(ww) {
      return ww[ww.ByPos = 0] = "ByPos", ww[ww.ByHeight = 1] = "ByHeight", ww[ww.ByPosNoHeight = 2] = "ByPosNoHeight", ww
    }(yF || (yF = {}));
    const RF = .001;
    class OF {
      constructor(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.length = ww, this.height = Pw, this.flags = Uw
      }
      get outdated() {
        return (2 & this.flags) > 0
      }
      set outdated(ww) {
        this.flags = (ww ? 2 : 0) | -3 & this.flags
      }
      setHeight(ww) {
        this.height != ww && (Math.abs(this.height - ww) > RF && (kF = !0), this.height = ww)
      }
      replace(ww, Pw, Uw) {
        return OF.of(Uw)
      }
      decomposeLeft(ww, Pw) {
        Pw.push(this)
      }
      decomposeRight(ww, Pw) {
        Pw.push(this)
      }
      applyChanges(ww, Pw, Uw, Fw) {
        let Dw = this,
          uw = Uw.doc;
        for (let jw = Fw.length - 1; jw >= 0; jw--) {
          let {
            fromA: pw,
            toA: ow,
            fromB: Lw,
            toB: Kw
          } = Fw[jw], tw = Dw.lineAt(pw, yF.ByPosNoHeight, Uw.setDoc(Pw), 0, 0), ew = tw.to >= ow ? tw : Dw.lineAt(ow, yF.ByPosNoHeight, Uw, 0, 0);
          for (Kw += ew.to - ow, ow = ew.to; jw > 0 && tw.from <= Fw[jw - 1].toA;) pw = Fw[jw - 1].fromA, Lw = Fw[jw - 1].fromB, jw--, pw < tw.from && (tw = Dw.lineAt(pw, yF.ByPosNoHeight, Uw, 0, 0));
          Lw += tw.from - pw, pw = tw.from;
          let Qw = NF.build(Uw.setDoc(uw), ww, Lw, Kw);
          Dw = cF(Dw, Dw.replace(pw, ow, Qw))
        }
        return Dw.updateHeight(Uw, 0)
      }
      static empty() {
        return new VF(0, 0, 0)
      }
      static of (ww) {
        if (1 == ww.length) return ww[0];
        let Pw = 0,
          Uw = ww.length,
          Fw = 0,
          Dw = 0;
        for (;;)
          if (Pw == Uw)
            if (Fw > 2 * Dw) {
              let Dw = ww[Pw - 1];
              Dw.break ? ww.splice(--Pw, 1, Dw.left, null, Dw.right) : ww.splice(--Pw, 1, Dw.left, Dw.right), Uw += 1 + Dw.break, Fw -= Dw.size
            } else {
              if (!(Dw > 2 * Fw)) break;
              {
                let Pw = ww[Uw];
                Pw.break ? ww.splice(Uw, 1, Pw.left, null, Pw.right) : ww.splice(Uw, 1, Pw.left, Pw.right), Uw += 2 + Pw.break, Dw -= Pw.size
              }
            }
        else if (Fw < Dw) {
          let Uw = ww[Pw++];
          Uw && (Fw += Uw.size)
        } else {
          let Pw = ww[--Uw];
          Pw && (Dw += Pw.size)
        }
        let uw = 0;
        return null == ww[Pw - 1] ? (uw = 1, Pw--) : null == ww[Pw] && (uw = 1, Uw++), new IF(OF.of(ww.slice(0, Pw)), uw, OF.of(ww.slice(Uw)))
      }
    }

    function cF(ww, Pw) {
      return ww == Pw ? ww : (ww.constructor != Pw.constructor && (kF = !0), Pw)
    }
    OF.prototype.size = 1;
    const TF = zw.replace({});
    class JF extends OF {
      constructor(ww, Pw, Uw) {
        super(ww, Pw), this.deco = Uw, this.spaceAbove = 0
      }
      mainBlock(ww, Pw) {
        return new CF(Pw, this.length, ww + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0)
      }
      blockAt(ww, Pw, Uw, Fw) {
        return this.spaceAbove && ww < Uw + this.spaceAbove ? new CF(Fw, 0, Uw, this.spaceAbove, TF) : this.mainBlock(Uw, Fw)
      }
      lineAt(ww, Pw, Uw, Fw, Dw) {
        let uw = this.mainBlock(Fw, Dw);
        return this.spaceAbove ? this.blockAt(0, Uw, Fw, Dw).join(uw) : uw
      }
      forEachLine(ww, Pw, Uw, Fw, Dw, uw) {
        ww <= Dw + this.length && Pw >= Dw && uw(this.lineAt(0, yF.ByPos, Uw, Fw, Dw))
      }
      setMeasuredHeight(ww) {
        let Pw = ww.heights[ww.index++];
        Pw < 0 ? (this.spaceAbove = -Pw, Pw = ww.heights[ww.index++]) : this.spaceAbove = 0, this.setHeight(Pw)
      }
      updateHeight(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Uw = arguments.length > 3 ? arguments[3] : void 0;
        return Uw && Uw.from <= Pw && Uw.more && this.setMeasuredHeight(Uw), this.outdated = !1, this
      }
      toString() {
        return `block(${this.length})`
      }
    }
    class VF extends JF {
      constructor(ww, Pw, Uw) {
        super(ww, Pw, null), this.collapsed = 0, this.widgetHeight = 0, this.breaks = 0, this.spaceAbove = Uw
      }
      mainBlock(ww, Pw) {
        return new CF(Pw, this.length, ww + this.spaceAbove, this.height - this.spaceAbove, this.breaks)
      }
      replace(ww, Pw, Uw) {
        let Fw = Uw[0];
        return 1 == Uw.length && (Fw instanceof VF || Fw instanceof rF && 4 & Fw.flags) && Math.abs(this.length - Fw.length) < 10 ? (Fw instanceof rF ? Fw = new VF(Fw.length, this.height, this.spaceAbove) : Fw.height = this.height, this.outdated || (Fw.outdated = !1), Fw) : OF.of(Uw)
      }
      updateHeight(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Uw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Fw = arguments.length > 3 ? arguments[3] : void 0;
        return Fw && Fw.from <= Pw && Fw.more ? this.setMeasuredHeight(Fw) : (Uw || this.outdated) && (this.spaceAbove = 0, this.setHeight(Math.max(this.widgetHeight, ww.heightForLine(this.length - this.collapsed)) + this.breaks * ww.lineHeight)), this.outdated = !1, this
      }
      toString() {
        return `line(${this.length}${this.collapsed?-this.collapsed:""}${this.widgetHeight?":"+this.widgetHeight:""})`
      }
    }
    class rF extends OF {
      constructor(ww) {
        super(ww, 0)
      }
      heightMetrics(ww, Pw) {
        let Uw, Fw = ww.doc.lineAt(Pw).number,
          Dw = ww.doc.lineAt(Pw + this.length).number,
          uw = Dw - Fw + 1,
          jw = 0;
        if (ww.lineWrapping) {
          let Pw = Math.min(this.height, ww.lineHeight * uw);
          Uw = Pw / uw, this.length > uw + 1 && (jw = (this.height - Pw) / (this.length - uw - 1))
        } else Uw = this.height / uw;
        return {
          firstLine: Fw,
          lastLine: Dw,
          perLine: Uw,
          perChar: jw
        }
      }
      blockAt(ww, Pw, Uw, Fw) {
        let {
          firstLine: Dw,
          lastLine: uw,
          perLine: jw,
          perChar: pw
        } = this.heightMetrics(Pw, Fw);
        if (Pw.lineWrapping) {
          let Dw = Fw + (ww < Pw.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (ww - Uw) / this.height)) * this.length)),
            uw = Pw.doc.lineAt(Dw),
            ow = jw + uw.length * pw,
            Lw = Math.max(Uw, ww - ow / 2);
          return new CF(uw.from, uw.length, Lw, ow, 0)
        } {
          let Fw = Math.max(0, Math.min(uw - Dw, Math.floor((ww - Uw) / jw))),
            {
              from: pw,
              length: ow
            } = Pw.doc.line(Dw + Fw);
          return new CF(pw, ow, Uw + jw * Fw, jw, 0)
        }
      }
      lineAt(ww, Pw, Uw, Fw, Dw) {
        if (Pw == yF.ByHeight) return this.blockAt(ww, Uw, Fw, Dw);
        if (Pw == yF.ByPosNoHeight) {
          let {
            from: Pw,
            to: Fw
          } = Uw.doc.lineAt(ww);
          return new CF(Pw, Fw - Pw, 0, 0, 0)
        }
        let {
          firstLine: uw,
          perLine: jw,
          perChar: pw
        } = this.heightMetrics(Uw, Dw), ow = Uw.doc.lineAt(ww), Lw = jw + ow.length * pw, Kw = ow.number - uw, tw = Fw + jw * Kw + pw * (ow.from - Dw - Kw);
        return new CF(ow.from, ow.length, Math.max(Fw, Math.min(tw, Fw + this.height - Lw)), Lw, 0)
      }
      forEachLine(ww, Pw, Uw, Fw, Dw, uw) {
        ww = Math.max(ww, Dw), Pw = Math.min(Pw, Dw + this.length);
        let {
          firstLine: jw,
          perLine: pw,
          perChar: ow
        } = this.heightMetrics(Uw, Dw);
        for (let Lw = ww, Kw = Fw; Lw <= Pw;) {
          let Pw = Uw.doc.lineAt(Lw);
          if (Lw == ww) {
            let Uw = Pw.number - jw;
            Kw += pw * Uw + ow * (ww - Dw - Uw)
          }
          let Fw = pw + ow * Pw.length;
          uw(new CF(Pw.from, Pw.length, Kw, Fw, 0)), Kw += Fw, Lw = Pw.to + 1
        }
      }
      replace(ww, Pw, Uw) {
        let Fw = this.length - Pw;
        if (Fw > 0) {
          let ww = Uw[Uw.length - 1];
          ww instanceof rF ? Uw[Uw.length - 1] = new rF(ww.length + Fw) : Uw.push(null, new rF(Fw - 1))
        }
        if (ww > 0) {
          let Pw = Uw[0];
          Pw instanceof rF ? Uw[0] = new rF(ww + Pw.length) : Uw.unshift(new rF(ww - 1), null)
        }
        return OF.of(Uw)
      }
      decomposeLeft(ww, Pw) {
        Pw.push(new rF(ww - 1), null)
      }
      decomposeRight(ww, Pw) {
        Pw.push(null, new rF(this.length - ww - 1))
      }
      updateHeight(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Uw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Fw = arguments.length > 3 ? arguments[3] : void 0,
          Dw = Pw + this.length;
        if (Fw && Fw.from <= Pw + this.length && Fw.more) {
          let Uw = [],
            uw = Math.max(Pw, Fw.from),
            jw = -1;
          for (Fw.from > Pw && Uw.push(new rF(Fw.from - Pw - 1).updateHeight(ww, Pw)); uw <= Dw && Fw.more;) {
            let Pw = ww.doc.lineAt(uw).length;
            Uw.length && Uw.push(null);
            let Dw = Fw.heights[Fw.index++],
              pw = 0;
            Dw < 0 && (pw = -Dw, Dw = Fw.heights[Fw.index++]), -1 == jw ? jw = Dw : Math.abs(Dw - jw) >= RF && (jw = -2);
            let ow = new VF(Pw, Dw, pw);
            ow.outdated = !1, Uw.push(ow), uw += Pw + 1
          }
          uw <= Dw && Uw.push(null, new rF(Dw - uw).updateHeight(ww, uw));
          let pw = OF.of(Uw);
          return (jw < 0 || Math.abs(pw.height - this.height) >= RF || Math.abs(jw - this.heightMetrics(ww, Pw).perLine) >= RF) && (kF = !0), cF(this, pw)
        }
        return (Uw || this.outdated) && (this.setHeight(ww.heightForGap(Pw, Pw + this.length)), this.outdated = !1), this
      }
      toString() {
        return `gap(${this.length})`
      }
    }
    class IF extends OF {
      constructor(ww, Pw, Uw) {
        super(ww.length + Pw + Uw.length, ww.height + Uw.height, Pw | (ww.outdated || Uw.outdated ? 2 : 0)), this.left = ww, this.right = Uw, this.size = ww.size + Uw.size
      }
      get break() {
        return 1 & this.flags
      }
      blockAt(ww, Pw, Uw, Fw) {
        let Dw = Uw + this.left.height;
        return ww < Dw ? this.left.blockAt(ww, Pw, Uw, Fw) : this.right.blockAt(ww, Pw, Dw, Fw + this.left.length + this.break)
      }
      lineAt(ww, Pw, Uw, Fw, Dw) {
        let uw = Fw + this.left.height,
          jw = Dw + this.left.length + this.break,
          pw = Pw == yF.ByHeight ? ww < uw : ww < jw,
          ow = pw ? this.left.lineAt(ww, Pw, Uw, Fw, Dw) : this.right.lineAt(ww, Pw, Uw, uw, jw);
        if (this.break || (pw ? ow.to < jw : ow.from > jw)) return ow;
        let Lw = Pw == yF.ByPosNoHeight ? yF.ByPosNoHeight : yF.ByPos;
        return pw ? ow.join(this.right.lineAt(jw, Lw, Uw, uw, jw)) : this.left.lineAt(jw, Lw, Uw, Fw, Dw).join(ow)
      }
      forEachLine(ww, Pw, Uw, Fw, Dw, uw) {
        let jw = Fw + this.left.height,
          pw = Dw + this.left.length + this.break;
        if (this.break) ww < pw && this.left.forEachLine(ww, Pw, Uw, Fw, Dw, uw), Pw >= pw && this.right.forEachLine(ww, Pw, Uw, jw, pw, uw);
        else {
          let ow = this.lineAt(pw, yF.ByPos, Uw, Fw, Dw);
          ww < ow.from && this.left.forEachLine(ww, ow.from - 1, Uw, Fw, Dw, uw), ow.to >= ww && ow.from <= Pw && uw(ow), Pw > ow.to && this.right.forEachLine(ow.to + 1, Pw, Uw, jw, pw, uw)
        }
      }
      replace(ww, Pw, Uw) {
        let Fw = this.left.length + this.break;
        if (Pw < Fw) return this.balanced(this.left.replace(ww, Pw, Uw), this.right);
        if (ww > this.left.length) return this.balanced(this.left, this.right.replace(ww - Fw, Pw - Fw, Uw));
        let Dw = [];
        ww > 0 && this.decomposeLeft(ww, Dw);
        let uw = Dw.length;
        for (let jw of Uw) Dw.push(jw);
        if (ww > 0 && XF(Dw, uw - 1), Pw < this.length) {
          let ww = Dw.length;
          this.decomposeRight(Pw, Dw), XF(Dw, ww)
        }
        return OF.of(Dw)
      }
      decomposeLeft(ww, Pw) {
        let Uw = this.left.length;
        if (ww <= Uw) return this.left.decomposeLeft(ww, Pw);
        Pw.push(this.left), this.break && (Uw++, ww >= Uw && Pw.push(null)), ww > Uw && this.right.decomposeLeft(ww - Uw, Pw)
      }
      decomposeRight(ww, Pw) {
        let Uw = this.left.length,
          Fw = Uw + this.break;
        if (ww >= Fw) return this.right.decomposeRight(ww - Fw, Pw);
        ww < Uw && this.left.decomposeRight(ww, Pw), this.break && ww < Fw && Pw.push(null), Pw.push(this.right)
      }
      balanced(ww, Pw) {
        return ww.size > 2 * Pw.size || Pw.size > 2 * ww.size ? OF.of(this.break ? [ww, null, Pw] : [ww, Pw]) : (this.left = cF(this.left, ww), this.right = cF(this.right, Pw), this.setHeight(ww.height + Pw.height), this.outdated = ww.outdated || Pw.outdated, this.size = ww.size + Pw.size, this.length = ww.length + this.break+Pw.length, this)
      }
      updateHeight(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Uw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Fw = arguments.length > 3 ? arguments[3] : void 0,
          {
            left: Dw,
            right: uw
          } = this,
          jw = Pw + Dw.length + this.break,
          pw = null;
        return Fw && Fw.from <= Pw + Dw.length && Fw.more ? pw = Dw = Dw.updateHeight(ww, Pw, Uw, Fw) : Dw.updateHeight(ww, Pw, Uw), Fw && Fw.from <= jw + uw.length && Fw.more ? pw = uw = uw.updateHeight(ww, jw, Uw, Fw) : uw.updateHeight(ww, jw, Uw), pw ? this.balanced(Dw, uw) : (this.height = this.left.height + this.right.height, this.outdated = !1, this)
      }
      toString() {
        return this.left + (this.break ? " " : "-") + this.right
      }
    }

    function XF(ww, Pw) {
      let Uw, Fw;
      null == ww[Pw] && (Uw = ww[Pw - 1]) instanceof rF && (Fw = ww[Pw + 1]) instanceof rF && ww.splice(Pw - 1, 3, new rF(Uw.length + 1 + Fw.length))
    }
    class NF {
      constructor(ww, Pw) {
        this.pos = ww, this.oracle = Pw, this.nodes = [], this.lineStart = -1, this.lineEnd = -1, this.covering = null, this.writtenTo = ww
      }
      get isCovered() {
        return this.covering && this.nodes[this.nodes.length - 1] == this.covering
      }
      span(ww, Pw) {
        if (this.lineStart > -1) {
          let ww = Math.min(Pw, this.lineEnd),
            Uw = this.nodes[this.nodes.length - 1];
          Uw instanceof VF ? Uw.length += ww - this.pos : (ww > this.pos || !this.isCovered) && this.nodes.push(new VF(ww - this.pos, -1, 0)), this.writtenTo = ww, Pw > ww && (this.nodes.push(null), this.writtenTo++, this.lineStart = -1)
        }
        this.pos = Pw
      }
      point(ww, Pw, Uw) {
        if (ww < Pw || Uw.heightRelevant) {
          let Fw = Uw.widget ? Uw.widget.estimatedHeight : 0,
            Dw = Uw.widget ? Uw.widget.lineBreaks : 0;
          Fw < 0 && (Fw = this.oracle.lineHeight);
          let uw = Pw - ww;
          Uw.block ? this.sDw(new JF(uw, Fw, Uw)) : (uw || Dw || Fw >= 5) && this.addLineDeco(Fw, Dw, uw)
        } else Pw > ww && this.span(ww, Pw);
        this.lineEnd > -1 && this.lineEnd < this.pos && (this.lineEnd = this.oracle.doc.lineAt(this.pos).to)
      }
      enterLine() {
        if (this.lineStart > -1) return;
        let {
          from: ww,
          to: Pw
        } = this.oracle.doc.lineAt(this.pos);
        this.lineStart = ww, this.lineEnd = Pw, this.writtenTo < ww && ((this.writtenTo < ww - 1 || null == this.nodes[this.nodes.length - 1]) && this.nodes.push(this.blankContent(this.writtenTo, ww - 1)), this.nodes.push(null)), this.pos > ww && this.nodes.push(new VF(this.pos - ww, -1, 0)), this.writtenTo = this.pos
      }
      blankContent(ww, Pw) {
        let Uw = new rF(Pw - ww);
        return this.oracle.doc.lineAt(ww).to == Pw && (Uw.flags |= 4), Uw
      }
      ensureLine() {
        this.enterLine();
        let ww = this.nodes.length ? this.nodes[this.nodes.length - 1] : null;
        if (ww instanceof VF) return ww;
        let Pw = new VF(0, -1, 0);
        return this.nodes.push(Pw), Pw
      }
      sDw(ww) {
        this.enterLine();
        let Pw = ww.deco;
        Pw && Pw.startSide > 0 && !this.isCovered && this.ensureLine(), this.nodes.push(ww), this.writtenTo = this.pos = this.pos + ww.length, Pw && Pw.endSide > 0 && (this.covering = ww)
      }
      addLineDeco(ww, Pw, Uw) {
        let Fw = this.ensureLine();
        Fw.length += Uw, Fw.collapsed += Uw, Fw.widgetHeight = Math.max(Fw.widgetHeight, ww), Fw.breaks += Pw, this.writtenTo = this.pos = this.pos + Uw
      }
      finish(ww) {
        let Pw = 0 == this.nodes.length ? null : this.nodes[this.nodes.length - 1];
        !(this.lineStart > -1) || Pw instanceof VF || this.isCovered ? (this.writtenTo < this.pos || null == Pw) && this.nodes.push(this.blankContent(this.writtenTo, this.pos)) : this.nodes.push(new VF(0, -1, 0));
        let Uw = ww;
        for (let Fw of this.nodes) Fw instanceof VF && Fw.updateHeight(this.oracle, Uw), Uw += Fw ? Fw.length : 1;
        return this.nodes
      }
      static build(ww, Pw, Uw, Dw) {
        let uw = new NF(Uw, ww);
        return Fw.A.spans(Pw, Uw, Dw, uw, 0), uw.finish(Uw)
      }
    }
    class bF {
      constructor() {
        this.changes = []
      }
      compareRange() {}
      comparePoint(ww, Pw, Uw, Fw) {
        (ww < Pw || Uw && Uw.heightRelevant || Fw && Fw.heightRelevant) && xw(ww, Pw, this.changes, 5)
      }
    }

    function wD(ww, Pw) {
      let Uw = ww.getBoundingClientRect(),
        Fw = ww.ownerDocument,
        Dw = Fw.defaultView || window,
        uw = Math.max(0, Uw.left),
        jw = Math.min(Dw.innerWidth, Uw.right),
        pw = Math.max(0, Uw.top),
        ow = Math.min(Dw.innerHeight, Uw.bottom);
      for (let Lw = ww.parentNode; Lw && Lw != Fw.body;)
        if (1 == Lw.nodeType) {
          let Pw = Lw,
            Uw = window.getComputedStyle(Pw);
          if ((Pw.scrollHeight > Pw.clientHeight || Pw.scrollWidth > Pw.clientWidth) && "visible" != Uw.overflow) {
            let Uw = Pw.getBoundingClientRect();
            uw = Math.max(uw, Uw.left), jw = Math.min(jw, Uw.right), pw = Math.max(pw, Uw.top), ow = Math.min(Lw == ww.parentNode ? Dw.innerHeight : ow, Uw.bottom)
          }
          Lw = "absolute" == Uw.position || "fixed" == Uw.position ? Pw.offsetParent : Pw.parentNode
        } else {
          if (11 != Lw.nodeType) break;
          Lw = Lw.host
        } return {
        left: uw - Uw.left,
        right: Math.max(uw, jw) - Uw.left,
        top: pw - (Uw.top + Pw),
        bottom: Math.max(pw, ow) - (Uw.top + Pw)
      }
    }

    function PD(ww, Pw) {
      let Uw = ww.getBoundingClientRect();
      return {
        left: 0,
        right: Uw.right - Uw.left,
        top: Pw,
        bottom: Uw.bottom - (Uw.top + Pw)
      }
    }
    class UD {
      constructor(ww, Pw, Uw, Fw) {
        this.from = ww, this.to = Pw, this.size = Uw, this.displaySize = Fw
      }
      static same(ww, Pw) {
        if (ww.length != Pw.length) return !1;
        for (let Uw = 0; Uw < ww.length; Uw++) {
          let Fw = ww[Uw],
            Dw = Pw[Uw];
          if (Fw.from != Dw.from || Fw.to != Dw.to || Fw.size != Dw.size) return !1
        }
        return !0
      }
      draw(ww, Pw) {
        return zw.replace({
          widget: new FD(this.displaySize * (Pw ? ww.scaleY : ww.scaleX), Pw)
        }).range(this.from, this.to)
      }
    }
    class FD extends fw {
      constructor(ww, Pw) {
        super(), this.size = ww, this.vertical = Pw
      }
      eq(ww) {
        return ww.size == this.size && ww.vertical == this.vertical
      }
      toDOM() {
        let ww = document.createElement("div");
        return this.vertical ? ww.style.height = this.size + "px" : (ww.style.width = this.size + "px", ww.style.height = "2px", ww.style.display = "inline-block"), ww
      }
      get estimatedHeight() {
        return this.vertical ? this.size : -1
      }
    }
    class DD {
      constructor(ww, Pw) {
        this.view = ww, this.state = Pw, this.pixelViewport = {
          left: 0,
          right: window.innerWidth,
          top: 0,
          bottom: 0
        }, this.inView = !0, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scaleX = 1, this.scaleY = 1, this.scrollOffset = 0, this.scrolledToBottom = !1, this.scrollAnchorPos = 0, this.scrollAnchorHeight = -1, this.scaler = oD, this.scrollTarget = null, this.printing = !1, this.mustMeasureContent = !0, this.defaultTextDirection = KP.LTR, this.gUw = [], this.mustEnforceCursorAssoc = !1;
        let Uw = Pw.facet(wU).some((ww => "function" != typeof ww && "cm-lineWrapping" == ww.class));
        this.heightOracle = new GF(Uw), this.stateDeco = LD(Pw), this.heightMap = OF.empty().applyChanges(this.stateDeco, Fw.N.empty, this.heightOracle.setDoc(Pw.doc), [new KU(0, 0, 0, Pw.doc.length)]);
        for (let Fw = 0; Fw < 2 && (this.viewport = this.getViewport(0, null), this.updateForViewport()); Fw++);
        this.updateViewportLines(), this.lineGaps = this.ensureLineGaps([]), this.lineGapDeco = zw.set(this.lineGaps.map((ww => ww.draw(this, !1)))), this.scrollParent = ww.scrollDOM, this.computeVisibleRanges()
      }
      updateForViewport() {
        let ww = [this.viewport],
          {
            main: Pw
          } = this.state.selection;
        for (let Uw = 0; Uw <= 1; Uw++) {
          let Fw = Uw ? Pw.head : Pw.anchor;
          if (!ww.some((ww => {
              let {
                from: Pw,
                to: Uw
              } = ww;
              return Fw >= Pw && Fw <= Uw
            }))) {
            let {
              from: Pw,
              to: Uw
            } = this.lineBlockAt(Fw);
            ww.push(new uD(Pw, Uw))
          }
        }
        return this.viewports = ww.sort(((ww, Pw) => ww.from - Pw.from)), this.updateScaler()
      }
      updateScaler() {
        let ww = this.scaler;
        return this.scaler = this.heightMap.height <= 7e6 ? oD : new KD(this.heightOracle, this.heightMap, this.viewports), ww.eq(this.scaler) ? 0 : 2
      }
      updateViewportLines() {
        this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (ww => {
          this.viewportLines.push(tD(ww, this.scaler))
        }))
      }
      update(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.state = ww.state;
        let Uw = this.stateDeco;
        this.stateDeco = LD(this.state);
        let Dw = ww.changedRanges,
          uw = KU.extendWithRanges(Dw, function(ww, Pw, Uw) {
            let Dw = new bF;
            return Fw.A.compare(ww, Pw, Uw, Dw, 0), Dw.changes
          }(Uw, this.stateDeco, ww ? ww.changes : Fw.ChangeSet.empty(this.state.doc.length))),
          jw = this.heightMap.height,
          pw = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollOffset);
        xF(), this.heightMap = this.heightMap.applyChanges(this.stateDeco, ww.startState.doc, this.heightOracle.setDoc(this.state.doc), uw), (this.heightMap.height != jw || kF) && (ww.flags |= 2), pw ? (this.scrollAnchorPos = ww.changes.mapPos(pw.from, -1), this.scrollAnchorHeight = pw.top) : (this.scrollAnchorPos = -1, this.scrollAnchorHeight = jw);
        let ow = uw.length ? this.mapViewport(this.viewport, ww.changes) : this.viewport;
        (Pw && (Pw.range.head < ow.from || Pw.range.head > ow.to) || !this.viewportIsAppropriate(ow)) && (ow = this.getViewport(0, Pw));
        let Lw = ow.from != this.viewport.from || ow.to != this.viewport.to;
        this.viewport = ow, ww.flags |= this.updateForViewport(), (Lw || !ww.changes.empty || 2 & ww.flags) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps, ww.changes))), ww.flags |= this.computeVisibleRanges(ww.changes), Pw && (this.scrollTarget = Pw), !this.mustEnforceCursorAssoc && (ww.selectionSet || ww.focusChanged) && ww.view.lineWrapping && ww.state.selection.main.empty && ww.state.selection.main.assoc && !ww.state.facet(yP) && (this.mustEnforceCursorAssoc = !0)
      }
      measure() {
        let {
          view: ww
        } = this, Pw = ww.contentDOM, Uw = window.getComputedStyle(Pw), Dw = this.heightOracle, uw = Uw.whiteSpace;
        this.defaultTextDirection = "rtl" == Uw.direction ? KP.RTL : KP.LTR;
        let jw = this.heightOracle.mustRefreshForWrapping(uw) || "refresh" === this.mustMeasureContent,
          pw = Pw.getBoundingClientRect(),
          ow = jw || this.mustMeasureContent || this.contentDOMHeight != pw.height;
        this.contentDOMHeight = pw.height, this.mustMeasureContent = !1;
        let Lw = 0,
          Kw = 0;
        if (pw.width && pw.height) {
          let {
            scaleX: ww,
            scaleY: Uw
          } = Nw(Pw, pw);
          (ww > .005 && Math.abs(this.scaleX - ww) > .005 || Uw > .005 && Math.abs(this.scaleY - Uw) > .005) && (this.scaleX = ww, this.scaleY = Uw, Lw |= 16, jw = ow = !0)
        }
        let tw = (parseInt(Uw.paddingTop) || 0) * this.scaleY,
          ew = (parseInt(Uw.paddingBottom) || 0) * this.scaleY;
        this.paddingTop == tw && this.paddingBottom == ew || (this.paddingTop = tw, this.paddingBottom = ew, Lw |= 18), this.editorWidth != ww.scrollDOM.clientWidth && (Dw.lineWrapping && (ow = !0), this.editorWidth = ww.scrollDOM.clientWidth, Lw |= 16);
        let Qw = bw(this.view.contentDOM, !1).y;
        Qw != this.scrollParent && (this.scrollParent = Qw, this.scrollAnchorHeight = -1, this.scrollOffset = 0);
        let hw = this.getScrollOffset();
        this.scrollOffset != hw && (this.scrollAnchorHeight = -1, this.scrollOffset = hw), this.scrolledToBottom = jP(this.scrollParent || ww.win);
        let Ew = (this.printing ? PD : wD)(Pw, this.paddingTop),
          Zw = Ew.top - this.pixelViewport.top,
          gw = Ew.bottom - this.pixelViewport.bottom;
        this.pixelViewport = Ew;
        let Ww = this.pixelViewport.bottom > this.pixelViewport.top && this.pixelViewport.right > this.pixelViewport.left;
        if (Ww != this.inView && (this.inView = Ww, Ww && (ow = !0)), !this.inView && !this.scrollTarget && ! function(ww) {
            let Pw = ww.getBoundingClientRect(),
              Uw = ww.ownerDocument.defaultView || window;
            return Pw.left < Uw.innerWidth && Pw.right > 0 && Pw.top < Uw.innerHeight && Pw.bottom > 0
          }(ww.dom)) return 0;
        let nw = pw.width;
        if (this.contentDOMWidth == nw && this.editorHeight == ww.scrollDOM.clientHeight || (this.contentDOMWidth = pw.width, this.editorHeight = ww.scrollDOM.clientHeight, Lw |= 16), ow) {
          let Pw = ww.docView.measureVisibleLineHeights(this.viewport);
          if (Dw.mustRefreshForHeights(Pw) && (jw = !0), jw || Dw.lineWrapping && Math.abs(nw - this.contentDOMWidth) > Dw.charWidth) {
            let {
              lineHeight: Uw,
              charWidth: Fw,
              textHeight: pw
            } = ww.docView.measureTextSize();
            jw = Uw > 0 && Dw.refresh(uw, Uw, Fw, pw, Math.max(5, nw / Fw), Pw), jw && (ww.docView.minWidth = 0, Lw |= 16)
          }
          Zw > 0 && gw > 0 ? Kw = Math.max(Zw, gw) : Zw < 0 && gw < 0 && (Kw = Math.min(Zw, gw)), xF();
          for (let Uw of this.viewports) {
            let uw = Uw.from == this.viewport.from ? Pw : ww.docView.measureVisibleLineHeights(Uw);
            this.heightMap = (jw ? OF.empty().applyChanges(this.stateDeco, Fw.N.empty, this.heightOracle, [new KU(0, 0, 0, ww.state.doc.length)]) : this.heightMap).updateHeight(Dw, 0, jw, new vF(Uw.from, uw))
          }
          kF && (Lw |= 2)
        }
        let sw = !this.viewportIsAppropriate(this.viewport, Kw) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
        return sw && (2 & Lw && (Lw |= this.updateScaler()), this.viewport = this.getViewport(Kw, this.scrollTarget), Lw |= this.updateForViewport()), (2 & Lw || sw) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(jw ? [] : this.lineGaps, ww)), Lw |= this.computeVisibleRanges(), this.mustEnforceCursorAssoc && (this.mustEnforceCursorAssoc = !1, ww.docView.enforceCursorAssoc()), Lw
      }
      get visibleTop() {
        return this.scaler.fromDOM(this.pixelViewport.top)
      }
      get visibleBottom() {
        return this.scaler.fromDOM(this.pixelViewport.bottom)
      }
      getViewport(ww, Pw) {
        let Uw = .5 - Math.max(-.5, Math.min(.5, ww / 1e3 / 2)),
          Fw = this.heightMap,
          Dw = this.heightOracle,
          {
            visibleTop: uw,
            visibleBottom: jw
          } = this,
          pw = new uD(Fw.lineAt(uw - 1e3 * Uw, yF.ByHeight, Dw, 0, 0).from, Fw.lineAt(jw + 1e3 * (1 - Uw), yF.ByHeight, Dw, 0, 0).to);
        if (Pw) {
          let {
            head: ww
          } = Pw.range;
          if (ww < pw.from || ww > pw.to) {
            let Uw, uw = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top),
              jw = Fw.lineAt(ww, yF.ByPos, Dw, 0, 0);
            Uw = "center" == Pw.y ? (jw.top + jw.bottom) / 2 - uw / 2 : "start" == Pw.y || "nearest" == Pw.y && ww < pw.from ? jw.top : jw.bottom - uw, pw = new uD(Fw.lineAt(Uw - 500, yF.ByHeight, Dw, 0, 0).from, Fw.lineAt(Uw + uw + 500, yF.ByHeight, Dw, 0, 0).to)
          }
        }
        return pw
      }
      mapViewport(ww, Pw) {
        let Uw = Pw.mapPos(ww.from, -1),
          Fw = Pw.mapPos(ww.to, 1);
        return new uD(this.heightMap.lineAt(Uw, yF.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(Fw, yF.ByPos, this.heightOracle, 0, 0).to)
      }
      viewportIsAppropriate(ww) {
        let {
          from: Pw,
          to: Uw
        } = ww, Fw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!this.inView) return !0;
        let {
          top: Dw
        } = this.heightMap.lineAt(Pw, yF.ByPos, this.heightOracle, 0, 0), {
          bottom: uw
        } = this.heightMap.lineAt(Uw, yF.ByPos, this.heightOracle, 0, 0), {
          visibleTop: jw,
          visibleBottom: pw
        } = this;
        return (0 == Pw || Dw <= jw - Math.max(10, Math.min(-Fw, 250))) && (Uw == this.state.doc.length || uw >= pw + Math.max(10, Math.min(Fw, 250))) && Dw > jw - 2e3 && uw < pw + 2e3
      }
      mapLineGaps(ww, Pw) {
        if (!ww.length || Pw.empty) return ww;
        let Uw = [];
        for (let Fw of ww) Pw.touchesRange(Fw.from, Fw.to) || Uw.push(new UD(Pw.mapPos(Fw.from), Pw.mapPos(Fw.to), Fw.size, Fw.displaySize));
        return Uw
      }
      ensureLineGaps(ww, Pw) {
        let Uw = this.heightOracle.lineWrapping,
          Dw = Uw ? 1e4 : 2e3,
          uw = Dw >> 1,
          jw = Dw << 1;
        if (this.defaultTextDirection != KP.LTR && !Uw) return [];
        let pw = [],
          ow = (Dw, jw, Lw, Kw) => {
            if (jw - Dw < uw) return;
            let tw = this.state.selection.main,
              ew = [tw.from];
            tw.empty || ew.push(tw.to);
            for (let ww of ew)
              if (ww > Dw && ww < jw) return ow(Dw, ww - 10, Lw, Kw), void ow(ww + 10, jw, Lw, Kw);
            let Qw = function(ww, Pw) {
              for (let Uw of ww)
                if (Pw(Uw)) return Uw;
              return
            }(ww, (ww => ww.from >= Lw.from && ww.to <= Lw.to && Math.abs(ww.from - Dw) < uw && Math.abs(ww.to - jw) < uw && !ew.some((Pw => ww.from < Pw && ww.to > Pw))));
            if (!Qw) {
              if (jw < Lw.to && Pw && Uw && Pw.gUw.some((ww => ww.from <= jw && ww.to >= jw))) {
                let ww = Pw.moveToLineBoundary(Fw.j.cursor(jw), !1, !0).head;
                ww > Dw && (jw = ww)
              }
              let ww = this.gapSize(Lw, Dw, jw, Kw);
              Qw = new UD(Dw, jw, ww, Uw || ww < 2e6 ? ww : 2e6)
            }
            pw.push(Qw)
          },
          Lw = Pw => {
            if (Pw.length < jw || Pw.type != Bw.Text) return;
            let uw = function(ww, Pw, Uw) {
              let Dw = [],
                uw = ww,
                jw = 0;
              Fw.A.spans(Uw, ww, Pw, {
                span() {},
                point(ww, Pw) {
                  ww > uw && (Dw.push({
                    from: uw,
                    to: ww
                  }), jw += ww - uw), uw = Pw
                }
              }, 20), uw < Pw && (Dw.push({
                from: uw,
                to: Pw
              }), jw += Pw - uw);
              return {
                total: jw,
                Le: Dw
              }
            }(Pw.from, Pw.to, this.stateDeco);
            if (uw.total < jw) return;
            let pw, Lw, Kw = this.scrollTarget ? this.scrollTarget.range.head : null;
            if (Uw) {
              let ww, Uw, Fw = Dw / this.heightOracle.lineLength * this.heightOracle.lineHeight;
              if (null != Kw) {
                let Dw = pD(uw, Kw),
                  jw = ((this.visibleBottom - this.visibleTop) / 2 + Fw) / Pw.height;
                ww = Dw - jw, Uw = Dw + jw
              } else ww = (this.visibleTop - Pw.top - Fw) / Pw.height, Uw = (this.visibleBottom - Pw.top + Fw) / Pw.height;
              pw = jD(uw, ww), Lw = jD(uw, Uw)
            } else {
              let Uw = uw.total * this.heightOracle.charWidth,
                Fw = Dw * this.heightOracle.charWidth,
                jw = 0;
              if (Uw > 2e6)
                for (let Dw of ww) Dw.from >= Pw.from && Dw.from < Pw.to && Dw.size != Dw.displaySize && Dw.from * this.heightOracle.charWidth + jw < this.pixelViewport.left && (jw = Dw.size - Dw.displaySize);
              let ow, tw, ew = this.pixelViewport.left + jw,
                Qw = this.pixelViewport.right + jw;
              if (null != Kw) {
                let ww = pD(uw, Kw),
                  Pw = ((Qw - ew) / 2 + Fw) / Uw;
                ow = ww - Pw, tw = ww + Pw
              } else ow = (ew - Fw) / Uw, tw = (Qw + Fw) / Uw;
              pw = jD(uw, ow), Lw = jD(uw, tw)
            }
            pw > Pw.from && ow(Pw.from, pw, Pw, uw), Lw < Pw.to && ow(Lw, Pw.to, Pw, uw)
          };
        for (let Fw of this.viewportLines) Array.isArray(Fw.type) ? Fw.type.forEach(Lw) : Lw(Fw);
        return pw
      }
      gapSize(ww, Pw, Uw, Fw) {
        let Dw = pD(Fw, Uw) - pD(Fw, Pw);
        return this.heightOracle.lineWrapping ? ww.height * Dw : Fw.total * this.heightOracle.charWidth * Dw
      }
      updateLineGaps(ww) {
        UD.same(ww, this.lineGaps) || (this.lineGaps = ww, this.lineGapDeco = zw.set(ww.map((ww => ww.draw(this, this.heightOracle.lineWrapping)))))
      }
      computeVisibleRanges(ww) {
        let Pw = this.stateDeco;
        this.lineGaps.length && (Pw = Pw.concat(this.lineGapDeco));
        let Uw = [];
        Fw.A.spans(Pw, this.viewport.from, this.viewport.to, {
          span(ww, Pw) {
            Uw.push({
              from: ww,
              to: Pw
            })
          },
          point() {}
        }, 20);
        let Dw = 0;
        if (Uw.length != this.gUw.length) Dw = 12;
        else
          for (let Fw = 0; Fw < Uw.length && !(8 & Dw); Fw++) {
            let Pw = this.gUw[Fw],
              uw = Uw[Fw];
            Pw.from == uw.from && Pw.to == uw.to || (Dw |= 4, ww && ww.mapPos(Pw.from, -1) == uw.from && ww.mapPos(Pw.to, 1) == uw.to || (Dw |= 8))
          }
        return this.gUw = Uw, Dw
      }
      lineBlockAt(ww) {
        return ww >= this.viewport.from && ww <= this.viewport.to && this.viewportLines.find((Pw => Pw.from <= ww && Pw.to >= ww)) || tD(this.heightMap.lineAt(ww, yF.ByPos, this.heightOracle, 0, 0), this.scaler)
      }
      lineBlockAtHeight(ww) {
        return ww >= this.viewportLines[0].top && ww <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((Pw => Pw.top <= ww && Pw.bottom >= ww)) || tD(this.heightMap.lineAt(this.scaler.fromDOM(ww), yF.ByHeight, this.heightOracle, 0, 0), this.scaler)
      }
      getScrollOffset() {
        return (this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top) * this.scaleY
      }
      scrollAnchorAt(ww) {
        let Pw = this.lineBlockAtHeight(ww + 8);
        return Pw.from >= this.viewport.from || this.viewportLines[0].top - ww > 200 ? Pw : this.viewportLines[0]
      }
      elementAtHeight(ww) {
        return tD(this.heightMap.blockAt(this.scaler.fromDOM(ww), this.heightOracle, 0, 0), this.scaler)
      }
      get docHeight() {
        return this.scaler.toDOM(this.heightMap.height)
      }
      get contentHeight() {
        return this.docHeight + this.paddingTop + this.paddingBottom
      }
    }
    class uD {
      constructor(ww, Pw) {
        this.from = ww, this.to = Pw
      }
    }

    function jD(ww, Pw) {
      let {
        total: Uw,
        Le: Fw
      } = ww;
      if (Pw <= 0) return Fw[0].from;
      if (Pw >= 1) return Fw[Fw.length - 1].to;
      let Dw = Math.floor(Uw * Pw);
      for (let uw = 0;; uw++) {
        let {
          from: ww,
          to: Pw
        } = Fw[uw], Uw = Pw - ww;
        if (Dw <= Uw) return ww + Dw;
        Dw -= Uw
      }
    }

    function pD(ww, Pw) {
      let Uw = 0;
      for (let {
          from: Fw,
          to: Dw
        }
        of ww.Le) {
        if (Pw <= Dw) {
          Uw += Pw - Fw;
          break
        }
        Uw += Dw - Fw
      }
      return Uw / ww.total
    }
    const oD = {
      toDOM: ww => ww,
      fromDOM: ww => ww,
      scale: 1,
      eq(ww) {
        return ww == this
      }
    };

    function LD(ww) {
      let Pw = ww.facet(PU).filter((ww => "function" != typeof ww)),
        Uw = ww.facet(FU).filter((ww => "function" != typeof ww));
      return Uw.length && Pw.push(Fw.A.join(Uw)), Pw
    }
    class KD {
      constructor(ww, Pw, Uw) {
        let Fw = 0,
          Dw = 0,
          uw = 0;
        this.viewports = Uw.map((Uw => {
          let {
            from: Dw,
            to: uw
          } = Uw, jw = Pw.lineAt(Dw, yF.ByPos, ww, 0, 0).top, pw = Pw.lineAt(uw, yF.ByPos, ww, 0, 0).bottom;
          return Fw += pw - jw, {
            from: Dw,
            to: uw,
            top: jw,
            bottom: pw,
            domTop: 0,
            domBottom: 0
          }
        })), this.scale = (7e6 - Fw) / (Pw.height - Fw);
        for (let jw of this.viewports) jw.domTop = uw + (jw.top - Dw) * this.scale, uw = jw.domBottom = jw.domTop + (jw.bottom - jw.top), Dw = jw.bottom
      }
      toDOM(ww) {
        for (let Pw = 0, Uw = 0, Fw = 0;; Pw++) {
          let Dw = Pw < this.viewports.length ? this.viewports[Pw] : null;
          if (!Dw || ww < Dw.top) return Fw + (ww - Uw) * this.scale;
          if (ww <= Dw.bottom) return Dw.domTop + (ww - Dw.top);
          Uw = Dw.bottom, Fw = Dw.domBottom
        }
      }
      fromDOM(ww) {
        for (let Pw = 0, Uw = 0, Fw = 0;; Pw++) {
          let Dw = Pw < this.viewports.length ? this.viewports[Pw] : null;
          if (!Dw || ww < Dw.domTop) return Uw + (ww - Fw) / this.scale;
          if (ww <= Dw.domBottom) return Dw.top + (ww - Dw.domTop);
          Uw = Dw.bottom, Fw = Dw.domBottom
        }
      }
      eq(ww) {
        return ww instanceof KD && (this.scale == ww.scale && this.viewports.length == ww.viewports.length && this.viewports.every(((Pw, Uw) => Pw.from == ww.viewports[Uw].from && Pw.to == ww.viewports[Uw].to)))
      }
    }

    function tD(ww, Pw) {
      if (1 == Pw.scale) return ww;
      let Uw = Pw.toDOM(ww.top),
        Fw = Pw.toDOM(ww.bottom);
      return new CF(ww.from, ww.length, Uw, Fw - Uw, Array.isArray(ww._content) ? ww._content.map((ww => tD(ww, Pw))) : ww._content)
    }
    const eD = Fw.p.define({
        combine: ww => ww.join(" ")
      }),
      QD = Fw.p.define({
        combine: ww => ww.indexOf(!0) > -1
      }),
      hD = Dw.c.newName(),
      ED = Dw.c.newName(),
      ZD = Dw.c.newName(),
      gD = {
        "&light": "." + ED,
        "&dark": "." + ZD
      };

    function WD(ww, Pw, Uw) {
      return new Dw.c(Pw, {
        finish: Pw => /&/.test(Pw) ? Pw.replace(/&\w*/, (Pw => {
          if ("&" == Pw) return ww;
          if (!Uw || !Uw[Pw]) throw new RangeError(`Unsupported selector: ${Pw}`);
          return Uw[Pw]
        })) : ww + " " + Pw
      })
    }
    const nD = WD("." + hD, {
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
      }, gD),
      sD = {
        childList: !0,
        characterData: !0,
        subtree: !0,
        attributes: !0,
        characterDataOldValue: !0
      },
      aD = lw.ie && lw.ie_version <= 11;
    class AD {
      constructor(ww) {
        this.view = ww, this.active = !1, this.editContext = null, this.selectionRange = new wP, this.selectionChanged = !1, this.delayedFlush = -1, this.resizeTimeout = -1, this.queue = [], this.delayedAndroidKey = null, this.flushingAndroidKey = -1, this.lastChange = 0, this.scrollTargets = [], this.intersection = null, this.resizeScroll = null, this.intersecting = !1, this.gapIntersection = null, this.gaps = [], this.printQuery = null, this.parentCheck = -1, this.dom = ww.contentDOM, this.observer = new MutationObserver((Pw => {
          for (let ww of Pw) this.queue.push(ww);
          (lw.ie && lw.ie_version <= 11 || lw.ios && ww.composing) && Pw.some((ww => "childList" == ww.type && ww.removedNodes.length || "characterData" == ww.type && ww.oldValue.length > ww.target.nodeValue.length)) ? this.flushSoon() : this.flush()
        })), !window.EditContext || !lw.android || !1 === ww.constructor.EDIT_CONTEXT || lw.chrome && lw.chrome_version < 126 || (this.editContext = new HD(ww), ww.state.facet(VP) && (ww.contentDOM.editContext = this.editContext.editContext)), aD && (this.onCharData = ww => {
          this.queue.push({
            target: ww.target,
            type: "characterData",
            oldValue: ww.prevValue
          }), this.flushSoon()
        }), this.onSelectionChange = this.onSelectionChange.bind(this), this.zW = this.zW.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), window.matchMedia && (this.printQuery = window.matchMedia("print")), "function" == typeof ResizeObserver && (this.resizeScroll = new ResizeObserver((() => {
          var ww;
          (null === (ww = this.view.docView) || void 0 === ww ? void 0 : ww.lastUpdate) < Date.now() - 75 && this.zW()
        })), this.resizeScroll.observe(ww.scrollDOM)), this.addWindowListeners(this.win = ww.win), this.start(), "function" == typeof IntersectionObserver && (this.intersection = new IntersectionObserver((ww => {
          this.parentCheck < 0 && (this.parentCheck = setTimeout(this.listenForScroll.bind(this), 1e3)), ww.length > 0 && ww[ww.length - 1].intersectionRatio > 0 != this.intersecting && (this.intersecting = !this.intersecting, this.intersecting != this.view.inView && this.onScrollChanged(document.createEvent("Event")))
        }), {
          threshold: [0, .001]
        }), this.intersection.observe(this.dom), this.gapIntersection = new IntersectionObserver((ww => {
          ww.length > 0 && ww[ww.length - 1].intersectionRatio > 0 && this.onScrollChanged(document.createEvent("Event"))
        }), {})), this.listenForScroll(), this.readSelectionRange()
      }
      onScrollChanged(ww) {
        this.view.inputState.runHandlers("scroll", ww), this.intersecting && this.view.measure()
      }
      onScroll(ww) {
        this.intersecting && this.flush(!1), this.editContext && this.view.requestMeasure(this.editContext.measureReq), this.onScrollChanged(ww)
      }
      zW() {
        this.resizeTimeout < 0 && (this.resizeTimeout = setTimeout((() => {
          this.resizeTimeout = -1, this.view.requestMeasure()
        }), 50))
      }
      onPrint(ww) {
        ("change" != ww.type && ww.type || ww.matches) && (this.view.viewState.printing = !0, this.view.measure(), setTimeout((() => {
          this.view.viewState.printing = !1, this.view.requestMeasure()
        }), 500))
      }
      updateGaps(ww) {
        if (this.gapIntersection && (ww.length != this.gaps.length || this.gaps.some(((Pw, Uw) => Pw != ww[Uw])))) {
          this.gapIntersection.disconnect();
          for (let Pw of ww) this.gapIntersection.observe(Pw);
          this.gaps = ww
        }
      }
      onSelectionChange(ww) {
        let Pw = this.selectionChanged;
        if (!this.readSelectionRange() || this.delayedAndroidKey) return;
        let {
          view: Uw
        } = this, Fw = this.selectionRange;
        if (Uw.state.facet(VP) ? Uw.root.activeElement != this.dom : !yw(this.dom, Fw)) return;
        let Dw = Fw.anchorNode && Uw.docView.tile.nearest(Fw.anchorNode);
        Dw && Dw.isWidget() && Dw.widget.ignoreEvent(ww) ? Pw || (this.selectionChanged = !1) : (lw.ie && lw.ie_version <= 11 || lw.android && lw.chrome) && !Uw.state.selection.main.empty && Fw.focusNode && Ow(Fw.focusNode, Fw.focusOffset, Fw.anchorNode, Fw.anchorOffset) ? this.flushSoon() : this.flush(!1)
      }
      readSelectionRange() {
        let {
          view: ww
        } = this, Pw = vw(ww.root);
        if (!Pw) return !1;
        let Uw = lw.safari && 11 == ww.root.nodeType && ww.root.activeElement == this.dom && function(ww, Pw) {
          if (Pw.getComposedRanges) {
            let Uw = Pw.getComposedRanges(ww.root)[0];
            if (Uw) return dD(ww, Uw)
          }
          let Uw = null;

          function Fw(ww) {
            ww.preventDefault(), ww.stopImmediatePropagation(), Uw = ww.getTargetRanges()[0]
          }
          return ww.contentDOM.addEventListener("beforeinput", Fw, !0), ww.dom.ownerDocument.execCommand("indent"), ww.contentDOM.removeEventListener("beforeinput", Fw, !0), Uw ? dD(ww, Uw) : null
        }(this.view, Pw) || Pw;
        if (!Uw || this.selectionRange.eq(Uw)) return !1;
        let Fw = yw(this.dom, Uw);
        return Fw && !this.selectionChanged && ww.inputState.lastFocusTime > Date.now() - 200 && ww.inputState.lastTouchTime < Date.now() - 300 && function(ww, Pw) {
          let Uw = Pw.focusNode,
            Fw = Pw.focusOffset;
          if (!Uw || Pw.anchorNode != Uw || Pw.anchorOffset != Fw) return !1;
          for (Fw = Math.min(Fw, rw(Uw));;)
            if (Fw) {
              if (1 != Uw.nodeType) return !1;
              let ww = Uw.childNodes[Fw - 1];
              "false" == ww.contentEditable ? Fw-- : (Uw = ww, Fw = rw(Uw))
            } else {
              if (Uw == ww) return !0;
              Fw = Tw(Uw), Uw = Uw.parentNode
            }
        }(this.dom, Uw) ? (this.view.inputState.lastFocusTime = 0, ww.docView.updateSelection(), !1) : (this.selectionRange.setRange(Uw), Fw && (this.selectionChanged = !0), !0)
      }
      setSelectionRange(ww, Pw) {
        this.selectionRange.set(ww.node, ww.offset, Pw.node, Pw.offset), this.selectionChanged = !1
      }
      clearSelectionRange() {
        this.selectionRange.set(null, 0, null, 0)
      }
      listenForScroll() {
        this.parentCheck = -1;
        let ww = 0,
          Pw = null;
        for (let Uw = this.dom; Uw;)
          if (1 == Uw.nodeType) !Pw && ww < this.scrollTargets.length && this.scrollTargets[ww] == Uw ? ww++ : Pw || (Pw = this.scrollTargets.slice(0, ww)), Pw && Pw.push(Uw), Uw = Uw.assignedSlot || Uw.parentNode;
          else {
            if (11 != Uw.nodeType) break;
            Uw = Uw.host
          } if (ww < this.scrollTargets.length && !Pw && (Pw = this.scrollTargets.slice(0, ww)), Pw) {
          for (let ww of this.scrollTargets) ww.removeEventListener("scroll", this.onScroll);
          for (let ww of this.scrollTargets = Pw) ww.addEventListener("scroll", this.onScroll)
        }
      }
      ignore(ww) {
        if (!this.active) return ww();
        try {
          return this.stop(), ww()
        } finally {
          this.start(), this.clear()
        }
      }
      start() {
        this.active || (this.observer.observe(this.dom, sD), aD && this.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.active = !0)
      }
      stop() {
        this.active && (this.active = !1, this.observer.disconnect(), aD && this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData))
      }
      clear() {
        this.processRecords(), this.queue.length = 0, this.selectionChanged = !1
      }
      delayAndroidKey(ww, Pw) {
        var Uw;
        if (!this.delayedAndroidKey) {
          let ww = () => {
            let ww = this.delayedAndroidKey;
            if (ww) {
              this.clearDelayedAndroidKey(), this.view.inputState.lastKeyCode = ww.keyCode, this.view.inputState.lastKeyTime = Date.now(), !this.flush() && ww.force && uP(this.dom, ww.key, ww.keyCode)
            }
          };
          this.flushingAndroidKey = this.view.win.requestAnimationFrame(ww)
        }
        this.delayedAndroidKey && "Enter" != ww || (this.delayedAndroidKey = {
          key: ww,
          keyCode: Pw,
          force: this.lastChange < Date.now() - 50 || !!(null === (Uw = this.delayedAndroidKey) || void 0 === Uw ? void 0 : Uw.force)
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
        for (let ww of this.observer.takeRecords()) this.queue.push(ww);
        return this.queue
      }
      processRecords() {
        let ww = this.pendingRecords();
        ww.length && (this.queue = []);
        let Pw = -1,
          Uw = -1,
          Fw = !1;
        for (let Dw of ww) {
          let ww = this.readMutation(Dw);
          ww && (ww.typeOver && (Fw = !0), -1 == Pw ? ({
            from: Pw,
            to: Uw
          } = ww) : (Pw = Math.min(ww.from, Pw), Uw = Math.max(ww.to, Uw)))
        }
        return {
          from: Pw,
          to: Uw,
          typeOver: Fw
        }
      }
      readChange() {
        let {
          from: ww,
          to: Pw,
          typeOver: Uw
        } = this.processRecords(), Fw = this.selectionChanged && yw(this.dom, this.selectionRange);
        if (ww < 0 && !Fw) return null;
        ww > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1;
        let Dw = new FF(this.view, ww, Pw, Uw);
        return this.view.docView.domChanged = {
          newSel: Dw.newSel ? Dw.newSel.main : null
        }, Dw
      }
      flush() {
        let ww = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.delayedFlush >= 0 || this.delayedAndroidKey) return !1;
        ww && this.readSelectionRange();
        let Pw = this.readChange();
        if (!Pw) return this.view.requestMeasure(), !1;
        let Uw = this.view.state,
          Fw = uF(this.view, Pw);
        return this.view.state == Uw && (Pw.domChanged || Pw.newSel && !oF(this.view.state.selection, Pw.newSel.main)) && this.view.update([]), Fw
      }
      readMutation(ww) {
        let Pw = this.view.docView.tile.nearest(ww.target);
        if (!Pw || Pw.isWidget()) return null;
        if (Pw.markDirty("attributes" == ww.type), "childList" == ww.type) {
          let Uw = lD(Pw, ww.previousSibling || ww.target.previousSibling, -1),
            Fw = lD(Pw, ww.nextSibling || ww.target.nextSibling, 1);
          return {
            from: Uw ? Pw.posAfter(Uw) : Pw.posAtStart,
            to: Fw ? Pw.posBefore(Fw) : Pw.posAtEnd,
            typeOver: !1
          }
        }
        return "characterData" == ww.type ? {
          from: Pw.posAtStart,
          to: Pw.posAtEnd,
          typeOver: ww.target.nodeValue == ww.oldValue
        } : null
      }
      setWindow(ww) {
        ww != this.win && (this.removeWindowListeners(this.win), this.win = ww, this.addWindowListeners(this.win))
      }
      addWindowListeners(ww) {
        ww.addEventListener("resize", this.zW), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : ww.addEventListener("beforeprint", this.onPrint), ww.addEventListener("scroll", this.onScroll), ww.document.addEventListener("selectionchange", this.onSelectionChange)
      }
      removeWindowListeners(ww) {
        ww.removeEventListener("scroll", this.onScroll), ww.removeEventListener("resize", this.zW), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : ww.removeEventListener("beforeprint", this.onPrint), ww.document.removeEventListener("selectionchange", this.onSelectionChange)
      }
      update(ww) {
        this.editContext && (this.editContext.update(ww), ww.startState.facet(VP) != ww.state.facet(VP) && (ww.view.contentDOM.editContext = ww.state.facet(VP) ? this.editContext.editContext : null))
      }
      destroy() {
        var ww, Pw, Uw;
        this.stop(), null === (ww = this.intersection) || void 0 === ww || ww.disconnect(), null === (Pw = this.gapIntersection) || void 0 === Pw || Pw.disconnect(), null === (Uw = this.resizeScroll) || void 0 === Uw || Uw.disconnect();
        for (let Fw of this.scrollTargets) Fw.removeEventListener("scroll", this.onScroll);
        this.removeWindowListeners(this.win), clearTimeout(this.parentCheck), clearTimeout(this.resizeTimeout), this.win.cancelAnimationFrame(this.delayedFlush), this.win.cancelAnimationFrame(this.flushingAndroidKey), this.editContext && (this.view.contentDOM.editContext = null, this.editContext.destroy())
      }
    }

    function lD(ww, Pw, Uw) {
      for (; Pw;) {
        let Fw = QU.get(Pw);
        if (Fw && Fw.parent == ww) return Fw;
        let Dw = Pw.parentNode;
        Pw = Dw != ww.dom ? Dw : Uw > 0 ? Pw.nextSibling : Pw.previousSibling
      }
      return null
    }

    function dD(ww, Pw) {
      let Uw = Pw.startContainer,
        Fw = Pw.startOffset,
        Dw = Pw.endContainer,
        uw = Pw.endOffset,
        jw = ww.docView.domAtPos(ww.state.selection.main.anchor, 1);
      return Ow(jw.node, jw.offset, Dw, uw) && ([Uw, Fw, Dw, uw] = [Dw, uw, Uw, Fw]), {
        anchorNode: Uw,
        anchorOffset: Fw,
        focusNode: Dw,
        focusOffset: uw
      }
    }
    class HD {
      constructor(ww) {
        this.from = 0, this.to = 0, this.pendingContextChange = null, this.handlers = Object.create(null), this.composing = null, this.resetRange(ww.state);
        let Pw = this.editContext = new window.EditContext({
          text: ww.state.doc.sliceString(this.from, this.to),
          selectionStart: this.toContextPos(Math.max(this.from, Math.min(this.to, ww.state.selection.main.anchor))),
          selectionEnd: this.toContextPos(ww.state.selection.main.head)
        });
        this.handlers.textupdate = Uw => {
          let Dw = ww.state.selection.main,
            {
              anchor: uw,
              head: jw
            } = Dw,
            pw = this.toEditorPos(Uw.updateRangeStart),
            ow = this.toEditorPos(Uw.updateRangeEnd);
          ww.inputState.composing >= 0 && !this.composing && (this.composing = {
            contextBase: Uw.updateRangeStart,
            editorBase: pw,
            drifted: !1
          });
          let Lw = ow - pw > Uw.text.length;
          pw == this.from && uw < this.from ? pw = uw : ow == this.to && uw > this.to && (ow = uw);
          let Kw = pF(ww.state.sliceDoc(pw, ow), Uw.text, (Lw ? Dw.from : Dw.to) - pw, Lw ? "end" : null);
          if (!Kw) {
            let Pw = Fw.j.single(this.toEditorPos(Uw.selectionStart), this.toEditorPos(Uw.selectionEnd));
            return void(oF(Pw, Dw) || ww.dispatch({
              selection: Pw,
              userEvent: "select"
            }))
          }
          let tw = {
            from: Kw.from + pw,
            to: Kw.toA + pw,
            insert: Fw.N.of(Uw.text.slice(Kw.from, Kw.toB).split("\n"))
          };
          if ((lw.mac || lw.android) && tw.from == jw - 1 && /^\. ?$/.test(Uw.text) && "off" == ww.contentDOM.getAttribute("autocorrect") && (tw = {
              from: pw,
              to: ow,
              insert: Fw.N.of([Uw.text.replace(".", " ")])
            }), this.pendingContextChange = tw, !ww.state.readOnly) {
            let Pw = this.to - this.from + (tw.to - tw.from + tw.insert.length);
            jF(ww, tw, Fw.j.single(this.toEditorPos(Uw.selectionStart, Pw), this.toEditorPos(Uw.selectionEnd, Pw)))
          }
          this.pendingContextChange && (this.revertPending(ww.state), this.setSelection(ww.state)), tw.from < tw.to && !tw.insert.length && ww.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(Pw.text.slice(Math.max(0, Uw.updateRangeStart - 1), Math.min(Pw.text.length, Uw.updateRangeStart + 1))) && this.handlers.compositionend(Uw)
        }, this.handlers.characterboundsupdate = Uw => {
          let Fw = [],
            Dw = null;
          for (let Pw = this.toEditorPos(Uw.rangeStart), uw = this.toEditorPos(Uw.rangeEnd); Pw < uw; Pw++) {
            let Uw = ww.coordsForChar(Pw);
            Dw = Uw && new DOMRect(Uw.left, Uw.top, Uw.right - Uw.left, Uw.bottom - Uw.top) || Dw || new DOMRect, Fw.push(Dw)
          }
          Pw.updateCharacterBounds(Uw.rangeStart, Fw)
        }, this.handlers.textformatupdate = Pw => {
          let Uw = [];
          for (let ww of Pw.getTextFormats()) {
            let Pw = ww.underlineStyle,
              Fw = ww.underlineThickness;
            if (!/none/i.test(Pw) && !/none/i.test(Fw)) {
              let Dw = this.toEditorPos(ww.rangeStart),
                uw = this.toEditorPos(ww.rangeEnd);
              if (Dw < uw) {
                let ww = `text-decoration: underline ${/^[a-z]/.test(Pw)?Pw+" ":"Dashed"==Pw?"dashed ":"Squiggle"==Pw?"wavy ":""}${/thin/i.test(Fw)?1:2}px`;
                Uw.push(zw.mark({
                  attributes: {
                    style: ww
                  }
                }).range(Dw, uw))
              }
            }
          }
          ww.dispatch({
            effects: TP.of(zw.set(Uw))
          })
        }, this.handlers.compositionstart = () => {
          ww.inputState.composing < 0 && (ww.inputState.composing = 0, ww.inputState.compositionFirstChange = !0)
        }, this.handlers.compositionend = () => {
          if (ww.inputState.composing = -1, ww.inputState.compositionFirstChange = null, this.composing) {
            let {
              drifted: Pw
            } = this.composing;
            this.composing = null, Pw && this.reset(ww.state)
          }
        };
        for (let Uw in this.handlers) Pw.addEventListener(Uw, this.handlers[Uw]);
        this.measureReq = {
          read: ww => {
            this.editContext.updateControlBounds(ww.contentDOM.getBoundingClientRect());
            let Pw = vw(ww.root);
            Pw && Pw.rangeCount && this.editContext.updateSelectionBounds(Pw.getRangeAt(0).getBoundingClientRect())
          }
        }
      }
      applyEdits(ww) {
        let Pw = 0,
          Uw = !1,
          Fw = this.pendingContextChange;
        return ww.changes.iterChanges(((Dw, uw, jw, pw, ow) => {
          if (Uw) return;
          let Lw = ow.length - (uw - Dw);
          if (Fw && uw >= Fw.to) {
            if (Fw.from == Dw && Fw.to == uw && Fw.insert.eq(ow)) return Fw = this.pendingContextChange = null, Pw += Lw, void(this.to += Lw);
            Fw = null, this.revertPending(ww.state)
          }
          if (Dw += Pw, (uw += Pw) <= this.from) this.from += Lw, this.to += Lw;
          else if (Dw < this.to) {
            if (Dw < this.from || uw > this.to || this.to - this.from + ow.length > 3e4) return void(Uw = !0);
            this.editContext.updateText(this.toContextPos(Dw), this.toContextPos(uw), ow.toString()), this.to += Lw
          }
          Pw += Lw
        })), Fw && !Uw && this.revertPending(ww.state), !Uw
      }
      update(ww) {
        let Pw = this.pendingContextChange,
          Uw = ww.startState.selection.main;
        this.composing && (this.composing.drifted || !ww.changes.touchesRange(Uw.from, Uw.to) && ww.transactions.some((ww => !ww.isUserEvent("input.type") && ww.changes.touchesRange(this.from, this.to)))) ? (this.composing.drifted = !0, this.composing.editorBase = ww.changes.mapPos(this.composing.editorBase)) : this.applyEdits(ww) && this.rangeIsValid(ww.state) ? (ww.docChanged || ww.selectionSet || Pw) && this.setSelection(ww.state) : (this.pendingContextChange = null, this.reset(ww.state)), (ww.geometryChanged || ww.docChanged || ww.selectionSet) && ww.view.requestMeasure(this.measureReq)
      }
      resetRange(ww) {
        let {
          head: Pw
        } = ww.selection.main;
        this.from = Math.max(0, Pw - 1e4), this.to = Math.min(ww.doc.length, Pw + 1e4)
      }
      reset(ww) {
        this.resetRange(ww), this.editContext.updateText(0, this.editContext.text.length, ww.doc.sliceString(this.from, this.to)), this.setSelection(ww)
      }
      revertPending(ww) {
        let Pw = this.pendingContextChange;
        this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(Pw.from), this.toContextPos(Pw.from + Pw.insert.length), ww.doc.sliceString(Pw.from, Pw.to))
      }
      setSelection(ww) {
        let {
          main: Pw
        } = ww.selection, Uw = this.toContextPos(Math.max(this.from, Math.min(this.to, Pw.anchor))), Fw = this.toContextPos(Pw.head);
        this.editContext.selectionStart == Uw && this.editContext.selectionEnd == Fw || this.editContext.updateSelection(Uw, Fw)
      }
      rangeIsValid(ww) {
        let {
          head: Pw
        } = ww.selection.main;
        return !(this.from > 0 && Pw - this.from < 500 || this.to < ww.doc.length && this.to - Pw < 500 || this.to - this.from > 3e4)
      }
      toEditorPos(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.to - this.from;
        ww = Math.min(ww, Pw);
        let Uw = this.composing;
        return Uw && Uw.drifted ? Uw.editorBase + (ww - Uw.contextBase) : ww + this.from
      }
      toContextPos(ww) {
        let Pw = this.composing;
        return Pw && Pw.drifted ? Pw.contextBase + (ww - Pw.editorBase) : ww - this.from
      }
      destroy() {
        for (let ww in this.handlers) this.editContext.removeEventListener(ww, this.handlers[ww])
      }
    }
    class qD {
      get state() {
        return this.viewState.state
      }
      get viewport() {
        return this.viewState.viewport
      }
      get gUw() {
        return this.viewState.gUw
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
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var Pw;
        this.plugins = [], this.pluginMap = new Map, this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = !1, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.contentDOM = document.createElement("div"), this.scrollDOM = document.createElement("div"), this.scrollDOM.tabIndex = -1, this.scrollDOM.className = "cm-scroller", this.scrollDOM.appendChild(this.contentDOM), this.announceDOM = document.createElement("div"), this.announceDOM.className = "cm-announced", this.announceDOM.setAttribute("aria-live", "polite"), this.dom = document.createElement("div"), this.dom.appendChild(this.announceDOM), this.dom.appendChild(this.scrollDOM), ww.parent && ww.parent.appendChild(this.dom);
        let {
          dispatch: Uw
        } = ww;
        this.dispatchTransactions = ww.dispatchTransactions || Uw && (ww => ww.forEach((ww => Uw(ww, this)))) || (ww => this.update(ww)), this.dispatch = this.dispatch.bind(this), this._root = ww.root || function(ww) {
          for (; ww;) {
            if (ww && (9 == ww.nodeType || 11 == ww.nodeType && ww.host)) return ww;
            ww = ww.assignedSlot || ww.parentNode
          }
          return null
        }(ww.parent) || document, this.viewState = new DD(this, ww.state || Fw.n.create(ww)), ww.scrollTo && ww.scrollTo.is(cP) && (this.viewState.scrollTarget = ww.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(IP).map((ww => new NP(ww)));
        for (let Fw of this.plugins) Fw.update(this);
        this.observer = new AD(this), this.inputState = new LF(this), this.inputState.ensureHandlers(this.plugins), this.docView = new xU(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), (null === (Pw = document.fonts) || void 0 === Pw ? void 0 : Pw.ready) && document.fonts.ready.then((() => {
          this.viewState.mustMeasureContent = "refresh", this.requestMeasure()
        }))
      }
      dispatch() {
        for (var ww = arguments.length, Pw = new Array(ww), Uw = 0; Uw < ww; Uw++) Pw[Uw] = arguments[Uw];
        let Dw = 1 == Pw.length && Pw[0] instanceof Fw.Q ? Pw : 1 == Pw.length && Array.isArray(Pw[0]) ? Pw[0] : [this.state.update(...Pw)];
        this.dispatchTransactions(Dw, this)
      }
      update(ww) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.update are not allowed while an update is in progress");
        let Pw, Uw = !1,
          Dw = !1,
          uw = this.state;
        for (let Fw of ww) {
          if (Fw.startState != uw) throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");
          uw = Fw.state
        }
        if (this.destroyed) return void(this.viewState.state = uw);
        let jw = this.hasFocus,
          pw = 0,
          ow = null;
        ww.some((ww => ww.annotation(BF))) ? (this.inputState.notifiedFocused = jw, pw = 1) : jw != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = jw, ow = zF(uw, jw), ow || (pw = 1));
        let Lw = this.observer.delayedAndroidKey,
          Kw = null;
        if (Lw ? (this.observer.clearDelayedAndroidKey(), Kw = this.observer.readChange(), (Kw && !this.state.doc.eq(uw.doc) || !this.state.selection.eq(uw.selection)) && (Kw = null)) : this.observer.clear(), uw.facet(Fw.n.phrases) != this.state.facet(Fw.n.phrases)) return this.setState(uw);
        Pw = tU.create(this, uw, ww), Pw.flags |= pw;
        let tw = this.viewState.scrollTarget;
        try {
          this.updateState = 2;
          for (let Pw of ww) {
            if (tw && (tw = tw.map(Pw.changes)), Pw.scrollIntoView) {
              let {
                main: ww
              } = Pw.state.selection, {
                x: Uw,
                y: Dw
              } = this.state.facet(qD.cursorScrollMargin);
              tw = new OP(ww.empty ? ww : Fw.j.cursor(ww.head, ww.head > ww.anchor ? -1 : 1), "nearest", "nearest", Dw, Uw)
            }
            for (let ww of Pw.effects) ww.is(cP) && (tw = ww.value.clip(this.state))
          }
          this.viewState.update(Pw, tw), this.bidiCache = fD.update(this.bidiCache, Pw.changes), Pw.empty || (this.updatePlugins(Pw), this.inputState.update(Pw)), Uw = this.docView.update(Pw), this.state.facet(LU) != this.styleModules && this.mountStyles(), Dw = this.updateAttrs(), this.showAnnouncements(ww), this.docView.updateSelection(Uw, ww.some((ww => ww.isUserEvent("select.pointer"))))
        } finally {
          this.updateState = 0
        }
        if (Pw.startState.facet(eD) != Pw.state.facet(eD) && (this.viewState.mustMeasureContent = !0), (Uw || Dw || tw || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(), Uw && this.docViewUpdate(), !Pw.empty)
          for (let Fw of this.state.facet(iP)) try {
            Fw(Pw)
          } catch (ew) {
            JP(this.state, ew, "update listener")
          }(ow || Kw) && Promise.resolve().then((() => {
            ow && this.state == ow.startState && this.dispatch(ow), Kw && !uF(this, Kw) && Lw.force && uP(this.contentDOM, Lw.key, Lw.keyCode)
          }))
      }
      setState(ww) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");
        if (this.destroyed) return void(this.viewState.state = ww);
        this.updateState = 2;
        let Pw = this.hasFocus;
        try {
          for (let ww of this.plugins) ww.destroy(this);
          this.viewState = new DD(this, ww), this.plugins = ww.facet(IP).map((ww => new NP(ww))), this.pluginMap.clear();
          for (let ww of this.plugins) ww.update(this);
          this.docView.destroy(), this.docView = new xU(this), this.inputState.ensureHandlers(this.plugins), this.mountStyles(), this.updateAttrs(), this.bidiCache = []
        } finally {
          this.updateState = 0
        }
        Pw && this.focus(), this.requestMeasure()
      }
      updatePlugins(ww) {
        let Pw = ww.startState.facet(IP),
          Uw = ww.state.facet(IP);
        if (Pw != Uw) {
          let Fw = [];
          for (let Dw of Uw) {
            let Uw = Pw.indexOf(Dw);
            if (Uw < 0) Fw.push(new NP(Dw));
            else {
              let Pw = this.plugins[Uw];
              Pw.mustUpdate = ww, Fw.push(Pw)
            }
          }
          for (let Pw of this.plugins) Pw.mustUpdate != ww && Pw.destroy(this);
          this.plugins = Fw, this.pluginMap.clear()
        } else
          for (let Fw of this.plugins) Fw.mustUpdate = ww;
        for (let Fw = 0; Fw < this.plugins.length; Fw++) this.plugins[Fw].update(this);
        Pw != Uw && this.inputState.ensureHandlers(this.plugins)
      }
      docViewUpdate() {
        for (let Pw of this.plugins) {
          let Uw = Pw.value;
          if (Uw && Uw.docViewUpdate) try {
            Uw.docViewUpdate(this)
          } catch (ww) {
            JP(this.state, ww, "doc view update listener")
          }
        }
      }
      measure() {
        let ww = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.destroyed) return;
        if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) return this.measureScheduled = -1, void this.requestMeasure();
        this.measureScheduled = 0, ww && this.observer.forceFlush();
        let Pw = null,
          Uw = this.viewState.scrollParent,
          Fw = this.viewState.getScrollOffset(),
          {
            scrollAnchorPos: Dw,
            scrollAnchorHeight: uw
          } = this.viewState;
        Math.abs(Fw - this.viewState.scrollOffset) > 1 && (uw = -1), this.viewState.scrollAnchorHeight = -1;
        try {
          for (let ww = 0;; ww++) {
            if (uw < 0)
              if (jP(Uw || this.win)) Dw = -1, uw = this.viewState.heightMap.height;
              else {
                let ww = this.viewState.scrollAnchorAt(Fw);
                Dw = ww.from, uw = ww.top
              } this.updateState = 1;
            let pw = this.viewState.measure();
            if (!pw && !this.measureRequests.length && null == this.viewState.scrollTarget) break;
            if (ww > 5) {
              console.warn(this.measureRequests.length ? "Measure loop restarted more than 5 times" : "Viewport failed to stabilize");
              break
            }
            let ow = [];
            4 & pw || ([this.measureRequests, ow] = [ow, this.measureRequests]);
            let Lw = ow.map((ww => {
                try {
                  return ww.read(this)
                } catch (Pw) {
                  return JP(this.state, Pw), mD
                }
              })),
              Kw = tU.create(this, this.state, []),
              tw = !1;
            Kw.flags |= pw, Pw ? Pw.flags |= pw : Pw = Kw, this.updateState = 2, Kw.empty || (this.updatePlugins(Kw), this.inputState.update(Kw), this.updateAttrs(), tw = this.docView.update(Kw), tw && this.docViewUpdate());
            for (let ww = 0; ww < ow.length; ww++)
              if (Lw[ww] != mD) try {
                let Pw = ow[ww];
                Pw.write && Pw.write(Lw[ww], this)
              } catch (jw) {
                JP(this.state, jw)
              }
            if (tw && this.docView.updateSelection(!0), !Kw.viewportChanged && 0 == this.measureRequests.length) {
              if (this.viewState.editorHeight) {
                if (this.viewState.scrollTarget) {
                  this.docView.scrollIntoView(this.viewState.scrollTarget), this.viewState.scrollTarget = null, uw = -1;
                  continue
                } {
                  let ww = ((Dw < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(Dw).top) - uw) / this.scaleY;
                  if ((ww > 1 || ww < -1) && (Uw == this.scrollDOM || this.hasFocus || Math.max(this.inputState.lastWheelEvent, this.inputState.lastTouchTime) > Date.now() - 100)) {
                    Fw += ww, Uw ? Uw.scrollTop += ww : this.win.scrollBy(0, ww), uw = -1;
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
        if (Pw && !Pw.empty)
          for (let pw of this.state.facet(iP)) pw(Pw)
      }
      get themeClasses() {
        return hD + " " + (this.state.facet(QD) ? ZD : ED) + " " + this.state.facet(eD)
      }
      updateAttrs() {
        let ww = BD(this, bP, {
            class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses
          }),
          Pw = {
            spellcheck: "false",
            autocorrect: "off",
            autocapitalize: "off",
            writingsuggestions: "false",
            translate: "no",
            contenteditable: this.state.facet(VP) ? "true" : "false",
            class: "cm-content",
            style: `${lw.tabSize}: ${this.state.tabSize}`,
            role: "textbox",
            "aria-multiline": "true"
          };
        this.state.readOnly && (Pw["aria-readonly"] = "true"), BD(this, wU, Pw);
        let Uw = this.observer.ignore((() => {
          let Uw = Mw(this.contentDOM, this.contentAttrs, Pw),
            Fw = Mw(this.dom, this.editorAttrs, ww);
          return Uw || Fw
        }));
        return this.editorAttrs = ww, this.contentAttrs = Pw, Uw
      }
      showAnnouncements(ww) {
        let Pw = !0;
        for (let Uw of ww)
          for (let ww of Uw.effects)
            if (ww.is(qD.announce)) {
              Pw && (this.announceDOM.textContent = ""), Pw = !1, this.announceDOM.appendChild(document.createElement("div")).textContent = ww.value
            }
      }
      mountStyles() {
        this.styleModules = this.state.facet(LU);
        let ww = this.state.facet(qD.cspNonce);
        Dw.c.mount(this.root, this.styleModules.concat(nD).reverse(), ww ? {
          nonce: ww
        } : void 0)
      }
      readMeasured() {
        if (2 == this.updateState) throw new Error("Reading the editor layout isn't allowed during an update");
        0 == this.updateState && this.measureScheduled > -1 && this.measure(!1)
      }
      requestMeasure(ww) {
        if (this.measureScheduled < 0 && (this.measureScheduled = this.win.requestAnimationFrame((() => this.measure()))), ww) {
          if (this.measureRequests.indexOf(ww) > -1) return;
          if (null != ww.key)
            for (let Pw = 0; Pw < this.measureRequests.length; Pw++)
              if (this.measureRequests[Pw].key === ww.key) return void(this.measureRequests[Pw] = ww);
          this.measureRequests.push(ww)
        }
      }
      plugin(ww) {
        let Pw = this.pluginMap.get(ww);
        return (void 0 === Pw || Pw && Pw.plugin != ww) && this.pluginMap.set(ww, Pw = this.plugins.find((Pw => Pw.plugin == ww)) || null), Pw && Pw.update(this).value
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
      elementAtHeight(ww) {
        return this.readMeasured(), this.viewState.elementAtHeight(ww)
      }
      lineBlockAtHeight(ww) {
        return this.readMeasured(), this.viewState.lineBlockAtHeight(ww)
      }
      get viewportLineBlocks() {
        return this.viewState.viewportLines
      }
      lineBlockAt(ww) {
        return this.viewState.lineBlockAt(ww)
      }
      get contentHeight() {
        return this.viewState.contentHeight
      }
      moveByChar(ww, Pw, Uw) {
        return VU(this, ww, cU(this, ww, Pw, Uw))
      }
      moveByGroup(ww, Pw) {
        return VU(this, ww, cU(this, ww, Pw, (Pw => function(ww, Pw, Uw) {
          let Dw = ww.state.charCategorizer(Pw),
            uw = Dw(Uw);
          return ww => {
            let Pw = Dw(ww);
            return uw == Fw.i.Space && (uw = Pw), uw == Pw
          }
        }(this, ww.head, Pw))))
      }
      visualLineSide(ww, Pw) {
        let Uw = this.bidiSpans(ww),
          Dw = this.textDirectionAt(ww.from),
          uw = Uw[Pw ? Uw.length - 1 : 0];
        return Fw.j.cursor(uw.side(Pw, Dw) + ww.from, uw.forward(!Pw, Dw) ? 1 : -1)
      }
      moveToLineBoundary(ww, Pw) {
        return function(ww, Pw, Uw, Dw) {
          let uw = OU(ww, Pw.head, Pw.assoc || -1),
            jw = Dw && uw.type == Bw.Text && (ww.lineWrapping || uw.widgetLineBreaks) ? ww.coordsAtPos(Pw.assoc < 0 && Pw.head > uw.from ? Pw.head - 1 : Pw.head) : null;
          if (jw) {
            let Pw = ww.dom.getBoundingClientRect(),
              Dw = ww.textDirectionAt(uw.from),
              pw = ww.posAtCoords({
                x: Uw == (Dw == KP.LTR) ? Pw.right - 1 : Pw.left + 1,
                y: (jw.top + jw.bottom) / 2
              });
            if (null != pw) return Fw.j.cursor(pw, Uw ? -1 : 1)
          }
          return Fw.j.cursor(Uw ? uw.to : uw.from, Uw ? -1 : 1)
        }(this, ww, Pw, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2])
      }
      moveVertically(ww, Pw, Uw) {
        return VU(this, ww, function(ww, Pw, Uw, Dw) {
          let uw = Pw.head,
            jw = Uw ? 1 : -1;
          if (uw == (Uw ? ww.state.doc.length : 0)) return Fw.j.cursor(uw, Pw.assoc);
          let pw, ow = Pw.goalColumn,
            Lw = ww.contentDOM.getBoundingClientRect(),
            Kw = ww.coordsAtPos(uw, Pw.assoc || ((Pw.empty ? Uw : Pw.head == Pw.from) ? 1 : -1)),
            tw = ww.documentTop;
          if (Kw) null == ow && (ow = Kw.left - Lw.left), pw = jw < 0 ? Kw.top : Kw.bottom;
          else {
            let Pw = ww.viewState.lineBlockAt(uw);
            null == ow && (ow = Math.min(Lw.right - Lw.left, ww.defaultCharacterWidth * (uw - Pw.from))), pw = (jw < 0 ? Pw.top : Pw.bottom) + tw
          }
          let ew = Lw.left + ow,
            Qw = ww.viewState.heightOracle.textHeight >> 1,
            hw = null !== Dw && void 0 !== Dw ? Dw : Qw;
          for (let Ew = 0;; Ew += Qw) {
            let Pw = pw + (hw + Ew) * jw,
              Dw = IU(ww, {
                x: ew,
                y: Pw
              }, !1, jw);
            if (Uw ? Pw > Lw.bottom : Pw < Lw.top) return Fw.j.cursor(Dw.pos, Dw.assoc);
            let uw = ww.coordsAtPos(Dw.pos, Dw.assoc),
              Kw = uw ? (uw.top + uw.bottom) / 2 : 0;
            if (!uw || (Uw ? Kw > pw : Kw < pw)) return Fw.j.cursor(Dw.pos, Dw.assoc, void 0, ow)
          }
        }(this, ww, Pw, Uw))
      }
      domAtPos(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return this.docView.domAtPos(ww, Pw)
      }
      posAtDOM(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.docView.posFromDOM(ww, Pw)
      }
      posAtCoords(ww) {
        let Pw = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this.readMeasured();
        let Uw = IU(this, ww, Pw);
        return Uw && Uw.pos
      }
      posAndSideAtCoords(ww) {
        let Pw = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return this.readMeasured(), IU(this, ww, Pw)
      }
      coordsAtPos(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.readMeasured();
        let Uw = this.docView.coordsAt(ww, Pw);
        if (!Uw || Uw.left == Uw.right) return Uw;
        let Fw = this.state.doc.lineAt(ww),
          Dw = this.bidiSpans(Fw);
        return Iw(Uw, Dw[sP.find(Dw, ww - Fw.from, -1, Pw)].dir == KP.LTR == Pw > 0)
      }
      coordsForChar(ww) {
        return this.readMeasured(), this.docView.coordsForChar(ww)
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
      textDirectionAt(ww) {
        return !this.state.facet(CP) || ww < this.viewport.from || ww > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(ww))
      }
      get lineWrapping() {
        return this.viewState.heightOracle.lineWrapping
      }
      bidiSpans(ww) {
        if (ww.length > MD) return qP(ww.length);
        let Pw, Uw = this.textDirectionAt(ww.from);
        for (let Dw of this.bidiCache)
          if (Dw.from == ww.from && Dw.dir == Uw && (Dw.fresh || aP(Dw.isolates, Pw = jU(this, ww)))) return Dw.order;
        Pw || (Pw = jU(this, ww));
        let Fw = HP(ww.text, Uw, Pw);
        return this.bidiCache.push(new fD(ww.from, ww.to, Uw, Pw, !0, Fw)), Fw
      }
      get hasFocus() {
        var ww;
        return (this.dom.ownerDocument.hasFocus() || lw.safari && (null === (ww = this.inputState) || void 0 === ww ? void 0 : ww.lastContextMenu) > Date.now() - 3e4) && this.root.activeElement == this.contentDOM
      }
      focus() {
        this.observer.ignore((() => {
          FP(this.contentDOM), this.docView.updateSelection()
        }))
      }
      setRoot(ww) {
        this._root != ww && (this._root = ww, this.observer.setWindow((9 == ww.nodeType ? ww : ww.ownerDocument).defaultView || window), this.mountStyles())
      }
      destroy() {
        this.root.activeElement == this.contentDOM && this.contentDOM.blur();
        for (let ww of this.plugins) ww.destroy(this);
        this.plugins = [], this.inputState.destroy(), this.docView.destroy(), this.dom.remove(), this.observer.destroy(), this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.destroyed = !0
      }
      static scrollIntoView(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var Uw, Dw, uw, jw;
        return cP.of(new OP("number" == typeof ww ? Fw.j.cursor(ww) : ww, null !== (Uw = Pw.y) && void 0 !== Uw ? Uw : "nearest", null !== (Dw = Pw.x) && void 0 !== Dw ? Dw : "nearest", null !== (uw = Pw.yMargin) && void 0 !== uw ? uw : 5, null !== (jw = Pw.xMargin) && void 0 !== jw ? jw : 5))
      }
      scrollSnapshot() {
        let {
          scrollTop: ww,
          scrollLeft: Pw
        } = this.scrollDOM, Uw = this.viewState.scrollAnchorAt(ww);
        return cP.of(new OP(Fw.j.cursor(Uw.from), "start", "start", Uw.top - ww, Pw, !0))
      }
      setTabFocusMode(ww) {
        null == ww ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : "boolean" == typeof ww ? this.inputState.tabFocusMode = ww ? 0 : -1 : 0 != this.inputState.tabFocusMode && (this.inputState.tabFocusMode = Date.now() + ww)
      }
      static domEventHandlers(ww) {
        return XP.define((() => ({})), {
          eventHandlers: ww
        })
      }
      static domEventObservers(ww) {
        return XP.define((() => ({})), {
          eventObservers: ww
        })
      }
      static theme(ww, Pw) {
        let Uw = Dw.c.newName(),
          Fw = [eD.of(Uw), LU.of(WD(`.${Uw}`, ww))];
        return Pw && Pw.dark && Fw.push(QD.of(!0)), Fw
      }
      static baseTheme(ww) {
        return Fw.u.lowest(LU.of(WD("." + hD, ww, gD)))
      }
      static findFromDOM(ww) {
        var Pw;
        let Uw = ww.querySelector(".cm-content"),
          Fw = Uw && QU.get(Uw) || QU.get(ww);
        return (null === (Pw = null === Fw || void 0 === Fw ? void 0 : Fw.root) || void 0 === Pw ? void 0 : Pw.view) || null
      }
    }
    qD.styleModule = LU, qD.inputHandler = kP, qD.clipboardInputFilter = GP, qD.clipboardOutputFilter = vP, qD.scrollHandler = RP, qD.focusChangeEffect = xP, qD.perLineTextDirection = CP, qD.exceptionSink = SP, qD.updateListener = iP, qD.editable = VP, qD.mouseSelectionStyle = YP, qD.dragMovesSelection = zP, qD.clickAddsSelectionRange = BP, qD.cD = PU, qD.blockWrappers = UU, qD.outerDecorations = FU, qD.atomicRanges = DU, qD.bidiIsolatedRanges = uU, qD.cursorScrollMargin = Fw.p.define({
      combine: ww => {
        let Pw = 5,
          Uw = 5;
        for (let Fw of ww) "number" == typeof Fw ? Pw = Uw = Fw : ({
          x: Pw,
          y: Uw
        } = Fw);
        return {
          x: Pw,
          y: Uw
        }
      }
    }), qD.scrollMargins = pU, qD.darkTheme = QD, qD.cspNonce = Fw.p.define({
      combine: ww => ww.length ? ww[0] : ""
    }), qD.contentAttributes = wU, qD.editorAttributes = bP, qD.lineWrapping = qD.contentAttributes.of({
      class: "cm-lineWrapping"
    }), qD.announce = Fw.H.define();
    const MD = 4096,
      mD = {};
    class fD {
      constructor(ww, Pw, Uw, Fw, Dw, uw) {
        this.from = ww, this.to = Pw, this.dir = Uw, this.isolates = Fw, this.fresh = Dw, this.order = uw
      }
      static update(ww, Pw) {
        if (Pw.empty && !ww.some((ww => ww.fresh))) return ww;
        let Uw = [],
          Fw = ww.length ? ww[ww.length - 1].dir : KP.LTR;
        for (let Dw = Math.max(0, ww.length - 10); Dw < ww.length; Dw++) {
          let uw = ww[Dw];
          uw.dir != Fw || Pw.touchesRange(uw.from, uw.to) || Uw.push(new fD(Pw.mapPos(uw.from, 1), Pw.mapPos(uw.to, -1), uw.dir, uw.isolates, !1, uw.order))
        }
        return Uw
      }
    }

    function BD(ww, Pw, Uw) {
      for (let Fw = ww.state.facet(Pw), Dw = Fw.length - 1; Dw >= 0; Dw--) {
        let Pw = Fw[Dw],
          uw = "function" == typeof Pw ? Pw(ww) : Pw;
        uw && dw(uw, Uw)
      }
      return Uw
    }
    const zD = lw.mac ? "mac" : lw.windows ? "win" : lw.linux ? "linux" : "key";

    function YD(ww, Pw, Uw) {
      return Pw.altKey && (ww = "Alt-" + ww), Pw.ctrlKey && (ww = "Ctrl-" + ww), Pw.metaKey && (ww = "Meta-" + ww), !1 !== Uw && Pw.shiftKey && (ww = "Shift-" + ww), ww
    }
    const SD = Fw.u.default(qD.domEventHandlers({
        keydown: (ww, Pw) => RD(xD(Pw.state), ww, Pw, "editor")
      })),
      iD = Fw.p.define({
        enables: SD
      }),
      kD = new WeakMap;

    function xD(ww) {
      let Pw = ww.facet(iD),
        Uw = kD.get(Pw);
      return Uw || kD.set(Pw, Uw = function(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zD,
          Uw = Object.create(null),
          Fw = Object.create(null),
          Dw = (ww, Pw) => {
            let Uw = Fw[ww];
            if (null == Uw) Fw[ww] = Pw;
            else if (Uw != Pw) throw new Error("Key binding " + ww + " is used both as a regular binding and as a multi-stroke prefix")
          },
          uw = (ww, Fw, uw, jw, pw) => {
            var ow, Lw;
            let Kw = Uw[ww] || (Uw[ww] = Object.create(null)),
              tw = Fw.split(/ (?!$)/).map((ww => function(ww, Pw) {
                const Uw = ww.split(/-(?!$)/);
                let Fw, Dw, uw, jw, pw = Uw[Uw.length - 1];
                "Space" == pw && (pw = " ");
                for (let ow = 0; ow < Uw.length - 1; ++ow) {
                  const ww = Uw[ow];
                  if (/^(cmd|meta|m)$/i.test(ww)) jw = !0;
                  else if (/^a(lt)?$/i.test(ww)) Fw = !0;
                  else if (/^(c|ctrl|control)$/i.test(ww)) Dw = !0;
                  else if (/^s(hift)?$/i.test(ww)) uw = !0;
                  else {
                    if (!/^mod$/i.test(ww)) throw new Error("Unrecognized modifier name: " + ww);
                    "mac" == Pw ? jw = !0 : Dw = !0
                  }
                }
                return Fw && (pw = "Alt-" + pw), Dw && (pw = "Ctrl-" + pw), jw && (pw = "Meta-" + pw), uw && (pw = "Shift-" + pw), pw
              }(ww, Pw)));
            for (let Pw = 1; Pw < tw.length; Pw++) {
              let Uw = tw.slice(0, Pw).join(" ");
              Dw(Uw, !0), Kw[Uw] || (Kw[Uw] = {
                preventDefault: !0,
                stopPropagation: !1,
                run: [Pw => {
                  let Fw = vD = {
                    view: Pw,
                    prefix: Uw,
                    scope: ww
                  };
                  return setTimeout((() => {
                    vD == Fw && (vD = null)
                  }), CD), !0
                }]
              })
            }
            let ew = tw.join(" ");
            Dw(ew, !1);
            let Qw = Kw[ew] || (Kw[ew] = {
              preventDefault: !1,
              stopPropagation: !1,
              run: (null === (Lw = null === (ow = Kw._any) || void 0 === ow ? void 0 : ow.run) || void 0 === Lw ? void 0 : Lw.slice()) || []
            });
            uw && Qw.run.push(uw), jw && (Qw.preventDefault = !0), pw && (Qw.stopPropagation = !0)
          };
        for (let jw of ww) {
          let ww = jw.scope ? jw.scope.split(" ") : ["editor"];
          if (jw.any)
            for (let Pw of ww) {
              let ww = Uw[Pw] || (Uw[Pw] = Object.create(null));
              ww._any || (ww._any = {
                preventDefault: !1,
                stopPropagation: !1,
                run: []
              });
              let {
                any: Fw
              } = jw;
              for (let Pw in ww) ww[Pw].run.push((ww => Fw(ww, yD)))
            }
          let Fw = jw[Pw] || jw.key;
          if (Fw)
            for (let Pw of ww) uw(Pw, Fw, jw.run, jw.preventDefault, jw.stopPropagation), jw.shift && uw(Pw, "Shift-" + Fw, jw.shift, jw.preventDefault, jw.stopPropagation)
        }
        return Uw
      }(Pw.reduce(((ww, Pw) => ww.concat(Pw)), []))), Uw
    }

    function GD(ww, Pw, Uw) {
      return RD(xD(ww.state), Pw, ww, Uw)
    }
    let vD = null;
    const CD = 4e3;
    let yD = null;

    function RD(ww, Pw, Uw, Dw) {
      yD = Pw;
      let Lw = function(ww) {
          var Pw = !(pw && ww.metaKey && ww.shiftKey && !ww.ctrlKey && !ww.altKey || ow && ww.shiftKey && ww.key && 1 == ww.key.length || "Unidentified" == ww.key) && ww.key || (ww.shiftKey ? jw : uw)[ww.keyCode] || ww.key || "Unidentified";
          return "Esc" == Pw && (Pw = "Escape"), "Del" == Pw && (Pw = "Delete"), "Left" == Pw && (Pw = "ArrowLeft"), "Up" == Pw && (Pw = "ArrowUp"), "Right" == Pw && (Pw = "ArrowRight"), "Down" == Pw && (Pw = "ArrowDown"), Pw
        }(Pw),
        Kw = (0, Fw.R)(Lw, 0),
        tw = (0, Fw.T)(Kw) == Lw.length && " " != Lw,
        ew = "",
        Qw = !1,
        hw = !1,
        Ew = !1;
      vD && vD.view == Uw && vD.scope == Dw && (ew = vD.prefix + " ", hF.indexOf(Pw.keyCode) < 0 && (hw = !0, vD = null));
      let Zw, gw, Ww = new Set,
        nw = ww => {
          if (ww) {
            for (let Pw of ww.run)
              if (!Ww.has(Pw) && (Ww.add(Pw), Pw(Uw))) return ww.stopPropagation && (Ew = !0), !0;
            ww.preventDefault && (ww.stopPropagation && (Ew = !0), hw = !0)
          }
          return !1
        },
        sw = ww[Dw];
      return sw && (nw(sw[ew + YD(Lw, Pw, !tw)]) ? Qw = !0 : !tw || !(Pw.altKey || Pw.metaKey || Pw.ctrlKey) || lw.windows && Pw.ctrlKey && Pw.altKey || lw.mac && Pw.altKey && !Pw.ctrlKey && !Pw.metaKey || !(Zw = uw[Pw.keyCode]) || Zw == Lw ? tw && Pw.shiftKey && nw(sw[ew + YD(Lw, Pw, !0)]) && (Qw = !0) : (nw(sw[ew + YD(Zw, Pw, !0)]) || Pw.shiftKey && (gw = jw[Pw.keyCode]) != Lw && gw != Zw && nw(sw[ew + YD(gw, Pw, !1)])) && (Qw = !0), !Qw && nw(sw._any) && (Qw = !0)), hw && (Qw = !0), Qw && Ew && Pw.stopPropagation(), yD = null, Qw
    }
    class OD {
      constructor(ww, Pw, Uw, Fw, Dw) {
        this.className = ww, this.left = Pw, this.top = Uw, this.width = Fw, this.height = Dw
      }
      draw() {
        let ww = document.createElement("div");
        return ww.className = this.className, this.adjust(ww), ww
      }
      update(ww, Pw) {
        return Pw.className == this.className && (this.adjust(ww), !0)
      }
      adjust(ww) {
        ww.style.left = this.left + "px", ww.style.top = this.top + "px", null != this.width && (ww.style.width = this.width + "px"), ww.style.height = this.height + "px"
      }
      eq(ww) {
        return this.left == ww.left && this.top == ww.top && this.width == ww.width && this.height == ww.height && this.className == ww.className
      }
      static forRange(ww, Pw, Uw) {
        if (Uw.empty) {
          let Fw = ww.coordsAtPos(Uw.head, Uw.assoc || 1);
          if (!Fw) return [];
          let Dw = cD(ww);
          return [new OD(Pw, Fw.left - Dw.left, Fw.top - Dw.top, null, Fw.bottom - Fw.top)]
        }
        return function(ww, Pw, Uw) {
          if (Uw.to <= ww.viewport.from || Uw.from >= ww.viewport.to) return [];
          let Fw = Math.max(Uw.from, ww.viewport.from),
            Dw = Math.min(Uw.to, ww.viewport.to),
            uw = ww.textDirection == KP.LTR,
            jw = ww.contentDOM,
            pw = jw.getBoundingClientRect(),
            ow = cD(ww),
            Lw = jw.querySelector(".cm-line"),
            Kw = Lw && window.getComputedStyle(Lw),
            tw = pw.left + (Kw ? parseInt(Kw.paddingLeft) + Math.min(0, parseInt(Kw.textIndent)) : 0),
            ew = pw.right - (Kw ? parseInt(Kw.paddingRight) : 0),
            Qw = OU(ww, Fw, 1),
            hw = OU(ww, Dw, -1),
            Ew = Qw.type == Bw.Text ? Qw : null,
            Zw = hw.type == Bw.Text ? hw : null;
          Ew && (ww.lineWrapping || Qw.widgetLineBreaks) && (Ew = TD(ww, Fw, 1, Ew));
          Zw && (ww.lineWrapping || hw.widgetLineBreaks) && (Zw = TD(ww, Dw, -1, Zw));
          if (Ew && Zw && Ew.from == Zw.from && Ew.to == Zw.to) return Ww(nw(Uw.from, Uw.to, Ew));
          {
            let Pw = Ew ? nw(Uw.from, null, Ew) : sw(Qw, !1),
              Fw = Zw ? nw(null, Uw.to, Zw) : sw(hw, !0),
              Dw = [];
            return (Ew || Qw).to < (Zw || hw).from - (Ew && Zw ? 1 : 0) || Qw.widgetLineBreaks > 1 && Pw.bottom + ww.defaultLineHeight / 2 < Fw.top ? Dw.push(gw(tw, Pw.bottom, ew, Fw.top)) : Pw.bottom < Fw.top && ww.elementAtHeight((Pw.bottom + Fw.top) / 2).type == Bw.Text && (Pw.bottom = Fw.top = (Pw.bottom + Fw.top) / 2), Ww(Pw).concat(Dw).concat(Ww(Fw))
          }

          function gw(ww, Uw, Fw, Dw) {
            return new OD(Pw, ww - ow.left, Uw - ow.top, Math.max(0, Fw - ww), Dw - Uw)
          }

          function Ww(ww) {
            let {
              top: Pw,
              bottom: Uw,
              horizontal: Fw
            } = ww, Dw = [];
            for (let uw = 0; uw < Fw.length; uw += 2) Dw.push(gw(Fw[uw], Pw, Fw[uw + 1], Uw));
            return Dw
          }

          function nw(Pw, Uw, Fw) {
            let Dw = 1e9,
              jw = -1e9,
              pw = [];

            function ow(Pw, Uw, ow, Lw, Kw) {
              let Qw = ww.coordsAtPos(Pw, Pw == Fw.to ? -2 : 2),
                hw = ww.coordsAtPos(ow, ow == Fw.from ? 2 : -2);
              Qw && hw && (Dw = Math.min(Qw.top, hw.top, Dw), jw = Math.max(Qw.bottom, hw.bottom, jw), Kw == KP.LTR ? pw.push(uw && Uw ? tw : Qw.left, uw && Lw ? ew : hw.right) : pw.push(!uw && Lw ? tw : hw.left, !uw && Uw ? ew : Qw.right))
            }
            let Lw = null !== Pw && void 0 !== Pw ? Pw : Fw.from,
              Kw = null !== Uw && void 0 !== Uw ? Uw : Fw.to;
            for (let uw of ww.gUw)
              if (uw.to > Lw && uw.from < Kw)
                for (let Fw = Math.max(uw.from, Lw), Dw = Math.min(uw.to, Kw);;) {
                  let uw = ww.state.doc.lineAt(Fw);
                  for (let jw of ww.bidiSpans(uw)) {
                    let ww = jw.from + uw.from,
                      pw = jw.to + uw.from;
                    if (ww >= Dw) break;
                    pw > Fw && ow(Math.max(ww, Fw), null == Pw && ww <= Lw, Math.min(pw, Dw), null == Uw && pw >= Kw, jw.dir)
                  }
                  if (Fw = uw.to + 1, Fw >= Dw) break
                }
            return 0 == pw.length && ow(Lw, null == Pw, Kw, null == Uw, ww.textDirection), {
              top: Dw,
              bottom: jw,
              horizontal: pw
            }
          }

          function sw(ww, Pw) {
            let Uw = pw.top + (Pw ? ww.top : ww.bottom);
            return {
              top: Uw,
              bottom: Uw,
              horizontal: []
            }
          }
        }(ww, Pw, Uw)
      }
    }

    function cD(ww) {
      let Pw = ww.scrollDOM.getBoundingClientRect();
      return {
        left: (ww.textDirection == KP.LTR ? Pw.left : Pw.right - ww.scrollDOM.clientWidth * ww.scaleX) - ww.scrollDOM.scrollLeft * ww.scaleX,
        top: Pw.top - ww.scrollDOM.scrollTop * ww.scaleY
      }
    }

    function TD(ww, Pw, Uw, Fw) {
      let Dw = ww.coordsAtPos(Pw, 2 * Uw);
      if (!Dw) return Fw;
      let uw = ww.dom.getBoundingClientRect(),
        jw = (Dw.top + Dw.bottom) / 2,
        pw = ww.posAtCoords({
          x: uw.left + 1,
          y: jw
        }),
        ow = ww.posAtCoords({
          x: uw.right - 1,
          y: jw
        });
      return null == pw || null == ow ? Fw : {
        from: Math.max(Fw.from, Math.min(pw, ow)),
        to: Math.min(Fw.to, Math.max(pw, ow))
      }
    }
    class JD {
      constructor(ww, Pw) {
        this.view = ww, this.layer = Pw, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = {
          read: this.measure.bind(this),
          write: this.draw.bind(this)
        }, this.dom = ww.scrollDOM.appendChild(document.createElement("div")), this.dom.classList.add("cm-layer"), Pw.above && this.dom.classList.add("cm-layer-above"), Pw.class && this.dom.classList.add(Pw.class), this.scale(), this.dom.setAttribute("aria-hidden", "true"), this.setOrder(ww.state), ww.requestMeasure(this.measureReq), Pw.mount && Pw.mount(this.dom, ww)
      }
      update(ww) {
        ww.startState.facet(VD) != ww.state.facet(VD) && this.setOrder(ww.state), (this.layer.update(ww, this.dom) || ww.geometryChanged) && (this.scale(), ww.view.requestMeasure(this.measureReq))
      }
      docViewUpdate(ww) {
        !1 !== this.layer.updateOnDocViewUpdate && ww.requestMeasure(this.measureReq)
      }
      setOrder(ww) {
        let Pw = 0,
          Uw = ww.facet(VD);
        for (; Pw < Uw.length && Uw[Pw] != this.layer;) Pw++;
        this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - Pw)
      }
      measure() {
        return this.layer.markers(this.view)
      }
      scale() {
        let {
          scaleX: ww,
          scaleY: Pw
        } = this.view;
        ww == this.scaleX && Pw == this.scaleY || (this.scaleX = ww, this.scaleY = Pw, this.dom.style.transform = `scale(${1/ww}, ${1/Pw})`)
      }
      draw(ww) {
        if (ww.length != this.drawn.length || ww.some(((ww, Pw) => {
            return Uw = ww, Fw = this.drawn[Pw], !(Uw.constructor == Fw.constructor && Uw.eq(Fw));
            var Uw, Fw
          }))) {
          let Pw = this.dom.firstChild,
            Uw = 0;
          for (let Fw of ww) Fw.update && Pw && Fw.constructor && this.drawn[Uw].constructor && Fw.update(Pw, this.drawn[Uw]) ? (Pw = Pw.nextSibling, Uw++) : this.dom.insertBefore(Fw.draw(), Pw);
          for (; Pw;) {
            let ww = Pw.nextSibling;
            Pw.remove(), Pw = ww
          }
          this.drawn = ww, lw.webkit && (this.dom.style.display = this.dom.firstChild ? "" : "none")
        }
      }
      destroy() {
        this.layer.destroy && this.layer.destroy(this.dom, this.view), this.dom.remove()
      }
    }
    const VD = Fw.p.define();

    function rD(ww) {
      return [XP.define((Pw => new JD(Pw, ww))), VD.of(ww)]
    }
    const ID = Fw.p.define({
      combine: ww => (0, Fw.X)(ww, {
        cursorBlinkRate: 1200,
        drawRangeCursor: !0,
        iosSelectionHandles: !0
      }, {
        cursorBlinkRate: (ww, Pw) => Math.min(ww, Pw),
        drawRangeCursor: (ww, Pw) => ww || Pw
      })
    });

    function XD() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [ID.of(ww), bD, Pu, Uu, yP.of(!0)]
    }

    function ND(ww) {
      return ww.startState.facet(ID) != ww.state.facet(ID)
    }
    const bD = rD({
      above: !0,
      markers(ww) {
        let {
          state: Pw
        } = ww, Uw = Pw.facet(ID), Dw = [];
        for (let uw of Pw.selection.Le) {
          let jw = uw == Pw.selection.main;
          if (uw.empty || Uw.drawRangeCursor && !(jw && lw.ios && Uw.iosSelectionHandles)) {
            let Pw = jw ? "cm-cursor cm-cursor-primary" : "cm-cursor cm-cursor-secondary",
              Uw = uw.empty ? uw : Fw.j.cursor(uw.head, uw.assoc);
            for (let Fw of OD.forRange(ww, Pw, Uw)) Dw.push(Fw)
          }
        }
        return Dw
      },
      update(ww, Pw) {
        ww.transactions.some((ww => ww.selection)) && (Pw.style.animationName = "cm-blink" == Pw.style.animationName ? "cm-blink2" : "cm-blink");
        let Uw = ND(ww);
        return Uw && wu(ww.state, Pw), ww.docChanged || ww.selectionSet || Uw
      },
      mount(ww, Pw) {
        wu(Pw.state, ww)
      },
      class: "cm-cursorLayer"
    });

    function wu(ww, Pw) {
      Pw.style.animationDuration = ww.facet(ID).cursorBlinkRate + "ms"
    }
    const Pu = rD({
        above: !1,
        markers(ww) {
          let Pw = [],
            {
              main: Uw,
              Le: Dw
            } = ww.state.selection;
          for (let Fw of Dw)
            if (!Fw.empty)
              for (let Uw of OD.forRange(ww, "cm-selectionBackground", Fw)) Pw.push(Uw);
          if (lw.ios && !Uw.empty && ww.state.facet(ID).iosSelectionHandles) {
            for (let Dw of OD.forRange(ww, "cm-selectionHandle cm-selectionHandle-start", Fw.j.cursor(Uw.from, 1))) Pw.push(Dw);
            for (let Dw of OD.forRange(ww, "cm-selectionHandle cm-selectionHandle-end", Fw.j.cursor(Uw.to, 1))) Pw.push(Dw)
          }
          return Pw
        },
        update: (ww, Pw) => ww.docChanged || ww.selectionSet || ww.viewportChanged || ND(ww),
        class: "cm-selectionLayer"
      }),
      Uu = Fw.u.highest(qD.theme({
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
      Fu = Fw.H.define({
        map: (ww, Pw) => null == ww ? null : Pw.mapPos(ww)
      }),
      Du = Fw.K.define({
        create: () => null,
        update: (ww, Pw) => (null != ww && (ww = Pw.changes.mapPos(ww)), Pw.effects.reduce(((ww, Pw) => Pw.is(Fu) ? Pw.value : ww), ww))
      }),
      uu = XP.fromClass(class {
        constructor(ww) {
          this.view = ww, this.cursor = null, this.measureReq = {
            read: this.readPos.bind(this),
            write: this.drawCursor.bind(this)
          }
        }
        update(ww) {
          var Pw;
          let Uw = ww.state.field(Du);
          null == Uw ? null != this.cursor && (null === (Pw = this.cursor) || void 0 === Pw || Pw.remove(), this.cursor = null) : (this.cursor || (this.cursor = this.view.scrollDOM.appendChild(document.createElement("div")), this.cursor.className = "cm-dropCursor"), (ww.startState.field(Du) != Uw || ww.docChanged || ww.geometryChanged) && this.view.requestMeasure(this.measureReq))
        }
        readPos() {
          let {
            view: ww
          } = this, Pw = ww.state.field(Du), Uw = null != Pw && ww.coordsAtPos(Pw);
          if (!Uw) return null;
          let Fw = ww.scrollDOM.getBoundingClientRect();
          return {
            left: Uw.left - Fw.left + ww.scrollDOM.scrollLeft * ww.scaleX,
            top: Uw.top - Fw.top + ww.scrollDOM.scrollTop * ww.scaleY,
            height: Uw.bottom - Uw.top
          }
        }
        drawCursor(ww) {
          if (this.cursor) {
            let {
              scaleX: Pw,
              scaleY: Uw
            } = this.view;
            ww ? (this.cursor.style.left = ww.left / Pw + "px", this.cursor.style.top = ww.top / Uw + "px", this.cursor.style.height = ww.height / Uw + "px") : this.cursor.style.left = "-100000px"
          }
        }
        destroy() {
          this.cursor && this.cursor.remove()
        }
        setDropPos(ww) {
          this.view.state.field(Du) != ww && this.view.dispatch({
            effects: Fu.of(ww)
          })
        }
      }, {
        eventObservers: {
          dragover(ww) {
            this.setDropPos(this.view.posAtCoords({
              x: ww.clientX,
              y: ww.clientY
            }))
          },
          dragleave(ww) {
            ww.target != this.view.contentDOM && this.view.contentDOM.contains(ww.relatedTarget) || this.setDropPos(null)
          },
          dragend() {
            this.setDropPos(null)
          },
          drop() {
            this.setDropPos(null)
          }
        }
      });

    function ju() {
      return [Du, uu]
    }

    function pu(ww, Pw, Uw, Fw, Dw) {
      Pw.lastIndex = 0;
      for (let uw, jw = ww.iterRange(Uw, Fw), pw = Uw; !jw.next().done; pw += jw.value.length)
        if (!jw.lineBreak)
          for (; uw = Pw.exec(jw.value);) Dw(pw + uw.index, uw)
    }
    class ou {
      constructor(ww) {
        const {
          regexp: Pw,
          decoration: Uw,
          decorate: Fw,
          boundary: Dw,
          maxLength: uw = 1e3
        } = ww;
        if (!Pw.global) throw new RangeError("The regular expression given to MatchDecorator should have its 'g' flag set");
        if (this.regexp = Pw, Fw) this.addMatch = (ww, Pw, Uw, Dw) => Fw(Dw, Uw, Uw + ww[0].length, ww, Pw);
        else if ("function" == typeof Uw) this.addMatch = (ww, Pw, Fw, Dw) => {
          let uw = Uw(ww, Pw, Fw);
          uw && Dw(Fw, Fw + ww[0].length, uw)
        };
        else {
          if (!Uw) throw new RangeError("Either 'decorate' or 'decoration' should be provided to MatchDecorator");
          this.addMatch = (ww, Pw, Fw, Dw) => Dw(Fw, Fw + ww[0].length, Uw)
        }
        this.boundary = Dw, this.maxLength = uw
      }
      createDeco(ww) {
        let Pw = new Fw.y,
          Uw = Pw.add.bind(Pw);
        for (let {
            from: Fw,
            to: Dw
          }
          of
          function(ww, Pw) {
            let Uw = ww.gUw;
            if (1 == Uw.length && Uw[0].from == ww.viewport.from && Uw[0].to == ww.viewport.to) return Uw;
            let Fw = [];
            for (let {
                from: Dw,
                to: uw
              }
              of Uw) Dw = Math.max(ww.state.doc.lineAt(Dw).from, Dw - Pw), uw = Math.min(ww.state.doc.lineAt(uw).to, uw + Pw), Fw.length && Fw[Fw.length - 1].to >= Dw ? Fw[Fw.length - 1].to = uw : Fw.push({
              from: Dw,
              to: uw
            });
            return Fw
          }(ww, this.maxLength)) pu(ww.state.doc, this.regexp, Fw, Dw, ((Pw, Fw) => this.addMatch(Fw, ww, Pw, Uw)));
        return Pw.finish()
      }
      updateDeco(ww, Pw) {
        let Uw = 1e9,
          Fw = -1;
        return ww.docChanged && ww.changes.iterChanges(((Pw, Dw, uw, jw) => {
          jw >= ww.view.viewport.from && uw <= ww.view.viewport.to && (Uw = Math.min(uw, Uw), Fw = Math.max(jw, Fw))
        })), ww.viewportMoved || Fw - Uw > 1e3 ? this.createDeco(ww.view) : Fw > -1 ? this.updateRange(ww.view, Pw.map(ww.changes), Uw, Fw) : Pw
      }
      updateRange(ww, Pw, Uw, Fw) {
        for (let Dw of ww.gUw) {
          let uw = Math.max(Dw.from, Uw),
            jw = Math.min(Dw.to, Fw);
          if (jw >= uw) {
            let Uw = ww.state.doc.lineAt(uw),
              Fw = Uw.to < jw ? ww.state.doc.lineAt(jw) : Uw,
              pw = Math.max(Dw.from, Uw.from),
              ow = Math.min(Dw.to, Fw.to);
            if (this.boundary) {
              for (; uw > Uw.from; uw--)
                if (this.boundary.test(Uw.text[uw - 1 - Uw.from])) {
                  pw = uw;
                  break
                } for (; jw < Fw.to; jw++)
                if (this.boundary.test(Fw.text[jw - Fw.from])) {
                  ow = jw;
                  break
                }
            }
            let Lw, Kw = [],
              tw = (ww, Pw, Uw) => Kw.push(Uw.range(ww, Pw));
            if (Uw == Fw)
              for (this.regexp.lastIndex = pw - Uw.from;
                (Lw = this.regexp.exec(Uw.text)) && Lw.index < ow - Uw.from;) this.addMatch(Lw, ww, Lw.index + Uw.from, tw);
            else pu(ww.state.doc, this.regexp, pw, ow, ((Pw, Uw) => this.addMatch(Uw, ww, Pw, tw)));
            Pw = Pw.update({
              filterFrom: pw,
              filterTo: ow,
              filter: (ww, Pw) => ww < pw || Pw > ow,
              add: Kw
            })
          }
        }
        return Pw
      }
    }
    const Lu = null != /x/.unicode ? "gu" : "g",
      Ku = new RegExp("[\0-\b\n-\x1f\x7f-\x9f\xad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]", Lu),
      tu = {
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
    let eu = null;
    const Qu = Fw.p.define({
      combine(ww) {
        let Pw = (0, Fw.X)(ww, {
          render: null,
          specialChars: Ku,
          addSpecialChars: null
        });
        return (Pw.replaceTabs = ! function() {
          var ww;
          if (null == eu && "undefined" != typeof document && document.body) {
            let Pw = document.body.style;
            eu = null != (null !== (ww = Pw.tabSize) && void 0 !== ww ? ww : Pw.MozTabSize)
          }
          return eu || !1
        }()) && (Pw.specialChars = new RegExp("\t|" + Pw.specialChars.source, Lu)), Pw.addSpecialChars && (Pw.specialChars = new RegExp(Pw.specialChars.source + "|" + Pw.addSpecialChars.source, Lu)), Pw
      }
    });

    function hu() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Qu.of(ww), Eu || (Eu = XP.fromClass(class {
        constructor(ww) {
          this.view = ww, this.cD = zw.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(ww.state.facet(Qu)), this.cD = this.decorator.createDeco(ww)
        }
        makeDecorator(ww) {
          return new ou({
            regexp: ww.specialChars,
            decoration: (Pw, Uw, Dw) => {
              let {
                doc: uw
              } = Uw.state, jw = (0, Fw.R)(Pw[0], 0);
              if (9 == jw) {
                let ww = uw.lineAt(Dw),
                  Pw = Uw.state.tabSize,
                  jw = (0, Fw.Y)(ww.text, Pw, Dw - ww.from);
                return zw.replace({
                  widget: new gu((Pw - jw % Pw) * this.view.defaultCharacterWidth / this.view.scaleX)
                })
              }
              return this.decorationCache[jw] || (this.decorationCache[jw] = zw.replace({
                widget: new Zu(ww, jw)
              }))
            },
            boundary: ww.replaceTabs ? void 0 : /[^]/
          })
        }
        update(ww) {
          let Pw = ww.state.facet(Qu);
          ww.startState.facet(Qu) != Pw ? (this.decorator = this.makeDecorator(Pw), this.cD = this.decorator.createDeco(ww.view)) : this.cD = this.decorator.updateDeco(ww, this.cD)
        }
      }, {
        cD: ww => ww.cD
      }))]
    }
    let Eu = null;
    class Zu extends fw {
      constructor(ww, Pw) {
        super(), this.options = ww, this.code = Pw
      }
      eq(ww) {
        return ww.code == this.code
      }
      toDOM(ww) {
        let Pw = function(ww) {
            return ww >= 32 ? "\u2022" : 10 == ww ? "\u2424" : String.fromCharCode(9216 + ww)
          }(this.code),
          Uw = ww.state.phrase("Control character") + " " + (tu[this.code] || "0x" + this.code.toString(16)),
          Fw = this.options.render && this.options.render(this.code, Uw, Pw);
        if (Fw) return Fw;
        let Dw = document.createElement("span");
        return Dw.textContent = Pw, Dw.title = Uw, Dw.setAttribute("aria-label", Uw), Dw.className = "cm-specialChar", Dw
      }
      ignoreEvent() {
        return !1
      }
    }
    class gu extends fw {
      constructor(ww) {
        super(), this.width = ww
      }
      eq(ww) {
        return ww.width == this.width
      }
      toDOM() {
        let ww = document.createElement("span");
        return ww.textContent = "\t", ww.className = "cm-tab", ww.style.width = this.width + "px", ww
      }
      ignoreEvent() {
        return !1
      }
    }

    function Wu() {
      return su
    }
    const nu = zw.line({
        class: "cm-activeLine"
      }),
      su = XP.fromClass(class {
        constructor(ww) {
          this.cD = this.getDeco(ww)
        }
        update(ww) {
          (ww.docChanged || ww.selectionSet) && (this.cD = this.getDeco(ww.view))
        }
        getDeco(ww) {
          let Pw = -1,
            Uw = [];
          for (let Fw of ww.state.selection.Le) {
            let Dw = ww.lineBlockAt(Fw.head);
            Dw.from > Pw && (Uw.push(nu.range(Dw.from)), Pw = Dw.from)
          }
          return zw.set(Uw)
        }
      }, {
        cD: ww => ww.cD
      });
    class au extends fw {
      constructor(ww) {
        super(), this.content = ww
      }
      toDOM(ww) {
        let Pw = document.createElement("span");
        return Pw.className = "cm-placeholder", Pw.style.pointerEvents = "none", Pw.appendChild("string" == typeof this.content ? document.createTextNode(this.content) : "function" == typeof this.content ? this.content(ww) : this.content.cloneNode(!0)), Pw.setAttribute("aria-hidden", "true"), Pw
      }
      coordsAt(ww) {
        let Pw = ww.firstChild ? Rw(ww.firstChild) : [];
        if (!Pw.length) return null;
        let Uw = window.getComputedStyle(ww.parentNode),
          Fw = Iw(Pw[0], "rtl" != Uw.direction),
          Dw = parseInt(Uw.lineHeight);
        return Fw.bottom - Fw.top > 1.5 * Dw ? {
          left: Fw.left,
          right: Fw.right,
          top: Fw.top,
          bottom: Fw.top + Dw
        } : Fw
      }
      ignoreEvent() {
        return !1
      }
    }

    function Au(ww) {
      let Pw = XP.fromClass(class {
        constructor(Pw) {
          this.view = Pw, this.placeholder = ww ? zw.set([zw.widget({
            widget: new au(ww),
            side: 1
          }).range(0)]) : zw.none
        }
        get cD() {
          return this.view.state.doc.length ? zw.none : this.placeholder
        }
      }, {
        cD: ww => ww.cD
      });
      return "string" == typeof ww ? [Pw, qD.contentAttributes.of({
        "aria-placeholder": ww
      })] : Pw
    }
    const lu = 2e3;

    function du(ww, Pw) {
      let Uw = ww.posAtCoords({
          x: Pw.clientX,
          y: Pw.clientY
        }, !1),
        Dw = ww.state.doc.lineAt(Uw),
        uw = Uw - Dw.from,
        jw = uw > lu ? -1 : uw == Dw.length ? function(ww, Pw) {
          let Uw = ww.coordsAtPos(ww.viewport.from);
          return Uw ? Math.round(Math.abs((Uw.left - Pw) / ww.defaultCharacterWidth)) : -1
        }(ww, Pw.clientX) : (0, Fw.Y)(Dw.text, ww.state.tabSize, Uw - Dw.from);
      return {
        line: Dw.number,
        col: jw,
        off: uw
      }
    }

    function Hu(ww, Pw) {
      let Uw = du(ww, Pw),
        Dw = ww.state.selection;
      return Uw ? {
        update(ww) {
          if (ww.docChanged) {
            let Pw = ww.changes.mapPos(ww.startState.doc.line(Uw.line).from),
              Fw = ww.state.doc.lineAt(Pw);
            Uw = {
              line: Fw.number,
              col: Uw.col,
              off: Math.min(Uw.off, Fw.length)
            }, Dw = Dw.map(ww.changes)
          }
        },
        get(Pw, uw, jw) {
          let pw = du(ww, Pw);
          if (!pw) return Dw;
          let ow = function(ww, Pw, Uw) {
            let Dw = Math.min(Pw.line, Uw.line),
              uw = Math.max(Pw.line, Uw.line),
              jw = [];
            if (Pw.off > lu || Uw.off > lu || Pw.col < 0 || Uw.col < 0) {
              let pw = Math.min(Pw.off, Uw.off),
                ow = Math.max(Pw.off, Uw.off);
              for (let Pw = Dw; Pw <= uw; Pw++) {
                let Uw = ww.doc.line(Pw);
                Uw.length <= ow && jw.push(Fw.j.range(Uw.from + pw, Uw.to + ow))
              }
            } else {
              let pw = Math.min(Pw.col, Uw.col),
                ow = Math.max(Pw.col, Uw.col);
              for (let Pw = Dw; Pw <= uw; Pw++) {
                let Uw = ww.doc.line(Pw),
                  Dw = (0, Fw.bb)(Uw.text, pw, ww.tabSize, !0);
                if (Dw < 0) jw.push(Fw.j.cursor(Uw.to));
                else {
                  let Pw = (0, Fw.bb)(Uw.text, ow, ww.tabSize);
                  jw.push(Fw.j.range(Uw.from + Dw, Uw.from + Pw))
                }
              }
            }
            return jw
          }(ww.state, Uw, pw);
          return ow.length ? jw ? Fw.j.create(ow.concat(Dw.Le)) : Fw.j.create(ow) : Dw
        }
      } : null
    }

    function qu(ww) {
      let Pw = (null === ww || void 0 === ww ? void 0 : ww.eventFilter) || (ww => ww.altKey && 0 == ww.button);
      return qD.mouseSelectionStyle.of(((ww, Uw) => Pw(Uw) ? Hu(ww, Uw) : null))
    }
    const Mu = {
        Alt: [18, ww => !!ww.altKey],
        Control: [17, ww => !!ww.ctrlKey],
        Shift: [16, ww => !!ww.shiftKey],
        Meta: [91, ww => !!ww.metaKey]
      },
      mu = {
        style: "cursor: crosshair"
      };

    function fu() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        [Pw, Uw] = Mu[ww.key || "Alt"],
        Fw = XP.fromClass(class {
          constructor(ww) {
            this.view = ww, this.isDown = !1
          }
          set(ww) {
            this.isDown != ww && (this.isDown = ww, this.view.update([]))
          }
        }, {
          eventObservers: {
            keydown(ww) {
              this.set(ww.keyCode == Pw || Uw(ww))
            },
            keyup(ww) {
              ww.keyCode != Pw && Uw(ww) || this.set(!1)
            },
            mousemove(ww) {
              this.set(Uw(ww))
            }
          }
        });
      return [Fw, qD.contentAttributes.of((ww => {
        var Pw;
        return (null === (Pw = ww.plugin(Fw)) || void 0 === Pw ? void 0 : Pw.isDown) ? mu : null
      }))]
    }
    const Bu = "-10000px";
    class zu {
      constructor(ww, Pw, Uw, Fw) {
        this.facet = Pw, this.createTooltipView = Uw, this.removeTooltipView = Fw, this.input = ww.state.facet(Pw), this.tooltips = this.input.filter((ww => ww));
        let Dw = null;
        this.tooltipViews = this.tooltips.map((ww => Dw = Uw(ww, Dw)))
      }
      update(ww, Pw) {
        var Uw;
        let Fw = ww.state.facet(this.facet),
          Dw = Fw.filter((ww => ww));
        if (Fw === this.input) {
          for (let Pw of this.tooltipViews) Pw.update && Pw.update(ww);
          return !1
        }
        let uw = [],
          jw = Pw ? [] : null;
        for (let pw = 0; pw < Dw.length; pw++) {
          let Uw = Dw[pw],
            Fw = -1;
          if (Uw) {
            for (let ww = 0; ww < this.tooltips.length; ww++) {
              let Pw = this.tooltips[ww];
              Pw && Pw.create == Uw.create && (Fw = ww)
            }
            if (Fw < 0) uw[pw] = this.createTooltipView(Uw, pw ? uw[pw - 1] : null), jw && (jw[pw] = !!Uw.above);
            else {
              let Uw = uw[pw] = this.tooltipViews[Fw];
              jw && (jw[pw] = Pw[Fw]), Uw.update && Uw.update(ww)
            }
          }
        }
        for (let pw of this.tooltipViews) uw.indexOf(pw) < 0 && (this.removeTooltipView(pw), null === (Uw = pw.destroy) || void 0 === Uw || Uw.call(pw));
        return Pw && (jw.forEach(((ww, Uw) => Pw[Uw] = ww)), Pw.length = jw.length), this.input = Fw, this.tooltips = Dw, this.tooltipViews = uw, !0
      }
    }

    function Yu(ww) {
      let Pw = ww.dom.ownerDocument.documentElement;
      return {
        top: 0,
        left: 0,
        bottom: Pw.clientHeight,
        right: Pw.clientWidth
      }
    }
    const Su = Fw.p.define({
        combine: ww => {
          var Pw, Uw, Fw;
          return {
            position: lw.ios ? "absolute" : (null === (Pw = ww.find((ww => ww.position))) || void 0 === Pw ? void 0 : Pw.position) || "fixed",
            parent: (null === (Uw = ww.find((ww => ww.parent))) || void 0 === Uw ? void 0 : Uw.parent) || null,
            tooltipSpace: (null === (Fw = ww.find((ww => ww.tooltipSpace))) || void 0 === Fw ? void 0 : Fw.tooltipSpace) || Yu
          }
        }
      }),
      iu = new WeakMap,
      ku = XP.fromClass(class {
        constructor(ww) {
          this.view = ww, this.above = [], this.inView = !0, this.madeAbsolute = !1, this.lastTransaction = 0, this.measureTimeout = -1;
          let Pw = ww.state.facet(Su);
          this.position = Pw.position, this.parent = Pw.parent, this.classes = ww.themeClasses, this.createContainer(), this.measureReq = {
            read: this.readMeasure.bind(this),
            write: this.writeMeasure.bind(this),
            key: this
          }, this.resizeObserver = "function" == typeof ResizeObserver ? new ResizeObserver((() => this.measureSoon())) : null, this.manager = new zu(ww, Cu, ((ww, Pw) => this.createTooltip(ww, Pw)), (ww => {
            this.resizeObserver && this.resizeObserver.unobserve(ww.dom), ww.dom.remove()
          })), this.above = this.manager.tooltips.map((ww => !!ww.above)), this.intersectionObserver = "function" == typeof IntersectionObserver ? new IntersectionObserver((ww => {
            Date.now() > this.lastTransaction - 50 && ww.length > 0 && ww[ww.length - 1].intersectionRatio < 1 && this.measureSoon()
          }), {
            threshold: [1]
          }) : null, this.observeIntersection(), ww.win.addEventListener("resize", this.measureSoon = this.measureSoon.bind(this)), this.maybeMeasure()
        }
        createContainer() {
          this.parent ? (this.container = document.createElement("div"), this.container.style.position = "relative", this.container.className = this.view.themeClasses, this.parent.appendChild(this.container)) : this.container = this.view.dom
        }
        observeIntersection() {
          if (this.intersectionObserver) {
            this.intersectionObserver.disconnect();
            for (let ww of this.manager.tooltipViews) this.intersectionObserver.observe(ww.dom)
          }
        }
        measureSoon() {
          this.measureTimeout < 0 && (this.measureTimeout = setTimeout((() => {
            this.measureTimeout = -1, this.maybeMeasure()
          }), 50))
        }
        update(ww) {
          ww.transactions.length && (this.lastTransaction = Date.now());
          let Pw = this.manager.update(ww, this.above);
          Pw && this.observeIntersection();
          let Uw = Pw || ww.geometryChanged,
            Fw = ww.state.facet(Su);
          if (Fw.position != this.position && !this.madeAbsolute) {
            this.position = Fw.position;
            for (let ww of this.manager.tooltipViews) ww.dom.style.position = this.position;
            Uw = !0
          }
          if (Fw.parent != this.parent) {
            this.parent && this.container.remove(), this.parent = Fw.parent, this.createContainer();
            for (let ww of this.manager.tooltipViews) this.container.appendChild(ww.dom);
            Uw = !0
          } else this.parent && this.view.themeClasses != this.classes && (this.classes = this.container.className = this.view.themeClasses);
          Uw && this.maybeMeasure()
        }
        createTooltip(ww, Pw) {
          let Uw = ww.create(this.view),
            Fw = Pw ? Pw.dom : null;
          if (Uw.dom.classList.add("cm-tooltip"), ww.arrow && !Uw.dom.querySelector(".cm-tooltip > .cm-tooltip-arrow")) {
            let ww = document.createElement("div");
            ww.className = "cm-tooltip-arrow", Uw.dom.appendChild(ww)
          }
          return Uw.dom.style.position = this.position, Uw.dom.style.top = Bu, Uw.dom.style.left = "0px", this.container.insertBefore(Uw.dom, Fw), Uw.mount && Uw.mount(this.view), this.resizeObserver && this.resizeObserver.observe(Uw.dom), Uw
        }
        destroy() {
          var ww, Pw, Uw;
          this.view.win.removeEventListener("resize", this.measureSoon);
          for (let Fw of this.manager.tooltipViews) Fw.dom.remove(), null === (ww = Fw.destroy) || void 0 === ww || ww.call(Fw);
          this.parent && this.container.remove(), null === (Pw = this.resizeObserver) || void 0 === Pw || Pw.disconnect(), null === (Uw = this.intersectionObserver) || void 0 === Uw || Uw.disconnect(), clearTimeout(this.measureTimeout)
        }
        readMeasure() {
          let ww = 1,
            Pw = 1,
            Uw = !1;
          if ("fixed" == this.position && this.manager.tooltipViews.length) {
            let {
              dom: ww
            } = this.manager.tooltipViews[0];
            if (lw.safari) {
              let Pw = ww.getBoundingClientRect();
              Uw = Math.abs(Pw.top + 1e4) > 1 || Math.abs(Pw.left) > 1
            } else Uw = !!ww.offsetParent && ww.offsetParent != this.container.ownerDocument.body
          }
          if (Uw || "absolute" == this.position)
            if (this.parent) {
              let Uw = this.parent.getBoundingClientRect();
              Uw.width && Uw.height && (ww = Uw.width / this.parent.offsetWidth, Pw = Uw.height / this.parent.offsetHeight)
            } else({
              scaleX: ww,
              scaleY: Pw
            } = this.view.viewState);
          let Fw = this.view.scrollDOM.getBoundingClientRect(),
            Dw = oU(this.view);
          return {
            visible: {
              left: Fw.left + Dw.left,
              top: Fw.top + Dw.top,
              right: Fw.right - Dw.right,
              bottom: Fw.bottom - Dw.bottom
            },
            parent: this.parent ? this.container.getBoundingClientRect() : this.view.dom.getBoundingClientRect(),
            pos: this.manager.tooltips.map(((ww, Pw) => {
              let Uw = this.manager.tooltipViews[Pw];
              return Uw.getCoords ? Uw.getCoords(ww.pos) : this.view.coordsAtPos(ww.pos)
            })),
            size: this.manager.tooltipViews.map((ww => {
              let {
                dom: Pw
              } = ww;
              return Pw.getBoundingClientRect()
            })),
            space: this.view.state.facet(Su).tooltipSpace(this.view),
            scaleX: ww,
            scaleY: Pw,
            makeAbsolute: Uw
          }
        }
        writeMeasure(ww) {
          var Pw;
          if (ww.makeAbsolute) {
            this.madeAbsolute = !0, this.position = "absolute";
            for (let ww of this.manager.tooltipViews) ww.dom.style.position = "absolute"
          }
          let {
            visible: Uw,
            space: Fw,
            scaleX: Dw,
            scaleY: uw
          } = ww, jw = [];
          for (let pw = 0; pw < this.manager.tooltips.length; pw++) {
            let ow = this.manager.tooltips[pw],
              Lw = this.manager.tooltipViews[pw],
              {
                dom: Kw
              } = Lw,
              tw = ww.pos[pw],
              ew = ww.size[pw];
            if (!tw || !1 !== ow.clip && (tw.bottom <= Math.max(Uw.top, Fw.top) || tw.top >= Math.min(Uw.bottom, Fw.bottom) || tw.right < Math.max(Uw.left, Fw.left) - .1 || tw.left > Math.min(Uw.right, Fw.right) + .1)) {
              Kw.style.top = Bu;
              continue
            }
            let Qw = ow.arrow ? Lw.dom.querySelector(".cm-tooltip-arrow") : null,
              hw = Qw ? 7 : 0,
              Ew = ew.right - ew.left,
              Zw = null !== (Pw = iu.get(Lw)) && void 0 !== Pw ? Pw : ew.bottom - ew.top,
              gw = Lw.offset || vu,
              Ww = this.view.textDirection == KP.LTR,
              nw = ew.width > Fw.right - Fw.left ? Ww ? Fw.left : Fw.right - ew.width : Ww ? Math.max(Fw.left, Math.min(tw.left - (Qw ? 14 : 0) + gw.x, Fw.right - Ew)) : Math.min(Math.max(Fw.left, tw.left - Ew + (Qw ? 14 : 0) - gw.x), Fw.right - Ew),
              sw = this.above[pw];
            !ow.strictSide && (sw ? tw.top - Zw - hw - gw.y < Fw.top : tw.bottom + Zw + hw + gw.y > Fw.bottom) && sw == Fw.bottom - tw.bottom > tw.top - Fw.top && (sw = this.above[pw] = !sw);
            let aw = (sw ? tw.top - Fw.top : Fw.bottom - tw.bottom) - hw;
            if (aw < Zw && !1 !== Lw.resize) {
              if (aw < this.view.defaultLineHeight) {
                Kw.style.top = Bu;
                continue
              }
              iu.set(Lw, Zw), Kw.style.height = (Zw = aw) / uw + "px"
            } else Kw.style.height && (Kw.style.height = "");
            let Aw = sw ? tw.top - Zw - hw - gw.y : tw.bottom + hw + gw.y,
              lw = nw + Ew;
            if (!0 !== Lw.overlap)
              for (let ww of jw) ww.left < lw && ww.right > nw && ww.top < Aw + Zw && ww.bottom > Aw && (Aw = sw ? ww.top - Zw - 2 - hw : ww.bottom + hw + 2);
            if ("absolute" == this.position ? (Kw.style.top = (Aw - ww.parent.top) / uw + "px", xu(Kw, (nw - ww.parent.left) / Dw)) : (Kw.style.top = Aw / uw + "px", xu(Kw, nw / Dw)), Qw) {
              let ww = tw.left + (Ww ? gw.x : -gw.x) - (nw + 14 - 7);
              Qw.style.left = ww / Dw + "px"
            }!0 !== Lw.overlap && jw.push({
              left: nw,
              top: Aw,
              right: lw,
              bottom: Aw + Zw
            }), Kw.classList.toggle("cm-tooltip-above", sw), Kw.classList.toggle("cm-tooltip-below", !sw), Lw.positioned && Lw.positioned(ww.space)
          }
        }
        maybeMeasure() {
          if (this.manager.tooltips.length && (this.view.inView && this.view.requestMeasure(this.measureReq), this.inView != this.view.inView && (this.inView = this.view.inView, !this.inView)))
            for (let ww of this.manager.tooltipViews) ww.dom.style.top = Bu
        }
      }, {
        eventObservers: {
          scroll() {
            this.maybeMeasure()
          }
        }
      });

    function xu(ww, Pw) {
      let Uw = parseInt(ww.style.left, 10);
      (isNaN(Uw) || Math.abs(Pw - Uw) > 1) && (ww.style.left = Pw + "px")
    }
    const Gu = qD.baseTheme({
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
      vu = {
        x: 0,
        y: 0
      },
      Cu = Fw.p.define({
        enables: [ku, Gu]
      }),
      yu = Fw.p.define({
        combine: ww => ww.reduce(((ww, Pw) => ww.concat(Pw)), [])
      });
    class Ru {
      static create(ww) {
        return new Ru(ww)
      }
      constructor(ww) {
        this.view = ww, this.mounted = !1, this.dom = document.createElement("div"), this.dom.classList.add("cm-tooltip-hover"), this.manager = new zu(ww, yu, ((ww, Pw) => this.createHostedView(ww, Pw)), (ww => ww.dom.remove()))
      }
      createHostedView(ww, Pw) {
        let Uw = ww.create(this.view);
        return Uw.dom.classList.add("cm-tooltip-section"), this.dom.insertBefore(Uw.dom, Pw ? Pw.dom.nextSibling : this.dom.firstChild), this.mounted && Uw.mount && Uw.mount(this.view), Uw
      }
      mount(ww) {
        for (let Pw of this.manager.tooltipViews) Pw.mount && Pw.mount(ww);
        this.mounted = !0
      }
      positioned(ww) {
        for (let Pw of this.manager.tooltipViews) Pw.positioned && Pw.positioned(ww)
      }
      update(ww) {
        this.manager.update(ww)
      }
      destroy() {
        var ww;
        for (let Pw of this.manager.tooltipViews) null === (ww = Pw.destroy) || void 0 === ww || ww.call(Pw)
      }
      passProp(ww) {
        let Pw;
        for (let Uw of this.manager.tooltipViews) {
          let Fw = Uw[ww];
          if (void 0 !== Fw)
            if (void 0 === Pw) Pw = Fw;
            else if (Pw !== Fw) return
        }
        return Pw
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
    const Ou = Cu.compute([yu], (ww => {
      let Pw = ww.facet(yu);
      return 0 === Pw.length ? null : {
        pos: Math.min(...Pw.map((ww => ww.pos))),
        end: Math.max(...Pw.map((ww => {
          var Pw;
          return null !== (Pw = ww.end) && void 0 !== Pw ? Pw : ww.pos
        }))),
        create: Ru.create,
        above: Pw[0].above,
        arrow: Pw.some((ww => ww.arrow))
      }
    }));
    class cu {
      constructor(ww, Pw, Uw, Fw, Dw) {
        this.view = ww, this.source = Pw, this.field = Uw, this.setHover = Fw, this.hoverTime = Dw, this.hoverTimeout = -1, this.restartTimeout = -1, this.pending = null, this.lastMove = {
          x: 0,
          y: 0,
          target: ww.dom,
          time: 0
        }, this.checkHover = this.checkHover.bind(this), ww.dom.addEventListener("mouseleave", this.mouseleave = this.mouseleave.bind(this)), ww.dom.addEventListener("mousemove", this.mousemove = this.mousemove.bind(this))
      }
      update() {
        this.pending && (this.pending = null, clearTimeout(this.restartTimeout), this.restartTimeout = setTimeout((() => this.startHover()), 20))
      }
      get active() {
        return this.view.state.field(this.field)
      }
      checkHover() {
        if (this.hoverTimeout = -1, this.active.length) return;
        let ww = Date.now() - this.lastMove.time;
        ww < this.hoverTime ? this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime - ww) : this.startHover()
      }
      startHover() {
        clearTimeout(this.restartTimeout);
        let {
          view: ww,
          lastMove: Pw
        } = this, Uw = ww.docView.tile.nearest(Pw.target);
        if (!Uw) return;
        let Fw, Dw = 1;
        if (Uw.isWidget()) Fw = Uw.posAtStart;
        else {
          if (Fw = ww.posAtCoords(Pw), null == Fw) return;
          let Uw = ww.coordsAtPos(Fw);
          if (!Uw || Pw.y < Uw.top || Pw.y > Uw.bottom || Pw.x < Uw.left - ww.defaultCharacterWidth || Pw.x > Uw.right + ww.defaultCharacterWidth) return;
          let uw = ww.bidiSpans(ww.state.doc.lineAt(Fw)).find((ww => ww.from <= Fw && ww.to >= Fw)),
            jw = uw && uw.dir == KP.RTL ? -1 : 1;
          Dw = Pw.x < Uw.left ? -jw : jw
        }
        let uw = this.source(ww, Fw, Dw);
        if (null === uw || void 0 === uw ? void 0 : uw.then) {
          let Pw = this.pending = {
            pos: Fw
          };
          uw.then((Uw => {
            this.pending == Pw && (this.pending = null, !Uw || Array.isArray(Uw) && !Uw.length || ww.dispatch({
              effects: this.setHover.of(Array.isArray(Uw) ? Uw : [Uw])
            }))
          }), (Pw => JP(ww.state, Pw, "hover tooltip")))
        } else !uw || Array.isArray(uw) && !uw.length || ww.dispatch({
          effects: this.setHover.of(Array.isArray(uw) ? uw : [uw])
        })
      }
      get tooltip() {
        let ww = this.view.plugin(ku),
          Pw = ww ? ww.manager.tooltips.findIndex((ww => ww.create == Ru.create)) : -1;
        return Pw > -1 ? ww.manager.tooltipViews[Pw] : null
      }
      mousemove(ww) {
        var Pw, Uw;
        this.lastMove = {
          x: ww.clientX,
          y: ww.clientY,
          target: ww.target,
          time: Date.now()
        }, this.hoverTimeout < 0 && (this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime));
        let {
          active: Fw,
          tooltip: Dw
        } = this;
        if (Fw.length && Dw && ! function(ww, Pw) {
            let Uw, {
              left: Fw,
              right: Dw,
              top: uw,
              bottom: jw
            } = ww.getBoundingClientRect();
            if (Uw = ww.querySelector(".cm-tooltip-arrow")) {
              let ww = Uw.getBoundingClientRect();
              uw = Math.min(ww.top, uw), jw = Math.max(ww.bottom, jw)
            }
            return Pw.clientX >= Fw - Tu && Pw.clientX <= Dw + Tu && Pw.clientY >= uw - Tu && Pw.clientY <= jw + Tu
          }(Dw.dom, ww) || this.pending) {
          let {
            pos: Dw
          } = Fw[0] || this.pending, uw = null !== (Uw = null === (Pw = Fw[0]) || void 0 === Pw ? void 0 : Pw.end) && void 0 !== Uw ? Uw : Dw;
          (Dw == uw ? this.view.posAtCoords(this.lastMove) == Dw : function(ww, Pw, Uw, Fw, Dw) {
            let uw = ww.scrollDOM.getBoundingClientRect(),
              jw = ww.documentTop + ww.documentPadding.top + ww.contentHeight;
            if (uw.left > Fw || uw.right < Fw || uw.top > Dw || Math.min(uw.bottom, jw) < Dw) return !1;
            let pw = ww.posAtCoords({
              x: Fw,
              y: Dw
            }, !1);
            return pw >= Pw && pw <= Uw
          }(this.view, Dw, uw, ww.clientX, ww.clientY)) || (this.view.dispatch({
            effects: this.setHover.of([])
          }), this.pending = null)
        }
      }
      mouseleave(ww) {
        clearTimeout(this.hoverTimeout), this.hoverTimeout = -1;
        let {
          active: Pw
        } = this;
        if (Pw.length) {
          let {
            tooltip: Pw
          } = this;
          Pw && Pw.dom.contains(ww.relatedTarget) ? this.watchTooltipLeave(Pw.dom) : this.view.dispatch({
            effects: this.setHover.of([])
          })
        }
      }
      watchTooltipLeave(ww) {
        let Pw = Uw => {
          ww.removeEventListener("mouseleave", Pw), this.active.length && !this.view.dom.contains(Uw.relatedTarget) && this.view.dispatch({
            effects: this.setHover.of([])
          })
        };
        ww.addEventListener("mouseleave", Pw)
      }
      destroy() {
        clearTimeout(this.hoverTimeout), clearTimeout(this.restartTimeout), this.view.dom.removeEventListener("mouseleave", this.mouseleave), this.view.dom.removeEventListener("mousemove", this.mousemove)
      }
    }
    const Tu = 4;

    function Ju(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        Uw = Fw.H.define(),
        Dw = Fw.K.define({
          create: () => [],
          update(ww, Dw) {
            if (ww.length && (Pw.hideOnChange && (Dw.docChanged || Dw.selection) ? ww = [] : Pw.hideOn && (ww = ww.filter((ww => !Pw.hideOn(Dw, ww)))), Dw.docChanged)) {
              let Pw = [];
              for (let Uw of ww) {
                let ww = Dw.changes.mapPos(Uw.pos, -1, Fw.t.TrackDel);
                if (null != ww) {
                  let Fw = Object.assign(Object.create(null), Uw);
                  Fw.pos = ww, null != Fw.end && (Fw.end = Dw.changes.mapPos(Fw.end)), Pw.push(Fw)
                }
              }
              ww = Pw
            }
            for (let Pw of Dw.effects) Pw.is(Uw) && (ww = Pw.value), Pw.is(ru) && (ww = []);
            return ww
          },
          provide: ww => yu.from(ww)
        });
      return {
        active: Dw,
        extension: [Dw, XP.define((Fw => new cu(Fw, ww, Dw, Uw, Pw.hoverTime || 300))), Ou]
      }
    }

    function Vu(ww, Pw) {
      let Uw = ww.plugin(ku);
      if (!Uw) return null;
      let Fw = Uw.manager.tooltips.indexOf(Pw);
      return Fw < 0 ? null : Uw.manager.tooltipViews[Fw]
    }
    const ru = Fw.H.define();
    const Iu = Fw.p.define({
      combine(ww) {
        let Pw, Uw;
        for (let Fw of ww) Pw = Pw || Fw.topContainer, Uw = Uw || Fw.bottomContainer;
        return {
          topContainer: Pw,
          bottomContainer: Uw
        }
      }
    });

    function Xu(ww, Pw) {
      let Uw = ww.plugin(Nu),
        Fw = Uw ? Uw.specs.indexOf(Pw) : -1;
      return Fw > -1 ? Uw.panels[Fw] : null
    }
    const Nu = XP.fromClass(class {
      constructor(ww) {
        this.input = ww.state.facet(Pj), this.specs = this.input.filter((ww => ww)), this.panels = this.specs.map((Pw => Pw(ww)));
        let Pw = ww.state.facet(Iu);
        this.top = new bu(ww, !0, Pw.topContainer), this.bottom = new bu(ww, !1, Pw.bottomContainer), this.top.sync(this.panels.filter((ww => ww.top))), this.bottom.sync(this.panels.filter((ww => !ww.top)));
        for (let Uw of this.panels) Uw.dom.classList.add("cm-panel"), Uw.mount && Uw.mount()
      }
      update(ww) {
        let Pw = ww.state.facet(Iu);
        this.top.container != Pw.topContainer && (this.top.sync([]), this.top = new bu(ww.view, !0, Pw.topContainer)), this.bottom.container != Pw.bottomContainer && (this.bottom.sync([]), this.bottom = new bu(ww.view, !1, Pw.bottomContainer)), this.top.syncClasses(), this.bottom.syncClasses();
        let Uw = ww.state.facet(Pj);
        if (Uw != this.input) {
          let Pw = Uw.filter((ww => ww)),
            Fw = [],
            Dw = [],
            uw = [],
            jw = [];
          for (let Uw of Pw) {
            let Pw, pw = this.specs.indexOf(Uw);
            pw < 0 ? (Pw = Uw(ww.view), jw.push(Pw)) : (Pw = this.panels[pw], Pw.update && Pw.update(ww)), Fw.push(Pw), (Pw.top ? Dw : uw).push(Pw)
          }
          this.specs = Pw, this.panels = Fw, this.top.sync(Dw), this.bottom.sync(uw);
          for (let ww of jw) ww.dom.classList.add("cm-panel"), ww.mount && ww.mount()
        } else
          for (let Fw of this.panels) Fw.update && Fw.update(ww)
      }
      destroy() {
        this.top.sync([]), this.bottom.sync([])
      }
    }, {
      provide: ww => qD.scrollMargins.of((Pw => {
        let Uw = Pw.plugin(ww);
        return Uw && {
          top: Uw.top.scrollMargin(),
          bottom: Uw.bottom.scrollMargin()
        }
      }))
    });
    class bu {
      constructor(ww, Pw, Uw) {
        this.view = ww, this.top = Pw, this.container = Uw, this.dom = void 0, this.classes = "", this.panels = [], this.syncClasses()
      }
      sync(ww) {
        for (let Pw of this.panels) Pw.destroy && ww.indexOf(Pw) < 0 && Pw.destroy();
        this.panels = ww, this.syncDOM()
      }
      syncDOM() {
        if (0 == this.panels.length) return void(this.dom && (this.dom.remove(), this.dom = void 0));
        if (!this.dom) {
          this.dom = document.createElement("div"), this.dom.className = this.top ? "cm-panels cm-panels-top" : "cm-panels cm-panels-bottom", this.dom.style[this.top ? "top" : "bottom"] = "0";
          let ww = this.container || this.view.dom;
          ww.insertBefore(this.dom, this.top ? ww.firstChild : null)
        }
        let ww = this.dom.firstChild;
        for (let Pw of this.panels)
          if (Pw.dom.parentNode == this.dom) {
            for (; ww != Pw.dom;) ww = wj(ww);
            ww = ww.nextSibling
          } else this.dom.insertBefore(Pw.dom, ww);
        for (; ww;) ww = wj(ww)
      }
      scrollMargin() {
        return !this.dom || this.container ? 0 : Math.max(0, this.top ? this.dom.getBoundingClientRect().bottom - Math.max(0, this.view.scrollDOM.getBoundingClientRect().top) : Math.min(innerHeight, this.view.scrollDOM.getBoundingClientRect().bottom) - this.dom.getBoundingClientRect().top)
      }
      syncClasses() {
        if (this.container && this.classes != this.view.themeClasses) {
          for (let ww of this.classes.split(" ")) ww && this.container.classList.remove(ww);
          for (let ww of (this.classes = this.view.themeClasses).split(" ")) ww && this.container.classList.add(ww)
        }
      }
    }

    function wj(ww) {
      let Pw = ww.nextSibling;
      return ww.remove(), Pw
    }
    const Pj = Fw.p.define({
      enables: Nu
    });

    function Uj(ww, Pw) {
      let Uw, Dw = new Promise((ww => Uw = ww)),
        uw = ww => function(ww, Pw, Uw) {
          let Fw = Pw.content ? Pw.content(ww, (() => jw(null))) : null;
          if (!Fw) {
            if (Fw = (0, tw.d)("form"), Pw.input) {
              let ww = (0, tw.d)("input", Pw.input);
              /^(text|password|number|email|tel|url)$/.test(ww.type) && ww.classList.add("cm-textfield"), ww.name || (ww.name = "input"), Fw.appendChild((0, tw.d)("label", (Pw.label || "") + ": ", ww))
            } else Fw.appendChild(document.createTextNode(Pw.label || ""));
            Fw.appendChild(document.createTextNode(" ")), Fw.appendChild((0, tw.d)("button", {
              class: "cm-button",
              type: "submit"
            }, Pw.submitLabel || "OK"))
          }
          let Dw = "FORM" == Fw.nodeName ? [Fw] : Fw.querySelectorAll("form");
          for (let pw = 0; pw < Dw.length; pw++) {
            let ww = Dw[pw];
            ww.addEventListener("keydown", (Pw => {
              27 == Pw.keyCode ? (Pw.preventDefault(), jw(null)) : 13 == Pw.keyCode && (Pw.preventDefault(), jw(ww))
            })), ww.addEventListener("submit", (Pw => {
              Pw.preventDefault(), jw(ww)
            }))
          }
          let uw = (0, tw.d)("div", Fw, (0, tw.d)("button", {
            onclick: () => jw(null),
            "aria-label": ww.state.phrase("close"),
            class: "cm-dialog-close",
            type: "button"
          }, ["\xd7"]));
          Pw.class && (uw.className = Pw.class);

          function jw(Pw) {
            uw.contains(uw.ownerDocument.activeElement) && ww.focus(), Uw(Pw)
          }
          return uw.classList.add("cm-dialog"), {
            dom: uw,
            top: Pw.top,
            mount: () => {
              if (Pw.focus) {
                let ww;
                ww = "string" == typeof Pw.focus ? Fw.querySelector(Pw.focus) : Fw.querySelector("input") || Fw.querySelector("button"), ww && "select" in ww ? ww.select() : ww && "focus" in ww && ww.focus()
              }
            }
          }
        }(ww, Pw, Uw);
      ww.state.field(Fj, !1) ? ww.dispatch({
        effects: Dj.of(uw)
      }) : ww.dispatch({
        effects: Fw.H.appendConfig.of(Fj.init((() => [uw])))
      });
      let jw = uj.of(uw);
      return {
        close: jw,
        result: Dw.then((Pw => ((ww.win.queueMicrotask || (Pw => ww.win.setTimeout(Pw, 10)))((() => {
          ww.state.field(Fj).indexOf(uw) > -1 && ww.dispatch({
            effects: jw
          })
        })), Pw)))
      }
    }
    const Fj = Fw.K.define({
        create: () => [],
        update(ww, Pw) {
          for (let Uw of Pw.effects) Uw.is(Dj) ? ww = [Uw.value].concat(ww) : Uw.is(uj) && (ww = ww.filter((ww => ww != Uw.value)));
          return ww
        },
        provide: ww => Pj.computeN([ww], (Pw => Pw.field(ww)))
      }),
      Dj = Fw.H.define(),
      uj = Fw.H.define();
    class jj extends Fw.E {
      compare(ww) {
        return this == ww || this.constructor == ww.constructor && this.eq(ww)
      }
      eq(ww) {
        return !1
      }
      destroy(ww) {}
    }
    jj.prototype.elementClass = "", jj.prototype.toDOM = void 0, jj.prototype.mapMode = Fw.t.TrackBefore, jj.prototype.startSide = jj.prototype.endSide = -1, jj.prototype.point = !0;
    const pj = Fw.p.define(),
      oj = Fw.p.define(),
      Lj = {
        class: "",
        renderEmptyElements: !1,
        elementStyle: "",
        markers: () => Fw.A.empty,
        lineMarker: () => null,
        widgetMarker: () => null,
        lineMarkerChange: null,
        initialSpacer: null,
        updateSpacer: null,
        domEventHandlers: {},
        side: "before"
      },
      Kj = Fw.p.define();

    function tj(ww) {
      return [Qj(), Kj.of({
        ...Lj,
        ...ww
      })]
    }
    const ej = Fw.p.define({
      combine: ww => ww.some((ww => ww))
    });

    function Qj(ww) {
      let Pw = [hj];
      return ww && !1 === ww.fixed && Pw.push(ej.of(!0)), Pw
    }
    const hj = XP.fromClass(class {
      constructor(ww) {
        this.view = ww, this.domAfter = null, this.prevViewport = ww.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.gutters = ww.state.facet(Kj).map((Pw => new Wj(ww, Pw))), this.fixed = !ww.state.facet(ej);
        for (let Pw of this.gutters) "after" == Pw.config.side ? this.getDOMAfter().appendChild(Pw.dom) : this.dom.appendChild(Pw.dom);
        this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), ww.scrollDOM.insertBefore(this.dom, ww.contentDOM)
      }
      getDOMAfter() {
        return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domAfter.style.position = this.fixed ? "sticky" : "", this.view.scrollDOM.appendChild(this.domAfter)), this.domAfter
      }
      update(ww) {
        if (this.updateGutters(ww)) {
          let Pw = this.prevViewport,
            Uw = ww.view.viewport,
            Fw = Math.min(Pw.to, Uw.to) - Math.max(Pw.from, Uw.from);
          this.syncGutters(Fw < .8 * (Uw.to - Uw.from))
        }
        if (ww.geometryChanged) {
          let ww = this.view.contentHeight / this.view.scaleY + "px";
          this.dom.style.minHeight = ww, this.domAfter && (this.domAfter.style.minHeight = ww)
        }
        this.view.state.facet(ej) != !this.fixed && (this.fixed = !this.fixed, this.dom.style.position = this.fixed ? "sticky" : "", this.domAfter && (this.domAfter.style.position = this.fixed ? "sticky" : "")), this.prevViewport = ww.view.viewport
      }
      syncGutters(ww) {
        let Pw = this.dom.nextSibling;
        ww && (this.dom.remove(), this.domAfter && this.domAfter.remove());
        let Uw = Fw.A.iter(this.view.state.facet(pj), this.view.viewport.from),
          Dw = [],
          uw = this.gutters.map((ww => new gj(ww, this.view.viewport, -this.view.documentPadding.top)));
        for (let Fw of this.view.viewportLineBlocks)
          if (Dw.length && (Dw = []), Array.isArray(Fw.type)) {
            let ww = !0;
            for (let Pw of Fw.type)
              if (Pw.type == Bw.Text && ww) {
                Zj(Uw, Dw, Pw.from);
                for (let ww of uw) ww.line(this.view, Pw, Dw);
                ww = !1
              } else if (Pw.widget)
              for (let ww of uw) ww.widget(this.view, Pw)
          } else if (Fw.type == Bw.Text) {
          Zj(Uw, Dw, Fw.from);
          for (let ww of uw) ww.line(this.view, Fw, Dw)
        } else if (Fw.widget)
          for (let ww of uw) ww.widget(this.view, Fw);
        for (let Fw of uw) Fw.finish();
        ww && (this.view.scrollDOM.insertBefore(this.dom, Pw), this.domAfter && this.view.scrollDOM.appendChild(this.domAfter))
      }
      updateGutters(ww) {
        let Pw = ww.startState.facet(Kj),
          Uw = ww.state.facet(Kj),
          Dw = ww.docChanged || ww.heightChanged || ww.viewportChanged || !Fw.A.eq(ww.startState.facet(pj), ww.state.facet(pj), ww.view.viewport.from, ww.view.viewport.to);
        if (Pw == Uw)
          for (let Fw of this.gutters) Fw.update(ww) && (Dw = !0);
        else {
          Dw = !0;
          let Fw = [];
          for (let Dw of Uw) {
            let Uw = Pw.indexOf(Dw);
            Uw < 0 ? Fw.push(new Wj(this.view, Dw)) : (this.gutters[Uw].update(ww), Fw.push(this.gutters[Uw]))
          }
          for (let ww of this.gutters) ww.dom.remove(), Fw.indexOf(ww) < 0 && ww.destroy();
          for (let ww of Fw) "after" == ww.config.side ? this.getDOMAfter().appendChild(ww.dom) : this.dom.appendChild(ww.dom);
          this.gutters = Fw
        }
        return Dw
      }
      destroy() {
        for (let ww of this.gutters) ww.destroy();
        this.dom.remove(), this.domAfter && this.domAfter.remove()
      }
    }, {
      provide: ww => qD.scrollMargins.of((Pw => {
        let Uw = Pw.plugin(ww);
        if (!Uw || 0 == Uw.gutters.length || !Uw.fixed) return null;
        let Fw = Uw.dom.offsetWidth * Pw.scaleX,
          Dw = Uw.domAfter ? Uw.domAfter.offsetWidth * Pw.scaleX : 0;
        return Pw.textDirection == KP.LTR ? {
          left: Fw,
          right: Dw
        } : {
          right: Fw,
          left: Dw
        }
      }))
    });

    function Ej(ww) {
      return Array.isArray(ww) ? ww : [ww]
    }

    function Zj(ww, Pw, Uw) {
      for (; ww.value && ww.from <= Uw;) ww.from == Uw && Pw.push(ww.value), ww.next()
    }
    class gj {
      constructor(ww, Pw, Uw) {
        this.gutter = ww, this.height = Uw, this.i = 0, this.cursor = Fw.A.iter(ww.markers, Pw.from)
      }
      addElement(ww, Pw, Uw) {
        let {
          gutter: Fw
        } = this, Dw = (Pw.top - this.height) / ww.scaleY, uw = Pw.height / ww.scaleY;
        if (this.i == Fw.elements.length) {
          let Pw = new nj(ww, uw, Dw, Uw);
          Fw.elements.push(Pw), Fw.dom.appendChild(Pw.dom)
        } else Fw.elements[this.i].update(ww, uw, Dw, Uw);
        this.height = Pw.bottom, this.i++
      }
      line(ww, Pw, Uw) {
        let Fw = [];
        Zj(this.cursor, Fw, Pw.from), Uw.length && (Fw = Fw.concat(Uw));
        let Dw = this.gutter.config.lineMarker(ww, Pw, Fw);
        Dw && Fw.unshift(Dw);
        let uw = this.gutter;
        (0 != Fw.length || uw.config.renderEmptyElements) && this.addElement(ww, Pw, Fw)
      }
      widget(ww, Pw) {
        let Uw = this.gutter.config.widgetMarker(ww, Pw.widget, Pw),
          Fw = Uw ? [Uw] : null;
        for (let Dw of ww.state.facet(oj)) {
          let Uw = Dw(ww, Pw.widget, Pw);
          Uw && (Fw || (Fw = [])).push(Uw)
        }
        Fw && this.addElement(ww, Pw, Fw)
      }
      finish() {
        let ww = this.gutter;
        for (; ww.elements.length > this.i;) {
          let Pw = ww.elements.pop();
          ww.dom.removeChild(Pw.dom), Pw.destroy()
        }
      }
    }
    class Wj {
      constructor(ww, Pw) {
        this.view = ww, this.config = Pw, this.elements = [], this.spacer = null, this.dom = document.createElement("div"), this.dom.className = "cm-gutter" + (this.config.class ? " " + this.config.class : "");
        for (let Uw in Pw.domEventHandlers) this.dom.addEventListener(Uw, (Fw => {
          let Dw, uw = Fw.target;
          if (uw != this.dom && this.dom.contains(uw)) {
            for (; uw.parentNode != this.dom;) uw = uw.parentNode;
            let ww = uw.getBoundingClientRect();
            Dw = (ww.top + ww.bottom) / 2
          } else Dw = Fw.clientY;
          let jw = ww.lineBlockAtHeight(Dw - ww.documentTop);
          Pw.domEventHandlers[Uw](ww, jw, Fw) && Fw.preventDefault()
        }));
        this.markers = Ej(Pw.markers(ww)), Pw.initialSpacer && (this.spacer = new nj(ww, 0, 0, [Pw.initialSpacer(ww)]), this.dom.appendChild(this.spacer.dom), this.spacer.dom.style.cssText += "visibility: hidden; pointer-events: none")
      }
      update(ww) {
        let Pw = this.markers;
        if (this.markers = Ej(this.config.markers(ww.view)), this.spacer && this.config.updateSpacer) {
          let Pw = this.config.updateSpacer(this.spacer.markers[0], ww);
          Pw != this.spacer.markers[0] && this.spacer.update(ww.view, 0, 0, [Pw])
        }
        let Uw = ww.view.viewport;
        return !Fw.A.eq(this.markers, Pw, Uw.from, Uw.to) || !!this.config.lineMarkerChange && this.config.lineMarkerChange(ww)
      }
      destroy() {
        for (let ww of this.elements) ww.destroy()
      }
    }
    class nj {
      constructor(ww, Pw, Uw, Fw) {
        this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement("div"), this.dom.className = "cm-gutterElement", this.update(ww, Pw, Uw, Fw)
      }
      update(ww, Pw, Uw, Fw) {
        this.height != Pw && (this.height = Pw, this.dom.style.height = Pw + "px"), this.above != Uw && (this.dom.style.marginTop = (this.above = Uw) ? Uw + "px" : ""),
          function(ww, Pw) {
            if (ww.length != Pw.length) return !1;
            for (let Uw = 0; Uw < ww.length; Uw++)
              if (!ww[Uw].compare(Pw[Uw])) return !1;
            return !0
          }(this.markers, Fw) || this.setMarkers(ww, Fw)
      }
      setMarkers(ww, Pw) {
        let Uw = "cm-gutterElement",
          Fw = this.dom.firstChild;
        for (let Dw = 0, uw = 0;;) {
          let jw = uw,
            pw = Dw < Pw.length ? Pw[Dw++] : null,
            ow = !1;
          if (pw) {
            let ww = pw.elementClass;
            ww && (Uw += " " + ww);
            for (let Pw = uw; Pw < this.markers.length; Pw++)
              if (this.markers[Pw].compare(pw)) {
                jw = Pw, ow = !0;
                break
              }
          } else jw = this.markers.length;
          for (; uw < jw;) {
            let ww = this.markers[uw++];
            if (ww.toDOM) {
              ww.destroy(Fw);
              let Pw = Fw.nextSibling;
              Fw.remove(), Fw = Pw
            }
          }
          if (!pw) break;
          pw.toDOM && (ow ? Fw = Fw.nextSibling : this.dom.insertBefore(pw.toDOM(ww), Fw)), ow && uw++
        }
        this.dom.className = Uw, this.markers = Pw
      }
      destroy() {
        this.setMarkers(null, [])
      }
    }
    const sj = Fw.p.define(),
      aj = Fw.p.define(),
      Aj = Fw.p.define({
        combine: ww => (0, Fw.X)(ww, {
          formatNumber: String,
          domEventHandlers: {}
        }, {
          domEventHandlers(ww, Pw) {
            let Uw = Object.assign({}, ww);
            for (let Fw in Pw) {
              let ww = Uw[Fw],
                Dw = Pw[Fw];
              Uw[Fw] = ww ? (Pw, Uw, Fw) => ww(Pw, Uw, Fw) || Dw(Pw, Uw, Fw) : Dw
            }
            return Uw
          }
        })
      });
    class lj extends jj {
      constructor(ww) {
        super(), this.number = ww
      }
      eq(ww) {
        return this.number == ww.number
      }
      toDOM() {
        return document.createTextNode(this.number)
      }
    }

    function dj(ww, Pw) {
      return ww.state.facet(Aj).formatNumber(Pw, ww.state)
    }
    const Hj = Kj.compute([Aj], (ww => ({
      class: "cm-lineNumbers",
      renderEmptyElements: !1,
      markers: ww => ww.state.facet(sj),
      lineMarker: (ww, Pw, Uw) => Uw.some((ww => ww.toDOM)) ? null : new lj(dj(ww, ww.state.doc.lineAt(Pw.from).number)),
      widgetMarker: (ww, Pw, Uw) => {
        for (let Fw of ww.state.facet(aj)) {
          let Dw = Fw(ww, Pw, Uw);
          if (Dw) return Dw
        }
        return null
      },
      lineMarkerChange: ww => ww.startState.facet(Aj) != ww.state.facet(Aj),
      initialSpacer: ww => new lj(dj(ww, Mj(ww.state.doc.lines))),
      updateSpacer(ww, Pw) {
        let Uw = dj(Pw.view, Mj(Pw.view.state.doc.lines));
        return Uw == ww.number ? ww : new lj(Uw)
      },
      domEventHandlers: ww.facet(Aj).domEventHandlers,
      side: "before"
    })));

    function qj() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Aj.of(ww), Qj(), Hj]
    }

    function Mj(ww) {
      let Pw = 9;
      for (; Pw < ww;) Pw = 10 * Pw + 9;
      return Pw
    }
    const mj = new class extends jj {
        constructor() {
          super(...arguments), this.elementClass = "cm-activeLineGutter"
        }
      },
      fj = pj.compute(["selection"], (ww => {
        let Pw = [],
          Uw = -1;
        for (let Fw of ww.selection.Le) {
          let Dw = ww.doc.lineAt(Fw.head).from;
          Dw > Uw && (Uw = Dw, Pw.push(mj.range(Dw)))
        }
        return Fw.A.of(Pw)
      }));

    function Bj() {
      return fj
    }
  },
  55411: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Fw,
      c: () => Qw,
      f: () => jw,
      i: () => Kw,
      j: () => Lw,
      n: () => Yw,
      p: () => iw,
      q: () => Sw,
      u: () => hw
    });
    const Fw = 1024;
    let Dw = 0;
    class uw {
      constructor(ww, Pw) {
        this.from = ww, this.to = Pw
      }
    }
    class jw {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.id = Dw++, this.perNode = !!ww.perNode, this.deserialize = ww.deserialize || (() => {
          throw new Error("This node type doesn't define a deserialize function")
        }), this.combine = ww.combine || null
      }
      add(ww) {
        if (this.perNode) throw new RangeError("Can't add per-node props to node types");
        return "function" != typeof ww && (ww = Lw.match(ww)), Pw => {
          let Uw = ww(Pw);
          return void 0 === Uw ? null : [this, Uw]
        }
      }
    }
    jw.closedBy = new jw({
      deserialize: ww => ww.split(" ")
    }), jw.openedBy = new jw({
      deserialize: ww => ww.split(" ")
    }), jw.group = new jw({
      deserialize: ww => ww.split(" ")
    }), jw.isolate = new jw({
      deserialize: ww => {
        if (ww && "rtl" != ww && "ltr" != ww && "auto" != ww) throw new RangeError("Invalid value for isolate: " + ww);
        return ww || "auto"
      }
    }), jw.contextHash = new jw({
      perNode: !0
    }), jw.lookAhead = new jw({
      perNode: !0
    }), jw.mounted = new jw({
      perNode: !0
    });
    class pw {
      constructor(ww, Pw, Uw) {
        let Fw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.tree = ww, this.overlay = Pw, this.parser = Uw, this.bracketed = Fw
      }
      static get(ww) {
        return ww && ww.props && ww.props[jw.mounted.id]
      }
    }
    const ow = Object.create(null);
    class Lw {
      constructor(ww, Pw, Uw) {
        let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.name = ww, this.props = Pw, this.id = Uw, this.flags = Fw
      }
      static define(ww) {
        let Pw = ww.props && ww.props.length ? Object.create(null) : ow,
          Uw = (ww.top ? 1 : 0) | (ww.skipped ? 2 : 0) | (ww.error ? 4 : 0) | (null == ww.name ? 8 : 0),
          Fw = new Lw(ww.name || "", Pw, ww.id, Uw);
        if (ww.props)
          for (let Dw of ww.props)
            if (Array.isArray(Dw) || (Dw = Dw(Fw)), Dw) {
              if (Dw[0].perNode) throw new RangeError("Can't store a per-node prop on a node type");
              Pw[Dw[0].id] = Dw[1]
            } return Fw
      }
      prop(ww) {
        return this.props[ww.id]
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
      is(ww) {
        if ("string" == typeof ww) {
          if (this.name == ww) return !0;
          let Pw = this.prop(jw.group);
          return !!Pw && Pw.indexOf(ww) > -1
        }
        return this.id == ww
      }
      static match(ww) {
        let Pw = Object.create(null);
        for (let Uw in ww)
          for (let Fw of Uw.split(" ")) Pw[Fw] = ww[Uw];
        return ww => {
          for (let Uw = ww.prop(jw.group), Fw = -1; Fw < (Uw ? Uw.length : 0); Fw++) {
            let Dw = Pw[Fw < 0 ? ww.name : Uw[Fw]];
            if (Dw) return Dw
          }
        }
      }
    }
    Lw.none = new Lw("", Object.create(null), 0, 8);
    class Kw {
      constructor(ww) {
        this.types = ww;
        for (let Pw = 0; Pw < ww.length; Pw++)
          if (ww[Pw].id != Pw) throw new RangeError("Node type ids should correspond to array positions when creating a node set")
      }
      extend() {
        let ww = [];
        for (var Pw = arguments.length, Uw = new Array(Pw), Fw = 0; Fw < Pw; Fw++) Uw[Fw] = arguments[Fw];
        for (let Dw of this.types) {
          let Pw = null;
          for (let ww of Uw) {
            let Uw = ww(Dw);
            if (Uw) {
              Pw || (Pw = Object.assign({}, Dw.props));
              let ww = Uw[1],
                Fw = Uw[0];
              Fw.combine && Fw.id in Pw && (ww = Fw.combine(Pw[Fw.id], ww)), Pw[Fw.id] = ww
            }
          }
          ww.push(Pw ? new Lw(Dw.name, Pw, Dw.id, Dw.flags) : Dw)
        }
        return new Kw(ww)
      }
    }
    const tw = new WeakMap,
      ew = new WeakMap;
    var Qw;
    ! function(ww) {
      ww[ww.ExcludeBuffers = 1] = "ExcludeBuffers", ww[ww.IncludeAnonymous = 2] = "IncludeAnonymous", ww[ww.IgnoreMounts = 4] = "IgnoreMounts", ww[ww.IgnoreOverlays = 8] = "IgnoreOverlays", ww[ww.EnterBracketed = 16] = "EnterBracketed"
    }(Qw || (Qw = {}));
    class hw {
      constructor(ww, Pw, Uw, Fw, Dw) {
        if (this.type = ww, this.children = Pw, this.positions = Uw, this.length = Fw, this.props = null, Dw && Dw.length) {
          this.props = Object.create(null);
          for (let [ww, Pw] of Dw) this.props["number" == typeof ww ? ww : ww.id] = Pw
        }
      }
      toString() {
        let ww = pw.get(this);
        if (ww && !ww.overlay) return ww.tree.toString();
        let Pw = "";
        for (let Uw of this.children) {
          let ww = Uw.toString();
          ww && (Pw && (Pw += ","), Pw += ww)
        }
        return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (Pw.length ? "(" + Pw + ")" : "") : Pw
      }
      cursor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return new Mw(this.topNode, ww)
      }
      cursorAt(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Uw = tw.get(this) || this.topNode,
          Fw = new Mw(Uw);
        return Fw.moveTo(ww, Pw), tw.set(this, Fw._tree), Fw
      }
      get topNode() {
        return new sw(this, 0, 0, null)
      }
      resolve(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Uw = Ww(tw.get(this) || this.topNode, ww, Pw, !1);
        return tw.set(this, Uw), Uw
      }
      resolveInner(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Uw = Ww(ew.get(this) || this.topNode, ww, Pw, !0);
        return ew.set(this, Uw), Uw
      }
      resolveStack(ww) {
        return function(ww, Pw, Uw) {
          let Fw = ww.resolveInner(Pw, Uw),
            Dw = null;
          for (let uw = Fw instanceof sw ? Fw : Fw.context.parent; uw; uw = uw.parent)
            if (uw.index < 0) {
              let ww = uw.parent;
              (Dw || (Dw = [Fw])).push(ww.resolve(Pw, Uw)), uw = ww
            } else {
              let ww = pw.get(uw.tree);
              if (ww && ww.overlay && ww.overlay[0].from <= Pw && ww.overlay[ww.overlay.length - 1].to >= Pw) {
                let jw = new sw(ww.tree, ww.overlay[0].from + uw.from, -1, uw);
                (Dw || (Dw = [Fw])).push(Ww(jw, Pw, Uw, !1))
              }
            } return Dw ? Hw(Dw) : Fw
        }(this, ww, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0)
      }
      iterate(ww) {
        let {
          enter: Pw,
          leave: Uw,
          from: Fw = 0,
          to: Dw = this.length
        } = ww, uw = ww.mode || 0, jw = (uw & Qw.IncludeAnonymous) > 0;
        for (let pw = this.cursor(uw | Qw.IncludeAnonymous);;) {
          let ww = !1;
          if (pw.from <= Dw && pw.to >= Fw && (!jw && pw.type.isAnonymous || !1 !== Pw(pw))) {
            if (pw.firstChild()) continue;
            ww = !0
          }
          for (; ww && Uw && (jw || !pw.type.isAnonymous) && Uw(pw), !pw.nextSibling();) {
            if (!pw.parent()) return;
            ww = !0
          }
        }
      }
      prop(ww) {
        return ww.perNode ? this.props ? this.props[ww.id] : void 0 : this.type.prop(ww)
      }
      get propValues() {
        let ww = [];
        if (this.props)
          for (let Pw in this.props) ww.push([+Pw, this.props[Pw]]);
        return ww
      }
      balance() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return this.children.length <= 8 ? this : zw(Lw.none, this.children, this.positions, 0, this.children.length, 0, this.length, ((ww, Pw, Uw) => new hw(this.type, ww, Pw, Uw, this.propValues)), ww.makeTree || ((ww, Pw, Uw) => new hw(Lw.none, ww, Pw, Uw)))
      }
      static build(ww) {
        return function(ww) {
          var Pw;
          let {
            buffer: Uw,
            nodeSet: Dw,
            maxBufferLength: uw = Fw,
            reused: pw = [],
            minRepeatType: ow = Dw.types.length
          } = ww, Lw = Array.isArray(Uw) ? new Ew(Uw, Uw.length) : Uw, Kw = Dw.types, tw = 0, ew = 0;

          function Qw(ww, Pw, Uw, Fw, jw, hw) {
            let {
              id: Ew,
              start: lw,
              end: dw,
              size: Hw
            } = Lw, qw = ew, Mw = tw;
            if (Hw < 0) {
              if (Lw.next(), -1 == Hw) {
                let Pw = pw[Ew];
                return Uw.push(Pw), void Fw.push(lw - ww)
              }
              if (-3 == Hw) return void(tw = Ew);
              if (-4 == Hw) return void(ew = Ew);
              throw new RangeError(`Unrecognized record size: ${Hw}`)
            }
            let mw, fw, Bw = Kw[Ew],
              Yw = lw - ww;
            if (dw - lw <= uw && (fw = aw(Lw.pos - Pw, jw))) {
              let Pw = new Uint16Array(fw.size - fw.skip),
                Uw = Lw.pos - fw.size,
                Fw = Pw.length;
              for (; Lw.pos > Uw;) Fw = Aw(fw.start, Pw, Fw);
              mw = new Zw(Pw, dw - fw.start, Dw), Yw = fw.start - ww
            } else {
              let ww = Lw.pos - Hw;
              Lw.next();
              let Pw = [],
                Uw = [],
                Fw = Ew >= ow ? Ew : -1,
                Dw = 0,
                jw = dw;
              for (; Lw.pos > ww;) Fw >= 0 && Lw.id == Fw && Lw.size >= 0 ? (Lw.end <= jw - uw && (nw(Pw, Uw, lw, Dw, Lw.end, jw, Fw, qw, Mw), Dw = Pw.length, jw = Lw.end), Lw.next()) : hw > 2500 ? gw(lw, ww, Pw, Uw) : Qw(lw, ww, Pw, Uw, Fw, hw + 1);
              if (Fw >= 0 && Dw > 0 && Dw < Pw.length && nw(Pw, Uw, lw, Dw, lw, jw, Fw, qw, Mw), Pw.reverse(), Uw.reverse(), Fw > -1 && Dw > 0) {
                let ww = Ww(Bw, Mw);
                mw = zw(Bw, Pw, Uw, 0, Pw.length, 0, dw - lw, ww, ww)
              } else mw = sw(Bw, Pw, Uw, dw - lw, qw - dw, Mw)
            }
            Uw.push(mw), Fw.push(Yw)
          }

          function gw(ww, Pw, Uw, Fw) {
            let jw = [],
              pw = 0,
              ow = -1;
            for (; Lw.pos > Pw;) {
              let {
                id: ww,
                start: Pw,
                end: Uw,
                size: Fw
              } = Lw;
              if (Fw > 4) Lw.next();
              else {
                if (ow > -1 && Pw < ow) break;
                ow < 0 && (ow = Uw - uw), jw.push(ww, Pw, Uw), pw++, Lw.next()
              }
            }
            if (pw) {
              let Pw = new Uint16Array(4 * pw),
                uw = jw[jw.length - 2];
              for (let ww = jw.length - 3, Uw = 0; ww >= 0; ww -= 3) Pw[Uw++] = jw[ww], Pw[Uw++] = jw[ww + 1] - uw, Pw[Uw++] = jw[ww + 2] - uw, Pw[Uw++] = Uw;
              Uw.push(new Zw(Pw, jw[2] - uw, Dw)), Fw.push(uw - ww)
            }
          }

          function Ww(ww, Pw) {
            return (Uw, Fw, Dw) => {
              let uw, pw, ow = 0,
                Lw = Uw.length - 1;
              if (Lw >= 0 && (uw = Uw[Lw]) instanceof hw) {
                if (!Lw && uw.type == ww && uw.length == Dw) return uw;
                (pw = uw.prop(jw.lookAhead)) && (ow = Fw[Lw] + uw.length + pw)
              }
              return sw(ww, Uw, Fw, Dw, ow, Pw)
            }
          }

          function nw(ww, Pw, Uw, Fw, uw, jw, pw, ow, Lw) {
            let Kw = [],
              tw = [];
            for (; ww.length > Fw;) Kw.push(ww.pop()), tw.push(Pw.pop() + Uw - uw);
            ww.push(sw(Dw.types[pw], Kw, tw, jw - uw, ow - jw, Lw)), Pw.push(uw - Uw)
          }

          function sw(ww, Pw, Uw, Fw, Dw, uw, pw) {
            if (uw) {
              let ww = [jw.contextHash, uw];
              pw = pw ? [ww].concat(pw) : [ww]
            }
            if (Dw > 25) {
              let ww = [jw.lookAhead, Dw];
              pw = pw ? [ww].concat(pw) : [ww]
            }
            return new hw(ww, Pw, Uw, Fw, pw)
          }

          function aw(ww, Pw) {
            let Uw = Lw.fork(),
              Fw = 0,
              Dw = 0,
              jw = 0,
              pw = Uw.end - uw,
              Kw = {
                size: 0,
                start: 0,
                skip: 0
              };
            ww: for (let uw = Uw.pos - ww; Uw.pos > uw;) {
              let ww = Uw.size;
              if (Uw.id == Pw && ww >= 0) {
                Kw.size = Fw, Kw.start = Dw, Kw.skip = jw, jw += 4, Fw += 4, Uw.next();
                continue
              }
              let Lw = Uw.pos - ww;
              if (ww < 0 || Lw < uw || Uw.start < pw) break;
              let tw = Uw.id >= ow ? 4 : 0,
                ew = Uw.start;
              for (Uw.next(); Uw.pos > Lw;) {
                if (Uw.size < 0) {
                  if (-3 != Uw.size && -4 != Uw.size) break ww;
                  tw += 4
                } else Uw.id >= ow && (tw += 4);
                Uw.next()
              }
              Dw = ew, Fw += ww, jw += tw
            }
            return (Pw < 0 || Fw == ww) && (Kw.size = Fw, Kw.start = Dw, Kw.skip = jw), Kw.size > 4 ? Kw : void 0
          }

          function Aw(ww, Pw, Uw) {
            let {
              id: Fw,
              start: Dw,
              end: uw,
              size: jw
            } = Lw;
            if (Lw.next(), jw >= 0 && Fw < ow) {
              let pw = Uw;
              if (jw > 4) {
                let Fw = Lw.pos - (jw - 4);
                for (; Lw.pos > Fw;) Uw = Aw(ww, Pw, Uw)
              }
              Pw[--Uw] = pw, Pw[--Uw] = uw - ww, Pw[--Uw] = Dw - ww, Pw[--Uw] = Fw
            } else - 3 == jw ? tw = Fw : -4 == jw && (ew = Fw);
            return Uw
          }
          let lw = [],
            dw = [];
          for (; Lw.pos > 0;) Qw(ww.start || 0, ww.bufferStart || 0, lw, dw, -1, 0);
          let Hw = null !== (Pw = ww.length) && void 0 !== Pw ? Pw : lw.length ? dw[0] + lw[0].length : 0;
          return new hw(Kw[ww.topID], lw.reverse(), dw.reverse(), Hw)
        }(ww)
      }
    }
    hw.empty = new hw(Lw.none, [], [], 0);
    class Ew {
      constructor(ww, Pw) {
        this.buffer = ww, this.index = Pw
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
        return new Ew(this.buffer, this.index)
      }
    }
    class Zw {
      constructor(ww, Pw, Uw) {
        this.buffer = ww, this.length = Pw, this.set = Uw
      }
      get type() {
        return Lw.none
      }
      toString() {
        let ww = [];
        for (let Pw = 0; Pw < this.buffer.length;) ww.push(this.childString(Pw)), Pw = this.buffer[Pw + 3];
        return ww.join(",")
      }
      childString(ww) {
        let Pw = this.buffer[ww],
          Uw = this.buffer[ww + 3],
          Fw = this.set.types[Pw],
          Dw = Fw.name;
        if (/\W/.test(Dw) && !Fw.isError && (Dw = JSON.stringify(Dw)), Uw == (ww += 4)) return Dw;
        let uw = [];
        for (; ww < Uw;) uw.push(this.childString(ww)), ww = this.buffer[ww + 3];
        return Dw + "(" + uw.join(",") + ")"
      }
      findChild(ww, Pw, Uw, Fw, Dw) {
        let {
          buffer: uw
        } = this, jw = -1;
        for (let pw = ww; pw != Pw && !(gw(Dw, Fw, uw[pw + 1], uw[pw + 2]) && (jw = pw, Uw > 0)); pw = uw[pw + 3]);
        return jw
      }
      slice(ww, Pw, Uw) {
        let Fw = this.buffer,
          Dw = new Uint16Array(Pw - ww),
          uw = 0;
        for (let jw = ww, pw = 0; jw < Pw;) {
          Dw[pw++] = Fw[jw++], Dw[pw++] = Fw[jw++] - Uw;
          let Pw = Dw[pw++] = Fw[jw++] - Uw;
          Dw[pw++] = Fw[jw++] - ww, uw = Math.max(uw, Pw)
        }
        return new Zw(Dw, uw, this.set)
      }
    }

    function gw(ww, Pw, Uw, Fw) {
      switch (ww) {
        case -2:
          return Uw < Pw;
        case -1:
          return Fw >= Pw && Uw < Pw;
        case 0:
          return Uw < Pw && Fw > Pw;
        case 1:
          return Uw <= Pw && Fw > Pw;
        case 2:
          return Fw > Pw;
        case 4:
          return !0
      }
    }

    function Ww(ww, Pw, Uw, Fw) {
      for (var Dw; ww.from == ww.to || (Uw < 1 ? ww.from >= Pw : ww.from > Pw) || (Uw > -1 ? ww.to <= Pw : ww.to < Pw);) {
        let Pw = !Fw && ww instanceof sw && ww.index < 0 ? null : ww.parent;
        if (!Pw) return ww;
        ww = Pw
      }
      let uw = Fw ? 0 : Qw.IgnoreOverlays;
      if (Fw)
        for (let jw = ww, pw = jw.parent; pw; jw = pw, pw = jw.parent) jw instanceof sw && jw.index < 0 && (null === (Dw = pw.enter(Pw, Uw, uw)) || void 0 === Dw ? void 0 : Dw.from) != jw.from && (ww = pw);
      for (;;) {
        let Fw = ww.enter(Pw, Uw, uw);
        if (!Fw) return ww;
        ww = Fw
      }
    }
    class nw {
      cursor() {
        return new Mw(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)
      }
      getChild(ww) {
        let Pw = aw(this, ww, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null);
        return Pw.length ? Pw[0] : null
      }
      getChildren(ww) {
        return aw(this, ww, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
      }
      resolve(ww) {
        return Ww(this, ww, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !1)
      }
      resolveInner(ww) {
        return Ww(this, ww, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !0)
      }
      matchContext(ww) {
        return Aw(this.parent, ww)
      }
      enterUnfinishedNodesBefore(ww) {
        let Pw = this.childBefore(ww),
          Uw = this;
        for (; Pw;) {
          let ww = Pw.lastChild;
          if (!ww || ww.to != Pw.to) break;
          ww.type.isError && ww.from == ww.to ? (Uw = Pw, Pw = ww.prevSibling) : Pw = ww
        }
        return Uw
      }
      get node() {
        return this
      }
      get next() {
        return this.parent
      }
    }
    class sw extends nw {
      constructor(ww, Pw, Uw, Fw) {
        super(), this._tree = ww, this.from = Pw, this.index = Uw, this._parent = Fw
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
      nextChild(ww, Pw, Uw, Fw) {
        let Dw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        for (let uw = this;;) {
          for (let {
              children: jw,
              positions: ow
            } = uw._tree, Lw = Pw > 0 ? jw.length : -1; ww != Lw; ww += Pw) {
            let Lw, Kw = jw[ww],
              tw = ow[ww] + uw.from;
            if (Dw & Qw.EnterBracketed && Kw instanceof hw && (Lw = pw.get(Kw)) && !Lw.overlay && Lw.bracketed && Uw >= tw && Uw <= tw + Kw.length || gw(Fw, Uw, tw, tw + Kw.length))
              if (Kw instanceof Zw) {
                if (Dw & Qw.ExcludeBuffers) continue;
                let jw = Kw.findChild(0, Kw.buffer.length, Pw, Uw - tw, Fw);
                if (jw > -1) return new dw(new lw(uw, Kw, ww, tw), null, jw)
              } else if (Dw & Qw.IncludeAnonymous || !Kw.type.isAnonymous || mw(Kw)) {
              let jw;
              if (!(Dw & Qw.IgnoreMounts) && (jw = pw.get(Kw)) && !jw.overlay) return new sw(jw.tree, tw, ww, uw);
              let ow = new sw(Kw, tw, ww, uw);
              return Dw & Qw.IncludeAnonymous || !ow.type.isAnonymous ? ow : ow.nextChild(Pw < 0 ? Kw.children.length - 1 : 0, Pw, Uw, Fw, Dw)
            }
          }
          if (Dw & Qw.IncludeAnonymous || !uw.type.isAnonymous) return null;
          if (ww = uw.index >= 0 ? uw.index + Pw : Pw < 0 ? -1 : uw._parent._tree.children.length, uw = uw._parent, !uw) return null
        }
      }
      get firstChild() {
        return this.nextChild(0, 1, 0, 4)
      }
      get lastChild() {
        return this.nextChild(this._tree.children.length - 1, -1, 0, 4)
      }
      childAfter(ww) {
        return this.nextChild(0, 1, ww, 2)
      }
      childBefore(ww) {
        return this.nextChild(this._tree.children.length - 1, -1, ww, -2)
      }
      prop(ww) {
        return this._tree.prop(ww)
      }
      enter(ww, Pw) {
        let Uw, Fw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (!(Fw & Qw.IgnoreOverlays) && (Uw = pw.get(this._tree)) && Uw.overlay) {
          let Dw = ww - this.from,
            uw = Fw & Qw.EnterBracketed && Uw.bracketed;
          for (let {
              from: ww,
              to: Fw
            }
            of Uw.overlay)
            if ((Pw > 0 || uw ? ww <= Dw : ww < Dw) && (Pw < 0 || uw ? Fw >= Dw : Fw > Dw)) return new sw(Uw.tree, Uw.overlay[0].from + this.from, -1, this)
        }
        return this.nextChild(0, 1, ww, Pw, Fw)
      }
      nextSignificantParent() {
        let ww = this;
        for (; ww.type.isAnonymous && ww._parent;) ww = ww._parent;
        return ww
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

    function aw(ww, Pw, Uw, Fw) {
      let Dw = ww.cursor(),
        uw = [];
      if (!Dw.firstChild()) return uw;
      if (null != Uw)
        for (let jw = !1; !jw;)
          if (jw = Dw.type.is(Uw), !Dw.nextSibling()) return uw;
      for (;;) {
        if (null != Fw && Dw.type.is(Fw)) return uw;
        if (Dw.type.is(Pw) && uw.push(Dw.node), !Dw.nextSibling()) return null == Fw ? uw : []
      }
    }

    function Aw(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Pw.length - 1;
      for (let Fw = ww; Uw >= 0; Fw = Fw.parent) {
        if (!Fw) return !1;
        if (!Fw.type.isAnonymous) {
          if (Pw[Uw] && Pw[Uw] != Fw.name) return !1;
          Uw--
        }
      }
      return !0
    }
    class lw {
      constructor(ww, Pw, Uw, Fw) {
        this.parent = ww, this.buffer = Pw, this.index = Uw, this.start = Fw
      }
    }
    class dw extends nw {
      get name() {
        return this.type.name
      }
      get from() {
        return this.context.start + this.context.buffer.buffer[this.index + 1]
      }
      get to() {
        return this.context.start + this.context.buffer.buffer[this.index + 2]
      }
      constructor(ww, Pw, Uw) {
        super(), this.context = ww, this._parent = Pw, this.index = Uw, this.type = ww.buffer.set.types[ww.buffer.buffer[Uw]]
      }
      child(ww, Pw, Uw) {
        let {
          buffer: Fw
        } = this.context, Dw = Fw.findChild(this.index + 4, Fw.buffer[this.index + 3], ww, Pw - this.context.start, Uw);
        return Dw < 0 ? null : new dw(this.context, this, Dw)
      }
      get firstChild() {
        return this.child(1, 0, 4)
      }
      get lastChild() {
        return this.child(-1, 0, 4)
      }
      childAfter(ww) {
        return this.child(1, ww, 2)
      }
      childBefore(ww) {
        return this.child(-1, ww, -2)
      }
      prop(ww) {
        return this.type.prop(ww)
      }
      enter(ww, Pw) {
        if ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0) & Qw.ExcludeBuffers) return null;
        let {
          buffer: Uw
        } = this.context, Fw = Uw.findChild(this.index + 4, Uw.buffer[this.index + 3], Pw > 0 ? 1 : -1, ww - this.context.start, Pw);
        return Fw < 0 ? null : new dw(this.context, this, Fw)
      }
      get parent() {
        return this._parent || this.context.parent.nextSignificantParent()
      }
      externalSibling(ww) {
        return this._parent ? null : this.context.parent.nextChild(this.context.index + ww, ww, 0, 4)
      }
      get nextSibling() {
        let {
          buffer: ww
        } = this.context, Pw = ww.buffer[this.index + 3];
        return Pw < (this._parent ? ww.buffer[this._parent.index + 3] : ww.buffer.length) ? new dw(this.context, this._parent, Pw) : this.externalSibling(1)
      }
      get prevSibling() {
        let {
          buffer: ww
        } = this.context, Pw = this._parent ? this._parent.index + 4 : 0;
        return this.index == Pw ? this.externalSibling(-1) : new dw(this.context, this._parent, ww.findChild(Pw, this.index, -1, 0, 4))
      }
      get tree() {
        return null
      }
      toTree() {
        let ww = [],
          Pw = [],
          {
            buffer: Uw
          } = this.context,
          Fw = this.index + 4,
          Dw = Uw.buffer[this.index + 3];
        if (Dw > Fw) {
          let uw = Uw.buffer[this.index + 1];
          ww.push(Uw.slice(Fw, Dw, uw)), Pw.push(0)
        }
        return new hw(this.type, ww, Pw, this.to - this.from)
      }
      toString() {
        return this.context.buffer.childString(this.index)
      }
    }

    function Hw(ww) {
      if (!ww.length) return null;
      let Pw = 0,
        Uw = ww[0];
      for (let uw = 1; uw < ww.length; uw++) {
        let Fw = ww[uw];
        (Fw.from > Uw.from || Fw.to < Uw.to) && (Uw = Fw, Pw = uw)
      }
      let Fw = Uw instanceof sw && Uw.index < 0 ? null : Uw.parent,
        Dw = ww.slice();
      return Fw ? Dw[Pw] = Fw : Dw.splice(Pw, 1), new qw(Dw, Uw)
    }
    class qw {
      constructor(ww, Pw) {
        this.heads = ww, this.node = Pw
      }
      get next() {
        return Hw(this.heads)
      }
    }
    class Mw {
      get name() {
        return this.type.name
      }
      constructor(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = Pw & ~Qw.EnterBracketed, ww instanceof sw) this.yieldNode(ww);
        else {
          this._tree = ww.context.parent, this.buffer = ww.context;
          for (let Pw = ww._parent; Pw; Pw = Pw._parent) this.stack.unshift(Pw.index);
          this.bufferNode = ww, this.yieldBuf(ww.index)
        }
      }
      yieldNode(ww) {
        return !!ww && (this._tree = ww, this.type = ww.type, this.from = ww.from, this.to = ww.to, !0)
      }
      yieldBuf(ww, Pw) {
        this.index = ww;
        let {
          start: Uw,
          buffer: Fw
        } = this.buffer;
        return this.type = Pw || Fw.set.types[Fw.buffer[ww]], this.from = Uw + Fw.buffer[ww + 1], this.to = Uw + Fw.buffer[ww + 2], !0
      }
      yield(ww) {
        return !!ww && (ww instanceof sw ? (this.buffer = null, this.yieldNode(ww)) : (this.buffer = ww.context, this.yieldBuf(ww.index, ww.type)))
      }
      toString() {
        return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString()
      }
      enterChild(ww, Pw, Uw) {
        if (!this.buffer) return this.yield(this._tree.nextChild(ww < 0 ? this._tree._tree.children.length - 1 : 0, ww, Pw, Uw, this.mode));
        let {
          buffer: Fw
        } = this.buffer, Dw = Fw.findChild(this.index + 4, Fw.buffer[this.index + 3], ww, Pw - this.buffer.start, Uw);
        return !(Dw < 0) && (this.stack.push(this.index), this.yieldBuf(Dw))
      }
      firstChild() {
        return this.enterChild(1, 0, 4)
      }
      lastChild() {
        return this.enterChild(-1, 0, 4)
      }
      childAfter(ww) {
        return this.enterChild(1, ww, 2)
      }
      childBefore(ww) {
        return this.enterChild(-1, ww, -2)
      }
      enter(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.mode;
        return this.buffer ? !(Uw & Qw.ExcludeBuffers) && this.enterChild(1, ww, Pw) : this.yield(this._tree.enter(ww, Pw, Uw))
      }
      parent() {
        if (!this.buffer) return this.yieldNode(this.mode & Qw.IncludeAnonymous ? this._tree._parent : this._tree.parent);
        if (this.stack.length) return this.yieldBuf(this.stack.pop());
        let ww = this.mode & Qw.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
        return this.buffer = null, this.yieldNode(ww)
      }
      sibling(ww) {
        if (!this.buffer) return !!this._tree._parent && this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + ww, ww, 0, 4, this.mode));
        let {
          buffer: Pw
        } = this.buffer, Uw = this.stack.length - 1;
        if (ww < 0) {
          let ww = Uw < 0 ? 0 : this.stack[Uw] + 4;
          if (this.index != ww) return this.yieldBuf(Pw.findChild(ww, this.index, -1, 0, 4))
        } else {
          let ww = Pw.buffer[this.index + 3];
          if (ww < (Uw < 0 ? Pw.buffer.length : Pw.buffer[this.stack[Uw] + 3])) return this.yieldBuf(ww)
        }
        return Uw < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + ww, ww, 0, 4, this.mode))
      }
      nextSibling() {
        return this.sibling(1)
      }
      prevSibling() {
        return this.sibling(-1)
      }
      atLastNode(ww) {
        let Pw, Uw, {
          buffer: Fw
        } = this;
        if (Fw) {
          if (ww > 0) {
            if (this.index < Fw.buffer.buffer.length) return !1
          } else
            for (let ww = 0; ww < this.index; ww++)
              if (Fw.buffer.buffer[ww + 3] < this.index) return !1;
          ({
            index: Pw,
            parent: Uw
          } = Fw)
        } else({
          index: Pw,
          _parent: Uw
        } = this._tree);
        for (; Uw;
          ({
            index: Pw,
            _parent: Uw
          } = Uw))
          if (Pw > -1)
            for (let Fw = Pw + ww, Dw = ww < 0 ? -1 : Uw._tree.children.length; Fw != Dw; Fw += ww) {
              let ww = Uw._tree.children[Fw];
              if (this.mode & Qw.IncludeAnonymous || ww instanceof Zw || !ww.type.isAnonymous || mw(ww)) return !1
            }
        return !0
      }
      move(ww, Pw) {
        if (Pw && this.enterChild(ww, 0, 4)) return !0;
        for (;;) {
          if (this.sibling(ww)) return !0;
          if (this.atLastNode(ww) || !this.parent()) return !1
        }
      }
      next() {
        let ww = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(1, ww)
      }
      prev() {
        let ww = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(-1, ww)
      }
      moveTo(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        for (;
          (this.from == this.to || (Pw < 1 ? this.from >= ww : this.from > ww) || (Pw > -1 ? this.to <= ww : this.to < ww)) && this.parent(););
        for (; this.enterChild(1, ww, Pw););
        return this
      }
      get node() {
        if (!this.buffer) return this._tree;
        let ww = this.bufferNode,
          Pw = null,
          Uw = 0;
        if (ww && ww.context == this.buffer) ww: for (let Fw = this.index, Dw = this.stack.length; Dw >= 0;) {
          for (let uw = ww; uw; uw = uw._parent)
            if (uw.index == Fw) {
              if (Fw == this.index) return uw;
              Pw = uw, Uw = Dw + 1;
              break ww
            } Fw = this.stack[--Dw]
        }
        for (let Fw = Uw; Fw < this.stack.length; Fw++) Pw = new dw(this.buffer, Pw, this.stack[Fw]);
        return this.bufferNode = new dw(this.buffer, Pw, this.index)
      }
      get tree() {
        return this.buffer ? null : this._tree._tree
      }
      iterate(ww, Pw) {
        for (let Uw = 0;;) {
          let Fw = !1;
          if (this.type.isAnonymous || !1 !== ww(this)) {
            if (this.firstChild()) {
              Uw++;
              continue
            }
            this.type.isAnonymous || (Fw = !0)
          }
          for (;;) {
            if (Fw && Pw && Pw(this), Fw = this.type.isAnonymous, !Uw) return;
            if (this.nextSibling()) break;
            this.parent(), Uw--, Fw = !0
          }
        }
      }
      matchContext(ww) {
        if (!this.buffer) return Aw(this.node.parent, ww);
        let {
          buffer: Pw
        } = this.buffer, {
          types: Uw
        } = Pw.set;
        for (let Fw = ww.length - 1, Dw = this.stack.length - 1; Fw >= 0; Dw--) {
          if (Dw < 0) return Aw(this._tree, ww, Fw);
          let uw = Uw[Pw.buffer[this.stack[Dw]]];
          if (!uw.isAnonymous) {
            if (ww[Fw] && ww[Fw] != uw.name) return !1;
            Fw--
          }
        }
        return !0
      }
    }

    function mw(ww) {
      return ww.children.some((ww => ww instanceof Zw || !ww.type.isAnonymous || mw(ww)))
    }
    const fw = new WeakMap;

    function Bw(ww, Pw) {
      if (!ww.isAnonymous || Pw instanceof Zw || Pw.type != ww) return 1;
      let Uw = fw.get(Pw);
      if (null == Uw) {
        Uw = 1;
        for (let Fw of Pw.children) {
          if (Fw.type != ww || !(Fw instanceof hw)) {
            Uw = 1;
            break
          }
          Uw += Bw(ww, Fw)
        }
        fw.set(Pw, Uw)
      }
      return Uw
    }

    function zw(ww, Pw, Uw, Fw, Dw, uw, jw, pw, ow) {
      let Lw = 0;
      for (let Qw = Fw; Qw < Dw; Qw++) Lw += Bw(ww, Pw[Qw]);
      let Kw = Math.ceil(1.5 * Lw / 8),
        tw = [],
        ew = [];
      return function Pw(Uw, Fw, Dw, jw, pw) {
        for (let Lw = Dw; Lw < jw;) {
          let Dw = Lw,
            Qw = Fw[Lw],
            hw = Bw(ww, Uw[Lw]);
          for (Lw++; Lw < jw; Lw++) {
            let Pw = Bw(ww, Uw[Lw]);
            if (hw + Pw >= Kw) break;
            hw += Pw
          }
          if (Lw == Dw + 1) {
            if (hw > Kw) {
              let ww = Uw[Dw];
              Pw(ww.children, ww.positions, 0, ww.children.length, Fw[Dw] + pw);
              continue
            }
            tw.push(Uw[Dw])
          } else {
            let Pw = Fw[Lw - 1] + Uw[Lw - 1].length - Qw;
            tw.push(zw(ww, Uw, Fw, Dw, Lw, Qw, Pw, null, ow))
          }
          ew.push(Qw + pw - uw)
        }
      }(Pw, Uw, Fw, Dw, 0), (pw || ow)(tw, ew, jw)
    }
    class Yw {
      constructor() {
        this.map = new WeakMap
      }
      setBuffer(ww, Pw, Uw) {
        let Fw = this.map.get(ww);
        Fw || this.map.set(ww, Fw = new Map), Fw.set(Pw, Uw)
      }
      getBuffer(ww, Pw) {
        let Uw = this.map.get(ww);
        return Uw && Uw.get(Pw)
      }
      set(ww, Pw) {
        ww instanceof dw ? this.setBuffer(ww.context.buffer, ww.index, Pw) : ww instanceof sw && this.map.set(ww.tree, Pw)
      }
      get(ww) {
        return ww instanceof dw ? this.getBuffer(ww.context.buffer, ww.index) : ww instanceof sw ? this.map.get(ww.tree) : void 0
      }
      cursorSet(ww, Pw) {
        ww.buffer ? this.setBuffer(ww.buffer.buffer, ww.index, Pw) : this.map.set(ww.tree, Pw)
      }
      cursorGet(ww) {
        return ww.buffer ? this.getBuffer(ww.buffer.buffer, ww.index) : this.map.get(ww.tree)
      }
    }
    class Sw {
      constructor(ww, Pw, Uw, Fw) {
        let Dw = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          uw = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.from = ww, this.to = Pw, this.tree = Uw, this.offset = Fw, this.open = (Dw ? 1 : 0) | (uw ? 2 : 0)
      }
      get openStart() {
        return (1 & this.open) > 0
      }
      get openEnd() {
        return (2 & this.open) > 0
      }
      static addTree(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          Uw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Fw = [new Sw(0, ww.length, ww, 0, !1, Uw)];
        for (let Dw of Pw) Dw.to > ww.length && Fw.push(Dw);
        return Fw
      }
      static applyChanges(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 128;
        if (!Pw.length) return ww;
        let Fw = [],
          Dw = 1,
          uw = ww.length ? ww[0] : null;
        for (let jw = 0, pw = 0, ow = 0;; jw++) {
          let Lw = jw < Pw.length ? Pw[jw] : null,
            Kw = Lw ? Lw.fromA : 1e9;
          if (Kw - pw >= Uw)
            for (; uw && uw.from < Kw;) {
              let Pw = uw;
              if (pw >= Pw.from || Kw <= Pw.to || ow) {
                let ww = Math.max(Pw.from, pw) - ow,
                  Uw = Math.min(Pw.to, Kw) - ow;
                Pw = ww >= Uw ? null : new Sw(ww, Uw, Pw.tree, Pw.offset + ow, jw > 0, !!Lw)
              }
              if (Pw && Fw.push(Pw), uw.to > Kw) break;
              uw = Dw < ww.length ? ww[Dw++] : null
            }
          if (!Lw) break;
          pw = Lw.toA, ow = Lw.toA - Lw.toB
        }
        return Fw
      }
    }
    class iw {
      startParse(ww, Pw, Uw) {
        return "string" == typeof ww && (ww = new kw(ww)), Uw = Uw ? Uw.length ? Uw.map((ww => new uw(ww.from, ww.to))) : [new uw(0, 0)] : [new uw(0, ww.length)], this.createParse(ww, Pw || [], Uw)
      }
      parse(ww, Pw, Uw) {
        let Fw = this.startParse(ww, Pw, Uw);
        for (;;) {
          let ww = Fw.advance();
          if (ww) return ww
        }
      }
    }
    class kw {
      constructor(ww) {
        this.string = ww
      }
      get length() {
        return this.string.length
      }
      chunk(ww) {
        return this.string.slice(ww)
      }
      get lineChunks() {
        return !1
      }
      read(ww, Pw) {
        return this.string.slice(ww, Pw)
      }
    }
    new jw({
      perNode: !0
    })
  },
  55420: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => ew,
      g: () => ow,
      i: () => tw,
      m: () => fw
    });
    var Fw = Uw(55411);
    let Dw = 0;
    class uw {
      constructor(ww, Pw, Uw, Fw) {
        this.name = ww, this.set = Pw, this.base = Uw, this.modified = Fw, this.id = Dw++
      }
      toString() {
        let {
          name: ww
        } = this;
        for (let Pw of this.modified) Pw.name && (ww = `${Pw.name}(${ww})`);
        return ww
      }
      static define(ww, Pw) {
        let Uw = "string" == typeof ww ? ww : "?";
        if (ww instanceof uw && (Pw = ww), null === Pw || void 0 === Pw ? void 0 : Pw.base) throw new Error("Can not derive from a modified tag");
        let Fw = new uw(Uw, [], null, []);
        if (Fw.set.push(Fw), Pw)
          for (let Dw of Pw.set) Fw.set.push(Dw);
        return Fw
      }
      static defineModifier(ww) {
        let Pw = new pw(ww);
        return ww => ww.modified.indexOf(Pw) > -1 ? ww : pw.get(ww.base || ww, ww.modified.concat(Pw).sort(((ww, Pw) => ww.id - Pw.id)))
      }
    }
    let jw = 0;
    class pw {
      constructor(ww) {
        this.name = ww, this.instances = [], this.id = jw++
      }
      static get(ww, Pw) {
        if (!Pw.length) return ww;
        let Uw = Pw[0].instances.find((Uw => {
          return Uw.base == ww && (Fw = Pw, Dw = Uw.modified, Fw.length == Dw.length && Fw.every(((ww, Pw) => ww == Dw[Pw])));
          var Fw, Dw
        }));
        if (Uw) return Uw;
        let Fw = [],
          Dw = new uw(ww.name, Fw, ww, Pw);
        for (let uw of Pw) uw.instances.push(Dw);
        let jw = function(ww) {
          let Pw = [
            []
          ];
          for (let Uw = 0; Uw < ww.length; Uw++)
            for (let Fw = 0, Dw = Pw.length; Fw < Dw; Fw++) Pw.push(Pw[Fw].concat(ww[Uw]));
          return Pw.sort(((ww, Pw) => Pw.length - ww.length))
        }(Pw);
        for (let uw of ww.set)
          if (!uw.modified.length)
            for (let ww of jw) Fw.push(pw.get(uw, ww));
        return Dw
      }
    }

    function ow(ww) {
      let Pw = Object.create(null);
      for (let Uw in ww) {
        let Fw = ww[Uw];
        Array.isArray(Fw) || (Fw = [Fw]);
        for (let ww of Uw.split(" "))
          if (ww) {
            let Uw = [],
              Dw = 2,
              uw = ww;
            for (let Pw = 0;;) {
              if ("..." == uw && Pw > 0 && Pw + 3 == ww.length) {
                Dw = 1;
                break
              }
              let Fw = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(uw);
              if (!Fw) throw new RangeError("Invalid path: " + ww);
              if (Uw.push("*" == Fw[0] ? "" : '"' == Fw[0][0] ? JSON.parse(Fw[0]) : Fw[0]), Pw += Fw[0].length, Pw == ww.length) break;
              let jw = ww[Pw++];
              if (Pw == ww.length && "!" == jw) {
                Dw = 0;
                break
              }
              if ("/" != jw) throw new RangeError("Invalid path: " + ww);
              uw = ww.slice(Pw)
            }
            let jw = Uw.length - 1,
              pw = Uw[jw];
            if (!pw) throw new RangeError("Invalid path: " + ww);
            let ow = new Kw(Fw, Dw, jw > 0 ? Uw.slice(0, jw) : null);
            Pw[pw] = ow.sort(Pw[pw])
          }
      }
      return Lw.add(Pw)
    }
    const Lw = new Fw.f({
      combine(ww, Pw) {
        let Uw, Fw, Dw;
        for (; ww || Pw;) {
          if (!ww || Pw && ww.depth >= Pw.depth ? (Dw = Pw, Pw = Pw.next) : (Dw = ww, ww = ww.next), Uw && Uw.mode == Dw.mode && !Dw.context && !Uw.context) continue;
          let uw = new Kw(Dw.tags, Dw.mode, Dw.context);
          Uw ? Uw.next = uw : Fw = uw, Uw = uw
        }
        return Fw
      }
    });
    class Kw {
      constructor(ww, Pw, Uw, Fw) {
        this.tags = ww, this.mode = Pw, this.context = Uw, this.next = Fw
      }
      get opaque() {
        return 0 == this.mode
      }
      get inherit() {
        return 1 == this.mode
      }
      sort(ww) {
        return !ww || ww.depth < this.depth ? (this.next = ww, this) : (ww.next = this.sort(ww.next), ww)
      }
      get depth() {
        return this.context ? this.context.length : 0
      }
    }

    function tw(ww, Pw) {
      let Uw = Object.create(null);
      for (let uw of ww)
        if (Array.isArray(uw.tag))
          for (let ww of uw.tag) Uw[ww.id] = uw.class;
        else Uw[uw.tag.id] = uw.class;
      let {
        scope: Fw,
        all: Dw = null
      } = Pw || {};
      return {
        style: ww => {
          let Pw = Dw;
          for (let Fw of ww)
            for (let ww of Fw.set) {
              let Fw = Uw[ww.id];
              if (Fw) {
                Pw = Pw ? Pw + " " + Fw : Fw;
                break
              }
            }
          return Pw
        },
        scope: Fw
      }
    }

    function ew(ww, Pw, Uw) {
      let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Dw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ww.length,
        uw = new Qw(Fw, Array.isArray(Pw) ? Pw : [Pw], Uw);
      uw.highlightRange(ww.cursor(), Fw, Dw, "", uw.highlighters), uw.flush(Dw)
    }
    Kw.empty = new Kw([], 2, null);
    class Qw {
      constructor(ww, Pw, Uw) {
        this.at = ww, this.highlighters = Pw, this.span = Uw, this.class = ""
      }
      startSpan(ww, Pw) {
        Pw != this.class && (this.flush(ww), ww > this.at && (this.at = ww), this.class = Pw)
      }
      flush(ww) {
        ww > this.at && this.class && this.span(this.at, ww, this.class)
      }
      highlightRange(ww, Pw, Uw, Dw, uw) {
        let {
          type: jw,
          from: pw,
          to: ow
        } = ww;
        if (pw >= Uw || ow <= Pw) return;
        jw.isTop && (uw = this.highlighters.filter((ww => !ww.scope || ww.scope(jw))));
        let tw = Dw,
          ew = function(ww) {
            let Pw = ww.type.prop(Lw);
            for (; Pw && Pw.context && !ww.matchContext(Pw.context);) Pw = Pw.next;
            return Pw || null
          }(ww) || Kw.empty,
          Qw = function(ww, Pw) {
            let Uw = null;
            for (let Fw of ww) {
              let ww = Fw.style(Pw);
              ww && (Uw = Uw ? Uw + " " + ww : ww)
            }
            return Uw
          }(uw, ew.tags);
        if (Qw && (tw && (tw += " "), tw += Qw, 1 == ew.mode && (Dw += (Dw ? " " : "") + Qw)), this.startSpan(Math.max(Pw, pw), tw), ew.opaque) return;
        let hw = ww.tree && ww.tree.prop(Fw.f.mounted);
        if (hw && hw.overlay) {
          let Fw = ww.node.enter(hw.overlay[0].from + pw, 1),
            jw = this.highlighters.filter((ww => !ww.scope || ww.scope(hw.tree.type))),
            Lw = ww.firstChild();
          for (let Kw = 0, ew = pw;; Kw++) {
            let Qw = Kw < hw.overlay.length ? hw.overlay[Kw] : null,
              Ew = Qw ? Qw.from + pw : ow,
              Zw = Math.max(Pw, ew),
              gw = Math.min(Uw, Ew);
            if (Zw < gw && Lw)
              for (; ww.from < gw && (this.highlightRange(ww, Zw, gw, Dw, uw), this.startSpan(Math.min(gw, ww.to), tw), !(ww.to >= Ew) && ww.nextSibling()););
            if (!Qw || Ew > Uw) break;
            ew = Qw.to + pw, ew > Pw && (this.highlightRange(Fw.cursor(), Math.max(Pw, Qw.from + pw), Math.min(Uw, ew), "", jw), this.startSpan(Math.min(Uw, ew), tw))
          }
          Lw && ww.parent()
        } else if (ww.firstChild()) {
          hw && (Dw = "");
          do {
            if (!(ww.to <= Pw)) {
              if (ww.from >= Uw) break;
              this.highlightRange(ww, Pw, Uw, Dw, uw), this.startSpan(Math.min(Uw, ww.to), tw)
            }
          } while (ww.nextSibling());
          ww.parent()
        }
      }
    }
    const hw = uw.define,
      Ew = hw(),
      Zw = hw(),
      gw = hw(Zw),
      Ww = hw(Zw),
      nw = hw(),
      sw = hw(nw),
      aw = hw(nw),
      Aw = hw(),
      lw = hw(Aw),
      dw = hw(),
      Hw = hw(),
      qw = hw(),
      Mw = hw(qw),
      mw = hw(),
      fw = {
        comment: Ew,
        lineComment: hw(Ew),
        blockComment: hw(Ew),
        docComment: hw(Ew),
        name: Zw,
        variableName: hw(Zw),
        typeName: gw,
        tagName: hw(gw),
        propertyName: Ww,
        attributeName: hw(Ww),
        className: hw(Zw),
        labelName: hw(Zw),
        namespace: hw(Zw),
        macroName: hw(Zw),
        literal: nw,
        string: sw,
        docString: hw(sw),
        character: hw(sw),
        attributeValue: hw(sw),
        number: aw,
        integer: hw(aw),
        float: hw(aw),
        bool: hw(nw),
        regexp: hw(nw),
        escape: hw(nw),
        color: hw(nw),
        url: hw(nw),
        keyword: dw,
        self: hw(dw),
        null: hw(dw),
        atom: hw(dw),
        unit: hw(dw),
        modifier: hw(dw),
        operatorKeyword: hw(dw),
        controlKeyword: hw(dw),
        definitionKeyword: hw(dw),
        moduleKeyword: hw(dw),
        operator: Hw,
        derefOperator: hw(Hw),
        arithmeticOperator: hw(Hw),
        logicOperator: hw(Hw),
        bitwiseOperator: hw(Hw),
        compareOperator: hw(Hw),
        updateOperator: hw(Hw),
        definitionOperator: hw(Hw),
        typeOperator: hw(Hw),
        controlOperator: hw(Hw),
        punctuation: qw,
        separator: hw(qw),
        bracket: Mw,
        angleBracket: hw(Mw),
        squareBracket: hw(Mw),
        paren: hw(Mw),
        brace: hw(Mw),
        content: Aw,
        heading: lw,
        heading1: hw(lw),
        heading2: hw(lw),
        heading3: hw(lw),
        heading4: hw(lw),
        heading5: hw(lw),
        heading6: hw(lw),
        contentSeparator: hw(Aw),
        list: hw(Aw),
        quote: hw(Aw),
        emphasis: hw(Aw),
        strong: hw(Aw),
        link: hw(Aw),
        monospace: hw(Aw),
        strikethrough: hw(Aw),
        inserted: hw(),
        deleted: hw(),
        changed: hw(),
        invalid: hw(),
        meta: mw,
        documentMeta: hw(mw),
        annotation: hw(mw),
        processingInstruction: hw(mw),
        definition: uw.defineModifier("definition"),
        constant: uw.defineModifier("constant"),
        function: uw.defineModifier("function"),
        standard: uw.defineModifier("standard"),
        local: uw.defineModifier("local"),
        special: uw.defineModifier("special")
      };
    for (let Bw in fw) {
      let ww = fw[Bw];
      ww instanceof uw && (ww.name = Bw)
    }
    tw([{
      tag: fw.link,
      class: "tok-link"
    }, {
      tag: fw.heading,
      class: "tok-heading"
    }, {
      tag: fw.emphasis,
      class: "tok-emphasis"
    }, {
      tag: fw.strong,
      class: "tok-strong"
    }, {
      tag: fw.keyword,
      class: "tok-keyword"
    }, {
      tag: fw.atom,
      class: "tok-atom"
    }, {
      tag: fw.bool,
      class: "tok-bool"
    }, {
      tag: fw.url,
      class: "tok-url"
    }, {
      tag: fw.labelName,
      class: "tok-labelName"
    }, {
      tag: fw.inserted,
      class: "tok-inserted"
    }, {
      tag: fw.deleted,
      class: "tok-deleted"
    }, {
      tag: fw.literal,
      class: "tok-literal"
    }, {
      tag: fw.string,
      class: "tok-string"
    }, {
      tag: fw.number,
      class: "tok-number"
    }, {
      tag: [fw.regexp, fw.escape, fw.special(fw.string)],
      class: "tok-string2"
    }, {
      tag: fw.variableName,
      class: "tok-variableName"
    }, {
      tag: fw.local(fw.variableName),
      class: "tok-variableName tok-local"
    }, {
      tag: fw.definition(fw.variableName),
      class: "tok-variableName tok-definition"
    }, {
      tag: fw.special(fw.variableName),
      class: "tok-variableName2"
    }, {
      tag: fw.definition(fw.propertyName),
      class: "tok-propertyName tok-definition"
    }, {
      tag: fw.typeName,
      class: "tok-typeName"
    }, {
      tag: fw.namespace,
      class: "tok-namespace"
    }, {
      tag: fw.className,
      class: "tok-className"
    }, {
      tag: fw.macroName,
      class: "tok-macroName"
    }, {
      tag: fw.propertyName,
      class: "tok-propertyName"
    }, {
      tag: fw.operator,
      class: "tok-operator"
    }, {
      tag: fw.comment,
      class: "tok-comment"
    }, {
      tag: fw.meta,
      class: "tok-meta"
    }, {
      tag: fw.invalid,
      class: "tok-invalid"
    }, {
      tag: fw.punctuation,
      class: "tok-punctuation"
    }])
  },
  55431: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => pw.l,
      i: () => jw.u,
      j: () => jw.H,
      l: () => jw.K,
      o: () => pw.p,
      r: () => dU,
      u: () => pw.Q,
      y: () => pw.nb
    });
    var Fw = Uw(1840),
      Dw = Uw(1838),
      uw = Uw(76),
      jw = Uw(55385),
      pw = Uw(55391),
      ow = Uw(55407),
      Lw = Uw(55411);

    function Kw(ww, Pw) {
      return Uw => {
        let {
          state: Fw,
          dispatch: Dw
        } = Uw;
        if (Fw.readOnly) return !1;
        let uw = ww(Pw, Fw);
        return !!uw && (Dw(Fw.update(uw)), !0)
      }
    }
    const tw = Kw(gw, 0),
      ew = Kw(Zw, 0),
      Qw = Kw(((ww, Pw) => Zw(ww, Pw, function(ww) {
        let Pw = [];
        for (let Uw of ww.selection.Le) {
          let Fw = ww.doc.lineAt(Uw.from),
            Dw = Uw.to <= Fw.to ? Fw : ww.doc.lineAt(Uw.to);
          Dw.from > Fw.from && Dw.from == Uw.to && (Dw = Uw.to == Fw.to + 1 ? Fw : ww.doc.lineAt(Uw.to - 1));
          let uw = Pw.length - 1;
          uw >= 0 && Pw[uw].to > Fw.from ? Pw[uw].to = Dw.to : Pw.push({
            from: Fw.from + /^\s*/.exec(Fw.text)[0].length,
            to: Dw.to
          })
        }
        return Pw
      }(Pw))), 0);

    function hw(ww, Pw) {
      let Uw = ww.languageDataAt("commentTokens", Pw, 1);
      return Uw.length ? Uw[0] : {}
    }
    const Ew = 50;

    function Zw(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Pw.selection.Le,
        Fw = Uw.map((ww => hw(Pw, ww.from).block));
      if (!Fw.every((ww => ww))) return null;
      let Dw = Uw.map(((ww, Uw) => function(ww, Pw, Uw, Fw) {
        let Dw, uw, {
            open: jw,
            close: pw
          } = Pw,
          ow = ww.sliceDoc(Uw - Ew, Uw),
          Lw = ww.sliceDoc(Fw, Fw + Ew),
          Kw = /\s*$/.exec(ow)[0].length,
          tw = /^\s*/.exec(Lw)[0].length,
          ew = ow.length - Kw;
        if (ow.slice(ew - jw.length, ew) == jw && Lw.slice(tw, tw + pw.length) == pw) return {
          open: {
            pos: Uw - Kw,
            margin: Kw && 1
          },
          close: {
            pos: Fw + tw,
            margin: tw && 1
          }
        };
        Fw - Uw <= 2 * Ew ? Dw = uw = ww.sliceDoc(Uw, Fw) : (Dw = ww.sliceDoc(Uw, Uw + Ew), uw = ww.sliceDoc(Fw - Ew, Fw));
        let Qw = /^\s*/.exec(Dw)[0].length,
          hw = /\s*$/.exec(uw)[0].length,
          Zw = uw.length - hw - pw.length;
        return Dw.slice(Qw, Qw + jw.length) == jw && uw.slice(Zw, Zw + pw.length) == pw ? {
          open: {
            pos: Uw + Qw + jw.length,
            margin: /\s/.test(Dw.charAt(Qw + jw.length)) ? 1 : 0
          },
          close: {
            pos: Fw - hw - pw.length,
            margin: /\s/.test(uw.charAt(Zw - 1)) ? 1 : 0
          }
        } : null
      }(Pw, Fw[Uw], ww.from, ww.to)));
      if (2 != ww && !Dw.every((ww => ww))) return {
        changes: Pw.changes(Uw.map(((ww, Pw) => Dw[Pw] ? [] : [{
          from: ww.from,
          insert: Fw[Pw].open + " "
        }, {
          from: ww.to,
          insert: " " + Fw[Pw].close
        }])))
      };
      if (1 != ww && Dw.some((ww => ww))) {
        let ww = [];
        for (let Pw, Uw = 0; Uw < Dw.length; Uw++)
          if (Pw = Dw[Uw]) {
            let Dw = Fw[Uw],
              {
                open: uw,
                close: jw
              } = Pw;
            ww.push({
              from: uw.pos - Dw.open.length,
              to: uw.pos + uw.margin
            }, {
              from: jw.pos - jw.margin,
              to: jw.pos + Dw.close.length
            })
          } return {
          changes: ww
        }
      }
      return null
    }

    function gw(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Pw.selection.Le,
        Fw = [],
        Dw = -1;
      ww: for (let {
          from: uw,
          to: jw
        }
        of Uw) {
        let ww, Uw = Fw.length,
          pw = 1e9;
        for (let ow = uw; ow <= jw;) {
          let Uw = Pw.doc.lineAt(ow);
          if (void 0 == ww && (ww = hw(Pw, Uw.from).line, !ww)) continue ww;
          if (Uw.from > Dw && (uw == jw || jw > Uw.from)) {
            Dw = Uw.from;
            let Pw = /^\s*/.exec(Uw.text)[0].length,
              uw = Pw == Uw.length,
              jw = Uw.text.slice(Pw, Pw + ww.length) == ww ? Pw : -1;
            Pw < Uw.text.length && Pw < pw && (pw = Pw), Fw.push({
              line: Uw,
              comment: jw,
              token: ww,
              indent: Pw,
              empty: uw,
              single: !1
            })
          }
          ow = Uw.to + 1
        }
        if (pw < 1e9)
          for (let Pw = Uw; Pw < Fw.length; Pw++) Fw[Pw].indent < Fw[Pw].line.text.length && (Fw[Pw].indent = pw);
        Fw.length == Uw + 1 && (Fw[Uw].single = !0)
      }
      if (2 != ww && Fw.some((ww => ww.comment < 0 && (!ww.empty || ww.single)))) {
        let ww = [];
        for (let {
            line: Pw,
            token: Dw,
            indent: uw,
            empty: jw,
            single: pw
          }
          of Fw) !pw && jw || ww.push({
          from: Pw.from + uw,
          insert: Dw + " "
        });
        let Uw = Pw.changes(ww);
        return {
          changes: Uw,
          selection: Pw.selection.map(Uw, 1)
        }
      }
      if (1 != ww && Fw.some((ww => ww.comment >= 0))) {
        let ww = [];
        for (let {
            line: Pw,
            comment: Uw,
            token: Dw
          }
          of Fw)
          if (Uw >= 0) {
            let Fw = Pw.from + Uw,
              uw = Fw + Dw.length;
            " " == Pw.text[uw - Pw.from] && uw++, ww.push({
              from: Fw,
              to: uw
            })
          } return {
          changes: ww
        }
      }
      return null
    }
    const Ww = jw.c.define(),
      nw = jw.c.define(),
      sw = jw.p.define(),
      aw = jw.p.define({
        combine: ww => (0, jw.X)(ww, {
          minDepth: 100,
          newGroupDelay: 500,
          joinToEvent: (ww, Pw) => Pw
        }, {
          minDepth: Math.max,
          newGroupDelay: Math.min,
          joinToEvent: (ww, Pw) => (Uw, Fw) => ww(Uw, Fw) || Pw(Uw, Fw)
        })
      }),
      Aw = jw.K.define({
        create: () => vw.empty,
        update(ww, Pw) {
          let Uw = Pw.state.facet(aw),
            Fw = Pw.annotation(Ww);
          if (Fw) {
            let Dw = mw.fromTransaction(Pw, Fw.selection),
              uw = Fw.side,
              jw = 0 == uw ? ww.undone : ww.done;
            return jw = Dw ? fw(jw, jw.length, Uw.minDepth, Dw) : Sw(jw, Pw.startState.selection), new vw(0 == uw ? Fw.rest : jw, 0 == uw ? jw : Fw.rest)
          }
          let Dw = Pw.annotation(nw);
          if ("full" != Dw && "before" != Dw || (ww = ww.isolate()), !1 === Pw.annotation(jw.Q.addToHistory)) return Pw.changes.empty ? ww : ww.addMapping(Pw.changes.desc);
          let uw = mw.fromTransaction(Pw),
            pw = Pw.annotation(jw.Q.time),
            ow = Pw.annotation(jw.Q.userEvent);
          return uw ? ww = ww.addChanges(uw, pw, ow, Uw, Pw) : Pw.selection && (ww = ww.addSelection(Pw.startState.selection, pw, ow, Uw.newGroupDelay)), "full" != Dw && "after" != Dw || (ww = ww.isolate()), ww
        },
        toJSON: ww => ({
          done: ww.done.map((ww => ww.toJSON())),
          undone: ww.undone.map((ww => ww.toJSON()))
        }),
        fromJSON: ww => new vw(ww.done.map(mw.fromJSON), ww.undone.map(mw.fromJSON))
      });

    function lw(ww, Pw) {
      return function(Uw) {
        let {
          state: Fw,
          dispatch: Dw
        } = Uw;
        if (!Pw && Fw.readOnly) return !1;
        let uw = Fw.field(Aw, !1);
        if (!uw) return !1;
        let jw = uw.pop(ww, Fw, Pw);
        return !!jw && (Dw(jw), !0)
      }
    }
    const dw = lw(0, !1),
      Hw = lw(1, !1),
      qw = lw(0, !0),
      Mw = lw(1, !0);
    class mw {
      constructor(ww, Pw, Uw, Fw, Dw) {
        this.changes = ww, this.effects = Pw, this.mapped = Uw, this.startSelection = Fw, this.selectionsAfter = Dw
      }
      setSelAfter(ww) {
        return new mw(this.changes, this.effects, this.mapped, this.startSelection, ww)
      }
      toJSON() {
        var ww, Pw, Uw;
        return {
          changes: null === (ww = this.changes) || void 0 === ww ? void 0 : ww.toJSON(),
          mapped: null === (Pw = this.mapped) || void 0 === Pw ? void 0 : Pw.toJSON(),
          startSelection: null === (Uw = this.startSelection) || void 0 === Uw ? void 0 : Uw.toJSON(),
          selectionsAfter: this.selectionsAfter.map((ww => ww.toJSON()))
        }
      }
      static fromJSON(ww) {
        return new mw(ww.changes && jw.ChangeSet.fromJSON(ww.changes), [], ww.mapped && jw.f.fromJSON(ww.mapped), ww.startSelection && jw.j.fromJSON(ww.startSelection), ww.selectionsAfter.map(jw.j.fromJSON))
      }
      static fromTransaction(ww, Pw) {
        let Uw = zw;
        for (let Fw of ww.startState.facet(sw)) {
          let Pw = Fw(ww);
          Pw.length && (Uw = Uw.concat(Pw))
        }
        return !Uw.length && ww.changes.empty ? null : new mw(ww.changes.invert(ww.startState.doc), Uw, void 0, Pw || ww.startState.selection, zw)
      }
      static selection(ww) {
        return new mw(void 0, zw, void 0, void 0, ww)
      }
    }

    function fw(ww, Pw, Uw, Fw) {
      let Dw = Pw + 1 > Uw + 20 ? Pw - Uw - 1 : 0,
        uw = ww.slice(Dw, Pw);
      return uw.push(Fw), uw
    }

    function Bw(ww, Pw) {
      return ww.length ? Pw.length ? ww.concat(Pw) : ww : Pw
    }
    const zw = [],
      Yw = 200;

    function Sw(ww, Pw) {
      if (ww.length) {
        let Uw = ww[ww.length - 1],
          Fw = Uw.selectionsAfter.slice(Math.max(0, Uw.selectionsAfter.length - Yw));
        return Fw.length && Fw[Fw.length - 1].eq(Pw) ? ww : (Fw.push(Pw), fw(ww, ww.length - 1, 1e9, Uw.setSelAfter(Fw)))
      }
      return [mw.selection([Pw])]
    }

    function iw(ww) {
      let Pw = ww[ww.length - 1],
        Uw = ww.slice();
      return Uw[ww.length - 1] = Pw.setSelAfter(Pw.selectionsAfter.slice(0, Pw.selectionsAfter.length - 1)), Uw
    }

    function kw(ww, Pw) {
      if (!ww.length) return ww;
      let Uw = ww.length,
        Fw = zw;
      for (; Uw;) {
        let Dw = xw(ww[Uw - 1], Pw, Fw);
        if (Dw.changes && !Dw.changes.empty || Dw.effects.length) {
          let Pw = ww.slice(0, Uw);
          return Pw[Uw - 1] = Dw, Pw
        }
        Pw = Dw.mapped, Uw--, Fw = Dw.selectionsAfter
      }
      return Fw.length ? [mw.selection(Fw)] : zw
    }

    function xw(ww, Pw, Uw) {
      let Fw = Bw(ww.selectionsAfter.length ? ww.selectionsAfter.map((ww => ww.map(Pw))) : zw, Uw);
      if (!ww.changes) return mw.selection(Fw);
      let Dw = ww.changes.map(Pw),
        uw = Pw.mapDesc(ww.changes, !0),
        pw = ww.mapped ? ww.mapped.composeDesc(uw) : uw;
      return new mw(Dw, jw.H.mapEffects(ww.effects, Pw), pw, ww.startSelection.map(uw), Fw)
    }
    const Gw = /^(input\.type|delete)($|\.)/;
    class vw {
      constructor(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
        this.done = ww, this.undone = Pw, this.prevTime = Uw, this.prevUserEvent = Fw
      }
      isolate() {
        return this.prevTime ? new vw(this.done, this.undone) : this
      }
      addChanges(ww, Pw, Uw, Fw, Dw) {
        let uw = this.done,
          pw = uw[uw.length - 1];
        return uw = pw && pw.changes && !pw.changes.empty && ww.changes && (!Uw || Gw.test(Uw)) && (!pw.selectionsAfter.length && Pw - this.prevTime < Fw.newGroupDelay && Fw.joinToEvent(Dw, function(ww, Pw) {
          let Uw = [],
            Fw = !1;
          return ww.iterChangedRanges(((ww, Pw) => Uw.push(ww, Pw))), Pw.iterChangedRanges(((ww, Pw, Dw, uw) => {
            for (let jw = 0; jw < Uw.length;) {
              let ww = Uw[jw++],
                Pw = Uw[jw++];
              uw >= ww && Dw <= Pw && (Fw = !0)
            }
          })), Fw
        }(pw.changes, ww.changes)) || "input.type.compose" == Uw) ? fw(uw, uw.length - 1, Fw.minDepth, new mw(ww.changes.compose(pw.changes), Bw(jw.H.mapEffects(ww.effects, pw.changes), pw.effects), pw.mapped, pw.startSelection, zw)) : fw(uw, uw.length, Fw.minDepth, ww), new vw(uw, zw, Pw, Uw)
      }
      addSelection(ww, Pw, Uw, Fw) {
        let Dw = this.done.length ? this.done[this.done.length - 1].selectionsAfter : zw;
        return Dw.length > 0 && Pw - this.prevTime < Fw && Uw == this.prevUserEvent && Uw && /^select($|\.)/.test(Uw) && (uw = Dw[Dw.length - 1], jw = ww, uw.Le.length == jw.Le.length && 0 === uw.Le.filter(((ww, Pw) => ww.empty != jw.Le[Pw].empty)).length) ? this : new vw(Sw(this.done, ww), this.undone, Pw, Uw);
        var uw, jw
      }
      addMapping(ww) {
        return new vw(kw(this.done, ww), kw(this.undone, ww), this.prevTime, this.prevUserEvent)
      }
      pop(ww, Pw, Uw) {
        let Fw = 0 == ww ? this.done : this.undone;
        if (0 == Fw.length) return null;
        let Dw = Fw[Fw.length - 1],
          uw = Dw.selectionsAfter[0] || (Dw.startSelection ? Dw.startSelection.map(Dw.changes.invertedDesc, 1) : Pw.selection);
        if (Uw && Dw.selectionsAfter.length) return Pw.update({
          selection: Dw.selectionsAfter[Dw.selectionsAfter.length - 1],
          annotations: Ww.of({
            side: ww,
            rest: iw(Fw),
            selection: uw
          }),
          userEvent: 0 == ww ? "select.undo" : "select.redo",
          scrollIntoView: !0
        });
        if (Dw.changes) {
          let Uw = 1 == Fw.length ? zw : Fw.slice(0, Fw.length - 1);
          return Dw.mapped && (Uw = kw(Uw, Dw.mapped)), Pw.update({
            changes: Dw.changes,
            selection: Dw.startSelection,
            effects: Dw.effects,
            annotations: Ww.of({
              side: ww,
              rest: Uw,
              selection: uw
            }),
            filter: !1,
            userEvent: 0 == ww ? "undo" : "redo",
            scrollIntoView: !0
          })
        }
        return null
      }
    }
    vw.empty = new vw(zw, zw);
    const Cw = [{
      key: "Mod-z",
      run: dw,
      preventDefault: !0
    }, {
      key: "Mod-y",
      mac: "Mod-Shift-z",
      run: Hw,
      preventDefault: !0
    }, {
      linux: "Ctrl-Shift-z",
      run: Hw,
      preventDefault: !0
    }, {
      key: "Mod-u",
      run: qw,
      preventDefault: !0
    }, {
      key: "Alt-u",
      mac: "Mod-Shift-u",
      run: Mw,
      preventDefault: !0
    }];

    function yw(ww, Pw) {
      return jw.j.create(ww.Le.map(Pw), ww.mainIndex)
    }

    function Rw(ww, Pw) {
      return ww.update({
        selection: Pw,
        scrollIntoView: !0,
        userEvent: "select"
      })
    }

    function Ow(ww, Pw) {
      let {
        state: Uw,
        dispatch: Fw
      } = ww, Dw = yw(Uw.selection, Pw);
      return !Dw.eq(Uw.selection, !0) && (Fw(Rw(Uw, Dw)), !0)
    }

    function Tw(ww, Pw) {
      return jw.j.cursor(Pw ? ww.to : ww.from)
    }

    function Jw(ww, Pw) {
      return Ow(ww, (Uw => Uw.empty ? ww.moveByChar(Uw, Pw) : Tw(Uw, Pw)))
    }

    function Vw(ww) {
      return ww.textDirectionAt(ww.state.selection.main.head) == pw.h.LTR
    }
    const rw = ww => Jw(ww, !Vw(ww)),
      Iw = ww => Jw(ww, Vw(ww));

    function Xw(ww, Pw) {
      return Ow(ww, (Uw => Uw.empty ? ww.moveByGroup(Uw, Pw) : Tw(Uw, Pw)))
    }
    "undefined" != typeof Intl && Intl.Segmenter;

    function Nw(ww, Pw, Uw) {
      if (Pw.type.prop(Uw)) return !0;
      let Fw = Pw.to - Pw.from;
      return Fw && (Fw > 2 || /[^\s,.;:]/.test(ww.sliceDoc(Pw.from, Pw.to))) || Pw.firstChild
    }

    function bw(ww, Pw, Uw) {
      let Fw, Dw, uw = (0, ow.sb)(ww).resolveInner(Pw.head),
        pw = Uw ? Lw.f.closedBy : Lw.f.openedBy;
      for (let jw = Pw.head;;) {
        let Pw = Uw ? uw.childAfter(jw) : uw.childBefore(jw);
        if (!Pw) break;
        Nw(ww, Pw, pw) ? uw = Pw : jw = Uw ? Pw.to : Pw.from
      }
      return Dw = uw.type.prop(pw) && (Fw = Uw ? (0, ow.hb)(ww, uw.from, 1) : (0, ow.hb)(ww, uw.to, -1)) && Fw.matched ? Uw ? Fw.end.to : Fw.end.from : Uw ? uw.to : uw.from, jw.j.cursor(Dw, Uw ? -1 : 1)
    }

    function wP(ww, Pw) {
      return Ow(ww, (Uw => {
        if (!Uw.empty) return Tw(Uw, Pw);
        let Fw = ww.moveVertically(Uw, Pw);
        return Fw.head != Uw.head ? Fw : ww.moveToLineBoundary(Uw, Pw)
      }))
    }
    const PP = ww => wP(ww, !1),
      UP = ww => wP(ww, !0);

    function FP(ww) {
      let Pw, Uw = ww.scrollDOM.clientHeight < ww.scrollDOM.scrollHeight - 2,
        Fw = 0,
        Dw = 0;
      if (Uw) {
        for (let Pw of ww.state.facet(pw.l.scrollMargins)) {
          let Uw = Pw(ww);
          (null === Uw || void 0 === Uw ? void 0 : Uw.top) && (Fw = Math.max(null === Uw || void 0 === Uw ? void 0 : Uw.top, Fw)), (null === Uw || void 0 === Uw ? void 0 : Uw.bottom) && (Dw = Math.max(null === Uw || void 0 === Uw ? void 0 : Uw.bottom, Dw))
        }
        Pw = ww.scrollDOM.clientHeight - Fw - Dw
      } else Pw = (ww.dom.ownerDocument.defaultView || window).innerHeight;
      return {
        marginTop: Fw,
        marginBottom: Dw,
        selfScroll: Uw,
        height: Math.max(ww.defaultLineHeight, Pw - 5)
      }
    }

    function DP(ww, Pw) {
      let Uw, Fw = FP(ww),
        {
          state: Dw
        } = ww,
        uw = yw(Dw.selection, (Uw => Uw.empty ? ww.moveVertically(Uw, Pw, Fw.height) : Tw(Uw, Pw)));
      if (uw.eq(Dw.selection)) return !1;
      if (Fw.selfScroll) {
        let Pw = ww.coordsAtPos(Dw.selection.main.head),
          jw = ww.scrollDOM.getBoundingClientRect(),
          ow = jw.top + Fw.marginTop,
          Lw = jw.bottom - Fw.marginBottom;
        Pw && Pw.top > ow && Pw.bottom < Lw && (Uw = pw.l.scrollIntoView(uw.main.head, {
          y: "start",
          yMargin: Pw.top - ow
        }))
      }
      return ww.dispatch(Rw(Dw, uw), {
        effects: Uw
      }), !0
    }
    const uP = ww => DP(ww, !1),
      jP = ww => DP(ww, !0);

    function pP(ww, Pw, Uw) {
      let Fw = ww.lineBlockAt(Pw.head),
        Dw = ww.moveToLineBoundary(Pw, Uw);
      if (Dw.head == Pw.head && Dw.head != (Uw ? Fw.to : Fw.from) && (Dw = ww.moveToLineBoundary(Pw, Uw, !1)), !Uw && Dw.head == Fw.from && Fw.length) {
        let Uw = /^\s*/.exec(ww.state.sliceDoc(Fw.from, Math.min(Fw.from + 100, Fw.to)))[0].length;
        Uw && Pw.head != Fw.from + Uw && (Dw = jw.j.cursor(Fw.from + Uw))
      }
      return Dw
    }

    function oP(ww, Pw, Uw) {
      let Fw = !1,
        Dw = yw(ww.selection, (Pw => {
          let Dw = (0, ow.hb)(ww, Pw.head, -1) || (0, ow.hb)(ww, Pw.head, 1) || Pw.head > 0 && (0, ow.hb)(ww, Pw.head - 1, 1) || Pw.head < ww.doc.length && (0, ow.hb)(ww, Pw.head + 1, -1);
          if (!Dw || !Dw.end) return Pw;
          Fw = !0;
          let uw = Dw.start.from == Pw.head ? Dw.end.to : Dw.end.from;
          return Uw ? jw.j.range(Pw.anchor, uw) : jw.j.cursor(uw)
        }));
      return !!Fw && (Pw(Rw(ww, Dw)), !0)
    }

    function LP(ww, Pw) {
      let Uw = yw(ww.state.selection, (ww => {
        let Uw = Pw(ww);
        return jw.j.range(ww.anchor, Uw.head, Uw.goalColumn, Uw.bidiLevel || void 0, Uw.assoc)
      }));
      return !Uw.eq(ww.state.selection) && (ww.dispatch(Rw(ww.state, Uw)), !0)
    }

    function KP(ww, Pw) {
      return LP(ww, (Uw => ww.moveByChar(Uw, Pw)))
    }
    const tP = ww => KP(ww, !Vw(ww)),
      eP = ww => KP(ww, Vw(ww));

    function QP(ww, Pw) {
      return LP(ww, (Uw => ww.moveByGroup(Uw, Pw)))
    }

    function hP(ww, Pw) {
      return LP(ww, (Uw => ww.moveVertically(Uw, Pw)))
    }
    const EP = ww => hP(ww, !1),
      ZP = ww => hP(ww, !0);

    function gP(ww, Pw) {
      return LP(ww, (Uw => ww.moveVertically(Uw, Pw, FP(ww).height)))
    }
    const WP = ww => gP(ww, !1),
      nP = ww => gP(ww, !0),
      sP = ww => {
        let {
          state: Pw,
          dispatch: Uw
        } = ww;
        return Uw(Rw(Pw, {
          anchor: 0
        })), !0
      },
      aP = ww => {
        let {
          state: Pw,
          dispatch: Uw
        } = ww;
        return Uw(Rw(Pw, {
          anchor: Pw.doc.length
        })), !0
      },
      AP = ww => {
        let {
          state: Pw,
          dispatch: Uw
        } = ww;
        return Uw(Rw(Pw, {
          anchor: Pw.selection.main.anchor,
          head: 0
        })), !0
      },
      lP = ww => {
        let {
          state: Pw,
          dispatch: Uw
        } = ww;
        return Uw(Rw(Pw, {
          anchor: Pw.selection.main.anchor,
          head: Pw.doc.length
        })), !0
      };

    function dP(ww, Pw) {
      let {
        state: Uw
      } = ww, Fw = Uw.selection, Dw = Uw.selection.Le.slice();
      for (let uw of Uw.selection.Le) {
        let Fw = Uw.doc.lineAt(uw.head);
        if (Pw ? Fw.to < ww.state.doc.length : Fw.from > 0)
          for (let Uw = uw;;) {
            let uw = ww.moveVertically(Uw, Pw);
            if (uw.head < Fw.from || uw.head > Fw.to) {
              Dw.some((ww => ww.head == uw.head)) || Dw.push(uw);
              break
            }
            if (uw.head == Uw.head) break;
            Uw = uw
          }
      }
      return Dw.length != Fw.Le.length && (ww.dispatch(Rw(Uw, jw.j.create(Dw, Dw.length - 1))), !0)
    }

    function HP(ww, Pw) {
      if (ww.state.readOnly) return !1;
      let Uw = "delete.selection",
        {
          state: Fw
        } = ww,
        Dw = Fw.changeByRange((Fw => {
          let {
            from: Dw,
            to: uw
          } = Fw;
          if (Dw == uw) {
            let jw = Pw(Fw);
            jw < Dw ? (Uw = "delete.backward", jw = qP(ww, jw, !1)) : jw > Dw && (Uw = "delete.forward", jw = qP(ww, jw, !0)), Dw = Math.min(Dw, jw), uw = Math.max(uw, jw)
          } else Dw = qP(ww, Dw, !1), uw = qP(ww, uw, !0);
          return Dw == uw ? {
            range: Fw
          } : {
            changes: {
              from: Dw,
              to: uw
            },
            range: jw.j.cursor(Dw, Dw < Fw.head ? -1 : 1)
          }
        }));
      return !Dw.changes.empty && (ww.dispatch(Fw.update(Dw, {
        scrollIntoView: !0,
        userEvent: Uw,
        effects: "delete.selection" == Uw ? pw.l.announce.of(Fw.phrase("Selection deleted")) : void 0
      })), !0)
    }

    function qP(ww, Pw, Uw) {
      if (ww instanceof pw.l)
        for (let Fw of ww.state.facet(pw.l.atomicRanges).map((Pw => Pw(ww)))) Fw.between(Pw, Pw, ((ww, Fw) => {
          ww < Pw && Fw > Pw && (Pw = Uw ? Fw : ww)
        }));
      return Pw
    }
    const MP = (ww, Pw, Uw) => HP(ww, (Fw => {
        let Dw, uw, pw = Fw.from,
          {
            state: Lw
          } = ww,
          Kw = Lw.doc.lineAt(pw);
        if (Uw && !Pw && pw > Kw.from && pw < Kw.from + 200 && !/[^ \t]/.test(Dw = Kw.text.slice(0, pw - Kw.from))) {
          if ("\t" == Dw[Dw.length - 1]) return pw - 1;
          let ww = (0, jw.Y)(Dw, Lw.tabSize) % (0, ow.T)(Lw) || (0, ow.T)(Lw);
          for (let Pw = 0; Pw < ww && " " == Dw[Dw.length - 1 - Pw]; Pw++) pw--;
          uw = pw
        } else uw = (0, jw.Z)(Kw.text, pw - Kw.from, Pw, Pw) + Kw.from, uw == pw && Kw.number != (Pw ? Lw.doc.lines : 1) ? uw += Pw ? 1 : -1 : !Pw && /[\ufe00-\ufe0f]/.test(Kw.text.slice(uw - Kw.from, pw - Kw.from)) && (uw = (0, jw.Z)(Kw.text, uw - Kw.from, !1, !1) + Kw.from);
        return uw
      })),
      mP = ww => MP(ww, !1, !0),
      fP = ww => MP(ww, !0, !1),
      BP = (ww, Pw) => HP(ww, (Uw => {
        let Fw = Uw.head,
          {
            state: Dw
          } = ww,
          uw = Dw.doc.lineAt(Fw),
          pw = Dw.charCategorizer(Fw);
        for (let ww = null;;) {
          if (Fw == (Pw ? uw.to : uw.from)) {
            Fw == Uw.head && uw.number != (Pw ? Dw.doc.lines : 1) && (Fw += Pw ? 1 : -1);
            break
          }
          let ow = (0, jw.Z)(uw.text, Fw - uw.from, Pw) + uw.from,
            Lw = uw.text.slice(Math.min(Fw, ow) - uw.from, Math.max(Fw, ow) - uw.from),
            Kw = pw(Lw);
          if (null != ww && Kw != ww) break;
          " " == Lw && Fw == Uw.head || (ww = Kw), Fw = ow
        }
        return Fw
      })),
      zP = ww => BP(ww, !1);

    function YP(ww) {
      let Pw = [],
        Uw = -1;
      for (let Fw of ww.selection.Le) {
        let Dw = ww.doc.lineAt(Fw.from),
          uw = ww.doc.lineAt(Fw.to);
        if (Fw.empty || Fw.to != uw.from || (uw = ww.doc.lineAt(Fw.to - 1)), Uw >= Dw.number) {
          let ww = Pw[Pw.length - 1];
          ww.to = uw.to, ww.Le.push(Fw)
        } else Pw.push({
          from: Dw.from,
          to: uw.to,
          Le: [Fw]
        });
        Uw = uw.number + 1
      }
      return Pw
    }

    function SP(ww, Pw, Uw) {
      if (ww.readOnly) return !1;
      let Fw = [],
        Dw = [];
      for (let uw of YP(ww)) {
        if (Uw ? uw.to == ww.doc.length : 0 == uw.from) continue;
        let Pw = ww.doc.lineAt(Uw ? uw.to + 1 : uw.from - 1),
          pw = Pw.length + 1;
        if (Uw) {
          Fw.push({
            from: uw.to,
            to: Pw.to
          }, {
            from: uw.from,
            insert: Pw.text + ww.lineBreak
          });
          for (let Pw of uw.Le) Dw.push(jw.j.range(Math.min(ww.doc.length, Pw.anchor + pw), Math.min(ww.doc.length, Pw.head + pw)))
        } else {
          Fw.push({
            from: Pw.from,
            to: uw.from
          }, {
            from: uw.to,
            insert: ww.lineBreak + Pw.text
          });
          for (let ww of uw.Le) Dw.push(jw.j.range(ww.anchor - pw, ww.head - pw))
        }
      }
      return !!Fw.length && (Pw(ww.update({
        changes: Fw,
        scrollIntoView: !0,
        selection: jw.j.create(Dw, ww.selection.mainIndex),
        userEvent: "move.line"
      })), !0)
    }

    function iP(ww, Pw, Uw) {
      if (ww.readOnly) return !1;
      let Fw = [];
      for (let uw of YP(ww)) Uw ? Fw.push({
        from: uw.from,
        insert: ww.doc.slice(uw.from, uw.to) + ww.lineBreak
      }) : Fw.push({
        from: uw.to,
        insert: ww.lineBreak + ww.doc.slice(uw.from, uw.to)
      });
      let Dw = ww.changes(Fw);
      return Pw(ww.update({
        changes: Dw,
        selection: ww.selection.map(Dw, Uw ? 1 : -1),
        scrollIntoView: !0,
        userEvent: "input.copyline"
      })), !0
    }
    const kP = xP(!1);

    function xP(ww) {
      return Pw => {
        let {
          state: Uw,
          dispatch: Fw
        } = Pw;
        if (Uw.readOnly) return !1;
        let Dw = Uw.changeByRange((Pw => {
          let {
            from: Fw,
            to: Dw
          } = Pw, uw = Uw.doc.lineAt(Fw), pw = !ww && Fw == Dw && function(ww, Pw) {
            if (/\(\)|\[\]|\{\}/.test(ww.sliceDoc(Pw - 1, Pw + 1))) return {
              from: Pw,
              to: Pw
            };
            let Uw, Fw = (0, ow.sb)(ww).resolveInner(Pw),
              Dw = Fw.childBefore(Pw),
              uw = Fw.childAfter(Pw);
            return Dw && uw && Dw.to <= Pw && uw.from >= Pw && (Uw = Dw.type.prop(Lw.f.closedBy)) && Uw.indexOf(uw.name) > -1 && ww.doc.lineAt(Dw.to).from == ww.doc.lineAt(uw.from).from && !/\S/.test(ww.sliceDoc(Dw.to, uw.from)) ? {
              from: Dw.to,
              to: uw.from
            } : null
          }(Uw, Fw);
          ww && (Fw = Dw = (Dw <= uw.to ? uw : Uw.doc.lineAt(Dw)).to);
          let Kw = new ow.e(Uw, {
              simulateBreak: Fw,
              simulateDoubleBreak: !!pw
            }),
            tw = (0, ow.V)(Kw, Fw);
          for (null == tw && (tw = (0, jw.Y)(/^\s*/.exec(Uw.doc.lineAt(Fw).text)[0], Uw.tabSize)); Dw < uw.to && /\s/.test(uw.text[Dw - uw.from]);) Dw++;
          pw ? ({
            from: Fw,
            to: Dw
          } = pw) : Fw > uw.from && Fw < uw.from + 100 && !/\S/.test(uw.text.slice(0, Fw)) && (Fw = uw.from);
          let ew = ["", (0, ow.eb)(Uw, tw)];
          return pw && ew.push((0, ow.eb)(Uw, Kw.lineIndent(uw.from, -1))), {
            changes: {
              from: Fw,
              to: Dw,
              insert: jw.N.of(ew)
            },
            range: jw.j.cursor(Fw + 1 + ew[1].length)
          }
        }));
        return Fw(Uw.update(Dw, {
          scrollIntoView: !0,
          userEvent: "input"
        })), !0
      }
    }

    function GP(ww, Pw) {
      let Uw = -1;
      return ww.changeByRange((Fw => {
        let Dw = [];
        for (let jw = Fw.from; jw <= Fw.to;) {
          let uw = ww.doc.lineAt(jw);
          uw.number > Uw && (Fw.empty || Fw.to > uw.from) && (Pw(uw, Dw, Fw), Uw = uw.number), jw = uw.to + 1
        }
        let uw = ww.changes(Dw);
        return {
          changes: Dw,
          range: jw.j.range(uw.mapPos(Fw.anchor, 1), uw.mapPos(Fw.head, 1))
        }
      }))
    }
    const vP = ww => {
        let {
          state: Pw,
          dispatch: Uw
        } = ww;
        return !Pw.readOnly && (Uw(Pw.update(GP(Pw, ((ww, Uw) => {
          Uw.push({
            from: ww.from,
            insert: Pw.facet(ow.fb)
          })
        })), {
          userEvent: "input.indent"
        })), !0)
      },
      CP = ww => {
        let {
          state: Pw,
          dispatch: Uw
        } = ww;
        return !Pw.readOnly && (Uw(Pw.update(GP(Pw, ((ww, Uw) => {
          let Fw = /^\s*/.exec(ww.text)[0];
          if (!Fw) return;
          let Dw = (0, jw.Y)(Fw, Pw.tabSize),
            uw = 0,
            pw = (0, ow.eb)(Pw, Math.max(0, Dw - (0, ow.T)(Pw)));
          for (; uw < Fw.length && uw < pw.length && Fw.charCodeAt(uw) == pw.charCodeAt(uw);) uw++;
          Uw.push({
            from: ww.from + uw,
            to: ww.from + Fw.length,
            insert: pw.slice(uw)
          })
        })), {
          userEvent: "delete.dedent"
        })), !0)
      },
      yP = [{
        key: "Alt-ArrowLeft",
        mac: "Ctrl-ArrowLeft",
        run: ww => Ow(ww, (Pw => bw(ww.state, Pw, !Vw(ww)))),
        shift: ww => LP(ww, (Pw => bw(ww.state, Pw, !Vw(ww))))
      }, {
        key: "Alt-ArrowRight",
        mac: "Ctrl-ArrowRight",
        run: ww => Ow(ww, (Pw => bw(ww.state, Pw, Vw(ww)))),
        shift: ww => LP(ww, (Pw => bw(ww.state, Pw, Vw(ww))))
      }, {
        key: "Alt-ArrowUp",
        run: ww => {
          let {
            state: Pw,
            dispatch: Uw
          } = ww;
          return SP(Pw, Uw, !1)
        }
      }, {
        key: "Shift-Alt-ArrowUp",
        run: ww => {
          let {
            state: Pw,
            dispatch: Uw
          } = ww;
          return iP(Pw, Uw, !1)
        }
      }, {
        key: "Alt-ArrowDown",
        run: ww => {
          let {
            state: Pw,
            dispatch: Uw
          } = ww;
          return SP(Pw, Uw, !0)
        }
      }, {
        key: "Shift-Alt-ArrowDown",
        run: ww => {
          let {
            state: Pw,
            dispatch: Uw
          } = ww;
          return iP(Pw, Uw, !0)
        }
      }, {
        key: "Mod-Alt-ArrowUp",
        run: ww => dP(ww, !1)
      }, {
        key: "Mod-Alt-ArrowDown",
        run: ww => dP(ww, !0)
      }, {
        key: "Escape",
        run: ww => {
          let {
            state: Pw,
            dispatch: Uw
          } = ww, Fw = Pw.selection, Dw = null;
          return Fw.Le.length > 1 ? Dw = jw.j.create([Fw.main]) : Fw.main.empty || (Dw = jw.j.create([jw.j.cursor(Fw.main.head)])), !!Dw && (Uw(Rw(Pw, Dw)), !0)
        }
      }, {
        key: "Mod-Enter",
        run: xP(!0)
      }, {
        key: "Alt-l",
        mac: "Ctrl-l",
        run: ww => {
          let {
            state: Pw,
            dispatch: Uw
          } = ww, Fw = YP(Pw).map((ww => {
            let {
              from: Uw,
              to: Fw
            } = ww;
            return jw.j.range(Uw, Math.min(Fw + 1, Pw.doc.length))
          }));
          return Uw(Pw.update({
            selection: jw.j.create(Fw),
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Mod-i",
        run: ww => {
          let {
            state: Pw,
            dispatch: Uw
          } = ww, Fw = yw(Pw.selection, (ww => {
            let Uw = (0, ow.sb)(Pw),
              Fw = Uw.resolveStack(ww.from, 1);
            if (ww.empty) {
              let Pw = Uw.resolveStack(ww.from, -1);
              Pw.node.from >= Fw.node.from && Pw.node.to <= Fw.node.to && (Fw = Pw)
            }
            for (let Pw = Fw; Pw; Pw = Pw.next) {
              let {
                node: Uw
              } = Pw;
              if ((Uw.from < ww.from && Uw.to >= ww.to || Uw.to > ww.to && Uw.from <= ww.from) && Pw.next) return jw.j.range(Uw.to, Uw.from)
            }
            return ww
          }));
          return !Fw.eq(Pw.selection) && (Uw(Rw(Pw, Fw)), !0)
        },
        preventDefault: !0
      }, {
        key: "Mod-[",
        run: CP
      }, {
        key: "Mod-]",
        run: vP
      }, {
        key: "Mod-Alt-\\",
        run: ww => {
          let {
            state: Pw,
            dispatch: Uw
          } = ww;
          if (Pw.readOnly) return !1;
          let Fw = Object.create(null),
            Dw = new ow.e(Pw, {
              overrideIndentation: ww => {
                let Pw = Fw[ww];
                return null == Pw ? -1 : Pw
              }
            }),
            uw = GP(Pw, ((ww, Uw, uw) => {
              let jw = (0, ow.V)(Dw, ww.from);
              if (null == jw) return;
              /\S/.test(ww.text) || (jw = 0);
              let pw = /^\s*/.exec(ww.text)[0],
                Lw = (0, ow.eb)(Pw, jw);
              (pw != Lw || uw.from < ww.from + pw.length) && (Fw[ww.from] = jw, Uw.push({
                from: ww.from,
                to: ww.from + pw.length,
                insert: Lw
              }))
            }));
          return uw.changes.empty || Uw(Pw.update(uw, {
            userEvent: "indent"
          })), !0
        }
      }, {
        key: "Shift-Mod-k",
        run: ww => {
          if (ww.state.readOnly) return !1;
          let {
            state: Pw
          } = ww, Uw = Pw.changes(YP(Pw).map((ww => {
            let {
              from: Uw,
              to: Fw
            } = ww;
            return Uw > 0 ? Uw-- : Fw < Pw.doc.length && Fw++, {
              from: Uw,
              to: Fw
            }
          }))), Fw = yw(Pw.selection, (Pw => {
            let Uw;
            if (ww.lineWrapping) {
              let Fw = ww.lineBlockAt(Pw.head),
                Dw = ww.coordsAtPos(Pw.head, Pw.assoc || 1);
              Dw && (Uw = Fw.bottom + ww.documentTop - Dw.bottom + ww.defaultLineHeight / 2)
            }
            return ww.moveVertically(Pw, !0, Uw)
          })).map(Uw);
          return ww.dispatch({
            changes: Uw,
            selection: Fw,
            scrollIntoView: !0,
            userEvent: "delete.line"
          }), !0
        }
      }, {
        key: "Shift-Mod-\\",
        run: ww => {
          let {
            state: Pw,
            dispatch: Uw
          } = ww;
          return oP(Pw, Uw, !1)
        }
      }, {
        key: "Mod-/",
        run: ww => {
          let {
            state: Pw
          } = ww, Uw = Pw.doc.lineAt(Pw.selection.main.from), Fw = hw(ww.state, Uw.from);
          return Fw.line ? tw(ww) : !!Fw.block && Qw(ww)
        }
      }, {
        key: "Alt-A",
        run: ew
      }, {
        key: "Ctrl-m",
        mac: "Shift-Alt-m",
        run: ww => (ww.setTabFocusMode(), !0)
      }].concat([{
        key: "ArrowLeft",
        run: rw,
        shift: tP,
        preventDefault: !0
      }, {
        key: "Mod-ArrowLeft",
        mac: "Alt-ArrowLeft",
        run: ww => Xw(ww, !Vw(ww)),
        shift: ww => QP(ww, !Vw(ww)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowLeft",
        run: ww => Ow(ww, (Pw => pP(ww, Pw, !Vw(ww)))),
        shift: ww => LP(ww, (Pw => pP(ww, Pw, !Vw(ww)))),
        preventDefault: !0
      }, {
        key: "ArrowRight",
        run: Iw,
        shift: eP,
        preventDefault: !0
      }, {
        key: "Mod-ArrowRight",
        mac: "Alt-ArrowRight",
        run: ww => Xw(ww, Vw(ww)),
        shift: ww => QP(ww, Vw(ww)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowRight",
        run: ww => Ow(ww, (Pw => pP(ww, Pw, Vw(ww)))),
        shift: ww => LP(ww, (Pw => pP(ww, Pw, Vw(ww)))),
        preventDefault: !0
      }, {
        key: "ArrowUp",
        run: PP,
        shift: EP,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowUp",
        run: sP,
        shift: AP
      }, {
        mac: "Ctrl-ArrowUp",
        run: uP,
        shift: WP
      }, {
        key: "ArrowDown",
        run: UP,
        shift: ZP,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowDown",
        run: aP,
        shift: lP
      }, {
        mac: "Ctrl-ArrowDown",
        run: jP,
        shift: nP
      }, {
        key: "PageUp",
        run: uP,
        shift: WP
      }, {
        key: "PageDown",
        run: jP,
        shift: nP
      }, {
        key: "Home",
        run: ww => Ow(ww, (Pw => pP(ww, Pw, !1))),
        shift: ww => LP(ww, (Pw => pP(ww, Pw, !1))),
        preventDefault: !0
      }, {
        key: "Mod-Home",
        run: sP,
        shift: AP
      }, {
        key: "End",
        run: ww => Ow(ww, (Pw => pP(ww, Pw, !0))),
        shift: ww => LP(ww, (Pw => pP(ww, Pw, !0))),
        preventDefault: !0
      }, {
        key: "Mod-End",
        run: aP,
        shift: lP
      }, {
        key: "Enter",
        run: kP,
        shift: kP
      }, {
        key: "Mod-a",
        run: ww => {
          let {
            state: Pw,
            dispatch: Uw
          } = ww;
          return Uw(Pw.update({
            selection: {
              anchor: 0,
              head: Pw.doc.length
            },
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Backspace",
        run: mP,
        shift: mP,
        preventDefault: !0
      }, {
        key: "Delete",
        run: fP,
        preventDefault: !0
      }, {
        key: "Mod-Backspace",
        mac: "Alt-Backspace",
        run: zP,
        preventDefault: !0
      }, {
        key: "Mod-Delete",
        mac: "Alt-Delete",
        run: ww => BP(ww, !0),
        preventDefault: !0
      }, {
        mac: "Mod-Backspace",
        run: ww => HP(ww, (Pw => {
          let Uw = ww.moveToLineBoundary(Pw, !1).head;
          return Pw.head > Uw ? Uw : Math.max(0, Pw.head - 1)
        })),
        preventDefault: !0
      }, {
        mac: "Mod-Delete",
        run: ww => HP(ww, (Pw => {
          let Uw = ww.moveToLineBoundary(Pw, !0).head;
          return Pw.head < Uw ? Uw : Math.min(ww.state.doc.length, Pw.head + 1)
        })),
        preventDefault: !0
      }].concat([{
        key: "Ctrl-b",
        run: rw,
        shift: tP,
        preventDefault: !0
      }, {
        key: "Ctrl-f",
        run: Iw,
        shift: eP
      }, {
        key: "Ctrl-p",
        run: PP,
        shift: EP
      }, {
        key: "Ctrl-n",
        run: UP,
        shift: ZP
      }, {
        key: "Ctrl-a",
        run: ww => Ow(ww, (Pw => jw.j.cursor(ww.lineBlockAt(Pw.head).from, 1))),
        shift: ww => LP(ww, (Pw => jw.j.cursor(ww.lineBlockAt(Pw.head).from)))
      }, {
        key: "Ctrl-e",
        run: ww => Ow(ww, (Pw => jw.j.cursor(ww.lineBlockAt(Pw.head).to, -1))),
        shift: ww => LP(ww, (Pw => jw.j.cursor(ww.lineBlockAt(Pw.head).to)))
      }, {
        key: "Ctrl-d",
        run: fP
      }, {
        key: "Ctrl-h",
        run: mP
      }, {
        key: "Ctrl-k",
        run: ww => HP(ww, (Pw => {
          let Uw = ww.lineBlockAt(Pw.head).to;
          return Pw.head < Uw ? Uw : Math.min(ww.state.doc.length, Pw.head + 1)
        }))
      }, {
        key: "Ctrl-Alt-h",
        run: zP
      }, {
        key: "Ctrl-o",
        run: ww => {
          let {
            state: Pw,
            dispatch: Uw
          } = ww;
          if (Pw.readOnly) return !1;
          let Fw = Pw.changeByRange((ww => ({
            changes: {
              from: ww.from,
              to: ww.to,
              insert: jw.N.of(["", ""])
            },
            range: jw.j.cursor(ww.from)
          })));
          return Uw(Pw.update(Fw, {
            scrollIntoView: !0,
            userEvent: "input"
          })), !0
        }
      }, {
        key: "Ctrl-t",
        run: ww => {
          let {
            state: Pw,
            dispatch: Uw
          } = ww;
          if (Pw.readOnly) return !1;
          let Fw = Pw.changeByRange((ww => {
            if (!ww.empty || 0 == ww.from || ww.from == Pw.doc.length) return {
              range: ww
            };
            let Uw = ww.from,
              Fw = Pw.doc.lineAt(Uw),
              Dw = Uw == Fw.from ? Uw - 1 : (0, jw.Z)(Fw.text, Uw - Fw.from, !1) + Fw.from,
              uw = Uw == Fw.to ? Uw + 1 : (0, jw.Z)(Fw.text, Uw - Fw.from, !0) + Fw.from;
            return {
              changes: {
                from: Dw,
                to: uw,
                insert: Pw.doc.slice(Uw, uw).append(Pw.doc.slice(Dw, Uw))
              },
              range: jw.j.cursor(uw)
            }
          }));
          return !Fw.changes.empty && (Uw(Pw.update(Fw, {
            scrollIntoView: !0,
            userEvent: "move.character"
          })), !0)
        }
      }, {
        key: "Ctrl-v",
        run: jP
      }].map((ww => ({
        mac: ww.key,
        run: ww.run,
        shift: ww.shift
      }))))),
      RP = {
        key: "Tab",
        run: vP,
        shift: CP
      };
    var OP = Uw(55439),
      cP = Uw(55383),
      TP = Uw(55444),
      JP = function(ww) {
        void 0 === ww && (ww = {});
        var {
          crosshairCursor: Pw = !1
        } = ww, Uw = [];
        !1 !== ww.closeBracketsKeymap && (Uw = Uw.concat(cP.f)), !1 !== ww.defaultKeymap && (Uw = Uw.concat(yP)), !1 !== ww.searchKeymap && (Uw = Uw.concat(OP.j)), !1 !== ww.historyKeymap && (Uw = Uw.concat(Cw)), !1 !== ww.foldKeymap && (Uw = Uw.concat(ow.L)), !1 !== ww.completionKeymap && (Uw = Uw.concat(cP.q)), !1 !== ww.lintKeymap && (Uw = Uw.concat(TP.d));
        var Fw = [];
        return !1 !== ww.lineNumbers && Fw.push((0, pw.W)()), !1 !== ww.highlightActiveLineGutter && Fw.push((0, pw.I)()), !1 !== ww.highlightSpecialChars && Fw.push((0, pw.N)()), !1 !== ww.history && Fw.push(function() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return [Aw, aw.of(ww), pw.l.domEventHandlers({
            beforeinput(ww, Pw) {
              let Uw = "historyUndo" == ww.inputType ? dw : "historyRedo" == ww.inputType ? Hw : null;
              return !!Uw && (ww.preventDefault(), Uw(Pw))
            }
          })]
        }()), !1 !== ww.foldGutter && Fw.push((0, ow.H)()), !1 !== ww.drawSelection && Fw.push((0, pw.x)()), !1 !== ww.dropCursor && Fw.push((0, pw.z)()), !1 !== ww.allowMultipleSelections && Fw.push(jw.n.allowMultipleSelections.of(!0)), !1 !== ww.indentOnInput && Fw.push((0, ow.ab)()), !1 !== ww.syntaxHighlighting && Fw.push((0, ow.mb)(ow.v, {
          fallback: !0
        })), !1 !== ww.bracketMatching && Fw.push((0, ow.o)()), !1 !== ww.closeBrackets && Fw.push((0, cP.j)()), !1 !== ww.autocompletion && Fw.push((0, cP.e)()), !1 !== ww.rectangularSelection && Fw.push((0, pw.fb)()), !1 !== Pw && Fw.push((0, pw.u)()), !1 !== ww.highlightActiveLine && Fw.push((0, pw.J)()), !1 !== ww.highlightSelectionMatches && Fw.push((0, OP.i)()), ww.tabSize && "number" === typeof ww.tabSize && Fw.push(ow.fb.of(" ".repeat(ww.tabSize))), Fw.concat([pw.S.of(Uw.flat())]).filter(Boolean)
      },
      VP = Uw(55420);
    const rP = "#e5c07b",
      IP = "#e06c75",
      XP = "#56b6c2",
      NP = "#ffffff",
      bP = "#abb2bf",
      wU = "#7d8799",
      PU = "#61afef",
      UU = "#98c379",
      FU = "#d19a66",
      DU = "#c678dd",
      uU = "#21252b",
      jU = "#2c313a",
      pU = "#282c34",
      oU = "#353a42",
      LU = "#3E4451",
      KU = "#528bff",
      tU = pw.l.theme({
        "&": {
          color: bP,
          backgroundColor: pU
        },
        ".cm-content": {
          caretColor: KU
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: KU
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: LU
        },
        ".cm-panels": {
          backgroundColor: uU,
          color: bP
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
          backgroundColor: pU,
          color: wU,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: jU
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#ddd"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: oU
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: oU,
          borderBottomColor: oU
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: jU,
            color: bP
          }
        }
      }, {
        dark: !0
      }),
      eU = ow.b.define([{
        tag: VP.m.keyword,
        color: DU
      }, {
        tag: [VP.m.name, VP.m.deleted, VP.m.character, VP.m.propertyName, VP.m.macroName],
        color: IP
      }, {
        tag: [VP.m.function(VP.m.variableName), VP.m.labelName],
        color: PU
      }, {
        tag: [VP.m.color, VP.m.constant(VP.m.name), VP.m.standard(VP.m.name)],
        color: FU
      }, {
        tag: [VP.m.definition(VP.m.name), VP.m.separator],
        color: bP
      }, {
        tag: [VP.m.typeName, VP.m.className, VP.m.number, VP.m.changed, VP.m.annotation, VP.m.modifier, VP.m.self, VP.m.namespace],
        color: rP
      }, {
        tag: [VP.m.operator, VP.m.operatorKeyword, VP.m.url, VP.m.escape, VP.m.regexp, VP.m.link, VP.m.special(VP.m.string)],
        color: XP
      }, {
        tag: [VP.m.meta, VP.m.comment],
        color: wU
      }, {
        tag: VP.m.strong,
        fontWeight: "bold"
      }, {
        tag: VP.m.emphasis,
        fontStyle: "italic"
      }, {
        tag: VP.m.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: VP.m.link,
        color: wU,
        textDecoration: "underline"
      }, {
        tag: VP.m.heading,
        fontWeight: "bold",
        color: IP
      }, {
        tag: [VP.m.atom, VP.m.bool, VP.m.special(VP.m.variableName)],
        color: FU
      }, {
        tag: [VP.m.processingInstruction, VP.m.string, VP.m.inserted],
        color: UU
      }, {
        tag: VP.m.invalid,
        color: NP
      }]),
      QU = [tU, (0, ow.mb)(eU)];
    var hU = pw.l.theme({
      "&": {
        backgroundColor: "#fff"
      }
    }, {
      dark: !1
    });
    class EU {
      constructor(ww, Pw) {
        this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = Pw, this.timeoutMS = Pw, this.callbacks.push(ww)
      }
      yt() {
        if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
          this.isTimeExhausted = !0;
          var ww = this.callbacks.slice();
          this.callbacks.length = 0, ww.forEach((ww => {
            try {
              ww()
            } catch (Pw) {
              console.error("TimeoutLatch callback error:", Pw)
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
    class ZU {
      constructor() {
        this.interval = null, this.latches = new Set
      }
      add(ww) {
        this.latches.add(ww), this.start()
      }
      remove(ww) {
        this.latches.delete(ww), 0 === this.latches.size && this.stop()
      }
      start() {
        null === this.interval && (this.interval = setInterval((() => {
          this.latches.forEach((ww => {
            ww.yt(), ww.isDone && this.remove(ww)
          }))
        }), 1))
      }
      stop() {
        null !== this.interval && (clearInterval(this.interval), this.interval = null)
      }
    }
    var gU = null,
      WU = jw.c.define(),
      nU = [];

    function sU(ww) {
      var {
        value: Pw,
        selection: Uw,
        onChange: Fw,
        onStatistics: Dw,
        onCreateEditor: ow,
        onUpdate: Lw,
        extensions: Kw = nU,
        autoFocus: tw,
        theme: ew = "light",
        height: Qw = null,
        minHeight: hw = null,
        maxHeight: Ew = null,
        width: Zw = null,
        minWidth: gw = null,
        maxWidth: Ww = null,
        placeholder: nw = "",
        editable: sw = !0,
        readOnly: aw = !1,
        indentWithTab: Aw = !0,
        basicSetup: lw = !0,
        root: dw,
        initialState: Hw
      } = ww, [qw, Mw] = (0, uw.useState)(), [mw, fw] = (0, uw.useState)(), [Bw, zw] = (0, uw.useState)(), Yw = (0, uw.useState)((() => ({
        current: null
      })))[0], Sw = (0, uw.useState)((() => ({
        current: null
      })))[0], iw = pw.l.theme({
        "&": {
          height: Qw,
          minHeight: hw,
          maxHeight: Ew,
          width: Zw,
          minWidth: gw,
          maxWidth: Ww
        },
        "& .cm-scroller": {
          height: "100% !important"
        }
      }), kw = pw.l.updateListener.of((ww => {
        if (ww.docChanged && "function" === typeof Fw && !ww.transactions.some((ww => ww.annotation(WU)))) {
          Yw.current ? Yw.current.reset() : (Yw.current = new EU((() => {
            if (Sw.current) {
              var ww = Sw.current;
              Sw.current = null, ww()
            }
            Yw.current = null
          }), 200), ("undefined" === typeof window ? new ZU : (gU || (gU = new ZU), gU)).add(Yw.current));
          var Pw = ww.state.doc.toString();
          Fw(Pw, ww)
        }
        Dw && Dw((ww => ({
          line: ww.state.doc.lineAt(ww.state.selection.main.from),
          lineCount: ww.state.doc.lines,
          lineBreak: ww.state.lineBreak,
          length: ww.state.doc.length,
          readOnly: ww.state.readOnly,
          tabSize: ww.state.tabSize,
          selection: ww.state.selection,
          selectionAsSingle: ww.state.selection.asSingle().main,
          Le: ww.state.selection.Le,
          selectionCode: ww.state.sliceDoc(ww.state.selection.main.from, ww.state.selection.main.to),
          selections: ww.state.selection.Le.map((Pw => ww.state.sliceDoc(Pw.from, Pw.to))),
          selectedText: ww.state.selection.Le.some((ww => !ww.empty))
        }))(ww))
      })), xw = function(ww) {
        void 0 === ww && (ww = {});
        var {
          indentWithTab: Pw = !0,
          editable: Uw = !0,
          readOnly: Fw = !1,
          theme: Dw = "light",
          placeholder: uw = "",
          basicSetup: ow = !0
        } = ww, Lw = [];
        switch (Pw && Lw.unshift(pw.S.of([RP])), ow && ("boolean" === typeof ow ? Lw.unshift(JP()) : Lw.unshift(JP(ow))), uw && Lw.unshift((0, pw.bb)(uw)), Dw) {
          case "light":
            Lw.push(hU);
            break;
          case "dark":
            Lw.push(QU);
            break;
          case "none":
            break;
          default:
            Lw.push(Dw)
        }
        return !1 === Uw && Lw.push(pw.l.editable.of(!1)), Fw && Lw.push(jw.n.readOnly.of(!0)), [...Lw]
      }({
        theme: ew,
        editable: sw,
        readOnly: aw,
        placeholder: nw,
        indentWithTab: Aw,
        basicSetup: lw
      }), Gw = [kw, iw, ...xw];
      return Lw && "function" === typeof Lw && Gw.push(pw.l.updateListener.of(Lw)), Gw = Gw.concat(Kw), (0, uw.useLayoutEffect)((() => {
        if (qw && !Bw) {
          var ww = {
              doc: Pw,
              selection: Uw,
              extensions: Gw
            },
            Fw = Hw ? jw.n.fromJSON(Hw.json, ww, Hw.fields) : jw.n.create(ww);
          if (zw(Fw), !mw) {
            var Dw = new pw.l({
              state: Fw,
              parent: qw,
              root: dw
            });
            fw(Dw), ow && ow(Dw, Fw)
          }
        }
        return () => {
          mw && (zw(void 0), fw(void 0))
        }
      }), [qw, Bw]), (0, uw.useEffect)((() => {
        ww.container && Mw(ww.container)
      }), [ww.container]), (0, uw.useEffect)((() => () => {
        mw && (mw.destroy(), fw(void 0)), Yw.current && (Yw.current.cancel(), Yw.current = null)
      }), [mw]), (0, uw.useEffect)((() => {
        tw && mw && mw.focus()
      }), [tw, mw]), (0, uw.useEffect)((() => {
        mw && mw.dispatch({
          effects: jw.H.reconfigure.of(Gw)
        })
      }), [ew, Kw, Qw, hw, Ew, Zw, gw, Ww, nw, sw, aw, Aw, lw, Fw, Lw]), (0, uw.useEffect)((() => {
        if (void 0 !== Pw) {
          var ww = mw ? mw.state.doc.toString() : "";
          if (mw && Pw !== ww) {
            var Uw = () => {
              mw && Pw !== mw.state.doc.toString() && mw.dispatch({
                changes: {
                  from: 0,
                  to: mw.state.doc.toString().length,
                  insert: Pw || ""
                },
                annotations: [WU.of(!0)]
              })
            };
            Yw.current && !Yw.current.isDone ? Sw.current = Uw : Uw()
          }
        }
      }), [Pw, mw]), {
        state: Bw,
        setState: zw,
        view: mw,
        setView: fw,
        container: qw,
        setContainer: Mw
      }
    }
    var aU = Uw(1428),
      AU = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly", "root", "initialState"],
      lU = (0, uw.forwardRef)(((ww, Pw) => {
        var {
          className: Uw,
          value: jw = "",
          selection: pw,
          extensions: ow = [],
          onChange: Lw,
          onStatistics: Kw,
          onCreateEditor: tw,
          onUpdate: ew,
          autoFocus: Qw,
          theme: hw = "light",
          height: Ew,
          minHeight: Zw,
          maxHeight: gw,
          width: Ww,
          minWidth: nw,
          maxWidth: sw,
          basicSetup: aw,
          placeholder: Aw,
          indentWithTab: lw,
          editable: dw,
          readOnly: Hw,
          root: qw,
          initialState: Mw
        } = ww, mw = (0, Dw.e)(ww, AU), fw = (0, uw.useRef)(null), {
          state: Bw,
          view: zw,
          container: Yw,
          setContainer: Sw
        } = sU({
          root: qw,
          value: jw,
          autoFocus: Qw,
          theme: hw,
          height: Ew,
          minHeight: Zw,
          maxHeight: gw,
          width: Ww,
          minWidth: nw,
          maxWidth: sw,
          basicSetup: aw,
          placeholder: Aw,
          indentWithTab: lw,
          editable: dw,
          readOnly: Hw,
          selection: pw,
          onChange: Lw,
          onStatistics: Kw,
          onCreateEditor: tw,
          onUpdate: ew,
          extensions: ow,
          initialState: Mw
        });
        (0, uw.useImperativeHandle)(Pw, (() => ({
          editor: fw.current,
          state: Bw,
          view: zw
        })), [fw, Yw, Bw, zw]);
        var iw = (0, uw.useCallback)((ww => {
          fw.current = ww, Sw(ww)
        }), [Sw]);
        if ("string" !== typeof jw) throw new Error("value must be typeof string but got " + typeof jw);
        var kw = "string" === typeof hw ? "cm-theme-" + hw : "cm-theme";
        return (0, aU.jsx)("div", (0, Fw.e)({
          ref: iw,
          className: kw + (Uw ? " " + Uw : "")
        }, mw))
      }));
    lU.displayName = "CodeMirror";
    const dU = lU
  },
  55403: (ww, Pw, Uw) => {
    function Fw() {
      var ww = arguments[0];
      "string" == typeof ww && (ww = document.createElement(ww));
      var Pw = 1,
        Uw = arguments[1];
      if (Uw && "object" == typeof Uw && null == Uw.nodeType && !Array.isArray(Uw)) {
        for (var Fw in Uw)
          if (Object.prototype.hasOwnProperty.call(Uw, Fw)) {
            var uw = Uw[Fw];
            "string" == typeof uw ? ww.setAttribute(Fw, uw) : null != uw && (ww[Fw] = uw)
          } Pw++
      }
      for (; Pw < arguments.length; Pw++) Dw(ww, arguments[Pw]);
      return ww
    }

    function Dw(ww, Pw) {
      if ("string" == typeof Pw) ww.appendChild(document.createTextNode(Pw));
      else if (null == Pw);
      else if (null != Pw.nodeType) ww.appendChild(Pw);
      else {
        if (!Array.isArray(Pw)) throw new RangeError("Unsupported child node: " + Pw);
        for (var Uw = 0; Uw < Pw.length; Uw++) Dw(ww, Pw[Uw])
      }
    }
    Uw.d(Pw, {
      d: () => Fw
    })
  },
  55399: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => jw
    });
    const Fw = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
      Dw = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
      uw = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
    class jw {
      constructor(ww, Pw) {
        this.rules = [];
        let {
          finish: Uw
        } = Pw || {};

        function Fw(ww) {
          return /^@/.test(ww) ? [ww] : ww.split(/,\s*/)
        }

        function Dw(ww, Pw, uw, jw) {
          let pw = [],
            ow = /^@(\w+)\b/.exec(ww[0]),
            Lw = ow && "keyframes" == ow[1];
          if (ow && null == Pw) return uw.push(ww[0] + ";");
          for (let Uw in Pw) {
            let jw = Pw[Uw];
            if (/&/.test(Uw)) Dw(Uw.split(/,\s*/).map((Pw => ww.map((ww => Pw.replace(/&/, ww))))).reduce(((ww, Pw) => ww.concat(Pw))), jw, uw);
            else if (jw && "object" == typeof jw) {
              if (!ow) throw new RangeError("The value of a property (" + Uw + ") should be a primitive value.");
              Dw(Fw(Uw), jw, pw, Lw)
            } else null != jw && pw.push(Uw.replace(/_.*/, "").replace(/[A-Z]/g, (ww => "-" + ww.toLowerCase())) + ": " + jw + ";")
          }(pw.length || Lw) && uw.push((!Uw || ow || jw ? ww : ww.map(Uw)).join(", ") + " {" + pw.join(" ") + "}")
        }
        for (let uw in ww) Dw(Fw(uw), ww[uw], this.rules)
      }
      getRules() {
        return this.rules.join("\n")
      }
      static newName() {
        let ww = uw[Fw] || 1;
        return uw[Fw] = ww + 1, "\u037c" + ww.toString(36)
      }
      static mount(ww, Pw, Uw) {
        let Fw = ww[Dw],
          uw = Uw && Uw.nonce;
        Fw ? uw && Fw.setNonce(uw) : Fw = new ow(ww, uw), Fw.mount(Array.isArray(Pw) ? Pw : [Pw], ww)
      }
    }
    let pw = new Map;
    class ow {
      constructor(ww, Pw) {
        let Uw = ww.ownerDocument || ww,
          Fw = Uw.defaultView;
        if (!ww.head && ww.adoptedStyleSheets && Fw.CSSStyleSheet) {
          let Pw = pw.get(Uw);
          if (Pw) return ww[Dw] = Pw;
          this.sheet = new Fw.CSSStyleSheet, pw.set(Uw, this)
        } else this.styleTag = Uw.createElement("style"), Pw && this.styleTag.setAttribute("nonce", Pw);
        this.modules = [], ww[Dw] = this
      }
      mount(ww, Pw) {
        let Uw = this.sheet,
          Fw = 0,
          Dw = 0;
        for (let uw = 0; uw < ww.length; uw++) {
          let Pw = ww[uw],
            jw = this.modules.indexOf(Pw);
          if (jw < Dw && jw > -1 && (this.modules.splice(jw, 1), Dw--, jw = -1), -1 == jw) {
            if (this.modules.splice(Dw++, 0, Pw), Uw)
              for (let ww = 0; ww < Pw.rules.length; ww++) Uw.insertRule(Pw.rules[ww], Fw++)
          } else {
            for (; Dw < jw;) Fw += this.modules[Dw++].rules.length;
            Fw += Pw.rules.length, Dw++
          }
        }
        if (Uw) Pw.adoptedStyleSheets.indexOf(this.sheet) < 0 && (Pw.adoptedStyleSheets = [this.sheet, ...Pw.adoptedStyleSheets]);
        else {
          let ww = "";
          for (let Pw = 0; Pw < this.modules.length; Pw++) ww += this.modules[Pw].getRules() + "\n";
          this.styleTag.textContent = ww;
          let Uw = Pw.head || Pw;
          this.styleTag.parentNode != Uw && Uw.insertBefore(this.styleTag, Uw.firstChild)
        }
      }
      setNonce(ww) {
        this.styleTag && this.styleTag.getAttribute("nonce") != ww && this.styleTag.setAttribute("nonce", ww)
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);