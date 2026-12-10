export const id = 660;
export const ids = [660];
export const modules = {
  57034: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => hw,
      g: () => Fw,
      i: () => Cw,
      l: () => bs,
      p: () => Sw,
      q: () => os,
      s: () => xw
    });
    var us = Gs(57041),
      ns = Gs(57050),
      cs = Gs(57070);
    class Es {
      constructor(ss, ws, Gs, us) {
        this.state = ss, this.pos = ws, this.explicit = Gs, this.view = us, this.abortListeners = [], this.abortOnDocChange = !1
      }
      tokenBefore(ss) {
        let ws = (0, cs.cb)(this.state).resolveInner(this.pos, -1);
        for (; ws && ss.indexOf(ws.name) < 0;) ws = ws.parent;
        return ws ? {
          from: ws.from,
          to: this.pos,
          text: this.state.sliceDoc(ws.from, this.pos),
          type: ws.type
        } : null
      }
      matchBefore(ss) {
        let ws = this.state.doc.lineAt(this.pos),
          Gs = Math.max(ws.from, this.pos - 250),
          us = ws.text.slice(Gs - ws.from, this.pos - ws.from),
          ns = us.search(Ps(ss, !1));
        return ns < 0 ? null : {
          from: Gs + ns,
          to: this.pos,
          text: us.slice(ns)
        }
      }
      get aborted() {
        return null == this.abortListeners
      }
      addEventListener(ss, ws, Gs) {
        "abort" == ss && this.abortListeners && (this.abortListeners.push(ws), Gs && Gs.onDocChange && (this.abortOnDocChange = !0))
      }
    }

    function Ks(ss) {
      let ws = Object.keys(ss).join(""),
        Gs = /\w/.test(ws);
      return Gs && (ws = ws.replace(/\w/g, "")), `[${Gs?"\\w":""}${ws.replace(/[^\w\s]/g,"\\$&")}]`
    }

    function bs(ss) {
      let ws = ss.map((ss => "string" == typeof ss ? {
          label: ss
        } : ss)),
        [Gs, us] = ws.every((ss => /^\w+$/.test(ss.label))) ? [/\w*$/, /\w+$/] : function(ss) {
          let ws = Object.create(null),
            Gs = Object.create(null);
          for (let {
              label: ns
            }
            of ss) {
            ws[ns[0]] = !0;
            for (let ss = 1; ss < ns.length; ss++) Gs[ns[ss]] = !0
          }
          let us = Ks(ws) + Ks(Gs) + "*$";
          return [new RegExp("^" + us), new RegExp(us)]
        }(ws);
      return ss => {
        let ns = ss.matchBefore(us);
        return ns || ss.explicit ? {
          from: ns ? ns.from : ss.pos,
          options: ws,
          validFor: Gs
        } : null
      }
    }

    function os(ss, ws) {
      return Gs => {
        for (let ws = (0, cs.cb)(Gs.state).resolveInner(Gs.pos, -1); ws; ws = ws.parent) {
          if (ss.indexOf(ws.name) > -1) return null;
          if (ws.type.isTop) break
        }
        return ws(Gs)
      }
    }
    class Zs {
      constructor(ss, ws, Gs, us) {
        this.completion = ss, this.source = ws, this.match = Gs, this.score = us
      }
    }

    function Us(ss) {
      return ss.selection.main.from
    }

    function Ps(ss, ws) {
      var Gs;
      let {
        source: us
      } = ss, ns = ws && "^" != us[0], cs = "$" != us[us.length - 1];
      return ns || cs ? new RegExp(`${ns?"^":""}(?:${us})${cs?"$":""}`, null !== (Gs = ss.flags) && void 0 !== Gs ? Gs : ss.ignoreCase ? "i" : "") : ss
    }
    const xs = us.d.define();

    function qs(ss, ws, Gs, ns) {
      let {
        main: cs
      } = ss.selection, Es = Gs - cs.from, Ks = ns - cs.from;
      return {
        ...ss.changeByRange((bs => {
          if (bs != cs && Gs != ns && ss.sliceDoc(bs.from + Es, bs.from + Ks) != ss.sliceDoc(Gs, ns)) return {
            range: bs
          };
          let os = ss.toText(ws);
          return {
            changes: {
              from: bs.from + Es,
              to: ns == cs.from ? bs.to : bs.from + Ks,
              insert: os
            },
            range: us.k.cursor(bs.from + Es + os.length)
          }
        })),
        scrollIntoView: !0,
        userEvent: "input.complete"
      }
    }
    const ks = new WeakMap;

    function Qs(ss) {
      if (!Array.isArray(ss)) return ss;
      let ws = ks.get(ss);
      return ws || ks.set(ss, ws = bs(ss)), ws
    }
    const Ms = us.C.define(),
      ls = us.C.define();
    class Cs {
      constructor(ss) {
        this.pattern = ss, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
        for (let ws = 0; ws < ss.length;) {
          let Gs = (0, us.P)(ss, ws),
            ns = (0, us.T)(Gs);
          this.chars.push(Gs);
          let cs = ss.slice(ws, ws + ns),
            Es = cs.toUpperCase();
          this.folded.push((0, us.P)(Es == cs ? cs.toLowerCase() : Es, 0)), ws += ns
        }
        this.astral = ss.length != this.chars.length
      }
      ret(ss, ws) {
        return this.score = ss, this.matched = ws, this
      }
      match(ss) {
        if (0 == this.pattern.length) return this.ret(-100, []);
        if (ss.length < this.pattern.length) return null;
        let {
          chars: ws,
          folded: Gs,
          any: ns,
          precise: cs,
          byWord: Es
        } = this;
        if (1 == ws.length) {
          let ns = (0, us.P)(ss, 0),
            cs = (0, us.T)(ns),
            Es = cs == ss.length ? 0 : -100;
          if (ns == ws[0]);
          else {
            if (ns != Gs[0]) return null;
            Es += -200
          }
          return this.ret(Es, [0, cs])
        }
        let Ks = ss.indexOf(this.pattern);
        if (0 == Ks) return this.ret(ss.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
        let bs = ws.length,
          os = 0;
        if (Ks < 0) {
          for (let cs = 0, Es = Math.min(ss.length, 200); cs < Es && os < bs;) {
            let Es = (0, us.P)(ss, cs);
            Es != ws[os] && Es != Gs[os] || (ns[os++] = cs), cs += (0, us.T)(Es)
          }
          if (os < bs) return null
        }
        let Zs = 0,
          Us = 0,
          Ps = !1,
          xs = 0,
          qs = -1,
          ks = -1,
          Qs = /[a-z]/.test(ss),
          Ms = !0;
        for (let ls = 0, Cs = Math.min(ss.length, 200), ms = 0; ls < Cs && Us < bs;) {
          let ns = (0, us.P)(ss, ls);
          Ks < 0 && (Zs < bs && ns == ws[Zs] && (cs[Zs++] = ls), xs < bs && (ns == ws[xs] || ns == Gs[xs] ? (0 == xs && (qs = ls), ks = ls + 1, xs++) : xs = 0));
          let os, Cs = ns < 255 ? ns >= 48 && ns <= 57 || ns >= 97 && ns <= 122 ? 2 : ns >= 65 && ns <= 90 ? 1 : 0 : (os = (0, us.db)(ns)) != os.toLowerCase() ? 1 : os != os.toUpperCase() ? 2 : 0;
          (!ls || 1 == Cs && Qs || 0 == ms && 0 != Cs) && (ws[Us] == ns || Gs[Us] == ns && (Ps = !0) ? Es[Us++] = ls : Es.length && (Ms = !1)), ms = Cs, ls += (0, us.T)(ns)
        }
        return Us == bs && 0 == Es[0] && Ms ? this.result((Ps ? -200 : 0) - 100, Es, ss) : xs == bs && 0 == qs ? this.ret(-200 - ss.length + (ks == ss.length ? 0 : -100), [0, ks]) : Ks > -1 ? this.ret(-700 - ss.length, [Ks, Ks + this.pattern.length]) : xs == bs ? this.ret(-900 - ss.length, [qs, ks]) : Us == bs ? this.result((Ps ? -200 : 0) - 100 - 700 + (Ms ? 0 : -1100), Es, ss) : 2 == ws.length ? null : this.result((ns[0] ? -700 : 0) - 200 - 1100, ns, ss)
      }
      result(ss, ws, Gs) {
        let ns = [],
          cs = 0;
        for (let Es of ws) {
          let ss = Es + (this.astral ? (0, us.T)((0, us.P)(Gs, Es)) : 1);
          cs && ns[cs - 1] == Es ? ns[cs - 1] = ss : (ns[cs++] = Es, ns[cs++] = ss)
        }
        return this.ret(ss - Gs.length, ns)
      }
    }
    class ms {
      constructor(ss) {
        this.pattern = ss, this.matched = [], this.score = 0, this.folded = ss.toLowerCase()
      }
      match(ss) {
        if (ss.length < this.pattern.length) return null;
        let ws = ss.slice(0, this.pattern.length),
          Gs = ws == this.pattern ? 0 : ws.toLowerCase() == this.folded ? -200 : null;
        return null == Gs ? null : (this.matched = [0, ws.length], this.score = Gs + (ss.length == this.pattern.length ? 0 : -100), this)
      }
    }
    const gs = us.q.define({
      combine: ss => (0, us.W)(ss, {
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
        positionInfo: Ds,
        filterStrict: !1,
        compareCompletions: (ss, ws) => (ss.sortText || ss.label).localeCompare(ws.sortText || ws.label),
        interactionDelay: 75,
        updateSyncTime: 100
      }, {
        defaultKeymap: (ss, ws) => ss && ws,
        closeOnBlur: (ss, ws) => ss && ws,
        icons: (ss, ws) => ss && ws,
        tooltipClass: (ss, ws) => Gs => rs(ss(Gs), ws(Gs)),
        optionClass: (ss, ws) => Gs => rs(ss(Gs), ws(Gs)),
        addToOptions: (ss, ws) => ss.concat(ws),
        filterStrict: (ss, ws) => ss || ws
      })
    });

    function rs(ss, ws) {
      return ss ? ws ? ss + " " + ws : ss : ws
    }

    function Ds(ss, ws, Gs, us, cs, Es) {
      let Ks, bs, os = ss.textDirection == ns.e.RTL,
        Zs = os,
        Us = !1,
        Ps = "top",
        xs = ws.left - cs.left,
        qs = cs.right - ws.right,
        ks = us.right - us.left,
        Qs = us.bottom - us.top;
      if (Zs && xs < Math.min(ks, qs) ? Zs = !1 : !Zs && qs < Math.min(ks, xs) && (Zs = !0), ks <= (Zs ? xs : qs)) Ks = Math.max(cs.top, Math.min(Gs.top, cs.bottom - Qs)) - ws.top, bs = Math.min(400, Zs ? xs : qs);
      else {
        Us = !0, bs = Math.min(400, (os ? ws.right : cs.right - ws.left) - 30);
        let ss = cs.bottom - ws.bottom;
        ss >= Qs || ss > ws.top ? Ks = Gs.bottom - ws.top : (Ps = "bottom", Ks = ws.bottom - Gs.top)
      }
      return {
        style: `${Ps}: ${Ks/((ws.bottom-ws.top)/Es.offsetHeight)}px; max-width: ${bs/((ws.right-ws.left)/Es.offsetWidth)}px`,
        class: "cm-completionInfo-" + (Us ? os ? "left-narrow" : "right-narrow" : Zs ? "left" : "right")
      }
    }
    const ys = us.C.define();

    function Fs(ss, ws, Gs) {
      if (ss <= Gs) return {
        from: 0,
        to: ss
      };
      if (ws < 0 && (ws = 0), ws <= ss >> 1) {
        let ss = Math.floor(ws / Gs);
        return {
          from: ss * Gs,
          to: (ss + 1) * Gs
        }
      }
      let us = Math.floor((ss - ws) / Gs);
      return {
        from: ss - (us + 1) * Gs,
        to: ss - us * Gs
      }
    }
    class zs {
      constructor(ss, ws, Gs) {
        this.view = ss, this.stateField = ws, this.applyCompletion = Gs, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
          read: () => this.measureInfo(),
          write: ss => this.placeInfo(ss),
          key: this
        }, this.space = null, this.currentClass = "";
        let us = ss.state.field(ws),
          {
            options: ns,
            selected: cs
          } = us.open,
          Es = ss.state.facet(gs);
        this.optionContent = function(ss) {
          let ws = ss.addToOptions.slice();
          return ss.icons && ws.push({
            render(ss) {
              let ws = document.createElement("div");
              return ws.classList.add("cm-completionIcon"), ss.type && ws.classList.add(...ss.type.split(/\s+/g).map((ss => "cm-completionIcon-" + ss))), ws.setAttribute("aria-hidden", "true"), ws
            },
            position: 20
          }), ws.push({
            render(ss, ws, Gs, us) {
              let ns = document.createElement("span");
              ns.className = "cm-completionLabel";
              let cs = ss.displayLabel || ss.label,
                Es = 0;
              for (let Ks = 0; Ks < us.length;) {
                let ss = us[Ks++],
                  ws = us[Ks++];
                ss > Es && ns.appendChild(document.createTextNode(cs.slice(Es, ss)));
                let Gs = ns.appendChild(document.createElement("span"));
                Gs.appendChild(document.createTextNode(cs.slice(ss, ws))), Gs.className = "cm-completionMatchedText", Es = ws
              }
              return Es < cs.length && ns.appendChild(document.createTextNode(cs.slice(Es))), ns
            },
            position: 50
          }, {
            render(ss) {
              if (!ss.detail) return null;
              let ws = document.createElement("span");
              return ws.className = "cm-completionDetail", ws.textContent = ss.detail, ws
            },
            position: 80
          }), ws.sort(((ss, ws) => ss.position - ws.position)).map((ss => ss.render))
        }(Es), this.optionClass = Es.optionClass, this.tooltipClass = Es.tooltipClass, this.range = Fs(ns.length, cs, Es.maxRenderedOptions), this.dom = document.createElement("div"), this.dom.className = "cm-tooltip-autocomplete", this.updateTooltipClass(ss.state), this.dom.addEventListener("mousedown", (Gs => {
          let {
            options: us
          } = ss.state.field(ws).open;
          for (let ws, ns = Gs.target; ns && ns != this.dom; ns = ns.parentNode)
            if ("LI" == ns.nodeName && (ws = /-(\d+)$/.exec(ns.id)) && +ws[1] < us.length) return this.applyCompletion(ss, us[+ws[1]]), void Gs.preventDefault();
          if (Gs.target == this.list) {
            let ws = this.list.classList.contains("cm-completionListIncompleteTop") && Gs.clientY < this.list.firstChild.getBoundingClientRect().top ? this.range.from - 1 : this.list.classList.contains("cm-completionListIncompleteBottom") && Gs.clientY > this.list.lastChild.getBoundingClientRect().bottom ? this.range.to : null;
            null != ws && (ss.dispatch({
              effects: ys.of(ws)
            }), Gs.preventDefault())
          }
        })), this.dom.addEventListener("focusout", (ws => {
          let Gs = ss.state.field(this.stateField, !1);
          Gs && Gs.tooltip && ss.state.facet(gs).closeOnBlur && ws.relatedTarget != ss.contentDOM && ss.dispatch({
            effects: ls.of(null)
          })
        })), this.showOptions(ns, us.id)
      }
      mount() {
        this.updateSel()
      }
      showOptions(ss, ws) {
        this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(ss, ws, this.range)), this.list.addEventListener("scroll", (() => {
          this.info && this.view.requestMeasure(this.placeInfoReq)
        }))
      }
      update(ss) {
        var ws;
        let Gs = ss.state.field(this.stateField),
          us = ss.startState.field(this.stateField);
        if (this.updateTooltipClass(ss.state), Gs != us) {
          let {
            options: ns,
            selected: cs,
            disabled: Es
          } = Gs.open;
          us.open && us.open.options == ns || (this.range = Fs(ns.length, cs, ss.state.facet(gs).maxRenderedOptions), this.showOptions(ns, Gs.id)), this.updateSel(), Es != (null === (ws = us.open) || void 0 === ws ? void 0 : ws.disabled) && this.dom.classList.toggle("cm-tooltip-autocomplete-disabled", !!Es)
        }
      }
      updateTooltipClass(ss) {
        let ws = this.tooltipClass(ss);
        if (ws != this.currentClass) {
          for (let ss of this.currentClass.split(" ")) ss && this.dom.classList.remove(ss);
          for (let ss of ws.split(" ")) ss && this.dom.classList.add(ss);
          this.currentClass = ws
        }
      }
      positioned(ss) {
        this.space = ss, this.info && this.view.requestMeasure(this.placeInfoReq)
      }
      updateSel() {
        let ss = this.view.state.field(this.stateField),
          ws = ss.open;
        (ws.selected > -1 && ws.selected < this.range.from || ws.selected >= this.range.to) && (this.range = Fs(ws.options.length, ws.selected, this.view.state.facet(gs).maxRenderedOptions), this.showOptions(ws.options, ss.id));
        let Gs = this.updateSelectedOption(ws.selected);
        if (Gs) {
          this.destroyInfo();
          let {
            completion: us
          } = ws.options[ws.selected], {
            info: cs
          } = us;
          if (!cs) return;
          let Es = "string" === typeof cs ? document.createTextNode(cs) : cs(us);
          if (!Es) return;
          "then" in Es ? Es.then((ws => {
            ws && this.view.state.field(this.stateField, !1) == ss && this.addInfoPane(ws, us)
          })).catch((ss => (0, ns.ab)(this.view.state, ss, "completion info"))) : (this.addInfoPane(Es, us), Gs.setAttribute("aria-describedby", this.info.id))
        }
      }
      addInfoPane(ss, ws) {
        this.destroyInfo();
        let Gs = this.info = document.createElement("div");
        if (Gs.className = "cm-tooltip cm-completionInfo", Gs.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != ss.nodeType) Gs.appendChild(ss), this.infoDestroy = null;
        else {
          let {
            dom: ws,
            destroy: us
          } = ss;
          Gs.appendChild(ws), this.infoDestroy = us || null
        }
        this.dom.appendChild(Gs), this.view.requestMeasure(this.placeInfoReq)
      }
      updateSelectedOption(ss) {
        let ws = null;
        for (let Gs = this.list.firstChild, us = this.range.from; Gs; Gs = Gs.nextSibling, us++) "LI" == Gs.nodeName && Gs.id ? us == ss ? Gs.hasAttribute("aria-selected") || (Gs.setAttribute("aria-selected", "true"), ws = Gs) : Gs.hasAttribute("aria-selected") && (Gs.removeAttribute("aria-selected"), Gs.removeAttribute("aria-describedby")) : us--;
        return ws && function(ss, ws) {
          let Gs = ss.getBoundingClientRect(),
            us = ws.getBoundingClientRect(),
            ns = Gs.height / ss.offsetHeight;
          us.top < Gs.top ? ss.scrollTop -= (Gs.top - us.top) / ns : us.bottom > Gs.bottom && (ss.scrollTop += (us.bottom - Gs.bottom) / ns)
        }(this.list, ws), ws
      }
      measureInfo() {
        let ss = this.dom.querySelector("[aria-selected]");
        if (!ss || !this.info) return null;
        let ws = this.dom.getBoundingClientRect(),
          Gs = this.info.getBoundingClientRect(),
          us = ss.getBoundingClientRect(),
          ns = this.space;
        if (!ns) {
          let ss = this.dom.ownerDocument.documentElement;
          ns = {
            left: 0,
            top: 0,
            right: ss.clientWidth,
            bottom: ss.clientHeight
          }
        }
        return us.top > Math.min(ns.bottom, ws.bottom) - 10 || us.bottom < Math.max(ns.top, ws.top) + 10 ? null : this.view.state.facet(gs).positionInfo(this.view, ws, us, Gs, ns, this.dom)
      }
      placeInfo(ss) {
        this.info && (ss ? (ss.style && (this.info.style.cssText = ss.style), this.info.className = "cm-tooltip cm-completionInfo " + (ss.class || "")) : this.info.style.cssText = "top: -1e6px")
      }
      createListBox(ss, ws, Gs) {
        const us = document.createElement("ul");
        us.id = ws, us.setAttribute("role", "listbox"), us.setAttribute("aria-expanded", "true"), us.setAttribute("aria-label", this.view.state.phrase("Completions")), us.addEventListener("mousedown", (ss => {
          ss.target == us && ss.preventDefault()
        }));
        let ns = null;
        for (let cs = Gs.from; cs < Gs.to; cs++) {
          let {
            completion: Es,
            match: Ks
          } = ss[cs], {
            section: bs
          } = Es;
          if (bs) {
            let ss = "string" == typeof bs ? bs : bs.name;
            if (ss != ns && (cs > Gs.from || 0 == Gs.from))
              if (ns = ss, "string" != typeof bs && bs.header) us.appendChild(bs.header(bs));
              else {
                us.appendChild(document.createElement("completion-section")).textContent = ss
              }
          }
          const os = us.appendChild(document.createElement("li"));
          os.id = ws + "-" + cs, os.setAttribute("role", "option");
          let Zs = this.optionClass(Es);
          Zs && (os.className = Zs);
          for (let ss of this.optionContent) {
            let ws = ss(Es, this.view.state, this.view, Ks);
            ws && os.appendChild(ws)
          }
        }
        return Gs.from && us.classList.add("cm-completionListIncompleteTop"), Gs.to < ss.length && us.classList.add("cm-completionListIncompleteBottom"), us
      }
      destroyInfo() {
        this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
      }
      destroy() {
        this.destroyInfo()
      }
    }

    function Os(ss, ws) {
      return Gs => new zs(Gs, ss, ws)
    }

    function Is(ss) {
      return 100 * (ss.boost || 0) + (ss.apply ? 10 : 0) + (ss.info ? 5 : 0) + (ss.type ? 1 : 0)
    }
    class es {
      constructor(ss, ws, Gs, us, ns, cs) {
        this.options = ss, this.attrs = ws, this.tooltip = Gs, this.timestamp = us, this.selected = ns, this.disabled = cs
      }
      setSelected(ss, ws) {
        return ss == this.selected || ss >= this.options.length ? this : new es(this.options, hs(ws, ss), this.tooltip, this.timestamp, ss, this.disabled)
      }
      static build(ss, ws, Gs, us, ns, cs) {
        if (us && !cs && ss.some((ss => ss.isPending))) return us.setDisabled();
        let Es = function(ss, ws) {
          let Gs = [],
            us = null,
            ns = null,
            cs = ss => {
              Gs.push(ss);
              let {
                section: ws
              } = ss.completion;
              if (ws) {
                us || (us = []);
                let ss = "string" == typeof ws ? ws : ws.name;
                us.some((ws => ws.name == ss)) || us.push("string" == typeof ws ? {
                  name: ss
                } : ws)
              }
            },
            Es = ws.facet(gs);
          for (let Us of ss)
            if (Us.hasResult()) {
              let ss = Us.result.getMatch;
              if (!1 === Us.result.filter)
                for (let ws of Us.result.options) cs(new Zs(ws, Us.source, ss ? ss(ws) : [], 1e9 - Gs.length));
              else {
                let Gs, us = ws.sliceDoc(Us.from, Us.to),
                  Ks = Es.filterStrict ? new ms(us) : new Cs(us);
                for (let ws of Us.result.options)
                  if (Gs = Ks.match(ws.label)) {
                    let us = ws.displayLabel ? ss ? ss(ws, Gs.matched) : [] : Gs.matched,
                      Es = Gs.score + (ws.boost || 0);
                    if (cs(new Zs(ws, Us.source, us, Es)), "object" == typeof ws.section && "dynamic" === ws.section.rank) {
                      let {
                        name: ss
                      } = ws.section;
                      ns || (ns = Object.create(null)), ns[ss] = Math.max(Es, ns[ss] || -1e9)
                    }
                  }
              }
            } if (us) {
            let ss = Object.create(null),
              ws = 0,
              cs = (ss, ws) => ("dynamic" === ss.rank && "dynamic" === ws.rank ? ns[ws.name] - ns[ss.name] : 0) || ("number" == typeof ss.rank ? ss.rank : 1e9) - ("number" == typeof ws.rank ? ws.rank : 1e9) || (ss.name < ws.name ? -1 : 1);
            for (let Gs of us.sort(cs)) ws -= 1e5, ss[Gs.name] = ws;
            for (let us of Gs) {
              let {
                section: ws
              } = us.completion;
              ws && (us.score += ss["string" == typeof ws ? ws : ws.name])
            }
          }
          let Ks = [],
            bs = null,
            os = Es.compareCompletions;
          for (let Zs of Gs.sort(((ss, ws) => ws.score - ss.score || os(ss.completion, ws.completion)))) {
            let ss = Zs.completion;
            !bs || bs.label != ss.label || bs.detail != ss.detail || null != bs.type && null != ss.type && bs.type != ss.type || bs.apply != ss.apply || bs.boost != ss.boost ? Ks.push(Zs) : Is(Zs.completion) > Is(bs) && (Ks[Ks.length - 1] = Zs), bs = Zs.completion
          }
          return Ks
        }(ss, ws);
        if (!Es.length) return us && ss.some((ss => ss.isPending)) ? us.setDisabled() : null;
        let Ks = ws.facet(gs).selectOnOpen ? 0 : -1;
        if (us && us.selected != Ks && -1 != us.selected) {
          let ss = us.options[us.selected].completion;
          for (let ws = 0; ws < Es.length; ws++)
            if (Es[ws].completion == ss) {
              Ks = ws;
              break
            }
        }
        return new es(Es, hs(Gs, Ks), {
          pos: ss.reduce(((ss, ws) => ws.hasResult() ? Math.min(ss, ws.from) : ss), 1e8),
          create: vs,
          above: ns.aboveCursor
        }, us ? us.timestamp : Date.now(), Ks, !1)
      }
      map(ss) {
        return new es(this.options, this.attrs, {
          ...this.tooltip,
          pos: ss.mapPos(this.tooltip.pos)
        }, this.timestamp, this.selected, this.disabled)
      }
      setDisabled() {
        return new es(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
      }
    }
    class Bs {
      constructor(ss, ws, Gs) {
        this.active = ss, this.id = ws, this.open = Gs
      }
      static start() {
        return new Bs(Ss, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
      }
      update(ss) {
        let {
          state: ws
        } = ss, Gs = ws.facet(gs), us = (Gs.override || ws.languageDataAt("autocomplete", Us(ws)).map(Qs)).map((ws => (this.active.find((ss => ss.source == ws)) || new Rs(ws, this.active.some((ss => 0 != ss.state)) ? 1 : 0)).update(ss, Gs)));
        us.length == this.active.length && us.every(((ss, ws) => ss == this.active[ws])) && (us = this.active);
        let ns = this.open,
          cs = ss.effects.some((ss => ss.is(Vs)));
        ns && ss.docChanged && (ns = ns.map(ss.changes)), ss.selection || us.some((ws => ws.hasResult() && ss.changes.touchesRange(ws.from, ws.to))) || ! function(ss, ws) {
          if (ss == ws) return !0;
          for (let Gs = 0, us = 0;;) {
            for (; Gs < ss.length && !ss[Gs].hasResult();) Gs++;
            for (; us < ws.length && !ws[us].hasResult();) us++;
            let ns = Gs == ss.length,
              cs = us == ws.length;
            if (ns || cs) return ns == cs;
            if (ss[Gs++].result != ws[us++].result) return !1
          }
        }(us, this.active) || cs ? ns = es.build(us, ws, this.id, ns, Gs, cs) : ns && ns.disabled && !us.some((ss => ss.isPending)) && (ns = null), !ns && us.every((ss => !ss.isPending)) && us.some((ss => ss.hasResult())) && (us = us.map((ss => ss.hasResult() ? new Rs(ss.source, 0) : ss)));
        for (let Es of ss.effects) Es.is(ys) && (ns = ns && ns.setSelected(Es.value, this.id));
        return us == this.active && ns == this.open ? this : new Bs(us, this.id, ns)
      }
      get tooltip() {
        return this.open ? this.open.tooltip : null
      }
      get attrs() {
        return this.open ? this.open.attrs : this.active.length ? Hs : Ts
      }
    }
    const Hs = {
        "aria-autocomplete": "list"
      },
      Ts = {};

    function hs(ss, ws) {
      let Gs = {
        "aria-autocomplete": "list",
        "aria-haspopup": "listbox",
        "aria-controls": ss
      };
      return ws > -1 && (Gs["aria-activedescendant"] = ss + "-" + ws), Gs
    }
    const Ss = [];

    function ts(ss, ws) {
      if (ss.isUserEvent("input.complete")) {
        let Gs = ss.annotation(xs);
        if (Gs && ws.activateOnCompletion(Gs)) return 12
      }
      let Gs = ss.isUserEvent("input.type");
      return Gs && ws.activateOnTyping ? 5 : Gs ? 1 : ss.isUserEvent("delete.backward") ? 2 : ss.selection ? 8 : ss.docChanged ? 16 : 0
    }
    class Rs {
      constructor(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.source = ss, this.state = ws, this.explicit = Gs
      }
      hasResult() {
        return !1
      }
      get isPending() {
        return 1 == this.state
      }
      update(ss, ws) {
        let Gs = ts(ss, ws),
          us = this;
        (8 & Gs || 16 & Gs && this.touches(ss)) && (us = new Rs(us.source, 0)), 4 & Gs && 0 == us.state && (us = new Rs(this.source, 1)), us = us.updateFor(ss, Gs);
        for (let ns of ss.effects)
          if (ns.is(Ms)) us = new Rs(us.source, 1, ns.value);
          else if (ns.is(ls)) us = new Rs(us.source, 0);
        else if (ns.is(Vs))
          for (let ss of ns.value) ss.source == us.source && (us = ss);
        return us
      }
      updateFor(ss, ws) {
        return this.map(ss.changes)
      }
      map(ss) {
        return this
      }
      touches(ss) {
        return ss.changes.touchesRange(Us(ss.state))
      }
    }
    class Ws extends Rs {
      constructor(ss, ws, Gs, us, ns, cs) {
        super(ss, 3, ws), this.limit = Gs, this.result = us, this.from = ns, this.to = cs
      }
      hasResult() {
        return !0
      }
      updateFor(ss, ws) {
        var Gs;
        if (!(3 & ws)) return this.map(ss.changes);
        let us = this.result;
        us.map && !ss.changes.empty && (us = us.map(us, ss.changes));
        let ns = ss.changes.mapPos(this.from),
          cs = ss.changes.mapPos(this.to, 1),
          Ks = Us(ss.state);
        if (Ks > cs || !us || 2 & ws && (Us(ss.startState) == this.from || Ks < this.limit)) return new Rs(this.source, 4 & ws ? 1 : 0);
        let bs = ss.changes.mapPos(this.limit);
        return function(ss, ws, Gs, us) {
          if (!ss) return !1;
          let ns = ws.sliceDoc(Gs, us);
          return "function" == typeof ss ? ss(ns, Gs, us, ws) : Ps(ss, !0).test(ns)
        }(us.validFor, ss.state, ns, cs) ? new Ws(this.source, this.explicit, bs, us, ns, cs) : us.update && (us = us.update(us, ns, cs, new Es(ss.state, Ks, !1))) ? new Ws(this.source, this.explicit, bs, us, us.from, null !== (Gs = us.to) && void 0 !== Gs ? Gs : Us(ss.state)) : new Rs(this.source, 1, this.explicit)
      }
      map(ss) {
        if (ss.empty) return this;
        return (this.result.map ? this.result.map(this.result, ss) : this.result) ? new Ws(this.source, this.explicit, ss.mapPos(this.limit), this.result, ss.mapPos(this.from), ss.mapPos(this.to, 1)) : new Rs(this.source, 0)
      }
      touches(ss) {
        return ss.changes.touchesRange(this.from, this.to)
      }
    }
    const Vs = us.C.define({
        map: (ss, ws) => ss.map((ss => ss.map(ws)))
      }),
      Ls = us.G.define({
        create: () => Bs.start(),
        update: (ss, ws) => ss.update(ws),
        provide: ss => [ns.ob.from(ss, (ss => ss.tooltip)), ns.g.contentAttributes.from(ss, (ss => ss.attrs))]
      });

    function ps(ss, ws) {
      const Gs = ws.completion.apply || ws.completion.label;
      let us = ss.state.field(Ls).active.find((ss => ss.source == ws.source));
      return us instanceof Ws && ("string" == typeof Gs ? ss.dispatch({
        ...qs(ss.state, Gs, us.from, us.to),
        annotations: xs.of(ws.completion)
      }) : Gs(ss, ws.completion, us.from, us.to), !0)
    }
    const vs = Os(Ls, ps);

    function Ys(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
      return Gs => {
        let us = Gs.state.field(Ls, !1);
        if (!us || !us.open || us.open.disabled || Date.now() - us.open.timestamp < Gs.state.facet(gs).interactionDelay) return !1;
        let cs, Es = 1;
        "page" == ws && (cs = (0, ns.F)(Gs, us.open.tooltip)) && (Es = Math.max(2, Math.floor(cs.dom.offsetHeight / cs.dom.querySelector("li").offsetHeight) - 1));
        let {
          length: Ks
        } = us.open.options, bs = us.open.selected > -1 ? us.open.selected + Es * (ss ? 1 : -1) : ss ? 0 : Ks - 1;
        return bs < 0 ? bs = "page" == ws ? 0 : Ks - 1 : bs >= Ks && (bs = "page" == ws ? Ks - 1 : 0), Gs.dispatch({
          effects: ys.of(bs)
        }), !0
      }
    }
    const as = ss => !!ss.state.field(Ls, !1) && (ss.dispatch({
      effects: Ms.of(!0)
    }), !0);
    class fs {
      constructor(ss, ws) {
        this.active = ss, this.context = ws, this.time = Date.now(), this.updates = [], this.done = void 0
      }
    }
    const Ns = ns.o.fromClass(class {
        constructor(ss) {
          this.view = ss, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = !1, this.composing = 0;
          for (let ws of ss.state.field(Ls).active) ws.isPending && this.startQuery(ws)
        }
        update(ss) {
          let ws = ss.state.field(Ls),
            Gs = ss.state.facet(gs);
          if (!ss.selectionSet && !ss.docChanged && ss.startState.field(Ls) == ws) return;
          let us = ss.transactions.some((ss => {
            let ws = ts(ss, Gs);
            return 8 & ws || (ss.selection || ss.docChanged) && !(3 & ws)
          }));
          for (let Ks = 0; Ks < this.running.length; Ks++) {
            let ws = this.running[Ks];
            if (us || ws.context.abortOnDocChange && ss.docChanged || ws.updates.length + ss.transactions.length > 50 && Date.now() - ws.time > 1e3) {
              for (let ss of ws.context.abortListeners) try {
                ss()
              } catch (Es) {
                (0, ns.ab)(this.view.state, Es)
              }
              ws.context.abortListeners = null, this.running.splice(Ks--, 1)
            } else ws.updates.push(...ss.transactions)
          }
          this.debounceUpdate > -1 && clearTimeout(this.debounceUpdate), ss.transactions.some((ss => ss.effects.some((ss => ss.is(Ms))))) && (this.pendingStart = !0);
          let cs = this.pendingStart ? 50 : Gs.activateOnTypingDelay;
          if (this.debounceUpdate = ws.active.some((ss => ss.isPending && !this.running.some((ws => ws.active.source == ss.source)))) ? setTimeout((() => this.startUpdate()), cs) : -1, 0 != this.composing)
            for (let ns of ss.transactions) ns.isUserEvent("input.type") ? this.composing = 2 : 2 == this.composing && ns.selection && (this.composing = 3)
        }
        startUpdate() {
          this.debounceUpdate = -1, this.pendingStart = !1;
          let {
            state: ss
          } = this.view, ws = ss.field(Ls);
          for (let Gs of ws.active) Gs.isPending && !this.running.some((ss => ss.active.source == Gs.source)) && this.startQuery(Gs);
          this.running.length && ws.open && ws.open.disabled && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(gs).updateSyncTime))
        }
        startQuery(ss) {
          let {
            state: ws
          } = this.view, Gs = Us(ws), us = new Es(ws, Gs, ss.explicit, this.view), cs = new fs(ss, us);
          this.running.push(cs), Promise.resolve(ss.source(us)).then((ss => {
            cs.context.aborted || (cs.done = ss || null, this.scheduleAccept())
          }), (ss => {
            this.view.dispatch({
              effects: ls.of(null)
            }), (0, ns.ab)(this.view.state, ss)
          }))
        }
        scheduleAccept() {
          this.running.every((ss => void 0 !== ss.done)) ? this.accept() : this.debounceAccept < 0 && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(gs).updateSyncTime))
        }
        accept() {
          var ss;
          this.debounceAccept > -1 && clearTimeout(this.debounceAccept), this.debounceAccept = -1;
          let ws = [],
            Gs = this.view.state.facet(gs),
            us = this.view.state.field(Ls);
          for (let ns = 0; ns < this.running.length; ns++) {
            let cs = this.running[ns];
            if (void 0 === cs.done) continue;
            if (this.running.splice(ns--, 1), cs.done) {
              let us = Us(cs.updates.length ? cs.updates[0].startState : this.view.state),
                ns = Math.min(us, cs.done.from + (cs.active.explicit ? 0 : 1)),
                Es = new Ws(cs.active.source, cs.active.explicit, ns, cs.done, cs.done.from, null !== (ss = cs.done.to) && void 0 !== ss ? ss : us);
              for (let ss of cs.updates) Es = Es.update(ss, Gs);
              if (Es.hasResult()) {
                ws.push(Es);
                continue
              }
            }
            let Es = us.active.find((ss => ss.source == cs.active.source));
            if (Es && Es.isPending)
              if (null == cs.done) {
                let ss = new Rs(cs.active.source, 0);
                for (let ws of cs.updates) ss = ss.update(ws, Gs);
                ss.isPending || ws.push(ss)
              } else this.startQuery(Es)
          }(ws.length || us.open && us.open.disabled) && this.view.dispatch({
            effects: Vs.of(ws)
          })
        }
      }, {
        eventHandlers: {
          blur(ss) {
            let ws = this.view.state.field(Ls, !1);
            if (ws && ws.tooltip && this.view.state.facet(gs).closeOnBlur) {
              let Gs = ws.open && (0, ns.F)(this.view, ws.open.tooltip);
              Gs && Gs.dom.contains(ss.relatedTarget) || setTimeout((() => this.view.dispatch({
                effects: ls.of(null)
              })), 10)
            }
          },
          compositionstart() {
            this.composing = 1
          },
          compositionend() {
            3 == this.composing && setTimeout((() => this.view.dispatch({
              effects: Ms.of(!1)
            })), 20), this.composing = 0
          }
        }
      }),
      Xs = "object" == typeof navigator && /Win/.test(navigator.platform),
      As = us.t.highest(ns.g.domEventHandlers({
        keydown(ss, ws) {
          let Gs = ws.state.field(Ls, !1);
          if (!Gs || !Gs.open || Gs.open.disabled || Gs.open.selected < 0 || ss.key.length > 1 || ss.ctrlKey && (!Xs || !ss.altKey) || ss.metaKey) return !1;
          let us = Gs.open.options[Gs.open.selected],
            ns = Gs.active.find((ss => ss.source == us.source)),
            cs = us.completion.commitCharacters || ns.result.commitCharacters;
          return cs && cs.indexOf(ss.key) > -1 && ps(ws, us), !1
        }
      })),
      ds = ns.g.baseTheme({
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
    class is {
      constructor(ss, ws, Gs, us) {
        this.field = ss, this.line = ws, this.from = Gs, this.to = us
      }
    }
    class sw {
      constructor(ss, ws, Gs) {
        this.field = ss, this.from = ws, this.to = Gs
      }
      map(ss) {
        let ws = ss.mapPos(this.from, -1, us.r.TrackDel),
          Gs = ss.mapPos(this.to, 1, us.r.TrackDel);
        return null == ws || null == Gs ? null : new sw(this.field, ws, Gs)
      }
    }
    class ww {
      constructor(ss, ws) {
        this.lines = ss, this.fieldPositions = ws
      }
      instantiate(ss, ws) {
        let Gs = [],
          us = [ws],
          ns = ss.doc.lineAt(ws),
          Es = /^\s*/.exec(ns.text)[0];
        for (let bs of this.lines) {
          if (Gs.length) {
            let Gs = Es,
              ns = /^\t*/.exec(bs)[0].length;
            for (let ws = 0; ws < ns; ws++) Gs += ss.facet(cs.S);
            us.push(ws + Gs.length - ns), bs = Gs + bs.slice(ns)
          }
          Gs.push(bs), ws += bs.length + 1
        }
        let Ks = this.fieldPositions.map((ss => new sw(ss.field, us[ss.line] + ss.from, us[ss.line] + ss.to)));
        return {
          text: Gs,
          Sq: Ks
        }
      }
      static parse(ss) {
        let ws, Gs = [],
          us = [],
          ns = [];
        for (let cs of ss.split(/\r\n?|\n/)) {
          for (; ws = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(cs);) {
            let ss = ws[1] ? +ws[1] : null,
              Es = ws[2] || ws[3] || "",
              Ks = -1,
              bs = Es.replace(/\\[{}]/g, (ss => ss[1]));
            for (let ws = 0; ws < Gs.length; ws++)(null != ss ? Gs[ws].seq == ss : bs && Gs[ws].name == bs) && (Ks = ws);
            if (Ks < 0) {
              let ws = 0;
              for (; ws < Gs.length && (null == ss || null != Gs[ws].seq && Gs[ws].seq < ss);) ws++;
              Gs.splice(ws, 0, {
                seq: ss,
                name: bs
              }), Ks = ws;
              for (let ss of ns) ss.field >= Ks && ss.field++
            }
            for (let Gs of ns)
              if (Gs.line == us.length && Gs.from > ws.index) {
                let ss = ws[2] ? 3 + (ws[1] || "").length : 2;
                Gs.from -= ss, Gs.to -= ss
              } ns.push(new is(Ks, us.length, ws.index, ws.index + bs.length)), cs = cs.slice(0, ws.index) + Es + cs.slice(ws.index + ws[0].length)
          }
          cs = cs.replace(/\\([{}])/g, ((ss, ws, Gs) => {
            for (let cs of ns) cs.line == us.length && cs.from > Gs && (cs.from--, cs.to--);
            return ws
          })), us.push(cs)
        }
        return new ww(us, ns)
      }
    }
    let Gw = ns.d.widget({
        widget: new class extends ns.p {
          toDOM() {
            let ss = document.createElement("span");
            return ss.className = "cm-snippetFieldPosition", ss
          }
          ignoreEvent() {
            return !1
          }
        }
      }),
      uw = ns.d.mark({
        class: "cm-snippetField"
      });
    class nw {
      constructor(ss, ws) {
        this.Sq = ss, this.active = ws, this.deco = ns.d.set(ss.map((ss => (ss.from == ss.to ? Gw : uw).range(ss.from, ss.to))), !0)
      }
      map(ss) {
        let ws = [];
        for (let Gs of this.Sq) {
          let us = Gs.map(ss);
          if (!us) return null;
          ws.push(us)
        }
        return new nw(ws, this.active)
      }
      selectionInsideField(ss) {
        return ss.Sq.every((ss => this.Sq.some((ws => ws.field == this.active && ws.from <= ss.from && ws.to >= ss.to))))
      }
    }
    const Ew = us.C.define({
        map: (ss, ws) => ss && ss.map(ws)
      }),
      Jw = us.C.define(),
      Kw = us.G.define({
        create: () => null,
        update(ss, ws) {
          for (let Gs of ws.effects) {
            if (Gs.is(Ew)) return Gs.value;
            if (Gs.is(Jw) && ss) return new nw(ss.Sq, Gs.value)
          }
          return ss && ws.docChanged && (ss = ss.map(ws.changes)), ss && ws.selection && !ss.selectionInsideField(ws.selection) && (ss = null), ss
        },
        provide: ss => ns.g.zw.from(ss, (ss => ss ? ss.deco : ns.d.none))
      });

    function jw(ss, ws) {
      return us.k.create(ss.filter((ss => ss.field == ws)).map((ss => us.k.range(ss.from, ss.to))))
    }

    function bw(ss) {
      let ws = ww.parse(ss);
      return (ss, Gs, ns, cs) => {
        let {
          text: Es,
          Sq: Ks
        } = ws.instantiate(ss.state, ns), {
          main: bs
        } = ss.state.selection, os = {
          changes: {
            from: ns,
            to: cs == bs.from ? bs.to : cs,
            insert: us.H.of(Es)
          },
          scrollIntoView: !0,
          annotations: Gs ? [xs.of(Gs), us.L.userEvent.of("input.complete")] : void 0
        };
        if (Ks.length && (os.selection = jw(Ks, 0)), Ks.some((ss => ss.field > 0))) {
          let ws = new nw(Ks, 0),
            Gs = os.effects = [Ew.of(ws)];
          void 0 === ss.state.field(Kw, !1) && Gs.push(us.C.appendConfig.of([Kw, Pw, qw, ds]))
        }
        ss.dispatch(ss.state.update(os))
      }
    }

    function ow(ss) {
      return ws => {
        let {
          state: Gs,
          dispatch: us
        } = ws, ns = Gs.field(Kw, !1);
        if (!ns || ss < 0 && 0 == ns.active) return !1;
        let cs = ns.active + ss,
          Es = ss > 0 && !ns.Sq.some((ws => ws.field == cs + ss));
        return us(Gs.update({
          selection: jw(ns.Sq, cs),
          effects: Ew.of(Es ? null : new nw(ns.Sq, cs)),
          scrollIntoView: !0
        })), !0
      }
    }
    const Zw = [{
        key: "Tab",
        run: ow(1),
        shift: ow(-1)
      }, {
        key: "Escape",
        run: ss => {
          let {
            state: ws,
            dispatch: Gs
          } = ss;
          return !!ws.field(Kw, !1) && (Gs(ws.update({
            effects: Ew.of(null)
          })), !0)
        }
      }],
      Uw = us.q.define({
        combine: ss => ss.length ? ss[0] : Zw
      }),
      Pw = us.t.highest(ns.V.compute([Uw], (ss => ss.facet(Uw))));

    function xw(ss, ws) {
      return {
        ...ws,
        apply: bw(ss)
      }
    }
    const qw = ns.g.domEventHandlers({
      mousedown(ss, ws) {
        let Gs, us = ws.state.field(Kw, !1);
        if (!us || null == (Gs = ws.posAtCoords({
            x: ss.clientX,
            y: ss.clientY
          }))) return !1;
        let ns = us.Sq.find((ss => ss.from <= Gs && ss.to >= Gs));
        return !(!ns || ns.field == us.active) && (ws.dispatch({
          selection: jw(us.Sq, ns.field),
          effects: Ew.of(us.Sq.some((ss => ss.field > ns.field)) ? new nw(us.Sq, ns.field) : null),
          scrollIntoView: !0
        }), !0)
      }
    });
    const kw = {
        brackets: ["(", "[", "{", "'", '"'],
        before: ")]}:;>",
        stringPrefixes: []
      },
      Qw = us.C.define({
        map(ss, ws) {
          let Gs = ws.mapPos(ss, -1, us.r.TrackAfter);
          return null == Gs ? void 0 : Gs
        }
      }),
      Mw = new class extends us.A {};
    Mw.startSide = 1, Mw.endSide = -1;
    const lw = us.G.define({
      create: () => us.z.empty,
      update(ss, ws) {
        if (ss = ss.map(ws.changes), ws.selection) {
          let Gs = ws.state.doc.lineAt(ws.selection.main.head);
          ss = ss.update({
            filter: ss => ss >= Gs.from && ss <= Gs.to
          })
        }
        for (let Gs of ws.effects) Gs.is(Qw) && (ss = ss.update({
          add: [Mw.range(Gs.value, Gs.value + 1)]
        }));
        return ss
      }
    });

    function Cw() {
      return [yw, lw]
    }
    const mw = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";

    function gw(ss) {
      for (let ws = 0; ws < 16; ws += 2)
        if (mw.charCodeAt(ws) == ss) return mw.charAt(ws + 1);
      return (0, us.db)(ss < 128 ? ss : ss + 1)
    }

    function rw(ss, ws) {
      return ss.languageDataAt("closeBrackets", ws)[0] || kw
    }
    const Dw = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      yw = ns.g.inputHandler.of(((ss, ws, Gs, ns) => {
        if ((Dw ? ss.composing : ss.compositionStarted) || ss.state.readOnly) return !1;
        let cs = ss.state.selection.main;
        if (ns.length > 2 || 2 == ns.length && 1 == (0, us.T)((0, us.P)(ns, 0)) || ws != cs.from || Gs != cs.to) return !1;
        let Es = function(ss, ws) {
          let Gs = rw(ss, ss.selection.main.head),
            ns = Gs.brackets || kw.brackets;
          for (let cs of ns) {
            let Es = gw((0, us.P)(cs, 0));
            if (ws == cs) return Es == cs ? Bw(ss, cs, ns.indexOf(cs + cs + cs) > -1, Gs) : Iw(ss, cs, Es, Gs.before || kw.before);
            if (ws == Es && zw(ss, ss.selection.main.from)) return ew(ss, cs, Es)
          }
          return null
        }(ss.state, ns);
        return !!Es && (ss.dispatch(Es), !0)
      })),
      Fw = [{
        key: "Backspace",
        run: ss => {
          let {
            state: ws,
            dispatch: Gs
          } = ss;
          if (ws.readOnly) return !1;
          let ns = rw(ws, ws.selection.main.head).brackets || kw.brackets,
            cs = null,
            Es = ws.changeByRange((ss => {
              if (ss.empty) {
                let Gs = function(ss, ws) {
                  let Gs = ss.sliceString(ws - 2, ws);
                  return (0, us.T)((0, us.P)(Gs, 0)) == Gs.length ? Gs : Gs.slice(1)
                }(ws.doc, ss.head);
                for (let cs of ns)
                  if (cs == Gs && Ow(ws.doc, ss.head) == gw((0, us.P)(cs, 0))) return {
                    changes: {
                      from: ss.head - cs.length,
                      to: ss.head + cs.length
                    },
                    range: us.k.cursor(ss.head - cs.length)
                  }
              }
              return {
                range: cs = ss
              }
            }));
          return cs || Gs(ws.update(Es, {
            scrollIntoView: !0,
            userEvent: "delete.backward"
          })), !cs
        }
      }];

    function zw(ss, ws) {
      let Gs = !1;
      return ss.field(lw).between(0, ss.doc.length, (ss => {
        ss == ws && (Gs = !0)
      })), Gs
    }

    function Ow(ss, ws) {
      let Gs = ss.sliceString(ws, ws + 2);
      return Gs.slice(0, (0, us.T)((0, us.P)(Gs, 0)))
    }

    function Iw(ss, ws, Gs, ns) {
      let cs = null,
        Es = ss.changeByRange((Es => {
          if (!Es.empty) return {
            changes: [{
              insert: ws,
              from: Es.from
            }, {
              insert: Gs,
              from: Es.to
            }],
            effects: Qw.of(Es.to + ws.length),
            range: us.k.range(Es.anchor + ws.length, Es.head + ws.length)
          };
          let Ks = Ow(ss.doc, Es.head);
          return !Ks || /\s/.test(Ks) || ns.indexOf(Ks) > -1 ? {
            changes: {
              insert: ws + Gs,
              from: Es.head
            },
            effects: Qw.of(Es.head + ws.length),
            range: us.k.cursor(Es.head + ws.length)
          } : {
            range: cs = Es
          }
        }));
      return cs ? null : ss.update(Es, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function ew(ss, ws, Gs) {
      let ns = null,
        cs = ss.changeByRange((ws => ws.empty && Ow(ss.doc, ws.head) == Gs ? {
          changes: {
            from: ws.head,
            to: ws.head + Gs.length,
            insert: Gs
          },
          range: us.k.cursor(ws.head + Gs.length)
        } : ns = {
          range: ws
        }));
      return ns ? null : ss.update(cs, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function Bw(ss, ws, Gs, ns) {
      let Es = ns.stringPrefixes || kw.stringPrefixes,
        Ks = null,
        bs = ss.changeByRange((ns => {
          if (!ns.empty) return {
            changes: [{
              insert: ws,
              from: ns.from
            }, {
              insert: ws,
              from: ns.to
            }],
            effects: Qw.of(ns.to + ws.length),
            range: us.k.range(ns.anchor + ws.length, ns.head + ws.length)
          };
          let bs, os = ns.head,
            Zs = Ow(ss.doc, os);
          if (Zs == ws) {
            if (Hw(ss, os)) return {
              changes: {
                insert: ws + ws,
                from: os
              },
              effects: Qw.of(os + ws.length),
              range: us.k.cursor(os + ws.length)
            };
            if (zw(ss, os)) {
              let ns = Gs && ss.sliceDoc(os, os + 3 * ws.length) == ws + ws + ws ? ws + ws + ws : ws;
              return {
                changes: {
                  from: os,
                  to: os + ns.length,
                  insert: ns
                },
                range: us.k.cursor(os + ns.length)
              }
            }
          } else {
            if (Gs && ss.sliceDoc(os - 2 * ws.length, os) == ws + ws && (bs = Tw(ss, os - 2 * ws.length, Es)) > -1 && Hw(ss, bs)) return {
              changes: {
                insert: ws + ws + ws + ws,
                from: os
              },
              effects: Qw.of(os + ws.length),
              range: us.k.cursor(os + ws.length)
            };
            if (ss.charCategorizer(os)(Zs) != us.g.Word && Tw(ss, os, Es) > -1 && ! function(ss, ws, Gs, us) {
                let ns = (0, cs.cb)(ss).resolveInner(ws, -1),
                  Es = us.reduce(((ss, ws) => Math.max(ss, ws.length)), 0);
                for (let cs = 0; cs < 5; cs++) {
                  let cs = ss.sliceDoc(ns.from, Math.min(ns.to, ns.from + Gs.length + Es)),
                    Ks = cs.indexOf(Gs);
                  if (!Ks || Ks > -1 && us.indexOf(cs.slice(0, Ks)) > -1) {
                    let ws = ns.firstChild;
                    for (; ws && ws.from == ns.from && ws.to - ws.from > Gs.length + Ks;) {
                      if (ss.sliceDoc(ws.to - Gs.length, ws.to) == Gs) return !1;
                      ws = ws.firstChild
                    }
                    return !0
                  }
                  let bs = ns.to == ws && ns.parent;
                  if (!bs) break;
                  ns = bs
                }
                return !1
              }(ss, os, ws, Es)) return {
              changes: {
                insert: ws + ws,
                from: os
              },
              effects: Qw.of(os + ws.length),
              range: us.k.cursor(os + ws.length)
            }
          }
          return {
            range: Ks = ns
          }
        }));
      return Ks ? null : ss.update(bs, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function Hw(ss, ws) {
      let Gs = (0, cs.cb)(ss).resolveInner(ws + 1);
      return Gs.parent && Gs.from == ws
    }

    function Tw(ss, ws, Gs) {
      let ns = ss.charCategorizer(ws);
      if (ns(ss.sliceDoc(ws - 1, ws)) != us.g.Word) return ws;
      for (let cs of Gs) {
        let Gs = ws - cs.length;
        if (ss.sliceDoc(Gs, ws) == cs && ns(ss.sliceDoc(Gs - 1, Gs)) != us.g.Word) return Gs
      }
      return -1
    }

    function hw() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [As, Ls, gs.of(ss), Ns, tw, ds]
    }
    const Sw = [{
        key: "Ctrl-Space",
        run: as
      }, {
        mac: "Alt-`",
        run: as
      }, {
        mac: "Alt-i",
        run: as
      }, {
        key: "Escape",
        run: ss => {
          let ws = ss.state.field(Ls, !1);
          return !(!ws || !ws.active.some((ss => 0 != ss.state))) && (ss.dispatch({
            effects: ls.of(null)
          }), !0)
        }
      }, {
        key: "ArrowDown",
        run: Ys(!0)
      }, {
        key: "ArrowUp",
        run: Ys(!1)
      }, {
        key: "PageDown",
        run: Ys(!0, "page")
      }, {
        key: "PageUp",
        run: Ys(!1, "page")
      }, {
        key: "Enter",
        run: ss => {
          let ws = ss.state.field(Ls, !1);
          return !(ss.state.readOnly || !ws || !ws.open || ws.open.selected < 0 || ws.open.disabled || Date.now() - ws.open.timestamp < ss.state.facet(gs).interactionDelay) && ps(ss, ws.open.options[ws.open.selected])
        }
      }],
      tw = us.t.highest(ns.V.computeN([gs], (ss => ss.facet(gs).defaultKeymap ? [Sw] : [])))
  },
  57196: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => os,
      e: () => Ps,
      i: () => Zs,
      l: () => Us
    });
    var us = Gs(57041);
    class ns {
      constructor(ss, ws, Gs, us) {
        this.origin = ss, this.changes = ws, this.effects = Gs, this.clientID = us
      }
    }
    class cs {
      constructor(ss, ws) {
        this.version = ss, this.unconfirmed = ws
      }
    }
    const Es = us.q.define({
        combine(ss) {
          let ws = (0, us.W)(ss, {
            startVersion: 0,
            clientID: null,
            sharedEffects: () => []
          }, {
            generatedID: ss => ss
          });
          return null == ws.clientID && (ws.clientID = ss.length && ss[0].generatedID || ""), ws
        }
      }),
      Ks = us.d.define(),
      bs = us.G.define({
        create: ss => new cs(ss.facet(Es).startVersion, []),
        update(ss, ws) {
          let Gs = ws.annotation(Ks);
          if (Gs) return Gs;
          let {
            sharedEffects: us,
            clientID: bs
          } = ws.startState.facet(Es), os = us(ws);
          return os.length || !ws.changes.empty ? new cs(ss.version, ss.unconfirmed.concat(new ns(ws, ws.changes, os, bs))) : ss
        }
      });

    function os() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [bs, Es.of(Object.assign({
        generatedID: Math.floor(1e9 * Math.random()).toString(36)
      }, ss))]
    }

    function Zs(ss, ws) {
      let {
        version: Gs,
        unconfirmed: os
      } = ss.field(bs), {
        clientID: Zs
      } = ss.facet(Es);
      Gs += ws.length;
      let Us = [],
        Ps = null,
        xs = 0;
      for (let ns of ws) {
        let ss = xs < os.length ? os[xs] : null;
        ss && ss.clientID == ns.clientID ? (Ps && (Ps = Ps.map(ss.changes, !0)), Us = us.C.mapEffects(Us, ns.changes), xs++) : (Us = us.C.mapEffects(Us, ns.changes), ns.effects && (Us = Us.concat(ns.effects)), Ps = Ps ? Ps.compose(ns.changes) : ns.changes)
      }
      if (xs && (os = os.slice(xs)), os.length && (Ps && (os = os.map((ss => {
          let ws = ss.changes.map(Ps);
          return Ps = Ps.map(ss.changes, !0), new ns(ss.origin, ws, us.C.mapEffects(ss.effects, Ps), Zs)
        }))), Us.length)) {
        let ss = os.reduce(((ss, ws) => ss.compose(ws.changes)), us.ChangeSet.empty(os[0].changes.length));
        Us = us.C.mapEffects(Us, ss)
      }
      return Ps ? ss.update({
        changes: Ps,
        effects: Us,
        annotations: [us.L.addToHistory.of(!1), us.L.remote.of(!0), Ks.of(new cs(Gs, os))],
        filter: !1
      }) : ss.update({
        annotations: [Ks.of(new cs(Gs, os))]
      })
    }

    function Us(ss) {
      return ss.field(bs).unconfirmed
    }

    function Ps(ss) {
      return ss.field(bs).version
    }
  },
  57085: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Qw
    });
    var us = Gs(57079);
    class ns {
      constructor(ss, ws, Gs, us, ns, cs, Es, Ks, bs) {
        let os = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          Zs = arguments.length > 10 ? arguments[10] : void 0;
        this.p = ss, this.stack = ws, this.state = Gs, this.reducePos = us, this.pos = ns, this.score = cs, this.buffer = Es, this.bufferBase = Ks, this.curContext = bs, this.lookAhead = os, this.parent = Zs
      }
      toString() {
        return `[${this.stack.filter(((ss,ws)=>ws%3==0)).concat(this.state)}]@${this.pos}${this.score?"!"+this.score:""}`
      }
      static start(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          us = ss.parser.context;
        return new ns(ss, [], ws, Gs, Gs, 0, [], 0, us ? new cs(us, us.start) : null, 0, null)
      }
      get context() {
        return this.curContext ? this.curContext.context : null
      }
      pushState(ss, ws) {
        this.stack.push(this.state, ws, this.bufferBase + this.buffer.length), this.state = ss
      }
      reduce(ss) {
        var ws;
        let Gs = ss >> 19,
          us = 65535 & ss,
          {
            parser: ns
          } = this.p,
          cs = this.reducePos < this.pos - 25 && this.setLookAhead(this.pos),
          Es = ns.dynamicPrecedence(us);
        if (Es && (this.score += Es), 0 == Gs) return this.pushState(ns.getGoto(this.state, us, !0), this.reducePos), us < ns.minRepeatTerm && this.storeNode(us, this.reducePos, this.reducePos, cs ? 8 : 4, !0), void this.reduceContext(us, this.reducePos);
        let Ks = this.stack.length - 3 * (Gs - 1) - (262144 & ss ? 6 : 0),
          bs = Ks ? this.stack[Ks - 2] : this.p.Sq[0].from,
          os = this.reducePos - bs;
        os >= 2e3 && !(null === (ws = this.p.parser.nodeSet.types[us]) || void 0 === ws ? void 0 : ws.isAnonymous) && (bs == this.p.lastBigReductionStart ? (this.p.bigReductionCount++, this.p.lastBigReductionSize = os) : this.p.lastBigReductionSize < os && (this.p.bigReductionCount = 1, this.p.lastBigReductionStart = bs, this.p.lastBigReductionSize = os));
        let Zs = Ks ? this.stack[Ks - 1] : 0,
          Us = this.bufferBase + this.buffer.length - Zs;
        if (us < ns.minRepeatTerm || 131072 & ss) {
          let ss = ns.stateFlag(this.state, 1) ? this.pos : this.reducePos;
          this.storeNode(us, bs, ss, Us + 4, !0)
        }
        if (262144 & ss) this.state = this.stack[Ks];
        else {
          let ss = this.stack[Ks - 3];
          this.state = ns.getGoto(ss, us, !0)
        }
        for (; this.stack.length > Ks;) this.stack.pop();
        this.reduceContext(us, bs)
      }
      storeNode(ss, ws, Gs) {
        let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
          ns = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (0 == ss && (!this.stack.length || this.stack[this.stack.length - 1] < this.buffer.length + this.bufferBase)) {
          let ss = this,
            us = this.buffer.length;
          if (0 == us && ss.parent && (us = ss.bufferBase - ss.parent.bufferBase, ss = ss.parent), us > 0 && 0 == ss.buffer[us - 4] && ss.buffer[us - 1] > -1) {
            if (ws == Gs) return;
            if (ss.buffer[us - 2] >= ws) return void(ss.buffer[us - 2] = Gs)
          }
        }
        if (ns && this.pos != Gs) {
          let ns = this.buffer.length;
          if (ns > 0 && (0 != this.buffer[ns - 4] || this.buffer[ns - 1] < 0)) {
            let ss = !1;
            for (let ws = ns; ws > 0 && this.buffer[ws - 2] > Gs; ws -= 4)
              if (this.buffer[ws - 1] >= 0) {
                ss = !0;
                break
              } if (ss)
              for (; ns > 0 && this.buffer[ns - 2] > Gs;) this.buffer[ns] = this.buffer[ns - 4], this.buffer[ns + 1] = this.buffer[ns - 3], this.buffer[ns + 2] = this.buffer[ns - 2], this.buffer[ns + 3] = this.buffer[ns - 1], ns -= 4, us > 4 && (us -= 4)
          }
          this.buffer[ns] = ss, this.buffer[ns + 1] = ws, this.buffer[ns + 2] = Gs, this.buffer[ns + 3] = us
        } else this.buffer.push(ss, ws, Gs, us)
      }
      shift(ss, ws, Gs, us) {
        if (131072 & ss) this.pushState(65535 & ss, this.pos);
        else if (0 == (262144 & ss)) {
          let ns = ss,
            {
              parser: cs
            } = this.p;
          this.pos = us;
          let Es = cs.stateFlag(ns, 1);
          !Es && (us > Gs || ws <= cs.maxNode) && (this.reducePos = us), this.pushState(ns, Es ? Gs : Math.min(Gs, this.reducePos)), this.shiftContext(ws, Gs), ws <= cs.maxNode && this.buffer.push(ws, Gs, us, 4)
        } else this.pos = us, this.shiftContext(ws, Gs), ws <= this.p.parser.maxNode && this.buffer.push(ws, Gs, us, 4)
      }
      apply(ss, ws, Gs, us) {
        65536 & ss ? this.reduce(ss) : this.shift(ss, ws, Gs, us)
      }
      useNode(ss, ws) {
        let Gs = this.p.reused.length - 1;
        (Gs < 0 || this.p.reused[Gs] != ss) && (this.p.reused.push(ss), Gs++);
        let us = this.pos;
        this.reducePos = this.pos = us + ss.length, this.pushState(ws, us), this.buffer.push(Gs, us, this.reducePos, -1), this.curContext && this.updateContext(this.curContext.tracker.reuse(this.curContext.context, ss, this, this.p.stream.reset(this.pos - ss.length)))
      }
      split() {
        let ss = this,
          ws = ss.buffer.length;
        for (; ws > 0 && ss.buffer[ws - 2] > ss.reducePos;) ws -= 4;
        let Gs = ss.buffer.slice(ws),
          us = ss.bufferBase + ws;
        for (; ss && us == ss.bufferBase;) ss = ss.parent;
        return new ns(this.p, this.stack.slice(), this.state, this.reducePos, this.pos, this.score, Gs, us, this.curContext, this.lookAhead, ss)
      }
      recoverByDelete(ss, ws) {
        let Gs = ss <= this.p.parser.maxNode;
        Gs && this.storeNode(ss, this.pos, ws, 4), this.storeNode(0, this.pos, ws, Gs ? 8 : 4), this.pos = this.reducePos = ws, this.score -= 190
      }
      canShift(ss) {
        for (let ws = new Es(this);;) {
          let Gs = this.p.parser.stateSlot(ws.state, 4) || this.p.parser.hasAction(ws.state, ss);
          if (0 == Gs) return !1;
          if (0 == (65536 & Gs)) return !0;
          ws.reduce(Gs)
        }
      }
      recoverByInsert(ss) {
        if (this.stack.length >= 300) return [];
        let ws = this.p.parser.nextStates(this.state);
        if (ws.length > 8 || this.stack.length >= 120) {
          let Gs = [];
          for (let us, ns = 0; ns < ws.length; ns += 2)(us = ws[ns + 1]) != this.state && this.p.parser.hasAction(us, ss) && Gs.push(ws[ns], us);
          if (this.stack.length < 120)
            for (let ss = 0; Gs.length < 8 && ss < ws.length; ss += 2) {
              let us = ws[ss + 1];
              Gs.some(((ss, ws) => 1 & ws && ss == us)) || Gs.push(ws[ss], us)
            }
          ws = Gs
        }
        let Gs = [];
        for (let us = 0; us < ws.length && Gs.length < 4; us += 2) {
          let ss = ws[us + 1];
          if (ss == this.state) continue;
          let ns = this.split();
          ns.pushState(ss, this.pos), ns.storeNode(0, ns.pos, ns.pos, 4, !0), ns.shiftContext(ws[us], this.pos), ns.reducePos = this.pos, ns.score -= 200, Gs.push(ns)
        }
        return Gs
      }
      forceReduce() {
        let {
          parser: ss
        } = this.p, ws = ss.stateSlot(this.state, 5);
        if (0 == (65536 & ws)) return !1;
        if (!ss.validAction(this.state, ws)) {
          let Gs = ws >> 19,
            us = 65535 & ws,
            ns = this.stack.length - 3 * Gs;
          if (ns < 0 || ss.getGoto(this.stack[ns], us, !1) < 0) {
            let ss = this.findForcedReduction();
            if (null == ss) return !1;
            ws = ss
          }
          this.storeNode(0, this.pos, this.pos, 4, !0), this.score -= 100
        }
        return this.reducePos = this.pos, this.reduce(ws), !0
      }
      findForcedReduction() {
        let {
          parser: ss
        } = this.p, ws = [], Gs = (us, ns) => {
          if (!ws.includes(us)) return ws.push(us), ss.allActions(us, (ws => {
            if (393216 & ws);
            else if (65536 & ws) {
              let Gs = (ws >> 19) - ns;
              if (Gs > 1) {
                let us = 65535 & ws,
                  ns = this.stack.length - 3 * Gs;
                if (ns >= 0 && ss.getGoto(this.stack[ns], us, !1) >= 0) return Gs << 19 | 65536 | us
              }
            } else {
              let ss = Gs(ws, ns + 1);
              if (null != ss) return ss
            }
          }))
        };
        return Gs(this.state, 0)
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
        for (let ws = 0; ws < this.stack.length; ws += 3)
          if (this.stack[ws] != ss.stack[ws]) return !1;
        return !0
      }
      get parser() {
        return this.p.parser
      }
      dialectEnabled(ss) {
        return this.p.parser.dialect.flags[ss]
      }
      shiftContext(ss, ws) {
        this.curContext && this.updateContext(this.curContext.tracker.shift(this.curContext.context, ss, this, this.p.stream.reset(ws)))
      }
      reduceContext(ss, ws) {
        this.curContext && this.updateContext(this.curContext.tracker.reduce(this.curContext.context, ss, this, this.p.stream.reset(ws)))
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
          let ws = new cs(this.curContext.tracker, ss);
          ws.hash != this.curContext.hash && this.emitContext(), this.curContext = ws
        }
      }
      setLookAhead(ss) {
        return !(ss <= this.lookAhead) && (this.emitLookAhead(), this.lookAhead = ss, !0)
      }
      close() {
        this.curContext && this.curContext.tracker.strict && this.emitContext(), this.lookAhead > 0 && this.emitLookAhead()
      }
    }
    class cs {
      constructor(ss, ws) {
        this.tracker = ss, this.context = ws, this.hash = ss.strict ? ss.hash(ws) : 0
      }
    }
    class Es {
      constructor(ss) {
        this.start = ss, this.state = ss.state, this.stack = ss.stack, this.base = this.stack.length
      }
      reduce(ss) {
        let ws = 65535 & ss,
          Gs = ss >> 19;
        0 == Gs ? (this.stack == this.start.stack && (this.stack = this.stack.slice()), this.stack.push(this.state, 0, 0), this.base += 3) : this.base -= 3 * (Gs - 1);
        let us = this.start.p.parser.getGoto(this.stack[this.base - 3], ws, !0);
        this.state = us
      }
    }
    class Ks {
      constructor(ss, ws, Gs) {
        this.stack = ss, this.pos = ws, this.index = Gs, this.buffer = ss.buffer, 0 == this.index && this.maybeNext()
      }
      static create(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss.bufferBase + ss.buffer.length;
        return new Ks(ss, ws, ws - ss.bufferBase)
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
        return new Ks(this.stack, this.pos, this.index)
      }
    }

    function bs(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uint16Array;
      if ("string" != typeof ss) return ss;
      let Gs = null;
      for (let us = 0, ns = 0; us < ss.length;) {
        let cs = 0;
        for (;;) {
          let ws = ss.charCodeAt(us++),
            Gs = !1;
          if (126 == ws) {
            cs = 65535;
            break
          }
          ws >= 92 && ws--, ws >= 34 && ws--;
          let ns = ws - 32;
          if (ns >= 46 && (ns -= 46, Gs = !0), cs += ns, Gs) break;
          cs *= 46
        }
        Gs ? Gs[ns++] = cs : Gs = new ws(cs)
      }
      return Gs
    }
    class os {
      constructor() {
        this.start = -1, this.value = -1, this.end = -1, this.extended = -1, this.lookAhead = 0, this.mask = 0, this.context = 0
      }
    }
    const Zs = new os;
    class Us {
      constructor(ss, ws) {
        this.input = ss, this.Sq = ws, this.chunk = "", this.chunkOff = 0, this.chunk2 = "", this.chunk2Pos = 0, this.next = -1, this.token = Zs, this.rangeIndex = 0, this.pos = this.chunkPos = ws[0].from, this.range = ws[0], this.end = ws[ws.length - 1].to, this.readNext()
      }
      resolveOffset(ss, ws) {
        let Gs = this.range,
          us = this.rangeIndex,
          ns = this.pos + ss;
        for (; ns < Gs.from;) {
          if (!us) return null;
          let ss = this.Sq[--us];
          ns -= Gs.from - ss.to, Gs = ss
        }
        for (; ws < 0 ? ns > Gs.to : ns >= Gs.to;) {
          if (us == this.Sq.length - 1) return null;
          let ss = this.Sq[++us];
          ns += ss.from - Gs.to, Gs = ss
        }
        return ns
      }
      clipPos(ss) {
        if (ss >= this.range.from && ss < this.range.to) return ss;
        for (let ws of this.Sq)
          if (ws.to > ss) return Math.max(ss, ws.from);
        return this.end
      }
      peek(ss) {
        let ws, Gs, us = this.chunkOff + ss;
        if (us >= 0 && us < this.chunk.length) ws = this.pos + ss, Gs = this.chunk.charCodeAt(us);
        else {
          let us = this.resolveOffset(ss, 1);
          if (null == us) return -1;
          if (ws = us, ws >= this.chunk2Pos && ws < this.chunk2Pos + this.chunk2.length) Gs = this.chunk2.charCodeAt(ws - this.chunk2Pos);
          else {
            let ss = this.rangeIndex,
              us = this.range;
            for (; us.to <= ws;) us = this.Sq[++ss];
            this.chunk2 = this.input.chunk(this.chunk2Pos = ws), ws + this.chunk2.length > us.to && (this.chunk2 = this.chunk2.slice(0, us.to - ws)), Gs = this.chunk2.charCodeAt(0)
          }
        }
        return ws >= this.token.lookAhead && (this.token.lookAhead = ws + 1), Gs
      }
      acceptToken(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Gs = ws ? this.resolveOffset(ws, -1) : this.pos;
        if (null == Gs || Gs < this.token.start) throw new RangeError("Token end out of bounds");
        this.token.value = ss, this.token.end = Gs
      }
      acceptTokenTo(ss, ws) {
        this.token.value = ss, this.token.end = ws
      }
      getChunk() {
        if (this.pos >= this.chunk2Pos && this.pos < this.chunk2Pos + this.chunk2.length) {
          let {
            chunk: ss,
            chunkPos: ws
          } = this;
          this.chunk = this.chunk2, this.chunkPos = this.chunk2Pos, this.chunk2 = ss, this.chunk2Pos = ws, this.chunkOff = this.pos - this.chunkPos
        } else {
          this.chunk2 = this.chunk, this.chunk2Pos = this.chunkPos;
          let ss = this.input.chunk(this.pos),
            ws = this.pos + ss.length;
          this.chunk = ws > this.range.to ? ss.slice(0, this.range.to - this.pos) : ss, this.chunkPos = this.pos, this.chunkOff = 0
        }
      }
      readNext() {
        return this.chunkOff >= this.chunk.length && (this.getChunk(), this.chunkOff == this.chunk.length) ? this.next = -1 : this.next = this.chunk.charCodeAt(this.chunkOff)
      }
      advance() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        for (this.chunkOff += ss; this.pos + ss >= this.range.to;) {
          if (this.rangeIndex == this.Sq.length - 1) return this.setDone();
          ss -= this.range.to - this.pos, this.range = this.Sq[++this.rangeIndex], this.pos = this.range.from
        }
        return this.pos += ss, this.pos >= this.token.lookAhead && (this.token.lookAhead = this.pos + 1), this.readNext()
      }
      setDone() {
        return this.pos = this.chunkPos = this.end, this.range = this.Sq[this.rangeIndex = this.Sq.length - 1], this.chunk = "", this.next = -1
      }
      reset(ss, ws) {
        if (ws ? (this.token = ws, ws.start = ss, ws.lookAhead = ss + 1, ws.value = ws.extended = -1) : this.token = Zs, this.pos != ss) {
          if (this.pos = ss, ss == this.end) return this.setDone(), this;
          for (; ss < this.range.from;) this.range = this.Sq[--this.rangeIndex];
          for (; ss >= this.range.to;) this.range = this.Sq[++this.rangeIndex];
          ss >= this.chunkPos && ss < this.chunkPos + this.chunk.length ? this.chunkOff = ss - this.chunkPos : (this.chunk = "", this.chunkOff = 0), this.readNext()
        }
        return this
      }
      read(ss, ws) {
        if (ss >= this.chunkPos && ws <= this.chunkPos + this.chunk.length) return this.chunk.slice(ss - this.chunkPos, ws - this.chunkPos);
        if (ss >= this.chunk2Pos && ws <= this.chunk2Pos + this.chunk2.length) return this.chunk2.slice(ss - this.chunk2Pos, ws - this.chunk2Pos);
        if (ss >= this.range.from && ws <= this.range.to) return this.input.read(ss, ws);
        let Gs = "";
        for (let us of this.Sq) {
          if (us.from >= ws) break;
          us.to > ss && (Gs += this.input.read(Math.max(us.from, ss), Math.min(us.to, ws)))
        }
        return Gs
      }
    }
    class Ps {
      constructor(ss, ws) {
        this.data = ss, this.id = ws
      }
      token(ss, ws) {
        let {
          parser: Gs
        } = ws.p;
        ks(this.data, ss, ws, this.id, Gs.data, Gs.tokenPrecTable)
      }
    }
    Ps.prototype.contextual = Ps.prototype.fallback = Ps.prototype.extend = !1;
    class xs {
      constructor(ss, ws, Gs) {
        this.precTable = ws, this.elseToken = Gs, this.data = "string" == typeof ss ? bs(ss) : ss
      }
      token(ss, ws) {
        let Gs = ss.pos,
          us = 0;
        for (;;) {
          let Gs = ss.next < 0,
            ns = ss.resolveOffset(1, 1);
          if (ks(this.data, ss, ws, 0, this.data, this.precTable), ss.token.value > -1) break;
          if (null == this.elseToken) return;
          if (Gs || us++, null == ns) break;
          ss.reset(ns, ss.token)
        }
        us && (ss.reset(Gs, ss.token), ss.acceptToken(this.elseToken, us))
      }
    }
    xs.prototype.contextual = Ps.prototype.fallback = Ps.prototype.extend = !1;
    class qs {
      constructor(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.token = ss, this.contextual = !!ws.contextual, this.fallback = !!ws.fallback, this.extend = !!ws.extend
      }
    }

    function ks(ss, ws, Gs, us, ns, cs) {
      let Es = 0,
        Ks = 1 << us,
        {
          dialect: bs
        } = Gs.p.parser;
      ss: for (; 0 != (Ks & ss[Es]);) {
        let Gs = ss[Es + 1];
        for (let Us = Es + 3; Us < Gs; Us += 2)
          if ((ss[Us + 1] & Ks) > 0) {
            let Gs = ss[Us];
            if (bs.allows(Gs) && (-1 == ws.token.value || ws.token.value == Gs || Ms(Gs, ws.token.value, ns, cs))) {
              ws.acceptToken(Gs);
              break
            }
          } let us = ws.next,
          os = 0,
          Zs = ss[Es + 2];
        if (!(ws.next < 0 && Zs > os && 65535 == ss[Gs + 3 * Zs - 3])) {
          for (; os < Zs;) {
            let ns = os + Zs >> 1,
              cs = Gs + ns + (ns << 1),
              Ks = ss[cs],
              bs = ss[cs + 1] || 65536;
            if (us < Ks) Zs = ns;
            else {
              if (!(us >= bs)) {
                Es = ss[cs + 2], ws.advance();
                continue ss
              }
              os = ns + 1
            }
          }
          break
        }
        Es = ss[Gs + 3 * Zs - 1]
      }
    }

    function Qs(ss, ws, Gs) {
      for (let us, ns = ws; 65535 != (us = ss[ns]); ns++)
        if (us == Gs) return ns - ws;
      return -1
    }

    function Ms(ss, ws, Gs, us) {
      let ns = Qs(Gs, us, ws);
      return ns < 0 || Qs(Gs, us, ss) < ns
    }
    const ls = "undefined" != typeof process && {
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
    let Cs = null;

    function ms(ss, ws, Gs) {
      let ns = ss.cursor(us.d.IncludeAnonymous);
      for (ns.moveTo(ws);;)
        if (!(Gs < 0 ? ns.childBefore(ws) : ns.childAfter(ws)))
          for (;;) {
            if ((Gs < 0 ? ns.to < ws : ns.from > ws) && !ns.type.isError) return Gs < 0 ? Math.max(0, Math.min(ns.to - 1, ws - 25)) : Math.min(ss.length, Math.max(ns.from + 1, ws + 25));
            if (Gs < 0 ? ns.prevSibling() : ns.nextSibling()) break;
            if (!ns.parent()) return Gs < 0 ? 0 : ss.length
          }
    }
    class gs {
      constructor(ss, ws) {
        this.fragments = ss, this.nodeSet = ws, this.i = 0, this.fragment = null, this.safeFrom = -1, this.safeTo = -1, this.trees = [], this.start = [], this.index = [], this.nextFragment()
      }
      nextFragment() {
        let ss = this.fragment = this.i == this.fragments.length ? null : this.fragments[this.i++];
        if (ss) {
          for (this.safeFrom = ss.openStart ? ms(ss.tree, ss.from + ss.offset, 1) - ss.offset : ss.from, this.safeTo = ss.openEnd ? ms(ss.tree, ss.to + ss.offset, -1) - ss.offset : ss.to; this.trees.length;) this.trees.pop(), this.start.pop(), this.index.pop();
          this.trees.push(ss.tree), this.start.push(-ss.offset), this.index.push(0), this.nextStart = this.safeFrom
        } else this.nextStart = 1e9
      }
      nodeAt(ss) {
        if (ss < this.nextStart) return null;
        for (; this.fragment && this.safeTo <= ss;) this.nextFragment();
        if (!this.fragment) return null;
        for (;;) {
          let ws = this.trees.length - 1;
          if (ws < 0) return this.nextFragment(), null;
          let Gs = this.trees[ws],
            ns = this.index[ws];
          if (ns == Gs.children.length) {
            this.trees.pop(), this.start.pop(), this.index.pop();
            continue
          }
          let cs = Gs.children[ns],
            Es = this.start[ws] + Gs.positions[ns];
          if (Es > ss) return this.nextStart = Es, null;
          if (cs instanceof us.u) {
            if (Es == ss) {
              if (Es < this.safeFrom) return null;
              let ss = Es + cs.length;
              if (ss <= this.safeTo) {
                let ws = cs.prop(us.g.lookAhead);
                if (!ws || ss + ws < this.fragment.to) return cs
              }
            }
            this.index[ws]++, Es + cs.length >= Math.max(this.safeFrom, ss) && (this.trees.push(cs), this.start.push(Es), this.index.push(0))
          } else this.index[ws]++, this.nextStart = Es + cs.length
        }
      }
    }
    class rs {
      constructor(ss, ws) {
        this.stream = ws, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = ss.tokenizers.map((ss => new os))
      }
      getActions(ss) {
        let ws = 0,
          Gs = null,
          {
            parser: us
          } = ss.p,
          {
            tokenizers: ns
          } = us,
          cs = us.stateSlot(ss.state, 3),
          Es = ss.curContext ? ss.curContext.hash : 0,
          Ks = 0;
        for (let bs = 0; bs < ns.length; bs++) {
          if (0 == (1 << bs & cs)) continue;
          let us = ns[bs],
            os = this.tokens[bs];
          if ((!Gs || us.fallback) && ((us.contextual || os.start != ss.pos || os.mask != cs || os.context != Es) && (this.updateCachedToken(os, us, ss), os.mask = cs, os.context = Es), os.lookAhead > os.end + 25 && (Ks = Math.max(os.lookAhead, Ks)), 0 != os.value)) {
            let ns = ws;
            if (os.extended > -1 && (ws = this.addActions(ss, os.extended, os.end, ws)), ws = this.addActions(ss, os.value, os.end, ws), !us.extend && (Gs = os, ws > ns)) break
          }
        }
        for (; this.actions.length > ws;) this.actions.pop();
        return Ks && ss.setLookAhead(Ks), Gs || ss.pos != this.stream.end || (Gs = new os, Gs.value = ss.p.parser.eofTerm, Gs.start = Gs.end = ss.pos, ws = this.addActions(ss, Gs.value, Gs.end, ws)), this.mainToken = Gs, this.actions
      }
      getMainToken(ss) {
        if (this.mainToken) return this.mainToken;
        let ws = new os,
          {
            pos: Gs,
            p: us
          } = ss;
        return ws.start = Gs, ws.end = Math.min(Gs + 1, us.stream.end), ws.value = Gs == us.stream.end ? us.parser.eofTerm : 0, ws
      }
      updateCachedToken(ss, ws, Gs) {
        let us = this.stream.clipPos(Gs.pos);
        if (ws.token(this.stream.reset(us, ss), Gs), ss.value > -1) {
          let {
            parser: ws
          } = Gs.p;
          for (let us = 0; us < ws.specialized.length; us++)
            if (ws.specialized[us] == ss.value) {
              let ns = ws.specializers[us](this.stream.read(ss.start, ss.end), Gs);
              if (ns >= 0 && Gs.p.parser.dialect.allows(ns >> 1)) {
                0 == (1 & ns) ? ss.value = ns >> 1 : ss.extended = ns >> 1;
                break
              }
            }
        } else ss.value = 0, ss.end = this.stream.clipPos(us + 1)
      }
      putAction(ss, ws, Gs, us) {
        for (let ns = 0; ns < us; ns += 3)
          if (this.actions[ns] == ss) return us;
        return this.actions[us++] = ss, this.actions[us++] = ws, this.actions[us++] = Gs, us
      }
      addActions(ss, ws, Gs, us) {
        let {
          state: ns
        } = ss, {
          parser: cs
        } = ss.p, {
          data: Es
        } = cs;
        for (let Ks = 0; Ks < 2; Ks++)
          for (let ss = cs.stateSlot(ns, Ks ? 2 : 1);; ss += 3) {
            if (65535 == Es[ss]) {
              if (1 != Es[ss + 1]) {
                0 == us && 2 == Es[ss + 1] && (us = this.putAction(Is(Es, ss + 2), ws, Gs, us));
                break
              }
              ss = Is(Es, ss + 2)
            }
            Es[ss] == ws && (us = this.putAction(Is(Es, ss + 1), ws, Gs, us))
          }
        return us
      }
    }
    class Ds {
      constructor(ss, ws, Gs, us) {
        this.parser = ss, this.input = ws, this.Sq = us, this.recovering = 0, this.nextStackID = 9812, this.minStackPos = 0, this.reused = [], this.stoppedAt = null, this.lastBigReductionStart = -1, this.lastBigReductionSize = 0, this.bigReductionCount = 0, this.stream = new Us(ws, us), this.tokens = new rs(ss, this.stream), this.topTerm = ss.top[1];
        let {
          from: cs
        } = us[0];
        this.stacks = [ns.start(this, ss.top[0], cs)], this.fragments = Gs.length && this.stream.end - cs > 4 * ss.bufferLength ? new gs(Gs, ss.nodeSet) : null
      }
      get parsedPos() {
        return this.minStackPos
      }
      advance() {
        let ss, ws, Gs = this.stacks,
          us = this.minStackPos,
          ns = this.stacks = [];
        if (this.bigReductionCount > 300 && 1 == Gs.length) {
          let [ss] = Gs;
          for (; ss.forceReduce() && ss.stack.length && ss.stack[ss.stack.length - 2] >= this.lastBigReductionStart;);
          this.bigReductionCount = this.lastBigReductionSize = 0
        }
        for (let cs = 0; cs < Gs.length; cs++) {
          let Es = Gs[cs];
          for (;;) {
            if (this.tokens.mainToken = null, Es.pos > us) ns.push(Es);
            else {
              if (this.advanceStack(Es, ns, Gs)) continue;
              {
                ss || (ss = [], ws = []), ss.push(Es);
                let Gs = this.tokens.getMainToken(Es);
                ws.push(Gs.value, Gs.end)
              }
            }
            break
          }
        }
        if (!ns.length) {
          let ws = ss && function(ss) {
            let ws = null;
            for (let Gs of ss) {
              let ss = Gs.p.stoppedAt;
              (Gs.pos == Gs.p.stream.end || null != ss && Gs.pos > ss) && Gs.p.parser.stateFlag(Gs.state, 2) && (!ws || ws.score < Gs.score) && (ws = Gs)
            }
            return ws
          }(ss);
          if (ws) return ls && console.log("Finish with " + this.stackID(ws)), this.stackToTree(ws);
          if (this.parser.strict) throw ls && ss && console.log("Stuck with token " + (this.tokens.mainToken ? this.parser.getName(this.tokens.mainToken.value) : "none")), new SyntaxError("No parse at " + us);
          this.recovering || (this.recovering = 5)
        }
        if (this.recovering && ss) {
          let Gs = null != this.stoppedAt && ss[0].pos > this.stoppedAt ? ss[0] : this.runRecovery(ss, ws, ns);
          if (Gs) return ls && console.log("Force-finish " + this.stackID(Gs)), this.stackToTree(Gs.forceAll())
        }
        if (this.recovering) {
          let ss = 1 == this.recovering ? 1 : 3 * this.recovering;
          if (ns.length > ss)
            for (ns.sort(((ss, ws) => ws.score - ss.score)); ns.length > ss;) ns.pop();
          ns.some((ss => ss.reducePos > us)) && this.recovering--
        } else if (ns.length > 1) {
          ss: for (let ss = 0; ss < ns.length - 1; ss++) {
            let ws = ns[ss];
            for (let Gs = ss + 1; Gs < ns.length; Gs++) {
              let us = ns[Gs];
              if (ws.sameState(us) || ws.buffer.length > 500 && us.buffer.length > 500) {
                if (!((ws.score - us.score || ws.buffer.length - us.buffer.length) > 0)) {
                  ns.splice(ss--, 1);
                  continue ss
                }
                ns.splice(Gs--, 1)
              }
            }
          }
          ns.length > 12 && (ns.sort(((ss, ws) => ws.score - ss.score)), ns.splice(12, ns.length - 12))
        }
        this.minStackPos = ns[0].pos;
        for (let cs = 1; cs < ns.length; cs++) ns[cs].pos < this.minStackPos && (this.minStackPos = ns[cs].pos);
        return null
      }
      stopAt(ss) {
        if (null != this.stoppedAt && this.stoppedAt < ss) throw new RangeError("Can't move stoppedAt forward");
        this.stoppedAt = ss
      }
      advanceStack(ss, ws, Gs) {
        let ns = ss.pos,
          {
            parser: cs
          } = this,
          Es = ls ? this.stackID(ss) + " -> " : "";
        if (null != this.stoppedAt && ns > this.stoppedAt) return ss.forceReduce() ? ss : null;
        if (this.fragments) {
          let ws = ss.curContext && ss.curContext.tracker.strict,
            Gs = ws ? ss.curContext.hash : 0;
          for (let Ks = this.fragments.nodeAt(ns); Ks;) {
            let ns = this.parser.nodeSet.types[Ks.type.id] == Ks.type ? cs.getGoto(ss.state, Ks.type.id) : -1;
            if (ns > -1 && Ks.length && (!ws || (Ks.prop(us.g.contextHash) || 0) == Gs)) return ss.useNode(Ks, ns), ls && console.log(Es + this.stackID(ss) + ` (via reuse of ${cs.getName(Ks.type.id)})`), !0;
            if (!(Ks instanceof us.u) || 0 == Ks.children.length || Ks.positions[0] > 0) break;
            let bs = Ks.children[0];
            if (!(bs instanceof us.u && 0 == Ks.positions[0])) break;
            Ks = bs
          }
        }
        let Ks = cs.stateSlot(ss.state, 4);
        if (Ks > 0) return ss.reduce(Ks), ls && console.log(Es + this.stackID(ss) + ` (via always-reduce ${cs.getName(65535&Ks)})`), !0;
        if (ss.stack.length >= 8400)
          for (; ss.stack.length > 6e3 && ss.forceReduce(););
        let bs = this.tokens.getActions(ss);
        for (let us = 0; us < bs.length;) {
          let Ks = bs[us++],
            os = bs[us++],
            Zs = bs[us++],
            Us = us == bs.length || !Gs,
            Ps = Us ? ss : ss.split(),
            xs = this.tokens.mainToken;
          if (Ps.apply(Ks, os, xs ? xs.start : Ps.pos, Zs), ls && console.log(Es + this.stackID(Ps) + ` (via ${0==(65536&Ks)?"shift":`reduce of ${cs.getName(65535&Ks)}`} for ${cs.getName(os)} @ ${ns}${Ps==ss?"":", split"})`), Us) return !0;
          Ps.pos > ns ? ws.push(Ps) : Gs.push(Ps)
        }
        return !1
      }
      advanceFully(ss, ws) {
        let Gs = ss.pos;
        for (;;) {
          if (!this.advanceStack(ss, null, null)) return !1;
          if (ss.pos > Gs) return ys(ss, ws), !0
        }
      }
      runRecovery(ss, ws, Gs) {
        let us = null,
          ns = !1;
        for (let cs = 0; cs < ss.length; cs++) {
          let Es = ss[cs],
            Ks = ws[cs << 1],
            bs = ws[1 + (cs << 1)],
            os = ls ? this.stackID(Es) + " -> " : "";
          if (Es.deadEnd) {
            if (ns) continue;
            if (ns = !0, Es.restart(), ls && console.log(os + this.stackID(Es) + " (restarted)"), this.advanceFully(Es, Gs)) continue
          }
          let Zs = Es.split(),
            Us = os;
          for (let ss = 0; ss < 10 && Zs.forceReduce(); ss++) {
            if (ls && console.log(Us + this.stackID(Zs) + " (via force-reduce)"), this.advanceFully(Zs, Gs)) break;
            ls && (Us = this.stackID(Zs) + " -> ")
          }
          for (let ss of Es.recoverByInsert(Ks)) ls && console.log(os + this.stackID(ss) + " (via recover-insert)"), this.advanceFully(ss, Gs);
          this.stream.end > Es.pos ? (bs == Es.pos && (bs++, Ks = 0), Es.recoverByDelete(Ks, bs), ls && console.log(os + this.stackID(Es) + ` (via recover-delete ${this.parser.getName(Ks)})`), ys(Es, Gs)) : (!us || us.score < Zs.score) && (us = Zs)
        }
        return us
      }
      stackToTree(ss) {
        return ss.close(), us.u.build({
          buffer: Ks.create(ss),
          nodeSet: this.parser.nodeSet,
          topID: this.topTerm,
          maxBufferLength: this.parser.bufferLength,
          reused: this.reused,
          start: this.Sq[0].from,
          length: ss.pos - this.Sq[0].from,
          minRepeatType: this.parser.minRepeatTerm
        })
      }
      stackID(ss) {
        let ws = (Cs || (Cs = new WeakMap)).get(ss);
        return ws || Cs.set(ss, ws = String.fromCodePoint(this.nextStackID++)), ws + ss
      }
    }

    function ys(ss, ws) {
      for (let Gs = 0; Gs < ws.length; Gs++) {
        let us = ws[Gs];
        if (us.pos == ss.pos && us.sameState(ss)) return void(ws[Gs].score < ss.score && (ws[Gs] = ss))
      }
      ws.push(ss)
    }
    class Fs {
      constructor(ss, ws, Gs) {
        this.source = ss, this.flags = ws, this.disabled = Gs
      }
      allows(ss) {
        return !this.disabled || 0 == this.disabled[ss]
      }
    }
    const zs = ss => ss;
    class Os extends us.q {
      constructor(ss) {
        if (super(), this.wrappers = [], 14 != ss.version) throw new RangeError(`Parser version (${ss.version}) doesn't match runtime version (14)`);
        let ws = ss.nodeNames.split(" ");
        this.minRepeatTerm = ws.length;
        for (let us = 0; us < ss.repeatNodeCount; us++) ws.push("");
        let Gs = Object.keys(ss.topRules).map((ws => ss.topRules[ws][1])),
          ns = [];
        for (let us = 0; us < ws.length; us++) ns.push([]);

        function cs(ss, ws, Gs) {
          ns[ss].push([ws, ws.deserialize(String(Gs))])
        }
        if (ss.nodeProps)
          for (let Ks of ss.nodeProps) {
            let ss = Ks[0];
            "string" == typeof ss && (ss = us.g[ss]);
            for (let ws = 1; ws < Ks.length;) {
              let Gs = Ks[ws++];
              if (Gs >= 0) cs(Gs, ss, Ks[ws++]);
              else {
                let us = Ks[ws + -Gs];
                for (let ns = -Gs; ns > 0; ns--) cs(Ks[ws++], ss, us);
                ws++
              }
            }
          }
        this.nodeSet = new us.i(ws.map(((ws, cs) => us.l.define({
          name: cs >= this.minRepeatTerm ? void 0 : ws,
          id: cs,
          props: ns[cs],
          top: Gs.indexOf(cs) > -1,
          error: 0 == cs,
          skipped: ss.skippedNodes && ss.skippedNodes.indexOf(cs) > -1
        })))), ss.propSources && (this.nodeSet = this.nodeSet.extend(...ss.propSources)), this.strict = !1, this.bufferLength = us.b;
        let Es = bs(ss.tokenData);
        this.context = ss.context, this.specializerSpecs = ss.specialized || [], this.specialized = new Uint16Array(this.specializerSpecs.length);
        for (let us = 0; us < this.specializerSpecs.length; us++) this.specialized[us] = this.specializerSpecs[us].term;
        this.specializers = this.specializerSpecs.map(es), this.states = bs(ss.states, Uint32Array), this.data = bs(ss.stateData), this.goto = bs(ss.goto), this.maxTerm = ss.maxTerm, this.tokenizers = ss.tokenizers.map((ss => "number" == typeof ss ? new Ps(Es, ss) : ss)), this.topRules = ss.topRules, this.dialects = ss.dialects || {}, this.dynamicPrecedences = ss.dynamicPrecedences || null, this.tokenPrecTable = ss.tokenPrec, this.termNames = ss.termNames || null, this.maxNode = this.nodeSet.types.length - 1, this.dialect = this.parseDialect(), this.top = this.topRules[Object.keys(this.topRules)[0]]
      }
      createParse(ss, ws, Gs) {
        let us = new Ds(this, ss, ws, Gs);
        for (let ns of this.wrappers) us = ns(us, ss, ws, Gs);
        return us
      }
      getGoto(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          us = this.goto;
        if (ws >= us[0]) return -1;
        for (let ns = us[ws + 1];;) {
          let ws = us[ns++],
            cs = 1 & ws,
            Es = us[ns++];
          if (cs && Gs) return Es;
          for (let Gs = ns + (ws >> 1); ns < Gs; ns++)
            if (us[ns] == ss) return Es;
          if (cs) return -1
        }
      }
      hasAction(ss, ws) {
        let Gs = this.data;
        for (let us = 0; us < 2; us++)
          for (let ns, cs = this.stateSlot(ss, us ? 2 : 1);; cs += 3) {
            if (65535 == (ns = Gs[cs])) {
              if (1 != Gs[cs + 1]) {
                if (2 == Gs[cs + 1]) return Is(Gs, cs + 2);
                break
              }
              ns = Gs[cs = Is(Gs, cs + 2)]
            }
            if (ns == ws || 0 == ns) return Is(Gs, cs + 1)
          }
        return 0
      }
      stateSlot(ss, ws) {
        return this.states[6 * ss + ws]
      }
      stateFlag(ss, ws) {
        return (this.stateSlot(ss, 0) & ws) > 0
      }
      validAction(ss, ws) {
        return !!this.allActions(ss, (ss => ss == ws || null))
      }
      allActions(ss, ws) {
        let Gs = this.stateSlot(ss, 4),
          us = Gs ? ws(Gs) : void 0;
        for (let ns = this.stateSlot(ss, 1); null == us; ns += 3) {
          if (65535 == this.data[ns]) {
            if (1 != this.data[ns + 1]) break;
            ns = Is(this.data, ns + 2)
          }
          us = ws(Is(this.data, ns + 1))
        }
        return us
      }
      nextStates(ss) {
        let ws = [];
        for (let Gs = this.stateSlot(ss, 1);; Gs += 3) {
          if (65535 == this.data[Gs]) {
            if (1 != this.data[Gs + 1]) break;
            Gs = Is(this.data, Gs + 2)
          }
          if (0 == (1 & this.data[Gs + 2])) {
            let ss = this.data[Gs + 1];
            ws.some(((ws, Gs) => 1 & Gs && ws == ss)) || ws.push(this.data[Gs], ss)
          }
        }
        return ws
      }
      configure(ss) {
        let ws = Object.assign(Object.create(Os.prototype), this);
        if (ss.props && (ws.nodeSet = this.nodeSet.extend(...ss.props)), ss.top) {
          let Gs = this.topRules[ss.top];
          if (!Gs) throw new RangeError(`Invalid top rule name ${ss.top}`);
          ws.top = Gs
        }
        return ss.tokenizers && (ws.tokenizers = this.tokenizers.map((ws => {
          let Gs = ss.tokenizers.find((ss => ss.from == ws));
          return Gs ? Gs.to : ws
        }))), ss.specializers && (ws.specializers = this.specializers.slice(), ws.specializerSpecs = this.specializerSpecs.map(((Gs, us) => {
          let ns = ss.specializers.find((ss => ss.from == Gs.external));
          if (!ns) return Gs;
          let cs = Object.assign(Object.assign({}, Gs), {
            external: ns.to
          });
          return ws.specializers[us] = es(cs), cs
        }))), ss.contextTracker && (ws.context = ss.contextTracker), ss.dialect && (ws.dialect = this.parseDialect(ss.dialect)), null != ss.strict && (ws.strict = ss.strict), ss.wrap && (ws.wrappers = ws.wrappers.concat(ss.wrap)), null != ss.bufferLength && (ws.bufferLength = ss.bufferLength), ws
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
        let ws = this.dynamicPrecedences;
        return null == ws ? 0 : ws[ss] || 0
      }
      parseDialect(ss) {
        let ws = Object.keys(this.dialects),
          Gs = ws.map((() => !1));
        if (ss)
          for (let ns of ss.split(" ")) {
            let ss = ws.indexOf(ns);
            ss >= 0 && (Gs[ss] = !0)
          }
        let us = null;
        for (let ns = 0; ns < ws.length; ns++)
          if (!Gs[ns])
            for (let ss, Gs = this.dialects[ws[ns]]; 65535 != (ss = this.data[Gs++]);)(us || (us = new Uint8Array(this.maxTerm + 1)))[ss] = 1;
        return new Fs(ss, Gs, us)
      }
      static deserialize(ss) {
        return new Os(ss)
      }
    }

    function Is(ss, ws) {
      return ss[ws] | ss[ws + 1] << 16
    }

    function es(ss) {
      if (ss.external) {
        let ws = ss.extend ? 1 : 0;
        return (Gs, us) => ss.external(Gs, us) << 1 | ws
      }
      return ss.get
    }
    var Bs = Gs(57081);
    const Hs = [9, 10, 11, 12, 13, 32, 133, 160, 5760, 8192, 8193, 8194, 8195, 8196, 8197, 8198, 8199, 8200, 8201, 8202, 8232, 8233, 8239, 8287, 12288],
      Ts = new class {
        constructor(ss) {
          this.start = ss.start, this.shift = ss.shift || zs, this.reduce = ss.reduce || zs, this.reuse = ss.reuse || zs, this.hash = ss.hash || (() => 0), this.strict = !1 !== ss.strict
        }
      }({
        start: !1,
        shift: (ss, ws) => 5 == ws || 6 == ws || 320 == ws ? ss : 321 == ws,
        strict: !1
      }),
      hs = new qs(((ss, ws) => {
        let {
          next: Gs
        } = ss;
        (125 == Gs || -1 == Gs || ws.context) && ss.acceptToken(318)
      }), {
        contextual: !0,
        fallback: !0
      }),
      Ss = new qs(((ss, ws) => {
        let Gs, {
          next: us
        } = ss;
        Hs.indexOf(us) > -1 || (47 != us || 47 != (Gs = ss.peek(1)) && 42 != Gs) && (125 == us || 59 == us || -1 == us || ws.context || ss.acceptToken(316))
      }), {
        contextual: !0
      }),
      ts = new qs(((ss, ws) => {
        91 != ss.next || ws.context || ss.acceptToken(317)
      }), {
        contextual: !0
      }),
      Rs = new qs(((ss, ws) => {
        let {
          next: Gs
        } = ss;
        if (43 == Gs || 45 == Gs) {
          if (ss.advance(), Gs == ss.next) {
            ss.advance();
            let Gs = !ws.context && ws.canShift(1);
            ss.acceptToken(Gs ? 1 : 2)
          }
        } else 63 == Gs && 46 == ss.peek(1) && (ss.advance(), ss.advance(), (ss.next < 48 || ss.next > 57) && ss.acceptToken(3))
      }), {
        contextual: !0
      });

    function Ws(ss, ws) {
      return ss >= 65 && ss <= 90 || ss >= 97 && ss <= 122 || 95 == ss || ss >= 192 || !ws && ss >= 48 && ss <= 57
    }
    const Vs = new qs(((ss, ws) => {
        if (60 != ss.next || !ws.dialectEnabled(0)) return;
        if (ss.advance(), 47 == ss.next) return;
        let Gs = 0;
        for (; Hs.indexOf(ss.next) > -1;) ss.advance(), Gs++;
        if (Ws(ss.next, !0)) {
          for (ss.advance(), Gs++; Ws(ss.next, !1);) ss.advance(), Gs++;
          for (; Hs.indexOf(ss.next) > -1;) ss.advance(), Gs++;
          if (44 == ss.next) return;
          for (let ws = 0;; ws++) {
            if (7 == ws) {
              if (!Ws(ss.next, !0)) return;
              break
            }
            if (ss.next != "extends".charCodeAt(ws)) break;
            ss.advance(), Gs++
          }
        }
        ss.acceptToken(4, -Gs)
      })),
      Ls = (0, Bs.d)({
        "get set async static": Bs.g.modifier,
        "for while do if else switch try catch finally return throw break continue default case defer": Bs.g.controlKeyword,
        "in of await yield void typeof delete instanceof as satisfies": Bs.g.operatorKeyword,
        "let var const using function class extends": Bs.g.definitionKeyword,
        "import export from": Bs.g.moduleKeyword,
        "with debugger new": Bs.g.keyword,
        TemplateString: Bs.g.special(Bs.g.string),
        super: Bs.g.atom,
        BooleanLiteral: Bs.g.bool,
        this: Bs.g.self,
        null: Bs.g.null,
        Star: Bs.g.modifier,
        VariableName: Bs.g.variableName,
        "CallExpression/VariableName TaggedTemplateExpression/VariableName": Bs.g.function(Bs.g.variableName),
        VariableDefinition: Bs.g.definition(Bs.g.variableName),
        Label: Bs.g.labelName,
        PropertyName: Bs.g.propertyName,
        PrivatePropertyName: Bs.g.special(Bs.g.propertyName),
        "CallExpression/MemberExpression/PropertyName": Bs.g.function(Bs.g.propertyName),
        "FunctionDeclaration/VariableDefinition": Bs.g.function(Bs.g.definition(Bs.g.variableName)),
        "ClassDeclaration/VariableDefinition": Bs.g.definition(Bs.g.className),
        "NewExpression/VariableName": Bs.g.className,
        PropertyDefinition: Bs.g.definition(Bs.g.propertyName),
        PrivatePropertyDefinition: Bs.g.definition(Bs.g.special(Bs.g.propertyName)),
        UpdateOp: Bs.g.updateOperator,
        "LineComment Hashbang": Bs.g.lineComment,
        BlockComment: Bs.g.blockComment,
        Number: Bs.g.number,
        String: Bs.g.string,
        Escape: Bs.g.escape,
        ArithOp: Bs.g.arithmeticOperator,
        LogicOp: Bs.g.logicOperator,
        BitOp: Bs.g.bitwiseOperator,
        CompareOp: Bs.g.compareOperator,
        RegExp: Bs.g.regexp,
        Equals: Bs.g.definitionOperator,
        Arrow: Bs.g.function(Bs.g.punctuation),
        ": Spread": Bs.g.punctuation,
        "( )": Bs.g.paren,
        "[ ]": Bs.g.squareBracket,
        "{ }": Bs.g.brace,
        "InterpolationStart InterpolationEnd": Bs.g.special(Bs.g.brace),
        ".": Bs.g.derefOperator,
        ", ;": Bs.g.separator,
        "@": Bs.g.meta,
        TypeName: Bs.g.typeName,
        TypeDefinition: Bs.g.definition(Bs.g.typeName),
        "type enum interface implements namespace module declare": Bs.g.definitionKeyword,
        "abstract global Privacy readonly override": Bs.g.modifier,
        "is keyof unique infer asserts": Bs.g.operatorKeyword,
        JSXAttributeValue: Bs.g.attributeValue,
        JSXText: Bs.g.content,
        "JSXStartTag JSXStartCloseTag JSXSelfCloseEndTag JSXEndTag": Bs.g.angleBracket,
        "JSXIdentifier JSXNameSpacedName": Bs.g.tagName,
        "JSXAttribute/JSXIdentifier JSXAttribute/JSXNameSpacedName": Bs.g.attributeName,
        "JSXBuiltin/JSXIdentifier": Bs.g.standard(Bs.g.tagName)
      }),
      ps = {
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
      vs = {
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
      Ys = {
        __proto__: null,
        "<": 193
      },
      as = Os.deserialize({
        version: 14,
        states: "$F|Q%TQlOOO%[QlOOO'_QpOOP(lO`OOO*zQ!0MxO'#CiO+RO#tO'#CjO+aO&jO'#CjO+oO#@ItO'#DaO.QQlO'#DgO.bQlO'#DrO%[QlO'#DzO0fQlO'#ESOOQ!0Lf'#E['#E[O1PQ`O'#EXOOQO'#Ep'#EpOOQO'#Il'#IlO1XQ`O'#GsO1dQ`O'#EoO1iQ`O'#EoO3hQ!0MxO'#JrO6[Q!0MxO'#JsO6uQ`O'#F]O6zQ,UO'#FtOOQ!0Lf'#Ff'#FfO7VO7dO'#FfO9XQMhO'#F|O9`Q`O'#F{OOQ!0Lf'#Js'#JsOOQ!0Lb'#Jr'#JrO9eQ`O'#GwOOQ['#K_'#K_O9pQ`O'#IYO9uQ!0LrO'#IZOOQ['#J`'#J`OOQ['#I_'#I_Q`QlOOQ`QlOOO9}Q!L^O'#DvO:UQlO'#EOO:]QlO'#EQO9kQ`O'#GsO:dQMhO'#CoO:rQ`O'#EnO:}Q`O'#EyO;hQMhO'#FeO;xQ`O'#GsOOQO'#K`'#K`O;}Q`O'#K`O<]Q`O'#G{O<]Q`O'#G|O<]Q`O'#HOO9kQ`O'#HRO=SQ`O'#HUO>kQ`O'#CeO>{Q`O'#HcO?TQ`O'#HiO?TQ`O'#HkO`QlO'#HmO?TQ`O'#HoO?TQ`O'#HrO?YQ`O'#HxO?_Q!0LsO'#IOO%[QlO'#IQO?jQ!0LsO'#ISO?uQ!0LsO'#IUO9uQ!0LrO'#IWO@QQ!0MxO'#CiOASQpO'#DlQOQ`OOO%[QlO'#EQOAjQ`O'#ETO:dQMhO'#EnOAuQ`O'#EnOBQQ!bO'#FeOOQ['#Cg'#CgOOQ!0Lb'#Dq'#DqOOQ!0Lb'#Jv'#JvO%[QlO'#JvOOQO'#Jy'#JyOOQO'#Ih'#IhOCQQpO'#EgOOQ!0Lb'#Ef'#EfOOQ!0Lb'#J}'#J}OC|Q!0MSO'#EgODWQpO'#EWOOQO'#Jx'#JxODlQpO'#JyOEyQpO'#EWODWQpO'#EgPFWO&2DjO'#CbPOOO)CD})CD}OOOO'#I`'#I`OFcO#tO,59UOOQ!0Lh,59U,59UOOOO'#Ia'#IaOFqO&jO,59UOGPQ!L^O'#DcOOOO'#Ic'#IcOGWO#@ItO,59{OOQ!0Lf,59{,59{OGfQlO'#IdOGyQ`O'#JtOIxQ!fO'#JtO+}QlO'#JtOJPQ`O,5:ROJgQ`O'#EpOJtQ`O'#KTOKPQ`O'#KSOKPQ`O'#KSOKXQ`O,5;^OK^Q`O'#KROOQ!0Ln,5:^,5:^OKeQlO,5:^OMcQ!0MxO,5:fONSQ`O,5:nONmQ!0LrO'#KQONtQ`O'#KPO9eQ`O'#KPO! YQ`O'#KPO! bQ`O,5;]O! gQ`O'#KPO!#lQ!fO'#JsOOQ!0Lh'#Ci'#CiO%[QlO'#ESO!$[Q!fO,5:sOOQS'#Jz'#JzOOQO-E<j-E<jO9kQ`O,5=_O!$rQ`O,5=_O!$wQlO,5;ZO!&zQMhO'#EkO!(eQ`O,5;ZO!(jQlO'#DyO!(tQpO,5;dO!(|QpO,5;dO%[QlO,5;dOOQ['#FT'#FTOOQ['#FV'#FVO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eOOQ['#FZ'#FZO!)[QlO,5;tOOQ!0Lf,5;y,5;yOOQ!0Lf,5;z,5;zOOQ!0Lf,5;|,5;|O%[QlO'#IpO!+_Q!0LrO,5<iO%[QlO,5;eO!&zQMhO,5;eO!+|QMhO,5;eO!-nQMhO'#E^O%[QlO,5;wOOQ!0Lf,5;{,5;{O!-uQ,UO'#FjO!.rQ,UO'#KXO!.^Q,UO'#KXO!.yQ,UO'#KXOOQO'#KX'#KXO!/_Q,UO,5<SOOOW,5<`,5<`O!/pQlO'#FvOOOW'#Io'#IoO7VO7dO,5<QO!/wQ,UO'#FxOOQ!0Lf,5<Q,5<QO!0hQ$IUO'#CyOOQ!0Lh'#C}'#C}O!0{O#@ItO'#DRO!1iQMjO,5<eO!1pQ`O,5<hO!3YQ(CWO'#GXO!3jQ`O'#GYO!3oQ`O'#GYO!5_Q(CWO'#G^O!6dQpO'#GbOOQO'#Gn'#GnO!,TQMhO'#GmOOQO'#Gp'#GpO!,TQMhO'#GoO!7VQ$IUO'#JlOOQ!0Lh'#Jl'#JlO!7aQ`O'#JkO!7oQ`O'#JjO!7wQ`O'#CuOOQ!0Lh'#C{'#C{O!8YQ`O'#C}OOQ!0Lh'#DV'#DVOOQ!0Lh'#DX'#DXO!8_Q`O,5<eO1SQ`O'#DZO!,TQMhO'#GPO!,TQMhO'#GRO!8gQ`O'#GTO!8lQ`O'#GUO!3oQ`O'#G[O!,TQMhO'#GaO<]Q`O'#JkO!8qQ`O'#EqO!9`Q`O,5<gOOQ!0Lb'#Cr'#CrO!9hQ`O'#ErO!:bQpO'#EsOOQ!0Lb'#KR'#KRO!:iQ!0LrO'#KaO9uQ!0LrO,5=cO`QlO,5>tOOQ['#Jh'#JhOOQ[,5>u,5>uOOQ[-E<]-E<]O!<hQ!0MxO,5:bO!:]QpO,5:`O!?RQ!0MxO,5:jO%[QlO,5:jO!AiQ!0MxO,5:lOOQO,5@z,5@zO!BYQMhO,5=_O!BhQ!0LrO'#JiO9`Q`O'#JiO!ByQ!0LrO,59ZO!CUQpO,59ZO!C^QMhO,59ZO:dQMhO,59ZO!CiQ`O,5;ZO!CqQ`O'#HbO!DVQ`O'#KdO%[QlO,5;}O!:]QpO,5<PO!D_Q`O,5=zO!DdQ`O,5=zO!DiQ`O,5=zO!DwQ`O,5=zO9uQ!0LrO,5=zO<]Q`O,5=jOOQO'#Cy'#CyO!EOQpO,5=gO!EWQMhO,5=hO!EcQ`O,5=jO!EhQ!bO,5=mO!EpQ`O'#K`O?YQ`O'#HWO9kQ`O'#HYO!EuQ`O'#HYO:dQMhO'#H[O!EzQ`O'#H[OOQ[,5=p,5=pO!FPQ`O'#H]O!FbQ`O'#CoO!FgQ`O,59PO!FqQ`O,59PO!HvQlO,59POOQ[,59P,59PO!IWQ!0LrO,59PO%[QlO,59PO!KcQlO'#HeOOQ['#Hf'#HfOOQ['#Hg'#HgO`QlO,5=}O!KyQ`O,5=}O`QlO,5>TO`QlO,5>VO!LOQ`O,5>XO`QlO,5>ZO!LTQ`O,5>^O!LYQlO,5>dOOQ[,5>j,5>jO%[QlO,5>jO9uQ!0LrO,5>lOOQ[,5>n,5>nO#!dQ`O,5>nOOQ[,5>p,5>pO#!dQ`O,5>pOOQ[,5>r,5>rO##QQpO'#D_O%[QlO'#JvO##sQpO'#JvO##}QpO'#DmO#$`QpO'#DmO#&qQlO'#DmO#&xQ`O'#JuO#'QQ`O,5:WO#'VQ`O'#EtO#'eQ`O'#KUO#'mQ`O,5;_O#'rQpO'#DmO#(PQpO'#EVOOQ!0Lf,5:o,5:oO%[QlO,5:oO#(WQ`O,5:oO?YQ`O,5;YO!CUQpO,5;YO!C^QMhO,5;YO:dQMhO,5;YO#(`Q`O,5@bO#(eQ07dO,5:sOOQO-E<f-E<fO#)kQ!0MSO,5;RODWQpO,5:rO#)uQpO,5:rODWQpO,5;RO!ByQ!0LrO,5:rOOQ!0Lb'#Ej'#EjOOQO,5;R,5;RO%[QlO,5;RO#*SQ!0LrO,5;RO#*_Q!0LrO,5;RO!CUQpO,5:rOOQO,5;X,5;XO#*mQ!0LrO,5;RPOOO'#I^'#I^P#+RO&2DjO,58|POOO,58|,58|OOOO-E<^-E<^OOQ!0Lh1G.p1G.pOOOO-E<_-E<_OOOO,59},59}O#+^Q!bO,59}OOOO-E<a-E<aOOQ!0Lf1G/g1G/gO#+cQ!fO,5?OO+}QlO,5?OOOQO,5?U,5?UO#+mQlO'#IdOOQO-E<b-E<bO#+zQ`O,5@`O#,SQ!fO,5@`O#,ZQ`O,5@nOOQ!0Lf1G/m1G/mO%[QlO,5@oO#,cQ`O'#IjOOQO-E<h-E<hO#,ZQ`O,5@nOOQ!0Lb1G0x1G0xOOQ!0Ln1G/x1G/xOOQ!0Ln1G0Y1G0YO%[QlO,5@lO#,wQ!0LrO,5@lO#-YQ!0LrO,5@lO#-aQ`O,5@kO9eQ`O,5@kO#-iQ`O,5@kO#-wQ`O'#ImO#-aQ`O,5@kOOQ!0Lb1G0w1G0wO!(tQpO,5:uO!)PQpO,5:uOOQS,5:w,5:wO#.iQdO,5:wO#.qQMhO1G2yO9kQ`O1G2yOOQ!0Lf1G0u1G0uO#/PQ!0MxO1G0uO#0UQ!0MvO,5;VOOQ!0Lh'#GW'#GWO#0rQ!0MzO'#JlO!$wQlO1G0uO#2}Q!fO'#JwO%[QlO'#JwO#3XQ`O,5:eOOQ!0Lh'#D_'#D_OOQ!0Lf1G1O1G1OO%[QlO1G1OOOQ!0Lf1G1f1G1fO#3^Q`O1G1OO#5rQ!0MxO1G1PO#5yQ!0MxO1G1PO#8aQ!0MxO1G1PO#8hQ!0MxO1G1PO#;OQ!0MxO1G1PO#=fQ!0MxO1G1PO#=mQ!0MxO1G1PO#=tQ!0MxO1G1PO#@[Q!0MxO1G1PO#@cQ!0MxO1G1PO#BpQ?MtO'#CiO#DkQ?MtO1G1`O#DrQ?MtO'#JsO#EVQ!0MxO,5?[OOQ!0Lb-E<n-E<nO#GdQ!0MxO1G1PO#HaQ!0MzO1G1POOQ!0Lf1G1P1G1PO#IdQMjO'#J|O#InQ`O,5:xO#IsQ!0MxO1G1cO#JgQ,UO,5<WO#JoQ,UO,5<XO#JwQ,UO'#FoO#K`Q`O'#FnOOQO'#KY'#KYOOQO'#In'#InO#KeQ,UO1G1nOOQ!0Lf1G1n1G1nOOOW1G1y1G1yO#KvQ?MtO'#JrO#LQQ`O,5<bO!)[QlO,5<bOOOW-E<m-E<mOOQ!0Lf1G1l1G1lO#LVQpO'#KXOOQ!0Lf,5<d,5<dO#L_QpO,5<dO#LdQMhO'#DTOOOO'#Ib'#IbO#LkO#@ItO,59mOOQ!0Lh,59m,59mO%[QlO1G2PO!8lQ`O'#IrO#LvQ`O,5<zOOQ!0Lh,5<w,5<wO!,TQMhO'#IuO#MdQMjO,5=XO!,TQMhO'#IwO#NVQMjO,5=ZO!&zQMhO,5=]OOQO1G2S1G2SO#NaQ!dO'#CrO#NtQ(CWO'#ErO$ |QpO'#GbO$!dQ!dO,5<sO$!kQ`O'#K[O9eQ`O'#K[O$!yQ`O,5<uO$#aQ!dO'#C{O!,TQMhO,5<tO$#kQ`O'#GZO$$PQ`O,5<tO$$UQ!dO'#GWO$$cQ!dO'#K]O$$mQ`O'#K]O!&zQMhO'#K]O$$rQ`O,5<xO$$wQlO'#JvO$%RQpO'#GcO#$`QpO'#GcO$%dQ`O'#GgO!3oQ`O'#GkO$%iQ!0LrO'#ItO$%tQpO,5<|OOQ!0Lp,5<|,5<|O$%{QpO'#GcO$&YQpO'#GdO$&kQpO'#GdO$&pQMjO,5=XO$'QQMjO,5=ZOOQ!0Lh,5=^,5=^O!,TQMhO,5@VO!,TQMhO,5@VO$'bQ`O'#IyO$'vQ`O,5@UO$(OQ`O,59aOOQ!0Lh,59i,59iO$(TQ`O,5@VO$)TQ$IYO,59uOOQ!0Lh'#Jp'#JpO$)vQMjO,5<kO$*iQMjO,5<mO@zQ`O,5<oOOQ!0Lh,5<p,5<pO$*sQ`O,5<vO$*xQMjO,5<{O$+YQ`O'#KPO!$wQlO1G2RO$+_Q`O1G2RO9eQ`O'#KSO9eQ`O'#EtO%[QlO'#EtO9eQ`O'#I{O$+dQ!0LrO,5@{OOQ[1G2}1G2}OOQ[1G4`1G4`OOQ!0Lf1G/|1G/|OOQ!0Lf1G/z1G/zO$-fQ!0MxO1G0UOOQ[1G2y1G2yO!&zQMhO1G2yO%[QlO1G2yO#.tQ`O1G2yO$/jQMhO'#EkOOQ!0Lb,5@T,5@TO$/wQ!0LrO,5@TOOQ[1G.u1G.uO!ByQ!0LrO1G.uO!CUQpO1G.uO!C^QMhO1G.uO$0YQ`O1G0uO$0_Q`O'#CiO$0jQ`O'#KeO$0rQ`O,5=|O$0wQ`O'#KeO$0|Q`O'#KeO$1[Q`O'#JRO$1jQ`O,5AOO$1rQ!fO1G1iOOQ!0Lf1G1k1G1kO9kQ`O1G3fO@zQ`O1G3fO$1yQ`O1G3fO$2OQ`O1G3fO!DiQ`O1G3fO9uQ!0LrO1G3fOOQ[1G3f1G3fO!EcQ`O1G3UO!&zQMhO1G3RO$2TQ`O1G3ROOQ[1G3S1G3SO!&zQMhO1G3SO$2YQ`O1G3SO$2bQpO'#HQOOQ[1G3U1G3UO!6_QpO'#I}O!EhQ!bO1G3XOOQ[1G3X1G3XOOQ[,5=r,5=rO$2jQMhO,5=tO9kQ`O,5=tO$%dQ`O,5=vO9`Q`O,5=vO!CUQpO,5=vO!C^QMhO,5=vO:dQMhO,5=vO$2xQ`O'#KcO$3TQ`O,5=wOOQ[1G.k1G.kO$3YQ!0LrO1G.kO@zQ`O1G.kO$3eQ`O1G.kO9uQ!0LrO1G.kO$5mQ!fO,5AQO$5zQ`O,5AQO9eQ`O,5AQO$6VQlO,5>PO$6^Q`O,5>POOQ[1G3i1G3iO`QlO1G3iOOQ[1G3o1G3oOOQ[1G3q1G3qO?TQ`O1G3sO$6cQlO1G3uO$:gQlO'#HtOOQ[1G3x1G3xO$:tQ`O'#HzO?YQ`O'#H|OOQ[1G4O1G4OO$:|QlO1G4OO9uQ!0LrO1G4UOOQ[1G4W1G4WOOQ!0Lb'#G_'#G_O9uQ!0LrO1G4YO9uQ!0LrO1G4[O$?TQ`O,5@bO!)[QlO,5;`O9eQ`O,5;`O?YQ`O,5:XO!)[QlO,5:XO!CUQpO,5:XO$?YQ?MtO,5:XOOQO,5;`,5;`O$?dQpO'#IeO$?zQ`O,5@aOOQ!0Lf1G/r1G/rO$@SQpO'#IkO$@^Q`O,5@pOOQ!0Lb1G0y1G0yO#$`QpO,5:XOOQO'#Ig'#IgO$@fQpO,5:qOOQ!0Ln,5:q,5:qO#(ZQ`O1G0ZOOQ!0Lf1G0Z1G0ZO%[QlO1G0ZOOQ!0Lf1G0t1G0tO?YQ`O1G0tO!CUQpO1G0tO!C^QMhO1G0tOOQ!0Lb1G5|1G5|O!ByQ!0LrO1G0^OOQO1G0m1G0mO%[QlO1G0mO$@mQ!0LrO1G0mO$@xQ!0LrO1G0mO!CUQpO1G0^ODWQpO1G0^O$AWQ!0LrO1G0mOOQO1G0^1G0^O$AlQ!0MxO1G0mPOOO-E<[-E<[POOO1G.h1G.hOOOO1G/i1G/iO$AvQ!bO,5<iO$BOQ!fO1G4jOOQO1G4p1G4pO%[QlO,5?OO$BYQ`O1G5zO$BbQ`O1G6YO$BjQ!fO1G6ZO9eQ`O,5?UO$BtQ!0MxO1G6WO%[QlO1G6WO$CUQ!0LrO1G6WO$CgQ`O1G6VO$CgQ`O1G6VO9eQ`O1G6VO$CoQ`O,5?XO9eQ`O,5?XOOQO,5?X,5?XO$DTQ`O,5?XO$+YQ`O,5?XOOQO-E<k-E<kOOQS1G0a1G0aOOQS1G0c1G0cO#.lQ`O1G0cOOQ[7+(e7+(eO!&zQMhO7+(eO%[QlO7+(eO$DcQ`O7+(eO$DnQMhO7+(eO$D|Q!0MzO,5=XO$GXQ!0MzO,5=ZO$IdQ!0MzO,5=XO$KuQ!0MzO,5=ZO$NWQ!0MzO,59uO%!]Q!0MzO,5<kO%$hQ!0MzO,5<mO%&sQ!0MzO,5<{OOQ!0Lf7+&a7+&aO%)UQ!0MxO7+&aO%)xQlO'#IfO%*VQ`O,5@cO%*_Q!fO,5@cOOQ!0Lf1G0P1G0PO%*iQ`O7+&jOOQ!0Lf7+&j7+&jO%*nQ?MtO,5:fO%[QlO7+&zO%*xQ?MtO,5:bO%+VQ?MtO,5:jO%+aQ?MtO,5:lO%+kQMhO'#IiO%+uQ`O,5@hOOQ!0Lh1G0d1G0dOOQO1G1r1G1rOOQO1G1s1G1sO%+}Q!jO,5<ZO!)[QlO,5<YOOQO-E<l-E<lOOQ!0Lf7+'Y7+'YOOOW7+'e7+'eOOOW1G1|1G1|O%,YQ`O1G1|OOQ!0Lf1G2O1G2OOOOO,59o,59oO%,_Q!dO,59oOOOO-E<`-E<`OOQ!0Lh1G/X1G/XO%,fQ!0MxO7+'kOOQ!0Lh,5?^,5?^O%-YQMhO1G2fP%-aQ`O'#IrPOQ!0Lh-E<p-E<pO%-}QMjO,5?aOOQ!0Lh-E<s-E<sO%.pQMjO,5?cOOQ!0Lh-E<u-E<uO%.zQ!dO1G2wO%/RQ!dO'#CrO%/iQMhO'#KSO$$wQlO'#JvOOQ!0Lh1G2_1G2_O%/sQ`O'#IqO%0[Q`O,5@vO%0[Q`O,5@vO%0dQ`O,5@vO%0oQ`O,5@vOOQO1G2a1G2aO%0}QMjO1G2`O$+YQ`O'#K[O!,TQMhO1G2`O%1_Q(CWO'#IsO%1lQ`O,5@wO!&zQMhO,5@wO%1tQ!dO,5@wOOQ!0Lh1G2d1G2dO%4UQ!fO'#CiO%4`Q`O,5=POOQ!0Lb,5<},5<}O%4hQpO,5<}OOQ!0Lb,5=O,5=OOCwQ`O,5<}O%4sQpO,5<}OOQ!0Lb,5=R,5=RO$+YQ`O,5=VOOQO,5?`,5?`OOQO-E<r-E<rOOQ!0Lp1G2h1G2hO#$`QpO,5<}O$$wQlO,5=PO%5RQ`O,5=OO%5^QpO,5=OO!,TQMhO'#IuO%6WQMjO1G2sO!,TQMhO'#IwO%6yQMjO1G2uO%7TQMjO1G5qO%7_QMjO1G5qOOQO,5?e,5?eOOQO-E<w-E<wOOQO1G.{1G.{O!,TQMhO1G5qO!,TQMhO1G5qO!:]QpO,59wO%[QlO,59wOOQ!0Lh,5<j,5<jO%7lQ`O1G2ZO!,TQMhO1G2bO%7qQ!0MxO7+'mOOQ!0Lf7+'m7+'mO!$wQlO7+'mO%8eQ`O,5;`OOQ!0Lb,5?g,5?gOOQ!0Lb-E<y-E<yO%8jQ!dO'#K^O#(ZQ`O7+(eO4UQ!fO7+(eO$DfQ`O7+(eO%8tQ!0MvO'#CiO%9XQ!0MvO,5=SO%9lQ`O,5=SO%9tQ`O,5=SOOQ!0Lb1G5o1G5oOOQ[7+$a7+$aO!ByQ!0LrO7+$aO!CUQpO7+$aO!$wQlO7+&aO%9yQ`O'#JQO%:bQ`O,5APOOQO1G3h1G3hO9kQ`O,5APO%:bQ`O,5APO%:jQ`O,5APOOQO,5?m,5?mOOQO-E=P-E=POOQ!0Lf7+'T7+'TO%:oQ`O7+)QO9uQ!0LrO7+)QO9kQ`O7+)QO@zQ`O7+)QO%:tQ`O7+)QOOQ[7+)Q7+)QOOQ[7+(p7+(pO%:yQ!0MvO7+(mO!&zQMhO7+(mO!E^Q`O7+(nOOQ[7+(n7+(nO!&zQMhO7+(nO%;TQ`O'#KbO%;`Q`O,5=lOOQO,5?i,5?iOOQO-E<{-E<{OOQ[7+(s7+(sO%<rQpO'#HZOOQ[1G3`1G3`O!&zQMhO1G3`O%[QlO1G3`O%<yQ`O1G3`O%=UQMhO1G3`O9uQ!0LrO1G3bO$%dQ`O1G3bO9`Q`O1G3bO!CUQpO1G3bO!C^QMhO1G3bO%=dQ`O'#JPO%=xQ`O,5@}O%>QQpO,5@}OOQ!0Lb1G3c1G3cOOQ[7+$V7+$VO@zQ`O7+$VO9uQ!0LrO7+$VO%>]Q`O7+$VO%[QlO1G6lO%[QlO1G6mO%>bQ!0LrO1G6lO%>lQlO1G3kO%>sQ`O1G3kO%>xQlO1G3kOOQ[7+)T7+)TO9uQ!0LrO7+)_O`QlO7+)aOOQ['#Kh'#KhOOQ['#JS'#JSO%?PQlO,5>`OOQ[,5>`,5>`O%[QlO'#HuO%?^Q`O'#HwOOQ[,5>f,5>fO9eQ`O,5>fOOQ[,5>h,5>hOOQ[7+)j7+)jOOQ[7+)p7+)pOOQ[7+)t7+)tOOQ[7+)v7+)vO%?cQpO1G5|O%?}Q?MtO1G0zO%@XQ`O1G0zOOQO1G/s1G/sO%@dQ?MtO1G/sO?YQ`O1G/sO!)[QlO'#DmOOQO,5?P,5?POOQO-E<c-E<cOOQO,5?V,5?VOOQO-E<i-E<iO!CUQpO1G/sOOQO-E<e-E<eOOQ!0Ln1G0]1G0]OOQ!0Lf7+%u7+%uO#(ZQ`O7+%uOOQ!0Lf7+&`7+&`O?YQ`O7+&`O!CUQpO7+&`OOQO7+%x7+%xO$AlQ!0MxO7+&XOOQO7+&X7+&XO%[QlO7+&XO%@nQ!0LrO7+&XO!ByQ!0LrO7+%xO!CUQpO7+%xO%@yQ!0LrO7+&XO%AXQ!0MxO7++rO%[QlO7++rO%AiQ`O7++qO%AiQ`O7++qOOQO1G4s1G4sO9eQ`O1G4sO%AqQ`O1G4sOOQS7+%}7+%}O#(ZQ`O<<LPO4UQ!fO<<LPO%BPQ`O<<LPOOQ[<<LP<<LPO!&zQMhO<<LPO%[QlO<<LPO%BXQ`O<<LPO%BdQ!0MzO,5?aO%DoQ!0MzO,5?cO%FzQ!0MzO1G2`O%I]Q!0MzO1G2sO%KhQ!0MzO1G2uO%MsQ!fO,5?QO%[QlO,5?QOOQO-E<d-E<dO%M}Q`O1G5}OOQ!0Lf<<JU<<JUO%NVQ?MtO1G0uO&!^Q?MtO1G1PO&!eQ?MtO1G1PO&$fQ?MtO1G1PO&$mQ?MtO1G1PO&&nQ?MtO1G1PO&(oQ?MtO1G1PO&(vQ?MtO1G1PO&(}Q?MtO1G1PO&+OQ?MtO1G1PO&+VQ?MtO1G1PO&+^Q!0MxO<<JfO&-UQ?MtO1G1PO&.RQ?MvO1G1PO&/UQ?MvO'#JlO&1[Q?MtO1G1cO&1iQ?MtO1G0UO&1sQMjO,5?TOOQO-E<g-E<gO!)[QlO'#FqOOQO'#KZ'#KZOOQO1G1u1G1uO&1}Q`O1G1tO&2SQ?MtO,5?[OOOW7+'h7+'hOOOO1G/Z1G/ZO&2^Q!dO1G4xOOQ!0Lh7+(Q7+(QP!&zQMhO,5?^O!,TQMhO7+(cO&2eQ`O,5?]O9eQ`O,5?]O$+YQ`O,5?]OOQO-E<o-E<oO&2sQ`O1G6bO&2sQ`O1G6bO&2{Q`O1G6bO&3WQMjO7+'zO&3hQ!dO,5?_O&3rQ`O,5?_O!&zQMhO,5?_OOQO-E<q-E<qO&3wQ!dO1G6cO&4RQ`O1G6cO&4ZQ`O1G2kO!&zQMhO1G2kOOQ!0Lb1G2i1G2iOOQ!0Lb1G2j1G2jO%4hQpO1G2iO!CUQpO1G2iOCwQ`O1G2iOOQ!0Lb1G2q1G2qO&4`QpO1G2iO&4nQ`O1G2kO$+YQ`O1G2jOCwQ`O1G2jO$$wQlO1G2kO&4vQ`O1G2jO&5jQMjO,5?aOOQ!0Lh-E<t-E<tO&6]QMjO,5?cOOQ!0Lh-E<v-E<vO!,TQMhO7++]O&6gQMjO7++]O&6qQMjO7++]OOQ!0Lh1G/c1G/cO&7OQ`O1G/cOOQ!0Lh7+'u7+'uO&7TQMjO7+'|O&7eQ!0MxO<<KXOOQ!0Lf<<KX<<KXO&8XQ`O1G0zO!&zQMhO'#IzO&8^Q`O,5@xO&:`Q!fO<<LPO!&zQMhO1G2nO&:gQ!0LrO1G2nOOQ[<<G{<<G{O!ByQ!0LrO<<G{O&:xQ!0MxO<<I{OOQ!0Lf<<I{<<I{OOQO,5?l,5?lO&;lQ`O,5?lO&;qQ`O,5?lOOQO-E=O-E=OO&<PQ`O1G6kO&<PQ`O1G6kO9kQ`O1G6kO@zQ`O<<LlOOQ[<<Ll<<LlO&<XQ`O<<LlO9uQ!0LrO<<LlO9kQ`O<<LlOOQ[<<LX<<LXO%:yQ!0MvO<<LXOOQ[<<LY<<LYO!E^Q`O<<LYO&<^QpO'#I|O&<iQ`O,5@|O!)[QlO,5@|OOQ[1G3W1G3WOOQO'#JO'#JOO9uQ!0LrO'#JOO&<qQpO,5=uOOQ[,5=u,5=uO&<xQpO'#EgO&=PQpO'#GeO&=UQ`O7+(zO&=ZQ`O7+(zOOQ[7+(z7+(zO!&zQMhO7+(zO%[QlO7+(zO&=cQ`O7+(zOOQ[7+(|7+(|O9uQ!0LrO7+(|O$%dQ`O7+(|O9`Q`O7+(|O!CUQpO7+(|O&=nQ`O,5?kOOQO-E<}-E<}OOQO'#H^'#H^O&=yQ`O1G6iO9uQ!0LrO<<GqOOQ[<<Gq<<GqO@zQ`O<<GqO&>RQ`O7+,WO&>WQ`O7+,XO%[QlO7+,WO%[QlO7+,XOOQ[7+)V7+)VO&>]Q`O7+)VO&>bQlO7+)VO&>iQ`O7+)VOOQ[<<Ly<<LyOOQ[<<L{<<L{OOQ[-E=Q-E=QOOQ[1G3z1G3zO&>nQ`O,5>aOOQ[,5>c,5>cO&>sQ`O1G4QO9eQ`O7+&fO!)[QlO7+&fOOQO7+%_7+%_O&>xQ?MtO1G6ZO?YQ`O7+%_OOQ!0Lf<<Ia<<IaOOQ!0Lf<<Iz<<IzO?YQ`O<<IzOOQO<<Is<<IsO$AlQ!0MxO<<IsO%[QlO<<IsOOQO<<Id<<IdO!ByQ!0LrO<<IdO&?SQ!0LrO<<IsO&?_Q!0MxO<= ^O&?oQ`O<= ]OOQO7+*_7+*_O9eQ`O7+*_OOQ[ANAkANAkO&?wQ!fOANAkO!&zQMhOANAkO#(ZQ`OANAkO4UQ!fOANAkO&@OQ`OANAkO%[QlOANAkO&@WQ!0MzO7+'zO&BiQ!0MzO,5?aO&DtQ!0MzO,5?cO&GPQ!0MzO7+'|O&IbQ!fO1G4lO&IlQ?MtO7+&aO&KpQ?MvO,5=XO&MwQ?MvO,5=ZO&NXQ?MvO,5=XO&NiQ?MvO,5=ZO&NyQ?MvO,59uO'#PQ?MvO,5<kO'%SQ?MvO,5<mO''hQ?MvO,5<{O')^Q?MtO7+'kO')kQ?MtO7+'mO')xQ`O,5<]OOQO7+'`7+'`OOQ!0Lh7+*d7+*dO')}QMjO<<K}OOQO1G4w1G4wO'*UQ`O1G4wO'*aQ`O1G4wO'*oQ`O7++|O'*oQ`O7++|O!&zQMhO1G4yO'*wQ!dO1G4yO'+RQ`O7++}O'+ZQ`O7+(VO'+fQ!dO7+(VOOQ!0Lb7+(T7+(TOOQ!0Lb7+(U7+(UO!CUQpO7+(TOCwQ`O7+(TO'+pQ`O7+(VO!&zQMhO7+(VO$+YQ`O7+(UO'+uQ`O7+(VOCwQ`O7+(UO'+}QMjO<<NwO!,TQMhO<<NwOOQ!0Lh7+$}7+$}O',XQ!dO,5?fOOQO-E<x-E<xO',cQ!0MvO7+(YO!&zQMhO7+(YOOQ[AN=gAN=gO9kQ`O1G5WOOQO1G5W1G5WO',sQ`O1G5WO',xQ`O7+,VO',xQ`O7+,VO9uQ!0LrOANBWO@zQ`OANBWOOQ[ANBWANBWO'-QQ`OANBWOOQ[ANAsANAsOOQ[ANAtANAtO'-VQ`O,5?hOOQO-E<z-E<zO'-bQ?MtO1G6hOOQO,5?j,5?jOOQO-E<|-E<|OOQ[1G3a1G3aO'-lQ`O,5=POOQ[<<Lf<<LfO!&zQMhO<<LfO&=UQ`O<<LfO'-qQ`O<<LfO%[QlO<<LfOOQ[<<Lh<<LhO9uQ!0LrO<<LhO$%dQ`O<<LhO9`Q`O<<LhO'-yQpO1G5VO'.UQ`O7+,TOOQ[AN=]AN=]O9uQ!0LrOAN=]OOQ[<= r<= rOOQ[<= s<= sO'.^Q`O<= rO'.cQ`O<= sOOQ[<<Lq<<LqO'.hQ`O<<LqO'.mQlO<<LqOOQ[1G3{1G3{O?YQ`O7+)lO'.tQ`O<<JQO'/PQ?MtO<<JQOOQO<<Hy<<HyOOQ!0LfAN?fAN?fOOQOAN?_AN?_O$AlQ!0MxOAN?_OOQOAN?OAN?OO%[QlOAN?_OOQO<<My<<MyOOQ[G27VG27VO!&zQMhOG27VO#(ZQ`OG27VO'/ZQ!fOG27VO4UQ!fOG27VO'/bQ`OG27VO'/jQ?MtO<<JfO'/wQ?MvO1G2`O'1mQ?MvO,5?aO'3pQ?MvO,5?cO'5sQ?MvO1G2sO'7vQ?MvO1G2uO'9yQ?MtO<<KXO':WQ?MtO<<I{OOQO1G1w1G1wO!,TQMhOANAiOOQO7+*c7+*cO':eQ`O7+*cO':pQ`O<= hO':xQ!dO7+*eOOQ!0Lb<<Kq<<KqO$+YQ`O<<KqOCwQ`O<<KqO';SQ`O<<KqO!&zQMhO<<KqOOQ!0Lb<<Ko<<KoO!CUQpO<<KoO';_Q!dO<<KqOOQ!0Lb<<Kp<<KpO';iQ`O<<KqO!&zQMhO<<KqO$+YQ`O<<KpO';nQMjOANDcO';xQ!0MvO<<KtOOQO7+*r7+*rO9kQ`O7+*rO'<YQ`O<= qOOQ[G27rG27rO9uQ!0LrOG27rO@zQ`OG27rO!)[QlO1G5SO'<bQ`O7+,SO'<jQ`O1G2kO&=UQ`OANBQOOQ[ANBQANBQO!&zQMhOANBQO'<oQ`OANBQOOQ[ANBSANBSO9uQ!0LrOANBSO$%dQ`OANBSOOQO'#H_'#H_OOQO7+*q7+*qOOQ[G22wG22wOOQ[ANE^ANE^OOQ[ANE_ANE_OOQ[ANB]ANB]O'<wQ`OANB]OOQ[<<MW<<MWO!)[QlOAN?lOOQOG24yG24yO$AlQ!0MxOG24yO#(ZQ`OLD,qOOQ[LD,qLD,qO!&zQMhOLD,qO'<|Q!fOLD,qO'=TQ?MvO7+'zO'>yQ?MvO,5?aO'@|Q?MvO,5?cO'CPQ?MvO7+'|O'DuQMjOG27TOOQO<<M}<<M}OOQ!0LbANA]ANA]O$+YQ`OANA]OCwQ`OANA]O'EVQ!dOANA]OOQ!0LbANAZANAZO'E^Q`OANA]O!&zQMhOANA]O'EiQ!dOANA]OOQ!0LbANA[ANA[OOQO<<N^<<N^OOQ[LD-^LD-^O9uQ!0LrOLD-^O'EsQ?MtO7+*nOOQO'#Gf'#GfOOQ[G27lG27lO&=UQ`OG27lO!&zQMhOG27lOOQ[G27nG27nO9uQ!0LrOG27nOOQ[G27wG27wO'E}Q?MtOG25WOOQOLD*eLD*eOOQ[!$(!]!$(!]O#(ZQ`O!$(!]O!&zQMhO!$(!]O'FXQ!0MzOG27TOOQ!0LbG26wG26wO$+YQ`OG26wO'HjQ`OG26wOCwQ`OG26wO'HuQ!dOG26wO!&zQMhOG26wOOQ[!$(!x!$(!xOOQ[LD-WLD-WO&=UQ`OLD-WOOQ[LD-YLD-YOOQ[!)9Ew!)9EwO#(ZQ`O!)9EwOOQ!0LbLD,cLD,cO$+YQ`OLD,cOCwQ`OLD,cO'H|Q`OLD,cO'IXQ!dOLD,cOOQ[!$(!r!$(!rOOQ[!.K;c!.K;cO'I`Q?MvOG27TOOQ!0Lb!$( }!$( }O$+YQ`O!$( }OCwQ`O!$( }O'KUQ`O!$( }OOQ!0Lb!)9Ei!)9EiO$+YQ`O!)9EiOCwQ`O!)9EiOOQ!0Lb!.K;T!.K;TO$+YQ`O!.K;TOOQ!0Lb!4/0o!4/0oO!)[QlO'#DzO1PQ`O'#EXO'KaQ!fO'#JrO'KhQ!L^O'#DvO'KoQlO'#EOO'KvQ!fO'#CiO'N^Q!fO'#CiO!)[QlO'#EQO'NnQlO,5;ZO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO'#IpO(!qQ`O,5<iO!)[QlO,5;eO(!yQMhO,5;eO($dQMhO,5;eO!)[QlO,5;wO!&zQMhO'#GmO(!yQMhO'#GmO!&zQMhO'#GoO(!yQMhO'#GoO1SQ`O'#DZO1SQ`O'#DZO!&zQMhO'#GPO(!yQMhO'#GPO!&zQMhO'#GRO(!yQMhO'#GRO!&zQMhO'#GaO(!yQMhO'#GaO!)[QlO,5:jO($kQpO'#D_O($uQpO'#JvO!)[QlO,5@oO'NnQlO1G0uO(%PQ?MtO'#CiO!)[QlO1G2PO!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO(%ZQ!dO'#CrO!&zQMhO,5<tO(!yQMhO,5<tO'NnQlO1G2RO!)[QlO7+&zO!&zQMhO1G2`O(!yQMhO1G2`O!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO!&zQMhO1G2bO(!yQMhO1G2bO'NnQlO7+'mO'NnQlO7+&aO!&zQMhOANAiO(!yQMhOANAiO(%nQ`O'#EoO(%sQ`O'#EoO(%{Q`O'#F]O(&QQ`O'#EyO(&VQ`O'#KTO(&bQ`O'#KRO(&mQ`O,5;ZO(&rQMjO,5<eO(&yQ`O'#GYO('OQ`O'#GYO('TQ`O,5<eO(']Q`O,5<gO('eQ`O,5;ZO('mQ?MtO1G1`O('tQ`O,5<tO('yQ`O,5<tO((OQ`O,5<vO((TQ`O,5<vO((YQ`O1G2RO((_Q`O1G0uO((dQMjO<<K}O((kQMjO<<K}O((rQMhO'#F|O9`Q`O'#F{OAuQ`O'#EnO!)[QlO,5;tO!3oQ`O'#GYO!3oQ`O'#GYO!3oQ`O'#G[O!3oQ`O'#G[O!,TQMhO7+(cO!,TQMhO7+(cO%.zQ!dO1G2wO%.zQ!dO1G2wO!&zQMhO,5=]O!&zQMhO,5=]",
        stateData: "()x~O'|OS'}OSTOS(ORQ~OPYOQYOSfOY!VOaqOdzOeyOl!POpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!uwO!xxO!|]O$W|O$niO%h}O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO&W!WO&^!XO&`!YO&b!ZO&d![O&g!]O&m!^O&s!_O&u!`O&w!aO&y!bO&{!cO(TSO(VTO(YUO(aVO(o[O~OWtO~P`OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa!wOs!nO!S!oO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!xO#W!pO#X!pO#[!zO#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O(O!{O~OP]XR]X[]Xa]Xj]Xr]X!Q]X!S]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X'z]X(a]X(r]X(y]X(z]X~O!g%RX~P(qO_!}O(V#PO(W!}O(X#PO~O_#QO(X#PO(Y#PO(Z#QO~Ox#SO!U#TO(b#TO(c#VO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T<ZO(VTO(YUO(aVO(o[O~O![#ZO!]#WO!Y(hP!Y(vP~P+}O!^#cO~P`OPYOQYOSfOd!jOe!iOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(VTO(YUO(aVO(o[O~Op#mO![#iO!|]O#i#lO#j#iO(T<[O!k(sP~P.iO!l#oO(T#nO~O!x#sO!|]O%h#tO~O#k#uO~O!g#vO#k#uO~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!]$_O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa(fX'z(fX'w(fX!k(fX!Y(fX!_(fX%i(fX!g(fX~P1qO#S$dO#`$eO$Q$eOP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX!_(gX%i(gX~Oa(gX'z(gX'w(gX!Y(gX!k(gXv(gX!g(gX~P4UO#`$eO~O$]$hO$_$gO$f$mO~OSfO!_$nO$i$oO$k$qO~Oh%VOj%dOk%dOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T$sO(VTO(YUO(a$uO(y$}O(z%POg(^P~Ol%[O~P7eO!l%eO~O!S%hO!_%iO(T%gO~O!g%mO~Oa%nO'z%nO~O!Q%rO~P%[O(U!lO~P%[O%n%vO~P%[Oh%VO!l%eO(T%gO(U!lO~Oe%}O!l%eO(T%gO~Oj$RO~O!_&PO(T%gO(U!lO(VTO(YUO`)WP~O!Q&SO!l&RO%j&VO&T&WO~P;SO!x#sO~O%s&YO!S)SX!_)SX(T)SX~O(T&ZO~Ol!PO!u&`O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO~Od&eOe&dO!x&bO%h&cO%{&aO~P<bOd&hOeyOl!PO!_&gO!u&`O!xxO!|]O%h}O%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO~Ob&kO#`&nO%j&iO(U!lO~P=gO!l&oO!u&sO~O!l#oO~O!_XO~Oa%nO'x&{O'z%nO~Oa%nO'x'OO'z%nO~Oa%nO'x'QO'z%nO~O'w]X!Y]Xv]X!k]X&[]X!_]X%i]X!g]X~P(qO!b'_O!c'WO!d'WO(U!lO(VTO(YUO~Os'UO!S'TO!['XO(e'SO!^(iP!^(xP~P@nOn'bO!_'`O(T%gO~Oe'gO!l%eO(T%gO~O!Q&SO!l&RO~Os!nO!S!oO!|<VO#T!pO#U!pO#W!pO#X!pO(U!lO(VTO(YUO(e!mO(o!sO~O!b'mO!c'lO!d'lO#V!pO#['nO#]'nO~PBYOa%nOh%VO!g#vO!l%eO'z%nO(r'pO~O!p'tO#`'rO~PChOs!nO!S!oO(VTO(YUO(e!mO(o!sO~O!_XOs(mX!S(mX!b(mX!c(mX!d(mX!|(mX#T(mX#U(mX#V(mX#W(mX#X(mX#[(mX#](mX(U(mX(V(mX(Y(mX(e(mX(o(mX~O!c'lO!d'lO(U!lO~PDWO(P'xO(Q'xO(R'zO~O_!}O(V'|O(W!}O(X'|O~O_#QO(X'|O(Y'|O(Z#QO~Ov(OO~P%[Ox#SO!U#TO(b#TO(c(RO~O![(TO!Y'WX!Y'^X!]'WX!]'^X~P+}O!](VO!Y(hX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!](VO!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~O!Y(hX~PHRO!Y([O~O!Y(uX!](uX!g(uX!k(uX(r(uX~O#`(uX#k#dX!^(uX~PJUO#`(]O!Y(wX!](wX~O!](^O!Y(vX~O!Y(aO~O#`$eO~PJUO!^(bO~P`OR#zO!Q#yO!S#{O!l#xO(aVOP!na[!naj!nar!na!]!na!p!na#R!na#n!na#o!na#p!na#q!na#r!na#s!na#t!na#u!na#v!na#x!na#z!na#{!na(r!na(y!na(z!na~Oa!na'z!na'w!na!Y!na!k!nav!na!_!na%i!na!g!na~PKlO!k(cO~O!g#vO#`(dO(r'pO!](tXa(tX'z(tX~O!k(tX~PNXO!S%hO!_%iO!|]O#i(iO#j(hO(T%gO~O!](jO!k(sX~O!k(lO~O!S%hO!_%iO#j(hO(T%gO~OP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~O!g#vO!k(gX~P! uOR(nO!Q(mO!l#xO#S$dO!|!{a!S!{a~O!x!{a%h!{a!_!{a#i!{a#j!{a(T!{a~P!#vO!x(rO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~O#k(xO~O![(zO!k(kP~P%[O(e(|O(o[O~O!S)OO!l#xO(e(|O(o[O~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]$_Oa$qa'z$qa'w$qa!k$qa!Y$qa!_$qa%i$qa!g$qa~Ol)dO~P!&zOh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Og(pP~P!,TO!Q)iO!g)hO!_$^X$Z$^X$]$^X$_$^X$f$^X~O!g)hO!_({X$Z({X$]({X$_({X$f({X~O!Q)iO~P!.^O!Q)iO!_({X$Z({X$]({X$_({X$f({X~O!_)kO$Z)oO$])jO$_)jO$f)pO~O![)sO~P!)[O$]$hO$_$gO$f)wO~On$zX!Q$zX#S$zX'y$zX(y$zX(z$zX~OgmXg$zXnmX!]mX#`mX~P!0SOx)yO(b)zO(c)|O~On*VO!Q*OO'y*PO(y$}O(z%PO~Og)}O~P!1WOg*WO~Oh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S*YO!_*ZO!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op*`O![*^O(T*XO!k)OP~P!1uO#k*aO~O!l*bO~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T*dO(VTO(YUO(a$uO(y$}O(z%PO~O![*gO!Y)PP~P!3tOr*sOs!nO!S*iO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO(e!mO~O!^*pO~P!5iO#S$dOn(`X!Q(`X'y(`X(y(`X(z(`X!](`X#`(`X~Og(`X$O(`X~P!6kOn*xO#`*wOg(_X!](_X~O!]*yOg(^X~Oj%dOk%dOl%dO(T&ZOg(^P~Os*|O~Og)}O(T&ZO~O!l+SO~O(T(vO~Op+WO!S%hO![#iO!_%iO!|]O#i#lO#j#iO(T%gO!k(sP~O!g#vO#k+XO~O!S%hO![+ZO!](^O!_%iO(T%gO!Y(vP~Os'[O!S+]O![+[O(VTO(YUO(e(|O~O!^(xP~P!9|O!]+^Oa)TX'z)TX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa!ja!]!ja'z!ja'w!ja!Y!ja!k!jav!ja!_!ja%i!ja!g!ja~P!:tOR#zO!Q#yO!S#{O!l#xO(aVOP!ra[!raj!rar!ra!]!ra!p!ra#R!ra#n!ra#o!ra#p!ra#q!ra#r!ra#s!ra#t!ra#u!ra#v!ra#x!ra#z!ra#{!ra(r!ra(y!ra(z!ra~Oa!ra'z!ra'w!ra!Y!ra!k!rav!ra!_!ra%i!ra!g!ra~P!=[OR#zO!Q#yO!S#{O!l#xO(aVOP!ta[!taj!tar!ta!]!ta!p!ta#R!ta#n!ta#o!ta#p!ta#q!ta#r!ta#s!ta#t!ta#u!ta#v!ta#x!ta#z!ta#{!ta(r!ta(y!ta(z!ta~Oa!ta'z!ta'w!ta!Y!ta!k!tav!ta!_!ta%i!ta!g!ta~P!?rOh%VOn+gO!_'`O%i+fO~O!g+iOa(]X!_(]X'z(]X!](]X~Oa%nO!_XO'z%nO~Oh%VO!l%eO~Oh%VO!l%eO(T%gO~O!g#vO#k(xO~Ob+tO%j+uO(T+qO(VTO(YUO!^)XP~O!]+vO`)WX~O[+zO~O`+{O~O!_&PO(T%gO(U!lO`)WP~O%j,OO~P;SOh%VO#`,SO~Oh%VOn,VO!_$|O~O!_,XO~O!Q,ZO!_XO~O%n%vO~O!x,`O~Oe,eO~Ob,fO(T#nO(VTO(YUO!^)VP~Oe%}O~O%j!QO(T&ZO~P=gO[,kO`,jO~OPYOQYOSfOdzOeyOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!iuO!lZO!oYO!pYO!qYO!svO!xxO!|]O$niO%h}O(VTO(YUO(aVO(o[O~O!_!eO!u!gO$W!kO(T!dO~P!FyO`,jOa%nO'z%nO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa,pOl!OO!uwO%l!OO%m!OO%n!OO~P!IcO!l&oO~O&^,vO~O!_,xO~O&o,zO&q,{OP&laQ&laS&laY&laa&lad&lae&lal&lap&lar&las&lat&laz&la|&la!O&la!S&la!W&la!X&la!_&la!i&la!l&la!o&la!p&la!q&la!s&la!u&la!x&la!|&la$W&la$n&la%h&la%j&la%l&la%m&la%n&la%q&la%s&la%v&la%w&la%y&la&W&la&^&la&`&la&b&la&d&la&g&la&m&la&s&la&u&la&w&la&y&la&{&la'w&la(T&la(V&la(Y&la(a&la(o&la!^&la&e&lab&la&j&la~O(T-QO~Oh!eX!]!RX!^!RX!g!RX!g!eX!l!eX#`!RX~O!]!eX!^!eX~P#!iO!g-VO#`-UOh(jX!]#hX!^#hX!g(jX!l(jX~O!](jX!^(jX~P##[Oh%VO!g-XO!l%eO!]!aX!^!aX~Os!nO!S!oO(VTO(YUO(e!mO~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(VTO(YUO(aVO(o[O~O(T=QO~P#$qO!]-]O!^(iX~O!^-_O~O!g-VO#`-UO!]#hX!^#hX~O!]-`O!^(xX~O!^-bO~O!c-cO!d-cO(U!lO~P#$`O!^-fO~P'_On-iO!_'`O~O!Y-nO~Os!{a!b!{a!c!{a!d!{a#T!{a#U!{a#V!{a#W!{a#X!{a#[!{a#]!{a(U!{a(V!{a(Y!{a(e!{a(o!{a~P!#vO!p-sO#`-qO~PChO!c-uO!d-uO(U!lO~PDWOa%nO#`-qO'z%nO~Oa%nO!g#vO#`-qO'z%nO~Oa%nO!g#vO!p-sO#`-qO'z%nO(r'pO~O(P'xO(Q'xO(R-zO~Ov-{O~O!Y'Wa!]'Wa~P!:tO![.PO!Y'WX!]'WX~P%[O!](VO!Y(ha~O!Y(ha~PHRO!](^O!Y(va~O!S%hO![.TO!_%iO(T%gO!Y'^X!]'^X~O#`.VO!](ta!k(taa(ta'z(ta~O!g#vO~P#,wO!](jO!k(sa~O!S%hO!_%iO#j.ZO(T%gO~Op.`O!S%hO![.]O!_%iO!|]O#i._O#j.]O(T%gO!]'aX!k'aX~OR.dO!l#xO~Oh%VOn.gO!_'`O%i.fO~Oa#ci!]#ci'z#ci'w#ci!Y#ci!k#civ#ci!_#ci%i#ci!g#ci~P!:tOn>]O!Q*OO'y*PO(y$}O(z%PO~O#k#_aa#_a#`#_a'z#_a!]#_a!k#_a!_#_a!Y#_a~P#/sO#k(`XP(`XR(`X[(`Xa(`Xj(`Xr(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X'z(`X(a(`X(r(`X!k(`X!Y(`X'w(`Xv(`X!_(`X%i(`X!g(`X~P!6kO!].tO!k(kX~P!:tO!k.wO~O!Y.yO~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mia#mij#mir#mi!]#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#n#mi~P#3cO#n$OO~P#3cOP$[OR#zOr$aO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO[#mia#mij#mi!]#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#r#mi~P#6QO#r$QO~P#6QOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO(aVOa#mi!]#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#v#mi~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO(aVO(z#}Oa#mi!]#mi#z#mi#{#mi'z#mi(r#mi(y#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#x$UO~P#;VO#x#mi~P#;VO#v$SO~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO(aVO(y#|O(z#}Oa#mi!]#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#z#mi~P#={O#z$WO~P#={OP]XR]X[]Xj]Xr]X!Q]X!S]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X!]]X!^]X~O$O]X~P#@jOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO#z<gO#{<hO(aVO(r$YO(y#|O(z#}O~O$O.{O~P#BwO#S$dO#`<nO$Q<nO$O(gX!^(gX~P! uOa'da!]'da'z'da'w'da!k'da!Y'dav'da!_'da%i'da!g'da~P!:tO[#mia#mij#mir#mi!]#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO(y#mi(z#mi~P#EyOn>]O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P#EyO!]/POg(pX~P!1WOg/RO~Oa$Pi!]$Pi'z$Pi'w$Pi!Y$Pi!k$Piv$Pi!_$Pi%i$Pi!g$Pi~P!:tO$]/SO$_/SO~O$]/TO$_/TO~O!g)hO#`/UO!_$cX$Z$cX$]$cX$_$cX$f$cX~O![/VO~O!_)kO$Z/XO$])jO$_)jO$f/YO~O!]<iO!^(fX~P#BwO!^/ZO~O!g)hO$f({X~O$f/]O~Ov/^O~P!&zOx)yO(b)zO(c/aO~O!S/dO~O(y$}On%aa!Q%aa'y%aa(z%aa!]%aa#`%aa~Og%aa$O%aa~P#L{O(z%POn%ca!Q%ca'y%ca(y%ca!]%ca#`%ca~Og%ca$O%ca~P#MnO!]fX!gfX!kfX!k$zX(rfX~P!0SOp%WO![/mO!](^O(T/lO!Y(vP!Y)PP~P!1uOr*sO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO~Os<}O!S/nO![+[O!^*pO(e<|O!^(xP~P$ [O!k/oO~P#/sO!]/pO!g#vO(r'pO!k)OX~O!k/uO~OnoX!QoX'yoX(yoX(zoX~O!g#vO!koX~P$#OOp/wO!S%hO![*^O!_%iO(T%gO!k)OP~O#k/xO~O!Y$zX!]$zX!g%RX~P!0SO!]/yO!Y)PX~P#/sO!g/{O~O!Y/}O~OpkO(T0OO~P.iOh%VOr0TO!g#vO!l%eO(r'pO~O!g+iO~Oa%nO!]0XO'z%nO~O!^0ZO~P!5iO!c0[O!d0[O(U!lO~P#$`Os!nO!S0]O(VTO(YUO(e!mO~O#[0_O~Og%aa!]%aa#`%aa$O%aa~P!1WOg%ca!]%ca#`%ca$O%ca~P!1WOj%dOk%dOl%dO(T&ZOg'mX!]'mX~O!]*yOg(^a~Og0hO~On0jO#`0iOg(_a!](_a~OR0kO!Q0kO!S0lO#S$dOn}a'y}a(y}a(z}a!]}a#`}a~Og}a$O}a~P$(cO!Q*OO'y*POn$sa(y$sa(z$sa!]$sa#`$sa~Og$sa$O$sa~P$)_O!Q*OO'y*POn$ua(y$ua(z$ua!]$ua#`$ua~Og$ua$O$ua~P$*QO#k0oO~Og%Ta!]%Ta#`%Ta$O%Ta~P!1WO!g#vO~O#k0rO~O!]+^Oa)Ta'z)Ta~OR#zO!Q#yO!S#{O!l#xO(aVOP!ri[!rij!rir!ri!]!ri!p!ri#R!ri#n!ri#o!ri#p!ri#q!ri#r!ri#s!ri#t!ri#u!ri#v!ri#x!ri#z!ri#{!ri(r!ri(y!ri(z!ri~Oa!ri'z!ri'w!ri!Y!ri!k!riv!ri!_!ri%i!ri!g!ri~P$+oOh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op0{O%]0|O(T0zO~P$.VO!g+iOa(]a!_(]a'z(]a!](]a~O#k1SO~O[]X!]fX!^fX~O!]1TO!^)XX~O!^1VO~O[1WO~Ob1YO(T+qO(VTO(YUO~O!_&PO(T%gO`'uX!]'uX~O!]+vO`)Wa~O!k1]O~P!:tO[1`O~O`1aO~O#`1fO~On1iO!_$|O~O(e(|O!^)UP~Oh%VOn1rO!_1oO%i1qO~O[1|O!]1zO!^)VX~O!^1}O~O`2POa%nO'z%nO~O(T#nO(VTO(YUO~O#S$dO#`$eO$Q$eOP(gXR(gX[(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~Oj2SO&[2TOa(gX~P$3pOj2SO#`$eO&[2TO~Oa2VO~P%[Oa2XO~O&e2[OP&ciQ&ciS&ciY&cia&cid&cie&cil&cip&cir&cis&cit&ciz&ci|&ci!O&ci!S&ci!W&ci!X&ci!_&ci!i&ci!l&ci!o&ci!p&ci!q&ci!s&ci!u&ci!x&ci!|&ci$W&ci$n&ci%h&ci%j&ci%l&ci%m&ci%n&ci%q&ci%s&ci%v&ci%w&ci%y&ci&W&ci&^&ci&`&ci&b&ci&d&ci&g&ci&m&ci&s&ci&u&ci&w&ci&y&ci&{&ci'w&ci(T&ci(V&ci(Y&ci(a&ci(o&ci!^&cib&ci&j&ci~Ob2bO!^2`O&j2aO~P`O!_XO!l2dO~O&q,{OP&liQ&liS&liY&lia&lid&lie&lil&lip&lir&lis&lit&liz&li|&li!O&li!S&li!W&li!X&li!_&li!i&li!l&li!o&li!p&li!q&li!s&li!u&li!x&li!|&li$W&li$n&li%h&li%j&li%l&li%m&li%n&li%q&li%s&li%v&li%w&li%y&li&W&li&^&li&`&li&b&li&d&li&g&li&m&li&s&li&u&li&w&li&y&li&{&li'w&li(T&li(V&li(Y&li(a&li(o&li!^&li&e&lib&li&j&li~O!Y2jO~O!]!aa!^!aa~P#BwOs!nO!S!oO![2pO(e!mO!]'XX!^'XX~P@nO!]-]O!^(ia~O!]'_X!^'_X~P!9|O!]-`O!^(xa~O!^2wO~P'_Oa%nO#`3QO'z%nO~Oa%nO!g#vO#`3QO'z%nO~Oa%nO!g#vO!p3UO#`3QO'z%nO(r'pO~Oa%nO'z%nO~P!:tO!]$_Ov$qa~O!Y'Wi!]'Wi~P!:tO!](VO!Y(hi~O!](^O!Y(vi~O!Y(wi!](wi~P!:tO!](ti!k(tia(ti'z(ti~P!:tO#`3WO!](ti!k(tia(ti'z(ti~O!](jO!k(si~O!S%hO!_%iO!|]O#i3]O#j3[O(T%gO~O!S%hO!_%iO#j3[O(T%gO~On3dO!_'`O%i3cO~Oh%VOn3dO!_'`O%i3cO~O#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aav%aa!_%aa%i%aa!g%aa~P#L{O#k%caP%caR%ca[%caa%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%cav%ca!_%ca%i%ca!g%ca~P#MnO#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!]%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aa#`%aav%aa!_%aa%i%aa!g%aa~P#/sO#k%caP%caR%ca[%caa%caj%car%ca!S%ca!]%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%ca#`%cav%ca!_%ca%i%ca!g%ca~P#/sO#k}aP}a[}aa}aj}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a'z}a(a}a(r}a!k}a!Y}a'w}av}a!_}a%i}a!g}a~P$(cO#k$saP$saR$sa[$saa$saj$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa'z$sa(a$sa(r$sa!k$sa!Y$sa'w$sav$sa!_$sa%i$sa!g$sa~P$)_O#k$uaP$uaR$ua[$uaa$uaj$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua'z$ua(a$ua(r$ua!k$ua!Y$ua'w$uav$ua!_$ua%i$ua!g$ua~P$*QO#k%TaP%TaR%Ta[%Taa%Taj%Tar%Ta!S%Ta!]%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta'z%Ta(a%Ta(r%Ta!k%Ta!Y%Ta'w%Ta#`%Tav%Ta!_%Ta%i%Ta!g%Ta~P#/sOa#cq!]#cq'z#cq'w#cq!Y#cq!k#cqv#cq!_#cq%i#cq!g#cq~P!:tO![3lO!]'YX!k'YX~P%[O!].tO!k(ka~O!].tO!k(ka~P!:tO!Y3oO~O$O!na!^!na~PKlO$O!ja!]!ja!^!ja~P#BwO$O!ra!^!ra~P!=[O$O!ta!^!ta~P!?rOg']X!]']X~P!,TO!]/POg(pa~OSfO!_4TO$d4UO~O!^4YO~Ov4ZO~P#/sOa$mq!]$mq'z$mq'w$mq!Y$mq!k$mqv$mq!_$mq%i$mq!g$mq~P!:tO!Y4]O~P!&zO!S4^O~O!Q*OO'y*PO(z%POn'ia(y'ia!]'ia#`'ia~Og'ia$O'ia~P%-fO!Q*OO'y*POn'ka(y'ka(z'ka!]'ka#`'ka~Og'ka$O'ka~P%.XO(r$YO~P#/sO!YfX!Y$zX!]fX!]$zX!g%RX#`fX~P!0SOp%WO(T=WO~P!1uOp4bO!S%hO![4aO!_%iO(T%gO!]'eX!k'eX~O!]/pO!k)Oa~O!]/pO!g#vO!k)Oa~O!]/pO!g#vO(r'pO!k)Oa~Og$|i!]$|i#`$|i$O$|i~P!1WO![4jO!Y'gX!]'gX~P!3tO!]/yO!Y)Pa~O!]/yO!Y)Pa~P#/sOP]XR]X[]Xj]Xr]X!Q]X!S]X!Y]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~Oj%YX!g%YX~P%2OOj4oO!g#vO~Oh%VO!g#vO!l%eO~Oh%VOr4tO!l%eO(r'pO~Or4yO!g#vO(r'pO~Os!nO!S4zO(VTO(YUO(e!mO~O(y$}On%ai!Q%ai'y%ai(z%ai!]%ai#`%ai~Og%ai$O%ai~P%5oO(z%POn%ci!Q%ci'y%ci(y%ci!]%ci#`%ci~Og%ci$O%ci~P%6bOg(_i!](_i~P!1WO#`5QOg(_i!](_i~P!1WO!k5VO~Oa$oq!]$oq'z$oq'w$oq!Y$oq!k$oqv$oq!_$oq%i$oq!g$oq~P!:tO!Y5ZO~O!]5[O!_)QX~P#/sOa$zX!_$zX%^]X'z$zX!]$zX~P!0SO%^5_OaoX!_oX'zoX!]oX~P$#OOp5`O(T#nO~O%^5_O~Ob5fO%j5gO(T+qO(VTO(YUO!]'tX!^'tX~O!]1TO!^)Xa~O[5kO~O`5lO~O[5pO~Oa%nO'z%nO~P#/sO!]5uO#`5wO!^)UX~O!^5xO~Or6OOs!nO!S*iO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!pO#W!pO#X!pO#[5}O#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O!^5|O~P%;eOn6TO!_1oO%i6SO~Oh%VOn6TO!_1oO%i6SO~Ob6[O(T#nO(VTO(YUO!]'sX!^'sX~O!]1zO!^)Va~O(VTO(YUO(e6^O~O`6bO~Oj6eO&[6fO~PNXO!k6gO~P%[Oa6iO~Oa6iO~P%[Ob2bO!^6nO&j2aO~P`O!g6pO~O!g6rOh(ji!](ji!^(ji!g(ji!l(jir(ji(r(ji~O!]#hi!^#hi~P#BwO#`6sO!]#hi!^#hi~O!]!ai!^!ai~P#BwOa%nO#`6|O'z%nO~Oa%nO!g#vO#`6|O'z%nO~O!](tq!k(tqa(tq'z(tq~P!:tO!](jO!k(sq~O!S%hO!_%iO#j7TO(T%gO~O!_'`O%i7WO~On7[O!_'`O%i7WO~O#k'iaP'iaR'ia['iaa'iaj'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia'z'ia(a'ia(r'ia!k'ia!Y'ia'w'iav'ia!_'ia%i'ia!g'ia~P%-fO#k'kaP'kaR'ka['kaa'kaj'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka'z'ka(a'ka(r'ka!k'ka!Y'ka'w'kav'ka!_'ka%i'ka!g'ka~P%.XO#k$|iP$|iR$|i[$|ia$|ij$|ir$|i!S$|i!]$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i'z$|i(a$|i(r$|i!k$|i!Y$|i'w$|i#`$|iv$|i!_$|i%i$|i!g$|i~P#/sO#k%aiP%aiR%ai[%aia%aij%air%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai'z%ai(a%ai(r%ai!k%ai!Y%ai'w%aiv%ai!_%ai%i%ai!g%ai~P%5oO#k%ciP%ciR%ci[%cia%cij%cir%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci'z%ci(a%ci(r%ci!k%ci!Y%ci'w%civ%ci!_%ci%i%ci!g%ci~P%6bO!]'Ya!k'Ya~P!:tO!].tO!k(ki~O$O#ci!]#ci!^#ci~P#BwOP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mij#mir#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#n#mi~P%NdO#n<_O~P%NdOP$[OR#zOr<kO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO[#mij#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#r#mi~P&!lO#r<aO~P&!lOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO(aVO#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#v#mi~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO(aVO(z#}O#z#mi#{#mi$O#mi(r#mi(y#mi!]#mi!^#mi~O#x<eO~P&&uO#x#mi~P&&uO#v<cO~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO(aVO(y#|O(z#}O#{#mi$O#mi(r#mi!]#mi!^#mi~O#z#mi~P&)UO#z<gO~P&)UOa#|y!]#|y'z#|y'w#|y!Y#|y!k#|yv#|y!_#|y%i#|y!g#|y~P!:tO[#mij#mir#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi!]#mi!^#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO(y#mi(z#mi~P&,QOn>^O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P&,QO#S$dOP(`XR(`X[(`Xj(`Xn(`Xr(`X!Q(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X$O(`X'y(`X(a(`X(r(`X(y(`X(z(`X!](`X!^(`X~O$O$Pi!]$Pi!^$Pi~P#BwO$O!ri!^!ri~P$+oOg']a!]']a~P!1WO!^7nO~O!]'da!^'da~P#BwO!Y7oO~P#/sO!g#vO(r'pO!]'ea!k'ea~O!]/pO!k)Oi~O!]/pO!g#vO!k)Oi~Og$|q!]$|q#`$|q$O$|q~P!1WO!Y'ga!]'ga~P#/sO!g7vO~O!]/yO!Y)Pi~P#/sO!]/yO!Y)Pi~O!Y7yO~Oh%VOr8OO!l%eO(r'pO~Oj8QO!g#vO~Or8TO!g#vO(r'pO~O!Q*OO'y*PO(z%POn'ja(y'ja!]'ja#`'ja~Og'ja$O'ja~P&5RO!Q*OO'y*POn'la(y'la(z'la!]'la#`'la~Og'la$O'la~P&5tOg(_q!](_q~P!1WO#`8VOg(_q!](_q~P!1WO!Y8WO~Og%Oq!]%Oq#`%Oq$O%Oq~P!1WOa$oy!]$oy'z$oy'w$oy!Y$oy!k$oyv$oy!_$oy%i$oy!g$oy~P!:tO!g6rO~O!]5[O!_)Qa~O!_'`OP$TaR$Ta[$Taj$Tar$Ta!Q$Ta!S$Ta!]$Ta!l$Ta!p$Ta#R$Ta#n$Ta#o$Ta#p$Ta#q$Ta#r$Ta#s$Ta#t$Ta#u$Ta#v$Ta#x$Ta#z$Ta#{$Ta(a$Ta(r$Ta(y$Ta(z$Ta~O%i7WO~P&8fO%^8[Oa%[i!_%[i'z%[i!]%[i~Oa#cy!]#cy'z#cy'w#cy!Y#cy!k#cyv#cy!_#cy%i#cy!g#cy~P!:tO[8^O~Ob8`O(T+qO(VTO(YUO~O!]1TO!^)Xi~O`8dO~O(e(|O!]'pX!^'pX~O!]5uO!^)Ua~O!^8nO~P%;eO(o!sO~P$&YO#[8oO~O!_1oO~O!_1oO%i8qO~On8tO!_1oO%i8qO~O[8yO!]'sa!^'sa~O!]1zO!^)Vi~O!k8}O~O!k9OO~O!k9RO~O!k9RO~P%[Oa9TO~O!g9UO~O!k9VO~O!](wi!^(wi~P#BwOa%nO#`9_O'z%nO~O!](ty!k(tya(ty'z(ty~P!:tO!](jO!k(sy~O%i9bO~P&8fO!_'`O%i9bO~O#k$|qP$|qR$|q[$|qa$|qj$|qr$|q!S$|q!]$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q'z$|q(a$|q(r$|q!k$|q!Y$|q'w$|q#`$|qv$|q!_$|q%i$|q!g$|q~P#/sO#k'jaP'jaR'ja['jaa'jaj'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja'z'ja(a'ja(r'ja!k'ja!Y'ja'w'jav'ja!_'ja%i'ja!g'ja~P&5RO#k'laP'laR'la['laa'laj'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la'z'la(a'la(r'la!k'la!Y'la'w'lav'la!_'la%i'la!g'la~P&5tO#k%OqP%OqR%Oq[%Oqa%Oqj%Oqr%Oq!S%Oq!]%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq'z%Oq(a%Oq(r%Oq!k%Oq!Y%Oq'w%Oq#`%Oqv%Oq!_%Oq%i%Oq!g%Oq~P#/sO!]'Yi!k'Yi~P!:tO$O#cq!]#cq!^#cq~P#BwO(y$}OP%aaR%aa[%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa$O%aa(a%aa(r%aa!]%aa!^%aa~On%aa!Q%aa'y%aa(z%aa~P&IyO(z%POP%caR%ca[%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca$O%ca(a%ca(r%ca!]%ca!^%ca~On%ca!Q%ca'y%ca(y%ca~P&LQOn>^O!Q*OO'y*PO(z%PO~P&IyOn>^O!Q*OO'y*PO(y$}O~P&LQOR0kO!Q0kO!S0lO#S$dOP}a[}aj}an}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a$O}a'y}a(a}a(r}a(y}a(z}a!]}a!^}a~O!Q*OO'y*POP$saR$sa[$saj$san$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa$O$sa(a$sa(r$sa(y$sa(z$sa!]$sa!^$sa~O!Q*OO'y*POP$uaR$ua[$uaj$uan$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua$O$ua(a$ua(r$ua(y$ua(z$ua!]$ua!^$ua~On>^O!Q*OO'y*PO(y$}O(z%PO~OP%TaR%Ta[%Taj%Tar%Ta!S%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta$O%Ta(a%Ta(r%Ta!]%Ta!^%Ta~P''VO$O$mq!]$mq!^$mq~P#BwO$O$oq!]$oq!^$oq~P#BwO!^9oO~O$O9pO~P!1WO!g#vO!]'ei!k'ei~O!g#vO(r'pO!]'ei!k'ei~O!]/pO!k)Oq~O!Y'gi!]'gi~P#/sO!]/yO!Y)Pq~Or9wO!g#vO(r'pO~O[9yO!Y9xO~P#/sO!Y9xO~Oj:PO!g#vO~Og(_y!](_y~P!1WO!]'na!_'na~P#/sOa%[q!_%[q'z%[q!]%[q~P#/sO[:UO~O!]1TO!^)Xq~O`:YO~O#`:ZO!]'pa!^'pa~O!]5uO!^)Ui~P#BwO!S:]O~O!_1oO%i:`O~O(VTO(YUO(e:eO~O!]1zO!^)Vq~O!k:hO~O!k:iO~O!k:jO~O!k:jO~P%[O#`:mO!]#hy!^#hy~O!]#hy!^#hy~P#BwO%i:rO~P&8fO!_'`O%i:rO~O$O#|y!]#|y!^#|y~P#BwOP$|iR$|i[$|ij$|ir$|i!S$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i$O$|i(a$|i(r$|i!]$|i!^$|i~P''VO!Q*OO'y*PO(z%POP'iaR'ia['iaj'ian'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia$O'ia(a'ia(r'ia(y'ia!]'ia!^'ia~O!Q*OO'y*POP'kaR'ka['kaj'kan'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka$O'ka(a'ka(r'ka(y'ka(z'ka!]'ka!^'ka~O(y$}OP%aiR%ai[%aij%ain%air%ai!Q%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai$O%ai'y%ai(a%ai(r%ai(z%ai!]%ai!^%ai~O(z%POP%ciR%ci[%cij%cin%cir%ci!Q%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci$O%ci'y%ci(a%ci(r%ci(y%ci!]%ci!^%ci~O$O$oy!]$oy!^$oy~P#BwO$O#cy!]#cy!^#cy~P#BwO!g#vO!]'eq!k'eq~O!]/pO!k)Oy~O!Y'gq!]'gq~P#/sOr:|O!g#vO(r'pO~O[;QO!Y;PO~P#/sO!Y;PO~Og(_!R!](_!R~P!1WOa%[y!_%[y'z%[y!]%[y~P#/sO!]1TO!^)Xy~O!]5uO!^)Uq~O(T;XO~O!_1oO%i;[O~O!k;_O~O%i;dO~P&8fOP$|qR$|q[$|qj$|qr$|q!S$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q$O$|q(a$|q(r$|q!]$|q!^$|q~P''VO!Q*OO'y*PO(z%POP'jaR'ja['jaj'jan'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja$O'ja(a'ja(r'ja(y'ja!]'ja!^'ja~O!Q*OO'y*POP'laR'la['laj'lan'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la$O'la(a'la(r'la(y'la(z'la!]'la!^'la~OP%OqR%Oq[%Oqj%Oqr%Oq!S%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq$O%Oq(a%Oq(r%Oq!]%Oq!^%Oq~P''VOg%e!Z!]%e!Z#`%e!Z$O%e!Z~P!1WO!Y;hO~P#/sOr;iO!g#vO(r'pO~O[;kO!Y;hO~P#/sO!]'pq!^'pq~P#BwO!]#h!Z!^#h!Z~P#BwO#k%e!ZP%e!ZR%e!Z[%e!Za%e!Zj%e!Zr%e!Z!S%e!Z!]%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z'z%e!Z(a%e!Z(r%e!Z!k%e!Z!Y%e!Z'w%e!Z#`%e!Zv%e!Z!_%e!Z%i%e!Z!g%e!Z~P#/sOr;tO!g#vO(r'pO~O!Y;uO~P#/sOr;|O!g#vO(r'pO~O!Y;}O~P#/sOP%e!ZR%e!Z[%e!Zj%e!Zr%e!Z!S%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z$O%e!Z(a%e!Z(r%e!Z!]%e!Z!^%e!Z~P''VOr<QO!g#vO(r'pO~Ov(fX~P1qO!Q%rO~P!)[O(U!lO~P!)[O!YfX!]fX#`fX~P%2OOP]XR]X[]Xj]Xr]X!Q]X!S]X!]]X!]fX!l]X!p]X#R]X#S]X#`]X#`fX#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~O!gfX!k]X!kfX(rfX~P'LTOP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_XO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]<iO!^$qa~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<tO!S${O!_$|O!i>WO!l$xO#j<zO$W%`O$t<vO$v<xO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Ol)dO~P(!yOr!eX(r!eX~P#!iOr(jX(r(jX~P##[O!^]X!^fX~P'LTO!YfX!Y$zX!]fX!]$zX#`fX~P!0SO#k<^O~O!g#vO#k<^O~O#`<nO~Oj<bO~O#`=OO!](wX!^(wX~O#`<nO!](uX!^(uX~O#k=PO~Og=RO~P!1WO#k=XO~O#k=YO~Og=RO(T&ZO~O!g#vO#k=ZO~O!g#vO#k=PO~O$O=[O~P#BwO#k=]O~O#k=^O~O#k=cO~O#k=dO~O#k=eO~O#k=fO~O$O=gO~P!1WO$O=hO~P!1WOl=sO~P7eOk#S#T#U#W#X#[#i#j#u$n$t$v$y%]%^%h%i%j%q%s%v%w%y%{~(OT#o!X'|(U#ps#n#qr!Q'}$]'}(T$_(e~",
        goto: "$9Y)]PPPPPP)^PP)aP)rP+W/]PPPP6mPP7TPP=QPPP@tPA^PA^PPPA^PCfPA^PA^PA^PCjPCoPD^PIWPPPI[PPPPI[L_PPPLeMVPI[PI[PP! eI[PPPI[PI[P!#lI[P!'S!(X!(bP!)U!)Y!)U!,gPPPPPPP!-W!(XPP!-h!/YP!2iI[I[!2n!5z!:h!:h!>gPPP!>oI[PPPPPPPPP!BOP!C]PPI[!DnPI[PI[I[I[I[I[PI[!FQP!I[P!LbP!Lf!Lp!Lt!LtP!IXP!Lx!LxP#!OP#!SI[PI[#!Y#%_CjA^PA^PA^A^P#&lA^A^#)OA^#+vA^#.SA^A^#.r#1W#1W#1]#1f#1W#1qPP#1WPA^#2ZA^#6YA^A^6mPPP#:_PPP#:x#:xP#:xP#;`#:xPP#;fP#;]P#;]#;y#;]#<e#<k#<n)aP#<q)aP#<z#<z#<zP)aP)aP)aP)aPP)aP#=Q#=TP#=T)aP#=XP#=[P)aP)aP)aP)aP)aP)a)aPP#=b#=h#=s#=y#>P#>V#>]#>k#>q#>{#?R#?]#?c#?s#?y#@k#@}#AT#AZ#Ai#BO#Cs#DR#DY#Et#FS#Gt#HS#HY#H`#Hf#Hp#Hv#H|#IW#Ij#IpPPPPPPPPPPP#IvPPPPPPP#Jk#Mx$ b$ i$ qPPP$']P$'f$*_$0x$0{$1O$1}$2Q$2X$2aP$2g$2jP$3W$3[$4S$5b$5g$5}PP$6S$6Y$6^$6a$6e$6i$7e$7|$8e$8i$8l$8o$8y$8|$9Q$9UR!|RoqOXst!Z#d%m&r&t&u&w,s,x2[2_Y!vQ'`-e1o5{Q%tvQ%|yQ&T|Q&j!VS'W!e-]Q'f!iS'l!r!yU*k$|*Z*oQ+o%}S+|&V&WQ,d&dQ-c'_Q-m'gQ-u'mQ0[*qQ1b,OQ1y,eR<{<Y%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_S#q]<V!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU+P%]<s<tQ+t&PQ,f&gQ,m&oQ0x+gQ0}+iQ1Y+uQ2R,kQ3`.gQ5`0|Q5f1TQ6[1zQ7Y3dQ8`5gR9e7['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S!S!nQ!r!v!y!z$|'W'_'`'l'm'n*k*o*q*r-]-c-e-u0[0_1o5{5}%[$ti#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q&X|Q'U!eS'[%i-`Q+t&PQ,P&WQ,f&gQ0n+SQ1Y+uQ1_+{Q2Q,jQ2R,kQ5f1TQ5o1aQ6[1zQ6_1|Q6`2PQ8`5gQ8c5lQ8|6bQ:X8dQ:f8yQ;V:YR<}*ZrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R,h&k&z^OPXYstuvwz!Z!`!g!j!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'b'r(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>R>S[#]WZ#W#Z'X(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ%wxQ%{yW&Q|&V&W,OQ&_!TQ'c!hQ'e!iQ(q#sS+n%|%}Q+r&PQ,_&bQ,c&dS-l'f'gQ.i(rQ1R+oQ1X+uQ1Z+vQ1^+zQ1t,`S1x,d,eQ2|-mQ5e1TQ5i1WQ5n1`Q6Z1yQ8_5gQ8b5kQ8f5pQ:T8^R;T:U!U$zi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y!^%yy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{Q+h%wQ,T&[Q,W&]Q,b&dQ.h(qQ1s,_U1w,c,d,eQ3e.iQ6U1tS6Y1x1yQ8x6Z#f>T#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o>U<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hW%Ti%V*y>PS&[!Q&iQ&]!RQ&^!SU*}%[%d=sR,R&Y%]%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^T)z$u){V+P%]<s<tW'[!e%i*Z-`S(}#y#zQ+c%rQ+y&SS.b(m(nQ1j,XQ5T0kR8i5u'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S$i$^c#Y#e%q%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.|.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vT#TV#U'RkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ'Y!eR2q-]!W!nQ!e!r!v!y!z$|'W'_'`'l'm'n*Z*k*o*q*r-]-c-e-u0[0_1o5{5}R1l,ZnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&y!^Q'v!xS(s#u<^Q+l%zQ,]&_Q,^&aQ-j'dQ-w'oS.r(x=PS0q+X=ZQ1P+mQ1n,[Q2c,zQ2e,{Q2m-WQ2z-kQ2}-oS5Y0r=eQ5a1QS5d1S=fQ6t2oQ6x2{Q6}3SQ8]5bQ9Y6vQ9Z6yQ9^7OR:l9V$d$]c#Y#e%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vS(o#p'iQ)P#zS+b%q.|S.c(n(pR3^.d'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS#q]<VQ&t!XQ&u!YQ&w![Q&x!]R2Z,vQ'a!hQ+e%wQ-h'cS.e(q+hQ2x-gW3b.h.i0w0yQ6w2yW7U3_3a3e5^U9a7V7X7ZU:q9c9d9fS;b:p:sQ;p;cR;x;qU!wQ'`-eT5y1o5{!Q_OXZ`st!V!Z#d#h%e%m&i&k&r&t&u&w(j,s,x.[2[2_]!pQ!r'`-e1o5{T#q]<V%^{OPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S(}#y#zS.b(m(n!s=l$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU$fd)_,mS(p#p'iU*v%R(w4OU0m+O.n7gQ5^0xQ7V3`Q9d7YR:s9em!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}Q't!uS(f#g2US-s'k'wQ/s*]Q0R*jQ3U-vQ4f/tQ4r0TQ4s0UQ4x0^Q7r4`S7}4t4vS8R4y4{Q9r7sQ9v7yQ9{8OQ:Q8TS:{9w9xS;g:|;PS;s;h;iS;{;t;uS<P;|;}R<S<QQ#wbQ's!uS(e#g2US(g#m+WQ+Y%fQ+j%xQ+p&OU-r'k't'wQ.W(fU/r*]*`/wQ0S*jQ0V*lQ1O+kQ1u,aS3R-s-vQ3Z.`S4e/s/tQ4n0PS4q0R0^Q4u0WQ6W1vQ7P3US7q4`4bQ7u4fU7|4r4x4{Q8P4wQ8v6XS9q7r7sQ9u7yQ9}8RQ:O8SQ:c8wQ:y9rS:z9v9xQ;S:QQ;^:dS;f:{;PS;r;g;hS;z;s;uS<O;{;}Q<R<PQ<T<SQ=o=jQ={=tR=|=uV!wQ'`-e%^aOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S#wz!j!r=i$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=o>R%^bOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Q%fj!^%xy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{S&Oz!jQ+k%yQ,a&dW1v,b,c,d,eU6X1w1x1yS8w6Y6ZQ:d8x!r=j$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ=t>QR=u>R%QeOPXYstuvw!Z!`!g!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Y#bWZ#W#Z(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ,n&o!p=k$Z$n)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=n'XU']!e%i*ZR2s-`%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ,m&oQ0x+gQ3`.gQ7Y3dR9e7[!b$Tc#Y%q(S(Y(t(y)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!P<d)^)q-Z.|2k2n3p3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!f$Vc#Y%q(S(Y(t(y)W)X)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!T<f)^)q-Z.|2k2n3p3v3w3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!^$Zc#Y%q(S(Y(t(y)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<WQ4_/kz>S)^)q-Z.|2k2n3p4P4X6u7b7k7l8k9X9g9m9n;W;`=vQ>X>ZR>Y>['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS$oh$pR4U/U'XgOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$kf$qQ$ifS)j$l)nR)v$qT$jf$qT)l$l)n'XhOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$oh$pQ$rhR)u$p%^jOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_!s>Q$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S#glOPXZst!Z!`!o#S#d#o#{$n%m&k&n&o&r&t&u&w&{'T'b)O)s*i+]+g,p,s,x-i.g/V/n0]0l1r2S2T2V2X2[2_2a3d4T4z6T6e6f6i7[8t9T!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^Q+T%aQ/c*Oo4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!U$yi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>YQ*c$zU*l$|*Z*oQ+U%bQ0W*m#f=q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n=r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hQ=w>TQ=x>UQ=y>VR=z>W!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hnoOXst!Z#d%m&r&t&u&w,s,x2[2_S*f${*YQ-R'OQ-S'QR4i/y%[%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q,U&]Q1h,WQ5s1gR8h5tV*n$|*Z*oU*n$|*Z*oT5z1o5{S0P*i/nQ4w0]T8S4z:]Q+j%xQ0V*lQ1O+kQ1u,aQ6W1vQ8v6XQ:c8wR;^:d!U%Oi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Yx*R$v)e*S*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>OS0`*t0a#f<o#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<p<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!d=S(u)c*[*e.j.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[`=T3}7c7f7j9h:t:w;yS=_.l3iT=`7e9k!U%Qi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y|*T$v)e*U*t+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>OS0b*u0c#f<q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!h=U(u)c*[*e.k.l.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[d=V3}7d7e7j9h9i:t:u:w;yS=a.m3jT=b7f9lrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q&f!UR,p&ornOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R&f!UQ,Y&^R1d,RsnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q1p,_S6R1s1tU8p6P6Q6US:_8r8sS;Y:^:aQ;m;ZR;w;nQ&m!VR,i&iR6_1|R:f8yW&Q|&V&W,OR1Z+vQ&r!WR,s&sR,y&xT2],x2_R,}&yQ,|&yR2f,}Q'y!{R-y'ySsOtQ#dXT%ps#dQ#OTR'{#OQ#RUR'}#RQ){$uR/`){Q#UVR(Q#UQ#XWU(W#X(X.QQ(X#YR.Q(YQ-^'YR2r-^Q.u(yS3m.u3nR3n.vQ-e'`R2v-eY!rQ'`-e1o5{R'j!rQ/Q)eR4S/QU#_W%h*YU(_#_(`.RQ(`#`R.R(ZQ-a']R2t-at`OXst!V!Z#d%m&i&k&r&t&u&w,s,x2[2_S#hZ%eU#r`#h.[R.[(jQ(k#jQ.X(gW.a(k.X3X7RQ3X.YR7R3YQ)n$lR/W)nQ$phR)t$pQ$`cU)a$`-|<jQ-|<WR<j)qQ/q*]W4c/q4d7t9sU4d/r/s/tS7t4e4fR9s7u$e*Q$v(u)c)e*[*e*t*u+Q+R+V.l.m.o.p.q/_/g/i/k/v/|0d0e0v1e3f3g3h3}4R4[4g4h4l4|5O5R5S5W5r7]7^7_7`7e7f7h7i7j7p7w7z8U8X8Z9h9i9j9t9|:R:S:t:u:v:w:x:};R;e;j;v;y=p=}>O>Z>[Q/z*eU4k/z4m7xQ4m/|R7x4lS*o$|*ZR0Y*ox*S$v)e*t*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>O!d.j(u)c*[*e.l.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/h*S.j7ca7c3}7e7f7j9h:t:w;yQ0a*tQ3i.lU4}0a3i9kR9k7e|*U$v)e*t*u+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>O!h.k(u)c*[*e.l.m.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/j*U.k7de7d3}7e7f7j9h9i:t:u:w;yQ0c*uQ3j.mU5P0c3j9lR9l7fQ*z%UR0g*zQ5]0vR8Y5]Q+_%kR0u+_Q5v1jS8j5v:[R:[8kQ,[&_R1m,[Q5{1oR8m5{Q1{,fS6]1{8zR8z6_Q1U+rW5h1U5j8a:VQ5j1XQ8a5iR:V8bQ+w&QR1[+wQ2_,xR6m2_YrOXst#dQ&v!ZQ+a%mQ,r&rQ,t&tQ,u&uQ,w&wQ2Y,sS2],x2_R6l2[Q%opQ&z!_Q&}!aQ'P!bQ'R!cQ'q!uQ+`%lQ+l%zQ,Q&XQ,h&mQ-P&|W-p'k's't'wQ-w'oQ0X*nQ1P+mQ1c,PS2O,i,lQ2g-OQ2h-RQ2i-SQ2}-oW3P-r-s-v-xQ5a1QQ5m1_Q5q1eQ6V1uQ6a2QQ6k2ZU6z3O3R3UQ6}3SQ8]5bQ8e5oQ8g5rQ8l5zQ8u6WQ8{6`S9[6{7PQ9^7OQ:W8cQ:b8vQ:g8|Q:n9]Q;U:XQ;]:cQ;a:oQ;l;VR;o;^Q%zyQ'd!iQ'o!uU+m%{%|%}Q-W'VU-k'e'f'gS-o'k'uQ0Q*jS1Q+n+oQ2o-YS2{-l-mQ3S-tS4p0R0UQ5b1RQ6v2uQ6y2|Q7O3TU7{4r4s4vQ9z7}R;O9{S$wi>PR*{%VU%Ui%V>PR0f*yQ$viS(u#v+iS)c$b$cQ)e$dQ*[$xS*e${*YQ*t%OQ*u%QQ+Q%^Q+R%_Q+V%cQ.l<oQ.m<qQ.o<uQ.p<wQ.q<yQ/_)yQ/g*RQ/i*TQ/k*VQ/v*aS/|*g/mQ0d*wQ0e*xl0v+f,V.f1i1q3c6S7W8q9b:`:r;[;dQ1e,SQ3f=SQ3g=UQ3h=XS3}<l<mQ4R/PS4[/d4^Q4g/xQ4h/yQ4l/{Q4|0`Q5O0bQ5R0iQ5S0jQ5W0oQ5r1fQ7]=]Q7^=_Q7_=aQ7`=cQ7e<pQ7f<rQ7h<vQ7i<xQ7j<zQ7p4_Q7w4jQ7z4oQ8U5QQ8X5[Q8Z5_Q9h=YQ9i=TQ9j=VQ9t7vQ9|8QQ:R8VQ:S8[Q:t=^Q:u=`Q:v=bQ:w=dQ:x9pQ:}9yQ;R:PQ;e=gQ;j;QQ;v;kQ;y=hQ=p>PQ=}>XQ>O>YQ>Z>]R>[>^Q+O%]Q.n<sR7g<tnpOXst!Z#d%m&r&t&u&w,s,x2[2_Q!fPS#fZ#oQ&|!`W'h!o*i0]4zQ(P#SQ)Q#{Q)r$nS,l&k&nQ,q&oQ-O&{S-T'T/nQ-g'bQ.x)OQ/[)sQ0s+]Q0y+gQ2W,pQ2y-iQ3a.gQ4W/VQ5U0lQ6Q1rQ6c2SQ6d2TQ6h2VQ6j2XQ6o2aQ7Z3dQ7m4TQ8s6TQ9P6eQ9Q6fQ9S6iQ9f7[Q:a8tR:k9T#[cOPXZst!Z!`!o#d#o#{%m&k&n&o&r&t&u&w&{'T'b)O*i+]+g,p,s,x-i.g/n0]0l1r2S2T2V2X2[2_2a3d4z6T6e6f6i7[8t9TQ#YWQ#eYQ%quQ%svS%uw!gS(S#W(VQ(Y#ZQ(t#uQ(y#xQ)R$OQ)S$PQ)T$QQ)U$RQ)V$SQ)W$TQ)X$UQ)Y$VQ)Z$WQ)[$XQ)^$ZQ)`$_Q)b$aQ)g$eW)q$n)s/V4TQ+d%tQ+x&RS-Z'X2pQ-x'rS-}(T.PQ.S(]Q.U(dQ.s(xQ.v(zQ.z<UQ.|<XQ.}<YQ/O<]Q/b)}Q0p+XQ2k-UQ2n-XQ3O-qQ3V.VQ3k.tQ3p<^Q3q<_Q3r<`Q3s<aQ3t<bQ3u<cQ3v<dQ3w<eQ3x<fQ3y<gQ3z<hQ3{.{Q3|<kQ4P<nQ4Q<{Q4X<iQ5X0rQ5c1SQ6u=OQ6{3QQ7Q3WQ7a3lQ7b=PQ7k=RQ7l=ZQ8k5wQ9X6sQ9]6|Q9g=[Q9m=eQ9n=fQ:o9_Q;W:ZQ;`:mQ<W#SR=v>SR#[WR'Z!el!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}S'V!e-]U*j$|*Z*oS-Y'W'_S0U*k*qQ0^*rQ2u-cQ4v0[R4{0_R({#xQ!fQT-d'`-e]!qQ!r'`-e1o5{Q#p]R'i<VR)f$dY!uQ'`-e1o5{Q'k!rS'u!v!yS'w!z5}S-t'l'mQ-v'nR3T-uT#kZ%eS#jZ%eS%km,oU(g#h#i#lS.Y(h(iQ.^(jQ0t+^Q3Y.ZU3Z.[.]._S7S3[3]R9`7Td#^W#W#Z%h(T(^*Y+Z.T/mr#gZm#h#i#l%e(h(i(j+^.Z.[.]._3[3]7TS*]$x*bQ/t*^Q2U,oQ2l-VQ4`/pQ6q2dQ7s4aQ9W6rT=m'X+[V#aW%h*YU#`W%h*YS(U#W(^U(Z#Z+Z/mS-['X+[T.O(T.TV'^!e%i*ZQ$lfR)x$qT)m$l)nR4V/UT*_$x*bT*h${*YQ0w+fQ1g,VQ3_.fQ5t1iQ6P1qQ7X3cQ8r6SQ9c7WQ:^8qQ:p9bQ;Z:`Q;c:rQ;n;[R;q;dnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&l!VR,h&itmOXst!U!V!Z#d%m&i&r&t&u&w,s,x2[2_R,o&oT%lm,oR1k,XR,g&gQ&U|S+}&V&WR1^,OR+s&PT&p!W&sT&q!W&sT2^,x2_",
        nodeNames: "\u26a0 ArithOp ArithOp ?. JSXStartTag LineComment BlockComment Script Hashbang ExportDeclaration export Star as VariableName String Escape from ; default FunctionDeclaration async function VariableDefinition > < TypeParamList in out const TypeDefinition extends ThisType this LiteralType ArithOp Number BooleanLiteral TemplateType InterpolationEnd Interpolation InterpolationStart NullType null VoidType void TypeofType typeof MemberExpression . PropertyName [ TemplateString Escape Interpolation super RegExp ] ArrayExpression Spread , } { ObjectExpression Property async get set PropertyDefinition Block : NewTarget new NewExpression ) ( ArgList UnaryExpression delete LogicOp BitOp YieldExpression yield AwaitExpression await ParenthesizedExpression ClassExpression class ClassBody MethodDeclaration Decorator @ MemberExpression PrivatePropertyName CallExpression TypeArgList CompareOp < declare Privacy static abstract override PrivatePropertyDefinition PropertyDeclaration readonly accessor Optional TypeAnnotation Equals StaticBlock FunctionExpression ArrowFunction ParamList ParamList ArrayPattern ObjectPattern PatternProperty Privacy readonly Arrow MemberExpression BinaryExpression ArithOp ArithOp ArithOp ArithOp BitOp CompareOp instanceof satisfies CompareOp BitOp BitOp BitOp LogicOp LogicOp ConditionalExpression LogicOp LogicOp AssignmentExpression UpdateOp PostfixExpression CallExpression InstantiationExpression TaggedTemplateExpression DynamicImport import ImportMeta JSXElement JSXSelfCloseEndTag JSXSelfClosingTag JSXIdentifier JSXBuiltin JSXIdentifier JSXNamespacedName JSXMemberExpression JSXSpreadAttribute JSXAttribute JSXAttributeValue JSXEscape JSXEndTag JSXOpenTag JSXFragmentTag JSXText JSXEscape JSXStartCloseTag JSXCloseTag PrefixCast < ArrowFunction TypeParamList SequenceExpression InstantiationExpression KeyofType keyof UniqueType unique ImportType InferredType infer TypeName ParenthesizedType FunctionSignature ParamList NewSignature IndexedType TupleType Label ArrayType ReadonlyType ObjectType MethodType PropertyType IndexSignature PropertyDefinition CallSignature TypePredicate asserts is NewSignature new UnionType LogicOp IntersectionType LogicOp ConditionalType ParameterizedType ClassDeclaration abstract implements type VariableDeclaration let var using TypeAliasDeclaration InterfaceDeclaration interface EnumDeclaration enum EnumBody NamespaceDeclaration namespace module AmbientDeclaration declare GlobalDeclaration global ClassDeclaration ClassBody AmbientFunctionDeclaration ExportGroup VariableName VariableName ImportDeclaration defer ImportGroup ForStatement for ForSpec ForInSpec ForOfSpec of WhileStatement while WithStatement with DoStatement do IfStatement if else SwitchStatement switch SwitchBody CaseLabel case DefaultLabel TryStatement try CatchClause catch FinallyClause finally ReturnStatement return ThrowStatement throw BreakStatement break ContinueStatement continue DebuggerStatement debugger LabeledStatement ExpressionStatement SingleExpression SingleClassItem",
        maxTerm: 380,
        context: Ts,
        nodeProps: [
          ["isolate", -8, 5, 6, 14, 37, 39, 51, 53, 55, ""],
          ["group", -26, 9, 17, 19, 68, 207, 211, 215, 216, 218, 221, 224, 234, 237, 243, 245, 247, 249, 252, 258, 264, 266, 268, 270, 272, 274, 275, "Statement", -34, 13, 14, 32, 35, 36, 42, 51, 54, 55, 57, 62, 70, 72, 76, 80, 82, 84, 85, 110, 111, 120, 121, 136, 139, 141, 142, 143, 144, 145, 147, 148, 167, 169, 171, "Expression", -23, 31, 33, 37, 41, 43, 45, 173, 175, 177, 178, 180, 181, 182, 184, 185, 186, 188, 189, 190, 201, 203, 205, 206, "Type", -3, 88, 103, 109, "ClassItem"],
          ["openedBy", 23, "<", 38, "InterpolationStart", 56, "[", 60, "{", 73, "(", 160, "JSXStartCloseTag"],
          ["closedBy", -2, 24, 168, ">", 40, "InterpolationEnd", 50, "]", 61, "}", 74, ")", 165, "JSXEndTag"]
        ],
        propSources: [Ls],
        skippedNodes: [0, 5, 6, 278],
        repeatNodeCount: 37,
        tokenData: "$Fq07[R!bOX%ZXY+gYZ-yZ[+g[]%Z]^.c^p%Zpq+gqr/mrs3cst:_tuEruvJSvwLkwx! Yxy!'iyz!(sz{!)}{|!,q|}!.O}!O!,q!O!P!/Y!P!Q!9j!Q!R#:O!R![#<_![!]#I_!]!^#Jk!^!_#Ku!_!`$![!`!a$$v!a!b$*T!b!c$,r!c!}Er!}#O$-|#O#P$/W#P#Q$4o#Q#R$5y#R#SEr#S#T$7W#T#o$8b#o#p$<r#p#q$=h#q#r$>x#r#s$@U#s$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$I|Er$I|$I}$Dk$I}$JO$Dk$JO$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr(n%d_$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z&j&hT$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c&j&zP;=`<%l&c'|'U]$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!b(SU(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!b(iP;=`<%l'}'|(oP;=`<%l&}'[(y]$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(rp)wU(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)rp*^P;=`<%l)r'[*dP;=`<%l(r#S*nX(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g#S+^P;=`<%l*g(n+dP;=`<%l%Z07[+rq$i&j(Wp(Z!b'|0/lOX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p$f%Z$f$g+g$g#BY%Z#BY#BZ+g#BZ$IS%Z$IS$I_+g$I_$JT%Z$JT$JU+g$JU$KV%Z$KV$KW+g$KW&FU%Z&FU&FV+g&FV;'S%Z;'S;=`+a<%l?HT%Z?HT?HU+g?HUO%Z07[.ST(X#S$i&j'}0/lO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c07[.n_$i&j(Wp(Z!b'}0/lOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)3p/x`$i&j!p),Q(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW1V`#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`2X!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW2d_#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At3l_(V':f$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k(^4r_$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k&z5vX$i&jOr5qrs6cs!^5q!^!_6y!_#o5q#o#p6y#p;'S5q;'S;=`7h<%lO5q&z6jT$d`$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c`6|TOr6yrs7]s;'S6y;'S;=`7b<%lO6y`7bO$d``7eP;=`<%l6y&z7kP;=`<%l5q(^7w]$d`$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!r8uZ(Z!bOY8pYZ6yZr8prs9hsw8pwx6yx#O8p#O#P6y#P;'S8p;'S;=`:R<%lO8p!r9oU$d`(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!r:UP;=`<%l8p(^:[P;=`<%l4k%9[:hh$i&j(Wp(Z!bOY%ZYZ&cZq%Zqr<Srs&}st%ZtuCruw%Zwx(rx!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr(r<__WS$i&j(Wp(Z!bOY<SYZ&cZr<Srs=^sw<Swx@nx!^<S!^!_Bm!_#O<S#O#P>`#P#o<S#o#pBm#p;'S<S;'S;=`Cl<%lO<S(Q=g]WS$i&j(Z!bOY=^YZ&cZw=^wx>`x!^=^!^!_?q!_#O=^#O#P>`#P#o=^#o#p?q#p;'S=^;'S;=`@h<%lO=^&n>gXWS$i&jOY>`YZ&cZ!^>`!^!_?S!_#o>`#o#p?S#p;'S>`;'S;=`?k<%lO>`S?XSWSOY?SZ;'S?S;'S;=`?e<%lO?SS?hP;=`<%l?S&n?nP;=`<%l>`!f?xWWS(Z!bOY?qZw?qwx?Sx#O?q#O#P?S#P;'S?q;'S;=`@b<%lO?q!f@eP;=`<%l?q(Q@kP;=`<%l=^'`@w]WS$i&j(WpOY@nYZ&cZr@nrs>`s!^@n!^!_Ap!_#O@n#O#P>`#P#o@n#o#pAp#p;'S@n;'S;=`Bg<%lO@ntAwWWS(WpOYApZrAprs?Ss#OAp#O#P?S#P;'SAp;'S;=`Ba<%lOAptBdP;=`<%lAp'`BjP;=`<%l@n#WBvYWS(Wp(Z!bOYBmZrBmrs?qswBmwxApx#OBm#O#P?S#P;'SBm;'S;=`Cf<%lOBm#WCiP;=`<%lBm(rCoP;=`<%l<S%9[C}i$i&j(o%1l(Wp(Z!bOY%ZYZ&cZr%Zrs&}st%ZtuCruw%Zwx(rx!Q%Z!Q![Cr![!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr%9[EoP;=`<%lCr07[FRk$i&j(Wp(Z!b$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr+dHRk$i&j(Wp(Z!b$]#tOY%ZYZ&cZr%Zrs&}st%ZtuGvuw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Gv![!^%Z!^!_*g!_!c%Z!c!}Gv!}#O%Z#O#P&c#P#R%Z#R#SGv#S#T%Z#T#oGv#o#p*g#p$g%Z$g;'SGv;'S;=`Iv<%lOGv+dIyP;=`<%lGv07[JPP;=`<%lEr(KWJ_`$i&j(Wp(Z!b#p(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWKl_$i&j$Q(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,#xLva(z+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sv%ZvwM{wx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWNW`$i&j#z(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At! c_(Y';W$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b'l!!i_$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b&z!#mX$i&jOw!#hwx6cx!^!#h!^!_!$Y!_#o!#h#o#p!$Y#p;'S!#h;'S;=`!$r<%lO!#h`!$]TOw!$Ywx7]x;'S!$Y;'S;=`!$l<%lO!$Y`!$oP;=`<%l!$Y&z!$uP;=`<%l!#h'l!%R]$d`$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r!Q!&PZ(WpOY!%zYZ!$YZr!%zrs!$Ysw!%zwx!&rx#O!%z#O#P!$Y#P;'S!%z;'S;=`!']<%lO!%z!Q!&yU$d`(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)r!Q!'`P;=`<%l!%z'l!'fP;=`<%l!!b/5|!'t_!l/.^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#&U!)O_!k!Lf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z-!n!*[b$i&j(Wp(Z!b(U%&f#q(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rxz%Zz{!+d{!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW!+o`$i&j(Wp(Z!b#n(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;x!,|`$i&j(Wp(Z!br+4YOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,$U!.Z_!]+Jf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!/ec$i&j(Wp(Z!b!Q.2^OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!0p!P!Q%Z!Q![!3Y![!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!0ya$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!2O!P!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!2Z_![!L^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!3eg$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!3Y![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S!3Y#S#X%Z#X#Y!4|#Y#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!5Vg$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx{%Z{|!6n|}%Z}!O!6n!O!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!6wc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!8_c$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!9uf$i&j(Wp(Z!b#o(ChOY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcxz!;Zz{#-}{!P!;Z!P!Q#/d!Q!^!;Z!^!_#(i!_!`#7S!`!a#8i!a!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z?O!;fb$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z>^!<w`$i&j(Z!b!X7`OY!<nYZ&cZw!<nwx!=yx!P!<n!P!Q!Eq!Q!^!<n!^!_!Gr!_!}!<n!}#O!KS#O#P!Dy#P#o!<n#o#p!Gr#p;'S!<n;'S;=`!L]<%lO!<n<z!>Q^$i&j!X7`OY!=yYZ&cZ!P!=y!P!Q!>|!Q!^!=y!^!_!@c!_!}!=y!}#O!CW#O#P!Dy#P#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!?Td$i&j!X7`O!^&c!_#W&c#W#X!>|#X#Z&c#Z#[!>|#[#]&c#]#^!>|#^#a&c#a#b!>|#b#g&c#g#h!>|#h#i&c#i#j!>|#j#k!>|#k#m&c#m#n!>|#n#o&c#p;'S&c;'S;=`&w<%lO&c7`!@hX!X7`OY!@cZ!P!@c!P!Q!AT!Q!}!@c!}#O!Ar#O#P!Bq#P;'S!@c;'S;=`!CQ<%lO!@c7`!AYW!X7`#W#X!AT#Z#[!AT#]#^!AT#a#b!AT#g#h!AT#i#j!AT#j#k!AT#m#n!AT7`!AuVOY!ArZ#O!Ar#O#P!B[#P#Q!@c#Q;'S!Ar;'S;=`!Bk<%lO!Ar7`!B_SOY!ArZ;'S!Ar;'S;=`!Bk<%lO!Ar7`!BnP;=`<%l!Ar7`!BtSOY!@cZ;'S!@c;'S;=`!CQ<%lO!@c7`!CTP;=`<%l!@c<z!C][$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#O!CW#O#P!DR#P#Q!=y#Q#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DWX$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DvP;=`<%l!CW<z!EOX$i&jOY!=yYZ&cZ!^!=y!^!_!@c!_#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!EnP;=`<%l!=y>^!Ezl$i&j(Z!b!X7`OY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#W&}#W#X!Eq#X#Z&}#Z#[!Eq#[#]&}#]#^!Eq#^#a&}#a#b!Eq#b#g&}#g#h!Eq#h#i&}#i#j!Eq#j#k!Eq#k#m&}#m#n!Eq#n#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}8r!GyZ(Z!b!X7`OY!GrZw!Grwx!@cx!P!Gr!P!Q!Hl!Q!}!Gr!}#O!JU#O#P!Bq#P;'S!Gr;'S;=`!J|<%lO!Gr8r!Hse(Z!b!X7`OY'}Zw'}x#O'}#P#W'}#W#X!Hl#X#Z'}#Z#[!Hl#[#]'}#]#^!Hl#^#a'}#a#b!Hl#b#g'}#g#h!Hl#h#i'}#i#j!Hl#j#k!Hl#k#m'}#m#n!Hl#n;'S'};'S;=`(f<%lO'}8r!JZX(Z!bOY!JUZw!JUwx!Arx#O!JU#O#P!B[#P#Q!Gr#Q;'S!JU;'S;=`!Jv<%lO!JU8r!JyP;=`<%l!JU8r!KPP;=`<%l!Gr>^!KZ^$i&j(Z!bOY!KSYZ&cZw!KSwx!CWx!^!KS!^!_!JU!_#O!KS#O#P!DR#P#Q!<n#Q#o!KS#o#p!JU#p;'S!KS;'S;=`!LV<%lO!KS>^!LYP;=`<%l!KS>^!L`P;=`<%l!<n=l!Ll`$i&j(Wp!X7`OY!LcYZ&cZr!Lcrs!=ys!P!Lc!P!Q!Mn!Q!^!Lc!^!_# o!_!}!Lc!}#O#%P#O#P!Dy#P#o!Lc#o#p# o#p;'S!Lc;'S;=`#&Y<%lO!Lc=l!Mwl$i&j(Wp!X7`OY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#W(r#W#X!Mn#X#Z(r#Z#[!Mn#[#](r#]#^!Mn#^#a(r#a#b!Mn#b#g(r#g#h!Mn#h#i(r#i#j!Mn#j#k!Mn#k#m(r#m#n!Mn#n#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r8Q# vZ(Wp!X7`OY# oZr# ors!@cs!P# o!P!Q#!i!Q!}# o!}#O#$R#O#P!Bq#P;'S# o;'S;=`#$y<%lO# o8Q#!pe(Wp!X7`OY)rZr)rs#O)r#P#W)r#W#X#!i#X#Z)r#Z#[#!i#[#])r#]#^#!i#^#a)r#a#b#!i#b#g)r#g#h#!i#h#i)r#i#j#!i#j#k#!i#k#m)r#m#n#!i#n;'S)r;'S;=`*Z<%lO)r8Q#$WX(WpOY#$RZr#$Rrs!Ars#O#$R#O#P!B[#P#Q# o#Q;'S#$R;'S;=`#$s<%lO#$R8Q#$vP;=`<%l#$R8Q#$|P;=`<%l# o=l#%W^$i&j(WpOY#%PYZ&cZr#%Prs!CWs!^#%P!^!_#$R!_#O#%P#O#P!DR#P#Q!Lc#Q#o#%P#o#p#$R#p;'S#%P;'S;=`#&S<%lO#%P=l#&VP;=`<%l#%P=l#&]P;=`<%l!Lc?O#&kn$i&j(Wp(Z!b!X7`OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#W%Z#W#X#&`#X#Z%Z#Z#[#&`#[#]%Z#]#^#&`#^#a%Z#a#b#&`#b#g%Z#g#h#&`#h#i%Z#i#j#&`#j#k#&`#k#m%Z#m#n#&`#n#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z9d#(r](Wp(Z!b!X7`OY#(iZr#(irs!Grsw#(iwx# ox!P#(i!P!Q#)k!Q!}#(i!}#O#+`#O#P!Bq#P;'S#(i;'S;=`#,`<%lO#(i9d#)th(Wp(Z!b!X7`OY*gZr*grs'}sw*gwx)rx#O*g#P#W*g#W#X#)k#X#Z*g#Z#[#)k#[#]*g#]#^#)k#^#a*g#a#b#)k#b#g*g#g#h#)k#h#i*g#i#j#)k#j#k#)k#k#m*g#m#n#)k#n;'S*g;'S;=`+Z<%lO*g9d#+gZ(Wp(Z!bOY#+`Zr#+`rs!JUsw#+`wx#$Rx#O#+`#O#P!B[#P#Q#(i#Q;'S#+`;'S;=`#,Y<%lO#+`9d#,]P;=`<%l#+`9d#,cP;=`<%l#(i?O#,o`$i&j(Wp(Z!bOY#,fYZ&cZr#,frs!KSsw#,fwx#%Px!^#,f!^!_#+`!_#O#,f#O#P!DR#P#Q!;Z#Q#o#,f#o#p#+`#p;'S#,f;'S;=`#-q<%lO#,f?O#-tP;=`<%l#,f?O#-zP;=`<%l!;Z07[#.[b$i&j(Wp(Z!b(O0/l!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z07[#/o_$i&j(Wp(Z!bT0/lOY#/dYZ&cZr#/drs#0nsw#/dwx#4Ox!^#/d!^!_#5}!_#O#/d#O#P#1p#P#o#/d#o#p#5}#p;'S#/d;'S;=`#6|<%lO#/d06j#0w]$i&j(Z!bT0/lOY#0nYZ&cZw#0nwx#1px!^#0n!^!_#3R!_#O#0n#O#P#1p#P#o#0n#o#p#3R#p;'S#0n;'S;=`#3x<%lO#0n05W#1wX$i&jT0/lOY#1pYZ&cZ!^#1p!^!_#2d!_#o#1p#o#p#2d#p;'S#1p;'S;=`#2{<%lO#1p0/l#2iST0/lOY#2dZ;'S#2d;'S;=`#2u<%lO#2d0/l#2xP;=`<%l#2d05W#3OP;=`<%l#1p01O#3YW(Z!bT0/lOY#3RZw#3Rwx#2dx#O#3R#O#P#2d#P;'S#3R;'S;=`#3r<%lO#3R01O#3uP;=`<%l#3R06j#3{P;=`<%l#0n05x#4X]$i&j(WpT0/lOY#4OYZ&cZr#4Ors#1ps!^#4O!^!_#5Q!_#O#4O#O#P#1p#P#o#4O#o#p#5Q#p;'S#4O;'S;=`#5w<%lO#4O00^#5XW(WpT0/lOY#5QZr#5Qrs#2ds#O#5Q#O#P#2d#P;'S#5Q;'S;=`#5q<%lO#5Q00^#5tP;=`<%l#5Q05x#5zP;=`<%l#4O01p#6WY(Wp(Z!bT0/lOY#5}Zr#5}rs#3Rsw#5}wx#5Qx#O#5}#O#P#2d#P;'S#5};'S;=`#6v<%lO#5}01p#6yP;=`<%l#5}07[#7PP;=`<%l#/d)3h#7ab$i&j$Q(Ch(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;ZAt#8vb$Z#t$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z'Ad#:Zp$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#U%Z#U#V#?i#V#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#d#Bq#d#l%Z#l#m#Es#m#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#<jk$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#>j_$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#?rd$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#A]f$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Bzc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Dbe$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#E|g$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Gpi$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x#Il_!g$b$i&j$O)Lv(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)[#Jv_al$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f#LS^h#)`#R-<U(Wp(Z!b$n7`OY*gZr*grs'}sw*gwx)rx!P*g!P!Q#MO!Q!^*g!^!_#Mt!_!`$ f!`#O*g#P;'S*g;'S;=`+Z<%lO*g(n#MXX$k&j(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El#M}Z#r(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx!_*g!_!`#Np!`#O*g#P;'S*g;'S;=`+Z<%lO*g(El#NyX$Q(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El$ oX#s(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g*)x$!ga#`*!Y$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`!a$#l!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(K[$#w_#k(Cl$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x$%Vag!*r#s(Ch$f#|$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`$&[!`!a$'f!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$&g_#s(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$'qa#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`!a$(v!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$)R`#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(Kd$*`a(r(Ct$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!a%Z!a!b$+e!b#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$+p`$i&j#{(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z%#`$,}_!|$Ip$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f$.X_!S0,v$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(n$/]Z$i&jO!^$0O!^!_$0f!_#i$0O#i#j$0k#j#l$0O#l#m$2^#m#o$0O#o#p$0f#p;'S$0O;'S;=`$4i<%lO$0O(n$0VT_#S$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c#S$0kO_#S(n$0p[$i&jO!Q&c!Q![$1f![!^&c!_!c&c!c!i$1f!i#T&c#T#Z$1f#Z#o&c#o#p$3|#p;'S&c;'S;=`&w<%lO&c(n$1kZ$i&jO!Q&c!Q![$2^![!^&c!_!c&c!c!i$2^!i#T&c#T#Z$2^#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$2cZ$i&jO!Q&c!Q![$3U![!^&c!_!c&c!c!i$3U!i#T&c#T#Z$3U#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$3ZZ$i&jO!Q&c!Q![$0O![!^&c!_!c&c!c!i$0O!i#T&c#T#Z$0O#Z#o&c#p;'S&c;'S;=`&w<%lO&c#S$4PR!Q![$4Y!c!i$4Y#T#Z$4Y#S$4]S!Q![$4Y!c!i$4Y#T#Z$4Y#q#r$0f(n$4lP;=`<%l$0O#1[$4z_!Y#)l$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$6U`#x(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;p$7c_$i&j(Wp(Z!b(a+4QOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$8qk$i&j(Wp(Z!b(T,2j$_#t(e$I[OY%ZYZ&cZr%Zrs&}st%Ztu$8buw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$8b![!^%Z!^!_*g!_!c%Z!c!}$8b!}#O%Z#O#P&c#P#R%Z#R#S$8b#S#T%Z#T#o$8b#o#p*g#p$g%Z$g;'S$8b;'S;=`$<l<%lO$8b+d$:qk$i&j(Wp(Z!b$_#tOY%ZYZ&cZr%Zrs&}st%Ztu$:fuw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$:f![!^%Z!^!_*g!_!c%Z!c!}$:f!}#O%Z#O#P&c#P#R%Z#R#S$:f#S#T%Z#T#o$:f#o#p*g#p$g%Z$g;'S$:f;'S;=`$<f<%lO$:f+d$<iP;=`<%l$:f07[$<oP;=`<%l$8b#Jf$<{X!_#Hb(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g,#x$=sa(y+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p#q$+e#q;'S%Z;'S;=`+a<%lO%Z)>v$?V_!^(CdvBr$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z?O$@a_!q7`$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$Aq|$i&j(Wp(Z!b'|0/l$]#t(T,2j(e$I[OX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr07[$D|k$i&j(Wp(Z!b'}0/l$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr",
        tokenizers: [Ss, ts, Rs, Vs, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, hs, new xs("$S~RRtu[#O#Pg#S#T#|~_P#o#pb~gOx~~jVO#i!P#i#j!U#j#l!P#l#m!q#m;'S!P;'S;=`#v<%lO!P~!UO!U~~!XS!Q![!e!c!i!e#T#Z!e#o#p#Z~!hR!Q![!q!c!i!q#T#Z!q~!tR!Q![!}!c!i!}#T#Z!}~#QR!Q![!P!c!i!P#T#Z!P~#^R!Q![#g!c!i#g#T#Z#g~#jS!Q![#g!c!i#g#T#Z#g#q#r!P~#yP;=`<%l!P~$RO(c~~", 141, 340), new xs("j~RQYZXz{^~^O(Q~~aP!P!Qd~iO(R~~", 25, 323)],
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
          get: ss => ps[ss] || -1
        }, {
          term: 343,
          get: ss => vs[ss] || -1
        }, {
          term: 95,
          get: ss => Ys[ss] || -1
        }],
        tokenPrec: 15201
      });
    var fs = Gs(57070),
      Ns = Gs(57041),
      Xs = Gs(57050),
      As = Gs(57034);
    const ds = [(0, As.s)("function ${name}(${params}) {\n\t${}\n}", {
        label: "function",
        detail: "definition",
        type: "keyword"
      }), (0, As.s)("for (let ${index} = 0; ${index} < ${bound}; ${index}++) {\n\t${}\n}", {
        label: "for",
        detail: "loop",
        type: "keyword"
      }), (0, As.s)("for (let ${name} of ${collection}) {\n\t${}\n}", {
        label: "for",
        detail: "of loop",
        type: "keyword"
      }), (0, As.s)("do {\n\t${}\n} while (${})", {
        label: "do",
        detail: "loop",
        type: "keyword"
      }), (0, As.s)("while (${}) {\n\t${}\n}", {
        label: "while",
        detail: "loop",
        type: "keyword"
      }), (0, As.s)("try {\n\t${}\n} catch (${error}) {\n\t${}\n}", {
        label: "try",
        detail: "/ catch block",
        type: "keyword"
      }), (0, As.s)("if (${}) {\n\t${}\n}", {
        label: "if",
        detail: "block",
        type: "keyword"
      }), (0, As.s)("if (${}) {\n\t${}\n} else {\n\t${}\n}", {
        label: "if",
        detail: "/ else block",
        type: "keyword"
      }), (0, As.s)("class ${name} {\n\tconstructor(${params}) {\n\t\t${}\n\t}\n}", {
        label: "class",
        detail: "definition",
        type: "keyword"
      }), (0, As.s)('import {${names}} from "${module}"\n${}', {
        label: "import",
        detail: "named",
        type: "keyword"
      }), (0, As.s)('import ${name} from "${module}"\n${}', {
        label: "import",
        detail: "default",
        type: "keyword"
      })],
      is = ds.concat([(0, As.s)("interface ${name} {\n\t${}\n}", {
        label: "interface",
        detail: "definition",
        type: "keyword"
      }), (0, As.s)("type ${name} = ${type}", {
        label: "type",
        detail: "definition",
        type: "keyword"
      }), (0, As.s)("enum ${name} {\n\t${}\n}", {
        label: "enum",
        detail: "definition",
        type: "keyword"
      })]),
      sw = new us.m,
      ww = new Set(["Script", "Block", "FunctionExpression", "FunctionDeclaration", "ArrowFunction", "MethodDeclaration", "ForStatement"]);

    function Gw(ss) {
      return (ws, Gs) => {
        let us = ws.node.getChild("VariableDefinition");
        return us && Gs(us, ss), !0
      }
    }
    const uw = ["FunctionDeclaration"],
      nw = {
        FunctionDeclaration: Gw("function"),
        ClassDeclaration: Gw("class"),
        ClassExpression: () => !0,
        EnumDeclaration: Gw("constant"),
        TypeAliasDeclaration: Gw("type"),
        NamespaceDeclaration: Gw("namespace"),
        VariableDefinition(ss, ws) {
          ss.matchContext(uw) || ws(ss, "variable")
        },
        TypeDefinition(ss, ws) {
          ws(ss, "type")
        },
        __proto__: null
      };

    function Ew(ss, ws) {
      let Gs = sw.get(ws);
      if (Gs) return Gs;
      let ns = [],
        cs = !0;

      function Es(ws, Gs) {
        let us = ss.sliceString(ws.from, ws.to);
        ns.push({
          label: us,
          type: Gs
        })
      }
      return ws.cursor(us.d.IncludeAnonymous).iterate((ws => {
        if (cs) cs = !1;
        else if (ws.name) {
          let ss = nw[ws.name];
          if (ss && ss(ws, Es) || ww.has(ws.name)) return !1
        } else if (ws.to - ws.from > 8192) {
          for (let Gs of Ew(ss, ws.node)) ns.push(Gs);
          return !1
        }
      })), sw.set(ws, ns), ns
    }
    const Jw = /^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/,
      Kw = ["TemplateString", "String", "RegExp", "LineComment", "BlockComment", "VariableDefinition", "TypeDefinition", "Label", "PropertyDefinition", "PropertyName", "PrivatePropertyDefinition", "PrivatePropertyName", "JSXText", "JSXAttributeValue", "JSXOpenTag", "JSXCloseTag", "JSXSelfClosingTag", ".", "?."];

    function jw(ss) {
      let ws = (0, fs.cb)(ss.state).resolveInner(ss.pos, -1);
      if (Kw.indexOf(ws.name) > -1) return null;
      let Gs = "VariableName" == ws.name || ws.to - ws.from < 20 && Jw.test(ss.state.sliceDoc(ws.from, ws.to));
      if (!Gs && !ss.explicit) return null;
      let us = [];
      for (let ns = ws; ns; ns = ns.parent) ww.has(ns.name) && (us = us.concat(Ew(ss.state.doc, ns)));
      return {
        options: us,
        from: Gs ? ws.from : ss.pos,
        validFor: Jw
      }
    }
    const bw = fs.i.define({
        name: "javascript",
        parser: as.configure({
          props: [fs.M.add({
            IfStatement: (0, fs.o)({
              except: /^\s*({|else\b)/
            }),
            TryStatement: (0, fs.o)({
              except: /^\s*({|catch\b|finally\b)/
            }),
            LabeledStatement: fs.w,
            SwitchBody: ss => {
              let ws = ss.textAfter,
                Gs = /^\s*\}/.test(ws),
                us = /^\s*(case|default)\b/.test(ws);
              return ss.baseIndent + (Gs ? 0 : us ? 1 : 2) * ss.unit
            },
            Block: (0, fs.v)({
              closing: "}"
            }),
            ArrowFunction: ss => ss.baseIndent + ss.unit,
            "TemplateString BlockComment": () => null,
            "Statement Property": (0, fs.o)({
              except: /^\s*{/
            }),
            JSXElement(ss) {
              let ws = /^\s*<\//.test(ss.textAfter);
              return ss.lineIndent(ss.node.from) + (ws ? 0 : ss.unit)
            },
            JSXEscape(ss) {
              let ws = /\s*\}/.test(ss.textAfter);
              return ss.lineIndent(ss.node.from) + (ws ? 0 : ss.unit)
            },
            "JSXOpenTag JSXSelfClosingTag": ss => ss.column(ss.node.from) + ss.unit
          }), fs.F.add({
            "Block ClassBody SwitchBody EnumBody ObjectExpression ArrayExpression ObjectType": fs.z,
            BlockComment: ss => ({
              from: ss.from + 2,
              to: ss.to - 2
            }),
            JSXElement(ss) {
              let ws = ss.firstChild;
              if (!ws || "JSXSelfClosingTag" == ws.name) return null;
              let Gs = ss.lastChild;
              return {
                from: ws.to,
                to: Gs.type.isError ? ss.to : Gs.from
              }
            },
            "JSXSelfClosingTag JSXOpenTag"(ss) {
              var ws;
              let Gs = null === (ws = ss.firstChild) || void 0 === ws ? void 0 : ws.nextSibling,
                us = ss.lastChild;
              return !Gs || Gs.type.isError ? null : {
                from: Gs.to,
                to: us.type.isError ? ss.to : us.from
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
      ow = {
        test: ss => /^JSX/.test(ss.name),
        facet: (0, fs.s)({
          commentTokens: {
            block: {
              open: "{/*",
              close: "*/}"
            }
          }
        })
      },
      Zw = bw.configure({
        dialect: "ts"
      }, "typescript"),
      Uw = bw.configure({
        dialect: "jsx",
        props: [fs.V.add((ss => ss.isTop ? [ow] : void 0))]
      }),
      Pw = bw.configure({
        dialect: "jsx ts",
        props: [fs.V.add((ss => ss.isTop ? [ow] : void 0))]
      }, "typescript");
    let xw = ss => ({
      label: ss,
      type: "keyword"
    });
    const qw = "break case const continue default delete export extends false finally in instanceof let new return static super switch this throw true typeof var yield".split(" ").map(xw),
      kw = qw.concat(["declare", "implements", "private", "protected", "public"].map(xw));

    function Qw() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        ws = ss.jsx ? ss.typescript ? Pw : Uw : ss.typescript ? Zw : bw,
        Gs = ss.typescript ? is.concat(kw) : ds.concat(qw);
      return new fs.k(ws, [bw.data.of({
        autocomplete: (0, As.q)(Kw, (0, As.l)(Gs))
      }), bw.data.of({
        autocomplete: jw
      }), ss.jsx ? Cw : []])
    }

    function Mw(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ss.length;
      for (let us = null === ws || void 0 === ws ? void 0 : ws.firstChild; us; us = us.nextSibling)
        if ("JSXIdentifier" == us.name || "JSXBuiltin" == us.name || "JSXNamespacedName" == us.name || "JSXMemberExpression" == us.name) return ss.sliceString(us.from, Math.min(us.to, Gs));
      return ""
    }
    const lw = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      Cw = Xs.g.inputHandler.of(((ss, ws, Gs, us, ns) => {
        if ((lw ? ss.composing : ss.compositionStarted) || ss.state.readOnly || ws != Gs || ">" != us && "/" != us || !bw.isActiveAt(ss.state, ws, -1)) return !1;
        let cs = ns(),
          {
            state: Es
          } = cs,
          Ks = Es.changeByRange((ss => {
            var ws;
            let Gs, {
                head: ns
              } = ss,
              cs = (0, fs.cb)(Es).resolveInner(ns - 1, -1);
            if ("JSXStartTag" == cs.name && (cs = cs.parent), Es.doc.sliceString(ns - 1, ns) != us || "JSXAttributeValue" == cs.name && cs.to > ns);
            else {
              if (">" == us && "JSXFragmentTag" == cs.name) return {
                range: ss,
                changes: {
                  from: ns,
                  insert: "</>"
                }
              };
              if ("/" == us && "JSXStartCloseTag" == cs.name) {
                let ss = cs.parent,
                  us = ss.parent;
                if (us && ss.from == ns - 2 && ((Gs = Mw(Es.doc, us.firstChild, ns)) || "JSXFragmentTag" == (null === (ws = us.firstChild) || void 0 === ws ? void 0 : ws.name))) {
                  let ss = `${Gs}>`;
                  return {
                    range: Ns.k.cursor(ns + ss.length, -1),
                    changes: {
                      from: ns,
                      insert: ss
                    }
                  }
                }
              } else if (">" == us) {
                let ws = function(ss) {
                  for (;;) {
                    if ("JSXOpenTag" == ss.name || "JSXSelfClosingTag" == ss.name || "JSXFragmentTag" == ss.name) return ss;
                    if ("JSXEscape" == ss.name || !ss.parent) return null;
                    ss = ss.parent
                  }
                }(cs);
                if (ws && "JSXOpenTag" == ws.name && !/^\/?>|^<\//.test(Es.doc.sliceString(ns, ns + 2)) && (Gs = Mw(Es.doc, ws, ns))) return {
                  range: ss,
                  changes: {
                    from: ns,
                    insert: `</${Gs}>`
                  }
                }
              }
            }
            return {
              range: ss
            }
          }));
        return !Ks.changes.empty && (ss.dispatch([cs, Es.update(Ks, {
          userEvent: "input.complete",
          scrollIntoView: !0
        })]), !0)
      }))
  },
  57070: (ss, ws, Gs) => {
    Gs.d(ws, {
      D: () => Zw,
      F: () => As,
      H: () => Ms,
      J: () => Bs,
      L: () => Ts,
      M: () => Ss,
      Q: () => Ns,
      R: () => Hs,
      S: () => es,
      T: () => Yw,
      V: () => Us,
      W: () => Fw,
      _: () => Qs,
      cb: () => ks,
      e: () => gw,
      f: () => hs,
      i: () => qs,
      k: () => Os,
      m: () => Vw,
      o: () => as,
      r: () => Iw,
      s: () => Zs,
      v: () => ps,
      w: () => Ys,
      y: () => Cw,
      z: () => ds
    });
    var us, ns = Gs(57079),
      cs = Gs(57041),
      Es = Gs(57050),
      Ks = Gs(57081),
      bs = Gs(57055);
    const os = new ns.g;

    function Zs(ss) {
      return cs.q.define({
        combine: ss ? ws => ws.concat(ss) : void 0
      })
    }
    const Us = new ns.g;
    class Ps {
      constructor(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this.data = ss, this.name = us, cs.n.prototype.hasOwnProperty("tree") || Object.defineProperty(cs.n.prototype, "tree", {
          get() {
            return ks(this)
          }
        }), this.parser = ws, this.extension = [zs.of(this), cs.n.languageData.of(((ss, ws, Gs) => {
          let us = xs(ss, ws, Gs),
            ns = us.type.prop(os);
          if (!ns) return [];
          let cs = ss.facet(ns),
            Es = us.type.prop(Us);
          if (Es) {
            let ns = us.resolve(ws - us.from, Gs);
            for (let ws of Es)
              if (ws.test(ns, ss)) {
                let Gs = ss.facet(ws.facet);
                return "replace" == ws.type ? Gs : Gs.concat(cs)
              }
          }
          return cs
        }))].concat(Gs)
      }
      isActiveAt(ss, ws) {
        return xs(ss, ws, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1).type.prop(os) == this.data
      }
      findRegions(ss) {
        let ws = ss.facet(zs);
        if ((null === ws || void 0 === ws ? void 0 : ws.data) == this.data) return [{
          from: 0,
          to: ss.doc.length
        }];
        if (!ws || !ws.allowsNesting) return [];
        let Gs = [],
          us = (ss, ws) => {
            if (ss.prop(os) == this.data) return void Gs.push({
              from: ws,
              to: ws + ss.length
            });
            let cs = ss.prop(ns.g.mounted);
            if (cs) {
              if (cs.tree.prop(os) == this.data) {
                if (cs.overlay)
                  for (let ss of cs.overlay) Gs.push({
                    from: ss.from + ws,
                    to: ss.to + ws
                  });
                else Gs.push({
                  from: ws,
                  to: ws + ss.length
                });
                return
              }
              if (cs.overlay) {
                let ss = Gs.length;
                if (us(cs.tree, cs.overlay[0].from + ws), Gs.length > ss) return
              }
            }
            for (let Gs = 0; Gs < ss.children.length; Gs++) {
              let cs = ss.children[Gs];
              cs instanceof ns.u && us(cs, ss.positions[Gs] + ws)
            }
          };
        return us(ks(ss), 0), Gs
      }
      get allowsNesting() {
        return !0
      }
    }

    function xs(ss, ws, Gs) {
      let us = ss.facet(zs),
        cs = ks(ss).topNode;
      if (!us || us.allowsNesting)
        for (let Es = cs; Es; Es = Es.enter(ws, Gs, ns.d.ExcludeBuffers | ns.d.EnterBracketed)) Es.type.isTop && (cs = Es);
      return cs
    }
    Ps.setState = cs.C.define();
    class qs extends Ps {
      constructor(ss, ws, Gs) {
        super(ss, ws, [], Gs), this.parser = ws
      }
      static define(ss) {
        let ws = Zs(ss.languageData);
        return new qs(ws, ss.parser.configure({
          props: [os.add((ss => ss.isTop ? ws : void 0))]
        }), ss.name)
      }
      configure(ss, ws) {
        return new qs(this.data, this.parser.configure(ss), ws || this.name)
      }
      get allowsNesting() {
        return this.parser.hasWrappers()
      }
    }

    function ks(ss) {
      let ws = ss.field(Ps.state, !1);
      return ws ? ws.tree : ns.u.empty
    }

    function Qs(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss.doc.length;
      var Gs;
      return (null === (Gs = ss.field(Ps.state, !1)) || void 0 === Gs ? void 0 : Gs.context.isDone(ws)) || !1
    }

    function Ms(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss.viewport.to,
        Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        us = function(ss, ws) {
          let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
          var us;
          let ns = null === (us = ss.field(Ps.state, !1)) || void 0 === us ? void 0 : us.context;
          if (!ns) return null;
          let cs = ns.viewport;
          ns.updateViewport({
            from: 0,
            to: ws
          });
          let Es = ns.isDone(ws) || ns.work(Gs, ws) ? ns.tree : null;
          return ns.updateViewport(cs), Es
        }(ss.state, ws, Gs);
      return us != ks(ss.state) && ss.dispatch({}), !!us
    }
    class ls {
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
      read(ss, ws) {
        let Gs = this.cursorPos - this.string.length;
        return ss < Gs || ws >= this.cursorPos ? this.doc.sliceString(ss, ws) : this.string.slice(ss - Gs, ws - Gs)
      }
    }
    let Cs = null;
    class ms {
      constructor(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          us = arguments.length > 3 ? arguments[3] : void 0,
          ns = arguments.length > 4 ? arguments[4] : void 0,
          cs = arguments.length > 5 ? arguments[5] : void 0,
          Es = arguments.length > 6 ? arguments[6] : void 0,
          Ks = arguments.length > 7 ? arguments[7] : void 0;
        this.parser = ss, this.state = ws, this.fragments = Gs, this.tree = us, this.treeLen = ns, this.viewport = cs, this.skipped = Es, this.scheduleOn = Ks, this.parse = null, this.tempSkipped = []
      }
      static create(ss, ws, Gs) {
        return new ms(ss, ws, [], ns.u.empty, 0, Gs, [], null)
      }
      startParse() {
        return this.parser.startParse(new ls(this.state.doc), this.fragments)
      }
      work(ss, ws) {
        return null != ws && ws >= this.state.doc.length && (ws = void 0), this.tree != ns.u.empty && this.isDone(null !== ws && void 0 !== ws ? ws : this.state.doc.length) ? (this.takeTree(), !0) : this.withContext((() => {
          var Gs;
          if ("number" == typeof ss) {
            let ws = Date.now() + ss;
            ss = () => Date.now() > ws
          }
          for (this.parse || (this.parse = this.startParse()), null != ws && (null == this.parse.stoppedAt || this.parse.stoppedAt > ws) && ws < this.state.doc.length && this.parse.stopAt(ws);;) {
            let us = this.parse.advance();
            if (us) {
              if (this.fragments = this.withoutTempSkipped(ns.s.addTree(us, this.fragments, null != this.parse.stoppedAt)), this.treeLen = null !== (Gs = this.parse.stoppedAt) && void 0 !== Gs ? Gs : this.state.doc.length, this.tree = us, this.parse = null, !(this.treeLen < (null !== ws && void 0 !== ws ? ws : this.state.doc.length))) return !0;
              this.parse = this.startParse()
            }
            if (ss()) return !1
          }
        }))
      }
      takeTree() {
        let ss, ws;
        this.parse && (ss = this.parse.parsedPos) >= this.treeLen && ((null == this.parse.stoppedAt || this.parse.stoppedAt > ss) && this.parse.stopAt(ss), this.withContext((() => {
          for (; !(ws = this.parse.advance()););
        })), this.treeLen = ss, this.tree = ws, this.fragments = this.withoutTempSkipped(ns.s.addTree(this.tree, this.fragments, !0)), this.parse = null)
      }
      withContext(ss) {
        let ws = Cs;
        Cs = this;
        try {
          return ss()
        } finally {
          Cs = ws
        }
      }
      withoutTempSkipped(ss) {
        for (let ws; ws = this.tempSkipped.pop();) ss = gs(ss, ws.from, ws.to);
        return ss
      }
      changes(ss, ws) {
        let {
          fragments: Gs,
          tree: us,
          treeLen: cs,
          viewport: Es,
          skipped: Ks
        } = this;
        if (this.takeTree(), !ss.empty) {
          let ws = [];
          if (ss.iterChangedRanges(((ss, Gs, us, ns) => ws.push({
              fromA: ss,
              toA: Gs,
              fromB: us,
              toB: ns
            }))), Gs = ns.s.applyChanges(Gs, ws), us = ns.u.empty, cs = 0, Es = {
              from: ss.mapPos(Es.from, -1),
              to: ss.mapPos(Es.to, 1)
            }, this.skipped.length) {
            Ks = [];
            for (let ws of this.skipped) {
              let Gs = ss.mapPos(ws.from, 1),
                us = ss.mapPos(ws.to, -1);
              Gs < us && Ks.push({
                from: Gs,
                to: us
              })
            }
          }
        }
        return new ms(this.parser, ws, Gs, us, cs, Es, Ks, this.scheduleOn)
      }
      updateViewport(ss) {
        if (this.viewport.from == ss.from && this.viewport.to == ss.to) return !1;
        this.viewport = ss;
        let ws = this.skipped.length;
        for (let Gs = 0; Gs < this.skipped.length; Gs++) {
          let {
            from: ws,
            to: us
          } = this.skipped[Gs];
          ws < ss.to && us > ss.from && (this.fragments = gs(this.fragments, ws, us), this.skipped.splice(Gs--, 1))
        }
        return !(this.skipped.length >= ws) && (this.reset(), !0)
      }
      reset() {
        this.parse && (this.takeTree(), this.parse = null)
      }
      skipUntilInView(ss, ws) {
        this.skipped.push({
          from: ss,
          to: ws
        })
      }
      static getSkippingParser(ss) {
        return new class extends ns.q {
          createParse(ws, Gs, us) {
            let cs = us[0].from,
              Es = us[us.length - 1].to;
            return {
              parsedPos: cs,
              advance() {
                let ws = Cs;
                if (ws) {
                  for (let ss of us) ws.tempSkipped.push(ss);
                  ss && (ws.scheduleOn = ws.scheduleOn ? Promise.all([ws.scheduleOn, ss]) : ss)
                }
                return this.parsedPos = Es, new ns.u(ns.l.none, [], [], Es - cs)
              },
              stoppedAt: null,
              stopAt() {}
            }
          }
        }
      }
      isDone(ss) {
        ss = Math.min(ss, this.state.doc.length);
        let ws = this.fragments;
        return this.treeLen >= ss && ws.length && 0 == ws[0].from && ws[0].to >= ss
      }
      static get() {
        return Cs
      }
    }

    function gs(ss, ws, Gs) {
      return ns.s.applyChanges(ss, [{
        fromA: ws,
        toA: Gs,
        fromB: ws,
        toB: Gs
      }])
    }
    class rs {
      constructor(ss) {
        this.context = ss, this.tree = ss.tree
      }
      apply(ss) {
        if (!ss.docChanged && this.tree == this.context.tree) return this;
        let ws = this.context.changes(ss.changes, ss.state),
          Gs = this.context.treeLen == ss.startState.doc.length ? void 0 : Math.max(ss.changes.mapPos(this.context.treeLen), ws.viewport.to);
        return ws.work(20, Gs) || ws.takeTree(), new rs(ws)
      }
      static init(ss) {
        let ws = Math.min(3e3, ss.doc.length),
          Gs = ms.create(ss.facet(zs).parser, ss, {
            from: 0,
            to: ws
          });
        return Gs.work(20, ws) || Gs.takeTree(), new rs(Gs)
      }
    }
    Ps.state = cs.G.define({
      create: rs.init,
      update(ss, ws) {
        for (let Gs of ws.effects)
          if (Gs.is(Ps.setState)) return Gs.value;
        return ws.startState.facet(zs) != ws.state.facet(zs) ? rs.init(ws.state) : ss.apply(ws)
      }
    });
    let Ds = ss => {
      let ws = setTimeout((() => ss()), 500);
      return () => clearTimeout(ws)
    };
    "undefined" != typeof requestIdleCallback && (Ds = ss => {
      let ws = -1,
        Gs = setTimeout((() => {
          ws = requestIdleCallback(ss, {
            timeout: 400
          })
        }), 100);
      return () => ws < 0 ? clearTimeout(Gs) : cancelIdleCallback(ws)
    });
    const ys = "undefined" != typeof navigator && (null === (us = navigator.scheduling) || void 0 === us ? void 0 : us.isInputPending) ? () => navigator.scheduling.isInputPending() : null,
      Fs = Es.o.fromClass(class {
        constructor(ss) {
          this.view = ss, this.working = null, this.workScheduled = 0, this.chunkEnd = -1, this.chunkBudget = -1, this.work = this.work.bind(this), this.scheduleWork()
        }
        update(ss) {
          let ws = this.view.state.field(Ps.state).context;
          (ws.updateViewport(ss.view.viewport) || this.view.viewport.to > ws.treeLen) && this.scheduleWork(), (ss.docChanged || ss.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()), this.checkAsyncSchedule(ws)
        }
        scheduleWork() {
          if (this.working) return;
          let {
            state: ss
          } = this.view, ws = ss.field(Ps.state);
          ws.tree == ws.context.tree && ws.context.isDone(ss.doc.length) || (this.working = Ds(this.work))
        }
        work(ss) {
          this.working = null;
          let ws = Date.now();
          if (this.chunkEnd < ws && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = ws + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0) return;
          let {
            state: Gs,
            viewport: {
              to: us
            }
          } = this.view, ns = Gs.field(Ps.state);
          if (ns.tree == ns.context.tree && ns.context.isDone(us + 1e5)) return;
          let cs = Date.now() + Math.min(this.chunkBudget, 100, ss && !ys ? Math.max(25, ss.timeRemaining() - 5) : 1e9),
            Es = ns.context.treeLen < us && Gs.doc.length > us + 1e3,
            Ks = ns.context.work((() => ys && ys() || Date.now() > cs), us + (Es ? 0 : 1e5));
          this.chunkBudget -= Date.now() - ws, (Ks || this.chunkBudget <= 0) && (ns.context.takeTree(), this.view.dispatch({
            effects: Ps.setState.of(new rs(ns.context))
          })), this.chunkBudget > 0 && (!Ks || Es) && this.scheduleWork(), this.checkAsyncSchedule(ns.context)
        }
        checkAsyncSchedule(ss) {
          ss.scheduleOn && (this.workScheduled++, ss.scheduleOn.then((() => this.scheduleWork())).catch((ss => (0, Es.ab)(this.view.state, ss))).then((() => this.workScheduled--)), ss.scheduleOn = null)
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
      zs = cs.q.define({
        combine: ss => ss.length ? ss[0] : null,
        enables: ss => [Ps.state, Fs, Es.g.contentAttributes.compute([ss], (ws => {
          let Gs = ws.facet(ss);
          return Gs && Gs.name ? {
            "data-language": Gs.name
          } : {}
        }))]
      });
    class Os {
      constructor(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        this.language = ss, this.support = ws, this.extension = [ss, ws]
      }
    }
    const Is = cs.q.define(),
      es = cs.q.define({
        combine: ss => {
          if (!ss.length) return "  ";
          let ws = ss[0];
          if (!ws || /\S/.test(ws) || Array.from(ws).some((ss => ss != ws[0]))) throw new Error("Invalid indent unit: " + JSON.stringify(ss[0]));
          return ws
        }
      });

    function Bs(ss) {
      let ws = ss.facet(es);
      return 9 == ws.charCodeAt(0) ? ss.tabSize * ws.length : ws.length
    }

    function Hs(ss, ws) {
      let Gs = "",
        us = ss.tabSize,
        ns = ss.facet(es)[0];
      if ("\t" == ns) {
        for (; ws >= us;) Gs += "\t", ws -= us;
        ns = " "
      }
      for (let cs = 0; cs < ws; cs++) Gs += ns;
      return Gs
    }

    function Ts(ss, ws) {
      ss instanceof cs.n && (ss = new hs(ss));
      for (let us of ss.state.facet(Is)) {
        let Gs = us(ss, ws);
        if (void 0 !== Gs) return Gs
      }
      let Gs = ks(ss.state);
      return Gs.length >= ws ? function(ss, ws, Gs) {
        let us = ws.resolveStack(Gs),
          ns = ws.resolveInner(Gs, -1).resolve(Gs, 0).enterUnfinishedNodesBefore(Gs);
        if (ns != us.node) {
          let ss = [];
          for (let ws = ns; ws && !(ws.from < us.node.from || ws.to > us.node.to || ws.from == us.node.from && ws.type == us.node.type); ws = ws.parent) ss.push(ws);
          for (let ws = ss.length - 1; ws >= 0; ws--) us = {
            node: ss[ws],
            next: us
          }
        }
        return ts(us, ss, Gs)
      }(ss, Gs, ws) : null
    }
    class hs {
      constructor(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.state = ss, this.options = ws, this.unit = Bs(ss)
      }
      lineAt(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Gs = this.state.doc.lineAt(ss),
          {
            simulateBreak: us,
            simulateDoubleBreak: ns
          } = this.options;
        return null != us && us >= Gs.from && us <= Gs.to ? ns && us == ss ? {
          text: "",
          from: ss
        } : (ws < 0 ? us < ss : us <= ss) ? {
          text: Gs.text.slice(us - Gs.from),
          from: us
        } : {
          text: Gs.text.slice(0, us - Gs.from),
          from: Gs.from
        } : Gs
      }
      textAfterPos(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        if (this.options.simulateDoubleBreak && ss == this.options.simulateBreak) return "";
        let {
          text: Gs,
          from: us
        } = this.lineAt(ss, ws);
        return Gs.slice(ss - us, Math.min(Gs.length, ss + 100 - us))
      }
      column(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: Gs,
            from: us
          } = this.lineAt(ss, ws),
          ns = this.countColumn(Gs, ss - us),
          cs = this.options.overrideIndentation ? this.options.overrideIndentation(us) : -1;
        return cs > -1 && (ns += cs - this.countColumn(Gs, Gs.search(/\S|$/))), ns
      }
      countColumn(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss.length;
        return (0, cs.Z)(ss, this.state.tabSize, ws)
      }
      lineIndent(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: Gs,
            from: us
          } = this.lineAt(ss, ws),
          ns = this.options.overrideIndentation;
        if (ns) {
          let ss = ns(us);
          if (ss > -1) return ss
        }
        return this.countColumn(Gs, Gs.search(/\S|$/))
      }
      get simulatedBreak() {
        return this.options.simulateBreak || null
      }
    }
    const Ss = new ns.g;

    function ts(ss, ws, Gs) {
      for (let us = ss; us; us = us.next) {
        let ss = Rs(us.node);
        if (ss) return ss(Vs.create(ws, Gs, us))
      }
      return 0
    }

    function Rs(ss) {
      let ws = ss.type.prop(Ss);
      if (ws) return ws;
      let Gs, us = ss.firstChild;
      if (us && (Gs = us.type.prop(ns.g.closedBy))) {
        let ws = ss.lastChild,
          us = ws && Gs.indexOf(ws.name) > -1;
        return ss => vs(ss, !0, 1, void 0, us && ! function(ss) {
          return ss.pos == ss.options.simulateBreak && ss.options.simulateDoubleBreak
        }(ss) ? ws.from : void 0)
      }
      return null == ss.parent ? Ws : null
    }

    function Ws() {
      return 0
    }
    class Vs extends hs {
      constructor(ss, ws, Gs) {
        super(ss.state, ss.options), this.base = ss, this.pos = ws, this.context = Gs
      }
      get node() {
        return this.context.node
      }
      static create(ss, ws, Gs) {
        return new Vs(ss, ws, Gs)
      }
      get textAfter() {
        return this.textAfterPos(this.pos)
      }
      get baseIndent() {
        return this.baseIndentFor(this.node)
      }
      baseIndentFor(ss) {
        let ws = this.state.doc.lineAt(ss.from);
        for (;;) {
          let Gs = ss.resolve(ws.from);
          for (; Gs.parent && Gs.parent.from == Gs.from;) Gs = Gs.parent;
          if (Ls(Gs, ss)) break;
          ws = this.state.doc.lineAt(Gs.from)
        }
        return this.lineIndent(ws.from)
      }
      continue () {
        return ts(this.context.next, this.base, this.pos)
      }
    }

    function Ls(ss, ws) {
      for (let Gs = ws; Gs; Gs = Gs.parent)
        if (ss == Gs) return !0;
      return !1
    }

    function ps(ss) {
      let {
        closing: ws,
        align: Gs = !0,
        units: us = 1
      } = ss;
      return ss => vs(ss, Gs, us, ws)
    }

    function vs(ss, ws, Gs, us, ns) {
      let cs = ss.textAfter,
        Es = cs.match(/^\s*/)[0].length,
        Ks = us && cs.slice(Es, Es + us.length) == us || ns == ss.pos + Es,
        bs = ws ? function(ss) {
          let ws = ss.node,
            Gs = ws.childAfter(ws.from),
            us = ws.lastChild;
          if (!Gs) return null;
          let ns = ss.options.simulateBreak,
            cs = ss.state.doc.lineAt(Gs.from),
            Es = null == ns || ns <= cs.from ? cs.to : Math.min(cs.to, ns);
          for (let Ks = Gs.to;;) {
            let ss = ws.childAfter(Ks);
            if (!ss || ss == us) return null;
            if (!ss.type.isSkipped) {
              if (ss.from >= Es) return null;
              let ws = /^ */.exec(cs.text.slice(Gs.to - cs.from))[0].length;
              return {
                from: Gs.from,
                to: Gs.to + ws
              }
            }
            Ks = ss.to
          }
        }(ss) : null;
      return bs ? Ks ? ss.column(bs.from) : ss.column(bs.to) : ss.baseIndent + (Ks ? 0 : ss.unit * Gs)
    }
    const Ys = ss => ss.baseIndent;

    function as() {
      let {
        except: ss,
        units: ws = 1
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return Gs => {
        let us = ss && ss.test(Gs.textAfter);
        return Gs.baseIndent + (us ? 0 : ws * Gs.unit)
      }
    }
    const fs = 200;

    function Ns() {
      return cs.n.transactionFilter.of((ss => {
        if (!ss.docChanged || !ss.isUserEvent("input.type") && !ss.isUserEvent("input.complete")) return ss;
        let ws = ss.startState.languageDataAt("indentOnInput", ss.startState.selection.main.head);
        if (!ws.length) return ss;
        let Gs = ss.newDoc,
          {
            head: us
          } = ss.newSelection.main,
          ns = Gs.lineAt(us);
        if (us > ns.from + fs) return ss;
        let cs = Gs.sliceString(ns.from, us);
        if (!ws.some((ss => ss.test(cs)))) return ss;
        let {
          state: Es
        } = ss, Ks = -1, bs = [];
        for (let {
            head: os
          }
          of Es.selection.Sq) {
          let ss = Es.doc.lineAt(os);
          if (ss.from == Ks) continue;
          Ks = ss.from;
          let ws = Ts(Es, ss.from);
          if (null == ws) continue;
          let Gs = /^\s*/.exec(ss.text)[0],
            us = Hs(Es, ws);
          Gs != us && bs.push({
            from: ss.from,
            to: ss.from + Gs.length,
            insert: us
          })
        }
        return bs.length ? [ss, {
          changes: bs,
          sequential: !0
        }] : ss
      }))
    }
    const Xs = cs.q.define(),
      As = new ns.g;

    function ds(ss) {
      let ws = ss.firstChild,
        Gs = ss.lastChild;
      return ws && ws.to < Gs.from ? {
        from: ws.to,
        to: Gs.type.isError ? ss.to : Gs.from
      } : null
    }

    function is(ss) {
      let ws = ss.lastChild;
      return ws && ws.to == ss.to && ws.type.isError
    }

    function sw(ss, ws, Gs) {
      for (let us of ss.facet(Xs)) {
        let ns = us(ss, ws, Gs);
        if (ns) return ns
      }
      return function(ss, ws, Gs) {
        let us = ks(ss);
        if (us.length < Gs) return null;
        let ns = null;
        for (let cs = us.resolveStack(Gs, 1); cs; cs = cs.next) {
          let Es = cs.node;
          if (Es.to <= Gs || Es.from > Gs) continue;
          if (ns && Es.from < ws) break;
          let Ks = Es.type.prop(As);
          if (Ks && (Es.to < us.length - 50 || us.length == ss.doc.length || !is(Es))) {
            let us = Ks(Es, ss);
            us && us.from <= Gs && us.from >= ws && us.to > Gs && (ns = us)
          }
        }
        return ns
      }(ss, ws, Gs)
    }

    function ww(ss, ws) {
      let Gs = ws.mapPos(ss.from, 1),
        us = ws.mapPos(ss.to, -1);
      return Gs >= us ? void 0 : {
        from: Gs,
        to: us
      }
    }
    const Gw = cs.C.define({
        map: ww
      }),
      uw = cs.C.define({
        map: ww
      });

    function nw(ss) {
      let ws = [];
      for (let {
          head: Gs
        }
        of ss.state.selection.Sq) ws.some((ss => ss.from <= Gs && ss.to >= Gs)) || ws.push(ss.lineBlockAt(Gs));
      return ws
    }
    const Ew = cs.G.define({
      create: () => Es.d.none,
      update(ss, ws) {
        ws.isUserEvent("delete") && ws.changes.iterChangedRanges(((ws, Gs) => ss = Jw(ss, ws, Gs))), ss = ss.map(ws.changes);
        for (let Gs of ws.effects)
          if (Gs.is(Gw) && !jw(ss, Gs.value.from, Gs.value.to)) {
            let {
              preparePlaceholder: us
            } = ws.state.facet(Pw), ns = us ? Es.d.replace({
              widget: new Qw(us(ws.state, Gs.value))
            }) : kw;
            ss = ss.update({
              add: [ns.range(Gs.value.from, Gs.value.to)]
            })
          } else Gs.is(uw) && (ss = ss.update({
            filter: (ss, ws) => Gs.value.from != ss || Gs.value.to != ws,
            filterFrom: Gs.value.from,
            filterTo: Gs.value.to
          }));
        return ws.selection && (ss = Jw(ss, ws.selection.main.head)), ss
      },
      provide: ss => Es.g.zw.from(ss),
      toJSON(ss, ws) {
        let Gs = [];
        return ss.between(0, ws.doc.length, ((ss, ws) => {
          Gs.push(ss, ws)
        })), Gs
      },
      fromJSON(ss) {
        if (!Array.isArray(ss) || ss.length % 2) throw new RangeError("Invalid JSON for fold state");
        let ws = [];
        for (let Gs = 0; Gs < ss.length;) {
          let us = ss[Gs++],
            ns = ss[Gs++];
          if ("number" != typeof us || "number" != typeof ns) throw new RangeError("Invalid JSON for fold state");
          ws.push(kw.range(us, ns))
        }
        return Es.d.set(ws, !0)
      }
    });

    function Jw(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ws,
        us = !1;
      return ss.between(ws, Gs, ((ss, ns) => {
        ss < Gs && ns > ws && (us = !0)
      })), us ? ss.update({
        filterFrom: ws,
        filterTo: Gs,
        filter: (ss, us) => ss >= Gs || us <= ws
      }) : ss
    }

    function Kw(ss, ws, Gs) {
      var us;
      let ns = null;
      return null === (us = ss.field(Ew, !1)) || void 0 === us || us.between(ws, Gs, ((ss, ws) => {
        (!ns || ns.from > ss) && (ns = {
          from: ss,
          to: ws
        })
      })), ns
    }

    function jw(ss, ws, Gs) {
      let us = !1;
      return ss.between(ws, ws, ((ss, ns) => {
        ss == ws && ns == Gs && (us = !0)
      })), us
    }

    function bw(ss, ws) {
      return ss.field(Ew, !1) ? ws : ws.concat(cs.C.appendConfig.of(xw()))
    }

    function ow(ss, ws) {
      let Gs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
        us = ss.state.doc.lineAt(ws.from).number,
        ns = ss.state.doc.lineAt(ws.to).number;
      return Es.g.announce.of(`${ss.state.phrase(Gs?"Folded lines":"Unfolded lines")} ${us} ${ss.state.phrase("to")} ${ns}.`)
    }
    const Zw = [{
        key: "Ctrl-Shift-[",
        mac: "Cmd-Alt-[",
        run: ss => {
          for (let ws of nw(ss)) {
            let Gs = sw(ss.state, ws.from, ws.to);
            if (Gs) return ss.dispatch({
              effects: bw(ss.state, [Gw.of(Gs), ow(ss, Gs)])
            }), !0
          }
          return !1
        }
      }, {
        key: "Ctrl-Shift-]",
        mac: "Cmd-Alt-]",
        run: ss => {
          if (!ss.state.field(Ew, !1)) return !1;
          let ws = [];
          for (let Gs of nw(ss)) {
            let us = Kw(ss.state, Gs.from, Gs.to);
            us && ws.push(uw.of(us), ow(ss, us, !1))
          }
          return ws.length && ss.dispatch({
            effects: ws
          }), ws.length > 0
        }
      }, {
        key: "Ctrl-Alt-[",
        run: ss => {
          let {
            state: ws
          } = ss, Gs = [];
          for (let us = 0; us < ws.doc.length;) {
            let ns = ss.lineBlockAt(us),
              cs = sw(ws, ns.from, ns.to);
            cs && Gs.push(Gw.of(cs)), us = (cs ? ss.lineBlockAt(cs.to) : ns).to + 1
          }
          return Gs.length && ss.dispatch({
            effects: bw(ss.state, Gs)
          }), !!Gs.length
        }
      }, {
        key: "Ctrl-Alt-]",
        run: ss => {
          let ws = ss.state.field(Ew, !1);
          if (!ws || !ws.size) return !1;
          let Gs = [];
          return ws.between(0, ss.state.doc.length, ((ss, ws) => {
            Gs.push(uw.of({
              from: ss,
              to: ws
            }))
          })), ss.dispatch({
            effects: Gs
          }), !0
        }
      }],
      Uw = {
        placeholderDOM: null,
        preparePlaceholder: null,
        placeholderText: "\u2026"
      },
      Pw = cs.q.define({
        combine: ss => (0, cs.W)(ss, Uw)
      });

    function xw(ss) {
      let ws = [Ew, mw];
      return ss && ws.push(Pw.of(ss)), ws
    }

    function qw(ss, ws) {
      let {
        state: Gs
      } = ss, us = Gs.facet(Pw), ns = ws => {
        let Gs = ss.lineBlockAt(ss.posAtDOM(ws.target)),
          us = Kw(ss.state, Gs.from, Gs.to);
        us && ss.dispatch({
          effects: uw.of(us)
        }), ws.preventDefault()
      };
      if (us.placeholderDOM) return us.placeholderDOM(ss, ns, ws);
      let cs = document.createElement("span");
      return cs.textContent = us.placeholderText, cs.setAttribute("aria-label", Gs.phrase("folded code")), cs.title = Gs.phrase("unfold"), cs.className = "cm-foldPlaceholder", cs.onclick = ns, cs
    }
    const kw = Es.d.replace({
      widget: new class extends Es.p {
        toDOM(ss) {
          return qw(ss, null)
        }
      }
    });
    class Qw extends Es.p {
      constructor(ss) {
        super(), this.value = ss
      }
      eq(ss) {
        return this.value == ss.value
      }
      toDOM(ss) {
        return qw(ss, this.value)
      }
    }
    const Mw = {
      openText: "\u2304",
      closedText: "\u203a",
      markerDOM: null,
      domEventHandlers: {},
      foldingChanged: () => !1
    };
    class lw extends Es.k {
      constructor(ss, ws) {
        super(), this.config = ss, this.open = ws
      }
      eq(ss) {
        return this.config == ss.config && this.open == ss.open
      }
      toDOM(ss) {
        if (this.config.markerDOM) return this.config.markerDOM(this.open);
        let ws = document.createElement("span");
        return ws.textContent = this.open ? this.config.openText : this.config.closedText, ws.title = ss.state.phrase(this.open ? "Fold line" : "Unfold line"), ws
      }
    }

    function Cw() {
      let ss = {
          ...Mw,
          ...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
        },
        ws = new lw(ss, !0),
        Gs = new lw(ss, !1),
        us = Es.o.fromClass(class {
          constructor(ss) {
            this.from = ss.viewport.from, this.markers = this.buildMarkers(ss)
          }
          update(ws) {
            (ws.docChanged || ws.viewportChanged || ws.startState.facet(zs) != ws.state.facet(zs) || ws.startState.field(Ew, !1) != ws.state.field(Ew, !1) || ks(ws.startState) != ks(ws.state) || ss.foldingChanged(ws)) && (this.markers = this.buildMarkers(ws.view))
          }
          buildMarkers(ss) {
            let us = new cs.v;
            for (let ns of ss.viewportLineBlocks) {
              let cs = Kw(ss.state, ns.from, ns.to) ? Gs : sw(ss.state, ns.from, ns.to) ? ws : null;
              cs && us.add(ns.from, ns.from, cs)
            }
            return us.finish()
          }
        }),
        {
          domEventHandlers: ns
        } = ss;
      return [us, (0, Es.G)({
        class: "cm-foldGutter",
        markers(ss) {
          var ws;
          return (null === (ws = ss.plugin(us)) || void 0 === ws ? void 0 : ws.markers) || cs.z.empty
        },
        initialSpacer: () => new lw(ss, !1),
        domEventHandlers: {
          ...ns,
          click: (ss, ws, Gs) => {
            if (ns.click && ns.click(ss, ws, Gs)) return !0;
            let us = Kw(ss.state, ws.from, ws.to);
            if (us) return ss.dispatch({
              effects: uw.of(us)
            }), !0;
            let cs = sw(ss.state, ws.from, ws.to);
            return !!cs && (ss.dispatch({
              effects: Gw.of(cs)
            }), !0)
          }
        }
      }), xw()]
    }
    const mw = Es.g.baseTheme({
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
    class gw {
      constructor(ss, ws) {
        let Gs;

        function us(ss) {
          let ws = bs.c.newName();
          return (Gs || (Gs = Object.create(null)))["." + ws] = ss, ws
        }
        this.specs = ss;
        const ns = "string" == typeof ws.all ? ws.all : ws.all ? us(ws.all) : void 0,
          cs = ws.scope;
        this.scope = cs instanceof Ps ? ss => ss.prop(os) == cs.data : cs ? ss => ss == cs : void 0, this.style = (0, Ks.e)(ss.map((ss => ({
          tag: ss.tag,
          class: ss.class || us(Object.assign({}, ss, {
            tag: null
          }))
        }))), {
          all: ns
        }).style, this.module = Gs ? new bs.c(Gs) : null, this.themeType = ws.themeType
      }
      static define(ss, ws) {
        return new gw(ss, ws || {})
      }
    }
    const rw = cs.q.define(),
      Dw = cs.q.define({
        combine: ss => ss.length ? [ss[0]] : null
      });

    function yw(ss) {
      let ws = ss.facet(rw);
      return ws.length ? ws : ss.facet(Dw)
    }

    function Fw(ss, ws) {
      let Gs, us = [Ow];
      return ss instanceof gw && (ss.module && us.push(Es.g.styleModule.of(ss.module)), Gs = ss.themeType), (null === ws || void 0 === ws ? void 0 : ws.fallback) ? us.push(Dw.of(ss)) : Gs ? us.push(rw.computeN([Es.g.darkTheme], (ws => ws.facet(Es.g.darkTheme) == ("dark" == Gs) ? [ss] : []))) : us.push(rw.of(ss)), us
    }
    class zw {
      constructor(ss) {
        this.markCache = Object.create(null), this.tree = ks(ss.state), this.zw = this.buildDeco(ss, yw(ss.state)), this.decoratedTo = ss.viewport.to
      }
      update(ss) {
        let ws = ks(ss.state),
          Gs = yw(ss.state),
          us = Gs != yw(ss.startState),
          {
            viewport: ns
          } = ss.view,
          cs = ss.changes.mapPos(this.decoratedTo, 1);
        ws.length < ns.to && !us && ws.type == this.tree.type && cs >= ns.to ? (this.zw = this.zw.map(ss.changes), this.decoratedTo = cs) : (ws != this.tree || ss.viewportChanged || us) && (this.tree = ws, this.zw = this.buildDeco(ss.view, Gs), this.decoratedTo = ns.to)
      }
      buildDeco(ss, ws) {
        if (!ws || !this.tree.length) return Es.d.none;
        let Gs = new cs.v;
        for (let {
            from: us,
            to: ns
          }
          of ss.rus)(0, Ks.b)(this.tree, ws, ((ss, ws, us) => {
          Gs.add(ss, ws, this.markCache[us] || (this.markCache[us] = Es.d.mark({
            class: us
          })))
        }), us, ns);
        return Gs.finish()
      }
    }
    const Ow = cs.t.high(Es.o.fromClass(zw, {
        zw: ss => ss.zw
      })),
      Iw = gw.define([{
        tag: Ks.g.meta,
        color: "#404740"
      }, {
        tag: Ks.g.link,
        textDecoration: "underline"
      }, {
        tag: Ks.g.heading,
        textDecoration: "underline",
        fontWeight: "bold"
      }, {
        tag: Ks.g.emphasis,
        fontStyle: "italic"
      }, {
        tag: Ks.g.strong,
        fontWeight: "bold"
      }, {
        tag: Ks.g.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: Ks.g.keyword,
        color: "#708"
      }, {
        tag: [Ks.g.atom, Ks.g.bool, Ks.g.url, Ks.g.contentSeparator, Ks.g.labelName],
        color: "#219"
      }, {
        tag: [Ks.g.literal, Ks.g.inserted],
        color: "#164"
      }, {
        tag: [Ks.g.string, Ks.g.deleted],
        color: "#a11"
      }, {
        tag: [Ks.g.regexp, Ks.g.escape, Ks.g.special(Ks.g.string)],
        color: "#e40"
      }, {
        tag: Ks.g.definition(Ks.g.variableName),
        color: "#00f"
      }, {
        tag: Ks.g.local(Ks.g.variableName),
        color: "#30a"
      }, {
        tag: [Ks.g.typeName, Ks.g.namespace],
        color: "#085"
      }, {
        tag: Ks.g.className,
        color: "#167"
      }, {
        tag: [Ks.g.special(Ks.g.variableName), Ks.g.macroName],
        color: "#256"
      }, {
        tag: Ks.g.definition(Ks.g.propertyName),
        color: "#00c"
      }, {
        tag: Ks.g.comment,
        color: "#940"
      }, {
        tag: Ks.g.invalid,
        color: "#f00"
      }]),
      ew = Es.g.baseTheme({
        "&.cm-focused .cm-matchingBracket": {
          backgroundColor: "#328c8252"
        },
        "&.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#bb555544"
        }
      }),
      Bw = 1e4,
      Hw = "()[]{}",
      Tw = cs.q.define({
        combine: ss => (0, cs.W)(ss, {
          afterCursor: !0,
          brackets: Hw,
          maxScanDistance: Bw,
          renderMatch: tw
        })
      }),
      hw = Es.d.mark({
        class: "cm-matchingBracket"
      }),
      Sw = Es.d.mark({
        class: "cm-nonmatchingBracket"
      });

    function tw(ss) {
      let ws = [],
        Gs = ss.matched ? hw : Sw;
      return ws.push(Gs.range(ss.start.from, ss.start.to)), ss.end && ws.push(Gs.range(ss.end.from, ss.end.to)), ws
    }

    function Rw(ss) {
      let ws = [],
        Gs = ss.facet(Tw);
      for (let us of ss.selection.Sq) {
        if (!us.empty) continue;
        let ns = Yw(ss, us.head, -1, Gs) || us.head > 0 && Yw(ss, us.head - 1, 1, Gs) || Gs.afterCursor && (Yw(ss, us.head, 1, Gs) || us.head < ss.doc.length && Yw(ss, us.head + 1, -1, Gs));
        ns && (ws = ws.concat(Gs.renderMatch(ns, ss)))
      }
      return Es.d.set(ws, !0)
    }
    const Ww = [Es.o.fromClass(class {
      constructor(ss) {
        this.paused = !1, this.zw = Rw(ss.state)
      }
      update(ss) {
        (ss.docChanged || ss.selectionSet || this.paused) && (ss.view.composing ? (this.zw = this.zw.map(ss.changes), this.paused = !0) : (this.zw = Rw(ss.state), this.paused = !1))
      }
    }, {
      zw: ss => ss.zw
    }), ew];

    function Vw() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Tw.of(ss), Ww]
    }
    const Lw = new ns.g;

    function pw(ss, ws, Gs) {
      let us = ss.prop(ws < 0 ? ns.g.openedBy : ns.g.closedBy);
      if (us) return us;
      if (1 == ss.name.length) {
        let us = Gs.indexOf(ss.name);
        if (us > -1 && us % 2 == (ws < 0 ? 1 : 0)) return [Gs[us + ws]]
      }
      return null
    }

    function vw(ss) {
      let ws = ss.type.prop(Lw);
      return ws ? ws(ss.node) : ss
    }

    function Yw(ss, ws, Gs) {
      let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        ns = us.maxScanDistance || Bw,
        cs = us.brackets || Hw,
        Es = ks(ss),
        Ks = Es.resolveInner(ws, Gs);
      for (let bs = Ks; bs; bs = bs.parent) {
        let us = pw(bs.type, Gs, cs);
        if (us && bs.from < bs.to) {
          let ns = vw(bs);
          if (ns && (Gs > 0 ? ws >= ns.from && ws < ns.to : ws > ns.from && ws <= ns.to)) return aw(ss, ws, Gs, bs, ns, us, cs)
        }
      }
      return function(ss, ws, Gs, us, ns, cs, Es) {
        if (Gs < 0 ? !ws : ws == ss.doc.length) return null;
        let Ks = Gs < 0 ? ss.sliceDoc(ws - 1, ws) : ss.sliceDoc(ws, ws + 1),
          bs = Es.indexOf(Ks);
        if (bs < 0 || bs % 2 == 0 != Gs > 0) return null;
        let os = {
            from: Gs < 0 ? ws - 1 : ws,
            to: Gs > 0 ? ws + 1 : ws
          },
          Zs = ss.doc.iterRange(ws, Gs > 0 ? ss.doc.length : 0),
          Us = 0;
        for (let Ps = 0; !Zs.next().done && Ps <= cs;) {
          let ss = Zs.value;
          Gs < 0 && (Ps += ss.length);
          let cs = ws + Ps * Gs;
          for (let ws = Gs > 0 ? 0 : ss.length - 1, Ks = Gs > 0 ? ss.length : -1; ws != Ks; ws += Gs) {
            let Ks = Es.indexOf(ss[ws]);
            if (!(Ks < 0 || us.resolveInner(cs + ws, 1).type != ns))
              if (Ks % 2 == 0 == Gs > 0) Us++;
              else {
                if (1 == Us) return {
                  start: os,
                  end: {
                    from: cs + ws,
                    to: cs + ws + 1
                  },
                  matched: Ks >> 1 == bs >> 1
                };
                Us--
              }
          }
          Gs > 0 && (Ps += ss.length)
        }
        return Zs.done ? {
          start: os,
          matched: !1
        } : null
      }(ss, ws, Gs, Es, Ks.type, ns, cs)
    }

    function aw(ss, ws, Gs, us, ns, cs, Es) {
      let Ks = us.parent,
        bs = {
          from: ns.from,
          to: ns.to
        },
        os = 0,
        Zs = null === Ks || void 0 === Ks ? void 0 : Ks.cursor();
      if (Zs && (Gs < 0 ? Zs.childBefore(us.from) : Zs.childAfter(us.to)))
        do {
          if (Gs < 0 ? Zs.to <= us.from : Zs.from >= us.to) {
            if (0 == os && cs.indexOf(Zs.type.name) > -1 && Zs.from < Zs.to) {
              let ss = vw(Zs);
              return {
                start: bs,
                end: ss ? {
                  from: ss.from,
                  to: ss.to
                } : void 0,
                matched: !0
              }
            }
            if (pw(Zs.type, Gs, Es)) os++;
            else if (pw(Zs.type, -Gs, Es)) {
              if (0 == os) {
                let ss = vw(Zs);
                return {
                  start: bs,
                  end: ss && ss.from < ss.to ? {
                    from: ss.from,
                    to: ss.to
                  } : void 0,
                  matched: !1
                }
              }
              os--
            }
          }
        } while (Gs < 0 ? Zs.prevSibling() : Zs.nextSibling());
      return {
        start: bs,
        matched: !1
      }
    }
    const fw = Object.create(null),
      Nw = [ns.l.none],
      Xw = [],
      Aw = Object.create(null),
      dw = Object.create(null);
    for (let [wG, GG] of [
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
      ]) dw[wG] = sG(fw, GG);

    function iw(ss, ws) {
      Xw.indexOf(ss) > -1 || (Xw.push(ss), console.warn(ws))
    }

    function sG(ss, ws) {
      let Gs = [];
      for (let ns of ws.split(" ")) {
        let ws = [];
        for (let Gs of ns.split(".")) {
          let us = ss[Gs] || Ks.g[Gs];
          us ? "function" == typeof us ? ws.length ? ws = ws.map(us) : iw(Gs, `Modifier ${Gs} used at start of tag`) : ws.length ? iw(Gs, `Tag ${Gs} used as modifier`) : ws = Array.isArray(us) ? us : [us] : iw(Gs, `Unknown highlighting tag ${Gs}`)
        }
        for (let ss of ws) Gs.push(ss)
      }
      if (!Gs.length) return 0;
      let us = ws.replace(/ /g, "_"),
        cs = us + " " + Gs.map((ss => ss.id)),
        Es = Aw[cs];
      if (Es) return Es.id;
      let bs = Aw[cs] = ns.l.define({
        id: Nw.length,
        name: us,
        props: [(0, Ks.d)({
          [us]: Gs
        })]
      });
      return Nw.push(bs), bs.id
    }
    Es.e.RTL, Es.e.LTR
  },
  57105: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Cs,
      f: () => Ds
    });
    var us = Gs(57050),
      ns = Gs(57041),
      cs = Gs(57061);
    class Es {
      constructor(ss, ws, Gs) {
        this.from = ss, this.to = ws, this.diagnostic = Gs
      }
    }
    class Ks {
      constructor(ss, ws, Gs) {
        this.diagnostics = ss, this.panel = ws, this.selected = Gs
      }
      static init(ss, ws, Gs) {
        let cs = Gs.facet(gs).markerFilter;
        cs && (ss = cs(ss, Gs));
        let Es = ss.slice().sort(((ss, ws) => ss.from - ws.from || ss.to - ws.to)),
          os = new ns.v,
          Zs = [],
          Us = 0,
          Ps = Gs.doc.iter(),
          xs = 0,
          qs = Gs.doc.length;
        for (let ns = 0;;) {
          let ss, ws, Gs = ns == Es.length ? null : Es[ns];
          if (!Gs && !Zs.length) break;
          if (Zs.length) ss = Us, ws = Zs.reduce(((ss, ws) => Math.min(ss, ws.to)), Gs && Gs.from > ss ? Gs.from : 1e8);
          else {
            if (ss = Gs.from, ss > qs) break;
            ws = Gs.to, Zs.push(Gs), ns++
          }
          for (; ns < Es.length;) {
            let Gs = Es[ns];
            if (Gs.from != ss || !(Gs.to > Gs.from || Gs.to == ss)) {
              ws = Math.min(Gs.from, ws);
              break
            }
            Zs.push(Gs), ns++, ws = Math.min(Gs.to, ws)
          }
          ws = Math.min(ws, qs);
          let cs = !1;
          if (Zs.some((Gs => Gs.from == ss && (Gs.to == ws || ws == qs))) && (cs = ss == ws, !cs && ws - ss < 10)) {
            let Gs = ss - (xs + Ps.value.length);
            Gs > 0 && (Ps.next(Gs), xs = ss);
            for (let us = ss;;) {
              if (us >= ws) {
                cs = !0;
                break
              }
              if (!Ps.lineBreak && xs + Ps.value.length > us) break;
              us = xs + Ps.value.length, xs += Ps.value.length, Ps.next()
            }
          }
          let Ks = hs(Zs);
          if (cs) os.add(ss, ss, us.d.widget({
            widget: new zs(Ks),
            diagnostics: Zs.slice()
          }));
          else {
            let Gs = Zs.reduce(((ss, ws) => ws.markClass ? ss + " " + ws.markClass : ss), "");
            os.add(ss, ws, us.d.mark({
              class: "cm-lintRange cm-lintRange-" + Ks + Gs,
              diagnostics: Zs.slice(),
              inclusiveEnd: Zs.some((ss => ss.to > ws))
            }))
          }
          if (Us = ws, Us == qs) break;
          for (let us = 0; us < Zs.length; us++) Zs[us].to <= Us && Zs.splice(us--, 1)
        }
        let ks = os.finish();
        return new Ks(ks, ws, bs(ks))
      }
    }

    function bs(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        us = null;
      return ss.between(Gs, 1e9, ((ss, Gs, ns) => {
        let {
          spec: cs
        } = ns;
        if (!(ws && cs.diagnostics.indexOf(ws) < 0))
          if (us) {
            if (cs.diagnostics.indexOf(us.diagnostic) < 0) return !1;
            us = new Es(us.from, Gs, us.diagnostic)
          } else us = new Es(ss, Gs, ws || cs.diagnostics[0])
      })), us
    }

    function os(ss, ws) {
      let Gs = ws.pos,
        us = ws.end || Gs,
        ns = ss.state.facet(gs).hideOn(ss, Gs, us);
      if (null != ns) return ns;
      let cs = ss.startState.doc.lineAt(ws.pos);
      return !(!ss.effects.some((ss => ss.is(Us))) && !ss.changes.touchesRange(cs.from, Math.max(cs.to, us)))
    }

    function Zs(ss, ws) {
      return ss.field(qs, !1) ? ws : ws.concat(ns.C.appendConfig.of(Ss))
    }
    const Us = ns.C.define(),
      Ps = ns.C.define(),
      xs = ns.C.define(),
      qs = ns.G.define({
        create: () => new Ks(us.d.none, null, null),
        update(ss, ws) {
          if (ws.docChanged && ss.diagnostics.size) {
            let Gs = ss.diagnostics.map(ws.changes),
              us = null,
              ns = ss.panel;
            if (ss.selected) {
              let ns = ws.changes.mapPos(ss.selected.from, 1);
              us = bs(Gs, ss.selected.diagnostic, ns) || bs(Gs, null, ns)
            }!Gs.size && ns && ws.state.facet(gs).autoPanel && (ns = null), ss = new Ks(Gs, ns, us)
          }
          for (let Gs of ws.effects)
            if (Gs.is(Us)) {
              let us = ws.state.facet(gs).autoPanel ? Gs.value.length ? Is.open : null : ss.panel;
              ss = Ks.init(Gs.value, us, ws.state)
            } else Gs.is(Ps) ? ss = new Ks(ss.diagnostics, Gs.value ? Is.open : null, ss.selected) : Gs.is(xs) && (ss = new Ks(ss.diagnostics, ss.panel, Gs.value));
          return ss
        },
        provide: ss => [us.nb.from(ss, (ss => ss.panel)), us.g.zw.from(ss, (ss => ss.diagnostics))]
      });
    const ks = us.d.mark({
      class: "cm-lintRange cm-lintRange-active"
    });

    function Qs(ss, ws, Gs) {
      let us, {
          diagnostics: ns
        } = ss.state.field(qs),
        cs = -1,
        Es = -1;
      ns.between(ws - (Gs < 0 ? 1 : 0), ws + (Gs > 0 ? 1 : 0), ((ss, ns, Ks) => {
        let {
          spec: bs
        } = Ks;
        if (ws >= ss && ws <= ns && (ss == ns || (ws > ss || Gs > 0) && (ws < ns || Gs < 0))) return us = bs.diagnostics, cs = ss, Es = ns, !1
      }));
      let Ks = ss.state.facet(gs).tooltipFilter;
      return us && Ks && (us = Ks(us, ss.state)), us ? {
        pos: cs,
        end: Es,
        above: ss.state.doc.lineAt(cs).to < Es,
        create: () => ({
          dom: Ms(ss, us)
        })
      } : null
    }

    function Ms(ss, ws) {
      return (0, cs.e)("ul", {
        class: "cm-tooltip-lint"
      }, ws.map((ws => Fs(ss, ws, !1))))
    }
    const ls = ss => {
        let ws = ss.state.field(qs, !1);
        return !(!ws || !ws.panel) && (ss.dispatch({
          effects: Ps.of(!1)
        }), !0)
      },
      Cs = [{
        key: "Mod-Shift-m",
        run: ss => {
          let ws = ss.state.field(qs, !1);
          ws && ws.panel || ss.dispatch({
            effects: Zs(ss.state, [Ps.of(!0)])
          });
          let Gs = (0, us.B)(ss, Is.open);
          return Gs && Gs.dom.querySelector(".cm-panel-lint ul").focus(), !0
        },
        preventDefault: !0
      }, {
        key: "F8",
        run: ss => {
          let ws = ss.state.field(qs, !1);
          if (!ws) return !1;
          let Gs = ss.state.selection.main,
            us = bs(ws.diagnostics, null, Gs.to + 1);
          return !(!us && (us = bs(ws.diagnostics, null, 0), !us || us.from == Gs.from && us.to == Gs.to)) && (ss.dispatch({
            selection: {
              anchor: us.from,
              head: us.to
            },
            scrollIntoView: !0
          }), !0)
        }
      }],
      ms = us.o.fromClass(class {
        constructor(ss) {
          this.view = ss, this.timeout = -1, this.set = !0;
          let {
            delay: ws
          } = ss.state.facet(gs);
          this.lintTime = Date.now() + ws, this.run = this.run.bind(this), this.timeout = setTimeout(this.run, ws)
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
              sources: ws
            } = ss.facet(gs);
            ws.length && function(ss, ws, Gs) {
              let us = [],
                ns = -1;
              for (let cs of ss) cs.then((Gs => {
                us.push(Gs), clearTimeout(ns), us.length == ss.length ? ws(us) : ns = setTimeout((() => ws(us)), 200)
              }), Gs)
            }(ws.map((ss => Promise.resolve(ss(this.view)))), (ws => {
              this.view.state.doc == ss.doc && this.view.dispatch(function(ss, ws) {
                return {
                  effects: Zs(ss, [Us.of(ws)])
                }
              }(this.view.state, ws.reduce(((ss, ws) => ss.concat(ws)))))
            }), (ss => {
              (0, us.ab)(this.view.state, ss)
            }))
          }
        }
        update(ss) {
          let ws = ss.state.facet(gs);
          (ss.docChanged || ws != ss.startState.facet(gs) || ws.needsRefresh && ws.needsRefresh(ss)) && (this.lintTime = Date.now() + ws.delay, this.set || (this.set = !0, this.timeout = setTimeout(this.run, ws.delay)))
        }
        force() {
          this.set && (this.lintTime = Date.now(), this.run())
        }
        destroy() {
          clearTimeout(this.timeout)
        }
      });
    const gs = ns.q.define({
      combine: ss => ({
        sources: ss.map((ss => ss.source)).filter((ss => null != ss)),
        ...(0, ns.W)(ss.map((ss => ss.config)), {
          delay: 750,
          markerFilter: null,
          tooltipFilter: null,
          needsRefresh: null,
          hideOn: () => null
        }, {
          delay: Math.max,
          markerFilter: rs,
          tooltipFilter: rs,
          needsRefresh: (ss, ws) => ss ? ws ? Gs => ss(Gs) || ws(Gs) : ss : ws,
          hideOn: (ss, ws) => ss ? ws ? (Gs, us, ns) => ss(Gs, us, ns) || ws(Gs, us, ns) : ss : ws,
          autoPanel: (ss, ws) => ss || ws
        })
      })
    });

    function rs(ss, ws) {
      return ss ? ws ? (Gs, us) => ws(ss(Gs, us), us) : ss : ws
    }

    function Ds(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return [gs.of({
        source: ss,
        config: ws
      }), ms, Ss]
    }

    function ys(ss) {
      let ws = [];
      if (ss) ss: for (let {
          name: Gs
        }
        of ss) {
        for (let ss = 0; ss < Gs.length; ss++) {
          let us = Gs[ss];
          if (/[a-zA-Z]/.test(us) && !ws.some((ss => ss.toLowerCase() == us.toLowerCase()))) {
            ws.push(us);
            continue ss
          }
        }
        ws.push("")
      }
      return ws
    }

    function Fs(ss, ws, Gs) {
      var us;
      let ns = Gs ? ys(ws.actions) : [];
      return (0, cs.e)("li", {
        class: "cm-diagnostic cm-diagnostic-" + ws.severity
      }, (0, cs.e)("span", {
        class: "cm-diagnosticText"
      }, ws.renderMessage ? ws.renderMessage(ss) : ws.message), null === (us = ws.actions) || void 0 === us ? void 0 : us.map(((Gs, us) => {
        let Es = !1,
          Ks = us => {
            if (us.preventDefault(), Es) return;
            Es = !0;
            let ns = bs(ss.state.field(qs).diagnostics, ws);
            ns && Gs.apply(ss, ns.from, ns.to)
          },
          {
            name: os
          } = Gs,
          Zs = ns[us] ? os.indexOf(ns[us]) : -1,
          Us = Zs < 0 ? os : [os.slice(0, Zs), (0, cs.e)("u", os.slice(Zs, Zs + 1)), os.slice(Zs + 1)],
          Ps = Gs.markClass ? " " + Gs.markClass : "";
        return (0, cs.e)("button", {
          type: "button",
          class: "cm-diagnosticAction" + Ps,
          onclick: Ks,
          onmousedown: Ks,
          "aria-label": ` Action: ${os}${Zs<0?"":` (access key "${ns[us]})"`}.`
        }, Us)
      })), ws.source && (0, cs.e)("div", {
        class: "cm-diagnosticSource"
      }, ws.source))
    }
    class zs extends us.p {
      constructor(ss) {
        super(), this.sev = ss
      }
      eq(ss) {
        return ss.sev == this.sev
      }
      toDOM() {
        return (0, cs.e)("span", {
          class: "cm-lintPoint cm-lintPoint-" + this.sev
        })
      }
    }
    class Os {
      constructor(ss, ws) {
        this.diagnostic = ws, this.id = "item_" + Math.floor(4294967295 * Math.random()).toString(16), this.dom = Fs(ss, ws, !0), this.dom.id = this.id, this.dom.setAttribute("role", "option")
      }
    }
    class Is {
      constructor(ss) {
        this.view = ss, this.items = [];
        this.list = (0, cs.e)("ul", {
          tabIndex: 0,
          role: "listbox",
          "aria-label": this.view.state.phrase("Diagnostics"),
          onkeydown: ws => {
            if (!(ws.ctrlKey || ws.altKey || ws.metaKey)) {
              if (27 == ws.keyCode) ls(this.view), this.view.focus();
              else if (38 == ws.keyCode || 33 == ws.keyCode) this.moveSelection((this.selectedIndex - 1 + this.items.length) % this.items.length);
              else if (40 == ws.keyCode || 34 == ws.keyCode) this.moveSelection((this.selectedIndex + 1) % this.items.length);
              else if (36 == ws.keyCode) this.moveSelection(0);
              else if (35 == ws.keyCode) this.moveSelection(this.items.length - 1);
              else if (13 == ws.keyCode) this.view.focus();
              else {
                if (!(ws.keyCode >= 65 && ws.keyCode <= 90 && this.selectedIndex >= 0)) return;
                {
                  let {
                    diagnostic: Gs
                  } = this.items[this.selectedIndex], us = ys(Gs.actions);
                  for (let ns = 0; ns < us.length; ns++)
                    if (us[ns].toUpperCase().charCodeAt(0) == ws.keyCode) {
                      let ws = bs(this.view.state.field(qs).diagnostics, Gs);
                      ws && Gs.actions[ns].apply(ss, ws.from, ws.to)
                    }
                }
              }
              ws.preventDefault()
            }
          },
          onclick: ss => {
            for (let ws = 0; ws < this.items.length; ws++) this.items[ws].dom.contains(ss.target) && this.moveSelection(ws)
          }
        }), this.dom = (0, cs.e)("div", {
          class: "cm-panel-lint"
        }, this.list, (0, cs.e)("button", {
          type: "button",
          name: "close",
          "aria-label": this.view.state.phrase("close"),
          onclick: () => ls(this.view)
        }, "\xd7")), this.update()
      }
      get selectedIndex() {
        let ss = this.view.state.field(qs).selected;
        if (!ss) return -1;
        for (let ws = 0; ws < this.items.length; ws++)
          if (this.items[ws].diagnostic == ss.diagnostic) return ws;
        return -1
      }
      update() {
        let {
          diagnostics: ss,
          selected: ws
        } = this.view.state.field(qs), Gs = 0, us = !1, ns = null, cs = new Set;
        for (ss.between(0, this.view.state.doc.length, ((ss, Es, Ks) => {
            let {
              spec: bs
            } = Ks;
            for (let os of bs.diagnostics) {
              if (cs.has(os)) continue;
              cs.add(os);
              let ss, Es = -1;
              for (let ws = Gs; ws < this.items.length; ws++)
                if (this.items[ws].diagnostic == os) {
                  Es = ws;
                  break
                } Es < 0 ? (ss = new Os(this.view, os), this.items.splice(Gs, 0, ss), us = !0) : (ss = this.items[Es], Es > Gs && (this.items.splice(Gs, Es - Gs), us = !0)), ws && ss.diagnostic == ws.diagnostic ? ss.dom.hasAttribute("aria-selected") || (ss.dom.setAttribute("aria-selected", "true"), ns = ss) : ss.dom.hasAttribute("aria-selected") && ss.dom.removeAttribute("aria-selected"), Gs++
            }
          })); Gs < this.items.length && !(1 == this.items.length && this.items[0].diagnostic.from < 0);) us = !0, this.items.pop();
        0 == this.items.length && (this.items.push(new Os(this.view, {
          from: -1,
          to: -1,
          severity: "info",
          message: this.view.state.phrase("No diagnostics")
        })), us = !0), ns ? (this.list.setAttribute("aria-activedescendant", ns.id), this.view.requestMeasure({
          key: this,
          read: () => ({
            sel: ns.dom.getBoundingClientRect(),
            panel: this.list.getBoundingClientRect()
          }),
          write: ss => {
            let {
              sel: ws,
              panel: Gs
            } = ss, us = Gs.height / this.list.offsetHeight;
            ws.top < Gs.top ? this.list.scrollTop -= (Gs.top - ws.top) / us : ws.bottom > Gs.bottom && (this.list.scrollTop += (ws.bottom - Gs.bottom) / us)
          }
        })) : this.selectedIndex < 0 && this.list.removeAttribute("aria-activedescendant"), us && this.sync()
      }
      sync() {
        let ss = this.list.firstChild;

        function ws() {
          let ws = ss;
          ss = ws.nextSibling, ws.remove()
        }
        for (let Gs of this.items)
          if (Gs.dom.parentNode == this.list) {
            for (; ss != Gs.dom;) ws();
            ss = Gs.dom.nextSibling
          } else this.list.insertBefore(Gs.dom, ss);
        for (; ss;) ws()
      }
      moveSelection(ss) {
        if (this.selectedIndex < 0) return;
        let ws = bs(this.view.state.field(qs).diagnostics, this.items[ss].diagnostic);
        ws && this.view.dispatch({
          selection: {
            anchor: ws.from,
            head: ws.to
          },
          scrollIntoView: !0,
          effects: xs.of(ws)
        })
      }
      static open(ss) {
        return new Is(ss)
      }
    }

    function es(ss) {
      return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${arguments.length>1&&void 0!==arguments[1]?arguments[1]:'viewBox="0 0 40 40"'}>${encodeURIComponent(ss)}</svg>')`
    }

    function Bs(ss) {
      return es(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${ss}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"')
    }
    const Hs = us.g.baseTheme({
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
        backgroundImage: Bs("#d11")
      },
      ".cm-lintRange-warning": {
        backgroundImage: Bs("orange")
      },
      ".cm-lintRange-info": {
        backgroundImage: Bs("#999")
      },
      ".cm-lintRange-hint": {
        backgroundImage: Bs("#66d")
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

    function Ts(ss) {
      return "error" == ss ? 4 : "warning" == ss ? 3 : "info" == ss ? 2 : 1
    }

    function hs(ss) {
      let ws = "hint",
        Gs = 1;
      for (let us of ss) {
        let ss = Ts(us.severity);
        ss > Gs && (Gs = ss, ws = us.severity)
      }
      return ws
    }
    us.k;
    const Ss = [qs, us.g.zw.compute([qs], (ss => {
      let {
        selected: ws,
        panel: Gs
      } = ss.field(qs);
      return ws && Gs && ws.from != ws.to ? us.d.set([ks.range(ws.from, ws.to)]) : us.d.none
    })), (0, us.S)(Qs, {
      hideOn: os
    }), Hs]
  },
  57101: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => sw,
      h: () => Ms,
      l: () => ww
    });
    var us = Gs(57050),
      ns = Gs(57041),
      cs = Gs(57061);
    const Es = "function" == typeof String.prototype.normalize ? ss => ss.normalize("NFKD") : ss => ss;
    class Ks {
      constructor(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ss.length,
          ns = arguments.length > 4 ? arguments[4] : void 0,
          cs = arguments.length > 5 ? arguments[5] : void 0;
        this.test = cs, this.value = {
          from: 0,
          to: 0
        }, this.done = !1, this.matches = [], this.buffer = "", this.bufferPos = 0, this.iter = ss.iterRange(Gs, us), this.bufferStart = Gs, this.normalize = ns ? ss => ns(Es(ss)) : Es, this.query = this.normalize(ws)
      }
      peek() {
        if (this.bufferPos == this.buffer.length) {
          if (this.bufferStart += this.buffer.length, this.iter.next(), this.iter.done) return -1;
          this.bufferPos = 0, this.buffer = this.iter.value
        }
        return (0, ns.P)(this.buffer, this.bufferPos)
      }
      next() {
        for (; this.matches.length;) this.matches.pop();
        return this.nextOverlapping()
      }
      nextOverlapping() {
        for (;;) {
          let ss = this.peek();
          if (ss < 0) return this.done = !0, this;
          let ws = (0, ns.db)(ss),
            Gs = this.bufferStart + this.bufferPos;
          this.bufferPos += (0, ns.T)(ss);
          let us = this.normalize(ws);
          if (us.length)
            for (let ns = 0, cs = Gs;; ns++) {
              let ss = us.charCodeAt(ns),
                Es = this.match(ss, cs, this.bufferPos + this.bufferStart);
              if (ns == us.length - 1) {
                if (Es) return this.value = Es, this;
                break
              }
              cs == Gs && ns < ws.length && ws.charCodeAt(ns) == ss && cs++
            }
        }
      }
      match(ss, ws, Gs) {
        let us = null;
        for (let ns = 0; ns < this.matches.length; ns += 2) {
          let ws = this.matches[ns],
            cs = !1;
          this.query.charCodeAt(ws) == ss && (ws == this.query.length - 1 ? us = {
            from: this.matches[ns + 1],
            to: Gs
          } : (this.matches[ns]++, cs = !0)), cs || (this.matches.splice(ns, 2), ns -= 2)
        }
        return this.query.charCodeAt(0) == ss && (1 == this.query.length ? us = {
          from: ws,
          to: Gs
        } : this.matches.push(1, ws)), us && this.test && !this.test(us.from, us.to, this.buffer, this.bufferStart) && (us = null), us
      }
    }
    "undefined" != typeof Symbol && (Ks.prototype[Symbol.iterator] = function() {
      return this
    });
    const bs = {
        from: -1,
        to: -1,
        match: /.*/.exec("")
      },
      os = "gm" + (null == /x/.unicode ? "" : "u");
    class Zs {
      constructor(ss, ws, Gs) {
        let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ss.length;
        if (this.text = ss, this.to = ns, this.curLine = "", this.done = !1, this.value = bs, /\\[sWDnr]|\n|\r|\[\^/.test(ws)) return new xs(ss, ws, Gs, us, ns);
        this.re = new RegExp(ws, os + ((null === Gs || void 0 === Gs ? void 0 : Gs.ignoreCase) ? "i" : "")), this.test = null === Gs || void 0 === Gs ? void 0 : Gs.test, this.iter = ss.iter();
        let cs = ss.lineAt(us);
        this.curLineStart = cs.from, this.matchPos = qs(ss, us), this.getLine(this.curLineStart)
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
          let ws = this.matchPos <= this.to && this.re.exec(this.curLine);
          if (ws) {
            let Gs = this.curLineStart + ws.index,
              us = Gs + ws[0].length;
            if (this.matchPos = qs(this.text, us + (Gs == us ? 1 : 0)), Gs == this.curLineStart + this.curLine.length && this.nextLine(), (Gs < us || Gs > this.value.to) && (!this.test || this.test(Gs, us, ws))) return this.value = {
              from: Gs,
              to: us,
              match: ws
            }, this;
            ss = this.matchPos - this.curLineStart
          } else {
            if (!(this.curLineStart + this.curLine.length < this.to)) return this.done = !0, this;
            this.nextLine(), ss = 0
          }
        }
      }
    }
    const Us = new WeakMap;
    class Ps {
      constructor(ss, ws) {
        this.from = ss, this.text = ws
      }
      get to() {
        return this.from + this.text.length
      }
      static get(ss, ws, Gs) {
        let us = Us.get(ss);
        if (!us || us.from >= Gs || us.to <= ws) {
          let us = new Ps(ws, ss.sliceString(ws, Gs));
          return Us.set(ss, us), us
        }
        if (us.from == ws && us.to == Gs) return us;
        let {
          text: ns,
          from: cs
        } = us;
        return cs > ws && (ns = ss.sliceString(ws, cs) + ns, cs = ws), us.to < Gs && (ns += ss.sliceString(us.to, Gs)), Us.set(ss, new Ps(cs, ns)), new Ps(ws, ns.slice(ws - cs, Gs - cs))
      }
    }
    class xs {
      constructor(ss, ws, Gs, us, ns) {
        this.text = ss, this.to = ns, this.done = !1, this.value = bs, this.matchPos = qs(ss, us), this.re = new RegExp(ws, os + ((null === Gs || void 0 === Gs ? void 0 : Gs.ignoreCase) ? "i" : "")), this.test = null === Gs || void 0 === Gs ? void 0 : Gs.test, this.flat = Ps.get(ss, us, this.chunkEnd(us + 5e3))
      }
      chunkEnd(ss) {
        return ss >= this.to ? this.to : this.text.lineAt(ss).to
      }
      next() {
        for (;;) {
          let ss = this.re.lastIndex = this.matchPos - this.flat.from,
            ws = this.re.exec(this.flat.text);
          if (ws && !ws[0] && ws.index == ss && (this.re.lastIndex = ss + 1, ws = this.re.exec(this.flat.text)), ws) {
            let ss = this.flat.from + ws.index,
              Gs = ss + ws[0].length;
            if ((this.flat.to >= this.to || ws.index + ws[0].length <= this.flat.text.length - 10) && (!this.test || this.test(ss, Gs, ws))) return this.value = {
              from: ss,
              to: Gs,
              match: ws
            }, this.matchPos = qs(this.text, Gs + (ss == Gs ? 1 : 0)), this
          }
          if (this.flat.to == this.to) return this.done = !0, this;
          this.flat = Ps.get(this.text, this.flat.from, this.chunkEnd(this.flat.from + 2 * this.flat.text.length))
        }
      }
    }

    function qs(ss, ws) {
      if (ws >= ss.length) return ws;
      let Gs, us = ss.lineAt(ws);
      for (; ws < us.to && (Gs = us.text.charCodeAt(ws - us.from)) >= 56320 && Gs < 57344;) ws++;
      return ws
    }
    "undefined" != typeof Symbol && (Zs.prototype[Symbol.iterator] = xs.prototype[Symbol.iterator] = function() {
      return this
    });
    const ks = {
        highlightWordAroundCursor: !1,
        minSelectionLength: 1,
        maxMatches: 100,
        wholeWords: !1
      },
      Qs = ns.q.define({
        combine: ss => (0, ns.W)(ss, ks, {
          highlightWordAroundCursor: (ss, ws) => ss || ws,
          minSelectionLength: Math.min,
          maxMatches: Math.min
        })
      });

    function Ms(ss) {
      let ws = [rs, gs];
      return ss && ws.push(Qs.of(ss)), ws
    }
    const ls = us.d.mark({
        class: "cm-selectionMatch"
      }),
      Cs = us.d.mark({
        class: "cm-selectionMatch cm-selectionMatch-main"
      });

    function ms(ss, ws, Gs, us) {
      return (0 == Gs || ss(ws.sliceDoc(Gs - 1, Gs)) != ns.g.Word) && (us == ws.doc.length || ss(ws.sliceDoc(us, us + 1)) != ns.g.Word)
    }
    const gs = us.o.fromClass(class {
        constructor(ss) {
          this.zw = this.getDeco(ss)
        }
        update(ss) {
          (ss.selectionSet || ss.docChanged || ss.viewportChanged) && (this.zw = this.getDeco(ss.view))
        }
        getDeco(ss) {
          let ws = ss.state.facet(Qs),
            {
              state: Gs
            } = ss,
            cs = Gs.selection;
          if (cs.Sq.length > 1) return us.d.none;
          let Es, bs = cs.main,
            os = null;
          if (bs.empty) {
            if (!ws.highlightWordAroundCursor) return us.d.none;
            let ss = Gs.wordAt(bs.head);
            if (!ss) return us.d.none;
            os = Gs.charCategorizer(bs.head), Es = Gs.sliceDoc(ss.from, ss.to)
          } else {
            let ss = bs.to - bs.from;
            if (ss < ws.minSelectionLength || ss > 200) return us.d.none;
            if (ws.wholeWords) {
              if (Es = Gs.sliceDoc(bs.from, bs.to), os = Gs.charCategorizer(bs.head), !ms(os, Gs, bs.from, bs.to) || ! function(ss, ws, Gs, us) {
                  return ss(ws.sliceDoc(Gs, Gs + 1)) == ns.g.Word && ss(ws.sliceDoc(us - 1, us)) == ns.g.Word
                }(os, Gs, bs.from, bs.to)) return us.d.none
            } else if (Es = Gs.sliceDoc(bs.from, bs.to), !Es) return us.d.none
          }
          let Zs = [];
          for (let ns of ss.rus) {
            let ss = new Ks(Gs.doc, Es, ns.from, ns.to);
            for (; !ss.next().done;) {
              let {
                from: ns,
                to: cs
              } = ss.value;
              if ((!os || ms(os, Gs, ns, cs)) && (bs.empty && ns <= bs.from && cs >= bs.to ? Zs.push(Cs.range(ns, cs)) : (ns >= bs.to || cs <= bs.from) && Zs.push(ls.range(ns, cs)), Zs.length > ws.maxMatches)) return us.d.none
            }
          }
          return us.d.set(Zs)
        }
      }, {
        zw: ss => ss.zw
      }),
      rs = us.g.baseTheme({
        ".cm-selectionMatch": {
          backgroundColor: "#99ff7780"
        },
        ".cm-searchMatch .cm-selectionMatch": {
          backgroundColor: "transparent"
        }
      });
    const Ds = ns.q.define({
      combine: ss => (0, ns.W)(ss, {
        top: !1,
        caseSensitive: !1,
        literal: !1,
        regexp: !1,
        wholeWord: !1,
        createPanel: ss => new Gw(ss),
        scrollToMatch: ss => us.g.scrollIntoView(ss)
      })
    });
    class ys {
      constructor(ss) {
        this.search = ss.search, this.caseSensitive = !!ss.caseSensitive, this.literal = !!ss.literal, this.regexp = !!ss.regexp, this.replace = ss.replace || "", this.valid = !!this.search && (!this.regexp || function(ss) {
          try {
            return new RegExp(ss, os), !0
          } catch (ws) {
            return !1
          }
        }(this.search)), this.unquoted = this.unquote(this.search), this.wholeWord = !!ss.wholeWord, this.test = ss.test
      }
      unquote(ss) {
        return this.literal ? ss : ss.replace(/\\([nrt\\])/g, ((ss, ws) => "n" == ws ? "\n" : "r" == ws ? "\r" : "t" == ws ? "\t" : "\\"))
      }
      eq(ss) {
        return this.search == ss.search && this.replace == ss.replace && this.caseSensitive == ss.caseSensitive && this.regexp == ss.regexp && this.wholeWord == ss.wholeWord && this.test == ss.test
      }
      create() {
        return this.regexp ? new Hs(this) : new Os(this)
      }
      getCursor(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Gs = arguments.length > 2 ? arguments[2] : void 0,
          us = ss.doc ? ss : ns.n.create({
            doc: ss
          });
        return null == Gs && (Gs = us.doc.length), this.regexp ? Is(this, us, ws, Gs) : zs(this, us, ws, Gs)
      }
    }
    class Fs {
      constructor(ss) {
        this.spec = ss
      }
    }

    function zs(ss, ws, Gs, us) {
      let cs;
      var Es, bs;
      return ss.wholeWord && (Es = ws.doc, bs = ws.charCategorizer(ws.selection.main.head), cs = (ss, ws, Gs, us) => ((us > ss || us + Gs.length < ws) && (us = Math.max(0, ss - 2), Gs = Es.sliceString(us, Math.min(Es.length, ws + 2))), (bs(es(Gs, ss - us)) != ns.g.Word || bs(Bs(Gs, ss - us)) != ns.g.Word) && (bs(Bs(Gs, ws - us)) != ns.g.Word || bs(es(Gs, ws - us)) != ns.g.Word))), ss.test && (cs = function(ss, ws, Gs) {
        return (us, ns, cs, Es) => {
          if (Gs && !Gs(us, ns, cs, Es)) return !1;
          let Ks = us >= Es && ns <= Es + cs.length ? cs.slice(us - Es, ns - Es) : ws.doc.sliceString(us, ns);
          return ss(Ks, ws, us, ns)
        }
      }(ss.test, ws, cs)), new Ks(ws.doc, ss.unquoted, Gs, us, ss.caseSensitive ? void 0 : ss => ss.toLowerCase(), cs)
    }
    class Os extends Fs {
      constructor(ss) {
        super(ss)
      }
      nextMatch(ss, ws, Gs) {
        let us = zs(this.spec, ss, Gs, ss.doc.length).nextOverlapping();
        if (us.done) {
          let Gs = Math.min(ss.doc.length, ws + this.spec.unquoted.length);
          us = zs(this.spec, ss, 0, Gs).nextOverlapping()
        }
        return us.done || us.value.from == ws && us.value.to == Gs ? null : us.value
      }
      prevMatchInRange(ss, ws, Gs) {
        for (let us = Gs;;) {
          let Gs = Math.max(ws, us - 1e4 - this.spec.unquoted.length),
            ns = zs(this.spec, ss, Gs, us),
            cs = null;
          for (; !ns.nextOverlapping().done;) cs = ns.value;
          if (cs) return cs;
          if (Gs == ws) return null;
          us -= 1e4
        }
      }
      prevMatch(ss, ws, Gs) {
        let us = this.prevMatchInRange(ss, 0, ws);
        return us || (us = this.prevMatchInRange(ss, Math.max(0, Gs - this.spec.unquoted.length), ss.doc.length)), !us || us.from == ws && us.to == Gs ? null : us
      }
      getReplacement(ss) {
        return this.spec.unquote(this.spec.replace)
      }
      matchAll(ss, ws) {
        let Gs = zs(this.spec, ss, 0, ss.doc.length),
          us = [];
        for (; !Gs.next().done;) {
          if (us.length >= ws) return null;
          us.push(Gs.value)
        }
        return us
      }
      highlight(ss, ws, Gs, us) {
        let ns = zs(this.spec, ss, Math.max(0, ws - this.spec.unquoted.length), Math.min(Gs + this.spec.unquoted.length, ss.doc.length));
        for (; !ns.next().done;) us(ns.value.from, ns.value.to)
      }
    }

    function Is(ss, ws, Gs, us) {
      let cs;
      var Es;
      return ss.wholeWord && (Es = ws.charCategorizer(ws.selection.main.head), cs = (ss, ws, Gs) => !Gs[0].length || (Es(es(Gs.input, Gs.index)) != ns.g.Word || Es(Bs(Gs.input, Gs.index)) != ns.g.Word) && (Es(Bs(Gs.input, Gs.index + Gs[0].length)) != ns.g.Word || Es(es(Gs.input, Gs.index + Gs[0].length)) != ns.g.Word)), ss.test && (cs = function(ss, ws, Gs) {
        return (us, ns, cs) => (!Gs || Gs(us, ns, cs)) && ss(cs[0], ws, us, ns)
      }(ss.test, ws, cs)), new Zs(ws.doc, ss.search, {
        ignoreCase: !ss.caseSensitive,
        test: cs
      }, Gs, us)
    }

    function es(ss, ws) {
      return ss.slice((0, ns.ab)(ss, ws, !1), ws)
    }

    function Bs(ss, ws) {
      return ss.slice(ws, (0, ns.ab)(ss, ws))
    }
    class Hs extends Fs {
      nextMatch(ss, ws, Gs) {
        let us = Is(this.spec, ss, Gs, ss.doc.length).next();
        return us.done && (us = Is(this.spec, ss, 0, ws).next()), us.done ? null : us.value
      }
      prevMatchInRange(ss, ws, Gs) {
        for (let us = 1;; us++) {
          let ns = Math.max(ws, Gs - 1e4 * us),
            cs = Is(this.spec, ss, ns, Gs),
            Es = null;
          for (; !cs.next().done;) Es = cs.value;
          if (Es && (ns == ws || Es.from > ns + 10)) return Es;
          if (ns == ws) return null
        }
      }
      prevMatch(ss, ws, Gs) {
        return this.prevMatchInRange(ss, 0, ws) || this.prevMatchInRange(ss, Gs, ss.doc.length)
      }
      getReplacement(ss) {
        return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g, ((ws, Gs) => {
          if ("&" == Gs) return ss.match[0];
          if ("$" == Gs) return "$";
          for (let us = Gs.length; us > 0; us--) {
            let ws = +Gs.slice(0, us);
            if (ws > 0 && ws < ss.match.length) return ss.match[ws] + Gs.slice(us)
          }
          return ws
        }))
      }
      matchAll(ss, ws) {
        let Gs = Is(this.spec, ss, 0, ss.doc.length),
          us = [];
        for (; !Gs.next().done;) {
          if (us.length >= ws) return null;
          us.push(Gs.value)
        }
        return us
      }
      highlight(ss, ws, Gs, us) {
        let ns = Is(this.spec, ss, Math.max(0, ws - 250), Math.min(Gs + 250, ss.doc.length));
        for (; !ns.next().done;) us(ns.value.from, ns.value.to)
      }
    }
    const Ts = ns.C.define(),
      hs = ns.C.define(),
      Ss = ns.G.define({
        create: ss => new ts(Xs(ss).create(), null),
        update(ss, ws) {
          for (let Gs of ws.effects) Gs.is(Ts) ? ss = new ts(Gs.value.create(), ss.panel) : Gs.is(hs) && (ss = new ts(ss.query, Gs.value ? Ns : null));
          return ss
        },
        provide: ss => us.nb.from(ss, (ss => ss.panel))
      });
    class ts {
      constructor(ss, ws) {
        this.query = ss, this.panel = ws
      }
    }
    const Rs = us.d.mark({
        class: "cm-searchMatch"
      }),
      Ws = us.d.mark({
        class: "cm-searchMatch cm-searchMatch-selected"
      }),
      Vs = us.o.fromClass(class {
        constructor(ss) {
          this.view = ss, this.zw = this.highlight(ss.state.field(Ss))
        }
        update(ss) {
          let ws = ss.state.field(Ss);
          (ws != ss.startState.field(Ss) || ss.docChanged || ss.selectionSet || ss.viewportChanged) && (this.zw = this.highlight(ws))
        }
        highlight(ss) {
          let {
            query: ws,
            panel: Gs
          } = ss;
          if (!Gs || !ws.spec.valid) return us.d.none;
          let {
            view: cs
          } = this, Es = new ns.v;
          for (let us = 0, ns = cs.rus, Ks = ns.length; us < Ks; us++) {
            let {
              from: ss,
              to: Gs
            } = ns[us];
            for (; us < Ks - 1 && Gs > ns[us + 1].from - 500;) Gs = ns[++us].to;
            ws.highlight(cs.state, ss, Gs, ((ss, ws) => {
              let Gs = cs.state.selection.Sq.some((Gs => Gs.from == ss && Gs.to == ws));
              Es.add(ss, ws, Gs ? Ws : Rs)
            }))
          }
          return Es.finish()
        }
      }, {
        zw: ss => ss.zw
      });

    function Ls(ss) {
      return ws => {
        let Gs = ws.state.field(Ss, !1);
        return Gs && Gs.query.spec.valid ? ss(ws, Gs) : is(ws)
      }
    }
    const ps = Ls(((ss, ws) => {
        let {
          query: Gs
        } = ws, {
          to: us
        } = ss.state.selection.main, cs = Gs.nextMatch(ss.state, us, us);
        if (!cs) return !1;
        let Es = ns.k.single(cs.from, cs.to),
          Ks = ss.state.facet(Ds);
        return ss.dispatch({
          selection: Es,
          effects: [Jw(ss, cs), Ks.scrollToMatch(Es.main, ss)],
          userEvent: "select.search"
        }), ds(ss), !0
      })),
      vs = Ls(((ss, ws) => {
        let {
          query: Gs
        } = ws, {
          state: us
        } = ss, {
          from: cs
        } = us.selection.main, Es = Gs.prevMatch(us, cs, cs);
        if (!Es) return !1;
        let Ks = ns.k.single(Es.from, Es.to),
          bs = ss.state.facet(Ds);
        return ss.dispatch({
          selection: Ks,
          effects: [Jw(ss, Es), bs.scrollToMatch(Ks.main, ss)],
          userEvent: "select.search"
        }), ds(ss), !0
      })),
      Ys = Ls(((ss, ws) => {
        let {
          query: Gs
        } = ws, us = Gs.matchAll(ss.state, 1e3);
        return !(!us || !us.length) && (ss.dispatch({
          selection: ns.k.create(us.map((ss => ns.k.range(ss.from, ss.to)))),
          userEvent: "select.search.matches"
        }), !0)
      })),
      as = Ls(((ss, ws) => {
        let {
          query: Gs
        } = ws, {
          state: cs
        } = ss, {
          from: Es,
          to: Ks
        } = cs.selection.main;
        if (cs.readOnly) return !1;
        let bs = Gs.nextMatch(cs, Es, Es);
        if (!bs) return !1;
        let os, Zs, Us = bs,
          Ps = [],
          xs = [];
        Us.from == Es && Us.to == Ks && (Zs = cs.toText(Gs.getReplacement(Us)), Ps.push({
          from: Us.from,
          to: Us.to,
          insert: Zs
        }), Us = Gs.nextMatch(cs, Us.from, Us.to), xs.push(us.g.announce.of(cs.phrase("replaced match on line $", cs.doc.lineAt(Es).number) + ".")));
        let qs = ss.state.changes(Ps);
        return Us && (os = ns.k.single(Us.from, Us.to).map(qs), xs.push(Jw(ss, Us)), xs.push(cs.facet(Ds).scrollToMatch(os.main, ss))), ss.dispatch({
          changes: qs,
          selection: os,
          effects: xs,
          userEvent: "input.replace"
        }), !0
      })),
      fs = Ls(((ss, ws) => {
        let {
          query: Gs
        } = ws;
        if (ss.state.readOnly) return !1;
        let ns = Gs.matchAll(ss.state, 1e9).map((ss => {
          let {
            from: ws,
            to: us
          } = ss;
          return {
            from: ws,
            to: us,
            insert: Gs.getReplacement(ss)
          }
        }));
        if (!ns.length) return !1;
        let cs = ss.state.phrase("replaced $ matches", ns.length) + ".";
        return ss.dispatch({
          changes: ns,
          effects: us.g.announce.of(cs),
          userEvent: "input.replace.all"
        }), !0
      }));

    function Ns(ss) {
      return ss.state.facet(Ds).createPanel(ss)
    }

    function Xs(ss, ws) {
      var Gs, us, ns, cs, Es;
      let Ks = ss.selection.main,
        bs = Ks.empty || Ks.to > Ks.from + 100 ? "" : ss.sliceDoc(Ks.from, Ks.to);
      if (ws && !bs) return ws;
      let os = ss.facet(Ds);
      return new ys({
        search: (null !== (Gs = null === ws || void 0 === ws ? void 0 : ws.literal) && void 0 !== Gs ? Gs : os.literal) ? bs : bs.replace(/\n/g, "\\n"),
        caseSensitive: null !== (us = null === ws || void 0 === ws ? void 0 : ws.caseSensitive) && void 0 !== us ? us : os.caseSensitive,
        literal: null !== (ns = null === ws || void 0 === ws ? void 0 : ws.literal) && void 0 !== ns ? ns : os.literal,
        regexp: null !== (cs = null === ws || void 0 === ws ? void 0 : ws.regexp) && void 0 !== cs ? cs : os.regexp,
        wholeWord: null !== (Es = null === ws || void 0 === ws ? void 0 : ws.wholeWord) && void 0 !== Es ? Es : os.wholeWord
      })
    }

    function As(ss) {
      let ws = (0, us.B)(ss, Ns);
      return ws && ws.dom.querySelector("[main-field]")
    }

    function ds(ss) {
      let ws = As(ss);
      ws && ws == ss.root.activeElement && ws.select()
    }
    const is = ss => {
        let ws = ss.state.field(Ss, !1);
        if (ws && ws.panel) {
          let Gs = As(ss);
          if (Gs && Gs != ss.root.activeElement) {
            let us = Xs(ss.state, ws.query.spec);
            us.valid && ss.dispatch({
              effects: Ts.of(us)
            }), Gs.focus(), Gs.select()
          }
        } else ss.dispatch({
          effects: [hs.of(!0), ws ? Ts.of(Xs(ss.state, ws.query.spec)) : ns.C.appendConfig.of(jw)]
        });
        return !0
      },
      sw = ss => {
        let ws = ss.state.field(Ss, !1);
        if (!ws || !ws.panel) return !1;
        let Gs = (0, us.B)(ss, Ns);
        return Gs && Gs.dom.contains(ss.root.activeElement) && ss.focus(), ss.dispatch({
          effects: hs.of(!1)
        }), !0
      },
      ww = [{
        key: "Mod-f",
        run: is,
        scope: "editor search-panel"
      }, {
        key: "F3",
        run: ps,
        shift: vs,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Mod-g",
        run: ps,
        shift: vs,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Escape",
        run: sw,
        scope: "editor search-panel"
      }, {
        key: "Mod-Shift-l",
        run: ss => {
          let {
            state: ws,
            dispatch: Gs
          } = ss, us = ws.selection;
          if (us.Sq.length > 1 || us.main.empty) return !1;
          let {
            from: cs,
            to: Es
          } = us.main, bs = [], os = 0;
          for (let Zs = new Ks(ws.doc, ws.sliceDoc(cs, Es)); !Zs.next().done;) {
            if (bs.length > 1e3) return !1;
            Zs.value.from == cs && (os = bs.length), bs.push(ns.k.range(Zs.value.from, Zs.value.to))
          }
          return Gs(ws.update({
            selection: ns.k.create(bs, os),
            userEvent: "select.search.matches"
          })), !0
        }
      }, {
        key: "Mod-Alt-g",
        run: ss => {
          let {
            state: ws
          } = ss, Gs = String(ws.doc.lineAt(ss.state.selection.main.head).number), {
            close: cs,
            result: Es
          } = (0, us.kb)(ss, {
            label: ws.phrase("Go to line"),
            input: {
              type: "text",
              name: "line",
              value: Gs
            },
            focus: !0,
            submitLabel: ws.phrase("go")
          });
          return Es.then((Gs => {
            let Es = Gs && /^([+-])?(\d+)?(:\d+)?(%)?$/.exec(Gs.elements.line.value);
            if (!Es) return void ss.dispatch({
              effects: cs
            });
            let Ks = ws.doc.lineAt(ws.selection.main.head),
              [, bs, os, Zs, Us] = Es,
              Ps = Zs ? +Zs.slice(1) : 0,
              xs = os ? +os : Ks.number;
            if (os && Us) {
              let ss = xs / 100;
              bs && (ss = ss * ("-" == bs ? -1 : 1) + Ks.number / ws.doc.lines), xs = Math.round(ws.doc.lines * ss)
            } else os && bs && (xs = xs * ("-" == bs ? -1 : 1) + Ks.number);
            let qs = ws.doc.line(Math.max(1, Math.min(ws.doc.lines, xs))),
              ks = ns.k.cursor(qs.from + Math.max(0, Math.min(Ps, qs.length)));
            ss.dispatch({
              effects: [cs, us.g.scrollIntoView(ks.from, {
                y: "center"
              })],
              selection: ks
            })
          })), !0
        }
      }, {
        key: "Mod-d",
        run: ss => {
          let {
            state: ws,
            dispatch: Gs
          } = ss, {
            Sq: cs
          } = ws.selection;
          if (cs.some((ss => ss.from === ss.to))) return (ss => {
            let {
              state: ws,
              dispatch: Gs
            } = ss, {
              selection: us
            } = ws, cs = ns.k.create(us.Sq.map((ss => ws.wordAt(ss.head) || ns.k.cursor(ss.head))), us.mainIndex);
            return !cs.eq(us) && (Gs(ws.update({
              selection: cs
            })), !0)
          })({
            state: ws,
            dispatch: Gs
          });
          let Es = ws.sliceDoc(cs[0].from, cs[0].to);
          if (ws.selection.Sq.some((ss => ws.sliceDoc(ss.from, ss.to) != Es))) return !1;
          let bs = function(ss, ws) {
            let {
              main: Gs,
              Sq: us
            } = ss.selection, ns = ss.wordAt(Gs.head), cs = ns && ns.from == Gs.from && ns.to == Gs.to;
            for (let Es = !1, bs = new Ks(ss.doc, ws, us[us.length - 1].to);;) {
              if (bs.next(), !bs.done) {
                if (Es && us.some((ss => ss.from == bs.value.from))) continue;
                if (cs) {
                  let ws = ss.wordAt(bs.value.from);
                  if (!ws || ws.from != bs.value.from || ws.to != bs.value.to) continue
                }
                return bs.value
              }
              if (Es) return null;
              bs = new Ks(ss.doc, ws, 0, Math.max(0, us[us.length - 1].from - 1)), Es = !0
            }
          }(ws, Es);
          return !!bs && (Gs(ws.update({
            selection: ws.selection.addRange(ns.k.range(bs.from, bs.to), !1),
            effects: us.g.scrollIntoView(bs.to)
          })), !0)
        },
        preventDefault: !0
      }];
    class Gw {
      constructor(ss) {
        this.view = ss;
        let ws = this.query = ss.state.field(Ss).query.spec;

        function Gs(ss, ws, Gs) {
          return (0, cs.e)("button", {
            class: "cm-button",
            name: ss,
            onclick: ws,
            type: "button"
          }, Gs)
        }
        this.commit = this.commit.bind(this), this.searchField = (0, cs.e)("input", {
          value: ws.search,
          placeholder: uw(ss, "Find"),
          "aria-label": uw(ss, "Find"),
          class: "cm-textfield",
          name: "search",
          form: "",
          "main-field": "true",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.replaceField = (0, cs.e)("input", {
          value: ws.replace,
          placeholder: uw(ss, "Replace"),
          "aria-label": uw(ss, "Replace"),
          class: "cm-textfield",
          name: "replace",
          form: "",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.caseField = (0, cs.e)("input", {
          type: "checkbox",
          name: "case",
          form: "",
          checked: ws.caseSensitive,
          onchange: this.commit
        }), this.reField = (0, cs.e)("input", {
          type: "checkbox",
          name: "re",
          form: "",
          checked: ws.regexp,
          onchange: this.commit
        }), this.wordField = (0, cs.e)("input", {
          type: "checkbox",
          name: "word",
          form: "",
          checked: ws.wholeWord,
          onchange: this.commit
        }), this.dom = (0, cs.e)("div", {
          onkeydown: ss => this.keydown(ss),
          class: "cm-search"
        }, [this.searchField, Gs("next", (() => ps(ss)), [uw(ss, "next")]), Gs("prev", (() => vs(ss)), [uw(ss, "previous")]), Gs("select", (() => Ys(ss)), [uw(ss, "all")]), (0, cs.e)("label", null, [this.caseField, uw(ss, "match case")]), (0, cs.e)("label", null, [this.reField, uw(ss, "regexp")]), (0, cs.e)("label", null, [this.wordField, uw(ss, "by word")]), ...ss.state.readOnly ? [] : [(0, cs.e)("br"), this.replaceField, Gs("replace", (() => as(ss)), [uw(ss, "replace")]), Gs("replaceAll", (() => fs(ss)), [uw(ss, "replace all")])], (0, cs.e)("button", {
          name: "close",
          onclick: () => sw(ss),
          "aria-label": uw(ss, "close"),
          type: "button"
        }, ["\xd7"])])
      }
      commit() {
        let ss = new ys({
          search: this.searchField.value,
          caseSensitive: this.caseField.checked,
          regexp: this.reField.checked,
          wholeWord: this.wordField.checked,
          replace: this.replaceField.value
        });
        ss.eq(this.query) || (this.query = ss, this.view.dispatch({
          effects: Ts.of(ss)
        }))
      }
      keydown(ss) {
        (0, us.gb)(this.view, ss, "search-panel") ? ss.preventDefault(): 13 == ss.keyCode && ss.target == this.searchField ? (ss.preventDefault(), (ss.shiftKey ? vs : ps)(this.view)) : 13 == ss.keyCode && ss.target == this.replaceField && (ss.preventDefault(), as(this.view))
      }
      update(ss) {
        for (let ws of ss.transactions)
          for (let ss of ws.effects) ss.is(Ts) && !ss.value.eq(this.query) && this.setQuery(ss.value)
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
        return this.view.state.facet(Ds).top
      }
    }

    function uw(ss, ws) {
      return ss.state.phrase(ws)
    }
    const nw = 30,
      Ew = /[\s\.,:;?!]/;

    function Jw(ss, ws) {
      let {
        from: Gs,
        to: ns
      } = ws, cs = ss.state.doc.lineAt(Gs), Es = ss.state.doc.lineAt(ns).to, Ks = Math.max(cs.from, Gs - nw), bs = Math.min(Es, ns + nw), os = ss.state.sliceDoc(Ks, bs);
      if (Ks != cs.from)
        for (let us = 0; us < nw; us++)
          if (!Ew.test(os[us + 1]) && Ew.test(os[us])) {
            os = os.slice(us);
            break
          } if (bs != Es)
        for (let us = os.length - 1; us > os.length - nw; us--)
          if (!Ew.test(os[us - 1]) && Ew.test(os[us])) {
            os = os.slice(0, us);
            break
          } return us.g.announce.of(`${ss.state.phrase("current match")}. ${os} ${ss.state.phrase("on line")} ${cs.number}.`)
    }
    const Kw = us.g.baseTheme({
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
      jw = [Ss, ns.t.low(Vs), Kw]
  },
  57050: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Hs,
      e: () => Zw,
      g: () => In,
      k: () => oE,
      o: () => iw,
      p: () => es,
      t: () => Tc,
      w: () => Gc,
      x: () => oc,
      B: () => GE,
      F: () => ic,
      G: () => qE,
      M: () => gc,
      K: () => hE,
      Q: () => Mc,
      S: () => dc,
      V: () => Rn,
      Y: () => eE,
      ab: () => Nw,
      db: () => Fc,
      fb: () => ec,
      gb: () => Ln,
      kb: () => JE,
      nb: () => EE,
      ob: () => Yc
    });
    for (var us = Gs(57041), ns = Gs(57055), cs = {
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
      }, Es = {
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
      }, Ks = "undefined" != typeof navigator && /Mac/.test(navigator.platform), bs = "undefined" != typeof navigator && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent), os = 0; os < 10; os++) cs[48 + os] = cs[96 + os] = String(os);
    for (os = 1; os <= 24; os++) cs[os + 111] = "F" + os;
    for (os = 65; os <= 90; os++) cs[os] = String.fromCharCode(os + 32), Es[os] = String.fromCharCode(os);
    for (var Zs in cs) Es.hasOwnProperty(Zs) || (Es[Zs] = cs[Zs]);
    var Us = Gs(57061);
    let Ps = "undefined" != typeof navigator ? navigator : {
        userAgent: "",
        vendor: "",
        platform: ""
      },
      xs = "undefined" != typeof document ? document : {
        documentElement: {
          style: {}
        }
      };
    const qs = /Edge\/(\d+)/.exec(Ps.userAgent),
      ks = /MSIE \d/.test(Ps.userAgent),
      Qs = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(Ps.userAgent),
      Ms = !!(ks || Qs || qs),
      ls = !Ms && /gecko\/(\d+)/i.test(Ps.userAgent),
      Cs = !Ms && /Chrome\/(\d+)/.exec(Ps.userAgent),
      ms = "webkitFontSmoothing" in xs.documentElement.style,
      gs = !Ms && /Apple Computer/.test(Ps.vendor),
      rs = gs && (/Mobile\/\w+/.test(Ps.userAgent) || Ps.maxTouchPoints > 2);
    var Ds = {
      mac: rs || /Mac/.test(Ps.platform),
      windows: /Win/.test(Ps.platform),
      linux: /Linux|X11/.test(Ps.platform),
      ie: Ms,
      ie_version: ks ? xs.documentMode || 6 : Qs ? +Qs[1] : qs ? +qs[1] : 0,
      gecko: ls,
      gecko_version: ls ? +(/Firefox\/(\d+)/.exec(Ps.userAgent) || [0, 0])[1] : 0,
      chrome: !!Cs,
      chrome_version: Cs ? +Cs[1] : 0,
      ios: rs,
      android: /Android\b/.test(Ps.userAgent),
      webkit: ms,
      webkit_version: ms ? +(/\bAppleWebKit\/(\d+)/.exec(Ps.userAgent) || [0, 0])[1] : 0,
      safari: gs,
      safari_version: gs ? +(/\bVersion\/(\d+(\.\d+)?)/.exec(Ps.userAgent) || [0, 0])[1] : 0,
      tabSize: null != xs.documentElement.style.tabSize ? "tab-size" : "-moz-tab-size"
    };

    function ys(ss, ws) {
      for (let Gs in ss) "class" == Gs && ws.class ? ws.class += " " + ss.class : "style" == Gs && ws.style ? ws.style += ";" + ss.style : ws[Gs] = ss[Gs];
      return ws
    }
    const Fs = Object.create(null);

    function zs(ss, ws, Gs) {
      if (ss == ws) return !0;
      ss || (ss = Fs), ws || (ws = Fs);
      let us = Object.keys(ss),
        ns = Object.keys(ws);
      if (us.length - (Gs && us.indexOf(Gs) > -1 ? 1 : 0) != ns.length - (Gs && ns.indexOf(Gs) > -1 ? 1 : 0)) return !1;
      for (let cs of us)
        if (cs != Gs && (-1 == ns.indexOf(cs) || ss[cs] !== ws[cs])) return !1;
      return !0
    }

    function Os(ss, ws, Gs) {
      let us = !1;
      if (ws)
        for (let ns in ws) Gs && ns in Gs || (us = !0, "style" == ns ? ss.style.cssText = "" : ss.removeAttribute(ns));
      if (Gs)
        for (let ns in Gs) ws && ws[ns] == Gs[ns] || (us = !0, "style" == ns ? ss.style.cssText = Gs[ns] : ss.setAttribute(ns, Gs[ns]));
      return us
    }

    function Is(ss) {
      let ws = Object.create(null);
      for (let Gs = 0; Gs < ss.attributes.length; Gs++) {
        let us = ss.attributes[Gs];
        ws[us.name] = us.value
      }
      return ws
    }
    class es {
      eq(ss) {
        return !1
      }
      updateDOM(ss, ws, Gs) {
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
      coordsAt(ss, ws, Gs) {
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
    var Bs = function(ss) {
      return ss[ss.Text = 0] = "Text", ss[ss.WidgetBefore = 1] = "WidgetBefore", ss[ss.WidgetAfter = 2] = "WidgetAfter", ss[ss.WidgetRange = 3] = "WidgetRange", ss
    }(Bs || (Bs = {}));
    class Hs extends us.A {
      constructor(ss, ws, Gs, us) {
        super(), this.startSide = ss, this.endSide = ws, this.widget = Gs, this.spec = us
      }
      get heightRelevant() {
        return !1
      }
      static mark(ss) {
        return new Ts(ss)
      }
      static widget(ss) {
        let ws = Math.max(-1e4, Math.min(1e4, ss.side || 0)),
          Gs = !!ss.block;
        return ws += Gs && !ss.inlineOrder ? ws > 0 ? 3e8 : -4e8 : ws > 0 ? 1e8 : -1e8, new Ss(ss, ws, ws, Gs, ss.widget || null, !1)
      }
      static replace(ss) {
        let ws, Gs, us = !!ss.block;
        if (ss.isBlockGap) ws = -5e8, Gs = 4e8;
        else {
          let {
            start: ns,
            end: cs
          } = ts(ss, us);
          ws = (ns ? us ? -3e8 : -1 : 5e8) - 1, Gs = 1 + (cs ? us ? 2e8 : 1 : -6e8)
        }
        return new Ss(ss, ws, Gs, us, ss.widget || null, !0)
      }
      static line(ss) {
        return new hs(ss)
      }
      static set(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return us.z.of(ss, ws)
      }
      hasHeight() {
        return !!this.widget && this.widget.estimatedHeight > -1
      }
    }
    Hs.none = us.z.empty;
    class Ts extends Hs {
      constructor(ss) {
        let {
          start: ws,
          end: Gs
        } = ts(ss);
        super(ws ? -1 : 5e8, Gs ? 1 : -6e8, null, ss), this.tagName = ss.tagName || "span", this.attrs = ss.class && ss.attributes ? ys(ss.attributes, {
          class: ss.class
        }) : ss.class ? {
          class: ss.class
        } : ss.attributes || Fs
      }
      eq(ss) {
        return this == ss || ss instanceof Ts && this.tagName == ss.tagName && zs(this.attrs, ss.attrs)
      }
      range(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss;
        if (ss >= ws) throw new RangeError("Mark decorations may not be empty");
        return super.range(ss, ws)
      }
    }
    Ts.prototype.point = !1;
    class hs extends Hs {
      constructor(ss) {
        super(-2e8, -2e8, null, ss)
      }
      eq(ss) {
        return ss instanceof hs && this.spec.class == ss.spec.class && zs(this.spec.attributes, ss.spec.attributes)
      }
      range(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss;
        if (ws != ss) throw new RangeError("Line decoration ranges must be zero-length");
        return super.range(ss, ws)
      }
    }
    hs.prototype.mapMode = us.r.TrackBefore, hs.prototype.point = !0;
    class Ss extends Hs {
      constructor(ss, ws, Gs, ns, cs, Es) {
        super(ws, Gs, cs, ss), this.block = ns, this.isReplace = Es, this.mapMode = ns ? ws <= 0 ? us.r.TrackBefore : us.r.TrackAfter : us.r.TrackDel
      }
      get type() {
        return this.startSide != this.endSide ? Bs.WidgetRange : this.startSide <= 0 ? Bs.WidgetBefore : Bs.WidgetAfter
      }
      get heightRelevant() {
        return this.block || !!this.widget && (this.widget.estimatedHeight >= 5 || this.widget.lineBreaks > 0)
      }
      eq(ss) {
        return ss instanceof Ss && (ws = this.widget, Gs = ss.widget, ws == Gs || !!(ws && Gs && ws.compare(Gs))) && this.block == ss.block && this.startSide == ss.startSide && this.endSide == ss.endSide;
        var ws, Gs
      }
      range(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss;
        if (this.isReplace && (ss > ws || ss == ws && this.startSide > 0 && this.endSide <= 0)) throw new RangeError("Invalid range for replacement decoration");
        if (!this.isReplace && ws != ss) throw new RangeError("Widget decorations can only have zero-length ranges");
        return super.range(ss, ws)
      }
    }

    function ts(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        {
          inclusiveStart: Gs,
          inclusiveEnd: us
        } = ss;
      return null == Gs && (Gs = ss.inclusive), null == us && (us = ss.inclusive), {
        start: null !== Gs && void 0 !== Gs ? Gs : ws,
        end: null !== us && void 0 !== us ? us : ws
      }
    }

    function Rs(ss, ws, Gs) {
      let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        ns = Gs.length - 1;
      ns >= 0 && Gs[ns] + us >= ss ? Gs[ns] = Math.max(Gs[ns], ws) : Gs.push(ss, ws)
    }
    Ss.prototype.point = !0;
    class Ws extends us.A {
      constructor(ss, ws) {
        super(), this.tagName = ss, this.attributes = ws
      }
      eq(ss) {
        return ss == this || ss instanceof Ws && this.tagName == ss.tagName && zs(this.attributes, ss.attributes)
      }
      static create(ss) {
        return new Ws(ss.tagName, ss.attributes || Fs)
      }
      static set(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return us.z.of(ss, ws)
      }
    }

    function Vs(ss) {
      let ws;
      return ws = 11 == ss.nodeType ? ss.getSelection ? ss : ss.ownerDocument : ss, ws.getSelection()
    }

    function Ls(ss, ws) {
      return !!ws && (ss == ws || ss.contains(1 != ws.nodeType ? ws.parentNode : ws))
    }

    function ps(ss, ws) {
      if (!ws.anchorNode) return !1;
      try {
        return Ls(ss, ws.anchorNode)
      } catch (Gs) {
        return !1
      }
    }

    function vs(ss) {
      return 3 == ss.nodeType ? Ew(ss, 0, ss.nodeValue.length).getClientRects() : 1 == ss.nodeType ? ss.getClientRects() : []
    }

    function Ys(ss, ws, Gs, us) {
      return !!Gs && (Ns(ss, ws, Gs, us, -1) || Ns(ss, ws, Gs, us, 1))
    }

    function as(ss) {
      for (var ws = 0;; ws++)
        if (!(ss = ss.previousSibling)) return ws
    }

    function fs(ss) {
      return 1 == ss.nodeType && /^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(ss.nodeName)
    }

    function Ns(ss, ws, Gs, us, ns) {
      for (;;) {
        if (ss == Gs && ws == us) return !0;
        if (ws == (ns < 0 ? 0 : Xs(ss))) {
          if ("DIV" == ss.nodeName) return !1;
          let Gs = ss.parentNode;
          if (!Gs || 1 != Gs.nodeType) return !1;
          ws = as(ss) + (ns < 0 ? 0 : 1), ss = Gs
        } else {
          if (1 != ss.nodeType) return !1;
          if (1 == (ss = ss.childNodes[ws + (ns < 0 ? -1 : 0)]).nodeType && "false" == ss.contentEditable) return !1;
          ws = ns < 0 ? Xs(ss) : 0
        }
      }
    }

    function Xs(ss) {
      return 3 == ss.nodeType ? ss.nodeValue.length : ss.childNodes.length
    }

    function As(ss, ws) {
      let Gs = ws ? ss.left : ss.right;
      return {
        left: Gs,
        right: Gs,
        top: ss.top,
        bottom: ss.bottom
      }
    }

    function ds(ss) {
      let ws = ss.visualViewport;
      return ws ? {
        left: 0,
        right: ws.width,
        top: 0,
        bottom: ws.height
      } : {
        left: 0,
        right: ss.innerWidth,
        top: 0,
        bottom: ss.innerHeight
      }
    }

    function is(ss, ws) {
      let Gs = ws.width / ss.offsetWidth,
        us = ws.height / ss.offsetHeight;
      return (Gs > .995 && Gs < 1.005 || !isFinite(Gs) || Math.abs(ws.width - ss.offsetWidth) < 1) && (Gs = 1), (us > .995 && us < 1.005 || !isFinite(us) || Math.abs(ws.height - ss.offsetHeight) < 1) && (us = 1), {
        scaleX: Gs,
        scaleY: us
      }
    }

    function sw(ss) {
      let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
        Gs = ss.ownerDocument,
        us = null,
        ns = null;
      for (let cs = ss.parentNode; cs && (cs != Gs.body && (ws && !us || !ns));)
        if (1 == cs.nodeType) !ns && cs.scrollHeight > cs.clientHeight && (ns = cs), ws && !us && cs.scrollWidth > cs.clientWidth && (us = cs), cs = cs.assignedSlot || cs.parentNode;
        else {
          if (11 != cs.nodeType) break;
          cs = cs.host
        } return {
        x: us,
        y: ns
      }
    }
    Ws.prototype.startSide = Ws.prototype.endSide = -1;
    class ww {
      constructor() {
        this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0
      }
      eq(ss) {
        return this.anchorNode == ss.anchorNode && this.anchorOffset == ss.anchorOffset && this.focusNode == ss.focusNode && this.focusOffset == ss.focusOffset
      }
      setRange(ss) {
        let {
          anchorNode: ws,
          focusNode: Gs
        } = ss;
        this.set(ws, Math.min(ss.anchorOffset, ws ? Xs(ws) : 0), Gs, Math.min(ss.focusOffset, Gs ? Xs(Gs) : 0))
      }
      set(ss, ws, Gs, us) {
        this.anchorNode = ss, this.anchorOffset = ws, this.focusNode = Gs, this.focusOffset = us
      }
    }
    let Gw, uw = null;

    function nw(ss) {
      if (ss.setActive) return ss.setActive();
      if (uw) return ss.focus(uw);
      let ws = [];
      for (let Gs = ss; Gs && (ws.push(Gs, Gs.scrollTop, Gs.scrollLeft), Gs != Gs.ownerDocument); Gs = Gs.parentNode);
      if (ss.focus(null == uw ? {
          get preventScroll() {
            return uw = {
              preventScroll: !0
            }, !0
          }
        } : void 0), !uw) {
        uw = !1;
        for (let ss = 0; ss < ws.length;) {
          let Gs = ws[ss++],
            us = ws[ss++],
            ns = ws[ss++];
          Gs.scrollTop != us && (Gs.scrollTop = us), Gs.scrollLeft != ns && (Gs.scrollLeft = ns)
        }
      }
    }

    function Ew(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ws,
        us = Gw || (Gw = document.createRange());
      return us.setEnd(ss, Gs), us.setStart(ss, ws), us
    }

    function Jw(ss, ws, Gs, us) {
      let ns = {
        key: ws,
        code: ws,
        keyCode: Gs,
        which: Gs,
        cancelable: !0
      };
      us && ({
        altKey: ns.altKey,
        ctrlKey: ns.ctrlKey,
        shiftKey: ns.shiftKey,
        metaKey: ns.metaKey
      } = us);
      let cs = new KeyboardEvent("keydown", ns);
      cs.synthetic = !0, ss.dispatchEvent(cs);
      let Es = new KeyboardEvent("keyup", ns);
      return Es.synthetic = !0, ss.dispatchEvent(Es), cs.defaultPrevented || Es.defaultPrevented
    }

    function Kw(ss) {
      return ss instanceof Window ? ss.pageYOffset > Math.max(0, ss.document.documentElement.scrollHeight - ss.innerHeight - 4) : ss.scrollTop > Math.max(1, ss.scrollHeight - ss.clientHeight - 4)
    }

    function jw(ss, ws) {
      for (let Gs = ss, us = ws;;) {
        if (3 == Gs.nodeType && us > 0) return {
          node: Gs,
          offset: us
        };
        if (1 == Gs.nodeType && us > 0) {
          if ("false" == Gs.contentEditable) return null;
          Gs = Gs.childNodes[us - 1], us = Xs(Gs)
        } else {
          if (!Gs.parentNode || fs(Gs)) return null;
          us = as(Gs), Gs = Gs.parentNode
        }
      }
    }

    function bw(ss, ws) {
      for (let Gs = ss, us = ws;;) {
        if (3 == Gs.nodeType && us < Gs.nodeValue.length) return {
          node: Gs,
          offset: us
        };
        if (1 == Gs.nodeType && us < Gs.childNodes.length) {
          if ("false" == Gs.contentEditable) return null;
          Gs = Gs.childNodes[us], us = 0
        } else {
          if (!Gs.parentNode || fs(Gs)) return null;
          us = as(Gs) + 1, Gs = Gs.parentNode
        }
      }
    }
    Ds.safari && Ds.safari_version >= 26 && (uw = !1);
    class ow {
      constructor(ss, ws) {
        let Gs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.node = ss, this.offset = ws, this.precise = Gs
      }
      static before(ss, ws) {
        return new ow(ss.parentNode, as(ss), ws)
      }
      static after(ss, ws) {
        return new ow(ss.parentNode, as(ss) + 1, ws)
      }
    }
    var Zw = function(ss) {
      return ss[ss.LTR = 0] = "LTR", ss[ss.RTL = 1] = "RTL", ss
    }(Zw || (Zw = {}));
    const Uw = Zw.LTR,
      Pw = Zw.RTL;

    function xw(ss) {
      let ws = [];
      for (let Gs = 0; Gs < ss.length; Gs++) ws.push(1 << +ss[Gs]);
      return ws
    }
    const qw = xw("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"),
      kw = xw("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333"),
      Qw = Object.create(null),
      Mw = [];
    for (let SE of ["()", "[]", "{}"]) {
      let ss = SE.charCodeAt(0),
        ws = SE.charCodeAt(1);
      Qw[ss] = ws, Qw[ws] = -ss
    }

    function lw(ss) {
      return ss <= 247 ? qw[ss] : 1424 <= ss && ss <= 1524 ? 2 : 1536 <= ss && ss <= 1785 ? kw[ss - 1536] : 1774 <= ss && ss <= 2220 ? 4 : 8192 <= ss && ss <= 8204 ? 256 : 64336 <= ss && ss <= 65023 ? 4 : 1
    }
    const Cw = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/;
    class mw {
      get dir() {
        return this.level % 2 ? Pw : Uw
      }
      constructor(ss, ws, Gs) {
        this.from = ss, this.to = ws, this.level = Gs
      }
      side(ss, ws) {
        return this.dir == ws == ss ? this.to : this.from
      }
      forward(ss, ws) {
        return ss == (this.dir == ws)
      }
      static find(ss, ws, Gs, us) {
        let ns = -1;
        for (let cs = 0; cs < ss.length; cs++) {
          let Es = ss[cs];
          if (Es.from <= ws && Es.to >= ws) {
            if (Es.level == Gs) return cs;
            (ns < 0 || (0 != us ? us < 0 ? Es.from < ws : Es.to > ws : ss[ns].level > Es.level)) && (ns = cs)
          }
        }
        if (ns < 0) throw new RangeError("Index out of range");
        return ns
      }
    }

    function gw(ss, ws) {
      if (ss.length != ws.length) return !1;
      for (let Gs = 0; Gs < ss.length; Gs++) {
        let us = ss[Gs],
          ns = ws[Gs];
        if (us.from != ns.from || us.to != ns.to || us.direction != ns.direction || !gw(us.inner, ns.inner)) return !1
      }
      return !0
    }
    const rw = [];

    function Dw(ss, ws, Gs, us, ns, cs, Es) {
      let Ks = us % 2 ? 2 : 1;
      if (us % 2 == ns % 2)
        for (let bs = ws, os = 0; bs < Gs;) {
          let ws = !0,
            Zs = !1;
          if (os == cs.length || bs < cs[os].from) {
            let ss = rw[bs];
            ss != Ks && (ws = !1, Zs = 16 == ss)
          }
          let Us = ws || 1 != Ks ? null : [],
            Ps = ws ? us : us + 1,
            xs = bs;
          ss: for (;;)
            if (os < cs.length && xs == cs[os].from) {
              if (Zs) break ss;
              let qs = cs[os];
              if (!ws)
                for (let ss = qs.to, ws = os + 1;;) {
                  if (ss == Gs) break ss;
                  if (!(ws < cs.length && cs[ws].from == ss)) {
                    if (rw[ss] == Ks) break ss;
                    break
                  }
                  ss = cs[ws++].to
                }
              if (os++, Us) Us.push(qs);
              else {
                qs.from > bs && Es.push(new mw(bs, qs.from, Ps)), yw(ss, qs.direction == Uw != !(Ps % 2) ? us + 1 : us, ns, qs.inner, qs.from, qs.to, Es), bs = qs.to
              }
              xs = qs.to
            } else {
              if (xs == Gs || (ws ? rw[xs] != Ks : rw[xs] == Ks)) break;
              xs++
            } Us ? Dw(ss, bs, xs, us + 1, ns, Us, Es) : bs < xs && Es.push(new mw(bs, xs, Ps)), bs = xs
        } else
          for (let bs = Gs, os = cs.length; bs > ws;) {
            let Gs = !0,
              Zs = !1;
            if (!os || bs > cs[os - 1].to) {
              let ss = rw[bs - 1];
              ss != Ks && (Gs = !1, Zs = 16 == ss)
            }
            let Us = Gs || 1 != Ks ? null : [],
              Ps = Gs ? us : us + 1,
              xs = bs;
            ss: for (;;)
              if (os && xs == cs[os - 1].to) {
                if (Zs) break ss;
                let qs = cs[--os];
                if (!Gs)
                  for (let ss = qs.from, Gs = os;;) {
                    if (ss == ws) break ss;
                    if (!Gs || cs[Gs - 1].to != ss) {
                      if (rw[ss - 1] == Ks) break ss;
                      break
                    }
                    ss = cs[--Gs].from
                  }
                if (Us) Us.push(qs);
                else {
                  qs.to < bs && Es.push(new mw(qs.to, bs, Ps)), yw(ss, qs.direction == Uw != !(Ps % 2) ? us + 1 : us, ns, qs.inner, qs.from, qs.to, Es), bs = qs.from
                }
                xs = qs.from
              } else {
                if (xs == ws || (Gs ? rw[xs - 1] != Ks : rw[xs - 1] == Ks)) break;
                xs--
              } Us ? Dw(ss, xs, bs, us + 1, ns, Us, Es) : xs < bs && Es.push(new mw(xs, bs, Ps)), bs = xs
          }
    }

    function yw(ss, ws, Gs, us, ns, cs, Es) {
      let Ks = ws % 2 ? 2 : 1;
      ! function(ss, ws, Gs, us, ns) {
        for (let cs = 0; cs <= us.length; cs++) {
          let Es = cs ? us[cs - 1].to : ws,
            Ks = cs < us.length ? us[cs].from : Gs,
            bs = cs ? 256 : ns;
          for (let ws = Es, Gs = bs, us = bs; ws < Ks; ws++) {
            let ns = lw(ss.charCodeAt(ws));
            512 == ns ? ns = Gs : 8 == ns && 4 == us && (ns = 16), rw[ws] = 4 == ns ? 2 : ns, 7 & ns && (us = ns), Gs = ns
          }
          for (let ss = Es, ws = bs, us = bs; ss < Ks; ss++) {
            let ns = rw[ss];
            if (128 == ns) ss < Ks - 1 && ws == rw[ss + 1] && 24 & ws ? ns = rw[ss] = ws : rw[ss] = 256;
            else if (64 == ns) {
              let ns = ss + 1;
              for (; ns < Ks && 64 == rw[ns];) ns++;
              let cs = ss && 8 == ws || ns < Gs && 8 == rw[ns] ? 1 == us ? 1 : 8 : 256;
              for (let ws = ss; ws < ns; ws++) rw[ws] = cs;
              ss = ns - 1
            } else 8 == ns && 1 == us && (rw[ss] = 1);
            ws = ns, 7 & ns && (us = ns)
          }
        }
      }(ss, ns, cs, us, Ks),
      function(ss, ws, Gs, us, ns) {
        let cs = 1 == ns ? 2 : 1;
        for (let Es = 0, Ks = 0, bs = 0; Es <= us.length; Es++) {
          let os = Es ? us[Es - 1].to : ws,
            Zs = Es < us.length ? us[Es].from : Gs;
          for (let ws, Gs, us, Es = os; Es < Zs; Es++)
            if (Gs = Qw[ws = ss.charCodeAt(Es)])
              if (Gs < 0) {
                for (let ss = Ks - 3; ss >= 0; ss -= 3)
                  if (Mw[ss + 1] == -Gs) {
                    let ws = Mw[ss + 2],
                      Gs = 2 & ws ? ns : 4 & ws ? 1 & ws ? cs : ns : 0;
                    Gs && (rw[Es] = rw[Mw[ss]] = Gs), Ks = ss;
                    break
                  }
              } else {
                if (189 == Mw.length) break;
                Mw[Ks++] = Es, Mw[Ks++] = ws, Mw[Ks++] = bs
              }
          else if (2 == (us = rw[Es]) || 1 == us) {
            let ss = us == ns;
            bs = ss ? 0 : 1;
            for (let ws = Ks - 3; ws >= 0; ws -= 3) {
              let Gs = Mw[ws + 2];
              if (2 & Gs) break;
              if (ss) Mw[ws + 2] |= 2;
              else {
                if (4 & Gs) break;
                Mw[ws + 2] |= 4
              }
            }
          }
        }
      }(ss, ns, cs, us, Ks),
      function(ss, ws, Gs, us) {
        for (let ns = 0, cs = us; ns <= Gs.length; ns++) {
          let Es = ns ? Gs[ns - 1].to : ss,
            Ks = ns < Gs.length ? Gs[ns].from : ws;
          for (let bs = Es; bs < Ks;) {
            let Es = rw[bs];
            if (256 == Es) {
              let Es = bs + 1;
              for (;;)
                if (Es == Ks) {
                  if (ns == Gs.length) break;
                  Es = Gs[ns++].to, Ks = ns < Gs.length ? Gs[ns].from : ws
                } else {
                  if (256 != rw[Es]) break;
                  Es++
                } let os = 1 == cs,
                Zs = os == (1 == (Es < ws ? rw[Es] : us)) ? os ? 1 : 2 : us;
              for (let ws = Es, us = ns, cs = us ? Gs[us - 1].to : ss; ws > bs;) ws == cs && (ws = Gs[--us].from, cs = us ? Gs[us - 1].to : ss), rw[--ws] = Zs;
              bs = Es
            } else cs = Es, bs++
          }
        }
      }(ns, cs, us, Ks), Dw(ss, ns, cs, ws, Gs, us, Es)
    }

    function Fw(ss, ws, Gs) {
      if (!ss) return [new mw(0, 0, ws == Pw ? 1 : 0)];
      if (ws == Uw && !Gs.length && !Cw.test(ss)) return zw(ss.length);
      if (Gs.length)
        for (; ss.length > rw.length;) rw[rw.length] = 256;
      let us = [],
        ns = ws == Uw ? 0 : 1;
      return yw(ss, ns, ns, Gs, 0, ss.length, us), us
    }

    function zw(ss) {
      return [new mw(0, ss, 0)]
    }
    let Ow = "";

    function Iw(ss, ws, Gs, ns, cs) {
      var Es;
      let Ks = ns.head - ss.from,
        bs = mw.find(ws, Ks, null !== (Es = ns.bidiLevel) && void 0 !== Es ? Es : -1, ns.assoc),
        os = ws[bs],
        Zs = os.side(cs, Gs);
      if (Ks == Zs) {
        let ss = bs += cs ? 1 : -1;
        if (ss < 0 || ss >= ws.length) return null;
        os = ws[bs = ss], Ks = os.side(!cs, Gs), Zs = os.side(cs, Gs)
      }
      let Us = (0, us.ab)(ss.text, Ks, os.forward(cs, Gs));
      (Us < os.from || Us > os.to) && (Us = Zs), Ow = ss.text.slice(Math.min(Ks, Us), Math.max(Ks, Us));
      let Ps = bs == (cs ? ws.length - 1 : 0) ? null : ws[bs + (cs ? 1 : -1)];
      return Ps && Us == Zs && Ps.level + (cs ? 0 : 1) < os.level ? us.k.cursor(Ps.side(!cs, Gs) + ss.from, Ps.forward(cs, Gs) ? 1 : -1, Ps.level) : us.k.cursor(Us + ss.from, os.forward(cs, Gs) ? -1 : 1, os.level)
    }

    function ew(ss, ws, Gs) {
      for (let us = ws; us < Gs; us++) {
        let ws = lw(ss.charCodeAt(us));
        if (1 == ws) return Uw;
        if (2 == ws || 4 == ws) return Pw
      }
      return Uw
    }
    const Bw = us.q.define(),
      Hw = us.q.define(),
      Tw = us.q.define(),
      hw = us.q.define(),
      Sw = us.q.define(),
      tw = us.q.define(),
      Rw = us.q.define(),
      Ww = us.q.define(),
      Vw = us.q.define(),
      Lw = us.q.define({
        combine: ss => ss.some((ss => ss))
      }),
      pw = us.q.define({
        combine: ss => ss.some((ss => ss))
      }),
      vw = us.q.define();
    class Yw {
      constructor(ss, ws, Gs, us, ns) {
        let cs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.range = ss, this.y = ws, this.x = Gs, this.yMargin = us, this.xMargin = ns, this.isSnapshot = cs
      }
      map(ss) {
        return ss.empty ? this : new Yw(this.range.map(ss), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
      clip(ss) {
        return this.range.to <= ss.doc.length ? this : new Yw(us.k.cursor(ss.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
    }
    const aw = us.C.define({
        map: (ss, ws) => ss.map(ws)
      }),
      fw = us.C.define();

    function Nw(ss, ws, Gs) {
      let us = ss.facet(hw);
      us.length ? us[0](ws) : window.onerror && window.onerror(String(ws), Gs, void 0, void 0, ws) || (Gs ? console.error(Gs + ":", ws) : console.error(ws))
    }
    const Xw = us.q.define({
      combine: ss => !ss.length || ss[0]
    });
    let Aw = 0;
    const dw = us.q.define({
      combine: ss => ss.filter(((ws, Gs) => {
        for (let us = 0; us < Gs; us++)
          if (ss[us].plugin == ws.plugin) return !1;
        return !0
      }))
    });
    class iw {
      constructor(ss, ws, Gs, us, ns) {
        this.id = ss, this.create = ws, this.domEventHandlers = Gs, this.domEventObservers = us, this.baseExtensions = ns(this), this.extension = this.baseExtensions.concat(dw.of({
          plugin: this,
          arg: void 0
        }))
      }
      of(ss) {
        return this.baseExtensions.concat(dw.of({
          plugin: this,
          arg: ss
        }))
      }
      static define(ss, ws) {
        const {
          eventHandlers: Gs,
          eventObservers: us,
          provide: ns,
          zw: cs
        } = ws || {};
        return new iw(Aw++, ss, Gs, us, (ss => {
          let ws = [];
          return cs && ws.push(uG.of((ws => {
            let Gs = ws.plugin(ss);
            return Gs ? cs(Gs) : Hs.none
          }))), ns && ws.push(ns(ss)), ws
        }))
      }
      static fromClass(ss, ws) {
        return iw.define(((ws, Gs) => new ss(ws, Gs)), ws)
      }
    }
    class sG {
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
            } catch (ws) {
              if (Nw(ss.state, ws, "CodeMirror plugin crashed"), this.value.destroy) try {
                this.value.destroy()
              } catch (Gs) {}
              this.deactivate()
            }
          }
        } else if (this.spec) try {
          this.value = this.spec.plugin.create(ss, this.spec.arg)
        } catch (ws) {
          Nw(ss.state, ws, "CodeMirror plugin crashed"), this.deactivate()
        }
        return this
      }
      destroy(ss) {
        var ws;
        if (null === (ws = this.value) || void 0 === ws ? void 0 : ws.destroy) try {
          this.value.destroy()
        } catch (Gs) {
          Nw(ss.state, Gs, "CodeMirror plugin crashed")
        }
      }
      deactivate() {
        this.spec = this.value = null
      }
    }
    const wG = us.q.define(),
      GG = us.q.define(),
      uG = us.q.define(),
      nG = us.q.define(),
      cG = us.q.define(),
      EG = us.q.define(),
      JG = us.q.define();

    function KG(ss, ws) {
      let Gs = ss.state.facet(JG);
      if (!Gs.length) return Gs;
      let ns = Gs.map((ws => ws instanceof Function ? ws(ss) : ws)),
        cs = [];
      return us.z.spans(ns, ws.from, ws.to, {
        point() {},
        span(ss, Gs, us, ns) {
          let Es = ss - ws.from,
            Ks = Gs - ws.from,
            bs = cs;
          for (let cs = us.length - 1; cs >= 0; cs--, ns--) {
            let ss, Gs = us[cs].spec.bidiIsolate;
            if (null == Gs && (Gs = ew(ws.text, Es, Ks)), ns > 0 && bs.length && (ss = bs[bs.length - 1]).to == Es && ss.direction == Gs) ss.to = Ks, bs = ss.inner;
            else {
              let ss = {
                from: Es,
                to: Ks,
                direction: Gs,
                inner: []
              };
              bs.push(ss), bs = ss.inner
            }
          }
        }
      }), cs
    }
    const jG = us.q.define();

    function bG(ss) {
      let ws = 0,
        Gs = 0,
        us = 0,
        ns = 0;
      for (let cs of ss.state.facet(jG)) {
        let Es = cs(ss);
        Es && (null != Es.left && (ws = Math.max(ws, Es.left)), null != Es.right && (Gs = Math.max(Gs, Es.right)), null != Es.top && (us = Math.max(us, Es.top)), null != Es.bottom && (ns = Math.max(ns, Es.bottom)))
      }
      return {
        left: ws,
        right: Gs,
        top: us,
        bottom: ns
      }
    }
    const oG = us.q.define();
    class ZG {
      constructor(ss, ws, Gs, us) {
        this.fromA = ss, this.toA = ws, this.fromB = Gs, this.toB = us
      }
      join(ss) {
        return new ZG(Math.min(this.fromA, ss.fromA), Math.max(this.toA, ss.toA), Math.min(this.fromB, ss.fromB), Math.max(this.toB, ss.toB))
      }
      addToSet(ss) {
        let ws = ss.length,
          Gs = this;
        for (; ws > 0; ws--) {
          let us = ss[ws - 1];
          if (!(us.fromA > Gs.toA)) {
            if (us.toA < Gs.fromA) break;
            Gs = Gs.join(us), ss.splice(ws - 1, 1)
          }
        }
        return ss.splice(ws, 0, Gs), ss
      }
      static extendWithRanges(ss, ws) {
        if (0 == ws.length) return ss;
        let Gs = [];
        for (let us = 0, ns = 0, cs = 0;;) {
          let Es = us < ss.length ? ss[us].fromB : 1e9,
            Ks = ns < ws.length ? ws[ns] : 1e9,
            bs = Math.min(Es, Ks);
          if (1e9 == bs) break;
          let os = bs + cs,
            Zs = bs,
            Us = os;
          for (;;)
            if (ns < ws.length && ws[ns] <= Zs) {
              let Gs = ws[ns + 1];
              ns += 2, Zs = Math.max(Zs, Gs);
              for (let ws = us; ws < ss.length && ss[ws].fromB <= Zs; ws++) cs = ss[ws].toA - ss[ws].toB;
              Us = Math.max(Us, Gs + cs)
            } else {
              if (!(us < ss.length && ss[us].fromB <= Zs)) break;
              {
                let ws = ss[us++];
                Zs = Math.max(Zs, ws.toB), Us = Math.max(Us, ws.toA), cs = ws.toA - ws.toB
              }
            } Gs.push(new ZG(os, Us, bs, Zs))
        }
        return Gs
      }
    }
    class UG {
      constructor(ss, ws, Gs) {
        this.view = ss, this.state = ws, this.transactions = Gs, this.flags = 0, this.startState = ss.state, this.changes = us.ChangeSet.empty(this.startState.doc.length);
        for (let us of Gs) this.changes = this.changes.compose(us.changes);
        let ns = [];
        this.changes.iterChangedRanges(((ss, ws, Gs, us) => ns.push(new ZG(ss, ws, Gs, us)))), this.changedRanges = ns
      }
      static create(ss, ws, Gs) {
        return new UG(ss, ws, Gs)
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
    const PG = [];
    class xG {
      constructor(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.dom = ss, this.length = ws, this.flags = Gs, this.parent = null, ss.cmTile = this
      }
      get breakAfter() {
        return 1 & this.flags
      }
      get children() {
        return PG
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
          ss && function(ss, ws) {
            for (let Gs = ss.attributes.length - 1; Gs >= 0; Gs--) {
              let us = ss.attributes[Gs].name;
              null == ws[us] && ss.removeAttribute(us)
            }
            for (let Gs in ws) {
              let us = ws[Gs];
              "style" == Gs ? ss.style.cssText = us : ss.getAttribute(Gs) != us && ss.setAttribute(Gs, us)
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
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.posAtStart;
        for (let Gs of this.children) {
          if (Gs == ss) return ws;
          ws += Gs.length + Gs.breakAfter
        }
        throw new RangeError("Invalid child in posBefore")
      }
      posAfter(ss) {
        return this.posBefore(ss) + ss.length
      }
      covers(ss) {
        return !0
      }
      coordsIn(ss, ws) {
        return null
      }
      domPosFor(ss, ws) {
        let Gs = as(this.dom),
          us = this.length ? ss > 0 : ws > 0;
        return new ow(this.parent.dom, Gs + (us ? 1 : 0), 0 == ss || ss == this.length)
      }
      markDirty(ss) {
        this.flags &= -3, ss && (this.flags |= 4), this.parent && 2 & this.parent.flags && this.parent.markDirty(!1)
      }
      get overrideDOMText() {
        return null
      }
      get root() {
        for (let ss = this; ss; ss = ss.parent)
          if (ss instanceof QG) return ss;
        return null
      }
      static get(ss) {
        return ss.cmTile
      }
    }
    class qG extends xG {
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
        let ws, Gs = this.dom,
          us = null,
          ns = (null === ss || void 0 === ss ? void 0 : ss.node) == Gs ? ss : null,
          cs = 0;
        for (let Es of this.children) {
          if (Es.sync(ss), cs += Es.length + Es.breakAfter, ws = us ? us.nextSibling : Gs.firstChild, ns && ws != Es.dom && (ns.written = !0), Es.dom.parentNode == Gs)
            for (; ws && ws != Es.dom;) ws = kG(ws);
          else Gs.insertBefore(Es.dom, ws);
          us = Es.dom
        }
        for (ws = us ? us.nextSibling : Gs.firstChild, ns && ws && (ns.written = !0); ws;) ws = kG(ws);
        this.length = cs
      }
    }

    function kG(ss) {
      let ws = ss.nextSibling;
      return ss.parentNode.removeChild(ss), ws
    }
    class QG extends qG {
      constructor(ss, ws) {
        super(ws), this.view = ss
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
          let ws = xG.get(ss);
          if (ws && this.owns(ws)) return ws;
          ss = ss.parentNode
        }
      }
      blockTiles(ss) {
        for (let ws = [], Gs = this, us = 0, ns = 0;;)
          if (us == Gs.children.length) {
            if (!ws.length) return;
            Gs = Gs.parent, Gs.breakAfter && ns++, us = ws.pop()
          } else {
            let cs = Gs.children[us++];
            if (cs instanceof MG) ws.push(us), Gs = cs, us = 0;
            else {
              let ws = ns + cs.length,
                Gs = ss(cs, ns);
              if (void 0 !== Gs) return Gs;
              ns = ws + cs.breakAfter
            }
          }
      }
      resolveBlock(ss, ws) {
        let Gs, us, ns = -1,
          cs = -1;
        if (this.blockTiles(((Es, Ks) => {
            let bs = Ks + Es.length;
            if (ss >= Ks && ss <= bs) {
              if (Es.isWidget() && ws >= -1 && ws <= 1) {
                if (32 & Es.flags) return !0;
                16 & Es.flags && (Gs = void 0)
              }(Ks < ss || ss == bs && (ws < -1 ? Es.length : Es.covers(1))) && (!Gs || !Es.isWidget() && Gs.isWidget()) && (Gs = Es, ns = ss - Ks), (bs > ss || ss == Ks && (ws > 1 ? Es.length : Es.covers(-1))) && (!us || !Es.isWidget() && us.isWidget()) && (us = Es, cs = ss - Ks)
            }
          })), !Gs && !us) throw new Error("No tile at position " + ss);
        return Gs && ws < 0 || !us ? {
          tile: Gs,
          offset: ns
        } : {
          tile: us,
          offset: cs
        }
      }
    }
    class MG extends qG {
      constructor(ss, ws) {
        super(ss), this.wrapper = ws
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
      static of (ss, ws) {
        let Gs = new MG(ws || document.createElement(ss.tagName), ss);
        return ws || (Gs.flags |= 4), Gs
      }
    }
    class lG extends qG {
      constructor(ss, ws) {
        super(ss), this.attrs = ws
      }
      isLine() {
        return !0
      }
      static start(ss, ws, Gs) {
        let us = new lG(ws || document.createElement("div"), ss);
        return ws && Gs || (us.flags |= 4), us
      }
      get domAttrs() {
        return this.attrs
      }
      resolveInline(ss, ws, Gs) {
        let us = null,
          ns = -1,
          cs = null,
          Es = -1;
        ! function ss(Ks, bs) {
          for (let os = 0, Zs = 0; os < Ks.children.length && Zs <= bs; os++) {
            let Us = Ks.children[os],
              Ps = Zs + Us.length;
            Ps >= bs && (Us.isComposite() ? ss(Us, bs - Zs) : (!cs || cs.isHidden && (ws > 0 || Gs && CG(cs, Us))) && (Ps > bs || 32 & Us.flags) ? (cs = Us, Es = bs - Zs) : (Zs < bs || 16 & Us.flags && !Us.isHidden) && (us = Us, ns = bs - Zs)), Zs = Ps
          }
        }(this, ss);
        let Ks = (ws < 0 ? us : cs) || us || cs;
        return Ks ? {
          tile: Ks,
          offset: Ks == us ? ns : Es
        } : null
      }
      coordsIn(ss, ws) {
        let Gs = this.resolveInline(ss, ws, !0);
        return Gs ? Gs.tile.coordsIn(Math.max(0, Gs.offset), ws) : function(ss) {
          let ws = ss.dom.lastChild;
          if (!ws) return ss.dom.getBoundingClientRect();
          let Gs = vs(ws);
          return Gs[Gs.length - 1] || null
        }(this)
      }
      domIn(ss, ws) {
        let Gs = this.resolveInline(ss, ws);
        if (Gs) {
          let {
            tile: ss,
            offset: us
          } = Gs;
          if (this.dom.contains(ss.dom)) return ss.isText() ? new ow(ss.dom, Math.min(ss.dom.nodeValue.length, us)) : ss.domPosFor(us, 16 & ss.flags ? 1 : 32 & ss.flags ? -1 : ws);
          let ns = Gs.tile.parent,
            cs = !1;
          for (let ws of ns.children) {
            if (cs) return new ow(ws.dom, 0);
            ws == Gs.tile && (cs = !0)
          }
        }
        return new ow(this.dom, 0)
      }
    }

    function CG(ss, ws) {
      let Gs = ss.coordsIn(0, 1),
        us = ws.coordsIn(0, 1);
      return Gs && us && us.top < Gs.bottom
    }
    class mG extends qG {
      constructor(ss, ws) {
        super(ss), this.mark = ws
      }
      get domAttrs() {
        return this.mark.attrs
      }
      static of (ss, ws) {
        let Gs = new mG(ws || document.createElement(ss.tagName), ss);
        return ws || (Gs.flags |= 4), Gs
      }
    }
    class gG extends xG {
      constructor(ss, ws) {
        super(ss, ws.length), this.text = ws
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
      coordsIn(ss, ws) {
        let Gs = this.dom.nodeValue.length;
        ss > Gs && (ss = Gs);
        let us = ss,
          ns = ss,
          cs = 0;
        0 == ss && ws < 0 || ss == Gs && ws >= 0 ? Ds.chrome || Ds.gecko || (ss ? (us--, cs = 1) : ns < Gs && (ns++, cs = -1)) : ws < 0 ? us-- : ns < Gs && ns++;
        let Es = Ew(this.dom, us, ns).getClientRects();
        if (!Es.length) return null;
        let Ks = Es[(cs ? cs < 0 : ws >= 0) ? 0 : Es.length - 1];
        return Ds.safari && !cs && 0 == Ks.width && (Ks = Array.prototype.find.call(Es, (ss => ss.width)) || Ks), cs ? As(Ks, cs < 0) : Ks || null
      }
      static of (ss, ws) {
        let Gs = new gG(ws || document.createTextNode(ss), ss);
        return ws || (Gs.flags |= 2), Gs
      }
    }
    class rG extends xG {
      constructor(ss, ws, Gs, us) {
        super(ss, ws, us), this.widget = Gs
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
      coordsIn(ss, ws) {
        return this.coordsInWidget(ss, ws, !1)
      }
      coordsInWidget(ss, ws, Gs) {
        let us = this.widget.coordsAt(this.dom, ss, ws);
        if (us) return us;
        if (Gs) return As(this.dom.getBoundingClientRect(), this.length ? 0 == ss : ws <= 0);
        {
          let ws = this.dom.getClientRects(),
            Gs = null;
          if (!ws.length) return null;
          let us = !!(16 & this.flags) || !(32 & this.flags) && ss > 0;
          for (let ns = us ? ws.length - 1 : 0; Gs = ws[ns], !(ss > 0 ? 0 == ns : ns == ws.length - 1 || Gs.top < Gs.bottom); ns += us ? -1 : 1);
          return As(Gs, !us)
        }
      }
      get overrideDOMText() {
        if (!this.length) return us.H.empty;
        let {
          root: ss
        } = this;
        if (!ss) return us.H.empty;
        let ws = this.posAtStart;
        return ss.view.state.doc.slice(ws, ws + this.length)
      }
      destroy() {
        super.destroy(), this.widget.destroy(this.dom)
      }
      static of (ss, ws, Gs, us, ns) {
        return ns || (ns = ss.toDOM(ws), ss.editable || (ns.contentEditable = "false")), new rG(ns, Gs, ss, us)
      }
    }
    class DG extends xG {
      constructor(ss) {
        let ws = document.createElement("img");
        ws.className = "cm-widgetBuffer", ws.setAttribute("aria-hidden", "true"), super(ws, 0, ss)
      }
      get isHidden() {
        return !0
      }
      get overrideDOMText() {
        return us.H.empty
      }
      coordsIn(ss) {
        return this.dom.getBoundingClientRect()
      }
    }
    class yG {
      constructor(ss) {
        this.index = 0, this.beforeBreak = !1, this.parents = [], this.tile = ss
      }
      advance(ss, ws, Gs) {
        let {
          tile: us,
          index: ns,
          beforeBreak: cs,
          parents: Es
        } = this;
        for (; ss || ws > 0;)
          if (us.isComposite())
            if (cs) {
              if (!ss) break;
              Gs && Gs.break(), ss--, cs = !1
            } else if (ns == us.children.length) {
          if (!ss && !Es.length) break;
          Gs && Gs.leave(us), cs = !!us.breakAfter, ({
            tile: us,
            index: ns
          } = Es.pop()), ns++
        } else {
          let Ks = us.children[ns],
            bs = Ks.breakAfter;
          !(ws > 0 ? Ks.length <= ss : Ks.length < ss) || Gs && !1 === Gs.skip(Ks, 0, Ks.length) && Ks.isComposite ? (Es.push({
            tile: us,
            index: ns
          }), us = Ks, ns = 0, Gs && Ks.isComposite() && Gs.enter(Ks)) : (cs = !!bs, ns++, ss -= Ks.length)
        } else if (ns == us.length) cs = !!us.breakAfter, ({
          tile: us,
          index: ns
        } = Es.pop()), ns++;
        else {
          if (!ss) break;
          {
            let ws = Math.min(ss, us.length - ns);
            Gs && Gs.skip(us, ns, ns + ws), ss -= ws, ns += ws
          }
        }
        return this.tile = us, this.index = ns, this.beforeBreak = cs, this
      }
      get root() {
        return this.parents.length ? this.parents[0].tile : this.tile
      }
    }
    class FG {
      constructor(ss, ws, Gs, us) {
        this.from = ss, this.to = ws, this.wrapper = Gs, this.rank = us
      }
    }
    class zG {
      constructor(ss, ws, Gs) {
        this.cache = ss, this.root = ws, this.blockWrappers = Gs, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.wrappers = [], this.wrapperPos = 0
      }
      addText(ss, ws, Gs, us) {
        var ns;
        this.flushBuffer();
        let cs = this.ensureMarks(ws, Gs),
          Es = cs.lastChild;
        if (Es && Es.isText() && !(8 & Es.flags) && Es.length + ss.length < 512) {
          this.cache.reused.set(Es, 2), (cs.children[cs.children.length - 1] = new gG(Es.dom, Es.text + ss)).parent = cs
        } else cs.append(us || gG.of(ss, null === (ns = this.cache.find(gG)) || void 0 === ns ? void 0 : ns.dom));
        this.pos += ss.length, this.afterWidget = null
      }
      addComposition(ss, ws) {
        let Gs = this.curLine;
        Gs.dom != ws.line.dom && (Gs.setDOM(this.cache.reused.has(ws.line) ? hG(ws.line.dom) : ws.line.dom), this.cache.reused.set(ws.line, 2));
        let us = Gs;
        for (let Es = ws.marks.length - 1; Es >= 0; Es--) {
          let ss = ws.marks[Es],
            Gs = us.lastChild;
          if (Gs instanceof mG && Gs.mark.eq(ss.mark)) Gs.dom != ss.dom && Gs.setDOM(hG(ss.dom)), us = Gs;
          else {
            if (this.cache.reused.get(ss)) {
              let ws = xG.get(ss.dom);
              ws && ws.setDOM(hG(ss.dom))
            }
            let ws = mG.of(ss.mark, ss.dom);
            us.append(ws), us = ws
          }
          this.cache.reused.set(ss, 2)
        }
        let ns = xG.get(ss.text);
        ns && this.cache.reused.set(ns, 2);
        let cs = new gG(ss.text, ss.text.nodeValue);
        cs.flags |= 8, us.append(cs)
      }
      addInlineWidget(ss, ws, Gs) {
        let us = this.afterWidget && 48 & ss.flags && (48 & this.afterWidget.flags) == (48 & ss.flags);
        us || this.flushBuffer();
        let ns = this.ensureMarks(ws, Gs);
        us || 16 & ss.flags || ns.append(this.getBuffer(1)), ns.append(ss), this.pos += ss.length, this.afterWidget = ss
      }
      addMark(ss, ws, Gs) {
        this.flushBuffer(), this.ensureMarks(ws, Gs).append(ss), this.pos += ss.length, this.afterWidget = null
      }
      addBlockWidget(ss) {
        this.getBlockPos().append(ss), this.pos += ss.length, this.lastBlock = ss, this.endLine()
      }
      continueWidget(ss) {
        (this.afterWidget || this.lastBlock).length += ss, this.pos += ss
      }
      addLineStart(ss, ws) {
        var Gs;
        ss || (ss = TG);
        let us = lG.start(ss, ws || (null === (Gs = this.cache.find(lG)) || void 0 === Gs ? void 0 : Gs.dom), !!ws);
        this.getBlockPos().append(this.lastBlock = this.curLine = us)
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
      ensureMarks(ss, ws) {
        var Gs;
        let us = this.curLine;
        for (let ns = ss.length - 1; ns >= 0; ns--) {
          let cs, Es = ss[ns];
          if (ws > 0 && (cs = us.lastChild) && cs instanceof mG && cs.mark.eq(Es)) us = cs, ws--;
          else {
            let ss = mG.of(Es, null === (Gs = this.cache.find(mG, (ss => ss.mark.eq(Es)))) || void 0 === Gs ? void 0 : Gs.dom);
            us.append(ss), us = ss, ws = 0
          }
        }
        return us
      }
      endLine() {
        if (this.curLine) {
          this.flushBuffer();
          let ss = this.curLine.lastChild;
          ss && HG(this.curLine, !1) && ("BR" == ss.dom.nodeName || !ss.isWidget() || Ds.ios && HG(this.curLine, !0)) || this.curLine.append(this.cache.findWidget(tG, 0, 32) || new rG(tG.toDOM(), 0, tG, 32)), this.curLine = this.afterWidget = null
        }
      }
      updateBlockWrappers() {
        this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), this.wrappers.length = 0);
        for (let ss = this.wrappers.length - 1; ss >= 0; ss--) this.wrappers[ss].to < this.pos && this.wrappers.splice(ss, 1);
        for (let ss = this.blockWrappers; ss.value && ss.from <= this.pos; ss.next())
          if (ss.to >= this.pos) {
            let ws = new FG(ss.from, ss.to, ss.value, ss.rank),
              Gs = this.wrappers.length;
            for (; Gs > 0 && (this.wrappers[Gs - 1].rank - ws.rank || this.wrappers[Gs - 1].to - ws.to) < 0;) Gs--;
            this.wrappers.splice(Gs, 0, ws)
          } this.wrapperPos = this.pos
      }
      getBlockPos() {
        var ss;
        this.updateBlockWrappers();
        let ws = this.root;
        for (let Gs of this.wrappers) {
          let us = ws.lastChild;
          if (Gs.from < this.pos && us instanceof MG && us.wrapper.eq(Gs.wrapper)) ws = us;
          else {
            let us = MG.of(Gs.wrapper, null === (ss = this.cache.find(MG, (ss => ss.wrapper.eq(Gs.wrapper)))) || void 0 === ss ? void 0 : ss.dom);
            ws.append(us), ws = us
          }
        }
        return ws
      }
      blockPosCovered() {
        let ss = this.lastBlock;
        return null != ss && !ss.breakAfter && (!ss.isWidget() || (160 & ss.flags) > 0)
      }
      getBuffer(ss) {
        let ws = 2 | (ss < 0 ? 16 : 32),
          Gs = this.cache.find(DG, void 0, 1);
        return Gs && (Gs.flags = ws), Gs || new DG(ws)
      }
      flushBuffer() {
        !this.afterWidget || 32 & this.afterWidget.flags || (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null)
      }
    }
    class OG {
      constructor(ss) {
        this.skipCount = 0, this.text = "", this.textOff = 0, this.cursor = ss.iter()
      }
      skip(ss) {
        this.textOff + ss <= this.text.length ? this.textOff += ss : (this.skipCount += ss - (this.text.length - this.textOff), this.text = "", this.textOff = 0)
      }
      next(ss) {
        if (this.textOff == this.text.length) {
          let {
            value: ws,
            lineBreak: Gs,
            done: us
          } = this.cursor.next(this.skipCount);
          if (this.skipCount = 0, us) throw new Error("Ran out of text content when drawing inline views");
          this.text = ws;
          let ns = this.textOff = Math.min(ss, ws.length);
          return Gs ? null : ws.slice(0, ns)
        }
        let ws = Math.min(this.text.length, this.textOff + ss),
          Gs = this.text.slice(this.textOff, ws);
        return this.textOff = ws, Gs
      }
    }
    const IG = [rG, lG, gG, mG, DG, MG, QG];
    for (let SE = 0; SE < IG.length; SE++) IG[SE].bucket = SE;
    class eG {
      constructor(ss) {
        this.view = ss, this.buckets = IG.map((() => [])), this.index = IG.map((() => 0)), this.reused = new Map
      }
      add(ss) {
        let ws = ss.constructor.bucket,
          Gs = this.buckets[ws];
        Gs.length < 6 ? Gs.push(ss) : Gs[this.index[ws] = (this.index[ws] + 1) % 6] = ss
      }
      find(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
          us = ss.bucket,
          ns = this.buckets[us],
          cs = this.index[us];
        for (let Es = ns.length - 1; Es >= 0; Es--) {
          let ss = (Es + cs) % ns.length,
            Ks = ns[ss];
          if ((!ws || ws(Ks)) && !this.reused.has(Ks)) return ns.splice(ss, 1), ss < cs && this.index[us]--, this.reused.set(Ks, Gs), Ks
        }
        return null
      }
      findWidget(ss, ws, Gs) {
        let us = this.buckets[0];
        if (us.length)
          for (let ns = 0, cs = 0;; ns++) {
            if (ns == us.length) {
              if (cs) return null;
              cs = 1, ns = 0
            }
            let Es = us[ns];
            if (!this.reused.has(Es) && (0 == cs ? Es.widget.compare(ss) : Es.widget.constructor == ss.constructor && ss.updateDOM(Es.dom, this.view, Es.widget))) return us.splice(ns, 1), ns < this.index[0] && this.index[0]--, Es.widget == ss && Es.length == ws && (497 & Es.flags) == Gs ? (this.reused.set(Es, 1), Es) : (this.reused.set(Es, 2), new rG(Es.dom, ws, ss, -498 & Es.flags | Gs))
          }
      }
      reuse(ss) {
        return this.reused.set(ss, 1), ss
      }
      maybeReuse(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        if (!this.reused.has(ss)) return this.reused.set(ss, ws), ss.dom
      }
      clear() {
        for (let ss = 0; ss < this.buckets.length; ss++) this.buckets[ss].length = this.index[ss] = 0
      }
    }
    class BG {
      constructor(ss, ws, Gs, ns, cs) {
        this.view = ss, this.zw = ns, this.disallowBlockEffectsFor = cs, this.openWidget = !1, this.openMarks = 0, this.cache = new eG(ss), this.text = new OG(ss.state.doc), this.builder = new zG(this.cache, new QG(ss, ss.contentDOM), us.z.iter(Gs)), this.cache.reused.set(ws, 2), this.old = new yG(ws), this.reuseWalker = {
          skip: (ss, ws, Gs) => {
            if (this.cache.add(ss), ss.isComposite()) return !1
          },
          enter: ss => this.cache.add(ss),
          leave: () => {},
          break: () => {}
        }
      }
      run(ss, ws) {
        let Gs = ws && this.getCompositionContext(ws.text);
        for (let us = 0, ns = 0, cs = 0;;) {
          let Es = cs < ss.length ? ss[cs++] : null,
            Ks = Es ? Es.fromA : this.old.root.length;
          if (Ks > us) {
            let ss = Ks - us;
            this.preserve(ss, !cs, !Es), us = Ks, ns += ss
          }
          if (!Es) break;
          ws && Es.fromA <= ws.range.fromA && Es.toA >= ws.range.toA ? (this.forward(Es.fromA, ws.range.fromA, ws.range.fromA < ws.range.toA ? 1 : -1), this.emit(ns, ws.range.fromB), this.cache.clear(), this.builder.addComposition(ws, Gs), this.text.skip(ws.range.toB - ws.range.fromB), this.forward(ws.range.fromA, Es.toA), this.emit(ws.range.toB, Es.toB)) : (this.forward(Es.fromA, Es.toA), this.emit(ns, Es.toB)), ns = Es.toB, us = Es.toA
        }
        return this.builder.curLine && this.builder.endLine(), this.builder.root
      }
      preserve(ss, ws, Gs) {
        let us = function(ss) {
            let ws = [];
            for (let Gs = ss.parents.length; Gs > 1; Gs--) {
              let us = Gs == ss.parents.length ? ss.tile : ss.parents[Gs].tile;
              us instanceof mG && ws.push(us.mark)
            }
            return ws
          }(this.old),
          ns = this.openMarks;
        this.old.advance(ss, Gs ? 1 : -1, {
          skip: (ss, ws, Gs) => {
            if (ss.isWidget())
              if (this.openWidget) this.builder.continueWidget(Gs - ws);
              else {
                let cs = Gs > 0 || ws < ss.length ? rG.of(ss.widget, this.view, Gs - ws, 496 & ss.flags, this.cache.maybeReuse(ss)) : this.cache.reuse(ss);
                256 & cs.flags ? (cs.flags &= -2, this.builder.addBlockWidget(cs)) : (this.builder.ensureLine(null), this.builder.addInlineWidget(cs, us, ns), ns = us.length)
              }
            else if (ss.isText()) this.builder.ensureLine(null), ws || Gs != ss.length || this.cache.reused.has(ss) ? (this.cache.add(ss), this.builder.addText(ss.text.slice(ws, Gs), us, ns)) : this.builder.addText(ss.text, us, ns, this.cache.reuse(ss)), ns = us.length;
            else if (ss.isLine()) ss.flags &= -2, this.cache.reused.set(ss, 1), this.builder.addLine(ss);
            else if (ss instanceof DG) this.cache.add(ss);
            else {
              if (!(ss instanceof mG)) return !1;
              this.builder.ensureLine(null), this.builder.addMark(ss, us, ns), this.cache.reused.set(ss, 1), ns = us.length
            }
            this.openWidget = !1
          },
          enter: ss => {
            ss.isLine() ? this.builder.addLineStart(ss.attrs, this.cache.maybeReuse(ss)) : (this.cache.add(ss), ss instanceof mG && us.unshift(ss.mark)), this.openWidget = !1
          },
          leave: ss => {
            ss.isLine() ? us.length && (us.length = ns = 0) : ss instanceof mG && (us.shift(), ns = Math.min(ns, us.length))
          },
          break: () => {
            this.builder.addBreak(), this.openWidget = !1
          }
        }), this.text.skip(ss)
      }
      emit(ss, ws) {
        let Gs = null,
          ns = this.builder,
          cs = 0,
          Es = us.z.spans(this.zw, ss, ws, {
            point: (ss, ws, us, Es, Ks, bs) => {
              if (us instanceof Ss) {
                if (this.disallowBlockEffectsFor[bs]) {
                  if (us.block) throw new RangeError("Block decorations may not be specified via plugins");
                  if (ws > this.view.state.doc.lineAt(ss).to) throw new RangeError("Decorations that replace line breaks may not be specified via plugins")
                }
                if (cs = Es.length, Ks > Es.length) ns.continueWidget(ws - ss);
                else {
                  let cs = us.widget || (us.block ? SG.block : SG.inline),
                    bs = function(ss) {
                      let ws = ss.isReplace ? (ss.startSide < 0 ? 64 : 0) | (ss.endSide > 0 ? 128 : 0) : ss.startSide > 0 ? 32 : 16;
                      ss.block && (ws |= 256);
                      return ws
                    }(us),
                    os = this.cache.findWidget(cs, ws - ss, bs) || rG.of(cs, this.view, ws - ss, bs);
                  us.block ? (us.startSide > 0 && ns.addLineStartIfNotCovered(Gs), ns.addBlockWidget(os)) : (ns.ensureLine(Gs), ns.addInlineWidget(os, Es, Ks))
                }
                Gs = null
              } else Gs = function(ss, ws) {
                let Gs = ws.spec.attributes,
                  us = ws.spec.class;
                if (!Gs && !us) return ss;
                ss || (ss = {
                  class: "cm-line"
                });
                Gs && ys(Gs, ss);
                us && (ss.class += " " + us);
                return ss
              }(Gs, us);
              ws > ss && this.text.skip(ws - ss)
            },
            span: (ss, ws, us, cs) => {
              for (let Es = ss; Es < ws;) {
                let Ks = this.text.next(Math.min(512, ws - Es));
                null == Ks ? (ns.addLineStartIfNotCovered(Gs), ns.addBreak(), Es++) : (ns.ensureLine(Gs), ns.addText(Ks, us, Es == ss ? cs : us.length), Es += Ks.length), Gs = null
              }
            }
          });
        ns.addLineStartIfNotCovered(Gs), this.openWidget = Es > cs, this.openMarks = Es
      }
      forward(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        ws - ss <= 10 ? this.old.advance(ws - ss, Gs, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(ws - ss - 10, -1), this.old.advance(5, Gs, this.reuseWalker))
      }
      getCompositionContext(ss) {
        let ws = [],
          Gs = null;
        for (let us = ss.parentNode;; us = us.parentNode) {
          let ss = xG.get(us);
          if (us == this.view.contentDOM) break;
          ss instanceof mG ? ws.push(ss) : (null === ss || void 0 === ss ? void 0 : ss.isLine()) ? Gs = ss : ss instanceof MG || ("DIV" != us.nodeName || Gs || us == this.view.contentDOM ? Gs || ws.push(mG.of(new Ts({
            tagName: us.nodeName.toLowerCase(),
            attributes: Is(us)
          }), us)) : Gs = new lG(us, TG))
        }
        return {
          line: Gs,
          marks: ws
        }
      }
    }

    function HG(ss, ws) {
      let Gs = ss => {
        for (let us of ss.children)
          if ((ws ? us.isText() : us.length) || Gs(us)) return !0;
        return !1
      };
      return Gs(ss)
    }
    const TG = {
      class: "cm-line"
    };

    function hG(ss) {
      let ws = xG.get(ss);
      return ws && ws.setDOM(ss.cloneNode()), ss
    }
    class SG extends es {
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
    SG.inline = new SG("span"), SG.block = new SG("div");
    const tG = new class extends es {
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
    class RG {
      constructor(ss) {
        this.view = ss, this.zw = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = Hs.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidthTo = 0, this.impreciseAnchor = null, this.impreciseHead = null, this.forceSelection = !1, this.lastUpdate = Date.now(), this.updateDeco(), this.tile = new QG(ss, ss.contentDOM), this.updateInner([new ZG(0, 0, 0, ss.state.doc.length)], null)
      }
      update(ss) {
        var ws;
        let Gs = ss.changedRanges;
        this.minWidth > 0 && Gs.length && (Gs.every((ss => {
          let {
            fromA: ws,
            toA: Gs
          } = ss;
          return Gs < this.minWidthFrom || ws > this.minWidthTo
        })) ? (this.minWidthFrom = ss.changes.mapPos(this.minWidthFrom, 1), this.minWidthTo = ss.changes.mapPos(this.minWidthTo, 1)) : this.minWidth = this.minWidthFrom = this.minWidthTo = 0), this.updateEditContextFormatting(ss);
        let ns = -1;
        this.view.inputState.composing >= 0 && !this.view.observer.editContext && ((null === (ws = this.domChanged) || void 0 === ws ? void 0 : ws.newSel) ? ns = this.domChanged.newSel.head : function(ss, ws) {
          let Gs = !1;
          ws && ss.iterChangedRanges(((ss, us) => {
            ss < ws.to && us > ws.from && (Gs = !0)
          }));
          return Gs
        }(ss.changes, this.hasComposition) || ss.selectionSet || (ns = ss.state.selection.main.head));
        let cs = ns > -1 ? function(ss, ws, Gs) {
          let us = VG(ss, Gs);
          if (!us) return null;
          let {
            node: ns,
            from: cs,
            to: Es
          } = us, Ks = ns.nodeValue;
          if (/[\n\r]/.test(Ks)) return null;
          if (ss.state.doc.sliceString(us.from, us.to) != Ks) return null;
          let bs = ws.invertedDesc;
          return {
            range: new ZG(bs.mapPos(cs), bs.mapPos(Es), cs, Es),
            text: ns
          }
        }(this.view, ss.changes, ns) : null;
        if (this.domChanged = null, this.hasComposition) {
          let {
            from: ws,
            to: us
          } = this.hasComposition;
          Gs = new ZG(ws, us, ss.changes.mapPos(ws, -1), ss.changes.mapPos(us, 1)).addToSet(Gs.slice())
        }
        this.hasComposition = cs ? {
          from: cs.range.fromB,
          to: cs.range.toB
        } : null, (Ds.ie || Ds.chrome) && !cs && ss && ss.state.doc.lines != ss.startState.doc.lines && (this.forceSelection = !0);
        let Es = this.zw,
          Ks = this.blockWrappers;
        this.updateDeco();
        let bs = function(ss, ws, Gs) {
          let ns = new LG;
          return us.z.compare(ss, ws, Gs, ns), ns.changes
        }(Es, this.zw, ss.changes);
        bs.length && (Gs = ZG.extendWithRanges(Gs, bs));
        let os = function(ss, ws, Gs) {
          let ns = new pG;
          return us.z.compare(ss, ws, Gs, ns), ns.changes
        }(Ks, this.blockWrappers, ss.changes);
        return os.length && (Gs = ZG.extendWithRanges(Gs, os)), cs && !Gs.some((ss => ss.fromA <= cs.range.fromA && ss.toA >= cs.range.toA)) && (Gs = cs.range.addToSet(Gs.slice())), !(2 & this.tile.flags && 0 == Gs.length) && (this.updateInner(Gs, cs), ss.transactions.length && (this.lastUpdate = Date.now()), !0)
      }
      updateInner(ss, ws) {
        this.view.viewState.mustMeasureContent = !0;
        let {
          observer: Gs
        } = this.view;
        Gs.ignore((() => {
          if (ws || ss.length) {
            let Gs = this.tile,
              us = new BG(this.view, Gs, this.blockWrappers, this.zw, this.dynamicDecorationMap);
            ws && xG.get(ws.text) && us.cache.reused.set(xG.get(ws.text), 2), this.tile = us.run(ss, ws), WG(Gs, us.cache.reused)
          }
          this.tile.dom.style.height = this.view.viewState.contentHeight / this.view.scaleY + "px", this.tile.dom.style.flexBasis = this.minWidth ? this.minWidth + "px" : "";
          let us = Ds.chrome || Ds.ios ? {
            node: Gs.selectionRange.focusNode,
            written: !1
          } : void 0;
          this.tile.sync(us), !us || !us.written && Gs.selectionRange.focusNode == us.node && this.tile.dom.contains(us.node) || (this.forceSelection = !0), this.tile.dom.style.height = ""
        }));
        let us = [];
        if (this.view.viewport.from || this.view.viewport.to < this.view.state.doc.length)
          for (let ns of this.tile.children) ns.isWidget() && ns.widget instanceof vG && us.push(ns.dom);
        Gs.updateGaps(us)
      }
      updateEditContextFormatting(ss) {
        this.editContextFormatting = this.editContextFormatting.map(ss.changes);
        for (let ws of ss.transactions)
          for (let ss of ws.effects) ss.is(fw) && (this.editContextFormatting = ss.value)
      }
      updateSelection() {
        let ss = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this.view.observer.selectionRange.focusNode || this.view.observer.readSelectionRange();
        let {
          dom: ws
        } = this.tile, Gs = this.view.root.activeElement, us = Gs == ws, ns = !us && !(this.view.state.facet(Xw) || ws.tabIndex > -1) && ps(ws, this.view.observer.selectionRange) && !(Gs && ws.contains(Gs));
        if (!(us || ss || ns)) return;
        let cs = this.forceSelection;
        this.forceSelection = !1;
        let Es, Ks, bs = this.view.state.selection.main;
        if (bs.empty ? Ks = Es = this.inlineDOMNearPos(bs.anchor, bs.assoc || 1) : (Ks = this.inlineDOMNearPos(bs.head, bs.head == bs.from ? 1 : -1), Es = this.inlineDOMNearPos(bs.anchor, bs.anchor == bs.from ? 1 : -1)), Ds.gecko && bs.empty && !this.hasComposition && (1 == (os = Es).node.nodeType && os.node.firstChild && (0 == os.offset || "false" == os.node.childNodes[os.offset - 1].contentEditable) && (os.offset == os.node.childNodes.length || "false" == os.node.childNodes[os.offset].contentEditable))) {
          let ss = document.createTextNode("");
          this.view.observer.ignore((() => Es.node.insertBefore(ss, Es.node.childNodes[Es.offset] || null))), Es = Ks = new ow(ss, 0), cs = !0
        }
        var os;
        let Zs = this.view.observer.selectionRange;
        !cs && Zs.focusNode && (Ys(Es.node, Es.offset, Zs.anchorNode, Zs.anchorOffset) && Ys(Ks.node, Ks.offset, Zs.focusNode, Zs.focusOffset) || this.suppressWidgetCursorChange(Zs, bs)) || (this.view.observer.ignore((() => {
          Ds.android && Ds.chrome && ws.contains(Zs.focusNode) && function(ss, ws) {
            for (let Gs = ss; Gs && Gs != ws; Gs = Gs.assignedSlot || Gs.parentNode)
              if (1 == Gs.nodeType && "false" == Gs.contentEditable) return !0;
            return !1
          }(Zs.focusNode, ws) && (ws.blur(), ws.focus({
            preventScroll: !0
          }));
          let ss = Vs(this.view.root);
          if (ss)
            if (bs.empty) {
              if (Ds.gecko) {
                let ss = (us = Es.node, cs = Es.offset, 1 != us.nodeType ? 0 : (cs && "false" == us.childNodes[cs - 1].contentEditable ? 1 : 0) | (cs < us.childNodes.length && "false" == us.childNodes[cs].contentEditable ? 2 : 0));
                if (ss && 3 != ss) {
                  let ws = (1 == ss ? jw : bw)(Es.node, Es.offset);
                  ws && (Es = new ow(ws.node, ws.offset))
                }
              }
              ss.collapse(Es.node, Es.offset), null != bs.bidiLevel && void 0 !== ss.caretBidiLevel && (ss.caretBidiLevel = bs.bidiLevel)
            } else if (ss.extend) {
            ss.collapse(Es.node, Es.offset);
            try {
              ss.extend(Ks.node, Ks.offset)
            } catch (os) {}
          } else {
            let ws = document.createRange();
            bs.anchor > bs.head && ([Es, Ks] = [Ks, Es]), ws.setEnd(Ks.node, Ks.offset), ws.setStart(Es.node, Es.offset), ss.removeAllRanges(), ss.addRange(ws)
          } else;
          var us, cs;
          ns && this.view.root.activeElement == ws && (ws.blur(), Gs && Gs.focus())
        })), this.view.observer.setSelectionRange(Es, Ks)), this.impreciseAnchor = Es.precise ? null : new ow(Zs.anchorNode, Zs.anchorOffset), this.impreciseHead = Ks.precise ? null : new ow(Zs.focusNode, Zs.focusOffset)
      }
      suppressWidgetCursorChange(ss, ws) {
        return this.hasComposition && ws.empty && Ys(ss.focusNode, ss.focusOffset, ss.anchorNode, ss.anchorOffset) && this.posFromDOM(ss.focusNode, ss.focusOffset) == ws.head
      }
      enforceCursorAssoc() {
        if (this.hasComposition) return;
        let {
          view: ss
        } = this, ws = ss.state.selection.main, Gs = Vs(ss.root), {
          anchorNode: us,
          anchorOffset: ns
        } = ss.observer.selectionRange;
        if (!Gs || !ws.empty || !ws.assoc || !Gs.modify) return;
        let cs = this.lineAt(ws.head, ws.assoc);
        if (!cs) return;
        let Es = cs.posAtStart;
        if (ws.head == Es || ws.head == Es + cs.length) return;
        let Ks = this.coordsAt(ws.head, -1),
          bs = this.coordsAt(ws.head, 1);
        if (!Ks || !bs || Ks.bottom > bs.top) return;
        let os = this.domAtPos(ws.head + ws.assoc, ws.assoc);
        Gs.collapse(os.node, os.offset), Gs.modify("move", ws.assoc < 0 ? "forward" : "backward", "lineboundary"), ss.observer.readSelectionRange();
        let Zs = ss.observer.selectionRange;
        ss.docView.posFromDOM(Zs.anchorNode, Zs.anchorOffset) != ws.from && Gs.collapse(us, ns)
      }
      posFromDOM(ss, ws) {
        let Gs = this.tile.nearest(ss);
        if (!Gs) return 2 & this.tile.dom.compareDocumentPosition(ss) ? 0 : this.view.state.doc.length;
        let us = Gs.posAtStart;
        if (!Gs.isComposite()) return Gs.isText() ? ss == Gs.dom ? us + ws : us + (ws ? Gs.length : 0) : us;
        {
          let ns;
          if (ss == Gs.dom) ns = Gs.dom.childNodes[ws];
          else {
            let us = 0 == Xs(ss) ? 0 : 0 == ws ? -1 : 1;
            for (;;) {
              let ws = ss.parentNode;
              if (ws == Gs.dom) break;
              0 == us && ws.firstChild != ws.lastChild && (us = ss == ws.firstChild ? -1 : 1), ss = ws
            }
            ns = us < 0 ? ss : ss.nextSibling
          }
          if (ns == Gs.dom.firstChild) return us;
          for (; ns && !xG.get(ns);) ns = ns.nextSibling;
          if (!ns) return us + Gs.length;
          for (let ss = 0, ws = us;; ss++) {
            let us = Gs.children[ss];
            if (us.dom == ns) return ws;
            ws += us.length + us.breakAfter
          }
        }
      }
      domAtPos(ss, ws) {
        let {
          tile: Gs,
          offset: us
        } = this.tile.resolveBlock(ss, ws);
        return Gs.isWidget() ? Gs.domPosFor(ss, ws) : Gs.domIn(us, ws)
      }
      inlineDOMNearPos(ss, ws) {
        let Gs, us, ns = -1,
          cs = !1,
          Es = -1,
          Ks = !1;
        return this.tile.blockTiles(((ws, bs) => {
          if (ws.isWidget()) {
            if (32 & ws.flags && bs >= ss) return !0;
            16 & ws.flags && (cs = !0)
          } else {
            let os = bs + ws.length;
            if (bs <= ss && (Gs = ws, ns = ss - bs, cs = os < ss), os >= ss && !us && (us = ws, Es = ss - bs, Ks = bs > ss), bs > ss && us) return !0
          }
        })), Gs || us ? (cs && us ? Gs = null : Ks && Gs && (us = null), Gs && ws < 0 || !us ? Gs.domIn(ns, ws) : us.domIn(Es, ws)) : this.domAtPos(ss, ws)
      }
      coordsAt(ss, ws) {
        let {
          tile: Gs,
          offset: us
        } = this.tile.resolveBlock(ss, ws);
        return Gs.isWidget() ? Gs.widget instanceof vG ? null : Gs.coordsInWidget(us, ws, !0) : Gs.coordsIn(us, ws)
      }
      lineAt(ss, ws) {
        let {
          tile: Gs
        } = this.tile.resolveBlock(ss, ws);
        return Gs.isLine() ? Gs : null
      }
      coordsForChar(ss) {
        let {
          tile: ws,
          offset: Gs
        } = this.tile.resolveBlock(ss, 1);
        if (!ws.isLine()) return null;
        return function ss(ws, Gs) {
          if (ws.isComposite())
            for (let us of ws.children) {
              if (us.length >= Gs) {
                let ws = ss(us, Gs);
                if (ws) return ws
              }
              if ((Gs -= us.length) < 0) break
            } else if (ws.isText() && Gs < ws.length) {
              let ss = (0, us.ab)(ws.text, Gs);
              if (ss == Gs) return null;
              let ns = Ew(ws.dom, Gs, ss).getClientRects();
              for (let ws = 0; ws < ns.length; ws++) {
                let ss = ns[ws];
                if (ws == ns.length - 1 || ss.top < ss.bottom && ss.left < ss.right) return ss
              }
            } return null
        }(ws, Gs)
      }
      measureVisibleLineHeights(ss) {
        let ws = [],
          {
            from: Gs,
            to: us
          } = ss,
          ns = this.view.contentDOM.clientWidth,
          cs = ns > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1,
          Es = -1,
          Ks = this.view.textDirection == Zw.LTR,
          bs = 0,
          os = (ss, Zs, Us) => {
            for (let Ps = 0; Ps < ss.children.length && !(Zs > us); Ps++) {
              let us = ss.children[Ps],
                xs = Zs + us.length,
                qs = us.dom.getBoundingClientRect(),
                {
                  height: ks
                } = qs;
              if (Us && !Ps && (bs += qs.top - Us.top), us instanceof MG) xs > Gs && os(us, Zs, qs);
              else if (Zs >= Gs && (bs > 0 && ws.push(-bs), ws.push(ks + bs), bs = 0, cs)) {
                let ss = us.dom.lastChild,
                  ws = ss ? vs(ss) : [];
                if (ws.length) {
                  let ss = ws[ws.length - 1],
                    Gs = Ks ? ss.right - qs.left : qs.right - ss.left;
                  Gs > Es && (Es = Gs, this.minWidth = ns, this.minWidthFrom = Zs, this.minWidthTo = xs)
                }
              }
              Us && Ps == ss.children.length - 1 && (bs += Us.bottom - qs.bottom), Zs = xs + us.breakAfter
            }
          };
        return os(this.tile, 0, null), ws
      }
      textDirectionAt(ss) {
        let {
          tile: ws
        } = this.tile.resolveBlock(ss, 1);
        return "rtl" == getComputedStyle(ws.dom).direction ? Zw.RTL : Zw.LTR
      }
      measureTextSize() {
        let ss = this.tile.blockTiles((ss => {
          if (ss.isLine() && ss.children.length && ss.length <= 20) {
            let ws, Gs = 0;
            for (let us of ss.children) {
              if (!us.isText() || /[^ -~]/.test(us.text)) return;
              let ss = vs(us.dom);
              if (1 != ss.length) return;
              Gs += ss[0].width, ws = ss[0].height
            }
            if (Gs) return {
              lineHeight: ss.dom.getBoundingClientRect().height,
              charWidth: Gs / ss.length,
              textHeight: ws
            }
          }
        }));
        if (ss) return ss;
        let ws, Gs, us, ns = document.createElement("div");
        return ns.className = "cm-line", ns.style.width = "99999px", ns.style.position = "absolute", ns.textContent = "abc def ghi jkl mno pqr stu", this.view.observer.ignore((() => {
          this.tile.dom.appendChild(ns);
          let ss = vs(ns.firstChild)[0];
          ws = ns.getBoundingClientRect().height, Gs = ss && ss.width ? ss.width / 27 : 7, us = ss && ss.height ? ss.height : ws, ns.remove()
        })), {
          lineHeight: ws,
          charWidth: Gs,
          textHeight: us
        }
      }
      computeBlockGapDeco() {
        let ss = [],
          ws = this.view.viewState;
        for (let Gs = 0, us = 0;; us++) {
          let ns = us == ws.viewports.length ? null : ws.viewports[us],
            cs = ns ? ns.from - 1 : this.view.state.doc.length;
          if (cs > Gs) {
            let us = (ws.lineBlockAt(cs).bottom - ws.lineBlockAt(Gs).top) / this.view.scaleY;
            ss.push(Hs.replace({
              widget: new vG(us),
              block: !0,
              inclusive: !0,
              isBlockGap: !0
            }).range(Gs, cs))
          }
          if (!ns) break;
          Gs = ns.to + 1
        }
        return Hs.set(ss)
      }
      updateDeco() {
        let ss = 1,
          ws = this.view.state.facet(uG).map((ws => (this.dynamicDecorationMap[ss++] = "function" == typeof ws) ? ws(this.view) : ws)),
          Gs = !1,
          ns = this.view.state.facet(cG).map(((ss, ws) => {
            let us = "function" == typeof ss;
            return us && (Gs = !0), us ? ss(this.view) : ss
          }));
        for (ns.length && (this.dynamicDecorationMap[ss++] = Gs, ws.push(us.z.join(ns))), this.zw = [this.editContextFormatting, ...ws, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco]; ss < this.zw.length;) this.dynamicDecorationMap[ss++] = !1;
        this.blockWrappers = this.view.state.facet(nG).map((ss => "function" == typeof ss ? ss(this.view) : ss))
      }
      scrollIntoView(ss) {
        var ws;
        if (ss.isSnapshot) {
          let ws = this.view.viewState.lineBlockAt(ss.range.head);
          return this.view.scrollDOM.scrollTop = ws.top - ss.yMargin, void(this.view.scrollDOM.scrollLeft = ss.xMargin)
        }
        for (let Zs of this.view.state.facet(vw)) try {
          if (Zs(this.view, ss.range, ss)) return !0
        } catch (os) {
          Nw(this.view.state, os, "scroll handler")
        }
        let Gs, {
            range: us
          } = ss,
          ns = this.coordsAt(us.head, null !== (ws = us.assoc) && void 0 !== ws ? ws : us.empty ? 0 : us.head > us.anchor ? -1 : 1);
        if (!ns) return;
        !us.empty && (Gs = this.coordsAt(us.anchor, us.anchor > us.head ? -1 : 1)) && (ns = {
          left: Math.min(ns.left, Gs.left),
          top: Math.min(ns.top, Gs.top),
          right: Math.max(ns.right, Gs.right),
          bottom: Math.max(ns.bottom, Gs.bottom)
        });
        let cs = bG(this.view),
          Es = {
            left: ns.left - cs.left,
            top: ns.top - cs.top,
            right: ns.right + cs.right,
            bottom: ns.bottom + cs.bottom
          },
          {
            offsetWidth: Ks,
            offsetHeight: bs
          } = this.view.scrollDOM;
        if (function(ss, ws, Gs, us, ns, cs, Es, Ks) {
            let bs = ss.ownerDocument,
              os = bs.defaultView || window;
            for (let Zs = ss, Us = !1; Zs && !Us;)
              if (1 == Zs.nodeType) {
                let ss, Ps = Zs == bs.body,
                  xs = 1,
                  qs = 1;
                if (Ps) ss = ds(os);
                else {
                  if (/^(fixed|sticky)$/.test(getComputedStyle(Zs).position) && (Us = !0), Zs.scrollHeight <= Zs.clientHeight && Zs.scrollWidth <= Zs.clientWidth) {
                    Zs = Zs.assignedSlot || Zs.parentNode;
                    continue
                  }
                  let ws = Zs.getBoundingClientRect();
                  ({
                    scaleX: xs,
                    scaleY: qs
                  } = is(Zs, ws)), ss = {
                    left: ws.left,
                    right: ws.left + Zs.clientWidth * xs,
                    top: ws.top,
                    bottom: ws.top + Zs.clientHeight * qs
                  }
                }
                let ks = 0,
                  Qs = 0;
                if ("nearest" == ns) ws.top < ss.top + Es ? (Qs = ws.top - (ss.top + Es), Gs > 0 && ws.bottom > ss.bottom + Qs && (Qs = ws.bottom - ss.bottom + Es)) : ws.bottom > ss.bottom - Es && (Qs = ws.bottom - ss.bottom + Es, Gs < 0 && ws.top - Qs < ss.top && (Qs = ws.top - (ss.top + Es)));
                else {
                  let us = ws.bottom - ws.top,
                    cs = ss.bottom - ss.top;
                  Qs = ("center" == ns && us <= cs ? ws.top + us / 2 - cs / 2 : "start" == ns || "center" == ns && Gs < 0 ? ws.top - Es : ws.bottom - cs + Es) - ss.top
                }
                if ("nearest" == us ? ws.left < ss.left + cs ? (ks = ws.left - (ss.left + cs), Gs > 0 && ws.right > ss.right + ks && (ks = ws.right - ss.right + cs)) : ws.right > ss.right - cs && (ks = ws.right - ss.right + cs, Gs < 0 && ws.left < ss.left + ks && (ks = ws.left - (ss.left + cs))) : ks = ("center" == us ? ws.left + (ws.right - ws.left) / 2 - (ss.right - ss.left) / 2 : "start" == us == Ks ? ws.left - cs : ws.right - (ss.right - ss.left) + cs) - ss.left, ks || Qs)
                  if (Ps) os.scrollBy(ks, Qs);
                  else {
                    let ss = 0,
                      Gs = 0;
                    if (Qs) {
                      let ss = Zs.scrollTop;
                      Zs.scrollTop += Qs / qs, Gs = (Zs.scrollTop - ss) * qs
                    }
                    if (ks) {
                      let ws = Zs.scrollLeft;
                      Zs.scrollLeft += ks / xs, ss = (Zs.scrollLeft - ws) * xs
                    }
                    ws = {
                      left: ws.left - ss,
                      top: ws.top - Gs,
                      right: ws.right - ss,
                      bottom: ws.bottom - Gs
                    }, ss && Math.abs(ss - ks) < 1 && (us = "nearest"), Gs && Math.abs(Gs - Qs) < 1 && (ns = "nearest")
                  } if (Ps) break;
                (ws.top < ss.top || ws.bottom > ss.bottom || ws.left < ss.left || ws.right > ss.right) && (ws = {
                  left: Math.max(ws.left, ss.left),
                  right: Math.min(ws.right, ss.right),
                  top: Math.max(ws.top, ss.top),
                  bottom: Math.min(ws.bottom, ss.bottom)
                }), Zs = Zs.assignedSlot || Zs.parentNode
              } else {
                if (11 != Zs.nodeType) break;
                Zs = Zs.host
              }
          }(this.view.scrollDOM, Es, us.head < us.anchor ? -1 : 1, ss.x, ss.y, Math.max(Math.min(ss.xMargin, Ks), -Ks), Math.max(Math.min(ss.yMargin, bs), -bs), this.view.textDirection == Zw.LTR), window.visualViewport && window.innerHeight - window.visualViewport.height > 1 && (ns.top > window.pageYOffset + window.visualViewport.offsetTop + window.visualViewport.height || ns.bottom < window.pageYOffset + window.visualViewport.offsetTop)) {
          let ss = this.view.docView.lineAt(us.head, 1);
          ss && ss.dom.scrollIntoView({
            block: "nearest"
          })
        }
      }
      lineHasWidget(ss) {
        let ws = ss => ss.isWidget() || ss.children.some(ws);
        return ws(this.tile.resolveBlock(ss, 1).tile)
      }
      destroy() {
        WG(this.tile)
      }
    }

    function WG(ss, ws) {
      let Gs = null === ws || void 0 === ws ? void 0 : ws.get(ss);
      if (1 != Gs) {
        null == Gs && ss.destroy();
        for (let Gs of ss.children) WG(Gs, ws)
      }
    }

    function VG(ss, ws) {
      let Gs = ss.observer.selectionRange;
      if (!Gs.focusNode) return null;
      let us = jw(Gs.focusNode, Gs.focusOffset),
        ns = bw(Gs.focusNode, Gs.focusOffset),
        cs = us || ns;
      if (ns && us && ns.node != us.node) {
        let ws = xG.get(ns.node);
        if (!ws || ws.isText() && ws.text != ns.node.nodeValue) cs = ns;
        else if (ss.docView.lastCompositionAfterCursor) {
          let ss = xG.get(us.node);
          !ss || ss.isText() && ss.text != us.node.nodeValue || (cs = ns)
        }
      }
      if (ss.docView.lastCompositionAfterCursor = cs != us, !cs) return null;
      let Es = ws - cs.offset;
      return {
        from: Es,
        to: Es + cs.node.nodeValue.length,
        node: cs.node
      }
    }
    let LG = class {
      constructor() {
        this.changes = []
      }
      compareRange(ss, ws) {
        Rs(ss, ws, this.changes)
      }
      comparePoint(ss, ws) {
        Rs(ss, ws, this.changes)
      }
      boundChange(ss) {
        Rs(ss, ss, this.changes)
      }
    };
    class pG {
      constructor() {
        this.changes = []
      }
      compareRange(ss, ws) {
        Rs(ss, ws, this.changes)
      }
      comparePoint() {}
      boundChange(ss) {
        Rs(ss, ss, this.changes)
      }
    }
    class vG extends es {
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

    function YG(ss, ws, Gs) {
      let us = ss.lineBlockAt(ws);
      if (Array.isArray(us.type)) {
        let ss;
        for (let ns of us.type) {
          if (ns.from > ws) break;
          if (!(ns.to < ws)) {
            if (ns.from < ws && ns.to > ws) return ns;
            ss && (ns.type != Bs.Text || ss.type == ns.type && !(Gs < 0 ? ns.from < ws : ns.to > ws)) || (ss = ns)
          }
        }
        return ss || us
      }
      return us
    }

    function aG(ss, ws, Gs, us) {
      let ns = ss.state.doc.lineAt(ws.head),
        cs = ss.bidiSpans(ns),
        Es = ss.textDirectionAt(ns.from);
      for (let Ks = ws, bs = null;;) {
        let ws = Iw(ns, cs, Es, Ks, Gs),
          os = Ow;
        if (!ws) {
          if (ns.number == (Gs ? ss.state.doc.lines : 1)) return Ks;
          os = "\n", ns = ss.state.doc.line(ns.number + (Gs ? 1 : -1)), cs = ss.bidiSpans(ns), ws = ss.visualLineSide(ns, !Gs)
        }
        if (bs) {
          if (!bs(os)) return Ks
        } else {
          if (!us) return ws;
          bs = us(os)
        }
        Ks = ws
      }
    }

    function fG(ss, ws, Gs) {
      for (;;) {
        let us = 0;
        for (let ns of ss) ns.between(ws - 1, ws + 1, ((ss, ns, cs) => {
          if (ws > ss && ws < ns) {
            let cs = us || Gs || (ws - ss < ns - ws ? -1 : 1);
            ws = cs < 0 ? ss : ns, us = cs
          }
        }));
        if (!us) return ws
      }
    }

    function NG(ss, ws) {
      let Gs = null;
      for (let ns = 0; ns < ws.Sq.length; ns++) {
        let cs = ws.Sq[ns],
          Es = null;
        if (cs.empty) {
          let ws = fG(ss, cs.from, 0);
          ws != cs.from && (Es = us.k.cursor(ws, -1))
        } else {
          let ws = fG(ss, cs.from, -1),
            Gs = fG(ss, cs.to, 1);
          ws == cs.from && Gs == cs.to || (Es = us.k.range(cs.from == cs.anchor ? ws : Gs, cs.from == cs.head ? ws : Gs))
        }
        Es && (Gs || (Gs = ws.Sq.slice()), Gs[ns] = Es)
      }
      return Gs ? us.k.create(Gs, ws.mainIndex) : ws
    }

    function XG(ss, ws, Gs) {
      let ns = fG(ss.state.facet(EG).map((ws => ws(ss))), Gs.from, ws.head > Gs.from ? -1 : 1);
      return ns == Gs.from ? Gs : us.k.cursor(ns, ns < Gs.from ? 1 : -1)
    }
    class AG {
      constructor(ss, ws) {
        this.pos = ss, this.assoc = ws
      }
    }

    function dG(ss, ws, Gs, ns) {
      let cs, Es = ss.contentDOM.getBoundingClientRect(),
        Ks = Es.top + ss.viewState.paddingTop,
        {
          x: bs,
          y: os
        } = ws,
        Zs = os - Ks;
      for (;;) {
        if (Zs < 0) return new AG(0, 1);
        if (Zs > ss.viewState.docHeight) return new AG(ss.state.doc.length, -1);
        if (cs = ss.elementAtHeight(Zs), null == ns) break;
        if (cs.type == Bs.Text) {
          if (ns < 0 ? cs.to < ss.viewport.from : cs.from > ss.viewport.to) break;
          let ws = ss.docView.coordsAt(ns < 0 ? cs.from : cs.to, ns > 0 ? -1 : 1);
          if (ws && (ns < 0 ? ws.top <= Zs + Ks : ws.bottom >= Zs + Ks)) break
        }
        let ws = ss.viewState.heightOracle.textHeight / 2;
        Zs = ns > 0 ? cs.bottom + ws : cs.top - ws
      }
      if (ss.viewport.from >= cs.to || ss.viewport.to <= cs.from) {
        if (Gs) return null;
        if (cs.type == Bs.Text) {
          let ws = function(ss, ws, Gs, ns, cs) {
            let Es = Math.round((ns - ws.left) * ss.defaultCharacterWidth);
            if (ss.lineWrapping && Gs.height > 1.5 * ss.defaultLineHeight) {
              let ws = ss.viewState.heightOracle.textHeight;
              Es += Math.floor((cs - Gs.top - .5 * (ss.defaultLineHeight - ws)) / ws) * ss.viewState.heightOracle.lineLength
            }
            let Ks = ss.state.sliceDoc(Gs.from, Gs.to);
            return Gs.from + (0, us.bb)(Ks, Es, ss.state.tabSize)
          }(ss, Es, cs, bs, os);
          return new AG(ws, ws == cs.from ? 1 : -1)
        }
      }
      if (cs.type != Bs.Text) return Zs < (cs.top + cs.bottom) / 2 ? new AG(cs.from, 1) : new AG(cs.to, -1);
      let Us = ss.docView.lineAt(cs.from, 2);
      return Us && Us.length == cs.length || (Us = ss.docView.lineAt(cs.from, -2)), new iG(ss, bs, os, ss.textDirectionAt(cs.from)).scanTile(Us, cs.from)
    }
    class iG {
      constructor(ss, ws, Gs, us) {
        this.view = ss, this.x = ws, this.y = Gs, this.baseDir = us, this.line = null, this.spans = null
      }
      bidiSpansAt(ss) {
        return (!this.line || this.line.from > ss || this.line.to < ss) && (this.line = this.view.state.doc.lineAt(ss), this.spans = this.view.bidiSpans(this.line)), this
      }
      baseDirAt(ss, ws) {
        let {
          line: Gs,
          spans: us
        } = this.bidiSpansAt(ss);
        return us[mw.find(us, ss - Gs.from, -1, ws)].level == this.baseDir
      }
      dirAt(ss, ws) {
        let {
          line: Gs,
          spans: us
        } = this.bidiSpansAt(ss);
        return us[mw.find(us, ss - Gs.from, -1, ws)].dir
      }
      bidiIn(ss, ws) {
        let {
          spans: Gs,
          line: us
        } = this.bidiSpansAt(ss);
        return Gs.length > 1 || Gs.length && (Gs[0].level != this.baseDir || Gs[0].to + us.from < ws)
      }
      scan(ss, ws) {
        let Gs, us, ns, cs = 0,
          Es = ss.length - 1,
          Ks = new Set,
          bs = this.bidiIn(ss[0], ss[Es]),
          os = -1,
          Zs = 1e9;
        ss: for (; cs < Es;) {
          let Us = Es - cs,
            Ps = cs + Es >> 1;
          ws: if (Ks.has(Ps)) {
            let ss = cs + Math.floor(Math.random() * Us);
            for (let ws = 0; ws < Us; ws++) {
              if (!Ks.has(ss)) {
                Ps = ss;
                break ws
              }
              ss++, ss == Es && (ss = cs)
            }
            break ss
          } Ks.add(Ps);
          let xs = ws(Ps);
          if (xs)
            for (let ws = 0; ws < xs.length; ws++) {
              let Ks = xs[ws],
                Us = 0;
              if (!(0 == Ks.width && xs.length > 1)) {
                if (Ks.bottom < this.y)(!Gs || Gs.bottom < Ks.bottom) && (Gs = Ks), Us = 1;
                else if (Ks.top > this.y)(!us || us.top > Ks.top) && (us = Ks), Us = -1;
                else {
                  let ss = Ks.left > this.x ? this.x - Ks.left : Ks.right < this.x ? this.x - Ks.right : 0,
                    ws = Math.abs(ss);
                  ws < Zs && (os = Ps, Zs = ws, ns = Ks), ss && (Us = ss < 0 == (this.baseDir == Zw.LTR) ? -1 : 1)
                } - 1 != Us || bs && !this.baseDirAt(ss[Ps], 1) ? 1 != Us || bs && !this.baseDirAt(ss[Ps + 1], -1) || (cs = Ps + 1) : Es = Ps
              }
            }
        }
        if (!ns) {
          let ns = Gs && (!us || this.y - Gs.bottom < us.top - this.y) ? Gs : us;
          return this.y = (ns.top + ns.bottom) / 2, this.scan(ss, ws)
        }
        if (Zs) {
          if (Gs && Gs.bottom > ns.top) return this.y = Gs.bottom - 1, this.scan(ss, ws);
          if (us && us.top < ns.bottom) return this.y = us.top + 1, this.scan(ss, ws)
        }
        let Us = (bs ? this.dirAt(ss[os], 1) : this.baseDir) == Zw.LTR;
        return {
          i: os,
          after: this.x > (ns.left + ns.right) / 2 == Us
        }
      }
      scanText(ss, ws) {
        let Gs = [];
        for (let cs = 0; cs < ss.length; cs = (0, us.ab)(ss.text, cs)) Gs.push(ws + cs);
        Gs.push(ws + ss.length);
        let ns = this.scan(Gs, (us => {
          let ns = Gs[us] - ws,
            cs = Gs[us + 1] - ws;
          return Ew(ss.dom, ns, cs).getClientRects()
        }));
        return ns.after ? new AG(Gs[ns.i + 1], -1) : new AG(Gs[ns.i], 1)
      }
      scanTile(ss, ws) {
        if (!ss.length) return new AG(ws, 1);
        if (1 == ss.children.length) {
          let Gs = ss.children[0];
          if (Gs.isText()) return this.scanText(Gs, ws);
          if (Gs.isComposite()) return this.scanTile(Gs, ws)
        }
        let Gs = [ws];
        for (let Es = 0, Ks = ws; Es < ss.children.length; Es++) Gs.push(Ks += ss.children[Es].length);
        let us = this.scan(Gs, (ws => {
            let Gs = ss.children[ws];
            return 48 & Gs.flags ? null : (1 == Gs.dom.nodeType ? Gs.dom : Ew(Gs.dom, 0, Gs.length)).getClientRects()
          })),
          ns = ss.children[us.i],
          cs = Gs[us.i];
        return ns.isText() ? this.scanText(ns, cs) : ns.isComposite() ? this.scanTile(ns, cs) : us.after ? new AG(Gs[us.i + 1], -1) : new AG(cs, 1)
      }
    }
    const su = "\uffff";
    class wu {
      constructor(ss, ws) {
        this.points = ss, this.view = ws, this.text = "", this.lineSeparator = ws.state.facet(us.n.lineSeparator)
      }
      append(ss) {
        this.text += ss
      }
      lineBreak() {
        this.text += su
      }
      readRange(ss, ws) {
        if (!ss) return this;
        let Gs = ss.parentNode;
        for (let us = ss;;) {
          this.findPointBefore(Gs, us);
          let ss = this.text.length;
          this.readNode(us);
          let ns = xG.get(us),
            cs = us.nextSibling;
          if (cs == ws) {
            (null === ns || void 0 === ns ? void 0 : ns.breakAfter) && !cs && Gs != this.view.contentDOM && this.lineBreak();
            break
          }
          let Es = xG.get(cs);
          (ns && Es ? ns.breakAfter : (ns ? ns.breakAfter : fs(us)) || fs(cs) && ("BR" != us.nodeName || (null === ns || void 0 === ns ? void 0 : ns.isWidget())) && this.text.length > ss) && !uu(cs, ws) && this.lineBreak(), us = cs
        }
        return this.findPointBefore(Gs, ws), this
      }
      readTextNode(ss) {
        let ws = ss.nodeValue;
        for (let Gs of this.points) Gs.node == ss && (Gs.pos = this.text.length + Math.min(Gs.offset, ws.length));
        for (let Gs = 0, us = this.lineSeparator ? null : /\r\n?|\n/g;;) {
          let ns, cs = -1,
            Es = 1;
          if (this.lineSeparator ? (cs = ws.indexOf(this.lineSeparator, Gs), Es = this.lineSeparator.length) : (ns = us.exec(ws)) && (cs = ns.index, Es = ns[0].length), this.append(ws.slice(Gs, cs < 0 ? ws.length : cs)), cs < 0) break;
          if (this.lineBreak(), Es > 1)
            for (let ws of this.points) ws.node == ss && ws.pos > this.text.length && (ws.pos -= Es - 1);
          Gs = cs + Es
        }
      }
      readNode(ss) {
        let ws = xG.get(ss),
          Gs = ws && ws.overrideDOMText;
        if (null != Gs) {
          this.findPointInside(ss, Gs.length);
          for (let ss = Gs.iter(); !ss.next().done;) ss.lineBreak ? this.lineBreak() : this.append(ss.value)
        } else 3 == ss.nodeType ? this.readTextNode(ss) : "BR" == ss.nodeName ? ss.nextSibling && this.lineBreak() : 1 == ss.nodeType && this.readRange(ss.firstChild, null)
      }
      findPointBefore(ss, ws) {
        for (let Gs of this.points) Gs.node == ss && ss.childNodes[Gs.offset] == ws && (Gs.pos = this.text.length)
      }
      findPointInside(ss, ws) {
        for (let Gs of this.points)(3 == ss.nodeType ? Gs.node == ss : ss.contains(Gs.node)) && (Gs.pos = this.text.length + (Gu(ss, Gs.node, Gs.offset) ? ws : 0))
      }
    }

    function Gu(ss, ws, Gs) {
      for (;;) {
        if (!ws || Gs < Xs(ws)) return !1;
        if (ws == ss) return !0;
        Gs = as(ws) + 1, ws = ws.parentNode
      }
    }

    function uu(ss, ws) {
      let Gs;
      for (; ss != ws && ss; ss = ss.nextSibling) {
        let ws = xG.get(ss);
        if (!(null === ws || void 0 === ws ? void 0 : ws.isWidget())) return !1;
        ws && (Gs || (Gs = [])).push(ws)
      }
      if (Gs)
        for (let us of Gs) {
          let ss = us.overrideDOMText;
          if (null === ss || void 0 === ss ? void 0 : ss.length) return !1
        }
      return !0
    }
    class nu {
      constructor(ss, ws) {
        this.node = ss, this.offset = ws, this.pos = -1
      }
    }
    class cu {
      constructor(ss, ws, Gs, ns) {
        this.typeOver = ns, this.bounds = null, this.text = "", this.domChanged = ws > -1;
        let {
          impreciseHead: cs,
          impreciseAnchor: Es
        } = ss.docView, Ks = ss.state.selection;
        if (ss.state.readOnly && ws > -1) this.newSel = null;
        else if (ws > -1 && (this.bounds = Eu(ss.docView.tile, ws, Gs, 0))) {
          let ws = cs || Es ? [] : function(ss) {
              let ws = [];
              if (ss.root.activeElement != ss.contentDOM) return ws;
              let {
                anchorNode: Gs,
                anchorOffset: us,
                focusNode: ns,
                focusOffset: cs
              } = ss.observer.selectionRange;
              Gs && (ws.push(new nu(Gs, us)), ns == Gs && cs == us || ws.push(new nu(ns, cs)));
              return ws
            }(ss),
            Gs = new wu(ws, ss);
          Gs.readRange(this.bounds.startDOM, this.bounds.endDOM), this.text = Gs.text, this.newSel = function(ss, ws) {
            if (0 == ss.length) return null;
            let Gs = ss[0].pos,
              ns = 2 == ss.length ? ss[1].pos : Gs;
            return Gs > -1 && ns > -1 ? us.k.single(Gs + ws, ns + ws) : null
          }(ws, this.bounds.from)
        } else {
          let ws = ss.observer.selectionRange,
            Gs = cs && cs.node == ws.focusNode && cs.offset == ws.focusOffset || !Ls(ss.contentDOM, ws.focusNode) ? Ks.main.head : ss.docView.posFromDOM(ws.focusNode, ws.focusOffset),
            ns = Es && Es.node == ws.anchorNode && Es.offset == ws.anchorOffset || !Ls(ss.contentDOM, ws.anchorNode) ? Ks.main.anchor : ss.docView.posFromDOM(ws.anchorNode, ws.anchorOffset),
            bs = ss.viewport;
          if ((Ds.ios || Ds.chrome) && Ks.main.empty && Gs != ns && (bs.from > 0 || bs.to < ss.state.doc.length)) {
            let ws = Math.min(Gs, ns),
              us = Math.max(Gs, ns),
              cs = bs.from - ws,
              Es = bs.to - us;
            0 != cs && 1 != cs && 0 != ws || 0 != Es && -1 != Es && us != ss.state.doc.length || (Gs = 0, ns = ss.state.doc.length)
          }
          if (ss.inputState.composing > -1 && Ks.Sq.length > 1) this.newSel = Ks.replaceRange(us.k.range(ns, Gs));
          else if (ss.lineWrapping && ns == Gs && (!Ks.main.empty || Ks.main.head != Gs) && ss.inputState.lastTouchTime > Date.now() - 100) {
            let ws = ss.coordsAtPos(Gs, -1),
              ns = 0;
            ws && (ns = ss.inputState.lastTouchY <= ws.bottom ? -1 : 1), this.newSel = us.k.create([us.k.cursor(Gs, ns)])
          } else this.newSel = us.k.single(ns, Gs)
        }
      }
    }

    function Eu(ss, ws, Gs, us) {
      if (ss.isComposite()) {
        let ns = -1,
          cs = -1,
          Es = -1,
          Ks = -1;
        for (let bs = 0, os = us, Zs = us; bs < ss.children.length; bs++) {
          let us = ss.children[bs],
            Us = os + us.length;
          if (os < ws && Us > Gs) return Eu(us, ws, Gs, os);
          if (Us >= ws && -1 == ns && (ns = bs, cs = os), os > Gs && us.dom.parentNode == ss.dom) {
            Es = bs, Ks = Zs;
            break
          }
          Zs = Us, os = Us + us.breakAfter
        }
        return {
          from: cs,
          to: Ks < 0 ? us + ss.length : Ks,
          startDOM: (ns ? ss.children[ns - 1].dom.nextSibling : null) || ss.dom.firstChild,
          endDOM: Es < ss.children.length && Es >= 0 ? ss.children[Es].dom : null
        }
      }
      return ss.isText() ? {
        from: us,
        to: us + ss.length,
        startDOM: ss.dom,
        endDOM: ss.dom.nextSibling
      } : null
    }

    function Ju(ss, ws) {
      let Gs, {
          newSel: ns
        } = ws,
        {
          state: cs
        } = ss,
        Es = cs.selection.main,
        Ks = ss.inputState.lastKeyTime > Date.now() - 100 ? ss.inputState.lastKeyCode : -1;
      if (ws.bounds) {
        let {
          from: ss,
          to: ns
        } = ws.bounds, bs = Es.from, os = null;
        (8 === Ks || Ds.android && ws.text.length < ns - ss) && (bs = Es.to, os = "end");
        let Zs, Us, Ps = cs.doc.sliceString(ss, ns, su);
        !Es.empty && Es.from >= ss && Es.to <= ns && (ws.typeOver || Ps != ws.text) && Ps.slice(0, Es.from - ss) == ws.text.slice(0, Es.from - ss) && Ps.slice(Es.to - ss) == ws.text.slice(Zs = ws.text.length - (Ps.length - (Es.to - ss))) ? Gs = {
          from: Es.from,
          to: Es.to,
          insert: us.H.of(ws.text.slice(Es.from - ss, Zs).split(su))
        } : (Us = ju(Ps, ws.text, bs - ss, os)) && (Ds.chrome && 13 == Ks && Us.toB == Us.from + 2 && ws.text.slice(Us.from, Us.toB) == su + su && Us.toB--, Gs = {
          from: ss + Us.from,
          to: ss + Us.toA,
          insert: us.H.of(ws.text.slice(Us.from, Us.toB).split(su))
        })
      } else ns && (!ss.hasFocus && cs.facet(Xw) || bu(ns, Es)) && (ns = null);
      if (!Gs && !ns) return !1;
      if ((Ds.mac || Ds.android) && Gs && Gs.from == Gs.to && Gs.from == Es.head - 1 && /^\. ?$/.test(Gs.insert.toString()) && "off" == ss.contentDOM.getAttribute("autocorrect") ? (ns && 2 == Gs.insert.length && (ns = us.k.single(ns.main.anchor - 1, ns.main.head - 1)), Gs = {
          from: Gs.from,
          to: Gs.to,
          insert: us.H.of([Gs.insert.toString().replace(".", " ")])
        }) : cs.doc.lineAt(Es.from).to < Es.to && ss.docView.lineHasWidget(Es.to) && ss.inputState.insertingTextAt > Date.now() - 50 ? Gs = {
          from: Es.from,
          to: Es.to,
          insert: cs.toText(ss.inputState.insertingText)
        } : Ds.chrome && Gs && Gs.from == Gs.to && Gs.from == Es.head && "\n " == Gs.insert.toString() && ss.lineWrapping && (ns && (ns = us.k.single(ns.main.anchor - 1, ns.main.head - 1)), Gs = {
          from: Es.from,
          to: Es.to,
          insert: us.H.of([" "])
        }), Gs) return Ku(ss, Gs, ns, Ks);
      if (ns && !bu(ns, Es)) {
        let ws = !1,
          Gs = "select";
        return ss.inputState.lastSelectionTime > Date.now() - 50 && ("select" == ss.inputState.lastSelectionOrigin && (ws = !0), Gs = ss.inputState.lastSelectionOrigin, "select.pointer" == Gs && (ns = NG(cs.facet(EG).map((ws => ws(ss))), ns))), ss.dispatch({
          selection: ns,
          scrollIntoView: ws,
          userEvent: Gs
        }), !0
      }
      return !1
    }

    function Ku(ss, ws, Gs) {
      let ns = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1;
      if (Ds.ios && ss.inputState.flushIOSKey(ws)) return !0;
      let cs = ss.state.selection.main;
      if (Ds.android && (ws.to == cs.to && (ws.from == cs.from || ws.from == cs.from - 1 && " " == ss.state.sliceDoc(ws.from, cs.from)) && 1 == ws.insert.length && 2 == ws.insert.lines && Jw(ss.contentDOM, "Enter", 13) || (ws.from == cs.from - 1 && ws.to == cs.to && 0 == ws.insert.length || 8 == ns && ws.insert.length < ws.to - ws.from && ws.to > cs.head) && Jw(ss.contentDOM, "Backspace", 8) || ws.from == cs.from && ws.to == cs.to + 1 && 0 == ws.insert.length && Jw(ss.contentDOM, "Delete", 46))) return !0;
      let Es, Ks = ws.insert.toString();
      ss.inputState.composing >= 0 && ss.inputState.composing++;
      let bs = () => Es || (Es = function(ss, ws, Gs) {
        let ns, cs = ss.state,
          Es = cs.selection.main,
          Ks = -1;
        if (ws.from == ws.to && ws.from < Es.from || ws.from > Es.to) {
          let Gs = ws.from < Es.from ? -1 : 1,
            us = Gs < 0 ? Es.from : Es.to,
            ns = fG(cs.facet(EG).map((ws => ws(ss))), us, Gs);
          ws.from == ns && (Ks = ns)
        }
        if (Ks > -1) ns = {
          changes: ws,
          selection: us.k.cursor(ws.from + ws.insert.length, -1)
        };
        else if (ws.from >= Es.from && ws.to <= Es.to && ws.to - ws.from >= (Es.to - Es.from) / 3 && (!Gs || Gs.main.empty && Gs.main.from == ws.from + ws.insert.length) && ss.inputState.composing < 0) {
          let Gs = Es.from < ws.from ? cs.sliceDoc(Es.from, ws.from) : "",
            us = Es.to > ws.to ? cs.sliceDoc(ws.to, Es.to) : "";
          ns = cs.replaceSelection(ss.state.toText(Gs + ws.insert.sliceString(0, void 0, ss.state.lineBreak) + us))
        } else {
          let Ks = cs.changes(ws),
            bs = Gs && Gs.main.to <= Ks.newLength ? Gs.main : void 0;
          if (cs.selection.Sq.length > 1 && (ss.inputState.composing >= 0 || ss.inputState.compositionPendingChange) && ws.to <= Es.to + 10 && ws.to >= Es.to - 10) {
            let os, Zs = ss.state.sliceDoc(ws.from, ws.to),
              Us = Gs && VG(ss, Gs.main.head);
            if (Us) {
              let ss = ws.insert.length - (ws.to - ws.from);
              os = {
                from: Us.from,
                to: Us.to - ss
              }
            } else os = ss.state.doc.lineAt(Es.head);
            let Ps = Es.to - ws.to;
            ns = cs.changeByRange((Gs => {
              if (Gs.from == Es.from && Gs.to == Es.to) return {
                changes: Ks,
                range: bs || Gs.map(Ks)
              };
              let ns = Gs.to - Ps,
                Us = ns - Zs.length;
              if (ss.state.sliceDoc(Us, ns) != Zs || ns >= os.from && Us <= os.to) return {
                range: Gs
              };
              let xs = cs.changes({
                  from: Us,
                  to: ns,
                  insert: ws.insert
                }),
                qs = Gs.to - Es.to;
              return {
                changes: xs,
                range: bs ? us.k.range(Math.max(0, bs.anchor + qs), Math.max(0, bs.head + qs)) : Gs.map(xs)
              }
            }))
          } else ns = {
            changes: Ks,
            selection: bs && cs.selection.replaceRange(bs)
          }
        }
        let bs = "input.type";
        (ss.composing || ss.inputState.compositionPendingChange && ss.inputState.compositionEndedAt > Date.now() - 50) && (ss.inputState.compositionPendingChange = !1, bs += ".compose", ss.inputState.compositionFirstChange && (bs += ".start", ss.inputState.compositionFirstChange = !1));
        return cs.update(ns, {
          userEvent: bs,
          scrollIntoView: !0
        })
      }(ss, ws, Gs));
      return ss.state.facet(tw).some((Gs => Gs(ss, ws.from, ws.to, Ks, bs))) || ss.dispatch(bs()), !0
    }

    function ju(ss, ws, Gs, us) {
      let ns = Math.min(ss.length, ws.length),
        cs = 0;
      for (; cs < ns && ss.charCodeAt(cs) == ws.charCodeAt(cs);) cs++;
      if (cs == ns && ss.length == ws.length) return null;
      let Es = ss.length,
        Ks = ws.length;
      for (; Es > 0 && Ks > 0 && ss.charCodeAt(Es - 1) == ws.charCodeAt(Ks - 1);) Es--, Ks--;
      if ("end" == us) {
        Gs -= Es + Math.max(0, cs - Math.min(Es, Ks)) - cs
      }
      if (Es < cs && ss.length < ws.length) {
        cs -= Gs <= cs && Gs >= Es ? cs - Gs : 0, Ks = cs + (Ks - Es), Es = cs
      } else if (Ks < cs) {
        cs -= Gs <= cs && Gs >= Ks ? cs - Gs : 0, Es = cs + (Es - Ks), Ks = cs
      }
      return {
        from: cs,
        toA: Es,
        toB: Ks
      }
    }

    function bu(ss, ws) {
      return ws.head == ss.main.head && ws.anchor == ss.main.anchor
    }
    class ou {
      setSelectionOrigin(ss) {
        this.lastSelectionOrigin = ss, this.lastSelectionTime = Date.now()
      }
      constructor(ss) {
        this.view = ss, this.lastKeyCode = 0, this.lastKeyTime = 0, this.lastTouchTime = 0, this.lastTouchX = 0, this.lastTouchY = 0, this.lastFocusTime = 0, this.lastScrollTop = 0, this.lastScrollLeft = 0, this.lastWheelEvent = 0, this.pendingIOSKey = void 0, this.tabFocusMode = -1, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastContextMenu = 0, this.scrollHandlers = [], this.handlers = Object.create(null), this.composing = -1, this.compositionFirstChange = null, this.compositionEndedAt = 0, this.compositionPendingKey = !1, this.compositionPendingChange = !1, this.insertingText = "", this.insertingTextAt = 0, this.mouseSelection = null, this.draggedContent = null, this.handleEvent = this.handleEvent.bind(this), this.notifiedFocused = ss.hasFocus, Ds.safari && ss.contentDOM.addEventListener("input", (() => null)), Ds.gecko && function(ss) {
          hu.has(ss) || (hu.add(ss), ss.addEventListener("copy", (() => {})), ss.addEventListener("cut", (() => {})))
        }(ss.contentDOM.ownerDocument)
      }
      handleEvent(ss) {
        (function(ss, ws) {
          if (!ws.bubbles) return !0;
          if (ws.defaultPrevented) return !1;
          for (let Gs, us = ws.target; us != ss.contentDOM; us = us.parentNode)
            if (!us || 11 == us.nodeType || (Gs = xG.get(us)) && Gs.isWidget() && !Gs.isHidden && Gs.widget.ignoreEvent(ws)) return !1;
          return !0
        })(this.view, ss) && !this.ignoreDuringComposition(ss) && ("keydown" == ss.type && this.keydown(ss) || (0 != this.view.updateState ? Promise.resolve().then((() => this.runHandlers(ss.type, ss))) : this.runHandlers(ss.type, ss)))
      }
      runHandlers(ss, ws) {
        let Gs = this.handlers[ss];
        if (Gs) {
          for (let ss of Gs.observers) ss(this.view, ws);
          for (let ss of Gs.handlers) {
            if (ws.defaultPrevented) break;
            if (ss(this.view, ws)) {
              ws.preventDefault();
              break
            }
          }
        }
      }
      ensureHandlers(ss) {
        let ws = Uu(ss),
          Gs = this.handlers,
          us = this.view.contentDOM;
        for (let ns in ws)
          if ("scroll" != ns) {
            let ss = !ws[ns].handlers.length,
              cs = Gs[ns];
            cs && ss != !cs.handlers.length && (us.removeEventListener(ns, this.handleEvent), cs = null), cs || us.addEventListener(ns, this.handleEvent, {
              passive: ss
            })
          } for (let ns in Gs) "scroll" == ns || ws[ns] || us.removeEventListener(ns, this.handleEvent);
        this.handlers = ws
      }
      keydown(ss) {
        if (this.lastKeyCode = ss.keyCode, this.lastKeyTime = Date.now(), 9 == ss.keyCode && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)) return !0;
        if (this.tabFocusMode > 0 && 27 != ss.keyCode && qu.indexOf(ss.keyCode) < 0 && (this.tabFocusMode = -1), Ds.android && Ds.chrome && !ss.synthetic && (13 == ss.keyCode || 8 == ss.keyCode)) return this.view.observer.delayAndroidKey(ss.key, ss.keyCode), !0;
        let ws;
        return !Ds.ios || ss.synthetic || ss.altKey || ss.metaKey || ss.shiftKey || !((ws = Pu.find((ws => ws.keyCode == ss.keyCode))) && !ss.ctrlKey || xu.indexOf(ss.key) > -1 && ss.ctrlKey) ? (229 != ss.keyCode && this.view.observer.forceFlush(), !1) : (this.pendingIOSKey = ws || ss, setTimeout((() => this.flushIOSKey()), 250), !0)
      }
      flushIOSKey(ss) {
        let ws = this.pendingIOSKey;
        return !!ws && (!("Enter" == ws.key && ss && ss.from < ss.to && /^\S+$/.test(ss.insert.toString())) && (this.pendingIOSKey = void 0, Jw(this.view.contentDOM, ws.key, ws.keyCode, ws instanceof KeyboardEvent ? ws : void 0)))
      }
      ignoreDuringComposition(ss) {
        return !(!/^key/.test(ss.type) || ss.synthetic) && (this.composing > 0 || !!(Ds.safari && !Ds.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100) && (this.compositionPendingKey = !1, !0))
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

    function Zu(ss, ws) {
      return (Gs, us) => {
        try {
          return ws.call(ss, us, Gs)
        } catch (ns) {
          Nw(Gs.state, ns)
        }
      }
    }

    function Uu(ss) {
      let ws = Object.create(null);

      function Gs(ss) {
        return ws[ss] || (ws[ss] = {
          observers: [],
          handlers: []
        })
      }
      for (let us of ss) {
        let ss = us.spec,
          ws = ss && ss.plugin.domEventHandlers,
          ns = ss && ss.plugin.domEventObservers;
        if (ws)
          for (let cs in ws) {
            let ss = ws[cs];
            ss && Gs(cs).handlers.push(Zu(us.value, ss))
          }
        if (ns)
          for (let cs in ns) {
            let ss = ns[cs];
            ss && Gs(cs).observers.push(Zu(us.value, ss))
          }
      }
      for (let us in Mu) Gs(us).handlers.push(Mu[us]);
      for (let us in lu) Gs(us).observers.push(lu[us]);
      return ws
    }
    const Pu = [{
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
      xu = "dthko",
      qu = [16, 17, 18, 20, 91, 92, 224, 225];

    function ku(ss) {
      return .7 * Math.max(0, ss) + 8
    }
    class Qu {
      constructor(ss, ws, Gs, ns) {
        this.view = ss, this.startEvent = ws, this.style = Gs, this.mustSelect = ns, this.scrollSpeed = {
          x: 0,
          y: 0
        }, this.scrolling = -1, this.lastEvent = ws, this.scrollParents = sw(ss.contentDOM), this.atoms = ss.state.facet(EG).map((ws => ws(ss)));
        let cs = ss.contentDOM.ownerDocument;
        cs.addEventListener("mousemove", this.move = this.move.bind(this)), cs.addEventListener("mouseup", this.up = this.up.bind(this)), this.extend = ws.shiftKey, this.multiple = ss.state.facet(us.n.allowMultipleSelections) && function(ss, ws) {
          let Gs = ss.state.facet(Bw);
          return Gs.length ? Gs[0](ws) : Ds.mac ? ws.metaKey : ws.ctrlKey
        }(ss, ws), this.dragging = !(! function(ss, ws) {
          let {
            main: Gs
          } = ss.state.selection;
          if (Gs.empty) return !1;
          let us = Vs(ss.root);
          if (!us || 0 == us.rangeCount) return !0;
          let ns = us.getRangeAt(0).getClientRects();
          for (let cs = 0; cs < ns.length; cs++) {
            let ss = ns[cs];
            if (ss.left <= ws.clientX && ss.right >= ws.clientX && ss.top <= ws.clientY && ss.bottom >= ws.clientY) return !0
          }
          return !1
        }(ss, ws) || 1 != Ou(ws)) && null
      }
      start(ss) {
        !1 === this.dragging && this.select(ss)
      }
      move(ss) {
        if (0 == ss.buttons) return this.destroy();
        if (this.dragging || null == this.dragging && (ws = this.startEvent, Gs = ss, Math.max(Math.abs(ws.clientX - Gs.clientX), Math.abs(ws.clientY - Gs.clientY)) < 10)) return;
        var ws, Gs;
        this.select(this.lastEvent = ss);
        let us = 0,
          ns = 0,
          cs = 0,
          Es = 0,
          Ks = this.view.win.innerWidth,
          bs = this.view.win.innerHeight;
        this.scrollParents.x && ({
          left: cs,
          right: Ks
        } = this.scrollParents.x.getBoundingClientRect()), this.scrollParents.y && ({
          top: Es,
          bottom: bs
        } = this.scrollParents.y.getBoundingClientRect());
        let os = bG(this.view);
        ss.clientX - os.left <= cs + 6 ? us = -ku(cs - ss.clientX) : ss.clientX + os.right >= Ks - 6 && (us = ku(ss.clientX - Ks)), ss.clientY - os.top <= Es + 6 ? ns = -ku(Es - ss.clientY) : ss.clientY + os.bottom >= bs - 6 && (ns = ku(ss.clientY - bs)), this.setScrollSpeed(us, ns)
      }
      up(ss) {
        null == this.dragging && this.select(this.lastEvent), this.dragging || ss.preventDefault(), this.destroy()
      }
      destroy() {
        this.setScrollSpeed(0, 0);
        let ss = this.view.contentDOM.ownerDocument;
        ss.removeEventListener("mousemove", this.move), ss.removeEventListener("mouseup", this.up), this.view.inputState.mouseSelection = this.view.inputState.draggedContent = null
      }
      setScrollSpeed(ss, ws) {
        this.scrollSpeed = {
          x: ss,
          y: ws
        }, ss || ws ? this.scrolling < 0 && (this.scrolling = setInterval((() => this.scroll()), 50)) : this.scrolling > -1 && (clearInterval(this.scrolling), this.scrolling = -1)
      }
      scroll() {
        let {
          x: ss,
          y: ws
        } = this.scrollSpeed;
        ss && this.scrollParents.x && (this.scrollParents.x.scrollLeft += ss, ss = 0), ws && this.scrollParents.y && (this.scrollParents.y.scrollTop += ws, ws = 0), (ss || ws) && this.view.win.scrollBy(ss, ws), !1 === this.dragging && this.select(this.lastEvent)
      }
      select(ss) {
        let {
          view: ws
        } = this, Gs = NG(this.atoms, this.style.get(ss, this.extend, this.multiple));
        !this.mustSelect && Gs.eq(ws.state.selection, !1 === this.dragging) || this.view.dispatch({
          selection: Gs,
          userEvent: "select.pointer"
        }), this.mustSelect = !1
      }
      update(ss) {
        ss.transactions.some((ss => ss.isUserEvent("input.type"))) ? this.destroy() : this.style.update(ss) && setTimeout((() => this.select(this.lastEvent)), 20)
      }
    }
    const Mu = Object.create(null),
      lu = Object.create(null),
      Cu = Ds.ie && Ds.ie_version < 15 || Ds.ios && Ds.webkit_version < 604;

    function mu(ss, ws, Gs) {
      for (let us of ss.facet(ws)) Gs = us(Gs, ss);
      return Gs
    }

    function gu(ss, ws) {
      ws = mu(ss.state, Ww, ws);
      let Gs, {
          state: ns
        } = ss,
        cs = 1,
        Es = ns.toText(ws),
        Ks = Es.lines == ns.selection.Sq.length;
      if (null != eu && ns.selection.Sq.every((ss => ss.empty)) && eu == Es.toString()) {
        let ss = -1;
        Gs = ns.changeByRange((Gs => {
          let bs = ns.doc.lineAt(Gs.from);
          if (bs.from == ss) return {
            range: Gs
          };
          ss = bs.from;
          let os = ns.toText((Ks ? Es.line(cs++).text : ws) + ns.lineBreak);
          return {
            changes: {
              from: bs.from,
              insert: os
            },
            range: us.k.cursor(Gs.from + os.length)
          }
        }))
      } else Gs = Ks ? ns.changeByRange((ss => {
        let ws = Es.line(cs++);
        return {
          changes: {
            from: ss.from,
            to: ss.to,
            insert: ws.text
          },
          range: us.k.cursor(ss.from + ws.length)
        }
      })) : ns.replaceSelection(Es);
      ss.dispatch(Gs, {
        userEvent: "input.paste",
        scrollIntoView: !0
      })
    }

    function ru(ss, ws, Gs, ns) {
      if (1 == ns) return us.k.cursor(ws, Gs);
      if (2 == ns) return function(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          ns = ss.charCategorizer(ws),
          cs = ss.doc.lineAt(ws),
          Es = ws - cs.from;
        if (0 == cs.length) return us.k.cursor(ws);
        0 == Es ? Gs = 1 : Es == cs.length && (Gs = -1);
        let Ks = Es,
          bs = Es;
        Gs < 0 ? Ks = (0, us.ab)(cs.text, Es, !1) : bs = (0, us.ab)(cs.text, Es);
        let os = ns(cs.text.slice(Ks, bs));
        for (; Ks > 0;) {
          let ss = (0, us.ab)(cs.text, Ks, !1);
          if (ns(cs.text.slice(ss, Ks)) != os) break;
          Ks = ss
        }
        for (; bs < cs.length;) {
          let ss = (0, us.ab)(cs.text, bs);
          if (ns(cs.text.slice(bs, ss)) != os) break;
          bs = ss
        }
        return us.k.range(Ks + cs.from, bs + cs.from)
      }(ss.state, ws, Gs);
      {
        let ns = ss.docView.lineAt(ws, Gs),
          cs = ss.state.doc.lineAt(ns ? ns.posAtEnd : ws),
          Es = ns ? ns.posAtStart : cs.from,
          Ks = ns ? ns.posAtEnd : cs.to;
        return Ks < ss.state.doc.length && Ks == cs.to && Ks++, us.k.range(Es, Ks)
      }
    }
    lu.scroll = ss => {
      ss.inputState.lastScrollTop = ss.scrollDOM.scrollTop, ss.inputState.lastScrollLeft = ss.scrollDOM.scrollLeft
    }, lu.wheel = lu.mousewheel = ss => {
      ss.inputState.lastWheelEvent = Date.now()
    }, Mu.keydown = (ss, ws) => (ss.inputState.setSelectionOrigin("select"), 27 == ws.keyCode && 0 != ss.inputState.tabFocusMode && (ss.inputState.tabFocusMode = Date.now() + 2e3), !1), lu.touchstart = (ss, ws) => {
      let Gs = ss.inputState,
        us = ws.targetTouches[0];
      Gs.lastTouchTime = Date.now(), us && (Gs.lastTouchX = us.clientX, Gs.lastTouchY = us.clientY), Gs.setSelectionOrigin("select.pointer")
    }, lu.touchmove = ss => {
      ss.inputState.setSelectionOrigin("select.pointer")
    }, Mu.mousedown = (ss, ws) => {
      if (ss.observer.flush(), ss.inputState.lastTouchTime > Date.now() - 2e3) return !1;
      let Gs = null;
      for (let us of ss.state.facet(Tw))
        if (Gs = us(ss, ws), Gs) break;
      if (Gs || 0 != ws.button || (Gs = function(ss, ws) {
          let Gs = ss.posAndSideAtCoords({
              x: ws.clientX,
              y: ws.clientY
            }, !1),
            ns = Ou(ws),
            cs = ss.state.selection;
          return {
            update(ss) {
              ss.docChanged && (Gs.pos = ss.changes.mapPos(Gs.pos), cs = cs.map(ss.changes))
            },
            get(ws, Es, Ks) {
              let bs, os = ss.posAndSideAtCoords({
                  x: ws.clientX,
                  y: ws.clientY
                }, !1),
                Zs = ru(ss, os.pos, os.assoc, ns);
              if (Gs.pos != os.pos && !Es) {
                let ws = ru(ss, Gs.pos, Gs.assoc, ns),
                  cs = Math.min(ws.from, Zs.from),
                  Es = Math.max(ws.to, Zs.to);
                Zs = cs < Zs.from ? us.k.range(cs, Es, Zs.assoc) : us.k.range(Es, cs, Zs.assoc)
              }
              return Es ? cs.replaceRange(cs.main.extend(Zs.from, Zs.to, Zs.assoc)) : Ks && 1 == ns && cs.Sq.length > 1 && (bs = function(ss, ws) {
                for (let Gs = 0; Gs < ss.Sq.length; Gs++) {
                  let {
                    from: ns,
                    to: cs
                  } = ss.Sq[Gs];
                  if (ns <= ws && cs >= ws) return us.k.create(ss.Sq.slice(0, Gs).concat(ss.Sq.slice(Gs + 1)), ss.mainIndex == Gs ? 0 : ss.mainIndex - (ss.mainIndex > Gs ? 1 : 0))
                }
                return null
              }(cs, os.pos)) ? bs : Ks ? cs.addRange(Zs) : us.k.create([Zs])
            }
          }
        }(ss, ws)), Gs) {
        let us = !ss.hasFocus;
        ss.inputState.startMouseSelection(new Qu(ss, ws, Gs, us)), us && ss.observer.ignore((() => {
          nw(ss.contentDOM);
          let ws = ss.root.activeElement;
          ws && !ws.contains(ss.contentDOM) && ws.blur()
        }));
        let ns = ss.inputState.mouseSelection;
        if (ns) return ns.start(ws), !1 === ns.dragging
      } else ss.inputState.setSelectionOrigin("select.pointer");
      return !1
    };
    const Du = Ds.ie && Ds.ie_version <= 11;
    let yu = null,
      Fu = 0,
      zu = 0;

    function Ou(ss) {
      if (!Du) return ss.detail;
      let ws = yu,
        Gs = zu;
      return yu = ss, zu = Date.now(), Fu = !ws || Gs > Date.now() - 400 && Math.abs(ws.clientX - ss.clientX) < 2 && Math.abs(ws.clientY - ss.clientY) < 2 ? (Fu + 1) % 3 : 1
    }

    function Iu(ss, ws, Gs, us) {
      if (!(Gs = mu(ss.state, Ww, Gs))) return;
      let ns = ss.posAtCoords({
          x: ws.clientX,
          y: ws.clientY
        }, !1),
        {
          draggedContent: cs
        } = ss.inputState,
        Es = us && cs && function(ss, ws) {
          let Gs = ss.state.facet(Hw);
          return Gs.length ? Gs[0](ws) : Ds.mac ? !ws.altKey : !ws.ctrlKey
        }(ss, ws) ? {
          from: cs.from,
          to: cs.to
        } : null,
        Ks = {
          from: ns,
          insert: Gs
        },
        bs = ss.state.changes(Es ? [Es, Ks] : Ks);
      ss.focus(), ss.dispatch({
        changes: bs,
        selection: {
          anchor: bs.mapPos(ns, -1),
          head: bs.mapPos(ns, 1)
        },
        userEvent: Es ? "move.drop" : "input.drop"
      }), ss.inputState.draggedContent = null
    }
    Mu.dragstart = (ss, ws) => {
      let {
        selection: {
          main: Gs
        }
      } = ss.state;
      if (ws.target.draggable) {
        let ns = ss.docView.tile.nearest(ws.target);
        if (ns && ns.isWidget()) {
          let ss = ns.posAtStart,
            ws = ss + ns.length;
          (ss >= Gs.to || ws <= Gs.from) && (Gs = us.k.range(ss, ws))
        }
      }
      let {
        inputState: ns
      } = ss;
      return ns.mouseSelection && (ns.mouseSelection.dragging = !0), ns.draggedContent = Gs, ws.dataTransfer && (ws.dataTransfer.setData("Text", mu(ss.state, Vw, ss.state.sliceDoc(Gs.from, Gs.to))), ws.dataTransfer.effectAllowed = "copyMove"), !1
    }, Mu.dragend = ss => (ss.inputState.draggedContent = null, !1), Mu.drop = (ss, ws) => {
      if (!ws.dataTransfer) return !1;
      if (ss.state.readOnly) return !0;
      let Gs = ws.dataTransfer.files;
      if (Gs && Gs.length) {
        let us = Array(Gs.length),
          ns = 0,
          cs = () => {
            ++ns == Gs.length && Iu(ss, ws, us.filter((ss => null != ss)).join(ss.state.lineBreak), !1)
          };
        for (let ss = 0; ss < Gs.length; ss++) {
          let ws = new FileReader;
          ws.onerror = cs, ws.onload = () => {
            /[\x00-\x08\x0e-\x1f]{2}/.test(ws.result) || (us[ss] = ws.result), cs()
          }, ws.readAsText(Gs[ss])
        }
        return !0
      } {
        let Gs = ws.dataTransfer.getData("Text");
        if (Gs) return Iu(ss, ws, Gs, !0), !0
      }
      return !1
    }, Mu.paste = (ss, ws) => {
      if (ss.state.readOnly) return !0;
      ss.observer.flush();
      let Gs = Cu ? null : ws.clipboardData;
      return Gs ? (gu(ss, Gs.getData("text/plain") || Gs.getData("text/uri-list")), !0) : (function(ss) {
        let ws = ss.dom.parentNode;
        if (!ws) return;
        let Gs = ws.appendChild(document.createElement("textarea"));
        Gs.style.cssText = "position: fixed; left: -10000px; top: 10px", Gs.focus(), setTimeout((() => {
          ss.focus(), Gs.remove(), gu(ss, Gs.value)
        }), 50)
      }(ss), !1)
    };
    let eu = null;
    Mu.copy = Mu.cut = (ss, ws) => {
      if (!ps(ss.contentDOM, ss.observer.selectionRange)) return !1;
      let {
        text: Gs,
        Sq: us,
        linewise: ns
      } = function(ss) {
        let ws = [],
          Gs = [],
          us = !1;
        for (let ns of ss.selection.Sq) ns.empty || (ws.push(ss.sliceDoc(ns.from, ns.to)), Gs.push(ns));
        if (!ws.length) {
          let ns = -1;
          for (let {
              from: us
            }
            of ss.selection.Sq) {
            let cs = ss.doc.lineAt(us);
            cs.number > ns && (ws.push(cs.text), Gs.push({
              from: cs.from,
              to: Math.min(ss.doc.length, cs.to + 1)
            })), ns = cs.number
          }
          us = !0
        }
        return {
          text: mu(ss, Vw, ws.join(ss.lineBreak)),
          Sq: Gs,
          linewise: us
        }
      }(ss.state);
      if (!Gs && !ns) return !1;
      eu = ns ? Gs : null, "cut" != ws.type || ss.state.readOnly || ss.dispatch({
        changes: us,
        scrollIntoView: !0,
        userEvent: "delete.cut"
      });
      let cs = Cu ? null : ws.clipboardData;
      return cs ? (cs.clearData(), cs.setData("text/plain", Gs), !0) : (function(ss, ws) {
        let Gs = ss.dom.parentNode;
        if (!Gs) return;
        let us = Gs.appendChild(document.createElement("textarea"));
        us.style.cssText = "position: fixed; left: -10000px; top: 10px", us.value = ws, us.focus(), us.selectionEnd = ws.length, us.selectionStart = 0, setTimeout((() => {
          us.remove(), ss.focus()
        }), 50)
      }(ss, Gs), !1)
    };
    const Bu = us.d.define();

    function Hu(ss, ws) {
      let Gs = [];
      for (let us of ss.facet(Rw)) {
        let ns = us(ss, ws);
        ns && Gs.push(ns)
      }
      return Gs.length ? ss.update({
        effects: Gs,
        annotations: Bu.of(!0)
      }) : null
    }

    function Tu(ss) {
      setTimeout((() => {
        let ws = ss.hasFocus;
        if (ws != ss.inputState.notifiedFocused) {
          let Gs = Hu(ss.state, ws);
          Gs ? ss.dispatch(Gs) : ss.update([])
        }
      }), 10)
    }
    lu.focus = ss => {
      ss.inputState.lastFocusTime = Date.now(), ss.scrollDOM.scrollTop || !ss.inputState.lastScrollTop && !ss.inputState.lastScrollLeft || (ss.scrollDOM.scrollTop = ss.inputState.lastScrollTop, ss.scrollDOM.scrollLeft = ss.inputState.lastScrollLeft), Tu(ss)
    }, lu.blur = ss => {
      ss.observer.clearSelectionRange(), Tu(ss)
    }, lu.compositionstart = lu.compositionupdate = ss => {
      ss.observer.editContext || (null == ss.inputState.compositionFirstChange && (ss.inputState.compositionFirstChange = !0), ss.inputState.composing < 0 && (ss.inputState.composing = 0))
    }, lu.compositionend = ss => {
      ss.observer.editContext || (ss.inputState.composing = -1, ss.inputState.compositionEndedAt = Date.now(), ss.inputState.compositionPendingKey = !0, ss.inputState.compositionPendingChange = ss.observer.pendingRecords().length > 0, ss.inputState.compositionFirstChange = null, Ds.chrome && Ds.android ? ss.observer.flushSoon() : ss.inputState.compositionPendingChange ? Promise.resolve().then((() => ss.observer.flush())) : setTimeout((() => {
        ss.inputState.composing < 0 && ss.docView.hasComposition && ss.update([])
      }), 50))
    }, lu.contextmenu = ss => {
      ss.inputState.lastContextMenu = Date.now()
    }, Mu.beforeinput = (ss, ws) => {
      var Gs, us;
      if ("insertText" != ws.inputType && "insertCompositionText" != ws.inputType || (ss.inputState.insertingText = ws.data, ss.inputState.insertingTextAt = Date.now()), "insertReplacementText" == ws.inputType && ss.observer.editContext) {
        let us = null === (Gs = ws.dataTransfer) || void 0 === Gs ? void 0 : Gs.getData("text/plain"),
          ns = ws.getTargetRanges();
        if (us && ns.length) {
          let ws = ns[0],
            Gs = ss.posAtDOM(ws.startContainer, ws.startOffset),
            cs = ss.posAtDOM(ws.endContainer, ws.endOffset);
          return Ku(ss, {
            from: Gs,
            to: cs,
            insert: ss.state.toText(us)
          }, null), !0
        }
      }
      let ns;
      if (Ds.chrome && Ds.android && (ns = Pu.find((ss => ss.inputType == ws.inputType))) && (ss.observer.delayAndroidKey(ns.key, ns.keyCode), "Backspace" == ns.key || "Delete" == ns.key)) {
        let ws = (null === (us = window.visualViewport) || void 0 === us ? void 0 : us.height) || 0;
        setTimeout((() => {
          var Gs;
          ((null === (Gs = window.visualViewport) || void 0 === Gs ? void 0 : Gs.height) || 0) > ws + 10 && ss.hasFocus && (ss.contentDOM.blur(), ss.focus())
        }), 100)
      }
      return Ds.ios && "deleteContentForward" == ws.inputType && ss.observer.flushSoon(), Ds.safari && "insertText" == ws.inputType && ss.inputState.composing >= 0 && setTimeout((() => lu.compositionend(ss, ws)), 20), !1
    };
    const hu = new Set;
    const Su = ["pre-wrap", "normal", "pre-line", "break-spaces"];
    let tu = !1;

    function Ru() {
      tu = !1
    }
    class Wu {
      constructor(ss) {
        this.lineWrapping = ss, this.doc = us.H.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
      }
      heightForGap(ss, ws) {
        let Gs = this.doc.lineAt(ws).number - this.doc.lineAt(ss).number + 1;
        return this.lineWrapping && (Gs += Math.max(0, Math.ceil((ws - ss - Gs * this.lineLength * .5) / this.lineLength))), this.lineHeight * Gs
      }
      heightForLine(ss) {
        if (!this.lineWrapping) return this.lineHeight;
        return (1 + Math.max(0, Math.ceil((ss - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight
      }
      setDoc(ss) {
        return this.doc = ss, this
      }
      mustRefreshForWrapping(ss) {
        return Su.indexOf(ss) > -1 != this.lineWrapping
      }
      mustRefreshForHeights(ss) {
        let ws = !1;
        for (let Gs = 0; Gs < ss.length; Gs++) {
          let us = ss[Gs];
          us < 0 ? Gs++ : this.heightSamples[Math.floor(10 * us)] || (ws = !0, this.heightSamples[Math.floor(10 * us)] = !0)
        }
        return ws
      }
      refresh(ss, ws, Gs, us, ns, cs) {
        let Es = Su.indexOf(ss) > -1,
          Ks = Math.abs(ws - this.lineHeight) > .3 || this.lineWrapping != Es || Math.abs(Gs - this.charWidth) > .1;
        if (this.lineWrapping = Es, this.lineHeight = ws, this.charWidth = Gs, this.textHeight = us, this.lineLength = ns, Ks) {
          this.heightSamples = {};
          for (let ss = 0; ss < cs.length; ss++) {
            let ws = cs[ss];
            ws < 0 ? ss++ : this.heightSamples[Math.floor(10 * ws)] = !0
          }
        }
        return Ks
      }
    }
    class Vu {
      constructor(ss, ws) {
        this.from = ss, this.heights = ws, this.index = 0
      }
      get more() {
        return this.index < this.heights.length
      }
    }
    class Lu {
      constructor(ss, ws, Gs, us, ns) {
        this.from = ss, this.length = ws, this.top = Gs, this.height = us, this._content = ns
      }
      get type() {
        return "number" == typeof this._content ? Bs.Text : Array.isArray(this._content) ? this._content : this._content.type
      }
      get to() {
        return this.from + this.length
      }
      get bottom() {
        return this.top + this.height
      }
      get widget() {
        return this._content instanceof Ss ? this._content.widget : null
      }
      get widgetLineBreaks() {
        return "number" == typeof this._content ? this._content : 0
      }
      join(ss) {
        let ws = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(ss._content) ? ss._content : [ss]);
        return new Lu(this.from, this.length + ss.length, this.top, this.height + ss.height, ws)
      }
    }
    var pu = function(ss) {
      return ss[ss.ByPos = 0] = "ByPos", ss[ss.ByHeight = 1] = "ByHeight", ss[ss.ByPosNoHeight = 2] = "ByPosNoHeight", ss
    }(pu || (pu = {}));
    const vu = .001;
    class Yu {
      constructor(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.length = ss, this.height = ws, this.flags = Gs
      }
      get outdated() {
        return (2 & this.flags) > 0
      }
      set outdated(ss) {
        this.flags = (ss ? 2 : 0) | -3 & this.flags
      }
      setHeight(ss) {
        this.height != ss && (Math.abs(this.height - ss) > vu && (tu = !0), this.height = ss)
      }
      replace(ss, ws, Gs) {
        return Yu.of(Gs)
      }
      decomposeLeft(ss, ws) {
        ws.push(this)
      }
      decomposeRight(ss, ws) {
        ws.push(this)
      }
      applyChanges(ss, ws, Gs, us) {
        let ns = this,
          cs = Gs.doc;
        for (let Es = us.length - 1; Es >= 0; Es--) {
          let {
            fromA: Ks,
            toA: bs,
            fromB: os,
            toB: Zs
          } = us[Es], Us = ns.lineAt(Ks, pu.ByPosNoHeight, Gs.setDoc(ws), 0, 0), Ps = Us.to >= bs ? Us : ns.lineAt(bs, pu.ByPosNoHeight, Gs, 0, 0);
          for (Zs += Ps.to - bs, bs = Ps.to; Es > 0 && Us.from <= us[Es - 1].toA;) Ks = us[Es - 1].fromA, os = us[Es - 1].fromB, Es--, Ks < Us.from && (Us = ns.lineAt(Ks, pu.ByPosNoHeight, Gs, 0, 0));
          os += Us.from - Ks, Ks = Us.from;
          let xs = sn.build(Gs.setDoc(cs), ss, os, Zs);
          ns = au(ns, ns.replace(Ks, bs, xs))
        }
        return ns.updateHeight(Gs, 0)
      }
      static empty() {
        return new Xu(0, 0, 0)
      }
      static of (ss) {
        if (1 == ss.length) return ss[0];
        let ws = 0,
          Gs = ss.length,
          us = 0,
          ns = 0;
        for (;;)
          if (ws == Gs)
            if (us > 2 * ns) {
              let ns = ss[ws - 1];
              ns.break ? ss.splice(--ws, 1, ns.left, null, ns.right) : ss.splice(--ws, 1, ns.left, ns.right), Gs += 1 + ns.break, us -= ns.size
            } else {
              if (!(ns > 2 * us)) break;
              {
                let ws = ss[Gs];
                ws.break ? ss.splice(Gs, 1, ws.left, null, ws.right) : ss.splice(Gs, 1, ws.left, ws.right), Gs += 2 + ws.break, ns -= ws.size
              }
            }
        else if (us < ns) {
          let Gs = ss[ws++];
          Gs && (us += Gs.size)
        } else {
          let ws = ss[--Gs];
          ws && (ns += ws.size)
        }
        let cs = 0;
        return null == ss[ws - 1] ? (cs = 1, ws--) : null == ss[ws] && (cs = 1, Gs++), new du(Yu.of(ss.slice(0, ws)), cs, Yu.of(ss.slice(Gs)))
      }
    }

    function au(ss, ws) {
      return ss == ws ? ss : (ss.constructor != ws.constructor && (tu = !0), ws)
    }
    Yu.prototype.size = 1;
    const fu = Hs.replace({});
    class Nu extends Yu {
      constructor(ss, ws, Gs) {
        super(ss, ws), this.deco = Gs, this.spaceAbove = 0
      }
      mainBlock(ss, ws) {
        return new Lu(ws, this.length, ss + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0)
      }
      blockAt(ss, ws, Gs, us) {
        return this.spaceAbove && ss < Gs + this.spaceAbove ? new Lu(us, 0, Gs, this.spaceAbove, fu) : this.mainBlock(Gs, us)
      }
      lineAt(ss, ws, Gs, us, ns) {
        let cs = this.mainBlock(us, ns);
        return this.spaceAbove ? this.blockAt(0, Gs, us, ns).join(cs) : cs
      }
      forEachLine(ss, ws, Gs, us, ns, cs) {
        ss <= ns + this.length && ws >= ns && cs(this.lineAt(0, pu.ByPos, Gs, us, ns))
      }
      setMeasuredHeight(ss) {
        let ws = ss.heights[ss.index++];
        ws < 0 ? (this.spaceAbove = -ws, ws = ss.heights[ss.index++]) : this.spaceAbove = 0, this.setHeight(ws)
      }
      updateHeight(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Gs = arguments.length > 3 ? arguments[3] : void 0;
        return Gs && Gs.from <= ws && Gs.more && this.setMeasuredHeight(Gs), this.outdated = !1, this
      }
      toString() {
        return `block(${this.length})`
      }
    }
    class Xu extends Nu {
      constructor(ss, ws, Gs) {
        super(ss, ws, null), this.collapsed = 0, this.widgetHeight = 0, this.breaks = 0, this.spaceAbove = Gs
      }
      mainBlock(ss, ws) {
        return new Lu(ws, this.length, ss + this.spaceAbove, this.height - this.spaceAbove, this.breaks)
      }
      replace(ss, ws, Gs) {
        let us = Gs[0];
        return 1 == Gs.length && (us instanceof Xu || us instanceof Au && 4 & us.flags) && Math.abs(this.length - us.length) < 10 ? (us instanceof Au ? us = new Xu(us.length, this.height, this.spaceAbove) : us.height = this.height, this.outdated || (us.outdated = !1), us) : Yu.of(Gs)
      }
      updateHeight(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          us = arguments.length > 3 ? arguments[3] : void 0;
        return us && us.from <= ws && us.more ? this.setMeasuredHeight(us) : (Gs || this.outdated) && (this.spaceAbove = 0, this.setHeight(Math.max(this.widgetHeight, ss.heightForLine(this.length - this.collapsed)) + this.breaks * ss.lineHeight)), this.outdated = !1, this
      }
      toString() {
        return `line(${this.length}${this.collapsed?-this.collapsed:""}${this.widgetHeight?":"+this.widgetHeight:""})`
      }
    }
    class Au extends Yu {
      constructor(ss) {
        super(ss, 0)
      }
      heightMetrics(ss, ws) {
        let Gs, us = ss.doc.lineAt(ws).number,
          ns = ss.doc.lineAt(ws + this.length).number,
          cs = ns - us + 1,
          Es = 0;
        if (ss.lineWrapping) {
          let ws = Math.min(this.height, ss.lineHeight * cs);
          Gs = ws / cs, this.length > cs + 1 && (Es = (this.height - ws) / (this.length - cs - 1))
        } else Gs = this.height / cs;
        return {
          firstLine: us,
          lastLine: ns,
          perLine: Gs,
          perChar: Es
        }
      }
      blockAt(ss, ws, Gs, us) {
        let {
          firstLine: ns,
          lastLine: cs,
          perLine: Es,
          perChar: Ks
        } = this.heightMetrics(ws, us);
        if (ws.lineWrapping) {
          let ns = us + (ss < ws.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (ss - Gs) / this.height)) * this.length)),
            cs = ws.doc.lineAt(ns),
            bs = Es + cs.length * Ks,
            os = Math.max(Gs, ss - bs / 2);
          return new Lu(cs.from, cs.length, os, bs, 0)
        } {
          let us = Math.max(0, Math.min(cs - ns, Math.floor((ss - Gs) / Es))),
            {
              from: Ks,
              length: bs
            } = ws.doc.line(ns + us);
          return new Lu(Ks, bs, Gs + Es * us, Es, 0)
        }
      }
      lineAt(ss, ws, Gs, us, ns) {
        if (ws == pu.ByHeight) return this.blockAt(ss, Gs, us, ns);
        if (ws == pu.ByPosNoHeight) {
          let {
            from: ws,
            to: us
          } = Gs.doc.lineAt(ss);
          return new Lu(ws, us - ws, 0, 0, 0)
        }
        let {
          firstLine: cs,
          perLine: Es,
          perChar: Ks
        } = this.heightMetrics(Gs, ns), bs = Gs.doc.lineAt(ss), os = Es + bs.length * Ks, Zs = bs.number - cs, Us = us + Es * Zs + Ks * (bs.from - ns - Zs);
        return new Lu(bs.from, bs.length, Math.max(us, Math.min(Us, us + this.height - os)), os, 0)
      }
      forEachLine(ss, ws, Gs, us, ns, cs) {
        ss = Math.max(ss, ns), ws = Math.min(ws, ns + this.length);
        let {
          firstLine: Es,
          perLine: Ks,
          perChar: bs
        } = this.heightMetrics(Gs, ns);
        for (let os = ss, Zs = us; os <= ws;) {
          let ws = Gs.doc.lineAt(os);
          if (os == ss) {
            let Gs = ws.number - Es;
            Zs += Ks * Gs + bs * (ss - ns - Gs)
          }
          let us = Ks + bs * ws.length;
          cs(new Lu(ws.from, ws.length, Zs, us, 0)), Zs += us, os = ws.to + 1
        }
      }
      replace(ss, ws, Gs) {
        let us = this.length - ws;
        if (us > 0) {
          let ss = Gs[Gs.length - 1];
          ss instanceof Au ? Gs[Gs.length - 1] = new Au(ss.length + us) : Gs.push(null, new Au(us - 1))
        }
        if (ss > 0) {
          let ws = Gs[0];
          ws instanceof Au ? Gs[0] = new Au(ss + ws.length) : Gs.unshift(new Au(ss - 1), null)
        }
        return Yu.of(Gs)
      }
      decomposeLeft(ss, ws) {
        ws.push(new Au(ss - 1), null)
      }
      decomposeRight(ss, ws) {
        ws.push(null, new Au(this.length - ss - 1))
      }
      updateHeight(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          us = arguments.length > 3 ? arguments[3] : void 0,
          ns = ws + this.length;
        if (us && us.from <= ws + this.length && us.more) {
          let Gs = [],
            cs = Math.max(ws, us.from),
            Es = -1;
          for (us.from > ws && Gs.push(new Au(us.from - ws - 1).updateHeight(ss, ws)); cs <= ns && us.more;) {
            let ws = ss.doc.lineAt(cs).length;
            Gs.length && Gs.push(null);
            let ns = us.heights[us.index++],
              Ks = 0;
            ns < 0 && (Ks = -ns, ns = us.heights[us.index++]), -1 == Es ? Es = ns : Math.abs(ns - Es) >= vu && (Es = -2);
            let bs = new Xu(ws, ns, Ks);
            bs.outdated = !1, Gs.push(bs), cs += ws + 1
          }
          cs <= ns && Gs.push(null, new Au(ns - cs).updateHeight(ss, cs));
          let Ks = Yu.of(Gs);
          return (Es < 0 || Math.abs(Ks.height - this.height) >= vu || Math.abs(Es - this.heightMetrics(ss, ws).perLine) >= vu) && (tu = !0), au(this, Ks)
        }
        return (Gs || this.outdated) && (this.setHeight(ss.heightForGap(ws, ws + this.length)), this.outdated = !1), this
      }
      toString() {
        return `gap(${this.length})`
      }
    }
    class du extends Yu {
      constructor(ss, ws, Gs) {
        super(ss.length + ws + Gs.length, ss.height + Gs.height, ws | (ss.outdated || Gs.outdated ? 2 : 0)), this.left = ss, this.right = Gs, this.size = ss.size + Gs.size
      }
      get break() {
        return 1 & this.flags
      }
      blockAt(ss, ws, Gs, us) {
        let ns = Gs + this.left.height;
        return ss < ns ? this.left.blockAt(ss, ws, Gs, us) : this.right.blockAt(ss, ws, ns, us + this.left.length + this.break)
      }
      lineAt(ss, ws, Gs, us, ns) {
        let cs = us + this.left.height,
          Es = ns + this.left.length + this.break,
          Ks = ws == pu.ByHeight ? ss < cs : ss < Es,
          bs = Ks ? this.left.lineAt(ss, ws, Gs, us, ns) : this.right.lineAt(ss, ws, Gs, cs, Es);
        if (this.break || (Ks ? bs.to < Es : bs.from > Es)) return bs;
        let os = ws == pu.ByPosNoHeight ? pu.ByPosNoHeight : pu.ByPos;
        return Ks ? bs.join(this.right.lineAt(Es, os, Gs, cs, Es)) : this.left.lineAt(Es, os, Gs, us, ns).join(bs)
      }
      forEachLine(ss, ws, Gs, us, ns, cs) {
        let Es = us + this.left.height,
          Ks = ns + this.left.length + this.break;
        if (this.break) ss < Ks && this.left.forEachLine(ss, ws, Gs, us, ns, cs), ws >= Ks && this.right.forEachLine(ss, ws, Gs, Es, Ks, cs);
        else {
          let bs = this.lineAt(Ks, pu.ByPos, Gs, us, ns);
          ss < bs.from && this.left.forEachLine(ss, bs.from - 1, Gs, us, ns, cs), bs.to >= ss && bs.from <= ws && cs(bs), ws > bs.to && this.right.forEachLine(bs.to + 1, ws, Gs, Es, Ks, cs)
        }
      }
      replace(ss, ws, Gs) {
        let us = this.left.length + this.break;
        if (ws < us) return this.balanced(this.left.replace(ss, ws, Gs), this.right);
        if (ss > this.left.length) return this.balanced(this.left, this.right.replace(ss - us, ws - us, Gs));
        let ns = [];
        ss > 0 && this.decomposeLeft(ss, ns);
        let cs = ns.length;
        for (let Es of Gs) ns.push(Es);
        if (ss > 0 && iu(ns, cs - 1), ws < this.length) {
          let ss = ns.length;
          this.decomposeRight(ws, ns), iu(ns, ss)
        }
        return Yu.of(ns)
      }
      decomposeLeft(ss, ws) {
        let Gs = this.left.length;
        if (ss <= Gs) return this.left.decomposeLeft(ss, ws);
        ws.push(this.left), this.break && (Gs++, ss >= Gs && ws.push(null)), ss > Gs && this.right.decomposeLeft(ss - Gs, ws)
      }
      decomposeRight(ss, ws) {
        let Gs = this.left.length,
          us = Gs + this.break;
        if (ss >= us) return this.right.decomposeRight(ss - us, ws);
        ss < Gs && this.left.decomposeRight(ss, ws), this.break && ss < us && ws.push(null), ws.push(this.right)
      }
      balanced(ss, ws) {
        return ss.size > 2 * ws.size || ws.size > 2 * ss.size ? Yu.of(this.break ? [ss, null, ws] : [ss, ws]) : (this.left = au(this.left, ss), this.right = au(this.right, ws), this.setHeight(ss.height + ws.height), this.outdated = ss.outdated || ws.outdated, this.size = ss.size + ws.size, this.length = ss.length + this.break+ws.length, this)
      }
      updateHeight(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          us = arguments.length > 3 ? arguments[3] : void 0,
          {
            left: ns,
            right: cs
          } = this,
          Es = ws + ns.length + this.break,
          Ks = null;
        return us && us.from <= ws + ns.length && us.more ? Ks = ns = ns.updateHeight(ss, ws, Gs, us) : ns.updateHeight(ss, ws, Gs), us && us.from <= Es + cs.length && us.more ? Ks = cs = cs.updateHeight(ss, Es, Gs, us) : cs.updateHeight(ss, Es, Gs), Ks ? this.balanced(ns, cs) : (this.height = this.left.height + this.right.height, this.outdated = !1, this)
      }
      toString() {
        return this.left + (this.break ? " " : "-") + this.right
      }
    }

    function iu(ss, ws) {
      let Gs, us;
      null == ss[ws] && (Gs = ss[ws - 1]) instanceof Au && (us = ss[ws + 1]) instanceof Au && ss.splice(ws - 1, 3, new Au(Gs.length + 1 + us.length))
    }
    class sn {
      constructor(ss, ws) {
        this.pos = ss, this.oracle = ws, this.nodes = [], this.lineStart = -1, this.lineEnd = -1, this.covering = null, this.writtenTo = ss
      }
      get isCovered() {
        return this.covering && this.nodes[this.nodes.length - 1] == this.covering
      }
      span(ss, ws) {
        if (this.lineStart > -1) {
          let ss = Math.min(ws, this.lineEnd),
            Gs = this.nodes[this.nodes.length - 1];
          Gs instanceof Xu ? Gs.length += ss - this.pos : (ss > this.pos || !this.isCovered) && this.nodes.push(new Xu(ss - this.pos, -1, 0)), this.writtenTo = ss, ws > ss && (this.nodes.push(null), this.writtenTo++, this.lineStart = -1)
        }
        this.pos = ws
      }
      point(ss, ws, Gs) {
        if (ss < ws || Gs.heightRelevant) {
          let us = Gs.widget ? Gs.widget.estimatedHeight : 0,
            ns = Gs.widget ? Gs.widget.lineBreaks : 0;
          us < 0 && (us = this.oracle.lineHeight);
          let cs = ws - ss;
          Gs.block ? this.Gcs(new Nu(cs, us, Gs)) : (cs || ns || us >= 5) && this.addLineDeco(us, ns, cs)
        } else ws > ss && this.span(ss, ws);
        this.lineEnd > -1 && this.lineEnd < this.pos && (this.lineEnd = this.oracle.doc.lineAt(this.pos).to)
      }
      enterLine() {
        if (this.lineStart > -1) return;
        let {
          from: ss,
          to: ws
        } = this.oracle.doc.lineAt(this.pos);
        this.lineStart = ss, this.lineEnd = ws, this.writtenTo < ss && ((this.writtenTo < ss - 1 || null == this.nodes[this.nodes.length - 1]) && this.nodes.push(this.blankContent(this.writtenTo, ss - 1)), this.nodes.push(null)), this.pos > ss && this.nodes.push(new Xu(this.pos - ss, -1, 0)), this.writtenTo = this.pos
      }
      blankContent(ss, ws) {
        let Gs = new Au(ws - ss);
        return this.oracle.doc.lineAt(ss).to == ws && (Gs.flags |= 4), Gs
      }
      ensureLine() {
        this.enterLine();
        let ss = this.nodes.length ? this.nodes[this.nodes.length - 1] : null;
        if (ss instanceof Xu) return ss;
        let ws = new Xu(0, -1, 0);
        return this.nodes.push(ws), ws
      }
      Gcs(ss) {
        this.enterLine();
        let ws = ss.deco;
        ws && ws.startSide > 0 && !this.isCovered && this.ensureLine(), this.nodes.push(ss), this.writtenTo = this.pos = this.pos + ss.length, ws && ws.endSide > 0 && (this.covering = ss)
      }
      addLineDeco(ss, ws, Gs) {
        let us = this.ensureLine();
        us.length += Gs, us.collapsed += Gs, us.widgetHeight = Math.max(us.widgetHeight, ss), us.breaks += ws, this.writtenTo = this.pos = this.pos + Gs
      }
      finish(ss) {
        let ws = 0 == this.nodes.length ? null : this.nodes[this.nodes.length - 1];
        !(this.lineStart > -1) || ws instanceof Xu || this.isCovered ? (this.writtenTo < this.pos || null == ws) && this.nodes.push(this.blankContent(this.writtenTo, this.pos)) : this.nodes.push(new Xu(0, -1, 0));
        let Gs = ss;
        for (let us of this.nodes) us instanceof Xu && us.updateHeight(this.oracle, Gs), Gs += us ? us.length : 1;
        return this.nodes
      }
      static build(ss, ws, Gs, ns) {
        let cs = new sn(Gs, ss);
        return us.z.spans(ws, Gs, ns, cs, 0), cs.finish(Gs)
      }
    }
    class wn {
      constructor() {
        this.changes = []
      }
      compareRange() {}
      comparePoint(ss, ws, Gs, us) {
        (ss < ws || Gs && Gs.heightRelevant || us && us.heightRelevant) && Rs(ss, ws, this.changes, 5)
      }
    }

    function Gn(ss, ws) {
      let Gs = ss.getBoundingClientRect(),
        us = ss.ownerDocument,
        ns = us.defaultView || window,
        cs = Math.max(0, Gs.left),
        Es = Math.min(ns.innerWidth, Gs.right),
        Ks = Math.max(0, Gs.top),
        bs = Math.min(ns.innerHeight, Gs.bottom);
      for (let os = ss.parentNode; os && os != us.body;)
        if (1 == os.nodeType) {
          let ws = os,
            Gs = window.getComputedStyle(ws);
          if ((ws.scrollHeight > ws.clientHeight || ws.scrollWidth > ws.clientWidth) && "visible" != Gs.overflow) {
            let Gs = ws.getBoundingClientRect();
            cs = Math.max(cs, Gs.left), Es = Math.min(Es, Gs.right), Ks = Math.max(Ks, Gs.top), bs = Math.min(os == ss.parentNode ? ns.innerHeight : bs, Gs.bottom)
          }
          os = "absolute" == Gs.position || "fixed" == Gs.position ? ws.offsetParent : ws.parentNode
        } else {
          if (11 != os.nodeType) break;
          os = os.host
        } return {
        left: cs - Gs.left,
        right: Math.max(cs, Es) - Gs.left,
        top: Ks - (Gs.top + ws),
        bottom: Math.max(Ks, bs) - (Gs.top + ws)
      }
    }

    function un(ss, ws) {
      let Gs = ss.getBoundingClientRect();
      return {
        left: 0,
        right: Gs.right - Gs.left,
        top: ws,
        bottom: Gs.bottom - (Gs.top + ws)
      }
    }
    class nn {
      constructor(ss, ws, Gs, us) {
        this.from = ss, this.to = ws, this.size = Gs, this.displaySize = us
      }
      static same(ss, ws) {
        if (ss.length != ws.length) return !1;
        for (let Gs = 0; Gs < ss.length; Gs++) {
          let us = ss[Gs],
            ns = ws[Gs];
          if (us.from != ns.from || us.to != ns.to || us.size != ns.size) return !1
        }
        return !0
      }
      draw(ss, ws) {
        return Hs.replace({
          widget: new cn(this.displaySize * (ws ? ss.scaleY : ss.scaleX), ws)
        }).range(this.from, this.to)
      }
    }
    class cn extends es {
      constructor(ss, ws) {
        super(), this.size = ss, this.vertical = ws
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
    class En {
      constructor(ss, ws) {
        this.view = ss, this.state = ws, this.pixelViewport = {
          left: 0,
          right: window.innerWidth,
          top: 0,
          bottom: 0
        }, this.inView = !0, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scaleX = 1, this.scaleY = 1, this.scrollOffset = 0, this.scrolledToBottom = !1, this.scrollAnchorPos = 0, this.scrollAnchorHeight = -1, this.scaler = bn, this.scrollTarget = null, this.printing = !1, this.mustMeasureContent = !0, this.defaultTextDirection = Zw.LTR, this.rus = [], this.mustEnforceCursorAssoc = !1;
        let Gs = ws.facet(GG).some((ss => "function" != typeof ss && "cm-lineWrapping" == ss.class));
        this.heightOracle = new Wu(Gs), this.stateDeco = Zn(ws), this.heightMap = Yu.empty().applyChanges(this.stateDeco, us.H.empty, this.heightOracle.setDoc(ws.doc), [new ZG(0, 0, 0, ws.doc.length)]);
        for (let us = 0; us < 2 && (this.viewport = this.getViewport(0, null), this.updateForViewport()); us++);
        this.updateViewportLines(), this.lineGaps = this.ensureLineGaps([]), this.lineGapDeco = Hs.set(this.lineGaps.map((ss => ss.draw(this, !1)))), this.scrollParent = ss.scrollDOM, this.computeVisibleRanges()
      }
      updateForViewport() {
        let ss = [this.viewport],
          {
            main: ws
          } = this.state.selection;
        for (let Gs = 0; Gs <= 1; Gs++) {
          let us = Gs ? ws.head : ws.anchor;
          if (!ss.some((ss => {
              let {
                from: ws,
                to: Gs
              } = ss;
              return us >= ws && us <= Gs
            }))) {
            let {
              from: ws,
              to: Gs
            } = this.lineBlockAt(us);
            ss.push(new Jn(ws, Gs))
          }
        }
        return this.viewports = ss.sort(((ss, ws) => ss.from - ws.from)), this.updateScaler()
      }
      updateScaler() {
        let ss = this.scaler;
        return this.scaler = this.heightMap.height <= 7e6 ? bn : new Un(this.heightOracle, this.heightMap, this.viewports), ss.eq(this.scaler) ? 0 : 2
      }
      updateViewportLines() {
        this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (ss => {
          this.viewportLines.push(Pn(ss, this.scaler))
        }))
      }
      update(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.state = ss.state;
        let Gs = this.stateDeco;
        this.stateDeco = Zn(this.state);
        let ns = ss.changedRanges,
          cs = ZG.extendWithRanges(ns, function(ss, ws, Gs) {
            let ns = new wn;
            return us.z.compare(ss, ws, Gs, ns, 0), ns.changes
          }(Gs, this.stateDeco, ss ? ss.changes : us.ChangeSet.empty(this.state.doc.length))),
          Es = this.heightMap.height,
          Ks = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollOffset);
        Ru(), this.heightMap = this.heightMap.applyChanges(this.stateDeco, ss.startState.doc, this.heightOracle.setDoc(this.state.doc), cs), (this.heightMap.height != Es || tu) && (ss.flags |= 2), Ks ? (this.scrollAnchorPos = ss.changes.mapPos(Ks.from, -1), this.scrollAnchorHeight = Ks.top) : (this.scrollAnchorPos = -1, this.scrollAnchorHeight = Es);
        let bs = cs.length ? this.mapViewport(this.viewport, ss.changes) : this.viewport;
        (ws && (ws.range.head < bs.from || ws.range.head > bs.to) || !this.viewportIsAppropriate(bs)) && (bs = this.getViewport(0, ws));
        let os = bs.from != this.viewport.from || bs.to != this.viewport.to;
        this.viewport = bs, ss.flags |= this.updateForViewport(), (os || !ss.changes.empty || 2 & ss.flags) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps, ss.changes))), ss.flags |= this.computeVisibleRanges(ss.changes), ws && (this.scrollTarget = ws), !this.mustEnforceCursorAssoc && (ss.selectionSet || ss.focusChanged) && ss.view.lineWrapping && ss.state.selection.main.empty && ss.state.selection.main.assoc && !ss.state.facet(pw) && (this.mustEnforceCursorAssoc = !0)
      }
      measure() {
        let {
          view: ss
        } = this, ws = ss.contentDOM, Gs = window.getComputedStyle(ws), ns = this.heightOracle, cs = Gs.whiteSpace;
        this.defaultTextDirection = "rtl" == Gs.direction ? Zw.RTL : Zw.LTR;
        let Es = this.heightOracle.mustRefreshForWrapping(cs) || "refresh" === this.mustMeasureContent,
          Ks = ws.getBoundingClientRect(),
          bs = Es || this.mustMeasureContent || this.contentDOMHeight != Ks.height;
        this.contentDOMHeight = Ks.height, this.mustMeasureContent = !1;
        let os = 0,
          Zs = 0;
        if (Ks.width && Ks.height) {
          let {
            scaleX: ss,
            scaleY: Gs
          } = is(ws, Ks);
          (ss > .005 && Math.abs(this.scaleX - ss) > .005 || Gs > .005 && Math.abs(this.scaleY - Gs) > .005) && (this.scaleX = ss, this.scaleY = Gs, os |= 16, Es = bs = !0)
        }
        let Us = (parseInt(Gs.paddingTop) || 0) * this.scaleY,
          Ps = (parseInt(Gs.paddingBottom) || 0) * this.scaleY;
        this.paddingTop == Us && this.paddingBottom == Ps || (this.paddingTop = Us, this.paddingBottom = Ps, os |= 18), this.editorWidth != ss.scrollDOM.clientWidth && (ns.lineWrapping && (bs = !0), this.editorWidth = ss.scrollDOM.clientWidth, os |= 16);
        let xs = sw(this.view.contentDOM, !1).y;
        xs != this.scrollParent && (this.scrollParent = xs, this.scrollAnchorHeight = -1, this.scrollOffset = 0);
        let qs = this.getScrollOffset();
        this.scrollOffset != qs && (this.scrollAnchorHeight = -1, this.scrollOffset = qs), this.scrolledToBottom = Kw(this.scrollParent || ss.win);
        let ks = (this.printing ? un : Gn)(ws, this.paddingTop),
          Qs = ks.top - this.pixelViewport.top,
          Ms = ks.bottom - this.pixelViewport.bottom;
        this.pixelViewport = ks;
        let ls = this.pixelViewport.bottom > this.pixelViewport.top && this.pixelViewport.right > this.pixelViewport.left;
        if (ls != this.inView && (this.inView = ls, ls && (bs = !0)), !this.inView && !this.scrollTarget && ! function(ss) {
            let ws = ss.getBoundingClientRect(),
              Gs = ss.ownerDocument.defaultView || window;
            return ws.left < Gs.innerWidth && ws.right > 0 && ws.top < Gs.innerHeight && ws.bottom > 0
          }(ss.dom)) return 0;
        let Cs = Ks.width;
        if (this.contentDOMWidth == Cs && this.editorHeight == ss.scrollDOM.clientHeight || (this.contentDOMWidth = Ks.width, this.editorHeight = ss.scrollDOM.clientHeight, os |= 16), bs) {
          let ws = ss.docView.measureVisibleLineHeights(this.viewport);
          if (ns.mustRefreshForHeights(ws) && (Es = !0), Es || ns.lineWrapping && Math.abs(Cs - this.contentDOMWidth) > ns.charWidth) {
            let {
              lineHeight: Gs,
              charWidth: us,
              textHeight: Ks
            } = ss.docView.measureTextSize();
            Es = Gs > 0 && ns.refresh(cs, Gs, us, Ks, Math.max(5, Cs / us), ws), Es && (ss.docView.minWidth = 0, os |= 16)
          }
          Qs > 0 && Ms > 0 ? Zs = Math.max(Qs, Ms) : Qs < 0 && Ms < 0 && (Zs = Math.min(Qs, Ms)), Ru();
          for (let Gs of this.viewports) {
            let cs = Gs.from == this.viewport.from ? ws : ss.docView.measureVisibleLineHeights(Gs);
            this.heightMap = (Es ? Yu.empty().applyChanges(this.stateDeco, us.H.empty, this.heightOracle, [new ZG(0, 0, 0, ss.state.doc.length)]) : this.heightMap).updateHeight(ns, 0, Es, new Vu(Gs.from, cs))
          }
          tu && (os |= 2)
        }
        let ms = !this.viewportIsAppropriate(this.viewport, Zs) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
        return ms && (2 & os && (os |= this.updateScaler()), this.viewport = this.getViewport(Zs, this.scrollTarget), os |= this.updateForViewport()), (2 & os || ms) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(Es ? [] : this.lineGaps, ss)), os |= this.computeVisibleRanges(), this.mustEnforceCursorAssoc && (this.mustEnforceCursorAssoc = !1, ss.docView.enforceCursorAssoc()), os
      }
      get visibleTop() {
        return this.scaler.fromDOM(this.pixelViewport.top)
      }
      get visibleBottom() {
        return this.scaler.fromDOM(this.pixelViewport.bottom)
      }
      getViewport(ss, ws) {
        let Gs = .5 - Math.max(-.5, Math.min(.5, ss / 1e3 / 2)),
          us = this.heightMap,
          ns = this.heightOracle,
          {
            visibleTop: cs,
            visibleBottom: Es
          } = this,
          Ks = new Jn(us.lineAt(cs - 1e3 * Gs, pu.ByHeight, ns, 0, 0).from, us.lineAt(Es + 1e3 * (1 - Gs), pu.ByHeight, ns, 0, 0).to);
        if (ws) {
          let {
            head: ss
          } = ws.range;
          if (ss < Ks.from || ss > Ks.to) {
            let Gs, cs = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top),
              Es = us.lineAt(ss, pu.ByPos, ns, 0, 0);
            Gs = "center" == ws.y ? (Es.top + Es.bottom) / 2 - cs / 2 : "start" == ws.y || "nearest" == ws.y && ss < Ks.from ? Es.top : Es.bottom - cs, Ks = new Jn(us.lineAt(Gs - 500, pu.ByHeight, ns, 0, 0).from, us.lineAt(Gs + cs + 500, pu.ByHeight, ns, 0, 0).to)
          }
        }
        return Ks
      }
      mapViewport(ss, ws) {
        let Gs = ws.mapPos(ss.from, -1),
          us = ws.mapPos(ss.to, 1);
        return new Jn(this.heightMap.lineAt(Gs, pu.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(us, pu.ByPos, this.heightOracle, 0, 0).to)
      }
      viewportIsAppropriate(ss) {
        let {
          from: ws,
          to: Gs
        } = ss, us = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!this.inView) return !0;
        let {
          top: ns
        } = this.heightMap.lineAt(ws, pu.ByPos, this.heightOracle, 0, 0), {
          bottom: cs
        } = this.heightMap.lineAt(Gs, pu.ByPos, this.heightOracle, 0, 0), {
          visibleTop: Es,
          visibleBottom: Ks
        } = this;
        return (0 == ws || ns <= Es - Math.max(10, Math.min(-us, 250))) && (Gs == this.state.doc.length || cs >= Ks + Math.max(10, Math.min(us, 250))) && ns > Es - 2e3 && cs < Ks + 2e3
      }
      mapLineGaps(ss, ws) {
        if (!ss.length || ws.empty) return ss;
        let Gs = [];
        for (let us of ss) ws.touchesRange(us.from, us.to) || Gs.push(new nn(ws.mapPos(us.from), ws.mapPos(us.to), us.size, us.displaySize));
        return Gs
      }
      ensureLineGaps(ss, ws) {
        let Gs = this.heightOracle.lineWrapping,
          ns = Gs ? 1e4 : 2e3,
          cs = ns >> 1,
          Es = ns << 1;
        if (this.defaultTextDirection != Zw.LTR && !Gs) return [];
        let Ks = [],
          bs = (ns, Es, os, Zs) => {
            if (Es - ns < cs) return;
            let Us = this.state.selection.main,
              Ps = [Us.from];
            Us.empty || Ps.push(Us.to);
            for (let ss of Ps)
              if (ss > ns && ss < Es) return bs(ns, ss - 10, os, Zs), void bs(ss + 10, Es, os, Zs);
            let xs = function(ss, ws) {
              for (let Gs of ss)
                if (ws(Gs)) return Gs;
              return
            }(ss, (ss => ss.from >= os.from && ss.to <= os.to && Math.abs(ss.from - ns) < cs && Math.abs(ss.to - Es) < cs && !Ps.some((ws => ss.from < ws && ss.to > ws))));
            if (!xs) {
              if (Es < os.to && ws && Gs && ws.rus.some((ss => ss.from <= Es && ss.to >= Es))) {
                let ss = ws.moveToLineBoundary(us.k.cursor(Es), !1, !0).head;
                ss > ns && (Es = ss)
              }
              let ss = this.gapSize(os, ns, Es, Zs);
              xs = new nn(ns, Es, ss, Gs || ss < 2e6 ? ss : 2e6)
            }
            Ks.push(xs)
          },
          os = ws => {
            if (ws.length < Es || ws.type != Bs.Text) return;
            let cs = function(ss, ws, Gs) {
              let ns = [],
                cs = ss,
                Es = 0;
              us.z.spans(Gs, ss, ws, {
                span() {},
                point(ss, ws) {
                  ss > cs && (ns.push({
                    from: cs,
                    to: ss
                  }), Es += ss - cs), cs = ws
                }
              }, 20), cs < ws && (ns.push({
                from: cs,
                to: ws
              }), Es += ws - cs);
              return {
                total: Es,
                Sq: ns
              }
            }(ws.from, ws.to, this.stateDeco);
            if (cs.total < Es) return;
            let Ks, os, Zs = this.scrollTarget ? this.scrollTarget.range.head : null;
            if (Gs) {
              let ss, Gs, us = ns / this.heightOracle.lineLength * this.heightOracle.lineHeight;
              if (null != Zs) {
                let ns = jn(cs, Zs),
                  Es = ((this.visibleBottom - this.visibleTop) / 2 + us) / ws.height;
                ss = ns - Es, Gs = ns + Es
              } else ss = (this.visibleTop - ws.top - us) / ws.height, Gs = (this.visibleBottom - ws.top + us) / ws.height;
              Ks = Kn(cs, ss), os = Kn(cs, Gs)
            } else {
              let Gs = cs.total * this.heightOracle.charWidth,
                us = ns * this.heightOracle.charWidth,
                Es = 0;
              if (Gs > 2e6)
                for (let ns of ss) ns.from >= ws.from && ns.from < ws.to && ns.size != ns.displaySize && ns.from * this.heightOracle.charWidth + Es < this.pixelViewport.left && (Es = ns.size - ns.displaySize);
              let bs, Us, Ps = this.pixelViewport.left + Es,
                xs = this.pixelViewport.right + Es;
              if (null != Zs) {
                let ss = jn(cs, Zs),
                  ws = ((xs - Ps) / 2 + us) / Gs;
                bs = ss - ws, Us = ss + ws
              } else bs = (Ps - us) / Gs, Us = (xs + us) / Gs;
              Ks = Kn(cs, bs), os = Kn(cs, Us)
            }
            Ks > ws.from && bs(ws.from, Ks, ws, cs), os < ws.to && bs(os, ws.to, ws, cs)
          };
        for (let us of this.viewportLines) Array.isArray(us.type) ? us.type.forEach(os) : os(us);
        return Ks
      }
      gapSize(ss, ws, Gs, us) {
        let ns = jn(us, Gs) - jn(us, ws);
        return this.heightOracle.lineWrapping ? ss.height * ns : us.total * this.heightOracle.charWidth * ns
      }
      updateLineGaps(ss) {
        nn.same(ss, this.lineGaps) || (this.lineGaps = ss, this.lineGapDeco = Hs.set(ss.map((ss => ss.draw(this, this.heightOracle.lineWrapping)))))
      }
      computeVisibleRanges(ss) {
        let ws = this.stateDeco;
        this.lineGaps.length && (ws = ws.concat(this.lineGapDeco));
        let Gs = [];
        us.z.spans(ws, this.viewport.from, this.viewport.to, {
          span(ss, ws) {
            Gs.push({
              from: ss,
              to: ws
            })
          },
          point() {}
        }, 20);
        let ns = 0;
        if (Gs.length != this.rus.length) ns = 12;
        else
          for (let us = 0; us < Gs.length && !(8 & ns); us++) {
            let ws = this.rus[us],
              cs = Gs[us];
            ws.from == cs.from && ws.to == cs.to || (ns |= 4, ss && ss.mapPos(ws.from, -1) == cs.from && ss.mapPos(ws.to, 1) == cs.to || (ns |= 8))
          }
        return this.rus = Gs, ns
      }
      lineBlockAt(ss) {
        return ss >= this.viewport.from && ss <= this.viewport.to && this.viewportLines.find((ws => ws.from <= ss && ws.to >= ss)) || Pn(this.heightMap.lineAt(ss, pu.ByPos, this.heightOracle, 0, 0), this.scaler)
      }
      lineBlockAtHeight(ss) {
        return ss >= this.viewportLines[0].top && ss <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((ws => ws.top <= ss && ws.bottom >= ss)) || Pn(this.heightMap.lineAt(this.scaler.fromDOM(ss), pu.ByHeight, this.heightOracle, 0, 0), this.scaler)
      }
      getScrollOffset() {
        return (this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top) * this.scaleY
      }
      scrollAnchorAt(ss) {
        let ws = this.lineBlockAtHeight(ss + 8);
        return ws.from >= this.viewport.from || this.viewportLines[0].top - ss > 200 ? ws : this.viewportLines[0]
      }
      elementAtHeight(ss) {
        return Pn(this.heightMap.blockAt(this.scaler.fromDOM(ss), this.heightOracle, 0, 0), this.scaler)
      }
      get docHeight() {
        return this.scaler.toDOM(this.heightMap.height)
      }
      get contentHeight() {
        return this.docHeight + this.paddingTop + this.paddingBottom
      }
    }
    class Jn {
      constructor(ss, ws) {
        this.from = ss, this.to = ws
      }
    }

    function Kn(ss, ws) {
      let {
        total: Gs,
        Sq: us
      } = ss;
      if (ws <= 0) return us[0].from;
      if (ws >= 1) return us[us.length - 1].to;
      let ns = Math.floor(Gs * ws);
      for (let cs = 0;; cs++) {
        let {
          from: ss,
          to: ws
        } = us[cs], Gs = ws - ss;
        if (ns <= Gs) return ss + ns;
        ns -= Gs
      }
    }

    function jn(ss, ws) {
      let Gs = 0;
      for (let {
          from: us,
          to: ns
        }
        of ss.Sq) {
        if (ws <= ns) {
          Gs += ws - us;
          break
        }
        Gs += ns - us
      }
      return Gs / ss.total
    }
    const bn = {
      toDOM: ss => ss,
      fromDOM: ss => ss,
      scale: 1,
      eq(ss) {
        return ss == this
      }
    };

    function Zn(ss) {
      let ws = ss.facet(uG).filter((ss => "function" != typeof ss)),
        Gs = ss.facet(cG).filter((ss => "function" != typeof ss));
      return Gs.length && ws.push(us.z.join(Gs)), ws
    }
    class Un {
      constructor(ss, ws, Gs) {
        let us = 0,
          ns = 0,
          cs = 0;
        this.viewports = Gs.map((Gs => {
          let {
            from: ns,
            to: cs
          } = Gs, Es = ws.lineAt(ns, pu.ByPos, ss, 0, 0).top, Ks = ws.lineAt(cs, pu.ByPos, ss, 0, 0).bottom;
          return us += Ks - Es, {
            from: ns,
            to: cs,
            top: Es,
            bottom: Ks,
            domTop: 0,
            domBottom: 0
          }
        })), this.scale = (7e6 - us) / (ws.height - us);
        for (let Es of this.viewports) Es.domTop = cs + (Es.top - ns) * this.scale, cs = Es.domBottom = Es.domTop + (Es.bottom - Es.top), ns = Es.bottom
      }
      toDOM(ss) {
        for (let ws = 0, Gs = 0, us = 0;; ws++) {
          let ns = ws < this.viewports.length ? this.viewports[ws] : null;
          if (!ns || ss < ns.top) return us + (ss - Gs) * this.scale;
          if (ss <= ns.bottom) return ns.domTop + (ss - ns.top);
          Gs = ns.bottom, us = ns.domBottom
        }
      }
      fromDOM(ss) {
        for (let ws = 0, Gs = 0, us = 0;; ws++) {
          let ns = ws < this.viewports.length ? this.viewports[ws] : null;
          if (!ns || ss < ns.domTop) return Gs + (ss - us) / this.scale;
          if (ss <= ns.domBottom) return ns.top + (ss - ns.domTop);
          Gs = ns.bottom, us = ns.domBottom
        }
      }
      eq(ss) {
        return ss instanceof Un && (this.scale == ss.scale && this.viewports.length == ss.viewports.length && this.viewports.every(((ws, Gs) => ws.from == ss.viewports[Gs].from && ws.to == ss.viewports[Gs].to)))
      }
    }

    function Pn(ss, ws) {
      if (1 == ws.scale) return ss;
      let Gs = ws.toDOM(ss.top),
        us = ws.toDOM(ss.bottom);
      return new Lu(ss.from, ss.length, Gs, us - Gs, Array.isArray(ss._content) ? ss._content.map((ss => Pn(ss, ws))) : ss._content)
    }
    const xn = us.q.define({
        combine: ss => ss.join(" ")
      }),
      qn = us.q.define({
        combine: ss => ss.indexOf(!0) > -1
      }),
      kn = ns.c.newName(),
      Qn = ns.c.newName(),
      Mn = ns.c.newName(),
      Cn = {
        "&light": "." + Qn,
        "&dark": "." + Mn
      };

    function mn(ss, ws, Gs) {
      return new ns.c(ws, {
        finish: ws => /&/.test(ws) ? ws.replace(/&\w*/, (ws => {
          if ("&" == ws) return ss;
          if (!Gs || !Gs[ws]) throw new RangeError(`Unsupported selector: ${ws}`);
          return Gs[ws]
        })) : ss + " " + ws
      })
    }
    const gn = mn("." + kn, {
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
      }, Cn),
      rn = {
        childList: !0,
        characterData: !0,
        subtree: !0,
        attributes: !0,
        characterDataOldValue: !0
      },
      Dn = Ds.ie && Ds.ie_version <= 11;
    class yn {
      constructor(ss) {
        this.view = ss, this.active = !1, this.editContext = null, this.selectionRange = new ww, this.selectionChanged = !1, this.delayedFlush = -1, this.resizeTimeout = -1, this.queue = [], this.delayedAndroidKey = null, this.flushingAndroidKey = -1, this.lastChange = 0, this.scrollTargets = [], this.intersection = null, this.resizeScroll = null, this.intersecting = !1, this.gapIntersection = null, this.gaps = [], this.printQuery = null, this.parentCheck = -1, this.dom = ss.contentDOM, this.observer = new MutationObserver((ws => {
          for (let ss of ws) this.queue.push(ss);
          (Ds.ie && Ds.ie_version <= 11 || Ds.ios && ss.composing) && ws.some((ss => "childList" == ss.type && ss.removedNodes.length || "characterData" == ss.type && ss.oldValue.length > ss.target.nodeValue.length)) ? this.flushSoon() : this.flush()
        })), !window.EditContext || !Ds.android || !1 === ss.constructor.EDIT_CONTEXT || Ds.chrome && Ds.chrome_version < 126 || (this.editContext = new On(ss), ss.state.facet(Xw) && (ss.contentDOM.editContext = this.editContext.editContext)), Dn && (this.onCharData = ss => {
          this.queue.push({
            target: ss.target,
            type: "characterData",
            oldValue: ss.prevValue
          }), this.flushSoon()
        }), this.onSelectionChange = this.onSelectionChange.bind(this), this.ZC = this.ZC.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), window.matchMedia && (this.printQuery = window.matchMedia("print")), "function" == typeof ResizeObserver && (this.resizeScroll = new ResizeObserver((() => {
          var ss;
          (null === (ss = this.view.docView) || void 0 === ss ? void 0 : ss.lastUpdate) < Date.now() - 75 && this.ZC()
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
      ZC() {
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
        if (this.gapIntersection && (ss.length != this.gaps.length || this.gaps.some(((ws, Gs) => ws != ss[Gs])))) {
          this.gapIntersection.disconnect();
          for (let ws of ss) this.gapIntersection.observe(ws);
          this.gaps = ss
        }
      }
      onSelectionChange(ss) {
        let ws = this.selectionChanged;
        if (!this.readSelectionRange() || this.delayedAndroidKey) return;
        let {
          view: Gs
        } = this, us = this.selectionRange;
        if (Gs.state.facet(Xw) ? Gs.root.activeElement != this.dom : !ps(this.dom, us)) return;
        let ns = us.anchorNode && Gs.docView.tile.nearest(us.anchorNode);
        ns && ns.isWidget() && ns.widget.ignoreEvent(ss) ? ws || (this.selectionChanged = !1) : (Ds.ie && Ds.ie_version <= 11 || Ds.android && Ds.chrome) && !Gs.state.selection.main.empty && us.focusNode && Ys(us.focusNode, us.focusOffset, us.anchorNode, us.anchorOffset) ? this.flushSoon() : this.flush(!1)
      }
      readSelectionRange() {
        let {
          view: ss
        } = this, ws = Vs(ss.root);
        if (!ws) return !1;
        let Gs = Ds.safari && 11 == ss.root.nodeType && ss.root.activeElement == this.dom && function(ss, ws) {
          if (ws.getComposedRanges) {
            let Gs = ws.getComposedRanges(ss.root)[0];
            if (Gs) return zn(ss, Gs)
          }
          let Gs = null;

          function us(ss) {
            ss.preventDefault(), ss.stopImmediatePropagation(), Gs = ss.getTargetRanges()[0]
          }
          return ss.contentDOM.addEventListener("beforeinput", us, !0), ss.dom.ownerDocument.execCommand("indent"), ss.contentDOM.removeEventListener("beforeinput", us, !0), Gs ? zn(ss, Gs) : null
        }(this.view, ws) || ws;
        if (!Gs || this.selectionRange.eq(Gs)) return !1;
        let us = ps(this.dom, Gs);
        return us && !this.selectionChanged && ss.inputState.lastFocusTime > Date.now() - 200 && ss.inputState.lastTouchTime < Date.now() - 300 && function(ss, ws) {
          let Gs = ws.focusNode,
            us = ws.focusOffset;
          if (!Gs || ws.anchorNode != Gs || ws.anchorOffset != us) return !1;
          for (us = Math.min(us, Xs(Gs));;)
            if (us) {
              if (1 != Gs.nodeType) return !1;
              let ss = Gs.childNodes[us - 1];
              "false" == ss.contentEditable ? us-- : (Gs = ss, us = Xs(Gs))
            } else {
              if (Gs == ss) return !0;
              us = as(Gs), Gs = Gs.parentNode
            }
        }(this.dom, Gs) ? (this.view.inputState.lastFocusTime = 0, ss.docView.updateSelection(), !1) : (this.selectionRange.setRange(Gs), us && (this.selectionChanged = !0), !0)
      }
      setSelectionRange(ss, ws) {
        this.selectionRange.set(ss.node, ss.offset, ws.node, ws.offset), this.selectionChanged = !1
      }
      clearSelectionRange() {
        this.selectionRange.set(null, 0, null, 0)
      }
      listenForScroll() {
        this.parentCheck = -1;
        let ss = 0,
          ws = null;
        for (let Gs = this.dom; Gs;)
          if (1 == Gs.nodeType) !ws && ss < this.scrollTargets.length && this.scrollTargets[ss] == Gs ? ss++ : ws || (ws = this.scrollTargets.slice(0, ss)), ws && ws.push(Gs), Gs = Gs.assignedSlot || Gs.parentNode;
          else {
            if (11 != Gs.nodeType) break;
            Gs = Gs.host
          } if (ss < this.scrollTargets.length && !ws && (ws = this.scrollTargets.slice(0, ss)), ws) {
          for (let ss of this.scrollTargets) ss.removeEventListener("scroll", this.onScroll);
          for (let ss of this.scrollTargets = ws) ss.addEventListener("scroll", this.onScroll)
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
        this.active || (this.observer.observe(this.dom, rn), Dn && this.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.active = !0)
      }
      stop() {
        this.active && (this.active = !1, this.observer.disconnect(), Dn && this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData))
      }
      clear() {
        this.processRecords(), this.queue.length = 0, this.selectionChanged = !1
      }
      delayAndroidKey(ss, ws) {
        var Gs;
        if (!this.delayedAndroidKey) {
          let ss = () => {
            let ss = this.delayedAndroidKey;
            if (ss) {
              this.clearDelayedAndroidKey(), this.view.inputState.lastKeyCode = ss.keyCode, this.view.inputState.lastKeyTime = Date.now(), !this.flush() && ss.force && Jw(this.dom, ss.key, ss.keyCode)
            }
          };
          this.flushingAndroidKey = this.view.win.requestAnimationFrame(ss)
        }
        this.delayedAndroidKey && "Enter" != ss || (this.delayedAndroidKey = {
          key: ss,
          keyCode: ws,
          force: this.lastChange < Date.now() - 50 || !!(null === (Gs = this.delayedAndroidKey) || void 0 === Gs ? void 0 : Gs.force)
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
        let ws = -1,
          Gs = -1,
          us = !1;
        for (let ns of ss) {
          let ss = this.readMutation(ns);
          ss && (ss.typeOver && (us = !0), -1 == ws ? ({
            from: ws,
            to: Gs
          } = ss) : (ws = Math.min(ss.from, ws), Gs = Math.max(ss.to, Gs)))
        }
        return {
          from: ws,
          to: Gs,
          typeOver: us
        }
      }
      readChange() {
        let {
          from: ss,
          to: ws,
          typeOver: Gs
        } = this.processRecords(), us = this.selectionChanged && ps(this.dom, this.selectionRange);
        if (ss < 0 && !us) return null;
        ss > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1;
        let ns = new cu(this.view, ss, ws, Gs);
        return this.view.docView.domChanged = {
          newSel: ns.newSel ? ns.newSel.main : null
        }, ns
      }
      flush() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.delayedFlush >= 0 || this.delayedAndroidKey) return !1;
        ss && this.readSelectionRange();
        let ws = this.readChange();
        if (!ws) return this.view.requestMeasure(), !1;
        let Gs = this.view.state,
          us = Ju(this.view, ws);
        return this.view.state == Gs && (ws.domChanged || ws.newSel && !bu(this.view.state.selection, ws.newSel.main)) && this.view.update([]), us
      }
      readMutation(ss) {
        let ws = this.view.docView.tile.nearest(ss.target);
        if (!ws || ws.isWidget()) return null;
        if (ws.markDirty("attributes" == ss.type), "childList" == ss.type) {
          let Gs = Fn(ws, ss.previousSibling || ss.target.previousSibling, -1),
            us = Fn(ws, ss.nextSibling || ss.target.nextSibling, 1);
          return {
            from: Gs ? ws.posAfter(Gs) : ws.posAtStart,
            to: us ? ws.posBefore(us) : ws.posAtEnd,
            typeOver: !1
          }
        }
        return "characterData" == ss.type ? {
          from: ws.posAtStart,
          to: ws.posAtEnd,
          typeOver: ss.target.nodeValue == ss.oldValue
        } : null
      }
      setWindow(ss) {
        ss != this.win && (this.removeWindowListeners(this.win), this.win = ss, this.addWindowListeners(this.win))
      }
      addWindowListeners(ss) {
        ss.addEventListener("resize", this.ZC), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : ss.addEventListener("beforeprint", this.onPrint), ss.addEventListener("scroll", this.onScroll), ss.document.addEventListener("selectionchange", this.onSelectionChange)
      }
      removeWindowListeners(ss) {
        ss.removeEventListener("scroll", this.onScroll), ss.removeEventListener("resize", this.ZC), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : ss.removeEventListener("beforeprint", this.onPrint), ss.document.removeEventListener("selectionchange", this.onSelectionChange)
      }
      update(ss) {
        this.editContext && (this.editContext.update(ss), ss.startState.facet(Xw) != ss.state.facet(Xw) && (ss.view.contentDOM.editContext = ss.state.facet(Xw) ? this.editContext.editContext : null))
      }
      destroy() {
        var ss, ws, Gs;
        this.stop(), null === (ss = this.intersection) || void 0 === ss || ss.disconnect(), null === (ws = this.gapIntersection) || void 0 === ws || ws.disconnect(), null === (Gs = this.resizeScroll) || void 0 === Gs || Gs.disconnect();
        for (let us of this.scrollTargets) us.removeEventListener("scroll", this.onScroll);
        this.removeWindowListeners(this.win), clearTimeout(this.parentCheck), clearTimeout(this.resizeTimeout), this.win.cancelAnimationFrame(this.delayedFlush), this.win.cancelAnimationFrame(this.flushingAndroidKey), this.editContext && (this.view.contentDOM.editContext = null, this.editContext.destroy())
      }
    }

    function Fn(ss, ws, Gs) {
      for (; ws;) {
        let us = xG.get(ws);
        if (us && us.parent == ss) return us;
        let ns = ws.parentNode;
        ws = ns != ss.dom ? ns : Gs > 0 ? ws.nextSibling : ws.previousSibling
      }
      return null
    }

    function zn(ss, ws) {
      let Gs = ws.startContainer,
        us = ws.startOffset,
        ns = ws.endContainer,
        cs = ws.endOffset,
        Es = ss.docView.domAtPos(ss.state.selection.main.anchor, 1);
      return Ys(Es.node, Es.offset, ns, cs) && ([Gs, us, ns, cs] = [ns, cs, Gs, us]), {
        anchorNode: Gs,
        anchorOffset: us,
        focusNode: ns,
        focusOffset: cs
      }
    }
    class On {
      constructor(ss) {
        this.from = 0, this.to = 0, this.pendingContextChange = null, this.handlers = Object.create(null), this.composing = null, this.resetRange(ss.state);
        let ws = this.editContext = new window.EditContext({
          text: ss.state.doc.sliceString(this.from, this.to),
          selectionStart: this.toContextPos(Math.max(this.from, Math.min(this.to, ss.state.selection.main.anchor))),
          selectionEnd: this.toContextPos(ss.state.selection.main.head)
        });
        this.handlers.textupdate = Gs => {
          let ns = ss.state.selection.main,
            {
              anchor: cs,
              head: Es
            } = ns,
            Ks = this.toEditorPos(Gs.updateRangeStart),
            bs = this.toEditorPos(Gs.updateRangeEnd);
          ss.inputState.composing >= 0 && !this.composing && (this.composing = {
            contextBase: Gs.updateRangeStart,
            editorBase: Ks,
            drifted: !1
          });
          let os = bs - Ks > Gs.text.length;
          Ks == this.from && cs < this.from ? Ks = cs : bs == this.to && cs > this.to && (bs = cs);
          let Zs = ju(ss.state.sliceDoc(Ks, bs), Gs.text, (os ? ns.from : ns.to) - Ks, os ? "end" : null);
          if (!Zs) {
            let ws = us.k.single(this.toEditorPos(Gs.selectionStart), this.toEditorPos(Gs.selectionEnd));
            return void(bu(ws, ns) || ss.dispatch({
              selection: ws,
              userEvent: "select"
            }))
          }
          let Us = {
            from: Zs.from + Ks,
            to: Zs.toA + Ks,
            insert: us.H.of(Gs.text.slice(Zs.from, Zs.toB).split("\n"))
          };
          if ((Ds.mac || Ds.android) && Us.from == Es - 1 && /^\. ?$/.test(Gs.text) && "off" == ss.contentDOM.getAttribute("autocorrect") && (Us = {
              from: Ks,
              to: bs,
              insert: us.H.of([Gs.text.replace(".", " ")])
            }), this.pendingContextChange = Us, !ss.state.readOnly) {
            let ws = this.to - this.from + (Us.to - Us.from + Us.insert.length);
            Ku(ss, Us, us.k.single(this.toEditorPos(Gs.selectionStart, ws), this.toEditorPos(Gs.selectionEnd, ws)))
          }
          this.pendingContextChange && (this.revertPending(ss.state), this.setSelection(ss.state)), Us.from < Us.to && !Us.insert.length && ss.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(ws.text.slice(Math.max(0, Gs.updateRangeStart - 1), Math.min(ws.text.length, Gs.updateRangeStart + 1))) && this.handlers.compositionend(Gs)
        }, this.handlers.characterboundsupdate = Gs => {
          let us = [],
            ns = null;
          for (let ws = this.toEditorPos(Gs.rangeStart), cs = this.toEditorPos(Gs.rangeEnd); ws < cs; ws++) {
            let Gs = ss.coordsForChar(ws);
            ns = Gs && new DOMRect(Gs.left, Gs.top, Gs.right - Gs.left, Gs.bottom - Gs.top) || ns || new DOMRect, us.push(ns)
          }
          ws.updateCharacterBounds(Gs.rangeStart, us)
        }, this.handlers.textformatupdate = ws => {
          let Gs = [];
          for (let ss of ws.getTextFormats()) {
            let ws = ss.underlineStyle,
              us = ss.underlineThickness;
            if (!/none/i.test(ws) && !/none/i.test(us)) {
              let ns = this.toEditorPos(ss.rangeStart),
                cs = this.toEditorPos(ss.rangeEnd);
              if (ns < cs) {
                let ss = `text-decoration: underline ${/^[a-z]/.test(ws)?ws+" ":"Dashed"==ws?"dashed ":"Squiggle"==ws?"wavy ":""}${/thin/i.test(us)?1:2}px`;
                Gs.push(Hs.mark({
                  attributes: {
                    style: ss
                  }
                }).range(ns, cs))
              }
            }
          }
          ss.dispatch({
            effects: fw.of(Hs.set(Gs))
          })
        }, this.handlers.compositionstart = () => {
          ss.inputState.composing < 0 && (ss.inputState.composing = 0, ss.inputState.compositionFirstChange = !0)
        }, this.handlers.compositionend = () => {
          if (ss.inputState.composing = -1, ss.inputState.compositionFirstChange = null, this.composing) {
            let {
              drifted: ws
            } = this.composing;
            this.composing = null, ws && this.reset(ss.state)
          }
        };
        for (let Gs in this.handlers) ws.addEventListener(Gs, this.handlers[Gs]);
        this.measureReq = {
          read: ss => {
            this.editContext.updateControlBounds(ss.contentDOM.getBoundingClientRect());
            let ws = Vs(ss.root);
            ws && ws.rangeCount && this.editContext.updateSelectionBounds(ws.getRangeAt(0).getBoundingClientRect())
          }
        }
      }
      applyEdits(ss) {
        let ws = 0,
          Gs = !1,
          us = this.pendingContextChange;
        return ss.changes.iterChanges(((ns, cs, Es, Ks, bs) => {
          if (Gs) return;
          let os = bs.length - (cs - ns);
          if (us && cs >= us.to) {
            if (us.from == ns && us.to == cs && us.insert.eq(bs)) return us = this.pendingContextChange = null, ws += os, void(this.to += os);
            us = null, this.revertPending(ss.state)
          }
          if (ns += ws, (cs += ws) <= this.from) this.from += os, this.to += os;
          else if (ns < this.to) {
            if (ns < this.from || cs > this.to || this.to - this.from + bs.length > 3e4) return void(Gs = !0);
            this.editContext.updateText(this.toContextPos(ns), this.toContextPos(cs), bs.toString()), this.to += os
          }
          ws += os
        })), us && !Gs && this.revertPending(ss.state), !Gs
      }
      update(ss) {
        let ws = this.pendingContextChange,
          Gs = ss.startState.selection.main;
        this.composing && (this.composing.drifted || !ss.changes.touchesRange(Gs.from, Gs.to) && ss.transactions.some((ss => !ss.isUserEvent("input.type") && ss.changes.touchesRange(this.from, this.to)))) ? (this.composing.drifted = !0, this.composing.editorBase = ss.changes.mapPos(this.composing.editorBase)) : this.applyEdits(ss) && this.rangeIsValid(ss.state) ? (ss.docChanged || ss.selectionSet || ws) && this.setSelection(ss.state) : (this.pendingContextChange = null, this.reset(ss.state)), (ss.geometryChanged || ss.docChanged || ss.selectionSet) && ss.view.requestMeasure(this.measureReq)
      }
      resetRange(ss) {
        let {
          head: ws
        } = ss.selection.main;
        this.from = Math.max(0, ws - 1e4), this.to = Math.min(ss.doc.length, ws + 1e4)
      }
      reset(ss) {
        this.resetRange(ss), this.editContext.updateText(0, this.editContext.text.length, ss.doc.sliceString(this.from, this.to)), this.setSelection(ss)
      }
      revertPending(ss) {
        let ws = this.pendingContextChange;
        this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(ws.from), this.toContextPos(ws.from + ws.insert.length), ss.doc.sliceString(ws.from, ws.to))
      }
      setSelection(ss) {
        let {
          main: ws
        } = ss.selection, Gs = this.toContextPos(Math.max(this.from, Math.min(this.to, ws.anchor))), us = this.toContextPos(ws.head);
        this.editContext.selectionStart == Gs && this.editContext.selectionEnd == us || this.editContext.updateSelection(Gs, us)
      }
      rangeIsValid(ss) {
        let {
          head: ws
        } = ss.selection.main;
        return !(this.from > 0 && ws - this.from < 500 || this.to < ss.doc.length && this.to - ws < 500 || this.to - this.from > 3e4)
      }
      toEditorPos(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.to - this.from;
        ss = Math.min(ss, ws);
        let Gs = this.composing;
        return Gs && Gs.drifted ? Gs.editorBase + (ss - Gs.contextBase) : ss + this.from
      }
      toContextPos(ss) {
        let ws = this.composing;
        return ws && ws.drifted ? ws.contextBase + (ss - ws.editorBase) : ss - this.from
      }
      destroy() {
        for (let ss in this.handlers) this.editContext.removeEventListener(ss, this.handlers[ss])
      }
    }
    class In {
      get state() {
        return this.viewState.state
      }
      get viewport() {
        return this.viewState.viewport
      }
      get rus() {
        return this.viewState.rus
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
        var ws;
        this.plugins = [], this.pluginMap = new Map, this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = !1, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.contentDOM = document.createElement("div"), this.scrollDOM = document.createElement("div"), this.scrollDOM.tabIndex = -1, this.scrollDOM.className = "cm-scroller", this.scrollDOM.appendChild(this.contentDOM), this.announceDOM = document.createElement("div"), this.announceDOM.className = "cm-announced", this.announceDOM.setAttribute("aria-live", "polite"), this.dom = document.createElement("div"), this.dom.appendChild(this.announceDOM), this.dom.appendChild(this.scrollDOM), ss.parent && ss.parent.appendChild(this.dom);
        let {
          dispatch: Gs
        } = ss;
        this.dispatchTransactions = ss.dispatchTransactions || Gs && (ss => ss.forEach((ss => Gs(ss, this)))) || (ss => this.update(ss)), this.dispatch = this.dispatch.bind(this), this._root = ss.root || function(ss) {
          for (; ss;) {
            if (ss && (9 == ss.nodeType || 11 == ss.nodeType && ss.host)) return ss;
            ss = ss.assignedSlot || ss.parentNode
          }
          return null
        }(ss.parent) || document, this.viewState = new En(this, ss.state || us.n.create(ss)), ss.scrollTo && ss.scrollTo.is(aw) && (this.viewState.scrollTarget = ss.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(dw).map((ss => new sG(ss)));
        for (let us of this.plugins) us.update(this);
        this.observer = new yn(this), this.inputState = new ou(this), this.inputState.ensureHandlers(this.plugins), this.docView = new RG(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), (null === (ws = document.fonts) || void 0 === ws ? void 0 : ws.ready) && document.fonts.ready.then((() => {
          this.viewState.mustMeasureContent = "refresh", this.requestMeasure()
        }))
      }
      dispatch() {
        for (var ss = arguments.length, ws = new Array(ss), Gs = 0; Gs < ss; Gs++) ws[Gs] = arguments[Gs];
        let ns = 1 == ws.length && ws[0] instanceof us.L ? ws : 1 == ws.length && Array.isArray(ws[0]) ? ws[0] : [this.state.update(...ws)];
        this.dispatchTransactions(ns, this)
      }
      update(ss) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.update are not allowed while an update is in progress");
        let ws, Gs = !1,
          ns = !1,
          cs = this.state;
        for (let us of ss) {
          if (us.startState != cs) throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");
          cs = us.state
        }
        if (this.destroyed) return void(this.viewState.state = cs);
        let Es = this.hasFocus,
          Ks = 0,
          bs = null;
        ss.some((ss => ss.annotation(Bu))) ? (this.inputState.notifiedFocused = Es, Ks = 1) : Es != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = Es, bs = Hu(cs, Es), bs || (Ks = 1));
        let os = this.observer.delayedAndroidKey,
          Zs = null;
        if (os ? (this.observer.clearDelayedAndroidKey(), Zs = this.observer.readChange(), (Zs && !this.state.doc.eq(cs.doc) || !this.state.selection.eq(cs.selection)) && (Zs = null)) : this.observer.clear(), cs.facet(us.n.phrases) != this.state.facet(us.n.phrases)) return this.setState(cs);
        ws = UG.create(this, cs, ss), ws.flags |= Ks;
        let Us = this.viewState.scrollTarget;
        try {
          this.updateState = 2;
          for (let ws of ss) {
            if (Us && (Us = Us.map(ws.changes)), ws.scrollIntoView) {
              let {
                main: ss
              } = ws.state.selection, {
                x: Gs,
                y: ns
              } = this.state.facet(In.cursorScrollMargin);
              Us = new Yw(ss.empty ? ss : us.k.cursor(ss.head, ss.head > ss.anchor ? -1 : 1), "nearest", "nearest", ns, Gs)
            }
            for (let ss of ws.effects) ss.is(aw) && (Us = ss.value.clip(this.state))
          }
          this.viewState.update(ws, Us), this.bidiCache = Hn.update(this.bidiCache, ws.changes), ws.empty || (this.updatePlugins(ws), this.inputState.update(ws)), Gs = this.docView.update(ws), this.state.facet(oG) != this.styleModules && this.mountStyles(), ns = this.updateAttrs(), this.showAnnouncements(ss), this.docView.updateSelection(Gs, ss.some((ss => ss.isUserEvent("select.pointer"))))
        } finally {
          this.updateState = 0
        }
        if (ws.startState.facet(xn) != ws.state.facet(xn) && (this.viewState.mustMeasureContent = !0), (Gs || ns || Us || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(), Gs && this.docViewUpdate(), !ws.empty)
          for (let us of this.state.facet(Sw)) try {
            us(ws)
          } catch (Ps) {
            Nw(this.state, Ps, "update listener")
          }(bs || Zs) && Promise.resolve().then((() => {
            bs && this.state == bs.startState && this.dispatch(bs), Zs && !Ju(this, Zs) && os.force && Jw(this.contentDOM, os.key, os.keyCode)
          }))
      }
      setState(ss) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");
        if (this.destroyed) return void(this.viewState.state = ss);
        this.updateState = 2;
        let ws = this.hasFocus;
        try {
          for (let ss of this.plugins) ss.destroy(this);
          this.viewState = new En(this, ss), this.plugins = ss.facet(dw).map((ss => new sG(ss))), this.pluginMap.clear();
          for (let ss of this.plugins) ss.update(this);
          this.docView.destroy(), this.docView = new RG(this), this.inputState.ensureHandlers(this.plugins), this.mountStyles(), this.updateAttrs(), this.bidiCache = []
        } finally {
          this.updateState = 0
        }
        ws && this.focus(), this.requestMeasure()
      }
      updatePlugins(ss) {
        let ws = ss.startState.facet(dw),
          Gs = ss.state.facet(dw);
        if (ws != Gs) {
          let us = [];
          for (let ns of Gs) {
            let Gs = ws.indexOf(ns);
            if (Gs < 0) us.push(new sG(ns));
            else {
              let ws = this.plugins[Gs];
              ws.mustUpdate = ss, us.push(ws)
            }
          }
          for (let ws of this.plugins) ws.mustUpdate != ss && ws.destroy(this);
          this.plugins = us, this.pluginMap.clear()
        } else
          for (let us of this.plugins) us.mustUpdate = ss;
        for (let us = 0; us < this.plugins.length; us++) this.plugins[us].update(this);
        ws != Gs && this.inputState.ensureHandlers(this.plugins)
      }
      docViewUpdate() {
        for (let ws of this.plugins) {
          let Gs = ws.value;
          if (Gs && Gs.docViewUpdate) try {
            Gs.docViewUpdate(this)
          } catch (ss) {
            Nw(this.state, ss, "doc view update listener")
          }
        }
      }
      measure() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.destroyed) return;
        if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) return this.measureScheduled = -1, void this.requestMeasure();
        this.measureScheduled = 0, ss && this.observer.forceFlush();
        let ws = null,
          Gs = this.viewState.scrollParent,
          us = this.viewState.getScrollOffset(),
          {
            scrollAnchorPos: ns,
            scrollAnchorHeight: cs
          } = this.viewState;
        Math.abs(us - this.viewState.scrollOffset) > 1 && (cs = -1), this.viewState.scrollAnchorHeight = -1;
        try {
          for (let ss = 0;; ss++) {
            if (cs < 0)
              if (Kw(Gs || this.win)) ns = -1, cs = this.viewState.heightMap.height;
              else {
                let ss = this.viewState.scrollAnchorAt(us);
                ns = ss.from, cs = ss.top
              } this.updateState = 1;
            let Ks = this.viewState.measure();
            if (!Ks && !this.measureRequests.length && null == this.viewState.scrollTarget) break;
            if (ss > 5) {
              console.warn(this.measureRequests.length ? "Measure loop restarted more than 5 times" : "Viewport failed to stabilize");
              break
            }
            let bs = [];
            4 & Ks || ([this.measureRequests, bs] = [bs, this.measureRequests]);
            let os = bs.map((ss => {
                try {
                  return ss.read(this)
                } catch (ws) {
                  return Nw(this.state, ws), Bn
                }
              })),
              Zs = UG.create(this, this.state, []),
              Us = !1;
            Zs.flags |= Ks, ws ? ws.flags |= Ks : ws = Zs, this.updateState = 2, Zs.empty || (this.updatePlugins(Zs), this.inputState.update(Zs), this.updateAttrs(), Us = this.docView.update(Zs), Us && this.docViewUpdate());
            for (let ss = 0; ss < bs.length; ss++)
              if (os[ss] != Bn) try {
                let ws = bs[ss];
                ws.write && ws.write(os[ss], this)
              } catch (Es) {
                Nw(this.state, Es)
              }
            if (Us && this.docView.updateSelection(!0), !Zs.viewportChanged && 0 == this.measureRequests.length) {
              if (this.viewState.editorHeight) {
                if (this.viewState.scrollTarget) {
                  this.docView.scrollIntoView(this.viewState.scrollTarget), this.viewState.scrollTarget = null, cs = -1;
                  continue
                } {
                  let ss = ((ns < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(ns).top) - cs) / this.scaleY;
                  if ((ss > 1 || ss < -1) && (Gs == this.scrollDOM || this.hasFocus || Math.max(this.inputState.lastWheelEvent, this.inputState.lastTouchTime) > Date.now() - 100)) {
                    us += ss, Gs ? Gs.scrollTop += ss : this.win.scrollBy(0, ss), cs = -1;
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
        if (ws && !ws.empty)
          for (let Ks of this.state.facet(Sw)) Ks(ws)
      }
      get themeClasses() {
        return kn + " " + (this.state.facet(qn) ? Mn : Qn) + " " + this.state.facet(xn)
      }
      updateAttrs() {
        let ss = Tn(this, wG, {
            class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses
          }),
          ws = {
            spellcheck: "false",
            autocorrect: "off",
            autocapitalize: "off",
            writingsuggestions: "false",
            translate: "no",
            contenteditable: this.state.facet(Xw) ? "true" : "false",
            class: "cm-content",
            style: `${Ds.tabSize}: ${this.state.tabSize}`,
            role: "textbox",
            "aria-multiline": "true"
          };
        this.state.readOnly && (ws["aria-readonly"] = "true"), Tn(this, GG, ws);
        let Gs = this.observer.ignore((() => {
          let Gs = Os(this.contentDOM, this.contentAttrs, ws),
            us = Os(this.dom, this.editorAttrs, ss);
          return Gs || us
        }));
        return this.editorAttrs = ss, this.contentAttrs = ws, Gs
      }
      showAnnouncements(ss) {
        let ws = !0;
        for (let Gs of ss)
          for (let ss of Gs.effects)
            if (ss.is(In.announce)) {
              ws && (this.announceDOM.textContent = ""), ws = !1, this.announceDOM.appendChild(document.createElement("div")).textContent = ss.value
            }
      }
      mountStyles() {
        this.styleModules = this.state.facet(oG);
        let ss = this.state.facet(In.cspNonce);
        ns.c.mount(this.root, this.styleModules.concat(gn).reverse(), ss ? {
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
            for (let ws = 0; ws < this.measureRequests.length; ws++)
              if (this.measureRequests[ws].key === ss.key) return void(this.measureRequests[ws] = ss);
          this.measureRequests.push(ss)
        }
      }
      plugin(ss) {
        let ws = this.pluginMap.get(ss);
        return (void 0 === ws || ws && ws.plugin != ss) && this.pluginMap.set(ss, ws = this.plugins.find((ws => ws.plugin == ss)) || null), ws && ws.update(this).value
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
      moveByChar(ss, ws, Gs) {
        return XG(this, ss, aG(this, ss, ws, Gs))
      }
      moveByGroup(ss, ws) {
        return XG(this, ss, aG(this, ss, ws, (ws => function(ss, ws, Gs) {
          let ns = ss.state.charCategorizer(ws),
            cs = ns(Gs);
          return ss => {
            let ws = ns(ss);
            return cs == us.g.Space && (cs = ws), cs == ws
          }
        }(this, ss.head, ws))))
      }
      visualLineSide(ss, ws) {
        let Gs = this.bidiSpans(ss),
          ns = this.textDirectionAt(ss.from),
          cs = Gs[ws ? Gs.length - 1 : 0];
        return us.k.cursor(cs.side(ws, ns) + ss.from, cs.forward(!ws, ns) ? 1 : -1)
      }
      moveToLineBoundary(ss, ws) {
        return function(ss, ws, Gs, ns) {
          let cs = YG(ss, ws.head, ws.assoc || -1),
            Es = ns && cs.type == Bs.Text && (ss.lineWrapping || cs.widgetLineBreaks) ? ss.coordsAtPos(ws.assoc < 0 && ws.head > cs.from ? ws.head - 1 : ws.head) : null;
          if (Es) {
            let ws = ss.dom.getBoundingClientRect(),
              ns = ss.textDirectionAt(cs.from),
              Ks = ss.posAtCoords({
                x: Gs == (ns == Zw.LTR) ? ws.right - 1 : ws.left + 1,
                y: (Es.top + Es.bottom) / 2
              });
            if (null != Ks) return us.k.cursor(Ks, Gs ? -1 : 1)
          }
          return us.k.cursor(Gs ? cs.to : cs.from, Gs ? -1 : 1)
        }(this, ss, ws, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2])
      }
      moveVertically(ss, ws, Gs) {
        return XG(this, ss, function(ss, ws, Gs, ns) {
          let cs = ws.head,
            Es = Gs ? 1 : -1;
          if (cs == (Gs ? ss.state.doc.length : 0)) return us.k.cursor(cs, ws.assoc);
          let Ks, bs = ws.goalColumn,
            os = ss.contentDOM.getBoundingClientRect(),
            Zs = ss.coordsAtPos(cs, ws.assoc || ((ws.empty ? Gs : ws.head == ws.from) ? 1 : -1)),
            Us = ss.documentTop;
          if (Zs) null == bs && (bs = Zs.left - os.left), Ks = Es < 0 ? Zs.top : Zs.bottom;
          else {
            let ws = ss.viewState.lineBlockAt(cs);
            null == bs && (bs = Math.min(os.right - os.left, ss.defaultCharacterWidth * (cs - ws.from))), Ks = (Es < 0 ? ws.top : ws.bottom) + Us
          }
          let Ps = os.left + bs,
            xs = ss.viewState.heightOracle.textHeight >> 1,
            qs = null !== ns && void 0 !== ns ? ns : xs;
          for (let ks = 0;; ks += xs) {
            let ws = Ks + (qs + ks) * Es,
              ns = dG(ss, {
                x: Ps,
                y: ws
              }, !1, Es);
            if (Gs ? ws > os.bottom : ws < os.top) return us.k.cursor(ns.pos, ns.assoc);
            let cs = ss.coordsAtPos(ns.pos, ns.assoc),
              Zs = cs ? (cs.top + cs.bottom) / 2 : 0;
            if (!cs || (Gs ? Zs > Ks : Zs < Ks)) return us.k.cursor(ns.pos, ns.assoc, void 0, bs)
          }
        }(this, ss, ws, Gs))
      }
      domAtPos(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return this.docView.domAtPos(ss, ws)
      }
      posAtDOM(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.docView.posFromDOM(ss, ws)
      }
      posAtCoords(ss) {
        let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this.readMeasured();
        let Gs = dG(this, ss, ws);
        return Gs && Gs.pos
      }
      posAndSideAtCoords(ss) {
        let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return this.readMeasured(), dG(this, ss, ws)
      }
      coordsAtPos(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.readMeasured();
        let Gs = this.docView.coordsAt(ss, ws);
        if (!Gs || Gs.left == Gs.right) return Gs;
        let us = this.state.doc.lineAt(ss),
          ns = this.bidiSpans(us);
        return As(Gs, ns[mw.find(ns, ss - us.from, -1, ws)].dir == Zw.LTR == ws > 0)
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
        return !this.state.facet(Lw) || ss < this.viewport.from || ss > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(ss))
      }
      get lineWrapping() {
        return this.viewState.heightOracle.lineWrapping
      }
      bidiSpans(ss) {
        if (ss.length > en) return zw(ss.length);
        let ws, Gs = this.textDirectionAt(ss.from);
        for (let ns of this.bidiCache)
          if (ns.from == ss.from && ns.dir == Gs && (ns.fresh || gw(ns.isolates, ws = KG(this, ss)))) return ns.order;
        ws || (ws = KG(this, ss));
        let us = Fw(ss.text, Gs, ws);
        return this.bidiCache.push(new Hn(ss.from, ss.to, Gs, ws, !0, us)), us
      }
      get hasFocus() {
        var ss;
        return (this.dom.ownerDocument.hasFocus() || Ds.safari && (null === (ss = this.inputState) || void 0 === ss ? void 0 : ss.lastContextMenu) > Date.now() - 3e4) && this.root.activeElement == this.contentDOM
      }
      focus() {
        this.observer.ignore((() => {
          nw(this.contentDOM), this.docView.updateSelection()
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
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var Gs, ns, cs, Es;
        return aw.of(new Yw("number" == typeof ss ? us.k.cursor(ss) : ss, null !== (Gs = ws.y) && void 0 !== Gs ? Gs : "nearest", null !== (ns = ws.x) && void 0 !== ns ? ns : "nearest", null !== (cs = ws.yMargin) && void 0 !== cs ? cs : 5, null !== (Es = ws.xMargin) && void 0 !== Es ? Es : 5))
      }
      scrollSnapshot() {
        let {
          scrollTop: ss,
          scrollLeft: ws
        } = this.scrollDOM, Gs = this.viewState.scrollAnchorAt(ss);
        return aw.of(new Yw(us.k.cursor(Gs.from), "start", "start", Gs.top - ss, ws, !0))
      }
      setTabFocusMode(ss) {
        null == ss ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : "boolean" == typeof ss ? this.inputState.tabFocusMode = ss ? 0 : -1 : 0 != this.inputState.tabFocusMode && (this.inputState.tabFocusMode = Date.now() + ss)
      }
      static domEventHandlers(ss) {
        return iw.define((() => ({})), {
          eventHandlers: ss
        })
      }
      static domEventObservers(ss) {
        return iw.define((() => ({})), {
          eventObservers: ss
        })
      }
      static theme(ss, ws) {
        let Gs = ns.c.newName(),
          us = [xn.of(Gs), oG.of(mn(`.${Gs}`, ss))];
        return ws && ws.dark && us.push(qn.of(!0)), us
      }
      static baseTheme(ss) {
        return us.t.lowest(oG.of(mn("." + kn, ss, Cn)))
      }
      static findFromDOM(ss) {
        var ws;
        let Gs = ss.querySelector(".cm-content"),
          us = Gs && xG.get(Gs) || xG.get(ss);
        return (null === (ws = null === us || void 0 === us ? void 0 : us.root) || void 0 === ws ? void 0 : ws.view) || null
      }
    }
    In.styleModule = oG, In.inputHandler = tw, In.clipboardInputFilter = Ww, In.clipboardOutputFilter = Vw, In.scrollHandler = vw, In.focusChangeEffect = Rw, In.perLineTextDirection = Lw, In.exceptionSink = hw, In.updateListener = Sw, In.editable = Xw, In.mouseSelectionStyle = Tw, In.dragMovesSelection = Hw, In.clickAddsSelectionRange = Bw, In.zw = uG, In.blockWrappers = nG, In.outerDecorations = cG, In.atomicRanges = EG, In.bidiIsolatedRanges = JG, In.cursorScrollMargin = us.q.define({
      combine: ss => {
        let ws = 5,
          Gs = 5;
        for (let us of ss) "number" == typeof us ? ws = Gs = us : ({
          x: ws,
          y: Gs
        } = us);
        return {
          x: ws,
          y: Gs
        }
      }
    }), In.scrollMargins = jG, In.darkTheme = qn, In.cspNonce = us.q.define({
      combine: ss => ss.length ? ss[0] : ""
    }), In.contentAttributes = GG, In.editorAttributes = wG, In.lineWrapping = In.contentAttributes.of({
      class: "cm-lineWrapping"
    }), In.announce = us.C.define();
    const en = 4096,
      Bn = {};
    class Hn {
      constructor(ss, ws, Gs, us, ns, cs) {
        this.from = ss, this.to = ws, this.dir = Gs, this.isolates = us, this.fresh = ns, this.order = cs
      }
      static update(ss, ws) {
        if (ws.empty && !ss.some((ss => ss.fresh))) return ss;
        let Gs = [],
          us = ss.length ? ss[ss.length - 1].dir : Zw.LTR;
        for (let ns = Math.max(0, ss.length - 10); ns < ss.length; ns++) {
          let cs = ss[ns];
          cs.dir != us || ws.touchesRange(cs.from, cs.to) || Gs.push(new Hn(ws.mapPos(cs.from, 1), ws.mapPos(cs.to, -1), cs.dir, cs.isolates, !1, cs.order))
        }
        return Gs
      }
    }

    function Tn(ss, ws, Gs) {
      for (let us = ss.state.facet(ws), ns = us.length - 1; ns >= 0; ns--) {
        let ws = us[ns],
          cs = "function" == typeof ws ? ws(ss) : ws;
        cs && ys(cs, Gs)
      }
      return Gs
    }
    const hn = Ds.mac ? "mac" : Ds.windows ? "win" : Ds.linux ? "linux" : "key";

    function Sn(ss, ws, Gs) {
      return ws.altKey && (ss = "Alt-" + ss), ws.ctrlKey && (ss = "Ctrl-" + ss), ws.metaKey && (ss = "Meta-" + ss), !1 !== Gs && ws.shiftKey && (ss = "Shift-" + ss), ss
    }
    const tn = us.t.default(In.domEventHandlers({
        keydown: (ss, ws) => an(Vn(ws.state), ss, ws, "editor")
      })),
      Rn = us.q.define({
        enables: tn
      }),
      Wn = new WeakMap;

    function Vn(ss) {
      let ws = ss.facet(Rn),
        Gs = Wn.get(ws);
      return Gs || Wn.set(ws, Gs = function(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hn,
          Gs = Object.create(null),
          us = Object.create(null),
          ns = (ss, ws) => {
            let Gs = us[ss];
            if (null == Gs) us[ss] = ws;
            else if (Gs != ws) throw new Error("Key binding " + ss + " is used both as a regular binding and as a multi-stroke prefix")
          },
          cs = (ss, us, cs, Es, Ks) => {
            var bs, os;
            let Zs = Gs[ss] || (Gs[ss] = Object.create(null)),
              Us = us.split(/ (?!$)/).map((ss => function(ss, ws) {
                const Gs = ss.split(/-(?!$)/);
                let us, ns, cs, Es, Ks = Gs[Gs.length - 1];
                "Space" == Ks && (Ks = " ");
                for (let bs = 0; bs < Gs.length - 1; ++bs) {
                  const ss = Gs[bs];
                  if (/^(cmd|meta|m)$/i.test(ss)) Es = !0;
                  else if (/^a(lt)?$/i.test(ss)) us = !0;
                  else if (/^(c|ctrl|control)$/i.test(ss)) ns = !0;
                  else if (/^s(hift)?$/i.test(ss)) cs = !0;
                  else {
                    if (!/^mod$/i.test(ss)) throw new Error("Unrecognized modifier name: " + ss);
                    "mac" == ws ? Es = !0 : ns = !0
                  }
                }
                return us && (Ks = "Alt-" + Ks), ns && (Ks = "Ctrl-" + Ks), Es && (Ks = "Meta-" + Ks), cs && (Ks = "Shift-" + Ks), Ks
              }(ss, ws)));
            for (let ws = 1; ws < Us.length; ws++) {
              let Gs = Us.slice(0, ws).join(" ");
              ns(Gs, !0), Zs[Gs] || (Zs[Gs] = {
                preventDefault: !0,
                stopPropagation: !1,
                run: [ws => {
                  let us = pn = {
                    view: ws,
                    prefix: Gs,
                    scope: ss
                  };
                  return setTimeout((() => {
                    pn == us && (pn = null)
                  }), vn), !0
                }]
              })
            }
            let Ps = Us.join(" ");
            ns(Ps, !1);
            let xs = Zs[Ps] || (Zs[Ps] = {
              preventDefault: !1,
              stopPropagation: !1,
              run: (null === (os = null === (bs = Zs._any) || void 0 === bs ? void 0 : bs.run) || void 0 === os ? void 0 : os.slice()) || []
            });
            cs && xs.run.push(cs), Es && (xs.preventDefault = !0), Ks && (xs.stopPropagation = !0)
          };
        for (let Es of ss) {
          let ss = Es.scope ? Es.scope.split(" ") : ["editor"];
          if (Es.any)
            for (let ws of ss) {
              let ss = Gs[ws] || (Gs[ws] = Object.create(null));
              ss._any || (ss._any = {
                preventDefault: !1,
                stopPropagation: !1,
                run: []
              });
              let {
                any: us
              } = Es;
              for (let ws in ss) ss[ws].run.push((ss => us(ss, Yn)))
            }
          let us = Es[ws] || Es.key;
          if (us)
            for (let ws of ss) cs(ws, us, Es.run, Es.preventDefault, Es.stopPropagation), Es.shift && cs(ws, "Shift-" + us, Es.shift, Es.preventDefault, Es.stopPropagation)
        }
        return Gs
      }(ws.reduce(((ss, ws) => ss.concat(ws)), []))), Gs
    }

    function Ln(ss, ws, Gs) {
      return an(Vn(ss.state), ws, ss, Gs)
    }
    let pn = null;
    const vn = 4e3;
    let Yn = null;

    function an(ss, ws, Gs, ns) {
      Yn = ws;
      let os = function(ss) {
          var ws = !(Ks && ss.metaKey && ss.shiftKey && !ss.ctrlKey && !ss.altKey || bs && ss.shiftKey && ss.key && 1 == ss.key.length || "Unidentified" == ss.key) && ss.key || (ss.shiftKey ? Es : cs)[ss.keyCode] || ss.key || "Unidentified";
          return "Esc" == ws && (ws = "Escape"), "Del" == ws && (ws = "Delete"), "Left" == ws && (ws = "ArrowLeft"), "Up" == ws && (ws = "ArrowUp"), "Right" == ws && (ws = "ArrowRight"), "Down" == ws && (ws = "ArrowDown"), ws
        }(ws),
        Zs = (0, us.P)(os, 0),
        Us = (0, us.T)(Zs) == os.length && " " != os,
        Ps = "",
        xs = !1,
        qs = !1,
        ks = !1;
      pn && pn.view == Gs && pn.scope == ns && (Ps = pn.prefix + " ", qu.indexOf(ws.keyCode) < 0 && (qs = !0, pn = null));
      let Qs, Ms, ls = new Set,
        Cs = ss => {
          if (ss) {
            for (let ws of ss.run)
              if (!ls.has(ws) && (ls.add(ws), ws(Gs))) return ss.stopPropagation && (ks = !0), !0;
            ss.preventDefault && (ss.stopPropagation && (ks = !0), qs = !0)
          }
          return !1
        },
        ms = ss[ns];
      return ms && (Cs(ms[Ps + Sn(os, ws, !Us)]) ? xs = !0 : !Us || !(ws.altKey || ws.metaKey || ws.ctrlKey) || Ds.windows && ws.ctrlKey && ws.altKey || Ds.mac && ws.altKey && !ws.ctrlKey && !ws.metaKey || !(Qs = cs[ws.keyCode]) || Qs == os ? Us && ws.shiftKey && Cs(ms[Ps + Sn(os, ws, !0)]) && (xs = !0) : (Cs(ms[Ps + Sn(Qs, ws, !0)]) || ws.shiftKey && (Ms = Es[ws.keyCode]) != os && Ms != Qs && Cs(ms[Ps + Sn(Ms, ws, !1)])) && (xs = !0), !xs && Cs(ms._any) && (xs = !0)), qs && (xs = !0), xs && ks && ws.stopPropagation(), Yn = null, xs
    }
    class fn {
      constructor(ss, ws, Gs, us, ns) {
        this.className = ss, this.left = ws, this.top = Gs, this.width = us, this.height = ns
      }
      draw() {
        let ss = document.createElement("div");
        return ss.className = this.className, this.adjust(ss), ss
      }
      update(ss, ws) {
        return ws.className == this.className && (this.adjust(ss), !0)
      }
      adjust(ss) {
        ss.style.left = this.left + "px", ss.style.top = this.top + "px", null != this.width && (ss.style.width = this.width + "px"), ss.style.height = this.height + "px"
      }
      eq(ss) {
        return this.left == ss.left && this.top == ss.top && this.width == ss.width && this.height == ss.height && this.className == ss.className
      }
      static forRange(ss, ws, Gs) {
        if (Gs.empty) {
          let us = ss.coordsAtPos(Gs.head, Gs.assoc || 1);
          if (!us) return [];
          let ns = Nn(ss);
          return [new fn(ws, us.left - ns.left, us.top - ns.top, null, us.bottom - us.top)]
        }
        return function(ss, ws, Gs) {
          if (Gs.to <= ss.viewport.from || Gs.from >= ss.viewport.to) return [];
          let us = Math.max(Gs.from, ss.viewport.from),
            ns = Math.min(Gs.to, ss.viewport.to),
            cs = ss.textDirection == Zw.LTR,
            Es = ss.contentDOM,
            Ks = Es.getBoundingClientRect(),
            bs = Nn(ss),
            os = Es.querySelector(".cm-line"),
            Zs = os && window.getComputedStyle(os),
            Us = Ks.left + (Zs ? parseInt(Zs.paddingLeft) + Math.min(0, parseInt(Zs.textIndent)) : 0),
            Ps = Ks.right - (Zs ? parseInt(Zs.paddingRight) : 0),
            xs = YG(ss, us, 1),
            qs = YG(ss, ns, -1),
            ks = xs.type == Bs.Text ? xs : null,
            Qs = qs.type == Bs.Text ? qs : null;
          ks && (ss.lineWrapping || xs.widgetLineBreaks) && (ks = Xn(ss, us, 1, ks));
          Qs && (ss.lineWrapping || qs.widgetLineBreaks) && (Qs = Xn(ss, ns, -1, Qs));
          if (ks && Qs && ks.from == Qs.from && ks.to == Qs.to) return ls(Cs(Gs.from, Gs.to, ks));
          {
            let ws = ks ? Cs(Gs.from, null, ks) : ms(xs, !1),
              us = Qs ? Cs(null, Gs.to, Qs) : ms(qs, !0),
              ns = [];
            return (ks || xs).to < (Qs || qs).from - (ks && Qs ? 1 : 0) || xs.widgetLineBreaks > 1 && ws.bottom + ss.defaultLineHeight / 2 < us.top ? ns.push(Ms(Us, ws.bottom, Ps, us.top)) : ws.bottom < us.top && ss.elementAtHeight((ws.bottom + us.top) / 2).type == Bs.Text && (ws.bottom = us.top = (ws.bottom + us.top) / 2), ls(ws).concat(ns).concat(ls(us))
          }

          function Ms(ss, Gs, us, ns) {
            return new fn(ws, ss - bs.left, Gs - bs.top, Math.max(0, us - ss), ns - Gs)
          }

          function ls(ss) {
            let {
              top: ws,
              bottom: Gs,
              horizontal: us
            } = ss, ns = [];
            for (let cs = 0; cs < us.length; cs += 2) ns.push(Ms(us[cs], ws, us[cs + 1], Gs));
            return ns
          }

          function Cs(ws, Gs, us) {
            let ns = 1e9,
              Es = -1e9,
              Ks = [];

            function bs(ws, Gs, bs, os, Zs) {
              let xs = ss.coordsAtPos(ws, ws == us.to ? -2 : 2),
                qs = ss.coordsAtPos(bs, bs == us.from ? 2 : -2);
              xs && qs && (ns = Math.min(xs.top, qs.top, ns), Es = Math.max(xs.bottom, qs.bottom, Es), Zs == Zw.LTR ? Ks.push(cs && Gs ? Us : xs.left, cs && os ? Ps : qs.right) : Ks.push(!cs && os ? Us : qs.left, !cs && Gs ? Ps : xs.right))
            }
            let os = null !== ws && void 0 !== ws ? ws : us.from,
              Zs = null !== Gs && void 0 !== Gs ? Gs : us.to;
            for (let cs of ss.rus)
              if (cs.to > os && cs.from < Zs)
                for (let us = Math.max(cs.from, os), ns = Math.min(cs.to, Zs);;) {
                  let cs = ss.state.doc.lineAt(us);
                  for (let Es of ss.bidiSpans(cs)) {
                    let ss = Es.from + cs.from,
                      Ks = Es.to + cs.from;
                    if (ss >= ns) break;
                    Ks > us && bs(Math.max(ss, us), null == ws && ss <= os, Math.min(Ks, ns), null == Gs && Ks >= Zs, Es.dir)
                  }
                  if (us = cs.to + 1, us >= ns) break
                }
            return 0 == Ks.length && bs(os, null == ws, Zs, null == Gs, ss.textDirection), {
              top: ns,
              bottom: Es,
              horizontal: Ks
            }
          }

          function ms(ss, ws) {
            let Gs = Ks.top + (ws ? ss.top : ss.bottom);
            return {
              top: Gs,
              bottom: Gs,
              horizontal: []
            }
          }
        }(ss, ws, Gs)
      }
    }

    function Nn(ss) {
      let ws = ss.scrollDOM.getBoundingClientRect();
      return {
        left: (ss.textDirection == Zw.LTR ? ws.left : ws.right - ss.scrollDOM.clientWidth * ss.scaleX) - ss.scrollDOM.scrollLeft * ss.scaleX,
        top: ws.top - ss.scrollDOM.scrollTop * ss.scaleY
      }
    }

    function Xn(ss, ws, Gs, us) {
      let ns = ss.coordsAtPos(ws, 2 * Gs);
      if (!ns) return us;
      let cs = ss.dom.getBoundingClientRect(),
        Es = (ns.top + ns.bottom) / 2,
        Ks = ss.posAtCoords({
          x: cs.left + 1,
          y: Es
        }),
        bs = ss.posAtCoords({
          x: cs.right - 1,
          y: Es
        });
      return null == Ks || null == bs ? us : {
        from: Math.max(us.from, Math.min(Ks, bs)),
        to: Math.min(us.to, Math.max(Ks, bs))
      }
    }
    class An {
      constructor(ss, ws) {
        this.view = ss, this.layer = ws, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = {
          read: this.measure.bind(this),
          write: this.draw.bind(this)
        }, this.dom = ss.scrollDOM.appendChild(document.createElement("div")), this.dom.classList.add("cm-layer"), ws.above && this.dom.classList.add("cm-layer-above"), ws.class && this.dom.classList.add(ws.class), this.scale(), this.dom.setAttribute("aria-hidden", "true"), this.setOrder(ss.state), ss.requestMeasure(this.measureReq), ws.mount && ws.mount(this.dom, ss)
      }
      update(ss) {
        ss.startState.facet(dn) != ss.state.facet(dn) && this.setOrder(ss.state), (this.layer.update(ss, this.dom) || ss.geometryChanged) && (this.scale(), ss.view.requestMeasure(this.measureReq))
      }
      docViewUpdate(ss) {
        !1 !== this.layer.updateOnDocViewUpdate && ss.requestMeasure(this.measureReq)
      }
      setOrder(ss) {
        let ws = 0,
          Gs = ss.facet(dn);
        for (; ws < Gs.length && Gs[ws] != this.layer;) ws++;
        this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - ws)
      }
      measure() {
        return this.layer.markers(this.view)
      }
      scale() {
        let {
          scaleX: ss,
          scaleY: ws
        } = this.view;
        ss == this.scaleX && ws == this.scaleY || (this.scaleX = ss, this.scaleY = ws, this.dom.style.transform = `scale(${1/ss}, ${1/ws})`)
      }
      draw(ss) {
        if (ss.length != this.drawn.length || ss.some(((ss, ws) => {
            return Gs = ss, us = this.drawn[ws], !(Gs.constructor == us.constructor && Gs.eq(us));
            var Gs, us
          }))) {
          let ws = this.dom.firstChild,
            Gs = 0;
          for (let us of ss) us.update && ws && us.constructor && this.drawn[Gs].constructor && us.update(ws, this.drawn[Gs]) ? (ws = ws.nextSibling, Gs++) : this.dom.insertBefore(us.draw(), ws);
          for (; ws;) {
            let ss = ws.nextSibling;
            ws.remove(), ws = ss
          }
          this.drawn = ss, Ds.webkit && (this.dom.style.display = this.dom.firstChild ? "" : "none")
        }
      }
      destroy() {
        this.layer.destroy && this.layer.destroy(this.dom, this.view), this.dom.remove()
      }
    }
    const dn = us.q.define();

    function sc(ss) {
      return [iw.define((ws => new An(ws, ss))), dn.of(ss)]
    }
    const wc = us.q.define({
      combine: ss => (0, us.W)(ss, {
        cursorBlinkRate: 1200,
        drawRangeCursor: !0,
        iosSelectionHandles: !0
      }, {
        cursorBlinkRate: (ss, ws) => Math.min(ss, ws),
        drawRangeCursor: (ss, ws) => ss || ws
      })
    });

    function Gc() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [wc.of(ss), nc, Ec, Jc, pw.of(!0)]
    }

    function uc(ss) {
      return ss.startState.facet(wc) != ss.state.facet(wc)
    }
    const nc = sc({
      above: !0,
      markers(ss) {
        let {
          state: ws
        } = ss, Gs = ws.facet(wc), ns = [];
        for (let cs of ws.selection.Sq) {
          let Es = cs == ws.selection.main;
          if (cs.empty || Gs.drawRangeCursor && !(Es && Ds.ios && Gs.iosSelectionHandles)) {
            let ws = Es ? "cm-cursor cm-cursor-primary" : "cm-cursor cm-cursor-secondary",
              Gs = cs.empty ? cs : us.k.cursor(cs.head, cs.assoc);
            for (let us of fn.forRange(ss, ws, Gs)) ns.push(us)
          }
        }
        return ns
      },
      update(ss, ws) {
        ss.transactions.some((ss => ss.selection)) && (ws.style.animationName = "cm-blink" == ws.style.animationName ? "cm-blink2" : "cm-blink");
        let Gs = uc(ss);
        return Gs && cc(ss.state, ws), ss.docChanged || ss.selectionSet || Gs
      },
      mount(ss, ws) {
        cc(ws.state, ss)
      },
      class: "cm-cursorLayer"
    });

    function cc(ss, ws) {
      ws.style.animationDuration = ss.facet(wc).cursorBlinkRate + "ms"
    }
    const Ec = sc({
        above: !1,
        markers(ss) {
          let ws = [],
            {
              main: Gs,
              Sq: ns
            } = ss.state.selection;
          for (let us of ns)
            if (!us.empty)
              for (let Gs of fn.forRange(ss, "cm-selectionBackground", us)) ws.push(Gs);
          if (Ds.ios && !Gs.empty && ss.state.facet(wc).iosSelectionHandles) {
            for (let ns of fn.forRange(ss, "cm-selectionHandle cm-selectionHandle-start", us.k.cursor(Gs.from, 1))) ws.push(ns);
            for (let ns of fn.forRange(ss, "cm-selectionHandle cm-selectionHandle-end", us.k.cursor(Gs.to, 1))) ws.push(ns)
          }
          return ws
        },
        update: (ss, ws) => ss.docChanged || ss.selectionSet || ss.viewportChanged || uc(ss),
        class: "cm-selectionLayer"
      }),
      Jc = us.t.highest(In.theme({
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
      Kc = us.C.define({
        map: (ss, ws) => null == ss ? null : ws.mapPos(ss)
      }),
      jc = us.G.define({
        create: () => null,
        update: (ss, ws) => (null != ss && (ss = ws.changes.mapPos(ss)), ws.effects.reduce(((ss, ws) => ws.is(Kc) ? ws.value : ss), ss))
      }),
      bc = iw.fromClass(class {
        constructor(ss) {
          this.view = ss, this.cursor = null, this.measureReq = {
            read: this.readPos.bind(this),
            write: this.drawCursor.bind(this)
          }
        }
        update(ss) {
          var ws;
          let Gs = ss.state.field(jc);
          null == Gs ? null != this.cursor && (null === (ws = this.cursor) || void 0 === ws || ws.remove(), this.cursor = null) : (this.cursor || (this.cursor = this.view.scrollDOM.appendChild(document.createElement("div")), this.cursor.className = "cm-dropCursor"), (ss.startState.field(jc) != Gs || ss.docChanged || ss.geometryChanged) && this.view.requestMeasure(this.measureReq))
        }
        readPos() {
          let {
            view: ss
          } = this, ws = ss.state.field(jc), Gs = null != ws && ss.coordsAtPos(ws);
          if (!Gs) return null;
          let us = ss.scrollDOM.getBoundingClientRect();
          return {
            left: Gs.left - us.left + ss.scrollDOM.scrollLeft * ss.scaleX,
            top: Gs.top - us.top + ss.scrollDOM.scrollTop * ss.scaleY,
            height: Gs.bottom - Gs.top
          }
        }
        drawCursor(ss) {
          if (this.cursor) {
            let {
              scaleX: ws,
              scaleY: Gs
            } = this.view;
            ss ? (this.cursor.style.left = ss.left / ws + "px", this.cursor.style.top = ss.top / Gs + "px", this.cursor.style.height = ss.height / Gs + "px") : this.cursor.style.left = "-100000px"
          }
        }
        destroy() {
          this.cursor && this.cursor.remove()
        }
        setDropPos(ss) {
          this.view.state.field(jc) != ss && this.view.dispatch({
            effects: Kc.of(ss)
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

    function oc() {
      return [jc, bc]
    }

    function Zc(ss, ws, Gs, us, ns) {
      ws.lastIndex = 0;
      for (let cs, Es = ss.iterRange(Gs, us), Ks = Gs; !Es.next().done; Ks += Es.value.length)
        if (!Es.lineBreak)
          for (; cs = ws.exec(Es.value);) ns(Ks + cs.index, cs)
    }
    class Uc {
      constructor(ss) {
        const {
          regexp: ws,
          decoration: Gs,
          decorate: us,
          boundary: ns,
          maxLength: cs = 1e3
        } = ss;
        if (!ws.global) throw new RangeError("The regular expression given to MatchDecorator should have its 'g' flag set");
        if (this.regexp = ws, us) this.addMatch = (ss, ws, Gs, ns) => us(ns, Gs, Gs + ss[0].length, ss, ws);
        else if ("function" == typeof Gs) this.addMatch = (ss, ws, us, ns) => {
          let cs = Gs(ss, ws, us);
          cs && ns(us, us + ss[0].length, cs)
        };
        else {
          if (!Gs) throw new RangeError("Either 'decorate' or 'decoration' should be provided to MatchDecorator");
          this.addMatch = (ss, ws, us, ns) => ns(us, us + ss[0].length, Gs)
        }
        this.boundary = ns, this.maxLength = cs
      }
      createDeco(ss) {
        let ws = new us.v,
          Gs = ws.add.bind(ws);
        for (let {
            from: us,
            to: ns
          }
          of
          function(ss, ws) {
            let Gs = ss.rus;
            if (1 == Gs.length && Gs[0].from == ss.viewport.from && Gs[0].to == ss.viewport.to) return Gs;
            let us = [];
            for (let {
                from: ns,
                to: cs
              }
              of Gs) ns = Math.max(ss.state.doc.lineAt(ns).from, ns - ws), cs = Math.min(ss.state.doc.lineAt(cs).to, cs + ws), us.length && us[us.length - 1].to >= ns ? us[us.length - 1].to = cs : us.push({
              from: ns,
              to: cs
            });
            return us
          }(ss, this.maxLength)) Zc(ss.state.doc, this.regexp, us, ns, ((ws, us) => this.addMatch(us, ss, ws, Gs)));
        return ws.finish()
      }
      updateDeco(ss, ws) {
        let Gs = 1e9,
          us = -1;
        return ss.docChanged && ss.changes.iterChanges(((ws, ns, cs, Es) => {
          Es >= ss.view.viewport.from && cs <= ss.view.viewport.to && (Gs = Math.min(cs, Gs), us = Math.max(Es, us))
        })), ss.viewportMoved || us - Gs > 1e3 ? this.createDeco(ss.view) : us > -1 ? this.updateRange(ss.view, ws.map(ss.changes), Gs, us) : ws
      }
      updateRange(ss, ws, Gs, us) {
        for (let ns of ss.rus) {
          let cs = Math.max(ns.from, Gs),
            Es = Math.min(ns.to, us);
          if (Es >= cs) {
            let Gs = ss.state.doc.lineAt(cs),
              us = Gs.to < Es ? ss.state.doc.lineAt(Es) : Gs,
              Ks = Math.max(ns.from, Gs.from),
              bs = Math.min(ns.to, us.to);
            if (this.boundary) {
              for (; cs > Gs.from; cs--)
                if (this.boundary.test(Gs.text[cs - 1 - Gs.from])) {
                  Ks = cs;
                  break
                } for (; Es < us.to; Es++)
                if (this.boundary.test(us.text[Es - us.from])) {
                  bs = Es;
                  break
                }
            }
            let os, Zs = [],
              Us = (ss, ws, Gs) => Zs.push(Gs.range(ss, ws));
            if (Gs == us)
              for (this.regexp.lastIndex = Ks - Gs.from;
                (os = this.regexp.exec(Gs.text)) && os.index < bs - Gs.from;) this.addMatch(os, ss, os.index + Gs.from, Us);
            else Zc(ss.state.doc, this.regexp, Ks, bs, ((ws, Gs) => this.addMatch(Gs, ss, ws, Us)));
            ws = ws.update({
              filterFrom: Ks,
              filterTo: bs,
              filter: (ss, ws) => ss < Ks || ws > bs,
              add: Zs
            })
          }
        }
        return ws
      }
    }
    const Pc = null != /x/.unicode ? "gu" : "g",
      xc = new RegExp("[\0-\b\n-\x1f\x7f-\x9f\xad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]", Pc),
      qc = {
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
    let kc = null;
    const Qc = us.q.define({
      combine(ss) {
        let ws = (0, us.W)(ss, {
          render: null,
          specialChars: xc,
          addSpecialChars: null
        });
        return (ws.replaceTabs = ! function() {
          var ss;
          if (null == kc && "undefined" != typeof document && document.body) {
            let ws = document.body.style;
            kc = null != (null !== (ss = ws.tabSize) && void 0 !== ss ? ss : ws.MozTabSize)
          }
          return kc || !1
        }()) && (ws.specialChars = new RegExp("\t|" + ws.specialChars.source, Pc)), ws.addSpecialChars && (ws.specialChars = new RegExp(ws.specialChars.source + "|" + ws.addSpecialChars.source, Pc)), ws
      }
    });

    function Mc() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Qc.of(ss), lc || (lc = iw.fromClass(class {
        constructor(ss) {
          this.view = ss, this.zw = Hs.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(ss.state.facet(Qc)), this.zw = this.decorator.createDeco(ss)
        }
        makeDecorator(ss) {
          return new Uc({
            regexp: ss.specialChars,
            decoration: (ws, Gs, ns) => {
              let {
                doc: cs
              } = Gs.state, Es = (0, us.P)(ws[0], 0);
              if (9 == Es) {
                let ss = cs.lineAt(ns),
                  ws = Gs.state.tabSize,
                  Es = (0, us.Z)(ss.text, ws, ns - ss.from);
                return Hs.replace({
                  widget: new mc((ws - Es % ws) * this.view.defaultCharacterWidth / this.view.scaleX)
                })
              }
              return this.decorationCache[Es] || (this.decorationCache[Es] = Hs.replace({
                widget: new Cc(ss, Es)
              }))
            },
            boundary: ss.replaceTabs ? void 0 : /[^]/
          })
        }
        update(ss) {
          let ws = ss.state.facet(Qc);
          ss.startState.facet(Qc) != ws ? (this.decorator = this.makeDecorator(ws), this.zw = this.decorator.createDeco(ss.view)) : this.zw = this.decorator.updateDeco(ss, this.zw)
        }
      }, {
        zw: ss => ss.zw
      }))]
    }
    let lc = null;
    class Cc extends es {
      constructor(ss, ws) {
        super(), this.options = ss, this.code = ws
      }
      eq(ss) {
        return ss.code == this.code
      }
      toDOM(ss) {
        let ws = function(ss) {
            return ss >= 32 ? "\u2022" : 10 == ss ? "\u2424" : String.fromCharCode(9216 + ss)
          }(this.code),
          Gs = ss.state.phrase("Control character") + " " + (qc[this.code] || "0x" + this.code.toString(16)),
          us = this.options.render && this.options.render(this.code, Gs, ws);
        if (us) return us;
        let ns = document.createElement("span");
        return ns.textContent = ws, ns.title = Gs, ns.setAttribute("aria-label", Gs), ns.className = "cm-specialChar", ns
      }
      ignoreEvent() {
        return !1
      }
    }
    class mc extends es {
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

    function gc() {
      return Dc
    }
    const rc = Hs.line({
        class: "cm-activeLine"
      }),
      Dc = iw.fromClass(class {
        constructor(ss) {
          this.zw = this.getDeco(ss)
        }
        update(ss) {
          (ss.docChanged || ss.selectionSet) && (this.zw = this.getDeco(ss.view))
        }
        getDeco(ss) {
          let ws = -1,
            Gs = [];
          for (let us of ss.state.selection.Sq) {
            let ns = ss.lineBlockAt(us.head);
            ns.from > ws && (Gs.push(rc.range(ns.from)), ws = ns.from)
          }
          return Hs.set(Gs)
        }
      }, {
        zw: ss => ss.zw
      });
    class yc extends es {
      constructor(ss) {
        super(), this.content = ss
      }
      toDOM(ss) {
        let ws = document.createElement("span");
        return ws.className = "cm-placeholder", ws.style.pointerEvents = "none", ws.appendChild("string" == typeof this.content ? document.createTextNode(this.content) : "function" == typeof this.content ? this.content(ss) : this.content.cloneNode(!0)), ws.setAttribute("aria-hidden", "true"), ws
      }
      coordsAt(ss) {
        let ws = ss.firstChild ? vs(ss.firstChild) : [];
        if (!ws.length) return null;
        let Gs = window.getComputedStyle(ss.parentNode),
          us = As(ws[0], "rtl" != Gs.direction),
          ns = parseInt(Gs.lineHeight);
        return us.bottom - us.top > 1.5 * ns ? {
          left: us.left,
          right: us.right,
          top: us.top,
          bottom: us.top + ns
        } : us
      }
      ignoreEvent() {
        return !1
      }
    }

    function Fc(ss) {
      let ws = iw.fromClass(class {
        constructor(ws) {
          this.view = ws, this.placeholder = ss ? Hs.set([Hs.widget({
            widget: new yc(ss),
            side: 1
          }).range(0)]) : Hs.none
        }
        get zw() {
          return this.view.state.doc.length ? Hs.none : this.placeholder
        }
      }, {
        zw: ss => ss.zw
      });
      return "string" == typeof ss ? [ws, In.contentAttributes.of({
        "aria-placeholder": ss
      })] : ws
    }
    const zc = 2e3;

    function Oc(ss, ws) {
      let Gs = ss.posAtCoords({
          x: ws.clientX,
          y: ws.clientY
        }, !1),
        ns = ss.state.doc.lineAt(Gs),
        cs = Gs - ns.from,
        Es = cs > zc ? -1 : cs == ns.length ? function(ss, ws) {
          let Gs = ss.coordsAtPos(ss.viewport.from);
          return Gs ? Math.round(Math.abs((Gs.left - ws) / ss.defaultCharacterWidth)) : -1
        }(ss, ws.clientX) : (0, us.Z)(ns.text, ss.state.tabSize, Gs - ns.from);
      return {
        line: ns.number,
        col: Es,
        off: cs
      }
    }

    function Ic(ss, ws) {
      let Gs = Oc(ss, ws),
        ns = ss.state.selection;
      return Gs ? {
        update(ss) {
          if (ss.docChanged) {
            let ws = ss.changes.mapPos(ss.startState.doc.line(Gs.line).from),
              us = ss.state.doc.lineAt(ws);
            Gs = {
              line: us.number,
              col: Gs.col,
              off: Math.min(Gs.off, us.length)
            }, ns = ns.map(ss.changes)
          }
        },
        get(ws, cs, Es) {
          let Ks = Oc(ss, ws);
          if (!Ks) return ns;
          let bs = function(ss, ws, Gs) {
            let ns = Math.min(ws.line, Gs.line),
              cs = Math.max(ws.line, Gs.line),
              Es = [];
            if (ws.off > zc || Gs.off > zc || ws.col < 0 || Gs.col < 0) {
              let Ks = Math.min(ws.off, Gs.off),
                bs = Math.max(ws.off, Gs.off);
              for (let ws = ns; ws <= cs; ws++) {
                let Gs = ss.doc.line(ws);
                Gs.length <= bs && Es.push(us.k.range(Gs.from + Ks, Gs.to + bs))
              }
            } else {
              let Ks = Math.min(ws.col, Gs.col),
                bs = Math.max(ws.col, Gs.col);
              for (let ws = ns; ws <= cs; ws++) {
                let Gs = ss.doc.line(ws),
                  ns = (0, us.bb)(Gs.text, Ks, ss.tabSize, !0);
                if (ns < 0) Es.push(us.k.cursor(Gs.to));
                else {
                  let ws = (0, us.bb)(Gs.text, bs, ss.tabSize);
                  Es.push(us.k.range(Gs.from + ns, Gs.from + ws))
                }
              }
            }
            return Es
          }(ss.state, Gs, Ks);
          return bs.length ? Es ? us.k.create(bs.concat(ns.Sq)) : us.k.create(bs) : ns
        }
      } : null
    }

    function ec(ss) {
      let ws = (null === ss || void 0 === ss ? void 0 : ss.eventFilter) || (ss => ss.altKey && 0 == ss.button);
      return In.mouseSelectionStyle.of(((ss, Gs) => ws(Gs) ? Ic(ss, Gs) : null))
    }
    const Bc = {
        Alt: [18, ss => !!ss.altKey],
        Control: [17, ss => !!ss.ctrlKey],
        Shift: [16, ss => !!ss.shiftKey],
        Meta: [91, ss => !!ss.metaKey]
      },
      Hc = {
        style: "cursor: crosshair"
      };

    function Tc() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        [ws, Gs] = Bc[ss.key || "Alt"],
        us = iw.fromClass(class {
          constructor(ss) {
            this.view = ss, this.isDown = !1
          }
          set(ss) {
            this.isDown != ss && (this.isDown = ss, this.view.update([]))
          }
        }, {
          eventObservers: {
            keydown(ss) {
              this.set(ss.keyCode == ws || Gs(ss))
            },
            keyup(ss) {
              ss.keyCode != ws && Gs(ss) || this.set(!1)
            },
            mousemove(ss) {
              this.set(Gs(ss))
            }
          }
        });
      return [us, In.contentAttributes.of((ss => {
        var ws;
        return (null === (ws = ss.plugin(us)) || void 0 === ws ? void 0 : ws.isDown) ? Hc : null
      }))]
    }
    const hc = "-10000px";
    class Sc {
      constructor(ss, ws, Gs, us) {
        this.facet = ws, this.createTooltipView = Gs, this.removeTooltipView = us, this.input = ss.state.facet(ws), this.tooltips = this.input.filter((ss => ss));
        let ns = null;
        this.tooltipViews = this.tooltips.map((ss => ns = Gs(ss, ns)))
      }
      update(ss, ws) {
        var Gs;
        let us = ss.state.facet(this.facet),
          ns = us.filter((ss => ss));
        if (us === this.input) {
          for (let ws of this.tooltipViews) ws.update && ws.update(ss);
          return !1
        }
        let cs = [],
          Es = ws ? [] : null;
        for (let Ks = 0; Ks < ns.length; Ks++) {
          let Gs = ns[Ks],
            us = -1;
          if (Gs) {
            for (let ss = 0; ss < this.tooltips.length; ss++) {
              let ws = this.tooltips[ss];
              ws && ws.create == Gs.create && (us = ss)
            }
            if (us < 0) cs[Ks] = this.createTooltipView(Gs, Ks ? cs[Ks - 1] : null), Es && (Es[Ks] = !!Gs.above);
            else {
              let Gs = cs[Ks] = this.tooltipViews[us];
              Es && (Es[Ks] = ws[us]), Gs.update && Gs.update(ss)
            }
          }
        }
        for (let Ks of this.tooltipViews) cs.indexOf(Ks) < 0 && (this.removeTooltipView(Ks), null === (Gs = Ks.destroy) || void 0 === Gs || Gs.call(Ks));
        return ws && (Es.forEach(((ss, Gs) => ws[Gs] = ss)), ws.length = Es.length), this.input = us, this.tooltips = ns, this.tooltipViews = cs, !0
      }
    }

    function tc(ss) {
      let ws = ss.dom.ownerDocument.documentElement;
      return {
        top: 0,
        left: 0,
        bottom: ws.clientHeight,
        right: ws.clientWidth
      }
    }
    const Rc = us.q.define({
        combine: ss => {
          var ws, Gs, us;
          return {
            position: Ds.ios ? "absolute" : (null === (ws = ss.find((ss => ss.position))) || void 0 === ws ? void 0 : ws.position) || "fixed",
            parent: (null === (Gs = ss.find((ss => ss.parent))) || void 0 === Gs ? void 0 : Gs.parent) || null,
            tooltipSpace: (null === (us = ss.find((ss => ss.tooltipSpace))) || void 0 === us ? void 0 : us.tooltipSpace) || tc
          }
        }
      }),
      Wc = new WeakMap,
      Vc = iw.fromClass(class {
        constructor(ss) {
          this.view = ss, this.above = [], this.inView = !0, this.madeAbsolute = !1, this.lastTransaction = 0, this.measureTimeout = -1;
          let ws = ss.state.facet(Rc);
          this.position = ws.position, this.parent = ws.parent, this.classes = ss.themeClasses, this.createContainer(), this.measureReq = {
            read: this.readMeasure.bind(this),
            write: this.writeMeasure.bind(this),
            key: this
          }, this.resizeObserver = "function" == typeof ResizeObserver ? new ResizeObserver((() => this.measureSoon())) : null, this.manager = new Sc(ss, Yc, ((ss, ws) => this.createTooltip(ss, ws)), (ss => {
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
          let ws = this.manager.update(ss, this.above);
          ws && this.observeIntersection();
          let Gs = ws || ss.geometryChanged,
            us = ss.state.facet(Rc);
          if (us.position != this.position && !this.madeAbsolute) {
            this.position = us.position;
            for (let ss of this.manager.tooltipViews) ss.dom.style.position = this.position;
            Gs = !0
          }
          if (us.parent != this.parent) {
            this.parent && this.container.remove(), this.parent = us.parent, this.createContainer();
            for (let ss of this.manager.tooltipViews) this.container.appendChild(ss.dom);
            Gs = !0
          } else this.parent && this.view.themeClasses != this.classes && (this.classes = this.container.className = this.view.themeClasses);
          Gs && this.maybeMeasure()
        }
        createTooltip(ss, ws) {
          let Gs = ss.create(this.view),
            us = ws ? ws.dom : null;
          if (Gs.dom.classList.add("cm-tooltip"), ss.arrow && !Gs.dom.querySelector(".cm-tooltip > .cm-tooltip-arrow")) {
            let ss = document.createElement("div");
            ss.className = "cm-tooltip-arrow", Gs.dom.appendChild(ss)
          }
          return Gs.dom.style.position = this.position, Gs.dom.style.top = hc, Gs.dom.style.left = "0px", this.container.insertBefore(Gs.dom, us), Gs.mount && Gs.mount(this.view), this.resizeObserver && this.resizeObserver.observe(Gs.dom), Gs
        }
        destroy() {
          var ss, ws, Gs;
          this.view.win.removeEventListener("resize", this.measureSoon);
          for (let us of this.manager.tooltipViews) us.dom.remove(), null === (ss = us.destroy) || void 0 === ss || ss.call(us);
          this.parent && this.container.remove(), null === (ws = this.resizeObserver) || void 0 === ws || ws.disconnect(), null === (Gs = this.intersectionObserver) || void 0 === Gs || Gs.disconnect(), clearTimeout(this.measureTimeout)
        }
        readMeasure() {
          let ss = 1,
            ws = 1,
            Gs = !1;
          if ("fixed" == this.position && this.manager.tooltipViews.length) {
            let {
              dom: ss
            } = this.manager.tooltipViews[0];
            if (Ds.safari) {
              let ws = ss.getBoundingClientRect();
              Gs = Math.abs(ws.top + 1e4) > 1 || Math.abs(ws.left) > 1
            } else Gs = !!ss.offsetParent && ss.offsetParent != this.container.ownerDocument.body
          }
          if (Gs || "absolute" == this.position)
            if (this.parent) {
              let Gs = this.parent.getBoundingClientRect();
              Gs.width && Gs.height && (ss = Gs.width / this.parent.offsetWidth, ws = Gs.height / this.parent.offsetHeight)
            } else({
              scaleX: ss,
              scaleY: ws
            } = this.view.viewState);
          let us = this.view.scrollDOM.getBoundingClientRect(),
            ns = bG(this.view);
          return {
            visible: {
              left: us.left + ns.left,
              top: us.top + ns.top,
              right: us.right - ns.right,
              bottom: us.bottom - ns.bottom
            },
            parent: this.parent ? this.container.getBoundingClientRect() : this.view.dom.getBoundingClientRect(),
            pos: this.manager.tooltips.map(((ss, ws) => {
              let Gs = this.manager.tooltipViews[ws];
              return Gs.getCoords ? Gs.getCoords(ss.pos) : this.view.coordsAtPos(ss.pos)
            })),
            size: this.manager.tooltipViews.map((ss => {
              let {
                dom: ws
              } = ss;
              return ws.getBoundingClientRect()
            })),
            space: this.view.state.facet(Rc).tooltipSpace(this.view),
            scaleX: ss,
            scaleY: ws,
            makeAbsolute: Gs
          }
        }
        writeMeasure(ss) {
          var ws;
          if (ss.makeAbsolute) {
            this.madeAbsolute = !0, this.position = "absolute";
            for (let ss of this.manager.tooltipViews) ss.dom.style.position = "absolute"
          }
          let {
            visible: Gs,
            space: us,
            scaleX: ns,
            scaleY: cs
          } = ss, Es = [];
          for (let Ks = 0; Ks < this.manager.tooltips.length; Ks++) {
            let bs = this.manager.tooltips[Ks],
              os = this.manager.tooltipViews[Ks],
              {
                dom: Zs
              } = os,
              Us = ss.pos[Ks],
              Ps = ss.size[Ks];
            if (!Us || !1 !== bs.clip && (Us.bottom <= Math.max(Gs.top, us.top) || Us.top >= Math.min(Gs.bottom, us.bottom) || Us.right < Math.max(Gs.left, us.left) - .1 || Us.left > Math.min(Gs.right, us.right) + .1)) {
              Zs.style.top = hc;
              continue
            }
            let xs = bs.arrow ? os.dom.querySelector(".cm-tooltip-arrow") : null,
              qs = xs ? 7 : 0,
              ks = Ps.right - Ps.left,
              Qs = null !== (ws = Wc.get(os)) && void 0 !== ws ? ws : Ps.bottom - Ps.top,
              Ms = os.offset || vc,
              ls = this.view.textDirection == Zw.LTR,
              Cs = Ps.width > us.right - us.left ? ls ? us.left : us.right - Ps.width : ls ? Math.max(us.left, Math.min(Us.left - (xs ? 14 : 0) + Ms.x, us.right - ks)) : Math.min(Math.max(us.left, Us.left - ks + (xs ? 14 : 0) - Ms.x), us.right - ks),
              ms = this.above[Ks];
            !bs.strictSide && (ms ? Us.top - Qs - qs - Ms.y < us.top : Us.bottom + Qs + qs + Ms.y > us.bottom) && ms == us.bottom - Us.bottom > Us.top - us.top && (ms = this.above[Ks] = !ms);
            let gs = (ms ? Us.top - us.top : us.bottom - Us.bottom) - qs;
            if (gs < Qs && !1 !== os.resize) {
              if (gs < this.view.defaultLineHeight) {
                Zs.style.top = hc;
                continue
              }
              Wc.set(os, Qs), Zs.style.height = (Qs = gs) / cs + "px"
            } else Zs.style.height && (Zs.style.height = "");
            let rs = ms ? Us.top - Qs - qs - Ms.y : Us.bottom + qs + Ms.y,
              Ds = Cs + ks;
            if (!0 !== os.overlap)
              for (let ss of Es) ss.left < Ds && ss.right > Cs && ss.top < rs + Qs && ss.bottom > rs && (rs = ms ? ss.top - Qs - 2 - qs : ss.bottom + qs + 2);
            if ("absolute" == this.position ? (Zs.style.top = (rs - ss.parent.top) / cs + "px", Lc(Zs, (Cs - ss.parent.left) / ns)) : (Zs.style.top = rs / cs + "px", Lc(Zs, Cs / ns)), xs) {
              let ss = Us.left + (ls ? Ms.x : -Ms.x) - (Cs + 14 - 7);
              xs.style.left = ss / ns + "px"
            }!0 !== os.overlap && Es.push({
              left: Cs,
              top: rs,
              right: Ds,
              bottom: rs + Qs
            }), Zs.classList.toggle("cm-tooltip-above", ms), Zs.classList.toggle("cm-tooltip-below", !ms), os.positioned && os.positioned(ss.space)
          }
        }
        maybeMeasure() {
          if (this.manager.tooltips.length && (this.view.inView && this.view.requestMeasure(this.measureReq), this.inView != this.view.inView && (this.inView = this.view.inView, !this.inView)))
            for (let ss of this.manager.tooltipViews) ss.dom.style.top = hc
        }
      }, {
        eventObservers: {
          scroll() {
            this.maybeMeasure()
          }
        }
      });

    function Lc(ss, ws) {
      let Gs = parseInt(ss.style.left, 10);
      (isNaN(Gs) || Math.abs(ws - Gs) > 1) && (ss.style.left = ws + "px")
    }
    const pc = In.baseTheme({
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
      vc = {
        x: 0,
        y: 0
      },
      Yc = us.q.define({
        enables: [Vc, pc]
      }),
      ac = us.q.define({
        combine: ss => ss.reduce(((ss, ws) => ss.concat(ws)), [])
      });
    class fc {
      static create(ss) {
        return new fc(ss)
      }
      constructor(ss) {
        this.view = ss, this.mounted = !1, this.dom = document.createElement("div"), this.dom.classList.add("cm-tooltip-hover"), this.manager = new Sc(ss, ac, ((ss, ws) => this.createHostedView(ss, ws)), (ss => ss.dom.remove()))
      }
      createHostedView(ss, ws) {
        let Gs = ss.create(this.view);
        return Gs.dom.classList.add("cm-tooltip-section"), this.dom.insertBefore(Gs.dom, ws ? ws.dom.nextSibling : this.dom.firstChild), this.mounted && Gs.mount && Gs.mount(this.view), Gs
      }
      mount(ss) {
        for (let ws of this.manager.tooltipViews) ws.mount && ws.mount(ss);
        this.mounted = !0
      }
      positioned(ss) {
        for (let ws of this.manager.tooltipViews) ws.positioned && ws.positioned(ss)
      }
      update(ss) {
        this.manager.update(ss)
      }
      destroy() {
        var ss;
        for (let ws of this.manager.tooltipViews) null === (ss = ws.destroy) || void 0 === ss || ss.call(ws)
      }
      passProp(ss) {
        let ws;
        for (let Gs of this.manager.tooltipViews) {
          let us = Gs[ss];
          if (void 0 !== us)
            if (void 0 === ws) ws = us;
            else if (ws !== us) return
        }
        return ws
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
    const Nc = Yc.compute([ac], (ss => {
      let ws = ss.facet(ac);
      return 0 === ws.length ? null : {
        pos: Math.min(...ws.map((ss => ss.pos))),
        end: Math.max(...ws.map((ss => {
          var ws;
          return null !== (ws = ss.end) && void 0 !== ws ? ws : ss.pos
        }))),
        create: fc.create,
        above: ws[0].above,
        arrow: ws.some((ss => ss.arrow))
      }
    }));
    class Xc {
      constructor(ss, ws, Gs, us, ns) {
        this.view = ss, this.source = ws, this.field = Gs, this.setHover = us, this.hoverTime = ns, this.hoverTimeout = -1, this.restartTimeout = -1, this.pending = null, this.lastMove = {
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
          lastMove: ws
        } = this, Gs = ss.docView.tile.nearest(ws.target);
        if (!Gs) return;
        let us, ns = 1;
        if (Gs.isWidget()) us = Gs.posAtStart;
        else {
          if (us = ss.posAtCoords(ws), null == us) return;
          let Gs = ss.coordsAtPos(us);
          if (!Gs || ws.y < Gs.top || ws.y > Gs.bottom || ws.x < Gs.left - ss.defaultCharacterWidth || ws.x > Gs.right + ss.defaultCharacterWidth) return;
          let cs = ss.bidiSpans(ss.state.doc.lineAt(us)).find((ss => ss.from <= us && ss.to >= us)),
            Es = cs && cs.dir == Zw.RTL ? -1 : 1;
          ns = ws.x < Gs.left ? -Es : Es
        }
        let cs = this.source(ss, us, ns);
        if (null === cs || void 0 === cs ? void 0 : cs.then) {
          let ws = this.pending = {
            pos: us
          };
          cs.then((Gs => {
            this.pending == ws && (this.pending = null, !Gs || Array.isArray(Gs) && !Gs.length || ss.dispatch({
              effects: this.setHover.of(Array.isArray(Gs) ? Gs : [Gs])
            }))
          }), (ws => Nw(ss.state, ws, "hover tooltip")))
        } else !cs || Array.isArray(cs) && !cs.length || ss.dispatch({
          effects: this.setHover.of(Array.isArray(cs) ? cs : [cs])
        })
      }
      get tooltip() {
        let ss = this.view.plugin(Vc),
          ws = ss ? ss.manager.tooltips.findIndex((ss => ss.create == fc.create)) : -1;
        return ws > -1 ? ss.manager.tooltipViews[ws] : null
      }
      mousemove(ss) {
        var ws, Gs;
        this.lastMove = {
          x: ss.clientX,
          y: ss.clientY,
          target: ss.target,
          time: Date.now()
        }, this.hoverTimeout < 0 && (this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime));
        let {
          active: us,
          tooltip: ns
        } = this;
        if (us.length && ns && ! function(ss, ws) {
            let Gs, {
              left: us,
              right: ns,
              top: cs,
              bottom: Es
            } = ss.getBoundingClientRect();
            if (Gs = ss.querySelector(".cm-tooltip-arrow")) {
              let ss = Gs.getBoundingClientRect();
              cs = Math.min(ss.top, cs), Es = Math.max(ss.bottom, Es)
            }
            return ws.clientX >= us - Ac && ws.clientX <= ns + Ac && ws.clientY >= cs - Ac && ws.clientY <= Es + Ac
          }(ns.dom, ss) || this.pending) {
          let {
            pos: ns
          } = us[0] || this.pending, cs = null !== (Gs = null === (ws = us[0]) || void 0 === ws ? void 0 : ws.end) && void 0 !== Gs ? Gs : ns;
          (ns == cs ? this.view.posAtCoords(this.lastMove) == ns : function(ss, ws, Gs, us, ns) {
            let cs = ss.scrollDOM.getBoundingClientRect(),
              Es = ss.documentTop + ss.documentPadding.top + ss.contentHeight;
            if (cs.left > us || cs.right < us || cs.top > ns || Math.min(cs.bottom, Es) < ns) return !1;
            let Ks = ss.posAtCoords({
              x: us,
              y: ns
            }, !1);
            return Ks >= ws && Ks <= Gs
          }(this.view, ns, cs, ss.clientX, ss.clientY)) || (this.view.dispatch({
            effects: this.setHover.of([])
          }), this.pending = null)
        }
      }
      mouseleave(ss) {
        clearTimeout(this.hoverTimeout), this.hoverTimeout = -1;
        let {
          active: ws
        } = this;
        if (ws.length) {
          let {
            tooltip: ws
          } = this;
          ws && ws.dom.contains(ss.relatedTarget) ? this.watchTooltipLeave(ws.dom) : this.view.dispatch({
            effects: this.setHover.of([])
          })
        }
      }
      watchTooltipLeave(ss) {
        let ws = Gs => {
          ss.removeEventListener("mouseleave", ws), this.active.length && !this.view.dom.contains(Gs.relatedTarget) && this.view.dispatch({
            effects: this.setHover.of([])
          })
        };
        ss.addEventListener("mouseleave", ws)
      }
      destroy() {
        clearTimeout(this.hoverTimeout), clearTimeout(this.restartTimeout), this.view.dom.removeEventListener("mouseleave", this.mouseleave), this.view.dom.removeEventListener("mousemove", this.mousemove)
      }
    }
    const Ac = 4;

    function dc(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        Gs = us.C.define(),
        ns = us.G.define({
          create: () => [],
          update(ss, ns) {
            if (ss.length && (ws.hideOnChange && (ns.docChanged || ns.selection) ? ss = [] : ws.hideOn && (ss = ss.filter((ss => !ws.hideOn(ns, ss)))), ns.docChanged)) {
              let ws = [];
              for (let Gs of ss) {
                let ss = ns.changes.mapPos(Gs.pos, -1, us.r.TrackDel);
                if (null != ss) {
                  let us = Object.assign(Object.create(null), Gs);
                  us.pos = ss, null != us.end && (us.end = ns.changes.mapPos(us.end)), ws.push(us)
                }
              }
              ss = ws
            }
            for (let ws of ns.effects) ws.is(Gs) && (ss = ws.value), ws.is(sE) && (ss = []);
            return ss
          },
          provide: ss => ac.from(ss)
        });
      return {
        active: ns,
        extension: [ns, iw.define((us => new Xc(us, ss, ns, Gs, ws.hoverTime || 300))), Nc]
      }
    }

    function ic(ss, ws) {
      let Gs = ss.plugin(Vc);
      if (!Gs) return null;
      let us = Gs.manager.tooltips.indexOf(ws);
      return us < 0 ? null : Gs.manager.tooltipViews[us]
    }
    const sE = us.C.define();
    const wE = us.q.define({
      combine(ss) {
        let ws, Gs;
        for (let us of ss) ws = ws || us.topContainer, Gs = Gs || us.bottomContainer;
        return {
          topContainer: ws,
          bottomContainer: Gs
        }
      }
    });

    function GE(ss, ws) {
      let Gs = ss.plugin(uE),
        us = Gs ? Gs.specs.indexOf(ws) : -1;
      return us > -1 ? Gs.panels[us] : null
    }
    const uE = iw.fromClass(class {
      constructor(ss) {
        this.input = ss.state.facet(EE), this.specs = this.input.filter((ss => ss)), this.panels = this.specs.map((ws => ws(ss)));
        let ws = ss.state.facet(wE);
        this.top = new nE(ss, !0, ws.topContainer), this.bottom = new nE(ss, !1, ws.bottomContainer), this.top.sync(this.panels.filter((ss => ss.top))), this.bottom.sync(this.panels.filter((ss => !ss.top)));
        for (let Gs of this.panels) Gs.dom.classList.add("cm-panel"), Gs.mount && Gs.mount()
      }
      update(ss) {
        let ws = ss.state.facet(wE);
        this.top.container != ws.topContainer && (this.top.sync([]), this.top = new nE(ss.view, !0, ws.topContainer)), this.bottom.container != ws.bottomContainer && (this.bottom.sync([]), this.bottom = new nE(ss.view, !1, ws.bottomContainer)), this.top.syncClasses(), this.bottom.syncClasses();
        let Gs = ss.state.facet(EE);
        if (Gs != this.input) {
          let ws = Gs.filter((ss => ss)),
            us = [],
            ns = [],
            cs = [],
            Es = [];
          for (let Gs of ws) {
            let ws, Ks = this.specs.indexOf(Gs);
            Ks < 0 ? (ws = Gs(ss.view), Es.push(ws)) : (ws = this.panels[Ks], ws.update && ws.update(ss)), us.push(ws), (ws.top ? ns : cs).push(ws)
          }
          this.specs = ws, this.panels = us, this.top.sync(ns), this.bottom.sync(cs);
          for (let ss of Es) ss.dom.classList.add("cm-panel"), ss.mount && ss.mount()
        } else
          for (let us of this.panels) us.update && us.update(ss)
      }
      destroy() {
        this.top.sync([]), this.bottom.sync([])
      }
    }, {
      provide: ss => In.scrollMargins.of((ws => {
        let Gs = ws.plugin(ss);
        return Gs && {
          top: Gs.top.scrollMargin(),
          bottom: Gs.bottom.scrollMargin()
        }
      }))
    });
    class nE {
      constructor(ss, ws, Gs) {
        this.view = ss, this.top = ws, this.container = Gs, this.dom = void 0, this.classes = "", this.panels = [], this.syncClasses()
      }
      sync(ss) {
        for (let ws of this.panels) ws.destroy && ss.indexOf(ws) < 0 && ws.destroy();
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
        for (let ws of this.panels)
          if (ws.dom.parentNode == this.dom) {
            for (; ss != ws.dom;) ss = cE(ss);
            ss = ss.nextSibling
          } else this.dom.insertBefore(ws.dom, ss);
        for (; ss;) ss = cE(ss)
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

    function cE(ss) {
      let ws = ss.nextSibling;
      return ss.remove(), ws
    }
    const EE = us.q.define({
      enables: uE
    });

    function JE(ss, ws) {
      let Gs, ns = new Promise((ss => Gs = ss)),
        cs = ss => function(ss, ws, Gs) {
          let us = ws.content ? ws.content(ss, (() => Es(null))) : null;
          if (!us) {
            if (us = (0, Us.e)("form"), ws.input) {
              let ss = (0, Us.e)("input", ws.input);
              /^(text|password|number|email|tel|url)$/.test(ss.type) && ss.classList.add("cm-textfield"), ss.name || (ss.name = "input"), us.appendChild((0, Us.e)("label", (ws.label || "") + ": ", ss))
            } else us.appendChild(document.createTextNode(ws.label || ""));
            us.appendChild(document.createTextNode(" ")), us.appendChild((0, Us.e)("button", {
              class: "cm-button",
              type: "submit"
            }, ws.submitLabel || "OK"))
          }
          let ns = "FORM" == us.nodeName ? [us] : us.querySelectorAll("form");
          for (let Ks = 0; Ks < ns.length; Ks++) {
            let ss = ns[Ks];
            ss.addEventListener("keydown", (ws => {
              27 == ws.keyCode ? (ws.preventDefault(), Es(null)) : 13 == ws.keyCode && (ws.preventDefault(), Es(ss))
            })), ss.addEventListener("submit", (ws => {
              ws.preventDefault(), Es(ss)
            }))
          }
          let cs = (0, Us.e)("div", us, (0, Us.e)("button", {
            onclick: () => Es(null),
            "aria-label": ss.state.phrase("close"),
            class: "cm-dialog-close",
            type: "button"
          }, ["\xd7"]));
          ws.class && (cs.className = ws.class);

          function Es(ws) {
            cs.contains(cs.ownerDocument.activeElement) && ss.focus(), Gs(ws)
          }
          return cs.classList.add("cm-dialog"), {
            dom: cs,
            top: ws.top,
            mount: () => {
              if (ws.focus) {
                let ss;
                ss = "string" == typeof ws.focus ? us.querySelector(ws.focus) : us.querySelector("input") || us.querySelector("button"), ss && "select" in ss ? ss.select() : ss && "focus" in ss && ss.focus()
              }
            }
          }
        }(ss, ws, Gs);
      ss.state.field(KE, !1) ? ss.dispatch({
        effects: jE.of(cs)
      }) : ss.dispatch({
        effects: us.C.appendConfig.of(KE.init((() => [cs])))
      });
      let Es = bE.of(cs);
      return {
        close: Es,
        result: ns.then((ws => ((ss.win.queueMicrotask || (ws => ss.win.setTimeout(ws, 10)))((() => {
          ss.state.field(KE).indexOf(cs) > -1 && ss.dispatch({
            effects: Es
          })
        })), ws)))
      }
    }
    const KE = us.G.define({
        create: () => [],
        update(ss, ws) {
          for (let Gs of ws.effects) Gs.is(jE) ? ss = [Gs.value].concat(ss) : Gs.is(bE) && (ss = ss.filter((ss => ss != Gs.value)));
          return ss
        },
        provide: ss => EE.computeN([ss], (ws => ws.field(ss)))
      }),
      jE = us.C.define(),
      bE = us.C.define();
    class oE extends us.A {
      compare(ss) {
        return this == ss || this.constructor == ss.constructor && this.eq(ss)
      }
      eq(ss) {
        return !1
      }
      destroy(ss) {}
    }
    oE.prototype.elementClass = "", oE.prototype.toDOM = void 0, oE.prototype.mapMode = us.r.TrackBefore, oE.prototype.startSide = oE.prototype.endSide = -1, oE.prototype.point = !0;
    const ZE = us.q.define(),
      UE = us.q.define(),
      PE = {
        class: "",
        renderEmptyElements: !1,
        elementStyle: "",
        markers: () => us.z.empty,
        lineMarker: () => null,
        widgetMarker: () => null,
        lineMarkerChange: null,
        initialSpacer: null,
        updateSpacer: null,
        domEventHandlers: {},
        side: "before"
      },
      xE = us.q.define();

    function qE(ss) {
      return [QE(), xE.of({
        ...PE,
        ...ss
      })]
    }
    const kE = us.q.define({
      combine: ss => ss.some((ss => ss))
    });

    function QE(ss) {
      let ws = [ME];
      return ss && !1 === ss.fixed && ws.push(kE.of(!0)), ws
    }
    const ME = iw.fromClass(class {
      constructor(ss) {
        this.view = ss, this.domAfter = null, this.prevViewport = ss.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.gutters = ss.state.facet(xE).map((ws => new gE(ss, ws))), this.fixed = !ss.state.facet(kE);
        for (let ws of this.gutters) "after" == ws.config.side ? this.getDOMAfter().appendChild(ws.dom) : this.dom.appendChild(ws.dom);
        this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), ss.scrollDOM.insertBefore(this.dom, ss.contentDOM)
      }
      getDOMAfter() {
        return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domAfter.style.position = this.fixed ? "sticky" : "", this.view.scrollDOM.appendChild(this.domAfter)), this.domAfter
      }
      update(ss) {
        if (this.updateGutters(ss)) {
          let ws = this.prevViewport,
            Gs = ss.view.viewport,
            us = Math.min(ws.to, Gs.to) - Math.max(ws.from, Gs.from);
          this.syncGutters(us < .8 * (Gs.to - Gs.from))
        }
        if (ss.geometryChanged) {
          let ss = this.view.contentHeight / this.view.scaleY + "px";
          this.dom.style.minHeight = ss, this.domAfter && (this.domAfter.style.minHeight = ss)
        }
        this.view.state.facet(kE) != !this.fixed && (this.fixed = !this.fixed, this.dom.style.position = this.fixed ? "sticky" : "", this.domAfter && (this.domAfter.style.position = this.fixed ? "sticky" : "")), this.prevViewport = ss.view.viewport
      }
      syncGutters(ss) {
        let ws = this.dom.nextSibling;
        ss && (this.dom.remove(), this.domAfter && this.domAfter.remove());
        let Gs = us.z.iter(this.view.state.facet(ZE), this.view.viewport.from),
          ns = [],
          cs = this.gutters.map((ss => new mE(ss, this.view.viewport, -this.view.documentPadding.top)));
        for (let us of this.view.viewportLineBlocks)
          if (ns.length && (ns = []), Array.isArray(us.type)) {
            let ss = !0;
            for (let ws of us.type)
              if (ws.type == Bs.Text && ss) {
                CE(Gs, ns, ws.from);
                for (let ss of cs) ss.line(this.view, ws, ns);
                ss = !1
              } else if (ws.widget)
              for (let ss of cs) ss.widget(this.view, ws)
          } else if (us.type == Bs.Text) {
          CE(Gs, ns, us.from);
          for (let ss of cs) ss.line(this.view, us, ns)
        } else if (us.widget)
          for (let ss of cs) ss.widget(this.view, us);
        for (let us of cs) us.finish();
        ss && (this.view.scrollDOM.insertBefore(this.dom, ws), this.domAfter && this.view.scrollDOM.appendChild(this.domAfter))
      }
      updateGutters(ss) {
        let ws = ss.startState.facet(xE),
          Gs = ss.state.facet(xE),
          ns = ss.docChanged || ss.heightChanged || ss.viewportChanged || !us.z.eq(ss.startState.facet(ZE), ss.state.facet(ZE), ss.view.viewport.from, ss.view.viewport.to);
        if (ws == Gs)
          for (let us of this.gutters) us.update(ss) && (ns = !0);
        else {
          ns = !0;
          let us = [];
          for (let ns of Gs) {
            let Gs = ws.indexOf(ns);
            Gs < 0 ? us.push(new gE(this.view, ns)) : (this.gutters[Gs].update(ss), us.push(this.gutters[Gs]))
          }
          for (let ss of this.gutters) ss.dom.remove(), us.indexOf(ss) < 0 && ss.destroy();
          for (let ss of us) "after" == ss.config.side ? this.getDOMAfter().appendChild(ss.dom) : this.dom.appendChild(ss.dom);
          this.gutters = us
        }
        return ns
      }
      destroy() {
        for (let ss of this.gutters) ss.destroy();
        this.dom.remove(), this.domAfter && this.domAfter.remove()
      }
    }, {
      provide: ss => In.scrollMargins.of((ws => {
        let Gs = ws.plugin(ss);
        if (!Gs || 0 == Gs.gutters.length || !Gs.fixed) return null;
        let us = Gs.dom.offsetWidth * ws.scaleX,
          ns = Gs.domAfter ? Gs.domAfter.offsetWidth * ws.scaleX : 0;
        return ws.textDirection == Zw.LTR ? {
          left: us,
          right: ns
        } : {
          right: us,
          left: ns
        }
      }))
    });

    function lE(ss) {
      return Array.isArray(ss) ? ss : [ss]
    }

    function CE(ss, ws, Gs) {
      for (; ss.value && ss.from <= Gs;) ss.from == Gs && ws.push(ss.value), ss.next()
    }
    class mE {
      constructor(ss, ws, Gs) {
        this.gutter = ss, this.height = Gs, this.i = 0, this.cursor = us.z.iter(ss.markers, ws.from)
      }
      addElement(ss, ws, Gs) {
        let {
          gutter: us
        } = this, ns = (ws.top - this.height) / ss.scaleY, cs = ws.height / ss.scaleY;
        if (this.i == us.elements.length) {
          let ws = new rE(ss, cs, ns, Gs);
          us.elements.push(ws), us.dom.appendChild(ws.dom)
        } else us.elements[this.i].update(ss, cs, ns, Gs);
        this.height = ws.bottom, this.i++
      }
      line(ss, ws, Gs) {
        let us = [];
        CE(this.cursor, us, ws.from), Gs.length && (us = us.concat(Gs));
        let ns = this.gutter.config.lineMarker(ss, ws, us);
        ns && us.unshift(ns);
        let cs = this.gutter;
        (0 != us.length || cs.config.renderEmptyElements) && this.addElement(ss, ws, us)
      }
      widget(ss, ws) {
        let Gs = this.gutter.config.widgetMarker(ss, ws.widget, ws),
          us = Gs ? [Gs] : null;
        for (let ns of ss.state.facet(UE)) {
          let Gs = ns(ss, ws.widget, ws);
          Gs && (us || (us = [])).push(Gs)
        }
        us && this.addElement(ss, ws, us)
      }
      finish() {
        let ss = this.gutter;
        for (; ss.elements.length > this.i;) {
          let ws = ss.elements.pop();
          ss.dom.removeChild(ws.dom), ws.destroy()
        }
      }
    }
    class gE {
      constructor(ss, ws) {
        this.view = ss, this.config = ws, this.elements = [], this.spacer = null, this.dom = document.createElement("div"), this.dom.className = "cm-gutter" + (this.config.class ? " " + this.config.class : "");
        for (let Gs in ws.domEventHandlers) this.dom.addEventListener(Gs, (us => {
          let ns, cs = us.target;
          if (cs != this.dom && this.dom.contains(cs)) {
            for (; cs.parentNode != this.dom;) cs = cs.parentNode;
            let ss = cs.getBoundingClientRect();
            ns = (ss.top + ss.bottom) / 2
          } else ns = us.clientY;
          let Es = ss.lineBlockAtHeight(ns - ss.documentTop);
          ws.domEventHandlers[Gs](ss, Es, us) && us.preventDefault()
        }));
        this.markers = lE(ws.markers(ss)), ws.initialSpacer && (this.spacer = new rE(ss, 0, 0, [ws.initialSpacer(ss)]), this.dom.appendChild(this.spacer.dom), this.spacer.dom.style.cssText += "visibility: hidden; pointer-events: none")
      }
      update(ss) {
        let ws = this.markers;
        if (this.markers = lE(this.config.markers(ss.view)), this.spacer && this.config.updateSpacer) {
          let ws = this.config.updateSpacer(this.spacer.markers[0], ss);
          ws != this.spacer.markers[0] && this.spacer.update(ss.view, 0, 0, [ws])
        }
        let Gs = ss.view.viewport;
        return !us.z.eq(this.markers, ws, Gs.from, Gs.to) || !!this.config.lineMarkerChange && this.config.lineMarkerChange(ss)
      }
      destroy() {
        for (let ss of this.elements) ss.destroy()
      }
    }
    class rE {
      constructor(ss, ws, Gs, us) {
        this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement("div"), this.dom.className = "cm-gutterElement", this.update(ss, ws, Gs, us)
      }
      update(ss, ws, Gs, us) {
        this.height != ws && (this.height = ws, this.dom.style.height = ws + "px"), this.above != Gs && (this.dom.style.marginTop = (this.above = Gs) ? Gs + "px" : ""),
          function(ss, ws) {
            if (ss.length != ws.length) return !1;
            for (let Gs = 0; Gs < ss.length; Gs++)
              if (!ss[Gs].compare(ws[Gs])) return !1;
            return !0
          }(this.markers, us) || this.setMarkers(ss, us)
      }
      setMarkers(ss, ws) {
        let Gs = "cm-gutterElement",
          us = this.dom.firstChild;
        for (let ns = 0, cs = 0;;) {
          let Es = cs,
            Ks = ns < ws.length ? ws[ns++] : null,
            bs = !1;
          if (Ks) {
            let ss = Ks.elementClass;
            ss && (Gs += " " + ss);
            for (let ws = cs; ws < this.markers.length; ws++)
              if (this.markers[ws].compare(Ks)) {
                Es = ws, bs = !0;
                break
              }
          } else Es = this.markers.length;
          for (; cs < Es;) {
            let ss = this.markers[cs++];
            if (ss.toDOM) {
              ss.destroy(us);
              let ws = us.nextSibling;
              us.remove(), us = ws
            }
          }
          if (!Ks) break;
          Ks.toDOM && (bs ? us = us.nextSibling : this.dom.insertBefore(Ks.toDOM(ss), us)), bs && cs++
        }
        this.dom.className = Gs, this.markers = ws
      }
      destroy() {
        this.setMarkers(null, [])
      }
    }
    const DE = us.q.define(),
      yE = us.q.define(),
      FE = us.q.define({
        combine: ss => (0, us.W)(ss, {
          formatNumber: String,
          domEventHandlers: {}
        }, {
          domEventHandlers(ss, ws) {
            let Gs = Object.assign({}, ss);
            for (let us in ws) {
              let ss = Gs[us],
                ns = ws[us];
              Gs[us] = ss ? (ws, Gs, us) => ss(ws, Gs, us) || ns(ws, Gs, us) : ns
            }
            return Gs
          }
        })
      });
    class zE extends oE {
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

    function OE(ss, ws) {
      return ss.state.facet(FE).formatNumber(ws, ss.state)
    }
    const IE = xE.compute([FE], (ss => ({
      class: "cm-lineNumbers",
      renderEmptyElements: !1,
      markers: ss => ss.state.facet(DE),
      lineMarker: (ss, ws, Gs) => Gs.some((ss => ss.toDOM)) ? null : new zE(OE(ss, ss.state.doc.lineAt(ws.from).number)),
      widgetMarker: (ss, ws, Gs) => {
        for (let us of ss.state.facet(yE)) {
          let ns = us(ss, ws, Gs);
          if (ns) return ns
        }
        return null
      },
      lineMarkerChange: ss => ss.startState.facet(FE) != ss.state.facet(FE),
      initialSpacer: ss => new zE(OE(ss, BE(ss.state.doc.lines))),
      updateSpacer(ss, ws) {
        let Gs = OE(ws.view, BE(ws.view.state.doc.lines));
        return Gs == ss.number ? ss : new zE(Gs)
      },
      domEventHandlers: ss.facet(FE).domEventHandlers,
      side: "before"
    })));

    function eE() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [FE.of(ss), QE(), IE]
    }

    function BE(ss) {
      let ws = 9;
      for (; ws < ss;) ws = 10 * ws + 9;
      return ws
    }
    const HE = new class extends oE {
        constructor() {
          super(...arguments), this.elementClass = "cm-activeLineGutter"
        }
      },
      TE = ZE.compute(["selection"], (ss => {
        let ws = [],
          Gs = -1;
        for (let us of ss.selection.Sq) {
          let ns = ss.doc.lineAt(us.head).from;
          ns > Gs && (Gs = ns, ws.push(HE.range(ns)))
        }
        return us.z.of(ws)
      }));

    function hE() {
      return TE
    }
  },
  57079: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => us,
      d: () => xs,
      g: () => Es,
      i: () => Zs,
      l: () => os,
      m: () => Ts,
      q: () => Ss,
      s: () => hs,
      u: () => qs
    });
    const us = 1024;
    let ns = 0;
    class cs {
      constructor(ss, ws) {
        this.from = ss, this.to = ws
      }
    }
    class Es {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.id = ns++, this.perNode = !!ss.perNode, this.deserialize = ss.deserialize || (() => {
          throw new Error("This node type doesn't define a deserialize function")
        }), this.combine = ss.combine || null
      }
      add(ss) {
        if (this.perNode) throw new RangeError("Can't add per-node props to node types");
        return "function" != typeof ss && (ss = os.match(ss)), ws => {
          let Gs = ss(ws);
          return void 0 === Gs ? null : [this, Gs]
        }
      }
    }
    Es.closedBy = new Es({
      deserialize: ss => ss.split(" ")
    }), Es.openedBy = new Es({
      deserialize: ss => ss.split(" ")
    }), Es.group = new Es({
      deserialize: ss => ss.split(" ")
    }), Es.isolate = new Es({
      deserialize: ss => {
        if (ss && "rtl" != ss && "ltr" != ss && "auto" != ss) throw new RangeError("Invalid value for isolate: " + ss);
        return ss || "auto"
      }
    }), Es.contextHash = new Es({
      perNode: !0
    }), Es.lookAhead = new Es({
      perNode: !0
    }), Es.mounted = new Es({
      perNode: !0
    });
    class Ks {
      constructor(ss, ws, Gs) {
        let us = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.tree = ss, this.overlay = ws, this.parser = Gs, this.bracketed = us
      }
      static get(ss) {
        return ss && ss.props && ss.props[Es.mounted.id]
      }
    }
    const bs = Object.create(null);
    class os {
      constructor(ss, ws, Gs) {
        let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.name = ss, this.props = ws, this.id = Gs, this.flags = us
      }
      static define(ss) {
        let ws = ss.props && ss.props.length ? Object.create(null) : bs,
          Gs = (ss.top ? 1 : 0) | (ss.skipped ? 2 : 0) | (ss.error ? 4 : 0) | (null == ss.name ? 8 : 0),
          us = new os(ss.name || "", ws, ss.id, Gs);
        if (ss.props)
          for (let ns of ss.props)
            if (Array.isArray(ns) || (ns = ns(us)), ns) {
              if (ns[0].perNode) throw new RangeError("Can't store a per-node prop on a node type");
              ws[ns[0].id] = ns[1]
            } return us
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
          let ws = this.prop(Es.group);
          return !!ws && ws.indexOf(ss) > -1
        }
        return this.id == ss
      }
      static match(ss) {
        let ws = Object.create(null);
        for (let Gs in ss)
          for (let us of Gs.split(" ")) ws[us] = ss[Gs];
        return ss => {
          for (let Gs = ss.prop(Es.group), us = -1; us < (Gs ? Gs.length : 0); us++) {
            let ns = ws[us < 0 ? ss.name : Gs[us]];
            if (ns) return ns
          }
        }
      }
    }
    os.none = new os("", Object.create(null), 0, 8);
    class Zs {
      constructor(ss) {
        this.types = ss;
        for (let ws = 0; ws < ss.length; ws++)
          if (ss[ws].id != ws) throw new RangeError("Node type ids should correspond to array positions when creating a node set")
      }
      extend() {
        let ss = [];
        for (var ws = arguments.length, Gs = new Array(ws), us = 0; us < ws; us++) Gs[us] = arguments[us];
        for (let ns of this.types) {
          let ws = null;
          for (let ss of Gs) {
            let Gs = ss(ns);
            if (Gs) {
              ws || (ws = Object.assign({}, ns.props));
              let ss = Gs[1],
                us = Gs[0];
              us.combine && us.id in ws && (ss = us.combine(ws[us.id], ss)), ws[us.id] = ss
            }
          }
          ss.push(ws ? new os(ns.name, ws, ns.id, ns.flags) : ns)
        }
        return new Zs(ss)
      }
    }
    const Us = new WeakMap,
      Ps = new WeakMap;
    var xs;
    ! function(ss) {
      ss[ss.ExcludeBuffers = 1] = "ExcludeBuffers", ss[ss.IncludeAnonymous = 2] = "IncludeAnonymous", ss[ss.IgnoreMounts = 4] = "IgnoreMounts", ss[ss.IgnoreOverlays = 8] = "IgnoreOverlays", ss[ss.EnterBracketed = 16] = "EnterBracketed"
    }(xs || (xs = {}));
    class qs {
      constructor(ss, ws, Gs, us, ns) {
        if (this.type = ss, this.children = ws, this.positions = Gs, this.length = us, this.props = null, ns && ns.length) {
          this.props = Object.create(null);
          for (let [ss, ws] of ns) this.props["number" == typeof ss ? ss : ss.id] = ws
        }
      }
      toString() {
        let ss = Ks.get(this);
        if (ss && !ss.overlay) return ss.tree.toString();
        let ws = "";
        for (let Gs of this.children) {
          let ss = Gs.toString();
          ss && (ws && (ws += ","), ws += ss)
        }
        return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (ws.length ? "(" + ws + ")" : "") : ws
      }
      cursor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return new Os(this.topNode, ss)
      }
      cursorAt(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Gs = Us.get(this) || this.topNode,
          us = new Os(Gs);
        return us.moveTo(ss, ws), Us.set(this, us._tree), us
      }
      get topNode() {
        return new ms(this, 0, 0, null)
      }
      resolve(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Gs = ls(Us.get(this) || this.topNode, ss, ws, !1);
        return Us.set(this, Gs), Gs
      }
      resolveInner(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Gs = ls(Ps.get(this) || this.topNode, ss, ws, !0);
        return Ps.set(this, Gs), Gs
      }
      resolveStack(ss) {
        return function(ss, ws, Gs) {
          let us = ss.resolveInner(ws, Gs),
            ns = null;
          for (let cs = us instanceof ms ? us : us.context.parent; cs; cs = cs.parent)
            if (cs.index < 0) {
              let ss = cs.parent;
              (ns || (ns = [us])).push(ss.resolve(ws, Gs)), cs = ss
            } else {
              let ss = Ks.get(cs.tree);
              if (ss && ss.overlay && ss.overlay[0].from <= ws && ss.overlay[ss.overlay.length - 1].to >= ws) {
                let Es = new ms(ss.tree, ss.overlay[0].from + cs.from, -1, cs);
                (ns || (ns = [us])).push(ls(Es, ws, Gs, !1))
              }
            } return ns ? Fs(ns) : us
        }(this, ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0)
      }
      iterate(ss) {
        let {
          enter: ws,
          leave: Gs,
          from: us = 0,
          to: ns = this.length
        } = ss, cs = ss.mode || 0, Es = (cs & xs.IncludeAnonymous) > 0;
        for (let Ks = this.cursor(cs | xs.IncludeAnonymous);;) {
          let ss = !1;
          if (Ks.from <= ns && Ks.to >= us && (!Es && Ks.type.isAnonymous || !1 !== ws(Ks))) {
            if (Ks.firstChild()) continue;
            ss = !0
          }
          for (; ss && Gs && (Es || !Ks.type.isAnonymous) && Gs(Ks), !Ks.nextSibling();) {
            if (!Ks.parent()) return;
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
          for (let ws in this.props) ss.push([+ws, this.props[ws]]);
        return ss
      }
      balance() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return this.children.length <= 8 ? this : Hs(os.none, this.children, this.positions, 0, this.children.length, 0, this.length, ((ss, ws, Gs) => new qs(this.type, ss, ws, Gs, this.propValues)), ss.makeTree || ((ss, ws, Gs) => new qs(os.none, ss, ws, Gs)))
      }
      static build(ss) {
        return function(ss) {
          var ws;
          let {
            buffer: Gs,
            nodeSet: ns,
            maxBufferLength: cs = us,
            reused: Ks = [],
            minRepeatType: bs = ns.types.length
          } = ss, os = Array.isArray(Gs) ? new ks(Gs, Gs.length) : Gs, Zs = ns.types, Us = 0, Ps = 0;

          function xs(ss, ws, Gs, us, Es, qs) {
            let {
              id: ks,
              start: Ds,
              end: ys,
              size: Fs
            } = os, zs = Ps, Os = Us;
            if (Fs < 0) {
              if (os.next(), -1 == Fs) {
                let ws = Ks[ks];
                return Gs.push(ws), void us.push(Ds - ss)
              }
              if (-3 == Fs) return void(Us = ks);
              if (-4 == Fs) return void(Ps = ks);
              throw new RangeError(`Unrecognized record size: ${Fs}`)
            }
            let Is, es, Bs = Zs[ks],
              Ts = Ds - ss;
            if (ys - Ds <= cs && (es = gs(os.pos - ws, Es))) {
              let ws = new Uint16Array(es.size - es.skip),
                Gs = os.pos - es.size,
                us = ws.length;
              for (; os.pos > Gs;) us = rs(es.start, ws, us);
              Is = new Qs(ws, ys - es.start, ns), Ts = es.start - ss
            } else {
              let ss = os.pos - Fs;
              os.next();
              let ws = [],
                Gs = [],
                us = ks >= bs ? ks : -1,
                ns = 0,
                Es = ys;
              for (; os.pos > ss;) us >= 0 && os.id == us && os.size >= 0 ? (os.end <= Es - cs && (Cs(ws, Gs, Ds, ns, os.end, Es, us, zs, Os), ns = ws.length, Es = os.end), os.next()) : qs > 2500 ? Ms(Ds, ss, ws, Gs) : xs(Ds, ss, ws, Gs, us, qs + 1);
              if (us >= 0 && ns > 0 && ns < ws.length && Cs(ws, Gs, Ds, ns, Ds, Es, us, zs, Os), ws.reverse(), Gs.reverse(), us > -1 && ns > 0) {
                let ss = ls(Bs, Os);
                Is = Hs(Bs, ws, Gs, 0, ws.length, 0, ys - Ds, ss, ss)
              } else Is = ms(Bs, ws, Gs, ys - Ds, zs - ys, Os)
            }
            Gs.push(Is), us.push(Ts)
          }

          function Ms(ss, ws, Gs, us) {
            let Es = [],
              Ks = 0,
              bs = -1;
            for (; os.pos > ws;) {
              let {
                id: ss,
                start: ws,
                end: Gs,
                size: us
              } = os;
              if (us > 4) os.next();
              else {
                if (bs > -1 && ws < bs) break;
                bs < 0 && (bs = Gs - cs), Es.push(ss, ws, Gs), Ks++, os.next()
              }
            }
            if (Ks) {
              let ws = new Uint16Array(4 * Ks),
                cs = Es[Es.length - 2];
              for (let ss = Es.length - 3, Gs = 0; ss >= 0; ss -= 3) ws[Gs++] = Es[ss], ws[Gs++] = Es[ss + 1] - cs, ws[Gs++] = Es[ss + 2] - cs, ws[Gs++] = Gs;
              Gs.push(new Qs(ws, Es[2] - cs, ns)), us.push(cs - ss)
            }
          }

          function ls(ss, ws) {
            return (Gs, us, ns) => {
              let cs, Ks, bs = 0,
                os = Gs.length - 1;
              if (os >= 0 && (cs = Gs[os]) instanceof qs) {
                if (!os && cs.type == ss && cs.length == ns) return cs;
                (Ks = cs.prop(Es.lookAhead)) && (bs = us[os] + cs.length + Ks)
              }
              return ms(ss, Gs, us, ns, bs, ws)
            }
          }

          function Cs(ss, ws, Gs, us, cs, Es, Ks, bs, os) {
            let Zs = [],
              Us = [];
            for (; ss.length > us;) Zs.push(ss.pop()), Us.push(ws.pop() + Gs - cs);
            ss.push(ms(ns.types[Ks], Zs, Us, Es - cs, bs - Es, os)), ws.push(cs - Gs)
          }

          function ms(ss, ws, Gs, us, ns, cs, Ks) {
            if (cs) {
              let ss = [Es.contextHash, cs];
              Ks = Ks ? [ss].concat(Ks) : [ss]
            }
            if (ns > 25) {
              let ss = [Es.lookAhead, ns];
              Ks = Ks ? [ss].concat(Ks) : [ss]
            }
            return new qs(ss, ws, Gs, us, Ks)
          }

          function gs(ss, ws) {
            let Gs = os.fork(),
              us = 0,
              ns = 0,
              Es = 0,
              Ks = Gs.end - cs,
              Zs = {
                size: 0,
                start: 0,
                skip: 0
              };
            ss: for (let cs = Gs.pos - ss; Gs.pos > cs;) {
              let ss = Gs.size;
              if (Gs.id == ws && ss >= 0) {
                Zs.size = us, Zs.start = ns, Zs.skip = Es, Es += 4, us += 4, Gs.next();
                continue
              }
              let os = Gs.pos - ss;
              if (ss < 0 || os < cs || Gs.start < Ks) break;
              let Us = Gs.id >= bs ? 4 : 0,
                Ps = Gs.start;
              for (Gs.next(); Gs.pos > os;) {
                if (Gs.size < 0) {
                  if (-3 != Gs.size && -4 != Gs.size) break ss;
                  Us += 4
                } else Gs.id >= bs && (Us += 4);
                Gs.next()
              }
              ns = Ps, us += ss, Es += Us
            }
            return (ws < 0 || us == ss) && (Zs.size = us, Zs.start = ns, Zs.skip = Es), Zs.size > 4 ? Zs : void 0
          }

          function rs(ss, ws, Gs) {
            let {
              id: us,
              start: ns,
              end: cs,
              size: Es
            } = os;
            if (os.next(), Es >= 0 && us < bs) {
              let Ks = Gs;
              if (Es > 4) {
                let us = os.pos - (Es - 4);
                for (; os.pos > us;) Gs = rs(ss, ws, Gs)
              }
              ws[--Gs] = Ks, ws[--Gs] = cs - ss, ws[--Gs] = ns - ss, ws[--Gs] = us
            } else - 3 == Es ? Us = us : -4 == Es && (Ps = us);
            return Gs
          }
          let Ds = [],
            ys = [];
          for (; os.pos > 0;) xs(ss.start || 0, ss.bufferStart || 0, Ds, ys, -1, 0);
          let Fs = null !== (ws = ss.length) && void 0 !== ws ? ws : Ds.length ? ys[0] + Ds[0].length : 0;
          return new qs(Zs[ss.topID], Ds.reverse(), ys.reverse(), Fs)
        }(ss)
      }
    }
    qs.empty = new qs(os.none, [], [], 0);
    class ks {
      constructor(ss, ws) {
        this.buffer = ss, this.index = ws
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
        return new ks(this.buffer, this.index)
      }
    }
    class Qs {
      constructor(ss, ws, Gs) {
        this.buffer = ss, this.length = ws, this.set = Gs
      }
      get type() {
        return os.none
      }
      toString() {
        let ss = [];
        for (let ws = 0; ws < this.buffer.length;) ss.push(this.childString(ws)), ws = this.buffer[ws + 3];
        return ss.join(",")
      }
      childString(ss) {
        let ws = this.buffer[ss],
          Gs = this.buffer[ss + 3],
          us = this.set.types[ws],
          ns = us.name;
        if (/\W/.test(ns) && !us.isError && (ns = JSON.stringify(ns)), Gs == (ss += 4)) return ns;
        let cs = [];
        for (; ss < Gs;) cs.push(this.childString(ss)), ss = this.buffer[ss + 3];
        return ns + "(" + cs.join(",") + ")"
      }
      findChild(ss, ws, Gs, us, ns) {
        let {
          buffer: cs
        } = this, Es = -1;
        for (let Ks = ss; Ks != ws && !(Ms(ns, us, cs[Ks + 1], cs[Ks + 2]) && (Es = Ks, Gs > 0)); Ks = cs[Ks + 3]);
        return Es
      }
      slice(ss, ws, Gs) {
        let us = this.buffer,
          ns = new Uint16Array(ws - ss),
          cs = 0;
        for (let Es = ss, Ks = 0; Es < ws;) {
          ns[Ks++] = us[Es++], ns[Ks++] = us[Es++] - Gs;
          let ws = ns[Ks++] = us[Es++] - Gs;
          ns[Ks++] = us[Es++] - ss, cs = Math.max(cs, ws)
        }
        return new Qs(ns, cs, this.set)
      }
    }

    function Ms(ss, ws, Gs, us) {
      switch (ss) {
        case -2:
          return Gs < ws;
        case -1:
          return us >= ws && Gs < ws;
        case 0:
          return Gs < ws && us > ws;
        case 1:
          return Gs <= ws && us > ws;
        case 2:
          return us > ws;
        case 4:
          return !0
      }
    }

    function ls(ss, ws, Gs, us) {
      for (var ns; ss.from == ss.to || (Gs < 1 ? ss.from >= ws : ss.from > ws) || (Gs > -1 ? ss.to <= ws : ss.to < ws);) {
        let ws = !us && ss instanceof ms && ss.index < 0 ? null : ss.parent;
        if (!ws) return ss;
        ss = ws
      }
      let cs = us ? 0 : xs.IgnoreOverlays;
      if (us)
        for (let Es = ss, Ks = Es.parent; Ks; Es = Ks, Ks = Es.parent) Es instanceof ms && Es.index < 0 && (null === (ns = Ks.enter(ws, Gs, cs)) || void 0 === ns ? void 0 : ns.from) != Es.from && (ss = Ks);
      for (;;) {
        let us = ss.enter(ws, Gs, cs);
        if (!us) return ss;
        ss = us
      }
    }
    class Cs {
      cursor() {
        return new Os(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)
      }
      getChild(ss) {
        let ws = gs(this, ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null);
        return ws.length ? ws[0] : null
      }
      getChildren(ss) {
        return gs(this, ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
      }
      resolve(ss) {
        return ls(this, ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !1)
      }
      resolveInner(ss) {
        return ls(this, ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !0)
      }
      matchContext(ss) {
        return rs(this.parent, ss)
      }
      enterUnfinishedNodesBefore(ss) {
        let ws = this.childBefore(ss),
          Gs = this;
        for (; ws;) {
          let ss = ws.lastChild;
          if (!ss || ss.to != ws.to) break;
          ss.type.isError && ss.from == ss.to ? (Gs = ws, ws = ss.prevSibling) : ws = ss
        }
        return Gs
      }
      get node() {
        return this
      }
      get next() {
        return this.parent
      }
    }
    class ms extends Cs {
      constructor(ss, ws, Gs, us) {
        super(), this._tree = ss, this.from = ws, this.index = Gs, this._parent = us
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
      nextChild(ss, ws, Gs, us) {
        let ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        for (let cs = this;;) {
          for (let {
              children: Es,
              positions: bs
            } = cs._tree, os = ws > 0 ? Es.length : -1; ss != os; ss += ws) {
            let os, Zs = Es[ss],
              Us = bs[ss] + cs.from;
            if (ns & xs.EnterBracketed && Zs instanceof qs && (os = Ks.get(Zs)) && !os.overlay && os.bracketed && Gs >= Us && Gs <= Us + Zs.length || Ms(us, Gs, Us, Us + Zs.length))
              if (Zs instanceof Qs) {
                if (ns & xs.ExcludeBuffers) continue;
                let Es = Zs.findChild(0, Zs.buffer.length, ws, Gs - Us, us);
                if (Es > -1) return new ys(new Ds(cs, Zs, ss, Us), null, Es)
              } else if (ns & xs.IncludeAnonymous || !Zs.type.isAnonymous || Is(Zs)) {
              let Es;
              if (!(ns & xs.IgnoreMounts) && (Es = Ks.get(Zs)) && !Es.overlay) return new ms(Es.tree, Us, ss, cs);
              let bs = new ms(Zs, Us, ss, cs);
              return ns & xs.IncludeAnonymous || !bs.type.isAnonymous ? bs : bs.nextChild(ws < 0 ? Zs.children.length - 1 : 0, ws, Gs, us, ns)
            }
          }
          if (ns & xs.IncludeAnonymous || !cs.type.isAnonymous) return null;
          if (ss = cs.index >= 0 ? cs.index + ws : ws < 0 ? -1 : cs._parent._tree.children.length, cs = cs._parent, !cs) return null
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
      enter(ss, ws) {
        let Gs, us = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (!(us & xs.IgnoreOverlays) && (Gs = Ks.get(this._tree)) && Gs.overlay) {
          let ns = ss - this.from,
            cs = us & xs.EnterBracketed && Gs.bracketed;
          for (let {
              from: ss,
              to: us
            }
            of Gs.overlay)
            if ((ws > 0 || cs ? ss <= ns : ss < ns) && (ws < 0 || cs ? us >= ns : us > ns)) return new ms(Gs.tree, Gs.overlay[0].from + this.from, -1, this)
        }
        return this.nextChild(0, 1, ss, ws, us)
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

    function gs(ss, ws, Gs, us) {
      let ns = ss.cursor(),
        cs = [];
      if (!ns.firstChild()) return cs;
      if (null != Gs)
        for (let Es = !1; !Es;)
          if (Es = ns.type.is(Gs), !ns.nextSibling()) return cs;
      for (;;) {
        if (null != us && ns.type.is(us)) return cs;
        if (ns.type.is(ws) && cs.push(ns.node), !ns.nextSibling()) return null == us ? cs : []
      }
    }

    function rs(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ws.length - 1;
      for (let us = ss; Gs >= 0; us = us.parent) {
        if (!us) return !1;
        if (!us.type.isAnonymous) {
          if (ws[Gs] && ws[Gs] != us.name) return !1;
          Gs--
        }
      }
      return !0
    }
    class Ds {
      constructor(ss, ws, Gs, us) {
        this.parent = ss, this.buffer = ws, this.index = Gs, this.start = us
      }
    }
    class ys extends Cs {
      get name() {
        return this.type.name
      }
      get from() {
        return this.context.start + this.context.buffer.buffer[this.index + 1]
      }
      get to() {
        return this.context.start + this.context.buffer.buffer[this.index + 2]
      }
      constructor(ss, ws, Gs) {
        super(), this.context = ss, this._parent = ws, this.index = Gs, this.type = ss.buffer.set.types[ss.buffer.buffer[Gs]]
      }
      child(ss, ws, Gs) {
        let {
          buffer: us
        } = this.context, ns = us.findChild(this.index + 4, us.buffer[this.index + 3], ss, ws - this.context.start, Gs);
        return ns < 0 ? null : new ys(this.context, this, ns)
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
      enter(ss, ws) {
        if ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0) & xs.ExcludeBuffers) return null;
        let {
          buffer: Gs
        } = this.context, us = Gs.findChild(this.index + 4, Gs.buffer[this.index + 3], ws > 0 ? 1 : -1, ss - this.context.start, ws);
        return us < 0 ? null : new ys(this.context, this, us)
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
        } = this.context, ws = ss.buffer[this.index + 3];
        return ws < (this._parent ? ss.buffer[this._parent.index + 3] : ss.buffer.length) ? new ys(this.context, this._parent, ws) : this.externalSibling(1)
      }
      get prevSibling() {
        let {
          buffer: ss
        } = this.context, ws = this._parent ? this._parent.index + 4 : 0;
        return this.index == ws ? this.externalSibling(-1) : new ys(this.context, this._parent, ss.findChild(ws, this.index, -1, 0, 4))
      }
      get tree() {
        return null
      }
      toTree() {
        let ss = [],
          ws = [],
          {
            buffer: Gs
          } = this.context,
          us = this.index + 4,
          ns = Gs.buffer[this.index + 3];
        if (ns > us) {
          let cs = Gs.buffer[this.index + 1];
          ss.push(Gs.slice(us, ns, cs)), ws.push(0)
        }
        return new qs(this.type, ss, ws, this.to - this.from)
      }
      toString() {
        return this.context.buffer.childString(this.index)
      }
    }

    function Fs(ss) {
      if (!ss.length) return null;
      let ws = 0,
        Gs = ss[0];
      for (let cs = 1; cs < ss.length; cs++) {
        let us = ss[cs];
        (us.from > Gs.from || us.to < Gs.to) && (Gs = us, ws = cs)
      }
      let us = Gs instanceof ms && Gs.index < 0 ? null : Gs.parent,
        ns = ss.slice();
      return us ? ns[ws] = us : ns.splice(ws, 1), new zs(ns, Gs)
    }
    class zs {
      constructor(ss, ws) {
        this.heads = ss, this.node = ws
      }
      get next() {
        return Fs(this.heads)
      }
    }
    class Os {
      get name() {
        return this.type.name
      }
      constructor(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = ws & ~xs.EnterBracketed, ss instanceof ms) this.yieldNode(ss);
        else {
          this._tree = ss.context.parent, this.buffer = ss.context;
          for (let ws = ss._parent; ws; ws = ws._parent) this.stack.unshift(ws.index);
          this.bufferNode = ss, this.yieldBuf(ss.index)
        }
      }
      yieldNode(ss) {
        return !!ss && (this._tree = ss, this.type = ss.type, this.from = ss.from, this.to = ss.to, !0)
      }
      yieldBuf(ss, ws) {
        this.index = ss;
        let {
          start: Gs,
          buffer: us
        } = this.buffer;
        return this.type = ws || us.set.types[us.buffer[ss]], this.from = Gs + us.buffer[ss + 1], this.to = Gs + us.buffer[ss + 2], !0
      }
      yield(ss) {
        return !!ss && (ss instanceof ms ? (this.buffer = null, this.yieldNode(ss)) : (this.buffer = ss.context, this.yieldBuf(ss.index, ss.type)))
      }
      toString() {
        return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString()
      }
      enterChild(ss, ws, Gs) {
        if (!this.buffer) return this.yield(this._tree.nextChild(ss < 0 ? this._tree._tree.children.length - 1 : 0, ss, ws, Gs, this.mode));
        let {
          buffer: us
        } = this.buffer, ns = us.findChild(this.index + 4, us.buffer[this.index + 3], ss, ws - this.buffer.start, Gs);
        return !(ns < 0) && (this.stack.push(this.index), this.yieldBuf(ns))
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
      enter(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.mode;
        return this.buffer ? !(Gs & xs.ExcludeBuffers) && this.enterChild(1, ss, ws) : this.yield(this._tree.enter(ss, ws, Gs))
      }
      parent() {
        if (!this.buffer) return this.yieldNode(this.mode & xs.IncludeAnonymous ? this._tree._parent : this._tree.parent);
        if (this.stack.length) return this.yieldBuf(this.stack.pop());
        let ss = this.mode & xs.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
        return this.buffer = null, this.yieldNode(ss)
      }
      sibling(ss) {
        if (!this.buffer) return !!this._tree._parent && this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + ss, ss, 0, 4, this.mode));
        let {
          buffer: ws
        } = this.buffer, Gs = this.stack.length - 1;
        if (ss < 0) {
          let ss = Gs < 0 ? 0 : this.stack[Gs] + 4;
          if (this.index != ss) return this.yieldBuf(ws.findChild(ss, this.index, -1, 0, 4))
        } else {
          let ss = ws.buffer[this.index + 3];
          if (ss < (Gs < 0 ? ws.buffer.length : ws.buffer[this.stack[Gs] + 3])) return this.yieldBuf(ss)
        }
        return Gs < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + ss, ss, 0, 4, this.mode))
      }
      nextSibling() {
        return this.sibling(1)
      }
      prevSibling() {
        return this.sibling(-1)
      }
      atLastNode(ss) {
        let ws, Gs, {
          buffer: us
        } = this;
        if (us) {
          if (ss > 0) {
            if (this.index < us.buffer.buffer.length) return !1
          } else
            for (let ss = 0; ss < this.index; ss++)
              if (us.buffer.buffer[ss + 3] < this.index) return !1;
          ({
            index: ws,
            parent: Gs
          } = us)
        } else({
          index: ws,
          _parent: Gs
        } = this._tree);
        for (; Gs;
          ({
            index: ws,
            _parent: Gs
          } = Gs))
          if (ws > -1)
            for (let us = ws + ss, ns = ss < 0 ? -1 : Gs._tree.children.length; us != ns; us += ss) {
              let ss = Gs._tree.children[us];
              if (this.mode & xs.IncludeAnonymous || ss instanceof Qs || !ss.type.isAnonymous || Is(ss)) return !1
            }
        return !0
      }
      move(ss, ws) {
        if (ws && this.enterChild(ss, 0, 4)) return !0;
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
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        for (;
          (this.from == this.to || (ws < 1 ? this.from >= ss : this.from > ss) || (ws > -1 ? this.to <= ss : this.to < ss)) && this.parent(););
        for (; this.enterChild(1, ss, ws););
        return this
      }
      get node() {
        if (!this.buffer) return this._tree;
        let ss = this.bufferNode,
          ws = null,
          Gs = 0;
        if (ss && ss.context == this.buffer) ss: for (let us = this.index, ns = this.stack.length; ns >= 0;) {
          for (let cs = ss; cs; cs = cs._parent)
            if (cs.index == us) {
              if (us == this.index) return cs;
              ws = cs, Gs = ns + 1;
              break ss
            } us = this.stack[--ns]
        }
        for (let us = Gs; us < this.stack.length; us++) ws = new ys(this.buffer, ws, this.stack[us]);
        return this.bufferNode = new ys(this.buffer, ws, this.index)
      }
      get tree() {
        return this.buffer ? null : this._tree._tree
      }
      iterate(ss, ws) {
        for (let Gs = 0;;) {
          let us = !1;
          if (this.type.isAnonymous || !1 !== ss(this)) {
            if (this.firstChild()) {
              Gs++;
              continue
            }
            this.type.isAnonymous || (us = !0)
          }
          for (;;) {
            if (us && ws && ws(this), us = this.type.isAnonymous, !Gs) return;
            if (this.nextSibling()) break;
            this.parent(), Gs--, us = !0
          }
        }
      }
      matchContext(ss) {
        if (!this.buffer) return rs(this.node.parent, ss);
        let {
          buffer: ws
        } = this.buffer, {
          types: Gs
        } = ws.set;
        for (let us = ss.length - 1, ns = this.stack.length - 1; us >= 0; ns--) {
          if (ns < 0) return rs(this._tree, ss, us);
          let cs = Gs[ws.buffer[this.stack[ns]]];
          if (!cs.isAnonymous) {
            if (ss[us] && ss[us] != cs.name) return !1;
            us--
          }
        }
        return !0
      }
    }

    function Is(ss) {
      return ss.children.some((ss => ss instanceof Qs || !ss.type.isAnonymous || Is(ss)))
    }
    const es = new WeakMap;

    function Bs(ss, ws) {
      if (!ss.isAnonymous || ws instanceof Qs || ws.type != ss) return 1;
      let Gs = es.get(ws);
      if (null == Gs) {
        Gs = 1;
        for (let us of ws.children) {
          if (us.type != ss || !(us instanceof qs)) {
            Gs = 1;
            break
          }
          Gs += Bs(ss, us)
        }
        es.set(ws, Gs)
      }
      return Gs
    }

    function Hs(ss, ws, Gs, us, ns, cs, Es, Ks, bs) {
      let os = 0;
      for (let xs = us; xs < ns; xs++) os += Bs(ss, ws[xs]);
      let Zs = Math.ceil(1.5 * os / 8),
        Us = [],
        Ps = [];
      return function ws(Gs, us, ns, Es, Ks) {
        for (let os = ns; os < Es;) {
          let ns = os,
            xs = us[os],
            qs = Bs(ss, Gs[os]);
          for (os++; os < Es; os++) {
            let ws = Bs(ss, Gs[os]);
            if (qs + ws >= Zs) break;
            qs += ws
          }
          if (os == ns + 1) {
            if (qs > Zs) {
              let ss = Gs[ns];
              ws(ss.children, ss.positions, 0, ss.children.length, us[ns] + Ks);
              continue
            }
            Us.push(Gs[ns])
          } else {
            let ws = us[os - 1] + Gs[os - 1].length - xs;
            Us.push(Hs(ss, Gs, us, ns, os, xs, ws, null, bs))
          }
          Ps.push(xs + Ks - cs)
        }
      }(ws, Gs, us, ns, 0), (Ks || bs)(Us, Ps, Es)
    }
    class Ts {
      constructor() {
        this.map = new WeakMap
      }
      setBuffer(ss, ws, Gs) {
        let us = this.map.get(ss);
        us || this.map.set(ss, us = new Map), us.set(ws, Gs)
      }
      getBuffer(ss, ws) {
        let Gs = this.map.get(ss);
        return Gs && Gs.get(ws)
      }
      set(ss, ws) {
        ss instanceof ys ? this.setBuffer(ss.context.buffer, ss.index, ws) : ss instanceof ms && this.map.set(ss.tree, ws)
      }
      get(ss) {
        return ss instanceof ys ? this.getBuffer(ss.context.buffer, ss.index) : ss instanceof ms ? this.map.get(ss.tree) : void 0
      }
      cursorSet(ss, ws) {
        ss.buffer ? this.setBuffer(ss.buffer.buffer, ss.index, ws) : this.map.set(ss.tree, ws)
      }
      cursorGet(ss) {
        return ss.buffer ? this.getBuffer(ss.buffer.buffer, ss.index) : this.map.get(ss.tree)
      }
    }
    class hs {
      constructor(ss, ws, Gs, us) {
        let ns = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          cs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.from = ss, this.to = ws, this.tree = Gs, this.offset = us, this.open = (ns ? 1 : 0) | (cs ? 2 : 0)
      }
      get openStart() {
        return (1 & this.open) > 0
      }
      get openEnd() {
        return (2 & this.open) > 0
      }
      static addTree(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          us = [new hs(0, ss.length, ss, 0, !1, Gs)];
        for (let ns of ws) ns.to > ss.length && us.push(ns);
        return us
      }
      static applyChanges(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 128;
        if (!ws.length) return ss;
        let us = [],
          ns = 1,
          cs = ss.length ? ss[0] : null;
        for (let Es = 0, Ks = 0, bs = 0;; Es++) {
          let os = Es < ws.length ? ws[Es] : null,
            Zs = os ? os.fromA : 1e9;
          if (Zs - Ks >= Gs)
            for (; cs && cs.from < Zs;) {
              let ws = cs;
              if (Ks >= ws.from || Zs <= ws.to || bs) {
                let ss = Math.max(ws.from, Ks) - bs,
                  Gs = Math.min(ws.to, Zs) - bs;
                ws = ss >= Gs ? null : new hs(ss, Gs, ws.tree, ws.offset + bs, Es > 0, !!os)
              }
              if (ws && us.push(ws), cs.to > Zs) break;
              cs = ns < ss.length ? ss[ns++] : null
            }
          if (!os) break;
          Ks = os.toA, bs = os.toA - os.toB
        }
        return us
      }
    }
    class Ss {
      startParse(ss, ws, Gs) {
        return "string" == typeof ss && (ss = new ts(ss)), Gs = Gs ? Gs.length ? Gs.map((ss => new cs(ss.from, ss.to))) : [new cs(0, 0)] : [new cs(0, ss.length)], this.createParse(ss, ws || [], Gs)
      }
      parse(ss, ws, Gs) {
        let us = this.startParse(ss, ws, Gs);
        for (;;) {
          let ss = us.advance();
          if (ss) return ss
        }
      }
    }
    class ts {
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
      read(ss, ws) {
        return this.string.slice(ss, ws)
      }
    }
    new Es({
      perNode: !0
    })
  },
  57081: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Ps,
      d: () => bs,
      e: () => Us,
      g: () => es
    });
    var us = Gs(57079);
    let ns = 0;
    class cs {
      constructor(ss, ws, Gs, us) {
        this.name = ss, this.set = ws, this.base = Gs, this.modified = us, this.id = ns++
      }
      toString() {
        let {
          name: ss
        } = this;
        for (let ws of this.modified) ws.name && (ss = `${ws.name}(${ss})`);
        return ss
      }
      static define(ss, ws) {
        let Gs = "string" == typeof ss ? ss : "?";
        if (ss instanceof cs && (ws = ss), null === ws || void 0 === ws ? void 0 : ws.base) throw new Error("Can not derive from a modified tag");
        let us = new cs(Gs, [], null, []);
        if (us.set.push(us), ws)
          for (let ns of ws.set) us.set.push(ns);
        return us
      }
      static defineModifier(ss) {
        let ws = new Ks(ss);
        return ss => ss.modified.indexOf(ws) > -1 ? ss : Ks.get(ss.base || ss, ss.modified.concat(ws).sort(((ss, ws) => ss.id - ws.id)))
      }
    }
    let Es = 0;
    class Ks {
      constructor(ss) {
        this.name = ss, this.instances = [], this.id = Es++
      }
      static get(ss, ws) {
        if (!ws.length) return ss;
        let Gs = ws[0].instances.find((Gs => {
          return Gs.base == ss && (us = ws, ns = Gs.modified, us.length == ns.length && us.every(((ss, ws) => ss == ns[ws])));
          var us, ns
        }));
        if (Gs) return Gs;
        let us = [],
          ns = new cs(ss.name, us, ss, ws);
        for (let cs of ws) cs.instances.push(ns);
        let Es = function(ss) {
          let ws = [
            []
          ];
          for (let Gs = 0; Gs < ss.length; Gs++)
            for (let us = 0, ns = ws.length; us < ns; us++) ws.push(ws[us].concat(ss[Gs]));
          return ws.sort(((ss, ws) => ws.length - ss.length))
        }(ws);
        for (let cs of ss.set)
          if (!cs.modified.length)
            for (let ss of Es) us.push(Ks.get(cs, ss));
        return ns
      }
    }

    function bs(ss) {
      let ws = Object.create(null);
      for (let Gs in ss) {
        let us = ss[Gs];
        Array.isArray(us) || (us = [us]);
        for (let ss of Gs.split(" "))
          if (ss) {
            let Gs = [],
              ns = 2,
              cs = ss;
            for (let ws = 0;;) {
              if ("..." == cs && ws > 0 && ws + 3 == ss.length) {
                ns = 1;
                break
              }
              let us = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(cs);
              if (!us) throw new RangeError("Invalid path: " + ss);
              if (Gs.push("*" == us[0] ? "" : '"' == us[0][0] ? JSON.parse(us[0]) : us[0]), ws += us[0].length, ws == ss.length) break;
              let Es = ss[ws++];
              if (ws == ss.length && "!" == Es) {
                ns = 0;
                break
              }
              if ("/" != Es) throw new RangeError("Invalid path: " + ss);
              cs = ss.slice(ws)
            }
            let Es = Gs.length - 1,
              Ks = Gs[Es];
            if (!Ks) throw new RangeError("Invalid path: " + ss);
            let bs = new Zs(us, ns, Es > 0 ? Gs.slice(0, Es) : null);
            ws[Ks] = bs.sort(ws[Ks])
          }
      }
      return os.add(ws)
    }
    const os = new us.g({
      combine(ss, ws) {
        let Gs, us, ns;
        for (; ss || ws;) {
          if (!ss || ws && ss.depth >= ws.depth ? (ns = ws, ws = ws.next) : (ns = ss, ss = ss.next), Gs && Gs.mode == ns.mode && !ns.context && !Gs.context) continue;
          let cs = new Zs(ns.tags, ns.mode, ns.context);
          Gs ? Gs.next = cs : us = cs, Gs = cs
        }
        return us
      }
    });
    class Zs {
      constructor(ss, ws, Gs, us) {
        this.tags = ss, this.mode = ws, this.context = Gs, this.next = us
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

    function Us(ss, ws) {
      let Gs = Object.create(null);
      for (let cs of ss)
        if (Array.isArray(cs.tag))
          for (let ss of cs.tag) Gs[ss.id] = cs.class;
        else Gs[cs.tag.id] = cs.class;
      let {
        scope: us,
        all: ns = null
      } = ws || {};
      return {
        style: ss => {
          let ws = ns;
          for (let us of ss)
            for (let ss of us.set) {
              let us = Gs[ss.id];
              if (us) {
                ws = ws ? ws + " " + us : us;
                break
              }
            }
          return ws
        },
        scope: us
      }
    }

    function Ps(ss, ws, Gs) {
      let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ss.length,
        cs = new xs(us, Array.isArray(ws) ? ws : [ws], Gs);
      cs.highlightRange(ss.cursor(), us, ns, "", cs.highlighters), cs.flush(ns)
    }
    Zs.empty = new Zs([], 2, null);
    class xs {
      constructor(ss, ws, Gs) {
        this.at = ss, this.highlighters = ws, this.span = Gs, this.class = ""
      }
      startSpan(ss, ws) {
        ws != this.class && (this.flush(ss), ss > this.at && (this.at = ss), this.class = ws)
      }
      flush(ss) {
        ss > this.at && this.class && this.span(this.at, ss, this.class)
      }
      highlightRange(ss, ws, Gs, ns, cs) {
        let {
          type: Es,
          from: Ks,
          to: bs
        } = ss;
        if (Ks >= Gs || bs <= ws) return;
        Es.isTop && (cs = this.highlighters.filter((ss => !ss.scope || ss.scope(Es))));
        let Us = ns,
          Ps = function(ss) {
            let ws = ss.type.prop(os);
            for (; ws && ws.context && !ss.matchContext(ws.context);) ws = ws.next;
            return ws || null
          }(ss) || Zs.empty,
          xs = function(ss, ws) {
            let Gs = null;
            for (let us of ss) {
              let ss = us.style(ws);
              ss && (Gs = Gs ? Gs + " " + ss : ss)
            }
            return Gs
          }(cs, Ps.tags);
        if (xs && (Us && (Us += " "), Us += xs, 1 == Ps.mode && (ns += (ns ? " " : "") + xs)), this.startSpan(Math.max(ws, Ks), Us), Ps.opaque) return;
        let qs = ss.tree && ss.tree.prop(us.g.mounted);
        if (qs && qs.overlay) {
          let us = ss.node.enter(qs.overlay[0].from + Ks, 1),
            Es = this.highlighters.filter((ss => !ss.scope || ss.scope(qs.tree.type))),
            os = ss.firstChild();
          for (let Zs = 0, Ps = Ks;; Zs++) {
            let xs = Zs < qs.overlay.length ? qs.overlay[Zs] : null,
              ks = xs ? xs.from + Ks : bs,
              Qs = Math.max(ws, Ps),
              Ms = Math.min(Gs, ks);
            if (Qs < Ms && os)
              for (; ss.from < Ms && (this.highlightRange(ss, Qs, Ms, ns, cs), this.startSpan(Math.min(Ms, ss.to), Us), !(ss.to >= ks) && ss.nextSibling()););
            if (!xs || ks > Gs) break;
            Ps = xs.to + Ks, Ps > ws && (this.highlightRange(us.cursor(), Math.max(ws, xs.from + Ks), Math.min(Gs, Ps), "", Es), this.startSpan(Math.min(Gs, Ps), Us))
          }
          os && ss.parent()
        } else if (ss.firstChild()) {
          qs && (ns = "");
          do {
            if (!(ss.to <= ws)) {
              if (ss.from >= Gs) break;
              this.highlightRange(ss, ws, Gs, ns, cs), this.startSpan(Math.min(Gs, ss.to), Us)
            }
          } while (ss.nextSibling());
          ss.parent()
        }
      }
    }
    const qs = cs.define,
      ks = qs(),
      Qs = qs(),
      Ms = qs(Qs),
      ls = qs(Qs),
      Cs = qs(),
      ms = qs(Cs),
      gs = qs(Cs),
      rs = qs(),
      Ds = qs(rs),
      ys = qs(),
      Fs = qs(),
      zs = qs(),
      Os = qs(zs),
      Is = qs(),
      es = {
        comment: ks,
        lineComment: qs(ks),
        blockComment: qs(ks),
        docComment: qs(ks),
        name: Qs,
        variableName: qs(Qs),
        typeName: Ms,
        tagName: qs(Ms),
        propertyName: ls,
        attributeName: qs(ls),
        className: qs(Qs),
        labelName: qs(Qs),
        namespace: qs(Qs),
        macroName: qs(Qs),
        literal: Cs,
        string: ms,
        docString: qs(ms),
        character: qs(ms),
        attributeValue: qs(ms),
        number: gs,
        integer: qs(gs),
        float: qs(gs),
        bool: qs(Cs),
        regexp: qs(Cs),
        escape: qs(Cs),
        color: qs(Cs),
        url: qs(Cs),
        keyword: ys,
        self: qs(ys),
        null: qs(ys),
        atom: qs(ys),
        unit: qs(ys),
        modifier: qs(ys),
        operatorKeyword: qs(ys),
        controlKeyword: qs(ys),
        definitionKeyword: qs(ys),
        moduleKeyword: qs(ys),
        operator: Fs,
        derefOperator: qs(Fs),
        arithmeticOperator: qs(Fs),
        logicOperator: qs(Fs),
        bitwiseOperator: qs(Fs),
        compareOperator: qs(Fs),
        updateOperator: qs(Fs),
        definitionOperator: qs(Fs),
        typeOperator: qs(Fs),
        controlOperator: qs(Fs),
        punctuation: zs,
        separator: qs(zs),
        bracket: Os,
        angleBracket: qs(Os),
        squareBracket: qs(Os),
        paren: qs(Os),
        brace: qs(Os),
        content: rs,
        heading: Ds,
        heading1: qs(Ds),
        heading2: qs(Ds),
        heading3: qs(Ds),
        heading4: qs(Ds),
        heading5: qs(Ds),
        heading6: qs(Ds),
        contentSeparator: qs(rs),
        list: qs(rs),
        quote: qs(rs),
        emphasis: qs(rs),
        strong: qs(rs),
        link: qs(rs),
        monospace: qs(rs),
        strikethrough: qs(rs),
        inserted: qs(),
        deleted: qs(),
        changed: qs(),
        invalid: qs(),
        meta: Is,
        documentMeta: qs(Is),
        annotation: qs(Is),
        processingInstruction: qs(Is),
        definition: cs.defineModifier("definition"),
        constant: cs.defineModifier("constant"),
        function: cs.defineModifier("function"),
        standard: cs.defineModifier("standard"),
        local: cs.defineModifier("local"),
        special: cs.defineModifier("special")
      };
    for (let Bs in es) {
      let ss = es[Bs];
      ss instanceof cs && (ss.name = Bs)
    }
    Us([{
      tag: es.link,
      class: "tok-link"
    }, {
      tag: es.heading,
      class: "tok-heading"
    }, {
      tag: es.emphasis,
      class: "tok-emphasis"
    }, {
      tag: es.strong,
      class: "tok-strong"
    }, {
      tag: es.keyword,
      class: "tok-keyword"
    }, {
      tag: es.atom,
      class: "tok-atom"
    }, {
      tag: es.bool,
      class: "tok-bool"
    }, {
      tag: es.url,
      class: "tok-url"
    }, {
      tag: es.labelName,
      class: "tok-labelName"
    }, {
      tag: es.inserted,
      class: "tok-inserted"
    }, {
      tag: es.deleted,
      class: "tok-deleted"
    }, {
      tag: es.literal,
      class: "tok-literal"
    }, {
      tag: es.string,
      class: "tok-string"
    }, {
      tag: es.number,
      class: "tok-number"
    }, {
      tag: [es.regexp, es.escape, es.special(es.string)],
      class: "tok-string2"
    }, {
      tag: es.variableName,
      class: "tok-variableName"
    }, {
      tag: es.local(es.variableName),
      class: "tok-variableName tok-local"
    }, {
      tag: es.definition(es.variableName),
      class: "tok-variableName tok-definition"
    }, {
      tag: es.special(es.variableName),
      class: "tok-variableName2"
    }, {
      tag: es.definition(es.propertyName),
      class: "tok-propertyName tok-definition"
    }, {
      tag: es.typeName,
      class: "tok-typeName"
    }, {
      tag: es.namespace,
      class: "tok-namespace"
    }, {
      tag: es.className,
      class: "tok-className"
    }, {
      tag: es.macroName,
      class: "tok-macroName"
    }, {
      tag: es.propertyName,
      class: "tok-propertyName"
    }, {
      tag: es.operator,
      class: "tok-operator"
    }, {
      tag: es.comment,
      class: "tok-comment"
    }, {
      tag: es.meta,
      class: "tok-meta"
    }, {
      tag: es.invalid,
      class: "tok-invalid"
    }, {
      tag: es.punctuation,
      class: "tok-punctuation"
    }])
  },
  57093: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Ks.g,
      d: () => Es.t,
      g: () => Es.C,
      h: () => Es.G,
      i: () => Ks.o,
      k: () => yG,
      n: () => Ks.S,
      o: () => Ks.ob
    });
    var us = Gs(1643),
      ns = Gs(1638),
      cs = Gs(67),
      Es = Gs(57041),
      Ks = Gs(57050),
      bs = Gs(57070),
      os = Gs(57079);

    function Zs(ss, ws) {
      return Gs => {
        let {
          state: us,
          dispatch: ns
        } = Gs;
        if (us.readOnly) return !1;
        let cs = ss(ws, us);
        return !!cs && (ns(us.update(cs)), !0)
      }
    }
    const Us = Zs(Ms, 0),
      Ps = Zs(Qs, 0),
      xs = Zs(((ss, ws) => Qs(ss, ws, function(ss) {
        let ws = [];
        for (let Gs of ss.selection.Sq) {
          let us = ss.doc.lineAt(Gs.from),
            ns = Gs.to <= us.to ? us : ss.doc.lineAt(Gs.to);
          ns.from > us.from && ns.from == Gs.to && (ns = Gs.to == us.to + 1 ? us : ss.doc.lineAt(Gs.to - 1));
          let cs = ws.length - 1;
          cs >= 0 && ws[cs].to > us.from ? ws[cs].to = ns.to : ws.push({
            from: us.from + /^\s*/.exec(us.text)[0].length,
            to: ns.to
          })
        }
        return ws
      }(ws))), 0);

    function qs(ss, ws) {
      let Gs = ss.languageDataAt("commentTokens", ws, 1);
      return Gs.length ? Gs[0] : {}
    }
    const ks = 50;

    function Qs(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ws.selection.Sq,
        us = Gs.map((ss => qs(ws, ss.from).block));
      if (!us.every((ss => ss))) return null;
      let ns = Gs.map(((ss, Gs) => function(ss, ws, Gs, us) {
        let ns, cs, {
            open: Es,
            close: Ks
          } = ws,
          bs = ss.sliceDoc(Gs - ks, Gs),
          os = ss.sliceDoc(us, us + ks),
          Zs = /\s*$/.exec(bs)[0].length,
          Us = /^\s*/.exec(os)[0].length,
          Ps = bs.length - Zs;
        if (bs.slice(Ps - Es.length, Ps) == Es && os.slice(Us, Us + Ks.length) == Ks) return {
          open: {
            pos: Gs - Zs,
            margin: Zs && 1
          },
          close: {
            pos: us + Us,
            margin: Us && 1
          }
        };
        us - Gs <= 2 * ks ? ns = cs = ss.sliceDoc(Gs, us) : (ns = ss.sliceDoc(Gs, Gs + ks), cs = ss.sliceDoc(us - ks, us));
        let xs = /^\s*/.exec(ns)[0].length,
          qs = /\s*$/.exec(cs)[0].length,
          Qs = cs.length - qs - Ks.length;
        return ns.slice(xs, xs + Es.length) == Es && cs.slice(Qs, Qs + Ks.length) == Ks ? {
          open: {
            pos: Gs + xs + Es.length,
            margin: /\s/.test(ns.charAt(xs + Es.length)) ? 1 : 0
          },
          close: {
            pos: us - qs - Ks.length,
            margin: /\s/.test(cs.charAt(Qs - 1)) ? 1 : 0
          }
        } : null
      }(ws, us[Gs], ss.from, ss.to)));
      if (2 != ss && !ns.every((ss => ss))) return {
        changes: ws.changes(Gs.map(((ss, ws) => ns[ws] ? [] : [{
          from: ss.from,
          insert: us[ws].open + " "
        }, {
          from: ss.to,
          insert: " " + us[ws].close
        }])))
      };
      if (1 != ss && ns.some((ss => ss))) {
        let ss = [];
        for (let ws, Gs = 0; Gs < ns.length; Gs++)
          if (ws = ns[Gs]) {
            let ns = us[Gs],
              {
                open: cs,
                close: Es
              } = ws;
            ss.push({
              from: cs.pos - ns.open.length,
              to: cs.pos + cs.margin
            }, {
              from: Es.pos - Es.margin,
              to: Es.pos + ns.close.length
            })
          } return {
          changes: ss
        }
      }
      return null
    }

    function Ms(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ws.selection.Sq,
        us = [],
        ns = -1;
      ss: for (let {
          from: cs,
          to: Es
        }
        of Gs) {
        let ss, Gs = us.length,
          Ks = 1e9;
        for (let bs = cs; bs <= Es;) {
          let Gs = ws.doc.lineAt(bs);
          if (void 0 == ss && (ss = qs(ws, Gs.from).line, !ss)) continue ss;
          if (Gs.from > ns && (cs == Es || Es > Gs.from)) {
            ns = Gs.from;
            let ws = /^\s*/.exec(Gs.text)[0].length,
              cs = ws == Gs.length,
              Es = Gs.text.slice(ws, ws + ss.length) == ss ? ws : -1;
            ws < Gs.text.length && ws < Ks && (Ks = ws), us.push({
              line: Gs,
              comment: Es,
              token: ss,
              indent: ws,
              empty: cs,
              single: !1
            })
          }
          bs = Gs.to + 1
        }
        if (Ks < 1e9)
          for (let ws = Gs; ws < us.length; ws++) us[ws].indent < us[ws].line.text.length && (us[ws].indent = Ks);
        us.length == Gs + 1 && (us[Gs].single = !0)
      }
      if (2 != ss && us.some((ss => ss.comment < 0 && (!ss.empty || ss.single)))) {
        let ss = [];
        for (let {
            line: ws,
            token: ns,
            indent: cs,
            empty: Es,
            single: Ks
          }
          of us) !Ks && Es || ss.push({
          from: ws.from + cs,
          insert: ns + " "
        });
        let Gs = ws.changes(ss);
        return {
          changes: Gs,
          selection: ws.selection.map(Gs, 1)
        }
      }
      if (1 != ss && us.some((ss => ss.comment >= 0))) {
        let ss = [];
        for (let {
            line: ws,
            comment: Gs,
            token: ns
          }
          of us)
          if (Gs >= 0) {
            let us = ws.from + Gs,
              cs = us + ns.length;
            " " == ws.text[cs - ws.from] && cs++, ss.push({
              from: us,
              to: cs
            })
          } return {
          changes: ss
        }
      }
      return null
    }
    const ls = Es.d.define(),
      Cs = Es.d.define(),
      ms = Es.q.define(),
      gs = Es.q.define({
        combine: ss => (0, Es.W)(ss, {
          minDepth: 100,
          newGroupDelay: 500,
          joinToEvent: (ss, ws) => ws
        }, {
          minDepth: Math.max,
          newGroupDelay: Math.min,
          joinToEvent: (ss, ws) => (Gs, us) => ss(Gs, us) || ws(Gs, us)
        })
      }),
      rs = Es.G.define({
        create: () => Vs.empty,
        update(ss, ws) {
          let Gs = ws.state.facet(gs),
            us = ws.annotation(ls);
          if (us) {
            let ns = Is.fromTransaction(ws, us.selection),
              cs = us.side,
              Es = 0 == cs ? ss.undone : ss.done;
            return Es = ns ? es(Es, Es.length, Gs.minDepth, ns) : hs(Es, ws.startState.selection), new Vs(0 == cs ? us.rest : Es, 0 == cs ? Es : us.rest)
          }
          let ns = ws.annotation(Cs);
          if ("full" != ns && "before" != ns || (ss = ss.isolate()), !1 === ws.annotation(Es.L.addToHistory)) return ws.changes.empty ? ss : ss.addMapping(ws.changes.desc);
          let cs = Is.fromTransaction(ws),
            Ks = ws.annotation(Es.L.time),
            bs = ws.annotation(Es.L.userEvent);
          return cs ? ss = ss.addChanges(cs, Ks, bs, Gs, ws) : ws.selection && (ss = ss.addSelection(ws.startState.selection, Ks, bs, Gs.newGroupDelay)), "full" != ns && "after" != ns || (ss = ss.isolate()), ss
        },
        toJSON: ss => ({
          done: ss.done.map((ss => ss.toJSON())),
          undone: ss.undone.map((ss => ss.toJSON()))
        }),
        fromJSON: ss => new Vs(ss.done.map(Is.fromJSON), ss.undone.map(Is.fromJSON))
      });

    function Ds(ss, ws) {
      return function(Gs) {
        let {
          state: us,
          dispatch: ns
        } = Gs;
        if (!ws && us.readOnly) return !1;
        let cs = us.field(rs, !1);
        if (!cs) return !1;
        let Es = cs.pop(ss, us, ws);
        return !!Es && (ns(Es), !0)
      }
    }
    const ys = Ds(0, !1),
      Fs = Ds(1, !1),
      zs = Ds(0, !0),
      Os = Ds(1, !0);
    class Is {
      constructor(ss, ws, Gs, us, ns) {
        this.changes = ss, this.effects = ws, this.mapped = Gs, this.startSelection = us, this.selectionsAfter = ns
      }
      setSelAfter(ss) {
        return new Is(this.changes, this.effects, this.mapped, this.startSelection, ss)
      }
      toJSON() {
        var ss, ws, Gs;
        return {
          changes: null === (ss = this.changes) || void 0 === ss ? void 0 : ss.toJSON(),
          mapped: null === (ws = this.mapped) || void 0 === ws ? void 0 : ws.toJSON(),
          startSelection: null === (Gs = this.startSelection) || void 0 === Gs ? void 0 : Gs.toJSON(),
          selectionsAfter: this.selectionsAfter.map((ss => ss.toJSON()))
        }
      }
      static fromJSON(ss) {
        return new Is(ss.changes && Es.ChangeSet.fromJSON(ss.changes), [], ss.mapped && Es.e.fromJSON(ss.mapped), ss.startSelection && Es.k.fromJSON(ss.startSelection), ss.selectionsAfter.map(Es.k.fromJSON))
      }
      static fromTransaction(ss, ws) {
        let Gs = Hs;
        for (let us of ss.startState.facet(ms)) {
          let ws = us(ss);
          ws.length && (Gs = Gs.concat(ws))
        }
        return !Gs.length && ss.changes.empty ? null : new Is(ss.changes.invert(ss.startState.doc), Gs, void 0, ws || ss.startState.selection, Hs)
      }
      static selection(ss) {
        return new Is(void 0, Hs, void 0, void 0, ss)
      }
    }

    function es(ss, ws, Gs, us) {
      let ns = ws + 1 > Gs + 20 ? ws - Gs - 1 : 0,
        cs = ss.slice(ns, ws);
      return cs.push(us), cs
    }

    function Bs(ss, ws) {
      return ss.length ? ws.length ? ss.concat(ws) : ss : ws
    }
    const Hs = [],
      Ts = 200;

    function hs(ss, ws) {
      if (ss.length) {
        let Gs = ss[ss.length - 1],
          us = Gs.selectionsAfter.slice(Math.max(0, Gs.selectionsAfter.length - Ts));
        return us.length && us[us.length - 1].eq(ws) ? ss : (us.push(ws), es(ss, ss.length - 1, 1e9, Gs.setSelAfter(us)))
      }
      return [Is.selection([ws])]
    }

    function Ss(ss) {
      let ws = ss[ss.length - 1],
        Gs = ss.slice();
      return Gs[ss.length - 1] = ws.setSelAfter(ws.selectionsAfter.slice(0, ws.selectionsAfter.length - 1)), Gs
    }

    function ts(ss, ws) {
      if (!ss.length) return ss;
      let Gs = ss.length,
        us = Hs;
      for (; Gs;) {
        let ns = Rs(ss[Gs - 1], ws, us);
        if (ns.changes && !ns.changes.empty || ns.effects.length) {
          let ws = ss.slice(0, Gs);
          return ws[Gs - 1] = ns, ws
        }
        ws = ns.mapped, Gs--, us = ns.selectionsAfter
      }
      return us.length ? [Is.selection(us)] : Hs
    }

    function Rs(ss, ws, Gs) {
      let us = Bs(ss.selectionsAfter.length ? ss.selectionsAfter.map((ss => ss.map(ws))) : Hs, Gs);
      if (!ss.changes) return Is.selection(us);
      let ns = ss.changes.map(ws),
        cs = ws.mapDesc(ss.changes, !0),
        Ks = ss.mapped ? ss.mapped.composeDesc(cs) : cs;
      return new Is(ns, Es.C.mapEffects(ss.effects, ws), Ks, ss.startSelection.map(cs), us)
    }
    const Ws = /^(input\.type|delete)($|\.)/;
    class Vs {
      constructor(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
        this.done = ss, this.undone = ws, this.prevTime = Gs, this.prevUserEvent = us
      }
      isolate() {
        return this.prevTime ? new Vs(this.done, this.undone) : this
      }
      addChanges(ss, ws, Gs, us, ns) {
        let cs = this.done,
          Ks = cs[cs.length - 1];
        return cs = Ks && Ks.changes && !Ks.changes.empty && ss.changes && (!Gs || Ws.test(Gs)) && (!Ks.selectionsAfter.length && ws - this.prevTime < us.newGroupDelay && us.joinToEvent(ns, function(ss, ws) {
          let Gs = [],
            us = !1;
          return ss.iterChangedRanges(((ss, ws) => Gs.push(ss, ws))), ws.iterChangedRanges(((ss, ws, ns, cs) => {
            for (let Es = 0; Es < Gs.length;) {
              let ss = Gs[Es++],
                ws = Gs[Es++];
              cs >= ss && ns <= ws && (us = !0)
            }
          })), us
        }(Ks.changes, ss.changes)) || "input.type.compose" == Gs) ? es(cs, cs.length - 1, us.minDepth, new Is(ss.changes.compose(Ks.changes), Bs(Es.C.mapEffects(ss.effects, Ks.changes), Ks.effects), Ks.mapped, Ks.startSelection, Hs)) : es(cs, cs.length, us.minDepth, ss), new Vs(cs, Hs, ws, Gs)
      }
      addSelection(ss, ws, Gs, us) {
        let ns = this.done.length ? this.done[this.done.length - 1].selectionsAfter : Hs;
        return ns.length > 0 && ws - this.prevTime < us && Gs == this.prevUserEvent && Gs && /^select($|\.)/.test(Gs) && (cs = ns[ns.length - 1], Es = ss, cs.Sq.length == Es.Sq.length && 0 === cs.Sq.filter(((ss, ws) => ss.empty != Es.Sq[ws].empty)).length) ? this : new Vs(hs(this.done, ss), this.undone, ws, Gs);
        var cs, Es
      }
      addMapping(ss) {
        return new Vs(ts(this.done, ss), ts(this.undone, ss), this.prevTime, this.prevUserEvent)
      }
      pop(ss, ws, Gs) {
        let us = 0 == ss ? this.done : this.undone;
        if (0 == us.length) return null;
        let ns = us[us.length - 1],
          cs = ns.selectionsAfter[0] || (ns.startSelection ? ns.startSelection.map(ns.changes.invertedDesc, 1) : ws.selection);
        if (Gs && ns.selectionsAfter.length) return ws.update({
          selection: ns.selectionsAfter[ns.selectionsAfter.length - 1],
          annotations: ls.of({
            side: ss,
            rest: Ss(us),
            selection: cs
          }),
          userEvent: 0 == ss ? "select.undo" : "select.redo",
          scrollIntoView: !0
        });
        if (ns.changes) {
          let Gs = 1 == us.length ? Hs : us.slice(0, us.length - 1);
          return ns.mapped && (Gs = ts(Gs, ns.mapped)), ws.update({
            changes: ns.changes,
            selection: ns.startSelection,
            effects: ns.effects,
            annotations: ls.of({
              side: ss,
              rest: Gs,
              selection: cs
            }),
            filter: !1,
            userEvent: 0 == ss ? "undo" : "redo",
            scrollIntoView: !0
          })
        }
        return null
      }
    }
    Vs.empty = new Vs(Hs, Hs);
    const Ls = [{
      key: "Mod-z",
      run: ys,
      preventDefault: !0
    }, {
      key: "Mod-y",
      mac: "Mod-Shift-z",
      run: Fs,
      preventDefault: !0
    }, {
      linux: "Ctrl-Shift-z",
      run: Fs,
      preventDefault: !0
    }, {
      key: "Mod-u",
      run: zs,
      preventDefault: !0
    }, {
      key: "Alt-u",
      mac: "Mod-Shift-u",
      run: Os,
      preventDefault: !0
    }];

    function ps(ss, ws) {
      return Es.k.create(ss.Sq.map(ws), ss.mainIndex)
    }

    function vs(ss, ws) {
      return ss.update({
        selection: ws,
        scrollIntoView: !0,
        userEvent: "select"
      })
    }

    function Ys(ss, ws) {
      let {
        state: Gs,
        dispatch: us
      } = ss, ns = ps(Gs.selection, ws);
      return !ns.eq(Gs.selection, !0) && (us(vs(Gs, ns)), !0)
    }

    function as(ss, ws) {
      return Es.k.cursor(ws ? ss.to : ss.from)
    }

    function fs(ss, ws) {
      return Ys(ss, (Gs => Gs.empty ? ss.moveByChar(Gs, ws) : as(Gs, ws)))
    }

    function Ns(ss) {
      return ss.textDirectionAt(ss.state.selection.main.head) == Ks.e.LTR
    }
    const Xs = ss => fs(ss, !Ns(ss)),
      As = ss => fs(ss, Ns(ss));

    function ds(ss, ws) {
      return Ys(ss, (Gs => Gs.empty ? ss.moveByGroup(Gs, ws) : as(Gs, ws)))
    }
    "undefined" != typeof Intl && Intl.Segmenter;

    function is(ss, ws, Gs) {
      if (ws.type.prop(Gs)) return !0;
      let us = ws.to - ws.from;
      return us && (us > 2 || /[^\s,.;:]/.test(ss.sliceDoc(ws.from, ws.to))) || ws.firstChild
    }

    function sw(ss, ws, Gs) {
      let us, ns, cs = (0, bs.cb)(ss).resolveInner(ws.head),
        Ks = Gs ? os.g.closedBy : os.g.openedBy;
      for (let Es = ws.head;;) {
        let ws = Gs ? cs.childAfter(Es) : cs.childBefore(Es);
        if (!ws) break;
        is(ss, ws, Ks) ? cs = ws : Es = Gs ? ws.to : ws.from
      }
      return ns = cs.type.prop(Ks) && (us = Gs ? (0, bs.T)(ss, cs.from, 1) : (0, bs.T)(ss, cs.to, -1)) && us.matched ? Gs ? us.end.to : us.end.from : Gs ? cs.to : cs.from, Es.k.cursor(ns, Gs ? -1 : 1)
    }

    function ww(ss, ws) {
      return Ys(ss, (Gs => {
        if (!Gs.empty) return as(Gs, ws);
        let us = ss.moveVertically(Gs, ws);
        return us.head != Gs.head ? us : ss.moveToLineBoundary(Gs, ws)
      }))
    }
    const Gw = ss => ww(ss, !1),
      uw = ss => ww(ss, !0);

    function nw(ss) {
      let ws, Gs = ss.scrollDOM.clientHeight < ss.scrollDOM.scrollHeight - 2,
        us = 0,
        ns = 0;
      if (Gs) {
        for (let ws of ss.state.facet(Ks.g.scrollMargins)) {
          let Gs = ws(ss);
          (null === Gs || void 0 === Gs ? void 0 : Gs.top) && (us = Math.max(null === Gs || void 0 === Gs ? void 0 : Gs.top, us)), (null === Gs || void 0 === Gs ? void 0 : Gs.bottom) && (ns = Math.max(null === Gs || void 0 === Gs ? void 0 : Gs.bottom, ns))
        }
        ws = ss.scrollDOM.clientHeight - us - ns
      } else ws = (ss.dom.ownerDocument.defaultView || window).innerHeight;
      return {
        marginTop: us,
        marginBottom: ns,
        selfScroll: Gs,
        height: Math.max(ss.defaultLineHeight, ws - 5)
      }
    }

    function Ew(ss, ws) {
      let Gs, us = nw(ss),
        {
          state: ns
        } = ss,
        cs = ps(ns.selection, (Gs => Gs.empty ? ss.moveVertically(Gs, ws, us.height) : as(Gs, ws)));
      if (cs.eq(ns.selection)) return !1;
      if (us.selfScroll) {
        let ws = ss.coordsAtPos(ns.selection.main.head),
          Es = ss.scrollDOM.getBoundingClientRect(),
          bs = Es.top + us.marginTop,
          os = Es.bottom - us.marginBottom;
        ws && ws.top > bs && ws.bottom < os && (Gs = Ks.g.scrollIntoView(cs.main.head, {
          y: "start",
          yMargin: ws.top - bs
        }))
      }
      return ss.dispatch(vs(ns, cs), {
        effects: Gs
      }), !0
    }
    const Jw = ss => Ew(ss, !1),
      Kw = ss => Ew(ss, !0);

    function jw(ss, ws, Gs) {
      let us = ss.lineBlockAt(ws.head),
        ns = ss.moveToLineBoundary(ws, Gs);
      if (ns.head == ws.head && ns.head != (Gs ? us.to : us.from) && (ns = ss.moveToLineBoundary(ws, Gs, !1)), !Gs && ns.head == us.from && us.length) {
        let Gs = /^\s*/.exec(ss.state.sliceDoc(us.from, Math.min(us.from + 100, us.to)))[0].length;
        Gs && ws.head != us.from + Gs && (ns = Es.k.cursor(us.from + Gs))
      }
      return ns
    }

    function bw(ss, ws, Gs) {
      let us = !1,
        ns = ps(ss.selection, (ws => {
          let ns = (0, bs.T)(ss, ws.head, -1) || (0, bs.T)(ss, ws.head, 1) || ws.head > 0 && (0, bs.T)(ss, ws.head - 1, 1) || ws.head < ss.doc.length && (0, bs.T)(ss, ws.head + 1, -1);
          if (!ns || !ns.end) return ws;
          us = !0;
          let cs = ns.start.from == ws.head ? ns.end.to : ns.end.from;
          return Gs ? Es.k.range(ws.anchor, cs) : Es.k.cursor(cs)
        }));
      return !!us && (ws(vs(ss, ns)), !0)
    }

    function ow(ss, ws) {
      let Gs = ps(ss.state.selection, (ss => {
        let Gs = ws(ss);
        return Es.k.range(ss.anchor, Gs.head, Gs.goalColumn, Gs.bidiLevel || void 0, Gs.assoc)
      }));
      return !Gs.eq(ss.state.selection) && (ss.dispatch(vs(ss.state, Gs)), !0)
    }

    function Zw(ss, ws) {
      return ow(ss, (Gs => ss.moveByChar(Gs, ws)))
    }
    const Uw = ss => Zw(ss, !Ns(ss)),
      Pw = ss => Zw(ss, Ns(ss));

    function xw(ss, ws) {
      return ow(ss, (Gs => ss.moveByGroup(Gs, ws)))
    }

    function qw(ss, ws) {
      return ow(ss, (Gs => ss.moveVertically(Gs, ws)))
    }
    const kw = ss => qw(ss, !1),
      Qw = ss => qw(ss, !0);

    function Mw(ss, ws) {
      return ow(ss, (Gs => ss.moveVertically(Gs, ws, nw(ss).height)))
    }
    const lw = ss => Mw(ss, !1),
      Cw = ss => Mw(ss, !0),
      mw = ss => {
        let {
          state: ws,
          dispatch: Gs
        } = ss;
        return Gs(vs(ws, {
          anchor: 0
        })), !0
      },
      gw = ss => {
        let {
          state: ws,
          dispatch: Gs
        } = ss;
        return Gs(vs(ws, {
          anchor: ws.doc.length
        })), !0
      },
      rw = ss => {
        let {
          state: ws,
          dispatch: Gs
        } = ss;
        return Gs(vs(ws, {
          anchor: ws.selection.main.anchor,
          head: 0
        })), !0
      },
      Dw = ss => {
        let {
          state: ws,
          dispatch: Gs
        } = ss;
        return Gs(vs(ws, {
          anchor: ws.selection.main.anchor,
          head: ws.doc.length
        })), !0
      };

    function yw(ss, ws) {
      let {
        state: Gs
      } = ss, us = Gs.selection, ns = Gs.selection.Sq.slice();
      for (let cs of Gs.selection.Sq) {
        let us = Gs.doc.lineAt(cs.head);
        if (ws ? us.to < ss.state.doc.length : us.from > 0)
          for (let Gs = cs;;) {
            let cs = ss.moveVertically(Gs, ws);
            if (cs.head < us.from || cs.head > us.to) {
              ns.some((ss => ss.head == cs.head)) || ns.push(cs);
              break
            }
            if (cs.head == Gs.head) break;
            Gs = cs
          }
      }
      return ns.length != us.Sq.length && (ss.dispatch(vs(Gs, Es.k.create(ns, ns.length - 1))), !0)
    }

    function Fw(ss, ws) {
      if (ss.state.readOnly) return !1;
      let Gs = "delete.selection",
        {
          state: us
        } = ss,
        ns = us.changeByRange((us => {
          let {
            from: ns,
            to: cs
          } = us;
          if (ns == cs) {
            let Es = ws(us);
            Es < ns ? (Gs = "delete.backward", Es = zw(ss, Es, !1)) : Es > ns && (Gs = "delete.forward", Es = zw(ss, Es, !0)), ns = Math.min(ns, Es), cs = Math.max(cs, Es)
          } else ns = zw(ss, ns, !1), cs = zw(ss, cs, !0);
          return ns == cs ? {
            range: us
          } : {
            changes: {
              from: ns,
              to: cs
            },
            range: Es.k.cursor(ns, ns < us.head ? -1 : 1)
          }
        }));
      return !ns.changes.empty && (ss.dispatch(us.update(ns, {
        scrollIntoView: !0,
        userEvent: Gs,
        effects: "delete.selection" == Gs ? Ks.g.announce.of(us.phrase("Selection deleted")) : void 0
      })), !0)
    }

    function zw(ss, ws, Gs) {
      if (ss instanceof Ks.g)
        for (let us of ss.state.facet(Ks.g.atomicRanges).map((ws => ws(ss)))) us.between(ws, ws, ((ss, us) => {
          ss < ws && us > ws && (ws = Gs ? us : ss)
        }));
      return ws
    }
    const Ow = (ss, ws, Gs) => Fw(ss, (us => {
        let ns, cs, Ks = us.from,
          {
            state: os
          } = ss,
          Zs = os.doc.lineAt(Ks);
        if (Gs && !ws && Ks > Zs.from && Ks < Zs.from + 200 && !/[^ \t]/.test(ns = Zs.text.slice(0, Ks - Zs.from))) {
          if ("\t" == ns[ns.length - 1]) return Ks - 1;
          let ss = (0, Es.Z)(ns, os.tabSize) % (0, bs.J)(os) || (0, bs.J)(os);
          for (let ws = 0; ws < ss && " " == ns[ns.length - 1 - ws]; ws++) Ks--;
          cs = Ks
        } else cs = (0, Es.ab)(Zs.text, Ks - Zs.from, ws, ws) + Zs.from, cs == Ks && Zs.number != (ws ? os.doc.lines : 1) ? cs += ws ? 1 : -1 : !ws && /[\ufe00-\ufe0f]/.test(Zs.text.slice(cs - Zs.from, Ks - Zs.from)) && (cs = (0, Es.ab)(Zs.text, cs - Zs.from, !1, !1) + Zs.from);
        return cs
      })),
      Iw = ss => Ow(ss, !1, !0),
      ew = ss => Ow(ss, !0, !1),
      Bw = (ss, ws) => Fw(ss, (Gs => {
        let us = Gs.head,
          {
            state: ns
          } = ss,
          cs = ns.doc.lineAt(us),
          Ks = ns.charCategorizer(us);
        for (let ss = null;;) {
          if (us == (ws ? cs.to : cs.from)) {
            us == Gs.head && cs.number != (ws ? ns.doc.lines : 1) && (us += ws ? 1 : -1);
            break
          }
          let bs = (0, Es.ab)(cs.text, us - cs.from, ws) + cs.from,
            os = cs.text.slice(Math.min(us, bs) - cs.from, Math.max(us, bs) - cs.from),
            Zs = Ks(os);
          if (null != ss && Zs != ss) break;
          " " == os && us == Gs.head || (ss = Zs), us = bs
        }
        return us
      })),
      Hw = ss => Bw(ss, !1);

    function Tw(ss) {
      let ws = [],
        Gs = -1;
      for (let us of ss.selection.Sq) {
        let ns = ss.doc.lineAt(us.from),
          cs = ss.doc.lineAt(us.to);
        if (us.empty || us.to != cs.from || (cs = ss.doc.lineAt(us.to - 1)), Gs >= ns.number) {
          let ss = ws[ws.length - 1];
          ss.to = cs.to, ss.Sq.push(us)
        } else ws.push({
          from: ns.from,
          to: cs.to,
          Sq: [us]
        });
        Gs = cs.number + 1
      }
      return ws
    }

    function hw(ss, ws, Gs) {
      if (ss.readOnly) return !1;
      let us = [],
        ns = [];
      for (let cs of Tw(ss)) {
        if (Gs ? cs.to == ss.doc.length : 0 == cs.from) continue;
        let ws = ss.doc.lineAt(Gs ? cs.to + 1 : cs.from - 1),
          Ks = ws.length + 1;
        if (Gs) {
          us.push({
            from: cs.to,
            to: ws.to
          }, {
            from: cs.from,
            insert: ws.text + ss.lineBreak
          });
          for (let ws of cs.Sq) ns.push(Es.k.range(Math.min(ss.doc.length, ws.anchor + Ks), Math.min(ss.doc.length, ws.head + Ks)))
        } else {
          us.push({
            from: ws.from,
            to: cs.from
          }, {
            from: cs.to,
            insert: ss.lineBreak + ws.text
          });
          for (let ss of cs.Sq) ns.push(Es.k.range(ss.anchor - Ks, ss.head - Ks))
        }
      }
      return !!us.length && (ws(ss.update({
        changes: us,
        scrollIntoView: !0,
        selection: Es.k.create(ns, ss.selection.mainIndex),
        userEvent: "move.line"
      })), !0)
    }

    function Sw(ss, ws, Gs) {
      if (ss.readOnly) return !1;
      let us = [];
      for (let cs of Tw(ss)) Gs ? us.push({
        from: cs.from,
        insert: ss.doc.slice(cs.from, cs.to) + ss.lineBreak
      }) : us.push({
        from: cs.to,
        insert: ss.lineBreak + ss.doc.slice(cs.from, cs.to)
      });
      let ns = ss.changes(us);
      return ws(ss.update({
        changes: ns,
        selection: ss.selection.map(ns, Gs ? 1 : -1),
        scrollIntoView: !0,
        userEvent: "input.copyline"
      })), !0
    }
    const tw = Rw(!1);

    function Rw(ss) {
      return ws => {
        let {
          state: Gs,
          dispatch: us
        } = ws;
        if (Gs.readOnly) return !1;
        let ns = Gs.changeByRange((ws => {
          let {
            from: us,
            to: ns
          } = ws, cs = Gs.doc.lineAt(us), Ks = !ss && us == ns && function(ss, ws) {
            if (/\(\)|\[\]|\{\}/.test(ss.sliceDoc(ws - 1, ws + 1))) return {
              from: ws,
              to: ws
            };
            let Gs, us = (0, bs.cb)(ss).resolveInner(ws),
              ns = us.childBefore(ws),
              cs = us.childAfter(ws);
            return ns && cs && ns.to <= ws && cs.from >= ws && (Gs = ns.type.prop(os.g.closedBy)) && Gs.indexOf(cs.name) > -1 && ss.doc.lineAt(ns.to).from == ss.doc.lineAt(cs.from).from && !/\S/.test(ss.sliceDoc(ns.to, cs.from)) ? {
              from: ns.to,
              to: cs.from
            } : null
          }(Gs, us);
          ss && (us = ns = (ns <= cs.to ? cs : Gs.doc.lineAt(ns)).to);
          let Zs = new bs.f(Gs, {
              simulateBreak: us,
              simulateDoubleBreak: !!Ks
            }),
            Us = (0, bs.L)(Zs, us);
          for (null == Us && (Us = (0, Es.Z)(/^\s*/.exec(Gs.doc.lineAt(us).text)[0], Gs.tabSize)); ns < cs.to && /\s/.test(cs.text[ns - cs.from]);) ns++;
          Ks ? ({
            from: us,
            to: ns
          } = Ks) : us > cs.from && us < cs.from + 100 && !/\S/.test(cs.text.slice(0, us)) && (us = cs.from);
          let Ps = ["", (0, bs.R)(Gs, Us)];
          return Ks && Ps.push((0, bs.R)(Gs, Zs.lineIndent(cs.from, -1))), {
            changes: {
              from: us,
              to: ns,
              insert: Es.H.of(Ps)
            },
            range: Es.k.cursor(us + 1 + Ps[1].length)
          }
        }));
        return us(Gs.update(ns, {
          scrollIntoView: !0,
          userEvent: "input"
        })), !0
      }
    }

    function Ww(ss, ws) {
      let Gs = -1;
      return ss.changeByRange((us => {
        let ns = [];
        for (let Es = us.from; Es <= us.to;) {
          let cs = ss.doc.lineAt(Es);
          cs.number > Gs && (us.empty || us.to > cs.from) && (ws(cs, ns, us), Gs = cs.number), Es = cs.to + 1
        }
        let cs = ss.changes(ns);
        return {
          changes: ns,
          range: Es.k.range(cs.mapPos(us.anchor, 1), cs.mapPos(us.head, 1))
        }
      }))
    }
    const Vw = ss => {
        let {
          state: ws,
          dispatch: Gs
        } = ss;
        return !ws.readOnly && (Gs(ws.update(Ww(ws, ((ss, Gs) => {
          Gs.push({
            from: ss.from,
            insert: ws.facet(bs.S)
          })
        })), {
          userEvent: "input.indent"
        })), !0)
      },
      Lw = ss => {
        let {
          state: ws,
          dispatch: Gs
        } = ss;
        return !ws.readOnly && (Gs(ws.update(Ww(ws, ((ss, Gs) => {
          let us = /^\s*/.exec(ss.text)[0];
          if (!us) return;
          let ns = (0, Es.Z)(us, ws.tabSize),
            cs = 0,
            Ks = (0, bs.R)(ws, Math.max(0, ns - (0, bs.J)(ws)));
          for (; cs < us.length && cs < Ks.length && us.charCodeAt(cs) == Ks.charCodeAt(cs);) cs++;
          Gs.push({
            from: ss.from + cs,
            to: ss.from + us.length,
            insert: Ks.slice(cs)
          })
        })), {
          userEvent: "delete.dedent"
        })), !0)
      },
      pw = [{
        key: "Alt-ArrowLeft",
        mac: "Ctrl-ArrowLeft",
        run: ss => Ys(ss, (ws => sw(ss.state, ws, !Ns(ss)))),
        shift: ss => ow(ss, (ws => sw(ss.state, ws, !Ns(ss))))
      }, {
        key: "Alt-ArrowRight",
        mac: "Ctrl-ArrowRight",
        run: ss => Ys(ss, (ws => sw(ss.state, ws, Ns(ss)))),
        shift: ss => ow(ss, (ws => sw(ss.state, ws, Ns(ss))))
      }, {
        key: "Alt-ArrowUp",
        run: ss => {
          let {
            state: ws,
            dispatch: Gs
          } = ss;
          return hw(ws, Gs, !1)
        }
      }, {
        key: "Shift-Alt-ArrowUp",
        run: ss => {
          let {
            state: ws,
            dispatch: Gs
          } = ss;
          return Sw(ws, Gs, !1)
        }
      }, {
        key: "Alt-ArrowDown",
        run: ss => {
          let {
            state: ws,
            dispatch: Gs
          } = ss;
          return hw(ws, Gs, !0)
        }
      }, {
        key: "Shift-Alt-ArrowDown",
        run: ss => {
          let {
            state: ws,
            dispatch: Gs
          } = ss;
          return Sw(ws, Gs, !0)
        }
      }, {
        key: "Mod-Alt-ArrowUp",
        run: ss => yw(ss, !1)
      }, {
        key: "Mod-Alt-ArrowDown",
        run: ss => yw(ss, !0)
      }, {
        key: "Escape",
        run: ss => {
          let {
            state: ws,
            dispatch: Gs
          } = ss, us = ws.selection, ns = null;
          return us.Sq.length > 1 ? ns = Es.k.create([us.main]) : us.main.empty || (ns = Es.k.create([Es.k.cursor(us.main.head)])), !!ns && (Gs(vs(ws, ns)), !0)
        }
      }, {
        key: "Mod-Enter",
        run: Rw(!0)
      }, {
        key: "Alt-l",
        mac: "Ctrl-l",
        run: ss => {
          let {
            state: ws,
            dispatch: Gs
          } = ss, us = Tw(ws).map((ss => {
            let {
              from: Gs,
              to: us
            } = ss;
            return Es.k.range(Gs, Math.min(us + 1, ws.doc.length))
          }));
          return Gs(ws.update({
            selection: Es.k.create(us),
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Mod-i",
        run: ss => {
          let {
            state: ws,
            dispatch: Gs
          } = ss, us = ps(ws.selection, (ss => {
            let Gs = (0, bs.cb)(ws),
              us = Gs.resolveStack(ss.from, 1);
            if (ss.empty) {
              let ws = Gs.resolveStack(ss.from, -1);
              ws.node.from >= us.node.from && ws.node.to <= us.node.to && (us = ws)
            }
            for (let ws = us; ws; ws = ws.next) {
              let {
                node: Gs
              } = ws;
              if ((Gs.from < ss.from && Gs.to >= ss.to || Gs.to > ss.to && Gs.from <= ss.from) && ws.next) return Es.k.range(Gs.to, Gs.from)
            }
            return ss
          }));
          return !us.eq(ws.selection) && (Gs(vs(ws, us)), !0)
        },
        preventDefault: !0
      }, {
        key: "Mod-[",
        run: Lw
      }, {
        key: "Mod-]",
        run: Vw
      }, {
        key: "Mod-Alt-\\",
        run: ss => {
          let {
            state: ws,
            dispatch: Gs
          } = ss;
          if (ws.readOnly) return !1;
          let us = Object.create(null),
            ns = new bs.f(ws, {
              overrideIndentation: ss => {
                let ws = us[ss];
                return null == ws ? -1 : ws
              }
            }),
            cs = Ww(ws, ((ss, Gs, cs) => {
              let Es = (0, bs.L)(ns, ss.from);
              if (null == Es) return;
              /\S/.test(ss.text) || (Es = 0);
              let Ks = /^\s*/.exec(ss.text)[0],
                os = (0, bs.R)(ws, Es);
              (Ks != os || cs.from < ss.from + Ks.length) && (us[ss.from] = Es, Gs.push({
                from: ss.from,
                to: ss.from + Ks.length,
                insert: os
              }))
            }));
          return cs.changes.empty || Gs(ws.update(cs, {
            userEvent: "indent"
          })), !0
        }
      }, {
        key: "Shift-Mod-k",
        run: ss => {
          if (ss.state.readOnly) return !1;
          let {
            state: ws
          } = ss, Gs = ws.changes(Tw(ws).map((ss => {
            let {
              from: Gs,
              to: us
            } = ss;
            return Gs > 0 ? Gs-- : us < ws.doc.length && us++, {
              from: Gs,
              to: us
            }
          }))), us = ps(ws.selection, (ws => {
            let Gs;
            if (ss.lineWrapping) {
              let us = ss.lineBlockAt(ws.head),
                ns = ss.coordsAtPos(ws.head, ws.assoc || 1);
              ns && (Gs = us.bottom + ss.documentTop - ns.bottom + ss.defaultLineHeight / 2)
            }
            return ss.moveVertically(ws, !0, Gs)
          })).map(Gs);
          return ss.dispatch({
            changes: Gs,
            selection: us,
            scrollIntoView: !0,
            userEvent: "delete.line"
          }), !0
        }
      }, {
        key: "Shift-Mod-\\",
        run: ss => {
          let {
            state: ws,
            dispatch: Gs
          } = ss;
          return bw(ws, Gs, !1)
        }
      }, {
        key: "Mod-/",
        run: ss => {
          let {
            state: ws
          } = ss, Gs = ws.doc.lineAt(ws.selection.main.from), us = qs(ss.state, Gs.from);
          return us.line ? Us(ss) : !!us.block && xs(ss)
        }
      }, {
        key: "Alt-A",
        run: Ps
      }, {
        key: "Ctrl-m",
        mac: "Shift-Alt-m",
        run: ss => (ss.setTabFocusMode(), !0)
      }].concat([{
        key: "ArrowLeft",
        run: Xs,
        shift: Uw,
        preventDefault: !0
      }, {
        key: "Mod-ArrowLeft",
        mac: "Alt-ArrowLeft",
        run: ss => ds(ss, !Ns(ss)),
        shift: ss => xw(ss, !Ns(ss)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowLeft",
        run: ss => Ys(ss, (ws => jw(ss, ws, !Ns(ss)))),
        shift: ss => ow(ss, (ws => jw(ss, ws, !Ns(ss)))),
        preventDefault: !0
      }, {
        key: "ArrowRight",
        run: As,
        shift: Pw,
        preventDefault: !0
      }, {
        key: "Mod-ArrowRight",
        mac: "Alt-ArrowRight",
        run: ss => ds(ss, Ns(ss)),
        shift: ss => xw(ss, Ns(ss)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowRight",
        run: ss => Ys(ss, (ws => jw(ss, ws, Ns(ss)))),
        shift: ss => ow(ss, (ws => jw(ss, ws, Ns(ss)))),
        preventDefault: !0
      }, {
        key: "ArrowUp",
        run: Gw,
        shift: kw,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowUp",
        run: mw,
        shift: rw
      }, {
        mac: "Ctrl-ArrowUp",
        run: Jw,
        shift: lw
      }, {
        key: "ArrowDown",
        run: uw,
        shift: Qw,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowDown",
        run: gw,
        shift: Dw
      }, {
        mac: "Ctrl-ArrowDown",
        run: Kw,
        shift: Cw
      }, {
        key: "PageUp",
        run: Jw,
        shift: lw
      }, {
        key: "PageDown",
        run: Kw,
        shift: Cw
      }, {
        key: "Home",
        run: ss => Ys(ss, (ws => jw(ss, ws, !1))),
        shift: ss => ow(ss, (ws => jw(ss, ws, !1))),
        preventDefault: !0
      }, {
        key: "Mod-Home",
        run: mw,
        shift: rw
      }, {
        key: "End",
        run: ss => Ys(ss, (ws => jw(ss, ws, !0))),
        shift: ss => ow(ss, (ws => jw(ss, ws, !0))),
        preventDefault: !0
      }, {
        key: "Mod-End",
        run: gw,
        shift: Dw
      }, {
        key: "Enter",
        run: tw,
        shift: tw
      }, {
        key: "Mod-a",
        run: ss => {
          let {
            state: ws,
            dispatch: Gs
          } = ss;
          return Gs(ws.update({
            selection: {
              anchor: 0,
              head: ws.doc.length
            },
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Backspace",
        run: Iw,
        shift: Iw,
        preventDefault: !0
      }, {
        key: "Delete",
        run: ew,
        preventDefault: !0
      }, {
        key: "Mod-Backspace",
        mac: "Alt-Backspace",
        run: Hw,
        preventDefault: !0
      }, {
        key: "Mod-Delete",
        mac: "Alt-Delete",
        run: ss => Bw(ss, !0),
        preventDefault: !0
      }, {
        mac: "Mod-Backspace",
        run: ss => Fw(ss, (ws => {
          let Gs = ss.moveToLineBoundary(ws, !1).head;
          return ws.head > Gs ? Gs : Math.max(0, ws.head - 1)
        })),
        preventDefault: !0
      }, {
        mac: "Mod-Delete",
        run: ss => Fw(ss, (ws => {
          let Gs = ss.moveToLineBoundary(ws, !0).head;
          return ws.head < Gs ? Gs : Math.min(ss.state.doc.length, ws.head + 1)
        })),
        preventDefault: !0
      }].concat([{
        key: "Ctrl-b",
        run: Xs,
        shift: Uw,
        preventDefault: !0
      }, {
        key: "Ctrl-f",
        run: As,
        shift: Pw
      }, {
        key: "Ctrl-p",
        run: Gw,
        shift: kw
      }, {
        key: "Ctrl-n",
        run: uw,
        shift: Qw
      }, {
        key: "Ctrl-a",
        run: ss => Ys(ss, (ws => Es.k.cursor(ss.lineBlockAt(ws.head).from, 1))),
        shift: ss => ow(ss, (ws => Es.k.cursor(ss.lineBlockAt(ws.head).from)))
      }, {
        key: "Ctrl-e",
        run: ss => Ys(ss, (ws => Es.k.cursor(ss.lineBlockAt(ws.head).to, -1))),
        shift: ss => ow(ss, (ws => Es.k.cursor(ss.lineBlockAt(ws.head).to)))
      }, {
        key: "Ctrl-d",
        run: ew
      }, {
        key: "Ctrl-h",
        run: Iw
      }, {
        key: "Ctrl-k",
        run: ss => Fw(ss, (ws => {
          let Gs = ss.lineBlockAt(ws.head).to;
          return ws.head < Gs ? Gs : Math.min(ss.state.doc.length, ws.head + 1)
        }))
      }, {
        key: "Ctrl-Alt-h",
        run: Hw
      }, {
        key: "Ctrl-o",
        run: ss => {
          let {
            state: ws,
            dispatch: Gs
          } = ss;
          if (ws.readOnly) return !1;
          let us = ws.changeByRange((ss => ({
            changes: {
              from: ss.from,
              to: ss.to,
              insert: Es.H.of(["", ""])
            },
            range: Es.k.cursor(ss.from)
          })));
          return Gs(ws.update(us, {
            scrollIntoView: !0,
            userEvent: "input"
          })), !0
        }
      }, {
        key: "Ctrl-t",
        run: ss => {
          let {
            state: ws,
            dispatch: Gs
          } = ss;
          if (ws.readOnly) return !1;
          let us = ws.changeByRange((ss => {
            if (!ss.empty || 0 == ss.from || ss.from == ws.doc.length) return {
              range: ss
            };
            let Gs = ss.from,
              us = ws.doc.lineAt(Gs),
              ns = Gs == us.from ? Gs - 1 : (0, Es.ab)(us.text, Gs - us.from, !1) + us.from,
              cs = Gs == us.to ? Gs + 1 : (0, Es.ab)(us.text, Gs - us.from, !0) + us.from;
            return {
              changes: {
                from: ns,
                to: cs,
                insert: ws.doc.slice(Gs, cs).append(ws.doc.slice(ns, Gs))
              },
              range: Es.k.cursor(cs)
            }
          }));
          return !us.changes.empty && (Gs(ws.update(us, {
            scrollIntoView: !0,
            userEvent: "move.character"
          })), !0)
        }
      }, {
        key: "Ctrl-v",
        run: Kw
      }].map((ss => ({
        mac: ss.key,
        run: ss.run,
        shift: ss.shift
      }))))),
      vw = {
        key: "Tab",
        run: Vw,
        shift: Lw
      };
    var Yw = Gs(57101),
      aw = Gs(57034),
      fw = Gs(57105),
      Nw = function(ss) {
        void 0 === ss && (ss = {});
        var {
          crosshairCursor: ws = !1
        } = ss, Gs = [];
        !1 !== ss.closeBracketsKeymap && (Gs = Gs.concat(aw.g)), !1 !== ss.defaultKeymap && (Gs = Gs.concat(pw)), !1 !== ss.searchKeymap && (Gs = Gs.concat(Yw.l)), !1 !== ss.historyKeymap && (Gs = Gs.concat(Ls)), !1 !== ss.foldKeymap && (Gs = Gs.concat(bs.D)), !1 !== ss.completionKeymap && (Gs = Gs.concat(aw.p)), !1 !== ss.lintKeymap && (Gs = Gs.concat(fw.d));
        var us = [];
        return !1 !== ss.lineNumbers && us.push((0, Ks.Y)()), !1 !== ss.highlightActiveLineGutter && us.push((0, Ks.K)()), !1 !== ss.highlightSpecialChars && us.push((0, Ks.Q)()), !1 !== ss.history && us.push(function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return [rs, gs.of(ss), Ks.g.domEventHandlers({
            beforeinput(ss, ws) {
              let Gs = "historyUndo" == ss.inputType ? ys : "historyRedo" == ss.inputType ? Fs : null;
              return !!Gs && (ss.preventDefault(), Gs(ws))
            }
          })]
        }()), !1 !== ss.foldGutter && us.push((0, bs.y)()), !1 !== ss.drawSelection && us.push((0, Ks.w)()), !1 !== ss.dropCursor && us.push((0, Ks.x)()), !1 !== ss.allowMultipleSelections && us.push(Es.n.allowMultipleSelections.of(!0)), !1 !== ss.indentOnInput && us.push((0, bs.Q)()), !1 !== ss.syntaxHighlighting && us.push((0, bs.W)(bs.r, {
          fallback: !0
        })), !1 !== ss.bracketMatching && us.push((0, bs.m)()), !1 !== ss.closeBrackets && us.push((0, aw.i)()), !1 !== ss.autocompletion && us.push((0, aw.c)()), !1 !== ss.rectangularSelection && us.push((0, Ks.fb)()), !1 !== ws && us.push((0, Ks.t)()), !1 !== ss.highlightActiveLine && us.push((0, Ks.M)()), !1 !== ss.highlightSelectionMatches && us.push((0, Yw.h)()), ss.tabSize && "number" === typeof ss.tabSize && us.push(bs.S.of(" ".repeat(ss.tabSize))), us.concat([Ks.V.of(Gs.flat())]).filter(Boolean)
      },
      Xw = Gs(57081);
    const Aw = "#e5c07b",
      dw = "#e06c75",
      iw = "#56b6c2",
      sG = "#ffffff",
      wG = "#abb2bf",
      GG = "#7d8799",
      uG = "#61afef",
      nG = "#98c379",
      cG = "#d19a66",
      EG = "#c678dd",
      JG = "#21252b",
      KG = "#2c313a",
      jG = "#282c34",
      bG = "#353a42",
      oG = "#3E4451",
      ZG = "#528bff",
      UG = Ks.g.theme({
        "&": {
          color: wG,
          backgroundColor: jG
        },
        ".cm-content": {
          caretColor: ZG
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: ZG
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: oG
        },
        ".cm-panels": {
          backgroundColor: JG,
          color: wG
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
          backgroundColor: jG,
          color: GG,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: KG
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#ddd"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: bG
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: bG,
          borderBottomColor: bG
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: KG,
            color: wG
          }
        }
      }, {
        dark: !0
      }),
      PG = bs.e.define([{
        tag: Xw.g.keyword,
        color: EG
      }, {
        tag: [Xw.g.name, Xw.g.deleted, Xw.g.character, Xw.g.propertyName, Xw.g.macroName],
        color: dw
      }, {
        tag: [Xw.g.function(Xw.g.variableName), Xw.g.labelName],
        color: uG
      }, {
        tag: [Xw.g.color, Xw.g.constant(Xw.g.name), Xw.g.standard(Xw.g.name)],
        color: cG
      }, {
        tag: [Xw.g.definition(Xw.g.name), Xw.g.separator],
        color: wG
      }, {
        tag: [Xw.g.typeName, Xw.g.className, Xw.g.number, Xw.g.changed, Xw.g.annotation, Xw.g.modifier, Xw.g.self, Xw.g.namespace],
        color: Aw
      }, {
        tag: [Xw.g.operator, Xw.g.operatorKeyword, Xw.g.url, Xw.g.escape, Xw.g.regexp, Xw.g.link, Xw.g.special(Xw.g.string)],
        color: iw
      }, {
        tag: [Xw.g.meta, Xw.g.comment],
        color: GG
      }, {
        tag: Xw.g.strong,
        fontWeight: "bold"
      }, {
        tag: Xw.g.emphasis,
        fontStyle: "italic"
      }, {
        tag: Xw.g.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: Xw.g.link,
        color: GG,
        textDecoration: "underline"
      }, {
        tag: Xw.g.heading,
        fontWeight: "bold",
        color: dw
      }, {
        tag: [Xw.g.atom, Xw.g.bool, Xw.g.special(Xw.g.variableName)],
        color: cG
      }, {
        tag: [Xw.g.processingInstruction, Xw.g.string, Xw.g.inserted],
        color: nG
      }, {
        tag: Xw.g.invalid,
        color: sG
      }]),
      xG = [UG, (0, bs.W)(PG)];
    var qG = Ks.g.theme({
      "&": {
        backgroundColor: "#fff"
      }
    }, {
      dark: !1
    });
    class kG {
      constructor(ss, ws) {
        this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = ws, this.timeoutMS = ws, this.callbacks.push(ss)
      }
      vo() {
        if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
          this.isTimeExhausted = !0;
          var ss = this.callbacks.slice();
          this.callbacks.length = 0, ss.forEach((ss => {
            try {
              ss()
            } catch (ws) {
              console.error("TimeoutLatch callback error:", ws)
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
    class QG {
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
            ss.vo(), ss.isDone && this.remove(ss)
          }))
        }), 1))
      }
      stop() {
        null !== this.interval && (clearInterval(this.interval), this.interval = null)
      }
    }
    var MG = null,
      lG = Es.d.define(),
      CG = [];

    function mG(ss) {
      var {
        value: ws,
        selection: Gs,
        onChange: us,
        onStatistics: ns,
        onCreateEditor: bs,
        onUpdate: os,
        extensions: Zs = CG,
        autoFocus: Us,
        theme: Ps = "light",
        height: xs = null,
        minHeight: qs = null,
        maxHeight: ks = null,
        width: Qs = null,
        minWidth: Ms = null,
        maxWidth: ls = null,
        placeholder: Cs = "",
        editable: ms = !0,
        readOnly: gs = !1,
        indentWithTab: rs = !0,
        basicSetup: Ds = !0,
        root: ys,
        initialState: Fs
      } = ss, [zs, Os] = (0, cs.useState)(), [Is, es] = (0, cs.useState)(), [Bs, Hs] = (0, cs.useState)(), Ts = (0, cs.useState)((() => ({
        current: null
      })))[0], hs = (0, cs.useState)((() => ({
        current: null
      })))[0], Ss = Ks.g.theme({
        "&": {
          height: xs,
          minHeight: qs,
          maxHeight: ks,
          width: Qs,
          minWidth: Ms,
          maxWidth: ls
        },
        "& .cm-scroller": {
          height: "100% !important"
        }
      }), ts = Ks.g.updateListener.of((ss => {
        if (ss.docChanged && "function" === typeof us && !ss.transactions.some((ss => ss.annotation(lG)))) {
          Ts.current ? Ts.current.reset() : (Ts.current = new kG((() => {
            if (hs.current) {
              var ss = hs.current;
              hs.current = null, ss()
            }
            Ts.current = null
          }), 200), ("undefined" === typeof window ? new QG : (MG || (MG = new QG), MG)).add(Ts.current));
          var ws = ss.state.doc.toString();
          us(ws, ss)
        }
        ns && ns((ss => ({
          line: ss.state.doc.lineAt(ss.state.selection.main.from),
          lineCount: ss.state.doc.lines,
          lineBreak: ss.state.lineBreak,
          length: ss.state.doc.length,
          readOnly: ss.state.readOnly,
          tabSize: ss.state.tabSize,
          selection: ss.state.selection,
          selectionAsSingle: ss.state.selection.asSingle().main,
          Sq: ss.state.selection.Sq,
          selectionCode: ss.state.sliceDoc(ss.state.selection.main.from, ss.state.selection.main.to),
          selections: ss.state.selection.Sq.map((ws => ss.state.sliceDoc(ws.from, ws.to))),
          selectedText: ss.state.selection.Sq.some((ss => !ss.empty))
        }))(ss))
      })), Rs = function(ss) {
        void 0 === ss && (ss = {});
        var {
          indentWithTab: ws = !0,
          editable: Gs = !0,
          readOnly: us = !1,
          theme: ns = "light",
          placeholder: cs = "",
          basicSetup: bs = !0
        } = ss, os = [];
        switch (ws && os.unshift(Ks.V.of([vw])), bs && ("boolean" === typeof bs ? os.unshift(Nw()) : os.unshift(Nw(bs))), cs && os.unshift((0, Ks.db)(cs)), ns) {
          case "light":
            os.push(qG);
            break;
          case "dark":
            os.push(xG);
            break;
          case "none":
            break;
          default:
            os.push(ns)
        }
        return !1 === Gs && os.push(Ks.g.editable.of(!1)), us && os.push(Es.n.readOnly.of(!0)), [...os]
      }({
        theme: Ps,
        editable: ms,
        readOnly: gs,
        placeholder: Cs,
        indentWithTab: rs,
        basicSetup: Ds
      }), Ws = [ts, Ss, ...Rs];
      return os && "function" === typeof os && Ws.push(Ks.g.updateListener.of(os)), Ws = Ws.concat(Zs), (0, cs.useLayoutEffect)((() => {
        if (zs && !Bs) {
          var ss = {
              doc: ws,
              selection: Gs,
              extensions: Ws
            },
            us = Fs ? Es.n.fromJSON(Fs.json, ss, Fs.fields) : Es.n.create(ss);
          if (Hs(us), !Is) {
            var ns = new Ks.g({
              state: us,
              parent: zs,
              root: ys
            });
            es(ns), bs && bs(ns, us)
          }
        }
        return () => {
          Is && (Hs(void 0), es(void 0))
        }
      }), [zs, Bs]), (0, cs.useEffect)((() => {
        ss.container && Os(ss.container)
      }), [ss.container]), (0, cs.useEffect)((() => () => {
        Is && (Is.destroy(), es(void 0)), Ts.current && (Ts.current.cancel(), Ts.current = null)
      }), [Is]), (0, cs.useEffect)((() => {
        Us && Is && Is.focus()
      }), [Us, Is]), (0, cs.useEffect)((() => {
        Is && Is.dispatch({
          effects: Es.C.reconfigure.of(Ws)
        })
      }), [Ps, Zs, xs, qs, ks, Qs, Ms, ls, Cs, ms, gs, rs, Ds, us, os]), (0, cs.useEffect)((() => {
        if (void 0 !== ws) {
          var ss = Is ? Is.state.doc.toString() : "";
          if (Is && ws !== ss) {
            var Gs = () => {
              Is && ws !== Is.state.doc.toString() && Is.dispatch({
                changes: {
                  from: 0,
                  to: Is.state.doc.toString().length,
                  insert: ws || ""
                },
                annotations: [lG.of(!0)]
              })
            };
            Ts.current && !Ts.current.isDone ? hs.current = Gs : Gs()
          }
        }
      }), [ws, Is]), {
        state: Bs,
        setState: Hs,
        view: Is,
        setView: es,
        container: zs,
        setContainer: Os
      }
    }
    var gG = Gs(1481),
      rG = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly", "root", "initialState"],
      DG = (0, cs.forwardRef)(((ss, ws) => {
        var {
          className: Gs,
          value: Es = "",
          selection: Ks,
          extensions: bs = [],
          onChange: os,
          onStatistics: Zs,
          onCreateEditor: Us,
          onUpdate: Ps,
          autoFocus: xs,
          theme: qs = "light",
          height: ks,
          minHeight: Qs,
          maxHeight: Ms,
          width: ls,
          minWidth: Cs,
          maxWidth: ms,
          basicSetup: gs,
          placeholder: rs,
          indentWithTab: Ds,
          editable: ys,
          readOnly: Fs,
          root: zs,
          initialState: Os
        } = ss, Is = (0, ns.d)(ss, rG), es = (0, cs.useRef)(null), {
          state: Bs,
          view: Hs,
          container: Ts,
          setContainer: hs
        } = mG({
          root: zs,
          value: Es,
          autoFocus: xs,
          theme: qs,
          height: ks,
          minHeight: Qs,
          maxHeight: Ms,
          width: ls,
          minWidth: Cs,
          maxWidth: ms,
          basicSetup: gs,
          placeholder: rs,
          indentWithTab: Ds,
          editable: ys,
          readOnly: Fs,
          selection: Ks,
          onChange: os,
          onStatistics: Zs,
          onCreateEditor: Us,
          onUpdate: Ps,
          extensions: bs,
          initialState: Os
        });
        (0, cs.useImperativeHandle)(ws, (() => ({
          editor: es.current,
          state: Bs,
          view: Hs
        })), [es, Ts, Bs, Hs]);
        var Ss = (0, cs.useCallback)((ss => {
          es.current = ss, hs(ss)
        }), [hs]);
        if ("string" !== typeof Es) throw new Error("value must be typeof string but got " + typeof Es);
        var ts = "string" === typeof qs ? "cm-theme-" + qs : "cm-theme";
        return (0, gG.jsx)("div", (0, us.d)({
          ref: Ss,
          className: ts + (Gs ? " " + Gs : "")
        }, Is))
      }));
    DG.displayName = "CodeMirror";
    const yG = DG
  },
  57061: (ss, ws, Gs) => {
    function us() {
      var ss = arguments[0];
      "string" == typeof ss && (ss = document.createElement(ss));
      var ws = 1,
        Gs = arguments[1];
      if (Gs && "object" == typeof Gs && null == Gs.nodeType && !Array.isArray(Gs)) {
        for (var us in Gs)
          if (Object.prototype.hasOwnProperty.call(Gs, us)) {
            var cs = Gs[us];
            "string" == typeof cs ? ss.setAttribute(us, cs) : null != cs && (ss[us] = cs)
          } ws++
      }
      for (; ws < arguments.length; ws++) ns(ss, arguments[ws]);
      return ss
    }

    function ns(ss, ws) {
      if ("string" == typeof ws) ss.appendChild(document.createTextNode(ws));
      else if (null == ws);
      else if (null != ws.nodeType) ss.appendChild(ws);
      else {
        if (!Array.isArray(ws)) throw new RangeError("Unsupported child node: " + ws);
        for (var Gs = 0; Gs < ws.length; Gs++) ns(ss, ws[Gs])
      }
    }
    Gs.d(ws, {
      e: () => us
    })
  },
  57055: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Es
    });
    const us = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
      ns = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
      cs = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
    class Es {
      constructor(ss, ws) {
        this.rules = [];
        let {
          finish: Gs
        } = ws || {};

        function us(ss) {
          return /^@/.test(ss) ? [ss] : ss.split(/,\s*/)
        }

        function ns(ss, ws, cs, Es) {
          let Ks = [],
            bs = /^@(\w+)\b/.exec(ss[0]),
            os = bs && "keyframes" == bs[1];
          if (bs && null == ws) return cs.push(ss[0] + ";");
          for (let Gs in ws) {
            let Es = ws[Gs];
            if (/&/.test(Gs)) ns(Gs.split(/,\s*/).map((ws => ss.map((ss => ws.replace(/&/, ss))))).reduce(((ss, ws) => ss.concat(ws))), Es, cs);
            else if (Es && "object" == typeof Es) {
              if (!bs) throw new RangeError("The value of a property (" + Gs + ") should be a primitive value.");
              ns(us(Gs), Es, Ks, os)
            } else null != Es && Ks.push(Gs.replace(/_.*/, "").replace(/[A-Z]/g, (ss => "-" + ss.toLowerCase())) + ": " + Es + ";")
          }(Ks.length || os) && cs.push((!Gs || bs || Es ? ss : ss.map(Gs)).join(", ") + " {" + Ks.join(" ") + "}")
        }
        for (let cs in ss) ns(us(cs), ss[cs], this.rules)
      }
      getRules() {
        return this.rules.join("\n")
      }
      static newName() {
        let ss = cs[us] || 1;
        return cs[us] = ss + 1, "\u037c" + ss.toString(36)
      }
      static mount(ss, ws, Gs) {
        let us = ss[ns],
          cs = Gs && Gs.nonce;
        us ? cs && us.setNonce(cs) : us = new bs(ss, cs), us.mount(Array.isArray(ws) ? ws : [ws], ss)
      }
    }
    let Ks = new Map;
    class bs {
      constructor(ss, ws) {
        let Gs = ss.ownerDocument || ss,
          us = Gs.defaultView;
        if (!ss.head && ss.adoptedStyleSheets && us.CSSStyleSheet) {
          let ws = Ks.get(Gs);
          if (ws) return ss[ns] = ws;
          this.sheet = new us.CSSStyleSheet, Ks.set(Gs, this)
        } else this.styleTag = Gs.createElement("style"), ws && this.styleTag.setAttribute("nonce", ws);
        this.modules = [], ss[ns] = this
      }
      mount(ss, ws) {
        let Gs = this.sheet,
          us = 0,
          ns = 0;
        for (let cs = 0; cs < ss.length; cs++) {
          let ws = ss[cs],
            Es = this.modules.indexOf(ws);
          if (Es < ns && Es > -1 && (this.modules.splice(Es, 1), ns--, Es = -1), -1 == Es) {
            if (this.modules.splice(ns++, 0, ws), Gs)
              for (let ss = 0; ss < ws.rules.length; ss++) Gs.insertRule(ws.rules[ss], us++)
          } else {
            for (; ns < Es;) us += this.modules[ns++].rules.length;
            us += ws.rules.length, ns++
          }
        }
        if (Gs) ws.adoptedStyleSheets.indexOf(this.sheet) < 0 && (ws.adoptedStyleSheets = [this.sheet, ...ws.adoptedStyleSheets]);
        else {
          let ss = "";
          for (let ws = 0; ws < this.modules.length; ws++) ss += this.modules[ws].getRules() + "\n";
          this.styleTag.textContent = ss;
          let Gs = ws.head || ws;
          this.styleTag.parentNode != Gs && Gs.insertBefore(this.styleTag, Gs.firstChild)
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