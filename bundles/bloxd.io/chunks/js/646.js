export const id = 646;
export const ids = [646];
export const modules = {
  56025: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => RC,
      h: () => VC,
      l: () => AC,
      n: () => zs,
      r: () => LC,
      s: () => hs,
      v: () => fC
    });
    var ks = ts(56034),
      os = ts(56038),
      Es = ts(56053);
    class Ps {
      constructor(ss, Cs, ts, ks) {
        this.state = ss, this.pos = Cs, this.explicit = ts, this.view = ks, this.abortListeners = [], this.abortOnDocChange = !1
      }
      tokenBefore(ss) {
        let Cs = (0, Es.eb)(this.state).resolveInner(this.pos, -1);
        for (; Cs && ss.indexOf(Cs.name) < 0;) Cs = Cs.parent;
        return Cs ? {
          from: Cs.from,
          to: this.pos,
          text: this.state.sliceDoc(Cs.from, this.pos),
          type: Cs.type
        } : null
      }
      matchBefore(ss) {
        let Cs = this.state.doc.lineAt(this.pos),
          ts = Math.max(Cs.from, this.pos - 250),
          ks = Cs.text.slice(ts - Cs.from, this.pos - Cs.from),
          os = ks.search(Ds(ss, !1));
        return os < 0 ? null : {
          from: ts + os,
          to: this.pos,
          text: ks.slice(os)
        }
      }
      get aborted() {
        return null == this.abortListeners
      }
      addEventListener(ss, Cs, ts) {
        "abort" == ss && this.abortListeners && (this.abortListeners.push(Cs), ts && ts.onDocChange && (this.abortOnDocChange = !0))
      }
    }

    function Os(ss) {
      let Cs = Object.keys(ss).join(""),
        ts = /\w/.test(Cs);
      return ts && (Cs = Cs.replace(/\w/g, "")), `[${ts?"\\w":""}${Cs.replace(/[^\w\s]/g,"\\$&")}]`
    }

    function zs(ss) {
      let Cs = ss.map((ss => "string" == typeof ss ? {
          label: ss
        } : ss)),
        [ts, ks] = Cs.every((ss => /^\w+$/.test(ss.label))) ? [/\w*$/, /\w+$/] : function(ss) {
          let Cs = Object.create(null),
            ts = Object.create(null);
          for (let {
              label: os
            }
            of ss) {
            Cs[os[0]] = !0;
            for (let ss = 1; ss < os.length; ss++) ts[os[ss]] = !0
          }
          let ks = Os(Cs) + Os(ts) + "*$";
          return [new RegExp("^" + ks), new RegExp(ks)]
        }(Cs);
      return ss => {
        let os = ss.matchBefore(ks);
        return os || ss.explicit ? {
          from: os ? os.from : ss.pos,
          options: Cs,
          validFor: ts
        } : null
      }
    }

    function hs(ss, Cs) {
      return ts => {
        for (let Cs = (0, Es.eb)(ts.state).resolveInner(ts.pos, -1); Cs; Cs = Cs.parent) {
          if (ss.indexOf(Cs.name) > -1) return null;
          if (Cs.type.isTop) break
        }
        return Cs(ts)
      }
    }
    class ps {
      constructor(ss, Cs, ts, ks) {
        this.completion = ss, this.source = Cs, this.match = ts, this.score = ks
      }
    }

    function xs(ss) {
      return ss.selection.main.from
    }

    function Ds(ss, Cs) {
      var ts;
      let {
        source: ks
      } = ss, os = Cs && "^" != ks[0], Es = "$" != ks[ks.length - 1];
      return os || Es ? new RegExp(`${os?"^":""}(?:${ks})${Es?"$":""}`, null !== (ts = ss.flags) && void 0 !== ts ? ts : ss.ignoreCase ? "i" : "") : ss
    }
    const qs = ks.d.define();

    function fs(ss, Cs, ts, os) {
      let {
        main: Es
      } = ss.selection, Ps = ts - Es.from, Os = os - Es.from;
      return {
        ...ss.changeByRange((zs => {
          if (zs != Es && ts != os && ss.sliceDoc(zs.from + Ps, zs.from + Os) != ss.sliceDoc(ts, os)) return {
            range: zs
          };
          let hs = ss.toText(Cs);
          return {
            changes: {
              from: zs.from + Ps,
              to: os == Es.from ? zs.to : zs.from + Os,
              insert: hs
            },
            range: ks.j.cursor(zs.from + Ps + hs.length)
          }
        })),
        scrollIntoView: !0,
        userEvent: "input.complete"
      }
    }
    const Hs = new WeakMap;

    function Ts(ss) {
      if (!Array.isArray(ss)) return ss;
      let Cs = Hs.get(ss);
      return Cs || Hs.set(ss, Cs = zs(ss)), Cs
    }
    const Ms = ks.C.define(),
      ws = ks.C.define();
    class Xs {
      constructor(ss) {
        this.pattern = ss, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
        for (let Cs = 0; Cs < ss.length;) {
          let ts = (0, ks.L)(ss, Cs),
            os = (0, ks.P)(ts);
          this.chars.push(ts);
          let Es = ss.slice(Cs, Cs + os),
            Ps = Es.toUpperCase();
          this.folded.push((0, ks.L)(Ps == Es ? Es.toLowerCase() : Ps, 0)), Cs += os
        }
        this.astral = ss.length != this.chars.length
      }
      ret(ss, Cs) {
        return this.score = ss, this.matched = Cs, this
      }
      match(ss) {
        if (0 == this.pattern.length) return this.ret(-100, []);
        if (ss.length < this.pattern.length) return null;
        let {
          chars: Cs,
          folded: ts,
          any: os,
          precise: Es,
          byWord: Ps
        } = this;
        if (1 == Cs.length) {
          let os = (0, ks.L)(ss, 0),
            Es = (0, ks.P)(os),
            Ps = Es == ss.length ? 0 : -100;
          if (os == Cs[0]);
          else {
            if (os != ts[0]) return null;
            Ps += -200
          }
          return this.ret(Ps, [0, Es])
        }
        let Os = ss.indexOf(this.pattern);
        if (0 == Os) return this.ret(ss.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
        let zs = Cs.length,
          hs = 0;
        if (Os < 0) {
          for (let Es = 0, Ps = Math.min(ss.length, 200); Es < Ps && hs < zs;) {
            let Ps = (0, ks.L)(ss, Es);
            Ps != Cs[hs] && Ps != ts[hs] || (os[hs++] = Es), Es += (0, ks.P)(Ps)
          }
          if (hs < zs) return null
        }
        let ps = 0,
          xs = 0,
          Ds = !1,
          qs = 0,
          fs = -1,
          Hs = -1,
          Ts = /[a-z]/.test(ss),
          Ms = !0;
        for (let ws = 0, Xs = Math.min(ss.length, 200), As = 0; ws < Xs && xs < zs;) {
          let os = (0, ks.L)(ss, ws);
          Os < 0 && (ps < zs && os == Cs[ps] && (Es[ps++] = ws), qs < zs && (os == Cs[qs] || os == ts[qs] ? (0 == qs && (fs = ws), Hs = ws + 1, qs++) : qs = 0));
          let hs, Xs = os < 255 ? os >= 48 && os <= 57 || os >= 97 && os <= 122 ? 2 : os >= 65 && os <= 90 ? 1 : 0 : (hs = (0, ks.db)(os)) != hs.toLowerCase() ? 1 : hs != hs.toUpperCase() ? 2 : 0;
          (!ws || 1 == Xs && Ts || 0 == As && 0 != Xs) && (Cs[xs] == os || ts[xs] == os && (Ds = !0) ? Ps[xs++] = ws : Ps.length && (Ms = !1)), As = Xs, ws += (0, ks.P)(os)
        }
        return xs == zs && 0 == Ps[0] && Ms ? this.result((Ds ? -200 : 0) - 100, Ps, ss) : qs == zs && 0 == fs ? this.ret(-200 - ss.length + (Hs == ss.length ? 0 : -100), [0, Hs]) : Os > -1 ? this.ret(-700 - ss.length, [Os, Os + this.pattern.length]) : qs == zs ? this.ret(-900 - ss.length, [fs, Hs]) : xs == zs ? this.result((Ds ? -200 : 0) - 100 - 700 + (Ms ? 0 : -1100), Ps, ss) : 2 == Cs.length ? null : this.result((os[0] ? -700 : 0) - 200 - 1100, os, ss)
      }
      result(ss, Cs, ts) {
        let os = [],
          Es = 0;
        for (let Ps of Cs) {
          let ss = Ps + (this.astral ? (0, ks.P)((0, ks.L)(ts, Ps)) : 1);
          Es && os[Es - 1] == Ps ? os[Es - 1] = ss : (os[Es++] = Ps, os[Es++] = ss)
        }
        return this.ret(ss - ts.length, os)
      }
    }
    class As {
      constructor(ss) {
        this.pattern = ss, this.matched = [], this.score = 0, this.folded = ss.toLowerCase()
      }
      match(ss) {
        if (ss.length < this.pattern.length) return null;
        let Cs = ss.slice(0, this.pattern.length),
          ts = Cs == this.pattern ? 0 : Cs.toLowerCase() == this.folded ? -200 : null;
        return null == ts ? null : (this.matched = [0, Cs.length], this.score = ts + (ss.length == this.pattern.length ? 0 : -100), this)
      }
    }
    const Ss = ks.q.define({
      combine: ss => (0, ks.T)(ss, {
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
        positionInfo: ns,
        filterStrict: !1,
        compareCompletions: (ss, Cs) => (ss.sortText || ss.label).localeCompare(Cs.sortText || Cs.label),
        interactionDelay: 75,
        updateSyncTime: 100
      }, {
        defaultKeymap: (ss, Cs) => ss && Cs,
        closeOnBlur: (ss, Cs) => ss && Cs,
        icons: (ss, Cs) => ss && Cs,
        tooltipClass: (ss, Cs) => ts => us(ss(ts), Cs(ts)),
        optionClass: (ss, Cs) => ts => us(ss(ts), Cs(ts)),
        addToOptions: (ss, Cs) => ss.concat(Cs),
        filterStrict: (ss, Cs) => ss || Cs
      })
    });

    function us(ss, Cs) {
      return ss ? Cs ? ss + " " + Cs : ss : Cs
    }

    function ns(ss, Cs, ts, ks, Es, Ps) {
      let Os, zs, hs = ss.textDirection == os.f.RTL,
        ps = hs,
        xs = !1,
        Ds = "top",
        qs = Cs.left - Es.left,
        fs = Es.right - Cs.right,
        Hs = ks.right - ks.left,
        Ts = ks.bottom - ks.top;
      if (ps && qs < Math.min(Hs, fs) ? ps = !1 : !ps && fs < Math.min(Hs, qs) && (ps = !0), Hs <= (ps ? qs : fs)) Os = Math.max(Es.top, Math.min(ts.top, Es.bottom - Ts)) - Cs.top, zs = Math.min(400, ps ? qs : fs);
      else {
        xs = !0, zs = Math.min(400, (hs ? Cs.right : Es.right - Cs.left) - 30);
        let ss = Es.bottom - Cs.bottom;
        ss >= Ts || ss > Cs.top ? Os = ts.bottom - Cs.top : (Ds = "bottom", Os = Cs.bottom - ts.top)
      }
      return {
        style: `${Ds}: ${Os/((Cs.bottom-Cs.top)/Ps.offsetHeight)}px; max-width: ${zs/((Cs.right-Cs.left)/Ps.offsetWidth)}px`,
        class: "cm-completionInfo-" + (xs ? hs ? "left-narrow" : "right-narrow" : ps ? "left" : "right")
      }
    }
    const vs = ks.C.define();

    function ls(ss, Cs, ts) {
      if (ss <= ts) return {
        from: 0,
        to: ss
      };
      if (Cs < 0 && (Cs = 0), Cs <= ss >> 1) {
        let ss = Math.floor(Cs / ts);
        return {
          from: ss * ts,
          to: (ss + 1) * ts
        }
      }
      let ks = Math.floor((ss - Cs) / ts);
      return {
        from: ss - (ks + 1) * ts,
        to: ss - ks * ts
      }
    }
    class Vs {
      constructor(ss, Cs, ts) {
        this.view = ss, this.stateField = Cs, this.applyCompletion = ts, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
          read: () => this.measureInfo(),
          write: ss => this.placeInfo(ss),
          key: this
        }, this.space = null, this.currentClass = "";
        let ks = ss.state.field(Cs),
          {
            options: os,
            selected: Es
          } = ks.open,
          Ps = ss.state.facet(Ss);
        this.optionContent = function(ss) {
          let Cs = ss.addToOptions.slice();
          return ss.icons && Cs.push({
            render(ss) {
              let Cs = document.createElement("div");
              return Cs.classList.add("cm-completionIcon"), ss.type && Cs.classList.add(...ss.type.split(/\s+/g).map((ss => "cm-completionIcon-" + ss))), Cs.setAttribute("aria-hidden", "true"), Cs
            },
            position: 20
          }), Cs.push({
            render(ss, Cs, ts, ks) {
              let os = document.createElement("span");
              os.className = "cm-completionLabel";
              let Es = ss.displayLabel || ss.label,
                Ps = 0;
              for (let Os = 0; Os < ks.length;) {
                let ss = ks[Os++],
                  Cs = ks[Os++];
                ss > Ps && os.appendChild(document.createTextNode(Es.slice(Ps, ss)));
                let ts = os.appendChild(document.createElement("span"));
                ts.appendChild(document.createTextNode(Es.slice(ss, Cs))), ts.className = "cm-completionMatchedText", Ps = Cs
              }
              return Ps < Es.length && os.appendChild(document.createTextNode(Es.slice(Ps))), os
            },
            position: 50
          }, {
            render(ss) {
              if (!ss.detail) return null;
              let Cs = document.createElement("span");
              return Cs.className = "cm-completionDetail", Cs.textContent = ss.detail, Cs
            },
            position: 80
          }), Cs.sort(((ss, Cs) => ss.position - Cs.position)).map((ss => ss.render))
        }(Ps), this.optionClass = Ps.optionClass, this.tooltipClass = Ps.tooltipClass, this.range = ls(os.length, Es, Ps.maxRenderedOptions), this.dom = document.createElement("div"), this.dom.className = "cm-tooltip-autocomplete", this.updateTooltipClass(ss.state), this.dom.addEventListener("mousedown", (ts => {
          let {
            options: ks
          } = ss.state.field(Cs).open;
          for (let Cs, os = ts.target; os && os != this.dom; os = os.parentNode)
            if ("LI" == os.nodeName && (Cs = /-(\d+)$/.exec(os.id)) && +Cs[1] < ks.length) return this.applyCompletion(ss, ks[+Cs[1]]), void ts.preventDefault();
          if (ts.target == this.list) {
            let Cs = this.list.classList.contains("cm-completionListIncompleteTop") && ts.clientY < this.list.firstChild.getBoundingClientRect().top ? this.range.from - 1 : this.list.classList.contains("cm-completionListIncompleteBottom") && ts.clientY > this.list.lastChild.getBoundingClientRect().bottom ? this.range.to : null;
            null != Cs && (ss.dispatch({
              effects: vs.of(Cs)
            }), ts.preventDefault())
          }
        })), this.dom.addEventListener("focusout", (Cs => {
          let ts = ss.state.field(this.stateField, !1);
          ts && ts.tooltip && ss.state.facet(Ss).closeOnBlur && Cs.relatedTarget != ss.contentDOM && ss.dispatch({
            effects: ws.of(null)
          })
        })), this.showOptions(os, ks.id)
      }
      mount() {
        this.updateSel()
      }
      showOptions(ss, Cs) {
        this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(ss, Cs, this.range)), this.list.addEventListener("scroll", (() => {
          this.info && this.view.requestMeasure(this.placeInfoReq)
        }))
      }
      update(ss) {
        var Cs;
        let ts = ss.state.field(this.stateField),
          ks = ss.startState.field(this.stateField);
        if (this.updateTooltipClass(ss.state), ts != ks) {
          let {
            options: os,
            selected: Es,
            disabled: Ps
          } = ts.open;
          ks.open && ks.open.options == os || (this.range = ls(os.length, Es, ss.state.facet(Ss).maxRenderedOptions), this.showOptions(os, ts.id)), this.updateSel(), Ps != (null === (Cs = ks.open) || void 0 === Cs ? void 0 : Cs.disabled) && this.dom.classList.toggle("cm-tooltip-autocomplete-disabled", !!Ps)
        }
      }
      updateTooltipClass(ss) {
        let Cs = this.tooltipClass(ss);
        if (Cs != this.currentClass) {
          for (let ss of this.currentClass.split(" ")) ss && this.dom.classList.remove(ss);
          for (let ss of Cs.split(" ")) ss && this.dom.classList.add(ss);
          this.currentClass = Cs
        }
      }
      positioned(ss) {
        this.space = ss, this.info && this.view.requestMeasure(this.placeInfoReq)
      }
      updateSel() {
        let ss = this.view.state.field(this.stateField),
          Cs = ss.open;
        (Cs.selected > -1 && Cs.selected < this.range.from || Cs.selected >= this.range.to) && (this.range = ls(Cs.options.length, Cs.selected, this.view.state.facet(Ss).maxRenderedOptions), this.showOptions(Cs.options, ss.id));
        let ts = this.updateSelectedOption(Cs.selected);
        if (ts) {
          this.destroyInfo();
          let {
            completion: ks
          } = Cs.options[Cs.selected], {
            info: Es
          } = ks;
          if (!Es) return;
          let Ps = "string" === typeof Es ? document.createTextNode(Es) : Es(ks);
          if (!Ps) return;
          "then" in Ps ? Ps.then((Cs => {
            Cs && this.view.state.field(this.stateField, !1) == ss && this.addInfoPane(Cs, ks)
          })).catch((ss => (0, os.Z)(this.view.state, ss, "completion info"))) : (this.addInfoPane(Ps, ks), ts.setAttribute("aria-describedby", this.info.id))
        }
      }
      addInfoPane(ss, Cs) {
        this.destroyInfo();
        let ts = this.info = document.createElement("div");
        if (ts.className = "cm-tooltip cm-completionInfo", ts.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != ss.nodeType) ts.appendChild(ss), this.infoDestroy = null;
        else {
          let {
            dom: Cs,
            destroy: ks
          } = ss;
          ts.appendChild(Cs), this.infoDestroy = ks || null
        }
        this.dom.appendChild(ts), this.view.requestMeasure(this.placeInfoReq)
      }
      updateSelectedOption(ss) {
        let Cs = null;
        for (let ts = this.list.firstChild, ks = this.range.from; ts; ts = ts.nextSibling, ks++) "LI" == ts.nodeName && ts.id ? ks == ss ? ts.hasAttribute("aria-selected") || (ts.setAttribute("aria-selected", "true"), Cs = ts) : ts.hasAttribute("aria-selected") && (ts.removeAttribute("aria-selected"), ts.removeAttribute("aria-describedby")) : ks--;
        return Cs && function(ss, Cs) {
          let ts = ss.getBoundingClientRect(),
            ks = Cs.getBoundingClientRect(),
            os = ts.height / ss.offsetHeight;
          ks.top < ts.top ? ss.scrollTop -= (ts.top - ks.top) / os : ks.bottom > ts.bottom && (ss.scrollTop += (ks.bottom - ts.bottom) / os)
        }(this.list, Cs), Cs
      }
      measureInfo() {
        let ss = this.dom.querySelector("[aria-selected]");
        if (!ss || !this.info) return null;
        let Cs = this.dom.getBoundingClientRect(),
          ts = this.info.getBoundingClientRect(),
          ks = ss.getBoundingClientRect(),
          os = this.space;
        if (!os) {
          let ss = this.dom.ownerDocument.documentElement;
          os = {
            left: 0,
            top: 0,
            right: ss.clientWidth,
            bottom: ss.clientHeight
          }
        }
        return ks.top > Math.min(os.bottom, Cs.bottom) - 10 || ks.bottom < Math.max(os.top, Cs.top) + 10 ? null : this.view.state.facet(Ss).positionInfo(this.view, Cs, ks, ts, os, this.dom)
      }
      placeInfo(ss) {
        this.info && (ss ? (ss.style && (this.info.style.cssText = ss.style), this.info.className = "cm-tooltip cm-completionInfo " + (ss.class || "")) : this.info.style.cssText = "top: -1e6px")
      }
      createListBox(ss, Cs, ts) {
        const ks = document.createElement("ul");
        ks.id = Cs, ks.setAttribute("role", "listbox"), ks.setAttribute("aria-expanded", "true"), ks.setAttribute("aria-label", this.view.state.phrase("Completions")), ks.addEventListener("mousedown", (ss => {
          ss.target == ks && ss.preventDefault()
        }));
        let os = null;
        for (let Es = ts.from; Es < ts.to; Es++) {
          let {
            completion: Ps,
            match: Os
          } = ss[Es], {
            section: zs
          } = Ps;
          if (zs) {
            let ss = "string" == typeof zs ? zs : zs.name;
            if (ss != os && (Es > ts.from || 0 == ts.from))
              if (os = ss, "string" != typeof zs && zs.header) ks.appendChild(zs.header(zs));
              else {
                ks.appendChild(document.createElement("completion-section")).textContent = ss
              }
          }
          const hs = ks.appendChild(document.createElement("li"));
          hs.id = Cs + "-" + Es, hs.setAttribute("role", "option");
          let ps = this.optionClass(Ps);
          ps && (hs.className = ps);
          for (let ss of this.optionContent) {
            let Cs = ss(Ps, this.view.state, this.view, Os);
            Cs && hs.appendChild(Cs)
          }
        }
        return ts.from && ks.classList.add("cm-completionListIncompleteTop"), ts.to < ss.length && ks.classList.add("cm-completionListIncompleteBottom"), ks
      }
      destroyInfo() {
        this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
      }
      destroy() {
        this.destroyInfo()
      }
    }

    function Gs(ss, Cs) {
      return ts => new Vs(ts, ss, Cs)
    }

    function as(ss) {
      return 100 * (ss.boost || 0) + (ss.apply ? 10 : 0) + (ss.info ? 5 : 0) + (ss.type ? 1 : 0)
    }
    class Fs {
      constructor(ss, Cs, ts, ks, os, Es) {
        this.options = ss, this.attrs = Cs, this.tooltip = ts, this.timestamp = ks, this.selected = os, this.disabled = Es
      }
      setSelected(ss, Cs) {
        return ss == this.selected || ss >= this.options.length ? this : new Fs(this.options, Ks(Cs, ss), this.tooltip, this.timestamp, ss, this.disabled)
      }
      static build(ss, Cs, ts, ks, os, Es) {
        if (ks && !Es && ss.some((ss => ss.isPending))) return ks.setDisabled();
        let Ps = function(ss, Cs) {
          let ts = [],
            ks = null,
            os = null,
            Es = ss => {
              ts.push(ss);
              let {
                section: Cs
              } = ss.completion;
              if (Cs) {
                ks || (ks = []);
                let ss = "string" == typeof Cs ? Cs : Cs.name;
                ks.some((Cs => Cs.name == ss)) || ks.push("string" == typeof Cs ? {
                  name: ss
                } : Cs)
              }
            },
            Ps = Cs.facet(Ss);
          for (let xs of ss)
            if (xs.hasResult()) {
              let ss = xs.result.getMatch;
              if (!1 === xs.result.filter)
                for (let Cs of xs.result.options) Es(new ps(Cs, xs.source, ss ? ss(Cs) : [], 1e9 - ts.length));
              else {
                let ts, ks = Cs.sliceDoc(xs.from, xs.to),
                  Os = Ps.filterStrict ? new As(ks) : new Xs(ks);
                for (let Cs of xs.result.options)
                  if (ts = Os.match(Cs.label)) {
                    let ks = Cs.displayLabel ? ss ? ss(Cs, ts.matched) : [] : ts.matched,
                      Ps = ts.score + (Cs.boost || 0);
                    if (Es(new ps(Cs, xs.source, ks, Ps)), "object" == typeof Cs.section && "dynamic" === Cs.section.rank) {
                      let {
                        name: ss
                      } = Cs.section;
                      os || (os = Object.create(null)), os[ss] = Math.max(Ps, os[ss] || -1e9)
                    }
                  }
              }
            } if (ks) {
            let ss = Object.create(null),
              Cs = 0,
              Es = (ss, Cs) => ("dynamic" === ss.rank && "dynamic" === Cs.rank ? os[Cs.name] - os[ss.name] : 0) || ("number" == typeof ss.rank ? ss.rank : 1e9) - ("number" == typeof Cs.rank ? Cs.rank : 1e9) || (ss.name < Cs.name ? -1 : 1);
            for (let ts of ks.sort(Es)) Cs -= 1e5, ss[ts.name] = Cs;
            for (let ks of ts) {
              let {
                section: Cs
              } = ks.completion;
              Cs && (ks.score += ss["string" == typeof Cs ? Cs : Cs.name])
            }
          }
          let Os = [],
            zs = null,
            hs = Ps.compareCompletions;
          for (let ps of ts.sort(((ss, Cs) => Cs.score - ss.score || hs(ss.completion, Cs.completion)))) {
            let ss = ps.completion;
            !zs || zs.label != ss.label || zs.detail != ss.detail || null != zs.type && null != ss.type && zs.type != ss.type || zs.apply != ss.apply || zs.boost != ss.boost ? Os.push(ps) : as(ps.completion) > as(zs) && (Os[Os.length - 1] = ps), zs = ps.completion
          }
          return Os
        }(ss, Cs);
        if (!Ps.length) return ks && ss.some((ss => ss.isPending)) ? ks.setDisabled() : null;
        let Os = Cs.facet(Ss).selectOnOpen ? 0 : -1;
        if (ks && ks.selected != Os && -1 != ks.selected) {
          let ss = ks.options[ks.selected].completion;
          for (let Cs = 0; Cs < Ps.length; Cs++)
            if (Ps[Cs].completion == ss) {
              Os = Cs;
              break
            }
        }
        return new Fs(Ps, Ks(ts, Os), {
          pos: ss.reduce(((ss, Cs) => Cs.hasResult() ? Math.min(ss, Cs.from) : ss), 1e8),
          create: rs,
          above: os.aboveCursor
        }, ks ? ks.timestamp : Date.now(), Os, !1)
      }
      map(ss) {
        return new Fs(this.options, this.attrs, {
          ...this.tooltip,
          pos: ss.mapPos(this.tooltip.pos)
        }, this.timestamp, this.selected, this.disabled)
      }
      setDisabled() {
        return new Fs(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
      }
    }
    class Bs {
      constructor(ss, Cs, ts) {
        this.active = ss, this.id = Cs, this.open = ts
      }
      static start() {
        return new Bs(Rs, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
      }
      update(ss) {
        let {
          state: Cs
        } = ss, ts = Cs.facet(Ss), ks = (ts.override || Cs.languageDataAt("autocomplete", xs(Cs)).map(Ts)).map((Cs => (this.active.find((ss => ss.source == Cs)) || new gs(Cs, this.active.some((ss => 0 != ss.state)) ? 1 : 0)).update(ss, ts)));
        ks.length == this.active.length && ks.every(((ss, Cs) => ss == this.active[Cs])) && (ks = this.active);
        let os = this.open,
          Es = ss.effects.some((ss => ss.is(ys)));
        os && ss.docChanged && (os = os.map(ss.changes)), ss.selection || ks.some((Cs => Cs.hasResult() && ss.changes.touchesRange(Cs.from, Cs.to))) || ! function(ss, Cs) {
          if (ss == Cs) return !0;
          for (let ts = 0, ks = 0;;) {
            for (; ts < ss.length && !ss[ts].hasResult();) ts++;
            for (; ks < Cs.length && !Cs[ks].hasResult();) ks++;
            let os = ts == ss.length,
              Es = ks == Cs.length;
            if (os || Es) return os == Es;
            if (ss[ts++].result != Cs[ks++].result) return !1
          }
        }(ks, this.active) || Es ? os = Fs.build(ks, Cs, this.id, os, ts, Es) : os && os.disabled && !ks.some((ss => ss.isPending)) && (os = null), !os && ks.every((ss => !ss.isPending)) && ks.some((ss => ss.hasResult())) && (ks = ks.map((ss => ss.hasResult() ? new gs(ss.source, 0) : ss)));
        for (let Ps of ss.effects) Ps.is(vs) && (os = os && os.setSelected(Ps.value, this.id));
        return ks == this.active && os == this.open ? this : new Bs(ks, this.id, os)
      }
      get tooltip() {
        return this.open ? this.open.tooltip : null
      }
      get attrs() {
        return this.open ? this.open.attrs : this.active.length ? bs : cs
      }
    }
    const bs = {
        "aria-autocomplete": "list"
      },
      cs = {};

    function Ks(ss, Cs) {
      let ts = {
        "aria-autocomplete": "list",
        "aria-haspopup": "listbox",
        "aria-controls": ss
      };
      return Cs > -1 && (ts["aria-activedescendant"] = ss + "-" + Cs), ts
    }
    const Rs = [];

    function Ls(ss, Cs) {
      if (ss.isUserEvent("input.complete")) {
        let ts = ss.annotation(qs);
        if (ts && Cs.activateOnCompletion(ts)) return 12
      }
      let ts = ss.isUserEvent("input.type");
      return ts && Cs.activateOnTyping ? 5 : ts ? 1 : ss.isUserEvent("delete.backward") ? 2 : ss.selection ? 8 : ss.docChanged ? 16 : 0
    }
    class gs {
      constructor(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.source = ss, this.state = Cs, this.explicit = ts
      }
      hasResult() {
        return !1
      }
      get isPending() {
        return 1 == this.state
      }
      update(ss, Cs) {
        let ts = Ls(ss, Cs),
          ks = this;
        (8 & ts || 16 & ts && this.touches(ss)) && (ks = new gs(ks.source, 0)), 4 & ts && 0 == ks.state && (ks = new gs(this.source, 1)), ks = ks.updateFor(ss, ts);
        for (let os of ss.effects)
          if (os.is(Ms)) ks = new gs(ks.source, 1, os.value);
          else if (os.is(ws)) ks = new gs(ks.source, 0);
        else if (os.is(ys))
          for (let ss of os.value) ss.source == ks.source && (ks = ss);
        return ks
      }
      updateFor(ss, Cs) {
        return this.map(ss.changes)
      }
      map(ss) {
        return this
      }
      touches(ss) {
        return ss.changes.touchesRange(xs(ss.state))
      }
    }
    class Us extends gs {
      constructor(ss, Cs, ts, ks, os, Es) {
        super(ss, 3, Cs), this.limit = ts, this.result = ks, this.from = os, this.to = Es
      }
      hasResult() {
        return !0
      }
      updateFor(ss, Cs) {
        var ts;
        if (!(3 & Cs)) return this.map(ss.changes);
        let ks = this.result;
        ks.map && !ss.changes.empty && (ks = ks.map(ks, ss.changes));
        let os = ss.changes.mapPos(this.from),
          Es = ss.changes.mapPos(this.to, 1),
          Os = xs(ss.state);
        if (Os > Es || !ks || 2 & Cs && (xs(ss.startState) == this.from || Os < this.limit)) return new gs(this.source, 4 & Cs ? 1 : 0);
        let zs = ss.changes.mapPos(this.limit);
        return function(ss, Cs, ts, ks) {
          if (!ss) return !1;
          let os = Cs.sliceDoc(ts, ks);
          return "function" == typeof ss ? ss(os, ts, ks, Cs) : Ds(ss, !0).test(os)
        }(ks.validFor, ss.state, os, Es) ? new Us(this.source, this.explicit, zs, ks, os, Es) : ks.update && (ks = ks.update(ks, os, Es, new Ps(ss.state, Os, !1))) ? new Us(this.source, this.explicit, zs, ks, ks.from, null !== (ts = ks.to) && void 0 !== ts ? ts : xs(ss.state)) : new gs(this.source, 1, this.explicit)
      }
      map(ss) {
        if (ss.empty) return this;
        return (this.result.map ? this.result.map(this.result, ss) : this.result) ? new Us(this.source, this.explicit, ss.mapPos(this.limit), this.result, ss.mapPos(this.from), ss.mapPos(this.to, 1)) : new gs(this.source, 0)
      }
      touches(ss) {
        return ss.changes.touchesRange(this.from, this.to)
      }
    }
    const ys = ks.C.define({
        map: (ss, Cs) => ss.map((ss => ss.map(Cs)))
      }),
      Ws = ks.D.define({
        create: () => Bs.start(),
        update: (ss, Cs) => ss.update(Cs),
        provide: ss => [os.lb.from(ss, (ss => ss.tooltip)), os.i.contentAttributes.from(ss, (ss => ss.attrs))]
      });

    function is(ss, Cs) {
      const ts = Cs.completion.apply || Cs.completion.label;
      let ks = ss.state.field(Ws).active.find((ss => ss.source == Cs.source));
      return ks instanceof Us && ("string" == typeof ts ? ss.dispatch({
        ...fs(ss.state, ts, ks.from, ks.to),
        annotations: qs.of(Cs.completion)
      }) : ts(ss, Cs.completion, ks.from, ks.to), !0)
    }
    const rs = Gs(Ws, is);

    function Zs(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
      return ts => {
        let ks = ts.state.field(Ws, !1);
        if (!ks || !ks.open || ks.open.disabled || Date.now() - ks.open.timestamp < ts.state.facet(Ss).interactionDelay) return !1;
        let Es, Ps = 1;
        "page" == Cs && (Es = (0, os.F)(ts, ks.open.tooltip)) && (Ps = Math.max(2, Math.floor(Es.dom.offsetHeight / Es.dom.querySelector("li").offsetHeight) - 1));
        let {
          length: Os
        } = ks.open.options, zs = ks.open.selected > -1 ? ks.open.selected + Ps * (ss ? 1 : -1) : ss ? 0 : Os - 1;
        return zs < 0 ? zs = "page" == Cs ? 0 : Os - 1 : zs >= Os && (zs = "page" == Cs ? Os - 1 : 0), ts.dispatch({
          effects: vs.of(zs)
        }), !0
      }
    }
    const Qs = ss => !!ss.state.field(Ws, !1) && (ss.dispatch({
      effects: Ms.of(!0)
    }), !0);
    class Is {
      constructor(ss, Cs) {
        this.active = ss, this.context = Cs, this.time = Date.now(), this.updates = [], this.done = void 0
      }
    }
    const Ys = os.p.fromClass(class {
        constructor(ss) {
          this.view = ss, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = !1, this.composing = 0;
          for (let Cs of ss.state.field(Ws).active) Cs.isPending && this.startQuery(Cs)
        }
        update(ss) {
          let Cs = ss.state.field(Ws),
            ts = ss.state.facet(Ss);
          if (!ss.selectionSet && !ss.docChanged && ss.startState.field(Ws) == Cs) return;
          let ks = ss.transactions.some((ss => {
            let Cs = Ls(ss, ts);
            return 8 & Cs || (ss.selection || ss.docChanged) && !(3 & Cs)
          }));
          for (let Os = 0; Os < this.running.length; Os++) {
            let Cs = this.running[Os];
            if (ks || Cs.context.abortOnDocChange && ss.docChanged || Cs.updates.length + ss.transactions.length > 50 && Date.now() - Cs.time > 1e3) {
              for (let ss of Cs.context.abortListeners) try {
                ss()
              } catch (Ps) {
                (0, os.Z)(this.view.state, Ps)
              }
              Cs.context.abortListeners = null, this.running.splice(Os--, 1)
            } else Cs.updates.push(...ss.transactions)
          }
          this.debounceUpdate > -1 && clearTimeout(this.debounceUpdate), ss.transactions.some((ss => ss.effects.some((ss => ss.is(Ms))))) && (this.pendingStart = !0);
          let Es = this.pendingStart ? 50 : ts.activateOnTypingDelay;
          if (this.debounceUpdate = Cs.active.some((ss => ss.isPending && !this.running.some((Cs => Cs.active.source == ss.source)))) ? setTimeout((() => this.startUpdate()), Es) : -1, 0 != this.composing)
            for (let os of ss.transactions) os.isUserEvent("input.type") ? this.composing = 2 : 2 == this.composing && os.selection && (this.composing = 3)
        }
        startUpdate() {
          this.debounceUpdate = -1, this.pendingStart = !1;
          let {
            state: ss
          } = this.view, Cs = ss.field(Ws);
          for (let ts of Cs.active) ts.isPending && !this.running.some((ss => ss.active.source == ts.source)) && this.startQuery(ts);
          this.running.length && Cs.open && Cs.open.disabled && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(Ss).updateSyncTime))
        }
        startQuery(ss) {
          let {
            state: Cs
          } = this.view, ts = xs(Cs), ks = new Ps(Cs, ts, ss.explicit, this.view), Es = new Is(ss, ks);
          this.running.push(Es), Promise.resolve(ss.source(ks)).then((ss => {
            Es.context.aborted || (Es.done = ss || null, this.scheduleAccept())
          }), (ss => {
            this.view.dispatch({
              effects: ws.of(null)
            }), (0, os.Z)(this.view.state, ss)
          }))
        }
        scheduleAccept() {
          this.running.every((ss => void 0 !== ss.done)) ? this.accept() : this.debounceAccept < 0 && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(Ss).updateSyncTime))
        }
        accept() {
          var ss;
          this.debounceAccept > -1 && clearTimeout(this.debounceAccept), this.debounceAccept = -1;
          let Cs = [],
            ts = this.view.state.facet(Ss),
            ks = this.view.state.field(Ws);
          for (let os = 0; os < this.running.length; os++) {
            let Es = this.running[os];
            if (void 0 === Es.done) continue;
            if (this.running.splice(os--, 1), Es.done) {
              let ks = xs(Es.updates.length ? Es.updates[0].startState : this.view.state),
                os = Math.min(ks, Es.done.from + (Es.active.explicit ? 0 : 1)),
                Ps = new Us(Es.active.source, Es.active.explicit, os, Es.done, Es.done.from, null !== (ss = Es.done.to) && void 0 !== ss ? ss : ks);
              for (let ss of Es.updates) Ps = Ps.update(ss, ts);
              if (Ps.hasResult()) {
                Cs.push(Ps);
                continue
              }
            }
            let Ps = ks.active.find((ss => ss.source == Es.active.source));
            if (Ps && Ps.isPending)
              if (null == Es.done) {
                let ss = new gs(Es.active.source, 0);
                for (let Cs of Es.updates) ss = ss.update(Cs, ts);
                ss.isPending || Cs.push(ss)
              } else this.startQuery(Ps)
          }(Cs.length || ks.open && ks.open.disabled) && this.view.dispatch({
            effects: ys.of(Cs)
          })
        }
      }, {
        eventHandlers: {
          blur(ss) {
            let Cs = this.view.state.field(Ws, !1);
            if (Cs && Cs.tooltip && this.view.state.facet(Ss).closeOnBlur) {
              let ts = Cs.open && (0, os.F)(this.view, Cs.open.tooltip);
              ts && ts.dom.contains(ss.relatedTarget) || setTimeout((() => this.view.dispatch({
                effects: ws.of(null)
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
      ds = "object" == typeof navigator && /Win/.test(navigator.platform),
      es = ks.v.highest(os.i.domEventHandlers({
        keydown(ss, Cs) {
          let ts = Cs.state.field(Ws, !1);
          if (!ts || !ts.open || ts.open.disabled || ts.open.selected < 0 || ss.key.length > 1 || ss.ctrlKey && (!ds || !ss.altKey) || ss.metaKey) return !1;
          let ks = ts.open.options[ts.open.selected],
            os = ts.active.find((ss => ss.source == ks.source)),
            Es = ks.completion.commitCharacters || os.result.commitCharacters;
          return Es && Es.indexOf(ss.key) > -1 && is(Cs, ks), !1
        }
      })),
      Ns = os.i.baseTheme({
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
    class ms {
      constructor(ss, Cs, ts, ks) {
        this.field = ss, this.line = Cs, this.from = ts, this.to = ks
      }
    }
    class sC {
      constructor(ss, Cs, ts) {
        this.field = ss, this.from = Cs, this.to = ts
      }
      map(ss) {
        let Cs = ss.mapPos(this.from, -1, ks.s.TrackDel),
          ts = ss.mapPos(this.to, 1, ks.s.TrackDel);
        return null == Cs || null == ts ? null : new sC(this.field, Cs, ts)
      }
    }
    class CC {
      constructor(ss, Cs) {
        this.lines = ss, this.fieldPositions = Cs
      }
      instantiate(ss, Cs) {
        let ts = [],
          ks = [Cs],
          os = ss.doc.lineAt(Cs),
          Ps = /^\s*/.exec(os.text)[0];
        for (let zs of this.lines) {
          if (ts.length) {
            let ts = Ps,
              os = /^\t*/.exec(zs)[0].length;
            for (let Cs = 0; Cs < os; Cs++) ts += ss.facet(Es.U);
            ks.push(Cs + ts.length - os), zs = ts + zs.slice(os)
          }
          ts.push(zs), Cs += zs.length + 1
        }
        let Os = this.fieldPositions.map((ss => new sC(ss.field, ks[ss.line] + ss.from, ks[ss.line] + ss.to)));
        return {
          text: ts,
          LT: Os
        }
      }
      static parse(ss) {
        let Cs, ts = [],
          ks = [],
          os = [];
        for (let Es of ss.split(/\r\n?|\n/)) {
          for (; Cs = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(Es);) {
            let ss = Cs[1] ? +Cs[1] : null,
              Ps = Cs[2] || Cs[3] || "",
              Os = -1,
              zs = Ps.replace(/\\[{}]/g, (ss => ss[1]));
            for (let Cs = 0; Cs < ts.length; Cs++)(null != ss ? ts[Cs].seq == ss : zs && ts[Cs].name == zs) && (Os = Cs);
            if (Os < 0) {
              let Cs = 0;
              for (; Cs < ts.length && (null == ss || null != ts[Cs].seq && ts[Cs].seq < ss);) Cs++;
              ts.splice(Cs, 0, {
                seq: ss,
                name: zs
              }), Os = Cs;
              for (let ss of os) ss.field >= Os && ss.field++
            }
            for (let ts of os)
              if (ts.line == ks.length && ts.from > Cs.index) {
                let ss = Cs[2] ? 3 + (Cs[1] || "").length : 2;
                ts.from -= ss, ts.to -= ss
              } os.push(new ms(Os, ks.length, Cs.index, Cs.index + zs.length)), Es = Es.slice(0, Cs.index) + Ps + Es.slice(Cs.index + Cs[0].length)
          }
          Es = Es.replace(/\\([{}])/g, ((ss, Cs, ts) => {
            for (let Es of os) Es.line == ks.length && Es.from > ts && (Es.from--, Es.to--);
            return Cs
          })), ks.push(Es)
        }
        return new CC(ks, os)
      }
    }
    let tC = os.b.widget({
        widget: new class extends os.s {
          toDOM() {
            let ss = document.createElement("span");
            return ss.className = "cm-snippetFieldPosition", ss
          }
          ignoreEvent() {
            return !1
          }
        }
      }),
      kC = os.b.mark({
        class: "cm-snippetField"
      });
    class oC {
      constructor(ss, Cs) {
        this.LT = ss, this.active = Cs, this.deco = os.b.set(ss.map((ss => (ss.from == ss.to ? tC : kC).range(ss.from, ss.to))), !0)
      }
      map(ss) {
        let Cs = [];
        for (let ts of this.LT) {
          let ks = ts.map(ss);
          if (!ks) return null;
          Cs.push(ks)
        }
        return new oC(Cs, this.active)
      }
      selectionInsideField(ss) {
        return ss.LT.every((ss => this.LT.some((Cs => Cs.field == this.active && Cs.from <= ss.from && Cs.to >= ss.to))))
      }
    }
    const EC = ks.C.define({
        map: (ss, Cs) => ss && ss.map(Cs)
      }),
      PC = ks.C.define(),
      OC = ks.D.define({
        create: () => null,
        update(ss, Cs) {
          for (let ts of Cs.effects) {
            if (ts.is(EC)) return ts.value;
            if (ts.is(PC) && ss) return new oC(ss.LT, ts.value)
          }
          return ss && Cs.docChanged && (ss = ss.map(Cs.changes)), ss && Cs.selection && !ss.selectionInsideField(Cs.selection) && (ss = null), ss
        },
        provide: ss => os.i.Nk.from(ss, (ss => ss ? ss.deco : os.b.none))
      });

    function zC(ss, Cs) {
      return ks.j.create(ss.filter((ss => ss.field == Cs)).map((ss => ks.j.range(ss.from, ss.to))))
    }

    function hC(ss) {
      let Cs = CC.parse(ss);
      return (ss, ts, os, Es) => {
        let {
          text: Ps,
          LT: Os
        } = Cs.instantiate(ss.state, os), {
          main: zs
        } = ss.state.selection, hs = {
          changes: {
            from: os,
            to: Es == zs.from ? zs.to : Es,
            insert: ks.H.of(Ps)
          },
          scrollIntoView: !0,
          annotations: ts ? [qs.of(ts), ks.J.userEvent.of("input.complete")] : void 0
        };
        if (Os.length && (hs.selection = zC(Os, 0)), Os.some((ss => ss.field > 0))) {
          let Cs = new oC(Os, 0),
            ts = hs.effects = [EC.of(Cs)];
          void 0 === ss.state.field(OC, !1) && ts.push(ks.C.appendConfig.of([OC, qC, HC, Ns]))
        }
        ss.dispatch(ss.state.update(hs))
      }
    }

    function pC(ss) {
      return Cs => {
        let {
          state: ts,
          dispatch: ks
        } = Cs, os = ts.field(OC, !1);
        if (!os || ss < 0 && 0 == os.active) return !1;
        let Es = os.active + ss,
          Ps = ss > 0 && !os.LT.some((Cs => Cs.field == Es + ss));
        return ks(ts.update({
          selection: zC(os.LT, Es),
          effects: EC.of(Ps ? null : new oC(os.LT, Es)),
          scrollIntoView: !0
        })), !0
      }
    }
    const xC = [{
        key: "Tab",
        run: pC(1),
        shift: pC(-1)
      }, {
        key: "Escape",
        run: ss => {
          let {
            state: Cs,
            dispatch: ts
          } = ss;
          return !!Cs.field(OC, !1) && (ts(Cs.update({
            effects: EC.of(null)
          })), !0)
        }
      }],
      DC = ks.q.define({
        combine: ss => ss.length ? ss[0] : xC
      }),
      qC = ks.v.highest(os.V.compute([DC], (ss => ss.facet(DC))));

    function fC(ss, Cs) {
      return {
        ...Cs,
        apply: hC(ss)
      }
    }
    const HC = os.i.domEventHandlers({
      mousedown(ss, Cs) {
        let ts, ks = Cs.state.field(OC, !1);
        if (!ks || null == (ts = Cs.posAtCoords({
            x: ss.clientX,
            y: ss.clientY
          }))) return !1;
        let os = ks.LT.find((ss => ss.from <= ts && ss.to >= ts));
        return !(!os || os.field == ks.active) && (Cs.dispatch({
          selection: zC(ks.LT, os.field),
          effects: EC.of(ks.LT.some((ss => ss.field > os.field)) ? new oC(ks.LT, os.field) : null),
          scrollIntoView: !0
        }), !0)
      }
    });
    const TC = {
        brackets: ["(", "[", "{", "'", '"'],
        before: ")]}:;>",
        stringPrefixes: []
      },
      MC = ks.C.define({
        map(ss, Cs) {
          let ts = Cs.mapPos(ss, -1, ks.s.TrackAfter);
          return null == ts ? void 0 : ts
        }
      }),
      wC = new class extends ks.z {};
    wC.startSide = 1, wC.endSide = -1;
    const XC = ks.D.define({
      create: () => ks.y.empty,
      update(ss, Cs) {
        if (ss = ss.map(Cs.changes), Cs.selection) {
          let ts = Cs.state.doc.lineAt(Cs.selection.main.head);
          ss = ss.update({
            filter: ss => ss >= ts.from && ss <= ts.to
          })
        }
        for (let ts of Cs.effects) ts.is(MC) && (ss = ss.update({
          add: [wC.range(ts.value, ts.value + 1)]
        }));
        return ss
      }
    });

    function AC() {
      return [lC, XC]
    }
    const SC = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";

    function uC(ss) {
      for (let Cs = 0; Cs < 16; Cs += 2)
        if (SC.charCodeAt(Cs) == ss) return SC.charAt(Cs + 1);
      return (0, ks.db)(ss < 128 ? ss : ss + 1)
    }

    function nC(ss, Cs) {
      return ss.languageDataAt("closeBrackets", Cs)[0] || TC
    }
    const vC = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      lC = os.i.inputHandler.of(((ss, Cs, ts, os) => {
        if ((vC ? ss.composing : ss.compositionStarted) || ss.state.readOnly) return !1;
        let Es = ss.state.selection.main;
        if (os.length > 2 || 2 == os.length && 1 == (0, ks.P)((0, ks.L)(os, 0)) || Cs != Es.from || ts != Es.to) return !1;
        let Ps = function(ss, Cs) {
          let ts = nC(ss, ss.selection.main.head),
            os = ts.brackets || TC.brackets;
          for (let Es of os) {
            let Ps = uC((0, ks.L)(Es, 0));
            if (Cs == Es) return Ps == Es ? bC(ss, Es, os.indexOf(Es + Es + Es) > -1, ts) : FC(ss, Es, Ps, ts.before || TC.before);
            if (Cs == Ps && GC(ss, ss.selection.main.from)) return BC(ss, Es, Ps)
          }
          return null
        }(ss.state, os);
        return !!Ps && (ss.dispatch(Ps), !0)
      })),
      VC = [{
        key: "Backspace",
        run: ss => {
          let {
            state: Cs,
            dispatch: ts
          } = ss;
          if (Cs.readOnly) return !1;
          let os = nC(Cs, Cs.selection.main.head).brackets || TC.brackets,
            Es = null,
            Ps = Cs.changeByRange((ss => {
              if (ss.empty) {
                let ts = function(ss, Cs) {
                  let ts = ss.sliceString(Cs - 2, Cs);
                  return (0, ks.P)((0, ks.L)(ts, 0)) == ts.length ? ts : ts.slice(1)
                }(Cs.doc, ss.head);
                for (let Es of os)
                  if (Es == ts && aC(Cs.doc, ss.head) == uC((0, ks.L)(Es, 0))) return {
                    changes: {
                      from: ss.head - Es.length,
                      to: ss.head + Es.length
                    },
                    range: ks.j.cursor(ss.head - Es.length)
                  }
              }
              return {
                range: Es = ss
              }
            }));
          return Es || ts(Cs.update(Ps, {
            scrollIntoView: !0,
            userEvent: "delete.backward"
          })), !Es
        }
      }];

    function GC(ss, Cs) {
      let ts = !1;
      return ss.field(XC).between(0, ss.doc.length, (ss => {
        ss == Cs && (ts = !0)
      })), ts
    }

    function aC(ss, Cs) {
      let ts = ss.sliceString(Cs, Cs + 2);
      return ts.slice(0, (0, ks.P)((0, ks.L)(ts, 0)))
    }

    function FC(ss, Cs, ts, os) {
      let Es = null,
        Ps = ss.changeByRange((Ps => {
          if (!Ps.empty) return {
            changes: [{
              insert: Cs,
              from: Ps.from
            }, {
              insert: ts,
              from: Ps.to
            }],
            effects: MC.of(Ps.to + Cs.length),
            range: ks.j.range(Ps.anchor + Cs.length, Ps.head + Cs.length)
          };
          let Os = aC(ss.doc, Ps.head);
          return !Os || /\s/.test(Os) || os.indexOf(Os) > -1 ? {
            changes: {
              insert: Cs + ts,
              from: Ps.head
            },
            effects: MC.of(Ps.head + Cs.length),
            range: ks.j.cursor(Ps.head + Cs.length)
          } : {
            range: Es = Ps
          }
        }));
      return Es ? null : ss.update(Ps, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function BC(ss, Cs, ts) {
      let os = null,
        Es = ss.changeByRange((Cs => Cs.empty && aC(ss.doc, Cs.head) == ts ? {
          changes: {
            from: Cs.head,
            to: Cs.head + ts.length,
            insert: ts
          },
          range: ks.j.cursor(Cs.head + ts.length)
        } : os = {
          range: Cs
        }));
      return os ? null : ss.update(Es, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function bC(ss, Cs, ts, os) {
      let Ps = os.stringPrefixes || TC.stringPrefixes,
        Os = null,
        zs = ss.changeByRange((os => {
          if (!os.empty) return {
            changes: [{
              insert: Cs,
              from: os.from
            }, {
              insert: Cs,
              from: os.to
            }],
            effects: MC.of(os.to + Cs.length),
            range: ks.j.range(os.anchor + Cs.length, os.head + Cs.length)
          };
          let zs, hs = os.head,
            ps = aC(ss.doc, hs);
          if (ps == Cs) {
            if (cC(ss, hs)) return {
              changes: {
                insert: Cs + Cs,
                from: hs
              },
              effects: MC.of(hs + Cs.length),
              range: ks.j.cursor(hs + Cs.length)
            };
            if (GC(ss, hs)) {
              let os = ts && ss.sliceDoc(hs, hs + 3 * Cs.length) == Cs + Cs + Cs ? Cs + Cs + Cs : Cs;
              return {
                changes: {
                  from: hs,
                  to: hs + os.length,
                  insert: os
                },
                range: ks.j.cursor(hs + os.length)
              }
            }
          } else {
            if (ts && ss.sliceDoc(hs - 2 * Cs.length, hs) == Cs + Cs && (zs = KC(ss, hs - 2 * Cs.length, Ps)) > -1 && cC(ss, zs)) return {
              changes: {
                insert: Cs + Cs + Cs + Cs,
                from: hs
              },
              effects: MC.of(hs + Cs.length),
              range: ks.j.cursor(hs + Cs.length)
            };
            if (ss.charCategorizer(hs)(ps) != ks.g.Word && KC(ss, hs, Ps) > -1 && ! function(ss, Cs, ts, ks) {
                let os = (0, Es.eb)(ss).resolveInner(Cs, -1),
                  Ps = ks.reduce(((ss, Cs) => Math.max(ss, Cs.length)), 0);
                for (let Es = 0; Es < 5; Es++) {
                  let Es = ss.sliceDoc(os.from, Math.min(os.to, os.from + ts.length + Ps)),
                    Os = Es.indexOf(ts);
                  if (!Os || Os > -1 && ks.indexOf(Es.slice(0, Os)) > -1) {
                    let Cs = os.firstChild;
                    for (; Cs && Cs.from == os.from && Cs.to - Cs.from > ts.length + Os;) {
                      if (ss.sliceDoc(Cs.to - ts.length, Cs.to) == ts) return !1;
                      Cs = Cs.firstChild
                    }
                    return !0
                  }
                  let zs = os.to == Cs && os.parent;
                  if (!zs) break;
                  os = zs
                }
                return !1
              }(ss, hs, Cs, Ps)) return {
              changes: {
                insert: Cs + Cs,
                from: hs
              },
              effects: MC.of(hs + Cs.length),
              range: ks.j.cursor(hs + Cs.length)
            }
          }
          return {
            range: Os = os
          }
        }));
      return Os ? null : ss.update(zs, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function cC(ss, Cs) {
      let ts = (0, Es.eb)(ss).resolveInner(Cs + 1);
      return ts.parent && ts.from == Cs
    }

    function KC(ss, Cs, ts) {
      let os = ss.charCategorizer(Cs);
      if (os(ss.sliceDoc(Cs - 1, Cs)) != ks.g.Word) return Cs;
      for (let Es of ts) {
        let ts = Cs - Es.length;
        if (ss.sliceDoc(ts, Cs) == Es && os(ss.sliceDoc(ts - 1, ts)) != ks.g.Word) return ts
      }
      return -1
    }

    function RC() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [es, Ws, Ss.of(ss), Ys, gC, Ns]
    }
    const LC = [{
        key: "Ctrl-Space",
        run: Qs
      }, {
        mac: "Alt-`",
        run: Qs
      }, {
        mac: "Alt-i",
        run: Qs
      }, {
        key: "Escape",
        run: ss => {
          let Cs = ss.state.field(Ws, !1);
          return !(!Cs || !Cs.active.some((ss => 0 != ss.state))) && (ss.dispatch({
            effects: ws.of(null)
          }), !0)
        }
      }, {
        key: "ArrowDown",
        run: Zs(!0)
      }, {
        key: "ArrowUp",
        run: Zs(!1)
      }, {
        key: "PageDown",
        run: Zs(!0, "page")
      }, {
        key: "PageUp",
        run: Zs(!1, "page")
      }, {
        key: "Enter",
        run: ss => {
          let Cs = ss.state.field(Ws, !1);
          return !(ss.state.readOnly || !Cs || !Cs.open || Cs.open.selected < 0 || Cs.open.disabled || Date.now() - Cs.open.timestamp < ss.state.facet(Ss).interactionDelay) && is(ss, Cs.open.options[Cs.open.selected])
        }
      }],
      gC = ks.v.highest(os.V.computeN([Ss], (ss => ss.facet(Ss).defaultKeymap ? [LC] : [])))
  },
  56166: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => hs,
      h: () => Ds,
      i: () => ps,
      k: () => xs
    });
    var ks = ts(56034);
    class os {
      constructor(ss, Cs, ts, ks) {
        this.origin = ss, this.changes = Cs, this.effects = ts, this.clientID = ks
      }
    }
    class Es {
      constructor(ss, Cs) {
        this.version = ss, this.unconfirmed = Cs
      }
    }
    const Ps = ks.q.define({
        combine(ss) {
          let Cs = (0, ks.T)(ss, {
            startVersion: 0,
            clientID: null,
            sharedEffects: () => []
          }, {
            generatedID: ss => ss
          });
          return null == Cs.clientID && (Cs.clientID = ss.length && ss[0].generatedID || ""), Cs
        }
      }),
      Os = ks.d.define(),
      zs = ks.D.define({
        create: ss => new Es(ss.facet(Ps).startVersion, []),
        update(ss, Cs) {
          let ts = Cs.annotation(Os);
          if (ts) return ts;
          let {
            sharedEffects: ks,
            clientID: zs
          } = Cs.startState.facet(Ps), hs = ks(Cs);
          return hs.length || !Cs.changes.empty ? new Es(ss.version, ss.unconfirmed.concat(new os(Cs, Cs.changes, hs, zs))) : ss
        }
      });

    function hs() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [zs, Ps.of(Object.assign({
        generatedID: Math.floor(1e9 * Math.random()).toString(36)
      }, ss))]
    }

    function ps(ss, Cs) {
      let {
        version: ts,
        unconfirmed: hs
      } = ss.field(zs), {
        clientID: ps
      } = ss.facet(Ps);
      ts += Cs.length;
      let xs = [],
        Ds = null,
        qs = 0;
      for (let os of Cs) {
        let ss = qs < hs.length ? hs[qs] : null;
        ss && ss.clientID == os.clientID ? (Ds && (Ds = Ds.map(ss.changes, !0)), xs = ks.C.mapEffects(xs, os.changes), qs++) : (xs = ks.C.mapEffects(xs, os.changes), os.effects && (xs = xs.concat(os.effects)), Ds = Ds ? Ds.compose(os.changes) : os.changes)
      }
      if (qs && (hs = hs.slice(qs)), hs.length && (Ds && (hs = hs.map((ss => {
          let Cs = ss.changes.map(Ds);
          return Ds = Ds.map(ss.changes, !0), new os(ss.origin, Cs, ks.C.mapEffects(ss.effects, Ds), ps)
        }))), xs.length)) {
        let ss = hs.reduce(((ss, Cs) => ss.compose(Cs.changes)), ks.ChangeSet.empty(hs[0].changes.length));
        xs = ks.C.mapEffects(xs, ss)
      }
      return Ds ? ss.update({
        changes: Ds,
        effects: xs,
        annotations: [ks.J.addToHistory.of(!1), ks.J.remote.of(!0), Os.of(new Es(ts, hs))],
        filter: !1
      }) : ss.update({
        annotations: [Os.of(new Es(ts, hs))]
      })
    }

    function xs(ss) {
      return ss.field(zs).unconfirmed
    }

    function Ds(ss) {
      return ss.field(zs).version
    }
  },
  56076: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => MC
    });
    var ks = ts(56062);
    class os {
      constructor(ss, Cs, ts, ks, os, Es, Ps, Os, zs) {
        let hs = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          ps = arguments.length > 10 ? arguments[10] : void 0;
        this.p = ss, this.stack = Cs, this.state = ts, this.reducePos = ks, this.pos = os, this.score = Es, this.buffer = Ps, this.bufferBase = Os, this.curContext = zs, this.lookAhead = hs, this.parent = ps
      }
      toString() {
        return `[${this.stack.filter(((ss,Cs)=>Cs%3==0)).concat(this.state)}]@${this.pos}${this.score?"!"+this.score:""}`
      }
      static start(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          ks = ss.parser.context;
        return new os(ss, [], Cs, ts, ts, 0, [], 0, ks ? new Es(ks, ks.start) : null, 0, null)
      }
      get context() {
        return this.curContext ? this.curContext.context : null
      }
      pushState(ss, Cs) {
        this.stack.push(this.state, Cs, this.bufferBase + this.buffer.length), this.state = ss
      }
      reduce(ss) {
        var Cs;
        let ts = ss >> 19,
          ks = 65535 & ss,
          {
            parser: os
          } = this.p,
          Es = this.reducePos < this.pos - 25 && this.setLookAhead(this.pos),
          Ps = os.dynamicPrecedence(ks);
        if (Ps && (this.score += Ps), 0 == ts) return this.pushState(os.getGoto(this.state, ks, !0), this.reducePos), ks < os.minRepeatTerm && this.storeNode(ks, this.reducePos, this.reducePos, Es ? 8 : 4, !0), void this.reduceContext(ks, this.reducePos);
        let Os = this.stack.length - 3 * (ts - 1) - (262144 & ss ? 6 : 0),
          zs = Os ? this.stack[Os - 2] : this.p.LT[0].from,
          hs = this.reducePos - zs;
        hs >= 2e3 && !(null === (Cs = this.p.parser.nodeSet.types[ks]) || void 0 === Cs ? void 0 : Cs.isAnonymous) && (zs == this.p.lastBigReductionStart ? (this.p.bigReductionCount++, this.p.lastBigReductionSize = hs) : this.p.lastBigReductionSize < hs && (this.p.bigReductionCount = 1, this.p.lastBigReductionStart = zs, this.p.lastBigReductionSize = hs));
        let ps = Os ? this.stack[Os - 1] : 0,
          xs = this.bufferBase + this.buffer.length - ps;
        if (ks < os.minRepeatTerm || 131072 & ss) {
          let ss = os.stateFlag(this.state, 1) ? this.pos : this.reducePos;
          this.storeNode(ks, zs, ss, xs + 4, !0)
        }
        if (262144 & ss) this.state = this.stack[Os];
        else {
          let ss = this.stack[Os - 3];
          this.state = os.getGoto(ss, ks, !0)
        }
        for (; this.stack.length > Os;) this.stack.pop();
        this.reduceContext(ks, zs)
      }
      storeNode(ss, Cs, ts) {
        let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
          os = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (0 == ss && (!this.stack.length || this.stack[this.stack.length - 1] < this.buffer.length + this.bufferBase)) {
          let ss = this,
            ks = this.buffer.length;
          if (0 == ks && ss.parent && (ks = ss.bufferBase - ss.parent.bufferBase, ss = ss.parent), ks > 0 && 0 == ss.buffer[ks - 4] && ss.buffer[ks - 1] > -1) {
            if (Cs == ts) return;
            if (ss.buffer[ks - 2] >= Cs) return void(ss.buffer[ks - 2] = ts)
          }
        }
        if (os && this.pos != ts) {
          let os = this.buffer.length;
          if (os > 0 && (0 != this.buffer[os - 4] || this.buffer[os - 1] < 0)) {
            let ss = !1;
            for (let Cs = os; Cs > 0 && this.buffer[Cs - 2] > ts; Cs -= 4)
              if (this.buffer[Cs - 1] >= 0) {
                ss = !0;
                break
              } if (ss)
              for (; os > 0 && this.buffer[os - 2] > ts;) this.buffer[os] = this.buffer[os - 4], this.buffer[os + 1] = this.buffer[os - 3], this.buffer[os + 2] = this.buffer[os - 2], this.buffer[os + 3] = this.buffer[os - 1], os -= 4, ks > 4 && (ks -= 4)
          }
          this.buffer[os] = ss, this.buffer[os + 1] = Cs, this.buffer[os + 2] = ts, this.buffer[os + 3] = ks
        } else this.buffer.push(ss, Cs, ts, ks)
      }
      shift(ss, Cs, ts, ks) {
        if (131072 & ss) this.pushState(65535 & ss, this.pos);
        else if (0 == (262144 & ss)) {
          let os = ss,
            {
              parser: Es
            } = this.p;
          this.pos = ks;
          let Ps = Es.stateFlag(os, 1);
          !Ps && (ks > ts || Cs <= Es.maxNode) && (this.reducePos = ks), this.pushState(os, Ps ? ts : Math.min(ts, this.reducePos)), this.shiftContext(Cs, ts), Cs <= Es.maxNode && this.buffer.push(Cs, ts, ks, 4)
        } else this.pos = ks, this.shiftContext(Cs, ts), Cs <= this.p.parser.maxNode && this.buffer.push(Cs, ts, ks, 4)
      }
      apply(ss, Cs, ts, ks) {
        65536 & ss ? this.reduce(ss) : this.shift(ss, Cs, ts, ks)
      }
      useNode(ss, Cs) {
        let ts = this.p.reused.length - 1;
        (ts < 0 || this.p.reused[ts] != ss) && (this.p.reused.push(ss), ts++);
        let ks = this.pos;
        this.reducePos = this.pos = ks + ss.length, this.pushState(Cs, ks), this.buffer.push(ts, ks, this.reducePos, -1), this.curContext && this.updateContext(this.curContext.tracker.reuse(this.curContext.context, ss, this, this.p.stream.reset(this.pos - ss.length)))
      }
      split() {
        let ss = this,
          Cs = ss.buffer.length;
        for (; Cs > 0 && ss.buffer[Cs - 2] > ss.reducePos;) Cs -= 4;
        let ts = ss.buffer.slice(Cs),
          ks = ss.bufferBase + Cs;
        for (; ss && ks == ss.bufferBase;) ss = ss.parent;
        return new os(this.p, this.stack.slice(), this.state, this.reducePos, this.pos, this.score, ts, ks, this.curContext, this.lookAhead, ss)
      }
      recoverByDelete(ss, Cs) {
        let ts = ss <= this.p.parser.maxNode;
        ts && this.storeNode(ss, this.pos, Cs, 4), this.storeNode(0, this.pos, Cs, ts ? 8 : 4), this.pos = this.reducePos = Cs, this.score -= 190
      }
      canShift(ss) {
        for (let Cs = new Ps(this);;) {
          let ts = this.p.parser.stateSlot(Cs.state, 4) || this.p.parser.hasAction(Cs.state, ss);
          if (0 == ts) return !1;
          if (0 == (65536 & ts)) return !0;
          Cs.reduce(ts)
        }
      }
      recoverByInsert(ss) {
        if (this.stack.length >= 300) return [];
        let Cs = this.p.parser.nextStates(this.state);
        if (Cs.length > 8 || this.stack.length >= 120) {
          let ts = [];
          for (let ks, os = 0; os < Cs.length; os += 2)(ks = Cs[os + 1]) != this.state && this.p.parser.hasAction(ks, ss) && ts.push(Cs[os], ks);
          if (this.stack.length < 120)
            for (let ss = 0; ts.length < 8 && ss < Cs.length; ss += 2) {
              let ks = Cs[ss + 1];
              ts.some(((ss, Cs) => 1 & Cs && ss == ks)) || ts.push(Cs[ss], ks)
            }
          Cs = ts
        }
        let ts = [];
        for (let ks = 0; ks < Cs.length && ts.length < 4; ks += 2) {
          let ss = Cs[ks + 1];
          if (ss == this.state) continue;
          let os = this.split();
          os.pushState(ss, this.pos), os.storeNode(0, os.pos, os.pos, 4, !0), os.shiftContext(Cs[ks], this.pos), os.reducePos = this.pos, os.score -= 200, ts.push(os)
        }
        return ts
      }
      forceReduce() {
        let {
          parser: ss
        } = this.p, Cs = ss.stateSlot(this.state, 5);
        if (0 == (65536 & Cs)) return !1;
        if (!ss.validAction(this.state, Cs)) {
          let ts = Cs >> 19,
            ks = 65535 & Cs,
            os = this.stack.length - 3 * ts;
          if (os < 0 || ss.getGoto(this.stack[os], ks, !1) < 0) {
            let ss = this.findForcedReduction();
            if (null == ss) return !1;
            Cs = ss
          }
          this.storeNode(0, this.pos, this.pos, 4, !0), this.score -= 100
        }
        return this.reducePos = this.pos, this.reduce(Cs), !0
      }
      findForcedReduction() {
        let {
          parser: ss
        } = this.p, Cs = [], ts = (ks, os) => {
          if (!Cs.includes(ks)) return Cs.push(ks), ss.allActions(ks, (Cs => {
            if (393216 & Cs);
            else if (65536 & Cs) {
              let ts = (Cs >> 19) - os;
              if (ts > 1) {
                let ks = 65535 & Cs,
                  os = this.stack.length - 3 * ts;
                if (os >= 0 && ss.getGoto(this.stack[os], ks, !1) >= 0) return ts << 19 | 65536 | ks
              }
            } else {
              let ss = ts(Cs, os + 1);
              if (null != ss) return ss
            }
          }))
        };
        return ts(this.state, 0)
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
        for (let Cs = 0; Cs < this.stack.length; Cs += 3)
          if (this.stack[Cs] != ss.stack[Cs]) return !1;
        return !0
      }
      get parser() {
        return this.p.parser
      }
      dialectEnabled(ss) {
        return this.p.parser.dialect.flags[ss]
      }
      shiftContext(ss, Cs) {
        this.curContext && this.updateContext(this.curContext.tracker.shift(this.curContext.context, ss, this, this.p.stream.reset(Cs)))
      }
      reduceContext(ss, Cs) {
        this.curContext && this.updateContext(this.curContext.tracker.reduce(this.curContext.context, ss, this, this.p.stream.reset(Cs)))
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
          let Cs = new Es(this.curContext.tracker, ss);
          Cs.hash != this.curContext.hash && this.emitContext(), this.curContext = Cs
        }
      }
      setLookAhead(ss) {
        return !(ss <= this.lookAhead) && (this.emitLookAhead(), this.lookAhead = ss, !0)
      }
      close() {
        this.curContext && this.curContext.tracker.strict && this.emitContext(), this.lookAhead > 0 && this.emitLookAhead()
      }
    }
    class Es {
      constructor(ss, Cs) {
        this.tracker = ss, this.context = Cs, this.hash = ss.strict ? ss.hash(Cs) : 0
      }
    }
    class Ps {
      constructor(ss) {
        this.start = ss, this.state = ss.state, this.stack = ss.stack, this.base = this.stack.length
      }
      reduce(ss) {
        let Cs = 65535 & ss,
          ts = ss >> 19;
        0 == ts ? (this.stack == this.start.stack && (this.stack = this.stack.slice()), this.stack.push(this.state, 0, 0), this.base += 3) : this.base -= 3 * (ts - 1);
        let ks = this.start.p.parser.getGoto(this.stack[this.base - 3], Cs, !0);
        this.state = ks
      }
    }
    class Os {
      constructor(ss, Cs, ts) {
        this.stack = ss, this.pos = Cs, this.index = ts, this.buffer = ss.buffer, 0 == this.index && this.maybeNext()
      }
      static create(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss.bufferBase + ss.buffer.length;
        return new Os(ss, Cs, Cs - ss.bufferBase)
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
        return new Os(this.stack, this.pos, this.index)
      }
    }

    function zs(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uint16Array;
      if ("string" != typeof ss) return ss;
      let ts = null;
      for (let ks = 0, os = 0; ks < ss.length;) {
        let Es = 0;
        for (;;) {
          let Cs = ss.charCodeAt(ks++),
            ts = !1;
          if (126 == Cs) {
            Es = 65535;
            break
          }
          Cs >= 92 && Cs--, Cs >= 34 && Cs--;
          let os = Cs - 32;
          if (os >= 46 && (os -= 46, ts = !0), Es += os, ts) break;
          Es *= 46
        }
        ts ? ts[os++] = Es : ts = new Cs(Es)
      }
      return ts
    }
    class hs {
      constructor() {
        this.start = -1, this.value = -1, this.end = -1, this.extended = -1, this.lookAhead = 0, this.mask = 0, this.context = 0
      }
    }
    const ps = new hs;
    class xs {
      constructor(ss, Cs) {
        this.input = ss, this.LT = Cs, this.chunk = "", this.chunkOff = 0, this.chunk2 = "", this.chunk2Pos = 0, this.next = -1, this.token = ps, this.rangeIndex = 0, this.pos = this.chunkPos = Cs[0].from, this.range = Cs[0], this.end = Cs[Cs.length - 1].to, this.readNext()
      }
      resolveOffset(ss, Cs) {
        let ts = this.range,
          ks = this.rangeIndex,
          os = this.pos + ss;
        for (; os < ts.from;) {
          if (!ks) return null;
          let ss = this.LT[--ks];
          os -= ts.from - ss.to, ts = ss
        }
        for (; Cs < 0 ? os > ts.to : os >= ts.to;) {
          if (ks == this.LT.length - 1) return null;
          let ss = this.LT[++ks];
          os += ss.from - ts.to, ts = ss
        }
        return os
      }
      clipPos(ss) {
        if (ss >= this.range.from && ss < this.range.to) return ss;
        for (let Cs of this.LT)
          if (Cs.to > ss) return Math.max(ss, Cs.from);
        return this.end
      }
      peek(ss) {
        let Cs, ts, ks = this.chunkOff + ss;
        if (ks >= 0 && ks < this.chunk.length) Cs = this.pos + ss, ts = this.chunk.charCodeAt(ks);
        else {
          let ks = this.resolveOffset(ss, 1);
          if (null == ks) return -1;
          if (Cs = ks, Cs >= this.chunk2Pos && Cs < this.chunk2Pos + this.chunk2.length) ts = this.chunk2.charCodeAt(Cs - this.chunk2Pos);
          else {
            let ss = this.rangeIndex,
              ks = this.range;
            for (; ks.to <= Cs;) ks = this.LT[++ss];
            this.chunk2 = this.input.chunk(this.chunk2Pos = Cs), Cs + this.chunk2.length > ks.to && (this.chunk2 = this.chunk2.slice(0, ks.to - Cs)), ts = this.chunk2.charCodeAt(0)
          }
        }
        return Cs >= this.token.lookAhead && (this.token.lookAhead = Cs + 1), ts
      }
      acceptToken(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ts = Cs ? this.resolveOffset(Cs, -1) : this.pos;
        if (null == ts || ts < this.token.start) throw new RangeError("Token end out of bounds");
        this.token.value = ss, this.token.end = ts
      }
      acceptTokenTo(ss, Cs) {
        this.token.value = ss, this.token.end = Cs
      }
      getChunk() {
        if (this.pos >= this.chunk2Pos && this.pos < this.chunk2Pos + this.chunk2.length) {
          let {
            chunk: ss,
            chunkPos: Cs
          } = this;
          this.chunk = this.chunk2, this.chunkPos = this.chunk2Pos, this.chunk2 = ss, this.chunk2Pos = Cs, this.chunkOff = this.pos - this.chunkPos
        } else {
          this.chunk2 = this.chunk, this.chunk2Pos = this.chunkPos;
          let ss = this.input.chunk(this.pos),
            Cs = this.pos + ss.length;
          this.chunk = Cs > this.range.to ? ss.slice(0, this.range.to - this.pos) : ss, this.chunkPos = this.pos, this.chunkOff = 0
        }
      }
      readNext() {
        return this.chunkOff >= this.chunk.length && (this.getChunk(), this.chunkOff == this.chunk.length) ? this.next = -1 : this.next = this.chunk.charCodeAt(this.chunkOff)
      }
      advance() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        for (this.chunkOff += ss; this.pos + ss >= this.range.to;) {
          if (this.rangeIndex == this.LT.length - 1) return this.setDone();
          ss -= this.range.to - this.pos, this.range = this.LT[++this.rangeIndex], this.pos = this.range.from
        }
        return this.pos += ss, this.pos >= this.token.lookAhead && (this.token.lookAhead = this.pos + 1), this.readNext()
      }
      setDone() {
        return this.pos = this.chunkPos = this.end, this.range = this.LT[this.rangeIndex = this.LT.length - 1], this.chunk = "", this.next = -1
      }
      reset(ss, Cs) {
        if (Cs ? (this.token = Cs, Cs.start = ss, Cs.lookAhead = ss + 1, Cs.value = Cs.extended = -1) : this.token = ps, this.pos != ss) {
          if (this.pos = ss, ss == this.end) return this.setDone(), this;
          for (; ss < this.range.from;) this.range = this.LT[--this.rangeIndex];
          for (; ss >= this.range.to;) this.range = this.LT[++this.rangeIndex];
          ss >= this.chunkPos && ss < this.chunkPos + this.chunk.length ? this.chunkOff = ss - this.chunkPos : (this.chunk = "", this.chunkOff = 0), this.readNext()
        }
        return this
      }
      read(ss, Cs) {
        if (ss >= this.chunkPos && Cs <= this.chunkPos + this.chunk.length) return this.chunk.slice(ss - this.chunkPos, Cs - this.chunkPos);
        if (ss >= this.chunk2Pos && Cs <= this.chunk2Pos + this.chunk2.length) return this.chunk2.slice(ss - this.chunk2Pos, Cs - this.chunk2Pos);
        if (ss >= this.range.from && Cs <= this.range.to) return this.input.read(ss, Cs);
        let ts = "";
        for (let ks of this.LT) {
          if (ks.from >= Cs) break;
          ks.to > ss && (ts += this.input.read(Math.max(ks.from, ss), Math.min(ks.to, Cs)))
        }
        return ts
      }
    }
    class Ds {
      constructor(ss, Cs) {
        this.data = ss, this.id = Cs
      }
      token(ss, Cs) {
        let {
          parser: ts
        } = Cs.p;
        Hs(this.data, ss, Cs, this.id, ts.data, ts.tokenPrecTable)
      }
    }
    Ds.prototype.contextual = Ds.prototype.fallback = Ds.prototype.extend = !1;
    class qs {
      constructor(ss, Cs, ts) {
        this.precTable = Cs, this.elseToken = ts, this.data = "string" == typeof ss ? zs(ss) : ss
      }
      token(ss, Cs) {
        let ts = ss.pos,
          ks = 0;
        for (;;) {
          let ts = ss.next < 0,
            os = ss.resolveOffset(1, 1);
          if (Hs(this.data, ss, Cs, 0, this.data, this.precTable), ss.token.value > -1) break;
          if (null == this.elseToken) return;
          if (ts || ks++, null == os) break;
          ss.reset(os, ss.token)
        }
        ks && (ss.reset(ts, ss.token), ss.acceptToken(this.elseToken, ks))
      }
    }
    qs.prototype.contextual = Ds.prototype.fallback = Ds.prototype.extend = !1;
    class fs {
      constructor(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.token = ss, this.contextual = !!Cs.contextual, this.fallback = !!Cs.fallback, this.extend = !!Cs.extend
      }
    }

    function Hs(ss, Cs, ts, ks, os, Es) {
      let Ps = 0,
        Os = 1 << ks,
        {
          dialect: zs
        } = ts.p.parser;
      ss: for (; 0 != (Os & ss[Ps]);) {
        let ts = ss[Ps + 1];
        for (let xs = Ps + 3; xs < ts; xs += 2)
          if ((ss[xs + 1] & Os) > 0) {
            let ts = ss[xs];
            if (zs.allows(ts) && (-1 == Cs.token.value || Cs.token.value == ts || Ms(ts, Cs.token.value, os, Es))) {
              Cs.acceptToken(ts);
              break
            }
          } let ks = Cs.next,
          hs = 0,
          ps = ss[Ps + 2];
        if (!(Cs.next < 0 && ps > hs && 65535 == ss[ts + 3 * ps - 3])) {
          for (; hs < ps;) {
            let os = hs + ps >> 1,
              Es = ts + os + (os << 1),
              Os = ss[Es],
              zs = ss[Es + 1] || 65536;
            if (ks < Os) ps = os;
            else {
              if (!(ks >= zs)) {
                Ps = ss[Es + 2], Cs.advance();
                continue ss
              }
              hs = os + 1
            }
          }
          break
        }
        Ps = ss[ts + 3 * ps - 1]
      }
    }

    function Ts(ss, Cs, ts) {
      for (let ks, os = Cs; 65535 != (ks = ss[os]); os++)
        if (ks == ts) return os - Cs;
      return -1
    }

    function Ms(ss, Cs, ts, ks) {
      let os = Ts(ts, ks, Cs);
      return os < 0 || Ts(ts, ks, ss) < os
    }
    const ws = "undefined" != typeof process && {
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
    let Xs = null;

    function As(ss, Cs, ts) {
      let os = ss.cursor(ks.f.IncludeAnonymous);
      for (os.moveTo(Cs);;)
        if (!(ts < 0 ? os.childBefore(Cs) : os.childAfter(Cs)))
          for (;;) {
            if ((ts < 0 ? os.to < Cs : os.from > Cs) && !os.type.isError) return ts < 0 ? Math.max(0, Math.min(os.to - 1, Cs - 25)) : Math.min(ss.length, Math.max(os.from + 1, Cs + 25));
            if (ts < 0 ? os.prevSibling() : os.nextSibling()) break;
            if (!os.parent()) return ts < 0 ? 0 : ss.length
          }
    }
    class Ss {
      constructor(ss, Cs) {
        this.fragments = ss, this.nodeSet = Cs, this.i = 0, this.fragment = null, this.safeFrom = -1, this.safeTo = -1, this.trees = [], this.start = [], this.index = [], this.nextFragment()
      }
      nextFragment() {
        let ss = this.fragment = this.i == this.fragments.length ? null : this.fragments[this.i++];
        if (ss) {
          for (this.safeFrom = ss.openStart ? As(ss.tree, ss.from + ss.offset, 1) - ss.offset : ss.from, this.safeTo = ss.openEnd ? As(ss.tree, ss.to + ss.offset, -1) - ss.offset : ss.to; this.trees.length;) this.trees.pop(), this.start.pop(), this.index.pop();
          this.trees.push(ss.tree), this.start.push(-ss.offset), this.index.push(0), this.nextStart = this.safeFrom
        } else this.nextStart = 1e9
      }
      nodeAt(ss) {
        if (ss < this.nextStart) return null;
        for (; this.fragment && this.safeTo <= ss;) this.nextFragment();
        if (!this.fragment) return null;
        for (;;) {
          let Cs = this.trees.length - 1;
          if (Cs < 0) return this.nextFragment(), null;
          let ts = this.trees[Cs],
            os = this.index[Cs];
          if (os == ts.children.length) {
            this.trees.pop(), this.start.pop(), this.index.pop();
            continue
          }
          let Es = ts.children[os],
            Ps = this.start[Cs] + ts.positions[os];
          if (Ps > ss) return this.nextStart = Ps, null;
          if (Es instanceof ks.x) {
            if (Ps == ss) {
              if (Ps < this.safeFrom) return null;
              let ss = Ps + Es.length;
              if (ss <= this.safeTo) {
                let Cs = Es.prop(ks.i.lookAhead);
                if (!Cs || ss + Cs < this.fragment.to) return Es
              }
            }
            this.index[Cs]++, Ps + Es.length >= Math.max(this.safeFrom, ss) && (this.trees.push(Es), this.start.push(Ps), this.index.push(0))
          } else this.index[Cs]++, this.nextStart = Ps + Es.length
        }
      }
    }
    class us {
      constructor(ss, Cs) {
        this.stream = Cs, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = ss.tokenizers.map((ss => new hs))
      }
      getActions(ss) {
        let Cs = 0,
          ts = null,
          {
            parser: ks
          } = ss.p,
          {
            tokenizers: os
          } = ks,
          Es = ks.stateSlot(ss.state, 3),
          Ps = ss.curContext ? ss.curContext.hash : 0,
          Os = 0;
        for (let zs = 0; zs < os.length; zs++) {
          if (0 == (1 << zs & Es)) continue;
          let ks = os[zs],
            hs = this.tokens[zs];
          if ((!ts || ks.fallback) && ((ks.contextual || hs.start != ss.pos || hs.mask != Es || hs.context != Ps) && (this.updateCachedToken(hs, ks, ss), hs.mask = Es, hs.context = Ps), hs.lookAhead > hs.end + 25 && (Os = Math.max(hs.lookAhead, Os)), 0 != hs.value)) {
            let os = Cs;
            if (hs.extended > -1 && (Cs = this.addActions(ss, hs.extended, hs.end, Cs)), Cs = this.addActions(ss, hs.value, hs.end, Cs), !ks.extend && (ts = hs, Cs > os)) break
          }
        }
        for (; this.actions.length > Cs;) this.actions.pop();
        return Os && ss.setLookAhead(Os), ts || ss.pos != this.stream.end || (ts = new hs, ts.value = ss.p.parser.eofTerm, ts.start = ts.end = ss.pos, Cs = this.addActions(ss, ts.value, ts.end, Cs)), this.mainToken = ts, this.actions
      }
      getMainToken(ss) {
        if (this.mainToken) return this.mainToken;
        let Cs = new hs,
          {
            pos: ts,
            p: ks
          } = ss;
        return Cs.start = ts, Cs.end = Math.min(ts + 1, ks.stream.end), Cs.value = ts == ks.stream.end ? ks.parser.eofTerm : 0, Cs
      }
      updateCachedToken(ss, Cs, ts) {
        let ks = this.stream.clipPos(ts.pos);
        if (Cs.token(this.stream.reset(ks, ss), ts), ss.value > -1) {
          let {
            parser: Cs
          } = ts.p;
          for (let ks = 0; ks < Cs.specialized.length; ks++)
            if (Cs.specialized[ks] == ss.value) {
              let os = Cs.specializers[ks](this.stream.read(ss.start, ss.end), ts);
              if (os >= 0 && ts.p.parser.dialect.allows(os >> 1)) {
                0 == (1 & os) ? ss.value = os >> 1 : ss.extended = os >> 1;
                break
              }
            }
        } else ss.value = 0, ss.end = this.stream.clipPos(ks + 1)
      }
      putAction(ss, Cs, ts, ks) {
        for (let os = 0; os < ks; os += 3)
          if (this.actions[os] == ss) return ks;
        return this.actions[ks++] = ss, this.actions[ks++] = Cs, this.actions[ks++] = ts, ks
      }
      addActions(ss, Cs, ts, ks) {
        let {
          state: os
        } = ss, {
          parser: Es
        } = ss.p, {
          data: Ps
        } = Es;
        for (let Os = 0; Os < 2; Os++)
          for (let ss = Es.stateSlot(os, Os ? 2 : 1);; ss += 3) {
            if (65535 == Ps[ss]) {
              if (1 != Ps[ss + 1]) {
                0 == ks && 2 == Ps[ss + 1] && (ks = this.putAction(as(Ps, ss + 2), Cs, ts, ks));
                break
              }
              ss = as(Ps, ss + 2)
            }
            Ps[ss] == Cs && (ks = this.putAction(as(Ps, ss + 1), Cs, ts, ks))
          }
        return ks
      }
    }
    class ns {
      constructor(ss, Cs, ts, ks) {
        this.parser = ss, this.input = Cs, this.LT = ks, this.recovering = 0, this.nextStackID = 9812, this.minStackPos = 0, this.reused = [], this.stoppedAt = null, this.lastBigReductionStart = -1, this.lastBigReductionSize = 0, this.bigReductionCount = 0, this.stream = new xs(Cs, ks), this.tokens = new us(ss, this.stream), this.topTerm = ss.top[1];
        let {
          from: Es
        } = ks[0];
        this.stacks = [os.start(this, ss.top[0], Es)], this.fragments = ts.length && this.stream.end - Es > 4 * ss.bufferLength ? new Ss(ts, ss.nodeSet) : null
      }
      get parsedPos() {
        return this.minStackPos
      }
      advance() {
        let ss, Cs, ts = this.stacks,
          ks = this.minStackPos,
          os = this.stacks = [];
        if (this.bigReductionCount > 300 && 1 == ts.length) {
          let [ss] = ts;
          for (; ss.forceReduce() && ss.stack.length && ss.stack[ss.stack.length - 2] >= this.lastBigReductionStart;);
          this.bigReductionCount = this.lastBigReductionSize = 0
        }
        for (let Es = 0; Es < ts.length; Es++) {
          let Ps = ts[Es];
          for (;;) {
            if (this.tokens.mainToken = null, Ps.pos > ks) os.push(Ps);
            else {
              if (this.advanceStack(Ps, os, ts)) continue;
              {
                ss || (ss = [], Cs = []), ss.push(Ps);
                let ts = this.tokens.getMainToken(Ps);
                Cs.push(ts.value, ts.end)
              }
            }
            break
          }
        }
        if (!os.length) {
          let Cs = ss && function(ss) {
            let Cs = null;
            for (let ts of ss) {
              let ss = ts.p.stoppedAt;
              (ts.pos == ts.p.stream.end || null != ss && ts.pos > ss) && ts.p.parser.stateFlag(ts.state, 2) && (!Cs || Cs.score < ts.score) && (Cs = ts)
            }
            return Cs
          }(ss);
          if (Cs) return ws && console.log("Finish with " + this.stackID(Cs)), this.stackToTree(Cs);
          if (this.parser.strict) throw ws && ss && console.log("Stuck with token " + (this.tokens.mainToken ? this.parser.getName(this.tokens.mainToken.value) : "none")), new SyntaxError("No parse at " + ks);
          this.recovering || (this.recovering = 5)
        }
        if (this.recovering && ss) {
          let ts = null != this.stoppedAt && ss[0].pos > this.stoppedAt ? ss[0] : this.runRecovery(ss, Cs, os);
          if (ts) return ws && console.log("Force-finish " + this.stackID(ts)), this.stackToTree(ts.forceAll())
        }
        if (this.recovering) {
          let ss = 1 == this.recovering ? 1 : 3 * this.recovering;
          if (os.length > ss)
            for (os.sort(((ss, Cs) => Cs.score - ss.score)); os.length > ss;) os.pop();
          os.some((ss => ss.reducePos > ks)) && this.recovering--
        } else if (os.length > 1) {
          ss: for (let ss = 0; ss < os.length - 1; ss++) {
            let Cs = os[ss];
            for (let ts = ss + 1; ts < os.length; ts++) {
              let ks = os[ts];
              if (Cs.sameState(ks) || Cs.buffer.length > 500 && ks.buffer.length > 500) {
                if (!((Cs.score - ks.score || Cs.buffer.length - ks.buffer.length) > 0)) {
                  os.splice(ss--, 1);
                  continue ss
                }
                os.splice(ts--, 1)
              }
            }
          }
          os.length > 12 && (os.sort(((ss, Cs) => Cs.score - ss.score)), os.splice(12, os.length - 12))
        }
        this.minStackPos = os[0].pos;
        for (let Es = 1; Es < os.length; Es++) os[Es].pos < this.minStackPos && (this.minStackPos = os[Es].pos);
        return null
      }
      stopAt(ss) {
        if (null != this.stoppedAt && this.stoppedAt < ss) throw new RangeError("Can't move stoppedAt forward");
        this.stoppedAt = ss
      }
      advanceStack(ss, Cs, ts) {
        let os = ss.pos,
          {
            parser: Es
          } = this,
          Ps = ws ? this.stackID(ss) + " -> " : "";
        if (null != this.stoppedAt && os > this.stoppedAt) return ss.forceReduce() ? ss : null;
        if (this.fragments) {
          let Cs = ss.curContext && ss.curContext.tracker.strict,
            ts = Cs ? ss.curContext.hash : 0;
          for (let Os = this.fragments.nodeAt(os); Os;) {
            let os = this.parser.nodeSet.types[Os.type.id] == Os.type ? Es.getGoto(ss.state, Os.type.id) : -1;
            if (os > -1 && Os.length && (!Cs || (Os.prop(ks.i.contextHash) || 0) == ts)) return ss.useNode(Os, os), ws && console.log(Ps + this.stackID(ss) + ` (via reuse of ${Es.getName(Os.type.id)})`), !0;
            if (!(Os instanceof ks.x) || 0 == Os.children.length || Os.positions[0] > 0) break;
            let zs = Os.children[0];
            if (!(zs instanceof ks.x && 0 == Os.positions[0])) break;
            Os = zs
          }
        }
        let Os = Es.stateSlot(ss.state, 4);
        if (Os > 0) return ss.reduce(Os), ws && console.log(Ps + this.stackID(ss) + ` (via always-reduce ${Es.getName(65535&Os)})`), !0;
        if (ss.stack.length >= 8400)
          for (; ss.stack.length > 6e3 && ss.forceReduce(););
        let zs = this.tokens.getActions(ss);
        for (let ks = 0; ks < zs.length;) {
          let Os = zs[ks++],
            hs = zs[ks++],
            ps = zs[ks++],
            xs = ks == zs.length || !ts,
            Ds = xs ? ss : ss.split(),
            qs = this.tokens.mainToken;
          if (Ds.apply(Os, hs, qs ? qs.start : Ds.pos, ps), ws && console.log(Ps + this.stackID(Ds) + ` (via ${0==(65536&Os)?"shift":`reduce of ${Es.getName(65535&Os)}`} for ${Es.getName(hs)} @ ${os}${Ds==ss?"":", split"})`), xs) return !0;
          Ds.pos > os ? Cs.push(Ds) : ts.push(Ds)
        }
        return !1
      }
      advanceFully(ss, Cs) {
        let ts = ss.pos;
        for (;;) {
          if (!this.advanceStack(ss, null, null)) return !1;
          if (ss.pos > ts) return vs(ss, Cs), !0
        }
      }
      runRecovery(ss, Cs, ts) {
        let ks = null,
          os = !1;
        for (let Es = 0; Es < ss.length; Es++) {
          let Ps = ss[Es],
            Os = Cs[Es << 1],
            zs = Cs[1 + (Es << 1)],
            hs = ws ? this.stackID(Ps) + " -> " : "";
          if (Ps.deadEnd) {
            if (os) continue;
            if (os = !0, Ps.restart(), ws && console.log(hs + this.stackID(Ps) + " (restarted)"), this.advanceFully(Ps, ts)) continue
          }
          let ps = Ps.split(),
            xs = hs;
          for (let ss = 0; ss < 10 && ps.forceReduce(); ss++) {
            if (ws && console.log(xs + this.stackID(ps) + " (via force-reduce)"), this.advanceFully(ps, ts)) break;
            ws && (xs = this.stackID(ps) + " -> ")
          }
          for (let ss of Ps.recoverByInsert(Os)) ws && console.log(hs + this.stackID(ss) + " (via recover-insert)"), this.advanceFully(ss, ts);
          this.stream.end > Ps.pos ? (zs == Ps.pos && (zs++, Os = 0), Ps.recoverByDelete(Os, zs), ws && console.log(hs + this.stackID(Ps) + ` (via recover-delete ${this.parser.getName(Os)})`), vs(Ps, ts)) : (!ks || ks.score < ps.score) && (ks = ps)
        }
        return ks
      }
      stackToTree(ss) {
        return ss.close(), ks.x.build({
          buffer: Os.create(ss),
          nodeSet: this.parser.nodeSet,
          topID: this.topTerm,
          maxBufferLength: this.parser.bufferLength,
          reused: this.reused,
          start: this.LT[0].from,
          length: ss.pos - this.LT[0].from,
          minRepeatType: this.parser.minRepeatTerm
        })
      }
      stackID(ss) {
        let Cs = (Xs || (Xs = new WeakMap)).get(ss);
        return Cs || Xs.set(ss, Cs = String.fromCodePoint(this.nextStackID++)), Cs + ss
      }
    }

    function vs(ss, Cs) {
      for (let ts = 0; ts < Cs.length; ts++) {
        let ks = Cs[ts];
        if (ks.pos == ss.pos && ks.sameState(ss)) return void(Cs[ts].score < ss.score && (Cs[ts] = ss))
      }
      Cs.push(ss)
    }
    class ls {
      constructor(ss, Cs, ts) {
        this.source = ss, this.flags = Cs, this.disabled = ts
      }
      allows(ss) {
        return !this.disabled || 0 == this.disabled[ss]
      }
    }
    const Vs = ss => ss;
    class Gs extends ks.s {
      constructor(ss) {
        if (super(), this.wrappers = [], 14 != ss.version) throw new RangeError(`Parser version (${ss.version}) doesn't match runtime version (14)`);
        let Cs = ss.nodeNames.split(" ");
        this.minRepeatTerm = Cs.length;
        for (let ks = 0; ks < ss.repeatNodeCount; ks++) Cs.push("");
        let ts = Object.keys(ss.topRules).map((Cs => ss.topRules[Cs][1])),
          os = [];
        for (let ks = 0; ks < Cs.length; ks++) os.push([]);

        function Es(ss, Cs, ts) {
          os[ss].push([Cs, Cs.deserialize(String(ts))])
        }
        if (ss.nodeProps)
          for (let Os of ss.nodeProps) {
            let ss = Os[0];
            "string" == typeof ss && (ss = ks.i[ss]);
            for (let Cs = 1; Cs < Os.length;) {
              let ts = Os[Cs++];
              if (ts >= 0) Es(ts, ss, Os[Cs++]);
              else {
                let ks = Os[Cs + -ts];
                for (let os = -ts; os > 0; os--) Es(Os[Cs++], ss, ks);
                Cs++
              }
            }
          }
        this.nodeSet = new ks.l(Cs.map(((Cs, Es) => ks.o.define({
          name: Es >= this.minRepeatTerm ? void 0 : Cs,
          id: Es,
          props: os[Es],
          top: ts.indexOf(Es) > -1,
          error: 0 == Es,
          skipped: ss.skippedNodes && ss.skippedNodes.indexOf(Es) > -1
        })))), ss.propSources && (this.nodeSet = this.nodeSet.extend(...ss.propSources)), this.strict = !1, this.bufferLength = ks.d;
        let Ps = zs(ss.tokenData);
        this.context = ss.context, this.specializerSpecs = ss.specialized || [], this.specialized = new Uint16Array(this.specializerSpecs.length);
        for (let ks = 0; ks < this.specializerSpecs.length; ks++) this.specialized[ks] = this.specializerSpecs[ks].term;
        this.specializers = this.specializerSpecs.map(Fs), this.states = zs(ss.states, Uint32Array), this.data = zs(ss.stateData), this.goto = zs(ss.goto), this.maxTerm = ss.maxTerm, this.tokenizers = ss.tokenizers.map((ss => "number" == typeof ss ? new Ds(Ps, ss) : ss)), this.topRules = ss.topRules, this.dialects = ss.dialects || {}, this.dynamicPrecedences = ss.dynamicPrecedences || null, this.tokenPrecTable = ss.tokenPrec, this.termNames = ss.termNames || null, this.maxNode = this.nodeSet.types.length - 1, this.dialect = this.parseDialect(), this.top = this.topRules[Object.keys(this.topRules)[0]]
      }
      createParse(ss, Cs, ts) {
        let ks = new ns(this, ss, Cs, ts);
        for (let os of this.wrappers) ks = os(ks, ss, Cs, ts);
        return ks
      }
      getGoto(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          ks = this.goto;
        if (Cs >= ks[0]) return -1;
        for (let os = ks[Cs + 1];;) {
          let Cs = ks[os++],
            Es = 1 & Cs,
            Ps = ks[os++];
          if (Es && ts) return Ps;
          for (let ts = os + (Cs >> 1); os < ts; os++)
            if (ks[os] == ss) return Ps;
          if (Es) return -1
        }
      }
      hasAction(ss, Cs) {
        let ts = this.data;
        for (let ks = 0; ks < 2; ks++)
          for (let os, Es = this.stateSlot(ss, ks ? 2 : 1);; Es += 3) {
            if (65535 == (os = ts[Es])) {
              if (1 != ts[Es + 1]) {
                if (2 == ts[Es + 1]) return as(ts, Es + 2);
                break
              }
              os = ts[Es = as(ts, Es + 2)]
            }
            if (os == Cs || 0 == os) return as(ts, Es + 1)
          }
        return 0
      }
      stateSlot(ss, Cs) {
        return this.states[6 * ss + Cs]
      }
      stateFlag(ss, Cs) {
        return (this.stateSlot(ss, 0) & Cs) > 0
      }
      validAction(ss, Cs) {
        return !!this.allActions(ss, (ss => ss == Cs || null))
      }
      allActions(ss, Cs) {
        let ts = this.stateSlot(ss, 4),
          ks = ts ? Cs(ts) : void 0;
        for (let os = this.stateSlot(ss, 1); null == ks; os += 3) {
          if (65535 == this.data[os]) {
            if (1 != this.data[os + 1]) break;
            os = as(this.data, os + 2)
          }
          ks = Cs(as(this.data, os + 1))
        }
        return ks
      }
      nextStates(ss) {
        let Cs = [];
        for (let ts = this.stateSlot(ss, 1);; ts += 3) {
          if (65535 == this.data[ts]) {
            if (1 != this.data[ts + 1]) break;
            ts = as(this.data, ts + 2)
          }
          if (0 == (1 & this.data[ts + 2])) {
            let ss = this.data[ts + 1];
            Cs.some(((Cs, ts) => 1 & ts && Cs == ss)) || Cs.push(this.data[ts], ss)
          }
        }
        return Cs
      }
      configure(ss) {
        let Cs = Object.assign(Object.create(Gs.prototype), this);
        if (ss.props && (Cs.nodeSet = this.nodeSet.extend(...ss.props)), ss.top) {
          let ts = this.topRules[ss.top];
          if (!ts) throw new RangeError(`Invalid top rule name ${ss.top}`);
          Cs.top = ts
        }
        return ss.tokenizers && (Cs.tokenizers = this.tokenizers.map((Cs => {
          let ts = ss.tokenizers.find((ss => ss.from == Cs));
          return ts ? ts.to : Cs
        }))), ss.specializers && (Cs.specializers = this.specializers.slice(), Cs.specializerSpecs = this.specializerSpecs.map(((ts, ks) => {
          let os = ss.specializers.find((ss => ss.from == ts.external));
          if (!os) return ts;
          let Es = Object.assign(Object.assign({}, ts), {
            external: os.to
          });
          return Cs.specializers[ks] = Fs(Es), Es
        }))), ss.contextTracker && (Cs.context = ss.contextTracker), ss.dialect && (Cs.dialect = this.parseDialect(ss.dialect)), null != ss.strict && (Cs.strict = ss.strict), ss.wrap && (Cs.wrappers = Cs.wrappers.concat(ss.wrap)), null != ss.bufferLength && (Cs.bufferLength = ss.bufferLength), Cs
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
        let Cs = this.dynamicPrecedences;
        return null == Cs ? 0 : Cs[ss] || 0
      }
      parseDialect(ss) {
        let Cs = Object.keys(this.dialects),
          ts = Cs.map((() => !1));
        if (ss)
          for (let os of ss.split(" ")) {
            let ss = Cs.indexOf(os);
            ss >= 0 && (ts[ss] = !0)
          }
        let ks = null;
        for (let os = 0; os < Cs.length; os++)
          if (!ts[os])
            for (let ss, ts = this.dialects[Cs[os]]; 65535 != (ss = this.data[ts++]);)(ks || (ks = new Uint8Array(this.maxTerm + 1)))[ss] = 1;
        return new ls(ss, ts, ks)
      }
      static deserialize(ss) {
        return new Gs(ss)
      }
    }

    function as(ss, Cs) {
      return ss[Cs] | ss[Cs + 1] << 16
    }

    function Fs(ss) {
      if (ss.external) {
        let Cs = ss.extend ? 1 : 0;
        return (ts, ks) => ss.external(ts, ks) << 1 | Cs
      }
      return ss.get
    }
    var Bs = ts(56067);
    const bs = [9, 10, 11, 12, 13, 32, 133, 160, 5760, 8192, 8193, 8194, 8195, 8196, 8197, 8198, 8199, 8200, 8201, 8202, 8232, 8233, 8239, 8287, 12288],
      cs = new class {
        constructor(ss) {
          this.start = ss.start, this.shift = ss.shift || Vs, this.reduce = ss.reduce || Vs, this.reuse = ss.reuse || Vs, this.hash = ss.hash || (() => 0), this.strict = !1 !== ss.strict
        }
      }({
        start: !1,
        shift: (ss, Cs) => 5 == Cs || 6 == Cs || 320 == Cs ? ss : 321 == Cs,
        strict: !1
      }),
      Ks = new fs(((ss, Cs) => {
        let {
          next: ts
        } = ss;
        (125 == ts || -1 == ts || Cs.context) && ss.acceptToken(318)
      }), {
        contextual: !0,
        fallback: !0
      }),
      Rs = new fs(((ss, Cs) => {
        let ts, {
          next: ks
        } = ss;
        bs.indexOf(ks) > -1 || (47 != ks || 47 != (ts = ss.peek(1)) && 42 != ts) && (125 == ks || 59 == ks || -1 == ks || Cs.context || ss.acceptToken(316))
      }), {
        contextual: !0
      }),
      Ls = new fs(((ss, Cs) => {
        91 != ss.next || Cs.context || ss.acceptToken(317)
      }), {
        contextual: !0
      }),
      gs = new fs(((ss, Cs) => {
        let {
          next: ts
        } = ss;
        if (43 == ts || 45 == ts) {
          if (ss.advance(), ts == ss.next) {
            ss.advance();
            let ts = !Cs.context && Cs.canShift(1);
            ss.acceptToken(ts ? 1 : 2)
          }
        } else 63 == ts && 46 == ss.peek(1) && (ss.advance(), ss.advance(), (ss.next < 48 || ss.next > 57) && ss.acceptToken(3))
      }), {
        contextual: !0
      });

    function Us(ss, Cs) {
      return ss >= 65 && ss <= 90 || ss >= 97 && ss <= 122 || 95 == ss || ss >= 192 || !Cs && ss >= 48 && ss <= 57
    }
    const ys = new fs(((ss, Cs) => {
        if (60 != ss.next || !Cs.dialectEnabled(0)) return;
        if (ss.advance(), 47 == ss.next) return;
        let ts = 0;
        for (; bs.indexOf(ss.next) > -1;) ss.advance(), ts++;
        if (Us(ss.next, !0)) {
          for (ss.advance(), ts++; Us(ss.next, !1);) ss.advance(), ts++;
          for (; bs.indexOf(ss.next) > -1;) ss.advance(), ts++;
          if (44 == ss.next) return;
          for (let Cs = 0;; Cs++) {
            if (7 == Cs) {
              if (!Us(ss.next, !0)) return;
              break
            }
            if (ss.next != "extends".charCodeAt(Cs)) break;
            ss.advance(), ts++
          }
        }
        ss.acceptToken(4, -ts)
      })),
      Ws = (0, Bs.d)({
        "get set async static": Bs.i.modifier,
        "for while do if else switch try catch finally return throw break continue default case defer": Bs.i.controlKeyword,
        "in of await yield void typeof delete instanceof as satisfies": Bs.i.operatorKeyword,
        "let var const using function class extends": Bs.i.definitionKeyword,
        "import export from": Bs.i.moduleKeyword,
        "with debugger new": Bs.i.keyword,
        TemplateString: Bs.i.special(Bs.i.string),
        super: Bs.i.atom,
        BooleanLiteral: Bs.i.bool,
        this: Bs.i.self,
        null: Bs.i.null,
        Star: Bs.i.modifier,
        VariableName: Bs.i.variableName,
        "CallExpression/VariableName TaggedTemplateExpression/VariableName": Bs.i.function(Bs.i.variableName),
        VariableDefinition: Bs.i.definition(Bs.i.variableName),
        Label: Bs.i.labelName,
        PropertyName: Bs.i.propertyName,
        PrivatePropertyName: Bs.i.special(Bs.i.propertyName),
        "CallExpression/MemberExpression/PropertyName": Bs.i.function(Bs.i.propertyName),
        "FunctionDeclaration/VariableDefinition": Bs.i.function(Bs.i.definition(Bs.i.variableName)),
        "ClassDeclaration/VariableDefinition": Bs.i.definition(Bs.i.className),
        "NewExpression/VariableName": Bs.i.className,
        PropertyDefinition: Bs.i.definition(Bs.i.propertyName),
        PrivatePropertyDefinition: Bs.i.definition(Bs.i.special(Bs.i.propertyName)),
        UpdateOp: Bs.i.updateOperator,
        "LineComment Hashbang": Bs.i.lineComment,
        BlockComment: Bs.i.blockComment,
        Number: Bs.i.number,
        String: Bs.i.string,
        Escape: Bs.i.escape,
        ArithOp: Bs.i.arithmeticOperator,
        LogicOp: Bs.i.logicOperator,
        BitOp: Bs.i.bitwiseOperator,
        CompareOp: Bs.i.compareOperator,
        RegExp: Bs.i.regexp,
        Equals: Bs.i.definitionOperator,
        Arrow: Bs.i.function(Bs.i.punctuation),
        ": Spread": Bs.i.punctuation,
        "( )": Bs.i.paren,
        "[ ]": Bs.i.squareBracket,
        "{ }": Bs.i.brace,
        "InterpolationStart InterpolationEnd": Bs.i.special(Bs.i.brace),
        ".": Bs.i.derefOperator,
        ", ;": Bs.i.separator,
        "@": Bs.i.meta,
        TypeName: Bs.i.typeName,
        TypeDefinition: Bs.i.definition(Bs.i.typeName),
        "type enum interface implements namespace module declare": Bs.i.definitionKeyword,
        "abstract global Privacy readonly override": Bs.i.modifier,
        "is keyof unique infer asserts": Bs.i.operatorKeyword,
        JSXAttributeValue: Bs.i.attributeValue,
        JSXText: Bs.i.content,
        "JSXStartTag JSXStartCloseTag JSXSelfCloseEndTag JSXEndTag": Bs.i.angleBracket,
        "JSXIdentifier JSXNameSpacedName": Bs.i.tagName,
        "JSXAttribute/JSXIdentifier JSXAttribute/JSXNameSpacedName": Bs.i.attributeName,
        "JSXBuiltin/JSXIdentifier": Bs.i.standard(Bs.i.tagName)
      }),
      is = {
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
      rs = {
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
      Zs = {
        __proto__: null,
        "<": 193
      },
      Qs = Gs.deserialize({
        version: 14,
        states: "$F|Q%TQlOOO%[QlOOO'_QpOOP(lO`OOO*zQ!0MxO'#CiO+RO#tO'#CjO+aO&jO'#CjO+oO#@ItO'#DaO.QQlO'#DgO.bQlO'#DrO%[QlO'#DzO0fQlO'#ESOOQ!0Lf'#E['#E[O1PQ`O'#EXOOQO'#Ep'#EpOOQO'#Il'#IlO1XQ`O'#GsO1dQ`O'#EoO1iQ`O'#EoO3hQ!0MxO'#JrO6[Q!0MxO'#JsO6uQ`O'#F]O6zQ,UO'#FtOOQ!0Lf'#Ff'#FfO7VO7dO'#FfO9XQMhO'#F|O9`Q`O'#F{OOQ!0Lf'#Js'#JsOOQ!0Lb'#Jr'#JrO9eQ`O'#GwOOQ['#K_'#K_O9pQ`O'#IYO9uQ!0LrO'#IZOOQ['#J`'#J`OOQ['#I_'#I_Q`QlOOQ`QlOOO9}Q!L^O'#DvO:UQlO'#EOO:]QlO'#EQO9kQ`O'#GsO:dQMhO'#CoO:rQ`O'#EnO:}Q`O'#EyO;hQMhO'#FeO;xQ`O'#GsOOQO'#K`'#K`O;}Q`O'#K`O<]Q`O'#G{O<]Q`O'#G|O<]Q`O'#HOO9kQ`O'#HRO=SQ`O'#HUO>kQ`O'#CeO>{Q`O'#HcO?TQ`O'#HiO?TQ`O'#HkO`QlO'#HmO?TQ`O'#HoO?TQ`O'#HrO?YQ`O'#HxO?_Q!0LsO'#IOO%[QlO'#IQO?jQ!0LsO'#ISO?uQ!0LsO'#IUO9uQ!0LrO'#IWO@QQ!0MxO'#CiOASQpO'#DlQOQ`OOO%[QlO'#EQOAjQ`O'#ETO:dQMhO'#EnOAuQ`O'#EnOBQQ!bO'#FeOOQ['#Cg'#CgOOQ!0Lb'#Dq'#DqOOQ!0Lb'#Jv'#JvO%[QlO'#JvOOQO'#Jy'#JyOOQO'#Ih'#IhOCQQpO'#EgOOQ!0Lb'#Ef'#EfOOQ!0Lb'#J}'#J}OC|Q!0MSO'#EgODWQpO'#EWOOQO'#Jx'#JxODlQpO'#JyOEyQpO'#EWODWQpO'#EgPFWO&2DjO'#CbPOOO)CD})CD}OOOO'#I`'#I`OFcO#tO,59UOOQ!0Lh,59U,59UOOOO'#Ia'#IaOFqO&jO,59UOGPQ!L^O'#DcOOOO'#Ic'#IcOGWO#@ItO,59{OOQ!0Lf,59{,59{OGfQlO'#IdOGyQ`O'#JtOIxQ!fO'#JtO+}QlO'#JtOJPQ`O,5:ROJgQ`O'#EpOJtQ`O'#KTOKPQ`O'#KSOKPQ`O'#KSOKXQ`O,5;^OK^Q`O'#KROOQ!0Ln,5:^,5:^OKeQlO,5:^OMcQ!0MxO,5:fONSQ`O,5:nONmQ!0LrO'#KQONtQ`O'#KPO9eQ`O'#KPO! YQ`O'#KPO! bQ`O,5;]O! gQ`O'#KPO!#lQ!fO'#JsOOQ!0Lh'#Ci'#CiO%[QlO'#ESO!$[Q!fO,5:sOOQS'#Jz'#JzOOQO-E<j-E<jO9kQ`O,5=_O!$rQ`O,5=_O!$wQlO,5;ZO!&zQMhO'#EkO!(eQ`O,5;ZO!(jQlO'#DyO!(tQpO,5;dO!(|QpO,5;dO%[QlO,5;dOOQ['#FT'#FTOOQ['#FV'#FVO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eOOQ['#FZ'#FZO!)[QlO,5;tOOQ!0Lf,5;y,5;yOOQ!0Lf,5;z,5;zOOQ!0Lf,5;|,5;|O%[QlO'#IpO!+_Q!0LrO,5<iO%[QlO,5;eO!&zQMhO,5;eO!+|QMhO,5;eO!-nQMhO'#E^O%[QlO,5;wOOQ!0Lf,5;{,5;{O!-uQ,UO'#FjO!.rQ,UO'#KXO!.^Q,UO'#KXO!.yQ,UO'#KXOOQO'#KX'#KXO!/_Q,UO,5<SOOOW,5<`,5<`O!/pQlO'#FvOOOW'#Io'#IoO7VO7dO,5<QO!/wQ,UO'#FxOOQ!0Lf,5<Q,5<QO!0hQ$IUO'#CyOOQ!0Lh'#C}'#C}O!0{O#@ItO'#DRO!1iQMjO,5<eO!1pQ`O,5<hO!3YQ(CWO'#GXO!3jQ`O'#GYO!3oQ`O'#GYO!5_Q(CWO'#G^O!6dQpO'#GbOOQO'#Gn'#GnO!,TQMhO'#GmOOQO'#Gp'#GpO!,TQMhO'#GoO!7VQ$IUO'#JlOOQ!0Lh'#Jl'#JlO!7aQ`O'#JkO!7oQ`O'#JjO!7wQ`O'#CuOOQ!0Lh'#C{'#C{O!8YQ`O'#C}OOQ!0Lh'#DV'#DVOOQ!0Lh'#DX'#DXO!8_Q`O,5<eO1SQ`O'#DZO!,TQMhO'#GPO!,TQMhO'#GRO!8gQ`O'#GTO!8lQ`O'#GUO!3oQ`O'#G[O!,TQMhO'#GaO<]Q`O'#JkO!8qQ`O'#EqO!9`Q`O,5<gOOQ!0Lb'#Cr'#CrO!9hQ`O'#ErO!:bQpO'#EsOOQ!0Lb'#KR'#KRO!:iQ!0LrO'#KaO9uQ!0LrO,5=cO`QlO,5>tOOQ['#Jh'#JhOOQ[,5>u,5>uOOQ[-E<]-E<]O!<hQ!0MxO,5:bO!:]QpO,5:`O!?RQ!0MxO,5:jO%[QlO,5:jO!AiQ!0MxO,5:lOOQO,5@z,5@zO!BYQMhO,5=_O!BhQ!0LrO'#JiO9`Q`O'#JiO!ByQ!0LrO,59ZO!CUQpO,59ZO!C^QMhO,59ZO:dQMhO,59ZO!CiQ`O,5;ZO!CqQ`O'#HbO!DVQ`O'#KdO%[QlO,5;}O!:]QpO,5<PO!D_Q`O,5=zO!DdQ`O,5=zO!DiQ`O,5=zO!DwQ`O,5=zO9uQ!0LrO,5=zO<]Q`O,5=jOOQO'#Cy'#CyO!EOQpO,5=gO!EWQMhO,5=hO!EcQ`O,5=jO!EhQ!bO,5=mO!EpQ`O'#K`O?YQ`O'#HWO9kQ`O'#HYO!EuQ`O'#HYO:dQMhO'#H[O!EzQ`O'#H[OOQ[,5=p,5=pO!FPQ`O'#H]O!FbQ`O'#CoO!FgQ`O,59PO!FqQ`O,59PO!HvQlO,59POOQ[,59P,59PO!IWQ!0LrO,59PO%[QlO,59PO!KcQlO'#HeOOQ['#Hf'#HfOOQ['#Hg'#HgO`QlO,5=}O!KyQ`O,5=}O`QlO,5>TO`QlO,5>VO!LOQ`O,5>XO`QlO,5>ZO!LTQ`O,5>^O!LYQlO,5>dOOQ[,5>j,5>jO%[QlO,5>jO9uQ!0LrO,5>lOOQ[,5>n,5>nO#!dQ`O,5>nOOQ[,5>p,5>pO#!dQ`O,5>pOOQ[,5>r,5>rO##QQpO'#D_O%[QlO'#JvO##sQpO'#JvO##}QpO'#DmO#$`QpO'#DmO#&qQlO'#DmO#&xQ`O'#JuO#'QQ`O,5:WO#'VQ`O'#EtO#'eQ`O'#KUO#'mQ`O,5;_O#'rQpO'#DmO#(PQpO'#EVOOQ!0Lf,5:o,5:oO%[QlO,5:oO#(WQ`O,5:oO?YQ`O,5;YO!CUQpO,5;YO!C^QMhO,5;YO:dQMhO,5;YO#(`Q`O,5@bO#(eQ07dO,5:sOOQO-E<f-E<fO#)kQ!0MSO,5;RODWQpO,5:rO#)uQpO,5:rODWQpO,5;RO!ByQ!0LrO,5:rOOQ!0Lb'#Ej'#EjOOQO,5;R,5;RO%[QlO,5;RO#*SQ!0LrO,5;RO#*_Q!0LrO,5;RO!CUQpO,5:rOOQO,5;X,5;XO#*mQ!0LrO,5;RPOOO'#I^'#I^P#+RO&2DjO,58|POOO,58|,58|OOOO-E<^-E<^OOQ!0Lh1G.p1G.pOOOO-E<_-E<_OOOO,59},59}O#+^Q!bO,59}OOOO-E<a-E<aOOQ!0Lf1G/g1G/gO#+cQ!fO,5?OO+}QlO,5?OOOQO,5?U,5?UO#+mQlO'#IdOOQO-E<b-E<bO#+zQ`O,5@`O#,SQ!fO,5@`O#,ZQ`O,5@nOOQ!0Lf1G/m1G/mO%[QlO,5@oO#,cQ`O'#IjOOQO-E<h-E<hO#,ZQ`O,5@nOOQ!0Lb1G0x1G0xOOQ!0Ln1G/x1G/xOOQ!0Ln1G0Y1G0YO%[QlO,5@lO#,wQ!0LrO,5@lO#-YQ!0LrO,5@lO#-aQ`O,5@kO9eQ`O,5@kO#-iQ`O,5@kO#-wQ`O'#ImO#-aQ`O,5@kOOQ!0Lb1G0w1G0wO!(tQpO,5:uO!)PQpO,5:uOOQS,5:w,5:wO#.iQdO,5:wO#.qQMhO1G2yO9kQ`O1G2yOOQ!0Lf1G0u1G0uO#/PQ!0MxO1G0uO#0UQ!0MvO,5;VOOQ!0Lh'#GW'#GWO#0rQ!0MzO'#JlO!$wQlO1G0uO#2}Q!fO'#JwO%[QlO'#JwO#3XQ`O,5:eOOQ!0Lh'#D_'#D_OOQ!0Lf1G1O1G1OO%[QlO1G1OOOQ!0Lf1G1f1G1fO#3^Q`O1G1OO#5rQ!0MxO1G1PO#5yQ!0MxO1G1PO#8aQ!0MxO1G1PO#8hQ!0MxO1G1PO#;OQ!0MxO1G1PO#=fQ!0MxO1G1PO#=mQ!0MxO1G1PO#=tQ!0MxO1G1PO#@[Q!0MxO1G1PO#@cQ!0MxO1G1PO#BpQ?MtO'#CiO#DkQ?MtO1G1`O#DrQ?MtO'#JsO#EVQ!0MxO,5?[OOQ!0Lb-E<n-E<nO#GdQ!0MxO1G1PO#HaQ!0MzO1G1POOQ!0Lf1G1P1G1PO#IdQMjO'#J|O#InQ`O,5:xO#IsQ!0MxO1G1cO#JgQ,UO,5<WO#JoQ,UO,5<XO#JwQ,UO'#FoO#K`Q`O'#FnOOQO'#KY'#KYOOQO'#In'#InO#KeQ,UO1G1nOOQ!0Lf1G1n1G1nOOOW1G1y1G1yO#KvQ?MtO'#JrO#LQQ`O,5<bO!)[QlO,5<bOOOW-E<m-E<mOOQ!0Lf1G1l1G1lO#LVQpO'#KXOOQ!0Lf,5<d,5<dO#L_QpO,5<dO#LdQMhO'#DTOOOO'#Ib'#IbO#LkO#@ItO,59mOOQ!0Lh,59m,59mO%[QlO1G2PO!8lQ`O'#IrO#LvQ`O,5<zOOQ!0Lh,5<w,5<wO!,TQMhO'#IuO#MdQMjO,5=XO!,TQMhO'#IwO#NVQMjO,5=ZO!&zQMhO,5=]OOQO1G2S1G2SO#NaQ!dO'#CrO#NtQ(CWO'#ErO$ |QpO'#GbO$!dQ!dO,5<sO$!kQ`O'#K[O9eQ`O'#K[O$!yQ`O,5<uO$#aQ!dO'#C{O!,TQMhO,5<tO$#kQ`O'#GZO$$PQ`O,5<tO$$UQ!dO'#GWO$$cQ!dO'#K]O$$mQ`O'#K]O!&zQMhO'#K]O$$rQ`O,5<xO$$wQlO'#JvO$%RQpO'#GcO#$`QpO'#GcO$%dQ`O'#GgO!3oQ`O'#GkO$%iQ!0LrO'#ItO$%tQpO,5<|OOQ!0Lp,5<|,5<|O$%{QpO'#GcO$&YQpO'#GdO$&kQpO'#GdO$&pQMjO,5=XO$'QQMjO,5=ZOOQ!0Lh,5=^,5=^O!,TQMhO,5@VO!,TQMhO,5@VO$'bQ`O'#IyO$'vQ`O,5@UO$(OQ`O,59aOOQ!0Lh,59i,59iO$(TQ`O,5@VO$)TQ$IYO,59uOOQ!0Lh'#Jp'#JpO$)vQMjO,5<kO$*iQMjO,5<mO@zQ`O,5<oOOQ!0Lh,5<p,5<pO$*sQ`O,5<vO$*xQMjO,5<{O$+YQ`O'#KPO!$wQlO1G2RO$+_Q`O1G2RO9eQ`O'#KSO9eQ`O'#EtO%[QlO'#EtO9eQ`O'#I{O$+dQ!0LrO,5@{OOQ[1G2}1G2}OOQ[1G4`1G4`OOQ!0Lf1G/|1G/|OOQ!0Lf1G/z1G/zO$-fQ!0MxO1G0UOOQ[1G2y1G2yO!&zQMhO1G2yO%[QlO1G2yO#.tQ`O1G2yO$/jQMhO'#EkOOQ!0Lb,5@T,5@TO$/wQ!0LrO,5@TOOQ[1G.u1G.uO!ByQ!0LrO1G.uO!CUQpO1G.uO!C^QMhO1G.uO$0YQ`O1G0uO$0_Q`O'#CiO$0jQ`O'#KeO$0rQ`O,5=|O$0wQ`O'#KeO$0|Q`O'#KeO$1[Q`O'#JRO$1jQ`O,5AOO$1rQ!fO1G1iOOQ!0Lf1G1k1G1kO9kQ`O1G3fO@zQ`O1G3fO$1yQ`O1G3fO$2OQ`O1G3fO!DiQ`O1G3fO9uQ!0LrO1G3fOOQ[1G3f1G3fO!EcQ`O1G3UO!&zQMhO1G3RO$2TQ`O1G3ROOQ[1G3S1G3SO!&zQMhO1G3SO$2YQ`O1G3SO$2bQpO'#HQOOQ[1G3U1G3UO!6_QpO'#I}O!EhQ!bO1G3XOOQ[1G3X1G3XOOQ[,5=r,5=rO$2jQMhO,5=tO9kQ`O,5=tO$%dQ`O,5=vO9`Q`O,5=vO!CUQpO,5=vO!C^QMhO,5=vO:dQMhO,5=vO$2xQ`O'#KcO$3TQ`O,5=wOOQ[1G.k1G.kO$3YQ!0LrO1G.kO@zQ`O1G.kO$3eQ`O1G.kO9uQ!0LrO1G.kO$5mQ!fO,5AQO$5zQ`O,5AQO9eQ`O,5AQO$6VQlO,5>PO$6^Q`O,5>POOQ[1G3i1G3iO`QlO1G3iOOQ[1G3o1G3oOOQ[1G3q1G3qO?TQ`O1G3sO$6cQlO1G3uO$:gQlO'#HtOOQ[1G3x1G3xO$:tQ`O'#HzO?YQ`O'#H|OOQ[1G4O1G4OO$:|QlO1G4OO9uQ!0LrO1G4UOOQ[1G4W1G4WOOQ!0Lb'#G_'#G_O9uQ!0LrO1G4YO9uQ!0LrO1G4[O$?TQ`O,5@bO!)[QlO,5;`O9eQ`O,5;`O?YQ`O,5:XO!)[QlO,5:XO!CUQpO,5:XO$?YQ?MtO,5:XOOQO,5;`,5;`O$?dQpO'#IeO$?zQ`O,5@aOOQ!0Lf1G/r1G/rO$@SQpO'#IkO$@^Q`O,5@pOOQ!0Lb1G0y1G0yO#$`QpO,5:XOOQO'#Ig'#IgO$@fQpO,5:qOOQ!0Ln,5:q,5:qO#(ZQ`O1G0ZOOQ!0Lf1G0Z1G0ZO%[QlO1G0ZOOQ!0Lf1G0t1G0tO?YQ`O1G0tO!CUQpO1G0tO!C^QMhO1G0tOOQ!0Lb1G5|1G5|O!ByQ!0LrO1G0^OOQO1G0m1G0mO%[QlO1G0mO$@mQ!0LrO1G0mO$@xQ!0LrO1G0mO!CUQpO1G0^ODWQpO1G0^O$AWQ!0LrO1G0mOOQO1G0^1G0^O$AlQ!0MxO1G0mPOOO-E<[-E<[POOO1G.h1G.hOOOO1G/i1G/iO$AvQ!bO,5<iO$BOQ!fO1G4jOOQO1G4p1G4pO%[QlO,5?OO$BYQ`O1G5zO$BbQ`O1G6YO$BjQ!fO1G6ZO9eQ`O,5?UO$BtQ!0MxO1G6WO%[QlO1G6WO$CUQ!0LrO1G6WO$CgQ`O1G6VO$CgQ`O1G6VO9eQ`O1G6VO$CoQ`O,5?XO9eQ`O,5?XOOQO,5?X,5?XO$DTQ`O,5?XO$+YQ`O,5?XOOQO-E<k-E<kOOQS1G0a1G0aOOQS1G0c1G0cO#.lQ`O1G0cOOQ[7+(e7+(eO!&zQMhO7+(eO%[QlO7+(eO$DcQ`O7+(eO$DnQMhO7+(eO$D|Q!0MzO,5=XO$GXQ!0MzO,5=ZO$IdQ!0MzO,5=XO$KuQ!0MzO,5=ZO$NWQ!0MzO,59uO%!]Q!0MzO,5<kO%$hQ!0MzO,5<mO%&sQ!0MzO,5<{OOQ!0Lf7+&a7+&aO%)UQ!0MxO7+&aO%)xQlO'#IfO%*VQ`O,5@cO%*_Q!fO,5@cOOQ!0Lf1G0P1G0PO%*iQ`O7+&jOOQ!0Lf7+&j7+&jO%*nQ?MtO,5:fO%[QlO7+&zO%*xQ?MtO,5:bO%+VQ?MtO,5:jO%+aQ?MtO,5:lO%+kQMhO'#IiO%+uQ`O,5@hOOQ!0Lh1G0d1G0dOOQO1G1r1G1rOOQO1G1s1G1sO%+}Q!jO,5<ZO!)[QlO,5<YOOQO-E<l-E<lOOQ!0Lf7+'Y7+'YOOOW7+'e7+'eOOOW1G1|1G1|O%,YQ`O1G1|OOQ!0Lf1G2O1G2OOOOO,59o,59oO%,_Q!dO,59oOOOO-E<`-E<`OOQ!0Lh1G/X1G/XO%,fQ!0MxO7+'kOOQ!0Lh,5?^,5?^O%-YQMhO1G2fP%-aQ`O'#IrPOQ!0Lh-E<p-E<pO%-}QMjO,5?aOOQ!0Lh-E<s-E<sO%.pQMjO,5?cOOQ!0Lh-E<u-E<uO%.zQ!dO1G2wO%/RQ!dO'#CrO%/iQMhO'#KSO$$wQlO'#JvOOQ!0Lh1G2_1G2_O%/sQ`O'#IqO%0[Q`O,5@vO%0[Q`O,5@vO%0dQ`O,5@vO%0oQ`O,5@vOOQO1G2a1G2aO%0}QMjO1G2`O$+YQ`O'#K[O!,TQMhO1G2`O%1_Q(CWO'#IsO%1lQ`O,5@wO!&zQMhO,5@wO%1tQ!dO,5@wOOQ!0Lh1G2d1G2dO%4UQ!fO'#CiO%4`Q`O,5=POOQ!0Lb,5<},5<}O%4hQpO,5<}OOQ!0Lb,5=O,5=OOCwQ`O,5<}O%4sQpO,5<}OOQ!0Lb,5=R,5=RO$+YQ`O,5=VOOQO,5?`,5?`OOQO-E<r-E<rOOQ!0Lp1G2h1G2hO#$`QpO,5<}O$$wQlO,5=PO%5RQ`O,5=OO%5^QpO,5=OO!,TQMhO'#IuO%6WQMjO1G2sO!,TQMhO'#IwO%6yQMjO1G2uO%7TQMjO1G5qO%7_QMjO1G5qOOQO,5?e,5?eOOQO-E<w-E<wOOQO1G.{1G.{O!,TQMhO1G5qO!,TQMhO1G5qO!:]QpO,59wO%[QlO,59wOOQ!0Lh,5<j,5<jO%7lQ`O1G2ZO!,TQMhO1G2bO%7qQ!0MxO7+'mOOQ!0Lf7+'m7+'mO!$wQlO7+'mO%8eQ`O,5;`OOQ!0Lb,5?g,5?gOOQ!0Lb-E<y-E<yO%8jQ!dO'#K^O#(ZQ`O7+(eO4UQ!fO7+(eO$DfQ`O7+(eO%8tQ!0MvO'#CiO%9XQ!0MvO,5=SO%9lQ`O,5=SO%9tQ`O,5=SOOQ!0Lb1G5o1G5oOOQ[7+$a7+$aO!ByQ!0LrO7+$aO!CUQpO7+$aO!$wQlO7+&aO%9yQ`O'#JQO%:bQ`O,5APOOQO1G3h1G3hO9kQ`O,5APO%:bQ`O,5APO%:jQ`O,5APOOQO,5?m,5?mOOQO-E=P-E=POOQ!0Lf7+'T7+'TO%:oQ`O7+)QO9uQ!0LrO7+)QO9kQ`O7+)QO@zQ`O7+)QO%:tQ`O7+)QOOQ[7+)Q7+)QOOQ[7+(p7+(pO%:yQ!0MvO7+(mO!&zQMhO7+(mO!E^Q`O7+(nOOQ[7+(n7+(nO!&zQMhO7+(nO%;TQ`O'#KbO%;`Q`O,5=lOOQO,5?i,5?iOOQO-E<{-E<{OOQ[7+(s7+(sO%<rQpO'#HZOOQ[1G3`1G3`O!&zQMhO1G3`O%[QlO1G3`O%<yQ`O1G3`O%=UQMhO1G3`O9uQ!0LrO1G3bO$%dQ`O1G3bO9`Q`O1G3bO!CUQpO1G3bO!C^QMhO1G3bO%=dQ`O'#JPO%=xQ`O,5@}O%>QQpO,5@}OOQ!0Lb1G3c1G3cOOQ[7+$V7+$VO@zQ`O7+$VO9uQ!0LrO7+$VO%>]Q`O7+$VO%[QlO1G6lO%[QlO1G6mO%>bQ!0LrO1G6lO%>lQlO1G3kO%>sQ`O1G3kO%>xQlO1G3kOOQ[7+)T7+)TO9uQ!0LrO7+)_O`QlO7+)aOOQ['#Kh'#KhOOQ['#JS'#JSO%?PQlO,5>`OOQ[,5>`,5>`O%[QlO'#HuO%?^Q`O'#HwOOQ[,5>f,5>fO9eQ`O,5>fOOQ[,5>h,5>hOOQ[7+)j7+)jOOQ[7+)p7+)pOOQ[7+)t7+)tOOQ[7+)v7+)vO%?cQpO1G5|O%?}Q?MtO1G0zO%@XQ`O1G0zOOQO1G/s1G/sO%@dQ?MtO1G/sO?YQ`O1G/sO!)[QlO'#DmOOQO,5?P,5?POOQO-E<c-E<cOOQO,5?V,5?VOOQO-E<i-E<iO!CUQpO1G/sOOQO-E<e-E<eOOQ!0Ln1G0]1G0]OOQ!0Lf7+%u7+%uO#(ZQ`O7+%uOOQ!0Lf7+&`7+&`O?YQ`O7+&`O!CUQpO7+&`OOQO7+%x7+%xO$AlQ!0MxO7+&XOOQO7+&X7+&XO%[QlO7+&XO%@nQ!0LrO7+&XO!ByQ!0LrO7+%xO!CUQpO7+%xO%@yQ!0LrO7+&XO%AXQ!0MxO7++rO%[QlO7++rO%AiQ`O7++qO%AiQ`O7++qOOQO1G4s1G4sO9eQ`O1G4sO%AqQ`O1G4sOOQS7+%}7+%}O#(ZQ`O<<LPO4UQ!fO<<LPO%BPQ`O<<LPOOQ[<<LP<<LPO!&zQMhO<<LPO%[QlO<<LPO%BXQ`O<<LPO%BdQ!0MzO,5?aO%DoQ!0MzO,5?cO%FzQ!0MzO1G2`O%I]Q!0MzO1G2sO%KhQ!0MzO1G2uO%MsQ!fO,5?QO%[QlO,5?QOOQO-E<d-E<dO%M}Q`O1G5}OOQ!0Lf<<JU<<JUO%NVQ?MtO1G0uO&!^Q?MtO1G1PO&!eQ?MtO1G1PO&$fQ?MtO1G1PO&$mQ?MtO1G1PO&&nQ?MtO1G1PO&(oQ?MtO1G1PO&(vQ?MtO1G1PO&(}Q?MtO1G1PO&+OQ?MtO1G1PO&+VQ?MtO1G1PO&+^Q!0MxO<<JfO&-UQ?MtO1G1PO&.RQ?MvO1G1PO&/UQ?MvO'#JlO&1[Q?MtO1G1cO&1iQ?MtO1G0UO&1sQMjO,5?TOOQO-E<g-E<gO!)[QlO'#FqOOQO'#KZ'#KZOOQO1G1u1G1uO&1}Q`O1G1tO&2SQ?MtO,5?[OOOW7+'h7+'hOOOO1G/Z1G/ZO&2^Q!dO1G4xOOQ!0Lh7+(Q7+(QP!&zQMhO,5?^O!,TQMhO7+(cO&2eQ`O,5?]O9eQ`O,5?]O$+YQ`O,5?]OOQO-E<o-E<oO&2sQ`O1G6bO&2sQ`O1G6bO&2{Q`O1G6bO&3WQMjO7+'zO&3hQ!dO,5?_O&3rQ`O,5?_O!&zQMhO,5?_OOQO-E<q-E<qO&3wQ!dO1G6cO&4RQ`O1G6cO&4ZQ`O1G2kO!&zQMhO1G2kOOQ!0Lb1G2i1G2iOOQ!0Lb1G2j1G2jO%4hQpO1G2iO!CUQpO1G2iOCwQ`O1G2iOOQ!0Lb1G2q1G2qO&4`QpO1G2iO&4nQ`O1G2kO$+YQ`O1G2jOCwQ`O1G2jO$$wQlO1G2kO&4vQ`O1G2jO&5jQMjO,5?aOOQ!0Lh-E<t-E<tO&6]QMjO,5?cOOQ!0Lh-E<v-E<vO!,TQMhO7++]O&6gQMjO7++]O&6qQMjO7++]OOQ!0Lh1G/c1G/cO&7OQ`O1G/cOOQ!0Lh7+'u7+'uO&7TQMjO7+'|O&7eQ!0MxO<<KXOOQ!0Lf<<KX<<KXO&8XQ`O1G0zO!&zQMhO'#IzO&8^Q`O,5@xO&:`Q!fO<<LPO!&zQMhO1G2nO&:gQ!0LrO1G2nOOQ[<<G{<<G{O!ByQ!0LrO<<G{O&:xQ!0MxO<<I{OOQ!0Lf<<I{<<I{OOQO,5?l,5?lO&;lQ`O,5?lO&;qQ`O,5?lOOQO-E=O-E=OO&<PQ`O1G6kO&<PQ`O1G6kO9kQ`O1G6kO@zQ`O<<LlOOQ[<<Ll<<LlO&<XQ`O<<LlO9uQ!0LrO<<LlO9kQ`O<<LlOOQ[<<LX<<LXO%:yQ!0MvO<<LXOOQ[<<LY<<LYO!E^Q`O<<LYO&<^QpO'#I|O&<iQ`O,5@|O!)[QlO,5@|OOQ[1G3W1G3WOOQO'#JO'#JOO9uQ!0LrO'#JOO&<qQpO,5=uOOQ[,5=u,5=uO&<xQpO'#EgO&=PQpO'#GeO&=UQ`O7+(zO&=ZQ`O7+(zOOQ[7+(z7+(zO!&zQMhO7+(zO%[QlO7+(zO&=cQ`O7+(zOOQ[7+(|7+(|O9uQ!0LrO7+(|O$%dQ`O7+(|O9`Q`O7+(|O!CUQpO7+(|O&=nQ`O,5?kOOQO-E<}-E<}OOQO'#H^'#H^O&=yQ`O1G6iO9uQ!0LrO<<GqOOQ[<<Gq<<GqO@zQ`O<<GqO&>RQ`O7+,WO&>WQ`O7+,XO%[QlO7+,WO%[QlO7+,XOOQ[7+)V7+)VO&>]Q`O7+)VO&>bQlO7+)VO&>iQ`O7+)VOOQ[<<Ly<<LyOOQ[<<L{<<L{OOQ[-E=Q-E=QOOQ[1G3z1G3zO&>nQ`O,5>aOOQ[,5>c,5>cO&>sQ`O1G4QO9eQ`O7+&fO!)[QlO7+&fOOQO7+%_7+%_O&>xQ?MtO1G6ZO?YQ`O7+%_OOQ!0Lf<<Ia<<IaOOQ!0Lf<<Iz<<IzO?YQ`O<<IzOOQO<<Is<<IsO$AlQ!0MxO<<IsO%[QlO<<IsOOQO<<Id<<IdO!ByQ!0LrO<<IdO&?SQ!0LrO<<IsO&?_Q!0MxO<= ^O&?oQ`O<= ]OOQO7+*_7+*_O9eQ`O7+*_OOQ[ANAkANAkO&?wQ!fOANAkO!&zQMhOANAkO#(ZQ`OANAkO4UQ!fOANAkO&@OQ`OANAkO%[QlOANAkO&@WQ!0MzO7+'zO&BiQ!0MzO,5?aO&DtQ!0MzO,5?cO&GPQ!0MzO7+'|O&IbQ!fO1G4lO&IlQ?MtO7+&aO&KpQ?MvO,5=XO&MwQ?MvO,5=ZO&NXQ?MvO,5=XO&NiQ?MvO,5=ZO&NyQ?MvO,59uO'#PQ?MvO,5<kO'%SQ?MvO,5<mO''hQ?MvO,5<{O')^Q?MtO7+'kO')kQ?MtO7+'mO')xQ`O,5<]OOQO7+'`7+'`OOQ!0Lh7+*d7+*dO')}QMjO<<K}OOQO1G4w1G4wO'*UQ`O1G4wO'*aQ`O1G4wO'*oQ`O7++|O'*oQ`O7++|O!&zQMhO1G4yO'*wQ!dO1G4yO'+RQ`O7++}O'+ZQ`O7+(VO'+fQ!dO7+(VOOQ!0Lb7+(T7+(TOOQ!0Lb7+(U7+(UO!CUQpO7+(TOCwQ`O7+(TO'+pQ`O7+(VO!&zQMhO7+(VO$+YQ`O7+(UO'+uQ`O7+(VOCwQ`O7+(UO'+}QMjO<<NwO!,TQMhO<<NwOOQ!0Lh7+$}7+$}O',XQ!dO,5?fOOQO-E<x-E<xO',cQ!0MvO7+(YO!&zQMhO7+(YOOQ[AN=gAN=gO9kQ`O1G5WOOQO1G5W1G5WO',sQ`O1G5WO',xQ`O7+,VO',xQ`O7+,VO9uQ!0LrOANBWO@zQ`OANBWOOQ[ANBWANBWO'-QQ`OANBWOOQ[ANAsANAsOOQ[ANAtANAtO'-VQ`O,5?hOOQO-E<z-E<zO'-bQ?MtO1G6hOOQO,5?j,5?jOOQO-E<|-E<|OOQ[1G3a1G3aO'-lQ`O,5=POOQ[<<Lf<<LfO!&zQMhO<<LfO&=UQ`O<<LfO'-qQ`O<<LfO%[QlO<<LfOOQ[<<Lh<<LhO9uQ!0LrO<<LhO$%dQ`O<<LhO9`Q`O<<LhO'-yQpO1G5VO'.UQ`O7+,TOOQ[AN=]AN=]O9uQ!0LrOAN=]OOQ[<= r<= rOOQ[<= s<= sO'.^Q`O<= rO'.cQ`O<= sOOQ[<<Lq<<LqO'.hQ`O<<LqO'.mQlO<<LqOOQ[1G3{1G3{O?YQ`O7+)lO'.tQ`O<<JQO'/PQ?MtO<<JQOOQO<<Hy<<HyOOQ!0LfAN?fAN?fOOQOAN?_AN?_O$AlQ!0MxOAN?_OOQOAN?OAN?OO%[QlOAN?_OOQO<<My<<MyOOQ[G27VG27VO!&zQMhOG27VO#(ZQ`OG27VO'/ZQ!fOG27VO4UQ!fOG27VO'/bQ`OG27VO'/jQ?MtO<<JfO'/wQ?MvO1G2`O'1mQ?MvO,5?aO'3pQ?MvO,5?cO'5sQ?MvO1G2sO'7vQ?MvO1G2uO'9yQ?MtO<<KXO':WQ?MtO<<I{OOQO1G1w1G1wO!,TQMhOANAiOOQO7+*c7+*cO':eQ`O7+*cO':pQ`O<= hO':xQ!dO7+*eOOQ!0Lb<<Kq<<KqO$+YQ`O<<KqOCwQ`O<<KqO';SQ`O<<KqO!&zQMhO<<KqOOQ!0Lb<<Ko<<KoO!CUQpO<<KoO';_Q!dO<<KqOOQ!0Lb<<Kp<<KpO';iQ`O<<KqO!&zQMhO<<KqO$+YQ`O<<KpO';nQMjOANDcO';xQ!0MvO<<KtOOQO7+*r7+*rO9kQ`O7+*rO'<YQ`O<= qOOQ[G27rG27rO9uQ!0LrOG27rO@zQ`OG27rO!)[QlO1G5SO'<bQ`O7+,SO'<jQ`O1G2kO&=UQ`OANBQOOQ[ANBQANBQO!&zQMhOANBQO'<oQ`OANBQOOQ[ANBSANBSO9uQ!0LrOANBSO$%dQ`OANBSOOQO'#H_'#H_OOQO7+*q7+*qOOQ[G22wG22wOOQ[ANE^ANE^OOQ[ANE_ANE_OOQ[ANB]ANB]O'<wQ`OANB]OOQ[<<MW<<MWO!)[QlOAN?lOOQOG24yG24yO$AlQ!0MxOG24yO#(ZQ`OLD,qOOQ[LD,qLD,qO!&zQMhOLD,qO'<|Q!fOLD,qO'=TQ?MvO7+'zO'>yQ?MvO,5?aO'@|Q?MvO,5?cO'CPQ?MvO7+'|O'DuQMjOG27TOOQO<<M}<<M}OOQ!0LbANA]ANA]O$+YQ`OANA]OCwQ`OANA]O'EVQ!dOANA]OOQ!0LbANAZANAZO'E^Q`OANA]O!&zQMhOANA]O'EiQ!dOANA]OOQ!0LbANA[ANA[OOQO<<N^<<N^OOQ[LD-^LD-^O9uQ!0LrOLD-^O'EsQ?MtO7+*nOOQO'#Gf'#GfOOQ[G27lG27lO&=UQ`OG27lO!&zQMhOG27lOOQ[G27nG27nO9uQ!0LrOG27nOOQ[G27wG27wO'E}Q?MtOG25WOOQOLD*eLD*eOOQ[!$(!]!$(!]O#(ZQ`O!$(!]O!&zQMhO!$(!]O'FXQ!0MzOG27TOOQ!0LbG26wG26wO$+YQ`OG26wO'HjQ`OG26wOCwQ`OG26wO'HuQ!dOG26wO!&zQMhOG26wOOQ[!$(!x!$(!xOOQ[LD-WLD-WO&=UQ`OLD-WOOQ[LD-YLD-YOOQ[!)9Ew!)9EwO#(ZQ`O!)9EwOOQ!0LbLD,cLD,cO$+YQ`OLD,cOCwQ`OLD,cO'H|Q`OLD,cO'IXQ!dOLD,cOOQ[!$(!r!$(!rOOQ[!.K;c!.K;cO'I`Q?MvOG27TOOQ!0Lb!$( }!$( }O$+YQ`O!$( }OCwQ`O!$( }O'KUQ`O!$( }OOQ!0Lb!)9Ei!)9EiO$+YQ`O!)9EiOCwQ`O!)9EiOOQ!0Lb!.K;T!.K;TO$+YQ`O!.K;TOOQ!0Lb!4/0o!4/0oO!)[QlO'#DzO1PQ`O'#EXO'KaQ!fO'#JrO'KhQ!L^O'#DvO'KoQlO'#EOO'KvQ!fO'#CiO'N^Q!fO'#CiO!)[QlO'#EQO'NnQlO,5;ZO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO'#IpO(!qQ`O,5<iO!)[QlO,5;eO(!yQMhO,5;eO($dQMhO,5;eO!)[QlO,5;wO!&zQMhO'#GmO(!yQMhO'#GmO!&zQMhO'#GoO(!yQMhO'#GoO1SQ`O'#DZO1SQ`O'#DZO!&zQMhO'#GPO(!yQMhO'#GPO!&zQMhO'#GRO(!yQMhO'#GRO!&zQMhO'#GaO(!yQMhO'#GaO!)[QlO,5:jO($kQpO'#D_O($uQpO'#JvO!)[QlO,5@oO'NnQlO1G0uO(%PQ?MtO'#CiO!)[QlO1G2PO!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO(%ZQ!dO'#CrO!&zQMhO,5<tO(!yQMhO,5<tO'NnQlO1G2RO!)[QlO7+&zO!&zQMhO1G2`O(!yQMhO1G2`O!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO!&zQMhO1G2bO(!yQMhO1G2bO'NnQlO7+'mO'NnQlO7+&aO!&zQMhOANAiO(!yQMhOANAiO(%nQ`O'#EoO(%sQ`O'#EoO(%{Q`O'#F]O(&QQ`O'#EyO(&VQ`O'#KTO(&bQ`O'#KRO(&mQ`O,5;ZO(&rQMjO,5<eO(&yQ`O'#GYO('OQ`O'#GYO('TQ`O,5<eO(']Q`O,5<gO('eQ`O,5;ZO('mQ?MtO1G1`O('tQ`O,5<tO('yQ`O,5<tO((OQ`O,5<vO((TQ`O,5<vO((YQ`O1G2RO((_Q`O1G0uO((dQMjO<<K}O((kQMjO<<K}O((rQMhO'#F|O9`Q`O'#F{OAuQ`O'#EnO!)[QlO,5;tO!3oQ`O'#GYO!3oQ`O'#GYO!3oQ`O'#G[O!3oQ`O'#G[O!,TQMhO7+(cO!,TQMhO7+(cO%.zQ!dO1G2wO%.zQ!dO1G2wO!&zQMhO,5=]O!&zQMhO,5=]",
        stateData: "()x~O'|OS'}OSTOS(ORQ~OPYOQYOSfOY!VOaqOdzOeyOl!POpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!uwO!xxO!|]O$W|O$niO%h}O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO&W!WO&^!XO&`!YO&b!ZO&d![O&g!]O&m!^O&s!_O&u!`O&w!aO&y!bO&{!cO(TSO(VTO(YUO(aVO(o[O~OWtO~P`OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa!wOs!nO!S!oO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!xO#W!pO#X!pO#[!zO#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O(O!{O~OP]XR]X[]Xa]Xj]Xr]X!Q]X!S]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X'z]X(a]X(r]X(y]X(z]X~O!g%RX~P(qO_!}O(V#PO(W!}O(X#PO~O_#QO(X#PO(Y#PO(Z#QO~Ox#SO!U#TO(b#TO(c#VO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T<ZO(VTO(YUO(aVO(o[O~O![#ZO!]#WO!Y(hP!Y(vP~P+}O!^#cO~P`OPYOQYOSfOd!jOe!iOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(VTO(YUO(aVO(o[O~Op#mO![#iO!|]O#i#lO#j#iO(T<[O!k(sP~P.iO!l#oO(T#nO~O!x#sO!|]O%h#tO~O#k#uO~O!g#vO#k#uO~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!]$_O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa(fX'z(fX'w(fX!k(fX!Y(fX!_(fX%i(fX!g(fX~P1qO#S$dO#`$eO$Q$eOP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX!_(gX%i(gX~Oa(gX'z(gX'w(gX!Y(gX!k(gXv(gX!g(gX~P4UO#`$eO~O$]$hO$_$gO$f$mO~OSfO!_$nO$i$oO$k$qO~Oh%VOj%dOk%dOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T$sO(VTO(YUO(a$uO(y$}O(z%POg(^P~Ol%[O~P7eO!l%eO~O!S%hO!_%iO(T%gO~O!g%mO~Oa%nO'z%nO~O!Q%rO~P%[O(U!lO~P%[O%n%vO~P%[Oh%VO!l%eO(T%gO(U!lO~Oe%}O!l%eO(T%gO~Oj$RO~O!_&PO(T%gO(U!lO(VTO(YUO`)WP~O!Q&SO!l&RO%j&VO&T&WO~P;SO!x#sO~O%s&YO!S)SX!_)SX(T)SX~O(T&ZO~Ol!PO!u&`O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO~Od&eOe&dO!x&bO%h&cO%{&aO~P<bOd&hOeyOl!PO!_&gO!u&`O!xxO!|]O%h}O%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO~Ob&kO#`&nO%j&iO(U!lO~P=gO!l&oO!u&sO~O!l#oO~O!_XO~Oa%nO'x&{O'z%nO~Oa%nO'x'OO'z%nO~Oa%nO'x'QO'z%nO~O'w]X!Y]Xv]X!k]X&[]X!_]X%i]X!g]X~P(qO!b'_O!c'WO!d'WO(U!lO(VTO(YUO~Os'UO!S'TO!['XO(e'SO!^(iP!^(xP~P@nOn'bO!_'`O(T%gO~Oe'gO!l%eO(T%gO~O!Q&SO!l&RO~Os!nO!S!oO!|<VO#T!pO#U!pO#W!pO#X!pO(U!lO(VTO(YUO(e!mO(o!sO~O!b'mO!c'lO!d'lO#V!pO#['nO#]'nO~PBYOa%nOh%VO!g#vO!l%eO'z%nO(r'pO~O!p'tO#`'rO~PChOs!nO!S!oO(VTO(YUO(e!mO(o!sO~O!_XOs(mX!S(mX!b(mX!c(mX!d(mX!|(mX#T(mX#U(mX#V(mX#W(mX#X(mX#[(mX#](mX(U(mX(V(mX(Y(mX(e(mX(o(mX~O!c'lO!d'lO(U!lO~PDWO(P'xO(Q'xO(R'zO~O_!}O(V'|O(W!}O(X'|O~O_#QO(X'|O(Y'|O(Z#QO~Ov(OO~P%[Ox#SO!U#TO(b#TO(c(RO~O![(TO!Y'WX!Y'^X!]'WX!]'^X~P+}O!](VO!Y(hX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!](VO!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~O!Y(hX~PHRO!Y([O~O!Y(uX!](uX!g(uX!k(uX(r(uX~O#`(uX#k#dX!^(uX~PJUO#`(]O!Y(wX!](wX~O!](^O!Y(vX~O!Y(aO~O#`$eO~PJUO!^(bO~P`OR#zO!Q#yO!S#{O!l#xO(aVOP!na[!naj!nar!na!]!na!p!na#R!na#n!na#o!na#p!na#q!na#r!na#s!na#t!na#u!na#v!na#x!na#z!na#{!na(r!na(y!na(z!na~Oa!na'z!na'w!na!Y!na!k!nav!na!_!na%i!na!g!na~PKlO!k(cO~O!g#vO#`(dO(r'pO!](tXa(tX'z(tX~O!k(tX~PNXO!S%hO!_%iO!|]O#i(iO#j(hO(T%gO~O!](jO!k(sX~O!k(lO~O!S%hO!_%iO#j(hO(T%gO~OP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~O!g#vO!k(gX~P! uOR(nO!Q(mO!l#xO#S$dO!|!{a!S!{a~O!x!{a%h!{a!_!{a#i!{a#j!{a(T!{a~P!#vO!x(rO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~O#k(xO~O![(zO!k(kP~P%[O(e(|O(o[O~O!S)OO!l#xO(e(|O(o[O~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]$_Oa$qa'z$qa'w$qa!k$qa!Y$qa!_$qa%i$qa!g$qa~Ol)dO~P!&zOh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Og(pP~P!,TO!Q)iO!g)hO!_$^X$Z$^X$]$^X$_$^X$f$^X~O!g)hO!_({X$Z({X$]({X$_({X$f({X~O!Q)iO~P!.^O!Q)iO!_({X$Z({X$]({X$_({X$f({X~O!_)kO$Z)oO$])jO$_)jO$f)pO~O![)sO~P!)[O$]$hO$_$gO$f)wO~On$zX!Q$zX#S$zX'y$zX(y$zX(z$zX~OgmXg$zXnmX!]mX#`mX~P!0SOx)yO(b)zO(c)|O~On*VO!Q*OO'y*PO(y$}O(z%PO~Og)}O~P!1WOg*WO~Oh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S*YO!_*ZO!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op*`O![*^O(T*XO!k)OP~P!1uO#k*aO~O!l*bO~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T*dO(VTO(YUO(a$uO(y$}O(z%PO~O![*gO!Y)PP~P!3tOr*sOs!nO!S*iO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO(e!mO~O!^*pO~P!5iO#S$dOn(`X!Q(`X'y(`X(y(`X(z(`X!](`X#`(`X~Og(`X$O(`X~P!6kOn*xO#`*wOg(_X!](_X~O!]*yOg(^X~Oj%dOk%dOl%dO(T&ZOg(^P~Os*|O~Og)}O(T&ZO~O!l+SO~O(T(vO~Op+WO!S%hO![#iO!_%iO!|]O#i#lO#j#iO(T%gO!k(sP~O!g#vO#k+XO~O!S%hO![+ZO!](^O!_%iO(T%gO!Y(vP~Os'[O!S+]O![+[O(VTO(YUO(e(|O~O!^(xP~P!9|O!]+^Oa)TX'z)TX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa!ja!]!ja'z!ja'w!ja!Y!ja!k!jav!ja!_!ja%i!ja!g!ja~P!:tOR#zO!Q#yO!S#{O!l#xO(aVOP!ra[!raj!rar!ra!]!ra!p!ra#R!ra#n!ra#o!ra#p!ra#q!ra#r!ra#s!ra#t!ra#u!ra#v!ra#x!ra#z!ra#{!ra(r!ra(y!ra(z!ra~Oa!ra'z!ra'w!ra!Y!ra!k!rav!ra!_!ra%i!ra!g!ra~P!=[OR#zO!Q#yO!S#{O!l#xO(aVOP!ta[!taj!tar!ta!]!ta!p!ta#R!ta#n!ta#o!ta#p!ta#q!ta#r!ta#s!ta#t!ta#u!ta#v!ta#x!ta#z!ta#{!ta(r!ta(y!ta(z!ta~Oa!ta'z!ta'w!ta!Y!ta!k!tav!ta!_!ta%i!ta!g!ta~P!?rOh%VOn+gO!_'`O%i+fO~O!g+iOa(]X!_(]X'z(]X!](]X~Oa%nO!_XO'z%nO~Oh%VO!l%eO~Oh%VO!l%eO(T%gO~O!g#vO#k(xO~Ob+tO%j+uO(T+qO(VTO(YUO!^)XP~O!]+vO`)WX~O[+zO~O`+{O~O!_&PO(T%gO(U!lO`)WP~O%j,OO~P;SOh%VO#`,SO~Oh%VOn,VO!_$|O~O!_,XO~O!Q,ZO!_XO~O%n%vO~O!x,`O~Oe,eO~Ob,fO(T#nO(VTO(YUO!^)VP~Oe%}O~O%j!QO(T&ZO~P=gO[,kO`,jO~OPYOQYOSfOdzOeyOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!iuO!lZO!oYO!pYO!qYO!svO!xxO!|]O$niO%h}O(VTO(YUO(aVO(o[O~O!_!eO!u!gO$W!kO(T!dO~P!FyO`,jOa%nO'z%nO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa,pOl!OO!uwO%l!OO%m!OO%n!OO~P!IcO!l&oO~O&^,vO~O!_,xO~O&o,zO&q,{OP&laQ&laS&laY&laa&lad&lae&lal&lap&lar&las&lat&laz&la|&la!O&la!S&la!W&la!X&la!_&la!i&la!l&la!o&la!p&la!q&la!s&la!u&la!x&la!|&la$W&la$n&la%h&la%j&la%l&la%m&la%n&la%q&la%s&la%v&la%w&la%y&la&W&la&^&la&`&la&b&la&d&la&g&la&m&la&s&la&u&la&w&la&y&la&{&la'w&la(T&la(V&la(Y&la(a&la(o&la!^&la&e&lab&la&j&la~O(T-QO~Oh!eX!]!RX!^!RX!g!RX!g!eX!l!eX#`!RX~O!]!eX!^!eX~P#!iO!g-VO#`-UOh(jX!]#hX!^#hX!g(jX!l(jX~O!](jX!^(jX~P##[Oh%VO!g-XO!l%eO!]!aX!^!aX~Os!nO!S!oO(VTO(YUO(e!mO~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(VTO(YUO(aVO(o[O~O(T=QO~P#$qO!]-]O!^(iX~O!^-_O~O!g-VO#`-UO!]#hX!^#hX~O!]-`O!^(xX~O!^-bO~O!c-cO!d-cO(U!lO~P#$`O!^-fO~P'_On-iO!_'`O~O!Y-nO~Os!{a!b!{a!c!{a!d!{a#T!{a#U!{a#V!{a#W!{a#X!{a#[!{a#]!{a(U!{a(V!{a(Y!{a(e!{a(o!{a~P!#vO!p-sO#`-qO~PChO!c-uO!d-uO(U!lO~PDWOa%nO#`-qO'z%nO~Oa%nO!g#vO#`-qO'z%nO~Oa%nO!g#vO!p-sO#`-qO'z%nO(r'pO~O(P'xO(Q'xO(R-zO~Ov-{O~O!Y'Wa!]'Wa~P!:tO![.PO!Y'WX!]'WX~P%[O!](VO!Y(ha~O!Y(ha~PHRO!](^O!Y(va~O!S%hO![.TO!_%iO(T%gO!Y'^X!]'^X~O#`.VO!](ta!k(taa(ta'z(ta~O!g#vO~P#,wO!](jO!k(sa~O!S%hO!_%iO#j.ZO(T%gO~Op.`O!S%hO![.]O!_%iO!|]O#i._O#j.]O(T%gO!]'aX!k'aX~OR.dO!l#xO~Oh%VOn.gO!_'`O%i.fO~Oa#ci!]#ci'z#ci'w#ci!Y#ci!k#civ#ci!_#ci%i#ci!g#ci~P!:tOn>]O!Q*OO'y*PO(y$}O(z%PO~O#k#_aa#_a#`#_a'z#_a!]#_a!k#_a!_#_a!Y#_a~P#/sO#k(`XP(`XR(`X[(`Xa(`Xj(`Xr(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X'z(`X(a(`X(r(`X!k(`X!Y(`X'w(`Xv(`X!_(`X%i(`X!g(`X~P!6kO!].tO!k(kX~P!:tO!k.wO~O!Y.yO~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mia#mij#mir#mi!]#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#n#mi~P#3cO#n$OO~P#3cOP$[OR#zOr$aO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO[#mia#mij#mi!]#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#r#mi~P#6QO#r$QO~P#6QOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO(aVOa#mi!]#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#v#mi~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO(aVO(z#}Oa#mi!]#mi#z#mi#{#mi'z#mi(r#mi(y#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#x$UO~P#;VO#x#mi~P#;VO#v$SO~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO(aVO(y#|O(z#}Oa#mi!]#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#z#mi~P#={O#z$WO~P#={OP]XR]X[]Xj]Xr]X!Q]X!S]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X!]]X!^]X~O$O]X~P#@jOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO#z<gO#{<hO(aVO(r$YO(y#|O(z#}O~O$O.{O~P#BwO#S$dO#`<nO$Q<nO$O(gX!^(gX~P! uOa'da!]'da'z'da'w'da!k'da!Y'dav'da!_'da%i'da!g'da~P!:tO[#mia#mij#mir#mi!]#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO(y#mi(z#mi~P#EyOn>]O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P#EyO!]/POg(pX~P!1WOg/RO~Oa$Pi!]$Pi'z$Pi'w$Pi!Y$Pi!k$Piv$Pi!_$Pi%i$Pi!g$Pi~P!:tO$]/SO$_/SO~O$]/TO$_/TO~O!g)hO#`/UO!_$cX$Z$cX$]$cX$_$cX$f$cX~O![/VO~O!_)kO$Z/XO$])jO$_)jO$f/YO~O!]<iO!^(fX~P#BwO!^/ZO~O!g)hO$f({X~O$f/]O~Ov/^O~P!&zOx)yO(b)zO(c/aO~O!S/dO~O(y$}On%aa!Q%aa'y%aa(z%aa!]%aa#`%aa~Og%aa$O%aa~P#L{O(z%POn%ca!Q%ca'y%ca(y%ca!]%ca#`%ca~Og%ca$O%ca~P#MnO!]fX!gfX!kfX!k$zX(rfX~P!0SOp%WO![/mO!](^O(T/lO!Y(vP!Y)PP~P!1uOr*sO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO~Os<}O!S/nO![+[O!^*pO(e<|O!^(xP~P$ [O!k/oO~P#/sO!]/pO!g#vO(r'pO!k)OX~O!k/uO~OnoX!QoX'yoX(yoX(zoX~O!g#vO!koX~P$#OOp/wO!S%hO![*^O!_%iO(T%gO!k)OP~O#k/xO~O!Y$zX!]$zX!g%RX~P!0SO!]/yO!Y)PX~P#/sO!g/{O~O!Y/}O~OpkO(T0OO~P.iOh%VOr0TO!g#vO!l%eO(r'pO~O!g+iO~Oa%nO!]0XO'z%nO~O!^0ZO~P!5iO!c0[O!d0[O(U!lO~P#$`Os!nO!S0]O(VTO(YUO(e!mO~O#[0_O~Og%aa!]%aa#`%aa$O%aa~P!1WOg%ca!]%ca#`%ca$O%ca~P!1WOj%dOk%dOl%dO(T&ZOg'mX!]'mX~O!]*yOg(^a~Og0hO~On0jO#`0iOg(_a!](_a~OR0kO!Q0kO!S0lO#S$dOn}a'y}a(y}a(z}a!]}a#`}a~Og}a$O}a~P$(cO!Q*OO'y*POn$sa(y$sa(z$sa!]$sa#`$sa~Og$sa$O$sa~P$)_O!Q*OO'y*POn$ua(y$ua(z$ua!]$ua#`$ua~Og$ua$O$ua~P$*QO#k0oO~Og%Ta!]%Ta#`%Ta$O%Ta~P!1WO!g#vO~O#k0rO~O!]+^Oa)Ta'z)Ta~OR#zO!Q#yO!S#{O!l#xO(aVOP!ri[!rij!rir!ri!]!ri!p!ri#R!ri#n!ri#o!ri#p!ri#q!ri#r!ri#s!ri#t!ri#u!ri#v!ri#x!ri#z!ri#{!ri(r!ri(y!ri(z!ri~Oa!ri'z!ri'w!ri!Y!ri!k!riv!ri!_!ri%i!ri!g!ri~P$+oOh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op0{O%]0|O(T0zO~P$.VO!g+iOa(]a!_(]a'z(]a!](]a~O#k1SO~O[]X!]fX!^fX~O!]1TO!^)XX~O!^1VO~O[1WO~Ob1YO(T+qO(VTO(YUO~O!_&PO(T%gO`'uX!]'uX~O!]+vO`)Wa~O!k1]O~P!:tO[1`O~O`1aO~O#`1fO~On1iO!_$|O~O(e(|O!^)UP~Oh%VOn1rO!_1oO%i1qO~O[1|O!]1zO!^)VX~O!^1}O~O`2POa%nO'z%nO~O(T#nO(VTO(YUO~O#S$dO#`$eO$Q$eOP(gXR(gX[(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~Oj2SO&[2TOa(gX~P$3pOj2SO#`$eO&[2TO~Oa2VO~P%[Oa2XO~O&e2[OP&ciQ&ciS&ciY&cia&cid&cie&cil&cip&cir&cis&cit&ciz&ci|&ci!O&ci!S&ci!W&ci!X&ci!_&ci!i&ci!l&ci!o&ci!p&ci!q&ci!s&ci!u&ci!x&ci!|&ci$W&ci$n&ci%h&ci%j&ci%l&ci%m&ci%n&ci%q&ci%s&ci%v&ci%w&ci%y&ci&W&ci&^&ci&`&ci&b&ci&d&ci&g&ci&m&ci&s&ci&u&ci&w&ci&y&ci&{&ci'w&ci(T&ci(V&ci(Y&ci(a&ci(o&ci!^&cib&ci&j&ci~Ob2bO!^2`O&j2aO~P`O!_XO!l2dO~O&q,{OP&liQ&liS&liY&lia&lid&lie&lil&lip&lir&lis&lit&liz&li|&li!O&li!S&li!W&li!X&li!_&li!i&li!l&li!o&li!p&li!q&li!s&li!u&li!x&li!|&li$W&li$n&li%h&li%j&li%l&li%m&li%n&li%q&li%s&li%v&li%w&li%y&li&W&li&^&li&`&li&b&li&d&li&g&li&m&li&s&li&u&li&w&li&y&li&{&li'w&li(T&li(V&li(Y&li(a&li(o&li!^&li&e&lib&li&j&li~O!Y2jO~O!]!aa!^!aa~P#BwOs!nO!S!oO![2pO(e!mO!]'XX!^'XX~P@nO!]-]O!^(ia~O!]'_X!^'_X~P!9|O!]-`O!^(xa~O!^2wO~P'_Oa%nO#`3QO'z%nO~Oa%nO!g#vO#`3QO'z%nO~Oa%nO!g#vO!p3UO#`3QO'z%nO(r'pO~Oa%nO'z%nO~P!:tO!]$_Ov$qa~O!Y'Wi!]'Wi~P!:tO!](VO!Y(hi~O!](^O!Y(vi~O!Y(wi!](wi~P!:tO!](ti!k(tia(ti'z(ti~P!:tO#`3WO!](ti!k(tia(ti'z(ti~O!](jO!k(si~O!S%hO!_%iO!|]O#i3]O#j3[O(T%gO~O!S%hO!_%iO#j3[O(T%gO~On3dO!_'`O%i3cO~Oh%VOn3dO!_'`O%i3cO~O#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aav%aa!_%aa%i%aa!g%aa~P#L{O#k%caP%caR%ca[%caa%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%cav%ca!_%ca%i%ca!g%ca~P#MnO#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!]%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aa#`%aav%aa!_%aa%i%aa!g%aa~P#/sO#k%caP%caR%ca[%caa%caj%car%ca!S%ca!]%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%ca#`%cav%ca!_%ca%i%ca!g%ca~P#/sO#k}aP}a[}aa}aj}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a'z}a(a}a(r}a!k}a!Y}a'w}av}a!_}a%i}a!g}a~P$(cO#k$saP$saR$sa[$saa$saj$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa'z$sa(a$sa(r$sa!k$sa!Y$sa'w$sav$sa!_$sa%i$sa!g$sa~P$)_O#k$uaP$uaR$ua[$uaa$uaj$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua'z$ua(a$ua(r$ua!k$ua!Y$ua'w$uav$ua!_$ua%i$ua!g$ua~P$*QO#k%TaP%TaR%Ta[%Taa%Taj%Tar%Ta!S%Ta!]%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta'z%Ta(a%Ta(r%Ta!k%Ta!Y%Ta'w%Ta#`%Tav%Ta!_%Ta%i%Ta!g%Ta~P#/sOa#cq!]#cq'z#cq'w#cq!Y#cq!k#cqv#cq!_#cq%i#cq!g#cq~P!:tO![3lO!]'YX!k'YX~P%[O!].tO!k(ka~O!].tO!k(ka~P!:tO!Y3oO~O$O!na!^!na~PKlO$O!ja!]!ja!^!ja~P#BwO$O!ra!^!ra~P!=[O$O!ta!^!ta~P!?rOg']X!]']X~P!,TO!]/POg(pa~OSfO!_4TO$d4UO~O!^4YO~Ov4ZO~P#/sOa$mq!]$mq'z$mq'w$mq!Y$mq!k$mqv$mq!_$mq%i$mq!g$mq~P!:tO!Y4]O~P!&zO!S4^O~O!Q*OO'y*PO(z%POn'ia(y'ia!]'ia#`'ia~Og'ia$O'ia~P%-fO!Q*OO'y*POn'ka(y'ka(z'ka!]'ka#`'ka~Og'ka$O'ka~P%.XO(r$YO~P#/sO!YfX!Y$zX!]fX!]$zX!g%RX#`fX~P!0SOp%WO(T=WO~P!1uOp4bO!S%hO![4aO!_%iO(T%gO!]'eX!k'eX~O!]/pO!k)Oa~O!]/pO!g#vO!k)Oa~O!]/pO!g#vO(r'pO!k)Oa~Og$|i!]$|i#`$|i$O$|i~P!1WO![4jO!Y'gX!]'gX~P!3tO!]/yO!Y)Pa~O!]/yO!Y)Pa~P#/sOP]XR]X[]Xj]Xr]X!Q]X!S]X!Y]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~Oj%YX!g%YX~P%2OOj4oO!g#vO~Oh%VO!g#vO!l%eO~Oh%VOr4tO!l%eO(r'pO~Or4yO!g#vO(r'pO~Os!nO!S4zO(VTO(YUO(e!mO~O(y$}On%ai!Q%ai'y%ai(z%ai!]%ai#`%ai~Og%ai$O%ai~P%5oO(z%POn%ci!Q%ci'y%ci(y%ci!]%ci#`%ci~Og%ci$O%ci~P%6bOg(_i!](_i~P!1WO#`5QOg(_i!](_i~P!1WO!k5VO~Oa$oq!]$oq'z$oq'w$oq!Y$oq!k$oqv$oq!_$oq%i$oq!g$oq~P!:tO!Y5ZO~O!]5[O!_)QX~P#/sOa$zX!_$zX%^]X'z$zX!]$zX~P!0SO%^5_OaoX!_oX'zoX!]oX~P$#OOp5`O(T#nO~O%^5_O~Ob5fO%j5gO(T+qO(VTO(YUO!]'tX!^'tX~O!]1TO!^)Xa~O[5kO~O`5lO~O[5pO~Oa%nO'z%nO~P#/sO!]5uO#`5wO!^)UX~O!^5xO~Or6OOs!nO!S*iO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!pO#W!pO#X!pO#[5}O#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O!^5|O~P%;eOn6TO!_1oO%i6SO~Oh%VOn6TO!_1oO%i6SO~Ob6[O(T#nO(VTO(YUO!]'sX!^'sX~O!]1zO!^)Va~O(VTO(YUO(e6^O~O`6bO~Oj6eO&[6fO~PNXO!k6gO~P%[Oa6iO~Oa6iO~P%[Ob2bO!^6nO&j2aO~P`O!g6pO~O!g6rOh(ji!](ji!^(ji!g(ji!l(jir(ji(r(ji~O!]#hi!^#hi~P#BwO#`6sO!]#hi!^#hi~O!]!ai!^!ai~P#BwOa%nO#`6|O'z%nO~Oa%nO!g#vO#`6|O'z%nO~O!](tq!k(tqa(tq'z(tq~P!:tO!](jO!k(sq~O!S%hO!_%iO#j7TO(T%gO~O!_'`O%i7WO~On7[O!_'`O%i7WO~O#k'iaP'iaR'ia['iaa'iaj'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia'z'ia(a'ia(r'ia!k'ia!Y'ia'w'iav'ia!_'ia%i'ia!g'ia~P%-fO#k'kaP'kaR'ka['kaa'kaj'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka'z'ka(a'ka(r'ka!k'ka!Y'ka'w'kav'ka!_'ka%i'ka!g'ka~P%.XO#k$|iP$|iR$|i[$|ia$|ij$|ir$|i!S$|i!]$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i'z$|i(a$|i(r$|i!k$|i!Y$|i'w$|i#`$|iv$|i!_$|i%i$|i!g$|i~P#/sO#k%aiP%aiR%ai[%aia%aij%air%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai'z%ai(a%ai(r%ai!k%ai!Y%ai'w%aiv%ai!_%ai%i%ai!g%ai~P%5oO#k%ciP%ciR%ci[%cia%cij%cir%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci'z%ci(a%ci(r%ci!k%ci!Y%ci'w%civ%ci!_%ci%i%ci!g%ci~P%6bO!]'Ya!k'Ya~P!:tO!].tO!k(ki~O$O#ci!]#ci!^#ci~P#BwOP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mij#mir#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#n#mi~P%NdO#n<_O~P%NdOP$[OR#zOr<kO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO[#mij#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#r#mi~P&!lO#r<aO~P&!lOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO(aVO#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#v#mi~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO(aVO(z#}O#z#mi#{#mi$O#mi(r#mi(y#mi!]#mi!^#mi~O#x<eO~P&&uO#x#mi~P&&uO#v<cO~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO(aVO(y#|O(z#}O#{#mi$O#mi(r#mi!]#mi!^#mi~O#z#mi~P&)UO#z<gO~P&)UOa#|y!]#|y'z#|y'w#|y!Y#|y!k#|yv#|y!_#|y%i#|y!g#|y~P!:tO[#mij#mir#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi!]#mi!^#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO(y#mi(z#mi~P&,QOn>^O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P&,QO#S$dOP(`XR(`X[(`Xj(`Xn(`Xr(`X!Q(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X$O(`X'y(`X(a(`X(r(`X(y(`X(z(`X!](`X!^(`X~O$O$Pi!]$Pi!^$Pi~P#BwO$O!ri!^!ri~P$+oOg']a!]']a~P!1WO!^7nO~O!]'da!^'da~P#BwO!Y7oO~P#/sO!g#vO(r'pO!]'ea!k'ea~O!]/pO!k)Oi~O!]/pO!g#vO!k)Oi~Og$|q!]$|q#`$|q$O$|q~P!1WO!Y'ga!]'ga~P#/sO!g7vO~O!]/yO!Y)Pi~P#/sO!]/yO!Y)Pi~O!Y7yO~Oh%VOr8OO!l%eO(r'pO~Oj8QO!g#vO~Or8TO!g#vO(r'pO~O!Q*OO'y*PO(z%POn'ja(y'ja!]'ja#`'ja~Og'ja$O'ja~P&5RO!Q*OO'y*POn'la(y'la(z'la!]'la#`'la~Og'la$O'la~P&5tOg(_q!](_q~P!1WO#`8VOg(_q!](_q~P!1WO!Y8WO~Og%Oq!]%Oq#`%Oq$O%Oq~P!1WOa$oy!]$oy'z$oy'w$oy!Y$oy!k$oyv$oy!_$oy%i$oy!g$oy~P!:tO!g6rO~O!]5[O!_)Qa~O!_'`OP$TaR$Ta[$Taj$Tar$Ta!Q$Ta!S$Ta!]$Ta!l$Ta!p$Ta#R$Ta#n$Ta#o$Ta#p$Ta#q$Ta#r$Ta#s$Ta#t$Ta#u$Ta#v$Ta#x$Ta#z$Ta#{$Ta(a$Ta(r$Ta(y$Ta(z$Ta~O%i7WO~P&8fO%^8[Oa%[i!_%[i'z%[i!]%[i~Oa#cy!]#cy'z#cy'w#cy!Y#cy!k#cyv#cy!_#cy%i#cy!g#cy~P!:tO[8^O~Ob8`O(T+qO(VTO(YUO~O!]1TO!^)Xi~O`8dO~O(e(|O!]'pX!^'pX~O!]5uO!^)Ua~O!^8nO~P%;eO(o!sO~P$&YO#[8oO~O!_1oO~O!_1oO%i8qO~On8tO!_1oO%i8qO~O[8yO!]'sa!^'sa~O!]1zO!^)Vi~O!k8}O~O!k9OO~O!k9RO~O!k9RO~P%[Oa9TO~O!g9UO~O!k9VO~O!](wi!^(wi~P#BwOa%nO#`9_O'z%nO~O!](ty!k(tya(ty'z(ty~P!:tO!](jO!k(sy~O%i9bO~P&8fO!_'`O%i9bO~O#k$|qP$|qR$|q[$|qa$|qj$|qr$|q!S$|q!]$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q'z$|q(a$|q(r$|q!k$|q!Y$|q'w$|q#`$|qv$|q!_$|q%i$|q!g$|q~P#/sO#k'jaP'jaR'ja['jaa'jaj'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja'z'ja(a'ja(r'ja!k'ja!Y'ja'w'jav'ja!_'ja%i'ja!g'ja~P&5RO#k'laP'laR'la['laa'laj'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la'z'la(a'la(r'la!k'la!Y'la'w'lav'la!_'la%i'la!g'la~P&5tO#k%OqP%OqR%Oq[%Oqa%Oqj%Oqr%Oq!S%Oq!]%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq'z%Oq(a%Oq(r%Oq!k%Oq!Y%Oq'w%Oq#`%Oqv%Oq!_%Oq%i%Oq!g%Oq~P#/sO!]'Yi!k'Yi~P!:tO$O#cq!]#cq!^#cq~P#BwO(y$}OP%aaR%aa[%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa$O%aa(a%aa(r%aa!]%aa!^%aa~On%aa!Q%aa'y%aa(z%aa~P&IyO(z%POP%caR%ca[%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca$O%ca(a%ca(r%ca!]%ca!^%ca~On%ca!Q%ca'y%ca(y%ca~P&LQOn>^O!Q*OO'y*PO(z%PO~P&IyOn>^O!Q*OO'y*PO(y$}O~P&LQOR0kO!Q0kO!S0lO#S$dOP}a[}aj}an}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a$O}a'y}a(a}a(r}a(y}a(z}a!]}a!^}a~O!Q*OO'y*POP$saR$sa[$saj$san$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa$O$sa(a$sa(r$sa(y$sa(z$sa!]$sa!^$sa~O!Q*OO'y*POP$uaR$ua[$uaj$uan$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua$O$ua(a$ua(r$ua(y$ua(z$ua!]$ua!^$ua~On>^O!Q*OO'y*PO(y$}O(z%PO~OP%TaR%Ta[%Taj%Tar%Ta!S%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta$O%Ta(a%Ta(r%Ta!]%Ta!^%Ta~P''VO$O$mq!]$mq!^$mq~P#BwO$O$oq!]$oq!^$oq~P#BwO!^9oO~O$O9pO~P!1WO!g#vO!]'ei!k'ei~O!g#vO(r'pO!]'ei!k'ei~O!]/pO!k)Oq~O!Y'gi!]'gi~P#/sO!]/yO!Y)Pq~Or9wO!g#vO(r'pO~O[9yO!Y9xO~P#/sO!Y9xO~Oj:PO!g#vO~Og(_y!](_y~P!1WO!]'na!_'na~P#/sOa%[q!_%[q'z%[q!]%[q~P#/sO[:UO~O!]1TO!^)Xq~O`:YO~O#`:ZO!]'pa!^'pa~O!]5uO!^)Ui~P#BwO!S:]O~O!_1oO%i:`O~O(VTO(YUO(e:eO~O!]1zO!^)Vq~O!k:hO~O!k:iO~O!k:jO~O!k:jO~P%[O#`:mO!]#hy!^#hy~O!]#hy!^#hy~P#BwO%i:rO~P&8fO!_'`O%i:rO~O$O#|y!]#|y!^#|y~P#BwOP$|iR$|i[$|ij$|ir$|i!S$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i$O$|i(a$|i(r$|i!]$|i!^$|i~P''VO!Q*OO'y*PO(z%POP'iaR'ia['iaj'ian'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia$O'ia(a'ia(r'ia(y'ia!]'ia!^'ia~O!Q*OO'y*POP'kaR'ka['kaj'kan'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka$O'ka(a'ka(r'ka(y'ka(z'ka!]'ka!^'ka~O(y$}OP%aiR%ai[%aij%ain%air%ai!Q%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai$O%ai'y%ai(a%ai(r%ai(z%ai!]%ai!^%ai~O(z%POP%ciR%ci[%cij%cin%cir%ci!Q%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci$O%ci'y%ci(a%ci(r%ci(y%ci!]%ci!^%ci~O$O$oy!]$oy!^$oy~P#BwO$O#cy!]#cy!^#cy~P#BwO!g#vO!]'eq!k'eq~O!]/pO!k)Oy~O!Y'gq!]'gq~P#/sOr:|O!g#vO(r'pO~O[;QO!Y;PO~P#/sO!Y;PO~Og(_!R!](_!R~P!1WOa%[y!_%[y'z%[y!]%[y~P#/sO!]1TO!^)Xy~O!]5uO!^)Uq~O(T;XO~O!_1oO%i;[O~O!k;_O~O%i;dO~P&8fOP$|qR$|q[$|qj$|qr$|q!S$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q$O$|q(a$|q(r$|q!]$|q!^$|q~P''VO!Q*OO'y*PO(z%POP'jaR'ja['jaj'jan'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja$O'ja(a'ja(r'ja(y'ja!]'ja!^'ja~O!Q*OO'y*POP'laR'la['laj'lan'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la$O'la(a'la(r'la(y'la(z'la!]'la!^'la~OP%OqR%Oq[%Oqj%Oqr%Oq!S%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq$O%Oq(a%Oq(r%Oq!]%Oq!^%Oq~P''VOg%e!Z!]%e!Z#`%e!Z$O%e!Z~P!1WO!Y;hO~P#/sOr;iO!g#vO(r'pO~O[;kO!Y;hO~P#/sO!]'pq!^'pq~P#BwO!]#h!Z!^#h!Z~P#BwO#k%e!ZP%e!ZR%e!Z[%e!Za%e!Zj%e!Zr%e!Z!S%e!Z!]%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z'z%e!Z(a%e!Z(r%e!Z!k%e!Z!Y%e!Z'w%e!Z#`%e!Zv%e!Z!_%e!Z%i%e!Z!g%e!Z~P#/sOr;tO!g#vO(r'pO~O!Y;uO~P#/sOr;|O!g#vO(r'pO~O!Y;}O~P#/sOP%e!ZR%e!Z[%e!Zj%e!Zr%e!Z!S%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z$O%e!Z(a%e!Z(r%e!Z!]%e!Z!^%e!Z~P''VOr<QO!g#vO(r'pO~Ov(fX~P1qO!Q%rO~P!)[O(U!lO~P!)[O!YfX!]fX#`fX~P%2OOP]XR]X[]Xj]Xr]X!Q]X!S]X!]]X!]fX!l]X!p]X#R]X#S]X#`]X#`fX#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~O!gfX!k]X!kfX(rfX~P'LTOP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_XO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]<iO!^$qa~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<tO!S${O!_$|O!i>WO!l$xO#j<zO$W%`O$t<vO$v<xO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Ol)dO~P(!yOr!eX(r!eX~P#!iOr(jX(r(jX~P##[O!^]X!^fX~P'LTO!YfX!Y$zX!]fX!]$zX#`fX~P!0SO#k<^O~O!g#vO#k<^O~O#`<nO~Oj<bO~O#`=OO!](wX!^(wX~O#`<nO!](uX!^(uX~O#k=PO~Og=RO~P!1WO#k=XO~O#k=YO~Og=RO(T&ZO~O!g#vO#k=ZO~O!g#vO#k=PO~O$O=[O~P#BwO#k=]O~O#k=^O~O#k=cO~O#k=dO~O#k=eO~O#k=fO~O$O=gO~P!1WO$O=hO~P!1WOl=sO~P7eOk#S#T#U#W#X#[#i#j#u$n$t$v$y%]%^%h%i%j%q%s%v%w%y%{~(OT#o!X'|(U#ps#n#qr!Q'}$]'}(T$_(e~",
        goto: "$9Y)]PPPPPP)^PP)aP)rP+W/]PPPP6mPP7TPP=QPPP@tPA^PA^PPPA^PCfPA^PA^PA^PCjPCoPD^PIWPPPI[PPPPI[L_PPPLeMVPI[PI[PP! eI[PPPI[PI[P!#lI[P!'S!(X!(bP!)U!)Y!)U!,gPPPPPPP!-W!(XPP!-h!/YP!2iI[I[!2n!5z!:h!:h!>gPPP!>oI[PPPPPPPPP!BOP!C]PPI[!DnPI[PI[I[I[I[I[PI[!FQP!I[P!LbP!Lf!Lp!Lt!LtP!IXP!Lx!LxP#!OP#!SI[PI[#!Y#%_CjA^PA^PA^A^P#&lA^A^#)OA^#+vA^#.SA^A^#.r#1W#1W#1]#1f#1W#1qPP#1WPA^#2ZA^#6YA^A^6mPPP#:_PPP#:x#:xP#:xP#;`#:xPP#;fP#;]P#;]#;y#;]#<e#<k#<n)aP#<q)aP#<z#<z#<zP)aP)aP)aP)aPP)aP#=Q#=TP#=T)aP#=XP#=[P)aP)aP)aP)aP)aP)a)aPP#=b#=h#=s#=y#>P#>V#>]#>k#>q#>{#?R#?]#?c#?s#?y#@k#@}#AT#AZ#Ai#BO#Cs#DR#DY#Et#FS#Gt#HS#HY#H`#Hf#Hp#Hv#H|#IW#Ij#IpPPPPPPPPPPP#IvPPPPPPP#Jk#Mx$ b$ i$ qPPP$']P$'f$*_$0x$0{$1O$1}$2Q$2X$2aP$2g$2jP$3W$3[$4S$5b$5g$5}PP$6S$6Y$6^$6a$6e$6i$7e$7|$8e$8i$8l$8o$8y$8|$9Q$9UR!|RoqOXst!Z#d%m&r&t&u&w,s,x2[2_Y!vQ'`-e1o5{Q%tvQ%|yQ&T|Q&j!VS'W!e-]Q'f!iS'l!r!yU*k$|*Z*oQ+o%}S+|&V&WQ,d&dQ-c'_Q-m'gQ-u'mQ0[*qQ1b,OQ1y,eR<{<Y%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_S#q]<V!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU+P%]<s<tQ+t&PQ,f&gQ,m&oQ0x+gQ0}+iQ1Y+uQ2R,kQ3`.gQ5`0|Q5f1TQ6[1zQ7Y3dQ8`5gR9e7['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S!S!nQ!r!v!y!z$|'W'_'`'l'm'n*k*o*q*r-]-c-e-u0[0_1o5{5}%[$ti#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q&X|Q'U!eS'[%i-`Q+t&PQ,P&WQ,f&gQ0n+SQ1Y+uQ1_+{Q2Q,jQ2R,kQ5f1TQ5o1aQ6[1zQ6_1|Q6`2PQ8`5gQ8c5lQ8|6bQ:X8dQ:f8yQ;V:YR<}*ZrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R,h&k&z^OPXYstuvwz!Z!`!g!j!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'b'r(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>R>S[#]WZ#W#Z'X(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ%wxQ%{yW&Q|&V&W,OQ&_!TQ'c!hQ'e!iQ(q#sS+n%|%}Q+r&PQ,_&bQ,c&dS-l'f'gQ.i(rQ1R+oQ1X+uQ1Z+vQ1^+zQ1t,`S1x,d,eQ2|-mQ5e1TQ5i1WQ5n1`Q6Z1yQ8_5gQ8b5kQ8f5pQ:T8^R;T:U!U$zi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y!^%yy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{Q+h%wQ,T&[Q,W&]Q,b&dQ.h(qQ1s,_U1w,c,d,eQ3e.iQ6U1tS6Y1x1yQ8x6Z#f>T#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o>U<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hW%Ti%V*y>PS&[!Q&iQ&]!RQ&^!SU*}%[%d=sR,R&Y%]%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^T)z$u){V+P%]<s<tW'[!e%i*Z-`S(}#y#zQ+c%rQ+y&SS.b(m(nQ1j,XQ5T0kR8i5u'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S$i$^c#Y#e%q%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.|.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vT#TV#U'RkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ'Y!eR2q-]!W!nQ!e!r!v!y!z$|'W'_'`'l'm'n*Z*k*o*q*r-]-c-e-u0[0_1o5{5}R1l,ZnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&y!^Q'v!xS(s#u<^Q+l%zQ,]&_Q,^&aQ-j'dQ-w'oS.r(x=PS0q+X=ZQ1P+mQ1n,[Q2c,zQ2e,{Q2m-WQ2z-kQ2}-oS5Y0r=eQ5a1QS5d1S=fQ6t2oQ6x2{Q6}3SQ8]5bQ9Y6vQ9Z6yQ9^7OR:l9V$d$]c#Y#e%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vS(o#p'iQ)P#zS+b%q.|S.c(n(pR3^.d'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS#q]<VQ&t!XQ&u!YQ&w![Q&x!]R2Z,vQ'a!hQ+e%wQ-h'cS.e(q+hQ2x-gW3b.h.i0w0yQ6w2yW7U3_3a3e5^U9a7V7X7ZU:q9c9d9fS;b:p:sQ;p;cR;x;qU!wQ'`-eT5y1o5{!Q_OXZ`st!V!Z#d#h%e%m&i&k&r&t&u&w(j,s,x.[2[2_]!pQ!r'`-e1o5{T#q]<V%^{OPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S(}#y#zS.b(m(n!s=l$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU$fd)_,mS(p#p'iU*v%R(w4OU0m+O.n7gQ5^0xQ7V3`Q9d7YR:s9em!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}Q't!uS(f#g2US-s'k'wQ/s*]Q0R*jQ3U-vQ4f/tQ4r0TQ4s0UQ4x0^Q7r4`S7}4t4vS8R4y4{Q9r7sQ9v7yQ9{8OQ:Q8TS:{9w9xS;g:|;PS;s;h;iS;{;t;uS<P;|;}R<S<QQ#wbQ's!uS(e#g2US(g#m+WQ+Y%fQ+j%xQ+p&OU-r'k't'wQ.W(fU/r*]*`/wQ0S*jQ0V*lQ1O+kQ1u,aS3R-s-vQ3Z.`S4e/s/tQ4n0PS4q0R0^Q4u0WQ6W1vQ7P3US7q4`4bQ7u4fU7|4r4x4{Q8P4wQ8v6XS9q7r7sQ9u7yQ9}8RQ:O8SQ:c8wQ:y9rS:z9v9xQ;S:QQ;^:dS;f:{;PS;r;g;hS;z;s;uS<O;{;}Q<R<PQ<T<SQ=o=jQ={=tR=|=uV!wQ'`-e%^aOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S#wz!j!r=i$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=o>R%^bOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Q%fj!^%xy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{S&Oz!jQ+k%yQ,a&dW1v,b,c,d,eU6X1w1x1yS8w6Y6ZQ:d8x!r=j$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ=t>QR=u>R%QeOPXYstuvw!Z!`!g!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Y#bWZ#W#Z(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ,n&o!p=k$Z$n)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=n'XU']!e%i*ZR2s-`%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ,m&oQ0x+gQ3`.gQ7Y3dR9e7[!b$Tc#Y%q(S(Y(t(y)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!P<d)^)q-Z.|2k2n3p3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!f$Vc#Y%q(S(Y(t(y)W)X)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!T<f)^)q-Z.|2k2n3p3v3w3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!^$Zc#Y%q(S(Y(t(y)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<WQ4_/kz>S)^)q-Z.|2k2n3p4P4X6u7b7k7l8k9X9g9m9n;W;`=vQ>X>ZR>Y>['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS$oh$pR4U/U'XgOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$kf$qQ$ifS)j$l)nR)v$qT$jf$qT)l$l)n'XhOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$oh$pQ$rhR)u$p%^jOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_!s>Q$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S#glOPXZst!Z!`!o#S#d#o#{$n%m&k&n&o&r&t&u&w&{'T'b)O)s*i+]+g,p,s,x-i.g/V/n0]0l1r2S2T2V2X2[2_2a3d4T4z6T6e6f6i7[8t9T!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^Q+T%aQ/c*Oo4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!U$yi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>YQ*c$zU*l$|*Z*oQ+U%bQ0W*m#f=q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n=r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hQ=w>TQ=x>UQ=y>VR=z>W!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hnoOXst!Z#d%m&r&t&u&w,s,x2[2_S*f${*YQ-R'OQ-S'QR4i/y%[%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q,U&]Q1h,WQ5s1gR8h5tV*n$|*Z*oU*n$|*Z*oT5z1o5{S0P*i/nQ4w0]T8S4z:]Q+j%xQ0V*lQ1O+kQ1u,aQ6W1vQ8v6XQ:c8wR;^:d!U%Oi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Yx*R$v)e*S*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>OS0`*t0a#f<o#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<p<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!d=S(u)c*[*e.j.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[`=T3}7c7f7j9h:t:w;yS=_.l3iT=`7e9k!U%Qi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y|*T$v)e*U*t+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>OS0b*u0c#f<q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!h=U(u)c*[*e.k.l.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[d=V3}7d7e7j9h9i:t:u:w;yS=a.m3jT=b7f9lrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q&f!UR,p&ornOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R&f!UQ,Y&^R1d,RsnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q1p,_S6R1s1tU8p6P6Q6US:_8r8sS;Y:^:aQ;m;ZR;w;nQ&m!VR,i&iR6_1|R:f8yW&Q|&V&W,OR1Z+vQ&r!WR,s&sR,y&xT2],x2_R,}&yQ,|&yR2f,}Q'y!{R-y'ySsOtQ#dXT%ps#dQ#OTR'{#OQ#RUR'}#RQ){$uR/`){Q#UVR(Q#UQ#XWU(W#X(X.QQ(X#YR.Q(YQ-^'YR2r-^Q.u(yS3m.u3nR3n.vQ-e'`R2v-eY!rQ'`-e1o5{R'j!rQ/Q)eR4S/QU#_W%h*YU(_#_(`.RQ(`#`R.R(ZQ-a']R2t-at`OXst!V!Z#d%m&i&k&r&t&u&w,s,x2[2_S#hZ%eU#r`#h.[R.[(jQ(k#jQ.X(gW.a(k.X3X7RQ3X.YR7R3YQ)n$lR/W)nQ$phR)t$pQ$`cU)a$`-|<jQ-|<WR<j)qQ/q*]W4c/q4d7t9sU4d/r/s/tS7t4e4fR9s7u$e*Q$v(u)c)e*[*e*t*u+Q+R+V.l.m.o.p.q/_/g/i/k/v/|0d0e0v1e3f3g3h3}4R4[4g4h4l4|5O5R5S5W5r7]7^7_7`7e7f7h7i7j7p7w7z8U8X8Z9h9i9j9t9|:R:S:t:u:v:w:x:};R;e;j;v;y=p=}>O>Z>[Q/z*eU4k/z4m7xQ4m/|R7x4lS*o$|*ZR0Y*ox*S$v)e*t*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>O!d.j(u)c*[*e.l.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/h*S.j7ca7c3}7e7f7j9h:t:w;yQ0a*tQ3i.lU4}0a3i9kR9k7e|*U$v)e*t*u+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>O!h.k(u)c*[*e.l.m.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/j*U.k7de7d3}7e7f7j9h9i:t:u:w;yQ0c*uQ3j.mU5P0c3j9lR9l7fQ*z%UR0g*zQ5]0vR8Y5]Q+_%kR0u+_Q5v1jS8j5v:[R:[8kQ,[&_R1m,[Q5{1oR8m5{Q1{,fS6]1{8zR8z6_Q1U+rW5h1U5j8a:VQ5j1XQ8a5iR:V8bQ+w&QR1[+wQ2_,xR6m2_YrOXst#dQ&v!ZQ+a%mQ,r&rQ,t&tQ,u&uQ,w&wQ2Y,sS2],x2_R6l2[Q%opQ&z!_Q&}!aQ'P!bQ'R!cQ'q!uQ+`%lQ+l%zQ,Q&XQ,h&mQ-P&|W-p'k's't'wQ-w'oQ0X*nQ1P+mQ1c,PS2O,i,lQ2g-OQ2h-RQ2i-SQ2}-oW3P-r-s-v-xQ5a1QQ5m1_Q5q1eQ6V1uQ6a2QQ6k2ZU6z3O3R3UQ6}3SQ8]5bQ8e5oQ8g5rQ8l5zQ8u6WQ8{6`S9[6{7PQ9^7OQ:W8cQ:b8vQ:g8|Q:n9]Q;U:XQ;]:cQ;a:oQ;l;VR;o;^Q%zyQ'd!iQ'o!uU+m%{%|%}Q-W'VU-k'e'f'gS-o'k'uQ0Q*jS1Q+n+oQ2o-YS2{-l-mQ3S-tS4p0R0UQ5b1RQ6v2uQ6y2|Q7O3TU7{4r4s4vQ9z7}R;O9{S$wi>PR*{%VU%Ui%V>PR0f*yQ$viS(u#v+iS)c$b$cQ)e$dQ*[$xS*e${*YQ*t%OQ*u%QQ+Q%^Q+R%_Q+V%cQ.l<oQ.m<qQ.o<uQ.p<wQ.q<yQ/_)yQ/g*RQ/i*TQ/k*VQ/v*aS/|*g/mQ0d*wQ0e*xl0v+f,V.f1i1q3c6S7W8q9b:`:r;[;dQ1e,SQ3f=SQ3g=UQ3h=XS3}<l<mQ4R/PS4[/d4^Q4g/xQ4h/yQ4l/{Q4|0`Q5O0bQ5R0iQ5S0jQ5W0oQ5r1fQ7]=]Q7^=_Q7_=aQ7`=cQ7e<pQ7f<rQ7h<vQ7i<xQ7j<zQ7p4_Q7w4jQ7z4oQ8U5QQ8X5[Q8Z5_Q9h=YQ9i=TQ9j=VQ9t7vQ9|8QQ:R8VQ:S8[Q:t=^Q:u=`Q:v=bQ:w=dQ:x9pQ:}9yQ;R:PQ;e=gQ;j;QQ;v;kQ;y=hQ=p>PQ=}>XQ>O>YQ>Z>]R>[>^Q+O%]Q.n<sR7g<tnpOXst!Z#d%m&r&t&u&w,s,x2[2_Q!fPS#fZ#oQ&|!`W'h!o*i0]4zQ(P#SQ)Q#{Q)r$nS,l&k&nQ,q&oQ-O&{S-T'T/nQ-g'bQ.x)OQ/[)sQ0s+]Q0y+gQ2W,pQ2y-iQ3a.gQ4W/VQ5U0lQ6Q1rQ6c2SQ6d2TQ6h2VQ6j2XQ6o2aQ7Z3dQ7m4TQ8s6TQ9P6eQ9Q6fQ9S6iQ9f7[Q:a8tR:k9T#[cOPXZst!Z!`!o#d#o#{%m&k&n&o&r&t&u&w&{'T'b)O*i+]+g,p,s,x-i.g/n0]0l1r2S2T2V2X2[2_2a3d4z6T6e6f6i7[8t9TQ#YWQ#eYQ%quQ%svS%uw!gS(S#W(VQ(Y#ZQ(t#uQ(y#xQ)R$OQ)S$PQ)T$QQ)U$RQ)V$SQ)W$TQ)X$UQ)Y$VQ)Z$WQ)[$XQ)^$ZQ)`$_Q)b$aQ)g$eW)q$n)s/V4TQ+d%tQ+x&RS-Z'X2pQ-x'rS-}(T.PQ.S(]Q.U(dQ.s(xQ.v(zQ.z<UQ.|<XQ.}<YQ/O<]Q/b)}Q0p+XQ2k-UQ2n-XQ3O-qQ3V.VQ3k.tQ3p<^Q3q<_Q3r<`Q3s<aQ3t<bQ3u<cQ3v<dQ3w<eQ3x<fQ3y<gQ3z<hQ3{.{Q3|<kQ4P<nQ4Q<{Q4X<iQ5X0rQ5c1SQ6u=OQ6{3QQ7Q3WQ7a3lQ7b=PQ7k=RQ7l=ZQ8k5wQ9X6sQ9]6|Q9g=[Q9m=eQ9n=fQ:o9_Q;W:ZQ;`:mQ<W#SR=v>SR#[WR'Z!el!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}S'V!e-]U*j$|*Z*oS-Y'W'_S0U*k*qQ0^*rQ2u-cQ4v0[R4{0_R({#xQ!fQT-d'`-e]!qQ!r'`-e1o5{Q#p]R'i<VR)f$dY!uQ'`-e1o5{Q'k!rS'u!v!yS'w!z5}S-t'l'mQ-v'nR3T-uT#kZ%eS#jZ%eS%km,oU(g#h#i#lS.Y(h(iQ.^(jQ0t+^Q3Y.ZU3Z.[.]._S7S3[3]R9`7Td#^W#W#Z%h(T(^*Y+Z.T/mr#gZm#h#i#l%e(h(i(j+^.Z.[.]._3[3]7TS*]$x*bQ/t*^Q2U,oQ2l-VQ4`/pQ6q2dQ7s4aQ9W6rT=m'X+[V#aW%h*YU#`W%h*YS(U#W(^U(Z#Z+Z/mS-['X+[T.O(T.TV'^!e%i*ZQ$lfR)x$qT)m$l)nR4V/UT*_$x*bT*h${*YQ0w+fQ1g,VQ3_.fQ5t1iQ6P1qQ7X3cQ8r6SQ9c7WQ:^8qQ:p9bQ;Z:`Q;c:rQ;n;[R;q;dnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&l!VR,h&itmOXst!U!V!Z#d%m&i&r&t&u&w,s,x2[2_R,o&oT%lm,oR1k,XR,g&gQ&U|S+}&V&WR1^,OR+s&PT&p!W&sT&q!W&sT2^,x2_",
        nodeNames: "\u26a0 ArithOp ArithOp ?. JSXStartTag LineComment BlockComment Script Hashbang ExportDeclaration export Star as VariableName String Escape from ; default FunctionDeclaration async function VariableDefinition > < TypeParamList in out const TypeDefinition extends ThisType this LiteralType ArithOp Number BooleanLiteral TemplateType InterpolationEnd Interpolation InterpolationStart NullType null VoidType void TypeofType typeof MemberExpression . PropertyName [ TemplateString Escape Interpolation super RegExp ] ArrayExpression Spread , } { ObjectExpression Property async get set PropertyDefinition Block : NewTarget new NewExpression ) ( ArgList UnaryExpression delete LogicOp BitOp YieldExpression yield AwaitExpression await ParenthesizedExpression ClassExpression class ClassBody MethodDeclaration Decorator @ MemberExpression PrivatePropertyName CallExpression TypeArgList CompareOp < declare Privacy static abstract override PrivatePropertyDefinition PropertyDeclaration readonly accessor Optional TypeAnnotation Equals StaticBlock FunctionExpression ArrowFunction ParamList ParamList ArrayPattern ObjectPattern PatternProperty Privacy readonly Arrow MemberExpression BinaryExpression ArithOp ArithOp ArithOp ArithOp BitOp CompareOp instanceof satisfies CompareOp BitOp BitOp BitOp LogicOp LogicOp ConditionalExpression LogicOp LogicOp AssignmentExpression UpdateOp PostfixExpression CallExpression InstantiationExpression TaggedTemplateExpression DynamicImport import ImportMeta JSXElement JSXSelfCloseEndTag JSXSelfClosingTag JSXIdentifier JSXBuiltin JSXIdentifier JSXNamespacedName JSXMemberExpression JSXSpreadAttribute JSXAttribute JSXAttributeValue JSXEscape JSXEndTag JSXOpenTag JSXFragmentTag JSXText JSXEscape JSXStartCloseTag JSXCloseTag PrefixCast < ArrowFunction TypeParamList SequenceExpression InstantiationExpression KeyofType keyof UniqueType unique ImportType InferredType infer TypeName ParenthesizedType FunctionSignature ParamList NewSignature IndexedType TupleType Label ArrayType ReadonlyType ObjectType MethodType PropertyType IndexSignature PropertyDefinition CallSignature TypePredicate asserts is NewSignature new UnionType LogicOp IntersectionType LogicOp ConditionalType ParameterizedType ClassDeclaration abstract implements type VariableDeclaration let var using TypeAliasDeclaration InterfaceDeclaration interface EnumDeclaration enum EnumBody NamespaceDeclaration namespace module AmbientDeclaration declare GlobalDeclaration global ClassDeclaration ClassBody AmbientFunctionDeclaration ExportGroup VariableName VariableName ImportDeclaration defer ImportGroup ForStatement for ForSpec ForInSpec ForOfSpec of WhileStatement while WithStatement with DoStatement do IfStatement if else SwitchStatement switch SwitchBody CaseLabel case DefaultLabel TryStatement try CatchClause catch FinallyClause finally ReturnStatement return ThrowStatement throw BreakStatement break ContinueStatement continue DebuggerStatement debugger LabeledStatement ExpressionStatement SingleExpression SingleClassItem",
        maxTerm: 380,
        context: cs,
        nodeProps: [
          ["isolate", -8, 5, 6, 14, 37, 39, 51, 53, 55, ""],
          ["group", -26, 9, 17, 19, 68, 207, 211, 215, 216, 218, 221, 224, 234, 237, 243, 245, 247, 249, 252, 258, 264, 266, 268, 270, 272, 274, 275, "Statement", -34, 13, 14, 32, 35, 36, 42, 51, 54, 55, 57, 62, 70, 72, 76, 80, 82, 84, 85, 110, 111, 120, 121, 136, 139, 141, 142, 143, 144, 145, 147, 148, 167, 169, 171, "Expression", -23, 31, 33, 37, 41, 43, 45, 173, 175, 177, 178, 180, 181, 182, 184, 185, 186, 188, 189, 190, 201, 203, 205, 206, "Type", -3, 88, 103, 109, "ClassItem"],
          ["openedBy", 23, "<", 38, "InterpolationStart", 56, "[", 60, "{", 73, "(", 160, "JSXStartCloseTag"],
          ["closedBy", -2, 24, 168, ">", 40, "InterpolationEnd", 50, "]", 61, "}", 74, ")", 165, "JSXEndTag"]
        ],
        propSources: [Ws],
        skippedNodes: [0, 5, 6, 278],
        repeatNodeCount: 37,
        tokenData: "$Fq07[R!bOX%ZXY+gYZ-yZ[+g[]%Z]^.c^p%Zpq+gqr/mrs3cst:_tuEruvJSvwLkwx! Yxy!'iyz!(sz{!)}{|!,q|}!.O}!O!,q!O!P!/Y!P!Q!9j!Q!R#:O!R![#<_![!]#I_!]!^#Jk!^!_#Ku!_!`$![!`!a$$v!a!b$*T!b!c$,r!c!}Er!}#O$-|#O#P$/W#P#Q$4o#Q#R$5y#R#SEr#S#T$7W#T#o$8b#o#p$<r#p#q$=h#q#r$>x#r#s$@U#s$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$I|Er$I|$I}$Dk$I}$JO$Dk$JO$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr(n%d_$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z&j&hT$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c&j&zP;=`<%l&c'|'U]$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!b(SU(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!b(iP;=`<%l'}'|(oP;=`<%l&}'[(y]$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(rp)wU(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)rp*^P;=`<%l)r'[*dP;=`<%l(r#S*nX(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g#S+^P;=`<%l*g(n+dP;=`<%l%Z07[+rq$i&j(Wp(Z!b'|0/lOX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p$f%Z$f$g+g$g#BY%Z#BY#BZ+g#BZ$IS%Z$IS$I_+g$I_$JT%Z$JT$JU+g$JU$KV%Z$KV$KW+g$KW&FU%Z&FU&FV+g&FV;'S%Z;'S;=`+a<%l?HT%Z?HT?HU+g?HUO%Z07[.ST(X#S$i&j'}0/lO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c07[.n_$i&j(Wp(Z!b'}0/lOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)3p/x`$i&j!p),Q(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW1V`#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`2X!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW2d_#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At3l_(V':f$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k(^4r_$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k&z5vX$i&jOr5qrs6cs!^5q!^!_6y!_#o5q#o#p6y#p;'S5q;'S;=`7h<%lO5q&z6jT$d`$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c`6|TOr6yrs7]s;'S6y;'S;=`7b<%lO6y`7bO$d``7eP;=`<%l6y&z7kP;=`<%l5q(^7w]$d`$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!r8uZ(Z!bOY8pYZ6yZr8prs9hsw8pwx6yx#O8p#O#P6y#P;'S8p;'S;=`:R<%lO8p!r9oU$d`(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!r:UP;=`<%l8p(^:[P;=`<%l4k%9[:hh$i&j(Wp(Z!bOY%ZYZ&cZq%Zqr<Srs&}st%ZtuCruw%Zwx(rx!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr(r<__WS$i&j(Wp(Z!bOY<SYZ&cZr<Srs=^sw<Swx@nx!^<S!^!_Bm!_#O<S#O#P>`#P#o<S#o#pBm#p;'S<S;'S;=`Cl<%lO<S(Q=g]WS$i&j(Z!bOY=^YZ&cZw=^wx>`x!^=^!^!_?q!_#O=^#O#P>`#P#o=^#o#p?q#p;'S=^;'S;=`@h<%lO=^&n>gXWS$i&jOY>`YZ&cZ!^>`!^!_?S!_#o>`#o#p?S#p;'S>`;'S;=`?k<%lO>`S?XSWSOY?SZ;'S?S;'S;=`?e<%lO?SS?hP;=`<%l?S&n?nP;=`<%l>`!f?xWWS(Z!bOY?qZw?qwx?Sx#O?q#O#P?S#P;'S?q;'S;=`@b<%lO?q!f@eP;=`<%l?q(Q@kP;=`<%l=^'`@w]WS$i&j(WpOY@nYZ&cZr@nrs>`s!^@n!^!_Ap!_#O@n#O#P>`#P#o@n#o#pAp#p;'S@n;'S;=`Bg<%lO@ntAwWWS(WpOYApZrAprs?Ss#OAp#O#P?S#P;'SAp;'S;=`Ba<%lOAptBdP;=`<%lAp'`BjP;=`<%l@n#WBvYWS(Wp(Z!bOYBmZrBmrs?qswBmwxApx#OBm#O#P?S#P;'SBm;'S;=`Cf<%lOBm#WCiP;=`<%lBm(rCoP;=`<%l<S%9[C}i$i&j(o%1l(Wp(Z!bOY%ZYZ&cZr%Zrs&}st%ZtuCruw%Zwx(rx!Q%Z!Q![Cr![!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr%9[EoP;=`<%lCr07[FRk$i&j(Wp(Z!b$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr+dHRk$i&j(Wp(Z!b$]#tOY%ZYZ&cZr%Zrs&}st%ZtuGvuw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Gv![!^%Z!^!_*g!_!c%Z!c!}Gv!}#O%Z#O#P&c#P#R%Z#R#SGv#S#T%Z#T#oGv#o#p*g#p$g%Z$g;'SGv;'S;=`Iv<%lOGv+dIyP;=`<%lGv07[JPP;=`<%lEr(KWJ_`$i&j(Wp(Z!b#p(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWKl_$i&j$Q(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,#xLva(z+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sv%ZvwM{wx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWNW`$i&j#z(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At! c_(Y';W$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b'l!!i_$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b&z!#mX$i&jOw!#hwx6cx!^!#h!^!_!$Y!_#o!#h#o#p!$Y#p;'S!#h;'S;=`!$r<%lO!#h`!$]TOw!$Ywx7]x;'S!$Y;'S;=`!$l<%lO!$Y`!$oP;=`<%l!$Y&z!$uP;=`<%l!#h'l!%R]$d`$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r!Q!&PZ(WpOY!%zYZ!$YZr!%zrs!$Ysw!%zwx!&rx#O!%z#O#P!$Y#P;'S!%z;'S;=`!']<%lO!%z!Q!&yU$d`(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)r!Q!'`P;=`<%l!%z'l!'fP;=`<%l!!b/5|!'t_!l/.^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#&U!)O_!k!Lf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z-!n!*[b$i&j(Wp(Z!b(U%&f#q(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rxz%Zz{!+d{!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW!+o`$i&j(Wp(Z!b#n(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;x!,|`$i&j(Wp(Z!br+4YOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,$U!.Z_!]+Jf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!/ec$i&j(Wp(Z!b!Q.2^OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!0p!P!Q%Z!Q![!3Y![!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!0ya$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!2O!P!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!2Z_![!L^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!3eg$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!3Y![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S!3Y#S#X%Z#X#Y!4|#Y#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!5Vg$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx{%Z{|!6n|}%Z}!O!6n!O!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!6wc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!8_c$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!9uf$i&j(Wp(Z!b#o(ChOY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcxz!;Zz{#-}{!P!;Z!P!Q#/d!Q!^!;Z!^!_#(i!_!`#7S!`!a#8i!a!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z?O!;fb$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z>^!<w`$i&j(Z!b!X7`OY!<nYZ&cZw!<nwx!=yx!P!<n!P!Q!Eq!Q!^!<n!^!_!Gr!_!}!<n!}#O!KS#O#P!Dy#P#o!<n#o#p!Gr#p;'S!<n;'S;=`!L]<%lO!<n<z!>Q^$i&j!X7`OY!=yYZ&cZ!P!=y!P!Q!>|!Q!^!=y!^!_!@c!_!}!=y!}#O!CW#O#P!Dy#P#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!?Td$i&j!X7`O!^&c!_#W&c#W#X!>|#X#Z&c#Z#[!>|#[#]&c#]#^!>|#^#a&c#a#b!>|#b#g&c#g#h!>|#h#i&c#i#j!>|#j#k!>|#k#m&c#m#n!>|#n#o&c#p;'S&c;'S;=`&w<%lO&c7`!@hX!X7`OY!@cZ!P!@c!P!Q!AT!Q!}!@c!}#O!Ar#O#P!Bq#P;'S!@c;'S;=`!CQ<%lO!@c7`!AYW!X7`#W#X!AT#Z#[!AT#]#^!AT#a#b!AT#g#h!AT#i#j!AT#j#k!AT#m#n!AT7`!AuVOY!ArZ#O!Ar#O#P!B[#P#Q!@c#Q;'S!Ar;'S;=`!Bk<%lO!Ar7`!B_SOY!ArZ;'S!Ar;'S;=`!Bk<%lO!Ar7`!BnP;=`<%l!Ar7`!BtSOY!@cZ;'S!@c;'S;=`!CQ<%lO!@c7`!CTP;=`<%l!@c<z!C][$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#O!CW#O#P!DR#P#Q!=y#Q#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DWX$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DvP;=`<%l!CW<z!EOX$i&jOY!=yYZ&cZ!^!=y!^!_!@c!_#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!EnP;=`<%l!=y>^!Ezl$i&j(Z!b!X7`OY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#W&}#W#X!Eq#X#Z&}#Z#[!Eq#[#]&}#]#^!Eq#^#a&}#a#b!Eq#b#g&}#g#h!Eq#h#i&}#i#j!Eq#j#k!Eq#k#m&}#m#n!Eq#n#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}8r!GyZ(Z!b!X7`OY!GrZw!Grwx!@cx!P!Gr!P!Q!Hl!Q!}!Gr!}#O!JU#O#P!Bq#P;'S!Gr;'S;=`!J|<%lO!Gr8r!Hse(Z!b!X7`OY'}Zw'}x#O'}#P#W'}#W#X!Hl#X#Z'}#Z#[!Hl#[#]'}#]#^!Hl#^#a'}#a#b!Hl#b#g'}#g#h!Hl#h#i'}#i#j!Hl#j#k!Hl#k#m'}#m#n!Hl#n;'S'};'S;=`(f<%lO'}8r!JZX(Z!bOY!JUZw!JUwx!Arx#O!JU#O#P!B[#P#Q!Gr#Q;'S!JU;'S;=`!Jv<%lO!JU8r!JyP;=`<%l!JU8r!KPP;=`<%l!Gr>^!KZ^$i&j(Z!bOY!KSYZ&cZw!KSwx!CWx!^!KS!^!_!JU!_#O!KS#O#P!DR#P#Q!<n#Q#o!KS#o#p!JU#p;'S!KS;'S;=`!LV<%lO!KS>^!LYP;=`<%l!KS>^!L`P;=`<%l!<n=l!Ll`$i&j(Wp!X7`OY!LcYZ&cZr!Lcrs!=ys!P!Lc!P!Q!Mn!Q!^!Lc!^!_# o!_!}!Lc!}#O#%P#O#P!Dy#P#o!Lc#o#p# o#p;'S!Lc;'S;=`#&Y<%lO!Lc=l!Mwl$i&j(Wp!X7`OY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#W(r#W#X!Mn#X#Z(r#Z#[!Mn#[#](r#]#^!Mn#^#a(r#a#b!Mn#b#g(r#g#h!Mn#h#i(r#i#j!Mn#j#k!Mn#k#m(r#m#n!Mn#n#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r8Q# vZ(Wp!X7`OY# oZr# ors!@cs!P# o!P!Q#!i!Q!}# o!}#O#$R#O#P!Bq#P;'S# o;'S;=`#$y<%lO# o8Q#!pe(Wp!X7`OY)rZr)rs#O)r#P#W)r#W#X#!i#X#Z)r#Z#[#!i#[#])r#]#^#!i#^#a)r#a#b#!i#b#g)r#g#h#!i#h#i)r#i#j#!i#j#k#!i#k#m)r#m#n#!i#n;'S)r;'S;=`*Z<%lO)r8Q#$WX(WpOY#$RZr#$Rrs!Ars#O#$R#O#P!B[#P#Q# o#Q;'S#$R;'S;=`#$s<%lO#$R8Q#$vP;=`<%l#$R8Q#$|P;=`<%l# o=l#%W^$i&j(WpOY#%PYZ&cZr#%Prs!CWs!^#%P!^!_#$R!_#O#%P#O#P!DR#P#Q!Lc#Q#o#%P#o#p#$R#p;'S#%P;'S;=`#&S<%lO#%P=l#&VP;=`<%l#%P=l#&]P;=`<%l!Lc?O#&kn$i&j(Wp(Z!b!X7`OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#W%Z#W#X#&`#X#Z%Z#Z#[#&`#[#]%Z#]#^#&`#^#a%Z#a#b#&`#b#g%Z#g#h#&`#h#i%Z#i#j#&`#j#k#&`#k#m%Z#m#n#&`#n#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z9d#(r](Wp(Z!b!X7`OY#(iZr#(irs!Grsw#(iwx# ox!P#(i!P!Q#)k!Q!}#(i!}#O#+`#O#P!Bq#P;'S#(i;'S;=`#,`<%lO#(i9d#)th(Wp(Z!b!X7`OY*gZr*grs'}sw*gwx)rx#O*g#P#W*g#W#X#)k#X#Z*g#Z#[#)k#[#]*g#]#^#)k#^#a*g#a#b#)k#b#g*g#g#h#)k#h#i*g#i#j#)k#j#k#)k#k#m*g#m#n#)k#n;'S*g;'S;=`+Z<%lO*g9d#+gZ(Wp(Z!bOY#+`Zr#+`rs!JUsw#+`wx#$Rx#O#+`#O#P!B[#P#Q#(i#Q;'S#+`;'S;=`#,Y<%lO#+`9d#,]P;=`<%l#+`9d#,cP;=`<%l#(i?O#,o`$i&j(Wp(Z!bOY#,fYZ&cZr#,frs!KSsw#,fwx#%Px!^#,f!^!_#+`!_#O#,f#O#P!DR#P#Q!;Z#Q#o#,f#o#p#+`#p;'S#,f;'S;=`#-q<%lO#,f?O#-tP;=`<%l#,f?O#-zP;=`<%l!;Z07[#.[b$i&j(Wp(Z!b(O0/l!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z07[#/o_$i&j(Wp(Z!bT0/lOY#/dYZ&cZr#/drs#0nsw#/dwx#4Ox!^#/d!^!_#5}!_#O#/d#O#P#1p#P#o#/d#o#p#5}#p;'S#/d;'S;=`#6|<%lO#/d06j#0w]$i&j(Z!bT0/lOY#0nYZ&cZw#0nwx#1px!^#0n!^!_#3R!_#O#0n#O#P#1p#P#o#0n#o#p#3R#p;'S#0n;'S;=`#3x<%lO#0n05W#1wX$i&jT0/lOY#1pYZ&cZ!^#1p!^!_#2d!_#o#1p#o#p#2d#p;'S#1p;'S;=`#2{<%lO#1p0/l#2iST0/lOY#2dZ;'S#2d;'S;=`#2u<%lO#2d0/l#2xP;=`<%l#2d05W#3OP;=`<%l#1p01O#3YW(Z!bT0/lOY#3RZw#3Rwx#2dx#O#3R#O#P#2d#P;'S#3R;'S;=`#3r<%lO#3R01O#3uP;=`<%l#3R06j#3{P;=`<%l#0n05x#4X]$i&j(WpT0/lOY#4OYZ&cZr#4Ors#1ps!^#4O!^!_#5Q!_#O#4O#O#P#1p#P#o#4O#o#p#5Q#p;'S#4O;'S;=`#5w<%lO#4O00^#5XW(WpT0/lOY#5QZr#5Qrs#2ds#O#5Q#O#P#2d#P;'S#5Q;'S;=`#5q<%lO#5Q00^#5tP;=`<%l#5Q05x#5zP;=`<%l#4O01p#6WY(Wp(Z!bT0/lOY#5}Zr#5}rs#3Rsw#5}wx#5Qx#O#5}#O#P#2d#P;'S#5};'S;=`#6v<%lO#5}01p#6yP;=`<%l#5}07[#7PP;=`<%l#/d)3h#7ab$i&j$Q(Ch(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;ZAt#8vb$Z#t$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z'Ad#:Zp$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#U%Z#U#V#?i#V#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#d#Bq#d#l%Z#l#m#Es#m#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#<jk$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#>j_$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#?rd$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#A]f$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Bzc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Dbe$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#E|g$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Gpi$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x#Il_!g$b$i&j$O)Lv(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)[#Jv_al$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f#LS^h#)`#R-<U(Wp(Z!b$n7`OY*gZr*grs'}sw*gwx)rx!P*g!P!Q#MO!Q!^*g!^!_#Mt!_!`$ f!`#O*g#P;'S*g;'S;=`+Z<%lO*g(n#MXX$k&j(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El#M}Z#r(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx!_*g!_!`#Np!`#O*g#P;'S*g;'S;=`+Z<%lO*g(El#NyX$Q(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El$ oX#s(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g*)x$!ga#`*!Y$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`!a$#l!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(K[$#w_#k(Cl$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x$%Vag!*r#s(Ch$f#|$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`$&[!`!a$'f!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$&g_#s(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$'qa#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`!a$(v!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$)R`#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(Kd$*`a(r(Ct$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!a%Z!a!b$+e!b#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$+p`$i&j#{(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z%#`$,}_!|$Ip$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f$.X_!S0,v$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(n$/]Z$i&jO!^$0O!^!_$0f!_#i$0O#i#j$0k#j#l$0O#l#m$2^#m#o$0O#o#p$0f#p;'S$0O;'S;=`$4i<%lO$0O(n$0VT_#S$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c#S$0kO_#S(n$0p[$i&jO!Q&c!Q![$1f![!^&c!_!c&c!c!i$1f!i#T&c#T#Z$1f#Z#o&c#o#p$3|#p;'S&c;'S;=`&w<%lO&c(n$1kZ$i&jO!Q&c!Q![$2^![!^&c!_!c&c!c!i$2^!i#T&c#T#Z$2^#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$2cZ$i&jO!Q&c!Q![$3U![!^&c!_!c&c!c!i$3U!i#T&c#T#Z$3U#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$3ZZ$i&jO!Q&c!Q![$0O![!^&c!_!c&c!c!i$0O!i#T&c#T#Z$0O#Z#o&c#p;'S&c;'S;=`&w<%lO&c#S$4PR!Q![$4Y!c!i$4Y#T#Z$4Y#S$4]S!Q![$4Y!c!i$4Y#T#Z$4Y#q#r$0f(n$4lP;=`<%l$0O#1[$4z_!Y#)l$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$6U`#x(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;p$7c_$i&j(Wp(Z!b(a+4QOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$8qk$i&j(Wp(Z!b(T,2j$_#t(e$I[OY%ZYZ&cZr%Zrs&}st%Ztu$8buw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$8b![!^%Z!^!_*g!_!c%Z!c!}$8b!}#O%Z#O#P&c#P#R%Z#R#S$8b#S#T%Z#T#o$8b#o#p*g#p$g%Z$g;'S$8b;'S;=`$<l<%lO$8b+d$:qk$i&j(Wp(Z!b$_#tOY%ZYZ&cZr%Zrs&}st%Ztu$:fuw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$:f![!^%Z!^!_*g!_!c%Z!c!}$:f!}#O%Z#O#P&c#P#R%Z#R#S$:f#S#T%Z#T#o$:f#o#p*g#p$g%Z$g;'S$:f;'S;=`$<f<%lO$:f+d$<iP;=`<%l$:f07[$<oP;=`<%l$8b#Jf$<{X!_#Hb(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g,#x$=sa(y+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p#q$+e#q;'S%Z;'S;=`+a<%lO%Z)>v$?V_!^(CdvBr$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z?O$@a_!q7`$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$Aq|$i&j(Wp(Z!b'|0/l$]#t(T,2j(e$I[OX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr07[$D|k$i&j(Wp(Z!b'}0/l$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr",
        tokenizers: [Rs, Ls, gs, ys, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, Ks, new qs("$S~RRtu[#O#Pg#S#T#|~_P#o#pb~gOx~~jVO#i!P#i#j!U#j#l!P#l#m!q#m;'S!P;'S;=`#v<%lO!P~!UO!U~~!XS!Q![!e!c!i!e#T#Z!e#o#p#Z~!hR!Q![!q!c!i!q#T#Z!q~!tR!Q![!}!c!i!}#T#Z!}~#QR!Q![!P!c!i!P#T#Z!P~#^R!Q![#g!c!i#g#T#Z#g~#jS!Q![#g!c!i#g#T#Z#g#q#r!P~#yP;=`<%l!P~$RO(c~~", 141, 340), new qs("j~RQYZXz{^~^O(Q~~aP!P!Qd~iO(R~~", 25, 323)],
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
          get: ss => is[ss] || -1
        }, {
          term: 343,
          get: ss => rs[ss] || -1
        }, {
          term: 95,
          get: ss => Zs[ss] || -1
        }],
        tokenPrec: 15201
      });
    var Is = ts(56053),
      Ys = ts(56034),
      ds = ts(56038),
      es = ts(56025);
    const Ns = [(0, es.v)("function ${name}(${params}) {\n\t${}\n}", {
        label: "function",
        detail: "definition",
        type: "keyword"
      }), (0, es.v)("for (let ${index} = 0; ${index} < ${bound}; ${index}++) {\n\t${}\n}", {
        label: "for",
        detail: "loop",
        type: "keyword"
      }), (0, es.v)("for (let ${name} of ${collection}) {\n\t${}\n}", {
        label: "for",
        detail: "of loop",
        type: "keyword"
      }), (0, es.v)("do {\n\t${}\n} while (${})", {
        label: "do",
        detail: "loop",
        type: "keyword"
      }), (0, es.v)("while (${}) {\n\t${}\n}", {
        label: "while",
        detail: "loop",
        type: "keyword"
      }), (0, es.v)("try {\n\t${}\n} catch (${error}) {\n\t${}\n}", {
        label: "try",
        detail: "/ catch block",
        type: "keyword"
      }), (0, es.v)("if (${}) {\n\t${}\n}", {
        label: "if",
        detail: "block",
        type: "keyword"
      }), (0, es.v)("if (${}) {\n\t${}\n} else {\n\t${}\n}", {
        label: "if",
        detail: "/ else block",
        type: "keyword"
      }), (0, es.v)("class ${name} {\n\tconstructor(${params}) {\n\t\t${}\n\t}\n}", {
        label: "class",
        detail: "definition",
        type: "keyword"
      }), (0, es.v)('import {${names}} from "${module}"\n${}', {
        label: "import",
        detail: "named",
        type: "keyword"
      }), (0, es.v)('import ${name} from "${module}"\n${}', {
        label: "import",
        detail: "default",
        type: "keyword"
      })],
      ms = Ns.concat([(0, es.v)("interface ${name} {\n\t${}\n}", {
        label: "interface",
        detail: "definition",
        type: "keyword"
      }), (0, es.v)("type ${name} = ${type}", {
        label: "type",
        detail: "definition",
        type: "keyword"
      }), (0, es.v)("enum ${name} {\n\t${}\n}", {
        label: "enum",
        detail: "definition",
        type: "keyword"
      })]),
      sC = new ks.r,
      CC = new Set(["Script", "Block", "FunctionExpression", "FunctionDeclaration", "ArrowFunction", "MethodDeclaration", "ForStatement"]);

    function tC(ss) {
      return (Cs, ts) => {
        let ks = Cs.node.getChild("VariableDefinition");
        return ks && ts(ks, ss), !0
      }
    }
    const kC = ["FunctionDeclaration"],
      oC = {
        FunctionDeclaration: tC("function"),
        ClassDeclaration: tC("class"),
        ClassExpression: () => !0,
        EnumDeclaration: tC("constant"),
        TypeAliasDeclaration: tC("type"),
        NamespaceDeclaration: tC("namespace"),
        VariableDefinition(ss, Cs) {
          ss.matchContext(kC) || Cs(ss, "variable")
        },
        TypeDefinition(ss, Cs) {
          Cs(ss, "type")
        },
        __proto__: null
      };

    function EC(ss, Cs) {
      let ts = sC.get(Cs);
      if (ts) return ts;
      let os = [],
        Es = !0;

      function Ps(Cs, ts) {
        let ks = ss.sliceString(Cs.from, Cs.to);
        os.push({
          label: ks,
          type: ts
        })
      }
      return Cs.cursor(ks.f.IncludeAnonymous).iterate((Cs => {
        if (Es) Es = !1;
        else if (Cs.name) {
          let ss = oC[Cs.name];
          if (ss && ss(Cs, Ps) || CC.has(Cs.name)) return !1
        } else if (Cs.to - Cs.from > 8192) {
          for (let ts of EC(ss, Cs.node)) os.push(ts);
          return !1
        }
      })), sC.set(Cs, os), os
    }
    const PC = /^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/,
      OC = ["TemplateString", "String", "RegExp", "LineComment", "BlockComment", "VariableDefinition", "TypeDefinition", "Label", "PropertyDefinition", "PropertyName", "PrivatePropertyDefinition", "PrivatePropertyName", "JSXText", "JSXAttributeValue", "JSXOpenTag", "JSXCloseTag", "JSXSelfClosingTag", ".", "?."];

    function zC(ss) {
      let Cs = (0, Is.eb)(ss.state).resolveInner(ss.pos, -1);
      if (OC.indexOf(Cs.name) > -1) return null;
      let ts = "VariableName" == Cs.name || Cs.to - Cs.from < 20 && PC.test(ss.state.sliceDoc(Cs.from, Cs.to));
      if (!ts && !ss.explicit) return null;
      let ks = [];
      for (let os = Cs; os; os = os.parent) CC.has(os.name) && (ks = ks.concat(EC(ss.state.doc, os)));
      return {
        options: ks,
        from: ts ? Cs.from : ss.pos,
        validFor: PC
      }
    }
    const hC = Is.j.define({
        name: "javascript",
        parser: Qs.configure({
          props: [Is.M.add({
            IfStatement: (0, Is.p)({
              except: /^\s*({|else\b)/
            }),
            TryStatement: (0, Is.p)({
              except: /^\s*({|catch\b|finally\b)/
            }),
            LabeledStatement: Is.x,
            SwitchBody: ss => {
              let Cs = ss.textAfter,
                ts = /^\s*\}/.test(Cs),
                ks = /^\s*(case|default)\b/.test(Cs);
              return ss.baseIndent + (ts ? 0 : ks ? 1 : 2) * ss.unit
            },
            Block: (0, Is.v)({
              closing: "}"
            }),
            ArrowFunction: ss => ss.baseIndent + ss.unit,
            "TemplateString BlockComment": () => null,
            "Statement Property": (0, Is.p)({
              except: /^\s*{/
            }),
            JSXElement(ss) {
              let Cs = /^\s*<\//.test(ss.textAfter);
              return ss.lineIndent(ss.node.from) + (Cs ? 0 : ss.unit)
            },
            JSXEscape(ss) {
              let Cs = /\s*\}/.test(ss.textAfter);
              return ss.lineIndent(ss.node.from) + (Cs ? 0 : ss.unit)
            },
            "JSXOpenTag JSXSelfClosingTag": ss => ss.column(ss.node.from) + ss.unit
          }), Is.D.add({
            "Block ClassBody SwitchBody EnumBody ObjectExpression ArrayExpression ObjectType": Is.z,
            BlockComment: ss => ({
              from: ss.from + 2,
              to: ss.to - 2
            }),
            JSXElement(ss) {
              let Cs = ss.firstChild;
              if (!Cs || "JSXSelfClosingTag" == Cs.name) return null;
              let ts = ss.lastChild;
              return {
                from: Cs.to,
                to: ts.type.isError ? ss.to : ts.from
              }
            },
            "JSXSelfClosingTag JSXOpenTag"(ss) {
              var Cs;
              let ts = null === (Cs = ss.firstChild) || void 0 === Cs ? void 0 : Cs.nextSibling,
                ks = ss.lastChild;
              return !ts || ts.type.isError ? null : {
                from: ts.to,
                to: ks.type.isError ? ss.to : ks.from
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
      pC = {
        test: ss => /^JSX/.test(ss.name),
        facet: (0, Is.u)({
          commentTokens: {
            block: {
              open: "{/*",
              close: "*/}"
            }
          }
        })
      },
      xC = hC.configure({
        dialect: "ts"
      }, "typescript"),
      DC = hC.configure({
        dialect: "jsx",
        props: [Is._.add((ss => ss.isTop ? [pC] : void 0))]
      }),
      qC = hC.configure({
        dialect: "jsx ts",
        props: [Is._.add((ss => ss.isTop ? [pC] : void 0))]
      }, "typescript");
    let fC = ss => ({
      label: ss,
      type: "keyword"
    });
    const HC = "break case const continue default delete export extends false finally in instanceof let new return static super switch this throw true typeof var yield".split(" ").map(fC),
      TC = HC.concat(["declare", "implements", "private", "protected", "public"].map(fC));

    function MC() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        Cs = ss.jsx ? ss.typescript ? qC : DC : ss.typescript ? xC : hC,
        ts = ss.typescript ? ms.concat(TC) : Ns.concat(HC);
      return new Is.m(Cs, [hC.data.of({
        autocomplete: (0, es.s)(OC, (0, es.n)(ts))
      }), hC.data.of({
        autocomplete: zC
      }), ss.jsx ? AC : []])
    }

    function wC(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ss.length;
      for (let ks = null === Cs || void 0 === Cs ? void 0 : Cs.firstChild; ks; ks = ks.nextSibling)
        if ("JSXIdentifier" == ks.name || "JSXBuiltin" == ks.name || "JSXNamespacedName" == ks.name || "JSXMemberExpression" == ks.name) return ss.sliceString(ks.from, Math.min(ks.to, ts));
      return ""
    }
    const XC = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      AC = ds.i.inputHandler.of(((ss, Cs, ts, ks, os) => {
        if ((XC ? ss.composing : ss.compositionStarted) || ss.state.readOnly || Cs != ts || ">" != ks && "/" != ks || !hC.isActiveAt(ss.state, Cs, -1)) return !1;
        let Es = os(),
          {
            state: Ps
          } = Es,
          Os = Ps.changeByRange((ss => {
            var Cs;
            let ts, {
                head: os
              } = ss,
              Es = (0, Is.eb)(Ps).resolveInner(os - 1, -1);
            if ("JSXStartTag" == Es.name && (Es = Es.parent), Ps.doc.sliceString(os - 1, os) != ks || "JSXAttributeValue" == Es.name && Es.to > os);
            else {
              if (">" == ks && "JSXFragmentTag" == Es.name) return {
                range: ss,
                changes: {
                  from: os,
                  insert: "</>"
                }
              };
              if ("/" == ks && "JSXStartCloseTag" == Es.name) {
                let ss = Es.parent,
                  ks = ss.parent;
                if (ks && ss.from == os - 2 && ((ts = wC(Ps.doc, ks.firstChild, os)) || "JSXFragmentTag" == (null === (Cs = ks.firstChild) || void 0 === Cs ? void 0 : Cs.name))) {
                  let ss = `${ts}>`;
                  return {
                    range: Ys.j.cursor(os + ss.length, -1),
                    changes: {
                      from: os,
                      insert: ss
                    }
                  }
                }
              } else if (">" == ks) {
                let Cs = function(ss) {
                  for (;;) {
                    if ("JSXOpenTag" == ss.name || "JSXSelfClosingTag" == ss.name || "JSXFragmentTag" == ss.name) return ss;
                    if ("JSXEscape" == ss.name || !ss.parent) return null;
                    ss = ss.parent
                  }
                }(Es);
                if (Cs && "JSXOpenTag" == Cs.name && !/^\/?>|^<\//.test(Ps.doc.sliceString(os, os + 2)) && (ts = wC(Ps.doc, Cs, os))) return {
                  range: ss,
                  changes: {
                    from: os,
                    insert: `</${ts}>`
                  }
                }
              }
            }
            return {
              range: ss
            }
          }));
        return !Os.changes.empty && (ss.dispatch([Es, Ps.update(Os, {
          userEvent: "input.complete",
          scrollIntoView: !0
        })]), !0)
      }))
  },
  56053: (ss, Cs, ts) => {
    ts.d(Cs, {
      $: () => VC,
      C: () => xC,
      D: () => es,
      G: () => Ms,
      I: () => Bs,
      K: () => cs,
      M: () => Rs,
      P: () => Ys,
      S: () => bs,
      U: () => Fs,
      X: () => QC,
      _: () => xs,
      cb: () => Ts,
      e: () => uC,
      eb: () => Hs,
      i: () => Ks,
      j: () => fs,
      m: () => Gs,
      o: () => WC,
      p: () => Qs,
      r: () => FC,
      u: () => ps,
      v: () => is,
      x: () => Zs,
      y: () => AC,
      z: () => Ns
    });
    var ks, os = ts(56062),
      Es = ts(56034),
      Ps = ts(56038),
      Os = ts(56067),
      zs = ts(56041);
    const hs = new os.i;

    function ps(ss) {
      return Es.q.define({
        combine: ss ? Cs => Cs.concat(ss) : void 0
      })
    }
    const xs = new os.i;
    class Ds {
      constructor(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this.data = ss, this.name = ks, Es.m.prototype.hasOwnProperty("tree") || Object.defineProperty(Es.m.prototype, "tree", {
          get() {
            return Hs(this)
          }
        }), this.parser = Cs, this.extension = [Vs.of(this), Es.m.languageData.of(((ss, Cs, ts) => {
          let ks = qs(ss, Cs, ts),
            os = ks.type.prop(hs);
          if (!os) return [];
          let Es = ss.facet(os),
            Ps = ks.type.prop(xs);
          if (Ps) {
            let os = ks.resolve(Cs - ks.from, ts);
            for (let Cs of Ps)
              if (Cs.test(os, ss)) {
                let ts = ss.facet(Cs.facet);
                return "replace" == Cs.type ? ts : ts.concat(Es)
              }
          }
          return Es
        }))].concat(ts)
      }
      isActiveAt(ss, Cs) {
        return qs(ss, Cs, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1).type.prop(hs) == this.data
      }
      findRegions(ss) {
        let Cs = ss.facet(Vs);
        if ((null === Cs || void 0 === Cs ? void 0 : Cs.data) == this.data) return [{
          from: 0,
          to: ss.doc.length
        }];
        if (!Cs || !Cs.allowsNesting) return [];
        let ts = [],
          ks = (ss, Cs) => {
            if (ss.prop(hs) == this.data) return void ts.push({
              from: Cs,
              to: Cs + ss.length
            });
            let Es = ss.prop(os.i.mounted);
            if (Es) {
              if (Es.tree.prop(hs) == this.data) {
                if (Es.overlay)
                  for (let ss of Es.overlay) ts.push({
                    from: ss.from + Cs,
                    to: ss.to + Cs
                  });
                else ts.push({
                  from: Cs,
                  to: Cs + ss.length
                });
                return
              }
              if (Es.overlay) {
                let ss = ts.length;
                if (ks(Es.tree, Es.overlay[0].from + Cs), ts.length > ss) return
              }
            }
            for (let ts = 0; ts < ss.children.length; ts++) {
              let Es = ss.children[ts];
              Es instanceof os.x && ks(Es, ss.positions[ts] + Cs)
            }
          };
        return ks(Hs(ss), 0), ts
      }
      get allowsNesting() {
        return !0
      }
    }

    function qs(ss, Cs, ts) {
      let ks = ss.facet(Vs),
        Es = Hs(ss).topNode;
      if (!ks || ks.allowsNesting)
        for (let Ps = Es; Ps; Ps = Ps.enter(Cs, ts, os.f.ExcludeBuffers | os.f.EnterBracketed)) Ps.type.isTop && (Es = Ps);
      return Es
    }
    Ds.setState = Es.C.define();
    class fs extends Ds {
      constructor(ss, Cs, ts) {
        super(ss, Cs, [], ts), this.parser = Cs
      }
      static define(ss) {
        let Cs = ps(ss.languageData);
        return new fs(Cs, ss.parser.configure({
          props: [hs.add((ss => ss.isTop ? Cs : void 0))]
        }), ss.name)
      }
      configure(ss, Cs) {
        return new fs(this.data, this.parser.configure(ss), Cs || this.name)
      }
      get allowsNesting() {
        return this.parser.hasWrappers()
      }
    }

    function Hs(ss) {
      let Cs = ss.field(Ds.state, !1);
      return Cs ? Cs.tree : os.x.empty
    }

    function Ts(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss.doc.length;
      var ts;
      return (null === (ts = ss.field(Ds.state, !1)) || void 0 === ts ? void 0 : ts.context.isDone(Cs)) || !1
    }

    function Ms(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss.viewport.to,
        ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        ks = function(ss, Cs) {
          let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
          var ks;
          let os = null === (ks = ss.field(Ds.state, !1)) || void 0 === ks ? void 0 : ks.context;
          if (!os) return null;
          let Es = os.viewport;
          os.updateViewport({
            from: 0,
            to: Cs
          });
          let Ps = os.isDone(Cs) || os.work(ts, Cs) ? os.tree : null;
          return os.updateViewport(Es), Ps
        }(ss.state, Cs, ts);
      return ks != Hs(ss.state) && ss.dispatch({}), !!ks
    }
    class ws {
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
      read(ss, Cs) {
        let ts = this.cursorPos - this.string.length;
        return ss < ts || Cs >= this.cursorPos ? this.doc.sliceString(ss, Cs) : this.string.slice(ss - ts, Cs - ts)
      }
    }
    let Xs = null;
    class As {
      constructor(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          ks = arguments.length > 3 ? arguments[3] : void 0,
          os = arguments.length > 4 ? arguments[4] : void 0,
          Es = arguments.length > 5 ? arguments[5] : void 0,
          Ps = arguments.length > 6 ? arguments[6] : void 0,
          Os = arguments.length > 7 ? arguments[7] : void 0;
        this.parser = ss, this.state = Cs, this.fragments = ts, this.tree = ks, this.treeLen = os, this.viewport = Es, this.skipped = Ps, this.scheduleOn = Os, this.parse = null, this.tempSkipped = []
      }
      static create(ss, Cs, ts) {
        return new As(ss, Cs, [], os.x.empty, 0, ts, [], null)
      }
      startParse() {
        return this.parser.startParse(new ws(this.state.doc), this.fragments)
      }
      work(ss, Cs) {
        return null != Cs && Cs >= this.state.doc.length && (Cs = void 0), this.tree != os.x.empty && this.isDone(null !== Cs && void 0 !== Cs ? Cs : this.state.doc.length) ? (this.takeTree(), !0) : this.withContext((() => {
          var ts;
          if ("number" == typeof ss) {
            let Cs = Date.now() + ss;
            ss = () => Date.now() > Cs
          }
          for (this.parse || (this.parse = this.startParse()), null != Cs && (null == this.parse.stoppedAt || this.parse.stoppedAt > Cs) && Cs < this.state.doc.length && this.parse.stopAt(Cs);;) {
            let ks = this.parse.advance();
            if (ks) {
              if (this.fragments = this.withoutTempSkipped(os.v.addTree(ks, this.fragments, null != this.parse.stoppedAt)), this.treeLen = null !== (ts = this.parse.stoppedAt) && void 0 !== ts ? ts : this.state.doc.length, this.tree = ks, this.parse = null, !(this.treeLen < (null !== Cs && void 0 !== Cs ? Cs : this.state.doc.length))) return !0;
              this.parse = this.startParse()
            }
            if (ss()) return !1
          }
        }))
      }
      takeTree() {
        let ss, Cs;
        this.parse && (ss = this.parse.parsedPos) >= this.treeLen && ((null == this.parse.stoppedAt || this.parse.stoppedAt > ss) && this.parse.stopAt(ss), this.withContext((() => {
          for (; !(Cs = this.parse.advance()););
        })), this.treeLen = ss, this.tree = Cs, this.fragments = this.withoutTempSkipped(os.v.addTree(this.tree, this.fragments, !0)), this.parse = null)
      }
      withContext(ss) {
        let Cs = Xs;
        Xs = this;
        try {
          return ss()
        } finally {
          Xs = Cs
        }
      }
      withoutTempSkipped(ss) {
        for (let Cs; Cs = this.tempSkipped.pop();) ss = Ss(ss, Cs.from, Cs.to);
        return ss
      }
      changes(ss, Cs) {
        let {
          fragments: ts,
          tree: ks,
          treeLen: Es,
          viewport: Ps,
          skipped: Os
        } = this;
        if (this.takeTree(), !ss.empty) {
          let Cs = [];
          if (ss.iterChangedRanges(((ss, ts, ks, os) => Cs.push({
              fromA: ss,
              toA: ts,
              fromB: ks,
              toB: os
            }))), ts = os.v.applyChanges(ts, Cs), ks = os.x.empty, Es = 0, Ps = {
              from: ss.mapPos(Ps.from, -1),
              to: ss.mapPos(Ps.to, 1)
            }, this.skipped.length) {
            Os = [];
            for (let Cs of this.skipped) {
              let ts = ss.mapPos(Cs.from, 1),
                ks = ss.mapPos(Cs.to, -1);
              ts < ks && Os.push({
                from: ts,
                to: ks
              })
            }
          }
        }
        return new As(this.parser, Cs, ts, ks, Es, Ps, Os, this.scheduleOn)
      }
      updateViewport(ss) {
        if (this.viewport.from == ss.from && this.viewport.to == ss.to) return !1;
        this.viewport = ss;
        let Cs = this.skipped.length;
        for (let ts = 0; ts < this.skipped.length; ts++) {
          let {
            from: Cs,
            to: ks
          } = this.skipped[ts];
          Cs < ss.to && ks > ss.from && (this.fragments = Ss(this.fragments, Cs, ks), this.skipped.splice(ts--, 1))
        }
        return !(this.skipped.length >= Cs) && (this.reset(), !0)
      }
      reset() {
        this.parse && (this.takeTree(), this.parse = null)
      }
      skipUntilInView(ss, Cs) {
        this.skipped.push({
          from: ss,
          to: Cs
        })
      }
      static getSkippingParser(ss) {
        return new class extends os.s {
          createParse(Cs, ts, ks) {
            let Es = ks[0].from,
              Ps = ks[ks.length - 1].to;
            return {
              parsedPos: Es,
              advance() {
                let Cs = Xs;
                if (Cs) {
                  for (let ss of ks) Cs.tempSkipped.push(ss);
                  ss && (Cs.scheduleOn = Cs.scheduleOn ? Promise.all([Cs.scheduleOn, ss]) : ss)
                }
                return this.parsedPos = Ps, new os.x(os.o.none, [], [], Ps - Es)
              },
              stoppedAt: null,
              stopAt() {}
            }
          }
        }
      }
      isDone(ss) {
        ss = Math.min(ss, this.state.doc.length);
        let Cs = this.fragments;
        return this.treeLen >= ss && Cs.length && 0 == Cs[0].from && Cs[0].to >= ss
      }
      static get() {
        return Xs
      }
    }

    function Ss(ss, Cs, ts) {
      return os.v.applyChanges(ss, [{
        fromA: Cs,
        toA: ts,
        fromB: Cs,
        toB: ts
      }])
    }
    class us {
      constructor(ss) {
        this.context = ss, this.tree = ss.tree
      }
      apply(ss) {
        if (!ss.docChanged && this.tree == this.context.tree) return this;
        let Cs = this.context.changes(ss.changes, ss.state),
          ts = this.context.treeLen == ss.startState.doc.length ? void 0 : Math.max(ss.changes.mapPos(this.context.treeLen), Cs.viewport.to);
        return Cs.work(20, ts) || Cs.takeTree(), new us(Cs)
      }
      static init(ss) {
        let Cs = Math.min(3e3, ss.doc.length),
          ts = As.create(ss.facet(Vs).parser, ss, {
            from: 0,
            to: Cs
          });
        return ts.work(20, Cs) || ts.takeTree(), new us(ts)
      }
    }
    Ds.state = Es.D.define({
      create: us.init,
      update(ss, Cs) {
        for (let ts of Cs.effects)
          if (ts.is(Ds.setState)) return ts.value;
        return Cs.startState.facet(Vs) != Cs.state.facet(Vs) ? us.init(Cs.state) : ss.apply(Cs)
      }
    });
    let ns = ss => {
      let Cs = setTimeout((() => ss()), 500);
      return () => clearTimeout(Cs)
    };
    "undefined" != typeof requestIdleCallback && (ns = ss => {
      let Cs = -1,
        ts = setTimeout((() => {
          Cs = requestIdleCallback(ss, {
            timeout: 400
          })
        }), 100);
      return () => Cs < 0 ? clearTimeout(ts) : cancelIdleCallback(Cs)
    });
    const vs = "undefined" != typeof navigator && (null === (ks = navigator.scheduling) || void 0 === ks ? void 0 : ks.isInputPending) ? () => navigator.scheduling.isInputPending() : null,
      ls = Ps.p.fromClass(class {
        constructor(ss) {
          this.view = ss, this.working = null, this.workScheduled = 0, this.chunkEnd = -1, this.chunkBudget = -1, this.work = this.work.bind(this), this.scheduleWork()
        }
        update(ss) {
          let Cs = this.view.state.field(Ds.state).context;
          (Cs.updateViewport(ss.view.viewport) || this.view.viewport.to > Cs.treeLen) && this.scheduleWork(), (ss.docChanged || ss.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()), this.checkAsyncSchedule(Cs)
        }
        scheduleWork() {
          if (this.working) return;
          let {
            state: ss
          } = this.view, Cs = ss.field(Ds.state);
          Cs.tree == Cs.context.tree && Cs.context.isDone(ss.doc.length) || (this.working = ns(this.work))
        }
        work(ss) {
          this.working = null;
          let Cs = Date.now();
          if (this.chunkEnd < Cs && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = Cs + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0) return;
          let {
            state: ts,
            viewport: {
              to: ks
            }
          } = this.view, os = ts.field(Ds.state);
          if (os.tree == os.context.tree && os.context.isDone(ks + 1e5)) return;
          let Es = Date.now() + Math.min(this.chunkBudget, 100, ss && !vs ? Math.max(25, ss.timeRemaining() - 5) : 1e9),
            Ps = os.context.treeLen < ks && ts.doc.length > ks + 1e3,
            Os = os.context.work((() => vs && vs() || Date.now() > Es), ks + (Ps ? 0 : 1e5));
          this.chunkBudget -= Date.now() - Cs, (Os || this.chunkBudget <= 0) && (os.context.takeTree(), this.view.dispatch({
            effects: Ds.setState.of(new us(os.context))
          })), this.chunkBudget > 0 && (!Os || Ps) && this.scheduleWork(), this.checkAsyncSchedule(os.context)
        }
        checkAsyncSchedule(ss) {
          ss.scheduleOn && (this.workScheduled++, ss.scheduleOn.then((() => this.scheduleWork())).catch((ss => (0, Ps.Z)(this.view.state, ss))).then((() => this.workScheduled--)), ss.scheduleOn = null)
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
      Vs = Es.q.define({
        combine: ss => ss.length ? ss[0] : null,
        enables: ss => [Ds.state, ls, Ps.i.contentAttributes.compute([ss], (Cs => {
          let ts = Cs.facet(ss);
          return ts && ts.name ? {
            "data-language": ts.name
          } : {}
        }))]
      });
    class Gs {
      constructor(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        this.language = ss, this.support = Cs, this.extension = [ss, Cs]
      }
    }
    const as = Es.q.define(),
      Fs = Es.q.define({
        combine: ss => {
          if (!ss.length) return "  ";
          let Cs = ss[0];
          if (!Cs || /\S/.test(Cs) || Array.from(Cs).some((ss => ss != Cs[0]))) throw new Error("Invalid indent unit: " + JSON.stringify(ss[0]));
          return Cs
        }
      });

    function Bs(ss) {
      let Cs = ss.facet(Fs);
      return 9 == Cs.charCodeAt(0) ? ss.tabSize * Cs.length : Cs.length
    }

    function bs(ss, Cs) {
      let ts = "",
        ks = ss.tabSize,
        os = ss.facet(Fs)[0];
      if ("\t" == os) {
        for (; Cs >= ks;) ts += "\t", Cs -= ks;
        os = " "
      }
      for (let Es = 0; Es < Cs; Es++) ts += os;
      return ts
    }

    function cs(ss, Cs) {
      ss instanceof Es.m && (ss = new Ks(ss));
      for (let ks of ss.state.facet(as)) {
        let ts = ks(ss, Cs);
        if (void 0 !== ts) return ts
      }
      let ts = Hs(ss.state);
      return ts.length >= Cs ? function(ss, Cs, ts) {
        let ks = Cs.resolveStack(ts),
          os = Cs.resolveInner(ts, -1).resolve(ts, 0).enterUnfinishedNodesBefore(ts);
        if (os != ks.node) {
          let ss = [];
          for (let Cs = os; Cs && !(Cs.from < ks.node.from || Cs.to > ks.node.to || Cs.from == ks.node.from && Cs.type == ks.node.type); Cs = Cs.parent) ss.push(Cs);
          for (let Cs = ss.length - 1; Cs >= 0; Cs--) ks = {
            node: ss[Cs],
            next: ks
          }
        }
        return Ls(ks, ss, ts)
      }(ss, ts, Cs) : null
    }
    class Ks {
      constructor(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.state = ss, this.options = Cs, this.unit = Bs(ss)
      }
      lineAt(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          ts = this.state.doc.lineAt(ss),
          {
            simulateBreak: ks,
            simulateDoubleBreak: os
          } = this.options;
        return null != ks && ks >= ts.from && ks <= ts.to ? os && ks == ss ? {
          text: "",
          from: ss
        } : (Cs < 0 ? ks < ss : ks <= ss) ? {
          text: ts.text.slice(ks - ts.from),
          from: ks
        } : {
          text: ts.text.slice(0, ks - ts.from),
          from: ts.from
        } : ts
      }
      textAfterPos(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        if (this.options.simulateDoubleBreak && ss == this.options.simulateBreak) return "";
        let {
          text: ts,
          from: ks
        } = this.lineAt(ss, Cs);
        return ts.slice(ss - ks, Math.min(ts.length, ss + 100 - ks))
      }
      column(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: ts,
            from: ks
          } = this.lineAt(ss, Cs),
          os = this.countColumn(ts, ss - ks),
          Es = this.options.overrideIndentation ? this.options.overrideIndentation(ks) : -1;
        return Es > -1 && (os += Es - this.countColumn(ts, ts.search(/\S|$/))), os
      }
      countColumn(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss.length;
        return (0, Es.V)(ss, this.state.tabSize, Cs)
      }
      lineIndent(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: ts,
            from: ks
          } = this.lineAt(ss, Cs),
          os = this.options.overrideIndentation;
        if (os) {
          let ss = os(ks);
          if (ss > -1) return ss
        }
        return this.countColumn(ts, ts.search(/\S|$/))
      }
      get simulatedBreak() {
        return this.options.simulateBreak || null
      }
    }
    const Rs = new os.i;

    function Ls(ss, Cs, ts) {
      for (let ks = ss; ks; ks = ks.next) {
        let ss = gs(ks.node);
        if (ss) return ss(ys.create(Cs, ts, ks))
      }
      return 0
    }

    function gs(ss) {
      let Cs = ss.type.prop(Rs);
      if (Cs) return Cs;
      let ts, ks = ss.firstChild;
      if (ks && (ts = ks.type.prop(os.i.closedBy))) {
        let Cs = ss.lastChild,
          ks = Cs && ts.indexOf(Cs.name) > -1;
        return ss => rs(ss, !0, 1, void 0, ks && ! function(ss) {
          return ss.pos == ss.options.simulateBreak && ss.options.simulateDoubleBreak
        }(ss) ? Cs.from : void 0)
      }
      return null == ss.parent ? Us : null
    }

    function Us() {
      return 0
    }
    class ys extends Ks {
      constructor(ss, Cs, ts) {
        super(ss.state, ss.options), this.base = ss, this.pos = Cs, this.context = ts
      }
      get node() {
        return this.context.node
      }
      static create(ss, Cs, ts) {
        return new ys(ss, Cs, ts)
      }
      get textAfter() {
        return this.textAfterPos(this.pos)
      }
      get baseIndent() {
        return this.baseIndentFor(this.node)
      }
      baseIndentFor(ss) {
        let Cs = this.state.doc.lineAt(ss.from);
        for (;;) {
          let ts = ss.resolve(Cs.from);
          for (; ts.parent && ts.parent.from == ts.from;) ts = ts.parent;
          if (Ws(ts, ss)) break;
          Cs = this.state.doc.lineAt(ts.from)
        }
        return this.lineIndent(Cs.from)
      }
      continue () {
        return Ls(this.context.next, this.base, this.pos)
      }
    }

    function Ws(ss, Cs) {
      for (let ts = Cs; ts; ts = ts.parent)
        if (ss == ts) return !0;
      return !1
    }

    function is(ss) {
      let {
        closing: Cs,
        align: ts = !0,
        units: ks = 1
      } = ss;
      return ss => rs(ss, ts, ks, Cs)
    }

    function rs(ss, Cs, ts, ks, os) {
      let Es = ss.textAfter,
        Ps = Es.match(/^\s*/)[0].length,
        Os = ks && Es.slice(Ps, Ps + ks.length) == ks || os == ss.pos + Ps,
        zs = Cs ? function(ss) {
          let Cs = ss.node,
            ts = Cs.childAfter(Cs.from),
            ks = Cs.lastChild;
          if (!ts) return null;
          let os = ss.options.simulateBreak,
            Es = ss.state.doc.lineAt(ts.from),
            Ps = null == os || os <= Es.from ? Es.to : Math.min(Es.to, os);
          for (let Os = ts.to;;) {
            let ss = Cs.childAfter(Os);
            if (!ss || ss == ks) return null;
            if (!ss.type.isSkipped) {
              if (ss.from >= Ps) return null;
              let Cs = /^ */.exec(Es.text.slice(ts.to - Es.from))[0].length;
              return {
                from: ts.from,
                to: ts.to + Cs
              }
            }
            Os = ss.to
          }
        }(ss) : null;
      return zs ? Os ? ss.column(zs.from) : ss.column(zs.to) : ss.baseIndent + (Os ? 0 : ss.unit * ts)
    }
    const Zs = ss => ss.baseIndent;

    function Qs() {
      let {
        except: ss,
        units: Cs = 1
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return ts => {
        let ks = ss && ss.test(ts.textAfter);
        return ts.baseIndent + (ks ? 0 : Cs * ts.unit)
      }
    }
    const Is = 200;

    function Ys() {
      return Es.m.transactionFilter.of((ss => {
        if (!ss.docChanged || !ss.isUserEvent("input.type") && !ss.isUserEvent("input.complete")) return ss;
        let Cs = ss.startState.languageDataAt("indentOnInput", ss.startState.selection.main.head);
        if (!Cs.length) return ss;
        let ts = ss.newDoc,
          {
            head: ks
          } = ss.newSelection.main,
          os = ts.lineAt(ks);
        if (ks > os.from + Is) return ss;
        let Es = ts.sliceString(os.from, ks);
        if (!Cs.some((ss => ss.test(Es)))) return ss;
        let {
          state: Ps
        } = ss, Os = -1, zs = [];
        for (let {
            head: hs
          }
          of Ps.selection.LT) {
          let ss = Ps.doc.lineAt(hs);
          if (ss.from == Os) continue;
          Os = ss.from;
          let Cs = cs(Ps, ss.from);
          if (null == Cs) continue;
          let ts = /^\s*/.exec(ss.text)[0],
            ks = bs(Ps, Cs);
          ts != ks && zs.push({
            from: ss.from,
            to: ss.from + ts.length,
            insert: ks
          })
        }
        return zs.length ? [ss, {
          changes: zs,
          sequential: !0
        }] : ss
      }))
    }
    const ds = Es.q.define(),
      es = new os.i;

    function Ns(ss) {
      let Cs = ss.firstChild,
        ts = ss.lastChild;
      return Cs && Cs.to < ts.from ? {
        from: Cs.to,
        to: ts.type.isError ? ss.to : ts.from
      } : null
    }

    function ms(ss) {
      let Cs = ss.lastChild;
      return Cs && Cs.to == ss.to && Cs.type.isError
    }

    function sC(ss, Cs, ts) {
      for (let ks of ss.facet(ds)) {
        let os = ks(ss, Cs, ts);
        if (os) return os
      }
      return function(ss, Cs, ts) {
        let ks = Hs(ss);
        if (ks.length < ts) return null;
        let os = null;
        for (let Es = ks.resolveStack(ts, 1); Es; Es = Es.next) {
          let Ps = Es.node;
          if (Ps.to <= ts || Ps.from > ts) continue;
          if (os && Ps.from < Cs) break;
          let Os = Ps.type.prop(es);
          if (Os && (Ps.to < ks.length - 50 || ks.length == ss.doc.length || !ms(Ps))) {
            let ks = Os(Ps, ss);
            ks && ks.from <= ts && ks.from >= Cs && ks.to > ts && (os = ks)
          }
        }
        return os
      }(ss, Cs, ts)
    }

    function CC(ss, Cs) {
      let ts = Cs.mapPos(ss.from, 1),
        ks = Cs.mapPos(ss.to, -1);
      return ts >= ks ? void 0 : {
        from: ts,
        to: ks
      }
    }
    const tC = Es.C.define({
        map: CC
      }),
      kC = Es.C.define({
        map: CC
      });

    function oC(ss) {
      let Cs = [];
      for (let {
          head: ts
        }
        of ss.state.selection.LT) Cs.some((ss => ss.from <= ts && ss.to >= ts)) || Cs.push(ss.lineBlockAt(ts));
      return Cs
    }
    const EC = Es.D.define({
      create: () => Ps.b.none,
      update(ss, Cs) {
        Cs.isUserEvent("delete") && Cs.changes.iterChangedRanges(((Cs, ts) => ss = PC(ss, Cs, ts))), ss = ss.map(Cs.changes);
        for (let ts of Cs.effects)
          if (ts.is(tC) && !zC(ss, ts.value.from, ts.value.to)) {
            let {
              preparePlaceholder: ks
            } = Cs.state.facet(qC), os = ks ? Ps.b.replace({
              widget: new MC(ks(Cs.state, ts.value))
            }) : TC;
            ss = ss.update({
              add: [os.range(ts.value.from, ts.value.to)]
            })
          } else ts.is(kC) && (ss = ss.update({
            filter: (ss, Cs) => ts.value.from != ss || ts.value.to != Cs,
            filterFrom: ts.value.from,
            filterTo: ts.value.to
          }));
        return Cs.selection && (ss = PC(ss, Cs.selection.main.head)), ss
      },
      provide: ss => Ps.i.Nk.from(ss),
      toJSON(ss, Cs) {
        let ts = [];
        return ss.between(0, Cs.doc.length, ((ss, Cs) => {
          ts.push(ss, Cs)
        })), ts
      },
      fromJSON(ss) {
        if (!Array.isArray(ss) || ss.length % 2) throw new RangeError("Invalid JSON for fold state");
        let Cs = [];
        for (let ts = 0; ts < ss.length;) {
          let ks = ss[ts++],
            os = ss[ts++];
          if ("number" != typeof ks || "number" != typeof os) throw new RangeError("Invalid JSON for fold state");
          Cs.push(TC.range(ks, os))
        }
        return Ps.b.set(Cs, !0)
      }
    });

    function PC(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Cs,
        ks = !1;
      return ss.between(Cs, ts, ((ss, os) => {
        ss < ts && os > Cs && (ks = !0)
      })), ks ? ss.update({
        filterFrom: Cs,
        filterTo: ts,
        filter: (ss, ks) => ss >= ts || ks <= Cs
      }) : ss
    }

    function OC(ss, Cs, ts) {
      var ks;
      let os = null;
      return null === (ks = ss.field(EC, !1)) || void 0 === ks || ks.between(Cs, ts, ((ss, Cs) => {
        (!os || os.from > ss) && (os = {
          from: ss,
          to: Cs
        })
      })), os
    }

    function zC(ss, Cs, ts) {
      let ks = !1;
      return ss.between(Cs, Cs, ((ss, os) => {
        ss == Cs && os == ts && (ks = !0)
      })), ks
    }

    function hC(ss, Cs) {
      return ss.field(EC, !1) ? Cs : Cs.concat(Es.C.appendConfig.of(fC()))
    }

    function pC(ss, Cs) {
      let ts = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
        ks = ss.state.doc.lineAt(Cs.from).number,
        os = ss.state.doc.lineAt(Cs.to).number;
      return Ps.i.announce.of(`${ss.state.phrase(ts?"Folded lines":"Unfolded lines")} ${ks} ${ss.state.phrase("to")} ${os}.`)
    }
    const xC = [{
        key: "Ctrl-Shift-[",
        mac: "Cmd-Alt-[",
        run: ss => {
          for (let Cs of oC(ss)) {
            let ts = sC(ss.state, Cs.from, Cs.to);
            if (ts) return ss.dispatch({
              effects: hC(ss.state, [tC.of(ts), pC(ss, ts)])
            }), !0
          }
          return !1
        }
      }, {
        key: "Ctrl-Shift-]",
        mac: "Cmd-Alt-]",
        run: ss => {
          if (!ss.state.field(EC, !1)) return !1;
          let Cs = [];
          for (let ts of oC(ss)) {
            let ks = OC(ss.state, ts.from, ts.to);
            ks && Cs.push(kC.of(ks), pC(ss, ks, !1))
          }
          return Cs.length && ss.dispatch({
            effects: Cs
          }), Cs.length > 0
        }
      }, {
        key: "Ctrl-Alt-[",
        run: ss => {
          let {
            state: Cs
          } = ss, ts = [];
          for (let ks = 0; ks < Cs.doc.length;) {
            let os = ss.lineBlockAt(ks),
              Es = sC(Cs, os.from, os.to);
            Es && ts.push(tC.of(Es)), ks = (Es ? ss.lineBlockAt(Es.to) : os).to + 1
          }
          return ts.length && ss.dispatch({
            effects: hC(ss.state, ts)
          }), !!ts.length
        }
      }, {
        key: "Ctrl-Alt-]",
        run: ss => {
          let Cs = ss.state.field(EC, !1);
          if (!Cs || !Cs.size) return !1;
          let ts = [];
          return Cs.between(0, ss.state.doc.length, ((ss, Cs) => {
            ts.push(kC.of({
              from: ss,
              to: Cs
            }))
          })), ss.dispatch({
            effects: ts
          }), !0
        }
      }],
      DC = {
        placeholderDOM: null,
        preparePlaceholder: null,
        placeholderText: "\u2026"
      },
      qC = Es.q.define({
        combine: ss => (0, Es.T)(ss, DC)
      });

    function fC(ss) {
      let Cs = [EC, SC];
      return ss && Cs.push(qC.of(ss)), Cs
    }

    function HC(ss, Cs) {
      let {
        state: ts
      } = ss, ks = ts.facet(qC), os = Cs => {
        let ts = ss.lineBlockAt(ss.posAtDOM(Cs.target)),
          ks = OC(ss.state, ts.from, ts.to);
        ks && ss.dispatch({
          effects: kC.of(ks)
        }), Cs.preventDefault()
      };
      if (ks.placeholderDOM) return ks.placeholderDOM(ss, os, Cs);
      let Es = document.createElement("span");
      return Es.textContent = ks.placeholderText, Es.setAttribute("aria-label", ts.phrase("folded code")), Es.title = ts.phrase("unfold"), Es.className = "cm-foldPlaceholder", Es.onclick = os, Es
    }
    const TC = Ps.b.replace({
      widget: new class extends Ps.s {
        toDOM(ss) {
          return HC(ss, null)
        }
      }
    });
    class MC extends Ps.s {
      constructor(ss) {
        super(), this.value = ss
      }
      eq(ss) {
        return this.value == ss.value
      }
      toDOM(ss) {
        return HC(ss, this.value)
      }
    }
    const wC = {
      openText: "\u2304",
      closedText: "\u203a",
      markerDOM: null,
      domEventHandlers: {},
      foldingChanged: () => !1
    };
    class XC extends Ps.l {
      constructor(ss, Cs) {
        super(), this.config = ss, this.open = Cs
      }
      eq(ss) {
        return this.config == ss.config && this.open == ss.open
      }
      toDOM(ss) {
        if (this.config.markerDOM) return this.config.markerDOM(this.open);
        let Cs = document.createElement("span");
        return Cs.textContent = this.open ? this.config.openText : this.config.closedText, Cs.title = ss.state.phrase(this.open ? "Fold line" : "Unfold line"), Cs
      }
    }

    function AC() {
      let ss = {
          ...wC,
          ...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
        },
        Cs = new XC(ss, !0),
        ts = new XC(ss, !1),
        ks = Ps.p.fromClass(class {
          constructor(ss) {
            this.from = ss.viewport.from, this.markers = this.buildMarkers(ss)
          }
          update(Cs) {
            (Cs.docChanged || Cs.viewportChanged || Cs.startState.facet(Vs) != Cs.state.facet(Vs) || Cs.startState.field(EC, !1) != Cs.state.field(EC, !1) || Hs(Cs.startState) != Hs(Cs.state) || ss.foldingChanged(Cs)) && (this.markers = this.buildMarkers(Cs.view))
          }
          buildMarkers(ss) {
            let ks = new Es.w;
            for (let os of ss.viewportLineBlocks) {
              let Es = OC(ss.state, os.from, os.to) ? ts : sC(ss.state, os.from, os.to) ? Cs : null;
              Es && ks.add(os.from, os.from, Es)
            }
            return ks.finish()
          }
        }),
        {
          domEventHandlers: os
        } = ss;
      return [ks, (0, Ps.J)({
        class: "cm-foldGutter",
        markers(ss) {
          var Cs;
          return (null === (Cs = ss.plugin(ks)) || void 0 === Cs ? void 0 : Cs.markers) || Es.y.empty
        },
        initialSpacer: () => new XC(ss, !1),
        domEventHandlers: {
          ...os,
          click: (ss, Cs, ts) => {
            if (os.click && os.click(ss, Cs, ts)) return !0;
            let ks = OC(ss.state, Cs.from, Cs.to);
            if (ks) return ss.dispatch({
              effects: kC.of(ks)
            }), !0;
            let Es = sC(ss.state, Cs.from, Cs.to);
            return !!Es && (ss.dispatch({
              effects: tC.of(Es)
            }), !0)
          }
        }
      }), fC()]
    }
    const SC = Ps.i.baseTheme({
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
    class uC {
      constructor(ss, Cs) {
        let ts;

        function ks(ss) {
          let Cs = zs.b.newName();
          return (ts || (ts = Object.create(null)))["." + Cs] = ss, Cs
        }
        this.specs = ss;
        const os = "string" == typeof Cs.all ? Cs.all : Cs.all ? ks(Cs.all) : void 0,
          Es = Cs.scope;
        this.scope = Es instanceof Ds ? ss => ss.prop(hs) == Es.data : Es ? ss => ss == Es : void 0, this.style = (0, Os.g)(ss.map((ss => ({
          tag: ss.tag,
          class: ss.class || ks(Object.assign({}, ss, {
            tag: null
          }))
        }))), {
          all: os
        }).style, this.module = ts ? new zs.b(ts) : null, this.themeType = Cs.themeType
      }
      static define(ss, Cs) {
        return new uC(ss, Cs || {})
      }
    }
    const nC = Es.q.define(),
      vC = Es.q.define({
        combine: ss => ss.length ? [ss[0]] : null
      });

    function lC(ss) {
      let Cs = ss.facet(nC);
      return Cs.length ? Cs : ss.facet(vC)
    }

    function VC(ss, Cs) {
      let ts, ks = [aC];
      return ss instanceof uC && (ss.module && ks.push(Ps.i.styleModule.of(ss.module)), ts = ss.themeType), (null === Cs || void 0 === Cs ? void 0 : Cs.fallback) ? ks.push(vC.of(ss)) : ts ? ks.push(nC.computeN([Ps.i.darkTheme], (Cs => Cs.facet(Ps.i.darkTheme) == ("dark" == ts) ? [ss] : []))) : ks.push(nC.of(ss)), ks
    }
    class GC {
      constructor(ss) {
        this.markCache = Object.create(null), this.tree = Hs(ss.state), this.Nk = this.buildDeco(ss, lC(ss.state)), this.decoratedTo = ss.viewport.to
      }
      update(ss) {
        let Cs = Hs(ss.state),
          ts = lC(ss.state),
          ks = ts != lC(ss.startState),
          {
            viewport: os
          } = ss.view,
          Es = ss.changes.mapPos(this.decoratedTo, 1);
        Cs.length < os.to && !ks && Cs.type == this.tree.type && Es >= os.to ? (this.Nk = this.Nk.map(ss.changes), this.decoratedTo = Es) : (Cs != this.tree || ss.viewportChanged || ks) && (this.tree = Cs, this.Nk = this.buildDeco(ss.view, ts), this.decoratedTo = os.to)
      }
      buildDeco(ss, Cs) {
        if (!Cs || !this.tree.length) return Ps.b.none;
        let ts = new Es.w;
        for (let {
            from: ks,
            to: os
          }
          of ss.uks)(0, Os.b)(this.tree, Cs, ((ss, Cs, ks) => {
          ts.add(ss, Cs, this.markCache[ks] || (this.markCache[ks] = Ps.b.mark({
            class: ks
          })))
        }), ks, os);
        return ts.finish()
      }
    }
    const aC = Es.v.high(Ps.p.fromClass(GC, {
        Nk: ss => ss.Nk
      })),
      FC = uC.define([{
        tag: Os.i.meta,
        color: "#404740"
      }, {
        tag: Os.i.link,
        textDecoration: "underline"
      }, {
        tag: Os.i.heading,
        textDecoration: "underline",
        fontWeight: "bold"
      }, {
        tag: Os.i.emphasis,
        fontStyle: "italic"
      }, {
        tag: Os.i.strong,
        fontWeight: "bold"
      }, {
        tag: Os.i.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: Os.i.keyword,
        color: "#708"
      }, {
        tag: [Os.i.atom, Os.i.bool, Os.i.url, Os.i.contentSeparator, Os.i.labelName],
        color: "#219"
      }, {
        tag: [Os.i.literal, Os.i.inserted],
        color: "#164"
      }, {
        tag: [Os.i.string, Os.i.deleted],
        color: "#a11"
      }, {
        tag: [Os.i.regexp, Os.i.escape, Os.i.special(Os.i.string)],
        color: "#e40"
      }, {
        tag: Os.i.definition(Os.i.variableName),
        color: "#00f"
      }, {
        tag: Os.i.local(Os.i.variableName),
        color: "#30a"
      }, {
        tag: [Os.i.typeName, Os.i.namespace],
        color: "#085"
      }, {
        tag: Os.i.className,
        color: "#167"
      }, {
        tag: [Os.i.special(Os.i.variableName), Os.i.macroName],
        color: "#256"
      }, {
        tag: Os.i.definition(Os.i.propertyName),
        color: "#00c"
      }, {
        tag: Os.i.comment,
        color: "#940"
      }, {
        tag: Os.i.invalid,
        color: "#f00"
      }]),
      BC = Ps.i.baseTheme({
        "&.cm-focused .cm-matchingBracket": {
          backgroundColor: "#328c8252"
        },
        "&.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#bb555544"
        }
      }),
      bC = 1e4,
      cC = "()[]{}",
      KC = Es.q.define({
        combine: ss => (0, Es.T)(ss, {
          afterCursor: !0,
          brackets: cC,
          maxScanDistance: bC,
          renderMatch: gC
        })
      }),
      RC = Ps.b.mark({
        class: "cm-matchingBracket"
      }),
      LC = Ps.b.mark({
        class: "cm-nonmatchingBracket"
      });

    function gC(ss) {
      let Cs = [],
        ts = ss.matched ? RC : LC;
      return Cs.push(ts.range(ss.start.from, ss.start.to)), ss.end && Cs.push(ts.range(ss.end.from, ss.end.to)), Cs
    }

    function UC(ss) {
      let Cs = [],
        ts = ss.facet(KC);
      for (let ks of ss.selection.LT) {
        if (!ks.empty) continue;
        let os = QC(ss, ks.head, -1, ts) || ks.head > 0 && QC(ss, ks.head - 1, 1, ts) || ts.afterCursor && (QC(ss, ks.head, 1, ts) || ks.head < ss.doc.length && QC(ss, ks.head + 1, -1, ts));
        os && (Cs = Cs.concat(ts.renderMatch(os, ss)))
      }
      return Ps.b.set(Cs, !0)
    }
    const yC = [Ps.p.fromClass(class {
      constructor(ss) {
        this.paused = !1, this.Nk = UC(ss.state)
      }
      update(ss) {
        (ss.docChanged || ss.selectionSet || this.paused) && (ss.view.composing ? (this.Nk = this.Nk.map(ss.changes), this.paused = !0) : (this.Nk = UC(ss.state), this.paused = !1))
      }
    }, {
      Nk: ss => ss.Nk
    }), BC];

    function WC() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [KC.of(ss), yC]
    }
    const iC = new os.i;

    function rC(ss, Cs, ts) {
      let ks = ss.prop(Cs < 0 ? os.i.openedBy : os.i.closedBy);
      if (ks) return ks;
      if (1 == ss.name.length) {
        let ks = ts.indexOf(ss.name);
        if (ks > -1 && ks % 2 == (Cs < 0 ? 1 : 0)) return [ts[ks + Cs]]
      }
      return null
    }

    function ZC(ss) {
      let Cs = ss.type.prop(iC);
      return Cs ? Cs(ss.node) : ss
    }

    function QC(ss, Cs, ts) {
      let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        os = ks.maxScanDistance || bC,
        Es = ks.brackets || cC,
        Ps = Hs(ss),
        Os = Ps.resolveInner(Cs, ts);
      for (let zs = Os; zs; zs = zs.parent) {
        let ks = rC(zs.type, ts, Es);
        if (ks && zs.from < zs.to) {
          let os = ZC(zs);
          if (os && (ts > 0 ? Cs >= os.from && Cs < os.to : Cs > os.from && Cs <= os.to)) return JC(ss, Cs, ts, zs, os, ks, Es)
        }
      }
      return function(ss, Cs, ts, ks, os, Es, Ps) {
        if (ts < 0 ? !Cs : Cs == ss.doc.length) return null;
        let Os = ts < 0 ? ss.sliceDoc(Cs - 1, Cs) : ss.sliceDoc(Cs, Cs + 1),
          zs = Ps.indexOf(Os);
        if (zs < 0 || zs % 2 == 0 != ts > 0) return null;
        let hs = {
            from: ts < 0 ? Cs - 1 : Cs,
            to: ts > 0 ? Cs + 1 : Cs
          },
          ps = ss.doc.iterRange(Cs, ts > 0 ? ss.doc.length : 0),
          xs = 0;
        for (let Ds = 0; !ps.next().done && Ds <= Es;) {
          let ss = ps.value;
          ts < 0 && (Ds += ss.length);
          let Es = Cs + Ds * ts;
          for (let Cs = ts > 0 ? 0 : ss.length - 1, Os = ts > 0 ? ss.length : -1; Cs != Os; Cs += ts) {
            let Os = Ps.indexOf(ss[Cs]);
            if (!(Os < 0 || ks.resolveInner(Es + Cs, 1).type != os))
              if (Os % 2 == 0 == ts > 0) xs++;
              else {
                if (1 == xs) return {
                  start: hs,
                  end: {
                    from: Es + Cs,
                    to: Es + Cs + 1
                  },
                  matched: Os >> 1 == zs >> 1
                };
                xs--
              }
          }
          ts > 0 && (Ds += ss.length)
        }
        return ps.done ? {
          start: hs,
          matched: !1
        } : null
      }(ss, Cs, ts, Ps, Os.type, os, Es)
    }

    function JC(ss, Cs, ts, ks, os, Es, Ps) {
      let Os = ks.parent,
        zs = {
          from: os.from,
          to: os.to
        },
        hs = 0,
        ps = null === Os || void 0 === Os ? void 0 : Os.cursor();
      if (ps && (ts < 0 ? ps.childBefore(ks.from) : ps.childAfter(ks.to)))
        do {
          if (ts < 0 ? ps.to <= ks.from : ps.from >= ks.to) {
            if (0 == hs && Es.indexOf(ps.type.name) > -1 && ps.from < ps.to) {
              let ss = ZC(ps);
              return {
                start: zs,
                end: ss ? {
                  from: ss.from,
                  to: ss.to
                } : void 0,
                matched: !0
              }
            }
            if (rC(ps.type, ts, Ps)) hs++;
            else if (rC(ps.type, -ts, Ps)) {
              if (0 == hs) {
                let ss = ZC(ps);
                return {
                  start: zs,
                  end: ss && ss.from < ss.to ? {
                    from: ss.from,
                    to: ss.to
                  } : void 0,
                  matched: !1
                }
              }
              hs--
            }
          }
        } while (ts < 0 ? ps.prevSibling() : ps.nextSibling());
      return {
        start: zs,
        matched: !1
      }
    }
    const IC = Object.create(null),
      YC = [os.o.none],
      dC = [],
      eC = Object.create(null),
      NC = Object.create(null);
    for (let [st, Ct] of [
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
      ]) NC[st] = jC(IC, Ct);

    function mC(ss, Cs) {
      dC.indexOf(ss) > -1 || (dC.push(ss), console.warn(Cs))
    }

    function jC(ss, Cs) {
      let ts = [];
      for (let os of Cs.split(" ")) {
        let Cs = [];
        for (let ts of os.split(".")) {
          let ks = ss[ts] || Os.i[ts];
          ks ? "function" == typeof ks ? Cs.length ? Cs = Cs.map(ks) : mC(ts, `Modifier ${ts} used at start of tag`) : Cs.length ? mC(ts, `Tag ${ts} used as modifier`) : Cs = Array.isArray(ks) ? ks : [ks] : mC(ts, `Unknown highlighting tag ${ts}`)
        }
        for (let ss of Cs) ts.push(ss)
      }
      if (!ts.length) return 0;
      let ks = Cs.replace(/ /g, "_"),
        Es = ks + " " + ts.map((ss => ss.id)),
        Ps = eC[Es];
      if (Ps) return Ps.id;
      let zs = eC[Es] = os.o.define({
        id: YC.length,
        name: ks,
        props: [(0, Os.d)({
          [ks]: ts
        })]
      });
      return YC.push(zs), zs.id
    }
    Ps.f.RTL, Ps.f.LTR
  },
  56093: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Xs,
      h: () => ns
    });
    var ks = ts(56038),
      os = ts(56034),
      Es = ts(56046);
    class Ps {
      constructor(ss, Cs, ts) {
        this.from = ss, this.to = Cs, this.diagnostic = ts
      }
    }
    class Os {
      constructor(ss, Cs, ts) {
        this.diagnostics = ss, this.panel = Cs, this.selected = ts
      }
      static init(ss, Cs, ts) {
        let Es = ts.facet(Ss).markerFilter;
        Es && (ss = Es(ss, ts));
        let Ps = ss.slice().sort(((ss, Cs) => ss.from - Cs.from || ss.to - Cs.to)),
          hs = new os.w,
          ps = [],
          xs = 0,
          Ds = ts.doc.iter(),
          qs = 0,
          fs = ts.doc.length;
        for (let os = 0;;) {
          let ss, Cs, ts = os == Ps.length ? null : Ps[os];
          if (!ts && !ps.length) break;
          if (ps.length) ss = xs, Cs = ps.reduce(((ss, Cs) => Math.min(ss, Cs.to)), ts && ts.from > ss ? ts.from : 1e8);
          else {
            if (ss = ts.from, ss > fs) break;
            Cs = ts.to, ps.push(ts), os++
          }
          for (; os < Ps.length;) {
            let ts = Ps[os];
            if (ts.from != ss || !(ts.to > ts.from || ts.to == ss)) {
              Cs = Math.min(ts.from, Cs);
              break
            }
            ps.push(ts), os++, Cs = Math.min(ts.to, Cs)
          }
          Cs = Math.min(Cs, fs);
          let Es = !1;
          if (ps.some((ts => ts.from == ss && (ts.to == Cs || Cs == fs))) && (Es = ss == Cs, !Es && Cs - ss < 10)) {
            let ts = ss - (qs + Ds.value.length);
            ts > 0 && (Ds.next(ts), qs = ss);
            for (let ks = ss;;) {
              if (ks >= Cs) {
                Es = !0;
                break
              }
              if (!Ds.lineBreak && qs + Ds.value.length > ks) break;
              ks = qs + Ds.value.length, qs += Ds.value.length, Ds.next()
            }
          }
          let Os = Ks(ps);
          if (Es) hs.add(ss, ss, ks.b.widget({
            widget: new Vs(Os),
            diagnostics: ps.slice()
          }));
          else {
            let ts = ps.reduce(((ss, Cs) => Cs.markClass ? ss + " " + Cs.markClass : ss), "");
            hs.add(ss, Cs, ks.b.mark({
              class: "cm-lintRange cm-lintRange-" + Os + ts,
              diagnostics: ps.slice(),
              inclusiveEnd: ps.some((ss => ss.to > Cs))
            }))
          }
          if (xs = Cs, xs == fs) break;
          for (let ks = 0; ks < ps.length; ks++) ps[ks].to <= xs && ps.splice(ks--, 1)
        }
        let Hs = hs.finish();
        return new Os(Hs, Cs, zs(Hs))
      }
    }

    function zs(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        ks = null;
      return ss.between(ts, 1e9, ((ss, ts, os) => {
        let {
          spec: Es
        } = os;
        if (!(Cs && Es.diagnostics.indexOf(Cs) < 0))
          if (ks) {
            if (Es.diagnostics.indexOf(ks.diagnostic) < 0) return !1;
            ks = new Ps(ks.from, ts, ks.diagnostic)
          } else ks = new Ps(ss, ts, Cs || Es.diagnostics[0])
      })), ks
    }

    function hs(ss, Cs) {
      let ts = Cs.pos,
        ks = Cs.end || ts,
        os = ss.state.facet(Ss).hideOn(ss, ts, ks);
      if (null != os) return os;
      let Es = ss.startState.doc.lineAt(Cs.pos);
      return !(!ss.effects.some((ss => ss.is(xs))) && !ss.changes.touchesRange(Es.from, Math.max(Es.to, ks)))
    }

    function ps(ss, Cs) {
      return ss.field(fs, !1) ? Cs : Cs.concat(os.C.appendConfig.of(Rs))
    }
    const xs = os.C.define(),
      Ds = os.C.define(),
      qs = os.C.define(),
      fs = os.D.define({
        create: () => new Os(ks.b.none, null, null),
        update(ss, Cs) {
          if (Cs.docChanged && ss.diagnostics.size) {
            let ts = ss.diagnostics.map(Cs.changes),
              ks = null,
              os = ss.panel;
            if (ss.selected) {
              let os = Cs.changes.mapPos(ss.selected.from, 1);
              ks = zs(ts, ss.selected.diagnostic, os) || zs(ts, null, os)
            }!ts.size && os && Cs.state.facet(Ss).autoPanel && (os = null), ss = new Os(ts, os, ks)
          }
          for (let ts of Cs.effects)
            if (ts.is(xs)) {
              let ks = Cs.state.facet(Ss).autoPanel ? ts.value.length ? as.open : null : ss.panel;
              ss = Os.init(ts.value, ks, Cs.state)
            } else ts.is(Ds) ? ss = new Os(ss.diagnostics, ts.value ? as.open : null, ss.selected) : ts.is(qs) && (ss = new Os(ss.diagnostics, ss.panel, ts.value));
          return ss
        },
        provide: ss => [ks.kb.from(ss, (ss => ss.panel)), ks.i.Nk.from(ss, (ss => ss.diagnostics))]
      });
    const Hs = ks.b.mark({
      class: "cm-lintRange cm-lintRange-active"
    });

    function Ts(ss, Cs, ts) {
      let ks, {
          diagnostics: os
        } = ss.state.field(fs),
        Es = -1,
        Ps = -1;
      os.between(Cs - (ts < 0 ? 1 : 0), Cs + (ts > 0 ? 1 : 0), ((ss, os, Os) => {
        let {
          spec: zs
        } = Os;
        if (Cs >= ss && Cs <= os && (ss == os || (Cs > ss || ts > 0) && (Cs < os || ts < 0))) return ks = zs.diagnostics, Es = ss, Ps = os, !1
      }));
      let Os = ss.state.facet(Ss).tooltipFilter;
      return ks && Os && (ks = Os(ks, ss.state)), ks ? {
        pos: Es,
        end: Ps,
        above: ss.state.doc.lineAt(Es).to < Ps,
        create: () => ({
          dom: Ms(ss, ks)
        })
      } : null
    }

    function Ms(ss, Cs) {
      return (0, Es.d)("ul", {
        class: "cm-tooltip-lint"
      }, Cs.map((Cs => ls(ss, Cs, !1))))
    }
    const ws = ss => {
        let Cs = ss.state.field(fs, !1);
        return !(!Cs || !Cs.panel) && (ss.dispatch({
          effects: Ds.of(!1)
        }), !0)
      },
      Xs = [{
        key: "Mod-Shift-m",
        run: ss => {
          let Cs = ss.state.field(fs, !1);
          Cs && Cs.panel || ss.dispatch({
            effects: ps(ss.state, [Ds.of(!0)])
          });
          let ts = (0, ks.D)(ss, as.open);
          return ts && ts.dom.querySelector(".cm-panel-lint ul").focus(), !0
        },
        preventDefault: !0
      }, {
        key: "F8",
        run: ss => {
          let Cs = ss.state.field(fs, !1);
          if (!Cs) return !1;
          let ts = ss.state.selection.main,
            ks = zs(Cs.diagnostics, null, ts.to + 1);
          return !(!ks && (ks = zs(Cs.diagnostics, null, 0), !ks || ks.from == ts.from && ks.to == ts.to)) && (ss.dispatch({
            selection: {
              anchor: ks.from,
              head: ks.to
            },
            scrollIntoView: !0
          }), !0)
        }
      }],
      As = ks.p.fromClass(class {
        constructor(ss) {
          this.view = ss, this.timeout = -1, this.set = !0;
          let {
            delay: Cs
          } = ss.state.facet(Ss);
          this.lintTime = Date.now() + Cs, this.run = this.run.bind(this), this.timeout = setTimeout(this.run, Cs)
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
              sources: Cs
            } = ss.facet(Ss);
            Cs.length && function(ss, Cs, ts) {
              let ks = [],
                os = -1;
              for (let Es of ss) Es.then((ts => {
                ks.push(ts), clearTimeout(os), ks.length == ss.length ? Cs(ks) : os = setTimeout((() => Cs(ks)), 200)
              }), ts)
            }(Cs.map((ss => Promise.resolve(ss(this.view)))), (Cs => {
              this.view.state.doc == ss.doc && this.view.dispatch(function(ss, Cs) {
                return {
                  effects: ps(ss, [xs.of(Cs)])
                }
              }(this.view.state, Cs.reduce(((ss, Cs) => ss.concat(Cs)))))
            }), (ss => {
              (0, ks.Z)(this.view.state, ss)
            }))
          }
        }
        update(ss) {
          let Cs = ss.state.facet(Ss);
          (ss.docChanged || Cs != ss.startState.facet(Ss) || Cs.needsRefresh && Cs.needsRefresh(ss)) && (this.lintTime = Date.now() + Cs.delay, this.set || (this.set = !0, this.timeout = setTimeout(this.run, Cs.delay)))
        }
        force() {
          this.set && (this.lintTime = Date.now(), this.run())
        }
        destroy() {
          clearTimeout(this.timeout)
        }
      });
    const Ss = os.q.define({
      combine: ss => ({
        sources: ss.map((ss => ss.source)).filter((ss => null != ss)),
        ...(0, os.T)(ss.map((ss => ss.config)), {
          delay: 750,
          markerFilter: null,
          tooltipFilter: null,
          needsRefresh: null,
          hideOn: () => null
        }, {
          delay: Math.max,
          markerFilter: us,
          tooltipFilter: us,
          needsRefresh: (ss, Cs) => ss ? Cs ? ts => ss(ts) || Cs(ts) : ss : Cs,
          hideOn: (ss, Cs) => ss ? Cs ? (ts, ks, os) => ss(ts, ks, os) || Cs(ts, ks, os) : ss : Cs,
          autoPanel: (ss, Cs) => ss || Cs
        })
      })
    });

    function us(ss, Cs) {
      return ss ? Cs ? (ts, ks) => Cs(ss(ts, ks), ks) : ss : Cs
    }

    function ns(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return [Ss.of({
        source: ss,
        config: Cs
      }), As, Rs]
    }

    function vs(ss) {
      let Cs = [];
      if (ss) ss: for (let {
          name: ts
        }
        of ss) {
        for (let ss = 0; ss < ts.length; ss++) {
          let ks = ts[ss];
          if (/[a-zA-Z]/.test(ks) && !Cs.some((ss => ss.toLowerCase() == ks.toLowerCase()))) {
            Cs.push(ks);
            continue ss
          }
        }
        Cs.push("")
      }
      return Cs
    }

    function ls(ss, Cs, ts) {
      var ks;
      let os = ts ? vs(Cs.actions) : [];
      return (0, Es.d)("li", {
        class: "cm-diagnostic cm-diagnostic-" + Cs.severity
      }, (0, Es.d)("span", {
        class: "cm-diagnosticText"
      }, Cs.renderMessage ? Cs.renderMessage(ss) : Cs.message), null === (ks = Cs.actions) || void 0 === ks ? void 0 : ks.map(((ts, ks) => {
        let Ps = !1,
          Os = ks => {
            if (ks.preventDefault(), Ps) return;
            Ps = !0;
            let os = zs(ss.state.field(fs).diagnostics, Cs);
            os && ts.apply(ss, os.from, os.to)
          },
          {
            name: hs
          } = ts,
          ps = os[ks] ? hs.indexOf(os[ks]) : -1,
          xs = ps < 0 ? hs : [hs.slice(0, ps), (0, Es.d)("u", hs.slice(ps, ps + 1)), hs.slice(ps + 1)],
          Ds = ts.markClass ? " " + ts.markClass : "";
        return (0, Es.d)("button", {
          type: "button",
          class: "cm-diagnosticAction" + Ds,
          onclick: Os,
          onmousedown: Os,
          "aria-label": ` Action: ${hs}${ps<0?"":` (access key "${os[ks]})"`}.`
        }, xs)
      })), Cs.source && (0, Es.d)("div", {
        class: "cm-diagnosticSource"
      }, Cs.source))
    }
    class Vs extends ks.s {
      constructor(ss) {
        super(), this.sev = ss
      }
      eq(ss) {
        return ss.sev == this.sev
      }
      toDOM() {
        return (0, Es.d)("span", {
          class: "cm-lintPoint cm-lintPoint-" + this.sev
        })
      }
    }
    class Gs {
      constructor(ss, Cs) {
        this.diagnostic = Cs, this.id = "item_" + Math.floor(4294967295 * Math.random()).toString(16), this.dom = ls(ss, Cs, !0), this.dom.id = this.id, this.dom.setAttribute("role", "option")
      }
    }
    class as {
      constructor(ss) {
        this.view = ss, this.items = [];
        this.list = (0, Es.d)("ul", {
          tabIndex: 0,
          role: "listbox",
          "aria-label": this.view.state.phrase("Diagnostics"),
          onkeydown: Cs => {
            if (!(Cs.ctrlKey || Cs.altKey || Cs.metaKey)) {
              if (27 == Cs.keyCode) ws(this.view), this.view.focus();
              else if (38 == Cs.keyCode || 33 == Cs.keyCode) this.moveSelection((this.selectedIndex - 1 + this.items.length) % this.items.length);
              else if (40 == Cs.keyCode || 34 == Cs.keyCode) this.moveSelection((this.selectedIndex + 1) % this.items.length);
              else if (36 == Cs.keyCode) this.moveSelection(0);
              else if (35 == Cs.keyCode) this.moveSelection(this.items.length - 1);
              else if (13 == Cs.keyCode) this.view.focus();
              else {
                if (!(Cs.keyCode >= 65 && Cs.keyCode <= 90 && this.selectedIndex >= 0)) return;
                {
                  let {
                    diagnostic: ts
                  } = this.items[this.selectedIndex], ks = vs(ts.actions);
                  for (let os = 0; os < ks.length; os++)
                    if (ks[os].toUpperCase().charCodeAt(0) == Cs.keyCode) {
                      let Cs = zs(this.view.state.field(fs).diagnostics, ts);
                      Cs && ts.actions[os].apply(ss, Cs.from, Cs.to)
                    }
                }
              }
              Cs.preventDefault()
            }
          },
          onclick: ss => {
            for (let Cs = 0; Cs < this.items.length; Cs++) this.items[Cs].dom.contains(ss.target) && this.moveSelection(Cs)
          }
        }), this.dom = (0, Es.d)("div", {
          class: "cm-panel-lint"
        }, this.list, (0, Es.d)("button", {
          type: "button",
          name: "close",
          "aria-label": this.view.state.phrase("close"),
          onclick: () => ws(this.view)
        }, "\xd7")), this.update()
      }
      get selectedIndex() {
        let ss = this.view.state.field(fs).selected;
        if (!ss) return -1;
        for (let Cs = 0; Cs < this.items.length; Cs++)
          if (this.items[Cs].diagnostic == ss.diagnostic) return Cs;
        return -1
      }
      update() {
        let {
          diagnostics: ss,
          selected: Cs
        } = this.view.state.field(fs), ts = 0, ks = !1, os = null, Es = new Set;
        for (ss.between(0, this.view.state.doc.length, ((ss, Ps, Os) => {
            let {
              spec: zs
            } = Os;
            for (let hs of zs.diagnostics) {
              if (Es.has(hs)) continue;
              Es.add(hs);
              let ss, Ps = -1;
              for (let Cs = ts; Cs < this.items.length; Cs++)
                if (this.items[Cs].diagnostic == hs) {
                  Ps = Cs;
                  break
                } Ps < 0 ? (ss = new Gs(this.view, hs), this.items.splice(ts, 0, ss), ks = !0) : (ss = this.items[Ps], Ps > ts && (this.items.splice(ts, Ps - ts), ks = !0)), Cs && ss.diagnostic == Cs.diagnostic ? ss.dom.hasAttribute("aria-selected") || (ss.dom.setAttribute("aria-selected", "true"), os = ss) : ss.dom.hasAttribute("aria-selected") && ss.dom.removeAttribute("aria-selected"), ts++
            }
          })); ts < this.items.length && !(1 == this.items.length && this.items[0].diagnostic.from < 0);) ks = !0, this.items.pop();
        0 == this.items.length && (this.items.push(new Gs(this.view, {
          from: -1,
          to: -1,
          severity: "info",
          message: this.view.state.phrase("No diagnostics")
        })), ks = !0), os ? (this.list.setAttribute("aria-activedescendant", os.id), this.view.requestMeasure({
          key: this,
          read: () => ({
            sel: os.dom.getBoundingClientRect(),
            panel: this.list.getBoundingClientRect()
          }),
          write: ss => {
            let {
              sel: Cs,
              panel: ts
            } = ss, ks = ts.height / this.list.offsetHeight;
            Cs.top < ts.top ? this.list.scrollTop -= (ts.top - Cs.top) / ks : Cs.bottom > ts.bottom && (this.list.scrollTop += (Cs.bottom - ts.bottom) / ks)
          }
        })) : this.selectedIndex < 0 && this.list.removeAttribute("aria-activedescendant"), ks && this.sync()
      }
      sync() {
        let ss = this.list.firstChild;

        function Cs() {
          let Cs = ss;
          ss = Cs.nextSibling, Cs.remove()
        }
        for (let ts of this.items)
          if (ts.dom.parentNode == this.list) {
            for (; ss != ts.dom;) Cs();
            ss = ts.dom.nextSibling
          } else this.list.insertBefore(ts.dom, ss);
        for (; ss;) Cs()
      }
      moveSelection(ss) {
        if (this.selectedIndex < 0) return;
        let Cs = zs(this.view.state.field(fs).diagnostics, this.items[ss].diagnostic);
        Cs && this.view.dispatch({
          selection: {
            anchor: Cs.from,
            head: Cs.to
          },
          scrollIntoView: !0,
          effects: qs.of(Cs)
        })
      }
      static open(ss) {
        return new as(ss)
      }
    }

    function Fs(ss) {
      return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${arguments.length>1&&void 0!==arguments[1]?arguments[1]:'viewBox="0 0 40 40"'}>${encodeURIComponent(ss)}</svg>')`
    }

    function Bs(ss) {
      return Fs(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${ss}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"')
    }
    const bs = ks.i.baseTheme({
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

    function cs(ss) {
      return "error" == ss ? 4 : "warning" == ss ? 3 : "info" == ss ? 2 : 1
    }

    function Ks(ss) {
      let Cs = "hint",
        ts = 1;
      for (let ks of ss) {
        let ss = cs(ks.severity);
        ss > ts && (ts = ss, Cs = ks.severity)
      }
      return Cs
    }
    ks.l;
    const Rs = [fs, ks.i.Nk.compute([fs], (ss => {
      let {
        selected: Cs,
        panel: ts
      } = ss.field(fs);
      return Cs && ts && Cs.from != Cs.to ? ks.b.set([Hs.range(Cs.from, Cs.to)]) : ks.b.none
    })), (0, ks.T)(Ts, {
      hideOn: hs
    }), bs]
  },
  56090: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => sC,
      e: () => Ms,
      g: () => CC
    });
    var ks = ts(56038),
      os = ts(56034),
      Es = ts(56046);
    const Ps = "function" == typeof String.prototype.normalize ? ss => ss.normalize("NFKD") : ss => ss;
    class Os {
      constructor(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ss.length,
          os = arguments.length > 4 ? arguments[4] : void 0,
          Es = arguments.length > 5 ? arguments[5] : void 0;
        this.test = Es, this.value = {
          from: 0,
          to: 0
        }, this.done = !1, this.matches = [], this.buffer = "", this.bufferPos = 0, this.iter = ss.iterRange(ts, ks), this.bufferStart = ts, this.normalize = os ? ss => os(Ps(ss)) : Ps, this.query = this.normalize(Cs)
      }
      peek() {
        if (this.bufferPos == this.buffer.length) {
          if (this.bufferStart += this.buffer.length, this.iter.next(), this.iter.done) return -1;
          this.bufferPos = 0, this.buffer = this.iter.value
        }
        return (0, os.L)(this.buffer, this.bufferPos)
      }
      next() {
        for (; this.matches.length;) this.matches.pop();
        return this.nextOverlapping()
      }
      nextOverlapping() {
        for (;;) {
          let ss = this.peek();
          if (ss < 0) return this.done = !0, this;
          let Cs = (0, os.db)(ss),
            ts = this.bufferStart + this.bufferPos;
          this.bufferPos += (0, os.P)(ss);
          let ks = this.normalize(Cs);
          if (ks.length)
            for (let os = 0, Es = ts;; os++) {
              let ss = ks.charCodeAt(os),
                Ps = this.match(ss, Es, this.bufferPos + this.bufferStart);
              if (os == ks.length - 1) {
                if (Ps) return this.value = Ps, this;
                break
              }
              Es == ts && os < Cs.length && Cs.charCodeAt(os) == ss && Es++
            }
        }
      }
      match(ss, Cs, ts) {
        let ks = null;
        for (let os = 0; os < this.matches.length; os += 2) {
          let Cs = this.matches[os],
            Es = !1;
          this.query.charCodeAt(Cs) == ss && (Cs == this.query.length - 1 ? ks = {
            from: this.matches[os + 1],
            to: ts
          } : (this.matches[os]++, Es = !0)), Es || (this.matches.splice(os, 2), os -= 2)
        }
        return this.query.charCodeAt(0) == ss && (1 == this.query.length ? ks = {
          from: Cs,
          to: ts
        } : this.matches.push(1, Cs)), ks && this.test && !this.test(ks.from, ks.to, this.buffer, this.bufferStart) && (ks = null), ks
      }
    }
    "undefined" != typeof Symbol && (Os.prototype[Symbol.iterator] = function() {
      return this
    });
    const zs = {
        from: -1,
        to: -1,
        match: /.*/.exec("")
      },
      hs = "gm" + (null == /x/.unicode ? "" : "u");
    class ps {
      constructor(ss, Cs, ts) {
        let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ss.length;
        if (this.text = ss, this.to = os, this.curLine = "", this.done = !1, this.value = zs, /\\[sWDnr]|\n|\r|\[\^/.test(Cs)) return new qs(ss, Cs, ts, ks, os);
        this.re = new RegExp(Cs, hs + ((null === ts || void 0 === ts ? void 0 : ts.ignoreCase) ? "i" : "")), this.test = null === ts || void 0 === ts ? void 0 : ts.test, this.iter = ss.iter();
        let Es = ss.lineAt(ks);
        this.curLineStart = Es.from, this.matchPos = fs(ss, ks), this.getLine(this.curLineStart)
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
          let Cs = this.matchPos <= this.to && this.re.exec(this.curLine);
          if (Cs) {
            let ts = this.curLineStart + Cs.index,
              ks = ts + Cs[0].length;
            if (this.matchPos = fs(this.text, ks + (ts == ks ? 1 : 0)), ts == this.curLineStart + this.curLine.length && this.nextLine(), (ts < ks || ts > this.value.to) && (!this.test || this.test(ts, ks, Cs))) return this.value = {
              from: ts,
              to: ks,
              match: Cs
            }, this;
            ss = this.matchPos - this.curLineStart
          } else {
            if (!(this.curLineStart + this.curLine.length < this.to)) return this.done = !0, this;
            this.nextLine(), ss = 0
          }
        }
      }
    }
    const xs = new WeakMap;
    class Ds {
      constructor(ss, Cs) {
        this.from = ss, this.text = Cs
      }
      get to() {
        return this.from + this.text.length
      }
      static get(ss, Cs, ts) {
        let ks = xs.get(ss);
        if (!ks || ks.from >= ts || ks.to <= Cs) {
          let ks = new Ds(Cs, ss.sliceString(Cs, ts));
          return xs.set(ss, ks), ks
        }
        if (ks.from == Cs && ks.to == ts) return ks;
        let {
          text: os,
          from: Es
        } = ks;
        return Es > Cs && (os = ss.sliceString(Cs, Es) + os, Es = Cs), ks.to < ts && (os += ss.sliceString(ks.to, ts)), xs.set(ss, new Ds(Es, os)), new Ds(Cs, os.slice(Cs - Es, ts - Es))
      }
    }
    class qs {
      constructor(ss, Cs, ts, ks, os) {
        this.text = ss, this.to = os, this.done = !1, this.value = zs, this.matchPos = fs(ss, ks), this.re = new RegExp(Cs, hs + ((null === ts || void 0 === ts ? void 0 : ts.ignoreCase) ? "i" : "")), this.test = null === ts || void 0 === ts ? void 0 : ts.test, this.flat = Ds.get(ss, ks, this.chunkEnd(ks + 5e3))
      }
      chunkEnd(ss) {
        return ss >= this.to ? this.to : this.text.lineAt(ss).to
      }
      next() {
        for (;;) {
          let ss = this.re.lastIndex = this.matchPos - this.flat.from,
            Cs = this.re.exec(this.flat.text);
          if (Cs && !Cs[0] && Cs.index == ss && (this.re.lastIndex = ss + 1, Cs = this.re.exec(this.flat.text)), Cs) {
            let ss = this.flat.from + Cs.index,
              ts = ss + Cs[0].length;
            if ((this.flat.to >= this.to || Cs.index + Cs[0].length <= this.flat.text.length - 10) && (!this.test || this.test(ss, ts, Cs))) return this.value = {
              from: ss,
              to: ts,
              match: Cs
            }, this.matchPos = fs(this.text, ts + (ss == ts ? 1 : 0)), this
          }
          if (this.flat.to == this.to) return this.done = !0, this;
          this.flat = Ds.get(this.text, this.flat.from, this.chunkEnd(this.flat.from + 2 * this.flat.text.length))
        }
      }
    }

    function fs(ss, Cs) {
      if (Cs >= ss.length) return Cs;
      let ts, ks = ss.lineAt(Cs);
      for (; Cs < ks.to && (ts = ks.text.charCodeAt(Cs - ks.from)) >= 56320 && ts < 57344;) Cs++;
      return Cs
    }
    "undefined" != typeof Symbol && (ps.prototype[Symbol.iterator] = qs.prototype[Symbol.iterator] = function() {
      return this
    });
    const Hs = {
        highlightWordAroundCursor: !1,
        minSelectionLength: 1,
        maxMatches: 100,
        wholeWords: !1
      },
      Ts = os.q.define({
        combine: ss => (0, os.T)(ss, Hs, {
          highlightWordAroundCursor: (ss, Cs) => ss || Cs,
          minSelectionLength: Math.min,
          maxMatches: Math.min
        })
      });

    function Ms(ss) {
      let Cs = [us, Ss];
      return ss && Cs.push(Ts.of(ss)), Cs
    }
    const ws = ks.b.mark({
        class: "cm-selectionMatch"
      }),
      Xs = ks.b.mark({
        class: "cm-selectionMatch cm-selectionMatch-main"
      });

    function As(ss, Cs, ts, ks) {
      return (0 == ts || ss(Cs.sliceDoc(ts - 1, ts)) != os.g.Word) && (ks == Cs.doc.length || ss(Cs.sliceDoc(ks, ks + 1)) != os.g.Word)
    }
    const Ss = ks.p.fromClass(class {
        constructor(ss) {
          this.Nk = this.getDeco(ss)
        }
        update(ss) {
          (ss.selectionSet || ss.docChanged || ss.viewportChanged) && (this.Nk = this.getDeco(ss.view))
        }
        getDeco(ss) {
          let Cs = ss.state.facet(Ts),
            {
              state: ts
            } = ss,
            Es = ts.selection;
          if (Es.LT.length > 1) return ks.b.none;
          let Ps, zs = Es.main,
            hs = null;
          if (zs.empty) {
            if (!Cs.highlightWordAroundCursor) return ks.b.none;
            let ss = ts.wordAt(zs.head);
            if (!ss) return ks.b.none;
            hs = ts.charCategorizer(zs.head), Ps = ts.sliceDoc(ss.from, ss.to)
          } else {
            let ss = zs.to - zs.from;
            if (ss < Cs.minSelectionLength || ss > 200) return ks.b.none;
            if (Cs.wholeWords) {
              if (Ps = ts.sliceDoc(zs.from, zs.to), hs = ts.charCategorizer(zs.head), !As(hs, ts, zs.from, zs.to) || ! function(ss, Cs, ts, ks) {
                  return ss(Cs.sliceDoc(ts, ts + 1)) == os.g.Word && ss(Cs.sliceDoc(ks - 1, ks)) == os.g.Word
                }(hs, ts, zs.from, zs.to)) return ks.b.none
            } else if (Ps = ts.sliceDoc(zs.from, zs.to), !Ps) return ks.b.none
          }
          let ps = [];
          for (let os of ss.uks) {
            let ss = new Os(ts.doc, Ps, os.from, os.to);
            for (; !ss.next().done;) {
              let {
                from: os,
                to: Es
              } = ss.value;
              if ((!hs || As(hs, ts, os, Es)) && (zs.empty && os <= zs.from && Es >= zs.to ? ps.push(Xs.range(os, Es)) : (os >= zs.to || Es <= zs.from) && ps.push(ws.range(os, Es)), ps.length > Cs.maxMatches)) return ks.b.none
            }
          }
          return ks.b.set(ps)
        }
      }, {
        Nk: ss => ss.Nk
      }),
      us = ks.i.baseTheme({
        ".cm-selectionMatch": {
          backgroundColor: "#99ff7780"
        },
        ".cm-searchMatch .cm-selectionMatch": {
          backgroundColor: "transparent"
        }
      });
    const ns = os.q.define({
      combine: ss => (0, os.T)(ss, {
        top: !1,
        caseSensitive: !1,
        literal: !1,
        regexp: !1,
        wholeWord: !1,
        createPanel: ss => new tC(ss),
        scrollToMatch: ss => ks.i.scrollIntoView(ss)
      })
    });
    class vs {
      constructor(ss) {
        this.search = ss.search, this.caseSensitive = !!ss.caseSensitive, this.literal = !!ss.literal, this.regexp = !!ss.regexp, this.replace = ss.replace || "", this.valid = !!this.search && (!this.regexp || function(ss) {
          try {
            return new RegExp(ss, hs), !0
          } catch (Cs) {
            return !1
          }
        }(this.search)), this.unquoted = this.unquote(this.search), this.wholeWord = !!ss.wholeWord, this.test = ss.test
      }
      unquote(ss) {
        return this.literal ? ss : ss.replace(/\\([nrt\\])/g, ((ss, Cs) => "n" == Cs ? "\n" : "r" == Cs ? "\r" : "t" == Cs ? "\t" : "\\"))
      }
      eq(ss) {
        return this.search == ss.search && this.replace == ss.replace && this.caseSensitive == ss.caseSensitive && this.regexp == ss.regexp && this.wholeWord == ss.wholeWord && this.test == ss.test
      }
      create() {
        return this.regexp ? new bs(this) : new Gs(this)
      }
      getCursor(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ts = arguments.length > 2 ? arguments[2] : void 0,
          ks = ss.doc ? ss : os.m.create({
            doc: ss
          });
        return null == ts && (ts = ks.doc.length), this.regexp ? as(this, ks, Cs, ts) : Vs(this, ks, Cs, ts)
      }
    }
    class ls {
      constructor(ss) {
        this.spec = ss
      }
    }

    function Vs(ss, Cs, ts, ks) {
      let Es;
      var Ps, zs;
      return ss.wholeWord && (Ps = Cs.doc, zs = Cs.charCategorizer(Cs.selection.main.head), Es = (ss, Cs, ts, ks) => ((ks > ss || ks + ts.length < Cs) && (ks = Math.max(0, ss - 2), ts = Ps.sliceString(ks, Math.min(Ps.length, Cs + 2))), (zs(Fs(ts, ss - ks)) != os.g.Word || zs(Bs(ts, ss - ks)) != os.g.Word) && (zs(Bs(ts, Cs - ks)) != os.g.Word || zs(Fs(ts, Cs - ks)) != os.g.Word))), ss.test && (Es = function(ss, Cs, ts) {
        return (ks, os, Es, Ps) => {
          if (ts && !ts(ks, os, Es, Ps)) return !1;
          let Os = ks >= Ps && os <= Ps + Es.length ? Es.slice(ks - Ps, os - Ps) : Cs.doc.sliceString(ks, os);
          return ss(Os, Cs, ks, os)
        }
      }(ss.test, Cs, Es)), new Os(Cs.doc, ss.unquoted, ts, ks, ss.caseSensitive ? void 0 : ss => ss.toLowerCase(), Es)
    }
    class Gs extends ls {
      constructor(ss) {
        super(ss)
      }
      nextMatch(ss, Cs, ts) {
        let ks = Vs(this.spec, ss, ts, ss.doc.length).nextOverlapping();
        if (ks.done) {
          let ts = Math.min(ss.doc.length, Cs + this.spec.unquoted.length);
          ks = Vs(this.spec, ss, 0, ts).nextOverlapping()
        }
        return ks.done || ks.value.from == Cs && ks.value.to == ts ? null : ks.value
      }
      prevMatchInRange(ss, Cs, ts) {
        for (let ks = ts;;) {
          let ts = Math.max(Cs, ks - 1e4 - this.spec.unquoted.length),
            os = Vs(this.spec, ss, ts, ks),
            Es = null;
          for (; !os.nextOverlapping().done;) Es = os.value;
          if (Es) return Es;
          if (ts == Cs) return null;
          ks -= 1e4
        }
      }
      prevMatch(ss, Cs, ts) {
        let ks = this.prevMatchInRange(ss, 0, Cs);
        return ks || (ks = this.prevMatchInRange(ss, Math.max(0, ts - this.spec.unquoted.length), ss.doc.length)), !ks || ks.from == Cs && ks.to == ts ? null : ks
      }
      getReplacement(ss) {
        return this.spec.unquote(this.spec.replace)
      }
      matchAll(ss, Cs) {
        let ts = Vs(this.spec, ss, 0, ss.doc.length),
          ks = [];
        for (; !ts.next().done;) {
          if (ks.length >= Cs) return null;
          ks.push(ts.value)
        }
        return ks
      }
      highlight(ss, Cs, ts, ks) {
        let os = Vs(this.spec, ss, Math.max(0, Cs - this.spec.unquoted.length), Math.min(ts + this.spec.unquoted.length, ss.doc.length));
        for (; !os.next().done;) ks(os.value.from, os.value.to)
      }
    }

    function as(ss, Cs, ts, ks) {
      let Es;
      var Ps;
      return ss.wholeWord && (Ps = Cs.charCategorizer(Cs.selection.main.head), Es = (ss, Cs, ts) => !ts[0].length || (Ps(Fs(ts.input, ts.index)) != os.g.Word || Ps(Bs(ts.input, ts.index)) != os.g.Word) && (Ps(Bs(ts.input, ts.index + ts[0].length)) != os.g.Word || Ps(Fs(ts.input, ts.index + ts[0].length)) != os.g.Word)), ss.test && (Es = function(ss, Cs, ts) {
        return (ks, os, Es) => (!ts || ts(ks, os, Es)) && ss(Es[0], Cs, ks, os)
      }(ss.test, Cs, Es)), new ps(Cs.doc, ss.search, {
        ignoreCase: !ss.caseSensitive,
        test: Es
      }, ts, ks)
    }

    function Fs(ss, Cs) {
      return ss.slice((0, os.X)(ss, Cs, !1), Cs)
    }

    function Bs(ss, Cs) {
      return ss.slice(Cs, (0, os.X)(ss, Cs))
    }
    class bs extends ls {
      nextMatch(ss, Cs, ts) {
        let ks = as(this.spec, ss, ts, ss.doc.length).next();
        return ks.done && (ks = as(this.spec, ss, 0, Cs).next()), ks.done ? null : ks.value
      }
      prevMatchInRange(ss, Cs, ts) {
        for (let ks = 1;; ks++) {
          let os = Math.max(Cs, ts - 1e4 * ks),
            Es = as(this.spec, ss, os, ts),
            Ps = null;
          for (; !Es.next().done;) Ps = Es.value;
          if (Ps && (os == Cs || Ps.from > os + 10)) return Ps;
          if (os == Cs) return null
        }
      }
      prevMatch(ss, Cs, ts) {
        return this.prevMatchInRange(ss, 0, Cs) || this.prevMatchInRange(ss, ts, ss.doc.length)
      }
      getReplacement(ss) {
        return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g, ((Cs, ts) => {
          if ("&" == ts) return ss.match[0];
          if ("$" == ts) return "$";
          for (let ks = ts.length; ks > 0; ks--) {
            let Cs = +ts.slice(0, ks);
            if (Cs > 0 && Cs < ss.match.length) return ss.match[Cs] + ts.slice(ks)
          }
          return Cs
        }))
      }
      matchAll(ss, Cs) {
        let ts = as(this.spec, ss, 0, ss.doc.length),
          ks = [];
        for (; !ts.next().done;) {
          if (ks.length >= Cs) return null;
          ks.push(ts.value)
        }
        return ks
      }
      highlight(ss, Cs, ts, ks) {
        let os = as(this.spec, ss, Math.max(0, Cs - 250), Math.min(ts + 250, ss.doc.length));
        for (; !os.next().done;) ks(os.value.from, os.value.to)
      }
    }
    const cs = os.C.define(),
      Ks = os.C.define(),
      Rs = os.D.define({
        create: ss => new Ls(ds(ss).create(), null),
        update(ss, Cs) {
          for (let ts of Cs.effects) ts.is(cs) ? ss = new Ls(ts.value.create(), ss.panel) : ts.is(Ks) && (ss = new Ls(ss.query, ts.value ? Ys : null));
          return ss
        },
        provide: ss => ks.kb.from(ss, (ss => ss.panel))
      });
    class Ls {
      constructor(ss, Cs) {
        this.query = ss, this.panel = Cs
      }
    }
    const gs = ks.b.mark({
        class: "cm-searchMatch"
      }),
      Us = ks.b.mark({
        class: "cm-searchMatch cm-searchMatch-selected"
      }),
      ys = ks.p.fromClass(class {
        constructor(ss) {
          this.view = ss, this.Nk = this.highlight(ss.state.field(Rs))
        }
        update(ss) {
          let Cs = ss.state.field(Rs);
          (Cs != ss.startState.field(Rs) || ss.docChanged || ss.selectionSet || ss.viewportChanged) && (this.Nk = this.highlight(Cs))
        }
        highlight(ss) {
          let {
            query: Cs,
            panel: ts
          } = ss;
          if (!ts || !Cs.spec.valid) return ks.b.none;
          let {
            view: Es
          } = this, Ps = new os.w;
          for (let ks = 0, os = Es.uks, Os = os.length; ks < Os; ks++) {
            let {
              from: ss,
              to: ts
            } = os[ks];
            for (; ks < Os - 1 && ts > os[ks + 1].from - 500;) ts = os[++ks].to;
            Cs.highlight(Es.state, ss, ts, ((ss, Cs) => {
              let ts = Es.state.selection.LT.some((ts => ts.from == ss && ts.to == Cs));
              Ps.add(ss, Cs, ts ? Us : gs)
            }))
          }
          return Ps.finish()
        }
      }, {
        Nk: ss => ss.Nk
      });

    function Ws(ss) {
      return Cs => {
        let ts = Cs.state.field(Rs, !1);
        return ts && ts.query.spec.valid ? ss(Cs, ts) : ms(Cs)
      }
    }
    const is = Ws(((ss, Cs) => {
        let {
          query: ts
        } = Cs, {
          to: ks
        } = ss.state.selection.main, Es = ts.nextMatch(ss.state, ks, ks);
        if (!Es) return !1;
        let Ps = os.j.single(Es.from, Es.to),
          Os = ss.state.facet(ns);
        return ss.dispatch({
          selection: Ps,
          effects: [PC(ss, Es), Os.scrollToMatch(Ps.main, ss)],
          userEvent: "select.search"
        }), Ns(ss), !0
      })),
      rs = Ws(((ss, Cs) => {
        let {
          query: ts
        } = Cs, {
          state: ks
        } = ss, {
          from: Es
        } = ks.selection.main, Ps = ts.prevMatch(ks, Es, Es);
        if (!Ps) return !1;
        let Os = os.j.single(Ps.from, Ps.to),
          zs = ss.state.facet(ns);
        return ss.dispatch({
          selection: Os,
          effects: [PC(ss, Ps), zs.scrollToMatch(Os.main, ss)],
          userEvent: "select.search"
        }), Ns(ss), !0
      })),
      Zs = Ws(((ss, Cs) => {
        let {
          query: ts
        } = Cs, ks = ts.matchAll(ss.state, 1e3);
        return !(!ks || !ks.length) && (ss.dispatch({
          selection: os.j.create(ks.map((ss => os.j.range(ss.from, ss.to)))),
          userEvent: "select.search.matches"
        }), !0)
      })),
      Qs = Ws(((ss, Cs) => {
        let {
          query: ts
        } = Cs, {
          state: Es
        } = ss, {
          from: Ps,
          to: Os
        } = Es.selection.main;
        if (Es.readOnly) return !1;
        let zs = ts.nextMatch(Es, Ps, Ps);
        if (!zs) return !1;
        let hs, ps, xs = zs,
          Ds = [],
          qs = [];
        xs.from == Ps && xs.to == Os && (ps = Es.toText(ts.getReplacement(xs)), Ds.push({
          from: xs.from,
          to: xs.to,
          insert: ps
        }), xs = ts.nextMatch(Es, xs.from, xs.to), qs.push(ks.i.announce.of(Es.phrase("replaced match on line $", Es.doc.lineAt(Ps).number) + ".")));
        let fs = ss.state.changes(Ds);
        return xs && (hs = os.j.single(xs.from, xs.to).map(fs), qs.push(PC(ss, xs)), qs.push(Es.facet(ns).scrollToMatch(hs.main, ss))), ss.dispatch({
          changes: fs,
          selection: hs,
          effects: qs,
          userEvent: "input.replace"
        }), !0
      })),
      Is = Ws(((ss, Cs) => {
        let {
          query: ts
        } = Cs;
        if (ss.state.readOnly) return !1;
        let os = ts.matchAll(ss.state, 1e9).map((ss => {
          let {
            from: Cs,
            to: ks
          } = ss;
          return {
            from: Cs,
            to: ks,
            insert: ts.getReplacement(ss)
          }
        }));
        if (!os.length) return !1;
        let Es = ss.state.phrase("replaced $ matches", os.length) + ".";
        return ss.dispatch({
          changes: os,
          effects: ks.i.announce.of(Es),
          userEvent: "input.replace.all"
        }), !0
      }));

    function Ys(ss) {
      return ss.state.facet(ns).createPanel(ss)
    }

    function ds(ss, Cs) {
      var ts, ks, os, Es, Ps;
      let Os = ss.selection.main,
        zs = Os.empty || Os.to > Os.from + 100 ? "" : ss.sliceDoc(Os.from, Os.to);
      if (Cs && !zs) return Cs;
      let hs = ss.facet(ns);
      return new vs({
        search: (null !== (ts = null === Cs || void 0 === Cs ? void 0 : Cs.literal) && void 0 !== ts ? ts : hs.literal) ? zs : zs.replace(/\n/g, "\\n"),
        caseSensitive: null !== (ks = null === Cs || void 0 === Cs ? void 0 : Cs.caseSensitive) && void 0 !== ks ? ks : hs.caseSensitive,
        literal: null !== (os = null === Cs || void 0 === Cs ? void 0 : Cs.literal) && void 0 !== os ? os : hs.literal,
        regexp: null !== (Es = null === Cs || void 0 === Cs ? void 0 : Cs.regexp) && void 0 !== Es ? Es : hs.regexp,
        wholeWord: null !== (Ps = null === Cs || void 0 === Cs ? void 0 : Cs.wholeWord) && void 0 !== Ps ? Ps : hs.wholeWord
      })
    }

    function es(ss) {
      let Cs = (0, ks.D)(ss, Ys);
      return Cs && Cs.dom.querySelector("[main-field]")
    }

    function Ns(ss) {
      let Cs = es(ss);
      Cs && Cs == ss.root.activeElement && Cs.select()
    }
    const ms = ss => {
        let Cs = ss.state.field(Rs, !1);
        if (Cs && Cs.panel) {
          let ts = es(ss);
          if (ts && ts != ss.root.activeElement) {
            let ks = ds(ss.state, Cs.query.spec);
            ks.valid && ss.dispatch({
              effects: cs.of(ks)
            }), ts.focus(), ts.select()
          }
        } else ss.dispatch({
          effects: [Ks.of(!0), Cs ? cs.of(ds(ss.state, Cs.query.spec)) : os.C.appendConfig.of(zC)]
        });
        return !0
      },
      sC = ss => {
        let Cs = ss.state.field(Rs, !1);
        if (!Cs || !Cs.panel) return !1;
        let ts = (0, ks.D)(ss, Ys);
        return ts && ts.dom.contains(ss.root.activeElement) && ss.focus(), ss.dispatch({
          effects: Ks.of(!1)
        }), !0
      },
      CC = [{
        key: "Mod-f",
        run: ms,
        scope: "editor search-panel"
      }, {
        key: "F3",
        run: is,
        shift: rs,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Mod-g",
        run: is,
        shift: rs,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Escape",
        run: sC,
        scope: "editor search-panel"
      }, {
        key: "Mod-Shift-l",
        run: ss => {
          let {
            state: Cs,
            dispatch: ts
          } = ss, ks = Cs.selection;
          if (ks.LT.length > 1 || ks.main.empty) return !1;
          let {
            from: Es,
            to: Ps
          } = ks.main, zs = [], hs = 0;
          for (let ps = new Os(Cs.doc, Cs.sliceDoc(Es, Ps)); !ps.next().done;) {
            if (zs.length > 1e3) return !1;
            ps.value.from == Es && (hs = zs.length), zs.push(os.j.range(ps.value.from, ps.value.to))
          }
          return ts(Cs.update({
            selection: os.j.create(zs, hs),
            userEvent: "select.search.matches"
          })), !0
        }
      }, {
        key: "Mod-Alt-g",
        run: ss => {
          let {
            state: Cs
          } = ss, ts = String(Cs.doc.lineAt(ss.state.selection.main.head).number), {
            close: Es,
            result: Ps
          } = (0, ks.ib)(ss, {
            label: Cs.phrase("Go to line"),
            input: {
              type: "text",
              name: "line",
              value: ts
            },
            focus: !0,
            submitLabel: Cs.phrase("go")
          });
          return Ps.then((ts => {
            let Ps = ts && /^([+-])?(\d+)?(:\d+)?(%)?$/.exec(ts.elements.line.value);
            if (!Ps) return void ss.dispatch({
              effects: Es
            });
            let Os = Cs.doc.lineAt(Cs.selection.main.head),
              [, zs, hs, ps, xs] = Ps,
              Ds = ps ? +ps.slice(1) : 0,
              qs = hs ? +hs : Os.number;
            if (hs && xs) {
              let ss = qs / 100;
              zs && (ss = ss * ("-" == zs ? -1 : 1) + Os.number / Cs.doc.lines), qs = Math.round(Cs.doc.lines * ss)
            } else hs && zs && (qs = qs * ("-" == zs ? -1 : 1) + Os.number);
            let fs = Cs.doc.line(Math.max(1, Math.min(Cs.doc.lines, qs))),
              Hs = os.j.cursor(fs.from + Math.max(0, Math.min(Ds, fs.length)));
            ss.dispatch({
              effects: [Es, ks.i.scrollIntoView(Hs.from, {
                y: "center"
              })],
              selection: Hs
            })
          })), !0
        }
      }, {
        key: "Mod-d",
        run: ss => {
          let {
            state: Cs,
            dispatch: ts
          } = ss, {
            LT: Es
          } = Cs.selection;
          if (Es.some((ss => ss.from === ss.to))) return (ss => {
            let {
              state: Cs,
              dispatch: ts
            } = ss, {
              selection: ks
            } = Cs, Es = os.j.create(ks.LT.map((ss => Cs.wordAt(ss.head) || os.j.cursor(ss.head))), ks.mainIndex);
            return !Es.eq(ks) && (ts(Cs.update({
              selection: Es
            })), !0)
          })({
            state: Cs,
            dispatch: ts
          });
          let Ps = Cs.sliceDoc(Es[0].from, Es[0].to);
          if (Cs.selection.LT.some((ss => Cs.sliceDoc(ss.from, ss.to) != Ps))) return !1;
          let zs = function(ss, Cs) {
            let {
              main: ts,
              LT: ks
            } = ss.selection, os = ss.wordAt(ts.head), Es = os && os.from == ts.from && os.to == ts.to;
            for (let Ps = !1, zs = new Os(ss.doc, Cs, ks[ks.length - 1].to);;) {
              if (zs.next(), !zs.done) {
                if (Ps && ks.some((ss => ss.from == zs.value.from))) continue;
                if (Es) {
                  let Cs = ss.wordAt(zs.value.from);
                  if (!Cs || Cs.from != zs.value.from || Cs.to != zs.value.to) continue
                }
                return zs.value
              }
              if (Ps) return null;
              zs = new Os(ss.doc, Cs, 0, Math.max(0, ks[ks.length - 1].from - 1)), Ps = !0
            }
          }(Cs, Ps);
          return !!zs && (ts(Cs.update({
            selection: Cs.selection.addRange(os.j.range(zs.from, zs.to), !1),
            effects: ks.i.scrollIntoView(zs.to)
          })), !0)
        },
        preventDefault: !0
      }];
    class tC {
      constructor(ss) {
        this.view = ss;
        let Cs = this.query = ss.state.field(Rs).query.spec;

        function ts(ss, Cs, ts) {
          return (0, Es.d)("button", {
            class: "cm-button",
            name: ss,
            onclick: Cs,
            type: "button"
          }, ts)
        }
        this.commit = this.commit.bind(this), this.searchField = (0, Es.d)("input", {
          value: Cs.search,
          placeholder: kC(ss, "Find"),
          "aria-label": kC(ss, "Find"),
          class: "cm-textfield",
          name: "search",
          form: "",
          "main-field": "true",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.replaceField = (0, Es.d)("input", {
          value: Cs.replace,
          placeholder: kC(ss, "Replace"),
          "aria-label": kC(ss, "Replace"),
          class: "cm-textfield",
          name: "replace",
          form: "",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.caseField = (0, Es.d)("input", {
          type: "checkbox",
          name: "case",
          form: "",
          checked: Cs.caseSensitive,
          onchange: this.commit
        }), this.reField = (0, Es.d)("input", {
          type: "checkbox",
          name: "re",
          form: "",
          checked: Cs.regexp,
          onchange: this.commit
        }), this.wordField = (0, Es.d)("input", {
          type: "checkbox",
          name: "word",
          form: "",
          checked: Cs.wholeWord,
          onchange: this.commit
        }), this.dom = (0, Es.d)("div", {
          onkeydown: ss => this.keydown(ss),
          class: "cm-search"
        }, [this.searchField, ts("next", (() => is(ss)), [kC(ss, "next")]), ts("prev", (() => rs(ss)), [kC(ss, "previous")]), ts("select", (() => Zs(ss)), [kC(ss, "all")]), (0, Es.d)("label", null, [this.caseField, kC(ss, "match case")]), (0, Es.d)("label", null, [this.reField, kC(ss, "regexp")]), (0, Es.d)("label", null, [this.wordField, kC(ss, "by word")]), ...ss.state.readOnly ? [] : [(0, Es.d)("br"), this.replaceField, ts("replace", (() => Qs(ss)), [kC(ss, "replace")]), ts("replaceAll", (() => Is(ss)), [kC(ss, "replace all")])], (0, Es.d)("button", {
          name: "close",
          onclick: () => sC(ss),
          "aria-label": kC(ss, "close"),
          type: "button"
        }, ["\xd7"])])
      }
      commit() {
        let ss = new vs({
          search: this.searchField.value,
          caseSensitive: this.caseField.checked,
          regexp: this.reField.checked,
          wholeWord: this.wordField.checked,
          replace: this.replaceField.value
        });
        ss.eq(this.query) || (this.query = ss, this.view.dispatch({
          effects: cs.of(ss)
        }))
      }
      keydown(ss) {
        (0, ks.eb)(this.view, ss, "search-panel") ? ss.preventDefault(): 13 == ss.keyCode && ss.target == this.searchField ? (ss.preventDefault(), (ss.shiftKey ? rs : is)(this.view)) : 13 == ss.keyCode && ss.target == this.replaceField && (ss.preventDefault(), Qs(this.view))
      }
      update(ss) {
        for (let Cs of ss.transactions)
          for (let ss of Cs.effects) ss.is(cs) && !ss.value.eq(this.query) && this.setQuery(ss.value)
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
        return this.view.state.facet(ns).top
      }
    }

    function kC(ss, Cs) {
      return ss.state.phrase(Cs)
    }
    const oC = 30,
      EC = /[\s\.,:;?!]/;

    function PC(ss, Cs) {
      let {
        from: ts,
        to: os
      } = Cs, Es = ss.state.doc.lineAt(ts), Ps = ss.state.doc.lineAt(os).to, Os = Math.max(Es.from, ts - oC), zs = Math.min(Ps, os + oC), hs = ss.state.sliceDoc(Os, zs);
      if (Os != Es.from)
        for (let ks = 0; ks < oC; ks++)
          if (!EC.test(hs[ks + 1]) && EC.test(hs[ks])) {
            hs = hs.slice(ks);
            break
          } if (zs != Ps)
        for (let ks = hs.length - 1; ks > hs.length - oC; ks--)
          if (!EC.test(hs[ks - 1]) && EC.test(hs[ks])) {
            hs = hs.slice(0, ks);
            break
          } return ks.i.announce.of(`${ss.state.phrase("current match")}. ${hs} ${ss.state.phrase("on line")} ${Es.number}.`)
    }
    const OC = ks.i.baseTheme({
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
      zC = [Rs, os.v.low(ys), OC]
  },
  56038: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => bs,
      f: () => xC,
      i: () => Bo,
      l: () => xP,
      p: () => mC,
      s: () => Fs,
      v: () => RE,
      z: () => tE,
      A: () => xE,
      D: () => tP,
      F: () => jE,
      J: () => TP,
      O: () => nE,
      M: () => LP,
      Q: () => XE,
      T: () => mE,
      V: () => yo,
      W: () => bP,
      Z: () => YC,
      ab: () => GE,
      bb: () => bE,
      eb: () => ro,
      ib: () => OP,
      kb: () => PP,
      lb: () => JE
    });
    for (var ks = ts(56034), os = ts(56041), Es = {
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
      }, Ps = {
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
      }, Os = "undefined" != typeof navigator && /Mac/.test(navigator.platform), zs = "undefined" != typeof navigator && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent), hs = 0; hs < 10; hs++) Es[48 + hs] = Es[96 + hs] = String(hs);
    for (hs = 1; hs <= 24; hs++) Es[hs + 111] = "F" + hs;
    for (hs = 65; hs <= 90; hs++) Es[hs] = String.fromCharCode(hs + 32), Ps[hs] = String.fromCharCode(hs);
    for (var ps in Es) Ps.hasOwnProperty(ps) || (Ps[ps] = Es[ps]);
    var xs = ts(56046);
    let Ds = "undefined" != typeof navigator ? navigator : {
        userAgent: "",
        vendor: "",
        platform: ""
      },
      qs = "undefined" != typeof document ? document : {
        documentElement: {
          style: {}
        }
      };
    const fs = /Edge\/(\d+)/.exec(Ds.userAgent),
      Hs = /MSIE \d/.test(Ds.userAgent),
      Ts = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(Ds.userAgent),
      Ms = !!(Hs || Ts || fs),
      ws = !Ms && /gecko\/(\d+)/i.test(Ds.userAgent),
      Xs = !Ms && /Chrome\/(\d+)/.exec(Ds.userAgent),
      As = "webkitFontSmoothing" in qs.documentElement.style,
      Ss = !Ms && /Apple Computer/.test(Ds.vendor),
      us = Ss && (/Mobile\/\w+/.test(Ds.userAgent) || Ds.maxTouchPoints > 2);
    var ns = {
      mac: us || /Mac/.test(Ds.platform),
      windows: /Win/.test(Ds.platform),
      linux: /Linux|X11/.test(Ds.platform),
      ie: Ms,
      ie_version: Hs ? qs.documentMode || 6 : Ts ? +Ts[1] : fs ? +fs[1] : 0,
      gecko: ws,
      gecko_version: ws ? +(/Firefox\/(\d+)/.exec(Ds.userAgent) || [0, 0])[1] : 0,
      chrome: !!Xs,
      chrome_version: Xs ? +Xs[1] : 0,
      ios: us,
      android: /Android\b/.test(Ds.userAgent),
      webkit: As,
      webkit_version: As ? +(/\bAppleWebKit\/(\d+)/.exec(Ds.userAgent) || [0, 0])[1] : 0,
      safari: Ss,
      safari_version: Ss ? +(/\bVersion\/(\d+(\.\d+)?)/.exec(Ds.userAgent) || [0, 0])[1] : 0,
      tabSize: null != qs.documentElement.style.tabSize ? "tab-size" : "-moz-tab-size"
    };

    function vs(ss, Cs) {
      for (let ts in ss) "class" == ts && Cs.class ? Cs.class += " " + ss.class : "style" == ts && Cs.style ? Cs.style += ";" + ss.style : Cs[ts] = ss[ts];
      return Cs
    }
    const ls = Object.create(null);

    function Vs(ss, Cs, ts) {
      if (ss == Cs) return !0;
      ss || (ss = ls), Cs || (Cs = ls);
      let ks = Object.keys(ss),
        os = Object.keys(Cs);
      if (ks.length - (ts && ks.indexOf(ts) > -1 ? 1 : 0) != os.length - (ts && os.indexOf(ts) > -1 ? 1 : 0)) return !1;
      for (let Es of ks)
        if (Es != ts && (-1 == os.indexOf(Es) || ss[Es] !== Cs[Es])) return !1;
      return !0
    }

    function Gs(ss, Cs, ts) {
      let ks = !1;
      if (Cs)
        for (let os in Cs) ts && os in ts || (ks = !0, "style" == os ? ss.style.cssText = "" : ss.removeAttribute(os));
      if (ts)
        for (let os in ts) Cs && Cs[os] == ts[os] || (ks = !0, "style" == os ? ss.style.cssText = ts[os] : ss.setAttribute(os, ts[os]));
      return ks
    }

    function as(ss) {
      let Cs = Object.create(null);
      for (let ts = 0; ts < ss.attributes.length; ts++) {
        let ks = ss.attributes[ts];
        Cs[ks.name] = ks.value
      }
      return Cs
    }
    class Fs {
      eq(ss) {
        return !1
      }
      updateDOM(ss, Cs, ts) {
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
      coordsAt(ss, Cs, ts) {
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
    class bs extends ks.z {
      constructor(ss, Cs, ts, ks) {
        super(), this.startSide = ss, this.endSide = Cs, this.widget = ts, this.spec = ks
      }
      get heightRelevant() {
        return !1
      }
      static mark(ss) {
        return new cs(ss)
      }
      static widget(ss) {
        let Cs = Math.max(-1e4, Math.min(1e4, ss.side || 0)),
          ts = !!ss.block;
        return Cs += ts && !ss.inlineOrder ? Cs > 0 ? 3e8 : -4e8 : Cs > 0 ? 1e8 : -1e8, new Rs(ss, Cs, Cs, ts, ss.widget || null, !1)
      }
      static replace(ss) {
        let Cs, ts, ks = !!ss.block;
        if (ss.isBlockGap) Cs = -5e8, ts = 4e8;
        else {
          let {
            start: os,
            end: Es
          } = Ls(ss, ks);
          Cs = (os ? ks ? -3e8 : -1 : 5e8) - 1, ts = 1 + (Es ? ks ? 2e8 : 1 : -6e8)
        }
        return new Rs(ss, Cs, ts, ks, ss.widget || null, !0)
      }
      static line(ss) {
        return new Ks(ss)
      }
      static set(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return ks.y.of(ss, Cs)
      }
      hasHeight() {
        return !!this.widget && this.widget.estimatedHeight > -1
      }
    }
    bs.none = ks.y.empty;
    class cs extends bs {
      constructor(ss) {
        let {
          start: Cs,
          end: ts
        } = Ls(ss);
        super(Cs ? -1 : 5e8, ts ? 1 : -6e8, null, ss), this.tagName = ss.tagName || "span", this.attrs = ss.class && ss.attributes ? vs(ss.attributes, {
          class: ss.class
        }) : ss.class ? {
          class: ss.class
        } : ss.attributes || ls
      }
      eq(ss) {
        return this == ss || ss instanceof cs && this.tagName == ss.tagName && Vs(this.attrs, ss.attrs)
      }
      range(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss;
        if (ss >= Cs) throw new RangeError("Mark decorations may not be empty");
        return super.range(ss, Cs)
      }
    }
    cs.prototype.point = !1;
    class Ks extends bs {
      constructor(ss) {
        super(-2e8, -2e8, null, ss)
      }
      eq(ss) {
        return ss instanceof Ks && this.spec.class == ss.spec.class && Vs(this.spec.attributes, ss.spec.attributes)
      }
      range(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss;
        if (Cs != ss) throw new RangeError("Line decoration ranges must be zero-length");
        return super.range(ss, Cs)
      }
    }
    Ks.prototype.mapMode = ks.s.TrackBefore, Ks.prototype.point = !0;
    class Rs extends bs {
      constructor(ss, Cs, ts, os, Es, Ps) {
        super(Cs, ts, Es, ss), this.block = os, this.isReplace = Ps, this.mapMode = os ? Cs <= 0 ? ks.s.TrackBefore : ks.s.TrackAfter : ks.s.TrackDel
      }
      get type() {
        return this.startSide != this.endSide ? Bs.WidgetRange : this.startSide <= 0 ? Bs.WidgetBefore : Bs.WidgetAfter
      }
      get heightRelevant() {
        return this.block || !!this.widget && (this.widget.estimatedHeight >= 5 || this.widget.lineBreaks > 0)
      }
      eq(ss) {
        return ss instanceof Rs && (Cs = this.widget, ts = ss.widget, Cs == ts || !!(Cs && ts && Cs.compare(ts))) && this.block == ss.block && this.startSide == ss.startSide && this.endSide == ss.endSide;
        var Cs, ts
      }
      range(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss;
        if (this.isReplace && (ss > Cs || ss == Cs && this.startSide > 0 && this.endSide <= 0)) throw new RangeError("Invalid range for replacement decoration");
        if (!this.isReplace && Cs != ss) throw new RangeError("Widget decorations can only have zero-length ranges");
        return super.range(ss, Cs)
      }
    }

    function Ls(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        {
          inclusiveStart: ts,
          inclusiveEnd: ks
        } = ss;
      return null == ts && (ts = ss.inclusive), null == ks && (ks = ss.inclusive), {
        start: null !== ts && void 0 !== ts ? ts : Cs,
        end: null !== ks && void 0 !== ks ? ks : Cs
      }
    }

    function gs(ss, Cs, ts) {
      let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        os = ts.length - 1;
      os >= 0 && ts[os] + ks >= ss ? ts[os] = Math.max(ts[os], Cs) : ts.push(ss, Cs)
    }
    Rs.prototype.point = !0;
    class Us extends ks.z {
      constructor(ss, Cs) {
        super(), this.tagName = ss, this.attributes = Cs
      }
      eq(ss) {
        return ss == this || ss instanceof Us && this.tagName == ss.tagName && Vs(this.attributes, ss.attributes)
      }
      static create(ss) {
        return new Us(ss.tagName, ss.attributes || ls)
      }
      static set(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return ks.y.of(ss, Cs)
      }
    }

    function ys(ss) {
      let Cs;
      return Cs = 11 == ss.nodeType ? ss.getSelection ? ss : ss.ownerDocument : ss, Cs.getSelection()
    }

    function Ws(ss, Cs) {
      return !!Cs && (ss == Cs || ss.contains(1 != Cs.nodeType ? Cs.parentNode : Cs))
    }

    function is(ss, Cs) {
      if (!Cs.anchorNode) return !1;
      try {
        return Ws(ss, Cs.anchorNode)
      } catch (ts) {
        return !1
      }
    }

    function rs(ss) {
      return 3 == ss.nodeType ? EC(ss, 0, ss.nodeValue.length).getClientRects() : 1 == ss.nodeType ? ss.getClientRects() : []
    }

    function Zs(ss, Cs, ts, ks) {
      return !!ts && (Ys(ss, Cs, ts, ks, -1) || Ys(ss, Cs, ts, ks, 1))
    }

    function Qs(ss) {
      for (var Cs = 0;; Cs++)
        if (!(ss = ss.previousSibling)) return Cs
    }

    function Is(ss) {
      return 1 == ss.nodeType && /^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(ss.nodeName)
    }

    function Ys(ss, Cs, ts, ks, os) {
      for (;;) {
        if (ss == ts && Cs == ks) return !0;
        if (Cs == (os < 0 ? 0 : ds(ss))) {
          if ("DIV" == ss.nodeName) return !1;
          let ts = ss.parentNode;
          if (!ts || 1 != ts.nodeType) return !1;
          Cs = Qs(ss) + (os < 0 ? 0 : 1), ss = ts
        } else {
          if (1 != ss.nodeType) return !1;
          if (1 == (ss = ss.childNodes[Cs + (os < 0 ? -1 : 0)]).nodeType && "false" == ss.contentEditable) return !1;
          Cs = os < 0 ? ds(ss) : 0
        }
      }
    }

    function ds(ss) {
      return 3 == ss.nodeType ? ss.nodeValue.length : ss.childNodes.length
    }

    function es(ss, Cs) {
      let ts = Cs ? ss.left : ss.right;
      return {
        left: ts,
        right: ts,
        top: ss.top,
        bottom: ss.bottom
      }
    }

    function Ns(ss) {
      let Cs = ss.visualViewport;
      return Cs ? {
        left: 0,
        right: Cs.width,
        top: 0,
        bottom: Cs.height
      } : {
        left: 0,
        right: ss.innerWidth,
        top: 0,
        bottom: ss.innerHeight
      }
    }

    function ms(ss, Cs) {
      let ts = Cs.width / ss.offsetWidth,
        ks = Cs.height / ss.offsetHeight;
      return (ts > .995 && ts < 1.005 || !isFinite(ts) || Math.abs(Cs.width - ss.offsetWidth) < 1) && (ts = 1), (ks > .995 && ks < 1.005 || !isFinite(ks) || Math.abs(Cs.height - ss.offsetHeight) < 1) && (ks = 1), {
        scaleX: ts,
        scaleY: ks
      }
    }

    function sC(ss) {
      let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
        ts = ss.ownerDocument,
        ks = null,
        os = null;
      for (let Es = ss.parentNode; Es && (Es != ts.body && (Cs && !ks || !os));)
        if (1 == Es.nodeType) !os && Es.scrollHeight > Es.clientHeight && (os = Es), Cs && !ks && Es.scrollWidth > Es.clientWidth && (ks = Es), Es = Es.assignedSlot || Es.parentNode;
        else {
          if (11 != Es.nodeType) break;
          Es = Es.host
        } return {
        x: ks,
        y: os
      }
    }
    Us.prototype.startSide = Us.prototype.endSide = -1;
    class CC {
      constructor() {
        this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0
      }
      eq(ss) {
        return this.anchorNode == ss.anchorNode && this.anchorOffset == ss.anchorOffset && this.focusNode == ss.focusNode && this.focusOffset == ss.focusOffset
      }
      setRange(ss) {
        let {
          anchorNode: Cs,
          focusNode: ts
        } = ss;
        this.set(Cs, Math.min(ss.anchorOffset, Cs ? ds(Cs) : 0), ts, Math.min(ss.focusOffset, ts ? ds(ts) : 0))
      }
      set(ss, Cs, ts, ks) {
        this.anchorNode = ss, this.anchorOffset = Cs, this.focusNode = ts, this.focusOffset = ks
      }
    }
    let tC, kC = null;

    function oC(ss) {
      if (ss.setActive) return ss.setActive();
      if (kC) return ss.focus(kC);
      let Cs = [];
      for (let ts = ss; ts && (Cs.push(ts, ts.scrollTop, ts.scrollLeft), ts != ts.ownerDocument); ts = ts.parentNode);
      if (ss.focus(null == kC ? {
          get preventScroll() {
            return kC = {
              preventScroll: !0
            }, !0
          }
        } : void 0), !kC) {
        kC = !1;
        for (let ss = 0; ss < Cs.length;) {
          let ts = Cs[ss++],
            ks = Cs[ss++],
            os = Cs[ss++];
          ts.scrollTop != ks && (ts.scrollTop = ks), ts.scrollLeft != os && (ts.scrollLeft = os)
        }
      }
    }

    function EC(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Cs,
        ks = tC || (tC = document.createRange());
      return ks.setEnd(ss, ts), ks.setStart(ss, Cs), ks
    }

    function PC(ss, Cs, ts, ks) {
      let os = {
        key: Cs,
        code: Cs,
        keyCode: ts,
        which: ts,
        cancelable: !0
      };
      ks && ({
        altKey: os.altKey,
        ctrlKey: os.ctrlKey,
        shiftKey: os.shiftKey,
        metaKey: os.metaKey
      } = ks);
      let Es = new KeyboardEvent("keydown", os);
      Es.synthetic = !0, ss.dispatchEvent(Es);
      let Ps = new KeyboardEvent("keyup", os);
      return Ps.synthetic = !0, ss.dispatchEvent(Ps), Es.defaultPrevented || Ps.defaultPrevented
    }

    function OC(ss) {
      return ss instanceof Window ? ss.pageYOffset > Math.max(0, ss.document.documentElement.scrollHeight - ss.innerHeight - 4) : ss.scrollTop > Math.max(1, ss.scrollHeight - ss.clientHeight - 4)
    }

    function zC(ss, Cs) {
      for (let ts = ss, ks = Cs;;) {
        if (3 == ts.nodeType && ks > 0) return {
          node: ts,
          offset: ks
        };
        if (1 == ts.nodeType && ks > 0) {
          if ("false" == ts.contentEditable) return null;
          ts = ts.childNodes[ks - 1], ks = ds(ts)
        } else {
          if (!ts.parentNode || Is(ts)) return null;
          ks = Qs(ts), ts = ts.parentNode
        }
      }
    }

    function hC(ss, Cs) {
      for (let ts = ss, ks = Cs;;) {
        if (3 == ts.nodeType && ks < ts.nodeValue.length) return {
          node: ts,
          offset: ks
        };
        if (1 == ts.nodeType && ks < ts.childNodes.length) {
          if ("false" == ts.contentEditable) return null;
          ts = ts.childNodes[ks], ks = 0
        } else {
          if (!ts.parentNode || Is(ts)) return null;
          ks = Qs(ts) + 1, ts = ts.parentNode
        }
      }
    }
    ns.safari && ns.safari_version >= 26 && (kC = !1);
    class pC {
      constructor(ss, Cs) {
        let ts = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.node = ss, this.offset = Cs, this.precise = ts
      }
      static before(ss, Cs) {
        return new pC(ss.parentNode, Qs(ss), Cs)
      }
      static after(ss, Cs) {
        return new pC(ss.parentNode, Qs(ss) + 1, Cs)
      }
    }
    var xC = function(ss) {
      return ss[ss.LTR = 0] = "LTR", ss[ss.RTL = 1] = "RTL", ss
    }(xC || (xC = {}));
    const DC = xC.LTR,
      qC = xC.RTL;

    function fC(ss) {
      let Cs = [];
      for (let ts = 0; ts < ss.length; ts++) Cs.push(1 << +ss[ts]);
      return Cs
    }
    const HC = fC("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"),
      TC = fC("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333"),
      MC = Object.create(null),
      wC = [];
    for (let gP of ["()", "[]", "{}"]) {
      let ss = gP.charCodeAt(0),
        Cs = gP.charCodeAt(1);
      MC[ss] = Cs, MC[Cs] = -ss
    }

    function XC(ss) {
      return ss <= 247 ? HC[ss] : 1424 <= ss && ss <= 1524 ? 2 : 1536 <= ss && ss <= 1785 ? TC[ss - 1536] : 1774 <= ss && ss <= 2220 ? 4 : 8192 <= ss && ss <= 8204 ? 256 : 64336 <= ss && ss <= 65023 ? 4 : 1
    }
    const AC = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/;
    class SC {
      get dir() {
        return this.level % 2 ? qC : DC
      }
      constructor(ss, Cs, ts) {
        this.from = ss, this.to = Cs, this.level = ts
      }
      side(ss, Cs) {
        return this.dir == Cs == ss ? this.to : this.from
      }
      forward(ss, Cs) {
        return ss == (this.dir == Cs)
      }
      static find(ss, Cs, ts, ks) {
        let os = -1;
        for (let Es = 0; Es < ss.length; Es++) {
          let Ps = ss[Es];
          if (Ps.from <= Cs && Ps.to >= Cs) {
            if (Ps.level == ts) return Es;
            (os < 0 || (0 != ks ? ks < 0 ? Ps.from < Cs : Ps.to > Cs : ss[os].level > Ps.level)) && (os = Es)
          }
        }
        if (os < 0) throw new RangeError("Index out of range");
        return os
      }
    }

    function uC(ss, Cs) {
      if (ss.length != Cs.length) return !1;
      for (let ts = 0; ts < ss.length; ts++) {
        let ks = ss[ts],
          os = Cs[ts];
        if (ks.from != os.from || ks.to != os.to || ks.direction != os.direction || !uC(ks.inner, os.inner)) return !1
      }
      return !0
    }
    const nC = [];

    function vC(ss, Cs, ts, ks, os, Es, Ps) {
      let Os = ks % 2 ? 2 : 1;
      if (ks % 2 == os % 2)
        for (let zs = Cs, hs = 0; zs < ts;) {
          let Cs = !0,
            ps = !1;
          if (hs == Es.length || zs < Es[hs].from) {
            let ss = nC[zs];
            ss != Os && (Cs = !1, ps = 16 == ss)
          }
          let xs = Cs || 1 != Os ? null : [],
            Ds = Cs ? ks : ks + 1,
            qs = zs;
          ss: for (;;)
            if (hs < Es.length && qs == Es[hs].from) {
              if (ps) break ss;
              let fs = Es[hs];
              if (!Cs)
                for (let ss = fs.to, Cs = hs + 1;;) {
                  if (ss == ts) break ss;
                  if (!(Cs < Es.length && Es[Cs].from == ss)) {
                    if (nC[ss] == Os) break ss;
                    break
                  }
                  ss = Es[Cs++].to
                }
              if (hs++, xs) xs.push(fs);
              else {
                fs.from > zs && Ps.push(new SC(zs, fs.from, Ds)), lC(ss, fs.direction == DC != !(Ds % 2) ? ks + 1 : ks, os, fs.inner, fs.from, fs.to, Ps), zs = fs.to
              }
              qs = fs.to
            } else {
              if (qs == ts || (Cs ? nC[qs] != Os : nC[qs] == Os)) break;
              qs++
            } xs ? vC(ss, zs, qs, ks + 1, os, xs, Ps) : zs < qs && Ps.push(new SC(zs, qs, Ds)), zs = qs
        } else
          for (let zs = ts, hs = Es.length; zs > Cs;) {
            let ts = !0,
              ps = !1;
            if (!hs || zs > Es[hs - 1].to) {
              let ss = nC[zs - 1];
              ss != Os && (ts = !1, ps = 16 == ss)
            }
            let xs = ts || 1 != Os ? null : [],
              Ds = ts ? ks : ks + 1,
              qs = zs;
            ss: for (;;)
              if (hs && qs == Es[hs - 1].to) {
                if (ps) break ss;
                let fs = Es[--hs];
                if (!ts)
                  for (let ss = fs.from, ts = hs;;) {
                    if (ss == Cs) break ss;
                    if (!ts || Es[ts - 1].to != ss) {
                      if (nC[ss - 1] == Os) break ss;
                      break
                    }
                    ss = Es[--ts].from
                  }
                if (xs) xs.push(fs);
                else {
                  fs.to < zs && Ps.push(new SC(fs.to, zs, Ds)), lC(ss, fs.direction == DC != !(Ds % 2) ? ks + 1 : ks, os, fs.inner, fs.from, fs.to, Ps), zs = fs.from
                }
                qs = fs.from
              } else {
                if (qs == Cs || (ts ? nC[qs - 1] != Os : nC[qs - 1] == Os)) break;
                qs--
              } xs ? vC(ss, qs, zs, ks + 1, os, xs, Ps) : qs < zs && Ps.push(new SC(qs, zs, Ds)), zs = qs
          }
    }

    function lC(ss, Cs, ts, ks, os, Es, Ps) {
      let Os = Cs % 2 ? 2 : 1;
      ! function(ss, Cs, ts, ks, os) {
        for (let Es = 0; Es <= ks.length; Es++) {
          let Ps = Es ? ks[Es - 1].to : Cs,
            Os = Es < ks.length ? ks[Es].from : ts,
            zs = Es ? 256 : os;
          for (let Cs = Ps, ts = zs, ks = zs; Cs < Os; Cs++) {
            let os = XC(ss.charCodeAt(Cs));
            512 == os ? os = ts : 8 == os && 4 == ks && (os = 16), nC[Cs] = 4 == os ? 2 : os, 7 & os && (ks = os), ts = os
          }
          for (let ss = Ps, Cs = zs, ks = zs; ss < Os; ss++) {
            let os = nC[ss];
            if (128 == os) ss < Os - 1 && Cs == nC[ss + 1] && 24 & Cs ? os = nC[ss] = Cs : nC[ss] = 256;
            else if (64 == os) {
              let os = ss + 1;
              for (; os < Os && 64 == nC[os];) os++;
              let Es = ss && 8 == Cs || os < ts && 8 == nC[os] ? 1 == ks ? 1 : 8 : 256;
              for (let Cs = ss; Cs < os; Cs++) nC[Cs] = Es;
              ss = os - 1
            } else 8 == os && 1 == ks && (nC[ss] = 1);
            Cs = os, 7 & os && (ks = os)
          }
        }
      }(ss, os, Es, ks, Os),
      function(ss, Cs, ts, ks, os) {
        let Es = 1 == os ? 2 : 1;
        for (let Ps = 0, Os = 0, zs = 0; Ps <= ks.length; Ps++) {
          let hs = Ps ? ks[Ps - 1].to : Cs,
            ps = Ps < ks.length ? ks[Ps].from : ts;
          for (let Cs, ts, ks, Ps = hs; Ps < ps; Ps++)
            if (ts = MC[Cs = ss.charCodeAt(Ps)])
              if (ts < 0) {
                for (let ss = Os - 3; ss >= 0; ss -= 3)
                  if (wC[ss + 1] == -ts) {
                    let Cs = wC[ss + 2],
                      ts = 2 & Cs ? os : 4 & Cs ? 1 & Cs ? Es : os : 0;
                    ts && (nC[Ps] = nC[wC[ss]] = ts), Os = ss;
                    break
                  }
              } else {
                if (189 == wC.length) break;
                wC[Os++] = Ps, wC[Os++] = Cs, wC[Os++] = zs
              }
          else if (2 == (ks = nC[Ps]) || 1 == ks) {
            let ss = ks == os;
            zs = ss ? 0 : 1;
            for (let Cs = Os - 3; Cs >= 0; Cs -= 3) {
              let ts = wC[Cs + 2];
              if (2 & ts) break;
              if (ss) wC[Cs + 2] |= 2;
              else {
                if (4 & ts) break;
                wC[Cs + 2] |= 4
              }
            }
          }
        }
      }(ss, os, Es, ks, Os),
      function(ss, Cs, ts, ks) {
        for (let os = 0, Es = ks; os <= ts.length; os++) {
          let Ps = os ? ts[os - 1].to : ss,
            Os = os < ts.length ? ts[os].from : Cs;
          for (let zs = Ps; zs < Os;) {
            let Ps = nC[zs];
            if (256 == Ps) {
              let Ps = zs + 1;
              for (;;)
                if (Ps == Os) {
                  if (os == ts.length) break;
                  Ps = ts[os++].to, Os = os < ts.length ? ts[os].from : Cs
                } else {
                  if (256 != nC[Ps]) break;
                  Ps++
                } let hs = 1 == Es,
                ps = hs == (1 == (Ps < Cs ? nC[Ps] : ks)) ? hs ? 1 : 2 : ks;
              for (let Cs = Ps, ks = os, Es = ks ? ts[ks - 1].to : ss; Cs > zs;) Cs == Es && (Cs = ts[--ks].from, Es = ks ? ts[ks - 1].to : ss), nC[--Cs] = ps;
              zs = Ps
            } else Es = Ps, zs++
          }
        }
      }(os, Es, ks, Os), vC(ss, os, Es, Cs, ts, ks, Ps)
    }

    function VC(ss, Cs, ts) {
      if (!ss) return [new SC(0, 0, Cs == qC ? 1 : 0)];
      if (Cs == DC && !ts.length && !AC.test(ss)) return GC(ss.length);
      if (ts.length)
        for (; ss.length > nC.length;) nC[nC.length] = 256;
      let ks = [],
        os = Cs == DC ? 0 : 1;
      return lC(ss, os, os, ts, 0, ss.length, ks), ks
    }

    function GC(ss) {
      return [new SC(0, ss, 0)]
    }
    let aC = "";

    function FC(ss, Cs, ts, os, Es) {
      var Ps;
      let Os = os.head - ss.from,
        zs = SC.find(Cs, Os, null !== (Ps = os.bidiLevel) && void 0 !== Ps ? Ps : -1, os.assoc),
        hs = Cs[zs],
        ps = hs.side(Es, ts);
      if (Os == ps) {
        let ss = zs += Es ? 1 : -1;
        if (ss < 0 || ss >= Cs.length) return null;
        hs = Cs[zs = ss], Os = hs.side(!Es, ts), ps = hs.side(Es, ts)
      }
      let xs = (0, ks.X)(ss.text, Os, hs.forward(Es, ts));
      (xs < hs.from || xs > hs.to) && (xs = ps), aC = ss.text.slice(Math.min(Os, xs), Math.max(Os, xs));
      let Ds = zs == (Es ? Cs.length - 1 : 0) ? null : Cs[zs + (Es ? 1 : -1)];
      return Ds && xs == ps && Ds.level + (Es ? 0 : 1) < hs.level ? ks.j.cursor(Ds.side(!Es, ts) + ss.from, Ds.forward(Es, ts) ? 1 : -1, Ds.level) : ks.j.cursor(xs + ss.from, hs.forward(Es, ts) ? -1 : 1, hs.level)
    }

    function BC(ss, Cs, ts) {
      for (let ks = Cs; ks < ts; ks++) {
        let Cs = XC(ss.charCodeAt(ks));
        if (1 == Cs) return DC;
        if (2 == Cs || 4 == Cs) return qC
      }
      return DC
    }
    const bC = ks.q.define(),
      cC = ks.q.define(),
      KC = ks.q.define(),
      RC = ks.q.define(),
      LC = ks.q.define(),
      gC = ks.q.define(),
      UC = ks.q.define(),
      yC = ks.q.define(),
      WC = ks.q.define(),
      iC = ks.q.define({
        combine: ss => ss.some((ss => ss))
      }),
      rC = ks.q.define({
        combine: ss => ss.some((ss => ss))
      }),
      ZC = ks.q.define();
    class QC {
      constructor(ss, Cs, ts, ks, os) {
        let Es = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.range = ss, this.y = Cs, this.x = ts, this.yMargin = ks, this.xMargin = os, this.isSnapshot = Es
      }
      map(ss) {
        return ss.empty ? this : new QC(this.range.map(ss), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
      clip(ss) {
        return this.range.to <= ss.doc.length ? this : new QC(ks.j.cursor(ss.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
    }
    const JC = ks.C.define({
        map: (ss, Cs) => ss.map(Cs)
      }),
      IC = ks.C.define();

    function YC(ss, Cs, ts) {
      let ks = ss.facet(RC);
      ks.length ? ks[0](Cs) : window.onerror && window.onerror(String(Cs), ts, void 0, void 0, Cs) || (ts ? console.error(ts + ":", Cs) : console.error(Cs))
    }
    const dC = ks.q.define({
      combine: ss => !ss.length || ss[0]
    });
    let eC = 0;
    const NC = ks.q.define({
      combine: ss => ss.filter(((Cs, ts) => {
        for (let ks = 0; ks < ts; ks++)
          if (ss[ks].plugin == Cs.plugin) return !1;
        return !0
      }))
    });
    class mC {
      constructor(ss, Cs, ts, ks, os) {
        this.id = ss, this.create = Cs, this.domEventHandlers = ts, this.domEventObservers = ks, this.baseExtensions = os(this), this.extension = this.baseExtensions.concat(NC.of({
          plugin: this,
          arg: void 0
        }))
      }
      of(ss) {
        return this.baseExtensions.concat(NC.of({
          plugin: this,
          arg: ss
        }))
      }
      static define(ss, Cs) {
        const {
          eventHandlers: ts,
          eventObservers: ks,
          provide: os,
          Nk: Es
        } = Cs || {};
        return new mC(eC++, ss, ts, ks, (ss => {
          let Cs = [];
          return Es && Cs.push(tt.of((Cs => {
            let ts = Cs.plugin(ss);
            return ts ? Es(ts) : bs.none
          }))), os && Cs.push(os(ss)), Cs
        }))
      }
      static fromClass(ss, Cs) {
        return mC.define(((Cs, ts) => new ss(Cs, ts)), Cs)
      }
    }
    class jC {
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
            } catch (Cs) {
              if (YC(ss.state, Cs, "CodeMirror plugin crashed"), this.value.destroy) try {
                this.value.destroy()
              } catch (ts) {}
              this.deactivate()
            }
          }
        } else if (this.spec) try {
          this.value = this.spec.plugin.create(ss, this.spec.arg)
        } catch (Cs) {
          YC(ss.state, Cs, "CodeMirror plugin crashed"), this.deactivate()
        }
        return this
      }
      destroy(ss) {
        var Cs;
        if (null === (Cs = this.value) || void 0 === Cs ? void 0 : Cs.destroy) try {
          this.value.destroy()
        } catch (ts) {
          YC(ss.state, ts, "CodeMirror plugin crashed")
        }
      }
      deactivate() {
        this.spec = this.value = null
      }
    }
    const st = ks.q.define(),
      Ct = ks.q.define(),
      tt = ks.q.define(),
      kt = ks.q.define(),
      ot = ks.q.define(),
      Et = ks.q.define(),
      Pt = ks.q.define();

    function Ot(ss, Cs) {
      let ts = ss.state.facet(Pt);
      if (!ts.length) return ts;
      let os = ts.map((Cs => Cs instanceof Function ? Cs(ss) : Cs)),
        Es = [];
      return ks.y.spans(os, Cs.from, Cs.to, {
        point() {},
        span(ss, ts, ks, os) {
          let Ps = ss - Cs.from,
            Os = ts - Cs.from,
            zs = Es;
          for (let Es = ks.length - 1; Es >= 0; Es--, os--) {
            let ss, ts = ks[Es].spec.bidiIsolate;
            if (null == ts && (ts = BC(Cs.text, Ps, Os)), os > 0 && zs.length && (ss = zs[zs.length - 1]).to == Ps && ss.direction == ts) ss.to = Os, zs = ss.inner;
            else {
              let ss = {
                from: Ps,
                to: Os,
                direction: ts,
                inner: []
              };
              zs.push(ss), zs = ss.inner
            }
          }
        }
      }), Es
    }
    const zt = ks.q.define();

    function ht(ss) {
      let Cs = 0,
        ts = 0,
        ks = 0,
        os = 0;
      for (let Es of ss.state.facet(zt)) {
        let Ps = Es(ss);
        Ps && (null != Ps.left && (Cs = Math.max(Cs, Ps.left)), null != Ps.right && (ts = Math.max(ts, Ps.right)), null != Ps.top && (ks = Math.max(ks, Ps.top)), null != Ps.bottom && (os = Math.max(os, Ps.bottom)))
      }
      return {
        left: Cs,
        right: ts,
        top: ks,
        bottom: os
      }
    }
    const pt = ks.q.define();
    class xt {
      constructor(ss, Cs, ts, ks) {
        this.fromA = ss, this.toA = Cs, this.fromB = ts, this.toB = ks
      }
      join(ss) {
        return new xt(Math.min(this.fromA, ss.fromA), Math.max(this.toA, ss.toA), Math.min(this.fromB, ss.fromB), Math.max(this.toB, ss.toB))
      }
      addToSet(ss) {
        let Cs = ss.length,
          ts = this;
        for (; Cs > 0; Cs--) {
          let ks = ss[Cs - 1];
          if (!(ks.fromA > ts.toA)) {
            if (ks.toA < ts.fromA) break;
            ts = ts.join(ks), ss.splice(Cs - 1, 1)
          }
        }
        return ss.splice(Cs, 0, ts), ss
      }
      static extendWithRanges(ss, Cs) {
        if (0 == Cs.length) return ss;
        let ts = [];
        for (let ks = 0, os = 0, Es = 0;;) {
          let Ps = ks < ss.length ? ss[ks].fromB : 1e9,
            Os = os < Cs.length ? Cs[os] : 1e9,
            zs = Math.min(Ps, Os);
          if (1e9 == zs) break;
          let hs = zs + Es,
            ps = zs,
            xs = hs;
          for (;;)
            if (os < Cs.length && Cs[os] <= ps) {
              let ts = Cs[os + 1];
              os += 2, ps = Math.max(ps, ts);
              for (let Cs = ks; Cs < ss.length && ss[Cs].fromB <= ps; Cs++) Es = ss[Cs].toA - ss[Cs].toB;
              xs = Math.max(xs, ts + Es)
            } else {
              if (!(ks < ss.length && ss[ks].fromB <= ps)) break;
              {
                let Cs = ss[ks++];
                ps = Math.max(ps, Cs.toB), xs = Math.max(xs, Cs.toA), Es = Cs.toA - Cs.toB
              }
            } ts.push(new xt(hs, xs, zs, ps))
        }
        return ts
      }
    }
    class Dt {
      constructor(ss, Cs, ts) {
        this.view = ss, this.state = Cs, this.transactions = ts, this.flags = 0, this.startState = ss.state, this.changes = ks.ChangeSet.empty(this.startState.doc.length);
        for (let ks of ts) this.changes = this.changes.compose(ks.changes);
        let os = [];
        this.changes.iterChangedRanges(((ss, Cs, ts, ks) => os.push(new xt(ss, Cs, ts, ks)))), this.changedRanges = os
      }
      static create(ss, Cs, ts) {
        return new Dt(ss, Cs, ts)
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
    const qt = [];
    class ft {
      constructor(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.dom = ss, this.length = Cs, this.flags = ts, this.parent = null, ss.cmTile = this
      }
      get breakAfter() {
        return 1 & this.flags
      }
      get children() {
        return qt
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
          ss && function(ss, Cs) {
            for (let ts = ss.attributes.length - 1; ts >= 0; ts--) {
              let ks = ss.attributes[ts].name;
              null == Cs[ks] && ss.removeAttribute(ks)
            }
            for (let ts in Cs) {
              let ks = Cs[ts];
              "style" == ts ? ss.style.cssText = ks : ss.getAttribute(ts) != ks && ss.setAttribute(ts, ks)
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
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.posAtStart;
        for (let ts of this.children) {
          if (ts == ss) return Cs;
          Cs += ts.length + ts.breakAfter
        }
        throw new RangeError("Invalid child in posBefore")
      }
      posAfter(ss) {
        return this.posBefore(ss) + ss.length
      }
      covers(ss) {
        return !0
      }
      coordsIn(ss, Cs) {
        return null
      }
      domPosFor(ss, Cs) {
        let ts = Qs(this.dom),
          ks = this.length ? ss > 0 : Cs > 0;
        return new pC(this.parent.dom, ts + (ks ? 1 : 0), 0 == ss || ss == this.length)
      }
      markDirty(ss) {
        this.flags &= -3, ss && (this.flags |= 4), this.parent && 2 & this.parent.flags && this.parent.markDirty(!1)
      }
      get overrideDOMText() {
        return null
      }
      get root() {
        for (let ss = this; ss; ss = ss.parent)
          if (ss instanceof Mt) return ss;
        return null
      }
      static get(ss) {
        return ss.cmTile
      }
    }
    class Ht extends ft {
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
        let Cs, ts = this.dom,
          ks = null,
          os = (null === ss || void 0 === ss ? void 0 : ss.node) == ts ? ss : null,
          Es = 0;
        for (let Ps of this.children) {
          if (Ps.sync(ss), Es += Ps.length + Ps.breakAfter, Cs = ks ? ks.nextSibling : ts.firstChild, os && Cs != Ps.dom && (os.written = !0), Ps.dom.parentNode == ts)
            for (; Cs && Cs != Ps.dom;) Cs = Tt(Cs);
          else ts.insertBefore(Ps.dom, Cs);
          ks = Ps.dom
        }
        for (Cs = ks ? ks.nextSibling : ts.firstChild, os && Cs && (os.written = !0); Cs;) Cs = Tt(Cs);
        this.length = Es
      }
    }

    function Tt(ss) {
      let Cs = ss.nextSibling;
      return ss.parentNode.removeChild(ss), Cs
    }
    class Mt extends Ht {
      constructor(ss, Cs) {
        super(Cs), this.view = ss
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
          let Cs = ft.get(ss);
          if (Cs && this.owns(Cs)) return Cs;
          ss = ss.parentNode
        }
      }
      blockTiles(ss) {
        for (let Cs = [], ts = this, ks = 0, os = 0;;)
          if (ks == ts.children.length) {
            if (!Cs.length) return;
            ts = ts.parent, ts.breakAfter && os++, ks = Cs.pop()
          } else {
            let Es = ts.children[ks++];
            if (Es instanceof wt) Cs.push(ks), ts = Es, ks = 0;
            else {
              let Cs = os + Es.length,
                ts = ss(Es, os);
              if (void 0 !== ts) return ts;
              os = Cs + Es.breakAfter
            }
          }
      }
      resolveBlock(ss, Cs) {
        let ts, ks, os = -1,
          Es = -1;
        if (this.blockTiles(((Ps, Os) => {
            let zs = Os + Ps.length;
            if (ss >= Os && ss <= zs) {
              if (Ps.isWidget() && Cs >= -1 && Cs <= 1) {
                if (32 & Ps.flags) return !0;
                16 & Ps.flags && (ts = void 0)
              }(Os < ss || ss == zs && (Cs < -1 ? Ps.length : Ps.covers(1))) && (!ts || !Ps.isWidget() && ts.isWidget()) && (ts = Ps, os = ss - Os), (zs > ss || ss == Os && (Cs > 1 ? Ps.length : Ps.covers(-1))) && (!ks || !Ps.isWidget() && ks.isWidget()) && (ks = Ps, Es = ss - Os)
            }
          })), !ts && !ks) throw new Error("No tile at position " + ss);
        return ts && Cs < 0 || !ks ? {
          tile: ts,
          offset: os
        } : {
          tile: ks,
          offset: Es
        }
      }
    }
    class wt extends Ht {
      constructor(ss, Cs) {
        super(ss), this.wrapper = Cs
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
      static of (ss, Cs) {
        let ts = new wt(Cs || document.createElement(ss.tagName), ss);
        return Cs || (ts.flags |= 4), ts
      }
    }
    class Xt extends Ht {
      constructor(ss, Cs) {
        super(ss), this.attrs = Cs
      }
      isLine() {
        return !0
      }
      static start(ss, Cs, ts) {
        let ks = new Xt(Cs || document.createElement("div"), ss);
        return Cs && ts || (ks.flags |= 4), ks
      }
      get domAttrs() {
        return this.attrs
      }
      resolveInline(ss, Cs, ts) {
        let ks = null,
          os = -1,
          Es = null,
          Ps = -1;
        ! function ss(Os, zs) {
          for (let hs = 0, ps = 0; hs < Os.children.length && ps <= zs; hs++) {
            let xs = Os.children[hs],
              Ds = ps + xs.length;
            Ds >= zs && (xs.isComposite() ? ss(xs, zs - ps) : (!Es || Es.isHidden && (Cs > 0 || ts && At(Es, xs))) && (Ds > zs || 32 & xs.flags) ? (Es = xs, Ps = zs - ps) : (ps < zs || 16 & xs.flags && !xs.isHidden) && (ks = xs, os = zs - ps)), ps = Ds
          }
        }(this, ss);
        let Os = (Cs < 0 ? ks : Es) || ks || Es;
        return Os ? {
          tile: Os,
          offset: Os == ks ? os : Ps
        } : null
      }
      coordsIn(ss, Cs) {
        let ts = this.resolveInline(ss, Cs, !0);
        return ts ? ts.tile.coordsIn(Math.max(0, ts.offset), Cs) : function(ss) {
          let Cs = ss.dom.lastChild;
          if (!Cs) return ss.dom.getBoundingClientRect();
          let ts = rs(Cs);
          return ts[ts.length - 1] || null
        }(this)
      }
      domIn(ss, Cs) {
        let ts = this.resolveInline(ss, Cs);
        if (ts) {
          let {
            tile: ss,
            offset: ks
          } = ts;
          if (this.dom.contains(ss.dom)) return ss.isText() ? new pC(ss.dom, Math.min(ss.dom.nodeValue.length, ks)) : ss.domPosFor(ks, 16 & ss.flags ? 1 : 32 & ss.flags ? -1 : Cs);
          let os = ts.tile.parent,
            Es = !1;
          for (let Cs of os.children) {
            if (Es) return new pC(Cs.dom, 0);
            Cs == ts.tile && (Es = !0)
          }
        }
        return new pC(this.dom, 0)
      }
    }

    function At(ss, Cs) {
      let ts = ss.coordsIn(0, 1),
        ks = Cs.coordsIn(0, 1);
      return ts && ks && ks.top < ts.bottom
    }
    class St extends Ht {
      constructor(ss, Cs) {
        super(ss), this.mark = Cs
      }
      get domAttrs() {
        return this.mark.attrs
      }
      static of (ss, Cs) {
        let ts = new St(Cs || document.createElement(ss.tagName), ss);
        return Cs || (ts.flags |= 4), ts
      }
    }
    class ut extends ft {
      constructor(ss, Cs) {
        super(ss, Cs.length), this.text = Cs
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
      coordsIn(ss, Cs) {
        let ts = this.dom.nodeValue.length;
        ss > ts && (ss = ts);
        let ks = ss,
          os = ss,
          Es = 0;
        0 == ss && Cs < 0 || ss == ts && Cs >= 0 ? ns.chrome || ns.gecko || (ss ? (ks--, Es = 1) : os < ts && (os++, Es = -1)) : Cs < 0 ? ks-- : os < ts && os++;
        let Ps = EC(this.dom, ks, os).getClientRects();
        if (!Ps.length) return null;
        let Os = Ps[(Es ? Es < 0 : Cs >= 0) ? 0 : Ps.length - 1];
        return ns.safari && !Es && 0 == Os.width && (Os = Array.prototype.find.call(Ps, (ss => ss.width)) || Os), Es ? es(Os, Es < 0) : Os || null
      }
      static of (ss, Cs) {
        let ts = new ut(Cs || document.createTextNode(ss), ss);
        return Cs || (ts.flags |= 2), ts
      }
    }
    class nt extends ft {
      constructor(ss, Cs, ts, ks) {
        super(ss, Cs, ks), this.widget = ts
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
      coordsIn(ss, Cs) {
        return this.coordsInWidget(ss, Cs, !1)
      }
      coordsInWidget(ss, Cs, ts) {
        let ks = this.widget.coordsAt(this.dom, ss, Cs);
        if (ks) return ks;
        if (ts) return es(this.dom.getBoundingClientRect(), this.length ? 0 == ss : Cs <= 0);
        {
          let Cs = this.dom.getClientRects(),
            ts = null;
          if (!Cs.length) return null;
          let ks = !!(16 & this.flags) || !(32 & this.flags) && ss > 0;
          for (let os = ks ? Cs.length - 1 : 0; ts = Cs[os], !(ss > 0 ? 0 == os : os == Cs.length - 1 || ts.top < ts.bottom); os += ks ? -1 : 1);
          return es(ts, !ks)
        }
      }
      get overrideDOMText() {
        if (!this.length) return ks.H.empty;
        let {
          root: ss
        } = this;
        if (!ss) return ks.H.empty;
        let Cs = this.posAtStart;
        return ss.view.state.doc.slice(Cs, Cs + this.length)
      }
      destroy() {
        super.destroy(), this.widget.destroy(this.dom)
      }
      static of (ss, Cs, ts, ks, os) {
        return os || (os = ss.toDOM(Cs), ss.editable || (os.contentEditable = "false")), new nt(os, ts, ss, ks)
      }
    }
    class vt extends ft {
      constructor(ss) {
        let Cs = document.createElement("img");
        Cs.className = "cm-widgetBuffer", Cs.setAttribute("aria-hidden", "true"), super(Cs, 0, ss)
      }
      get isHidden() {
        return !0
      }
      get overrideDOMText() {
        return ks.H.empty
      }
      coordsIn(ss) {
        return this.dom.getBoundingClientRect()
      }
    }
    class lt {
      constructor(ss) {
        this.index = 0, this.beforeBreak = !1, this.parents = [], this.tile = ss
      }
      advance(ss, Cs, ts) {
        let {
          tile: ks,
          index: os,
          beforeBreak: Es,
          parents: Ps
        } = this;
        for (; ss || Cs > 0;)
          if (ks.isComposite())
            if (Es) {
              if (!ss) break;
              ts && ts.break(), ss--, Es = !1
            } else if (os == ks.children.length) {
          if (!ss && !Ps.length) break;
          ts && ts.leave(ks), Es = !!ks.breakAfter, ({
            tile: ks,
            index: os
          } = Ps.pop()), os++
        } else {
          let Os = ks.children[os],
            zs = Os.breakAfter;
          !(Cs > 0 ? Os.length <= ss : Os.length < ss) || ts && !1 === ts.skip(Os, 0, Os.length) && Os.isComposite ? (Ps.push({
            tile: ks,
            index: os
          }), ks = Os, os = 0, ts && Os.isComposite() && ts.enter(Os)) : (Es = !!zs, os++, ss -= Os.length)
        } else if (os == ks.length) Es = !!ks.breakAfter, ({
          tile: ks,
          index: os
        } = Ps.pop()), os++;
        else {
          if (!ss) break;
          {
            let Cs = Math.min(ss, ks.length - os);
            ts && ts.skip(ks, os, os + Cs), ss -= Cs, os += Cs
          }
        }
        return this.tile = ks, this.index = os, this.beforeBreak = Es, this
      }
      get root() {
        return this.parents.length ? this.parents[0].tile : this.tile
      }
    }
    class Vt {
      constructor(ss, Cs, ts, ks) {
        this.from = ss, this.to = Cs, this.wrapper = ts, this.rank = ks
      }
    }
    class Gt {
      constructor(ss, Cs, ts) {
        this.cache = ss, this.root = Cs, this.blockWrappers = ts, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.wrappers = [], this.wrapperPos = 0
      }
      addText(ss, Cs, ts, ks) {
        var os;
        this.flushBuffer();
        let Es = this.ensureMarks(Cs, ts),
          Ps = Es.lastChild;
        if (Ps && Ps.isText() && !(8 & Ps.flags) && Ps.length + ss.length < 512) {
          this.cache.reused.set(Ps, 2), (Es.children[Es.children.length - 1] = new ut(Ps.dom, Ps.text + ss)).parent = Es
        } else Es.append(ks || ut.of(ss, null === (os = this.cache.find(ut)) || void 0 === os ? void 0 : os.dom));
        this.pos += ss.length, this.afterWidget = null
      }
      addComposition(ss, Cs) {
        let ts = this.curLine;
        ts.dom != Cs.line.dom && (ts.setDOM(this.cache.reused.has(Cs.line) ? Lt(Cs.line.dom) : Cs.line.dom), this.cache.reused.set(Cs.line, 2));
        let ks = ts;
        for (let Ps = Cs.marks.length - 1; Ps >= 0; Ps--) {
          let ss = Cs.marks[Ps],
            ts = ks.lastChild;
          if (ts instanceof St && ts.mark.eq(ss.mark)) ts.dom != ss.dom && ts.setDOM(Lt(ss.dom)), ks = ts;
          else {
            if (this.cache.reused.get(ss)) {
              let Cs = ft.get(ss.dom);
              Cs && Cs.setDOM(Lt(ss.dom))
            }
            let Cs = St.of(ss.mark, ss.dom);
            ks.append(Cs), ks = Cs
          }
          this.cache.reused.set(ss, 2)
        }
        let os = ft.get(ss.text);
        os && this.cache.reused.set(os, 2);
        let Es = new ut(ss.text, ss.text.nodeValue);
        Es.flags |= 8, ks.append(Es)
      }
      addInlineWidget(ss, Cs, ts) {
        let ks = this.afterWidget && 48 & ss.flags && (48 & this.afterWidget.flags) == (48 & ss.flags);
        ks || this.flushBuffer();
        let os = this.ensureMarks(Cs, ts);
        ks || 16 & ss.flags || os.append(this.getBuffer(1)), os.append(ss), this.pos += ss.length, this.afterWidget = ss
      }
      addMark(ss, Cs, ts) {
        this.flushBuffer(), this.ensureMarks(Cs, ts).append(ss), this.pos += ss.length, this.afterWidget = null
      }
      addBlockWidget(ss) {
        this.getBlockPos().append(ss), this.pos += ss.length, this.lastBlock = ss, this.endLine()
      }
      continueWidget(ss) {
        (this.afterWidget || this.lastBlock).length += ss, this.pos += ss
      }
      addLineStart(ss, Cs) {
        var ts;
        ss || (ss = Rt);
        let ks = Xt.start(ss, Cs || (null === (ts = this.cache.find(Xt)) || void 0 === ts ? void 0 : ts.dom), !!Cs);
        this.getBlockPos().append(this.lastBlock = this.curLine = ks)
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
      ensureMarks(ss, Cs) {
        var ts;
        let ks = this.curLine;
        for (let os = ss.length - 1; os >= 0; os--) {
          let Es, Ps = ss[os];
          if (Cs > 0 && (Es = ks.lastChild) && Es instanceof St && Es.mark.eq(Ps)) ks = Es, Cs--;
          else {
            let ss = St.of(Ps, null === (ts = this.cache.find(St, (ss => ss.mark.eq(Ps)))) || void 0 === ts ? void 0 : ts.dom);
            ks.append(ss), ks = ss, Cs = 0
          }
        }
        return ks
      }
      endLine() {
        if (this.curLine) {
          this.flushBuffer();
          let ss = this.curLine.lastChild;
          ss && Kt(this.curLine, !1) && ("BR" == ss.dom.nodeName || !ss.isWidget() || ns.ios && Kt(this.curLine, !0)) || this.curLine.append(this.cache.findWidget(Ut, 0, 32) || new nt(Ut.toDOM(), 0, Ut, 32)), this.curLine = this.afterWidget = null
        }
      }
      updateBlockWrappers() {
        this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), this.wrappers.length = 0);
        for (let ss = this.wrappers.length - 1; ss >= 0; ss--) this.wrappers[ss].to < this.pos && this.wrappers.splice(ss, 1);
        for (let ss = this.blockWrappers; ss.value && ss.from <= this.pos; ss.next())
          if (ss.to >= this.pos) {
            let Cs = new Vt(ss.from, ss.to, ss.value, ss.rank),
              ts = this.wrappers.length;
            for (; ts > 0 && (this.wrappers[ts - 1].rank - Cs.rank || this.wrappers[ts - 1].to - Cs.to) < 0;) ts--;
            this.wrappers.splice(ts, 0, Cs)
          } this.wrapperPos = this.pos
      }
      getBlockPos() {
        var ss;
        this.updateBlockWrappers();
        let Cs = this.root;
        for (let ts of this.wrappers) {
          let ks = Cs.lastChild;
          if (ts.from < this.pos && ks instanceof wt && ks.wrapper.eq(ts.wrapper)) Cs = ks;
          else {
            let ks = wt.of(ts.wrapper, null === (ss = this.cache.find(wt, (ss => ss.wrapper.eq(ts.wrapper)))) || void 0 === ss ? void 0 : ss.dom);
            Cs.append(ks), Cs = ks
          }
        }
        return Cs
      }
      blockPosCovered() {
        let ss = this.lastBlock;
        return null != ss && !ss.breakAfter && (!ss.isWidget() || (160 & ss.flags) > 0)
      }
      getBuffer(ss) {
        let Cs = 2 | (ss < 0 ? 16 : 32),
          ts = this.cache.find(vt, void 0, 1);
        return ts && (ts.flags = Cs), ts || new vt(Cs)
      }
      flushBuffer() {
        !this.afterWidget || 32 & this.afterWidget.flags || (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null)
      }
    }
    class Ft {
      constructor(ss) {
        this.skipCount = 0, this.text = "", this.textOff = 0, this.cursor = ss.iter()
      }
      skip(ss) {
        this.textOff + ss <= this.text.length ? this.textOff += ss : (this.skipCount += ss - (this.text.length - this.textOff), this.text = "", this.textOff = 0)
      }
      next(ss) {
        if (this.textOff == this.text.length) {
          let {
            value: Cs,
            lineBreak: ts,
            done: ks
          } = this.cursor.next(this.skipCount);
          if (this.skipCount = 0, ks) throw new Error("Ran out of text content when drawing inline views");
          this.text = Cs;
          let os = this.textOff = Math.min(ss, Cs.length);
          return ts ? null : Cs.slice(0, os)
        }
        let Cs = Math.min(this.text.length, this.textOff + ss),
          ts = this.text.slice(this.textOff, Cs);
        return this.textOff = Cs, ts
      }
    }
    const Bt = [nt, Xt, ut, St, vt, wt, Mt];
    for (let gP = 0; gP < Bt.length; gP++) Bt[gP].bucket = gP;
    class bt {
      constructor(ss) {
        this.view = ss, this.buckets = Bt.map((() => [])), this.index = Bt.map((() => 0)), this.reused = new Map
      }
      add(ss) {
        let Cs = ss.constructor.bucket,
          ts = this.buckets[Cs];
        ts.length < 6 ? ts.push(ss) : ts[this.index[Cs] = (this.index[Cs] + 1) % 6] = ss
      }
      find(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
          ks = ss.bucket,
          os = this.buckets[ks],
          Es = this.index[ks];
        for (let Ps = os.length - 1; Ps >= 0; Ps--) {
          let ss = (Ps + Es) % os.length,
            Os = os[ss];
          if ((!Cs || Cs(Os)) && !this.reused.has(Os)) return os.splice(ss, 1), ss < Es && this.index[ks]--, this.reused.set(Os, ts), Os
        }
        return null
      }
      findWidget(ss, Cs, ts) {
        let ks = this.buckets[0];
        if (ks.length)
          for (let os = 0, Es = 0;; os++) {
            if (os == ks.length) {
              if (Es) return null;
              Es = 1, os = 0
            }
            let Ps = ks[os];
            if (!this.reused.has(Ps) && (0 == Es ? Ps.widget.compare(ss) : Ps.widget.constructor == ss.constructor && ss.updateDOM(Ps.dom, this.view, Ps.widget))) return ks.splice(os, 1), os < this.index[0] && this.index[0]--, Ps.widget == ss && Ps.length == Cs && (497 & Ps.flags) == ts ? (this.reused.set(Ps, 1), Ps) : (this.reused.set(Ps, 2), new nt(Ps.dom, Cs, ss, -498 & Ps.flags | ts))
          }
      }
      reuse(ss) {
        return this.reused.set(ss, 1), ss
      }
      maybeReuse(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        if (!this.reused.has(ss)) return this.reused.set(ss, Cs), ss.dom
      }
      clear() {
        for (let ss = 0; ss < this.buckets.length; ss++) this.buckets[ss].length = this.index[ss] = 0
      }
    }
    class ct {
      constructor(ss, Cs, ts, os, Es) {
        this.view = ss, this.Nk = os, this.disallowBlockEffectsFor = Es, this.openWidget = !1, this.openMarks = 0, this.cache = new bt(ss), this.text = new Ft(ss.state.doc), this.builder = new Gt(this.cache, new Mt(ss, ss.contentDOM), ks.y.iter(ts)), this.cache.reused.set(Cs, 2), this.old = new lt(Cs), this.reuseWalker = {
          skip: (ss, Cs, ts) => {
            if (this.cache.add(ss), ss.isComposite()) return !1
          },
          enter: ss => this.cache.add(ss),
          leave: () => {},
          break: () => {}
        }
      }
      run(ss, Cs) {
        let ts = Cs && this.getCompositionContext(Cs.text);
        for (let ks = 0, os = 0, Es = 0;;) {
          let Ps = Es < ss.length ? ss[Es++] : null,
            Os = Ps ? Ps.fromA : this.old.root.length;
          if (Os > ks) {
            let ss = Os - ks;
            this.preserve(ss, !Es, !Ps), ks = Os, os += ss
          }
          if (!Ps) break;
          Cs && Ps.fromA <= Cs.range.fromA && Ps.toA >= Cs.range.toA ? (this.forward(Ps.fromA, Cs.range.fromA, Cs.range.fromA < Cs.range.toA ? 1 : -1), this.emit(os, Cs.range.fromB), this.cache.clear(), this.builder.addComposition(Cs, ts), this.text.skip(Cs.range.toB - Cs.range.fromB), this.forward(Cs.range.fromA, Ps.toA), this.emit(Cs.range.toB, Ps.toB)) : (this.forward(Ps.fromA, Ps.toA), this.emit(os, Ps.toB)), os = Ps.toB, ks = Ps.toA
        }
        return this.builder.curLine && this.builder.endLine(), this.builder.root
      }
      preserve(ss, Cs, ts) {
        let ks = function(ss) {
            let Cs = [];
            for (let ts = ss.parents.length; ts > 1; ts--) {
              let ks = ts == ss.parents.length ? ss.tile : ss.parents[ts].tile;
              ks instanceof St && Cs.push(ks.mark)
            }
            return Cs
          }(this.old),
          os = this.openMarks;
        this.old.advance(ss, ts ? 1 : -1, {
          skip: (ss, Cs, ts) => {
            if (ss.isWidget())
              if (this.openWidget) this.builder.continueWidget(ts - Cs);
              else {
                let Es = ts > 0 || Cs < ss.length ? nt.of(ss.widget, this.view, ts - Cs, 496 & ss.flags, this.cache.maybeReuse(ss)) : this.cache.reuse(ss);
                256 & Es.flags ? (Es.flags &= -2, this.builder.addBlockWidget(Es)) : (this.builder.ensureLine(null), this.builder.addInlineWidget(Es, ks, os), os = ks.length)
              }
            else if (ss.isText()) this.builder.ensureLine(null), Cs || ts != ss.length || this.cache.reused.has(ss) ? (this.cache.add(ss), this.builder.addText(ss.text.slice(Cs, ts), ks, os)) : this.builder.addText(ss.text, ks, os, this.cache.reuse(ss)), os = ks.length;
            else if (ss.isLine()) ss.flags &= -2, this.cache.reused.set(ss, 1), this.builder.addLine(ss);
            else if (ss instanceof vt) this.cache.add(ss);
            else {
              if (!(ss instanceof St)) return !1;
              this.builder.ensureLine(null), this.builder.addMark(ss, ks, os), this.cache.reused.set(ss, 1), os = ks.length
            }
            this.openWidget = !1
          },
          enter: ss => {
            ss.isLine() ? this.builder.addLineStart(ss.attrs, this.cache.maybeReuse(ss)) : (this.cache.add(ss), ss instanceof St && ks.unshift(ss.mark)), this.openWidget = !1
          },
          leave: ss => {
            ss.isLine() ? ks.length && (ks.length = os = 0) : ss instanceof St && (ks.shift(), os = Math.min(os, ks.length))
          },
          break: () => {
            this.builder.addBreak(), this.openWidget = !1
          }
        }), this.text.skip(ss)
      }
      emit(ss, Cs) {
        let ts = null,
          os = this.builder,
          Es = 0,
          Ps = ks.y.spans(this.Nk, ss, Cs, {
            point: (ss, Cs, ks, Ps, Os, zs) => {
              if (ks instanceof Rs) {
                if (this.disallowBlockEffectsFor[zs]) {
                  if (ks.block) throw new RangeError("Block decorations may not be specified via plugins");
                  if (Cs > this.view.state.doc.lineAt(ss).to) throw new RangeError("Decorations that replace line breaks may not be specified via plugins")
                }
                if (Es = Ps.length, Os > Ps.length) os.continueWidget(Cs - ss);
                else {
                  let Es = ks.widget || (ks.block ? gt.block : gt.inline),
                    zs = function(ss) {
                      let Cs = ss.isReplace ? (ss.startSide < 0 ? 64 : 0) | (ss.endSide > 0 ? 128 : 0) : ss.startSide > 0 ? 32 : 16;
                      ss.block && (Cs |= 256);
                      return Cs
                    }(ks),
                    hs = this.cache.findWidget(Es, Cs - ss, zs) || nt.of(Es, this.view, Cs - ss, zs);
                  ks.block ? (ks.startSide > 0 && os.addLineStartIfNotCovered(ts), os.addBlockWidget(hs)) : (os.ensureLine(ts), os.addInlineWidget(hs, Ps, Os))
                }
                ts = null
              } else ts = function(ss, Cs) {
                let ts = Cs.spec.attributes,
                  ks = Cs.spec.class;
                if (!ts && !ks) return ss;
                ss || (ss = {
                  class: "cm-line"
                });
                ts && vs(ts, ss);
                ks && (ss.class += " " + ks);
                return ss
              }(ts, ks);
              Cs > ss && this.text.skip(Cs - ss)
            },
            span: (ss, Cs, ks, Es) => {
              for (let Ps = ss; Ps < Cs;) {
                let Os = this.text.next(Math.min(512, Cs - Ps));
                null == Os ? (os.addLineStartIfNotCovered(ts), os.addBreak(), Ps++) : (os.ensureLine(ts), os.addText(Os, ks, Ps == ss ? Es : ks.length), Ps += Os.length), ts = null
              }
            }
          });
        os.addLineStartIfNotCovered(ts), this.openWidget = Ps > Es, this.openMarks = Ps
      }
      forward(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        Cs - ss <= 10 ? this.old.advance(Cs - ss, ts, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(Cs - ss - 10, -1), this.old.advance(5, ts, this.reuseWalker))
      }
      getCompositionContext(ss) {
        let Cs = [],
          ts = null;
        for (let ks = ss.parentNode;; ks = ks.parentNode) {
          let ss = ft.get(ks);
          if (ks == this.view.contentDOM) break;
          ss instanceof St ? Cs.push(ss) : (null === ss || void 0 === ss ? void 0 : ss.isLine()) ? ts = ss : ss instanceof wt || ("DIV" != ks.nodeName || ts || ks == this.view.contentDOM ? ts || Cs.push(St.of(new cs({
            tagName: ks.nodeName.toLowerCase(),
            attributes: as(ks)
          }), ks)) : ts = new Xt(ks, Rt))
        }
        return {
          line: ts,
          marks: Cs
        }
      }
    }

    function Kt(ss, Cs) {
      let ts = ss => {
        for (let ks of ss.children)
          if ((Cs ? ks.isText() : ks.length) || ts(ks)) return !0;
        return !1
      };
      return ts(ss)
    }
    const Rt = {
      class: "cm-line"
    };

    function Lt(ss) {
      let Cs = ft.get(ss);
      return Cs && Cs.setDOM(ss.cloneNode()), ss
    }
    class gt extends Fs {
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
    gt.inline = new gt("span"), gt.block = new gt("div");
    const Ut = new class extends Fs {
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
    class yt {
      constructor(ss) {
        this.view = ss, this.Nk = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = bs.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidthTo = 0, this.impreciseAnchor = null, this.impreciseHead = null, this.forceSelection = !1, this.lastUpdate = Date.now(), this.updateDeco(), this.tile = new Mt(ss, ss.contentDOM), this.updateInner([new xt(0, 0, 0, ss.state.doc.length)], null)
      }
      update(ss) {
        var Cs;
        let ts = ss.changedRanges;
        this.minWidth > 0 && ts.length && (ts.every((ss => {
          let {
            fromA: Cs,
            toA: ts
          } = ss;
          return ts < this.minWidthFrom || Cs > this.minWidthTo
        })) ? (this.minWidthFrom = ss.changes.mapPos(this.minWidthFrom, 1), this.minWidthTo = ss.changes.mapPos(this.minWidthTo, 1)) : this.minWidth = this.minWidthFrom = this.minWidthTo = 0), this.updateEditContextFormatting(ss);
        let os = -1;
        this.view.inputState.composing >= 0 && !this.view.observer.editContext && ((null === (Cs = this.domChanged) || void 0 === Cs ? void 0 : Cs.newSel) ? os = this.domChanged.newSel.head : function(ss, Cs) {
          let ts = !1;
          Cs && ss.iterChangedRanges(((ss, ks) => {
            ss < Cs.to && ks > Cs.from && (ts = !0)
          }));
          return ts
        }(ss.changes, this.hasComposition) || ss.selectionSet || (os = ss.state.selection.main.head));
        let Es = os > -1 ? function(ss, Cs, ts) {
          let ks = it(ss, ts);
          if (!ks) return null;
          let {
            node: os,
            from: Es,
            to: Ps
          } = ks, Os = os.nodeValue;
          if (/[\n\r]/.test(Os)) return null;
          if (ss.state.doc.sliceString(ks.from, ks.to) != Os) return null;
          let zs = Cs.invertedDesc;
          return {
            range: new xt(zs.mapPos(Es), zs.mapPos(Ps), Es, Ps),
            text: os
          }
        }(this.view, ss.changes, os) : null;
        if (this.domChanged = null, this.hasComposition) {
          let {
            from: Cs,
            to: ks
          } = this.hasComposition;
          ts = new xt(Cs, ks, ss.changes.mapPos(Cs, -1), ss.changes.mapPos(ks, 1)).addToSet(ts.slice())
        }
        this.hasComposition = Es ? {
          from: Es.range.fromB,
          to: Es.range.toB
        } : null, (ns.ie || ns.chrome) && !Es && ss && ss.state.doc.lines != ss.startState.doc.lines && (this.forceSelection = !0);
        let Ps = this.Nk,
          Os = this.blockWrappers;
        this.updateDeco();
        let zs = function(ss, Cs, ts) {
          let os = new rt;
          return ks.y.compare(ss, Cs, ts, os), os.changes
        }(Ps, this.Nk, ss.changes);
        zs.length && (ts = xt.extendWithRanges(ts, zs));
        let hs = function(ss, Cs, ts) {
          let os = new Zt;
          return ks.y.compare(ss, Cs, ts, os), os.changes
        }(Os, this.blockWrappers, ss.changes);
        return hs.length && (ts = xt.extendWithRanges(ts, hs)), Es && !ts.some((ss => ss.fromA <= Es.range.fromA && ss.toA >= Es.range.toA)) && (ts = Es.range.addToSet(ts.slice())), !(2 & this.tile.flags && 0 == ts.length) && (this.updateInner(ts, Es), ss.transactions.length && (this.lastUpdate = Date.now()), !0)
      }
      updateInner(ss, Cs) {
        this.view.viewState.mustMeasureContent = !0;
        let {
          observer: ts
        } = this.view;
        ts.ignore((() => {
          if (Cs || ss.length) {
            let ts = this.tile,
              ks = new ct(this.view, ts, this.blockWrappers, this.Nk, this.dynamicDecorationMap);
            Cs && ft.get(Cs.text) && ks.cache.reused.set(ft.get(Cs.text), 2), this.tile = ks.run(ss, Cs), Wt(ts, ks.cache.reused)
          }
          this.tile.dom.style.height = this.view.viewState.contentHeight / this.view.scaleY + "px", this.tile.dom.style.flexBasis = this.minWidth ? this.minWidth + "px" : "";
          let ks = ns.chrome || ns.ios ? {
            node: ts.selectionRange.focusNode,
            written: !1
          } : void 0;
          this.tile.sync(ks), !ks || !ks.written && ts.selectionRange.focusNode == ks.node && this.tile.dom.contains(ks.node) || (this.forceSelection = !0), this.tile.dom.style.height = ""
        }));
        let ks = [];
        if (this.view.viewport.from || this.view.viewport.to < this.view.state.doc.length)
          for (let os of this.tile.children) os.isWidget() && os.widget instanceof Qt && ks.push(os.dom);
        ts.updateGaps(ks)
      }
      updateEditContextFormatting(ss) {
        this.editContextFormatting = this.editContextFormatting.map(ss.changes);
        for (let Cs of ss.transactions)
          for (let ss of Cs.effects) ss.is(IC) && (this.editContextFormatting = ss.value)
      }
      updateSelection() {
        let ss = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this.view.observer.selectionRange.focusNode || this.view.observer.readSelectionRange();
        let {
          dom: Cs
        } = this.tile, ts = this.view.root.activeElement, ks = ts == Cs, os = !ks && !(this.view.state.facet(dC) || Cs.tabIndex > -1) && is(Cs, this.view.observer.selectionRange) && !(ts && Cs.contains(ts));
        if (!(ks || ss || os)) return;
        let Es = this.forceSelection;
        this.forceSelection = !1;
        let Ps, Os, zs = this.view.state.selection.main;
        if (zs.empty ? Os = Ps = this.inlineDOMNearPos(zs.anchor, zs.assoc || 1) : (Os = this.inlineDOMNearPos(zs.head, zs.head == zs.from ? 1 : -1), Ps = this.inlineDOMNearPos(zs.anchor, zs.anchor == zs.from ? 1 : -1)), ns.gecko && zs.empty && !this.hasComposition && (1 == (hs = Ps).node.nodeType && hs.node.firstChild && (0 == hs.offset || "false" == hs.node.childNodes[hs.offset - 1].contentEditable) && (hs.offset == hs.node.childNodes.length || "false" == hs.node.childNodes[hs.offset].contentEditable))) {
          let ss = document.createTextNode("");
          this.view.observer.ignore((() => Ps.node.insertBefore(ss, Ps.node.childNodes[Ps.offset] || null))), Ps = Os = new pC(ss, 0), Es = !0
        }
        var hs;
        let ps = this.view.observer.selectionRange;
        !Es && ps.focusNode && (Zs(Ps.node, Ps.offset, ps.anchorNode, ps.anchorOffset) && Zs(Os.node, Os.offset, ps.focusNode, ps.focusOffset) || this.suppressWidgetCursorChange(ps, zs)) || (this.view.observer.ignore((() => {
          ns.android && ns.chrome && Cs.contains(ps.focusNode) && function(ss, Cs) {
            for (let ts = ss; ts && ts != Cs; ts = ts.assignedSlot || ts.parentNode)
              if (1 == ts.nodeType && "false" == ts.contentEditable) return !0;
            return !1
          }(ps.focusNode, Cs) && (Cs.blur(), Cs.focus({
            preventScroll: !0
          }));
          let ss = ys(this.view.root);
          if (ss)
            if (zs.empty) {
              if (ns.gecko) {
                let ss = (ks = Ps.node, Es = Ps.offset, 1 != ks.nodeType ? 0 : (Es && "false" == ks.childNodes[Es - 1].contentEditable ? 1 : 0) | (Es < ks.childNodes.length && "false" == ks.childNodes[Es].contentEditable ? 2 : 0));
                if (ss && 3 != ss) {
                  let Cs = (1 == ss ? zC : hC)(Ps.node, Ps.offset);
                  Cs && (Ps = new pC(Cs.node, Cs.offset))
                }
              }
              ss.collapse(Ps.node, Ps.offset), null != zs.bidiLevel && void 0 !== ss.caretBidiLevel && (ss.caretBidiLevel = zs.bidiLevel)
            } else if (ss.extend) {
            ss.collapse(Ps.node, Ps.offset);
            try {
              ss.extend(Os.node, Os.offset)
            } catch (hs) {}
          } else {
            let Cs = document.createRange();
            zs.anchor > zs.head && ([Ps, Os] = [Os, Ps]), Cs.setEnd(Os.node, Os.offset), Cs.setStart(Ps.node, Ps.offset), ss.removeAllRanges(), ss.addRange(Cs)
          } else;
          var ks, Es;
          os && this.view.root.activeElement == Cs && (Cs.blur(), ts && ts.focus())
        })), this.view.observer.setSelectionRange(Ps, Os)), this.impreciseAnchor = Ps.precise ? null : new pC(ps.anchorNode, ps.anchorOffset), this.impreciseHead = Os.precise ? null : new pC(ps.focusNode, ps.focusOffset)
      }
      suppressWidgetCursorChange(ss, Cs) {
        return this.hasComposition && Cs.empty && Zs(ss.focusNode, ss.focusOffset, ss.anchorNode, ss.anchorOffset) && this.posFromDOM(ss.focusNode, ss.focusOffset) == Cs.head
      }
      enforceCursorAssoc() {
        if (this.hasComposition) return;
        let {
          view: ss
        } = this, Cs = ss.state.selection.main, ts = ys(ss.root), {
          anchorNode: ks,
          anchorOffset: os
        } = ss.observer.selectionRange;
        if (!ts || !Cs.empty || !Cs.assoc || !ts.modify) return;
        let Es = this.lineAt(Cs.head, Cs.assoc);
        if (!Es) return;
        let Ps = Es.posAtStart;
        if (Cs.head == Ps || Cs.head == Ps + Es.length) return;
        let Os = this.coordsAt(Cs.head, -1),
          zs = this.coordsAt(Cs.head, 1);
        if (!Os || !zs || Os.bottom > zs.top) return;
        let hs = this.domAtPos(Cs.head + Cs.assoc, Cs.assoc);
        ts.collapse(hs.node, hs.offset), ts.modify("move", Cs.assoc < 0 ? "forward" : "backward", "lineboundary"), ss.observer.readSelectionRange();
        let ps = ss.observer.selectionRange;
        ss.docView.posFromDOM(ps.anchorNode, ps.anchorOffset) != Cs.from && ts.collapse(ks, os)
      }
      posFromDOM(ss, Cs) {
        let ts = this.tile.nearest(ss);
        if (!ts) return 2 & this.tile.dom.compareDocumentPosition(ss) ? 0 : this.view.state.doc.length;
        let ks = ts.posAtStart;
        if (!ts.isComposite()) return ts.isText() ? ss == ts.dom ? ks + Cs : ks + (Cs ? ts.length : 0) : ks;
        {
          let os;
          if (ss == ts.dom) os = ts.dom.childNodes[Cs];
          else {
            let ks = 0 == ds(ss) ? 0 : 0 == Cs ? -1 : 1;
            for (;;) {
              let Cs = ss.parentNode;
              if (Cs == ts.dom) break;
              0 == ks && Cs.firstChild != Cs.lastChild && (ks = ss == Cs.firstChild ? -1 : 1), ss = Cs
            }
            os = ks < 0 ? ss : ss.nextSibling
          }
          if (os == ts.dom.firstChild) return ks;
          for (; os && !ft.get(os);) os = os.nextSibling;
          if (!os) return ks + ts.length;
          for (let ss = 0, Cs = ks;; ss++) {
            let ks = ts.children[ss];
            if (ks.dom == os) return Cs;
            Cs += ks.length + ks.breakAfter
          }
        }
      }
      domAtPos(ss, Cs) {
        let {
          tile: ts,
          offset: ks
        } = this.tile.resolveBlock(ss, Cs);
        return ts.isWidget() ? ts.domPosFor(ss, Cs) : ts.domIn(ks, Cs)
      }
      inlineDOMNearPos(ss, Cs) {
        let ts, ks, os = -1,
          Es = !1,
          Ps = -1,
          Os = !1;
        return this.tile.blockTiles(((Cs, zs) => {
          if (Cs.isWidget()) {
            if (32 & Cs.flags && zs >= ss) return !0;
            16 & Cs.flags && (Es = !0)
          } else {
            let hs = zs + Cs.length;
            if (zs <= ss && (ts = Cs, os = ss - zs, Es = hs < ss), hs >= ss && !ks && (ks = Cs, Ps = ss - zs, Os = zs > ss), zs > ss && ks) return !0
          }
        })), ts || ks ? (Es && ks ? ts = null : Os && ts && (ks = null), ts && Cs < 0 || !ks ? ts.domIn(os, Cs) : ks.domIn(Ps, Cs)) : this.domAtPos(ss, Cs)
      }
      coordsAt(ss, Cs) {
        let {
          tile: ts,
          offset: ks
        } = this.tile.resolveBlock(ss, Cs);
        return ts.isWidget() ? ts.widget instanceof Qt ? null : ts.coordsInWidget(ks, Cs, !0) : ts.coordsIn(ks, Cs)
      }
      lineAt(ss, Cs) {
        let {
          tile: ts
        } = this.tile.resolveBlock(ss, Cs);
        return ts.isLine() ? ts : null
      }
      coordsForChar(ss) {
        let {
          tile: Cs,
          offset: ts
        } = this.tile.resolveBlock(ss, 1);
        if (!Cs.isLine()) return null;
        return function ss(Cs, ts) {
          if (Cs.isComposite())
            for (let ks of Cs.children) {
              if (ks.length >= ts) {
                let Cs = ss(ks, ts);
                if (Cs) return Cs
              }
              if ((ts -= ks.length) < 0) break
            } else if (Cs.isText() && ts < Cs.length) {
              let ss = (0, ks.X)(Cs.text, ts);
              if (ss == ts) return null;
              let os = EC(Cs.dom, ts, ss).getClientRects();
              for (let Cs = 0; Cs < os.length; Cs++) {
                let ss = os[Cs];
                if (Cs == os.length - 1 || ss.top < ss.bottom && ss.left < ss.right) return ss
              }
            } return null
        }(Cs, ts)
      }
      measureVisibleLineHeights(ss) {
        let Cs = [],
          {
            from: ts,
            to: ks
          } = ss,
          os = this.view.contentDOM.clientWidth,
          Es = os > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1,
          Ps = -1,
          Os = this.view.textDirection == xC.LTR,
          zs = 0,
          hs = (ss, ps, xs) => {
            for (let Ds = 0; Ds < ss.children.length && !(ps > ks); Ds++) {
              let ks = ss.children[Ds],
                qs = ps + ks.length,
                fs = ks.dom.getBoundingClientRect(),
                {
                  height: Hs
                } = fs;
              if (xs && !Ds && (zs += fs.top - xs.top), ks instanceof wt) qs > ts && hs(ks, ps, fs);
              else if (ps >= ts && (zs > 0 && Cs.push(-zs), Cs.push(Hs + zs), zs = 0, Es)) {
                let ss = ks.dom.lastChild,
                  Cs = ss ? rs(ss) : [];
                if (Cs.length) {
                  let ss = Cs[Cs.length - 1],
                    ts = Os ? ss.right - fs.left : fs.right - ss.left;
                  ts > Ps && (Ps = ts, this.minWidth = os, this.minWidthFrom = ps, this.minWidthTo = qs)
                }
              }
              xs && Ds == ss.children.length - 1 && (zs += xs.bottom - fs.bottom), ps = qs + ks.breakAfter
            }
          };
        return hs(this.tile, 0, null), Cs
      }
      textDirectionAt(ss) {
        let {
          tile: Cs
        } = this.tile.resolveBlock(ss, 1);
        return "rtl" == getComputedStyle(Cs.dom).direction ? xC.RTL : xC.LTR
      }
      measureTextSize() {
        let ss = this.tile.blockTiles((ss => {
          if (ss.isLine() && ss.children.length && ss.length <= 20) {
            let Cs, ts = 0;
            for (let ks of ss.children) {
              if (!ks.isText() || /[^ -~]/.test(ks.text)) return;
              let ss = rs(ks.dom);
              if (1 != ss.length) return;
              ts += ss[0].width, Cs = ss[0].height
            }
            if (ts) return {
              lineHeight: ss.dom.getBoundingClientRect().height,
              charWidth: ts / ss.length,
              textHeight: Cs
            }
          }
        }));
        if (ss) return ss;
        let Cs, ts, ks, os = document.createElement("div");
        return os.className = "cm-line", os.style.width = "99999px", os.style.position = "absolute", os.textContent = "abc def ghi jkl mno pqr stu", this.view.observer.ignore((() => {
          this.tile.dom.appendChild(os);
          let ss = rs(os.firstChild)[0];
          Cs = os.getBoundingClientRect().height, ts = ss && ss.width ? ss.width / 27 : 7, ks = ss && ss.height ? ss.height : Cs, os.remove()
        })), {
          lineHeight: Cs,
          charWidth: ts,
          textHeight: ks
        }
      }
      computeBlockGapDeco() {
        let ss = [],
          Cs = this.view.viewState;
        for (let ts = 0, ks = 0;; ks++) {
          let os = ks == Cs.viewports.length ? null : Cs.viewports[ks],
            Es = os ? os.from - 1 : this.view.state.doc.length;
          if (Es > ts) {
            let ks = (Cs.lineBlockAt(Es).bottom - Cs.lineBlockAt(ts).top) / this.view.scaleY;
            ss.push(bs.replace({
              widget: new Qt(ks),
              block: !0,
              inclusive: !0,
              isBlockGap: !0
            }).range(ts, Es))
          }
          if (!os) break;
          ts = os.to + 1
        }
        return bs.set(ss)
      }
      updateDeco() {
        let ss = 1,
          Cs = this.view.state.facet(tt).map((Cs => (this.dynamicDecorationMap[ss++] = "function" == typeof Cs) ? Cs(this.view) : Cs)),
          ts = !1,
          os = this.view.state.facet(ot).map(((ss, Cs) => {
            let ks = "function" == typeof ss;
            return ks && (ts = !0), ks ? ss(this.view) : ss
          }));
        for (os.length && (this.dynamicDecorationMap[ss++] = ts, Cs.push(ks.y.join(os))), this.Nk = [this.editContextFormatting, ...Cs, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco]; ss < this.Nk.length;) this.dynamicDecorationMap[ss++] = !1;
        this.blockWrappers = this.view.state.facet(kt).map((ss => "function" == typeof ss ? ss(this.view) : ss))
      }
      scrollIntoView(ss) {
        var Cs;
        if (ss.isSnapshot) {
          let Cs = this.view.viewState.lineBlockAt(ss.range.head);
          return this.view.scrollDOM.scrollTop = Cs.top - ss.yMargin, void(this.view.scrollDOM.scrollLeft = ss.xMargin)
        }
        for (let ps of this.view.state.facet(ZC)) try {
          if (ps(this.view, ss.range, ss)) return !0
        } catch (hs) {
          YC(this.view.state, hs, "scroll handler")
        }
        let ts, {
            range: ks
          } = ss,
          os = this.coordsAt(ks.head, null !== (Cs = ks.assoc) && void 0 !== Cs ? Cs : ks.empty ? 0 : ks.head > ks.anchor ? -1 : 1);
        if (!os) return;
        !ks.empty && (ts = this.coordsAt(ks.anchor, ks.anchor > ks.head ? -1 : 1)) && (os = {
          left: Math.min(os.left, ts.left),
          top: Math.min(os.top, ts.top),
          right: Math.max(os.right, ts.right),
          bottom: Math.max(os.bottom, ts.bottom)
        });
        let Es = ht(this.view),
          Ps = {
            left: os.left - Es.left,
            top: os.top - Es.top,
            right: os.right + Es.right,
            bottom: os.bottom + Es.bottom
          },
          {
            offsetWidth: Os,
            offsetHeight: zs
          } = this.view.scrollDOM;
        if (function(ss, Cs, ts, ks, os, Es, Ps, Os) {
            let zs = ss.ownerDocument,
              hs = zs.defaultView || window;
            for (let ps = ss, xs = !1; ps && !xs;)
              if (1 == ps.nodeType) {
                let ss, Ds = ps == zs.body,
                  qs = 1,
                  fs = 1;
                if (Ds) ss = Ns(hs);
                else {
                  if (/^(fixed|sticky)$/.test(getComputedStyle(ps).position) && (xs = !0), ps.scrollHeight <= ps.clientHeight && ps.scrollWidth <= ps.clientWidth) {
                    ps = ps.assignedSlot || ps.parentNode;
                    continue
                  }
                  let Cs = ps.getBoundingClientRect();
                  ({
                    scaleX: qs,
                    scaleY: fs
                  } = ms(ps, Cs)), ss = {
                    left: Cs.left,
                    right: Cs.left + ps.clientWidth * qs,
                    top: Cs.top,
                    bottom: Cs.top + ps.clientHeight * fs
                  }
                }
                let Hs = 0,
                  Ts = 0;
                if ("nearest" == os) Cs.top < ss.top + Ps ? (Ts = Cs.top - (ss.top + Ps), ts > 0 && Cs.bottom > ss.bottom + Ts && (Ts = Cs.bottom - ss.bottom + Ps)) : Cs.bottom > ss.bottom - Ps && (Ts = Cs.bottom - ss.bottom + Ps, ts < 0 && Cs.top - Ts < ss.top && (Ts = Cs.top - (ss.top + Ps)));
                else {
                  let ks = Cs.bottom - Cs.top,
                    Es = ss.bottom - ss.top;
                  Ts = ("center" == os && ks <= Es ? Cs.top + ks / 2 - Es / 2 : "start" == os || "center" == os && ts < 0 ? Cs.top - Ps : Cs.bottom - Es + Ps) - ss.top
                }
                if ("nearest" == ks ? Cs.left < ss.left + Es ? (Hs = Cs.left - (ss.left + Es), ts > 0 && Cs.right > ss.right + Hs && (Hs = Cs.right - ss.right + Es)) : Cs.right > ss.right - Es && (Hs = Cs.right - ss.right + Es, ts < 0 && Cs.left < ss.left + Hs && (Hs = Cs.left - (ss.left + Es))) : Hs = ("center" == ks ? Cs.left + (Cs.right - Cs.left) / 2 - (ss.right - ss.left) / 2 : "start" == ks == Os ? Cs.left - Es : Cs.right - (ss.right - ss.left) + Es) - ss.left, Hs || Ts)
                  if (Ds) hs.scrollBy(Hs, Ts);
                  else {
                    let ss = 0,
                      ts = 0;
                    if (Ts) {
                      let ss = ps.scrollTop;
                      ps.scrollTop += Ts / fs, ts = (ps.scrollTop - ss) * fs
                    }
                    if (Hs) {
                      let Cs = ps.scrollLeft;
                      ps.scrollLeft += Hs / qs, ss = (ps.scrollLeft - Cs) * qs
                    }
                    Cs = {
                      left: Cs.left - ss,
                      top: Cs.top - ts,
                      right: Cs.right - ss,
                      bottom: Cs.bottom - ts
                    }, ss && Math.abs(ss - Hs) < 1 && (ks = "nearest"), ts && Math.abs(ts - Ts) < 1 && (os = "nearest")
                  } if (Ds) break;
                (Cs.top < ss.top || Cs.bottom > ss.bottom || Cs.left < ss.left || Cs.right > ss.right) && (Cs = {
                  left: Math.max(Cs.left, ss.left),
                  right: Math.min(Cs.right, ss.right),
                  top: Math.max(Cs.top, ss.top),
                  bottom: Math.min(Cs.bottom, ss.bottom)
                }), ps = ps.assignedSlot || ps.parentNode
              } else {
                if (11 != ps.nodeType) break;
                ps = ps.host
              }
          }(this.view.scrollDOM, Ps, ks.head < ks.anchor ? -1 : 1, ss.x, ss.y, Math.max(Math.min(ss.xMargin, Os), -Os), Math.max(Math.min(ss.yMargin, zs), -zs), this.view.textDirection == xC.LTR), window.visualViewport && window.innerHeight - window.visualViewport.height > 1 && (os.top > window.pageYOffset + window.visualViewport.offsetTop + window.visualViewport.height || os.bottom < window.pageYOffset + window.visualViewport.offsetTop)) {
          let ss = this.view.docView.lineAt(ks.head, 1);
          ss && ss.dom.scrollIntoView({
            block: "nearest"
          })
        }
      }
      lineHasWidget(ss) {
        let Cs = ss => ss.isWidget() || ss.children.some(Cs);
        return Cs(this.tile.resolveBlock(ss, 1).tile)
      }
      destroy() {
        Wt(this.tile)
      }
    }

    function Wt(ss, Cs) {
      let ts = null === Cs || void 0 === Cs ? void 0 : Cs.get(ss);
      if (1 != ts) {
        null == ts && ss.destroy();
        for (let ts of ss.children) Wt(ts, Cs)
      }
    }

    function it(ss, Cs) {
      let ts = ss.observer.selectionRange;
      if (!ts.focusNode) return null;
      let ks = zC(ts.focusNode, ts.focusOffset),
        os = hC(ts.focusNode, ts.focusOffset),
        Es = ks || os;
      if (os && ks && os.node != ks.node) {
        let Cs = ft.get(os.node);
        if (!Cs || Cs.isText() && Cs.text != os.node.nodeValue) Es = os;
        else if (ss.docView.lastCompositionAfterCursor) {
          let ss = ft.get(ks.node);
          !ss || ss.isText() && ss.text != ks.node.nodeValue || (Es = os)
        }
      }
      if (ss.docView.lastCompositionAfterCursor = Es != ks, !Es) return null;
      let Ps = Cs - Es.offset;
      return {
        from: Ps,
        to: Ps + Es.node.nodeValue.length,
        node: Es.node
      }
    }
    let rt = class {
      constructor() {
        this.changes = []
      }
      compareRange(ss, Cs) {
        gs(ss, Cs, this.changes)
      }
      comparePoint(ss, Cs) {
        gs(ss, Cs, this.changes)
      }
      boundChange(ss) {
        gs(ss, ss, this.changes)
      }
    };
    class Zt {
      constructor() {
        this.changes = []
      }
      compareRange(ss, Cs) {
        gs(ss, Cs, this.changes)
      }
      comparePoint() {}
      boundChange(ss) {
        gs(ss, ss, this.changes)
      }
    }
    class Qt extends Fs {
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

    function Jt(ss, Cs, ts) {
      let ks = ss.lineBlockAt(Cs);
      if (Array.isArray(ks.type)) {
        let ss;
        for (let os of ks.type) {
          if (os.from > Cs) break;
          if (!(os.to < Cs)) {
            if (os.from < Cs && os.to > Cs) return os;
            ss && (os.type != Bs.Text || ss.type == os.type && !(ts < 0 ? os.from < Cs : os.to > Cs)) || (ss = os)
          }
        }
        return ss || ks
      }
      return ks
    }

    function It(ss, Cs, ts, ks) {
      let os = ss.state.doc.lineAt(Cs.head),
        Es = ss.bidiSpans(os),
        Ps = ss.textDirectionAt(os.from);
      for (let Os = Cs, zs = null;;) {
        let Cs = FC(os, Es, Ps, Os, ts),
          hs = aC;
        if (!Cs) {
          if (os.number == (ts ? ss.state.doc.lines : 1)) return Os;
          hs = "\n", os = ss.state.doc.line(os.number + (ts ? 1 : -1)), Es = ss.bidiSpans(os), Cs = ss.visualLineSide(os, !ts)
        }
        if (zs) {
          if (!zs(hs)) return Os
        } else {
          if (!ks) return Cs;
          zs = ks(hs)
        }
        Os = Cs
      }
    }

    function Yt(ss, Cs, ts) {
      for (;;) {
        let ks = 0;
        for (let os of ss) os.between(Cs - 1, Cs + 1, ((ss, os, Es) => {
          if (Cs > ss && Cs < os) {
            let Es = ks || ts || (Cs - ss < os - Cs ? -1 : 1);
            Cs = Es < 0 ? ss : os, ks = Es
          }
        }));
        if (!ks) return Cs
      }
    }

    function dt(ss, Cs) {
      let ts = null;
      for (let os = 0; os < Cs.LT.length; os++) {
        let Es = Cs.LT[os],
          Ps = null;
        if (Es.empty) {
          let Cs = Yt(ss, Es.from, 0);
          Cs != Es.from && (Ps = ks.j.cursor(Cs, -1))
        } else {
          let Cs = Yt(ss, Es.from, -1),
            ts = Yt(ss, Es.to, 1);
          Cs == Es.from && ts == Es.to || (Ps = ks.j.range(Es.from == Es.anchor ? Cs : ts, Es.from == Es.head ? Cs : ts))
        }
        Ps && (ts || (ts = Cs.LT.slice()), ts[os] = Ps)
      }
      return ts ? ks.j.create(ts, Cs.mainIndex) : Cs
    }

    function et(ss, Cs, ts) {
      let os = Yt(ss.state.facet(Et).map((Cs => Cs(ss))), ts.from, Cs.head > ts.from ? -1 : 1);
      return os == ts.from ? ts : ks.j.cursor(os, os < ts.from ? 1 : -1)
    }
    class Nt {
      constructor(ss, Cs) {
        this.pos = ss, this.assoc = Cs
      }
    }

    function mt(ss, Cs, ts, os) {
      let Es, Ps = ss.contentDOM.getBoundingClientRect(),
        Os = Ps.top + ss.viewState.paddingTop,
        {
          x: zs,
          y: hs
        } = Cs,
        ps = hs - Os;
      for (;;) {
        if (ps < 0) return new Nt(0, 1);
        if (ps > ss.viewState.docHeight) return new Nt(ss.state.doc.length, -1);
        if (Es = ss.elementAtHeight(ps), null == os) break;
        if (Es.type == Bs.Text) {
          if (os < 0 ? Es.to < ss.viewport.from : Es.from > ss.viewport.to) break;
          let Cs = ss.docView.coordsAt(os < 0 ? Es.from : Es.to, os > 0 ? -1 : 1);
          if (Cs && (os < 0 ? Cs.top <= ps + Os : Cs.bottom >= ps + Os)) break
        }
        let Cs = ss.viewState.heightOracle.textHeight / 2;
        ps = os > 0 ? Es.bottom + Cs : Es.top - Cs
      }
      if (ss.viewport.from >= Es.to || ss.viewport.to <= Es.from) {
        if (ts) return null;
        if (Es.type == Bs.Text) {
          let Cs = function(ss, Cs, ts, os, Es) {
            let Ps = Math.round((os - Cs.left) * ss.defaultCharacterWidth);
            if (ss.lineWrapping && ts.height > 1.5 * ss.defaultLineHeight) {
              let Cs = ss.viewState.heightOracle.textHeight;
              Ps += Math.floor((Es - ts.top - .5 * (ss.defaultLineHeight - Cs)) / Cs) * ss.viewState.heightOracle.lineLength
            }
            let Os = ss.state.sliceDoc(ts.from, ts.to);
            return ts.from + (0, ks.$)(Os, Ps, ss.state.tabSize)
          }(ss, Ps, Es, zs, hs);
          return new Nt(Cs, Cs == Es.from ? 1 : -1)
        }
      }
      if (Es.type != Bs.Text) return ps < (Es.top + Es.bottom) / 2 ? new Nt(Es.from, 1) : new Nt(Es.to, -1);
      let xs = ss.docView.lineAt(Es.from, 2);
      return xs && xs.length == Es.length || (xs = ss.docView.lineAt(Es.from, -2)), new jt(ss, zs, hs, ss.textDirectionAt(Es.from)).scanTile(xs, Es.from)
    }
    class jt {
      constructor(ss, Cs, ts, ks) {
        this.view = ss, this.x = Cs, this.y = ts, this.baseDir = ks, this.line = null, this.spans = null
      }
      bidiSpansAt(ss) {
        return (!this.line || this.line.from > ss || this.line.to < ss) && (this.line = this.view.state.doc.lineAt(ss), this.spans = this.view.bidiSpans(this.line)), this
      }
      baseDirAt(ss, Cs) {
        let {
          line: ts,
          spans: ks
        } = this.bidiSpansAt(ss);
        return ks[SC.find(ks, ss - ts.from, -1, Cs)].level == this.baseDir
      }
      dirAt(ss, Cs) {
        let {
          line: ts,
          spans: ks
        } = this.bidiSpansAt(ss);
        return ks[SC.find(ks, ss - ts.from, -1, Cs)].dir
      }
      bidiIn(ss, Cs) {
        let {
          spans: ts,
          line: ks
        } = this.bidiSpansAt(ss);
        return ts.length > 1 || ts.length && (ts[0].level != this.baseDir || ts[0].to + ks.from < Cs)
      }
      scan(ss, Cs) {
        let ts, ks, os, Es = 0,
          Ps = ss.length - 1,
          Os = new Set,
          zs = this.bidiIn(ss[0], ss[Ps]),
          hs = -1,
          ps = 1e9;
        ss: for (; Es < Ps;) {
          let xs = Ps - Es,
            Ds = Es + Ps >> 1;
          Cs: if (Os.has(Ds)) {
            let ss = Es + Math.floor(Math.random() * xs);
            for (let Cs = 0; Cs < xs; Cs++) {
              if (!Os.has(ss)) {
                Ds = ss;
                break Cs
              }
              ss++, ss == Ps && (ss = Es)
            }
            break ss
          } Os.add(Ds);
          let qs = Cs(Ds);
          if (qs)
            for (let Cs = 0; Cs < qs.length; Cs++) {
              let Os = qs[Cs],
                xs = 0;
              if (!(0 == Os.width && qs.length > 1)) {
                if (Os.bottom < this.y)(!ts || ts.bottom < Os.bottom) && (ts = Os), xs = 1;
                else if (Os.top > this.y)(!ks || ks.top > Os.top) && (ks = Os), xs = -1;
                else {
                  let ss = Os.left > this.x ? this.x - Os.left : Os.right < this.x ? this.x - Os.right : 0,
                    Cs = Math.abs(ss);
                  Cs < ps && (hs = Ds, ps = Cs, os = Os), ss && (xs = ss < 0 == (this.baseDir == xC.LTR) ? -1 : 1)
                } - 1 != xs || zs && !this.baseDirAt(ss[Ds], 1) ? 1 != xs || zs && !this.baseDirAt(ss[Ds + 1], -1) || (Es = Ds + 1) : Ps = Ds
              }
            }
        }
        if (!os) {
          let os = ts && (!ks || this.y - ts.bottom < ks.top - this.y) ? ts : ks;
          return this.y = (os.top + os.bottom) / 2, this.scan(ss, Cs)
        }
        if (ps) {
          if (ts && ts.bottom > os.top) return this.y = ts.bottom - 1, this.scan(ss, Cs);
          if (ks && ks.top < os.bottom) return this.y = ks.top + 1, this.scan(ss, Cs)
        }
        let xs = (zs ? this.dirAt(ss[hs], 1) : this.baseDir) == xC.LTR;
        return {
          i: hs,
          after: this.x > (os.left + os.right) / 2 == xs
        }
      }
      scanText(ss, Cs) {
        let ts = [];
        for (let Es = 0; Es < ss.length; Es = (0, ks.X)(ss.text, Es)) ts.push(Cs + Es);
        ts.push(Cs + ss.length);
        let os = this.scan(ts, (ks => {
          let os = ts[ks] - Cs,
            Es = ts[ks + 1] - Cs;
          return EC(ss.dom, os, Es).getClientRects()
        }));
        return os.after ? new Nt(ts[os.i + 1], -1) : new Nt(ts[os.i], 1)
      }
      scanTile(ss, Cs) {
        if (!ss.length) return new Nt(Cs, 1);
        if (1 == ss.children.length) {
          let ts = ss.children[0];
          if (ts.isText()) return this.scanText(ts, Cs);
          if (ts.isComposite()) return this.scanTile(ts, Cs)
        }
        let ts = [Cs];
        for (let Ps = 0, Os = Cs; Ps < ss.children.length; Ps++) ts.push(Os += ss.children[Ps].length);
        let ks = this.scan(ts, (Cs => {
            let ts = ss.children[Cs];
            return 48 & ts.flags ? null : (1 == ts.dom.nodeType ? ts.dom : EC(ts.dom, 0, ts.length)).getClientRects()
          })),
          os = ss.children[ks.i],
          Es = ts[ks.i];
        return os.isText() ? this.scanText(os, Es) : os.isComposite() ? this.scanTile(os, Es) : ks.after ? new Nt(ts[ks.i + 1], -1) : new Nt(Es, 1)
      }
    }
    const sk = "\uffff";
    class Ck {
      constructor(ss, Cs) {
        this.points = ss, this.view = Cs, this.text = "", this.lineSeparator = Cs.state.facet(ks.m.lineSeparator)
      }
      append(ss) {
        this.text += ss
      }
      lineBreak() {
        this.text += sk
      }
      readRange(ss, Cs) {
        if (!ss) return this;
        let ts = ss.parentNode;
        for (let ks = ss;;) {
          this.findPointBefore(ts, ks);
          let ss = this.text.length;
          this.readNode(ks);
          let os = ft.get(ks),
            Es = ks.nextSibling;
          if (Es == Cs) {
            (null === os || void 0 === os ? void 0 : os.breakAfter) && !Es && ts != this.view.contentDOM && this.lineBreak();
            break
          }
          let Ps = ft.get(Es);
          (os && Ps ? os.breakAfter : (os ? os.breakAfter : Is(ks)) || Is(Es) && ("BR" != ks.nodeName || (null === os || void 0 === os ? void 0 : os.isWidget())) && this.text.length > ss) && !kk(Es, Cs) && this.lineBreak(), ks = Es
        }
        return this.findPointBefore(ts, Cs), this
      }
      readTextNode(ss) {
        let Cs = ss.nodeValue;
        for (let ts of this.points) ts.node == ss && (ts.pos = this.text.length + Math.min(ts.offset, Cs.length));
        for (let ts = 0, ks = this.lineSeparator ? null : /\r\n?|\n/g;;) {
          let os, Es = -1,
            Ps = 1;
          if (this.lineSeparator ? (Es = Cs.indexOf(this.lineSeparator, ts), Ps = this.lineSeparator.length) : (os = ks.exec(Cs)) && (Es = os.index, Ps = os[0].length), this.append(Cs.slice(ts, Es < 0 ? Cs.length : Es)), Es < 0) break;
          if (this.lineBreak(), Ps > 1)
            for (let Cs of this.points) Cs.node == ss && Cs.pos > this.text.length && (Cs.pos -= Ps - 1);
          ts = Es + Ps
        }
      }
      readNode(ss) {
        let Cs = ft.get(ss),
          ts = Cs && Cs.overrideDOMText;
        if (null != ts) {
          this.findPointInside(ss, ts.length);
          for (let ss = ts.iter(); !ss.next().done;) ss.lineBreak ? this.lineBreak() : this.append(ss.value)
        } else 3 == ss.nodeType ? this.readTextNode(ss) : "BR" == ss.nodeName ? ss.nextSibling && this.lineBreak() : 1 == ss.nodeType && this.readRange(ss.firstChild, null)
      }
      findPointBefore(ss, Cs) {
        for (let ts of this.points) ts.node == ss && ss.childNodes[ts.offset] == Cs && (ts.pos = this.text.length)
      }
      findPointInside(ss, Cs) {
        for (let ts of this.points)(3 == ss.nodeType ? ts.node == ss : ss.contains(ts.node)) && (ts.pos = this.text.length + (tk(ss, ts.node, ts.offset) ? Cs : 0))
      }
    }

    function tk(ss, Cs, ts) {
      for (;;) {
        if (!Cs || ts < ds(Cs)) return !1;
        if (Cs == ss) return !0;
        ts = Qs(Cs) + 1, Cs = Cs.parentNode
      }
    }

    function kk(ss, Cs) {
      let ts;
      for (; ss != Cs && ss; ss = ss.nextSibling) {
        let Cs = ft.get(ss);
        if (!(null === Cs || void 0 === Cs ? void 0 : Cs.isWidget())) return !1;
        Cs && (ts || (ts = [])).push(Cs)
      }
      if (ts)
        for (let ks of ts) {
          let ss = ks.overrideDOMText;
          if (null === ss || void 0 === ss ? void 0 : ss.length) return !1
        }
      return !0
    }
    class Ek {
      constructor(ss, Cs) {
        this.node = ss, this.offset = Cs, this.pos = -1
      }
    }
    class Pk {
      constructor(ss, Cs, ts, os) {
        this.typeOver = os, this.bounds = null, this.text = "", this.domChanged = Cs > -1;
        let {
          impreciseHead: Es,
          impreciseAnchor: Ps
        } = ss.docView, Os = ss.state.selection;
        if (ss.state.readOnly && Cs > -1) this.newSel = null;
        else if (Cs > -1 && (this.bounds = Ok(ss.docView.tile, Cs, ts, 0))) {
          let Cs = Es || Ps ? [] : function(ss) {
              let Cs = [];
              if (ss.root.activeElement != ss.contentDOM) return Cs;
              let {
                anchorNode: ts,
                anchorOffset: ks,
                focusNode: os,
                focusOffset: Es
              } = ss.observer.selectionRange;
              ts && (Cs.push(new Ek(ts, ks)), os == ts && Es == ks || Cs.push(new Ek(os, Es)));
              return Cs
            }(ss),
            ts = new Ck(Cs, ss);
          ts.readRange(this.bounds.startDOM, this.bounds.endDOM), this.text = ts.text, this.newSel = function(ss, Cs) {
            if (0 == ss.length) return null;
            let ts = ss[0].pos,
              os = 2 == ss.length ? ss[1].pos : ts;
            return ts > -1 && os > -1 ? ks.j.single(ts + Cs, os + Cs) : null
          }(Cs, this.bounds.from)
        } else {
          let Cs = ss.observer.selectionRange,
            ts = Es && Es.node == Cs.focusNode && Es.offset == Cs.focusOffset || !Ws(ss.contentDOM, Cs.focusNode) ? Os.main.head : ss.docView.posFromDOM(Cs.focusNode, Cs.focusOffset),
            os = Ps && Ps.node == Cs.anchorNode && Ps.offset == Cs.anchorOffset || !Ws(ss.contentDOM, Cs.anchorNode) ? Os.main.anchor : ss.docView.posFromDOM(Cs.anchorNode, Cs.anchorOffset),
            zs = ss.viewport;
          if ((ns.ios || ns.chrome) && Os.main.empty && ts != os && (zs.from > 0 || zs.to < ss.state.doc.length)) {
            let Cs = Math.min(ts, os),
              ks = Math.max(ts, os),
              Es = zs.from - Cs,
              Ps = zs.to - ks;
            0 != Es && 1 != Es && 0 != Cs || 0 != Ps && -1 != Ps && ks != ss.state.doc.length || (ts = 0, os = ss.state.doc.length)
          }
          if (ss.inputState.composing > -1 && Os.LT.length > 1) this.newSel = Os.replaceRange(ks.j.range(os, ts));
          else if (ss.lineWrapping && os == ts && (!Os.main.empty || Os.main.head != ts) && ss.inputState.lastTouchTime > Date.now() - 100) {
            let Cs = ss.coordsAtPos(ts, -1),
              os = 0;
            Cs && (os = ss.inputState.lastTouchY <= Cs.bottom ? -1 : 1), this.newSel = ks.j.create([ks.j.cursor(ts, os)])
          } else this.newSel = ks.j.single(os, ts)
        }
      }
    }

    function Ok(ss, Cs, ts, ks) {
      if (ss.isComposite()) {
        let os = -1,
          Es = -1,
          Ps = -1,
          Os = -1;
        for (let zs = 0, hs = ks, ps = ks; zs < ss.children.length; zs++) {
          let ks = ss.children[zs],
            xs = hs + ks.length;
          if (hs < Cs && xs > ts) return Ok(ks, Cs, ts, hs);
          if (xs >= Cs && -1 == os && (os = zs, Es = hs), hs > ts && ks.dom.parentNode == ss.dom) {
            Ps = zs, Os = ps;
            break
          }
          ps = xs, hs = xs + ks.breakAfter
        }
        return {
          from: Es,
          to: Os < 0 ? ks + ss.length : Os,
          startDOM: (os ? ss.children[os - 1].dom.nextSibling : null) || ss.dom.firstChild,
          endDOM: Ps < ss.children.length && Ps >= 0 ? ss.children[Ps].dom : null
        }
      }
      return ss.isText() ? {
        from: ks,
        to: ks + ss.length,
        startDOM: ss.dom,
        endDOM: ss.dom.nextSibling
      } : null
    }

    function zk(ss, Cs) {
      let ts, {
          newSel: os
        } = Cs,
        {
          state: Es
        } = ss,
        Ps = Es.selection.main,
        Os = ss.inputState.lastKeyTime > Date.now() - 100 ? ss.inputState.lastKeyCode : -1;
      if (Cs.bounds) {
        let {
          from: ss,
          to: os
        } = Cs.bounds, zs = Ps.from, hs = null;
        (8 === Os || ns.android && Cs.text.length < os - ss) && (zs = Ps.to, hs = "end");
        let ps, xs, Ds = Es.doc.sliceString(ss, os, sk);
        !Ps.empty && Ps.from >= ss && Ps.to <= os && (Cs.typeOver || Ds != Cs.text) && Ds.slice(0, Ps.from - ss) == Cs.text.slice(0, Ps.from - ss) && Ds.slice(Ps.to - ss) == Cs.text.slice(ps = Cs.text.length - (Ds.length - (Ps.to - ss))) ? ts = {
          from: Ps.from,
          to: Ps.to,
          insert: ks.H.of(Cs.text.slice(Ps.from - ss, ps).split(sk))
        } : (xs = pk(Ds, Cs.text, zs - ss, hs)) && (ns.chrome && 13 == Os && xs.toB == xs.from + 2 && Cs.text.slice(xs.from, xs.toB) == sk + sk && xs.toB--, ts = {
          from: ss + xs.from,
          to: ss + xs.toA,
          insert: ks.H.of(Cs.text.slice(xs.from, xs.toB).split(sk))
        })
      } else os && (!ss.hasFocus && Es.facet(dC) || xk(os, Ps)) && (os = null);
      if (!ts && !os) return !1;
      if ((ns.mac || ns.android) && ts && ts.from == ts.to && ts.from == Ps.head - 1 && /^\. ?$/.test(ts.insert.toString()) && "off" == ss.contentDOM.getAttribute("autocorrect") ? (os && 2 == ts.insert.length && (os = ks.j.single(os.main.anchor - 1, os.main.head - 1)), ts = {
          from: ts.from,
          to: ts.to,
          insert: ks.H.of([ts.insert.toString().replace(".", " ")])
        }) : Es.doc.lineAt(Ps.from).to < Ps.to && ss.docView.lineHasWidget(Ps.to) && ss.inputState.insertingTextAt > Date.now() - 50 ? ts = {
          from: Ps.from,
          to: Ps.to,
          insert: Es.toText(ss.inputState.insertingText)
        } : ns.chrome && ts && ts.from == ts.to && ts.from == Ps.head && "\n " == ts.insert.toString() && ss.lineWrapping && (os && (os = ks.j.single(os.main.anchor - 1, os.main.head - 1)), ts = {
          from: Ps.from,
          to: Ps.to,
          insert: ks.H.of([" "])
        }), ts) return hk(ss, ts, os, Os);
      if (os && !xk(os, Ps)) {
        let Cs = !1,
          ts = "select";
        return ss.inputState.lastSelectionTime > Date.now() - 50 && ("select" == ss.inputState.lastSelectionOrigin && (Cs = !0), ts = ss.inputState.lastSelectionOrigin, "select.pointer" == ts && (os = dt(Es.facet(Et).map((Cs => Cs(ss))), os))), ss.dispatch({
          selection: os,
          scrollIntoView: Cs,
          userEvent: ts
        }), !0
      }
      return !1
    }

    function hk(ss, Cs, ts) {
      let os = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1;
      if (ns.ios && ss.inputState.flushIOSKey(Cs)) return !0;
      let Es = ss.state.selection.main;
      if (ns.android && (Cs.to == Es.to && (Cs.from == Es.from || Cs.from == Es.from - 1 && " " == ss.state.sliceDoc(Cs.from, Es.from)) && 1 == Cs.insert.length && 2 == Cs.insert.lines && PC(ss.contentDOM, "Enter", 13) || (Cs.from == Es.from - 1 && Cs.to == Es.to && 0 == Cs.insert.length || 8 == os && Cs.insert.length < Cs.to - Cs.from && Cs.to > Es.head) && PC(ss.contentDOM, "Backspace", 8) || Cs.from == Es.from && Cs.to == Es.to + 1 && 0 == Cs.insert.length && PC(ss.contentDOM, "Delete", 46))) return !0;
      let Ps, Os = Cs.insert.toString();
      ss.inputState.composing >= 0 && ss.inputState.composing++;
      let zs = () => Ps || (Ps = function(ss, Cs, ts) {
        let os, Es = ss.state,
          Ps = Es.selection.main,
          Os = -1;
        if (Cs.from == Cs.to && Cs.from < Ps.from || Cs.from > Ps.to) {
          let ts = Cs.from < Ps.from ? -1 : 1,
            ks = ts < 0 ? Ps.from : Ps.to,
            os = Yt(Es.facet(Et).map((Cs => Cs(ss))), ks, ts);
          Cs.from == os && (Os = os)
        }
        if (Os > -1) os = {
          changes: Cs,
          selection: ks.j.cursor(Cs.from + Cs.insert.length, -1)
        };
        else if (Cs.from >= Ps.from && Cs.to <= Ps.to && Cs.to - Cs.from >= (Ps.to - Ps.from) / 3 && (!ts || ts.main.empty && ts.main.from == Cs.from + Cs.insert.length) && ss.inputState.composing < 0) {
          let ts = Ps.from < Cs.from ? Es.sliceDoc(Ps.from, Cs.from) : "",
            ks = Ps.to > Cs.to ? Es.sliceDoc(Cs.to, Ps.to) : "";
          os = Es.replaceSelection(ss.state.toText(ts + Cs.insert.sliceString(0, void 0, ss.state.lineBreak) + ks))
        } else {
          let Os = Es.changes(Cs),
            zs = ts && ts.main.to <= Os.newLength ? ts.main : void 0;
          if (Es.selection.LT.length > 1 && (ss.inputState.composing >= 0 || ss.inputState.compositionPendingChange) && Cs.to <= Ps.to + 10 && Cs.to >= Ps.to - 10) {
            let hs, ps = ss.state.sliceDoc(Cs.from, Cs.to),
              xs = ts && it(ss, ts.main.head);
            if (xs) {
              let ss = Cs.insert.length - (Cs.to - Cs.from);
              hs = {
                from: xs.from,
                to: xs.to - ss
              }
            } else hs = ss.state.doc.lineAt(Ps.head);
            let Ds = Ps.to - Cs.to;
            os = Es.changeByRange((ts => {
              if (ts.from == Ps.from && ts.to == Ps.to) return {
                changes: Os,
                range: zs || ts.map(Os)
              };
              let os = ts.to - Ds,
                xs = os - ps.length;
              if (ss.state.sliceDoc(xs, os) != ps || os >= hs.from && xs <= hs.to) return {
                range: ts
              };
              let qs = Es.changes({
                  from: xs,
                  to: os,
                  insert: Cs.insert
                }),
                fs = ts.to - Ps.to;
              return {
                changes: qs,
                range: zs ? ks.j.range(Math.max(0, zs.anchor + fs), Math.max(0, zs.head + fs)) : ts.map(qs)
              }
            }))
          } else os = {
            changes: Os,
            selection: zs && Es.selection.replaceRange(zs)
          }
        }
        let zs = "input.type";
        (ss.composing || ss.inputState.compositionPendingChange && ss.inputState.compositionEndedAt > Date.now() - 50) && (ss.inputState.compositionPendingChange = !1, zs += ".compose", ss.inputState.compositionFirstChange && (zs += ".start", ss.inputState.compositionFirstChange = !1));
        return Es.update(os, {
          userEvent: zs,
          scrollIntoView: !0
        })
      }(ss, Cs, ts));
      return ss.state.facet(gC).some((ts => ts(ss, Cs.from, Cs.to, Os, zs))) || ss.dispatch(zs()), !0
    }

    function pk(ss, Cs, ts, ks) {
      let os = Math.min(ss.length, Cs.length),
        Es = 0;
      for (; Es < os && ss.charCodeAt(Es) == Cs.charCodeAt(Es);) Es++;
      if (Es == os && ss.length == Cs.length) return null;
      let Ps = ss.length,
        Os = Cs.length;
      for (; Ps > 0 && Os > 0 && ss.charCodeAt(Ps - 1) == Cs.charCodeAt(Os - 1);) Ps--, Os--;
      if ("end" == ks) {
        ts -= Ps + Math.max(0, Es - Math.min(Ps, Os)) - Es
      }
      if (Ps < Es && ss.length < Cs.length) {
        Es -= ts <= Es && ts >= Ps ? Es - ts : 0, Os = Es + (Os - Ps), Ps = Es
      } else if (Os < Es) {
        Es -= ts <= Es && ts >= Os ? Es - ts : 0, Ps = Es + (Ps - Os), Os = Es
      }
      return {
        from: Es,
        toA: Ps,
        toB: Os
      }
    }

    function xk(ss, Cs) {
      return Cs.head == ss.main.head && Cs.anchor == ss.main.anchor
    }
    class Dk {
      setSelectionOrigin(ss) {
        this.lastSelectionOrigin = ss, this.lastSelectionTime = Date.now()
      }
      constructor(ss) {
        this.view = ss, this.lastKeyCode = 0, this.lastKeyTime = 0, this.lastTouchTime = 0, this.lastTouchX = 0, this.lastTouchY = 0, this.lastFocusTime = 0, this.lastScrollTop = 0, this.lastScrollLeft = 0, this.lastWheelEvent = 0, this.pendingIOSKey = void 0, this.tabFocusMode = -1, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastContextMenu = 0, this.scrollHandlers = [], this.handlers = Object.create(null), this.composing = -1, this.compositionFirstChange = null, this.compositionEndedAt = 0, this.compositionPendingKey = !1, this.compositionPendingChange = !1, this.insertingText = "", this.insertingTextAt = 0, this.mouseSelection = null, this.draggedContent = null, this.handleEvent = this.handleEvent.bind(this), this.notifiedFocused = ss.hasFocus, ns.safari && ss.contentDOM.addEventListener("input", (() => null)), ns.gecko && function(ss) {
          gk.has(ss) || (gk.add(ss), ss.addEventListener("copy", (() => {})), ss.addEventListener("cut", (() => {})))
        }(ss.contentDOM.ownerDocument)
      }
      handleEvent(ss) {
        (function(ss, Cs) {
          if (!Cs.bubbles) return !0;
          if (Cs.defaultPrevented) return !1;
          for (let ts, ks = Cs.target; ks != ss.contentDOM; ks = ks.parentNode)
            if (!ks || 11 == ks.nodeType || (ts = ft.get(ks)) && ts.isWidget() && !ts.isHidden && ts.widget.ignoreEvent(Cs)) return !1;
          return !0
        })(this.view, ss) && !this.ignoreDuringComposition(ss) && ("keydown" == ss.type && this.keydown(ss) || (0 != this.view.updateState ? Promise.resolve().then((() => this.runHandlers(ss.type, ss))) : this.runHandlers(ss.type, ss)))
      }
      runHandlers(ss, Cs) {
        let ts = this.handlers[ss];
        if (ts) {
          for (let ss of ts.observers) ss(this.view, Cs);
          for (let ss of ts.handlers) {
            if (Cs.defaultPrevented) break;
            if (ss(this.view, Cs)) {
              Cs.preventDefault();
              break
            }
          }
        }
      }
      ensureHandlers(ss) {
        let Cs = fk(ss),
          ts = this.handlers,
          ks = this.view.contentDOM;
        for (let os in Cs)
          if ("scroll" != os) {
            let ss = !Cs[os].handlers.length,
              Es = ts[os];
            Es && ss != !Es.handlers.length && (ks.removeEventListener(os, this.handleEvent), Es = null), Es || ks.addEventListener(os, this.handleEvent, {
              passive: ss
            })
          } for (let os in ts) "scroll" == os || Cs[os] || ks.removeEventListener(os, this.handleEvent);
        this.handlers = Cs
      }
      keydown(ss) {
        if (this.lastKeyCode = ss.keyCode, this.lastKeyTime = Date.now(), 9 == ss.keyCode && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)) return !0;
        if (this.tabFocusMode > 0 && 27 != ss.keyCode && Mk.indexOf(ss.keyCode) < 0 && (this.tabFocusMode = -1), ns.android && ns.chrome && !ss.synthetic && (13 == ss.keyCode || 8 == ss.keyCode)) return this.view.observer.delayAndroidKey(ss.key, ss.keyCode), !0;
        let Cs;
        return !ns.ios || ss.synthetic || ss.altKey || ss.metaKey || ss.shiftKey || !((Cs = Hk.find((Cs => Cs.keyCode == ss.keyCode))) && !ss.ctrlKey || Tk.indexOf(ss.key) > -1 && ss.ctrlKey) ? (229 != ss.keyCode && this.view.observer.forceFlush(), !1) : (this.pendingIOSKey = Cs || ss, setTimeout((() => this.flushIOSKey()), 250), !0)
      }
      flushIOSKey(ss) {
        let Cs = this.pendingIOSKey;
        return !!Cs && (!("Enter" == Cs.key && ss && ss.from < ss.to && /^\S+$/.test(ss.insert.toString())) && (this.pendingIOSKey = void 0, PC(this.view.contentDOM, Cs.key, Cs.keyCode, Cs instanceof KeyboardEvent ? Cs : void 0)))
      }
      ignoreDuringComposition(ss) {
        return !(!/^key/.test(ss.type) || ss.synthetic) && (this.composing > 0 || !!(ns.safari && !ns.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100) && (this.compositionPendingKey = !1, !0))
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

    function qk(ss, Cs) {
      return (ts, ks) => {
        try {
          return Cs.call(ss, ks, ts)
        } catch (os) {
          YC(ts.state, os)
        }
      }
    }

    function fk(ss) {
      let Cs = Object.create(null);

      function ts(ss) {
        return Cs[ss] || (Cs[ss] = {
          observers: [],
          handlers: []
        })
      }
      for (let ks of ss) {
        let ss = ks.spec,
          Cs = ss && ss.plugin.domEventHandlers,
          os = ss && ss.plugin.domEventObservers;
        if (Cs)
          for (let Es in Cs) {
            let ss = Cs[Es];
            ss && ts(Es).handlers.push(qk(ks.value, ss))
          }
        if (os)
          for (let Es in os) {
            let ss = os[Es];
            ss && ts(Es).observers.push(qk(ks.value, ss))
          }
      }
      for (let ks in Ak) ts(ks).handlers.push(Ak[ks]);
      for (let ks in Sk) ts(ks).observers.push(Sk[ks]);
      return Cs
    }
    const Hk = [{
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
      Tk = "dthko",
      Mk = [16, 17, 18, 20, 91, 92, 224, 225];

    function wk(ss) {
      return .7 * Math.max(0, ss) + 8
    }
    class Xk {
      constructor(ss, Cs, ts, os) {
        this.view = ss, this.startEvent = Cs, this.style = ts, this.mustSelect = os, this.scrollSpeed = {
          x: 0,
          y: 0
        }, this.scrolling = -1, this.lastEvent = Cs, this.scrollParents = sC(ss.contentDOM), this.atoms = ss.state.facet(Et).map((Cs => Cs(ss)));
        let Es = ss.contentDOM.ownerDocument;
        Es.addEventListener("mousemove", this.move = this.move.bind(this)), Es.addEventListener("mouseup", this.up = this.up.bind(this)), this.extend = Cs.shiftKey, this.multiple = ss.state.facet(ks.m.allowMultipleSelections) && function(ss, Cs) {
          let ts = ss.state.facet(bC);
          return ts.length ? ts[0](Cs) : ns.mac ? Cs.metaKey : Cs.ctrlKey
        }(ss, Cs), this.dragging = !(! function(ss, Cs) {
          let {
            main: ts
          } = ss.state.selection;
          if (ts.empty) return !1;
          let ks = ys(ss.root);
          if (!ks || 0 == ks.rangeCount) return !0;
          let os = ks.getRangeAt(0).getClientRects();
          for (let Es = 0; Es < os.length; Es++) {
            let ss = os[Es];
            if (ss.left <= Cs.clientX && ss.right >= Cs.clientX && ss.top <= Cs.clientY && ss.bottom >= Cs.clientY) return !0
          }
          return !1
        }(ss, Cs) || 1 != Bk(Cs)) && null
      }
      start(ss) {
        !1 === this.dragging && this.select(ss)
      }
      move(ss) {
        if (0 == ss.buttons) return this.destroy();
        if (this.dragging || null == this.dragging && (Cs = this.startEvent, ts = ss, Math.max(Math.abs(Cs.clientX - ts.clientX), Math.abs(Cs.clientY - ts.clientY)) < 10)) return;
        var Cs, ts;
        this.select(this.lastEvent = ss);
        let ks = 0,
          os = 0,
          Es = 0,
          Ps = 0,
          Os = this.view.win.innerWidth,
          zs = this.view.win.innerHeight;
        this.scrollParents.x && ({
          left: Es,
          right: Os
        } = this.scrollParents.x.getBoundingClientRect()), this.scrollParents.y && ({
          top: Ps,
          bottom: zs
        } = this.scrollParents.y.getBoundingClientRect());
        let hs = ht(this.view);
        ss.clientX - hs.left <= Es + 6 ? ks = -wk(Es - ss.clientX) : ss.clientX + hs.right >= Os - 6 && (ks = wk(ss.clientX - Os)), ss.clientY - hs.top <= Ps + 6 ? os = -wk(Ps - ss.clientY) : ss.clientY + hs.bottom >= zs - 6 && (os = wk(ss.clientY - zs)), this.setScrollSpeed(ks, os)
      }
      up(ss) {
        null == this.dragging && this.select(this.lastEvent), this.dragging || ss.preventDefault(), this.destroy()
      }
      destroy() {
        this.setScrollSpeed(0, 0);
        let ss = this.view.contentDOM.ownerDocument;
        ss.removeEventListener("mousemove", this.move), ss.removeEventListener("mouseup", this.up), this.view.inputState.mouseSelection = this.view.inputState.draggedContent = null
      }
      setScrollSpeed(ss, Cs) {
        this.scrollSpeed = {
          x: ss,
          y: Cs
        }, ss || Cs ? this.scrolling < 0 && (this.scrolling = setInterval((() => this.scroll()), 50)) : this.scrolling > -1 && (clearInterval(this.scrolling), this.scrolling = -1)
      }
      scroll() {
        let {
          x: ss,
          y: Cs
        } = this.scrollSpeed;
        ss && this.scrollParents.x && (this.scrollParents.x.scrollLeft += ss, ss = 0), Cs && this.scrollParents.y && (this.scrollParents.y.scrollTop += Cs, Cs = 0), (ss || Cs) && this.view.win.scrollBy(ss, Cs), !1 === this.dragging && this.select(this.lastEvent)
      }
      select(ss) {
        let {
          view: Cs
        } = this, ts = dt(this.atoms, this.style.get(ss, this.extend, this.multiple));
        !this.mustSelect && ts.eq(Cs.state.selection, !1 === this.dragging) || this.view.dispatch({
          selection: ts,
          userEvent: "select.pointer"
        }), this.mustSelect = !1
      }
      update(ss) {
        ss.transactions.some((ss => ss.isUserEvent("input.type"))) ? this.destroy() : this.style.update(ss) && setTimeout((() => this.select(this.lastEvent)), 20)
      }
    }
    const Ak = Object.create(null),
      Sk = Object.create(null),
      uk = ns.ie && ns.ie_version < 15 || ns.ios && ns.webkit_version < 604;

    function nk(ss, Cs, ts) {
      for (let ks of ss.facet(Cs)) ts = ks(ts, ss);
      return ts
    }

    function vk(ss, Cs) {
      Cs = nk(ss.state, yC, Cs);
      let ts, {
          state: os
        } = ss,
        Es = 1,
        Ps = os.toText(Cs),
        Os = Ps.lines == os.selection.LT.length;
      if (null != ck && os.selection.LT.every((ss => ss.empty)) && ck == Ps.toString()) {
        let ss = -1;
        ts = os.changeByRange((ts => {
          let zs = os.doc.lineAt(ts.from);
          if (zs.from == ss) return {
            range: ts
          };
          ss = zs.from;
          let hs = os.toText((Os ? Ps.line(Es++).text : Cs) + os.lineBreak);
          return {
            changes: {
              from: zs.from,
              insert: hs
            },
            range: ks.j.cursor(ts.from + hs.length)
          }
        }))
      } else ts = Os ? os.changeByRange((ss => {
        let Cs = Ps.line(Es++);
        return {
          changes: {
            from: ss.from,
            to: ss.to,
            insert: Cs.text
          },
          range: ks.j.cursor(ss.from + Cs.length)
        }
      })) : os.replaceSelection(Ps);
      ss.dispatch(ts, {
        userEvent: "input.paste",
        scrollIntoView: !0
      })
    }

    function lk(ss, Cs, ts, os) {
      if (1 == os) return ks.j.cursor(Cs, ts);
      if (2 == os) return function(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          os = ss.charCategorizer(Cs),
          Es = ss.doc.lineAt(Cs),
          Ps = Cs - Es.from;
        if (0 == Es.length) return ks.j.cursor(Cs);
        0 == Ps ? ts = 1 : Ps == Es.length && (ts = -1);
        let Os = Ps,
          zs = Ps;
        ts < 0 ? Os = (0, ks.X)(Es.text, Ps, !1) : zs = (0, ks.X)(Es.text, Ps);
        let hs = os(Es.text.slice(Os, zs));
        for (; Os > 0;) {
          let ss = (0, ks.X)(Es.text, Os, !1);
          if (os(Es.text.slice(ss, Os)) != hs) break;
          Os = ss
        }
        for (; zs < Es.length;) {
          let ss = (0, ks.X)(Es.text, zs);
          if (os(Es.text.slice(zs, ss)) != hs) break;
          zs = ss
        }
        return ks.j.range(Os + Es.from, zs + Es.from)
      }(ss.state, Cs, ts);
      {
        let os = ss.docView.lineAt(Cs, ts),
          Es = ss.state.doc.lineAt(os ? os.posAtEnd : Cs),
          Ps = os ? os.posAtStart : Es.from,
          Os = os ? os.posAtEnd : Es.to;
        return Os < ss.state.doc.length && Os == Es.to && Os++, ks.j.range(Ps, Os)
      }
    }
    Sk.scroll = ss => {
      ss.inputState.lastScrollTop = ss.scrollDOM.scrollTop, ss.inputState.lastScrollLeft = ss.scrollDOM.scrollLeft
    }, Sk.wheel = Sk.mousewheel = ss => {
      ss.inputState.lastWheelEvent = Date.now()
    }, Ak.keydown = (ss, Cs) => (ss.inputState.setSelectionOrigin("select"), 27 == Cs.keyCode && 0 != ss.inputState.tabFocusMode && (ss.inputState.tabFocusMode = Date.now() + 2e3), !1), Sk.touchstart = (ss, Cs) => {
      let ts = ss.inputState,
        ks = Cs.targetTouches[0];
      ts.lastTouchTime = Date.now(), ks && (ts.lastTouchX = ks.clientX, ts.lastTouchY = ks.clientY), ts.setSelectionOrigin("select.pointer")
    }, Sk.touchmove = ss => {
      ss.inputState.setSelectionOrigin("select.pointer")
    }, Ak.mousedown = (ss, Cs) => {
      if (ss.observer.flush(), ss.inputState.lastTouchTime > Date.now() - 2e3) return !1;
      let ts = null;
      for (let ks of ss.state.facet(KC))
        if (ts = ks(ss, Cs), ts) break;
      if (ts || 0 != Cs.button || (ts = function(ss, Cs) {
          let ts = ss.posAndSideAtCoords({
              x: Cs.clientX,
              y: Cs.clientY
            }, !1),
            os = Bk(Cs),
            Es = ss.state.selection;
          return {
            update(ss) {
              ss.docChanged && (ts.pos = ss.changes.mapPos(ts.pos), Es = Es.map(ss.changes))
            },
            get(Cs, Ps, Os) {
              let zs, hs = ss.posAndSideAtCoords({
                  x: Cs.clientX,
                  y: Cs.clientY
                }, !1),
                ps = lk(ss, hs.pos, hs.assoc, os);
              if (ts.pos != hs.pos && !Ps) {
                let Cs = lk(ss, ts.pos, ts.assoc, os),
                  Es = Math.min(Cs.from, ps.from),
                  Ps = Math.max(Cs.to, ps.to);
                ps = Es < ps.from ? ks.j.range(Es, Ps, ps.assoc) : ks.j.range(Ps, Es, ps.assoc)
              }
              return Ps ? Es.replaceRange(Es.main.extend(ps.from, ps.to, ps.assoc)) : Os && 1 == os && Es.LT.length > 1 && (zs = function(ss, Cs) {
                for (let ts = 0; ts < ss.LT.length; ts++) {
                  let {
                    from: os,
                    to: Es
                  } = ss.LT[ts];
                  if (os <= Cs && Es >= Cs) return ks.j.create(ss.LT.slice(0, ts).concat(ss.LT.slice(ts + 1)), ss.mainIndex == ts ? 0 : ss.mainIndex - (ss.mainIndex > ts ? 1 : 0))
                }
                return null
              }(Es, hs.pos)) ? zs : Os ? Es.addRange(ps) : ks.j.create([ps])
            }
          }
        }(ss, Cs)), ts) {
        let ks = !ss.hasFocus;
        ss.inputState.startMouseSelection(new Xk(ss, Cs, ts, ks)), ks && ss.observer.ignore((() => {
          oC(ss.contentDOM);
          let Cs = ss.root.activeElement;
          Cs && !Cs.contains(ss.contentDOM) && Cs.blur()
        }));
        let os = ss.inputState.mouseSelection;
        if (os) return os.start(Cs), !1 === os.dragging
      } else ss.inputState.setSelectionOrigin("select.pointer");
      return !1
    };
    const Vk = ns.ie && ns.ie_version <= 11;
    let Gk = null,
      ak = 0,
      Fk = 0;

    function Bk(ss) {
      if (!Vk) return ss.detail;
      let Cs = Gk,
        ts = Fk;
      return Gk = ss, Fk = Date.now(), ak = !Cs || ts > Date.now() - 400 && Math.abs(Cs.clientX - ss.clientX) < 2 && Math.abs(Cs.clientY - ss.clientY) < 2 ? (ak + 1) % 3 : 1
    }

    function bk(ss, Cs, ts, ks) {
      if (!(ts = nk(ss.state, yC, ts))) return;
      let os = ss.posAtCoords({
          x: Cs.clientX,
          y: Cs.clientY
        }, !1),
        {
          draggedContent: Es
        } = ss.inputState,
        Ps = ks && Es && function(ss, Cs) {
          let ts = ss.state.facet(cC);
          return ts.length ? ts[0](Cs) : ns.mac ? !Cs.altKey : !Cs.ctrlKey
        }(ss, Cs) ? {
          from: Es.from,
          to: Es.to
        } : null,
        Os = {
          from: os,
          insert: ts
        },
        zs = ss.state.changes(Ps ? [Ps, Os] : Os);
      ss.focus(), ss.dispatch({
        changes: zs,
        selection: {
          anchor: zs.mapPos(os, -1),
          head: zs.mapPos(os, 1)
        },
        userEvent: Ps ? "move.drop" : "input.drop"
      }), ss.inputState.draggedContent = null
    }
    Ak.dragstart = (ss, Cs) => {
      let {
        selection: {
          main: ts
        }
      } = ss.state;
      if (Cs.target.draggable) {
        let os = ss.docView.tile.nearest(Cs.target);
        if (os && os.isWidget()) {
          let ss = os.posAtStart,
            Cs = ss + os.length;
          (ss >= ts.to || Cs <= ts.from) && (ts = ks.j.range(ss, Cs))
        }
      }
      let {
        inputState: os
      } = ss;
      return os.mouseSelection && (os.mouseSelection.dragging = !0), os.draggedContent = ts, Cs.dataTransfer && (Cs.dataTransfer.setData("Text", nk(ss.state, WC, ss.state.sliceDoc(ts.from, ts.to))), Cs.dataTransfer.effectAllowed = "copyMove"), !1
    }, Ak.dragend = ss => (ss.inputState.draggedContent = null, !1), Ak.drop = (ss, Cs) => {
      if (!Cs.dataTransfer) return !1;
      if (ss.state.readOnly) return !0;
      let ts = Cs.dataTransfer.files;
      if (ts && ts.length) {
        let ks = Array(ts.length),
          os = 0,
          Es = () => {
            ++os == ts.length && bk(ss, Cs, ks.filter((ss => null != ss)).join(ss.state.lineBreak), !1)
          };
        for (let ss = 0; ss < ts.length; ss++) {
          let Cs = new FileReader;
          Cs.onerror = Es, Cs.onload = () => {
            /[\x00-\x08\x0e-\x1f]{2}/.test(Cs.result) || (ks[ss] = Cs.result), Es()
          }, Cs.readAsText(ts[ss])
        }
        return !0
      } {
        let ts = Cs.dataTransfer.getData("Text");
        if (ts) return bk(ss, Cs, ts, !0), !0
      }
      return !1
    }, Ak.paste = (ss, Cs) => {
      if (ss.state.readOnly) return !0;
      ss.observer.flush();
      let ts = uk ? null : Cs.clipboardData;
      return ts ? (vk(ss, ts.getData("text/plain") || ts.getData("text/uri-list")), !0) : (function(ss) {
        let Cs = ss.dom.parentNode;
        if (!Cs) return;
        let ts = Cs.appendChild(document.createElement("textarea"));
        ts.style.cssText = "position: fixed; left: -10000px; top: 10px", ts.focus(), setTimeout((() => {
          ss.focus(), ts.remove(), vk(ss, ts.value)
        }), 50)
      }(ss), !1)
    };
    let ck = null;
    Ak.copy = Ak.cut = (ss, Cs) => {
      if (!is(ss.contentDOM, ss.observer.selectionRange)) return !1;
      let {
        text: ts,
        LT: ks,
        linewise: os
      } = function(ss) {
        let Cs = [],
          ts = [],
          ks = !1;
        for (let os of ss.selection.LT) os.empty || (Cs.push(ss.sliceDoc(os.from, os.to)), ts.push(os));
        if (!Cs.length) {
          let os = -1;
          for (let {
              from: ks
            }
            of ss.selection.LT) {
            let Es = ss.doc.lineAt(ks);
            Es.number > os && (Cs.push(Es.text), ts.push({
              from: Es.from,
              to: Math.min(ss.doc.length, Es.to + 1)
            })), os = Es.number
          }
          ks = !0
        }
        return {
          text: nk(ss, WC, Cs.join(ss.lineBreak)),
          LT: ts,
          linewise: ks
        }
      }(ss.state);
      if (!ts && !os) return !1;
      ck = os ? ts : null, "cut" != Cs.type || ss.state.readOnly || ss.dispatch({
        changes: ks,
        scrollIntoView: !0,
        userEvent: "delete.cut"
      });
      let Es = uk ? null : Cs.clipboardData;
      return Es ? (Es.clearData(), Es.setData("text/plain", ts), !0) : (function(ss, Cs) {
        let ts = ss.dom.parentNode;
        if (!ts) return;
        let ks = ts.appendChild(document.createElement("textarea"));
        ks.style.cssText = "position: fixed; left: -10000px; top: 10px", ks.value = Cs, ks.focus(), ks.selectionEnd = Cs.length, ks.selectionStart = 0, setTimeout((() => {
          ks.remove(), ss.focus()
        }), 50)
      }(ss, ts), !1)
    };
    const Kk = ks.d.define();

    function Rk(ss, Cs) {
      let ts = [];
      for (let ks of ss.facet(UC)) {
        let os = ks(ss, Cs);
        os && ts.push(os)
      }
      return ts.length ? ss.update({
        effects: ts,
        annotations: Kk.of(!0)
      }) : null
    }

    function Lk(ss) {
      setTimeout((() => {
        let Cs = ss.hasFocus;
        if (Cs != ss.inputState.notifiedFocused) {
          let ts = Rk(ss.state, Cs);
          ts ? ss.dispatch(ts) : ss.update([])
        }
      }), 10)
    }
    Sk.focus = ss => {
      ss.inputState.lastFocusTime = Date.now(), ss.scrollDOM.scrollTop || !ss.inputState.lastScrollTop && !ss.inputState.lastScrollLeft || (ss.scrollDOM.scrollTop = ss.inputState.lastScrollTop, ss.scrollDOM.scrollLeft = ss.inputState.lastScrollLeft), Lk(ss)
    }, Sk.blur = ss => {
      ss.observer.clearSelectionRange(), Lk(ss)
    }, Sk.compositionstart = Sk.compositionupdate = ss => {
      ss.observer.editContext || (null == ss.inputState.compositionFirstChange && (ss.inputState.compositionFirstChange = !0), ss.inputState.composing < 0 && (ss.inputState.composing = 0))
    }, Sk.compositionend = ss => {
      ss.observer.editContext || (ss.inputState.composing = -1, ss.inputState.compositionEndedAt = Date.now(), ss.inputState.compositionPendingKey = !0, ss.inputState.compositionPendingChange = ss.observer.pendingRecords().length > 0, ss.inputState.compositionFirstChange = null, ns.chrome && ns.android ? ss.observer.flushSoon() : ss.inputState.compositionPendingChange ? Promise.resolve().then((() => ss.observer.flush())) : setTimeout((() => {
        ss.inputState.composing < 0 && ss.docView.hasComposition && ss.update([])
      }), 50))
    }, Sk.contextmenu = ss => {
      ss.inputState.lastContextMenu = Date.now()
    }, Ak.beforeinput = (ss, Cs) => {
      var ts, ks;
      if ("insertText" != Cs.inputType && "insertCompositionText" != Cs.inputType || (ss.inputState.insertingText = Cs.data, ss.inputState.insertingTextAt = Date.now()), "insertReplacementText" == Cs.inputType && ss.observer.editContext) {
        let ks = null === (ts = Cs.dataTransfer) || void 0 === ts ? void 0 : ts.getData("text/plain"),
          os = Cs.getTargetRanges();
        if (ks && os.length) {
          let Cs = os[0],
            ts = ss.posAtDOM(Cs.startContainer, Cs.startOffset),
            Es = ss.posAtDOM(Cs.endContainer, Cs.endOffset);
          return hk(ss, {
            from: ts,
            to: Es,
            insert: ss.state.toText(ks)
          }, null), !0
        }
      }
      let os;
      if (ns.chrome && ns.android && (os = Hk.find((ss => ss.inputType == Cs.inputType))) && (ss.observer.delayAndroidKey(os.key, os.keyCode), "Backspace" == os.key || "Delete" == os.key)) {
        let Cs = (null === (ks = window.visualViewport) || void 0 === ks ? void 0 : ks.height) || 0;
        setTimeout((() => {
          var ts;
          ((null === (ts = window.visualViewport) || void 0 === ts ? void 0 : ts.height) || 0) > Cs + 10 && ss.hasFocus && (ss.contentDOM.blur(), ss.focus())
        }), 100)
      }
      return ns.ios && "deleteContentForward" == Cs.inputType && ss.observer.flushSoon(), ns.safari && "insertText" == Cs.inputType && ss.inputState.composing >= 0 && setTimeout((() => Sk.compositionend(ss, Cs)), 20), !1
    };
    const gk = new Set;
    const Uk = ["pre-wrap", "normal", "pre-line", "break-spaces"];
    let yk = !1;

    function Wk() {
      yk = !1
    }
    class ik {
      constructor(ss) {
        this.lineWrapping = ss, this.doc = ks.H.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
      }
      heightForGap(ss, Cs) {
        let ts = this.doc.lineAt(Cs).number - this.doc.lineAt(ss).number + 1;
        return this.lineWrapping && (ts += Math.max(0, Math.ceil((Cs - ss - ts * this.lineLength * .5) / this.lineLength))), this.lineHeight * ts
      }
      heightForLine(ss) {
        if (!this.lineWrapping) return this.lineHeight;
        return (1 + Math.max(0, Math.ceil((ss - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight
      }
      setDoc(ss) {
        return this.doc = ss, this
      }
      mustRefreshForWrapping(ss) {
        return Uk.indexOf(ss) > -1 != this.lineWrapping
      }
      mustRefreshForHeights(ss) {
        let Cs = !1;
        for (let ts = 0; ts < ss.length; ts++) {
          let ks = ss[ts];
          ks < 0 ? ts++ : this.heightSamples[Math.floor(10 * ks)] || (Cs = !0, this.heightSamples[Math.floor(10 * ks)] = !0)
        }
        return Cs
      }
      refresh(ss, Cs, ts, ks, os, Es) {
        let Ps = Uk.indexOf(ss) > -1,
          Os = Math.abs(Cs - this.lineHeight) > .3 || this.lineWrapping != Ps || Math.abs(ts - this.charWidth) > .1;
        if (this.lineWrapping = Ps, this.lineHeight = Cs, this.charWidth = ts, this.textHeight = ks, this.lineLength = os, Os) {
          this.heightSamples = {};
          for (let ss = 0; ss < Es.length; ss++) {
            let Cs = Es[ss];
            Cs < 0 ? ss++ : this.heightSamples[Math.floor(10 * Cs)] = !0
          }
        }
        return Os
      }
    }
    class rk {
      constructor(ss, Cs) {
        this.from = ss, this.heights = Cs, this.index = 0
      }
      get more() {
        return this.index < this.heights.length
      }
    }
    class Zk {
      constructor(ss, Cs, ts, ks, os) {
        this.from = ss, this.length = Cs, this.top = ts, this.height = ks, this._content = os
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
        return this._content instanceof Rs ? this._content.widget : null
      }
      get widgetLineBreaks() {
        return "number" == typeof this._content ? this._content : 0
      }
      join(ss) {
        let Cs = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(ss._content) ? ss._content : [ss]);
        return new Zk(this.from, this.length + ss.length, this.top, this.height + ss.height, Cs)
      }
    }
    var Qk = function(ss) {
      return ss[ss.ByPos = 0] = "ByPos", ss[ss.ByHeight = 1] = "ByHeight", ss[ss.ByPosNoHeight = 2] = "ByPosNoHeight", ss
    }(Qk || (Qk = {}));
    const Jk = .001;
    class Ik {
      constructor(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.length = ss, this.height = Cs, this.flags = ts
      }
      get outdated() {
        return (2 & this.flags) > 0
      }
      set outdated(ss) {
        this.flags = (ss ? 2 : 0) | -3 & this.flags
      }
      setHeight(ss) {
        this.height != ss && (Math.abs(this.height - ss) > Jk && (yk = !0), this.height = ss)
      }
      replace(ss, Cs, ts) {
        return Ik.of(ts)
      }
      decomposeLeft(ss, Cs) {
        Cs.push(this)
      }
      decomposeRight(ss, Cs) {
        Cs.push(this)
      }
      applyChanges(ss, Cs, ts, ks) {
        let os = this,
          Es = ts.doc;
        for (let Ps = ks.length - 1; Ps >= 0; Ps--) {
          let {
            fromA: Os,
            toA: zs,
            fromB: hs,
            toB: ps
          } = ks[Ps], xs = os.lineAt(Os, Qk.ByPosNoHeight, ts.setDoc(Cs), 0, 0), Ds = xs.to >= zs ? xs : os.lineAt(zs, Qk.ByPosNoHeight, ts, 0, 0);
          for (ps += Ds.to - zs, zs = Ds.to; Ps > 0 && xs.from <= ks[Ps - 1].toA;) Os = ks[Ps - 1].fromA, hs = ks[Ps - 1].fromB, Ps--, Os < xs.from && (xs = os.lineAt(Os, Qk.ByPosNoHeight, ts, 0, 0));
          hs += xs.from - Os, Os = xs.from;
          let qs = Co.build(ts.setDoc(Es), ss, hs, ps);
          os = Yk(os, os.replace(Os, zs, qs))
        }
        return os.updateHeight(ts, 0)
      }
      static empty() {
        return new Nk(0, 0, 0)
      }
      static of (ss) {
        if (1 == ss.length) return ss[0];
        let Cs = 0,
          ts = ss.length,
          ks = 0,
          os = 0;
        for (;;)
          if (Cs == ts)
            if (ks > 2 * os) {
              let os = ss[Cs - 1];
              os.break ? ss.splice(--Cs, 1, os.left, null, os.right) : ss.splice(--Cs, 1, os.left, os.right), ts += 1 + os.break, ks -= os.size
            } else {
              if (!(os > 2 * ks)) break;
              {
                let Cs = ss[ts];
                Cs.break ? ss.splice(ts, 1, Cs.left, null, Cs.right) : ss.splice(ts, 1, Cs.left, Cs.right), ts += 2 + Cs.break, os -= Cs.size
              }
            }
        else if (ks < os) {
          let ts = ss[Cs++];
          ts && (ks += ts.size)
        } else {
          let Cs = ss[--ts];
          Cs && (os += Cs.size)
        }
        let Es = 0;
        return null == ss[Cs - 1] ? (Es = 1, Cs--) : null == ss[Cs] && (Es = 1, ts++), new jk(Ik.of(ss.slice(0, Cs)), Es, Ik.of(ss.slice(ts)))
      }
    }

    function Yk(ss, Cs) {
      return ss == Cs ? ss : (ss.constructor != Cs.constructor && (yk = !0), Cs)
    }
    Ik.prototype.size = 1;
    const dk = bs.replace({});
    class ek extends Ik {
      constructor(ss, Cs, ts) {
        super(ss, Cs), this.deco = ts, this.spaceAbove = 0
      }
      mainBlock(ss, Cs) {
        return new Zk(Cs, this.length, ss + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0)
      }
      blockAt(ss, Cs, ts, ks) {
        return this.spaceAbove && ss < ts + this.spaceAbove ? new Zk(ks, 0, ts, this.spaceAbove, dk) : this.mainBlock(ts, ks)
      }
      lineAt(ss, Cs, ts, ks, os) {
        let Es = this.mainBlock(ks, os);
        return this.spaceAbove ? this.blockAt(0, ts, ks, os).join(Es) : Es
      }
      forEachLine(ss, Cs, ts, ks, os, Es) {
        ss <= os + this.length && Cs >= os && Es(this.lineAt(0, Qk.ByPos, ts, ks, os))
      }
      setMeasuredHeight(ss) {
        let Cs = ss.heights[ss.index++];
        Cs < 0 ? (this.spaceAbove = -Cs, Cs = ss.heights[ss.index++]) : this.spaceAbove = 0, this.setHeight(Cs)
      }
      updateHeight(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ts = arguments.length > 3 ? arguments[3] : void 0;
        return ts && ts.from <= Cs && ts.more && this.setMeasuredHeight(ts), this.outdated = !1, this
      }
      toString() {
        return `block(${this.length})`
      }
    }
    class Nk extends ek {
      constructor(ss, Cs, ts) {
        super(ss, Cs, null), this.collapsed = 0, this.widgetHeight = 0, this.breaks = 0, this.spaceAbove = ts
      }
      mainBlock(ss, Cs) {
        return new Zk(Cs, this.length, ss + this.spaceAbove, this.height - this.spaceAbove, this.breaks)
      }
      replace(ss, Cs, ts) {
        let ks = ts[0];
        return 1 == ts.length && (ks instanceof Nk || ks instanceof mk && 4 & ks.flags) && Math.abs(this.length - ks.length) < 10 ? (ks instanceof mk ? ks = new Nk(ks.length, this.height, this.spaceAbove) : ks.height = this.height, this.outdated || (ks.outdated = !1), ks) : Ik.of(ts)
      }
      updateHeight(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          ks = arguments.length > 3 ? arguments[3] : void 0;
        return ks && ks.from <= Cs && ks.more ? this.setMeasuredHeight(ks) : (ts || this.outdated) && (this.spaceAbove = 0, this.setHeight(Math.max(this.widgetHeight, ss.heightForLine(this.length - this.collapsed)) + this.breaks * ss.lineHeight)), this.outdated = !1, this
      }
      toString() {
        return `line(${this.length}${this.collapsed?-this.collapsed:""}${this.widgetHeight?":"+this.widgetHeight:""})`
      }
    }
    class mk extends Ik {
      constructor(ss) {
        super(ss, 0)
      }
      heightMetrics(ss, Cs) {
        let ts, ks = ss.doc.lineAt(Cs).number,
          os = ss.doc.lineAt(Cs + this.length).number,
          Es = os - ks + 1,
          Ps = 0;
        if (ss.lineWrapping) {
          let Cs = Math.min(this.height, ss.lineHeight * Es);
          ts = Cs / Es, this.length > Es + 1 && (Ps = (this.height - Cs) / (this.length - Es - 1))
        } else ts = this.height / Es;
        return {
          firstLine: ks,
          lastLine: os,
          perLine: ts,
          perChar: Ps
        }
      }
      blockAt(ss, Cs, ts, ks) {
        let {
          firstLine: os,
          lastLine: Es,
          perLine: Ps,
          perChar: Os
        } = this.heightMetrics(Cs, ks);
        if (Cs.lineWrapping) {
          let os = ks + (ss < Cs.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (ss - ts) / this.height)) * this.length)),
            Es = Cs.doc.lineAt(os),
            zs = Ps + Es.length * Os,
            hs = Math.max(ts, ss - zs / 2);
          return new Zk(Es.from, Es.length, hs, zs, 0)
        } {
          let ks = Math.max(0, Math.min(Es - os, Math.floor((ss - ts) / Ps))),
            {
              from: Os,
              length: zs
            } = Cs.doc.line(os + ks);
          return new Zk(Os, zs, ts + Ps * ks, Ps, 0)
        }
      }
      lineAt(ss, Cs, ts, ks, os) {
        if (Cs == Qk.ByHeight) return this.blockAt(ss, ts, ks, os);
        if (Cs == Qk.ByPosNoHeight) {
          let {
            from: Cs,
            to: ks
          } = ts.doc.lineAt(ss);
          return new Zk(Cs, ks - Cs, 0, 0, 0)
        }
        let {
          firstLine: Es,
          perLine: Ps,
          perChar: Os
        } = this.heightMetrics(ts, os), zs = ts.doc.lineAt(ss), hs = Ps + zs.length * Os, ps = zs.number - Es, xs = ks + Ps * ps + Os * (zs.from - os - ps);
        return new Zk(zs.from, zs.length, Math.max(ks, Math.min(xs, ks + this.height - hs)), hs, 0)
      }
      forEachLine(ss, Cs, ts, ks, os, Es) {
        ss = Math.max(ss, os), Cs = Math.min(Cs, os + this.length);
        let {
          firstLine: Ps,
          perLine: Os,
          perChar: zs
        } = this.heightMetrics(ts, os);
        for (let hs = ss, ps = ks; hs <= Cs;) {
          let Cs = ts.doc.lineAt(hs);
          if (hs == ss) {
            let ts = Cs.number - Ps;
            ps += Os * ts + zs * (ss - os - ts)
          }
          let ks = Os + zs * Cs.length;
          Es(new Zk(Cs.from, Cs.length, ps, ks, 0)), ps += ks, hs = Cs.to + 1
        }
      }
      replace(ss, Cs, ts) {
        let ks = this.length - Cs;
        if (ks > 0) {
          let ss = ts[ts.length - 1];
          ss instanceof mk ? ts[ts.length - 1] = new mk(ss.length + ks) : ts.push(null, new mk(ks - 1))
        }
        if (ss > 0) {
          let Cs = ts[0];
          Cs instanceof mk ? ts[0] = new mk(ss + Cs.length) : ts.unshift(new mk(ss - 1), null)
        }
        return Ik.of(ts)
      }
      decomposeLeft(ss, Cs) {
        Cs.push(new mk(ss - 1), null)
      }
      decomposeRight(ss, Cs) {
        Cs.push(null, new mk(this.length - ss - 1))
      }
      updateHeight(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          ks = arguments.length > 3 ? arguments[3] : void 0,
          os = Cs + this.length;
        if (ks && ks.from <= Cs + this.length && ks.more) {
          let ts = [],
            Es = Math.max(Cs, ks.from),
            Ps = -1;
          for (ks.from > Cs && ts.push(new mk(ks.from - Cs - 1).updateHeight(ss, Cs)); Es <= os && ks.more;) {
            let Cs = ss.doc.lineAt(Es).length;
            ts.length && ts.push(null);
            let os = ks.heights[ks.index++],
              Os = 0;
            os < 0 && (Os = -os, os = ks.heights[ks.index++]), -1 == Ps ? Ps = os : Math.abs(os - Ps) >= Jk && (Ps = -2);
            let zs = new Nk(Cs, os, Os);
            zs.outdated = !1, ts.push(zs), Es += Cs + 1
          }
          Es <= os && ts.push(null, new mk(os - Es).updateHeight(ss, Es));
          let Os = Ik.of(ts);
          return (Ps < 0 || Math.abs(Os.height - this.height) >= Jk || Math.abs(Ps - this.heightMetrics(ss, Cs).perLine) >= Jk) && (yk = !0), Yk(this, Os)
        }
        return (ts || this.outdated) && (this.setHeight(ss.heightForGap(Cs, Cs + this.length)), this.outdated = !1), this
      }
      toString() {
        return `gap(${this.length})`
      }
    }
    class jk extends Ik {
      constructor(ss, Cs, ts) {
        super(ss.length + Cs + ts.length, ss.height + ts.height, Cs | (ss.outdated || ts.outdated ? 2 : 0)), this.left = ss, this.right = ts, this.size = ss.size + ts.size
      }
      get break() {
        return 1 & this.flags
      }
      blockAt(ss, Cs, ts, ks) {
        let os = ts + this.left.height;
        return ss < os ? this.left.blockAt(ss, Cs, ts, ks) : this.right.blockAt(ss, Cs, os, ks + this.left.length + this.break)
      }
      lineAt(ss, Cs, ts, ks, os) {
        let Es = ks + this.left.height,
          Ps = os + this.left.length + this.break,
          Os = Cs == Qk.ByHeight ? ss < Es : ss < Ps,
          zs = Os ? this.left.lineAt(ss, Cs, ts, ks, os) : this.right.lineAt(ss, Cs, ts, Es, Ps);
        if (this.break || (Os ? zs.to < Ps : zs.from > Ps)) return zs;
        let hs = Cs == Qk.ByPosNoHeight ? Qk.ByPosNoHeight : Qk.ByPos;
        return Os ? zs.join(this.right.lineAt(Ps, hs, ts, Es, Ps)) : this.left.lineAt(Ps, hs, ts, ks, os).join(zs)
      }
      forEachLine(ss, Cs, ts, ks, os, Es) {
        let Ps = ks + this.left.height,
          Os = os + this.left.length + this.break;
        if (this.break) ss < Os && this.left.forEachLine(ss, Cs, ts, ks, os, Es), Cs >= Os && this.right.forEachLine(ss, Cs, ts, Ps, Os, Es);
        else {
          let zs = this.lineAt(Os, Qk.ByPos, ts, ks, os);
          ss < zs.from && this.left.forEachLine(ss, zs.from - 1, ts, ks, os, Es), zs.to >= ss && zs.from <= Cs && Es(zs), Cs > zs.to && this.right.forEachLine(zs.to + 1, Cs, ts, Ps, Os, Es)
        }
      }
      replace(ss, Cs, ts) {
        let ks = this.left.length + this.break;
        if (Cs < ks) return this.balanced(this.left.replace(ss, Cs, ts), this.right);
        if (ss > this.left.length) return this.balanced(this.left, this.right.replace(ss - ks, Cs - ks, ts));
        let os = [];
        ss > 0 && this.decomposeLeft(ss, os);
        let Es = os.length;
        for (let Ps of ts) os.push(Ps);
        if (ss > 0 && so(os, Es - 1), Cs < this.length) {
          let ss = os.length;
          this.decomposeRight(Cs, os), so(os, ss)
        }
        return Ik.of(os)
      }
      decomposeLeft(ss, Cs) {
        let ts = this.left.length;
        if (ss <= ts) return this.left.decomposeLeft(ss, Cs);
        Cs.push(this.left), this.break && (ts++, ss >= ts && Cs.push(null)), ss > ts && this.right.decomposeLeft(ss - ts, Cs)
      }
      decomposeRight(ss, Cs) {
        let ts = this.left.length,
          ks = ts + this.break;
        if (ss >= ks) return this.right.decomposeRight(ss - ks, Cs);
        ss < ts && this.left.decomposeRight(ss, Cs), this.break && ss < ks && Cs.push(null), Cs.push(this.right)
      }
      balanced(ss, Cs) {
        return ss.size > 2 * Cs.size || Cs.size > 2 * ss.size ? Ik.of(this.break ? [ss, null, Cs] : [ss, Cs]) : (this.left = Yk(this.left, ss), this.right = Yk(this.right, Cs), this.setHeight(ss.height + Cs.height), this.outdated = ss.outdated || Cs.outdated, this.size = ss.size + Cs.size, this.length = ss.length + this.break+Cs.length, this)
      }
      updateHeight(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          ks = arguments.length > 3 ? arguments[3] : void 0,
          {
            left: os,
            right: Es
          } = this,
          Ps = Cs + os.length + this.break,
          Os = null;
        return ks && ks.from <= Cs + os.length && ks.more ? Os = os = os.updateHeight(ss, Cs, ts, ks) : os.updateHeight(ss, Cs, ts), ks && ks.from <= Ps + Es.length && ks.more ? Os = Es = Es.updateHeight(ss, Ps, ts, ks) : Es.updateHeight(ss, Ps, ts), Os ? this.balanced(os, Es) : (this.height = this.left.height + this.right.height, this.outdated = !1, this)
      }
      toString() {
        return this.left + (this.break ? " " : "-") + this.right
      }
    }

    function so(ss, Cs) {
      let ts, ks;
      null == ss[Cs] && (ts = ss[Cs - 1]) instanceof mk && (ks = ss[Cs + 1]) instanceof mk && ss.splice(Cs - 1, 3, new mk(ts.length + 1 + ks.length))
    }
    class Co {
      constructor(ss, Cs) {
        this.pos = ss, this.oracle = Cs, this.nodes = [], this.lineStart = -1, this.lineEnd = -1, this.covering = null, this.writtenTo = ss
      }
      get isCovered() {
        return this.covering && this.nodes[this.nodes.length - 1] == this.covering
      }
      span(ss, Cs) {
        if (this.lineStart > -1) {
          let ss = Math.min(Cs, this.lineEnd),
            ts = this.nodes[this.nodes.length - 1];
          ts instanceof Nk ? ts.length += ss - this.pos : (ss > this.pos || !this.isCovered) && this.nodes.push(new Nk(ss - this.pos, -1, 0)), this.writtenTo = ss, Cs > ss && (this.nodes.push(null), this.writtenTo++, this.lineStart = -1)
        }
        this.pos = Cs
      }
      point(ss, Cs, ts) {
        if (ss < Cs || ts.heightRelevant) {
          let ks = ts.widget ? ts.widget.estimatedHeight : 0,
            os = ts.widget ? ts.widget.lineBreaks : 0;
          ks < 0 && (ks = this.oracle.lineHeight);
          let Es = Cs - ss;
          ts.block ? this.kEs(new ek(Es, ks, ts)) : (Es || os || ks >= 5) && this.addLineDeco(ks, os, Es)
        } else Cs > ss && this.span(ss, Cs);
        this.lineEnd > -1 && this.lineEnd < this.pos && (this.lineEnd = this.oracle.doc.lineAt(this.pos).to)
      }
      enterLine() {
        if (this.lineStart > -1) return;
        let {
          from: ss,
          to: Cs
        } = this.oracle.doc.lineAt(this.pos);
        this.lineStart = ss, this.lineEnd = Cs, this.writtenTo < ss && ((this.writtenTo < ss - 1 || null == this.nodes[this.nodes.length - 1]) && this.nodes.push(this.blankContent(this.writtenTo, ss - 1)), this.nodes.push(null)), this.pos > ss && this.nodes.push(new Nk(this.pos - ss, -1, 0)), this.writtenTo = this.pos
      }
      blankContent(ss, Cs) {
        let ts = new mk(Cs - ss);
        return this.oracle.doc.lineAt(ss).to == Cs && (ts.flags |= 4), ts
      }
      ensureLine() {
        this.enterLine();
        let ss = this.nodes.length ? this.nodes[this.nodes.length - 1] : null;
        if (ss instanceof Nk) return ss;
        let Cs = new Nk(0, -1, 0);
        return this.nodes.push(Cs), Cs
      }
      kEs(ss) {
        this.enterLine();
        let Cs = ss.deco;
        Cs && Cs.startSide > 0 && !this.isCovered && this.ensureLine(), this.nodes.push(ss), this.writtenTo = this.pos = this.pos + ss.length, Cs && Cs.endSide > 0 && (this.covering = ss)
      }
      addLineDeco(ss, Cs, ts) {
        let ks = this.ensureLine();
        ks.length += ts, ks.collapsed += ts, ks.widgetHeight = Math.max(ks.widgetHeight, ss), ks.breaks += Cs, this.writtenTo = this.pos = this.pos + ts
      }
      finish(ss) {
        let Cs = 0 == this.nodes.length ? null : this.nodes[this.nodes.length - 1];
        !(this.lineStart > -1) || Cs instanceof Nk || this.isCovered ? (this.writtenTo < this.pos || null == Cs) && this.nodes.push(this.blankContent(this.writtenTo, this.pos)) : this.nodes.push(new Nk(0, -1, 0));
        let ts = ss;
        for (let ks of this.nodes) ks instanceof Nk && ks.updateHeight(this.oracle, ts), ts += ks ? ks.length : 1;
        return this.nodes
      }
      static build(ss, Cs, ts, os) {
        let Es = new Co(ts, ss);
        return ks.y.spans(Cs, ts, os, Es, 0), Es.finish(ts)
      }
    }
    class to {
      constructor() {
        this.changes = []
      }
      compareRange() {}
      comparePoint(ss, Cs, ts, ks) {
        (ss < Cs || ts && ts.heightRelevant || ks && ks.heightRelevant) && gs(ss, Cs, this.changes, 5)
      }
    }

    function ko(ss, Cs) {
      let ts = ss.getBoundingClientRect(),
        ks = ss.ownerDocument,
        os = ks.defaultView || window,
        Es = Math.max(0, ts.left),
        Ps = Math.min(os.innerWidth, ts.right),
        Os = Math.max(0, ts.top),
        zs = Math.min(os.innerHeight, ts.bottom);
      for (let hs = ss.parentNode; hs && hs != ks.body;)
        if (1 == hs.nodeType) {
          let Cs = hs,
            ts = window.getComputedStyle(Cs);
          if ((Cs.scrollHeight > Cs.clientHeight || Cs.scrollWidth > Cs.clientWidth) && "visible" != ts.overflow) {
            let ts = Cs.getBoundingClientRect();
            Es = Math.max(Es, ts.left), Ps = Math.min(Ps, ts.right), Os = Math.max(Os, ts.top), zs = Math.min(hs == ss.parentNode ? os.innerHeight : zs, ts.bottom)
          }
          hs = "absolute" == ts.position || "fixed" == ts.position ? Cs.offsetParent : Cs.parentNode
        } else {
          if (11 != hs.nodeType) break;
          hs = hs.host
        } return {
        left: Es - ts.left,
        right: Math.max(Es, Ps) - ts.left,
        top: Os - (ts.top + Cs),
        bottom: Math.max(Os, zs) - (ts.top + Cs)
      }
    }

    function oo(ss, Cs) {
      let ts = ss.getBoundingClientRect();
      return {
        left: 0,
        right: ts.right - ts.left,
        top: Cs,
        bottom: ts.bottom - (ts.top + Cs)
      }
    }
    class Eo {
      constructor(ss, Cs, ts, ks) {
        this.from = ss, this.to = Cs, this.size = ts, this.displaySize = ks
      }
      static same(ss, Cs) {
        if (ss.length != Cs.length) return !1;
        for (let ts = 0; ts < ss.length; ts++) {
          let ks = ss[ts],
            os = Cs[ts];
          if (ks.from != os.from || ks.to != os.to || ks.size != os.size) return !1
        }
        return !0
      }
      draw(ss, Cs) {
        return bs.replace({
          widget: new Po(this.displaySize * (Cs ? ss.scaleY : ss.scaleX), Cs)
        }).range(this.from, this.to)
      }
    }
    class Po extends Fs {
      constructor(ss, Cs) {
        super(), this.size = ss, this.vertical = Cs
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
    class Oo {
      constructor(ss, Cs) {
        this.view = ss, this.state = Cs, this.pixelViewport = {
          left: 0,
          right: window.innerWidth,
          top: 0,
          bottom: 0
        }, this.inView = !0, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scaleX = 1, this.scaleY = 1, this.scrollOffset = 0, this.scrolledToBottom = !1, this.scrollAnchorPos = 0, this.scrollAnchorHeight = -1, this.scaler = xo, this.scrollTarget = null, this.printing = !1, this.mustMeasureContent = !0, this.defaultTextDirection = xC.LTR, this.uks = [], this.mustEnforceCursorAssoc = !1;
        let ts = Cs.facet(Ct).some((ss => "function" != typeof ss && "cm-lineWrapping" == ss.class));
        this.heightOracle = new ik(ts), this.stateDeco = Do(Cs), this.heightMap = Ik.empty().applyChanges(this.stateDeco, ks.H.empty, this.heightOracle.setDoc(Cs.doc), [new xt(0, 0, 0, Cs.doc.length)]);
        for (let ks = 0; ks < 2 && (this.viewport = this.getViewport(0, null), this.updateForViewport()); ks++);
        this.updateViewportLines(), this.lineGaps = this.ensureLineGaps([]), this.lineGapDeco = bs.set(this.lineGaps.map((ss => ss.draw(this, !1)))), this.scrollParent = ss.scrollDOM, this.computeVisibleRanges()
      }
      updateForViewport() {
        let ss = [this.viewport],
          {
            main: Cs
          } = this.state.selection;
        for (let ts = 0; ts <= 1; ts++) {
          let ks = ts ? Cs.head : Cs.anchor;
          if (!ss.some((ss => {
              let {
                from: Cs,
                to: ts
              } = ss;
              return ks >= Cs && ks <= ts
            }))) {
            let {
              from: Cs,
              to: ts
            } = this.lineBlockAt(ks);
            ss.push(new zo(Cs, ts))
          }
        }
        return this.viewports = ss.sort(((ss, Cs) => ss.from - Cs.from)), this.updateScaler()
      }
      updateScaler() {
        let ss = this.scaler;
        return this.scaler = this.heightMap.height <= 7e6 ? xo : new qo(this.heightOracle, this.heightMap, this.viewports), ss.eq(this.scaler) ? 0 : 2
      }
      updateViewportLines() {
        this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (ss => {
          this.viewportLines.push(fo(ss, this.scaler))
        }))
      }
      update(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.state = ss.state;
        let ts = this.stateDeco;
        this.stateDeco = Do(this.state);
        let os = ss.changedRanges,
          Es = xt.extendWithRanges(os, function(ss, Cs, ts) {
            let os = new to;
            return ks.y.compare(ss, Cs, ts, os, 0), os.changes
          }(ts, this.stateDeco, ss ? ss.changes : ks.ChangeSet.empty(this.state.doc.length))),
          Ps = this.heightMap.height,
          Os = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollOffset);
        Wk(), this.heightMap = this.heightMap.applyChanges(this.stateDeco, ss.startState.doc, this.heightOracle.setDoc(this.state.doc), Es), (this.heightMap.height != Ps || yk) && (ss.flags |= 2), Os ? (this.scrollAnchorPos = ss.changes.mapPos(Os.from, -1), this.scrollAnchorHeight = Os.top) : (this.scrollAnchorPos = -1, this.scrollAnchorHeight = Ps);
        let zs = Es.length ? this.mapViewport(this.viewport, ss.changes) : this.viewport;
        (Cs && (Cs.range.head < zs.from || Cs.range.head > zs.to) || !this.viewportIsAppropriate(zs)) && (zs = this.getViewport(0, Cs));
        let hs = zs.from != this.viewport.from || zs.to != this.viewport.to;
        this.viewport = zs, ss.flags |= this.updateForViewport(), (hs || !ss.changes.empty || 2 & ss.flags) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps, ss.changes))), ss.flags |= this.computeVisibleRanges(ss.changes), Cs && (this.scrollTarget = Cs), !this.mustEnforceCursorAssoc && (ss.selectionSet || ss.focusChanged) && ss.view.lineWrapping && ss.state.selection.main.empty && ss.state.selection.main.assoc && !ss.state.facet(rC) && (this.mustEnforceCursorAssoc = !0)
      }
      measure() {
        let {
          view: ss
        } = this, Cs = ss.contentDOM, ts = window.getComputedStyle(Cs), os = this.heightOracle, Es = ts.whiteSpace;
        this.defaultTextDirection = "rtl" == ts.direction ? xC.RTL : xC.LTR;
        let Ps = this.heightOracle.mustRefreshForWrapping(Es) || "refresh" === this.mustMeasureContent,
          Os = Cs.getBoundingClientRect(),
          zs = Ps || this.mustMeasureContent || this.contentDOMHeight != Os.height;
        this.contentDOMHeight = Os.height, this.mustMeasureContent = !1;
        let hs = 0,
          ps = 0;
        if (Os.width && Os.height) {
          let {
            scaleX: ss,
            scaleY: ts
          } = ms(Cs, Os);
          (ss > .005 && Math.abs(this.scaleX - ss) > .005 || ts > .005 && Math.abs(this.scaleY - ts) > .005) && (this.scaleX = ss, this.scaleY = ts, hs |= 16, Ps = zs = !0)
        }
        let xs = (parseInt(ts.paddingTop) || 0) * this.scaleY,
          Ds = (parseInt(ts.paddingBottom) || 0) * this.scaleY;
        this.paddingTop == xs && this.paddingBottom == Ds || (this.paddingTop = xs, this.paddingBottom = Ds, hs |= 18), this.editorWidth != ss.scrollDOM.clientWidth && (os.lineWrapping && (zs = !0), this.editorWidth = ss.scrollDOM.clientWidth, hs |= 16);
        let qs = sC(this.view.contentDOM, !1).y;
        qs != this.scrollParent && (this.scrollParent = qs, this.scrollAnchorHeight = -1, this.scrollOffset = 0);
        let fs = this.getScrollOffset();
        this.scrollOffset != fs && (this.scrollAnchorHeight = -1, this.scrollOffset = fs), this.scrolledToBottom = OC(this.scrollParent || ss.win);
        let Hs = (this.printing ? oo : ko)(Cs, this.paddingTop),
          Ts = Hs.top - this.pixelViewport.top,
          Ms = Hs.bottom - this.pixelViewport.bottom;
        this.pixelViewport = Hs;
        let ws = this.pixelViewport.bottom > this.pixelViewport.top && this.pixelViewport.right > this.pixelViewport.left;
        if (ws != this.inView && (this.inView = ws, ws && (zs = !0)), !this.inView && !this.scrollTarget && ! function(ss) {
            let Cs = ss.getBoundingClientRect(),
              ts = ss.ownerDocument.defaultView || window;
            return Cs.left < ts.innerWidth && Cs.right > 0 && Cs.top < ts.innerHeight && Cs.bottom > 0
          }(ss.dom)) return 0;
        let Xs = Os.width;
        if (this.contentDOMWidth == Xs && this.editorHeight == ss.scrollDOM.clientHeight || (this.contentDOMWidth = Os.width, this.editorHeight = ss.scrollDOM.clientHeight, hs |= 16), zs) {
          let Cs = ss.docView.measureVisibleLineHeights(this.viewport);
          if (os.mustRefreshForHeights(Cs) && (Ps = !0), Ps || os.lineWrapping && Math.abs(Xs - this.contentDOMWidth) > os.charWidth) {
            let {
              lineHeight: ts,
              charWidth: ks,
              textHeight: Os
            } = ss.docView.measureTextSize();
            Ps = ts > 0 && os.refresh(Es, ts, ks, Os, Math.max(5, Xs / ks), Cs), Ps && (ss.docView.minWidth = 0, hs |= 16)
          }
          Ts > 0 && Ms > 0 ? ps = Math.max(Ts, Ms) : Ts < 0 && Ms < 0 && (ps = Math.min(Ts, Ms)), Wk();
          for (let ts of this.viewports) {
            let Es = ts.from == this.viewport.from ? Cs : ss.docView.measureVisibleLineHeights(ts);
            this.heightMap = (Ps ? Ik.empty().applyChanges(this.stateDeco, ks.H.empty, this.heightOracle, [new xt(0, 0, 0, ss.state.doc.length)]) : this.heightMap).updateHeight(os, 0, Ps, new rk(ts.from, Es))
          }
          yk && (hs |= 2)
        }
        let As = !this.viewportIsAppropriate(this.viewport, ps) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
        return As && (2 & hs && (hs |= this.updateScaler()), this.viewport = this.getViewport(ps, this.scrollTarget), hs |= this.updateForViewport()), (2 & hs || As) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(Ps ? [] : this.lineGaps, ss)), hs |= this.computeVisibleRanges(), this.mustEnforceCursorAssoc && (this.mustEnforceCursorAssoc = !1, ss.docView.enforceCursorAssoc()), hs
      }
      get visibleTop() {
        return this.scaler.fromDOM(this.pixelViewport.top)
      }
      get visibleBottom() {
        return this.scaler.fromDOM(this.pixelViewport.bottom)
      }
      getViewport(ss, Cs) {
        let ts = .5 - Math.max(-.5, Math.min(.5, ss / 1e3 / 2)),
          ks = this.heightMap,
          os = this.heightOracle,
          {
            visibleTop: Es,
            visibleBottom: Ps
          } = this,
          Os = new zo(ks.lineAt(Es - 1e3 * ts, Qk.ByHeight, os, 0, 0).from, ks.lineAt(Ps + 1e3 * (1 - ts), Qk.ByHeight, os, 0, 0).to);
        if (Cs) {
          let {
            head: ss
          } = Cs.range;
          if (ss < Os.from || ss > Os.to) {
            let ts, Es = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top),
              Ps = ks.lineAt(ss, Qk.ByPos, os, 0, 0);
            ts = "center" == Cs.y ? (Ps.top + Ps.bottom) / 2 - Es / 2 : "start" == Cs.y || "nearest" == Cs.y && ss < Os.from ? Ps.top : Ps.bottom - Es, Os = new zo(ks.lineAt(ts - 500, Qk.ByHeight, os, 0, 0).from, ks.lineAt(ts + Es + 500, Qk.ByHeight, os, 0, 0).to)
          }
        }
        return Os
      }
      mapViewport(ss, Cs) {
        let ts = Cs.mapPos(ss.from, -1),
          ks = Cs.mapPos(ss.to, 1);
        return new zo(this.heightMap.lineAt(ts, Qk.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(ks, Qk.ByPos, this.heightOracle, 0, 0).to)
      }
      viewportIsAppropriate(ss) {
        let {
          from: Cs,
          to: ts
        } = ss, ks = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!this.inView) return !0;
        let {
          top: os
        } = this.heightMap.lineAt(Cs, Qk.ByPos, this.heightOracle, 0, 0), {
          bottom: Es
        } = this.heightMap.lineAt(ts, Qk.ByPos, this.heightOracle, 0, 0), {
          visibleTop: Ps,
          visibleBottom: Os
        } = this;
        return (0 == Cs || os <= Ps - Math.max(10, Math.min(-ks, 250))) && (ts == this.state.doc.length || Es >= Os + Math.max(10, Math.min(ks, 250))) && os > Ps - 2e3 && Es < Os + 2e3
      }
      mapLineGaps(ss, Cs) {
        if (!ss.length || Cs.empty) return ss;
        let ts = [];
        for (let ks of ss) Cs.touchesRange(ks.from, ks.to) || ts.push(new Eo(Cs.mapPos(ks.from), Cs.mapPos(ks.to), ks.size, ks.displaySize));
        return ts
      }
      ensureLineGaps(ss, Cs) {
        let ts = this.heightOracle.lineWrapping,
          os = ts ? 1e4 : 2e3,
          Es = os >> 1,
          Ps = os << 1;
        if (this.defaultTextDirection != xC.LTR && !ts) return [];
        let Os = [],
          zs = (os, Ps, hs, ps) => {
            if (Ps - os < Es) return;
            let xs = this.state.selection.main,
              Ds = [xs.from];
            xs.empty || Ds.push(xs.to);
            for (let ss of Ds)
              if (ss > os && ss < Ps) return zs(os, ss - 10, hs, ps), void zs(ss + 10, Ps, hs, ps);
            let qs = function(ss, Cs) {
              for (let ts of ss)
                if (Cs(ts)) return ts;
              return
            }(ss, (ss => ss.from >= hs.from && ss.to <= hs.to && Math.abs(ss.from - os) < Es && Math.abs(ss.to - Ps) < Es && !Ds.some((Cs => ss.from < Cs && ss.to > Cs))));
            if (!qs) {
              if (Ps < hs.to && Cs && ts && Cs.uks.some((ss => ss.from <= Ps && ss.to >= Ps))) {
                let ss = Cs.moveToLineBoundary(ks.j.cursor(Ps), !1, !0).head;
                ss > os && (Ps = ss)
              }
              let ss = this.gapSize(hs, os, Ps, ps);
              qs = new Eo(os, Ps, ss, ts || ss < 2e6 ? ss : 2e6)
            }
            Os.push(qs)
          },
          hs = Cs => {
            if (Cs.length < Ps || Cs.type != Bs.Text) return;
            let Es = function(ss, Cs, ts) {
              let os = [],
                Es = ss,
                Ps = 0;
              ks.y.spans(ts, ss, Cs, {
                span() {},
                point(ss, Cs) {
                  ss > Es && (os.push({
                    from: Es,
                    to: ss
                  }), Ps += ss - Es), Es = Cs
                }
              }, 20), Es < Cs && (os.push({
                from: Es,
                to: Cs
              }), Ps += Cs - Es);
              return {
                total: Ps,
                LT: os
              }
            }(Cs.from, Cs.to, this.stateDeco);
            if (Es.total < Ps) return;
            let Os, hs, ps = this.scrollTarget ? this.scrollTarget.range.head : null;
            if (ts) {
              let ss, ts, ks = os / this.heightOracle.lineLength * this.heightOracle.lineHeight;
              if (null != ps) {
                let os = po(Es, ps),
                  Ps = ((this.visibleBottom - this.visibleTop) / 2 + ks) / Cs.height;
                ss = os - Ps, ts = os + Ps
              } else ss = (this.visibleTop - Cs.top - ks) / Cs.height, ts = (this.visibleBottom - Cs.top + ks) / Cs.height;
              Os = ho(Es, ss), hs = ho(Es, ts)
            } else {
              let ts = Es.total * this.heightOracle.charWidth,
                ks = os * this.heightOracle.charWidth,
                Ps = 0;
              if (ts > 2e6)
                for (let os of ss) os.from >= Cs.from && os.from < Cs.to && os.size != os.displaySize && os.from * this.heightOracle.charWidth + Ps < this.pixelViewport.left && (Ps = os.size - os.displaySize);
              let zs, xs, Ds = this.pixelViewport.left + Ps,
                qs = this.pixelViewport.right + Ps;
              if (null != ps) {
                let ss = po(Es, ps),
                  Cs = ((qs - Ds) / 2 + ks) / ts;
                zs = ss - Cs, xs = ss + Cs
              } else zs = (Ds - ks) / ts, xs = (qs + ks) / ts;
              Os = ho(Es, zs), hs = ho(Es, xs)
            }
            Os > Cs.from && zs(Cs.from, Os, Cs, Es), hs < Cs.to && zs(hs, Cs.to, Cs, Es)
          };
        for (let ks of this.viewportLines) Array.isArray(ks.type) ? ks.type.forEach(hs) : hs(ks);
        return Os
      }
      gapSize(ss, Cs, ts, ks) {
        let os = po(ks, ts) - po(ks, Cs);
        return this.heightOracle.lineWrapping ? ss.height * os : ks.total * this.heightOracle.charWidth * os
      }
      updateLineGaps(ss) {
        Eo.same(ss, this.lineGaps) || (this.lineGaps = ss, this.lineGapDeco = bs.set(ss.map((ss => ss.draw(this, this.heightOracle.lineWrapping)))))
      }
      computeVisibleRanges(ss) {
        let Cs = this.stateDeco;
        this.lineGaps.length && (Cs = Cs.concat(this.lineGapDeco));
        let ts = [];
        ks.y.spans(Cs, this.viewport.from, this.viewport.to, {
          span(ss, Cs) {
            ts.push({
              from: ss,
              to: Cs
            })
          },
          point() {}
        }, 20);
        let os = 0;
        if (ts.length != this.uks.length) os = 12;
        else
          for (let ks = 0; ks < ts.length && !(8 & os); ks++) {
            let Cs = this.uks[ks],
              Es = ts[ks];
            Cs.from == Es.from && Cs.to == Es.to || (os |= 4, ss && ss.mapPos(Cs.from, -1) == Es.from && ss.mapPos(Cs.to, 1) == Es.to || (os |= 8))
          }
        return this.uks = ts, os
      }
      lineBlockAt(ss) {
        return ss >= this.viewport.from && ss <= this.viewport.to && this.viewportLines.find((Cs => Cs.from <= ss && Cs.to >= ss)) || fo(this.heightMap.lineAt(ss, Qk.ByPos, this.heightOracle, 0, 0), this.scaler)
      }
      lineBlockAtHeight(ss) {
        return ss >= this.viewportLines[0].top && ss <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((Cs => Cs.top <= ss && Cs.bottom >= ss)) || fo(this.heightMap.lineAt(this.scaler.fromDOM(ss), Qk.ByHeight, this.heightOracle, 0, 0), this.scaler)
      }
      getScrollOffset() {
        return (this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top) * this.scaleY
      }
      scrollAnchorAt(ss) {
        let Cs = this.lineBlockAtHeight(ss + 8);
        return Cs.from >= this.viewport.from || this.viewportLines[0].top - ss > 200 ? Cs : this.viewportLines[0]
      }
      elementAtHeight(ss) {
        return fo(this.heightMap.blockAt(this.scaler.fromDOM(ss), this.heightOracle, 0, 0), this.scaler)
      }
      get docHeight() {
        return this.scaler.toDOM(this.heightMap.height)
      }
      get contentHeight() {
        return this.docHeight + this.paddingTop + this.paddingBottom
      }
    }
    class zo {
      constructor(ss, Cs) {
        this.from = ss, this.to = Cs
      }
    }

    function ho(ss, Cs) {
      let {
        total: ts,
        LT: ks
      } = ss;
      if (Cs <= 0) return ks[0].from;
      if (Cs >= 1) return ks[ks.length - 1].to;
      let os = Math.floor(ts * Cs);
      for (let Es = 0;; Es++) {
        let {
          from: ss,
          to: Cs
        } = ks[Es], ts = Cs - ss;
        if (os <= ts) return ss + os;
        os -= ts
      }
    }

    function po(ss, Cs) {
      let ts = 0;
      for (let {
          from: ks,
          to: os
        }
        of ss.LT) {
        if (Cs <= os) {
          ts += Cs - ks;
          break
        }
        ts += os - ks
      }
      return ts / ss.total
    }
    const xo = {
      toDOM: ss => ss,
      fromDOM: ss => ss,
      scale: 1,
      eq(ss) {
        return ss == this
      }
    };

    function Do(ss) {
      let Cs = ss.facet(tt).filter((ss => "function" != typeof ss)),
        ts = ss.facet(ot).filter((ss => "function" != typeof ss));
      return ts.length && Cs.push(ks.y.join(ts)), Cs
    }
    class qo {
      constructor(ss, Cs, ts) {
        let ks = 0,
          os = 0,
          Es = 0;
        this.viewports = ts.map((ts => {
          let {
            from: os,
            to: Es
          } = ts, Ps = Cs.lineAt(os, Qk.ByPos, ss, 0, 0).top, Os = Cs.lineAt(Es, Qk.ByPos, ss, 0, 0).bottom;
          return ks += Os - Ps, {
            from: os,
            to: Es,
            top: Ps,
            bottom: Os,
            domTop: 0,
            domBottom: 0
          }
        })), this.scale = (7e6 - ks) / (Cs.height - ks);
        for (let Ps of this.viewports) Ps.domTop = Es + (Ps.top - os) * this.scale, Es = Ps.domBottom = Ps.domTop + (Ps.bottom - Ps.top), os = Ps.bottom
      }
      toDOM(ss) {
        for (let Cs = 0, ts = 0, ks = 0;; Cs++) {
          let os = Cs < this.viewports.length ? this.viewports[Cs] : null;
          if (!os || ss < os.top) return ks + (ss - ts) * this.scale;
          if (ss <= os.bottom) return os.domTop + (ss - os.top);
          ts = os.bottom, ks = os.domBottom
        }
      }
      fromDOM(ss) {
        for (let Cs = 0, ts = 0, ks = 0;; Cs++) {
          let os = Cs < this.viewports.length ? this.viewports[Cs] : null;
          if (!os || ss < os.domTop) return ts + (ss - ks) / this.scale;
          if (ss <= os.domBottom) return os.top + (ss - os.domTop);
          ts = os.bottom, ks = os.domBottom
        }
      }
      eq(ss) {
        return ss instanceof qo && (this.scale == ss.scale && this.viewports.length == ss.viewports.length && this.viewports.every(((Cs, ts) => Cs.from == ss.viewports[ts].from && Cs.to == ss.viewports[ts].to)))
      }
    }

    function fo(ss, Cs) {
      if (1 == Cs.scale) return ss;
      let ts = Cs.toDOM(ss.top),
        ks = Cs.toDOM(ss.bottom);
      return new Zk(ss.from, ss.length, ts, ks - ts, Array.isArray(ss._content) ? ss._content.map((ss => fo(ss, Cs))) : ss._content)
    }
    const Ho = ks.q.define({
        combine: ss => ss.join(" ")
      }),
      To = ks.q.define({
        combine: ss => ss.indexOf(!0) > -1
      }),
      Mo = os.b.newName(),
      wo = os.b.newName(),
      Xo = os.b.newName(),
      Ao = {
        "&light": "." + wo,
        "&dark": "." + Xo
      };

    function So(ss, Cs, ts) {
      return new os.b(Cs, {
        finish: Cs => /&/.test(Cs) ? Cs.replace(/&\w*/, (Cs => {
          if ("&" == Cs) return ss;
          if (!ts || !ts[Cs]) throw new RangeError(`Unsupported selector: ${Cs}`);
          return ts[Cs]
        })) : ss + " " + Cs
      })
    }
    const uo = So("." + Mo, {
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
      }, Ao),
      no = {
        childList: !0,
        characterData: !0,
        subtree: !0,
        attributes: !0,
        characterDataOldValue: !0
      },
      vo = ns.ie && ns.ie_version <= 11;
    class Vo {
      constructor(ss) {
        this.view = ss, this.active = !1, this.editContext = null, this.selectionRange = new CC, this.selectionChanged = !1, this.delayedFlush = -1, this.resizeTimeout = -1, this.queue = [], this.delayedAndroidKey = null, this.flushingAndroidKey = -1, this.lastChange = 0, this.scrollTargets = [], this.intersection = null, this.resizeScroll = null, this.intersecting = !1, this.gapIntersection = null, this.gaps = [], this.printQuery = null, this.parentCheck = -1, this.dom = ss.contentDOM, this.observer = new MutationObserver((Cs => {
          for (let ss of Cs) this.queue.push(ss);
          (ns.ie && ns.ie_version <= 11 || ns.ios && ss.composing) && Cs.some((ss => "childList" == ss.type && ss.removedNodes.length || "characterData" == ss.type && ss.oldValue.length > ss.target.nodeValue.length)) ? this.flushSoon() : this.flush()
        })), !window.EditContext || !ns.android || !1 === ss.constructor.EDIT_CONTEXT || ns.chrome && ns.chrome_version < 126 || (this.editContext = new Fo(ss), ss.state.facet(dC) && (ss.contentDOM.editContext = this.editContext.editContext)), vo && (this.onCharData = ss => {
          this.queue.push({
            target: ss.target,
            type: "characterData",
            oldValue: ss.prevValue
          }), this.flushSoon()
        }), this.onSelectionChange = this.onSelectionChange.bind(this), this.lV = this.lV.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), window.matchMedia && (this.printQuery = window.matchMedia("print")), "function" == typeof ResizeObserver && (this.resizeScroll = new ResizeObserver((() => {
          var ss;
          (null === (ss = this.view.docView) || void 0 === ss ? void 0 : ss.lastUpdate) < Date.now() - 75 && this.lV()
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
      lV() {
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
        if (this.gapIntersection && (ss.length != this.gaps.length || this.gaps.some(((Cs, ts) => Cs != ss[ts])))) {
          this.gapIntersection.disconnect();
          for (let Cs of ss) this.gapIntersection.observe(Cs);
          this.gaps = ss
        }
      }
      onSelectionChange(ss) {
        let Cs = this.selectionChanged;
        if (!this.readSelectionRange() || this.delayedAndroidKey) return;
        let {
          view: ts
        } = this, ks = this.selectionRange;
        if (ts.state.facet(dC) ? ts.root.activeElement != this.dom : !is(this.dom, ks)) return;
        let os = ks.anchorNode && ts.docView.tile.nearest(ks.anchorNode);
        os && os.isWidget() && os.widget.ignoreEvent(ss) ? Cs || (this.selectionChanged = !1) : (ns.ie && ns.ie_version <= 11 || ns.android && ns.chrome) && !ts.state.selection.main.empty && ks.focusNode && Zs(ks.focusNode, ks.focusOffset, ks.anchorNode, ks.anchorOffset) ? this.flushSoon() : this.flush(!1)
      }
      readSelectionRange() {
        let {
          view: ss
        } = this, Cs = ys(ss.root);
        if (!Cs) return !1;
        let ts = ns.safari && 11 == ss.root.nodeType && ss.root.activeElement == this.dom && function(ss, Cs) {
          if (Cs.getComposedRanges) {
            let ts = Cs.getComposedRanges(ss.root)[0];
            if (ts) return ao(ss, ts)
          }
          let ts = null;

          function ks(ss) {
            ss.preventDefault(), ss.stopImmediatePropagation(), ts = ss.getTargetRanges()[0]
          }
          return ss.contentDOM.addEventListener("beforeinput", ks, !0), ss.dom.ownerDocument.execCommand("indent"), ss.contentDOM.removeEventListener("beforeinput", ks, !0), ts ? ao(ss, ts) : null
        }(this.view, Cs) || Cs;
        if (!ts || this.selectionRange.eq(ts)) return !1;
        let ks = is(this.dom, ts);
        return ks && !this.selectionChanged && ss.inputState.lastFocusTime > Date.now() - 200 && ss.inputState.lastTouchTime < Date.now() - 300 && function(ss, Cs) {
          let ts = Cs.focusNode,
            ks = Cs.focusOffset;
          if (!ts || Cs.anchorNode != ts || Cs.anchorOffset != ks) return !1;
          for (ks = Math.min(ks, ds(ts));;)
            if (ks) {
              if (1 != ts.nodeType) return !1;
              let ss = ts.childNodes[ks - 1];
              "false" == ss.contentEditable ? ks-- : (ts = ss, ks = ds(ts))
            } else {
              if (ts == ss) return !0;
              ks = Qs(ts), ts = ts.parentNode
            }
        }(this.dom, ts) ? (this.view.inputState.lastFocusTime = 0, ss.docView.updateSelection(), !1) : (this.selectionRange.setRange(ts), ks && (this.selectionChanged = !0), !0)
      }
      setSelectionRange(ss, Cs) {
        this.selectionRange.set(ss.node, ss.offset, Cs.node, Cs.offset), this.selectionChanged = !1
      }
      clearSelectionRange() {
        this.selectionRange.set(null, 0, null, 0)
      }
      listenForScroll() {
        this.parentCheck = -1;
        let ss = 0,
          Cs = null;
        for (let ts = this.dom; ts;)
          if (1 == ts.nodeType) !Cs && ss < this.scrollTargets.length && this.scrollTargets[ss] == ts ? ss++ : Cs || (Cs = this.scrollTargets.slice(0, ss)), Cs && Cs.push(ts), ts = ts.assignedSlot || ts.parentNode;
          else {
            if (11 != ts.nodeType) break;
            ts = ts.host
          } if (ss < this.scrollTargets.length && !Cs && (Cs = this.scrollTargets.slice(0, ss)), Cs) {
          for (let ss of this.scrollTargets) ss.removeEventListener("scroll", this.onScroll);
          for (let ss of this.scrollTargets = Cs) ss.addEventListener("scroll", this.onScroll)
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
        this.active || (this.observer.observe(this.dom, no), vo && this.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.active = !0)
      }
      stop() {
        this.active && (this.active = !1, this.observer.disconnect(), vo && this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData))
      }
      clear() {
        this.processRecords(), this.queue.length = 0, this.selectionChanged = !1
      }
      delayAndroidKey(ss, Cs) {
        var ts;
        if (!this.delayedAndroidKey) {
          let ss = () => {
            let ss = this.delayedAndroidKey;
            if (ss) {
              this.clearDelayedAndroidKey(), this.view.inputState.lastKeyCode = ss.keyCode, this.view.inputState.lastKeyTime = Date.now(), !this.flush() && ss.force && PC(this.dom, ss.key, ss.keyCode)
            }
          };
          this.flushingAndroidKey = this.view.win.requestAnimationFrame(ss)
        }
        this.delayedAndroidKey && "Enter" != ss || (this.delayedAndroidKey = {
          key: ss,
          keyCode: Cs,
          force: this.lastChange < Date.now() - 50 || !!(null === (ts = this.delayedAndroidKey) || void 0 === ts ? void 0 : ts.force)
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
        let Cs = -1,
          ts = -1,
          ks = !1;
        for (let os of ss) {
          let ss = this.readMutation(os);
          ss && (ss.typeOver && (ks = !0), -1 == Cs ? ({
            from: Cs,
            to: ts
          } = ss) : (Cs = Math.min(ss.from, Cs), ts = Math.max(ss.to, ts)))
        }
        return {
          from: Cs,
          to: ts,
          typeOver: ks
        }
      }
      readChange() {
        let {
          from: ss,
          to: Cs,
          typeOver: ts
        } = this.processRecords(), ks = this.selectionChanged && is(this.dom, this.selectionRange);
        if (ss < 0 && !ks) return null;
        ss > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1;
        let os = new Pk(this.view, ss, Cs, ts);
        return this.view.docView.domChanged = {
          newSel: os.newSel ? os.newSel.main : null
        }, os
      }
      flush() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.delayedFlush >= 0 || this.delayedAndroidKey) return !1;
        ss && this.readSelectionRange();
        let Cs = this.readChange();
        if (!Cs) return this.view.requestMeasure(), !1;
        let ts = this.view.state,
          ks = zk(this.view, Cs);
        return this.view.state == ts && (Cs.domChanged || Cs.newSel && !xk(this.view.state.selection, Cs.newSel.main)) && this.view.update([]), ks
      }
      readMutation(ss) {
        let Cs = this.view.docView.tile.nearest(ss.target);
        if (!Cs || Cs.isWidget()) return null;
        if (Cs.markDirty("attributes" == ss.type), "childList" == ss.type) {
          let ts = Go(Cs, ss.previousSibling || ss.target.previousSibling, -1),
            ks = Go(Cs, ss.nextSibling || ss.target.nextSibling, 1);
          return {
            from: ts ? Cs.posAfter(ts) : Cs.posAtStart,
            to: ks ? Cs.posBefore(ks) : Cs.posAtEnd,
            typeOver: !1
          }
        }
        return "characterData" == ss.type ? {
          from: Cs.posAtStart,
          to: Cs.posAtEnd,
          typeOver: ss.target.nodeValue == ss.oldValue
        } : null
      }
      setWindow(ss) {
        ss != this.win && (this.removeWindowListeners(this.win), this.win = ss, this.addWindowListeners(this.win))
      }
      addWindowListeners(ss) {
        ss.addEventListener("resize", this.lV), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : ss.addEventListener("beforeprint", this.onPrint), ss.addEventListener("scroll", this.onScroll), ss.document.addEventListener("selectionchange", this.onSelectionChange)
      }
      removeWindowListeners(ss) {
        ss.removeEventListener("scroll", this.onScroll), ss.removeEventListener("resize", this.lV), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : ss.removeEventListener("beforeprint", this.onPrint), ss.document.removeEventListener("selectionchange", this.onSelectionChange)
      }
      update(ss) {
        this.editContext && (this.editContext.update(ss), ss.startState.facet(dC) != ss.state.facet(dC) && (ss.view.contentDOM.editContext = ss.state.facet(dC) ? this.editContext.editContext : null))
      }
      destroy() {
        var ss, Cs, ts;
        this.stop(), null === (ss = this.intersection) || void 0 === ss || ss.disconnect(), null === (Cs = this.gapIntersection) || void 0 === Cs || Cs.disconnect(), null === (ts = this.resizeScroll) || void 0 === ts || ts.disconnect();
        for (let ks of this.scrollTargets) ks.removeEventListener("scroll", this.onScroll);
        this.removeWindowListeners(this.win), clearTimeout(this.parentCheck), clearTimeout(this.resizeTimeout), this.win.cancelAnimationFrame(this.delayedFlush), this.win.cancelAnimationFrame(this.flushingAndroidKey), this.editContext && (this.view.contentDOM.editContext = null, this.editContext.destroy())
      }
    }

    function Go(ss, Cs, ts) {
      for (; Cs;) {
        let ks = ft.get(Cs);
        if (ks && ks.parent == ss) return ks;
        let os = Cs.parentNode;
        Cs = os != ss.dom ? os : ts > 0 ? Cs.nextSibling : Cs.previousSibling
      }
      return null
    }

    function ao(ss, Cs) {
      let ts = Cs.startContainer,
        ks = Cs.startOffset,
        os = Cs.endContainer,
        Es = Cs.endOffset,
        Ps = ss.docView.domAtPos(ss.state.selection.main.anchor, 1);
      return Zs(Ps.node, Ps.offset, os, Es) && ([ts, ks, os, Es] = [os, Es, ts, ks]), {
        anchorNode: ts,
        anchorOffset: ks,
        focusNode: os,
        focusOffset: Es
      }
    }
    class Fo {
      constructor(ss) {
        this.from = 0, this.to = 0, this.pendingContextChange = null, this.handlers = Object.create(null), this.composing = null, this.resetRange(ss.state);
        let Cs = this.editContext = new window.EditContext({
          text: ss.state.doc.sliceString(this.from, this.to),
          selectionStart: this.toContextPos(Math.max(this.from, Math.min(this.to, ss.state.selection.main.anchor))),
          selectionEnd: this.toContextPos(ss.state.selection.main.head)
        });
        this.handlers.textupdate = ts => {
          let os = ss.state.selection.main,
            {
              anchor: Es,
              head: Ps
            } = os,
            Os = this.toEditorPos(ts.updateRangeStart),
            zs = this.toEditorPos(ts.updateRangeEnd);
          ss.inputState.composing >= 0 && !this.composing && (this.composing = {
            contextBase: ts.updateRangeStart,
            editorBase: Os,
            drifted: !1
          });
          let hs = zs - Os > ts.text.length;
          Os == this.from && Es < this.from ? Os = Es : zs == this.to && Es > this.to && (zs = Es);
          let ps = pk(ss.state.sliceDoc(Os, zs), ts.text, (hs ? os.from : os.to) - Os, hs ? "end" : null);
          if (!ps) {
            let Cs = ks.j.single(this.toEditorPos(ts.selectionStart), this.toEditorPos(ts.selectionEnd));
            return void(xk(Cs, os) || ss.dispatch({
              selection: Cs,
              userEvent: "select"
            }))
          }
          let xs = {
            from: ps.from + Os,
            to: ps.toA + Os,
            insert: ks.H.of(ts.text.slice(ps.from, ps.toB).split("\n"))
          };
          if ((ns.mac || ns.android) && xs.from == Ps - 1 && /^\. ?$/.test(ts.text) && "off" == ss.contentDOM.getAttribute("autocorrect") && (xs = {
              from: Os,
              to: zs,
              insert: ks.H.of([ts.text.replace(".", " ")])
            }), this.pendingContextChange = xs, !ss.state.readOnly) {
            let Cs = this.to - this.from + (xs.to - xs.from + xs.insert.length);
            hk(ss, xs, ks.j.single(this.toEditorPos(ts.selectionStart, Cs), this.toEditorPos(ts.selectionEnd, Cs)))
          }
          this.pendingContextChange && (this.revertPending(ss.state), this.setSelection(ss.state)), xs.from < xs.to && !xs.insert.length && ss.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(Cs.text.slice(Math.max(0, ts.updateRangeStart - 1), Math.min(Cs.text.length, ts.updateRangeStart + 1))) && this.handlers.compositionend(ts)
        }, this.handlers.characterboundsupdate = ts => {
          let ks = [],
            os = null;
          for (let Cs = this.toEditorPos(ts.rangeStart), Es = this.toEditorPos(ts.rangeEnd); Cs < Es; Cs++) {
            let ts = ss.coordsForChar(Cs);
            os = ts && new DOMRect(ts.left, ts.top, ts.right - ts.left, ts.bottom - ts.top) || os || new DOMRect, ks.push(os)
          }
          Cs.updateCharacterBounds(ts.rangeStart, ks)
        }, this.handlers.textformatupdate = Cs => {
          let ts = [];
          for (let ss of Cs.getTextFormats()) {
            let Cs = ss.underlineStyle,
              ks = ss.underlineThickness;
            if (!/none/i.test(Cs) && !/none/i.test(ks)) {
              let os = this.toEditorPos(ss.rangeStart),
                Es = this.toEditorPos(ss.rangeEnd);
              if (os < Es) {
                let ss = `text-decoration: underline ${/^[a-z]/.test(Cs)?Cs+" ":"Dashed"==Cs?"dashed ":"Squiggle"==Cs?"wavy ":""}${/thin/i.test(ks)?1:2}px`;
                ts.push(bs.mark({
                  attributes: {
                    style: ss
                  }
                }).range(os, Es))
              }
            }
          }
          ss.dispatch({
            effects: IC.of(bs.set(ts))
          })
        }, this.handlers.compositionstart = () => {
          ss.inputState.composing < 0 && (ss.inputState.composing = 0, ss.inputState.compositionFirstChange = !0)
        }, this.handlers.compositionend = () => {
          if (ss.inputState.composing = -1, ss.inputState.compositionFirstChange = null, this.composing) {
            let {
              drifted: Cs
            } = this.composing;
            this.composing = null, Cs && this.reset(ss.state)
          }
        };
        for (let ts in this.handlers) Cs.addEventListener(ts, this.handlers[ts]);
        this.measureReq = {
          read: ss => {
            this.editContext.updateControlBounds(ss.contentDOM.getBoundingClientRect());
            let Cs = ys(ss.root);
            Cs && Cs.rangeCount && this.editContext.updateSelectionBounds(Cs.getRangeAt(0).getBoundingClientRect())
          }
        }
      }
      applyEdits(ss) {
        let Cs = 0,
          ts = !1,
          ks = this.pendingContextChange;
        return ss.changes.iterChanges(((os, Es, Ps, Os, zs) => {
          if (ts) return;
          let hs = zs.length - (Es - os);
          if (ks && Es >= ks.to) {
            if (ks.from == os && ks.to == Es && ks.insert.eq(zs)) return ks = this.pendingContextChange = null, Cs += hs, void(this.to += hs);
            ks = null, this.revertPending(ss.state)
          }
          if (os += Cs, (Es += Cs) <= this.from) this.from += hs, this.to += hs;
          else if (os < this.to) {
            if (os < this.from || Es > this.to || this.to - this.from + zs.length > 3e4) return void(ts = !0);
            this.editContext.updateText(this.toContextPos(os), this.toContextPos(Es), zs.toString()), this.to += hs
          }
          Cs += hs
        })), ks && !ts && this.revertPending(ss.state), !ts
      }
      update(ss) {
        let Cs = this.pendingContextChange,
          ts = ss.startState.selection.main;
        this.composing && (this.composing.drifted || !ss.changes.touchesRange(ts.from, ts.to) && ss.transactions.some((ss => !ss.isUserEvent("input.type") && ss.changes.touchesRange(this.from, this.to)))) ? (this.composing.drifted = !0, this.composing.editorBase = ss.changes.mapPos(this.composing.editorBase)) : this.applyEdits(ss) && this.rangeIsValid(ss.state) ? (ss.docChanged || ss.selectionSet || Cs) && this.setSelection(ss.state) : (this.pendingContextChange = null, this.reset(ss.state)), (ss.geometryChanged || ss.docChanged || ss.selectionSet) && ss.view.requestMeasure(this.measureReq)
      }
      resetRange(ss) {
        let {
          head: Cs
        } = ss.selection.main;
        this.from = Math.max(0, Cs - 1e4), this.to = Math.min(ss.doc.length, Cs + 1e4)
      }
      reset(ss) {
        this.resetRange(ss), this.editContext.updateText(0, this.editContext.text.length, ss.doc.sliceString(this.from, this.to)), this.setSelection(ss)
      }
      revertPending(ss) {
        let Cs = this.pendingContextChange;
        this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(Cs.from), this.toContextPos(Cs.from + Cs.insert.length), ss.doc.sliceString(Cs.from, Cs.to))
      }
      setSelection(ss) {
        let {
          main: Cs
        } = ss.selection, ts = this.toContextPos(Math.max(this.from, Math.min(this.to, Cs.anchor))), ks = this.toContextPos(Cs.head);
        this.editContext.selectionStart == ts && this.editContext.selectionEnd == ks || this.editContext.updateSelection(ts, ks)
      }
      rangeIsValid(ss) {
        let {
          head: Cs
        } = ss.selection.main;
        return !(this.from > 0 && Cs - this.from < 500 || this.to < ss.doc.length && this.to - Cs < 500 || this.to - this.from > 3e4)
      }
      toEditorPos(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.to - this.from;
        ss = Math.min(ss, Cs);
        let ts = this.composing;
        return ts && ts.drifted ? ts.editorBase + (ss - ts.contextBase) : ss + this.from
      }
      toContextPos(ss) {
        let Cs = this.composing;
        return Cs && Cs.drifted ? Cs.contextBase + (ss - Cs.editorBase) : ss - this.from
      }
      destroy() {
        for (let ss in this.handlers) this.editContext.removeEventListener(ss, this.handlers[ss])
      }
    }
    class Bo {
      get state() {
        return this.viewState.state
      }
      get viewport() {
        return this.viewState.viewport
      }
      get uks() {
        return this.viewState.uks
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
        var Cs;
        this.plugins = [], this.pluginMap = new Map, this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = !1, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.contentDOM = document.createElement("div"), this.scrollDOM = document.createElement("div"), this.scrollDOM.tabIndex = -1, this.scrollDOM.className = "cm-scroller", this.scrollDOM.appendChild(this.contentDOM), this.announceDOM = document.createElement("div"), this.announceDOM.className = "cm-announced", this.announceDOM.setAttribute("aria-live", "polite"), this.dom = document.createElement("div"), this.dom.appendChild(this.announceDOM), this.dom.appendChild(this.scrollDOM), ss.parent && ss.parent.appendChild(this.dom);
        let {
          dispatch: ts
        } = ss;
        this.dispatchTransactions = ss.dispatchTransactions || ts && (ss => ss.forEach((ss => ts(ss, this)))) || (ss => this.update(ss)), this.dispatch = this.dispatch.bind(this), this._root = ss.root || function(ss) {
          for (; ss;) {
            if (ss && (9 == ss.nodeType || 11 == ss.nodeType && ss.host)) return ss;
            ss = ss.assignedSlot || ss.parentNode
          }
          return null
        }(ss.parent) || document, this.viewState = new Oo(this, ss.state || ks.m.create(ss)), ss.scrollTo && ss.scrollTo.is(JC) && (this.viewState.scrollTarget = ss.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(NC).map((ss => new jC(ss)));
        for (let ks of this.plugins) ks.update(this);
        this.observer = new Vo(this), this.inputState = new Dk(this), this.inputState.ensureHandlers(this.plugins), this.docView = new yt(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), (null === (Cs = document.fonts) || void 0 === Cs ? void 0 : Cs.ready) && document.fonts.ready.then((() => {
          this.viewState.mustMeasureContent = "refresh", this.requestMeasure()
        }))
      }
      dispatch() {
        for (var ss = arguments.length, Cs = new Array(ss), ts = 0; ts < ss; ts++) Cs[ts] = arguments[ts];
        let os = 1 == Cs.length && Cs[0] instanceof ks.J ? Cs : 1 == Cs.length && Array.isArray(Cs[0]) ? Cs[0] : [this.state.update(...Cs)];
        this.dispatchTransactions(os, this)
      }
      update(ss) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.update are not allowed while an update is in progress");
        let Cs, ts = !1,
          os = !1,
          Es = this.state;
        for (let ks of ss) {
          if (ks.startState != Es) throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");
          Es = ks.state
        }
        if (this.destroyed) return void(this.viewState.state = Es);
        let Ps = this.hasFocus,
          Os = 0,
          zs = null;
        ss.some((ss => ss.annotation(Kk))) ? (this.inputState.notifiedFocused = Ps, Os = 1) : Ps != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = Ps, zs = Rk(Es, Ps), zs || (Os = 1));
        let hs = this.observer.delayedAndroidKey,
          ps = null;
        if (hs ? (this.observer.clearDelayedAndroidKey(), ps = this.observer.readChange(), (ps && !this.state.doc.eq(Es.doc) || !this.state.selection.eq(Es.selection)) && (ps = null)) : this.observer.clear(), Es.facet(ks.m.phrases) != this.state.facet(ks.m.phrases)) return this.setState(Es);
        Cs = Dt.create(this, Es, ss), Cs.flags |= Os;
        let xs = this.viewState.scrollTarget;
        try {
          this.updateState = 2;
          for (let Cs of ss) {
            if (xs && (xs = xs.map(Cs.changes)), Cs.scrollIntoView) {
              let {
                main: ss
              } = Cs.state.selection, {
                x: ts,
                y: os
              } = this.state.facet(Bo.cursorScrollMargin);
              xs = new QC(ss.empty ? ss : ks.j.cursor(ss.head, ss.head > ss.anchor ? -1 : 1), "nearest", "nearest", os, ts)
            }
            for (let ss of Cs.effects) ss.is(JC) && (xs = ss.value.clip(this.state))
          }
          this.viewState.update(Cs, xs), this.bidiCache = Ko.update(this.bidiCache, Cs.changes), Cs.empty || (this.updatePlugins(Cs), this.inputState.update(Cs)), ts = this.docView.update(Cs), this.state.facet(pt) != this.styleModules && this.mountStyles(), os = this.updateAttrs(), this.showAnnouncements(ss), this.docView.updateSelection(ts, ss.some((ss => ss.isUserEvent("select.pointer"))))
        } finally {
          this.updateState = 0
        }
        if (Cs.startState.facet(Ho) != Cs.state.facet(Ho) && (this.viewState.mustMeasureContent = !0), (ts || os || xs || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(), ts && this.docViewUpdate(), !Cs.empty)
          for (let ks of this.state.facet(LC)) try {
            ks(Cs)
          } catch (Ds) {
            YC(this.state, Ds, "update listener")
          }(zs || ps) && Promise.resolve().then((() => {
            zs && this.state == zs.startState && this.dispatch(zs), ps && !zk(this, ps) && hs.force && PC(this.contentDOM, hs.key, hs.keyCode)
          }))
      }
      setState(ss) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");
        if (this.destroyed) return void(this.viewState.state = ss);
        this.updateState = 2;
        let Cs = this.hasFocus;
        try {
          for (let ss of this.plugins) ss.destroy(this);
          this.viewState = new Oo(this, ss), this.plugins = ss.facet(NC).map((ss => new jC(ss))), this.pluginMap.clear();
          for (let ss of this.plugins) ss.update(this);
          this.docView.destroy(), this.docView = new yt(this), this.inputState.ensureHandlers(this.plugins), this.mountStyles(), this.updateAttrs(), this.bidiCache = []
        } finally {
          this.updateState = 0
        }
        Cs && this.focus(), this.requestMeasure()
      }
      updatePlugins(ss) {
        let Cs = ss.startState.facet(NC),
          ts = ss.state.facet(NC);
        if (Cs != ts) {
          let ks = [];
          for (let os of ts) {
            let ts = Cs.indexOf(os);
            if (ts < 0) ks.push(new jC(os));
            else {
              let Cs = this.plugins[ts];
              Cs.mustUpdate = ss, ks.push(Cs)
            }
          }
          for (let Cs of this.plugins) Cs.mustUpdate != ss && Cs.destroy(this);
          this.plugins = ks, this.pluginMap.clear()
        } else
          for (let ks of this.plugins) ks.mustUpdate = ss;
        for (let ks = 0; ks < this.plugins.length; ks++) this.plugins[ks].update(this);
        Cs != ts && this.inputState.ensureHandlers(this.plugins)
      }
      docViewUpdate() {
        for (let Cs of this.plugins) {
          let ts = Cs.value;
          if (ts && ts.docViewUpdate) try {
            ts.docViewUpdate(this)
          } catch (ss) {
            YC(this.state, ss, "doc view update listener")
          }
        }
      }
      measure() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.destroyed) return;
        if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) return this.measureScheduled = -1, void this.requestMeasure();
        this.measureScheduled = 0, ss && this.observer.forceFlush();
        let Cs = null,
          ts = this.viewState.scrollParent,
          ks = this.viewState.getScrollOffset(),
          {
            scrollAnchorPos: os,
            scrollAnchorHeight: Es
          } = this.viewState;
        Math.abs(ks - this.viewState.scrollOffset) > 1 && (Es = -1), this.viewState.scrollAnchorHeight = -1;
        try {
          for (let ss = 0;; ss++) {
            if (Es < 0)
              if (OC(ts || this.win)) os = -1, Es = this.viewState.heightMap.height;
              else {
                let ss = this.viewState.scrollAnchorAt(ks);
                os = ss.from, Es = ss.top
              } this.updateState = 1;
            let Os = this.viewState.measure();
            if (!Os && !this.measureRequests.length && null == this.viewState.scrollTarget) break;
            if (ss > 5) {
              console.warn(this.measureRequests.length ? "Measure loop restarted more than 5 times" : "Viewport failed to stabilize");
              break
            }
            let zs = [];
            4 & Os || ([this.measureRequests, zs] = [zs, this.measureRequests]);
            let hs = zs.map((ss => {
                try {
                  return ss.read(this)
                } catch (Cs) {
                  return YC(this.state, Cs), co
                }
              })),
              ps = Dt.create(this, this.state, []),
              xs = !1;
            ps.flags |= Os, Cs ? Cs.flags |= Os : Cs = ps, this.updateState = 2, ps.empty || (this.updatePlugins(ps), this.inputState.update(ps), this.updateAttrs(), xs = this.docView.update(ps), xs && this.docViewUpdate());
            for (let ss = 0; ss < zs.length; ss++)
              if (hs[ss] != co) try {
                let Cs = zs[ss];
                Cs.write && Cs.write(hs[ss], this)
              } catch (Ps) {
                YC(this.state, Ps)
              }
            if (xs && this.docView.updateSelection(!0), !ps.viewportChanged && 0 == this.measureRequests.length) {
              if (this.viewState.editorHeight) {
                if (this.viewState.scrollTarget) {
                  this.docView.scrollIntoView(this.viewState.scrollTarget), this.viewState.scrollTarget = null, Es = -1;
                  continue
                } {
                  let ss = ((os < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(os).top) - Es) / this.scaleY;
                  if ((ss > 1 || ss < -1) && (ts == this.scrollDOM || this.hasFocus || Math.max(this.inputState.lastWheelEvent, this.inputState.lastTouchTime) > Date.now() - 100)) {
                    ks += ss, ts ? ts.scrollTop += ss : this.win.scrollBy(0, ss), Es = -1;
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
        if (Cs && !Cs.empty)
          for (let Os of this.state.facet(LC)) Os(Cs)
      }
      get themeClasses() {
        return Mo + " " + (this.state.facet(To) ? Xo : wo) + " " + this.state.facet(Ho)
      }
      updateAttrs() {
        let ss = Ro(this, st, {
            class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses
          }),
          Cs = {
            spellcheck: "false",
            autocorrect: "off",
            autocapitalize: "off",
            writingsuggestions: "false",
            translate: "no",
            contenteditable: this.state.facet(dC) ? "true" : "false",
            class: "cm-content",
            style: `${ns.tabSize}: ${this.state.tabSize}`,
            role: "textbox",
            "aria-multiline": "true"
          };
        this.state.readOnly && (Cs["aria-readonly"] = "true"), Ro(this, Ct, Cs);
        let ts = this.observer.ignore((() => {
          let ts = Gs(this.contentDOM, this.contentAttrs, Cs),
            ks = Gs(this.dom, this.editorAttrs, ss);
          return ts || ks
        }));
        return this.editorAttrs = ss, this.contentAttrs = Cs, ts
      }
      showAnnouncements(ss) {
        let Cs = !0;
        for (let ts of ss)
          for (let ss of ts.effects)
            if (ss.is(Bo.announce)) {
              Cs && (this.announceDOM.textContent = ""), Cs = !1, this.announceDOM.appendChild(document.createElement("div")).textContent = ss.value
            }
      }
      mountStyles() {
        this.styleModules = this.state.facet(pt);
        let ss = this.state.facet(Bo.cspNonce);
        os.b.mount(this.root, this.styleModules.concat(uo).reverse(), ss ? {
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
            for (let Cs = 0; Cs < this.measureRequests.length; Cs++)
              if (this.measureRequests[Cs].key === ss.key) return void(this.measureRequests[Cs] = ss);
          this.measureRequests.push(ss)
        }
      }
      plugin(ss) {
        let Cs = this.pluginMap.get(ss);
        return (void 0 === Cs || Cs && Cs.plugin != ss) && this.pluginMap.set(ss, Cs = this.plugins.find((Cs => Cs.plugin == ss)) || null), Cs && Cs.update(this).value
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
      moveByChar(ss, Cs, ts) {
        return et(this, ss, It(this, ss, Cs, ts))
      }
      moveByGroup(ss, Cs) {
        return et(this, ss, It(this, ss, Cs, (Cs => function(ss, Cs, ts) {
          let os = ss.state.charCategorizer(Cs),
            Es = os(ts);
          return ss => {
            let Cs = os(ss);
            return Es == ks.g.Space && (Es = Cs), Es == Cs
          }
        }(this, ss.head, Cs))))
      }
      visualLineSide(ss, Cs) {
        let ts = this.bidiSpans(ss),
          os = this.textDirectionAt(ss.from),
          Es = ts[Cs ? ts.length - 1 : 0];
        return ks.j.cursor(Es.side(Cs, os) + ss.from, Es.forward(!Cs, os) ? 1 : -1)
      }
      moveToLineBoundary(ss, Cs) {
        return function(ss, Cs, ts, os) {
          let Es = Jt(ss, Cs.head, Cs.assoc || -1),
            Ps = os && Es.type == Bs.Text && (ss.lineWrapping || Es.widgetLineBreaks) ? ss.coordsAtPos(Cs.assoc < 0 && Cs.head > Es.from ? Cs.head - 1 : Cs.head) : null;
          if (Ps) {
            let Cs = ss.dom.getBoundingClientRect(),
              os = ss.textDirectionAt(Es.from),
              Os = ss.posAtCoords({
                x: ts == (os == xC.LTR) ? Cs.right - 1 : Cs.left + 1,
                y: (Ps.top + Ps.bottom) / 2
              });
            if (null != Os) return ks.j.cursor(Os, ts ? -1 : 1)
          }
          return ks.j.cursor(ts ? Es.to : Es.from, ts ? -1 : 1)
        }(this, ss, Cs, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2])
      }
      moveVertically(ss, Cs, ts) {
        return et(this, ss, function(ss, Cs, ts, os) {
          let Es = Cs.head,
            Ps = ts ? 1 : -1;
          if (Es == (ts ? ss.state.doc.length : 0)) return ks.j.cursor(Es, Cs.assoc);
          let Os, zs = Cs.goalColumn,
            hs = ss.contentDOM.getBoundingClientRect(),
            ps = ss.coordsAtPos(Es, Cs.assoc || ((Cs.empty ? ts : Cs.head == Cs.from) ? 1 : -1)),
            xs = ss.documentTop;
          if (ps) null == zs && (zs = ps.left - hs.left), Os = Ps < 0 ? ps.top : ps.bottom;
          else {
            let Cs = ss.viewState.lineBlockAt(Es);
            null == zs && (zs = Math.min(hs.right - hs.left, ss.defaultCharacterWidth * (Es - Cs.from))), Os = (Ps < 0 ? Cs.top : Cs.bottom) + xs
          }
          let Ds = hs.left + zs,
            qs = ss.viewState.heightOracle.textHeight >> 1,
            fs = null !== os && void 0 !== os ? os : qs;
          for (let Hs = 0;; Hs += qs) {
            let Cs = Os + (fs + Hs) * Ps,
              os = mt(ss, {
                x: Ds,
                y: Cs
              }, !1, Ps);
            if (ts ? Cs > hs.bottom : Cs < hs.top) return ks.j.cursor(os.pos, os.assoc);
            let Es = ss.coordsAtPos(os.pos, os.assoc),
              ps = Es ? (Es.top + Es.bottom) / 2 : 0;
            if (!Es || (ts ? ps > Os : ps < Os)) return ks.j.cursor(os.pos, os.assoc, void 0, zs)
          }
        }(this, ss, Cs, ts))
      }
      domAtPos(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return this.docView.domAtPos(ss, Cs)
      }
      posAtDOM(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.docView.posFromDOM(ss, Cs)
      }
      posAtCoords(ss) {
        let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this.readMeasured();
        let ts = mt(this, ss, Cs);
        return ts && ts.pos
      }
      posAndSideAtCoords(ss) {
        let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return this.readMeasured(), mt(this, ss, Cs)
      }
      coordsAtPos(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.readMeasured();
        let ts = this.docView.coordsAt(ss, Cs);
        if (!ts || ts.left == ts.right) return ts;
        let ks = this.state.doc.lineAt(ss),
          os = this.bidiSpans(ks);
        return es(ts, os[SC.find(os, ss - ks.from, -1, Cs)].dir == xC.LTR == Cs > 0)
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
        return !this.state.facet(iC) || ss < this.viewport.from || ss > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(ss))
      }
      get lineWrapping() {
        return this.viewState.heightOracle.lineWrapping
      }
      bidiSpans(ss) {
        if (ss.length > bo) return GC(ss.length);
        let Cs, ts = this.textDirectionAt(ss.from);
        for (let os of this.bidiCache)
          if (os.from == ss.from && os.dir == ts && (os.fresh || uC(os.isolates, Cs = Ot(this, ss)))) return os.order;
        Cs || (Cs = Ot(this, ss));
        let ks = VC(ss.text, ts, Cs);
        return this.bidiCache.push(new Ko(ss.from, ss.to, ts, Cs, !0, ks)), ks
      }
      get hasFocus() {
        var ss;
        return (this.dom.ownerDocument.hasFocus() || ns.safari && (null === (ss = this.inputState) || void 0 === ss ? void 0 : ss.lastContextMenu) > Date.now() - 3e4) && this.root.activeElement == this.contentDOM
      }
      focus() {
        this.observer.ignore((() => {
          oC(this.contentDOM), this.docView.updateSelection()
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
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var ts, os, Es, Ps;
        return JC.of(new QC("number" == typeof ss ? ks.j.cursor(ss) : ss, null !== (ts = Cs.y) && void 0 !== ts ? ts : "nearest", null !== (os = Cs.x) && void 0 !== os ? os : "nearest", null !== (Es = Cs.yMargin) && void 0 !== Es ? Es : 5, null !== (Ps = Cs.xMargin) && void 0 !== Ps ? Ps : 5))
      }
      scrollSnapshot() {
        let {
          scrollTop: ss,
          scrollLeft: Cs
        } = this.scrollDOM, ts = this.viewState.scrollAnchorAt(ss);
        return JC.of(new QC(ks.j.cursor(ts.from), "start", "start", ts.top - ss, Cs, !0))
      }
      setTabFocusMode(ss) {
        null == ss ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : "boolean" == typeof ss ? this.inputState.tabFocusMode = ss ? 0 : -1 : 0 != this.inputState.tabFocusMode && (this.inputState.tabFocusMode = Date.now() + ss)
      }
      static domEventHandlers(ss) {
        return mC.define((() => ({})), {
          eventHandlers: ss
        })
      }
      static domEventObservers(ss) {
        return mC.define((() => ({})), {
          eventObservers: ss
        })
      }
      static theme(ss, Cs) {
        let ts = os.b.newName(),
          ks = [Ho.of(ts), pt.of(So(`.${ts}`, ss))];
        return Cs && Cs.dark && ks.push(To.of(!0)), ks
      }
      static baseTheme(ss) {
        return ks.v.lowest(pt.of(So("." + Mo, ss, Ao)))
      }
      static findFromDOM(ss) {
        var Cs;
        let ts = ss.querySelector(".cm-content"),
          ks = ts && ft.get(ts) || ft.get(ss);
        return (null === (Cs = null === ks || void 0 === ks ? void 0 : ks.root) || void 0 === Cs ? void 0 : Cs.view) || null
      }
    }
    Bo.styleModule = pt, Bo.inputHandler = gC, Bo.clipboardInputFilter = yC, Bo.clipboardOutputFilter = WC, Bo.scrollHandler = ZC, Bo.focusChangeEffect = UC, Bo.perLineTextDirection = iC, Bo.exceptionSink = RC, Bo.updateListener = LC, Bo.editable = dC, Bo.mouseSelectionStyle = KC, Bo.dragMovesSelection = cC, Bo.clickAddsSelectionRange = bC, Bo.Nk = tt, Bo.blockWrappers = kt, Bo.outerDecorations = ot, Bo.atomicRanges = Et, Bo.bidiIsolatedRanges = Pt, Bo.cursorScrollMargin = ks.q.define({
      combine: ss => {
        let Cs = 5,
          ts = 5;
        for (let ks of ss) "number" == typeof ks ? Cs = ts = ks : ({
          x: Cs,
          y: ts
        } = ks);
        return {
          x: Cs,
          y: ts
        }
      }
    }), Bo.scrollMargins = zt, Bo.darkTheme = To, Bo.cspNonce = ks.q.define({
      combine: ss => ss.length ? ss[0] : ""
    }), Bo.contentAttributes = Ct, Bo.editorAttributes = st, Bo.lineWrapping = Bo.contentAttributes.of({
      class: "cm-lineWrapping"
    }), Bo.announce = ks.C.define();
    const bo = 4096,
      co = {};
    class Ko {
      constructor(ss, Cs, ts, ks, os, Es) {
        this.from = ss, this.to = Cs, this.dir = ts, this.isolates = ks, this.fresh = os, this.order = Es
      }
      static update(ss, Cs) {
        if (Cs.empty && !ss.some((ss => ss.fresh))) return ss;
        let ts = [],
          ks = ss.length ? ss[ss.length - 1].dir : xC.LTR;
        for (let os = Math.max(0, ss.length - 10); os < ss.length; os++) {
          let Es = ss[os];
          Es.dir != ks || Cs.touchesRange(Es.from, Es.to) || ts.push(new Ko(Cs.mapPos(Es.from, 1), Cs.mapPos(Es.to, -1), Es.dir, Es.isolates, !1, Es.order))
        }
        return ts
      }
    }

    function Ro(ss, Cs, ts) {
      for (let ks = ss.state.facet(Cs), os = ks.length - 1; os >= 0; os--) {
        let Cs = ks[os],
          Es = "function" == typeof Cs ? Cs(ss) : Cs;
        Es && vs(Es, ts)
      }
      return ts
    }
    const Lo = ns.mac ? "mac" : ns.windows ? "win" : ns.linux ? "linux" : "key";

    function go(ss, Cs, ts) {
      return Cs.altKey && (ss = "Alt-" + ss), Cs.ctrlKey && (ss = "Ctrl-" + ss), Cs.metaKey && (ss = "Meta-" + ss), !1 !== ts && Cs.shiftKey && (ss = "Shift-" + ss), ss
    }
    const Uo = ks.v.default(Bo.domEventHandlers({
        keydown: (ss, Cs) => Io(io(Cs.state), ss, Cs, "editor")
      })),
      yo = ks.q.define({
        enables: Uo
      }),
      Wo = new WeakMap;

    function io(ss) {
      let Cs = ss.facet(yo),
        ts = Wo.get(Cs);
      return ts || Wo.set(Cs, ts = function(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lo,
          ts = Object.create(null),
          ks = Object.create(null),
          os = (ss, Cs) => {
            let ts = ks[ss];
            if (null == ts) ks[ss] = Cs;
            else if (ts != Cs) throw new Error("Key binding " + ss + " is used both as a regular binding and as a multi-stroke prefix")
          },
          Es = (ss, ks, Es, Ps, Os) => {
            var zs, hs;
            let ps = ts[ss] || (ts[ss] = Object.create(null)),
              xs = ks.split(/ (?!$)/).map((ss => function(ss, Cs) {
                const ts = ss.split(/-(?!$)/);
                let ks, os, Es, Ps, Os = ts[ts.length - 1];
                "Space" == Os && (Os = " ");
                for (let zs = 0; zs < ts.length - 1; ++zs) {
                  const ss = ts[zs];
                  if (/^(cmd|meta|m)$/i.test(ss)) Ps = !0;
                  else if (/^a(lt)?$/i.test(ss)) ks = !0;
                  else if (/^(c|ctrl|control)$/i.test(ss)) os = !0;
                  else if (/^s(hift)?$/i.test(ss)) Es = !0;
                  else {
                    if (!/^mod$/i.test(ss)) throw new Error("Unrecognized modifier name: " + ss);
                    "mac" == Cs ? Ps = !0 : os = !0
                  }
                }
                return ks && (Os = "Alt-" + Os), os && (Os = "Ctrl-" + Os), Ps && (Os = "Meta-" + Os), Es && (Os = "Shift-" + Os), Os
              }(ss, Cs)));
            for (let Cs = 1; Cs < xs.length; Cs++) {
              let ts = xs.slice(0, Cs).join(" ");
              os(ts, !0), ps[ts] || (ps[ts] = {
                preventDefault: !0,
                stopPropagation: !1,
                run: [Cs => {
                  let ks = Zo = {
                    view: Cs,
                    prefix: ts,
                    scope: ss
                  };
                  return setTimeout((() => {
                    Zo == ks && (Zo = null)
                  }), Qo), !0
                }]
              })
            }
            let Ds = xs.join(" ");
            os(Ds, !1);
            let qs = ps[Ds] || (ps[Ds] = {
              preventDefault: !1,
              stopPropagation: !1,
              run: (null === (hs = null === (zs = ps._any) || void 0 === zs ? void 0 : zs.run) || void 0 === hs ? void 0 : hs.slice()) || []
            });
            Es && qs.run.push(Es), Ps && (qs.preventDefault = !0), Os && (qs.stopPropagation = !0)
          };
        for (let Ps of ss) {
          let ss = Ps.scope ? Ps.scope.split(" ") : ["editor"];
          if (Ps.any)
            for (let Cs of ss) {
              let ss = ts[Cs] || (ts[Cs] = Object.create(null));
              ss._any || (ss._any = {
                preventDefault: !1,
                stopPropagation: !1,
                run: []
              });
              let {
                any: ks
              } = Ps;
              for (let Cs in ss) ss[Cs].run.push((ss => ks(ss, Jo)))
            }
          let ks = Ps[Cs] || Ps.key;
          if (ks)
            for (let Cs of ss) Es(Cs, ks, Ps.run, Ps.preventDefault, Ps.stopPropagation), Ps.shift && Es(Cs, "Shift-" + ks, Ps.shift, Ps.preventDefault, Ps.stopPropagation)
        }
        return ts
      }(Cs.reduce(((ss, Cs) => ss.concat(Cs)), []))), ts
    }

    function ro(ss, Cs, ts) {
      return Io(io(ss.state), Cs, ss, ts)
    }
    let Zo = null;
    const Qo = 4e3;
    let Jo = null;

    function Io(ss, Cs, ts, os) {
      Jo = Cs;
      let hs = function(ss) {
          var Cs = !(Os && ss.metaKey && ss.shiftKey && !ss.ctrlKey && !ss.altKey || zs && ss.shiftKey && ss.key && 1 == ss.key.length || "Unidentified" == ss.key) && ss.key || (ss.shiftKey ? Ps : Es)[ss.keyCode] || ss.key || "Unidentified";
          return "Esc" == Cs && (Cs = "Escape"), "Del" == Cs && (Cs = "Delete"), "Left" == Cs && (Cs = "ArrowLeft"), "Up" == Cs && (Cs = "ArrowUp"), "Right" == Cs && (Cs = "ArrowRight"), "Down" == Cs && (Cs = "ArrowDown"), Cs
        }(Cs),
        ps = (0, ks.L)(hs, 0),
        xs = (0, ks.P)(ps) == hs.length && " " != hs,
        Ds = "",
        qs = !1,
        fs = !1,
        Hs = !1;
      Zo && Zo.view == ts && Zo.scope == os && (Ds = Zo.prefix + " ", Mk.indexOf(Cs.keyCode) < 0 && (fs = !0, Zo = null));
      let Ts, Ms, ws = new Set,
        Xs = ss => {
          if (ss) {
            for (let Cs of ss.run)
              if (!ws.has(Cs) && (ws.add(Cs), Cs(ts))) return ss.stopPropagation && (Hs = !0), !0;
            ss.preventDefault && (ss.stopPropagation && (Hs = !0), fs = !0)
          }
          return !1
        },
        As = ss[os];
      return As && (Xs(As[Ds + go(hs, Cs, !xs)]) ? qs = !0 : !xs || !(Cs.altKey || Cs.metaKey || Cs.ctrlKey) || ns.windows && Cs.ctrlKey && Cs.altKey || ns.mac && Cs.altKey && !Cs.ctrlKey && !Cs.metaKey || !(Ts = Es[Cs.keyCode]) || Ts == hs ? xs && Cs.shiftKey && Xs(As[Ds + go(hs, Cs, !0)]) && (qs = !0) : (Xs(As[Ds + go(Ts, Cs, !0)]) || Cs.shiftKey && (Ms = Ps[Cs.keyCode]) != hs && Ms != Ts && Xs(As[Ds + go(Ms, Cs, !1)])) && (qs = !0), !qs && Xs(As._any) && (qs = !0)), fs && (qs = !0), qs && Hs && Cs.stopPropagation(), Jo = null, qs
    }
    class Yo {
      constructor(ss, Cs, ts, ks, os) {
        this.className = ss, this.left = Cs, this.top = ts, this.width = ks, this.height = os
      }
      draw() {
        let ss = document.createElement("div");
        return ss.className = this.className, this.adjust(ss), ss
      }
      update(ss, Cs) {
        return Cs.className == this.className && (this.adjust(ss), !0)
      }
      adjust(ss) {
        ss.style.left = this.left + "px", ss.style.top = this.top + "px", null != this.width && (ss.style.width = this.width + "px"), ss.style.height = this.height + "px"
      }
      eq(ss) {
        return this.left == ss.left && this.top == ss.top && this.width == ss.width && this.height == ss.height && this.className == ss.className
      }
      static forRange(ss, Cs, ts) {
        if (ts.empty) {
          let ks = ss.coordsAtPos(ts.head, ts.assoc || 1);
          if (!ks) return [];
          let os = eo(ss);
          return [new Yo(Cs, ks.left - os.left, ks.top - os.top, null, ks.bottom - ks.top)]
        }
        return function(ss, Cs, ts) {
          if (ts.to <= ss.viewport.from || ts.from >= ss.viewport.to) return [];
          let ks = Math.max(ts.from, ss.viewport.from),
            os = Math.min(ts.to, ss.viewport.to),
            Es = ss.textDirection == xC.LTR,
            Ps = ss.contentDOM,
            Os = Ps.getBoundingClientRect(),
            zs = eo(ss),
            hs = Ps.querySelector(".cm-line"),
            ps = hs && window.getComputedStyle(hs),
            xs = Os.left + (ps ? parseInt(ps.paddingLeft) + Math.min(0, parseInt(ps.textIndent)) : 0),
            Ds = Os.right - (ps ? parseInt(ps.paddingRight) : 0),
            qs = Jt(ss, ks, 1),
            fs = Jt(ss, os, -1),
            Hs = qs.type == Bs.Text ? qs : null,
            Ts = fs.type == Bs.Text ? fs : null;
          Hs && (ss.lineWrapping || qs.widgetLineBreaks) && (Hs = No(ss, ks, 1, Hs));
          Ts && (ss.lineWrapping || fs.widgetLineBreaks) && (Ts = No(ss, os, -1, Ts));
          if (Hs && Ts && Hs.from == Ts.from && Hs.to == Ts.to) return ws(Xs(ts.from, ts.to, Hs));
          {
            let Cs = Hs ? Xs(ts.from, null, Hs) : As(qs, !1),
              ks = Ts ? Xs(null, ts.to, Ts) : As(fs, !0),
              os = [];
            return (Hs || qs).to < (Ts || fs).from - (Hs && Ts ? 1 : 0) || qs.widgetLineBreaks > 1 && Cs.bottom + ss.defaultLineHeight / 2 < ks.top ? os.push(Ms(xs, Cs.bottom, Ds, ks.top)) : Cs.bottom < ks.top && ss.elementAtHeight((Cs.bottom + ks.top) / 2).type == Bs.Text && (Cs.bottom = ks.top = (Cs.bottom + ks.top) / 2), ws(Cs).concat(os).concat(ws(ks))
          }

          function Ms(ss, ts, ks, os) {
            return new Yo(Cs, ss - zs.left, ts - zs.top, Math.max(0, ks - ss), os - ts)
          }

          function ws(ss) {
            let {
              top: Cs,
              bottom: ts,
              horizontal: ks
            } = ss, os = [];
            for (let Es = 0; Es < ks.length; Es += 2) os.push(Ms(ks[Es], Cs, ks[Es + 1], ts));
            return os
          }

          function Xs(Cs, ts, ks) {
            let os = 1e9,
              Ps = -1e9,
              Os = [];

            function zs(Cs, ts, zs, hs, ps) {
              let qs = ss.coordsAtPos(Cs, Cs == ks.to ? -2 : 2),
                fs = ss.coordsAtPos(zs, zs == ks.from ? 2 : -2);
              qs && fs && (os = Math.min(qs.top, fs.top, os), Ps = Math.max(qs.bottom, fs.bottom, Ps), ps == xC.LTR ? Os.push(Es && ts ? xs : qs.left, Es && hs ? Ds : fs.right) : Os.push(!Es && hs ? xs : fs.left, !Es && ts ? Ds : qs.right))
            }
            let hs = null !== Cs && void 0 !== Cs ? Cs : ks.from,
              ps = null !== ts && void 0 !== ts ? ts : ks.to;
            for (let Es of ss.uks)
              if (Es.to > hs && Es.from < ps)
                for (let ks = Math.max(Es.from, hs), os = Math.min(Es.to, ps);;) {
                  let Es = ss.state.doc.lineAt(ks);
                  for (let Ps of ss.bidiSpans(Es)) {
                    let ss = Ps.from + Es.from,
                      Os = Ps.to + Es.from;
                    if (ss >= os) break;
                    Os > ks && zs(Math.max(ss, ks), null == Cs && ss <= hs, Math.min(Os, os), null == ts && Os >= ps, Ps.dir)
                  }
                  if (ks = Es.to + 1, ks >= os) break
                }
            return 0 == Os.length && zs(hs, null == Cs, ps, null == ts, ss.textDirection), {
              top: os,
              bottom: Ps,
              horizontal: Os
            }
          }

          function As(ss, Cs) {
            let ts = Os.top + (Cs ? ss.top : ss.bottom);
            return {
              top: ts,
              bottom: ts,
              horizontal: []
            }
          }
        }(ss, Cs, ts)
      }
    }

    function eo(ss) {
      let Cs = ss.scrollDOM.getBoundingClientRect();
      return {
        left: (ss.textDirection == xC.LTR ? Cs.left : Cs.right - ss.scrollDOM.clientWidth * ss.scaleX) - ss.scrollDOM.scrollLeft * ss.scaleX,
        top: Cs.top - ss.scrollDOM.scrollTop * ss.scaleY
      }
    }

    function No(ss, Cs, ts, ks) {
      let os = ss.coordsAtPos(Cs, 2 * ts);
      if (!os) return ks;
      let Es = ss.dom.getBoundingClientRect(),
        Ps = (os.top + os.bottom) / 2,
        Os = ss.posAtCoords({
          x: Es.left + 1,
          y: Ps
        }),
        zs = ss.posAtCoords({
          x: Es.right - 1,
          y: Ps
        });
      return null == Os || null == zs ? ks : {
        from: Math.max(ks.from, Math.min(Os, zs)),
        to: Math.min(ks.to, Math.max(Os, zs))
      }
    }
    class mo {
      constructor(ss, Cs) {
        this.view = ss, this.layer = Cs, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = {
          read: this.measure.bind(this),
          write: this.draw.bind(this)
        }, this.dom = ss.scrollDOM.appendChild(document.createElement("div")), this.dom.classList.add("cm-layer"), Cs.above && this.dom.classList.add("cm-layer-above"), Cs.class && this.dom.classList.add(Cs.class), this.scale(), this.dom.setAttribute("aria-hidden", "true"), this.setOrder(ss.state), ss.requestMeasure(this.measureReq), Cs.mount && Cs.mount(this.dom, ss)
      }
      update(ss) {
        ss.startState.facet(jo) != ss.state.facet(jo) && this.setOrder(ss.state), (this.layer.update(ss, this.dom) || ss.geometryChanged) && (this.scale(), ss.view.requestMeasure(this.measureReq))
      }
      docViewUpdate(ss) {
        !1 !== this.layer.updateOnDocViewUpdate && ss.requestMeasure(this.measureReq)
      }
      setOrder(ss) {
        let Cs = 0,
          ts = ss.facet(jo);
        for (; Cs < ts.length && ts[Cs] != this.layer;) Cs++;
        this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - Cs)
      }
      measure() {
        return this.layer.markers(this.view)
      }
      scale() {
        let {
          scaleX: ss,
          scaleY: Cs
        } = this.view;
        ss == this.scaleX && Cs == this.scaleY || (this.scaleX = ss, this.scaleY = Cs, this.dom.style.transform = `scale(${1/ss}, ${1/Cs})`)
      }
      draw(ss) {
        if (ss.length != this.drawn.length || ss.some(((ss, Cs) => {
            return ts = ss, ks = this.drawn[Cs], !(ts.constructor == ks.constructor && ts.eq(ks));
            var ts, ks
          }))) {
          let Cs = this.dom.firstChild,
            ts = 0;
          for (let ks of ss) ks.update && Cs && ks.constructor && this.drawn[ts].constructor && ks.update(Cs, this.drawn[ts]) ? (Cs = Cs.nextSibling, ts++) : this.dom.insertBefore(ks.draw(), Cs);
          for (; Cs;) {
            let ss = Cs.nextSibling;
            Cs.remove(), Cs = ss
          }
          this.drawn = ss, ns.webkit && (this.dom.style.display = this.dom.firstChild ? "" : "none")
        }
      }
      destroy() {
        this.layer.destroy && this.layer.destroy(this.dom, this.view), this.dom.remove()
      }
    }
    const jo = ks.q.define();

    function sE(ss) {
      return [mC.define((Cs => new mo(Cs, ss))), jo.of(ss)]
    }
    const CE = ks.q.define({
      combine: ss => (0, ks.T)(ss, {
        cursorBlinkRate: 1200,
        drawRangeCursor: !0,
        iosSelectionHandles: !0
      }, {
        cursorBlinkRate: (ss, Cs) => Math.min(ss, Cs),
        drawRangeCursor: (ss, Cs) => ss || Cs
      })
    });

    function tE() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [CE.of(ss), oE, PE, OE, rC.of(!0)]
    }

    function kE(ss) {
      return ss.startState.facet(CE) != ss.state.facet(CE)
    }
    const oE = sE({
      above: !0,
      markers(ss) {
        let {
          state: Cs
        } = ss, ts = Cs.facet(CE), os = [];
        for (let Es of Cs.selection.LT) {
          let Ps = Es == Cs.selection.main;
          if (Es.empty || ts.drawRangeCursor && !(Ps && ns.ios && ts.iosSelectionHandles)) {
            let Cs = Ps ? "cm-cursor cm-cursor-primary" : "cm-cursor cm-cursor-secondary",
              ts = Es.empty ? Es : ks.j.cursor(Es.head, Es.assoc);
            for (let ks of Yo.forRange(ss, Cs, ts)) os.push(ks)
          }
        }
        return os
      },
      update(ss, Cs) {
        ss.transactions.some((ss => ss.selection)) && (Cs.style.animationName = "cm-blink" == Cs.style.animationName ? "cm-blink2" : "cm-blink");
        let ts = kE(ss);
        return ts && EE(ss.state, Cs), ss.docChanged || ss.selectionSet || ts
      },
      mount(ss, Cs) {
        EE(Cs.state, ss)
      },
      class: "cm-cursorLayer"
    });

    function EE(ss, Cs) {
      Cs.style.animationDuration = ss.facet(CE).cursorBlinkRate + "ms"
    }
    const PE = sE({
        above: !1,
        markers(ss) {
          let Cs = [],
            {
              main: ts,
              LT: os
            } = ss.state.selection;
          for (let ks of os)
            if (!ks.empty)
              for (let ts of Yo.forRange(ss, "cm-selectionBackground", ks)) Cs.push(ts);
          if (ns.ios && !ts.empty && ss.state.facet(CE).iosSelectionHandles) {
            for (let os of Yo.forRange(ss, "cm-selectionHandle cm-selectionHandle-start", ks.j.cursor(ts.from, 1))) Cs.push(os);
            for (let os of Yo.forRange(ss, "cm-selectionHandle cm-selectionHandle-end", ks.j.cursor(ts.to, 1))) Cs.push(os)
          }
          return Cs
        },
        update: (ss, Cs) => ss.docChanged || ss.selectionSet || ss.viewportChanged || kE(ss),
        class: "cm-selectionLayer"
      }),
      OE = ks.v.highest(Bo.theme({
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
      zE = ks.C.define({
        map: (ss, Cs) => null == ss ? null : Cs.mapPos(ss)
      }),
      hE = ks.D.define({
        create: () => null,
        update: (ss, Cs) => (null != ss && (ss = Cs.changes.mapPos(ss)), Cs.effects.reduce(((ss, Cs) => Cs.is(zE) ? Cs.value : ss), ss))
      }),
      pE = mC.fromClass(class {
        constructor(ss) {
          this.view = ss, this.cursor = null, this.measureReq = {
            read: this.readPos.bind(this),
            write: this.drawCursor.bind(this)
          }
        }
        update(ss) {
          var Cs;
          let ts = ss.state.field(hE);
          null == ts ? null != this.cursor && (null === (Cs = this.cursor) || void 0 === Cs || Cs.remove(), this.cursor = null) : (this.cursor || (this.cursor = this.view.scrollDOM.appendChild(document.createElement("div")), this.cursor.className = "cm-dropCursor"), (ss.startState.field(hE) != ts || ss.docChanged || ss.geometryChanged) && this.view.requestMeasure(this.measureReq))
        }
        readPos() {
          let {
            view: ss
          } = this, Cs = ss.state.field(hE), ts = null != Cs && ss.coordsAtPos(Cs);
          if (!ts) return null;
          let ks = ss.scrollDOM.getBoundingClientRect();
          return {
            left: ts.left - ks.left + ss.scrollDOM.scrollLeft * ss.scaleX,
            top: ts.top - ks.top + ss.scrollDOM.scrollTop * ss.scaleY,
            height: ts.bottom - ts.top
          }
        }
        drawCursor(ss) {
          if (this.cursor) {
            let {
              scaleX: Cs,
              scaleY: ts
            } = this.view;
            ss ? (this.cursor.style.left = ss.left / Cs + "px", this.cursor.style.top = ss.top / ts + "px", this.cursor.style.height = ss.height / ts + "px") : this.cursor.style.left = "-100000px"
          }
        }
        destroy() {
          this.cursor && this.cursor.remove()
        }
        setDropPos(ss) {
          this.view.state.field(hE) != ss && this.view.dispatch({
            effects: zE.of(ss)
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

    function xE() {
      return [hE, pE]
    }

    function DE(ss, Cs, ts, ks, os) {
      Cs.lastIndex = 0;
      for (let Es, Ps = ss.iterRange(ts, ks), Os = ts; !Ps.next().done; Os += Ps.value.length)
        if (!Ps.lineBreak)
          for (; Es = Cs.exec(Ps.value);) os(Os + Es.index, Es)
    }
    class qE {
      constructor(ss) {
        const {
          regexp: Cs,
          decoration: ts,
          decorate: ks,
          boundary: os,
          maxLength: Es = 1e3
        } = ss;
        if (!Cs.global) throw new RangeError("The regular expression given to MatchDecorator should have its 'g' flag set");
        if (this.regexp = Cs, ks) this.addMatch = (ss, Cs, ts, os) => ks(os, ts, ts + ss[0].length, ss, Cs);
        else if ("function" == typeof ts) this.addMatch = (ss, Cs, ks, os) => {
          let Es = ts(ss, Cs, ks);
          Es && os(ks, ks + ss[0].length, Es)
        };
        else {
          if (!ts) throw new RangeError("Either 'decorate' or 'decoration' should be provided to MatchDecorator");
          this.addMatch = (ss, Cs, ks, os) => os(ks, ks + ss[0].length, ts)
        }
        this.boundary = os, this.maxLength = Es
      }
      createDeco(ss) {
        let Cs = new ks.w,
          ts = Cs.add.bind(Cs);
        for (let {
            from: ks,
            to: os
          }
          of
          function(ss, Cs) {
            let ts = ss.uks;
            if (1 == ts.length && ts[0].from == ss.viewport.from && ts[0].to == ss.viewport.to) return ts;
            let ks = [];
            for (let {
                from: os,
                to: Es
              }
              of ts) os = Math.max(ss.state.doc.lineAt(os).from, os - Cs), Es = Math.min(ss.state.doc.lineAt(Es).to, Es + Cs), ks.length && ks[ks.length - 1].to >= os ? ks[ks.length - 1].to = Es : ks.push({
              from: os,
              to: Es
            });
            return ks
          }(ss, this.maxLength)) DE(ss.state.doc, this.regexp, ks, os, ((Cs, ks) => this.addMatch(ks, ss, Cs, ts)));
        return Cs.finish()
      }
      updateDeco(ss, Cs) {
        let ts = 1e9,
          ks = -1;
        return ss.docChanged && ss.changes.iterChanges(((Cs, os, Es, Ps) => {
          Ps >= ss.view.viewport.from && Es <= ss.view.viewport.to && (ts = Math.min(Es, ts), ks = Math.max(Ps, ks))
        })), ss.viewportMoved || ks - ts > 1e3 ? this.createDeco(ss.view) : ks > -1 ? this.updateRange(ss.view, Cs.map(ss.changes), ts, ks) : Cs
      }
      updateRange(ss, Cs, ts, ks) {
        for (let os of ss.uks) {
          let Es = Math.max(os.from, ts),
            Ps = Math.min(os.to, ks);
          if (Ps >= Es) {
            let ts = ss.state.doc.lineAt(Es),
              ks = ts.to < Ps ? ss.state.doc.lineAt(Ps) : ts,
              Os = Math.max(os.from, ts.from),
              zs = Math.min(os.to, ks.to);
            if (this.boundary) {
              for (; Es > ts.from; Es--)
                if (this.boundary.test(ts.text[Es - 1 - ts.from])) {
                  Os = Es;
                  break
                } for (; Ps < ks.to; Ps++)
                if (this.boundary.test(ks.text[Ps - ks.from])) {
                  zs = Ps;
                  break
                }
            }
            let hs, ps = [],
              xs = (ss, Cs, ts) => ps.push(ts.range(ss, Cs));
            if (ts == ks)
              for (this.regexp.lastIndex = Os - ts.from;
                (hs = this.regexp.exec(ts.text)) && hs.index < zs - ts.from;) this.addMatch(hs, ss, hs.index + ts.from, xs);
            else DE(ss.state.doc, this.regexp, Os, zs, ((Cs, ts) => this.addMatch(ts, ss, Cs, xs)));
            Cs = Cs.update({
              filterFrom: Os,
              filterTo: zs,
              filter: (ss, Cs) => ss < Os || Cs > zs,
              add: ps
            })
          }
        }
        return Cs
      }
    }
    const fE = null != /x/.unicode ? "gu" : "g",
      HE = new RegExp("[\0-\b\n-\x1f\x7f-\x9f\xad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]", fE),
      TE = {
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
    let ME = null;
    const wE = ks.q.define({
      combine(ss) {
        let Cs = (0, ks.T)(ss, {
          render: null,
          specialChars: HE,
          addSpecialChars: null
        });
        return (Cs.replaceTabs = ! function() {
          var ss;
          if (null == ME && "undefined" != typeof document && document.body) {
            let Cs = document.body.style;
            ME = null != (null !== (ss = Cs.tabSize) && void 0 !== ss ? ss : Cs.MozTabSize)
          }
          return ME || !1
        }()) && (Cs.specialChars = new RegExp("\t|" + Cs.specialChars.source, fE)), Cs.addSpecialChars && (Cs.specialChars = new RegExp(Cs.specialChars.source + "|" + Cs.addSpecialChars.source, fE)), Cs
      }
    });

    function XE() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [wE.of(ss), AE || (AE = mC.fromClass(class {
        constructor(ss) {
          this.view = ss, this.Nk = bs.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(ss.state.facet(wE)), this.Nk = this.decorator.createDeco(ss)
        }
        makeDecorator(ss) {
          return new qE({
            regexp: ss.specialChars,
            decoration: (Cs, ts, os) => {
              let {
                doc: Es
              } = ts.state, Ps = (0, ks.L)(Cs[0], 0);
              if (9 == Ps) {
                let ss = Es.lineAt(os),
                  Cs = ts.state.tabSize,
                  Ps = (0, ks.V)(ss.text, Cs, os - ss.from);
                return bs.replace({
                  widget: new uE((Cs - Ps % Cs) * this.view.defaultCharacterWidth / this.view.scaleX)
                })
              }
              return this.decorationCache[Ps] || (this.decorationCache[Ps] = bs.replace({
                widget: new SE(ss, Ps)
              }))
            },
            boundary: ss.replaceTabs ? void 0 : /[^]/
          })
        }
        update(ss) {
          let Cs = ss.state.facet(wE);
          ss.startState.facet(wE) != Cs ? (this.decorator = this.makeDecorator(Cs), this.Nk = this.decorator.createDeco(ss.view)) : this.Nk = this.decorator.updateDeco(ss, this.Nk)
        }
      }, {
        Nk: ss => ss.Nk
      }))]
    }
    let AE = null;
    class SE extends Fs {
      constructor(ss, Cs) {
        super(), this.options = ss, this.code = Cs
      }
      eq(ss) {
        return ss.code == this.code
      }
      toDOM(ss) {
        let Cs = function(ss) {
            return ss >= 32 ? "\u2022" : 10 == ss ? "\u2424" : String.fromCharCode(9216 + ss)
          }(this.code),
          ts = ss.state.phrase("Control character") + " " + (TE[this.code] || "0x" + this.code.toString(16)),
          ks = this.options.render && this.options.render(this.code, ts, Cs);
        if (ks) return ks;
        let os = document.createElement("span");
        return os.textContent = Cs, os.title = ts, os.setAttribute("aria-label", ts), os.className = "cm-specialChar", os
      }
      ignoreEvent() {
        return !1
      }
    }
    class uE extends Fs {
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

    function nE() {
      return lE
    }
    const vE = bs.line({
        class: "cm-activeLine"
      }),
      lE = mC.fromClass(class {
        constructor(ss) {
          this.Nk = this.getDeco(ss)
        }
        update(ss) {
          (ss.docChanged || ss.selectionSet) && (this.Nk = this.getDeco(ss.view))
        }
        getDeco(ss) {
          let Cs = -1,
            ts = [];
          for (let ks of ss.state.selection.LT) {
            let os = ss.lineBlockAt(ks.head);
            os.from > Cs && (ts.push(vE.range(os.from)), Cs = os.from)
          }
          return bs.set(ts)
        }
      }, {
        Nk: ss => ss.Nk
      });
    class VE extends Fs {
      constructor(ss) {
        super(), this.content = ss
      }
      toDOM(ss) {
        let Cs = document.createElement("span");
        return Cs.className = "cm-placeholder", Cs.style.pointerEvents = "none", Cs.appendChild("string" == typeof this.content ? document.createTextNode(this.content) : "function" == typeof this.content ? this.content(ss) : this.content.cloneNode(!0)), Cs.setAttribute("aria-hidden", "true"), Cs
      }
      coordsAt(ss) {
        let Cs = ss.firstChild ? rs(ss.firstChild) : [];
        if (!Cs.length) return null;
        let ts = window.getComputedStyle(ss.parentNode),
          ks = es(Cs[0], "rtl" != ts.direction),
          os = parseInt(ts.lineHeight);
        return ks.bottom - ks.top > 1.5 * os ? {
          left: ks.left,
          right: ks.right,
          top: ks.top,
          bottom: ks.top + os
        } : ks
      }
      ignoreEvent() {
        return !1
      }
    }

    function GE(ss) {
      let Cs = mC.fromClass(class {
        constructor(Cs) {
          this.view = Cs, this.placeholder = ss ? bs.set([bs.widget({
            widget: new VE(ss),
            side: 1
          }).range(0)]) : bs.none
        }
        get Nk() {
          return this.view.state.doc.length ? bs.none : this.placeholder
        }
      }, {
        Nk: ss => ss.Nk
      });
      return "string" == typeof ss ? [Cs, Bo.contentAttributes.of({
        "aria-placeholder": ss
      })] : Cs
    }
    const aE = 2e3;

    function FE(ss, Cs) {
      let ts = ss.posAtCoords({
          x: Cs.clientX,
          y: Cs.clientY
        }, !1),
        os = ss.state.doc.lineAt(ts),
        Es = ts - os.from,
        Ps = Es > aE ? -1 : Es == os.length ? function(ss, Cs) {
          let ts = ss.coordsAtPos(ss.viewport.from);
          return ts ? Math.round(Math.abs((ts.left - Cs) / ss.defaultCharacterWidth)) : -1
        }(ss, Cs.clientX) : (0, ks.V)(os.text, ss.state.tabSize, ts - os.from);
      return {
        line: os.number,
        col: Ps,
        off: Es
      }
    }

    function BE(ss, Cs) {
      let ts = FE(ss, Cs),
        os = ss.state.selection;
      return ts ? {
        update(ss) {
          if (ss.docChanged) {
            let Cs = ss.changes.mapPos(ss.startState.doc.line(ts.line).from),
              ks = ss.state.doc.lineAt(Cs);
            ts = {
              line: ks.number,
              col: ts.col,
              off: Math.min(ts.off, ks.length)
            }, os = os.map(ss.changes)
          }
        },
        get(Cs, Es, Ps) {
          let Os = FE(ss, Cs);
          if (!Os) return os;
          let zs = function(ss, Cs, ts) {
            let os = Math.min(Cs.line, ts.line),
              Es = Math.max(Cs.line, ts.line),
              Ps = [];
            if (Cs.off > aE || ts.off > aE || Cs.col < 0 || ts.col < 0) {
              let Os = Math.min(Cs.off, ts.off),
                zs = Math.max(Cs.off, ts.off);
              for (let Cs = os; Cs <= Es; Cs++) {
                let ts = ss.doc.line(Cs);
                ts.length <= zs && Ps.push(ks.j.range(ts.from + Os, ts.to + zs))
              }
            } else {
              let Os = Math.min(Cs.col, ts.col),
                zs = Math.max(Cs.col, ts.col);
              for (let Cs = os; Cs <= Es; Cs++) {
                let ts = ss.doc.line(Cs),
                  os = (0, ks.$)(ts.text, Os, ss.tabSize, !0);
                if (os < 0) Ps.push(ks.j.cursor(ts.to));
                else {
                  let Cs = (0, ks.$)(ts.text, zs, ss.tabSize);
                  Ps.push(ks.j.range(ts.from + os, ts.from + Cs))
                }
              }
            }
            return Ps
          }(ss.state, ts, Os);
          return zs.length ? Ps ? ks.j.create(zs.concat(os.LT)) : ks.j.create(zs) : os
        }
      } : null
    }

    function bE(ss) {
      let Cs = (null === ss || void 0 === ss ? void 0 : ss.eventFilter) || (ss => ss.altKey && 0 == ss.button);
      return Bo.mouseSelectionStyle.of(((ss, ts) => Cs(ts) ? BE(ss, ts) : null))
    }
    const cE = {
        Alt: [18, ss => !!ss.altKey],
        Control: [17, ss => !!ss.ctrlKey],
        Shift: [16, ss => !!ss.shiftKey],
        Meta: [91, ss => !!ss.metaKey]
      },
      KE = {
        style: "cursor: crosshair"
      };

    function RE() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        [Cs, ts] = cE[ss.key || "Alt"],
        ks = mC.fromClass(class {
          constructor(ss) {
            this.view = ss, this.isDown = !1
          }
          set(ss) {
            this.isDown != ss && (this.isDown = ss, this.view.update([]))
          }
        }, {
          eventObservers: {
            keydown(ss) {
              this.set(ss.keyCode == Cs || ts(ss))
            },
            keyup(ss) {
              ss.keyCode != Cs && ts(ss) || this.set(!1)
            },
            mousemove(ss) {
              this.set(ts(ss))
            }
          }
        });
      return [ks, Bo.contentAttributes.of((ss => {
        var Cs;
        return (null === (Cs = ss.plugin(ks)) || void 0 === Cs ? void 0 : Cs.isDown) ? KE : null
      }))]
    }
    const LE = "-10000px";
    class gE {
      constructor(ss, Cs, ts, ks) {
        this.facet = Cs, this.createTooltipView = ts, this.removeTooltipView = ks, this.input = ss.state.facet(Cs), this.tooltips = this.input.filter((ss => ss));
        let os = null;
        this.tooltipViews = this.tooltips.map((ss => os = ts(ss, os)))
      }
      update(ss, Cs) {
        var ts;
        let ks = ss.state.facet(this.facet),
          os = ks.filter((ss => ss));
        if (ks === this.input) {
          for (let Cs of this.tooltipViews) Cs.update && Cs.update(ss);
          return !1
        }
        let Es = [],
          Ps = Cs ? [] : null;
        for (let Os = 0; Os < os.length; Os++) {
          let ts = os[Os],
            ks = -1;
          if (ts) {
            for (let ss = 0; ss < this.tooltips.length; ss++) {
              let Cs = this.tooltips[ss];
              Cs && Cs.create == ts.create && (ks = ss)
            }
            if (ks < 0) Es[Os] = this.createTooltipView(ts, Os ? Es[Os - 1] : null), Ps && (Ps[Os] = !!ts.above);
            else {
              let ts = Es[Os] = this.tooltipViews[ks];
              Ps && (Ps[Os] = Cs[ks]), ts.update && ts.update(ss)
            }
          }
        }
        for (let Os of this.tooltipViews) Es.indexOf(Os) < 0 && (this.removeTooltipView(Os), null === (ts = Os.destroy) || void 0 === ts || ts.call(Os));
        return Cs && (Ps.forEach(((ss, ts) => Cs[ts] = ss)), Cs.length = Ps.length), this.input = ks, this.tooltips = os, this.tooltipViews = Es, !0
      }
    }

    function UE(ss) {
      let Cs = ss.dom.ownerDocument.documentElement;
      return {
        top: 0,
        left: 0,
        bottom: Cs.clientHeight,
        right: Cs.clientWidth
      }
    }
    const yE = ks.q.define({
        combine: ss => {
          var Cs, ts, ks;
          return {
            position: ns.ios ? "absolute" : (null === (Cs = ss.find((ss => ss.position))) || void 0 === Cs ? void 0 : Cs.position) || "fixed",
            parent: (null === (ts = ss.find((ss => ss.parent))) || void 0 === ts ? void 0 : ts.parent) || null,
            tooltipSpace: (null === (ks = ss.find((ss => ss.tooltipSpace))) || void 0 === ks ? void 0 : ks.tooltipSpace) || UE
          }
        }
      }),
      WE = new WeakMap,
      iE = mC.fromClass(class {
        constructor(ss) {
          this.view = ss, this.above = [], this.inView = !0, this.madeAbsolute = !1, this.lastTransaction = 0, this.measureTimeout = -1;
          let Cs = ss.state.facet(yE);
          this.position = Cs.position, this.parent = Cs.parent, this.classes = ss.themeClasses, this.createContainer(), this.measureReq = {
            read: this.readMeasure.bind(this),
            write: this.writeMeasure.bind(this),
            key: this
          }, this.resizeObserver = "function" == typeof ResizeObserver ? new ResizeObserver((() => this.measureSoon())) : null, this.manager = new gE(ss, JE, ((ss, Cs) => this.createTooltip(ss, Cs)), (ss => {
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
          let Cs = this.manager.update(ss, this.above);
          Cs && this.observeIntersection();
          let ts = Cs || ss.geometryChanged,
            ks = ss.state.facet(yE);
          if (ks.position != this.position && !this.madeAbsolute) {
            this.position = ks.position;
            for (let ss of this.manager.tooltipViews) ss.dom.style.position = this.position;
            ts = !0
          }
          if (ks.parent != this.parent) {
            this.parent && this.container.remove(), this.parent = ks.parent, this.createContainer();
            for (let ss of this.manager.tooltipViews) this.container.appendChild(ss.dom);
            ts = !0
          } else this.parent && this.view.themeClasses != this.classes && (this.classes = this.container.className = this.view.themeClasses);
          ts && this.maybeMeasure()
        }
        createTooltip(ss, Cs) {
          let ts = ss.create(this.view),
            ks = Cs ? Cs.dom : null;
          if (ts.dom.classList.add("cm-tooltip"), ss.arrow && !ts.dom.querySelector(".cm-tooltip > .cm-tooltip-arrow")) {
            let ss = document.createElement("div");
            ss.className = "cm-tooltip-arrow", ts.dom.appendChild(ss)
          }
          return ts.dom.style.position = this.position, ts.dom.style.top = LE, ts.dom.style.left = "0px", this.container.insertBefore(ts.dom, ks), ts.mount && ts.mount(this.view), this.resizeObserver && this.resizeObserver.observe(ts.dom), ts
        }
        destroy() {
          var ss, Cs, ts;
          this.view.win.removeEventListener("resize", this.measureSoon);
          for (let ks of this.manager.tooltipViews) ks.dom.remove(), null === (ss = ks.destroy) || void 0 === ss || ss.call(ks);
          this.parent && this.container.remove(), null === (Cs = this.resizeObserver) || void 0 === Cs || Cs.disconnect(), null === (ts = this.intersectionObserver) || void 0 === ts || ts.disconnect(), clearTimeout(this.measureTimeout)
        }
        readMeasure() {
          let ss = 1,
            Cs = 1,
            ts = !1;
          if ("fixed" == this.position && this.manager.tooltipViews.length) {
            let {
              dom: ss
            } = this.manager.tooltipViews[0];
            if (ns.safari) {
              let Cs = ss.getBoundingClientRect();
              ts = Math.abs(Cs.top + 1e4) > 1 || Math.abs(Cs.left) > 1
            } else ts = !!ss.offsetParent && ss.offsetParent != this.container.ownerDocument.body
          }
          if (ts || "absolute" == this.position)
            if (this.parent) {
              let ts = this.parent.getBoundingClientRect();
              ts.width && ts.height && (ss = ts.width / this.parent.offsetWidth, Cs = ts.height / this.parent.offsetHeight)
            } else({
              scaleX: ss,
              scaleY: Cs
            } = this.view.viewState);
          let ks = this.view.scrollDOM.getBoundingClientRect(),
            os = ht(this.view);
          return {
            visible: {
              left: ks.left + os.left,
              top: ks.top + os.top,
              right: ks.right - os.right,
              bottom: ks.bottom - os.bottom
            },
            parent: this.parent ? this.container.getBoundingClientRect() : this.view.dom.getBoundingClientRect(),
            pos: this.manager.tooltips.map(((ss, Cs) => {
              let ts = this.manager.tooltipViews[Cs];
              return ts.getCoords ? ts.getCoords(ss.pos) : this.view.coordsAtPos(ss.pos)
            })),
            size: this.manager.tooltipViews.map((ss => {
              let {
                dom: Cs
              } = ss;
              return Cs.getBoundingClientRect()
            })),
            space: this.view.state.facet(yE).tooltipSpace(this.view),
            scaleX: ss,
            scaleY: Cs,
            makeAbsolute: ts
          }
        }
        writeMeasure(ss) {
          var Cs;
          if (ss.makeAbsolute) {
            this.madeAbsolute = !0, this.position = "absolute";
            for (let ss of this.manager.tooltipViews) ss.dom.style.position = "absolute"
          }
          let {
            visible: ts,
            space: ks,
            scaleX: os,
            scaleY: Es
          } = ss, Ps = [];
          for (let Os = 0; Os < this.manager.tooltips.length; Os++) {
            let zs = this.manager.tooltips[Os],
              hs = this.manager.tooltipViews[Os],
              {
                dom: ps
              } = hs,
              xs = ss.pos[Os],
              Ds = ss.size[Os];
            if (!xs || !1 !== zs.clip && (xs.bottom <= Math.max(ts.top, ks.top) || xs.top >= Math.min(ts.bottom, ks.bottom) || xs.right < Math.max(ts.left, ks.left) - .1 || xs.left > Math.min(ts.right, ks.right) + .1)) {
              ps.style.top = LE;
              continue
            }
            let qs = zs.arrow ? hs.dom.querySelector(".cm-tooltip-arrow") : null,
              fs = qs ? 7 : 0,
              Hs = Ds.right - Ds.left,
              Ts = null !== (Cs = WE.get(hs)) && void 0 !== Cs ? Cs : Ds.bottom - Ds.top,
              Ms = hs.offset || QE,
              ws = this.view.textDirection == xC.LTR,
              Xs = Ds.width > ks.right - ks.left ? ws ? ks.left : ks.right - Ds.width : ws ? Math.max(ks.left, Math.min(xs.left - (qs ? 14 : 0) + Ms.x, ks.right - Hs)) : Math.min(Math.max(ks.left, xs.left - Hs + (qs ? 14 : 0) - Ms.x), ks.right - Hs),
              As = this.above[Os];
            !zs.strictSide && (As ? xs.top - Ts - fs - Ms.y < ks.top : xs.bottom + Ts + fs + Ms.y > ks.bottom) && As == ks.bottom - xs.bottom > xs.top - ks.top && (As = this.above[Os] = !As);
            let Ss = (As ? xs.top - ks.top : ks.bottom - xs.bottom) - fs;
            if (Ss < Ts && !1 !== hs.resize) {
              if (Ss < this.view.defaultLineHeight) {
                ps.style.top = LE;
                continue
              }
              WE.set(hs, Ts), ps.style.height = (Ts = Ss) / Es + "px"
            } else ps.style.height && (ps.style.height = "");
            let us = As ? xs.top - Ts - fs - Ms.y : xs.bottom + fs + Ms.y,
              ns = Xs + Hs;
            if (!0 !== hs.overlap)
              for (let ss of Ps) ss.left < ns && ss.right > Xs && ss.top < us + Ts && ss.bottom > us && (us = As ? ss.top - Ts - 2 - fs : ss.bottom + fs + 2);
            if ("absolute" == this.position ? (ps.style.top = (us - ss.parent.top) / Es + "px", rE(ps, (Xs - ss.parent.left) / os)) : (ps.style.top = us / Es + "px", rE(ps, Xs / os)), qs) {
              let ss = xs.left + (ws ? Ms.x : -Ms.x) - (Xs + 14 - 7);
              qs.style.left = ss / os + "px"
            }!0 !== hs.overlap && Ps.push({
              left: Xs,
              top: us,
              right: ns,
              bottom: us + Ts
            }), ps.classList.toggle("cm-tooltip-above", As), ps.classList.toggle("cm-tooltip-below", !As), hs.positioned && hs.positioned(ss.space)
          }
        }
        maybeMeasure() {
          if (this.manager.tooltips.length && (this.view.inView && this.view.requestMeasure(this.measureReq), this.inView != this.view.inView && (this.inView = this.view.inView, !this.inView)))
            for (let ss of this.manager.tooltipViews) ss.dom.style.top = LE
        }
      }, {
        eventObservers: {
          scroll() {
            this.maybeMeasure()
          }
        }
      });

    function rE(ss, Cs) {
      let ts = parseInt(ss.style.left, 10);
      (isNaN(ts) || Math.abs(Cs - ts) > 1) && (ss.style.left = Cs + "px")
    }
    const ZE = Bo.baseTheme({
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
      QE = {
        x: 0,
        y: 0
      },
      JE = ks.q.define({
        enables: [iE, ZE]
      }),
      IE = ks.q.define({
        combine: ss => ss.reduce(((ss, Cs) => ss.concat(Cs)), [])
      });
    class YE {
      static create(ss) {
        return new YE(ss)
      }
      constructor(ss) {
        this.view = ss, this.mounted = !1, this.dom = document.createElement("div"), this.dom.classList.add("cm-tooltip-hover"), this.manager = new gE(ss, IE, ((ss, Cs) => this.createHostedView(ss, Cs)), (ss => ss.dom.remove()))
      }
      createHostedView(ss, Cs) {
        let ts = ss.create(this.view);
        return ts.dom.classList.add("cm-tooltip-section"), this.dom.insertBefore(ts.dom, Cs ? Cs.dom.nextSibling : this.dom.firstChild), this.mounted && ts.mount && ts.mount(this.view), ts
      }
      mount(ss) {
        for (let Cs of this.manager.tooltipViews) Cs.mount && Cs.mount(ss);
        this.mounted = !0
      }
      positioned(ss) {
        for (let Cs of this.manager.tooltipViews) Cs.positioned && Cs.positioned(ss)
      }
      update(ss) {
        this.manager.update(ss)
      }
      destroy() {
        var ss;
        for (let Cs of this.manager.tooltipViews) null === (ss = Cs.destroy) || void 0 === ss || ss.call(Cs)
      }
      passProp(ss) {
        let Cs;
        for (let ts of this.manager.tooltipViews) {
          let ks = ts[ss];
          if (void 0 !== ks)
            if (void 0 === Cs) Cs = ks;
            else if (Cs !== ks) return
        }
        return Cs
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
    const dE = JE.compute([IE], (ss => {
      let Cs = ss.facet(IE);
      return 0 === Cs.length ? null : {
        pos: Math.min(...Cs.map((ss => ss.pos))),
        end: Math.max(...Cs.map((ss => {
          var Cs;
          return null !== (Cs = ss.end) && void 0 !== Cs ? Cs : ss.pos
        }))),
        create: YE.create,
        above: Cs[0].above,
        arrow: Cs.some((ss => ss.arrow))
      }
    }));
    class eE {
      constructor(ss, Cs, ts, ks, os) {
        this.view = ss, this.source = Cs, this.field = ts, this.setHover = ks, this.hoverTime = os, this.hoverTimeout = -1, this.restartTimeout = -1, this.pending = null, this.lastMove = {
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
          lastMove: Cs
        } = this, ts = ss.docView.tile.nearest(Cs.target);
        if (!ts) return;
        let ks, os = 1;
        if (ts.isWidget()) ks = ts.posAtStart;
        else {
          if (ks = ss.posAtCoords(Cs), null == ks) return;
          let ts = ss.coordsAtPos(ks);
          if (!ts || Cs.y < ts.top || Cs.y > ts.bottom || Cs.x < ts.left - ss.defaultCharacterWidth || Cs.x > ts.right + ss.defaultCharacterWidth) return;
          let Es = ss.bidiSpans(ss.state.doc.lineAt(ks)).find((ss => ss.from <= ks && ss.to >= ks)),
            Ps = Es && Es.dir == xC.RTL ? -1 : 1;
          os = Cs.x < ts.left ? -Ps : Ps
        }
        let Es = this.source(ss, ks, os);
        if (null === Es || void 0 === Es ? void 0 : Es.then) {
          let Cs = this.pending = {
            pos: ks
          };
          Es.then((ts => {
            this.pending == Cs && (this.pending = null, !ts || Array.isArray(ts) && !ts.length || ss.dispatch({
              effects: this.setHover.of(Array.isArray(ts) ? ts : [ts])
            }))
          }), (Cs => YC(ss.state, Cs, "hover tooltip")))
        } else !Es || Array.isArray(Es) && !Es.length || ss.dispatch({
          effects: this.setHover.of(Array.isArray(Es) ? Es : [Es])
        })
      }
      get tooltip() {
        let ss = this.view.plugin(iE),
          Cs = ss ? ss.manager.tooltips.findIndex((ss => ss.create == YE.create)) : -1;
        return Cs > -1 ? ss.manager.tooltipViews[Cs] : null
      }
      mousemove(ss) {
        var Cs, ts;
        this.lastMove = {
          x: ss.clientX,
          y: ss.clientY,
          target: ss.target,
          time: Date.now()
        }, this.hoverTimeout < 0 && (this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime));
        let {
          active: ks,
          tooltip: os
        } = this;
        if (ks.length && os && ! function(ss, Cs) {
            let ts, {
              left: ks,
              right: os,
              top: Es,
              bottom: Ps
            } = ss.getBoundingClientRect();
            if (ts = ss.querySelector(".cm-tooltip-arrow")) {
              let ss = ts.getBoundingClientRect();
              Es = Math.min(ss.top, Es), Ps = Math.max(ss.bottom, Ps)
            }
            return Cs.clientX >= ks - NE && Cs.clientX <= os + NE && Cs.clientY >= Es - NE && Cs.clientY <= Ps + NE
          }(os.dom, ss) || this.pending) {
          let {
            pos: os
          } = ks[0] || this.pending, Es = null !== (ts = null === (Cs = ks[0]) || void 0 === Cs ? void 0 : Cs.end) && void 0 !== ts ? ts : os;
          (os == Es ? this.view.posAtCoords(this.lastMove) == os : function(ss, Cs, ts, ks, os) {
            let Es = ss.scrollDOM.getBoundingClientRect(),
              Ps = ss.documentTop + ss.documentPadding.top + ss.contentHeight;
            if (Es.left > ks || Es.right < ks || Es.top > os || Math.min(Es.bottom, Ps) < os) return !1;
            let Os = ss.posAtCoords({
              x: ks,
              y: os
            }, !1);
            return Os >= Cs && Os <= ts
          }(this.view, os, Es, ss.clientX, ss.clientY)) || (this.view.dispatch({
            effects: this.setHover.of([])
          }), this.pending = null)
        }
      }
      mouseleave(ss) {
        clearTimeout(this.hoverTimeout), this.hoverTimeout = -1;
        let {
          active: Cs
        } = this;
        if (Cs.length) {
          let {
            tooltip: Cs
          } = this;
          Cs && Cs.dom.contains(ss.relatedTarget) ? this.watchTooltipLeave(Cs.dom) : this.view.dispatch({
            effects: this.setHover.of([])
          })
        }
      }
      watchTooltipLeave(ss) {
        let Cs = ts => {
          ss.removeEventListener("mouseleave", Cs), this.active.length && !this.view.dom.contains(ts.relatedTarget) && this.view.dispatch({
            effects: this.setHover.of([])
          })
        };
        ss.addEventListener("mouseleave", Cs)
      }
      destroy() {
        clearTimeout(this.hoverTimeout), clearTimeout(this.restartTimeout), this.view.dom.removeEventListener("mouseleave", this.mouseleave), this.view.dom.removeEventListener("mousemove", this.mousemove)
      }
    }
    const NE = 4;

    function mE(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        ts = ks.C.define(),
        os = ks.D.define({
          create: () => [],
          update(ss, os) {
            if (ss.length && (Cs.hideOnChange && (os.docChanged || os.selection) ? ss = [] : Cs.hideOn && (ss = ss.filter((ss => !Cs.hideOn(os, ss)))), os.docChanged)) {
              let Cs = [];
              for (let ts of ss) {
                let ss = os.changes.mapPos(ts.pos, -1, ks.s.TrackDel);
                if (null != ss) {
                  let ks = Object.assign(Object.create(null), ts);
                  ks.pos = ss, null != ks.end && (ks.end = os.changes.mapPos(ks.end)), Cs.push(ks)
                }
              }
              ss = Cs
            }
            for (let Cs of os.effects) Cs.is(ts) && (ss = Cs.value), Cs.is(sP) && (ss = []);
            return ss
          },
          provide: ss => IE.from(ss)
        });
      return {
        active: os,
        extension: [os, mC.define((ks => new eE(ks, ss, os, ts, Cs.hoverTime || 300))), dE]
      }
    }

    function jE(ss, Cs) {
      let ts = ss.plugin(iE);
      if (!ts) return null;
      let ks = ts.manager.tooltips.indexOf(Cs);
      return ks < 0 ? null : ts.manager.tooltipViews[ks]
    }
    const sP = ks.C.define();
    const CP = ks.q.define({
      combine(ss) {
        let Cs, ts;
        for (let ks of ss) Cs = Cs || ks.topContainer, ts = ts || ks.bottomContainer;
        return {
          topContainer: Cs,
          bottomContainer: ts
        }
      }
    });

    function tP(ss, Cs) {
      let ts = ss.plugin(kP),
        ks = ts ? ts.specs.indexOf(Cs) : -1;
      return ks > -1 ? ts.panels[ks] : null
    }
    const kP = mC.fromClass(class {
      constructor(ss) {
        this.input = ss.state.facet(PP), this.specs = this.input.filter((ss => ss)), this.panels = this.specs.map((Cs => Cs(ss)));
        let Cs = ss.state.facet(CP);
        this.top = new oP(ss, !0, Cs.topContainer), this.bottom = new oP(ss, !1, Cs.bottomContainer), this.top.sync(this.panels.filter((ss => ss.top))), this.bottom.sync(this.panels.filter((ss => !ss.top)));
        for (let ts of this.panels) ts.dom.classList.add("cm-panel"), ts.mount && ts.mount()
      }
      update(ss) {
        let Cs = ss.state.facet(CP);
        this.top.container != Cs.topContainer && (this.top.sync([]), this.top = new oP(ss.view, !0, Cs.topContainer)), this.bottom.container != Cs.bottomContainer && (this.bottom.sync([]), this.bottom = new oP(ss.view, !1, Cs.bottomContainer)), this.top.syncClasses(), this.bottom.syncClasses();
        let ts = ss.state.facet(PP);
        if (ts != this.input) {
          let Cs = ts.filter((ss => ss)),
            ks = [],
            os = [],
            Es = [],
            Ps = [];
          for (let ts of Cs) {
            let Cs, Os = this.specs.indexOf(ts);
            Os < 0 ? (Cs = ts(ss.view), Ps.push(Cs)) : (Cs = this.panels[Os], Cs.update && Cs.update(ss)), ks.push(Cs), (Cs.top ? os : Es).push(Cs)
          }
          this.specs = Cs, this.panels = ks, this.top.sync(os), this.bottom.sync(Es);
          for (let ss of Ps) ss.dom.classList.add("cm-panel"), ss.mount && ss.mount()
        } else
          for (let ks of this.panels) ks.update && ks.update(ss)
      }
      destroy() {
        this.top.sync([]), this.bottom.sync([])
      }
    }, {
      provide: ss => Bo.scrollMargins.of((Cs => {
        let ts = Cs.plugin(ss);
        return ts && {
          top: ts.top.scrollMargin(),
          bottom: ts.bottom.scrollMargin()
        }
      }))
    });
    class oP {
      constructor(ss, Cs, ts) {
        this.view = ss, this.top = Cs, this.container = ts, this.dom = void 0, this.classes = "", this.panels = [], this.syncClasses()
      }
      sync(ss) {
        for (let Cs of this.panels) Cs.destroy && ss.indexOf(Cs) < 0 && Cs.destroy();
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
        for (let Cs of this.panels)
          if (Cs.dom.parentNode == this.dom) {
            for (; ss != Cs.dom;) ss = EP(ss);
            ss = ss.nextSibling
          } else this.dom.insertBefore(Cs.dom, ss);
        for (; ss;) ss = EP(ss)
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

    function EP(ss) {
      let Cs = ss.nextSibling;
      return ss.remove(), Cs
    }
    const PP = ks.q.define({
      enables: kP
    });

    function OP(ss, Cs) {
      let ts, os = new Promise((ss => ts = ss)),
        Es = ss => function(ss, Cs, ts) {
          let ks = Cs.content ? Cs.content(ss, (() => Ps(null))) : null;
          if (!ks) {
            if (ks = (0, xs.d)("form"), Cs.input) {
              let ss = (0, xs.d)("input", Cs.input);
              /^(text|password|number|email|tel|url)$/.test(ss.type) && ss.classList.add("cm-textfield"), ss.name || (ss.name = "input"), ks.appendChild((0, xs.d)("label", (Cs.label || "") + ": ", ss))
            } else ks.appendChild(document.createTextNode(Cs.label || ""));
            ks.appendChild(document.createTextNode(" ")), ks.appendChild((0, xs.d)("button", {
              class: "cm-button",
              type: "submit"
            }, Cs.submitLabel || "OK"))
          }
          let os = "FORM" == ks.nodeName ? [ks] : ks.querySelectorAll("form");
          for (let Os = 0; Os < os.length; Os++) {
            let ss = os[Os];
            ss.addEventListener("keydown", (Cs => {
              27 == Cs.keyCode ? (Cs.preventDefault(), Ps(null)) : 13 == Cs.keyCode && (Cs.preventDefault(), Ps(ss))
            })), ss.addEventListener("submit", (Cs => {
              Cs.preventDefault(), Ps(ss)
            }))
          }
          let Es = (0, xs.d)("div", ks, (0, xs.d)("button", {
            onclick: () => Ps(null),
            "aria-label": ss.state.phrase("close"),
            class: "cm-dialog-close",
            type: "button"
          }, ["\xd7"]));
          Cs.class && (Es.className = Cs.class);

          function Ps(Cs) {
            Es.contains(Es.ownerDocument.activeElement) && ss.focus(), ts(Cs)
          }
          return Es.classList.add("cm-dialog"), {
            dom: Es,
            top: Cs.top,
            mount: () => {
              if (Cs.focus) {
                let ss;
                ss = "string" == typeof Cs.focus ? ks.querySelector(Cs.focus) : ks.querySelector("input") || ks.querySelector("button"), ss && "select" in ss ? ss.select() : ss && "focus" in ss && ss.focus()
              }
            }
          }
        }(ss, Cs, ts);
      ss.state.field(zP, !1) ? ss.dispatch({
        effects: hP.of(Es)
      }) : ss.dispatch({
        effects: ks.C.appendConfig.of(zP.init((() => [Es])))
      });
      let Ps = pP.of(Es);
      return {
        close: Ps,
        result: os.then((Cs => ((ss.win.queueMicrotask || (Cs => ss.win.setTimeout(Cs, 10)))((() => {
          ss.state.field(zP).indexOf(Es) > -1 && ss.dispatch({
            effects: Ps
          })
        })), Cs)))
      }
    }
    const zP = ks.D.define({
        create: () => [],
        update(ss, Cs) {
          for (let ts of Cs.effects) ts.is(hP) ? ss = [ts.value].concat(ss) : ts.is(pP) && (ss = ss.filter((ss => ss != ts.value)));
          return ss
        },
        provide: ss => PP.computeN([ss], (Cs => Cs.field(ss)))
      }),
      hP = ks.C.define(),
      pP = ks.C.define();
    class xP extends ks.z {
      compare(ss) {
        return this == ss || this.constructor == ss.constructor && this.eq(ss)
      }
      eq(ss) {
        return !1
      }
      destroy(ss) {}
    }
    xP.prototype.elementClass = "", xP.prototype.toDOM = void 0, xP.prototype.mapMode = ks.s.TrackBefore, xP.prototype.startSide = xP.prototype.endSide = -1, xP.prototype.point = !0;
    const DP = ks.q.define(),
      qP = ks.q.define(),
      fP = {
        class: "",
        renderEmptyElements: !1,
        elementStyle: "",
        markers: () => ks.y.empty,
        lineMarker: () => null,
        widgetMarker: () => null,
        lineMarkerChange: null,
        initialSpacer: null,
        updateSpacer: null,
        domEventHandlers: {},
        side: "before"
      },
      HP = ks.q.define();

    function TP(ss) {
      return [wP(), HP.of({
        ...fP,
        ...ss
      })]
    }
    const MP = ks.q.define({
      combine: ss => ss.some((ss => ss))
    });

    function wP(ss) {
      let Cs = [XP];
      return ss && !1 === ss.fixed && Cs.push(MP.of(!0)), Cs
    }
    const XP = mC.fromClass(class {
      constructor(ss) {
        this.view = ss, this.domAfter = null, this.prevViewport = ss.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.gutters = ss.state.facet(HP).map((Cs => new nP(ss, Cs))), this.fixed = !ss.state.facet(MP);
        for (let Cs of this.gutters) "after" == Cs.config.side ? this.getDOMAfter().appendChild(Cs.dom) : this.dom.appendChild(Cs.dom);
        this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), ss.scrollDOM.insertBefore(this.dom, ss.contentDOM)
      }
      getDOMAfter() {
        return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domAfter.style.position = this.fixed ? "sticky" : "", this.view.scrollDOM.appendChild(this.domAfter)), this.domAfter
      }
      update(ss) {
        if (this.updateGutters(ss)) {
          let Cs = this.prevViewport,
            ts = ss.view.viewport,
            ks = Math.min(Cs.to, ts.to) - Math.max(Cs.from, ts.from);
          this.syncGutters(ks < .8 * (ts.to - ts.from))
        }
        if (ss.geometryChanged) {
          let ss = this.view.contentHeight / this.view.scaleY + "px";
          this.dom.style.minHeight = ss, this.domAfter && (this.domAfter.style.minHeight = ss)
        }
        this.view.state.facet(MP) != !this.fixed && (this.fixed = !this.fixed, this.dom.style.position = this.fixed ? "sticky" : "", this.domAfter && (this.domAfter.style.position = this.fixed ? "sticky" : "")), this.prevViewport = ss.view.viewport
      }
      syncGutters(ss) {
        let Cs = this.dom.nextSibling;
        ss && (this.dom.remove(), this.domAfter && this.domAfter.remove());
        let ts = ks.y.iter(this.view.state.facet(DP), this.view.viewport.from),
          os = [],
          Es = this.gutters.map((ss => new uP(ss, this.view.viewport, -this.view.documentPadding.top)));
        for (let ks of this.view.viewportLineBlocks)
          if (os.length && (os = []), Array.isArray(ks.type)) {
            let ss = !0;
            for (let Cs of ks.type)
              if (Cs.type == Bs.Text && ss) {
                SP(ts, os, Cs.from);
                for (let ss of Es) ss.line(this.view, Cs, os);
                ss = !1
              } else if (Cs.widget)
              for (let ss of Es) ss.widget(this.view, Cs)
          } else if (ks.type == Bs.Text) {
          SP(ts, os, ks.from);
          for (let ss of Es) ss.line(this.view, ks, os)
        } else if (ks.widget)
          for (let ss of Es) ss.widget(this.view, ks);
        for (let ks of Es) ks.finish();
        ss && (this.view.scrollDOM.insertBefore(this.dom, Cs), this.domAfter && this.view.scrollDOM.appendChild(this.domAfter))
      }
      updateGutters(ss) {
        let Cs = ss.startState.facet(HP),
          ts = ss.state.facet(HP),
          os = ss.docChanged || ss.heightChanged || ss.viewportChanged || !ks.y.eq(ss.startState.facet(DP), ss.state.facet(DP), ss.view.viewport.from, ss.view.viewport.to);
        if (Cs == ts)
          for (let ks of this.gutters) ks.update(ss) && (os = !0);
        else {
          os = !0;
          let ks = [];
          for (let os of ts) {
            let ts = Cs.indexOf(os);
            ts < 0 ? ks.push(new nP(this.view, os)) : (this.gutters[ts].update(ss), ks.push(this.gutters[ts]))
          }
          for (let ss of this.gutters) ss.dom.remove(), ks.indexOf(ss) < 0 && ss.destroy();
          for (let ss of ks) "after" == ss.config.side ? this.getDOMAfter().appendChild(ss.dom) : this.dom.appendChild(ss.dom);
          this.gutters = ks
        }
        return os
      }
      destroy() {
        for (let ss of this.gutters) ss.destroy();
        this.dom.remove(), this.domAfter && this.domAfter.remove()
      }
    }, {
      provide: ss => Bo.scrollMargins.of((Cs => {
        let ts = Cs.plugin(ss);
        if (!ts || 0 == ts.gutters.length || !ts.fixed) return null;
        let ks = ts.dom.offsetWidth * Cs.scaleX,
          os = ts.domAfter ? ts.domAfter.offsetWidth * Cs.scaleX : 0;
        return Cs.textDirection == xC.LTR ? {
          left: ks,
          right: os
        } : {
          right: ks,
          left: os
        }
      }))
    });

    function AP(ss) {
      return Array.isArray(ss) ? ss : [ss]
    }

    function SP(ss, Cs, ts) {
      for (; ss.value && ss.from <= ts;) ss.from == ts && Cs.push(ss.value), ss.next()
    }
    class uP {
      constructor(ss, Cs, ts) {
        this.gutter = ss, this.height = ts, this.i = 0, this.cursor = ks.y.iter(ss.markers, Cs.from)
      }
      addElement(ss, Cs, ts) {
        let {
          gutter: ks
        } = this, os = (Cs.top - this.height) / ss.scaleY, Es = Cs.height / ss.scaleY;
        if (this.i == ks.elements.length) {
          let Cs = new vP(ss, Es, os, ts);
          ks.elements.push(Cs), ks.dom.appendChild(Cs.dom)
        } else ks.elements[this.i].update(ss, Es, os, ts);
        this.height = Cs.bottom, this.i++
      }
      line(ss, Cs, ts) {
        let ks = [];
        SP(this.cursor, ks, Cs.from), ts.length && (ks = ks.concat(ts));
        let os = this.gutter.config.lineMarker(ss, Cs, ks);
        os && ks.unshift(os);
        let Es = this.gutter;
        (0 != ks.length || Es.config.renderEmptyElements) && this.addElement(ss, Cs, ks)
      }
      widget(ss, Cs) {
        let ts = this.gutter.config.widgetMarker(ss, Cs.widget, Cs),
          ks = ts ? [ts] : null;
        for (let os of ss.state.facet(qP)) {
          let ts = os(ss, Cs.widget, Cs);
          ts && (ks || (ks = [])).push(ts)
        }
        ks && this.addElement(ss, Cs, ks)
      }
      finish() {
        let ss = this.gutter;
        for (; ss.elements.length > this.i;) {
          let Cs = ss.elements.pop();
          ss.dom.removeChild(Cs.dom), Cs.destroy()
        }
      }
    }
    class nP {
      constructor(ss, Cs) {
        this.view = ss, this.config = Cs, this.elements = [], this.spacer = null, this.dom = document.createElement("div"), this.dom.className = "cm-gutter" + (this.config.class ? " " + this.config.class : "");
        for (let ts in Cs.domEventHandlers) this.dom.addEventListener(ts, (ks => {
          let os, Es = ks.target;
          if (Es != this.dom && this.dom.contains(Es)) {
            for (; Es.parentNode != this.dom;) Es = Es.parentNode;
            let ss = Es.getBoundingClientRect();
            os = (ss.top + ss.bottom) / 2
          } else os = ks.clientY;
          let Ps = ss.lineBlockAtHeight(os - ss.documentTop);
          Cs.domEventHandlers[ts](ss, Ps, ks) && ks.preventDefault()
        }));
        this.markers = AP(Cs.markers(ss)), Cs.initialSpacer && (this.spacer = new vP(ss, 0, 0, [Cs.initialSpacer(ss)]), this.dom.appendChild(this.spacer.dom), this.spacer.dom.style.cssText += "visibility: hidden; pointer-events: none")
      }
      update(ss) {
        let Cs = this.markers;
        if (this.markers = AP(this.config.markers(ss.view)), this.spacer && this.config.updateSpacer) {
          let Cs = this.config.updateSpacer(this.spacer.markers[0], ss);
          Cs != this.spacer.markers[0] && this.spacer.update(ss.view, 0, 0, [Cs])
        }
        let ts = ss.view.viewport;
        return !ks.y.eq(this.markers, Cs, ts.from, ts.to) || !!this.config.lineMarkerChange && this.config.lineMarkerChange(ss)
      }
      destroy() {
        for (let ss of this.elements) ss.destroy()
      }
    }
    class vP {
      constructor(ss, Cs, ts, ks) {
        this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement("div"), this.dom.className = "cm-gutterElement", this.update(ss, Cs, ts, ks)
      }
      update(ss, Cs, ts, ks) {
        this.height != Cs && (this.height = Cs, this.dom.style.height = Cs + "px"), this.above != ts && (this.dom.style.marginTop = (this.above = ts) ? ts + "px" : ""),
          function(ss, Cs) {
            if (ss.length != Cs.length) return !1;
            for (let ts = 0; ts < ss.length; ts++)
              if (!ss[ts].compare(Cs[ts])) return !1;
            return !0
          }(this.markers, ks) || this.setMarkers(ss, ks)
      }
      setMarkers(ss, Cs) {
        let ts = "cm-gutterElement",
          ks = this.dom.firstChild;
        for (let os = 0, Es = 0;;) {
          let Ps = Es,
            Os = os < Cs.length ? Cs[os++] : null,
            zs = !1;
          if (Os) {
            let ss = Os.elementClass;
            ss && (ts += " " + ss);
            for (let Cs = Es; Cs < this.markers.length; Cs++)
              if (this.markers[Cs].compare(Os)) {
                Ps = Cs, zs = !0;
                break
              }
          } else Ps = this.markers.length;
          for (; Es < Ps;) {
            let ss = this.markers[Es++];
            if (ss.toDOM) {
              ss.destroy(ks);
              let Cs = ks.nextSibling;
              ks.remove(), ks = Cs
            }
          }
          if (!Os) break;
          Os.toDOM && (zs ? ks = ks.nextSibling : this.dom.insertBefore(Os.toDOM(ss), ks)), zs && Es++
        }
        this.dom.className = ts, this.markers = Cs
      }
      destroy() {
        this.setMarkers(null, [])
      }
    }
    const lP = ks.q.define(),
      VP = ks.q.define(),
      GP = ks.q.define({
        combine: ss => (0, ks.T)(ss, {
          formatNumber: String,
          domEventHandlers: {}
        }, {
          domEventHandlers(ss, Cs) {
            let ts = Object.assign({}, ss);
            for (let ks in Cs) {
              let ss = ts[ks],
                os = Cs[ks];
              ts[ks] = ss ? (Cs, ts, ks) => ss(Cs, ts, ks) || os(Cs, ts, ks) : os
            }
            return ts
          }
        })
      });
    class aP extends xP {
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

    function FP(ss, Cs) {
      return ss.state.facet(GP).formatNumber(Cs, ss.state)
    }
    const BP = HP.compute([GP], (ss => ({
      class: "cm-lineNumbers",
      renderEmptyElements: !1,
      markers: ss => ss.state.facet(lP),
      lineMarker: (ss, Cs, ts) => ts.some((ss => ss.toDOM)) ? null : new aP(FP(ss, ss.state.doc.lineAt(Cs.from).number)),
      widgetMarker: (ss, Cs, ts) => {
        for (let ks of ss.state.facet(VP)) {
          let os = ks(ss, Cs, ts);
          if (os) return os
        }
        return null
      },
      lineMarkerChange: ss => ss.startState.facet(GP) != ss.state.facet(GP),
      initialSpacer: ss => new aP(FP(ss, cP(ss.state.doc.lines))),
      updateSpacer(ss, Cs) {
        let ts = FP(Cs.view, cP(Cs.view.state.doc.lines));
        return ts == ss.number ? ss : new aP(ts)
      },
      domEventHandlers: ss.facet(GP).domEventHandlers,
      side: "before"
    })));

    function bP() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [GP.of(ss), wP(), BP]
    }

    function cP(ss) {
      let Cs = 9;
      for (; Cs < ss;) Cs = 10 * Cs + 9;
      return Cs
    }
    const KP = new class extends xP {
        constructor() {
          super(...arguments), this.elementClass = "cm-activeLineGutter"
        }
      },
      RP = DP.compute(["selection"], (ss => {
        let Cs = [],
          ts = -1;
        for (let ks of ss.selection.LT) {
          let os = ss.doc.lineAt(ks.head).from;
          os > ts && (ts = os, Cs.push(KP.range(os)))
        }
        return ks.y.of(Cs)
      }));

    function LP() {
      return RP
    }
  },
  56062: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => ks,
      f: () => qs,
      i: () => Ps,
      l: () => ps,
      o: () => hs,
      r: () => cs,
      s: () => Rs,
      v: () => Ks,
      x: () => fs
    });
    const ks = 1024;
    let os = 0;
    class Es {
      constructor(ss, Cs) {
        this.from = ss, this.to = Cs
      }
    }
    class Ps {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.id = os++, this.perNode = !!ss.perNode, this.deserialize = ss.deserialize || (() => {
          throw new Error("This node type doesn't define a deserialize function")
        }), this.combine = ss.combine || null
      }
      add(ss) {
        if (this.perNode) throw new RangeError("Can't add per-node props to node types");
        return "function" != typeof ss && (ss = hs.match(ss)), Cs => {
          let ts = ss(Cs);
          return void 0 === ts ? null : [this, ts]
        }
      }
    }
    Ps.closedBy = new Ps({
      deserialize: ss => ss.split(" ")
    }), Ps.openedBy = new Ps({
      deserialize: ss => ss.split(" ")
    }), Ps.group = new Ps({
      deserialize: ss => ss.split(" ")
    }), Ps.isolate = new Ps({
      deserialize: ss => {
        if (ss && "rtl" != ss && "ltr" != ss && "auto" != ss) throw new RangeError("Invalid value for isolate: " + ss);
        return ss || "auto"
      }
    }), Ps.contextHash = new Ps({
      perNode: !0
    }), Ps.lookAhead = new Ps({
      perNode: !0
    }), Ps.mounted = new Ps({
      perNode: !0
    });
    class Os {
      constructor(ss, Cs, ts) {
        let ks = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.tree = ss, this.overlay = Cs, this.parser = ts, this.bracketed = ks
      }
      static get(ss) {
        return ss && ss.props && ss.props[Ps.mounted.id]
      }
    }
    const zs = Object.create(null);
    class hs {
      constructor(ss, Cs, ts) {
        let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.name = ss, this.props = Cs, this.id = ts, this.flags = ks
      }
      static define(ss) {
        let Cs = ss.props && ss.props.length ? Object.create(null) : zs,
          ts = (ss.top ? 1 : 0) | (ss.skipped ? 2 : 0) | (ss.error ? 4 : 0) | (null == ss.name ? 8 : 0),
          ks = new hs(ss.name || "", Cs, ss.id, ts);
        if (ss.props)
          for (let os of ss.props)
            if (Array.isArray(os) || (os = os(ks)), os) {
              if (os[0].perNode) throw new RangeError("Can't store a per-node prop on a node type");
              Cs[os[0].id] = os[1]
            } return ks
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
          let Cs = this.prop(Ps.group);
          return !!Cs && Cs.indexOf(ss) > -1
        }
        return this.id == ss
      }
      static match(ss) {
        let Cs = Object.create(null);
        for (let ts in ss)
          for (let ks of ts.split(" ")) Cs[ks] = ss[ts];
        return ss => {
          for (let ts = ss.prop(Ps.group), ks = -1; ks < (ts ? ts.length : 0); ks++) {
            let os = Cs[ks < 0 ? ss.name : ts[ks]];
            if (os) return os
          }
        }
      }
    }
    hs.none = new hs("", Object.create(null), 0, 8);
    class ps {
      constructor(ss) {
        this.types = ss;
        for (let Cs = 0; Cs < ss.length; Cs++)
          if (ss[Cs].id != Cs) throw new RangeError("Node type ids should correspond to array positions when creating a node set")
      }
      extend() {
        let ss = [];
        for (var Cs = arguments.length, ts = new Array(Cs), ks = 0; ks < Cs; ks++) ts[ks] = arguments[ks];
        for (let os of this.types) {
          let Cs = null;
          for (let ss of ts) {
            let ts = ss(os);
            if (ts) {
              Cs || (Cs = Object.assign({}, os.props));
              let ss = ts[1],
                ks = ts[0];
              ks.combine && ks.id in Cs && (ss = ks.combine(Cs[ks.id], ss)), Cs[ks.id] = ss
            }
          }
          ss.push(Cs ? new hs(os.name, Cs, os.id, os.flags) : os)
        }
        return new ps(ss)
      }
    }
    const xs = new WeakMap,
      Ds = new WeakMap;
    var qs;
    ! function(ss) {
      ss[ss.ExcludeBuffers = 1] = "ExcludeBuffers", ss[ss.IncludeAnonymous = 2] = "IncludeAnonymous", ss[ss.IgnoreMounts = 4] = "IgnoreMounts", ss[ss.IgnoreOverlays = 8] = "IgnoreOverlays", ss[ss.EnterBracketed = 16] = "EnterBracketed"
    }(qs || (qs = {}));
    class fs {
      constructor(ss, Cs, ts, ks, os) {
        if (this.type = ss, this.children = Cs, this.positions = ts, this.length = ks, this.props = null, os && os.length) {
          this.props = Object.create(null);
          for (let [ss, Cs] of os) this.props["number" == typeof ss ? ss : ss.id] = Cs
        }
      }
      toString() {
        let ss = Os.get(this);
        if (ss && !ss.overlay) return ss.tree.toString();
        let Cs = "";
        for (let ts of this.children) {
          let ss = ts.toString();
          ss && (Cs && (Cs += ","), Cs += ss)
        }
        return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (Cs.length ? "(" + Cs + ")" : "") : Cs
      }
      cursor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return new Gs(this.topNode, ss)
      }
      cursorAt(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ts = xs.get(this) || this.topNode,
          ks = new Gs(ts);
        return ks.moveTo(ss, Cs), xs.set(this, ks._tree), ks
      }
      get topNode() {
        return new As(this, 0, 0, null)
      }
      resolve(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ts = ws(xs.get(this) || this.topNode, ss, Cs, !1);
        return xs.set(this, ts), ts
      }
      resolveInner(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ts = ws(Ds.get(this) || this.topNode, ss, Cs, !0);
        return Ds.set(this, ts), ts
      }
      resolveStack(ss) {
        return function(ss, Cs, ts) {
          let ks = ss.resolveInner(Cs, ts),
            os = null;
          for (let Es = ks instanceof As ? ks : ks.context.parent; Es; Es = Es.parent)
            if (Es.index < 0) {
              let ss = Es.parent;
              (os || (os = [ks])).push(ss.resolve(Cs, ts)), Es = ss
            } else {
              let ss = Os.get(Es.tree);
              if (ss && ss.overlay && ss.overlay[0].from <= Cs && ss.overlay[ss.overlay.length - 1].to >= Cs) {
                let Ps = new As(ss.tree, ss.overlay[0].from + Es.from, -1, Es);
                (os || (os = [ks])).push(ws(Ps, Cs, ts, !1))
              }
            } return os ? ls(os) : ks
        }(this, ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0)
      }
      iterate(ss) {
        let {
          enter: Cs,
          leave: ts,
          from: ks = 0,
          to: os = this.length
        } = ss, Es = ss.mode || 0, Ps = (Es & qs.IncludeAnonymous) > 0;
        for (let Os = this.cursor(Es | qs.IncludeAnonymous);;) {
          let ss = !1;
          if (Os.from <= os && Os.to >= ks && (!Ps && Os.type.isAnonymous || !1 !== Cs(Os))) {
            if (Os.firstChild()) continue;
            ss = !0
          }
          for (; ss && ts && (Ps || !Os.type.isAnonymous) && ts(Os), !Os.nextSibling();) {
            if (!Os.parent()) return;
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
          for (let Cs in this.props) ss.push([+Cs, this.props[Cs]]);
        return ss
      }
      balance() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return this.children.length <= 8 ? this : bs(hs.none, this.children, this.positions, 0, this.children.length, 0, this.length, ((ss, Cs, ts) => new fs(this.type, ss, Cs, ts, this.propValues)), ss.makeTree || ((ss, Cs, ts) => new fs(hs.none, ss, Cs, ts)))
      }
      static build(ss) {
        return function(ss) {
          var Cs;
          let {
            buffer: ts,
            nodeSet: os,
            maxBufferLength: Es = ks,
            reused: Os = [],
            minRepeatType: zs = os.types.length
          } = ss, hs = Array.isArray(ts) ? new Hs(ts, ts.length) : ts, ps = os.types, xs = 0, Ds = 0;

          function qs(ss, Cs, ts, ks, Ps, fs) {
            let {
              id: Hs,
              start: ns,
              end: vs,
              size: ls
            } = hs, Vs = Ds, Gs = xs;
            if (ls < 0) {
              if (hs.next(), -1 == ls) {
                let Cs = Os[Hs];
                return ts.push(Cs), void ks.push(ns - ss)
              }
              if (-3 == ls) return void(xs = Hs);
              if (-4 == ls) return void(Ds = Hs);
              throw new RangeError(`Unrecognized record size: ${ls}`)
            }
            let as, Fs, Bs = ps[Hs],
              cs = ns - ss;
            if (vs - ns <= Es && (Fs = Ss(hs.pos - Cs, Ps))) {
              let Cs = new Uint16Array(Fs.size - Fs.skip),
                ts = hs.pos - Fs.size,
                ks = Cs.length;
              for (; hs.pos > ts;) ks = us(Fs.start, Cs, ks);
              as = new Ts(Cs, vs - Fs.start, os), cs = Fs.start - ss
            } else {
              let ss = hs.pos - ls;
              hs.next();
              let Cs = [],
                ts = [],
                ks = Hs >= zs ? Hs : -1,
                os = 0,
                Ps = vs;
              for (; hs.pos > ss;) ks >= 0 && hs.id == ks && hs.size >= 0 ? (hs.end <= Ps - Es && (Xs(Cs, ts, ns, os, hs.end, Ps, ks, Vs, Gs), os = Cs.length, Ps = hs.end), hs.next()) : fs > 2500 ? Ms(ns, ss, Cs, ts) : qs(ns, ss, Cs, ts, ks, fs + 1);
              if (ks >= 0 && os > 0 && os < Cs.length && Xs(Cs, ts, ns, os, ns, Ps, ks, Vs, Gs), Cs.reverse(), ts.reverse(), ks > -1 && os > 0) {
                let ss = ws(Bs, Gs);
                as = bs(Bs, Cs, ts, 0, Cs.length, 0, vs - ns, ss, ss)
              } else as = As(Bs, Cs, ts, vs - ns, Vs - vs, Gs)
            }
            ts.push(as), ks.push(cs)
          }

          function Ms(ss, Cs, ts, ks) {
            let Ps = [],
              Os = 0,
              zs = -1;
            for (; hs.pos > Cs;) {
              let {
                id: ss,
                start: Cs,
                end: ts,
                size: ks
              } = hs;
              if (ks > 4) hs.next();
              else {
                if (zs > -1 && Cs < zs) break;
                zs < 0 && (zs = ts - Es), Ps.push(ss, Cs, ts), Os++, hs.next()
              }
            }
            if (Os) {
              let Cs = new Uint16Array(4 * Os),
                Es = Ps[Ps.length - 2];
              for (let ss = Ps.length - 3, ts = 0; ss >= 0; ss -= 3) Cs[ts++] = Ps[ss], Cs[ts++] = Ps[ss + 1] - Es, Cs[ts++] = Ps[ss + 2] - Es, Cs[ts++] = ts;
              ts.push(new Ts(Cs, Ps[2] - Es, os)), ks.push(Es - ss)
            }
          }

          function ws(ss, Cs) {
            return (ts, ks, os) => {
              let Es, Os, zs = 0,
                hs = ts.length - 1;
              if (hs >= 0 && (Es = ts[hs]) instanceof fs) {
                if (!hs && Es.type == ss && Es.length == os) return Es;
                (Os = Es.prop(Ps.lookAhead)) && (zs = ks[hs] + Es.length + Os)
              }
              return As(ss, ts, ks, os, zs, Cs)
            }
          }

          function Xs(ss, Cs, ts, ks, Es, Ps, Os, zs, hs) {
            let ps = [],
              xs = [];
            for (; ss.length > ks;) ps.push(ss.pop()), xs.push(Cs.pop() + ts - Es);
            ss.push(As(os.types[Os], ps, xs, Ps - Es, zs - Ps, hs)), Cs.push(Es - ts)
          }

          function As(ss, Cs, ts, ks, os, Es, Os) {
            if (Es) {
              let ss = [Ps.contextHash, Es];
              Os = Os ? [ss].concat(Os) : [ss]
            }
            if (os > 25) {
              let ss = [Ps.lookAhead, os];
              Os = Os ? [ss].concat(Os) : [ss]
            }
            return new fs(ss, Cs, ts, ks, Os)
          }

          function Ss(ss, Cs) {
            let ts = hs.fork(),
              ks = 0,
              os = 0,
              Ps = 0,
              Os = ts.end - Es,
              ps = {
                size: 0,
                start: 0,
                skip: 0
              };
            ss: for (let Es = ts.pos - ss; ts.pos > Es;) {
              let ss = ts.size;
              if (ts.id == Cs && ss >= 0) {
                ps.size = ks, ps.start = os, ps.skip = Ps, Ps += 4, ks += 4, ts.next();
                continue
              }
              let hs = ts.pos - ss;
              if (ss < 0 || hs < Es || ts.start < Os) break;
              let xs = ts.id >= zs ? 4 : 0,
                Ds = ts.start;
              for (ts.next(); ts.pos > hs;) {
                if (ts.size < 0) {
                  if (-3 != ts.size && -4 != ts.size) break ss;
                  xs += 4
                } else ts.id >= zs && (xs += 4);
                ts.next()
              }
              os = Ds, ks += ss, Ps += xs
            }
            return (Cs < 0 || ks == ss) && (ps.size = ks, ps.start = os, ps.skip = Ps), ps.size > 4 ? ps : void 0
          }

          function us(ss, Cs, ts) {
            let {
              id: ks,
              start: os,
              end: Es,
              size: Ps
            } = hs;
            if (hs.next(), Ps >= 0 && ks < zs) {
              let Os = ts;
              if (Ps > 4) {
                let ks = hs.pos - (Ps - 4);
                for (; hs.pos > ks;) ts = us(ss, Cs, ts)
              }
              Cs[--ts] = Os, Cs[--ts] = Es - ss, Cs[--ts] = os - ss, Cs[--ts] = ks
            } else - 3 == Ps ? xs = ks : -4 == Ps && (Ds = ks);
            return ts
          }
          let ns = [],
            vs = [];
          for (; hs.pos > 0;) qs(ss.start || 0, ss.bufferStart || 0, ns, vs, -1, 0);
          let ls = null !== (Cs = ss.length) && void 0 !== Cs ? Cs : ns.length ? vs[0] + ns[0].length : 0;
          return new fs(ps[ss.topID], ns.reverse(), vs.reverse(), ls)
        }(ss)
      }
    }
    fs.empty = new fs(hs.none, [], [], 0);
    class Hs {
      constructor(ss, Cs) {
        this.buffer = ss, this.index = Cs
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
        return new Hs(this.buffer, this.index)
      }
    }
    class Ts {
      constructor(ss, Cs, ts) {
        this.buffer = ss, this.length = Cs, this.set = ts
      }
      get type() {
        return hs.none
      }
      toString() {
        let ss = [];
        for (let Cs = 0; Cs < this.buffer.length;) ss.push(this.childString(Cs)), Cs = this.buffer[Cs + 3];
        return ss.join(",")
      }
      childString(ss) {
        let Cs = this.buffer[ss],
          ts = this.buffer[ss + 3],
          ks = this.set.types[Cs],
          os = ks.name;
        if (/\W/.test(os) && !ks.isError && (os = JSON.stringify(os)), ts == (ss += 4)) return os;
        let Es = [];
        for (; ss < ts;) Es.push(this.childString(ss)), ss = this.buffer[ss + 3];
        return os + "(" + Es.join(",") + ")"
      }
      findChild(ss, Cs, ts, ks, os) {
        let {
          buffer: Es
        } = this, Ps = -1;
        for (let Os = ss; Os != Cs && !(Ms(os, ks, Es[Os + 1], Es[Os + 2]) && (Ps = Os, ts > 0)); Os = Es[Os + 3]);
        return Ps
      }
      slice(ss, Cs, ts) {
        let ks = this.buffer,
          os = new Uint16Array(Cs - ss),
          Es = 0;
        for (let Ps = ss, Os = 0; Ps < Cs;) {
          os[Os++] = ks[Ps++], os[Os++] = ks[Ps++] - ts;
          let Cs = os[Os++] = ks[Ps++] - ts;
          os[Os++] = ks[Ps++] - ss, Es = Math.max(Es, Cs)
        }
        return new Ts(os, Es, this.set)
      }
    }

    function Ms(ss, Cs, ts, ks) {
      switch (ss) {
        case -2:
          return ts < Cs;
        case -1:
          return ks >= Cs && ts < Cs;
        case 0:
          return ts < Cs && ks > Cs;
        case 1:
          return ts <= Cs && ks > Cs;
        case 2:
          return ks > Cs;
        case 4:
          return !0
      }
    }

    function ws(ss, Cs, ts, ks) {
      for (var os; ss.from == ss.to || (ts < 1 ? ss.from >= Cs : ss.from > Cs) || (ts > -1 ? ss.to <= Cs : ss.to < Cs);) {
        let Cs = !ks && ss instanceof As && ss.index < 0 ? null : ss.parent;
        if (!Cs) return ss;
        ss = Cs
      }
      let Es = ks ? 0 : qs.IgnoreOverlays;
      if (ks)
        for (let Ps = ss, Os = Ps.parent; Os; Ps = Os, Os = Ps.parent) Ps instanceof As && Ps.index < 0 && (null === (os = Os.enter(Cs, ts, Es)) || void 0 === os ? void 0 : os.from) != Ps.from && (ss = Os);
      for (;;) {
        let ks = ss.enter(Cs, ts, Es);
        if (!ks) return ss;
        ss = ks
      }
    }
    class Xs {
      cursor() {
        return new Gs(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)
      }
      getChild(ss) {
        let Cs = Ss(this, ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null);
        return Cs.length ? Cs[0] : null
      }
      getChildren(ss) {
        return Ss(this, ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
      }
      resolve(ss) {
        return ws(this, ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !1)
      }
      resolveInner(ss) {
        return ws(this, ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !0)
      }
      matchContext(ss) {
        return us(this.parent, ss)
      }
      enterUnfinishedNodesBefore(ss) {
        let Cs = this.childBefore(ss),
          ts = this;
        for (; Cs;) {
          let ss = Cs.lastChild;
          if (!ss || ss.to != Cs.to) break;
          ss.type.isError && ss.from == ss.to ? (ts = Cs, Cs = ss.prevSibling) : Cs = ss
        }
        return ts
      }
      get node() {
        return this
      }
      get next() {
        return this.parent
      }
    }
    class As extends Xs {
      constructor(ss, Cs, ts, ks) {
        super(), this._tree = ss, this.from = Cs, this.index = ts, this._parent = ks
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
      nextChild(ss, Cs, ts, ks) {
        let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        for (let Es = this;;) {
          for (let {
              children: Ps,
              positions: zs
            } = Es._tree, hs = Cs > 0 ? Ps.length : -1; ss != hs; ss += Cs) {
            let hs, ps = Ps[ss],
              xs = zs[ss] + Es.from;
            if (os & qs.EnterBracketed && ps instanceof fs && (hs = Os.get(ps)) && !hs.overlay && hs.bracketed && ts >= xs && ts <= xs + ps.length || Ms(ks, ts, xs, xs + ps.length))
              if (ps instanceof Ts) {
                if (os & qs.ExcludeBuffers) continue;
                let Ps = ps.findChild(0, ps.buffer.length, Cs, ts - xs, ks);
                if (Ps > -1) return new vs(new ns(Es, ps, ss, xs), null, Ps)
              } else if (os & qs.IncludeAnonymous || !ps.type.isAnonymous || as(ps)) {
              let Ps;
              if (!(os & qs.IgnoreMounts) && (Ps = Os.get(ps)) && !Ps.overlay) return new As(Ps.tree, xs, ss, Es);
              let zs = new As(ps, xs, ss, Es);
              return os & qs.IncludeAnonymous || !zs.type.isAnonymous ? zs : zs.nextChild(Cs < 0 ? ps.children.length - 1 : 0, Cs, ts, ks, os)
            }
          }
          if (os & qs.IncludeAnonymous || !Es.type.isAnonymous) return null;
          if (ss = Es.index >= 0 ? Es.index + Cs : Cs < 0 ? -1 : Es._parent._tree.children.length, Es = Es._parent, !Es) return null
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
      enter(ss, Cs) {
        let ts, ks = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (!(ks & qs.IgnoreOverlays) && (ts = Os.get(this._tree)) && ts.overlay) {
          let os = ss - this.from,
            Es = ks & qs.EnterBracketed && ts.bracketed;
          for (let {
              from: ss,
              to: ks
            }
            of ts.overlay)
            if ((Cs > 0 || Es ? ss <= os : ss < os) && (Cs < 0 || Es ? ks >= os : ks > os)) return new As(ts.tree, ts.overlay[0].from + this.from, -1, this)
        }
        return this.nextChild(0, 1, ss, Cs, ks)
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

    function Ss(ss, Cs, ts, ks) {
      let os = ss.cursor(),
        Es = [];
      if (!os.firstChild()) return Es;
      if (null != ts)
        for (let Ps = !1; !Ps;)
          if (Ps = os.type.is(ts), !os.nextSibling()) return Es;
      for (;;) {
        if (null != ks && os.type.is(ks)) return Es;
        if (os.type.is(Cs) && Es.push(os.node), !os.nextSibling()) return null == ks ? Es : []
      }
    }

    function us(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Cs.length - 1;
      for (let ks = ss; ts >= 0; ks = ks.parent) {
        if (!ks) return !1;
        if (!ks.type.isAnonymous) {
          if (Cs[ts] && Cs[ts] != ks.name) return !1;
          ts--
        }
      }
      return !0
    }
    class ns {
      constructor(ss, Cs, ts, ks) {
        this.parent = ss, this.buffer = Cs, this.index = ts, this.start = ks
      }
    }
    class vs extends Xs {
      get name() {
        return this.type.name
      }
      get from() {
        return this.context.start + this.context.buffer.buffer[this.index + 1]
      }
      get to() {
        return this.context.start + this.context.buffer.buffer[this.index + 2]
      }
      constructor(ss, Cs, ts) {
        super(), this.context = ss, this._parent = Cs, this.index = ts, this.type = ss.buffer.set.types[ss.buffer.buffer[ts]]
      }
      child(ss, Cs, ts) {
        let {
          buffer: ks
        } = this.context, os = ks.findChild(this.index + 4, ks.buffer[this.index + 3], ss, Cs - this.context.start, ts);
        return os < 0 ? null : new vs(this.context, this, os)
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
      enter(ss, Cs) {
        if ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0) & qs.ExcludeBuffers) return null;
        let {
          buffer: ts
        } = this.context, ks = ts.findChild(this.index + 4, ts.buffer[this.index + 3], Cs > 0 ? 1 : -1, ss - this.context.start, Cs);
        return ks < 0 ? null : new vs(this.context, this, ks)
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
        } = this.context, Cs = ss.buffer[this.index + 3];
        return Cs < (this._parent ? ss.buffer[this._parent.index + 3] : ss.buffer.length) ? new vs(this.context, this._parent, Cs) : this.externalSibling(1)
      }
      get prevSibling() {
        let {
          buffer: ss
        } = this.context, Cs = this._parent ? this._parent.index + 4 : 0;
        return this.index == Cs ? this.externalSibling(-1) : new vs(this.context, this._parent, ss.findChild(Cs, this.index, -1, 0, 4))
      }
      get tree() {
        return null
      }
      toTree() {
        let ss = [],
          Cs = [],
          {
            buffer: ts
          } = this.context,
          ks = this.index + 4,
          os = ts.buffer[this.index + 3];
        if (os > ks) {
          let Es = ts.buffer[this.index + 1];
          ss.push(ts.slice(ks, os, Es)), Cs.push(0)
        }
        return new fs(this.type, ss, Cs, this.to - this.from)
      }
      toString() {
        return this.context.buffer.childString(this.index)
      }
    }

    function ls(ss) {
      if (!ss.length) return null;
      let Cs = 0,
        ts = ss[0];
      for (let Es = 1; Es < ss.length; Es++) {
        let ks = ss[Es];
        (ks.from > ts.from || ks.to < ts.to) && (ts = ks, Cs = Es)
      }
      let ks = ts instanceof As && ts.index < 0 ? null : ts.parent,
        os = ss.slice();
      return ks ? os[Cs] = ks : os.splice(Cs, 1), new Vs(os, ts)
    }
    class Vs {
      constructor(ss, Cs) {
        this.heads = ss, this.node = Cs
      }
      get next() {
        return ls(this.heads)
      }
    }
    class Gs {
      get name() {
        return this.type.name
      }
      constructor(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = Cs & ~qs.EnterBracketed, ss instanceof As) this.yieldNode(ss);
        else {
          this._tree = ss.context.parent, this.buffer = ss.context;
          for (let Cs = ss._parent; Cs; Cs = Cs._parent) this.stack.unshift(Cs.index);
          this.bufferNode = ss, this.yieldBuf(ss.index)
        }
      }
      yieldNode(ss) {
        return !!ss && (this._tree = ss, this.type = ss.type, this.from = ss.from, this.to = ss.to, !0)
      }
      yieldBuf(ss, Cs) {
        this.index = ss;
        let {
          start: ts,
          buffer: ks
        } = this.buffer;
        return this.type = Cs || ks.set.types[ks.buffer[ss]], this.from = ts + ks.buffer[ss + 1], this.to = ts + ks.buffer[ss + 2], !0
      }
      yield(ss) {
        return !!ss && (ss instanceof As ? (this.buffer = null, this.yieldNode(ss)) : (this.buffer = ss.context, this.yieldBuf(ss.index, ss.type)))
      }
      toString() {
        return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString()
      }
      enterChild(ss, Cs, ts) {
        if (!this.buffer) return this.yield(this._tree.nextChild(ss < 0 ? this._tree._tree.children.length - 1 : 0, ss, Cs, ts, this.mode));
        let {
          buffer: ks
        } = this.buffer, os = ks.findChild(this.index + 4, ks.buffer[this.index + 3], ss, Cs - this.buffer.start, ts);
        return !(os < 0) && (this.stack.push(this.index), this.yieldBuf(os))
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
      enter(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.mode;
        return this.buffer ? !(ts & qs.ExcludeBuffers) && this.enterChild(1, ss, Cs) : this.yield(this._tree.enter(ss, Cs, ts))
      }
      parent() {
        if (!this.buffer) return this.yieldNode(this.mode & qs.IncludeAnonymous ? this._tree._parent : this._tree.parent);
        if (this.stack.length) return this.yieldBuf(this.stack.pop());
        let ss = this.mode & qs.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
        return this.buffer = null, this.yieldNode(ss)
      }
      sibling(ss) {
        if (!this.buffer) return !!this._tree._parent && this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + ss, ss, 0, 4, this.mode));
        let {
          buffer: Cs
        } = this.buffer, ts = this.stack.length - 1;
        if (ss < 0) {
          let ss = ts < 0 ? 0 : this.stack[ts] + 4;
          if (this.index != ss) return this.yieldBuf(Cs.findChild(ss, this.index, -1, 0, 4))
        } else {
          let ss = Cs.buffer[this.index + 3];
          if (ss < (ts < 0 ? Cs.buffer.length : Cs.buffer[this.stack[ts] + 3])) return this.yieldBuf(ss)
        }
        return ts < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + ss, ss, 0, 4, this.mode))
      }
      nextSibling() {
        return this.sibling(1)
      }
      prevSibling() {
        return this.sibling(-1)
      }
      atLastNode(ss) {
        let Cs, ts, {
          buffer: ks
        } = this;
        if (ks) {
          if (ss > 0) {
            if (this.index < ks.buffer.buffer.length) return !1
          } else
            for (let ss = 0; ss < this.index; ss++)
              if (ks.buffer.buffer[ss + 3] < this.index) return !1;
          ({
            index: Cs,
            parent: ts
          } = ks)
        } else({
          index: Cs,
          _parent: ts
        } = this._tree);
        for (; ts;
          ({
            index: Cs,
            _parent: ts
          } = ts))
          if (Cs > -1)
            for (let ks = Cs + ss, os = ss < 0 ? -1 : ts._tree.children.length; ks != os; ks += ss) {
              let ss = ts._tree.children[ks];
              if (this.mode & qs.IncludeAnonymous || ss instanceof Ts || !ss.type.isAnonymous || as(ss)) return !1
            }
        return !0
      }
      move(ss, Cs) {
        if (Cs && this.enterChild(ss, 0, 4)) return !0;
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
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        for (;
          (this.from == this.to || (Cs < 1 ? this.from >= ss : this.from > ss) || (Cs > -1 ? this.to <= ss : this.to < ss)) && this.parent(););
        for (; this.enterChild(1, ss, Cs););
        return this
      }
      get node() {
        if (!this.buffer) return this._tree;
        let ss = this.bufferNode,
          Cs = null,
          ts = 0;
        if (ss && ss.context == this.buffer) ss: for (let ks = this.index, os = this.stack.length; os >= 0;) {
          for (let Es = ss; Es; Es = Es._parent)
            if (Es.index == ks) {
              if (ks == this.index) return Es;
              Cs = Es, ts = os + 1;
              break ss
            } ks = this.stack[--os]
        }
        for (let ks = ts; ks < this.stack.length; ks++) Cs = new vs(this.buffer, Cs, this.stack[ks]);
        return this.bufferNode = new vs(this.buffer, Cs, this.index)
      }
      get tree() {
        return this.buffer ? null : this._tree._tree
      }
      iterate(ss, Cs) {
        for (let ts = 0;;) {
          let ks = !1;
          if (this.type.isAnonymous || !1 !== ss(this)) {
            if (this.firstChild()) {
              ts++;
              continue
            }
            this.type.isAnonymous || (ks = !0)
          }
          for (;;) {
            if (ks && Cs && Cs(this), ks = this.type.isAnonymous, !ts) return;
            if (this.nextSibling()) break;
            this.parent(), ts--, ks = !0
          }
        }
      }
      matchContext(ss) {
        if (!this.buffer) return us(this.node.parent, ss);
        let {
          buffer: Cs
        } = this.buffer, {
          types: ts
        } = Cs.set;
        for (let ks = ss.length - 1, os = this.stack.length - 1; ks >= 0; os--) {
          if (os < 0) return us(this._tree, ss, ks);
          let Es = ts[Cs.buffer[this.stack[os]]];
          if (!Es.isAnonymous) {
            if (ss[ks] && ss[ks] != Es.name) return !1;
            ks--
          }
        }
        return !0
      }
    }

    function as(ss) {
      return ss.children.some((ss => ss instanceof Ts || !ss.type.isAnonymous || as(ss)))
    }
    const Fs = new WeakMap;

    function Bs(ss, Cs) {
      if (!ss.isAnonymous || Cs instanceof Ts || Cs.type != ss) return 1;
      let ts = Fs.get(Cs);
      if (null == ts) {
        ts = 1;
        for (let ks of Cs.children) {
          if (ks.type != ss || !(ks instanceof fs)) {
            ts = 1;
            break
          }
          ts += Bs(ss, ks)
        }
        Fs.set(Cs, ts)
      }
      return ts
    }

    function bs(ss, Cs, ts, ks, os, Es, Ps, Os, zs) {
      let hs = 0;
      for (let qs = ks; qs < os; qs++) hs += Bs(ss, Cs[qs]);
      let ps = Math.ceil(1.5 * hs / 8),
        xs = [],
        Ds = [];
      return function Cs(ts, ks, os, Ps, Os) {
        for (let hs = os; hs < Ps;) {
          let os = hs,
            qs = ks[hs],
            fs = Bs(ss, ts[hs]);
          for (hs++; hs < Ps; hs++) {
            let Cs = Bs(ss, ts[hs]);
            if (fs + Cs >= ps) break;
            fs += Cs
          }
          if (hs == os + 1) {
            if (fs > ps) {
              let ss = ts[os];
              Cs(ss.children, ss.positions, 0, ss.children.length, ks[os] + Os);
              continue
            }
            xs.push(ts[os])
          } else {
            let Cs = ks[hs - 1] + ts[hs - 1].length - qs;
            xs.push(bs(ss, ts, ks, os, hs, qs, Cs, null, zs))
          }
          Ds.push(qs + Os - Es)
        }
      }(Cs, ts, ks, os, 0), (Os || zs)(xs, Ds, Ps)
    }
    class cs {
      constructor() {
        this.map = new WeakMap
      }
      setBuffer(ss, Cs, ts) {
        let ks = this.map.get(ss);
        ks || this.map.set(ss, ks = new Map), ks.set(Cs, ts)
      }
      getBuffer(ss, Cs) {
        let ts = this.map.get(ss);
        return ts && ts.get(Cs)
      }
      set(ss, Cs) {
        ss instanceof vs ? this.setBuffer(ss.context.buffer, ss.index, Cs) : ss instanceof As && this.map.set(ss.tree, Cs)
      }
      get(ss) {
        return ss instanceof vs ? this.getBuffer(ss.context.buffer, ss.index) : ss instanceof As ? this.map.get(ss.tree) : void 0
      }
      cursorSet(ss, Cs) {
        ss.buffer ? this.setBuffer(ss.buffer.buffer, ss.index, Cs) : this.map.set(ss.tree, Cs)
      }
      cursorGet(ss) {
        return ss.buffer ? this.getBuffer(ss.buffer.buffer, ss.index) : this.map.get(ss.tree)
      }
    }
    class Ks {
      constructor(ss, Cs, ts, ks) {
        let os = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Es = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.from = ss, this.to = Cs, this.tree = ts, this.offset = ks, this.open = (os ? 1 : 0) | (Es ? 2 : 0)
      }
      get openStart() {
        return (1 & this.open) > 0
      }
      get openEnd() {
        return (2 & this.open) > 0
      }
      static addTree(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          ks = [new Ks(0, ss.length, ss, 0, !1, ts)];
        for (let os of Cs) os.to > ss.length && ks.push(os);
        return ks
      }
      static applyChanges(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 128;
        if (!Cs.length) return ss;
        let ks = [],
          os = 1,
          Es = ss.length ? ss[0] : null;
        for (let Ps = 0, Os = 0, zs = 0;; Ps++) {
          let hs = Ps < Cs.length ? Cs[Ps] : null,
            ps = hs ? hs.fromA : 1e9;
          if (ps - Os >= ts)
            for (; Es && Es.from < ps;) {
              let Cs = Es;
              if (Os >= Cs.from || ps <= Cs.to || zs) {
                let ss = Math.max(Cs.from, Os) - zs,
                  ts = Math.min(Cs.to, ps) - zs;
                Cs = ss >= ts ? null : new Ks(ss, ts, Cs.tree, Cs.offset + zs, Ps > 0, !!hs)
              }
              if (Cs && ks.push(Cs), Es.to > ps) break;
              Es = os < ss.length ? ss[os++] : null
            }
          if (!hs) break;
          Os = hs.toA, zs = hs.toA - hs.toB
        }
        return ks
      }
    }
    class Rs {
      startParse(ss, Cs, ts) {
        return "string" == typeof ss && (ss = new Ls(ss)), ts = ts ? ts.length ? ts.map((ss => new Es(ss.from, ss.to))) : [new Es(0, 0)] : [new Es(0, ss.length)], this.createParse(ss, Cs || [], ts)
      }
      parse(ss, Cs, ts) {
        let ks = this.startParse(ss, Cs, ts);
        for (;;) {
          let ss = ks.advance();
          if (ss) return ss
        }
      }
    }
    class Ls {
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
      read(ss, Cs) {
        return this.string.slice(ss, Cs)
      }
    }
    new Ps({
      perNode: !0
    })
  },
  56067: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Ds,
      d: () => zs,
      g: () => xs,
      i: () => Fs
    });
    var ks = ts(56062);
    let os = 0;
    class Es {
      constructor(ss, Cs, ts, ks) {
        this.name = ss, this.set = Cs, this.base = ts, this.modified = ks, this.id = os++
      }
      toString() {
        let {
          name: ss
        } = this;
        for (let Cs of this.modified) Cs.name && (ss = `${Cs.name}(${ss})`);
        return ss
      }
      static define(ss, Cs) {
        let ts = "string" == typeof ss ? ss : "?";
        if (ss instanceof Es && (Cs = ss), null === Cs || void 0 === Cs ? void 0 : Cs.base) throw new Error("Can not derive from a modified tag");
        let ks = new Es(ts, [], null, []);
        if (ks.set.push(ks), Cs)
          for (let os of Cs.set) ks.set.push(os);
        return ks
      }
      static defineModifier(ss) {
        let Cs = new Os(ss);
        return ss => ss.modified.indexOf(Cs) > -1 ? ss : Os.get(ss.base || ss, ss.modified.concat(Cs).sort(((ss, Cs) => ss.id - Cs.id)))
      }
    }
    let Ps = 0;
    class Os {
      constructor(ss) {
        this.name = ss, this.instances = [], this.id = Ps++
      }
      static get(ss, Cs) {
        if (!Cs.length) return ss;
        let ts = Cs[0].instances.find((ts => {
          return ts.base == ss && (ks = Cs, os = ts.modified, ks.length == os.length && ks.every(((ss, Cs) => ss == os[Cs])));
          var ks, os
        }));
        if (ts) return ts;
        let ks = [],
          os = new Es(ss.name, ks, ss, Cs);
        for (let Es of Cs) Es.instances.push(os);
        let Ps = function(ss) {
          let Cs = [
            []
          ];
          for (let ts = 0; ts < ss.length; ts++)
            for (let ks = 0, os = Cs.length; ks < os; ks++) Cs.push(Cs[ks].concat(ss[ts]));
          return Cs.sort(((ss, Cs) => Cs.length - ss.length))
        }(Cs);
        for (let Es of ss.set)
          if (!Es.modified.length)
            for (let ss of Ps) ks.push(Os.get(Es, ss));
        return os
      }
    }

    function zs(ss) {
      let Cs = Object.create(null);
      for (let ts in ss) {
        let ks = ss[ts];
        Array.isArray(ks) || (ks = [ks]);
        for (let ss of ts.split(" "))
          if (ss) {
            let ts = [],
              os = 2,
              Es = ss;
            for (let Cs = 0;;) {
              if ("..." == Es && Cs > 0 && Cs + 3 == ss.length) {
                os = 1;
                break
              }
              let ks = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(Es);
              if (!ks) throw new RangeError("Invalid path: " + ss);
              if (ts.push("*" == ks[0] ? "" : '"' == ks[0][0] ? JSON.parse(ks[0]) : ks[0]), Cs += ks[0].length, Cs == ss.length) break;
              let Ps = ss[Cs++];
              if (Cs == ss.length && "!" == Ps) {
                os = 0;
                break
              }
              if ("/" != Ps) throw new RangeError("Invalid path: " + ss);
              Es = ss.slice(Cs)
            }
            let Ps = ts.length - 1,
              Os = ts[Ps];
            if (!Os) throw new RangeError("Invalid path: " + ss);
            let zs = new ps(ks, os, Ps > 0 ? ts.slice(0, Ps) : null);
            Cs[Os] = zs.sort(Cs[Os])
          }
      }
      return hs.add(Cs)
    }
    const hs = new ks.i({
      combine(ss, Cs) {
        let ts, ks, os;
        for (; ss || Cs;) {
          if (!ss || Cs && ss.depth >= Cs.depth ? (os = Cs, Cs = Cs.next) : (os = ss, ss = ss.next), ts && ts.mode == os.mode && !os.context && !ts.context) continue;
          let Es = new ps(os.tags, os.mode, os.context);
          ts ? ts.next = Es : ks = Es, ts = Es
        }
        return ks
      }
    });
    class ps {
      constructor(ss, Cs, ts, ks) {
        this.tags = ss, this.mode = Cs, this.context = ts, this.next = ks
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

    function xs(ss, Cs) {
      let ts = Object.create(null);
      for (let Es of ss)
        if (Array.isArray(Es.tag))
          for (let ss of Es.tag) ts[ss.id] = Es.class;
        else ts[Es.tag.id] = Es.class;
      let {
        scope: ks,
        all: os = null
      } = Cs || {};
      return {
        style: ss => {
          let Cs = os;
          for (let ks of ss)
            for (let ss of ks.set) {
              let ks = ts[ss.id];
              if (ks) {
                Cs = Cs ? Cs + " " + ks : ks;
                break
              }
            }
          return Cs
        },
        scope: ks
      }
    }

    function Ds(ss, Cs, ts) {
      let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ss.length,
        Es = new qs(ks, Array.isArray(Cs) ? Cs : [Cs], ts);
      Es.highlightRange(ss.cursor(), ks, os, "", Es.highlighters), Es.flush(os)
    }
    ps.empty = new ps([], 2, null);
    class qs {
      constructor(ss, Cs, ts) {
        this.at = ss, this.highlighters = Cs, this.span = ts, this.class = ""
      }
      startSpan(ss, Cs) {
        Cs != this.class && (this.flush(ss), ss > this.at && (this.at = ss), this.class = Cs)
      }
      flush(ss) {
        ss > this.at && this.class && this.span(this.at, ss, this.class)
      }
      highlightRange(ss, Cs, ts, os, Es) {
        let {
          type: Ps,
          from: Os,
          to: zs
        } = ss;
        if (Os >= ts || zs <= Cs) return;
        Ps.isTop && (Es = this.highlighters.filter((ss => !ss.scope || ss.scope(Ps))));
        let xs = os,
          Ds = function(ss) {
            let Cs = ss.type.prop(hs);
            for (; Cs && Cs.context && !ss.matchContext(Cs.context);) Cs = Cs.next;
            return Cs || null
          }(ss) || ps.empty,
          qs = function(ss, Cs) {
            let ts = null;
            for (let ks of ss) {
              let ss = ks.style(Cs);
              ss && (ts = ts ? ts + " " + ss : ss)
            }
            return ts
          }(Es, Ds.tags);
        if (qs && (xs && (xs += " "), xs += qs, 1 == Ds.mode && (os += (os ? " " : "") + qs)), this.startSpan(Math.max(Cs, Os), xs), Ds.opaque) return;
        let fs = ss.tree && ss.tree.prop(ks.i.mounted);
        if (fs && fs.overlay) {
          let ks = ss.node.enter(fs.overlay[0].from + Os, 1),
            Ps = this.highlighters.filter((ss => !ss.scope || ss.scope(fs.tree.type))),
            hs = ss.firstChild();
          for (let ps = 0, Ds = Os;; ps++) {
            let qs = ps < fs.overlay.length ? fs.overlay[ps] : null,
              Hs = qs ? qs.from + Os : zs,
              Ts = Math.max(Cs, Ds),
              Ms = Math.min(ts, Hs);
            if (Ts < Ms && hs)
              for (; ss.from < Ms && (this.highlightRange(ss, Ts, Ms, os, Es), this.startSpan(Math.min(Ms, ss.to), xs), !(ss.to >= Hs) && ss.nextSibling()););
            if (!qs || Hs > ts) break;
            Ds = qs.to + Os, Ds > Cs && (this.highlightRange(ks.cursor(), Math.max(Cs, qs.from + Os), Math.min(ts, Ds), "", Ps), this.startSpan(Math.min(ts, Ds), xs))
          }
          hs && ss.parent()
        } else if (ss.firstChild()) {
          fs && (os = "");
          do {
            if (!(ss.to <= Cs)) {
              if (ss.from >= ts) break;
              this.highlightRange(ss, Cs, ts, os, Es), this.startSpan(Math.min(ts, ss.to), xs)
            }
          } while (ss.nextSibling());
          ss.parent()
        }
      }
    }
    const fs = Es.define,
      Hs = fs(),
      Ts = fs(),
      Ms = fs(Ts),
      ws = fs(Ts),
      Xs = fs(),
      As = fs(Xs),
      Ss = fs(Xs),
      us = fs(),
      ns = fs(us),
      vs = fs(),
      ls = fs(),
      Vs = fs(),
      Gs = fs(Vs),
      as = fs(),
      Fs = {
        comment: Hs,
        lineComment: fs(Hs),
        blockComment: fs(Hs),
        docComment: fs(Hs),
        name: Ts,
        variableName: fs(Ts),
        typeName: Ms,
        tagName: fs(Ms),
        propertyName: ws,
        attributeName: fs(ws),
        className: fs(Ts),
        labelName: fs(Ts),
        namespace: fs(Ts),
        macroName: fs(Ts),
        literal: Xs,
        string: As,
        docString: fs(As),
        character: fs(As),
        attributeValue: fs(As),
        number: Ss,
        integer: fs(Ss),
        float: fs(Ss),
        bool: fs(Xs),
        regexp: fs(Xs),
        escape: fs(Xs),
        color: fs(Xs),
        url: fs(Xs),
        keyword: vs,
        self: fs(vs),
        null: fs(vs),
        atom: fs(vs),
        unit: fs(vs),
        modifier: fs(vs),
        operatorKeyword: fs(vs),
        controlKeyword: fs(vs),
        definitionKeyword: fs(vs),
        moduleKeyword: fs(vs),
        operator: ls,
        derefOperator: fs(ls),
        arithmeticOperator: fs(ls),
        logicOperator: fs(ls),
        bitwiseOperator: fs(ls),
        compareOperator: fs(ls),
        updateOperator: fs(ls),
        definitionOperator: fs(ls),
        typeOperator: fs(ls),
        controlOperator: fs(ls),
        punctuation: Vs,
        separator: fs(Vs),
        bracket: Gs,
        angleBracket: fs(Gs),
        squareBracket: fs(Gs),
        paren: fs(Gs),
        brace: fs(Gs),
        content: us,
        heading: ns,
        heading1: fs(ns),
        heading2: fs(ns),
        heading3: fs(ns),
        heading4: fs(ns),
        heading5: fs(ns),
        heading6: fs(ns),
        contentSeparator: fs(us),
        list: fs(us),
        quote: fs(us),
        emphasis: fs(us),
        strong: fs(us),
        link: fs(us),
        monospace: fs(us),
        strikethrough: fs(us),
        inserted: fs(),
        deleted: fs(),
        changed: fs(),
        invalid: fs(),
        meta: as,
        documentMeta: fs(as),
        annotation: fs(as),
        processingInstruction: fs(as),
        definition: Es.defineModifier("definition"),
        constant: Es.defineModifier("constant"),
        function: Es.defineModifier("function"),
        standard: Es.defineModifier("standard"),
        local: Es.defineModifier("local"),
        special: Es.defineModifier("special")
      };
    for (let Bs in Fs) {
      let ss = Fs[Bs];
      ss instanceof Es && (ss.name = Bs)
    }
    xs([{
      tag: Fs.link,
      class: "tok-link"
    }, {
      tag: Fs.heading,
      class: "tok-heading"
    }, {
      tag: Fs.emphasis,
      class: "tok-emphasis"
    }, {
      tag: Fs.strong,
      class: "tok-strong"
    }, {
      tag: Fs.keyword,
      class: "tok-keyword"
    }, {
      tag: Fs.atom,
      class: "tok-atom"
    }, {
      tag: Fs.bool,
      class: "tok-bool"
    }, {
      tag: Fs.url,
      class: "tok-url"
    }, {
      tag: Fs.labelName,
      class: "tok-labelName"
    }, {
      tag: Fs.inserted,
      class: "tok-inserted"
    }, {
      tag: Fs.deleted,
      class: "tok-deleted"
    }, {
      tag: Fs.literal,
      class: "tok-literal"
    }, {
      tag: Fs.string,
      class: "tok-string"
    }, {
      tag: Fs.number,
      class: "tok-number"
    }, {
      tag: [Fs.regexp, Fs.escape, Fs.special(Fs.string)],
      class: "tok-string2"
    }, {
      tag: Fs.variableName,
      class: "tok-variableName"
    }, {
      tag: Fs.local(Fs.variableName),
      class: "tok-variableName tok-local"
    }, {
      tag: Fs.definition(Fs.variableName),
      class: "tok-variableName tok-definition"
    }, {
      tag: Fs.special(Fs.variableName),
      class: "tok-variableName2"
    }, {
      tag: Fs.definition(Fs.propertyName),
      class: "tok-propertyName tok-definition"
    }, {
      tag: Fs.typeName,
      class: "tok-typeName"
    }, {
      tag: Fs.namespace,
      class: "tok-namespace"
    }, {
      tag: Fs.className,
      class: "tok-className"
    }, {
      tag: Fs.macroName,
      class: "tok-macroName"
    }, {
      tag: Fs.propertyName,
      class: "tok-propertyName"
    }, {
      tag: Fs.operator,
      class: "tok-operator"
    }, {
      tag: Fs.comment,
      class: "tok-comment"
    }, {
      tag: Fs.meta,
      class: "tok-meta"
    }, {
      tag: Fs.invalid,
      class: "tok-invalid"
    }, {
      tag: Fs.punctuation,
      class: "tok-punctuation"
    }])
  },
  56085: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Os.i,
      g: () => Ps.v,
      i: () => Ps.C,
      k: () => Ps.D,
      m: () => Os.p,
      o: () => lt,
      s: () => Os.T,
      v: () => Os.lb
    });
    var ks = ts(1666),
      os = ts(1658),
      Es = ts(49),
      Ps = ts(56034),
      Os = ts(56038),
      zs = ts(56053),
      hs = ts(56062);

    function ps(ss, Cs) {
      return ts => {
        let {
          state: ks,
          dispatch: os
        } = ts;
        if (ks.readOnly) return !1;
        let Es = ss(Cs, ks);
        return !!Es && (os(ks.update(Es)), !0)
      }
    }
    const xs = ps(Ms, 0),
      Ds = ps(Ts, 0),
      qs = ps(((ss, Cs) => Ts(ss, Cs, function(ss) {
        let Cs = [];
        for (let ts of ss.selection.LT) {
          let ks = ss.doc.lineAt(ts.from),
            os = ts.to <= ks.to ? ks : ss.doc.lineAt(ts.to);
          os.from > ks.from && os.from == ts.to && (os = ts.to == ks.to + 1 ? ks : ss.doc.lineAt(ts.to - 1));
          let Es = Cs.length - 1;
          Es >= 0 && Cs[Es].to > ks.from ? Cs[Es].to = os.to : Cs.push({
            from: ks.from + /^\s*/.exec(ks.text)[0].length,
            to: os.to
          })
        }
        return Cs
      }(Cs))), 0);

    function fs(ss, Cs) {
      let ts = ss.languageDataAt("commentTokens", Cs, 1);
      return ts.length ? ts[0] : {}
    }
    const Hs = 50;

    function Ts(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Cs.selection.LT,
        ks = ts.map((ss => fs(Cs, ss.from).block));
      if (!ks.every((ss => ss))) return null;
      let os = ts.map(((ss, ts) => function(ss, Cs, ts, ks) {
        let os, Es, {
            open: Ps,
            close: Os
          } = Cs,
          zs = ss.sliceDoc(ts - Hs, ts),
          hs = ss.sliceDoc(ks, ks + Hs),
          ps = /\s*$/.exec(zs)[0].length,
          xs = /^\s*/.exec(hs)[0].length,
          Ds = zs.length - ps;
        if (zs.slice(Ds - Ps.length, Ds) == Ps && hs.slice(xs, xs + Os.length) == Os) return {
          open: {
            pos: ts - ps,
            margin: ps && 1
          },
          close: {
            pos: ks + xs,
            margin: xs && 1
          }
        };
        ks - ts <= 2 * Hs ? os = Es = ss.sliceDoc(ts, ks) : (os = ss.sliceDoc(ts, ts + Hs), Es = ss.sliceDoc(ks - Hs, ks));
        let qs = /^\s*/.exec(os)[0].length,
          fs = /\s*$/.exec(Es)[0].length,
          Ts = Es.length - fs - Os.length;
        return os.slice(qs, qs + Ps.length) == Ps && Es.slice(Ts, Ts + Os.length) == Os ? {
          open: {
            pos: ts + qs + Ps.length,
            margin: /\s/.test(os.charAt(qs + Ps.length)) ? 1 : 0
          },
          close: {
            pos: ks - fs - Os.length,
            margin: /\s/.test(Es.charAt(Ts - 1)) ? 1 : 0
          }
        } : null
      }(Cs, ks[ts], ss.from, ss.to)));
      if (2 != ss && !os.every((ss => ss))) return {
        changes: Cs.changes(ts.map(((ss, Cs) => os[Cs] ? [] : [{
          from: ss.from,
          insert: ks[Cs].open + " "
        }, {
          from: ss.to,
          insert: " " + ks[Cs].close
        }])))
      };
      if (1 != ss && os.some((ss => ss))) {
        let ss = [];
        for (let Cs, ts = 0; ts < os.length; ts++)
          if (Cs = os[ts]) {
            let os = ks[ts],
              {
                open: Es,
                close: Ps
              } = Cs;
            ss.push({
              from: Es.pos - os.open.length,
              to: Es.pos + Es.margin
            }, {
              from: Ps.pos - Ps.margin,
              to: Ps.pos + os.close.length
            })
          } return {
          changes: ss
        }
      }
      return null
    }

    function Ms(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Cs.selection.LT,
        ks = [],
        os = -1;
      ss: for (let {
          from: Es,
          to: Ps
        }
        of ts) {
        let ss, ts = ks.length,
          Os = 1e9;
        for (let zs = Es; zs <= Ps;) {
          let ts = Cs.doc.lineAt(zs);
          if (void 0 == ss && (ss = fs(Cs, ts.from).line, !ss)) continue ss;
          if (ts.from > os && (Es == Ps || Ps > ts.from)) {
            os = ts.from;
            let Cs = /^\s*/.exec(ts.text)[0].length,
              Es = Cs == ts.length,
              Ps = ts.text.slice(Cs, Cs + ss.length) == ss ? Cs : -1;
            Cs < ts.text.length && Cs < Os && (Os = Cs), ks.push({
              line: ts,
              comment: Ps,
              token: ss,
              indent: Cs,
              empty: Es,
              single: !1
            })
          }
          zs = ts.to + 1
        }
        if (Os < 1e9)
          for (let Cs = ts; Cs < ks.length; Cs++) ks[Cs].indent < ks[Cs].line.text.length && (ks[Cs].indent = Os);
        ks.length == ts + 1 && (ks[ts].single = !0)
      }
      if (2 != ss && ks.some((ss => ss.comment < 0 && (!ss.empty || ss.single)))) {
        let ss = [];
        for (let {
            line: Cs,
            token: os,
            indent: Es,
            empty: Ps,
            single: Os
          }
          of ks) !Os && Ps || ss.push({
          from: Cs.from + Es,
          insert: os + " "
        });
        let ts = Cs.changes(ss);
        return {
          changes: ts,
          selection: Cs.selection.map(ts, 1)
        }
      }
      if (1 != ss && ks.some((ss => ss.comment >= 0))) {
        let ss = [];
        for (let {
            line: Cs,
            comment: ts,
            token: os
          }
          of ks)
          if (ts >= 0) {
            let ks = Cs.from + ts,
              Es = ks + os.length;
            " " == Cs.text[Es - Cs.from] && Es++, ss.push({
              from: ks,
              to: Es
            })
          } return {
          changes: ss
        }
      }
      return null
    }
    const ws = Ps.d.define(),
      Xs = Ps.d.define(),
      As = Ps.q.define(),
      Ss = Ps.q.define({
        combine: ss => (0, Ps.T)(ss, {
          minDepth: 100,
          newGroupDelay: 500,
          joinToEvent: (ss, Cs) => Cs
        }, {
          minDepth: Math.max,
          newGroupDelay: Math.min,
          joinToEvent: (ss, Cs) => (ts, ks) => ss(ts, ks) || Cs(ts, ks)
        })
      }),
      us = Ps.D.define({
        create: () => ys.empty,
        update(ss, Cs) {
          let ts = Cs.state.facet(Ss),
            ks = Cs.annotation(ws);
          if (ks) {
            let os = as.fromTransaction(Cs, ks.selection),
              Es = ks.side,
              Ps = 0 == Es ? ss.undone : ss.done;
            return Ps = os ? Fs(Ps, Ps.length, ts.minDepth, os) : Ks(Ps, Cs.startState.selection), new ys(0 == Es ? ks.rest : Ps, 0 == Es ? Ps : ks.rest)
          }
          let os = Cs.annotation(Xs);
          if ("full" != os && "before" != os || (ss = ss.isolate()), !1 === Cs.annotation(Ps.J.addToHistory)) return Cs.changes.empty ? ss : ss.addMapping(Cs.changes.desc);
          let Es = as.fromTransaction(Cs),
            Os = Cs.annotation(Ps.J.time),
            zs = Cs.annotation(Ps.J.userEvent);
          return Es ? ss = ss.addChanges(Es, Os, zs, ts, Cs) : Cs.selection && (ss = ss.addSelection(Cs.startState.selection, Os, zs, ts.newGroupDelay)), "full" != os && "after" != os || (ss = ss.isolate()), ss
        },
        toJSON: ss => ({
          done: ss.done.map((ss => ss.toJSON())),
          undone: ss.undone.map((ss => ss.toJSON()))
        }),
        fromJSON: ss => new ys(ss.done.map(as.fromJSON), ss.undone.map(as.fromJSON))
      });

    function ns(ss, Cs) {
      return function(ts) {
        let {
          state: ks,
          dispatch: os
        } = ts;
        if (!Cs && ks.readOnly) return !1;
        let Es = ks.field(us, !1);
        if (!Es) return !1;
        let Ps = Es.pop(ss, ks, Cs);
        return !!Ps && (os(Ps), !0)
      }
    }
    const vs = ns(0, !1),
      ls = ns(1, !1),
      Vs = ns(0, !0),
      Gs = ns(1, !0);
    class as {
      constructor(ss, Cs, ts, ks, os) {
        this.changes = ss, this.effects = Cs, this.mapped = ts, this.startSelection = ks, this.selectionsAfter = os
      }
      setSelAfter(ss) {
        return new as(this.changes, this.effects, this.mapped, this.startSelection, ss)
      }
      toJSON() {
        var ss, Cs, ts;
        return {
          changes: null === (ss = this.changes) || void 0 === ss ? void 0 : ss.toJSON(),
          mapped: null === (Cs = this.mapped) || void 0 === Cs ? void 0 : Cs.toJSON(),
          startSelection: null === (ts = this.startSelection) || void 0 === ts ? void 0 : ts.toJSON(),
          selectionsAfter: this.selectionsAfter.map((ss => ss.toJSON()))
        }
      }
      static fromJSON(ss) {
        return new as(ss.changes && Ps.ChangeSet.fromJSON(ss.changes), [], ss.mapped && Ps.f.fromJSON(ss.mapped), ss.startSelection && Ps.j.fromJSON(ss.startSelection), ss.selectionsAfter.map(Ps.j.fromJSON))
      }
      static fromTransaction(ss, Cs) {
        let ts = bs;
        for (let ks of ss.startState.facet(As)) {
          let Cs = ks(ss);
          Cs.length && (ts = ts.concat(Cs))
        }
        return !ts.length && ss.changes.empty ? null : new as(ss.changes.invert(ss.startState.doc), ts, void 0, Cs || ss.startState.selection, bs)
      }
      static selection(ss) {
        return new as(void 0, bs, void 0, void 0, ss)
      }
    }

    function Fs(ss, Cs, ts, ks) {
      let os = Cs + 1 > ts + 20 ? Cs - ts - 1 : 0,
        Es = ss.slice(os, Cs);
      return Es.push(ks), Es
    }

    function Bs(ss, Cs) {
      return ss.length ? Cs.length ? ss.concat(Cs) : ss : Cs
    }
    const bs = [],
      cs = 200;

    function Ks(ss, Cs) {
      if (ss.length) {
        let ts = ss[ss.length - 1],
          ks = ts.selectionsAfter.slice(Math.max(0, ts.selectionsAfter.length - cs));
        return ks.length && ks[ks.length - 1].eq(Cs) ? ss : (ks.push(Cs), Fs(ss, ss.length - 1, 1e9, ts.setSelAfter(ks)))
      }
      return [as.selection([Cs])]
    }

    function Rs(ss) {
      let Cs = ss[ss.length - 1],
        ts = ss.slice();
      return ts[ss.length - 1] = Cs.setSelAfter(Cs.selectionsAfter.slice(0, Cs.selectionsAfter.length - 1)), ts
    }

    function Ls(ss, Cs) {
      if (!ss.length) return ss;
      let ts = ss.length,
        ks = bs;
      for (; ts;) {
        let os = gs(ss[ts - 1], Cs, ks);
        if (os.changes && !os.changes.empty || os.effects.length) {
          let Cs = ss.slice(0, ts);
          return Cs[ts - 1] = os, Cs
        }
        Cs = os.mapped, ts--, ks = os.selectionsAfter
      }
      return ks.length ? [as.selection(ks)] : bs
    }

    function gs(ss, Cs, ts) {
      let ks = Bs(ss.selectionsAfter.length ? ss.selectionsAfter.map((ss => ss.map(Cs))) : bs, ts);
      if (!ss.changes) return as.selection(ks);
      let os = ss.changes.map(Cs),
        Es = Cs.mapDesc(ss.changes, !0),
        Os = ss.mapped ? ss.mapped.composeDesc(Es) : Es;
      return new as(os, Ps.C.mapEffects(ss.effects, Cs), Os, ss.startSelection.map(Es), ks)
    }
    const Us = /^(input\.type|delete)($|\.)/;
    class ys {
      constructor(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
        this.done = ss, this.undone = Cs, this.prevTime = ts, this.prevUserEvent = ks
      }
      isolate() {
        return this.prevTime ? new ys(this.done, this.undone) : this
      }
      addChanges(ss, Cs, ts, ks, os) {
        let Es = this.done,
          Os = Es[Es.length - 1];
        return Es = Os && Os.changes && !Os.changes.empty && ss.changes && (!ts || Us.test(ts)) && (!Os.selectionsAfter.length && Cs - this.prevTime < ks.newGroupDelay && ks.joinToEvent(os, function(ss, Cs) {
          let ts = [],
            ks = !1;
          return ss.iterChangedRanges(((ss, Cs) => ts.push(ss, Cs))), Cs.iterChangedRanges(((ss, Cs, os, Es) => {
            for (let Ps = 0; Ps < ts.length;) {
              let ss = ts[Ps++],
                Cs = ts[Ps++];
              Es >= ss && os <= Cs && (ks = !0)
            }
          })), ks
        }(Os.changes, ss.changes)) || "input.type.compose" == ts) ? Fs(Es, Es.length - 1, ks.minDepth, new as(ss.changes.compose(Os.changes), Bs(Ps.C.mapEffects(ss.effects, Os.changes), Os.effects), Os.mapped, Os.startSelection, bs)) : Fs(Es, Es.length, ks.minDepth, ss), new ys(Es, bs, Cs, ts)
      }
      addSelection(ss, Cs, ts, ks) {
        let os = this.done.length ? this.done[this.done.length - 1].selectionsAfter : bs;
        return os.length > 0 && Cs - this.prevTime < ks && ts == this.prevUserEvent && ts && /^select($|\.)/.test(ts) && (Es = os[os.length - 1], Ps = ss, Es.LT.length == Ps.LT.length && 0 === Es.LT.filter(((ss, Cs) => ss.empty != Ps.LT[Cs].empty)).length) ? this : new ys(Ks(this.done, ss), this.undone, Cs, ts);
        var Es, Ps
      }
      addMapping(ss) {
        return new ys(Ls(this.done, ss), Ls(this.undone, ss), this.prevTime, this.prevUserEvent)
      }
      pop(ss, Cs, ts) {
        let ks = 0 == ss ? this.done : this.undone;
        if (0 == ks.length) return null;
        let os = ks[ks.length - 1],
          Es = os.selectionsAfter[0] || (os.startSelection ? os.startSelection.map(os.changes.invertedDesc, 1) : Cs.selection);
        if (ts && os.selectionsAfter.length) return Cs.update({
          selection: os.selectionsAfter[os.selectionsAfter.length - 1],
          annotations: ws.of({
            side: ss,
            rest: Rs(ks),
            selection: Es
          }),
          userEvent: 0 == ss ? "select.undo" : "select.redo",
          scrollIntoView: !0
        });
        if (os.changes) {
          let ts = 1 == ks.length ? bs : ks.slice(0, ks.length - 1);
          return os.mapped && (ts = Ls(ts, os.mapped)), Cs.update({
            changes: os.changes,
            selection: os.startSelection,
            effects: os.effects,
            annotations: ws.of({
              side: ss,
              rest: ts,
              selection: Es
            }),
            filter: !1,
            userEvent: 0 == ss ? "undo" : "redo",
            scrollIntoView: !0
          })
        }
        return null
      }
    }
    ys.empty = new ys(bs, bs);
    const Ws = [{
      key: "Mod-z",
      run: vs,
      preventDefault: !0
    }, {
      key: "Mod-y",
      mac: "Mod-Shift-z",
      run: ls,
      preventDefault: !0
    }, {
      linux: "Ctrl-Shift-z",
      run: ls,
      preventDefault: !0
    }, {
      key: "Mod-u",
      run: Vs,
      preventDefault: !0
    }, {
      key: "Alt-u",
      mac: "Mod-Shift-u",
      run: Gs,
      preventDefault: !0
    }];

    function is(ss, Cs) {
      return Ps.j.create(ss.LT.map(Cs), ss.mainIndex)
    }

    function rs(ss, Cs) {
      return ss.update({
        selection: Cs,
        scrollIntoView: !0,
        userEvent: "select"
      })
    }

    function Zs(ss, Cs) {
      let {
        state: ts,
        dispatch: ks
      } = ss, os = is(ts.selection, Cs);
      return !os.eq(ts.selection, !0) && (ks(rs(ts, os)), !0)
    }

    function Qs(ss, Cs) {
      return Ps.j.cursor(Cs ? ss.to : ss.from)
    }

    function Is(ss, Cs) {
      return Zs(ss, (ts => ts.empty ? ss.moveByChar(ts, Cs) : Qs(ts, Cs)))
    }

    function Ys(ss) {
      return ss.textDirectionAt(ss.state.selection.main.head) == Os.f.LTR
    }
    const ds = ss => Is(ss, !Ys(ss)),
      es = ss => Is(ss, Ys(ss));

    function Ns(ss, Cs) {
      return Zs(ss, (ts => ts.empty ? ss.moveByGroup(ts, Cs) : Qs(ts, Cs)))
    }
    "undefined" != typeof Intl && Intl.Segmenter;

    function ms(ss, Cs, ts) {
      if (Cs.type.prop(ts)) return !0;
      let ks = Cs.to - Cs.from;
      return ks && (ks > 2 || /[^\s,.;:]/.test(ss.sliceDoc(Cs.from, Cs.to))) || Cs.firstChild
    }

    function sC(ss, Cs, ts) {
      let ks, os, Es = (0, zs.eb)(ss).resolveInner(Cs.head),
        Os = ts ? hs.i.closedBy : hs.i.openedBy;
      for (let Ps = Cs.head;;) {
        let Cs = ts ? Es.childAfter(Ps) : Es.childBefore(Ps);
        if (!Cs) break;
        ms(ss, Cs, Os) ? Es = Cs : Ps = ts ? Cs.to : Cs.from
      }
      return os = Es.type.prop(Os) && (ks = ts ? (0, zs.X)(ss, Es.from, 1) : (0, zs.X)(ss, Es.to, -1)) && ks.matched ? ts ? ks.end.to : ks.end.from : ts ? Es.to : Es.from, Ps.j.cursor(os, ts ? -1 : 1)
    }

    function CC(ss, Cs) {
      return Zs(ss, (ts => {
        if (!ts.empty) return Qs(ts, Cs);
        let ks = ss.moveVertically(ts, Cs);
        return ks.head != ts.head ? ks : ss.moveToLineBoundary(ts, Cs)
      }))
    }
    const tC = ss => CC(ss, !1),
      kC = ss => CC(ss, !0);

    function oC(ss) {
      let Cs, ts = ss.scrollDOM.clientHeight < ss.scrollDOM.scrollHeight - 2,
        ks = 0,
        os = 0;
      if (ts) {
        for (let Cs of ss.state.facet(Os.i.scrollMargins)) {
          let ts = Cs(ss);
          (null === ts || void 0 === ts ? void 0 : ts.top) && (ks = Math.max(null === ts || void 0 === ts ? void 0 : ts.top, ks)), (null === ts || void 0 === ts ? void 0 : ts.bottom) && (os = Math.max(null === ts || void 0 === ts ? void 0 : ts.bottom, os))
        }
        Cs = ss.scrollDOM.clientHeight - ks - os
      } else Cs = (ss.dom.ownerDocument.defaultView || window).innerHeight;
      return {
        marginTop: ks,
        marginBottom: os,
        selfScroll: ts,
        height: Math.max(ss.defaultLineHeight, Cs - 5)
      }
    }

    function EC(ss, Cs) {
      let ts, ks = oC(ss),
        {
          state: os
        } = ss,
        Es = is(os.selection, (ts => ts.empty ? ss.moveVertically(ts, Cs, ks.height) : Qs(ts, Cs)));
      if (Es.eq(os.selection)) return !1;
      if (ks.selfScroll) {
        let Cs = ss.coordsAtPos(os.selection.main.head),
          Ps = ss.scrollDOM.getBoundingClientRect(),
          zs = Ps.top + ks.marginTop,
          hs = Ps.bottom - ks.marginBottom;
        Cs && Cs.top > zs && Cs.bottom < hs && (ts = Os.i.scrollIntoView(Es.main.head, {
          y: "start",
          yMargin: Cs.top - zs
        }))
      }
      return ss.dispatch(rs(os, Es), {
        effects: ts
      }), !0
    }
    const PC = ss => EC(ss, !1),
      OC = ss => EC(ss, !0);

    function zC(ss, Cs, ts) {
      let ks = ss.lineBlockAt(Cs.head),
        os = ss.moveToLineBoundary(Cs, ts);
      if (os.head == Cs.head && os.head != (ts ? ks.to : ks.from) && (os = ss.moveToLineBoundary(Cs, ts, !1)), !ts && os.head == ks.from && ks.length) {
        let ts = /^\s*/.exec(ss.state.sliceDoc(ks.from, Math.min(ks.from + 100, ks.to)))[0].length;
        ts && Cs.head != ks.from + ts && (os = Ps.j.cursor(ks.from + ts))
      }
      return os
    }

    function hC(ss, Cs, ts) {
      let ks = !1,
        os = is(ss.selection, (Cs => {
          let os = (0, zs.X)(ss, Cs.head, -1) || (0, zs.X)(ss, Cs.head, 1) || Cs.head > 0 && (0, zs.X)(ss, Cs.head - 1, 1) || Cs.head < ss.doc.length && (0, zs.X)(ss, Cs.head + 1, -1);
          if (!os || !os.end) return Cs;
          ks = !0;
          let Es = os.start.from == Cs.head ? os.end.to : os.end.from;
          return ts ? Ps.j.range(Cs.anchor, Es) : Ps.j.cursor(Es)
        }));
      return !!ks && (Cs(rs(ss, os)), !0)
    }

    function pC(ss, Cs) {
      let ts = is(ss.state.selection, (ss => {
        let ts = Cs(ss);
        return Ps.j.range(ss.anchor, ts.head, ts.goalColumn, ts.bidiLevel || void 0, ts.assoc)
      }));
      return !ts.eq(ss.state.selection) && (ss.dispatch(rs(ss.state, ts)), !0)
    }

    function xC(ss, Cs) {
      return pC(ss, (ts => ss.moveByChar(ts, Cs)))
    }
    const DC = ss => xC(ss, !Ys(ss)),
      qC = ss => xC(ss, Ys(ss));

    function fC(ss, Cs) {
      return pC(ss, (ts => ss.moveByGroup(ts, Cs)))
    }

    function HC(ss, Cs) {
      return pC(ss, (ts => ss.moveVertically(ts, Cs)))
    }
    const TC = ss => HC(ss, !1),
      MC = ss => HC(ss, !0);

    function wC(ss, Cs) {
      return pC(ss, (ts => ss.moveVertically(ts, Cs, oC(ss).height)))
    }
    const XC = ss => wC(ss, !1),
      AC = ss => wC(ss, !0),
      SC = ss => {
        let {
          state: Cs,
          dispatch: ts
        } = ss;
        return ts(rs(Cs, {
          anchor: 0
        })), !0
      },
      uC = ss => {
        let {
          state: Cs,
          dispatch: ts
        } = ss;
        return ts(rs(Cs, {
          anchor: Cs.doc.length
        })), !0
      },
      nC = ss => {
        let {
          state: Cs,
          dispatch: ts
        } = ss;
        return ts(rs(Cs, {
          anchor: Cs.selection.main.anchor,
          head: 0
        })), !0
      },
      vC = ss => {
        let {
          state: Cs,
          dispatch: ts
        } = ss;
        return ts(rs(Cs, {
          anchor: Cs.selection.main.anchor,
          head: Cs.doc.length
        })), !0
      };

    function lC(ss, Cs) {
      let {
        state: ts
      } = ss, ks = ts.selection, os = ts.selection.LT.slice();
      for (let Es of ts.selection.LT) {
        let ks = ts.doc.lineAt(Es.head);
        if (Cs ? ks.to < ss.state.doc.length : ks.from > 0)
          for (let ts = Es;;) {
            let Es = ss.moveVertically(ts, Cs);
            if (Es.head < ks.from || Es.head > ks.to) {
              os.some((ss => ss.head == Es.head)) || os.push(Es);
              break
            }
            if (Es.head == ts.head) break;
            ts = Es
          }
      }
      return os.length != ks.LT.length && (ss.dispatch(rs(ts, Ps.j.create(os, os.length - 1))), !0)
    }

    function VC(ss, Cs) {
      if (ss.state.readOnly) return !1;
      let ts = "delete.selection",
        {
          state: ks
        } = ss,
        os = ks.changeByRange((ks => {
          let {
            from: os,
            to: Es
          } = ks;
          if (os == Es) {
            let Ps = Cs(ks);
            Ps < os ? (ts = "delete.backward", Ps = GC(ss, Ps, !1)) : Ps > os && (ts = "delete.forward", Ps = GC(ss, Ps, !0)), os = Math.min(os, Ps), Es = Math.max(Es, Ps)
          } else os = GC(ss, os, !1), Es = GC(ss, Es, !0);
          return os == Es ? {
            range: ks
          } : {
            changes: {
              from: os,
              to: Es
            },
            range: Ps.j.cursor(os, os < ks.head ? -1 : 1)
          }
        }));
      return !os.changes.empty && (ss.dispatch(ks.update(os, {
        scrollIntoView: !0,
        userEvent: ts,
        effects: "delete.selection" == ts ? Os.i.announce.of(ks.phrase("Selection deleted")) : void 0
      })), !0)
    }

    function GC(ss, Cs, ts) {
      if (ss instanceof Os.i)
        for (let ks of ss.state.facet(Os.i.atomicRanges).map((Cs => Cs(ss)))) ks.between(Cs, Cs, ((ss, ks) => {
          ss < Cs && ks > Cs && (Cs = ts ? ks : ss)
        }));
      return Cs
    }
    const aC = (ss, Cs, ts) => VC(ss, (ks => {
        let os, Es, Os = ks.from,
          {
            state: hs
          } = ss,
          ps = hs.doc.lineAt(Os);
        if (ts && !Cs && Os > ps.from && Os < ps.from + 200 && !/[^ \t]/.test(os = ps.text.slice(0, Os - ps.from))) {
          if ("\t" == os[os.length - 1]) return Os - 1;
          let ss = (0, Ps.V)(os, hs.tabSize) % (0, zs.I)(hs) || (0, zs.I)(hs);
          for (let Cs = 0; Cs < ss && " " == os[os.length - 1 - Cs]; Cs++) Os--;
          Es = Os
        } else Es = (0, Ps.X)(ps.text, Os - ps.from, Cs, Cs) + ps.from, Es == Os && ps.number != (Cs ? hs.doc.lines : 1) ? Es += Cs ? 1 : -1 : !Cs && /[\ufe00-\ufe0f]/.test(ps.text.slice(Es - ps.from, Os - ps.from)) && (Es = (0, Ps.X)(ps.text, Es - ps.from, !1, !1) + ps.from);
        return Es
      })),
      FC = ss => aC(ss, !1, !0),
      BC = ss => aC(ss, !0, !1),
      bC = (ss, Cs) => VC(ss, (ts => {
        let ks = ts.head,
          {
            state: os
          } = ss,
          Es = os.doc.lineAt(ks),
          Os = os.charCategorizer(ks);
        for (let ss = null;;) {
          if (ks == (Cs ? Es.to : Es.from)) {
            ks == ts.head && Es.number != (Cs ? os.doc.lines : 1) && (ks += Cs ? 1 : -1);
            break
          }
          let zs = (0, Ps.X)(Es.text, ks - Es.from, Cs) + Es.from,
            hs = Es.text.slice(Math.min(ks, zs) - Es.from, Math.max(ks, zs) - Es.from),
            ps = Os(hs);
          if (null != ss && ps != ss) break;
          " " == hs && ks == ts.head || (ss = ps), ks = zs
        }
        return ks
      })),
      cC = ss => bC(ss, !1);

    function KC(ss) {
      let Cs = [],
        ts = -1;
      for (let ks of ss.selection.LT) {
        let os = ss.doc.lineAt(ks.from),
          Es = ss.doc.lineAt(ks.to);
        if (ks.empty || ks.to != Es.from || (Es = ss.doc.lineAt(ks.to - 1)), ts >= os.number) {
          let ss = Cs[Cs.length - 1];
          ss.to = Es.to, ss.LT.push(ks)
        } else Cs.push({
          from: os.from,
          to: Es.to,
          LT: [ks]
        });
        ts = Es.number + 1
      }
      return Cs
    }

    function RC(ss, Cs, ts) {
      if (ss.readOnly) return !1;
      let ks = [],
        os = [];
      for (let Es of KC(ss)) {
        if (ts ? Es.to == ss.doc.length : 0 == Es.from) continue;
        let Cs = ss.doc.lineAt(ts ? Es.to + 1 : Es.from - 1),
          Os = Cs.length + 1;
        if (ts) {
          ks.push({
            from: Es.to,
            to: Cs.to
          }, {
            from: Es.from,
            insert: Cs.text + ss.lineBreak
          });
          for (let Cs of Es.LT) os.push(Ps.j.range(Math.min(ss.doc.length, Cs.anchor + Os), Math.min(ss.doc.length, Cs.head + Os)))
        } else {
          ks.push({
            from: Cs.from,
            to: Es.from
          }, {
            from: Es.to,
            insert: ss.lineBreak + Cs.text
          });
          for (let ss of Es.LT) os.push(Ps.j.range(ss.anchor - Os, ss.head - Os))
        }
      }
      return !!ks.length && (Cs(ss.update({
        changes: ks,
        scrollIntoView: !0,
        selection: Ps.j.create(os, ss.selection.mainIndex),
        userEvent: "move.line"
      })), !0)
    }

    function LC(ss, Cs, ts) {
      if (ss.readOnly) return !1;
      let ks = [];
      for (let Es of KC(ss)) ts ? ks.push({
        from: Es.from,
        insert: ss.doc.slice(Es.from, Es.to) + ss.lineBreak
      }) : ks.push({
        from: Es.to,
        insert: ss.lineBreak + ss.doc.slice(Es.from, Es.to)
      });
      let os = ss.changes(ks);
      return Cs(ss.update({
        changes: os,
        selection: ss.selection.map(os, ts ? 1 : -1),
        scrollIntoView: !0,
        userEvent: "input.copyline"
      })), !0
    }
    const gC = UC(!1);

    function UC(ss) {
      return Cs => {
        let {
          state: ts,
          dispatch: ks
        } = Cs;
        if (ts.readOnly) return !1;
        let os = ts.changeByRange((Cs => {
          let {
            from: ks,
            to: os
          } = Cs, Es = ts.doc.lineAt(ks), Os = !ss && ks == os && function(ss, Cs) {
            if (/\(\)|\[\]|\{\}/.test(ss.sliceDoc(Cs - 1, Cs + 1))) return {
              from: Cs,
              to: Cs
            };
            let ts, ks = (0, zs.eb)(ss).resolveInner(Cs),
              os = ks.childBefore(Cs),
              Es = ks.childAfter(Cs);
            return os && Es && os.to <= Cs && Es.from >= Cs && (ts = os.type.prop(hs.i.closedBy)) && ts.indexOf(Es.name) > -1 && ss.doc.lineAt(os.to).from == ss.doc.lineAt(Es.from).from && !/\S/.test(ss.sliceDoc(os.to, Es.from)) ? {
              from: os.to,
              to: Es.from
            } : null
          }(ts, ks);
          ss && (ks = os = (os <= Es.to ? Es : ts.doc.lineAt(os)).to);
          let ps = new zs.i(ts, {
              simulateBreak: ks,
              simulateDoubleBreak: !!Os
            }),
            xs = (0, zs.K)(ps, ks);
          for (null == xs && (xs = (0, Ps.V)(/^\s*/.exec(ts.doc.lineAt(ks).text)[0], ts.tabSize)); os < Es.to && /\s/.test(Es.text[os - Es.from]);) os++;
          Os ? ({
            from: ks,
            to: os
          } = Os) : ks > Es.from && ks < Es.from + 100 && !/\S/.test(Es.text.slice(0, ks)) && (ks = Es.from);
          let Ds = ["", (0, zs.S)(ts, xs)];
          return Os && Ds.push((0, zs.S)(ts, ps.lineIndent(Es.from, -1))), {
            changes: {
              from: ks,
              to: os,
              insert: Ps.H.of(Ds)
            },
            range: Ps.j.cursor(ks + 1 + Ds[1].length)
          }
        }));
        return ks(ts.update(os, {
          scrollIntoView: !0,
          userEvent: "input"
        })), !0
      }
    }

    function yC(ss, Cs) {
      let ts = -1;
      return ss.changeByRange((ks => {
        let os = [];
        for (let Ps = ks.from; Ps <= ks.to;) {
          let Es = ss.doc.lineAt(Ps);
          Es.number > ts && (ks.empty || ks.to > Es.from) && (Cs(Es, os, ks), ts = Es.number), Ps = Es.to + 1
        }
        let Es = ss.changes(os);
        return {
          changes: os,
          range: Ps.j.range(Es.mapPos(ks.anchor, 1), Es.mapPos(ks.head, 1))
        }
      }))
    }
    const WC = ss => {
        let {
          state: Cs,
          dispatch: ts
        } = ss;
        return !Cs.readOnly && (ts(Cs.update(yC(Cs, ((ss, ts) => {
          ts.push({
            from: ss.from,
            insert: Cs.facet(zs.U)
          })
        })), {
          userEvent: "input.indent"
        })), !0)
      },
      iC = ss => {
        let {
          state: Cs,
          dispatch: ts
        } = ss;
        return !Cs.readOnly && (ts(Cs.update(yC(Cs, ((ss, ts) => {
          let ks = /^\s*/.exec(ss.text)[0];
          if (!ks) return;
          let os = (0, Ps.V)(ks, Cs.tabSize),
            Es = 0,
            Os = (0, zs.S)(Cs, Math.max(0, os - (0, zs.I)(Cs)));
          for (; Es < ks.length && Es < Os.length && ks.charCodeAt(Es) == Os.charCodeAt(Es);) Es++;
          ts.push({
            from: ss.from + Es,
            to: ss.from + ks.length,
            insert: Os.slice(Es)
          })
        })), {
          userEvent: "delete.dedent"
        })), !0)
      },
      rC = [{
        key: "Alt-ArrowLeft",
        mac: "Ctrl-ArrowLeft",
        run: ss => Zs(ss, (Cs => sC(ss.state, Cs, !Ys(ss)))),
        shift: ss => pC(ss, (Cs => sC(ss.state, Cs, !Ys(ss))))
      }, {
        key: "Alt-ArrowRight",
        mac: "Ctrl-ArrowRight",
        run: ss => Zs(ss, (Cs => sC(ss.state, Cs, Ys(ss)))),
        shift: ss => pC(ss, (Cs => sC(ss.state, Cs, Ys(ss))))
      }, {
        key: "Alt-ArrowUp",
        run: ss => {
          let {
            state: Cs,
            dispatch: ts
          } = ss;
          return RC(Cs, ts, !1)
        }
      }, {
        key: "Shift-Alt-ArrowUp",
        run: ss => {
          let {
            state: Cs,
            dispatch: ts
          } = ss;
          return LC(Cs, ts, !1)
        }
      }, {
        key: "Alt-ArrowDown",
        run: ss => {
          let {
            state: Cs,
            dispatch: ts
          } = ss;
          return RC(Cs, ts, !0)
        }
      }, {
        key: "Shift-Alt-ArrowDown",
        run: ss => {
          let {
            state: Cs,
            dispatch: ts
          } = ss;
          return LC(Cs, ts, !0)
        }
      }, {
        key: "Mod-Alt-ArrowUp",
        run: ss => lC(ss, !1)
      }, {
        key: "Mod-Alt-ArrowDown",
        run: ss => lC(ss, !0)
      }, {
        key: "Escape",
        run: ss => {
          let {
            state: Cs,
            dispatch: ts
          } = ss, ks = Cs.selection, os = null;
          return ks.LT.length > 1 ? os = Ps.j.create([ks.main]) : ks.main.empty || (os = Ps.j.create([Ps.j.cursor(ks.main.head)])), !!os && (ts(rs(Cs, os)), !0)
        }
      }, {
        key: "Mod-Enter",
        run: UC(!0)
      }, {
        key: "Alt-l",
        mac: "Ctrl-l",
        run: ss => {
          let {
            state: Cs,
            dispatch: ts
          } = ss, ks = KC(Cs).map((ss => {
            let {
              from: ts,
              to: ks
            } = ss;
            return Ps.j.range(ts, Math.min(ks + 1, Cs.doc.length))
          }));
          return ts(Cs.update({
            selection: Ps.j.create(ks),
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Mod-i",
        run: ss => {
          let {
            state: Cs,
            dispatch: ts
          } = ss, ks = is(Cs.selection, (ss => {
            let ts = (0, zs.eb)(Cs),
              ks = ts.resolveStack(ss.from, 1);
            if (ss.empty) {
              let Cs = ts.resolveStack(ss.from, -1);
              Cs.node.from >= ks.node.from && Cs.node.to <= ks.node.to && (ks = Cs)
            }
            for (let Cs = ks; Cs; Cs = Cs.next) {
              let {
                node: ts
              } = Cs;
              if ((ts.from < ss.from && ts.to >= ss.to || ts.to > ss.to && ts.from <= ss.from) && Cs.next) return Ps.j.range(ts.to, ts.from)
            }
            return ss
          }));
          return !ks.eq(Cs.selection) && (ts(rs(Cs, ks)), !0)
        },
        preventDefault: !0
      }, {
        key: "Mod-[",
        run: iC
      }, {
        key: "Mod-]",
        run: WC
      }, {
        key: "Mod-Alt-\\",
        run: ss => {
          let {
            state: Cs,
            dispatch: ts
          } = ss;
          if (Cs.readOnly) return !1;
          let ks = Object.create(null),
            os = new zs.i(Cs, {
              overrideIndentation: ss => {
                let Cs = ks[ss];
                return null == Cs ? -1 : Cs
              }
            }),
            Es = yC(Cs, ((ss, ts, Es) => {
              let Ps = (0, zs.K)(os, ss.from);
              if (null == Ps) return;
              /\S/.test(ss.text) || (Ps = 0);
              let Os = /^\s*/.exec(ss.text)[0],
                hs = (0, zs.S)(Cs, Ps);
              (Os != hs || Es.from < ss.from + Os.length) && (ks[ss.from] = Ps, ts.push({
                from: ss.from,
                to: ss.from + Os.length,
                insert: hs
              }))
            }));
          return Es.changes.empty || ts(Cs.update(Es, {
            userEvent: "indent"
          })), !0
        }
      }, {
        key: "Shift-Mod-k",
        run: ss => {
          if (ss.state.readOnly) return !1;
          let {
            state: Cs
          } = ss, ts = Cs.changes(KC(Cs).map((ss => {
            let {
              from: ts,
              to: ks
            } = ss;
            return ts > 0 ? ts-- : ks < Cs.doc.length && ks++, {
              from: ts,
              to: ks
            }
          }))), ks = is(Cs.selection, (Cs => {
            let ts;
            if (ss.lineWrapping) {
              let ks = ss.lineBlockAt(Cs.head),
                os = ss.coordsAtPos(Cs.head, Cs.assoc || 1);
              os && (ts = ks.bottom + ss.documentTop - os.bottom + ss.defaultLineHeight / 2)
            }
            return ss.moveVertically(Cs, !0, ts)
          })).map(ts);
          return ss.dispatch({
            changes: ts,
            selection: ks,
            scrollIntoView: !0,
            userEvent: "delete.line"
          }), !0
        }
      }, {
        key: "Shift-Mod-\\",
        run: ss => {
          let {
            state: Cs,
            dispatch: ts
          } = ss;
          return hC(Cs, ts, !1)
        }
      }, {
        key: "Mod-/",
        run: ss => {
          let {
            state: Cs
          } = ss, ts = Cs.doc.lineAt(Cs.selection.main.from), ks = fs(ss.state, ts.from);
          return ks.line ? xs(ss) : !!ks.block && qs(ss)
        }
      }, {
        key: "Alt-A",
        run: Ds
      }, {
        key: "Ctrl-m",
        mac: "Shift-Alt-m",
        run: ss => (ss.setTabFocusMode(), !0)
      }].concat([{
        key: "ArrowLeft",
        run: ds,
        shift: DC,
        preventDefault: !0
      }, {
        key: "Mod-ArrowLeft",
        mac: "Alt-ArrowLeft",
        run: ss => Ns(ss, !Ys(ss)),
        shift: ss => fC(ss, !Ys(ss)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowLeft",
        run: ss => Zs(ss, (Cs => zC(ss, Cs, !Ys(ss)))),
        shift: ss => pC(ss, (Cs => zC(ss, Cs, !Ys(ss)))),
        preventDefault: !0
      }, {
        key: "ArrowRight",
        run: es,
        shift: qC,
        preventDefault: !0
      }, {
        key: "Mod-ArrowRight",
        mac: "Alt-ArrowRight",
        run: ss => Ns(ss, Ys(ss)),
        shift: ss => fC(ss, Ys(ss)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowRight",
        run: ss => Zs(ss, (Cs => zC(ss, Cs, Ys(ss)))),
        shift: ss => pC(ss, (Cs => zC(ss, Cs, Ys(ss)))),
        preventDefault: !0
      }, {
        key: "ArrowUp",
        run: tC,
        shift: TC,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowUp",
        run: SC,
        shift: nC
      }, {
        mac: "Ctrl-ArrowUp",
        run: PC,
        shift: XC
      }, {
        key: "ArrowDown",
        run: kC,
        shift: MC,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowDown",
        run: uC,
        shift: vC
      }, {
        mac: "Ctrl-ArrowDown",
        run: OC,
        shift: AC
      }, {
        key: "PageUp",
        run: PC,
        shift: XC
      }, {
        key: "PageDown",
        run: OC,
        shift: AC
      }, {
        key: "Home",
        run: ss => Zs(ss, (Cs => zC(ss, Cs, !1))),
        shift: ss => pC(ss, (Cs => zC(ss, Cs, !1))),
        preventDefault: !0
      }, {
        key: "Mod-Home",
        run: SC,
        shift: nC
      }, {
        key: "End",
        run: ss => Zs(ss, (Cs => zC(ss, Cs, !0))),
        shift: ss => pC(ss, (Cs => zC(ss, Cs, !0))),
        preventDefault: !0
      }, {
        key: "Mod-End",
        run: uC,
        shift: vC
      }, {
        key: "Enter",
        run: gC,
        shift: gC
      }, {
        key: "Mod-a",
        run: ss => {
          let {
            state: Cs,
            dispatch: ts
          } = ss;
          return ts(Cs.update({
            selection: {
              anchor: 0,
              head: Cs.doc.length
            },
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Backspace",
        run: FC,
        shift: FC,
        preventDefault: !0
      }, {
        key: "Delete",
        run: BC,
        preventDefault: !0
      }, {
        key: "Mod-Backspace",
        mac: "Alt-Backspace",
        run: cC,
        preventDefault: !0
      }, {
        key: "Mod-Delete",
        mac: "Alt-Delete",
        run: ss => bC(ss, !0),
        preventDefault: !0
      }, {
        mac: "Mod-Backspace",
        run: ss => VC(ss, (Cs => {
          let ts = ss.moveToLineBoundary(Cs, !1).head;
          return Cs.head > ts ? ts : Math.max(0, Cs.head - 1)
        })),
        preventDefault: !0
      }, {
        mac: "Mod-Delete",
        run: ss => VC(ss, (Cs => {
          let ts = ss.moveToLineBoundary(Cs, !0).head;
          return Cs.head < ts ? ts : Math.min(ss.state.doc.length, Cs.head + 1)
        })),
        preventDefault: !0
      }].concat([{
        key: "Ctrl-b",
        run: ds,
        shift: DC,
        preventDefault: !0
      }, {
        key: "Ctrl-f",
        run: es,
        shift: qC
      }, {
        key: "Ctrl-p",
        run: tC,
        shift: TC
      }, {
        key: "Ctrl-n",
        run: kC,
        shift: MC
      }, {
        key: "Ctrl-a",
        run: ss => Zs(ss, (Cs => Ps.j.cursor(ss.lineBlockAt(Cs.head).from, 1))),
        shift: ss => pC(ss, (Cs => Ps.j.cursor(ss.lineBlockAt(Cs.head).from)))
      }, {
        key: "Ctrl-e",
        run: ss => Zs(ss, (Cs => Ps.j.cursor(ss.lineBlockAt(Cs.head).to, -1))),
        shift: ss => pC(ss, (Cs => Ps.j.cursor(ss.lineBlockAt(Cs.head).to)))
      }, {
        key: "Ctrl-d",
        run: BC
      }, {
        key: "Ctrl-h",
        run: FC
      }, {
        key: "Ctrl-k",
        run: ss => VC(ss, (Cs => {
          let ts = ss.lineBlockAt(Cs.head).to;
          return Cs.head < ts ? ts : Math.min(ss.state.doc.length, Cs.head + 1)
        }))
      }, {
        key: "Ctrl-Alt-h",
        run: cC
      }, {
        key: "Ctrl-o",
        run: ss => {
          let {
            state: Cs,
            dispatch: ts
          } = ss;
          if (Cs.readOnly) return !1;
          let ks = Cs.changeByRange((ss => ({
            changes: {
              from: ss.from,
              to: ss.to,
              insert: Ps.H.of(["", ""])
            },
            range: Ps.j.cursor(ss.from)
          })));
          return ts(Cs.update(ks, {
            scrollIntoView: !0,
            userEvent: "input"
          })), !0
        }
      }, {
        key: "Ctrl-t",
        run: ss => {
          let {
            state: Cs,
            dispatch: ts
          } = ss;
          if (Cs.readOnly) return !1;
          let ks = Cs.changeByRange((ss => {
            if (!ss.empty || 0 == ss.from || ss.from == Cs.doc.length) return {
              range: ss
            };
            let ts = ss.from,
              ks = Cs.doc.lineAt(ts),
              os = ts == ks.from ? ts - 1 : (0, Ps.X)(ks.text, ts - ks.from, !1) + ks.from,
              Es = ts == ks.to ? ts + 1 : (0, Ps.X)(ks.text, ts - ks.from, !0) + ks.from;
            return {
              changes: {
                from: os,
                to: Es,
                insert: Cs.doc.slice(ts, Es).append(Cs.doc.slice(os, ts))
              },
              range: Ps.j.cursor(Es)
            }
          }));
          return !ks.changes.empty && (ts(Cs.update(ks, {
            scrollIntoView: !0,
            userEvent: "move.character"
          })), !0)
        }
      }, {
        key: "Ctrl-v",
        run: OC
      }].map((ss => ({
        mac: ss.key,
        run: ss.run,
        shift: ss.shift
      }))))),
      ZC = {
        key: "Tab",
        run: WC,
        shift: iC
      };
    var QC = ts(56090),
      JC = ts(56025),
      IC = ts(56093),
      YC = function(ss) {
        void 0 === ss && (ss = {});
        var {
          crosshairCursor: Cs = !1
        } = ss, ts = [];
        !1 !== ss.closeBracketsKeymap && (ts = ts.concat(JC.h)), !1 !== ss.defaultKeymap && (ts = ts.concat(rC)), !1 !== ss.searchKeymap && (ts = ts.concat(QC.g)), !1 !== ss.historyKeymap && (ts = ts.concat(Ws)), !1 !== ss.foldKeymap && (ts = ts.concat(zs.C)), !1 !== ss.completionKeymap && (ts = ts.concat(JC.r)), !1 !== ss.lintKeymap && (ts = ts.concat(IC.e));
        var ks = [];
        return !1 !== ss.lineNumbers && ks.push((0, Os.W)()), !1 !== ss.highlightActiveLineGutter && ks.push((0, Os.M)()), !1 !== ss.highlightSpecialChars && ks.push((0, Os.Q)()), !1 !== ss.history && ks.push(function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return [us, Ss.of(ss), Os.i.domEventHandlers({
            beforeinput(ss, Cs) {
              let ts = "historyUndo" == ss.inputType ? vs : "historyRedo" == ss.inputType ? ls : null;
              return !!ts && (ss.preventDefault(), ts(Cs))
            }
          })]
        }()), !1 !== ss.foldGutter && ks.push((0, zs.y)()), !1 !== ss.drawSelection && ks.push((0, Os.z)()), !1 !== ss.dropCursor && ks.push((0, Os.A)()), !1 !== ss.allowMultipleSelections && ks.push(Ps.m.allowMultipleSelections.of(!0)), !1 !== ss.indentOnInput && ks.push((0, zs.P)()), !1 !== ss.syntaxHighlighting && ks.push((0, zs.$)(zs.r, {
          fallback: !0
        })), !1 !== ss.bracketMatching && ks.push((0, zs.o)()), !1 !== ss.closeBrackets && ks.push((0, JC.l)()), !1 !== ss.autocompletion && ks.push((0, JC.e)()), !1 !== ss.rectangularSelection && ks.push((0, Os.bb)()), !1 !== Cs && ks.push((0, Os.v)()), !1 !== ss.highlightActiveLine && ks.push((0, Os.O)()), !1 !== ss.highlightSelectionMatches && ks.push((0, QC.e)()), ss.tabSize && "number" === typeof ss.tabSize && ks.push(zs.U.of(" ".repeat(ss.tabSize))), ks.concat([Os.V.of(ts.flat())]).filter(Boolean)
      },
      dC = ts(56067);
    const eC = "#e5c07b",
      NC = "#e06c75",
      mC = "#56b6c2",
      jC = "#ffffff",
      st = "#abb2bf",
      Ct = "#7d8799",
      tt = "#61afef",
      kt = "#98c379",
      ot = "#d19a66",
      Et = "#c678dd",
      Pt = "#21252b",
      Ot = "#2c313a",
      zt = "#282c34",
      ht = "#353a42",
      pt = "#3E4451",
      xt = "#528bff",
      Dt = Os.i.theme({
        "&": {
          color: st,
          backgroundColor: zt
        },
        ".cm-content": {
          caretColor: xt
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: xt
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: pt
        },
        ".cm-panels": {
          backgroundColor: Pt,
          color: st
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
          backgroundColor: zt,
          color: Ct,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: Ot
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#ddd"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: ht
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: ht,
          borderBottomColor: ht
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: Ot,
            color: st
          }
        }
      }, {
        dark: !0
      }),
      qt = zs.e.define([{
        tag: dC.i.keyword,
        color: Et
      }, {
        tag: [dC.i.name, dC.i.deleted, dC.i.character, dC.i.propertyName, dC.i.macroName],
        color: NC
      }, {
        tag: [dC.i.function(dC.i.variableName), dC.i.labelName],
        color: tt
      }, {
        tag: [dC.i.color, dC.i.constant(dC.i.name), dC.i.standard(dC.i.name)],
        color: ot
      }, {
        tag: [dC.i.definition(dC.i.name), dC.i.separator],
        color: st
      }, {
        tag: [dC.i.typeName, dC.i.className, dC.i.number, dC.i.changed, dC.i.annotation, dC.i.modifier, dC.i.self, dC.i.namespace],
        color: eC
      }, {
        tag: [dC.i.operator, dC.i.operatorKeyword, dC.i.url, dC.i.escape, dC.i.regexp, dC.i.link, dC.i.special(dC.i.string)],
        color: mC
      }, {
        tag: [dC.i.meta, dC.i.comment],
        color: Ct
      }, {
        tag: dC.i.strong,
        fontWeight: "bold"
      }, {
        tag: dC.i.emphasis,
        fontStyle: "italic"
      }, {
        tag: dC.i.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: dC.i.link,
        color: Ct,
        textDecoration: "underline"
      }, {
        tag: dC.i.heading,
        fontWeight: "bold",
        color: NC
      }, {
        tag: [dC.i.atom, dC.i.bool, dC.i.special(dC.i.variableName)],
        color: ot
      }, {
        tag: [dC.i.processingInstruction, dC.i.string, dC.i.inserted],
        color: kt
      }, {
        tag: dC.i.invalid,
        color: jC
      }]),
      ft = [Dt, (0, zs.$)(qt)];
    var Ht = Os.i.theme({
      "&": {
        backgroundColor: "#fff"
      }
    }, {
      dark: !1
    });
    class Tt {
      constructor(ss, Cs) {
        this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = Cs, this.timeoutMS = Cs, this.callbacks.push(ss)
      }
      kD() {
        if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
          this.isTimeExhausted = !0;
          var ss = this.callbacks.slice();
          this.callbacks.length = 0, ss.forEach((ss => {
            try {
              ss()
            } catch (Cs) {
              console.error("TimeoutLatch callback error:", Cs)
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
    class Mt {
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
            ss.kD(), ss.isDone && this.remove(ss)
          }))
        }), 1))
      }
      stop() {
        null !== this.interval && (clearInterval(this.interval), this.interval = null)
      }
    }
    var wt = null,
      Xt = Ps.d.define(),
      At = [];

    function St(ss) {
      var {
        value: Cs,
        selection: ts,
        onChange: ks,
        onStatistics: os,
        onCreateEditor: zs,
        onUpdate: hs,
        extensions: ps = At,
        autoFocus: xs,
        theme: Ds = "light",
        height: qs = null,
        minHeight: fs = null,
        maxHeight: Hs = null,
        width: Ts = null,
        minWidth: Ms = null,
        maxWidth: ws = null,
        placeholder: Xs = "",
        editable: As = !0,
        readOnly: Ss = !1,
        indentWithTab: us = !0,
        basicSetup: ns = !0,
        root: vs,
        initialState: ls
      } = ss, [Vs, Gs] = (0, Es.useState)(), [as, Fs] = (0, Es.useState)(), [Bs, bs] = (0, Es.useState)(), cs = (0, Es.useState)((() => ({
        current: null
      })))[0], Ks = (0, Es.useState)((() => ({
        current: null
      })))[0], Rs = Os.i.theme({
        "&": {
          height: qs,
          minHeight: fs,
          maxHeight: Hs,
          width: Ts,
          minWidth: Ms,
          maxWidth: ws
        },
        "& .cm-scroller": {
          height: "100% !important"
        }
      }), Ls = Os.i.updateListener.of((ss => {
        if (ss.docChanged && "function" === typeof ks && !ss.transactions.some((ss => ss.annotation(Xt)))) {
          cs.current ? cs.current.reset() : (cs.current = new Tt((() => {
            if (Ks.current) {
              var ss = Ks.current;
              Ks.current = null, ss()
            }
            cs.current = null
          }), 200), ("undefined" === typeof window ? new Mt : (wt || (wt = new Mt), wt)).add(cs.current));
          var Cs = ss.state.doc.toString();
          ks(Cs, ss)
        }
        os && os((ss => ({
          line: ss.state.doc.lineAt(ss.state.selection.main.from),
          lineCount: ss.state.doc.lines,
          lineBreak: ss.state.lineBreak,
          length: ss.state.doc.length,
          readOnly: ss.state.readOnly,
          tabSize: ss.state.tabSize,
          selection: ss.state.selection,
          selectionAsSingle: ss.state.selection.asSingle().main,
          LT: ss.state.selection.LT,
          selectionCode: ss.state.sliceDoc(ss.state.selection.main.from, ss.state.selection.main.to),
          selections: ss.state.selection.LT.map((Cs => ss.state.sliceDoc(Cs.from, Cs.to))),
          selectedText: ss.state.selection.LT.some((ss => !ss.empty))
        }))(ss))
      })), gs = function(ss) {
        void 0 === ss && (ss = {});
        var {
          indentWithTab: Cs = !0,
          editable: ts = !0,
          readOnly: ks = !1,
          theme: os = "light",
          placeholder: Es = "",
          basicSetup: zs = !0
        } = ss, hs = [];
        switch (Cs && hs.unshift(Os.V.of([ZC])), zs && ("boolean" === typeof zs ? hs.unshift(YC()) : hs.unshift(YC(zs))), Es && hs.unshift((0, Os.ab)(Es)), os) {
          case "light":
            hs.push(Ht);
            break;
          case "dark":
            hs.push(ft);
            break;
          case "none":
            break;
          default:
            hs.push(os)
        }
        return !1 === ts && hs.push(Os.i.editable.of(!1)), ks && hs.push(Ps.m.readOnly.of(!0)), [...hs]
      }({
        theme: Ds,
        editable: As,
        readOnly: Ss,
        placeholder: Xs,
        indentWithTab: us,
        basicSetup: ns
      }), Us = [Ls, Rs, ...gs];
      return hs && "function" === typeof hs && Us.push(Os.i.updateListener.of(hs)), Us = Us.concat(ps), (0, Es.useLayoutEffect)((() => {
        if (Vs && !Bs) {
          var ss = {
              doc: Cs,
              selection: ts,
              extensions: Us
            },
            ks = ls ? Ps.m.fromJSON(ls.json, ss, ls.fields) : Ps.m.create(ss);
          if (bs(ks), !as) {
            var os = new Os.i({
              state: ks,
              parent: Vs,
              root: vs
            });
            Fs(os), zs && zs(os, ks)
          }
        }
        return () => {
          as && (bs(void 0), Fs(void 0))
        }
      }), [Vs, Bs]), (0, Es.useEffect)((() => {
        ss.container && Gs(ss.container)
      }), [ss.container]), (0, Es.useEffect)((() => () => {
        as && (as.destroy(), Fs(void 0)), cs.current && (cs.current.cancel(), cs.current = null)
      }), [as]), (0, Es.useEffect)((() => {
        xs && as && as.focus()
      }), [xs, as]), (0, Es.useEffect)((() => {
        as && as.dispatch({
          effects: Ps.C.reconfigure.of(Us)
        })
      }), [Ds, ps, qs, fs, Hs, Ts, Ms, ws, Xs, As, Ss, us, ns, ks, hs]), (0, Es.useEffect)((() => {
        if (void 0 !== Cs) {
          var ss = as ? as.state.doc.toString() : "";
          if (as && Cs !== ss) {
            var ts = () => {
              as && Cs !== as.state.doc.toString() && as.dispatch({
                changes: {
                  from: 0,
                  to: as.state.doc.toString().length,
                  insert: Cs || ""
                },
                annotations: [Xt.of(!0)]
              })
            };
            cs.current && !cs.current.isDone ? Ks.current = ts : ts()
          }
        }
      }), [Cs, as]), {
        state: Bs,
        setState: bs,
        view: as,
        setView: Fs,
        container: Vs,
        setContainer: Gs
      }
    }
    var ut = ts(1516),
      nt = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly", "root", "initialState"],
      vt = (0, Es.forwardRef)(((ss, Cs) => {
        var {
          className: ts,
          value: Ps = "",
          selection: Os,
          extensions: zs = [],
          onChange: hs,
          onStatistics: ps,
          onCreateEditor: xs,
          onUpdate: Ds,
          autoFocus: qs,
          theme: fs = "light",
          height: Hs,
          minHeight: Ts,
          maxHeight: Ms,
          width: ws,
          minWidth: Xs,
          maxWidth: As,
          basicSetup: Ss,
          placeholder: us,
          indentWithTab: ns,
          editable: vs,
          readOnly: ls,
          root: Vs,
          initialState: Gs
        } = ss, as = (0, os.d)(ss, nt), Fs = (0, Es.useRef)(null), {
          state: Bs,
          view: bs,
          container: cs,
          setContainer: Ks
        } = St({
          root: Vs,
          value: Ps,
          autoFocus: qs,
          theme: fs,
          height: Hs,
          minHeight: Ts,
          maxHeight: Ms,
          width: ws,
          minWidth: Xs,
          maxWidth: As,
          basicSetup: Ss,
          placeholder: us,
          indentWithTab: ns,
          editable: vs,
          readOnly: ls,
          selection: Os,
          onChange: hs,
          onStatistics: ps,
          onCreateEditor: xs,
          onUpdate: Ds,
          extensions: zs,
          initialState: Gs
        });
        (0, Es.useImperativeHandle)(Cs, (() => ({
          editor: Fs.current,
          state: Bs,
          view: bs
        })), [Fs, cs, Bs, bs]);
        var Rs = (0, Es.useCallback)((ss => {
          Fs.current = ss, Ks(ss)
        }), [Ks]);
        if ("string" !== typeof Ps) throw new Error("value must be typeof string but got " + typeof Ps);
        var Ls = "string" === typeof fs ? "cm-theme-" + fs : "cm-theme";
        return (0, ut.jsx)("div", (0, ks.d)({
          ref: Rs,
          className: Ls + (ts ? " " + ts : "")
        }, as))
      }));
    vt.displayName = "CodeMirror";
    const lt = vt
  },
  56046: (ss, Cs, ts) => {
    function ks() {
      var ss = arguments[0];
      "string" == typeof ss && (ss = document.createElement(ss));
      var Cs = 1,
        ts = arguments[1];
      if (ts && "object" == typeof ts && null == ts.nodeType && !Array.isArray(ts)) {
        for (var ks in ts)
          if (Object.prototype.hasOwnProperty.call(ts, ks)) {
            var Es = ts[ks];
            "string" == typeof Es ? ss.setAttribute(ks, Es) : null != Es && (ss[ks] = Es)
          } Cs++
      }
      for (; Cs < arguments.length; Cs++) os(ss, arguments[Cs]);
      return ss
    }

    function os(ss, Cs) {
      if ("string" == typeof Cs) ss.appendChild(document.createTextNode(Cs));
      else if (null == Cs);
      else if (null != Cs.nodeType) ss.appendChild(Cs);
      else {
        if (!Array.isArray(Cs)) throw new RangeError("Unsupported child node: " + Cs);
        for (var ts = 0; ts < Cs.length; ts++) os(ss, Cs[ts])
      }
    }
    ts.d(Cs, {
      d: () => ks
    })
  },
  56041: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Ps
    });
    const ks = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
      os = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
      Es = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
    class Ps {
      constructor(ss, Cs) {
        this.rules = [];
        let {
          finish: ts
        } = Cs || {};

        function ks(ss) {
          return /^@/.test(ss) ? [ss] : ss.split(/,\s*/)
        }

        function os(ss, Cs, Es, Ps) {
          let Os = [],
            zs = /^@(\w+)\b/.exec(ss[0]),
            hs = zs && "keyframes" == zs[1];
          if (zs && null == Cs) return Es.push(ss[0] + ";");
          for (let ts in Cs) {
            let Ps = Cs[ts];
            if (/&/.test(ts)) os(ts.split(/,\s*/).map((Cs => ss.map((ss => Cs.replace(/&/, ss))))).reduce(((ss, Cs) => ss.concat(Cs))), Ps, Es);
            else if (Ps && "object" == typeof Ps) {
              if (!zs) throw new RangeError("The value of a property (" + ts + ") should be a primitive value.");
              os(ks(ts), Ps, Os, hs)
            } else null != Ps && Os.push(ts.replace(/_.*/, "").replace(/[A-Z]/g, (ss => "-" + ss.toLowerCase())) + ": " + Ps + ";")
          }(Os.length || hs) && Es.push((!ts || zs || Ps ? ss : ss.map(ts)).join(", ") + " {" + Os.join(" ") + "}")
        }
        for (let Es in ss) os(ks(Es), ss[Es], this.rules)
      }
      getRules() {
        return this.rules.join("\n")
      }
      static newName() {
        let ss = Es[ks] || 1;
        return Es[ks] = ss + 1, "\u037c" + ss.toString(36)
      }
      static mount(ss, Cs, ts) {
        let ks = ss[os],
          Es = ts && ts.nonce;
        ks ? Es && ks.setNonce(Es) : ks = new zs(ss, Es), ks.mount(Array.isArray(Cs) ? Cs : [Cs], ss)
      }
    }
    let Os = new Map;
    class zs {
      constructor(ss, Cs) {
        let ts = ss.ownerDocument || ss,
          ks = ts.defaultView;
        if (!ss.head && ss.adoptedStyleSheets && ks.CSSStyleSheet) {
          let Cs = Os.get(ts);
          if (Cs) return ss[os] = Cs;
          this.sheet = new ks.CSSStyleSheet, Os.set(ts, this)
        } else this.styleTag = ts.createElement("style"), Cs && this.styleTag.setAttribute("nonce", Cs);
        this.modules = [], ss[os] = this
      }
      mount(ss, Cs) {
        let ts = this.sheet,
          ks = 0,
          os = 0;
        for (let Es = 0; Es < ss.length; Es++) {
          let Cs = ss[Es],
            Ps = this.modules.indexOf(Cs);
          if (Ps < os && Ps > -1 && (this.modules.splice(Ps, 1), os--, Ps = -1), -1 == Ps) {
            if (this.modules.splice(os++, 0, Cs), ts)
              for (let ss = 0; ss < Cs.rules.length; ss++) ts.insertRule(Cs.rules[ss], ks++)
          } else {
            for (; os < Ps;) ks += this.modules[os++].rules.length;
            ks += Cs.rules.length, os++
          }
        }
        if (ts) Cs.adoptedStyleSheets.indexOf(this.sheet) < 0 && (Cs.adoptedStyleSheets = [this.sheet, ...Cs.adoptedStyleSheets]);
        else {
          let ss = "";
          for (let Cs = 0; Cs < this.modules.length; Cs++) ss += this.modules[Cs].getRules() + "\n";
          this.styleTag.textContent = ss;
          let ts = Cs.head || Cs;
          this.styleTag.parentNode != ts && ts.insertBefore(this.styleTag, ts.firstChild)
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