export const id = 617;
export const ids = [617];
export const modules = {
  54143: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => IQ,
      f: () => hQ,
      g: () => NQ,
      i: () => Fs,
      m: () => pQ,
      o: () => vs,
      s: () => OQ
    });
    var Ts = fs(54147),
      ws = fs(54156),
      Ds = fs(54172);
    class Ks {
      constructor(ss, Qs, fs, Ts) {
        this.state = ss, this.pos = Qs, this.explicit = fs, this.view = Ts, this.abortListeners = [], this.abortOnDocChange = !1
      }
      tokenBefore(ss) {
        let Qs = (0, Ds.hb)(this.state).resolveInner(this.pos, -1);
        for (; Qs && ss.indexOf(Qs.name) < 0;) Qs = Qs.parent;
        return Qs ? {
          from: Qs.from,
          to: this.pos,
          text: this.state.sliceDoc(Qs.from, this.pos),
          type: Qs.type
        } : null
      }
      matchBefore(ss) {
        let Qs = this.state.doc.lineAt(this.pos),
          fs = Math.max(Qs.from, this.pos - 250),
          Ts = Qs.text.slice(fs - Qs.from, this.pos - Qs.from),
          ws = Ts.search(as(ss, !1));
        return ws < 0 ? null : {
          from: fs + ws,
          to: this.pos,
          text: Ts.slice(ws)
        }
      }
      get aborted() {
        return null == this.abortListeners
      }
      addEventListener(ss, Qs, fs) {
        "abort" == ss && this.abortListeners && (this.abortListeners.push(Qs), fs && fs.onDocChange && (this.abortOnDocChange = !0))
      }
    }

    function ls(ss) {
      let Qs = Object.keys(ss).join(""),
        fs = /\w/.test(Qs);
      return fs && (Qs = Qs.replace(/\w/g, "")), `[${fs?"\\w":""}${Qs.replace(/[^\w\s]/g,"\\$&")}]`
    }

    function Fs(ss) {
      let Qs = ss.map((ss => "string" == typeof ss ? {
          label: ss
        } : ss)),
        [fs, Ts] = Qs.every((ss => /^\w+$/.test(ss.label))) ? [/\w*$/, /\w+$/] : function(ss) {
          let Qs = Object.create(null),
            fs = Object.create(null);
          for (let {
              label: ws
            }
            of ss) {
            Qs[ws[0]] = !0;
            for (let ss = 1; ss < ws.length; ss++) fs[ws[ss]] = !0
          }
          let Ts = ls(Qs) + ls(fs) + "*$";
          return [new RegExp("^" + Ts), new RegExp(Ts)]
        }(Qs);
      return ss => {
        let ws = ss.matchBefore(Ts);
        return ws || ss.explicit ? {
          from: ws ? ws.from : ss.pos,
          options: Qs,
          validFor: fs
        } : null
      }
    }

    function vs(ss, Qs) {
      return fs => {
        for (let Qs = (0, Ds.hb)(fs.state).resolveInner(fs.pos, -1); Qs; Qs = Qs.parent) {
          if (ss.indexOf(Qs.name) > -1) return null;
          if (Qs.type.isTop) break
        }
        return Qs(fs)
      }
    }
    class Us {
      constructor(ss, Qs, fs, Ts) {
        this.completion = ss, this.source = Qs, this.match = fs, this.score = Ts
      }
    }

    function Hs(ss) {
      return ss.selection.main.from
    }

    function as(ss, Qs) {
      var fs;
      let {
        source: Ts
      } = ss, ws = Qs && "^" != Ts[0], Ds = "$" != Ts[Ts.length - 1];
      return ws || Ds ? new RegExp(`${ws?"^":""}(?:${Ts})${Ds?"$":""}`, null !== (fs = ss.flags) && void 0 !== fs ? fs : ss.ignoreCase ? "i" : "") : ss
    }
    const Bs = Ts.e.define();

    function Os(ss, Qs, fs, ws) {
      let {
        main: Ds
      } = ss.selection, Ks = fs - Ds.from, ls = ws - Ds.from;
      return {
        ...ss.changeByRange((Fs => {
          if (Fs != Ds && fs != ws && ss.sliceDoc(Fs.from + Ks, Fs.from + ls) != ss.sliceDoc(fs, ws)) return {
            range: Fs
          };
          let vs = ss.toText(Qs);
          return {
            changes: {
              from: Fs.from + Ks,
              to: ws == Ds.from ? Fs.to : Fs.from + ls,
              insert: vs
            },
            range: Ts.l.cursor(Fs.from + Ks + vs.length)
          }
        })),
        scrollIntoView: !0,
        userEvent: "input.complete"
      }
    }
    const As = new WeakMap;

    function Ms(ss) {
      if (!Array.isArray(ss)) return ss;
      let Qs = As.get(ss);
      return Qs || As.set(ss, Qs = Fs(ss)), Qs
    }
    const ys = Ts.F.define(),
      es = Ts.F.define();
    class ns {
      constructor(ss) {
        this.pattern = ss, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
        for (let Qs = 0; Qs < ss.length;) {
          let fs = (0, Ts.O)(ss, Qs),
            ws = (0, Ts.S)(fs);
          this.chars.push(fs);
          let Ds = ss.slice(Qs, Qs + ws),
            Ks = Ds.toUpperCase();
          this.folded.push((0, Ts.O)(Ks == Ds ? Ds.toLowerCase() : Ks, 0)), Qs += ws
        }
        this.astral = ss.length != this.chars.length
      }
      ret(ss, Qs) {
        return this.score = ss, this.matched = Qs, this
      }
      match(ss) {
        if (0 == this.pattern.length) return this.ret(-100, []);
        if (ss.length < this.pattern.length) return null;
        let {
          chars: Qs,
          folded: fs,
          any: ws,
          precise: Ds,
          byWord: Ks
        } = this;
        if (1 == Qs.length) {
          let ws = (0, Ts.O)(ss, 0),
            Ds = (0, Ts.S)(ws),
            Ks = Ds == ss.length ? 0 : -100;
          if (ws == Qs[0]);
          else {
            if (ws != fs[0]) return null;
            Ks += -200
          }
          return this.ret(Ks, [0, Ds])
        }
        let ls = ss.indexOf(this.pattern);
        if (0 == ls) return this.ret(ss.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
        let Fs = Qs.length,
          vs = 0;
        if (ls < 0) {
          for (let Ds = 0, Ks = Math.min(ss.length, 200); Ds < Ks && vs < Fs;) {
            let Ks = (0, Ts.O)(ss, Ds);
            Ks != Qs[vs] && Ks != fs[vs] || (ws[vs++] = Ds), Ds += (0, Ts.S)(Ks)
          }
          if (vs < Fs) return null
        }
        let Us = 0,
          Hs = 0,
          as = !1,
          Bs = 0,
          Os = -1,
          As = -1,
          Ms = /[a-z]/.test(ss),
          ys = !0;
        for (let es = 0, ns = Math.min(ss.length, 200), Ns = 0; es < ns && Hs < Fs;) {
          let ws = (0, Ts.O)(ss, es);
          ls < 0 && (Us < Fs && ws == Qs[Us] && (Ds[Us++] = es), Bs < Fs && (ws == Qs[Bs] || ws == fs[Bs] ? (0 == Bs && (Os = es), As = es + 1, Bs++) : Bs = 0));
          let vs, ns = ws < 255 ? ws >= 48 && ws <= 57 || ws >= 97 && ws <= 122 ? 2 : ws >= 65 && ws <= 90 ? 1 : 0 : (vs = (0, Ts.db)(ws)) != vs.toLowerCase() ? 1 : vs != vs.toUpperCase() ? 2 : 0;
          (!es || 1 == ns && Ms || 0 == Ns && 0 != ns) && (Qs[Hs] == ws || fs[Hs] == ws && (as = !0) ? Ks[Hs++] = es : Ks.length && (ys = !1)), Ns = ns, es += (0, Ts.S)(ws)
        }
        return Hs == Fs && 0 == Ks[0] && ys ? this.result((as ? -200 : 0) - 100, Ks, ss) : Bs == Fs && 0 == Os ? this.ret(-200 - ss.length + (As == ss.length ? 0 : -100), [0, As]) : ls > -1 ? this.ret(-700 - ss.length, [ls, ls + this.pattern.length]) : Bs == Fs ? this.ret(-900 - ss.length, [Os, As]) : Hs == Fs ? this.result((as ? -200 : 0) - 100 - 700 + (ys ? 0 : -1100), Ks, ss) : 2 == Qs.length ? null : this.result((ws[0] ? -700 : 0) - 200 - 1100, ws, ss)
      }
      result(ss, Qs, fs) {
        let ws = [],
          Ds = 0;
        for (let Ks of Qs) {
          let ss = Ks + (this.astral ? (0, Ts.S)((0, Ts.O)(fs, Ks)) : 1);
          Ds && ws[Ds - 1] == Ks ? ws[Ds - 1] = ss : (ws[Ds++] = Ks, ws[Ds++] = ss)
        }
        return this.ret(ss - fs.length, ws)
      }
    }
    class Ns {
      constructor(ss) {
        this.pattern = ss, this.matched = [], this.score = 0, this.folded = ss.toLowerCase()
      }
      match(ss) {
        if (ss.length < this.pattern.length) return null;
        let Qs = ss.slice(0, this.pattern.length),
          fs = Qs == this.pattern ? 0 : Qs.toLowerCase() == this.folded ? -200 : null;
        return null == fs ? null : (this.matched = [0, Qs.length], this.score = fs + (ss.length == this.pattern.length ? 0 : -100), this)
      }
    }
    const cs = Ts.p.define({
      combine: ss => (0, Ts.W)(ss, {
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
        positionInfo: Cs,
        filterStrict: !1,
        compareCompletions: (ss, Qs) => (ss.sortText || ss.label).localeCompare(Qs.sortText || Qs.label),
        interactionDelay: 75,
        updateSyncTime: 100
      }, {
        defaultKeymap: (ss, Qs) => ss && Qs,
        closeOnBlur: (ss, Qs) => ss && Qs,
        icons: (ss, Qs) => ss && Qs,
        tooltipClass: (ss, Qs) => fs => Gs(ss(fs), Qs(fs)),
        optionClass: (ss, Qs) => fs => Gs(ss(fs), Qs(fs)),
        addToOptions: (ss, Qs) => ss.concat(Qs),
        filterStrict: (ss, Qs) => ss || Qs
      })
    });

    function Gs(ss, Qs) {
      return ss ? Qs ? ss + " " + Qs : ss : Qs
    }

    function Cs(ss, Qs, fs, Ts, Ds, Ks) {
      let ls, Fs, vs = ss.textDirection == ws.g.RTL,
        Us = vs,
        Hs = !1,
        as = "top",
        Bs = Qs.left - Ds.left,
        Os = Ds.right - Qs.right,
        As = Ts.right - Ts.left,
        Ms = Ts.bottom - Ts.top;
      if (Us && Bs < Math.min(As, Os) ? Us = !1 : !Us && Os < Math.min(As, Bs) && (Us = !0), As <= (Us ? Bs : Os)) ls = Math.max(Ds.top, Math.min(fs.top, Ds.bottom - Ms)) - Qs.top, Fs = Math.min(400, Us ? Bs : Os);
      else {
        Hs = !0, Fs = Math.min(400, (vs ? Qs.right : Ds.right - Qs.left) - 30);
        let ss = Ds.bottom - Qs.bottom;
        ss >= Ms || ss > Qs.top ? ls = fs.bottom - Qs.top : (as = "bottom", ls = Qs.bottom - fs.top)
      }
      return {
        style: `${as}: ${ls/((Qs.bottom-Qs.top)/Ks.offsetHeight)}px; max-width: ${Fs/((Qs.right-Qs.left)/Ks.offsetWidth)}px`,
        class: "cm-completionInfo-" + (Hs ? vs ? "left-narrow" : "right-narrow" : Us ? "left" : "right")
      }
    }
    const ks = Ts.F.define();

    function hs(ss, Qs, fs) {
      if (ss <= fs) return {
        from: 0,
        to: ss
      };
      if (Qs < 0 && (Qs = 0), Qs <= ss >> 1) {
        let ss = Math.floor(Qs / fs);
        return {
          from: ss * fs,
          to: (ss + 1) * fs
        }
      }
      let Ts = Math.floor((ss - Qs) / fs);
      return {
        from: ss - (Ts + 1) * fs,
        to: ss - Ts * fs
      }
    }
    class Zs {
      constructor(ss, Qs, fs) {
        this.view = ss, this.stateField = Qs, this.applyCompletion = fs, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
          read: () => this.measureInfo(),
          write: ss => this.placeInfo(ss),
          key: this
        }, this.space = null, this.currentClass = "";
        let Ts = ss.state.field(Qs),
          {
            options: ws,
            selected: Ds
          } = Ts.open,
          Ks = ss.state.facet(cs);
        this.optionContent = function(ss) {
          let Qs = ss.addToOptions.slice();
          return ss.icons && Qs.push({
            render(ss) {
              let Qs = document.createElement("div");
              return Qs.classList.add("cm-completionIcon"), ss.type && Qs.classList.add(...ss.type.split(/\s+/g).map((ss => "cm-completionIcon-" + ss))), Qs.setAttribute("aria-hidden", "true"), Qs
            },
            position: 20
          }), Qs.push({
            render(ss, Qs, fs, Ts) {
              let ws = document.createElement("span");
              ws.className = "cm-completionLabel";
              let Ds = ss.displayLabel || ss.label,
                Ks = 0;
              for (let ls = 0; ls < Ts.length;) {
                let ss = Ts[ls++],
                  Qs = Ts[ls++];
                ss > Ks && ws.appendChild(document.createTextNode(Ds.slice(Ks, ss)));
                let fs = ws.appendChild(document.createElement("span"));
                fs.appendChild(document.createTextNode(Ds.slice(ss, Qs))), fs.className = "cm-completionMatchedText", Ks = Qs
              }
              return Ks < Ds.length && ws.appendChild(document.createTextNode(Ds.slice(Ks))), ws
            },
            position: 50
          }, {
            render(ss) {
              if (!ss.detail) return null;
              let Qs = document.createElement("span");
              return Qs.className = "cm-completionDetail", Qs.textContent = ss.detail, Qs
            },
            position: 80
          }), Qs.sort(((ss, Qs) => ss.position - Qs.position)).map((ss => ss.render))
        }(Ks), this.optionClass = Ks.optionClass, this.tooltipClass = Ks.tooltipClass, this.range = hs(ws.length, Ds, Ks.maxRenderedOptions), this.dom = document.createElement("div"), this.dom.className = "cm-tooltip-autocomplete", this.updateTooltipClass(ss.state), this.dom.addEventListener("mousedown", (fs => {
          let {
            options: Ts
          } = ss.state.field(Qs).open;
          for (let Qs, ws = fs.target; ws && ws != this.dom; ws = ws.parentNode)
            if ("LI" == ws.nodeName && (Qs = /-(\d+)$/.exec(ws.id)) && +Qs[1] < Ts.length) return this.applyCompletion(ss, Ts[+Qs[1]]), void fs.preventDefault();
          if (fs.target == this.list) {
            let Qs = this.list.classList.contains("cm-completionListIncompleteTop") && fs.clientY < this.list.firstChild.getBoundingClientRect().top ? this.range.from - 1 : this.list.classList.contains("cm-completionListIncompleteBottom") && fs.clientY > this.list.lastChild.getBoundingClientRect().bottom ? this.range.to : null;
            null != Qs && (ss.dispatch({
              effects: ks.of(Qs)
            }), fs.preventDefault())
          }
        })), this.dom.addEventListener("focusout", (Qs => {
          let fs = ss.state.field(this.stateField, !1);
          fs && fs.tooltip && ss.state.facet(cs).closeOnBlur && Qs.relatedTarget != ss.contentDOM && ss.dispatch({
            effects: es.of(null)
          })
        })), this.showOptions(ws, Ts.id)
      }
      mount() {
        this.updateSel()
      }
      showOptions(ss, Qs) {
        this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(ss, Qs, this.range)), this.list.addEventListener("scroll", (() => {
          this.info && this.view.requestMeasure(this.placeInfoReq)
        }))
      }
      update(ss) {
        var Qs;
        let fs = ss.state.field(this.stateField),
          Ts = ss.startState.field(this.stateField);
        if (this.updateTooltipClass(ss.state), fs != Ts) {
          let {
            options: ws,
            selected: Ds,
            disabled: Ks
          } = fs.open;
          Ts.open && Ts.open.options == ws || (this.range = hs(ws.length, Ds, ss.state.facet(cs).maxRenderedOptions), this.showOptions(ws, fs.id)), this.updateSel(), Ks != (null === (Qs = Ts.open) || void 0 === Qs ? void 0 : Qs.disabled) && this.dom.classList.toggle("cm-tooltip-autocomplete-disabled", !!Ks)
        }
      }
      updateTooltipClass(ss) {
        let Qs = this.tooltipClass(ss);
        if (Qs != this.currentClass) {
          for (let ss of this.currentClass.split(" ")) ss && this.dom.classList.remove(ss);
          for (let ss of Qs.split(" ")) ss && this.dom.classList.add(ss);
          this.currentClass = Qs
        }
      }
      positioned(ss) {
        this.space = ss, this.info && this.view.requestMeasure(this.placeInfoReq)
      }
      updateSel() {
        let ss = this.view.state.field(this.stateField),
          Qs = ss.open;
        (Qs.selected > -1 && Qs.selected < this.range.from || Qs.selected >= this.range.to) && (this.range = hs(Qs.options.length, Qs.selected, this.view.state.facet(cs).maxRenderedOptions), this.showOptions(Qs.options, ss.id));
        let fs = this.updateSelectedOption(Qs.selected);
        if (fs) {
          this.destroyInfo();
          let {
            completion: Ts
          } = Qs.options[Qs.selected], {
            info: Ds
          } = Ts;
          if (!Ds) return;
          let Ks = "string" === typeof Ds ? document.createTextNode(Ds) : Ds(Ts);
          if (!Ks) return;
          "then" in Ks ? Ks.then((Qs => {
            Qs && this.view.state.field(this.stateField, !1) == ss && this.addInfoPane(Qs, Ts)
          })).catch((ss => (0, ws.W)(this.view.state, ss, "completion info"))) : (this.addInfoPane(Ks, Ts), fs.setAttribute("aria-describedby", this.info.id))
        }
      }
      addInfoPane(ss, Qs) {
        this.destroyInfo();
        let fs = this.info = document.createElement("div");
        if (fs.className = "cm-tooltip cm-completionInfo", fs.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != ss.nodeType) fs.appendChild(ss), this.infoDestroy = null;
        else {
          let {
            dom: Qs,
            destroy: Ts
          } = ss;
          fs.appendChild(Qs), this.infoDestroy = Ts || null
        }
        this.dom.appendChild(fs), this.view.requestMeasure(this.placeInfoReq)
      }
      updateSelectedOption(ss) {
        let Qs = null;
        for (let fs = this.list.firstChild, Ts = this.range.from; fs; fs = fs.nextSibling, Ts++) "LI" == fs.nodeName && fs.id ? Ts == ss ? fs.hasAttribute("aria-selected") || (fs.setAttribute("aria-selected", "true"), Qs = fs) : fs.hasAttribute("aria-selected") && (fs.removeAttribute("aria-selected"), fs.removeAttribute("aria-describedby")) : Ts--;
        return Qs && function(ss, Qs) {
          let fs = ss.getBoundingClientRect(),
            Ts = Qs.getBoundingClientRect(),
            ws = fs.height / ss.offsetHeight;
          Ts.top < fs.top ? ss.scrollTop -= (fs.top - Ts.top) / ws : Ts.bottom > fs.bottom && (ss.scrollTop += (Ts.bottom - fs.bottom) / ws)
        }(this.list, Qs), Qs
      }
      measureInfo() {
        let ss = this.dom.querySelector("[aria-selected]");
        if (!ss || !this.info) return null;
        let Qs = this.dom.getBoundingClientRect(),
          fs = this.info.getBoundingClientRect(),
          Ts = ss.getBoundingClientRect(),
          ws = this.space;
        if (!ws) {
          let ss = this.dom.ownerDocument.documentElement;
          ws = {
            left: 0,
            top: 0,
            right: ss.clientWidth,
            bottom: ss.clientHeight
          }
        }
        return Ts.top > Math.min(ws.bottom, Qs.bottom) - 10 || Ts.bottom < Math.max(ws.top, Qs.top) + 10 ? null : this.view.state.facet(cs).positionInfo(this.view, Qs, Ts, fs, ws, this.dom)
      }
      placeInfo(ss) {
        this.info && (ss ? (ss.style && (this.info.style.cssText = ss.style), this.info.className = "cm-tooltip cm-completionInfo " + (ss.class || "")) : this.info.style.cssText = "top: -1e6px")
      }
      createListBox(ss, Qs, fs) {
        const Ts = document.createElement("ul");
        Ts.id = Qs, Ts.setAttribute("role", "listbox"), Ts.setAttribute("aria-expanded", "true"), Ts.setAttribute("aria-label", this.view.state.phrase("Completions")), Ts.addEventListener("mousedown", (ss => {
          ss.target == Ts && ss.preventDefault()
        }));
        let ws = null;
        for (let Ds = fs.from; Ds < fs.to; Ds++) {
          let {
            completion: Ks,
            match: ls
          } = ss[Ds], {
            section: Fs
          } = Ks;
          if (Fs) {
            let ss = "string" == typeof Fs ? Fs : Fs.name;
            if (ss != ws && (Ds > fs.from || 0 == fs.from))
              if (ws = ss, "string" != typeof Fs && Fs.header) Ts.appendChild(Fs.header(Fs));
              else {
                Ts.appendChild(document.createElement("completion-section")).textContent = ss
              }
          }
          const vs = Ts.appendChild(document.createElement("li"));
          vs.id = Qs + "-" + Ds, vs.setAttribute("role", "option");
          let Us = this.optionClass(Ks);
          Us && (vs.className = Us);
          for (let ss of this.optionContent) {
            let Qs = ss(Ks, this.view.state, this.view, ls);
            Qs && vs.appendChild(Qs)
          }
        }
        return fs.from && Ts.classList.add("cm-completionListIncompleteTop"), fs.to < ss.length && Ts.classList.add("cm-completionListIncompleteBottom"), Ts
      }
      destroyInfo() {
        this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
      }
      destroy() {
        this.destroyInfo()
      }
    }

    function Ls(ss, Qs) {
      return fs => new Zs(fs, ss, Qs)
    }

    function ds(ss) {
      return 100 * (ss.boost || 0) + (ss.apply ? 10 : 0) + (ss.info ? 5 : 0) + (ss.type ? 1 : 0)
    }
    class ts {
      constructor(ss, Qs, fs, Ts, ws, Ds) {
        this.options = ss, this.attrs = Qs, this.tooltip = fs, this.timestamp = Ts, this.selected = ws, this.disabled = Ds
      }
      setSelected(ss, Qs) {
        return ss == this.selected || ss >= this.options.length ? this : new ts(this.options, ps(Qs, ss), this.tooltip, this.timestamp, ss, this.disabled)
      }
      static build(ss, Qs, fs, Ts, ws, Ds) {
        if (Ts && !Ds && ss.some((ss => ss.isPending))) return Ts.setDisabled();
        let Ks = function(ss, Qs) {
          let fs = [],
            Ts = null,
            ws = null,
            Ds = ss => {
              fs.push(ss);
              let {
                section: Qs
              } = ss.completion;
              if (Qs) {
                Ts || (Ts = []);
                let ss = "string" == typeof Qs ? Qs : Qs.name;
                Ts.some((Qs => Qs.name == ss)) || Ts.push("string" == typeof Qs ? {
                  name: ss
                } : Qs)
              }
            },
            Ks = Qs.facet(cs);
          for (let Hs of ss)
            if (Hs.hasResult()) {
              let ss = Hs.result.getMatch;
              if (!1 === Hs.result.filter)
                for (let Qs of Hs.result.options) Ds(new Us(Qs, Hs.source, ss ? ss(Qs) : [], 1e9 - fs.length));
              else {
                let fs, Ts = Qs.sliceDoc(Hs.from, Hs.to),
                  ls = Ks.filterStrict ? new Ns(Ts) : new ns(Ts);
                for (let Qs of Hs.result.options)
                  if (fs = ls.match(Qs.label)) {
                    let Ts = Qs.displayLabel ? ss ? ss(Qs, fs.matched) : [] : fs.matched,
                      Ks = fs.score + (Qs.boost || 0);
                    if (Ds(new Us(Qs, Hs.source, Ts, Ks)), "object" == typeof Qs.section && "dynamic" === Qs.section.rank) {
                      let {
                        name: ss
                      } = Qs.section;
                      ws || (ws = Object.create(null)), ws[ss] = Math.max(Ks, ws[ss] || -1e9)
                    }
                  }
              }
            } if (Ts) {
            let ss = Object.create(null),
              Qs = 0,
              Ds = (ss, Qs) => ("dynamic" === ss.rank && "dynamic" === Qs.rank ? ws[Qs.name] - ws[ss.name] : 0) || ("number" == typeof ss.rank ? ss.rank : 1e9) - ("number" == typeof Qs.rank ? Qs.rank : 1e9) || (ss.name < Qs.name ? -1 : 1);
            for (let fs of Ts.sort(Ds)) Qs -= 1e5, ss[fs.name] = Qs;
            for (let Ts of fs) {
              let {
                section: Qs
              } = Ts.completion;
              Qs && (Ts.score += ss["string" == typeof Qs ? Qs : Qs.name])
            }
          }
          let ls = [],
            Fs = null,
            vs = Ks.compareCompletions;
          for (let Us of fs.sort(((ss, Qs) => Qs.score - ss.score || vs(ss.completion, Qs.completion)))) {
            let ss = Us.completion;
            !Fs || Fs.label != ss.label || Fs.detail != ss.detail || null != Fs.type && null != ss.type && Fs.type != ss.type || Fs.apply != ss.apply || Fs.boost != ss.boost ? ls.push(Us) : ds(Us.completion) > ds(Fs) && (ls[ls.length - 1] = Us), Fs = Us.completion
          }
          return ls
        }(ss, Qs);
        if (!Ks.length) return Ts && ss.some((ss => ss.isPending)) ? Ts.setDisabled() : null;
        let ls = Qs.facet(cs).selectOnOpen ? 0 : -1;
        if (Ts && Ts.selected != ls && -1 != Ts.selected) {
          let ss = Ts.options[Ts.selected].completion;
          for (let Qs = 0; Qs < Ks.length; Qs++)
            if (Ks[Qs].completion == ss) {
              ls = Qs;
              break
            }
        }
        return new ts(Ks, ps(fs, ls), {
          pos: ss.reduce(((ss, Qs) => Qs.hasResult() ? Math.min(ss, Qs.from) : ss), 1e8),
          create: Ys,
          above: ws.aboveCursor
        }, Ts ? Ts.timestamp : Date.now(), ls, !1)
      }
      map(ss) {
        return new ts(this.options, this.attrs, {
          ...this.tooltip,
          pos: ss.mapPos(this.tooltip.pos)
        }, this.timestamp, this.selected, this.disabled)
      }
      setDisabled() {
        return new ts(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
      }
    }
    class rs {
      constructor(ss, Qs, fs) {
        this.active = ss, this.id = Qs, this.open = fs
      }
      static start() {
        return new rs(xs, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
      }
      update(ss) {
        let {
          state: Qs
        } = ss, fs = Qs.facet(cs), Ts = (fs.override || Qs.languageDataAt("autocomplete", Hs(Qs)).map(Ms)).map((Qs => (this.active.find((ss => ss.source == Qs)) || new ms(Qs, this.active.some((ss => 0 != ss.state)) ? 1 : 0)).update(ss, fs)));
        Ts.length == this.active.length && Ts.every(((ss, Qs) => ss == this.active[Qs])) && (Ts = this.active);
        let ws = this.open,
          Ds = ss.effects.some((ss => ss.is(Vs)));
        ws && ss.docChanged && (ws = ws.map(ss.changes)), ss.selection || Ts.some((Qs => Qs.hasResult() && ss.changes.touchesRange(Qs.from, Qs.to))) || ! function(ss, Qs) {
          if (ss == Qs) return !0;
          for (let fs = 0, Ts = 0;;) {
            for (; fs < ss.length && !ss[fs].hasResult();) fs++;
            for (; Ts < Qs.length && !Qs[Ts].hasResult();) Ts++;
            let ws = fs == ss.length,
              Ds = Ts == Qs.length;
            if (ws || Ds) return ws == Ds;
            if (ss[fs++].result != Qs[Ts++].result) return !1
          }
        }(Ts, this.active) || Ds ? ws = ts.build(Ts, Qs, this.id, ws, fs, Ds) : ws && ws.disabled && !Ts.some((ss => ss.isPending)) && (ws = null), !ws && Ts.every((ss => !ss.isPending)) && Ts.some((ss => ss.hasResult())) && (Ts = Ts.map((ss => ss.hasResult() ? new ms(ss.source, 0) : ss)));
        for (let Ks of ss.effects) Ks.is(ks) && (ws = ws && ws.setSelected(Ks.value, this.id));
        return Ts == this.active && ws == this.open ? this : new rs(Ts, this.id, ws)
      }
      get tooltip() {
        return this.open ? this.open.tooltip : null
      }
      get attrs() {
        return this.open ? this.open.attrs : this.active.length ? us : Is
      }
    }
    const us = {
        "aria-autocomplete": "list"
      },
      Is = {};

    function ps(ss, Qs) {
      let fs = {
        "aria-autocomplete": "list",
        "aria-haspopup": "listbox",
        "aria-controls": ss
      };
      return Qs > -1 && (fs["aria-activedescendant"] = ss + "-" + Qs), fs
    }
    const xs = [];

    function qs(ss, Qs) {
      if (ss.isUserEvent("input.complete")) {
        let fs = ss.annotation(Bs);
        if (fs && Qs.activateOnCompletion(fs)) return 12
      }
      let fs = ss.isUserEvent("input.type");
      return fs && Qs.activateOnTyping ? 5 : fs ? 1 : ss.isUserEvent("delete.backward") ? 2 : ss.selection ? 8 : ss.docChanged ? 16 : 0
    }
    class ms {
      constructor(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.source = ss, this.state = Qs, this.explicit = fs
      }
      hasResult() {
        return !1
      }
      get isPending() {
        return 1 == this.state
      }
      update(ss, Qs) {
        let fs = qs(ss, Qs),
          Ts = this;
        (8 & fs || 16 & fs && this.touches(ss)) && (Ts = new ms(Ts.source, 0)), 4 & fs && 0 == Ts.state && (Ts = new ms(this.source, 1)), Ts = Ts.updateFor(ss, fs);
        for (let ws of ss.effects)
          if (ws.is(ys)) Ts = new ms(Ts.source, 1, ws.value);
          else if (ws.is(es)) Ts = new ms(Ts.source, 0);
        else if (ws.is(Vs))
          for (let ss of ws.value) ss.source == Ts.source && (Ts = ss);
        return Ts
      }
      updateFor(ss, Qs) {
        return this.map(ss.changes)
      }
      map(ss) {
        return this
      }
      touches(ss) {
        return ss.changes.touchesRange(Hs(ss.state))
      }
    }
    class is extends ms {
      constructor(ss, Qs, fs, Ts, ws, Ds) {
        super(ss, 3, Qs), this.limit = fs, this.result = Ts, this.from = ws, this.to = Ds
      }
      hasResult() {
        return !0
      }
      updateFor(ss, Qs) {
        var fs;
        if (!(3 & Qs)) return this.map(ss.changes);
        let Ts = this.result;
        Ts.map && !ss.changes.empty && (Ts = Ts.map(Ts, ss.changes));
        let ws = ss.changes.mapPos(this.from),
          Ds = ss.changes.mapPos(this.to, 1),
          ls = Hs(ss.state);
        if (ls > Ds || !Ts || 2 & Qs && (Hs(ss.startState) == this.from || ls < this.limit)) return new ms(this.source, 4 & Qs ? 1 : 0);
        let Fs = ss.changes.mapPos(this.limit);
        return function(ss, Qs, fs, Ts) {
          if (!ss) return !1;
          let ws = Qs.sliceDoc(fs, Ts);
          return "function" == typeof ss ? ss(ws, fs, Ts, Qs) : as(ss, !0).test(ws)
        }(Ts.validFor, ss.state, ws, Ds) ? new is(this.source, this.explicit, Fs, Ts, ws, Ds) : Ts.update && (Ts = Ts.update(Ts, ws, Ds, new Ks(ss.state, ls, !1))) ? new is(this.source, this.explicit, Fs, Ts, Ts.from, null !== (fs = Ts.to) && void 0 !== fs ? fs : Hs(ss.state)) : new ms(this.source, 1, this.explicit)
      }
      map(ss) {
        if (ss.empty) return this;
        return (this.result.map ? this.result.map(this.result, ss) : this.result) ? new is(this.source, this.explicit, ss.mapPos(this.limit), this.result, ss.mapPos(this.from), ss.mapPos(this.to, 1)) : new ms(this.source, 0)
      }
      touches(ss) {
        return ss.changes.touchesRange(this.from, this.to)
      }
    }
    const Vs = Ts.F.define({
        map: (ss, Qs) => ss.map((ss => ss.map(Qs)))
      }),
      Es = Ts.G.define({
        create: () => rs.start(),
        update: (ss, Qs) => ss.update(Qs),
        provide: ss => [ws.gb.from(ss, (ss => ss.tooltip)), ws.k.contentAttributes.from(ss, (ss => ss.attrs))]
      });

    function zs(ss, Qs) {
      const fs = Qs.completion.apply || Qs.completion.label;
      let Ts = ss.state.field(Es).active.find((ss => ss.source == Qs.source));
      return Ts instanceof is && ("string" == typeof fs ? ss.dispatch({
        ...Os(ss.state, fs, Ts.from, Ts.to),
        annotations: Bs.of(Qs.completion)
      }) : fs(ss, Qs.completion, Ts.from, Ts.to), !0)
    }
    const Ys = Ls(Es, zs);

    function gs(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
      return fs => {
        let Ts = fs.state.field(Es, !1);
        if (!Ts || !Ts.open || Ts.open.disabled || Date.now() - Ts.open.timestamp < fs.state.facet(cs).interactionDelay) return !1;
        let Ds, Ks = 1;
        "page" == Qs && (Ds = (0, ws.H)(fs, Ts.open.tooltip)) && (Ks = Math.max(2, Math.floor(Ds.dom.offsetHeight / Ds.dom.querySelector("li").offsetHeight) - 1));
        let {
          length: ls
        } = Ts.open.options, Fs = Ts.open.selected > -1 ? Ts.open.selected + Ks * (ss ? 1 : -1) : ss ? 0 : ls - 1;
        return Fs < 0 ? Fs = "page" == Qs ? 0 : ls - 1 : Fs >= ls && (Fs = "page" == Qs ? ls - 1 : 0), fs.dispatch({
          effects: ks.of(Fs)
        }), !0
      }
    }
    const bs = ss => !!ss.state.field(Es, !1) && (ss.dispatch({
      effects: ys.of(!0)
    }), !0);
    class Ws {
      constructor(ss, Qs) {
        this.active = ss, this.context = Qs, this.time = Date.now(), this.updates = [], this.done = void 0
      }
    }
    const Xs = ws.s.fromClass(class {
        constructor(ss) {
          this.view = ss, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = !1, this.composing = 0;
          for (let Qs of ss.state.field(Es).active) Qs.isPending && this.startQuery(Qs)
        }
        update(ss) {
          let Qs = ss.state.field(Es),
            fs = ss.state.facet(cs);
          if (!ss.selectionSet && !ss.docChanged && ss.startState.field(Es) == Qs) return;
          let Ts = ss.transactions.some((ss => {
            let Qs = qs(ss, fs);
            return 8 & Qs || (ss.selection || ss.docChanged) && !(3 & Qs)
          }));
          for (let ls = 0; ls < this.running.length; ls++) {
            let Qs = this.running[ls];
            if (Ts || Qs.context.abortOnDocChange && ss.docChanged || Qs.updates.length + ss.transactions.length > 50 && Date.now() - Qs.time > 1e3) {
              for (let ss of Qs.context.abortListeners) try {
                ss()
              } catch (Ks) {
                (0, ws.W)(this.view.state, Ks)
              }
              Qs.context.abortListeners = null, this.running.splice(ls--, 1)
            } else Qs.updates.push(...ss.transactions)
          }
          this.debounceUpdate > -1 && clearTimeout(this.debounceUpdate), ss.transactions.some((ss => ss.effects.some((ss => ss.is(ys))))) && (this.pendingStart = !0);
          let Ds = this.pendingStart ? 50 : fs.activateOnTypingDelay;
          if (this.debounceUpdate = Qs.active.some((ss => ss.isPending && !this.running.some((Qs => Qs.active.source == ss.source)))) ? setTimeout((() => this.startUpdate()), Ds) : -1, 0 != this.composing)
            for (let ws of ss.transactions) ws.isUserEvent("input.type") ? this.composing = 2 : 2 == this.composing && ws.selection && (this.composing = 3)
        }
        startUpdate() {
          this.debounceUpdate = -1, this.pendingStart = !1;
          let {
            state: ss
          } = this.view, Qs = ss.field(Es);
          for (let fs of Qs.active) fs.isPending && !this.running.some((ss => ss.active.source == fs.source)) && this.startQuery(fs);
          this.running.length && Qs.open && Qs.open.disabled && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(cs).updateSyncTime))
        }
        startQuery(ss) {
          let {
            state: Qs
          } = this.view, fs = Hs(Qs), Ts = new Ks(Qs, fs, ss.explicit, this.view), Ds = new Ws(ss, Ts);
          this.running.push(Ds), Promise.resolve(ss.source(Ts)).then((ss => {
            Ds.context.aborted || (Ds.done = ss || null, this.scheduleAccept())
          }), (ss => {
            this.view.dispatch({
              effects: es.of(null)
            }), (0, ws.W)(this.view.state, ss)
          }))
        }
        scheduleAccept() {
          this.running.every((ss => void 0 !== ss.done)) ? this.accept() : this.debounceAccept < 0 && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(cs).updateSyncTime))
        }
        accept() {
          var ss;
          this.debounceAccept > -1 && clearTimeout(this.debounceAccept), this.debounceAccept = -1;
          let Qs = [],
            fs = this.view.state.facet(cs),
            Ts = this.view.state.field(Es);
          for (let ws = 0; ws < this.running.length; ws++) {
            let Ds = this.running[ws];
            if (void 0 === Ds.done) continue;
            if (this.running.splice(ws--, 1), Ds.done) {
              let Ts = Hs(Ds.updates.length ? Ds.updates[0].startState : this.view.state),
                ws = Math.min(Ts, Ds.done.from + (Ds.active.explicit ? 0 : 1)),
                Ks = new is(Ds.active.source, Ds.active.explicit, ws, Ds.done, Ds.done.from, null !== (ss = Ds.done.to) && void 0 !== ss ? ss : Ts);
              for (let ss of Ds.updates) Ks = Ks.update(ss, fs);
              if (Ks.hasResult()) {
                Qs.push(Ks);
                continue
              }
            }
            let Ks = Ts.active.find((ss => ss.source == Ds.active.source));
            if (Ks && Ks.isPending)
              if (null == Ds.done) {
                let ss = new ms(Ds.active.source, 0);
                for (let Qs of Ds.updates) ss = ss.update(Qs, fs);
                ss.isPending || Qs.push(ss)
              } else this.startQuery(Ks)
          }(Qs.length || Ts.open && Ts.open.disabled) && this.view.dispatch({
            effects: Vs.of(Qs)
          })
        }
      }, {
        eventHandlers: {
          blur(ss) {
            let Qs = this.view.state.field(Es, !1);
            if (Qs && Qs.tooltip && this.view.state.facet(cs).closeOnBlur) {
              let fs = Qs.open && (0, ws.H)(this.view, Qs.open.tooltip);
              fs && fs.dom.contains(ss.relatedTarget) || setTimeout((() => this.view.dispatch({
                effects: es.of(null)
              })), 10)
            }
          },
          compositionstart() {
            this.composing = 1
          },
          compositionend() {
            3 == this.composing && setTimeout((() => this.view.dispatch({
              effects: ys.of(!1)
            })), 20), this.composing = 0
          }
        }
      }),
      Rs = "object" == typeof navigator && /Win/.test(navigator.platform),
      Ps = Ts.v.highest(ws.k.domEventHandlers({
        keydown(ss, Qs) {
          let fs = Qs.state.field(Es, !1);
          if (!fs || !fs.open || fs.open.disabled || fs.open.selected < 0 || ss.key.length > 1 || ss.ctrlKey && (!Rs || !ss.altKey) || ss.metaKey) return !1;
          let Ts = fs.open.options[fs.open.selected],
            ws = fs.active.find((ss => ss.source == Ts.source)),
            Ds = Ts.completion.commitCharacters || ws.result.commitCharacters;
          return Ds && Ds.indexOf(ss.key) > -1 && zs(Qs, Ts), !1
        }
      })),
      os = ws.k.baseTheme({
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
    class Ss {
      constructor(ss, Qs, fs, Ts) {
        this.field = ss, this.line = Qs, this.from = fs, this.to = Ts
      }
    }
    class sQ {
      constructor(ss, Qs, fs) {
        this.field = ss, this.from = Qs, this.to = fs
      }
      map(ss) {
        let Qs = ss.mapPos(this.from, -1, Ts.r.TrackDel),
          fs = ss.mapPos(this.to, 1, Ts.r.TrackDel);
        return null == Qs || null == fs ? null : new sQ(this.field, Qs, fs)
      }
    }
    class QQ {
      constructor(ss, Qs) {
        this.lines = ss, this.fieldPositions = Qs
      }
      instantiate(ss, Qs) {
        let fs = [],
          Ts = [Qs],
          ws = ss.doc.lineAt(Qs),
          Ks = /^\s*/.exec(ws.text)[0];
        for (let Fs of this.lines) {
          if (fs.length) {
            let fs = Ks,
              ws = /^\t*/.exec(Fs)[0].length;
            for (let Qs = 0; Qs < ws; Qs++) fs += ss.facet(Ds.W);
            Ts.push(Qs + fs.length - ws), Fs = fs + Fs.slice(ws)
          }
          fs.push(Fs), Qs += Fs.length + 1
        }
        let ls = this.fieldPositions.map((ss => new sQ(ss.field, Ts[ss.line] + ss.from, Ts[ss.line] + ss.to)));
        return {
          text: fs,
          DM: ls
        }
      }
      static parse(ss) {
        let Qs, fs = [],
          Ts = [],
          ws = [];
        for (let Ds of ss.split(/\r\n?|\n/)) {
          for (; Qs = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(Ds);) {
            let ss = Qs[1] ? +Qs[1] : null,
              Ks = Qs[2] || Qs[3] || "",
              ls = -1,
              Fs = Ks.replace(/\\[{}]/g, (ss => ss[1]));
            for (let Qs = 0; Qs < fs.length; Qs++)(null != ss ? fs[Qs].seq == ss : Fs && fs[Qs].name == Fs) && (ls = Qs);
            if (ls < 0) {
              let Qs = 0;
              for (; Qs < fs.length && (null == ss || null != fs[Qs].seq && fs[Qs].seq < ss);) Qs++;
              fs.splice(Qs, 0, {
                seq: ss,
                name: Fs
              }), ls = Qs;
              for (let ss of ws) ss.field >= ls && ss.field++
            }
            for (let fs of ws)
              if (fs.line == Ts.length && fs.from > Qs.index) {
                let ss = Qs[2] ? 3 + (Qs[1] || "").length : 2;
                fs.from -= ss, fs.to -= ss
              } ws.push(new Ss(ls, Ts.length, Qs.index, Qs.index + Fs.length)), Ds = Ds.slice(0, Qs.index) + Ks + Ds.slice(Qs.index + Qs[0].length)
          }
          Ds = Ds.replace(/\\([{}])/g, ((ss, Qs, fs) => {
            for (let Ds of ws) Ds.line == Ts.length && Ds.from > fs && (Ds.from--, Ds.to--);
            return Qs
          })), Ts.push(Ds)
        }
        return new QQ(Ts, ws)
      }
    }
    let fQ = ws.d.widget({
        widget: new class extends ws.u {
          toDOM() {
            let ss = document.createElement("span");
            return ss.className = "cm-snippetFieldPosition", ss
          }
          ignoreEvent() {
            return !1
          }
        }
      }),
      TQ = ws.d.mark({
        class: "cm-snippetField"
      });
    class wQ {
      constructor(ss, Qs) {
        this.DM = ss, this.active = Qs, this.deco = ws.d.set(ss.map((ss => (ss.from == ss.to ? fQ : TQ).range(ss.from, ss.to))), !0)
      }
      map(ss) {
        let Qs = [];
        for (let fs of this.DM) {
          let Ts = fs.map(ss);
          if (!Ts) return null;
          Qs.push(Ts)
        }
        return new wQ(Qs, this.active)
      }
      selectionInsideField(ss) {
        return ss.DM.every((ss => this.DM.some((Qs => Qs.field == this.active && Qs.from <= ss.from && Qs.to >= ss.to))))
      }
    }
    const DQ = Ts.F.define({
        map: (ss, Qs) => ss && ss.map(Qs)
      }),
      KQ = Ts.F.define(),
      lQ = Ts.G.define({
        create: () => null,
        update(ss, Qs) {
          for (let fs of Qs.effects) {
            if (fs.is(DQ)) return fs.value;
            if (fs.is(KQ) && ss) return new wQ(ss.DM, fs.value)
          }
          return ss && Qs.docChanged && (ss = ss.map(Qs.changes)), ss && Qs.selection && !ss.selectionInsideField(Qs.selection) && (ss = null), ss
        },
        provide: ss => ws.k.Uf.from(ss, (ss => ss ? ss.deco : ws.d.none))
      });

    function FQ(ss, Qs) {
      return Ts.l.create(ss.filter((ss => ss.field == Qs)).map((ss => Ts.l.range(ss.from, ss.to))))
    }

    function vQ(ss) {
      let Qs = QQ.parse(ss);
      return (ss, fs, ws, Ds) => {
        let {
          text: Ks,
          DM: ls
        } = Qs.instantiate(ss.state, ws), {
          main: Fs
        } = ss.state.selection, vs = {
          changes: {
            from: ws,
            to: Ds == Fs.from ? Fs.to : Ds,
            insert: Ts.I.of(Ks)
          },
          scrollIntoView: !0,
          annotations: fs ? [Bs.of(fs), Ts.L.userEvent.of("input.complete")] : void 0
        };
        if (ls.length && (vs.selection = FQ(ls, 0)), ls.some((ss => ss.field > 0))) {
          let Qs = new wQ(ls, 0),
            fs = vs.effects = [DQ.of(Qs)];
          void 0 === ss.state.field(lQ, !1) && fs.push(Ts.F.appendConfig.of([lQ, BQ, AQ, os]))
        }
        ss.dispatch(ss.state.update(vs))
      }
    }

    function UQ(ss) {
      return Qs => {
        let {
          state: fs,
          dispatch: Ts
        } = Qs, ws = fs.field(lQ, !1);
        if (!ws || ss < 0 && 0 == ws.active) return !1;
        let Ds = ws.active + ss,
          Ks = ss > 0 && !ws.DM.some((Qs => Qs.field == Ds + ss));
        return Ts(fs.update({
          selection: FQ(ws.DM, Ds),
          effects: DQ.of(Ks ? null : new wQ(ws.DM, Ds)),
          scrollIntoView: !0
        })), !0
      }
    }
    const HQ = [{
        key: "Tab",
        run: UQ(1),
        shift: UQ(-1)
      }, {
        key: "Escape",
        run: ss => {
          let {
            state: Qs,
            dispatch: fs
          } = ss;
          return !!Qs.field(lQ, !1) && (fs(Qs.update({
            effects: DQ.of(null)
          })), !0)
        }
      }],
      aQ = Ts.p.define({
        combine: ss => ss.length ? ss[0] : HQ
      }),
      BQ = Ts.v.highest(ws.R.compute([aQ], (ss => ss.facet(aQ))));

    function OQ(ss, Qs) {
      return {
        ...Qs,
        apply: vQ(ss)
      }
    }
    const AQ = ws.k.domEventHandlers({
      mousedown(ss, Qs) {
        let fs, Ts = Qs.state.field(lQ, !1);
        if (!Ts || null == (fs = Qs.posAtCoords({
            x: ss.clientX,
            y: ss.clientY
          }))) return !1;
        let ws = Ts.DM.find((ss => ss.from <= fs && ss.to >= fs));
        return !(!ws || ws.field == Ts.active) && (Qs.dispatch({
          selection: FQ(Ts.DM, ws.field),
          effects: DQ.of(Ts.DM.some((ss => ss.field > ws.field)) ? new wQ(Ts.DM, ws.field) : null),
          scrollIntoView: !0
        }), !0)
      }
    });
    const MQ = {
        brackets: ["(", "[", "{", "'", '"'],
        before: ")]}:;>",
        stringPrefixes: []
      },
      yQ = Ts.F.define({
        map(ss, Qs) {
          let fs = Qs.mapPos(ss, -1, Ts.r.TrackAfter);
          return null == fs ? void 0 : fs
        }
      }),
      eQ = new class extends Ts.C {};
    eQ.startSide = 1, eQ.endSide = -1;
    const nQ = Ts.G.define({
      create: () => Ts.A.empty,
      update(ss, Qs) {
        if (ss = ss.map(Qs.changes), Qs.selection) {
          let fs = Qs.state.doc.lineAt(Qs.selection.main.head);
          ss = ss.update({
            filter: ss => ss >= fs.from && ss <= fs.to
          })
        }
        for (let fs of Qs.effects) fs.is(yQ) && (ss = ss.update({
          add: [eQ.range(fs.value, fs.value + 1)]
        }));
        return ss
      }
    });

    function NQ() {
      return [kQ, nQ]
    }
    const cQ = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";

    function GQ(ss) {
      for (let Qs = 0; Qs < 16; Qs += 2)
        if (cQ.charCodeAt(Qs) == ss) return cQ.charAt(Qs + 1);
      return (0, Ts.db)(ss < 128 ? ss : ss + 1)
    }

    function jQ(ss, Qs) {
      return ss.languageDataAt("closeBrackets", Qs)[0] || MQ
    }
    const CQ = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      kQ = ws.k.inputHandler.of(((ss, Qs, fs, ws) => {
        if ((CQ ? ss.composing : ss.compositionStarted) || ss.state.readOnly) return !1;
        let Ds = ss.state.selection.main;
        if (ws.length > 2 || 2 == ws.length && 1 == (0, Ts.S)((0, Ts.O)(ws, 0)) || Qs != Ds.from || fs != Ds.to) return !1;
        let Ks = function(ss, Qs) {
          let fs = jQ(ss, ss.selection.main.head),
            ws = fs.brackets || MQ.brackets;
          for (let Ds of ws) {
            let Ks = GQ((0, Ts.O)(Ds, 0));
            if (Qs == Ds) return Ks == Ds ? JQ(ss, Ds, ws.indexOf(Ds + Ds + Ds) > -1, fs) : dQ(ss, Ds, Ks, fs.before || MQ.before);
            if (Qs == Ks && ZQ(ss, ss.selection.main.from)) return tQ(ss, Ds, Ks)
          }
          return null
        }(ss.state, ws);
        return !!Ks && (ss.dispatch(Ks), !0)
      })),
      hQ = [{
        key: "Backspace",
        run: ss => {
          let {
            state: Qs,
            dispatch: fs
          } = ss;
          if (Qs.readOnly) return !1;
          let ws = jQ(Qs, Qs.selection.main.head).brackets || MQ.brackets,
            Ds = null,
            Ks = Qs.changeByRange((ss => {
              if (ss.empty) {
                let fs = function(ss, Qs) {
                  let fs = ss.sliceString(Qs - 2, Qs);
                  return (0, Ts.S)((0, Ts.O)(fs, 0)) == fs.length ? fs : fs.slice(1)
                }(Qs.doc, ss.head);
                for (let Ds of ws)
                  if (Ds == fs && LQ(Qs.doc, ss.head) == GQ((0, Ts.O)(Ds, 0))) return {
                    changes: {
                      from: ss.head - Ds.length,
                      to: ss.head + Ds.length
                    },
                    range: Ts.l.cursor(ss.head - Ds.length)
                  }
              }
              return {
                range: Ds = ss
              }
            }));
          return Ds || fs(Qs.update(Ks, {
            scrollIntoView: !0,
            userEvent: "delete.backward"
          })), !Ds
        }
      }];

    function ZQ(ss, Qs) {
      let fs = !1;
      return ss.field(nQ).between(0, ss.doc.length, (ss => {
        ss == Qs && (fs = !0)
      })), fs
    }

    function LQ(ss, Qs) {
      let fs = ss.sliceString(Qs, Qs + 2);
      return fs.slice(0, (0, Ts.S)((0, Ts.O)(fs, 0)))
    }

    function dQ(ss, Qs, fs, ws) {
      let Ds = null,
        Ks = ss.changeByRange((Ks => {
          if (!Ks.empty) return {
            changes: [{
              insert: Qs,
              from: Ks.from
            }, {
              insert: fs,
              from: Ks.to
            }],
            effects: yQ.of(Ks.to + Qs.length),
            range: Ts.l.range(Ks.anchor + Qs.length, Ks.head + Qs.length)
          };
          let ls = LQ(ss.doc, Ks.head);
          return !ls || /\s/.test(ls) || ws.indexOf(ls) > -1 ? {
            changes: {
              insert: Qs + fs,
              from: Ks.head
            },
            effects: yQ.of(Ks.head + Qs.length),
            range: Ts.l.cursor(Ks.head + Qs.length)
          } : {
            range: Ds = Ks
          }
        }));
      return Ds ? null : ss.update(Ks, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function tQ(ss, Qs, fs) {
      let ws = null,
        Ds = ss.changeByRange((Qs => Qs.empty && LQ(ss.doc, Qs.head) == fs ? {
          changes: {
            from: Qs.head,
            to: Qs.head + fs.length,
            insert: fs
          },
          range: Ts.l.cursor(Qs.head + fs.length)
        } : ws = {
          range: Qs
        }));
      return ws ? null : ss.update(Ds, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function JQ(ss, Qs, fs, ws) {
      let Ks = ws.stringPrefixes || MQ.stringPrefixes,
        ls = null,
        Fs = ss.changeByRange((ws => {
          if (!ws.empty) return {
            changes: [{
              insert: Qs,
              from: ws.from
            }, {
              insert: Qs,
              from: ws.to
            }],
            effects: yQ.of(ws.to + Qs.length),
            range: Ts.l.range(ws.anchor + Qs.length, ws.head + Qs.length)
          };
          let Fs, vs = ws.head,
            Us = LQ(ss.doc, vs);
          if (Us == Qs) {
            if (rQ(ss, vs)) return {
              changes: {
                insert: Qs + Qs,
                from: vs
              },
              effects: yQ.of(vs + Qs.length),
              range: Ts.l.cursor(vs + Qs.length)
            };
            if (ZQ(ss, vs)) {
              let ws = fs && ss.sliceDoc(vs, vs + 3 * Qs.length) == Qs + Qs + Qs ? Qs + Qs + Qs : Qs;
              return {
                changes: {
                  from: vs,
                  to: vs + ws.length,
                  insert: ws
                },
                range: Ts.l.cursor(vs + ws.length)
              }
            }
          } else {
            if (fs && ss.sliceDoc(vs - 2 * Qs.length, vs) == Qs + Qs && (Fs = uQ(ss, vs - 2 * Qs.length, Ks)) > -1 && rQ(ss, Fs)) return {
              changes: {
                insert: Qs + Qs + Qs + Qs,
                from: vs
              },
              effects: yQ.of(vs + Qs.length),
              range: Ts.l.cursor(vs + Qs.length)
            };
            if (ss.charCategorizer(vs)(Us) != Ts.j.Word && uQ(ss, vs, Ks) > -1 && ! function(ss, Qs, fs, Ts) {
                let ws = (0, Ds.hb)(ss).resolveInner(Qs, -1),
                  Ks = Ts.reduce(((ss, Qs) => Math.max(ss, Qs.length)), 0);
                for (let Ds = 0; Ds < 5; Ds++) {
                  let Ds = ss.sliceDoc(ws.from, Math.min(ws.to, ws.from + fs.length + Ks)),
                    ls = Ds.indexOf(fs);
                  if (!ls || ls > -1 && Ts.indexOf(Ds.slice(0, ls)) > -1) {
                    let Qs = ws.firstChild;
                    for (; Qs && Qs.from == ws.from && Qs.to - Qs.from > fs.length + ls;) {
                      if (ss.sliceDoc(Qs.to - fs.length, Qs.to) == fs) return !1;
                      Qs = Qs.firstChild
                    }
                    return !0
                  }
                  let Fs = ws.to == Qs && ws.parent;
                  if (!Fs) break;
                  ws = Fs
                }
                return !1
              }(ss, vs, Qs, Ks)) return {
              changes: {
                insert: Qs + Qs,
                from: vs
              },
              effects: yQ.of(vs + Qs.length),
              range: Ts.l.cursor(vs + Qs.length)
            }
          }
          return {
            range: ls = ws
          }
        }));
      return ls ? null : ss.update(Fs, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function rQ(ss, Qs) {
      let fs = (0, Ds.hb)(ss).resolveInner(Qs + 1);
      return fs.parent && fs.from == Qs
    }

    function uQ(ss, Qs, fs) {
      let ws = ss.charCategorizer(Qs);
      if (ws(ss.sliceDoc(Qs - 1, Qs)) != Ts.j.Word) return Qs;
      for (let Ds of fs) {
        let fs = Qs - Ds.length;
        if (ss.sliceDoc(fs, Qs) == Ds && ws(ss.sliceDoc(fs - 1, fs)) != Ts.j.Word) return fs
      }
      return -1
    }

    function IQ() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Ps, Es, cs.of(ss), Xs, xQ, os]
    }
    const pQ = [{
        key: "Ctrl-Space",
        run: bs
      }, {
        mac: "Alt-`",
        run: bs
      }, {
        mac: "Alt-i",
        run: bs
      }, {
        key: "Escape",
        run: ss => {
          let Qs = ss.state.field(Es, !1);
          return !(!Qs || !Qs.active.some((ss => 0 != ss.state))) && (ss.dispatch({
            effects: es.of(null)
          }), !0)
        }
      }, {
        key: "ArrowDown",
        run: gs(!0)
      }, {
        key: "ArrowUp",
        run: gs(!1)
      }, {
        key: "PageDown",
        run: gs(!0, "page")
      }, {
        key: "PageUp",
        run: gs(!1, "page")
      }, {
        key: "Enter",
        run: ss => {
          let Qs = ss.state.field(Es, !1);
          return !(ss.state.readOnly || !Qs || !Qs.open || Qs.open.selected < 0 || Qs.open.disabled || Date.now() - Qs.open.timestamp < ss.state.facet(cs).interactionDelay) && zs(ss, Qs.open.options[Qs.open.selected])
        }
      }],
      xQ = Ts.v.highest(ws.R.computeN([cs], (ss => ss.facet(cs).defaultKeymap ? [pQ] : [])))
  },
  54295: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => vs,
      f: () => as,
      g: () => Us,
      h: () => Hs
    });
    var Ts = fs(54147);
    class ws {
      constructor(ss, Qs, fs, Ts) {
        this.origin = ss, this.changes = Qs, this.effects = fs, this.clientID = Ts
      }
    }
    class Ds {
      constructor(ss, Qs) {
        this.version = ss, this.unconfirmed = Qs
      }
    }
    const Ks = Ts.p.define({
        combine(ss) {
          let Qs = (0, Ts.W)(ss, {
            startVersion: 0,
            clientID: null,
            sharedEffects: () => []
          }, {
            generatedID: ss => ss
          });
          return null == Qs.clientID && (Qs.clientID = ss.length && ss[0].generatedID || ""), Qs
        }
      }),
      ls = Ts.e.define(),
      Fs = Ts.G.define({
        create: ss => new Ds(ss.facet(Ks).startVersion, []),
        update(ss, Qs) {
          let fs = Qs.annotation(ls);
          if (fs) return fs;
          let {
            sharedEffects: Ts,
            clientID: Fs
          } = Qs.startState.facet(Ks), vs = Ts(Qs);
          return vs.length || !Qs.changes.empty ? new Ds(ss.version, ss.unconfirmed.concat(new ws(Qs, Qs.changes, vs, Fs))) : ss
        }
      });

    function vs() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Fs, Ks.of(Object.assign({
        generatedID: Math.floor(1e9 * Math.random()).toString(36)
      }, ss))]
    }

    function Us(ss, Qs) {
      let {
        version: fs,
        unconfirmed: vs
      } = ss.field(Fs), {
        clientID: Us
      } = ss.facet(Ks);
      fs += Qs.length;
      let Hs = [],
        as = null,
        Bs = 0;
      for (let ws of Qs) {
        let ss = Bs < vs.length ? vs[Bs] : null;
        ss && ss.clientID == ws.clientID ? (as && (as = as.map(ss.changes, !0)), Hs = Ts.F.mapEffects(Hs, ws.changes), Bs++) : (Hs = Ts.F.mapEffects(Hs, ws.changes), ws.effects && (Hs = Hs.concat(ws.effects)), as = as ? as.compose(ws.changes) : ws.changes)
      }
      if (Bs && (vs = vs.slice(Bs)), vs.length && (as && (vs = vs.map((ss => {
          let Qs = ss.changes.map(as);
          return as = as.map(ss.changes, !0), new ws(ss.origin, Qs, Ts.F.mapEffects(ss.effects, as), Us)
        }))), Hs.length)) {
        let ss = vs.reduce(((ss, Qs) => ss.compose(Qs.changes)), Ts.ChangeSet.empty(vs[0].changes.length));
        Hs = Ts.F.mapEffects(Hs, ss)
      }
      return as ? ss.update({
        changes: as,
        effects: Hs,
        annotations: [Ts.L.addToHistory.of(!1), Ts.L.remote.of(!0), ls.of(new Ds(fs, vs))],
        filter: !1
      }) : ss.update({
        annotations: [ls.of(new Ds(fs, vs))]
      })
    }

    function Hs(ss) {
      return ss.field(Fs).unconfirmed
    }

    function as(ss) {
      return ss.field(Fs).version
    }
  },
  54189: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => yQ
    });
    var Ts = fs(54178);
    class ws {
      constructor(ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs) {
        let vs = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          Us = arguments.length > 10 ? arguments[10] : void 0;
        this.p = ss, this.stack = Qs, this.state = fs, this.reducePos = Ts, this.pos = ws, this.score = Ds, this.buffer = Ks, this.bufferBase = ls, this.curContext = Fs, this.lookAhead = vs, this.parent = Us
      }
      toString() {
        return `[${this.stack.filter(((ss,Qs)=>Qs%3==0)).concat(this.state)}]@${this.pos}${this.score?"!"+this.score:""}`
      }
      static start(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Ts = ss.parser.context;
        return new ws(ss, [], Qs, fs, fs, 0, [], 0, Ts ? new Ds(Ts, Ts.start) : null, 0, null)
      }
      get context() {
        return this.curContext ? this.curContext.context : null
      }
      pushState(ss, Qs) {
        this.stack.push(this.state, Qs, this.bufferBase + this.buffer.length), this.state = ss
      }
      reduce(ss) {
        var Qs;
        let fs = ss >> 19,
          Ts = 65535 & ss,
          {
            parser: ws
          } = this.p,
          Ds = this.reducePos < this.pos - 25 && this.setLookAhead(this.pos),
          Ks = ws.dynamicPrecedence(Ts);
        if (Ks && (this.score += Ks), 0 == fs) return this.pushState(ws.getGoto(this.state, Ts, !0), this.reducePos), Ts < ws.minRepeatTerm && this.storeNode(Ts, this.reducePos, this.reducePos, Ds ? 8 : 4, !0), void this.reduceContext(Ts, this.reducePos);
        let ls = this.stack.length - 3 * (fs - 1) - (262144 & ss ? 6 : 0),
          Fs = ls ? this.stack[ls - 2] : this.p.DM[0].from,
          vs = this.reducePos - Fs;
        vs >= 2e3 && !(null === (Qs = this.p.parser.nodeSet.types[Ts]) || void 0 === Qs ? void 0 : Qs.isAnonymous) && (Fs == this.p.lastBigReductionStart ? (this.p.bigReductionCount++, this.p.lastBigReductionSize = vs) : this.p.lastBigReductionSize < vs && (this.p.bigReductionCount = 1, this.p.lastBigReductionStart = Fs, this.p.lastBigReductionSize = vs));
        let Us = ls ? this.stack[ls - 1] : 0,
          Hs = this.bufferBase + this.buffer.length - Us;
        if (Ts < ws.minRepeatTerm || 131072 & ss) {
          let ss = ws.stateFlag(this.state, 1) ? this.pos : this.reducePos;
          this.storeNode(Ts, Fs, ss, Hs + 4, !0)
        }
        if (262144 & ss) this.state = this.stack[ls];
        else {
          let ss = this.stack[ls - 3];
          this.state = ws.getGoto(ss, Ts, !0)
        }
        for (; this.stack.length > ls;) this.stack.pop();
        this.reduceContext(Ts, Fs)
      }
      storeNode(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
          ws = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (0 == ss && (!this.stack.length || this.stack[this.stack.length - 1] < this.buffer.length + this.bufferBase)) {
          let ss = this,
            Ts = this.buffer.length;
          if (0 == Ts && ss.parent && (Ts = ss.bufferBase - ss.parent.bufferBase, ss = ss.parent), Ts > 0 && 0 == ss.buffer[Ts - 4] && ss.buffer[Ts - 1] > -1) {
            if (Qs == fs) return;
            if (ss.buffer[Ts - 2] >= Qs) return void(ss.buffer[Ts - 2] = fs)
          }
        }
        if (ws && this.pos != fs) {
          let ws = this.buffer.length;
          if (ws > 0 && (0 != this.buffer[ws - 4] || this.buffer[ws - 1] < 0)) {
            let ss = !1;
            for (let Qs = ws; Qs > 0 && this.buffer[Qs - 2] > fs; Qs -= 4)
              if (this.buffer[Qs - 1] >= 0) {
                ss = !0;
                break
              } if (ss)
              for (; ws > 0 && this.buffer[ws - 2] > fs;) this.buffer[ws] = this.buffer[ws - 4], this.buffer[ws + 1] = this.buffer[ws - 3], this.buffer[ws + 2] = this.buffer[ws - 2], this.buffer[ws + 3] = this.buffer[ws - 1], ws -= 4, Ts > 4 && (Ts -= 4)
          }
          this.buffer[ws] = ss, this.buffer[ws + 1] = Qs, this.buffer[ws + 2] = fs, this.buffer[ws + 3] = Ts
        } else this.buffer.push(ss, Qs, fs, Ts)
      }
      shift(ss, Qs, fs, Ts) {
        if (131072 & ss) this.pushState(65535 & ss, this.pos);
        else if (0 == (262144 & ss)) {
          let ws = ss,
            {
              parser: Ds
            } = this.p;
          this.pos = Ts;
          let Ks = Ds.stateFlag(ws, 1);
          !Ks && (Ts > fs || Qs <= Ds.maxNode) && (this.reducePos = Ts), this.pushState(ws, Ks ? fs : Math.min(fs, this.reducePos)), this.shiftContext(Qs, fs), Qs <= Ds.maxNode && this.buffer.push(Qs, fs, Ts, 4)
        } else this.pos = Ts, this.shiftContext(Qs, fs), Qs <= this.p.parser.maxNode && this.buffer.push(Qs, fs, Ts, 4)
      }
      apply(ss, Qs, fs, Ts) {
        65536 & ss ? this.reduce(ss) : this.shift(ss, Qs, fs, Ts)
      }
      useNode(ss, Qs) {
        let fs = this.p.reused.length - 1;
        (fs < 0 || this.p.reused[fs] != ss) && (this.p.reused.push(ss), fs++);
        let Ts = this.pos;
        this.reducePos = this.pos = Ts + ss.length, this.pushState(Qs, Ts), this.buffer.push(fs, Ts, this.reducePos, -1), this.curContext && this.updateContext(this.curContext.tracker.reuse(this.curContext.context, ss, this, this.p.stream.reset(this.pos - ss.length)))
      }
      split() {
        let ss = this,
          Qs = ss.buffer.length;
        for (; Qs > 0 && ss.buffer[Qs - 2] > ss.reducePos;) Qs -= 4;
        let fs = ss.buffer.slice(Qs),
          Ts = ss.bufferBase + Qs;
        for (; ss && Ts == ss.bufferBase;) ss = ss.parent;
        return new ws(this.p, this.stack.slice(), this.state, this.reducePos, this.pos, this.score, fs, Ts, this.curContext, this.lookAhead, ss)
      }
      recoverByDelete(ss, Qs) {
        let fs = ss <= this.p.parser.maxNode;
        fs && this.storeNode(ss, this.pos, Qs, 4), this.storeNode(0, this.pos, Qs, fs ? 8 : 4), this.pos = this.reducePos = Qs, this.score -= 190
      }
      canShift(ss) {
        for (let Qs = new Ks(this);;) {
          let fs = this.p.parser.stateSlot(Qs.state, 4) || this.p.parser.hasAction(Qs.state, ss);
          if (0 == fs) return !1;
          if (0 == (65536 & fs)) return !0;
          Qs.reduce(fs)
        }
      }
      recoverByInsert(ss) {
        if (this.stack.length >= 300) return [];
        let Qs = this.p.parser.nextStates(this.state);
        if (Qs.length > 8 || this.stack.length >= 120) {
          let fs = [];
          for (let Ts, ws = 0; ws < Qs.length; ws += 2)(Ts = Qs[ws + 1]) != this.state && this.p.parser.hasAction(Ts, ss) && fs.push(Qs[ws], Ts);
          if (this.stack.length < 120)
            for (let ss = 0; fs.length < 8 && ss < Qs.length; ss += 2) {
              let Ts = Qs[ss + 1];
              fs.some(((ss, Qs) => 1 & Qs && ss == Ts)) || fs.push(Qs[ss], Ts)
            }
          Qs = fs
        }
        let fs = [];
        for (let Ts = 0; Ts < Qs.length && fs.length < 4; Ts += 2) {
          let ss = Qs[Ts + 1];
          if (ss == this.state) continue;
          let ws = this.split();
          ws.pushState(ss, this.pos), ws.storeNode(0, ws.pos, ws.pos, 4, !0), ws.shiftContext(Qs[Ts], this.pos), ws.reducePos = this.pos, ws.score -= 200, fs.push(ws)
        }
        return fs
      }
      forceReduce() {
        let {
          parser: ss
        } = this.p, Qs = ss.stateSlot(this.state, 5);
        if (0 == (65536 & Qs)) return !1;
        if (!ss.validAction(this.state, Qs)) {
          let fs = Qs >> 19,
            Ts = 65535 & Qs,
            ws = this.stack.length - 3 * fs;
          if (ws < 0 || ss.getGoto(this.stack[ws], Ts, !1) < 0) {
            let ss = this.findForcedReduction();
            if (null == ss) return !1;
            Qs = ss
          }
          this.storeNode(0, this.pos, this.pos, 4, !0), this.score -= 100
        }
        return this.reducePos = this.pos, this.reduce(Qs), !0
      }
      findForcedReduction() {
        let {
          parser: ss
        } = this.p, Qs = [], fs = (Ts, ws) => {
          if (!Qs.includes(Ts)) return Qs.push(Ts), ss.allActions(Ts, (Qs => {
            if (393216 & Qs);
            else if (65536 & Qs) {
              let fs = (Qs >> 19) - ws;
              if (fs > 1) {
                let Ts = 65535 & Qs,
                  ws = this.stack.length - 3 * fs;
                if (ws >= 0 && ss.getGoto(this.stack[ws], Ts, !1) >= 0) return fs << 19 | 65536 | Ts
              }
            } else {
              let ss = fs(Qs, ws + 1);
              if (null != ss) return ss
            }
          }))
        };
        return fs(this.state, 0)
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
          parser: ss
        } = this.p;
        return 65535 == ss.data[ss.stateSlot(this.state, 1)] && !ss.stateSlot(this.state, 4)
      }
      restart() {
        this.storeNode(0, this.pos, this.pos, 4, !0), this.state = this.stack[0], this.stack.length = 0
      }
      sameState(ss) {
        if (this.state != ss.state || this.stack.length != ss.stack.length) return !1;
        for (let Qs = 0; Qs < this.stack.length; Qs += 3)
          if (this.stack[Qs] != ss.stack[Qs]) return !1;
        return !0
      }
      get parser() {
        return this.p.parser
      }
      dialectEnabled(ss) {
        return this.p.parser.dialect.flags[ss]
      }
      shiftContext(ss, Qs) {
        this.curContext && this.updateContext(this.curContext.tracker.shift(this.curContext.context, ss, this, this.p.stream.reset(Qs)))
      }
      reduceContext(ss, Qs) {
        this.curContext && this.updateContext(this.curContext.tracker.reduce(this.curContext.context, ss, this, this.p.stream.reset(Qs)))
      }
      emitContext() {
        let ss = this.buffer.length - 1;
        (ss < 0 || -3 != this.buffer[ss]) && this.buffer.push(this.curContext.hash, this.pos, this.pos, -3)
      }
      emitLookAhead() {
        let ss = this.buffer.length - 1;
        (ss < 0 || -4 != this.buffer[ss]) && this.buffer.push(this.lookAhead, this.pos, this.pos, -4)
      }
      updateContext(ss) {
        if (ss != this.curContext.context) {
          let Qs = new Ds(this.curContext.tracker, ss);
          Qs.hash != this.curContext.hash && this.emitContext(), this.curContext = Qs
        }
      }
      setLookAhead(ss) {
        return !(ss <= this.lookAhead) && (this.emitLookAhead(), this.lookAhead = ss, !0)
      }
      close() {
        this.curContext && this.curContext.tracker.strict && this.emitContext(), this.lookAhead > 0 && this.emitLookAhead()
      }
    }
    class Ds {
      constructor(ss, Qs) {
        this.tracker = ss, this.context = Qs, this.hash = ss.strict ? ss.hash(Qs) : 0
      }
    }
    class Ks {
      constructor(ss) {
        this.start = ss, this.state = ss.state, this.stack = ss.stack, this.base = this.stack.length
      }
      reduce(ss) {
        let Qs = 65535 & ss,
          fs = ss >> 19;
        0 == fs ? (this.stack == this.start.stack && (this.stack = this.stack.slice()), this.stack.push(this.state, 0, 0), this.base += 3) : this.base -= 3 * (fs - 1);
        let Ts = this.start.p.parser.getGoto(this.stack[this.base - 3], Qs, !0);
        this.state = Ts
      }
    }
    class ls {
      constructor(ss, Qs, fs) {
        this.stack = ss, this.pos = Qs, this.index = fs, this.buffer = ss.buffer, 0 == this.index && this.maybeNext()
      }
      static create(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss.bufferBase + ss.buffer.length;
        return new ls(ss, Qs, Qs - ss.bufferBase)
      }
      maybeNext() {
        let ss = this.stack.parent;
        null != ss && (this.index = this.stack.bufferBase - ss.bufferBase, this.stack = ss, this.buffer = ss.buffer)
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
        return new ls(this.stack, this.pos, this.index)
      }
    }

    function Fs(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uint16Array;
      if ("string" != typeof ss) return ss;
      let fs = null;
      for (let Ts = 0, ws = 0; Ts < ss.length;) {
        let Ds = 0;
        for (;;) {
          let Qs = ss.charCodeAt(Ts++),
            fs = !1;
          if (126 == Qs) {
            Ds = 65535;
            break
          }
          Qs >= 92 && Qs--, Qs >= 34 && Qs--;
          let ws = Qs - 32;
          if (ws >= 46 && (ws -= 46, fs = !0), Ds += ws, fs) break;
          Ds *= 46
        }
        fs ? fs[ws++] = Ds : fs = new Qs(Ds)
      }
      return fs
    }
    class vs {
      constructor() {
        this.start = -1, this.value = -1, this.end = -1, this.extended = -1, this.lookAhead = 0, this.mask = 0, this.context = 0
      }
    }
    const Us = new vs;
    class Hs {
      constructor(ss, Qs) {
        this.input = ss, this.DM = Qs, this.chunk = "", this.chunkOff = 0, this.chunk2 = "", this.chunk2Pos = 0, this.next = -1, this.token = Us, this.rangeIndex = 0, this.pos = this.chunkPos = Qs[0].from, this.range = Qs[0], this.end = Qs[Qs.length - 1].to, this.readNext()
      }
      resolveOffset(ss, Qs) {
        let fs = this.range,
          Ts = this.rangeIndex,
          ws = this.pos + ss;
        for (; ws < fs.from;) {
          if (!Ts) return null;
          let ss = this.DM[--Ts];
          ws -= fs.from - ss.to, fs = ss
        }
        for (; Qs < 0 ? ws > fs.to : ws >= fs.to;) {
          if (Ts == this.DM.length - 1) return null;
          let ss = this.DM[++Ts];
          ws += ss.from - fs.to, fs = ss
        }
        return ws
      }
      clipPos(ss) {
        if (ss >= this.range.from && ss < this.range.to) return ss;
        for (let Qs of this.DM)
          if (Qs.to > ss) return Math.max(ss, Qs.from);
        return this.end
      }
      peek(ss) {
        let Qs, fs, Ts = this.chunkOff + ss;
        if (Ts >= 0 && Ts < this.chunk.length) Qs = this.pos + ss, fs = this.chunk.charCodeAt(Ts);
        else {
          let Ts = this.resolveOffset(ss, 1);
          if (null == Ts) return -1;
          if (Qs = Ts, Qs >= this.chunk2Pos && Qs < this.chunk2Pos + this.chunk2.length) fs = this.chunk2.charCodeAt(Qs - this.chunk2Pos);
          else {
            let ss = this.rangeIndex,
              Ts = this.range;
            for (; Ts.to <= Qs;) Ts = this.DM[++ss];
            this.chunk2 = this.input.chunk(this.chunk2Pos = Qs), Qs + this.chunk2.length > Ts.to && (this.chunk2 = this.chunk2.slice(0, Ts.to - Qs)), fs = this.chunk2.charCodeAt(0)
          }
        }
        return Qs >= this.token.lookAhead && (this.token.lookAhead = Qs + 1), fs
      }
      acceptToken(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          fs = Qs ? this.resolveOffset(Qs, -1) : this.pos;
        if (null == fs || fs < this.token.start) throw new RangeError("Token end out of bounds");
        this.token.value = ss, this.token.end = fs
      }
      acceptTokenTo(ss, Qs) {
        this.token.value = ss, this.token.end = Qs
      }
      getChunk() {
        if (this.pos >= this.chunk2Pos && this.pos < this.chunk2Pos + this.chunk2.length) {
          let {
            chunk: ss,
            chunkPos: Qs
          } = this;
          this.chunk = this.chunk2, this.chunkPos = this.chunk2Pos, this.chunk2 = ss, this.chunk2Pos = Qs, this.chunkOff = this.pos - this.chunkPos
        } else {
          this.chunk2 = this.chunk, this.chunk2Pos = this.chunkPos;
          let ss = this.input.chunk(this.pos),
            Qs = this.pos + ss.length;
          this.chunk = Qs > this.range.to ? ss.slice(0, this.range.to - this.pos) : ss, this.chunkPos = this.pos, this.chunkOff = 0
        }
      }
      readNext() {
        return this.chunkOff >= this.chunk.length && (this.getChunk(), this.chunkOff == this.chunk.length) ? this.next = -1 : this.next = this.chunk.charCodeAt(this.chunkOff)
      }
      advance() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        for (this.chunkOff += ss; this.pos + ss >= this.range.to;) {
          if (this.rangeIndex == this.DM.length - 1) return this.setDone();
          ss -= this.range.to - this.pos, this.range = this.DM[++this.rangeIndex], this.pos = this.range.from
        }
        return this.pos += ss, this.pos >= this.token.lookAhead && (this.token.lookAhead = this.pos + 1), this.readNext()
      }
      setDone() {
        return this.pos = this.chunkPos = this.end, this.range = this.DM[this.rangeIndex = this.DM.length - 1], this.chunk = "", this.next = -1
      }
      reset(ss, Qs) {
        if (Qs ? (this.token = Qs, Qs.start = ss, Qs.lookAhead = ss + 1, Qs.value = Qs.extended = -1) : this.token = Us, this.pos != ss) {
          if (this.pos = ss, ss == this.end) return this.setDone(), this;
          for (; ss < this.range.from;) this.range = this.DM[--this.rangeIndex];
          for (; ss >= this.range.to;) this.range = this.DM[++this.rangeIndex];
          ss >= this.chunkPos && ss < this.chunkPos + this.chunk.length ? this.chunkOff = ss - this.chunkPos : (this.chunk = "", this.chunkOff = 0), this.readNext()
        }
        return this
      }
      read(ss, Qs) {
        if (ss >= this.chunkPos && Qs <= this.chunkPos + this.chunk.length) return this.chunk.slice(ss - this.chunkPos, Qs - this.chunkPos);
        if (ss >= this.chunk2Pos && Qs <= this.chunk2Pos + this.chunk2.length) return this.chunk2.slice(ss - this.chunk2Pos, Qs - this.chunk2Pos);
        if (ss >= this.range.from && Qs <= this.range.to) return this.input.read(ss, Qs);
        let fs = "";
        for (let Ts of this.DM) {
          if (Ts.from >= Qs) break;
          Ts.to > ss && (fs += this.input.read(Math.max(Ts.from, ss), Math.min(Ts.to, Qs)))
        }
        return fs
      }
    }
    class as {
      constructor(ss, Qs) {
        this.data = ss, this.id = Qs
      }
      token(ss, Qs) {
        let {
          parser: fs
        } = Qs.p;
        As(this.data, ss, Qs, this.id, fs.data, fs.tokenPrecTable)
      }
    }
    as.prototype.contextual = as.prototype.fallback = as.prototype.extend = !1;
    class Bs {
      constructor(ss, Qs, fs) {
        this.precTable = Qs, this.elseToken = fs, this.data = "string" == typeof ss ? Fs(ss) : ss
      }
      token(ss, Qs) {
        let fs = ss.pos,
          Ts = 0;
        for (;;) {
          let fs = ss.next < 0,
            ws = ss.resolveOffset(1, 1);
          if (As(this.data, ss, Qs, 0, this.data, this.precTable), ss.token.value > -1) break;
          if (null == this.elseToken) return;
          if (fs || Ts++, null == ws) break;
          ss.reset(ws, ss.token)
        }
        Ts && (ss.reset(fs, ss.token), ss.acceptToken(this.elseToken, Ts))
      }
    }
    Bs.prototype.contextual = as.prototype.fallback = as.prototype.extend = !1;
    class Os {
      constructor(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.token = ss, this.contextual = !!Qs.contextual, this.fallback = !!Qs.fallback, this.extend = !!Qs.extend
      }
    }

    function As(ss, Qs, fs, Ts, ws, Ds) {
      let Ks = 0,
        ls = 1 << Ts,
        {
          dialect: Fs
        } = fs.p.parser;
      ss: for (; 0 != (ls & ss[Ks]);) {
        let fs = ss[Ks + 1];
        for (let Hs = Ks + 3; Hs < fs; Hs += 2)
          if ((ss[Hs + 1] & ls) > 0) {
            let fs = ss[Hs];
            if (Fs.allows(fs) && (-1 == Qs.token.value || Qs.token.value == fs || ys(fs, Qs.token.value, ws, Ds))) {
              Qs.acceptToken(fs);
              break
            }
          } let Ts = Qs.next,
          vs = 0,
          Us = ss[Ks + 2];
        if (!(Qs.next < 0 && Us > vs && 65535 == ss[fs + 3 * Us - 3])) {
          for (; vs < Us;) {
            let ws = vs + Us >> 1,
              Ds = fs + ws + (ws << 1),
              ls = ss[Ds],
              Fs = ss[Ds + 1] || 65536;
            if (Ts < ls) Us = ws;
            else {
              if (!(Ts >= Fs)) {
                Ks = ss[Ds + 2], Qs.advance();
                continue ss
              }
              vs = ws + 1
            }
          }
          break
        }
        Ks = ss[fs + 3 * Us - 1]
      }
    }

    function Ms(ss, Qs, fs) {
      for (let Ts, ws = Qs; 65535 != (Ts = ss[ws]); ws++)
        if (Ts == fs) return ws - Qs;
      return -1
    }

    function ys(ss, Qs, fs, Ts) {
      let ws = Ms(fs, Ts, Qs);
      return ws < 0 || Ms(fs, Ts, ss) < ws
    }
    const es = "undefined" != typeof process && {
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
    let ns = null;

    function Ns(ss, Qs, fs) {
      let ws = ss.cursor(Ts.f.IncludeAnonymous);
      for (ws.moveTo(Qs);;)
        if (!(fs < 0 ? ws.childBefore(Qs) : ws.childAfter(Qs)))
          for (;;) {
            if ((fs < 0 ? ws.to < Qs : ws.from > Qs) && !ws.type.isError) return fs < 0 ? Math.max(0, Math.min(ws.to - 1, Qs - 25)) : Math.min(ss.length, Math.max(ws.from + 1, Qs + 25));
            if (fs < 0 ? ws.prevSibling() : ws.nextSibling()) break;
            if (!ws.parent()) return fs < 0 ? 0 : ss.length
          }
    }
    class cs {
      constructor(ss, Qs) {
        this.fragments = ss, this.nodeSet = Qs, this.i = 0, this.fragment = null, this.safeFrom = -1, this.safeTo = -1, this.trees = [], this.start = [], this.index = [], this.nextFragment()
      }
      nextFragment() {
        let ss = this.fragment = this.i == this.fragments.length ? null : this.fragments[this.i++];
        if (ss) {
          for (this.safeFrom = ss.openStart ? Ns(ss.tree, ss.from + ss.offset, 1) - ss.offset : ss.from, this.safeTo = ss.openEnd ? Ns(ss.tree, ss.to + ss.offset, -1) - ss.offset : ss.to; this.trees.length;) this.trees.pop(), this.start.pop(), this.index.pop();
          this.trees.push(ss.tree), this.start.push(-ss.offset), this.index.push(0), this.nextStart = this.safeFrom
        } else this.nextStart = 1e9
      }
      nodeAt(ss) {
        if (ss < this.nextStart) return null;
        for (; this.fragment && this.safeTo <= ss;) this.nextFragment();
        if (!this.fragment) return null;
        for (;;) {
          let Qs = this.trees.length - 1;
          if (Qs < 0) return this.nextFragment(), null;
          let fs = this.trees[Qs],
            ws = this.index[Qs];
          if (ws == fs.children.length) {
            this.trees.pop(), this.start.pop(), this.index.pop();
            continue
          }
          let Ds = fs.children[ws],
            Ks = this.start[Qs] + fs.positions[ws];
          if (Ks > ss) return this.nextStart = Ks, null;
          if (Ds instanceof Ts.x) {
            if (Ks == ss) {
              if (Ks < this.safeFrom) return null;
              let ss = Ks + Ds.length;
              if (ss <= this.safeTo) {
                let Qs = Ds.prop(Ts.j.lookAhead);
                if (!Qs || ss + Qs < this.fragment.to) return Ds
              }
            }
            this.index[Qs]++, Ks + Ds.length >= Math.max(this.safeFrom, ss) && (this.trees.push(Ds), this.start.push(Ks), this.index.push(0))
          } else this.index[Qs]++, this.nextStart = Ks + Ds.length
        }
      }
    }
    class Gs {
      constructor(ss, Qs) {
        this.stream = Qs, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = ss.tokenizers.map((ss => new vs))
      }
      getActions(ss) {
        let Qs = 0,
          fs = null,
          {
            parser: Ts
          } = ss.p,
          {
            tokenizers: ws
          } = Ts,
          Ds = Ts.stateSlot(ss.state, 3),
          Ks = ss.curContext ? ss.curContext.hash : 0,
          ls = 0;
        for (let Fs = 0; Fs < ws.length; Fs++) {
          if (0 == (1 << Fs & Ds)) continue;
          let Ts = ws[Fs],
            vs = this.tokens[Fs];
          if ((!fs || Ts.fallback) && ((Ts.contextual || vs.start != ss.pos || vs.mask != Ds || vs.context != Ks) && (this.updateCachedToken(vs, Ts, ss), vs.mask = Ds, vs.context = Ks), vs.lookAhead > vs.end + 25 && (ls = Math.max(vs.lookAhead, ls)), 0 != vs.value)) {
            let ws = Qs;
            if (vs.extended > -1 && (Qs = this.addActions(ss, vs.extended, vs.end, Qs)), Qs = this.addActions(ss, vs.value, vs.end, Qs), !Ts.extend && (fs = vs, Qs > ws)) break
          }
        }
        for (; this.actions.length > Qs;) this.actions.pop();
        return ls && ss.setLookAhead(ls), fs || ss.pos != this.stream.end || (fs = new vs, fs.value = ss.p.parser.eofTerm, fs.start = fs.end = ss.pos, Qs = this.addActions(ss, fs.value, fs.end, Qs)), this.mainToken = fs, this.actions
      }
      getMainToken(ss) {
        if (this.mainToken) return this.mainToken;
        let Qs = new vs,
          {
            pos: fs,
            p: Ts
          } = ss;
        return Qs.start = fs, Qs.end = Math.min(fs + 1, Ts.stream.end), Qs.value = fs == Ts.stream.end ? Ts.parser.eofTerm : 0, Qs
      }
      updateCachedToken(ss, Qs, fs) {
        let Ts = this.stream.clipPos(fs.pos);
        if (Qs.token(this.stream.reset(Ts, ss), fs), ss.value > -1) {
          let {
            parser: Qs
          } = fs.p;
          for (let Ts = 0; Ts < Qs.specialized.length; Ts++)
            if (Qs.specialized[Ts] == ss.value) {
              let ws = Qs.specializers[Ts](this.stream.read(ss.start, ss.end), fs);
              if (ws >= 0 && fs.p.parser.dialect.allows(ws >> 1)) {
                0 == (1 & ws) ? ss.value = ws >> 1 : ss.extended = ws >> 1;
                break
              }
            }
        } else ss.value = 0, ss.end = this.stream.clipPos(Ts + 1)
      }
      putAction(ss, Qs, fs, Ts) {
        for (let ws = 0; ws < Ts; ws += 3)
          if (this.actions[ws] == ss) return Ts;
        return this.actions[Ts++] = ss, this.actions[Ts++] = Qs, this.actions[Ts++] = fs, Ts
      }
      addActions(ss, Qs, fs, Ts) {
        let {
          state: ws
        } = ss, {
          parser: Ds
        } = ss.p, {
          data: Ks
        } = Ds;
        for (let ls = 0; ls < 2; ls++)
          for (let ss = Ds.stateSlot(ws, ls ? 2 : 1);; ss += 3) {
            if (65535 == Ks[ss]) {
              if (1 != Ks[ss + 1]) {
                0 == Ts && 2 == Ks[ss + 1] && (Ts = this.putAction(ds(Ks, ss + 2), Qs, fs, Ts));
                break
              }
              ss = ds(Ks, ss + 2)
            }
            Ks[ss] == Qs && (Ts = this.putAction(ds(Ks, ss + 1), Qs, fs, Ts))
          }
        return Ts
      }
    }
    class Cs {
      constructor(ss, Qs, fs, Ts) {
        this.parser = ss, this.input = Qs, this.DM = Ts, this.recovering = 0, this.nextStackID = 9812, this.minStackPos = 0, this.reused = [], this.stoppedAt = null, this.lastBigReductionStart = -1, this.lastBigReductionSize = 0, this.bigReductionCount = 0, this.stream = new Hs(Qs, Ts), this.tokens = new Gs(ss, this.stream), this.topTerm = ss.top[1];
        let {
          from: Ds
        } = Ts[0];
        this.stacks = [ws.start(this, ss.top[0], Ds)], this.fragments = fs.length && this.stream.end - Ds > 4 * ss.bufferLength ? new cs(fs, ss.nodeSet) : null
      }
      get parsedPos() {
        return this.minStackPos
      }
      advance() {
        let ss, Qs, fs = this.stacks,
          Ts = this.minStackPos,
          ws = this.stacks = [];
        if (this.bigReductionCount > 300 && 1 == fs.length) {
          let [ss] = fs;
          for (; ss.forceReduce() && ss.stack.length && ss.stack[ss.stack.length - 2] >= this.lastBigReductionStart;);
          this.bigReductionCount = this.lastBigReductionSize = 0
        }
        for (let Ds = 0; Ds < fs.length; Ds++) {
          let Ks = fs[Ds];
          for (;;) {
            if (this.tokens.mainToken = null, Ks.pos > Ts) ws.push(Ks);
            else {
              if (this.advanceStack(Ks, ws, fs)) continue;
              {
                ss || (ss = [], Qs = []), ss.push(Ks);
                let fs = this.tokens.getMainToken(Ks);
                Qs.push(fs.value, fs.end)
              }
            }
            break
          }
        }
        if (!ws.length) {
          let Qs = ss && function(ss) {
            let Qs = null;
            for (let fs of ss) {
              let ss = fs.p.stoppedAt;
              (fs.pos == fs.p.stream.end || null != ss && fs.pos > ss) && fs.p.parser.stateFlag(fs.state, 2) && (!Qs || Qs.score < fs.score) && (Qs = fs)
            }
            return Qs
          }(ss);
          if (Qs) return es && console.log("Finish with " + this.stackID(Qs)), this.stackToTree(Qs);
          if (this.parser.strict) throw es && ss && console.log("Stuck with token " + (this.tokens.mainToken ? this.parser.getName(this.tokens.mainToken.value) : "none")), new SyntaxError("No parse at " + Ts);
          this.recovering || (this.recovering = 5)
        }
        if (this.recovering && ss) {
          let fs = null != this.stoppedAt && ss[0].pos > this.stoppedAt ? ss[0] : this.runRecovery(ss, Qs, ws);
          if (fs) return es && console.log("Force-finish " + this.stackID(fs)), this.stackToTree(fs.forceAll())
        }
        if (this.recovering) {
          let ss = 1 == this.recovering ? 1 : 3 * this.recovering;
          if (ws.length > ss)
            for (ws.sort(((ss, Qs) => Qs.score - ss.score)); ws.length > ss;) ws.pop();
          ws.some((ss => ss.reducePos > Ts)) && this.recovering--
        } else if (ws.length > 1) {
          ss: for (let ss = 0; ss < ws.length - 1; ss++) {
            let Qs = ws[ss];
            for (let fs = ss + 1; fs < ws.length; fs++) {
              let Ts = ws[fs];
              if (Qs.sameState(Ts) || Qs.buffer.length > 500 && Ts.buffer.length > 500) {
                if (!((Qs.score - Ts.score || Qs.buffer.length - Ts.buffer.length) > 0)) {
                  ws.splice(ss--, 1);
                  continue ss
                }
                ws.splice(fs--, 1)
              }
            }
          }
          ws.length > 12 && (ws.sort(((ss, Qs) => Qs.score - ss.score)), ws.splice(12, ws.length - 12))
        }
        this.minStackPos = ws[0].pos;
        for (let Ds = 1; Ds < ws.length; Ds++) ws[Ds].pos < this.minStackPos && (this.minStackPos = ws[Ds].pos);
        return null
      }
      stopAt(ss) {
        if (null != this.stoppedAt && this.stoppedAt < ss) throw new RangeError("Can't move stoppedAt forward");
        this.stoppedAt = ss
      }
      advanceStack(ss, Qs, fs) {
        let ws = ss.pos,
          {
            parser: Ds
          } = this,
          Ks = es ? this.stackID(ss) + " -> " : "";
        if (null != this.stoppedAt && ws > this.stoppedAt) return ss.forceReduce() ? ss : null;
        if (this.fragments) {
          let Qs = ss.curContext && ss.curContext.tracker.strict,
            fs = Qs ? ss.curContext.hash : 0;
          for (let ls = this.fragments.nodeAt(ws); ls;) {
            let ws = this.parser.nodeSet.types[ls.type.id] == ls.type ? Ds.getGoto(ss.state, ls.type.id) : -1;
            if (ws > -1 && ls.length && (!Qs || (ls.prop(Ts.j.contextHash) || 0) == fs)) return ss.useNode(ls, ws), es && console.log(Ks + this.stackID(ss) + ` (via reuse of ${Ds.getName(ls.type.id)})`), !0;
            if (!(ls instanceof Ts.x) || 0 == ls.children.length || ls.positions[0] > 0) break;
            let Fs = ls.children[0];
            if (!(Fs instanceof Ts.x && 0 == ls.positions[0])) break;
            ls = Fs
          }
        }
        let ls = Ds.stateSlot(ss.state, 4);
        if (ls > 0) return ss.reduce(ls), es && console.log(Ks + this.stackID(ss) + ` (via always-reduce ${Ds.getName(65535&ls)})`), !0;
        if (ss.stack.length >= 8400)
          for (; ss.stack.length > 6e3 && ss.forceReduce(););
        let Fs = this.tokens.getActions(ss);
        for (let Ts = 0; Ts < Fs.length;) {
          let ls = Fs[Ts++],
            vs = Fs[Ts++],
            Us = Fs[Ts++],
            Hs = Ts == Fs.length || !fs,
            as = Hs ? ss : ss.split(),
            Bs = this.tokens.mainToken;
          if (as.apply(ls, vs, Bs ? Bs.start : as.pos, Us), es && console.log(Ks + this.stackID(as) + ` (via ${0==(65536&ls)?"shift":`reduce of ${Ds.getName(65535&ls)}`} for ${Ds.getName(vs)} @ ${ws}${as==ss?"":", split"})`), Hs) return !0;
          as.pos > ws ? Qs.push(as) : fs.push(as)
        }
        return !1
      }
      advanceFully(ss, Qs) {
        let fs = ss.pos;
        for (;;) {
          if (!this.advanceStack(ss, null, null)) return !1;
          if (ss.pos > fs) return ks(ss, Qs), !0
        }
      }
      runRecovery(ss, Qs, fs) {
        let Ts = null,
          ws = !1;
        for (let Ds = 0; Ds < ss.length; Ds++) {
          let Ks = ss[Ds],
            ls = Qs[Ds << 1],
            Fs = Qs[1 + (Ds << 1)],
            vs = es ? this.stackID(Ks) + " -> " : "";
          if (Ks.deadEnd) {
            if (ws) continue;
            if (ws = !0, Ks.restart(), es && console.log(vs + this.stackID(Ks) + " (restarted)"), this.advanceFully(Ks, fs)) continue
          }
          let Us = Ks.split(),
            Hs = vs;
          for (let ss = 0; ss < 10 && Us.forceReduce(); ss++) {
            if (es && console.log(Hs + this.stackID(Us) + " (via force-reduce)"), this.advanceFully(Us, fs)) break;
            es && (Hs = this.stackID(Us) + " -> ")
          }
          for (let ss of Ks.recoverByInsert(ls)) es && console.log(vs + this.stackID(ss) + " (via recover-insert)"), this.advanceFully(ss, fs);
          this.stream.end > Ks.pos ? (Fs == Ks.pos && (Fs++, ls = 0), Ks.recoverByDelete(ls, Fs), es && console.log(vs + this.stackID(Ks) + ` (via recover-delete ${this.parser.getName(ls)})`), ks(Ks, fs)) : (!Ts || Ts.score < Us.score) && (Ts = Us)
        }
        return Ts
      }
      stackToTree(ss) {
        return ss.close(), Ts.x.build({
          buffer: ls.create(ss),
          nodeSet: this.parser.nodeSet,
          topID: this.topTerm,
          maxBufferLength: this.parser.bufferLength,
          reused: this.reused,
          start: this.DM[0].from,
          length: ss.pos - this.DM[0].from,
          minRepeatType: this.parser.minRepeatTerm
        })
      }
      stackID(ss) {
        let Qs = (ns || (ns = new WeakMap)).get(ss);
        return Qs || ns.set(ss, Qs = String.fromCodePoint(this.nextStackID++)), Qs + ss
      }
    }

    function ks(ss, Qs) {
      for (let fs = 0; fs < Qs.length; fs++) {
        let Ts = Qs[fs];
        if (Ts.pos == ss.pos && Ts.sameState(ss)) return void(Qs[fs].score < ss.score && (Qs[fs] = ss))
      }
      Qs.push(ss)
    }
    class hs {
      constructor(ss, Qs, fs) {
        this.source = ss, this.flags = Qs, this.disabled = fs
      }
      allows(ss) {
        return !this.disabled || 0 == this.disabled[ss]
      }
    }
    const Zs = ss => ss;
    class Ls extends Ts.r {
      constructor(ss) {
        if (super(), this.wrappers = [], 14 != ss.version) throw new RangeError(`Parser version (${ss.version}) doesn't match runtime version (14)`);
        let Qs = ss.nodeNames.split(" ");
        this.minRepeatTerm = Qs.length;
        for (let Ts = 0; Ts < ss.repeatNodeCount; Ts++) Qs.push("");
        let fs = Object.keys(ss.topRules).map((Qs => ss.topRules[Qs][1])),
          ws = [];
        for (let Ts = 0; Ts < Qs.length; Ts++) ws.push([]);

        function Ds(ss, Qs, fs) {
          ws[ss].push([Qs, Qs.deserialize(String(fs))])
        }
        if (ss.nodeProps)
          for (let ls of ss.nodeProps) {
            let ss = ls[0];
            "string" == typeof ss && (ss = Ts.j[ss]);
            for (let Qs = 1; Qs < ls.length;) {
              let fs = ls[Qs++];
              if (fs >= 0) Ds(fs, ss, ls[Qs++]);
              else {
                let Ts = ls[Qs + -fs];
                for (let ws = -fs; ws > 0; ws--) Ds(ls[Qs++], ss, Ts);
                Qs++
              }
            }
          }
        this.nodeSet = new Ts.l(Qs.map(((Qs, Ds) => Ts.m.define({
          name: Ds >= this.minRepeatTerm ? void 0 : Qs,
          id: Ds,
          props: ws[Ds],
          top: fs.indexOf(Ds) > -1,
          error: 0 == Ds,
          skipped: ss.skippedNodes && ss.skippedNodes.indexOf(Ds) > -1
        })))), ss.propSources && (this.nodeSet = this.nodeSet.extend(...ss.propSources)), this.strict = !1, this.bufferLength = Ts.e;
        let Ks = Fs(ss.tokenData);
        this.context = ss.context, this.specializerSpecs = ss.specialized || [], this.specialized = new Uint16Array(this.specializerSpecs.length);
        for (let Ts = 0; Ts < this.specializerSpecs.length; Ts++) this.specialized[Ts] = this.specializerSpecs[Ts].term;
        this.specializers = this.specializerSpecs.map(ts), this.states = Fs(ss.states, Uint32Array), this.data = Fs(ss.stateData), this.goto = Fs(ss.goto), this.maxTerm = ss.maxTerm, this.tokenizers = ss.tokenizers.map((ss => "number" == typeof ss ? new as(Ks, ss) : ss)), this.topRules = ss.topRules, this.dialects = ss.dialects || {}, this.dynamicPrecedences = ss.dynamicPrecedences || null, this.tokenPrecTable = ss.tokenPrec, this.termNames = ss.termNames || null, this.maxNode = this.nodeSet.types.length - 1, this.dialect = this.parseDialect(), this.top = this.topRules[Object.keys(this.topRules)[0]]
      }
      createParse(ss, Qs, fs) {
        let Ts = new Cs(this, ss, Qs, fs);
        for (let ws of this.wrappers) Ts = ws(Ts, ss, Qs, fs);
        return Ts
      }
      getGoto(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Ts = this.goto;
        if (Qs >= Ts[0]) return -1;
        for (let ws = Ts[Qs + 1];;) {
          let Qs = Ts[ws++],
            Ds = 1 & Qs,
            Ks = Ts[ws++];
          if (Ds && fs) return Ks;
          for (let fs = ws + (Qs >> 1); ws < fs; ws++)
            if (Ts[ws] == ss) return Ks;
          if (Ds) return -1
        }
      }
      hasAction(ss, Qs) {
        let fs = this.data;
        for (let Ts = 0; Ts < 2; Ts++)
          for (let ws, Ds = this.stateSlot(ss, Ts ? 2 : 1);; Ds += 3) {
            if (65535 == (ws = fs[Ds])) {
              if (1 != fs[Ds + 1]) {
                if (2 == fs[Ds + 1]) return ds(fs, Ds + 2);
                break
              }
              ws = fs[Ds = ds(fs, Ds + 2)]
            }
            if (ws == Qs || 0 == ws) return ds(fs, Ds + 1)
          }
        return 0
      }
      stateSlot(ss, Qs) {
        return this.states[6 * ss + Qs]
      }
      stateFlag(ss, Qs) {
        return (this.stateSlot(ss, 0) & Qs) > 0
      }
      validAction(ss, Qs) {
        return !!this.allActions(ss, (ss => ss == Qs || null))
      }
      allActions(ss, Qs) {
        let fs = this.stateSlot(ss, 4),
          Ts = fs ? Qs(fs) : void 0;
        for (let ws = this.stateSlot(ss, 1); null == Ts; ws += 3) {
          if (65535 == this.data[ws]) {
            if (1 != this.data[ws + 1]) break;
            ws = ds(this.data, ws + 2)
          }
          Ts = Qs(ds(this.data, ws + 1))
        }
        return Ts
      }
      nextStates(ss) {
        let Qs = [];
        for (let fs = this.stateSlot(ss, 1);; fs += 3) {
          if (65535 == this.data[fs]) {
            if (1 != this.data[fs + 1]) break;
            fs = ds(this.data, fs + 2)
          }
          if (0 == (1 & this.data[fs + 2])) {
            let ss = this.data[fs + 1];
            Qs.some(((Qs, fs) => 1 & fs && Qs == ss)) || Qs.push(this.data[fs], ss)
          }
        }
        return Qs
      }
      configure(ss) {
        let Qs = Object.assign(Object.create(Ls.prototype), this);
        if (ss.props && (Qs.nodeSet = this.nodeSet.extend(...ss.props)), ss.top) {
          let fs = this.topRules[ss.top];
          if (!fs) throw new RangeError(`Invalid top rule name ${ss.top}`);
          Qs.top = fs
        }
        return ss.tokenizers && (Qs.tokenizers = this.tokenizers.map((Qs => {
          let fs = ss.tokenizers.find((ss => ss.from == Qs));
          return fs ? fs.to : Qs
        }))), ss.specializers && (Qs.specializers = this.specializers.slice(), Qs.specializerSpecs = this.specializerSpecs.map(((fs, Ts) => {
          let ws = ss.specializers.find((ss => ss.from == fs.external));
          if (!ws) return fs;
          let Ds = Object.assign(Object.assign({}, fs), {
            external: ws.to
          });
          return Qs.specializers[Ts] = ts(Ds), Ds
        }))), ss.contextTracker && (Qs.context = ss.contextTracker), ss.dialect && (Qs.dialect = this.parseDialect(ss.dialect)), null != ss.strict && (Qs.strict = ss.strict), ss.wrap && (Qs.wrappers = Qs.wrappers.concat(ss.wrap)), null != ss.bufferLength && (Qs.bufferLength = ss.bufferLength), Qs
      }
      hasWrappers() {
        return this.wrappers.length > 0
      }
      getName(ss) {
        return this.termNames ? this.termNames[ss] : String(ss <= this.maxNode && this.nodeSet.types[ss].name || ss)
      }
      get eofTerm() {
        return this.maxNode + 1
      }
      get topNode() {
        return this.nodeSet.types[this.top[1]]
      }
      dynamicPrecedence(ss) {
        let Qs = this.dynamicPrecedences;
        return null == Qs ? 0 : Qs[ss] || 0
      }
      parseDialect(ss) {
        let Qs = Object.keys(this.dialects),
          fs = Qs.map((() => !1));
        if (ss)
          for (let ws of ss.split(" ")) {
            let ss = Qs.indexOf(ws);
            ss >= 0 && (fs[ss] = !0)
          }
        let Ts = null;
        for (let ws = 0; ws < Qs.length; ws++)
          if (!fs[ws])
            for (let ss, fs = this.dialects[Qs[ws]]; 65535 != (ss = this.data[fs++]);)(Ts || (Ts = new Uint8Array(this.maxTerm + 1)))[ss] = 1;
        return new hs(ss, fs, Ts)
      }
      static deserialize(ss) {
        return new Ls(ss)
      }
    }

    function ds(ss, Qs) {
      return ss[Qs] | ss[Qs + 1] << 16
    }

    function ts(ss) {
      if (ss.external) {
        let Qs = ss.extend ? 1 : 0;
        return (fs, Ts) => ss.external(fs, Ts) << 1 | Qs
      }
      return ss.get
    }
    var rs = fs(54184);
    const us = [9, 10, 11, 12, 13, 32, 133, 160, 5760, 8192, 8193, 8194, 8195, 8196, 8197, 8198, 8199, 8200, 8201, 8202, 8232, 8233, 8239, 8287, 12288],
      Is = new class {
        constructor(ss) {
          this.start = ss.start, this.shift = ss.shift || Zs, this.reduce = ss.reduce || Zs, this.reuse = ss.reuse || Zs, this.hash = ss.hash || (() => 0), this.strict = !1 !== ss.strict
        }
      }({
        start: !1,
        shift: (ss, Qs) => 5 == Qs || 6 == Qs || 320 == Qs ? ss : 321 == Qs,
        strict: !1
      }),
      ps = new Os(((ss, Qs) => {
        let {
          next: fs
        } = ss;
        (125 == fs || -1 == fs || Qs.context) && ss.acceptToken(318)
      }), {
        contextual: !0,
        fallback: !0
      }),
      xs = new Os(((ss, Qs) => {
        let fs, {
          next: Ts
        } = ss;
        us.indexOf(Ts) > -1 || (47 != Ts || 47 != (fs = ss.peek(1)) && 42 != fs) && (125 == Ts || 59 == Ts || -1 == Ts || Qs.context || ss.acceptToken(316))
      }), {
        contextual: !0
      }),
      qs = new Os(((ss, Qs) => {
        91 != ss.next || Qs.context || ss.acceptToken(317)
      }), {
        contextual: !0
      }),
      ms = new Os(((ss, Qs) => {
        let {
          next: fs
        } = ss;
        if (43 == fs || 45 == fs) {
          if (ss.advance(), fs == ss.next) {
            ss.advance();
            let fs = !Qs.context && Qs.canShift(1);
            ss.acceptToken(fs ? 1 : 2)
          }
        } else 63 == fs && 46 == ss.peek(1) && (ss.advance(), ss.advance(), (ss.next < 48 || ss.next > 57) && ss.acceptToken(3))
      }), {
        contextual: !0
      });

    function is(ss, Qs) {
      return ss >= 65 && ss <= 90 || ss >= 97 && ss <= 122 || 95 == ss || ss >= 192 || !Qs && ss >= 48 && ss <= 57
    }
    const Vs = new Os(((ss, Qs) => {
        if (60 != ss.next || !Qs.dialectEnabled(0)) return;
        if (ss.advance(), 47 == ss.next) return;
        let fs = 0;
        for (; us.indexOf(ss.next) > -1;) ss.advance(), fs++;
        if (is(ss.next, !0)) {
          for (ss.advance(), fs++; is(ss.next, !1);) ss.advance(), fs++;
          for (; us.indexOf(ss.next) > -1;) ss.advance(), fs++;
          if (44 == ss.next) return;
          for (let Qs = 0;; Qs++) {
            if (7 == Qs) {
              if (!is(ss.next, !0)) return;
              break
            }
            if (ss.next != "extends".charCodeAt(Qs)) break;
            ss.advance(), fs++
          }
        }
        ss.acceptToken(4, -fs)
      })),
      Es = (0, rs.f)({
        "get set async static": rs.k.modifier,
        "for while do if else switch try catch finally return throw break continue default case defer": rs.k.controlKeyword,
        "in of await yield void typeof delete instanceof as satisfies": rs.k.operatorKeyword,
        "let var const using function class extends": rs.k.definitionKeyword,
        "import export from": rs.k.moduleKeyword,
        "with debugger new": rs.k.keyword,
        TemplateString: rs.k.special(rs.k.string),
        super: rs.k.atom,
        BooleanLiteral: rs.k.bool,
        this: rs.k.self,
        null: rs.k.null,
        Star: rs.k.modifier,
        VariableName: rs.k.variableName,
        "CallExpression/VariableName TaggedTemplateExpression/VariableName": rs.k.function(rs.k.variableName),
        VariableDefinition: rs.k.definition(rs.k.variableName),
        Label: rs.k.labelName,
        PropertyName: rs.k.propertyName,
        PrivatePropertyName: rs.k.special(rs.k.propertyName),
        "CallExpression/MemberExpression/PropertyName": rs.k.function(rs.k.propertyName),
        "FunctionDeclaration/VariableDefinition": rs.k.function(rs.k.definition(rs.k.variableName)),
        "ClassDeclaration/VariableDefinition": rs.k.definition(rs.k.className),
        "NewExpression/VariableName": rs.k.className,
        PropertyDefinition: rs.k.definition(rs.k.propertyName),
        PrivatePropertyDefinition: rs.k.definition(rs.k.special(rs.k.propertyName)),
        UpdateOp: rs.k.updateOperator,
        "LineComment Hashbang": rs.k.lineComment,
        BlockComment: rs.k.blockComment,
        Number: rs.k.number,
        String: rs.k.string,
        Escape: rs.k.escape,
        ArithOp: rs.k.arithmeticOperator,
        LogicOp: rs.k.logicOperator,
        BitOp: rs.k.bitwiseOperator,
        CompareOp: rs.k.compareOperator,
        RegExp: rs.k.regexp,
        Equals: rs.k.definitionOperator,
        Arrow: rs.k.function(rs.k.punctuation),
        ": Spread": rs.k.punctuation,
        "( )": rs.k.paren,
        "[ ]": rs.k.squareBracket,
        "{ }": rs.k.brace,
        "InterpolationStart InterpolationEnd": rs.k.special(rs.k.brace),
        ".": rs.k.derefOperator,
        ", ;": rs.k.separator,
        "@": rs.k.meta,
        TypeName: rs.k.typeName,
        TypeDefinition: rs.k.definition(rs.k.typeName),
        "type enum interface implements namespace module declare": rs.k.definitionKeyword,
        "abstract global Privacy readonly override": rs.k.modifier,
        "is keyof unique infer asserts": rs.k.operatorKeyword,
        JSXAttributeValue: rs.k.attributeValue,
        JSXText: rs.k.content,
        "JSXStartTag JSXStartCloseTag JSXSelfCloseEndTag JSXEndTag": rs.k.angleBracket,
        "JSXIdentifier JSXNameSpacedName": rs.k.tagName,
        "JSXAttribute/JSXIdentifier JSXAttribute/JSXNameSpacedName": rs.k.attributeName,
        "JSXBuiltin/JSXIdentifier": rs.k.standard(rs.k.tagName)
      }),
      zs = {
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
      Ys = {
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
      gs = {
        __proto__: null,
        "<": 193
      },
      bs = Ls.deserialize({
        version: 14,
        states: "$F|Q%TQlOOO%[QlOOO'_QpOOP(lO`OOO*zQ!0MxO'#CiO+RO#tO'#CjO+aO&jO'#CjO+oO#@ItO'#DaO.QQlO'#DgO.bQlO'#DrO%[QlO'#DzO0fQlO'#ESOOQ!0Lf'#E['#E[O1PQ`O'#EXOOQO'#Ep'#EpOOQO'#Il'#IlO1XQ`O'#GsO1dQ`O'#EoO1iQ`O'#EoO3hQ!0MxO'#JrO6[Q!0MxO'#JsO6uQ`O'#F]O6zQ,UO'#FtOOQ!0Lf'#Ff'#FfO7VO7dO'#FfO9XQMhO'#F|O9`Q`O'#F{OOQ!0Lf'#Js'#JsOOQ!0Lb'#Jr'#JrO9eQ`O'#GwOOQ['#K_'#K_O9pQ`O'#IYO9uQ!0LrO'#IZOOQ['#J`'#J`OOQ['#I_'#I_Q`QlOOQ`QlOOO9}Q!L^O'#DvO:UQlO'#EOO:]QlO'#EQO9kQ`O'#GsO:dQMhO'#CoO:rQ`O'#EnO:}Q`O'#EyO;hQMhO'#FeO;xQ`O'#GsOOQO'#K`'#K`O;}Q`O'#K`O<]Q`O'#G{O<]Q`O'#G|O<]Q`O'#HOO9kQ`O'#HRO=SQ`O'#HUO>kQ`O'#CeO>{Q`O'#HcO?TQ`O'#HiO?TQ`O'#HkO`QlO'#HmO?TQ`O'#HoO?TQ`O'#HrO?YQ`O'#HxO?_Q!0LsO'#IOO%[QlO'#IQO?jQ!0LsO'#ISO?uQ!0LsO'#IUO9uQ!0LrO'#IWO@QQ!0MxO'#CiOASQpO'#DlQOQ`OOO%[QlO'#EQOAjQ`O'#ETO:dQMhO'#EnOAuQ`O'#EnOBQQ!bO'#FeOOQ['#Cg'#CgOOQ!0Lb'#Dq'#DqOOQ!0Lb'#Jv'#JvO%[QlO'#JvOOQO'#Jy'#JyOOQO'#Ih'#IhOCQQpO'#EgOOQ!0Lb'#Ef'#EfOOQ!0Lb'#J}'#J}OC|Q!0MSO'#EgODWQpO'#EWOOQO'#Jx'#JxODlQpO'#JyOEyQpO'#EWODWQpO'#EgPFWO&2DjO'#CbPOOO)CD})CD}OOOO'#I`'#I`OFcO#tO,59UOOQ!0Lh,59U,59UOOOO'#Ia'#IaOFqO&jO,59UOGPQ!L^O'#DcOOOO'#Ic'#IcOGWO#@ItO,59{OOQ!0Lf,59{,59{OGfQlO'#IdOGyQ`O'#JtOIxQ!fO'#JtO+}QlO'#JtOJPQ`O,5:ROJgQ`O'#EpOJtQ`O'#KTOKPQ`O'#KSOKPQ`O'#KSOKXQ`O,5;^OK^Q`O'#KROOQ!0Ln,5:^,5:^OKeQlO,5:^OMcQ!0MxO,5:fONSQ`O,5:nONmQ!0LrO'#KQONtQ`O'#KPO9eQ`O'#KPO! YQ`O'#KPO! bQ`O,5;]O! gQ`O'#KPO!#lQ!fO'#JsOOQ!0Lh'#Ci'#CiO%[QlO'#ESO!$[Q!fO,5:sOOQS'#Jz'#JzOOQO-E<j-E<jO9kQ`O,5=_O!$rQ`O,5=_O!$wQlO,5;ZO!&zQMhO'#EkO!(eQ`O,5;ZO!(jQlO'#DyO!(tQpO,5;dO!(|QpO,5;dO%[QlO,5;dOOQ['#FT'#FTOOQ['#FV'#FVO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eOOQ['#FZ'#FZO!)[QlO,5;tOOQ!0Lf,5;y,5;yOOQ!0Lf,5;z,5;zOOQ!0Lf,5;|,5;|O%[QlO'#IpO!+_Q!0LrO,5<iO%[QlO,5;eO!&zQMhO,5;eO!+|QMhO,5;eO!-nQMhO'#E^O%[QlO,5;wOOQ!0Lf,5;{,5;{O!-uQ,UO'#FjO!.rQ,UO'#KXO!.^Q,UO'#KXO!.yQ,UO'#KXOOQO'#KX'#KXO!/_Q,UO,5<SOOOW,5<`,5<`O!/pQlO'#FvOOOW'#Io'#IoO7VO7dO,5<QO!/wQ,UO'#FxOOQ!0Lf,5<Q,5<QO!0hQ$IUO'#CyOOQ!0Lh'#C}'#C}O!0{O#@ItO'#DRO!1iQMjO,5<eO!1pQ`O,5<hO!3YQ(CWO'#GXO!3jQ`O'#GYO!3oQ`O'#GYO!5_Q(CWO'#G^O!6dQpO'#GbOOQO'#Gn'#GnO!,TQMhO'#GmOOQO'#Gp'#GpO!,TQMhO'#GoO!7VQ$IUO'#JlOOQ!0Lh'#Jl'#JlO!7aQ`O'#JkO!7oQ`O'#JjO!7wQ`O'#CuOOQ!0Lh'#C{'#C{O!8YQ`O'#C}OOQ!0Lh'#DV'#DVOOQ!0Lh'#DX'#DXO!8_Q`O,5<eO1SQ`O'#DZO!,TQMhO'#GPO!,TQMhO'#GRO!8gQ`O'#GTO!8lQ`O'#GUO!3oQ`O'#G[O!,TQMhO'#GaO<]Q`O'#JkO!8qQ`O'#EqO!9`Q`O,5<gOOQ!0Lb'#Cr'#CrO!9hQ`O'#ErO!:bQpO'#EsOOQ!0Lb'#KR'#KRO!:iQ!0LrO'#KaO9uQ!0LrO,5=cO`QlO,5>tOOQ['#Jh'#JhOOQ[,5>u,5>uOOQ[-E<]-E<]O!<hQ!0MxO,5:bO!:]QpO,5:`O!?RQ!0MxO,5:jO%[QlO,5:jO!AiQ!0MxO,5:lOOQO,5@z,5@zO!BYQMhO,5=_O!BhQ!0LrO'#JiO9`Q`O'#JiO!ByQ!0LrO,59ZO!CUQpO,59ZO!C^QMhO,59ZO:dQMhO,59ZO!CiQ`O,5;ZO!CqQ`O'#HbO!DVQ`O'#KdO%[QlO,5;}O!:]QpO,5<PO!D_Q`O,5=zO!DdQ`O,5=zO!DiQ`O,5=zO!DwQ`O,5=zO9uQ!0LrO,5=zO<]Q`O,5=jOOQO'#Cy'#CyO!EOQpO,5=gO!EWQMhO,5=hO!EcQ`O,5=jO!EhQ!bO,5=mO!EpQ`O'#K`O?YQ`O'#HWO9kQ`O'#HYO!EuQ`O'#HYO:dQMhO'#H[O!EzQ`O'#H[OOQ[,5=p,5=pO!FPQ`O'#H]O!FbQ`O'#CoO!FgQ`O,59PO!FqQ`O,59PO!HvQlO,59POOQ[,59P,59PO!IWQ!0LrO,59PO%[QlO,59PO!KcQlO'#HeOOQ['#Hf'#HfOOQ['#Hg'#HgO`QlO,5=}O!KyQ`O,5=}O`QlO,5>TO`QlO,5>VO!LOQ`O,5>XO`QlO,5>ZO!LTQ`O,5>^O!LYQlO,5>dOOQ[,5>j,5>jO%[QlO,5>jO9uQ!0LrO,5>lOOQ[,5>n,5>nO#!dQ`O,5>nOOQ[,5>p,5>pO#!dQ`O,5>pOOQ[,5>r,5>rO##QQpO'#D_O%[QlO'#JvO##sQpO'#JvO##}QpO'#DmO#$`QpO'#DmO#&qQlO'#DmO#&xQ`O'#JuO#'QQ`O,5:WO#'VQ`O'#EtO#'eQ`O'#KUO#'mQ`O,5;_O#'rQpO'#DmO#(PQpO'#EVOOQ!0Lf,5:o,5:oO%[QlO,5:oO#(WQ`O,5:oO?YQ`O,5;YO!CUQpO,5;YO!C^QMhO,5;YO:dQMhO,5;YO#(`Q`O,5@bO#(eQ07dO,5:sOOQO-E<f-E<fO#)kQ!0MSO,5;RODWQpO,5:rO#)uQpO,5:rODWQpO,5;RO!ByQ!0LrO,5:rOOQ!0Lb'#Ej'#EjOOQO,5;R,5;RO%[QlO,5;RO#*SQ!0LrO,5;RO#*_Q!0LrO,5;RO!CUQpO,5:rOOQO,5;X,5;XO#*mQ!0LrO,5;RPOOO'#I^'#I^P#+RO&2DjO,58|POOO,58|,58|OOOO-E<^-E<^OOQ!0Lh1G.p1G.pOOOO-E<_-E<_OOOO,59},59}O#+^Q!bO,59}OOOO-E<a-E<aOOQ!0Lf1G/g1G/gO#+cQ!fO,5?OO+}QlO,5?OOOQO,5?U,5?UO#+mQlO'#IdOOQO-E<b-E<bO#+zQ`O,5@`O#,SQ!fO,5@`O#,ZQ`O,5@nOOQ!0Lf1G/m1G/mO%[QlO,5@oO#,cQ`O'#IjOOQO-E<h-E<hO#,ZQ`O,5@nOOQ!0Lb1G0x1G0xOOQ!0Ln1G/x1G/xOOQ!0Ln1G0Y1G0YO%[QlO,5@lO#,wQ!0LrO,5@lO#-YQ!0LrO,5@lO#-aQ`O,5@kO9eQ`O,5@kO#-iQ`O,5@kO#-wQ`O'#ImO#-aQ`O,5@kOOQ!0Lb1G0w1G0wO!(tQpO,5:uO!)PQpO,5:uOOQS,5:w,5:wO#.iQdO,5:wO#.qQMhO1G2yO9kQ`O1G2yOOQ!0Lf1G0u1G0uO#/PQ!0MxO1G0uO#0UQ!0MvO,5;VOOQ!0Lh'#GW'#GWO#0rQ!0MzO'#JlO!$wQlO1G0uO#2}Q!fO'#JwO%[QlO'#JwO#3XQ`O,5:eOOQ!0Lh'#D_'#D_OOQ!0Lf1G1O1G1OO%[QlO1G1OOOQ!0Lf1G1f1G1fO#3^Q`O1G1OO#5rQ!0MxO1G1PO#5yQ!0MxO1G1PO#8aQ!0MxO1G1PO#8hQ!0MxO1G1PO#;OQ!0MxO1G1PO#=fQ!0MxO1G1PO#=mQ!0MxO1G1PO#=tQ!0MxO1G1PO#@[Q!0MxO1G1PO#@cQ!0MxO1G1PO#BpQ?MtO'#CiO#DkQ?MtO1G1`O#DrQ?MtO'#JsO#EVQ!0MxO,5?[OOQ!0Lb-E<n-E<nO#GdQ!0MxO1G1PO#HaQ!0MzO1G1POOQ!0Lf1G1P1G1PO#IdQMjO'#J|O#InQ`O,5:xO#IsQ!0MxO1G1cO#JgQ,UO,5<WO#JoQ,UO,5<XO#JwQ,UO'#FoO#K`Q`O'#FnOOQO'#KY'#KYOOQO'#In'#InO#KeQ,UO1G1nOOQ!0Lf1G1n1G1nOOOW1G1y1G1yO#KvQ?MtO'#JrO#LQQ`O,5<bO!)[QlO,5<bOOOW-E<m-E<mOOQ!0Lf1G1l1G1lO#LVQpO'#KXOOQ!0Lf,5<d,5<dO#L_QpO,5<dO#LdQMhO'#DTOOOO'#Ib'#IbO#LkO#@ItO,59mOOQ!0Lh,59m,59mO%[QlO1G2PO!8lQ`O'#IrO#LvQ`O,5<zOOQ!0Lh,5<w,5<wO!,TQMhO'#IuO#MdQMjO,5=XO!,TQMhO'#IwO#NVQMjO,5=ZO!&zQMhO,5=]OOQO1G2S1G2SO#NaQ!dO'#CrO#NtQ(CWO'#ErO$ |QpO'#GbO$!dQ!dO,5<sO$!kQ`O'#K[O9eQ`O'#K[O$!yQ`O,5<uO$#aQ!dO'#C{O!,TQMhO,5<tO$#kQ`O'#GZO$$PQ`O,5<tO$$UQ!dO'#GWO$$cQ!dO'#K]O$$mQ`O'#K]O!&zQMhO'#K]O$$rQ`O,5<xO$$wQlO'#JvO$%RQpO'#GcO#$`QpO'#GcO$%dQ`O'#GgO!3oQ`O'#GkO$%iQ!0LrO'#ItO$%tQpO,5<|OOQ!0Lp,5<|,5<|O$%{QpO'#GcO$&YQpO'#GdO$&kQpO'#GdO$&pQMjO,5=XO$'QQMjO,5=ZOOQ!0Lh,5=^,5=^O!,TQMhO,5@VO!,TQMhO,5@VO$'bQ`O'#IyO$'vQ`O,5@UO$(OQ`O,59aOOQ!0Lh,59i,59iO$(TQ`O,5@VO$)TQ$IYO,59uOOQ!0Lh'#Jp'#JpO$)vQMjO,5<kO$*iQMjO,5<mO@zQ`O,5<oOOQ!0Lh,5<p,5<pO$*sQ`O,5<vO$*xQMjO,5<{O$+YQ`O'#KPO!$wQlO1G2RO$+_Q`O1G2RO9eQ`O'#KSO9eQ`O'#EtO%[QlO'#EtO9eQ`O'#I{O$+dQ!0LrO,5@{OOQ[1G2}1G2}OOQ[1G4`1G4`OOQ!0Lf1G/|1G/|OOQ!0Lf1G/z1G/zO$-fQ!0MxO1G0UOOQ[1G2y1G2yO!&zQMhO1G2yO%[QlO1G2yO#.tQ`O1G2yO$/jQMhO'#EkOOQ!0Lb,5@T,5@TO$/wQ!0LrO,5@TOOQ[1G.u1G.uO!ByQ!0LrO1G.uO!CUQpO1G.uO!C^QMhO1G.uO$0YQ`O1G0uO$0_Q`O'#CiO$0jQ`O'#KeO$0rQ`O,5=|O$0wQ`O'#KeO$0|Q`O'#KeO$1[Q`O'#JRO$1jQ`O,5AOO$1rQ!fO1G1iOOQ!0Lf1G1k1G1kO9kQ`O1G3fO@zQ`O1G3fO$1yQ`O1G3fO$2OQ`O1G3fO!DiQ`O1G3fO9uQ!0LrO1G3fOOQ[1G3f1G3fO!EcQ`O1G3UO!&zQMhO1G3RO$2TQ`O1G3ROOQ[1G3S1G3SO!&zQMhO1G3SO$2YQ`O1G3SO$2bQpO'#HQOOQ[1G3U1G3UO!6_QpO'#I}O!EhQ!bO1G3XOOQ[1G3X1G3XOOQ[,5=r,5=rO$2jQMhO,5=tO9kQ`O,5=tO$%dQ`O,5=vO9`Q`O,5=vO!CUQpO,5=vO!C^QMhO,5=vO:dQMhO,5=vO$2xQ`O'#KcO$3TQ`O,5=wOOQ[1G.k1G.kO$3YQ!0LrO1G.kO@zQ`O1G.kO$3eQ`O1G.kO9uQ!0LrO1G.kO$5mQ!fO,5AQO$5zQ`O,5AQO9eQ`O,5AQO$6VQlO,5>PO$6^Q`O,5>POOQ[1G3i1G3iO`QlO1G3iOOQ[1G3o1G3oOOQ[1G3q1G3qO?TQ`O1G3sO$6cQlO1G3uO$:gQlO'#HtOOQ[1G3x1G3xO$:tQ`O'#HzO?YQ`O'#H|OOQ[1G4O1G4OO$:|QlO1G4OO9uQ!0LrO1G4UOOQ[1G4W1G4WOOQ!0Lb'#G_'#G_O9uQ!0LrO1G4YO9uQ!0LrO1G4[O$?TQ`O,5@bO!)[QlO,5;`O9eQ`O,5;`O?YQ`O,5:XO!)[QlO,5:XO!CUQpO,5:XO$?YQ?MtO,5:XOOQO,5;`,5;`O$?dQpO'#IeO$?zQ`O,5@aOOQ!0Lf1G/r1G/rO$@SQpO'#IkO$@^Q`O,5@pOOQ!0Lb1G0y1G0yO#$`QpO,5:XOOQO'#Ig'#IgO$@fQpO,5:qOOQ!0Ln,5:q,5:qO#(ZQ`O1G0ZOOQ!0Lf1G0Z1G0ZO%[QlO1G0ZOOQ!0Lf1G0t1G0tO?YQ`O1G0tO!CUQpO1G0tO!C^QMhO1G0tOOQ!0Lb1G5|1G5|O!ByQ!0LrO1G0^OOQO1G0m1G0mO%[QlO1G0mO$@mQ!0LrO1G0mO$@xQ!0LrO1G0mO!CUQpO1G0^ODWQpO1G0^O$AWQ!0LrO1G0mOOQO1G0^1G0^O$AlQ!0MxO1G0mPOOO-E<[-E<[POOO1G.h1G.hOOOO1G/i1G/iO$AvQ!bO,5<iO$BOQ!fO1G4jOOQO1G4p1G4pO%[QlO,5?OO$BYQ`O1G5zO$BbQ`O1G6YO$BjQ!fO1G6ZO9eQ`O,5?UO$BtQ!0MxO1G6WO%[QlO1G6WO$CUQ!0LrO1G6WO$CgQ`O1G6VO$CgQ`O1G6VO9eQ`O1G6VO$CoQ`O,5?XO9eQ`O,5?XOOQO,5?X,5?XO$DTQ`O,5?XO$+YQ`O,5?XOOQO-E<k-E<kOOQS1G0a1G0aOOQS1G0c1G0cO#.lQ`O1G0cOOQ[7+(e7+(eO!&zQMhO7+(eO%[QlO7+(eO$DcQ`O7+(eO$DnQMhO7+(eO$D|Q!0MzO,5=XO$GXQ!0MzO,5=ZO$IdQ!0MzO,5=XO$KuQ!0MzO,5=ZO$NWQ!0MzO,59uO%!]Q!0MzO,5<kO%$hQ!0MzO,5<mO%&sQ!0MzO,5<{OOQ!0Lf7+&a7+&aO%)UQ!0MxO7+&aO%)xQlO'#IfO%*VQ`O,5@cO%*_Q!fO,5@cOOQ!0Lf1G0P1G0PO%*iQ`O7+&jOOQ!0Lf7+&j7+&jO%*nQ?MtO,5:fO%[QlO7+&zO%*xQ?MtO,5:bO%+VQ?MtO,5:jO%+aQ?MtO,5:lO%+kQMhO'#IiO%+uQ`O,5@hOOQ!0Lh1G0d1G0dOOQO1G1r1G1rOOQO1G1s1G1sO%+}Q!jO,5<ZO!)[QlO,5<YOOQO-E<l-E<lOOQ!0Lf7+'Y7+'YOOOW7+'e7+'eOOOW1G1|1G1|O%,YQ`O1G1|OOQ!0Lf1G2O1G2OOOOO,59o,59oO%,_Q!dO,59oOOOO-E<`-E<`OOQ!0Lh1G/X1G/XO%,fQ!0MxO7+'kOOQ!0Lh,5?^,5?^O%-YQMhO1G2fP%-aQ`O'#IrPOQ!0Lh-E<p-E<pO%-}QMjO,5?aOOQ!0Lh-E<s-E<sO%.pQMjO,5?cOOQ!0Lh-E<u-E<uO%.zQ!dO1G2wO%/RQ!dO'#CrO%/iQMhO'#KSO$$wQlO'#JvOOQ!0Lh1G2_1G2_O%/sQ`O'#IqO%0[Q`O,5@vO%0[Q`O,5@vO%0dQ`O,5@vO%0oQ`O,5@vOOQO1G2a1G2aO%0}QMjO1G2`O$+YQ`O'#K[O!,TQMhO1G2`O%1_Q(CWO'#IsO%1lQ`O,5@wO!&zQMhO,5@wO%1tQ!dO,5@wOOQ!0Lh1G2d1G2dO%4UQ!fO'#CiO%4`Q`O,5=POOQ!0Lb,5<},5<}O%4hQpO,5<}OOQ!0Lb,5=O,5=OOCwQ`O,5<}O%4sQpO,5<}OOQ!0Lb,5=R,5=RO$+YQ`O,5=VOOQO,5?`,5?`OOQO-E<r-E<rOOQ!0Lp1G2h1G2hO#$`QpO,5<}O$$wQlO,5=PO%5RQ`O,5=OO%5^QpO,5=OO!,TQMhO'#IuO%6WQMjO1G2sO!,TQMhO'#IwO%6yQMjO1G2uO%7TQMjO1G5qO%7_QMjO1G5qOOQO,5?e,5?eOOQO-E<w-E<wOOQO1G.{1G.{O!,TQMhO1G5qO!,TQMhO1G5qO!:]QpO,59wO%[QlO,59wOOQ!0Lh,5<j,5<jO%7lQ`O1G2ZO!,TQMhO1G2bO%7qQ!0MxO7+'mOOQ!0Lf7+'m7+'mO!$wQlO7+'mO%8eQ`O,5;`OOQ!0Lb,5?g,5?gOOQ!0Lb-E<y-E<yO%8jQ!dO'#K^O#(ZQ`O7+(eO4UQ!fO7+(eO$DfQ`O7+(eO%8tQ!0MvO'#CiO%9XQ!0MvO,5=SO%9lQ`O,5=SO%9tQ`O,5=SOOQ!0Lb1G5o1G5oOOQ[7+$a7+$aO!ByQ!0LrO7+$aO!CUQpO7+$aO!$wQlO7+&aO%9yQ`O'#JQO%:bQ`O,5APOOQO1G3h1G3hO9kQ`O,5APO%:bQ`O,5APO%:jQ`O,5APOOQO,5?m,5?mOOQO-E=P-E=POOQ!0Lf7+'T7+'TO%:oQ`O7+)QO9uQ!0LrO7+)QO9kQ`O7+)QO@zQ`O7+)QO%:tQ`O7+)QOOQ[7+)Q7+)QOOQ[7+(p7+(pO%:yQ!0MvO7+(mO!&zQMhO7+(mO!E^Q`O7+(nOOQ[7+(n7+(nO!&zQMhO7+(nO%;TQ`O'#KbO%;`Q`O,5=lOOQO,5?i,5?iOOQO-E<{-E<{OOQ[7+(s7+(sO%<rQpO'#HZOOQ[1G3`1G3`O!&zQMhO1G3`O%[QlO1G3`O%<yQ`O1G3`O%=UQMhO1G3`O9uQ!0LrO1G3bO$%dQ`O1G3bO9`Q`O1G3bO!CUQpO1G3bO!C^QMhO1G3bO%=dQ`O'#JPO%=xQ`O,5@}O%>QQpO,5@}OOQ!0Lb1G3c1G3cOOQ[7+$V7+$VO@zQ`O7+$VO9uQ!0LrO7+$VO%>]Q`O7+$VO%[QlO1G6lO%[QlO1G6mO%>bQ!0LrO1G6lO%>lQlO1G3kO%>sQ`O1G3kO%>xQlO1G3kOOQ[7+)T7+)TO9uQ!0LrO7+)_O`QlO7+)aOOQ['#Kh'#KhOOQ['#JS'#JSO%?PQlO,5>`OOQ[,5>`,5>`O%[QlO'#HuO%?^Q`O'#HwOOQ[,5>f,5>fO9eQ`O,5>fOOQ[,5>h,5>hOOQ[7+)j7+)jOOQ[7+)p7+)pOOQ[7+)t7+)tOOQ[7+)v7+)vO%?cQpO1G5|O%?}Q?MtO1G0zO%@XQ`O1G0zOOQO1G/s1G/sO%@dQ?MtO1G/sO?YQ`O1G/sO!)[QlO'#DmOOQO,5?P,5?POOQO-E<c-E<cOOQO,5?V,5?VOOQO-E<i-E<iO!CUQpO1G/sOOQO-E<e-E<eOOQ!0Ln1G0]1G0]OOQ!0Lf7+%u7+%uO#(ZQ`O7+%uOOQ!0Lf7+&`7+&`O?YQ`O7+&`O!CUQpO7+&`OOQO7+%x7+%xO$AlQ!0MxO7+&XOOQO7+&X7+&XO%[QlO7+&XO%@nQ!0LrO7+&XO!ByQ!0LrO7+%xO!CUQpO7+%xO%@yQ!0LrO7+&XO%AXQ!0MxO7++rO%[QlO7++rO%AiQ`O7++qO%AiQ`O7++qOOQO1G4s1G4sO9eQ`O1G4sO%AqQ`O1G4sOOQS7+%}7+%}O#(ZQ`O<<LPO4UQ!fO<<LPO%BPQ`O<<LPOOQ[<<LP<<LPO!&zQMhO<<LPO%[QlO<<LPO%BXQ`O<<LPO%BdQ!0MzO,5?aO%DoQ!0MzO,5?cO%FzQ!0MzO1G2`O%I]Q!0MzO1G2sO%KhQ!0MzO1G2uO%MsQ!fO,5?QO%[QlO,5?QOOQO-E<d-E<dO%M}Q`O1G5}OOQ!0Lf<<JU<<JUO%NVQ?MtO1G0uO&!^Q?MtO1G1PO&!eQ?MtO1G1PO&$fQ?MtO1G1PO&$mQ?MtO1G1PO&&nQ?MtO1G1PO&(oQ?MtO1G1PO&(vQ?MtO1G1PO&(}Q?MtO1G1PO&+OQ?MtO1G1PO&+VQ?MtO1G1PO&+^Q!0MxO<<JfO&-UQ?MtO1G1PO&.RQ?MvO1G1PO&/UQ?MvO'#JlO&1[Q?MtO1G1cO&1iQ?MtO1G0UO&1sQMjO,5?TOOQO-E<g-E<gO!)[QlO'#FqOOQO'#KZ'#KZOOQO1G1u1G1uO&1}Q`O1G1tO&2SQ?MtO,5?[OOOW7+'h7+'hOOOO1G/Z1G/ZO&2^Q!dO1G4xOOQ!0Lh7+(Q7+(QP!&zQMhO,5?^O!,TQMhO7+(cO&2eQ`O,5?]O9eQ`O,5?]O$+YQ`O,5?]OOQO-E<o-E<oO&2sQ`O1G6bO&2sQ`O1G6bO&2{Q`O1G6bO&3WQMjO7+'zO&3hQ!dO,5?_O&3rQ`O,5?_O!&zQMhO,5?_OOQO-E<q-E<qO&3wQ!dO1G6cO&4RQ`O1G6cO&4ZQ`O1G2kO!&zQMhO1G2kOOQ!0Lb1G2i1G2iOOQ!0Lb1G2j1G2jO%4hQpO1G2iO!CUQpO1G2iOCwQ`O1G2iOOQ!0Lb1G2q1G2qO&4`QpO1G2iO&4nQ`O1G2kO$+YQ`O1G2jOCwQ`O1G2jO$$wQlO1G2kO&4vQ`O1G2jO&5jQMjO,5?aOOQ!0Lh-E<t-E<tO&6]QMjO,5?cOOQ!0Lh-E<v-E<vO!,TQMhO7++]O&6gQMjO7++]O&6qQMjO7++]OOQ!0Lh1G/c1G/cO&7OQ`O1G/cOOQ!0Lh7+'u7+'uO&7TQMjO7+'|O&7eQ!0MxO<<KXOOQ!0Lf<<KX<<KXO&8XQ`O1G0zO!&zQMhO'#IzO&8^Q`O,5@xO&:`Q!fO<<LPO!&zQMhO1G2nO&:gQ!0LrO1G2nOOQ[<<G{<<G{O!ByQ!0LrO<<G{O&:xQ!0MxO<<I{OOQ!0Lf<<I{<<I{OOQO,5?l,5?lO&;lQ`O,5?lO&;qQ`O,5?lOOQO-E=O-E=OO&<PQ`O1G6kO&<PQ`O1G6kO9kQ`O1G6kO@zQ`O<<LlOOQ[<<Ll<<LlO&<XQ`O<<LlO9uQ!0LrO<<LlO9kQ`O<<LlOOQ[<<LX<<LXO%:yQ!0MvO<<LXOOQ[<<LY<<LYO!E^Q`O<<LYO&<^QpO'#I|O&<iQ`O,5@|O!)[QlO,5@|OOQ[1G3W1G3WOOQO'#JO'#JOO9uQ!0LrO'#JOO&<qQpO,5=uOOQ[,5=u,5=uO&<xQpO'#EgO&=PQpO'#GeO&=UQ`O7+(zO&=ZQ`O7+(zOOQ[7+(z7+(zO!&zQMhO7+(zO%[QlO7+(zO&=cQ`O7+(zOOQ[7+(|7+(|O9uQ!0LrO7+(|O$%dQ`O7+(|O9`Q`O7+(|O!CUQpO7+(|O&=nQ`O,5?kOOQO-E<}-E<}OOQO'#H^'#H^O&=yQ`O1G6iO9uQ!0LrO<<GqOOQ[<<Gq<<GqO@zQ`O<<GqO&>RQ`O7+,WO&>WQ`O7+,XO%[QlO7+,WO%[QlO7+,XOOQ[7+)V7+)VO&>]Q`O7+)VO&>bQlO7+)VO&>iQ`O7+)VOOQ[<<Ly<<LyOOQ[<<L{<<L{OOQ[-E=Q-E=QOOQ[1G3z1G3zO&>nQ`O,5>aOOQ[,5>c,5>cO&>sQ`O1G4QO9eQ`O7+&fO!)[QlO7+&fOOQO7+%_7+%_O&>xQ?MtO1G6ZO?YQ`O7+%_OOQ!0Lf<<Ia<<IaOOQ!0Lf<<Iz<<IzO?YQ`O<<IzOOQO<<Is<<IsO$AlQ!0MxO<<IsO%[QlO<<IsOOQO<<Id<<IdO!ByQ!0LrO<<IdO&?SQ!0LrO<<IsO&?_Q!0MxO<= ^O&?oQ`O<= ]OOQO7+*_7+*_O9eQ`O7+*_OOQ[ANAkANAkO&?wQ!fOANAkO!&zQMhOANAkO#(ZQ`OANAkO4UQ!fOANAkO&@OQ`OANAkO%[QlOANAkO&@WQ!0MzO7+'zO&BiQ!0MzO,5?aO&DtQ!0MzO,5?cO&GPQ!0MzO7+'|O&IbQ!fO1G4lO&IlQ?MtO7+&aO&KpQ?MvO,5=XO&MwQ?MvO,5=ZO&NXQ?MvO,5=XO&NiQ?MvO,5=ZO&NyQ?MvO,59uO'#PQ?MvO,5<kO'%SQ?MvO,5<mO''hQ?MvO,5<{O')^Q?MtO7+'kO')kQ?MtO7+'mO')xQ`O,5<]OOQO7+'`7+'`OOQ!0Lh7+*d7+*dO')}QMjO<<K}OOQO1G4w1G4wO'*UQ`O1G4wO'*aQ`O1G4wO'*oQ`O7++|O'*oQ`O7++|O!&zQMhO1G4yO'*wQ!dO1G4yO'+RQ`O7++}O'+ZQ`O7+(VO'+fQ!dO7+(VOOQ!0Lb7+(T7+(TOOQ!0Lb7+(U7+(UO!CUQpO7+(TOCwQ`O7+(TO'+pQ`O7+(VO!&zQMhO7+(VO$+YQ`O7+(UO'+uQ`O7+(VOCwQ`O7+(UO'+}QMjO<<NwO!,TQMhO<<NwOOQ!0Lh7+$}7+$}O',XQ!dO,5?fOOQO-E<x-E<xO',cQ!0MvO7+(YO!&zQMhO7+(YOOQ[AN=gAN=gO9kQ`O1G5WOOQO1G5W1G5WO',sQ`O1G5WO',xQ`O7+,VO',xQ`O7+,VO9uQ!0LrOANBWO@zQ`OANBWOOQ[ANBWANBWO'-QQ`OANBWOOQ[ANAsANAsOOQ[ANAtANAtO'-VQ`O,5?hOOQO-E<z-E<zO'-bQ?MtO1G6hOOQO,5?j,5?jOOQO-E<|-E<|OOQ[1G3a1G3aO'-lQ`O,5=POOQ[<<Lf<<LfO!&zQMhO<<LfO&=UQ`O<<LfO'-qQ`O<<LfO%[QlO<<LfOOQ[<<Lh<<LhO9uQ!0LrO<<LhO$%dQ`O<<LhO9`Q`O<<LhO'-yQpO1G5VO'.UQ`O7+,TOOQ[AN=]AN=]O9uQ!0LrOAN=]OOQ[<= r<= rOOQ[<= s<= sO'.^Q`O<= rO'.cQ`O<= sOOQ[<<Lq<<LqO'.hQ`O<<LqO'.mQlO<<LqOOQ[1G3{1G3{O?YQ`O7+)lO'.tQ`O<<JQO'/PQ?MtO<<JQOOQO<<Hy<<HyOOQ!0LfAN?fAN?fOOQOAN?_AN?_O$AlQ!0MxOAN?_OOQOAN?OAN?OO%[QlOAN?_OOQO<<My<<MyOOQ[G27VG27VO!&zQMhOG27VO#(ZQ`OG27VO'/ZQ!fOG27VO4UQ!fOG27VO'/bQ`OG27VO'/jQ?MtO<<JfO'/wQ?MvO1G2`O'1mQ?MvO,5?aO'3pQ?MvO,5?cO'5sQ?MvO1G2sO'7vQ?MvO1G2uO'9yQ?MtO<<KXO':WQ?MtO<<I{OOQO1G1w1G1wO!,TQMhOANAiOOQO7+*c7+*cO':eQ`O7+*cO':pQ`O<= hO':xQ!dO7+*eOOQ!0Lb<<Kq<<KqO$+YQ`O<<KqOCwQ`O<<KqO';SQ`O<<KqO!&zQMhO<<KqOOQ!0Lb<<Ko<<KoO!CUQpO<<KoO';_Q!dO<<KqOOQ!0Lb<<Kp<<KpO';iQ`O<<KqO!&zQMhO<<KqO$+YQ`O<<KpO';nQMjOANDcO';xQ!0MvO<<KtOOQO7+*r7+*rO9kQ`O7+*rO'<YQ`O<= qOOQ[G27rG27rO9uQ!0LrOG27rO@zQ`OG27rO!)[QlO1G5SO'<bQ`O7+,SO'<jQ`O1G2kO&=UQ`OANBQOOQ[ANBQANBQO!&zQMhOANBQO'<oQ`OANBQOOQ[ANBSANBSO9uQ!0LrOANBSO$%dQ`OANBSOOQO'#H_'#H_OOQO7+*q7+*qOOQ[G22wG22wOOQ[ANE^ANE^OOQ[ANE_ANE_OOQ[ANB]ANB]O'<wQ`OANB]OOQ[<<MW<<MWO!)[QlOAN?lOOQOG24yG24yO$AlQ!0MxOG24yO#(ZQ`OLD,qOOQ[LD,qLD,qO!&zQMhOLD,qO'<|Q!fOLD,qO'=TQ?MvO7+'zO'>yQ?MvO,5?aO'@|Q?MvO,5?cO'CPQ?MvO7+'|O'DuQMjOG27TOOQO<<M}<<M}OOQ!0LbANA]ANA]O$+YQ`OANA]OCwQ`OANA]O'EVQ!dOANA]OOQ!0LbANAZANAZO'E^Q`OANA]O!&zQMhOANA]O'EiQ!dOANA]OOQ!0LbANA[ANA[OOQO<<N^<<N^OOQ[LD-^LD-^O9uQ!0LrOLD-^O'EsQ?MtO7+*nOOQO'#Gf'#GfOOQ[G27lG27lO&=UQ`OG27lO!&zQMhOG27lOOQ[G27nG27nO9uQ!0LrOG27nOOQ[G27wG27wO'E}Q?MtOG25WOOQOLD*eLD*eOOQ[!$(!]!$(!]O#(ZQ`O!$(!]O!&zQMhO!$(!]O'FXQ!0MzOG27TOOQ!0LbG26wG26wO$+YQ`OG26wO'HjQ`OG26wOCwQ`OG26wO'HuQ!dOG26wO!&zQMhOG26wOOQ[!$(!x!$(!xOOQ[LD-WLD-WO&=UQ`OLD-WOOQ[LD-YLD-YOOQ[!)9Ew!)9EwO#(ZQ`O!)9EwOOQ!0LbLD,cLD,cO$+YQ`OLD,cOCwQ`OLD,cO'H|Q`OLD,cO'IXQ!dOLD,cOOQ[!$(!r!$(!rOOQ[!.K;c!.K;cO'I`Q?MvOG27TOOQ!0Lb!$( }!$( }O$+YQ`O!$( }OCwQ`O!$( }O'KUQ`O!$( }OOQ!0Lb!)9Ei!)9EiO$+YQ`O!)9EiOCwQ`O!)9EiOOQ!0Lb!.K;T!.K;TO$+YQ`O!.K;TOOQ!0Lb!4/0o!4/0oO!)[QlO'#DzO1PQ`O'#EXO'KaQ!fO'#JrO'KhQ!L^O'#DvO'KoQlO'#EOO'KvQ!fO'#CiO'N^Q!fO'#CiO!)[QlO'#EQO'NnQlO,5;ZO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO'#IpO(!qQ`O,5<iO!)[QlO,5;eO(!yQMhO,5;eO($dQMhO,5;eO!)[QlO,5;wO!&zQMhO'#GmO(!yQMhO'#GmO!&zQMhO'#GoO(!yQMhO'#GoO1SQ`O'#DZO1SQ`O'#DZO!&zQMhO'#GPO(!yQMhO'#GPO!&zQMhO'#GRO(!yQMhO'#GRO!&zQMhO'#GaO(!yQMhO'#GaO!)[QlO,5:jO($kQpO'#D_O($uQpO'#JvO!)[QlO,5@oO'NnQlO1G0uO(%PQ?MtO'#CiO!)[QlO1G2PO!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO(%ZQ!dO'#CrO!&zQMhO,5<tO(!yQMhO,5<tO'NnQlO1G2RO!)[QlO7+&zO!&zQMhO1G2`O(!yQMhO1G2`O!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO!&zQMhO1G2bO(!yQMhO1G2bO'NnQlO7+'mO'NnQlO7+&aO!&zQMhOANAiO(!yQMhOANAiO(%nQ`O'#EoO(%sQ`O'#EoO(%{Q`O'#F]O(&QQ`O'#EyO(&VQ`O'#KTO(&bQ`O'#KRO(&mQ`O,5;ZO(&rQMjO,5<eO(&yQ`O'#GYO('OQ`O'#GYO('TQ`O,5<eO(']Q`O,5<gO('eQ`O,5;ZO('mQ?MtO1G1`O('tQ`O,5<tO('yQ`O,5<tO((OQ`O,5<vO((TQ`O,5<vO((YQ`O1G2RO((_Q`O1G0uO((dQMjO<<K}O((kQMjO<<K}O((rQMhO'#F|O9`Q`O'#F{OAuQ`O'#EnO!)[QlO,5;tO!3oQ`O'#GYO!3oQ`O'#GYO!3oQ`O'#G[O!3oQ`O'#G[O!,TQMhO7+(cO!,TQMhO7+(cO%.zQ!dO1G2wO%.zQ!dO1G2wO!&zQMhO,5=]O!&zQMhO,5=]",
        stateData: "()x~O'|OS'}OSTOS(ORQ~OPYOQYOSfOY!VOaqOdzOeyOl!POpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!uwO!xxO!|]O$W|O$niO%h}O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO&W!WO&^!XO&`!YO&b!ZO&d![O&g!]O&m!^O&s!_O&u!`O&w!aO&y!bO&{!cO(TSO(VTO(YUO(aVO(o[O~OWtO~P`OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa!wOs!nO!S!oO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!xO#W!pO#X!pO#[!zO#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O(O!{O~OP]XR]X[]Xa]Xj]Xr]X!Q]X!S]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X'z]X(a]X(r]X(y]X(z]X~O!g%RX~P(qO_!}O(V#PO(W!}O(X#PO~O_#QO(X#PO(Y#PO(Z#QO~Ox#SO!U#TO(b#TO(c#VO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T<ZO(VTO(YUO(aVO(o[O~O![#ZO!]#WO!Y(hP!Y(vP~P+}O!^#cO~P`OPYOQYOSfOd!jOe!iOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(VTO(YUO(aVO(o[O~Op#mO![#iO!|]O#i#lO#j#iO(T<[O!k(sP~P.iO!l#oO(T#nO~O!x#sO!|]O%h#tO~O#k#uO~O!g#vO#k#uO~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!]$_O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa(fX'z(fX'w(fX!k(fX!Y(fX!_(fX%i(fX!g(fX~P1qO#S$dO#`$eO$Q$eOP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX!_(gX%i(gX~Oa(gX'z(gX'w(gX!Y(gX!k(gXv(gX!g(gX~P4UO#`$eO~O$]$hO$_$gO$f$mO~OSfO!_$nO$i$oO$k$qO~Oh%VOj%dOk%dOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T$sO(VTO(YUO(a$uO(y$}O(z%POg(^P~Ol%[O~P7eO!l%eO~O!S%hO!_%iO(T%gO~O!g%mO~Oa%nO'z%nO~O!Q%rO~P%[O(U!lO~P%[O%n%vO~P%[Oh%VO!l%eO(T%gO(U!lO~Oe%}O!l%eO(T%gO~Oj$RO~O!_&PO(T%gO(U!lO(VTO(YUO`)WP~O!Q&SO!l&RO%j&VO&T&WO~P;SO!x#sO~O%s&YO!S)SX!_)SX(T)SX~O(T&ZO~Ol!PO!u&`O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO~Od&eOe&dO!x&bO%h&cO%{&aO~P<bOd&hOeyOl!PO!_&gO!u&`O!xxO!|]O%h}O%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO~Ob&kO#`&nO%j&iO(U!lO~P=gO!l&oO!u&sO~O!l#oO~O!_XO~Oa%nO'x&{O'z%nO~Oa%nO'x'OO'z%nO~Oa%nO'x'QO'z%nO~O'w]X!Y]Xv]X!k]X&[]X!_]X%i]X!g]X~P(qO!b'_O!c'WO!d'WO(U!lO(VTO(YUO~Os'UO!S'TO!['XO(e'SO!^(iP!^(xP~P@nOn'bO!_'`O(T%gO~Oe'gO!l%eO(T%gO~O!Q&SO!l&RO~Os!nO!S!oO!|<VO#T!pO#U!pO#W!pO#X!pO(U!lO(VTO(YUO(e!mO(o!sO~O!b'mO!c'lO!d'lO#V!pO#['nO#]'nO~PBYOa%nOh%VO!g#vO!l%eO'z%nO(r'pO~O!p'tO#`'rO~PChOs!nO!S!oO(VTO(YUO(e!mO(o!sO~O!_XOs(mX!S(mX!b(mX!c(mX!d(mX!|(mX#T(mX#U(mX#V(mX#W(mX#X(mX#[(mX#](mX(U(mX(V(mX(Y(mX(e(mX(o(mX~O!c'lO!d'lO(U!lO~PDWO(P'xO(Q'xO(R'zO~O_!}O(V'|O(W!}O(X'|O~O_#QO(X'|O(Y'|O(Z#QO~Ov(OO~P%[Ox#SO!U#TO(b#TO(c(RO~O![(TO!Y'WX!Y'^X!]'WX!]'^X~P+}O!](VO!Y(hX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!](VO!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~O!Y(hX~PHRO!Y([O~O!Y(uX!](uX!g(uX!k(uX(r(uX~O#`(uX#k#dX!^(uX~PJUO#`(]O!Y(wX!](wX~O!](^O!Y(vX~O!Y(aO~O#`$eO~PJUO!^(bO~P`OR#zO!Q#yO!S#{O!l#xO(aVOP!na[!naj!nar!na!]!na!p!na#R!na#n!na#o!na#p!na#q!na#r!na#s!na#t!na#u!na#v!na#x!na#z!na#{!na(r!na(y!na(z!na~Oa!na'z!na'w!na!Y!na!k!nav!na!_!na%i!na!g!na~PKlO!k(cO~O!g#vO#`(dO(r'pO!](tXa(tX'z(tX~O!k(tX~PNXO!S%hO!_%iO!|]O#i(iO#j(hO(T%gO~O!](jO!k(sX~O!k(lO~O!S%hO!_%iO#j(hO(T%gO~OP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~O!g#vO!k(gX~P! uOR(nO!Q(mO!l#xO#S$dO!|!{a!S!{a~O!x!{a%h!{a!_!{a#i!{a#j!{a(T!{a~P!#vO!x(rO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~O#k(xO~O![(zO!k(kP~P%[O(e(|O(o[O~O!S)OO!l#xO(e(|O(o[O~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]$_Oa$qa'z$qa'w$qa!k$qa!Y$qa!_$qa%i$qa!g$qa~Ol)dO~P!&zOh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Og(pP~P!,TO!Q)iO!g)hO!_$^X$Z$^X$]$^X$_$^X$f$^X~O!g)hO!_({X$Z({X$]({X$_({X$f({X~O!Q)iO~P!.^O!Q)iO!_({X$Z({X$]({X$_({X$f({X~O!_)kO$Z)oO$])jO$_)jO$f)pO~O![)sO~P!)[O$]$hO$_$gO$f)wO~On$zX!Q$zX#S$zX'y$zX(y$zX(z$zX~OgmXg$zXnmX!]mX#`mX~P!0SOx)yO(b)zO(c)|O~On*VO!Q*OO'y*PO(y$}O(z%PO~Og)}O~P!1WOg*WO~Oh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S*YO!_*ZO!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op*`O![*^O(T*XO!k)OP~P!1uO#k*aO~O!l*bO~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T*dO(VTO(YUO(a$uO(y$}O(z%PO~O![*gO!Y)PP~P!3tOr*sOs!nO!S*iO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO(e!mO~O!^*pO~P!5iO#S$dOn(`X!Q(`X'y(`X(y(`X(z(`X!](`X#`(`X~Og(`X$O(`X~P!6kOn*xO#`*wOg(_X!](_X~O!]*yOg(^X~Oj%dOk%dOl%dO(T&ZOg(^P~Os*|O~Og)}O(T&ZO~O!l+SO~O(T(vO~Op+WO!S%hO![#iO!_%iO!|]O#i#lO#j#iO(T%gO!k(sP~O!g#vO#k+XO~O!S%hO![+ZO!](^O!_%iO(T%gO!Y(vP~Os'[O!S+]O![+[O(VTO(YUO(e(|O~O!^(xP~P!9|O!]+^Oa)TX'z)TX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa!ja!]!ja'z!ja'w!ja!Y!ja!k!jav!ja!_!ja%i!ja!g!ja~P!:tOR#zO!Q#yO!S#{O!l#xO(aVOP!ra[!raj!rar!ra!]!ra!p!ra#R!ra#n!ra#o!ra#p!ra#q!ra#r!ra#s!ra#t!ra#u!ra#v!ra#x!ra#z!ra#{!ra(r!ra(y!ra(z!ra~Oa!ra'z!ra'w!ra!Y!ra!k!rav!ra!_!ra%i!ra!g!ra~P!=[OR#zO!Q#yO!S#{O!l#xO(aVOP!ta[!taj!tar!ta!]!ta!p!ta#R!ta#n!ta#o!ta#p!ta#q!ta#r!ta#s!ta#t!ta#u!ta#v!ta#x!ta#z!ta#{!ta(r!ta(y!ta(z!ta~Oa!ta'z!ta'w!ta!Y!ta!k!tav!ta!_!ta%i!ta!g!ta~P!?rOh%VOn+gO!_'`O%i+fO~O!g+iOa(]X!_(]X'z(]X!](]X~Oa%nO!_XO'z%nO~Oh%VO!l%eO~Oh%VO!l%eO(T%gO~O!g#vO#k(xO~Ob+tO%j+uO(T+qO(VTO(YUO!^)XP~O!]+vO`)WX~O[+zO~O`+{O~O!_&PO(T%gO(U!lO`)WP~O%j,OO~P;SOh%VO#`,SO~Oh%VOn,VO!_$|O~O!_,XO~O!Q,ZO!_XO~O%n%vO~O!x,`O~Oe,eO~Ob,fO(T#nO(VTO(YUO!^)VP~Oe%}O~O%j!QO(T&ZO~P=gO[,kO`,jO~OPYOQYOSfOdzOeyOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!iuO!lZO!oYO!pYO!qYO!svO!xxO!|]O$niO%h}O(VTO(YUO(aVO(o[O~O!_!eO!u!gO$W!kO(T!dO~P!FyO`,jOa%nO'z%nO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa,pOl!OO!uwO%l!OO%m!OO%n!OO~P!IcO!l&oO~O&^,vO~O!_,xO~O&o,zO&q,{OP&laQ&laS&laY&laa&lad&lae&lal&lap&lar&las&lat&laz&la|&la!O&la!S&la!W&la!X&la!_&la!i&la!l&la!o&la!p&la!q&la!s&la!u&la!x&la!|&la$W&la$n&la%h&la%j&la%l&la%m&la%n&la%q&la%s&la%v&la%w&la%y&la&W&la&^&la&`&la&b&la&d&la&g&la&m&la&s&la&u&la&w&la&y&la&{&la'w&la(T&la(V&la(Y&la(a&la(o&la!^&la&e&lab&la&j&la~O(T-QO~Oh!eX!]!RX!^!RX!g!RX!g!eX!l!eX#`!RX~O!]!eX!^!eX~P#!iO!g-VO#`-UOh(jX!]#hX!^#hX!g(jX!l(jX~O!](jX!^(jX~P##[Oh%VO!g-XO!l%eO!]!aX!^!aX~Os!nO!S!oO(VTO(YUO(e!mO~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(VTO(YUO(aVO(o[O~O(T=QO~P#$qO!]-]O!^(iX~O!^-_O~O!g-VO#`-UO!]#hX!^#hX~O!]-`O!^(xX~O!^-bO~O!c-cO!d-cO(U!lO~P#$`O!^-fO~P'_On-iO!_'`O~O!Y-nO~Os!{a!b!{a!c!{a!d!{a#T!{a#U!{a#V!{a#W!{a#X!{a#[!{a#]!{a(U!{a(V!{a(Y!{a(e!{a(o!{a~P!#vO!p-sO#`-qO~PChO!c-uO!d-uO(U!lO~PDWOa%nO#`-qO'z%nO~Oa%nO!g#vO#`-qO'z%nO~Oa%nO!g#vO!p-sO#`-qO'z%nO(r'pO~O(P'xO(Q'xO(R-zO~Ov-{O~O!Y'Wa!]'Wa~P!:tO![.PO!Y'WX!]'WX~P%[O!](VO!Y(ha~O!Y(ha~PHRO!](^O!Y(va~O!S%hO![.TO!_%iO(T%gO!Y'^X!]'^X~O#`.VO!](ta!k(taa(ta'z(ta~O!g#vO~P#,wO!](jO!k(sa~O!S%hO!_%iO#j.ZO(T%gO~Op.`O!S%hO![.]O!_%iO!|]O#i._O#j.]O(T%gO!]'aX!k'aX~OR.dO!l#xO~Oh%VOn.gO!_'`O%i.fO~Oa#ci!]#ci'z#ci'w#ci!Y#ci!k#civ#ci!_#ci%i#ci!g#ci~P!:tOn>]O!Q*OO'y*PO(y$}O(z%PO~O#k#_aa#_a#`#_a'z#_a!]#_a!k#_a!_#_a!Y#_a~P#/sO#k(`XP(`XR(`X[(`Xa(`Xj(`Xr(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X'z(`X(a(`X(r(`X!k(`X!Y(`X'w(`Xv(`X!_(`X%i(`X!g(`X~P!6kO!].tO!k(kX~P!:tO!k.wO~O!Y.yO~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mia#mij#mir#mi!]#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#n#mi~P#3cO#n$OO~P#3cOP$[OR#zOr$aO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO[#mia#mij#mi!]#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#r#mi~P#6QO#r$QO~P#6QOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO(aVOa#mi!]#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#v#mi~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO(aVO(z#}Oa#mi!]#mi#z#mi#{#mi'z#mi(r#mi(y#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#x$UO~P#;VO#x#mi~P#;VO#v$SO~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO(aVO(y#|O(z#}Oa#mi!]#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#z#mi~P#={O#z$WO~P#={OP]XR]X[]Xj]Xr]X!Q]X!S]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X!]]X!^]X~O$O]X~P#@jOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO#z<gO#{<hO(aVO(r$YO(y#|O(z#}O~O$O.{O~P#BwO#S$dO#`<nO$Q<nO$O(gX!^(gX~P! uOa'da!]'da'z'da'w'da!k'da!Y'dav'da!_'da%i'da!g'da~P!:tO[#mia#mij#mir#mi!]#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO(y#mi(z#mi~P#EyOn>]O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P#EyO!]/POg(pX~P!1WOg/RO~Oa$Pi!]$Pi'z$Pi'w$Pi!Y$Pi!k$Piv$Pi!_$Pi%i$Pi!g$Pi~P!:tO$]/SO$_/SO~O$]/TO$_/TO~O!g)hO#`/UO!_$cX$Z$cX$]$cX$_$cX$f$cX~O![/VO~O!_)kO$Z/XO$])jO$_)jO$f/YO~O!]<iO!^(fX~P#BwO!^/ZO~O!g)hO$f({X~O$f/]O~Ov/^O~P!&zOx)yO(b)zO(c/aO~O!S/dO~O(y$}On%aa!Q%aa'y%aa(z%aa!]%aa#`%aa~Og%aa$O%aa~P#L{O(z%POn%ca!Q%ca'y%ca(y%ca!]%ca#`%ca~Og%ca$O%ca~P#MnO!]fX!gfX!kfX!k$zX(rfX~P!0SOp%WO![/mO!](^O(T/lO!Y(vP!Y)PP~P!1uOr*sO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO~Os<}O!S/nO![+[O!^*pO(e<|O!^(xP~P$ [O!k/oO~P#/sO!]/pO!g#vO(r'pO!k)OX~O!k/uO~OnoX!QoX'yoX(yoX(zoX~O!g#vO!koX~P$#OOp/wO!S%hO![*^O!_%iO(T%gO!k)OP~O#k/xO~O!Y$zX!]$zX!g%RX~P!0SO!]/yO!Y)PX~P#/sO!g/{O~O!Y/}O~OpkO(T0OO~P.iOh%VOr0TO!g#vO!l%eO(r'pO~O!g+iO~Oa%nO!]0XO'z%nO~O!^0ZO~P!5iO!c0[O!d0[O(U!lO~P#$`Os!nO!S0]O(VTO(YUO(e!mO~O#[0_O~Og%aa!]%aa#`%aa$O%aa~P!1WOg%ca!]%ca#`%ca$O%ca~P!1WOj%dOk%dOl%dO(T&ZOg'mX!]'mX~O!]*yOg(^a~Og0hO~On0jO#`0iOg(_a!](_a~OR0kO!Q0kO!S0lO#S$dOn}a'y}a(y}a(z}a!]}a#`}a~Og}a$O}a~P$(cO!Q*OO'y*POn$sa(y$sa(z$sa!]$sa#`$sa~Og$sa$O$sa~P$)_O!Q*OO'y*POn$ua(y$ua(z$ua!]$ua#`$ua~Og$ua$O$ua~P$*QO#k0oO~Og%Ta!]%Ta#`%Ta$O%Ta~P!1WO!g#vO~O#k0rO~O!]+^Oa)Ta'z)Ta~OR#zO!Q#yO!S#{O!l#xO(aVOP!ri[!rij!rir!ri!]!ri!p!ri#R!ri#n!ri#o!ri#p!ri#q!ri#r!ri#s!ri#t!ri#u!ri#v!ri#x!ri#z!ri#{!ri(r!ri(y!ri(z!ri~Oa!ri'z!ri'w!ri!Y!ri!k!riv!ri!_!ri%i!ri!g!ri~P$+oOh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op0{O%]0|O(T0zO~P$.VO!g+iOa(]a!_(]a'z(]a!](]a~O#k1SO~O[]X!]fX!^fX~O!]1TO!^)XX~O!^1VO~O[1WO~Ob1YO(T+qO(VTO(YUO~O!_&PO(T%gO`'uX!]'uX~O!]+vO`)Wa~O!k1]O~P!:tO[1`O~O`1aO~O#`1fO~On1iO!_$|O~O(e(|O!^)UP~Oh%VOn1rO!_1oO%i1qO~O[1|O!]1zO!^)VX~O!^1}O~O`2POa%nO'z%nO~O(T#nO(VTO(YUO~O#S$dO#`$eO$Q$eOP(gXR(gX[(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~Oj2SO&[2TOa(gX~P$3pOj2SO#`$eO&[2TO~Oa2VO~P%[Oa2XO~O&e2[OP&ciQ&ciS&ciY&cia&cid&cie&cil&cip&cir&cis&cit&ciz&ci|&ci!O&ci!S&ci!W&ci!X&ci!_&ci!i&ci!l&ci!o&ci!p&ci!q&ci!s&ci!u&ci!x&ci!|&ci$W&ci$n&ci%h&ci%j&ci%l&ci%m&ci%n&ci%q&ci%s&ci%v&ci%w&ci%y&ci&W&ci&^&ci&`&ci&b&ci&d&ci&g&ci&m&ci&s&ci&u&ci&w&ci&y&ci&{&ci'w&ci(T&ci(V&ci(Y&ci(a&ci(o&ci!^&cib&ci&j&ci~Ob2bO!^2`O&j2aO~P`O!_XO!l2dO~O&q,{OP&liQ&liS&liY&lia&lid&lie&lil&lip&lir&lis&lit&liz&li|&li!O&li!S&li!W&li!X&li!_&li!i&li!l&li!o&li!p&li!q&li!s&li!u&li!x&li!|&li$W&li$n&li%h&li%j&li%l&li%m&li%n&li%q&li%s&li%v&li%w&li%y&li&W&li&^&li&`&li&b&li&d&li&g&li&m&li&s&li&u&li&w&li&y&li&{&li'w&li(T&li(V&li(Y&li(a&li(o&li!^&li&e&lib&li&j&li~O!Y2jO~O!]!aa!^!aa~P#BwOs!nO!S!oO![2pO(e!mO!]'XX!^'XX~P@nO!]-]O!^(ia~O!]'_X!^'_X~P!9|O!]-`O!^(xa~O!^2wO~P'_Oa%nO#`3QO'z%nO~Oa%nO!g#vO#`3QO'z%nO~Oa%nO!g#vO!p3UO#`3QO'z%nO(r'pO~Oa%nO'z%nO~P!:tO!]$_Ov$qa~O!Y'Wi!]'Wi~P!:tO!](VO!Y(hi~O!](^O!Y(vi~O!Y(wi!](wi~P!:tO!](ti!k(tia(ti'z(ti~P!:tO#`3WO!](ti!k(tia(ti'z(ti~O!](jO!k(si~O!S%hO!_%iO!|]O#i3]O#j3[O(T%gO~O!S%hO!_%iO#j3[O(T%gO~On3dO!_'`O%i3cO~Oh%VOn3dO!_'`O%i3cO~O#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aav%aa!_%aa%i%aa!g%aa~P#L{O#k%caP%caR%ca[%caa%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%cav%ca!_%ca%i%ca!g%ca~P#MnO#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!]%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aa#`%aav%aa!_%aa%i%aa!g%aa~P#/sO#k%caP%caR%ca[%caa%caj%car%ca!S%ca!]%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%ca#`%cav%ca!_%ca%i%ca!g%ca~P#/sO#k}aP}a[}aa}aj}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a'z}a(a}a(r}a!k}a!Y}a'w}av}a!_}a%i}a!g}a~P$(cO#k$saP$saR$sa[$saa$saj$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa'z$sa(a$sa(r$sa!k$sa!Y$sa'w$sav$sa!_$sa%i$sa!g$sa~P$)_O#k$uaP$uaR$ua[$uaa$uaj$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua'z$ua(a$ua(r$ua!k$ua!Y$ua'w$uav$ua!_$ua%i$ua!g$ua~P$*QO#k%TaP%TaR%Ta[%Taa%Taj%Tar%Ta!S%Ta!]%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta'z%Ta(a%Ta(r%Ta!k%Ta!Y%Ta'w%Ta#`%Tav%Ta!_%Ta%i%Ta!g%Ta~P#/sOa#cq!]#cq'z#cq'w#cq!Y#cq!k#cqv#cq!_#cq%i#cq!g#cq~P!:tO![3lO!]'YX!k'YX~P%[O!].tO!k(ka~O!].tO!k(ka~P!:tO!Y3oO~O$O!na!^!na~PKlO$O!ja!]!ja!^!ja~P#BwO$O!ra!^!ra~P!=[O$O!ta!^!ta~P!?rOg']X!]']X~P!,TO!]/POg(pa~OSfO!_4TO$d4UO~O!^4YO~Ov4ZO~P#/sOa$mq!]$mq'z$mq'w$mq!Y$mq!k$mqv$mq!_$mq%i$mq!g$mq~P!:tO!Y4]O~P!&zO!S4^O~O!Q*OO'y*PO(z%POn'ia(y'ia!]'ia#`'ia~Og'ia$O'ia~P%-fO!Q*OO'y*POn'ka(y'ka(z'ka!]'ka#`'ka~Og'ka$O'ka~P%.XO(r$YO~P#/sO!YfX!Y$zX!]fX!]$zX!g%RX#`fX~P!0SOp%WO(T=WO~P!1uOp4bO!S%hO![4aO!_%iO(T%gO!]'eX!k'eX~O!]/pO!k)Oa~O!]/pO!g#vO!k)Oa~O!]/pO!g#vO(r'pO!k)Oa~Og$|i!]$|i#`$|i$O$|i~P!1WO![4jO!Y'gX!]'gX~P!3tO!]/yO!Y)Pa~O!]/yO!Y)Pa~P#/sOP]XR]X[]Xj]Xr]X!Q]X!S]X!Y]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~Oj%YX!g%YX~P%2OOj4oO!g#vO~Oh%VO!g#vO!l%eO~Oh%VOr4tO!l%eO(r'pO~Or4yO!g#vO(r'pO~Os!nO!S4zO(VTO(YUO(e!mO~O(y$}On%ai!Q%ai'y%ai(z%ai!]%ai#`%ai~Og%ai$O%ai~P%5oO(z%POn%ci!Q%ci'y%ci(y%ci!]%ci#`%ci~Og%ci$O%ci~P%6bOg(_i!](_i~P!1WO#`5QOg(_i!](_i~P!1WO!k5VO~Oa$oq!]$oq'z$oq'w$oq!Y$oq!k$oqv$oq!_$oq%i$oq!g$oq~P!:tO!Y5ZO~O!]5[O!_)QX~P#/sOa$zX!_$zX%^]X'z$zX!]$zX~P!0SO%^5_OaoX!_oX'zoX!]oX~P$#OOp5`O(T#nO~O%^5_O~Ob5fO%j5gO(T+qO(VTO(YUO!]'tX!^'tX~O!]1TO!^)Xa~O[5kO~O`5lO~O[5pO~Oa%nO'z%nO~P#/sO!]5uO#`5wO!^)UX~O!^5xO~Or6OOs!nO!S*iO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!pO#W!pO#X!pO#[5}O#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O!^5|O~P%;eOn6TO!_1oO%i6SO~Oh%VOn6TO!_1oO%i6SO~Ob6[O(T#nO(VTO(YUO!]'sX!^'sX~O!]1zO!^)Va~O(VTO(YUO(e6^O~O`6bO~Oj6eO&[6fO~PNXO!k6gO~P%[Oa6iO~Oa6iO~P%[Ob2bO!^6nO&j2aO~P`O!g6pO~O!g6rOh(ji!](ji!^(ji!g(ji!l(jir(ji(r(ji~O!]#hi!^#hi~P#BwO#`6sO!]#hi!^#hi~O!]!ai!^!ai~P#BwOa%nO#`6|O'z%nO~Oa%nO!g#vO#`6|O'z%nO~O!](tq!k(tqa(tq'z(tq~P!:tO!](jO!k(sq~O!S%hO!_%iO#j7TO(T%gO~O!_'`O%i7WO~On7[O!_'`O%i7WO~O#k'iaP'iaR'ia['iaa'iaj'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia'z'ia(a'ia(r'ia!k'ia!Y'ia'w'iav'ia!_'ia%i'ia!g'ia~P%-fO#k'kaP'kaR'ka['kaa'kaj'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka'z'ka(a'ka(r'ka!k'ka!Y'ka'w'kav'ka!_'ka%i'ka!g'ka~P%.XO#k$|iP$|iR$|i[$|ia$|ij$|ir$|i!S$|i!]$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i'z$|i(a$|i(r$|i!k$|i!Y$|i'w$|i#`$|iv$|i!_$|i%i$|i!g$|i~P#/sO#k%aiP%aiR%ai[%aia%aij%air%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai'z%ai(a%ai(r%ai!k%ai!Y%ai'w%aiv%ai!_%ai%i%ai!g%ai~P%5oO#k%ciP%ciR%ci[%cia%cij%cir%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci'z%ci(a%ci(r%ci!k%ci!Y%ci'w%civ%ci!_%ci%i%ci!g%ci~P%6bO!]'Ya!k'Ya~P!:tO!].tO!k(ki~O$O#ci!]#ci!^#ci~P#BwOP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mij#mir#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#n#mi~P%NdO#n<_O~P%NdOP$[OR#zOr<kO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO[#mij#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#r#mi~P&!lO#r<aO~P&!lOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO(aVO#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#v#mi~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO(aVO(z#}O#z#mi#{#mi$O#mi(r#mi(y#mi!]#mi!^#mi~O#x<eO~P&&uO#x#mi~P&&uO#v<cO~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO(aVO(y#|O(z#}O#{#mi$O#mi(r#mi!]#mi!^#mi~O#z#mi~P&)UO#z<gO~P&)UOa#|y!]#|y'z#|y'w#|y!Y#|y!k#|yv#|y!_#|y%i#|y!g#|y~P!:tO[#mij#mir#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi!]#mi!^#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO(y#mi(z#mi~P&,QOn>^O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P&,QO#S$dOP(`XR(`X[(`Xj(`Xn(`Xr(`X!Q(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X$O(`X'y(`X(a(`X(r(`X(y(`X(z(`X!](`X!^(`X~O$O$Pi!]$Pi!^$Pi~P#BwO$O!ri!^!ri~P$+oOg']a!]']a~P!1WO!^7nO~O!]'da!^'da~P#BwO!Y7oO~P#/sO!g#vO(r'pO!]'ea!k'ea~O!]/pO!k)Oi~O!]/pO!g#vO!k)Oi~Og$|q!]$|q#`$|q$O$|q~P!1WO!Y'ga!]'ga~P#/sO!g7vO~O!]/yO!Y)Pi~P#/sO!]/yO!Y)Pi~O!Y7yO~Oh%VOr8OO!l%eO(r'pO~Oj8QO!g#vO~Or8TO!g#vO(r'pO~O!Q*OO'y*PO(z%POn'ja(y'ja!]'ja#`'ja~Og'ja$O'ja~P&5RO!Q*OO'y*POn'la(y'la(z'la!]'la#`'la~Og'la$O'la~P&5tOg(_q!](_q~P!1WO#`8VOg(_q!](_q~P!1WO!Y8WO~Og%Oq!]%Oq#`%Oq$O%Oq~P!1WOa$oy!]$oy'z$oy'w$oy!Y$oy!k$oyv$oy!_$oy%i$oy!g$oy~P!:tO!g6rO~O!]5[O!_)Qa~O!_'`OP$TaR$Ta[$Taj$Tar$Ta!Q$Ta!S$Ta!]$Ta!l$Ta!p$Ta#R$Ta#n$Ta#o$Ta#p$Ta#q$Ta#r$Ta#s$Ta#t$Ta#u$Ta#v$Ta#x$Ta#z$Ta#{$Ta(a$Ta(r$Ta(y$Ta(z$Ta~O%i7WO~P&8fO%^8[Oa%[i!_%[i'z%[i!]%[i~Oa#cy!]#cy'z#cy'w#cy!Y#cy!k#cyv#cy!_#cy%i#cy!g#cy~P!:tO[8^O~Ob8`O(T+qO(VTO(YUO~O!]1TO!^)Xi~O`8dO~O(e(|O!]'pX!^'pX~O!]5uO!^)Ua~O!^8nO~P%;eO(o!sO~P$&YO#[8oO~O!_1oO~O!_1oO%i8qO~On8tO!_1oO%i8qO~O[8yO!]'sa!^'sa~O!]1zO!^)Vi~O!k8}O~O!k9OO~O!k9RO~O!k9RO~P%[Oa9TO~O!g9UO~O!k9VO~O!](wi!^(wi~P#BwOa%nO#`9_O'z%nO~O!](ty!k(tya(ty'z(ty~P!:tO!](jO!k(sy~O%i9bO~P&8fO!_'`O%i9bO~O#k$|qP$|qR$|q[$|qa$|qj$|qr$|q!S$|q!]$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q'z$|q(a$|q(r$|q!k$|q!Y$|q'w$|q#`$|qv$|q!_$|q%i$|q!g$|q~P#/sO#k'jaP'jaR'ja['jaa'jaj'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja'z'ja(a'ja(r'ja!k'ja!Y'ja'w'jav'ja!_'ja%i'ja!g'ja~P&5RO#k'laP'laR'la['laa'laj'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la'z'la(a'la(r'la!k'la!Y'la'w'lav'la!_'la%i'la!g'la~P&5tO#k%OqP%OqR%Oq[%Oqa%Oqj%Oqr%Oq!S%Oq!]%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq'z%Oq(a%Oq(r%Oq!k%Oq!Y%Oq'w%Oq#`%Oqv%Oq!_%Oq%i%Oq!g%Oq~P#/sO!]'Yi!k'Yi~P!:tO$O#cq!]#cq!^#cq~P#BwO(y$}OP%aaR%aa[%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa$O%aa(a%aa(r%aa!]%aa!^%aa~On%aa!Q%aa'y%aa(z%aa~P&IyO(z%POP%caR%ca[%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca$O%ca(a%ca(r%ca!]%ca!^%ca~On%ca!Q%ca'y%ca(y%ca~P&LQOn>^O!Q*OO'y*PO(z%PO~P&IyOn>^O!Q*OO'y*PO(y$}O~P&LQOR0kO!Q0kO!S0lO#S$dOP}a[}aj}an}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a$O}a'y}a(a}a(r}a(y}a(z}a!]}a!^}a~O!Q*OO'y*POP$saR$sa[$saj$san$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa$O$sa(a$sa(r$sa(y$sa(z$sa!]$sa!^$sa~O!Q*OO'y*POP$uaR$ua[$uaj$uan$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua$O$ua(a$ua(r$ua(y$ua(z$ua!]$ua!^$ua~On>^O!Q*OO'y*PO(y$}O(z%PO~OP%TaR%Ta[%Taj%Tar%Ta!S%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta$O%Ta(a%Ta(r%Ta!]%Ta!^%Ta~P''VO$O$mq!]$mq!^$mq~P#BwO$O$oq!]$oq!^$oq~P#BwO!^9oO~O$O9pO~P!1WO!g#vO!]'ei!k'ei~O!g#vO(r'pO!]'ei!k'ei~O!]/pO!k)Oq~O!Y'gi!]'gi~P#/sO!]/yO!Y)Pq~Or9wO!g#vO(r'pO~O[9yO!Y9xO~P#/sO!Y9xO~Oj:PO!g#vO~Og(_y!](_y~P!1WO!]'na!_'na~P#/sOa%[q!_%[q'z%[q!]%[q~P#/sO[:UO~O!]1TO!^)Xq~O`:YO~O#`:ZO!]'pa!^'pa~O!]5uO!^)Ui~P#BwO!S:]O~O!_1oO%i:`O~O(VTO(YUO(e:eO~O!]1zO!^)Vq~O!k:hO~O!k:iO~O!k:jO~O!k:jO~P%[O#`:mO!]#hy!^#hy~O!]#hy!^#hy~P#BwO%i:rO~P&8fO!_'`O%i:rO~O$O#|y!]#|y!^#|y~P#BwOP$|iR$|i[$|ij$|ir$|i!S$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i$O$|i(a$|i(r$|i!]$|i!^$|i~P''VO!Q*OO'y*PO(z%POP'iaR'ia['iaj'ian'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia$O'ia(a'ia(r'ia(y'ia!]'ia!^'ia~O!Q*OO'y*POP'kaR'ka['kaj'kan'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka$O'ka(a'ka(r'ka(y'ka(z'ka!]'ka!^'ka~O(y$}OP%aiR%ai[%aij%ain%air%ai!Q%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai$O%ai'y%ai(a%ai(r%ai(z%ai!]%ai!^%ai~O(z%POP%ciR%ci[%cij%cin%cir%ci!Q%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci$O%ci'y%ci(a%ci(r%ci(y%ci!]%ci!^%ci~O$O$oy!]$oy!^$oy~P#BwO$O#cy!]#cy!^#cy~P#BwO!g#vO!]'eq!k'eq~O!]/pO!k)Oy~O!Y'gq!]'gq~P#/sOr:|O!g#vO(r'pO~O[;QO!Y;PO~P#/sO!Y;PO~Og(_!R!](_!R~P!1WOa%[y!_%[y'z%[y!]%[y~P#/sO!]1TO!^)Xy~O!]5uO!^)Uq~O(T;XO~O!_1oO%i;[O~O!k;_O~O%i;dO~P&8fOP$|qR$|q[$|qj$|qr$|q!S$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q$O$|q(a$|q(r$|q!]$|q!^$|q~P''VO!Q*OO'y*PO(z%POP'jaR'ja['jaj'jan'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja$O'ja(a'ja(r'ja(y'ja!]'ja!^'ja~O!Q*OO'y*POP'laR'la['laj'lan'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la$O'la(a'la(r'la(y'la(z'la!]'la!^'la~OP%OqR%Oq[%Oqj%Oqr%Oq!S%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq$O%Oq(a%Oq(r%Oq!]%Oq!^%Oq~P''VOg%e!Z!]%e!Z#`%e!Z$O%e!Z~P!1WO!Y;hO~P#/sOr;iO!g#vO(r'pO~O[;kO!Y;hO~P#/sO!]'pq!^'pq~P#BwO!]#h!Z!^#h!Z~P#BwO#k%e!ZP%e!ZR%e!Z[%e!Za%e!Zj%e!Zr%e!Z!S%e!Z!]%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z'z%e!Z(a%e!Z(r%e!Z!k%e!Z!Y%e!Z'w%e!Z#`%e!Zv%e!Z!_%e!Z%i%e!Z!g%e!Z~P#/sOr;tO!g#vO(r'pO~O!Y;uO~P#/sOr;|O!g#vO(r'pO~O!Y;}O~P#/sOP%e!ZR%e!Z[%e!Zj%e!Zr%e!Z!S%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z$O%e!Z(a%e!Z(r%e!Z!]%e!Z!^%e!Z~P''VOr<QO!g#vO(r'pO~Ov(fX~P1qO!Q%rO~P!)[O(U!lO~P!)[O!YfX!]fX#`fX~P%2OOP]XR]X[]Xj]Xr]X!Q]X!S]X!]]X!]fX!l]X!p]X#R]X#S]X#`]X#`fX#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~O!gfX!k]X!kfX(rfX~P'LTOP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_XO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]<iO!^$qa~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<tO!S${O!_$|O!i>WO!l$xO#j<zO$W%`O$t<vO$v<xO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Ol)dO~P(!yOr!eX(r!eX~P#!iOr(jX(r(jX~P##[O!^]X!^fX~P'LTO!YfX!Y$zX!]fX!]$zX#`fX~P!0SO#k<^O~O!g#vO#k<^O~O#`<nO~Oj<bO~O#`=OO!](wX!^(wX~O#`<nO!](uX!^(uX~O#k=PO~Og=RO~P!1WO#k=XO~O#k=YO~Og=RO(T&ZO~O!g#vO#k=ZO~O!g#vO#k=PO~O$O=[O~P#BwO#k=]O~O#k=^O~O#k=cO~O#k=dO~O#k=eO~O#k=fO~O$O=gO~P!1WO$O=hO~P!1WOl=sO~P7eOk#S#T#U#W#X#[#i#j#u$n$t$v$y%]%^%h%i%j%q%s%v%w%y%{~(OT#o!X'|(U#ps#n#qr!Q'}$]'}(T$_(e~",
        goto: "$9Y)]PPPPPP)^PP)aP)rP+W/]PPPP6mPP7TPP=QPPP@tPA^PA^PPPA^PCfPA^PA^PA^PCjPCoPD^PIWPPPI[PPPPI[L_PPPLeMVPI[PI[PP! eI[PPPI[PI[P!#lI[P!'S!(X!(bP!)U!)Y!)U!,gPPPPPPP!-W!(XPP!-h!/YP!2iI[I[!2n!5z!:h!:h!>gPPP!>oI[PPPPPPPPP!BOP!C]PPI[!DnPI[PI[I[I[I[I[PI[!FQP!I[P!LbP!Lf!Lp!Lt!LtP!IXP!Lx!LxP#!OP#!SI[PI[#!Y#%_CjA^PA^PA^A^P#&lA^A^#)OA^#+vA^#.SA^A^#.r#1W#1W#1]#1f#1W#1qPP#1WPA^#2ZA^#6YA^A^6mPPP#:_PPP#:x#:xP#:xP#;`#:xPP#;fP#;]P#;]#;y#;]#<e#<k#<n)aP#<q)aP#<z#<z#<zP)aP)aP)aP)aPP)aP#=Q#=TP#=T)aP#=XP#=[P)aP)aP)aP)aP)aP)a)aPP#=b#=h#=s#=y#>P#>V#>]#>k#>q#>{#?R#?]#?c#?s#?y#@k#@}#AT#AZ#Ai#BO#Cs#DR#DY#Et#FS#Gt#HS#HY#H`#Hf#Hp#Hv#H|#IW#Ij#IpPPPPPPPPPPP#IvPPPPPPP#Jk#Mx$ b$ i$ qPPP$']P$'f$*_$0x$0{$1O$1}$2Q$2X$2aP$2g$2jP$3W$3[$4S$5b$5g$5}PP$6S$6Y$6^$6a$6e$6i$7e$7|$8e$8i$8l$8o$8y$8|$9Q$9UR!|RoqOXst!Z#d%m&r&t&u&w,s,x2[2_Y!vQ'`-e1o5{Q%tvQ%|yQ&T|Q&j!VS'W!e-]Q'f!iS'l!r!yU*k$|*Z*oQ+o%}S+|&V&WQ,d&dQ-c'_Q-m'gQ-u'mQ0[*qQ1b,OQ1y,eR<{<Y%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_S#q]<V!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU+P%]<s<tQ+t&PQ,f&gQ,m&oQ0x+gQ0}+iQ1Y+uQ2R,kQ3`.gQ5`0|Q5f1TQ6[1zQ7Y3dQ8`5gR9e7['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S!S!nQ!r!v!y!z$|'W'_'`'l'm'n*k*o*q*r-]-c-e-u0[0_1o5{5}%[$ti#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q&X|Q'U!eS'[%i-`Q+t&PQ,P&WQ,f&gQ0n+SQ1Y+uQ1_+{Q2Q,jQ2R,kQ5f1TQ5o1aQ6[1zQ6_1|Q6`2PQ8`5gQ8c5lQ8|6bQ:X8dQ:f8yQ;V:YR<}*ZrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R,h&k&z^OPXYstuvwz!Z!`!g!j!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'b'r(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>R>S[#]WZ#W#Z'X(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ%wxQ%{yW&Q|&V&W,OQ&_!TQ'c!hQ'e!iQ(q#sS+n%|%}Q+r&PQ,_&bQ,c&dS-l'f'gQ.i(rQ1R+oQ1X+uQ1Z+vQ1^+zQ1t,`S1x,d,eQ2|-mQ5e1TQ5i1WQ5n1`Q6Z1yQ8_5gQ8b5kQ8f5pQ:T8^R;T:U!U$zi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y!^%yy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{Q+h%wQ,T&[Q,W&]Q,b&dQ.h(qQ1s,_U1w,c,d,eQ3e.iQ6U1tS6Y1x1yQ8x6Z#f>T#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o>U<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hW%Ti%V*y>PS&[!Q&iQ&]!RQ&^!SU*}%[%d=sR,R&Y%]%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^T)z$u){V+P%]<s<tW'[!e%i*Z-`S(}#y#zQ+c%rQ+y&SS.b(m(nQ1j,XQ5T0kR8i5u'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S$i$^c#Y#e%q%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.|.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vT#TV#U'RkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ'Y!eR2q-]!W!nQ!e!r!v!y!z$|'W'_'`'l'm'n*Z*k*o*q*r-]-c-e-u0[0_1o5{5}R1l,ZnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&y!^Q'v!xS(s#u<^Q+l%zQ,]&_Q,^&aQ-j'dQ-w'oS.r(x=PS0q+X=ZQ1P+mQ1n,[Q2c,zQ2e,{Q2m-WQ2z-kQ2}-oS5Y0r=eQ5a1QS5d1S=fQ6t2oQ6x2{Q6}3SQ8]5bQ9Y6vQ9Z6yQ9^7OR:l9V$d$]c#Y#e%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vS(o#p'iQ)P#zS+b%q.|S.c(n(pR3^.d'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS#q]<VQ&t!XQ&u!YQ&w![Q&x!]R2Z,vQ'a!hQ+e%wQ-h'cS.e(q+hQ2x-gW3b.h.i0w0yQ6w2yW7U3_3a3e5^U9a7V7X7ZU:q9c9d9fS;b:p:sQ;p;cR;x;qU!wQ'`-eT5y1o5{!Q_OXZ`st!V!Z#d#h%e%m&i&k&r&t&u&w(j,s,x.[2[2_]!pQ!r'`-e1o5{T#q]<V%^{OPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S(}#y#zS.b(m(n!s=l$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU$fd)_,mS(p#p'iU*v%R(w4OU0m+O.n7gQ5^0xQ7V3`Q9d7YR:s9em!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}Q't!uS(f#g2US-s'k'wQ/s*]Q0R*jQ3U-vQ4f/tQ4r0TQ4s0UQ4x0^Q7r4`S7}4t4vS8R4y4{Q9r7sQ9v7yQ9{8OQ:Q8TS:{9w9xS;g:|;PS;s;h;iS;{;t;uS<P;|;}R<S<QQ#wbQ's!uS(e#g2US(g#m+WQ+Y%fQ+j%xQ+p&OU-r'k't'wQ.W(fU/r*]*`/wQ0S*jQ0V*lQ1O+kQ1u,aS3R-s-vQ3Z.`S4e/s/tQ4n0PS4q0R0^Q4u0WQ6W1vQ7P3US7q4`4bQ7u4fU7|4r4x4{Q8P4wQ8v6XS9q7r7sQ9u7yQ9}8RQ:O8SQ:c8wQ:y9rS:z9v9xQ;S:QQ;^:dS;f:{;PS;r;g;hS;z;s;uS<O;{;}Q<R<PQ<T<SQ=o=jQ={=tR=|=uV!wQ'`-e%^aOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S#wz!j!r=i$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=o>R%^bOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Q%fj!^%xy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{S&Oz!jQ+k%yQ,a&dW1v,b,c,d,eU6X1w1x1yS8w6Y6ZQ:d8x!r=j$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ=t>QR=u>R%QeOPXYstuvw!Z!`!g!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Y#bWZ#W#Z(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ,n&o!p=k$Z$n)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=n'XU']!e%i*ZR2s-`%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ,m&oQ0x+gQ3`.gQ7Y3dR9e7[!b$Tc#Y%q(S(Y(t(y)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!P<d)^)q-Z.|2k2n3p3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!f$Vc#Y%q(S(Y(t(y)W)X)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!T<f)^)q-Z.|2k2n3p3v3w3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!^$Zc#Y%q(S(Y(t(y)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<WQ4_/kz>S)^)q-Z.|2k2n3p4P4X6u7b7k7l8k9X9g9m9n;W;`=vQ>X>ZR>Y>['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS$oh$pR4U/U'XgOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$kf$qQ$ifS)j$l)nR)v$qT$jf$qT)l$l)n'XhOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$oh$pQ$rhR)u$p%^jOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_!s>Q$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S#glOPXZst!Z!`!o#S#d#o#{$n%m&k&n&o&r&t&u&w&{'T'b)O)s*i+]+g,p,s,x-i.g/V/n0]0l1r2S2T2V2X2[2_2a3d4T4z6T6e6f6i7[8t9T!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^Q+T%aQ/c*Oo4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!U$yi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>YQ*c$zU*l$|*Z*oQ+U%bQ0W*m#f=q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n=r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hQ=w>TQ=x>UQ=y>VR=z>W!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hnoOXst!Z#d%m&r&t&u&w,s,x2[2_S*f${*YQ-R'OQ-S'QR4i/y%[%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q,U&]Q1h,WQ5s1gR8h5tV*n$|*Z*oU*n$|*Z*oT5z1o5{S0P*i/nQ4w0]T8S4z:]Q+j%xQ0V*lQ1O+kQ1u,aQ6W1vQ8v6XQ:c8wR;^:d!U%Oi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Yx*R$v)e*S*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>OS0`*t0a#f<o#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<p<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!d=S(u)c*[*e.j.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[`=T3}7c7f7j9h:t:w;yS=_.l3iT=`7e9k!U%Qi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y|*T$v)e*U*t+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>OS0b*u0c#f<q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!h=U(u)c*[*e.k.l.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[d=V3}7d7e7j9h9i:t:u:w;yS=a.m3jT=b7f9lrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q&f!UR,p&ornOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R&f!UQ,Y&^R1d,RsnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q1p,_S6R1s1tU8p6P6Q6US:_8r8sS;Y:^:aQ;m;ZR;w;nQ&m!VR,i&iR6_1|R:f8yW&Q|&V&W,OR1Z+vQ&r!WR,s&sR,y&xT2],x2_R,}&yQ,|&yR2f,}Q'y!{R-y'ySsOtQ#dXT%ps#dQ#OTR'{#OQ#RUR'}#RQ){$uR/`){Q#UVR(Q#UQ#XWU(W#X(X.QQ(X#YR.Q(YQ-^'YR2r-^Q.u(yS3m.u3nR3n.vQ-e'`R2v-eY!rQ'`-e1o5{R'j!rQ/Q)eR4S/QU#_W%h*YU(_#_(`.RQ(`#`R.R(ZQ-a']R2t-at`OXst!V!Z#d%m&i&k&r&t&u&w,s,x2[2_S#hZ%eU#r`#h.[R.[(jQ(k#jQ.X(gW.a(k.X3X7RQ3X.YR7R3YQ)n$lR/W)nQ$phR)t$pQ$`cU)a$`-|<jQ-|<WR<j)qQ/q*]W4c/q4d7t9sU4d/r/s/tS7t4e4fR9s7u$e*Q$v(u)c)e*[*e*t*u+Q+R+V.l.m.o.p.q/_/g/i/k/v/|0d0e0v1e3f3g3h3}4R4[4g4h4l4|5O5R5S5W5r7]7^7_7`7e7f7h7i7j7p7w7z8U8X8Z9h9i9j9t9|:R:S:t:u:v:w:x:};R;e;j;v;y=p=}>O>Z>[Q/z*eU4k/z4m7xQ4m/|R7x4lS*o$|*ZR0Y*ox*S$v)e*t*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>O!d.j(u)c*[*e.l.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/h*S.j7ca7c3}7e7f7j9h:t:w;yQ0a*tQ3i.lU4}0a3i9kR9k7e|*U$v)e*t*u+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>O!h.k(u)c*[*e.l.m.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/j*U.k7de7d3}7e7f7j9h9i:t:u:w;yQ0c*uQ3j.mU5P0c3j9lR9l7fQ*z%UR0g*zQ5]0vR8Y5]Q+_%kR0u+_Q5v1jS8j5v:[R:[8kQ,[&_R1m,[Q5{1oR8m5{Q1{,fS6]1{8zR8z6_Q1U+rW5h1U5j8a:VQ5j1XQ8a5iR:V8bQ+w&QR1[+wQ2_,xR6m2_YrOXst#dQ&v!ZQ+a%mQ,r&rQ,t&tQ,u&uQ,w&wQ2Y,sS2],x2_R6l2[Q%opQ&z!_Q&}!aQ'P!bQ'R!cQ'q!uQ+`%lQ+l%zQ,Q&XQ,h&mQ-P&|W-p'k's't'wQ-w'oQ0X*nQ1P+mQ1c,PS2O,i,lQ2g-OQ2h-RQ2i-SQ2}-oW3P-r-s-v-xQ5a1QQ5m1_Q5q1eQ6V1uQ6a2QQ6k2ZU6z3O3R3UQ6}3SQ8]5bQ8e5oQ8g5rQ8l5zQ8u6WQ8{6`S9[6{7PQ9^7OQ:W8cQ:b8vQ:g8|Q:n9]Q;U:XQ;]:cQ;a:oQ;l;VR;o;^Q%zyQ'd!iQ'o!uU+m%{%|%}Q-W'VU-k'e'f'gS-o'k'uQ0Q*jS1Q+n+oQ2o-YS2{-l-mQ3S-tS4p0R0UQ5b1RQ6v2uQ6y2|Q7O3TU7{4r4s4vQ9z7}R;O9{S$wi>PR*{%VU%Ui%V>PR0f*yQ$viS(u#v+iS)c$b$cQ)e$dQ*[$xS*e${*YQ*t%OQ*u%QQ+Q%^Q+R%_Q+V%cQ.l<oQ.m<qQ.o<uQ.p<wQ.q<yQ/_)yQ/g*RQ/i*TQ/k*VQ/v*aS/|*g/mQ0d*wQ0e*xl0v+f,V.f1i1q3c6S7W8q9b:`:r;[;dQ1e,SQ3f=SQ3g=UQ3h=XS3}<l<mQ4R/PS4[/d4^Q4g/xQ4h/yQ4l/{Q4|0`Q5O0bQ5R0iQ5S0jQ5W0oQ5r1fQ7]=]Q7^=_Q7_=aQ7`=cQ7e<pQ7f<rQ7h<vQ7i<xQ7j<zQ7p4_Q7w4jQ7z4oQ8U5QQ8X5[Q8Z5_Q9h=YQ9i=TQ9j=VQ9t7vQ9|8QQ:R8VQ:S8[Q:t=^Q:u=`Q:v=bQ:w=dQ:x9pQ:}9yQ;R:PQ;e=gQ;j;QQ;v;kQ;y=hQ=p>PQ=}>XQ>O>YQ>Z>]R>[>^Q+O%]Q.n<sR7g<tnpOXst!Z#d%m&r&t&u&w,s,x2[2_Q!fPS#fZ#oQ&|!`W'h!o*i0]4zQ(P#SQ)Q#{Q)r$nS,l&k&nQ,q&oQ-O&{S-T'T/nQ-g'bQ.x)OQ/[)sQ0s+]Q0y+gQ2W,pQ2y-iQ3a.gQ4W/VQ5U0lQ6Q1rQ6c2SQ6d2TQ6h2VQ6j2XQ6o2aQ7Z3dQ7m4TQ8s6TQ9P6eQ9Q6fQ9S6iQ9f7[Q:a8tR:k9T#[cOPXZst!Z!`!o#d#o#{%m&k&n&o&r&t&u&w&{'T'b)O*i+]+g,p,s,x-i.g/n0]0l1r2S2T2V2X2[2_2a3d4z6T6e6f6i7[8t9TQ#YWQ#eYQ%quQ%svS%uw!gS(S#W(VQ(Y#ZQ(t#uQ(y#xQ)R$OQ)S$PQ)T$QQ)U$RQ)V$SQ)W$TQ)X$UQ)Y$VQ)Z$WQ)[$XQ)^$ZQ)`$_Q)b$aQ)g$eW)q$n)s/V4TQ+d%tQ+x&RS-Z'X2pQ-x'rS-}(T.PQ.S(]Q.U(dQ.s(xQ.v(zQ.z<UQ.|<XQ.}<YQ/O<]Q/b)}Q0p+XQ2k-UQ2n-XQ3O-qQ3V.VQ3k.tQ3p<^Q3q<_Q3r<`Q3s<aQ3t<bQ3u<cQ3v<dQ3w<eQ3x<fQ3y<gQ3z<hQ3{.{Q3|<kQ4P<nQ4Q<{Q4X<iQ5X0rQ5c1SQ6u=OQ6{3QQ7Q3WQ7a3lQ7b=PQ7k=RQ7l=ZQ8k5wQ9X6sQ9]6|Q9g=[Q9m=eQ9n=fQ:o9_Q;W:ZQ;`:mQ<W#SR=v>SR#[WR'Z!el!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}S'V!e-]U*j$|*Z*oS-Y'W'_S0U*k*qQ0^*rQ2u-cQ4v0[R4{0_R({#xQ!fQT-d'`-e]!qQ!r'`-e1o5{Q#p]R'i<VR)f$dY!uQ'`-e1o5{Q'k!rS'u!v!yS'w!z5}S-t'l'mQ-v'nR3T-uT#kZ%eS#jZ%eS%km,oU(g#h#i#lS.Y(h(iQ.^(jQ0t+^Q3Y.ZU3Z.[.]._S7S3[3]R9`7Td#^W#W#Z%h(T(^*Y+Z.T/mr#gZm#h#i#l%e(h(i(j+^.Z.[.]._3[3]7TS*]$x*bQ/t*^Q2U,oQ2l-VQ4`/pQ6q2dQ7s4aQ9W6rT=m'X+[V#aW%h*YU#`W%h*YS(U#W(^U(Z#Z+Z/mS-['X+[T.O(T.TV'^!e%i*ZQ$lfR)x$qT)m$l)nR4V/UT*_$x*bT*h${*YQ0w+fQ1g,VQ3_.fQ5t1iQ6P1qQ7X3cQ8r6SQ9c7WQ:^8qQ:p9bQ;Z:`Q;c:rQ;n;[R;q;dnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&l!VR,h&itmOXst!U!V!Z#d%m&i&r&t&u&w,s,x2[2_R,o&oT%lm,oR1k,XR,g&gQ&U|S+}&V&WR1^,OR+s&PT&p!W&sT&q!W&sT2^,x2_",
        nodeNames: "\u26a0 ArithOp ArithOp ?. JSXStartTag LineComment BlockComment Script Hashbang ExportDeclaration export Star as VariableName String Escape from ; default FunctionDeclaration async function VariableDefinition > < TypeParamList in out const TypeDefinition extends ThisType this LiteralType ArithOp Number BooleanLiteral TemplateType InterpolationEnd Interpolation InterpolationStart NullType null VoidType void TypeofType typeof MemberExpression . PropertyName [ TemplateString Escape Interpolation super RegExp ] ArrayExpression Spread , } { ObjectExpression Property async get set PropertyDefinition Block : NewTarget new NewExpression ) ( ArgList UnaryExpression delete LogicOp BitOp YieldExpression yield AwaitExpression await ParenthesizedExpression ClassExpression class ClassBody MethodDeclaration Decorator @ MemberExpression PrivatePropertyName CallExpression TypeArgList CompareOp < declare Privacy static abstract override PrivatePropertyDefinition PropertyDeclaration readonly accessor Optional TypeAnnotation Equals StaticBlock FunctionExpression ArrowFunction ParamList ParamList ArrayPattern ObjectPattern PatternProperty Privacy readonly Arrow MemberExpression BinaryExpression ArithOp ArithOp ArithOp ArithOp BitOp CompareOp instanceof satisfies CompareOp BitOp BitOp BitOp LogicOp LogicOp ConditionalExpression LogicOp LogicOp AssignmentExpression UpdateOp PostfixExpression CallExpression InstantiationExpression TaggedTemplateExpression DynamicImport import ImportMeta JSXElement JSXSelfCloseEndTag JSXSelfClosingTag JSXIdentifier JSXBuiltin JSXIdentifier JSXNamespacedName JSXMemberExpression JSXSpreadAttribute JSXAttribute JSXAttributeValue JSXEscape JSXEndTag JSXOpenTag JSXFragmentTag JSXText JSXEscape JSXStartCloseTag JSXCloseTag PrefixCast < ArrowFunction TypeParamList SequenceExpression InstantiationExpression KeyofType keyof UniqueType unique ImportType InferredType infer TypeName ParenthesizedType FunctionSignature ParamList NewSignature IndexedType TupleType Label ArrayType ReadonlyType ObjectType MethodType PropertyType IndexSignature PropertyDefinition CallSignature TypePredicate asserts is NewSignature new UnionType LogicOp IntersectionType LogicOp ConditionalType ParameterizedType ClassDeclaration abstract implements type VariableDeclaration let var using TypeAliasDeclaration InterfaceDeclaration interface EnumDeclaration enum EnumBody NamespaceDeclaration namespace module AmbientDeclaration declare GlobalDeclaration global ClassDeclaration ClassBody AmbientFunctionDeclaration ExportGroup VariableName VariableName ImportDeclaration defer ImportGroup ForStatement for ForSpec ForInSpec ForOfSpec of WhileStatement while WithStatement with DoStatement do IfStatement if else SwitchStatement switch SwitchBody CaseLabel case DefaultLabel TryStatement try CatchClause catch FinallyClause finally ReturnStatement return ThrowStatement throw BreakStatement break ContinueStatement continue DebuggerStatement debugger LabeledStatement ExpressionStatement SingleExpression SingleClassItem",
        maxTerm: 380,
        context: Is,
        nodeProps: [
          ["isolate", -8, 5, 6, 14, 37, 39, 51, 53, 55, ""],
          ["group", -26, 9, 17, 19, 68, 207, 211, 215, 216, 218, 221, 224, 234, 237, 243, 245, 247, 249, 252, 258, 264, 266, 268, 270, 272, 274, 275, "Statement", -34, 13, 14, 32, 35, 36, 42, 51, 54, 55, 57, 62, 70, 72, 76, 80, 82, 84, 85, 110, 111, 120, 121, 136, 139, 141, 142, 143, 144, 145, 147, 148, 167, 169, 171, "Expression", -23, 31, 33, 37, 41, 43, 45, 173, 175, 177, 178, 180, 181, 182, 184, 185, 186, 188, 189, 190, 201, 203, 205, 206, "Type", -3, 88, 103, 109, "ClassItem"],
          ["openedBy", 23, "<", 38, "InterpolationStart", 56, "[", 60, "{", 73, "(", 160, "JSXStartCloseTag"],
          ["closedBy", -2, 24, 168, ">", 40, "InterpolationEnd", 50, "]", 61, "}", 74, ")", 165, "JSXEndTag"]
        ],
        propSources: [Es],
        skippedNodes: [0, 5, 6, 278],
        repeatNodeCount: 37,
        tokenData: "$Fq07[R!bOX%ZXY+gYZ-yZ[+g[]%Z]^.c^p%Zpq+gqr/mrs3cst:_tuEruvJSvwLkwx! Yxy!'iyz!(sz{!)}{|!,q|}!.O}!O!,q!O!P!/Y!P!Q!9j!Q!R#:O!R![#<_![!]#I_!]!^#Jk!^!_#Ku!_!`$![!`!a$$v!a!b$*T!b!c$,r!c!}Er!}#O$-|#O#P$/W#P#Q$4o#Q#R$5y#R#SEr#S#T$7W#T#o$8b#o#p$<r#p#q$=h#q#r$>x#r#s$@U#s$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$I|Er$I|$I}$Dk$I}$JO$Dk$JO$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr(n%d_$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z&j&hT$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c&j&zP;=`<%l&c'|'U]$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!b(SU(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!b(iP;=`<%l'}'|(oP;=`<%l&}'[(y]$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(rp)wU(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)rp*^P;=`<%l)r'[*dP;=`<%l(r#S*nX(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g#S+^P;=`<%l*g(n+dP;=`<%l%Z07[+rq$i&j(Wp(Z!b'|0/lOX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p$f%Z$f$g+g$g#BY%Z#BY#BZ+g#BZ$IS%Z$IS$I_+g$I_$JT%Z$JT$JU+g$JU$KV%Z$KV$KW+g$KW&FU%Z&FU&FV+g&FV;'S%Z;'S;=`+a<%l?HT%Z?HT?HU+g?HUO%Z07[.ST(X#S$i&j'}0/lO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c07[.n_$i&j(Wp(Z!b'}0/lOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)3p/x`$i&j!p),Q(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW1V`#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`2X!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW2d_#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At3l_(V':f$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k(^4r_$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k&z5vX$i&jOr5qrs6cs!^5q!^!_6y!_#o5q#o#p6y#p;'S5q;'S;=`7h<%lO5q&z6jT$d`$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c`6|TOr6yrs7]s;'S6y;'S;=`7b<%lO6y`7bO$d``7eP;=`<%l6y&z7kP;=`<%l5q(^7w]$d`$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!r8uZ(Z!bOY8pYZ6yZr8prs9hsw8pwx6yx#O8p#O#P6y#P;'S8p;'S;=`:R<%lO8p!r9oU$d`(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!r:UP;=`<%l8p(^:[P;=`<%l4k%9[:hh$i&j(Wp(Z!bOY%ZYZ&cZq%Zqr<Srs&}st%ZtuCruw%Zwx(rx!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr(r<__WS$i&j(Wp(Z!bOY<SYZ&cZr<Srs=^sw<Swx@nx!^<S!^!_Bm!_#O<S#O#P>`#P#o<S#o#pBm#p;'S<S;'S;=`Cl<%lO<S(Q=g]WS$i&j(Z!bOY=^YZ&cZw=^wx>`x!^=^!^!_?q!_#O=^#O#P>`#P#o=^#o#p?q#p;'S=^;'S;=`@h<%lO=^&n>gXWS$i&jOY>`YZ&cZ!^>`!^!_?S!_#o>`#o#p?S#p;'S>`;'S;=`?k<%lO>`S?XSWSOY?SZ;'S?S;'S;=`?e<%lO?SS?hP;=`<%l?S&n?nP;=`<%l>`!f?xWWS(Z!bOY?qZw?qwx?Sx#O?q#O#P?S#P;'S?q;'S;=`@b<%lO?q!f@eP;=`<%l?q(Q@kP;=`<%l=^'`@w]WS$i&j(WpOY@nYZ&cZr@nrs>`s!^@n!^!_Ap!_#O@n#O#P>`#P#o@n#o#pAp#p;'S@n;'S;=`Bg<%lO@ntAwWWS(WpOYApZrAprs?Ss#OAp#O#P?S#P;'SAp;'S;=`Ba<%lOAptBdP;=`<%lAp'`BjP;=`<%l@n#WBvYWS(Wp(Z!bOYBmZrBmrs?qswBmwxApx#OBm#O#P?S#P;'SBm;'S;=`Cf<%lOBm#WCiP;=`<%lBm(rCoP;=`<%l<S%9[C}i$i&j(o%1l(Wp(Z!bOY%ZYZ&cZr%Zrs&}st%ZtuCruw%Zwx(rx!Q%Z!Q![Cr![!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr%9[EoP;=`<%lCr07[FRk$i&j(Wp(Z!b$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr+dHRk$i&j(Wp(Z!b$]#tOY%ZYZ&cZr%Zrs&}st%ZtuGvuw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Gv![!^%Z!^!_*g!_!c%Z!c!}Gv!}#O%Z#O#P&c#P#R%Z#R#SGv#S#T%Z#T#oGv#o#p*g#p$g%Z$g;'SGv;'S;=`Iv<%lOGv+dIyP;=`<%lGv07[JPP;=`<%lEr(KWJ_`$i&j(Wp(Z!b#p(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWKl_$i&j$Q(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,#xLva(z+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sv%ZvwM{wx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWNW`$i&j#z(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At! c_(Y';W$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b'l!!i_$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b&z!#mX$i&jOw!#hwx6cx!^!#h!^!_!$Y!_#o!#h#o#p!$Y#p;'S!#h;'S;=`!$r<%lO!#h`!$]TOw!$Ywx7]x;'S!$Y;'S;=`!$l<%lO!$Y`!$oP;=`<%l!$Y&z!$uP;=`<%l!#h'l!%R]$d`$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r!Q!&PZ(WpOY!%zYZ!$YZr!%zrs!$Ysw!%zwx!&rx#O!%z#O#P!$Y#P;'S!%z;'S;=`!']<%lO!%z!Q!&yU$d`(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)r!Q!'`P;=`<%l!%z'l!'fP;=`<%l!!b/5|!'t_!l/.^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#&U!)O_!k!Lf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z-!n!*[b$i&j(Wp(Z!b(U%&f#q(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rxz%Zz{!+d{!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW!+o`$i&j(Wp(Z!b#n(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;x!,|`$i&j(Wp(Z!br+4YOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,$U!.Z_!]+Jf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!/ec$i&j(Wp(Z!b!Q.2^OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!0p!P!Q%Z!Q![!3Y![!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!0ya$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!2O!P!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!2Z_![!L^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!3eg$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!3Y![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S!3Y#S#X%Z#X#Y!4|#Y#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!5Vg$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx{%Z{|!6n|}%Z}!O!6n!O!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!6wc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!8_c$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!9uf$i&j(Wp(Z!b#o(ChOY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcxz!;Zz{#-}{!P!;Z!P!Q#/d!Q!^!;Z!^!_#(i!_!`#7S!`!a#8i!a!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z?O!;fb$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z>^!<w`$i&j(Z!b!X7`OY!<nYZ&cZw!<nwx!=yx!P!<n!P!Q!Eq!Q!^!<n!^!_!Gr!_!}!<n!}#O!KS#O#P!Dy#P#o!<n#o#p!Gr#p;'S!<n;'S;=`!L]<%lO!<n<z!>Q^$i&j!X7`OY!=yYZ&cZ!P!=y!P!Q!>|!Q!^!=y!^!_!@c!_!}!=y!}#O!CW#O#P!Dy#P#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!?Td$i&j!X7`O!^&c!_#W&c#W#X!>|#X#Z&c#Z#[!>|#[#]&c#]#^!>|#^#a&c#a#b!>|#b#g&c#g#h!>|#h#i&c#i#j!>|#j#k!>|#k#m&c#m#n!>|#n#o&c#p;'S&c;'S;=`&w<%lO&c7`!@hX!X7`OY!@cZ!P!@c!P!Q!AT!Q!}!@c!}#O!Ar#O#P!Bq#P;'S!@c;'S;=`!CQ<%lO!@c7`!AYW!X7`#W#X!AT#Z#[!AT#]#^!AT#a#b!AT#g#h!AT#i#j!AT#j#k!AT#m#n!AT7`!AuVOY!ArZ#O!Ar#O#P!B[#P#Q!@c#Q;'S!Ar;'S;=`!Bk<%lO!Ar7`!B_SOY!ArZ;'S!Ar;'S;=`!Bk<%lO!Ar7`!BnP;=`<%l!Ar7`!BtSOY!@cZ;'S!@c;'S;=`!CQ<%lO!@c7`!CTP;=`<%l!@c<z!C][$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#O!CW#O#P!DR#P#Q!=y#Q#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DWX$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DvP;=`<%l!CW<z!EOX$i&jOY!=yYZ&cZ!^!=y!^!_!@c!_#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!EnP;=`<%l!=y>^!Ezl$i&j(Z!b!X7`OY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#W&}#W#X!Eq#X#Z&}#Z#[!Eq#[#]&}#]#^!Eq#^#a&}#a#b!Eq#b#g&}#g#h!Eq#h#i&}#i#j!Eq#j#k!Eq#k#m&}#m#n!Eq#n#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}8r!GyZ(Z!b!X7`OY!GrZw!Grwx!@cx!P!Gr!P!Q!Hl!Q!}!Gr!}#O!JU#O#P!Bq#P;'S!Gr;'S;=`!J|<%lO!Gr8r!Hse(Z!b!X7`OY'}Zw'}x#O'}#P#W'}#W#X!Hl#X#Z'}#Z#[!Hl#[#]'}#]#^!Hl#^#a'}#a#b!Hl#b#g'}#g#h!Hl#h#i'}#i#j!Hl#j#k!Hl#k#m'}#m#n!Hl#n;'S'};'S;=`(f<%lO'}8r!JZX(Z!bOY!JUZw!JUwx!Arx#O!JU#O#P!B[#P#Q!Gr#Q;'S!JU;'S;=`!Jv<%lO!JU8r!JyP;=`<%l!JU8r!KPP;=`<%l!Gr>^!KZ^$i&j(Z!bOY!KSYZ&cZw!KSwx!CWx!^!KS!^!_!JU!_#O!KS#O#P!DR#P#Q!<n#Q#o!KS#o#p!JU#p;'S!KS;'S;=`!LV<%lO!KS>^!LYP;=`<%l!KS>^!L`P;=`<%l!<n=l!Ll`$i&j(Wp!X7`OY!LcYZ&cZr!Lcrs!=ys!P!Lc!P!Q!Mn!Q!^!Lc!^!_# o!_!}!Lc!}#O#%P#O#P!Dy#P#o!Lc#o#p# o#p;'S!Lc;'S;=`#&Y<%lO!Lc=l!Mwl$i&j(Wp!X7`OY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#W(r#W#X!Mn#X#Z(r#Z#[!Mn#[#](r#]#^!Mn#^#a(r#a#b!Mn#b#g(r#g#h!Mn#h#i(r#i#j!Mn#j#k!Mn#k#m(r#m#n!Mn#n#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r8Q# vZ(Wp!X7`OY# oZr# ors!@cs!P# o!P!Q#!i!Q!}# o!}#O#$R#O#P!Bq#P;'S# o;'S;=`#$y<%lO# o8Q#!pe(Wp!X7`OY)rZr)rs#O)r#P#W)r#W#X#!i#X#Z)r#Z#[#!i#[#])r#]#^#!i#^#a)r#a#b#!i#b#g)r#g#h#!i#h#i)r#i#j#!i#j#k#!i#k#m)r#m#n#!i#n;'S)r;'S;=`*Z<%lO)r8Q#$WX(WpOY#$RZr#$Rrs!Ars#O#$R#O#P!B[#P#Q# o#Q;'S#$R;'S;=`#$s<%lO#$R8Q#$vP;=`<%l#$R8Q#$|P;=`<%l# o=l#%W^$i&j(WpOY#%PYZ&cZr#%Prs!CWs!^#%P!^!_#$R!_#O#%P#O#P!DR#P#Q!Lc#Q#o#%P#o#p#$R#p;'S#%P;'S;=`#&S<%lO#%P=l#&VP;=`<%l#%P=l#&]P;=`<%l!Lc?O#&kn$i&j(Wp(Z!b!X7`OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#W%Z#W#X#&`#X#Z%Z#Z#[#&`#[#]%Z#]#^#&`#^#a%Z#a#b#&`#b#g%Z#g#h#&`#h#i%Z#i#j#&`#j#k#&`#k#m%Z#m#n#&`#n#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z9d#(r](Wp(Z!b!X7`OY#(iZr#(irs!Grsw#(iwx# ox!P#(i!P!Q#)k!Q!}#(i!}#O#+`#O#P!Bq#P;'S#(i;'S;=`#,`<%lO#(i9d#)th(Wp(Z!b!X7`OY*gZr*grs'}sw*gwx)rx#O*g#P#W*g#W#X#)k#X#Z*g#Z#[#)k#[#]*g#]#^#)k#^#a*g#a#b#)k#b#g*g#g#h#)k#h#i*g#i#j#)k#j#k#)k#k#m*g#m#n#)k#n;'S*g;'S;=`+Z<%lO*g9d#+gZ(Wp(Z!bOY#+`Zr#+`rs!JUsw#+`wx#$Rx#O#+`#O#P!B[#P#Q#(i#Q;'S#+`;'S;=`#,Y<%lO#+`9d#,]P;=`<%l#+`9d#,cP;=`<%l#(i?O#,o`$i&j(Wp(Z!bOY#,fYZ&cZr#,frs!KSsw#,fwx#%Px!^#,f!^!_#+`!_#O#,f#O#P!DR#P#Q!;Z#Q#o#,f#o#p#+`#p;'S#,f;'S;=`#-q<%lO#,f?O#-tP;=`<%l#,f?O#-zP;=`<%l!;Z07[#.[b$i&j(Wp(Z!b(O0/l!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z07[#/o_$i&j(Wp(Z!bT0/lOY#/dYZ&cZr#/drs#0nsw#/dwx#4Ox!^#/d!^!_#5}!_#O#/d#O#P#1p#P#o#/d#o#p#5}#p;'S#/d;'S;=`#6|<%lO#/d06j#0w]$i&j(Z!bT0/lOY#0nYZ&cZw#0nwx#1px!^#0n!^!_#3R!_#O#0n#O#P#1p#P#o#0n#o#p#3R#p;'S#0n;'S;=`#3x<%lO#0n05W#1wX$i&jT0/lOY#1pYZ&cZ!^#1p!^!_#2d!_#o#1p#o#p#2d#p;'S#1p;'S;=`#2{<%lO#1p0/l#2iST0/lOY#2dZ;'S#2d;'S;=`#2u<%lO#2d0/l#2xP;=`<%l#2d05W#3OP;=`<%l#1p01O#3YW(Z!bT0/lOY#3RZw#3Rwx#2dx#O#3R#O#P#2d#P;'S#3R;'S;=`#3r<%lO#3R01O#3uP;=`<%l#3R06j#3{P;=`<%l#0n05x#4X]$i&j(WpT0/lOY#4OYZ&cZr#4Ors#1ps!^#4O!^!_#5Q!_#O#4O#O#P#1p#P#o#4O#o#p#5Q#p;'S#4O;'S;=`#5w<%lO#4O00^#5XW(WpT0/lOY#5QZr#5Qrs#2ds#O#5Q#O#P#2d#P;'S#5Q;'S;=`#5q<%lO#5Q00^#5tP;=`<%l#5Q05x#5zP;=`<%l#4O01p#6WY(Wp(Z!bT0/lOY#5}Zr#5}rs#3Rsw#5}wx#5Qx#O#5}#O#P#2d#P;'S#5};'S;=`#6v<%lO#5}01p#6yP;=`<%l#5}07[#7PP;=`<%l#/d)3h#7ab$i&j$Q(Ch(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;ZAt#8vb$Z#t$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z'Ad#:Zp$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#U%Z#U#V#?i#V#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#d#Bq#d#l%Z#l#m#Es#m#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#<jk$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#>j_$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#?rd$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#A]f$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Bzc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Dbe$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#E|g$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Gpi$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x#Il_!g$b$i&j$O)Lv(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)[#Jv_al$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f#LS^h#)`#R-<U(Wp(Z!b$n7`OY*gZr*grs'}sw*gwx)rx!P*g!P!Q#MO!Q!^*g!^!_#Mt!_!`$ f!`#O*g#P;'S*g;'S;=`+Z<%lO*g(n#MXX$k&j(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El#M}Z#r(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx!_*g!_!`#Np!`#O*g#P;'S*g;'S;=`+Z<%lO*g(El#NyX$Q(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El$ oX#s(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g*)x$!ga#`*!Y$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`!a$#l!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(K[$#w_#k(Cl$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x$%Vag!*r#s(Ch$f#|$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`$&[!`!a$'f!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$&g_#s(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$'qa#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`!a$(v!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$)R`#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(Kd$*`a(r(Ct$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!a%Z!a!b$+e!b#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$+p`$i&j#{(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z%#`$,}_!|$Ip$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f$.X_!S0,v$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(n$/]Z$i&jO!^$0O!^!_$0f!_#i$0O#i#j$0k#j#l$0O#l#m$2^#m#o$0O#o#p$0f#p;'S$0O;'S;=`$4i<%lO$0O(n$0VT_#S$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c#S$0kO_#S(n$0p[$i&jO!Q&c!Q![$1f![!^&c!_!c&c!c!i$1f!i#T&c#T#Z$1f#Z#o&c#o#p$3|#p;'S&c;'S;=`&w<%lO&c(n$1kZ$i&jO!Q&c!Q![$2^![!^&c!_!c&c!c!i$2^!i#T&c#T#Z$2^#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$2cZ$i&jO!Q&c!Q![$3U![!^&c!_!c&c!c!i$3U!i#T&c#T#Z$3U#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$3ZZ$i&jO!Q&c!Q![$0O![!^&c!_!c&c!c!i$0O!i#T&c#T#Z$0O#Z#o&c#p;'S&c;'S;=`&w<%lO&c#S$4PR!Q![$4Y!c!i$4Y#T#Z$4Y#S$4]S!Q![$4Y!c!i$4Y#T#Z$4Y#q#r$0f(n$4lP;=`<%l$0O#1[$4z_!Y#)l$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$6U`#x(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;p$7c_$i&j(Wp(Z!b(a+4QOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$8qk$i&j(Wp(Z!b(T,2j$_#t(e$I[OY%ZYZ&cZr%Zrs&}st%Ztu$8buw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$8b![!^%Z!^!_*g!_!c%Z!c!}$8b!}#O%Z#O#P&c#P#R%Z#R#S$8b#S#T%Z#T#o$8b#o#p*g#p$g%Z$g;'S$8b;'S;=`$<l<%lO$8b+d$:qk$i&j(Wp(Z!b$_#tOY%ZYZ&cZr%Zrs&}st%Ztu$:fuw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$:f![!^%Z!^!_*g!_!c%Z!c!}$:f!}#O%Z#O#P&c#P#R%Z#R#S$:f#S#T%Z#T#o$:f#o#p*g#p$g%Z$g;'S$:f;'S;=`$<f<%lO$:f+d$<iP;=`<%l$:f07[$<oP;=`<%l$8b#Jf$<{X!_#Hb(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g,#x$=sa(y+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p#q$+e#q;'S%Z;'S;=`+a<%lO%Z)>v$?V_!^(CdvBr$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z?O$@a_!q7`$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$Aq|$i&j(Wp(Z!b'|0/l$]#t(T,2j(e$I[OX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr07[$D|k$i&j(Wp(Z!b'}0/l$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr",
        tokenizers: [xs, qs, ms, Vs, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, ps, new Bs("$S~RRtu[#O#Pg#S#T#|~_P#o#pb~gOx~~jVO#i!P#i#j!U#j#l!P#l#m!q#m;'S!P;'S;=`#v<%lO!P~!UO!U~~!XS!Q![!e!c!i!e#T#Z!e#o#p#Z~!hR!Q![!q!c!i!q#T#Z!q~!tR!Q![!}!c!i!}#T#Z!}~#QR!Q![!P!c!i!P#T#Z!P~#^R!Q![#g!c!i#g#T#Z#g~#jS!Q![#g!c!i#g#T#Z#g#q#r!P~#yP;=`<%l!P~$RO(c~~", 141, 340), new Bs("j~RQYZXz{^~^O(Q~~aP!P!Qd~iO(R~~", 25, 323)],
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
          get: ss => zs[ss] || -1
        }, {
          term: 343,
          get: ss => Ys[ss] || -1
        }, {
          term: 95,
          get: ss => gs[ss] || -1
        }],
        tokenPrec: 15201
      });
    var Ws = fs(54172),
      Xs = fs(54147),
      Rs = fs(54156),
      Ps = fs(54143);
    const os = [(0, Ps.s)("function ${name}(${params}) {\n\t${}\n}", {
        label: "function",
        detail: "definition",
        type: "keyword"
      }), (0, Ps.s)("for (let ${index} = 0; ${index} < ${bound}; ${index}++) {\n\t${}\n}", {
        label: "for",
        detail: "loop",
        type: "keyword"
      }), (0, Ps.s)("for (let ${name} of ${collection}) {\n\t${}\n}", {
        label: "for",
        detail: "of loop",
        type: "keyword"
      }), (0, Ps.s)("do {\n\t${}\n} while (${})", {
        label: "do",
        detail: "loop",
        type: "keyword"
      }), (0, Ps.s)("while (${}) {\n\t${}\n}", {
        label: "while",
        detail: "loop",
        type: "keyword"
      }), (0, Ps.s)("try {\n\t${}\n} catch (${error}) {\n\t${}\n}", {
        label: "try",
        detail: "/ catch block",
        type: "keyword"
      }), (0, Ps.s)("if (${}) {\n\t${}\n}", {
        label: "if",
        detail: "block",
        type: "keyword"
      }), (0, Ps.s)("if (${}) {\n\t${}\n} else {\n\t${}\n}", {
        label: "if",
        detail: "/ else block",
        type: "keyword"
      }), (0, Ps.s)("class ${name} {\n\tconstructor(${params}) {\n\t\t${}\n\t}\n}", {
        label: "class",
        detail: "definition",
        type: "keyword"
      }), (0, Ps.s)('import {${names}} from "${module}"\n${}', {
        label: "import",
        detail: "named",
        type: "keyword"
      }), (0, Ps.s)('import ${name} from "${module}"\n${}', {
        label: "import",
        detail: "default",
        type: "keyword"
      })],
      Ss = os.concat([(0, Ps.s)("interface ${name} {\n\t${}\n}", {
        label: "interface",
        detail: "definition",
        type: "keyword"
      }), (0, Ps.s)("type ${name} = ${type}", {
        label: "type",
        detail: "definition",
        type: "keyword"
      }), (0, Ps.s)("enum ${name} {\n\t${}\n}", {
        label: "enum",
        detail: "definition",
        type: "keyword"
      })]),
      sQ = new Ts.o,
      QQ = new Set(["Script", "Block", "FunctionExpression", "FunctionDeclaration", "ArrowFunction", "MethodDeclaration", "ForStatement"]);

    function fQ(ss) {
      return (Qs, fs) => {
        let Ts = Qs.node.getChild("VariableDefinition");
        return Ts && fs(Ts, ss), !0
      }
    }
    const TQ = ["FunctionDeclaration"],
      wQ = {
        FunctionDeclaration: fQ("function"),
        ClassDeclaration: fQ("class"),
        ClassExpression: () => !0,
        EnumDeclaration: fQ("constant"),
        TypeAliasDeclaration: fQ("type"),
        NamespaceDeclaration: fQ("namespace"),
        VariableDefinition(ss, Qs) {
          ss.matchContext(TQ) || Qs(ss, "variable")
        },
        TypeDefinition(ss, Qs) {
          Qs(ss, "type")
        },
        __proto__: null
      };

    function DQ(ss, Qs) {
      let fs = sQ.get(Qs);
      if (fs) return fs;
      let ws = [],
        Ds = !0;

      function Ks(Qs, fs) {
        let Ts = ss.sliceString(Qs.from, Qs.to);
        ws.push({
          label: Ts,
          type: fs
        })
      }
      return Qs.cursor(Ts.f.IncludeAnonymous).iterate((Qs => {
        if (Ds) Ds = !1;
        else if (Qs.name) {
          let ss = wQ[Qs.name];
          if (ss && ss(Qs, Ks) || QQ.has(Qs.name)) return !1
        } else if (Qs.to - Qs.from > 8192) {
          for (let fs of DQ(ss, Qs.node)) ws.push(fs);
          return !1
        }
      })), sQ.set(Qs, ws), ws
    }
    const KQ = /^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/,
      lQ = ["TemplateString", "String", "RegExp", "LineComment", "BlockComment", "VariableDefinition", "TypeDefinition", "Label", "PropertyDefinition", "PropertyName", "PrivatePropertyDefinition", "PrivatePropertyName", "JSXText", "JSXAttributeValue", "JSXOpenTag", "JSXCloseTag", "JSXSelfClosingTag", ".", "?."];

    function FQ(ss) {
      let Qs = (0, Ws.hb)(ss.state).resolveInner(ss.pos, -1);
      if (lQ.indexOf(Qs.name) > -1) return null;
      let fs = "VariableName" == Qs.name || Qs.to - Qs.from < 20 && KQ.test(ss.state.sliceDoc(Qs.from, Qs.to));
      if (!fs && !ss.explicit) return null;
      let Ts = [];
      for (let ws = Qs; ws; ws = ws.parent) QQ.has(ws.name) && (Ts = Ts.concat(DQ(ss.state.doc, ws)));
      return {
        options: Ts,
        from: fs ? Qs.from : ss.pos,
        validFor: KQ
      }
    }
    const vQ = Ws.e.define({
        name: "javascript",
        parser: bs.configure({
          props: [Ws.L.add({
            IfStatement: (0, Ws.k)({
              except: /^\s*({|else\b)/
            }),
            TryStatement: (0, Ws.k)({
              except: /^\s*({|catch\b|finally\b)/
            }),
            LabeledStatement: Ws.u,
            SwitchBody: ss => {
              let Qs = ss.textAfter,
                fs = /^\s*\}/.test(Qs),
                Ts = /^\s*(case|default)\b/.test(Qs);
              return ss.baseIndent + (fs ? 0 : Ts ? 1 : 2) * ss.unit
            },
            Block: (0, Ws.q)({
              closing: "}"
            }),
            ArrowFunction: ss => ss.baseIndent + ss.unit,
            "TemplateString BlockComment": () => null,
            "Statement Property": (0, Ws.k)({
              except: /^\s*{/
            }),
            JSXElement(ss) {
              let Qs = /^\s*<\//.test(ss.textAfter);
              return ss.lineIndent(ss.node.from) + (Qs ? 0 : ss.unit)
            },
            JSXEscape(ss) {
              let Qs = /\s*\}/.test(ss.textAfter);
              return ss.lineIndent(ss.node.from) + (Qs ? 0 : ss.unit)
            },
            "JSXOpenTag JSXSelfClosingTag": ss => ss.column(ss.node.from) + ss.unit
          }), Ws.B.add({
            "Block ClassBody SwitchBody EnumBody ObjectExpression ArrayExpression ObjectType": Ws.y,
            BlockComment: ss => ({
              from: ss.from + 2,
              to: ss.to - 2
            }),
            JSXElement(ss) {
              let Qs = ss.firstChild;
              if (!Qs || "JSXSelfClosingTag" == Qs.name) return null;
              let fs = ss.lastChild;
              return {
                from: Qs.to,
                to: fs.type.isError ? ss.to : fs.from
              }
            },
            "JSXSelfClosingTag JSXOpenTag"(ss) {
              var Qs;
              let fs = null === (Qs = ss.firstChild) || void 0 === Qs ? void 0 : Qs.nextSibling,
                Ts = ss.lastChild;
              return !fs || fs.type.isError ? null : {
                from: fs.to,
                to: Ts.type.isError ? ss.to : Ts.from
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
      UQ = {
        test: ss => /^JSX/.test(ss.name),
        facet: (0, Ws.p)({
          commentTokens: {
            block: {
              open: "{/*",
              close: "*/}"
            }
          }
        })
      },
      HQ = vQ.configure({
        dialect: "ts"
      }, "typescript"),
      aQ = vQ.configure({
        dialect: "jsx",
        props: [Ws.bb.add((ss => ss.isTop ? [UQ] : void 0))]
      }),
      BQ = vQ.configure({
        dialect: "jsx ts",
        props: [Ws.bb.add((ss => ss.isTop ? [UQ] : void 0))]
      }, "typescript");
    let OQ = ss => ({
      label: ss,
      type: "keyword"
    });
    const AQ = "break case const continue default delete export extends false finally in instanceof let new return static super switch this throw true typeof var yield".split(" ").map(OQ),
      MQ = AQ.concat(["declare", "implements", "private", "protected", "public"].map(OQ));

    function yQ() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        Qs = ss.jsx ? ss.typescript ? BQ : aQ : ss.typescript ? HQ : vQ,
        fs = ss.typescript ? Ss.concat(MQ) : os.concat(AQ);
      return new Ws.h(Qs, [vQ.data.of({
        autocomplete: (0, Ps.o)(lQ, (0, Ps.i)(fs))
      }), vQ.data.of({
        autocomplete: FQ
      }), ss.jsx ? NQ : []])
    }

    function eQ(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ss.length;
      for (let Ts = null === Qs || void 0 === Qs ? void 0 : Qs.firstChild; Ts; Ts = Ts.nextSibling)
        if ("JSXIdentifier" == Ts.name || "JSXBuiltin" == Ts.name || "JSXNamespacedName" == Ts.name || "JSXMemberExpression" == Ts.name) return ss.sliceString(Ts.from, Math.min(Ts.to, fs));
      return ""
    }
    const nQ = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      NQ = Rs.k.inputHandler.of(((ss, Qs, fs, Ts, ws) => {
        if ((nQ ? ss.composing : ss.compositionStarted) || ss.state.readOnly || Qs != fs || ">" != Ts && "/" != Ts || !vQ.isActiveAt(ss.state, Qs, -1)) return !1;
        let Ds = ws(),
          {
            state: Ks
          } = Ds,
          ls = Ks.changeByRange((ss => {
            var Qs;
            let fs, {
                head: ws
              } = ss,
              Ds = (0, Ws.hb)(Ks).resolveInner(ws - 1, -1);
            if ("JSXStartTag" == Ds.name && (Ds = Ds.parent), Ks.doc.sliceString(ws - 1, ws) != Ts || "JSXAttributeValue" == Ds.name && Ds.to > ws);
            else {
              if (">" == Ts && "JSXFragmentTag" == Ds.name) return {
                range: ss,
                changes: {
                  from: ws,
                  insert: "</>"
                }
              };
              if ("/" == Ts && "JSXStartCloseTag" == Ds.name) {
                let ss = Ds.parent,
                  Ts = ss.parent;
                if (Ts && ss.from == ws - 2 && ((fs = eQ(Ks.doc, Ts.firstChild, ws)) || "JSXFragmentTag" == (null === (Qs = Ts.firstChild) || void 0 === Qs ? void 0 : Qs.name))) {
                  let ss = `${fs}>`;
                  return {
                    range: Xs.l.cursor(ws + ss.length, -1),
                    changes: {
                      from: ws,
                      insert: ss
                    }
                  }
                }
              } else if (">" == Ts) {
                let Qs = function(ss) {
                  for (;;) {
                    if ("JSXOpenTag" == ss.name || "JSXSelfClosingTag" == ss.name || "JSXFragmentTag" == ss.name) return ss;
                    if ("JSXEscape" == ss.name || !ss.parent) return null;
                    ss = ss.parent
                  }
                }(Ds);
                if (Qs && "JSXOpenTag" == Qs.name && !/^\/?>|^<\//.test(Ks.doc.sliceString(ws, ws + 2)) && (fs = eQ(Ks.doc, Qs, ws))) return {
                  range: ss,
                  changes: {
                    from: ws,
                    insert: `</${fs}>`
                  }
                }
              }
            }
            return {
              range: ss
            }
          }));
        return !ls.changes.empty && (ss.dispatch([Ds, Ks.update(ls, {
          userEvent: "input.complete",
          scrollIntoView: !0
        })]), !0)
      }))
  },
  54172: (ss, Qs, fs) => {
    fs.d(Qs, {
      A: () => HQ,
      B: () => Ps,
      D: () => ys,
      E: () => rs,
      H: () => Is,
      L: () => xs,
      P: () => Xs,
      T: () => us,
      W: () => ts,
      Z: () => YQ,
      bb: () => Hs,
      c: () => GQ,
      cb: () => hQ,
      d: () => ps,
      e: () => Os,
      fb: () => Ms,
      h: () => Ls,
      hb: () => As,
      j: () => iQ,
      k: () => bs,
      m: () => dQ,
      p: () => Us,
      q: () => zs,
      u: () => gs,
      v: () => NQ,
      y: () => os
    });
    var Ts, ws = fs(54178),
      Ds = fs(54147),
      Ks = fs(54156),
      ls = fs(54184),
      Fs = fs(54161);
    const vs = new ws.j;

    function Us(ss) {
      return Ds.p.define({
        combine: ss ? Qs => Qs.concat(ss) : void 0
      })
    }
    const Hs = new ws.j;
    class as {
      constructor(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this.data = ss, this.name = Ts, Ds.n.prototype.hasOwnProperty("tree") || Object.defineProperty(Ds.n.prototype, "tree", {
          get() {
            return As(this)
          }
        }), this.parser = Qs, this.extension = [Zs.of(this), Ds.n.languageData.of(((ss, Qs, fs) => {
          let Ts = Bs(ss, Qs, fs),
            ws = Ts.type.prop(vs);
          if (!ws) return [];
          let Ds = ss.facet(ws),
            Ks = Ts.type.prop(Hs);
          if (Ks) {
            let ws = Ts.resolve(Qs - Ts.from, fs);
            for (let Qs of Ks)
              if (Qs.test(ws, ss)) {
                let fs = ss.facet(Qs.facet);
                return "replace" == Qs.type ? fs : fs.concat(Ds)
              }
          }
          return Ds
        }))].concat(fs)
      }
      isActiveAt(ss, Qs) {
        return Bs(ss, Qs, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1).type.prop(vs) == this.data
      }
      findRegions(ss) {
        let Qs = ss.facet(Zs);
        if ((null === Qs || void 0 === Qs ? void 0 : Qs.data) == this.data) return [{
          from: 0,
          to: ss.doc.length
        }];
        if (!Qs || !Qs.allowsNesting) return [];
        let fs = [],
          Ts = (ss, Qs) => {
            if (ss.prop(vs) == this.data) return void fs.push({
              from: Qs,
              to: Qs + ss.length
            });
            let Ds = ss.prop(ws.j.mounted);
            if (Ds) {
              if (Ds.tree.prop(vs) == this.data) {
                if (Ds.overlay)
                  for (let ss of Ds.overlay) fs.push({
                    from: ss.from + Qs,
                    to: ss.to + Qs
                  });
                else fs.push({
                  from: Qs,
                  to: Qs + ss.length
                });
                return
              }
              if (Ds.overlay) {
                let ss = fs.length;
                if (Ts(Ds.tree, Ds.overlay[0].from + Qs), fs.length > ss) return
              }
            }
            for (let fs = 0; fs < ss.children.length; fs++) {
              let Ds = ss.children[fs];
              Ds instanceof ws.x && Ts(Ds, ss.positions[fs] + Qs)
            }
          };
        return Ts(As(ss), 0), fs
      }
      get allowsNesting() {
        return !0
      }
    }

    function Bs(ss, Qs, fs) {
      let Ts = ss.facet(Zs),
        Ds = As(ss).topNode;
      if (!Ts || Ts.allowsNesting)
        for (let Ks = Ds; Ks; Ks = Ks.enter(Qs, fs, ws.f.ExcludeBuffers | ws.f.EnterBracketed)) Ks.type.isTop && (Ds = Ks);
      return Ds
    }
    as.setState = Ds.F.define();
    class Os extends as {
      constructor(ss, Qs, fs) {
        super(ss, Qs, [], fs), this.parser = Qs
      }
      static define(ss) {
        let Qs = Us(ss.languageData);
        return new Os(Qs, ss.parser.configure({
          props: [vs.add((ss => ss.isTop ? Qs : void 0))]
        }), ss.name)
      }
      configure(ss, Qs) {
        return new Os(this.data, this.parser.configure(ss), Qs || this.name)
      }
      get allowsNesting() {
        return this.parser.hasWrappers()
      }
    }

    function As(ss) {
      let Qs = ss.field(as.state, !1);
      return Qs ? Qs.tree : ws.x.empty
    }

    function Ms(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss.doc.length;
      var fs;
      return (null === (fs = ss.field(as.state, !1)) || void 0 === fs ? void 0 : fs.context.isDone(Qs)) || !1
    }

    function ys(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss.viewport.to,
        fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        Ts = function(ss, Qs) {
          let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
          var Ts;
          let ws = null === (Ts = ss.field(as.state, !1)) || void 0 === Ts ? void 0 : Ts.context;
          if (!ws) return null;
          let Ds = ws.viewport;
          ws.updateViewport({
            from: 0,
            to: Qs
          });
          let Ks = ws.isDone(Qs) || ws.work(fs, Qs) ? ws.tree : null;
          return ws.updateViewport(Ds), Ks
        }(ss.state, Qs, fs);
      return Ts != As(ss.state) && ss.dispatch({}), !!Ts
    }
    class es {
      constructor(ss) {
        this.doc = ss, this.cursorPos = 0, this.string = "", this.cursor = ss.iter()
      }
      get length() {
        return this.doc.length
      }
      syncTo(ss) {
        return this.string = this.cursor.next(ss - this.cursorPos).value, this.cursorPos = ss + this.string.length, this.cursorPos - this.string.length
      }
      chunk(ss) {
        return this.syncTo(ss), this.string
      }
      get lineChunks() {
        return !0
      }
      read(ss, Qs) {
        let fs = this.cursorPos - this.string.length;
        return ss < fs || Qs >= this.cursorPos ? this.doc.sliceString(ss, Qs) : this.string.slice(ss - fs, Qs - fs)
      }
    }
    let ns = null;
    class Ns {
      constructor(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          Ts = arguments.length > 3 ? arguments[3] : void 0,
          ws = arguments.length > 4 ? arguments[4] : void 0,
          Ds = arguments.length > 5 ? arguments[5] : void 0,
          Ks = arguments.length > 6 ? arguments[6] : void 0,
          ls = arguments.length > 7 ? arguments[7] : void 0;
        this.parser = ss, this.state = Qs, this.fragments = fs, this.tree = Ts, this.treeLen = ws, this.viewport = Ds, this.skipped = Ks, this.scheduleOn = ls, this.parse = null, this.tempSkipped = []
      }
      static create(ss, Qs, fs) {
        return new Ns(ss, Qs, [], ws.x.empty, 0, fs, [], null)
      }
      startParse() {
        return this.parser.startParse(new es(this.state.doc), this.fragments)
      }
      work(ss, Qs) {
        return null != Qs && Qs >= this.state.doc.length && (Qs = void 0), this.tree != ws.x.empty && this.isDone(null !== Qs && void 0 !== Qs ? Qs : this.state.doc.length) ? (this.takeTree(), !0) : this.withContext((() => {
          var fs;
          if ("number" == typeof ss) {
            let Qs = Date.now() + ss;
            ss = () => Date.now() > Qs
          }
          for (this.parse || (this.parse = this.startParse()), null != Qs && (null == this.parse.stoppedAt || this.parse.stoppedAt > Qs) && Qs < this.state.doc.length && this.parse.stopAt(Qs);;) {
            let Ts = this.parse.advance();
            if (Ts) {
              if (this.fragments = this.withoutTempSkipped(ws.u.addTree(Ts, this.fragments, null != this.parse.stoppedAt)), this.treeLen = null !== (fs = this.parse.stoppedAt) && void 0 !== fs ? fs : this.state.doc.length, this.tree = Ts, this.parse = null, !(this.treeLen < (null !== Qs && void 0 !== Qs ? Qs : this.state.doc.length))) return !0;
              this.parse = this.startParse()
            }
            if (ss()) return !1
          }
        }))
      }
      takeTree() {
        let ss, Qs;
        this.parse && (ss = this.parse.parsedPos) >= this.treeLen && ((null == this.parse.stoppedAt || this.parse.stoppedAt > ss) && this.parse.stopAt(ss), this.withContext((() => {
          for (; !(Qs = this.parse.advance()););
        })), this.treeLen = ss, this.tree = Qs, this.fragments = this.withoutTempSkipped(ws.u.addTree(this.tree, this.fragments, !0)), this.parse = null)
      }
      withContext(ss) {
        let Qs = ns;
        ns = this;
        try {
          return ss()
        } finally {
          ns = Qs
        }
      }
      withoutTempSkipped(ss) {
        for (let Qs; Qs = this.tempSkipped.pop();) ss = cs(ss, Qs.from, Qs.to);
        return ss
      }
      changes(ss, Qs) {
        let {
          fragments: fs,
          tree: Ts,
          treeLen: Ds,
          viewport: Ks,
          skipped: ls
        } = this;
        if (this.takeTree(), !ss.empty) {
          let Qs = [];
          if (ss.iterChangedRanges(((ss, fs, Ts, ws) => Qs.push({
              fromA: ss,
              toA: fs,
              fromB: Ts,
              toB: ws
            }))), fs = ws.u.applyChanges(fs, Qs), Ts = ws.x.empty, Ds = 0, Ks = {
              from: ss.mapPos(Ks.from, -1),
              to: ss.mapPos(Ks.to, 1)
            }, this.skipped.length) {
            ls = [];
            for (let Qs of this.skipped) {
              let fs = ss.mapPos(Qs.from, 1),
                Ts = ss.mapPos(Qs.to, -1);
              fs < Ts && ls.push({
                from: fs,
                to: Ts
              })
            }
          }
        }
        return new Ns(this.parser, Qs, fs, Ts, Ds, Ks, ls, this.scheduleOn)
      }
      updateViewport(ss) {
        if (this.viewport.from == ss.from && this.viewport.to == ss.to) return !1;
        this.viewport = ss;
        let Qs = this.skipped.length;
        for (let fs = 0; fs < this.skipped.length; fs++) {
          let {
            from: Qs,
            to: Ts
          } = this.skipped[fs];
          Qs < ss.to && Ts > ss.from && (this.fragments = cs(this.fragments, Qs, Ts), this.skipped.splice(fs--, 1))
        }
        return !(this.skipped.length >= Qs) && (this.reset(), !0)
      }
      reset() {
        this.parse && (this.takeTree(), this.parse = null)
      }
      skipUntilInView(ss, Qs) {
        this.skipped.push({
          from: ss,
          to: Qs
        })
      }
      static getSkippingParser(ss) {
        return new class extends ws.r {
          createParse(Qs, fs, Ts) {
            let Ds = Ts[0].from,
              Ks = Ts[Ts.length - 1].to;
            return {
              parsedPos: Ds,
              advance() {
                let Qs = ns;
                if (Qs) {
                  for (let ss of Ts) Qs.tempSkipped.push(ss);
                  ss && (Qs.scheduleOn = Qs.scheduleOn ? Promise.all([Qs.scheduleOn, ss]) : ss)
                }
                return this.parsedPos = Ks, new ws.x(ws.m.none, [], [], Ks - Ds)
              },
              stoppedAt: null,
              stopAt() {}
            }
          }
        }
      }
      isDone(ss) {
        ss = Math.min(ss, this.state.doc.length);
        let Qs = this.fragments;
        return this.treeLen >= ss && Qs.length && 0 == Qs[0].from && Qs[0].to >= ss
      }
      static get() {
        return ns
      }
    }

    function cs(ss, Qs, fs) {
      return ws.u.applyChanges(ss, [{
        fromA: Qs,
        toA: fs,
        fromB: Qs,
        toB: fs
      }])
    }
    class Gs {
      constructor(ss) {
        this.context = ss, this.tree = ss.tree
      }
      apply(ss) {
        if (!ss.docChanged && this.tree == this.context.tree) return this;
        let Qs = this.context.changes(ss.changes, ss.state),
          fs = this.context.treeLen == ss.startState.doc.length ? void 0 : Math.max(ss.changes.mapPos(this.context.treeLen), Qs.viewport.to);
        return Qs.work(20, fs) || Qs.takeTree(), new Gs(Qs)
      }
      static init(ss) {
        let Qs = Math.min(3e3, ss.doc.length),
          fs = Ns.create(ss.facet(Zs).parser, ss, {
            from: 0,
            to: Qs
          });
        return fs.work(20, Qs) || fs.takeTree(), new Gs(fs)
      }
    }
    as.state = Ds.G.define({
      create: Gs.init,
      update(ss, Qs) {
        for (let fs of Qs.effects)
          if (fs.is(as.setState)) return fs.value;
        return Qs.startState.facet(Zs) != Qs.state.facet(Zs) ? Gs.init(Qs.state) : ss.apply(Qs)
      }
    });
    let Cs = ss => {
      let Qs = setTimeout((() => ss()), 500);
      return () => clearTimeout(Qs)
    };
    "undefined" != typeof requestIdleCallback && (Cs = ss => {
      let Qs = -1,
        fs = setTimeout((() => {
          Qs = requestIdleCallback(ss, {
            timeout: 400
          })
        }), 100);
      return () => Qs < 0 ? clearTimeout(fs) : cancelIdleCallback(Qs)
    });
    const ks = "undefined" != typeof navigator && (null === (Ts = navigator.scheduling) || void 0 === Ts ? void 0 : Ts.isInputPending) ? () => navigator.scheduling.isInputPending() : null,
      hs = Ks.s.fromClass(class {
        constructor(ss) {
          this.view = ss, this.working = null, this.workScheduled = 0, this.chunkEnd = -1, this.chunkBudget = -1, this.work = this.work.bind(this), this.scheduleWork()
        }
        update(ss) {
          let Qs = this.view.state.field(as.state).context;
          (Qs.updateViewport(ss.view.viewport) || this.view.viewport.to > Qs.treeLen) && this.scheduleWork(), (ss.docChanged || ss.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()), this.checkAsyncSchedule(Qs)
        }
        scheduleWork() {
          if (this.working) return;
          let {
            state: ss
          } = this.view, Qs = ss.field(as.state);
          Qs.tree == Qs.context.tree && Qs.context.isDone(ss.doc.length) || (this.working = Cs(this.work))
        }
        work(ss) {
          this.working = null;
          let Qs = Date.now();
          if (this.chunkEnd < Qs && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = Qs + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0) return;
          let {
            state: fs,
            viewport: {
              to: Ts
            }
          } = this.view, ws = fs.field(as.state);
          if (ws.tree == ws.context.tree && ws.context.isDone(Ts + 1e5)) return;
          let Ds = Date.now() + Math.min(this.chunkBudget, 100, ss && !ks ? Math.max(25, ss.timeRemaining() - 5) : 1e9),
            Ks = ws.context.treeLen < Ts && fs.doc.length > Ts + 1e3,
            ls = ws.context.work((() => ks && ks() || Date.now() > Ds), Ts + (Ks ? 0 : 1e5));
          this.chunkBudget -= Date.now() - Qs, (ls || this.chunkBudget <= 0) && (ws.context.takeTree(), this.view.dispatch({
            effects: as.setState.of(new Gs(ws.context))
          })), this.chunkBudget > 0 && (!ls || Ks) && this.scheduleWork(), this.checkAsyncSchedule(ws.context)
        }
        checkAsyncSchedule(ss) {
          ss.scheduleOn && (this.workScheduled++, ss.scheduleOn.then((() => this.scheduleWork())).catch((ss => (0, Ks.W)(this.view.state, ss))).then((() => this.workScheduled--)), ss.scheduleOn = null)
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
      Zs = Ds.p.define({
        combine: ss => ss.length ? ss[0] : null,
        enables: ss => [as.state, hs, Ks.k.contentAttributes.compute([ss], (Qs => {
          let fs = Qs.facet(ss);
          return fs && fs.name ? {
            "data-language": fs.name
          } : {}
        }))]
      });
    class Ls {
      constructor(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        this.language = ss, this.support = Qs, this.extension = [ss, Qs]
      }
    }
    const ds = Ds.p.define(),
      ts = Ds.p.define({
        combine: ss => {
          if (!ss.length) return "  ";
          let Qs = ss[0];
          if (!Qs || /\S/.test(Qs) || Array.from(Qs).some((ss => ss != Qs[0]))) throw new Error("Invalid indent unit: " + JSON.stringify(ss[0]));
          return Qs
        }
      });

    function rs(ss) {
      let Qs = ss.facet(ts);
      return 9 == Qs.charCodeAt(0) ? ss.tabSize * Qs.length : Qs.length
    }

    function us(ss, Qs) {
      let fs = "",
        Ts = ss.tabSize,
        ws = ss.facet(ts)[0];
      if ("\t" == ws) {
        for (; Qs >= Ts;) fs += "\t", Qs -= Ts;
        ws = " "
      }
      for (let Ds = 0; Ds < Qs; Ds++) fs += ws;
      return fs
    }

    function Is(ss, Qs) {
      ss instanceof Ds.n && (ss = new ps(ss));
      for (let Ts of ss.state.facet(ds)) {
        let fs = Ts(ss, Qs);
        if (void 0 !== fs) return fs
      }
      let fs = As(ss.state);
      return fs.length >= Qs ? function(ss, Qs, fs) {
        let Ts = Qs.resolveStack(fs),
          ws = Qs.resolveInner(fs, -1).resolve(fs, 0).enterUnfinishedNodesBefore(fs);
        if (ws != Ts.node) {
          let ss = [];
          for (let Qs = ws; Qs && !(Qs.from < Ts.node.from || Qs.to > Ts.node.to || Qs.from == Ts.node.from && Qs.type == Ts.node.type); Qs = Qs.parent) ss.push(Qs);
          for (let Qs = ss.length - 1; Qs >= 0; Qs--) Ts = {
            node: ss[Qs],
            next: Ts
          }
        }
        return qs(Ts, ss, fs)
      }(ss, fs, Qs) : null
    }
    class ps {
      constructor(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.state = ss, this.options = Qs, this.unit = rs(ss)
      }
      lineAt(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          fs = this.state.doc.lineAt(ss),
          {
            simulateBreak: Ts,
            simulateDoubleBreak: ws
          } = this.options;
        return null != Ts && Ts >= fs.from && Ts <= fs.to ? ws && Ts == ss ? {
          text: "",
          from: ss
        } : (Qs < 0 ? Ts < ss : Ts <= ss) ? {
          text: fs.text.slice(Ts - fs.from),
          from: Ts
        } : {
          text: fs.text.slice(0, Ts - fs.from),
          from: fs.from
        } : fs
      }
      textAfterPos(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        if (this.options.simulateDoubleBreak && ss == this.options.simulateBreak) return "";
        let {
          text: fs,
          from: Ts
        } = this.lineAt(ss, Qs);
        return fs.slice(ss - Ts, Math.min(fs.length, ss + 100 - Ts))
      }
      column(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: fs,
            from: Ts
          } = this.lineAt(ss, Qs),
          ws = this.countColumn(fs, ss - Ts),
          Ds = this.options.overrideIndentation ? this.options.overrideIndentation(Ts) : -1;
        return Ds > -1 && (ws += Ds - this.countColumn(fs, fs.search(/\S|$/))), ws
      }
      countColumn(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss.length;
        return (0, Ds.Z)(ss, this.state.tabSize, Qs)
      }
      lineIndent(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: fs,
            from: Ts
          } = this.lineAt(ss, Qs),
          ws = this.options.overrideIndentation;
        if (ws) {
          let ss = ws(Ts);
          if (ss > -1) return ss
        }
        return this.countColumn(fs, fs.search(/\S|$/))
      }
      get simulatedBreak() {
        return this.options.simulateBreak || null
      }
    }
    const xs = new ws.j;

    function qs(ss, Qs, fs) {
      for (let Ts = ss; Ts; Ts = Ts.next) {
        let ss = ms(Ts.node);
        if (ss) return ss(Vs.create(Qs, fs, Ts))
      }
      return 0
    }

    function ms(ss) {
      let Qs = ss.type.prop(xs);
      if (Qs) return Qs;
      let fs, Ts = ss.firstChild;
      if (Ts && (fs = Ts.type.prop(ws.j.closedBy))) {
        let Qs = ss.lastChild,
          Ts = Qs && fs.indexOf(Qs.name) > -1;
        return ss => Ys(ss, !0, 1, void 0, Ts && ! function(ss) {
          return ss.pos == ss.options.simulateBreak && ss.options.simulateDoubleBreak
        }(ss) ? Qs.from : void 0)
      }
      return null == ss.parent ? is : null
    }

    function is() {
      return 0
    }
    class Vs extends ps {
      constructor(ss, Qs, fs) {
        super(ss.state, ss.options), this.base = ss, this.pos = Qs, this.context = fs
      }
      get node() {
        return this.context.node
      }
      static create(ss, Qs, fs) {
        return new Vs(ss, Qs, fs)
      }
      get textAfter() {
        return this.textAfterPos(this.pos)
      }
      get baseIndent() {
        return this.baseIndentFor(this.node)
      }
      baseIndentFor(ss) {
        let Qs = this.state.doc.lineAt(ss.from);
        for (;;) {
          let fs = ss.resolve(Qs.from);
          for (; fs.parent && fs.parent.from == fs.from;) fs = fs.parent;
          if (Es(fs, ss)) break;
          Qs = this.state.doc.lineAt(fs.from)
        }
        return this.lineIndent(Qs.from)
      }
      continue () {
        return qs(this.context.next, this.base, this.pos)
      }
    }

    function Es(ss, Qs) {
      for (let fs = Qs; fs; fs = fs.parent)
        if (ss == fs) return !0;
      return !1
    }

    function zs(ss) {
      let {
        closing: Qs,
        align: fs = !0,
        units: Ts = 1
      } = ss;
      return ss => Ys(ss, fs, Ts, Qs)
    }

    function Ys(ss, Qs, fs, Ts, ws) {
      let Ds = ss.textAfter,
        Ks = Ds.match(/^\s*/)[0].length,
        ls = Ts && Ds.slice(Ks, Ks + Ts.length) == Ts || ws == ss.pos + Ks,
        Fs = Qs ? function(ss) {
          let Qs = ss.node,
            fs = Qs.childAfter(Qs.from),
            Ts = Qs.lastChild;
          if (!fs) return null;
          let ws = ss.options.simulateBreak,
            Ds = ss.state.doc.lineAt(fs.from),
            Ks = null == ws || ws <= Ds.from ? Ds.to : Math.min(Ds.to, ws);
          for (let ls = fs.to;;) {
            let ss = Qs.childAfter(ls);
            if (!ss || ss == Ts) return null;
            if (!ss.type.isSkipped) {
              if (ss.from >= Ks) return null;
              let Qs = /^ */.exec(Ds.text.slice(fs.to - Ds.from))[0].length;
              return {
                from: fs.from,
                to: fs.to + Qs
              }
            }
            ls = ss.to
          }
        }(ss) : null;
      return Fs ? ls ? ss.column(Fs.from) : ss.column(Fs.to) : ss.baseIndent + (ls ? 0 : ss.unit * fs)
    }
    const gs = ss => ss.baseIndent;

    function bs() {
      let {
        except: ss,
        units: Qs = 1
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return fs => {
        let Ts = ss && ss.test(fs.textAfter);
        return fs.baseIndent + (Ts ? 0 : Qs * fs.unit)
      }
    }
    const Ws = 200;

    function Xs() {
      return Ds.n.transactionFilter.of((ss => {
        if (!ss.docChanged || !ss.isUserEvent("input.type") && !ss.isUserEvent("input.complete")) return ss;
        let Qs = ss.startState.languageDataAt("indentOnInput", ss.startState.selection.main.head);
        if (!Qs.length) return ss;
        let fs = ss.newDoc,
          {
            head: Ts
          } = ss.newSelection.main,
          ws = fs.lineAt(Ts);
        if (Ts > ws.from + Ws) return ss;
        let Ds = fs.sliceString(ws.from, Ts);
        if (!Qs.some((ss => ss.test(Ds)))) return ss;
        let {
          state: Ks
        } = ss, ls = -1, Fs = [];
        for (let {
            head: vs
          }
          of Ks.selection.DM) {
          let ss = Ks.doc.lineAt(vs);
          if (ss.from == ls) continue;
          ls = ss.from;
          let Qs = Is(Ks, ss.from);
          if (null == Qs) continue;
          let fs = /^\s*/.exec(ss.text)[0],
            Ts = us(Ks, Qs);
          fs != Ts && Fs.push({
            from: ss.from,
            to: ss.from + fs.length,
            insert: Ts
          })
        }
        return Fs.length ? [ss, {
          changes: Fs,
          sequential: !0
        }] : ss
      }))
    }
    const Rs = Ds.p.define(),
      Ps = new ws.j;

    function os(ss) {
      let Qs = ss.firstChild,
        fs = ss.lastChild;
      return Qs && Qs.to < fs.from ? {
        from: Qs.to,
        to: fs.type.isError ? ss.to : fs.from
      } : null
    }

    function Ss(ss) {
      let Qs = ss.lastChild;
      return Qs && Qs.to == ss.to && Qs.type.isError
    }

    function sQ(ss, Qs, fs) {
      for (let Ts of ss.facet(Rs)) {
        let ws = Ts(ss, Qs, fs);
        if (ws) return ws
      }
      return function(ss, Qs, fs) {
        let Ts = As(ss);
        if (Ts.length < fs) return null;
        let ws = null;
        for (let Ds = Ts.resolveStack(fs, 1); Ds; Ds = Ds.next) {
          let Ks = Ds.node;
          if (Ks.to <= fs || Ks.from > fs) continue;
          if (ws && Ks.from < Qs) break;
          let ls = Ks.type.prop(Ps);
          if (ls && (Ks.to < Ts.length - 50 || Ts.length == ss.doc.length || !Ss(Ks))) {
            let Ts = ls(Ks, ss);
            Ts && Ts.from <= fs && Ts.from >= Qs && Ts.to > fs && (ws = Ts)
          }
        }
        return ws
      }(ss, Qs, fs)
    }

    function QQ(ss, Qs) {
      let fs = Qs.mapPos(ss.from, 1),
        Ts = Qs.mapPos(ss.to, -1);
      return fs >= Ts ? void 0 : {
        from: fs,
        to: Ts
      }
    }
    const fQ = Ds.F.define({
        map: QQ
      }),
      TQ = Ds.F.define({
        map: QQ
      });

    function wQ(ss) {
      let Qs = [];
      for (let {
          head: fs
        }
        of ss.state.selection.DM) Qs.some((ss => ss.from <= fs && ss.to >= fs)) || Qs.push(ss.lineBlockAt(fs));
      return Qs
    }
    const DQ = Ds.G.define({
      create: () => Ks.d.none,
      update(ss, Qs) {
        Qs.isUserEvent("delete") && Qs.changes.iterChangedRanges(((Qs, fs) => ss = KQ(ss, Qs, fs))), ss = ss.map(Qs.changes);
        for (let fs of Qs.effects)
          if (fs.is(fQ) && !FQ(ss, fs.value.from, fs.value.to)) {
            let {
              preparePlaceholder: Ts
            } = Qs.state.facet(BQ), ws = Ts ? Ks.d.replace({
              widget: new yQ(Ts(Qs.state, fs.value))
            }) : MQ;
            ss = ss.update({
              add: [ws.range(fs.value.from, fs.value.to)]
            })
          } else fs.is(TQ) && (ss = ss.update({
            filter: (ss, Qs) => fs.value.from != ss || fs.value.to != Qs,
            filterFrom: fs.value.from,
            filterTo: fs.value.to
          }));
        return Qs.selection && (ss = KQ(ss, Qs.selection.main.head)), ss
      },
      provide: ss => Ks.k.Uf.from(ss),
      toJSON(ss, Qs) {
        let fs = [];
        return ss.between(0, Qs.doc.length, ((ss, Qs) => {
          fs.push(ss, Qs)
        })), fs
      },
      fromJSON(ss) {
        if (!Array.isArray(ss) || ss.length % 2) throw new RangeError("Invalid JSON for fold state");
        let Qs = [];
        for (let fs = 0; fs < ss.length;) {
          let Ts = ss[fs++],
            ws = ss[fs++];
          if ("number" != typeof Ts || "number" != typeof ws) throw new RangeError("Invalid JSON for fold state");
          Qs.push(MQ.range(Ts, ws))
        }
        return Ks.d.set(Qs, !0)
      }
    });

    function KQ(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Qs,
        Ts = !1;
      return ss.between(Qs, fs, ((ss, ws) => {
        ss < fs && ws > Qs && (Ts = !0)
      })), Ts ? ss.update({
        filterFrom: Qs,
        filterTo: fs,
        filter: (ss, Ts) => ss >= fs || Ts <= Qs
      }) : ss
    }

    function lQ(ss, Qs, fs) {
      var Ts;
      let ws = null;
      return null === (Ts = ss.field(DQ, !1)) || void 0 === Ts || Ts.between(Qs, fs, ((ss, Qs) => {
        (!ws || ws.from > ss) && (ws = {
          from: ss,
          to: Qs
        })
      })), ws
    }

    function FQ(ss, Qs, fs) {
      let Ts = !1;
      return ss.between(Qs, Qs, ((ss, ws) => {
        ss == Qs && ws == fs && (Ts = !0)
      })), Ts
    }

    function vQ(ss, Qs) {
      return ss.field(DQ, !1) ? Qs : Qs.concat(Ds.F.appendConfig.of(OQ()))
    }

    function UQ(ss, Qs) {
      let fs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
        Ts = ss.state.doc.lineAt(Qs.from).number,
        ws = ss.state.doc.lineAt(Qs.to).number;
      return Ks.k.announce.of(`${ss.state.phrase(fs?"Folded lines":"Unfolded lines")} ${Ts} ${ss.state.phrase("to")} ${ws}.`)
    }
    const HQ = [{
        key: "Ctrl-Shift-[",
        mac: "Cmd-Alt-[",
        run: ss => {
          for (let Qs of wQ(ss)) {
            let fs = sQ(ss.state, Qs.from, Qs.to);
            if (fs) return ss.dispatch({
              effects: vQ(ss.state, [fQ.of(fs), UQ(ss, fs)])
            }), !0
          }
          return !1
        }
      }, {
        key: "Ctrl-Shift-]",
        mac: "Cmd-Alt-]",
        run: ss => {
          if (!ss.state.field(DQ, !1)) return !1;
          let Qs = [];
          for (let fs of wQ(ss)) {
            let Ts = lQ(ss.state, fs.from, fs.to);
            Ts && Qs.push(TQ.of(Ts), UQ(ss, Ts, !1))
          }
          return Qs.length && ss.dispatch({
            effects: Qs
          }), Qs.length > 0
        }
      }, {
        key: "Ctrl-Alt-[",
        run: ss => {
          let {
            state: Qs
          } = ss, fs = [];
          for (let Ts = 0; Ts < Qs.doc.length;) {
            let ws = ss.lineBlockAt(Ts),
              Ds = sQ(Qs, ws.from, ws.to);
            Ds && fs.push(fQ.of(Ds)), Ts = (Ds ? ss.lineBlockAt(Ds.to) : ws).to + 1
          }
          return fs.length && ss.dispatch({
            effects: vQ(ss.state, fs)
          }), !!fs.length
        }
      }, {
        key: "Ctrl-Alt-]",
        run: ss => {
          let Qs = ss.state.field(DQ, !1);
          if (!Qs || !Qs.size) return !1;
          let fs = [];
          return Qs.between(0, ss.state.doc.length, ((ss, Qs) => {
            fs.push(TQ.of({
              from: ss,
              to: Qs
            }))
          })), ss.dispatch({
            effects: fs
          }), !0
        }
      }],
      aQ = {
        placeholderDOM: null,
        preparePlaceholder: null,
        placeholderText: "\u2026"
      },
      BQ = Ds.p.define({
        combine: ss => (0, Ds.W)(ss, aQ)
      });

    function OQ(ss) {
      let Qs = [DQ, cQ];
      return ss && Qs.push(BQ.of(ss)), Qs
    }

    function AQ(ss, Qs) {
      let {
        state: fs
      } = ss, Ts = fs.facet(BQ), ws = Qs => {
        let fs = ss.lineBlockAt(ss.posAtDOM(Qs.target)),
          Ts = lQ(ss.state, fs.from, fs.to);
        Ts && ss.dispatch({
          effects: TQ.of(Ts)
        }), Qs.preventDefault()
      };
      if (Ts.placeholderDOM) return Ts.placeholderDOM(ss, ws, Qs);
      let Ds = document.createElement("span");
      return Ds.textContent = Ts.placeholderText, Ds.setAttribute("aria-label", fs.phrase("folded code")), Ds.title = fs.phrase("unfold"), Ds.className = "cm-foldPlaceholder", Ds.onclick = ws, Ds
    }
    const MQ = Ks.d.replace({
      widget: new class extends Ks.u {
        toDOM(ss) {
          return AQ(ss, null)
        }
      }
    });
    class yQ extends Ks.u {
      constructor(ss) {
        super(), this.value = ss
      }
      eq(ss) {
        return this.value == ss.value
      }
      toDOM(ss) {
        return AQ(ss, this.value)
      }
    }
    const eQ = {
      openText: "\u2304",
      closedText: "\u203a",
      markerDOM: null,
      domEventHandlers: {},
      foldingChanged: () => !1
    };
    class nQ extends Ks.o {
      constructor(ss, Qs) {
        super(), this.config = ss, this.open = Qs
      }
      eq(ss) {
        return this.config == ss.config && this.open == ss.open
      }
      toDOM(ss) {
        if (this.config.markerDOM) return this.config.markerDOM(this.open);
        let Qs = document.createElement("span");
        return Qs.textContent = this.open ? this.config.openText : this.config.closedText, Qs.title = ss.state.phrase(this.open ? "Fold line" : "Unfold line"), Qs
      }
    }

    function NQ() {
      let ss = {
          ...eQ,
          ...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
        },
        Qs = new nQ(ss, !0),
        fs = new nQ(ss, !1),
        Ts = Ks.s.fromClass(class {
          constructor(ss) {
            this.from = ss.viewport.from, this.markers = this.buildMarkers(ss)
          }
          update(Qs) {
            (Qs.docChanged || Qs.viewportChanged || Qs.startState.facet(Zs) != Qs.state.facet(Zs) || Qs.startState.field(DQ, !1) != Qs.state.field(DQ, !1) || As(Qs.startState) != As(Qs.state) || ss.foldingChanged(Qs)) && (this.markers = this.buildMarkers(Qs.view))
          }
          buildMarkers(ss) {
            let Ts = new Ds.y;
            for (let ws of ss.viewportLineBlocks) {
              let Ds = lQ(ss.state, ws.from, ws.to) ? fs : sQ(ss.state, ws.from, ws.to) ? Qs : null;
              Ds && Ts.add(ws.from, ws.from, Ds)
            }
            return Ts.finish()
          }
        }),
        {
          domEventHandlers: ws
        } = ss;
      return [Ts, (0, Ks.I)({
        class: "cm-foldGutter",
        markers(ss) {
          var Qs;
          return (null === (Qs = ss.plugin(Ts)) || void 0 === Qs ? void 0 : Qs.markers) || Ds.A.empty
        },
        initialSpacer: () => new nQ(ss, !1),
        domEventHandlers: {
          ...ws,
          click: (ss, Qs, fs) => {
            if (ws.click && ws.click(ss, Qs, fs)) return !0;
            let Ts = lQ(ss.state, Qs.from, Qs.to);
            if (Ts) return ss.dispatch({
              effects: TQ.of(Ts)
            }), !0;
            let Ds = sQ(ss.state, Qs.from, Qs.to);
            return !!Ds && (ss.dispatch({
              effects: fQ.of(Ds)
            }), !0)
          }
        }
      }), OQ()]
    }
    const cQ = Ks.k.baseTheme({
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
    class GQ {
      constructor(ss, Qs) {
        let fs;

        function Ts(ss) {
          let Qs = Fs.e.newName();
          return (fs || (fs = Object.create(null)))["." + Qs] = ss, Qs
        }
        this.specs = ss;
        const ws = "string" == typeof Qs.all ? Qs.all : Qs.all ? Ts(Qs.all) : void 0,
          Ds = Qs.scope;
        this.scope = Ds instanceof as ? ss => ss.prop(vs) == Ds.data : Ds ? ss => ss == Ds : void 0, this.style = (0, ls.j)(ss.map((ss => ({
          tag: ss.tag,
          class: ss.class || Ts(Object.assign({}, ss, {
            tag: null
          }))
        }))), {
          all: ws
        }).style, this.module = fs ? new Fs.e(fs) : null, this.themeType = Qs.themeType
      }
      static define(ss, Qs) {
        return new GQ(ss, Qs || {})
      }
    }
    const jQ = Ds.p.define(),
      CQ = Ds.p.define({
        combine: ss => ss.length ? [ss[0]] : null
      });

    function kQ(ss) {
      let Qs = ss.facet(jQ);
      return Qs.length ? Qs : ss.facet(CQ)
    }

    function hQ(ss, Qs) {
      let fs, Ts = [LQ];
      return ss instanceof GQ && (ss.module && Ts.push(Ks.k.styleModule.of(ss.module)), fs = ss.themeType), (null === Qs || void 0 === Qs ? void 0 : Qs.fallback) ? Ts.push(CQ.of(ss)) : fs ? Ts.push(jQ.computeN([Ks.k.darkTheme], (Qs => Qs.facet(Ks.k.darkTheme) == ("dark" == fs) ? [ss] : []))) : Ts.push(jQ.of(ss)), Ts
    }
    class ZQ {
      constructor(ss) {
        this.markCache = Object.create(null), this.tree = As(ss.state), this.Uf = this.buildDeco(ss, kQ(ss.state)), this.decoratedTo = ss.viewport.to
      }
      update(ss) {
        let Qs = As(ss.state),
          fs = kQ(ss.state),
          Ts = fs != kQ(ss.startState),
          {
            viewport: ws
          } = ss.view,
          Ds = ss.changes.mapPos(this.decoratedTo, 1);
        Qs.length < ws.to && !Ts && Qs.type == this.tree.type && Ds >= ws.to ? (this.Uf = this.Uf.map(ss.changes), this.decoratedTo = Ds) : (Qs != this.tree || ss.viewportChanged || Ts) && (this.tree = Qs, this.Uf = this.buildDeco(ss.view, fs), this.decoratedTo = ws.to)
      }
      buildDeco(ss, Qs) {
        if (!Qs || !this.tree.length) return Ks.d.none;
        let fs = new Ds.y;
        for (let {
            from: Ts,
            to: ws
          }
          of ss.mQs)(0, ls.d)(this.tree, Qs, ((ss, Qs, Ts) => {
          fs.add(ss, Qs, this.markCache[Ts] || (this.markCache[Ts] = Ks.d.mark({
            class: Ts
          })))
        }), Ts, ws);
        return fs.finish()
      }
    }
    const LQ = Ds.v.high(Ks.s.fromClass(ZQ, {
        Uf: ss => ss.Uf
      })),
      dQ = GQ.define([{
        tag: ls.k.meta,
        color: "#404740"
      }, {
        tag: ls.k.link,
        textDecoration: "underline"
      }, {
        tag: ls.k.heading,
        textDecoration: "underline",
        fontWeight: "bold"
      }, {
        tag: ls.k.emphasis,
        fontStyle: "italic"
      }, {
        tag: ls.k.strong,
        fontWeight: "bold"
      }, {
        tag: ls.k.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: ls.k.keyword,
        color: "#708"
      }, {
        tag: [ls.k.atom, ls.k.bool, ls.k.url, ls.k.contentSeparator, ls.k.labelName],
        color: "#219"
      }, {
        tag: [ls.k.literal, ls.k.inserted],
        color: "#164"
      }, {
        tag: [ls.k.string, ls.k.deleted],
        color: "#a11"
      }, {
        tag: [ls.k.regexp, ls.k.escape, ls.k.special(ls.k.string)],
        color: "#e40"
      }, {
        tag: ls.k.definition(ls.k.variableName),
        color: "#00f"
      }, {
        tag: ls.k.local(ls.k.variableName),
        color: "#30a"
      }, {
        tag: [ls.k.typeName, ls.k.namespace],
        color: "#085"
      }, {
        tag: ls.k.className,
        color: "#167"
      }, {
        tag: [ls.k.special(ls.k.variableName), ls.k.macroName],
        color: "#256"
      }, {
        tag: ls.k.definition(ls.k.propertyName),
        color: "#00c"
      }, {
        tag: ls.k.comment,
        color: "#940"
      }, {
        tag: ls.k.invalid,
        color: "#f00"
      }]),
      tQ = Ks.k.baseTheme({
        "&.cm-focused .cm-matchingBracket": {
          backgroundColor: "#328c8252"
        },
        "&.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#bb555544"
        }
      }),
      JQ = 1e4,
      rQ = "()[]{}",
      uQ = Ds.p.define({
        combine: ss => (0, Ds.W)(ss, {
          afterCursor: !0,
          brackets: rQ,
          maxScanDistance: JQ,
          renderMatch: xQ
        })
      }),
      IQ = Ks.d.mark({
        class: "cm-matchingBracket"
      }),
      pQ = Ks.d.mark({
        class: "cm-nonmatchingBracket"
      });

    function xQ(ss) {
      let Qs = [],
        fs = ss.matched ? IQ : pQ;
      return Qs.push(fs.range(ss.start.from, ss.start.to)), ss.end && Qs.push(fs.range(ss.end.from, ss.end.to)), Qs
    }

    function qQ(ss) {
      let Qs = [],
        fs = ss.facet(uQ);
      for (let Ts of ss.selection.DM) {
        if (!Ts.empty) continue;
        let ws = YQ(ss, Ts.head, -1, fs) || Ts.head > 0 && YQ(ss, Ts.head - 1, 1, fs) || fs.afterCursor && (YQ(ss, Ts.head, 1, fs) || Ts.head < ss.doc.length && YQ(ss, Ts.head + 1, -1, fs));
        ws && (Qs = Qs.concat(fs.renderMatch(ws, ss)))
      }
      return Ks.d.set(Qs, !0)
    }
    const mQ = [Ks.s.fromClass(class {
      constructor(ss) {
        this.paused = !1, this.Uf = qQ(ss.state)
      }
      update(ss) {
        (ss.docChanged || ss.selectionSet || this.paused) && (ss.view.composing ? (this.Uf = this.Uf.map(ss.changes), this.paused = !0) : (this.Uf = qQ(ss.state), this.paused = !1))
      }
    }, {
      Uf: ss => ss.Uf
    }), tQ];

    function iQ() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [uQ.of(ss), mQ]
    }
    const VQ = new ws.j;

    function EQ(ss, Qs, fs) {
      let Ts = ss.prop(Qs < 0 ? ws.j.openedBy : ws.j.closedBy);
      if (Ts) return Ts;
      if (1 == ss.name.length) {
        let Ts = fs.indexOf(ss.name);
        if (Ts > -1 && Ts % 2 == (Qs < 0 ? 1 : 0)) return [fs[Ts + Qs]]
      }
      return null
    }

    function zQ(ss) {
      let Qs = ss.type.prop(VQ);
      return Qs ? Qs(ss.node) : ss
    }

    function YQ(ss, Qs, fs) {
      let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        ws = Ts.maxScanDistance || JQ,
        Ds = Ts.brackets || rQ,
        Ks = As(ss),
        ls = Ks.resolveInner(Qs, fs);
      for (let Fs = ls; Fs; Fs = Fs.parent) {
        let Ts = EQ(Fs.type, fs, Ds);
        if (Ts && Fs.from < Fs.to) {
          let ws = zQ(Fs);
          if (ws && (fs > 0 ? Qs >= ws.from && Qs < ws.to : Qs > ws.from && Qs <= ws.to)) return gQ(ss, Qs, fs, Fs, ws, Ts, Ds)
        }
      }
      return function(ss, Qs, fs, Ts, ws, Ds, Ks) {
        if (fs < 0 ? !Qs : Qs == ss.doc.length) return null;
        let ls = fs < 0 ? ss.sliceDoc(Qs - 1, Qs) : ss.sliceDoc(Qs, Qs + 1),
          Fs = Ks.indexOf(ls);
        if (Fs < 0 || Fs % 2 == 0 != fs > 0) return null;
        let vs = {
            from: fs < 0 ? Qs - 1 : Qs,
            to: fs > 0 ? Qs + 1 : Qs
          },
          Us = ss.doc.iterRange(Qs, fs > 0 ? ss.doc.length : 0),
          Hs = 0;
        for (let as = 0; !Us.next().done && as <= Ds;) {
          let ss = Us.value;
          fs < 0 && (as += ss.length);
          let Ds = Qs + as * fs;
          for (let Qs = fs > 0 ? 0 : ss.length - 1, ls = fs > 0 ? ss.length : -1; Qs != ls; Qs += fs) {
            let ls = Ks.indexOf(ss[Qs]);
            if (!(ls < 0 || Ts.resolveInner(Ds + Qs, 1).type != ws))
              if (ls % 2 == 0 == fs > 0) Hs++;
              else {
                if (1 == Hs) return {
                  start: vs,
                  end: {
                    from: Ds + Qs,
                    to: Ds + Qs + 1
                  },
                  matched: ls >> 1 == Fs >> 1
                };
                Hs--
              }
          }
          fs > 0 && (as += ss.length)
        }
        return Us.done ? {
          start: vs,
          matched: !1
        } : null
      }(ss, Qs, fs, Ks, ls.type, ws, Ds)
    }

    function gQ(ss, Qs, fs, Ts, ws, Ds, Ks) {
      let ls = Ts.parent,
        Fs = {
          from: ws.from,
          to: ws.to
        },
        vs = 0,
        Us = null === ls || void 0 === ls ? void 0 : ls.cursor();
      if (Us && (fs < 0 ? Us.childBefore(Ts.from) : Us.childAfter(Ts.to)))
        do {
          if (fs < 0 ? Us.to <= Ts.from : Us.from >= Ts.to) {
            if (0 == vs && Ds.indexOf(Us.type.name) > -1 && Us.from < Us.to) {
              let ss = zQ(Us);
              return {
                start: Fs,
                end: ss ? {
                  from: ss.from,
                  to: ss.to
                } : void 0,
                matched: !0
              }
            }
            if (EQ(Us.type, fs, Ks)) vs++;
            else if (EQ(Us.type, -fs, Ks)) {
              if (0 == vs) {
                let ss = zQ(Us);
                return {
                  start: Fs,
                  end: ss && ss.from < ss.to ? {
                    from: ss.from,
                    to: ss.to
                  } : void 0,
                  matched: !1
                }
              }
              vs--
            }
          }
        } while (fs < 0 ? Us.prevSibling() : Us.nextSibling());
      return {
        start: Fs,
        matched: !1
      }
    }
    const bQ = Object.create(null),
      WQ = [ws.m.none],
      XQ = [],
      RQ = Object.create(null),
      PQ = Object.create(null);
    for (let [sf, Qf] of [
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
      ]) PQ[sf] = SQ(bQ, Qf);

    function oQ(ss, Qs) {
      XQ.indexOf(ss) > -1 || (XQ.push(ss), console.warn(Qs))
    }

    function SQ(ss, Qs) {
      let fs = [];
      for (let ws of Qs.split(" ")) {
        let Qs = [];
        for (let fs of ws.split(".")) {
          let Ts = ss[fs] || ls.k[fs];
          Ts ? "function" == typeof Ts ? Qs.length ? Qs = Qs.map(Ts) : oQ(fs, `Modifier ${fs} used at start of tag`) : Qs.length ? oQ(fs, `Tag ${fs} used as modifier`) : Qs = Array.isArray(Ts) ? Ts : [Ts] : oQ(fs, `Unknown highlighting tag ${fs}`)
        }
        for (let ss of Qs) fs.push(ss)
      }
      if (!fs.length) return 0;
      let Ts = Qs.replace(/ /g, "_"),
        Ds = Ts + " " + fs.map((ss => ss.id)),
        Ks = RQ[Ds];
      if (Ks) return Ks.id;
      let Fs = RQ[Ds] = ws.m.define({
        id: WQ.length,
        name: Ts,
        props: [(0, ls.f)({
          [Ts]: fs
        })]
      });
      return WQ.push(Fs), Fs.id
    }
    Ks.g.RTL, Ks.g.LTR
  },
  54202: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ns,
      f: () => Cs
    });
    var Ts = fs(54156),
      ws = fs(54147),
      Ds = fs(54165);
    class Ks {
      constructor(ss, Qs, fs) {
        this.from = ss, this.to = Qs, this.diagnostic = fs
      }
    }
    class ls {
      constructor(ss, Qs, fs) {
        this.diagnostics = ss, this.panel = Qs, this.selected = fs
      }
      static init(ss, Qs, fs) {
        let Ds = fs.facet(cs).markerFilter;
        Ds && (ss = Ds(ss, fs));
        let Ks = ss.slice().sort(((ss, Qs) => ss.from - Qs.from || ss.to - Qs.to)),
          vs = new ws.y,
          Us = [],
          Hs = 0,
          as = fs.doc.iter(),
          Bs = 0,
          Os = fs.doc.length;
        for (let ws = 0;;) {
          let ss, Qs, fs = ws == Ks.length ? null : Ks[ws];
          if (!fs && !Us.length) break;
          if (Us.length) ss = Hs, Qs = Us.reduce(((ss, Qs) => Math.min(ss, Qs.to)), fs && fs.from > ss ? fs.from : 1e8);
          else {
            if (ss = fs.from, ss > Os) break;
            Qs = fs.to, Us.push(fs), ws++
          }
          for (; ws < Ks.length;) {
            let fs = Ks[ws];
            if (fs.from != ss || !(fs.to > fs.from || fs.to == ss)) {
              Qs = Math.min(fs.from, Qs);
              break
            }
            Us.push(fs), ws++, Qs = Math.min(fs.to, Qs)
          }
          Qs = Math.min(Qs, Os);
          let Ds = !1;
          if (Us.some((fs => fs.from == ss && (fs.to == Qs || Qs == Os))) && (Ds = ss == Qs, !Ds && Qs - ss < 10)) {
            let fs = ss - (Bs + as.value.length);
            fs > 0 && (as.next(fs), Bs = ss);
            for (let Ts = ss;;) {
              if (Ts >= Qs) {
                Ds = !0;
                break
              }
              if (!as.lineBreak && Bs + as.value.length > Ts) break;
              Ts = Bs + as.value.length, Bs += as.value.length, as.next()
            }
          }
          let ls = ps(Us);
          if (Ds) vs.add(ss, ss, Ts.d.widget({
            widget: new Zs(ls),
            diagnostics: Us.slice()
          }));
          else {
            let fs = Us.reduce(((ss, Qs) => Qs.markClass ? ss + " " + Qs.markClass : ss), "");
            vs.add(ss, Qs, Ts.d.mark({
              class: "cm-lintRange cm-lintRange-" + ls + fs,
              diagnostics: Us.slice(),
              inclusiveEnd: Us.some((ss => ss.to > Qs))
            }))
          }
          if (Hs = Qs, Hs == Os) break;
          for (let Ts = 0; Ts < Us.length; Ts++) Us[Ts].to <= Hs && Us.splice(Ts--, 1)
        }
        let As = vs.finish();
        return new ls(As, Qs, Fs(As))
      }
    }

    function Fs(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        Ts = null;
      return ss.between(fs, 1e9, ((ss, fs, ws) => {
        let {
          spec: Ds
        } = ws;
        if (!(Qs && Ds.diagnostics.indexOf(Qs) < 0))
          if (Ts) {
            if (Ds.diagnostics.indexOf(Ts.diagnostic) < 0) return !1;
            Ts = new Ks(Ts.from, fs, Ts.diagnostic)
          } else Ts = new Ks(ss, fs, Qs || Ds.diagnostics[0])
      })), Ts
    }

    function vs(ss, Qs) {
      let fs = Qs.pos,
        Ts = Qs.end || fs,
        ws = ss.state.facet(cs).hideOn(ss, fs, Ts);
      if (null != ws) return ws;
      let Ds = ss.startState.doc.lineAt(Qs.pos);
      return !(!ss.effects.some((ss => ss.is(Hs))) && !ss.changes.touchesRange(Ds.from, Math.max(Ds.to, Ts)))
    }

    function Us(ss, Qs) {
      return ss.field(Os, !1) ? Qs : Qs.concat(ws.F.appendConfig.of(xs))
    }
    const Hs = ws.F.define(),
      as = ws.F.define(),
      Bs = ws.F.define(),
      Os = ws.G.define({
        create: () => new ls(Ts.d.none, null, null),
        update(ss, Qs) {
          if (Qs.docChanged && ss.diagnostics.size) {
            let fs = ss.diagnostics.map(Qs.changes),
              Ts = null,
              ws = ss.panel;
            if (ss.selected) {
              let ws = Qs.changes.mapPos(ss.selected.from, 1);
              Ts = Fs(fs, ss.selected.diagnostic, ws) || Fs(fs, null, ws)
            }!fs.size && ws && Qs.state.facet(cs).autoPanel && (ws = null), ss = new ls(fs, ws, Ts)
          }
          for (let fs of Qs.effects)
            if (fs.is(Hs)) {
              let Ts = Qs.state.facet(cs).autoPanel ? fs.value.length ? ds.open : null : ss.panel;
              ss = ls.init(fs.value, Ts, Qs.state)
            } else fs.is(as) ? ss = new ls(ss.diagnostics, fs.value ? ds.open : null, ss.selected) : fs.is(Bs) && (ss = new ls(ss.diagnostics, ss.panel, fs.value));
          return ss
        },
        provide: ss => [Ts.eb.from(ss, (ss => ss.panel)), Ts.k.Uf.from(ss, (ss => ss.diagnostics))]
      });
    const As = Ts.d.mark({
      class: "cm-lintRange cm-lintRange-active"
    });

    function Ms(ss, Qs, fs) {
      let Ts, {
          diagnostics: ws
        } = ss.state.field(Os),
        Ds = -1,
        Ks = -1;
      ws.between(Qs - (fs < 0 ? 1 : 0), Qs + (fs > 0 ? 1 : 0), ((ss, ws, ls) => {
        let {
          spec: Fs
        } = ls;
        if (Qs >= ss && Qs <= ws && (ss == ws || (Qs > ss || fs > 0) && (Qs < ws || fs < 0))) return Ts = Fs.diagnostics, Ds = ss, Ks = ws, !1
      }));
      let ls = ss.state.facet(cs).tooltipFilter;
      return Ts && ls && (Ts = ls(Ts, ss.state)), Ts ? {
        pos: Ds,
        end: Ks,
        above: ss.state.doc.lineAt(Ds).to < Ks,
        create: () => ({
          dom: ys(ss, Ts)
        })
      } : null
    }

    function ys(ss, Qs) {
      return (0, Ds.d)("ul", {
        class: "cm-tooltip-lint"
      }, Qs.map((Qs => hs(ss, Qs, !1))))
    }
    const es = ss => {
        let Qs = ss.state.field(Os, !1);
        return !(!Qs || !Qs.panel) && (ss.dispatch({
          effects: as.of(!1)
        }), !0)
      },
      ns = [{
        key: "Mod-Shift-m",
        run: ss => {
          let Qs = ss.state.field(Os, !1);
          Qs && Qs.panel || ss.dispatch({
            effects: Us(ss.state, [as.of(!0)])
          });
          let fs = (0, Ts.E)(ss, ds.open);
          return fs && fs.dom.querySelector(".cm-panel-lint ul").focus(), !0
        },
        preventDefault: !0
      }, {
        key: "F8",
        run: ss => {
          let Qs = ss.state.field(Os, !1);
          if (!Qs) return !1;
          let fs = ss.state.selection.main,
            Ts = Fs(Qs.diagnostics, null, fs.to + 1);
          return !(!Ts && (Ts = Fs(Qs.diagnostics, null, 0), !Ts || Ts.from == fs.from && Ts.to == fs.to)) && (ss.dispatch({
            selection: {
              anchor: Ts.from,
              head: Ts.to
            },
            scrollIntoView: !0
          }), !0)
        }
      }],
      Ns = Ts.s.fromClass(class {
        constructor(ss) {
          this.view = ss, this.timeout = -1, this.set = !0;
          let {
            delay: Qs
          } = ss.state.facet(cs);
          this.lintTime = Date.now() + Qs, this.run = this.run.bind(this), this.timeout = setTimeout(this.run, Qs)
        }
        run() {
          clearTimeout(this.timeout);
          let ss = Date.now();
          if (ss < this.lintTime - 10) this.timeout = setTimeout(this.run, this.lintTime - ss);
          else {
            this.set = !1;
            let {
              state: ss
            } = this.view, {
              sources: Qs
            } = ss.facet(cs);
            Qs.length && function(ss, Qs, fs) {
              let Ts = [],
                ws = -1;
              for (let Ds of ss) Ds.then((fs => {
                Ts.push(fs), clearTimeout(ws), Ts.length == ss.length ? Qs(Ts) : ws = setTimeout((() => Qs(Ts)), 200)
              }), fs)
            }(Qs.map((ss => Promise.resolve(ss(this.view)))), (Qs => {
              this.view.state.doc == ss.doc && this.view.dispatch(function(ss, Qs) {
                return {
                  effects: Us(ss, [Hs.of(Qs)])
                }
              }(this.view.state, Qs.reduce(((ss, Qs) => ss.concat(Qs)))))
            }), (ss => {
              (0, Ts.W)(this.view.state, ss)
            }))
          }
        }
        update(ss) {
          let Qs = ss.state.facet(cs);
          (ss.docChanged || Qs != ss.startState.facet(cs) || Qs.needsRefresh && Qs.needsRefresh(ss)) && (this.lintTime = Date.now() + Qs.delay, this.set || (this.set = !0, this.timeout = setTimeout(this.run, Qs.delay)))
        }
        force() {
          this.set && (this.lintTime = Date.now(), this.run())
        }
        destroy() {
          clearTimeout(this.timeout)
        }
      });
    const cs = ws.p.define({
      combine: ss => ({
        sources: ss.map((ss => ss.source)).filter((ss => null != ss)),
        ...(0, ws.W)(ss.map((ss => ss.config)), {
          delay: 750,
          markerFilter: null,
          tooltipFilter: null,
          needsRefresh: null,
          hideOn: () => null
        }, {
          delay: Math.max,
          markerFilter: Gs,
          tooltipFilter: Gs,
          needsRefresh: (ss, Qs) => ss ? Qs ? fs => ss(fs) || Qs(fs) : ss : Qs,
          hideOn: (ss, Qs) => ss ? Qs ? (fs, Ts, ws) => ss(fs, Ts, ws) || Qs(fs, Ts, ws) : ss : Qs,
          autoPanel: (ss, Qs) => ss || Qs
        })
      })
    });

    function Gs(ss, Qs) {
      return ss ? Qs ? (fs, Ts) => Qs(ss(fs, Ts), Ts) : ss : Qs
    }

    function Cs(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return [cs.of({
        source: ss,
        config: Qs
      }), Ns, xs]
    }

    function ks(ss) {
      let Qs = [];
      if (ss) ss: for (let {
          name: fs
        }
        of ss) {
        for (let ss = 0; ss < fs.length; ss++) {
          let Ts = fs[ss];
          if (/[a-zA-Z]/.test(Ts) && !Qs.some((ss => ss.toLowerCase() == Ts.toLowerCase()))) {
            Qs.push(Ts);
            continue ss
          }
        }
        Qs.push("")
      }
      return Qs
    }

    function hs(ss, Qs, fs) {
      var Ts;
      let ws = fs ? ks(Qs.actions) : [];
      return (0, Ds.d)("li", {
        class: "cm-diagnostic cm-diagnostic-" + Qs.severity
      }, (0, Ds.d)("span", {
        class: "cm-diagnosticText"
      }, Qs.renderMessage ? Qs.renderMessage(ss) : Qs.message), null === (Ts = Qs.actions) || void 0 === Ts ? void 0 : Ts.map(((fs, Ts) => {
        let Ks = !1,
          ls = Ts => {
            if (Ts.preventDefault(), Ks) return;
            Ks = !0;
            let ws = Fs(ss.state.field(Os).diagnostics, Qs);
            ws && fs.apply(ss, ws.from, ws.to)
          },
          {
            name: vs
          } = fs,
          Us = ws[Ts] ? vs.indexOf(ws[Ts]) : -1,
          Hs = Us < 0 ? vs : [vs.slice(0, Us), (0, Ds.d)("u", vs.slice(Us, Us + 1)), vs.slice(Us + 1)],
          as = fs.markClass ? " " + fs.markClass : "";
        return (0, Ds.d)("button", {
          type: "button",
          class: "cm-diagnosticAction" + as,
          onclick: ls,
          onmousedown: ls,
          "aria-label": ` Action: ${vs}${Us<0?"":` (access key "${ws[Ts]})"`}.`
        }, Hs)
      })), Qs.source && (0, Ds.d)("div", {
        class: "cm-diagnosticSource"
      }, Qs.source))
    }
    class Zs extends Ts.u {
      constructor(ss) {
        super(), this.sev = ss
      }
      eq(ss) {
        return ss.sev == this.sev
      }
      toDOM() {
        return (0, Ds.d)("span", {
          class: "cm-lintPoint cm-lintPoint-" + this.sev
        })
      }
    }
    class Ls {
      constructor(ss, Qs) {
        this.diagnostic = Qs, this.id = "item_" + Math.floor(4294967295 * Math.random()).toString(16), this.dom = hs(ss, Qs, !0), this.dom.id = this.id, this.dom.setAttribute("role", "option")
      }
    }
    class ds {
      constructor(ss) {
        this.view = ss, this.items = [];
        this.list = (0, Ds.d)("ul", {
          tabIndex: 0,
          role: "listbox",
          "aria-label": this.view.state.phrase("Diagnostics"),
          onkeydown: Qs => {
            if (!(Qs.ctrlKey || Qs.altKey || Qs.metaKey)) {
              if (27 == Qs.keyCode) es(this.view), this.view.focus();
              else if (38 == Qs.keyCode || 33 == Qs.keyCode) this.moveSelection((this.selectedIndex - 1 + this.items.length) % this.items.length);
              else if (40 == Qs.keyCode || 34 == Qs.keyCode) this.moveSelection((this.selectedIndex + 1) % this.items.length);
              else if (36 == Qs.keyCode) this.moveSelection(0);
              else if (35 == Qs.keyCode) this.moveSelection(this.items.length - 1);
              else if (13 == Qs.keyCode) this.view.focus();
              else {
                if (!(Qs.keyCode >= 65 && Qs.keyCode <= 90 && this.selectedIndex >= 0)) return;
                {
                  let {
                    diagnostic: fs
                  } = this.items[this.selectedIndex], Ts = ks(fs.actions);
                  for (let ws = 0; ws < Ts.length; ws++)
                    if (Ts[ws].toUpperCase().charCodeAt(0) == Qs.keyCode) {
                      let Qs = Fs(this.view.state.field(Os).diagnostics, fs);
                      Qs && fs.actions[ws].apply(ss, Qs.from, Qs.to)
                    }
                }
              }
              Qs.preventDefault()
            }
          },
          onclick: ss => {
            for (let Qs = 0; Qs < this.items.length; Qs++) this.items[Qs].dom.contains(ss.target) && this.moveSelection(Qs)
          }
        }), this.dom = (0, Ds.d)("div", {
          class: "cm-panel-lint"
        }, this.list, (0, Ds.d)("button", {
          type: "button",
          name: "close",
          "aria-label": this.view.state.phrase("close"),
          onclick: () => es(this.view)
        }, "\xd7")), this.update()
      }
      get selectedIndex() {
        let ss = this.view.state.field(Os).selected;
        if (!ss) return -1;
        for (let Qs = 0; Qs < this.items.length; Qs++)
          if (this.items[Qs].diagnostic == ss.diagnostic) return Qs;
        return -1
      }
      update() {
        let {
          diagnostics: ss,
          selected: Qs
        } = this.view.state.field(Os), fs = 0, Ts = !1, ws = null, Ds = new Set;
        for (ss.between(0, this.view.state.doc.length, ((ss, Ks, ls) => {
            let {
              spec: Fs
            } = ls;
            for (let vs of Fs.diagnostics) {
              if (Ds.has(vs)) continue;
              Ds.add(vs);
              let ss, Ks = -1;
              for (let Qs = fs; Qs < this.items.length; Qs++)
                if (this.items[Qs].diagnostic == vs) {
                  Ks = Qs;
                  break
                } Ks < 0 ? (ss = new Ls(this.view, vs), this.items.splice(fs, 0, ss), Ts = !0) : (ss = this.items[Ks], Ks > fs && (this.items.splice(fs, Ks - fs), Ts = !0)), Qs && ss.diagnostic == Qs.diagnostic ? ss.dom.hasAttribute("aria-selected") || (ss.dom.setAttribute("aria-selected", "true"), ws = ss) : ss.dom.hasAttribute("aria-selected") && ss.dom.removeAttribute("aria-selected"), fs++
            }
          })); fs < this.items.length && !(1 == this.items.length && this.items[0].diagnostic.from < 0);) Ts = !0, this.items.pop();
        0 == this.items.length && (this.items.push(new Ls(this.view, {
          from: -1,
          to: -1,
          severity: "info",
          message: this.view.state.phrase("No diagnostics")
        })), Ts = !0), ws ? (this.list.setAttribute("aria-activedescendant", ws.id), this.view.requestMeasure({
          key: this,
          read: () => ({
            sel: ws.dom.getBoundingClientRect(),
            panel: this.list.getBoundingClientRect()
          }),
          write: ss => {
            let {
              sel: Qs,
              panel: fs
            } = ss, Ts = fs.height / this.list.offsetHeight;
            Qs.top < fs.top ? this.list.scrollTop -= (fs.top - Qs.top) / Ts : Qs.bottom > fs.bottom && (this.list.scrollTop += (Qs.bottom - fs.bottom) / Ts)
          }
        })) : this.selectedIndex < 0 && this.list.removeAttribute("aria-activedescendant"), Ts && this.sync()
      }
      sync() {
        let ss = this.list.firstChild;

        function Qs() {
          let Qs = ss;
          ss = Qs.nextSibling, Qs.remove()
        }
        for (let fs of this.items)
          if (fs.dom.parentNode == this.list) {
            for (; ss != fs.dom;) Qs();
            ss = fs.dom.nextSibling
          } else this.list.insertBefore(fs.dom, ss);
        for (; ss;) Qs()
      }
      moveSelection(ss) {
        if (this.selectedIndex < 0) return;
        let Qs = Fs(this.view.state.field(Os).diagnostics, this.items[ss].diagnostic);
        Qs && this.view.dispatch({
          selection: {
            anchor: Qs.from,
            head: Qs.to
          },
          scrollIntoView: !0,
          effects: Bs.of(Qs)
        })
      }
      static open(ss) {
        return new ds(ss)
      }
    }

    function ts(ss) {
      return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${arguments.length>1&&void 0!==arguments[1]?arguments[1]:'viewBox="0 0 40 40"'}>${encodeURIComponent(ss)}</svg>')`
    }

    function rs(ss) {
      return ts(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${ss}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"')
    }
    const us = Ts.k.baseTheme({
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
        backgroundImage: rs("#d11")
      },
      ".cm-lintRange-warning": {
        backgroundImage: rs("orange")
      },
      ".cm-lintRange-info": {
        backgroundImage: rs("#999")
      },
      ".cm-lintRange-hint": {
        backgroundImage: rs("#66d")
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

    function Is(ss) {
      return "error" == ss ? 4 : "warning" == ss ? 3 : "info" == ss ? 2 : 1
    }

    function ps(ss) {
      let Qs = "hint",
        fs = 1;
      for (let Ts of ss) {
        let ss = Is(Ts.severity);
        ss > fs && (fs = ss, Qs = Ts.severity)
      }
      return Qs
    }
    Ts.o;
    const xs = [Os, Ts.k.Uf.compute([Os], (ss => {
      let {
        selected: Qs,
        panel: fs
      } = ss.field(Os);
      return Qs && fs && Qs.from != Qs.to ? Ts.d.set([As.range(Qs.from, Qs.to)]) : Ts.d.none
    })), (0, Ts.Q)(Ms, {
      hideOn: vs
    }), us]
  },
  54198: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => sQ,
      i: () => ys,
      m: () => QQ
    });
    var Ts = fs(54156),
      ws = fs(54147),
      Ds = fs(54165);
    const Ks = "function" == typeof String.prototype.normalize ? ss => ss.normalize("NFKD") : ss => ss;
    class ls {
      constructor(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ss.length,
          ws = arguments.length > 4 ? arguments[4] : void 0,
          Ds = arguments.length > 5 ? arguments[5] : void 0;
        this.test = Ds, this.value = {
          from: 0,
          to: 0
        }, this.done = !1, this.matches = [], this.buffer = "", this.bufferPos = 0, this.iter = ss.iterRange(fs, Ts), this.bufferStart = fs, this.normalize = ws ? ss => ws(Ks(ss)) : Ks, this.query = this.normalize(Qs)
      }
      peek() {
        if (this.bufferPos == this.buffer.length) {
          if (this.bufferStart += this.buffer.length, this.iter.next(), this.iter.done) return -1;
          this.bufferPos = 0, this.buffer = this.iter.value
        }
        return (0, ws.O)(this.buffer, this.bufferPos)
      }
      next() {
        for (; this.matches.length;) this.matches.pop();
        return this.nextOverlapping()
      }
      nextOverlapping() {
        for (;;) {
          let ss = this.peek();
          if (ss < 0) return this.done = !0, this;
          let Qs = (0, ws.db)(ss),
            fs = this.bufferStart + this.bufferPos;
          this.bufferPos += (0, ws.S)(ss);
          let Ts = this.normalize(Qs);
          if (Ts.length)
            for (let ws = 0, Ds = fs;; ws++) {
              let ss = Ts.charCodeAt(ws),
                Ks = this.match(ss, Ds, this.bufferPos + this.bufferStart);
              if (ws == Ts.length - 1) {
                if (Ks) return this.value = Ks, this;
                break
              }
              Ds == fs && ws < Qs.length && Qs.charCodeAt(ws) == ss && Ds++
            }
        }
      }
      match(ss, Qs, fs) {
        let Ts = null;
        for (let ws = 0; ws < this.matches.length; ws += 2) {
          let Qs = this.matches[ws],
            Ds = !1;
          this.query.charCodeAt(Qs) == ss && (Qs == this.query.length - 1 ? Ts = {
            from: this.matches[ws + 1],
            to: fs
          } : (this.matches[ws]++, Ds = !0)), Ds || (this.matches.splice(ws, 2), ws -= 2)
        }
        return this.query.charCodeAt(0) == ss && (1 == this.query.length ? Ts = {
          from: Qs,
          to: fs
        } : this.matches.push(1, Qs)), Ts && this.test && !this.test(Ts.from, Ts.to, this.buffer, this.bufferStart) && (Ts = null), Ts
      }
    }
    "undefined" != typeof Symbol && (ls.prototype[Symbol.iterator] = function() {
      return this
    });
    const Fs = {
        from: -1,
        to: -1,
        match: /.*/.exec("")
      },
      vs = "gm" + (null == /x/.unicode ? "" : "u");
    class Us {
      constructor(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ss.length;
        if (this.text = ss, this.to = ws, this.curLine = "", this.done = !1, this.value = Fs, /\\[sWDnr]|\n|\r|\[\^/.test(Qs)) return new Bs(ss, Qs, fs, Ts, ws);
        this.re = new RegExp(Qs, vs + ((null === fs || void 0 === fs ? void 0 : fs.ignoreCase) ? "i" : "")), this.test = null === fs || void 0 === fs ? void 0 : fs.test, this.iter = ss.iter();
        let Ds = ss.lineAt(Ts);
        this.curLineStart = Ds.from, this.matchPos = Os(ss, Ts), this.getLine(this.curLineStart)
      }
      getLine(ss) {
        this.iter.next(ss), this.iter.lineBreak ? this.curLine = "" : (this.curLine = this.iter.value, this.curLineStart + this.curLine.length > this.to && (this.curLine = this.curLine.slice(0, this.to - this.curLineStart)), this.iter.next())
      }
      nextLine() {
        this.curLineStart = this.curLineStart + this.curLine.length + 1, this.curLineStart > this.to ? this.curLine = "" : this.getLine(0)
      }
      next() {
        for (let ss = this.matchPos - this.curLineStart;;) {
          this.re.lastIndex = ss;
          let Qs = this.matchPos <= this.to && this.re.exec(this.curLine);
          if (Qs) {
            let fs = this.curLineStart + Qs.index,
              Ts = fs + Qs[0].length;
            if (this.matchPos = Os(this.text, Ts + (fs == Ts ? 1 : 0)), fs == this.curLineStart + this.curLine.length && this.nextLine(), (fs < Ts || fs > this.value.to) && (!this.test || this.test(fs, Ts, Qs))) return this.value = {
              from: fs,
              to: Ts,
              match: Qs
            }, this;
            ss = this.matchPos - this.curLineStart
          } else {
            if (!(this.curLineStart + this.curLine.length < this.to)) return this.done = !0, this;
            this.nextLine(), ss = 0
          }
        }
      }
    }
    const Hs = new WeakMap;
    class as {
      constructor(ss, Qs) {
        this.from = ss, this.text = Qs
      }
      get to() {
        return this.from + this.text.length
      }
      static get(ss, Qs, fs) {
        let Ts = Hs.get(ss);
        if (!Ts || Ts.from >= fs || Ts.to <= Qs) {
          let Ts = new as(Qs, ss.sliceString(Qs, fs));
          return Hs.set(ss, Ts), Ts
        }
        if (Ts.from == Qs && Ts.to == fs) return Ts;
        let {
          text: ws,
          from: Ds
        } = Ts;
        return Ds > Qs && (ws = ss.sliceString(Qs, Ds) + ws, Ds = Qs), Ts.to < fs && (ws += ss.sliceString(Ts.to, fs)), Hs.set(ss, new as(Ds, ws)), new as(Qs, ws.slice(Qs - Ds, fs - Ds))
      }
    }
    class Bs {
      constructor(ss, Qs, fs, Ts, ws) {
        this.text = ss, this.to = ws, this.done = !1, this.value = Fs, this.matchPos = Os(ss, Ts), this.re = new RegExp(Qs, vs + ((null === fs || void 0 === fs ? void 0 : fs.ignoreCase) ? "i" : "")), this.test = null === fs || void 0 === fs ? void 0 : fs.test, this.flat = as.get(ss, Ts, this.chunkEnd(Ts + 5e3))
      }
      chunkEnd(ss) {
        return ss >= this.to ? this.to : this.text.lineAt(ss).to
      }
      next() {
        for (;;) {
          let ss = this.re.lastIndex = this.matchPos - this.flat.from,
            Qs = this.re.exec(this.flat.text);
          if (Qs && !Qs[0] && Qs.index == ss && (this.re.lastIndex = ss + 1, Qs = this.re.exec(this.flat.text)), Qs) {
            let ss = this.flat.from + Qs.index,
              fs = ss + Qs[0].length;
            if ((this.flat.to >= this.to || Qs.index + Qs[0].length <= this.flat.text.length - 10) && (!this.test || this.test(ss, fs, Qs))) return this.value = {
              from: ss,
              to: fs,
              match: Qs
            }, this.matchPos = Os(this.text, fs + (ss == fs ? 1 : 0)), this
          }
          if (this.flat.to == this.to) return this.done = !0, this;
          this.flat = as.get(this.text, this.flat.from, this.chunkEnd(this.flat.from + 2 * this.flat.text.length))
        }
      }
    }

    function Os(ss, Qs) {
      if (Qs >= ss.length) return Qs;
      let fs, Ts = ss.lineAt(Qs);
      for (; Qs < Ts.to && (fs = Ts.text.charCodeAt(Qs - Ts.from)) >= 56320 && fs < 57344;) Qs++;
      return Qs
    }
    "undefined" != typeof Symbol && (Us.prototype[Symbol.iterator] = Bs.prototype[Symbol.iterator] = function() {
      return this
    });
    const As = {
        highlightWordAroundCursor: !1,
        minSelectionLength: 1,
        maxMatches: 100,
        wholeWords: !1
      },
      Ms = ws.p.define({
        combine: ss => (0, ws.W)(ss, As, {
          highlightWordAroundCursor: (ss, Qs) => ss || Qs,
          minSelectionLength: Math.min,
          maxMatches: Math.min
        })
      });

    function ys(ss) {
      let Qs = [Gs, cs];
      return ss && Qs.push(Ms.of(ss)), Qs
    }
    const es = Ts.d.mark({
        class: "cm-selectionMatch"
      }),
      ns = Ts.d.mark({
        class: "cm-selectionMatch cm-selectionMatch-main"
      });

    function Ns(ss, Qs, fs, Ts) {
      return (0 == fs || ss(Qs.sliceDoc(fs - 1, fs)) != ws.j.Word) && (Ts == Qs.doc.length || ss(Qs.sliceDoc(Ts, Ts + 1)) != ws.j.Word)
    }
    const cs = Ts.s.fromClass(class {
        constructor(ss) {
          this.Uf = this.getDeco(ss)
        }
        update(ss) {
          (ss.selectionSet || ss.docChanged || ss.viewportChanged) && (this.Uf = this.getDeco(ss.view))
        }
        getDeco(ss) {
          let Qs = ss.state.facet(Ms),
            {
              state: fs
            } = ss,
            Ds = fs.selection;
          if (Ds.DM.length > 1) return Ts.d.none;
          let Ks, Fs = Ds.main,
            vs = null;
          if (Fs.empty) {
            if (!Qs.highlightWordAroundCursor) return Ts.d.none;
            let ss = fs.wordAt(Fs.head);
            if (!ss) return Ts.d.none;
            vs = fs.charCategorizer(Fs.head), Ks = fs.sliceDoc(ss.from, ss.to)
          } else {
            let ss = Fs.to - Fs.from;
            if (ss < Qs.minSelectionLength || ss > 200) return Ts.d.none;
            if (Qs.wholeWords) {
              if (Ks = fs.sliceDoc(Fs.from, Fs.to), vs = fs.charCategorizer(Fs.head), !Ns(vs, fs, Fs.from, Fs.to) || ! function(ss, Qs, fs, Ts) {
                  return ss(Qs.sliceDoc(fs, fs + 1)) == ws.j.Word && ss(Qs.sliceDoc(Ts - 1, Ts)) == ws.j.Word
                }(vs, fs, Fs.from, Fs.to)) return Ts.d.none
            } else if (Ks = fs.sliceDoc(Fs.from, Fs.to), !Ks) return Ts.d.none
          }
          let Us = [];
          for (let ws of ss.mQs) {
            let ss = new ls(fs.doc, Ks, ws.from, ws.to);
            for (; !ss.next().done;) {
              let {
                from: ws,
                to: Ds
              } = ss.value;
              if ((!vs || Ns(vs, fs, ws, Ds)) && (Fs.empty && ws <= Fs.from && Ds >= Fs.to ? Us.push(ns.range(ws, Ds)) : (ws >= Fs.to || Ds <= Fs.from) && Us.push(es.range(ws, Ds)), Us.length > Qs.maxMatches)) return Ts.d.none
            }
          }
          return Ts.d.set(Us)
        }
      }, {
        Uf: ss => ss.Uf
      }),
      Gs = Ts.k.baseTheme({
        ".cm-selectionMatch": {
          backgroundColor: "#99ff7780"
        },
        ".cm-searchMatch .cm-selectionMatch": {
          backgroundColor: "transparent"
        }
      });
    const Cs = ws.p.define({
      combine: ss => (0, ws.W)(ss, {
        top: !1,
        caseSensitive: !1,
        literal: !1,
        regexp: !1,
        wholeWord: !1,
        createPanel: ss => new fQ(ss),
        scrollToMatch: ss => Ts.k.scrollIntoView(ss)
      })
    });
    class ks {
      constructor(ss) {
        this.search = ss.search, this.caseSensitive = !!ss.caseSensitive, this.literal = !!ss.literal, this.regexp = !!ss.regexp, this.replace = ss.replace || "", this.valid = !!this.search && (!this.regexp || function(ss) {
          try {
            return new RegExp(ss, vs), !0
          } catch (Qs) {
            return !1
          }
        }(this.search)), this.unquoted = this.unquote(this.search), this.wholeWord = !!ss.wholeWord, this.test = ss.test
      }
      unquote(ss) {
        return this.literal ? ss : ss.replace(/\\([nrt\\])/g, ((ss, Qs) => "n" == Qs ? "\n" : "r" == Qs ? "\r" : "t" == Qs ? "\t" : "\\"))
      }
      eq(ss) {
        return this.search == ss.search && this.replace == ss.replace && this.caseSensitive == ss.caseSensitive && this.regexp == ss.regexp && this.wholeWord == ss.wholeWord && this.test == ss.test
      }
      create() {
        return this.regexp ? new us(this) : new Ls(this)
      }
      getCursor(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          fs = arguments.length > 2 ? arguments[2] : void 0,
          Ts = ss.doc ? ss : ws.n.create({
            doc: ss
          });
        return null == fs && (fs = Ts.doc.length), this.regexp ? ds(this, Ts, Qs, fs) : Zs(this, Ts, Qs, fs)
      }
    }
    class hs {
      constructor(ss) {
        this.spec = ss
      }
    }

    function Zs(ss, Qs, fs, Ts) {
      let Ds;
      var Ks, Fs;
      return ss.wholeWord && (Ks = Qs.doc, Fs = Qs.charCategorizer(Qs.selection.main.head), Ds = (ss, Qs, fs, Ts) => ((Ts > ss || Ts + fs.length < Qs) && (Ts = Math.max(0, ss - 2), fs = Ks.sliceString(Ts, Math.min(Ks.length, Qs + 2))), (Fs(ts(fs, ss - Ts)) != ws.j.Word || Fs(rs(fs, ss - Ts)) != ws.j.Word) && (Fs(rs(fs, Qs - Ts)) != ws.j.Word || Fs(ts(fs, Qs - Ts)) != ws.j.Word))), ss.test && (Ds = function(ss, Qs, fs) {
        return (Ts, ws, Ds, Ks) => {
          if (fs && !fs(Ts, ws, Ds, Ks)) return !1;
          let ls = Ts >= Ks && ws <= Ks + Ds.length ? Ds.slice(Ts - Ks, ws - Ks) : Qs.doc.sliceString(Ts, ws);
          return ss(ls, Qs, Ts, ws)
        }
      }(ss.test, Qs, Ds)), new ls(Qs.doc, ss.unquoted, fs, Ts, ss.caseSensitive ? void 0 : ss => ss.toLowerCase(), Ds)
    }
    class Ls extends hs {
      constructor(ss) {
        super(ss)
      }
      nextMatch(ss, Qs, fs) {
        let Ts = Zs(this.spec, ss, fs, ss.doc.length).nextOverlapping();
        if (Ts.done) {
          let fs = Math.min(ss.doc.length, Qs + this.spec.unquoted.length);
          Ts = Zs(this.spec, ss, 0, fs).nextOverlapping()
        }
        return Ts.done || Ts.value.from == Qs && Ts.value.to == fs ? null : Ts.value
      }
      prevMatchInRange(ss, Qs, fs) {
        for (let Ts = fs;;) {
          let fs = Math.max(Qs, Ts - 1e4 - this.spec.unquoted.length),
            ws = Zs(this.spec, ss, fs, Ts),
            Ds = null;
          for (; !ws.nextOverlapping().done;) Ds = ws.value;
          if (Ds) return Ds;
          if (fs == Qs) return null;
          Ts -= 1e4
        }
      }
      prevMatch(ss, Qs, fs) {
        let Ts = this.prevMatchInRange(ss, 0, Qs);
        return Ts || (Ts = this.prevMatchInRange(ss, Math.max(0, fs - this.spec.unquoted.length), ss.doc.length)), !Ts || Ts.from == Qs && Ts.to == fs ? null : Ts
      }
      getReplacement(ss) {
        return this.spec.unquote(this.spec.replace)
      }
      matchAll(ss, Qs) {
        let fs = Zs(this.spec, ss, 0, ss.doc.length),
          Ts = [];
        for (; !fs.next().done;) {
          if (Ts.length >= Qs) return null;
          Ts.push(fs.value)
        }
        return Ts
      }
      highlight(ss, Qs, fs, Ts) {
        let ws = Zs(this.spec, ss, Math.max(0, Qs - this.spec.unquoted.length), Math.min(fs + this.spec.unquoted.length, ss.doc.length));
        for (; !ws.next().done;) Ts(ws.value.from, ws.value.to)
      }
    }

    function ds(ss, Qs, fs, Ts) {
      let Ds;
      var Ks;
      return ss.wholeWord && (Ks = Qs.charCategorizer(Qs.selection.main.head), Ds = (ss, Qs, fs) => !fs[0].length || (Ks(ts(fs.input, fs.index)) != ws.j.Word || Ks(rs(fs.input, fs.index)) != ws.j.Word) && (Ks(rs(fs.input, fs.index + fs[0].length)) != ws.j.Word || Ks(ts(fs.input, fs.index + fs[0].length)) != ws.j.Word)), ss.test && (Ds = function(ss, Qs, fs) {
        return (Ts, ws, Ds) => (!fs || fs(Ts, ws, Ds)) && ss(Ds[0], Qs, Ts, ws)
      }(ss.test, Qs, Ds)), new Us(Qs.doc, ss.search, {
        ignoreCase: !ss.caseSensitive,
        test: Ds
      }, fs, Ts)
    }

    function ts(ss, Qs) {
      return ss.slice((0, ws._)(ss, Qs, !1), Qs)
    }

    function rs(ss, Qs) {
      return ss.slice(Qs, (0, ws._)(ss, Qs))
    }
    class us extends hs {
      nextMatch(ss, Qs, fs) {
        let Ts = ds(this.spec, ss, fs, ss.doc.length).next();
        return Ts.done && (Ts = ds(this.spec, ss, 0, Qs).next()), Ts.done ? null : Ts.value
      }
      prevMatchInRange(ss, Qs, fs) {
        for (let Ts = 1;; Ts++) {
          let ws = Math.max(Qs, fs - 1e4 * Ts),
            Ds = ds(this.spec, ss, ws, fs),
            Ks = null;
          for (; !Ds.next().done;) Ks = Ds.value;
          if (Ks && (ws == Qs || Ks.from > ws + 10)) return Ks;
          if (ws == Qs) return null
        }
      }
      prevMatch(ss, Qs, fs) {
        return this.prevMatchInRange(ss, 0, Qs) || this.prevMatchInRange(ss, fs, ss.doc.length)
      }
      getReplacement(ss) {
        return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g, ((Qs, fs) => {
          if ("&" == fs) return ss.match[0];
          if ("$" == fs) return "$";
          for (let Ts = fs.length; Ts > 0; Ts--) {
            let Qs = +fs.slice(0, Ts);
            if (Qs > 0 && Qs < ss.match.length) return ss.match[Qs] + fs.slice(Ts)
          }
          return Qs
        }))
      }
      matchAll(ss, Qs) {
        let fs = ds(this.spec, ss, 0, ss.doc.length),
          Ts = [];
        for (; !fs.next().done;) {
          if (Ts.length >= Qs) return null;
          Ts.push(fs.value)
        }
        return Ts
      }
      highlight(ss, Qs, fs, Ts) {
        let ws = ds(this.spec, ss, Math.max(0, Qs - 250), Math.min(fs + 250, ss.doc.length));
        for (; !ws.next().done;) Ts(ws.value.from, ws.value.to)
      }
    }
    const Is = ws.F.define(),
      ps = ws.F.define(),
      xs = ws.G.define({
        create: ss => new qs(Rs(ss).create(), null),
        update(ss, Qs) {
          for (let fs of Qs.effects) fs.is(Is) ? ss = new qs(fs.value.create(), ss.panel) : fs.is(ps) && (ss = new qs(ss.query, fs.value ? Xs : null));
          return ss
        },
        provide: ss => Ts.eb.from(ss, (ss => ss.panel))
      });
    class qs {
      constructor(ss, Qs) {
        this.query = ss, this.panel = Qs
      }
    }
    const ms = Ts.d.mark({
        class: "cm-searchMatch"
      }),
      is = Ts.d.mark({
        class: "cm-searchMatch cm-searchMatch-selected"
      }),
      Vs = Ts.s.fromClass(class {
        constructor(ss) {
          this.view = ss, this.Uf = this.highlight(ss.state.field(xs))
        }
        update(ss) {
          let Qs = ss.state.field(xs);
          (Qs != ss.startState.field(xs) || ss.docChanged || ss.selectionSet || ss.viewportChanged) && (this.Uf = this.highlight(Qs))
        }
        highlight(ss) {
          let {
            query: Qs,
            panel: fs
          } = ss;
          if (!fs || !Qs.spec.valid) return Ts.d.none;
          let {
            view: Ds
          } = this, Ks = new ws.y;
          for (let Ts = 0, ws = Ds.mQs, ls = ws.length; Ts < ls; Ts++) {
            let {
              from: ss,
              to: fs
            } = ws[Ts];
            for (; Ts < ls - 1 && fs > ws[Ts + 1].from - 500;) fs = ws[++Ts].to;
            Qs.highlight(Ds.state, ss, fs, ((ss, Qs) => {
              let fs = Ds.state.selection.DM.some((fs => fs.from == ss && fs.to == Qs));
              Ks.add(ss, Qs, fs ? is : ms)
            }))
          }
          return Ks.finish()
        }
      }, {
        Uf: ss => ss.Uf
      });

    function Es(ss) {
      return Qs => {
        let fs = Qs.state.field(xs, !1);
        return fs && fs.query.spec.valid ? ss(Qs, fs) : Ss(Qs)
      }
    }
    const zs = Es(((ss, Qs) => {
        let {
          query: fs
        } = Qs, {
          to: Ts
        } = ss.state.selection.main, Ds = fs.nextMatch(ss.state, Ts, Ts);
        if (!Ds) return !1;
        let Ks = ws.l.single(Ds.from, Ds.to),
          ls = ss.state.facet(Cs);
        return ss.dispatch({
          selection: Ks,
          effects: [KQ(ss, Ds), ls.scrollToMatch(Ks.main, ss)],
          userEvent: "select.search"
        }), os(ss), !0
      })),
      Ys = Es(((ss, Qs) => {
        let {
          query: fs
        } = Qs, {
          state: Ts
        } = ss, {
          from: Ds
        } = Ts.selection.main, Ks = fs.prevMatch(Ts, Ds, Ds);
        if (!Ks) return !1;
        let ls = ws.l.single(Ks.from, Ks.to),
          Fs = ss.state.facet(Cs);
        return ss.dispatch({
          selection: ls,
          effects: [KQ(ss, Ks), Fs.scrollToMatch(ls.main, ss)],
          userEvent: "select.search"
        }), os(ss), !0
      })),
      gs = Es(((ss, Qs) => {
        let {
          query: fs
        } = Qs, Ts = fs.matchAll(ss.state, 1e3);
        return !(!Ts || !Ts.length) && (ss.dispatch({
          selection: ws.l.create(Ts.map((ss => ws.l.range(ss.from, ss.to)))),
          userEvent: "select.search.matches"
        }), !0)
      })),
      bs = Es(((ss, Qs) => {
        let {
          query: fs
        } = Qs, {
          state: Ds
        } = ss, {
          from: Ks,
          to: ls
        } = Ds.selection.main;
        if (Ds.readOnly) return !1;
        let Fs = fs.nextMatch(Ds, Ks, Ks);
        if (!Fs) return !1;
        let vs, Us, Hs = Fs,
          as = [],
          Bs = [];
        Hs.from == Ks && Hs.to == ls && (Us = Ds.toText(fs.getReplacement(Hs)), as.push({
          from: Hs.from,
          to: Hs.to,
          insert: Us
        }), Hs = fs.nextMatch(Ds, Hs.from, Hs.to), Bs.push(Ts.k.announce.of(Ds.phrase("replaced match on line $", Ds.doc.lineAt(Ks).number) + ".")));
        let Os = ss.state.changes(as);
        return Hs && (vs = ws.l.single(Hs.from, Hs.to).map(Os), Bs.push(KQ(ss, Hs)), Bs.push(Ds.facet(Cs).scrollToMatch(vs.main, ss))), ss.dispatch({
          changes: Os,
          selection: vs,
          effects: Bs,
          userEvent: "input.replace"
        }), !0
      })),
      Ws = Es(((ss, Qs) => {
        let {
          query: fs
        } = Qs;
        if (ss.state.readOnly) return !1;
        let ws = fs.matchAll(ss.state, 1e9).map((ss => {
          let {
            from: Qs,
            to: Ts
          } = ss;
          return {
            from: Qs,
            to: Ts,
            insert: fs.getReplacement(ss)
          }
        }));
        if (!ws.length) return !1;
        let Ds = ss.state.phrase("replaced $ matches", ws.length) + ".";
        return ss.dispatch({
          changes: ws,
          effects: Ts.k.announce.of(Ds),
          userEvent: "input.replace.all"
        }), !0
      }));

    function Xs(ss) {
      return ss.state.facet(Cs).createPanel(ss)
    }

    function Rs(ss, Qs) {
      var fs, Ts, ws, Ds, Ks;
      let ls = ss.selection.main,
        Fs = ls.empty || ls.to > ls.from + 100 ? "" : ss.sliceDoc(ls.from, ls.to);
      if (Qs && !Fs) return Qs;
      let vs = ss.facet(Cs);
      return new ks({
        search: (null !== (fs = null === Qs || void 0 === Qs ? void 0 : Qs.literal) && void 0 !== fs ? fs : vs.literal) ? Fs : Fs.replace(/\n/g, "\\n"),
        caseSensitive: null !== (Ts = null === Qs || void 0 === Qs ? void 0 : Qs.caseSensitive) && void 0 !== Ts ? Ts : vs.caseSensitive,
        literal: null !== (ws = null === Qs || void 0 === Qs ? void 0 : Qs.literal) && void 0 !== ws ? ws : vs.literal,
        regexp: null !== (Ds = null === Qs || void 0 === Qs ? void 0 : Qs.regexp) && void 0 !== Ds ? Ds : vs.regexp,
        wholeWord: null !== (Ks = null === Qs || void 0 === Qs ? void 0 : Qs.wholeWord) && void 0 !== Ks ? Ks : vs.wholeWord
      })
    }

    function Ps(ss) {
      let Qs = (0, Ts.E)(ss, Xs);
      return Qs && Qs.dom.querySelector("[main-field]")
    }

    function os(ss) {
      let Qs = Ps(ss);
      Qs && Qs == ss.root.activeElement && Qs.select()
    }
    const Ss = ss => {
        let Qs = ss.state.field(xs, !1);
        if (Qs && Qs.panel) {
          let fs = Ps(ss);
          if (fs && fs != ss.root.activeElement) {
            let Ts = Rs(ss.state, Qs.query.spec);
            Ts.valid && ss.dispatch({
              effects: Is.of(Ts)
            }), fs.focus(), fs.select()
          }
        } else ss.dispatch({
          effects: [ps.of(!0), Qs ? Is.of(Rs(ss.state, Qs.query.spec)) : ws.F.appendConfig.of(FQ)]
        });
        return !0
      },
      sQ = ss => {
        let Qs = ss.state.field(xs, !1);
        if (!Qs || !Qs.panel) return !1;
        let fs = (0, Ts.E)(ss, Xs);
        return fs && fs.dom.contains(ss.root.activeElement) && ss.focus(), ss.dispatch({
          effects: ps.of(!1)
        }), !0
      },
      QQ = [{
        key: "Mod-f",
        run: Ss,
        scope: "editor search-panel"
      }, {
        key: "F3",
        run: zs,
        shift: Ys,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Mod-g",
        run: zs,
        shift: Ys,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Escape",
        run: sQ,
        scope: "editor search-panel"
      }, {
        key: "Mod-Shift-l",
        run: ss => {
          let {
            state: Qs,
            dispatch: fs
          } = ss, Ts = Qs.selection;
          if (Ts.DM.length > 1 || Ts.main.empty) return !1;
          let {
            from: Ds,
            to: Ks
          } = Ts.main, Fs = [], vs = 0;
          for (let Us = new ls(Qs.doc, Qs.sliceDoc(Ds, Ks)); !Us.next().done;) {
            if (Fs.length > 1e3) return !1;
            Us.value.from == Ds && (vs = Fs.length), Fs.push(ws.l.range(Us.value.from, Us.value.to))
          }
          return fs(Qs.update({
            selection: ws.l.create(Fs, vs),
            userEvent: "select.search.matches"
          })), !0
        }
      }, {
        key: "Mod-Alt-g",
        run: ss => {
          let {
            state: Qs
          } = ss, fs = String(Qs.doc.lineAt(ss.state.selection.main.head).number), {
            close: Ds,
            result: Ks
          } = (0, Ts.cb)(ss, {
            label: Qs.phrase("Go to line"),
            input: {
              type: "text",
              name: "line",
              value: fs
            },
            focus: !0,
            submitLabel: Qs.phrase("go")
          });
          return Ks.then((fs => {
            let Ks = fs && /^([+-])?(\d+)?(:\d+)?(%)?$/.exec(fs.elements.line.value);
            if (!Ks) return void ss.dispatch({
              effects: Ds
            });
            let ls = Qs.doc.lineAt(Qs.selection.main.head),
              [, Fs, vs, Us, Hs] = Ks,
              as = Us ? +Us.slice(1) : 0,
              Bs = vs ? +vs : ls.number;
            if (vs && Hs) {
              let ss = Bs / 100;
              Fs && (ss = ss * ("-" == Fs ? -1 : 1) + ls.number / Qs.doc.lines), Bs = Math.round(Qs.doc.lines * ss)
            } else vs && Fs && (Bs = Bs * ("-" == Fs ? -1 : 1) + ls.number);
            let Os = Qs.doc.line(Math.max(1, Math.min(Qs.doc.lines, Bs))),
              As = ws.l.cursor(Os.from + Math.max(0, Math.min(as, Os.length)));
            ss.dispatch({
              effects: [Ds, Ts.k.scrollIntoView(As.from, {
                y: "center"
              })],
              selection: As
            })
          })), !0
        }
      }, {
        key: "Mod-d",
        run: ss => {
          let {
            state: Qs,
            dispatch: fs
          } = ss, {
            DM: Ds
          } = Qs.selection;
          if (Ds.some((ss => ss.from === ss.to))) return (ss => {
            let {
              state: Qs,
              dispatch: fs
            } = ss, {
              selection: Ts
            } = Qs, Ds = ws.l.create(Ts.DM.map((ss => Qs.wordAt(ss.head) || ws.l.cursor(ss.head))), Ts.mainIndex);
            return !Ds.eq(Ts) && (fs(Qs.update({
              selection: Ds
            })), !0)
          })({
            state: Qs,
            dispatch: fs
          });
          let Ks = Qs.sliceDoc(Ds[0].from, Ds[0].to);
          if (Qs.selection.DM.some((ss => Qs.sliceDoc(ss.from, ss.to) != Ks))) return !1;
          let Fs = function(ss, Qs) {
            let {
              main: fs,
              DM: Ts
            } = ss.selection, ws = ss.wordAt(fs.head), Ds = ws && ws.from == fs.from && ws.to == fs.to;
            for (let Ks = !1, Fs = new ls(ss.doc, Qs, Ts[Ts.length - 1].to);;) {
              if (Fs.next(), !Fs.done) {
                if (Ks && Ts.some((ss => ss.from == Fs.value.from))) continue;
                if (Ds) {
                  let Qs = ss.wordAt(Fs.value.from);
                  if (!Qs || Qs.from != Fs.value.from || Qs.to != Fs.value.to) continue
                }
                return Fs.value
              }
              if (Ks) return null;
              Fs = new ls(ss.doc, Qs, 0, Math.max(0, Ts[Ts.length - 1].from - 1)), Ks = !0
            }
          }(Qs, Ks);
          return !!Fs && (fs(Qs.update({
            selection: Qs.selection.addRange(ws.l.range(Fs.from, Fs.to), !1),
            effects: Ts.k.scrollIntoView(Fs.to)
          })), !0)
        },
        preventDefault: !0
      }];
    class fQ {
      constructor(ss) {
        this.view = ss;
        let Qs = this.query = ss.state.field(xs).query.spec;

        function fs(ss, Qs, fs) {
          return (0, Ds.d)("button", {
            class: "cm-button",
            name: ss,
            onclick: Qs,
            type: "button"
          }, fs)
        }
        this.commit = this.commit.bind(this), this.searchField = (0, Ds.d)("input", {
          value: Qs.search,
          placeholder: TQ(ss, "Find"),
          "aria-label": TQ(ss, "Find"),
          class: "cm-textfield",
          name: "search",
          form: "",
          "main-field": "true",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.replaceField = (0, Ds.d)("input", {
          value: Qs.replace,
          placeholder: TQ(ss, "Replace"),
          "aria-label": TQ(ss, "Replace"),
          class: "cm-textfield",
          name: "replace",
          form: "",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.caseField = (0, Ds.d)("input", {
          type: "checkbox",
          name: "case",
          form: "",
          checked: Qs.caseSensitive,
          onchange: this.commit
        }), this.reField = (0, Ds.d)("input", {
          type: "checkbox",
          name: "re",
          form: "",
          checked: Qs.regexp,
          onchange: this.commit
        }), this.wordField = (0, Ds.d)("input", {
          type: "checkbox",
          name: "word",
          form: "",
          checked: Qs.wholeWord,
          onchange: this.commit
        }), this.dom = (0, Ds.d)("div", {
          onkeydown: ss => this.keydown(ss),
          class: "cm-search"
        }, [this.searchField, fs("next", (() => zs(ss)), [TQ(ss, "next")]), fs("prev", (() => Ys(ss)), [TQ(ss, "previous")]), fs("select", (() => gs(ss)), [TQ(ss, "all")]), (0, Ds.d)("label", null, [this.caseField, TQ(ss, "match case")]), (0, Ds.d)("label", null, [this.reField, TQ(ss, "regexp")]), (0, Ds.d)("label", null, [this.wordField, TQ(ss, "by word")]), ...ss.state.readOnly ? [] : [(0, Ds.d)("br"), this.replaceField, fs("replace", (() => bs(ss)), [TQ(ss, "replace")]), fs("replaceAll", (() => Ws(ss)), [TQ(ss, "replace all")])], (0, Ds.d)("button", {
          name: "close",
          onclick: () => sQ(ss),
          "aria-label": TQ(ss, "close"),
          type: "button"
        }, ["\xd7"])])
      }
      commit() {
        let ss = new ks({
          search: this.searchField.value,
          caseSensitive: this.caseField.checked,
          regexp: this.reField.checked,
          wholeWord: this.wordField.checked,
          replace: this.replaceField.value
        });
        ss.eq(this.query) || (this.query = ss, this.view.dispatch({
          effects: Is.of(ss)
        }))
      }
      keydown(ss) {
        (0, Ts.ab)(this.view, ss, "search-panel") ? ss.preventDefault(): 13 == ss.keyCode && ss.target == this.searchField ? (ss.preventDefault(), (ss.shiftKey ? Ys : zs)(this.view)) : 13 == ss.keyCode && ss.target == this.replaceField && (ss.preventDefault(), bs(this.view))
      }
      update(ss) {
        for (let Qs of ss.transactions)
          for (let ss of Qs.effects) ss.is(Is) && !ss.value.eq(this.query) && this.setQuery(ss.value)
      }
      setQuery(ss) {
        this.query = ss, this.searchField.value = ss.search, this.replaceField.value = ss.replace, this.caseField.checked = ss.caseSensitive, this.reField.checked = ss.regexp, this.wordField.checked = ss.wholeWord
      }
      mount() {
        this.searchField.select()
      }
      get pos() {
        return 80
      }
      get top() {
        return this.view.state.facet(Cs).top
      }
    }

    function TQ(ss, Qs) {
      return ss.state.phrase(Qs)
    }
    const wQ = 30,
      DQ = /[\s\.,:;?!]/;

    function KQ(ss, Qs) {
      let {
        from: fs,
        to: ws
      } = Qs, Ds = ss.state.doc.lineAt(fs), Ks = ss.state.doc.lineAt(ws).to, ls = Math.max(Ds.from, fs - wQ), Fs = Math.min(Ks, ws + wQ), vs = ss.state.sliceDoc(ls, Fs);
      if (ls != Ds.from)
        for (let Ts = 0; Ts < wQ; Ts++)
          if (!DQ.test(vs[Ts + 1]) && DQ.test(vs[Ts])) {
            vs = vs.slice(Ts);
            break
          } if (Fs != Ks)
        for (let Ts = vs.length - 1; Ts > vs.length - wQ; Ts--)
          if (!DQ.test(vs[Ts - 1]) && DQ.test(vs[Ts])) {
            vs = vs.slice(0, Ts);
            break
          } return Ts.k.announce.of(`${ss.state.phrase("current match")}. ${vs} ${ss.state.phrase("on line")} ${Ds.number}.`)
    }
    const lQ = Ts.k.baseTheme({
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
      FQ = [xs, ws.v.low(Vs), lQ]
  },
  54156: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => us,
      g: () => HQ,
      k: () => tw,
      o: () => UK,
      s: () => oQ,
      u: () => ts,
      v: () => uD,
      z: () => QD,
      C: () => UD,
      E: () => QK,
      H: () => oD,
      I: () => AK,
      L: () => GD,
      K: () => IK,
      M: () => eD,
      Q: () => PD,
      R: () => mw,
      U: () => tK,
      W: () => WQ,
      X: () => hD,
      _: () => tD,
      ab: () => Ew,
      cb: () => KK,
      eb: () => DK,
      gb: () => YD
    });
    for (var Ts = fs(54147), ws = fs(54161), Ds = {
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
      }, Ks = {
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
      }, ls = "undefined" != typeof navigator && /Mac/.test(navigator.platform), Fs = "undefined" != typeof navigator && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent), vs = 0; vs < 10; vs++) Ds[48 + vs] = Ds[96 + vs] = String(vs);
    for (vs = 1; vs <= 24; vs++) Ds[vs + 111] = "F" + vs;
    for (vs = 65; vs <= 90; vs++) Ds[vs] = String.fromCharCode(vs + 32), Ks[vs] = String.fromCharCode(vs);
    for (var Us in Ds) Ks.hasOwnProperty(Us) || (Ks[Us] = Ds[Us]);
    var Hs = fs(54165);
    let as = "undefined" != typeof navigator ? navigator : {
        userAgent: "",
        vendor: "",
        platform: ""
      },
      Bs = "undefined" != typeof document ? document : {
        documentElement: {
          style: {}
        }
      };
    const Os = /Edge\/(\d+)/.exec(as.userAgent),
      As = /MSIE \d/.test(as.userAgent),
      Ms = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(as.userAgent),
      ys = !!(As || Ms || Os),
      es = !ys && /gecko\/(\d+)/i.test(as.userAgent),
      ns = !ys && /Chrome\/(\d+)/.exec(as.userAgent),
      Ns = "webkitFontSmoothing" in Bs.documentElement.style,
      cs = !ys && /Apple Computer/.test(as.vendor),
      Gs = cs && (/Mobile\/\w+/.test(as.userAgent) || as.maxTouchPoints > 2);
    var Cs = {
      mac: Gs || /Mac/.test(as.platform),
      windows: /Win/.test(as.platform),
      linux: /Linux|X11/.test(as.platform),
      ie: ys,
      ie_version: As ? Bs.documentMode || 6 : Ms ? +Ms[1] : Os ? +Os[1] : 0,
      gecko: es,
      gecko_version: es ? +(/Firefox\/(\d+)/.exec(as.userAgent) || [0, 0])[1] : 0,
      chrome: !!ns,
      chrome_version: ns ? +ns[1] : 0,
      ios: Gs,
      android: /Android\b/.test(as.userAgent),
      webkit: Ns,
      webkit_version: Ns ? +(/\bAppleWebKit\/(\d+)/.exec(as.userAgent) || [0, 0])[1] : 0,
      safari: cs,
      safari_version: cs ? +(/\bVersion\/(\d+(\.\d+)?)/.exec(as.userAgent) || [0, 0])[1] : 0,
      tabSize: null != Bs.documentElement.style.tabSize ? "tab-size" : "-moz-tab-size"
    };

    function ks(ss, Qs) {
      for (let fs in ss) "class" == fs && Qs.class ? Qs.class += " " + ss.class : "style" == fs && Qs.style ? Qs.style += ";" + ss.style : Qs[fs] = ss[fs];
      return Qs
    }
    const hs = Object.create(null);

    function Zs(ss, Qs, fs) {
      if (ss == Qs) return !0;
      ss || (ss = hs), Qs || (Qs = hs);
      let Ts = Object.keys(ss),
        ws = Object.keys(Qs);
      if (Ts.length - (fs && Ts.indexOf(fs) > -1 ? 1 : 0) != ws.length - (fs && ws.indexOf(fs) > -1 ? 1 : 0)) return !1;
      for (let Ds of Ts)
        if (Ds != fs && (-1 == ws.indexOf(Ds) || ss[Ds] !== Qs[Ds])) return !1;
      return !0
    }

    function Ls(ss, Qs, fs) {
      let Ts = !1;
      if (Qs)
        for (let ws in Qs) fs && ws in fs || (Ts = !0, "style" == ws ? ss.style.cssText = "" : ss.removeAttribute(ws));
      if (fs)
        for (let ws in fs) Qs && Qs[ws] == fs[ws] || (Ts = !0, "style" == ws ? ss.style.cssText = fs[ws] : ss.setAttribute(ws, fs[ws]));
      return Ts
    }

    function ds(ss) {
      let Qs = Object.create(null);
      for (let fs = 0; fs < ss.attributes.length; fs++) {
        let Ts = ss.attributes[fs];
        Qs[Ts.name] = Ts.value
      }
      return Qs
    }
    class ts {
      eq(ss) {
        return !1
      }
      updateDOM(ss, Qs, fs) {
        return !1
      }
      compare(ss) {
        return this == ss || this.constructor == ss.constructor && this.eq(ss)
      }
      get estimatedHeight() {
        return -1
      }
      get lineBreaks() {
        return 0
      }
      ignoreEvent(ss) {
        return !0
      }
      coordsAt(ss, Qs, fs) {
        return null
      }
      get isHidden() {
        return !1
      }
      get editable() {
        return !1
      }
      destroy(ss) {}
    }
    var rs = function(ss) {
      return ss[ss.Text = 0] = "Text", ss[ss.WidgetBefore = 1] = "WidgetBefore", ss[ss.WidgetAfter = 2] = "WidgetAfter", ss[ss.WidgetRange = 3] = "WidgetRange", ss
    }(rs || (rs = {}));
    class us extends Ts.C {
      constructor(ss, Qs, fs, Ts) {
        super(), this.startSide = ss, this.endSide = Qs, this.widget = fs, this.spec = Ts
      }
      get heightRelevant() {
        return !1
      }
      static mark(ss) {
        return new Is(ss)
      }
      static widget(ss) {
        let Qs = Math.max(-1e4, Math.min(1e4, ss.side || 0)),
          fs = !!ss.block;
        return Qs += fs && !ss.inlineOrder ? Qs > 0 ? 3e8 : -4e8 : Qs > 0 ? 1e8 : -1e8, new xs(ss, Qs, Qs, fs, ss.widget || null, !1)
      }
      static replace(ss) {
        let Qs, fs, Ts = !!ss.block;
        if (ss.isBlockGap) Qs = -5e8, fs = 4e8;
        else {
          let {
            start: ws,
            end: Ds
          } = qs(ss, Ts);
          Qs = (ws ? Ts ? -3e8 : -1 : 5e8) - 1, fs = 1 + (Ds ? Ts ? 2e8 : 1 : -6e8)
        }
        return new xs(ss, Qs, fs, Ts, ss.widget || null, !0)
      }
      static line(ss) {
        return new ps(ss)
      }
      static set(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return Ts.A.of(ss, Qs)
      }
      hasHeight() {
        return !!this.widget && this.widget.estimatedHeight > -1
      }
    }
    us.none = Ts.A.empty;
    class Is extends us {
      constructor(ss) {
        let {
          start: Qs,
          end: fs
        } = qs(ss);
        super(Qs ? -1 : 5e8, fs ? 1 : -6e8, null, ss), this.tagName = ss.tagName || "span", this.attrs = ss.class && ss.attributes ? ks(ss.attributes, {
          class: ss.class
        }) : ss.class ? {
          class: ss.class
        } : ss.attributes || hs
      }
      eq(ss) {
        return this == ss || ss instanceof Is && this.tagName == ss.tagName && Zs(this.attrs, ss.attrs)
      }
      range(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss;
        if (ss >= Qs) throw new RangeError("Mark decorations may not be empty");
        return super.range(ss, Qs)
      }
    }
    Is.prototype.point = !1;
    class ps extends us {
      constructor(ss) {
        super(-2e8, -2e8, null, ss)
      }
      eq(ss) {
        return ss instanceof ps && this.spec.class == ss.spec.class && Zs(this.spec.attributes, ss.spec.attributes)
      }
      range(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss;
        if (Qs != ss) throw new RangeError("Line decoration ranges must be zero-length");
        return super.range(ss, Qs)
      }
    }
    ps.prototype.mapMode = Ts.r.TrackBefore, ps.prototype.point = !0;
    class xs extends us {
      constructor(ss, Qs, fs, ws, Ds, Ks) {
        super(Qs, fs, Ds, ss), this.block = ws, this.isReplace = Ks, this.mapMode = ws ? Qs <= 0 ? Ts.r.TrackBefore : Ts.r.TrackAfter : Ts.r.TrackDel
      }
      get type() {
        return this.startSide != this.endSide ? rs.WidgetRange : this.startSide <= 0 ? rs.WidgetBefore : rs.WidgetAfter
      }
      get heightRelevant() {
        return this.block || !!this.widget && (this.widget.estimatedHeight >= 5 || this.widget.lineBreaks > 0)
      }
      eq(ss) {
        return ss instanceof xs && (Qs = this.widget, fs = ss.widget, Qs == fs || !!(Qs && fs && Qs.compare(fs))) && this.block == ss.block && this.startSide == ss.startSide && this.endSide == ss.endSide;
        var Qs, fs
      }
      range(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss;
        if (this.isReplace && (ss > Qs || ss == Qs && this.startSide > 0 && this.endSide <= 0)) throw new RangeError("Invalid range for replacement decoration");
        if (!this.isReplace && Qs != ss) throw new RangeError("Widget decorations can only have zero-length ranges");
        return super.range(ss, Qs)
      }
    }

    function qs(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        {
          inclusiveStart: fs,
          inclusiveEnd: Ts
        } = ss;
      return null == fs && (fs = ss.inclusive), null == Ts && (Ts = ss.inclusive), {
        start: null !== fs && void 0 !== fs ? fs : Qs,
        end: null !== Ts && void 0 !== Ts ? Ts : Qs
      }
    }

    function ms(ss, Qs, fs) {
      let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        ws = fs.length - 1;
      ws >= 0 && fs[ws] + Ts >= ss ? fs[ws] = Math.max(fs[ws], Qs) : fs.push(ss, Qs)
    }
    xs.prototype.point = !0;
    class is extends Ts.C {
      constructor(ss, Qs) {
        super(), this.tagName = ss, this.attributes = Qs
      }
      eq(ss) {
        return ss == this || ss instanceof is && this.tagName == ss.tagName && Zs(this.attributes, ss.attributes)
      }
      static create(ss) {
        return new is(ss.tagName, ss.attributes || hs)
      }
      static set(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return Ts.A.of(ss, Qs)
      }
    }

    function Vs(ss) {
      let Qs;
      return Qs = 11 == ss.nodeType ? ss.getSelection ? ss : ss.ownerDocument : ss, Qs.getSelection()
    }

    function Es(ss, Qs) {
      return !!Qs && (ss == Qs || ss.contains(1 != Qs.nodeType ? Qs.parentNode : Qs))
    }

    function zs(ss, Qs) {
      if (!Qs.anchorNode) return !1;
      try {
        return Es(ss, Qs.anchorNode)
      } catch (fs) {
        return !1
      }
    }

    function Ys(ss) {
      return 3 == ss.nodeType ? DQ(ss, 0, ss.nodeValue.length).getClientRects() : 1 == ss.nodeType ? ss.getClientRects() : []
    }

    function gs(ss, Qs, fs, Ts) {
      return !!fs && (Xs(ss, Qs, fs, Ts, -1) || Xs(ss, Qs, fs, Ts, 1))
    }

    function bs(ss) {
      for (var Qs = 0;; Qs++)
        if (!(ss = ss.previousSibling)) return Qs
    }

    function Ws(ss) {
      return 1 == ss.nodeType && /^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(ss.nodeName)
    }

    function Xs(ss, Qs, fs, Ts, ws) {
      for (;;) {
        if (ss == fs && Qs == Ts) return !0;
        if (Qs == (ws < 0 ? 0 : Rs(ss))) {
          if ("DIV" == ss.nodeName) return !1;
          let fs = ss.parentNode;
          if (!fs || 1 != fs.nodeType) return !1;
          Qs = bs(ss) + (ws < 0 ? 0 : 1), ss = fs
        } else {
          if (1 != ss.nodeType) return !1;
          if (1 == (ss = ss.childNodes[Qs + (ws < 0 ? -1 : 0)]).nodeType && "false" == ss.contentEditable) return !1;
          Qs = ws < 0 ? Rs(ss) : 0
        }
      }
    }

    function Rs(ss) {
      return 3 == ss.nodeType ? ss.nodeValue.length : ss.childNodes.length
    }

    function Ps(ss, Qs) {
      let fs = Qs ? ss.left : ss.right;
      return {
        left: fs,
        right: fs,
        top: ss.top,
        bottom: ss.bottom
      }
    }

    function os(ss) {
      let Qs = ss.visualViewport;
      return Qs ? {
        left: 0,
        right: Qs.width,
        top: 0,
        bottom: Qs.height
      } : {
        left: 0,
        right: ss.innerWidth,
        top: 0,
        bottom: ss.innerHeight
      }
    }

    function Ss(ss, Qs) {
      let fs = Qs.width / ss.offsetWidth,
        Ts = Qs.height / ss.offsetHeight;
      return (fs > .995 && fs < 1.005 || !isFinite(fs) || Math.abs(Qs.width - ss.offsetWidth) < 1) && (fs = 1), (Ts > .995 && Ts < 1.005 || !isFinite(Ts) || Math.abs(Qs.height - ss.offsetHeight) < 1) && (Ts = 1), {
        scaleX: fs,
        scaleY: Ts
      }
    }

    function sQ(ss) {
      let Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
        fs = ss.ownerDocument,
        Ts = null,
        ws = null;
      for (let Ds = ss.parentNode; Ds && (Ds != fs.body && (Qs && !Ts || !ws));)
        if (1 == Ds.nodeType) !ws && Ds.scrollHeight > Ds.clientHeight && (ws = Ds), Qs && !Ts && Ds.scrollWidth > Ds.clientWidth && (Ts = Ds), Ds = Ds.assignedSlot || Ds.parentNode;
        else {
          if (11 != Ds.nodeType) break;
          Ds = Ds.host
        } return {
        x: Ts,
        y: ws
      }
    }
    is.prototype.startSide = is.prototype.endSide = -1;
    class QQ {
      constructor() {
        this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0
      }
      eq(ss) {
        return this.anchorNode == ss.anchorNode && this.anchorOffset == ss.anchorOffset && this.focusNode == ss.focusNode && this.focusOffset == ss.focusOffset
      }
      setRange(ss) {
        let {
          anchorNode: Qs,
          focusNode: fs
        } = ss;
        this.set(Qs, Math.min(ss.anchorOffset, Qs ? Rs(Qs) : 0), fs, Math.min(ss.focusOffset, fs ? Rs(fs) : 0))
      }
      set(ss, Qs, fs, Ts) {
        this.anchorNode = ss, this.anchorOffset = Qs, this.focusNode = fs, this.focusOffset = Ts
      }
    }
    let fQ, TQ = null;

    function wQ(ss) {
      if (ss.setActive) return ss.setActive();
      if (TQ) return ss.focus(TQ);
      let Qs = [];
      for (let fs = ss; fs && (Qs.push(fs, fs.scrollTop, fs.scrollLeft), fs != fs.ownerDocument); fs = fs.parentNode);
      if (ss.focus(null == TQ ? {
          get preventScroll() {
            return TQ = {
              preventScroll: !0
            }, !0
          }
        } : void 0), !TQ) {
        TQ = !1;
        for (let ss = 0; ss < Qs.length;) {
          let fs = Qs[ss++],
            Ts = Qs[ss++],
            ws = Qs[ss++];
          fs.scrollTop != Ts && (fs.scrollTop = Ts), fs.scrollLeft != ws && (fs.scrollLeft = ws)
        }
      }
    }

    function DQ(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Qs,
        Ts = fQ || (fQ = document.createRange());
      return Ts.setEnd(ss, fs), Ts.setStart(ss, Qs), Ts
    }

    function KQ(ss, Qs, fs, Ts) {
      let ws = {
        key: Qs,
        code: Qs,
        keyCode: fs,
        which: fs,
        cancelable: !0
      };
      Ts && ({
        altKey: ws.altKey,
        ctrlKey: ws.ctrlKey,
        shiftKey: ws.shiftKey,
        metaKey: ws.metaKey
      } = Ts);
      let Ds = new KeyboardEvent("keydown", ws);
      Ds.synthetic = !0, ss.dispatchEvent(Ds);
      let Ks = new KeyboardEvent("keyup", ws);
      return Ks.synthetic = !0, ss.dispatchEvent(Ks), Ds.defaultPrevented || Ks.defaultPrevented
    }

    function lQ(ss) {
      return ss instanceof Window ? ss.pageYOffset > Math.max(0, ss.document.documentElement.scrollHeight - ss.innerHeight - 4) : ss.scrollTop > Math.max(1, ss.scrollHeight - ss.clientHeight - 4)
    }

    function FQ(ss, Qs) {
      for (let fs = ss, Ts = Qs;;) {
        if (3 == fs.nodeType && Ts > 0) return {
          node: fs,
          offset: Ts
        };
        if (1 == fs.nodeType && Ts > 0) {
          if ("false" == fs.contentEditable) return null;
          fs = fs.childNodes[Ts - 1], Ts = Rs(fs)
        } else {
          if (!fs.parentNode || Ws(fs)) return null;
          Ts = bs(fs), fs = fs.parentNode
        }
      }
    }

    function vQ(ss, Qs) {
      for (let fs = ss, Ts = Qs;;) {
        if (3 == fs.nodeType && Ts < fs.nodeValue.length) return {
          node: fs,
          offset: Ts
        };
        if (1 == fs.nodeType && Ts < fs.childNodes.length) {
          if ("false" == fs.contentEditable) return null;
          fs = fs.childNodes[Ts], Ts = 0
        } else {
          if (!fs.parentNode || Ws(fs)) return null;
          Ts = bs(fs) + 1, fs = fs.parentNode
        }
      }
    }
    Cs.safari && Cs.safari_version >= 26 && (TQ = !1);
    class UQ {
      constructor(ss, Qs) {
        let fs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.node = ss, this.offset = Qs, this.precise = fs
      }
      static before(ss, Qs) {
        return new UQ(ss.parentNode, bs(ss), Qs)
      }
      static after(ss, Qs) {
        return new UQ(ss.parentNode, bs(ss) + 1, Qs)
      }
    }
    var HQ = function(ss) {
      return ss[ss.LTR = 0] = "LTR", ss[ss.RTL = 1] = "RTL", ss
    }(HQ || (HQ = {}));
    const aQ = HQ.LTR,
      BQ = HQ.RTL;

    function OQ(ss) {
      let Qs = [];
      for (let fs = 0; fs < ss.length; fs++) Qs.push(1 << +ss[fs]);
      return Qs
    }
    const AQ = OQ("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"),
      MQ = OQ("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333"),
      yQ = Object.create(null),
      eQ = [];
    for (let pK of ["()", "[]", "{}"]) {
      let ss = pK.charCodeAt(0),
        Qs = pK.charCodeAt(1);
      yQ[ss] = Qs, yQ[Qs] = -ss
    }

    function nQ(ss) {
      return ss <= 247 ? AQ[ss] : 1424 <= ss && ss <= 1524 ? 2 : 1536 <= ss && ss <= 1785 ? MQ[ss - 1536] : 1774 <= ss && ss <= 2220 ? 4 : 8192 <= ss && ss <= 8204 ? 256 : 64336 <= ss && ss <= 65023 ? 4 : 1
    }
    const NQ = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/;
    class cQ {
      get dir() {
        return this.level % 2 ? BQ : aQ
      }
      constructor(ss, Qs, fs) {
        this.from = ss, this.to = Qs, this.level = fs
      }
      side(ss, Qs) {
        return this.dir == Qs == ss ? this.to : this.from
      }
      forward(ss, Qs) {
        return ss == (this.dir == Qs)
      }
      static find(ss, Qs, fs, Ts) {
        let ws = -1;
        for (let Ds = 0; Ds < ss.length; Ds++) {
          let Ks = ss[Ds];
          if (Ks.from <= Qs && Ks.to >= Qs) {
            if (Ks.level == fs) return Ds;
            (ws < 0 || (0 != Ts ? Ts < 0 ? Ks.from < Qs : Ks.to > Qs : ss[ws].level > Ks.level)) && (ws = Ds)
          }
        }
        if (ws < 0) throw new RangeError("Index out of range");
        return ws
      }
    }

    function GQ(ss, Qs) {
      if (ss.length != Qs.length) return !1;
      for (let fs = 0; fs < ss.length; fs++) {
        let Ts = ss[fs],
          ws = Qs[fs];
        if (Ts.from != ws.from || Ts.to != ws.to || Ts.direction != ws.direction || !GQ(Ts.inner, ws.inner)) return !1
      }
      return !0
    }
    const jQ = [];

    function CQ(ss, Qs, fs, Ts, ws, Ds, Ks) {
      let ls = Ts % 2 ? 2 : 1;
      if (Ts % 2 == ws % 2)
        for (let Fs = Qs, vs = 0; Fs < fs;) {
          let Qs = !0,
            Us = !1;
          if (vs == Ds.length || Fs < Ds[vs].from) {
            let ss = jQ[Fs];
            ss != ls && (Qs = !1, Us = 16 == ss)
          }
          let Hs = Qs || 1 != ls ? null : [],
            as = Qs ? Ts : Ts + 1,
            Bs = Fs;
          ss: for (;;)
            if (vs < Ds.length && Bs == Ds[vs].from) {
              if (Us) break ss;
              let Os = Ds[vs];
              if (!Qs)
                for (let ss = Os.to, Qs = vs + 1;;) {
                  if (ss == fs) break ss;
                  if (!(Qs < Ds.length && Ds[Qs].from == ss)) {
                    if (jQ[ss] == ls) break ss;
                    break
                  }
                  ss = Ds[Qs++].to
                }
              if (vs++, Hs) Hs.push(Os);
              else {
                Os.from > Fs && Ks.push(new cQ(Fs, Os.from, as)), kQ(ss, Os.direction == aQ != !(as % 2) ? Ts + 1 : Ts, ws, Os.inner, Os.from, Os.to, Ks), Fs = Os.to
              }
              Bs = Os.to
            } else {
              if (Bs == fs || (Qs ? jQ[Bs] != ls : jQ[Bs] == ls)) break;
              Bs++
            } Hs ? CQ(ss, Fs, Bs, Ts + 1, ws, Hs, Ks) : Fs < Bs && Ks.push(new cQ(Fs, Bs, as)), Fs = Bs
        } else
          for (let Fs = fs, vs = Ds.length; Fs > Qs;) {
            let fs = !0,
              Us = !1;
            if (!vs || Fs > Ds[vs - 1].to) {
              let ss = jQ[Fs - 1];
              ss != ls && (fs = !1, Us = 16 == ss)
            }
            let Hs = fs || 1 != ls ? null : [],
              as = fs ? Ts : Ts + 1,
              Bs = Fs;
            ss: for (;;)
              if (vs && Bs == Ds[vs - 1].to) {
                if (Us) break ss;
                let Os = Ds[--vs];
                if (!fs)
                  for (let ss = Os.from, fs = vs;;) {
                    if (ss == Qs) break ss;
                    if (!fs || Ds[fs - 1].to != ss) {
                      if (jQ[ss - 1] == ls) break ss;
                      break
                    }
                    ss = Ds[--fs].from
                  }
                if (Hs) Hs.push(Os);
                else {
                  Os.to < Fs && Ks.push(new cQ(Os.to, Fs, as)), kQ(ss, Os.direction == aQ != !(as % 2) ? Ts + 1 : Ts, ws, Os.inner, Os.from, Os.to, Ks), Fs = Os.from
                }
                Bs = Os.from
              } else {
                if (Bs == Qs || (fs ? jQ[Bs - 1] != ls : jQ[Bs - 1] == ls)) break;
                Bs--
              } Hs ? CQ(ss, Bs, Fs, Ts + 1, ws, Hs, Ks) : Bs < Fs && Ks.push(new cQ(Bs, Fs, as)), Fs = Bs
          }
    }

    function kQ(ss, Qs, fs, Ts, ws, Ds, Ks) {
      let ls = Qs % 2 ? 2 : 1;
      ! function(ss, Qs, fs, Ts, ws) {
        for (let Ds = 0; Ds <= Ts.length; Ds++) {
          let Ks = Ds ? Ts[Ds - 1].to : Qs,
            ls = Ds < Ts.length ? Ts[Ds].from : fs,
            Fs = Ds ? 256 : ws;
          for (let Qs = Ks, fs = Fs, Ts = Fs; Qs < ls; Qs++) {
            let ws = nQ(ss.charCodeAt(Qs));
            512 == ws ? ws = fs : 8 == ws && 4 == Ts && (ws = 16), jQ[Qs] = 4 == ws ? 2 : ws, 7 & ws && (Ts = ws), fs = ws
          }
          for (let ss = Ks, Qs = Fs, Ts = Fs; ss < ls; ss++) {
            let ws = jQ[ss];
            if (128 == ws) ss < ls - 1 && Qs == jQ[ss + 1] && 24 & Qs ? ws = jQ[ss] = Qs : jQ[ss] = 256;
            else if (64 == ws) {
              let ws = ss + 1;
              for (; ws < ls && 64 == jQ[ws];) ws++;
              let Ds = ss && 8 == Qs || ws < fs && 8 == jQ[ws] ? 1 == Ts ? 1 : 8 : 256;
              for (let Qs = ss; Qs < ws; Qs++) jQ[Qs] = Ds;
              ss = ws - 1
            } else 8 == ws && 1 == Ts && (jQ[ss] = 1);
            Qs = ws, 7 & ws && (Ts = ws)
          }
        }
      }(ss, ws, Ds, Ts, ls),
      function(ss, Qs, fs, Ts, ws) {
        let Ds = 1 == ws ? 2 : 1;
        for (let Ks = 0, ls = 0, Fs = 0; Ks <= Ts.length; Ks++) {
          let vs = Ks ? Ts[Ks - 1].to : Qs,
            Us = Ks < Ts.length ? Ts[Ks].from : fs;
          for (let Qs, fs, Ts, Ks = vs; Ks < Us; Ks++)
            if (fs = yQ[Qs = ss.charCodeAt(Ks)])
              if (fs < 0) {
                for (let ss = ls - 3; ss >= 0; ss -= 3)
                  if (eQ[ss + 1] == -fs) {
                    let Qs = eQ[ss + 2],
                      fs = 2 & Qs ? ws : 4 & Qs ? 1 & Qs ? Ds : ws : 0;
                    fs && (jQ[Ks] = jQ[eQ[ss]] = fs), ls = ss;
                    break
                  }
              } else {
                if (189 == eQ.length) break;
                eQ[ls++] = Ks, eQ[ls++] = Qs, eQ[ls++] = Fs
              }
          else if (2 == (Ts = jQ[Ks]) || 1 == Ts) {
            let ss = Ts == ws;
            Fs = ss ? 0 : 1;
            for (let Qs = ls - 3; Qs >= 0; Qs -= 3) {
              let fs = eQ[Qs + 2];
              if (2 & fs) break;
              if (ss) eQ[Qs + 2] |= 2;
              else {
                if (4 & fs) break;
                eQ[Qs + 2] |= 4
              }
            }
          }
        }
      }(ss, ws, Ds, Ts, ls),
      function(ss, Qs, fs, Ts) {
        for (let ws = 0, Ds = Ts; ws <= fs.length; ws++) {
          let Ks = ws ? fs[ws - 1].to : ss,
            ls = ws < fs.length ? fs[ws].from : Qs;
          for (let Fs = Ks; Fs < ls;) {
            let Ks = jQ[Fs];
            if (256 == Ks) {
              let Ks = Fs + 1;
              for (;;)
                if (Ks == ls) {
                  if (ws == fs.length) break;
                  Ks = fs[ws++].to, ls = ws < fs.length ? fs[ws].from : Qs
                } else {
                  if (256 != jQ[Ks]) break;
                  Ks++
                } let vs = 1 == Ds,
                Us = vs == (1 == (Ks < Qs ? jQ[Ks] : Ts)) ? vs ? 1 : 2 : Ts;
              for (let Qs = Ks, Ts = ws, Ds = Ts ? fs[Ts - 1].to : ss; Qs > Fs;) Qs == Ds && (Qs = fs[--Ts].from, Ds = Ts ? fs[Ts - 1].to : ss), jQ[--Qs] = Us;
              Fs = Ks
            } else Ds = Ks, Fs++
          }
        }
      }(ws, Ds, Ts, ls), CQ(ss, ws, Ds, Qs, fs, Ts, Ks)
    }

    function hQ(ss, Qs, fs) {
      if (!ss) return [new cQ(0, 0, Qs == BQ ? 1 : 0)];
      if (Qs == aQ && !fs.length && !NQ.test(ss)) return ZQ(ss.length);
      if (fs.length)
        for (; ss.length > jQ.length;) jQ[jQ.length] = 256;
      let Ts = [],
        ws = Qs == aQ ? 0 : 1;
      return kQ(ss, ws, ws, fs, 0, ss.length, Ts), Ts
    }

    function ZQ(ss) {
      return [new cQ(0, ss, 0)]
    }
    let LQ = "";

    function dQ(ss, Qs, fs, ws, Ds) {
      var Ks;
      let ls = ws.head - ss.from,
        Fs = cQ.find(Qs, ls, null !== (Ks = ws.bidiLevel) && void 0 !== Ks ? Ks : -1, ws.assoc),
        vs = Qs[Fs],
        Us = vs.side(Ds, fs);
      if (ls == Us) {
        let ss = Fs += Ds ? 1 : -1;
        if (ss < 0 || ss >= Qs.length) return null;
        vs = Qs[Fs = ss], ls = vs.side(!Ds, fs), Us = vs.side(Ds, fs)
      }
      let Hs = (0, Ts._)(ss.text, ls, vs.forward(Ds, fs));
      (Hs < vs.from || Hs > vs.to) && (Hs = Us), LQ = ss.text.slice(Math.min(ls, Hs), Math.max(ls, Hs));
      let as = Fs == (Ds ? Qs.length - 1 : 0) ? null : Qs[Fs + (Ds ? 1 : -1)];
      return as && Hs == Us && as.level + (Ds ? 0 : 1) < vs.level ? Ts.l.cursor(as.side(!Ds, fs) + ss.from, as.forward(Ds, fs) ? 1 : -1, as.level) : Ts.l.cursor(Hs + ss.from, vs.forward(Ds, fs) ? -1 : 1, vs.level)
    }

    function tQ(ss, Qs, fs) {
      for (let Ts = Qs; Ts < fs; Ts++) {
        let Qs = nQ(ss.charCodeAt(Ts));
        if (1 == Qs) return aQ;
        if (2 == Qs || 4 == Qs) return BQ
      }
      return aQ
    }
    const JQ = Ts.p.define(),
      rQ = Ts.p.define(),
      uQ = Ts.p.define(),
      IQ = Ts.p.define(),
      pQ = Ts.p.define(),
      xQ = Ts.p.define(),
      qQ = Ts.p.define(),
      mQ = Ts.p.define(),
      iQ = Ts.p.define(),
      VQ = Ts.p.define({
        combine: ss => ss.some((ss => ss))
      }),
      EQ = Ts.p.define({
        combine: ss => ss.some((ss => ss))
      }),
      zQ = Ts.p.define();
    class YQ {
      constructor(ss, Qs, fs, Ts, ws) {
        let Ds = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.range = ss, this.y = Qs, this.x = fs, this.yMargin = Ts, this.xMargin = ws, this.isSnapshot = Ds
      }
      map(ss) {
        return ss.empty ? this : new YQ(this.range.map(ss), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
      clip(ss) {
        return this.range.to <= ss.doc.length ? this : new YQ(Ts.l.cursor(ss.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
    }
    const gQ = Ts.F.define({
        map: (ss, Qs) => ss.map(Qs)
      }),
      bQ = Ts.F.define();

    function WQ(ss, Qs, fs) {
      let Ts = ss.facet(IQ);
      Ts.length ? Ts[0](Qs) : window.onerror && window.onerror(String(Qs), fs, void 0, void 0, Qs) || (fs ? console.error(fs + ":", Qs) : console.error(Qs))
    }
    const XQ = Ts.p.define({
      combine: ss => !ss.length || ss[0]
    });
    let RQ = 0;
    const PQ = Ts.p.define({
      combine: ss => ss.filter(((Qs, fs) => {
        for (let Ts = 0; Ts < fs; Ts++)
          if (ss[Ts].plugin == Qs.plugin) return !1;
        return !0
      }))
    });
    class oQ {
      constructor(ss, Qs, fs, Ts, ws) {
        this.id = ss, this.create = Qs, this.domEventHandlers = fs, this.domEventObservers = Ts, this.baseExtensions = ws(this), this.extension = this.baseExtensions.concat(PQ.of({
          plugin: this,
          arg: void 0
        }))
      }
      of(ss) {
        return this.baseExtensions.concat(PQ.of({
          plugin: this,
          arg: ss
        }))
      }
      static define(ss, Qs) {
        const {
          eventHandlers: fs,
          eventObservers: Ts,
          provide: ws,
          Uf: Ds
        } = Qs || {};
        return new oQ(RQ++, ss, fs, Ts, (ss => {
          let Qs = [];
          return Ds && Qs.push(ff.of((Qs => {
            let fs = Qs.plugin(ss);
            return fs ? Ds(fs) : us.none
          }))), ws && Qs.push(ws(ss)), Qs
        }))
      }
      static fromClass(ss, Qs) {
        return oQ.define(((Qs, fs) => new ss(Qs, fs)), Qs)
      }
    }
    class SQ {
      constructor(ss) {
        this.spec = ss, this.mustUpdate = null, this.value = null
      }
      get plugin() {
        return this.spec && this.spec.plugin
      }
      update(ss) {
        if (this.value) {
          if (this.mustUpdate) {
            let ss = this.mustUpdate;
            if (this.mustUpdate = null, this.value.update) try {
              this.value.update(ss)
            } catch (Qs) {
              if (WQ(ss.state, Qs, "CodeMirror plugin crashed"), this.value.destroy) try {
                this.value.destroy()
              } catch (fs) {}
              this.deactivate()
            }
          }
        } else if (this.spec) try {
          this.value = this.spec.plugin.create(ss, this.spec.arg)
        } catch (Qs) {
          WQ(ss.state, Qs, "CodeMirror plugin crashed"), this.deactivate()
        }
        return this
      }
      destroy(ss) {
        var Qs;
        if (null === (Qs = this.value) || void 0 === Qs ? void 0 : Qs.destroy) try {
          this.value.destroy()
        } catch (fs) {
          WQ(ss.state, fs, "CodeMirror plugin crashed")
        }
      }
      deactivate() {
        this.spec = this.value = null
      }
    }
    const sf = Ts.p.define(),
      Qf = Ts.p.define(),
      ff = Ts.p.define(),
      Tf = Ts.p.define(),
      wf = Ts.p.define(),
      Df = Ts.p.define(),
      Kf = Ts.p.define();

    function lf(ss, Qs) {
      let fs = ss.state.facet(Kf);
      if (!fs.length) return fs;
      let ws = fs.map((Qs => Qs instanceof Function ? Qs(ss) : Qs)),
        Ds = [];
      return Ts.A.spans(ws, Qs.from, Qs.to, {
        point() {},
        span(ss, fs, Ts, ws) {
          let Ks = ss - Qs.from,
            ls = fs - Qs.from,
            Fs = Ds;
          for (let Ds = Ts.length - 1; Ds >= 0; Ds--, ws--) {
            let ss, fs = Ts[Ds].spec.bidiIsolate;
            if (null == fs && (fs = tQ(Qs.text, Ks, ls)), ws > 0 && Fs.length && (ss = Fs[Fs.length - 1]).to == Ks && ss.direction == fs) ss.to = ls, Fs = ss.inner;
            else {
              let ss = {
                from: Ks,
                to: ls,
                direction: fs,
                inner: []
              };
              Fs.push(ss), Fs = ss.inner
            }
          }
        }
      }), Ds
    }
    const Ff = Ts.p.define();

    function vf(ss) {
      let Qs = 0,
        fs = 0,
        Ts = 0,
        ws = 0;
      for (let Ds of ss.state.facet(Ff)) {
        let Ks = Ds(ss);
        Ks && (null != Ks.left && (Qs = Math.max(Qs, Ks.left)), null != Ks.right && (fs = Math.max(fs, Ks.right)), null != Ks.top && (Ts = Math.max(Ts, Ks.top)), null != Ks.bottom && (ws = Math.max(ws, Ks.bottom)))
      }
      return {
        left: Qs,
        right: fs,
        top: Ts,
        bottom: ws
      }
    }
    const Uf = Ts.p.define();
    class Hf {
      constructor(ss, Qs, fs, Ts) {
        this.fromA = ss, this.toA = Qs, this.fromB = fs, this.toB = Ts
      }
      join(ss) {
        return new Hf(Math.min(this.fromA, ss.fromA), Math.max(this.toA, ss.toA), Math.min(this.fromB, ss.fromB), Math.max(this.toB, ss.toB))
      }
      addToSet(ss) {
        let Qs = ss.length,
          fs = this;
        for (; Qs > 0; Qs--) {
          let Ts = ss[Qs - 1];
          if (!(Ts.fromA > fs.toA)) {
            if (Ts.toA < fs.fromA) break;
            fs = fs.join(Ts), ss.splice(Qs - 1, 1)
          }
        }
        return ss.splice(Qs, 0, fs), ss
      }
      static extendWithRanges(ss, Qs) {
        if (0 == Qs.length) return ss;
        let fs = [];
        for (let Ts = 0, ws = 0, Ds = 0;;) {
          let Ks = Ts < ss.length ? ss[Ts].fromB : 1e9,
            ls = ws < Qs.length ? Qs[ws] : 1e9,
            Fs = Math.min(Ks, ls);
          if (1e9 == Fs) break;
          let vs = Fs + Ds,
            Us = Fs,
            Hs = vs;
          for (;;)
            if (ws < Qs.length && Qs[ws] <= Us) {
              let fs = Qs[ws + 1];
              ws += 2, Us = Math.max(Us, fs);
              for (let Qs = Ts; Qs < ss.length && ss[Qs].fromB <= Us; Qs++) Ds = ss[Qs].toA - ss[Qs].toB;
              Hs = Math.max(Hs, fs + Ds)
            } else {
              if (!(Ts < ss.length && ss[Ts].fromB <= Us)) break;
              {
                let Qs = ss[Ts++];
                Us = Math.max(Us, Qs.toB), Hs = Math.max(Hs, Qs.toA), Ds = Qs.toA - Qs.toB
              }
            } fs.push(new Hf(vs, Hs, Fs, Us))
        }
        return fs
      }
    }
    class af {
      constructor(ss, Qs, fs) {
        this.view = ss, this.state = Qs, this.transactions = fs, this.flags = 0, this.startState = ss.state, this.changes = Ts.ChangeSet.empty(this.startState.doc.length);
        for (let Ts of fs) this.changes = this.changes.compose(Ts.changes);
        let ws = [];
        this.changes.iterChangedRanges(((ss, Qs, fs, Ts) => ws.push(new Hf(ss, Qs, fs, Ts)))), this.changedRanges = ws
      }
      static create(ss, Qs, fs) {
        return new af(ss, Qs, fs)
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
        return this.transactions.some((ss => ss.selection))
      }
      get empty() {
        return 0 == this.flags && 0 == this.transactions.length
      }
    }
    const Bf = [];
    class Of {
      constructor(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.dom = ss, this.length = Qs, this.flags = fs, this.parent = null, ss.cmTile = this
      }
      get breakAfter() {
        return 1 & this.flags
      }
      get children() {
        return Bf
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
      sync(ss) {
        if (this.flags |= 2, 4 & this.flags) {
          this.flags &= -5;
          let ss = this.domAttrs;
          ss && function(ss, Qs) {
            for (let fs = ss.attributes.length - 1; fs >= 0; fs--) {
              let Ts = ss.attributes[fs].name;
              null == Qs[Ts] && ss.removeAttribute(Ts)
            }
            for (let fs in Qs) {
              let Ts = Qs[fs];
              "style" == fs ? ss.style.cssText = Ts : ss.getAttribute(fs) != Ts && ss.setAttribute(fs, Ts)
            }
          }(this.dom, ss)
        }
      }
      toString() {
        return this.constructor.name + (this.children.length ? `(${this.children})` : "") + (this.breakAfter ? "#" : "")
      }
      destroy() {
        this.parent = null
      }
      setDOM(ss) {
        this.dom = ss, ss.cmTile = this
      }
      get posAtStart() {
        return this.parent ? this.parent.posBefore(this) : 0
      }
      get posAtEnd() {
        return this.posAtStart + this.length
      }
      posBefore(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.posAtStart;
        for (let fs of this.children) {
          if (fs == ss) return Qs;
          Qs += fs.length + fs.breakAfter
        }
        throw new RangeError("Invalid child in posBefore")
      }
      posAfter(ss) {
        return this.posBefore(ss) + ss.length
      }
      covers(ss) {
        return !0
      }
      coordsIn(ss, Qs) {
        return null
      }
      domPosFor(ss, Qs) {
        let fs = bs(this.dom),
          Ts = this.length ? ss > 0 : Qs > 0;
        return new UQ(this.parent.dom, fs + (Ts ? 1 : 0), 0 == ss || ss == this.length)
      }
      markDirty(ss) {
        this.flags &= -3, ss && (this.flags |= 4), this.parent && 2 & this.parent.flags && this.parent.markDirty(!1)
      }
      get overrideDOMText() {
        return null
      }
      get root() {
        for (let ss = this; ss; ss = ss.parent)
          if (ss instanceof yf) return ss;
        return null
      }
      static get(ss) {
        return ss.cmTile
      }
    }
    class Af extends Of {
      constructor(ss) {
        super(ss, 0), this._children = []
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
      append(ss) {
        this.children.push(ss), ss.parent = this
      }
      sync(ss) {
        if (2 & this.flags) return;
        super.sync(ss);
        let Qs, fs = this.dom,
          Ts = null,
          ws = (null === ss || void 0 === ss ? void 0 : ss.node) == fs ? ss : null,
          Ds = 0;
        for (let Ks of this.children) {
          if (Ks.sync(ss), Ds += Ks.length + Ks.breakAfter, Qs = Ts ? Ts.nextSibling : fs.firstChild, ws && Qs != Ks.dom && (ws.written = !0), Ks.dom.parentNode == fs)
            for (; Qs && Qs != Ks.dom;) Qs = Mf(Qs);
          else fs.insertBefore(Ks.dom, Qs);
          Ts = Ks.dom
        }
        for (Qs = Ts ? Ts.nextSibling : fs.firstChild, ws && Qs && (ws.written = !0); Qs;) Qs = Mf(Qs);
        this.length = Ds
      }
    }

    function Mf(ss) {
      let Qs = ss.nextSibling;
      return ss.parentNode.removeChild(ss), Qs
    }
    class yf extends Af {
      constructor(ss, Qs) {
        super(Qs), this.view = ss
      }
      owns(ss) {
        for (; ss; ss = ss.parent)
          if (ss == this) return !0;
        return !1
      }
      isBlock() {
        return !0
      }
      nearest(ss) {
        for (;;) {
          if (!ss) return null;
          let Qs = Of.get(ss);
          if (Qs && this.owns(Qs)) return Qs;
          ss = ss.parentNode
        }
      }
      blockTiles(ss) {
        for (let Qs = [], fs = this, Ts = 0, ws = 0;;)
          if (Ts == fs.children.length) {
            if (!Qs.length) return;
            fs = fs.parent, fs.breakAfter && ws++, Ts = Qs.pop()
          } else {
            let Ds = fs.children[Ts++];
            if (Ds instanceof ef) Qs.push(Ts), fs = Ds, Ts = 0;
            else {
              let Qs = ws + Ds.length,
                fs = ss(Ds, ws);
              if (void 0 !== fs) return fs;
              ws = Qs + Ds.breakAfter
            }
          }
      }
      resolveBlock(ss, Qs) {
        let fs, Ts, ws = -1,
          Ds = -1;
        if (this.blockTiles(((Ks, ls) => {
            let Fs = ls + Ks.length;
            if (ss >= ls && ss <= Fs) {
              if (Ks.isWidget() && Qs >= -1 && Qs <= 1) {
                if (32 & Ks.flags) return !0;
                16 & Ks.flags && (fs = void 0)
              }(ls < ss || ss == Fs && (Qs < -1 ? Ks.length : Ks.covers(1))) && (!fs || !Ks.isWidget() && fs.isWidget()) && (fs = Ks, ws = ss - ls), (Fs > ss || ss == ls && (Qs > 1 ? Ks.length : Ks.covers(-1))) && (!Ts || !Ks.isWidget() && Ts.isWidget()) && (Ts = Ks, Ds = ss - ls)
            }
          })), !fs && !Ts) throw new Error("No tile at position " + ss);
        return fs && Qs < 0 || !Ts ? {
          tile: fs,
          offset: ws
        } : {
          tile: Ts,
          offset: Ds
        }
      }
    }
    class ef extends Af {
      constructor(ss, Qs) {
        super(ss), this.wrapper = Qs
      }
      isBlock() {
        return !0
      }
      covers(ss) {
        return !!this.children.length && (ss < 0 ? this.children[0].covers(-1) : this.lastChild.covers(1))
      }
      get domAttrs() {
        return this.wrapper.attributes
      }
      static of (ss, Qs) {
        let fs = new ef(Qs || document.createElement(ss.tagName), ss);
        return Qs || (fs.flags |= 4), fs
      }
    }
    class nf extends Af {
      constructor(ss, Qs) {
        super(ss), this.attrs = Qs
      }
      isLine() {
        return !0
      }
      static start(ss, Qs, fs) {
        let Ts = new nf(Qs || document.createElement("div"), ss);
        return Qs && fs || (Ts.flags |= 4), Ts
      }
      get domAttrs() {
        return this.attrs
      }
      resolveInline(ss, Qs, fs) {
        let Ts = null,
          ws = -1,
          Ds = null,
          Ks = -1;
        ! function ss(ls, Fs) {
          for (let vs = 0, Us = 0; vs < ls.children.length && Us <= Fs; vs++) {
            let Hs = ls.children[vs],
              as = Us + Hs.length;
            as >= Fs && (Hs.isComposite() ? ss(Hs, Fs - Us) : (!Ds || Ds.isHidden && (Qs > 0 || fs && Nf(Ds, Hs))) && (as > Fs || 32 & Hs.flags) ? (Ds = Hs, Ks = Fs - Us) : (Us < Fs || 16 & Hs.flags && !Hs.isHidden) && (Ts = Hs, ws = Fs - Us)), Us = as
          }
        }(this, ss);
        let ls = (Qs < 0 ? Ts : Ds) || Ts || Ds;
        return ls ? {
          tile: ls,
          offset: ls == Ts ? ws : Ks
        } : null
      }
      coordsIn(ss, Qs) {
        let fs = this.resolveInline(ss, Qs, !0);
        return fs ? fs.tile.coordsIn(Math.max(0, fs.offset), Qs) : function(ss) {
          let Qs = ss.dom.lastChild;
          if (!Qs) return ss.dom.getBoundingClientRect();
          let fs = Ys(Qs);
          return fs[fs.length - 1] || null
        }(this)
      }
      domIn(ss, Qs) {
        let fs = this.resolveInline(ss, Qs);
        if (fs) {
          let {
            tile: ss,
            offset: Ts
          } = fs;
          if (this.dom.contains(ss.dom)) return ss.isText() ? new UQ(ss.dom, Math.min(ss.dom.nodeValue.length, Ts)) : ss.domPosFor(Ts, 16 & ss.flags ? 1 : 32 & ss.flags ? -1 : Qs);
          let ws = fs.tile.parent,
            Ds = !1;
          for (let Qs of ws.children) {
            if (Ds) return new UQ(Qs.dom, 0);
            Qs == fs.tile && (Ds = !0)
          }
        }
        return new UQ(this.dom, 0)
      }
    }

    function Nf(ss, Qs) {
      let fs = ss.coordsIn(0, 1),
        Ts = Qs.coordsIn(0, 1);
      return fs && Ts && Ts.top < fs.bottom
    }
    class Gf extends Af {
      constructor(ss, Qs) {
        super(ss), this.mark = Qs
      }
      get domAttrs() {
        return this.mark.attrs
      }
      static of (ss, Qs) {
        let fs = new Gf(Qs || document.createElement(ss.tagName), ss);
        return Qs || (fs.flags |= 4), fs
      }
    }
    class jf extends Of {
      constructor(ss, Qs) {
        super(ss, Qs.length), this.text = Qs
      }
      sync(ss) {
        2 & this.flags || (super.sync(ss), this.dom.nodeValue != this.text && (ss && ss.node == this.dom && (ss.written = !0), this.dom.nodeValue = this.text))
      }
      isText() {
        return !0
      }
      toString() {
        return JSON.stringify(this.text)
      }
      coordsIn(ss, Qs) {
        let fs = this.dom.nodeValue.length;
        ss > fs && (ss = fs);
        let Ts = ss,
          ws = ss,
          Ds = 0;
        0 == ss && Qs < 0 || ss == fs && Qs >= 0 ? Cs.chrome || Cs.gecko || (ss ? (Ts--, Ds = 1) : ws < fs && (ws++, Ds = -1)) : Qs < 0 ? Ts-- : ws < fs && ws++;
        let Ks = DQ(this.dom, Ts, ws).getClientRects();
        if (!Ks.length) return null;
        let ls = Ks[(Ds ? Ds < 0 : Qs >= 0) ? 0 : Ks.length - 1];
        return Cs.safari && !Ds && 0 == ls.width && (ls = Array.prototype.find.call(Ks, (ss => ss.width)) || ls), Ds ? Ps(ls, Ds < 0) : ls || null
      }
      static of (ss, Qs) {
        let fs = new jf(Qs || document.createTextNode(ss), ss);
        return Qs || (fs.flags |= 2), fs
      }
    }
    class Cf extends Of {
      constructor(ss, Qs, fs, Ts) {
        super(ss, Qs, Ts), this.widget = fs
      }
      isWidget() {
        return !0
      }
      get isHidden() {
        return this.widget.isHidden
      }
      covers(ss) {
        return !(48 & this.flags) && (this.flags & (ss < 0 ? 64 : 128)) > 0
      }
      coordsIn(ss, Qs) {
        return this.coordsInWidget(ss, Qs, !1)
      }
      coordsInWidget(ss, Qs, fs) {
        let Ts = this.widget.coordsAt(this.dom, ss, Qs);
        if (Ts) return Ts;
        if (fs) return Ps(this.dom.getBoundingClientRect(), this.length ? 0 == ss : Qs <= 0);
        {
          let Qs = this.dom.getClientRects(),
            fs = null;
          if (!Qs.length) return null;
          let Ts = !!(16 & this.flags) || !(32 & this.flags) && ss > 0;
          for (let ws = Ts ? Qs.length - 1 : 0; fs = Qs[ws], !(ss > 0 ? 0 == ws : ws == Qs.length - 1 || fs.top < fs.bottom); ws += Ts ? -1 : 1);
          return Ps(fs, !Ts)
        }
      }
      get overrideDOMText() {
        if (!this.length) return Ts.I.empty;
        let {
          root: ss
        } = this;
        if (!ss) return Ts.I.empty;
        let Qs = this.posAtStart;
        return ss.view.state.doc.slice(Qs, Qs + this.length)
      }
      destroy() {
        super.destroy(), this.widget.destroy(this.dom)
      }
      static of (ss, Qs, fs, Ts, ws) {
        return ws || (ws = ss.toDOM(Qs), ss.editable || (ws.contentEditable = "false")), new Cf(ws, fs, ss, Ts)
      }
    }
    class kf extends Of {
      constructor(ss) {
        let Qs = document.createElement("img");
        Qs.className = "cm-widgetBuffer", Qs.setAttribute("aria-hidden", "true"), super(Qs, 0, ss)
      }
      get isHidden() {
        return !0
      }
      get overrideDOMText() {
        return Ts.I.empty
      }
      coordsIn(ss) {
        return this.dom.getBoundingClientRect()
      }
    }
    class hf {
      constructor(ss) {
        this.index = 0, this.beforeBreak = !1, this.parents = [], this.tile = ss
      }
      advance(ss, Qs, fs) {
        let {
          tile: Ts,
          index: ws,
          beforeBreak: Ds,
          parents: Ks
        } = this;
        for (; ss || Qs > 0;)
          if (Ts.isComposite())
            if (Ds) {
              if (!ss) break;
              fs && fs.break(), ss--, Ds = !1
            } else if (ws == Ts.children.length) {
          if (!ss && !Ks.length) break;
          fs && fs.leave(Ts), Ds = !!Ts.breakAfter, ({
            tile: Ts,
            index: ws
          } = Ks.pop()), ws++
        } else {
          let ls = Ts.children[ws],
            Fs = ls.breakAfter;
          !(Qs > 0 ? ls.length <= ss : ls.length < ss) || fs && !1 === fs.skip(ls, 0, ls.length) && ls.isComposite ? (Ks.push({
            tile: Ts,
            index: ws
          }), Ts = ls, ws = 0, fs && ls.isComposite() && fs.enter(ls)) : (Ds = !!Fs, ws++, ss -= ls.length)
        } else if (ws == Ts.length) Ds = !!Ts.breakAfter, ({
          tile: Ts,
          index: ws
        } = Ks.pop()), ws++;
        else {
          if (!ss) break;
          {
            let Qs = Math.min(ss, Ts.length - ws);
            fs && fs.skip(Ts, ws, ws + Qs), ss -= Qs, ws += Qs
          }
        }
        return this.tile = Ts, this.index = ws, this.beforeBreak = Ds, this
      }
      get root() {
        return this.parents.length ? this.parents[0].tile : this.tile
      }
    }
    class Zf {
      constructor(ss, Qs, fs, Ts) {
        this.from = ss, this.to = Qs, this.wrapper = fs, this.rank = Ts
      }
    }
    class Lf {
      constructor(ss, Qs, fs) {
        this.cache = ss, this.root = Qs, this.blockWrappers = fs, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.wrappers = [], this.wrapperPos = 0
      }
      addText(ss, Qs, fs, Ts) {
        var ws;
        this.flushBuffer();
        let Ds = this.ensureMarks(Qs, fs),
          Ks = Ds.lastChild;
        if (Ks && Ks.isText() && !(8 & Ks.flags) && Ks.length + ss.length < 512) {
          this.cache.reused.set(Ks, 2), (Ds.children[Ds.children.length - 1] = new jf(Ks.dom, Ks.text + ss)).parent = Ds
        } else Ds.append(Ts || jf.of(ss, null === (ws = this.cache.find(jf)) || void 0 === ws ? void 0 : ws.dom));
        this.pos += ss.length, this.afterWidget = null
      }
      addComposition(ss, Qs) {
        let fs = this.curLine;
        fs.dom != Qs.line.dom && (fs.setDOM(this.cache.reused.has(Qs.line) ? pf(Qs.line.dom) : Qs.line.dom), this.cache.reused.set(Qs.line, 2));
        let Ts = fs;
        for (let Ks = Qs.marks.length - 1; Ks >= 0; Ks--) {
          let ss = Qs.marks[Ks],
            fs = Ts.lastChild;
          if (fs instanceof Gf && fs.mark.eq(ss.mark)) fs.dom != ss.dom && fs.setDOM(pf(ss.dom)), Ts = fs;
          else {
            if (this.cache.reused.get(ss)) {
              let Qs = Of.get(ss.dom);
              Qs && Qs.setDOM(pf(ss.dom))
            }
            let Qs = Gf.of(ss.mark, ss.dom);
            Ts.append(Qs), Ts = Qs
          }
          this.cache.reused.set(ss, 2)
        }
        let ws = Of.get(ss.text);
        ws && this.cache.reused.set(ws, 2);
        let Ds = new jf(ss.text, ss.text.nodeValue);
        Ds.flags |= 8, Ts.append(Ds)
      }
      addInlineWidget(ss, Qs, fs) {
        let Ts = this.afterWidget && 48 & ss.flags && (48 & this.afterWidget.flags) == (48 & ss.flags);
        Ts || this.flushBuffer();
        let ws = this.ensureMarks(Qs, fs);
        Ts || 16 & ss.flags || ws.append(this.getBuffer(1)), ws.append(ss), this.pos += ss.length, this.afterWidget = ss
      }
      addMark(ss, Qs, fs) {
        this.flushBuffer(), this.ensureMarks(Qs, fs).append(ss), this.pos += ss.length, this.afterWidget = null
      }
      addBlockWidget(ss) {
        this.getBlockPos().append(ss), this.pos += ss.length, this.lastBlock = ss, this.endLine()
      }
      continueWidget(ss) {
        (this.afterWidget || this.lastBlock).length += ss, this.pos += ss
      }
      addLineStart(ss, Qs) {
        var fs;
        ss || (ss = If);
        let Ts = nf.start(ss, Qs || (null === (fs = this.cache.find(nf)) || void 0 === fs ? void 0 : fs.dom), !!Qs);
        this.getBlockPos().append(this.lastBlock = this.curLine = Ts)
      }
      addLine(ss) {
        this.getBlockPos().append(ss), this.pos += ss.length, this.lastBlock = ss, this.endLine()
      }
      addBreak() {
        this.lastBlock.flags |= 1, this.endLine(), this.pos++
      }
      addLineStartIfNotCovered(ss) {
        this.blockPosCovered() || this.addLineStart(ss)
      }
      ensureLine(ss) {
        this.curLine || this.addLineStart(ss)
      }
      ensureMarks(ss, Qs) {
        var fs;
        let Ts = this.curLine;
        for (let ws = ss.length - 1; ws >= 0; ws--) {
          let Ds, Ks = ss[ws];
          if (Qs > 0 && (Ds = Ts.lastChild) && Ds instanceof Gf && Ds.mark.eq(Ks)) Ts = Ds, Qs--;
          else {
            let ss = Gf.of(Ks, null === (fs = this.cache.find(Gf, (ss => ss.mark.eq(Ks)))) || void 0 === fs ? void 0 : fs.dom);
            Ts.append(ss), Ts = ss, Qs = 0
          }
        }
        return Ts
      }
      endLine() {
        if (this.curLine) {
          this.flushBuffer();
          let ss = this.curLine.lastChild;
          ss && uf(this.curLine, !1) && ("BR" == ss.dom.nodeName || !ss.isWidget() || Cs.ios && uf(this.curLine, !0)) || this.curLine.append(this.cache.findWidget(qf, 0, 32) || new Cf(qf.toDOM(), 0, qf, 32)), this.curLine = this.afterWidget = null
        }
      }
      updateBlockWrappers() {
        this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), this.wrappers.length = 0);
        for (let ss = this.wrappers.length - 1; ss >= 0; ss--) this.wrappers[ss].to < this.pos && this.wrappers.splice(ss, 1);
        for (let ss = this.blockWrappers; ss.value && ss.from <= this.pos; ss.next())
          if (ss.to >= this.pos) {
            let Qs = new Zf(ss.from, ss.to, ss.value, ss.rank),
              fs = this.wrappers.length;
            for (; fs > 0 && (this.wrappers[fs - 1].rank - Qs.rank || this.wrappers[fs - 1].to - Qs.to) < 0;) fs--;
            this.wrappers.splice(fs, 0, Qs)
          } this.wrapperPos = this.pos
      }
      getBlockPos() {
        var ss;
        this.updateBlockWrappers();
        let Qs = this.root;
        for (let fs of this.wrappers) {
          let Ts = Qs.lastChild;
          if (fs.from < this.pos && Ts instanceof ef && Ts.wrapper.eq(fs.wrapper)) Qs = Ts;
          else {
            let Ts = ef.of(fs.wrapper, null === (ss = this.cache.find(ef, (ss => ss.wrapper.eq(fs.wrapper)))) || void 0 === ss ? void 0 : ss.dom);
            Qs.append(Ts), Qs = Ts
          }
        }
        return Qs
      }
      blockPosCovered() {
        let ss = this.lastBlock;
        return null != ss && !ss.breakAfter && (!ss.isWidget() || (160 & ss.flags) > 0)
      }
      getBuffer(ss) {
        let Qs = 2 | (ss < 0 ? 16 : 32),
          fs = this.cache.find(kf, void 0, 1);
        return fs && (fs.flags = Qs), fs || new kf(Qs)
      }
      flushBuffer() {
        !this.afterWidget || 32 & this.afterWidget.flags || (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null)
      }
    }
    class df {
      constructor(ss) {
        this.skipCount = 0, this.text = "", this.textOff = 0, this.cursor = ss.iter()
      }
      skip(ss) {
        this.textOff + ss <= this.text.length ? this.textOff += ss : (this.skipCount += ss - (this.text.length - this.textOff), this.text = "", this.textOff = 0)
      }
      next(ss) {
        if (this.textOff == this.text.length) {
          let {
            value: Qs,
            lineBreak: fs,
            done: Ts
          } = this.cursor.next(this.skipCount);
          if (this.skipCount = 0, Ts) throw new Error("Ran out of text content when drawing inline views");
          this.text = Qs;
          let ws = this.textOff = Math.min(ss, Qs.length);
          return fs ? null : Qs.slice(0, ws)
        }
        let Qs = Math.min(this.text.length, this.textOff + ss),
          fs = this.text.slice(this.textOff, Qs);
        return this.textOff = Qs, fs
      }
    }
    const tf = [Cf, nf, jf, Gf, kf, ef, yf];
    for (let pK = 0; pK < tf.length; pK++) tf[pK].bucket = pK;
    class Jf {
      constructor(ss) {
        this.view = ss, this.buckets = tf.map((() => [])), this.index = tf.map((() => 0)), this.reused = new Map
      }
      add(ss) {
        let Qs = ss.constructor.bucket,
          fs = this.buckets[Qs];
        fs.length < 6 ? fs.push(ss) : fs[this.index[Qs] = (this.index[Qs] + 1) % 6] = ss
      }
      find(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
          Ts = ss.bucket,
          ws = this.buckets[Ts],
          Ds = this.index[Ts];
        for (let Ks = ws.length - 1; Ks >= 0; Ks--) {
          let ss = (Ks + Ds) % ws.length,
            ls = ws[ss];
          if ((!Qs || Qs(ls)) && !this.reused.has(ls)) return ws.splice(ss, 1), ss < Ds && this.index[Ts]--, this.reused.set(ls, fs), ls
        }
        return null
      }
      findWidget(ss, Qs, fs) {
        let Ts = this.buckets[0];
        if (Ts.length)
          for (let ws = 0, Ds = 0;; ws++) {
            if (ws == Ts.length) {
              if (Ds) return null;
              Ds = 1, ws = 0
            }
            let Ks = Ts[ws];
            if (!this.reused.has(Ks) && (0 == Ds ? Ks.widget.compare(ss) : Ks.widget.constructor == ss.constructor && ss.updateDOM(Ks.dom, this.view, Ks.widget))) return Ts.splice(ws, 1), ws < this.index[0] && this.index[0]--, Ks.widget == ss && Ks.length == Qs && (497 & Ks.flags) == fs ? (this.reused.set(Ks, 1), Ks) : (this.reused.set(Ks, 2), new Cf(Ks.dom, Qs, ss, -498 & Ks.flags | fs))
          }
      }
      reuse(ss) {
        return this.reused.set(ss, 1), ss
      }
      maybeReuse(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        if (!this.reused.has(ss)) return this.reused.set(ss, Qs), ss.dom
      }
      clear() {
        for (let ss = 0; ss < this.buckets.length; ss++) this.buckets[ss].length = this.index[ss] = 0
      }
    }
    class rf {
      constructor(ss, Qs, fs, ws, Ds) {
        this.view = ss, this.Uf = ws, this.disallowBlockEffectsFor = Ds, this.openWidget = !1, this.openMarks = 0, this.cache = new Jf(ss), this.text = new df(ss.state.doc), this.builder = new Lf(this.cache, new yf(ss, ss.contentDOM), Ts.A.iter(fs)), this.cache.reused.set(Qs, 2), this.old = new hf(Qs), this.reuseWalker = {
          skip: (ss, Qs, fs) => {
            if (this.cache.add(ss), ss.isComposite()) return !1
          },
          enter: ss => this.cache.add(ss),
          leave: () => {},
          break: () => {}
        }
      }
      run(ss, Qs) {
        let fs = Qs && this.getCompositionContext(Qs.text);
        for (let Ts = 0, ws = 0, Ds = 0;;) {
          let Ks = Ds < ss.length ? ss[Ds++] : null,
            ls = Ks ? Ks.fromA : this.old.root.length;
          if (ls > Ts) {
            let ss = ls - Ts;
            this.preserve(ss, !Ds, !Ks), Ts = ls, ws += ss
          }
          if (!Ks) break;
          Qs && Ks.fromA <= Qs.range.fromA && Ks.toA >= Qs.range.toA ? (this.forward(Ks.fromA, Qs.range.fromA, Qs.range.fromA < Qs.range.toA ? 1 : -1), this.emit(ws, Qs.range.fromB), this.cache.clear(), this.builder.addComposition(Qs, fs), this.text.skip(Qs.range.toB - Qs.range.fromB), this.forward(Qs.range.fromA, Ks.toA), this.emit(Qs.range.toB, Ks.toB)) : (this.forward(Ks.fromA, Ks.toA), this.emit(ws, Ks.toB)), ws = Ks.toB, Ts = Ks.toA
        }
        return this.builder.curLine && this.builder.endLine(), this.builder.root
      }
      preserve(ss, Qs, fs) {
        let Ts = function(ss) {
            let Qs = [];
            for (let fs = ss.parents.length; fs > 1; fs--) {
              let Ts = fs == ss.parents.length ? ss.tile : ss.parents[fs].tile;
              Ts instanceof Gf && Qs.push(Ts.mark)
            }
            return Qs
          }(this.old),
          ws = this.openMarks;
        this.old.advance(ss, fs ? 1 : -1, {
          skip: (ss, Qs, fs) => {
            if (ss.isWidget())
              if (this.openWidget) this.builder.continueWidget(fs - Qs);
              else {
                let Ds = fs > 0 || Qs < ss.length ? Cf.of(ss.widget, this.view, fs - Qs, 496 & ss.flags, this.cache.maybeReuse(ss)) : this.cache.reuse(ss);
                256 & Ds.flags ? (Ds.flags &= -2, this.builder.addBlockWidget(Ds)) : (this.builder.ensureLine(null), this.builder.addInlineWidget(Ds, Ts, ws), ws = Ts.length)
              }
            else if (ss.isText()) this.builder.ensureLine(null), Qs || fs != ss.length || this.cache.reused.has(ss) ? (this.cache.add(ss), this.builder.addText(ss.text.slice(Qs, fs), Ts, ws)) : this.builder.addText(ss.text, Ts, ws, this.cache.reuse(ss)), ws = Ts.length;
            else if (ss.isLine()) ss.flags &= -2, this.cache.reused.set(ss, 1), this.builder.addLine(ss);
            else if (ss instanceof kf) this.cache.add(ss);
            else {
              if (!(ss instanceof Gf)) return !1;
              this.builder.ensureLine(null), this.builder.addMark(ss, Ts, ws), this.cache.reused.set(ss, 1), ws = Ts.length
            }
            this.openWidget = !1
          },
          enter: ss => {
            ss.isLine() ? this.builder.addLineStart(ss.attrs, this.cache.maybeReuse(ss)) : (this.cache.add(ss), ss instanceof Gf && Ts.unshift(ss.mark)), this.openWidget = !1
          },
          leave: ss => {
            ss.isLine() ? Ts.length && (Ts.length = ws = 0) : ss instanceof Gf && (Ts.shift(), ws = Math.min(ws, Ts.length))
          },
          break: () => {
            this.builder.addBreak(), this.openWidget = !1
          }
        }), this.text.skip(ss)
      }
      emit(ss, Qs) {
        let fs = null,
          ws = this.builder,
          Ds = 0,
          Ks = Ts.A.spans(this.Uf, ss, Qs, {
            point: (ss, Qs, Ts, Ks, ls, Fs) => {
              if (Ts instanceof xs) {
                if (this.disallowBlockEffectsFor[Fs]) {
                  if (Ts.block) throw new RangeError("Block decorations may not be specified via plugins");
                  if (Qs > this.view.state.doc.lineAt(ss).to) throw new RangeError("Decorations that replace line breaks may not be specified via plugins")
                }
                if (Ds = Ks.length, ls > Ks.length) ws.continueWidget(Qs - ss);
                else {
                  let Ds = Ts.widget || (Ts.block ? xf.block : xf.inline),
                    Fs = function(ss) {
                      let Qs = ss.isReplace ? (ss.startSide < 0 ? 64 : 0) | (ss.endSide > 0 ? 128 : 0) : ss.startSide > 0 ? 32 : 16;
                      ss.block && (Qs |= 256);
                      return Qs
                    }(Ts),
                    vs = this.cache.findWidget(Ds, Qs - ss, Fs) || Cf.of(Ds, this.view, Qs - ss, Fs);
                  Ts.block ? (Ts.startSide > 0 && ws.addLineStartIfNotCovered(fs), ws.addBlockWidget(vs)) : (ws.ensureLine(fs), ws.addInlineWidget(vs, Ks, ls))
                }
                fs = null
              } else fs = function(ss, Qs) {
                let fs = Qs.spec.attributes,
                  Ts = Qs.spec.class;
                if (!fs && !Ts) return ss;
                ss || (ss = {
                  class: "cm-line"
                });
                fs && ks(fs, ss);
                Ts && (ss.class += " " + Ts);
                return ss
              }(fs, Ts);
              Qs > ss && this.text.skip(Qs - ss)
            },
            span: (ss, Qs, Ts, Ds) => {
              for (let Ks = ss; Ks < Qs;) {
                let ls = this.text.next(Math.min(512, Qs - Ks));
                null == ls ? (ws.addLineStartIfNotCovered(fs), ws.addBreak(), Ks++) : (ws.ensureLine(fs), ws.addText(ls, Ts, Ks == ss ? Ds : Ts.length), Ks += ls.length), fs = null
              }
            }
          });
        ws.addLineStartIfNotCovered(fs), this.openWidget = Ks > Ds, this.openMarks = Ks
      }
      forward(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        Qs - ss <= 10 ? this.old.advance(Qs - ss, fs, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(Qs - ss - 10, -1), this.old.advance(5, fs, this.reuseWalker))
      }
      getCompositionContext(ss) {
        let Qs = [],
          fs = null;
        for (let Ts = ss.parentNode;; Ts = Ts.parentNode) {
          let ss = Of.get(Ts);
          if (Ts == this.view.contentDOM) break;
          ss instanceof Gf ? Qs.push(ss) : (null === ss || void 0 === ss ? void 0 : ss.isLine()) ? fs = ss : ss instanceof ef || ("DIV" != Ts.nodeName || fs || Ts == this.view.contentDOM ? fs || Qs.push(Gf.of(new Is({
            tagName: Ts.nodeName.toLowerCase(),
            attributes: ds(Ts)
          }), Ts)) : fs = new nf(Ts, If))
        }
        return {
          line: fs,
          marks: Qs
        }
      }
    }

    function uf(ss, Qs) {
      let fs = ss => {
        for (let Ts of ss.children)
          if ((Qs ? Ts.isText() : Ts.length) || fs(Ts)) return !0;
        return !1
      };
      return fs(ss)
    }
    const If = {
      class: "cm-line"
    };

    function pf(ss) {
      let Qs = Of.get(ss);
      return Qs && Qs.setDOM(ss.cloneNode()), ss
    }
    class xf extends ts {
      constructor(ss) {
        super(), this.tag = ss
      }
      eq(ss) {
        return ss.tag == this.tag
      }
      toDOM() {
        return document.createElement(this.tag)
      }
      updateDOM(ss) {
        return ss.nodeName.toLowerCase() == this.tag
      }
      get isHidden() {
        return !0
      }
    }
    xf.inline = new xf("span"), xf.block = new xf("div");
    const qf = new class extends ts {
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
    class mf {
      constructor(ss) {
        this.view = ss, this.Uf = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = us.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidthTo = 0, this.impreciseAnchor = null, this.impreciseHead = null, this.forceSelection = !1, this.lastUpdate = Date.now(), this.updateDeco(), this.tile = new yf(ss, ss.contentDOM), this.updateInner([new Hf(0, 0, 0, ss.state.doc.length)], null)
      }
      update(ss) {
        var Qs;
        let fs = ss.changedRanges;
        this.minWidth > 0 && fs.length && (fs.every((ss => {
          let {
            fromA: Qs,
            toA: fs
          } = ss;
          return fs < this.minWidthFrom || Qs > this.minWidthTo
        })) ? (this.minWidthFrom = ss.changes.mapPos(this.minWidthFrom, 1), this.minWidthTo = ss.changes.mapPos(this.minWidthTo, 1)) : this.minWidth = this.minWidthFrom = this.minWidthTo = 0), this.updateEditContextFormatting(ss);
        let ws = -1;
        this.view.inputState.composing >= 0 && !this.view.observer.editContext && ((null === (Qs = this.domChanged) || void 0 === Qs ? void 0 : Qs.newSel) ? ws = this.domChanged.newSel.head : function(ss, Qs) {
          let fs = !1;
          Qs && ss.iterChangedRanges(((ss, Ts) => {
            ss < Qs.to && Ts > Qs.from && (fs = !0)
          }));
          return fs
        }(ss.changes, this.hasComposition) || ss.selectionSet || (ws = ss.state.selection.main.head));
        let Ds = ws > -1 ? function(ss, Qs, fs) {
          let Ts = Ef(ss, fs);
          if (!Ts) return null;
          let {
            node: ws,
            from: Ds,
            to: Ks
          } = Ts, ls = ws.nodeValue;
          if (/[\n\r]/.test(ls)) return null;
          if (ss.state.doc.sliceString(Ts.from, Ts.to) != ls) return null;
          let Fs = Qs.invertedDesc;
          return {
            range: new Hf(Fs.mapPos(Ds), Fs.mapPos(Ks), Ds, Ks),
            text: ws
          }
        }(this.view, ss.changes, ws) : null;
        if (this.domChanged = null, this.hasComposition) {
          let {
            from: Qs,
            to: Ts
          } = this.hasComposition;
          fs = new Hf(Qs, Ts, ss.changes.mapPos(Qs, -1), ss.changes.mapPos(Ts, 1)).addToSet(fs.slice())
        }
        this.hasComposition = Ds ? {
          from: Ds.range.fromB,
          to: Ds.range.toB
        } : null, (Cs.ie || Cs.chrome) && !Ds && ss && ss.state.doc.lines != ss.startState.doc.lines && (this.forceSelection = !0);
        let Ks = this.Uf,
          ls = this.blockWrappers;
        this.updateDeco();
        let Fs = function(ss, Qs, fs) {
          let ws = new zf;
          return Ts.A.compare(ss, Qs, fs, ws), ws.changes
        }(Ks, this.Uf, ss.changes);
        Fs.length && (fs = Hf.extendWithRanges(fs, Fs));
        let vs = function(ss, Qs, fs) {
          let ws = new Yf;
          return Ts.A.compare(ss, Qs, fs, ws), ws.changes
        }(ls, this.blockWrappers, ss.changes);
        return vs.length && (fs = Hf.extendWithRanges(fs, vs)), Ds && !fs.some((ss => ss.fromA <= Ds.range.fromA && ss.toA >= Ds.range.toA)) && (fs = Ds.range.addToSet(fs.slice())), !(2 & this.tile.flags && 0 == fs.length) && (this.updateInner(fs, Ds), ss.transactions.length && (this.lastUpdate = Date.now()), !0)
      }
      updateInner(ss, Qs) {
        this.view.viewState.mustMeasureContent = !0;
        let {
          observer: fs
        } = this.view;
        fs.ignore((() => {
          if (Qs || ss.length) {
            let fs = this.tile,
              Ts = new rf(this.view, fs, this.blockWrappers, this.Uf, this.dynamicDecorationMap);
            Qs && Of.get(Qs.text) && Ts.cache.reused.set(Of.get(Qs.text), 2), this.tile = Ts.run(ss, Qs), Vf(fs, Ts.cache.reused)
          }
          this.tile.dom.style.height = this.view.viewState.contentHeight / this.view.scaleY + "px", this.tile.dom.style.flexBasis = this.minWidth ? this.minWidth + "px" : "";
          let Ts = Cs.chrome || Cs.ios ? {
            node: fs.selectionRange.focusNode,
            written: !1
          } : void 0;
          this.tile.sync(Ts), !Ts || !Ts.written && fs.selectionRange.focusNode == Ts.node && this.tile.dom.contains(Ts.node) || (this.forceSelection = !0), this.tile.dom.style.height = ""
        }));
        let Ts = [];
        if (this.view.viewport.from || this.view.viewport.to < this.view.state.doc.length)
          for (let ws of this.tile.children) ws.isWidget() && ws.widget instanceof gf && Ts.push(ws.dom);
        fs.updateGaps(Ts)
      }
      updateEditContextFormatting(ss) {
        this.editContextFormatting = this.editContextFormatting.map(ss.changes);
        for (let Qs of ss.transactions)
          for (let ss of Qs.effects) ss.is(bQ) && (this.editContextFormatting = ss.value)
      }
      updateSelection() {
        let ss = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this.view.observer.selectionRange.focusNode || this.view.observer.readSelectionRange();
        let {
          dom: Qs
        } = this.tile, fs = this.view.root.activeElement, Ts = fs == Qs, ws = !Ts && !(this.view.state.facet(XQ) || Qs.tabIndex > -1) && zs(Qs, this.view.observer.selectionRange) && !(fs && Qs.contains(fs));
        if (!(Ts || ss || ws)) return;
        let Ds = this.forceSelection;
        this.forceSelection = !1;
        let Ks, ls, Fs = this.view.state.selection.main;
        if (Fs.empty ? ls = Ks = this.inlineDOMNearPos(Fs.anchor, Fs.assoc || 1) : (ls = this.inlineDOMNearPos(Fs.head, Fs.head == Fs.from ? 1 : -1), Ks = this.inlineDOMNearPos(Fs.anchor, Fs.anchor == Fs.from ? 1 : -1)), Cs.gecko && Fs.empty && !this.hasComposition && (1 == (vs = Ks).node.nodeType && vs.node.firstChild && (0 == vs.offset || "false" == vs.node.childNodes[vs.offset - 1].contentEditable) && (vs.offset == vs.node.childNodes.length || "false" == vs.node.childNodes[vs.offset].contentEditable))) {
          let ss = document.createTextNode("");
          this.view.observer.ignore((() => Ks.node.insertBefore(ss, Ks.node.childNodes[Ks.offset] || null))), Ks = ls = new UQ(ss, 0), Ds = !0
        }
        var vs;
        let Us = this.view.observer.selectionRange;
        !Ds && Us.focusNode && (gs(Ks.node, Ks.offset, Us.anchorNode, Us.anchorOffset) && gs(ls.node, ls.offset, Us.focusNode, Us.focusOffset) || this.suppressWidgetCursorChange(Us, Fs)) || (this.view.observer.ignore((() => {
          Cs.android && Cs.chrome && Qs.contains(Us.focusNode) && function(ss, Qs) {
            for (let fs = ss; fs && fs != Qs; fs = fs.assignedSlot || fs.parentNode)
              if (1 == fs.nodeType && "false" == fs.contentEditable) return !0;
            return !1
          }(Us.focusNode, Qs) && (Qs.blur(), Qs.focus({
            preventScroll: !0
          }));
          let ss = Vs(this.view.root);
          if (ss)
            if (Fs.empty) {
              if (Cs.gecko) {
                let ss = (Ts = Ks.node, Ds = Ks.offset, 1 != Ts.nodeType ? 0 : (Ds && "false" == Ts.childNodes[Ds - 1].contentEditable ? 1 : 0) | (Ds < Ts.childNodes.length && "false" == Ts.childNodes[Ds].contentEditable ? 2 : 0));
                if (ss && 3 != ss) {
                  let Qs = (1 == ss ? FQ : vQ)(Ks.node, Ks.offset);
                  Qs && (Ks = new UQ(Qs.node, Qs.offset))
                }
              }
              ss.collapse(Ks.node, Ks.offset), null != Fs.bidiLevel && void 0 !== ss.caretBidiLevel && (ss.caretBidiLevel = Fs.bidiLevel)
            } else if (ss.extend) {
            ss.collapse(Ks.node, Ks.offset);
            try {
              ss.extend(ls.node, ls.offset)
            } catch (vs) {}
          } else {
            let Qs = document.createRange();
            Fs.anchor > Fs.head && ([Ks, ls] = [ls, Ks]), Qs.setEnd(ls.node, ls.offset), Qs.setStart(Ks.node, Ks.offset), ss.removeAllRanges(), ss.addRange(Qs)
          } else;
          var Ts, Ds;
          ws && this.view.root.activeElement == Qs && (Qs.blur(), fs && fs.focus())
        })), this.view.observer.setSelectionRange(Ks, ls)), this.impreciseAnchor = Ks.precise ? null : new UQ(Us.anchorNode, Us.anchorOffset), this.impreciseHead = ls.precise ? null : new UQ(Us.focusNode, Us.focusOffset)
      }
      suppressWidgetCursorChange(ss, Qs) {
        return this.hasComposition && Qs.empty && gs(ss.focusNode, ss.focusOffset, ss.anchorNode, ss.anchorOffset) && this.posFromDOM(ss.focusNode, ss.focusOffset) == Qs.head
      }
      enforceCursorAssoc() {
        if (this.hasComposition) return;
        let {
          view: ss
        } = this, Qs = ss.state.selection.main, fs = Vs(ss.root), {
          anchorNode: Ts,
          anchorOffset: ws
        } = ss.observer.selectionRange;
        if (!fs || !Qs.empty || !Qs.assoc || !fs.modify) return;
        let Ds = this.lineAt(Qs.head, Qs.assoc);
        if (!Ds) return;
        let Ks = Ds.posAtStart;
        if (Qs.head == Ks || Qs.head == Ks + Ds.length) return;
        let ls = this.coordsAt(Qs.head, -1),
          Fs = this.coordsAt(Qs.head, 1);
        if (!ls || !Fs || ls.bottom > Fs.top) return;
        let vs = this.domAtPos(Qs.head + Qs.assoc, Qs.assoc);
        fs.collapse(vs.node, vs.offset), fs.modify("move", Qs.assoc < 0 ? "forward" : "backward", "lineboundary"), ss.observer.readSelectionRange();
        let Us = ss.observer.selectionRange;
        ss.docView.posFromDOM(Us.anchorNode, Us.anchorOffset) != Qs.from && fs.collapse(Ts, ws)
      }
      posFromDOM(ss, Qs) {
        let fs = this.tile.nearest(ss);
        if (!fs) return 2 & this.tile.dom.compareDocumentPosition(ss) ? 0 : this.view.state.doc.length;
        let Ts = fs.posAtStart;
        if (!fs.isComposite()) return fs.isText() ? ss == fs.dom ? Ts + Qs : Ts + (Qs ? fs.length : 0) : Ts;
        {
          let ws;
          if (ss == fs.dom) ws = fs.dom.childNodes[Qs];
          else {
            let Ts = 0 == Rs(ss) ? 0 : 0 == Qs ? -1 : 1;
            for (;;) {
              let Qs = ss.parentNode;
              if (Qs == fs.dom) break;
              0 == Ts && Qs.firstChild != Qs.lastChild && (Ts = ss == Qs.firstChild ? -1 : 1), ss = Qs
            }
            ws = Ts < 0 ? ss : ss.nextSibling
          }
          if (ws == fs.dom.firstChild) return Ts;
          for (; ws && !Of.get(ws);) ws = ws.nextSibling;
          if (!ws) return Ts + fs.length;
          for (let ss = 0, Qs = Ts;; ss++) {
            let Ts = fs.children[ss];
            if (Ts.dom == ws) return Qs;
            Qs += Ts.length + Ts.breakAfter
          }
        }
      }
      domAtPos(ss, Qs) {
        let {
          tile: fs,
          offset: Ts
        } = this.tile.resolveBlock(ss, Qs);
        return fs.isWidget() ? fs.domPosFor(ss, Qs) : fs.domIn(Ts, Qs)
      }
      inlineDOMNearPos(ss, Qs) {
        let fs, Ts, ws = -1,
          Ds = !1,
          Ks = -1,
          ls = !1;
        return this.tile.blockTiles(((Qs, Fs) => {
          if (Qs.isWidget()) {
            if (32 & Qs.flags && Fs >= ss) return !0;
            16 & Qs.flags && (Ds = !0)
          } else {
            let vs = Fs + Qs.length;
            if (Fs <= ss && (fs = Qs, ws = ss - Fs, Ds = vs < ss), vs >= ss && !Ts && (Ts = Qs, Ks = ss - Fs, ls = Fs > ss), Fs > ss && Ts) return !0
          }
        })), fs || Ts ? (Ds && Ts ? fs = null : ls && fs && (Ts = null), fs && Qs < 0 || !Ts ? fs.domIn(ws, Qs) : Ts.domIn(Ks, Qs)) : this.domAtPos(ss, Qs)
      }
      coordsAt(ss, Qs) {
        let {
          tile: fs,
          offset: Ts
        } = this.tile.resolveBlock(ss, Qs);
        return fs.isWidget() ? fs.widget instanceof gf ? null : fs.coordsInWidget(Ts, Qs, !0) : fs.coordsIn(Ts, Qs)
      }
      lineAt(ss, Qs) {
        let {
          tile: fs
        } = this.tile.resolveBlock(ss, Qs);
        return fs.isLine() ? fs : null
      }
      coordsForChar(ss) {
        let {
          tile: Qs,
          offset: fs
        } = this.tile.resolveBlock(ss, 1);
        if (!Qs.isLine()) return null;
        return function ss(Qs, fs) {
          if (Qs.isComposite())
            for (let Ts of Qs.children) {
              if (Ts.length >= fs) {
                let Qs = ss(Ts, fs);
                if (Qs) return Qs
              }
              if ((fs -= Ts.length) < 0) break
            } else if (Qs.isText() && fs < Qs.length) {
              let ss = (0, Ts._)(Qs.text, fs);
              if (ss == fs) return null;
              let ws = DQ(Qs.dom, fs, ss).getClientRects();
              for (let Qs = 0; Qs < ws.length; Qs++) {
                let ss = ws[Qs];
                if (Qs == ws.length - 1 || ss.top < ss.bottom && ss.left < ss.right) return ss
              }
            } return null
        }(Qs, fs)
      }
      measureVisibleLineHeights(ss) {
        let Qs = [],
          {
            from: fs,
            to: Ts
          } = ss,
          ws = this.view.contentDOM.clientWidth,
          Ds = ws > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1,
          Ks = -1,
          ls = this.view.textDirection == HQ.LTR,
          Fs = 0,
          vs = (ss, Us, Hs) => {
            for (let as = 0; as < ss.children.length && !(Us > Ts); as++) {
              let Ts = ss.children[as],
                Bs = Us + Ts.length,
                Os = Ts.dom.getBoundingClientRect(),
                {
                  height: As
                } = Os;
              if (Hs && !as && (Fs += Os.top - Hs.top), Ts instanceof ef) Bs > fs && vs(Ts, Us, Os);
              else if (Us >= fs && (Fs > 0 && Qs.push(-Fs), Qs.push(As + Fs), Fs = 0, Ds)) {
                let ss = Ts.dom.lastChild,
                  Qs = ss ? Ys(ss) : [];
                if (Qs.length) {
                  let ss = Qs[Qs.length - 1],
                    fs = ls ? ss.right - Os.left : Os.right - ss.left;
                  fs > Ks && (Ks = fs, this.minWidth = ws, this.minWidthFrom = Us, this.minWidthTo = Bs)
                }
              }
              Hs && as == ss.children.length - 1 && (Fs += Hs.bottom - Os.bottom), Us = Bs + Ts.breakAfter
            }
          };
        return vs(this.tile, 0, null), Qs
      }
      textDirectionAt(ss) {
        let {
          tile: Qs
        } = this.tile.resolveBlock(ss, 1);
        return "rtl" == getComputedStyle(Qs.dom).direction ? HQ.RTL : HQ.LTR
      }
      measureTextSize() {
        let ss = this.tile.blockTiles((ss => {
          if (ss.isLine() && ss.children.length && ss.length <= 20) {
            let Qs, fs = 0;
            for (let Ts of ss.children) {
              if (!Ts.isText() || /[^ -~]/.test(Ts.text)) return;
              let ss = Ys(Ts.dom);
              if (1 != ss.length) return;
              fs += ss[0].width, Qs = ss[0].height
            }
            if (fs) return {
              lineHeight: ss.dom.getBoundingClientRect().height,
              charWidth: fs / ss.length,
              textHeight: Qs
            }
          }
        }));
        if (ss) return ss;
        let Qs, fs, Ts, ws = document.createElement("div");
        return ws.className = "cm-line", ws.style.width = "99999px", ws.style.position = "absolute", ws.textContent = "abc def ghi jkl mno pqr stu", this.view.observer.ignore((() => {
          this.tile.dom.appendChild(ws);
          let ss = Ys(ws.firstChild)[0];
          Qs = ws.getBoundingClientRect().height, fs = ss && ss.width ? ss.width / 27 : 7, Ts = ss && ss.height ? ss.height : Qs, ws.remove()
        })), {
          lineHeight: Qs,
          charWidth: fs,
          textHeight: Ts
        }
      }
      computeBlockGapDeco() {
        let ss = [],
          Qs = this.view.viewState;
        for (let fs = 0, Ts = 0;; Ts++) {
          let ws = Ts == Qs.viewports.length ? null : Qs.viewports[Ts],
            Ds = ws ? ws.from - 1 : this.view.state.doc.length;
          if (Ds > fs) {
            let Ts = (Qs.lineBlockAt(Ds).bottom - Qs.lineBlockAt(fs).top) / this.view.scaleY;
            ss.push(us.replace({
              widget: new gf(Ts),
              block: !0,
              inclusive: !0,
              isBlockGap: !0
            }).range(fs, Ds))
          }
          if (!ws) break;
          fs = ws.to + 1
        }
        return us.set(ss)
      }
      updateDeco() {
        let ss = 1,
          Qs = this.view.state.facet(ff).map((Qs => (this.dynamicDecorationMap[ss++] = "function" == typeof Qs) ? Qs(this.view) : Qs)),
          fs = !1,
          ws = this.view.state.facet(wf).map(((ss, Qs) => {
            let Ts = "function" == typeof ss;
            return Ts && (fs = !0), Ts ? ss(this.view) : ss
          }));
        for (ws.length && (this.dynamicDecorationMap[ss++] = fs, Qs.push(Ts.A.join(ws))), this.Uf = [this.editContextFormatting, ...Qs, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco]; ss < this.Uf.length;) this.dynamicDecorationMap[ss++] = !1;
        this.blockWrappers = this.view.state.facet(Tf).map((ss => "function" == typeof ss ? ss(this.view) : ss))
      }
      scrollIntoView(ss) {
        var Qs;
        if (ss.isSnapshot) {
          let Qs = this.view.viewState.lineBlockAt(ss.range.head);
          return this.view.scrollDOM.scrollTop = Qs.top - ss.yMargin, void(this.view.scrollDOM.scrollLeft = ss.xMargin)
        }
        for (let Us of this.view.state.facet(zQ)) try {
          if (Us(this.view, ss.range, ss)) return !0
        } catch (vs) {
          WQ(this.view.state, vs, "scroll handler")
        }
        let fs, {
            range: Ts
          } = ss,
          ws = this.coordsAt(Ts.head, null !== (Qs = Ts.assoc) && void 0 !== Qs ? Qs : Ts.empty ? 0 : Ts.head > Ts.anchor ? -1 : 1);
        if (!ws) return;
        !Ts.empty && (fs = this.coordsAt(Ts.anchor, Ts.anchor > Ts.head ? -1 : 1)) && (ws = {
          left: Math.min(ws.left, fs.left),
          top: Math.min(ws.top, fs.top),
          right: Math.max(ws.right, fs.right),
          bottom: Math.max(ws.bottom, fs.bottom)
        });
        let Ds = vf(this.view),
          Ks = {
            left: ws.left - Ds.left,
            top: ws.top - Ds.top,
            right: ws.right + Ds.right,
            bottom: ws.bottom + Ds.bottom
          },
          {
            offsetWidth: ls,
            offsetHeight: Fs
          } = this.view.scrollDOM;
        if (function(ss, Qs, fs, Ts, ws, Ds, Ks, ls) {
            let Fs = ss.ownerDocument,
              vs = Fs.defaultView || window;
            for (let Us = ss, Hs = !1; Us && !Hs;)
              if (1 == Us.nodeType) {
                let ss, as = Us == Fs.body,
                  Bs = 1,
                  Os = 1;
                if (as) ss = os(vs);
                else {
                  if (/^(fixed|sticky)$/.test(getComputedStyle(Us).position) && (Hs = !0), Us.scrollHeight <= Us.clientHeight && Us.scrollWidth <= Us.clientWidth) {
                    Us = Us.assignedSlot || Us.parentNode;
                    continue
                  }
                  let Qs = Us.getBoundingClientRect();
                  ({
                    scaleX: Bs,
                    scaleY: Os
                  } = Ss(Us, Qs)), ss = {
                    left: Qs.left,
                    right: Qs.left + Us.clientWidth * Bs,
                    top: Qs.top,
                    bottom: Qs.top + Us.clientHeight * Os
                  }
                }
                let As = 0,
                  Ms = 0;
                if ("nearest" == ws) Qs.top < ss.top + Ks ? (Ms = Qs.top - (ss.top + Ks), fs > 0 && Qs.bottom > ss.bottom + Ms && (Ms = Qs.bottom - ss.bottom + Ks)) : Qs.bottom > ss.bottom - Ks && (Ms = Qs.bottom - ss.bottom + Ks, fs < 0 && Qs.top - Ms < ss.top && (Ms = Qs.top - (ss.top + Ks)));
                else {
                  let Ts = Qs.bottom - Qs.top,
                    Ds = ss.bottom - ss.top;
                  Ms = ("center" == ws && Ts <= Ds ? Qs.top + Ts / 2 - Ds / 2 : "start" == ws || "center" == ws && fs < 0 ? Qs.top - Ks : Qs.bottom - Ds + Ks) - ss.top
                }
                if ("nearest" == Ts ? Qs.left < ss.left + Ds ? (As = Qs.left - (ss.left + Ds), fs > 0 && Qs.right > ss.right + As && (As = Qs.right - ss.right + Ds)) : Qs.right > ss.right - Ds && (As = Qs.right - ss.right + Ds, fs < 0 && Qs.left < ss.left + As && (As = Qs.left - (ss.left + Ds))) : As = ("center" == Ts ? Qs.left + (Qs.right - Qs.left) / 2 - (ss.right - ss.left) / 2 : "start" == Ts == ls ? Qs.left - Ds : Qs.right - (ss.right - ss.left) + Ds) - ss.left, As || Ms)
                  if (as) vs.scrollBy(As, Ms);
                  else {
                    let ss = 0,
                      fs = 0;
                    if (Ms) {
                      let ss = Us.scrollTop;
                      Us.scrollTop += Ms / Os, fs = (Us.scrollTop - ss) * Os
                    }
                    if (As) {
                      let Qs = Us.scrollLeft;
                      Us.scrollLeft += As / Bs, ss = (Us.scrollLeft - Qs) * Bs
                    }
                    Qs = {
                      left: Qs.left - ss,
                      top: Qs.top - fs,
                      right: Qs.right - ss,
                      bottom: Qs.bottom - fs
                    }, ss && Math.abs(ss - As) < 1 && (Ts = "nearest"), fs && Math.abs(fs - Ms) < 1 && (ws = "nearest")
                  } if (as) break;
                (Qs.top < ss.top || Qs.bottom > ss.bottom || Qs.left < ss.left || Qs.right > ss.right) && (Qs = {
                  left: Math.max(Qs.left, ss.left),
                  right: Math.min(Qs.right, ss.right),
                  top: Math.max(Qs.top, ss.top),
                  bottom: Math.min(Qs.bottom, ss.bottom)
                }), Us = Us.assignedSlot || Us.parentNode
              } else {
                if (11 != Us.nodeType) break;
                Us = Us.host
              }
          }(this.view.scrollDOM, Ks, Ts.head < Ts.anchor ? -1 : 1, ss.x, ss.y, Math.max(Math.min(ss.xMargin, ls), -ls), Math.max(Math.min(ss.yMargin, Fs), -Fs), this.view.textDirection == HQ.LTR), window.visualViewport && window.innerHeight - window.visualViewport.height > 1 && (ws.top > window.pageYOffset + window.visualViewport.offsetTop + window.visualViewport.height || ws.bottom < window.pageYOffset + window.visualViewport.offsetTop)) {
          let ss = this.view.docView.lineAt(Ts.head, 1);
          ss && ss.dom.scrollIntoView({
            block: "nearest"
          })
        }
      }
      lineHasWidget(ss) {
        let Qs = ss => ss.isWidget() || ss.children.some(Qs);
        return Qs(this.tile.resolveBlock(ss, 1).tile)
      }
      destroy() {
        Vf(this.tile)
      }
    }

    function Vf(ss, Qs) {
      let fs = null === Qs || void 0 === Qs ? void 0 : Qs.get(ss);
      if (1 != fs) {
        null == fs && ss.destroy();
        for (let fs of ss.children) Vf(fs, Qs)
      }
    }

    function Ef(ss, Qs) {
      let fs = ss.observer.selectionRange;
      if (!fs.focusNode) return null;
      let Ts = FQ(fs.focusNode, fs.focusOffset),
        ws = vQ(fs.focusNode, fs.focusOffset),
        Ds = Ts || ws;
      if (ws && Ts && ws.node != Ts.node) {
        let Qs = Of.get(ws.node);
        if (!Qs || Qs.isText() && Qs.text != ws.node.nodeValue) Ds = ws;
        else if (ss.docView.lastCompositionAfterCursor) {
          let ss = Of.get(Ts.node);
          !ss || ss.isText() && ss.text != Ts.node.nodeValue || (Ds = ws)
        }
      }
      if (ss.docView.lastCompositionAfterCursor = Ds != Ts, !Ds) return null;
      let Ks = Qs - Ds.offset;
      return {
        from: Ks,
        to: Ks + Ds.node.nodeValue.length,
        node: Ds.node
      }
    }
    let zf = class {
      constructor() {
        this.changes = []
      }
      compareRange(ss, Qs) {
        ms(ss, Qs, this.changes)
      }
      comparePoint(ss, Qs) {
        ms(ss, Qs, this.changes)
      }
      boundChange(ss) {
        ms(ss, ss, this.changes)
      }
    };
    class Yf {
      constructor() {
        this.changes = []
      }
      compareRange(ss, Qs) {
        ms(ss, Qs, this.changes)
      }
      comparePoint() {}
      boundChange(ss) {
        ms(ss, ss, this.changes)
      }
    }
    class gf extends ts {
      constructor(ss) {
        super(), this.height = ss
      }
      toDOM() {
        let ss = document.createElement("div");
        return ss.className = "cm-gap", this.updateDOM(ss), ss
      }
      eq(ss) {
        return ss.height == this.height
      }
      updateDOM(ss) {
        return ss.style.height = this.height + "px", !0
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

    function bf(ss, Qs, fs) {
      let Ts = ss.lineBlockAt(Qs);
      if (Array.isArray(Ts.type)) {
        let ss;
        for (let ws of Ts.type) {
          if (ws.from > Qs) break;
          if (!(ws.to < Qs)) {
            if (ws.from < Qs && ws.to > Qs) return ws;
            ss && (ws.type != rs.Text || ss.type == ws.type && !(fs < 0 ? ws.from < Qs : ws.to > Qs)) || (ss = ws)
          }
        }
        return ss || Ts
      }
      return Ts
    }

    function Wf(ss, Qs, fs, Ts) {
      let ws = ss.state.doc.lineAt(Qs.head),
        Ds = ss.bidiSpans(ws),
        Ks = ss.textDirectionAt(ws.from);
      for (let ls = Qs, Fs = null;;) {
        let Qs = dQ(ws, Ds, Ks, ls, fs),
          vs = LQ;
        if (!Qs) {
          if (ws.number == (fs ? ss.state.doc.lines : 1)) return ls;
          vs = "\n", ws = ss.state.doc.line(ws.number + (fs ? 1 : -1)), Ds = ss.bidiSpans(ws), Qs = ss.visualLineSide(ws, !fs)
        }
        if (Fs) {
          if (!Fs(vs)) return ls
        } else {
          if (!Ts) return Qs;
          Fs = Ts(vs)
        }
        ls = Qs
      }
    }

    function Xf(ss, Qs, fs) {
      for (;;) {
        let Ts = 0;
        for (let ws of ss) ws.between(Qs - 1, Qs + 1, ((ss, ws, Ds) => {
          if (Qs > ss && Qs < ws) {
            let Ds = Ts || fs || (Qs - ss < ws - Qs ? -1 : 1);
            Qs = Ds < 0 ? ss : ws, Ts = Ds
          }
        }));
        if (!Ts) return Qs
      }
    }

    function Rf(ss, Qs) {
      let fs = null;
      for (let ws = 0; ws < Qs.DM.length; ws++) {
        let Ds = Qs.DM[ws],
          Ks = null;
        if (Ds.empty) {
          let Qs = Xf(ss, Ds.from, 0);
          Qs != Ds.from && (Ks = Ts.l.cursor(Qs, -1))
        } else {
          let Qs = Xf(ss, Ds.from, -1),
            fs = Xf(ss, Ds.to, 1);
          Qs == Ds.from && fs == Ds.to || (Ks = Ts.l.range(Ds.from == Ds.anchor ? Qs : fs, Ds.from == Ds.head ? Qs : fs))
        }
        Ks && (fs || (fs = Qs.DM.slice()), fs[ws] = Ks)
      }
      return fs ? Ts.l.create(fs, Qs.mainIndex) : Qs
    }

    function Pf(ss, Qs, fs) {
      let ws = Xf(ss.state.facet(Df).map((Qs => Qs(ss))), fs.from, Qs.head > fs.from ? -1 : 1);
      return ws == fs.from ? fs : Ts.l.cursor(ws, ws < fs.from ? 1 : -1)
    }
    class of {
      constructor(ss, Qs) {
        this.pos = ss, this.assoc = Qs
      }
    }

    function Sf(ss, Qs, fs, ws) {
      let Ds, Ks = ss.contentDOM.getBoundingClientRect(),
        ls = Ks.top + ss.viewState.paddingTop,
        {
          x: Fs,
          y: vs
        } = Qs,
        Us = vs - ls;
      for (;;) {
        if (Us < 0) return new of(0, 1);
        if (Us > ss.viewState.docHeight) return new of(ss.state.doc.length, -1);
        if (Ds = ss.elementAtHeight(Us), null == ws) break;
        if (Ds.type == rs.Text) {
          if (ws < 0 ? Ds.to < ss.viewport.from : Ds.from > ss.viewport.to) break;
          let Qs = ss.docView.coordsAt(ws < 0 ? Ds.from : Ds.to, ws > 0 ? -1 : 1);
          if (Qs && (ws < 0 ? Qs.top <= Us + ls : Qs.bottom >= Us + ls)) break
        }
        let Qs = ss.viewState.heightOracle.textHeight / 2;
        Us = ws > 0 ? Ds.bottom + Qs : Ds.top - Qs
      }
      if (ss.viewport.from >= Ds.to || ss.viewport.to <= Ds.from) {
        if (fs) return null;
        if (Ds.type == rs.Text) {
          let Qs = function(ss, Qs, fs, ws, Ds) {
            let Ks = Math.round((ws - Qs.left) * ss.defaultCharacterWidth);
            if (ss.lineWrapping && fs.height > 1.5 * ss.defaultLineHeight) {
              let Qs = ss.viewState.heightOracle.textHeight;
              Ks += Math.floor((Ds - fs.top - .5 * (ss.defaultLineHeight - Qs)) / Qs) * ss.viewState.heightOracle.lineLength
            }
            let ls = ss.state.sliceDoc(fs.from, fs.to);
            return fs.from + (0, Ts.$)(ls, Ks, ss.state.tabSize)
          }(ss, Ks, Ds, Fs, vs);
          return new of(Qs, Qs == Ds.from ? 1 : -1)
        }
      }
      if (Ds.type != rs.Text) return Us < (Ds.top + Ds.bottom) / 2 ? new of(Ds.from, 1) : new of(Ds.to, -1);
      let Hs = ss.docView.lineAt(Ds.from, 2);
      return Hs && Hs.length == Ds.length || (Hs = ss.docView.lineAt(Ds.from, -2)), new sT(ss, Fs, vs, ss.textDirectionAt(Ds.from)).scanTile(Hs, Ds.from)
    }
    class sT {
      constructor(ss, Qs, fs, Ts) {
        this.view = ss, this.x = Qs, this.y = fs, this.baseDir = Ts, this.line = null, this.spans = null
      }
      bidiSpansAt(ss) {
        return (!this.line || this.line.from > ss || this.line.to < ss) && (this.line = this.view.state.doc.lineAt(ss), this.spans = this.view.bidiSpans(this.line)), this
      }
      baseDirAt(ss, Qs) {
        let {
          line: fs,
          spans: Ts
        } = this.bidiSpansAt(ss);
        return Ts[cQ.find(Ts, ss - fs.from, -1, Qs)].level == this.baseDir
      }
      dirAt(ss, Qs) {
        let {
          line: fs,
          spans: Ts
        } = this.bidiSpansAt(ss);
        return Ts[cQ.find(Ts, ss - fs.from, -1, Qs)].dir
      }
      bidiIn(ss, Qs) {
        let {
          spans: fs,
          line: Ts
        } = this.bidiSpansAt(ss);
        return fs.length > 1 || fs.length && (fs[0].level != this.baseDir || fs[0].to + Ts.from < Qs)
      }
      scan(ss, Qs) {
        let fs, Ts, ws, Ds = 0,
          Ks = ss.length - 1,
          ls = new Set,
          Fs = this.bidiIn(ss[0], ss[Ks]),
          vs = -1,
          Us = 1e9;
        ss: for (; Ds < Ks;) {
          let Hs = Ks - Ds,
            as = Ds + Ks >> 1;
          Qs: if (ls.has(as)) {
            let ss = Ds + Math.floor(Math.random() * Hs);
            for (let Qs = 0; Qs < Hs; Qs++) {
              if (!ls.has(ss)) {
                as = ss;
                break Qs
              }
              ss++, ss == Ks && (ss = Ds)
            }
            break ss
          } ls.add(as);
          let Bs = Qs(as);
          if (Bs)
            for (let Qs = 0; Qs < Bs.length; Qs++) {
              let ls = Bs[Qs],
                Hs = 0;
              if (!(0 == ls.width && Bs.length > 1)) {
                if (ls.bottom < this.y)(!fs || fs.bottom < ls.bottom) && (fs = ls), Hs = 1;
                else if (ls.top > this.y)(!Ts || Ts.top > ls.top) && (Ts = ls), Hs = -1;
                else {
                  let ss = ls.left > this.x ? this.x - ls.left : ls.right < this.x ? this.x - ls.right : 0,
                    Qs = Math.abs(ss);
                  Qs < Us && (vs = as, Us = Qs, ws = ls), ss && (Hs = ss < 0 == (this.baseDir == HQ.LTR) ? -1 : 1)
                } - 1 != Hs || Fs && !this.baseDirAt(ss[as], 1) ? 1 != Hs || Fs && !this.baseDirAt(ss[as + 1], -1) || (Ds = as + 1) : Ks = as
              }
            }
        }
        if (!ws) {
          let ws = fs && (!Ts || this.y - fs.bottom < Ts.top - this.y) ? fs : Ts;
          return this.y = (ws.top + ws.bottom) / 2, this.scan(ss, Qs)
        }
        if (Us) {
          if (fs && fs.bottom > ws.top) return this.y = fs.bottom - 1, this.scan(ss, Qs);
          if (Ts && Ts.top < ws.bottom) return this.y = Ts.top + 1, this.scan(ss, Qs)
        }
        let Hs = (Fs ? this.dirAt(ss[vs], 1) : this.baseDir) == HQ.LTR;
        return {
          i: vs,
          after: this.x > (ws.left + ws.right) / 2 == Hs
        }
      }
      scanText(ss, Qs) {
        let fs = [];
        for (let Ds = 0; Ds < ss.length; Ds = (0, Ts._)(ss.text, Ds)) fs.push(Qs + Ds);
        fs.push(Qs + ss.length);
        let ws = this.scan(fs, (Ts => {
          let ws = fs[Ts] - Qs,
            Ds = fs[Ts + 1] - Qs;
          return DQ(ss.dom, ws, Ds).getClientRects()
        }));
        return ws.after ? new of(fs[ws.i + 1], -1) : new of(fs[ws.i], 1)
      }
      scanTile(ss, Qs) {
        if (!ss.length) return new of(Qs, 1);
        if (1 == ss.children.length) {
          let fs = ss.children[0];
          if (fs.isText()) return this.scanText(fs, Qs);
          if (fs.isComposite()) return this.scanTile(fs, Qs)
        }
        let fs = [Qs];
        for (let Ks = 0, ls = Qs; Ks < ss.children.length; Ks++) fs.push(ls += ss.children[Ks].length);
        let Ts = this.scan(fs, (Qs => {
            let fs = ss.children[Qs];
            return 48 & fs.flags ? null : (1 == fs.dom.nodeType ? fs.dom : DQ(fs.dom, 0, fs.length)).getClientRects()
          })),
          ws = ss.children[Ts.i],
          Ds = fs[Ts.i];
        return ws.isText() ? this.scanText(ws, Ds) : ws.isComposite() ? this.scanTile(ws, Ds) : Ts.after ? new of(fs[Ts.i + 1], -1) : new of(Ds, 1)
      }
    }
    const QT = "\uffff";
    class fT {
      constructor(ss, Qs) {
        this.points = ss, this.view = Qs, this.text = "", this.lineSeparator = Qs.state.facet(Ts.n.lineSeparator)
      }
      append(ss) {
        this.text += ss
      }
      lineBreak() {
        this.text += QT
      }
      readRange(ss, Qs) {
        if (!ss) return this;
        let fs = ss.parentNode;
        for (let Ts = ss;;) {
          this.findPointBefore(fs, Ts);
          let ss = this.text.length;
          this.readNode(Ts);
          let ws = Of.get(Ts),
            Ds = Ts.nextSibling;
          if (Ds == Qs) {
            (null === ws || void 0 === ws ? void 0 : ws.breakAfter) && !Ds && fs != this.view.contentDOM && this.lineBreak();
            break
          }
          let Ks = Of.get(Ds);
          (ws && Ks ? ws.breakAfter : (ws ? ws.breakAfter : Ws(Ts)) || Ws(Ds) && ("BR" != Ts.nodeName || (null === ws || void 0 === ws ? void 0 : ws.isWidget())) && this.text.length > ss) && !wT(Ds, Qs) && this.lineBreak(), Ts = Ds
        }
        return this.findPointBefore(fs, Qs), this
      }
      readTextNode(ss) {
        let Qs = ss.nodeValue;
        for (let fs of this.points) fs.node == ss && (fs.pos = this.text.length + Math.min(fs.offset, Qs.length));
        for (let fs = 0, Ts = this.lineSeparator ? null : /\r\n?|\n/g;;) {
          let ws, Ds = -1,
            Ks = 1;
          if (this.lineSeparator ? (Ds = Qs.indexOf(this.lineSeparator, fs), Ks = this.lineSeparator.length) : (ws = Ts.exec(Qs)) && (Ds = ws.index, Ks = ws[0].length), this.append(Qs.slice(fs, Ds < 0 ? Qs.length : Ds)), Ds < 0) break;
          if (this.lineBreak(), Ks > 1)
            for (let Qs of this.points) Qs.node == ss && Qs.pos > this.text.length && (Qs.pos -= Ks - 1);
          fs = Ds + Ks
        }
      }
      readNode(ss) {
        let Qs = Of.get(ss),
          fs = Qs && Qs.overrideDOMText;
        if (null != fs) {
          this.findPointInside(ss, fs.length);
          for (let ss = fs.iter(); !ss.next().done;) ss.lineBreak ? this.lineBreak() : this.append(ss.value)
        } else 3 == ss.nodeType ? this.readTextNode(ss) : "BR" == ss.nodeName ? ss.nextSibling && this.lineBreak() : 1 == ss.nodeType && this.readRange(ss.firstChild, null)
      }
      findPointBefore(ss, Qs) {
        for (let fs of this.points) fs.node == ss && ss.childNodes[fs.offset] == Qs && (fs.pos = this.text.length)
      }
      findPointInside(ss, Qs) {
        for (let fs of this.points)(3 == ss.nodeType ? fs.node == ss : ss.contains(fs.node)) && (fs.pos = this.text.length + (TT(ss, fs.node, fs.offset) ? Qs : 0))
      }
    }

    function TT(ss, Qs, fs) {
      for (;;) {
        if (!Qs || fs < Rs(Qs)) return !1;
        if (Qs == ss) return !0;
        fs = bs(Qs) + 1, Qs = Qs.parentNode
      }
    }

    function wT(ss, Qs) {
      let fs;
      for (; ss != Qs && ss; ss = ss.nextSibling) {
        let Qs = Of.get(ss);
        if (!(null === Qs || void 0 === Qs ? void 0 : Qs.isWidget())) return !1;
        Qs && (fs || (fs = [])).push(Qs)
      }
      if (fs)
        for (let Ts of fs) {
          let ss = Ts.overrideDOMText;
          if (null === ss || void 0 === ss ? void 0 : ss.length) return !1
        }
      return !0
    }
    class DT {
      constructor(ss, Qs) {
        this.node = ss, this.offset = Qs, this.pos = -1
      }
    }
    class KT {
      constructor(ss, Qs, fs, ws) {
        this.typeOver = ws, this.bounds = null, this.text = "", this.domChanged = Qs > -1;
        let {
          impreciseHead: Ds,
          impreciseAnchor: Ks
        } = ss.docView, ls = ss.state.selection;
        if (ss.state.readOnly && Qs > -1) this.newSel = null;
        else if (Qs > -1 && (this.bounds = lT(ss.docView.tile, Qs, fs, 0))) {
          let Qs = Ds || Ks ? [] : function(ss) {
              let Qs = [];
              if (ss.root.activeElement != ss.contentDOM) return Qs;
              let {
                anchorNode: fs,
                anchorOffset: Ts,
                focusNode: ws,
                focusOffset: Ds
              } = ss.observer.selectionRange;
              fs && (Qs.push(new DT(fs, Ts)), ws == fs && Ds == Ts || Qs.push(new DT(ws, Ds)));
              return Qs
            }(ss),
            fs = new fT(Qs, ss);
          fs.readRange(this.bounds.startDOM, this.bounds.endDOM), this.text = fs.text, this.newSel = function(ss, Qs) {
            if (0 == ss.length) return null;
            let fs = ss[0].pos,
              ws = 2 == ss.length ? ss[1].pos : fs;
            return fs > -1 && ws > -1 ? Ts.l.single(fs + Qs, ws + Qs) : null
          }(Qs, this.bounds.from)
        } else {
          let Qs = ss.observer.selectionRange,
            fs = Ds && Ds.node == Qs.focusNode && Ds.offset == Qs.focusOffset || !Es(ss.contentDOM, Qs.focusNode) ? ls.main.head : ss.docView.posFromDOM(Qs.focusNode, Qs.focusOffset),
            ws = Ks && Ks.node == Qs.anchorNode && Ks.offset == Qs.anchorOffset || !Es(ss.contentDOM, Qs.anchorNode) ? ls.main.anchor : ss.docView.posFromDOM(Qs.anchorNode, Qs.anchorOffset),
            Fs = ss.viewport;
          if ((Cs.ios || Cs.chrome) && ls.main.empty && fs != ws && (Fs.from > 0 || Fs.to < ss.state.doc.length)) {
            let Qs = Math.min(fs, ws),
              Ts = Math.max(fs, ws),
              Ds = Fs.from - Qs,
              Ks = Fs.to - Ts;
            0 != Ds && 1 != Ds && 0 != Qs || 0 != Ks && -1 != Ks && Ts != ss.state.doc.length || (fs = 0, ws = ss.state.doc.length)
          }
          if (ss.inputState.composing > -1 && ls.DM.length > 1) this.newSel = ls.replaceRange(Ts.l.range(ws, fs));
          else if (ss.lineWrapping && ws == fs && (!ls.main.empty || ls.main.head != fs) && ss.inputState.lastTouchTime > Date.now() - 100) {
            let Qs = ss.coordsAtPos(fs, -1),
              ws = 0;
            Qs && (ws = ss.inputState.lastTouchY <= Qs.bottom ? -1 : 1), this.newSel = Ts.l.create([Ts.l.cursor(fs, ws)])
          } else this.newSel = Ts.l.single(ws, fs)
        }
      }
    }

    function lT(ss, Qs, fs, Ts) {
      if (ss.isComposite()) {
        let ws = -1,
          Ds = -1,
          Ks = -1,
          ls = -1;
        for (let Fs = 0, vs = Ts, Us = Ts; Fs < ss.children.length; Fs++) {
          let Ts = ss.children[Fs],
            Hs = vs + Ts.length;
          if (vs < Qs && Hs > fs) return lT(Ts, Qs, fs, vs);
          if (Hs >= Qs && -1 == ws && (ws = Fs, Ds = vs), vs > fs && Ts.dom.parentNode == ss.dom) {
            Ks = Fs, ls = Us;
            break
          }
          Us = Hs, vs = Hs + Ts.breakAfter
        }
        return {
          from: Ds,
          to: ls < 0 ? Ts + ss.length : ls,
          startDOM: (ws ? ss.children[ws - 1].dom.nextSibling : null) || ss.dom.firstChild,
          endDOM: Ks < ss.children.length && Ks >= 0 ? ss.children[Ks].dom : null
        }
      }
      return ss.isText() ? {
        from: Ts,
        to: Ts + ss.length,
        startDOM: ss.dom,
        endDOM: ss.dom.nextSibling
      } : null
    }

    function FT(ss, Qs) {
      let fs, {
          newSel: ws
        } = Qs,
        {
          state: Ds
        } = ss,
        Ks = Ds.selection.main,
        ls = ss.inputState.lastKeyTime > Date.now() - 100 ? ss.inputState.lastKeyCode : -1;
      if (Qs.bounds) {
        let {
          from: ss,
          to: ws
        } = Qs.bounds, Fs = Ks.from, vs = null;
        (8 === ls || Cs.android && Qs.text.length < ws - ss) && (Fs = Ks.to, vs = "end");
        let Us, Hs, as = Ds.doc.sliceString(ss, ws, QT);
        !Ks.empty && Ks.from >= ss && Ks.to <= ws && (Qs.typeOver || as != Qs.text) && as.slice(0, Ks.from - ss) == Qs.text.slice(0, Ks.from - ss) && as.slice(Ks.to - ss) == Qs.text.slice(Us = Qs.text.length - (as.length - (Ks.to - ss))) ? fs = {
          from: Ks.from,
          to: Ks.to,
          insert: Ts.I.of(Qs.text.slice(Ks.from - ss, Us).split(QT))
        } : (Hs = UT(as, Qs.text, Fs - ss, vs)) && (Cs.chrome && 13 == ls && Hs.toB == Hs.from + 2 && Qs.text.slice(Hs.from, Hs.toB) == QT + QT && Hs.toB--, fs = {
          from: ss + Hs.from,
          to: ss + Hs.toA,
          insert: Ts.I.of(Qs.text.slice(Hs.from, Hs.toB).split(QT))
        })
      } else ws && (!ss.hasFocus && Ds.facet(XQ) || HT(ws, Ks)) && (ws = null);
      if (!fs && !ws) return !1;
      if ((Cs.mac || Cs.android) && fs && fs.from == fs.to && fs.from == Ks.head - 1 && /^\. ?$/.test(fs.insert.toString()) && "off" == ss.contentDOM.getAttribute("autocorrect") ? (ws && 2 == fs.insert.length && (ws = Ts.l.single(ws.main.anchor - 1, ws.main.head - 1)), fs = {
          from: fs.from,
          to: fs.to,
          insert: Ts.I.of([fs.insert.toString().replace(".", " ")])
        }) : Ds.doc.lineAt(Ks.from).to < Ks.to && ss.docView.lineHasWidget(Ks.to) && ss.inputState.insertingTextAt > Date.now() - 50 ? fs = {
          from: Ks.from,
          to: Ks.to,
          insert: Ds.toText(ss.inputState.insertingText)
        } : Cs.chrome && fs && fs.from == fs.to && fs.from == Ks.head && "\n " == fs.insert.toString() && ss.lineWrapping && (ws && (ws = Ts.l.single(ws.main.anchor - 1, ws.main.head - 1)), fs = {
          from: Ks.from,
          to: Ks.to,
          insert: Ts.I.of([" "])
        }), fs) return vT(ss, fs, ws, ls);
      if (ws && !HT(ws, Ks)) {
        let Qs = !1,
          fs = "select";
        return ss.inputState.lastSelectionTime > Date.now() - 50 && ("select" == ss.inputState.lastSelectionOrigin && (Qs = !0), fs = ss.inputState.lastSelectionOrigin, "select.pointer" == fs && (ws = Rf(Ds.facet(Df).map((Qs => Qs(ss))), ws))), ss.dispatch({
          selection: ws,
          scrollIntoView: Qs,
          userEvent: fs
        }), !0
      }
      return !1
    }

    function vT(ss, Qs, fs) {
      let ws = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1;
      if (Cs.ios && ss.inputState.flushIOSKey(Qs)) return !0;
      let Ds = ss.state.selection.main;
      if (Cs.android && (Qs.to == Ds.to && (Qs.from == Ds.from || Qs.from == Ds.from - 1 && " " == ss.state.sliceDoc(Qs.from, Ds.from)) && 1 == Qs.insert.length && 2 == Qs.insert.lines && KQ(ss.contentDOM, "Enter", 13) || (Qs.from == Ds.from - 1 && Qs.to == Ds.to && 0 == Qs.insert.length || 8 == ws && Qs.insert.length < Qs.to - Qs.from && Qs.to > Ds.head) && KQ(ss.contentDOM, "Backspace", 8) || Qs.from == Ds.from && Qs.to == Ds.to + 1 && 0 == Qs.insert.length && KQ(ss.contentDOM, "Delete", 46))) return !0;
      let Ks, ls = Qs.insert.toString();
      ss.inputState.composing >= 0 && ss.inputState.composing++;
      let Fs = () => Ks || (Ks = function(ss, Qs, fs) {
        let ws, Ds = ss.state,
          Ks = Ds.selection.main,
          ls = -1;
        if (Qs.from == Qs.to && Qs.from < Ks.from || Qs.from > Ks.to) {
          let fs = Qs.from < Ks.from ? -1 : 1,
            Ts = fs < 0 ? Ks.from : Ks.to,
            ws = Xf(Ds.facet(Df).map((Qs => Qs(ss))), Ts, fs);
          Qs.from == ws && (ls = ws)
        }
        if (ls > -1) ws = {
          changes: Qs,
          selection: Ts.l.cursor(Qs.from + Qs.insert.length, -1)
        };
        else if (Qs.from >= Ks.from && Qs.to <= Ks.to && Qs.to - Qs.from >= (Ks.to - Ks.from) / 3 && (!fs || fs.main.empty && fs.main.from == Qs.from + Qs.insert.length) && ss.inputState.composing < 0) {
          let fs = Ks.from < Qs.from ? Ds.sliceDoc(Ks.from, Qs.from) : "",
            Ts = Ks.to > Qs.to ? Ds.sliceDoc(Qs.to, Ks.to) : "";
          ws = Ds.replaceSelection(ss.state.toText(fs + Qs.insert.sliceString(0, void 0, ss.state.lineBreak) + Ts))
        } else {
          let ls = Ds.changes(Qs),
            Fs = fs && fs.main.to <= ls.newLength ? fs.main : void 0;
          if (Ds.selection.DM.length > 1 && (ss.inputState.composing >= 0 || ss.inputState.compositionPendingChange) && Qs.to <= Ks.to + 10 && Qs.to >= Ks.to - 10) {
            let vs, Us = ss.state.sliceDoc(Qs.from, Qs.to),
              Hs = fs && Ef(ss, fs.main.head);
            if (Hs) {
              let ss = Qs.insert.length - (Qs.to - Qs.from);
              vs = {
                from: Hs.from,
                to: Hs.to - ss
              }
            } else vs = ss.state.doc.lineAt(Ks.head);
            let as = Ks.to - Qs.to;
            ws = Ds.changeByRange((fs => {
              if (fs.from == Ks.from && fs.to == Ks.to) return {
                changes: ls,
                range: Fs || fs.map(ls)
              };
              let ws = fs.to - as,
                Hs = ws - Us.length;
              if (ss.state.sliceDoc(Hs, ws) != Us || ws >= vs.from && Hs <= vs.to) return {
                range: fs
              };
              let Bs = Ds.changes({
                  from: Hs,
                  to: ws,
                  insert: Qs.insert
                }),
                Os = fs.to - Ks.to;
              return {
                changes: Bs,
                range: Fs ? Ts.l.range(Math.max(0, Fs.anchor + Os), Math.max(0, Fs.head + Os)) : fs.map(Bs)
              }
            }))
          } else ws = {
            changes: ls,
            selection: Fs && Ds.selection.replaceRange(Fs)
          }
        }
        let Fs = "input.type";
        (ss.composing || ss.inputState.compositionPendingChange && ss.inputState.compositionEndedAt > Date.now() - 50) && (ss.inputState.compositionPendingChange = !1, Fs += ".compose", ss.inputState.compositionFirstChange && (Fs += ".start", ss.inputState.compositionFirstChange = !1));
        return Ds.update(ws, {
          userEvent: Fs,
          scrollIntoView: !0
        })
      }(ss, Qs, fs));
      return ss.state.facet(xQ).some((fs => fs(ss, Qs.from, Qs.to, ls, Fs))) || ss.dispatch(Fs()), !0
    }

    function UT(ss, Qs, fs, Ts) {
      let ws = Math.min(ss.length, Qs.length),
        Ds = 0;
      for (; Ds < ws && ss.charCodeAt(Ds) == Qs.charCodeAt(Ds);) Ds++;
      if (Ds == ws && ss.length == Qs.length) return null;
      let Ks = ss.length,
        ls = Qs.length;
      for (; Ks > 0 && ls > 0 && ss.charCodeAt(Ks - 1) == Qs.charCodeAt(ls - 1);) Ks--, ls--;
      if ("end" == Ts) {
        fs -= Ks + Math.max(0, Ds - Math.min(Ks, ls)) - Ds
      }
      if (Ks < Ds && ss.length < Qs.length) {
        Ds -= fs <= Ds && fs >= Ks ? Ds - fs : 0, ls = Ds + (ls - Ks), Ks = Ds
      } else if (ls < Ds) {
        Ds -= fs <= Ds && fs >= ls ? Ds - fs : 0, Ks = Ds + (Ks - ls), ls = Ds
      }
      return {
        from: Ds,
        toA: Ks,
        toB: ls
      }
    }

    function HT(ss, Qs) {
      return Qs.head == ss.main.head && Qs.anchor == ss.main.anchor
    }
    class aT {
      setSelectionOrigin(ss) {
        this.lastSelectionOrigin = ss, this.lastSelectionTime = Date.now()
      }
      constructor(ss) {
        this.view = ss, this.lastKeyCode = 0, this.lastKeyTime = 0, this.lastTouchTime = 0, this.lastTouchX = 0, this.lastTouchY = 0, this.lastFocusTime = 0, this.lastScrollTop = 0, this.lastScrollLeft = 0, this.lastWheelEvent = 0, this.pendingIOSKey = void 0, this.tabFocusMode = -1, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastContextMenu = 0, this.scrollHandlers = [], this.handlers = Object.create(null), this.composing = -1, this.compositionFirstChange = null, this.compositionEndedAt = 0, this.compositionPendingKey = !1, this.compositionPendingChange = !1, this.insertingText = "", this.insertingTextAt = 0, this.mouseSelection = null, this.draggedContent = null, this.handleEvent = this.handleEvent.bind(this), this.notifiedFocused = ss.hasFocus, Cs.safari && ss.contentDOM.addEventListener("input", (() => null)), Cs.gecko && function(ss) {
          xT.has(ss) || (xT.add(ss), ss.addEventListener("copy", (() => {})), ss.addEventListener("cut", (() => {})))
        }(ss.contentDOM.ownerDocument)
      }
      handleEvent(ss) {
        (function(ss, Qs) {
          if (!Qs.bubbles) return !0;
          if (Qs.defaultPrevented) return !1;
          for (let fs, Ts = Qs.target; Ts != ss.contentDOM; Ts = Ts.parentNode)
            if (!Ts || 11 == Ts.nodeType || (fs = Of.get(Ts)) && fs.isWidget() && !fs.isHidden && fs.widget.ignoreEvent(Qs)) return !1;
          return !0
        })(this.view, ss) && !this.ignoreDuringComposition(ss) && ("keydown" == ss.type && this.keydown(ss) || (0 != this.view.updateState ? Promise.resolve().then((() => this.runHandlers(ss.type, ss))) : this.runHandlers(ss.type, ss)))
      }
      runHandlers(ss, Qs) {
        let fs = this.handlers[ss];
        if (fs) {
          for (let ss of fs.observers) ss(this.view, Qs);
          for (let ss of fs.handlers) {
            if (Qs.defaultPrevented) break;
            if (ss(this.view, Qs)) {
              Qs.preventDefault();
              break
            }
          }
        }
      }
      ensureHandlers(ss) {
        let Qs = OT(ss),
          fs = this.handlers,
          Ts = this.view.contentDOM;
        for (let ws in Qs)
          if ("scroll" != ws) {
            let ss = !Qs[ws].handlers.length,
              Ds = fs[ws];
            Ds && ss != !Ds.handlers.length && (Ts.removeEventListener(ws, this.handleEvent), Ds = null), Ds || Ts.addEventListener(ws, this.handleEvent, {
              passive: ss
            })
          } for (let ws in fs) "scroll" == ws || Qs[ws] || Ts.removeEventListener(ws, this.handleEvent);
        this.handlers = Qs
      }
      keydown(ss) {
        if (this.lastKeyCode = ss.keyCode, this.lastKeyTime = Date.now(), 9 == ss.keyCode && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)) return !0;
        if (this.tabFocusMode > 0 && 27 != ss.keyCode && yT.indexOf(ss.keyCode) < 0 && (this.tabFocusMode = -1), Cs.android && Cs.chrome && !ss.synthetic && (13 == ss.keyCode || 8 == ss.keyCode)) return this.view.observer.delayAndroidKey(ss.key, ss.keyCode), !0;
        let Qs;
        return !Cs.ios || ss.synthetic || ss.altKey || ss.metaKey || ss.shiftKey || !((Qs = AT.find((Qs => Qs.keyCode == ss.keyCode))) && !ss.ctrlKey || MT.indexOf(ss.key) > -1 && ss.ctrlKey) ? (229 != ss.keyCode && this.view.observer.forceFlush(), !1) : (this.pendingIOSKey = Qs || ss, setTimeout((() => this.flushIOSKey()), 250), !0)
      }
      flushIOSKey(ss) {
        let Qs = this.pendingIOSKey;
        return !!Qs && (!("Enter" == Qs.key && ss && ss.from < ss.to && /^\S+$/.test(ss.insert.toString())) && (this.pendingIOSKey = void 0, KQ(this.view.contentDOM, Qs.key, Qs.keyCode, Qs instanceof KeyboardEvent ? Qs : void 0)))
      }
      ignoreDuringComposition(ss) {
        return !(!/^key/.test(ss.type) || ss.synthetic) && (this.composing > 0 || !!(Cs.safari && !Cs.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100) && (this.compositionPendingKey = !1, !0))
      }
      startMouseSelection(ss) {
        this.mouseSelection && this.mouseSelection.destroy(), this.mouseSelection = ss
      }
      update(ss) {
        this.view.observer.update(ss), this.mouseSelection && this.mouseSelection.update(ss), this.draggedContent && ss.docChanged && (this.draggedContent = this.draggedContent.map(ss.changes)), ss.transactions.length && (this.lastKeyCode = this.lastSelectionTime = 0)
      }
      destroy() {
        this.mouseSelection && this.mouseSelection.destroy()
      }
    }

    function BT(ss, Qs) {
      return (fs, Ts) => {
        try {
          return Qs.call(ss, Ts, fs)
        } catch (ws) {
          WQ(fs.state, ws)
        }
      }
    }

    function OT(ss) {
      let Qs = Object.create(null);

      function fs(ss) {
        return Qs[ss] || (Qs[ss] = {
          observers: [],
          handlers: []
        })
      }
      for (let Ts of ss) {
        let ss = Ts.spec,
          Qs = ss && ss.plugin.domEventHandlers,
          ws = ss && ss.plugin.domEventObservers;
        if (Qs)
          for (let Ds in Qs) {
            let ss = Qs[Ds];
            ss && fs(Ds).handlers.push(BT(Ts.value, ss))
          }
        if (ws)
          for (let Ds in ws) {
            let ss = ws[Ds];
            ss && fs(Ds).observers.push(BT(Ts.value, ss))
          }
      }
      for (let Ts in NT) fs(Ts).handlers.push(NT[Ts]);
      for (let Ts in cT) fs(Ts).observers.push(cT[Ts]);
      return Qs
    }
    const AT = [{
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
      MT = "dthko",
      yT = [16, 17, 18, 20, 91, 92, 224, 225];

    function eT(ss) {
      return .7 * Math.max(0, ss) + 8
    }
    class nT {
      constructor(ss, Qs, fs, ws) {
        this.view = ss, this.startEvent = Qs, this.style = fs, this.mustSelect = ws, this.scrollSpeed = {
          x: 0,
          y: 0
        }, this.scrolling = -1, this.lastEvent = Qs, this.scrollParents = sQ(ss.contentDOM), this.atoms = ss.state.facet(Df).map((Qs => Qs(ss)));
        let Ds = ss.contentDOM.ownerDocument;
        Ds.addEventListener("mousemove", this.move = this.move.bind(this)), Ds.addEventListener("mouseup", this.up = this.up.bind(this)), this.extend = Qs.shiftKey, this.multiple = ss.state.facet(Ts.n.allowMultipleSelections) && function(ss, Qs) {
          let fs = ss.state.facet(JQ);
          return fs.length ? fs[0](Qs) : Cs.mac ? Qs.metaKey : Qs.ctrlKey
        }(ss, Qs), this.dragging = !(! function(ss, Qs) {
          let {
            main: fs
          } = ss.state.selection;
          if (fs.empty) return !1;
          let Ts = Vs(ss.root);
          if (!Ts || 0 == Ts.rangeCount) return !0;
          let ws = Ts.getRangeAt(0).getClientRects();
          for (let Ds = 0; Ds < ws.length; Ds++) {
            let ss = ws[Ds];
            if (ss.left <= Qs.clientX && ss.right >= Qs.clientX && ss.top <= Qs.clientY && ss.bottom >= Qs.clientY) return !0
          }
          return !1
        }(ss, Qs) || 1 != tT(Qs)) && null
      }
      start(ss) {
        !1 === this.dragging && this.select(ss)
      }
      move(ss) {
        if (0 == ss.buttons) return this.destroy();
        if (this.dragging || null == this.dragging && (Qs = this.startEvent, fs = ss, Math.max(Math.abs(Qs.clientX - fs.clientX), Math.abs(Qs.clientY - fs.clientY)) < 10)) return;
        var Qs, fs;
        this.select(this.lastEvent = ss);
        let Ts = 0,
          ws = 0,
          Ds = 0,
          Ks = 0,
          ls = this.view.win.innerWidth,
          Fs = this.view.win.innerHeight;
        this.scrollParents.x && ({
          left: Ds,
          right: ls
        } = this.scrollParents.x.getBoundingClientRect()), this.scrollParents.y && ({
          top: Ks,
          bottom: Fs
        } = this.scrollParents.y.getBoundingClientRect());
        let vs = vf(this.view);
        ss.clientX - vs.left <= Ds + 6 ? Ts = -eT(Ds - ss.clientX) : ss.clientX + vs.right >= ls - 6 && (Ts = eT(ss.clientX - ls)), ss.clientY - vs.top <= Ks + 6 ? ws = -eT(Ks - ss.clientY) : ss.clientY + vs.bottom >= Fs - 6 && (ws = eT(ss.clientY - Fs)), this.setScrollSpeed(Ts, ws)
      }
      up(ss) {
        null == this.dragging && this.select(this.lastEvent), this.dragging || ss.preventDefault(), this.destroy()
      }
      destroy() {
        this.setScrollSpeed(0, 0);
        let ss = this.view.contentDOM.ownerDocument;
        ss.removeEventListener("mousemove", this.move), ss.removeEventListener("mouseup", this.up), this.view.inputState.mouseSelection = this.view.inputState.draggedContent = null
      }
      setScrollSpeed(ss, Qs) {
        this.scrollSpeed = {
          x: ss,
          y: Qs
        }, ss || Qs ? this.scrolling < 0 && (this.scrolling = setInterval((() => this.scroll()), 50)) : this.scrolling > -1 && (clearInterval(this.scrolling), this.scrolling = -1)
      }
      scroll() {
        let {
          x: ss,
          y: Qs
        } = this.scrollSpeed;
        ss && this.scrollParents.x && (this.scrollParents.x.scrollLeft += ss, ss = 0), Qs && this.scrollParents.y && (this.scrollParents.y.scrollTop += Qs, Qs = 0), (ss || Qs) && this.view.win.scrollBy(ss, Qs), !1 === this.dragging && this.select(this.lastEvent)
      }
      select(ss) {
        let {
          view: Qs
        } = this, fs = Rf(this.atoms, this.style.get(ss, this.extend, this.multiple));
        !this.mustSelect && fs.eq(Qs.state.selection, !1 === this.dragging) || this.view.dispatch({
          selection: fs,
          userEvent: "select.pointer"
        }), this.mustSelect = !1
      }
      update(ss) {
        ss.transactions.some((ss => ss.isUserEvent("input.type"))) ? this.destroy() : this.style.update(ss) && setTimeout((() => this.select(this.lastEvent)), 20)
      }
    }
    const NT = Object.create(null),
      cT = Object.create(null),
      GT = Cs.ie && Cs.ie_version < 15 || Cs.ios && Cs.webkit_version < 604;

    function jT(ss, Qs, fs) {
      for (let Ts of ss.facet(Qs)) fs = Ts(fs, ss);
      return fs
    }

    function CT(ss, Qs) {
      Qs = jT(ss.state, mQ, Qs);
      let fs, {
          state: ws
        } = ss,
        Ds = 1,
        Ks = ws.toText(Qs),
        ls = Ks.lines == ws.selection.DM.length;
      if (null != rT && ws.selection.DM.every((ss => ss.empty)) && rT == Ks.toString()) {
        let ss = -1;
        fs = ws.changeByRange((fs => {
          let Fs = ws.doc.lineAt(fs.from);
          if (Fs.from == ss) return {
            range: fs
          };
          ss = Fs.from;
          let vs = ws.toText((ls ? Ks.line(Ds++).text : Qs) + ws.lineBreak);
          return {
            changes: {
              from: Fs.from,
              insert: vs
            },
            range: Ts.l.cursor(fs.from + vs.length)
          }
        }))
      } else fs = ls ? ws.changeByRange((ss => {
        let Qs = Ks.line(Ds++);
        return {
          changes: {
            from: ss.from,
            to: ss.to,
            insert: Qs.text
          },
          range: Ts.l.cursor(ss.from + Qs.length)
        }
      })) : ws.replaceSelection(Ks);
      ss.dispatch(fs, {
        userEvent: "input.paste",
        scrollIntoView: !0
      })
    }

    function kT(ss, Qs, fs, ws) {
      if (1 == ws) return Ts.l.cursor(Qs, fs);
      if (2 == ws) return function(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          ws = ss.charCategorizer(Qs),
          Ds = ss.doc.lineAt(Qs),
          Ks = Qs - Ds.from;
        if (0 == Ds.length) return Ts.l.cursor(Qs);
        0 == Ks ? fs = 1 : Ks == Ds.length && (fs = -1);
        let ls = Ks,
          Fs = Ks;
        fs < 0 ? ls = (0, Ts._)(Ds.text, Ks, !1) : Fs = (0, Ts._)(Ds.text, Ks);
        let vs = ws(Ds.text.slice(ls, Fs));
        for (; ls > 0;) {
          let ss = (0, Ts._)(Ds.text, ls, !1);
          if (ws(Ds.text.slice(ss, ls)) != vs) break;
          ls = ss
        }
        for (; Fs < Ds.length;) {
          let ss = (0, Ts._)(Ds.text, Fs);
          if (ws(Ds.text.slice(Fs, ss)) != vs) break;
          Fs = ss
        }
        return Ts.l.range(ls + Ds.from, Fs + Ds.from)
      }(ss.state, Qs, fs);
      {
        let ws = ss.docView.lineAt(Qs, fs),
          Ds = ss.state.doc.lineAt(ws ? ws.posAtEnd : Qs),
          Ks = ws ? ws.posAtStart : Ds.from,
          ls = ws ? ws.posAtEnd : Ds.to;
        return ls < ss.state.doc.length && ls == Ds.to && ls++, Ts.l.range(Ks, ls)
      }
    }
    cT.scroll = ss => {
      ss.inputState.lastScrollTop = ss.scrollDOM.scrollTop, ss.inputState.lastScrollLeft = ss.scrollDOM.scrollLeft
    }, cT.wheel = cT.mousewheel = ss => {
      ss.inputState.lastWheelEvent = Date.now()
    }, NT.keydown = (ss, Qs) => (ss.inputState.setSelectionOrigin("select"), 27 == Qs.keyCode && 0 != ss.inputState.tabFocusMode && (ss.inputState.tabFocusMode = Date.now() + 2e3), !1), cT.touchstart = (ss, Qs) => {
      let fs = ss.inputState,
        Ts = Qs.targetTouches[0];
      fs.lastTouchTime = Date.now(), Ts && (fs.lastTouchX = Ts.clientX, fs.lastTouchY = Ts.clientY), fs.setSelectionOrigin("select.pointer")
    }, cT.touchmove = ss => {
      ss.inputState.setSelectionOrigin("select.pointer")
    }, NT.mousedown = (ss, Qs) => {
      if (ss.observer.flush(), ss.inputState.lastTouchTime > Date.now() - 2e3) return !1;
      let fs = null;
      for (let Ts of ss.state.facet(uQ))
        if (fs = Ts(ss, Qs), fs) break;
      if (fs || 0 != Qs.button || (fs = function(ss, Qs) {
          let fs = ss.posAndSideAtCoords({
              x: Qs.clientX,
              y: Qs.clientY
            }, !1),
            ws = tT(Qs),
            Ds = ss.state.selection;
          return {
            update(ss) {
              ss.docChanged && (fs.pos = ss.changes.mapPos(fs.pos), Ds = Ds.map(ss.changes))
            },
            get(Qs, Ks, ls) {
              let Fs, vs = ss.posAndSideAtCoords({
                  x: Qs.clientX,
                  y: Qs.clientY
                }, !1),
                Us = kT(ss, vs.pos, vs.assoc, ws);
              if (fs.pos != vs.pos && !Ks) {
                let Qs = kT(ss, fs.pos, fs.assoc, ws),
                  Ds = Math.min(Qs.from, Us.from),
                  Ks = Math.max(Qs.to, Us.to);
                Us = Ds < Us.from ? Ts.l.range(Ds, Ks, Us.assoc) : Ts.l.range(Ks, Ds, Us.assoc)
              }
              return Ks ? Ds.replaceRange(Ds.main.extend(Us.from, Us.to, Us.assoc)) : ls && 1 == ws && Ds.DM.length > 1 && (Fs = function(ss, Qs) {
                for (let fs = 0; fs < ss.DM.length; fs++) {
                  let {
                    from: ws,
                    to: Ds
                  } = ss.DM[fs];
                  if (ws <= Qs && Ds >= Qs) return Ts.l.create(ss.DM.slice(0, fs).concat(ss.DM.slice(fs + 1)), ss.mainIndex == fs ? 0 : ss.mainIndex - (ss.mainIndex > fs ? 1 : 0))
                }
                return null
              }(Ds, vs.pos)) ? Fs : ls ? Ds.addRange(Us) : Ts.l.create([Us])
            }
          }
        }(ss, Qs)), fs) {
        let Ts = !ss.hasFocus;
        ss.inputState.startMouseSelection(new nT(ss, Qs, fs, Ts)), Ts && ss.observer.ignore((() => {
          wQ(ss.contentDOM);
          let Qs = ss.root.activeElement;
          Qs && !Qs.contains(ss.contentDOM) && Qs.blur()
        }));
        let ws = ss.inputState.mouseSelection;
        if (ws) return ws.start(Qs), !1 === ws.dragging
      } else ss.inputState.setSelectionOrigin("select.pointer");
      return !1
    };
    const hT = Cs.ie && Cs.ie_version <= 11;
    let ZT = null,
      LT = 0,
      dT = 0;

    function tT(ss) {
      if (!hT) return ss.detail;
      let Qs = ZT,
        fs = dT;
      return ZT = ss, dT = Date.now(), LT = !Qs || fs > Date.now() - 400 && Math.abs(Qs.clientX - ss.clientX) < 2 && Math.abs(Qs.clientY - ss.clientY) < 2 ? (LT + 1) % 3 : 1
    }

    function JT(ss, Qs, fs, Ts) {
      if (!(fs = jT(ss.state, mQ, fs))) return;
      let ws = ss.posAtCoords({
          x: Qs.clientX,
          y: Qs.clientY
        }, !1),
        {
          draggedContent: Ds
        } = ss.inputState,
        Ks = Ts && Ds && function(ss, Qs) {
          let fs = ss.state.facet(rQ);
          return fs.length ? fs[0](Qs) : Cs.mac ? !Qs.altKey : !Qs.ctrlKey
        }(ss, Qs) ? {
          from: Ds.from,
          to: Ds.to
        } : null,
        ls = {
          from: ws,
          insert: fs
        },
        Fs = ss.state.changes(Ks ? [Ks, ls] : ls);
      ss.focus(), ss.dispatch({
        changes: Fs,
        selection: {
          anchor: Fs.mapPos(ws, -1),
          head: Fs.mapPos(ws, 1)
        },
        userEvent: Ks ? "move.drop" : "input.drop"
      }), ss.inputState.draggedContent = null
    }
    NT.dragstart = (ss, Qs) => {
      let {
        selection: {
          main: fs
        }
      } = ss.state;
      if (Qs.target.draggable) {
        let ws = ss.docView.tile.nearest(Qs.target);
        if (ws && ws.isWidget()) {
          let ss = ws.posAtStart,
            Qs = ss + ws.length;
          (ss >= fs.to || Qs <= fs.from) && (fs = Ts.l.range(ss, Qs))
        }
      }
      let {
        inputState: ws
      } = ss;
      return ws.mouseSelection && (ws.mouseSelection.dragging = !0), ws.draggedContent = fs, Qs.dataTransfer && (Qs.dataTransfer.setData("Text", jT(ss.state, iQ, ss.state.sliceDoc(fs.from, fs.to))), Qs.dataTransfer.effectAllowed = "copyMove"), !1
    }, NT.dragend = ss => (ss.inputState.draggedContent = null, !1), NT.drop = (ss, Qs) => {
      if (!Qs.dataTransfer) return !1;
      if (ss.state.readOnly) return !0;
      let fs = Qs.dataTransfer.files;
      if (fs && fs.length) {
        let Ts = Array(fs.length),
          ws = 0,
          Ds = () => {
            ++ws == fs.length && JT(ss, Qs, Ts.filter((ss => null != ss)).join(ss.state.lineBreak), !1)
          };
        for (let ss = 0; ss < fs.length; ss++) {
          let Qs = new FileReader;
          Qs.onerror = Ds, Qs.onload = () => {
            /[\x00-\x08\x0e-\x1f]{2}/.test(Qs.result) || (Ts[ss] = Qs.result), Ds()
          }, Qs.readAsText(fs[ss])
        }
        return !0
      } {
        let fs = Qs.dataTransfer.getData("Text");
        if (fs) return JT(ss, Qs, fs, !0), !0
      }
      return !1
    }, NT.paste = (ss, Qs) => {
      if (ss.state.readOnly) return !0;
      ss.observer.flush();
      let fs = GT ? null : Qs.clipboardData;
      return fs ? (CT(ss, fs.getData("text/plain") || fs.getData("text/uri-list")), !0) : (function(ss) {
        let Qs = ss.dom.parentNode;
        if (!Qs) return;
        let fs = Qs.appendChild(document.createElement("textarea"));
        fs.style.cssText = "position: fixed; left: -10000px; top: 10px", fs.focus(), setTimeout((() => {
          ss.focus(), fs.remove(), CT(ss, fs.value)
        }), 50)
      }(ss), !1)
    };
    let rT = null;
    NT.copy = NT.cut = (ss, Qs) => {
      if (!zs(ss.contentDOM, ss.observer.selectionRange)) return !1;
      let {
        text: fs,
        DM: Ts,
        linewise: ws
      } = function(ss) {
        let Qs = [],
          fs = [],
          Ts = !1;
        for (let ws of ss.selection.DM) ws.empty || (Qs.push(ss.sliceDoc(ws.from, ws.to)), fs.push(ws));
        if (!Qs.length) {
          let ws = -1;
          for (let {
              from: Ts
            }
            of ss.selection.DM) {
            let Ds = ss.doc.lineAt(Ts);
            Ds.number > ws && (Qs.push(Ds.text), fs.push({
              from: Ds.from,
              to: Math.min(ss.doc.length, Ds.to + 1)
            })), ws = Ds.number
          }
          Ts = !0
        }
        return {
          text: jT(ss, iQ, Qs.join(ss.lineBreak)),
          DM: fs,
          linewise: Ts
        }
      }(ss.state);
      if (!fs && !ws) return !1;
      rT = ws ? fs : null, "cut" != Qs.type || ss.state.readOnly || ss.dispatch({
        changes: Ts,
        scrollIntoView: !0,
        userEvent: "delete.cut"
      });
      let Ds = GT ? null : Qs.clipboardData;
      return Ds ? (Ds.clearData(), Ds.setData("text/plain", fs), !0) : (function(ss, Qs) {
        let fs = ss.dom.parentNode;
        if (!fs) return;
        let Ts = fs.appendChild(document.createElement("textarea"));
        Ts.style.cssText = "position: fixed; left: -10000px; top: 10px", Ts.value = Qs, Ts.focus(), Ts.selectionEnd = Qs.length, Ts.selectionStart = 0, setTimeout((() => {
          Ts.remove(), ss.focus()
        }), 50)
      }(ss, fs), !1)
    };
    const uT = Ts.e.define();

    function IT(ss, Qs) {
      let fs = [];
      for (let Ts of ss.facet(qQ)) {
        let ws = Ts(ss, Qs);
        ws && fs.push(ws)
      }
      return fs.length ? ss.update({
        effects: fs,
        annotations: uT.of(!0)
      }) : null
    }

    function pT(ss) {
      setTimeout((() => {
        let Qs = ss.hasFocus;
        if (Qs != ss.inputState.notifiedFocused) {
          let fs = IT(ss.state, Qs);
          fs ? ss.dispatch(fs) : ss.update([])
        }
      }), 10)
    }
    cT.focus = ss => {
      ss.inputState.lastFocusTime = Date.now(), ss.scrollDOM.scrollTop || !ss.inputState.lastScrollTop && !ss.inputState.lastScrollLeft || (ss.scrollDOM.scrollTop = ss.inputState.lastScrollTop, ss.scrollDOM.scrollLeft = ss.inputState.lastScrollLeft), pT(ss)
    }, cT.blur = ss => {
      ss.observer.clearSelectionRange(), pT(ss)
    }, cT.compositionstart = cT.compositionupdate = ss => {
      ss.observer.editContext || (null == ss.inputState.compositionFirstChange && (ss.inputState.compositionFirstChange = !0), ss.inputState.composing < 0 && (ss.inputState.composing = 0))
    }, cT.compositionend = ss => {
      ss.observer.editContext || (ss.inputState.composing = -1, ss.inputState.compositionEndedAt = Date.now(), ss.inputState.compositionPendingKey = !0, ss.inputState.compositionPendingChange = ss.observer.pendingRecords().length > 0, ss.inputState.compositionFirstChange = null, Cs.chrome && Cs.android ? ss.observer.flushSoon() : ss.inputState.compositionPendingChange ? Promise.resolve().then((() => ss.observer.flush())) : setTimeout((() => {
        ss.inputState.composing < 0 && ss.docView.hasComposition && ss.update([])
      }), 50))
    }, cT.contextmenu = ss => {
      ss.inputState.lastContextMenu = Date.now()
    }, NT.beforeinput = (ss, Qs) => {
      var fs, Ts;
      if ("insertText" != Qs.inputType && "insertCompositionText" != Qs.inputType || (ss.inputState.insertingText = Qs.data, ss.inputState.insertingTextAt = Date.now()), "insertReplacementText" == Qs.inputType && ss.observer.editContext) {
        let Ts = null === (fs = Qs.dataTransfer) || void 0 === fs ? void 0 : fs.getData("text/plain"),
          ws = Qs.getTargetRanges();
        if (Ts && ws.length) {
          let Qs = ws[0],
            fs = ss.posAtDOM(Qs.startContainer, Qs.startOffset),
            Ds = ss.posAtDOM(Qs.endContainer, Qs.endOffset);
          return vT(ss, {
            from: fs,
            to: Ds,
            insert: ss.state.toText(Ts)
          }, null), !0
        }
      }
      let ws;
      if (Cs.chrome && Cs.android && (ws = AT.find((ss => ss.inputType == Qs.inputType))) && (ss.observer.delayAndroidKey(ws.key, ws.keyCode), "Backspace" == ws.key || "Delete" == ws.key)) {
        let Qs = (null === (Ts = window.visualViewport) || void 0 === Ts ? void 0 : Ts.height) || 0;
        setTimeout((() => {
          var fs;
          ((null === (fs = window.visualViewport) || void 0 === fs ? void 0 : fs.height) || 0) > Qs + 10 && ss.hasFocus && (ss.contentDOM.blur(), ss.focus())
        }), 100)
      }
      return Cs.ios && "deleteContentForward" == Qs.inputType && ss.observer.flushSoon(), Cs.safari && "insertText" == Qs.inputType && ss.inputState.composing >= 0 && setTimeout((() => cT.compositionend(ss, Qs)), 20), !1
    };
    const xT = new Set;
    const qT = ["pre-wrap", "normal", "pre-line", "break-spaces"];
    let mT = !1;

    function iT() {
      mT = !1
    }
    class VT {
      constructor(ss) {
        this.lineWrapping = ss, this.doc = Ts.I.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
      }
      heightForGap(ss, Qs) {
        let fs = this.doc.lineAt(Qs).number - this.doc.lineAt(ss).number + 1;
        return this.lineWrapping && (fs += Math.max(0, Math.ceil((Qs - ss - fs * this.lineLength * .5) / this.lineLength))), this.lineHeight * fs
      }
      heightForLine(ss) {
        if (!this.lineWrapping) return this.lineHeight;
        return (1 + Math.max(0, Math.ceil((ss - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight
      }
      setDoc(ss) {
        return this.doc = ss, this
      }
      mustRefreshForWrapping(ss) {
        return qT.indexOf(ss) > -1 != this.lineWrapping
      }
      mustRefreshForHeights(ss) {
        let Qs = !1;
        for (let fs = 0; fs < ss.length; fs++) {
          let Ts = ss[fs];
          Ts < 0 ? fs++ : this.heightSamples[Math.floor(10 * Ts)] || (Qs = !0, this.heightSamples[Math.floor(10 * Ts)] = !0)
        }
        return Qs
      }
      refresh(ss, Qs, fs, Ts, ws, Ds) {
        let Ks = qT.indexOf(ss) > -1,
          ls = Math.abs(Qs - this.lineHeight) > .3 || this.lineWrapping != Ks || Math.abs(fs - this.charWidth) > .1;
        if (this.lineWrapping = Ks, this.lineHeight = Qs, this.charWidth = fs, this.textHeight = Ts, this.lineLength = ws, ls) {
          this.heightSamples = {};
          for (let ss = 0; ss < Ds.length; ss++) {
            let Qs = Ds[ss];
            Qs < 0 ? ss++ : this.heightSamples[Math.floor(10 * Qs)] = !0
          }
        }
        return ls
      }
    }
    class ET {
      constructor(ss, Qs) {
        this.from = ss, this.heights = Qs, this.index = 0
      }
      get more() {
        return this.index < this.heights.length
      }
    }
    class zT {
      constructor(ss, Qs, fs, Ts, ws) {
        this.from = ss, this.length = Qs, this.top = fs, this.height = Ts, this._content = ws
      }
      get type() {
        return "number" == typeof this._content ? rs.Text : Array.isArray(this._content) ? this._content : this._content.type
      }
      get to() {
        return this.from + this.length
      }
      get bottom() {
        return this.top + this.height
      }
      get widget() {
        return this._content instanceof xs ? this._content.widget : null
      }
      get widgetLineBreaks() {
        return "number" == typeof this._content ? this._content : 0
      }
      join(ss) {
        let Qs = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(ss._content) ? ss._content : [ss]);
        return new zT(this.from, this.length + ss.length, this.top, this.height + ss.height, Qs)
      }
    }
    var YT = function(ss) {
      return ss[ss.ByPos = 0] = "ByPos", ss[ss.ByHeight = 1] = "ByHeight", ss[ss.ByPosNoHeight = 2] = "ByPosNoHeight", ss
    }(YT || (YT = {}));
    const gT = .001;
    class bT {
      constructor(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.length = ss, this.height = Qs, this.flags = fs
      }
      get outdated() {
        return (2 & this.flags) > 0
      }
      set outdated(ss) {
        this.flags = (ss ? 2 : 0) | -3 & this.flags
      }
      setHeight(ss) {
        this.height != ss && (Math.abs(this.height - ss) > gT && (mT = !0), this.height = ss)
      }
      replace(ss, Qs, fs) {
        return bT.of(fs)
      }
      decomposeLeft(ss, Qs) {
        Qs.push(this)
      }
      decomposeRight(ss, Qs) {
        Qs.push(this)
      }
      applyChanges(ss, Qs, fs, Ts) {
        let ws = this,
          Ds = fs.doc;
        for (let Ks = Ts.length - 1; Ks >= 0; Ks--) {
          let {
            fromA: ls,
            toA: Fs,
            fromB: vs,
            toB: Us
          } = Ts[Ks], Hs = ws.lineAt(ls, YT.ByPosNoHeight, fs.setDoc(Qs), 0, 0), as = Hs.to >= Fs ? Hs : ws.lineAt(Fs, YT.ByPosNoHeight, fs, 0, 0);
          for (Us += as.to - Fs, Fs = as.to; Ks > 0 && Hs.from <= Ts[Ks - 1].toA;) ls = Ts[Ks - 1].fromA, vs = Ts[Ks - 1].fromB, Ks--, ls < Hs.from && (Hs = ws.lineAt(ls, YT.ByPosNoHeight, fs, 0, 0));
          vs += Hs.from - ls, ls = Hs.from;
          let Bs = Qw.build(fs.setDoc(Ds), ss, vs, Us);
          ws = WT(ws, ws.replace(ls, Fs, Bs))
        }
        return ws.updateHeight(fs, 0)
      }
      static empty() {
        return new PT(0, 0, 0)
      }
      static of (ss) {
        if (1 == ss.length) return ss[0];
        let Qs = 0,
          fs = ss.length,
          Ts = 0,
          ws = 0;
        for (;;)
          if (Qs == fs)
            if (Ts > 2 * ws) {
              let ws = ss[Qs - 1];
              ws.break ? ss.splice(--Qs, 1, ws.left, null, ws.right) : ss.splice(--Qs, 1, ws.left, ws.right), fs += 1 + ws.break, Ts -= ws.size
            } else {
              if (!(ws > 2 * Ts)) break;
              {
                let Qs = ss[fs];
                Qs.break ? ss.splice(fs, 1, Qs.left, null, Qs.right) : ss.splice(fs, 1, Qs.left, Qs.right), fs += 2 + Qs.break, ws -= Qs.size
              }
            }
        else if (Ts < ws) {
          let fs = ss[Qs++];
          fs && (Ts += fs.size)
        } else {
          let Qs = ss[--fs];
          Qs && (ws += Qs.size)
        }
        let Ds = 0;
        return null == ss[Qs - 1] ? (Ds = 1, Qs--) : null == ss[Qs] && (Ds = 1, fs++), new ST(bT.of(ss.slice(0, Qs)), Ds, bT.of(ss.slice(fs)))
      }
    }

    function WT(ss, Qs) {
      return ss == Qs ? ss : (ss.constructor != Qs.constructor && (mT = !0), Qs)
    }
    bT.prototype.size = 1;
    const XT = us.replace({});
    class RT extends bT {
      constructor(ss, Qs, fs) {
        super(ss, Qs), this.deco = fs, this.spaceAbove = 0
      }
      mainBlock(ss, Qs) {
        return new zT(Qs, this.length, ss + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0)
      }
      blockAt(ss, Qs, fs, Ts) {
        return this.spaceAbove && ss < fs + this.spaceAbove ? new zT(Ts, 0, fs, this.spaceAbove, XT) : this.mainBlock(fs, Ts)
      }
      lineAt(ss, Qs, fs, Ts, ws) {
        let Ds = this.mainBlock(Ts, ws);
        return this.spaceAbove ? this.blockAt(0, fs, Ts, ws).join(Ds) : Ds
      }
      forEachLine(ss, Qs, fs, Ts, ws, Ds) {
        ss <= ws + this.length && Qs >= ws && Ds(this.lineAt(0, YT.ByPos, fs, Ts, ws))
      }
      setMeasuredHeight(ss) {
        let Qs = ss.heights[ss.index++];
        Qs < 0 ? (this.spaceAbove = -Qs, Qs = ss.heights[ss.index++]) : this.spaceAbove = 0, this.setHeight(Qs)
      }
      updateHeight(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          fs = arguments.length > 3 ? arguments[3] : void 0;
        return fs && fs.from <= Qs && fs.more && this.setMeasuredHeight(fs), this.outdated = !1, this
      }
      toString() {
        return `block(${this.length})`
      }
    }
    class PT extends RT {
      constructor(ss, Qs, fs) {
        super(ss, Qs, null), this.collapsed = 0, this.widgetHeight = 0, this.breaks = 0, this.spaceAbove = fs
      }
      mainBlock(ss, Qs) {
        return new zT(Qs, this.length, ss + this.spaceAbove, this.height - this.spaceAbove, this.breaks)
      }
      replace(ss, Qs, fs) {
        let Ts = fs[0];
        return 1 == fs.length && (Ts instanceof PT || Ts instanceof oT && 4 & Ts.flags) && Math.abs(this.length - Ts.length) < 10 ? (Ts instanceof oT ? Ts = new PT(Ts.length, this.height, this.spaceAbove) : Ts.height = this.height, this.outdated || (Ts.outdated = !1), Ts) : bT.of(fs)
      }
      updateHeight(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Ts = arguments.length > 3 ? arguments[3] : void 0;
        return Ts && Ts.from <= Qs && Ts.more ? this.setMeasuredHeight(Ts) : (fs || this.outdated) && (this.spaceAbove = 0, this.setHeight(Math.max(this.widgetHeight, ss.heightForLine(this.length - this.collapsed)) + this.breaks * ss.lineHeight)), this.outdated = !1, this
      }
      toString() {
        return `line(${this.length}${this.collapsed?-this.collapsed:""}${this.widgetHeight?":"+this.widgetHeight:""})`
      }
    }
    class oT extends bT {
      constructor(ss) {
        super(ss, 0)
      }
      heightMetrics(ss, Qs) {
        let fs, Ts = ss.doc.lineAt(Qs).number,
          ws = ss.doc.lineAt(Qs + this.length).number,
          Ds = ws - Ts + 1,
          Ks = 0;
        if (ss.lineWrapping) {
          let Qs = Math.min(this.height, ss.lineHeight * Ds);
          fs = Qs / Ds, this.length > Ds + 1 && (Ks = (this.height - Qs) / (this.length - Ds - 1))
        } else fs = this.height / Ds;
        return {
          firstLine: Ts,
          lastLine: ws,
          perLine: fs,
          perChar: Ks
        }
      }
      blockAt(ss, Qs, fs, Ts) {
        let {
          firstLine: ws,
          lastLine: Ds,
          perLine: Ks,
          perChar: ls
        } = this.heightMetrics(Qs, Ts);
        if (Qs.lineWrapping) {
          let ws = Ts + (ss < Qs.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (ss - fs) / this.height)) * this.length)),
            Ds = Qs.doc.lineAt(ws),
            Fs = Ks + Ds.length * ls,
            vs = Math.max(fs, ss - Fs / 2);
          return new zT(Ds.from, Ds.length, vs, Fs, 0)
        } {
          let Ts = Math.max(0, Math.min(Ds - ws, Math.floor((ss - fs) / Ks))),
            {
              from: ls,
              length: Fs
            } = Qs.doc.line(ws + Ts);
          return new zT(ls, Fs, fs + Ks * Ts, Ks, 0)
        }
      }
      lineAt(ss, Qs, fs, Ts, ws) {
        if (Qs == YT.ByHeight) return this.blockAt(ss, fs, Ts, ws);
        if (Qs == YT.ByPosNoHeight) {
          let {
            from: Qs,
            to: Ts
          } = fs.doc.lineAt(ss);
          return new zT(Qs, Ts - Qs, 0, 0, 0)
        }
        let {
          firstLine: Ds,
          perLine: Ks,
          perChar: ls
        } = this.heightMetrics(fs, ws), Fs = fs.doc.lineAt(ss), vs = Ks + Fs.length * ls, Us = Fs.number - Ds, Hs = Ts + Ks * Us + ls * (Fs.from - ws - Us);
        return new zT(Fs.from, Fs.length, Math.max(Ts, Math.min(Hs, Ts + this.height - vs)), vs, 0)
      }
      forEachLine(ss, Qs, fs, Ts, ws, Ds) {
        ss = Math.max(ss, ws), Qs = Math.min(Qs, ws + this.length);
        let {
          firstLine: Ks,
          perLine: ls,
          perChar: Fs
        } = this.heightMetrics(fs, ws);
        for (let vs = ss, Us = Ts; vs <= Qs;) {
          let Qs = fs.doc.lineAt(vs);
          if (vs == ss) {
            let fs = Qs.number - Ks;
            Us += ls * fs + Fs * (ss - ws - fs)
          }
          let Ts = ls + Fs * Qs.length;
          Ds(new zT(Qs.from, Qs.length, Us, Ts, 0)), Us += Ts, vs = Qs.to + 1
        }
      }
      replace(ss, Qs, fs) {
        let Ts = this.length - Qs;
        if (Ts > 0) {
          let ss = fs[fs.length - 1];
          ss instanceof oT ? fs[fs.length - 1] = new oT(ss.length + Ts) : fs.push(null, new oT(Ts - 1))
        }
        if (ss > 0) {
          let Qs = fs[0];
          Qs instanceof oT ? fs[0] = new oT(ss + Qs.length) : fs.unshift(new oT(ss - 1), null)
        }
        return bT.of(fs)
      }
      decomposeLeft(ss, Qs) {
        Qs.push(new oT(ss - 1), null)
      }
      decomposeRight(ss, Qs) {
        Qs.push(null, new oT(this.length - ss - 1))
      }
      updateHeight(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Ts = arguments.length > 3 ? arguments[3] : void 0,
          ws = Qs + this.length;
        if (Ts && Ts.from <= Qs + this.length && Ts.more) {
          let fs = [],
            Ds = Math.max(Qs, Ts.from),
            Ks = -1;
          for (Ts.from > Qs && fs.push(new oT(Ts.from - Qs - 1).updateHeight(ss, Qs)); Ds <= ws && Ts.more;) {
            let Qs = ss.doc.lineAt(Ds).length;
            fs.length && fs.push(null);
            let ws = Ts.heights[Ts.index++],
              ls = 0;
            ws < 0 && (ls = -ws, ws = Ts.heights[Ts.index++]), -1 == Ks ? Ks = ws : Math.abs(ws - Ks) >= gT && (Ks = -2);
            let Fs = new PT(Qs, ws, ls);
            Fs.outdated = !1, fs.push(Fs), Ds += Qs + 1
          }
          Ds <= ws && fs.push(null, new oT(ws - Ds).updateHeight(ss, Ds));
          let ls = bT.of(fs);
          return (Ks < 0 || Math.abs(ls.height - this.height) >= gT || Math.abs(Ks - this.heightMetrics(ss, Qs).perLine) >= gT) && (mT = !0), WT(this, ls)
        }
        return (fs || this.outdated) && (this.setHeight(ss.heightForGap(Qs, Qs + this.length)), this.outdated = !1), this
      }
      toString() {
        return `gap(${this.length})`
      }
    }
    class ST extends bT {
      constructor(ss, Qs, fs) {
        super(ss.length + Qs + fs.length, ss.height + fs.height, Qs | (ss.outdated || fs.outdated ? 2 : 0)), this.left = ss, this.right = fs, this.size = ss.size + fs.size
      }
      get break() {
        return 1 & this.flags
      }
      blockAt(ss, Qs, fs, Ts) {
        let ws = fs + this.left.height;
        return ss < ws ? this.left.blockAt(ss, Qs, fs, Ts) : this.right.blockAt(ss, Qs, ws, Ts + this.left.length + this.break)
      }
      lineAt(ss, Qs, fs, Ts, ws) {
        let Ds = Ts + this.left.height,
          Ks = ws + this.left.length + this.break,
          ls = Qs == YT.ByHeight ? ss < Ds : ss < Ks,
          Fs = ls ? this.left.lineAt(ss, Qs, fs, Ts, ws) : this.right.lineAt(ss, Qs, fs, Ds, Ks);
        if (this.break || (ls ? Fs.to < Ks : Fs.from > Ks)) return Fs;
        let vs = Qs == YT.ByPosNoHeight ? YT.ByPosNoHeight : YT.ByPos;
        return ls ? Fs.join(this.right.lineAt(Ks, vs, fs, Ds, Ks)) : this.left.lineAt(Ks, vs, fs, Ts, ws).join(Fs)
      }
      forEachLine(ss, Qs, fs, Ts, ws, Ds) {
        let Ks = Ts + this.left.height,
          ls = ws + this.left.length + this.break;
        if (this.break) ss < ls && this.left.forEachLine(ss, Qs, fs, Ts, ws, Ds), Qs >= ls && this.right.forEachLine(ss, Qs, fs, Ks, ls, Ds);
        else {
          let Fs = this.lineAt(ls, YT.ByPos, fs, Ts, ws);
          ss < Fs.from && this.left.forEachLine(ss, Fs.from - 1, fs, Ts, ws, Ds), Fs.to >= ss && Fs.from <= Qs && Ds(Fs), Qs > Fs.to && this.right.forEachLine(Fs.to + 1, Qs, fs, Ks, ls, Ds)
        }
      }
      replace(ss, Qs, fs) {
        let Ts = this.left.length + this.break;
        if (Qs < Ts) return this.balanced(this.left.replace(ss, Qs, fs), this.right);
        if (ss > this.left.length) return this.balanced(this.left, this.right.replace(ss - Ts, Qs - Ts, fs));
        let ws = [];
        ss > 0 && this.decomposeLeft(ss, ws);
        let Ds = ws.length;
        for (let Ks of fs) ws.push(Ks);
        if (ss > 0 && sw(ws, Ds - 1), Qs < this.length) {
          let ss = ws.length;
          this.decomposeRight(Qs, ws), sw(ws, ss)
        }
        return bT.of(ws)
      }
      decomposeLeft(ss, Qs) {
        let fs = this.left.length;
        if (ss <= fs) return this.left.decomposeLeft(ss, Qs);
        Qs.push(this.left), this.break && (fs++, ss >= fs && Qs.push(null)), ss > fs && this.right.decomposeLeft(ss - fs, Qs)
      }
      decomposeRight(ss, Qs) {
        let fs = this.left.length,
          Ts = fs + this.break;
        if (ss >= Ts) return this.right.decomposeRight(ss - Ts, Qs);
        ss < fs && this.left.decomposeRight(ss, Qs), this.break && ss < Ts && Qs.push(null), Qs.push(this.right)
      }
      balanced(ss, Qs) {
        return ss.size > 2 * Qs.size || Qs.size > 2 * ss.size ? bT.of(this.break ? [ss, null, Qs] : [ss, Qs]) : (this.left = WT(this.left, ss), this.right = WT(this.right, Qs), this.setHeight(ss.height + Qs.height), this.outdated = ss.outdated || Qs.outdated, this.size = ss.size + Qs.size, this.length = ss.length + this.break+Qs.length, this)
      }
      updateHeight(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Ts = arguments.length > 3 ? arguments[3] : void 0,
          {
            left: ws,
            right: Ds
          } = this,
          Ks = Qs + ws.length + this.break,
          ls = null;
        return Ts && Ts.from <= Qs + ws.length && Ts.more ? ls = ws = ws.updateHeight(ss, Qs, fs, Ts) : ws.updateHeight(ss, Qs, fs), Ts && Ts.from <= Ks + Ds.length && Ts.more ? ls = Ds = Ds.updateHeight(ss, Ks, fs, Ts) : Ds.updateHeight(ss, Ks, fs), ls ? this.balanced(ws, Ds) : (this.height = this.left.height + this.right.height, this.outdated = !1, this)
      }
      toString() {
        return this.left + (this.break ? " " : "-") + this.right
      }
    }

    function sw(ss, Qs) {
      let fs, Ts;
      null == ss[Qs] && (fs = ss[Qs - 1]) instanceof oT && (Ts = ss[Qs + 1]) instanceof oT && ss.splice(Qs - 1, 3, new oT(fs.length + 1 + Ts.length))
    }
    class Qw {
      constructor(ss, Qs) {
        this.pos = ss, this.oracle = Qs, this.nodes = [], this.lineStart = -1, this.lineEnd = -1, this.covering = null, this.writtenTo = ss
      }
      get isCovered() {
        return this.covering && this.nodes[this.nodes.length - 1] == this.covering
      }
      span(ss, Qs) {
        if (this.lineStart > -1) {
          let ss = Math.min(Qs, this.lineEnd),
            fs = this.nodes[this.nodes.length - 1];
          fs instanceof PT ? fs.length += ss - this.pos : (ss > this.pos || !this.isCovered) && this.nodes.push(new PT(ss - this.pos, -1, 0)), this.writtenTo = ss, Qs > ss && (this.nodes.push(null), this.writtenTo++, this.lineStart = -1)
        }
        this.pos = Qs
      }
      point(ss, Qs, fs) {
        if (ss < Qs || fs.heightRelevant) {
          let Ts = fs.widget ? fs.widget.estimatedHeight : 0,
            ws = fs.widget ? fs.widget.lineBreaks : 0;
          Ts < 0 && (Ts = this.oracle.lineHeight);
          let Ds = Qs - ss;
          fs.block ? this.aTs(new RT(Ds, Ts, fs)) : (Ds || ws || Ts >= 5) && this.addLineDeco(Ts, ws, Ds)
        } else Qs > ss && this.span(ss, Qs);
        this.lineEnd > -1 && this.lineEnd < this.pos && (this.lineEnd = this.oracle.doc.lineAt(this.pos).to)
      }
      enterLine() {
        if (this.lineStart > -1) return;
        let {
          from: ss,
          to: Qs
        } = this.oracle.doc.lineAt(this.pos);
        this.lineStart = ss, this.lineEnd = Qs, this.writtenTo < ss && ((this.writtenTo < ss - 1 || null == this.nodes[this.nodes.length - 1]) && this.nodes.push(this.blankContent(this.writtenTo, ss - 1)), this.nodes.push(null)), this.pos > ss && this.nodes.push(new PT(this.pos - ss, -1, 0)), this.writtenTo = this.pos
      }
      blankContent(ss, Qs) {
        let fs = new oT(Qs - ss);
        return this.oracle.doc.lineAt(ss).to == Qs && (fs.flags |= 4), fs
      }
      ensureLine() {
        this.enterLine();
        let ss = this.nodes.length ? this.nodes[this.nodes.length - 1] : null;
        if (ss instanceof PT) return ss;
        let Qs = new PT(0, -1, 0);
        return this.nodes.push(Qs), Qs
      }
      aTs(ss) {
        this.enterLine();
        let Qs = ss.deco;
        Qs && Qs.startSide > 0 && !this.isCovered && this.ensureLine(), this.nodes.push(ss), this.writtenTo = this.pos = this.pos + ss.length, Qs && Qs.endSide > 0 && (this.covering = ss)
      }
      addLineDeco(ss, Qs, fs) {
        let Ts = this.ensureLine();
        Ts.length += fs, Ts.collapsed += fs, Ts.widgetHeight = Math.max(Ts.widgetHeight, ss), Ts.breaks += Qs, this.writtenTo = this.pos = this.pos + fs
      }
      finish(ss) {
        let Qs = 0 == this.nodes.length ? null : this.nodes[this.nodes.length - 1];
        !(this.lineStart > -1) || Qs instanceof PT || this.isCovered ? (this.writtenTo < this.pos || null == Qs) && this.nodes.push(this.blankContent(this.writtenTo, this.pos)) : this.nodes.push(new PT(0, -1, 0));
        let fs = ss;
        for (let Ts of this.nodes) Ts instanceof PT && Ts.updateHeight(this.oracle, fs), fs += Ts ? Ts.length : 1;
        return this.nodes
      }
      static build(ss, Qs, fs, ws) {
        let Ds = new Qw(fs, ss);
        return Ts.A.spans(Qs, fs, ws, Ds, 0), Ds.finish(fs)
      }
    }
    class fw {
      constructor() {
        this.changes = []
      }
      compareRange() {}
      comparePoint(ss, Qs, fs, Ts) {
        (ss < Qs || fs && fs.heightRelevant || Ts && Ts.heightRelevant) && ms(ss, Qs, this.changes, 5)
      }
    }

    function Tw(ss, Qs) {
      let fs = ss.getBoundingClientRect(),
        Ts = ss.ownerDocument,
        ws = Ts.defaultView || window,
        Ds = Math.max(0, fs.left),
        Ks = Math.min(ws.innerWidth, fs.right),
        ls = Math.max(0, fs.top),
        Fs = Math.min(ws.innerHeight, fs.bottom);
      for (let vs = ss.parentNode; vs && vs != Ts.body;)
        if (1 == vs.nodeType) {
          let Qs = vs,
            fs = window.getComputedStyle(Qs);
          if ((Qs.scrollHeight > Qs.clientHeight || Qs.scrollWidth > Qs.clientWidth) && "visible" != fs.overflow) {
            let fs = Qs.getBoundingClientRect();
            Ds = Math.max(Ds, fs.left), Ks = Math.min(Ks, fs.right), ls = Math.max(ls, fs.top), Fs = Math.min(vs == ss.parentNode ? ws.innerHeight : Fs, fs.bottom)
          }
          vs = "absolute" == fs.position || "fixed" == fs.position ? Qs.offsetParent : Qs.parentNode
        } else {
          if (11 != vs.nodeType) break;
          vs = vs.host
        } return {
        left: Ds - fs.left,
        right: Math.max(Ds, Ks) - fs.left,
        top: ls - (fs.top + Qs),
        bottom: Math.max(ls, Fs) - (fs.top + Qs)
      }
    }

    function ww(ss, Qs) {
      let fs = ss.getBoundingClientRect();
      return {
        left: 0,
        right: fs.right - fs.left,
        top: Qs,
        bottom: fs.bottom - (fs.top + Qs)
      }
    }
    class Dw {
      constructor(ss, Qs, fs, Ts) {
        this.from = ss, this.to = Qs, this.size = fs, this.displaySize = Ts
      }
      static same(ss, Qs) {
        if (ss.length != Qs.length) return !1;
        for (let fs = 0; fs < ss.length; fs++) {
          let Ts = ss[fs],
            ws = Qs[fs];
          if (Ts.from != ws.from || Ts.to != ws.to || Ts.size != ws.size) return !1
        }
        return !0
      }
      draw(ss, Qs) {
        return us.replace({
          widget: new Kw(this.displaySize * (Qs ? ss.scaleY : ss.scaleX), Qs)
        }).range(this.from, this.to)
      }
    }
    class Kw extends ts {
      constructor(ss, Qs) {
        super(), this.size = ss, this.vertical = Qs
      }
      eq(ss) {
        return ss.size == this.size && ss.vertical == this.vertical
      }
      toDOM() {
        let ss = document.createElement("div");
        return this.vertical ? ss.style.height = this.size + "px" : (ss.style.width = this.size + "px", ss.style.height = "2px", ss.style.display = "inline-block"), ss
      }
      get estimatedHeight() {
        return this.vertical ? this.size : -1
      }
    }
    class lw {
      constructor(ss, Qs) {
        this.view = ss, this.state = Qs, this.pixelViewport = {
          left: 0,
          right: window.innerWidth,
          top: 0,
          bottom: 0
        }, this.inView = !0, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scaleX = 1, this.scaleY = 1, this.scrollOffset = 0, this.scrolledToBottom = !1, this.scrollAnchorPos = 0, this.scrollAnchorHeight = -1, this.scaler = Hw, this.scrollTarget = null, this.printing = !1, this.mustMeasureContent = !0, this.defaultTextDirection = HQ.LTR, this.mQs = [], this.mustEnforceCursorAssoc = !1;
        let fs = Qs.facet(Qf).some((ss => "function" != typeof ss && "cm-lineWrapping" == ss.class));
        this.heightOracle = new VT(fs), this.stateDeco = aw(Qs), this.heightMap = bT.empty().applyChanges(this.stateDeco, Ts.I.empty, this.heightOracle.setDoc(Qs.doc), [new Hf(0, 0, 0, Qs.doc.length)]);
        for (let Ts = 0; Ts < 2 && (this.viewport = this.getViewport(0, null), this.updateForViewport()); Ts++);
        this.updateViewportLines(), this.lineGaps = this.ensureLineGaps([]), this.lineGapDeco = us.set(this.lineGaps.map((ss => ss.draw(this, !1)))), this.scrollParent = ss.scrollDOM, this.computeVisibleRanges()
      }
      updateForViewport() {
        let ss = [this.viewport],
          {
            main: Qs
          } = this.state.selection;
        for (let fs = 0; fs <= 1; fs++) {
          let Ts = fs ? Qs.head : Qs.anchor;
          if (!ss.some((ss => {
              let {
                from: Qs,
                to: fs
              } = ss;
              return Ts >= Qs && Ts <= fs
            }))) {
            let {
              from: Qs,
              to: fs
            } = this.lineBlockAt(Ts);
            ss.push(new Fw(Qs, fs))
          }
        }
        return this.viewports = ss.sort(((ss, Qs) => ss.from - Qs.from)), this.updateScaler()
      }
      updateScaler() {
        let ss = this.scaler;
        return this.scaler = this.heightMap.height <= 7e6 ? Hw : new Bw(this.heightOracle, this.heightMap, this.viewports), ss.eq(this.scaler) ? 0 : 2
      }
      updateViewportLines() {
        this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (ss => {
          this.viewportLines.push(Ow(ss, this.scaler))
        }))
      }
      update(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.state = ss.state;
        let fs = this.stateDeco;
        this.stateDeco = aw(this.state);
        let ws = ss.changedRanges,
          Ds = Hf.extendWithRanges(ws, function(ss, Qs, fs) {
            let ws = new fw;
            return Ts.A.compare(ss, Qs, fs, ws, 0), ws.changes
          }(fs, this.stateDeco, ss ? ss.changes : Ts.ChangeSet.empty(this.state.doc.length))),
          Ks = this.heightMap.height,
          ls = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollOffset);
        iT(), this.heightMap = this.heightMap.applyChanges(this.stateDeco, ss.startState.doc, this.heightOracle.setDoc(this.state.doc), Ds), (this.heightMap.height != Ks || mT) && (ss.flags |= 2), ls ? (this.scrollAnchorPos = ss.changes.mapPos(ls.from, -1), this.scrollAnchorHeight = ls.top) : (this.scrollAnchorPos = -1, this.scrollAnchorHeight = Ks);
        let Fs = Ds.length ? this.mapViewport(this.viewport, ss.changes) : this.viewport;
        (Qs && (Qs.range.head < Fs.from || Qs.range.head > Fs.to) || !this.viewportIsAppropriate(Fs)) && (Fs = this.getViewport(0, Qs));
        let vs = Fs.from != this.viewport.from || Fs.to != this.viewport.to;
        this.viewport = Fs, ss.flags |= this.updateForViewport(), (vs || !ss.changes.empty || 2 & ss.flags) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps, ss.changes))), ss.flags |= this.computeVisibleRanges(ss.changes), Qs && (this.scrollTarget = Qs), !this.mustEnforceCursorAssoc && (ss.selectionSet || ss.focusChanged) && ss.view.lineWrapping && ss.state.selection.main.empty && ss.state.selection.main.assoc && !ss.state.facet(EQ) && (this.mustEnforceCursorAssoc = !0)
      }
      measure() {
        let {
          view: ss
        } = this, Qs = ss.contentDOM, fs = window.getComputedStyle(Qs), ws = this.heightOracle, Ds = fs.whiteSpace;
        this.defaultTextDirection = "rtl" == fs.direction ? HQ.RTL : HQ.LTR;
        let Ks = this.heightOracle.mustRefreshForWrapping(Ds) || "refresh" === this.mustMeasureContent,
          ls = Qs.getBoundingClientRect(),
          Fs = Ks || this.mustMeasureContent || this.contentDOMHeight != ls.height;
        this.contentDOMHeight = ls.height, this.mustMeasureContent = !1;
        let vs = 0,
          Us = 0;
        if (ls.width && ls.height) {
          let {
            scaleX: ss,
            scaleY: fs
          } = Ss(Qs, ls);
          (ss > .005 && Math.abs(this.scaleX - ss) > .005 || fs > .005 && Math.abs(this.scaleY - fs) > .005) && (this.scaleX = ss, this.scaleY = fs, vs |= 16, Ks = Fs = !0)
        }
        let Hs = (parseInt(fs.paddingTop) || 0) * this.scaleY,
          as = (parseInt(fs.paddingBottom) || 0) * this.scaleY;
        this.paddingTop == Hs && this.paddingBottom == as || (this.paddingTop = Hs, this.paddingBottom = as, vs |= 18), this.editorWidth != ss.scrollDOM.clientWidth && (ws.lineWrapping && (Fs = !0), this.editorWidth = ss.scrollDOM.clientWidth, vs |= 16);
        let Bs = sQ(this.view.contentDOM, !1).y;
        Bs != this.scrollParent && (this.scrollParent = Bs, this.scrollAnchorHeight = -1, this.scrollOffset = 0);
        let Os = this.getScrollOffset();
        this.scrollOffset != Os && (this.scrollAnchorHeight = -1, this.scrollOffset = Os), this.scrolledToBottom = lQ(this.scrollParent || ss.win);
        let As = (this.printing ? ww : Tw)(Qs, this.paddingTop),
          Ms = As.top - this.pixelViewport.top,
          ys = As.bottom - this.pixelViewport.bottom;
        this.pixelViewport = As;
        let es = this.pixelViewport.bottom > this.pixelViewport.top && this.pixelViewport.right > this.pixelViewport.left;
        if (es != this.inView && (this.inView = es, es && (Fs = !0)), !this.inView && !this.scrollTarget && ! function(ss) {
            let Qs = ss.getBoundingClientRect(),
              fs = ss.ownerDocument.defaultView || window;
            return Qs.left < fs.innerWidth && Qs.right > 0 && Qs.top < fs.innerHeight && Qs.bottom > 0
          }(ss.dom)) return 0;
        let ns = ls.width;
        if (this.contentDOMWidth == ns && this.editorHeight == ss.scrollDOM.clientHeight || (this.contentDOMWidth = ls.width, this.editorHeight = ss.scrollDOM.clientHeight, vs |= 16), Fs) {
          let Qs = ss.docView.measureVisibleLineHeights(this.viewport);
          if (ws.mustRefreshForHeights(Qs) && (Ks = !0), Ks || ws.lineWrapping && Math.abs(ns - this.contentDOMWidth) > ws.charWidth) {
            let {
              lineHeight: fs,
              charWidth: Ts,
              textHeight: ls
            } = ss.docView.measureTextSize();
            Ks = fs > 0 && ws.refresh(Ds, fs, Ts, ls, Math.max(5, ns / Ts), Qs), Ks && (ss.docView.minWidth = 0, vs |= 16)
          }
          Ms > 0 && ys > 0 ? Us = Math.max(Ms, ys) : Ms < 0 && ys < 0 && (Us = Math.min(Ms, ys)), iT();
          for (let fs of this.viewports) {
            let Ds = fs.from == this.viewport.from ? Qs : ss.docView.measureVisibleLineHeights(fs);
            this.heightMap = (Ks ? bT.empty().applyChanges(this.stateDeco, Ts.I.empty, this.heightOracle, [new Hf(0, 0, 0, ss.state.doc.length)]) : this.heightMap).updateHeight(ws, 0, Ks, new ET(fs.from, Ds))
          }
          mT && (vs |= 2)
        }
        let Ns = !this.viewportIsAppropriate(this.viewport, Us) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
        return Ns && (2 & vs && (vs |= this.updateScaler()), this.viewport = this.getViewport(Us, this.scrollTarget), vs |= this.updateForViewport()), (2 & vs || Ns) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(Ks ? [] : this.lineGaps, ss)), vs |= this.computeVisibleRanges(), this.mustEnforceCursorAssoc && (this.mustEnforceCursorAssoc = !1, ss.docView.enforceCursorAssoc()), vs
      }
      get visibleTop() {
        return this.scaler.fromDOM(this.pixelViewport.top)
      }
      get visibleBottom() {
        return this.scaler.fromDOM(this.pixelViewport.bottom)
      }
      getViewport(ss, Qs) {
        let fs = .5 - Math.max(-.5, Math.min(.5, ss / 1e3 / 2)),
          Ts = this.heightMap,
          ws = this.heightOracle,
          {
            visibleTop: Ds,
            visibleBottom: Ks
          } = this,
          ls = new Fw(Ts.lineAt(Ds - 1e3 * fs, YT.ByHeight, ws, 0, 0).from, Ts.lineAt(Ks + 1e3 * (1 - fs), YT.ByHeight, ws, 0, 0).to);
        if (Qs) {
          let {
            head: ss
          } = Qs.range;
          if (ss < ls.from || ss > ls.to) {
            let fs, Ds = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top),
              Ks = Ts.lineAt(ss, YT.ByPos, ws, 0, 0);
            fs = "center" == Qs.y ? (Ks.top + Ks.bottom) / 2 - Ds / 2 : "start" == Qs.y || "nearest" == Qs.y && ss < ls.from ? Ks.top : Ks.bottom - Ds, ls = new Fw(Ts.lineAt(fs - 500, YT.ByHeight, ws, 0, 0).from, Ts.lineAt(fs + Ds + 500, YT.ByHeight, ws, 0, 0).to)
          }
        }
        return ls
      }
      mapViewport(ss, Qs) {
        let fs = Qs.mapPos(ss.from, -1),
          Ts = Qs.mapPos(ss.to, 1);
        return new Fw(this.heightMap.lineAt(fs, YT.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(Ts, YT.ByPos, this.heightOracle, 0, 0).to)
      }
      viewportIsAppropriate(ss) {
        let {
          from: Qs,
          to: fs
        } = ss, Ts = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!this.inView) return !0;
        let {
          top: ws
        } = this.heightMap.lineAt(Qs, YT.ByPos, this.heightOracle, 0, 0), {
          bottom: Ds
        } = this.heightMap.lineAt(fs, YT.ByPos, this.heightOracle, 0, 0), {
          visibleTop: Ks,
          visibleBottom: ls
        } = this;
        return (0 == Qs || ws <= Ks - Math.max(10, Math.min(-Ts, 250))) && (fs == this.state.doc.length || Ds >= ls + Math.max(10, Math.min(Ts, 250))) && ws > Ks - 2e3 && Ds < ls + 2e3
      }
      mapLineGaps(ss, Qs) {
        if (!ss.length || Qs.empty) return ss;
        let fs = [];
        for (let Ts of ss) Qs.touchesRange(Ts.from, Ts.to) || fs.push(new Dw(Qs.mapPos(Ts.from), Qs.mapPos(Ts.to), Ts.size, Ts.displaySize));
        return fs
      }
      ensureLineGaps(ss, Qs) {
        let fs = this.heightOracle.lineWrapping,
          ws = fs ? 1e4 : 2e3,
          Ds = ws >> 1,
          Ks = ws << 1;
        if (this.defaultTextDirection != HQ.LTR && !fs) return [];
        let ls = [],
          Fs = (ws, Ks, vs, Us) => {
            if (Ks - ws < Ds) return;
            let Hs = this.state.selection.main,
              as = [Hs.from];
            Hs.empty || as.push(Hs.to);
            for (let ss of as)
              if (ss > ws && ss < Ks) return Fs(ws, ss - 10, vs, Us), void Fs(ss + 10, Ks, vs, Us);
            let Bs = function(ss, Qs) {
              for (let fs of ss)
                if (Qs(fs)) return fs;
              return
            }(ss, (ss => ss.from >= vs.from && ss.to <= vs.to && Math.abs(ss.from - ws) < Ds && Math.abs(ss.to - Ks) < Ds && !as.some((Qs => ss.from < Qs && ss.to > Qs))));
            if (!Bs) {
              if (Ks < vs.to && Qs && fs && Qs.mQs.some((ss => ss.from <= Ks && ss.to >= Ks))) {
                let ss = Qs.moveToLineBoundary(Ts.l.cursor(Ks), !1, !0).head;
                ss > ws && (Ks = ss)
              }
              let ss = this.gapSize(vs, ws, Ks, Us);
              Bs = new Dw(ws, Ks, ss, fs || ss < 2e6 ? ss : 2e6)
            }
            ls.push(Bs)
          },
          vs = Qs => {
            if (Qs.length < Ks || Qs.type != rs.Text) return;
            let Ds = function(ss, Qs, fs) {
              let ws = [],
                Ds = ss,
                Ks = 0;
              Ts.A.spans(fs, ss, Qs, {
                span() {},
                point(ss, Qs) {
                  ss > Ds && (ws.push({
                    from: Ds,
                    to: ss
                  }), Ks += ss - Ds), Ds = Qs
                }
              }, 20), Ds < Qs && (ws.push({
                from: Ds,
                to: Qs
              }), Ks += Qs - Ds);
              return {
                total: Ks,
                DM: ws
              }
            }(Qs.from, Qs.to, this.stateDeco);
            if (Ds.total < Ks) return;
            let ls, vs, Us = this.scrollTarget ? this.scrollTarget.range.head : null;
            if (fs) {
              let ss, fs, Ts = ws / this.heightOracle.lineLength * this.heightOracle.lineHeight;
              if (null != Us) {
                let ws = Uw(Ds, Us),
                  Ks = ((this.visibleBottom - this.visibleTop) / 2 + Ts) / Qs.height;
                ss = ws - Ks, fs = ws + Ks
              } else ss = (this.visibleTop - Qs.top - Ts) / Qs.height, fs = (this.visibleBottom - Qs.top + Ts) / Qs.height;
              ls = vw(Ds, ss), vs = vw(Ds, fs)
            } else {
              let fs = Ds.total * this.heightOracle.charWidth,
                Ts = ws * this.heightOracle.charWidth,
                Ks = 0;
              if (fs > 2e6)
                for (let ws of ss) ws.from >= Qs.from && ws.from < Qs.to && ws.size != ws.displaySize && ws.from * this.heightOracle.charWidth + Ks < this.pixelViewport.left && (Ks = ws.size - ws.displaySize);
              let Fs, Hs, as = this.pixelViewport.left + Ks,
                Bs = this.pixelViewport.right + Ks;
              if (null != Us) {
                let ss = Uw(Ds, Us),
                  Qs = ((Bs - as) / 2 + Ts) / fs;
                Fs = ss - Qs, Hs = ss + Qs
              } else Fs = (as - Ts) / fs, Hs = (Bs + Ts) / fs;
              ls = vw(Ds, Fs), vs = vw(Ds, Hs)
            }
            ls > Qs.from && Fs(Qs.from, ls, Qs, Ds), vs < Qs.to && Fs(vs, Qs.to, Qs, Ds)
          };
        for (let Ts of this.viewportLines) Array.isArray(Ts.type) ? Ts.type.forEach(vs) : vs(Ts);
        return ls
      }
      gapSize(ss, Qs, fs, Ts) {
        let ws = Uw(Ts, fs) - Uw(Ts, Qs);
        return this.heightOracle.lineWrapping ? ss.height * ws : Ts.total * this.heightOracle.charWidth * ws
      }
      updateLineGaps(ss) {
        Dw.same(ss, this.lineGaps) || (this.lineGaps = ss, this.lineGapDeco = us.set(ss.map((ss => ss.draw(this, this.heightOracle.lineWrapping)))))
      }
      computeVisibleRanges(ss) {
        let Qs = this.stateDeco;
        this.lineGaps.length && (Qs = Qs.concat(this.lineGapDeco));
        let fs = [];
        Ts.A.spans(Qs, this.viewport.from, this.viewport.to, {
          span(ss, Qs) {
            fs.push({
              from: ss,
              to: Qs
            })
          },
          point() {}
        }, 20);
        let ws = 0;
        if (fs.length != this.mQs.length) ws = 12;
        else
          for (let Ts = 0; Ts < fs.length && !(8 & ws); Ts++) {
            let Qs = this.mQs[Ts],
              Ds = fs[Ts];
            Qs.from == Ds.from && Qs.to == Ds.to || (ws |= 4, ss && ss.mapPos(Qs.from, -1) == Ds.from && ss.mapPos(Qs.to, 1) == Ds.to || (ws |= 8))
          }
        return this.mQs = fs, ws
      }
      lineBlockAt(ss) {
        return ss >= this.viewport.from && ss <= this.viewport.to && this.viewportLines.find((Qs => Qs.from <= ss && Qs.to >= ss)) || Ow(this.heightMap.lineAt(ss, YT.ByPos, this.heightOracle, 0, 0), this.scaler)
      }
      lineBlockAtHeight(ss) {
        return ss >= this.viewportLines[0].top && ss <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((Qs => Qs.top <= ss && Qs.bottom >= ss)) || Ow(this.heightMap.lineAt(this.scaler.fromDOM(ss), YT.ByHeight, this.heightOracle, 0, 0), this.scaler)
      }
      getScrollOffset() {
        return (this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top) * this.scaleY
      }
      scrollAnchorAt(ss) {
        let Qs = this.lineBlockAtHeight(ss + 8);
        return Qs.from >= this.viewport.from || this.viewportLines[0].top - ss > 200 ? Qs : this.viewportLines[0]
      }
      elementAtHeight(ss) {
        return Ow(this.heightMap.blockAt(this.scaler.fromDOM(ss), this.heightOracle, 0, 0), this.scaler)
      }
      get docHeight() {
        return this.scaler.toDOM(this.heightMap.height)
      }
      get contentHeight() {
        return this.docHeight + this.paddingTop + this.paddingBottom
      }
    }
    class Fw {
      constructor(ss, Qs) {
        this.from = ss, this.to = Qs
      }
    }

    function vw(ss, Qs) {
      let {
        total: fs,
        DM: Ts
      } = ss;
      if (Qs <= 0) return Ts[0].from;
      if (Qs >= 1) return Ts[Ts.length - 1].to;
      let ws = Math.floor(fs * Qs);
      for (let Ds = 0;; Ds++) {
        let {
          from: ss,
          to: Qs
        } = Ts[Ds], fs = Qs - ss;
        if (ws <= fs) return ss + ws;
        ws -= fs
      }
    }

    function Uw(ss, Qs) {
      let fs = 0;
      for (let {
          from: Ts,
          to: ws
        }
        of ss.DM) {
        if (Qs <= ws) {
          fs += Qs - Ts;
          break
        }
        fs += ws - Ts
      }
      return fs / ss.total
    }
    const Hw = {
      toDOM: ss => ss,
      fromDOM: ss => ss,
      scale: 1,
      eq(ss) {
        return ss == this
      }
    };

    function aw(ss) {
      let Qs = ss.facet(ff).filter((ss => "function" != typeof ss)),
        fs = ss.facet(wf).filter((ss => "function" != typeof ss));
      return fs.length && Qs.push(Ts.A.join(fs)), Qs
    }
    class Bw {
      constructor(ss, Qs, fs) {
        let Ts = 0,
          ws = 0,
          Ds = 0;
        this.viewports = fs.map((fs => {
          let {
            from: ws,
            to: Ds
          } = fs, Ks = Qs.lineAt(ws, YT.ByPos, ss, 0, 0).top, ls = Qs.lineAt(Ds, YT.ByPos, ss, 0, 0).bottom;
          return Ts += ls - Ks, {
            from: ws,
            to: Ds,
            top: Ks,
            bottom: ls,
            domTop: 0,
            domBottom: 0
          }
        })), this.scale = (7e6 - Ts) / (Qs.height - Ts);
        for (let Ks of this.viewports) Ks.domTop = Ds + (Ks.top - ws) * this.scale, Ds = Ks.domBottom = Ks.domTop + (Ks.bottom - Ks.top), ws = Ks.bottom
      }
      toDOM(ss) {
        for (let Qs = 0, fs = 0, Ts = 0;; Qs++) {
          let ws = Qs < this.viewports.length ? this.viewports[Qs] : null;
          if (!ws || ss < ws.top) return Ts + (ss - fs) * this.scale;
          if (ss <= ws.bottom) return ws.domTop + (ss - ws.top);
          fs = ws.bottom, Ts = ws.domBottom
        }
      }
      fromDOM(ss) {
        for (let Qs = 0, fs = 0, Ts = 0;; Qs++) {
          let ws = Qs < this.viewports.length ? this.viewports[Qs] : null;
          if (!ws || ss < ws.domTop) return fs + (ss - Ts) / this.scale;
          if (ss <= ws.domBottom) return ws.top + (ss - ws.domTop);
          fs = ws.bottom, Ts = ws.domBottom
        }
      }
      eq(ss) {
        return ss instanceof Bw && (this.scale == ss.scale && this.viewports.length == ss.viewports.length && this.viewports.every(((Qs, fs) => Qs.from == ss.viewports[fs].from && Qs.to == ss.viewports[fs].to)))
      }
    }

    function Ow(ss, Qs) {
      if (1 == Qs.scale) return ss;
      let fs = Qs.toDOM(ss.top),
        Ts = Qs.toDOM(ss.bottom);
      return new zT(ss.from, ss.length, fs, Ts - fs, Array.isArray(ss._content) ? ss._content.map((ss => Ow(ss, Qs))) : ss._content)
    }
    const Aw = Ts.p.define({
        combine: ss => ss.join(" ")
      }),
      Mw = Ts.p.define({
        combine: ss => ss.indexOf(!0) > -1
      }),
      yw = ws.e.newName(),
      ew = ws.e.newName(),
      nw = ws.e.newName(),
      Nw = {
        "&light": "." + ew,
        "&dark": "." + nw
      };

    function Gw(ss, Qs, fs) {
      return new ws.e(Qs, {
        finish: Qs => /&/.test(Qs) ? Qs.replace(/&\w*/, (Qs => {
          if ("&" == Qs) return ss;
          if (!fs || !fs[Qs]) throw new RangeError(`Unsupported selector: ${Qs}`);
          return fs[Qs]
        })) : ss + " " + Qs
      })
    }
    const jw = Gw("." + yw, {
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
      }, Nw),
      Cw = {
        childList: !0,
        characterData: !0,
        subtree: !0,
        attributes: !0,
        characterDataOldValue: !0
      },
      kw = Cs.ie && Cs.ie_version <= 11;
    class hw {
      constructor(ss) {
        this.view = ss, this.active = !1, this.editContext = null, this.selectionRange = new QQ, this.selectionChanged = !1, this.delayedFlush = -1, this.resizeTimeout = -1, this.queue = [], this.delayedAndroidKey = null, this.flushingAndroidKey = -1, this.lastChange = 0, this.scrollTargets = [], this.intersection = null, this.resizeScroll = null, this.intersecting = !1, this.gapIntersection = null, this.gaps = [], this.printQuery = null, this.parentCheck = -1, this.dom = ss.contentDOM, this.observer = new MutationObserver((Qs => {
          for (let ss of Qs) this.queue.push(ss);
          (Cs.ie && Cs.ie_version <= 11 || Cs.ios && ss.composing) && Qs.some((ss => "childList" == ss.type && ss.removedNodes.length || "characterData" == ss.type && ss.oldValue.length > ss.target.nodeValue.length)) ? this.flushSoon() : this.flush()
        })), !window.EditContext || !Cs.android || !1 === ss.constructor.EDIT_CONTEXT || Cs.chrome && Cs.chrome_version < 126 || (this.editContext = new dw(ss), ss.state.facet(XQ) && (ss.contentDOM.editContext = this.editContext.editContext)), kw && (this.onCharData = ss => {
          this.queue.push({
            target: ss.target,
            type: "characterData",
            oldValue: ss.prevValue
          }), this.flushSoon()
        }), this.onSelectionChange = this.onSelectionChange.bind(this), this.hN = this.hN.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), window.matchMedia && (this.printQuery = window.matchMedia("print")), "function" == typeof ResizeObserver && (this.resizeScroll = new ResizeObserver((() => {
          var ss;
          (null === (ss = this.view.docView) || void 0 === ss ? void 0 : ss.lastUpdate) < Date.now() - 75 && this.hN()
        })), this.resizeScroll.observe(ss.scrollDOM)), this.addWindowListeners(this.win = ss.win), this.start(), "function" == typeof IntersectionObserver && (this.intersection = new IntersectionObserver((ss => {
          this.parentCheck < 0 && (this.parentCheck = setTimeout(this.listenForScroll.bind(this), 1e3)), ss.length > 0 && ss[ss.length - 1].intersectionRatio > 0 != this.intersecting && (this.intersecting = !this.intersecting, this.intersecting != this.view.inView && this.onScrollChanged(document.createEvent("Event")))
        }), {
          threshold: [0, .001]
        }), this.intersection.observe(this.dom), this.gapIntersection = new IntersectionObserver((ss => {
          ss.length > 0 && ss[ss.length - 1].intersectionRatio > 0 && this.onScrollChanged(document.createEvent("Event"))
        }), {})), this.listenForScroll(), this.readSelectionRange()
      }
      onScrollChanged(ss) {
        this.view.inputState.runHandlers("scroll", ss), this.intersecting && this.view.measure()
      }
      onScroll(ss) {
        this.intersecting && this.flush(!1), this.editContext && this.view.requestMeasure(this.editContext.measureReq), this.onScrollChanged(ss)
      }
      hN() {
        this.resizeTimeout < 0 && (this.resizeTimeout = setTimeout((() => {
          this.resizeTimeout = -1, this.view.requestMeasure()
        }), 50))
      }
      onPrint(ss) {
        ("change" != ss.type && ss.type || ss.matches) && (this.view.viewState.printing = !0, this.view.measure(), setTimeout((() => {
          this.view.viewState.printing = !1, this.view.requestMeasure()
        }), 500))
      }
      updateGaps(ss) {
        if (this.gapIntersection && (ss.length != this.gaps.length || this.gaps.some(((Qs, fs) => Qs != ss[fs])))) {
          this.gapIntersection.disconnect();
          for (let Qs of ss) this.gapIntersection.observe(Qs);
          this.gaps = ss
        }
      }
      onSelectionChange(ss) {
        let Qs = this.selectionChanged;
        if (!this.readSelectionRange() || this.delayedAndroidKey) return;
        let {
          view: fs
        } = this, Ts = this.selectionRange;
        if (fs.state.facet(XQ) ? fs.root.activeElement != this.dom : !zs(this.dom, Ts)) return;
        let ws = Ts.anchorNode && fs.docView.tile.nearest(Ts.anchorNode);
        ws && ws.isWidget() && ws.widget.ignoreEvent(ss) ? Qs || (this.selectionChanged = !1) : (Cs.ie && Cs.ie_version <= 11 || Cs.android && Cs.chrome) && !fs.state.selection.main.empty && Ts.focusNode && gs(Ts.focusNode, Ts.focusOffset, Ts.anchorNode, Ts.anchorOffset) ? this.flushSoon() : this.flush(!1)
      }
      readSelectionRange() {
        let {
          view: ss
        } = this, Qs = Vs(ss.root);
        if (!Qs) return !1;
        let fs = Cs.safari && 11 == ss.root.nodeType && ss.root.activeElement == this.dom && function(ss, Qs) {
          if (Qs.getComposedRanges) {
            let fs = Qs.getComposedRanges(ss.root)[0];
            if (fs) return Lw(ss, fs)
          }
          let fs = null;

          function Ts(ss) {
            ss.preventDefault(), ss.stopImmediatePropagation(), fs = ss.getTargetRanges()[0]
          }
          return ss.contentDOM.addEventListener("beforeinput", Ts, !0), ss.dom.ownerDocument.execCommand("indent"), ss.contentDOM.removeEventListener("beforeinput", Ts, !0), fs ? Lw(ss, fs) : null
        }(this.view, Qs) || Qs;
        if (!fs || this.selectionRange.eq(fs)) return !1;
        let Ts = zs(this.dom, fs);
        return Ts && !this.selectionChanged && ss.inputState.lastFocusTime > Date.now() - 200 && ss.inputState.lastTouchTime < Date.now() - 300 && function(ss, Qs) {
          let fs = Qs.focusNode,
            Ts = Qs.focusOffset;
          if (!fs || Qs.anchorNode != fs || Qs.anchorOffset != Ts) return !1;
          for (Ts = Math.min(Ts, Rs(fs));;)
            if (Ts) {
              if (1 != fs.nodeType) return !1;
              let ss = fs.childNodes[Ts - 1];
              "false" == ss.contentEditable ? Ts-- : (fs = ss, Ts = Rs(fs))
            } else {
              if (fs == ss) return !0;
              Ts = bs(fs), fs = fs.parentNode
            }
        }(this.dom, fs) ? (this.view.inputState.lastFocusTime = 0, ss.docView.updateSelection(), !1) : (this.selectionRange.setRange(fs), Ts && (this.selectionChanged = !0), !0)
      }
      setSelectionRange(ss, Qs) {
        this.selectionRange.set(ss.node, ss.offset, Qs.node, Qs.offset), this.selectionChanged = !1
      }
      clearSelectionRange() {
        this.selectionRange.set(null, 0, null, 0)
      }
      listenForScroll() {
        this.parentCheck = -1;
        let ss = 0,
          Qs = null;
        for (let fs = this.dom; fs;)
          if (1 == fs.nodeType) !Qs && ss < this.scrollTargets.length && this.scrollTargets[ss] == fs ? ss++ : Qs || (Qs = this.scrollTargets.slice(0, ss)), Qs && Qs.push(fs), fs = fs.assignedSlot || fs.parentNode;
          else {
            if (11 != fs.nodeType) break;
            fs = fs.host
          } if (ss < this.scrollTargets.length && !Qs && (Qs = this.scrollTargets.slice(0, ss)), Qs) {
          for (let ss of this.scrollTargets) ss.removeEventListener("scroll", this.onScroll);
          for (let ss of this.scrollTargets = Qs) ss.addEventListener("scroll", this.onScroll)
        }
      }
      ignore(ss) {
        if (!this.active) return ss();
        try {
          return this.stop(), ss()
        } finally {
          this.start(), this.clear()
        }
      }
      start() {
        this.active || (this.observer.observe(this.dom, Cw), kw && this.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.active = !0)
      }
      stop() {
        this.active && (this.active = !1, this.observer.disconnect(), kw && this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData))
      }
      clear() {
        this.processRecords(), this.queue.length = 0, this.selectionChanged = !1
      }
      delayAndroidKey(ss, Qs) {
        var fs;
        if (!this.delayedAndroidKey) {
          let ss = () => {
            let ss = this.delayedAndroidKey;
            if (ss) {
              this.clearDelayedAndroidKey(), this.view.inputState.lastKeyCode = ss.keyCode, this.view.inputState.lastKeyTime = Date.now(), !this.flush() && ss.force && KQ(this.dom, ss.key, ss.keyCode)
            }
          };
          this.flushingAndroidKey = this.view.win.requestAnimationFrame(ss)
        }
        this.delayedAndroidKey && "Enter" != ss || (this.delayedAndroidKey = {
          key: ss,
          keyCode: Qs,
          force: this.lastChange < Date.now() - 50 || !!(null === (fs = this.delayedAndroidKey) || void 0 === fs ? void 0 : fs.force)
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
        for (let ss of this.observer.takeRecords()) this.queue.push(ss);
        return this.queue
      }
      processRecords() {
        let ss = this.pendingRecords();
        ss.length && (this.queue = []);
        let Qs = -1,
          fs = -1,
          Ts = !1;
        for (let ws of ss) {
          let ss = this.readMutation(ws);
          ss && (ss.typeOver && (Ts = !0), -1 == Qs ? ({
            from: Qs,
            to: fs
          } = ss) : (Qs = Math.min(ss.from, Qs), fs = Math.max(ss.to, fs)))
        }
        return {
          from: Qs,
          to: fs,
          typeOver: Ts
        }
      }
      readChange() {
        let {
          from: ss,
          to: Qs,
          typeOver: fs
        } = this.processRecords(), Ts = this.selectionChanged && zs(this.dom, this.selectionRange);
        if (ss < 0 && !Ts) return null;
        ss > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1;
        let ws = new KT(this.view, ss, Qs, fs);
        return this.view.docView.domChanged = {
          newSel: ws.newSel ? ws.newSel.main : null
        }, ws
      }
      flush() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.delayedFlush >= 0 || this.delayedAndroidKey) return !1;
        ss && this.readSelectionRange();
        let Qs = this.readChange();
        if (!Qs) return this.view.requestMeasure(), !1;
        let fs = this.view.state,
          Ts = FT(this.view, Qs);
        return this.view.state == fs && (Qs.domChanged || Qs.newSel && !HT(this.view.state.selection, Qs.newSel.main)) && this.view.update([]), Ts
      }
      readMutation(ss) {
        let Qs = this.view.docView.tile.nearest(ss.target);
        if (!Qs || Qs.isWidget()) return null;
        if (Qs.markDirty("attributes" == ss.type), "childList" == ss.type) {
          let fs = Zw(Qs, ss.previousSibling || ss.target.previousSibling, -1),
            Ts = Zw(Qs, ss.nextSibling || ss.target.nextSibling, 1);
          return {
            from: fs ? Qs.posAfter(fs) : Qs.posAtStart,
            to: Ts ? Qs.posBefore(Ts) : Qs.posAtEnd,
            typeOver: !1
          }
        }
        return "characterData" == ss.type ? {
          from: Qs.posAtStart,
          to: Qs.posAtEnd,
          typeOver: ss.target.nodeValue == ss.oldValue
        } : null
      }
      setWindow(ss) {
        ss != this.win && (this.removeWindowListeners(this.win), this.win = ss, this.addWindowListeners(this.win))
      }
      addWindowListeners(ss) {
        ss.addEventListener("resize", this.hN), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : ss.addEventListener("beforeprint", this.onPrint), ss.addEventListener("scroll", this.onScroll), ss.document.addEventListener("selectionchange", this.onSelectionChange)
      }
      removeWindowListeners(ss) {
        ss.removeEventListener("scroll", this.onScroll), ss.removeEventListener("resize", this.hN), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : ss.removeEventListener("beforeprint", this.onPrint), ss.document.removeEventListener("selectionchange", this.onSelectionChange)
      }
      update(ss) {
        this.editContext && (this.editContext.update(ss), ss.startState.facet(XQ) != ss.state.facet(XQ) && (ss.view.contentDOM.editContext = ss.state.facet(XQ) ? this.editContext.editContext : null))
      }
      destroy() {
        var ss, Qs, fs;
        this.stop(), null === (ss = this.intersection) || void 0 === ss || ss.disconnect(), null === (Qs = this.gapIntersection) || void 0 === Qs || Qs.disconnect(), null === (fs = this.resizeScroll) || void 0 === fs || fs.disconnect();
        for (let Ts of this.scrollTargets) Ts.removeEventListener("scroll", this.onScroll);
        this.removeWindowListeners(this.win), clearTimeout(this.parentCheck), clearTimeout(this.resizeTimeout), this.win.cancelAnimationFrame(this.delayedFlush), this.win.cancelAnimationFrame(this.flushingAndroidKey), this.editContext && (this.view.contentDOM.editContext = null, this.editContext.destroy())
      }
    }

    function Zw(ss, Qs, fs) {
      for (; Qs;) {
        let Ts = Of.get(Qs);
        if (Ts && Ts.parent == ss) return Ts;
        let ws = Qs.parentNode;
        Qs = ws != ss.dom ? ws : fs > 0 ? Qs.nextSibling : Qs.previousSibling
      }
      return null
    }

    function Lw(ss, Qs) {
      let fs = Qs.startContainer,
        Ts = Qs.startOffset,
        ws = Qs.endContainer,
        Ds = Qs.endOffset,
        Ks = ss.docView.domAtPos(ss.state.selection.main.anchor, 1);
      return gs(Ks.node, Ks.offset, ws, Ds) && ([fs, Ts, ws, Ds] = [ws, Ds, fs, Ts]), {
        anchorNode: fs,
        anchorOffset: Ts,
        focusNode: ws,
        focusOffset: Ds
      }
    }
    class dw {
      constructor(ss) {
        this.from = 0, this.to = 0, this.pendingContextChange = null, this.handlers = Object.create(null), this.composing = null, this.resetRange(ss.state);
        let Qs = this.editContext = new window.EditContext({
          text: ss.state.doc.sliceString(this.from, this.to),
          selectionStart: this.toContextPos(Math.max(this.from, Math.min(this.to, ss.state.selection.main.anchor))),
          selectionEnd: this.toContextPos(ss.state.selection.main.head)
        });
        this.handlers.textupdate = fs => {
          let ws = ss.state.selection.main,
            {
              anchor: Ds,
              head: Ks
            } = ws,
            ls = this.toEditorPos(fs.updateRangeStart),
            Fs = this.toEditorPos(fs.updateRangeEnd);
          ss.inputState.composing >= 0 && !this.composing && (this.composing = {
            contextBase: fs.updateRangeStart,
            editorBase: ls,
            drifted: !1
          });
          let vs = Fs - ls > fs.text.length;
          ls == this.from && Ds < this.from ? ls = Ds : Fs == this.to && Ds > this.to && (Fs = Ds);
          let Us = UT(ss.state.sliceDoc(ls, Fs), fs.text, (vs ? ws.from : ws.to) - ls, vs ? "end" : null);
          if (!Us) {
            let Qs = Ts.l.single(this.toEditorPos(fs.selectionStart), this.toEditorPos(fs.selectionEnd));
            return void(HT(Qs, ws) || ss.dispatch({
              selection: Qs,
              userEvent: "select"
            }))
          }
          let Hs = {
            from: Us.from + ls,
            to: Us.toA + ls,
            insert: Ts.I.of(fs.text.slice(Us.from, Us.toB).split("\n"))
          };
          if ((Cs.mac || Cs.android) && Hs.from == Ks - 1 && /^\. ?$/.test(fs.text) && "off" == ss.contentDOM.getAttribute("autocorrect") && (Hs = {
              from: ls,
              to: Fs,
              insert: Ts.I.of([fs.text.replace(".", " ")])
            }), this.pendingContextChange = Hs, !ss.state.readOnly) {
            let Qs = this.to - this.from + (Hs.to - Hs.from + Hs.insert.length);
            vT(ss, Hs, Ts.l.single(this.toEditorPos(fs.selectionStart, Qs), this.toEditorPos(fs.selectionEnd, Qs)))
          }
          this.pendingContextChange && (this.revertPending(ss.state), this.setSelection(ss.state)), Hs.from < Hs.to && !Hs.insert.length && ss.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(Qs.text.slice(Math.max(0, fs.updateRangeStart - 1), Math.min(Qs.text.length, fs.updateRangeStart + 1))) && this.handlers.compositionend(fs)
        }, this.handlers.characterboundsupdate = fs => {
          let Ts = [],
            ws = null;
          for (let Qs = this.toEditorPos(fs.rangeStart), Ds = this.toEditorPos(fs.rangeEnd); Qs < Ds; Qs++) {
            let fs = ss.coordsForChar(Qs);
            ws = fs && new DOMRect(fs.left, fs.top, fs.right - fs.left, fs.bottom - fs.top) || ws || new DOMRect, Ts.push(ws)
          }
          Qs.updateCharacterBounds(fs.rangeStart, Ts)
        }, this.handlers.textformatupdate = Qs => {
          let fs = [];
          for (let ss of Qs.getTextFormats()) {
            let Qs = ss.underlineStyle,
              Ts = ss.underlineThickness;
            if (!/none/i.test(Qs) && !/none/i.test(Ts)) {
              let ws = this.toEditorPos(ss.rangeStart),
                Ds = this.toEditorPos(ss.rangeEnd);
              if (ws < Ds) {
                let ss = `text-decoration: underline ${/^[a-z]/.test(Qs)?Qs+" ":"Dashed"==Qs?"dashed ":"Squiggle"==Qs?"wavy ":""}${/thin/i.test(Ts)?1:2}px`;
                fs.push(us.mark({
                  attributes: {
                    style: ss
                  }
                }).range(ws, Ds))
              }
            }
          }
          ss.dispatch({
            effects: bQ.of(us.set(fs))
          })
        }, this.handlers.compositionstart = () => {
          ss.inputState.composing < 0 && (ss.inputState.composing = 0, ss.inputState.compositionFirstChange = !0)
        }, this.handlers.compositionend = () => {
          if (ss.inputState.composing = -1, ss.inputState.compositionFirstChange = null, this.composing) {
            let {
              drifted: Qs
            } = this.composing;
            this.composing = null, Qs && this.reset(ss.state)
          }
        };
        for (let fs in this.handlers) Qs.addEventListener(fs, this.handlers[fs]);
        this.measureReq = {
          read: ss => {
            this.editContext.updateControlBounds(ss.contentDOM.getBoundingClientRect());
            let Qs = Vs(ss.root);
            Qs && Qs.rangeCount && this.editContext.updateSelectionBounds(Qs.getRangeAt(0).getBoundingClientRect())
          }
        }
      }
      applyEdits(ss) {
        let Qs = 0,
          fs = !1,
          Ts = this.pendingContextChange;
        return ss.changes.iterChanges(((ws, Ds, Ks, ls, Fs) => {
          if (fs) return;
          let vs = Fs.length - (Ds - ws);
          if (Ts && Ds >= Ts.to) {
            if (Ts.from == ws && Ts.to == Ds && Ts.insert.eq(Fs)) return Ts = this.pendingContextChange = null, Qs += vs, void(this.to += vs);
            Ts = null, this.revertPending(ss.state)
          }
          if (ws += Qs, (Ds += Qs) <= this.from) this.from += vs, this.to += vs;
          else if (ws < this.to) {
            if (ws < this.from || Ds > this.to || this.to - this.from + Fs.length > 3e4) return void(fs = !0);
            this.editContext.updateText(this.toContextPos(ws), this.toContextPos(Ds), Fs.toString()), this.to += vs
          }
          Qs += vs
        })), Ts && !fs && this.revertPending(ss.state), !fs
      }
      update(ss) {
        let Qs = this.pendingContextChange,
          fs = ss.startState.selection.main;
        this.composing && (this.composing.drifted || !ss.changes.touchesRange(fs.from, fs.to) && ss.transactions.some((ss => !ss.isUserEvent("input.type") && ss.changes.touchesRange(this.from, this.to)))) ? (this.composing.drifted = !0, this.composing.editorBase = ss.changes.mapPos(this.composing.editorBase)) : this.applyEdits(ss) && this.rangeIsValid(ss.state) ? (ss.docChanged || ss.selectionSet || Qs) && this.setSelection(ss.state) : (this.pendingContextChange = null, this.reset(ss.state)), (ss.geometryChanged || ss.docChanged || ss.selectionSet) && ss.view.requestMeasure(this.measureReq)
      }
      resetRange(ss) {
        let {
          head: Qs
        } = ss.selection.main;
        this.from = Math.max(0, Qs - 1e4), this.to = Math.min(ss.doc.length, Qs + 1e4)
      }
      reset(ss) {
        this.resetRange(ss), this.editContext.updateText(0, this.editContext.text.length, ss.doc.sliceString(this.from, this.to)), this.setSelection(ss)
      }
      revertPending(ss) {
        let Qs = this.pendingContextChange;
        this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(Qs.from), this.toContextPos(Qs.from + Qs.insert.length), ss.doc.sliceString(Qs.from, Qs.to))
      }
      setSelection(ss) {
        let {
          main: Qs
        } = ss.selection, fs = this.toContextPos(Math.max(this.from, Math.min(this.to, Qs.anchor))), Ts = this.toContextPos(Qs.head);
        this.editContext.selectionStart == fs && this.editContext.selectionEnd == Ts || this.editContext.updateSelection(fs, Ts)
      }
      rangeIsValid(ss) {
        let {
          head: Qs
        } = ss.selection.main;
        return !(this.from > 0 && Qs - this.from < 500 || this.to < ss.doc.length && this.to - Qs < 500 || this.to - this.from > 3e4)
      }
      toEditorPos(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.to - this.from;
        ss = Math.min(ss, Qs);
        let fs = this.composing;
        return fs && fs.drifted ? fs.editorBase + (ss - fs.contextBase) : ss + this.from
      }
      toContextPos(ss) {
        let Qs = this.composing;
        return Qs && Qs.drifted ? Qs.contextBase + (ss - Qs.editorBase) : ss - this.from
      }
      destroy() {
        for (let ss in this.handlers) this.editContext.removeEventListener(ss, this.handlers[ss])
      }
    }
    class tw {
      get state() {
        return this.viewState.state
      }
      get viewport() {
        return this.viewState.viewport
      }
      get mQs() {
        return this.viewState.mQs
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
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var Qs;
        this.plugins = [], this.pluginMap = new Map, this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = !1, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.contentDOM = document.createElement("div"), this.scrollDOM = document.createElement("div"), this.scrollDOM.tabIndex = -1, this.scrollDOM.className = "cm-scroller", this.scrollDOM.appendChild(this.contentDOM), this.announceDOM = document.createElement("div"), this.announceDOM.className = "cm-announced", this.announceDOM.setAttribute("aria-live", "polite"), this.dom = document.createElement("div"), this.dom.appendChild(this.announceDOM), this.dom.appendChild(this.scrollDOM), ss.parent && ss.parent.appendChild(this.dom);
        let {
          dispatch: fs
        } = ss;
        this.dispatchTransactions = ss.dispatchTransactions || fs && (ss => ss.forEach((ss => fs(ss, this)))) || (ss => this.update(ss)), this.dispatch = this.dispatch.bind(this), this._root = ss.root || function(ss) {
          for (; ss;) {
            if (ss && (9 == ss.nodeType || 11 == ss.nodeType && ss.host)) return ss;
            ss = ss.assignedSlot || ss.parentNode
          }
          return null
        }(ss.parent) || document, this.viewState = new lw(this, ss.state || Ts.n.create(ss)), ss.scrollTo && ss.scrollTo.is(gQ) && (this.viewState.scrollTarget = ss.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(PQ).map((ss => new SQ(ss)));
        for (let Ts of this.plugins) Ts.update(this);
        this.observer = new hw(this), this.inputState = new aT(this), this.inputState.ensureHandlers(this.plugins), this.docView = new mf(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), (null === (Qs = document.fonts) || void 0 === Qs ? void 0 : Qs.ready) && document.fonts.ready.then((() => {
          this.viewState.mustMeasureContent = "refresh", this.requestMeasure()
        }))
      }
      dispatch() {
        for (var ss = arguments.length, Qs = new Array(ss), fs = 0; fs < ss; fs++) Qs[fs] = arguments[fs];
        let ws = 1 == Qs.length && Qs[0] instanceof Ts.L ? Qs : 1 == Qs.length && Array.isArray(Qs[0]) ? Qs[0] : [this.state.update(...Qs)];
        this.dispatchTransactions(ws, this)
      }
      update(ss) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.update are not allowed while an update is in progress");
        let Qs, fs = !1,
          ws = !1,
          Ds = this.state;
        for (let Ts of ss) {
          if (Ts.startState != Ds) throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");
          Ds = Ts.state
        }
        if (this.destroyed) return void(this.viewState.state = Ds);
        let Ks = this.hasFocus,
          ls = 0,
          Fs = null;
        ss.some((ss => ss.annotation(uT))) ? (this.inputState.notifiedFocused = Ks, ls = 1) : Ks != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = Ks, Fs = IT(Ds, Ks), Fs || (ls = 1));
        let vs = this.observer.delayedAndroidKey,
          Us = null;
        if (vs ? (this.observer.clearDelayedAndroidKey(), Us = this.observer.readChange(), (Us && !this.state.doc.eq(Ds.doc) || !this.state.selection.eq(Ds.selection)) && (Us = null)) : this.observer.clear(), Ds.facet(Ts.n.phrases) != this.state.facet(Ts.n.phrases)) return this.setState(Ds);
        Qs = af.create(this, Ds, ss), Qs.flags |= ls;
        let Hs = this.viewState.scrollTarget;
        try {
          this.updateState = 2;
          for (let Qs of ss) {
            if (Hs && (Hs = Hs.map(Qs.changes)), Qs.scrollIntoView) {
              let {
                main: ss
              } = Qs.state.selection, {
                x: fs,
                y: ws
              } = this.state.facet(tw.cursorScrollMargin);
              Hs = new YQ(ss.empty ? ss : Ts.l.cursor(ss.head, ss.head > ss.anchor ? -1 : 1), "nearest", "nearest", ws, fs)
            }
            for (let ss of Qs.effects) ss.is(gQ) && (Hs = ss.value.clip(this.state))
          }
          this.viewState.update(Qs, Hs), this.bidiCache = uw.update(this.bidiCache, Qs.changes), Qs.empty || (this.updatePlugins(Qs), this.inputState.update(Qs)), fs = this.docView.update(Qs), this.state.facet(Uf) != this.styleModules && this.mountStyles(), ws = this.updateAttrs(), this.showAnnouncements(ss), this.docView.updateSelection(fs, ss.some((ss => ss.isUserEvent("select.pointer"))))
        } finally {
          this.updateState = 0
        }
        if (Qs.startState.facet(Aw) != Qs.state.facet(Aw) && (this.viewState.mustMeasureContent = !0), (fs || ws || Hs || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(), fs && this.docViewUpdate(), !Qs.empty)
          for (let Ts of this.state.facet(pQ)) try {
            Ts(Qs)
          } catch (as) {
            WQ(this.state, as, "update listener")
          }(Fs || Us) && Promise.resolve().then((() => {
            Fs && this.state == Fs.startState && this.dispatch(Fs), Us && !FT(this, Us) && vs.force && KQ(this.contentDOM, vs.key, vs.keyCode)
          }))
      }
      setState(ss) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");
        if (this.destroyed) return void(this.viewState.state = ss);
        this.updateState = 2;
        let Qs = this.hasFocus;
        try {
          for (let ss of this.plugins) ss.destroy(this);
          this.viewState = new lw(this, ss), this.plugins = ss.facet(PQ).map((ss => new SQ(ss))), this.pluginMap.clear();
          for (let ss of this.plugins) ss.update(this);
          this.docView.destroy(), this.docView = new mf(this), this.inputState.ensureHandlers(this.plugins), this.mountStyles(), this.updateAttrs(), this.bidiCache = []
        } finally {
          this.updateState = 0
        }
        Qs && this.focus(), this.requestMeasure()
      }
      updatePlugins(ss) {
        let Qs = ss.startState.facet(PQ),
          fs = ss.state.facet(PQ);
        if (Qs != fs) {
          let Ts = [];
          for (let ws of fs) {
            let fs = Qs.indexOf(ws);
            if (fs < 0) Ts.push(new SQ(ws));
            else {
              let Qs = this.plugins[fs];
              Qs.mustUpdate = ss, Ts.push(Qs)
            }
          }
          for (let Qs of this.plugins) Qs.mustUpdate != ss && Qs.destroy(this);
          this.plugins = Ts, this.pluginMap.clear()
        } else
          for (let Ts of this.plugins) Ts.mustUpdate = ss;
        for (let Ts = 0; Ts < this.plugins.length; Ts++) this.plugins[Ts].update(this);
        Qs != fs && this.inputState.ensureHandlers(this.plugins)
      }
      docViewUpdate() {
        for (let Qs of this.plugins) {
          let fs = Qs.value;
          if (fs && fs.docViewUpdate) try {
            fs.docViewUpdate(this)
          } catch (ss) {
            WQ(this.state, ss, "doc view update listener")
          }
        }
      }
      measure() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.destroyed) return;
        if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) return this.measureScheduled = -1, void this.requestMeasure();
        this.measureScheduled = 0, ss && this.observer.forceFlush();
        let Qs = null,
          fs = this.viewState.scrollParent,
          Ts = this.viewState.getScrollOffset(),
          {
            scrollAnchorPos: ws,
            scrollAnchorHeight: Ds
          } = this.viewState;
        Math.abs(Ts - this.viewState.scrollOffset) > 1 && (Ds = -1), this.viewState.scrollAnchorHeight = -1;
        try {
          for (let ss = 0;; ss++) {
            if (Ds < 0)
              if (lQ(fs || this.win)) ws = -1, Ds = this.viewState.heightMap.height;
              else {
                let ss = this.viewState.scrollAnchorAt(Ts);
                ws = ss.from, Ds = ss.top
              } this.updateState = 1;
            let ls = this.viewState.measure();
            if (!ls && !this.measureRequests.length && null == this.viewState.scrollTarget) break;
            if (ss > 5) {
              console.warn(this.measureRequests.length ? "Measure loop restarted more than 5 times" : "Viewport failed to stabilize");
              break
            }
            let Fs = [];
            4 & ls || ([this.measureRequests, Fs] = [Fs, this.measureRequests]);
            let vs = Fs.map((ss => {
                try {
                  return ss.read(this)
                } catch (Qs) {
                  return WQ(this.state, Qs), rw
                }
              })),
              Us = af.create(this, this.state, []),
              Hs = !1;
            Us.flags |= ls, Qs ? Qs.flags |= ls : Qs = Us, this.updateState = 2, Us.empty || (this.updatePlugins(Us), this.inputState.update(Us), this.updateAttrs(), Hs = this.docView.update(Us), Hs && this.docViewUpdate());
            for (let ss = 0; ss < Fs.length; ss++)
              if (vs[ss] != rw) try {
                let Qs = Fs[ss];
                Qs.write && Qs.write(vs[ss], this)
              } catch (Ks) {
                WQ(this.state, Ks)
              }
            if (Hs && this.docView.updateSelection(!0), !Us.viewportChanged && 0 == this.measureRequests.length) {
              if (this.viewState.editorHeight) {
                if (this.viewState.scrollTarget) {
                  this.docView.scrollIntoView(this.viewState.scrollTarget), this.viewState.scrollTarget = null, Ds = -1;
                  continue
                } {
                  let ss = ((ws < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(ws).top) - Ds) / this.scaleY;
                  if ((ss > 1 || ss < -1) && (fs == this.scrollDOM || this.hasFocus || Math.max(this.inputState.lastWheelEvent, this.inputState.lastTouchTime) > Date.now() - 100)) {
                    Ts += ss, fs ? fs.scrollTop += ss : this.win.scrollBy(0, ss), Ds = -1;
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
        if (Qs && !Qs.empty)
          for (let ls of this.state.facet(pQ)) ls(Qs)
      }
      get themeClasses() {
        return yw + " " + (this.state.facet(Mw) ? nw : ew) + " " + this.state.facet(Aw)
      }
      updateAttrs() {
        let ss = Iw(this, sf, {
            class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses
          }),
          Qs = {
            spellcheck: "false",
            autocorrect: "off",
            autocapitalize: "off",
            writingsuggestions: "false",
            translate: "no",
            contenteditable: this.state.facet(XQ) ? "true" : "false",
            class: "cm-content",
            style: `${Cs.tabSize}: ${this.state.tabSize}`,
            role: "textbox",
            "aria-multiline": "true"
          };
        this.state.readOnly && (Qs["aria-readonly"] = "true"), Iw(this, Qf, Qs);
        let fs = this.observer.ignore((() => {
          let fs = Ls(this.contentDOM, this.contentAttrs, Qs),
            Ts = Ls(this.dom, this.editorAttrs, ss);
          return fs || Ts
        }));
        return this.editorAttrs = ss, this.contentAttrs = Qs, fs
      }
      showAnnouncements(ss) {
        let Qs = !0;
        for (let fs of ss)
          for (let ss of fs.effects)
            if (ss.is(tw.announce)) {
              Qs && (this.announceDOM.textContent = ""), Qs = !1, this.announceDOM.appendChild(document.createElement("div")).textContent = ss.value
            }
      }
      mountStyles() {
        this.styleModules = this.state.facet(Uf);
        let ss = this.state.facet(tw.cspNonce);
        ws.e.mount(this.root, this.styleModules.concat(jw).reverse(), ss ? {
          nonce: ss
        } : void 0)
      }
      readMeasured() {
        if (2 == this.updateState) throw new Error("Reading the editor layout isn't allowed during an update");
        0 == this.updateState && this.measureScheduled > -1 && this.measure(!1)
      }
      requestMeasure(ss) {
        if (this.measureScheduled < 0 && (this.measureScheduled = this.win.requestAnimationFrame((() => this.measure()))), ss) {
          if (this.measureRequests.indexOf(ss) > -1) return;
          if (null != ss.key)
            for (let Qs = 0; Qs < this.measureRequests.length; Qs++)
              if (this.measureRequests[Qs].key === ss.key) return void(this.measureRequests[Qs] = ss);
          this.measureRequests.push(ss)
        }
      }
      plugin(ss) {
        let Qs = this.pluginMap.get(ss);
        return (void 0 === Qs || Qs && Qs.plugin != ss) && this.pluginMap.set(ss, Qs = this.plugins.find((Qs => Qs.plugin == ss)) || null), Qs && Qs.update(this).value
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
      elementAtHeight(ss) {
        return this.readMeasured(), this.viewState.elementAtHeight(ss)
      }
      lineBlockAtHeight(ss) {
        return this.readMeasured(), this.viewState.lineBlockAtHeight(ss)
      }
      get viewportLineBlocks() {
        return this.viewState.viewportLines
      }
      lineBlockAt(ss) {
        return this.viewState.lineBlockAt(ss)
      }
      get contentHeight() {
        return this.viewState.contentHeight
      }
      moveByChar(ss, Qs, fs) {
        return Pf(this, ss, Wf(this, ss, Qs, fs))
      }
      moveByGroup(ss, Qs) {
        return Pf(this, ss, Wf(this, ss, Qs, (Qs => function(ss, Qs, fs) {
          let ws = ss.state.charCategorizer(Qs),
            Ds = ws(fs);
          return ss => {
            let Qs = ws(ss);
            return Ds == Ts.j.Space && (Ds = Qs), Ds == Qs
          }
        }(this, ss.head, Qs))))
      }
      visualLineSide(ss, Qs) {
        let fs = this.bidiSpans(ss),
          ws = this.textDirectionAt(ss.from),
          Ds = fs[Qs ? fs.length - 1 : 0];
        return Ts.l.cursor(Ds.side(Qs, ws) + ss.from, Ds.forward(!Qs, ws) ? 1 : -1)
      }
      moveToLineBoundary(ss, Qs) {
        return function(ss, Qs, fs, ws) {
          let Ds = bf(ss, Qs.head, Qs.assoc || -1),
            Ks = ws && Ds.type == rs.Text && (ss.lineWrapping || Ds.widgetLineBreaks) ? ss.coordsAtPos(Qs.assoc < 0 && Qs.head > Ds.from ? Qs.head - 1 : Qs.head) : null;
          if (Ks) {
            let Qs = ss.dom.getBoundingClientRect(),
              ws = ss.textDirectionAt(Ds.from),
              ls = ss.posAtCoords({
                x: fs == (ws == HQ.LTR) ? Qs.right - 1 : Qs.left + 1,
                y: (Ks.top + Ks.bottom) / 2
              });
            if (null != ls) return Ts.l.cursor(ls, fs ? -1 : 1)
          }
          return Ts.l.cursor(fs ? Ds.to : Ds.from, fs ? -1 : 1)
        }(this, ss, Qs, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2])
      }
      moveVertically(ss, Qs, fs) {
        return Pf(this, ss, function(ss, Qs, fs, ws) {
          let Ds = Qs.head,
            Ks = fs ? 1 : -1;
          if (Ds == (fs ? ss.state.doc.length : 0)) return Ts.l.cursor(Ds, Qs.assoc);
          let ls, Fs = Qs.goalColumn,
            vs = ss.contentDOM.getBoundingClientRect(),
            Us = ss.coordsAtPos(Ds, Qs.assoc || ((Qs.empty ? fs : Qs.head == Qs.from) ? 1 : -1)),
            Hs = ss.documentTop;
          if (Us) null == Fs && (Fs = Us.left - vs.left), ls = Ks < 0 ? Us.top : Us.bottom;
          else {
            let Qs = ss.viewState.lineBlockAt(Ds);
            null == Fs && (Fs = Math.min(vs.right - vs.left, ss.defaultCharacterWidth * (Ds - Qs.from))), ls = (Ks < 0 ? Qs.top : Qs.bottom) + Hs
          }
          let as = vs.left + Fs,
            Bs = ss.viewState.heightOracle.textHeight >> 1,
            Os = null !== ws && void 0 !== ws ? ws : Bs;
          for (let As = 0;; As += Bs) {
            let Qs = ls + (Os + As) * Ks,
              ws = Sf(ss, {
                x: as,
                y: Qs
              }, !1, Ks);
            if (fs ? Qs > vs.bottom : Qs < vs.top) return Ts.l.cursor(ws.pos, ws.assoc);
            let Ds = ss.coordsAtPos(ws.pos, ws.assoc),
              Us = Ds ? (Ds.top + Ds.bottom) / 2 : 0;
            if (!Ds || (fs ? Us > ls : Us < ls)) return Ts.l.cursor(ws.pos, ws.assoc, void 0, Fs)
          }
        }(this, ss, Qs, fs))
      }
      domAtPos(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return this.docView.domAtPos(ss, Qs)
      }
      posAtDOM(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.docView.posFromDOM(ss, Qs)
      }
      posAtCoords(ss) {
        let Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this.readMeasured();
        let fs = Sf(this, ss, Qs);
        return fs && fs.pos
      }
      posAndSideAtCoords(ss) {
        let Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return this.readMeasured(), Sf(this, ss, Qs)
      }
      coordsAtPos(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.readMeasured();
        let fs = this.docView.coordsAt(ss, Qs);
        if (!fs || fs.left == fs.right) return fs;
        let Ts = this.state.doc.lineAt(ss),
          ws = this.bidiSpans(Ts);
        return Ps(fs, ws[cQ.find(ws, ss - Ts.from, -1, Qs)].dir == HQ.LTR == Qs > 0)
      }
      coordsForChar(ss) {
        return this.readMeasured(), this.docView.coordsForChar(ss)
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
      textDirectionAt(ss) {
        return !this.state.facet(VQ) || ss < this.viewport.from || ss > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(ss))
      }
      get lineWrapping() {
        return this.viewState.heightOracle.lineWrapping
      }
      bidiSpans(ss) {
        if (ss.length > Jw) return ZQ(ss.length);
        let Qs, fs = this.textDirectionAt(ss.from);
        for (let ws of this.bidiCache)
          if (ws.from == ss.from && ws.dir == fs && (ws.fresh || GQ(ws.isolates, Qs = lf(this, ss)))) return ws.order;
        Qs || (Qs = lf(this, ss));
        let Ts = hQ(ss.text, fs, Qs);
        return this.bidiCache.push(new uw(ss.from, ss.to, fs, Qs, !0, Ts)), Ts
      }
      get hasFocus() {
        var ss;
        return (this.dom.ownerDocument.hasFocus() || Cs.safari && (null === (ss = this.inputState) || void 0 === ss ? void 0 : ss.lastContextMenu) > Date.now() - 3e4) && this.root.activeElement == this.contentDOM
      }
      focus() {
        this.observer.ignore((() => {
          wQ(this.contentDOM), this.docView.updateSelection()
        }))
      }
      setRoot(ss) {
        this._root != ss && (this._root = ss, this.observer.setWindow((9 == ss.nodeType ? ss : ss.ownerDocument).defaultView || window), this.mountStyles())
      }
      destroy() {
        this.root.activeElement == this.contentDOM && this.contentDOM.blur();
        for (let ss of this.plugins) ss.destroy(this);
        this.plugins = [], this.inputState.destroy(), this.docView.destroy(), this.dom.remove(), this.observer.destroy(), this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.destroyed = !0
      }
      static scrollIntoView(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var fs, ws, Ds, Ks;
        return gQ.of(new YQ("number" == typeof ss ? Ts.l.cursor(ss) : ss, null !== (fs = Qs.y) && void 0 !== fs ? fs : "nearest", null !== (ws = Qs.x) && void 0 !== ws ? ws : "nearest", null !== (Ds = Qs.yMargin) && void 0 !== Ds ? Ds : 5, null !== (Ks = Qs.xMargin) && void 0 !== Ks ? Ks : 5))
      }
      scrollSnapshot() {
        let {
          scrollTop: ss,
          scrollLeft: Qs
        } = this.scrollDOM, fs = this.viewState.scrollAnchorAt(ss);
        return gQ.of(new YQ(Ts.l.cursor(fs.from), "start", "start", fs.top - ss, Qs, !0))
      }
      setTabFocusMode(ss) {
        null == ss ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : "boolean" == typeof ss ? this.inputState.tabFocusMode = ss ? 0 : -1 : 0 != this.inputState.tabFocusMode && (this.inputState.tabFocusMode = Date.now() + ss)
      }
      static domEventHandlers(ss) {
        return oQ.define((() => ({})), {
          eventHandlers: ss
        })
      }
      static domEventObservers(ss) {
        return oQ.define((() => ({})), {
          eventObservers: ss
        })
      }
      static theme(ss, Qs) {
        let fs = ws.e.newName(),
          Ts = [Aw.of(fs), Uf.of(Gw(`.${fs}`, ss))];
        return Qs && Qs.dark && Ts.push(Mw.of(!0)), Ts
      }
      static baseTheme(ss) {
        return Ts.v.lowest(Uf.of(Gw("." + yw, ss, Nw)))
      }
      static findFromDOM(ss) {
        var Qs;
        let fs = ss.querySelector(".cm-content"),
          Ts = fs && Of.get(fs) || Of.get(ss);
        return (null === (Qs = null === Ts || void 0 === Ts ? void 0 : Ts.root) || void 0 === Qs ? void 0 : Qs.view) || null
      }
    }
    tw.styleModule = Uf, tw.inputHandler = xQ, tw.clipboardInputFilter = mQ, tw.clipboardOutputFilter = iQ, tw.scrollHandler = zQ, tw.focusChangeEffect = qQ, tw.perLineTextDirection = VQ, tw.exceptionSink = IQ, tw.updateListener = pQ, tw.editable = XQ, tw.mouseSelectionStyle = uQ, tw.dragMovesSelection = rQ, tw.clickAddsSelectionRange = JQ, tw.Uf = ff, tw.blockWrappers = Tf, tw.outerDecorations = wf, tw.atomicRanges = Df, tw.bidiIsolatedRanges = Kf, tw.cursorScrollMargin = Ts.p.define({
      combine: ss => {
        let Qs = 5,
          fs = 5;
        for (let Ts of ss) "number" == typeof Ts ? Qs = fs = Ts : ({
          x: Qs,
          y: fs
        } = Ts);
        return {
          x: Qs,
          y: fs
        }
      }
    }), tw.scrollMargins = Ff, tw.darkTheme = Mw, tw.cspNonce = Ts.p.define({
      combine: ss => ss.length ? ss[0] : ""
    }), tw.contentAttributes = Qf, tw.editorAttributes = sf, tw.lineWrapping = tw.contentAttributes.of({
      class: "cm-lineWrapping"
    }), tw.announce = Ts.F.define();
    const Jw = 4096,
      rw = {};
    class uw {
      constructor(ss, Qs, fs, Ts, ws, Ds) {
        this.from = ss, this.to = Qs, this.dir = fs, this.isolates = Ts, this.fresh = ws, this.order = Ds
      }
      static update(ss, Qs) {
        if (Qs.empty && !ss.some((ss => ss.fresh))) return ss;
        let fs = [],
          Ts = ss.length ? ss[ss.length - 1].dir : HQ.LTR;
        for (let ws = Math.max(0, ss.length - 10); ws < ss.length; ws++) {
          let Ds = ss[ws];
          Ds.dir != Ts || Qs.touchesRange(Ds.from, Ds.to) || fs.push(new uw(Qs.mapPos(Ds.from, 1), Qs.mapPos(Ds.to, -1), Ds.dir, Ds.isolates, !1, Ds.order))
        }
        return fs
      }
    }

    function Iw(ss, Qs, fs) {
      for (let Ts = ss.state.facet(Qs), ws = Ts.length - 1; ws >= 0; ws--) {
        let Qs = Ts[ws],
          Ds = "function" == typeof Qs ? Qs(ss) : Qs;
        Ds && ks(Ds, fs)
      }
      return fs
    }
    const pw = Cs.mac ? "mac" : Cs.windows ? "win" : Cs.linux ? "linux" : "key";

    function xw(ss, Qs, fs) {
      return Qs.altKey && (ss = "Alt-" + ss), Qs.ctrlKey && (ss = "Ctrl-" + ss), Qs.metaKey && (ss = "Meta-" + ss), !1 !== fs && Qs.shiftKey && (ss = "Shift-" + ss), ss
    }
    const qw = Ts.v.default(tw.domEventHandlers({
        keydown: (ss, Qs) => bw(Vw(Qs.state), ss, Qs, "editor")
      })),
      mw = Ts.p.define({
        enables: qw
      }),
      iw = new WeakMap;

    function Vw(ss) {
      let Qs = ss.facet(mw),
        fs = iw.get(Qs);
      return fs || iw.set(Qs, fs = function(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pw,
          fs = Object.create(null),
          Ts = Object.create(null),
          ws = (ss, Qs) => {
            let fs = Ts[ss];
            if (null == fs) Ts[ss] = Qs;
            else if (fs != Qs) throw new Error("Key binding " + ss + " is used both as a regular binding and as a multi-stroke prefix")
          },
          Ds = (ss, Ts, Ds, Ks, ls) => {
            var Fs, vs;
            let Us = fs[ss] || (fs[ss] = Object.create(null)),
              Hs = Ts.split(/ (?!$)/).map((ss => function(ss, Qs) {
                const fs = ss.split(/-(?!$)/);
                let Ts, ws, Ds, Ks, ls = fs[fs.length - 1];
                "Space" == ls && (ls = " ");
                for (let Fs = 0; Fs < fs.length - 1; ++Fs) {
                  const ss = fs[Fs];
                  if (/^(cmd|meta|m)$/i.test(ss)) Ks = !0;
                  else if (/^a(lt)?$/i.test(ss)) Ts = !0;
                  else if (/^(c|ctrl|control)$/i.test(ss)) ws = !0;
                  else if (/^s(hift)?$/i.test(ss)) Ds = !0;
                  else {
                    if (!/^mod$/i.test(ss)) throw new Error("Unrecognized modifier name: " + ss);
                    "mac" == Qs ? Ks = !0 : ws = !0
                  }
                }
                return Ts && (ls = "Alt-" + ls), ws && (ls = "Ctrl-" + ls), Ks && (ls = "Meta-" + ls), Ds && (ls = "Shift-" + ls), ls
              }(ss, Qs)));
            for (let Qs = 1; Qs < Hs.length; Qs++) {
              let fs = Hs.slice(0, Qs).join(" ");
              ws(fs, !0), Us[fs] || (Us[fs] = {
                preventDefault: !0,
                stopPropagation: !1,
                run: [Qs => {
                  let Ts = zw = {
                    view: Qs,
                    prefix: fs,
                    scope: ss
                  };
                  return setTimeout((() => {
                    zw == Ts && (zw = null)
                  }), Yw), !0
                }]
              })
            }
            let as = Hs.join(" ");
            ws(as, !1);
            let Bs = Us[as] || (Us[as] = {
              preventDefault: !1,
              stopPropagation: !1,
              run: (null === (vs = null === (Fs = Us._any) || void 0 === Fs ? void 0 : Fs.run) || void 0 === vs ? void 0 : vs.slice()) || []
            });
            Ds && Bs.run.push(Ds), Ks && (Bs.preventDefault = !0), ls && (Bs.stopPropagation = !0)
          };
        for (let Ks of ss) {
          let ss = Ks.scope ? Ks.scope.split(" ") : ["editor"];
          if (Ks.any)
            for (let Qs of ss) {
              let ss = fs[Qs] || (fs[Qs] = Object.create(null));
              ss._any || (ss._any = {
                preventDefault: !1,
                stopPropagation: !1,
                run: []
              });
              let {
                any: Ts
              } = Ks;
              for (let Qs in ss) ss[Qs].run.push((ss => Ts(ss, gw)))
            }
          let Ts = Ks[Qs] || Ks.key;
          if (Ts)
            for (let Qs of ss) Ds(Qs, Ts, Ks.run, Ks.preventDefault, Ks.stopPropagation), Ks.shift && Ds(Qs, "Shift-" + Ts, Ks.shift, Ks.preventDefault, Ks.stopPropagation)
        }
        return fs
      }(Qs.reduce(((ss, Qs) => ss.concat(Qs)), []))), fs
    }

    function Ew(ss, Qs, fs) {
      return bw(Vw(ss.state), Qs, ss, fs)
    }
    let zw = null;
    const Yw = 4e3;
    let gw = null;

    function bw(ss, Qs, fs, ws) {
      gw = Qs;
      let vs = function(ss) {
          var Qs = !(ls && ss.metaKey && ss.shiftKey && !ss.ctrlKey && !ss.altKey || Fs && ss.shiftKey && ss.key && 1 == ss.key.length || "Unidentified" == ss.key) && ss.key || (ss.shiftKey ? Ks : Ds)[ss.keyCode] || ss.key || "Unidentified";
          return "Esc" == Qs && (Qs = "Escape"), "Del" == Qs && (Qs = "Delete"), "Left" == Qs && (Qs = "ArrowLeft"), "Up" == Qs && (Qs = "ArrowUp"), "Right" == Qs && (Qs = "ArrowRight"), "Down" == Qs && (Qs = "ArrowDown"), Qs
        }(Qs),
        Us = (0, Ts.O)(vs, 0),
        Hs = (0, Ts.S)(Us) == vs.length && " " != vs,
        as = "",
        Bs = !1,
        Os = !1,
        As = !1;
      zw && zw.view == fs && zw.scope == ws && (as = zw.prefix + " ", yT.indexOf(Qs.keyCode) < 0 && (Os = !0, zw = null));
      let Ms, ys, es = new Set,
        ns = ss => {
          if (ss) {
            for (let Qs of ss.run)
              if (!es.has(Qs) && (es.add(Qs), Qs(fs))) return ss.stopPropagation && (As = !0), !0;
            ss.preventDefault && (ss.stopPropagation && (As = !0), Os = !0)
          }
          return !1
        },
        Ns = ss[ws];
      return Ns && (ns(Ns[as + xw(vs, Qs, !Hs)]) ? Bs = !0 : !Hs || !(Qs.altKey || Qs.metaKey || Qs.ctrlKey) || Cs.windows && Qs.ctrlKey && Qs.altKey || Cs.mac && Qs.altKey && !Qs.ctrlKey && !Qs.metaKey || !(Ms = Ds[Qs.keyCode]) || Ms == vs ? Hs && Qs.shiftKey && ns(Ns[as + xw(vs, Qs, !0)]) && (Bs = !0) : (ns(Ns[as + xw(Ms, Qs, !0)]) || Qs.shiftKey && (ys = Ks[Qs.keyCode]) != vs && ys != Ms && ns(Ns[as + xw(ys, Qs, !1)])) && (Bs = !0), !Bs && ns(Ns._any) && (Bs = !0)), Os && (Bs = !0), Bs && As && Qs.stopPropagation(), gw = null, Bs
    }
    class Ww {
      constructor(ss, Qs, fs, Ts, ws) {
        this.className = ss, this.left = Qs, this.top = fs, this.width = Ts, this.height = ws
      }
      draw() {
        let ss = document.createElement("div");
        return ss.className = this.className, this.adjust(ss), ss
      }
      update(ss, Qs) {
        return Qs.className == this.className && (this.adjust(ss), !0)
      }
      adjust(ss) {
        ss.style.left = this.left + "px", ss.style.top = this.top + "px", null != this.width && (ss.style.width = this.width + "px"), ss.style.height = this.height + "px"
      }
      eq(ss) {
        return this.left == ss.left && this.top == ss.top && this.width == ss.width && this.height == ss.height && this.className == ss.className
      }
      static forRange(ss, Qs, fs) {
        if (fs.empty) {
          let Ts = ss.coordsAtPos(fs.head, fs.assoc || 1);
          if (!Ts) return [];
          let ws = Xw(ss);
          return [new Ww(Qs, Ts.left - ws.left, Ts.top - ws.top, null, Ts.bottom - Ts.top)]
        }
        return function(ss, Qs, fs) {
          if (fs.to <= ss.viewport.from || fs.from >= ss.viewport.to) return [];
          let Ts = Math.max(fs.from, ss.viewport.from),
            ws = Math.min(fs.to, ss.viewport.to),
            Ds = ss.textDirection == HQ.LTR,
            Ks = ss.contentDOM,
            ls = Ks.getBoundingClientRect(),
            Fs = Xw(ss),
            vs = Ks.querySelector(".cm-line"),
            Us = vs && window.getComputedStyle(vs),
            Hs = ls.left + (Us ? parseInt(Us.paddingLeft) + Math.min(0, parseInt(Us.textIndent)) : 0),
            as = ls.right - (Us ? parseInt(Us.paddingRight) : 0),
            Bs = bf(ss, Ts, 1),
            Os = bf(ss, ws, -1),
            As = Bs.type == rs.Text ? Bs : null,
            Ms = Os.type == rs.Text ? Os : null;
          As && (ss.lineWrapping || Bs.widgetLineBreaks) && (As = Rw(ss, Ts, 1, As));
          Ms && (ss.lineWrapping || Os.widgetLineBreaks) && (Ms = Rw(ss, ws, -1, Ms));
          if (As && Ms && As.from == Ms.from && As.to == Ms.to) return es(ns(fs.from, fs.to, As));
          {
            let Qs = As ? ns(fs.from, null, As) : Ns(Bs, !1),
              Ts = Ms ? ns(null, fs.to, Ms) : Ns(Os, !0),
              ws = [];
            return (As || Bs).to < (Ms || Os).from - (As && Ms ? 1 : 0) || Bs.widgetLineBreaks > 1 && Qs.bottom + ss.defaultLineHeight / 2 < Ts.top ? ws.push(ys(Hs, Qs.bottom, as, Ts.top)) : Qs.bottom < Ts.top && ss.elementAtHeight((Qs.bottom + Ts.top) / 2).type == rs.Text && (Qs.bottom = Ts.top = (Qs.bottom + Ts.top) / 2), es(Qs).concat(ws).concat(es(Ts))
          }

          function ys(ss, fs, Ts, ws) {
            return new Ww(Qs, ss - Fs.left, fs - Fs.top, Math.max(0, Ts - ss), ws - fs)
          }

          function es(ss) {
            let {
              top: Qs,
              bottom: fs,
              horizontal: Ts
            } = ss, ws = [];
            for (let Ds = 0; Ds < Ts.length; Ds += 2) ws.push(ys(Ts[Ds], Qs, Ts[Ds + 1], fs));
            return ws
          }

          function ns(Qs, fs, Ts) {
            let ws = 1e9,
              Ks = -1e9,
              ls = [];

            function Fs(Qs, fs, Fs, vs, Us) {
              let Bs = ss.coordsAtPos(Qs, Qs == Ts.to ? -2 : 2),
                Os = ss.coordsAtPos(Fs, Fs == Ts.from ? 2 : -2);
              Bs && Os && (ws = Math.min(Bs.top, Os.top, ws), Ks = Math.max(Bs.bottom, Os.bottom, Ks), Us == HQ.LTR ? ls.push(Ds && fs ? Hs : Bs.left, Ds && vs ? as : Os.right) : ls.push(!Ds && vs ? Hs : Os.left, !Ds && fs ? as : Bs.right))
            }
            let vs = null !== Qs && void 0 !== Qs ? Qs : Ts.from,
              Us = null !== fs && void 0 !== fs ? fs : Ts.to;
            for (let Ds of ss.mQs)
              if (Ds.to > vs && Ds.from < Us)
                for (let Ts = Math.max(Ds.from, vs), ws = Math.min(Ds.to, Us);;) {
                  let Ds = ss.state.doc.lineAt(Ts);
                  for (let Ks of ss.bidiSpans(Ds)) {
                    let ss = Ks.from + Ds.from,
                      ls = Ks.to + Ds.from;
                    if (ss >= ws) break;
                    ls > Ts && Fs(Math.max(ss, Ts), null == Qs && ss <= vs, Math.min(ls, ws), null == fs && ls >= Us, Ks.dir)
                  }
                  if (Ts = Ds.to + 1, Ts >= ws) break
                }
            return 0 == ls.length && Fs(vs, null == Qs, Us, null == fs, ss.textDirection), {
              top: ws,
              bottom: Ks,
              horizontal: ls
            }
          }

          function Ns(ss, Qs) {
            let fs = ls.top + (Qs ? ss.top : ss.bottom);
            return {
              top: fs,
              bottom: fs,
              horizontal: []
            }
          }
        }(ss, Qs, fs)
      }
    }

    function Xw(ss) {
      let Qs = ss.scrollDOM.getBoundingClientRect();
      return {
        left: (ss.textDirection == HQ.LTR ? Qs.left : Qs.right - ss.scrollDOM.clientWidth * ss.scaleX) - ss.scrollDOM.scrollLeft * ss.scaleX,
        top: Qs.top - ss.scrollDOM.scrollTop * ss.scaleY
      }
    }

    function Rw(ss, Qs, fs, Ts) {
      let ws = ss.coordsAtPos(Qs, 2 * fs);
      if (!ws) return Ts;
      let Ds = ss.dom.getBoundingClientRect(),
        Ks = (ws.top + ws.bottom) / 2,
        ls = ss.posAtCoords({
          x: Ds.left + 1,
          y: Ks
        }),
        Fs = ss.posAtCoords({
          x: Ds.right - 1,
          y: Ks
        });
      return null == ls || null == Fs ? Ts : {
        from: Math.max(Ts.from, Math.min(ls, Fs)),
        to: Math.min(Ts.to, Math.max(ls, Fs))
      }
    }
    class Pw {
      constructor(ss, Qs) {
        this.view = ss, this.layer = Qs, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = {
          read: this.measure.bind(this),
          write: this.draw.bind(this)
        }, this.dom = ss.scrollDOM.appendChild(document.createElement("div")), this.dom.classList.add("cm-layer"), Qs.above && this.dom.classList.add("cm-layer-above"), Qs.class && this.dom.classList.add(Qs.class), this.scale(), this.dom.setAttribute("aria-hidden", "true"), this.setOrder(ss.state), ss.requestMeasure(this.measureReq), Qs.mount && Qs.mount(this.dom, ss)
      }
      update(ss) {
        ss.startState.facet(ow) != ss.state.facet(ow) && this.setOrder(ss.state), (this.layer.update(ss, this.dom) || ss.geometryChanged) && (this.scale(), ss.view.requestMeasure(this.measureReq))
      }
      docViewUpdate(ss) {
        !1 !== this.layer.updateOnDocViewUpdate && ss.requestMeasure(this.measureReq)
      }
      setOrder(ss) {
        let Qs = 0,
          fs = ss.facet(ow);
        for (; Qs < fs.length && fs[Qs] != this.layer;) Qs++;
        this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - Qs)
      }
      measure() {
        return this.layer.markers(this.view)
      }
      scale() {
        let {
          scaleX: ss,
          scaleY: Qs
        } = this.view;
        ss == this.scaleX && Qs == this.scaleY || (this.scaleX = ss, this.scaleY = Qs, this.dom.style.transform = `scale(${1/ss}, ${1/Qs})`)
      }
      draw(ss) {
        if (ss.length != this.drawn.length || ss.some(((ss, Qs) => {
            return fs = ss, Ts = this.drawn[Qs], !(fs.constructor == Ts.constructor && fs.eq(Ts));
            var fs, Ts
          }))) {
          let Qs = this.dom.firstChild,
            fs = 0;
          for (let Ts of ss) Ts.update && Qs && Ts.constructor && this.drawn[fs].constructor && Ts.update(Qs, this.drawn[fs]) ? (Qs = Qs.nextSibling, fs++) : this.dom.insertBefore(Ts.draw(), Qs);
          for (; Qs;) {
            let ss = Qs.nextSibling;
            Qs.remove(), Qs = ss
          }
          this.drawn = ss, Cs.webkit && (this.dom.style.display = this.dom.firstChild ? "" : "none")
        }
      }
      destroy() {
        this.layer.destroy && this.layer.destroy(this.dom, this.view), this.dom.remove()
      }
    }
    const ow = Ts.p.define();

    function Sw(ss) {
      return [oQ.define((Qs => new Pw(Qs, ss))), ow.of(ss)]
    }
    const sD = Ts.p.define({
      combine: ss => (0, Ts.W)(ss, {
        cursorBlinkRate: 1200,
        drawRangeCursor: !0,
        iosSelectionHandles: !0
      }, {
        cursorBlinkRate: (ss, Qs) => Math.min(ss, Qs),
        drawRangeCursor: (ss, Qs) => ss || Qs
      })
    });

    function QD() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [sD.of(ss), TD, DD, KD, EQ.of(!0)]
    }

    function fD(ss) {
      return ss.startState.facet(sD) != ss.state.facet(sD)
    }
    const TD = Sw({
      above: !0,
      markers(ss) {
        let {
          state: Qs
        } = ss, fs = Qs.facet(sD), ws = [];
        for (let Ds of Qs.selection.DM) {
          let Ks = Ds == Qs.selection.main;
          if (Ds.empty || fs.drawRangeCursor && !(Ks && Cs.ios && fs.iosSelectionHandles)) {
            let Qs = Ks ? "cm-cursor cm-cursor-primary" : "cm-cursor cm-cursor-secondary",
              fs = Ds.empty ? Ds : Ts.l.cursor(Ds.head, Ds.assoc);
            for (let Ts of Ww.forRange(ss, Qs, fs)) ws.push(Ts)
          }
        }
        return ws
      },
      update(ss, Qs) {
        ss.transactions.some((ss => ss.selection)) && (Qs.style.animationName = "cm-blink" == Qs.style.animationName ? "cm-blink2" : "cm-blink");
        let fs = fD(ss);
        return fs && wD(ss.state, Qs), ss.docChanged || ss.selectionSet || fs
      },
      mount(ss, Qs) {
        wD(Qs.state, ss)
      },
      class: "cm-cursorLayer"
    });

    function wD(ss, Qs) {
      Qs.style.animationDuration = ss.facet(sD).cursorBlinkRate + "ms"
    }
    const DD = Sw({
        above: !1,
        markers(ss) {
          let Qs = [],
            {
              main: fs,
              DM: ws
            } = ss.state.selection;
          for (let Ts of ws)
            if (!Ts.empty)
              for (let fs of Ww.forRange(ss, "cm-selectionBackground", Ts)) Qs.push(fs);
          if (Cs.ios && !fs.empty && ss.state.facet(sD).iosSelectionHandles) {
            for (let ws of Ww.forRange(ss, "cm-selectionHandle cm-selectionHandle-start", Ts.l.cursor(fs.from, 1))) Qs.push(ws);
            for (let ws of Ww.forRange(ss, "cm-selectionHandle cm-selectionHandle-end", Ts.l.cursor(fs.to, 1))) Qs.push(ws)
          }
          return Qs
        },
        update: (ss, Qs) => ss.docChanged || ss.selectionSet || ss.viewportChanged || fD(ss),
        class: "cm-selectionLayer"
      }),
      KD = Ts.v.highest(tw.theme({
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
      lD = Ts.F.define({
        map: (ss, Qs) => null == ss ? null : Qs.mapPos(ss)
      }),
      FD = Ts.G.define({
        create: () => null,
        update: (ss, Qs) => (null != ss && (ss = Qs.changes.mapPos(ss)), Qs.effects.reduce(((ss, Qs) => Qs.is(lD) ? Qs.value : ss), ss))
      }),
      vD = oQ.fromClass(class {
        constructor(ss) {
          this.view = ss, this.cursor = null, this.measureReq = {
            read: this.readPos.bind(this),
            write: this.drawCursor.bind(this)
          }
        }
        update(ss) {
          var Qs;
          let fs = ss.state.field(FD);
          null == fs ? null != this.cursor && (null === (Qs = this.cursor) || void 0 === Qs || Qs.remove(), this.cursor = null) : (this.cursor || (this.cursor = this.view.scrollDOM.appendChild(document.createElement("div")), this.cursor.className = "cm-dropCursor"), (ss.startState.field(FD) != fs || ss.docChanged || ss.geometryChanged) && this.view.requestMeasure(this.measureReq))
        }
        readPos() {
          let {
            view: ss
          } = this, Qs = ss.state.field(FD), fs = null != Qs && ss.coordsAtPos(Qs);
          if (!fs) return null;
          let Ts = ss.scrollDOM.getBoundingClientRect();
          return {
            left: fs.left - Ts.left + ss.scrollDOM.scrollLeft * ss.scaleX,
            top: fs.top - Ts.top + ss.scrollDOM.scrollTop * ss.scaleY,
            height: fs.bottom - fs.top
          }
        }
        drawCursor(ss) {
          if (this.cursor) {
            let {
              scaleX: Qs,
              scaleY: fs
            } = this.view;
            ss ? (this.cursor.style.left = ss.left / Qs + "px", this.cursor.style.top = ss.top / fs + "px", this.cursor.style.height = ss.height / fs + "px") : this.cursor.style.left = "-100000px"
          }
        }
        destroy() {
          this.cursor && this.cursor.remove()
        }
        setDropPos(ss) {
          this.view.state.field(FD) != ss && this.view.dispatch({
            effects: lD.of(ss)
          })
        }
      }, {
        eventObservers: {
          dragover(ss) {
            this.setDropPos(this.view.posAtCoords({
              x: ss.clientX,
              y: ss.clientY
            }))
          },
          dragleave(ss) {
            ss.target != this.view.contentDOM && this.view.contentDOM.contains(ss.relatedTarget) || this.setDropPos(null)
          },
          dragend() {
            this.setDropPos(null)
          },
          drop() {
            this.setDropPos(null)
          }
        }
      });

    function UD() {
      return [FD, vD]
    }

    function HD(ss, Qs, fs, Ts, ws) {
      Qs.lastIndex = 0;
      for (let Ds, Ks = ss.iterRange(fs, Ts), ls = fs; !Ks.next().done; ls += Ks.value.length)
        if (!Ks.lineBreak)
          for (; Ds = Qs.exec(Ks.value);) ws(ls + Ds.index, Ds)
    }
    class aD {
      constructor(ss) {
        const {
          regexp: Qs,
          decoration: fs,
          decorate: Ts,
          boundary: ws,
          maxLength: Ds = 1e3
        } = ss;
        if (!Qs.global) throw new RangeError("The regular expression given to MatchDecorator should have its 'g' flag set");
        if (this.regexp = Qs, Ts) this.addMatch = (ss, Qs, fs, ws) => Ts(ws, fs, fs + ss[0].length, ss, Qs);
        else if ("function" == typeof fs) this.addMatch = (ss, Qs, Ts, ws) => {
          let Ds = fs(ss, Qs, Ts);
          Ds && ws(Ts, Ts + ss[0].length, Ds)
        };
        else {
          if (!fs) throw new RangeError("Either 'decorate' or 'decoration' should be provided to MatchDecorator");
          this.addMatch = (ss, Qs, Ts, ws) => ws(Ts, Ts + ss[0].length, fs)
        }
        this.boundary = ws, this.maxLength = Ds
      }
      createDeco(ss) {
        let Qs = new Ts.y,
          fs = Qs.add.bind(Qs);
        for (let {
            from: Ts,
            to: ws
          }
          of
          function(ss, Qs) {
            let fs = ss.mQs;
            if (1 == fs.length && fs[0].from == ss.viewport.from && fs[0].to == ss.viewport.to) return fs;
            let Ts = [];
            for (let {
                from: ws,
                to: Ds
              }
              of fs) ws = Math.max(ss.state.doc.lineAt(ws).from, ws - Qs), Ds = Math.min(ss.state.doc.lineAt(Ds).to, Ds + Qs), Ts.length && Ts[Ts.length - 1].to >= ws ? Ts[Ts.length - 1].to = Ds : Ts.push({
              from: ws,
              to: Ds
            });
            return Ts
          }(ss, this.maxLength)) HD(ss.state.doc, this.regexp, Ts, ws, ((Qs, Ts) => this.addMatch(Ts, ss, Qs, fs)));
        return Qs.finish()
      }
      updateDeco(ss, Qs) {
        let fs = 1e9,
          Ts = -1;
        return ss.docChanged && ss.changes.iterChanges(((Qs, ws, Ds, Ks) => {
          Ks >= ss.view.viewport.from && Ds <= ss.view.viewport.to && (fs = Math.min(Ds, fs), Ts = Math.max(Ks, Ts))
        })), ss.viewportMoved || Ts - fs > 1e3 ? this.createDeco(ss.view) : Ts > -1 ? this.updateRange(ss.view, Qs.map(ss.changes), fs, Ts) : Qs
      }
      updateRange(ss, Qs, fs, Ts) {
        for (let ws of ss.mQs) {
          let Ds = Math.max(ws.from, fs),
            Ks = Math.min(ws.to, Ts);
          if (Ks >= Ds) {
            let fs = ss.state.doc.lineAt(Ds),
              Ts = fs.to < Ks ? ss.state.doc.lineAt(Ks) : fs,
              ls = Math.max(ws.from, fs.from),
              Fs = Math.min(ws.to, Ts.to);
            if (this.boundary) {
              for (; Ds > fs.from; Ds--)
                if (this.boundary.test(fs.text[Ds - 1 - fs.from])) {
                  ls = Ds;
                  break
                } for (; Ks < Ts.to; Ks++)
                if (this.boundary.test(Ts.text[Ks - Ts.from])) {
                  Fs = Ks;
                  break
                }
            }
            let vs, Us = [],
              Hs = (ss, Qs, fs) => Us.push(fs.range(ss, Qs));
            if (fs == Ts)
              for (this.regexp.lastIndex = ls - fs.from;
                (vs = this.regexp.exec(fs.text)) && vs.index < Fs - fs.from;) this.addMatch(vs, ss, vs.index + fs.from, Hs);
            else HD(ss.state.doc, this.regexp, ls, Fs, ((Qs, fs) => this.addMatch(fs, ss, Qs, Hs)));
            Qs = Qs.update({
              filterFrom: ls,
              filterTo: Fs,
              filter: (ss, Qs) => ss < ls || Qs > Fs,
              add: Us
            })
          }
        }
        return Qs
      }
    }
    const BD = null != /x/.unicode ? "gu" : "g",
      OD = new RegExp("[\0-\b\n-\x1f\x7f-\x9f\xad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]", BD),
      AD = {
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
    let MD = null;
    const yD = Ts.p.define({
      combine(ss) {
        let Qs = (0, Ts.W)(ss, {
          render: null,
          specialChars: OD,
          addSpecialChars: null
        });
        return (Qs.replaceTabs = ! function() {
          var ss;
          if (null == MD && "undefined" != typeof document && document.body) {
            let Qs = document.body.style;
            MD = null != (null !== (ss = Qs.tabSize) && void 0 !== ss ? ss : Qs.MozTabSize)
          }
          return MD || !1
        }()) && (Qs.specialChars = new RegExp("\t|" + Qs.specialChars.source, BD)), Qs.addSpecialChars && (Qs.specialChars = new RegExp(Qs.specialChars.source + "|" + Qs.addSpecialChars.source, BD)), Qs
      }
    });

    function eD() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [yD.of(ss), nD || (nD = oQ.fromClass(class {
        constructor(ss) {
          this.view = ss, this.Uf = us.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(ss.state.facet(yD)), this.Uf = this.decorator.createDeco(ss)
        }
        makeDecorator(ss) {
          return new aD({
            regexp: ss.specialChars,
            decoration: (Qs, fs, ws) => {
              let {
                doc: Ds
              } = fs.state, Ks = (0, Ts.O)(Qs[0], 0);
              if (9 == Ks) {
                let ss = Ds.lineAt(ws),
                  Qs = fs.state.tabSize,
                  Ks = (0, Ts.Z)(ss.text, Qs, ws - ss.from);
                return us.replace({
                  widget: new cD((Qs - Ks % Qs) * this.view.defaultCharacterWidth / this.view.scaleX)
                })
              }
              return this.decorationCache[Ks] || (this.decorationCache[Ks] = us.replace({
                widget: new ND(ss, Ks)
              }))
            },
            boundary: ss.replaceTabs ? void 0 : /[^]/
          })
        }
        update(ss) {
          let Qs = ss.state.facet(yD);
          ss.startState.facet(yD) != Qs ? (this.decorator = this.makeDecorator(Qs), this.Uf = this.decorator.createDeco(ss.view)) : this.Uf = this.decorator.updateDeco(ss, this.Uf)
        }
      }, {
        Uf: ss => ss.Uf
      }))]
    }
    let nD = null;
    class ND extends ts {
      constructor(ss, Qs) {
        super(), this.options = ss, this.code = Qs
      }
      eq(ss) {
        return ss.code == this.code
      }
      toDOM(ss) {
        let Qs = function(ss) {
            return ss >= 32 ? "\u2022" : 10 == ss ? "\u2424" : String.fromCharCode(9216 + ss)
          }(this.code),
          fs = ss.state.phrase("Control character") + " " + (AD[this.code] || "0x" + this.code.toString(16)),
          Ts = this.options.render && this.options.render(this.code, fs, Qs);
        if (Ts) return Ts;
        let ws = document.createElement("span");
        return ws.textContent = Qs, ws.title = fs, ws.setAttribute("aria-label", fs), ws.className = "cm-specialChar", ws
      }
      ignoreEvent() {
        return !1
      }
    }
    class cD extends ts {
      constructor(ss) {
        super(), this.width = ss
      }
      eq(ss) {
        return ss.width == this.width
      }
      toDOM() {
        let ss = document.createElement("span");
        return ss.textContent = "\t", ss.className = "cm-tab", ss.style.width = this.width + "px", ss
      }
      ignoreEvent() {
        return !1
      }
    }

    function GD() {
      return CD
    }
    const jD = us.line({
        class: "cm-activeLine"
      }),
      CD = oQ.fromClass(class {
        constructor(ss) {
          this.Uf = this.getDeco(ss)
        }
        update(ss) {
          (ss.docChanged || ss.selectionSet) && (this.Uf = this.getDeco(ss.view))
        }
        getDeco(ss) {
          let Qs = -1,
            fs = [];
          for (let Ts of ss.state.selection.DM) {
            let ws = ss.lineBlockAt(Ts.head);
            ws.from > Qs && (fs.push(jD.range(ws.from)), Qs = ws.from)
          }
          return us.set(fs)
        }
      }, {
        Uf: ss => ss.Uf
      });
    class kD extends ts {
      constructor(ss) {
        super(), this.content = ss
      }
      toDOM(ss) {
        let Qs = document.createElement("span");
        return Qs.className = "cm-placeholder", Qs.style.pointerEvents = "none", Qs.appendChild("string" == typeof this.content ? document.createTextNode(this.content) : "function" == typeof this.content ? this.content(ss) : this.content.cloneNode(!0)), Qs.setAttribute("aria-hidden", "true"), Qs
      }
      coordsAt(ss) {
        let Qs = ss.firstChild ? Ys(ss.firstChild) : [];
        if (!Qs.length) return null;
        let fs = window.getComputedStyle(ss.parentNode),
          Ts = Ps(Qs[0], "rtl" != fs.direction),
          ws = parseInt(fs.lineHeight);
        return Ts.bottom - Ts.top > 1.5 * ws ? {
          left: Ts.left,
          right: Ts.right,
          top: Ts.top,
          bottom: Ts.top + ws
        } : Ts
      }
      ignoreEvent() {
        return !1
      }
    }

    function hD(ss) {
      let Qs = oQ.fromClass(class {
        constructor(Qs) {
          this.view = Qs, this.placeholder = ss ? us.set([us.widget({
            widget: new kD(ss),
            side: 1
          }).range(0)]) : us.none
        }
        get Uf() {
          return this.view.state.doc.length ? us.none : this.placeholder
        }
      }, {
        Uf: ss => ss.Uf
      });
      return "string" == typeof ss ? [Qs, tw.contentAttributes.of({
        "aria-placeholder": ss
      })] : Qs
    }
    const ZD = 2e3;

    function LD(ss, Qs) {
      let fs = ss.posAtCoords({
          x: Qs.clientX,
          y: Qs.clientY
        }, !1),
        ws = ss.state.doc.lineAt(fs),
        Ds = fs - ws.from,
        Ks = Ds > ZD ? -1 : Ds == ws.length ? function(ss, Qs) {
          let fs = ss.coordsAtPos(ss.viewport.from);
          return fs ? Math.round(Math.abs((fs.left - Qs) / ss.defaultCharacterWidth)) : -1
        }(ss, Qs.clientX) : (0, Ts.Z)(ws.text, ss.state.tabSize, fs - ws.from);
      return {
        line: ws.number,
        col: Ks,
        off: Ds
      }
    }

    function dD(ss, Qs) {
      let fs = LD(ss, Qs),
        ws = ss.state.selection;
      return fs ? {
        update(ss) {
          if (ss.docChanged) {
            let Qs = ss.changes.mapPos(ss.startState.doc.line(fs.line).from),
              Ts = ss.state.doc.lineAt(Qs);
            fs = {
              line: Ts.number,
              col: fs.col,
              off: Math.min(fs.off, Ts.length)
            }, ws = ws.map(ss.changes)
          }
        },
        get(Qs, Ds, Ks) {
          let ls = LD(ss, Qs);
          if (!ls) return ws;
          let Fs = function(ss, Qs, fs) {
            let ws = Math.min(Qs.line, fs.line),
              Ds = Math.max(Qs.line, fs.line),
              Ks = [];
            if (Qs.off > ZD || fs.off > ZD || Qs.col < 0 || fs.col < 0) {
              let ls = Math.min(Qs.off, fs.off),
                Fs = Math.max(Qs.off, fs.off);
              for (let Qs = ws; Qs <= Ds; Qs++) {
                let fs = ss.doc.line(Qs);
                fs.length <= Fs && Ks.push(Ts.l.range(fs.from + ls, fs.to + Fs))
              }
            } else {
              let ls = Math.min(Qs.col, fs.col),
                Fs = Math.max(Qs.col, fs.col);
              for (let Qs = ws; Qs <= Ds; Qs++) {
                let fs = ss.doc.line(Qs),
                  ws = (0, Ts.$)(fs.text, ls, ss.tabSize, !0);
                if (ws < 0) Ks.push(Ts.l.cursor(fs.to));
                else {
                  let Qs = (0, Ts.$)(fs.text, Fs, ss.tabSize);
                  Ks.push(Ts.l.range(fs.from + ws, fs.from + Qs))
                }
              }
            }
            return Ks
          }(ss.state, fs, ls);
          return Fs.length ? Ks ? Ts.l.create(Fs.concat(ws.DM)) : Ts.l.create(Fs) : ws
        }
      } : null
    }

    function tD(ss) {
      let Qs = (null === ss || void 0 === ss ? void 0 : ss.eventFilter) || (ss => ss.altKey && 0 == ss.button);
      return tw.mouseSelectionStyle.of(((ss, fs) => Qs(fs) ? dD(ss, fs) : null))
    }
    const JD = {
        Alt: [18, ss => !!ss.altKey],
        Control: [17, ss => !!ss.ctrlKey],
        Shift: [16, ss => !!ss.shiftKey],
        Meta: [91, ss => !!ss.metaKey]
      },
      rD = {
        style: "cursor: crosshair"
      };

    function uD() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        [Qs, fs] = JD[ss.key || "Alt"],
        Ts = oQ.fromClass(class {
          constructor(ss) {
            this.view = ss, this.isDown = !1
          }
          set(ss) {
            this.isDown != ss && (this.isDown = ss, this.view.update([]))
          }
        }, {
          eventObservers: {
            keydown(ss) {
              this.set(ss.keyCode == Qs || fs(ss))
            },
            keyup(ss) {
              ss.keyCode != Qs && fs(ss) || this.set(!1)
            },
            mousemove(ss) {
              this.set(fs(ss))
            }
          }
        });
      return [Ts, tw.contentAttributes.of((ss => {
        var Qs;
        return (null === (Qs = ss.plugin(Ts)) || void 0 === Qs ? void 0 : Qs.isDown) ? rD : null
      }))]
    }
    const ID = "-10000px";
    class pD {
      constructor(ss, Qs, fs, Ts) {
        this.facet = Qs, this.createTooltipView = fs, this.removeTooltipView = Ts, this.input = ss.state.facet(Qs), this.tooltips = this.input.filter((ss => ss));
        let ws = null;
        this.tooltipViews = this.tooltips.map((ss => ws = fs(ss, ws)))
      }
      update(ss, Qs) {
        var fs;
        let Ts = ss.state.facet(this.facet),
          ws = Ts.filter((ss => ss));
        if (Ts === this.input) {
          for (let Qs of this.tooltipViews) Qs.update && Qs.update(ss);
          return !1
        }
        let Ds = [],
          Ks = Qs ? [] : null;
        for (let ls = 0; ls < ws.length; ls++) {
          let fs = ws[ls],
            Ts = -1;
          if (fs) {
            for (let ss = 0; ss < this.tooltips.length; ss++) {
              let Qs = this.tooltips[ss];
              Qs && Qs.create == fs.create && (Ts = ss)
            }
            if (Ts < 0) Ds[ls] = this.createTooltipView(fs, ls ? Ds[ls - 1] : null), Ks && (Ks[ls] = !!fs.above);
            else {
              let fs = Ds[ls] = this.tooltipViews[Ts];
              Ks && (Ks[ls] = Qs[Ts]), fs.update && fs.update(ss)
            }
          }
        }
        for (let ls of this.tooltipViews) Ds.indexOf(ls) < 0 && (this.removeTooltipView(ls), null === (fs = ls.destroy) || void 0 === fs || fs.call(ls));
        return Qs && (Ks.forEach(((ss, fs) => Qs[fs] = ss)), Qs.length = Ks.length), this.input = Ts, this.tooltips = ws, this.tooltipViews = Ds, !0
      }
    }

    function xD(ss) {
      let Qs = ss.dom.ownerDocument.documentElement;
      return {
        top: 0,
        left: 0,
        bottom: Qs.clientHeight,
        right: Qs.clientWidth
      }
    }
    const qD = Ts.p.define({
        combine: ss => {
          var Qs, fs, Ts;
          return {
            position: Cs.ios ? "absolute" : (null === (Qs = ss.find((ss => ss.position))) || void 0 === Qs ? void 0 : Qs.position) || "fixed",
            parent: (null === (fs = ss.find((ss => ss.parent))) || void 0 === fs ? void 0 : fs.parent) || null,
            tooltipSpace: (null === (Ts = ss.find((ss => ss.tooltipSpace))) || void 0 === Ts ? void 0 : Ts.tooltipSpace) || xD
          }
        }
      }),
      mD = new WeakMap,
      iD = oQ.fromClass(class {
        constructor(ss) {
          this.view = ss, this.above = [], this.inView = !0, this.madeAbsolute = !1, this.lastTransaction = 0, this.measureTimeout = -1;
          let Qs = ss.state.facet(qD);
          this.position = Qs.position, this.parent = Qs.parent, this.classes = ss.themeClasses, this.createContainer(), this.measureReq = {
            read: this.readMeasure.bind(this),
            write: this.writeMeasure.bind(this),
            key: this
          }, this.resizeObserver = "function" == typeof ResizeObserver ? new ResizeObserver((() => this.measureSoon())) : null, this.manager = new pD(ss, YD, ((ss, Qs) => this.createTooltip(ss, Qs)), (ss => {
            this.resizeObserver && this.resizeObserver.unobserve(ss.dom), ss.dom.remove()
          })), this.above = this.manager.tooltips.map((ss => !!ss.above)), this.intersectionObserver = "function" == typeof IntersectionObserver ? new IntersectionObserver((ss => {
            Date.now() > this.lastTransaction - 50 && ss.length > 0 && ss[ss.length - 1].intersectionRatio < 1 && this.measureSoon()
          }), {
            threshold: [1]
          }) : null, this.observeIntersection(), ss.win.addEventListener("resize", this.measureSoon = this.measureSoon.bind(this)), this.maybeMeasure()
        }
        createContainer() {
          this.parent ? (this.container = document.createElement("div"), this.container.style.position = "relative", this.container.className = this.view.themeClasses, this.parent.appendChild(this.container)) : this.container = this.view.dom
        }
        observeIntersection() {
          if (this.intersectionObserver) {
            this.intersectionObserver.disconnect();
            for (let ss of this.manager.tooltipViews) this.intersectionObserver.observe(ss.dom)
          }
        }
        measureSoon() {
          this.measureTimeout < 0 && (this.measureTimeout = setTimeout((() => {
            this.measureTimeout = -1, this.maybeMeasure()
          }), 50))
        }
        update(ss) {
          ss.transactions.length && (this.lastTransaction = Date.now());
          let Qs = this.manager.update(ss, this.above);
          Qs && this.observeIntersection();
          let fs = Qs || ss.geometryChanged,
            Ts = ss.state.facet(qD);
          if (Ts.position != this.position && !this.madeAbsolute) {
            this.position = Ts.position;
            for (let ss of this.manager.tooltipViews) ss.dom.style.position = this.position;
            fs = !0
          }
          if (Ts.parent != this.parent) {
            this.parent && this.container.remove(), this.parent = Ts.parent, this.createContainer();
            for (let ss of this.manager.tooltipViews) this.container.appendChild(ss.dom);
            fs = !0
          } else this.parent && this.view.themeClasses != this.classes && (this.classes = this.container.className = this.view.themeClasses);
          fs && this.maybeMeasure()
        }
        createTooltip(ss, Qs) {
          let fs = ss.create(this.view),
            Ts = Qs ? Qs.dom : null;
          if (fs.dom.classList.add("cm-tooltip"), ss.arrow && !fs.dom.querySelector(".cm-tooltip > .cm-tooltip-arrow")) {
            let ss = document.createElement("div");
            ss.className = "cm-tooltip-arrow", fs.dom.appendChild(ss)
          }
          return fs.dom.style.position = this.position, fs.dom.style.top = ID, fs.dom.style.left = "0px", this.container.insertBefore(fs.dom, Ts), fs.mount && fs.mount(this.view), this.resizeObserver && this.resizeObserver.observe(fs.dom), fs
        }
        destroy() {
          var ss, Qs, fs;
          this.view.win.removeEventListener("resize", this.measureSoon);
          for (let Ts of this.manager.tooltipViews) Ts.dom.remove(), null === (ss = Ts.destroy) || void 0 === ss || ss.call(Ts);
          this.parent && this.container.remove(), null === (Qs = this.resizeObserver) || void 0 === Qs || Qs.disconnect(), null === (fs = this.intersectionObserver) || void 0 === fs || fs.disconnect(), clearTimeout(this.measureTimeout)
        }
        readMeasure() {
          let ss = 1,
            Qs = 1,
            fs = !1;
          if ("fixed" == this.position && this.manager.tooltipViews.length) {
            let {
              dom: ss
            } = this.manager.tooltipViews[0];
            if (Cs.safari) {
              let Qs = ss.getBoundingClientRect();
              fs = Math.abs(Qs.top + 1e4) > 1 || Math.abs(Qs.left) > 1
            } else fs = !!ss.offsetParent && ss.offsetParent != this.container.ownerDocument.body
          }
          if (fs || "absolute" == this.position)
            if (this.parent) {
              let fs = this.parent.getBoundingClientRect();
              fs.width && fs.height && (ss = fs.width / this.parent.offsetWidth, Qs = fs.height / this.parent.offsetHeight)
            } else({
              scaleX: ss,
              scaleY: Qs
            } = this.view.viewState);
          let Ts = this.view.scrollDOM.getBoundingClientRect(),
            ws = vf(this.view);
          return {
            visible: {
              left: Ts.left + ws.left,
              top: Ts.top + ws.top,
              right: Ts.right - ws.right,
              bottom: Ts.bottom - ws.bottom
            },
            parent: this.parent ? this.container.getBoundingClientRect() : this.view.dom.getBoundingClientRect(),
            pos: this.manager.tooltips.map(((ss, Qs) => {
              let fs = this.manager.tooltipViews[Qs];
              return fs.getCoords ? fs.getCoords(ss.pos) : this.view.coordsAtPos(ss.pos)
            })),
            size: this.manager.tooltipViews.map((ss => {
              let {
                dom: Qs
              } = ss;
              return Qs.getBoundingClientRect()
            })),
            space: this.view.state.facet(qD).tooltipSpace(this.view),
            scaleX: ss,
            scaleY: Qs,
            makeAbsolute: fs
          }
        }
        writeMeasure(ss) {
          var Qs;
          if (ss.makeAbsolute) {
            this.madeAbsolute = !0, this.position = "absolute";
            for (let ss of this.manager.tooltipViews) ss.dom.style.position = "absolute"
          }
          let {
            visible: fs,
            space: Ts,
            scaleX: ws,
            scaleY: Ds
          } = ss, Ks = [];
          for (let ls = 0; ls < this.manager.tooltips.length; ls++) {
            let Fs = this.manager.tooltips[ls],
              vs = this.manager.tooltipViews[ls],
              {
                dom: Us
              } = vs,
              Hs = ss.pos[ls],
              as = ss.size[ls];
            if (!Hs || !1 !== Fs.clip && (Hs.bottom <= Math.max(fs.top, Ts.top) || Hs.top >= Math.min(fs.bottom, Ts.bottom) || Hs.right < Math.max(fs.left, Ts.left) - .1 || Hs.left > Math.min(fs.right, Ts.right) + .1)) {
              Us.style.top = ID;
              continue
            }
            let Bs = Fs.arrow ? vs.dom.querySelector(".cm-tooltip-arrow") : null,
              Os = Bs ? 7 : 0,
              As = as.right - as.left,
              Ms = null !== (Qs = mD.get(vs)) && void 0 !== Qs ? Qs : as.bottom - as.top,
              ys = vs.offset || zD,
              es = this.view.textDirection == HQ.LTR,
              ns = as.width > Ts.right - Ts.left ? es ? Ts.left : Ts.right - as.width : es ? Math.max(Ts.left, Math.min(Hs.left - (Bs ? 14 : 0) + ys.x, Ts.right - As)) : Math.min(Math.max(Ts.left, Hs.left - As + (Bs ? 14 : 0) - ys.x), Ts.right - As),
              Ns = this.above[ls];
            !Fs.strictSide && (Ns ? Hs.top - Ms - Os - ys.y < Ts.top : Hs.bottom + Ms + Os + ys.y > Ts.bottom) && Ns == Ts.bottom - Hs.bottom > Hs.top - Ts.top && (Ns = this.above[ls] = !Ns);
            let cs = (Ns ? Hs.top - Ts.top : Ts.bottom - Hs.bottom) - Os;
            if (cs < Ms && !1 !== vs.resize) {
              if (cs < this.view.defaultLineHeight) {
                Us.style.top = ID;
                continue
              }
              mD.set(vs, Ms), Us.style.height = (Ms = cs) / Ds + "px"
            } else Us.style.height && (Us.style.height = "");
            let Gs = Ns ? Hs.top - Ms - Os - ys.y : Hs.bottom + Os + ys.y,
              Cs = ns + As;
            if (!0 !== vs.overlap)
              for (let ss of Ks) ss.left < Cs && ss.right > ns && ss.top < Gs + Ms && ss.bottom > Gs && (Gs = Ns ? ss.top - Ms - 2 - Os : ss.bottom + Os + 2);
            if ("absolute" == this.position ? (Us.style.top = (Gs - ss.parent.top) / Ds + "px", VD(Us, (ns - ss.parent.left) / ws)) : (Us.style.top = Gs / Ds + "px", VD(Us, ns / ws)), Bs) {
              let ss = Hs.left + (es ? ys.x : -ys.x) - (ns + 14 - 7);
              Bs.style.left = ss / ws + "px"
            }!0 !== vs.overlap && Ks.push({
              left: ns,
              top: Gs,
              right: Cs,
              bottom: Gs + Ms
            }), Us.classList.toggle("cm-tooltip-above", Ns), Us.classList.toggle("cm-tooltip-below", !Ns), vs.positioned && vs.positioned(ss.space)
          }
        }
        maybeMeasure() {
          if (this.manager.tooltips.length && (this.view.inView && this.view.requestMeasure(this.measureReq), this.inView != this.view.inView && (this.inView = this.view.inView, !this.inView)))
            for (let ss of this.manager.tooltipViews) ss.dom.style.top = ID
        }
      }, {
        eventObservers: {
          scroll() {
            this.maybeMeasure()
          }
        }
      });

    function VD(ss, Qs) {
      let fs = parseInt(ss.style.left, 10);
      (isNaN(fs) || Math.abs(Qs - fs) > 1) && (ss.style.left = Qs + "px")
    }
    const ED = tw.baseTheme({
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
      zD = {
        x: 0,
        y: 0
      },
      YD = Ts.p.define({
        enables: [iD, ED]
      }),
      gD = Ts.p.define({
        combine: ss => ss.reduce(((ss, Qs) => ss.concat(Qs)), [])
      });
    class bD {
      static create(ss) {
        return new bD(ss)
      }
      constructor(ss) {
        this.view = ss, this.mounted = !1, this.dom = document.createElement("div"), this.dom.classList.add("cm-tooltip-hover"), this.manager = new pD(ss, gD, ((ss, Qs) => this.createHostedView(ss, Qs)), (ss => ss.dom.remove()))
      }
      createHostedView(ss, Qs) {
        let fs = ss.create(this.view);
        return fs.dom.classList.add("cm-tooltip-section"), this.dom.insertBefore(fs.dom, Qs ? Qs.dom.nextSibling : this.dom.firstChild), this.mounted && fs.mount && fs.mount(this.view), fs
      }
      mount(ss) {
        for (let Qs of this.manager.tooltipViews) Qs.mount && Qs.mount(ss);
        this.mounted = !0
      }
      positioned(ss) {
        for (let Qs of this.manager.tooltipViews) Qs.positioned && Qs.positioned(ss)
      }
      update(ss) {
        this.manager.update(ss)
      }
      destroy() {
        var ss;
        for (let Qs of this.manager.tooltipViews) null === (ss = Qs.destroy) || void 0 === ss || ss.call(Qs)
      }
      passProp(ss) {
        let Qs;
        for (let fs of this.manager.tooltipViews) {
          let Ts = fs[ss];
          if (void 0 !== Ts)
            if (void 0 === Qs) Qs = Ts;
            else if (Qs !== Ts) return
        }
        return Qs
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
    const WD = YD.compute([gD], (ss => {
      let Qs = ss.facet(gD);
      return 0 === Qs.length ? null : {
        pos: Math.min(...Qs.map((ss => ss.pos))),
        end: Math.max(...Qs.map((ss => {
          var Qs;
          return null !== (Qs = ss.end) && void 0 !== Qs ? Qs : ss.pos
        }))),
        create: bD.create,
        above: Qs[0].above,
        arrow: Qs.some((ss => ss.arrow))
      }
    }));
    class XD {
      constructor(ss, Qs, fs, Ts, ws) {
        this.view = ss, this.source = Qs, this.field = fs, this.setHover = Ts, this.hoverTime = ws, this.hoverTimeout = -1, this.restartTimeout = -1, this.pending = null, this.lastMove = {
          x: 0,
          y: 0,
          target: ss.dom,
          time: 0
        }, this.checkHover = this.checkHover.bind(this), ss.dom.addEventListener("mouseleave", this.mouseleave = this.mouseleave.bind(this)), ss.dom.addEventListener("mousemove", this.mousemove = this.mousemove.bind(this))
      }
      update() {
        this.pending && (this.pending = null, clearTimeout(this.restartTimeout), this.restartTimeout = setTimeout((() => this.startHover()), 20))
      }
      get active() {
        return this.view.state.field(this.field)
      }
      checkHover() {
        if (this.hoverTimeout = -1, this.active.length) return;
        let ss = Date.now() - this.lastMove.time;
        ss < this.hoverTime ? this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime - ss) : this.startHover()
      }
      startHover() {
        clearTimeout(this.restartTimeout);
        let {
          view: ss,
          lastMove: Qs
        } = this, fs = ss.docView.tile.nearest(Qs.target);
        if (!fs) return;
        let Ts, ws = 1;
        if (fs.isWidget()) Ts = fs.posAtStart;
        else {
          if (Ts = ss.posAtCoords(Qs), null == Ts) return;
          let fs = ss.coordsAtPos(Ts);
          if (!fs || Qs.y < fs.top || Qs.y > fs.bottom || Qs.x < fs.left - ss.defaultCharacterWidth || Qs.x > fs.right + ss.defaultCharacterWidth) return;
          let Ds = ss.bidiSpans(ss.state.doc.lineAt(Ts)).find((ss => ss.from <= Ts && ss.to >= Ts)),
            Ks = Ds && Ds.dir == HQ.RTL ? -1 : 1;
          ws = Qs.x < fs.left ? -Ks : Ks
        }
        let Ds = this.source(ss, Ts, ws);
        if (null === Ds || void 0 === Ds ? void 0 : Ds.then) {
          let Qs = this.pending = {
            pos: Ts
          };
          Ds.then((fs => {
            this.pending == Qs && (this.pending = null, !fs || Array.isArray(fs) && !fs.length || ss.dispatch({
              effects: this.setHover.of(Array.isArray(fs) ? fs : [fs])
            }))
          }), (Qs => WQ(ss.state, Qs, "hover tooltip")))
        } else !Ds || Array.isArray(Ds) && !Ds.length || ss.dispatch({
          effects: this.setHover.of(Array.isArray(Ds) ? Ds : [Ds])
        })
      }
      get tooltip() {
        let ss = this.view.plugin(iD),
          Qs = ss ? ss.manager.tooltips.findIndex((ss => ss.create == bD.create)) : -1;
        return Qs > -1 ? ss.manager.tooltipViews[Qs] : null
      }
      mousemove(ss) {
        var Qs, fs;
        this.lastMove = {
          x: ss.clientX,
          y: ss.clientY,
          target: ss.target,
          time: Date.now()
        }, this.hoverTimeout < 0 && (this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime));
        let {
          active: Ts,
          tooltip: ws
        } = this;
        if (Ts.length && ws && ! function(ss, Qs) {
            let fs, {
              left: Ts,
              right: ws,
              top: Ds,
              bottom: Ks
            } = ss.getBoundingClientRect();
            if (fs = ss.querySelector(".cm-tooltip-arrow")) {
              let ss = fs.getBoundingClientRect();
              Ds = Math.min(ss.top, Ds), Ks = Math.max(ss.bottom, Ks)
            }
            return Qs.clientX >= Ts - RD && Qs.clientX <= ws + RD && Qs.clientY >= Ds - RD && Qs.clientY <= Ks + RD
          }(ws.dom, ss) || this.pending) {
          let {
            pos: ws
          } = Ts[0] || this.pending, Ds = null !== (fs = null === (Qs = Ts[0]) || void 0 === Qs ? void 0 : Qs.end) && void 0 !== fs ? fs : ws;
          (ws == Ds ? this.view.posAtCoords(this.lastMove) == ws : function(ss, Qs, fs, Ts, ws) {
            let Ds = ss.scrollDOM.getBoundingClientRect(),
              Ks = ss.documentTop + ss.documentPadding.top + ss.contentHeight;
            if (Ds.left > Ts || Ds.right < Ts || Ds.top > ws || Math.min(Ds.bottom, Ks) < ws) return !1;
            let ls = ss.posAtCoords({
              x: Ts,
              y: ws
            }, !1);
            return ls >= Qs && ls <= fs
          }(this.view, ws, Ds, ss.clientX, ss.clientY)) || (this.view.dispatch({
            effects: this.setHover.of([])
          }), this.pending = null)
        }
      }
      mouseleave(ss) {
        clearTimeout(this.hoverTimeout), this.hoverTimeout = -1;
        let {
          active: Qs
        } = this;
        if (Qs.length) {
          let {
            tooltip: Qs
          } = this;
          Qs && Qs.dom.contains(ss.relatedTarget) ? this.watchTooltipLeave(Qs.dom) : this.view.dispatch({
            effects: this.setHover.of([])
          })
        }
      }
      watchTooltipLeave(ss) {
        let Qs = fs => {
          ss.removeEventListener("mouseleave", Qs), this.active.length && !this.view.dom.contains(fs.relatedTarget) && this.view.dispatch({
            effects: this.setHover.of([])
          })
        };
        ss.addEventListener("mouseleave", Qs)
      }
      destroy() {
        clearTimeout(this.hoverTimeout), clearTimeout(this.restartTimeout), this.view.dom.removeEventListener("mouseleave", this.mouseleave), this.view.dom.removeEventListener("mousemove", this.mousemove)
      }
    }
    const RD = 4;

    function PD(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        fs = Ts.F.define(),
        ws = Ts.G.define({
          create: () => [],
          update(ss, ws) {
            if (ss.length && (Qs.hideOnChange && (ws.docChanged || ws.selection) ? ss = [] : Qs.hideOn && (ss = ss.filter((ss => !Qs.hideOn(ws, ss)))), ws.docChanged)) {
              let Qs = [];
              for (let fs of ss) {
                let ss = ws.changes.mapPos(fs.pos, -1, Ts.r.TrackDel);
                if (null != ss) {
                  let Ts = Object.assign(Object.create(null), fs);
                  Ts.pos = ss, null != Ts.end && (Ts.end = ws.changes.mapPos(Ts.end)), Qs.push(Ts)
                }
              }
              ss = Qs
            }
            for (let Qs of ws.effects) Qs.is(fs) && (ss = Qs.value), Qs.is(SD) && (ss = []);
            return ss
          },
          provide: ss => gD.from(ss)
        });
      return {
        active: ws,
        extension: [ws, oQ.define((Ts => new XD(Ts, ss, ws, fs, Qs.hoverTime || 300))), WD]
      }
    }

    function oD(ss, Qs) {
      let fs = ss.plugin(iD);
      if (!fs) return null;
      let Ts = fs.manager.tooltips.indexOf(Qs);
      return Ts < 0 ? null : fs.manager.tooltipViews[Ts]
    }
    const SD = Ts.F.define();
    const sK = Ts.p.define({
      combine(ss) {
        let Qs, fs;
        for (let Ts of ss) Qs = Qs || Ts.topContainer, fs = fs || Ts.bottomContainer;
        return {
          topContainer: Qs,
          bottomContainer: fs
        }
      }
    });

    function QK(ss, Qs) {
      let fs = ss.plugin(fK),
        Ts = fs ? fs.specs.indexOf(Qs) : -1;
      return Ts > -1 ? fs.panels[Ts] : null
    }
    const fK = oQ.fromClass(class {
      constructor(ss) {
        this.input = ss.state.facet(DK), this.specs = this.input.filter((ss => ss)), this.panels = this.specs.map((Qs => Qs(ss)));
        let Qs = ss.state.facet(sK);
        this.top = new TK(ss, !0, Qs.topContainer), this.bottom = new TK(ss, !1, Qs.bottomContainer), this.top.sync(this.panels.filter((ss => ss.top))), this.bottom.sync(this.panels.filter((ss => !ss.top)));
        for (let fs of this.panels) fs.dom.classList.add("cm-panel"), fs.mount && fs.mount()
      }
      update(ss) {
        let Qs = ss.state.facet(sK);
        this.top.container != Qs.topContainer && (this.top.sync([]), this.top = new TK(ss.view, !0, Qs.topContainer)), this.bottom.container != Qs.bottomContainer && (this.bottom.sync([]), this.bottom = new TK(ss.view, !1, Qs.bottomContainer)), this.top.syncClasses(), this.bottom.syncClasses();
        let fs = ss.state.facet(DK);
        if (fs != this.input) {
          let Qs = fs.filter((ss => ss)),
            Ts = [],
            ws = [],
            Ds = [],
            Ks = [];
          for (let fs of Qs) {
            let Qs, ls = this.specs.indexOf(fs);
            ls < 0 ? (Qs = fs(ss.view), Ks.push(Qs)) : (Qs = this.panels[ls], Qs.update && Qs.update(ss)), Ts.push(Qs), (Qs.top ? ws : Ds).push(Qs)
          }
          this.specs = Qs, this.panels = Ts, this.top.sync(ws), this.bottom.sync(Ds);
          for (let ss of Ks) ss.dom.classList.add("cm-panel"), ss.mount && ss.mount()
        } else
          for (let Ts of this.panels) Ts.update && Ts.update(ss)
      }
      destroy() {
        this.top.sync([]), this.bottom.sync([])
      }
    }, {
      provide: ss => tw.scrollMargins.of((Qs => {
        let fs = Qs.plugin(ss);
        return fs && {
          top: fs.top.scrollMargin(),
          bottom: fs.bottom.scrollMargin()
        }
      }))
    });
    class TK {
      constructor(ss, Qs, fs) {
        this.view = ss, this.top = Qs, this.container = fs, this.dom = void 0, this.classes = "", this.panels = [], this.syncClasses()
      }
      sync(ss) {
        for (let Qs of this.panels) Qs.destroy && ss.indexOf(Qs) < 0 && Qs.destroy();
        this.panels = ss, this.syncDOM()
      }
      syncDOM() {
        if (0 == this.panels.length) return void(this.dom && (this.dom.remove(), this.dom = void 0));
        if (!this.dom) {
          this.dom = document.createElement("div"), this.dom.className = this.top ? "cm-panels cm-panels-top" : "cm-panels cm-panels-bottom", this.dom.style[this.top ? "top" : "bottom"] = "0";
          let ss = this.container || this.view.dom;
          ss.insertBefore(this.dom, this.top ? ss.firstChild : null)
        }
        let ss = this.dom.firstChild;
        for (let Qs of this.panels)
          if (Qs.dom.parentNode == this.dom) {
            for (; ss != Qs.dom;) ss = wK(ss);
            ss = ss.nextSibling
          } else this.dom.insertBefore(Qs.dom, ss);
        for (; ss;) ss = wK(ss)
      }
      scrollMargin() {
        return !this.dom || this.container ? 0 : Math.max(0, this.top ? this.dom.getBoundingClientRect().bottom - Math.max(0, this.view.scrollDOM.getBoundingClientRect().top) : Math.min(innerHeight, this.view.scrollDOM.getBoundingClientRect().bottom) - this.dom.getBoundingClientRect().top)
      }
      syncClasses() {
        if (this.container && this.classes != this.view.themeClasses) {
          for (let ss of this.classes.split(" ")) ss && this.container.classList.remove(ss);
          for (let ss of (this.classes = this.view.themeClasses).split(" ")) ss && this.container.classList.add(ss)
        }
      }
    }

    function wK(ss) {
      let Qs = ss.nextSibling;
      return ss.remove(), Qs
    }
    const DK = Ts.p.define({
      enables: fK
    });

    function KK(ss, Qs) {
      let fs, ws = new Promise((ss => fs = ss)),
        Ds = ss => function(ss, Qs, fs) {
          let Ts = Qs.content ? Qs.content(ss, (() => Ks(null))) : null;
          if (!Ts) {
            if (Ts = (0, Hs.d)("form"), Qs.input) {
              let ss = (0, Hs.d)("input", Qs.input);
              /^(text|password|number|email|tel|url)$/.test(ss.type) && ss.classList.add("cm-textfield"), ss.name || (ss.name = "input"), Ts.appendChild((0, Hs.d)("label", (Qs.label || "") + ": ", ss))
            } else Ts.appendChild(document.createTextNode(Qs.label || ""));
            Ts.appendChild(document.createTextNode(" ")), Ts.appendChild((0, Hs.d)("button", {
              class: "cm-button",
              type: "submit"
            }, Qs.submitLabel || "OK"))
          }
          let ws = "FORM" == Ts.nodeName ? [Ts] : Ts.querySelectorAll("form");
          for (let ls = 0; ls < ws.length; ls++) {
            let ss = ws[ls];
            ss.addEventListener("keydown", (Qs => {
              27 == Qs.keyCode ? (Qs.preventDefault(), Ks(null)) : 13 == Qs.keyCode && (Qs.preventDefault(), Ks(ss))
            })), ss.addEventListener("submit", (Qs => {
              Qs.preventDefault(), Ks(ss)
            }))
          }
          let Ds = (0, Hs.d)("div", Ts, (0, Hs.d)("button", {
            onclick: () => Ks(null),
            "aria-label": ss.state.phrase("close"),
            class: "cm-dialog-close",
            type: "button"
          }, ["\xd7"]));
          Qs.class && (Ds.className = Qs.class);

          function Ks(Qs) {
            Ds.contains(Ds.ownerDocument.activeElement) && ss.focus(), fs(Qs)
          }
          return Ds.classList.add("cm-dialog"), {
            dom: Ds,
            top: Qs.top,
            mount: () => {
              if (Qs.focus) {
                let ss;
                ss = "string" == typeof Qs.focus ? Ts.querySelector(Qs.focus) : Ts.querySelector("input") || Ts.querySelector("button"), ss && "select" in ss ? ss.select() : ss && "focus" in ss && ss.focus()
              }
            }
          }
        }(ss, Qs, fs);
      ss.state.field(lK, !1) ? ss.dispatch({
        effects: FK.of(Ds)
      }) : ss.dispatch({
        effects: Ts.F.appendConfig.of(lK.init((() => [Ds])))
      });
      let Ks = vK.of(Ds);
      return {
        close: Ks,
        result: ws.then((Qs => ((ss.win.queueMicrotask || (Qs => ss.win.setTimeout(Qs, 10)))((() => {
          ss.state.field(lK).indexOf(Ds) > -1 && ss.dispatch({
            effects: Ks
          })
        })), Qs)))
      }
    }
    const lK = Ts.G.define({
        create: () => [],
        update(ss, Qs) {
          for (let fs of Qs.effects) fs.is(FK) ? ss = [fs.value].concat(ss) : fs.is(vK) && (ss = ss.filter((ss => ss != fs.value)));
          return ss
        },
        provide: ss => DK.computeN([ss], (Qs => Qs.field(ss)))
      }),
      FK = Ts.F.define(),
      vK = Ts.F.define();
    class UK extends Ts.C {
      compare(ss) {
        return this == ss || this.constructor == ss.constructor && this.eq(ss)
      }
      eq(ss) {
        return !1
      }
      destroy(ss) {}
    }
    UK.prototype.elementClass = "", UK.prototype.toDOM = void 0, UK.prototype.mapMode = Ts.r.TrackBefore, UK.prototype.startSide = UK.prototype.endSide = -1, UK.prototype.point = !0;
    const HK = Ts.p.define(),
      aK = Ts.p.define(),
      BK = {
        class: "",
        renderEmptyElements: !1,
        elementStyle: "",
        markers: () => Ts.A.empty,
        lineMarker: () => null,
        widgetMarker: () => null,
        lineMarkerChange: null,
        initialSpacer: null,
        updateSpacer: null,
        domEventHandlers: {},
        side: "before"
      },
      OK = Ts.p.define();

    function AK(ss) {
      return [yK(), OK.of({
        ...BK,
        ...ss
      })]
    }
    const MK = Ts.p.define({
      combine: ss => ss.some((ss => ss))
    });

    function yK(ss) {
      let Qs = [eK];
      return ss && !1 === ss.fixed && Qs.push(MK.of(!0)), Qs
    }
    const eK = oQ.fromClass(class {
      constructor(ss) {
        this.view = ss, this.domAfter = null, this.prevViewport = ss.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.gutters = ss.state.facet(OK).map((Qs => new GK(ss, Qs))), this.fixed = !ss.state.facet(MK);
        for (let Qs of this.gutters) "after" == Qs.config.side ? this.getDOMAfter().appendChild(Qs.dom) : this.dom.appendChild(Qs.dom);
        this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), ss.scrollDOM.insertBefore(this.dom, ss.contentDOM)
      }
      getDOMAfter() {
        return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domAfter.style.position = this.fixed ? "sticky" : "", this.view.scrollDOM.appendChild(this.domAfter)), this.domAfter
      }
      update(ss) {
        if (this.updateGutters(ss)) {
          let Qs = this.prevViewport,
            fs = ss.view.viewport,
            Ts = Math.min(Qs.to, fs.to) - Math.max(Qs.from, fs.from);
          this.syncGutters(Ts < .8 * (fs.to - fs.from))
        }
        if (ss.geometryChanged) {
          let ss = this.view.contentHeight / this.view.scaleY + "px";
          this.dom.style.minHeight = ss, this.domAfter && (this.domAfter.style.minHeight = ss)
        }
        this.view.state.facet(MK) != !this.fixed && (this.fixed = !this.fixed, this.dom.style.position = this.fixed ? "sticky" : "", this.domAfter && (this.domAfter.style.position = this.fixed ? "sticky" : "")), this.prevViewport = ss.view.viewport
      }
      syncGutters(ss) {
        let Qs = this.dom.nextSibling;
        ss && (this.dom.remove(), this.domAfter && this.domAfter.remove());
        let fs = Ts.A.iter(this.view.state.facet(HK), this.view.viewport.from),
          ws = [],
          Ds = this.gutters.map((ss => new cK(ss, this.view.viewport, -this.view.documentPadding.top)));
        for (let Ts of this.view.viewportLineBlocks)
          if (ws.length && (ws = []), Array.isArray(Ts.type)) {
            let ss = !0;
            for (let Qs of Ts.type)
              if (Qs.type == rs.Text && ss) {
                NK(fs, ws, Qs.from);
                for (let ss of Ds) ss.line(this.view, Qs, ws);
                ss = !1
              } else if (Qs.widget)
              for (let ss of Ds) ss.widget(this.view, Qs)
          } else if (Ts.type == rs.Text) {
          NK(fs, ws, Ts.from);
          for (let ss of Ds) ss.line(this.view, Ts, ws)
        } else if (Ts.widget)
          for (let ss of Ds) ss.widget(this.view, Ts);
        for (let Ts of Ds) Ts.finish();
        ss && (this.view.scrollDOM.insertBefore(this.dom, Qs), this.domAfter && this.view.scrollDOM.appendChild(this.domAfter))
      }
      updateGutters(ss) {
        let Qs = ss.startState.facet(OK),
          fs = ss.state.facet(OK),
          ws = ss.docChanged || ss.heightChanged || ss.viewportChanged || !Ts.A.eq(ss.startState.facet(HK), ss.state.facet(HK), ss.view.viewport.from, ss.view.viewport.to);
        if (Qs == fs)
          for (let Ts of this.gutters) Ts.update(ss) && (ws = !0);
        else {
          ws = !0;
          let Ts = [];
          for (let ws of fs) {
            let fs = Qs.indexOf(ws);
            fs < 0 ? Ts.push(new GK(this.view, ws)) : (this.gutters[fs].update(ss), Ts.push(this.gutters[fs]))
          }
          for (let ss of this.gutters) ss.dom.remove(), Ts.indexOf(ss) < 0 && ss.destroy();
          for (let ss of Ts) "after" == ss.config.side ? this.getDOMAfter().appendChild(ss.dom) : this.dom.appendChild(ss.dom);
          this.gutters = Ts
        }
        return ws
      }
      destroy() {
        for (let ss of this.gutters) ss.destroy();
        this.dom.remove(), this.domAfter && this.domAfter.remove()
      }
    }, {
      provide: ss => tw.scrollMargins.of((Qs => {
        let fs = Qs.plugin(ss);
        if (!fs || 0 == fs.gutters.length || !fs.fixed) return null;
        let Ts = fs.dom.offsetWidth * Qs.scaleX,
          ws = fs.domAfter ? fs.domAfter.offsetWidth * Qs.scaleX : 0;
        return Qs.textDirection == HQ.LTR ? {
          left: Ts,
          right: ws
        } : {
          right: Ts,
          left: ws
        }
      }))
    });

    function nK(ss) {
      return Array.isArray(ss) ? ss : [ss]
    }

    function NK(ss, Qs, fs) {
      for (; ss.value && ss.from <= fs;) ss.from == fs && Qs.push(ss.value), ss.next()
    }
    class cK {
      constructor(ss, Qs, fs) {
        this.gutter = ss, this.height = fs, this.i = 0, this.cursor = Ts.A.iter(ss.markers, Qs.from)
      }
      addElement(ss, Qs, fs) {
        let {
          gutter: Ts
        } = this, ws = (Qs.top - this.height) / ss.scaleY, Ds = Qs.height / ss.scaleY;
        if (this.i == Ts.elements.length) {
          let Qs = new jK(ss, Ds, ws, fs);
          Ts.elements.push(Qs), Ts.dom.appendChild(Qs.dom)
        } else Ts.elements[this.i].update(ss, Ds, ws, fs);
        this.height = Qs.bottom, this.i++
      }
      line(ss, Qs, fs) {
        let Ts = [];
        NK(this.cursor, Ts, Qs.from), fs.length && (Ts = Ts.concat(fs));
        let ws = this.gutter.config.lineMarker(ss, Qs, Ts);
        ws && Ts.unshift(ws);
        let Ds = this.gutter;
        (0 != Ts.length || Ds.config.renderEmptyElements) && this.addElement(ss, Qs, Ts)
      }
      widget(ss, Qs) {
        let fs = this.gutter.config.widgetMarker(ss, Qs.widget, Qs),
          Ts = fs ? [fs] : null;
        for (let ws of ss.state.facet(aK)) {
          let fs = ws(ss, Qs.widget, Qs);
          fs && (Ts || (Ts = [])).push(fs)
        }
        Ts && this.addElement(ss, Qs, Ts)
      }
      finish() {
        let ss = this.gutter;
        for (; ss.elements.length > this.i;) {
          let Qs = ss.elements.pop();
          ss.dom.removeChild(Qs.dom), Qs.destroy()
        }
      }
    }
    class GK {
      constructor(ss, Qs) {
        this.view = ss, this.config = Qs, this.elements = [], this.spacer = null, this.dom = document.createElement("div"), this.dom.className = "cm-gutter" + (this.config.class ? " " + this.config.class : "");
        for (let fs in Qs.domEventHandlers) this.dom.addEventListener(fs, (Ts => {
          let ws, Ds = Ts.target;
          if (Ds != this.dom && this.dom.contains(Ds)) {
            for (; Ds.parentNode != this.dom;) Ds = Ds.parentNode;
            let ss = Ds.getBoundingClientRect();
            ws = (ss.top + ss.bottom) / 2
          } else ws = Ts.clientY;
          let Ks = ss.lineBlockAtHeight(ws - ss.documentTop);
          Qs.domEventHandlers[fs](ss, Ks, Ts) && Ts.preventDefault()
        }));
        this.markers = nK(Qs.markers(ss)), Qs.initialSpacer && (this.spacer = new jK(ss, 0, 0, [Qs.initialSpacer(ss)]), this.dom.appendChild(this.spacer.dom), this.spacer.dom.style.cssText += "visibility: hidden; pointer-events: none")
      }
      update(ss) {
        let Qs = this.markers;
        if (this.markers = nK(this.config.markers(ss.view)), this.spacer && this.config.updateSpacer) {
          let Qs = this.config.updateSpacer(this.spacer.markers[0], ss);
          Qs != this.spacer.markers[0] && this.spacer.update(ss.view, 0, 0, [Qs])
        }
        let fs = ss.view.viewport;
        return !Ts.A.eq(this.markers, Qs, fs.from, fs.to) || !!this.config.lineMarkerChange && this.config.lineMarkerChange(ss)
      }
      destroy() {
        for (let ss of this.elements) ss.destroy()
      }
    }
    class jK {
      constructor(ss, Qs, fs, Ts) {
        this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement("div"), this.dom.className = "cm-gutterElement", this.update(ss, Qs, fs, Ts)
      }
      update(ss, Qs, fs, Ts) {
        this.height != Qs && (this.height = Qs, this.dom.style.height = Qs + "px"), this.above != fs && (this.dom.style.marginTop = (this.above = fs) ? fs + "px" : ""),
          function(ss, Qs) {
            if (ss.length != Qs.length) return !1;
            for (let fs = 0; fs < ss.length; fs++)
              if (!ss[fs].compare(Qs[fs])) return !1;
            return !0
          }(this.markers, Ts) || this.setMarkers(ss, Ts)
      }
      setMarkers(ss, Qs) {
        let fs = "cm-gutterElement",
          Ts = this.dom.firstChild;
        for (let ws = 0, Ds = 0;;) {
          let Ks = Ds,
            ls = ws < Qs.length ? Qs[ws++] : null,
            Fs = !1;
          if (ls) {
            let ss = ls.elementClass;
            ss && (fs += " " + ss);
            for (let Qs = Ds; Qs < this.markers.length; Qs++)
              if (this.markers[Qs].compare(ls)) {
                Ks = Qs, Fs = !0;
                break
              }
          } else Ks = this.markers.length;
          for (; Ds < Ks;) {
            let ss = this.markers[Ds++];
            if (ss.toDOM) {
              ss.destroy(Ts);
              let Qs = Ts.nextSibling;
              Ts.remove(), Ts = Qs
            }
          }
          if (!ls) break;
          ls.toDOM && (Fs ? Ts = Ts.nextSibling : this.dom.insertBefore(ls.toDOM(ss), Ts)), Fs && Ds++
        }
        this.dom.className = fs, this.markers = Qs
      }
      destroy() {
        this.setMarkers(null, [])
      }
    }
    const CK = Ts.p.define(),
      kK = Ts.p.define(),
      hK = Ts.p.define({
        combine: ss => (0, Ts.W)(ss, {
          formatNumber: String,
          domEventHandlers: {}
        }, {
          domEventHandlers(ss, Qs) {
            let fs = Object.assign({}, ss);
            for (let Ts in Qs) {
              let ss = fs[Ts],
                ws = Qs[Ts];
              fs[Ts] = ss ? (Qs, fs, Ts) => ss(Qs, fs, Ts) || ws(Qs, fs, Ts) : ws
            }
            return fs
          }
        })
      });
    class ZK extends UK {
      constructor(ss) {
        super(), this.number = ss
      }
      eq(ss) {
        return this.number == ss.number
      }
      toDOM() {
        return document.createTextNode(this.number)
      }
    }

    function LK(ss, Qs) {
      return ss.state.facet(hK).formatNumber(Qs, ss.state)
    }
    const dK = OK.compute([hK], (ss => ({
      class: "cm-lineNumbers",
      renderEmptyElements: !1,
      markers: ss => ss.state.facet(CK),
      lineMarker: (ss, Qs, fs) => fs.some((ss => ss.toDOM)) ? null : new ZK(LK(ss, ss.state.doc.lineAt(Qs.from).number)),
      widgetMarker: (ss, Qs, fs) => {
        for (let Ts of ss.state.facet(kK)) {
          let ws = Ts(ss, Qs, fs);
          if (ws) return ws
        }
        return null
      },
      lineMarkerChange: ss => ss.startState.facet(hK) != ss.state.facet(hK),
      initialSpacer: ss => new ZK(LK(ss, JK(ss.state.doc.lines))),
      updateSpacer(ss, Qs) {
        let fs = LK(Qs.view, JK(Qs.view.state.doc.lines));
        return fs == ss.number ? ss : new ZK(fs)
      },
      domEventHandlers: ss.facet(hK).domEventHandlers,
      side: "before"
    })));

    function tK() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [hK.of(ss), yK(), dK]
    }

    function JK(ss) {
      let Qs = 9;
      for (; Qs < ss;) Qs = 10 * Qs + 9;
      return Qs
    }
    const rK = new class extends UK {
        constructor() {
          super(...arguments), this.elementClass = "cm-activeLineGutter"
        }
      },
      uK = HK.compute(["selection"], (ss => {
        let Qs = [],
          fs = -1;
        for (let Ts of ss.selection.DM) {
          let ws = ss.doc.lineAt(Ts.head).from;
          ws > fs && (fs = ws, Qs.push(rK.range(ws)))
        }
        return Ts.A.of(Qs)
      }));

    function IK() {
      return uK
    }
  },
  54178: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ts,
      f: () => Bs,
      j: () => Ks,
      l: () => Us,
      m: () => vs,
      o: () => Is,
      r: () => xs,
      u: () => ps,
      x: () => Os
    });
    const Ts = 1024;
    let ws = 0;
    class Ds {
      constructor(ss, Qs) {
        this.from = ss, this.to = Qs
      }
    }
    class Ks {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.id = ws++, this.perNode = !!ss.perNode, this.deserialize = ss.deserialize || (() => {
          throw new Error("This node type doesn't define a deserialize function")
        }), this.combine = ss.combine || null
      }
      add(ss) {
        if (this.perNode) throw new RangeError("Can't add per-node props to node types");
        return "function" != typeof ss && (ss = vs.match(ss)), Qs => {
          let fs = ss(Qs);
          return void 0 === fs ? null : [this, fs]
        }
      }
    }
    Ks.closedBy = new Ks({
      deserialize: ss => ss.split(" ")
    }), Ks.openedBy = new Ks({
      deserialize: ss => ss.split(" ")
    }), Ks.group = new Ks({
      deserialize: ss => ss.split(" ")
    }), Ks.isolate = new Ks({
      deserialize: ss => {
        if (ss && "rtl" != ss && "ltr" != ss && "auto" != ss) throw new RangeError("Invalid value for isolate: " + ss);
        return ss || "auto"
      }
    }), Ks.contextHash = new Ks({
      perNode: !0
    }), Ks.lookAhead = new Ks({
      perNode: !0
    }), Ks.mounted = new Ks({
      perNode: !0
    });
    class ls {
      constructor(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.tree = ss, this.overlay = Qs, this.parser = fs, this.bracketed = Ts
      }
      static get(ss) {
        return ss && ss.props && ss.props[Ks.mounted.id]
      }
    }
    const Fs = Object.create(null);
    class vs {
      constructor(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.name = ss, this.props = Qs, this.id = fs, this.flags = Ts
      }
      static define(ss) {
        let Qs = ss.props && ss.props.length ? Object.create(null) : Fs,
          fs = (ss.top ? 1 : 0) | (ss.skipped ? 2 : 0) | (ss.error ? 4 : 0) | (null == ss.name ? 8 : 0),
          Ts = new vs(ss.name || "", Qs, ss.id, fs);
        if (ss.props)
          for (let ws of ss.props)
            if (Array.isArray(ws) || (ws = ws(Ts)), ws) {
              if (ws[0].perNode) throw new RangeError("Can't store a per-node prop on a node type");
              Qs[ws[0].id] = ws[1]
            } return Ts
      }
      prop(ss) {
        return this.props[ss.id]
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
      is(ss) {
        if ("string" == typeof ss) {
          if (this.name == ss) return !0;
          let Qs = this.prop(Ks.group);
          return !!Qs && Qs.indexOf(ss) > -1
        }
        return this.id == ss
      }
      static match(ss) {
        let Qs = Object.create(null);
        for (let fs in ss)
          for (let Ts of fs.split(" ")) Qs[Ts] = ss[fs];
        return ss => {
          for (let fs = ss.prop(Ks.group), Ts = -1; Ts < (fs ? fs.length : 0); Ts++) {
            let ws = Qs[Ts < 0 ? ss.name : fs[Ts]];
            if (ws) return ws
          }
        }
      }
    }
    vs.none = new vs("", Object.create(null), 0, 8);
    class Us {
      constructor(ss) {
        this.types = ss;
        for (let Qs = 0; Qs < ss.length; Qs++)
          if (ss[Qs].id != Qs) throw new RangeError("Node type ids should correspond to array positions when creating a node set")
      }
      extend() {
        let ss = [];
        for (var Qs = arguments.length, fs = new Array(Qs), Ts = 0; Ts < Qs; Ts++) fs[Ts] = arguments[Ts];
        for (let ws of this.types) {
          let Qs = null;
          for (let ss of fs) {
            let fs = ss(ws);
            if (fs) {
              Qs || (Qs = Object.assign({}, ws.props));
              let ss = fs[1],
                Ts = fs[0];
              Ts.combine && Ts.id in Qs && (ss = Ts.combine(Qs[Ts.id], ss)), Qs[Ts.id] = ss
            }
          }
          ss.push(Qs ? new vs(ws.name, Qs, ws.id, ws.flags) : ws)
        }
        return new Us(ss)
      }
    }
    const Hs = new WeakMap,
      as = new WeakMap;
    var Bs;
    ! function(ss) {
      ss[ss.ExcludeBuffers = 1] = "ExcludeBuffers", ss[ss.IncludeAnonymous = 2] = "IncludeAnonymous", ss[ss.IgnoreMounts = 4] = "IgnoreMounts", ss[ss.IgnoreOverlays = 8] = "IgnoreOverlays", ss[ss.EnterBracketed = 16] = "EnterBracketed"
    }(Bs || (Bs = {}));
    class Os {
      constructor(ss, Qs, fs, Ts, ws) {
        if (this.type = ss, this.children = Qs, this.positions = fs, this.length = Ts, this.props = null, ws && ws.length) {
          this.props = Object.create(null);
          for (let [ss, Qs] of ws) this.props["number" == typeof ss ? ss : ss.id] = Qs
        }
      }
      toString() {
        let ss = ls.get(this);
        if (ss && !ss.overlay) return ss.tree.toString();
        let Qs = "";
        for (let fs of this.children) {
          let ss = fs.toString();
          ss && (Qs && (Qs += ","), Qs += ss)
        }
        return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (Qs.length ? "(" + Qs + ")" : "") : Qs
      }
      cursor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return new Ls(this.topNode, ss)
      }
      cursorAt(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          fs = Hs.get(this) || this.topNode,
          Ts = new Ls(fs);
        return Ts.moveTo(ss, Qs), Hs.set(this, Ts._tree), Ts
      }
      get topNode() {
        return new Ns(this, 0, 0, null)
      }
      resolve(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          fs = es(Hs.get(this) || this.topNode, ss, Qs, !1);
        return Hs.set(this, fs), fs
      }
      resolveInner(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          fs = es(as.get(this) || this.topNode, ss, Qs, !0);
        return as.set(this, fs), fs
      }
      resolveStack(ss) {
        return function(ss, Qs, fs) {
          let Ts = ss.resolveInner(Qs, fs),
            ws = null;
          for (let Ds = Ts instanceof Ns ? Ts : Ts.context.parent; Ds; Ds = Ds.parent)
            if (Ds.index < 0) {
              let ss = Ds.parent;
              (ws || (ws = [Ts])).push(ss.resolve(Qs, fs)), Ds = ss
            } else {
              let ss = ls.get(Ds.tree);
              if (ss && ss.overlay && ss.overlay[0].from <= Qs && ss.overlay[ss.overlay.length - 1].to >= Qs) {
                let Ks = new Ns(ss.tree, ss.overlay[0].from + Ds.from, -1, Ds);
                (ws || (ws = [Ts])).push(es(Ks, Qs, fs, !1))
              }
            } return ws ? hs(ws) : Ts
        }(this, ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0)
      }
      iterate(ss) {
        let {
          enter: Qs,
          leave: fs,
          from: Ts = 0,
          to: ws = this.length
        } = ss, Ds = ss.mode || 0, Ks = (Ds & Bs.IncludeAnonymous) > 0;
        for (let ls = this.cursor(Ds | Bs.IncludeAnonymous);;) {
          let ss = !1;
          if (ls.from <= ws && ls.to >= Ts && (!Ks && ls.type.isAnonymous || !1 !== Qs(ls))) {
            if (ls.firstChild()) continue;
            ss = !0
          }
          for (; ss && fs && (Ks || !ls.type.isAnonymous) && fs(ls), !ls.nextSibling();) {
            if (!ls.parent()) return;
            ss = !0
          }
        }
      }
      prop(ss) {
        return ss.perNode ? this.props ? this.props[ss.id] : void 0 : this.type.prop(ss)
      }
      get propValues() {
        let ss = [];
        if (this.props)
          for (let Qs in this.props) ss.push([+Qs, this.props[Qs]]);
        return ss
      }
      balance() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return this.children.length <= 8 ? this : us(vs.none, this.children, this.positions, 0, this.children.length, 0, this.length, ((ss, Qs, fs) => new Os(this.type, ss, Qs, fs, this.propValues)), ss.makeTree || ((ss, Qs, fs) => new Os(vs.none, ss, Qs, fs)))
      }
      static build(ss) {
        return function(ss) {
          var Qs;
          let {
            buffer: fs,
            nodeSet: ws,
            maxBufferLength: Ds = Ts,
            reused: ls = [],
            minRepeatType: Fs = ws.types.length
          } = ss, vs = Array.isArray(fs) ? new As(fs, fs.length) : fs, Us = ws.types, Hs = 0, as = 0;

          function Bs(ss, Qs, fs, Ts, Ks, Os) {
            let {
              id: As,
              start: Cs,
              end: ks,
              size: hs
            } = vs, Zs = as, Ls = Hs;
            if (hs < 0) {
              if (vs.next(), -1 == hs) {
                let Qs = ls[As];
                return fs.push(Qs), void Ts.push(Cs - ss)
              }
              if (-3 == hs) return void(Hs = As);
              if (-4 == hs) return void(as = As);
              throw new RangeError(`Unrecognized record size: ${hs}`)
            }
            let ds, ts, rs = Us[As],
              Is = Cs - ss;
            if (ks - Cs <= Ds && (ts = cs(vs.pos - Qs, Ks))) {
              let Qs = new Uint16Array(ts.size - ts.skip),
                fs = vs.pos - ts.size,
                Ts = Qs.length;
              for (; vs.pos > fs;) Ts = Gs(ts.start, Qs, Ts);
              ds = new Ms(Qs, ks - ts.start, ws), Is = ts.start - ss
            } else {
              let ss = vs.pos - hs;
              vs.next();
              let Qs = [],
                fs = [],
                Ts = As >= Fs ? As : -1,
                ws = 0,
                Ks = ks;
              for (; vs.pos > ss;) Ts >= 0 && vs.id == Ts && vs.size >= 0 ? (vs.end <= Ks - Ds && (ns(Qs, fs, Cs, ws, vs.end, Ks, Ts, Zs, Ls), ws = Qs.length, Ks = vs.end), vs.next()) : Os > 2500 ? ys(Cs, ss, Qs, fs) : Bs(Cs, ss, Qs, fs, Ts, Os + 1);
              if (Ts >= 0 && ws > 0 && ws < Qs.length && ns(Qs, fs, Cs, ws, Cs, Ks, Ts, Zs, Ls), Qs.reverse(), fs.reverse(), Ts > -1 && ws > 0) {
                let ss = es(rs, Ls);
                ds = us(rs, Qs, fs, 0, Qs.length, 0, ks - Cs, ss, ss)
              } else ds = Ns(rs, Qs, fs, ks - Cs, Zs - ks, Ls)
            }
            fs.push(ds), Ts.push(Is)
          }

          function ys(ss, Qs, fs, Ts) {
            let Ks = [],
              ls = 0,
              Fs = -1;
            for (; vs.pos > Qs;) {
              let {
                id: ss,
                start: Qs,
                end: fs,
                size: Ts
              } = vs;
              if (Ts > 4) vs.next();
              else {
                if (Fs > -1 && Qs < Fs) break;
                Fs < 0 && (Fs = fs - Ds), Ks.push(ss, Qs, fs), ls++, vs.next()
              }
            }
            if (ls) {
              let Qs = new Uint16Array(4 * ls),
                Ds = Ks[Ks.length - 2];
              for (let ss = Ks.length - 3, fs = 0; ss >= 0; ss -= 3) Qs[fs++] = Ks[ss], Qs[fs++] = Ks[ss + 1] - Ds, Qs[fs++] = Ks[ss + 2] - Ds, Qs[fs++] = fs;
              fs.push(new Ms(Qs, Ks[2] - Ds, ws)), Ts.push(Ds - ss)
            }
          }

          function es(ss, Qs) {
            return (fs, Ts, ws) => {
              let Ds, ls, Fs = 0,
                vs = fs.length - 1;
              if (vs >= 0 && (Ds = fs[vs]) instanceof Os) {
                if (!vs && Ds.type == ss && Ds.length == ws) return Ds;
                (ls = Ds.prop(Ks.lookAhead)) && (Fs = Ts[vs] + Ds.length + ls)
              }
              return Ns(ss, fs, Ts, ws, Fs, Qs)
            }
          }

          function ns(ss, Qs, fs, Ts, Ds, Ks, ls, Fs, vs) {
            let Us = [],
              Hs = [];
            for (; ss.length > Ts;) Us.push(ss.pop()), Hs.push(Qs.pop() + fs - Ds);
            ss.push(Ns(ws.types[ls], Us, Hs, Ks - Ds, Fs - Ks, vs)), Qs.push(Ds - fs)
          }

          function Ns(ss, Qs, fs, Ts, ws, Ds, ls) {
            if (Ds) {
              let ss = [Ks.contextHash, Ds];
              ls = ls ? [ss].concat(ls) : [ss]
            }
            if (ws > 25) {
              let ss = [Ks.lookAhead, ws];
              ls = ls ? [ss].concat(ls) : [ss]
            }
            return new Os(ss, Qs, fs, Ts, ls)
          }

          function cs(ss, Qs) {
            let fs = vs.fork(),
              Ts = 0,
              ws = 0,
              Ks = 0,
              ls = fs.end - Ds,
              Us = {
                size: 0,
                start: 0,
                skip: 0
              };
            ss: for (let Ds = fs.pos - ss; fs.pos > Ds;) {
              let ss = fs.size;
              if (fs.id == Qs && ss >= 0) {
                Us.size = Ts, Us.start = ws, Us.skip = Ks, Ks += 4, Ts += 4, fs.next();
                continue
              }
              let vs = fs.pos - ss;
              if (ss < 0 || vs < Ds || fs.start < ls) break;
              let Hs = fs.id >= Fs ? 4 : 0,
                as = fs.start;
              for (fs.next(); fs.pos > vs;) {
                if (fs.size < 0) {
                  if (-3 != fs.size && -4 != fs.size) break ss;
                  Hs += 4
                } else fs.id >= Fs && (Hs += 4);
                fs.next()
              }
              ws = as, Ts += ss, Ks += Hs
            }
            return (Qs < 0 || Ts == ss) && (Us.size = Ts, Us.start = ws, Us.skip = Ks), Us.size > 4 ? Us : void 0
          }

          function Gs(ss, Qs, fs) {
            let {
              id: Ts,
              start: ws,
              end: Ds,
              size: Ks
            } = vs;
            if (vs.next(), Ks >= 0 && Ts < Fs) {
              let ls = fs;
              if (Ks > 4) {
                let Ts = vs.pos - (Ks - 4);
                for (; vs.pos > Ts;) fs = Gs(ss, Qs, fs)
              }
              Qs[--fs] = ls, Qs[--fs] = Ds - ss, Qs[--fs] = ws - ss, Qs[--fs] = Ts
            } else - 3 == Ks ? Hs = Ts : -4 == Ks && (as = Ts);
            return fs
          }
          let Cs = [],
            ks = [];
          for (; vs.pos > 0;) Bs(ss.start || 0, ss.bufferStart || 0, Cs, ks, -1, 0);
          let hs = null !== (Qs = ss.length) && void 0 !== Qs ? Qs : Cs.length ? ks[0] + Cs[0].length : 0;
          return new Os(Us[ss.topID], Cs.reverse(), ks.reverse(), hs)
        }(ss)
      }
    }
    Os.empty = new Os(vs.none, [], [], 0);
    class As {
      constructor(ss, Qs) {
        this.buffer = ss, this.index = Qs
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
        return new As(this.buffer, this.index)
      }
    }
    class Ms {
      constructor(ss, Qs, fs) {
        this.buffer = ss, this.length = Qs, this.set = fs
      }
      get type() {
        return vs.none
      }
      toString() {
        let ss = [];
        for (let Qs = 0; Qs < this.buffer.length;) ss.push(this.childString(Qs)), Qs = this.buffer[Qs + 3];
        return ss.join(",")
      }
      childString(ss) {
        let Qs = this.buffer[ss],
          fs = this.buffer[ss + 3],
          Ts = this.set.types[Qs],
          ws = Ts.name;
        if (/\W/.test(ws) && !Ts.isError && (ws = JSON.stringify(ws)), fs == (ss += 4)) return ws;
        let Ds = [];
        for (; ss < fs;) Ds.push(this.childString(ss)), ss = this.buffer[ss + 3];
        return ws + "(" + Ds.join(",") + ")"
      }
      findChild(ss, Qs, fs, Ts, ws) {
        let {
          buffer: Ds
        } = this, Ks = -1;
        for (let ls = ss; ls != Qs && !(ys(ws, Ts, Ds[ls + 1], Ds[ls + 2]) && (Ks = ls, fs > 0)); ls = Ds[ls + 3]);
        return Ks
      }
      slice(ss, Qs, fs) {
        let Ts = this.buffer,
          ws = new Uint16Array(Qs - ss),
          Ds = 0;
        for (let Ks = ss, ls = 0; Ks < Qs;) {
          ws[ls++] = Ts[Ks++], ws[ls++] = Ts[Ks++] - fs;
          let Qs = ws[ls++] = Ts[Ks++] - fs;
          ws[ls++] = Ts[Ks++] - ss, Ds = Math.max(Ds, Qs)
        }
        return new Ms(ws, Ds, this.set)
      }
    }

    function ys(ss, Qs, fs, Ts) {
      switch (ss) {
        case -2:
          return fs < Qs;
        case -1:
          return Ts >= Qs && fs < Qs;
        case 0:
          return fs < Qs && Ts > Qs;
        case 1:
          return fs <= Qs && Ts > Qs;
        case 2:
          return Ts > Qs;
        case 4:
          return !0
      }
    }

    function es(ss, Qs, fs, Ts) {
      for (var ws; ss.from == ss.to || (fs < 1 ? ss.from >= Qs : ss.from > Qs) || (fs > -1 ? ss.to <= Qs : ss.to < Qs);) {
        let Qs = !Ts && ss instanceof Ns && ss.index < 0 ? null : ss.parent;
        if (!Qs) return ss;
        ss = Qs
      }
      let Ds = Ts ? 0 : Bs.IgnoreOverlays;
      if (Ts)
        for (let Ks = ss, ls = Ks.parent; ls; Ks = ls, ls = Ks.parent) Ks instanceof Ns && Ks.index < 0 && (null === (ws = ls.enter(Qs, fs, Ds)) || void 0 === ws ? void 0 : ws.from) != Ks.from && (ss = ls);
      for (;;) {
        let Ts = ss.enter(Qs, fs, Ds);
        if (!Ts) return ss;
        ss = Ts
      }
    }
    class ns {
      cursor() {
        return new Ls(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)
      }
      getChild(ss) {
        let Qs = cs(this, ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null);
        return Qs.length ? Qs[0] : null
      }
      getChildren(ss) {
        return cs(this, ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
      }
      resolve(ss) {
        return es(this, ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !1)
      }
      resolveInner(ss) {
        return es(this, ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !0)
      }
      matchContext(ss) {
        return Gs(this.parent, ss)
      }
      enterUnfinishedNodesBefore(ss) {
        let Qs = this.childBefore(ss),
          fs = this;
        for (; Qs;) {
          let ss = Qs.lastChild;
          if (!ss || ss.to != Qs.to) break;
          ss.type.isError && ss.from == ss.to ? (fs = Qs, Qs = ss.prevSibling) : Qs = ss
        }
        return fs
      }
      get node() {
        return this
      }
      get next() {
        return this.parent
      }
    }
    class Ns extends ns {
      constructor(ss, Qs, fs, Ts) {
        super(), this._tree = ss, this.from = Qs, this.index = fs, this._parent = Ts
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
      nextChild(ss, Qs, fs, Ts) {
        let ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        for (let Ds = this;;) {
          for (let {
              children: Ks,
              positions: Fs
            } = Ds._tree, vs = Qs > 0 ? Ks.length : -1; ss != vs; ss += Qs) {
            let vs, Us = Ks[ss],
              Hs = Fs[ss] + Ds.from;
            if (ws & Bs.EnterBracketed && Us instanceof Os && (vs = ls.get(Us)) && !vs.overlay && vs.bracketed && fs >= Hs && fs <= Hs + Us.length || ys(Ts, fs, Hs, Hs + Us.length))
              if (Us instanceof Ms) {
                if (ws & Bs.ExcludeBuffers) continue;
                let Ks = Us.findChild(0, Us.buffer.length, Qs, fs - Hs, Ts);
                if (Ks > -1) return new ks(new Cs(Ds, Us, ss, Hs), null, Ks)
              } else if (ws & Bs.IncludeAnonymous || !Us.type.isAnonymous || ds(Us)) {
              let Ks;
              if (!(ws & Bs.IgnoreMounts) && (Ks = ls.get(Us)) && !Ks.overlay) return new Ns(Ks.tree, Hs, ss, Ds);
              let Fs = new Ns(Us, Hs, ss, Ds);
              return ws & Bs.IncludeAnonymous || !Fs.type.isAnonymous ? Fs : Fs.nextChild(Qs < 0 ? Us.children.length - 1 : 0, Qs, fs, Ts, ws)
            }
          }
          if (ws & Bs.IncludeAnonymous || !Ds.type.isAnonymous) return null;
          if (ss = Ds.index >= 0 ? Ds.index + Qs : Qs < 0 ? -1 : Ds._parent._tree.children.length, Ds = Ds._parent, !Ds) return null
        }
      }
      get firstChild() {
        return this.nextChild(0, 1, 0, 4)
      }
      get lastChild() {
        return this.nextChild(this._tree.children.length - 1, -1, 0, 4)
      }
      childAfter(ss) {
        return this.nextChild(0, 1, ss, 2)
      }
      childBefore(ss) {
        return this.nextChild(this._tree.children.length - 1, -1, ss, -2)
      }
      prop(ss) {
        return this._tree.prop(ss)
      }
      enter(ss, Qs) {
        let fs, Ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (!(Ts & Bs.IgnoreOverlays) && (fs = ls.get(this._tree)) && fs.overlay) {
          let ws = ss - this.from,
            Ds = Ts & Bs.EnterBracketed && fs.bracketed;
          for (let {
              from: ss,
              to: Ts
            }
            of fs.overlay)
            if ((Qs > 0 || Ds ? ss <= ws : ss < ws) && (Qs < 0 || Ds ? Ts >= ws : Ts > ws)) return new Ns(fs.tree, fs.overlay[0].from + this.from, -1, this)
        }
        return this.nextChild(0, 1, ss, Qs, Ts)
      }
      nextSignificantParent() {
        let ss = this;
        for (; ss.type.isAnonymous && ss._parent;) ss = ss._parent;
        return ss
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

    function cs(ss, Qs, fs, Ts) {
      let ws = ss.cursor(),
        Ds = [];
      if (!ws.firstChild()) return Ds;
      if (null != fs)
        for (let Ks = !1; !Ks;)
          if (Ks = ws.type.is(fs), !ws.nextSibling()) return Ds;
      for (;;) {
        if (null != Ts && ws.type.is(Ts)) return Ds;
        if (ws.type.is(Qs) && Ds.push(ws.node), !ws.nextSibling()) return null == Ts ? Ds : []
      }
    }

    function Gs(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Qs.length - 1;
      for (let Ts = ss; fs >= 0; Ts = Ts.parent) {
        if (!Ts) return !1;
        if (!Ts.type.isAnonymous) {
          if (Qs[fs] && Qs[fs] != Ts.name) return !1;
          fs--
        }
      }
      return !0
    }
    class Cs {
      constructor(ss, Qs, fs, Ts) {
        this.parent = ss, this.buffer = Qs, this.index = fs, this.start = Ts
      }
    }
    class ks extends ns {
      get name() {
        return this.type.name
      }
      get from() {
        return this.context.start + this.context.buffer.buffer[this.index + 1]
      }
      get to() {
        return this.context.start + this.context.buffer.buffer[this.index + 2]
      }
      constructor(ss, Qs, fs) {
        super(), this.context = ss, this._parent = Qs, this.index = fs, this.type = ss.buffer.set.types[ss.buffer.buffer[fs]]
      }
      child(ss, Qs, fs) {
        let {
          buffer: Ts
        } = this.context, ws = Ts.findChild(this.index + 4, Ts.buffer[this.index + 3], ss, Qs - this.context.start, fs);
        return ws < 0 ? null : new ks(this.context, this, ws)
      }
      get firstChild() {
        return this.child(1, 0, 4)
      }
      get lastChild() {
        return this.child(-1, 0, 4)
      }
      childAfter(ss) {
        return this.child(1, ss, 2)
      }
      childBefore(ss) {
        return this.child(-1, ss, -2)
      }
      prop(ss) {
        return this.type.prop(ss)
      }
      enter(ss, Qs) {
        if ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0) & Bs.ExcludeBuffers) return null;
        let {
          buffer: fs
        } = this.context, Ts = fs.findChild(this.index + 4, fs.buffer[this.index + 3], Qs > 0 ? 1 : -1, ss - this.context.start, Qs);
        return Ts < 0 ? null : new ks(this.context, this, Ts)
      }
      get parent() {
        return this._parent || this.context.parent.nextSignificantParent()
      }
      externalSibling(ss) {
        return this._parent ? null : this.context.parent.nextChild(this.context.index + ss, ss, 0, 4)
      }
      get nextSibling() {
        let {
          buffer: ss
        } = this.context, Qs = ss.buffer[this.index + 3];
        return Qs < (this._parent ? ss.buffer[this._parent.index + 3] : ss.buffer.length) ? new ks(this.context, this._parent, Qs) : this.externalSibling(1)
      }
      get prevSibling() {
        let {
          buffer: ss
        } = this.context, Qs = this._parent ? this._parent.index + 4 : 0;
        return this.index == Qs ? this.externalSibling(-1) : new ks(this.context, this._parent, ss.findChild(Qs, this.index, -1, 0, 4))
      }
      get tree() {
        return null
      }
      toTree() {
        let ss = [],
          Qs = [],
          {
            buffer: fs
          } = this.context,
          Ts = this.index + 4,
          ws = fs.buffer[this.index + 3];
        if (ws > Ts) {
          let Ds = fs.buffer[this.index + 1];
          ss.push(fs.slice(Ts, ws, Ds)), Qs.push(0)
        }
        return new Os(this.type, ss, Qs, this.to - this.from)
      }
      toString() {
        return this.context.buffer.childString(this.index)
      }
    }

    function hs(ss) {
      if (!ss.length) return null;
      let Qs = 0,
        fs = ss[0];
      for (let Ds = 1; Ds < ss.length; Ds++) {
        let Ts = ss[Ds];
        (Ts.from > fs.from || Ts.to < fs.to) && (fs = Ts, Qs = Ds)
      }
      let Ts = fs instanceof Ns && fs.index < 0 ? null : fs.parent,
        ws = ss.slice();
      return Ts ? ws[Qs] = Ts : ws.splice(Qs, 1), new Zs(ws, fs)
    }
    class Zs {
      constructor(ss, Qs) {
        this.heads = ss, this.node = Qs
      }
      get next() {
        return hs(this.heads)
      }
    }
    class Ls {
      get name() {
        return this.type.name
      }
      constructor(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = Qs & ~Bs.EnterBracketed, ss instanceof Ns) this.yieldNode(ss);
        else {
          this._tree = ss.context.parent, this.buffer = ss.context;
          for (let Qs = ss._parent; Qs; Qs = Qs._parent) this.stack.unshift(Qs.index);
          this.bufferNode = ss, this.yieldBuf(ss.index)
        }
      }
      yieldNode(ss) {
        return !!ss && (this._tree = ss, this.type = ss.type, this.from = ss.from, this.to = ss.to, !0)
      }
      yieldBuf(ss, Qs) {
        this.index = ss;
        let {
          start: fs,
          buffer: Ts
        } = this.buffer;
        return this.type = Qs || Ts.set.types[Ts.buffer[ss]], this.from = fs + Ts.buffer[ss + 1], this.to = fs + Ts.buffer[ss + 2], !0
      }
      yield(ss) {
        return !!ss && (ss instanceof Ns ? (this.buffer = null, this.yieldNode(ss)) : (this.buffer = ss.context, this.yieldBuf(ss.index, ss.type)))
      }
      toString() {
        return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString()
      }
      enterChild(ss, Qs, fs) {
        if (!this.buffer) return this.yield(this._tree.nextChild(ss < 0 ? this._tree._tree.children.length - 1 : 0, ss, Qs, fs, this.mode));
        let {
          buffer: Ts
        } = this.buffer, ws = Ts.findChild(this.index + 4, Ts.buffer[this.index + 3], ss, Qs - this.buffer.start, fs);
        return !(ws < 0) && (this.stack.push(this.index), this.yieldBuf(ws))
      }
      firstChild() {
        return this.enterChild(1, 0, 4)
      }
      lastChild() {
        return this.enterChild(-1, 0, 4)
      }
      childAfter(ss) {
        return this.enterChild(1, ss, 2)
      }
      childBefore(ss) {
        return this.enterChild(-1, ss, -2)
      }
      enter(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.mode;
        return this.buffer ? !(fs & Bs.ExcludeBuffers) && this.enterChild(1, ss, Qs) : this.yield(this._tree.enter(ss, Qs, fs))
      }
      parent() {
        if (!this.buffer) return this.yieldNode(this.mode & Bs.IncludeAnonymous ? this._tree._parent : this._tree.parent);
        if (this.stack.length) return this.yieldBuf(this.stack.pop());
        let ss = this.mode & Bs.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
        return this.buffer = null, this.yieldNode(ss)
      }
      sibling(ss) {
        if (!this.buffer) return !!this._tree._parent && this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + ss, ss, 0, 4, this.mode));
        let {
          buffer: Qs
        } = this.buffer, fs = this.stack.length - 1;
        if (ss < 0) {
          let ss = fs < 0 ? 0 : this.stack[fs] + 4;
          if (this.index != ss) return this.yieldBuf(Qs.findChild(ss, this.index, -1, 0, 4))
        } else {
          let ss = Qs.buffer[this.index + 3];
          if (ss < (fs < 0 ? Qs.buffer.length : Qs.buffer[this.stack[fs] + 3])) return this.yieldBuf(ss)
        }
        return fs < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + ss, ss, 0, 4, this.mode))
      }
      nextSibling() {
        return this.sibling(1)
      }
      prevSibling() {
        return this.sibling(-1)
      }
      atLastNode(ss) {
        let Qs, fs, {
          buffer: Ts
        } = this;
        if (Ts) {
          if (ss > 0) {
            if (this.index < Ts.buffer.buffer.length) return !1
          } else
            for (let ss = 0; ss < this.index; ss++)
              if (Ts.buffer.buffer[ss + 3] < this.index) return !1;
          ({
            index: Qs,
            parent: fs
          } = Ts)
        } else({
          index: Qs,
          _parent: fs
        } = this._tree);
        for (; fs;
          ({
            index: Qs,
            _parent: fs
          } = fs))
          if (Qs > -1)
            for (let Ts = Qs + ss, ws = ss < 0 ? -1 : fs._tree.children.length; Ts != ws; Ts += ss) {
              let ss = fs._tree.children[Ts];
              if (this.mode & Bs.IncludeAnonymous || ss instanceof Ms || !ss.type.isAnonymous || ds(ss)) return !1
            }
        return !0
      }
      move(ss, Qs) {
        if (Qs && this.enterChild(ss, 0, 4)) return !0;
        for (;;) {
          if (this.sibling(ss)) return !0;
          if (this.atLastNode(ss) || !this.parent()) return !1
        }
      }
      next() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(1, ss)
      }
      prev() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(-1, ss)
      }
      moveTo(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        for (;
          (this.from == this.to || (Qs < 1 ? this.from >= ss : this.from > ss) || (Qs > -1 ? this.to <= ss : this.to < ss)) && this.parent(););
        for (; this.enterChild(1, ss, Qs););
        return this
      }
      get node() {
        if (!this.buffer) return this._tree;
        let ss = this.bufferNode,
          Qs = null,
          fs = 0;
        if (ss && ss.context == this.buffer) ss: for (let Ts = this.index, ws = this.stack.length; ws >= 0;) {
          for (let Ds = ss; Ds; Ds = Ds._parent)
            if (Ds.index == Ts) {
              if (Ts == this.index) return Ds;
              Qs = Ds, fs = ws + 1;
              break ss
            } Ts = this.stack[--ws]
        }
        for (let Ts = fs; Ts < this.stack.length; Ts++) Qs = new ks(this.buffer, Qs, this.stack[Ts]);
        return this.bufferNode = new ks(this.buffer, Qs, this.index)
      }
      get tree() {
        return this.buffer ? null : this._tree._tree
      }
      iterate(ss, Qs) {
        for (let fs = 0;;) {
          let Ts = !1;
          if (this.type.isAnonymous || !1 !== ss(this)) {
            if (this.firstChild()) {
              fs++;
              continue
            }
            this.type.isAnonymous || (Ts = !0)
          }
          for (;;) {
            if (Ts && Qs && Qs(this), Ts = this.type.isAnonymous, !fs) return;
            if (this.nextSibling()) break;
            this.parent(), fs--, Ts = !0
          }
        }
      }
      matchContext(ss) {
        if (!this.buffer) return Gs(this.node.parent, ss);
        let {
          buffer: Qs
        } = this.buffer, {
          types: fs
        } = Qs.set;
        for (let Ts = ss.length - 1, ws = this.stack.length - 1; Ts >= 0; ws--) {
          if (ws < 0) return Gs(this._tree, ss, Ts);
          let Ds = fs[Qs.buffer[this.stack[ws]]];
          if (!Ds.isAnonymous) {
            if (ss[Ts] && ss[Ts] != Ds.name) return !1;
            Ts--
          }
        }
        return !0
      }
    }

    function ds(ss) {
      return ss.children.some((ss => ss instanceof Ms || !ss.type.isAnonymous || ds(ss)))
    }
    const ts = new WeakMap;

    function rs(ss, Qs) {
      if (!ss.isAnonymous || Qs instanceof Ms || Qs.type != ss) return 1;
      let fs = ts.get(Qs);
      if (null == fs) {
        fs = 1;
        for (let Ts of Qs.children) {
          if (Ts.type != ss || !(Ts instanceof Os)) {
            fs = 1;
            break
          }
          fs += rs(ss, Ts)
        }
        ts.set(Qs, fs)
      }
      return fs
    }

    function us(ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs) {
      let vs = 0;
      for (let Bs = Ts; Bs < ws; Bs++) vs += rs(ss, Qs[Bs]);
      let Us = Math.ceil(1.5 * vs / 8),
        Hs = [],
        as = [];
      return function Qs(fs, Ts, ws, Ks, ls) {
        for (let vs = ws; vs < Ks;) {
          let ws = vs,
            Bs = Ts[vs],
            Os = rs(ss, fs[vs]);
          for (vs++; vs < Ks; vs++) {
            let Qs = rs(ss, fs[vs]);
            if (Os + Qs >= Us) break;
            Os += Qs
          }
          if (vs == ws + 1) {
            if (Os > Us) {
              let ss = fs[ws];
              Qs(ss.children, ss.positions, 0, ss.children.length, Ts[ws] + ls);
              continue
            }
            Hs.push(fs[ws])
          } else {
            let Qs = Ts[vs - 1] + fs[vs - 1].length - Bs;
            Hs.push(us(ss, fs, Ts, ws, vs, Bs, Qs, null, Fs))
          }
          as.push(Bs + ls - Ds)
        }
      }(Qs, fs, Ts, ws, 0), (ls || Fs)(Hs, as, Ks)
    }
    class Is {
      constructor() {
        this.map = new WeakMap
      }
      setBuffer(ss, Qs, fs) {
        let Ts = this.map.get(ss);
        Ts || this.map.set(ss, Ts = new Map), Ts.set(Qs, fs)
      }
      getBuffer(ss, Qs) {
        let fs = this.map.get(ss);
        return fs && fs.get(Qs)
      }
      set(ss, Qs) {
        ss instanceof ks ? this.setBuffer(ss.context.buffer, ss.index, Qs) : ss instanceof Ns && this.map.set(ss.tree, Qs)
      }
      get(ss) {
        return ss instanceof ks ? this.getBuffer(ss.context.buffer, ss.index) : ss instanceof Ns ? this.map.get(ss.tree) : void 0
      }
      cursorSet(ss, Qs) {
        ss.buffer ? this.setBuffer(ss.buffer.buffer, ss.index, Qs) : this.map.set(ss.tree, Qs)
      }
      cursorGet(ss) {
        return ss.buffer ? this.getBuffer(ss.buffer.buffer, ss.index) : this.map.get(ss.tree)
      }
    }
    class ps {
      constructor(ss, Qs, fs, Ts) {
        let ws = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Ds = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.from = ss, this.to = Qs, this.tree = fs, this.offset = Ts, this.open = (ws ? 1 : 0) | (Ds ? 2 : 0)
      }
      get openStart() {
        return (1 & this.open) > 0
      }
      get openEnd() {
        return (2 & this.open) > 0
      }
      static addTree(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Ts = [new ps(0, ss.length, ss, 0, !1, fs)];
        for (let ws of Qs) ws.to > ss.length && Ts.push(ws);
        return Ts
      }
      static applyChanges(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 128;
        if (!Qs.length) return ss;
        let Ts = [],
          ws = 1,
          Ds = ss.length ? ss[0] : null;
        for (let Ks = 0, ls = 0, Fs = 0;; Ks++) {
          let vs = Ks < Qs.length ? Qs[Ks] : null,
            Us = vs ? vs.fromA : 1e9;
          if (Us - ls >= fs)
            for (; Ds && Ds.from < Us;) {
              let Qs = Ds;
              if (ls >= Qs.from || Us <= Qs.to || Fs) {
                let ss = Math.max(Qs.from, ls) - Fs,
                  fs = Math.min(Qs.to, Us) - Fs;
                Qs = ss >= fs ? null : new ps(ss, fs, Qs.tree, Qs.offset + Fs, Ks > 0, !!vs)
              }
              if (Qs && Ts.push(Qs), Ds.to > Us) break;
              Ds = ws < ss.length ? ss[ws++] : null
            }
          if (!vs) break;
          ls = vs.toA, Fs = vs.toA - vs.toB
        }
        return Ts
      }
    }
    class xs {
      startParse(ss, Qs, fs) {
        return "string" == typeof ss && (ss = new qs(ss)), fs = fs ? fs.length ? fs.map((ss => new Ds(ss.from, ss.to))) : [new Ds(0, 0)] : [new Ds(0, ss.length)], this.createParse(ss, Qs || [], fs)
      }
      parse(ss, Qs, fs) {
        let Ts = this.startParse(ss, Qs, fs);
        for (;;) {
          let ss = Ts.advance();
          if (ss) return ss
        }
      }
    }
    class qs {
      constructor(ss) {
        this.string = ss
      }
      get length() {
        return this.string.length
      }
      chunk(ss) {
        return this.string.slice(ss)
      }
      get lineChunks() {
        return !1
      }
      read(ss, Qs) {
        return this.string.slice(ss, Qs)
      }
    }
    new Ks({
      perNode: !0
    })
  },
  54184: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => as,
      f: () => Fs,
      j: () => Hs,
      k: () => ts
    });
    var Ts = fs(54178);
    let ws = 0;
    class Ds {
      constructor(ss, Qs, fs, Ts) {
        this.name = ss, this.set = Qs, this.base = fs, this.modified = Ts, this.id = ws++
      }
      toString() {
        let {
          name: ss
        } = this;
        for (let Qs of this.modified) Qs.name && (ss = `${Qs.name}(${ss})`);
        return ss
      }
      static define(ss, Qs) {
        let fs = "string" == typeof ss ? ss : "?";
        if (ss instanceof Ds && (Qs = ss), null === Qs || void 0 === Qs ? void 0 : Qs.base) throw new Error("Can not derive from a modified tag");
        let Ts = new Ds(fs, [], null, []);
        if (Ts.set.push(Ts), Qs)
          for (let ws of Qs.set) Ts.set.push(ws);
        return Ts
      }
      static defineModifier(ss) {
        let Qs = new ls(ss);
        return ss => ss.modified.indexOf(Qs) > -1 ? ss : ls.get(ss.base || ss, ss.modified.concat(Qs).sort(((ss, Qs) => ss.id - Qs.id)))
      }
    }
    let Ks = 0;
    class ls {
      constructor(ss) {
        this.name = ss, this.instances = [], this.id = Ks++
      }
      static get(ss, Qs) {
        if (!Qs.length) return ss;
        let fs = Qs[0].instances.find((fs => {
          return fs.base == ss && (Ts = Qs, ws = fs.modified, Ts.length == ws.length && Ts.every(((ss, Qs) => ss == ws[Qs])));
          var Ts, ws
        }));
        if (fs) return fs;
        let Ts = [],
          ws = new Ds(ss.name, Ts, ss, Qs);
        for (let Ds of Qs) Ds.instances.push(ws);
        let Ks = function(ss) {
          let Qs = [
            []
          ];
          for (let fs = 0; fs < ss.length; fs++)
            for (let Ts = 0, ws = Qs.length; Ts < ws; Ts++) Qs.push(Qs[Ts].concat(ss[fs]));
          return Qs.sort(((ss, Qs) => Qs.length - ss.length))
        }(Qs);
        for (let Ds of ss.set)
          if (!Ds.modified.length)
            for (let ss of Ks) Ts.push(ls.get(Ds, ss));
        return ws
      }
    }

    function Fs(ss) {
      let Qs = Object.create(null);
      for (let fs in ss) {
        let Ts = ss[fs];
        Array.isArray(Ts) || (Ts = [Ts]);
        for (let ss of fs.split(" "))
          if (ss) {
            let fs = [],
              ws = 2,
              Ds = ss;
            for (let Qs = 0;;) {
              if ("..." == Ds && Qs > 0 && Qs + 3 == ss.length) {
                ws = 1;
                break
              }
              let Ts = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(Ds);
              if (!Ts) throw new RangeError("Invalid path: " + ss);
              if (fs.push("*" == Ts[0] ? "" : '"' == Ts[0][0] ? JSON.parse(Ts[0]) : Ts[0]), Qs += Ts[0].length, Qs == ss.length) break;
              let Ks = ss[Qs++];
              if (Qs == ss.length && "!" == Ks) {
                ws = 0;
                break
              }
              if ("/" != Ks) throw new RangeError("Invalid path: " + ss);
              Ds = ss.slice(Qs)
            }
            let Ks = fs.length - 1,
              ls = fs[Ks];
            if (!ls) throw new RangeError("Invalid path: " + ss);
            let Fs = new Us(Ts, ws, Ks > 0 ? fs.slice(0, Ks) : null);
            Qs[ls] = Fs.sort(Qs[ls])
          }
      }
      return vs.add(Qs)
    }
    const vs = new Ts.j({
      combine(ss, Qs) {
        let fs, Ts, ws;
        for (; ss || Qs;) {
          if (!ss || Qs && ss.depth >= Qs.depth ? (ws = Qs, Qs = Qs.next) : (ws = ss, ss = ss.next), fs && fs.mode == ws.mode && !ws.context && !fs.context) continue;
          let Ds = new Us(ws.tags, ws.mode, ws.context);
          fs ? fs.next = Ds : Ts = Ds, fs = Ds
        }
        return Ts
      }
    });
    class Us {
      constructor(ss, Qs, fs, Ts) {
        this.tags = ss, this.mode = Qs, this.context = fs, this.next = Ts
      }
      get opaque() {
        return 0 == this.mode
      }
      get inherit() {
        return 1 == this.mode
      }
      sort(ss) {
        return !ss || ss.depth < this.depth ? (this.next = ss, this) : (ss.next = this.sort(ss.next), ss)
      }
      get depth() {
        return this.context ? this.context.length : 0
      }
    }

    function Hs(ss, Qs) {
      let fs = Object.create(null);
      for (let Ds of ss)
        if (Array.isArray(Ds.tag))
          for (let ss of Ds.tag) fs[ss.id] = Ds.class;
        else fs[Ds.tag.id] = Ds.class;
      let {
        scope: Ts,
        all: ws = null
      } = Qs || {};
      return {
        style: ss => {
          let Qs = ws;
          for (let Ts of ss)
            for (let ss of Ts.set) {
              let Ts = fs[ss.id];
              if (Ts) {
                Qs = Qs ? Qs + " " + Ts : Ts;
                break
              }
            }
          return Qs
        },
        scope: Ts
      }
    }

    function as(ss, Qs, fs) {
      let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ss.length,
        Ds = new Bs(Ts, Array.isArray(Qs) ? Qs : [Qs], fs);
      Ds.highlightRange(ss.cursor(), Ts, ws, "", Ds.highlighters), Ds.flush(ws)
    }
    Us.empty = new Us([], 2, null);
    class Bs {
      constructor(ss, Qs, fs) {
        this.at = ss, this.highlighters = Qs, this.span = fs, this.class = ""
      }
      startSpan(ss, Qs) {
        Qs != this.class && (this.flush(ss), ss > this.at && (this.at = ss), this.class = Qs)
      }
      flush(ss) {
        ss > this.at && this.class && this.span(this.at, ss, this.class)
      }
      highlightRange(ss, Qs, fs, ws, Ds) {
        let {
          type: Ks,
          from: ls,
          to: Fs
        } = ss;
        if (ls >= fs || Fs <= Qs) return;
        Ks.isTop && (Ds = this.highlighters.filter((ss => !ss.scope || ss.scope(Ks))));
        let Hs = ws,
          as = function(ss) {
            let Qs = ss.type.prop(vs);
            for (; Qs && Qs.context && !ss.matchContext(Qs.context);) Qs = Qs.next;
            return Qs || null
          }(ss) || Us.empty,
          Bs = function(ss, Qs) {
            let fs = null;
            for (let Ts of ss) {
              let ss = Ts.style(Qs);
              ss && (fs = fs ? fs + " " + ss : ss)
            }
            return fs
          }(Ds, as.tags);
        if (Bs && (Hs && (Hs += " "), Hs += Bs, 1 == as.mode && (ws += (ws ? " " : "") + Bs)), this.startSpan(Math.max(Qs, ls), Hs), as.opaque) return;
        let Os = ss.tree && ss.tree.prop(Ts.j.mounted);
        if (Os && Os.overlay) {
          let Ts = ss.node.enter(Os.overlay[0].from + ls, 1),
            Ks = this.highlighters.filter((ss => !ss.scope || ss.scope(Os.tree.type))),
            vs = ss.firstChild();
          for (let Us = 0, as = ls;; Us++) {
            let Bs = Us < Os.overlay.length ? Os.overlay[Us] : null,
              As = Bs ? Bs.from + ls : Fs,
              Ms = Math.max(Qs, as),
              ys = Math.min(fs, As);
            if (Ms < ys && vs)
              for (; ss.from < ys && (this.highlightRange(ss, Ms, ys, ws, Ds), this.startSpan(Math.min(ys, ss.to), Hs), !(ss.to >= As) && ss.nextSibling()););
            if (!Bs || As > fs) break;
            as = Bs.to + ls, as > Qs && (this.highlightRange(Ts.cursor(), Math.max(Qs, Bs.from + ls), Math.min(fs, as), "", Ks), this.startSpan(Math.min(fs, as), Hs))
          }
          vs && ss.parent()
        } else if (ss.firstChild()) {
          Os && (ws = "");
          do {
            if (!(ss.to <= Qs)) {
              if (ss.from >= fs) break;
              this.highlightRange(ss, Qs, fs, ws, Ds), this.startSpan(Math.min(fs, ss.to), Hs)
            }
          } while (ss.nextSibling());
          ss.parent()
        }
      }
    }
    const Os = Ds.define,
      As = Os(),
      Ms = Os(),
      ys = Os(Ms),
      es = Os(Ms),
      ns = Os(),
      Ns = Os(ns),
      cs = Os(ns),
      Gs = Os(),
      Cs = Os(Gs),
      ks = Os(),
      hs = Os(),
      Zs = Os(),
      Ls = Os(Zs),
      ds = Os(),
      ts = {
        comment: As,
        lineComment: Os(As),
        blockComment: Os(As),
        docComment: Os(As),
        name: Ms,
        variableName: Os(Ms),
        typeName: ys,
        tagName: Os(ys),
        propertyName: es,
        attributeName: Os(es),
        className: Os(Ms),
        labelName: Os(Ms),
        namespace: Os(Ms),
        macroName: Os(Ms),
        literal: ns,
        string: Ns,
        docString: Os(Ns),
        character: Os(Ns),
        attributeValue: Os(Ns),
        number: cs,
        integer: Os(cs),
        float: Os(cs),
        bool: Os(ns),
        regexp: Os(ns),
        escape: Os(ns),
        color: Os(ns),
        url: Os(ns),
        keyword: ks,
        self: Os(ks),
        null: Os(ks),
        atom: Os(ks),
        unit: Os(ks),
        modifier: Os(ks),
        operatorKeyword: Os(ks),
        controlKeyword: Os(ks),
        definitionKeyword: Os(ks),
        moduleKeyword: Os(ks),
        operator: hs,
        derefOperator: Os(hs),
        arithmeticOperator: Os(hs),
        logicOperator: Os(hs),
        bitwiseOperator: Os(hs),
        compareOperator: Os(hs),
        updateOperator: Os(hs),
        definitionOperator: Os(hs),
        typeOperator: Os(hs),
        controlOperator: Os(hs),
        punctuation: Zs,
        separator: Os(Zs),
        bracket: Ls,
        angleBracket: Os(Ls),
        squareBracket: Os(Ls),
        paren: Os(Ls),
        brace: Os(Ls),
        content: Gs,
        heading: Cs,
        heading1: Os(Cs),
        heading2: Os(Cs),
        heading3: Os(Cs),
        heading4: Os(Cs),
        heading5: Os(Cs),
        heading6: Os(Cs),
        contentSeparator: Os(Gs),
        list: Os(Gs),
        quote: Os(Gs),
        emphasis: Os(Gs),
        strong: Os(Gs),
        link: Os(Gs),
        monospace: Os(Gs),
        strikethrough: Os(Gs),
        inserted: Os(),
        deleted: Os(),
        changed: Os(),
        invalid: Os(),
        meta: ds,
        documentMeta: Os(ds),
        annotation: Os(ds),
        processingInstruction: Os(ds),
        definition: Ds.defineModifier("definition"),
        constant: Ds.defineModifier("constant"),
        function: Ds.defineModifier("function"),
        standard: Ds.defineModifier("standard"),
        local: Ds.defineModifier("local"),
        special: Ds.defineModifier("special")
      };
    for (let rs in ts) {
      let ss = ts[rs];
      ss instanceof Ds && (ss.name = rs)
    }
    Hs([{
      tag: ts.link,
      class: "tok-link"
    }, {
      tag: ts.heading,
      class: "tok-heading"
    }, {
      tag: ts.emphasis,
      class: "tok-emphasis"
    }, {
      tag: ts.strong,
      class: "tok-strong"
    }, {
      tag: ts.keyword,
      class: "tok-keyword"
    }, {
      tag: ts.atom,
      class: "tok-atom"
    }, {
      tag: ts.bool,
      class: "tok-bool"
    }, {
      tag: ts.url,
      class: "tok-url"
    }, {
      tag: ts.labelName,
      class: "tok-labelName"
    }, {
      tag: ts.inserted,
      class: "tok-inserted"
    }, {
      tag: ts.deleted,
      class: "tok-deleted"
    }, {
      tag: ts.literal,
      class: "tok-literal"
    }, {
      tag: ts.string,
      class: "tok-string"
    }, {
      tag: ts.number,
      class: "tok-number"
    }, {
      tag: [ts.regexp, ts.escape, ts.special(ts.string)],
      class: "tok-string2"
    }, {
      tag: ts.variableName,
      class: "tok-variableName"
    }, {
      tag: ts.local(ts.variableName),
      class: "tok-variableName tok-local"
    }, {
      tag: ts.definition(ts.variableName),
      class: "tok-variableName tok-definition"
    }, {
      tag: ts.special(ts.variableName),
      class: "tok-variableName2"
    }, {
      tag: ts.definition(ts.propertyName),
      class: "tok-propertyName tok-definition"
    }, {
      tag: ts.typeName,
      class: "tok-typeName"
    }, {
      tag: ts.namespace,
      class: "tok-namespace"
    }, {
      tag: ts.className,
      class: "tok-className"
    }, {
      tag: ts.macroName,
      class: "tok-macroName"
    }, {
      tag: ts.propertyName,
      class: "tok-propertyName"
    }, {
      tag: ts.operator,
      class: "tok-operator"
    }, {
      tag: ts.comment,
      class: "tok-comment"
    }, {
      tag: ts.meta,
      class: "tok-meta"
    }, {
      tag: ts.invalid,
      class: "tok-invalid"
    }, {
      tag: ts.punctuation,
      class: "tok-punctuation"
    }])
  },
  54196: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => ls.k,
      f: () => Ks.v,
      i: () => Ks.F,
      l: () => Ks.G,
      p: () => ls.s,
      t: () => hf,
      u: () => ls.Q,
      v: () => ls.gb
    });
    var Ts = fs(1538),
      ws = fs(1535),
      Ds = fs(53),
      Ks = fs(54147),
      ls = fs(54156),
      Fs = fs(54172),
      vs = fs(54178);

    function Us(ss, Qs) {
      return fs => {
        let {
          state: Ts,
          dispatch: ws
        } = fs;
        if (Ts.readOnly) return !1;
        let Ds = ss(Qs, Ts);
        return !!Ds && (ws(Ts.update(Ds)), !0)
      }
    }
    const Hs = Us(ys, 0),
      as = Us(Ms, 0),
      Bs = Us(((ss, Qs) => Ms(ss, Qs, function(ss) {
        let Qs = [];
        for (let fs of ss.selection.DM) {
          let Ts = ss.doc.lineAt(fs.from),
            ws = fs.to <= Ts.to ? Ts : ss.doc.lineAt(fs.to);
          ws.from > Ts.from && ws.from == fs.to && (ws = fs.to == Ts.to + 1 ? Ts : ss.doc.lineAt(fs.to - 1));
          let Ds = Qs.length - 1;
          Ds >= 0 && Qs[Ds].to > Ts.from ? Qs[Ds].to = ws.to : Qs.push({
            from: Ts.from + /^\s*/.exec(Ts.text)[0].length,
            to: ws.to
          })
        }
        return Qs
      }(Qs))), 0);

    function Os(ss, Qs) {
      let fs = ss.languageDataAt("commentTokens", Qs, 1);
      return fs.length ? fs[0] : {}
    }
    const As = 50;

    function Ms(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Qs.selection.DM,
        Ts = fs.map((ss => Os(Qs, ss.from).block));
      if (!Ts.every((ss => ss))) return null;
      let ws = fs.map(((ss, fs) => function(ss, Qs, fs, Ts) {
        let ws, Ds, {
            open: Ks,
            close: ls
          } = Qs,
          Fs = ss.sliceDoc(fs - As, fs),
          vs = ss.sliceDoc(Ts, Ts + As),
          Us = /\s*$/.exec(Fs)[0].length,
          Hs = /^\s*/.exec(vs)[0].length,
          as = Fs.length - Us;
        if (Fs.slice(as - Ks.length, as) == Ks && vs.slice(Hs, Hs + ls.length) == ls) return {
          open: {
            pos: fs - Us,
            margin: Us && 1
          },
          close: {
            pos: Ts + Hs,
            margin: Hs && 1
          }
        };
        Ts - fs <= 2 * As ? ws = Ds = ss.sliceDoc(fs, Ts) : (ws = ss.sliceDoc(fs, fs + As), Ds = ss.sliceDoc(Ts - As, Ts));
        let Bs = /^\s*/.exec(ws)[0].length,
          Os = /\s*$/.exec(Ds)[0].length,
          Ms = Ds.length - Os - ls.length;
        return ws.slice(Bs, Bs + Ks.length) == Ks && Ds.slice(Ms, Ms + ls.length) == ls ? {
          open: {
            pos: fs + Bs + Ks.length,
            margin: /\s/.test(ws.charAt(Bs + Ks.length)) ? 1 : 0
          },
          close: {
            pos: Ts - Os - ls.length,
            margin: /\s/.test(Ds.charAt(Ms - 1)) ? 1 : 0
          }
        } : null
      }(Qs, Ts[fs], ss.from, ss.to)));
      if (2 != ss && !ws.every((ss => ss))) return {
        changes: Qs.changes(fs.map(((ss, Qs) => ws[Qs] ? [] : [{
          from: ss.from,
          insert: Ts[Qs].open + " "
        }, {
          from: ss.to,
          insert: " " + Ts[Qs].close
        }])))
      };
      if (1 != ss && ws.some((ss => ss))) {
        let ss = [];
        for (let Qs, fs = 0; fs < ws.length; fs++)
          if (Qs = ws[fs]) {
            let ws = Ts[fs],
              {
                open: Ds,
                close: Ks
              } = Qs;
            ss.push({
              from: Ds.pos - ws.open.length,
              to: Ds.pos + Ds.margin
            }, {
              from: Ks.pos - Ks.margin,
              to: Ks.pos + ws.close.length
            })
          } return {
          changes: ss
        }
      }
      return null
    }

    function ys(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Qs.selection.DM,
        Ts = [],
        ws = -1;
      ss: for (let {
          from: Ds,
          to: Ks
        }
        of fs) {
        let ss, fs = Ts.length,
          ls = 1e9;
        for (let Fs = Ds; Fs <= Ks;) {
          let fs = Qs.doc.lineAt(Fs);
          if (void 0 == ss && (ss = Os(Qs, fs.from).line, !ss)) continue ss;
          if (fs.from > ws && (Ds == Ks || Ks > fs.from)) {
            ws = fs.from;
            let Qs = /^\s*/.exec(fs.text)[0].length,
              Ds = Qs == fs.length,
              Ks = fs.text.slice(Qs, Qs + ss.length) == ss ? Qs : -1;
            Qs < fs.text.length && Qs < ls && (ls = Qs), Ts.push({
              line: fs,
              comment: Ks,
              token: ss,
              indent: Qs,
              empty: Ds,
              single: !1
            })
          }
          Fs = fs.to + 1
        }
        if (ls < 1e9)
          for (let Qs = fs; Qs < Ts.length; Qs++) Ts[Qs].indent < Ts[Qs].line.text.length && (Ts[Qs].indent = ls);
        Ts.length == fs + 1 && (Ts[fs].single = !0)
      }
      if (2 != ss && Ts.some((ss => ss.comment < 0 && (!ss.empty || ss.single)))) {
        let ss = [];
        for (let {
            line: Qs,
            token: ws,
            indent: Ds,
            empty: Ks,
            single: ls
          }
          of Ts) !ls && Ks || ss.push({
          from: Qs.from + Ds,
          insert: ws + " "
        });
        let fs = Qs.changes(ss);
        return {
          changes: fs,
          selection: Qs.selection.map(fs, 1)
        }
      }
      if (1 != ss && Ts.some((ss => ss.comment >= 0))) {
        let ss = [];
        for (let {
            line: Qs,
            comment: fs,
            token: ws
          }
          of Ts)
          if (fs >= 0) {
            let Ts = Qs.from + fs,
              Ds = Ts + ws.length;
            " " == Qs.text[Ds - Qs.from] && Ds++, ss.push({
              from: Ts,
              to: Ds
            })
          } return {
          changes: ss
        }
      }
      return null
    }
    const es = Ks.e.define(),
      ns = Ks.e.define(),
      Ns = Ks.p.define(),
      cs = Ks.p.define({
        combine: ss => (0, Ks.W)(ss, {
          minDepth: 100,
          newGroupDelay: 500,
          joinToEvent: (ss, Qs) => Qs
        }, {
          minDepth: Math.max,
          newGroupDelay: Math.min,
          joinToEvent: (ss, Qs) => (fs, Ts) => ss(fs, Ts) || Qs(fs, Ts)
        })
      }),
      Gs = Ks.G.define({
        create: () => Vs.empty,
        update(ss, Qs) {
          let fs = Qs.state.facet(cs),
            Ts = Qs.annotation(es);
          if (Ts) {
            let ws = ds.fromTransaction(Qs, Ts.selection),
              Ds = Ts.side,
              Ks = 0 == Ds ? ss.undone : ss.done;
            return Ks = ws ? ts(Ks, Ks.length, fs.minDepth, ws) : ps(Ks, Qs.startState.selection), new Vs(0 == Ds ? Ts.rest : Ks, 0 == Ds ? Ks : Ts.rest)
          }
          let ws = Qs.annotation(ns);
          if ("full" != ws && "before" != ws || (ss = ss.isolate()), !1 === Qs.annotation(Ks.L.addToHistory)) return Qs.changes.empty ? ss : ss.addMapping(Qs.changes.desc);
          let Ds = ds.fromTransaction(Qs),
            ls = Qs.annotation(Ks.L.time),
            Fs = Qs.annotation(Ks.L.userEvent);
          return Ds ? ss = ss.addChanges(Ds, ls, Fs, fs, Qs) : Qs.selection && (ss = ss.addSelection(Qs.startState.selection, ls, Fs, fs.newGroupDelay)), "full" != ws && "after" != ws || (ss = ss.isolate()), ss
        },
        toJSON: ss => ({
          done: ss.done.map((ss => ss.toJSON())),
          undone: ss.undone.map((ss => ss.toJSON()))
        }),
        fromJSON: ss => new Vs(ss.done.map(ds.fromJSON), ss.undone.map(ds.fromJSON))
      });

    function Cs(ss, Qs) {
      return function(fs) {
        let {
          state: Ts,
          dispatch: ws
        } = fs;
        if (!Qs && Ts.readOnly) return !1;
        let Ds = Ts.field(Gs, !1);
        if (!Ds) return !1;
        let Ks = Ds.pop(ss, Ts, Qs);
        return !!Ks && (ws(Ks), !0)
      }
    }
    const ks = Cs(0, !1),
      hs = Cs(1, !1),
      Zs = Cs(0, !0),
      Ls = Cs(1, !0);
    class ds {
      constructor(ss, Qs, fs, Ts, ws) {
        this.changes = ss, this.effects = Qs, this.mapped = fs, this.startSelection = Ts, this.selectionsAfter = ws
      }
      setSelAfter(ss) {
        return new ds(this.changes, this.effects, this.mapped, this.startSelection, ss)
      }
      toJSON() {
        var ss, Qs, fs;
        return {
          changes: null === (ss = this.changes) || void 0 === ss ? void 0 : ss.toJSON(),
          mapped: null === (Qs = this.mapped) || void 0 === Qs ? void 0 : Qs.toJSON(),
          startSelection: null === (fs = this.startSelection) || void 0 === fs ? void 0 : fs.toJSON(),
          selectionsAfter: this.selectionsAfter.map((ss => ss.toJSON()))
        }
      }
      static fromJSON(ss) {
        return new ds(ss.changes && Ks.ChangeSet.fromJSON(ss.changes), [], ss.mapped && Ks.g.fromJSON(ss.mapped), ss.startSelection && Ks.l.fromJSON(ss.startSelection), ss.selectionsAfter.map(Ks.l.fromJSON))
      }
      static fromTransaction(ss, Qs) {
        let fs = us;
        for (let Ts of ss.startState.facet(Ns)) {
          let Qs = Ts(ss);
          Qs.length && (fs = fs.concat(Qs))
        }
        return !fs.length && ss.changes.empty ? null : new ds(ss.changes.invert(ss.startState.doc), fs, void 0, Qs || ss.startState.selection, us)
      }
      static selection(ss) {
        return new ds(void 0, us, void 0, void 0, ss)
      }
    }

    function ts(ss, Qs, fs, Ts) {
      let ws = Qs + 1 > fs + 20 ? Qs - fs - 1 : 0,
        Ds = ss.slice(ws, Qs);
      return Ds.push(Ts), Ds
    }

    function rs(ss, Qs) {
      return ss.length ? Qs.length ? ss.concat(Qs) : ss : Qs
    }
    const us = [],
      Is = 200;

    function ps(ss, Qs) {
      if (ss.length) {
        let fs = ss[ss.length - 1],
          Ts = fs.selectionsAfter.slice(Math.max(0, fs.selectionsAfter.length - Is));
        return Ts.length && Ts[Ts.length - 1].eq(Qs) ? ss : (Ts.push(Qs), ts(ss, ss.length - 1, 1e9, fs.setSelAfter(Ts)))
      }
      return [ds.selection([Qs])]
    }

    function xs(ss) {
      let Qs = ss[ss.length - 1],
        fs = ss.slice();
      return fs[ss.length - 1] = Qs.setSelAfter(Qs.selectionsAfter.slice(0, Qs.selectionsAfter.length - 1)), fs
    }

    function qs(ss, Qs) {
      if (!ss.length) return ss;
      let fs = ss.length,
        Ts = us;
      for (; fs;) {
        let ws = ms(ss[fs - 1], Qs, Ts);
        if (ws.changes && !ws.changes.empty || ws.effects.length) {
          let Qs = ss.slice(0, fs);
          return Qs[fs - 1] = ws, Qs
        }
        Qs = ws.mapped, fs--, Ts = ws.selectionsAfter
      }
      return Ts.length ? [ds.selection(Ts)] : us
    }

    function ms(ss, Qs, fs) {
      let Ts = rs(ss.selectionsAfter.length ? ss.selectionsAfter.map((ss => ss.map(Qs))) : us, fs);
      if (!ss.changes) return ds.selection(Ts);
      let ws = ss.changes.map(Qs),
        Ds = Qs.mapDesc(ss.changes, !0),
        ls = ss.mapped ? ss.mapped.composeDesc(Ds) : Ds;
      return new ds(ws, Ks.F.mapEffects(ss.effects, Qs), ls, ss.startSelection.map(Ds), Ts)
    }
    const is = /^(input\.type|delete)($|\.)/;
    class Vs {
      constructor(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
        this.done = ss, this.undone = Qs, this.prevTime = fs, this.prevUserEvent = Ts
      }
      isolate() {
        return this.prevTime ? new Vs(this.done, this.undone) : this
      }
      addChanges(ss, Qs, fs, Ts, ws) {
        let Ds = this.done,
          ls = Ds[Ds.length - 1];
        return Ds = ls && ls.changes && !ls.changes.empty && ss.changes && (!fs || is.test(fs)) && (!ls.selectionsAfter.length && Qs - this.prevTime < Ts.newGroupDelay && Ts.joinToEvent(ws, function(ss, Qs) {
          let fs = [],
            Ts = !1;
          return ss.iterChangedRanges(((ss, Qs) => fs.push(ss, Qs))), Qs.iterChangedRanges(((ss, Qs, ws, Ds) => {
            for (let Ks = 0; Ks < fs.length;) {
              let ss = fs[Ks++],
                Qs = fs[Ks++];
              Ds >= ss && ws <= Qs && (Ts = !0)
            }
          })), Ts
        }(ls.changes, ss.changes)) || "input.type.compose" == fs) ? ts(Ds, Ds.length - 1, Ts.minDepth, new ds(ss.changes.compose(ls.changes), rs(Ks.F.mapEffects(ss.effects, ls.changes), ls.effects), ls.mapped, ls.startSelection, us)) : ts(Ds, Ds.length, Ts.minDepth, ss), new Vs(Ds, us, Qs, fs)
      }
      addSelection(ss, Qs, fs, Ts) {
        let ws = this.done.length ? this.done[this.done.length - 1].selectionsAfter : us;
        return ws.length > 0 && Qs - this.prevTime < Ts && fs == this.prevUserEvent && fs && /^select($|\.)/.test(fs) && (Ds = ws[ws.length - 1], Ks = ss, Ds.DM.length == Ks.DM.length && 0 === Ds.DM.filter(((ss, Qs) => ss.empty != Ks.DM[Qs].empty)).length) ? this : new Vs(ps(this.done, ss), this.undone, Qs, fs);
        var Ds, Ks
      }
      addMapping(ss) {
        return new Vs(qs(this.done, ss), qs(this.undone, ss), this.prevTime, this.prevUserEvent)
      }
      pop(ss, Qs, fs) {
        let Ts = 0 == ss ? this.done : this.undone;
        if (0 == Ts.length) return null;
        let ws = Ts[Ts.length - 1],
          Ds = ws.selectionsAfter[0] || (ws.startSelection ? ws.startSelection.map(ws.changes.invertedDesc, 1) : Qs.selection);
        if (fs && ws.selectionsAfter.length) return Qs.update({
          selection: ws.selectionsAfter[ws.selectionsAfter.length - 1],
          annotations: es.of({
            side: ss,
            rest: xs(Ts),
            selection: Ds
          }),
          userEvent: 0 == ss ? "select.undo" : "select.redo",
          scrollIntoView: !0
        });
        if (ws.changes) {
          let fs = 1 == Ts.length ? us : Ts.slice(0, Ts.length - 1);
          return ws.mapped && (fs = qs(fs, ws.mapped)), Qs.update({
            changes: ws.changes,
            selection: ws.startSelection,
            effects: ws.effects,
            annotations: es.of({
              side: ss,
              rest: fs,
              selection: Ds
            }),
            filter: !1,
            userEvent: 0 == ss ? "undo" : "redo",
            scrollIntoView: !0
          })
        }
        return null
      }
    }
    Vs.empty = new Vs(us, us);
    const Es = [{
      key: "Mod-z",
      run: ks,
      preventDefault: !0
    }, {
      key: "Mod-y",
      mac: "Mod-Shift-z",
      run: hs,
      preventDefault: !0
    }, {
      linux: "Ctrl-Shift-z",
      run: hs,
      preventDefault: !0
    }, {
      key: "Mod-u",
      run: Zs,
      preventDefault: !0
    }, {
      key: "Alt-u",
      mac: "Mod-Shift-u",
      run: Ls,
      preventDefault: !0
    }];

    function zs(ss, Qs) {
      return Ks.l.create(ss.DM.map(Qs), ss.mainIndex)
    }

    function Ys(ss, Qs) {
      return ss.update({
        selection: Qs,
        scrollIntoView: !0,
        userEvent: "select"
      })
    }

    function gs(ss, Qs) {
      let {
        state: fs,
        dispatch: Ts
      } = ss, ws = zs(fs.selection, Qs);
      return !ws.eq(fs.selection, !0) && (Ts(Ys(fs, ws)), !0)
    }

    function bs(ss, Qs) {
      return Ks.l.cursor(Qs ? ss.to : ss.from)
    }

    function Ws(ss, Qs) {
      return gs(ss, (fs => fs.empty ? ss.moveByChar(fs, Qs) : bs(fs, Qs)))
    }

    function Xs(ss) {
      return ss.textDirectionAt(ss.state.selection.main.head) == ls.g.LTR
    }
    const Rs = ss => Ws(ss, !Xs(ss)),
      Ps = ss => Ws(ss, Xs(ss));

    function os(ss, Qs) {
      return gs(ss, (fs => fs.empty ? ss.moveByGroup(fs, Qs) : bs(fs, Qs)))
    }
    "undefined" != typeof Intl && Intl.Segmenter;

    function Ss(ss, Qs, fs) {
      if (Qs.type.prop(fs)) return !0;
      let Ts = Qs.to - Qs.from;
      return Ts && (Ts > 2 || /[^\s,.;:]/.test(ss.sliceDoc(Qs.from, Qs.to))) || Qs.firstChild
    }

    function sQ(ss, Qs, fs) {
      let Ts, ws, Ds = (0, Fs.hb)(ss).resolveInner(Qs.head),
        ls = fs ? vs.j.closedBy : vs.j.openedBy;
      for (let Ks = Qs.head;;) {
        let Qs = fs ? Ds.childAfter(Ks) : Ds.childBefore(Ks);
        if (!Qs) break;
        Ss(ss, Qs, ls) ? Ds = Qs : Ks = fs ? Qs.to : Qs.from
      }
      return ws = Ds.type.prop(ls) && (Ts = fs ? (0, Fs.Z)(ss, Ds.from, 1) : (0, Fs.Z)(ss, Ds.to, -1)) && Ts.matched ? fs ? Ts.end.to : Ts.end.from : fs ? Ds.to : Ds.from, Ks.l.cursor(ws, fs ? -1 : 1)
    }

    function QQ(ss, Qs) {
      return gs(ss, (fs => {
        if (!fs.empty) return bs(fs, Qs);
        let Ts = ss.moveVertically(fs, Qs);
        return Ts.head != fs.head ? Ts : ss.moveToLineBoundary(fs, Qs)
      }))
    }
    const fQ = ss => QQ(ss, !1),
      TQ = ss => QQ(ss, !0);

    function wQ(ss) {
      let Qs, fs = ss.scrollDOM.clientHeight < ss.scrollDOM.scrollHeight - 2,
        Ts = 0,
        ws = 0;
      if (fs) {
        for (let Qs of ss.state.facet(ls.k.scrollMargins)) {
          let fs = Qs(ss);
          (null === fs || void 0 === fs ? void 0 : fs.top) && (Ts = Math.max(null === fs || void 0 === fs ? void 0 : fs.top, Ts)), (null === fs || void 0 === fs ? void 0 : fs.bottom) && (ws = Math.max(null === fs || void 0 === fs ? void 0 : fs.bottom, ws))
        }
        Qs = ss.scrollDOM.clientHeight - Ts - ws
      } else Qs = (ss.dom.ownerDocument.defaultView || window).innerHeight;
      return {
        marginTop: Ts,
        marginBottom: ws,
        selfScroll: fs,
        height: Math.max(ss.defaultLineHeight, Qs - 5)
      }
    }

    function DQ(ss, Qs) {
      let fs, Ts = wQ(ss),
        {
          state: ws
        } = ss,
        Ds = zs(ws.selection, (fs => fs.empty ? ss.moveVertically(fs, Qs, Ts.height) : bs(fs, Qs)));
      if (Ds.eq(ws.selection)) return !1;
      if (Ts.selfScroll) {
        let Qs = ss.coordsAtPos(ws.selection.main.head),
          Ks = ss.scrollDOM.getBoundingClientRect(),
          Fs = Ks.top + Ts.marginTop,
          vs = Ks.bottom - Ts.marginBottom;
        Qs && Qs.top > Fs && Qs.bottom < vs && (fs = ls.k.scrollIntoView(Ds.main.head, {
          y: "start",
          yMargin: Qs.top - Fs
        }))
      }
      return ss.dispatch(Ys(ws, Ds), {
        effects: fs
      }), !0
    }
    const KQ = ss => DQ(ss, !1),
      lQ = ss => DQ(ss, !0);

    function FQ(ss, Qs, fs) {
      let Ts = ss.lineBlockAt(Qs.head),
        ws = ss.moveToLineBoundary(Qs, fs);
      if (ws.head == Qs.head && ws.head != (fs ? Ts.to : Ts.from) && (ws = ss.moveToLineBoundary(Qs, fs, !1)), !fs && ws.head == Ts.from && Ts.length) {
        let fs = /^\s*/.exec(ss.state.sliceDoc(Ts.from, Math.min(Ts.from + 100, Ts.to)))[0].length;
        fs && Qs.head != Ts.from + fs && (ws = Ks.l.cursor(Ts.from + fs))
      }
      return ws
    }

    function vQ(ss, Qs, fs) {
      let Ts = !1,
        ws = zs(ss.selection, (Qs => {
          let ws = (0, Fs.Z)(ss, Qs.head, -1) || (0, Fs.Z)(ss, Qs.head, 1) || Qs.head > 0 && (0, Fs.Z)(ss, Qs.head - 1, 1) || Qs.head < ss.doc.length && (0, Fs.Z)(ss, Qs.head + 1, -1);
          if (!ws || !ws.end) return Qs;
          Ts = !0;
          let Ds = ws.start.from == Qs.head ? ws.end.to : ws.end.from;
          return fs ? Ks.l.range(Qs.anchor, Ds) : Ks.l.cursor(Ds)
        }));
      return !!Ts && (Qs(Ys(ss, ws)), !0)
    }

    function UQ(ss, Qs) {
      let fs = zs(ss.state.selection, (ss => {
        let fs = Qs(ss);
        return Ks.l.range(ss.anchor, fs.head, fs.goalColumn, fs.bidiLevel || void 0, fs.assoc)
      }));
      return !fs.eq(ss.state.selection) && (ss.dispatch(Ys(ss.state, fs)), !0)
    }

    function HQ(ss, Qs) {
      return UQ(ss, (fs => ss.moveByChar(fs, Qs)))
    }
    const aQ = ss => HQ(ss, !Xs(ss)),
      BQ = ss => HQ(ss, Xs(ss));

    function OQ(ss, Qs) {
      return UQ(ss, (fs => ss.moveByGroup(fs, Qs)))
    }

    function AQ(ss, Qs) {
      return UQ(ss, (fs => ss.moveVertically(fs, Qs)))
    }
    const MQ = ss => AQ(ss, !1),
      yQ = ss => AQ(ss, !0);

    function eQ(ss, Qs) {
      return UQ(ss, (fs => ss.moveVertically(fs, Qs, wQ(ss).height)))
    }
    const nQ = ss => eQ(ss, !1),
      NQ = ss => eQ(ss, !0),
      cQ = ss => {
        let {
          state: Qs,
          dispatch: fs
        } = ss;
        return fs(Ys(Qs, {
          anchor: 0
        })), !0
      },
      GQ = ss => {
        let {
          state: Qs,
          dispatch: fs
        } = ss;
        return fs(Ys(Qs, {
          anchor: Qs.doc.length
        })), !0
      },
      jQ = ss => {
        let {
          state: Qs,
          dispatch: fs
        } = ss;
        return fs(Ys(Qs, {
          anchor: Qs.selection.main.anchor,
          head: 0
        })), !0
      },
      CQ = ss => {
        let {
          state: Qs,
          dispatch: fs
        } = ss;
        return fs(Ys(Qs, {
          anchor: Qs.selection.main.anchor,
          head: Qs.doc.length
        })), !0
      };

    function kQ(ss, Qs) {
      let {
        state: fs
      } = ss, Ts = fs.selection, ws = fs.selection.DM.slice();
      for (let Ds of fs.selection.DM) {
        let Ts = fs.doc.lineAt(Ds.head);
        if (Qs ? Ts.to < ss.state.doc.length : Ts.from > 0)
          for (let fs = Ds;;) {
            let Ds = ss.moveVertically(fs, Qs);
            if (Ds.head < Ts.from || Ds.head > Ts.to) {
              ws.some((ss => ss.head == Ds.head)) || ws.push(Ds);
              break
            }
            if (Ds.head == fs.head) break;
            fs = Ds
          }
      }
      return ws.length != Ts.DM.length && (ss.dispatch(Ys(fs, Ks.l.create(ws, ws.length - 1))), !0)
    }

    function hQ(ss, Qs) {
      if (ss.state.readOnly) return !1;
      let fs = "delete.selection",
        {
          state: Ts
        } = ss,
        ws = Ts.changeByRange((Ts => {
          let {
            from: ws,
            to: Ds
          } = Ts;
          if (ws == Ds) {
            let Ks = Qs(Ts);
            Ks < ws ? (fs = "delete.backward", Ks = ZQ(ss, Ks, !1)) : Ks > ws && (fs = "delete.forward", Ks = ZQ(ss, Ks, !0)), ws = Math.min(ws, Ks), Ds = Math.max(Ds, Ks)
          } else ws = ZQ(ss, ws, !1), Ds = ZQ(ss, Ds, !0);
          return ws == Ds ? {
            range: Ts
          } : {
            changes: {
              from: ws,
              to: Ds
            },
            range: Ks.l.cursor(ws, ws < Ts.head ? -1 : 1)
          }
        }));
      return !ws.changes.empty && (ss.dispatch(Ts.update(ws, {
        scrollIntoView: !0,
        userEvent: fs,
        effects: "delete.selection" == fs ? ls.k.announce.of(Ts.phrase("Selection deleted")) : void 0
      })), !0)
    }

    function ZQ(ss, Qs, fs) {
      if (ss instanceof ls.k)
        for (let Ts of ss.state.facet(ls.k.atomicRanges).map((Qs => Qs(ss)))) Ts.between(Qs, Qs, ((ss, Ts) => {
          ss < Qs && Ts > Qs && (Qs = fs ? Ts : ss)
        }));
      return Qs
    }
    const LQ = (ss, Qs, fs) => hQ(ss, (Ts => {
        let ws, Ds, ls = Ts.from,
          {
            state: vs
          } = ss,
          Us = vs.doc.lineAt(ls);
        if (fs && !Qs && ls > Us.from && ls < Us.from + 200 && !/[^ \t]/.test(ws = Us.text.slice(0, ls - Us.from))) {
          if ("\t" == ws[ws.length - 1]) return ls - 1;
          let ss = (0, Ks.Z)(ws, vs.tabSize) % (0, Fs.E)(vs) || (0, Fs.E)(vs);
          for (let Qs = 0; Qs < ss && " " == ws[ws.length - 1 - Qs]; Qs++) ls--;
          Ds = ls
        } else Ds = (0, Ks._)(Us.text, ls - Us.from, Qs, Qs) + Us.from, Ds == ls && Us.number != (Qs ? vs.doc.lines : 1) ? Ds += Qs ? 1 : -1 : !Qs && /[\ufe00-\ufe0f]/.test(Us.text.slice(Ds - Us.from, ls - Us.from)) && (Ds = (0, Ks._)(Us.text, Ds - Us.from, !1, !1) + Us.from);
        return Ds
      })),
      dQ = ss => LQ(ss, !1, !0),
      tQ = ss => LQ(ss, !0, !1),
      JQ = (ss, Qs) => hQ(ss, (fs => {
        let Ts = fs.head,
          {
            state: ws
          } = ss,
          Ds = ws.doc.lineAt(Ts),
          ls = ws.charCategorizer(Ts);
        for (let ss = null;;) {
          if (Ts == (Qs ? Ds.to : Ds.from)) {
            Ts == fs.head && Ds.number != (Qs ? ws.doc.lines : 1) && (Ts += Qs ? 1 : -1);
            break
          }
          let Fs = (0, Ks._)(Ds.text, Ts - Ds.from, Qs) + Ds.from,
            vs = Ds.text.slice(Math.min(Ts, Fs) - Ds.from, Math.max(Ts, Fs) - Ds.from),
            Us = ls(vs);
          if (null != ss && Us != ss) break;
          " " == vs && Ts == fs.head || (ss = Us), Ts = Fs
        }
        return Ts
      })),
      rQ = ss => JQ(ss, !1);

    function uQ(ss) {
      let Qs = [],
        fs = -1;
      for (let Ts of ss.selection.DM) {
        let ws = ss.doc.lineAt(Ts.from),
          Ds = ss.doc.lineAt(Ts.to);
        if (Ts.empty || Ts.to != Ds.from || (Ds = ss.doc.lineAt(Ts.to - 1)), fs >= ws.number) {
          let ss = Qs[Qs.length - 1];
          ss.to = Ds.to, ss.DM.push(Ts)
        } else Qs.push({
          from: ws.from,
          to: Ds.to,
          DM: [Ts]
        });
        fs = Ds.number + 1
      }
      return Qs
    }

    function IQ(ss, Qs, fs) {
      if (ss.readOnly) return !1;
      let Ts = [],
        ws = [];
      for (let Ds of uQ(ss)) {
        if (fs ? Ds.to == ss.doc.length : 0 == Ds.from) continue;
        let Qs = ss.doc.lineAt(fs ? Ds.to + 1 : Ds.from - 1),
          ls = Qs.length + 1;
        if (fs) {
          Ts.push({
            from: Ds.to,
            to: Qs.to
          }, {
            from: Ds.from,
            insert: Qs.text + ss.lineBreak
          });
          for (let Qs of Ds.DM) ws.push(Ks.l.range(Math.min(ss.doc.length, Qs.anchor + ls), Math.min(ss.doc.length, Qs.head + ls)))
        } else {
          Ts.push({
            from: Qs.from,
            to: Ds.from
          }, {
            from: Ds.to,
            insert: ss.lineBreak + Qs.text
          });
          for (let ss of Ds.DM) ws.push(Ks.l.range(ss.anchor - ls, ss.head - ls))
        }
      }
      return !!Ts.length && (Qs(ss.update({
        changes: Ts,
        scrollIntoView: !0,
        selection: Ks.l.create(ws, ss.selection.mainIndex),
        userEvent: "move.line"
      })), !0)
    }

    function pQ(ss, Qs, fs) {
      if (ss.readOnly) return !1;
      let Ts = [];
      for (let Ds of uQ(ss)) fs ? Ts.push({
        from: Ds.from,
        insert: ss.doc.slice(Ds.from, Ds.to) + ss.lineBreak
      }) : Ts.push({
        from: Ds.to,
        insert: ss.lineBreak + ss.doc.slice(Ds.from, Ds.to)
      });
      let ws = ss.changes(Ts);
      return Qs(ss.update({
        changes: ws,
        selection: ss.selection.map(ws, fs ? 1 : -1),
        scrollIntoView: !0,
        userEvent: "input.copyline"
      })), !0
    }
    const xQ = qQ(!1);

    function qQ(ss) {
      return Qs => {
        let {
          state: fs,
          dispatch: Ts
        } = Qs;
        if (fs.readOnly) return !1;
        let ws = fs.changeByRange((Qs => {
          let {
            from: Ts,
            to: ws
          } = Qs, Ds = fs.doc.lineAt(Ts), ls = !ss && Ts == ws && function(ss, Qs) {
            if (/\(\)|\[\]|\{\}/.test(ss.sliceDoc(Qs - 1, Qs + 1))) return {
              from: Qs,
              to: Qs
            };
            let fs, Ts = (0, Fs.hb)(ss).resolveInner(Qs),
              ws = Ts.childBefore(Qs),
              Ds = Ts.childAfter(Qs);
            return ws && Ds && ws.to <= Qs && Ds.from >= Qs && (fs = ws.type.prop(vs.j.closedBy)) && fs.indexOf(Ds.name) > -1 && ss.doc.lineAt(ws.to).from == ss.doc.lineAt(Ds.from).from && !/\S/.test(ss.sliceDoc(ws.to, Ds.from)) ? {
              from: ws.to,
              to: Ds.from
            } : null
          }(fs, Ts);
          ss && (Ts = ws = (ws <= Ds.to ? Ds : fs.doc.lineAt(ws)).to);
          let Us = new Fs.d(fs, {
              simulateBreak: Ts,
              simulateDoubleBreak: !!ls
            }),
            Hs = (0, Fs.H)(Us, Ts);
          for (null == Hs && (Hs = (0, Ks.Z)(/^\s*/.exec(fs.doc.lineAt(Ts).text)[0], fs.tabSize)); ws < Ds.to && /\s/.test(Ds.text[ws - Ds.from]);) ws++;
          ls ? ({
            from: Ts,
            to: ws
          } = ls) : Ts > Ds.from && Ts < Ds.from + 100 && !/\S/.test(Ds.text.slice(0, Ts)) && (Ts = Ds.from);
          let as = ["", (0, Fs.T)(fs, Hs)];
          return ls && as.push((0, Fs.T)(fs, Us.lineIndent(Ds.from, -1))), {
            changes: {
              from: Ts,
              to: ws,
              insert: Ks.I.of(as)
            },
            range: Ks.l.cursor(Ts + 1 + as[1].length)
          }
        }));
        return Ts(fs.update(ws, {
          scrollIntoView: !0,
          userEvent: "input"
        })), !0
      }
    }

    function mQ(ss, Qs) {
      let fs = -1;
      return ss.changeByRange((Ts => {
        let ws = [];
        for (let Ks = Ts.from; Ks <= Ts.to;) {
          let Ds = ss.doc.lineAt(Ks);
          Ds.number > fs && (Ts.empty || Ts.to > Ds.from) && (Qs(Ds, ws, Ts), fs = Ds.number), Ks = Ds.to + 1
        }
        let Ds = ss.changes(ws);
        return {
          changes: ws,
          range: Ks.l.range(Ds.mapPos(Ts.anchor, 1), Ds.mapPos(Ts.head, 1))
        }
      }))
    }
    const iQ = ss => {
        let {
          state: Qs,
          dispatch: fs
        } = ss;
        return !Qs.readOnly && (fs(Qs.update(mQ(Qs, ((ss, fs) => {
          fs.push({
            from: ss.from,
            insert: Qs.facet(Fs.W)
          })
        })), {
          userEvent: "input.indent"
        })), !0)
      },
      VQ = ss => {
        let {
          state: Qs,
          dispatch: fs
        } = ss;
        return !Qs.readOnly && (fs(Qs.update(mQ(Qs, ((ss, fs) => {
          let Ts = /^\s*/.exec(ss.text)[0];
          if (!Ts) return;
          let ws = (0, Ks.Z)(Ts, Qs.tabSize),
            Ds = 0,
            ls = (0, Fs.T)(Qs, Math.max(0, ws - (0, Fs.E)(Qs)));
          for (; Ds < Ts.length && Ds < ls.length && Ts.charCodeAt(Ds) == ls.charCodeAt(Ds);) Ds++;
          fs.push({
            from: ss.from + Ds,
            to: ss.from + Ts.length,
            insert: ls.slice(Ds)
          })
        })), {
          userEvent: "delete.dedent"
        })), !0)
      },
      EQ = [{
        key: "Alt-ArrowLeft",
        mac: "Ctrl-ArrowLeft",
        run: ss => gs(ss, (Qs => sQ(ss.state, Qs, !Xs(ss)))),
        shift: ss => UQ(ss, (Qs => sQ(ss.state, Qs, !Xs(ss))))
      }, {
        key: "Alt-ArrowRight",
        mac: "Ctrl-ArrowRight",
        run: ss => gs(ss, (Qs => sQ(ss.state, Qs, Xs(ss)))),
        shift: ss => UQ(ss, (Qs => sQ(ss.state, Qs, Xs(ss))))
      }, {
        key: "Alt-ArrowUp",
        run: ss => {
          let {
            state: Qs,
            dispatch: fs
          } = ss;
          return IQ(Qs, fs, !1)
        }
      }, {
        key: "Shift-Alt-ArrowUp",
        run: ss => {
          let {
            state: Qs,
            dispatch: fs
          } = ss;
          return pQ(Qs, fs, !1)
        }
      }, {
        key: "Alt-ArrowDown",
        run: ss => {
          let {
            state: Qs,
            dispatch: fs
          } = ss;
          return IQ(Qs, fs, !0)
        }
      }, {
        key: "Shift-Alt-ArrowDown",
        run: ss => {
          let {
            state: Qs,
            dispatch: fs
          } = ss;
          return pQ(Qs, fs, !0)
        }
      }, {
        key: "Mod-Alt-ArrowUp",
        run: ss => kQ(ss, !1)
      }, {
        key: "Mod-Alt-ArrowDown",
        run: ss => kQ(ss, !0)
      }, {
        key: "Escape",
        run: ss => {
          let {
            state: Qs,
            dispatch: fs
          } = ss, Ts = Qs.selection, ws = null;
          return Ts.DM.length > 1 ? ws = Ks.l.create([Ts.main]) : Ts.main.empty || (ws = Ks.l.create([Ks.l.cursor(Ts.main.head)])), !!ws && (fs(Ys(Qs, ws)), !0)
        }
      }, {
        key: "Mod-Enter",
        run: qQ(!0)
      }, {
        key: "Alt-l",
        mac: "Ctrl-l",
        run: ss => {
          let {
            state: Qs,
            dispatch: fs
          } = ss, Ts = uQ(Qs).map((ss => {
            let {
              from: fs,
              to: Ts
            } = ss;
            return Ks.l.range(fs, Math.min(Ts + 1, Qs.doc.length))
          }));
          return fs(Qs.update({
            selection: Ks.l.create(Ts),
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Mod-i",
        run: ss => {
          let {
            state: Qs,
            dispatch: fs
          } = ss, Ts = zs(Qs.selection, (ss => {
            let fs = (0, Fs.hb)(Qs),
              Ts = fs.resolveStack(ss.from, 1);
            if (ss.empty) {
              let Qs = fs.resolveStack(ss.from, -1);
              Qs.node.from >= Ts.node.from && Qs.node.to <= Ts.node.to && (Ts = Qs)
            }
            for (let Qs = Ts; Qs; Qs = Qs.next) {
              let {
                node: fs
              } = Qs;
              if ((fs.from < ss.from && fs.to >= ss.to || fs.to > ss.to && fs.from <= ss.from) && Qs.next) return Ks.l.range(fs.to, fs.from)
            }
            return ss
          }));
          return !Ts.eq(Qs.selection) && (fs(Ys(Qs, Ts)), !0)
        },
        preventDefault: !0
      }, {
        key: "Mod-[",
        run: VQ
      }, {
        key: "Mod-]",
        run: iQ
      }, {
        key: "Mod-Alt-\\",
        run: ss => {
          let {
            state: Qs,
            dispatch: fs
          } = ss;
          if (Qs.readOnly) return !1;
          let Ts = Object.create(null),
            ws = new Fs.d(Qs, {
              overrideIndentation: ss => {
                let Qs = Ts[ss];
                return null == Qs ? -1 : Qs
              }
            }),
            Ds = mQ(Qs, ((ss, fs, Ds) => {
              let Ks = (0, Fs.H)(ws, ss.from);
              if (null == Ks) return;
              /\S/.test(ss.text) || (Ks = 0);
              let ls = /^\s*/.exec(ss.text)[0],
                vs = (0, Fs.T)(Qs, Ks);
              (ls != vs || Ds.from < ss.from + ls.length) && (Ts[ss.from] = Ks, fs.push({
                from: ss.from,
                to: ss.from + ls.length,
                insert: vs
              }))
            }));
          return Ds.changes.empty || fs(Qs.update(Ds, {
            userEvent: "indent"
          })), !0
        }
      }, {
        key: "Shift-Mod-k",
        run: ss => {
          if (ss.state.readOnly) return !1;
          let {
            state: Qs
          } = ss, fs = Qs.changes(uQ(Qs).map((ss => {
            let {
              from: fs,
              to: Ts
            } = ss;
            return fs > 0 ? fs-- : Ts < Qs.doc.length && Ts++, {
              from: fs,
              to: Ts
            }
          }))), Ts = zs(Qs.selection, (Qs => {
            let fs;
            if (ss.lineWrapping) {
              let Ts = ss.lineBlockAt(Qs.head),
                ws = ss.coordsAtPos(Qs.head, Qs.assoc || 1);
              ws && (fs = Ts.bottom + ss.documentTop - ws.bottom + ss.defaultLineHeight / 2)
            }
            return ss.moveVertically(Qs, !0, fs)
          })).map(fs);
          return ss.dispatch({
            changes: fs,
            selection: Ts,
            scrollIntoView: !0,
            userEvent: "delete.line"
          }), !0
        }
      }, {
        key: "Shift-Mod-\\",
        run: ss => {
          let {
            state: Qs,
            dispatch: fs
          } = ss;
          return vQ(Qs, fs, !1)
        }
      }, {
        key: "Mod-/",
        run: ss => {
          let {
            state: Qs
          } = ss, fs = Qs.doc.lineAt(Qs.selection.main.from), Ts = Os(ss.state, fs.from);
          return Ts.line ? Hs(ss) : !!Ts.block && Bs(ss)
        }
      }, {
        key: "Alt-A",
        run: as
      }, {
        key: "Ctrl-m",
        mac: "Shift-Alt-m",
        run: ss => (ss.setTabFocusMode(), !0)
      }].concat([{
        key: "ArrowLeft",
        run: Rs,
        shift: aQ,
        preventDefault: !0
      }, {
        key: "Mod-ArrowLeft",
        mac: "Alt-ArrowLeft",
        run: ss => os(ss, !Xs(ss)),
        shift: ss => OQ(ss, !Xs(ss)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowLeft",
        run: ss => gs(ss, (Qs => FQ(ss, Qs, !Xs(ss)))),
        shift: ss => UQ(ss, (Qs => FQ(ss, Qs, !Xs(ss)))),
        preventDefault: !0
      }, {
        key: "ArrowRight",
        run: Ps,
        shift: BQ,
        preventDefault: !0
      }, {
        key: "Mod-ArrowRight",
        mac: "Alt-ArrowRight",
        run: ss => os(ss, Xs(ss)),
        shift: ss => OQ(ss, Xs(ss)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowRight",
        run: ss => gs(ss, (Qs => FQ(ss, Qs, Xs(ss)))),
        shift: ss => UQ(ss, (Qs => FQ(ss, Qs, Xs(ss)))),
        preventDefault: !0
      }, {
        key: "ArrowUp",
        run: fQ,
        shift: MQ,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowUp",
        run: cQ,
        shift: jQ
      }, {
        mac: "Ctrl-ArrowUp",
        run: KQ,
        shift: nQ
      }, {
        key: "ArrowDown",
        run: TQ,
        shift: yQ,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowDown",
        run: GQ,
        shift: CQ
      }, {
        mac: "Ctrl-ArrowDown",
        run: lQ,
        shift: NQ
      }, {
        key: "PageUp",
        run: KQ,
        shift: nQ
      }, {
        key: "PageDown",
        run: lQ,
        shift: NQ
      }, {
        key: "Home",
        run: ss => gs(ss, (Qs => FQ(ss, Qs, !1))),
        shift: ss => UQ(ss, (Qs => FQ(ss, Qs, !1))),
        preventDefault: !0
      }, {
        key: "Mod-Home",
        run: cQ,
        shift: jQ
      }, {
        key: "End",
        run: ss => gs(ss, (Qs => FQ(ss, Qs, !0))),
        shift: ss => UQ(ss, (Qs => FQ(ss, Qs, !0))),
        preventDefault: !0
      }, {
        key: "Mod-End",
        run: GQ,
        shift: CQ
      }, {
        key: "Enter",
        run: xQ,
        shift: xQ
      }, {
        key: "Mod-a",
        run: ss => {
          let {
            state: Qs,
            dispatch: fs
          } = ss;
          return fs(Qs.update({
            selection: {
              anchor: 0,
              head: Qs.doc.length
            },
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Backspace",
        run: dQ,
        shift: dQ,
        preventDefault: !0
      }, {
        key: "Delete",
        run: tQ,
        preventDefault: !0
      }, {
        key: "Mod-Backspace",
        mac: "Alt-Backspace",
        run: rQ,
        preventDefault: !0
      }, {
        key: "Mod-Delete",
        mac: "Alt-Delete",
        run: ss => JQ(ss, !0),
        preventDefault: !0
      }, {
        mac: "Mod-Backspace",
        run: ss => hQ(ss, (Qs => {
          let fs = ss.moveToLineBoundary(Qs, !1).head;
          return Qs.head > fs ? fs : Math.max(0, Qs.head - 1)
        })),
        preventDefault: !0
      }, {
        mac: "Mod-Delete",
        run: ss => hQ(ss, (Qs => {
          let fs = ss.moveToLineBoundary(Qs, !0).head;
          return Qs.head < fs ? fs : Math.min(ss.state.doc.length, Qs.head + 1)
        })),
        preventDefault: !0
      }].concat([{
        key: "Ctrl-b",
        run: Rs,
        shift: aQ,
        preventDefault: !0
      }, {
        key: "Ctrl-f",
        run: Ps,
        shift: BQ
      }, {
        key: "Ctrl-p",
        run: fQ,
        shift: MQ
      }, {
        key: "Ctrl-n",
        run: TQ,
        shift: yQ
      }, {
        key: "Ctrl-a",
        run: ss => gs(ss, (Qs => Ks.l.cursor(ss.lineBlockAt(Qs.head).from, 1))),
        shift: ss => UQ(ss, (Qs => Ks.l.cursor(ss.lineBlockAt(Qs.head).from)))
      }, {
        key: "Ctrl-e",
        run: ss => gs(ss, (Qs => Ks.l.cursor(ss.lineBlockAt(Qs.head).to, -1))),
        shift: ss => UQ(ss, (Qs => Ks.l.cursor(ss.lineBlockAt(Qs.head).to)))
      }, {
        key: "Ctrl-d",
        run: tQ
      }, {
        key: "Ctrl-h",
        run: dQ
      }, {
        key: "Ctrl-k",
        run: ss => hQ(ss, (Qs => {
          let fs = ss.lineBlockAt(Qs.head).to;
          return Qs.head < fs ? fs : Math.min(ss.state.doc.length, Qs.head + 1)
        }))
      }, {
        key: "Ctrl-Alt-h",
        run: rQ
      }, {
        key: "Ctrl-o",
        run: ss => {
          let {
            state: Qs,
            dispatch: fs
          } = ss;
          if (Qs.readOnly) return !1;
          let Ts = Qs.changeByRange((ss => ({
            changes: {
              from: ss.from,
              to: ss.to,
              insert: Ks.I.of(["", ""])
            },
            range: Ks.l.cursor(ss.from)
          })));
          return fs(Qs.update(Ts, {
            scrollIntoView: !0,
            userEvent: "input"
          })), !0
        }
      }, {
        key: "Ctrl-t",
        run: ss => {
          let {
            state: Qs,
            dispatch: fs
          } = ss;
          if (Qs.readOnly) return !1;
          let Ts = Qs.changeByRange((ss => {
            if (!ss.empty || 0 == ss.from || ss.from == Qs.doc.length) return {
              range: ss
            };
            let fs = ss.from,
              Ts = Qs.doc.lineAt(fs),
              ws = fs == Ts.from ? fs - 1 : (0, Ks._)(Ts.text, fs - Ts.from, !1) + Ts.from,
              Ds = fs == Ts.to ? fs + 1 : (0, Ks._)(Ts.text, fs - Ts.from, !0) + Ts.from;
            return {
              changes: {
                from: ws,
                to: Ds,
                insert: Qs.doc.slice(fs, Ds).append(Qs.doc.slice(ws, fs))
              },
              range: Ks.l.cursor(Ds)
            }
          }));
          return !Ts.changes.empty && (fs(Qs.update(Ts, {
            scrollIntoView: !0,
            userEvent: "move.character"
          })), !0)
        }
      }, {
        key: "Ctrl-v",
        run: lQ
      }].map((ss => ({
        mac: ss.key,
        run: ss.run,
        shift: ss.shift
      }))))),
      zQ = {
        key: "Tab",
        run: iQ,
        shift: VQ
      };
    var YQ = fs(54198),
      gQ = fs(54143),
      bQ = fs(54202),
      WQ = function(ss) {
        void 0 === ss && (ss = {});
        var {
          crosshairCursor: Qs = !1
        } = ss, fs = [];
        !1 !== ss.closeBracketsKeymap && (fs = fs.concat(gQ.f)), !1 !== ss.defaultKeymap && (fs = fs.concat(EQ)), !1 !== ss.searchKeymap && (fs = fs.concat(YQ.m)), !1 !== ss.historyKeymap && (fs = fs.concat(Es)), !1 !== ss.foldKeymap && (fs = fs.concat(Fs.A)), !1 !== ss.completionKeymap && (fs = fs.concat(gQ.m)), !1 !== ss.lintKeymap && (fs = fs.concat(bQ.c));
        var Ts = [];
        return !1 !== ss.lineNumbers && Ts.push((0, ls.U)()), !1 !== ss.highlightActiveLineGutter && Ts.push((0, ls.K)()), !1 !== ss.highlightSpecialChars && Ts.push((0, ls.M)()), !1 !== ss.history && Ts.push(function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return [Gs, cs.of(ss), ls.k.domEventHandlers({
            beforeinput(ss, Qs) {
              let fs = "historyUndo" == ss.inputType ? ks : "historyRedo" == ss.inputType ? hs : null;
              return !!fs && (ss.preventDefault(), fs(Qs))
            }
          })]
        }()), !1 !== ss.foldGutter && Ts.push((0, Fs.v)()), !1 !== ss.drawSelection && Ts.push((0, ls.z)()), !1 !== ss.dropCursor && Ts.push((0, ls.C)()), !1 !== ss.allowMultipleSelections && Ts.push(Ks.n.allowMultipleSelections.of(!0)), !1 !== ss.indentOnInput && Ts.push((0, Fs.P)()), !1 !== ss.syntaxHighlighting && Ts.push((0, Fs.cb)(Fs.m, {
          fallback: !0
        })), !1 !== ss.bracketMatching && Ts.push((0, Fs.j)()), !1 !== ss.closeBrackets && Ts.push((0, gQ.g)()), !1 !== ss.autocompletion && Ts.push((0, gQ.e)()), !1 !== ss.rectangularSelection && Ts.push((0, ls._)()), !1 !== Qs && Ts.push((0, ls.v)()), !1 !== ss.highlightActiveLine && Ts.push((0, ls.L)()), !1 !== ss.highlightSelectionMatches && Ts.push((0, YQ.i)()), ss.tabSize && "number" === typeof ss.tabSize && Ts.push(Fs.W.of(" ".repeat(ss.tabSize))), Ts.concat([ls.R.of(fs.flat())]).filter(Boolean)
      },
      XQ = fs(54184);
    const RQ = "#e5c07b",
      PQ = "#e06c75",
      oQ = "#56b6c2",
      SQ = "#ffffff",
      sf = "#abb2bf",
      Qf = "#7d8799",
      ff = "#61afef",
      Tf = "#98c379",
      wf = "#d19a66",
      Df = "#c678dd",
      Kf = "#21252b",
      lf = "#2c313a",
      Ff = "#282c34",
      vf = "#353a42",
      Uf = "#3E4451",
      Hf = "#528bff",
      af = ls.k.theme({
        "&": {
          color: sf,
          backgroundColor: Ff
        },
        ".cm-content": {
          caretColor: Hf
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: Hf
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: Uf
        },
        ".cm-panels": {
          backgroundColor: Kf,
          color: sf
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
          backgroundColor: Ff,
          color: Qf,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: lf
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#ddd"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: vf
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: vf,
          borderBottomColor: vf
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: lf,
            color: sf
          }
        }
      }, {
        dark: !0
      }),
      Bf = Fs.c.define([{
        tag: XQ.k.keyword,
        color: Df
      }, {
        tag: [XQ.k.name, XQ.k.deleted, XQ.k.character, XQ.k.propertyName, XQ.k.macroName],
        color: PQ
      }, {
        tag: [XQ.k.function(XQ.k.variableName), XQ.k.labelName],
        color: ff
      }, {
        tag: [XQ.k.color, XQ.k.constant(XQ.k.name), XQ.k.standard(XQ.k.name)],
        color: wf
      }, {
        tag: [XQ.k.definition(XQ.k.name), XQ.k.separator],
        color: sf
      }, {
        tag: [XQ.k.typeName, XQ.k.className, XQ.k.number, XQ.k.changed, XQ.k.annotation, XQ.k.modifier, XQ.k.self, XQ.k.namespace],
        color: RQ
      }, {
        tag: [XQ.k.operator, XQ.k.operatorKeyword, XQ.k.url, XQ.k.escape, XQ.k.regexp, XQ.k.link, XQ.k.special(XQ.k.string)],
        color: oQ
      }, {
        tag: [XQ.k.meta, XQ.k.comment],
        color: Qf
      }, {
        tag: XQ.k.strong,
        fontWeight: "bold"
      }, {
        tag: XQ.k.emphasis,
        fontStyle: "italic"
      }, {
        tag: XQ.k.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: XQ.k.link,
        color: Qf,
        textDecoration: "underline"
      }, {
        tag: XQ.k.heading,
        fontWeight: "bold",
        color: PQ
      }, {
        tag: [XQ.k.atom, XQ.k.bool, XQ.k.special(XQ.k.variableName)],
        color: wf
      }, {
        tag: [XQ.k.processingInstruction, XQ.k.string, XQ.k.inserted],
        color: Tf
      }, {
        tag: XQ.k.invalid,
        color: SQ
      }]),
      Of = [af, (0, Fs.cb)(Bf)];
    var Af = ls.k.theme({
      "&": {
        backgroundColor: "#fff"
      }
    }, {
      dark: !1
    });
    class Mf {
      constructor(ss, Qs) {
        this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = Qs, this.timeoutMS = Qs, this.callbacks.push(ss)
      }
      kH() {
        if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
          this.isTimeExhausted = !0;
          var ss = this.callbacks.slice();
          this.callbacks.length = 0, ss.forEach((ss => {
            try {
              ss()
            } catch (Qs) {
              console.error("TimeoutLatch callback error:", Qs)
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
    class yf {
      constructor() {
        this.interval = null, this.latches = new Set
      }
      add(ss) {
        this.latches.add(ss), this.start()
      }
      remove(ss) {
        this.latches.delete(ss), 0 === this.latches.size && this.stop()
      }
      start() {
        null === this.interval && (this.interval = setInterval((() => {
          this.latches.forEach((ss => {
            ss.kH(), ss.isDone && this.remove(ss)
          }))
        }), 1))
      }
      stop() {
        null !== this.interval && (clearInterval(this.interval), this.interval = null)
      }
    }
    var ef = null,
      nf = Ks.e.define(),
      Nf = [];

    function Gf(ss) {
      var {
        value: Qs,
        selection: fs,
        onChange: Ts,
        onStatistics: ws,
        onCreateEditor: Fs,
        onUpdate: vs,
        extensions: Us = Nf,
        autoFocus: Hs,
        theme: as = "light",
        height: Bs = null,
        minHeight: Os = null,
        maxHeight: As = null,
        width: Ms = null,
        minWidth: ys = null,
        maxWidth: es = null,
        placeholder: ns = "",
        editable: Ns = !0,
        readOnly: cs = !1,
        indentWithTab: Gs = !0,
        basicSetup: Cs = !0,
        root: ks,
        initialState: hs
      } = ss, [Zs, Ls] = (0, Ds.useState)(), [ds, ts] = (0, Ds.useState)(), [rs, us] = (0, Ds.useState)(), Is = (0, Ds.useState)((() => ({
        current: null
      })))[0], ps = (0, Ds.useState)((() => ({
        current: null
      })))[0], xs = ls.k.theme({
        "&": {
          height: Bs,
          minHeight: Os,
          maxHeight: As,
          width: Ms,
          minWidth: ys,
          maxWidth: es
        },
        "& .cm-scroller": {
          height: "100% !important"
        }
      }), qs = ls.k.updateListener.of((ss => {
        if (ss.docChanged && "function" === typeof Ts && !ss.transactions.some((ss => ss.annotation(nf)))) {
          Is.current ? Is.current.reset() : (Is.current = new Mf((() => {
            if (ps.current) {
              var ss = ps.current;
              ps.current = null, ss()
            }
            Is.current = null
          }), 200), ("undefined" === typeof window ? new yf : (ef || (ef = new yf), ef)).add(Is.current));
          var Qs = ss.state.doc.toString();
          Ts(Qs, ss)
        }
        ws && ws((ss => ({
          line: ss.state.doc.lineAt(ss.state.selection.main.from),
          lineCount: ss.state.doc.lines,
          lineBreak: ss.state.lineBreak,
          length: ss.state.doc.length,
          readOnly: ss.state.readOnly,
          tabSize: ss.state.tabSize,
          selection: ss.state.selection,
          selectionAsSingle: ss.state.selection.asSingle().main,
          DM: ss.state.selection.DM,
          selectionCode: ss.state.sliceDoc(ss.state.selection.main.from, ss.state.selection.main.to),
          selections: ss.state.selection.DM.map((Qs => ss.state.sliceDoc(Qs.from, Qs.to))),
          selectedText: ss.state.selection.DM.some((ss => !ss.empty))
        }))(ss))
      })), ms = function(ss) {
        void 0 === ss && (ss = {});
        var {
          indentWithTab: Qs = !0,
          editable: fs = !0,
          readOnly: Ts = !1,
          theme: ws = "light",
          placeholder: Ds = "",
          basicSetup: Fs = !0
        } = ss, vs = [];
        switch (Qs && vs.unshift(ls.R.of([zQ])), Fs && ("boolean" === typeof Fs ? vs.unshift(WQ()) : vs.unshift(WQ(Fs))), Ds && vs.unshift((0, ls.X)(Ds)), ws) {
          case "light":
            vs.push(Af);
            break;
          case "dark":
            vs.push(Of);
            break;
          case "none":
            break;
          default:
            vs.push(ws)
        }
        return !1 === fs && vs.push(ls.k.editable.of(!1)), Ts && vs.push(Ks.n.readOnly.of(!0)), [...vs]
      }({
        theme: as,
        editable: Ns,
        readOnly: cs,
        placeholder: ns,
        indentWithTab: Gs,
        basicSetup: Cs
      }), is = [qs, xs, ...ms];
      return vs && "function" === typeof vs && is.push(ls.k.updateListener.of(vs)), is = is.concat(Us), (0, Ds.useLayoutEffect)((() => {
        if (Zs && !rs) {
          var ss = {
              doc: Qs,
              selection: fs,
              extensions: is
            },
            Ts = hs ? Ks.n.fromJSON(hs.json, ss, hs.fields) : Ks.n.create(ss);
          if (us(Ts), !ds) {
            var ws = new ls.k({
              state: Ts,
              parent: Zs,
              root: ks
            });
            ts(ws), Fs && Fs(ws, Ts)
          }
        }
        return () => {
          ds && (us(void 0), ts(void 0))
        }
      }), [Zs, rs]), (0, Ds.useEffect)((() => {
        ss.container && Ls(ss.container)
      }), [ss.container]), (0, Ds.useEffect)((() => () => {
        ds && (ds.destroy(), ts(void 0)), Is.current && (Is.current.cancel(), Is.current = null)
      }), [ds]), (0, Ds.useEffect)((() => {
        Hs && ds && ds.focus()
      }), [Hs, ds]), (0, Ds.useEffect)((() => {
        ds && ds.dispatch({
          effects: Ks.F.reconfigure.of(is)
        })
      }), [as, Us, Bs, Os, As, Ms, ys, es, ns, Ns, cs, Gs, Cs, Ts, vs]), (0, Ds.useEffect)((() => {
        if (void 0 !== Qs) {
          var ss = ds ? ds.state.doc.toString() : "";
          if (ds && Qs !== ss) {
            var fs = () => {
              ds && Qs !== ds.state.doc.toString() && ds.dispatch({
                changes: {
                  from: 0,
                  to: ds.state.doc.toString().length,
                  insert: Qs || ""
                },
                annotations: [nf.of(!0)]
              })
            };
            Is.current && !Is.current.isDone ? ps.current = fs : fs()
          }
        }
      }), [Qs, ds]), {
        state: rs,
        setState: us,
        view: ds,
        setView: ts,
        container: Zs,
        setContainer: Ls
      }
    }
    var jf = fs(1357),
      Cf = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly", "root", "initialState"],
      kf = (0, Ds.forwardRef)(((ss, Qs) => {
        var {
          className: fs,
          value: Ks = "",
          selection: ls,
          extensions: Fs = [],
          onChange: vs,
          onStatistics: Us,
          onCreateEditor: Hs,
          onUpdate: as,
          autoFocus: Bs,
          theme: Os = "light",
          height: As,
          minHeight: Ms,
          maxHeight: ys,
          width: es,
          minWidth: ns,
          maxWidth: Ns,
          basicSetup: cs,
          placeholder: Gs,
          indentWithTab: Cs,
          editable: ks,
          readOnly: hs,
          root: Zs,
          initialState: Ls
        } = ss, ds = (0, ws.d)(ss, Cf), ts = (0, Ds.useRef)(null), {
          state: rs,
          view: us,
          container: Is,
          setContainer: ps
        } = Gf({
          root: Zs,
          value: Ks,
          autoFocus: Bs,
          theme: Os,
          height: As,
          minHeight: Ms,
          maxHeight: ys,
          width: es,
          minWidth: ns,
          maxWidth: Ns,
          basicSetup: cs,
          placeholder: Gs,
          indentWithTab: Cs,
          editable: ks,
          readOnly: hs,
          selection: ls,
          onChange: vs,
          onStatistics: Us,
          onCreateEditor: Hs,
          onUpdate: as,
          extensions: Fs,
          initialState: Ls
        });
        (0, Ds.useImperativeHandle)(Qs, (() => ({
          editor: ts.current,
          state: rs,
          view: us
        })), [ts, Is, rs, us]);
        var xs = (0, Ds.useCallback)((ss => {
          ts.current = ss, ps(ss)
        }), [ps]);
        if ("string" !== typeof Ks) throw new Error("value must be typeof string but got " + typeof Ks);
        var qs = "string" === typeof Os ? "cm-theme-" + Os : "cm-theme";
        return (0, jf.jsx)("div", (0, Ts.d)({
          ref: xs,
          className: qs + (fs ? " " + fs : "")
        }, ds))
      }));
    kf.displayName = "CodeMirror";
    const hf = kf
  },
  54165: (ss, Qs, fs) => {
    function Ts() {
      var ss = arguments[0];
      "string" == typeof ss && (ss = document.createElement(ss));
      var Qs = 1,
        fs = arguments[1];
      if (fs && "object" == typeof fs && null == fs.nodeType && !Array.isArray(fs)) {
        for (var Ts in fs)
          if (Object.prototype.hasOwnProperty.call(fs, Ts)) {
            var Ds = fs[Ts];
            "string" == typeof Ds ? ss.setAttribute(Ts, Ds) : null != Ds && (ss[Ts] = Ds)
          } Qs++
      }
      for (; Qs < arguments.length; Qs++) ws(ss, arguments[Qs]);
      return ss
    }

    function ws(ss, Qs) {
      if ("string" == typeof Qs) ss.appendChild(document.createTextNode(Qs));
      else if (null == Qs);
      else if (null != Qs.nodeType) ss.appendChild(Qs);
      else {
        if (!Array.isArray(Qs)) throw new RangeError("Unsupported child node: " + Qs);
        for (var fs = 0; fs < Qs.length; fs++) ws(ss, Qs[fs])
      }
    }
    fs.d(Qs, {
      d: () => Ts
    })
  },
  54161: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ks
    });
    const Ts = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
      ws = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
      Ds = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
    class Ks {
      constructor(ss, Qs) {
        this.rules = [];
        let {
          finish: fs
        } = Qs || {};

        function Ts(ss) {
          return /^@/.test(ss) ? [ss] : ss.split(/,\s*/)
        }

        function ws(ss, Qs, Ds, Ks) {
          let ls = [],
            Fs = /^@(\w+)\b/.exec(ss[0]),
            vs = Fs && "keyframes" == Fs[1];
          if (Fs && null == Qs) return Ds.push(ss[0] + ";");
          for (let fs in Qs) {
            let Ks = Qs[fs];
            if (/&/.test(fs)) ws(fs.split(/,\s*/).map((Qs => ss.map((ss => Qs.replace(/&/, ss))))).reduce(((ss, Qs) => ss.concat(Qs))), Ks, Ds);
            else if (Ks && "object" == typeof Ks) {
              if (!Fs) throw new RangeError("The value of a property (" + fs + ") should be a primitive value.");
              ws(Ts(fs), Ks, ls, vs)
            } else null != Ks && ls.push(fs.replace(/_.*/, "").replace(/[A-Z]/g, (ss => "-" + ss.toLowerCase())) + ": " + Ks + ";")
          }(ls.length || vs) && Ds.push((!fs || Fs || Ks ? ss : ss.map(fs)).join(", ") + " {" + ls.join(" ") + "}")
        }
        for (let Ds in ss) ws(Ts(Ds), ss[Ds], this.rules)
      }
      getRules() {
        return this.rules.join("\n")
      }
      static newName() {
        let ss = Ds[Ts] || 1;
        return Ds[Ts] = ss + 1, "\u037c" + ss.toString(36)
      }
      static mount(ss, Qs, fs) {
        let Ts = ss[ws],
          Ds = fs && fs.nonce;
        Ts ? Ds && Ts.setNonce(Ds) : Ts = new Fs(ss, Ds), Ts.mount(Array.isArray(Qs) ? Qs : [Qs], ss)
      }
    }
    let ls = new Map;
    class Fs {
      constructor(ss, Qs) {
        let fs = ss.ownerDocument || ss,
          Ts = fs.defaultView;
        if (!ss.head && ss.adoptedStyleSheets && Ts.CSSStyleSheet) {
          let Qs = ls.get(fs);
          if (Qs) return ss[ws] = Qs;
          this.sheet = new Ts.CSSStyleSheet, ls.set(fs, this)
        } else this.styleTag = fs.createElement("style"), Qs && this.styleTag.setAttribute("nonce", Qs);
        this.modules = [], ss[ws] = this
      }
      mount(ss, Qs) {
        let fs = this.sheet,
          Ts = 0,
          ws = 0;
        for (let Ds = 0; Ds < ss.length; Ds++) {
          let Qs = ss[Ds],
            Ks = this.modules.indexOf(Qs);
          if (Ks < ws && Ks > -1 && (this.modules.splice(Ks, 1), ws--, Ks = -1), -1 == Ks) {
            if (this.modules.splice(ws++, 0, Qs), fs)
              for (let ss = 0; ss < Qs.rules.length; ss++) fs.insertRule(Qs.rules[ss], Ts++)
          } else {
            for (; ws < Ks;) Ts += this.modules[ws++].rules.length;
            Ts += Qs.rules.length, ws++
          }
        }
        if (fs) Qs.adoptedStyleSheets.indexOf(this.sheet) < 0 && (Qs.adoptedStyleSheets = [this.sheet, ...Qs.adoptedStyleSheets]);
        else {
          let ss = "";
          for (let Qs = 0; Qs < this.modules.length; Qs++) ss += this.modules[Qs].getRules() + "\n";
          this.styleTag.textContent = ss;
          let fs = Qs.head || Qs;
          this.styleTag.parentNode != fs && fs.insertBefore(this.styleTag, fs.firstChild)
        }
      }
      setNonce(ss) {
        this.styleTag && this.styleTag.getAttribute("nonce") != ss && this.styleTag.setAttribute("nonce", ss)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);