export const id = 647;
export const ids = [647];
export const modules = {
  56058: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => yj,
      f: () => Sj,
      i: () => Oj,
      k: () => rs,
      n: () => Zj,
      p: () => Es,
      q: () => Kj
    });
    var fs = xs(56060),
      Bs = xs(56069),
      Gs = xs(56088);
    class Ys {
      constructor(ss, ds, xs, fs) {
        this.state = ss, this.pos = ds, this.explicit = xs, this.view = fs, this.abortListeners = [], this.abortOnDocChange = !1
      }
      tokenBefore(ss) {
        let ds = (0, Gs.pb)(this.state).resolveInner(this.pos, -1);
        for (; ds && ss.indexOf(ds.name) < 0;) ds = ds.parent;
        return ds ? {
          from: ds.from,
          to: this.pos,
          text: this.state.sliceDoc(ds.from, this.pos),
          type: ds.type
        } : null
      }
      matchBefore(ss) {
        let ds = this.state.doc.lineAt(this.pos),
          xs = Math.max(ds.from, this.pos - 250),
          fs = ds.text.slice(xs - ds.from, this.pos - ds.from),
          Bs = fs.search(Ks(ss, !1));
        return Bs < 0 ? null : {
          from: xs + Bs,
          to: this.pos,
          text: fs.slice(Bs)
        }
      }
      get aborted() {
        return null == this.abortListeners
      }
      addEventListener(ss, ds, xs) {
        "abort" == ss && this.abortListeners && (this.abortListeners.push(ds), xs && xs.onDocChange && (this.abortOnDocChange = !0))
      }
    }

    function Xs(ss) {
      let ds = Object.keys(ss).join(""),
        xs = /\w/.test(ds);
      return xs && (ds = ds.replace(/\w/g, "")), `[${xs?"\\w":""}${ds.replace(/[^\w\s]/g,"\\$&")}]`
    }

    function rs(ss) {
      let ds = ss.map((ss => "string" == typeof ss ? {
          label: ss
        } : ss)),
        [xs, fs] = ds.every((ss => /^\w+$/.test(ss.label))) ? [/\w*$/, /\w+$/] : function(ss) {
          let ds = Object.create(null),
            xs = Object.create(null);
          for (let {
              label: Bs
            }
            of ss) {
            ds[Bs[0]] = !0;
            for (let ss = 1; ss < Bs.length; ss++) xs[Bs[ss]] = !0
          }
          let fs = Xs(ds) + Xs(xs) + "*$";
          return [new RegExp("^" + fs), new RegExp(fs)]
        }(ds);
      return ss => {
        let Bs = ss.matchBefore(fs);
        return Bs || ss.explicit ? {
          from: Bs ? Bs.from : ss.pos,
          options: ds,
          validFor: xs
        } : null
      }
    }

    function Es(ss, ds) {
      return xs => {
        for (let ds = (0, Gs.pb)(xs.state).resolveInner(xs.pos, -1); ds; ds = ds.parent) {
          if (ss.indexOf(ds.name) > -1) return null;
          if (ds.type.isTop) break
        }
        return ds(xs)
      }
    }
    class qs {
      constructor(ss, ds, xs, fs) {
        this.completion = ss, this.source = ds, this.match = xs, this.score = fs
      }
    }

    function Ns(ss) {
      return ss.selection.main.from
    }

    function Ks(ss, ds) {
      var xs;
      let {
        source: fs
      } = ss, Bs = ds && "^" != fs[0], Gs = "$" != fs[fs.length - 1];
      return Bs || Gs ? new RegExp(`${Bs?"^":""}(?:${fs})${Gs?"$":""}`, null !== (xs = ss.flags) && void 0 !== xs ? xs : ss.ignoreCase ? "i" : "") : ss
    }
    const ws = fs.d.define();

    function Ls(ss, ds, xs, Bs) {
      let {
        main: Gs
      } = ss.selection, Ys = xs - Gs.from, Xs = Bs - Gs.from;
      return {
        ...ss.changeByRange((rs => {
          if (rs != Gs && xs != Bs && ss.sliceDoc(rs.from + Ys, rs.from + Xs) != ss.sliceDoc(xs, Bs)) return {
            range: rs
          };
          let Es = ss.toText(ds);
          return {
            changes: {
              from: rs.from + Ys,
              to: Bs == Gs.from ? rs.to : rs.from + Xs,
              insert: Es
            },
            range: fs.j.cursor(rs.from + Ys + Es.length)
          }
        })),
        scrollIntoView: !0,
        userEvent: "input.complete"
      }
    }
    const Vs = new WeakMap;

    function Fs(ss) {
      if (!Array.isArray(ss)) return ss;
      let ds = Vs.get(ss);
      return ds || Vs.set(ss, ds = rs(ss)), ds
    }
    const is = fs.F.define(),
      Os = fs.F.define();
    class ps {
      constructor(ss) {
        this.pattern = ss, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
        for (let ds = 0; ds < ss.length;) {
          let xs = (0, fs.K)(ss, ds),
            Bs = (0, fs.M)(xs);
          this.chars.push(xs);
          let Gs = ss.slice(ds, ds + Bs),
            Ys = Gs.toUpperCase();
          this.folded.push((0, fs.K)(Ys == Gs ? Gs.toLowerCase() : Ys, 0)), ds += Bs
        }
        this.astral = ss.length != this.chars.length
      }
      ret(ss, ds) {
        return this.score = ss, this.matched = ds, this
      }
      match(ss) {
        if (0 == this.pattern.length) return this.ret(-100, []);
        if (ss.length < this.pattern.length) return null;
        let {
          chars: ds,
          folded: xs,
          any: Bs,
          precise: Gs,
          byWord: Ys
        } = this;
        if (1 == ds.length) {
          let Bs = (0, fs.K)(ss, 0),
            Gs = (0, fs.M)(Bs),
            Ys = Gs == ss.length ? 0 : -100;
          if (Bs == ds[0]);
          else {
            if (Bs != xs[0]) return null;
            Ys += -200
          }
          return this.ret(Ys, [0, Gs])
        }
        let Xs = ss.indexOf(this.pattern);
        if (0 == Xs) return this.ret(ss.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
        let rs = ds.length,
          Es = 0;
        if (Xs < 0) {
          for (let Gs = 0, Ys = Math.min(ss.length, 200); Gs < Ys && Es < rs;) {
            let Ys = (0, fs.K)(ss, Gs);
            Ys != ds[Es] && Ys != xs[Es] || (Bs[Es++] = Gs), Gs += (0, fs.M)(Ys)
          }
          if (Es < rs) return null
        }
        let qs = 0,
          Ns = 0,
          Ks = !1,
          ws = 0,
          Ls = -1,
          Vs = -1,
          Fs = /[a-z]/.test(ss),
          is = !0;
        for (let Os = 0, ps = Math.min(ss.length, 200), us = 0; Os < ps && Ns < rs;) {
          let Bs = (0, fs.K)(ss, Os);
          Xs < 0 && (qs < rs && Bs == ds[qs] && (Gs[qs++] = Os), ws < rs && (Bs == ds[ws] || Bs == xs[ws] ? (0 == ws && (Ls = Os), Vs = Os + 1, ws++) : ws = 0));
          let Es, ps = Bs < 255 ? Bs >= 48 && Bs <= 57 || Bs >= 97 && Bs <= 122 ? 2 : Bs >= 65 && Bs <= 90 ? 1 : 0 : (Es = (0, fs.$)(Bs)) != Es.toLowerCase() ? 1 : Es != Es.toUpperCase() ? 2 : 0;
          (!Os || 1 == ps && Fs || 0 == us && 0 != ps) && (ds[Ns] == Bs || xs[Ns] == Bs && (Ks = !0) ? Ys[Ns++] = Os : Ys.length && (is = !1)), us = ps, Os += (0, fs.M)(Bs)
        }
        return Ns == rs && 0 == Ys[0] && is ? this.result((Ks ? -200 : 0) - 100, Ys, ss) : ws == rs && 0 == Ls ? this.ret(-200 - ss.length + (Vs == ss.length ? 0 : -100), [0, Vs]) : Xs > -1 ? this.ret(-700 - ss.length, [Xs, Xs + this.pattern.length]) : ws == rs ? this.ret(-900 - ss.length, [Ls, Vs]) : Ns == rs ? this.result((Ks ? -200 : 0) - 100 - 700 + (is ? 0 : -1100), Ys, ss) : 2 == ds.length ? null : this.result((Bs[0] ? -700 : 0) - 200 - 1100, Bs, ss)
      }
      result(ss, ds, xs) {
        let Bs = [],
          Gs = 0;
        for (let Ys of ds) {
          let ss = Ys + (this.astral ? (0, fs.M)((0, fs.K)(xs, Ys)) : 1);
          Gs && Bs[Gs - 1] == Ys ? Bs[Gs - 1] = ss : (Bs[Gs++] = Ys, Bs[Gs++] = ss)
        }
        return this.ret(ss - xs.length, Bs)
      }
    }
    class us {
      constructor(ss) {
        this.pattern = ss, this.matched = [], this.score = 0, this.folded = ss.toLowerCase()
      }
      match(ss) {
        if (ss.length < this.pattern.length) return null;
        let ds = ss.slice(0, this.pattern.length),
          xs = ds == this.pattern ? 0 : ds.toLowerCase() == this.folded ? -200 : null;
        return null == xs ? null : (this.matched = [0, ds.length], this.score = xs + (ss.length == this.pattern.length ? 0 : -100), this)
      }
    }
    const gs = fs.r.define({
      combine: ss => (0, fs.Q)(ss, {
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
        positionInfo: Rs,
        filterStrict: !1,
        compareCompletions: (ss, ds) => (ss.sortText || ss.label).localeCompare(ds.sortText || ds.label),
        interactionDelay: 75,
        updateSyncTime: 100
      }, {
        defaultKeymap: (ss, ds) => ss && ds,
        closeOnBlur: (ss, ds) => ss && ds,
        icons: (ss, ds) => ss && ds,
        tooltipClass: (ss, ds) => xs => es(ss(xs), ds(xs)),
        optionClass: (ss, ds) => xs => es(ss(xs), ds(xs)),
        addToOptions: (ss, ds) => ss.concat(ds),
        filterStrict: (ss, ds) => ss || ds
      })
    });

    function es(ss, ds) {
      return ss ? ds ? ss + " " + ds : ss : ds
    }

    function Rs(ss, ds, xs, fs, Gs, Ys) {
      let Xs, rs, Es = ss.textDirection == Bs.f.RTL,
        qs = Es,
        Ns = !1,
        Ks = "top",
        ws = ds.left - Gs.left,
        Ls = Gs.right - ds.right,
        Vs = fs.right - fs.left,
        Fs = fs.bottom - fs.top;
      if (qs && ws < Math.min(Vs, Ls) ? qs = !1 : !qs && Ls < Math.min(Vs, ws) && (qs = !0), Vs <= (qs ? ws : Ls)) Xs = Math.max(Gs.top, Math.min(xs.top, Gs.bottom - Fs)) - ds.top, rs = Math.min(400, qs ? ws : Ls);
      else {
        Ns = !0, rs = Math.min(400, (Es ? ds.right : Gs.right - ds.left) - 30);
        let ss = Gs.bottom - ds.bottom;
        ss >= Fs || ss > ds.top ? Xs = xs.bottom - ds.top : (Ks = "bottom", Xs = ds.bottom - xs.top)
      }
      return {
        style: `${Ks}: ${Xs/((ds.bottom-ds.top)/Ys.offsetHeight)}px; max-width: ${rs/((ds.right-ds.left)/Ys.offsetWidth)}px`,
        class: "cm-completionInfo-" + (Ns ? Es ? "left-narrow" : "right-narrow" : qs ? "left" : "right")
      }
    }
    const Ss = fs.F.define();

    function bs(ss, ds, xs) {
      if (ss <= xs) return {
        from: 0,
        to: ss
      };
      if (ds < 0 && (ds = 0), ds <= ss >> 1) {
        let ss = Math.floor(ds / xs);
        return {
          from: ss * xs,
          to: (ss + 1) * xs
        }
      }
      let fs = Math.floor((ss - ds) / xs);
      return {
        from: ss - (fs + 1) * xs,
        to: ss - fs * xs
      }
    }
    class Ws {
      constructor(ss, ds, xs) {
        this.view = ss, this.stateField = ds, this.applyCompletion = xs, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
          read: () => this.measureInfo(),
          write: ss => this.placeInfo(ss),
          key: this
        }, this.space = null, this.currentClass = "";
        let fs = ss.state.field(ds),
          {
            options: Bs,
            selected: Gs
          } = fs.open,
          Ys = ss.state.facet(gs);
        this.optionContent = function(ss) {
          let ds = ss.addToOptions.slice();
          return ss.icons && ds.push({
            render(ss) {
              let ds = document.createElement("div");
              return ds.classList.add("cm-completionIcon"), ss.type && ds.classList.add(...ss.type.split(/\s+/g).map((ss => "cm-completionIcon-" + ss))), ds.setAttribute("aria-hidden", "true"), ds
            },
            position: 20
          }), ds.push({
            render(ss, ds, xs, fs) {
              let Bs = document.createElement("span");
              Bs.className = "cm-completionLabel";
              let Gs = ss.displayLabel || ss.label,
                Ys = 0;
              for (let Xs = 0; Xs < fs.length;) {
                let ss = fs[Xs++],
                  ds = fs[Xs++];
                ss > Ys && Bs.appendChild(document.createTextNode(Gs.slice(Ys, ss)));
                let xs = Bs.appendChild(document.createElement("span"));
                xs.appendChild(document.createTextNode(Gs.slice(ss, ds))), xs.className = "cm-completionMatchedText", Ys = ds
              }
              return Ys < Gs.length && Bs.appendChild(document.createTextNode(Gs.slice(Ys))), Bs
            },
            position: 50
          }, {
            render(ss) {
              if (!ss.detail) return null;
              let ds = document.createElement("span");
              return ds.className = "cm-completionDetail", ds.textContent = ss.detail, ds
            },
            position: 80
          }), ds.sort(((ss, ds) => ss.position - ds.position)).map((ss => ss.render))
        }(Ys), this.optionClass = Ys.optionClass, this.tooltipClass = Ys.tooltipClass, this.range = bs(Bs.length, Gs, Ys.maxRenderedOptions), this.dom = document.createElement("div"), this.dom.className = "cm-tooltip-autocomplete", this.updateTooltipClass(ss.state), this.dom.addEventListener("mousedown", (xs => {
          let {
            options: fs
          } = ss.state.field(ds).open;
          for (let ds, Bs = xs.target; Bs && Bs != this.dom; Bs = Bs.parentNode)
            if ("LI" == Bs.nodeName && (ds = /-(\d+)$/.exec(Bs.id)) && +ds[1] < fs.length) return this.applyCompletion(ss, fs[+ds[1]]), void xs.preventDefault();
          if (xs.target == this.list) {
            let ds = this.list.classList.contains("cm-completionListIncompleteTop") && xs.clientY < this.list.firstChild.getBoundingClientRect().top ? this.range.from - 1 : this.list.classList.contains("cm-completionListIncompleteBottom") && xs.clientY > this.list.lastChild.getBoundingClientRect().bottom ? this.range.to : null;
            null != ds && (ss.dispatch({
              effects: Ss.of(ds)
            }), xs.preventDefault())
          }
        })), this.dom.addEventListener("focusout", (ds => {
          let xs = ss.state.field(this.stateField, !1);
          xs && xs.tooltip && ss.state.facet(gs).closeOnBlur && ds.relatedTarget != ss.contentDOM && ss.dispatch({
            effects: Os.of(null)
          })
        })), this.showOptions(Bs, fs.id)
      }
      mount() {
        this.updateSel()
      }
      showOptions(ss, ds) {
        this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(ss, ds, this.range)), this.list.addEventListener("scroll", (() => {
          this.info && this.view.requestMeasure(this.placeInfoReq)
        }))
      }
      update(ss) {
        var ds;
        let xs = ss.state.field(this.stateField),
          fs = ss.startState.field(this.stateField);
        if (this.updateTooltipClass(ss.state), xs != fs) {
          let {
            options: Bs,
            selected: Gs,
            disabled: Ys
          } = xs.open;
          fs.open && fs.open.options == Bs || (this.range = bs(Bs.length, Gs, ss.state.facet(gs).maxRenderedOptions), this.showOptions(Bs, xs.id)), this.updateSel(), Ys != (null === (ds = fs.open) || void 0 === ds ? void 0 : ds.disabled) && this.dom.classList.toggle("cm-tooltip-autocomplete-disabled", !!Ys)
        }
      }
      updateTooltipClass(ss) {
        let ds = this.tooltipClass(ss);
        if (ds != this.currentClass) {
          for (let ss of this.currentClass.split(" ")) ss && this.dom.classList.remove(ss);
          for (let ss of ds.split(" ")) ss && this.dom.classList.add(ss);
          this.currentClass = ds
        }
      }
      positioned(ss) {
        this.space = ss, this.info && this.view.requestMeasure(this.placeInfoReq)
      }
      updateSel() {
        let ss = this.view.state.field(this.stateField),
          ds = ss.open;
        (ds.selected > -1 && ds.selected < this.range.from || ds.selected >= this.range.to) && (this.range = bs(ds.options.length, ds.selected, this.view.state.facet(gs).maxRenderedOptions), this.showOptions(ds.options, ss.id));
        let xs = this.updateSelectedOption(ds.selected);
        if (xs) {
          this.destroyInfo();
          let {
            completion: fs
          } = ds.options[ds.selected], {
            info: Gs
          } = fs;
          if (!Gs) return;
          let Ys = "string" === typeof Gs ? document.createTextNode(Gs) : Gs(fs);
          if (!Ys) return;
          "then" in Ys ? Ys.then((ds => {
            ds && this.view.state.field(this.stateField, !1) == ss && this.addInfoPane(ds, fs)
          })).catch((ss => (0, Bs.Q)(this.view.state, ss, "completion info"))) : (this.addInfoPane(Ys, fs), xs.setAttribute("aria-describedby", this.info.id))
        }
      }
      addInfoPane(ss, ds) {
        this.destroyInfo();
        let xs = this.info = document.createElement("div");
        if (xs.className = "cm-tooltip cm-completionInfo", xs.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != ss.nodeType) xs.appendChild(ss), this.infoDestroy = null;
        else {
          let {
            dom: ds,
            destroy: fs
          } = ss;
          xs.appendChild(ds), this.infoDestroy = fs || null
        }
        this.dom.appendChild(xs), this.view.requestMeasure(this.placeInfoReq)
      }
      updateSelectedOption(ss) {
        let ds = null;
        for (let xs = this.list.firstChild, fs = this.range.from; xs; xs = xs.nextSibling, fs++) "LI" == xs.nodeName && xs.id ? fs == ss ? xs.hasAttribute("aria-selected") || (xs.setAttribute("aria-selected", "true"), ds = xs) : xs.hasAttribute("aria-selected") && (xs.removeAttribute("aria-selected"), xs.removeAttribute("aria-describedby")) : fs--;
        return ds && function(ss, ds) {
          let xs = ss.getBoundingClientRect(),
            fs = ds.getBoundingClientRect(),
            Bs = xs.height / ss.offsetHeight;
          fs.top < xs.top ? ss.scrollTop -= (xs.top - fs.top) / Bs : fs.bottom > xs.bottom && (ss.scrollTop += (fs.bottom - xs.bottom) / Bs)
        }(this.list, ds), ds
      }
      measureInfo() {
        let ss = this.dom.querySelector("[aria-selected]");
        if (!ss || !this.info) return null;
        let ds = this.dom.getBoundingClientRect(),
          xs = this.info.getBoundingClientRect(),
          fs = ss.getBoundingClientRect(),
          Bs = this.space;
        if (!Bs) {
          let ss = this.dom.ownerDocument.documentElement;
          Bs = {
            left: 0,
            top: 0,
            right: ss.clientWidth,
            bottom: ss.clientHeight
          }
        }
        return fs.top > Math.min(Bs.bottom, ds.bottom) - 10 || fs.bottom < Math.max(Bs.top, ds.top) + 10 ? null : this.view.state.facet(gs).positionInfo(this.view, ds, fs, xs, Bs, this.dom)
      }
      placeInfo(ss) {
        this.info && (ss ? (ss.style && (this.info.style.cssText = ss.style), this.info.className = "cm-tooltip cm-completionInfo " + (ss.class || "")) : this.info.style.cssText = "top: -1e6px")
      }
      createListBox(ss, ds, xs) {
        const fs = document.createElement("ul");
        fs.id = ds, fs.setAttribute("role", "listbox"), fs.setAttribute("aria-expanded", "true"), fs.setAttribute("aria-label", this.view.state.phrase("Completions")), fs.addEventListener("mousedown", (ss => {
          ss.target == fs && ss.preventDefault()
        }));
        let Bs = null;
        for (let Gs = xs.from; Gs < xs.to; Gs++) {
          let {
            completion: Ys,
            match: Xs
          } = ss[Gs], {
            section: rs
          } = Ys;
          if (rs) {
            let ss = "string" == typeof rs ? rs : rs.name;
            if (ss != Bs && (Gs > xs.from || 0 == xs.from))
              if (Bs = ss, "string" != typeof rs && rs.header) fs.appendChild(rs.header(rs));
              else {
                fs.appendChild(document.createElement("completion-section")).textContent = ss
              }
          }
          const Es = fs.appendChild(document.createElement("li"));
          Es.id = ds + "-" + Gs, Es.setAttribute("role", "option");
          let qs = this.optionClass(Ys);
          qs && (Es.className = qs);
          for (let ss of this.optionContent) {
            let ds = ss(Ys, this.view.state, this.view, Xs);
            ds && Es.appendChild(ds)
          }
        }
        return xs.from && fs.classList.add("cm-completionListIncompleteTop"), xs.to < ss.length && fs.classList.add("cm-completionListIncompleteBottom"), fs
      }
      destroyInfo() {
        this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
      }
      destroy() {
        this.destroyInfo()
      }
    }

    function cs(ss, ds) {
      return xs => new Ws(xs, ss, ds)
    }

    function Hs(ss) {
      return 100 * (ss.boost || 0) + (ss.apply ? 10 : 0) + (ss.info ? 5 : 0) + (ss.type ? 1 : 0)
    }
    class vs {
      constructor(ss, ds, xs, fs, Bs, Gs) {
        this.options = ss, this.attrs = ds, this.tooltip = xs, this.timestamp = fs, this.selected = Bs, this.disabled = Gs
      }
      setSelected(ss, ds) {
        return ss == this.selected || ss >= this.options.length ? this : new vs(this.options, Zs(ds, ss), this.tooltip, this.timestamp, ss, this.disabled)
      }
      static build(ss, ds, xs, fs, Bs, Gs) {
        if (fs && !Gs && ss.some((ss => ss.isPending))) return fs.setDisabled();
        let Ys = function(ss, ds) {
          let xs = [],
            fs = null,
            Bs = null,
            Gs = ss => {
              xs.push(ss);
              let {
                section: ds
              } = ss.completion;
              if (ds) {
                fs || (fs = []);
                let ss = "string" == typeof ds ? ds : ds.name;
                fs.some((ds => ds.name == ss)) || fs.push("string" == typeof ds ? {
                  name: ss
                } : ds)
              }
            },
            Ys = ds.facet(gs);
          for (let Ns of ss)
            if (Ns.hasResult()) {
              let ss = Ns.result.getMatch;
              if (!1 === Ns.result.filter)
                for (let ds of Ns.result.options) Gs(new qs(ds, Ns.source, ss ? ss(ds) : [], 1e9 - xs.length));
              else {
                let xs, fs = ds.sliceDoc(Ns.from, Ns.to),
                  Xs = Ys.filterStrict ? new us(fs) : new ps(fs);
                for (let ds of Ns.result.options)
                  if (xs = Xs.match(ds.label)) {
                    let fs = ds.displayLabel ? ss ? ss(ds, xs.matched) : [] : xs.matched,
                      Ys = xs.score + (ds.boost || 0);
                    if (Gs(new qs(ds, Ns.source, fs, Ys)), "object" == typeof ds.section && "dynamic" === ds.section.rank) {
                      let {
                        name: ss
                      } = ds.section;
                      Bs || (Bs = Object.create(null)), Bs[ss] = Math.max(Ys, Bs[ss] || -1e9)
                    }
                  }
              }
            } if (fs) {
            let ss = Object.create(null),
              ds = 0,
              Gs = (ss, ds) => ("dynamic" === ss.rank && "dynamic" === ds.rank ? Bs[ds.name] - Bs[ss.name] : 0) || ("number" == typeof ss.rank ? ss.rank : 1e9) - ("number" == typeof ds.rank ? ds.rank : 1e9) || (ss.name < ds.name ? -1 : 1);
            for (let xs of fs.sort(Gs)) ds -= 1e5, ss[xs.name] = ds;
            for (let fs of xs) {
              let {
                section: ds
              } = fs.completion;
              ds && (fs.score += ss["string" == typeof ds ? ds : ds.name])
            }
          }
          let Xs = [],
            rs = null,
            Es = Ys.compareCompletions;
          for (let qs of xs.sort(((ss, ds) => ds.score - ss.score || Es(ss.completion, ds.completion)))) {
            let ss = qs.completion;
            !rs || rs.label != ss.label || rs.detail != ss.detail || null != rs.type && null != ss.type && rs.type != ss.type || rs.apply != ss.apply || rs.boost != ss.boost ? Xs.push(qs) : Hs(qs.completion) > Hs(rs) && (Xs[Xs.length - 1] = qs), rs = qs.completion
          }
          return Xs
        }(ss, ds);
        if (!Ys.length) return fs && ss.some((ss => ss.isPending)) ? fs.setDisabled() : null;
        let Xs = ds.facet(gs).selectOnOpen ? 0 : -1;
        if (fs && fs.selected != Xs && -1 != fs.selected) {
          let ss = fs.options[fs.selected].completion;
          for (let ds = 0; ds < Ys.length; ds++)
            if (Ys[ds].completion == ss) {
              Xs = ds;
              break
            }
        }
        return new vs(Ys, Zs(xs, Xs), {
          pos: ss.reduce(((ss, ds) => ds.hasResult() ? Math.min(ss, ds.from) : ss), 1e8),
          create: Is,
          above: Bs.aboveCursor
        }, fs ? fs.timestamp : Date.now(), Xs, !1)
      }
      map(ss) {
        return new vs(this.options, this.attrs, {
          ...this.tooltip,
          pos: ss.mapPos(this.tooltip.pos)
        }, this.timestamp, this.selected, this.disabled)
      }
      setDisabled() {
        return new vs(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
      }
    }
    class Us {
      constructor(ss, ds, xs) {
        this.active = ss, this.id = ds, this.open = xs
      }
      static start() {
        return new Us(Cs, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
      }
      update(ss) {
        let {
          state: ds
        } = ss, xs = ds.facet(gs), fs = (xs.override || ds.languageDataAt("autocomplete", Ns(ds)).map(Fs)).map((ds => (this.active.find((ss => ss.source == ds)) || new zs(ds, this.active.some((ss => 0 != ss.state)) ? 1 : 0)).update(ss, xs)));
        fs.length == this.active.length && fs.every(((ss, ds) => ss == this.active[ds])) && (fs = this.active);
        let Bs = this.open,
          Gs = ss.effects.some((ss => ss.is(ls)));
        Bs && ss.docChanged && (Bs = Bs.map(ss.changes)), ss.selection || fs.some((ds => ds.hasResult() && ss.changes.touchesRange(ds.from, ds.to))) || ! function(ss, ds) {
          if (ss == ds) return !0;
          for (let xs = 0, fs = 0;;) {
            for (; xs < ss.length && !ss[xs].hasResult();) xs++;
            for (; fs < ds.length && !ds[fs].hasResult();) fs++;
            let Bs = xs == ss.length,
              Gs = fs == ds.length;
            if (Bs || Gs) return Bs == Gs;
            if (ss[xs++].result != ds[fs++].result) return !1
          }
        }(fs, this.active) || Gs ? Bs = vs.build(fs, ds, this.id, Bs, xs, Gs) : Bs && Bs.disabled && !fs.some((ss => ss.isPending)) && (Bs = null), !Bs && fs.every((ss => !ss.isPending)) && fs.some((ss => ss.hasResult())) && (fs = fs.map((ss => ss.hasResult() ? new zs(ss.source, 0) : ss)));
        for (let Ys of ss.effects) Ys.is(Ss) && (Bs = Bs && Bs.setSelected(Ys.value, this.id));
        return fs == this.active && Bs == this.open ? this : new Us(fs, this.id, Bs)
      }
      get tooltip() {
        return this.open ? this.open.tooltip : null
      }
      get attrs() {
        return this.open ? this.open.attrs : this.active.length ? Ts : ys
      }
    }
    const Ts = {
        "aria-autocomplete": "list"
      },
      ys = {};

    function Zs(ss, ds) {
      let xs = {
        "aria-autocomplete": "list",
        "aria-haspopup": "listbox",
        "aria-controls": ss
      };
      return ds > -1 && (xs["aria-activedescendant"] = ss + "-" + ds), xs
    }
    const Cs = [];

    function As(ss, ds) {
      if (ss.isUserEvent("input.complete")) {
        let xs = ss.annotation(ws);
        if (xs && ds.activateOnCompletion(xs)) return 12
      }
      let xs = ss.isUserEvent("input.type");
      return xs && ds.activateOnTyping ? 5 : xs ? 1 : ss.isUserEvent("delete.backward") ? 2 : ss.selection ? 8 : ss.docChanged ? 16 : 0
    }
    class zs {
      constructor(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.source = ss, this.state = ds, this.explicit = xs
      }
      hasResult() {
        return !1
      }
      get isPending() {
        return 1 == this.state
      }
      update(ss, ds) {
        let xs = As(ss, ds),
          fs = this;
        (8 & xs || 16 & xs && this.touches(ss)) && (fs = new zs(fs.source, 0)), 4 & xs && 0 == fs.state && (fs = new zs(this.source, 1)), fs = fs.updateFor(ss, xs);
        for (let Bs of ss.effects)
          if (Bs.is(is)) fs = new zs(fs.source, 1, Bs.value);
          else if (Bs.is(Os)) fs = new zs(fs.source, 0);
        else if (Bs.is(ls))
          for (let ss of Bs.value) ss.source == fs.source && (fs = ss);
        return fs
      }
      updateFor(ss, ds) {
        return this.map(ss.changes)
      }
      map(ss) {
        return this
      }
      touches(ss) {
        return ss.changes.touchesRange(Ns(ss.state))
      }
    }
    class as extends zs {
      constructor(ss, ds, xs, fs, Bs, Gs) {
        super(ss, 3, ds), this.limit = xs, this.result = fs, this.from = Bs, this.to = Gs
      }
      hasResult() {
        return !0
      }
      updateFor(ss, ds) {
        var xs;
        if (!(3 & ds)) return this.map(ss.changes);
        let fs = this.result;
        fs.map && !ss.changes.empty && (fs = fs.map(fs, ss.changes));
        let Bs = ss.changes.mapPos(this.from),
          Gs = ss.changes.mapPos(this.to, 1),
          Xs = Ns(ss.state);
        if (Xs > Gs || !fs || 2 & ds && (Ns(ss.startState) == this.from || Xs < this.limit)) return new zs(this.source, 4 & ds ? 1 : 0);
        let rs = ss.changes.mapPos(this.limit);
        return function(ss, ds, xs, fs) {
          if (!ss) return !1;
          let Bs = ds.sliceDoc(xs, fs);
          return "function" == typeof ss ? ss(Bs, xs, fs, ds) : Ks(ss, !0).test(Bs)
        }(fs.validFor, ss.state, Bs, Gs) ? new as(this.source, this.explicit, rs, fs, Bs, Gs) : fs.update && (fs = fs.update(fs, Bs, Gs, new Ys(ss.state, Xs, !1))) ? new as(this.source, this.explicit, rs, fs, fs.from, null !== (xs = fs.to) && void 0 !== xs ? xs : Ns(ss.state)) : new zs(this.source, 1, this.explicit)
      }
      map(ss) {
        if (ss.empty) return this;
        return (this.result.map ? this.result.map(this.result, ss) : this.result) ? new as(this.source, this.explicit, ss.mapPos(this.limit), this.result, ss.mapPos(this.from), ss.mapPos(this.to, 1)) : new zs(this.source, 0)
      }
      touches(ss) {
        return ss.changes.touchesRange(this.from, this.to)
      }
    }
    const ls = fs.F.define({
        map: (ss, ds) => ss.map((ss => ss.map(ds)))
      }),
      os = fs.G.define({
        create: () => Us.start(),
        update: (ss, ds) => ss.update(ds),
        provide: ss => [Bs.jb.from(ss, (ss => ss.tooltip)), Bs.j.contentAttributes.from(ss, (ss => ss.attrs))]
      });

    function ms(ss, ds) {
      const xs = ds.completion.apply || ds.completion.label;
      let fs = ss.state.field(os).active.find((ss => ss.source == ds.source));
      return fs instanceof as && ("string" == typeof xs ? ss.dispatch({
        ...Ls(ss.state, xs, fs.from, fs.to),
        annotations: ws.of(ds.completion)
      }) : xs(ss, ds.completion, fs.from, fs.to), !0)
    }
    const Is = cs(os, ms);

    function Qs(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
      return xs => {
        let fs = xs.state.field(os, !1);
        if (!fs || !fs.open || fs.open.disabled || Date.now() - fs.open.timestamp < xs.state.facet(gs).interactionDelay) return !1;
        let Gs, Ys = 1;
        "page" == ds && (Gs = (0, Bs.x)(xs, fs.open.tooltip)) && (Ys = Math.max(2, Math.floor(Gs.dom.offsetHeight / Gs.dom.querySelector("li").offsetHeight) - 1));
        let {
          length: Xs
        } = fs.open.options, rs = fs.open.selected > -1 ? fs.open.selected + Ys * (ss ? 1 : -1) : ss ? 0 : Xs - 1;
        return rs < 0 ? rs = "page" == ds ? 0 : Xs - 1 : rs >= Xs && (rs = "page" == ds ? Xs - 1 : 0), xs.dispatch({
          effects: Ss.of(rs)
        }), !0
      }
    }
    const ks = ss => !!ss.state.field(os, !1) && (ss.dispatch({
      effects: is.of(!0)
    }), !0);
    class Ps {
      constructor(ss, ds) {
        this.active = ss, this.context = ds, this.time = Date.now(), this.updates = [], this.done = void 0
      }
    }
    const ns = Bs.o.fromClass(class {
        constructor(ss) {
          this.view = ss, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = !1, this.composing = 0;
          for (let ds of ss.state.field(os).active) ds.isPending && this.startQuery(ds)
        }
        update(ss) {
          let ds = ss.state.field(os),
            xs = ss.state.facet(gs);
          if (!ss.selectionSet && !ss.docChanged && ss.startState.field(os) == ds) return;
          let fs = ss.transactions.some((ss => {
            let ds = As(ss, xs);
            return 8 & ds || (ss.selection || ss.docChanged) && !(3 & ds)
          }));
          for (let Xs = 0; Xs < this.running.length; Xs++) {
            let ds = this.running[Xs];
            if (fs || ds.context.abortOnDocChange && ss.docChanged || ds.updates.length + ss.transactions.length > 50 && Date.now() - ds.time > 1e3) {
              for (let ss of ds.context.abortListeners) try {
                ss()
              } catch (Ys) {
                (0, Bs.Q)(this.view.state, Ys)
              }
              ds.context.abortListeners = null, this.running.splice(Xs--, 1)
            } else ds.updates.push(...ss.transactions)
          }
          this.debounceUpdate > -1 && clearTimeout(this.debounceUpdate), ss.transactions.some((ss => ss.effects.some((ss => ss.is(is))))) && (this.pendingStart = !0);
          let Gs = this.pendingStart ? 50 : xs.activateOnTypingDelay;
          if (this.debounceUpdate = ds.active.some((ss => ss.isPending && !this.running.some((ds => ds.active.source == ss.source)))) ? setTimeout((() => this.startUpdate()), Gs) : -1, 0 != this.composing)
            for (let Bs of ss.transactions) Bs.isUserEvent("input.type") ? this.composing = 2 : 2 == this.composing && Bs.selection && (this.composing = 3)
        }
        startUpdate() {
          this.debounceUpdate = -1, this.pendingStart = !1;
          let {
            state: ss
          } = this.view, ds = ss.field(os);
          for (let xs of ds.active) xs.isPending && !this.running.some((ss => ss.active.source == xs.source)) && this.startQuery(xs);
          this.running.length && ds.open && ds.open.disabled && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(gs).updateSyncTime))
        }
        startQuery(ss) {
          let {
            state: ds
          } = this.view, xs = Ns(ds), fs = new Ys(ds, xs, ss.explicit, this.view), Gs = new Ps(ss, fs);
          this.running.push(Gs), Promise.resolve(ss.source(fs)).then((ss => {
            Gs.context.aborted || (Gs.done = ss || null, this.scheduleAccept())
          }), (ss => {
            this.view.dispatch({
              effects: Os.of(null)
            }), (0, Bs.Q)(this.view.state, ss)
          }))
        }
        scheduleAccept() {
          this.running.every((ss => void 0 !== ss.done)) ? this.accept() : this.debounceAccept < 0 && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(gs).updateSyncTime))
        }
        accept() {
          var ss;
          this.debounceAccept > -1 && clearTimeout(this.debounceAccept), this.debounceAccept = -1;
          let ds = [],
            xs = this.view.state.facet(gs),
            fs = this.view.state.field(os);
          for (let Bs = 0; Bs < this.running.length; Bs++) {
            let Gs = this.running[Bs];
            if (void 0 === Gs.done) continue;
            if (this.running.splice(Bs--, 1), Gs.done) {
              let fs = Ns(Gs.updates.length ? Gs.updates[0].startState : this.view.state),
                Bs = Math.min(fs, Gs.done.from + (Gs.active.explicit ? 0 : 1)),
                Ys = new as(Gs.active.source, Gs.active.explicit, Bs, Gs.done, Gs.done.from, null !== (ss = Gs.done.to) && void 0 !== ss ? ss : fs);
              for (let ss of Gs.updates) Ys = Ys.update(ss, xs);
              if (Ys.hasResult()) {
                ds.push(Ys);
                continue
              }
            }
            let Ys = fs.active.find((ss => ss.source == Gs.active.source));
            if (Ys && Ys.isPending)
              if (null == Gs.done) {
                let ss = new zs(Gs.active.source, 0);
                for (let ds of Gs.updates) ss = ss.update(ds, xs);
                ss.isPending || ds.push(ss)
              } else this.startQuery(Ys)
          }(ds.length || fs.open && fs.open.disabled) && this.view.dispatch({
            effects: ls.of(ds)
          })
        }
      }, {
        eventHandlers: {
          blur(ss) {
            let ds = this.view.state.field(os, !1);
            if (ds && ds.tooltip && this.view.state.facet(gs).closeOnBlur) {
              let xs = ds.open && (0, Bs.x)(this.view, ds.open.tooltip);
              xs && xs.dom.contains(ss.relatedTarget) || setTimeout((() => this.view.dispatch({
                effects: Os.of(null)
              })), 10)
            }
          },
          compositionstart() {
            this.composing = 1
          },
          compositionend() {
            3 == this.composing && setTimeout((() => this.view.dispatch({
              effects: is.of(!1)
            })), 20), this.composing = 0
          }
        }
      }),
      Ms = "object" == typeof navigator && /Win/.test(navigator.platform),
      ts = fs.w.highest(Bs.j.domEventHandlers({
        keydown(ss, ds) {
          let xs = ds.state.field(os, !1);
          if (!xs || !xs.open || xs.open.disabled || xs.open.selected < 0 || ss.key.length > 1 || ss.ctrlKey && (!Ms || !ss.altKey) || ss.metaKey) return !1;
          let fs = xs.open.options[xs.open.selected],
            Bs = xs.active.find((ss => ss.source == fs.source)),
            Gs = fs.completion.commitCharacters || Bs.result.commitCharacters;
          return Gs && Gs.indexOf(ss.key) > -1 && ms(ds, fs), !1
        }
      })),
      hs = Bs.j.baseTheme({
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
    class Ds {
      constructor(ss, ds, xs, fs) {
        this.field = ss, this.line = ds, this.from = xs, this.to = fs
      }
    }
    class sj {
      constructor(ss, ds, xs) {
        this.field = ss, this.from = ds, this.to = xs
      }
      map(ss) {
        let ds = ss.mapPos(this.from, -1, fs.s.TrackDel),
          xs = ss.mapPos(this.to, 1, fs.s.TrackDel);
        return null == ds || null == xs ? null : new sj(this.field, ds, xs)
      }
    }
    class jj {
      constructor(ss, ds) {
        this.lines = ss, this.fieldPositions = ds
      }
      instantiate(ss, ds) {
        let xs = [],
          fs = [ds],
          Bs = ss.doc.lineAt(ds),
          Ys = /^\s*/.exec(Bs.text)[0];
        for (let rs of this.lines) {
          if (xs.length) {
            let xs = Ys,
              Bs = /^\t*/.exec(rs)[0].length;
            for (let ds = 0; ds < Bs; ds++) xs += ss.facet(Gs.ab);
            fs.push(ds + xs.length - Bs), rs = xs + rs.slice(Bs)
          }
          xs.push(rs), ds += rs.length + 1
        }
        let Xs = this.fieldPositions.map((ss => new sj(ss.field, fs[ss.line] + ss.from, fs[ss.line] + ss.to)));
        return {
          text: xs,
          pL: Xs
        }
      }
      static parse(ss) {
        let ds, xs = [],
          fs = [],
          Bs = [];
        for (let Gs of ss.split(/\r\n?|\n/)) {
          for (; ds = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(Gs);) {
            let ss = ds[1] ? +ds[1] : null,
              Ys = ds[2] || ds[3] || "",
              Xs = -1,
              rs = Ys.replace(/\\[{}]/g, (ss => ss[1]));
            for (let ds = 0; ds < xs.length; ds++)(null != ss ? xs[ds].seq == ss : rs && xs[ds].name == rs) && (Xs = ds);
            if (Xs < 0) {
              let ds = 0;
              for (; ds < xs.length && (null == ss || null != xs[ds].seq && xs[ds].seq < ss);) ds++;
              xs.splice(ds, 0, {
                seq: ss,
                name: rs
              }), Xs = ds;
              for (let ss of Bs) ss.field >= Xs && ss.field++
            }
            for (let xs of Bs)
              if (xs.line == fs.length && xs.from > ds.index) {
                let ss = ds[2] ? 3 + (ds[1] || "").length : 2;
                xs.from -= ss, xs.to -= ss
              } Bs.push(new Ds(Xs, fs.length, ds.index, ds.index + rs.length)), Gs = Gs.slice(0, ds.index) + Ys + Gs.slice(ds.index + ds[0].length)
          }
          Gs = Gs.replace(/\\([{}])/g, ((ss, ds, xs) => {
            for (let Gs of Bs) Gs.line == fs.length && Gs.from > xs && (Gs.from--, Gs.to--);
            return ds
          })), fs.push(Gs)
        }
        return new jj(fs, Bs)
      }
    }
    let dj = Bs.c.widget({
        widget: new class extends Bs.p {
          toDOM() {
            let ss = document.createElement("span");
            return ss.className = "cm-snippetFieldPosition", ss
          }
          ignoreEvent() {
            return !1
          }
        }
      }),
      xj = Bs.c.mark({
        class: "cm-snippetField"
      });
    class fj {
      constructor(ss, ds) {
        this.pL = ss, this.active = ds, this.deco = Bs.c.set(ss.map((ss => (ss.from == ss.to ? dj : xj).range(ss.from, ss.to))), !0)
      }
      map(ss) {
        let ds = [];
        for (let xs of this.pL) {
          let fs = xs.map(ss);
          if (!fs) return null;
          ds.push(fs)
        }
        return new fj(ds, this.active)
      }
      selectionInsideField(ss) {
        return ss.pL.every((ss => this.pL.some((ds => ds.field == this.active && ds.from <= ss.from && ds.to >= ss.to))))
      }
    }
    const Jj = fs.F.define({
        map: (ss, ds) => ss && ss.map(ds)
      }),
      Bj = fs.F.define(),
      Gj = fs.G.define({
        create: () => null,
        update(ss, ds) {
          for (let xs of ds.effects) {
            if (xs.is(Jj)) return xs.value;
            if (xs.is(Bj) && ss) return new fj(ss.pL, xs.value)
          }
          return ss && ds.docChanged && (ss = ss.map(ds.changes)), ss && ds.selection && !ss.selectionInsideField(ds.selection) && (ss = null), ss
        },
        provide: ss => Bs.j.Wx.from(ss, (ss => ss ? ss.deco : Bs.c.none))
      });

    function Yj(ss, ds) {
      return fs.j.create(ss.filter((ss => ss.field == ds)).map((ss => fs.j.range(ss.from, ss.to))))
    }

    function Xj(ss) {
      let ds = jj.parse(ss);
      return (ss, xs, Bs, Gs) => {
        let {
          text: Ys,
          pL: Xs
        } = ds.instantiate(ss.state, Bs), {
          main: rs
        } = ss.state.selection, Es = {
          changes: {
            from: Bs,
            to: Gs == rs.from ? rs.to : Gs,
            insert: fs.H.of(Ys)
          },
          scrollIntoView: !0,
          annotations: xs ? [ws.of(xs), fs.J.userEvent.of("input.complete")] : void 0
        };
        if (Xs.length && (Es.selection = Yj(Xs, 0)), Xs.some((ss => ss.field > 0))) {
          let ds = new fj(Xs, 0),
            xs = Es.effects = [Jj.of(ds)];
          void 0 === ss.state.field(Gj, !1) && xs.push(fs.F.appendConfig.of([Gj, Nj, wj, hs]))
        }
        ss.dispatch(ss.state.update(Es))
      }
    }

    function rj(ss) {
      return ds => {
        let {
          state: xs,
          dispatch: fs
        } = ds, Bs = xs.field(Gj, !1);
        if (!Bs || ss < 0 && 0 == Bs.active) return !1;
        let Gs = Bs.active + ss,
          Ys = ss > 0 && !Bs.pL.some((ds => ds.field == Gs + ss));
        return fs(xs.update({
          selection: Yj(Bs.pL, Gs),
          effects: Jj.of(Ys ? null : new fj(Bs.pL, Gs)),
          scrollIntoView: !0
        })), !0
      }
    }
    const Ej = [{
        key: "Tab",
        run: rj(1),
        shift: rj(-1)
      }, {
        key: "Escape",
        run: ss => {
          let {
            state: ds,
            dispatch: xs
          } = ss;
          return !!ds.field(Gj, !1) && (xs(ds.update({
            effects: Jj.of(null)
          })), !0)
        }
      }],
      qj = fs.r.define({
        combine: ss => ss.length ? ss[0] : Ej
      }),
      Nj = fs.w.highest(Bs.K.compute([qj], (ss => ss.facet(qj))));

    function Kj(ss, ds) {
      return {
        ...ds,
        apply: Xj(ss)
      }
    }
    const wj = Bs.j.domEventHandlers({
      mousedown(ss, ds) {
        let xs, fs = ds.state.field(Gj, !1);
        if (!fs || null == (xs = ds.posAtCoords({
            x: ss.clientX,
            y: ss.clientY
          }))) return !1;
        let Bs = fs.pL.find((ss => ss.from <= xs && ss.to >= xs));
        return !(!Bs || Bs.field == fs.active) && (ds.dispatch({
          selection: Yj(fs.pL, Bs.field),
          effects: Jj.of(fs.pL.some((ss => ss.field > Bs.field)) ? new fj(fs.pL, Bs.field) : null),
          scrollIntoView: !0
        }), !0)
      }
    });
    const Lj = {
        brackets: ["(", "[", "{", "'", '"'],
        before: ")]}:;>",
        stringPrefixes: []
      },
      Vj = fs.F.define({
        map(ss, ds) {
          let xs = ds.mapPos(ss, -1, fs.s.TrackAfter);
          return null == xs ? void 0 : xs
        }
      }),
      Fj = new class extends fs.B {};
    Fj.startSide = 1, Fj.endSide = -1;
    const ij = fs.G.define({
      create: () => fs.A.empty,
      update(ss, ds) {
        if (ss = ss.map(ds.changes), ds.selection) {
          let xs = ds.state.doc.lineAt(ds.selection.main.head);
          ss = ss.update({
            filter: ss => ss >= xs.from && ss <= xs.to
          })
        }
        for (let xs of ds.effects) xs.is(Vj) && (ss = ss.update({
          add: [Fj.range(xs.value, xs.value + 1)]
        }));
        return ss
      }
    });

    function Oj() {
      return [Rj, ij]
    }
    const pj = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";

    function uj(ss) {
      for (let ds = 0; ds < 16; ds += 2)
        if (pj.charCodeAt(ds) == ss) return pj.charAt(ds + 1);
      return (0, fs.$)(ss < 128 ? ss : ss + 1)
    }

    function gj(ss, ds) {
      return ss.languageDataAt("closeBrackets", ds)[0] || Lj
    }
    const ej = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      Rj = Bs.j.inputHandler.of(((ss, ds, xs, Bs) => {
        if ((ej ? ss.composing : ss.compositionStarted) || ss.state.readOnly) return !1;
        let Gs = ss.state.selection.main;
        if (Bs.length > 2 || 2 == Bs.length && 1 == (0, fs.M)((0, fs.K)(Bs, 0)) || ds != Gs.from || xs != Gs.to) return !1;
        let Ys = function(ss, ds) {
          let xs = gj(ss, ss.selection.main.head),
            Bs = xs.brackets || Lj.brackets;
          for (let Gs of Bs) {
            let Ys = uj((0, fs.K)(Gs, 0));
            if (ds == Gs) return Ys == Gs ? vj(ss, Gs, Bs.indexOf(Gs + Gs + Gs) > -1, xs) : cj(ss, Gs, Ys, xs.before || Lj.before);
            if (ds == Ys && bj(ss, ss.selection.main.from)) return Hj(ss, Gs, Ys)
          }
          return null
        }(ss.state, Bs);
        return !!Ys && (ss.dispatch(Ys), !0)
      })),
      Sj = [{
        key: "Backspace",
        run: ss => {
          let {
            state: ds,
            dispatch: xs
          } = ss;
          if (ds.readOnly) return !1;
          let Bs = gj(ds, ds.selection.main.head).brackets || Lj.brackets,
            Gs = null,
            Ys = ds.changeByRange((ss => {
              if (ss.empty) {
                let xs = function(ss, ds) {
                  let xs = ss.sliceString(ds - 2, ds);
                  return (0, fs.M)((0, fs.K)(xs, 0)) == xs.length ? xs : xs.slice(1)
                }(ds.doc, ss.head);
                for (let Gs of Bs)
                  if (Gs == xs && Wj(ds.doc, ss.head) == uj((0, fs.K)(Gs, 0))) return {
                    changes: {
                      from: ss.head - Gs.length,
                      to: ss.head + Gs.length
                    },
                    range: fs.j.cursor(ss.head - Gs.length)
                  }
              }
              return {
                range: Gs = ss
              }
            }));
          return Gs || xs(ds.update(Ys, {
            scrollIntoView: !0,
            userEvent: "delete.backward"
          })), !Gs
        }
      }];

    function bj(ss, ds) {
      let xs = !1;
      return ss.field(ij).between(0, ss.doc.length, (ss => {
        ss == ds && (xs = !0)
      })), xs
    }

    function Wj(ss, ds) {
      let xs = ss.sliceString(ds, ds + 2);
      return xs.slice(0, (0, fs.M)((0, fs.K)(xs, 0)))
    }

    function cj(ss, ds, xs, Bs) {
      let Gs = null,
        Ys = ss.changeByRange((Ys => {
          if (!Ys.empty) return {
            changes: [{
              insert: ds,
              from: Ys.from
            }, {
              insert: xs,
              from: Ys.to
            }],
            effects: Vj.of(Ys.to + ds.length),
            range: fs.j.range(Ys.anchor + ds.length, Ys.head + ds.length)
          };
          let Xs = Wj(ss.doc, Ys.head);
          return !Xs || /\s/.test(Xs) || Bs.indexOf(Xs) > -1 ? {
            changes: {
              insert: ds + xs,
              from: Ys.head
            },
            effects: Vj.of(Ys.head + ds.length),
            range: fs.j.cursor(Ys.head + ds.length)
          } : {
            range: Gs = Ys
          }
        }));
      return Gs ? null : ss.update(Ys, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function Hj(ss, ds, xs) {
      let Bs = null,
        Gs = ss.changeByRange((ds => ds.empty && Wj(ss.doc, ds.head) == xs ? {
          changes: {
            from: ds.head,
            to: ds.head + xs.length,
            insert: xs
          },
          range: fs.j.cursor(ds.head + xs.length)
        } : Bs = {
          range: ds
        }));
      return Bs ? null : ss.update(Gs, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function vj(ss, ds, xs, Bs) {
      let Ys = Bs.stringPrefixes || Lj.stringPrefixes,
        Xs = null,
        rs = ss.changeByRange((Bs => {
          if (!Bs.empty) return {
            changes: [{
              insert: ds,
              from: Bs.from
            }, {
              insert: ds,
              from: Bs.to
            }],
            effects: Vj.of(Bs.to + ds.length),
            range: fs.j.range(Bs.anchor + ds.length, Bs.head + ds.length)
          };
          let rs, Es = Bs.head,
            qs = Wj(ss.doc, Es);
          if (qs == ds) {
            if (Uj(ss, Es)) return {
              changes: {
                insert: ds + ds,
                from: Es
              },
              effects: Vj.of(Es + ds.length),
              range: fs.j.cursor(Es + ds.length)
            };
            if (bj(ss, Es)) {
              let Bs = xs && ss.sliceDoc(Es, Es + 3 * ds.length) == ds + ds + ds ? ds + ds + ds : ds;
              return {
                changes: {
                  from: Es,
                  to: Es + Bs.length,
                  insert: Bs
                },
                range: fs.j.cursor(Es + Bs.length)
              }
            }
          } else {
            if (xs && ss.sliceDoc(Es - 2 * ds.length, Es) == ds + ds && (rs = Tj(ss, Es - 2 * ds.length, Ys)) > -1 && Uj(ss, rs)) return {
              changes: {
                insert: ds + ds + ds + ds,
                from: Es
              },
              effects: Vj.of(Es + ds.length),
              range: fs.j.cursor(Es + ds.length)
            };
            if (ss.charCategorizer(Es)(qs) != fs.i.Word && Tj(ss, Es, Ys) > -1 && ! function(ss, ds, xs, fs) {
                let Bs = (0, Gs.pb)(ss).resolveInner(ds, -1),
                  Ys = fs.reduce(((ss, ds) => Math.max(ss, ds.length)), 0);
                for (let Gs = 0; Gs < 5; Gs++) {
                  let Gs = ss.sliceDoc(Bs.from, Math.min(Bs.to, Bs.from + xs.length + Ys)),
                    Xs = Gs.indexOf(xs);
                  if (!Xs || Xs > -1 && fs.indexOf(Gs.slice(0, Xs)) > -1) {
                    let ds = Bs.firstChild;
                    for (; ds && ds.from == Bs.from && ds.to - ds.from > xs.length + Xs;) {
                      if (ss.sliceDoc(ds.to - xs.length, ds.to) == xs) return !1;
                      ds = ds.firstChild
                    }
                    return !0
                  }
                  let rs = Bs.to == ds && Bs.parent;
                  if (!rs) break;
                  Bs = rs
                }
                return !1
              }(ss, Es, ds, Ys)) return {
              changes: {
                insert: ds + ds,
                from: Es
              },
              effects: Vj.of(Es + ds.length),
              range: fs.j.cursor(Es + ds.length)
            }
          }
          return {
            range: Xs = Bs
          }
        }));
      return Xs ? null : ss.update(rs, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function Uj(ss, ds) {
      let xs = (0, Gs.pb)(ss).resolveInner(ds + 1);
      return xs.parent && xs.from == ds
    }

    function Tj(ss, ds, xs) {
      let Bs = ss.charCategorizer(ds);
      if (Bs(ss.sliceDoc(ds - 1, ds)) != fs.i.Word) return ds;
      for (let Gs of xs) {
        let xs = ds - Gs.length;
        if (ss.sliceDoc(xs, ds) == Gs && Bs(ss.sliceDoc(xs - 1, xs)) != fs.i.Word) return xs
      }
      return -1
    }

    function yj() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [ts, os, gs.of(ss), ns, Cj, hs]
    }
    const Zj = [{
        key: "Ctrl-Space",
        run: ks
      }, {
        mac: "Alt-`",
        run: ks
      }, {
        mac: "Alt-i",
        run: ks
      }, {
        key: "Escape",
        run: ss => {
          let ds = ss.state.field(os, !1);
          return !(!ds || !ds.active.some((ss => 0 != ss.state))) && (ss.dispatch({
            effects: Os.of(null)
          }), !0)
        }
      }, {
        key: "ArrowDown",
        run: Qs(!0)
      }, {
        key: "ArrowUp",
        run: Qs(!1)
      }, {
        key: "PageDown",
        run: Qs(!0, "page")
      }, {
        key: "PageUp",
        run: Qs(!1, "page")
      }, {
        key: "Enter",
        run: ss => {
          let ds = ss.state.field(os, !1);
          return !(ss.state.readOnly || !ds || !ds.open || ds.open.selected < 0 || ds.open.disabled || Date.now() - ds.open.timestamp < ss.state.facet(gs).interactionDelay) && ms(ss, ds.open.options[ds.open.selected])
        }
      }],
      Cj = fs.w.highest(Bs.K.computeN([gs], (ss => ss.facet(gs).defaultKeymap ? [Zj] : [])))
  },
  56211: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Es,
      h: () => Ks,
      j: () => qs,
      m: () => Ns
    });
    var fs = xs(56060);
    class Bs {
      constructor(ss, ds, xs, fs) {
        this.origin = ss, this.changes = ds, this.effects = xs, this.clientID = fs
      }
    }
    class Gs {
      constructor(ss, ds) {
        this.version = ss, this.unconfirmed = ds
      }
    }
    const Ys = fs.r.define({
        combine(ss) {
          let ds = (0, fs.Q)(ss, {
            startVersion: 0,
            clientID: null,
            sharedEffects: () => []
          }, {
            generatedID: ss => ss
          });
          return null == ds.clientID && (ds.clientID = ss.length && ss[0].generatedID || ""), ds
        }
      }),
      Xs = fs.d.define(),
      rs = fs.G.define({
        create: ss => new Gs(ss.facet(Ys).startVersion, []),
        update(ss, ds) {
          let xs = ds.annotation(Xs);
          if (xs) return xs;
          let {
            sharedEffects: fs,
            clientID: rs
          } = ds.startState.facet(Ys), Es = fs(ds);
          return Es.length || !ds.changes.empty ? new Gs(ss.version, ss.unconfirmed.concat(new Bs(ds, ds.changes, Es, rs))) : ss
        }
      });

    function Es() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [rs, Ys.of(Object.assign({
        generatedID: Math.floor(1e9 * Math.random()).toString(36)
      }, ss))]
    }

    function qs(ss, ds) {
      let {
        version: xs,
        unconfirmed: Es
      } = ss.field(rs), {
        clientID: qs
      } = ss.facet(Ys);
      xs += ds.length;
      let Ns = [],
        Ks = null,
        ws = 0;
      for (let Bs of ds) {
        let ss = ws < Es.length ? Es[ws] : null;
        ss && ss.clientID == Bs.clientID ? (Ks && (Ks = Ks.map(ss.changes, !0)), Ns = fs.F.mapEffects(Ns, Bs.changes), ws++) : (Ns = fs.F.mapEffects(Ns, Bs.changes), Bs.effects && (Ns = Ns.concat(Bs.effects)), Ks = Ks ? Ks.compose(Bs.changes) : Bs.changes)
      }
      if (ws && (Es = Es.slice(ws)), Es.length && (Ks && (Es = Es.map((ss => {
          let ds = ss.changes.map(Ks);
          return Ks = Ks.map(ss.changes, !0), new Bs(ss.origin, ds, fs.F.mapEffects(ss.effects, Ks), qs)
        }))), Ns.length)) {
        let ss = Es.reduce(((ss, ds) => ss.compose(ds.changes)), fs.ChangeSet.empty(Es[0].changes.length));
        Ns = fs.F.mapEffects(Ns, ss)
      }
      return Ks ? ss.update({
        changes: Ks,
        effects: Ns,
        annotations: [fs.J.addToHistory.of(!1), fs.J.remote.of(!0), Xs.of(new Gs(xs, Es))],
        filter: !1
      }) : ss.update({
        annotations: [Xs.of(new Gs(xs, Es))]
      })
    }

    function Ns(ss) {
      return ss.field(rs).unconfirmed
    }

    function Ks(ss) {
      return ss.field(rs).version
    }
  },
  56099: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Vj
    });
    var fs = xs(56090);
    class Bs {
      constructor(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs) {
        let Es = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          qs = arguments.length > 10 ? arguments[10] : void 0;
        this.p = ss, this.stack = ds, this.state = xs, this.reducePos = fs, this.pos = Bs, this.score = Gs, this.buffer = Ys, this.bufferBase = Xs, this.curContext = rs, this.lookAhead = Es, this.parent = qs
      }
      toString() {
        return `[${this.stack.filter(((ss,ds)=>ds%3==0)).concat(this.state)}]@${this.pos}${this.score?"!"+this.score:""}`
      }
      static start(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          fs = ss.parser.context;
        return new Bs(ss, [], ds, xs, xs, 0, [], 0, fs ? new Gs(fs, fs.start) : null, 0, null)
      }
      get context() {
        return this.curContext ? this.curContext.context : null
      }
      pushState(ss, ds) {
        this.stack.push(this.state, ds, this.bufferBase + this.buffer.length), this.state = ss
      }
      reduce(ss) {
        var ds;
        let xs = ss >> 19,
          fs = 65535 & ss,
          {
            parser: Bs
          } = this.p,
          Gs = this.reducePos < this.pos - 25 && this.setLookAhead(this.pos),
          Ys = Bs.dynamicPrecedence(fs);
        if (Ys && (this.score += Ys), 0 == xs) return this.pushState(Bs.getGoto(this.state, fs, !0), this.reducePos), fs < Bs.minRepeatTerm && this.storeNode(fs, this.reducePos, this.reducePos, Gs ? 8 : 4, !0), void this.reduceContext(fs, this.reducePos);
        let Xs = this.stack.length - 3 * (xs - 1) - (262144 & ss ? 6 : 0),
          rs = Xs ? this.stack[Xs - 2] : this.p.pL[0].from,
          Es = this.reducePos - rs;
        Es >= 2e3 && !(null === (ds = this.p.parser.nodeSet.types[fs]) || void 0 === ds ? void 0 : ds.isAnonymous) && (rs == this.p.lastBigReductionStart ? (this.p.bigReductionCount++, this.p.lastBigReductionSize = Es) : this.p.lastBigReductionSize < Es && (this.p.bigReductionCount = 1, this.p.lastBigReductionStart = rs, this.p.lastBigReductionSize = Es));
        let qs = Xs ? this.stack[Xs - 1] : 0,
          Ns = this.bufferBase + this.buffer.length - qs;
        if (fs < Bs.minRepeatTerm || 131072 & ss) {
          let ss = Bs.stateFlag(this.state, 1) ? this.pos : this.reducePos;
          this.storeNode(fs, rs, ss, Ns + 4, !0)
        }
        if (262144 & ss) this.state = this.stack[Xs];
        else {
          let ss = this.stack[Xs - 3];
          this.state = Bs.getGoto(ss, fs, !0)
        }
        for (; this.stack.length > Xs;) this.stack.pop();
        this.reduceContext(fs, rs)
      }
      storeNode(ss, ds, xs) {
        let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
          Bs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (0 == ss && (!this.stack.length || this.stack[this.stack.length - 1] < this.buffer.length + this.bufferBase)) {
          let ss = this,
            fs = this.buffer.length;
          if (0 == fs && ss.parent && (fs = ss.bufferBase - ss.parent.bufferBase, ss = ss.parent), fs > 0 && 0 == ss.buffer[fs - 4] && ss.buffer[fs - 1] > -1) {
            if (ds == xs) return;
            if (ss.buffer[fs - 2] >= ds) return void(ss.buffer[fs - 2] = xs)
          }
        }
        if (Bs && this.pos != xs) {
          let Bs = this.buffer.length;
          if (Bs > 0 && (0 != this.buffer[Bs - 4] || this.buffer[Bs - 1] < 0)) {
            let ss = !1;
            for (let ds = Bs; ds > 0 && this.buffer[ds - 2] > xs; ds -= 4)
              if (this.buffer[ds - 1] >= 0) {
                ss = !0;
                break
              } if (ss)
              for (; Bs > 0 && this.buffer[Bs - 2] > xs;) this.buffer[Bs] = this.buffer[Bs - 4], this.buffer[Bs + 1] = this.buffer[Bs - 3], this.buffer[Bs + 2] = this.buffer[Bs - 2], this.buffer[Bs + 3] = this.buffer[Bs - 1], Bs -= 4, fs > 4 && (fs -= 4)
          }
          this.buffer[Bs] = ss, this.buffer[Bs + 1] = ds, this.buffer[Bs + 2] = xs, this.buffer[Bs + 3] = fs
        } else this.buffer.push(ss, ds, xs, fs)
      }
      shift(ss, ds, xs, fs) {
        if (131072 & ss) this.pushState(65535 & ss, this.pos);
        else if (0 == (262144 & ss)) {
          let Bs = ss,
            {
              parser: Gs
            } = this.p;
          this.pos = fs;
          let Ys = Gs.stateFlag(Bs, 1);
          !Ys && (fs > xs || ds <= Gs.maxNode) && (this.reducePos = fs), this.pushState(Bs, Ys ? xs : Math.min(xs, this.reducePos)), this.shiftContext(ds, xs), ds <= Gs.maxNode && this.buffer.push(ds, xs, fs, 4)
        } else this.pos = fs, this.shiftContext(ds, xs), ds <= this.p.parser.maxNode && this.buffer.push(ds, xs, fs, 4)
      }
      apply(ss, ds, xs, fs) {
        65536 & ss ? this.reduce(ss) : this.shift(ss, ds, xs, fs)
      }
      useNode(ss, ds) {
        let xs = this.p.reused.length - 1;
        (xs < 0 || this.p.reused[xs] != ss) && (this.p.reused.push(ss), xs++);
        let fs = this.pos;
        this.reducePos = this.pos = fs + ss.length, this.pushState(ds, fs), this.buffer.push(xs, fs, this.reducePos, -1), this.curContext && this.updateContext(this.curContext.tracker.reuse(this.curContext.context, ss, this, this.p.stream.reset(this.pos - ss.length)))
      }
      split() {
        let ss = this,
          ds = ss.buffer.length;
        for (; ds > 0 && ss.buffer[ds - 2] > ss.reducePos;) ds -= 4;
        let xs = ss.buffer.slice(ds),
          fs = ss.bufferBase + ds;
        for (; ss && fs == ss.bufferBase;) ss = ss.parent;
        return new Bs(this.p, this.stack.slice(), this.state, this.reducePos, this.pos, this.score, xs, fs, this.curContext, this.lookAhead, ss)
      }
      recoverByDelete(ss, ds) {
        let xs = ss <= this.p.parser.maxNode;
        xs && this.storeNode(ss, this.pos, ds, 4), this.storeNode(0, this.pos, ds, xs ? 8 : 4), this.pos = this.reducePos = ds, this.score -= 190
      }
      canShift(ss) {
        for (let ds = new Ys(this);;) {
          let xs = this.p.parser.stateSlot(ds.state, 4) || this.p.parser.hasAction(ds.state, ss);
          if (0 == xs) return !1;
          if (0 == (65536 & xs)) return !0;
          ds.reduce(xs)
        }
      }
      recoverByInsert(ss) {
        if (this.stack.length >= 300) return [];
        let ds = this.p.parser.nextStates(this.state);
        if (ds.length > 8 || this.stack.length >= 120) {
          let xs = [];
          for (let fs, Bs = 0; Bs < ds.length; Bs += 2)(fs = ds[Bs + 1]) != this.state && this.p.parser.hasAction(fs, ss) && xs.push(ds[Bs], fs);
          if (this.stack.length < 120)
            for (let ss = 0; xs.length < 8 && ss < ds.length; ss += 2) {
              let fs = ds[ss + 1];
              xs.some(((ss, ds) => 1 & ds && ss == fs)) || xs.push(ds[ss], fs)
            }
          ds = xs
        }
        let xs = [];
        for (let fs = 0; fs < ds.length && xs.length < 4; fs += 2) {
          let ss = ds[fs + 1];
          if (ss == this.state) continue;
          let Bs = this.split();
          Bs.pushState(ss, this.pos), Bs.storeNode(0, Bs.pos, Bs.pos, 4, !0), Bs.shiftContext(ds[fs], this.pos), Bs.reducePos = this.pos, Bs.score -= 200, xs.push(Bs)
        }
        return xs
      }
      forceReduce() {
        let {
          parser: ss
        } = this.p, ds = ss.stateSlot(this.state, 5);
        if (0 == (65536 & ds)) return !1;
        if (!ss.validAction(this.state, ds)) {
          let xs = ds >> 19,
            fs = 65535 & ds,
            Bs = this.stack.length - 3 * xs;
          if (Bs < 0 || ss.getGoto(this.stack[Bs], fs, !1) < 0) {
            let ss = this.findForcedReduction();
            if (null == ss) return !1;
            ds = ss
          }
          this.storeNode(0, this.pos, this.pos, 4, !0), this.score -= 100
        }
        return this.reducePos = this.pos, this.reduce(ds), !0
      }
      findForcedReduction() {
        let {
          parser: ss
        } = this.p, ds = [], xs = (fs, Bs) => {
          if (!ds.includes(fs)) return ds.push(fs), ss.allActions(fs, (ds => {
            if (393216 & ds);
            else if (65536 & ds) {
              let xs = (ds >> 19) - Bs;
              if (xs > 1) {
                let fs = 65535 & ds,
                  Bs = this.stack.length - 3 * xs;
                if (Bs >= 0 && ss.getGoto(this.stack[Bs], fs, !1) >= 0) return xs << 19 | 65536 | fs
              }
            } else {
              let ss = xs(ds, Bs + 1);
              if (null != ss) return ss
            }
          }))
        };
        return xs(this.state, 0)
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
        for (let ds = 0; ds < this.stack.length; ds += 3)
          if (this.stack[ds] != ss.stack[ds]) return !1;
        return !0
      }
      get parser() {
        return this.p.parser
      }
      dialectEnabled(ss) {
        return this.p.parser.dialect.flags[ss]
      }
      shiftContext(ss, ds) {
        this.curContext && this.updateContext(this.curContext.tracker.shift(this.curContext.context, ss, this, this.p.stream.reset(ds)))
      }
      reduceContext(ss, ds) {
        this.curContext && this.updateContext(this.curContext.tracker.reduce(this.curContext.context, ss, this, this.p.stream.reset(ds)))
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
          let ds = new Gs(this.curContext.tracker, ss);
          ds.hash != this.curContext.hash && this.emitContext(), this.curContext = ds
        }
      }
      setLookAhead(ss) {
        return !(ss <= this.lookAhead) && (this.emitLookAhead(), this.lookAhead = ss, !0)
      }
      close() {
        this.curContext && this.curContext.tracker.strict && this.emitContext(), this.lookAhead > 0 && this.emitLookAhead()
      }
    }
    class Gs {
      constructor(ss, ds) {
        this.tracker = ss, this.context = ds, this.hash = ss.strict ? ss.hash(ds) : 0
      }
    }
    class Ys {
      constructor(ss) {
        this.start = ss, this.state = ss.state, this.stack = ss.stack, this.base = this.stack.length
      }
      reduce(ss) {
        let ds = 65535 & ss,
          xs = ss >> 19;
        0 == xs ? (this.stack == this.start.stack && (this.stack = this.stack.slice()), this.stack.push(this.state, 0, 0), this.base += 3) : this.base -= 3 * (xs - 1);
        let fs = this.start.p.parser.getGoto(this.stack[this.base - 3], ds, !0);
        this.state = fs
      }
    }
    class Xs {
      constructor(ss, ds, xs) {
        this.stack = ss, this.pos = ds, this.index = xs, this.buffer = ss.buffer, 0 == this.index && this.maybeNext()
      }
      static create(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss.bufferBase + ss.buffer.length;
        return new Xs(ss, ds, ds - ss.bufferBase)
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
        return new Xs(this.stack, this.pos, this.index)
      }
    }

    function rs(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uint16Array;
      if ("string" != typeof ss) return ss;
      let xs = null;
      for (let fs = 0, Bs = 0; fs < ss.length;) {
        let Gs = 0;
        for (;;) {
          let ds = ss.charCodeAt(fs++),
            xs = !1;
          if (126 == ds) {
            Gs = 65535;
            break
          }
          ds >= 92 && ds--, ds >= 34 && ds--;
          let Bs = ds - 32;
          if (Bs >= 46 && (Bs -= 46, xs = !0), Gs += Bs, xs) break;
          Gs *= 46
        }
        xs ? xs[Bs++] = Gs : xs = new ds(Gs)
      }
      return xs
    }
    class Es {
      constructor() {
        this.start = -1, this.value = -1, this.end = -1, this.extended = -1, this.lookAhead = 0, this.mask = 0, this.context = 0
      }
    }
    const qs = new Es;
    class Ns {
      constructor(ss, ds) {
        this.input = ss, this.pL = ds, this.chunk = "", this.chunkOff = 0, this.chunk2 = "", this.chunk2Pos = 0, this.next = -1, this.token = qs, this.rangeIndex = 0, this.pos = this.chunkPos = ds[0].from, this.range = ds[0], this.end = ds[ds.length - 1].to, this.readNext()
      }
      resolveOffset(ss, ds) {
        let xs = this.range,
          fs = this.rangeIndex,
          Bs = this.pos + ss;
        for (; Bs < xs.from;) {
          if (!fs) return null;
          let ss = this.pL[--fs];
          Bs -= xs.from - ss.to, xs = ss
        }
        for (; ds < 0 ? Bs > xs.to : Bs >= xs.to;) {
          if (fs == this.pL.length - 1) return null;
          let ss = this.pL[++fs];
          Bs += ss.from - xs.to, xs = ss
        }
        return Bs
      }
      clipPos(ss) {
        if (ss >= this.range.from && ss < this.range.to) return ss;
        for (let ds of this.pL)
          if (ds.to > ss) return Math.max(ss, ds.from);
        return this.end
      }
      peek(ss) {
        let ds, xs, fs = this.chunkOff + ss;
        if (fs >= 0 && fs < this.chunk.length) ds = this.pos + ss, xs = this.chunk.charCodeAt(fs);
        else {
          let fs = this.resolveOffset(ss, 1);
          if (null == fs) return -1;
          if (ds = fs, ds >= this.chunk2Pos && ds < this.chunk2Pos + this.chunk2.length) xs = this.chunk2.charCodeAt(ds - this.chunk2Pos);
          else {
            let ss = this.rangeIndex,
              fs = this.range;
            for (; fs.to <= ds;) fs = this.pL[++ss];
            this.chunk2 = this.input.chunk(this.chunk2Pos = ds), ds + this.chunk2.length > fs.to && (this.chunk2 = this.chunk2.slice(0, fs.to - ds)), xs = this.chunk2.charCodeAt(0)
          }
        }
        return ds >= this.token.lookAhead && (this.token.lookAhead = ds + 1), xs
      }
      acceptToken(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          xs = ds ? this.resolveOffset(ds, -1) : this.pos;
        if (null == xs || xs < this.token.start) throw new RangeError("Token end out of bounds");
        this.token.value = ss, this.token.end = xs
      }
      acceptTokenTo(ss, ds) {
        this.token.value = ss, this.token.end = ds
      }
      getChunk() {
        if (this.pos >= this.chunk2Pos && this.pos < this.chunk2Pos + this.chunk2.length) {
          let {
            chunk: ss,
            chunkPos: ds
          } = this;
          this.chunk = this.chunk2, this.chunkPos = this.chunk2Pos, this.chunk2 = ss, this.chunk2Pos = ds, this.chunkOff = this.pos - this.chunkPos
        } else {
          this.chunk2 = this.chunk, this.chunk2Pos = this.chunkPos;
          let ss = this.input.chunk(this.pos),
            ds = this.pos + ss.length;
          this.chunk = ds > this.range.to ? ss.slice(0, this.range.to - this.pos) : ss, this.chunkPos = this.pos, this.chunkOff = 0
        }
      }
      readNext() {
        return this.chunkOff >= this.chunk.length && (this.getChunk(), this.chunkOff == this.chunk.length) ? this.next = -1 : this.next = this.chunk.charCodeAt(this.chunkOff)
      }
      advance() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        for (this.chunkOff += ss; this.pos + ss >= this.range.to;) {
          if (this.rangeIndex == this.pL.length - 1) return this.setDone();
          ss -= this.range.to - this.pos, this.range = this.pL[++this.rangeIndex], this.pos = this.range.from
        }
        return this.pos += ss, this.pos >= this.token.lookAhead && (this.token.lookAhead = this.pos + 1), this.readNext()
      }
      setDone() {
        return this.pos = this.chunkPos = this.end, this.range = this.pL[this.rangeIndex = this.pL.length - 1], this.chunk = "", this.next = -1
      }
      reset(ss, ds) {
        if (ds ? (this.token = ds, ds.start = ss, ds.lookAhead = ss + 1, ds.value = ds.extended = -1) : this.token = qs, this.pos != ss) {
          if (this.pos = ss, ss == this.end) return this.setDone(), this;
          for (; ss < this.range.from;) this.range = this.pL[--this.rangeIndex];
          for (; ss >= this.range.to;) this.range = this.pL[++this.rangeIndex];
          ss >= this.chunkPos && ss < this.chunkPos + this.chunk.length ? this.chunkOff = ss - this.chunkPos : (this.chunk = "", this.chunkOff = 0), this.readNext()
        }
        return this
      }
      read(ss, ds) {
        if (ss >= this.chunkPos && ds <= this.chunkPos + this.chunk.length) return this.chunk.slice(ss - this.chunkPos, ds - this.chunkPos);
        if (ss >= this.chunk2Pos && ds <= this.chunk2Pos + this.chunk2.length) return this.chunk2.slice(ss - this.chunk2Pos, ds - this.chunk2Pos);
        if (ss >= this.range.from && ds <= this.range.to) return this.input.read(ss, ds);
        let xs = "";
        for (let fs of this.pL) {
          if (fs.from >= ds) break;
          fs.to > ss && (xs += this.input.read(Math.max(fs.from, ss), Math.min(fs.to, ds)))
        }
        return xs
      }
    }
    class Ks {
      constructor(ss, ds) {
        this.data = ss, this.id = ds
      }
      token(ss, ds) {
        let {
          parser: xs
        } = ds.p;
        Vs(this.data, ss, ds, this.id, xs.data, xs.tokenPrecTable)
      }
    }
    Ks.prototype.contextual = Ks.prototype.fallback = Ks.prototype.extend = !1;
    class ws {
      constructor(ss, ds, xs) {
        this.precTable = ds, this.elseToken = xs, this.data = "string" == typeof ss ? rs(ss) : ss
      }
      token(ss, ds) {
        let xs = ss.pos,
          fs = 0;
        for (;;) {
          let xs = ss.next < 0,
            Bs = ss.resolveOffset(1, 1);
          if (Vs(this.data, ss, ds, 0, this.data, this.precTable), ss.token.value > -1) break;
          if (null == this.elseToken) return;
          if (xs || fs++, null == Bs) break;
          ss.reset(Bs, ss.token)
        }
        fs && (ss.reset(xs, ss.token), ss.acceptToken(this.elseToken, fs))
      }
    }
    ws.prototype.contextual = Ks.prototype.fallback = Ks.prototype.extend = !1;
    class Ls {
      constructor(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.token = ss, this.contextual = !!ds.contextual, this.fallback = !!ds.fallback, this.extend = !!ds.extend
      }
    }

    function Vs(ss, ds, xs, fs, Bs, Gs) {
      let Ys = 0,
        Xs = 1 << fs,
        {
          dialect: rs
        } = xs.p.parser;
      ss: for (; 0 != (Xs & ss[Ys]);) {
        let xs = ss[Ys + 1];
        for (let Ns = Ys + 3; Ns < xs; Ns += 2)
          if ((ss[Ns + 1] & Xs) > 0) {
            let xs = ss[Ns];
            if (rs.allows(xs) && (-1 == ds.token.value || ds.token.value == xs || is(xs, ds.token.value, Bs, Gs))) {
              ds.acceptToken(xs);
              break
            }
          } let fs = ds.next,
          Es = 0,
          qs = ss[Ys + 2];
        if (!(ds.next < 0 && qs > Es && 65535 == ss[xs + 3 * qs - 3])) {
          for (; Es < qs;) {
            let Bs = Es + qs >> 1,
              Gs = xs + Bs + (Bs << 1),
              Xs = ss[Gs],
              rs = ss[Gs + 1] || 65536;
            if (fs < Xs) qs = Bs;
            else {
              if (!(fs >= rs)) {
                Ys = ss[Gs + 2], ds.advance();
                continue ss
              }
              Es = Bs + 1
            }
          }
          break
        }
        Ys = ss[xs + 3 * qs - 1]
      }
    }

    function Fs(ss, ds, xs) {
      for (let fs, Bs = ds; 65535 != (fs = ss[Bs]); Bs++)
        if (fs == xs) return Bs - ds;
      return -1
    }

    function is(ss, ds, xs, fs) {
      let Bs = Fs(xs, fs, ds);
      return Bs < 0 || Fs(xs, fs, ss) < Bs
    }
    const Os = "undefined" != typeof process && {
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
    let ps = null;

    function us(ss, ds, xs) {
      let Bs = ss.cursor(fs.e.IncludeAnonymous);
      for (Bs.moveTo(ds);;)
        if (!(xs < 0 ? Bs.childBefore(ds) : Bs.childAfter(ds)))
          for (;;) {
            if ((xs < 0 ? Bs.to < ds : Bs.from > ds) && !Bs.type.isError) return xs < 0 ? Math.max(0, Math.min(Bs.to - 1, ds - 25)) : Math.min(ss.length, Math.max(Bs.from + 1, ds + 25));
            if (xs < 0 ? Bs.prevSibling() : Bs.nextSibling()) break;
            if (!Bs.parent()) return xs < 0 ? 0 : ss.length
          }
    }
    class gs {
      constructor(ss, ds) {
        this.fragments = ss, this.nodeSet = ds, this.i = 0, this.fragment = null, this.safeFrom = -1, this.safeTo = -1, this.trees = [], this.start = [], this.index = [], this.nextFragment()
      }
      nextFragment() {
        let ss = this.fragment = this.i == this.fragments.length ? null : this.fragments[this.i++];
        if (ss) {
          for (this.safeFrom = ss.openStart ? us(ss.tree, ss.from + ss.offset, 1) - ss.offset : ss.from, this.safeTo = ss.openEnd ? us(ss.tree, ss.to + ss.offset, -1) - ss.offset : ss.to; this.trees.length;) this.trees.pop(), this.start.pop(), this.index.pop();
          this.trees.push(ss.tree), this.start.push(-ss.offset), this.index.push(0), this.nextStart = this.safeFrom
        } else this.nextStart = 1e9
      }
      nodeAt(ss) {
        if (ss < this.nextStart) return null;
        for (; this.fragment && this.safeTo <= ss;) this.nextFragment();
        if (!this.fragment) return null;
        for (;;) {
          let ds = this.trees.length - 1;
          if (ds < 0) return this.nextFragment(), null;
          let xs = this.trees[ds],
            Bs = this.index[ds];
          if (Bs == xs.children.length) {
            this.trees.pop(), this.start.pop(), this.index.pop();
            continue
          }
          let Gs = xs.children[Bs],
            Ys = this.start[ds] + xs.positions[Bs];
          if (Ys > ss) return this.nextStart = Ys, null;
          if (Gs instanceof fs.u) {
            if (Ys == ss) {
              if (Ys < this.safeFrom) return null;
              let ss = Ys + Gs.length;
              if (ss <= this.safeTo) {
                let ds = Gs.prop(fs.h.lookAhead);
                if (!ds || ss + ds < this.fragment.to) return Gs
              }
            }
            this.index[ds]++, Ys + Gs.length >= Math.max(this.safeFrom, ss) && (this.trees.push(Gs), this.start.push(Ys), this.index.push(0))
          } else this.index[ds]++, this.nextStart = Ys + Gs.length
        }
      }
    }
    class es {
      constructor(ss, ds) {
        this.stream = ds, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = ss.tokenizers.map((ss => new Es))
      }
      getActions(ss) {
        let ds = 0,
          xs = null,
          {
            parser: fs
          } = ss.p,
          {
            tokenizers: Bs
          } = fs,
          Gs = fs.stateSlot(ss.state, 3),
          Ys = ss.curContext ? ss.curContext.hash : 0,
          Xs = 0;
        for (let rs = 0; rs < Bs.length; rs++) {
          if (0 == (1 << rs & Gs)) continue;
          let fs = Bs[rs],
            Es = this.tokens[rs];
          if ((!xs || fs.fallback) && ((fs.contextual || Es.start != ss.pos || Es.mask != Gs || Es.context != Ys) && (this.updateCachedToken(Es, fs, ss), Es.mask = Gs, Es.context = Ys), Es.lookAhead > Es.end + 25 && (Xs = Math.max(Es.lookAhead, Xs)), 0 != Es.value)) {
            let Bs = ds;
            if (Es.extended > -1 && (ds = this.addActions(ss, Es.extended, Es.end, ds)), ds = this.addActions(ss, Es.value, Es.end, ds), !fs.extend && (xs = Es, ds > Bs)) break
          }
        }
        for (; this.actions.length > ds;) this.actions.pop();
        return Xs && ss.setLookAhead(Xs), xs || ss.pos != this.stream.end || (xs = new Es, xs.value = ss.p.parser.eofTerm, xs.start = xs.end = ss.pos, ds = this.addActions(ss, xs.value, xs.end, ds)), this.mainToken = xs, this.actions
      }
      getMainToken(ss) {
        if (this.mainToken) return this.mainToken;
        let ds = new Es,
          {
            pos: xs,
            p: fs
          } = ss;
        return ds.start = xs, ds.end = Math.min(xs + 1, fs.stream.end), ds.value = xs == fs.stream.end ? fs.parser.eofTerm : 0, ds
      }
      updateCachedToken(ss, ds, xs) {
        let fs = this.stream.clipPos(xs.pos);
        if (ds.token(this.stream.reset(fs, ss), xs), ss.value > -1) {
          let {
            parser: ds
          } = xs.p;
          for (let fs = 0; fs < ds.specialized.length; fs++)
            if (ds.specialized[fs] == ss.value) {
              let Bs = ds.specializers[fs](this.stream.read(ss.start, ss.end), xs);
              if (Bs >= 0 && xs.p.parser.dialect.allows(Bs >> 1)) {
                0 == (1 & Bs) ? ss.value = Bs >> 1 : ss.extended = Bs >> 1;
                break
              }
            }
        } else ss.value = 0, ss.end = this.stream.clipPos(fs + 1)
      }
      putAction(ss, ds, xs, fs) {
        for (let Bs = 0; Bs < fs; Bs += 3)
          if (this.actions[Bs] == ss) return fs;
        return this.actions[fs++] = ss, this.actions[fs++] = ds, this.actions[fs++] = xs, fs
      }
      addActions(ss, ds, xs, fs) {
        let {
          state: Bs
        } = ss, {
          parser: Gs
        } = ss.p, {
          data: Ys
        } = Gs;
        for (let Xs = 0; Xs < 2; Xs++)
          for (let ss = Gs.stateSlot(Bs, Xs ? 2 : 1);; ss += 3) {
            if (65535 == Ys[ss]) {
              if (1 != Ys[ss + 1]) {
                0 == fs && 2 == Ys[ss + 1] && (fs = this.putAction(Hs(Ys, ss + 2), ds, xs, fs));
                break
              }
              ss = Hs(Ys, ss + 2)
            }
            Ys[ss] == ds && (fs = this.putAction(Hs(Ys, ss + 1), ds, xs, fs))
          }
        return fs
      }
    }
    class Rs {
      constructor(ss, ds, xs, fs) {
        this.parser = ss, this.input = ds, this.pL = fs, this.recovering = 0, this.nextStackID = 9812, this.minStackPos = 0, this.reused = [], this.stoppedAt = null, this.lastBigReductionStart = -1, this.lastBigReductionSize = 0, this.bigReductionCount = 0, this.stream = new Ns(ds, fs), this.tokens = new es(ss, this.stream), this.topTerm = ss.top[1];
        let {
          from: Gs
        } = fs[0];
        this.stacks = [Bs.start(this, ss.top[0], Gs)], this.fragments = xs.length && this.stream.end - Gs > 4 * ss.bufferLength ? new gs(xs, ss.nodeSet) : null
      }
      get parsedPos() {
        return this.minStackPos
      }
      advance() {
        let ss, ds, xs = this.stacks,
          fs = this.minStackPos,
          Bs = this.stacks = [];
        if (this.bigReductionCount > 300 && 1 == xs.length) {
          let [ss] = xs;
          for (; ss.forceReduce() && ss.stack.length && ss.stack[ss.stack.length - 2] >= this.lastBigReductionStart;);
          this.bigReductionCount = this.lastBigReductionSize = 0
        }
        for (let Gs = 0; Gs < xs.length; Gs++) {
          let Ys = xs[Gs];
          for (;;) {
            if (this.tokens.mainToken = null, Ys.pos > fs) Bs.push(Ys);
            else {
              if (this.advanceStack(Ys, Bs, xs)) continue;
              {
                ss || (ss = [], ds = []), ss.push(Ys);
                let xs = this.tokens.getMainToken(Ys);
                ds.push(xs.value, xs.end)
              }
            }
            break
          }
        }
        if (!Bs.length) {
          let ds = ss && function(ss) {
            let ds = null;
            for (let xs of ss) {
              let ss = xs.p.stoppedAt;
              (xs.pos == xs.p.stream.end || null != ss && xs.pos > ss) && xs.p.parser.stateFlag(xs.state, 2) && (!ds || ds.score < xs.score) && (ds = xs)
            }
            return ds
          }(ss);
          if (ds) return Os && console.log("Finish with " + this.stackID(ds)), this.stackToTree(ds);
          if (this.parser.strict) throw Os && ss && console.log("Stuck with token " + (this.tokens.mainToken ? this.parser.getName(this.tokens.mainToken.value) : "none")), new SyntaxError("No parse at " + fs);
          this.recovering || (this.recovering = 5)
        }
        if (this.recovering && ss) {
          let xs = null != this.stoppedAt && ss[0].pos > this.stoppedAt ? ss[0] : this.runRecovery(ss, ds, Bs);
          if (xs) return Os && console.log("Force-finish " + this.stackID(xs)), this.stackToTree(xs.forceAll())
        }
        if (this.recovering) {
          let ss = 1 == this.recovering ? 1 : 3 * this.recovering;
          if (Bs.length > ss)
            for (Bs.sort(((ss, ds) => ds.score - ss.score)); Bs.length > ss;) Bs.pop();
          Bs.some((ss => ss.reducePos > fs)) && this.recovering--
        } else if (Bs.length > 1) {
          ss: for (let ss = 0; ss < Bs.length - 1; ss++) {
            let ds = Bs[ss];
            for (let xs = ss + 1; xs < Bs.length; xs++) {
              let fs = Bs[xs];
              if (ds.sameState(fs) || ds.buffer.length > 500 && fs.buffer.length > 500) {
                if (!((ds.score - fs.score || ds.buffer.length - fs.buffer.length) > 0)) {
                  Bs.splice(ss--, 1);
                  continue ss
                }
                Bs.splice(xs--, 1)
              }
            }
          }
          Bs.length > 12 && (Bs.sort(((ss, ds) => ds.score - ss.score)), Bs.splice(12, Bs.length - 12))
        }
        this.minStackPos = Bs[0].pos;
        for (let Gs = 1; Gs < Bs.length; Gs++) Bs[Gs].pos < this.minStackPos && (this.minStackPos = Bs[Gs].pos);
        return null
      }
      stopAt(ss) {
        if (null != this.stoppedAt && this.stoppedAt < ss) throw new RangeError("Can't move stoppedAt forward");
        this.stoppedAt = ss
      }
      advanceStack(ss, ds, xs) {
        let Bs = ss.pos,
          {
            parser: Gs
          } = this,
          Ys = Os ? this.stackID(ss) + " -> " : "";
        if (null != this.stoppedAt && Bs > this.stoppedAt) return ss.forceReduce() ? ss : null;
        if (this.fragments) {
          let ds = ss.curContext && ss.curContext.tracker.strict,
            xs = ds ? ss.curContext.hash : 0;
          for (let Xs = this.fragments.nodeAt(Bs); Xs;) {
            let Bs = this.parser.nodeSet.types[Xs.type.id] == Xs.type ? Gs.getGoto(ss.state, Xs.type.id) : -1;
            if (Bs > -1 && Xs.length && (!ds || (Xs.prop(fs.h.contextHash) || 0) == xs)) return ss.useNode(Xs, Bs), Os && console.log(Ys + this.stackID(ss) + ` (via reuse of ${Gs.getName(Xs.type.id)})`), !0;
            if (!(Xs instanceof fs.u) || 0 == Xs.children.length || Xs.positions[0] > 0) break;
            let rs = Xs.children[0];
            if (!(rs instanceof fs.u && 0 == Xs.positions[0])) break;
            Xs = rs
          }
        }
        let Xs = Gs.stateSlot(ss.state, 4);
        if (Xs > 0) return ss.reduce(Xs), Os && console.log(Ys + this.stackID(ss) + ` (via always-reduce ${Gs.getName(65535&Xs)})`), !0;
        if (ss.stack.length >= 8400)
          for (; ss.stack.length > 6e3 && ss.forceReduce(););
        let rs = this.tokens.getActions(ss);
        for (let fs = 0; fs < rs.length;) {
          let Xs = rs[fs++],
            Es = rs[fs++],
            qs = rs[fs++],
            Ns = fs == rs.length || !xs,
            Ks = Ns ? ss : ss.split(),
            ws = this.tokens.mainToken;
          if (Ks.apply(Xs, Es, ws ? ws.start : Ks.pos, qs), Os && console.log(Ys + this.stackID(Ks) + ` (via ${0==(65536&Xs)?"shift":`reduce of ${Gs.getName(65535&Xs)}`} for ${Gs.getName(Es)} @ ${Bs}${Ks==ss?"":", split"})`), Ns) return !0;
          Ks.pos > Bs ? ds.push(Ks) : xs.push(Ks)
        }
        return !1
      }
      advanceFully(ss, ds) {
        let xs = ss.pos;
        for (;;) {
          if (!this.advanceStack(ss, null, null)) return !1;
          if (ss.pos > xs) return Ss(ss, ds), !0
        }
      }
      runRecovery(ss, ds, xs) {
        let fs = null,
          Bs = !1;
        for (let Gs = 0; Gs < ss.length; Gs++) {
          let Ys = ss[Gs],
            Xs = ds[Gs << 1],
            rs = ds[1 + (Gs << 1)],
            Es = Os ? this.stackID(Ys) + " -> " : "";
          if (Ys.deadEnd) {
            if (Bs) continue;
            if (Bs = !0, Ys.restart(), Os && console.log(Es + this.stackID(Ys) + " (restarted)"), this.advanceFully(Ys, xs)) continue
          }
          let qs = Ys.split(),
            Ns = Es;
          for (let ss = 0; ss < 10 && qs.forceReduce(); ss++) {
            if (Os && console.log(Ns + this.stackID(qs) + " (via force-reduce)"), this.advanceFully(qs, xs)) break;
            Os && (Ns = this.stackID(qs) + " -> ")
          }
          for (let ss of Ys.recoverByInsert(Xs)) Os && console.log(Es + this.stackID(ss) + " (via recover-insert)"), this.advanceFully(ss, xs);
          this.stream.end > Ys.pos ? (rs == Ys.pos && (rs++, Xs = 0), Ys.recoverByDelete(Xs, rs), Os && console.log(Es + this.stackID(Ys) + ` (via recover-delete ${this.parser.getName(Xs)})`), Ss(Ys, xs)) : (!fs || fs.score < qs.score) && (fs = qs)
        }
        return fs
      }
      stackToTree(ss) {
        return ss.close(), fs.u.build({
          buffer: Xs.create(ss),
          nodeSet: this.parser.nodeSet,
          topID: this.topTerm,
          maxBufferLength: this.parser.bufferLength,
          reused: this.reused,
          start: this.pL[0].from,
          length: ss.pos - this.pL[0].from,
          minRepeatType: this.parser.minRepeatTerm
        })
      }
      stackID(ss) {
        let ds = (ps || (ps = new WeakMap)).get(ss);
        return ds || ps.set(ss, ds = String.fromCodePoint(this.nextStackID++)), ds + ss
      }
    }

    function Ss(ss, ds) {
      for (let xs = 0; xs < ds.length; xs++) {
        let fs = ds[xs];
        if (fs.pos == ss.pos && fs.sameState(ss)) return void(ds[xs].score < ss.score && (ds[xs] = ss))
      }
      ds.push(ss)
    }
    class bs {
      constructor(ss, ds, xs) {
        this.source = ss, this.flags = ds, this.disabled = xs
      }
      allows(ss) {
        return !this.disabled || 0 == this.disabled[ss]
      }
    }
    const Ws = ss => ss;
    class cs extends fs.p {
      constructor(ss) {
        if (super(), this.wrappers = [], 14 != ss.version) throw new RangeError(`Parser version (${ss.version}) doesn't match runtime version (14)`);
        let ds = ss.nodeNames.split(" ");
        this.minRepeatTerm = ds.length;
        for (let fs = 0; fs < ss.repeatNodeCount; fs++) ds.push("");
        let xs = Object.keys(ss.topRules).map((ds => ss.topRules[ds][1])),
          Bs = [];
        for (let fs = 0; fs < ds.length; fs++) Bs.push([]);

        function Gs(ss, ds, xs) {
          Bs[ss].push([ds, ds.deserialize(String(xs))])
        }
        if (ss.nodeProps)
          for (let Xs of ss.nodeProps) {
            let ss = Xs[0];
            "string" == typeof ss && (ss = fs.h[ss]);
            for (let ds = 1; ds < Xs.length;) {
              let xs = Xs[ds++];
              if (xs >= 0) Gs(xs, ss, Xs[ds++]);
              else {
                let fs = Xs[ds + -xs];
                for (let Bs = -xs; Bs > 0; Bs--) Gs(Xs[ds++], ss, fs);
                ds++
              }
            }
          }
        this.nodeSet = new fs.i(ds.map(((ds, Gs) => fs.m.define({
          name: Gs >= this.minRepeatTerm ? void 0 : ds,
          id: Gs,
          props: Bs[Gs],
          top: xs.indexOf(Gs) > -1,
          error: 0 == Gs,
          skipped: ss.skippedNodes && ss.skippedNodes.indexOf(Gs) > -1
        })))), ss.propSources && (this.nodeSet = this.nodeSet.extend(...ss.propSources)), this.strict = !1, this.bufferLength = fs.b;
        let Ys = rs(ss.tokenData);
        this.context = ss.context, this.specializerSpecs = ss.specialized || [], this.specialized = new Uint16Array(this.specializerSpecs.length);
        for (let fs = 0; fs < this.specializerSpecs.length; fs++) this.specialized[fs] = this.specializerSpecs[fs].term;
        this.specializers = this.specializerSpecs.map(vs), this.states = rs(ss.states, Uint32Array), this.data = rs(ss.stateData), this.goto = rs(ss.goto), this.maxTerm = ss.maxTerm, this.tokenizers = ss.tokenizers.map((ss => "number" == typeof ss ? new Ks(Ys, ss) : ss)), this.topRules = ss.topRules, this.dialects = ss.dialects || {}, this.dynamicPrecedences = ss.dynamicPrecedences || null, this.tokenPrecTable = ss.tokenPrec, this.termNames = ss.termNames || null, this.maxNode = this.nodeSet.types.length - 1, this.dialect = this.parseDialect(), this.top = this.topRules[Object.keys(this.topRules)[0]]
      }
      createParse(ss, ds, xs) {
        let fs = new Rs(this, ss, ds, xs);
        for (let Bs of this.wrappers) fs = Bs(fs, ss, ds, xs);
        return fs
      }
      getGoto(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          fs = this.goto;
        if (ds >= fs[0]) return -1;
        for (let Bs = fs[ds + 1];;) {
          let ds = fs[Bs++],
            Gs = 1 & ds,
            Ys = fs[Bs++];
          if (Gs && xs) return Ys;
          for (let xs = Bs + (ds >> 1); Bs < xs; Bs++)
            if (fs[Bs] == ss) return Ys;
          if (Gs) return -1
        }
      }
      hasAction(ss, ds) {
        let xs = this.data;
        for (let fs = 0; fs < 2; fs++)
          for (let Bs, Gs = this.stateSlot(ss, fs ? 2 : 1);; Gs += 3) {
            if (65535 == (Bs = xs[Gs])) {
              if (1 != xs[Gs + 1]) {
                if (2 == xs[Gs + 1]) return Hs(xs, Gs + 2);
                break
              }
              Bs = xs[Gs = Hs(xs, Gs + 2)]
            }
            if (Bs == ds || 0 == Bs) return Hs(xs, Gs + 1)
          }
        return 0
      }
      stateSlot(ss, ds) {
        return this.states[6 * ss + ds]
      }
      stateFlag(ss, ds) {
        return (this.stateSlot(ss, 0) & ds) > 0
      }
      validAction(ss, ds) {
        return !!this.allActions(ss, (ss => ss == ds || null))
      }
      allActions(ss, ds) {
        let xs = this.stateSlot(ss, 4),
          fs = xs ? ds(xs) : void 0;
        for (let Bs = this.stateSlot(ss, 1); null == fs; Bs += 3) {
          if (65535 == this.data[Bs]) {
            if (1 != this.data[Bs + 1]) break;
            Bs = Hs(this.data, Bs + 2)
          }
          fs = ds(Hs(this.data, Bs + 1))
        }
        return fs
      }
      nextStates(ss) {
        let ds = [];
        for (let xs = this.stateSlot(ss, 1);; xs += 3) {
          if (65535 == this.data[xs]) {
            if (1 != this.data[xs + 1]) break;
            xs = Hs(this.data, xs + 2)
          }
          if (0 == (1 & this.data[xs + 2])) {
            let ss = this.data[xs + 1];
            ds.some(((ds, xs) => 1 & xs && ds == ss)) || ds.push(this.data[xs], ss)
          }
        }
        return ds
      }
      configure(ss) {
        let ds = Object.assign(Object.create(cs.prototype), this);
        if (ss.props && (ds.nodeSet = this.nodeSet.extend(...ss.props)), ss.top) {
          let xs = this.topRules[ss.top];
          if (!xs) throw new RangeError(`Invalid top rule name ${ss.top}`);
          ds.top = xs
        }
        return ss.tokenizers && (ds.tokenizers = this.tokenizers.map((ds => {
          let xs = ss.tokenizers.find((ss => ss.from == ds));
          return xs ? xs.to : ds
        }))), ss.specializers && (ds.specializers = this.specializers.slice(), ds.specializerSpecs = this.specializerSpecs.map(((xs, fs) => {
          let Bs = ss.specializers.find((ss => ss.from == xs.external));
          if (!Bs) return xs;
          let Gs = Object.assign(Object.assign({}, xs), {
            external: Bs.to
          });
          return ds.specializers[fs] = vs(Gs), Gs
        }))), ss.contextTracker && (ds.context = ss.contextTracker), ss.dialect && (ds.dialect = this.parseDialect(ss.dialect)), null != ss.strict && (ds.strict = ss.strict), ss.wrap && (ds.wrappers = ds.wrappers.concat(ss.wrap)), null != ss.bufferLength && (ds.bufferLength = ss.bufferLength), ds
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
        let ds = this.dynamicPrecedences;
        return null == ds ? 0 : ds[ss] || 0
      }
      parseDialect(ss) {
        let ds = Object.keys(this.dialects),
          xs = ds.map((() => !1));
        if (ss)
          for (let Bs of ss.split(" ")) {
            let ss = ds.indexOf(Bs);
            ss >= 0 && (xs[ss] = !0)
          }
        let fs = null;
        for (let Bs = 0; Bs < ds.length; Bs++)
          if (!xs[Bs])
            for (let ss, xs = this.dialects[ds[Bs]]; 65535 != (ss = this.data[xs++]);)(fs || (fs = new Uint8Array(this.maxTerm + 1)))[ss] = 1;
        return new bs(ss, xs, fs)
      }
      static deserialize(ss) {
        return new cs(ss)
      }
    }

    function Hs(ss, ds) {
      return ss[ds] | ss[ds + 1] << 16
    }

    function vs(ss) {
      if (ss.external) {
        let ds = ss.extend ? 1 : 0;
        return (xs, fs) => ss.external(xs, fs) << 1 | ds
      }
      return ss.get
    }
    var Us = xs(56097);
    const Ts = [9, 10, 11, 12, 13, 32, 133, 160, 5760, 8192, 8193, 8194, 8195, 8196, 8197, 8198, 8199, 8200, 8201, 8202, 8232, 8233, 8239, 8287, 12288],
      ys = new class {
        constructor(ss) {
          this.start = ss.start, this.shift = ss.shift || Ws, this.reduce = ss.reduce || Ws, this.reuse = ss.reuse || Ws, this.hash = ss.hash || (() => 0), this.strict = !1 !== ss.strict
        }
      }({
        start: !1,
        shift: (ss, ds) => 5 == ds || 6 == ds || 320 == ds ? ss : 321 == ds,
        strict: !1
      }),
      Zs = new Ls(((ss, ds) => {
        let {
          next: xs
        } = ss;
        (125 == xs || -1 == xs || ds.context) && ss.acceptToken(318)
      }), {
        contextual: !0,
        fallback: !0
      }),
      Cs = new Ls(((ss, ds) => {
        let xs, {
          next: fs
        } = ss;
        Ts.indexOf(fs) > -1 || (47 != fs || 47 != (xs = ss.peek(1)) && 42 != xs) && (125 == fs || 59 == fs || -1 == fs || ds.context || ss.acceptToken(316))
      }), {
        contextual: !0
      }),
      As = new Ls(((ss, ds) => {
        91 != ss.next || ds.context || ss.acceptToken(317)
      }), {
        contextual: !0
      }),
      zs = new Ls(((ss, ds) => {
        let {
          next: xs
        } = ss;
        if (43 == xs || 45 == xs) {
          if (ss.advance(), xs == ss.next) {
            ss.advance();
            let xs = !ds.context && ds.canShift(1);
            ss.acceptToken(xs ? 1 : 2)
          }
        } else 63 == xs && 46 == ss.peek(1) && (ss.advance(), ss.advance(), (ss.next < 48 || ss.next > 57) && ss.acceptToken(3))
      }), {
        contextual: !0
      });

    function as(ss, ds) {
      return ss >= 65 && ss <= 90 || ss >= 97 && ss <= 122 || 95 == ss || ss >= 192 || !ds && ss >= 48 && ss <= 57
    }
    const ls = new Ls(((ss, ds) => {
        if (60 != ss.next || !ds.dialectEnabled(0)) return;
        if (ss.advance(), 47 == ss.next) return;
        let xs = 0;
        for (; Ts.indexOf(ss.next) > -1;) ss.advance(), xs++;
        if (as(ss.next, !0)) {
          for (ss.advance(), xs++; as(ss.next, !1);) ss.advance(), xs++;
          for (; Ts.indexOf(ss.next) > -1;) ss.advance(), xs++;
          if (44 == ss.next) return;
          for (let ds = 0;; ds++) {
            if (7 == ds) {
              if (!as(ss.next, !0)) return;
              break
            }
            if (ss.next != "extends".charCodeAt(ds)) break;
            ss.advance(), xs++
          }
        }
        ss.acceptToken(4, -xs)
      })),
      os = (0, Us.i)({
        "get set async static": Us.o.modifier,
        "for while do if else switch try catch finally return throw break continue default case defer": Us.o.controlKeyword,
        "in of await yield void typeof delete instanceof as satisfies": Us.o.operatorKeyword,
        "let var const using function class extends": Us.o.definitionKeyword,
        "import export from": Us.o.moduleKeyword,
        "with debugger new": Us.o.keyword,
        TemplateString: Us.o.special(Us.o.string),
        super: Us.o.atom,
        BooleanLiteral: Us.o.bool,
        this: Us.o.self,
        null: Us.o.null,
        Star: Us.o.modifier,
        VariableName: Us.o.variableName,
        "CallExpression/VariableName TaggedTemplateExpression/VariableName": Us.o.function(Us.o.variableName),
        VariableDefinition: Us.o.definition(Us.o.variableName),
        Label: Us.o.labelName,
        PropertyName: Us.o.propertyName,
        PrivatePropertyName: Us.o.special(Us.o.propertyName),
        "CallExpression/MemberExpression/PropertyName": Us.o.function(Us.o.propertyName),
        "FunctionDeclaration/VariableDefinition": Us.o.function(Us.o.definition(Us.o.variableName)),
        "ClassDeclaration/VariableDefinition": Us.o.definition(Us.o.className),
        "NewExpression/VariableName": Us.o.className,
        PropertyDefinition: Us.o.definition(Us.o.propertyName),
        PrivatePropertyDefinition: Us.o.definition(Us.o.special(Us.o.propertyName)),
        UpdateOp: Us.o.updateOperator,
        "LineComment Hashbang": Us.o.lineComment,
        BlockComment: Us.o.blockComment,
        Number: Us.o.number,
        String: Us.o.string,
        Escape: Us.o.escape,
        ArithOp: Us.o.arithmeticOperator,
        LogicOp: Us.o.logicOperator,
        BitOp: Us.o.bitwiseOperator,
        CompareOp: Us.o.compareOperator,
        RegExp: Us.o.regexp,
        Equals: Us.o.definitionOperator,
        Arrow: Us.o.function(Us.o.punctuation),
        ": Spread": Us.o.punctuation,
        "( )": Us.o.paren,
        "[ ]": Us.o.squareBracket,
        "{ }": Us.o.brace,
        "InterpolationStart InterpolationEnd": Us.o.special(Us.o.brace),
        ".": Us.o.derefOperator,
        ", ;": Us.o.separator,
        "@": Us.o.meta,
        TypeName: Us.o.typeName,
        TypeDefinition: Us.o.definition(Us.o.typeName),
        "type enum interface implements namespace module declare": Us.o.definitionKeyword,
        "abstract global Privacy readonly override": Us.o.modifier,
        "is keyof unique infer asserts": Us.o.operatorKeyword,
        JSXAttributeValue: Us.o.attributeValue,
        JSXText: Us.o.content,
        "JSXStartTag JSXStartCloseTag JSXSelfCloseEndTag JSXEndTag": Us.o.angleBracket,
        "JSXIdentifier JSXNameSpacedName": Us.o.tagName,
        "JSXAttribute/JSXIdentifier JSXAttribute/JSXNameSpacedName": Us.o.attributeName,
        "JSXBuiltin/JSXIdentifier": Us.o.standard(Us.o.tagName)
      }),
      ms = {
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
      Is = {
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
      Qs = {
        __proto__: null,
        "<": 193
      },
      ks = cs.deserialize({
        version: 14,
        states: "$F|Q%TQlOOO%[QlOOO'_QpOOP(lO`OOO*zQ!0MxO'#CiO+RO#tO'#CjO+aO&jO'#CjO+oO#@ItO'#DaO.QQlO'#DgO.bQlO'#DrO%[QlO'#DzO0fQlO'#ESOOQ!0Lf'#E['#E[O1PQ`O'#EXOOQO'#Ep'#EpOOQO'#Il'#IlO1XQ`O'#GsO1dQ`O'#EoO1iQ`O'#EoO3hQ!0MxO'#JrO6[Q!0MxO'#JsO6uQ`O'#F]O6zQ,UO'#FtOOQ!0Lf'#Ff'#FfO7VO7dO'#FfO9XQMhO'#F|O9`Q`O'#F{OOQ!0Lf'#Js'#JsOOQ!0Lb'#Jr'#JrO9eQ`O'#GwOOQ['#K_'#K_O9pQ`O'#IYO9uQ!0LrO'#IZOOQ['#J`'#J`OOQ['#I_'#I_Q`QlOOQ`QlOOO9}Q!L^O'#DvO:UQlO'#EOO:]QlO'#EQO9kQ`O'#GsO:dQMhO'#CoO:rQ`O'#EnO:}Q`O'#EyO;hQMhO'#FeO;xQ`O'#GsOOQO'#K`'#K`O;}Q`O'#K`O<]Q`O'#G{O<]Q`O'#G|O<]Q`O'#HOO9kQ`O'#HRO=SQ`O'#HUO>kQ`O'#CeO>{Q`O'#HcO?TQ`O'#HiO?TQ`O'#HkO`QlO'#HmO?TQ`O'#HoO?TQ`O'#HrO?YQ`O'#HxO?_Q!0LsO'#IOO%[QlO'#IQO?jQ!0LsO'#ISO?uQ!0LsO'#IUO9uQ!0LrO'#IWO@QQ!0MxO'#CiOASQpO'#DlQOQ`OOO%[QlO'#EQOAjQ`O'#ETO:dQMhO'#EnOAuQ`O'#EnOBQQ!bO'#FeOOQ['#Cg'#CgOOQ!0Lb'#Dq'#DqOOQ!0Lb'#Jv'#JvO%[QlO'#JvOOQO'#Jy'#JyOOQO'#Ih'#IhOCQQpO'#EgOOQ!0Lb'#Ef'#EfOOQ!0Lb'#J}'#J}OC|Q!0MSO'#EgODWQpO'#EWOOQO'#Jx'#JxODlQpO'#JyOEyQpO'#EWODWQpO'#EgPFWO&2DjO'#CbPOOO)CD})CD}OOOO'#I`'#I`OFcO#tO,59UOOQ!0Lh,59U,59UOOOO'#Ia'#IaOFqO&jO,59UOGPQ!L^O'#DcOOOO'#Ic'#IcOGWO#@ItO,59{OOQ!0Lf,59{,59{OGfQlO'#IdOGyQ`O'#JtOIxQ!fO'#JtO+}QlO'#JtOJPQ`O,5:ROJgQ`O'#EpOJtQ`O'#KTOKPQ`O'#KSOKPQ`O'#KSOKXQ`O,5;^OK^Q`O'#KROOQ!0Ln,5:^,5:^OKeQlO,5:^OMcQ!0MxO,5:fONSQ`O,5:nONmQ!0LrO'#KQONtQ`O'#KPO9eQ`O'#KPO! YQ`O'#KPO! bQ`O,5;]O! gQ`O'#KPO!#lQ!fO'#JsOOQ!0Lh'#Ci'#CiO%[QlO'#ESO!$[Q!fO,5:sOOQS'#Jz'#JzOOQO-E<j-E<jO9kQ`O,5=_O!$rQ`O,5=_O!$wQlO,5;ZO!&zQMhO'#EkO!(eQ`O,5;ZO!(jQlO'#DyO!(tQpO,5;dO!(|QpO,5;dO%[QlO,5;dOOQ['#FT'#FTOOQ['#FV'#FVO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eOOQ['#FZ'#FZO!)[QlO,5;tOOQ!0Lf,5;y,5;yOOQ!0Lf,5;z,5;zOOQ!0Lf,5;|,5;|O%[QlO'#IpO!+_Q!0LrO,5<iO%[QlO,5;eO!&zQMhO,5;eO!+|QMhO,5;eO!-nQMhO'#E^O%[QlO,5;wOOQ!0Lf,5;{,5;{O!-uQ,UO'#FjO!.rQ,UO'#KXO!.^Q,UO'#KXO!.yQ,UO'#KXOOQO'#KX'#KXO!/_Q,UO,5<SOOOW,5<`,5<`O!/pQlO'#FvOOOW'#Io'#IoO7VO7dO,5<QO!/wQ,UO'#FxOOQ!0Lf,5<Q,5<QO!0hQ$IUO'#CyOOQ!0Lh'#C}'#C}O!0{O#@ItO'#DRO!1iQMjO,5<eO!1pQ`O,5<hO!3YQ(CWO'#GXO!3jQ`O'#GYO!3oQ`O'#GYO!5_Q(CWO'#G^O!6dQpO'#GbOOQO'#Gn'#GnO!,TQMhO'#GmOOQO'#Gp'#GpO!,TQMhO'#GoO!7VQ$IUO'#JlOOQ!0Lh'#Jl'#JlO!7aQ`O'#JkO!7oQ`O'#JjO!7wQ`O'#CuOOQ!0Lh'#C{'#C{O!8YQ`O'#C}OOQ!0Lh'#DV'#DVOOQ!0Lh'#DX'#DXO!8_Q`O,5<eO1SQ`O'#DZO!,TQMhO'#GPO!,TQMhO'#GRO!8gQ`O'#GTO!8lQ`O'#GUO!3oQ`O'#G[O!,TQMhO'#GaO<]Q`O'#JkO!8qQ`O'#EqO!9`Q`O,5<gOOQ!0Lb'#Cr'#CrO!9hQ`O'#ErO!:bQpO'#EsOOQ!0Lb'#KR'#KRO!:iQ!0LrO'#KaO9uQ!0LrO,5=cO`QlO,5>tOOQ['#Jh'#JhOOQ[,5>u,5>uOOQ[-E<]-E<]O!<hQ!0MxO,5:bO!:]QpO,5:`O!?RQ!0MxO,5:jO%[QlO,5:jO!AiQ!0MxO,5:lOOQO,5@z,5@zO!BYQMhO,5=_O!BhQ!0LrO'#JiO9`Q`O'#JiO!ByQ!0LrO,59ZO!CUQpO,59ZO!C^QMhO,59ZO:dQMhO,59ZO!CiQ`O,5;ZO!CqQ`O'#HbO!DVQ`O'#KdO%[QlO,5;}O!:]QpO,5<PO!D_Q`O,5=zO!DdQ`O,5=zO!DiQ`O,5=zO!DwQ`O,5=zO9uQ!0LrO,5=zO<]Q`O,5=jOOQO'#Cy'#CyO!EOQpO,5=gO!EWQMhO,5=hO!EcQ`O,5=jO!EhQ!bO,5=mO!EpQ`O'#K`O?YQ`O'#HWO9kQ`O'#HYO!EuQ`O'#HYO:dQMhO'#H[O!EzQ`O'#H[OOQ[,5=p,5=pO!FPQ`O'#H]O!FbQ`O'#CoO!FgQ`O,59PO!FqQ`O,59PO!HvQlO,59POOQ[,59P,59PO!IWQ!0LrO,59PO%[QlO,59PO!KcQlO'#HeOOQ['#Hf'#HfOOQ['#Hg'#HgO`QlO,5=}O!KyQ`O,5=}O`QlO,5>TO`QlO,5>VO!LOQ`O,5>XO`QlO,5>ZO!LTQ`O,5>^O!LYQlO,5>dOOQ[,5>j,5>jO%[QlO,5>jO9uQ!0LrO,5>lOOQ[,5>n,5>nO#!dQ`O,5>nOOQ[,5>p,5>pO#!dQ`O,5>pOOQ[,5>r,5>rO##QQpO'#D_O%[QlO'#JvO##sQpO'#JvO##}QpO'#DmO#$`QpO'#DmO#&qQlO'#DmO#&xQ`O'#JuO#'QQ`O,5:WO#'VQ`O'#EtO#'eQ`O'#KUO#'mQ`O,5;_O#'rQpO'#DmO#(PQpO'#EVOOQ!0Lf,5:o,5:oO%[QlO,5:oO#(WQ`O,5:oO?YQ`O,5;YO!CUQpO,5;YO!C^QMhO,5;YO:dQMhO,5;YO#(`Q`O,5@bO#(eQ07dO,5:sOOQO-E<f-E<fO#)kQ!0MSO,5;RODWQpO,5:rO#)uQpO,5:rODWQpO,5;RO!ByQ!0LrO,5:rOOQ!0Lb'#Ej'#EjOOQO,5;R,5;RO%[QlO,5;RO#*SQ!0LrO,5;RO#*_Q!0LrO,5;RO!CUQpO,5:rOOQO,5;X,5;XO#*mQ!0LrO,5;RPOOO'#I^'#I^P#+RO&2DjO,58|POOO,58|,58|OOOO-E<^-E<^OOQ!0Lh1G.p1G.pOOOO-E<_-E<_OOOO,59},59}O#+^Q!bO,59}OOOO-E<a-E<aOOQ!0Lf1G/g1G/gO#+cQ!fO,5?OO+}QlO,5?OOOQO,5?U,5?UO#+mQlO'#IdOOQO-E<b-E<bO#+zQ`O,5@`O#,SQ!fO,5@`O#,ZQ`O,5@nOOQ!0Lf1G/m1G/mO%[QlO,5@oO#,cQ`O'#IjOOQO-E<h-E<hO#,ZQ`O,5@nOOQ!0Lb1G0x1G0xOOQ!0Ln1G/x1G/xOOQ!0Ln1G0Y1G0YO%[QlO,5@lO#,wQ!0LrO,5@lO#-YQ!0LrO,5@lO#-aQ`O,5@kO9eQ`O,5@kO#-iQ`O,5@kO#-wQ`O'#ImO#-aQ`O,5@kOOQ!0Lb1G0w1G0wO!(tQpO,5:uO!)PQpO,5:uOOQS,5:w,5:wO#.iQdO,5:wO#.qQMhO1G2yO9kQ`O1G2yOOQ!0Lf1G0u1G0uO#/PQ!0MxO1G0uO#0UQ!0MvO,5;VOOQ!0Lh'#GW'#GWO#0rQ!0MzO'#JlO!$wQlO1G0uO#2}Q!fO'#JwO%[QlO'#JwO#3XQ`O,5:eOOQ!0Lh'#D_'#D_OOQ!0Lf1G1O1G1OO%[QlO1G1OOOQ!0Lf1G1f1G1fO#3^Q`O1G1OO#5rQ!0MxO1G1PO#5yQ!0MxO1G1PO#8aQ!0MxO1G1PO#8hQ!0MxO1G1PO#;OQ!0MxO1G1PO#=fQ!0MxO1G1PO#=mQ!0MxO1G1PO#=tQ!0MxO1G1PO#@[Q!0MxO1G1PO#@cQ!0MxO1G1PO#BpQ?MtO'#CiO#DkQ?MtO1G1`O#DrQ?MtO'#JsO#EVQ!0MxO,5?[OOQ!0Lb-E<n-E<nO#GdQ!0MxO1G1PO#HaQ!0MzO1G1POOQ!0Lf1G1P1G1PO#IdQMjO'#J|O#InQ`O,5:xO#IsQ!0MxO1G1cO#JgQ,UO,5<WO#JoQ,UO,5<XO#JwQ,UO'#FoO#K`Q`O'#FnOOQO'#KY'#KYOOQO'#In'#InO#KeQ,UO1G1nOOQ!0Lf1G1n1G1nOOOW1G1y1G1yO#KvQ?MtO'#JrO#LQQ`O,5<bO!)[QlO,5<bOOOW-E<m-E<mOOQ!0Lf1G1l1G1lO#LVQpO'#KXOOQ!0Lf,5<d,5<dO#L_QpO,5<dO#LdQMhO'#DTOOOO'#Ib'#IbO#LkO#@ItO,59mOOQ!0Lh,59m,59mO%[QlO1G2PO!8lQ`O'#IrO#LvQ`O,5<zOOQ!0Lh,5<w,5<wO!,TQMhO'#IuO#MdQMjO,5=XO!,TQMhO'#IwO#NVQMjO,5=ZO!&zQMhO,5=]OOQO1G2S1G2SO#NaQ!dO'#CrO#NtQ(CWO'#ErO$ |QpO'#GbO$!dQ!dO,5<sO$!kQ`O'#K[O9eQ`O'#K[O$!yQ`O,5<uO$#aQ!dO'#C{O!,TQMhO,5<tO$#kQ`O'#GZO$$PQ`O,5<tO$$UQ!dO'#GWO$$cQ!dO'#K]O$$mQ`O'#K]O!&zQMhO'#K]O$$rQ`O,5<xO$$wQlO'#JvO$%RQpO'#GcO#$`QpO'#GcO$%dQ`O'#GgO!3oQ`O'#GkO$%iQ!0LrO'#ItO$%tQpO,5<|OOQ!0Lp,5<|,5<|O$%{QpO'#GcO$&YQpO'#GdO$&kQpO'#GdO$&pQMjO,5=XO$'QQMjO,5=ZOOQ!0Lh,5=^,5=^O!,TQMhO,5@VO!,TQMhO,5@VO$'bQ`O'#IyO$'vQ`O,5@UO$(OQ`O,59aOOQ!0Lh,59i,59iO$(TQ`O,5@VO$)TQ$IYO,59uOOQ!0Lh'#Jp'#JpO$)vQMjO,5<kO$*iQMjO,5<mO@zQ`O,5<oOOQ!0Lh,5<p,5<pO$*sQ`O,5<vO$*xQMjO,5<{O$+YQ`O'#KPO!$wQlO1G2RO$+_Q`O1G2RO9eQ`O'#KSO9eQ`O'#EtO%[QlO'#EtO9eQ`O'#I{O$+dQ!0LrO,5@{OOQ[1G2}1G2}OOQ[1G4`1G4`OOQ!0Lf1G/|1G/|OOQ!0Lf1G/z1G/zO$-fQ!0MxO1G0UOOQ[1G2y1G2yO!&zQMhO1G2yO%[QlO1G2yO#.tQ`O1G2yO$/jQMhO'#EkOOQ!0Lb,5@T,5@TO$/wQ!0LrO,5@TOOQ[1G.u1G.uO!ByQ!0LrO1G.uO!CUQpO1G.uO!C^QMhO1G.uO$0YQ`O1G0uO$0_Q`O'#CiO$0jQ`O'#KeO$0rQ`O,5=|O$0wQ`O'#KeO$0|Q`O'#KeO$1[Q`O'#JRO$1jQ`O,5AOO$1rQ!fO1G1iOOQ!0Lf1G1k1G1kO9kQ`O1G3fO@zQ`O1G3fO$1yQ`O1G3fO$2OQ`O1G3fO!DiQ`O1G3fO9uQ!0LrO1G3fOOQ[1G3f1G3fO!EcQ`O1G3UO!&zQMhO1G3RO$2TQ`O1G3ROOQ[1G3S1G3SO!&zQMhO1G3SO$2YQ`O1G3SO$2bQpO'#HQOOQ[1G3U1G3UO!6_QpO'#I}O!EhQ!bO1G3XOOQ[1G3X1G3XOOQ[,5=r,5=rO$2jQMhO,5=tO9kQ`O,5=tO$%dQ`O,5=vO9`Q`O,5=vO!CUQpO,5=vO!C^QMhO,5=vO:dQMhO,5=vO$2xQ`O'#KcO$3TQ`O,5=wOOQ[1G.k1G.kO$3YQ!0LrO1G.kO@zQ`O1G.kO$3eQ`O1G.kO9uQ!0LrO1G.kO$5mQ!fO,5AQO$5zQ`O,5AQO9eQ`O,5AQO$6VQlO,5>PO$6^Q`O,5>POOQ[1G3i1G3iO`QlO1G3iOOQ[1G3o1G3oOOQ[1G3q1G3qO?TQ`O1G3sO$6cQlO1G3uO$:gQlO'#HtOOQ[1G3x1G3xO$:tQ`O'#HzO?YQ`O'#H|OOQ[1G4O1G4OO$:|QlO1G4OO9uQ!0LrO1G4UOOQ[1G4W1G4WOOQ!0Lb'#G_'#G_O9uQ!0LrO1G4YO9uQ!0LrO1G4[O$?TQ`O,5@bO!)[QlO,5;`O9eQ`O,5;`O?YQ`O,5:XO!)[QlO,5:XO!CUQpO,5:XO$?YQ?MtO,5:XOOQO,5;`,5;`O$?dQpO'#IeO$?zQ`O,5@aOOQ!0Lf1G/r1G/rO$@SQpO'#IkO$@^Q`O,5@pOOQ!0Lb1G0y1G0yO#$`QpO,5:XOOQO'#Ig'#IgO$@fQpO,5:qOOQ!0Ln,5:q,5:qO#(ZQ`O1G0ZOOQ!0Lf1G0Z1G0ZO%[QlO1G0ZOOQ!0Lf1G0t1G0tO?YQ`O1G0tO!CUQpO1G0tO!C^QMhO1G0tOOQ!0Lb1G5|1G5|O!ByQ!0LrO1G0^OOQO1G0m1G0mO%[QlO1G0mO$@mQ!0LrO1G0mO$@xQ!0LrO1G0mO!CUQpO1G0^ODWQpO1G0^O$AWQ!0LrO1G0mOOQO1G0^1G0^O$AlQ!0MxO1G0mPOOO-E<[-E<[POOO1G.h1G.hOOOO1G/i1G/iO$AvQ!bO,5<iO$BOQ!fO1G4jOOQO1G4p1G4pO%[QlO,5?OO$BYQ`O1G5zO$BbQ`O1G6YO$BjQ!fO1G6ZO9eQ`O,5?UO$BtQ!0MxO1G6WO%[QlO1G6WO$CUQ!0LrO1G6WO$CgQ`O1G6VO$CgQ`O1G6VO9eQ`O1G6VO$CoQ`O,5?XO9eQ`O,5?XOOQO,5?X,5?XO$DTQ`O,5?XO$+YQ`O,5?XOOQO-E<k-E<kOOQS1G0a1G0aOOQS1G0c1G0cO#.lQ`O1G0cOOQ[7+(e7+(eO!&zQMhO7+(eO%[QlO7+(eO$DcQ`O7+(eO$DnQMhO7+(eO$D|Q!0MzO,5=XO$GXQ!0MzO,5=ZO$IdQ!0MzO,5=XO$KuQ!0MzO,5=ZO$NWQ!0MzO,59uO%!]Q!0MzO,5<kO%$hQ!0MzO,5<mO%&sQ!0MzO,5<{OOQ!0Lf7+&a7+&aO%)UQ!0MxO7+&aO%)xQlO'#IfO%*VQ`O,5@cO%*_Q!fO,5@cOOQ!0Lf1G0P1G0PO%*iQ`O7+&jOOQ!0Lf7+&j7+&jO%*nQ?MtO,5:fO%[QlO7+&zO%*xQ?MtO,5:bO%+VQ?MtO,5:jO%+aQ?MtO,5:lO%+kQMhO'#IiO%+uQ`O,5@hOOQ!0Lh1G0d1G0dOOQO1G1r1G1rOOQO1G1s1G1sO%+}Q!jO,5<ZO!)[QlO,5<YOOQO-E<l-E<lOOQ!0Lf7+'Y7+'YOOOW7+'e7+'eOOOW1G1|1G1|O%,YQ`O1G1|OOQ!0Lf1G2O1G2OOOOO,59o,59oO%,_Q!dO,59oOOOO-E<`-E<`OOQ!0Lh1G/X1G/XO%,fQ!0MxO7+'kOOQ!0Lh,5?^,5?^O%-YQMhO1G2fP%-aQ`O'#IrPOQ!0Lh-E<p-E<pO%-}QMjO,5?aOOQ!0Lh-E<s-E<sO%.pQMjO,5?cOOQ!0Lh-E<u-E<uO%.zQ!dO1G2wO%/RQ!dO'#CrO%/iQMhO'#KSO$$wQlO'#JvOOQ!0Lh1G2_1G2_O%/sQ`O'#IqO%0[Q`O,5@vO%0[Q`O,5@vO%0dQ`O,5@vO%0oQ`O,5@vOOQO1G2a1G2aO%0}QMjO1G2`O$+YQ`O'#K[O!,TQMhO1G2`O%1_Q(CWO'#IsO%1lQ`O,5@wO!&zQMhO,5@wO%1tQ!dO,5@wOOQ!0Lh1G2d1G2dO%4UQ!fO'#CiO%4`Q`O,5=POOQ!0Lb,5<},5<}O%4hQpO,5<}OOQ!0Lb,5=O,5=OOCwQ`O,5<}O%4sQpO,5<}OOQ!0Lb,5=R,5=RO$+YQ`O,5=VOOQO,5?`,5?`OOQO-E<r-E<rOOQ!0Lp1G2h1G2hO#$`QpO,5<}O$$wQlO,5=PO%5RQ`O,5=OO%5^QpO,5=OO!,TQMhO'#IuO%6WQMjO1G2sO!,TQMhO'#IwO%6yQMjO1G2uO%7TQMjO1G5qO%7_QMjO1G5qOOQO,5?e,5?eOOQO-E<w-E<wOOQO1G.{1G.{O!,TQMhO1G5qO!,TQMhO1G5qO!:]QpO,59wO%[QlO,59wOOQ!0Lh,5<j,5<jO%7lQ`O1G2ZO!,TQMhO1G2bO%7qQ!0MxO7+'mOOQ!0Lf7+'m7+'mO!$wQlO7+'mO%8eQ`O,5;`OOQ!0Lb,5?g,5?gOOQ!0Lb-E<y-E<yO%8jQ!dO'#K^O#(ZQ`O7+(eO4UQ!fO7+(eO$DfQ`O7+(eO%8tQ!0MvO'#CiO%9XQ!0MvO,5=SO%9lQ`O,5=SO%9tQ`O,5=SOOQ!0Lb1G5o1G5oOOQ[7+$a7+$aO!ByQ!0LrO7+$aO!CUQpO7+$aO!$wQlO7+&aO%9yQ`O'#JQO%:bQ`O,5APOOQO1G3h1G3hO9kQ`O,5APO%:bQ`O,5APO%:jQ`O,5APOOQO,5?m,5?mOOQO-E=P-E=POOQ!0Lf7+'T7+'TO%:oQ`O7+)QO9uQ!0LrO7+)QO9kQ`O7+)QO@zQ`O7+)QO%:tQ`O7+)QOOQ[7+)Q7+)QOOQ[7+(p7+(pO%:yQ!0MvO7+(mO!&zQMhO7+(mO!E^Q`O7+(nOOQ[7+(n7+(nO!&zQMhO7+(nO%;TQ`O'#KbO%;`Q`O,5=lOOQO,5?i,5?iOOQO-E<{-E<{OOQ[7+(s7+(sO%<rQpO'#HZOOQ[1G3`1G3`O!&zQMhO1G3`O%[QlO1G3`O%<yQ`O1G3`O%=UQMhO1G3`O9uQ!0LrO1G3bO$%dQ`O1G3bO9`Q`O1G3bO!CUQpO1G3bO!C^QMhO1G3bO%=dQ`O'#JPO%=xQ`O,5@}O%>QQpO,5@}OOQ!0Lb1G3c1G3cOOQ[7+$V7+$VO@zQ`O7+$VO9uQ!0LrO7+$VO%>]Q`O7+$VO%[QlO1G6lO%[QlO1G6mO%>bQ!0LrO1G6lO%>lQlO1G3kO%>sQ`O1G3kO%>xQlO1G3kOOQ[7+)T7+)TO9uQ!0LrO7+)_O`QlO7+)aOOQ['#Kh'#KhOOQ['#JS'#JSO%?PQlO,5>`OOQ[,5>`,5>`O%[QlO'#HuO%?^Q`O'#HwOOQ[,5>f,5>fO9eQ`O,5>fOOQ[,5>h,5>hOOQ[7+)j7+)jOOQ[7+)p7+)pOOQ[7+)t7+)tOOQ[7+)v7+)vO%?cQpO1G5|O%?}Q?MtO1G0zO%@XQ`O1G0zOOQO1G/s1G/sO%@dQ?MtO1G/sO?YQ`O1G/sO!)[QlO'#DmOOQO,5?P,5?POOQO-E<c-E<cOOQO,5?V,5?VOOQO-E<i-E<iO!CUQpO1G/sOOQO-E<e-E<eOOQ!0Ln1G0]1G0]OOQ!0Lf7+%u7+%uO#(ZQ`O7+%uOOQ!0Lf7+&`7+&`O?YQ`O7+&`O!CUQpO7+&`OOQO7+%x7+%xO$AlQ!0MxO7+&XOOQO7+&X7+&XO%[QlO7+&XO%@nQ!0LrO7+&XO!ByQ!0LrO7+%xO!CUQpO7+%xO%@yQ!0LrO7+&XO%AXQ!0MxO7++rO%[QlO7++rO%AiQ`O7++qO%AiQ`O7++qOOQO1G4s1G4sO9eQ`O1G4sO%AqQ`O1G4sOOQS7+%}7+%}O#(ZQ`O<<LPO4UQ!fO<<LPO%BPQ`O<<LPOOQ[<<LP<<LPO!&zQMhO<<LPO%[QlO<<LPO%BXQ`O<<LPO%BdQ!0MzO,5?aO%DoQ!0MzO,5?cO%FzQ!0MzO1G2`O%I]Q!0MzO1G2sO%KhQ!0MzO1G2uO%MsQ!fO,5?QO%[QlO,5?QOOQO-E<d-E<dO%M}Q`O1G5}OOQ!0Lf<<JU<<JUO%NVQ?MtO1G0uO&!^Q?MtO1G1PO&!eQ?MtO1G1PO&$fQ?MtO1G1PO&$mQ?MtO1G1PO&&nQ?MtO1G1PO&(oQ?MtO1G1PO&(vQ?MtO1G1PO&(}Q?MtO1G1PO&+OQ?MtO1G1PO&+VQ?MtO1G1PO&+^Q!0MxO<<JfO&-UQ?MtO1G1PO&.RQ?MvO1G1PO&/UQ?MvO'#JlO&1[Q?MtO1G1cO&1iQ?MtO1G0UO&1sQMjO,5?TOOQO-E<g-E<gO!)[QlO'#FqOOQO'#KZ'#KZOOQO1G1u1G1uO&1}Q`O1G1tO&2SQ?MtO,5?[OOOW7+'h7+'hOOOO1G/Z1G/ZO&2^Q!dO1G4xOOQ!0Lh7+(Q7+(QP!&zQMhO,5?^O!,TQMhO7+(cO&2eQ`O,5?]O9eQ`O,5?]O$+YQ`O,5?]OOQO-E<o-E<oO&2sQ`O1G6bO&2sQ`O1G6bO&2{Q`O1G6bO&3WQMjO7+'zO&3hQ!dO,5?_O&3rQ`O,5?_O!&zQMhO,5?_OOQO-E<q-E<qO&3wQ!dO1G6cO&4RQ`O1G6cO&4ZQ`O1G2kO!&zQMhO1G2kOOQ!0Lb1G2i1G2iOOQ!0Lb1G2j1G2jO%4hQpO1G2iO!CUQpO1G2iOCwQ`O1G2iOOQ!0Lb1G2q1G2qO&4`QpO1G2iO&4nQ`O1G2kO$+YQ`O1G2jOCwQ`O1G2jO$$wQlO1G2kO&4vQ`O1G2jO&5jQMjO,5?aOOQ!0Lh-E<t-E<tO&6]QMjO,5?cOOQ!0Lh-E<v-E<vO!,TQMhO7++]O&6gQMjO7++]O&6qQMjO7++]OOQ!0Lh1G/c1G/cO&7OQ`O1G/cOOQ!0Lh7+'u7+'uO&7TQMjO7+'|O&7eQ!0MxO<<KXOOQ!0Lf<<KX<<KXO&8XQ`O1G0zO!&zQMhO'#IzO&8^Q`O,5@xO&:`Q!fO<<LPO!&zQMhO1G2nO&:gQ!0LrO1G2nOOQ[<<G{<<G{O!ByQ!0LrO<<G{O&:xQ!0MxO<<I{OOQ!0Lf<<I{<<I{OOQO,5?l,5?lO&;lQ`O,5?lO&;qQ`O,5?lOOQO-E=O-E=OO&<PQ`O1G6kO&<PQ`O1G6kO9kQ`O1G6kO@zQ`O<<LlOOQ[<<Ll<<LlO&<XQ`O<<LlO9uQ!0LrO<<LlO9kQ`O<<LlOOQ[<<LX<<LXO%:yQ!0MvO<<LXOOQ[<<LY<<LYO!E^Q`O<<LYO&<^QpO'#I|O&<iQ`O,5@|O!)[QlO,5@|OOQ[1G3W1G3WOOQO'#JO'#JOO9uQ!0LrO'#JOO&<qQpO,5=uOOQ[,5=u,5=uO&<xQpO'#EgO&=PQpO'#GeO&=UQ`O7+(zO&=ZQ`O7+(zOOQ[7+(z7+(zO!&zQMhO7+(zO%[QlO7+(zO&=cQ`O7+(zOOQ[7+(|7+(|O9uQ!0LrO7+(|O$%dQ`O7+(|O9`Q`O7+(|O!CUQpO7+(|O&=nQ`O,5?kOOQO-E<}-E<}OOQO'#H^'#H^O&=yQ`O1G6iO9uQ!0LrO<<GqOOQ[<<Gq<<GqO@zQ`O<<GqO&>RQ`O7+,WO&>WQ`O7+,XO%[QlO7+,WO%[QlO7+,XOOQ[7+)V7+)VO&>]Q`O7+)VO&>bQlO7+)VO&>iQ`O7+)VOOQ[<<Ly<<LyOOQ[<<L{<<L{OOQ[-E=Q-E=QOOQ[1G3z1G3zO&>nQ`O,5>aOOQ[,5>c,5>cO&>sQ`O1G4QO9eQ`O7+&fO!)[QlO7+&fOOQO7+%_7+%_O&>xQ?MtO1G6ZO?YQ`O7+%_OOQ!0Lf<<Ia<<IaOOQ!0Lf<<Iz<<IzO?YQ`O<<IzOOQO<<Is<<IsO$AlQ!0MxO<<IsO%[QlO<<IsOOQO<<Id<<IdO!ByQ!0LrO<<IdO&?SQ!0LrO<<IsO&?_Q!0MxO<= ^O&?oQ`O<= ]OOQO7+*_7+*_O9eQ`O7+*_OOQ[ANAkANAkO&?wQ!fOANAkO!&zQMhOANAkO#(ZQ`OANAkO4UQ!fOANAkO&@OQ`OANAkO%[QlOANAkO&@WQ!0MzO7+'zO&BiQ!0MzO,5?aO&DtQ!0MzO,5?cO&GPQ!0MzO7+'|O&IbQ!fO1G4lO&IlQ?MtO7+&aO&KpQ?MvO,5=XO&MwQ?MvO,5=ZO&NXQ?MvO,5=XO&NiQ?MvO,5=ZO&NyQ?MvO,59uO'#PQ?MvO,5<kO'%SQ?MvO,5<mO''hQ?MvO,5<{O')^Q?MtO7+'kO')kQ?MtO7+'mO')xQ`O,5<]OOQO7+'`7+'`OOQ!0Lh7+*d7+*dO')}QMjO<<K}OOQO1G4w1G4wO'*UQ`O1G4wO'*aQ`O1G4wO'*oQ`O7++|O'*oQ`O7++|O!&zQMhO1G4yO'*wQ!dO1G4yO'+RQ`O7++}O'+ZQ`O7+(VO'+fQ!dO7+(VOOQ!0Lb7+(T7+(TOOQ!0Lb7+(U7+(UO!CUQpO7+(TOCwQ`O7+(TO'+pQ`O7+(VO!&zQMhO7+(VO$+YQ`O7+(UO'+uQ`O7+(VOCwQ`O7+(UO'+}QMjO<<NwO!,TQMhO<<NwOOQ!0Lh7+$}7+$}O',XQ!dO,5?fOOQO-E<x-E<xO',cQ!0MvO7+(YO!&zQMhO7+(YOOQ[AN=gAN=gO9kQ`O1G5WOOQO1G5W1G5WO',sQ`O1G5WO',xQ`O7+,VO',xQ`O7+,VO9uQ!0LrOANBWO@zQ`OANBWOOQ[ANBWANBWO'-QQ`OANBWOOQ[ANAsANAsOOQ[ANAtANAtO'-VQ`O,5?hOOQO-E<z-E<zO'-bQ?MtO1G6hOOQO,5?j,5?jOOQO-E<|-E<|OOQ[1G3a1G3aO'-lQ`O,5=POOQ[<<Lf<<LfO!&zQMhO<<LfO&=UQ`O<<LfO'-qQ`O<<LfO%[QlO<<LfOOQ[<<Lh<<LhO9uQ!0LrO<<LhO$%dQ`O<<LhO9`Q`O<<LhO'-yQpO1G5VO'.UQ`O7+,TOOQ[AN=]AN=]O9uQ!0LrOAN=]OOQ[<= r<= rOOQ[<= s<= sO'.^Q`O<= rO'.cQ`O<= sOOQ[<<Lq<<LqO'.hQ`O<<LqO'.mQlO<<LqOOQ[1G3{1G3{O?YQ`O7+)lO'.tQ`O<<JQO'/PQ?MtO<<JQOOQO<<Hy<<HyOOQ!0LfAN?fAN?fOOQOAN?_AN?_O$AlQ!0MxOAN?_OOQOAN?OAN?OO%[QlOAN?_OOQO<<My<<MyOOQ[G27VG27VO!&zQMhOG27VO#(ZQ`OG27VO'/ZQ!fOG27VO4UQ!fOG27VO'/bQ`OG27VO'/jQ?MtO<<JfO'/wQ?MvO1G2`O'1mQ?MvO,5?aO'3pQ?MvO,5?cO'5sQ?MvO1G2sO'7vQ?MvO1G2uO'9yQ?MtO<<KXO':WQ?MtO<<I{OOQO1G1w1G1wO!,TQMhOANAiOOQO7+*c7+*cO':eQ`O7+*cO':pQ`O<= hO':xQ!dO7+*eOOQ!0Lb<<Kq<<KqO$+YQ`O<<KqOCwQ`O<<KqO';SQ`O<<KqO!&zQMhO<<KqOOQ!0Lb<<Ko<<KoO!CUQpO<<KoO';_Q!dO<<KqOOQ!0Lb<<Kp<<KpO';iQ`O<<KqO!&zQMhO<<KqO$+YQ`O<<KpO';nQMjOANDcO';xQ!0MvO<<KtOOQO7+*r7+*rO9kQ`O7+*rO'<YQ`O<= qOOQ[G27rG27rO9uQ!0LrOG27rO@zQ`OG27rO!)[QlO1G5SO'<bQ`O7+,SO'<jQ`O1G2kO&=UQ`OANBQOOQ[ANBQANBQO!&zQMhOANBQO'<oQ`OANBQOOQ[ANBSANBSO9uQ!0LrOANBSO$%dQ`OANBSOOQO'#H_'#H_OOQO7+*q7+*qOOQ[G22wG22wOOQ[ANE^ANE^OOQ[ANE_ANE_OOQ[ANB]ANB]O'<wQ`OANB]OOQ[<<MW<<MWO!)[QlOAN?lOOQOG24yG24yO$AlQ!0MxOG24yO#(ZQ`OLD,qOOQ[LD,qLD,qO!&zQMhOLD,qO'<|Q!fOLD,qO'=TQ?MvO7+'zO'>yQ?MvO,5?aO'@|Q?MvO,5?cO'CPQ?MvO7+'|O'DuQMjOG27TOOQO<<M}<<M}OOQ!0LbANA]ANA]O$+YQ`OANA]OCwQ`OANA]O'EVQ!dOANA]OOQ!0LbANAZANAZO'E^Q`OANA]O!&zQMhOANA]O'EiQ!dOANA]OOQ!0LbANA[ANA[OOQO<<N^<<N^OOQ[LD-^LD-^O9uQ!0LrOLD-^O'EsQ?MtO7+*nOOQO'#Gf'#GfOOQ[G27lG27lO&=UQ`OG27lO!&zQMhOG27lOOQ[G27nG27nO9uQ!0LrOG27nOOQ[G27wG27wO'E}Q?MtOG25WOOQOLD*eLD*eOOQ[!$(!]!$(!]O#(ZQ`O!$(!]O!&zQMhO!$(!]O'FXQ!0MzOG27TOOQ!0LbG26wG26wO$+YQ`OG26wO'HjQ`OG26wOCwQ`OG26wO'HuQ!dOG26wO!&zQMhOG26wOOQ[!$(!x!$(!xOOQ[LD-WLD-WO&=UQ`OLD-WOOQ[LD-YLD-YOOQ[!)9Ew!)9EwO#(ZQ`O!)9EwOOQ!0LbLD,cLD,cO$+YQ`OLD,cOCwQ`OLD,cO'H|Q`OLD,cO'IXQ!dOLD,cOOQ[!$(!r!$(!rOOQ[!.K;c!.K;cO'I`Q?MvOG27TOOQ!0Lb!$( }!$( }O$+YQ`O!$( }OCwQ`O!$( }O'KUQ`O!$( }OOQ!0Lb!)9Ei!)9EiO$+YQ`O!)9EiOCwQ`O!)9EiOOQ!0Lb!.K;T!.K;TO$+YQ`O!.K;TOOQ!0Lb!4/0o!4/0oO!)[QlO'#DzO1PQ`O'#EXO'KaQ!fO'#JrO'KhQ!L^O'#DvO'KoQlO'#EOO'KvQ!fO'#CiO'N^Q!fO'#CiO!)[QlO'#EQO'NnQlO,5;ZO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO'#IpO(!qQ`O,5<iO!)[QlO,5;eO(!yQMhO,5;eO($dQMhO,5;eO!)[QlO,5;wO!&zQMhO'#GmO(!yQMhO'#GmO!&zQMhO'#GoO(!yQMhO'#GoO1SQ`O'#DZO1SQ`O'#DZO!&zQMhO'#GPO(!yQMhO'#GPO!&zQMhO'#GRO(!yQMhO'#GRO!&zQMhO'#GaO(!yQMhO'#GaO!)[QlO,5:jO($kQpO'#D_O($uQpO'#JvO!)[QlO,5@oO'NnQlO1G0uO(%PQ?MtO'#CiO!)[QlO1G2PO!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO(%ZQ!dO'#CrO!&zQMhO,5<tO(!yQMhO,5<tO'NnQlO1G2RO!)[QlO7+&zO!&zQMhO1G2`O(!yQMhO1G2`O!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO!&zQMhO1G2bO(!yQMhO1G2bO'NnQlO7+'mO'NnQlO7+&aO!&zQMhOANAiO(!yQMhOANAiO(%nQ`O'#EoO(%sQ`O'#EoO(%{Q`O'#F]O(&QQ`O'#EyO(&VQ`O'#KTO(&bQ`O'#KRO(&mQ`O,5;ZO(&rQMjO,5<eO(&yQ`O'#GYO('OQ`O'#GYO('TQ`O,5<eO(']Q`O,5<gO('eQ`O,5;ZO('mQ?MtO1G1`O('tQ`O,5<tO('yQ`O,5<tO((OQ`O,5<vO((TQ`O,5<vO((YQ`O1G2RO((_Q`O1G0uO((dQMjO<<K}O((kQMjO<<K}O((rQMhO'#F|O9`Q`O'#F{OAuQ`O'#EnO!)[QlO,5;tO!3oQ`O'#GYO!3oQ`O'#GYO!3oQ`O'#G[O!3oQ`O'#G[O!,TQMhO7+(cO!,TQMhO7+(cO%.zQ!dO1G2wO%.zQ!dO1G2wO!&zQMhO,5=]O!&zQMhO,5=]",
        stateData: "()x~O'|OS'}OSTOS(ORQ~OPYOQYOSfOY!VOaqOdzOeyOl!POpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!uwO!xxO!|]O$W|O$niO%h}O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO&W!WO&^!XO&`!YO&b!ZO&d![O&g!]O&m!^O&s!_O&u!`O&w!aO&y!bO&{!cO(TSO(VTO(YUO(aVO(o[O~OWtO~P`OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa!wOs!nO!S!oO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!xO#W!pO#X!pO#[!zO#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O(O!{O~OP]XR]X[]Xa]Xj]Xr]X!Q]X!S]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X'z]X(a]X(r]X(y]X(z]X~O!g%RX~P(qO_!}O(V#PO(W!}O(X#PO~O_#QO(X#PO(Y#PO(Z#QO~Ox#SO!U#TO(b#TO(c#VO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T<ZO(VTO(YUO(aVO(o[O~O![#ZO!]#WO!Y(hP!Y(vP~P+}O!^#cO~P`OPYOQYOSfOd!jOe!iOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(VTO(YUO(aVO(o[O~Op#mO![#iO!|]O#i#lO#j#iO(T<[O!k(sP~P.iO!l#oO(T#nO~O!x#sO!|]O%h#tO~O#k#uO~O!g#vO#k#uO~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!]$_O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa(fX'z(fX'w(fX!k(fX!Y(fX!_(fX%i(fX!g(fX~P1qO#S$dO#`$eO$Q$eOP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX!_(gX%i(gX~Oa(gX'z(gX'w(gX!Y(gX!k(gXv(gX!g(gX~P4UO#`$eO~O$]$hO$_$gO$f$mO~OSfO!_$nO$i$oO$k$qO~Oh%VOj%dOk%dOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T$sO(VTO(YUO(a$uO(y$}O(z%POg(^P~Ol%[O~P7eO!l%eO~O!S%hO!_%iO(T%gO~O!g%mO~Oa%nO'z%nO~O!Q%rO~P%[O(U!lO~P%[O%n%vO~P%[Oh%VO!l%eO(T%gO(U!lO~Oe%}O!l%eO(T%gO~Oj$RO~O!_&PO(T%gO(U!lO(VTO(YUO`)WP~O!Q&SO!l&RO%j&VO&T&WO~P;SO!x#sO~O%s&YO!S)SX!_)SX(T)SX~O(T&ZO~Ol!PO!u&`O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO~Od&eOe&dO!x&bO%h&cO%{&aO~P<bOd&hOeyOl!PO!_&gO!u&`O!xxO!|]O%h}O%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO~Ob&kO#`&nO%j&iO(U!lO~P=gO!l&oO!u&sO~O!l#oO~O!_XO~Oa%nO'x&{O'z%nO~Oa%nO'x'OO'z%nO~Oa%nO'x'QO'z%nO~O'w]X!Y]Xv]X!k]X&[]X!_]X%i]X!g]X~P(qO!b'_O!c'WO!d'WO(U!lO(VTO(YUO~Os'UO!S'TO!['XO(e'SO!^(iP!^(xP~P@nOn'bO!_'`O(T%gO~Oe'gO!l%eO(T%gO~O!Q&SO!l&RO~Os!nO!S!oO!|<VO#T!pO#U!pO#W!pO#X!pO(U!lO(VTO(YUO(e!mO(o!sO~O!b'mO!c'lO!d'lO#V!pO#['nO#]'nO~PBYOa%nOh%VO!g#vO!l%eO'z%nO(r'pO~O!p'tO#`'rO~PChOs!nO!S!oO(VTO(YUO(e!mO(o!sO~O!_XOs(mX!S(mX!b(mX!c(mX!d(mX!|(mX#T(mX#U(mX#V(mX#W(mX#X(mX#[(mX#](mX(U(mX(V(mX(Y(mX(e(mX(o(mX~O!c'lO!d'lO(U!lO~PDWO(P'xO(Q'xO(R'zO~O_!}O(V'|O(W!}O(X'|O~O_#QO(X'|O(Y'|O(Z#QO~Ov(OO~P%[Ox#SO!U#TO(b#TO(c(RO~O![(TO!Y'WX!Y'^X!]'WX!]'^X~P+}O!](VO!Y(hX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!](VO!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~O!Y(hX~PHRO!Y([O~O!Y(uX!](uX!g(uX!k(uX(r(uX~O#`(uX#k#dX!^(uX~PJUO#`(]O!Y(wX!](wX~O!](^O!Y(vX~O!Y(aO~O#`$eO~PJUO!^(bO~P`OR#zO!Q#yO!S#{O!l#xO(aVOP!na[!naj!nar!na!]!na!p!na#R!na#n!na#o!na#p!na#q!na#r!na#s!na#t!na#u!na#v!na#x!na#z!na#{!na(r!na(y!na(z!na~Oa!na'z!na'w!na!Y!na!k!nav!na!_!na%i!na!g!na~PKlO!k(cO~O!g#vO#`(dO(r'pO!](tXa(tX'z(tX~O!k(tX~PNXO!S%hO!_%iO!|]O#i(iO#j(hO(T%gO~O!](jO!k(sX~O!k(lO~O!S%hO!_%iO#j(hO(T%gO~OP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~O!g#vO!k(gX~P! uOR(nO!Q(mO!l#xO#S$dO!|!{a!S!{a~O!x!{a%h!{a!_!{a#i!{a#j!{a(T!{a~P!#vO!x(rO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~O#k(xO~O![(zO!k(kP~P%[O(e(|O(o[O~O!S)OO!l#xO(e(|O(o[O~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]$_Oa$qa'z$qa'w$qa!k$qa!Y$qa!_$qa%i$qa!g$qa~Ol)dO~P!&zOh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Og(pP~P!,TO!Q)iO!g)hO!_$^X$Z$^X$]$^X$_$^X$f$^X~O!g)hO!_({X$Z({X$]({X$_({X$f({X~O!Q)iO~P!.^O!Q)iO!_({X$Z({X$]({X$_({X$f({X~O!_)kO$Z)oO$])jO$_)jO$f)pO~O![)sO~P!)[O$]$hO$_$gO$f)wO~On$zX!Q$zX#S$zX'y$zX(y$zX(z$zX~OgmXg$zXnmX!]mX#`mX~P!0SOx)yO(b)zO(c)|O~On*VO!Q*OO'y*PO(y$}O(z%PO~Og)}O~P!1WOg*WO~Oh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S*YO!_*ZO!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op*`O![*^O(T*XO!k)OP~P!1uO#k*aO~O!l*bO~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T*dO(VTO(YUO(a$uO(y$}O(z%PO~O![*gO!Y)PP~P!3tOr*sOs!nO!S*iO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO(e!mO~O!^*pO~P!5iO#S$dOn(`X!Q(`X'y(`X(y(`X(z(`X!](`X#`(`X~Og(`X$O(`X~P!6kOn*xO#`*wOg(_X!](_X~O!]*yOg(^X~Oj%dOk%dOl%dO(T&ZOg(^P~Os*|O~Og)}O(T&ZO~O!l+SO~O(T(vO~Op+WO!S%hO![#iO!_%iO!|]O#i#lO#j#iO(T%gO!k(sP~O!g#vO#k+XO~O!S%hO![+ZO!](^O!_%iO(T%gO!Y(vP~Os'[O!S+]O![+[O(VTO(YUO(e(|O~O!^(xP~P!9|O!]+^Oa)TX'z)TX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa!ja!]!ja'z!ja'w!ja!Y!ja!k!jav!ja!_!ja%i!ja!g!ja~P!:tOR#zO!Q#yO!S#{O!l#xO(aVOP!ra[!raj!rar!ra!]!ra!p!ra#R!ra#n!ra#o!ra#p!ra#q!ra#r!ra#s!ra#t!ra#u!ra#v!ra#x!ra#z!ra#{!ra(r!ra(y!ra(z!ra~Oa!ra'z!ra'w!ra!Y!ra!k!rav!ra!_!ra%i!ra!g!ra~P!=[OR#zO!Q#yO!S#{O!l#xO(aVOP!ta[!taj!tar!ta!]!ta!p!ta#R!ta#n!ta#o!ta#p!ta#q!ta#r!ta#s!ta#t!ta#u!ta#v!ta#x!ta#z!ta#{!ta(r!ta(y!ta(z!ta~Oa!ta'z!ta'w!ta!Y!ta!k!tav!ta!_!ta%i!ta!g!ta~P!?rOh%VOn+gO!_'`O%i+fO~O!g+iOa(]X!_(]X'z(]X!](]X~Oa%nO!_XO'z%nO~Oh%VO!l%eO~Oh%VO!l%eO(T%gO~O!g#vO#k(xO~Ob+tO%j+uO(T+qO(VTO(YUO!^)XP~O!]+vO`)WX~O[+zO~O`+{O~O!_&PO(T%gO(U!lO`)WP~O%j,OO~P;SOh%VO#`,SO~Oh%VOn,VO!_$|O~O!_,XO~O!Q,ZO!_XO~O%n%vO~O!x,`O~Oe,eO~Ob,fO(T#nO(VTO(YUO!^)VP~Oe%}O~O%j!QO(T&ZO~P=gO[,kO`,jO~OPYOQYOSfOdzOeyOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!iuO!lZO!oYO!pYO!qYO!svO!xxO!|]O$niO%h}O(VTO(YUO(aVO(o[O~O!_!eO!u!gO$W!kO(T!dO~P!FyO`,jOa%nO'z%nO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa,pOl!OO!uwO%l!OO%m!OO%n!OO~P!IcO!l&oO~O&^,vO~O!_,xO~O&o,zO&q,{OP&laQ&laS&laY&laa&lad&lae&lal&lap&lar&las&lat&laz&la|&la!O&la!S&la!W&la!X&la!_&la!i&la!l&la!o&la!p&la!q&la!s&la!u&la!x&la!|&la$W&la$n&la%h&la%j&la%l&la%m&la%n&la%q&la%s&la%v&la%w&la%y&la&W&la&^&la&`&la&b&la&d&la&g&la&m&la&s&la&u&la&w&la&y&la&{&la'w&la(T&la(V&la(Y&la(a&la(o&la!^&la&e&lab&la&j&la~O(T-QO~Oh!eX!]!RX!^!RX!g!RX!g!eX!l!eX#`!RX~O!]!eX!^!eX~P#!iO!g-VO#`-UOh(jX!]#hX!^#hX!g(jX!l(jX~O!](jX!^(jX~P##[Oh%VO!g-XO!l%eO!]!aX!^!aX~Os!nO!S!oO(VTO(YUO(e!mO~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(VTO(YUO(aVO(o[O~O(T=QO~P#$qO!]-]O!^(iX~O!^-_O~O!g-VO#`-UO!]#hX!^#hX~O!]-`O!^(xX~O!^-bO~O!c-cO!d-cO(U!lO~P#$`O!^-fO~P'_On-iO!_'`O~O!Y-nO~Os!{a!b!{a!c!{a!d!{a#T!{a#U!{a#V!{a#W!{a#X!{a#[!{a#]!{a(U!{a(V!{a(Y!{a(e!{a(o!{a~P!#vO!p-sO#`-qO~PChO!c-uO!d-uO(U!lO~PDWOa%nO#`-qO'z%nO~Oa%nO!g#vO#`-qO'z%nO~Oa%nO!g#vO!p-sO#`-qO'z%nO(r'pO~O(P'xO(Q'xO(R-zO~Ov-{O~O!Y'Wa!]'Wa~P!:tO![.PO!Y'WX!]'WX~P%[O!](VO!Y(ha~O!Y(ha~PHRO!](^O!Y(va~O!S%hO![.TO!_%iO(T%gO!Y'^X!]'^X~O#`.VO!](ta!k(taa(ta'z(ta~O!g#vO~P#,wO!](jO!k(sa~O!S%hO!_%iO#j.ZO(T%gO~Op.`O!S%hO![.]O!_%iO!|]O#i._O#j.]O(T%gO!]'aX!k'aX~OR.dO!l#xO~Oh%VOn.gO!_'`O%i.fO~Oa#ci!]#ci'z#ci'w#ci!Y#ci!k#civ#ci!_#ci%i#ci!g#ci~P!:tOn>]O!Q*OO'y*PO(y$}O(z%PO~O#k#_aa#_a#`#_a'z#_a!]#_a!k#_a!_#_a!Y#_a~P#/sO#k(`XP(`XR(`X[(`Xa(`Xj(`Xr(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X'z(`X(a(`X(r(`X!k(`X!Y(`X'w(`Xv(`X!_(`X%i(`X!g(`X~P!6kO!].tO!k(kX~P!:tO!k.wO~O!Y.yO~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mia#mij#mir#mi!]#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#n#mi~P#3cO#n$OO~P#3cOP$[OR#zOr$aO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO[#mia#mij#mi!]#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#r#mi~P#6QO#r$QO~P#6QOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO(aVOa#mi!]#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#v#mi~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO(aVO(z#}Oa#mi!]#mi#z#mi#{#mi'z#mi(r#mi(y#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#x$UO~P#;VO#x#mi~P#;VO#v$SO~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO(aVO(y#|O(z#}Oa#mi!]#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#z#mi~P#={O#z$WO~P#={OP]XR]X[]Xj]Xr]X!Q]X!S]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X!]]X!^]X~O$O]X~P#@jOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO#z<gO#{<hO(aVO(r$YO(y#|O(z#}O~O$O.{O~P#BwO#S$dO#`<nO$Q<nO$O(gX!^(gX~P! uOa'da!]'da'z'da'w'da!k'da!Y'dav'da!_'da%i'da!g'da~P!:tO[#mia#mij#mir#mi!]#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO(y#mi(z#mi~P#EyOn>]O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P#EyO!]/POg(pX~P!1WOg/RO~Oa$Pi!]$Pi'z$Pi'w$Pi!Y$Pi!k$Piv$Pi!_$Pi%i$Pi!g$Pi~P!:tO$]/SO$_/SO~O$]/TO$_/TO~O!g)hO#`/UO!_$cX$Z$cX$]$cX$_$cX$f$cX~O![/VO~O!_)kO$Z/XO$])jO$_)jO$f/YO~O!]<iO!^(fX~P#BwO!^/ZO~O!g)hO$f({X~O$f/]O~Ov/^O~P!&zOx)yO(b)zO(c/aO~O!S/dO~O(y$}On%aa!Q%aa'y%aa(z%aa!]%aa#`%aa~Og%aa$O%aa~P#L{O(z%POn%ca!Q%ca'y%ca(y%ca!]%ca#`%ca~Og%ca$O%ca~P#MnO!]fX!gfX!kfX!k$zX(rfX~P!0SOp%WO![/mO!](^O(T/lO!Y(vP!Y)PP~P!1uOr*sO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO~Os<}O!S/nO![+[O!^*pO(e<|O!^(xP~P$ [O!k/oO~P#/sO!]/pO!g#vO(r'pO!k)OX~O!k/uO~OnoX!QoX'yoX(yoX(zoX~O!g#vO!koX~P$#OOp/wO!S%hO![*^O!_%iO(T%gO!k)OP~O#k/xO~O!Y$zX!]$zX!g%RX~P!0SO!]/yO!Y)PX~P#/sO!g/{O~O!Y/}O~OpkO(T0OO~P.iOh%VOr0TO!g#vO!l%eO(r'pO~O!g+iO~Oa%nO!]0XO'z%nO~O!^0ZO~P!5iO!c0[O!d0[O(U!lO~P#$`Os!nO!S0]O(VTO(YUO(e!mO~O#[0_O~Og%aa!]%aa#`%aa$O%aa~P!1WOg%ca!]%ca#`%ca$O%ca~P!1WOj%dOk%dOl%dO(T&ZOg'mX!]'mX~O!]*yOg(^a~Og0hO~On0jO#`0iOg(_a!](_a~OR0kO!Q0kO!S0lO#S$dOn}a'y}a(y}a(z}a!]}a#`}a~Og}a$O}a~P$(cO!Q*OO'y*POn$sa(y$sa(z$sa!]$sa#`$sa~Og$sa$O$sa~P$)_O!Q*OO'y*POn$ua(y$ua(z$ua!]$ua#`$ua~Og$ua$O$ua~P$*QO#k0oO~Og%Ta!]%Ta#`%Ta$O%Ta~P!1WO!g#vO~O#k0rO~O!]+^Oa)Ta'z)Ta~OR#zO!Q#yO!S#{O!l#xO(aVOP!ri[!rij!rir!ri!]!ri!p!ri#R!ri#n!ri#o!ri#p!ri#q!ri#r!ri#s!ri#t!ri#u!ri#v!ri#x!ri#z!ri#{!ri(r!ri(y!ri(z!ri~Oa!ri'z!ri'w!ri!Y!ri!k!riv!ri!_!ri%i!ri!g!ri~P$+oOh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op0{O%]0|O(T0zO~P$.VO!g+iOa(]a!_(]a'z(]a!](]a~O#k1SO~O[]X!]fX!^fX~O!]1TO!^)XX~O!^1VO~O[1WO~Ob1YO(T+qO(VTO(YUO~O!_&PO(T%gO`'uX!]'uX~O!]+vO`)Wa~O!k1]O~P!:tO[1`O~O`1aO~O#`1fO~On1iO!_$|O~O(e(|O!^)UP~Oh%VOn1rO!_1oO%i1qO~O[1|O!]1zO!^)VX~O!^1}O~O`2POa%nO'z%nO~O(T#nO(VTO(YUO~O#S$dO#`$eO$Q$eOP(gXR(gX[(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~Oj2SO&[2TOa(gX~P$3pOj2SO#`$eO&[2TO~Oa2VO~P%[Oa2XO~O&e2[OP&ciQ&ciS&ciY&cia&cid&cie&cil&cip&cir&cis&cit&ciz&ci|&ci!O&ci!S&ci!W&ci!X&ci!_&ci!i&ci!l&ci!o&ci!p&ci!q&ci!s&ci!u&ci!x&ci!|&ci$W&ci$n&ci%h&ci%j&ci%l&ci%m&ci%n&ci%q&ci%s&ci%v&ci%w&ci%y&ci&W&ci&^&ci&`&ci&b&ci&d&ci&g&ci&m&ci&s&ci&u&ci&w&ci&y&ci&{&ci'w&ci(T&ci(V&ci(Y&ci(a&ci(o&ci!^&cib&ci&j&ci~Ob2bO!^2`O&j2aO~P`O!_XO!l2dO~O&q,{OP&liQ&liS&liY&lia&lid&lie&lil&lip&lir&lis&lit&liz&li|&li!O&li!S&li!W&li!X&li!_&li!i&li!l&li!o&li!p&li!q&li!s&li!u&li!x&li!|&li$W&li$n&li%h&li%j&li%l&li%m&li%n&li%q&li%s&li%v&li%w&li%y&li&W&li&^&li&`&li&b&li&d&li&g&li&m&li&s&li&u&li&w&li&y&li&{&li'w&li(T&li(V&li(Y&li(a&li(o&li!^&li&e&lib&li&j&li~O!Y2jO~O!]!aa!^!aa~P#BwOs!nO!S!oO![2pO(e!mO!]'XX!^'XX~P@nO!]-]O!^(ia~O!]'_X!^'_X~P!9|O!]-`O!^(xa~O!^2wO~P'_Oa%nO#`3QO'z%nO~Oa%nO!g#vO#`3QO'z%nO~Oa%nO!g#vO!p3UO#`3QO'z%nO(r'pO~Oa%nO'z%nO~P!:tO!]$_Ov$qa~O!Y'Wi!]'Wi~P!:tO!](VO!Y(hi~O!](^O!Y(vi~O!Y(wi!](wi~P!:tO!](ti!k(tia(ti'z(ti~P!:tO#`3WO!](ti!k(tia(ti'z(ti~O!](jO!k(si~O!S%hO!_%iO!|]O#i3]O#j3[O(T%gO~O!S%hO!_%iO#j3[O(T%gO~On3dO!_'`O%i3cO~Oh%VOn3dO!_'`O%i3cO~O#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aav%aa!_%aa%i%aa!g%aa~P#L{O#k%caP%caR%ca[%caa%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%cav%ca!_%ca%i%ca!g%ca~P#MnO#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!]%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aa#`%aav%aa!_%aa%i%aa!g%aa~P#/sO#k%caP%caR%ca[%caa%caj%car%ca!S%ca!]%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%ca#`%cav%ca!_%ca%i%ca!g%ca~P#/sO#k}aP}a[}aa}aj}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a'z}a(a}a(r}a!k}a!Y}a'w}av}a!_}a%i}a!g}a~P$(cO#k$saP$saR$sa[$saa$saj$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa'z$sa(a$sa(r$sa!k$sa!Y$sa'w$sav$sa!_$sa%i$sa!g$sa~P$)_O#k$uaP$uaR$ua[$uaa$uaj$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua'z$ua(a$ua(r$ua!k$ua!Y$ua'w$uav$ua!_$ua%i$ua!g$ua~P$*QO#k%TaP%TaR%Ta[%Taa%Taj%Tar%Ta!S%Ta!]%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta'z%Ta(a%Ta(r%Ta!k%Ta!Y%Ta'w%Ta#`%Tav%Ta!_%Ta%i%Ta!g%Ta~P#/sOa#cq!]#cq'z#cq'w#cq!Y#cq!k#cqv#cq!_#cq%i#cq!g#cq~P!:tO![3lO!]'YX!k'YX~P%[O!].tO!k(ka~O!].tO!k(ka~P!:tO!Y3oO~O$O!na!^!na~PKlO$O!ja!]!ja!^!ja~P#BwO$O!ra!^!ra~P!=[O$O!ta!^!ta~P!?rOg']X!]']X~P!,TO!]/POg(pa~OSfO!_4TO$d4UO~O!^4YO~Ov4ZO~P#/sOa$mq!]$mq'z$mq'w$mq!Y$mq!k$mqv$mq!_$mq%i$mq!g$mq~P!:tO!Y4]O~P!&zO!S4^O~O!Q*OO'y*PO(z%POn'ia(y'ia!]'ia#`'ia~Og'ia$O'ia~P%-fO!Q*OO'y*POn'ka(y'ka(z'ka!]'ka#`'ka~Og'ka$O'ka~P%.XO(r$YO~P#/sO!YfX!Y$zX!]fX!]$zX!g%RX#`fX~P!0SOp%WO(T=WO~P!1uOp4bO!S%hO![4aO!_%iO(T%gO!]'eX!k'eX~O!]/pO!k)Oa~O!]/pO!g#vO!k)Oa~O!]/pO!g#vO(r'pO!k)Oa~Og$|i!]$|i#`$|i$O$|i~P!1WO![4jO!Y'gX!]'gX~P!3tO!]/yO!Y)Pa~O!]/yO!Y)Pa~P#/sOP]XR]X[]Xj]Xr]X!Q]X!S]X!Y]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~Oj%YX!g%YX~P%2OOj4oO!g#vO~Oh%VO!g#vO!l%eO~Oh%VOr4tO!l%eO(r'pO~Or4yO!g#vO(r'pO~Os!nO!S4zO(VTO(YUO(e!mO~O(y$}On%ai!Q%ai'y%ai(z%ai!]%ai#`%ai~Og%ai$O%ai~P%5oO(z%POn%ci!Q%ci'y%ci(y%ci!]%ci#`%ci~Og%ci$O%ci~P%6bOg(_i!](_i~P!1WO#`5QOg(_i!](_i~P!1WO!k5VO~Oa$oq!]$oq'z$oq'w$oq!Y$oq!k$oqv$oq!_$oq%i$oq!g$oq~P!:tO!Y5ZO~O!]5[O!_)QX~P#/sOa$zX!_$zX%^]X'z$zX!]$zX~P!0SO%^5_OaoX!_oX'zoX!]oX~P$#OOp5`O(T#nO~O%^5_O~Ob5fO%j5gO(T+qO(VTO(YUO!]'tX!^'tX~O!]1TO!^)Xa~O[5kO~O`5lO~O[5pO~Oa%nO'z%nO~P#/sO!]5uO#`5wO!^)UX~O!^5xO~Or6OOs!nO!S*iO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!pO#W!pO#X!pO#[5}O#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O!^5|O~P%;eOn6TO!_1oO%i6SO~Oh%VOn6TO!_1oO%i6SO~Ob6[O(T#nO(VTO(YUO!]'sX!^'sX~O!]1zO!^)Va~O(VTO(YUO(e6^O~O`6bO~Oj6eO&[6fO~PNXO!k6gO~P%[Oa6iO~Oa6iO~P%[Ob2bO!^6nO&j2aO~P`O!g6pO~O!g6rOh(ji!](ji!^(ji!g(ji!l(jir(ji(r(ji~O!]#hi!^#hi~P#BwO#`6sO!]#hi!^#hi~O!]!ai!^!ai~P#BwOa%nO#`6|O'z%nO~Oa%nO!g#vO#`6|O'z%nO~O!](tq!k(tqa(tq'z(tq~P!:tO!](jO!k(sq~O!S%hO!_%iO#j7TO(T%gO~O!_'`O%i7WO~On7[O!_'`O%i7WO~O#k'iaP'iaR'ia['iaa'iaj'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia'z'ia(a'ia(r'ia!k'ia!Y'ia'w'iav'ia!_'ia%i'ia!g'ia~P%-fO#k'kaP'kaR'ka['kaa'kaj'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka'z'ka(a'ka(r'ka!k'ka!Y'ka'w'kav'ka!_'ka%i'ka!g'ka~P%.XO#k$|iP$|iR$|i[$|ia$|ij$|ir$|i!S$|i!]$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i'z$|i(a$|i(r$|i!k$|i!Y$|i'w$|i#`$|iv$|i!_$|i%i$|i!g$|i~P#/sO#k%aiP%aiR%ai[%aia%aij%air%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai'z%ai(a%ai(r%ai!k%ai!Y%ai'w%aiv%ai!_%ai%i%ai!g%ai~P%5oO#k%ciP%ciR%ci[%cia%cij%cir%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci'z%ci(a%ci(r%ci!k%ci!Y%ci'w%civ%ci!_%ci%i%ci!g%ci~P%6bO!]'Ya!k'Ya~P!:tO!].tO!k(ki~O$O#ci!]#ci!^#ci~P#BwOP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mij#mir#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#n#mi~P%NdO#n<_O~P%NdOP$[OR#zOr<kO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO[#mij#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#r#mi~P&!lO#r<aO~P&!lOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO(aVO#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#v#mi~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO(aVO(z#}O#z#mi#{#mi$O#mi(r#mi(y#mi!]#mi!^#mi~O#x<eO~P&&uO#x#mi~P&&uO#v<cO~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO(aVO(y#|O(z#}O#{#mi$O#mi(r#mi!]#mi!^#mi~O#z#mi~P&)UO#z<gO~P&)UOa#|y!]#|y'z#|y'w#|y!Y#|y!k#|yv#|y!_#|y%i#|y!g#|y~P!:tO[#mij#mir#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi!]#mi!^#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO(y#mi(z#mi~P&,QOn>^O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P&,QO#S$dOP(`XR(`X[(`Xj(`Xn(`Xr(`X!Q(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X$O(`X'y(`X(a(`X(r(`X(y(`X(z(`X!](`X!^(`X~O$O$Pi!]$Pi!^$Pi~P#BwO$O!ri!^!ri~P$+oOg']a!]']a~P!1WO!^7nO~O!]'da!^'da~P#BwO!Y7oO~P#/sO!g#vO(r'pO!]'ea!k'ea~O!]/pO!k)Oi~O!]/pO!g#vO!k)Oi~Og$|q!]$|q#`$|q$O$|q~P!1WO!Y'ga!]'ga~P#/sO!g7vO~O!]/yO!Y)Pi~P#/sO!]/yO!Y)Pi~O!Y7yO~Oh%VOr8OO!l%eO(r'pO~Oj8QO!g#vO~Or8TO!g#vO(r'pO~O!Q*OO'y*PO(z%POn'ja(y'ja!]'ja#`'ja~Og'ja$O'ja~P&5RO!Q*OO'y*POn'la(y'la(z'la!]'la#`'la~Og'la$O'la~P&5tOg(_q!](_q~P!1WO#`8VOg(_q!](_q~P!1WO!Y8WO~Og%Oq!]%Oq#`%Oq$O%Oq~P!1WOa$oy!]$oy'z$oy'w$oy!Y$oy!k$oyv$oy!_$oy%i$oy!g$oy~P!:tO!g6rO~O!]5[O!_)Qa~O!_'`OP$TaR$Ta[$Taj$Tar$Ta!Q$Ta!S$Ta!]$Ta!l$Ta!p$Ta#R$Ta#n$Ta#o$Ta#p$Ta#q$Ta#r$Ta#s$Ta#t$Ta#u$Ta#v$Ta#x$Ta#z$Ta#{$Ta(a$Ta(r$Ta(y$Ta(z$Ta~O%i7WO~P&8fO%^8[Oa%[i!_%[i'z%[i!]%[i~Oa#cy!]#cy'z#cy'w#cy!Y#cy!k#cyv#cy!_#cy%i#cy!g#cy~P!:tO[8^O~Ob8`O(T+qO(VTO(YUO~O!]1TO!^)Xi~O`8dO~O(e(|O!]'pX!^'pX~O!]5uO!^)Ua~O!^8nO~P%;eO(o!sO~P$&YO#[8oO~O!_1oO~O!_1oO%i8qO~On8tO!_1oO%i8qO~O[8yO!]'sa!^'sa~O!]1zO!^)Vi~O!k8}O~O!k9OO~O!k9RO~O!k9RO~P%[Oa9TO~O!g9UO~O!k9VO~O!](wi!^(wi~P#BwOa%nO#`9_O'z%nO~O!](ty!k(tya(ty'z(ty~P!:tO!](jO!k(sy~O%i9bO~P&8fO!_'`O%i9bO~O#k$|qP$|qR$|q[$|qa$|qj$|qr$|q!S$|q!]$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q'z$|q(a$|q(r$|q!k$|q!Y$|q'w$|q#`$|qv$|q!_$|q%i$|q!g$|q~P#/sO#k'jaP'jaR'ja['jaa'jaj'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja'z'ja(a'ja(r'ja!k'ja!Y'ja'w'jav'ja!_'ja%i'ja!g'ja~P&5RO#k'laP'laR'la['laa'laj'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la'z'la(a'la(r'la!k'la!Y'la'w'lav'la!_'la%i'la!g'la~P&5tO#k%OqP%OqR%Oq[%Oqa%Oqj%Oqr%Oq!S%Oq!]%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq'z%Oq(a%Oq(r%Oq!k%Oq!Y%Oq'w%Oq#`%Oqv%Oq!_%Oq%i%Oq!g%Oq~P#/sO!]'Yi!k'Yi~P!:tO$O#cq!]#cq!^#cq~P#BwO(y$}OP%aaR%aa[%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa$O%aa(a%aa(r%aa!]%aa!^%aa~On%aa!Q%aa'y%aa(z%aa~P&IyO(z%POP%caR%ca[%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca$O%ca(a%ca(r%ca!]%ca!^%ca~On%ca!Q%ca'y%ca(y%ca~P&LQOn>^O!Q*OO'y*PO(z%PO~P&IyOn>^O!Q*OO'y*PO(y$}O~P&LQOR0kO!Q0kO!S0lO#S$dOP}a[}aj}an}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a$O}a'y}a(a}a(r}a(y}a(z}a!]}a!^}a~O!Q*OO'y*POP$saR$sa[$saj$san$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa$O$sa(a$sa(r$sa(y$sa(z$sa!]$sa!^$sa~O!Q*OO'y*POP$uaR$ua[$uaj$uan$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua$O$ua(a$ua(r$ua(y$ua(z$ua!]$ua!^$ua~On>^O!Q*OO'y*PO(y$}O(z%PO~OP%TaR%Ta[%Taj%Tar%Ta!S%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta$O%Ta(a%Ta(r%Ta!]%Ta!^%Ta~P''VO$O$mq!]$mq!^$mq~P#BwO$O$oq!]$oq!^$oq~P#BwO!^9oO~O$O9pO~P!1WO!g#vO!]'ei!k'ei~O!g#vO(r'pO!]'ei!k'ei~O!]/pO!k)Oq~O!Y'gi!]'gi~P#/sO!]/yO!Y)Pq~Or9wO!g#vO(r'pO~O[9yO!Y9xO~P#/sO!Y9xO~Oj:PO!g#vO~Og(_y!](_y~P!1WO!]'na!_'na~P#/sOa%[q!_%[q'z%[q!]%[q~P#/sO[:UO~O!]1TO!^)Xq~O`:YO~O#`:ZO!]'pa!^'pa~O!]5uO!^)Ui~P#BwO!S:]O~O!_1oO%i:`O~O(VTO(YUO(e:eO~O!]1zO!^)Vq~O!k:hO~O!k:iO~O!k:jO~O!k:jO~P%[O#`:mO!]#hy!^#hy~O!]#hy!^#hy~P#BwO%i:rO~P&8fO!_'`O%i:rO~O$O#|y!]#|y!^#|y~P#BwOP$|iR$|i[$|ij$|ir$|i!S$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i$O$|i(a$|i(r$|i!]$|i!^$|i~P''VO!Q*OO'y*PO(z%POP'iaR'ia['iaj'ian'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia$O'ia(a'ia(r'ia(y'ia!]'ia!^'ia~O!Q*OO'y*POP'kaR'ka['kaj'kan'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka$O'ka(a'ka(r'ka(y'ka(z'ka!]'ka!^'ka~O(y$}OP%aiR%ai[%aij%ain%air%ai!Q%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai$O%ai'y%ai(a%ai(r%ai(z%ai!]%ai!^%ai~O(z%POP%ciR%ci[%cij%cin%cir%ci!Q%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci$O%ci'y%ci(a%ci(r%ci(y%ci!]%ci!^%ci~O$O$oy!]$oy!^$oy~P#BwO$O#cy!]#cy!^#cy~P#BwO!g#vO!]'eq!k'eq~O!]/pO!k)Oy~O!Y'gq!]'gq~P#/sOr:|O!g#vO(r'pO~O[;QO!Y;PO~P#/sO!Y;PO~Og(_!R!](_!R~P!1WOa%[y!_%[y'z%[y!]%[y~P#/sO!]1TO!^)Xy~O!]5uO!^)Uq~O(T;XO~O!_1oO%i;[O~O!k;_O~O%i;dO~P&8fOP$|qR$|q[$|qj$|qr$|q!S$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q$O$|q(a$|q(r$|q!]$|q!^$|q~P''VO!Q*OO'y*PO(z%POP'jaR'ja['jaj'jan'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja$O'ja(a'ja(r'ja(y'ja!]'ja!^'ja~O!Q*OO'y*POP'laR'la['laj'lan'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la$O'la(a'la(r'la(y'la(z'la!]'la!^'la~OP%OqR%Oq[%Oqj%Oqr%Oq!S%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq$O%Oq(a%Oq(r%Oq!]%Oq!^%Oq~P''VOg%e!Z!]%e!Z#`%e!Z$O%e!Z~P!1WO!Y;hO~P#/sOr;iO!g#vO(r'pO~O[;kO!Y;hO~P#/sO!]'pq!^'pq~P#BwO!]#h!Z!^#h!Z~P#BwO#k%e!ZP%e!ZR%e!Z[%e!Za%e!Zj%e!Zr%e!Z!S%e!Z!]%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z'z%e!Z(a%e!Z(r%e!Z!k%e!Z!Y%e!Z'w%e!Z#`%e!Zv%e!Z!_%e!Z%i%e!Z!g%e!Z~P#/sOr;tO!g#vO(r'pO~O!Y;uO~P#/sOr;|O!g#vO(r'pO~O!Y;}O~P#/sOP%e!ZR%e!Z[%e!Zj%e!Zr%e!Z!S%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z$O%e!Z(a%e!Z(r%e!Z!]%e!Z!^%e!Z~P''VOr<QO!g#vO(r'pO~Ov(fX~P1qO!Q%rO~P!)[O(U!lO~P!)[O!YfX!]fX#`fX~P%2OOP]XR]X[]Xj]Xr]X!Q]X!S]X!]]X!]fX!l]X!p]X#R]X#S]X#`]X#`fX#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~O!gfX!k]X!kfX(rfX~P'LTOP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_XO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]<iO!^$qa~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<tO!S${O!_$|O!i>WO!l$xO#j<zO$W%`O$t<vO$v<xO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Ol)dO~P(!yOr!eX(r!eX~P#!iOr(jX(r(jX~P##[O!^]X!^fX~P'LTO!YfX!Y$zX!]fX!]$zX#`fX~P!0SO#k<^O~O!g#vO#k<^O~O#`<nO~Oj<bO~O#`=OO!](wX!^(wX~O#`<nO!](uX!^(uX~O#k=PO~Og=RO~P!1WO#k=XO~O#k=YO~Og=RO(T&ZO~O!g#vO#k=ZO~O!g#vO#k=PO~O$O=[O~P#BwO#k=]O~O#k=^O~O#k=cO~O#k=dO~O#k=eO~O#k=fO~O$O=gO~P!1WO$O=hO~P!1WOl=sO~P7eOk#S#T#U#W#X#[#i#j#u$n$t$v$y%]%^%h%i%j%q%s%v%w%y%{~(OT#o!X'|(U#ps#n#qr!Q'}$]'}(T$_(e~",
        goto: "$9Y)]PPPPPP)^PP)aP)rP+W/]PPPP6mPP7TPP=QPPP@tPA^PA^PPPA^PCfPA^PA^PA^PCjPCoPD^PIWPPPI[PPPPI[L_PPPLeMVPI[PI[PP! eI[PPPI[PI[P!#lI[P!'S!(X!(bP!)U!)Y!)U!,gPPPPPPP!-W!(XPP!-h!/YP!2iI[I[!2n!5z!:h!:h!>gPPP!>oI[PPPPPPPPP!BOP!C]PPI[!DnPI[PI[I[I[I[I[PI[!FQP!I[P!LbP!Lf!Lp!Lt!LtP!IXP!Lx!LxP#!OP#!SI[PI[#!Y#%_CjA^PA^PA^A^P#&lA^A^#)OA^#+vA^#.SA^A^#.r#1W#1W#1]#1f#1W#1qPP#1WPA^#2ZA^#6YA^A^6mPPP#:_PPP#:x#:xP#:xP#;`#:xPP#;fP#;]P#;]#;y#;]#<e#<k#<n)aP#<q)aP#<z#<z#<zP)aP)aP)aP)aPP)aP#=Q#=TP#=T)aP#=XP#=[P)aP)aP)aP)aP)aP)a)aPP#=b#=h#=s#=y#>P#>V#>]#>k#>q#>{#?R#?]#?c#?s#?y#@k#@}#AT#AZ#Ai#BO#Cs#DR#DY#Et#FS#Gt#HS#HY#H`#Hf#Hp#Hv#H|#IW#Ij#IpPPPPPPPPPPP#IvPPPPPPP#Jk#Mx$ b$ i$ qPPP$']P$'f$*_$0x$0{$1O$1}$2Q$2X$2aP$2g$2jP$3W$3[$4S$5b$5g$5}PP$6S$6Y$6^$6a$6e$6i$7e$7|$8e$8i$8l$8o$8y$8|$9Q$9UR!|RoqOXst!Z#d%m&r&t&u&w,s,x2[2_Y!vQ'`-e1o5{Q%tvQ%|yQ&T|Q&j!VS'W!e-]Q'f!iS'l!r!yU*k$|*Z*oQ+o%}S+|&V&WQ,d&dQ-c'_Q-m'gQ-u'mQ0[*qQ1b,OQ1y,eR<{<Y%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_S#q]<V!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU+P%]<s<tQ+t&PQ,f&gQ,m&oQ0x+gQ0}+iQ1Y+uQ2R,kQ3`.gQ5`0|Q5f1TQ6[1zQ7Y3dQ8`5gR9e7['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S!S!nQ!r!v!y!z$|'W'_'`'l'm'n*k*o*q*r-]-c-e-u0[0_1o5{5}%[$ti#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q&X|Q'U!eS'[%i-`Q+t&PQ,P&WQ,f&gQ0n+SQ1Y+uQ1_+{Q2Q,jQ2R,kQ5f1TQ5o1aQ6[1zQ6_1|Q6`2PQ8`5gQ8c5lQ8|6bQ:X8dQ:f8yQ;V:YR<}*ZrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R,h&k&z^OPXYstuvwz!Z!`!g!j!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'b'r(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>R>S[#]WZ#W#Z'X(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ%wxQ%{yW&Q|&V&W,OQ&_!TQ'c!hQ'e!iQ(q#sS+n%|%}Q+r&PQ,_&bQ,c&dS-l'f'gQ.i(rQ1R+oQ1X+uQ1Z+vQ1^+zQ1t,`S1x,d,eQ2|-mQ5e1TQ5i1WQ5n1`Q6Z1yQ8_5gQ8b5kQ8f5pQ:T8^R;T:U!U$zi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y!^%yy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{Q+h%wQ,T&[Q,W&]Q,b&dQ.h(qQ1s,_U1w,c,d,eQ3e.iQ6U1tS6Y1x1yQ8x6Z#f>T#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o>U<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hW%Ti%V*y>PS&[!Q&iQ&]!RQ&^!SU*}%[%d=sR,R&Y%]%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^T)z$u){V+P%]<s<tW'[!e%i*Z-`S(}#y#zQ+c%rQ+y&SS.b(m(nQ1j,XQ5T0kR8i5u'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S$i$^c#Y#e%q%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.|.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vT#TV#U'RkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ'Y!eR2q-]!W!nQ!e!r!v!y!z$|'W'_'`'l'm'n*Z*k*o*q*r-]-c-e-u0[0_1o5{5}R1l,ZnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&y!^Q'v!xS(s#u<^Q+l%zQ,]&_Q,^&aQ-j'dQ-w'oS.r(x=PS0q+X=ZQ1P+mQ1n,[Q2c,zQ2e,{Q2m-WQ2z-kQ2}-oS5Y0r=eQ5a1QS5d1S=fQ6t2oQ6x2{Q6}3SQ8]5bQ9Y6vQ9Z6yQ9^7OR:l9V$d$]c#Y#e%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vS(o#p'iQ)P#zS+b%q.|S.c(n(pR3^.d'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS#q]<VQ&t!XQ&u!YQ&w![Q&x!]R2Z,vQ'a!hQ+e%wQ-h'cS.e(q+hQ2x-gW3b.h.i0w0yQ6w2yW7U3_3a3e5^U9a7V7X7ZU:q9c9d9fS;b:p:sQ;p;cR;x;qU!wQ'`-eT5y1o5{!Q_OXZ`st!V!Z#d#h%e%m&i&k&r&t&u&w(j,s,x.[2[2_]!pQ!r'`-e1o5{T#q]<V%^{OPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S(}#y#zS.b(m(n!s=l$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU$fd)_,mS(p#p'iU*v%R(w4OU0m+O.n7gQ5^0xQ7V3`Q9d7YR:s9em!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}Q't!uS(f#g2US-s'k'wQ/s*]Q0R*jQ3U-vQ4f/tQ4r0TQ4s0UQ4x0^Q7r4`S7}4t4vS8R4y4{Q9r7sQ9v7yQ9{8OQ:Q8TS:{9w9xS;g:|;PS;s;h;iS;{;t;uS<P;|;}R<S<QQ#wbQ's!uS(e#g2US(g#m+WQ+Y%fQ+j%xQ+p&OU-r'k't'wQ.W(fU/r*]*`/wQ0S*jQ0V*lQ1O+kQ1u,aS3R-s-vQ3Z.`S4e/s/tQ4n0PS4q0R0^Q4u0WQ6W1vQ7P3US7q4`4bQ7u4fU7|4r4x4{Q8P4wQ8v6XS9q7r7sQ9u7yQ9}8RQ:O8SQ:c8wQ:y9rS:z9v9xQ;S:QQ;^:dS;f:{;PS;r;g;hS;z;s;uS<O;{;}Q<R<PQ<T<SQ=o=jQ={=tR=|=uV!wQ'`-e%^aOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S#wz!j!r=i$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=o>R%^bOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Q%fj!^%xy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{S&Oz!jQ+k%yQ,a&dW1v,b,c,d,eU6X1w1x1yS8w6Y6ZQ:d8x!r=j$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ=t>QR=u>R%QeOPXYstuvw!Z!`!g!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Y#bWZ#W#Z(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ,n&o!p=k$Z$n)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=n'XU']!e%i*ZR2s-`%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ,m&oQ0x+gQ3`.gQ7Y3dR9e7[!b$Tc#Y%q(S(Y(t(y)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!P<d)^)q-Z.|2k2n3p3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!f$Vc#Y%q(S(Y(t(y)W)X)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!T<f)^)q-Z.|2k2n3p3v3w3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!^$Zc#Y%q(S(Y(t(y)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<WQ4_/kz>S)^)q-Z.|2k2n3p4P4X6u7b7k7l8k9X9g9m9n;W;`=vQ>X>ZR>Y>['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS$oh$pR4U/U'XgOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$kf$qQ$ifS)j$l)nR)v$qT$jf$qT)l$l)n'XhOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$oh$pQ$rhR)u$p%^jOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_!s>Q$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S#glOPXZst!Z!`!o#S#d#o#{$n%m&k&n&o&r&t&u&w&{'T'b)O)s*i+]+g,p,s,x-i.g/V/n0]0l1r2S2T2V2X2[2_2a3d4T4z6T6e6f6i7[8t9T!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^Q+T%aQ/c*Oo4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!U$yi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>YQ*c$zU*l$|*Z*oQ+U%bQ0W*m#f=q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n=r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hQ=w>TQ=x>UQ=y>VR=z>W!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hnoOXst!Z#d%m&r&t&u&w,s,x2[2_S*f${*YQ-R'OQ-S'QR4i/y%[%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q,U&]Q1h,WQ5s1gR8h5tV*n$|*Z*oU*n$|*Z*oT5z1o5{S0P*i/nQ4w0]T8S4z:]Q+j%xQ0V*lQ1O+kQ1u,aQ6W1vQ8v6XQ:c8wR;^:d!U%Oi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Yx*R$v)e*S*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>OS0`*t0a#f<o#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<p<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!d=S(u)c*[*e.j.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[`=T3}7c7f7j9h:t:w;yS=_.l3iT=`7e9k!U%Qi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y|*T$v)e*U*t+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>OS0b*u0c#f<q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!h=U(u)c*[*e.k.l.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[d=V3}7d7e7j9h9i:t:u:w;yS=a.m3jT=b7f9lrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q&f!UR,p&ornOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R&f!UQ,Y&^R1d,RsnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q1p,_S6R1s1tU8p6P6Q6US:_8r8sS;Y:^:aQ;m;ZR;w;nQ&m!VR,i&iR6_1|R:f8yW&Q|&V&W,OR1Z+vQ&r!WR,s&sR,y&xT2],x2_R,}&yQ,|&yR2f,}Q'y!{R-y'ySsOtQ#dXT%ps#dQ#OTR'{#OQ#RUR'}#RQ){$uR/`){Q#UVR(Q#UQ#XWU(W#X(X.QQ(X#YR.Q(YQ-^'YR2r-^Q.u(yS3m.u3nR3n.vQ-e'`R2v-eY!rQ'`-e1o5{R'j!rQ/Q)eR4S/QU#_W%h*YU(_#_(`.RQ(`#`R.R(ZQ-a']R2t-at`OXst!V!Z#d%m&i&k&r&t&u&w,s,x2[2_S#hZ%eU#r`#h.[R.[(jQ(k#jQ.X(gW.a(k.X3X7RQ3X.YR7R3YQ)n$lR/W)nQ$phR)t$pQ$`cU)a$`-|<jQ-|<WR<j)qQ/q*]W4c/q4d7t9sU4d/r/s/tS7t4e4fR9s7u$e*Q$v(u)c)e*[*e*t*u+Q+R+V.l.m.o.p.q/_/g/i/k/v/|0d0e0v1e3f3g3h3}4R4[4g4h4l4|5O5R5S5W5r7]7^7_7`7e7f7h7i7j7p7w7z8U8X8Z9h9i9j9t9|:R:S:t:u:v:w:x:};R;e;j;v;y=p=}>O>Z>[Q/z*eU4k/z4m7xQ4m/|R7x4lS*o$|*ZR0Y*ox*S$v)e*t*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>O!d.j(u)c*[*e.l.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/h*S.j7ca7c3}7e7f7j9h:t:w;yQ0a*tQ3i.lU4}0a3i9kR9k7e|*U$v)e*t*u+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>O!h.k(u)c*[*e.l.m.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/j*U.k7de7d3}7e7f7j9h9i:t:u:w;yQ0c*uQ3j.mU5P0c3j9lR9l7fQ*z%UR0g*zQ5]0vR8Y5]Q+_%kR0u+_Q5v1jS8j5v:[R:[8kQ,[&_R1m,[Q5{1oR8m5{Q1{,fS6]1{8zR8z6_Q1U+rW5h1U5j8a:VQ5j1XQ8a5iR:V8bQ+w&QR1[+wQ2_,xR6m2_YrOXst#dQ&v!ZQ+a%mQ,r&rQ,t&tQ,u&uQ,w&wQ2Y,sS2],x2_R6l2[Q%opQ&z!_Q&}!aQ'P!bQ'R!cQ'q!uQ+`%lQ+l%zQ,Q&XQ,h&mQ-P&|W-p'k's't'wQ-w'oQ0X*nQ1P+mQ1c,PS2O,i,lQ2g-OQ2h-RQ2i-SQ2}-oW3P-r-s-v-xQ5a1QQ5m1_Q5q1eQ6V1uQ6a2QQ6k2ZU6z3O3R3UQ6}3SQ8]5bQ8e5oQ8g5rQ8l5zQ8u6WQ8{6`S9[6{7PQ9^7OQ:W8cQ:b8vQ:g8|Q:n9]Q;U:XQ;]:cQ;a:oQ;l;VR;o;^Q%zyQ'd!iQ'o!uU+m%{%|%}Q-W'VU-k'e'f'gS-o'k'uQ0Q*jS1Q+n+oQ2o-YS2{-l-mQ3S-tS4p0R0UQ5b1RQ6v2uQ6y2|Q7O3TU7{4r4s4vQ9z7}R;O9{S$wi>PR*{%VU%Ui%V>PR0f*yQ$viS(u#v+iS)c$b$cQ)e$dQ*[$xS*e${*YQ*t%OQ*u%QQ+Q%^Q+R%_Q+V%cQ.l<oQ.m<qQ.o<uQ.p<wQ.q<yQ/_)yQ/g*RQ/i*TQ/k*VQ/v*aS/|*g/mQ0d*wQ0e*xl0v+f,V.f1i1q3c6S7W8q9b:`:r;[;dQ1e,SQ3f=SQ3g=UQ3h=XS3}<l<mQ4R/PS4[/d4^Q4g/xQ4h/yQ4l/{Q4|0`Q5O0bQ5R0iQ5S0jQ5W0oQ5r1fQ7]=]Q7^=_Q7_=aQ7`=cQ7e<pQ7f<rQ7h<vQ7i<xQ7j<zQ7p4_Q7w4jQ7z4oQ8U5QQ8X5[Q8Z5_Q9h=YQ9i=TQ9j=VQ9t7vQ9|8QQ:R8VQ:S8[Q:t=^Q:u=`Q:v=bQ:w=dQ:x9pQ:}9yQ;R:PQ;e=gQ;j;QQ;v;kQ;y=hQ=p>PQ=}>XQ>O>YQ>Z>]R>[>^Q+O%]Q.n<sR7g<tnpOXst!Z#d%m&r&t&u&w,s,x2[2_Q!fPS#fZ#oQ&|!`W'h!o*i0]4zQ(P#SQ)Q#{Q)r$nS,l&k&nQ,q&oQ-O&{S-T'T/nQ-g'bQ.x)OQ/[)sQ0s+]Q0y+gQ2W,pQ2y-iQ3a.gQ4W/VQ5U0lQ6Q1rQ6c2SQ6d2TQ6h2VQ6j2XQ6o2aQ7Z3dQ7m4TQ8s6TQ9P6eQ9Q6fQ9S6iQ9f7[Q:a8tR:k9T#[cOPXZst!Z!`!o#d#o#{%m&k&n&o&r&t&u&w&{'T'b)O*i+]+g,p,s,x-i.g/n0]0l1r2S2T2V2X2[2_2a3d4z6T6e6f6i7[8t9TQ#YWQ#eYQ%quQ%svS%uw!gS(S#W(VQ(Y#ZQ(t#uQ(y#xQ)R$OQ)S$PQ)T$QQ)U$RQ)V$SQ)W$TQ)X$UQ)Y$VQ)Z$WQ)[$XQ)^$ZQ)`$_Q)b$aQ)g$eW)q$n)s/V4TQ+d%tQ+x&RS-Z'X2pQ-x'rS-}(T.PQ.S(]Q.U(dQ.s(xQ.v(zQ.z<UQ.|<XQ.}<YQ/O<]Q/b)}Q0p+XQ2k-UQ2n-XQ3O-qQ3V.VQ3k.tQ3p<^Q3q<_Q3r<`Q3s<aQ3t<bQ3u<cQ3v<dQ3w<eQ3x<fQ3y<gQ3z<hQ3{.{Q3|<kQ4P<nQ4Q<{Q4X<iQ5X0rQ5c1SQ6u=OQ6{3QQ7Q3WQ7a3lQ7b=PQ7k=RQ7l=ZQ8k5wQ9X6sQ9]6|Q9g=[Q9m=eQ9n=fQ:o9_Q;W:ZQ;`:mQ<W#SR=v>SR#[WR'Z!el!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}S'V!e-]U*j$|*Z*oS-Y'W'_S0U*k*qQ0^*rQ2u-cQ4v0[R4{0_R({#xQ!fQT-d'`-e]!qQ!r'`-e1o5{Q#p]R'i<VR)f$dY!uQ'`-e1o5{Q'k!rS'u!v!yS'w!z5}S-t'l'mQ-v'nR3T-uT#kZ%eS#jZ%eS%km,oU(g#h#i#lS.Y(h(iQ.^(jQ0t+^Q3Y.ZU3Z.[.]._S7S3[3]R9`7Td#^W#W#Z%h(T(^*Y+Z.T/mr#gZm#h#i#l%e(h(i(j+^.Z.[.]._3[3]7TS*]$x*bQ/t*^Q2U,oQ2l-VQ4`/pQ6q2dQ7s4aQ9W6rT=m'X+[V#aW%h*YU#`W%h*YS(U#W(^U(Z#Z+Z/mS-['X+[T.O(T.TV'^!e%i*ZQ$lfR)x$qT)m$l)nR4V/UT*_$x*bT*h${*YQ0w+fQ1g,VQ3_.fQ5t1iQ6P1qQ7X3cQ8r6SQ9c7WQ:^8qQ:p9bQ;Z:`Q;c:rQ;n;[R;q;dnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&l!VR,h&itmOXst!U!V!Z#d%m&i&r&t&u&w,s,x2[2_R,o&oT%lm,oR1k,XR,g&gQ&U|S+}&V&WR1^,OR+s&PT&p!W&sT&q!W&sT2^,x2_",
        nodeNames: "\u26a0 ArithOp ArithOp ?. JSXStartTag LineComment BlockComment Script Hashbang ExportDeclaration export Star as VariableName String Escape from ; default FunctionDeclaration async function VariableDefinition > < TypeParamList in out const TypeDefinition extends ThisType this LiteralType ArithOp Number BooleanLiteral TemplateType InterpolationEnd Interpolation InterpolationStart NullType null VoidType void TypeofType typeof MemberExpression . PropertyName [ TemplateString Escape Interpolation super RegExp ] ArrayExpression Spread , } { ObjectExpression Property async get set PropertyDefinition Block : NewTarget new NewExpression ) ( ArgList UnaryExpression delete LogicOp BitOp YieldExpression yield AwaitExpression await ParenthesizedExpression ClassExpression class ClassBody MethodDeclaration Decorator @ MemberExpression PrivatePropertyName CallExpression TypeArgList CompareOp < declare Privacy static abstract override PrivatePropertyDefinition PropertyDeclaration readonly accessor Optional TypeAnnotation Equals StaticBlock FunctionExpression ArrowFunction ParamList ParamList ArrayPattern ObjectPattern PatternProperty Privacy readonly Arrow MemberExpression BinaryExpression ArithOp ArithOp ArithOp ArithOp BitOp CompareOp instanceof satisfies CompareOp BitOp BitOp BitOp LogicOp LogicOp ConditionalExpression LogicOp LogicOp AssignmentExpression UpdateOp PostfixExpression CallExpression InstantiationExpression TaggedTemplateExpression DynamicImport import ImportMeta JSXElement JSXSelfCloseEndTag JSXSelfClosingTag JSXIdentifier JSXBuiltin JSXIdentifier JSXNamespacedName JSXMemberExpression JSXSpreadAttribute JSXAttribute JSXAttributeValue JSXEscape JSXEndTag JSXOpenTag JSXFragmentTag JSXText JSXEscape JSXStartCloseTag JSXCloseTag PrefixCast < ArrowFunction TypeParamList SequenceExpression InstantiationExpression KeyofType keyof UniqueType unique ImportType InferredType infer TypeName ParenthesizedType FunctionSignature ParamList NewSignature IndexedType TupleType Label ArrayType ReadonlyType ObjectType MethodType PropertyType IndexSignature PropertyDefinition CallSignature TypePredicate asserts is NewSignature new UnionType LogicOp IntersectionType LogicOp ConditionalType ParameterizedType ClassDeclaration abstract implements type VariableDeclaration let var using TypeAliasDeclaration InterfaceDeclaration interface EnumDeclaration enum EnumBody NamespaceDeclaration namespace module AmbientDeclaration declare GlobalDeclaration global ClassDeclaration ClassBody AmbientFunctionDeclaration ExportGroup VariableName VariableName ImportDeclaration defer ImportGroup ForStatement for ForSpec ForInSpec ForOfSpec of WhileStatement while WithStatement with DoStatement do IfStatement if else SwitchStatement switch SwitchBody CaseLabel case DefaultLabel TryStatement try CatchClause catch FinallyClause finally ReturnStatement return ThrowStatement throw BreakStatement break ContinueStatement continue DebuggerStatement debugger LabeledStatement ExpressionStatement SingleExpression SingleClassItem",
        maxTerm: 380,
        context: ys,
        nodeProps: [
          ["isolate", -8, 5, 6, 14, 37, 39, 51, 53, 55, ""],
          ["group", -26, 9, 17, 19, 68, 207, 211, 215, 216, 218, 221, 224, 234, 237, 243, 245, 247, 249, 252, 258, 264, 266, 268, 270, 272, 274, 275, "Statement", -34, 13, 14, 32, 35, 36, 42, 51, 54, 55, 57, 62, 70, 72, 76, 80, 82, 84, 85, 110, 111, 120, 121, 136, 139, 141, 142, 143, 144, 145, 147, 148, 167, 169, 171, "Expression", -23, 31, 33, 37, 41, 43, 45, 173, 175, 177, 178, 180, 181, 182, 184, 185, 186, 188, 189, 190, 201, 203, 205, 206, "Type", -3, 88, 103, 109, "ClassItem"],
          ["openedBy", 23, "<", 38, "InterpolationStart", 56, "[", 60, "{", 73, "(", 160, "JSXStartCloseTag"],
          ["closedBy", -2, 24, 168, ">", 40, "InterpolationEnd", 50, "]", 61, "}", 74, ")", 165, "JSXEndTag"]
        ],
        propSources: [os],
        skippedNodes: [0, 5, 6, 278],
        repeatNodeCount: 37,
        tokenData: "$Fq07[R!bOX%ZXY+gYZ-yZ[+g[]%Z]^.c^p%Zpq+gqr/mrs3cst:_tuEruvJSvwLkwx! Yxy!'iyz!(sz{!)}{|!,q|}!.O}!O!,q!O!P!/Y!P!Q!9j!Q!R#:O!R![#<_![!]#I_!]!^#Jk!^!_#Ku!_!`$![!`!a$$v!a!b$*T!b!c$,r!c!}Er!}#O$-|#O#P$/W#P#Q$4o#Q#R$5y#R#SEr#S#T$7W#T#o$8b#o#p$<r#p#q$=h#q#r$>x#r#s$@U#s$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$I|Er$I|$I}$Dk$I}$JO$Dk$JO$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr(n%d_$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z&j&hT$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c&j&zP;=`<%l&c'|'U]$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!b(SU(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!b(iP;=`<%l'}'|(oP;=`<%l&}'[(y]$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(rp)wU(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)rp*^P;=`<%l)r'[*dP;=`<%l(r#S*nX(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g#S+^P;=`<%l*g(n+dP;=`<%l%Z07[+rq$i&j(Wp(Z!b'|0/lOX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p$f%Z$f$g+g$g#BY%Z#BY#BZ+g#BZ$IS%Z$IS$I_+g$I_$JT%Z$JT$JU+g$JU$KV%Z$KV$KW+g$KW&FU%Z&FU&FV+g&FV;'S%Z;'S;=`+a<%l?HT%Z?HT?HU+g?HUO%Z07[.ST(X#S$i&j'}0/lO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c07[.n_$i&j(Wp(Z!b'}0/lOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)3p/x`$i&j!p),Q(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW1V`#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`2X!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW2d_#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At3l_(V':f$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k(^4r_$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k&z5vX$i&jOr5qrs6cs!^5q!^!_6y!_#o5q#o#p6y#p;'S5q;'S;=`7h<%lO5q&z6jT$d`$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c`6|TOr6yrs7]s;'S6y;'S;=`7b<%lO6y`7bO$d``7eP;=`<%l6y&z7kP;=`<%l5q(^7w]$d`$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!r8uZ(Z!bOY8pYZ6yZr8prs9hsw8pwx6yx#O8p#O#P6y#P;'S8p;'S;=`:R<%lO8p!r9oU$d`(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!r:UP;=`<%l8p(^:[P;=`<%l4k%9[:hh$i&j(Wp(Z!bOY%ZYZ&cZq%Zqr<Srs&}st%ZtuCruw%Zwx(rx!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr(r<__WS$i&j(Wp(Z!bOY<SYZ&cZr<Srs=^sw<Swx@nx!^<S!^!_Bm!_#O<S#O#P>`#P#o<S#o#pBm#p;'S<S;'S;=`Cl<%lO<S(Q=g]WS$i&j(Z!bOY=^YZ&cZw=^wx>`x!^=^!^!_?q!_#O=^#O#P>`#P#o=^#o#p?q#p;'S=^;'S;=`@h<%lO=^&n>gXWS$i&jOY>`YZ&cZ!^>`!^!_?S!_#o>`#o#p?S#p;'S>`;'S;=`?k<%lO>`S?XSWSOY?SZ;'S?S;'S;=`?e<%lO?SS?hP;=`<%l?S&n?nP;=`<%l>`!f?xWWS(Z!bOY?qZw?qwx?Sx#O?q#O#P?S#P;'S?q;'S;=`@b<%lO?q!f@eP;=`<%l?q(Q@kP;=`<%l=^'`@w]WS$i&j(WpOY@nYZ&cZr@nrs>`s!^@n!^!_Ap!_#O@n#O#P>`#P#o@n#o#pAp#p;'S@n;'S;=`Bg<%lO@ntAwWWS(WpOYApZrAprs?Ss#OAp#O#P?S#P;'SAp;'S;=`Ba<%lOAptBdP;=`<%lAp'`BjP;=`<%l@n#WBvYWS(Wp(Z!bOYBmZrBmrs?qswBmwxApx#OBm#O#P?S#P;'SBm;'S;=`Cf<%lOBm#WCiP;=`<%lBm(rCoP;=`<%l<S%9[C}i$i&j(o%1l(Wp(Z!bOY%ZYZ&cZr%Zrs&}st%ZtuCruw%Zwx(rx!Q%Z!Q![Cr![!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr%9[EoP;=`<%lCr07[FRk$i&j(Wp(Z!b$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr+dHRk$i&j(Wp(Z!b$]#tOY%ZYZ&cZr%Zrs&}st%ZtuGvuw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Gv![!^%Z!^!_*g!_!c%Z!c!}Gv!}#O%Z#O#P&c#P#R%Z#R#SGv#S#T%Z#T#oGv#o#p*g#p$g%Z$g;'SGv;'S;=`Iv<%lOGv+dIyP;=`<%lGv07[JPP;=`<%lEr(KWJ_`$i&j(Wp(Z!b#p(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWKl_$i&j$Q(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,#xLva(z+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sv%ZvwM{wx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWNW`$i&j#z(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At! c_(Y';W$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b'l!!i_$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b&z!#mX$i&jOw!#hwx6cx!^!#h!^!_!$Y!_#o!#h#o#p!$Y#p;'S!#h;'S;=`!$r<%lO!#h`!$]TOw!$Ywx7]x;'S!$Y;'S;=`!$l<%lO!$Y`!$oP;=`<%l!$Y&z!$uP;=`<%l!#h'l!%R]$d`$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r!Q!&PZ(WpOY!%zYZ!$YZr!%zrs!$Ysw!%zwx!&rx#O!%z#O#P!$Y#P;'S!%z;'S;=`!']<%lO!%z!Q!&yU$d`(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)r!Q!'`P;=`<%l!%z'l!'fP;=`<%l!!b/5|!'t_!l/.^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#&U!)O_!k!Lf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z-!n!*[b$i&j(Wp(Z!b(U%&f#q(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rxz%Zz{!+d{!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW!+o`$i&j(Wp(Z!b#n(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;x!,|`$i&j(Wp(Z!br+4YOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,$U!.Z_!]+Jf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!/ec$i&j(Wp(Z!b!Q.2^OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!0p!P!Q%Z!Q![!3Y![!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!0ya$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!2O!P!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!2Z_![!L^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!3eg$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!3Y![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S!3Y#S#X%Z#X#Y!4|#Y#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!5Vg$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx{%Z{|!6n|}%Z}!O!6n!O!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!6wc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!8_c$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!9uf$i&j(Wp(Z!b#o(ChOY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcxz!;Zz{#-}{!P!;Z!P!Q#/d!Q!^!;Z!^!_#(i!_!`#7S!`!a#8i!a!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z?O!;fb$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z>^!<w`$i&j(Z!b!X7`OY!<nYZ&cZw!<nwx!=yx!P!<n!P!Q!Eq!Q!^!<n!^!_!Gr!_!}!<n!}#O!KS#O#P!Dy#P#o!<n#o#p!Gr#p;'S!<n;'S;=`!L]<%lO!<n<z!>Q^$i&j!X7`OY!=yYZ&cZ!P!=y!P!Q!>|!Q!^!=y!^!_!@c!_!}!=y!}#O!CW#O#P!Dy#P#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!?Td$i&j!X7`O!^&c!_#W&c#W#X!>|#X#Z&c#Z#[!>|#[#]&c#]#^!>|#^#a&c#a#b!>|#b#g&c#g#h!>|#h#i&c#i#j!>|#j#k!>|#k#m&c#m#n!>|#n#o&c#p;'S&c;'S;=`&w<%lO&c7`!@hX!X7`OY!@cZ!P!@c!P!Q!AT!Q!}!@c!}#O!Ar#O#P!Bq#P;'S!@c;'S;=`!CQ<%lO!@c7`!AYW!X7`#W#X!AT#Z#[!AT#]#^!AT#a#b!AT#g#h!AT#i#j!AT#j#k!AT#m#n!AT7`!AuVOY!ArZ#O!Ar#O#P!B[#P#Q!@c#Q;'S!Ar;'S;=`!Bk<%lO!Ar7`!B_SOY!ArZ;'S!Ar;'S;=`!Bk<%lO!Ar7`!BnP;=`<%l!Ar7`!BtSOY!@cZ;'S!@c;'S;=`!CQ<%lO!@c7`!CTP;=`<%l!@c<z!C][$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#O!CW#O#P!DR#P#Q!=y#Q#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DWX$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DvP;=`<%l!CW<z!EOX$i&jOY!=yYZ&cZ!^!=y!^!_!@c!_#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!EnP;=`<%l!=y>^!Ezl$i&j(Z!b!X7`OY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#W&}#W#X!Eq#X#Z&}#Z#[!Eq#[#]&}#]#^!Eq#^#a&}#a#b!Eq#b#g&}#g#h!Eq#h#i&}#i#j!Eq#j#k!Eq#k#m&}#m#n!Eq#n#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}8r!GyZ(Z!b!X7`OY!GrZw!Grwx!@cx!P!Gr!P!Q!Hl!Q!}!Gr!}#O!JU#O#P!Bq#P;'S!Gr;'S;=`!J|<%lO!Gr8r!Hse(Z!b!X7`OY'}Zw'}x#O'}#P#W'}#W#X!Hl#X#Z'}#Z#[!Hl#[#]'}#]#^!Hl#^#a'}#a#b!Hl#b#g'}#g#h!Hl#h#i'}#i#j!Hl#j#k!Hl#k#m'}#m#n!Hl#n;'S'};'S;=`(f<%lO'}8r!JZX(Z!bOY!JUZw!JUwx!Arx#O!JU#O#P!B[#P#Q!Gr#Q;'S!JU;'S;=`!Jv<%lO!JU8r!JyP;=`<%l!JU8r!KPP;=`<%l!Gr>^!KZ^$i&j(Z!bOY!KSYZ&cZw!KSwx!CWx!^!KS!^!_!JU!_#O!KS#O#P!DR#P#Q!<n#Q#o!KS#o#p!JU#p;'S!KS;'S;=`!LV<%lO!KS>^!LYP;=`<%l!KS>^!L`P;=`<%l!<n=l!Ll`$i&j(Wp!X7`OY!LcYZ&cZr!Lcrs!=ys!P!Lc!P!Q!Mn!Q!^!Lc!^!_# o!_!}!Lc!}#O#%P#O#P!Dy#P#o!Lc#o#p# o#p;'S!Lc;'S;=`#&Y<%lO!Lc=l!Mwl$i&j(Wp!X7`OY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#W(r#W#X!Mn#X#Z(r#Z#[!Mn#[#](r#]#^!Mn#^#a(r#a#b!Mn#b#g(r#g#h!Mn#h#i(r#i#j!Mn#j#k!Mn#k#m(r#m#n!Mn#n#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r8Q# vZ(Wp!X7`OY# oZr# ors!@cs!P# o!P!Q#!i!Q!}# o!}#O#$R#O#P!Bq#P;'S# o;'S;=`#$y<%lO# o8Q#!pe(Wp!X7`OY)rZr)rs#O)r#P#W)r#W#X#!i#X#Z)r#Z#[#!i#[#])r#]#^#!i#^#a)r#a#b#!i#b#g)r#g#h#!i#h#i)r#i#j#!i#j#k#!i#k#m)r#m#n#!i#n;'S)r;'S;=`*Z<%lO)r8Q#$WX(WpOY#$RZr#$Rrs!Ars#O#$R#O#P!B[#P#Q# o#Q;'S#$R;'S;=`#$s<%lO#$R8Q#$vP;=`<%l#$R8Q#$|P;=`<%l# o=l#%W^$i&j(WpOY#%PYZ&cZr#%Prs!CWs!^#%P!^!_#$R!_#O#%P#O#P!DR#P#Q!Lc#Q#o#%P#o#p#$R#p;'S#%P;'S;=`#&S<%lO#%P=l#&VP;=`<%l#%P=l#&]P;=`<%l!Lc?O#&kn$i&j(Wp(Z!b!X7`OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#W%Z#W#X#&`#X#Z%Z#Z#[#&`#[#]%Z#]#^#&`#^#a%Z#a#b#&`#b#g%Z#g#h#&`#h#i%Z#i#j#&`#j#k#&`#k#m%Z#m#n#&`#n#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z9d#(r](Wp(Z!b!X7`OY#(iZr#(irs!Grsw#(iwx# ox!P#(i!P!Q#)k!Q!}#(i!}#O#+`#O#P!Bq#P;'S#(i;'S;=`#,`<%lO#(i9d#)th(Wp(Z!b!X7`OY*gZr*grs'}sw*gwx)rx#O*g#P#W*g#W#X#)k#X#Z*g#Z#[#)k#[#]*g#]#^#)k#^#a*g#a#b#)k#b#g*g#g#h#)k#h#i*g#i#j#)k#j#k#)k#k#m*g#m#n#)k#n;'S*g;'S;=`+Z<%lO*g9d#+gZ(Wp(Z!bOY#+`Zr#+`rs!JUsw#+`wx#$Rx#O#+`#O#P!B[#P#Q#(i#Q;'S#+`;'S;=`#,Y<%lO#+`9d#,]P;=`<%l#+`9d#,cP;=`<%l#(i?O#,o`$i&j(Wp(Z!bOY#,fYZ&cZr#,frs!KSsw#,fwx#%Px!^#,f!^!_#+`!_#O#,f#O#P!DR#P#Q!;Z#Q#o#,f#o#p#+`#p;'S#,f;'S;=`#-q<%lO#,f?O#-tP;=`<%l#,f?O#-zP;=`<%l!;Z07[#.[b$i&j(Wp(Z!b(O0/l!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z07[#/o_$i&j(Wp(Z!bT0/lOY#/dYZ&cZr#/drs#0nsw#/dwx#4Ox!^#/d!^!_#5}!_#O#/d#O#P#1p#P#o#/d#o#p#5}#p;'S#/d;'S;=`#6|<%lO#/d06j#0w]$i&j(Z!bT0/lOY#0nYZ&cZw#0nwx#1px!^#0n!^!_#3R!_#O#0n#O#P#1p#P#o#0n#o#p#3R#p;'S#0n;'S;=`#3x<%lO#0n05W#1wX$i&jT0/lOY#1pYZ&cZ!^#1p!^!_#2d!_#o#1p#o#p#2d#p;'S#1p;'S;=`#2{<%lO#1p0/l#2iST0/lOY#2dZ;'S#2d;'S;=`#2u<%lO#2d0/l#2xP;=`<%l#2d05W#3OP;=`<%l#1p01O#3YW(Z!bT0/lOY#3RZw#3Rwx#2dx#O#3R#O#P#2d#P;'S#3R;'S;=`#3r<%lO#3R01O#3uP;=`<%l#3R06j#3{P;=`<%l#0n05x#4X]$i&j(WpT0/lOY#4OYZ&cZr#4Ors#1ps!^#4O!^!_#5Q!_#O#4O#O#P#1p#P#o#4O#o#p#5Q#p;'S#4O;'S;=`#5w<%lO#4O00^#5XW(WpT0/lOY#5QZr#5Qrs#2ds#O#5Q#O#P#2d#P;'S#5Q;'S;=`#5q<%lO#5Q00^#5tP;=`<%l#5Q05x#5zP;=`<%l#4O01p#6WY(Wp(Z!bT0/lOY#5}Zr#5}rs#3Rsw#5}wx#5Qx#O#5}#O#P#2d#P;'S#5};'S;=`#6v<%lO#5}01p#6yP;=`<%l#5}07[#7PP;=`<%l#/d)3h#7ab$i&j$Q(Ch(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;ZAt#8vb$Z#t$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z'Ad#:Zp$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#U%Z#U#V#?i#V#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#d#Bq#d#l%Z#l#m#Es#m#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#<jk$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#>j_$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#?rd$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#A]f$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Bzc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Dbe$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#E|g$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Gpi$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x#Il_!g$b$i&j$O)Lv(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)[#Jv_al$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f#LS^h#)`#R-<U(Wp(Z!b$n7`OY*gZr*grs'}sw*gwx)rx!P*g!P!Q#MO!Q!^*g!^!_#Mt!_!`$ f!`#O*g#P;'S*g;'S;=`+Z<%lO*g(n#MXX$k&j(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El#M}Z#r(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx!_*g!_!`#Np!`#O*g#P;'S*g;'S;=`+Z<%lO*g(El#NyX$Q(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El$ oX#s(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g*)x$!ga#`*!Y$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`!a$#l!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(K[$#w_#k(Cl$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x$%Vag!*r#s(Ch$f#|$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`$&[!`!a$'f!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$&g_#s(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$'qa#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`!a$(v!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$)R`#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(Kd$*`a(r(Ct$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!a%Z!a!b$+e!b#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$+p`$i&j#{(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z%#`$,}_!|$Ip$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f$.X_!S0,v$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(n$/]Z$i&jO!^$0O!^!_$0f!_#i$0O#i#j$0k#j#l$0O#l#m$2^#m#o$0O#o#p$0f#p;'S$0O;'S;=`$4i<%lO$0O(n$0VT_#S$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c#S$0kO_#S(n$0p[$i&jO!Q&c!Q![$1f![!^&c!_!c&c!c!i$1f!i#T&c#T#Z$1f#Z#o&c#o#p$3|#p;'S&c;'S;=`&w<%lO&c(n$1kZ$i&jO!Q&c!Q![$2^![!^&c!_!c&c!c!i$2^!i#T&c#T#Z$2^#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$2cZ$i&jO!Q&c!Q![$3U![!^&c!_!c&c!c!i$3U!i#T&c#T#Z$3U#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$3ZZ$i&jO!Q&c!Q![$0O![!^&c!_!c&c!c!i$0O!i#T&c#T#Z$0O#Z#o&c#p;'S&c;'S;=`&w<%lO&c#S$4PR!Q![$4Y!c!i$4Y#T#Z$4Y#S$4]S!Q![$4Y!c!i$4Y#T#Z$4Y#q#r$0f(n$4lP;=`<%l$0O#1[$4z_!Y#)l$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$6U`#x(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;p$7c_$i&j(Wp(Z!b(a+4QOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$8qk$i&j(Wp(Z!b(T,2j$_#t(e$I[OY%ZYZ&cZr%Zrs&}st%Ztu$8buw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$8b![!^%Z!^!_*g!_!c%Z!c!}$8b!}#O%Z#O#P&c#P#R%Z#R#S$8b#S#T%Z#T#o$8b#o#p*g#p$g%Z$g;'S$8b;'S;=`$<l<%lO$8b+d$:qk$i&j(Wp(Z!b$_#tOY%ZYZ&cZr%Zrs&}st%Ztu$:fuw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$:f![!^%Z!^!_*g!_!c%Z!c!}$:f!}#O%Z#O#P&c#P#R%Z#R#S$:f#S#T%Z#T#o$:f#o#p*g#p$g%Z$g;'S$:f;'S;=`$<f<%lO$:f+d$<iP;=`<%l$:f07[$<oP;=`<%l$8b#Jf$<{X!_#Hb(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g,#x$=sa(y+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p#q$+e#q;'S%Z;'S;=`+a<%lO%Z)>v$?V_!^(CdvBr$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z?O$@a_!q7`$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$Aq|$i&j(Wp(Z!b'|0/l$]#t(T,2j(e$I[OX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr07[$D|k$i&j(Wp(Z!b'}0/l$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr",
        tokenizers: [Cs, As, zs, ls, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, Zs, new ws("$S~RRtu[#O#Pg#S#T#|~_P#o#pb~gOx~~jVO#i!P#i#j!U#j#l!P#l#m!q#m;'S!P;'S;=`#v<%lO!P~!UO!U~~!XS!Q![!e!c!i!e#T#Z!e#o#p#Z~!hR!Q![!q!c!i!q#T#Z!q~!tR!Q![!}!c!i!}#T#Z!}~#QR!Q![!P!c!i!P#T#Z!P~#^R!Q![#g!c!i#g#T#Z#g~#jS!Q![#g!c!i#g#T#Z#g#q#r!P~#yP;=`<%l!P~$RO(c~~", 141, 340), new ws("j~RQYZXz{^~^O(Q~~aP!P!Qd~iO(R~~", 25, 323)],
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
          get: ss => ms[ss] || -1
        }, {
          term: 343,
          get: ss => Is[ss] || -1
        }, {
          term: 95,
          get: ss => Qs[ss] || -1
        }],
        tokenPrec: 15201
      });
    var Ps = xs(56088),
      ns = xs(56060),
      Ms = xs(56069),
      ts = xs(56058);
    const hs = [(0, ts.q)("function ${name}(${params}) {\n\t${}\n}", {
        label: "function",
        detail: "definition",
        type: "keyword"
      }), (0, ts.q)("for (let ${index} = 0; ${index} < ${bound}; ${index}++) {\n\t${}\n}", {
        label: "for",
        detail: "loop",
        type: "keyword"
      }), (0, ts.q)("for (let ${name} of ${collection}) {\n\t${}\n}", {
        label: "for",
        detail: "of loop",
        type: "keyword"
      }), (0, ts.q)("do {\n\t${}\n} while (${})", {
        label: "do",
        detail: "loop",
        type: "keyword"
      }), (0, ts.q)("while (${}) {\n\t${}\n}", {
        label: "while",
        detail: "loop",
        type: "keyword"
      }), (0, ts.q)("try {\n\t${}\n} catch (${error}) {\n\t${}\n}", {
        label: "try",
        detail: "/ catch block",
        type: "keyword"
      }), (0, ts.q)("if (${}) {\n\t${}\n}", {
        label: "if",
        detail: "block",
        type: "keyword"
      }), (0, ts.q)("if (${}) {\n\t${}\n} else {\n\t${}\n}", {
        label: "if",
        detail: "/ else block",
        type: "keyword"
      }), (0, ts.q)("class ${name} {\n\tconstructor(${params}) {\n\t\t${}\n\t}\n}", {
        label: "class",
        detail: "definition",
        type: "keyword"
      }), (0, ts.q)('import {${names}} from "${module}"\n${}', {
        label: "import",
        detail: "named",
        type: "keyword"
      }), (0, ts.q)('import ${name} from "${module}"\n${}', {
        label: "import",
        detail: "default",
        type: "keyword"
      })],
      Ds = hs.concat([(0, ts.q)("interface ${name} {\n\t${}\n}", {
        label: "interface",
        detail: "definition",
        type: "keyword"
      }), (0, ts.q)("type ${name} = ${type}", {
        label: "type",
        detail: "definition",
        type: "keyword"
      }), (0, ts.q)("enum ${name} {\n\t${}\n}", {
        label: "enum",
        detail: "definition",
        type: "keyword"
      })]),
      sj = new fs.o,
      jj = new Set(["Script", "Block", "FunctionExpression", "FunctionDeclaration", "ArrowFunction", "MethodDeclaration", "ForStatement"]);

    function dj(ss) {
      return (ds, xs) => {
        let fs = ds.node.getChild("VariableDefinition");
        return fs && xs(fs, ss), !0
      }
    }
    const xj = ["FunctionDeclaration"],
      fj = {
        FunctionDeclaration: dj("function"),
        ClassDeclaration: dj("class"),
        ClassExpression: () => !0,
        EnumDeclaration: dj("constant"),
        TypeAliasDeclaration: dj("type"),
        NamespaceDeclaration: dj("namespace"),
        VariableDefinition(ss, ds) {
          ss.matchContext(xj) || ds(ss, "variable")
        },
        TypeDefinition(ss, ds) {
          ds(ss, "type")
        },
        __proto__: null
      };

    function Jj(ss, ds) {
      let xs = sj.get(ds);
      if (xs) return xs;
      let Bs = [],
        Gs = !0;

      function Ys(ds, xs) {
        let fs = ss.sliceString(ds.from, ds.to);
        Bs.push({
          label: fs,
          type: xs
        })
      }
      return ds.cursor(fs.e.IncludeAnonymous).iterate((ds => {
        if (Gs) Gs = !1;
        else if (ds.name) {
          let ss = fj[ds.name];
          if (ss && ss(ds, Ys) || jj.has(ds.name)) return !1
        } else if (ds.to - ds.from > 8192) {
          for (let xs of Jj(ss, ds.node)) Bs.push(xs);
          return !1
        }
      })), sj.set(ds, Bs), Bs
    }
    const Bj = /^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/,
      Gj = ["TemplateString", "String", "RegExp", "LineComment", "BlockComment", "VariableDefinition", "TypeDefinition", "Label", "PropertyDefinition", "PropertyName", "PrivatePropertyDefinition", "PrivatePropertyName", "JSXText", "JSXAttributeValue", "JSXOpenTag", "JSXCloseTag", "JSXSelfClosingTag", ".", "?."];

    function Yj(ss) {
      let ds = (0, Ps.pb)(ss.state).resolveInner(ss.pos, -1);
      if (Gj.indexOf(ds.name) > -1) return null;
      let xs = "VariableName" == ds.name || ds.to - ds.from < 20 && Bj.test(ss.state.sliceDoc(ds.from, ds.to));
      if (!xs && !ss.explicit) return null;
      let fs = [];
      for (let Bs = ds; Bs; Bs = Bs.parent) jj.has(Bs.name) && (fs = fs.concat(Jj(ss.state.doc, Bs)));
      return {
        options: fs,
        from: xs ? ds.from : ss.pos,
        validFor: Bj
      }
    }
    const Xj = Ps.i.define({
        name: "javascript",
        parser: ks.configure({
          props: [Ps.V.add({
            IfStatement: (0, Ps.o)({
              except: /^\s*({|else\b)/
            }),
            TryStatement: (0, Ps.o)({
              except: /^\s*({|catch\b|finally\b)/
            }),
            LabeledStatement: Ps.A,
            SwitchBody: ss => {
              let ds = ss.textAfter,
                xs = /^\s*\}/.test(ds),
                fs = /^\s*(case|default)\b/.test(ds);
              return ss.baseIndent + (xs ? 0 : fs ? 1 : 2) * ss.unit
            },
            Block: (0, Ps.y)({
              closing: "}"
            }),
            ArrowFunction: ss => ss.baseIndent + ss.unit,
            "TemplateString BlockComment": () => null,
            "Statement Property": (0, Ps.o)({
              except: /^\s*{/
            }),
            JSXElement(ss) {
              let ds = /^\s*<\//.test(ss.textAfter);
              return ss.lineIndent(ss.node.from) + (ds ? 0 : ss.unit)
            },
            JSXEscape(ss) {
              let ds = /\s*\}/.test(ss.textAfter);
              return ss.lineIndent(ss.node.from) + (ds ? 0 : ss.unit)
            },
            "JSXOpenTag JSXSelfClosingTag": ss => ss.column(ss.node.from) + ss.unit
          }), Ps.M.add({
            "Block ClassBody SwitchBody EnumBody ObjectExpression ArrayExpression ObjectType": Ps.G,
            BlockComment: ss => ({
              from: ss.from + 2,
              to: ss.to - 2
            }),
            JSXElement(ss) {
              let ds = ss.firstChild;
              if (!ds || "JSXSelfClosingTag" == ds.name) return null;
              let xs = ss.lastChild;
              return {
                from: ds.to,
                to: xs.type.isError ? ss.to : xs.from
              }
            },
            "JSXSelfClosingTag JSXOpenTag"(ss) {
              var ds;
              let xs = null === (ds = ss.firstChild) || void 0 === ds ? void 0 : ds.nextSibling,
                fs = ss.lastChild;
              return !xs || xs.type.isError ? null : {
                from: xs.to,
                to: fs.type.isError ? ss.to : fs.from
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
      rj = {
        test: ss => /^JSX/.test(ss.name),
        facet: (0, Ps.u)({
          commentTokens: {
            block: {
              open: "{/*",
              close: "*/}"
            }
          }
        })
      },
      Ej = Xj.configure({
        dialect: "ts"
      }, "typescript"),
      qj = Xj.configure({
        dialect: "jsx",
        props: [Ps.gb.add((ss => ss.isTop ? [rj] : void 0))]
      }),
      Nj = Xj.configure({
        dialect: "jsx ts",
        props: [Ps.gb.add((ss => ss.isTop ? [rj] : void 0))]
      }, "typescript");
    let Kj = ss => ({
      label: ss,
      type: "keyword"
    });
    const wj = "break case const continue default delete export extends false finally in instanceof let new return static super switch this throw true typeof var yield".split(" ").map(Kj),
      Lj = wj.concat(["declare", "implements", "private", "protected", "public"].map(Kj));

    function Vj() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        ds = ss.jsx ? ss.typescript ? Nj : qj : ss.typescript ? Ej : Xj,
        xs = ss.typescript ? Ds.concat(Lj) : hs.concat(wj);
      return new Ps.l(ds, [Xj.data.of({
        autocomplete: (0, ts.p)(Gj, (0, ts.k)(xs))
      }), Xj.data.of({
        autocomplete: Yj
      }), ss.jsx ? Oj : []])
    }

    function Fj(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ss.length;
      for (let fs = null === ds || void 0 === ds ? void 0 : ds.firstChild; fs; fs = fs.nextSibling)
        if ("JSXIdentifier" == fs.name || "JSXBuiltin" == fs.name || "JSXNamespacedName" == fs.name || "JSXMemberExpression" == fs.name) return ss.sliceString(fs.from, Math.min(fs.to, xs));
      return ""
    }
    const ij = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      Oj = Ms.j.inputHandler.of(((ss, ds, xs, fs, Bs) => {
        if ((ij ? ss.composing : ss.compositionStarted) || ss.state.readOnly || ds != xs || ">" != fs && "/" != fs || !Xj.isActiveAt(ss.state, ds, -1)) return !1;
        let Gs = Bs(),
          {
            state: Ys
          } = Gs,
          Xs = Ys.changeByRange((ss => {
            var ds;
            let xs, {
                head: Bs
              } = ss,
              Gs = (0, Ps.pb)(Ys).resolveInner(Bs - 1, -1);
            if ("JSXStartTag" == Gs.name && (Gs = Gs.parent), Ys.doc.sliceString(Bs - 1, Bs) != fs || "JSXAttributeValue" == Gs.name && Gs.to > Bs);
            else {
              if (">" == fs && "JSXFragmentTag" == Gs.name) return {
                range: ss,
                changes: {
                  from: Bs,
                  insert: "</>"
                }
              };
              if ("/" == fs && "JSXStartCloseTag" == Gs.name) {
                let ss = Gs.parent,
                  fs = ss.parent;
                if (fs && ss.from == Bs - 2 && ((xs = Fj(Ys.doc, fs.firstChild, Bs)) || "JSXFragmentTag" == (null === (ds = fs.firstChild) || void 0 === ds ? void 0 : ds.name))) {
                  let ss = `${xs}>`;
                  return {
                    range: ns.j.cursor(Bs + ss.length, -1),
                    changes: {
                      from: Bs,
                      insert: ss
                    }
                  }
                }
              } else if (">" == fs) {
                let ds = function(ss) {
                  for (;;) {
                    if ("JSXOpenTag" == ss.name || "JSXSelfClosingTag" == ss.name || "JSXFragmentTag" == ss.name) return ss;
                    if ("JSXEscape" == ss.name || !ss.parent) return null;
                    ss = ss.parent
                  }
                }(Gs);
                if (ds && "JSXOpenTag" == ds.name && !/^\/?>|^<\//.test(Ys.doc.sliceString(Bs, Bs + 2)) && (xs = Fj(Ys.doc, ds, Bs))) return {
                  range: ss,
                  changes: {
                    from: Bs,
                    insert: `</${xs}>`
                  }
                }
              }
            }
            return {
              range: ss
            }
          }));
        return !Xs.changes.empty && (ss.dispatch([Gs, Ys.update(Xs, {
          userEvent: "input.complete",
          scrollIntoView: !0
        })]), !0)
      }))
  },
  56088: (ss, ds, xs) => {
    xs.d(ds, {
      A: () => Qs,
      C: () => Oj,
      G: () => hs,
      K: () => Ej,
      M: () => ts,
      O: () => is,
      Q: () => Us,
      T: () => ys,
      V: () => Cs,
      X: () => ns,
      _: () => Ts,
      ab: () => vs,
      cb: () => Ij,
      d: () => uj,
      g: () => Zs,
      gb: () => Ns,
      i: () => Ls,
      jb: () => Sj,
      l: () => cs,
      m: () => aj,
      mb: () => Fs,
      o: () => ks,
      pb: () => Vs,
      r: () => cj,
      u: () => qs,
      y: () => ms
    });
    var fs, Bs = xs(56090),
      Gs = xs(56060),
      Ys = xs(56069),
      Xs = xs(56097),
      rs = xs(56076);
    const Es = new Bs.h;

    function qs(ss) {
      return Gs.r.define({
        combine: ss ? ds => ds.concat(ss) : void 0
      })
    }
    const Ns = new Bs.h;
    class Ks {
      constructor(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this.data = ss, this.name = fs, Gs.n.prototype.hasOwnProperty("tree") || Object.defineProperty(Gs.n.prototype, "tree", {
          get() {
            return Vs(this)
          }
        }), this.parser = ds, this.extension = [Ws.of(this), Gs.n.languageData.of(((ss, ds, xs) => {
          let fs = ws(ss, ds, xs),
            Bs = fs.type.prop(Es);
          if (!Bs) return [];
          let Gs = ss.facet(Bs),
            Ys = fs.type.prop(Ns);
          if (Ys) {
            let Bs = fs.resolve(ds - fs.from, xs);
            for (let ds of Ys)
              if (ds.test(Bs, ss)) {
                let xs = ss.facet(ds.facet);
                return "replace" == ds.type ? xs : xs.concat(Gs)
              }
          }
          return Gs
        }))].concat(xs)
      }
      isActiveAt(ss, ds) {
        return ws(ss, ds, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1).type.prop(Es) == this.data
      }
      findRegions(ss) {
        let ds = ss.facet(Ws);
        if ((null === ds || void 0 === ds ? void 0 : ds.data) == this.data) return [{
          from: 0,
          to: ss.doc.length
        }];
        if (!ds || !ds.allowsNesting) return [];
        let xs = [],
          fs = (ss, ds) => {
            if (ss.prop(Es) == this.data) return void xs.push({
              from: ds,
              to: ds + ss.length
            });
            let Gs = ss.prop(Bs.h.mounted);
            if (Gs) {
              if (Gs.tree.prop(Es) == this.data) {
                if (Gs.overlay)
                  for (let ss of Gs.overlay) xs.push({
                    from: ss.from + ds,
                    to: ss.to + ds
                  });
                else xs.push({
                  from: ds,
                  to: ds + ss.length
                });
                return
              }
              if (Gs.overlay) {
                let ss = xs.length;
                if (fs(Gs.tree, Gs.overlay[0].from + ds), xs.length > ss) return
              }
            }
            for (let xs = 0; xs < ss.children.length; xs++) {
              let Gs = ss.children[xs];
              Gs instanceof Bs.u && fs(Gs, ss.positions[xs] + ds)
            }
          };
        return fs(Vs(ss), 0), xs
      }
      get allowsNesting() {
        return !0
      }
    }

    function ws(ss, ds, xs) {
      let fs = ss.facet(Ws),
        Gs = Vs(ss).topNode;
      if (!fs || fs.allowsNesting)
        for (let Ys = Gs; Ys; Ys = Ys.enter(ds, xs, Bs.e.ExcludeBuffers | Bs.e.EnterBracketed)) Ys.type.isTop && (Gs = Ys);
      return Gs
    }
    Ks.setState = Gs.F.define();
    class Ls extends Ks {
      constructor(ss, ds, xs) {
        super(ss, ds, [], xs), this.parser = ds
      }
      static define(ss) {
        let ds = qs(ss.languageData);
        return new Ls(ds, ss.parser.configure({
          props: [Es.add((ss => ss.isTop ? ds : void 0))]
        }), ss.name)
      }
      configure(ss, ds) {
        return new Ls(this.data, this.parser.configure(ss), ds || this.name)
      }
      get allowsNesting() {
        return this.parser.hasWrappers()
      }
    }

    function Vs(ss) {
      let ds = ss.field(Ks.state, !1);
      return ds ? ds.tree : Bs.u.empty
    }

    function Fs(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss.doc.length;
      var xs;
      return (null === (xs = ss.field(Ks.state, !1)) || void 0 === xs ? void 0 : xs.context.isDone(ds)) || !1
    }

    function is(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss.viewport.to,
        xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        fs = function(ss, ds) {
          let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
          var fs;
          let Bs = null === (fs = ss.field(Ks.state, !1)) || void 0 === fs ? void 0 : fs.context;
          if (!Bs) return null;
          let Gs = Bs.viewport;
          Bs.updateViewport({
            from: 0,
            to: ds
          });
          let Ys = Bs.isDone(ds) || Bs.work(xs, ds) ? Bs.tree : null;
          return Bs.updateViewport(Gs), Ys
        }(ss.state, ds, xs);
      return fs != Vs(ss.state) && ss.dispatch({}), !!fs
    }
    class Os {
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
      read(ss, ds) {
        let xs = this.cursorPos - this.string.length;
        return ss < xs || ds >= this.cursorPos ? this.doc.sliceString(ss, ds) : this.string.slice(ss - xs, ds - xs)
      }
    }
    let ps = null;
    class us {
      constructor(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          fs = arguments.length > 3 ? arguments[3] : void 0,
          Bs = arguments.length > 4 ? arguments[4] : void 0,
          Gs = arguments.length > 5 ? arguments[5] : void 0,
          Ys = arguments.length > 6 ? arguments[6] : void 0,
          Xs = arguments.length > 7 ? arguments[7] : void 0;
        this.parser = ss, this.state = ds, this.fragments = xs, this.tree = fs, this.treeLen = Bs, this.viewport = Gs, this.skipped = Ys, this.scheduleOn = Xs, this.parse = null, this.tempSkipped = []
      }
      static create(ss, ds, xs) {
        return new us(ss, ds, [], Bs.u.empty, 0, xs, [], null)
      }
      startParse() {
        return this.parser.startParse(new Os(this.state.doc), this.fragments)
      }
      work(ss, ds) {
        return null != ds && ds >= this.state.doc.length && (ds = void 0), this.tree != Bs.u.empty && this.isDone(null !== ds && void 0 !== ds ? ds : this.state.doc.length) ? (this.takeTree(), !0) : this.withContext((() => {
          var xs;
          if ("number" == typeof ss) {
            let ds = Date.now() + ss;
            ss = () => Date.now() > ds
          }
          for (this.parse || (this.parse = this.startParse()), null != ds && (null == this.parse.stoppedAt || this.parse.stoppedAt > ds) && ds < this.state.doc.length && this.parse.stopAt(ds);;) {
            let fs = this.parse.advance();
            if (fs) {
              if (this.fragments = this.withoutTempSkipped(Bs.r.addTree(fs, this.fragments, null != this.parse.stoppedAt)), this.treeLen = null !== (xs = this.parse.stoppedAt) && void 0 !== xs ? xs : this.state.doc.length, this.tree = fs, this.parse = null, !(this.treeLen < (null !== ds && void 0 !== ds ? ds : this.state.doc.length))) return !0;
              this.parse = this.startParse()
            }
            if (ss()) return !1
          }
        }))
      }
      takeTree() {
        let ss, ds;
        this.parse && (ss = this.parse.parsedPos) >= this.treeLen && ((null == this.parse.stoppedAt || this.parse.stoppedAt > ss) && this.parse.stopAt(ss), this.withContext((() => {
          for (; !(ds = this.parse.advance()););
        })), this.treeLen = ss, this.tree = ds, this.fragments = this.withoutTempSkipped(Bs.r.addTree(this.tree, this.fragments, !0)), this.parse = null)
      }
      withContext(ss) {
        let ds = ps;
        ps = this;
        try {
          return ss()
        } finally {
          ps = ds
        }
      }
      withoutTempSkipped(ss) {
        for (let ds; ds = this.tempSkipped.pop();) ss = gs(ss, ds.from, ds.to);
        return ss
      }
      changes(ss, ds) {
        let {
          fragments: xs,
          tree: fs,
          treeLen: Gs,
          viewport: Ys,
          skipped: Xs
        } = this;
        if (this.takeTree(), !ss.empty) {
          let ds = [];
          if (ss.iterChangedRanges(((ss, xs, fs, Bs) => ds.push({
              fromA: ss,
              toA: xs,
              fromB: fs,
              toB: Bs
            }))), xs = Bs.r.applyChanges(xs, ds), fs = Bs.u.empty, Gs = 0, Ys = {
              from: ss.mapPos(Ys.from, -1),
              to: ss.mapPos(Ys.to, 1)
            }, this.skipped.length) {
            Xs = [];
            for (let ds of this.skipped) {
              let xs = ss.mapPos(ds.from, 1),
                fs = ss.mapPos(ds.to, -1);
              xs < fs && Xs.push({
                from: xs,
                to: fs
              })
            }
          }
        }
        return new us(this.parser, ds, xs, fs, Gs, Ys, Xs, this.scheduleOn)
      }
      updateViewport(ss) {
        if (this.viewport.from == ss.from && this.viewport.to == ss.to) return !1;
        this.viewport = ss;
        let ds = this.skipped.length;
        for (let xs = 0; xs < this.skipped.length; xs++) {
          let {
            from: ds,
            to: fs
          } = this.skipped[xs];
          ds < ss.to && fs > ss.from && (this.fragments = gs(this.fragments, ds, fs), this.skipped.splice(xs--, 1))
        }
        return !(this.skipped.length >= ds) && (this.reset(), !0)
      }
      reset() {
        this.parse && (this.takeTree(), this.parse = null)
      }
      skipUntilInView(ss, ds) {
        this.skipped.push({
          from: ss,
          to: ds
        })
      }
      static getSkippingParser(ss) {
        return new class extends Bs.p {
          createParse(ds, xs, fs) {
            let Gs = fs[0].from,
              Ys = fs[fs.length - 1].to;
            return {
              parsedPos: Gs,
              advance() {
                let ds = ps;
                if (ds) {
                  for (let ss of fs) ds.tempSkipped.push(ss);
                  ss && (ds.scheduleOn = ds.scheduleOn ? Promise.all([ds.scheduleOn, ss]) : ss)
                }
                return this.parsedPos = Ys, new Bs.u(Bs.m.none, [], [], Ys - Gs)
              },
              stoppedAt: null,
              stopAt() {}
            }
          }
        }
      }
      isDone(ss) {
        ss = Math.min(ss, this.state.doc.length);
        let ds = this.fragments;
        return this.treeLen >= ss && ds.length && 0 == ds[0].from && ds[0].to >= ss
      }
      static get() {
        return ps
      }
    }

    function gs(ss, ds, xs) {
      return Bs.r.applyChanges(ss, [{
        fromA: ds,
        toA: xs,
        fromB: ds,
        toB: xs
      }])
    }
    class es {
      constructor(ss) {
        this.context = ss, this.tree = ss.tree
      }
      apply(ss) {
        if (!ss.docChanged && this.tree == this.context.tree) return this;
        let ds = this.context.changes(ss.changes, ss.state),
          xs = this.context.treeLen == ss.startState.doc.length ? void 0 : Math.max(ss.changes.mapPos(this.context.treeLen), ds.viewport.to);
        return ds.work(20, xs) || ds.takeTree(), new es(ds)
      }
      static init(ss) {
        let ds = Math.min(3e3, ss.doc.length),
          xs = us.create(ss.facet(Ws).parser, ss, {
            from: 0,
            to: ds
          });
        return xs.work(20, ds) || xs.takeTree(), new es(xs)
      }
    }
    Ks.state = Gs.G.define({
      create: es.init,
      update(ss, ds) {
        for (let xs of ds.effects)
          if (xs.is(Ks.setState)) return xs.value;
        return ds.startState.facet(Ws) != ds.state.facet(Ws) ? es.init(ds.state) : ss.apply(ds)
      }
    });
    let Rs = ss => {
      let ds = setTimeout((() => ss()), 500);
      return () => clearTimeout(ds)
    };
    "undefined" != typeof requestIdleCallback && (Rs = ss => {
      let ds = -1,
        xs = setTimeout((() => {
          ds = requestIdleCallback(ss, {
            timeout: 400
          })
        }), 100);
      return () => ds < 0 ? clearTimeout(xs) : cancelIdleCallback(ds)
    });
    const Ss = "undefined" != typeof navigator && (null === (fs = navigator.scheduling) || void 0 === fs ? void 0 : fs.isInputPending) ? () => navigator.scheduling.isInputPending() : null,
      bs = Ys.o.fromClass(class {
        constructor(ss) {
          this.view = ss, this.working = null, this.workScheduled = 0, this.chunkEnd = -1, this.chunkBudget = -1, this.work = this.work.bind(this), this.scheduleWork()
        }
        update(ss) {
          let ds = this.view.state.field(Ks.state).context;
          (ds.updateViewport(ss.view.viewport) || this.view.viewport.to > ds.treeLen) && this.scheduleWork(), (ss.docChanged || ss.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()), this.checkAsyncSchedule(ds)
        }
        scheduleWork() {
          if (this.working) return;
          let {
            state: ss
          } = this.view, ds = ss.field(Ks.state);
          ds.tree == ds.context.tree && ds.context.isDone(ss.doc.length) || (this.working = Rs(this.work))
        }
        work(ss) {
          this.working = null;
          let ds = Date.now();
          if (this.chunkEnd < ds && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = ds + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0) return;
          let {
            state: xs,
            viewport: {
              to: fs
            }
          } = this.view, Bs = xs.field(Ks.state);
          if (Bs.tree == Bs.context.tree && Bs.context.isDone(fs + 1e5)) return;
          let Gs = Date.now() + Math.min(this.chunkBudget, 100, ss && !Ss ? Math.max(25, ss.timeRemaining() - 5) : 1e9),
            Ys = Bs.context.treeLen < fs && xs.doc.length > fs + 1e3,
            Xs = Bs.context.work((() => Ss && Ss() || Date.now() > Gs), fs + (Ys ? 0 : 1e5));
          this.chunkBudget -= Date.now() - ds, (Xs || this.chunkBudget <= 0) && (Bs.context.takeTree(), this.view.dispatch({
            effects: Ks.setState.of(new es(Bs.context))
          })), this.chunkBudget > 0 && (!Xs || Ys) && this.scheduleWork(), this.checkAsyncSchedule(Bs.context)
        }
        checkAsyncSchedule(ss) {
          ss.scheduleOn && (this.workScheduled++, ss.scheduleOn.then((() => this.scheduleWork())).catch((ss => (0, Ys.Q)(this.view.state, ss))).then((() => this.workScheduled--)), ss.scheduleOn = null)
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
      Ws = Gs.r.define({
        combine: ss => ss.length ? ss[0] : null,
        enables: ss => [Ks.state, bs, Ys.j.contentAttributes.compute([ss], (ds => {
          let xs = ds.facet(ss);
          return xs && xs.name ? {
            "data-language": xs.name
          } : {}
        }))]
      });
    class cs {
      constructor(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        this.language = ss, this.support = ds, this.extension = [ss, ds]
      }
    }
    const Hs = Gs.r.define(),
      vs = Gs.r.define({
        combine: ss => {
          if (!ss.length) return "  ";
          let ds = ss[0];
          if (!ds || /\S/.test(ds) || Array.from(ds).some((ss => ss != ds[0]))) throw new Error("Invalid indent unit: " + JSON.stringify(ss[0]));
          return ds
        }
      });

    function Us(ss) {
      let ds = ss.facet(vs);
      return 9 == ds.charCodeAt(0) ? ss.tabSize * ds.length : ds.length
    }

    function Ts(ss, ds) {
      let xs = "",
        fs = ss.tabSize,
        Bs = ss.facet(vs)[0];
      if ("\t" == Bs) {
        for (; ds >= fs;) xs += "\t", ds -= fs;
        Bs = " "
      }
      for (let Gs = 0; Gs < ds; Gs++) xs += Bs;
      return xs
    }

    function ys(ss, ds) {
      ss instanceof Gs.n && (ss = new Zs(ss));
      for (let fs of ss.state.facet(Hs)) {
        let xs = fs(ss, ds);
        if (void 0 !== xs) return xs
      }
      let xs = Vs(ss.state);
      return xs.length >= ds ? function(ss, ds, xs) {
        let fs = ds.resolveStack(xs),
          Bs = ds.resolveInner(xs, -1).resolve(xs, 0).enterUnfinishedNodesBefore(xs);
        if (Bs != fs.node) {
          let ss = [];
          for (let ds = Bs; ds && !(ds.from < fs.node.from || ds.to > fs.node.to || ds.from == fs.node.from && ds.type == fs.node.type); ds = ds.parent) ss.push(ds);
          for (let ds = ss.length - 1; ds >= 0; ds--) fs = {
            node: ss[ds],
            next: fs
          }
        }
        return As(fs, ss, xs)
      }(ss, xs, ds) : null
    }
    class Zs {
      constructor(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.state = ss, this.options = ds, this.unit = Us(ss)
      }
      lineAt(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          xs = this.state.doc.lineAt(ss),
          {
            simulateBreak: fs,
            simulateDoubleBreak: Bs
          } = this.options;
        return null != fs && fs >= xs.from && fs <= xs.to ? Bs && fs == ss ? {
          text: "",
          from: ss
        } : (ds < 0 ? fs < ss : fs <= ss) ? {
          text: xs.text.slice(fs - xs.from),
          from: fs
        } : {
          text: xs.text.slice(0, fs - xs.from),
          from: xs.from
        } : xs
      }
      textAfterPos(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        if (this.options.simulateDoubleBreak && ss == this.options.simulateBreak) return "";
        let {
          text: xs,
          from: fs
        } = this.lineAt(ss, ds);
        return xs.slice(ss - fs, Math.min(xs.length, ss + 100 - fs))
      }
      column(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: xs,
            from: fs
          } = this.lineAt(ss, ds),
          Bs = this.countColumn(xs, ss - fs),
          Gs = this.options.overrideIndentation ? this.options.overrideIndentation(fs) : -1;
        return Gs > -1 && (Bs += Gs - this.countColumn(xs, xs.search(/\S|$/))), Bs
      }
      countColumn(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss.length;
        return (0, Gs.U)(ss, this.state.tabSize, ds)
      }
      lineIndent(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: xs,
            from: fs
          } = this.lineAt(ss, ds),
          Bs = this.options.overrideIndentation;
        if (Bs) {
          let ss = Bs(fs);
          if (ss > -1) return ss
        }
        return this.countColumn(xs, xs.search(/\S|$/))
      }
      get simulatedBreak() {
        return this.options.simulateBreak || null
      }
    }
    const Cs = new Bs.h;

    function As(ss, ds, xs) {
      for (let fs = ss; fs; fs = fs.next) {
        let ss = zs(fs.node);
        if (ss) return ss(ls.create(ds, xs, fs))
      }
      return 0
    }

    function zs(ss) {
      let ds = ss.type.prop(Cs);
      if (ds) return ds;
      let xs, fs = ss.firstChild;
      if (fs && (xs = fs.type.prop(Bs.h.closedBy))) {
        let ds = ss.lastChild,
          fs = ds && xs.indexOf(ds.name) > -1;
        return ss => Is(ss, !0, 1, void 0, fs && ! function(ss) {
          return ss.pos == ss.options.simulateBreak && ss.options.simulateDoubleBreak
        }(ss) ? ds.from : void 0)
      }
      return null == ss.parent ? as : null
    }

    function as() {
      return 0
    }
    class ls extends Zs {
      constructor(ss, ds, xs) {
        super(ss.state, ss.options), this.base = ss, this.pos = ds, this.context = xs
      }
      get node() {
        return this.context.node
      }
      static create(ss, ds, xs) {
        return new ls(ss, ds, xs)
      }
      get textAfter() {
        return this.textAfterPos(this.pos)
      }
      get baseIndent() {
        return this.baseIndentFor(this.node)
      }
      baseIndentFor(ss) {
        let ds = this.state.doc.lineAt(ss.from);
        for (;;) {
          let xs = ss.resolve(ds.from);
          for (; xs.parent && xs.parent.from == xs.from;) xs = xs.parent;
          if (os(xs, ss)) break;
          ds = this.state.doc.lineAt(xs.from)
        }
        return this.lineIndent(ds.from)
      }
      continue () {
        return As(this.context.next, this.base, this.pos)
      }
    }

    function os(ss, ds) {
      for (let xs = ds; xs; xs = xs.parent)
        if (ss == xs) return !0;
      return !1
    }

    function ms(ss) {
      let {
        closing: ds,
        align: xs = !0,
        units: fs = 1
      } = ss;
      return ss => Is(ss, xs, fs, ds)
    }

    function Is(ss, ds, xs, fs, Bs) {
      let Gs = ss.textAfter,
        Ys = Gs.match(/^\s*/)[0].length,
        Xs = fs && Gs.slice(Ys, Ys + fs.length) == fs || Bs == ss.pos + Ys,
        rs = ds ? function(ss) {
          let ds = ss.node,
            xs = ds.childAfter(ds.from),
            fs = ds.lastChild;
          if (!xs) return null;
          let Bs = ss.options.simulateBreak,
            Gs = ss.state.doc.lineAt(xs.from),
            Ys = null == Bs || Bs <= Gs.from ? Gs.to : Math.min(Gs.to, Bs);
          for (let Xs = xs.to;;) {
            let ss = ds.childAfter(Xs);
            if (!ss || ss == fs) return null;
            if (!ss.type.isSkipped) {
              if (ss.from >= Ys) return null;
              let ds = /^ */.exec(Gs.text.slice(xs.to - Gs.from))[0].length;
              return {
                from: xs.from,
                to: xs.to + ds
              }
            }
            Xs = ss.to
          }
        }(ss) : null;
      return rs ? Xs ? ss.column(rs.from) : ss.column(rs.to) : ss.baseIndent + (Xs ? 0 : ss.unit * xs)
    }
    const Qs = ss => ss.baseIndent;

    function ks() {
      let {
        except: ss,
        units: ds = 1
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return xs => {
        let fs = ss && ss.test(xs.textAfter);
        return xs.baseIndent + (fs ? 0 : ds * xs.unit)
      }
    }
    const Ps = 200;

    function ns() {
      return Gs.n.transactionFilter.of((ss => {
        if (!ss.docChanged || !ss.isUserEvent("input.type") && !ss.isUserEvent("input.complete")) return ss;
        let ds = ss.startState.languageDataAt("indentOnInput", ss.startState.selection.main.head);
        if (!ds.length) return ss;
        let xs = ss.newDoc,
          {
            head: fs
          } = ss.newSelection.main,
          Bs = xs.lineAt(fs);
        if (fs > Bs.from + Ps) return ss;
        let Gs = xs.sliceString(Bs.from, fs);
        if (!ds.some((ss => ss.test(Gs)))) return ss;
        let {
          state: Ys
        } = ss, Xs = -1, rs = [];
        for (let {
            head: Es
          }
          of Ys.selection.pL) {
          let ss = Ys.doc.lineAt(Es);
          if (ss.from == Xs) continue;
          Xs = ss.from;
          let ds = ys(Ys, ss.from);
          if (null == ds) continue;
          let xs = /^\s*/.exec(ss.text)[0],
            fs = Ts(Ys, ds);
          xs != fs && rs.push({
            from: ss.from,
            to: ss.from + xs.length,
            insert: fs
          })
        }
        return rs.length ? [ss, {
          changes: rs,
          sequential: !0
        }] : ss
      }))
    }
    const Ms = Gs.r.define(),
      ts = new Bs.h;

    function hs(ss) {
      let ds = ss.firstChild,
        xs = ss.lastChild;
      return ds && ds.to < xs.from ? {
        from: ds.to,
        to: xs.type.isError ? ss.to : xs.from
      } : null
    }

    function Ds(ss) {
      let ds = ss.lastChild;
      return ds && ds.to == ss.to && ds.type.isError
    }

    function sj(ss, ds, xs) {
      for (let fs of ss.facet(Ms)) {
        let Bs = fs(ss, ds, xs);
        if (Bs) return Bs
      }
      return function(ss, ds, xs) {
        let fs = Vs(ss);
        if (fs.length < xs) return null;
        let Bs = null;
        for (let Gs = fs.resolveStack(xs, 1); Gs; Gs = Gs.next) {
          let Ys = Gs.node;
          if (Ys.to <= xs || Ys.from > xs) continue;
          if (Bs && Ys.from < ds) break;
          let Xs = Ys.type.prop(ts);
          if (Xs && (Ys.to < fs.length - 50 || fs.length == ss.doc.length || !Ds(Ys))) {
            let fs = Xs(Ys, ss);
            fs && fs.from <= xs && fs.from >= ds && fs.to > xs && (Bs = fs)
          }
        }
        return Bs
      }(ss, ds, xs)
    }

    function jj(ss, ds) {
      let xs = ds.mapPos(ss.from, 1),
        fs = ds.mapPos(ss.to, -1);
      return xs >= fs ? void 0 : {
        from: xs,
        to: fs
      }
    }
    const dj = Gs.F.define({
        map: jj
      }),
      xj = Gs.F.define({
        map: jj
      });

    function fj(ss) {
      let ds = [];
      for (let {
          head: xs
        }
        of ss.state.selection.pL) ds.some((ss => ss.from <= xs && ss.to >= xs)) || ds.push(ss.lineBlockAt(xs));
      return ds
    }
    const Jj = Gs.G.define({
      create: () => Ys.c.none,
      update(ss, ds) {
        ds.isUserEvent("delete") && ds.changes.iterChangedRanges(((ds, xs) => ss = Bj(ss, ds, xs))), ss = ss.map(ds.changes);
        for (let xs of ds.effects)
          if (xs.is(dj) && !Yj(ss, xs.value.from, xs.value.to)) {
            let {
              preparePlaceholder: fs
            } = ds.state.facet(Nj), Bs = fs ? Ys.c.replace({
              widget: new Vj(fs(ds.state, xs.value))
            }) : Lj;
            ss = ss.update({
              add: [Bs.range(xs.value.from, xs.value.to)]
            })
          } else xs.is(xj) && (ss = ss.update({
            filter: (ss, ds) => xs.value.from != ss || xs.value.to != ds,
            filterFrom: xs.value.from,
            filterTo: xs.value.to
          }));
        return ds.selection && (ss = Bj(ss, ds.selection.main.head)), ss
      },
      provide: ss => Ys.j.Wx.from(ss),
      toJSON(ss, ds) {
        let xs = [];
        return ss.between(0, ds.doc.length, ((ss, ds) => {
          xs.push(ss, ds)
        })), xs
      },
      fromJSON(ss) {
        if (!Array.isArray(ss) || ss.length % 2) throw new RangeError("Invalid JSON for fold state");
        let ds = [];
        for (let xs = 0; xs < ss.length;) {
          let fs = ss[xs++],
            Bs = ss[xs++];
          if ("number" != typeof fs || "number" != typeof Bs) throw new RangeError("Invalid JSON for fold state");
          ds.push(Lj.range(fs, Bs))
        }
        return Ys.c.set(ds, !0)
      }
    });

    function Bj(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ds,
        fs = !1;
      return ss.between(ds, xs, ((ss, Bs) => {
        ss < xs && Bs > ds && (fs = !0)
      })), fs ? ss.update({
        filterFrom: ds,
        filterTo: xs,
        filter: (ss, fs) => ss >= xs || fs <= ds
      }) : ss
    }

    function Gj(ss, ds, xs) {
      var fs;
      let Bs = null;
      return null === (fs = ss.field(Jj, !1)) || void 0 === fs || fs.between(ds, xs, ((ss, ds) => {
        (!Bs || Bs.from > ss) && (Bs = {
          from: ss,
          to: ds
        })
      })), Bs
    }

    function Yj(ss, ds, xs) {
      let fs = !1;
      return ss.between(ds, ds, ((ss, Bs) => {
        ss == ds && Bs == xs && (fs = !0)
      })), fs
    }

    function Xj(ss, ds) {
      return ss.field(Jj, !1) ? ds : ds.concat(Gs.F.appendConfig.of(Kj()))
    }

    function rj(ss, ds) {
      let xs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
        fs = ss.state.doc.lineAt(ds.from).number,
        Bs = ss.state.doc.lineAt(ds.to).number;
      return Ys.j.announce.of(`${ss.state.phrase(xs?"Folded lines":"Unfolded lines")} ${fs} ${ss.state.phrase("to")} ${Bs}.`)
    }
    const Ej = [{
        key: "Ctrl-Shift-[",
        mac: "Cmd-Alt-[",
        run: ss => {
          for (let ds of fj(ss)) {
            let xs = sj(ss.state, ds.from, ds.to);
            if (xs) return ss.dispatch({
              effects: Xj(ss.state, [dj.of(xs), rj(ss, xs)])
            }), !0
          }
          return !1
        }
      }, {
        key: "Ctrl-Shift-]",
        mac: "Cmd-Alt-]",
        run: ss => {
          if (!ss.state.field(Jj, !1)) return !1;
          let ds = [];
          for (let xs of fj(ss)) {
            let fs = Gj(ss.state, xs.from, xs.to);
            fs && ds.push(xj.of(fs), rj(ss, fs, !1))
          }
          return ds.length && ss.dispatch({
            effects: ds
          }), ds.length > 0
        }
      }, {
        key: "Ctrl-Alt-[",
        run: ss => {
          let {
            state: ds
          } = ss, xs = [];
          for (let fs = 0; fs < ds.doc.length;) {
            let Bs = ss.lineBlockAt(fs),
              Gs = sj(ds, Bs.from, Bs.to);
            Gs && xs.push(dj.of(Gs)), fs = (Gs ? ss.lineBlockAt(Gs.to) : Bs).to + 1
          }
          return xs.length && ss.dispatch({
            effects: Xj(ss.state, xs)
          }), !!xs.length
        }
      }, {
        key: "Ctrl-Alt-]",
        run: ss => {
          let ds = ss.state.field(Jj, !1);
          if (!ds || !ds.size) return !1;
          let xs = [];
          return ds.between(0, ss.state.doc.length, ((ss, ds) => {
            xs.push(xj.of({
              from: ss,
              to: ds
            }))
          })), ss.dispatch({
            effects: xs
          }), !0
        }
      }],
      qj = {
        placeholderDOM: null,
        preparePlaceholder: null,
        placeholderText: "\u2026"
      },
      Nj = Gs.r.define({
        combine: ss => (0, Gs.Q)(ss, qj)
      });

    function Kj(ss) {
      let ds = [Jj, pj];
      return ss && ds.push(Nj.of(ss)), ds
    }

    function wj(ss, ds) {
      let {
        state: xs
      } = ss, fs = xs.facet(Nj), Bs = ds => {
        let xs = ss.lineBlockAt(ss.posAtDOM(ds.target)),
          fs = Gj(ss.state, xs.from, xs.to);
        fs && ss.dispatch({
          effects: xj.of(fs)
        }), ds.preventDefault()
      };
      if (fs.placeholderDOM) return fs.placeholderDOM(ss, Bs, ds);
      let Gs = document.createElement("span");
      return Gs.textContent = fs.placeholderText, Gs.setAttribute("aria-label", xs.phrase("folded code")), Gs.title = xs.phrase("unfold"), Gs.className = "cm-foldPlaceholder", Gs.onclick = Bs, Gs
    }
    const Lj = Ys.c.replace({
      widget: new class extends Ys.p {
        toDOM(ss) {
          return wj(ss, null)
        }
      }
    });
    class Vj extends Ys.p {
      constructor(ss) {
        super(), this.value = ss
      }
      eq(ss) {
        return this.value == ss.value
      }
      toDOM(ss) {
        return wj(ss, this.value)
      }
    }
    const Fj = {
      openText: "\u2304",
      closedText: "\u203a",
      markerDOM: null,
      domEventHandlers: {},
      foldingChanged: () => !1
    };
    class ij extends Ys.n {
      constructor(ss, ds) {
        super(), this.config = ss, this.open = ds
      }
      eq(ss) {
        return this.config == ss.config && this.open == ss.open
      }
      toDOM(ss) {
        if (this.config.markerDOM) return this.config.markerDOM(this.open);
        let ds = document.createElement("span");
        return ds.textContent = this.open ? this.config.openText : this.config.closedText, ds.title = ss.state.phrase(this.open ? "Fold line" : "Unfold line"), ds
      }
    }

    function Oj() {
      let ss = {
          ...Fj,
          ...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
        },
        ds = new ij(ss, !0),
        xs = new ij(ss, !1),
        fs = Ys.o.fromClass(class {
          constructor(ss) {
            this.from = ss.viewport.from, this.markers = this.buildMarkers(ss)
          }
          update(ds) {
            (ds.docChanged || ds.viewportChanged || ds.startState.facet(Ws) != ds.state.facet(Ws) || ds.startState.field(Jj, !1) != ds.state.field(Jj, !1) || Vs(ds.startState) != Vs(ds.state) || ss.foldingChanged(ds)) && (this.markers = this.buildMarkers(ds.view))
          }
          buildMarkers(ss) {
            let fs = new Gs.x;
            for (let Bs of ss.viewportLineBlocks) {
              let Gs = Gj(ss.state, Bs.from, Bs.to) ? xs : sj(ss.state, Bs.from, Bs.to) ? ds : null;
              Gs && fs.add(Bs.from, Bs.from, Gs)
            }
            return fs.finish()
          }
        }),
        {
          domEventHandlers: Bs
        } = ss;
      return [fs, (0, Ys.z)({
        class: "cm-foldGutter",
        markers(ss) {
          var ds;
          return (null === (ds = ss.plugin(fs)) || void 0 === ds ? void 0 : ds.markers) || Gs.A.empty
        },
        initialSpacer: () => new ij(ss, !1),
        domEventHandlers: {
          ...Bs,
          click: (ss, ds, xs) => {
            if (Bs.click && Bs.click(ss, ds, xs)) return !0;
            let fs = Gj(ss.state, ds.from, ds.to);
            if (fs) return ss.dispatch({
              effects: xj.of(fs)
            }), !0;
            let Gs = sj(ss.state, ds.from, ds.to);
            return !!Gs && (ss.dispatch({
              effects: dj.of(Gs)
            }), !0)
          }
        }
      }), Kj()]
    }
    const pj = Ys.j.baseTheme({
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
    class uj {
      constructor(ss, ds) {
        let xs;

        function fs(ss) {
          let ds = rs.d.newName();
          return (xs || (xs = Object.create(null)))["." + ds] = ss, ds
        }
        this.specs = ss;
        const Bs = "string" == typeof ds.all ? ds.all : ds.all ? fs(ds.all) : void 0,
          Gs = ds.scope;
        this.scope = Gs instanceof Ks ? ss => ss.prop(Es) == Gs.data : Gs ? ss => ss == Gs : void 0, this.style = (0, Xs.k)(ss.map((ss => ({
          tag: ss.tag,
          class: ss.class || fs(Object.assign({}, ss, {
            tag: null
          }))
        }))), {
          all: Bs
        }).style, this.module = xs ? new rs.d(xs) : null, this.themeType = ds.themeType
      }
      static define(ss, ds) {
        return new uj(ss, ds || {})
      }
    }
    const gj = Gs.r.define(),
      ej = Gs.r.define({
        combine: ss => ss.length ? [ss[0]] : null
      });

    function Rj(ss) {
      let ds = ss.facet(gj);
      return ds.length ? ds : ss.facet(ej)
    }

    function Sj(ss, ds) {
      let xs, fs = [Wj];
      return ss instanceof uj && (ss.module && fs.push(Ys.j.styleModule.of(ss.module)), xs = ss.themeType), (null === ds || void 0 === ds ? void 0 : ds.fallback) ? fs.push(ej.of(ss)) : xs ? fs.push(gj.computeN([Ys.j.darkTheme], (ds => ds.facet(Ys.j.darkTheme) == ("dark" == xs) ? [ss] : []))) : fs.push(gj.of(ss)), fs
    }
    class bj {
      constructor(ss) {
        this.markCache = Object.create(null), this.tree = Vs(ss.state), this.Wx = this.buildDeco(ss, Rj(ss.state)), this.decoratedTo = ss.viewport.to
      }
      update(ss) {
        let ds = Vs(ss.state),
          xs = Rj(ss.state),
          fs = xs != Rj(ss.startState),
          {
            viewport: Bs
          } = ss.view,
          Gs = ss.changes.mapPos(this.decoratedTo, 1);
        ds.length < Bs.to && !fs && ds.type == this.tree.type && Gs >= Bs.to ? (this.Wx = this.Wx.map(ss.changes), this.decoratedTo = Gs) : (ds != this.tree || ss.viewportChanged || fs) && (this.tree = ds, this.Wx = this.buildDeco(ss.view, xs), this.decoratedTo = Bs.to)
      }
      buildDeco(ss, ds) {
        if (!ds || !this.tree.length) return Ys.c.none;
        let xs = new Gs.x;
        for (let {
            from: fs,
            to: Bs
          }
          of ss.hxs)(0, Xs.e)(this.tree, ds, ((ss, ds, fs) => {
          xs.add(ss, ds, this.markCache[fs] || (this.markCache[fs] = Ys.c.mark({
            class: fs
          })))
        }), fs, Bs);
        return xs.finish()
      }
    }
    const Wj = Gs.w.high(Ys.o.fromClass(bj, {
        Wx: ss => ss.Wx
      })),
      cj = uj.define([{
        tag: Xs.o.meta,
        color: "#404740"
      }, {
        tag: Xs.o.link,
        textDecoration: "underline"
      }, {
        tag: Xs.o.heading,
        textDecoration: "underline",
        fontWeight: "bold"
      }, {
        tag: Xs.o.emphasis,
        fontStyle: "italic"
      }, {
        tag: Xs.o.strong,
        fontWeight: "bold"
      }, {
        tag: Xs.o.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: Xs.o.keyword,
        color: "#708"
      }, {
        tag: [Xs.o.atom, Xs.o.bool, Xs.o.url, Xs.o.contentSeparator, Xs.o.labelName],
        color: "#219"
      }, {
        tag: [Xs.o.literal, Xs.o.inserted],
        color: "#164"
      }, {
        tag: [Xs.o.string, Xs.o.deleted],
        color: "#a11"
      }, {
        tag: [Xs.o.regexp, Xs.o.escape, Xs.o.special(Xs.o.string)],
        color: "#e40"
      }, {
        tag: Xs.o.definition(Xs.o.variableName),
        color: "#00f"
      }, {
        tag: Xs.o.local(Xs.o.variableName),
        color: "#30a"
      }, {
        tag: [Xs.o.typeName, Xs.o.namespace],
        color: "#085"
      }, {
        tag: Xs.o.className,
        color: "#167"
      }, {
        tag: [Xs.o.special(Xs.o.variableName), Xs.o.macroName],
        color: "#256"
      }, {
        tag: Xs.o.definition(Xs.o.propertyName),
        color: "#00c"
      }, {
        tag: Xs.o.comment,
        color: "#940"
      }, {
        tag: Xs.o.invalid,
        color: "#f00"
      }]),
      Hj = Ys.j.baseTheme({
        "&.cm-focused .cm-matchingBracket": {
          backgroundColor: "#328c8252"
        },
        "&.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#bb555544"
        }
      }),
      vj = 1e4,
      Uj = "()[]{}",
      Tj = Gs.r.define({
        combine: ss => (0, Gs.Q)(ss, {
          afterCursor: !0,
          brackets: Uj,
          maxScanDistance: vj,
          renderMatch: Cj
        })
      }),
      yj = Ys.c.mark({
        class: "cm-matchingBracket"
      }),
      Zj = Ys.c.mark({
        class: "cm-nonmatchingBracket"
      });

    function Cj(ss) {
      let ds = [],
        xs = ss.matched ? yj : Zj;
      return ds.push(xs.range(ss.start.from, ss.start.to)), ss.end && ds.push(xs.range(ss.end.from, ss.end.to)), ds
    }

    function Aj(ss) {
      let ds = [],
        xs = ss.facet(Tj);
      for (let fs of ss.selection.pL) {
        if (!fs.empty) continue;
        let Bs = Ij(ss, fs.head, -1, xs) || fs.head > 0 && Ij(ss, fs.head - 1, 1, xs) || xs.afterCursor && (Ij(ss, fs.head, 1, xs) || fs.head < ss.doc.length && Ij(ss, fs.head + 1, -1, xs));
        Bs && (ds = ds.concat(xs.renderMatch(Bs, ss)))
      }
      return Ys.c.set(ds, !0)
    }
    const zj = [Ys.o.fromClass(class {
      constructor(ss) {
        this.paused = !1, this.Wx = Aj(ss.state)
      }
      update(ss) {
        (ss.docChanged || ss.selectionSet || this.paused) && (ss.view.composing ? (this.Wx = this.Wx.map(ss.changes), this.paused = !0) : (this.Wx = Aj(ss.state), this.paused = !1))
      }
    }, {
      Wx: ss => ss.Wx
    }), Hj];

    function aj() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Tj.of(ss), zj]
    }
    const lj = new Bs.h;

    function oj(ss, ds, xs) {
      let fs = ss.prop(ds < 0 ? Bs.h.openedBy : Bs.h.closedBy);
      if (fs) return fs;
      if (1 == ss.name.length) {
        let fs = xs.indexOf(ss.name);
        if (fs > -1 && fs % 2 == (ds < 0 ? 1 : 0)) return [xs[fs + ds]]
      }
      return null
    }

    function mj(ss) {
      let ds = ss.type.prop(lj);
      return ds ? ds(ss.node) : ss
    }

    function Ij(ss, ds, xs) {
      let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        Bs = fs.maxScanDistance || vj,
        Gs = fs.brackets || Uj,
        Ys = Vs(ss),
        Xs = Ys.resolveInner(ds, xs);
      for (let rs = Xs; rs; rs = rs.parent) {
        let fs = oj(rs.type, xs, Gs);
        if (fs && rs.from < rs.to) {
          let Bs = mj(rs);
          if (Bs && (xs > 0 ? ds >= Bs.from && ds < Bs.to : ds > Bs.from && ds <= Bs.to)) return Qj(ss, ds, xs, rs, Bs, fs, Gs)
        }
      }
      return function(ss, ds, xs, fs, Bs, Gs, Ys) {
        if (xs < 0 ? !ds : ds == ss.doc.length) return null;
        let Xs = xs < 0 ? ss.sliceDoc(ds - 1, ds) : ss.sliceDoc(ds, ds + 1),
          rs = Ys.indexOf(Xs);
        if (rs < 0 || rs % 2 == 0 != xs > 0) return null;
        let Es = {
            from: xs < 0 ? ds - 1 : ds,
            to: xs > 0 ? ds + 1 : ds
          },
          qs = ss.doc.iterRange(ds, xs > 0 ? ss.doc.length : 0),
          Ns = 0;
        for (let Ks = 0; !qs.next().done && Ks <= Gs;) {
          let ss = qs.value;
          xs < 0 && (Ks += ss.length);
          let Gs = ds + Ks * xs;
          for (let ds = xs > 0 ? 0 : ss.length - 1, Xs = xs > 0 ? ss.length : -1; ds != Xs; ds += xs) {
            let Xs = Ys.indexOf(ss[ds]);
            if (!(Xs < 0 || fs.resolveInner(Gs + ds, 1).type != Bs))
              if (Xs % 2 == 0 == xs > 0) Ns++;
              else {
                if (1 == Ns) return {
                  start: Es,
                  end: {
                    from: Gs + ds,
                    to: Gs + ds + 1
                  },
                  matched: Xs >> 1 == rs >> 1
                };
                Ns--
              }
          }
          xs > 0 && (Ks += ss.length)
        }
        return qs.done ? {
          start: Es,
          matched: !1
        } : null
      }(ss, ds, xs, Ys, Xs.type, Bs, Gs)
    }

    function Qj(ss, ds, xs, fs, Bs, Gs, Ys) {
      let Xs = fs.parent,
        rs = {
          from: Bs.from,
          to: Bs.to
        },
        Es = 0,
        qs = null === Xs || void 0 === Xs ? void 0 : Xs.cursor();
      if (qs && (xs < 0 ? qs.childBefore(fs.from) : qs.childAfter(fs.to)))
        do {
          if (xs < 0 ? qs.to <= fs.from : qs.from >= fs.to) {
            if (0 == Es && Gs.indexOf(qs.type.name) > -1 && qs.from < qs.to) {
              let ss = mj(qs);
              return {
                start: rs,
                end: ss ? {
                  from: ss.from,
                  to: ss.to
                } : void 0,
                matched: !0
              }
            }
            if (oj(qs.type, xs, Ys)) Es++;
            else if (oj(qs.type, -xs, Ys)) {
              if (0 == Es) {
                let ss = mj(qs);
                return {
                  start: rs,
                  end: ss && ss.from < ss.to ? {
                    from: ss.from,
                    to: ss.to
                  } : void 0,
                  matched: !1
                }
              }
              Es--
            }
          }
        } while (xs < 0 ? qs.prevSibling() : qs.nextSibling());
      return {
        start: rs,
        matched: !1
      }
    }
    const kj = Object.create(null),
      Pj = [Bs.m.none],
      nj = [],
      Mj = Object.create(null),
      tj = Object.create(null);
    for (let [sd, jd] of [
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
      ]) tj[sd] = Dj(kj, jd);

    function hj(ss, ds) {
      nj.indexOf(ss) > -1 || (nj.push(ss), console.warn(ds))
    }

    function Dj(ss, ds) {
      let xs = [];
      for (let Bs of ds.split(" ")) {
        let ds = [];
        for (let xs of Bs.split(".")) {
          let fs = ss[xs] || Xs.o[xs];
          fs ? "function" == typeof fs ? ds.length ? ds = ds.map(fs) : hj(xs, `Modifier ${xs} used at start of tag`) : ds.length ? hj(xs, `Tag ${xs} used as modifier`) : ds = Array.isArray(fs) ? fs : [fs] : hj(xs, `Unknown highlighting tag ${xs}`)
        }
        for (let ss of ds) xs.push(ss)
      }
      if (!xs.length) return 0;
      let fs = ds.replace(/ /g, "_"),
        Gs = fs + " " + xs.map((ss => ss.id)),
        Ys = Mj[Gs];
      if (Ys) return Ys.id;
      let rs = Mj[Gs] = Bs.m.define({
        id: Pj.length,
        name: fs,
        props: [(0, Xs.i)({
          [fs]: xs
        })]
      });
      return Pj.push(rs), rs.id
    }
    Ys.f.RTL, Ys.f.LTR
  },
  56118: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => ps,
      c: () => Rs
    });
    var fs = xs(56069),
      Bs = xs(56060),
      Gs = xs(56080);
    class Ys {
      constructor(ss, ds, xs) {
        this.from = ss, this.to = ds, this.diagnostic = xs
      }
    }
    class Xs {
      constructor(ss, ds, xs) {
        this.diagnostics = ss, this.panel = ds, this.selected = xs
      }
      static init(ss, ds, xs) {
        let Gs = xs.facet(gs).markerFilter;
        Gs && (ss = Gs(ss, xs));
        let Ys = ss.slice().sort(((ss, ds) => ss.from - ds.from || ss.to - ds.to)),
          Es = new Bs.x,
          qs = [],
          Ns = 0,
          Ks = xs.doc.iter(),
          ws = 0,
          Ls = xs.doc.length;
        for (let Bs = 0;;) {
          let ss, ds, xs = Bs == Ys.length ? null : Ys[Bs];
          if (!xs && !qs.length) break;
          if (qs.length) ss = Ns, ds = qs.reduce(((ss, ds) => Math.min(ss, ds.to)), xs && xs.from > ss ? xs.from : 1e8);
          else {
            if (ss = xs.from, ss > Ls) break;
            ds = xs.to, qs.push(xs), Bs++
          }
          for (; Bs < Ys.length;) {
            let xs = Ys[Bs];
            if (xs.from != ss || !(xs.to > xs.from || xs.to == ss)) {
              ds = Math.min(xs.from, ds);
              break
            }
            qs.push(xs), Bs++, ds = Math.min(xs.to, ds)
          }
          ds = Math.min(ds, Ls);
          let Gs = !1;
          if (qs.some((xs => xs.from == ss && (xs.to == ds || ds == Ls))) && (Gs = ss == ds, !Gs && ds - ss < 10)) {
            let xs = ss - (ws + Ks.value.length);
            xs > 0 && (Ks.next(xs), ws = ss);
            for (let fs = ss;;) {
              if (fs >= ds) {
                Gs = !0;
                break
              }
              if (!Ks.lineBreak && ws + Ks.value.length > fs) break;
              fs = ws + Ks.value.length, ws += Ks.value.length, Ks.next()
            }
          }
          let Xs = Zs(qs);
          if (Gs) Es.add(ss, ss, fs.c.widget({
            widget: new Ws(Xs),
            diagnostics: qs.slice()
          }));
          else {
            let xs = qs.reduce(((ss, ds) => ds.markClass ? ss + " " + ds.markClass : ss), "");
            Es.add(ss, ds, fs.c.mark({
              class: "cm-lintRange cm-lintRange-" + Xs + xs,
              diagnostics: qs.slice(),
              inclusiveEnd: qs.some((ss => ss.to > ds))
            }))
          }
          if (Ns = ds, Ns == Ls) break;
          for (let fs = 0; fs < qs.length; fs++) qs[fs].to <= Ns && qs.splice(fs--, 1)
        }
        let Vs = Es.finish();
        return new Xs(Vs, ds, rs(Vs))
      }
    }

    function rs(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        fs = null;
      return ss.between(xs, 1e9, ((ss, xs, Bs) => {
        let {
          spec: Gs
        } = Bs;
        if (!(ds && Gs.diagnostics.indexOf(ds) < 0))
          if (fs) {
            if (Gs.diagnostics.indexOf(fs.diagnostic) < 0) return !1;
            fs = new Ys(fs.from, xs, fs.diagnostic)
          } else fs = new Ys(ss, xs, ds || Gs.diagnostics[0])
      })), fs
    }

    function Es(ss, ds) {
      let xs = ds.pos,
        fs = ds.end || xs,
        Bs = ss.state.facet(gs).hideOn(ss, xs, fs);
      if (null != Bs) return Bs;
      let Gs = ss.startState.doc.lineAt(ds.pos);
      return !(!ss.effects.some((ss => ss.is(Ns))) && !ss.changes.touchesRange(Gs.from, Math.max(Gs.to, fs)))
    }

    function qs(ss, ds) {
      return ss.field(Ls, !1) ? ds : ds.concat(Bs.F.appendConfig.of(Cs))
    }
    const Ns = Bs.F.define(),
      Ks = Bs.F.define(),
      ws = Bs.F.define(),
      Ls = Bs.G.define({
        create: () => new Xs(fs.c.none, null, null),
        update(ss, ds) {
          if (ds.docChanged && ss.diagnostics.size) {
            let xs = ss.diagnostics.map(ds.changes),
              fs = null,
              Bs = ss.panel;
            if (ss.selected) {
              let Bs = ds.changes.mapPos(ss.selected.from, 1);
              fs = rs(xs, ss.selected.diagnostic, Bs) || rs(xs, null, Bs)
            }!xs.size && Bs && ds.state.facet(gs).autoPanel && (Bs = null), ss = new Xs(xs, Bs, fs)
          }
          for (let xs of ds.effects)
            if (xs.is(Ns)) {
              let fs = ds.state.facet(gs).autoPanel ? xs.value.length ? Hs.open : null : ss.panel;
              ss = Xs.init(xs.value, fs, ds.state)
            } else xs.is(Ks) ? ss = new Xs(ss.diagnostics, xs.value ? Hs.open : null, ss.selected) : xs.is(ws) && (ss = new Xs(ss.diagnostics, ss.panel, xs.value));
          return ss
        },
        provide: ss => [fs.gb.from(ss, (ss => ss.panel)), fs.j.Wx.from(ss, (ss => ss.diagnostics))]
      });
    const Vs = fs.c.mark({
      class: "cm-lintRange cm-lintRange-active"
    });

    function Fs(ss, ds, xs) {
      let fs, {
          diagnostics: Bs
        } = ss.state.field(Ls),
        Gs = -1,
        Ys = -1;
      Bs.between(ds - (xs < 0 ? 1 : 0), ds + (xs > 0 ? 1 : 0), ((ss, Bs, Xs) => {
        let {
          spec: rs
        } = Xs;
        if (ds >= ss && ds <= Bs && (ss == Bs || (ds > ss || xs > 0) && (ds < Bs || xs < 0))) return fs = rs.diagnostics, Gs = ss, Ys = Bs, !1
      }));
      let Xs = ss.state.facet(gs).tooltipFilter;
      return fs && Xs && (fs = Xs(fs, ss.state)), fs ? {
        pos: Gs,
        end: Ys,
        above: ss.state.doc.lineAt(Gs).to < Ys,
        create: () => ({
          dom: is(ss, fs)
        })
      } : null
    }

    function is(ss, ds) {
      return (0, Gs.b)("ul", {
        class: "cm-tooltip-lint"
      }, ds.map((ds => bs(ss, ds, !1))))
    }
    const Os = ss => {
        let ds = ss.state.field(Ls, !1);
        return !(!ds || !ds.panel) && (ss.dispatch({
          effects: Ks.of(!1)
        }), !0)
      },
      ps = [{
        key: "Mod-Shift-m",
        run: ss => {
          let ds = ss.state.field(Ls, !1);
          ds && ds.panel || ss.dispatch({
            effects: qs(ss.state, [Ks.of(!0)])
          });
          let xs = (0, fs.v)(ss, Hs.open);
          return xs && xs.dom.querySelector(".cm-panel-lint ul").focus(), !0
        },
        preventDefault: !0
      }, {
        key: "F8",
        run: ss => {
          let ds = ss.state.field(Ls, !1);
          if (!ds) return !1;
          let xs = ss.state.selection.main,
            fs = rs(ds.diagnostics, null, xs.to + 1);
          return !(!fs && (fs = rs(ds.diagnostics, null, 0), !fs || fs.from == xs.from && fs.to == xs.to)) && (ss.dispatch({
            selection: {
              anchor: fs.from,
              head: fs.to
            },
            scrollIntoView: !0
          }), !0)
        }
      }],
      us = fs.o.fromClass(class {
        constructor(ss) {
          this.view = ss, this.timeout = -1, this.set = !0;
          let {
            delay: ds
          } = ss.state.facet(gs);
          this.lintTime = Date.now() + ds, this.run = this.run.bind(this), this.timeout = setTimeout(this.run, ds)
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
              sources: ds
            } = ss.facet(gs);
            ds.length && function(ss, ds, xs) {
              let fs = [],
                Bs = -1;
              for (let Gs of ss) Gs.then((xs => {
                fs.push(xs), clearTimeout(Bs), fs.length == ss.length ? ds(fs) : Bs = setTimeout((() => ds(fs)), 200)
              }), xs)
            }(ds.map((ss => Promise.resolve(ss(this.view)))), (ds => {
              this.view.state.doc == ss.doc && this.view.dispatch(function(ss, ds) {
                return {
                  effects: qs(ss, [Ns.of(ds)])
                }
              }(this.view.state, ds.reduce(((ss, ds) => ss.concat(ds)))))
            }), (ss => {
              (0, fs.Q)(this.view.state, ss)
            }))
          }
        }
        update(ss) {
          let ds = ss.state.facet(gs);
          (ss.docChanged || ds != ss.startState.facet(gs) || ds.needsRefresh && ds.needsRefresh(ss)) && (this.lintTime = Date.now() + ds.delay, this.set || (this.set = !0, this.timeout = setTimeout(this.run, ds.delay)))
        }
        force() {
          this.set && (this.lintTime = Date.now(), this.run())
        }
        destroy() {
          clearTimeout(this.timeout)
        }
      });
    const gs = Bs.r.define({
      combine: ss => ({
        sources: ss.map((ss => ss.source)).filter((ss => null != ss)),
        ...(0, Bs.Q)(ss.map((ss => ss.config)), {
          delay: 750,
          markerFilter: null,
          tooltipFilter: null,
          needsRefresh: null,
          hideOn: () => null
        }, {
          delay: Math.max,
          markerFilter: es,
          tooltipFilter: es,
          needsRefresh: (ss, ds) => ss ? ds ? xs => ss(xs) || ds(xs) : ss : ds,
          hideOn: (ss, ds) => ss ? ds ? (xs, fs, Bs) => ss(xs, fs, Bs) || ds(xs, fs, Bs) : ss : ds,
          autoPanel: (ss, ds) => ss || ds
        })
      })
    });

    function es(ss, ds) {
      return ss ? ds ? (xs, fs) => ds(ss(xs, fs), fs) : ss : ds
    }

    function Rs(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return [gs.of({
        source: ss,
        config: ds
      }), us, Cs]
    }

    function Ss(ss) {
      let ds = [];
      if (ss) ss: for (let {
          name: xs
        }
        of ss) {
        for (let ss = 0; ss < xs.length; ss++) {
          let fs = xs[ss];
          if (/[a-zA-Z]/.test(fs) && !ds.some((ss => ss.toLowerCase() == fs.toLowerCase()))) {
            ds.push(fs);
            continue ss
          }
        }
        ds.push("")
      }
      return ds
    }

    function bs(ss, ds, xs) {
      var fs;
      let Bs = xs ? Ss(ds.actions) : [];
      return (0, Gs.b)("li", {
        class: "cm-diagnostic cm-diagnostic-" + ds.severity
      }, (0, Gs.b)("span", {
        class: "cm-diagnosticText"
      }, ds.renderMessage ? ds.renderMessage(ss) : ds.message), null === (fs = ds.actions) || void 0 === fs ? void 0 : fs.map(((xs, fs) => {
        let Ys = !1,
          Xs = fs => {
            if (fs.preventDefault(), Ys) return;
            Ys = !0;
            let Bs = rs(ss.state.field(Ls).diagnostics, ds);
            Bs && xs.apply(ss, Bs.from, Bs.to)
          },
          {
            name: Es
          } = xs,
          qs = Bs[fs] ? Es.indexOf(Bs[fs]) : -1,
          Ns = qs < 0 ? Es : [Es.slice(0, qs), (0, Gs.b)("u", Es.slice(qs, qs + 1)), Es.slice(qs + 1)],
          Ks = xs.markClass ? " " + xs.markClass : "";
        return (0, Gs.b)("button", {
          type: "button",
          class: "cm-diagnosticAction" + Ks,
          onclick: Xs,
          onmousedown: Xs,
          "aria-label": ` Action: ${Es}${qs<0?"":` (access key "${Bs[fs]})"`}.`
        }, Ns)
      })), ds.source && (0, Gs.b)("div", {
        class: "cm-diagnosticSource"
      }, ds.source))
    }
    class Ws extends fs.p {
      constructor(ss) {
        super(), this.sev = ss
      }
      eq(ss) {
        return ss.sev == this.sev
      }
      toDOM() {
        return (0, Gs.b)("span", {
          class: "cm-lintPoint cm-lintPoint-" + this.sev
        })
      }
    }
    class cs {
      constructor(ss, ds) {
        this.diagnostic = ds, this.id = "item_" + Math.floor(4294967295 * Math.random()).toString(16), this.dom = bs(ss, ds, !0), this.dom.id = this.id, this.dom.setAttribute("role", "option")
      }
    }
    class Hs {
      constructor(ss) {
        this.view = ss, this.items = [];
        this.list = (0, Gs.b)("ul", {
          tabIndex: 0,
          role: "listbox",
          "aria-label": this.view.state.phrase("Diagnostics"),
          onkeydown: ds => {
            if (!(ds.ctrlKey || ds.altKey || ds.metaKey)) {
              if (27 == ds.keyCode) Os(this.view), this.view.focus();
              else if (38 == ds.keyCode || 33 == ds.keyCode) this.moveSelection((this.selectedIndex - 1 + this.items.length) % this.items.length);
              else if (40 == ds.keyCode || 34 == ds.keyCode) this.moveSelection((this.selectedIndex + 1) % this.items.length);
              else if (36 == ds.keyCode) this.moveSelection(0);
              else if (35 == ds.keyCode) this.moveSelection(this.items.length - 1);
              else if (13 == ds.keyCode) this.view.focus();
              else {
                if (!(ds.keyCode >= 65 && ds.keyCode <= 90 && this.selectedIndex >= 0)) return;
                {
                  let {
                    diagnostic: xs
                  } = this.items[this.selectedIndex], fs = Ss(xs.actions);
                  for (let Bs = 0; Bs < fs.length; Bs++)
                    if (fs[Bs].toUpperCase().charCodeAt(0) == ds.keyCode) {
                      let ds = rs(this.view.state.field(Ls).diagnostics, xs);
                      ds && xs.actions[Bs].apply(ss, ds.from, ds.to)
                    }
                }
              }
              ds.preventDefault()
            }
          },
          onclick: ss => {
            for (let ds = 0; ds < this.items.length; ds++) this.items[ds].dom.contains(ss.target) && this.moveSelection(ds)
          }
        }), this.dom = (0, Gs.b)("div", {
          class: "cm-panel-lint"
        }, this.list, (0, Gs.b)("button", {
          type: "button",
          name: "close",
          "aria-label": this.view.state.phrase("close"),
          onclick: () => Os(this.view)
        }, "\xd7")), this.update()
      }
      get selectedIndex() {
        let ss = this.view.state.field(Ls).selected;
        if (!ss) return -1;
        for (let ds = 0; ds < this.items.length; ds++)
          if (this.items[ds].diagnostic == ss.diagnostic) return ds;
        return -1
      }
      update() {
        let {
          diagnostics: ss,
          selected: ds
        } = this.view.state.field(Ls), xs = 0, fs = !1, Bs = null, Gs = new Set;
        for (ss.between(0, this.view.state.doc.length, ((ss, Ys, Xs) => {
            let {
              spec: rs
            } = Xs;
            for (let Es of rs.diagnostics) {
              if (Gs.has(Es)) continue;
              Gs.add(Es);
              let ss, Ys = -1;
              for (let ds = xs; ds < this.items.length; ds++)
                if (this.items[ds].diagnostic == Es) {
                  Ys = ds;
                  break
                } Ys < 0 ? (ss = new cs(this.view, Es), this.items.splice(xs, 0, ss), fs = !0) : (ss = this.items[Ys], Ys > xs && (this.items.splice(xs, Ys - xs), fs = !0)), ds && ss.diagnostic == ds.diagnostic ? ss.dom.hasAttribute("aria-selected") || (ss.dom.setAttribute("aria-selected", "true"), Bs = ss) : ss.dom.hasAttribute("aria-selected") && ss.dom.removeAttribute("aria-selected"), xs++
            }
          })); xs < this.items.length && !(1 == this.items.length && this.items[0].diagnostic.from < 0);) fs = !0, this.items.pop();
        0 == this.items.length && (this.items.push(new cs(this.view, {
          from: -1,
          to: -1,
          severity: "info",
          message: this.view.state.phrase("No diagnostics")
        })), fs = !0), Bs ? (this.list.setAttribute("aria-activedescendant", Bs.id), this.view.requestMeasure({
          key: this,
          read: () => ({
            sel: Bs.dom.getBoundingClientRect(),
            panel: this.list.getBoundingClientRect()
          }),
          write: ss => {
            let {
              sel: ds,
              panel: xs
            } = ss, fs = xs.height / this.list.offsetHeight;
            ds.top < xs.top ? this.list.scrollTop -= (xs.top - ds.top) / fs : ds.bottom > xs.bottom && (this.list.scrollTop += (ds.bottom - xs.bottom) / fs)
          }
        })) : this.selectedIndex < 0 && this.list.removeAttribute("aria-activedescendant"), fs && this.sync()
      }
      sync() {
        let ss = this.list.firstChild;

        function ds() {
          let ds = ss;
          ss = ds.nextSibling, ds.remove()
        }
        for (let xs of this.items)
          if (xs.dom.parentNode == this.list) {
            for (; ss != xs.dom;) ds();
            ss = xs.dom.nextSibling
          } else this.list.insertBefore(xs.dom, ss);
        for (; ss;) ds()
      }
      moveSelection(ss) {
        if (this.selectedIndex < 0) return;
        let ds = rs(this.view.state.field(Ls).diagnostics, this.items[ss].diagnostic);
        ds && this.view.dispatch({
          selection: {
            anchor: ds.from,
            head: ds.to
          },
          scrollIntoView: !0,
          effects: ws.of(ds)
        })
      }
      static open(ss) {
        return new Hs(ss)
      }
    }

    function vs(ss) {
      return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${arguments.length>1&&void 0!==arguments[1]?arguments[1]:'viewBox="0 0 40 40"'}>${encodeURIComponent(ss)}</svg>')`
    }

    function Us(ss) {
      return vs(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${ss}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"')
    }
    const Ts = fs.j.baseTheme({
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
        backgroundImage: Us("#d11")
      },
      ".cm-lintRange-warning": {
        backgroundImage: Us("orange")
      },
      ".cm-lintRange-info": {
        backgroundImage: Us("#999")
      },
      ".cm-lintRange-hint": {
        backgroundImage: Us("#66d")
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

    function ys(ss) {
      return "error" == ss ? 4 : "warning" == ss ? 3 : "info" == ss ? 2 : 1
    }

    function Zs(ss) {
      let ds = "hint",
        xs = 1;
      for (let fs of ss) {
        let ss = ys(fs.severity);
        ss > xs && (xs = ss, ds = fs.severity)
      }
      return ds
    }
    fs.n;
    const Cs = [Ls, fs.j.Wx.compute([Ls], (ss => {
      let {
        selected: ds,
        panel: xs
      } = ss.field(Ls);
      return ds && xs && ds.from != ds.to ? fs.c.set([Vs.range(ds.from, ds.to)]) : fs.c.none
    })), (0, fs.H)(Fs, {
      hideOn: Es
    }), Ts]
  },
  56110: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => sj,
      f: () => is,
      h: () => jj
    });
    var fs = xs(56069),
      Bs = xs(56060),
      Gs = xs(56080);
    const Ys = "function" == typeof String.prototype.normalize ? ss => ss.normalize("NFKD") : ss => ss;
    class Xs {
      constructor(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ss.length,
          Bs = arguments.length > 4 ? arguments[4] : void 0,
          Gs = arguments.length > 5 ? arguments[5] : void 0;
        this.test = Gs, this.value = {
          from: 0,
          to: 0
        }, this.done = !1, this.matches = [], this.buffer = "", this.bufferPos = 0, this.iter = ss.iterRange(xs, fs), this.bufferStart = xs, this.normalize = Bs ? ss => Bs(Ys(ss)) : Ys, this.query = this.normalize(ds)
      }
      peek() {
        if (this.bufferPos == this.buffer.length) {
          if (this.bufferStart += this.buffer.length, this.iter.next(), this.iter.done) return -1;
          this.bufferPos = 0, this.buffer = this.iter.value
        }
        return (0, Bs.K)(this.buffer, this.bufferPos)
      }
      next() {
        for (; this.matches.length;) this.matches.pop();
        return this.nextOverlapping()
      }
      nextOverlapping() {
        for (;;) {
          let ss = this.peek();
          if (ss < 0) return this.done = !0, this;
          let ds = (0, Bs.$)(ss),
            xs = this.bufferStart + this.bufferPos;
          this.bufferPos += (0, Bs.M)(ss);
          let fs = this.normalize(ds);
          if (fs.length)
            for (let Bs = 0, Gs = xs;; Bs++) {
              let ss = fs.charCodeAt(Bs),
                Ys = this.match(ss, Gs, this.bufferPos + this.bufferStart);
              if (Bs == fs.length - 1) {
                if (Ys) return this.value = Ys, this;
                break
              }
              Gs == xs && Bs < ds.length && ds.charCodeAt(Bs) == ss && Gs++
            }
        }
      }
      match(ss, ds, xs) {
        let fs = null;
        for (let Bs = 0; Bs < this.matches.length; Bs += 2) {
          let ds = this.matches[Bs],
            Gs = !1;
          this.query.charCodeAt(ds) == ss && (ds == this.query.length - 1 ? fs = {
            from: this.matches[Bs + 1],
            to: xs
          } : (this.matches[Bs]++, Gs = !0)), Gs || (this.matches.splice(Bs, 2), Bs -= 2)
        }
        return this.query.charCodeAt(0) == ss && (1 == this.query.length ? fs = {
          from: ds,
          to: xs
        } : this.matches.push(1, ds)), fs && this.test && !this.test(fs.from, fs.to, this.buffer, this.bufferStart) && (fs = null), fs
      }
    }
    "undefined" != typeof Symbol && (Xs.prototype[Symbol.iterator] = function() {
      return this
    });
    const rs = {
        from: -1,
        to: -1,
        match: /.*/.exec("")
      },
      Es = "gm" + (null == /x/.unicode ? "" : "u");
    class qs {
      constructor(ss, ds, xs) {
        let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ss.length;
        if (this.text = ss, this.to = Bs, this.curLine = "", this.done = !1, this.value = rs, /\\[sWDnr]|\n|\r|\[\^/.test(ds)) return new ws(ss, ds, xs, fs, Bs);
        this.re = new RegExp(ds, Es + ((null === xs || void 0 === xs ? void 0 : xs.ignoreCase) ? "i" : "")), this.test = null === xs || void 0 === xs ? void 0 : xs.test, this.iter = ss.iter();
        let Gs = ss.lineAt(fs);
        this.curLineStart = Gs.from, this.matchPos = Ls(ss, fs), this.getLine(this.curLineStart)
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
          let ds = this.matchPos <= this.to && this.re.exec(this.curLine);
          if (ds) {
            let xs = this.curLineStart + ds.index,
              fs = xs + ds[0].length;
            if (this.matchPos = Ls(this.text, fs + (xs == fs ? 1 : 0)), xs == this.curLineStart + this.curLine.length && this.nextLine(), (xs < fs || xs > this.value.to) && (!this.test || this.test(xs, fs, ds))) return this.value = {
              from: xs,
              to: fs,
              match: ds
            }, this;
            ss = this.matchPos - this.curLineStart
          } else {
            if (!(this.curLineStart + this.curLine.length < this.to)) return this.done = !0, this;
            this.nextLine(), ss = 0
          }
        }
      }
    }
    const Ns = new WeakMap;
    class Ks {
      constructor(ss, ds) {
        this.from = ss, this.text = ds
      }
      get to() {
        return this.from + this.text.length
      }
      static get(ss, ds, xs) {
        let fs = Ns.get(ss);
        if (!fs || fs.from >= xs || fs.to <= ds) {
          let fs = new Ks(ds, ss.sliceString(ds, xs));
          return Ns.set(ss, fs), fs
        }
        if (fs.from == ds && fs.to == xs) return fs;
        let {
          text: Bs,
          from: Gs
        } = fs;
        return Gs > ds && (Bs = ss.sliceString(ds, Gs) + Bs, Gs = ds), fs.to < xs && (Bs += ss.sliceString(fs.to, xs)), Ns.set(ss, new Ks(Gs, Bs)), new Ks(ds, Bs.slice(ds - Gs, xs - Gs))
      }
    }
    class ws {
      constructor(ss, ds, xs, fs, Bs) {
        this.text = ss, this.to = Bs, this.done = !1, this.value = rs, this.matchPos = Ls(ss, fs), this.re = new RegExp(ds, Es + ((null === xs || void 0 === xs ? void 0 : xs.ignoreCase) ? "i" : "")), this.test = null === xs || void 0 === xs ? void 0 : xs.test, this.flat = Ks.get(ss, fs, this.chunkEnd(fs + 5e3))
      }
      chunkEnd(ss) {
        return ss >= this.to ? this.to : this.text.lineAt(ss).to
      }
      next() {
        for (;;) {
          let ss = this.re.lastIndex = this.matchPos - this.flat.from,
            ds = this.re.exec(this.flat.text);
          if (ds && !ds[0] && ds.index == ss && (this.re.lastIndex = ss + 1, ds = this.re.exec(this.flat.text)), ds) {
            let ss = this.flat.from + ds.index,
              xs = ss + ds[0].length;
            if ((this.flat.to >= this.to || ds.index + ds[0].length <= this.flat.text.length - 10) && (!this.test || this.test(ss, xs, ds))) return this.value = {
              from: ss,
              to: xs,
              match: ds
            }, this.matchPos = Ls(this.text, xs + (ss == xs ? 1 : 0)), this
          }
          if (this.flat.to == this.to) return this.done = !0, this;
          this.flat = Ks.get(this.text, this.flat.from, this.chunkEnd(this.flat.from + 2 * this.flat.text.length))
        }
      }
    }

    function Ls(ss, ds) {
      if (ds >= ss.length) return ds;
      let xs, fs = ss.lineAt(ds);
      for (; ds < fs.to && (xs = fs.text.charCodeAt(ds - fs.from)) >= 56320 && xs < 57344;) ds++;
      return ds
    }
    "undefined" != typeof Symbol && (qs.prototype[Symbol.iterator] = ws.prototype[Symbol.iterator] = function() {
      return this
    });
    const Vs = {
        highlightWordAroundCursor: !1,
        minSelectionLength: 1,
        maxMatches: 100,
        wholeWords: !1
      },
      Fs = Bs.r.define({
        combine: ss => (0, Bs.Q)(ss, Vs, {
          highlightWordAroundCursor: (ss, ds) => ss || ds,
          minSelectionLength: Math.min,
          maxMatches: Math.min
        })
      });

    function is(ss) {
      let ds = [es, gs];
      return ss && ds.push(Fs.of(ss)), ds
    }
    const Os = fs.c.mark({
        class: "cm-selectionMatch"
      }),
      ps = fs.c.mark({
        class: "cm-selectionMatch cm-selectionMatch-main"
      });

    function us(ss, ds, xs, fs) {
      return (0 == xs || ss(ds.sliceDoc(xs - 1, xs)) != Bs.i.Word) && (fs == ds.doc.length || ss(ds.sliceDoc(fs, fs + 1)) != Bs.i.Word)
    }
    const gs = fs.o.fromClass(class {
        constructor(ss) {
          this.Wx = this.getDeco(ss)
        }
        update(ss) {
          (ss.selectionSet || ss.docChanged || ss.viewportChanged) && (this.Wx = this.getDeco(ss.view))
        }
        getDeco(ss) {
          let ds = ss.state.facet(Fs),
            {
              state: xs
            } = ss,
            Gs = xs.selection;
          if (Gs.pL.length > 1) return fs.c.none;
          let Ys, rs = Gs.main,
            Es = null;
          if (rs.empty) {
            if (!ds.highlightWordAroundCursor) return fs.c.none;
            let ss = xs.wordAt(rs.head);
            if (!ss) return fs.c.none;
            Es = xs.charCategorizer(rs.head), Ys = xs.sliceDoc(ss.from, ss.to)
          } else {
            let ss = rs.to - rs.from;
            if (ss < ds.minSelectionLength || ss > 200) return fs.c.none;
            if (ds.wholeWords) {
              if (Ys = xs.sliceDoc(rs.from, rs.to), Es = xs.charCategorizer(rs.head), !us(Es, xs, rs.from, rs.to) || ! function(ss, ds, xs, fs) {
                  return ss(ds.sliceDoc(xs, xs + 1)) == Bs.i.Word && ss(ds.sliceDoc(fs - 1, fs)) == Bs.i.Word
                }(Es, xs, rs.from, rs.to)) return fs.c.none
            } else if (Ys = xs.sliceDoc(rs.from, rs.to), !Ys) return fs.c.none
          }
          let qs = [];
          for (let Bs of ss.hxs) {
            let ss = new Xs(xs.doc, Ys, Bs.from, Bs.to);
            for (; !ss.next().done;) {
              let {
                from: Bs,
                to: Gs
              } = ss.value;
              if ((!Es || us(Es, xs, Bs, Gs)) && (rs.empty && Bs <= rs.from && Gs >= rs.to ? qs.push(ps.range(Bs, Gs)) : (Bs >= rs.to || Gs <= rs.from) && qs.push(Os.range(Bs, Gs)), qs.length > ds.maxMatches)) return fs.c.none
            }
          }
          return fs.c.set(qs)
        }
      }, {
        Wx: ss => ss.Wx
      }),
      es = fs.j.baseTheme({
        ".cm-selectionMatch": {
          backgroundColor: "#99ff7780"
        },
        ".cm-searchMatch .cm-selectionMatch": {
          backgroundColor: "transparent"
        }
      });
    const Rs = Bs.r.define({
      combine: ss => (0, Bs.Q)(ss, {
        top: !1,
        caseSensitive: !1,
        literal: !1,
        regexp: !1,
        wholeWord: !1,
        createPanel: ss => new dj(ss),
        scrollToMatch: ss => fs.j.scrollIntoView(ss)
      })
    });
    class Ss {
      constructor(ss) {
        this.search = ss.search, this.caseSensitive = !!ss.caseSensitive, this.literal = !!ss.literal, this.regexp = !!ss.regexp, this.replace = ss.replace || "", this.valid = !!this.search && (!this.regexp || function(ss) {
          try {
            return new RegExp(ss, Es), !0
          } catch (ds) {
            return !1
          }
        }(this.search)), this.unquoted = this.unquote(this.search), this.wholeWord = !!ss.wholeWord, this.test = ss.test
      }
      unquote(ss) {
        return this.literal ? ss : ss.replace(/\\([nrt\\])/g, ((ss, ds) => "n" == ds ? "\n" : "r" == ds ? "\r" : "t" == ds ? "\t" : "\\"))
      }
      eq(ss) {
        return this.search == ss.search && this.replace == ss.replace && this.caseSensitive == ss.caseSensitive && this.regexp == ss.regexp && this.wholeWord == ss.wholeWord && this.test == ss.test
      }
      create() {
        return this.regexp ? new Ts(this) : new cs(this)
      }
      getCursor(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          xs = arguments.length > 2 ? arguments[2] : void 0,
          fs = ss.doc ? ss : Bs.n.create({
            doc: ss
          });
        return null == xs && (xs = fs.doc.length), this.regexp ? Hs(this, fs, ds, xs) : Ws(this, fs, ds, xs)
      }
    }
    class bs {
      constructor(ss) {
        this.spec = ss
      }
    }

    function Ws(ss, ds, xs, fs) {
      let Gs;
      var Ys, rs;
      return ss.wholeWord && (Ys = ds.doc, rs = ds.charCategorizer(ds.selection.main.head), Gs = (ss, ds, xs, fs) => ((fs > ss || fs + xs.length < ds) && (fs = Math.max(0, ss - 2), xs = Ys.sliceString(fs, Math.min(Ys.length, ds + 2))), (rs(vs(xs, ss - fs)) != Bs.i.Word || rs(Us(xs, ss - fs)) != Bs.i.Word) && (rs(Us(xs, ds - fs)) != Bs.i.Word || rs(vs(xs, ds - fs)) != Bs.i.Word))), ss.test && (Gs = function(ss, ds, xs) {
        return (fs, Bs, Gs, Ys) => {
          if (xs && !xs(fs, Bs, Gs, Ys)) return !1;
          let Xs = fs >= Ys && Bs <= Ys + Gs.length ? Gs.slice(fs - Ys, Bs - Ys) : ds.doc.sliceString(fs, Bs);
          return ss(Xs, ds, fs, Bs)
        }
      }(ss.test, ds, Gs)), new Xs(ds.doc, ss.unquoted, xs, fs, ss.caseSensitive ? void 0 : ss => ss.toLowerCase(), Gs)
    }
    class cs extends bs {
      constructor(ss) {
        super(ss)
      }
      nextMatch(ss, ds, xs) {
        let fs = Ws(this.spec, ss, xs, ss.doc.length).nextOverlapping();
        if (fs.done) {
          let xs = Math.min(ss.doc.length, ds + this.spec.unquoted.length);
          fs = Ws(this.spec, ss, 0, xs).nextOverlapping()
        }
        return fs.done || fs.value.from == ds && fs.value.to == xs ? null : fs.value
      }
      prevMatchInRange(ss, ds, xs) {
        for (let fs = xs;;) {
          let xs = Math.max(ds, fs - 1e4 - this.spec.unquoted.length),
            Bs = Ws(this.spec, ss, xs, fs),
            Gs = null;
          for (; !Bs.nextOverlapping().done;) Gs = Bs.value;
          if (Gs) return Gs;
          if (xs == ds) return null;
          fs -= 1e4
        }
      }
      prevMatch(ss, ds, xs) {
        let fs = this.prevMatchInRange(ss, 0, ds);
        return fs || (fs = this.prevMatchInRange(ss, Math.max(0, xs - this.spec.unquoted.length), ss.doc.length)), !fs || fs.from == ds && fs.to == xs ? null : fs
      }
      getReplacement(ss) {
        return this.spec.unquote(this.spec.replace)
      }
      matchAll(ss, ds) {
        let xs = Ws(this.spec, ss, 0, ss.doc.length),
          fs = [];
        for (; !xs.next().done;) {
          if (fs.length >= ds) return null;
          fs.push(xs.value)
        }
        return fs
      }
      highlight(ss, ds, xs, fs) {
        let Bs = Ws(this.spec, ss, Math.max(0, ds - this.spec.unquoted.length), Math.min(xs + this.spec.unquoted.length, ss.doc.length));
        for (; !Bs.next().done;) fs(Bs.value.from, Bs.value.to)
      }
    }

    function Hs(ss, ds, xs, fs) {
      let Gs;
      var Ys;
      return ss.wholeWord && (Ys = ds.charCategorizer(ds.selection.main.head), Gs = (ss, ds, xs) => !xs[0].length || (Ys(vs(xs.input, xs.index)) != Bs.i.Word || Ys(Us(xs.input, xs.index)) != Bs.i.Word) && (Ys(Us(xs.input, xs.index + xs[0].length)) != Bs.i.Word || Ys(vs(xs.input, xs.index + xs[0].length)) != Bs.i.Word)), ss.test && (Gs = function(ss, ds, xs) {
        return (fs, Bs, Gs) => (!xs || xs(fs, Bs, Gs)) && ss(Gs[0], ds, fs, Bs)
      }(ss.test, ds, Gs)), new qs(ds.doc, ss.search, {
        ignoreCase: !ss.caseSensitive,
        test: Gs
      }, xs, fs)
    }

    function vs(ss, ds) {
      return ss.slice((0, Bs.W)(ss, ds, !1), ds)
    }

    function Us(ss, ds) {
      return ss.slice(ds, (0, Bs.W)(ss, ds))
    }
    class Ts extends bs {
      nextMatch(ss, ds, xs) {
        let fs = Hs(this.spec, ss, xs, ss.doc.length).next();
        return fs.done && (fs = Hs(this.spec, ss, 0, ds).next()), fs.done ? null : fs.value
      }
      prevMatchInRange(ss, ds, xs) {
        for (let fs = 1;; fs++) {
          let Bs = Math.max(ds, xs - 1e4 * fs),
            Gs = Hs(this.spec, ss, Bs, xs),
            Ys = null;
          for (; !Gs.next().done;) Ys = Gs.value;
          if (Ys && (Bs == ds || Ys.from > Bs + 10)) return Ys;
          if (Bs == ds) return null
        }
      }
      prevMatch(ss, ds, xs) {
        return this.prevMatchInRange(ss, 0, ds) || this.prevMatchInRange(ss, xs, ss.doc.length)
      }
      getReplacement(ss) {
        return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g, ((ds, xs) => {
          if ("&" == xs) return ss.match[0];
          if ("$" == xs) return "$";
          for (let fs = xs.length; fs > 0; fs--) {
            let ds = +xs.slice(0, fs);
            if (ds > 0 && ds < ss.match.length) return ss.match[ds] + xs.slice(fs)
          }
          return ds
        }))
      }
      matchAll(ss, ds) {
        let xs = Hs(this.spec, ss, 0, ss.doc.length),
          fs = [];
        for (; !xs.next().done;) {
          if (fs.length >= ds) return null;
          fs.push(xs.value)
        }
        return fs
      }
      highlight(ss, ds, xs, fs) {
        let Bs = Hs(this.spec, ss, Math.max(0, ds - 250), Math.min(xs + 250, ss.doc.length));
        for (; !Bs.next().done;) fs(Bs.value.from, Bs.value.to)
      }
    }
    const ys = Bs.F.define(),
      Zs = Bs.F.define(),
      Cs = Bs.G.define({
        create: ss => new As(Ms(ss).create(), null),
        update(ss, ds) {
          for (let xs of ds.effects) xs.is(ys) ? ss = new As(xs.value.create(), ss.panel) : xs.is(Zs) && (ss = new As(ss.query, xs.value ? ns : null));
          return ss
        },
        provide: ss => fs.gb.from(ss, (ss => ss.panel))
      });
    class As {
      constructor(ss, ds) {
        this.query = ss, this.panel = ds
      }
    }
    const zs = fs.c.mark({
        class: "cm-searchMatch"
      }),
      as = fs.c.mark({
        class: "cm-searchMatch cm-searchMatch-selected"
      }),
      ls = fs.o.fromClass(class {
        constructor(ss) {
          this.view = ss, this.Wx = this.highlight(ss.state.field(Cs))
        }
        update(ss) {
          let ds = ss.state.field(Cs);
          (ds != ss.startState.field(Cs) || ss.docChanged || ss.selectionSet || ss.viewportChanged) && (this.Wx = this.highlight(ds))
        }
        highlight(ss) {
          let {
            query: ds,
            panel: xs
          } = ss;
          if (!xs || !ds.spec.valid) return fs.c.none;
          let {
            view: Gs
          } = this, Ys = new Bs.x;
          for (let fs = 0, Bs = Gs.hxs, Xs = Bs.length; fs < Xs; fs++) {
            let {
              from: ss,
              to: xs
            } = Bs[fs];
            for (; fs < Xs - 1 && xs > Bs[fs + 1].from - 500;) xs = Bs[++fs].to;
            ds.highlight(Gs.state, ss, xs, ((ss, ds) => {
              let xs = Gs.state.selection.pL.some((xs => xs.from == ss && xs.to == ds));
              Ys.add(ss, ds, xs ? as : zs)
            }))
          }
          return Ys.finish()
        }
      }, {
        Wx: ss => ss.Wx
      });

    function os(ss) {
      return ds => {
        let xs = ds.state.field(Cs, !1);
        return xs && xs.query.spec.valid ? ss(ds, xs) : Ds(ds)
      }
    }
    const ms = os(((ss, ds) => {
        let {
          query: xs
        } = ds, {
          to: fs
        } = ss.state.selection.main, Gs = xs.nextMatch(ss.state, fs, fs);
        if (!Gs) return !1;
        let Ys = Bs.j.single(Gs.from, Gs.to),
          Xs = ss.state.facet(Rs);
        return ss.dispatch({
          selection: Ys,
          effects: [Bj(ss, Gs), Xs.scrollToMatch(Ys.main, ss)],
          userEvent: "select.search"
        }), hs(ss), !0
      })),
      Is = os(((ss, ds) => {
        let {
          query: xs
        } = ds, {
          state: fs
        } = ss, {
          from: Gs
        } = fs.selection.main, Ys = xs.prevMatch(fs, Gs, Gs);
        if (!Ys) return !1;
        let Xs = Bs.j.single(Ys.from, Ys.to),
          rs = ss.state.facet(Rs);
        return ss.dispatch({
          selection: Xs,
          effects: [Bj(ss, Ys), rs.scrollToMatch(Xs.main, ss)],
          userEvent: "select.search"
        }), hs(ss), !0
      })),
      Qs = os(((ss, ds) => {
        let {
          query: xs
        } = ds, fs = xs.matchAll(ss.state, 1e3);
        return !(!fs || !fs.length) && (ss.dispatch({
          selection: Bs.j.create(fs.map((ss => Bs.j.range(ss.from, ss.to)))),
          userEvent: "select.search.matches"
        }), !0)
      })),
      ks = os(((ss, ds) => {
        let {
          query: xs
        } = ds, {
          state: Gs
        } = ss, {
          from: Ys,
          to: Xs
        } = Gs.selection.main;
        if (Gs.readOnly) return !1;
        let rs = xs.nextMatch(Gs, Ys, Ys);
        if (!rs) return !1;
        let Es, qs, Ns = rs,
          Ks = [],
          ws = [];
        Ns.from == Ys && Ns.to == Xs && (qs = Gs.toText(xs.getReplacement(Ns)), Ks.push({
          from: Ns.from,
          to: Ns.to,
          insert: qs
        }), Ns = xs.nextMatch(Gs, Ns.from, Ns.to), ws.push(fs.j.announce.of(Gs.phrase("replaced match on line $", Gs.doc.lineAt(Ys).number) + ".")));
        let Ls = ss.state.changes(Ks);
        return Ns && (Es = Bs.j.single(Ns.from, Ns.to).map(Ls), ws.push(Bj(ss, Ns)), ws.push(Gs.facet(Rs).scrollToMatch(Es.main, ss))), ss.dispatch({
          changes: Ls,
          selection: Es,
          effects: ws,
          userEvent: "input.replace"
        }), !0
      })),
      Ps = os(((ss, ds) => {
        let {
          query: xs
        } = ds;
        if (ss.state.readOnly) return !1;
        let Bs = xs.matchAll(ss.state, 1e9).map((ss => {
          let {
            from: ds,
            to: fs
          } = ss;
          return {
            from: ds,
            to: fs,
            insert: xs.getReplacement(ss)
          }
        }));
        if (!Bs.length) return !1;
        let Gs = ss.state.phrase("replaced $ matches", Bs.length) + ".";
        return ss.dispatch({
          changes: Bs,
          effects: fs.j.announce.of(Gs),
          userEvent: "input.replace.all"
        }), !0
      }));

    function ns(ss) {
      return ss.state.facet(Rs).createPanel(ss)
    }

    function Ms(ss, ds) {
      var xs, fs, Bs, Gs, Ys;
      let Xs = ss.selection.main,
        rs = Xs.empty || Xs.to > Xs.from + 100 ? "" : ss.sliceDoc(Xs.from, Xs.to);
      if (ds && !rs) return ds;
      let Es = ss.facet(Rs);
      return new Ss({
        search: (null !== (xs = null === ds || void 0 === ds ? void 0 : ds.literal) && void 0 !== xs ? xs : Es.literal) ? rs : rs.replace(/\n/g, "\\n"),
        caseSensitive: null !== (fs = null === ds || void 0 === ds ? void 0 : ds.caseSensitive) && void 0 !== fs ? fs : Es.caseSensitive,
        literal: null !== (Bs = null === ds || void 0 === ds ? void 0 : ds.literal) && void 0 !== Bs ? Bs : Es.literal,
        regexp: null !== (Gs = null === ds || void 0 === ds ? void 0 : ds.regexp) && void 0 !== Gs ? Gs : Es.regexp,
        wholeWord: null !== (Ys = null === ds || void 0 === ds ? void 0 : ds.wholeWord) && void 0 !== Ys ? Ys : Es.wholeWord
      })
    }

    function ts(ss) {
      let ds = (0, fs.v)(ss, ns);
      return ds && ds.dom.querySelector("[main-field]")
    }

    function hs(ss) {
      let ds = ts(ss);
      ds && ds == ss.root.activeElement && ds.select()
    }
    const Ds = ss => {
        let ds = ss.state.field(Cs, !1);
        if (ds && ds.panel) {
          let xs = ts(ss);
          if (xs && xs != ss.root.activeElement) {
            let fs = Ms(ss.state, ds.query.spec);
            fs.valid && ss.dispatch({
              effects: ys.of(fs)
            }), xs.focus(), xs.select()
          }
        } else ss.dispatch({
          effects: [Zs.of(!0), ds ? ys.of(Ms(ss.state, ds.query.spec)) : Bs.F.appendConfig.of(Yj)]
        });
        return !0
      },
      sj = ss => {
        let ds = ss.state.field(Cs, !1);
        if (!ds || !ds.panel) return !1;
        let xs = (0, fs.v)(ss, ns);
        return xs && xs.dom.contains(ss.root.activeElement) && ss.focus(), ss.dispatch({
          effects: Zs.of(!1)
        }), !0
      },
      jj = [{
        key: "Mod-f",
        run: Ds,
        scope: "editor search-panel"
      }, {
        key: "F3",
        run: ms,
        shift: Is,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Mod-g",
        run: ms,
        shift: Is,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Escape",
        run: sj,
        scope: "editor search-panel"
      }, {
        key: "Mod-Shift-l",
        run: ss => {
          let {
            state: ds,
            dispatch: xs
          } = ss, fs = ds.selection;
          if (fs.pL.length > 1 || fs.main.empty) return !1;
          let {
            from: Gs,
            to: Ys
          } = fs.main, rs = [], Es = 0;
          for (let qs = new Xs(ds.doc, ds.sliceDoc(Gs, Ys)); !qs.next().done;) {
            if (rs.length > 1e3) return !1;
            qs.value.from == Gs && (Es = rs.length), rs.push(Bs.j.range(qs.value.from, qs.value.to))
          }
          return xs(ds.update({
            selection: Bs.j.create(rs, Es),
            userEvent: "select.search.matches"
          })), !0
        }
      }, {
        key: "Mod-Alt-g",
        run: ss => {
          let {
            state: ds
          } = ss, xs = String(ds.doc.lineAt(ss.state.selection.main.head).number), {
            close: Gs,
            result: Ys
          } = (0, fs.cb)(ss, {
            label: ds.phrase("Go to line"),
            input: {
              type: "text",
              name: "line",
              value: xs
            },
            focus: !0,
            submitLabel: ds.phrase("go")
          });
          return Ys.then((xs => {
            let Ys = xs && /^([+-])?(\d+)?(:\d+)?(%)?$/.exec(xs.elements.line.value);
            if (!Ys) return void ss.dispatch({
              effects: Gs
            });
            let Xs = ds.doc.lineAt(ds.selection.main.head),
              [, rs, Es, qs, Ns] = Ys,
              Ks = qs ? +qs.slice(1) : 0,
              ws = Es ? +Es : Xs.number;
            if (Es && Ns) {
              let ss = ws / 100;
              rs && (ss = ss * ("-" == rs ? -1 : 1) + Xs.number / ds.doc.lines), ws = Math.round(ds.doc.lines * ss)
            } else Es && rs && (ws = ws * ("-" == rs ? -1 : 1) + Xs.number);
            let Ls = ds.doc.line(Math.max(1, Math.min(ds.doc.lines, ws))),
              Vs = Bs.j.cursor(Ls.from + Math.max(0, Math.min(Ks, Ls.length)));
            ss.dispatch({
              effects: [Gs, fs.j.scrollIntoView(Vs.from, {
                y: "center"
              })],
              selection: Vs
            })
          })), !0
        }
      }, {
        key: "Mod-d",
        run: ss => {
          let {
            state: ds,
            dispatch: xs
          } = ss, {
            pL: Gs
          } = ds.selection;
          if (Gs.some((ss => ss.from === ss.to))) return (ss => {
            let {
              state: ds,
              dispatch: xs
            } = ss, {
              selection: fs
            } = ds, Gs = Bs.j.create(fs.pL.map((ss => ds.wordAt(ss.head) || Bs.j.cursor(ss.head))), fs.mainIndex);
            return !Gs.eq(fs) && (xs(ds.update({
              selection: Gs
            })), !0)
          })({
            state: ds,
            dispatch: xs
          });
          let Ys = ds.sliceDoc(Gs[0].from, Gs[0].to);
          if (ds.selection.pL.some((ss => ds.sliceDoc(ss.from, ss.to) != Ys))) return !1;
          let rs = function(ss, ds) {
            let {
              main: xs,
              pL: fs
            } = ss.selection, Bs = ss.wordAt(xs.head), Gs = Bs && Bs.from == xs.from && Bs.to == xs.to;
            for (let Ys = !1, rs = new Xs(ss.doc, ds, fs[fs.length - 1].to);;) {
              if (rs.next(), !rs.done) {
                if (Ys && fs.some((ss => ss.from == rs.value.from))) continue;
                if (Gs) {
                  let ds = ss.wordAt(rs.value.from);
                  if (!ds || ds.from != rs.value.from || ds.to != rs.value.to) continue
                }
                return rs.value
              }
              if (Ys) return null;
              rs = new Xs(ss.doc, ds, 0, Math.max(0, fs[fs.length - 1].from - 1)), Ys = !0
            }
          }(ds, Ys);
          return !!rs && (xs(ds.update({
            selection: ds.selection.addRange(Bs.j.range(rs.from, rs.to), !1),
            effects: fs.j.scrollIntoView(rs.to)
          })), !0)
        },
        preventDefault: !0
      }];
    class dj {
      constructor(ss) {
        this.view = ss;
        let ds = this.query = ss.state.field(Cs).query.spec;

        function xs(ss, ds, xs) {
          return (0, Gs.b)("button", {
            class: "cm-button",
            name: ss,
            onclick: ds,
            type: "button"
          }, xs)
        }
        this.commit = this.commit.bind(this), this.searchField = (0, Gs.b)("input", {
          value: ds.search,
          placeholder: xj(ss, "Find"),
          "aria-label": xj(ss, "Find"),
          class: "cm-textfield",
          name: "search",
          form: "",
          "main-field": "true",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.replaceField = (0, Gs.b)("input", {
          value: ds.replace,
          placeholder: xj(ss, "Replace"),
          "aria-label": xj(ss, "Replace"),
          class: "cm-textfield",
          name: "replace",
          form: "",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.caseField = (0, Gs.b)("input", {
          type: "checkbox",
          name: "case",
          form: "",
          checked: ds.caseSensitive,
          onchange: this.commit
        }), this.reField = (0, Gs.b)("input", {
          type: "checkbox",
          name: "re",
          form: "",
          checked: ds.regexp,
          onchange: this.commit
        }), this.wordField = (0, Gs.b)("input", {
          type: "checkbox",
          name: "word",
          form: "",
          checked: ds.wholeWord,
          onchange: this.commit
        }), this.dom = (0, Gs.b)("div", {
          onkeydown: ss => this.keydown(ss),
          class: "cm-search"
        }, [this.searchField, xs("next", (() => ms(ss)), [xj(ss, "next")]), xs("prev", (() => Is(ss)), [xj(ss, "previous")]), xs("select", (() => Qs(ss)), [xj(ss, "all")]), (0, Gs.b)("label", null, [this.caseField, xj(ss, "match case")]), (0, Gs.b)("label", null, [this.reField, xj(ss, "regexp")]), (0, Gs.b)("label", null, [this.wordField, xj(ss, "by word")]), ...ss.state.readOnly ? [] : [(0, Gs.b)("br"), this.replaceField, xs("replace", (() => ks(ss)), [xj(ss, "replace")]), xs("replaceAll", (() => Ps(ss)), [xj(ss, "replace all")])], (0, Gs.b)("button", {
          name: "close",
          onclick: () => sj(ss),
          "aria-label": xj(ss, "close"),
          type: "button"
        }, ["\xd7"])])
      }
      commit() {
        let ss = new Ss({
          search: this.searchField.value,
          caseSensitive: this.caseField.checked,
          regexp: this.reField.checked,
          wholeWord: this.wordField.checked,
          replace: this.replaceField.value
        });
        ss.eq(this.query) || (this.query = ss, this.view.dispatch({
          effects: ys.of(ss)
        }))
      }
      keydown(ss) {
        (0, fs.$)(this.view, ss, "search-panel") ? ss.preventDefault(): 13 == ss.keyCode && ss.target == this.searchField ? (ss.preventDefault(), (ss.shiftKey ? Is : ms)(this.view)) : 13 == ss.keyCode && ss.target == this.replaceField && (ss.preventDefault(), ks(this.view))
      }
      update(ss) {
        for (let ds of ss.transactions)
          for (let ss of ds.effects) ss.is(ys) && !ss.value.eq(this.query) && this.setQuery(ss.value)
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
        return this.view.state.facet(Rs).top
      }
    }

    function xj(ss, ds) {
      return ss.state.phrase(ds)
    }
    const fj = 30,
      Jj = /[\s\.,:;?!]/;

    function Bj(ss, ds) {
      let {
        from: xs,
        to: Bs
      } = ds, Gs = ss.state.doc.lineAt(xs), Ys = ss.state.doc.lineAt(Bs).to, Xs = Math.max(Gs.from, xs - fj), rs = Math.min(Ys, Bs + fj), Es = ss.state.sliceDoc(Xs, rs);
      if (Xs != Gs.from)
        for (let fs = 0; fs < fj; fs++)
          if (!Jj.test(Es[fs + 1]) && Jj.test(Es[fs])) {
            Es = Es.slice(fs);
            break
          } if (rs != Ys)
        for (let fs = Es.length - 1; fs > Es.length - fj; fs--)
          if (!Jj.test(Es[fs - 1]) && Jj.test(Es[fs])) {
            Es = Es.slice(0, fs);
            break
          } return fs.j.announce.of(`${ss.state.phrase("current match")}. ${Es} ${ss.state.phrase("on line")} ${Gs.number}.`)
    }
    const Gj = fs.j.baseTheme({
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
      Yj = [Cs, Bs.w.low(ls), Gj]
  },
  56069: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ts,
      f: () => Ej,
      j: () => vf,
      n: () => EB,
      o: () => hj,
      p: () => vs,
      q: () => yJ,
      r: () => dJ,
      t: () => EJ,
      v: () => dB,
      x: () => DJ,
      z: () => LB,
      B: () => gJ,
      A: () => ZB,
      D: () => iJ,
      H: () => hJ,
      K: () => af,
      O: () => vB,
      Q: () => Pj,
      U: () => bJ,
      X: () => vJ,
      $: () => mf,
      cb: () => GB,
      gb: () => BB,
      jb: () => QJ
    });
    for (var fs = xs(56060), Bs = xs(56076), Gs = {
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
      }, Ys = {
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
      }, Xs = "undefined" != typeof navigator && /Mac/.test(navigator.platform), rs = "undefined" != typeof navigator && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent), Es = 0; Es < 10; Es++) Gs[48 + Es] = Gs[96 + Es] = String(Es);
    for (Es = 1; Es <= 24; Es++) Gs[Es + 111] = "F" + Es;
    for (Es = 65; Es <= 90; Es++) Gs[Es] = String.fromCharCode(Es + 32), Ys[Es] = String.fromCharCode(Es);
    for (var qs in Gs) Ys.hasOwnProperty(qs) || (Ys[qs] = Gs[qs]);
    var Ns = xs(56080);
    let Ks = "undefined" != typeof navigator ? navigator : {
        userAgent: "",
        vendor: "",
        platform: ""
      },
      ws = "undefined" != typeof document ? document : {
        documentElement: {
          style: {}
        }
      };
    const Ls = /Edge\/(\d+)/.exec(Ks.userAgent),
      Vs = /MSIE \d/.test(Ks.userAgent),
      Fs = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(Ks.userAgent),
      is = !!(Vs || Fs || Ls),
      Os = !is && /gecko\/(\d+)/i.test(Ks.userAgent),
      ps = !is && /Chrome\/(\d+)/.exec(Ks.userAgent),
      us = "webkitFontSmoothing" in ws.documentElement.style,
      gs = !is && /Apple Computer/.test(Ks.vendor),
      es = gs && (/Mobile\/\w+/.test(Ks.userAgent) || Ks.maxTouchPoints > 2);
    var Rs = {
      mac: es || /Mac/.test(Ks.platform),
      windows: /Win/.test(Ks.platform),
      linux: /Linux|X11/.test(Ks.platform),
      ie: is,
      ie_version: Vs ? ws.documentMode || 6 : Fs ? +Fs[1] : Ls ? +Ls[1] : 0,
      gecko: Os,
      gecko_version: Os ? +(/Firefox\/(\d+)/.exec(Ks.userAgent) || [0, 0])[1] : 0,
      chrome: !!ps,
      chrome_version: ps ? +ps[1] : 0,
      ios: es,
      android: /Android\b/.test(Ks.userAgent),
      webkit: us,
      webkit_version: us ? +(/\bAppleWebKit\/(\d+)/.exec(Ks.userAgent) || [0, 0])[1] : 0,
      safari: gs,
      safari_version: gs ? +(/\bVersion\/(\d+(\.\d+)?)/.exec(Ks.userAgent) || [0, 0])[1] : 0,
      tabSize: null != ws.documentElement.style.tabSize ? "tab-size" : "-moz-tab-size"
    };

    function Ss(ss, ds) {
      for (let xs in ss) "class" == xs && ds.class ? ds.class += " " + ss.class : "style" == xs && ds.style ? ds.style += ";" + ss.style : ds[xs] = ss[xs];
      return ds
    }
    const bs = Object.create(null);

    function Ws(ss, ds, xs) {
      if (ss == ds) return !0;
      ss || (ss = bs), ds || (ds = bs);
      let fs = Object.keys(ss),
        Bs = Object.keys(ds);
      if (fs.length - (xs && fs.indexOf(xs) > -1 ? 1 : 0) != Bs.length - (xs && Bs.indexOf(xs) > -1 ? 1 : 0)) return !1;
      for (let Gs of fs)
        if (Gs != xs && (-1 == Bs.indexOf(Gs) || ss[Gs] !== ds[Gs])) return !1;
      return !0
    }

    function cs(ss, ds, xs) {
      let fs = !1;
      if (ds)
        for (let Bs in ds) xs && Bs in xs || (fs = !0, "style" == Bs ? ss.style.cssText = "" : ss.removeAttribute(Bs));
      if (xs)
        for (let Bs in xs) ds && ds[Bs] == xs[Bs] || (fs = !0, "style" == Bs ? ss.style.cssText = xs[Bs] : ss.setAttribute(Bs, xs[Bs]));
      return fs
    }

    function Hs(ss) {
      let ds = Object.create(null);
      for (let xs = 0; xs < ss.attributes.length; xs++) {
        let fs = ss.attributes[xs];
        ds[fs.name] = fs.value
      }
      return ds
    }
    class vs {
      eq(ss) {
        return !1
      }
      updateDOM(ss, ds, xs) {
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
      coordsAt(ss, ds, xs) {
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
    var Us = function(ss) {
      return ss[ss.Text = 0] = "Text", ss[ss.WidgetBefore = 1] = "WidgetBefore", ss[ss.WidgetAfter = 2] = "WidgetAfter", ss[ss.WidgetRange = 3] = "WidgetRange", ss
    }(Us || (Us = {}));
    class Ts extends fs.B {
      constructor(ss, ds, xs, fs) {
        super(), this.startSide = ss, this.endSide = ds, this.widget = xs, this.spec = fs
      }
      get heightRelevant() {
        return !1
      }
      static mark(ss) {
        return new ys(ss)
      }
      static widget(ss) {
        let ds = Math.max(-1e4, Math.min(1e4, ss.side || 0)),
          xs = !!ss.block;
        return ds += xs && !ss.inlineOrder ? ds > 0 ? 3e8 : -4e8 : ds > 0 ? 1e8 : -1e8, new Cs(ss, ds, ds, xs, ss.widget || null, !1)
      }
      static replace(ss) {
        let ds, xs, fs = !!ss.block;
        if (ss.isBlockGap) ds = -5e8, xs = 4e8;
        else {
          let {
            start: Bs,
            end: Gs
          } = As(ss, fs);
          ds = (Bs ? fs ? -3e8 : -1 : 5e8) - 1, xs = 1 + (Gs ? fs ? 2e8 : 1 : -6e8)
        }
        return new Cs(ss, ds, xs, fs, ss.widget || null, !0)
      }
      static line(ss) {
        return new Zs(ss)
      }
      static set(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return fs.A.of(ss, ds)
      }
      hasHeight() {
        return !!this.widget && this.widget.estimatedHeight > -1
      }
    }
    Ts.none = fs.A.empty;
    class ys extends Ts {
      constructor(ss) {
        let {
          start: ds,
          end: xs
        } = As(ss);
        super(ds ? -1 : 5e8, xs ? 1 : -6e8, null, ss), this.tagName = ss.tagName || "span", this.attrs = ss.class && ss.attributes ? Ss(ss.attributes, {
          class: ss.class
        }) : ss.class ? {
          class: ss.class
        } : ss.attributes || bs
      }
      eq(ss) {
        return this == ss || ss instanceof ys && this.tagName == ss.tagName && Ws(this.attrs, ss.attrs)
      }
      range(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss;
        if (ss >= ds) throw new RangeError("Mark decorations may not be empty");
        return super.range(ss, ds)
      }
    }
    ys.prototype.point = !1;
    class Zs extends Ts {
      constructor(ss) {
        super(-2e8, -2e8, null, ss)
      }
      eq(ss) {
        return ss instanceof Zs && this.spec.class == ss.spec.class && Ws(this.spec.attributes, ss.spec.attributes)
      }
      range(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss;
        if (ds != ss) throw new RangeError("Line decoration ranges must be zero-length");
        return super.range(ss, ds)
      }
    }
    Zs.prototype.mapMode = fs.s.TrackBefore, Zs.prototype.point = !0;
    class Cs extends Ts {
      constructor(ss, ds, xs, Bs, Gs, Ys) {
        super(ds, xs, Gs, ss), this.block = Bs, this.isReplace = Ys, this.mapMode = Bs ? ds <= 0 ? fs.s.TrackBefore : fs.s.TrackAfter : fs.s.TrackDel
      }
      get type() {
        return this.startSide != this.endSide ? Us.WidgetRange : this.startSide <= 0 ? Us.WidgetBefore : Us.WidgetAfter
      }
      get heightRelevant() {
        return this.block || !!this.widget && (this.widget.estimatedHeight >= 5 || this.widget.lineBreaks > 0)
      }
      eq(ss) {
        return ss instanceof Cs && (ds = this.widget, xs = ss.widget, ds == xs || !!(ds && xs && ds.compare(xs))) && this.block == ss.block && this.startSide == ss.startSide && this.endSide == ss.endSide;
        var ds, xs
      }
      range(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss;
        if (this.isReplace && (ss > ds || ss == ds && this.startSide > 0 && this.endSide <= 0)) throw new RangeError("Invalid range for replacement decoration");
        if (!this.isReplace && ds != ss) throw new RangeError("Widget decorations can only have zero-length ranges");
        return super.range(ss, ds)
      }
    }

    function As(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        {
          inclusiveStart: xs,
          inclusiveEnd: fs
        } = ss;
      return null == xs && (xs = ss.inclusive), null == fs && (fs = ss.inclusive), {
        start: null !== xs && void 0 !== xs ? xs : ds,
        end: null !== fs && void 0 !== fs ? fs : ds
      }
    }

    function zs(ss, ds, xs) {
      let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Bs = xs.length - 1;
      Bs >= 0 && xs[Bs] + fs >= ss ? xs[Bs] = Math.max(xs[Bs], ds) : xs.push(ss, ds)
    }
    Cs.prototype.point = !0;
    class as extends fs.B {
      constructor(ss, ds) {
        super(), this.tagName = ss, this.attributes = ds
      }
      eq(ss) {
        return ss == this || ss instanceof as && this.tagName == ss.tagName && Ws(this.attributes, ss.attributes)
      }
      static create(ss) {
        return new as(ss.tagName, ss.attributes || bs)
      }
      static set(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return fs.A.of(ss, ds)
      }
    }

    function ls(ss) {
      let ds;
      return ds = 11 == ss.nodeType ? ss.getSelection ? ss : ss.ownerDocument : ss, ds.getSelection()
    }

    function os(ss, ds) {
      return !!ds && (ss == ds || ss.contains(1 != ds.nodeType ? ds.parentNode : ds))
    }

    function ms(ss, ds) {
      if (!ds.anchorNode) return !1;
      try {
        return os(ss, ds.anchorNode)
      } catch (xs) {
        return !1
      }
    }

    function Is(ss) {
      return 3 == ss.nodeType ? Jj(ss, 0, ss.nodeValue.length).getClientRects() : 1 == ss.nodeType ? ss.getClientRects() : []
    }

    function Qs(ss, ds, xs, fs) {
      return !!xs && (ns(ss, ds, xs, fs, -1) || ns(ss, ds, xs, fs, 1))
    }

    function ks(ss) {
      for (var ds = 0;; ds++)
        if (!(ss = ss.previousSibling)) return ds
    }

    function Ps(ss) {
      return 1 == ss.nodeType && /^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(ss.nodeName)
    }

    function ns(ss, ds, xs, fs, Bs) {
      for (;;) {
        if (ss == xs && ds == fs) return !0;
        if (ds == (Bs < 0 ? 0 : Ms(ss))) {
          if ("DIV" == ss.nodeName) return !1;
          let xs = ss.parentNode;
          if (!xs || 1 != xs.nodeType) return !1;
          ds = ks(ss) + (Bs < 0 ? 0 : 1), ss = xs
        } else {
          if (1 != ss.nodeType) return !1;
          if (1 == (ss = ss.childNodes[ds + (Bs < 0 ? -1 : 0)]).nodeType && "false" == ss.contentEditable) return !1;
          ds = Bs < 0 ? Ms(ss) : 0
        }
      }
    }

    function Ms(ss) {
      return 3 == ss.nodeType ? ss.nodeValue.length : ss.childNodes.length
    }

    function ts(ss, ds) {
      let xs = ds ? ss.left : ss.right;
      return {
        left: xs,
        right: xs,
        top: ss.top,
        bottom: ss.bottom
      }
    }

    function hs(ss) {
      let ds = ss.visualViewport;
      return ds ? {
        left: 0,
        right: ds.width,
        top: 0,
        bottom: ds.height
      } : {
        left: 0,
        right: ss.innerWidth,
        top: 0,
        bottom: ss.innerHeight
      }
    }

    function Ds(ss, ds) {
      let xs = ds.width / ss.offsetWidth,
        fs = ds.height / ss.offsetHeight;
      return (xs > .995 && xs < 1.005 || !isFinite(xs) || Math.abs(ds.width - ss.offsetWidth) < 1) && (xs = 1), (fs > .995 && fs < 1.005 || !isFinite(fs) || Math.abs(ds.height - ss.offsetHeight) < 1) && (fs = 1), {
        scaleX: xs,
        scaleY: fs
      }
    }

    function sj(ss) {
      let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
        xs = ss.ownerDocument,
        fs = null,
        Bs = null;
      for (let Gs = ss.parentNode; Gs && (Gs != xs.body && (ds && !fs || !Bs));)
        if (1 == Gs.nodeType) !Bs && Gs.scrollHeight > Gs.clientHeight && (Bs = Gs), ds && !fs && Gs.scrollWidth > Gs.clientWidth && (fs = Gs), Gs = Gs.assignedSlot || Gs.parentNode;
        else {
          if (11 != Gs.nodeType) break;
          Gs = Gs.host
        } return {
        x: fs,
        y: Bs
      }
    }
    as.prototype.startSide = as.prototype.endSide = -1;
    class jj {
      constructor() {
        this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0
      }
      eq(ss) {
        return this.anchorNode == ss.anchorNode && this.anchorOffset == ss.anchorOffset && this.focusNode == ss.focusNode && this.focusOffset == ss.focusOffset
      }
      setRange(ss) {
        let {
          anchorNode: ds,
          focusNode: xs
        } = ss;
        this.set(ds, Math.min(ss.anchorOffset, ds ? Ms(ds) : 0), xs, Math.min(ss.focusOffset, xs ? Ms(xs) : 0))
      }
      set(ss, ds, xs, fs) {
        this.anchorNode = ss, this.anchorOffset = ds, this.focusNode = xs, this.focusOffset = fs
      }
    }
    let dj, xj = null;

    function fj(ss) {
      if (ss.setActive) return ss.setActive();
      if (xj) return ss.focus(xj);
      let ds = [];
      for (let xs = ss; xs && (ds.push(xs, xs.scrollTop, xs.scrollLeft), xs != xs.ownerDocument); xs = xs.parentNode);
      if (ss.focus(null == xj ? {
          get preventScroll() {
            return xj = {
              preventScroll: !0
            }, !0
          }
        } : void 0), !xj) {
        xj = !1;
        for (let ss = 0; ss < ds.length;) {
          let xs = ds[ss++],
            fs = ds[ss++],
            Bs = ds[ss++];
          xs.scrollTop != fs && (xs.scrollTop = fs), xs.scrollLeft != Bs && (xs.scrollLeft = Bs)
        }
      }
    }

    function Jj(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ds,
        fs = dj || (dj = document.createRange());
      return fs.setEnd(ss, xs), fs.setStart(ss, ds), fs
    }

    function Bj(ss, ds, xs, fs) {
      let Bs = {
        key: ds,
        code: ds,
        keyCode: xs,
        which: xs,
        cancelable: !0
      };
      fs && ({
        altKey: Bs.altKey,
        ctrlKey: Bs.ctrlKey,
        shiftKey: Bs.shiftKey,
        metaKey: Bs.metaKey
      } = fs);
      let Gs = new KeyboardEvent("keydown", Bs);
      Gs.synthetic = !0, ss.dispatchEvent(Gs);
      let Ys = new KeyboardEvent("keyup", Bs);
      return Ys.synthetic = !0, ss.dispatchEvent(Ys), Gs.defaultPrevented || Ys.defaultPrevented
    }

    function Gj(ss) {
      return ss instanceof Window ? ss.pageYOffset > Math.max(0, ss.document.documentElement.scrollHeight - ss.innerHeight - 4) : ss.scrollTop > Math.max(1, ss.scrollHeight - ss.clientHeight - 4)
    }

    function Yj(ss, ds) {
      for (let xs = ss, fs = ds;;) {
        if (3 == xs.nodeType && fs > 0) return {
          node: xs,
          offset: fs
        };
        if (1 == xs.nodeType && fs > 0) {
          if ("false" == xs.contentEditable) return null;
          xs = xs.childNodes[fs - 1], fs = Ms(xs)
        } else {
          if (!xs.parentNode || Ps(xs)) return null;
          fs = ks(xs), xs = xs.parentNode
        }
      }
    }

    function Xj(ss, ds) {
      for (let xs = ss, fs = ds;;) {
        if (3 == xs.nodeType && fs < xs.nodeValue.length) return {
          node: xs,
          offset: fs
        };
        if (1 == xs.nodeType && fs < xs.childNodes.length) {
          if ("false" == xs.contentEditable) return null;
          xs = xs.childNodes[fs], fs = 0
        } else {
          if (!xs.parentNode || Ps(xs)) return null;
          fs = ks(xs) + 1, xs = xs.parentNode
        }
      }
    }
    Rs.safari && Rs.safari_version >= 26 && (xj = !1);
    class rj {
      constructor(ss, ds) {
        let xs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.node = ss, this.offset = ds, this.precise = xs
      }
      static before(ss, ds) {
        return new rj(ss.parentNode, ks(ss), ds)
      }
      static after(ss, ds) {
        return new rj(ss.parentNode, ks(ss) + 1, ds)
      }
    }
    var Ej = function(ss) {
      return ss[ss.LTR = 0] = "LTR", ss[ss.RTL = 1] = "RTL", ss
    }(Ej || (Ej = {}));
    const qj = Ej.LTR,
      Nj = Ej.RTL;

    function Kj(ss) {
      let ds = [];
      for (let xs = 0; xs < ss.length; xs++) ds.push(1 << +ss[xs]);
      return ds
    }
    const wj = Kj("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"),
      Lj = Kj("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333"),
      Vj = Object.create(null),
      Fj = [];
    for (let CB of ["()", "[]", "{}"]) {
      let ss = CB.charCodeAt(0),
        ds = CB.charCodeAt(1);
      Vj[ss] = ds, Vj[ds] = -ss
    }

    function ij(ss) {
      return ss <= 247 ? wj[ss] : 1424 <= ss && ss <= 1524 ? 2 : 1536 <= ss && ss <= 1785 ? Lj[ss - 1536] : 1774 <= ss && ss <= 2220 ? 4 : 8192 <= ss && ss <= 8204 ? 256 : 64336 <= ss && ss <= 65023 ? 4 : 1
    }
    const Oj = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/;
    class pj {
      get dir() {
        return this.level % 2 ? Nj : qj
      }
      constructor(ss, ds, xs) {
        this.from = ss, this.to = ds, this.level = xs
      }
      side(ss, ds) {
        return this.dir == ds == ss ? this.to : this.from
      }
      forward(ss, ds) {
        return ss == (this.dir == ds)
      }
      static find(ss, ds, xs, fs) {
        let Bs = -1;
        for (let Gs = 0; Gs < ss.length; Gs++) {
          let Ys = ss[Gs];
          if (Ys.from <= ds && Ys.to >= ds) {
            if (Ys.level == xs) return Gs;
            (Bs < 0 || (0 != fs ? fs < 0 ? Ys.from < ds : Ys.to > ds : ss[Bs].level > Ys.level)) && (Bs = Gs)
          }
        }
        if (Bs < 0) throw new RangeError("Index out of range");
        return Bs
      }
    }

    function uj(ss, ds) {
      if (ss.length != ds.length) return !1;
      for (let xs = 0; xs < ss.length; xs++) {
        let fs = ss[xs],
          Bs = ds[xs];
        if (fs.from != Bs.from || fs.to != Bs.to || fs.direction != Bs.direction || !uj(fs.inner, Bs.inner)) return !1
      }
      return !0
    }
    const gj = [];

    function ej(ss, ds, xs, fs, Bs, Gs, Ys) {
      let Xs = fs % 2 ? 2 : 1;
      if (fs % 2 == Bs % 2)
        for (let rs = ds, Es = 0; rs < xs;) {
          let ds = !0,
            qs = !1;
          if (Es == Gs.length || rs < Gs[Es].from) {
            let ss = gj[rs];
            ss != Xs && (ds = !1, qs = 16 == ss)
          }
          let Ns = ds || 1 != Xs ? null : [],
            Ks = ds ? fs : fs + 1,
            ws = rs;
          ss: for (;;)
            if (Es < Gs.length && ws == Gs[Es].from) {
              if (qs) break ss;
              let Ls = Gs[Es];
              if (!ds)
                for (let ss = Ls.to, ds = Es + 1;;) {
                  if (ss == xs) break ss;
                  if (!(ds < Gs.length && Gs[ds].from == ss)) {
                    if (gj[ss] == Xs) break ss;
                    break
                  }
                  ss = Gs[ds++].to
                }
              if (Es++, Ns) Ns.push(Ls);
              else {
                Ls.from > rs && Ys.push(new pj(rs, Ls.from, Ks)), Rj(ss, Ls.direction == qj != !(Ks % 2) ? fs + 1 : fs, Bs, Ls.inner, Ls.from, Ls.to, Ys), rs = Ls.to
              }
              ws = Ls.to
            } else {
              if (ws == xs || (ds ? gj[ws] != Xs : gj[ws] == Xs)) break;
              ws++
            } Ns ? ej(ss, rs, ws, fs + 1, Bs, Ns, Ys) : rs < ws && Ys.push(new pj(rs, ws, Ks)), rs = ws
        } else
          for (let rs = xs, Es = Gs.length; rs > ds;) {
            let xs = !0,
              qs = !1;
            if (!Es || rs > Gs[Es - 1].to) {
              let ss = gj[rs - 1];
              ss != Xs && (xs = !1, qs = 16 == ss)
            }
            let Ns = xs || 1 != Xs ? null : [],
              Ks = xs ? fs : fs + 1,
              ws = rs;
            ss: for (;;)
              if (Es && ws == Gs[Es - 1].to) {
                if (qs) break ss;
                let Ls = Gs[--Es];
                if (!xs)
                  for (let ss = Ls.from, xs = Es;;) {
                    if (ss == ds) break ss;
                    if (!xs || Gs[xs - 1].to != ss) {
                      if (gj[ss - 1] == Xs) break ss;
                      break
                    }
                    ss = Gs[--xs].from
                  }
                if (Ns) Ns.push(Ls);
                else {
                  Ls.to < rs && Ys.push(new pj(Ls.to, rs, Ks)), Rj(ss, Ls.direction == qj != !(Ks % 2) ? fs + 1 : fs, Bs, Ls.inner, Ls.from, Ls.to, Ys), rs = Ls.from
                }
                ws = Ls.from
              } else {
                if (ws == ds || (xs ? gj[ws - 1] != Xs : gj[ws - 1] == Xs)) break;
                ws--
              } Ns ? ej(ss, ws, rs, fs + 1, Bs, Ns, Ys) : ws < rs && Ys.push(new pj(ws, rs, Ks)), rs = ws
          }
    }

    function Rj(ss, ds, xs, fs, Bs, Gs, Ys) {
      let Xs = ds % 2 ? 2 : 1;
      ! function(ss, ds, xs, fs, Bs) {
        for (let Gs = 0; Gs <= fs.length; Gs++) {
          let Ys = Gs ? fs[Gs - 1].to : ds,
            Xs = Gs < fs.length ? fs[Gs].from : xs,
            rs = Gs ? 256 : Bs;
          for (let ds = Ys, xs = rs, fs = rs; ds < Xs; ds++) {
            let Bs = ij(ss.charCodeAt(ds));
            512 == Bs ? Bs = xs : 8 == Bs && 4 == fs && (Bs = 16), gj[ds] = 4 == Bs ? 2 : Bs, 7 & Bs && (fs = Bs), xs = Bs
          }
          for (let ss = Ys, ds = rs, fs = rs; ss < Xs; ss++) {
            let Bs = gj[ss];
            if (128 == Bs) ss < Xs - 1 && ds == gj[ss + 1] && 24 & ds ? Bs = gj[ss] = ds : gj[ss] = 256;
            else if (64 == Bs) {
              let Bs = ss + 1;
              for (; Bs < Xs && 64 == gj[Bs];) Bs++;
              let Gs = ss && 8 == ds || Bs < xs && 8 == gj[Bs] ? 1 == fs ? 1 : 8 : 256;
              for (let ds = ss; ds < Bs; ds++) gj[ds] = Gs;
              ss = Bs - 1
            } else 8 == Bs && 1 == fs && (gj[ss] = 1);
            ds = Bs, 7 & Bs && (fs = Bs)
          }
        }
      }(ss, Bs, Gs, fs, Xs),
      function(ss, ds, xs, fs, Bs) {
        let Gs = 1 == Bs ? 2 : 1;
        for (let Ys = 0, Xs = 0, rs = 0; Ys <= fs.length; Ys++) {
          let Es = Ys ? fs[Ys - 1].to : ds,
            qs = Ys < fs.length ? fs[Ys].from : xs;
          for (let ds, xs, fs, Ys = Es; Ys < qs; Ys++)
            if (xs = Vj[ds = ss.charCodeAt(Ys)])
              if (xs < 0) {
                for (let ss = Xs - 3; ss >= 0; ss -= 3)
                  if (Fj[ss + 1] == -xs) {
                    let ds = Fj[ss + 2],
                      xs = 2 & ds ? Bs : 4 & ds ? 1 & ds ? Gs : Bs : 0;
                    xs && (gj[Ys] = gj[Fj[ss]] = xs), Xs = ss;
                    break
                  }
              } else {
                if (189 == Fj.length) break;
                Fj[Xs++] = Ys, Fj[Xs++] = ds, Fj[Xs++] = rs
              }
          else if (2 == (fs = gj[Ys]) || 1 == fs) {
            let ss = fs == Bs;
            rs = ss ? 0 : 1;
            for (let ds = Xs - 3; ds >= 0; ds -= 3) {
              let xs = Fj[ds + 2];
              if (2 & xs) break;
              if (ss) Fj[ds + 2] |= 2;
              else {
                if (4 & xs) break;
                Fj[ds + 2] |= 4
              }
            }
          }
        }
      }(ss, Bs, Gs, fs, Xs),
      function(ss, ds, xs, fs) {
        for (let Bs = 0, Gs = fs; Bs <= xs.length; Bs++) {
          let Ys = Bs ? xs[Bs - 1].to : ss,
            Xs = Bs < xs.length ? xs[Bs].from : ds;
          for (let rs = Ys; rs < Xs;) {
            let Ys = gj[rs];
            if (256 == Ys) {
              let Ys = rs + 1;
              for (;;)
                if (Ys == Xs) {
                  if (Bs == xs.length) break;
                  Ys = xs[Bs++].to, Xs = Bs < xs.length ? xs[Bs].from : ds
                } else {
                  if (256 != gj[Ys]) break;
                  Ys++
                } let Es = 1 == Gs,
                qs = Es == (1 == (Ys < ds ? gj[Ys] : fs)) ? Es ? 1 : 2 : fs;
              for (let ds = Ys, fs = Bs, Gs = fs ? xs[fs - 1].to : ss; ds > rs;) ds == Gs && (ds = xs[--fs].from, Gs = fs ? xs[fs - 1].to : ss), gj[--ds] = qs;
              rs = Ys
            } else Gs = Ys, rs++
          }
        }
      }(Bs, Gs, fs, Xs), ej(ss, Bs, Gs, ds, xs, fs, Ys)
    }

    function Sj(ss, ds, xs) {
      if (!ss) return [new pj(0, 0, ds == Nj ? 1 : 0)];
      if (ds == qj && !xs.length && !Oj.test(ss)) return bj(ss.length);
      if (xs.length)
        for (; ss.length > gj.length;) gj[gj.length] = 256;
      let fs = [],
        Bs = ds == qj ? 0 : 1;
      return Rj(ss, Bs, Bs, xs, 0, ss.length, fs), fs
    }

    function bj(ss) {
      return [new pj(0, ss, 0)]
    }
    let Wj = "";

    function cj(ss, ds, xs, Bs, Gs) {
      var Ys;
      let Xs = Bs.head - ss.from,
        rs = pj.find(ds, Xs, null !== (Ys = Bs.bidiLevel) && void 0 !== Ys ? Ys : -1, Bs.assoc),
        Es = ds[rs],
        qs = Es.side(Gs, xs);
      if (Xs == qs) {
        let ss = rs += Gs ? 1 : -1;
        if (ss < 0 || ss >= ds.length) return null;
        Es = ds[rs = ss], Xs = Es.side(!Gs, xs), qs = Es.side(Gs, xs)
      }
      let Ns = (0, fs.W)(ss.text, Xs, Es.forward(Gs, xs));
      (Ns < Es.from || Ns > Es.to) && (Ns = qs), Wj = ss.text.slice(Math.min(Xs, Ns), Math.max(Xs, Ns));
      let Ks = rs == (Gs ? ds.length - 1 : 0) ? null : ds[rs + (Gs ? 1 : -1)];
      return Ks && Ns == qs && Ks.level + (Gs ? 0 : 1) < Es.level ? fs.j.cursor(Ks.side(!Gs, xs) + ss.from, Ks.forward(Gs, xs) ? 1 : -1, Ks.level) : fs.j.cursor(Ns + ss.from, Es.forward(Gs, xs) ? -1 : 1, Es.level)
    }

    function Hj(ss, ds, xs) {
      for (let fs = ds; fs < xs; fs++) {
        let ds = ij(ss.charCodeAt(fs));
        if (1 == ds) return qj;
        if (2 == ds || 4 == ds) return Nj
      }
      return qj
    }
    const vj = fs.r.define(),
      Uj = fs.r.define(),
      Tj = fs.r.define(),
      yj = fs.r.define(),
      Zj = fs.r.define(),
      Cj = fs.r.define(),
      Aj = fs.r.define(),
      zj = fs.r.define(),
      aj = fs.r.define(),
      lj = fs.r.define({
        combine: ss => ss.some((ss => ss))
      }),
      oj = fs.r.define({
        combine: ss => ss.some((ss => ss))
      }),
      mj = fs.r.define();
    class Ij {
      constructor(ss, ds, xs, fs, Bs) {
        let Gs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.range = ss, this.y = ds, this.x = xs, this.yMargin = fs, this.xMargin = Bs, this.isSnapshot = Gs
      }
      map(ss) {
        return ss.empty ? this : new Ij(this.range.map(ss), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
      clip(ss) {
        return this.range.to <= ss.doc.length ? this : new Ij(fs.j.cursor(ss.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
    }
    const Qj = fs.F.define({
        map: (ss, ds) => ss.map(ds)
      }),
      kj = fs.F.define();

    function Pj(ss, ds, xs) {
      let fs = ss.facet(yj);
      fs.length ? fs[0](ds) : window.onerror && window.onerror(String(ds), xs, void 0, void 0, ds) || (xs ? console.error(xs + ":", ds) : console.error(ds))
    }
    const nj = fs.r.define({
      combine: ss => !ss.length || ss[0]
    });
    let Mj = 0;
    const tj = fs.r.define({
      combine: ss => ss.filter(((ds, xs) => {
        for (let fs = 0; fs < xs; fs++)
          if (ss[fs].plugin == ds.plugin) return !1;
        return !0
      }))
    });
    class hj {
      constructor(ss, ds, xs, fs, Bs) {
        this.id = ss, this.create = ds, this.domEventHandlers = xs, this.domEventObservers = fs, this.baseExtensions = Bs(this), this.extension = this.baseExtensions.concat(tj.of({
          plugin: this,
          arg: void 0
        }))
      }
      of(ss) {
        return this.baseExtensions.concat(tj.of({
          plugin: this,
          arg: ss
        }))
      }
      static define(ss, ds) {
        const {
          eventHandlers: xs,
          eventObservers: fs,
          provide: Bs,
          Wx: Gs
        } = ds || {};
        return new hj(Mj++, ss, xs, fs, (ss => {
          let ds = [];
          return Gs && ds.push(dd.of((ds => {
            let xs = ds.plugin(ss);
            return xs ? Gs(xs) : Ts.none
          }))), Bs && ds.push(Bs(ss)), ds
        }))
      }
      static fromClass(ss, ds) {
        return hj.define(((ds, xs) => new ss(ds, xs)), ds)
      }
    }
    class Dj {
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
            } catch (ds) {
              if (Pj(ss.state, ds, "CodeMirror plugin crashed"), this.value.destroy) try {
                this.value.destroy()
              } catch (xs) {}
              this.deactivate()
            }
          }
        } else if (this.spec) try {
          this.value = this.spec.plugin.create(ss, this.spec.arg)
        } catch (ds) {
          Pj(ss.state, ds, "CodeMirror plugin crashed"), this.deactivate()
        }
        return this
      }
      destroy(ss) {
        var ds;
        if (null === (ds = this.value) || void 0 === ds ? void 0 : ds.destroy) try {
          this.value.destroy()
        } catch (xs) {
          Pj(ss.state, xs, "CodeMirror plugin crashed")
        }
      }
      deactivate() {
        this.spec = this.value = null
      }
    }
    const sd = fs.r.define(),
      jd = fs.r.define(),
      dd = fs.r.define(),
      xd = fs.r.define(),
      fd = fs.r.define(),
      Jd = fs.r.define(),
      Bd = fs.r.define();

    function Gd(ss, ds) {
      let xs = ss.state.facet(Bd);
      if (!xs.length) return xs;
      let Bs = xs.map((ds => ds instanceof Function ? ds(ss) : ds)),
        Gs = [];
      return fs.A.spans(Bs, ds.from, ds.to, {
        point() {},
        span(ss, xs, fs, Bs) {
          let Ys = ss - ds.from,
            Xs = xs - ds.from,
            rs = Gs;
          for (let Gs = fs.length - 1; Gs >= 0; Gs--, Bs--) {
            let ss, xs = fs[Gs].spec.bidiIsolate;
            if (null == xs && (xs = Hj(ds.text, Ys, Xs)), Bs > 0 && rs.length && (ss = rs[rs.length - 1]).to == Ys && ss.direction == xs) ss.to = Xs, rs = ss.inner;
            else {
              let ss = {
                from: Ys,
                to: Xs,
                direction: xs,
                inner: []
              };
              rs.push(ss), rs = ss.inner
            }
          }
        }
      }), Gs
    }
    const Yd = fs.r.define();

    function Xd(ss) {
      let ds = 0,
        xs = 0,
        fs = 0,
        Bs = 0;
      for (let Gs of ss.state.facet(Yd)) {
        let Ys = Gs(ss);
        Ys && (null != Ys.left && (ds = Math.max(ds, Ys.left)), null != Ys.right && (xs = Math.max(xs, Ys.right)), null != Ys.top && (fs = Math.max(fs, Ys.top)), null != Ys.bottom && (Bs = Math.max(Bs, Ys.bottom)))
      }
      return {
        left: ds,
        right: xs,
        top: fs,
        bottom: Bs
      }
    }
    const rd = fs.r.define();
    class Ed {
      constructor(ss, ds, xs, fs) {
        this.fromA = ss, this.toA = ds, this.fromB = xs, this.toB = fs
      }
      join(ss) {
        return new Ed(Math.min(this.fromA, ss.fromA), Math.max(this.toA, ss.toA), Math.min(this.fromB, ss.fromB), Math.max(this.toB, ss.toB))
      }
      addToSet(ss) {
        let ds = ss.length,
          xs = this;
        for (; ds > 0; ds--) {
          let fs = ss[ds - 1];
          if (!(fs.fromA > xs.toA)) {
            if (fs.toA < xs.fromA) break;
            xs = xs.join(fs), ss.splice(ds - 1, 1)
          }
        }
        return ss.splice(ds, 0, xs), ss
      }
      static extendWithRanges(ss, ds) {
        if (0 == ds.length) return ss;
        let xs = [];
        for (let fs = 0, Bs = 0, Gs = 0;;) {
          let Ys = fs < ss.length ? ss[fs].fromB : 1e9,
            Xs = Bs < ds.length ? ds[Bs] : 1e9,
            rs = Math.min(Ys, Xs);
          if (1e9 == rs) break;
          let Es = rs + Gs,
            qs = rs,
            Ns = Es;
          for (;;)
            if (Bs < ds.length && ds[Bs] <= qs) {
              let xs = ds[Bs + 1];
              Bs += 2, qs = Math.max(qs, xs);
              for (let ds = fs; ds < ss.length && ss[ds].fromB <= qs; ds++) Gs = ss[ds].toA - ss[ds].toB;
              Ns = Math.max(Ns, xs + Gs)
            } else {
              if (!(fs < ss.length && ss[fs].fromB <= qs)) break;
              {
                let ds = ss[fs++];
                qs = Math.max(qs, ds.toB), Ns = Math.max(Ns, ds.toA), Gs = ds.toA - ds.toB
              }
            } xs.push(new Ed(Es, Ns, rs, qs))
        }
        return xs
      }
    }
    class qd {
      constructor(ss, ds, xs) {
        this.view = ss, this.state = ds, this.transactions = xs, this.flags = 0, this.startState = ss.state, this.changes = fs.ChangeSet.empty(this.startState.doc.length);
        for (let fs of xs) this.changes = this.changes.compose(fs.changes);
        let Bs = [];
        this.changes.iterChangedRanges(((ss, ds, xs, fs) => Bs.push(new Ed(ss, ds, xs, fs)))), this.changedRanges = Bs
      }
      static create(ss, ds, xs) {
        return new qd(ss, ds, xs)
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
    const Nd = [];
    class Kd {
      constructor(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.dom = ss, this.length = ds, this.flags = xs, this.parent = null, ss.cmTile = this
      }
      get breakAfter() {
        return 1 & this.flags
      }
      get children() {
        return Nd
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
          ss && function(ss, ds) {
            for (let xs = ss.attributes.length - 1; xs >= 0; xs--) {
              let fs = ss.attributes[xs].name;
              null == ds[fs] && ss.removeAttribute(fs)
            }
            for (let xs in ds) {
              let fs = ds[xs];
              "style" == xs ? ss.style.cssText = fs : ss.getAttribute(xs) != fs && ss.setAttribute(xs, fs)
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
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.posAtStart;
        for (let xs of this.children) {
          if (xs == ss) return ds;
          ds += xs.length + xs.breakAfter
        }
        throw new RangeError("Invalid child in posBefore")
      }
      posAfter(ss) {
        return this.posBefore(ss) + ss.length
      }
      covers(ss) {
        return !0
      }
      coordsIn(ss, ds) {
        return null
      }
      domPosFor(ss, ds) {
        let xs = ks(this.dom),
          fs = this.length ? ss > 0 : ds > 0;
        return new rj(this.parent.dom, xs + (fs ? 1 : 0), 0 == ss || ss == this.length)
      }
      markDirty(ss) {
        this.flags &= -3, ss && (this.flags |= 4), this.parent && 2 & this.parent.flags && this.parent.markDirty(!1)
      }
      get overrideDOMText() {
        return null
      }
      get root() {
        for (let ss = this; ss; ss = ss.parent)
          if (ss instanceof Vd) return ss;
        return null
      }
      static get(ss) {
        return ss.cmTile
      }
    }
    class wd extends Kd {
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
        let ds, xs = this.dom,
          fs = null,
          Bs = (null === ss || void 0 === ss ? void 0 : ss.node) == xs ? ss : null,
          Gs = 0;
        for (let Ys of this.children) {
          if (Ys.sync(ss), Gs += Ys.length + Ys.breakAfter, ds = fs ? fs.nextSibling : xs.firstChild, Bs && ds != Ys.dom && (Bs.written = !0), Ys.dom.parentNode == xs)
            for (; ds && ds != Ys.dom;) ds = Ld(ds);
          else xs.insertBefore(Ys.dom, ds);
          fs = Ys.dom
        }
        for (ds = fs ? fs.nextSibling : xs.firstChild, Bs && ds && (Bs.written = !0); ds;) ds = Ld(ds);
        this.length = Gs
      }
    }

    function Ld(ss) {
      let ds = ss.nextSibling;
      return ss.parentNode.removeChild(ss), ds
    }
    class Vd extends wd {
      constructor(ss, ds) {
        super(ds), this.view = ss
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
          let ds = Kd.get(ss);
          if (ds && this.owns(ds)) return ds;
          ss = ss.parentNode
        }
      }
      blockTiles(ss) {
        for (let ds = [], xs = this, fs = 0, Bs = 0;;)
          if (fs == xs.children.length) {
            if (!ds.length) return;
            xs = xs.parent, xs.breakAfter && Bs++, fs = ds.pop()
          } else {
            let Gs = xs.children[fs++];
            if (Gs instanceof Fd) ds.push(fs), xs = Gs, fs = 0;
            else {
              let ds = Bs + Gs.length,
                xs = ss(Gs, Bs);
              if (void 0 !== xs) return xs;
              Bs = ds + Gs.breakAfter
            }
          }
      }
      resolveBlock(ss, ds) {
        let xs, fs, Bs = -1,
          Gs = -1;
        if (this.blockTiles(((Ys, Xs) => {
            let rs = Xs + Ys.length;
            if (ss >= Xs && ss <= rs) {
              if (Ys.isWidget() && ds >= -1 && ds <= 1) {
                if (32 & Ys.flags) return !0;
                16 & Ys.flags && (xs = void 0)
              }(Xs < ss || ss == rs && (ds < -1 ? Ys.length : Ys.covers(1))) && (!xs || !Ys.isWidget() && xs.isWidget()) && (xs = Ys, Bs = ss - Xs), (rs > ss || ss == Xs && (ds > 1 ? Ys.length : Ys.covers(-1))) && (!fs || !Ys.isWidget() && fs.isWidget()) && (fs = Ys, Gs = ss - Xs)
            }
          })), !xs && !fs) throw new Error("No tile at position " + ss);
        return xs && ds < 0 || !fs ? {
          tile: xs,
          offset: Bs
        } : {
          tile: fs,
          offset: Gs
        }
      }
    }
    class Fd extends wd {
      constructor(ss, ds) {
        super(ss), this.wrapper = ds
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
      static of (ss, ds) {
        let xs = new Fd(ds || document.createElement(ss.tagName), ss);
        return ds || (xs.flags |= 4), xs
      }
    }
    class Od extends wd {
      constructor(ss, ds) {
        super(ss), this.attrs = ds
      }
      isLine() {
        return !0
      }
      static start(ss, ds, xs) {
        let fs = new Od(ds || document.createElement("div"), ss);
        return ds && xs || (fs.flags |= 4), fs
      }
      get domAttrs() {
        return this.attrs
      }
      resolveInline(ss, ds, xs) {
        let fs = null,
          Bs = -1,
          Gs = null,
          Ys = -1;
        ! function ss(Xs, rs) {
          for (let Es = 0, qs = 0; Es < Xs.children.length && qs <= rs; Es++) {
            let Ns = Xs.children[Es],
              Ks = qs + Ns.length;
            Ks >= rs && (Ns.isComposite() ? ss(Ns, rs - qs) : (!Gs || Gs.isHidden && (ds > 0 || xs && pd(Gs, Ns))) && (Ks > rs || 32 & Ns.flags) ? (Gs = Ns, Ys = rs - qs) : (qs < rs || 16 & Ns.flags && !Ns.isHidden) && (fs = Ns, Bs = rs - qs)), qs = Ks
          }
        }(this, ss);
        let Xs = (ds < 0 ? fs : Gs) || fs || Gs;
        return Xs ? {
          tile: Xs,
          offset: Xs == fs ? Bs : Ys
        } : null
      }
      coordsIn(ss, ds) {
        let xs = this.resolveInline(ss, ds, !0);
        return xs ? xs.tile.coordsIn(Math.max(0, xs.offset), ds) : function(ss) {
          let ds = ss.dom.lastChild;
          if (!ds) return ss.dom.getBoundingClientRect();
          let xs = Is(ds);
          return xs[xs.length - 1] || null
        }(this)
      }
      domIn(ss, ds) {
        let xs = this.resolveInline(ss, ds);
        if (xs) {
          let {
            tile: ss,
            offset: fs
          } = xs;
          if (this.dom.contains(ss.dom)) return ss.isText() ? new rj(ss.dom, Math.min(ss.dom.nodeValue.length, fs)) : ss.domPosFor(fs, 16 & ss.flags ? 1 : 32 & ss.flags ? -1 : ds);
          let Bs = xs.tile.parent,
            Gs = !1;
          for (let ds of Bs.children) {
            if (Gs) return new rj(ds.dom, 0);
            ds == xs.tile && (Gs = !0)
          }
        }
        return new rj(this.dom, 0)
      }
    }

    function pd(ss, ds) {
      let xs = ss.coordsIn(0, 1),
        fs = ds.coordsIn(0, 1);
      return xs && fs && fs.top < xs.bottom
    }
    class ud extends wd {
      constructor(ss, ds) {
        super(ss), this.mark = ds
      }
      get domAttrs() {
        return this.mark.attrs
      }
      static of (ss, ds) {
        let xs = new ud(ds || document.createElement(ss.tagName), ss);
        return ds || (xs.flags |= 4), xs
      }
    }
    class gd extends Kd {
      constructor(ss, ds) {
        super(ss, ds.length), this.text = ds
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
      coordsIn(ss, ds) {
        let xs = this.dom.nodeValue.length;
        ss > xs && (ss = xs);
        let fs = ss,
          Bs = ss,
          Gs = 0;
        0 == ss && ds < 0 || ss == xs && ds >= 0 ? Rs.chrome || Rs.gecko || (ss ? (fs--, Gs = 1) : Bs < xs && (Bs++, Gs = -1)) : ds < 0 ? fs-- : Bs < xs && Bs++;
        let Ys = Jj(this.dom, fs, Bs).getClientRects();
        if (!Ys.length) return null;
        let Xs = Ys[(Gs ? Gs < 0 : ds >= 0) ? 0 : Ys.length - 1];
        return Rs.safari && !Gs && 0 == Xs.width && (Xs = Array.prototype.find.call(Ys, (ss => ss.width)) || Xs), Gs ? ts(Xs, Gs < 0) : Xs || null
      }
      static of (ss, ds) {
        let xs = new gd(ds || document.createTextNode(ss), ss);
        return ds || (xs.flags |= 2), xs
      }
    }
    class ed extends Kd {
      constructor(ss, ds, xs, fs) {
        super(ss, ds, fs), this.widget = xs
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
      coordsIn(ss, ds) {
        return this.coordsInWidget(ss, ds, !1)
      }
      coordsInWidget(ss, ds, xs) {
        let fs = this.widget.coordsAt(this.dom, ss, ds);
        if (fs) return fs;
        if (xs) return ts(this.dom.getBoundingClientRect(), this.length ? 0 == ss : ds <= 0);
        {
          let ds = this.dom.getClientRects(),
            xs = null;
          if (!ds.length) return null;
          let fs = !!(16 & this.flags) || !(32 & this.flags) && ss > 0;
          for (let Bs = fs ? ds.length - 1 : 0; xs = ds[Bs], !(ss > 0 ? 0 == Bs : Bs == ds.length - 1 || xs.top < xs.bottom); Bs += fs ? -1 : 1);
          return ts(xs, !fs)
        }
      }
      get overrideDOMText() {
        if (!this.length) return fs.H.empty;
        let {
          root: ss
        } = this;
        if (!ss) return fs.H.empty;
        let ds = this.posAtStart;
        return ss.view.state.doc.slice(ds, ds + this.length)
      }
      destroy() {
        super.destroy(), this.widget.destroy(this.dom)
      }
      static of (ss, ds, xs, fs, Bs) {
        return Bs || (Bs = ss.toDOM(ds), ss.editable || (Bs.contentEditable = "false")), new ed(Bs, xs, ss, fs)
      }
    }
    class Rd extends Kd {
      constructor(ss) {
        let ds = document.createElement("img");
        ds.className = "cm-widgetBuffer", ds.setAttribute("aria-hidden", "true"), super(ds, 0, ss)
      }
      get isHidden() {
        return !0
      }
      get overrideDOMText() {
        return fs.H.empty
      }
      coordsIn(ss) {
        return this.dom.getBoundingClientRect()
      }
    }
    class Sd {
      constructor(ss) {
        this.index = 0, this.beforeBreak = !1, this.parents = [], this.tile = ss
      }
      advance(ss, ds, xs) {
        let {
          tile: fs,
          index: Bs,
          beforeBreak: Gs,
          parents: Ys
        } = this;
        for (; ss || ds > 0;)
          if (fs.isComposite())
            if (Gs) {
              if (!ss) break;
              xs && xs.break(), ss--, Gs = !1
            } else if (Bs == fs.children.length) {
          if (!ss && !Ys.length) break;
          xs && xs.leave(fs), Gs = !!fs.breakAfter, ({
            tile: fs,
            index: Bs
          } = Ys.pop()), Bs++
        } else {
          let Xs = fs.children[Bs],
            rs = Xs.breakAfter;
          !(ds > 0 ? Xs.length <= ss : Xs.length < ss) || xs && !1 === xs.skip(Xs, 0, Xs.length) && Xs.isComposite ? (Ys.push({
            tile: fs,
            index: Bs
          }), fs = Xs, Bs = 0, xs && Xs.isComposite() && xs.enter(Xs)) : (Gs = !!rs, Bs++, ss -= Xs.length)
        } else if (Bs == fs.length) Gs = !!fs.breakAfter, ({
          tile: fs,
          index: Bs
        } = Ys.pop()), Bs++;
        else {
          if (!ss) break;
          {
            let ds = Math.min(ss, fs.length - Bs);
            xs && xs.skip(fs, Bs, Bs + ds), ss -= ds, Bs += ds
          }
        }
        return this.tile = fs, this.index = Bs, this.beforeBreak = Gs, this
      }
      get root() {
        return this.parents.length ? this.parents[0].tile : this.tile
      }
    }
    class bd {
      constructor(ss, ds, xs, fs) {
        this.from = ss, this.to = ds, this.wrapper = xs, this.rank = fs
      }
    }
    class Wd {
      constructor(ss, ds, xs) {
        this.cache = ss, this.root = ds, this.blockWrappers = xs, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.wrappers = [], this.wrapperPos = 0
      }
      addText(ss, ds, xs, fs) {
        var Bs;
        this.flushBuffer();
        let Gs = this.ensureMarks(ds, xs),
          Ys = Gs.lastChild;
        if (Ys && Ys.isText() && !(8 & Ys.flags) && Ys.length + ss.length < 512) {
          this.cache.reused.set(Ys, 2), (Gs.children[Gs.children.length - 1] = new gd(Ys.dom, Ys.text + ss)).parent = Gs
        } else Gs.append(fs || gd.of(ss, null === (Bs = this.cache.find(gd)) || void 0 === Bs ? void 0 : Bs.dom));
        this.pos += ss.length, this.afterWidget = null
      }
      addComposition(ss, ds) {
        let xs = this.curLine;
        xs.dom != ds.line.dom && (xs.setDOM(this.cache.reused.has(ds.line) ? Zd(ds.line.dom) : ds.line.dom), this.cache.reused.set(ds.line, 2));
        let fs = xs;
        for (let Ys = ds.marks.length - 1; Ys >= 0; Ys--) {
          let ss = ds.marks[Ys],
            xs = fs.lastChild;
          if (xs instanceof ud && xs.mark.eq(ss.mark)) xs.dom != ss.dom && xs.setDOM(Zd(ss.dom)), fs = xs;
          else {
            if (this.cache.reused.get(ss)) {
              let ds = Kd.get(ss.dom);
              ds && ds.setDOM(Zd(ss.dom))
            }
            let ds = ud.of(ss.mark, ss.dom);
            fs.append(ds), fs = ds
          }
          this.cache.reused.set(ss, 2)
        }
        let Bs = Kd.get(ss.text);
        Bs && this.cache.reused.set(Bs, 2);
        let Gs = new gd(ss.text, ss.text.nodeValue);
        Gs.flags |= 8, fs.append(Gs)
      }
      addInlineWidget(ss, ds, xs) {
        let fs = this.afterWidget && 48 & ss.flags && (48 & this.afterWidget.flags) == (48 & ss.flags);
        fs || this.flushBuffer();
        let Bs = this.ensureMarks(ds, xs);
        fs || 16 & ss.flags || Bs.append(this.getBuffer(1)), Bs.append(ss), this.pos += ss.length, this.afterWidget = ss
      }
      addMark(ss, ds, xs) {
        this.flushBuffer(), this.ensureMarks(ds, xs).append(ss), this.pos += ss.length, this.afterWidget = null
      }
      addBlockWidget(ss) {
        this.getBlockPos().append(ss), this.pos += ss.length, this.lastBlock = ss, this.endLine()
      }
      continueWidget(ss) {
        (this.afterWidget || this.lastBlock).length += ss, this.pos += ss
      }
      addLineStart(ss, ds) {
        var xs;
        ss || (ss = yd);
        let fs = Od.start(ss, ds || (null === (xs = this.cache.find(Od)) || void 0 === xs ? void 0 : xs.dom), !!ds);
        this.getBlockPos().append(this.lastBlock = this.curLine = fs)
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
      ensureMarks(ss, ds) {
        var xs;
        let fs = this.curLine;
        for (let Bs = ss.length - 1; Bs >= 0; Bs--) {
          let Gs, Ys = ss[Bs];
          if (ds > 0 && (Gs = fs.lastChild) && Gs instanceof ud && Gs.mark.eq(Ys)) fs = Gs, ds--;
          else {
            let ss = ud.of(Ys, null === (xs = this.cache.find(ud, (ss => ss.mark.eq(Ys)))) || void 0 === xs ? void 0 : xs.dom);
            fs.append(ss), fs = ss, ds = 0
          }
        }
        return fs
      }
      endLine() {
        if (this.curLine) {
          this.flushBuffer();
          let ss = this.curLine.lastChild;
          ss && Td(this.curLine, !1) && ("BR" == ss.dom.nodeName || !ss.isWidget() || Rs.ios && Td(this.curLine, !0)) || this.curLine.append(this.cache.findWidget(Ad, 0, 32) || new ed(Ad.toDOM(), 0, Ad, 32)), this.curLine = this.afterWidget = null
        }
      }
      updateBlockWrappers() {
        this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), this.wrappers.length = 0);
        for (let ss = this.wrappers.length - 1; ss >= 0; ss--) this.wrappers[ss].to < this.pos && this.wrappers.splice(ss, 1);
        for (let ss = this.blockWrappers; ss.value && ss.from <= this.pos; ss.next())
          if (ss.to >= this.pos) {
            let ds = new bd(ss.from, ss.to, ss.value, ss.rank),
              xs = this.wrappers.length;
            for (; xs > 0 && (this.wrappers[xs - 1].rank - ds.rank || this.wrappers[xs - 1].to - ds.to) < 0;) xs--;
            this.wrappers.splice(xs, 0, ds)
          } this.wrapperPos = this.pos
      }
      getBlockPos() {
        var ss;
        this.updateBlockWrappers();
        let ds = this.root;
        for (let xs of this.wrappers) {
          let fs = ds.lastChild;
          if (xs.from < this.pos && fs instanceof Fd && fs.wrapper.eq(xs.wrapper)) ds = fs;
          else {
            let fs = Fd.of(xs.wrapper, null === (ss = this.cache.find(Fd, (ss => ss.wrapper.eq(xs.wrapper)))) || void 0 === ss ? void 0 : ss.dom);
            ds.append(fs), ds = fs
          }
        }
        return ds
      }
      blockPosCovered() {
        let ss = this.lastBlock;
        return null != ss && !ss.breakAfter && (!ss.isWidget() || (160 & ss.flags) > 0)
      }
      getBuffer(ss) {
        let ds = 2 | (ss < 0 ? 16 : 32),
          xs = this.cache.find(Rd, void 0, 1);
        return xs && (xs.flags = ds), xs || new Rd(ds)
      }
      flushBuffer() {
        !this.afterWidget || 32 & this.afterWidget.flags || (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null)
      }
    }
    class cd {
      constructor(ss) {
        this.skipCount = 0, this.text = "", this.textOff = 0, this.cursor = ss.iter()
      }
      skip(ss) {
        this.textOff + ss <= this.text.length ? this.textOff += ss : (this.skipCount += ss - (this.text.length - this.textOff), this.text = "", this.textOff = 0)
      }
      next(ss) {
        if (this.textOff == this.text.length) {
          let {
            value: ds,
            lineBreak: xs,
            done: fs
          } = this.cursor.next(this.skipCount);
          if (this.skipCount = 0, fs) throw new Error("Ran out of text content when drawing inline views");
          this.text = ds;
          let Bs = this.textOff = Math.min(ss, ds.length);
          return xs ? null : ds.slice(0, Bs)
        }
        let ds = Math.min(this.text.length, this.textOff + ss),
          xs = this.text.slice(this.textOff, ds);
        return this.textOff = ds, xs
      }
    }
    const Hd = [ed, Od, gd, ud, Rd, Fd, Vd];
    for (let CB = 0; CB < Hd.length; CB++) Hd[CB].bucket = CB;
    class vd {
      constructor(ss) {
        this.view = ss, this.buckets = Hd.map((() => [])), this.index = Hd.map((() => 0)), this.reused = new Map
      }
      add(ss) {
        let ds = ss.constructor.bucket,
          xs = this.buckets[ds];
        xs.length < 6 ? xs.push(ss) : xs[this.index[ds] = (this.index[ds] + 1) % 6] = ss
      }
      find(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
          fs = ss.bucket,
          Bs = this.buckets[fs],
          Gs = this.index[fs];
        for (let Ys = Bs.length - 1; Ys >= 0; Ys--) {
          let ss = (Ys + Gs) % Bs.length,
            Xs = Bs[ss];
          if ((!ds || ds(Xs)) && !this.reused.has(Xs)) return Bs.splice(ss, 1), ss < Gs && this.index[fs]--, this.reused.set(Xs, xs), Xs
        }
        return null
      }
      findWidget(ss, ds, xs) {
        let fs = this.buckets[0];
        if (fs.length)
          for (let Bs = 0, Gs = 0;; Bs++) {
            if (Bs == fs.length) {
              if (Gs) return null;
              Gs = 1, Bs = 0
            }
            let Ys = fs[Bs];
            if (!this.reused.has(Ys) && (0 == Gs ? Ys.widget.compare(ss) : Ys.widget.constructor == ss.constructor && ss.updateDOM(Ys.dom, this.view, Ys.widget))) return fs.splice(Bs, 1), Bs < this.index[0] && this.index[0]--, Ys.widget == ss && Ys.length == ds && (497 & Ys.flags) == xs ? (this.reused.set(Ys, 1), Ys) : (this.reused.set(Ys, 2), new ed(Ys.dom, ds, ss, -498 & Ys.flags | xs))
          }
      }
      reuse(ss) {
        return this.reused.set(ss, 1), ss
      }
      maybeReuse(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        if (!this.reused.has(ss)) return this.reused.set(ss, ds), ss.dom
      }
      clear() {
        for (let ss = 0; ss < this.buckets.length; ss++) this.buckets[ss].length = this.index[ss] = 0
      }
    }
    class Ud {
      constructor(ss, ds, xs, Bs, Gs) {
        this.view = ss, this.Wx = Bs, this.disallowBlockEffectsFor = Gs, this.openWidget = !1, this.openMarks = 0, this.cache = new vd(ss), this.text = new cd(ss.state.doc), this.builder = new Wd(this.cache, new Vd(ss, ss.contentDOM), fs.A.iter(xs)), this.cache.reused.set(ds, 2), this.old = new Sd(ds), this.reuseWalker = {
          skip: (ss, ds, xs) => {
            if (this.cache.add(ss), ss.isComposite()) return !1
          },
          enter: ss => this.cache.add(ss),
          leave: () => {},
          break: () => {}
        }
      }
      run(ss, ds) {
        let xs = ds && this.getCompositionContext(ds.text);
        for (let fs = 0, Bs = 0, Gs = 0;;) {
          let Ys = Gs < ss.length ? ss[Gs++] : null,
            Xs = Ys ? Ys.fromA : this.old.root.length;
          if (Xs > fs) {
            let ss = Xs - fs;
            this.preserve(ss, !Gs, !Ys), fs = Xs, Bs += ss
          }
          if (!Ys) break;
          ds && Ys.fromA <= ds.range.fromA && Ys.toA >= ds.range.toA ? (this.forward(Ys.fromA, ds.range.fromA, ds.range.fromA < ds.range.toA ? 1 : -1), this.emit(Bs, ds.range.fromB), this.cache.clear(), this.builder.addComposition(ds, xs), this.text.skip(ds.range.toB - ds.range.fromB), this.forward(ds.range.fromA, Ys.toA), this.emit(ds.range.toB, Ys.toB)) : (this.forward(Ys.fromA, Ys.toA), this.emit(Bs, Ys.toB)), Bs = Ys.toB, fs = Ys.toA
        }
        return this.builder.curLine && this.builder.endLine(), this.builder.root
      }
      preserve(ss, ds, xs) {
        let fs = function(ss) {
            let ds = [];
            for (let xs = ss.parents.length; xs > 1; xs--) {
              let fs = xs == ss.parents.length ? ss.tile : ss.parents[xs].tile;
              fs instanceof ud && ds.push(fs.mark)
            }
            return ds
          }(this.old),
          Bs = this.openMarks;
        this.old.advance(ss, xs ? 1 : -1, {
          skip: (ss, ds, xs) => {
            if (ss.isWidget())
              if (this.openWidget) this.builder.continueWidget(xs - ds);
              else {
                let Gs = xs > 0 || ds < ss.length ? ed.of(ss.widget, this.view, xs - ds, 496 & ss.flags, this.cache.maybeReuse(ss)) : this.cache.reuse(ss);
                256 & Gs.flags ? (Gs.flags &= -2, this.builder.addBlockWidget(Gs)) : (this.builder.ensureLine(null), this.builder.addInlineWidget(Gs, fs, Bs), Bs = fs.length)
              }
            else if (ss.isText()) this.builder.ensureLine(null), ds || xs != ss.length || this.cache.reused.has(ss) ? (this.cache.add(ss), this.builder.addText(ss.text.slice(ds, xs), fs, Bs)) : this.builder.addText(ss.text, fs, Bs, this.cache.reuse(ss)), Bs = fs.length;
            else if (ss.isLine()) ss.flags &= -2, this.cache.reused.set(ss, 1), this.builder.addLine(ss);
            else if (ss instanceof Rd) this.cache.add(ss);
            else {
              if (!(ss instanceof ud)) return !1;
              this.builder.ensureLine(null), this.builder.addMark(ss, fs, Bs), this.cache.reused.set(ss, 1), Bs = fs.length
            }
            this.openWidget = !1
          },
          enter: ss => {
            ss.isLine() ? this.builder.addLineStart(ss.attrs, this.cache.maybeReuse(ss)) : (this.cache.add(ss), ss instanceof ud && fs.unshift(ss.mark)), this.openWidget = !1
          },
          leave: ss => {
            ss.isLine() ? fs.length && (fs.length = Bs = 0) : ss instanceof ud && (fs.shift(), Bs = Math.min(Bs, fs.length))
          },
          break: () => {
            this.builder.addBreak(), this.openWidget = !1
          }
        }), this.text.skip(ss)
      }
      emit(ss, ds) {
        let xs = null,
          Bs = this.builder,
          Gs = 0,
          Ys = fs.A.spans(this.Wx, ss, ds, {
            point: (ss, ds, fs, Ys, Xs, rs) => {
              if (fs instanceof Cs) {
                if (this.disallowBlockEffectsFor[rs]) {
                  if (fs.block) throw new RangeError("Block decorations may not be specified via plugins");
                  if (ds > this.view.state.doc.lineAt(ss).to) throw new RangeError("Decorations that replace line breaks may not be specified via plugins")
                }
                if (Gs = Ys.length, Xs > Ys.length) Bs.continueWidget(ds - ss);
                else {
                  let Gs = fs.widget || (fs.block ? Cd.block : Cd.inline),
                    rs = function(ss) {
                      let ds = ss.isReplace ? (ss.startSide < 0 ? 64 : 0) | (ss.endSide > 0 ? 128 : 0) : ss.startSide > 0 ? 32 : 16;
                      ss.block && (ds |= 256);
                      return ds
                    }(fs),
                    Es = this.cache.findWidget(Gs, ds - ss, rs) || ed.of(Gs, this.view, ds - ss, rs);
                  fs.block ? (fs.startSide > 0 && Bs.addLineStartIfNotCovered(xs), Bs.addBlockWidget(Es)) : (Bs.ensureLine(xs), Bs.addInlineWidget(Es, Ys, Xs))
                }
                xs = null
              } else xs = function(ss, ds) {
                let xs = ds.spec.attributes,
                  fs = ds.spec.class;
                if (!xs && !fs) return ss;
                ss || (ss = {
                  class: "cm-line"
                });
                xs && Ss(xs, ss);
                fs && (ss.class += " " + fs);
                return ss
              }(xs, fs);
              ds > ss && this.text.skip(ds - ss)
            },
            span: (ss, ds, fs, Gs) => {
              for (let Ys = ss; Ys < ds;) {
                let Xs = this.text.next(Math.min(512, ds - Ys));
                null == Xs ? (Bs.addLineStartIfNotCovered(xs), Bs.addBreak(), Ys++) : (Bs.ensureLine(xs), Bs.addText(Xs, fs, Ys == ss ? Gs : fs.length), Ys += Xs.length), xs = null
              }
            }
          });
        Bs.addLineStartIfNotCovered(xs), this.openWidget = Ys > Gs, this.openMarks = Ys
      }
      forward(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        ds - ss <= 10 ? this.old.advance(ds - ss, xs, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(ds - ss - 10, -1), this.old.advance(5, xs, this.reuseWalker))
      }
      getCompositionContext(ss) {
        let ds = [],
          xs = null;
        for (let fs = ss.parentNode;; fs = fs.parentNode) {
          let ss = Kd.get(fs);
          if (fs == this.view.contentDOM) break;
          ss instanceof ud ? ds.push(ss) : (null === ss || void 0 === ss ? void 0 : ss.isLine()) ? xs = ss : ss instanceof Fd || ("DIV" != fs.nodeName || xs || fs == this.view.contentDOM ? xs || ds.push(ud.of(new ys({
            tagName: fs.nodeName.toLowerCase(),
            attributes: Hs(fs)
          }), fs)) : xs = new Od(fs, yd))
        }
        return {
          line: xs,
          marks: ds
        }
      }
    }

    function Td(ss, ds) {
      let xs = ss => {
        for (let fs of ss.children)
          if ((ds ? fs.isText() : fs.length) || xs(fs)) return !0;
        return !1
      };
      return xs(ss)
    }
    const yd = {
      class: "cm-line"
    };

    function Zd(ss) {
      let ds = Kd.get(ss);
      return ds && ds.setDOM(ss.cloneNode()), ss
    }
    class Cd extends vs {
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
    Cd.inline = new Cd("span"), Cd.block = new Cd("div");
    const Ad = new class extends vs {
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
    class zd {
      constructor(ss) {
        this.view = ss, this.Wx = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = Ts.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidthTo = 0, this.impreciseAnchor = null, this.impreciseHead = null, this.forceSelection = !1, this.lastUpdate = Date.now(), this.updateDeco(), this.tile = new Vd(ss, ss.contentDOM), this.updateInner([new Ed(0, 0, 0, ss.state.doc.length)], null)
      }
      update(ss) {
        var ds;
        let xs = ss.changedRanges;
        this.minWidth > 0 && xs.length && (xs.every((ss => {
          let {
            fromA: ds,
            toA: xs
          } = ss;
          return xs < this.minWidthFrom || ds > this.minWidthTo
        })) ? (this.minWidthFrom = ss.changes.mapPos(this.minWidthFrom, 1), this.minWidthTo = ss.changes.mapPos(this.minWidthTo, 1)) : this.minWidth = this.minWidthFrom = this.minWidthTo = 0), this.updateEditContextFormatting(ss);
        let Bs = -1;
        this.view.inputState.composing >= 0 && !this.view.observer.editContext && ((null === (ds = this.domChanged) || void 0 === ds ? void 0 : ds.newSel) ? Bs = this.domChanged.newSel.head : function(ss, ds) {
          let xs = !1;
          ds && ss.iterChangedRanges(((ss, fs) => {
            ss < ds.to && fs > ds.from && (xs = !0)
          }));
          return xs
        }(ss.changes, this.hasComposition) || ss.selectionSet || (Bs = ss.state.selection.main.head));
        let Gs = Bs > -1 ? function(ss, ds, xs) {
          let fs = od(ss, xs);
          if (!fs) return null;
          let {
            node: Bs,
            from: Gs,
            to: Ys
          } = fs, Xs = Bs.nodeValue;
          if (/[\n\r]/.test(Xs)) return null;
          if (ss.state.doc.sliceString(fs.from, fs.to) != Xs) return null;
          let rs = ds.invertedDesc;
          return {
            range: new Ed(rs.mapPos(Gs), rs.mapPos(Ys), Gs, Ys),
            text: Bs
          }
        }(this.view, ss.changes, Bs) : null;
        if (this.domChanged = null, this.hasComposition) {
          let {
            from: ds,
            to: fs
          } = this.hasComposition;
          xs = new Ed(ds, fs, ss.changes.mapPos(ds, -1), ss.changes.mapPos(fs, 1)).addToSet(xs.slice())
        }
        this.hasComposition = Gs ? {
          from: Gs.range.fromB,
          to: Gs.range.toB
        } : null, (Rs.ie || Rs.chrome) && !Gs && ss && ss.state.doc.lines != ss.startState.doc.lines && (this.forceSelection = !0);
        let Ys = this.Wx,
          Xs = this.blockWrappers;
        this.updateDeco();
        let rs = function(ss, ds, xs) {
          let Bs = new md;
          return fs.A.compare(ss, ds, xs, Bs), Bs.changes
        }(Ys, this.Wx, ss.changes);
        rs.length && (xs = Ed.extendWithRanges(xs, rs));
        let Es = function(ss, ds, xs) {
          let Bs = new Id;
          return fs.A.compare(ss, ds, xs, Bs), Bs.changes
        }(Xs, this.blockWrappers, ss.changes);
        return Es.length && (xs = Ed.extendWithRanges(xs, Es)), Gs && !xs.some((ss => ss.fromA <= Gs.range.fromA && ss.toA >= Gs.range.toA)) && (xs = Gs.range.addToSet(xs.slice())), !(2 & this.tile.flags && 0 == xs.length) && (this.updateInner(xs, Gs), ss.transactions.length && (this.lastUpdate = Date.now()), !0)
      }
      updateInner(ss, ds) {
        this.view.viewState.mustMeasureContent = !0;
        let {
          observer: xs
        } = this.view;
        xs.ignore((() => {
          if (ds || ss.length) {
            let xs = this.tile,
              fs = new Ud(this.view, xs, this.blockWrappers, this.Wx, this.dynamicDecorationMap);
            ds && Kd.get(ds.text) && fs.cache.reused.set(Kd.get(ds.text), 2), this.tile = fs.run(ss, ds), ld(xs, fs.cache.reused)
          }
          this.tile.dom.style.height = this.view.viewState.contentHeight / this.view.scaleY + "px", this.tile.dom.style.flexBasis = this.minWidth ? this.minWidth + "px" : "";
          let fs = Rs.chrome || Rs.ios ? {
            node: xs.selectionRange.focusNode,
            written: !1
          } : void 0;
          this.tile.sync(fs), !fs || !fs.written && xs.selectionRange.focusNode == fs.node && this.tile.dom.contains(fs.node) || (this.forceSelection = !0), this.tile.dom.style.height = ""
        }));
        let fs = [];
        if (this.view.viewport.from || this.view.viewport.to < this.view.state.doc.length)
          for (let Bs of this.tile.children) Bs.isWidget() && Bs.widget instanceof Qd && fs.push(Bs.dom);
        xs.updateGaps(fs)
      }
      updateEditContextFormatting(ss) {
        this.editContextFormatting = this.editContextFormatting.map(ss.changes);
        for (let ds of ss.transactions)
          for (let ss of ds.effects) ss.is(kj) && (this.editContextFormatting = ss.value)
      }
      updateSelection() {
        let ss = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this.view.observer.selectionRange.focusNode || this.view.observer.readSelectionRange();
        let {
          dom: ds
        } = this.tile, xs = this.view.root.activeElement, fs = xs == ds, Bs = !fs && !(this.view.state.facet(nj) || ds.tabIndex > -1) && ms(ds, this.view.observer.selectionRange) && !(xs && ds.contains(xs));
        if (!(fs || ss || Bs)) return;
        let Gs = this.forceSelection;
        this.forceSelection = !1;
        let Ys, Xs, rs = this.view.state.selection.main;
        if (rs.empty ? Xs = Ys = this.inlineDOMNearPos(rs.anchor, rs.assoc || 1) : (Xs = this.inlineDOMNearPos(rs.head, rs.head == rs.from ? 1 : -1), Ys = this.inlineDOMNearPos(rs.anchor, rs.anchor == rs.from ? 1 : -1)), Rs.gecko && rs.empty && !this.hasComposition && (1 == (Es = Ys).node.nodeType && Es.node.firstChild && (0 == Es.offset || "false" == Es.node.childNodes[Es.offset - 1].contentEditable) && (Es.offset == Es.node.childNodes.length || "false" == Es.node.childNodes[Es.offset].contentEditable))) {
          let ss = document.createTextNode("");
          this.view.observer.ignore((() => Ys.node.insertBefore(ss, Ys.node.childNodes[Ys.offset] || null))), Ys = Xs = new rj(ss, 0), Gs = !0
        }
        var Es;
        let qs = this.view.observer.selectionRange;
        !Gs && qs.focusNode && (Qs(Ys.node, Ys.offset, qs.anchorNode, qs.anchorOffset) && Qs(Xs.node, Xs.offset, qs.focusNode, qs.focusOffset) || this.suppressWidgetCursorChange(qs, rs)) || (this.view.observer.ignore((() => {
          Rs.android && Rs.chrome && ds.contains(qs.focusNode) && function(ss, ds) {
            for (let xs = ss; xs && xs != ds; xs = xs.assignedSlot || xs.parentNode)
              if (1 == xs.nodeType && "false" == xs.contentEditable) return !0;
            return !1
          }(qs.focusNode, ds) && (ds.blur(), ds.focus({
            preventScroll: !0
          }));
          let ss = ls(this.view.root);
          if (ss)
            if (rs.empty) {
              if (Rs.gecko) {
                let ss = (fs = Ys.node, Gs = Ys.offset, 1 != fs.nodeType ? 0 : (Gs && "false" == fs.childNodes[Gs - 1].contentEditable ? 1 : 0) | (Gs < fs.childNodes.length && "false" == fs.childNodes[Gs].contentEditable ? 2 : 0));
                if (ss && 3 != ss) {
                  let ds = (1 == ss ? Yj : Xj)(Ys.node, Ys.offset);
                  ds && (Ys = new rj(ds.node, ds.offset))
                }
              }
              ss.collapse(Ys.node, Ys.offset), null != rs.bidiLevel && void 0 !== ss.caretBidiLevel && (ss.caretBidiLevel = rs.bidiLevel)
            } else if (ss.extend) {
            ss.collapse(Ys.node, Ys.offset);
            try {
              ss.extend(Xs.node, Xs.offset)
            } catch (Es) {}
          } else {
            let ds = document.createRange();
            rs.anchor > rs.head && ([Ys, Xs] = [Xs, Ys]), ds.setEnd(Xs.node, Xs.offset), ds.setStart(Ys.node, Ys.offset), ss.removeAllRanges(), ss.addRange(ds)
          } else;
          var fs, Gs;
          Bs && this.view.root.activeElement == ds && (ds.blur(), xs && xs.focus())
        })), this.view.observer.setSelectionRange(Ys, Xs)), this.impreciseAnchor = Ys.precise ? null : new rj(qs.anchorNode, qs.anchorOffset), this.impreciseHead = Xs.precise ? null : new rj(qs.focusNode, qs.focusOffset)
      }
      suppressWidgetCursorChange(ss, ds) {
        return this.hasComposition && ds.empty && Qs(ss.focusNode, ss.focusOffset, ss.anchorNode, ss.anchorOffset) && this.posFromDOM(ss.focusNode, ss.focusOffset) == ds.head
      }
      enforceCursorAssoc() {
        if (this.hasComposition) return;
        let {
          view: ss
        } = this, ds = ss.state.selection.main, xs = ls(ss.root), {
          anchorNode: fs,
          anchorOffset: Bs
        } = ss.observer.selectionRange;
        if (!xs || !ds.empty || !ds.assoc || !xs.modify) return;
        let Gs = this.lineAt(ds.head, ds.assoc);
        if (!Gs) return;
        let Ys = Gs.posAtStart;
        if (ds.head == Ys || ds.head == Ys + Gs.length) return;
        let Xs = this.coordsAt(ds.head, -1),
          rs = this.coordsAt(ds.head, 1);
        if (!Xs || !rs || Xs.bottom > rs.top) return;
        let Es = this.domAtPos(ds.head + ds.assoc, ds.assoc);
        xs.collapse(Es.node, Es.offset), xs.modify("move", ds.assoc < 0 ? "forward" : "backward", "lineboundary"), ss.observer.readSelectionRange();
        let qs = ss.observer.selectionRange;
        ss.docView.posFromDOM(qs.anchorNode, qs.anchorOffset) != ds.from && xs.collapse(fs, Bs)
      }
      posFromDOM(ss, ds) {
        let xs = this.tile.nearest(ss);
        if (!xs) return 2 & this.tile.dom.compareDocumentPosition(ss) ? 0 : this.view.state.doc.length;
        let fs = xs.posAtStart;
        if (!xs.isComposite()) return xs.isText() ? ss == xs.dom ? fs + ds : fs + (ds ? xs.length : 0) : fs;
        {
          let Bs;
          if (ss == xs.dom) Bs = xs.dom.childNodes[ds];
          else {
            let fs = 0 == Ms(ss) ? 0 : 0 == ds ? -1 : 1;
            for (;;) {
              let ds = ss.parentNode;
              if (ds == xs.dom) break;
              0 == fs && ds.firstChild != ds.lastChild && (fs = ss == ds.firstChild ? -1 : 1), ss = ds
            }
            Bs = fs < 0 ? ss : ss.nextSibling
          }
          if (Bs == xs.dom.firstChild) return fs;
          for (; Bs && !Kd.get(Bs);) Bs = Bs.nextSibling;
          if (!Bs) return fs + xs.length;
          for (let ss = 0, ds = fs;; ss++) {
            let fs = xs.children[ss];
            if (fs.dom == Bs) return ds;
            ds += fs.length + fs.breakAfter
          }
        }
      }
      domAtPos(ss, ds) {
        let {
          tile: xs,
          offset: fs
        } = this.tile.resolveBlock(ss, ds);
        return xs.isWidget() ? xs.domPosFor(ss, ds) : xs.domIn(fs, ds)
      }
      inlineDOMNearPos(ss, ds) {
        let xs, fs, Bs = -1,
          Gs = !1,
          Ys = -1,
          Xs = !1;
        return this.tile.blockTiles(((ds, rs) => {
          if (ds.isWidget()) {
            if (32 & ds.flags && rs >= ss) return !0;
            16 & ds.flags && (Gs = !0)
          } else {
            let Es = rs + ds.length;
            if (rs <= ss && (xs = ds, Bs = ss - rs, Gs = Es < ss), Es >= ss && !fs && (fs = ds, Ys = ss - rs, Xs = rs > ss), rs > ss && fs) return !0
          }
        })), xs || fs ? (Gs && fs ? xs = null : Xs && xs && (fs = null), xs && ds < 0 || !fs ? xs.domIn(Bs, ds) : fs.domIn(Ys, ds)) : this.domAtPos(ss, ds)
      }
      coordsAt(ss, ds) {
        let {
          tile: xs,
          offset: fs
        } = this.tile.resolveBlock(ss, ds);
        return xs.isWidget() ? xs.widget instanceof Qd ? null : xs.coordsInWidget(fs, ds, !0) : xs.coordsIn(fs, ds)
      }
      lineAt(ss, ds) {
        let {
          tile: xs
        } = this.tile.resolveBlock(ss, ds);
        return xs.isLine() ? xs : null
      }
      coordsForChar(ss) {
        let {
          tile: ds,
          offset: xs
        } = this.tile.resolveBlock(ss, 1);
        if (!ds.isLine()) return null;
        return function ss(ds, xs) {
          if (ds.isComposite())
            for (let fs of ds.children) {
              if (fs.length >= xs) {
                let ds = ss(fs, xs);
                if (ds) return ds
              }
              if ((xs -= fs.length) < 0) break
            } else if (ds.isText() && xs < ds.length) {
              let ss = (0, fs.W)(ds.text, xs);
              if (ss == xs) return null;
              let Bs = Jj(ds.dom, xs, ss).getClientRects();
              for (let ds = 0; ds < Bs.length; ds++) {
                let ss = Bs[ds];
                if (ds == Bs.length - 1 || ss.top < ss.bottom && ss.left < ss.right) return ss
              }
            } return null
        }(ds, xs)
      }
      measureVisibleLineHeights(ss) {
        let ds = [],
          {
            from: xs,
            to: fs
          } = ss,
          Bs = this.view.contentDOM.clientWidth,
          Gs = Bs > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1,
          Ys = -1,
          Xs = this.view.textDirection == Ej.LTR,
          rs = 0,
          Es = (ss, qs, Ns) => {
            for (let Ks = 0; Ks < ss.children.length && !(qs > fs); Ks++) {
              let fs = ss.children[Ks],
                ws = qs + fs.length,
                Ls = fs.dom.getBoundingClientRect(),
                {
                  height: Vs
                } = Ls;
              if (Ns && !Ks && (rs += Ls.top - Ns.top), fs instanceof Fd) ws > xs && Es(fs, qs, Ls);
              else if (qs >= xs && (rs > 0 && ds.push(-rs), ds.push(Vs + rs), rs = 0, Gs)) {
                let ss = fs.dom.lastChild,
                  ds = ss ? Is(ss) : [];
                if (ds.length) {
                  let ss = ds[ds.length - 1],
                    xs = Xs ? ss.right - Ls.left : Ls.right - ss.left;
                  xs > Ys && (Ys = xs, this.minWidth = Bs, this.minWidthFrom = qs, this.minWidthTo = ws)
                }
              }
              Ns && Ks == ss.children.length - 1 && (rs += Ns.bottom - Ls.bottom), qs = ws + fs.breakAfter
            }
          };
        return Es(this.tile, 0, null), ds
      }
      textDirectionAt(ss) {
        let {
          tile: ds
        } = this.tile.resolveBlock(ss, 1);
        return "rtl" == getComputedStyle(ds.dom).direction ? Ej.RTL : Ej.LTR
      }
      measureTextSize() {
        let ss = this.tile.blockTiles((ss => {
          if (ss.isLine() && ss.children.length && ss.length <= 20) {
            let ds, xs = 0;
            for (let fs of ss.children) {
              if (!fs.isText() || /[^ -~]/.test(fs.text)) return;
              let ss = Is(fs.dom);
              if (1 != ss.length) return;
              xs += ss[0].width, ds = ss[0].height
            }
            if (xs) return {
              lineHeight: ss.dom.getBoundingClientRect().height,
              charWidth: xs / ss.length,
              textHeight: ds
            }
          }
        }));
        if (ss) return ss;
        let ds, xs, fs, Bs = document.createElement("div");
        return Bs.className = "cm-line", Bs.style.width = "99999px", Bs.style.position = "absolute", Bs.textContent = "abc def ghi jkl mno pqr stu", this.view.observer.ignore((() => {
          this.tile.dom.appendChild(Bs);
          let ss = Is(Bs.firstChild)[0];
          ds = Bs.getBoundingClientRect().height, xs = ss && ss.width ? ss.width / 27 : 7, fs = ss && ss.height ? ss.height : ds, Bs.remove()
        })), {
          lineHeight: ds,
          charWidth: xs,
          textHeight: fs
        }
      }
      computeBlockGapDeco() {
        let ss = [],
          ds = this.view.viewState;
        for (let xs = 0, fs = 0;; fs++) {
          let Bs = fs == ds.viewports.length ? null : ds.viewports[fs],
            Gs = Bs ? Bs.from - 1 : this.view.state.doc.length;
          if (Gs > xs) {
            let fs = (ds.lineBlockAt(Gs).bottom - ds.lineBlockAt(xs).top) / this.view.scaleY;
            ss.push(Ts.replace({
              widget: new Qd(fs),
              block: !0,
              inclusive: !0,
              isBlockGap: !0
            }).range(xs, Gs))
          }
          if (!Bs) break;
          xs = Bs.to + 1
        }
        return Ts.set(ss)
      }
      updateDeco() {
        let ss = 1,
          ds = this.view.state.facet(dd).map((ds => (this.dynamicDecorationMap[ss++] = "function" == typeof ds) ? ds(this.view) : ds)),
          xs = !1,
          Bs = this.view.state.facet(fd).map(((ss, ds) => {
            let fs = "function" == typeof ss;
            return fs && (xs = !0), fs ? ss(this.view) : ss
          }));
        for (Bs.length && (this.dynamicDecorationMap[ss++] = xs, ds.push(fs.A.join(Bs))), this.Wx = [this.editContextFormatting, ...ds, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco]; ss < this.Wx.length;) this.dynamicDecorationMap[ss++] = !1;
        this.blockWrappers = this.view.state.facet(xd).map((ss => "function" == typeof ss ? ss(this.view) : ss))
      }
      scrollIntoView(ss) {
        var ds;
        if (ss.isSnapshot) {
          let ds = this.view.viewState.lineBlockAt(ss.range.head);
          return this.view.scrollDOM.scrollTop = ds.top - ss.yMargin, void(this.view.scrollDOM.scrollLeft = ss.xMargin)
        }
        for (let qs of this.view.state.facet(mj)) try {
          if (qs(this.view, ss.range, ss)) return !0
        } catch (Es) {
          Pj(this.view.state, Es, "scroll handler")
        }
        let xs, {
            range: fs
          } = ss,
          Bs = this.coordsAt(fs.head, null !== (ds = fs.assoc) && void 0 !== ds ? ds : fs.empty ? 0 : fs.head > fs.anchor ? -1 : 1);
        if (!Bs) return;
        !fs.empty && (xs = this.coordsAt(fs.anchor, fs.anchor > fs.head ? -1 : 1)) && (Bs = {
          left: Math.min(Bs.left, xs.left),
          top: Math.min(Bs.top, xs.top),
          right: Math.max(Bs.right, xs.right),
          bottom: Math.max(Bs.bottom, xs.bottom)
        });
        let Gs = Xd(this.view),
          Ys = {
            left: Bs.left - Gs.left,
            top: Bs.top - Gs.top,
            right: Bs.right + Gs.right,
            bottom: Bs.bottom + Gs.bottom
          },
          {
            offsetWidth: Xs,
            offsetHeight: rs
          } = this.view.scrollDOM;
        if (function(ss, ds, xs, fs, Bs, Gs, Ys, Xs) {
            let rs = ss.ownerDocument,
              Es = rs.defaultView || window;
            for (let qs = ss, Ns = !1; qs && !Ns;)
              if (1 == qs.nodeType) {
                let ss, Ks = qs == rs.body,
                  ws = 1,
                  Ls = 1;
                if (Ks) ss = hs(Es);
                else {
                  if (/^(fixed|sticky)$/.test(getComputedStyle(qs).position) && (Ns = !0), qs.scrollHeight <= qs.clientHeight && qs.scrollWidth <= qs.clientWidth) {
                    qs = qs.assignedSlot || qs.parentNode;
                    continue
                  }
                  let ds = qs.getBoundingClientRect();
                  ({
                    scaleX: ws,
                    scaleY: Ls
                  } = Ds(qs, ds)), ss = {
                    left: ds.left,
                    right: ds.left + qs.clientWidth * ws,
                    top: ds.top,
                    bottom: ds.top + qs.clientHeight * Ls
                  }
                }
                let Vs = 0,
                  Fs = 0;
                if ("nearest" == Bs) ds.top < ss.top + Ys ? (Fs = ds.top - (ss.top + Ys), xs > 0 && ds.bottom > ss.bottom + Fs && (Fs = ds.bottom - ss.bottom + Ys)) : ds.bottom > ss.bottom - Ys && (Fs = ds.bottom - ss.bottom + Ys, xs < 0 && ds.top - Fs < ss.top && (Fs = ds.top - (ss.top + Ys)));
                else {
                  let fs = ds.bottom - ds.top,
                    Gs = ss.bottom - ss.top;
                  Fs = ("center" == Bs && fs <= Gs ? ds.top + fs / 2 - Gs / 2 : "start" == Bs || "center" == Bs && xs < 0 ? ds.top - Ys : ds.bottom - Gs + Ys) - ss.top
                }
                if ("nearest" == fs ? ds.left < ss.left + Gs ? (Vs = ds.left - (ss.left + Gs), xs > 0 && ds.right > ss.right + Vs && (Vs = ds.right - ss.right + Gs)) : ds.right > ss.right - Gs && (Vs = ds.right - ss.right + Gs, xs < 0 && ds.left < ss.left + Vs && (Vs = ds.left - (ss.left + Gs))) : Vs = ("center" == fs ? ds.left + (ds.right - ds.left) / 2 - (ss.right - ss.left) / 2 : "start" == fs == Xs ? ds.left - Gs : ds.right - (ss.right - ss.left) + Gs) - ss.left, Vs || Fs)
                  if (Ks) Es.scrollBy(Vs, Fs);
                  else {
                    let ss = 0,
                      xs = 0;
                    if (Fs) {
                      let ss = qs.scrollTop;
                      qs.scrollTop += Fs / Ls, xs = (qs.scrollTop - ss) * Ls
                    }
                    if (Vs) {
                      let ds = qs.scrollLeft;
                      qs.scrollLeft += Vs / ws, ss = (qs.scrollLeft - ds) * ws
                    }
                    ds = {
                      left: ds.left - ss,
                      top: ds.top - xs,
                      right: ds.right - ss,
                      bottom: ds.bottom - xs
                    }, ss && Math.abs(ss - Vs) < 1 && (fs = "nearest"), xs && Math.abs(xs - Fs) < 1 && (Bs = "nearest")
                  } if (Ks) break;
                (ds.top < ss.top || ds.bottom > ss.bottom || ds.left < ss.left || ds.right > ss.right) && (ds = {
                  left: Math.max(ds.left, ss.left),
                  right: Math.min(ds.right, ss.right),
                  top: Math.max(ds.top, ss.top),
                  bottom: Math.min(ds.bottom, ss.bottom)
                }), qs = qs.assignedSlot || qs.parentNode
              } else {
                if (11 != qs.nodeType) break;
                qs = qs.host
              }
          }(this.view.scrollDOM, Ys, fs.head < fs.anchor ? -1 : 1, ss.x, ss.y, Math.max(Math.min(ss.xMargin, Xs), -Xs), Math.max(Math.min(ss.yMargin, rs), -rs), this.view.textDirection == Ej.LTR), window.visualViewport && window.innerHeight - window.visualViewport.height > 1 && (Bs.top > window.pageYOffset + window.visualViewport.offsetTop + window.visualViewport.height || Bs.bottom < window.pageYOffset + window.visualViewport.offsetTop)) {
          let ss = this.view.docView.lineAt(fs.head, 1);
          ss && ss.dom.scrollIntoView({
            block: "nearest"
          })
        }
      }
      lineHasWidget(ss) {
        let ds = ss => ss.isWidget() || ss.children.some(ds);
        return ds(this.tile.resolveBlock(ss, 1).tile)
      }
      destroy() {
        ld(this.tile)
      }
    }

    function ld(ss, ds) {
      let xs = null === ds || void 0 === ds ? void 0 : ds.get(ss);
      if (1 != xs) {
        null == xs && ss.destroy();
        for (let xs of ss.children) ld(xs, ds)
      }
    }

    function od(ss, ds) {
      let xs = ss.observer.selectionRange;
      if (!xs.focusNode) return null;
      let fs = Yj(xs.focusNode, xs.focusOffset),
        Bs = Xj(xs.focusNode, xs.focusOffset),
        Gs = fs || Bs;
      if (Bs && fs && Bs.node != fs.node) {
        let ds = Kd.get(Bs.node);
        if (!ds || ds.isText() && ds.text != Bs.node.nodeValue) Gs = Bs;
        else if (ss.docView.lastCompositionAfterCursor) {
          let ss = Kd.get(fs.node);
          !ss || ss.isText() && ss.text != fs.node.nodeValue || (Gs = Bs)
        }
      }
      if (ss.docView.lastCompositionAfterCursor = Gs != fs, !Gs) return null;
      let Ys = ds - Gs.offset;
      return {
        from: Ys,
        to: Ys + Gs.node.nodeValue.length,
        node: Gs.node
      }
    }
    let md = class {
      constructor() {
        this.changes = []
      }
      compareRange(ss, ds) {
        zs(ss, ds, this.changes)
      }
      comparePoint(ss, ds) {
        zs(ss, ds, this.changes)
      }
      boundChange(ss) {
        zs(ss, ss, this.changes)
      }
    };
    class Id {
      constructor() {
        this.changes = []
      }
      compareRange(ss, ds) {
        zs(ss, ds, this.changes)
      }
      comparePoint() {}
      boundChange(ss) {
        zs(ss, ss, this.changes)
      }
    }
    class Qd extends vs {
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

    function kd(ss, ds, xs) {
      let fs = ss.lineBlockAt(ds);
      if (Array.isArray(fs.type)) {
        let ss;
        for (let Bs of fs.type) {
          if (Bs.from > ds) break;
          if (!(Bs.to < ds)) {
            if (Bs.from < ds && Bs.to > ds) return Bs;
            ss && (Bs.type != Us.Text || ss.type == Bs.type && !(xs < 0 ? Bs.from < ds : Bs.to > ds)) || (ss = Bs)
          }
        }
        return ss || fs
      }
      return fs
    }

    function Pd(ss, ds, xs, fs) {
      let Bs = ss.state.doc.lineAt(ds.head),
        Gs = ss.bidiSpans(Bs),
        Ys = ss.textDirectionAt(Bs.from);
      for (let Xs = ds, rs = null;;) {
        let ds = cj(Bs, Gs, Ys, Xs, xs),
          Es = Wj;
        if (!ds) {
          if (Bs.number == (xs ? ss.state.doc.lines : 1)) return Xs;
          Es = "\n", Bs = ss.state.doc.line(Bs.number + (xs ? 1 : -1)), Gs = ss.bidiSpans(Bs), ds = ss.visualLineSide(Bs, !xs)
        }
        if (rs) {
          if (!rs(Es)) return Xs
        } else {
          if (!fs) return ds;
          rs = fs(Es)
        }
        Xs = ds
      }
    }

    function nd(ss, ds, xs) {
      for (;;) {
        let fs = 0;
        for (let Bs of ss) Bs.between(ds - 1, ds + 1, ((ss, Bs, Gs) => {
          if (ds > ss && ds < Bs) {
            let Gs = fs || xs || (ds - ss < Bs - ds ? -1 : 1);
            ds = Gs < 0 ? ss : Bs, fs = Gs
          }
        }));
        if (!fs) return ds
      }
    }

    function Md(ss, ds) {
      let xs = null;
      for (let Bs = 0; Bs < ds.pL.length; Bs++) {
        let Gs = ds.pL[Bs],
          Ys = null;
        if (Gs.empty) {
          let ds = nd(ss, Gs.from, 0);
          ds != Gs.from && (Ys = fs.j.cursor(ds, -1))
        } else {
          let ds = nd(ss, Gs.from, -1),
            xs = nd(ss, Gs.to, 1);
          ds == Gs.from && xs == Gs.to || (Ys = fs.j.range(Gs.from == Gs.anchor ? ds : xs, Gs.from == Gs.head ? ds : xs))
        }
        Ys && (xs || (xs = ds.pL.slice()), xs[Bs] = Ys)
      }
      return xs ? fs.j.create(xs, ds.mainIndex) : ds
    }

    function td(ss, ds, xs) {
      let Bs = nd(ss.state.facet(Jd).map((ds => ds(ss))), xs.from, ds.head > xs.from ? -1 : 1);
      return Bs == xs.from ? xs : fs.j.cursor(Bs, Bs < xs.from ? 1 : -1)
    }
    class hd {
      constructor(ss, ds) {
        this.pos = ss, this.assoc = ds
      }
    }

    function Dd(ss, ds, xs, Bs) {
      let Gs, Ys = ss.contentDOM.getBoundingClientRect(),
        Xs = Ys.top + ss.viewState.paddingTop,
        {
          x: rs,
          y: Es
        } = ds,
        qs = Es - Xs;
      for (;;) {
        if (qs < 0) return new hd(0, 1);
        if (qs > ss.viewState.docHeight) return new hd(ss.state.doc.length, -1);
        if (Gs = ss.elementAtHeight(qs), null == Bs) break;
        if (Gs.type == Us.Text) {
          if (Bs < 0 ? Gs.to < ss.viewport.from : Gs.from > ss.viewport.to) break;
          let ds = ss.docView.coordsAt(Bs < 0 ? Gs.from : Gs.to, Bs > 0 ? -1 : 1);
          if (ds && (Bs < 0 ? ds.top <= qs + Xs : ds.bottom >= qs + Xs)) break
        }
        let ds = ss.viewState.heightOracle.textHeight / 2;
        qs = Bs > 0 ? Gs.bottom + ds : Gs.top - ds
      }
      if (ss.viewport.from >= Gs.to || ss.viewport.to <= Gs.from) {
        if (xs) return null;
        if (Gs.type == Us.Text) {
          let ds = function(ss, ds, xs, Bs, Gs) {
            let Ys = Math.round((Bs - ds.left) * ss.defaultCharacterWidth);
            if (ss.lineWrapping && xs.height > 1.5 * ss.defaultLineHeight) {
              let ds = ss.viewState.heightOracle.textHeight;
              Ys += Math.floor((Gs - xs.top - .5 * (ss.defaultLineHeight - ds)) / ds) * ss.viewState.heightOracle.lineLength
            }
            let Xs = ss.state.sliceDoc(xs.from, xs.to);
            return xs.from + (0, fs._)(Xs, Ys, ss.state.tabSize)
          }(ss, Ys, Gs, rs, Es);
          return new hd(ds, ds == Gs.from ? 1 : -1)
        }
      }
      if (Gs.type != Us.Text) return qs < (Gs.top + Gs.bottom) / 2 ? new hd(Gs.from, 1) : new hd(Gs.to, -1);
      let Ns = ss.docView.lineAt(Gs.from, 2);
      return Ns && Ns.length == Gs.length || (Ns = ss.docView.lineAt(Gs.from, -2)), new sx(ss, rs, Es, ss.textDirectionAt(Gs.from)).scanTile(Ns, Gs.from)
    }
    class sx {
      constructor(ss, ds, xs, fs) {
        this.view = ss, this.x = ds, this.y = xs, this.baseDir = fs, this.line = null, this.spans = null
      }
      bidiSpansAt(ss) {
        return (!this.line || this.line.from > ss || this.line.to < ss) && (this.line = this.view.state.doc.lineAt(ss), this.spans = this.view.bidiSpans(this.line)), this
      }
      baseDirAt(ss, ds) {
        let {
          line: xs,
          spans: fs
        } = this.bidiSpansAt(ss);
        return fs[pj.find(fs, ss - xs.from, -1, ds)].level == this.baseDir
      }
      dirAt(ss, ds) {
        let {
          line: xs,
          spans: fs
        } = this.bidiSpansAt(ss);
        return fs[pj.find(fs, ss - xs.from, -1, ds)].dir
      }
      bidiIn(ss, ds) {
        let {
          spans: xs,
          line: fs
        } = this.bidiSpansAt(ss);
        return xs.length > 1 || xs.length && (xs[0].level != this.baseDir || xs[0].to + fs.from < ds)
      }
      scan(ss, ds) {
        let xs, fs, Bs, Gs = 0,
          Ys = ss.length - 1,
          Xs = new Set,
          rs = this.bidiIn(ss[0], ss[Ys]),
          Es = -1,
          qs = 1e9;
        ss: for (; Gs < Ys;) {
          let Ns = Ys - Gs,
            Ks = Gs + Ys >> 1;
          ds: if (Xs.has(Ks)) {
            let ss = Gs + Math.floor(Math.random() * Ns);
            for (let ds = 0; ds < Ns; ds++) {
              if (!Xs.has(ss)) {
                Ks = ss;
                break ds
              }
              ss++, ss == Ys && (ss = Gs)
            }
            break ss
          } Xs.add(Ks);
          let ws = ds(Ks);
          if (ws)
            for (let ds = 0; ds < ws.length; ds++) {
              let Xs = ws[ds],
                Ns = 0;
              if (!(0 == Xs.width && ws.length > 1)) {
                if (Xs.bottom < this.y)(!xs || xs.bottom < Xs.bottom) && (xs = Xs), Ns = 1;
                else if (Xs.top > this.y)(!fs || fs.top > Xs.top) && (fs = Xs), Ns = -1;
                else {
                  let ss = Xs.left > this.x ? this.x - Xs.left : Xs.right < this.x ? this.x - Xs.right : 0,
                    ds = Math.abs(ss);
                  ds < qs && (Es = Ks, qs = ds, Bs = Xs), ss && (Ns = ss < 0 == (this.baseDir == Ej.LTR) ? -1 : 1)
                } - 1 != Ns || rs && !this.baseDirAt(ss[Ks], 1) ? 1 != Ns || rs && !this.baseDirAt(ss[Ks + 1], -1) || (Gs = Ks + 1) : Ys = Ks
              }
            }
        }
        if (!Bs) {
          let Bs = xs && (!fs || this.y - xs.bottom < fs.top - this.y) ? xs : fs;
          return this.y = (Bs.top + Bs.bottom) / 2, this.scan(ss, ds)
        }
        if (qs) {
          if (xs && xs.bottom > Bs.top) return this.y = xs.bottom - 1, this.scan(ss, ds);
          if (fs && fs.top < Bs.bottom) return this.y = fs.top + 1, this.scan(ss, ds)
        }
        let Ns = (rs ? this.dirAt(ss[Es], 1) : this.baseDir) == Ej.LTR;
        return {
          i: Es,
          after: this.x > (Bs.left + Bs.right) / 2 == Ns
        }
      }
      scanText(ss, ds) {
        let xs = [];
        for (let Gs = 0; Gs < ss.length; Gs = (0, fs.W)(ss.text, Gs)) xs.push(ds + Gs);
        xs.push(ds + ss.length);
        let Bs = this.scan(xs, (fs => {
          let Bs = xs[fs] - ds,
            Gs = xs[fs + 1] - ds;
          return Jj(ss.dom, Bs, Gs).getClientRects()
        }));
        return Bs.after ? new hd(xs[Bs.i + 1], -1) : new hd(xs[Bs.i], 1)
      }
      scanTile(ss, ds) {
        if (!ss.length) return new hd(ds, 1);
        if (1 == ss.children.length) {
          let xs = ss.children[0];
          if (xs.isText()) return this.scanText(xs, ds);
          if (xs.isComposite()) return this.scanTile(xs, ds)
        }
        let xs = [ds];
        for (let Ys = 0, Xs = ds; Ys < ss.children.length; Ys++) xs.push(Xs += ss.children[Ys].length);
        let fs = this.scan(xs, (ds => {
            let xs = ss.children[ds];
            return 48 & xs.flags ? null : (1 == xs.dom.nodeType ? xs.dom : Jj(xs.dom, 0, xs.length)).getClientRects()
          })),
          Bs = ss.children[fs.i],
          Gs = xs[fs.i];
        return Bs.isText() ? this.scanText(Bs, Gs) : Bs.isComposite() ? this.scanTile(Bs, Gs) : fs.after ? new hd(xs[fs.i + 1], -1) : new hd(Gs, 1)
      }
    }
    const jx = "\uffff";
    class dx {
      constructor(ss, ds) {
        this.points = ss, this.view = ds, this.text = "", this.lineSeparator = ds.state.facet(fs.n.lineSeparator)
      }
      append(ss) {
        this.text += ss
      }
      lineBreak() {
        this.text += jx
      }
      readRange(ss, ds) {
        if (!ss) return this;
        let xs = ss.parentNode;
        for (let fs = ss;;) {
          this.findPointBefore(xs, fs);
          let ss = this.text.length;
          this.readNode(fs);
          let Bs = Kd.get(fs),
            Gs = fs.nextSibling;
          if (Gs == ds) {
            (null === Bs || void 0 === Bs ? void 0 : Bs.breakAfter) && !Gs && xs != this.view.contentDOM && this.lineBreak();
            break
          }
          let Ys = Kd.get(Gs);
          (Bs && Ys ? Bs.breakAfter : (Bs ? Bs.breakAfter : Ps(fs)) || Ps(Gs) && ("BR" != fs.nodeName || (null === Bs || void 0 === Bs ? void 0 : Bs.isWidget())) && this.text.length > ss) && !fx(Gs, ds) && this.lineBreak(), fs = Gs
        }
        return this.findPointBefore(xs, ds), this
      }
      readTextNode(ss) {
        let ds = ss.nodeValue;
        for (let xs of this.points) xs.node == ss && (xs.pos = this.text.length + Math.min(xs.offset, ds.length));
        for (let xs = 0, fs = this.lineSeparator ? null : /\r\n?|\n/g;;) {
          let Bs, Gs = -1,
            Ys = 1;
          if (this.lineSeparator ? (Gs = ds.indexOf(this.lineSeparator, xs), Ys = this.lineSeparator.length) : (Bs = fs.exec(ds)) && (Gs = Bs.index, Ys = Bs[0].length), this.append(ds.slice(xs, Gs < 0 ? ds.length : Gs)), Gs < 0) break;
          if (this.lineBreak(), Ys > 1)
            for (let ds of this.points) ds.node == ss && ds.pos > this.text.length && (ds.pos -= Ys - 1);
          xs = Gs + Ys
        }
      }
      readNode(ss) {
        let ds = Kd.get(ss),
          xs = ds && ds.overrideDOMText;
        if (null != xs) {
          this.findPointInside(ss, xs.length);
          for (let ss = xs.iter(); !ss.next().done;) ss.lineBreak ? this.lineBreak() : this.append(ss.value)
        } else 3 == ss.nodeType ? this.readTextNode(ss) : "BR" == ss.nodeName ? ss.nextSibling && this.lineBreak() : 1 == ss.nodeType && this.readRange(ss.firstChild, null)
      }
      findPointBefore(ss, ds) {
        for (let xs of this.points) xs.node == ss && ss.childNodes[xs.offset] == ds && (xs.pos = this.text.length)
      }
      findPointInside(ss, ds) {
        for (let xs of this.points)(3 == ss.nodeType ? xs.node == ss : ss.contains(xs.node)) && (xs.pos = this.text.length + (xx(ss, xs.node, xs.offset) ? ds : 0))
      }
    }

    function xx(ss, ds, xs) {
      for (;;) {
        if (!ds || xs < Ms(ds)) return !1;
        if (ds == ss) return !0;
        xs = ks(ds) + 1, ds = ds.parentNode
      }
    }

    function fx(ss, ds) {
      let xs;
      for (; ss != ds && ss; ss = ss.nextSibling) {
        let ds = Kd.get(ss);
        if (!(null === ds || void 0 === ds ? void 0 : ds.isWidget())) return !1;
        ds && (xs || (xs = [])).push(ds)
      }
      if (xs)
        for (let fs of xs) {
          let ss = fs.overrideDOMText;
          if (null === ss || void 0 === ss ? void 0 : ss.length) return !1
        }
      return !0
    }
    class Jx {
      constructor(ss, ds) {
        this.node = ss, this.offset = ds, this.pos = -1
      }
    }
    class Bx {
      constructor(ss, ds, xs, Bs) {
        this.typeOver = Bs, this.bounds = null, this.text = "", this.domChanged = ds > -1;
        let {
          impreciseHead: Gs,
          impreciseAnchor: Ys
        } = ss.docView, Xs = ss.state.selection;
        if (ss.state.readOnly && ds > -1) this.newSel = null;
        else if (ds > -1 && (this.bounds = Gx(ss.docView.tile, ds, xs, 0))) {
          let ds = Gs || Ys ? [] : function(ss) {
              let ds = [];
              if (ss.root.activeElement != ss.contentDOM) return ds;
              let {
                anchorNode: xs,
                anchorOffset: fs,
                focusNode: Bs,
                focusOffset: Gs
              } = ss.observer.selectionRange;
              xs && (ds.push(new Jx(xs, fs)), Bs == xs && Gs == fs || ds.push(new Jx(Bs, Gs)));
              return ds
            }(ss),
            xs = new dx(ds, ss);
          xs.readRange(this.bounds.startDOM, this.bounds.endDOM), this.text = xs.text, this.newSel = function(ss, ds) {
            if (0 == ss.length) return null;
            let xs = ss[0].pos,
              Bs = 2 == ss.length ? ss[1].pos : xs;
            return xs > -1 && Bs > -1 ? fs.j.single(xs + ds, Bs + ds) : null
          }(ds, this.bounds.from)
        } else {
          let ds = ss.observer.selectionRange,
            xs = Gs && Gs.node == ds.focusNode && Gs.offset == ds.focusOffset || !os(ss.contentDOM, ds.focusNode) ? Xs.main.head : ss.docView.posFromDOM(ds.focusNode, ds.focusOffset),
            Bs = Ys && Ys.node == ds.anchorNode && Ys.offset == ds.anchorOffset || !os(ss.contentDOM, ds.anchorNode) ? Xs.main.anchor : ss.docView.posFromDOM(ds.anchorNode, ds.anchorOffset),
            rs = ss.viewport;
          if ((Rs.ios || Rs.chrome) && Xs.main.empty && xs != Bs && (rs.from > 0 || rs.to < ss.state.doc.length)) {
            let ds = Math.min(xs, Bs),
              fs = Math.max(xs, Bs),
              Gs = rs.from - ds,
              Ys = rs.to - fs;
            0 != Gs && 1 != Gs && 0 != ds || 0 != Ys && -1 != Ys && fs != ss.state.doc.length || (xs = 0, Bs = ss.state.doc.length)
          }
          if (ss.inputState.composing > -1 && Xs.pL.length > 1) this.newSel = Xs.replaceRange(fs.j.range(Bs, xs));
          else if (ss.lineWrapping && Bs == xs && (!Xs.main.empty || Xs.main.head != xs) && ss.inputState.lastTouchTime > Date.now() - 100) {
            let ds = ss.coordsAtPos(xs, -1),
              Bs = 0;
            ds && (Bs = ss.inputState.lastTouchY <= ds.bottom ? -1 : 1), this.newSel = fs.j.create([fs.j.cursor(xs, Bs)])
          } else this.newSel = fs.j.single(Bs, xs)
        }
      }
    }

    function Gx(ss, ds, xs, fs) {
      if (ss.isComposite()) {
        let Bs = -1,
          Gs = -1,
          Ys = -1,
          Xs = -1;
        for (let rs = 0, Es = fs, qs = fs; rs < ss.children.length; rs++) {
          let fs = ss.children[rs],
            Ns = Es + fs.length;
          if (Es < ds && Ns > xs) return Gx(fs, ds, xs, Es);
          if (Ns >= ds && -1 == Bs && (Bs = rs, Gs = Es), Es > xs && fs.dom.parentNode == ss.dom) {
            Ys = rs, Xs = qs;
            break
          }
          qs = Ns, Es = Ns + fs.breakAfter
        }
        return {
          from: Gs,
          to: Xs < 0 ? fs + ss.length : Xs,
          startDOM: (Bs ? ss.children[Bs - 1].dom.nextSibling : null) || ss.dom.firstChild,
          endDOM: Ys < ss.children.length && Ys >= 0 ? ss.children[Ys].dom : null
        }
      }
      return ss.isText() ? {
        from: fs,
        to: fs + ss.length,
        startDOM: ss.dom,
        endDOM: ss.dom.nextSibling
      } : null
    }

    function Yx(ss, ds) {
      let xs, {
          newSel: Bs
        } = ds,
        {
          state: Gs
        } = ss,
        Ys = Gs.selection.main,
        Xs = ss.inputState.lastKeyTime > Date.now() - 100 ? ss.inputState.lastKeyCode : -1;
      if (ds.bounds) {
        let {
          from: ss,
          to: Bs
        } = ds.bounds, rs = Ys.from, Es = null;
        (8 === Xs || Rs.android && ds.text.length < Bs - ss) && (rs = Ys.to, Es = "end");
        let qs, Ns, Ks = Gs.doc.sliceString(ss, Bs, jx);
        !Ys.empty && Ys.from >= ss && Ys.to <= Bs && (ds.typeOver || Ks != ds.text) && Ks.slice(0, Ys.from - ss) == ds.text.slice(0, Ys.from - ss) && Ks.slice(Ys.to - ss) == ds.text.slice(qs = ds.text.length - (Ks.length - (Ys.to - ss))) ? xs = {
          from: Ys.from,
          to: Ys.to,
          insert: fs.H.of(ds.text.slice(Ys.from - ss, qs).split(jx))
        } : (Ns = rx(Ks, ds.text, rs - ss, Es)) && (Rs.chrome && 13 == Xs && Ns.toB == Ns.from + 2 && ds.text.slice(Ns.from, Ns.toB) == jx + jx && Ns.toB--, xs = {
          from: ss + Ns.from,
          to: ss + Ns.toA,
          insert: fs.H.of(ds.text.slice(Ns.from, Ns.toB).split(jx))
        })
      } else Bs && (!ss.hasFocus && Gs.facet(nj) || Ex(Bs, Ys)) && (Bs = null);
      if (!xs && !Bs) return !1;
      if ((Rs.mac || Rs.android) && xs && xs.from == xs.to && xs.from == Ys.head - 1 && /^\. ?$/.test(xs.insert.toString()) && "off" == ss.contentDOM.getAttribute("autocorrect") ? (Bs && 2 == xs.insert.length && (Bs = fs.j.single(Bs.main.anchor - 1, Bs.main.head - 1)), xs = {
          from: xs.from,
          to: xs.to,
          insert: fs.H.of([xs.insert.toString().replace(".", " ")])
        }) : Gs.doc.lineAt(Ys.from).to < Ys.to && ss.docView.lineHasWidget(Ys.to) && ss.inputState.insertingTextAt > Date.now() - 50 ? xs = {
          from: Ys.from,
          to: Ys.to,
          insert: Gs.toText(ss.inputState.insertingText)
        } : Rs.chrome && xs && xs.from == xs.to && xs.from == Ys.head && "\n " == xs.insert.toString() && ss.lineWrapping && (Bs && (Bs = fs.j.single(Bs.main.anchor - 1, Bs.main.head - 1)), xs = {
          from: Ys.from,
          to: Ys.to,
          insert: fs.H.of([" "])
        }), xs) return Xx(ss, xs, Bs, Xs);
      if (Bs && !Ex(Bs, Ys)) {
        let ds = !1,
          xs = "select";
        return ss.inputState.lastSelectionTime > Date.now() - 50 && ("select" == ss.inputState.lastSelectionOrigin && (ds = !0), xs = ss.inputState.lastSelectionOrigin, "select.pointer" == xs && (Bs = Md(Gs.facet(Jd).map((ds => ds(ss))), Bs))), ss.dispatch({
          selection: Bs,
          scrollIntoView: ds,
          userEvent: xs
        }), !0
      }
      return !1
    }

    function Xx(ss, ds, xs) {
      let Bs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1;
      if (Rs.ios && ss.inputState.flushIOSKey(ds)) return !0;
      let Gs = ss.state.selection.main;
      if (Rs.android && (ds.to == Gs.to && (ds.from == Gs.from || ds.from == Gs.from - 1 && " " == ss.state.sliceDoc(ds.from, Gs.from)) && 1 == ds.insert.length && 2 == ds.insert.lines && Bj(ss.contentDOM, "Enter", 13) || (ds.from == Gs.from - 1 && ds.to == Gs.to && 0 == ds.insert.length || 8 == Bs && ds.insert.length < ds.to - ds.from && ds.to > Gs.head) && Bj(ss.contentDOM, "Backspace", 8) || ds.from == Gs.from && ds.to == Gs.to + 1 && 0 == ds.insert.length && Bj(ss.contentDOM, "Delete", 46))) return !0;
      let Ys, Xs = ds.insert.toString();
      ss.inputState.composing >= 0 && ss.inputState.composing++;
      let rs = () => Ys || (Ys = function(ss, ds, xs) {
        let Bs, Gs = ss.state,
          Ys = Gs.selection.main,
          Xs = -1;
        if (ds.from == ds.to && ds.from < Ys.from || ds.from > Ys.to) {
          let xs = ds.from < Ys.from ? -1 : 1,
            fs = xs < 0 ? Ys.from : Ys.to,
            Bs = nd(Gs.facet(Jd).map((ds => ds(ss))), fs, xs);
          ds.from == Bs && (Xs = Bs)
        }
        if (Xs > -1) Bs = {
          changes: ds,
          selection: fs.j.cursor(ds.from + ds.insert.length, -1)
        };
        else if (ds.from >= Ys.from && ds.to <= Ys.to && ds.to - ds.from >= (Ys.to - Ys.from) / 3 && (!xs || xs.main.empty && xs.main.from == ds.from + ds.insert.length) && ss.inputState.composing < 0) {
          let xs = Ys.from < ds.from ? Gs.sliceDoc(Ys.from, ds.from) : "",
            fs = Ys.to > ds.to ? Gs.sliceDoc(ds.to, Ys.to) : "";
          Bs = Gs.replaceSelection(ss.state.toText(xs + ds.insert.sliceString(0, void 0, ss.state.lineBreak) + fs))
        } else {
          let Xs = Gs.changes(ds),
            rs = xs && xs.main.to <= Xs.newLength ? xs.main : void 0;
          if (Gs.selection.pL.length > 1 && (ss.inputState.composing >= 0 || ss.inputState.compositionPendingChange) && ds.to <= Ys.to + 10 && ds.to >= Ys.to - 10) {
            let Es, qs = ss.state.sliceDoc(ds.from, ds.to),
              Ns = xs && od(ss, xs.main.head);
            if (Ns) {
              let ss = ds.insert.length - (ds.to - ds.from);
              Es = {
                from: Ns.from,
                to: Ns.to - ss
              }
            } else Es = ss.state.doc.lineAt(Ys.head);
            let Ks = Ys.to - ds.to;
            Bs = Gs.changeByRange((xs => {
              if (xs.from == Ys.from && xs.to == Ys.to) return {
                changes: Xs,
                range: rs || xs.map(Xs)
              };
              let Bs = xs.to - Ks,
                Ns = Bs - qs.length;
              if (ss.state.sliceDoc(Ns, Bs) != qs || Bs >= Es.from && Ns <= Es.to) return {
                range: xs
              };
              let ws = Gs.changes({
                  from: Ns,
                  to: Bs,
                  insert: ds.insert
                }),
                Ls = xs.to - Ys.to;
              return {
                changes: ws,
                range: rs ? fs.j.range(Math.max(0, rs.anchor + Ls), Math.max(0, rs.head + Ls)) : xs.map(ws)
              }
            }))
          } else Bs = {
            changes: Xs,
            selection: rs && Gs.selection.replaceRange(rs)
          }
        }
        let rs = "input.type";
        (ss.composing || ss.inputState.compositionPendingChange && ss.inputState.compositionEndedAt > Date.now() - 50) && (ss.inputState.compositionPendingChange = !1, rs += ".compose", ss.inputState.compositionFirstChange && (rs += ".start", ss.inputState.compositionFirstChange = !1));
        return Gs.update(Bs, {
          userEvent: rs,
          scrollIntoView: !0
        })
      }(ss, ds, xs));
      return ss.state.facet(Cj).some((xs => xs(ss, ds.from, ds.to, Xs, rs))) || ss.dispatch(rs()), !0
    }

    function rx(ss, ds, xs, fs) {
      let Bs = Math.min(ss.length, ds.length),
        Gs = 0;
      for (; Gs < Bs && ss.charCodeAt(Gs) == ds.charCodeAt(Gs);) Gs++;
      if (Gs == Bs && ss.length == ds.length) return null;
      let Ys = ss.length,
        Xs = ds.length;
      for (; Ys > 0 && Xs > 0 && ss.charCodeAt(Ys - 1) == ds.charCodeAt(Xs - 1);) Ys--, Xs--;
      if ("end" == fs) {
        xs -= Ys + Math.max(0, Gs - Math.min(Ys, Xs)) - Gs
      }
      if (Ys < Gs && ss.length < ds.length) {
        Gs -= xs <= Gs && xs >= Ys ? Gs - xs : 0, Xs = Gs + (Xs - Ys), Ys = Gs
      } else if (Xs < Gs) {
        Gs -= xs <= Gs && xs >= Xs ? Gs - xs : 0, Ys = Gs + (Ys - Xs), Xs = Gs
      }
      return {
        from: Gs,
        toA: Ys,
        toB: Xs
      }
    }

    function Ex(ss, ds) {
      return ds.head == ss.main.head && ds.anchor == ss.main.anchor
    }
    class qx {
      setSelectionOrigin(ss) {
        this.lastSelectionOrigin = ss, this.lastSelectionTime = Date.now()
      }
      constructor(ss) {
        this.view = ss, this.lastKeyCode = 0, this.lastKeyTime = 0, this.lastTouchTime = 0, this.lastTouchX = 0, this.lastTouchY = 0, this.lastFocusTime = 0, this.lastScrollTop = 0, this.lastScrollLeft = 0, this.lastWheelEvent = 0, this.pendingIOSKey = void 0, this.tabFocusMode = -1, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastContextMenu = 0, this.scrollHandlers = [], this.handlers = Object.create(null), this.composing = -1, this.compositionFirstChange = null, this.compositionEndedAt = 0, this.compositionPendingKey = !1, this.compositionPendingChange = !1, this.insertingText = "", this.insertingTextAt = 0, this.mouseSelection = null, this.draggedContent = null, this.handleEvent = this.handleEvent.bind(this), this.notifiedFocused = ss.hasFocus, Rs.safari && ss.contentDOM.addEventListener("input", (() => null)), Rs.gecko && function(ss) {
          Cx.has(ss) || (Cx.add(ss), ss.addEventListener("copy", (() => {})), ss.addEventListener("cut", (() => {})))
        }(ss.contentDOM.ownerDocument)
      }
      handleEvent(ss) {
        (function(ss, ds) {
          if (!ds.bubbles) return !0;
          if (ds.defaultPrevented) return !1;
          for (let xs, fs = ds.target; fs != ss.contentDOM; fs = fs.parentNode)
            if (!fs || 11 == fs.nodeType || (xs = Kd.get(fs)) && xs.isWidget() && !xs.isHidden && xs.widget.ignoreEvent(ds)) return !1;
          return !0
        })(this.view, ss) && !this.ignoreDuringComposition(ss) && ("keydown" == ss.type && this.keydown(ss) || (0 != this.view.updateState ? Promise.resolve().then((() => this.runHandlers(ss.type, ss))) : this.runHandlers(ss.type, ss)))
      }
      runHandlers(ss, ds) {
        let xs = this.handlers[ss];
        if (xs) {
          for (let ss of xs.observers) ss(this.view, ds);
          for (let ss of xs.handlers) {
            if (ds.defaultPrevented) break;
            if (ss(this.view, ds)) {
              ds.preventDefault();
              break
            }
          }
        }
      }
      ensureHandlers(ss) {
        let ds = Kx(ss),
          xs = this.handlers,
          fs = this.view.contentDOM;
        for (let Bs in ds)
          if ("scroll" != Bs) {
            let ss = !ds[Bs].handlers.length,
              Gs = xs[Bs];
            Gs && ss != !Gs.handlers.length && (fs.removeEventListener(Bs, this.handleEvent), Gs = null), Gs || fs.addEventListener(Bs, this.handleEvent, {
              passive: ss
            })
          } for (let Bs in xs) "scroll" == Bs || ds[Bs] || fs.removeEventListener(Bs, this.handleEvent);
        this.handlers = ds
      }
      keydown(ss) {
        if (this.lastKeyCode = ss.keyCode, this.lastKeyTime = Date.now(), 9 == ss.keyCode && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)) return !0;
        if (this.tabFocusMode > 0 && 27 != ss.keyCode && Vx.indexOf(ss.keyCode) < 0 && (this.tabFocusMode = -1), Rs.android && Rs.chrome && !ss.synthetic && (13 == ss.keyCode || 8 == ss.keyCode)) return this.view.observer.delayAndroidKey(ss.key, ss.keyCode), !0;
        let ds;
        return !Rs.ios || ss.synthetic || ss.altKey || ss.metaKey || ss.shiftKey || !((ds = wx.find((ds => ds.keyCode == ss.keyCode))) && !ss.ctrlKey || Lx.indexOf(ss.key) > -1 && ss.ctrlKey) ? (229 != ss.keyCode && this.view.observer.forceFlush(), !1) : (this.pendingIOSKey = ds || ss, setTimeout((() => this.flushIOSKey()), 250), !0)
      }
      flushIOSKey(ss) {
        let ds = this.pendingIOSKey;
        return !!ds && (!("Enter" == ds.key && ss && ss.from < ss.to && /^\S+$/.test(ss.insert.toString())) && (this.pendingIOSKey = void 0, Bj(this.view.contentDOM, ds.key, ds.keyCode, ds instanceof KeyboardEvent ? ds : void 0)))
      }
      ignoreDuringComposition(ss) {
        return !(!/^key/.test(ss.type) || ss.synthetic) && (this.composing > 0 || !!(Rs.safari && !Rs.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100) && (this.compositionPendingKey = !1, !0))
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

    function Nx(ss, ds) {
      return (xs, fs) => {
        try {
          return ds.call(ss, fs, xs)
        } catch (Bs) {
          Pj(xs.state, Bs)
        }
      }
    }

    function Kx(ss) {
      let ds = Object.create(null);

      function xs(ss) {
        return ds[ss] || (ds[ss] = {
          observers: [],
          handlers: []
        })
      }
      for (let fs of ss) {
        let ss = fs.spec,
          ds = ss && ss.plugin.domEventHandlers,
          Bs = ss && ss.plugin.domEventObservers;
        if (ds)
          for (let Gs in ds) {
            let ss = ds[Gs];
            ss && xs(Gs).handlers.push(Nx(fs.value, ss))
          }
        if (Bs)
          for (let Gs in Bs) {
            let ss = Bs[Gs];
            ss && xs(Gs).observers.push(Nx(fs.value, ss))
          }
      }
      for (let fs in Ox) xs(fs).handlers.push(Ox[fs]);
      for (let fs in px) xs(fs).observers.push(px[fs]);
      return ds
    }
    const wx = [{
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
      Lx = "dthko",
      Vx = [16, 17, 18, 20, 91, 92, 224, 225];

    function Fx(ss) {
      return .7 * Math.max(0, ss) + 8
    }
    class ix {
      constructor(ss, ds, xs, Bs) {
        this.view = ss, this.startEvent = ds, this.style = xs, this.mustSelect = Bs, this.scrollSpeed = {
          x: 0,
          y: 0
        }, this.scrolling = -1, this.lastEvent = ds, this.scrollParents = sj(ss.contentDOM), this.atoms = ss.state.facet(Jd).map((ds => ds(ss)));
        let Gs = ss.contentDOM.ownerDocument;
        Gs.addEventListener("mousemove", this.move = this.move.bind(this)), Gs.addEventListener("mouseup", this.up = this.up.bind(this)), this.extend = ds.shiftKey, this.multiple = ss.state.facet(fs.n.allowMultipleSelections) && function(ss, ds) {
          let xs = ss.state.facet(vj);
          return xs.length ? xs[0](ds) : Rs.mac ? ds.metaKey : ds.ctrlKey
        }(ss, ds), this.dragging = !(! function(ss, ds) {
          let {
            main: xs
          } = ss.state.selection;
          if (xs.empty) return !1;
          let fs = ls(ss.root);
          if (!fs || 0 == fs.rangeCount) return !0;
          let Bs = fs.getRangeAt(0).getClientRects();
          for (let Gs = 0; Gs < Bs.length; Gs++) {
            let ss = Bs[Gs];
            if (ss.left <= ds.clientX && ss.right >= ds.clientX && ss.top <= ds.clientY && ss.bottom >= ds.clientY) return !0
          }
          return !1
        }(ss, ds) || 1 != Hx(ds)) && null
      }
      start(ss) {
        !1 === this.dragging && this.select(ss)
      }
      move(ss) {
        if (0 == ss.buttons) return this.destroy();
        if (this.dragging || null == this.dragging && (ds = this.startEvent, xs = ss, Math.max(Math.abs(ds.clientX - xs.clientX), Math.abs(ds.clientY - xs.clientY)) < 10)) return;
        var ds, xs;
        this.select(this.lastEvent = ss);
        let fs = 0,
          Bs = 0,
          Gs = 0,
          Ys = 0,
          Xs = this.view.win.innerWidth,
          rs = this.view.win.innerHeight;
        this.scrollParents.x && ({
          left: Gs,
          right: Xs
        } = this.scrollParents.x.getBoundingClientRect()), this.scrollParents.y && ({
          top: Ys,
          bottom: rs
        } = this.scrollParents.y.getBoundingClientRect());
        let Es = Xd(this.view);
        ss.clientX - Es.left <= Gs + 6 ? fs = -Fx(Gs - ss.clientX) : ss.clientX + Es.right >= Xs - 6 && (fs = Fx(ss.clientX - Xs)), ss.clientY - Es.top <= Ys + 6 ? Bs = -Fx(Ys - ss.clientY) : ss.clientY + Es.bottom >= rs - 6 && (Bs = Fx(ss.clientY - rs)), this.setScrollSpeed(fs, Bs)
      }
      up(ss) {
        null == this.dragging && this.select(this.lastEvent), this.dragging || ss.preventDefault(), this.destroy()
      }
      destroy() {
        this.setScrollSpeed(0, 0);
        let ss = this.view.contentDOM.ownerDocument;
        ss.removeEventListener("mousemove", this.move), ss.removeEventListener("mouseup", this.up), this.view.inputState.mouseSelection = this.view.inputState.draggedContent = null
      }
      setScrollSpeed(ss, ds) {
        this.scrollSpeed = {
          x: ss,
          y: ds
        }, ss || ds ? this.scrolling < 0 && (this.scrolling = setInterval((() => this.scroll()), 50)) : this.scrolling > -1 && (clearInterval(this.scrolling), this.scrolling = -1)
      }
      scroll() {
        let {
          x: ss,
          y: ds
        } = this.scrollSpeed;
        ss && this.scrollParents.x && (this.scrollParents.x.scrollLeft += ss, ss = 0), ds && this.scrollParents.y && (this.scrollParents.y.scrollTop += ds, ds = 0), (ss || ds) && this.view.win.scrollBy(ss, ds), !1 === this.dragging && this.select(this.lastEvent)
      }
      select(ss) {
        let {
          view: ds
        } = this, xs = Md(this.atoms, this.style.get(ss, this.extend, this.multiple));
        !this.mustSelect && xs.eq(ds.state.selection, !1 === this.dragging) || this.view.dispatch({
          selection: xs,
          userEvent: "select.pointer"
        }), this.mustSelect = !1
      }
      update(ss) {
        ss.transactions.some((ss => ss.isUserEvent("input.type"))) ? this.destroy() : this.style.update(ss) && setTimeout((() => this.select(this.lastEvent)), 20)
      }
    }
    const Ox = Object.create(null),
      px = Object.create(null),
      ux = Rs.ie && Rs.ie_version < 15 || Rs.ios && Rs.webkit_version < 604;

    function gx(ss, ds, xs) {
      for (let fs of ss.facet(ds)) xs = fs(xs, ss);
      return xs
    }

    function ex(ss, ds) {
      ds = gx(ss.state, zj, ds);
      let xs, {
          state: Bs
        } = ss,
        Gs = 1,
        Ys = Bs.toText(ds),
        Xs = Ys.lines == Bs.selection.pL.length;
      if (null != Ux && Bs.selection.pL.every((ss => ss.empty)) && Ux == Ys.toString()) {
        let ss = -1;
        xs = Bs.changeByRange((xs => {
          let rs = Bs.doc.lineAt(xs.from);
          if (rs.from == ss) return {
            range: xs
          };
          ss = rs.from;
          let Es = Bs.toText((Xs ? Ys.line(Gs++).text : ds) + Bs.lineBreak);
          return {
            changes: {
              from: rs.from,
              insert: Es
            },
            range: fs.j.cursor(xs.from + Es.length)
          }
        }))
      } else xs = Xs ? Bs.changeByRange((ss => {
        let ds = Ys.line(Gs++);
        return {
          changes: {
            from: ss.from,
            to: ss.to,
            insert: ds.text
          },
          range: fs.j.cursor(ss.from + ds.length)
        }
      })) : Bs.replaceSelection(Ys);
      ss.dispatch(xs, {
        userEvent: "input.paste",
        scrollIntoView: !0
      })
    }

    function Rx(ss, ds, xs, Bs) {
      if (1 == Bs) return fs.j.cursor(ds, xs);
      if (2 == Bs) return function(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          Bs = ss.charCategorizer(ds),
          Gs = ss.doc.lineAt(ds),
          Ys = ds - Gs.from;
        if (0 == Gs.length) return fs.j.cursor(ds);
        0 == Ys ? xs = 1 : Ys == Gs.length && (xs = -1);
        let Xs = Ys,
          rs = Ys;
        xs < 0 ? Xs = (0, fs.W)(Gs.text, Ys, !1) : rs = (0, fs.W)(Gs.text, Ys);
        let Es = Bs(Gs.text.slice(Xs, rs));
        for (; Xs > 0;) {
          let ss = (0, fs.W)(Gs.text, Xs, !1);
          if (Bs(Gs.text.slice(ss, Xs)) != Es) break;
          Xs = ss
        }
        for (; rs < Gs.length;) {
          let ss = (0, fs.W)(Gs.text, rs);
          if (Bs(Gs.text.slice(rs, ss)) != Es) break;
          rs = ss
        }
        return fs.j.range(Xs + Gs.from, rs + Gs.from)
      }(ss.state, ds, xs);
      {
        let Bs = ss.docView.lineAt(ds, xs),
          Gs = ss.state.doc.lineAt(Bs ? Bs.posAtEnd : ds),
          Ys = Bs ? Bs.posAtStart : Gs.from,
          Xs = Bs ? Bs.posAtEnd : Gs.to;
        return Xs < ss.state.doc.length && Xs == Gs.to && Xs++, fs.j.range(Ys, Xs)
      }
    }
    px.scroll = ss => {
      ss.inputState.lastScrollTop = ss.scrollDOM.scrollTop, ss.inputState.lastScrollLeft = ss.scrollDOM.scrollLeft
    }, px.wheel = px.mousewheel = ss => {
      ss.inputState.lastWheelEvent = Date.now()
    }, Ox.keydown = (ss, ds) => (ss.inputState.setSelectionOrigin("select"), 27 == ds.keyCode && 0 != ss.inputState.tabFocusMode && (ss.inputState.tabFocusMode = Date.now() + 2e3), !1), px.touchstart = (ss, ds) => {
      let xs = ss.inputState,
        fs = ds.targetTouches[0];
      xs.lastTouchTime = Date.now(), fs && (xs.lastTouchX = fs.clientX, xs.lastTouchY = fs.clientY), xs.setSelectionOrigin("select.pointer")
    }, px.touchmove = ss => {
      ss.inputState.setSelectionOrigin("select.pointer")
    }, Ox.mousedown = (ss, ds) => {
      if (ss.observer.flush(), ss.inputState.lastTouchTime > Date.now() - 2e3) return !1;
      let xs = null;
      for (let fs of ss.state.facet(Tj))
        if (xs = fs(ss, ds), xs) break;
      if (xs || 0 != ds.button || (xs = function(ss, ds) {
          let xs = ss.posAndSideAtCoords({
              x: ds.clientX,
              y: ds.clientY
            }, !1),
            Bs = Hx(ds),
            Gs = ss.state.selection;
          return {
            update(ss) {
              ss.docChanged && (xs.pos = ss.changes.mapPos(xs.pos), Gs = Gs.map(ss.changes))
            },
            get(ds, Ys, Xs) {
              let rs, Es = ss.posAndSideAtCoords({
                  x: ds.clientX,
                  y: ds.clientY
                }, !1),
                qs = Rx(ss, Es.pos, Es.assoc, Bs);
              if (xs.pos != Es.pos && !Ys) {
                let ds = Rx(ss, xs.pos, xs.assoc, Bs),
                  Gs = Math.min(ds.from, qs.from),
                  Ys = Math.max(ds.to, qs.to);
                qs = Gs < qs.from ? fs.j.range(Gs, Ys, qs.assoc) : fs.j.range(Ys, Gs, qs.assoc)
              }
              return Ys ? Gs.replaceRange(Gs.main.extend(qs.from, qs.to, qs.assoc)) : Xs && 1 == Bs && Gs.pL.length > 1 && (rs = function(ss, ds) {
                for (let xs = 0; xs < ss.pL.length; xs++) {
                  let {
                    from: Bs,
                    to: Gs
                  } = ss.pL[xs];
                  if (Bs <= ds && Gs >= ds) return fs.j.create(ss.pL.slice(0, xs).concat(ss.pL.slice(xs + 1)), ss.mainIndex == xs ? 0 : ss.mainIndex - (ss.mainIndex > xs ? 1 : 0))
                }
                return null
              }(Gs, Es.pos)) ? rs : Xs ? Gs.addRange(qs) : fs.j.create([qs])
            }
          }
        }(ss, ds)), xs) {
        let fs = !ss.hasFocus;
        ss.inputState.startMouseSelection(new ix(ss, ds, xs, fs)), fs && ss.observer.ignore((() => {
          fj(ss.contentDOM);
          let ds = ss.root.activeElement;
          ds && !ds.contains(ss.contentDOM) && ds.blur()
        }));
        let Bs = ss.inputState.mouseSelection;
        if (Bs) return Bs.start(ds), !1 === Bs.dragging
      } else ss.inputState.setSelectionOrigin("select.pointer");
      return !1
    };
    const Sx = Rs.ie && Rs.ie_version <= 11;
    let bx = null,
      Wx = 0,
      cx = 0;

    function Hx(ss) {
      if (!Sx) return ss.detail;
      let ds = bx,
        xs = cx;
      return bx = ss, cx = Date.now(), Wx = !ds || xs > Date.now() - 400 && Math.abs(ds.clientX - ss.clientX) < 2 && Math.abs(ds.clientY - ss.clientY) < 2 ? (Wx + 1) % 3 : 1
    }

    function vx(ss, ds, xs, fs) {
      if (!(xs = gx(ss.state, zj, xs))) return;
      let Bs = ss.posAtCoords({
          x: ds.clientX,
          y: ds.clientY
        }, !1),
        {
          draggedContent: Gs
        } = ss.inputState,
        Ys = fs && Gs && function(ss, ds) {
          let xs = ss.state.facet(Uj);
          return xs.length ? xs[0](ds) : Rs.mac ? !ds.altKey : !ds.ctrlKey
        }(ss, ds) ? {
          from: Gs.from,
          to: Gs.to
        } : null,
        Xs = {
          from: Bs,
          insert: xs
        },
        rs = ss.state.changes(Ys ? [Ys, Xs] : Xs);
      ss.focus(), ss.dispatch({
        changes: rs,
        selection: {
          anchor: rs.mapPos(Bs, -1),
          head: rs.mapPos(Bs, 1)
        },
        userEvent: Ys ? "move.drop" : "input.drop"
      }), ss.inputState.draggedContent = null
    }
    Ox.dragstart = (ss, ds) => {
      let {
        selection: {
          main: xs
        }
      } = ss.state;
      if (ds.target.draggable) {
        let Bs = ss.docView.tile.nearest(ds.target);
        if (Bs && Bs.isWidget()) {
          let ss = Bs.posAtStart,
            ds = ss + Bs.length;
          (ss >= xs.to || ds <= xs.from) && (xs = fs.j.range(ss, ds))
        }
      }
      let {
        inputState: Bs
      } = ss;
      return Bs.mouseSelection && (Bs.mouseSelection.dragging = !0), Bs.draggedContent = xs, ds.dataTransfer && (ds.dataTransfer.setData("Text", gx(ss.state, aj, ss.state.sliceDoc(xs.from, xs.to))), ds.dataTransfer.effectAllowed = "copyMove"), !1
    }, Ox.dragend = ss => (ss.inputState.draggedContent = null, !1), Ox.drop = (ss, ds) => {
      if (!ds.dataTransfer) return !1;
      if (ss.state.readOnly) return !0;
      let xs = ds.dataTransfer.files;
      if (xs && xs.length) {
        let fs = Array(xs.length),
          Bs = 0,
          Gs = () => {
            ++Bs == xs.length && vx(ss, ds, fs.filter((ss => null != ss)).join(ss.state.lineBreak), !1)
          };
        for (let ss = 0; ss < xs.length; ss++) {
          let ds = new FileReader;
          ds.onerror = Gs, ds.onload = () => {
            /[\x00-\x08\x0e-\x1f]{2}/.test(ds.result) || (fs[ss] = ds.result), Gs()
          }, ds.readAsText(xs[ss])
        }
        return !0
      } {
        let xs = ds.dataTransfer.getData("Text");
        if (xs) return vx(ss, ds, xs, !0), !0
      }
      return !1
    }, Ox.paste = (ss, ds) => {
      if (ss.state.readOnly) return !0;
      ss.observer.flush();
      let xs = ux ? null : ds.clipboardData;
      return xs ? (ex(ss, xs.getData("text/plain") || xs.getData("text/uri-list")), !0) : (function(ss) {
        let ds = ss.dom.parentNode;
        if (!ds) return;
        let xs = ds.appendChild(document.createElement("textarea"));
        xs.style.cssText = "position: fixed; left: -10000px; top: 10px", xs.focus(), setTimeout((() => {
          ss.focus(), xs.remove(), ex(ss, xs.value)
        }), 50)
      }(ss), !1)
    };
    let Ux = null;
    Ox.copy = Ox.cut = (ss, ds) => {
      if (!ms(ss.contentDOM, ss.observer.selectionRange)) return !1;
      let {
        text: xs,
        pL: fs,
        linewise: Bs
      } = function(ss) {
        let ds = [],
          xs = [],
          fs = !1;
        for (let Bs of ss.selection.pL) Bs.empty || (ds.push(ss.sliceDoc(Bs.from, Bs.to)), xs.push(Bs));
        if (!ds.length) {
          let Bs = -1;
          for (let {
              from: fs
            }
            of ss.selection.pL) {
            let Gs = ss.doc.lineAt(fs);
            Gs.number > Bs && (ds.push(Gs.text), xs.push({
              from: Gs.from,
              to: Math.min(ss.doc.length, Gs.to + 1)
            })), Bs = Gs.number
          }
          fs = !0
        }
        return {
          text: gx(ss, aj, ds.join(ss.lineBreak)),
          pL: xs,
          linewise: fs
        }
      }(ss.state);
      if (!xs && !Bs) return !1;
      Ux = Bs ? xs : null, "cut" != ds.type || ss.state.readOnly || ss.dispatch({
        changes: fs,
        scrollIntoView: !0,
        userEvent: "delete.cut"
      });
      let Gs = ux ? null : ds.clipboardData;
      return Gs ? (Gs.clearData(), Gs.setData("text/plain", xs), !0) : (function(ss, ds) {
        let xs = ss.dom.parentNode;
        if (!xs) return;
        let fs = xs.appendChild(document.createElement("textarea"));
        fs.style.cssText = "position: fixed; left: -10000px; top: 10px", fs.value = ds, fs.focus(), fs.selectionEnd = ds.length, fs.selectionStart = 0, setTimeout((() => {
          fs.remove(), ss.focus()
        }), 50)
      }(ss, xs), !1)
    };
    const Tx = fs.d.define();

    function yx(ss, ds) {
      let xs = [];
      for (let fs of ss.facet(Aj)) {
        let Bs = fs(ss, ds);
        Bs && xs.push(Bs)
      }
      return xs.length ? ss.update({
        effects: xs,
        annotations: Tx.of(!0)
      }) : null
    }

    function Zx(ss) {
      setTimeout((() => {
        let ds = ss.hasFocus;
        if (ds != ss.inputState.notifiedFocused) {
          let xs = yx(ss.state, ds);
          xs ? ss.dispatch(xs) : ss.update([])
        }
      }), 10)
    }
    px.focus = ss => {
      ss.inputState.lastFocusTime = Date.now(), ss.scrollDOM.scrollTop || !ss.inputState.lastScrollTop && !ss.inputState.lastScrollLeft || (ss.scrollDOM.scrollTop = ss.inputState.lastScrollTop, ss.scrollDOM.scrollLeft = ss.inputState.lastScrollLeft), Zx(ss)
    }, px.blur = ss => {
      ss.observer.clearSelectionRange(), Zx(ss)
    }, px.compositionstart = px.compositionupdate = ss => {
      ss.observer.editContext || (null == ss.inputState.compositionFirstChange && (ss.inputState.compositionFirstChange = !0), ss.inputState.composing < 0 && (ss.inputState.composing = 0))
    }, px.compositionend = ss => {
      ss.observer.editContext || (ss.inputState.composing = -1, ss.inputState.compositionEndedAt = Date.now(), ss.inputState.compositionPendingKey = !0, ss.inputState.compositionPendingChange = ss.observer.pendingRecords().length > 0, ss.inputState.compositionFirstChange = null, Rs.chrome && Rs.android ? ss.observer.flushSoon() : ss.inputState.compositionPendingChange ? Promise.resolve().then((() => ss.observer.flush())) : setTimeout((() => {
        ss.inputState.composing < 0 && ss.docView.hasComposition && ss.update([])
      }), 50))
    }, px.contextmenu = ss => {
      ss.inputState.lastContextMenu = Date.now()
    }, Ox.beforeinput = (ss, ds) => {
      var xs, fs;
      if ("insertText" != ds.inputType && "insertCompositionText" != ds.inputType || (ss.inputState.insertingText = ds.data, ss.inputState.insertingTextAt = Date.now()), "insertReplacementText" == ds.inputType && ss.observer.editContext) {
        let fs = null === (xs = ds.dataTransfer) || void 0 === xs ? void 0 : xs.getData("text/plain"),
          Bs = ds.getTargetRanges();
        if (fs && Bs.length) {
          let ds = Bs[0],
            xs = ss.posAtDOM(ds.startContainer, ds.startOffset),
            Gs = ss.posAtDOM(ds.endContainer, ds.endOffset);
          return Xx(ss, {
            from: xs,
            to: Gs,
            insert: ss.state.toText(fs)
          }, null), !0
        }
      }
      let Bs;
      if (Rs.chrome && Rs.android && (Bs = wx.find((ss => ss.inputType == ds.inputType))) && (ss.observer.delayAndroidKey(Bs.key, Bs.keyCode), "Backspace" == Bs.key || "Delete" == Bs.key)) {
        let ds = (null === (fs = window.visualViewport) || void 0 === fs ? void 0 : fs.height) || 0;
        setTimeout((() => {
          var xs;
          ((null === (xs = window.visualViewport) || void 0 === xs ? void 0 : xs.height) || 0) > ds + 10 && ss.hasFocus && (ss.contentDOM.blur(), ss.focus())
        }), 100)
      }
      return Rs.ios && "deleteContentForward" == ds.inputType && ss.observer.flushSoon(), Rs.safari && "insertText" == ds.inputType && ss.inputState.composing >= 0 && setTimeout((() => px.compositionend(ss, ds)), 20), !1
    };
    const Cx = new Set;
    const Ax = ["pre-wrap", "normal", "pre-line", "break-spaces"];
    let zx = !1;

    function ax() {
      zx = !1
    }
    class lx {
      constructor(ss) {
        this.lineWrapping = ss, this.doc = fs.H.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
      }
      heightForGap(ss, ds) {
        let xs = this.doc.lineAt(ds).number - this.doc.lineAt(ss).number + 1;
        return this.lineWrapping && (xs += Math.max(0, Math.ceil((ds - ss - xs * this.lineLength * .5) / this.lineLength))), this.lineHeight * xs
      }
      heightForLine(ss) {
        if (!this.lineWrapping) return this.lineHeight;
        return (1 + Math.max(0, Math.ceil((ss - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight
      }
      setDoc(ss) {
        return this.doc = ss, this
      }
      mustRefreshForWrapping(ss) {
        return Ax.indexOf(ss) > -1 != this.lineWrapping
      }
      mustRefreshForHeights(ss) {
        let ds = !1;
        for (let xs = 0; xs < ss.length; xs++) {
          let fs = ss[xs];
          fs < 0 ? xs++ : this.heightSamples[Math.floor(10 * fs)] || (ds = !0, this.heightSamples[Math.floor(10 * fs)] = !0)
        }
        return ds
      }
      refresh(ss, ds, xs, fs, Bs, Gs) {
        let Ys = Ax.indexOf(ss) > -1,
          Xs = Math.abs(ds - this.lineHeight) > .3 || this.lineWrapping != Ys || Math.abs(xs - this.charWidth) > .1;
        if (this.lineWrapping = Ys, this.lineHeight = ds, this.charWidth = xs, this.textHeight = fs, this.lineLength = Bs, Xs) {
          this.heightSamples = {};
          for (let ss = 0; ss < Gs.length; ss++) {
            let ds = Gs[ss];
            ds < 0 ? ss++ : this.heightSamples[Math.floor(10 * ds)] = !0
          }
        }
        return Xs
      }
    }
    class ox {
      constructor(ss, ds) {
        this.from = ss, this.heights = ds, this.index = 0
      }
      get more() {
        return this.index < this.heights.length
      }
    }
    class mx {
      constructor(ss, ds, xs, fs, Bs) {
        this.from = ss, this.length = ds, this.top = xs, this.height = fs, this._content = Bs
      }
      get type() {
        return "number" == typeof this._content ? Us.Text : Array.isArray(this._content) ? this._content : this._content.type
      }
      get to() {
        return this.from + this.length
      }
      get bottom() {
        return this.top + this.height
      }
      get widget() {
        return this._content instanceof Cs ? this._content.widget : null
      }
      get widgetLineBreaks() {
        return "number" == typeof this._content ? this._content : 0
      }
      join(ss) {
        let ds = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(ss._content) ? ss._content : [ss]);
        return new mx(this.from, this.length + ss.length, this.top, this.height + ss.height, ds)
      }
    }
    var Ix = function(ss) {
      return ss[ss.ByPos = 0] = "ByPos", ss[ss.ByHeight = 1] = "ByHeight", ss[ss.ByPosNoHeight = 2] = "ByPosNoHeight", ss
    }(Ix || (Ix = {}));
    const Qx = .001;
    class kx {
      constructor(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.length = ss, this.height = ds, this.flags = xs
      }
      get outdated() {
        return (2 & this.flags) > 0
      }
      set outdated(ss) {
        this.flags = (ss ? 2 : 0) | -3 & this.flags
      }
      setHeight(ss) {
        this.height != ss && (Math.abs(this.height - ss) > Qx && (zx = !0), this.height = ss)
      }
      replace(ss, ds, xs) {
        return kx.of(xs)
      }
      decomposeLeft(ss, ds) {
        ds.push(this)
      }
      decomposeRight(ss, ds) {
        ds.push(this)
      }
      applyChanges(ss, ds, xs, fs) {
        let Bs = this,
          Gs = xs.doc;
        for (let Ys = fs.length - 1; Ys >= 0; Ys--) {
          let {
            fromA: Xs,
            toA: rs,
            fromB: Es,
            toB: qs
          } = fs[Ys], Ns = Bs.lineAt(Xs, Ix.ByPosNoHeight, xs.setDoc(ds), 0, 0), Ks = Ns.to >= rs ? Ns : Bs.lineAt(rs, Ix.ByPosNoHeight, xs, 0, 0);
          for (qs += Ks.to - rs, rs = Ks.to; Ys > 0 && Ns.from <= fs[Ys - 1].toA;) Xs = fs[Ys - 1].fromA, Es = fs[Ys - 1].fromB, Ys--, Xs < Ns.from && (Ns = Bs.lineAt(Xs, Ix.ByPosNoHeight, xs, 0, 0));
          Es += Ns.from - Xs, Xs = Ns.from;
          let ws = jf.build(xs.setDoc(Gs), ss, Es, qs);
          Bs = Px(Bs, Bs.replace(Xs, rs, ws))
        }
        return Bs.updateHeight(xs, 0)
      }
      static empty() {
        return new tx(0, 0, 0)
      }
      static of (ss) {
        if (1 == ss.length) return ss[0];
        let ds = 0,
          xs = ss.length,
          fs = 0,
          Bs = 0;
        for (;;)
          if (ds == xs)
            if (fs > 2 * Bs) {
              let Bs = ss[ds - 1];
              Bs.break ? ss.splice(--ds, 1, Bs.left, null, Bs.right) : ss.splice(--ds, 1, Bs.left, Bs.right), xs += 1 + Bs.break, fs -= Bs.size
            } else {
              if (!(Bs > 2 * fs)) break;
              {
                let ds = ss[xs];
                ds.break ? ss.splice(xs, 1, ds.left, null, ds.right) : ss.splice(xs, 1, ds.left, ds.right), xs += 2 + ds.break, Bs -= ds.size
              }
            }
        else if (fs < Bs) {
          let xs = ss[ds++];
          xs && (fs += xs.size)
        } else {
          let ds = ss[--xs];
          ds && (Bs += ds.size)
        }
        let Gs = 0;
        return null == ss[ds - 1] ? (Gs = 1, ds--) : null == ss[ds] && (Gs = 1, xs++), new Dx(kx.of(ss.slice(0, ds)), Gs, kx.of(ss.slice(xs)))
      }
    }

    function Px(ss, ds) {
      return ss == ds ? ss : (ss.constructor != ds.constructor && (zx = !0), ds)
    }
    kx.prototype.size = 1;
    const nx = Ts.replace({});
    class Mx extends kx {
      constructor(ss, ds, xs) {
        super(ss, ds), this.deco = xs, this.spaceAbove = 0
      }
      mainBlock(ss, ds) {
        return new mx(ds, this.length, ss + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0)
      }
      blockAt(ss, ds, xs, fs) {
        return this.spaceAbove && ss < xs + this.spaceAbove ? new mx(fs, 0, xs, this.spaceAbove, nx) : this.mainBlock(xs, fs)
      }
      lineAt(ss, ds, xs, fs, Bs) {
        let Gs = this.mainBlock(fs, Bs);
        return this.spaceAbove ? this.blockAt(0, xs, fs, Bs).join(Gs) : Gs
      }
      forEachLine(ss, ds, xs, fs, Bs, Gs) {
        ss <= Bs + this.length && ds >= Bs && Gs(this.lineAt(0, Ix.ByPos, xs, fs, Bs))
      }
      setMeasuredHeight(ss) {
        let ds = ss.heights[ss.index++];
        ds < 0 ? (this.spaceAbove = -ds, ds = ss.heights[ss.index++]) : this.spaceAbove = 0, this.setHeight(ds)
      }
      updateHeight(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          xs = arguments.length > 3 ? arguments[3] : void 0;
        return xs && xs.from <= ds && xs.more && this.setMeasuredHeight(xs), this.outdated = !1, this
      }
      toString() {
        return `block(${this.length})`
      }
    }
    class tx extends Mx {
      constructor(ss, ds, xs) {
        super(ss, ds, null), this.collapsed = 0, this.widgetHeight = 0, this.breaks = 0, this.spaceAbove = xs
      }
      mainBlock(ss, ds) {
        return new mx(ds, this.length, ss + this.spaceAbove, this.height - this.spaceAbove, this.breaks)
      }
      replace(ss, ds, xs) {
        let fs = xs[0];
        return 1 == xs.length && (fs instanceof tx || fs instanceof hx && 4 & fs.flags) && Math.abs(this.length - fs.length) < 10 ? (fs instanceof hx ? fs = new tx(fs.length, this.height, this.spaceAbove) : fs.height = this.height, this.outdated || (fs.outdated = !1), fs) : kx.of(xs)
      }
      updateHeight(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          fs = arguments.length > 3 ? arguments[3] : void 0;
        return fs && fs.from <= ds && fs.more ? this.setMeasuredHeight(fs) : (xs || this.outdated) && (this.spaceAbove = 0, this.setHeight(Math.max(this.widgetHeight, ss.heightForLine(this.length - this.collapsed)) + this.breaks * ss.lineHeight)), this.outdated = !1, this
      }
      toString() {
        return `line(${this.length}${this.collapsed?-this.collapsed:""}${this.widgetHeight?":"+this.widgetHeight:""})`
      }
    }
    class hx extends kx {
      constructor(ss) {
        super(ss, 0)
      }
      heightMetrics(ss, ds) {
        let xs, fs = ss.doc.lineAt(ds).number,
          Bs = ss.doc.lineAt(ds + this.length).number,
          Gs = Bs - fs + 1,
          Ys = 0;
        if (ss.lineWrapping) {
          let ds = Math.min(this.height, ss.lineHeight * Gs);
          xs = ds / Gs, this.length > Gs + 1 && (Ys = (this.height - ds) / (this.length - Gs - 1))
        } else xs = this.height / Gs;
        return {
          firstLine: fs,
          lastLine: Bs,
          perLine: xs,
          perChar: Ys
        }
      }
      blockAt(ss, ds, xs, fs) {
        let {
          firstLine: Bs,
          lastLine: Gs,
          perLine: Ys,
          perChar: Xs
        } = this.heightMetrics(ds, fs);
        if (ds.lineWrapping) {
          let Bs = fs + (ss < ds.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (ss - xs) / this.height)) * this.length)),
            Gs = ds.doc.lineAt(Bs),
            rs = Ys + Gs.length * Xs,
            Es = Math.max(xs, ss - rs / 2);
          return new mx(Gs.from, Gs.length, Es, rs, 0)
        } {
          let fs = Math.max(0, Math.min(Gs - Bs, Math.floor((ss - xs) / Ys))),
            {
              from: Xs,
              length: rs
            } = ds.doc.line(Bs + fs);
          return new mx(Xs, rs, xs + Ys * fs, Ys, 0)
        }
      }
      lineAt(ss, ds, xs, fs, Bs) {
        if (ds == Ix.ByHeight) return this.blockAt(ss, xs, fs, Bs);
        if (ds == Ix.ByPosNoHeight) {
          let {
            from: ds,
            to: fs
          } = xs.doc.lineAt(ss);
          return new mx(ds, fs - ds, 0, 0, 0)
        }
        let {
          firstLine: Gs,
          perLine: Ys,
          perChar: Xs
        } = this.heightMetrics(xs, Bs), rs = xs.doc.lineAt(ss), Es = Ys + rs.length * Xs, qs = rs.number - Gs, Ns = fs + Ys * qs + Xs * (rs.from - Bs - qs);
        return new mx(rs.from, rs.length, Math.max(fs, Math.min(Ns, fs + this.height - Es)), Es, 0)
      }
      forEachLine(ss, ds, xs, fs, Bs, Gs) {
        ss = Math.max(ss, Bs), ds = Math.min(ds, Bs + this.length);
        let {
          firstLine: Ys,
          perLine: Xs,
          perChar: rs
        } = this.heightMetrics(xs, Bs);
        for (let Es = ss, qs = fs; Es <= ds;) {
          let ds = xs.doc.lineAt(Es);
          if (Es == ss) {
            let xs = ds.number - Ys;
            qs += Xs * xs + rs * (ss - Bs - xs)
          }
          let fs = Xs + rs * ds.length;
          Gs(new mx(ds.from, ds.length, qs, fs, 0)), qs += fs, Es = ds.to + 1
        }
      }
      replace(ss, ds, xs) {
        let fs = this.length - ds;
        if (fs > 0) {
          let ss = xs[xs.length - 1];
          ss instanceof hx ? xs[xs.length - 1] = new hx(ss.length + fs) : xs.push(null, new hx(fs - 1))
        }
        if (ss > 0) {
          let ds = xs[0];
          ds instanceof hx ? xs[0] = new hx(ss + ds.length) : xs.unshift(new hx(ss - 1), null)
        }
        return kx.of(xs)
      }
      decomposeLeft(ss, ds) {
        ds.push(new hx(ss - 1), null)
      }
      decomposeRight(ss, ds) {
        ds.push(null, new hx(this.length - ss - 1))
      }
      updateHeight(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          fs = arguments.length > 3 ? arguments[3] : void 0,
          Bs = ds + this.length;
        if (fs && fs.from <= ds + this.length && fs.more) {
          let xs = [],
            Gs = Math.max(ds, fs.from),
            Ys = -1;
          for (fs.from > ds && xs.push(new hx(fs.from - ds - 1).updateHeight(ss, ds)); Gs <= Bs && fs.more;) {
            let ds = ss.doc.lineAt(Gs).length;
            xs.length && xs.push(null);
            let Bs = fs.heights[fs.index++],
              Xs = 0;
            Bs < 0 && (Xs = -Bs, Bs = fs.heights[fs.index++]), -1 == Ys ? Ys = Bs : Math.abs(Bs - Ys) >= Qx && (Ys = -2);
            let rs = new tx(ds, Bs, Xs);
            rs.outdated = !1, xs.push(rs), Gs += ds + 1
          }
          Gs <= Bs && xs.push(null, new hx(Bs - Gs).updateHeight(ss, Gs));
          let Xs = kx.of(xs);
          return (Ys < 0 || Math.abs(Xs.height - this.height) >= Qx || Math.abs(Ys - this.heightMetrics(ss, ds).perLine) >= Qx) && (zx = !0), Px(this, Xs)
        }
        return (xs || this.outdated) && (this.setHeight(ss.heightForGap(ds, ds + this.length)), this.outdated = !1), this
      }
      toString() {
        return `gap(${this.length})`
      }
    }
    class Dx extends kx {
      constructor(ss, ds, xs) {
        super(ss.length + ds + xs.length, ss.height + xs.height, ds | (ss.outdated || xs.outdated ? 2 : 0)), this.left = ss, this.right = xs, this.size = ss.size + xs.size
      }
      get break() {
        return 1 & this.flags
      }
      blockAt(ss, ds, xs, fs) {
        let Bs = xs + this.left.height;
        return ss < Bs ? this.left.blockAt(ss, ds, xs, fs) : this.right.blockAt(ss, ds, Bs, fs + this.left.length + this.break)
      }
      lineAt(ss, ds, xs, fs, Bs) {
        let Gs = fs + this.left.height,
          Ys = Bs + this.left.length + this.break,
          Xs = ds == Ix.ByHeight ? ss < Gs : ss < Ys,
          rs = Xs ? this.left.lineAt(ss, ds, xs, fs, Bs) : this.right.lineAt(ss, ds, xs, Gs, Ys);
        if (this.break || (Xs ? rs.to < Ys : rs.from > Ys)) return rs;
        let Es = ds == Ix.ByPosNoHeight ? Ix.ByPosNoHeight : Ix.ByPos;
        return Xs ? rs.join(this.right.lineAt(Ys, Es, xs, Gs, Ys)) : this.left.lineAt(Ys, Es, xs, fs, Bs).join(rs)
      }
      forEachLine(ss, ds, xs, fs, Bs, Gs) {
        let Ys = fs + this.left.height,
          Xs = Bs + this.left.length + this.break;
        if (this.break) ss < Xs && this.left.forEachLine(ss, ds, xs, fs, Bs, Gs), ds >= Xs && this.right.forEachLine(ss, ds, xs, Ys, Xs, Gs);
        else {
          let rs = this.lineAt(Xs, Ix.ByPos, xs, fs, Bs);
          ss < rs.from && this.left.forEachLine(ss, rs.from - 1, xs, fs, Bs, Gs), rs.to >= ss && rs.from <= ds && Gs(rs), ds > rs.to && this.right.forEachLine(rs.to + 1, ds, xs, Ys, Xs, Gs)
        }
      }
      replace(ss, ds, xs) {
        let fs = this.left.length + this.break;
        if (ds < fs) return this.balanced(this.left.replace(ss, ds, xs), this.right);
        if (ss > this.left.length) return this.balanced(this.left, this.right.replace(ss - fs, ds - fs, xs));
        let Bs = [];
        ss > 0 && this.decomposeLeft(ss, Bs);
        let Gs = Bs.length;
        for (let Ys of xs) Bs.push(Ys);
        if (ss > 0 && sf(Bs, Gs - 1), ds < this.length) {
          let ss = Bs.length;
          this.decomposeRight(ds, Bs), sf(Bs, ss)
        }
        return kx.of(Bs)
      }
      decomposeLeft(ss, ds) {
        let xs = this.left.length;
        if (ss <= xs) return this.left.decomposeLeft(ss, ds);
        ds.push(this.left), this.break && (xs++, ss >= xs && ds.push(null)), ss > xs && this.right.decomposeLeft(ss - xs, ds)
      }
      decomposeRight(ss, ds) {
        let xs = this.left.length,
          fs = xs + this.break;
        if (ss >= fs) return this.right.decomposeRight(ss - fs, ds);
        ss < xs && this.left.decomposeRight(ss, ds), this.break && ss < fs && ds.push(null), ds.push(this.right)
      }
      balanced(ss, ds) {
        return ss.size > 2 * ds.size || ds.size > 2 * ss.size ? kx.of(this.break ? [ss, null, ds] : [ss, ds]) : (this.left = Px(this.left, ss), this.right = Px(this.right, ds), this.setHeight(ss.height + ds.height), this.outdated = ss.outdated || ds.outdated, this.size = ss.size + ds.size, this.length = ss.length + this.break+ds.length, this)
      }
      updateHeight(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          fs = arguments.length > 3 ? arguments[3] : void 0,
          {
            left: Bs,
            right: Gs
          } = this,
          Ys = ds + Bs.length + this.break,
          Xs = null;
        return fs && fs.from <= ds + Bs.length && fs.more ? Xs = Bs = Bs.updateHeight(ss, ds, xs, fs) : Bs.updateHeight(ss, ds, xs), fs && fs.from <= Ys + Gs.length && fs.more ? Xs = Gs = Gs.updateHeight(ss, Ys, xs, fs) : Gs.updateHeight(ss, Ys, xs), Xs ? this.balanced(Bs, Gs) : (this.height = this.left.height + this.right.height, this.outdated = !1, this)
      }
      toString() {
        return this.left + (this.break ? " " : "-") + this.right
      }
    }

    function sf(ss, ds) {
      let xs, fs;
      null == ss[ds] && (xs = ss[ds - 1]) instanceof hx && (fs = ss[ds + 1]) instanceof hx && ss.splice(ds - 1, 3, new hx(xs.length + 1 + fs.length))
    }
    class jf {
      constructor(ss, ds) {
        this.pos = ss, this.oracle = ds, this.nodes = [], this.lineStart = -1, this.lineEnd = -1, this.covering = null, this.writtenTo = ss
      }
      get isCovered() {
        return this.covering && this.nodes[this.nodes.length - 1] == this.covering
      }
      span(ss, ds) {
        if (this.lineStart > -1) {
          let ss = Math.min(ds, this.lineEnd),
            xs = this.nodes[this.nodes.length - 1];
          xs instanceof tx ? xs.length += ss - this.pos : (ss > this.pos || !this.isCovered) && this.nodes.push(new tx(ss - this.pos, -1, 0)), this.writtenTo = ss, ds > ss && (this.nodes.push(null), this.writtenTo++, this.lineStart = -1)
        }
        this.pos = ds
      }
      point(ss, ds, xs) {
        if (ss < ds || xs.heightRelevant) {
          let fs = xs.widget ? xs.widget.estimatedHeight : 0,
            Bs = xs.widget ? xs.widget.lineBreaks : 0;
          fs < 0 && (fs = this.oracle.lineHeight);
          let Gs = ds - ss;
          xs.block ? this.pJs(new Mx(Gs, fs, xs)) : (Gs || Bs || fs >= 5) && this.addLineDeco(fs, Bs, Gs)
        } else ds > ss && this.span(ss, ds);
        this.lineEnd > -1 && this.lineEnd < this.pos && (this.lineEnd = this.oracle.doc.lineAt(this.pos).to)
      }
      enterLine() {
        if (this.lineStart > -1) return;
        let {
          from: ss,
          to: ds
        } = this.oracle.doc.lineAt(this.pos);
        this.lineStart = ss, this.lineEnd = ds, this.writtenTo < ss && ((this.writtenTo < ss - 1 || null == this.nodes[this.nodes.length - 1]) && this.nodes.push(this.blankContent(this.writtenTo, ss - 1)), this.nodes.push(null)), this.pos > ss && this.nodes.push(new tx(this.pos - ss, -1, 0)), this.writtenTo = this.pos
      }
      blankContent(ss, ds) {
        let xs = new hx(ds - ss);
        return this.oracle.doc.lineAt(ss).to == ds && (xs.flags |= 4), xs
      }
      ensureLine() {
        this.enterLine();
        let ss = this.nodes.length ? this.nodes[this.nodes.length - 1] : null;
        if (ss instanceof tx) return ss;
        let ds = new tx(0, -1, 0);
        return this.nodes.push(ds), ds
      }
      pJs(ss) {
        this.enterLine();
        let ds = ss.deco;
        ds && ds.startSide > 0 && !this.isCovered && this.ensureLine(), this.nodes.push(ss), this.writtenTo = this.pos = this.pos + ss.length, ds && ds.endSide > 0 && (this.covering = ss)
      }
      addLineDeco(ss, ds, xs) {
        let fs = this.ensureLine();
        fs.length += xs, fs.collapsed += xs, fs.widgetHeight = Math.max(fs.widgetHeight, ss), fs.breaks += ds, this.writtenTo = this.pos = this.pos + xs
      }
      finish(ss) {
        let ds = 0 == this.nodes.length ? null : this.nodes[this.nodes.length - 1];
        !(this.lineStart > -1) || ds instanceof tx || this.isCovered ? (this.writtenTo < this.pos || null == ds) && this.nodes.push(this.blankContent(this.writtenTo, this.pos)) : this.nodes.push(new tx(0, -1, 0));
        let xs = ss;
        for (let fs of this.nodes) fs instanceof tx && fs.updateHeight(this.oracle, xs), xs += fs ? fs.length : 1;
        return this.nodes
      }
      static build(ss, ds, xs, Bs) {
        let Gs = new jf(xs, ss);
        return fs.A.spans(ds, xs, Bs, Gs, 0), Gs.finish(xs)
      }
    }
    class df {
      constructor() {
        this.changes = []
      }
      compareRange() {}
      comparePoint(ss, ds, xs, fs) {
        (ss < ds || xs && xs.heightRelevant || fs && fs.heightRelevant) && zs(ss, ds, this.changes, 5)
      }
    }

    function xf(ss, ds) {
      let xs = ss.getBoundingClientRect(),
        fs = ss.ownerDocument,
        Bs = fs.defaultView || window,
        Gs = Math.max(0, xs.left),
        Ys = Math.min(Bs.innerWidth, xs.right),
        Xs = Math.max(0, xs.top),
        rs = Math.min(Bs.innerHeight, xs.bottom);
      for (let Es = ss.parentNode; Es && Es != fs.body;)
        if (1 == Es.nodeType) {
          let ds = Es,
            xs = window.getComputedStyle(ds);
          if ((ds.scrollHeight > ds.clientHeight || ds.scrollWidth > ds.clientWidth) && "visible" != xs.overflow) {
            let xs = ds.getBoundingClientRect();
            Gs = Math.max(Gs, xs.left), Ys = Math.min(Ys, xs.right), Xs = Math.max(Xs, xs.top), rs = Math.min(Es == ss.parentNode ? Bs.innerHeight : rs, xs.bottom)
          }
          Es = "absolute" == xs.position || "fixed" == xs.position ? ds.offsetParent : ds.parentNode
        } else {
          if (11 != Es.nodeType) break;
          Es = Es.host
        } return {
        left: Gs - xs.left,
        right: Math.max(Gs, Ys) - xs.left,
        top: Xs - (xs.top + ds),
        bottom: Math.max(Xs, rs) - (xs.top + ds)
      }
    }

    function ff(ss, ds) {
      let xs = ss.getBoundingClientRect();
      return {
        left: 0,
        right: xs.right - xs.left,
        top: ds,
        bottom: xs.bottom - (xs.top + ds)
      }
    }
    class Jf {
      constructor(ss, ds, xs, fs) {
        this.from = ss, this.to = ds, this.size = xs, this.displaySize = fs
      }
      static same(ss, ds) {
        if (ss.length != ds.length) return !1;
        for (let xs = 0; xs < ss.length; xs++) {
          let fs = ss[xs],
            Bs = ds[xs];
          if (fs.from != Bs.from || fs.to != Bs.to || fs.size != Bs.size) return !1
        }
        return !0
      }
      draw(ss, ds) {
        return Ts.replace({
          widget: new Bf(this.displaySize * (ds ? ss.scaleY : ss.scaleX), ds)
        }).range(this.from, this.to)
      }
    }
    class Bf extends vs {
      constructor(ss, ds) {
        super(), this.size = ss, this.vertical = ds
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
    class Gf {
      constructor(ss, ds) {
        this.view = ss, this.state = ds, this.pixelViewport = {
          left: 0,
          right: window.innerWidth,
          top: 0,
          bottom: 0
        }, this.inView = !0, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scaleX = 1, this.scaleY = 1, this.scrollOffset = 0, this.scrolledToBottom = !1, this.scrollAnchorPos = 0, this.scrollAnchorHeight = -1, this.scaler = Ef, this.scrollTarget = null, this.printing = !1, this.mustMeasureContent = !0, this.defaultTextDirection = Ej.LTR, this.hxs = [], this.mustEnforceCursorAssoc = !1;
        let xs = ds.facet(jd).some((ss => "function" != typeof ss && "cm-lineWrapping" == ss.class));
        this.heightOracle = new lx(xs), this.stateDeco = qf(ds), this.heightMap = kx.empty().applyChanges(this.stateDeco, fs.H.empty, this.heightOracle.setDoc(ds.doc), [new Ed(0, 0, 0, ds.doc.length)]);
        for (let fs = 0; fs < 2 && (this.viewport = this.getViewport(0, null), this.updateForViewport()); fs++);
        this.updateViewportLines(), this.lineGaps = this.ensureLineGaps([]), this.lineGapDeco = Ts.set(this.lineGaps.map((ss => ss.draw(this, !1)))), this.scrollParent = ss.scrollDOM, this.computeVisibleRanges()
      }
      updateForViewport() {
        let ss = [this.viewport],
          {
            main: ds
          } = this.state.selection;
        for (let xs = 0; xs <= 1; xs++) {
          let fs = xs ? ds.head : ds.anchor;
          if (!ss.some((ss => {
              let {
                from: ds,
                to: xs
              } = ss;
              return fs >= ds && fs <= xs
            }))) {
            let {
              from: ds,
              to: xs
            } = this.lineBlockAt(fs);
            ss.push(new Yf(ds, xs))
          }
        }
        return this.viewports = ss.sort(((ss, ds) => ss.from - ds.from)), this.updateScaler()
      }
      updateScaler() {
        let ss = this.scaler;
        return this.scaler = this.heightMap.height <= 7e6 ? Ef : new Nf(this.heightOracle, this.heightMap, this.viewports), ss.eq(this.scaler) ? 0 : 2
      }
      updateViewportLines() {
        this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (ss => {
          this.viewportLines.push(Kf(ss, this.scaler))
        }))
      }
      update(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.state = ss.state;
        let xs = this.stateDeco;
        this.stateDeco = qf(this.state);
        let Bs = ss.changedRanges,
          Gs = Ed.extendWithRanges(Bs, function(ss, ds, xs) {
            let Bs = new df;
            return fs.A.compare(ss, ds, xs, Bs, 0), Bs.changes
          }(xs, this.stateDeco, ss ? ss.changes : fs.ChangeSet.empty(this.state.doc.length))),
          Ys = this.heightMap.height,
          Xs = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollOffset);
        ax(), this.heightMap = this.heightMap.applyChanges(this.stateDeco, ss.startState.doc, this.heightOracle.setDoc(this.state.doc), Gs), (this.heightMap.height != Ys || zx) && (ss.flags |= 2), Xs ? (this.scrollAnchorPos = ss.changes.mapPos(Xs.from, -1), this.scrollAnchorHeight = Xs.top) : (this.scrollAnchorPos = -1, this.scrollAnchorHeight = Ys);
        let rs = Gs.length ? this.mapViewport(this.viewport, ss.changes) : this.viewport;
        (ds && (ds.range.head < rs.from || ds.range.head > rs.to) || !this.viewportIsAppropriate(rs)) && (rs = this.getViewport(0, ds));
        let Es = rs.from != this.viewport.from || rs.to != this.viewport.to;
        this.viewport = rs, ss.flags |= this.updateForViewport(), (Es || !ss.changes.empty || 2 & ss.flags) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps, ss.changes))), ss.flags |= this.computeVisibleRanges(ss.changes), ds && (this.scrollTarget = ds), !this.mustEnforceCursorAssoc && (ss.selectionSet || ss.focusChanged) && ss.view.lineWrapping && ss.state.selection.main.empty && ss.state.selection.main.assoc && !ss.state.facet(oj) && (this.mustEnforceCursorAssoc = !0)
      }
      measure() {
        let {
          view: ss
        } = this, ds = ss.contentDOM, xs = window.getComputedStyle(ds), Bs = this.heightOracle, Gs = xs.whiteSpace;
        this.defaultTextDirection = "rtl" == xs.direction ? Ej.RTL : Ej.LTR;
        let Ys = this.heightOracle.mustRefreshForWrapping(Gs) || "refresh" === this.mustMeasureContent,
          Xs = ds.getBoundingClientRect(),
          rs = Ys || this.mustMeasureContent || this.contentDOMHeight != Xs.height;
        this.contentDOMHeight = Xs.height, this.mustMeasureContent = !1;
        let Es = 0,
          qs = 0;
        if (Xs.width && Xs.height) {
          let {
            scaleX: ss,
            scaleY: xs
          } = Ds(ds, Xs);
          (ss > .005 && Math.abs(this.scaleX - ss) > .005 || xs > .005 && Math.abs(this.scaleY - xs) > .005) && (this.scaleX = ss, this.scaleY = xs, Es |= 16, Ys = rs = !0)
        }
        let Ns = (parseInt(xs.paddingTop) || 0) * this.scaleY,
          Ks = (parseInt(xs.paddingBottom) || 0) * this.scaleY;
        this.paddingTop == Ns && this.paddingBottom == Ks || (this.paddingTop = Ns, this.paddingBottom = Ks, Es |= 18), this.editorWidth != ss.scrollDOM.clientWidth && (Bs.lineWrapping && (rs = !0), this.editorWidth = ss.scrollDOM.clientWidth, Es |= 16);
        let ws = sj(this.view.contentDOM, !1).y;
        ws != this.scrollParent && (this.scrollParent = ws, this.scrollAnchorHeight = -1, this.scrollOffset = 0);
        let Ls = this.getScrollOffset();
        this.scrollOffset != Ls && (this.scrollAnchorHeight = -1, this.scrollOffset = Ls), this.scrolledToBottom = Gj(this.scrollParent || ss.win);
        let Vs = (this.printing ? ff : xf)(ds, this.paddingTop),
          Fs = Vs.top - this.pixelViewport.top,
          is = Vs.bottom - this.pixelViewport.bottom;
        this.pixelViewport = Vs;
        let Os = this.pixelViewport.bottom > this.pixelViewport.top && this.pixelViewport.right > this.pixelViewport.left;
        if (Os != this.inView && (this.inView = Os, Os && (rs = !0)), !this.inView && !this.scrollTarget && ! function(ss) {
            let ds = ss.getBoundingClientRect(),
              xs = ss.ownerDocument.defaultView || window;
            return ds.left < xs.innerWidth && ds.right > 0 && ds.top < xs.innerHeight && ds.bottom > 0
          }(ss.dom)) return 0;
        let ps = Xs.width;
        if (this.contentDOMWidth == ps && this.editorHeight == ss.scrollDOM.clientHeight || (this.contentDOMWidth = Xs.width, this.editorHeight = ss.scrollDOM.clientHeight, Es |= 16), rs) {
          let ds = ss.docView.measureVisibleLineHeights(this.viewport);
          if (Bs.mustRefreshForHeights(ds) && (Ys = !0), Ys || Bs.lineWrapping && Math.abs(ps - this.contentDOMWidth) > Bs.charWidth) {
            let {
              lineHeight: xs,
              charWidth: fs,
              textHeight: Xs
            } = ss.docView.measureTextSize();
            Ys = xs > 0 && Bs.refresh(Gs, xs, fs, Xs, Math.max(5, ps / fs), ds), Ys && (ss.docView.minWidth = 0, Es |= 16)
          }
          Fs > 0 && is > 0 ? qs = Math.max(Fs, is) : Fs < 0 && is < 0 && (qs = Math.min(Fs, is)), ax();
          for (let xs of this.viewports) {
            let Gs = xs.from == this.viewport.from ? ds : ss.docView.measureVisibleLineHeights(xs);
            this.heightMap = (Ys ? kx.empty().applyChanges(this.stateDeco, fs.H.empty, this.heightOracle, [new Ed(0, 0, 0, ss.state.doc.length)]) : this.heightMap).updateHeight(Bs, 0, Ys, new ox(xs.from, Gs))
          }
          zx && (Es |= 2)
        }
        let us = !this.viewportIsAppropriate(this.viewport, qs) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
        return us && (2 & Es && (Es |= this.updateScaler()), this.viewport = this.getViewport(qs, this.scrollTarget), Es |= this.updateForViewport()), (2 & Es || us) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(Ys ? [] : this.lineGaps, ss)), Es |= this.computeVisibleRanges(), this.mustEnforceCursorAssoc && (this.mustEnforceCursorAssoc = !1, ss.docView.enforceCursorAssoc()), Es
      }
      get visibleTop() {
        return this.scaler.fromDOM(this.pixelViewport.top)
      }
      get visibleBottom() {
        return this.scaler.fromDOM(this.pixelViewport.bottom)
      }
      getViewport(ss, ds) {
        let xs = .5 - Math.max(-.5, Math.min(.5, ss / 1e3 / 2)),
          fs = this.heightMap,
          Bs = this.heightOracle,
          {
            visibleTop: Gs,
            visibleBottom: Ys
          } = this,
          Xs = new Yf(fs.lineAt(Gs - 1e3 * xs, Ix.ByHeight, Bs, 0, 0).from, fs.lineAt(Ys + 1e3 * (1 - xs), Ix.ByHeight, Bs, 0, 0).to);
        if (ds) {
          let {
            head: ss
          } = ds.range;
          if (ss < Xs.from || ss > Xs.to) {
            let xs, Gs = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top),
              Ys = fs.lineAt(ss, Ix.ByPos, Bs, 0, 0);
            xs = "center" == ds.y ? (Ys.top + Ys.bottom) / 2 - Gs / 2 : "start" == ds.y || "nearest" == ds.y && ss < Xs.from ? Ys.top : Ys.bottom - Gs, Xs = new Yf(fs.lineAt(xs - 500, Ix.ByHeight, Bs, 0, 0).from, fs.lineAt(xs + Gs + 500, Ix.ByHeight, Bs, 0, 0).to)
          }
        }
        return Xs
      }
      mapViewport(ss, ds) {
        let xs = ds.mapPos(ss.from, -1),
          fs = ds.mapPos(ss.to, 1);
        return new Yf(this.heightMap.lineAt(xs, Ix.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(fs, Ix.ByPos, this.heightOracle, 0, 0).to)
      }
      viewportIsAppropriate(ss) {
        let {
          from: ds,
          to: xs
        } = ss, fs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!this.inView) return !0;
        let {
          top: Bs
        } = this.heightMap.lineAt(ds, Ix.ByPos, this.heightOracle, 0, 0), {
          bottom: Gs
        } = this.heightMap.lineAt(xs, Ix.ByPos, this.heightOracle, 0, 0), {
          visibleTop: Ys,
          visibleBottom: Xs
        } = this;
        return (0 == ds || Bs <= Ys - Math.max(10, Math.min(-fs, 250))) && (xs == this.state.doc.length || Gs >= Xs + Math.max(10, Math.min(fs, 250))) && Bs > Ys - 2e3 && Gs < Xs + 2e3
      }
      mapLineGaps(ss, ds) {
        if (!ss.length || ds.empty) return ss;
        let xs = [];
        for (let fs of ss) ds.touchesRange(fs.from, fs.to) || xs.push(new Jf(ds.mapPos(fs.from), ds.mapPos(fs.to), fs.size, fs.displaySize));
        return xs
      }
      ensureLineGaps(ss, ds) {
        let xs = this.heightOracle.lineWrapping,
          Bs = xs ? 1e4 : 2e3,
          Gs = Bs >> 1,
          Ys = Bs << 1;
        if (this.defaultTextDirection != Ej.LTR && !xs) return [];
        let Xs = [],
          rs = (Bs, Ys, Es, qs) => {
            if (Ys - Bs < Gs) return;
            let Ns = this.state.selection.main,
              Ks = [Ns.from];
            Ns.empty || Ks.push(Ns.to);
            for (let ss of Ks)
              if (ss > Bs && ss < Ys) return rs(Bs, ss - 10, Es, qs), void rs(ss + 10, Ys, Es, qs);
            let ws = function(ss, ds) {
              for (let xs of ss)
                if (ds(xs)) return xs;
              return
            }(ss, (ss => ss.from >= Es.from && ss.to <= Es.to && Math.abs(ss.from - Bs) < Gs && Math.abs(ss.to - Ys) < Gs && !Ks.some((ds => ss.from < ds && ss.to > ds))));
            if (!ws) {
              if (Ys < Es.to && ds && xs && ds.hxs.some((ss => ss.from <= Ys && ss.to >= Ys))) {
                let ss = ds.moveToLineBoundary(fs.j.cursor(Ys), !1, !0).head;
                ss > Bs && (Ys = ss)
              }
              let ss = this.gapSize(Es, Bs, Ys, qs);
              ws = new Jf(Bs, Ys, ss, xs || ss < 2e6 ? ss : 2e6)
            }
            Xs.push(ws)
          },
          Es = ds => {
            if (ds.length < Ys || ds.type != Us.Text) return;
            let Gs = function(ss, ds, xs) {
              let Bs = [],
                Gs = ss,
                Ys = 0;
              fs.A.spans(xs, ss, ds, {
                span() {},
                point(ss, ds) {
                  ss > Gs && (Bs.push({
                    from: Gs,
                    to: ss
                  }), Ys += ss - Gs), Gs = ds
                }
              }, 20), Gs < ds && (Bs.push({
                from: Gs,
                to: ds
              }), Ys += ds - Gs);
              return {
                total: Ys,
                pL: Bs
              }
            }(ds.from, ds.to, this.stateDeco);
            if (Gs.total < Ys) return;
            let Xs, Es, qs = this.scrollTarget ? this.scrollTarget.range.head : null;
            if (xs) {
              let ss, xs, fs = Bs / this.heightOracle.lineLength * this.heightOracle.lineHeight;
              if (null != qs) {
                let Bs = rf(Gs, qs),
                  Ys = ((this.visibleBottom - this.visibleTop) / 2 + fs) / ds.height;
                ss = Bs - Ys, xs = Bs + Ys
              } else ss = (this.visibleTop - ds.top - fs) / ds.height, xs = (this.visibleBottom - ds.top + fs) / ds.height;
              Xs = Xf(Gs, ss), Es = Xf(Gs, xs)
            } else {
              let xs = Gs.total * this.heightOracle.charWidth,
                fs = Bs * this.heightOracle.charWidth,
                Ys = 0;
              if (xs > 2e6)
                for (let Bs of ss) Bs.from >= ds.from && Bs.from < ds.to && Bs.size != Bs.displaySize && Bs.from * this.heightOracle.charWidth + Ys < this.pixelViewport.left && (Ys = Bs.size - Bs.displaySize);
              let rs, Ns, Ks = this.pixelViewport.left + Ys,
                ws = this.pixelViewport.right + Ys;
              if (null != qs) {
                let ss = rf(Gs, qs),
                  ds = ((ws - Ks) / 2 + fs) / xs;
                rs = ss - ds, Ns = ss + ds
              } else rs = (Ks - fs) / xs, Ns = (ws + fs) / xs;
              Xs = Xf(Gs, rs), Es = Xf(Gs, Ns)
            }
            Xs > ds.from && rs(ds.from, Xs, ds, Gs), Es < ds.to && rs(Es, ds.to, ds, Gs)
          };
        for (let fs of this.viewportLines) Array.isArray(fs.type) ? fs.type.forEach(Es) : Es(fs);
        return Xs
      }
      gapSize(ss, ds, xs, fs) {
        let Bs = rf(fs, xs) - rf(fs, ds);
        return this.heightOracle.lineWrapping ? ss.height * Bs : fs.total * this.heightOracle.charWidth * Bs
      }
      updateLineGaps(ss) {
        Jf.same(ss, this.lineGaps) || (this.lineGaps = ss, this.lineGapDeco = Ts.set(ss.map((ss => ss.draw(this, this.heightOracle.lineWrapping)))))
      }
      computeVisibleRanges(ss) {
        let ds = this.stateDeco;
        this.lineGaps.length && (ds = ds.concat(this.lineGapDeco));
        let xs = [];
        fs.A.spans(ds, this.viewport.from, this.viewport.to, {
          span(ss, ds) {
            xs.push({
              from: ss,
              to: ds
            })
          },
          point() {}
        }, 20);
        let Bs = 0;
        if (xs.length != this.hxs.length) Bs = 12;
        else
          for (let fs = 0; fs < xs.length && !(8 & Bs); fs++) {
            let ds = this.hxs[fs],
              Gs = xs[fs];
            ds.from == Gs.from && ds.to == Gs.to || (Bs |= 4, ss && ss.mapPos(ds.from, -1) == Gs.from && ss.mapPos(ds.to, 1) == Gs.to || (Bs |= 8))
          }
        return this.hxs = xs, Bs
      }
      lineBlockAt(ss) {
        return ss >= this.viewport.from && ss <= this.viewport.to && this.viewportLines.find((ds => ds.from <= ss && ds.to >= ss)) || Kf(this.heightMap.lineAt(ss, Ix.ByPos, this.heightOracle, 0, 0), this.scaler)
      }
      lineBlockAtHeight(ss) {
        return ss >= this.viewportLines[0].top && ss <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((ds => ds.top <= ss && ds.bottom >= ss)) || Kf(this.heightMap.lineAt(this.scaler.fromDOM(ss), Ix.ByHeight, this.heightOracle, 0, 0), this.scaler)
      }
      getScrollOffset() {
        return (this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top) * this.scaleY
      }
      scrollAnchorAt(ss) {
        let ds = this.lineBlockAtHeight(ss + 8);
        return ds.from >= this.viewport.from || this.viewportLines[0].top - ss > 200 ? ds : this.viewportLines[0]
      }
      elementAtHeight(ss) {
        return Kf(this.heightMap.blockAt(this.scaler.fromDOM(ss), this.heightOracle, 0, 0), this.scaler)
      }
      get docHeight() {
        return this.scaler.toDOM(this.heightMap.height)
      }
      get contentHeight() {
        return this.docHeight + this.paddingTop + this.paddingBottom
      }
    }
    class Yf {
      constructor(ss, ds) {
        this.from = ss, this.to = ds
      }
    }

    function Xf(ss, ds) {
      let {
        total: xs,
        pL: fs
      } = ss;
      if (ds <= 0) return fs[0].from;
      if (ds >= 1) return fs[fs.length - 1].to;
      let Bs = Math.floor(xs * ds);
      for (let Gs = 0;; Gs++) {
        let {
          from: ss,
          to: ds
        } = fs[Gs], xs = ds - ss;
        if (Bs <= xs) return ss + Bs;
        Bs -= xs
      }
    }

    function rf(ss, ds) {
      let xs = 0;
      for (let {
          from: fs,
          to: Bs
        }
        of ss.pL) {
        if (ds <= Bs) {
          xs += ds - fs;
          break
        }
        xs += Bs - fs
      }
      return xs / ss.total
    }
    const Ef = {
      toDOM: ss => ss,
      fromDOM: ss => ss,
      scale: 1,
      eq(ss) {
        return ss == this
      }
    };

    function qf(ss) {
      let ds = ss.facet(dd).filter((ss => "function" != typeof ss)),
        xs = ss.facet(fd).filter((ss => "function" != typeof ss));
      return xs.length && ds.push(fs.A.join(xs)), ds
    }
    class Nf {
      constructor(ss, ds, xs) {
        let fs = 0,
          Bs = 0,
          Gs = 0;
        this.viewports = xs.map((xs => {
          let {
            from: Bs,
            to: Gs
          } = xs, Ys = ds.lineAt(Bs, Ix.ByPos, ss, 0, 0).top, Xs = ds.lineAt(Gs, Ix.ByPos, ss, 0, 0).bottom;
          return fs += Xs - Ys, {
            from: Bs,
            to: Gs,
            top: Ys,
            bottom: Xs,
            domTop: 0,
            domBottom: 0
          }
        })), this.scale = (7e6 - fs) / (ds.height - fs);
        for (let Ys of this.viewports) Ys.domTop = Gs + (Ys.top - Bs) * this.scale, Gs = Ys.domBottom = Ys.domTop + (Ys.bottom - Ys.top), Bs = Ys.bottom
      }
      toDOM(ss) {
        for (let ds = 0, xs = 0, fs = 0;; ds++) {
          let Bs = ds < this.viewports.length ? this.viewports[ds] : null;
          if (!Bs || ss < Bs.top) return fs + (ss - xs) * this.scale;
          if (ss <= Bs.bottom) return Bs.domTop + (ss - Bs.top);
          xs = Bs.bottom, fs = Bs.domBottom
        }
      }
      fromDOM(ss) {
        for (let ds = 0, xs = 0, fs = 0;; ds++) {
          let Bs = ds < this.viewports.length ? this.viewports[ds] : null;
          if (!Bs || ss < Bs.domTop) return xs + (ss - fs) / this.scale;
          if (ss <= Bs.domBottom) return Bs.top + (ss - Bs.domTop);
          xs = Bs.bottom, fs = Bs.domBottom
        }
      }
      eq(ss) {
        return ss instanceof Nf && (this.scale == ss.scale && this.viewports.length == ss.viewports.length && this.viewports.every(((ds, xs) => ds.from == ss.viewports[xs].from && ds.to == ss.viewports[xs].to)))
      }
    }

    function Kf(ss, ds) {
      if (1 == ds.scale) return ss;
      let xs = ds.toDOM(ss.top),
        fs = ds.toDOM(ss.bottom);
      return new mx(ss.from, ss.length, xs, fs - xs, Array.isArray(ss._content) ? ss._content.map((ss => Kf(ss, ds))) : ss._content)
    }
    const wf = fs.r.define({
        combine: ss => ss.join(" ")
      }),
      Lf = fs.r.define({
        combine: ss => ss.indexOf(!0) > -1
      }),
      Vf = Bs.d.newName(),
      Ff = Bs.d.newName(),
      Of = Bs.d.newName(),
      pf = {
        "&light": "." + Ff,
        "&dark": "." + Of
      };

    function uf(ss, ds, xs) {
      return new Bs.d(ds, {
        finish: ds => /&/.test(ds) ? ds.replace(/&\w*/, (ds => {
          if ("&" == ds) return ss;
          if (!xs || !xs[ds]) throw new RangeError(`Unsupported selector: ${ds}`);
          return xs[ds]
        })) : ss + " " + ds
      })
    }
    const gf = uf("." + Vf, {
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
      ef = {
        childList: !0,
        characterData: !0,
        subtree: !0,
        attributes: !0,
        characterDataOldValue: !0
      },
      Rf = Rs.ie && Rs.ie_version <= 11;
    class Sf {
      constructor(ss) {
        this.view = ss, this.active = !1, this.editContext = null, this.selectionRange = new jj, this.selectionChanged = !1, this.delayedFlush = -1, this.resizeTimeout = -1, this.queue = [], this.delayedAndroidKey = null, this.flushingAndroidKey = -1, this.lastChange = 0, this.scrollTargets = [], this.intersection = null, this.resizeScroll = null, this.intersecting = !1, this.gapIntersection = null, this.gaps = [], this.printQuery = null, this.parentCheck = -1, this.dom = ss.contentDOM, this.observer = new MutationObserver((ds => {
          for (let ss of ds) this.queue.push(ss);
          (Rs.ie && Rs.ie_version <= 11 || Rs.ios && ss.composing) && ds.some((ss => "childList" == ss.type && ss.removedNodes.length || "characterData" == ss.type && ss.oldValue.length > ss.target.nodeValue.length)) ? this.flushSoon() : this.flush()
        })), !window.EditContext || !Rs.android || !1 === ss.constructor.EDIT_CONTEXT || Rs.chrome && Rs.chrome_version < 126 || (this.editContext = new Hf(ss), ss.state.facet(nj) && (ss.contentDOM.editContext = this.editContext.editContext)), Rf && (this.onCharData = ss => {
          this.queue.push({
            target: ss.target,
            type: "characterData",
            oldValue: ss.prevValue
          }), this.flushSoon()
        }), this.onSelectionChange = this.onSelectionChange.bind(this), this.Qp = this.Qp.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), window.matchMedia && (this.printQuery = window.matchMedia("print")), "function" == typeof ResizeObserver && (this.resizeScroll = new ResizeObserver((() => {
          var ss;
          (null === (ss = this.view.docView) || void 0 === ss ? void 0 : ss.lastUpdate) < Date.now() - 75 && this.Qp()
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
      Qp() {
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
        if (this.gapIntersection && (ss.length != this.gaps.length || this.gaps.some(((ds, xs) => ds != ss[xs])))) {
          this.gapIntersection.disconnect();
          for (let ds of ss) this.gapIntersection.observe(ds);
          this.gaps = ss
        }
      }
      onSelectionChange(ss) {
        let ds = this.selectionChanged;
        if (!this.readSelectionRange() || this.delayedAndroidKey) return;
        let {
          view: xs
        } = this, fs = this.selectionRange;
        if (xs.state.facet(nj) ? xs.root.activeElement != this.dom : !ms(this.dom, fs)) return;
        let Bs = fs.anchorNode && xs.docView.tile.nearest(fs.anchorNode);
        Bs && Bs.isWidget() && Bs.widget.ignoreEvent(ss) ? ds || (this.selectionChanged = !1) : (Rs.ie && Rs.ie_version <= 11 || Rs.android && Rs.chrome) && !xs.state.selection.main.empty && fs.focusNode && Qs(fs.focusNode, fs.focusOffset, fs.anchorNode, fs.anchorOffset) ? this.flushSoon() : this.flush(!1)
      }
      readSelectionRange() {
        let {
          view: ss
        } = this, ds = ls(ss.root);
        if (!ds) return !1;
        let xs = Rs.safari && 11 == ss.root.nodeType && ss.root.activeElement == this.dom && function(ss, ds) {
          if (ds.getComposedRanges) {
            let xs = ds.getComposedRanges(ss.root)[0];
            if (xs) return Wf(ss, xs)
          }
          let xs = null;

          function fs(ss) {
            ss.preventDefault(), ss.stopImmediatePropagation(), xs = ss.getTargetRanges()[0]
          }
          return ss.contentDOM.addEventListener("beforeinput", fs, !0), ss.dom.ownerDocument.execCommand("indent"), ss.contentDOM.removeEventListener("beforeinput", fs, !0), xs ? Wf(ss, xs) : null
        }(this.view, ds) || ds;
        if (!xs || this.selectionRange.eq(xs)) return !1;
        let fs = ms(this.dom, xs);
        return fs && !this.selectionChanged && ss.inputState.lastFocusTime > Date.now() - 200 && ss.inputState.lastTouchTime < Date.now() - 300 && function(ss, ds) {
          let xs = ds.focusNode,
            fs = ds.focusOffset;
          if (!xs || ds.anchorNode != xs || ds.anchorOffset != fs) return !1;
          for (fs = Math.min(fs, Ms(xs));;)
            if (fs) {
              if (1 != xs.nodeType) return !1;
              let ss = xs.childNodes[fs - 1];
              "false" == ss.contentEditable ? fs-- : (xs = ss, fs = Ms(xs))
            } else {
              if (xs == ss) return !0;
              fs = ks(xs), xs = xs.parentNode
            }
        }(this.dom, xs) ? (this.view.inputState.lastFocusTime = 0, ss.docView.updateSelection(), !1) : (this.selectionRange.setRange(xs), fs && (this.selectionChanged = !0), !0)
      }
      setSelectionRange(ss, ds) {
        this.selectionRange.set(ss.node, ss.offset, ds.node, ds.offset), this.selectionChanged = !1
      }
      clearSelectionRange() {
        this.selectionRange.set(null, 0, null, 0)
      }
      listenForScroll() {
        this.parentCheck = -1;
        let ss = 0,
          ds = null;
        for (let xs = this.dom; xs;)
          if (1 == xs.nodeType) !ds && ss < this.scrollTargets.length && this.scrollTargets[ss] == xs ? ss++ : ds || (ds = this.scrollTargets.slice(0, ss)), ds && ds.push(xs), xs = xs.assignedSlot || xs.parentNode;
          else {
            if (11 != xs.nodeType) break;
            xs = xs.host
          } if (ss < this.scrollTargets.length && !ds && (ds = this.scrollTargets.slice(0, ss)), ds) {
          for (let ss of this.scrollTargets) ss.removeEventListener("scroll", this.onScroll);
          for (let ss of this.scrollTargets = ds) ss.addEventListener("scroll", this.onScroll)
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
        this.active || (this.observer.observe(this.dom, ef), Rf && this.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.active = !0)
      }
      stop() {
        this.active && (this.active = !1, this.observer.disconnect(), Rf && this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData))
      }
      clear() {
        this.processRecords(), this.queue.length = 0, this.selectionChanged = !1
      }
      delayAndroidKey(ss, ds) {
        var xs;
        if (!this.delayedAndroidKey) {
          let ss = () => {
            let ss = this.delayedAndroidKey;
            if (ss) {
              this.clearDelayedAndroidKey(), this.view.inputState.lastKeyCode = ss.keyCode, this.view.inputState.lastKeyTime = Date.now(), !this.flush() && ss.force && Bj(this.dom, ss.key, ss.keyCode)
            }
          };
          this.flushingAndroidKey = this.view.win.requestAnimationFrame(ss)
        }
        this.delayedAndroidKey && "Enter" != ss || (this.delayedAndroidKey = {
          key: ss,
          keyCode: ds,
          force: this.lastChange < Date.now() - 50 || !!(null === (xs = this.delayedAndroidKey) || void 0 === xs ? void 0 : xs.force)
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
        let ds = -1,
          xs = -1,
          fs = !1;
        for (let Bs of ss) {
          let ss = this.readMutation(Bs);
          ss && (ss.typeOver && (fs = !0), -1 == ds ? ({
            from: ds,
            to: xs
          } = ss) : (ds = Math.min(ss.from, ds), xs = Math.max(ss.to, xs)))
        }
        return {
          from: ds,
          to: xs,
          typeOver: fs
        }
      }
      readChange() {
        let {
          from: ss,
          to: ds,
          typeOver: xs
        } = this.processRecords(), fs = this.selectionChanged && ms(this.dom, this.selectionRange);
        if (ss < 0 && !fs) return null;
        ss > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1;
        let Bs = new Bx(this.view, ss, ds, xs);
        return this.view.docView.domChanged = {
          newSel: Bs.newSel ? Bs.newSel.main : null
        }, Bs
      }
      flush() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.delayedFlush >= 0 || this.delayedAndroidKey) return !1;
        ss && this.readSelectionRange();
        let ds = this.readChange();
        if (!ds) return this.view.requestMeasure(), !1;
        let xs = this.view.state,
          fs = Yx(this.view, ds);
        return this.view.state == xs && (ds.domChanged || ds.newSel && !Ex(this.view.state.selection, ds.newSel.main)) && this.view.update([]), fs
      }
      readMutation(ss) {
        let ds = this.view.docView.tile.nearest(ss.target);
        if (!ds || ds.isWidget()) return null;
        if (ds.markDirty("attributes" == ss.type), "childList" == ss.type) {
          let xs = bf(ds, ss.previousSibling || ss.target.previousSibling, -1),
            fs = bf(ds, ss.nextSibling || ss.target.nextSibling, 1);
          return {
            from: xs ? ds.posAfter(xs) : ds.posAtStart,
            to: fs ? ds.posBefore(fs) : ds.posAtEnd,
            typeOver: !1
          }
        }
        return "characterData" == ss.type ? {
          from: ds.posAtStart,
          to: ds.posAtEnd,
          typeOver: ss.target.nodeValue == ss.oldValue
        } : null
      }
      setWindow(ss) {
        ss != this.win && (this.removeWindowListeners(this.win), this.win = ss, this.addWindowListeners(this.win))
      }
      addWindowListeners(ss) {
        ss.addEventListener("resize", this.Qp), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : ss.addEventListener("beforeprint", this.onPrint), ss.addEventListener("scroll", this.onScroll), ss.document.addEventListener("selectionchange", this.onSelectionChange)
      }
      removeWindowListeners(ss) {
        ss.removeEventListener("scroll", this.onScroll), ss.removeEventListener("resize", this.Qp), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : ss.removeEventListener("beforeprint", this.onPrint), ss.document.removeEventListener("selectionchange", this.onSelectionChange)
      }
      update(ss) {
        this.editContext && (this.editContext.update(ss), ss.startState.facet(nj) != ss.state.facet(nj) && (ss.view.contentDOM.editContext = ss.state.facet(nj) ? this.editContext.editContext : null))
      }
      destroy() {
        var ss, ds, xs;
        this.stop(), null === (ss = this.intersection) || void 0 === ss || ss.disconnect(), null === (ds = this.gapIntersection) || void 0 === ds || ds.disconnect(), null === (xs = this.resizeScroll) || void 0 === xs || xs.disconnect();
        for (let fs of this.scrollTargets) fs.removeEventListener("scroll", this.onScroll);
        this.removeWindowListeners(this.win), clearTimeout(this.parentCheck), clearTimeout(this.resizeTimeout), this.win.cancelAnimationFrame(this.delayedFlush), this.win.cancelAnimationFrame(this.flushingAndroidKey), this.editContext && (this.view.contentDOM.editContext = null, this.editContext.destroy())
      }
    }

    function bf(ss, ds, xs) {
      for (; ds;) {
        let fs = Kd.get(ds);
        if (fs && fs.parent == ss) return fs;
        let Bs = ds.parentNode;
        ds = Bs != ss.dom ? Bs : xs > 0 ? ds.nextSibling : ds.previousSibling
      }
      return null
    }

    function Wf(ss, ds) {
      let xs = ds.startContainer,
        fs = ds.startOffset,
        Bs = ds.endContainer,
        Gs = ds.endOffset,
        Ys = ss.docView.domAtPos(ss.state.selection.main.anchor, 1);
      return Qs(Ys.node, Ys.offset, Bs, Gs) && ([xs, fs, Bs, Gs] = [Bs, Gs, xs, fs]), {
        anchorNode: xs,
        anchorOffset: fs,
        focusNode: Bs,
        focusOffset: Gs
      }
    }
    class Hf {
      constructor(ss) {
        this.from = 0, this.to = 0, this.pendingContextChange = null, this.handlers = Object.create(null), this.composing = null, this.resetRange(ss.state);
        let ds = this.editContext = new window.EditContext({
          text: ss.state.doc.sliceString(this.from, this.to),
          selectionStart: this.toContextPos(Math.max(this.from, Math.min(this.to, ss.state.selection.main.anchor))),
          selectionEnd: this.toContextPos(ss.state.selection.main.head)
        });
        this.handlers.textupdate = xs => {
          let Bs = ss.state.selection.main,
            {
              anchor: Gs,
              head: Ys
            } = Bs,
            Xs = this.toEditorPos(xs.updateRangeStart),
            rs = this.toEditorPos(xs.updateRangeEnd);
          ss.inputState.composing >= 0 && !this.composing && (this.composing = {
            contextBase: xs.updateRangeStart,
            editorBase: Xs,
            drifted: !1
          });
          let Es = rs - Xs > xs.text.length;
          Xs == this.from && Gs < this.from ? Xs = Gs : rs == this.to && Gs > this.to && (rs = Gs);
          let qs = rx(ss.state.sliceDoc(Xs, rs), xs.text, (Es ? Bs.from : Bs.to) - Xs, Es ? "end" : null);
          if (!qs) {
            let ds = fs.j.single(this.toEditorPos(xs.selectionStart), this.toEditorPos(xs.selectionEnd));
            return void(Ex(ds, Bs) || ss.dispatch({
              selection: ds,
              userEvent: "select"
            }))
          }
          let Ns = {
            from: qs.from + Xs,
            to: qs.toA + Xs,
            insert: fs.H.of(xs.text.slice(qs.from, qs.toB).split("\n"))
          };
          if ((Rs.mac || Rs.android) && Ns.from == Ys - 1 && /^\. ?$/.test(xs.text) && "off" == ss.contentDOM.getAttribute("autocorrect") && (Ns = {
              from: Xs,
              to: rs,
              insert: fs.H.of([xs.text.replace(".", " ")])
            }), this.pendingContextChange = Ns, !ss.state.readOnly) {
            let ds = this.to - this.from + (Ns.to - Ns.from + Ns.insert.length);
            Xx(ss, Ns, fs.j.single(this.toEditorPos(xs.selectionStart, ds), this.toEditorPos(xs.selectionEnd, ds)))
          }
          this.pendingContextChange && (this.revertPending(ss.state), this.setSelection(ss.state)), Ns.from < Ns.to && !Ns.insert.length && ss.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(ds.text.slice(Math.max(0, xs.updateRangeStart - 1), Math.min(ds.text.length, xs.updateRangeStart + 1))) && this.handlers.compositionend(xs)
        }, this.handlers.characterboundsupdate = xs => {
          let fs = [],
            Bs = null;
          for (let ds = this.toEditorPos(xs.rangeStart), Gs = this.toEditorPos(xs.rangeEnd); ds < Gs; ds++) {
            let xs = ss.coordsForChar(ds);
            Bs = xs && new DOMRect(xs.left, xs.top, xs.right - xs.left, xs.bottom - xs.top) || Bs || new DOMRect, fs.push(Bs)
          }
          ds.updateCharacterBounds(xs.rangeStart, fs)
        }, this.handlers.textformatupdate = ds => {
          let xs = [];
          for (let ss of ds.getTextFormats()) {
            let ds = ss.underlineStyle,
              fs = ss.underlineThickness;
            if (!/none/i.test(ds) && !/none/i.test(fs)) {
              let Bs = this.toEditorPos(ss.rangeStart),
                Gs = this.toEditorPos(ss.rangeEnd);
              if (Bs < Gs) {
                let ss = `text-decoration: underline ${/^[a-z]/.test(ds)?ds+" ":"Dashed"==ds?"dashed ":"Squiggle"==ds?"wavy ":""}${/thin/i.test(fs)?1:2}px`;
                xs.push(Ts.mark({
                  attributes: {
                    style: ss
                  }
                }).range(Bs, Gs))
              }
            }
          }
          ss.dispatch({
            effects: kj.of(Ts.set(xs))
          })
        }, this.handlers.compositionstart = () => {
          ss.inputState.composing < 0 && (ss.inputState.composing = 0, ss.inputState.compositionFirstChange = !0)
        }, this.handlers.compositionend = () => {
          if (ss.inputState.composing = -1, ss.inputState.compositionFirstChange = null, this.composing) {
            let {
              drifted: ds
            } = this.composing;
            this.composing = null, ds && this.reset(ss.state)
          }
        };
        for (let xs in this.handlers) ds.addEventListener(xs, this.handlers[xs]);
        this.measureReq = {
          read: ss => {
            this.editContext.updateControlBounds(ss.contentDOM.getBoundingClientRect());
            let ds = ls(ss.root);
            ds && ds.rangeCount && this.editContext.updateSelectionBounds(ds.getRangeAt(0).getBoundingClientRect())
          }
        }
      }
      applyEdits(ss) {
        let ds = 0,
          xs = !1,
          fs = this.pendingContextChange;
        return ss.changes.iterChanges(((Bs, Gs, Ys, Xs, rs) => {
          if (xs) return;
          let Es = rs.length - (Gs - Bs);
          if (fs && Gs >= fs.to) {
            if (fs.from == Bs && fs.to == Gs && fs.insert.eq(rs)) return fs = this.pendingContextChange = null, ds += Es, void(this.to += Es);
            fs = null, this.revertPending(ss.state)
          }
          if (Bs += ds, (Gs += ds) <= this.from) this.from += Es, this.to += Es;
          else if (Bs < this.to) {
            if (Bs < this.from || Gs > this.to || this.to - this.from + rs.length > 3e4) return void(xs = !0);
            this.editContext.updateText(this.toContextPos(Bs), this.toContextPos(Gs), rs.toString()), this.to += Es
          }
          ds += Es
        })), fs && !xs && this.revertPending(ss.state), !xs
      }
      update(ss) {
        let ds = this.pendingContextChange,
          xs = ss.startState.selection.main;
        this.composing && (this.composing.drifted || !ss.changes.touchesRange(xs.from, xs.to) && ss.transactions.some((ss => !ss.isUserEvent("input.type") && ss.changes.touchesRange(this.from, this.to)))) ? (this.composing.drifted = !0, this.composing.editorBase = ss.changes.mapPos(this.composing.editorBase)) : this.applyEdits(ss) && this.rangeIsValid(ss.state) ? (ss.docChanged || ss.selectionSet || ds) && this.setSelection(ss.state) : (this.pendingContextChange = null, this.reset(ss.state)), (ss.geometryChanged || ss.docChanged || ss.selectionSet) && ss.view.requestMeasure(this.measureReq)
      }
      resetRange(ss) {
        let {
          head: ds
        } = ss.selection.main;
        this.from = Math.max(0, ds - 1e4), this.to = Math.min(ss.doc.length, ds + 1e4)
      }
      reset(ss) {
        this.resetRange(ss), this.editContext.updateText(0, this.editContext.text.length, ss.doc.sliceString(this.from, this.to)), this.setSelection(ss)
      }
      revertPending(ss) {
        let ds = this.pendingContextChange;
        this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(ds.from), this.toContextPos(ds.from + ds.insert.length), ss.doc.sliceString(ds.from, ds.to))
      }
      setSelection(ss) {
        let {
          main: ds
        } = ss.selection, xs = this.toContextPos(Math.max(this.from, Math.min(this.to, ds.anchor))), fs = this.toContextPos(ds.head);
        this.editContext.selectionStart == xs && this.editContext.selectionEnd == fs || this.editContext.updateSelection(xs, fs)
      }
      rangeIsValid(ss) {
        let {
          head: ds
        } = ss.selection.main;
        return !(this.from > 0 && ds - this.from < 500 || this.to < ss.doc.length && this.to - ds < 500 || this.to - this.from > 3e4)
      }
      toEditorPos(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.to - this.from;
        ss = Math.min(ss, ds);
        let xs = this.composing;
        return xs && xs.drifted ? xs.editorBase + (ss - xs.contextBase) : ss + this.from
      }
      toContextPos(ss) {
        let ds = this.composing;
        return ds && ds.drifted ? ds.contextBase + (ss - ds.editorBase) : ss - this.from
      }
      destroy() {
        for (let ss in this.handlers) this.editContext.removeEventListener(ss, this.handlers[ss])
      }
    }
    class vf {
      get state() {
        return this.viewState.state
      }
      get viewport() {
        return this.viewState.viewport
      }
      get hxs() {
        return this.viewState.hxs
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
        var ds;
        this.plugins = [], this.pluginMap = new Map, this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = !1, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.contentDOM = document.createElement("div"), this.scrollDOM = document.createElement("div"), this.scrollDOM.tabIndex = -1, this.scrollDOM.className = "cm-scroller", this.scrollDOM.appendChild(this.contentDOM), this.announceDOM = document.createElement("div"), this.announceDOM.className = "cm-announced", this.announceDOM.setAttribute("aria-live", "polite"), this.dom = document.createElement("div"), this.dom.appendChild(this.announceDOM), this.dom.appendChild(this.scrollDOM), ss.parent && ss.parent.appendChild(this.dom);
        let {
          dispatch: xs
        } = ss;
        this.dispatchTransactions = ss.dispatchTransactions || xs && (ss => ss.forEach((ss => xs(ss, this)))) || (ss => this.update(ss)), this.dispatch = this.dispatch.bind(this), this._root = ss.root || function(ss) {
          for (; ss;) {
            if (ss && (9 == ss.nodeType || 11 == ss.nodeType && ss.host)) return ss;
            ss = ss.assignedSlot || ss.parentNode
          }
          return null
        }(ss.parent) || document, this.viewState = new Gf(this, ss.state || fs.n.create(ss)), ss.scrollTo && ss.scrollTo.is(Qj) && (this.viewState.scrollTarget = ss.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(tj).map((ss => new Dj(ss)));
        for (let fs of this.plugins) fs.update(this);
        this.observer = new Sf(this), this.inputState = new qx(this), this.inputState.ensureHandlers(this.plugins), this.docView = new zd(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), (null === (ds = document.fonts) || void 0 === ds ? void 0 : ds.ready) && document.fonts.ready.then((() => {
          this.viewState.mustMeasureContent = "refresh", this.requestMeasure()
        }))
      }
      dispatch() {
        for (var ss = arguments.length, ds = new Array(ss), xs = 0; xs < ss; xs++) ds[xs] = arguments[xs];
        let Bs = 1 == ds.length && ds[0] instanceof fs.J ? ds : 1 == ds.length && Array.isArray(ds[0]) ? ds[0] : [this.state.update(...ds)];
        this.dispatchTransactions(Bs, this)
      }
      update(ss) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.update are not allowed while an update is in progress");
        let ds, xs = !1,
          Bs = !1,
          Gs = this.state;
        for (let fs of ss) {
          if (fs.startState != Gs) throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");
          Gs = fs.state
        }
        if (this.destroyed) return void(this.viewState.state = Gs);
        let Ys = this.hasFocus,
          Xs = 0,
          rs = null;
        ss.some((ss => ss.annotation(Tx))) ? (this.inputState.notifiedFocused = Ys, Xs = 1) : Ys != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = Ys, rs = yx(Gs, Ys), rs || (Xs = 1));
        let Es = this.observer.delayedAndroidKey,
          qs = null;
        if (Es ? (this.observer.clearDelayedAndroidKey(), qs = this.observer.readChange(), (qs && !this.state.doc.eq(Gs.doc) || !this.state.selection.eq(Gs.selection)) && (qs = null)) : this.observer.clear(), Gs.facet(fs.n.phrases) != this.state.facet(fs.n.phrases)) return this.setState(Gs);
        ds = qd.create(this, Gs, ss), ds.flags |= Xs;
        let Ns = this.viewState.scrollTarget;
        try {
          this.updateState = 2;
          for (let ds of ss) {
            if (Ns && (Ns = Ns.map(ds.changes)), ds.scrollIntoView) {
              let {
                main: ss
              } = ds.state.selection, {
                x: xs,
                y: Bs
              } = this.state.facet(vf.cursorScrollMargin);
              Ns = new Ij(ss.empty ? ss : fs.j.cursor(ss.head, ss.head > ss.anchor ? -1 : 1), "nearest", "nearest", Bs, xs)
            }
            for (let ss of ds.effects) ss.is(Qj) && (Ns = ss.value.clip(this.state))
          }
          this.viewState.update(ds, Ns), this.bidiCache = yf.update(this.bidiCache, ds.changes), ds.empty || (this.updatePlugins(ds), this.inputState.update(ds)), xs = this.docView.update(ds), this.state.facet(rd) != this.styleModules && this.mountStyles(), Bs = this.updateAttrs(), this.showAnnouncements(ss), this.docView.updateSelection(xs, ss.some((ss => ss.isUserEvent("select.pointer"))))
        } finally {
          this.updateState = 0
        }
        if (ds.startState.facet(wf) != ds.state.facet(wf) && (this.viewState.mustMeasureContent = !0), (xs || Bs || Ns || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(), xs && this.docViewUpdate(), !ds.empty)
          for (let fs of this.state.facet(Zj)) try {
            fs(ds)
          } catch (Ks) {
            Pj(this.state, Ks, "update listener")
          }(rs || qs) && Promise.resolve().then((() => {
            rs && this.state == rs.startState && this.dispatch(rs), qs && !Yx(this, qs) && Es.force && Bj(this.contentDOM, Es.key, Es.keyCode)
          }))
      }
      setState(ss) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");
        if (this.destroyed) return void(this.viewState.state = ss);
        this.updateState = 2;
        let ds = this.hasFocus;
        try {
          for (let ss of this.plugins) ss.destroy(this);
          this.viewState = new Gf(this, ss), this.plugins = ss.facet(tj).map((ss => new Dj(ss))), this.pluginMap.clear();
          for (let ss of this.plugins) ss.update(this);
          this.docView.destroy(), this.docView = new zd(this), this.inputState.ensureHandlers(this.plugins), this.mountStyles(), this.updateAttrs(), this.bidiCache = []
        } finally {
          this.updateState = 0
        }
        ds && this.focus(), this.requestMeasure()
      }
      updatePlugins(ss) {
        let ds = ss.startState.facet(tj),
          xs = ss.state.facet(tj);
        if (ds != xs) {
          let fs = [];
          for (let Bs of xs) {
            let xs = ds.indexOf(Bs);
            if (xs < 0) fs.push(new Dj(Bs));
            else {
              let ds = this.plugins[xs];
              ds.mustUpdate = ss, fs.push(ds)
            }
          }
          for (let ds of this.plugins) ds.mustUpdate != ss && ds.destroy(this);
          this.plugins = fs, this.pluginMap.clear()
        } else
          for (let fs of this.plugins) fs.mustUpdate = ss;
        for (let fs = 0; fs < this.plugins.length; fs++) this.plugins[fs].update(this);
        ds != xs && this.inputState.ensureHandlers(this.plugins)
      }
      docViewUpdate() {
        for (let ds of this.plugins) {
          let xs = ds.value;
          if (xs && xs.docViewUpdate) try {
            xs.docViewUpdate(this)
          } catch (ss) {
            Pj(this.state, ss, "doc view update listener")
          }
        }
      }
      measure() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.destroyed) return;
        if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) return this.measureScheduled = -1, void this.requestMeasure();
        this.measureScheduled = 0, ss && this.observer.forceFlush();
        let ds = null,
          xs = this.viewState.scrollParent,
          fs = this.viewState.getScrollOffset(),
          {
            scrollAnchorPos: Bs,
            scrollAnchorHeight: Gs
          } = this.viewState;
        Math.abs(fs - this.viewState.scrollOffset) > 1 && (Gs = -1), this.viewState.scrollAnchorHeight = -1;
        try {
          for (let ss = 0;; ss++) {
            if (Gs < 0)
              if (Gj(xs || this.win)) Bs = -1, Gs = this.viewState.heightMap.height;
              else {
                let ss = this.viewState.scrollAnchorAt(fs);
                Bs = ss.from, Gs = ss.top
              } this.updateState = 1;
            let Xs = this.viewState.measure();
            if (!Xs && !this.measureRequests.length && null == this.viewState.scrollTarget) break;
            if (ss > 5) {
              console.warn(this.measureRequests.length ? "Measure loop restarted more than 5 times" : "Viewport failed to stabilize");
              break
            }
            let rs = [];
            4 & Xs || ([this.measureRequests, rs] = [rs, this.measureRequests]);
            let Es = rs.map((ss => {
                try {
                  return ss.read(this)
                } catch (ds) {
                  return Pj(this.state, ds), Tf
                }
              })),
              qs = qd.create(this, this.state, []),
              Ns = !1;
            qs.flags |= Xs, ds ? ds.flags |= Xs : ds = qs, this.updateState = 2, qs.empty || (this.updatePlugins(qs), this.inputState.update(qs), this.updateAttrs(), Ns = this.docView.update(qs), Ns && this.docViewUpdate());
            for (let ss = 0; ss < rs.length; ss++)
              if (Es[ss] != Tf) try {
                let ds = rs[ss];
                ds.write && ds.write(Es[ss], this)
              } catch (Ys) {
                Pj(this.state, Ys)
              }
            if (Ns && this.docView.updateSelection(!0), !qs.viewportChanged && 0 == this.measureRequests.length) {
              if (this.viewState.editorHeight) {
                if (this.viewState.scrollTarget) {
                  this.docView.scrollIntoView(this.viewState.scrollTarget), this.viewState.scrollTarget = null, Gs = -1;
                  continue
                } {
                  let ss = ((Bs < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(Bs).top) - Gs) / this.scaleY;
                  if ((ss > 1 || ss < -1) && (xs == this.scrollDOM || this.hasFocus || Math.max(this.inputState.lastWheelEvent, this.inputState.lastTouchTime) > Date.now() - 100)) {
                    fs += ss, xs ? xs.scrollTop += ss : this.win.scrollBy(0, ss), Gs = -1;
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
        if (ds && !ds.empty)
          for (let Xs of this.state.facet(Zj)) Xs(ds)
      }
      get themeClasses() {
        return Vf + " " + (this.state.facet(Lf) ? Of : Ff) + " " + this.state.facet(wf)
      }
      updateAttrs() {
        let ss = Zf(this, sd, {
            class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses
          }),
          ds = {
            spellcheck: "false",
            autocorrect: "off",
            autocapitalize: "off",
            writingsuggestions: "false",
            translate: "no",
            contenteditable: this.state.facet(nj) ? "true" : "false",
            class: "cm-content",
            style: `${Rs.tabSize}: ${this.state.tabSize}`,
            role: "textbox",
            "aria-multiline": "true"
          };
        this.state.readOnly && (ds["aria-readonly"] = "true"), Zf(this, jd, ds);
        let xs = this.observer.ignore((() => {
          let xs = cs(this.contentDOM, this.contentAttrs, ds),
            fs = cs(this.dom, this.editorAttrs, ss);
          return xs || fs
        }));
        return this.editorAttrs = ss, this.contentAttrs = ds, xs
      }
      showAnnouncements(ss) {
        let ds = !0;
        for (let xs of ss)
          for (let ss of xs.effects)
            if (ss.is(vf.announce)) {
              ds && (this.announceDOM.textContent = ""), ds = !1, this.announceDOM.appendChild(document.createElement("div")).textContent = ss.value
            }
      }
      mountStyles() {
        this.styleModules = this.state.facet(rd);
        let ss = this.state.facet(vf.cspNonce);
        Bs.d.mount(this.root, this.styleModules.concat(gf).reverse(), ss ? {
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
            for (let ds = 0; ds < this.measureRequests.length; ds++)
              if (this.measureRequests[ds].key === ss.key) return void(this.measureRequests[ds] = ss);
          this.measureRequests.push(ss)
        }
      }
      plugin(ss) {
        let ds = this.pluginMap.get(ss);
        return (void 0 === ds || ds && ds.plugin != ss) && this.pluginMap.set(ss, ds = this.plugins.find((ds => ds.plugin == ss)) || null), ds && ds.update(this).value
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
      moveByChar(ss, ds, xs) {
        return td(this, ss, Pd(this, ss, ds, xs))
      }
      moveByGroup(ss, ds) {
        return td(this, ss, Pd(this, ss, ds, (ds => function(ss, ds, xs) {
          let Bs = ss.state.charCategorizer(ds),
            Gs = Bs(xs);
          return ss => {
            let ds = Bs(ss);
            return Gs == fs.i.Space && (Gs = ds), Gs == ds
          }
        }(this, ss.head, ds))))
      }
      visualLineSide(ss, ds) {
        let xs = this.bidiSpans(ss),
          Bs = this.textDirectionAt(ss.from),
          Gs = xs[ds ? xs.length - 1 : 0];
        return fs.j.cursor(Gs.side(ds, Bs) + ss.from, Gs.forward(!ds, Bs) ? 1 : -1)
      }
      moveToLineBoundary(ss, ds) {
        return function(ss, ds, xs, Bs) {
          let Gs = kd(ss, ds.head, ds.assoc || -1),
            Ys = Bs && Gs.type == Us.Text && (ss.lineWrapping || Gs.widgetLineBreaks) ? ss.coordsAtPos(ds.assoc < 0 && ds.head > Gs.from ? ds.head - 1 : ds.head) : null;
          if (Ys) {
            let ds = ss.dom.getBoundingClientRect(),
              Bs = ss.textDirectionAt(Gs.from),
              Xs = ss.posAtCoords({
                x: xs == (Bs == Ej.LTR) ? ds.right - 1 : ds.left + 1,
                y: (Ys.top + Ys.bottom) / 2
              });
            if (null != Xs) return fs.j.cursor(Xs, xs ? -1 : 1)
          }
          return fs.j.cursor(xs ? Gs.to : Gs.from, xs ? -1 : 1)
        }(this, ss, ds, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2])
      }
      moveVertically(ss, ds, xs) {
        return td(this, ss, function(ss, ds, xs, Bs) {
          let Gs = ds.head,
            Ys = xs ? 1 : -1;
          if (Gs == (xs ? ss.state.doc.length : 0)) return fs.j.cursor(Gs, ds.assoc);
          let Xs, rs = ds.goalColumn,
            Es = ss.contentDOM.getBoundingClientRect(),
            qs = ss.coordsAtPos(Gs, ds.assoc || ((ds.empty ? xs : ds.head == ds.from) ? 1 : -1)),
            Ns = ss.documentTop;
          if (qs) null == rs && (rs = qs.left - Es.left), Xs = Ys < 0 ? qs.top : qs.bottom;
          else {
            let ds = ss.viewState.lineBlockAt(Gs);
            null == rs && (rs = Math.min(Es.right - Es.left, ss.defaultCharacterWidth * (Gs - ds.from))), Xs = (Ys < 0 ? ds.top : ds.bottom) + Ns
          }
          let Ks = Es.left + rs,
            ws = ss.viewState.heightOracle.textHeight >> 1,
            Ls = null !== Bs && void 0 !== Bs ? Bs : ws;
          for (let Vs = 0;; Vs += ws) {
            let ds = Xs + (Ls + Vs) * Ys,
              Bs = Dd(ss, {
                x: Ks,
                y: ds
              }, !1, Ys);
            if (xs ? ds > Es.bottom : ds < Es.top) return fs.j.cursor(Bs.pos, Bs.assoc);
            let Gs = ss.coordsAtPos(Bs.pos, Bs.assoc),
              qs = Gs ? (Gs.top + Gs.bottom) / 2 : 0;
            if (!Gs || (xs ? qs > Xs : qs < Xs)) return fs.j.cursor(Bs.pos, Bs.assoc, void 0, rs)
          }
        }(this, ss, ds, xs))
      }
      domAtPos(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return this.docView.domAtPos(ss, ds)
      }
      posAtDOM(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.docView.posFromDOM(ss, ds)
      }
      posAtCoords(ss) {
        let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this.readMeasured();
        let xs = Dd(this, ss, ds);
        return xs && xs.pos
      }
      posAndSideAtCoords(ss) {
        let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return this.readMeasured(), Dd(this, ss, ds)
      }
      coordsAtPos(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.readMeasured();
        let xs = this.docView.coordsAt(ss, ds);
        if (!xs || xs.left == xs.right) return xs;
        let fs = this.state.doc.lineAt(ss),
          Bs = this.bidiSpans(fs);
        return ts(xs, Bs[pj.find(Bs, ss - fs.from, -1, ds)].dir == Ej.LTR == ds > 0)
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
        return !this.state.facet(lj) || ss < this.viewport.from || ss > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(ss))
      }
      get lineWrapping() {
        return this.viewState.heightOracle.lineWrapping
      }
      bidiSpans(ss) {
        if (ss.length > Uf) return bj(ss.length);
        let ds, xs = this.textDirectionAt(ss.from);
        for (let Bs of this.bidiCache)
          if (Bs.from == ss.from && Bs.dir == xs && (Bs.fresh || uj(Bs.isolates, ds = Gd(this, ss)))) return Bs.order;
        ds || (ds = Gd(this, ss));
        let fs = Sj(ss.text, xs, ds);
        return this.bidiCache.push(new yf(ss.from, ss.to, xs, ds, !0, fs)), fs
      }
      get hasFocus() {
        var ss;
        return (this.dom.ownerDocument.hasFocus() || Rs.safari && (null === (ss = this.inputState) || void 0 === ss ? void 0 : ss.lastContextMenu) > Date.now() - 3e4) && this.root.activeElement == this.contentDOM
      }
      focus() {
        this.observer.ignore((() => {
          fj(this.contentDOM), this.docView.updateSelection()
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
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var xs, Bs, Gs, Ys;
        return Qj.of(new Ij("number" == typeof ss ? fs.j.cursor(ss) : ss, null !== (xs = ds.y) && void 0 !== xs ? xs : "nearest", null !== (Bs = ds.x) && void 0 !== Bs ? Bs : "nearest", null !== (Gs = ds.yMargin) && void 0 !== Gs ? Gs : 5, null !== (Ys = ds.xMargin) && void 0 !== Ys ? Ys : 5))
      }
      scrollSnapshot() {
        let {
          scrollTop: ss,
          scrollLeft: ds
        } = this.scrollDOM, xs = this.viewState.scrollAnchorAt(ss);
        return Qj.of(new Ij(fs.j.cursor(xs.from), "start", "start", xs.top - ss, ds, !0))
      }
      setTabFocusMode(ss) {
        null == ss ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : "boolean" == typeof ss ? this.inputState.tabFocusMode = ss ? 0 : -1 : 0 != this.inputState.tabFocusMode && (this.inputState.tabFocusMode = Date.now() + ss)
      }
      static domEventHandlers(ss) {
        return hj.define((() => ({})), {
          eventHandlers: ss
        })
      }
      static domEventObservers(ss) {
        return hj.define((() => ({})), {
          eventObservers: ss
        })
      }
      static theme(ss, ds) {
        let xs = Bs.d.newName(),
          fs = [wf.of(xs), rd.of(uf(`.${xs}`, ss))];
        return ds && ds.dark && fs.push(Lf.of(!0)), fs
      }
      static baseTheme(ss) {
        return fs.w.lowest(rd.of(uf("." + Vf, ss, pf)))
      }
      static findFromDOM(ss) {
        var ds;
        let xs = ss.querySelector(".cm-content"),
          fs = xs && Kd.get(xs) || Kd.get(ss);
        return (null === (ds = null === fs || void 0 === fs ? void 0 : fs.root) || void 0 === ds ? void 0 : ds.view) || null
      }
    }
    vf.styleModule = rd, vf.inputHandler = Cj, vf.clipboardInputFilter = zj, vf.clipboardOutputFilter = aj, vf.scrollHandler = mj, vf.focusChangeEffect = Aj, vf.perLineTextDirection = lj, vf.exceptionSink = yj, vf.updateListener = Zj, vf.editable = nj, vf.mouseSelectionStyle = Tj, vf.dragMovesSelection = Uj, vf.clickAddsSelectionRange = vj, vf.Wx = dd, vf.blockWrappers = xd, vf.outerDecorations = fd, vf.atomicRanges = Jd, vf.bidiIsolatedRanges = Bd, vf.cursorScrollMargin = fs.r.define({
      combine: ss => {
        let ds = 5,
          xs = 5;
        for (let fs of ss) "number" == typeof fs ? ds = xs = fs : ({
          x: ds,
          y: xs
        } = fs);
        return {
          x: ds,
          y: xs
        }
      }
    }), vf.scrollMargins = Yd, vf.darkTheme = Lf, vf.cspNonce = fs.r.define({
      combine: ss => ss.length ? ss[0] : ""
    }), vf.contentAttributes = jd, vf.editorAttributes = sd, vf.lineWrapping = vf.contentAttributes.of({
      class: "cm-lineWrapping"
    }), vf.announce = fs.F.define();
    const Uf = 4096,
      Tf = {};
    class yf {
      constructor(ss, ds, xs, fs, Bs, Gs) {
        this.from = ss, this.to = ds, this.dir = xs, this.isolates = fs, this.fresh = Bs, this.order = Gs
      }
      static update(ss, ds) {
        if (ds.empty && !ss.some((ss => ss.fresh))) return ss;
        let xs = [],
          fs = ss.length ? ss[ss.length - 1].dir : Ej.LTR;
        for (let Bs = Math.max(0, ss.length - 10); Bs < ss.length; Bs++) {
          let Gs = ss[Bs];
          Gs.dir != fs || ds.touchesRange(Gs.from, Gs.to) || xs.push(new yf(ds.mapPos(Gs.from, 1), ds.mapPos(Gs.to, -1), Gs.dir, Gs.isolates, !1, Gs.order))
        }
        return xs
      }
    }

    function Zf(ss, ds, xs) {
      for (let fs = ss.state.facet(ds), Bs = fs.length - 1; Bs >= 0; Bs--) {
        let ds = fs[Bs],
          Gs = "function" == typeof ds ? ds(ss) : ds;
        Gs && Ss(Gs, xs)
      }
      return xs
    }
    const Cf = Rs.mac ? "mac" : Rs.windows ? "win" : Rs.linux ? "linux" : "key";

    function Af(ss, ds, xs) {
      return ds.altKey && (ss = "Alt-" + ss), ds.ctrlKey && (ss = "Ctrl-" + ss), ds.metaKey && (ss = "Meta-" + ss), !1 !== xs && ds.shiftKey && (ss = "Shift-" + ss), ss
    }
    const zf = fs.w.default(vf.domEventHandlers({
        keydown: (ss, ds) => Pf(of(ds.state), ss, ds, "editor")
      })),
      af = fs.r.define({
        enables: zf
      }),
      lf = new WeakMap;

    function of(ss) {
      let ds = ss.facet(af),
        xs = lf.get(ds);
      return xs || lf.set(ds, xs = function(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Cf,
          xs = Object.create(null),
          fs = Object.create(null),
          Bs = (ss, ds) => {
            let xs = fs[ss];
            if (null == xs) fs[ss] = ds;
            else if (xs != ds) throw new Error("Key binding " + ss + " is used both as a regular binding and as a multi-stroke prefix")
          },
          Gs = (ss, fs, Gs, Ys, Xs) => {
            var rs, Es;
            let qs = xs[ss] || (xs[ss] = Object.create(null)),
              Ns = fs.split(/ (?!$)/).map((ss => function(ss, ds) {
                const xs = ss.split(/-(?!$)/);
                let fs, Bs, Gs, Ys, Xs = xs[xs.length - 1];
                "Space" == Xs && (Xs = " ");
                for (let rs = 0; rs < xs.length - 1; ++rs) {
                  const ss = xs[rs];
                  if (/^(cmd|meta|m)$/i.test(ss)) Ys = !0;
                  else if (/^a(lt)?$/i.test(ss)) fs = !0;
                  else if (/^(c|ctrl|control)$/i.test(ss)) Bs = !0;
                  else if (/^s(hift)?$/i.test(ss)) Gs = !0;
                  else {
                    if (!/^mod$/i.test(ss)) throw new Error("Unrecognized modifier name: " + ss);
                    "mac" == ds ? Ys = !0 : Bs = !0
                  }
                }
                return fs && (Xs = "Alt-" + Xs), Bs && (Xs = "Ctrl-" + Xs), Ys && (Xs = "Meta-" + Xs), Gs && (Xs = "Shift-" + Xs), Xs
              }(ss, ds)));
            for (let ds = 1; ds < Ns.length; ds++) {
              let xs = Ns.slice(0, ds).join(" ");
              Bs(xs, !0), qs[xs] || (qs[xs] = {
                preventDefault: !0,
                stopPropagation: !1,
                run: [ds => {
                  let fs = If = {
                    view: ds,
                    prefix: xs,
                    scope: ss
                  };
                  return setTimeout((() => {
                    If == fs && (If = null)
                  }), Qf), !0
                }]
              })
            }
            let Ks = Ns.join(" ");
            Bs(Ks, !1);
            let ws = qs[Ks] || (qs[Ks] = {
              preventDefault: !1,
              stopPropagation: !1,
              run: (null === (Es = null === (rs = qs._any) || void 0 === rs ? void 0 : rs.run) || void 0 === Es ? void 0 : Es.slice()) || []
            });
            Gs && ws.run.push(Gs), Ys && (ws.preventDefault = !0), Xs && (ws.stopPropagation = !0)
          };
        for (let Ys of ss) {
          let ss = Ys.scope ? Ys.scope.split(" ") : ["editor"];
          if (Ys.any)
            for (let ds of ss) {
              let ss = xs[ds] || (xs[ds] = Object.create(null));
              ss._any || (ss._any = {
                preventDefault: !1,
                stopPropagation: !1,
                run: []
              });
              let {
                any: fs
              } = Ys;
              for (let ds in ss) ss[ds].run.push((ss => fs(ss, kf)))
            }
          let fs = Ys[ds] || Ys.key;
          if (fs)
            for (let ds of ss) Gs(ds, fs, Ys.run, Ys.preventDefault, Ys.stopPropagation), Ys.shift && Gs(ds, "Shift-" + fs, Ys.shift, Ys.preventDefault, Ys.stopPropagation)
        }
        return xs
      }(ds.reduce(((ss, ds) => ss.concat(ds)), []))), xs
    }

    function mf(ss, ds, xs) {
      return Pf(of(ss.state), ds, ss, xs)
    }
    let If = null;
    const Qf = 4e3;
    let kf = null;

    function Pf(ss, ds, xs, Bs) {
      kf = ds;
      let Es = function(ss) {
          var ds = !(Xs && ss.metaKey && ss.shiftKey && !ss.ctrlKey && !ss.altKey || rs && ss.shiftKey && ss.key && 1 == ss.key.length || "Unidentified" == ss.key) && ss.key || (ss.shiftKey ? Ys : Gs)[ss.keyCode] || ss.key || "Unidentified";
          return "Esc" == ds && (ds = "Escape"), "Del" == ds && (ds = "Delete"), "Left" == ds && (ds = "ArrowLeft"), "Up" == ds && (ds = "ArrowUp"), "Right" == ds && (ds = "ArrowRight"), "Down" == ds && (ds = "ArrowDown"), ds
        }(ds),
        qs = (0, fs.K)(Es, 0),
        Ns = (0, fs.M)(qs) == Es.length && " " != Es,
        Ks = "",
        ws = !1,
        Ls = !1,
        Vs = !1;
      If && If.view == xs && If.scope == Bs && (Ks = If.prefix + " ", Vx.indexOf(ds.keyCode) < 0 && (Ls = !0, If = null));
      let Fs, is, Os = new Set,
        ps = ss => {
          if (ss) {
            for (let ds of ss.run)
              if (!Os.has(ds) && (Os.add(ds), ds(xs))) return ss.stopPropagation && (Vs = !0), !0;
            ss.preventDefault && (ss.stopPropagation && (Vs = !0), Ls = !0)
          }
          return !1
        },
        us = ss[Bs];
      return us && (ps(us[Ks + Af(Es, ds, !Ns)]) ? ws = !0 : !Ns || !(ds.altKey || ds.metaKey || ds.ctrlKey) || Rs.windows && ds.ctrlKey && ds.altKey || Rs.mac && ds.altKey && !ds.ctrlKey && !ds.metaKey || !(Fs = Gs[ds.keyCode]) || Fs == Es ? Ns && ds.shiftKey && ps(us[Ks + Af(Es, ds, !0)]) && (ws = !0) : (ps(us[Ks + Af(Fs, ds, !0)]) || ds.shiftKey && (is = Ys[ds.keyCode]) != Es && is != Fs && ps(us[Ks + Af(is, ds, !1)])) && (ws = !0), !ws && ps(us._any) && (ws = !0)), Ls && (ws = !0), ws && Vs && ds.stopPropagation(), kf = null, ws
    }
    class nf {
      constructor(ss, ds, xs, fs, Bs) {
        this.className = ss, this.left = ds, this.top = xs, this.width = fs, this.height = Bs
      }
      draw() {
        let ss = document.createElement("div");
        return ss.className = this.className, this.adjust(ss), ss
      }
      update(ss, ds) {
        return ds.className == this.className && (this.adjust(ss), !0)
      }
      adjust(ss) {
        ss.style.left = this.left + "px", ss.style.top = this.top + "px", null != this.width && (ss.style.width = this.width + "px"), ss.style.height = this.height + "px"
      }
      eq(ss) {
        return this.left == ss.left && this.top == ss.top && this.width == ss.width && this.height == ss.height && this.className == ss.className
      }
      static forRange(ss, ds, xs) {
        if (xs.empty) {
          let fs = ss.coordsAtPos(xs.head, xs.assoc || 1);
          if (!fs) return [];
          let Bs = Mf(ss);
          return [new nf(ds, fs.left - Bs.left, fs.top - Bs.top, null, fs.bottom - fs.top)]
        }
        return function(ss, ds, xs) {
          if (xs.to <= ss.viewport.from || xs.from >= ss.viewport.to) return [];
          let fs = Math.max(xs.from, ss.viewport.from),
            Bs = Math.min(xs.to, ss.viewport.to),
            Gs = ss.textDirection == Ej.LTR,
            Ys = ss.contentDOM,
            Xs = Ys.getBoundingClientRect(),
            rs = Mf(ss),
            Es = Ys.querySelector(".cm-line"),
            qs = Es && window.getComputedStyle(Es),
            Ns = Xs.left + (qs ? parseInt(qs.paddingLeft) + Math.min(0, parseInt(qs.textIndent)) : 0),
            Ks = Xs.right - (qs ? parseInt(qs.paddingRight) : 0),
            ws = kd(ss, fs, 1),
            Ls = kd(ss, Bs, -1),
            Vs = ws.type == Us.Text ? ws : null,
            Fs = Ls.type == Us.Text ? Ls : null;
          Vs && (ss.lineWrapping || ws.widgetLineBreaks) && (Vs = tf(ss, fs, 1, Vs));
          Fs && (ss.lineWrapping || Ls.widgetLineBreaks) && (Fs = tf(ss, Bs, -1, Fs));
          if (Vs && Fs && Vs.from == Fs.from && Vs.to == Fs.to) return Os(ps(xs.from, xs.to, Vs));
          {
            let ds = Vs ? ps(xs.from, null, Vs) : us(ws, !1),
              fs = Fs ? ps(null, xs.to, Fs) : us(Ls, !0),
              Bs = [];
            return (Vs || ws).to < (Fs || Ls).from - (Vs && Fs ? 1 : 0) || ws.widgetLineBreaks > 1 && ds.bottom + ss.defaultLineHeight / 2 < fs.top ? Bs.push(is(Ns, ds.bottom, Ks, fs.top)) : ds.bottom < fs.top && ss.elementAtHeight((ds.bottom + fs.top) / 2).type == Us.Text && (ds.bottom = fs.top = (ds.bottom + fs.top) / 2), Os(ds).concat(Bs).concat(Os(fs))
          }

          function is(ss, xs, fs, Bs) {
            return new nf(ds, ss - rs.left, xs - rs.top, Math.max(0, fs - ss), Bs - xs)
          }

          function Os(ss) {
            let {
              top: ds,
              bottom: xs,
              horizontal: fs
            } = ss, Bs = [];
            for (let Gs = 0; Gs < fs.length; Gs += 2) Bs.push(is(fs[Gs], ds, fs[Gs + 1], xs));
            return Bs
          }

          function ps(ds, xs, fs) {
            let Bs = 1e9,
              Ys = -1e9,
              Xs = [];

            function rs(ds, xs, rs, Es, qs) {
              let ws = ss.coordsAtPos(ds, ds == fs.to ? -2 : 2),
                Ls = ss.coordsAtPos(rs, rs == fs.from ? 2 : -2);
              ws && Ls && (Bs = Math.min(ws.top, Ls.top, Bs), Ys = Math.max(ws.bottom, Ls.bottom, Ys), qs == Ej.LTR ? Xs.push(Gs && xs ? Ns : ws.left, Gs && Es ? Ks : Ls.right) : Xs.push(!Gs && Es ? Ns : Ls.left, !Gs && xs ? Ks : ws.right))
            }
            let Es = null !== ds && void 0 !== ds ? ds : fs.from,
              qs = null !== xs && void 0 !== xs ? xs : fs.to;
            for (let Gs of ss.hxs)
              if (Gs.to > Es && Gs.from < qs)
                for (let fs = Math.max(Gs.from, Es), Bs = Math.min(Gs.to, qs);;) {
                  let Gs = ss.state.doc.lineAt(fs);
                  for (let Ys of ss.bidiSpans(Gs)) {
                    let ss = Ys.from + Gs.from,
                      Xs = Ys.to + Gs.from;
                    if (ss >= Bs) break;
                    Xs > fs && rs(Math.max(ss, fs), null == ds && ss <= Es, Math.min(Xs, Bs), null == xs && Xs >= qs, Ys.dir)
                  }
                  if (fs = Gs.to + 1, fs >= Bs) break
                }
            return 0 == Xs.length && rs(Es, null == ds, qs, null == xs, ss.textDirection), {
              top: Bs,
              bottom: Ys,
              horizontal: Xs
            }
          }

          function us(ss, ds) {
            let xs = Xs.top + (ds ? ss.top : ss.bottom);
            return {
              top: xs,
              bottom: xs,
              horizontal: []
            }
          }
        }(ss, ds, xs)
      }
    }

    function Mf(ss) {
      let ds = ss.scrollDOM.getBoundingClientRect();
      return {
        left: (ss.textDirection == Ej.LTR ? ds.left : ds.right - ss.scrollDOM.clientWidth * ss.scaleX) - ss.scrollDOM.scrollLeft * ss.scaleX,
        top: ds.top - ss.scrollDOM.scrollTop * ss.scaleY
      }
    }

    function tf(ss, ds, xs, fs) {
      let Bs = ss.coordsAtPos(ds, 2 * xs);
      if (!Bs) return fs;
      let Gs = ss.dom.getBoundingClientRect(),
        Ys = (Bs.top + Bs.bottom) / 2,
        Xs = ss.posAtCoords({
          x: Gs.left + 1,
          y: Ys
        }),
        rs = ss.posAtCoords({
          x: Gs.right - 1,
          y: Ys
        });
      return null == Xs || null == rs ? fs : {
        from: Math.max(fs.from, Math.min(Xs, rs)),
        to: Math.min(fs.to, Math.max(Xs, rs))
      }
    }
    class hf {
      constructor(ss, ds) {
        this.view = ss, this.layer = ds, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = {
          read: this.measure.bind(this),
          write: this.draw.bind(this)
        }, this.dom = ss.scrollDOM.appendChild(document.createElement("div")), this.dom.classList.add("cm-layer"), ds.above && this.dom.classList.add("cm-layer-above"), ds.class && this.dom.classList.add(ds.class), this.scale(), this.dom.setAttribute("aria-hidden", "true"), this.setOrder(ss.state), ss.requestMeasure(this.measureReq), ds.mount && ds.mount(this.dom, ss)
      }
      update(ss) {
        ss.startState.facet(Df) != ss.state.facet(Df) && this.setOrder(ss.state), (this.layer.update(ss, this.dom) || ss.geometryChanged) && (this.scale(), ss.view.requestMeasure(this.measureReq))
      }
      docViewUpdate(ss) {
        !1 !== this.layer.updateOnDocViewUpdate && ss.requestMeasure(this.measureReq)
      }
      setOrder(ss) {
        let ds = 0,
          xs = ss.facet(Df);
        for (; ds < xs.length && xs[ds] != this.layer;) ds++;
        this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - ds)
      }
      measure() {
        return this.layer.markers(this.view)
      }
      scale() {
        let {
          scaleX: ss,
          scaleY: ds
        } = this.view;
        ss == this.scaleX && ds == this.scaleY || (this.scaleX = ss, this.scaleY = ds, this.dom.style.transform = `scale(${1/ss}, ${1/ds})`)
      }
      draw(ss) {
        if (ss.length != this.drawn.length || ss.some(((ss, ds) => {
            return xs = ss, fs = this.drawn[ds], !(xs.constructor == fs.constructor && xs.eq(fs));
            var xs, fs
          }))) {
          let ds = this.dom.firstChild,
            xs = 0;
          for (let fs of ss) fs.update && ds && fs.constructor && this.drawn[xs].constructor && fs.update(ds, this.drawn[xs]) ? (ds = ds.nextSibling, xs++) : this.dom.insertBefore(fs.draw(), ds);
          for (; ds;) {
            let ss = ds.nextSibling;
            ds.remove(), ds = ss
          }
          this.drawn = ss, Rs.webkit && (this.dom.style.display = this.dom.firstChild ? "" : "none")
        }
      }
      destroy() {
        this.layer.destroy && this.layer.destroy(this.dom, this.view), this.dom.remove()
      }
    }
    const Df = fs.r.define();

    function sJ(ss) {
      return [hj.define((ds => new hf(ds, ss))), Df.of(ss)]
    }
    const jJ = fs.r.define({
      combine: ss => (0, fs.Q)(ss, {
        cursorBlinkRate: 1200,
        drawRangeCursor: !0,
        iosSelectionHandles: !0
      }, {
        cursorBlinkRate: (ss, ds) => Math.min(ss, ds),
        drawRangeCursor: (ss, ds) => ss || ds
      })
    });

    function dJ() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [jJ.of(ss), fJ, BJ, GJ, oj.of(!0)]
    }

    function xJ(ss) {
      return ss.startState.facet(jJ) != ss.state.facet(jJ)
    }
    const fJ = sJ({
      above: !0,
      markers(ss) {
        let {
          state: ds
        } = ss, xs = ds.facet(jJ), Bs = [];
        for (let Gs of ds.selection.pL) {
          let Ys = Gs == ds.selection.main;
          if (Gs.empty || xs.drawRangeCursor && !(Ys && Rs.ios && xs.iosSelectionHandles)) {
            let ds = Ys ? "cm-cursor cm-cursor-primary" : "cm-cursor cm-cursor-secondary",
              xs = Gs.empty ? Gs : fs.j.cursor(Gs.head, Gs.assoc);
            for (let fs of nf.forRange(ss, ds, xs)) Bs.push(fs)
          }
        }
        return Bs
      },
      update(ss, ds) {
        ss.transactions.some((ss => ss.selection)) && (ds.style.animationName = "cm-blink" == ds.style.animationName ? "cm-blink2" : "cm-blink");
        let xs = xJ(ss);
        return xs && JJ(ss.state, ds), ss.docChanged || ss.selectionSet || xs
      },
      mount(ss, ds) {
        JJ(ds.state, ss)
      },
      class: "cm-cursorLayer"
    });

    function JJ(ss, ds) {
      ds.style.animationDuration = ss.facet(jJ).cursorBlinkRate + "ms"
    }
    const BJ = sJ({
        above: !1,
        markers(ss) {
          let ds = [],
            {
              main: xs,
              pL: Bs
            } = ss.state.selection;
          for (let fs of Bs)
            if (!fs.empty)
              for (let xs of nf.forRange(ss, "cm-selectionBackground", fs)) ds.push(xs);
          if (Rs.ios && !xs.empty && ss.state.facet(jJ).iosSelectionHandles) {
            for (let Bs of nf.forRange(ss, "cm-selectionHandle cm-selectionHandle-start", fs.j.cursor(xs.from, 1))) ds.push(Bs);
            for (let Bs of nf.forRange(ss, "cm-selectionHandle cm-selectionHandle-end", fs.j.cursor(xs.to, 1))) ds.push(Bs)
          }
          return ds
        },
        update: (ss, ds) => ss.docChanged || ss.selectionSet || ss.viewportChanged || xJ(ss),
        class: "cm-selectionLayer"
      }),
      GJ = fs.w.highest(vf.theme({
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
      YJ = fs.F.define({
        map: (ss, ds) => null == ss ? null : ds.mapPos(ss)
      }),
      XJ = fs.G.define({
        create: () => null,
        update: (ss, ds) => (null != ss && (ss = ds.changes.mapPos(ss)), ds.effects.reduce(((ss, ds) => ds.is(YJ) ? ds.value : ss), ss))
      }),
      rJ = hj.fromClass(class {
        constructor(ss) {
          this.view = ss, this.cursor = null, this.measureReq = {
            read: this.readPos.bind(this),
            write: this.drawCursor.bind(this)
          }
        }
        update(ss) {
          var ds;
          let xs = ss.state.field(XJ);
          null == xs ? null != this.cursor && (null === (ds = this.cursor) || void 0 === ds || ds.remove(), this.cursor = null) : (this.cursor || (this.cursor = this.view.scrollDOM.appendChild(document.createElement("div")), this.cursor.className = "cm-dropCursor"), (ss.startState.field(XJ) != xs || ss.docChanged || ss.geometryChanged) && this.view.requestMeasure(this.measureReq))
        }
        readPos() {
          let {
            view: ss
          } = this, ds = ss.state.field(XJ), xs = null != ds && ss.coordsAtPos(ds);
          if (!xs) return null;
          let fs = ss.scrollDOM.getBoundingClientRect();
          return {
            left: xs.left - fs.left + ss.scrollDOM.scrollLeft * ss.scaleX,
            top: xs.top - fs.top + ss.scrollDOM.scrollTop * ss.scaleY,
            height: xs.bottom - xs.top
          }
        }
        drawCursor(ss) {
          if (this.cursor) {
            let {
              scaleX: ds,
              scaleY: xs
            } = this.view;
            ss ? (this.cursor.style.left = ss.left / ds + "px", this.cursor.style.top = ss.top / xs + "px", this.cursor.style.height = ss.height / xs + "px") : this.cursor.style.left = "-100000px"
          }
        }
        destroy() {
          this.cursor && this.cursor.remove()
        }
        setDropPos(ss) {
          this.view.state.field(XJ) != ss && this.view.dispatch({
            effects: YJ.of(ss)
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

    function EJ() {
      return [XJ, rJ]
    }

    function qJ(ss, ds, xs, fs, Bs) {
      ds.lastIndex = 0;
      for (let Gs, Ys = ss.iterRange(xs, fs), Xs = xs; !Ys.next().done; Xs += Ys.value.length)
        if (!Ys.lineBreak)
          for (; Gs = ds.exec(Ys.value);) Bs(Xs + Gs.index, Gs)
    }
    class NJ {
      constructor(ss) {
        const {
          regexp: ds,
          decoration: xs,
          decorate: fs,
          boundary: Bs,
          maxLength: Gs = 1e3
        } = ss;
        if (!ds.global) throw new RangeError("The regular expression given to MatchDecorator should have its 'g' flag set");
        if (this.regexp = ds, fs) this.addMatch = (ss, ds, xs, Bs) => fs(Bs, xs, xs + ss[0].length, ss, ds);
        else if ("function" == typeof xs) this.addMatch = (ss, ds, fs, Bs) => {
          let Gs = xs(ss, ds, fs);
          Gs && Bs(fs, fs + ss[0].length, Gs)
        };
        else {
          if (!xs) throw new RangeError("Either 'decorate' or 'decoration' should be provided to MatchDecorator");
          this.addMatch = (ss, ds, fs, Bs) => Bs(fs, fs + ss[0].length, xs)
        }
        this.boundary = Bs, this.maxLength = Gs
      }
      createDeco(ss) {
        let ds = new fs.x,
          xs = ds.add.bind(ds);
        for (let {
            from: fs,
            to: Bs
          }
          of
          function(ss, ds) {
            let xs = ss.hxs;
            if (1 == xs.length && xs[0].from == ss.viewport.from && xs[0].to == ss.viewport.to) return xs;
            let fs = [];
            for (let {
                from: Bs,
                to: Gs
              }
              of xs) Bs = Math.max(ss.state.doc.lineAt(Bs).from, Bs - ds), Gs = Math.min(ss.state.doc.lineAt(Gs).to, Gs + ds), fs.length && fs[fs.length - 1].to >= Bs ? fs[fs.length - 1].to = Gs : fs.push({
              from: Bs,
              to: Gs
            });
            return fs
          }(ss, this.maxLength)) qJ(ss.state.doc, this.regexp, fs, Bs, ((ds, fs) => this.addMatch(fs, ss, ds, xs)));
        return ds.finish()
      }
      updateDeco(ss, ds) {
        let xs = 1e9,
          fs = -1;
        return ss.docChanged && ss.changes.iterChanges(((ds, Bs, Gs, Ys) => {
          Ys >= ss.view.viewport.from && Gs <= ss.view.viewport.to && (xs = Math.min(Gs, xs), fs = Math.max(Ys, fs))
        })), ss.viewportMoved || fs - xs > 1e3 ? this.createDeco(ss.view) : fs > -1 ? this.updateRange(ss.view, ds.map(ss.changes), xs, fs) : ds
      }
      updateRange(ss, ds, xs, fs) {
        for (let Bs of ss.hxs) {
          let Gs = Math.max(Bs.from, xs),
            Ys = Math.min(Bs.to, fs);
          if (Ys >= Gs) {
            let xs = ss.state.doc.lineAt(Gs),
              fs = xs.to < Ys ? ss.state.doc.lineAt(Ys) : xs,
              Xs = Math.max(Bs.from, xs.from),
              rs = Math.min(Bs.to, fs.to);
            if (this.boundary) {
              for (; Gs > xs.from; Gs--)
                if (this.boundary.test(xs.text[Gs - 1 - xs.from])) {
                  Xs = Gs;
                  break
                } for (; Ys < fs.to; Ys++)
                if (this.boundary.test(fs.text[Ys - fs.from])) {
                  rs = Ys;
                  break
                }
            }
            let Es, qs = [],
              Ns = (ss, ds, xs) => qs.push(xs.range(ss, ds));
            if (xs == fs)
              for (this.regexp.lastIndex = Xs - xs.from;
                (Es = this.regexp.exec(xs.text)) && Es.index < rs - xs.from;) this.addMatch(Es, ss, Es.index + xs.from, Ns);
            else qJ(ss.state.doc, this.regexp, Xs, rs, ((ds, xs) => this.addMatch(xs, ss, ds, Ns)));
            ds = ds.update({
              filterFrom: Xs,
              filterTo: rs,
              filter: (ss, ds) => ss < Xs || ds > rs,
              add: qs
            })
          }
        }
        return ds
      }
    }
    const KJ = null != /x/.unicode ? "gu" : "g",
      wJ = new RegExp("[\0-\b\n-\x1f\x7f-\x9f\xad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]", KJ),
      LJ = {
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
    let VJ = null;
    const FJ = fs.r.define({
      combine(ss) {
        let ds = (0, fs.Q)(ss, {
          render: null,
          specialChars: wJ,
          addSpecialChars: null
        });
        return (ds.replaceTabs = ! function() {
          var ss;
          if (null == VJ && "undefined" != typeof document && document.body) {
            let ds = document.body.style;
            VJ = null != (null !== (ss = ds.tabSize) && void 0 !== ss ? ss : ds.MozTabSize)
          }
          return VJ || !1
        }()) && (ds.specialChars = new RegExp("\t|" + ds.specialChars.source, KJ)), ds.addSpecialChars && (ds.specialChars = new RegExp(ds.specialChars.source + "|" + ds.addSpecialChars.source, KJ)), ds
      }
    });

    function iJ() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [FJ.of(ss), OJ || (OJ = hj.fromClass(class {
        constructor(ss) {
          this.view = ss, this.Wx = Ts.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(ss.state.facet(FJ)), this.Wx = this.decorator.createDeco(ss)
        }
        makeDecorator(ss) {
          return new NJ({
            regexp: ss.specialChars,
            decoration: (ds, xs, Bs) => {
              let {
                doc: Gs
              } = xs.state, Ys = (0, fs.K)(ds[0], 0);
              if (9 == Ys) {
                let ss = Gs.lineAt(Bs),
                  ds = xs.state.tabSize,
                  Ys = (0, fs.U)(ss.text, ds, Bs - ss.from);
                return Ts.replace({
                  widget: new uJ((ds - Ys % ds) * this.view.defaultCharacterWidth / this.view.scaleX)
                })
              }
              return this.decorationCache[Ys] || (this.decorationCache[Ys] = Ts.replace({
                widget: new pJ(ss, Ys)
              }))
            },
            boundary: ss.replaceTabs ? void 0 : /[^]/
          })
        }
        update(ss) {
          let ds = ss.state.facet(FJ);
          ss.startState.facet(FJ) != ds ? (this.decorator = this.makeDecorator(ds), this.Wx = this.decorator.createDeco(ss.view)) : this.Wx = this.decorator.updateDeco(ss, this.Wx)
        }
      }, {
        Wx: ss => ss.Wx
      }))]
    }
    let OJ = null;
    class pJ extends vs {
      constructor(ss, ds) {
        super(), this.options = ss, this.code = ds
      }
      eq(ss) {
        return ss.code == this.code
      }
      toDOM(ss) {
        let ds = function(ss) {
            return ss >= 32 ? "\u2022" : 10 == ss ? "\u2424" : String.fromCharCode(9216 + ss)
          }(this.code),
          xs = ss.state.phrase("Control character") + " " + (LJ[this.code] || "0x" + this.code.toString(16)),
          fs = this.options.render && this.options.render(this.code, xs, ds);
        if (fs) return fs;
        let Bs = document.createElement("span");
        return Bs.textContent = ds, Bs.title = xs, Bs.setAttribute("aria-label", xs), Bs.className = "cm-specialChar", Bs
      }
      ignoreEvent() {
        return !1
      }
    }
    class uJ extends vs {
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

    function gJ() {
      return RJ
    }
    const eJ = Ts.line({
        class: "cm-activeLine"
      }),
      RJ = hj.fromClass(class {
        constructor(ss) {
          this.Wx = this.getDeco(ss)
        }
        update(ss) {
          (ss.docChanged || ss.selectionSet) && (this.Wx = this.getDeco(ss.view))
        }
        getDeco(ss) {
          let ds = -1,
            xs = [];
          for (let fs of ss.state.selection.pL) {
            let Bs = ss.lineBlockAt(fs.head);
            Bs.from > ds && (xs.push(eJ.range(Bs.from)), ds = Bs.from)
          }
          return Ts.set(xs)
        }
      }, {
        Wx: ss => ss.Wx
      });
    class SJ extends vs {
      constructor(ss) {
        super(), this.content = ss
      }
      toDOM(ss) {
        let ds = document.createElement("span");
        return ds.className = "cm-placeholder", ds.style.pointerEvents = "none", ds.appendChild("string" == typeof this.content ? document.createTextNode(this.content) : "function" == typeof this.content ? this.content(ss) : this.content.cloneNode(!0)), ds.setAttribute("aria-hidden", "true"), ds
      }
      coordsAt(ss) {
        let ds = ss.firstChild ? Is(ss.firstChild) : [];
        if (!ds.length) return null;
        let xs = window.getComputedStyle(ss.parentNode),
          fs = ts(ds[0], "rtl" != xs.direction),
          Bs = parseInt(xs.lineHeight);
        return fs.bottom - fs.top > 1.5 * Bs ? {
          left: fs.left,
          right: fs.right,
          top: fs.top,
          bottom: fs.top + Bs
        } : fs
      }
      ignoreEvent() {
        return !1
      }
    }

    function bJ(ss) {
      let ds = hj.fromClass(class {
        constructor(ds) {
          this.view = ds, this.placeholder = ss ? Ts.set([Ts.widget({
            widget: new SJ(ss),
            side: 1
          }).range(0)]) : Ts.none
        }
        get Wx() {
          return this.view.state.doc.length ? Ts.none : this.placeholder
        }
      }, {
        Wx: ss => ss.Wx
      });
      return "string" == typeof ss ? [ds, vf.contentAttributes.of({
        "aria-placeholder": ss
      })] : ds
    }
    const WJ = 2e3;

    function cJ(ss, ds) {
      let xs = ss.posAtCoords({
          x: ds.clientX,
          y: ds.clientY
        }, !1),
        Bs = ss.state.doc.lineAt(xs),
        Gs = xs - Bs.from,
        Ys = Gs > WJ ? -1 : Gs == Bs.length ? function(ss, ds) {
          let xs = ss.coordsAtPos(ss.viewport.from);
          return xs ? Math.round(Math.abs((xs.left - ds) / ss.defaultCharacterWidth)) : -1
        }(ss, ds.clientX) : (0, fs.U)(Bs.text, ss.state.tabSize, xs - Bs.from);
      return {
        line: Bs.number,
        col: Ys,
        off: Gs
      }
    }

    function HJ(ss, ds) {
      let xs = cJ(ss, ds),
        Bs = ss.state.selection;
      return xs ? {
        update(ss) {
          if (ss.docChanged) {
            let ds = ss.changes.mapPos(ss.startState.doc.line(xs.line).from),
              fs = ss.state.doc.lineAt(ds);
            xs = {
              line: fs.number,
              col: xs.col,
              off: Math.min(xs.off, fs.length)
            }, Bs = Bs.map(ss.changes)
          }
        },
        get(ds, Gs, Ys) {
          let Xs = cJ(ss, ds);
          if (!Xs) return Bs;
          let rs = function(ss, ds, xs) {
            let Bs = Math.min(ds.line, xs.line),
              Gs = Math.max(ds.line, xs.line),
              Ys = [];
            if (ds.off > WJ || xs.off > WJ || ds.col < 0 || xs.col < 0) {
              let Xs = Math.min(ds.off, xs.off),
                rs = Math.max(ds.off, xs.off);
              for (let ds = Bs; ds <= Gs; ds++) {
                let xs = ss.doc.line(ds);
                xs.length <= rs && Ys.push(fs.j.range(xs.from + Xs, xs.to + rs))
              }
            } else {
              let Xs = Math.min(ds.col, xs.col),
                rs = Math.max(ds.col, xs.col);
              for (let ds = Bs; ds <= Gs; ds++) {
                let xs = ss.doc.line(ds),
                  Bs = (0, fs._)(xs.text, Xs, ss.tabSize, !0);
                if (Bs < 0) Ys.push(fs.j.cursor(xs.to));
                else {
                  let ds = (0, fs._)(xs.text, rs, ss.tabSize);
                  Ys.push(fs.j.range(xs.from + Bs, xs.from + ds))
                }
              }
            }
            return Ys
          }(ss.state, xs, Xs);
          return rs.length ? Ys ? fs.j.create(rs.concat(Bs.pL)) : fs.j.create(rs) : Bs
        }
      } : null
    }

    function vJ(ss) {
      let ds = (null === ss || void 0 === ss ? void 0 : ss.eventFilter) || (ss => ss.altKey && 0 == ss.button);
      return vf.mouseSelectionStyle.of(((ss, xs) => ds(xs) ? HJ(ss, xs) : null))
    }
    const UJ = {
        Alt: [18, ss => !!ss.altKey],
        Control: [17, ss => !!ss.ctrlKey],
        Shift: [16, ss => !!ss.shiftKey],
        Meta: [91, ss => !!ss.metaKey]
      },
      TJ = {
        style: "cursor: crosshair"
      };

    function yJ() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        [ds, xs] = UJ[ss.key || "Alt"],
        fs = hj.fromClass(class {
          constructor(ss) {
            this.view = ss, this.isDown = !1
          }
          set(ss) {
            this.isDown != ss && (this.isDown = ss, this.view.update([]))
          }
        }, {
          eventObservers: {
            keydown(ss) {
              this.set(ss.keyCode == ds || xs(ss))
            },
            keyup(ss) {
              ss.keyCode != ds && xs(ss) || this.set(!1)
            },
            mousemove(ss) {
              this.set(xs(ss))
            }
          }
        });
      return [fs, vf.contentAttributes.of((ss => {
        var ds;
        return (null === (ds = ss.plugin(fs)) || void 0 === ds ? void 0 : ds.isDown) ? TJ : null
      }))]
    }
    const ZJ = "-10000px";
    class CJ {
      constructor(ss, ds, xs, fs) {
        this.facet = ds, this.createTooltipView = xs, this.removeTooltipView = fs, this.input = ss.state.facet(ds), this.tooltips = this.input.filter((ss => ss));
        let Bs = null;
        this.tooltipViews = this.tooltips.map((ss => Bs = xs(ss, Bs)))
      }
      update(ss, ds) {
        var xs;
        let fs = ss.state.facet(this.facet),
          Bs = fs.filter((ss => ss));
        if (fs === this.input) {
          for (let ds of this.tooltipViews) ds.update && ds.update(ss);
          return !1
        }
        let Gs = [],
          Ys = ds ? [] : null;
        for (let Xs = 0; Xs < Bs.length; Xs++) {
          let xs = Bs[Xs],
            fs = -1;
          if (xs) {
            for (let ss = 0; ss < this.tooltips.length; ss++) {
              let ds = this.tooltips[ss];
              ds && ds.create == xs.create && (fs = ss)
            }
            if (fs < 0) Gs[Xs] = this.createTooltipView(xs, Xs ? Gs[Xs - 1] : null), Ys && (Ys[Xs] = !!xs.above);
            else {
              let xs = Gs[Xs] = this.tooltipViews[fs];
              Ys && (Ys[Xs] = ds[fs]), xs.update && xs.update(ss)
            }
          }
        }
        for (let Xs of this.tooltipViews) Gs.indexOf(Xs) < 0 && (this.removeTooltipView(Xs), null === (xs = Xs.destroy) || void 0 === xs || xs.call(Xs));
        return ds && (Ys.forEach(((ss, xs) => ds[xs] = ss)), ds.length = Ys.length), this.input = fs, this.tooltips = Bs, this.tooltipViews = Gs, !0
      }
    }

    function AJ(ss) {
      let ds = ss.dom.ownerDocument.documentElement;
      return {
        top: 0,
        left: 0,
        bottom: ds.clientHeight,
        right: ds.clientWidth
      }
    }
    const zJ = fs.r.define({
        combine: ss => {
          var ds, xs, fs;
          return {
            position: Rs.ios ? "absolute" : (null === (ds = ss.find((ss => ss.position))) || void 0 === ds ? void 0 : ds.position) || "fixed",
            parent: (null === (xs = ss.find((ss => ss.parent))) || void 0 === xs ? void 0 : xs.parent) || null,
            tooltipSpace: (null === (fs = ss.find((ss => ss.tooltipSpace))) || void 0 === fs ? void 0 : fs.tooltipSpace) || AJ
          }
        }
      }),
      aJ = new WeakMap,
      lJ = hj.fromClass(class {
        constructor(ss) {
          this.view = ss, this.above = [], this.inView = !0, this.madeAbsolute = !1, this.lastTransaction = 0, this.measureTimeout = -1;
          let ds = ss.state.facet(zJ);
          this.position = ds.position, this.parent = ds.parent, this.classes = ss.themeClasses, this.createContainer(), this.measureReq = {
            read: this.readMeasure.bind(this),
            write: this.writeMeasure.bind(this),
            key: this
          }, this.resizeObserver = "function" == typeof ResizeObserver ? new ResizeObserver((() => this.measureSoon())) : null, this.manager = new CJ(ss, QJ, ((ss, ds) => this.createTooltip(ss, ds)), (ss => {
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
          let ds = this.manager.update(ss, this.above);
          ds && this.observeIntersection();
          let xs = ds || ss.geometryChanged,
            fs = ss.state.facet(zJ);
          if (fs.position != this.position && !this.madeAbsolute) {
            this.position = fs.position;
            for (let ss of this.manager.tooltipViews) ss.dom.style.position = this.position;
            xs = !0
          }
          if (fs.parent != this.parent) {
            this.parent && this.container.remove(), this.parent = fs.parent, this.createContainer();
            for (let ss of this.manager.tooltipViews) this.container.appendChild(ss.dom);
            xs = !0
          } else this.parent && this.view.themeClasses != this.classes && (this.classes = this.container.className = this.view.themeClasses);
          xs && this.maybeMeasure()
        }
        createTooltip(ss, ds) {
          let xs = ss.create(this.view),
            fs = ds ? ds.dom : null;
          if (xs.dom.classList.add("cm-tooltip"), ss.arrow && !xs.dom.querySelector(".cm-tooltip > .cm-tooltip-arrow")) {
            let ss = document.createElement("div");
            ss.className = "cm-tooltip-arrow", xs.dom.appendChild(ss)
          }
          return xs.dom.style.position = this.position, xs.dom.style.top = ZJ, xs.dom.style.left = "0px", this.container.insertBefore(xs.dom, fs), xs.mount && xs.mount(this.view), this.resizeObserver && this.resizeObserver.observe(xs.dom), xs
        }
        destroy() {
          var ss, ds, xs;
          this.view.win.removeEventListener("resize", this.measureSoon);
          for (let fs of this.manager.tooltipViews) fs.dom.remove(), null === (ss = fs.destroy) || void 0 === ss || ss.call(fs);
          this.parent && this.container.remove(), null === (ds = this.resizeObserver) || void 0 === ds || ds.disconnect(), null === (xs = this.intersectionObserver) || void 0 === xs || xs.disconnect(), clearTimeout(this.measureTimeout)
        }
        readMeasure() {
          let ss = 1,
            ds = 1,
            xs = !1;
          if ("fixed" == this.position && this.manager.tooltipViews.length) {
            let {
              dom: ss
            } = this.manager.tooltipViews[0];
            if (Rs.safari) {
              let ds = ss.getBoundingClientRect();
              xs = Math.abs(ds.top + 1e4) > 1 || Math.abs(ds.left) > 1
            } else xs = !!ss.offsetParent && ss.offsetParent != this.container.ownerDocument.body
          }
          if (xs || "absolute" == this.position)
            if (this.parent) {
              let xs = this.parent.getBoundingClientRect();
              xs.width && xs.height && (ss = xs.width / this.parent.offsetWidth, ds = xs.height / this.parent.offsetHeight)
            } else({
              scaleX: ss,
              scaleY: ds
            } = this.view.viewState);
          let fs = this.view.scrollDOM.getBoundingClientRect(),
            Bs = Xd(this.view);
          return {
            visible: {
              left: fs.left + Bs.left,
              top: fs.top + Bs.top,
              right: fs.right - Bs.right,
              bottom: fs.bottom - Bs.bottom
            },
            parent: this.parent ? this.container.getBoundingClientRect() : this.view.dom.getBoundingClientRect(),
            pos: this.manager.tooltips.map(((ss, ds) => {
              let xs = this.manager.tooltipViews[ds];
              return xs.getCoords ? xs.getCoords(ss.pos) : this.view.coordsAtPos(ss.pos)
            })),
            size: this.manager.tooltipViews.map((ss => {
              let {
                dom: ds
              } = ss;
              return ds.getBoundingClientRect()
            })),
            space: this.view.state.facet(zJ).tooltipSpace(this.view),
            scaleX: ss,
            scaleY: ds,
            makeAbsolute: xs
          }
        }
        writeMeasure(ss) {
          var ds;
          if (ss.makeAbsolute) {
            this.madeAbsolute = !0, this.position = "absolute";
            for (let ss of this.manager.tooltipViews) ss.dom.style.position = "absolute"
          }
          let {
            visible: xs,
            space: fs,
            scaleX: Bs,
            scaleY: Gs
          } = ss, Ys = [];
          for (let Xs = 0; Xs < this.manager.tooltips.length; Xs++) {
            let rs = this.manager.tooltips[Xs],
              Es = this.manager.tooltipViews[Xs],
              {
                dom: qs
              } = Es,
              Ns = ss.pos[Xs],
              Ks = ss.size[Xs];
            if (!Ns || !1 !== rs.clip && (Ns.bottom <= Math.max(xs.top, fs.top) || Ns.top >= Math.min(xs.bottom, fs.bottom) || Ns.right < Math.max(xs.left, fs.left) - .1 || Ns.left > Math.min(xs.right, fs.right) + .1)) {
              qs.style.top = ZJ;
              continue
            }
            let ws = rs.arrow ? Es.dom.querySelector(".cm-tooltip-arrow") : null,
              Ls = ws ? 7 : 0,
              Vs = Ks.right - Ks.left,
              Fs = null !== (ds = aJ.get(Es)) && void 0 !== ds ? ds : Ks.bottom - Ks.top,
              is = Es.offset || IJ,
              Os = this.view.textDirection == Ej.LTR,
              ps = Ks.width > fs.right - fs.left ? Os ? fs.left : fs.right - Ks.width : Os ? Math.max(fs.left, Math.min(Ns.left - (ws ? 14 : 0) + is.x, fs.right - Vs)) : Math.min(Math.max(fs.left, Ns.left - Vs + (ws ? 14 : 0) - is.x), fs.right - Vs),
              us = this.above[Xs];
            !rs.strictSide && (us ? Ns.top - Fs - Ls - is.y < fs.top : Ns.bottom + Fs + Ls + is.y > fs.bottom) && us == fs.bottom - Ns.bottom > Ns.top - fs.top && (us = this.above[Xs] = !us);
            let gs = (us ? Ns.top - fs.top : fs.bottom - Ns.bottom) - Ls;
            if (gs < Fs && !1 !== Es.resize) {
              if (gs < this.view.defaultLineHeight) {
                qs.style.top = ZJ;
                continue
              }
              aJ.set(Es, Fs), qs.style.height = (Fs = gs) / Gs + "px"
            } else qs.style.height && (qs.style.height = "");
            let es = us ? Ns.top - Fs - Ls - is.y : Ns.bottom + Ls + is.y,
              Rs = ps + Vs;
            if (!0 !== Es.overlap)
              for (let ss of Ys) ss.left < Rs && ss.right > ps && ss.top < es + Fs && ss.bottom > es && (es = us ? ss.top - Fs - 2 - Ls : ss.bottom + Ls + 2);
            if ("absolute" == this.position ? (qs.style.top = (es - ss.parent.top) / Gs + "px", oJ(qs, (ps - ss.parent.left) / Bs)) : (qs.style.top = es / Gs + "px", oJ(qs, ps / Bs)), ws) {
              let ss = Ns.left + (Os ? is.x : -is.x) - (ps + 14 - 7);
              ws.style.left = ss / Bs + "px"
            }!0 !== Es.overlap && Ys.push({
              left: ps,
              top: es,
              right: Rs,
              bottom: es + Fs
            }), qs.classList.toggle("cm-tooltip-above", us), qs.classList.toggle("cm-tooltip-below", !us), Es.positioned && Es.positioned(ss.space)
          }
        }
        maybeMeasure() {
          if (this.manager.tooltips.length && (this.view.inView && this.view.requestMeasure(this.measureReq), this.inView != this.view.inView && (this.inView = this.view.inView, !this.inView)))
            for (let ss of this.manager.tooltipViews) ss.dom.style.top = ZJ
        }
      }, {
        eventObservers: {
          scroll() {
            this.maybeMeasure()
          }
        }
      });

    function oJ(ss, ds) {
      let xs = parseInt(ss.style.left, 10);
      (isNaN(xs) || Math.abs(ds - xs) > 1) && (ss.style.left = ds + "px")
    }
    const mJ = vf.baseTheme({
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
      IJ = {
        x: 0,
        y: 0
      },
      QJ = fs.r.define({
        enables: [lJ, mJ]
      }),
      kJ = fs.r.define({
        combine: ss => ss.reduce(((ss, ds) => ss.concat(ds)), [])
      });
    class PJ {
      static create(ss) {
        return new PJ(ss)
      }
      constructor(ss) {
        this.view = ss, this.mounted = !1, this.dom = document.createElement("div"), this.dom.classList.add("cm-tooltip-hover"), this.manager = new CJ(ss, kJ, ((ss, ds) => this.createHostedView(ss, ds)), (ss => ss.dom.remove()))
      }
      createHostedView(ss, ds) {
        let xs = ss.create(this.view);
        return xs.dom.classList.add("cm-tooltip-section"), this.dom.insertBefore(xs.dom, ds ? ds.dom.nextSibling : this.dom.firstChild), this.mounted && xs.mount && xs.mount(this.view), xs
      }
      mount(ss) {
        for (let ds of this.manager.tooltipViews) ds.mount && ds.mount(ss);
        this.mounted = !0
      }
      positioned(ss) {
        for (let ds of this.manager.tooltipViews) ds.positioned && ds.positioned(ss)
      }
      update(ss) {
        this.manager.update(ss)
      }
      destroy() {
        var ss;
        for (let ds of this.manager.tooltipViews) null === (ss = ds.destroy) || void 0 === ss || ss.call(ds)
      }
      passProp(ss) {
        let ds;
        for (let xs of this.manager.tooltipViews) {
          let fs = xs[ss];
          if (void 0 !== fs)
            if (void 0 === ds) ds = fs;
            else if (ds !== fs) return
        }
        return ds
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
    const nJ = QJ.compute([kJ], (ss => {
      let ds = ss.facet(kJ);
      return 0 === ds.length ? null : {
        pos: Math.min(...ds.map((ss => ss.pos))),
        end: Math.max(...ds.map((ss => {
          var ds;
          return null !== (ds = ss.end) && void 0 !== ds ? ds : ss.pos
        }))),
        create: PJ.create,
        above: ds[0].above,
        arrow: ds.some((ss => ss.arrow))
      }
    }));
    class MJ {
      constructor(ss, ds, xs, fs, Bs) {
        this.view = ss, this.source = ds, this.field = xs, this.setHover = fs, this.hoverTime = Bs, this.hoverTimeout = -1, this.restartTimeout = -1, this.pending = null, this.lastMove = {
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
          lastMove: ds
        } = this, xs = ss.docView.tile.nearest(ds.target);
        if (!xs) return;
        let fs, Bs = 1;
        if (xs.isWidget()) fs = xs.posAtStart;
        else {
          if (fs = ss.posAtCoords(ds), null == fs) return;
          let xs = ss.coordsAtPos(fs);
          if (!xs || ds.y < xs.top || ds.y > xs.bottom || ds.x < xs.left - ss.defaultCharacterWidth || ds.x > xs.right + ss.defaultCharacterWidth) return;
          let Gs = ss.bidiSpans(ss.state.doc.lineAt(fs)).find((ss => ss.from <= fs && ss.to >= fs)),
            Ys = Gs && Gs.dir == Ej.RTL ? -1 : 1;
          Bs = ds.x < xs.left ? -Ys : Ys
        }
        let Gs = this.source(ss, fs, Bs);
        if (null === Gs || void 0 === Gs ? void 0 : Gs.then) {
          let ds = this.pending = {
            pos: fs
          };
          Gs.then((xs => {
            this.pending == ds && (this.pending = null, !xs || Array.isArray(xs) && !xs.length || ss.dispatch({
              effects: this.setHover.of(Array.isArray(xs) ? xs : [xs])
            }))
          }), (ds => Pj(ss.state, ds, "hover tooltip")))
        } else !Gs || Array.isArray(Gs) && !Gs.length || ss.dispatch({
          effects: this.setHover.of(Array.isArray(Gs) ? Gs : [Gs])
        })
      }
      get tooltip() {
        let ss = this.view.plugin(lJ),
          ds = ss ? ss.manager.tooltips.findIndex((ss => ss.create == PJ.create)) : -1;
        return ds > -1 ? ss.manager.tooltipViews[ds] : null
      }
      mousemove(ss) {
        var ds, xs;
        this.lastMove = {
          x: ss.clientX,
          y: ss.clientY,
          target: ss.target,
          time: Date.now()
        }, this.hoverTimeout < 0 && (this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime));
        let {
          active: fs,
          tooltip: Bs
        } = this;
        if (fs.length && Bs && ! function(ss, ds) {
            let xs, {
              left: fs,
              right: Bs,
              top: Gs,
              bottom: Ys
            } = ss.getBoundingClientRect();
            if (xs = ss.querySelector(".cm-tooltip-arrow")) {
              let ss = xs.getBoundingClientRect();
              Gs = Math.min(ss.top, Gs), Ys = Math.max(ss.bottom, Ys)
            }
            return ds.clientX >= fs - tJ && ds.clientX <= Bs + tJ && ds.clientY >= Gs - tJ && ds.clientY <= Ys + tJ
          }(Bs.dom, ss) || this.pending) {
          let {
            pos: Bs
          } = fs[0] || this.pending, Gs = null !== (xs = null === (ds = fs[0]) || void 0 === ds ? void 0 : ds.end) && void 0 !== xs ? xs : Bs;
          (Bs == Gs ? this.view.posAtCoords(this.lastMove) == Bs : function(ss, ds, xs, fs, Bs) {
            let Gs = ss.scrollDOM.getBoundingClientRect(),
              Ys = ss.documentTop + ss.documentPadding.top + ss.contentHeight;
            if (Gs.left > fs || Gs.right < fs || Gs.top > Bs || Math.min(Gs.bottom, Ys) < Bs) return !1;
            let Xs = ss.posAtCoords({
              x: fs,
              y: Bs
            }, !1);
            return Xs >= ds && Xs <= xs
          }(this.view, Bs, Gs, ss.clientX, ss.clientY)) || (this.view.dispatch({
            effects: this.setHover.of([])
          }), this.pending = null)
        }
      }
      mouseleave(ss) {
        clearTimeout(this.hoverTimeout), this.hoverTimeout = -1;
        let {
          active: ds
        } = this;
        if (ds.length) {
          let {
            tooltip: ds
          } = this;
          ds && ds.dom.contains(ss.relatedTarget) ? this.watchTooltipLeave(ds.dom) : this.view.dispatch({
            effects: this.setHover.of([])
          })
        }
      }
      watchTooltipLeave(ss) {
        let ds = xs => {
          ss.removeEventListener("mouseleave", ds), this.active.length && !this.view.dom.contains(xs.relatedTarget) && this.view.dispatch({
            effects: this.setHover.of([])
          })
        };
        ss.addEventListener("mouseleave", ds)
      }
      destroy() {
        clearTimeout(this.hoverTimeout), clearTimeout(this.restartTimeout), this.view.dom.removeEventListener("mouseleave", this.mouseleave), this.view.dom.removeEventListener("mousemove", this.mousemove)
      }
    }
    const tJ = 4;

    function hJ(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        xs = fs.F.define(),
        Bs = fs.G.define({
          create: () => [],
          update(ss, Bs) {
            if (ss.length && (ds.hideOnChange && (Bs.docChanged || Bs.selection) ? ss = [] : ds.hideOn && (ss = ss.filter((ss => !ds.hideOn(Bs, ss)))), Bs.docChanged)) {
              let ds = [];
              for (let xs of ss) {
                let ss = Bs.changes.mapPos(xs.pos, -1, fs.s.TrackDel);
                if (null != ss) {
                  let fs = Object.assign(Object.create(null), xs);
                  fs.pos = ss, null != fs.end && (fs.end = Bs.changes.mapPos(fs.end)), ds.push(fs)
                }
              }
              ss = ds
            }
            for (let ds of Bs.effects) ds.is(xs) && (ss = ds.value), ds.is(sB) && (ss = []);
            return ss
          },
          provide: ss => kJ.from(ss)
        });
      return {
        active: Bs,
        extension: [Bs, hj.define((fs => new MJ(fs, ss, Bs, xs, ds.hoverTime || 300))), nJ]
      }
    }

    function DJ(ss, ds) {
      let xs = ss.plugin(lJ);
      if (!xs) return null;
      let fs = xs.manager.tooltips.indexOf(ds);
      return fs < 0 ? null : xs.manager.tooltipViews[fs]
    }
    const sB = fs.F.define();
    const jB = fs.r.define({
      combine(ss) {
        let ds, xs;
        for (let fs of ss) ds = ds || fs.topContainer, xs = xs || fs.bottomContainer;
        return {
          topContainer: ds,
          bottomContainer: xs
        }
      }
    });

    function dB(ss, ds) {
      let xs = ss.plugin(xB),
        fs = xs ? xs.specs.indexOf(ds) : -1;
      return fs > -1 ? xs.panels[fs] : null
    }
    const xB = hj.fromClass(class {
      constructor(ss) {
        this.input = ss.state.facet(BB), this.specs = this.input.filter((ss => ss)), this.panels = this.specs.map((ds => ds(ss)));
        let ds = ss.state.facet(jB);
        this.top = new fB(ss, !0, ds.topContainer), this.bottom = new fB(ss, !1, ds.bottomContainer), this.top.sync(this.panels.filter((ss => ss.top))), this.bottom.sync(this.panels.filter((ss => !ss.top)));
        for (let xs of this.panels) xs.dom.classList.add("cm-panel"), xs.mount && xs.mount()
      }
      update(ss) {
        let ds = ss.state.facet(jB);
        this.top.container != ds.topContainer && (this.top.sync([]), this.top = new fB(ss.view, !0, ds.topContainer)), this.bottom.container != ds.bottomContainer && (this.bottom.sync([]), this.bottom = new fB(ss.view, !1, ds.bottomContainer)), this.top.syncClasses(), this.bottom.syncClasses();
        let xs = ss.state.facet(BB);
        if (xs != this.input) {
          let ds = xs.filter((ss => ss)),
            fs = [],
            Bs = [],
            Gs = [],
            Ys = [];
          for (let xs of ds) {
            let ds, Xs = this.specs.indexOf(xs);
            Xs < 0 ? (ds = xs(ss.view), Ys.push(ds)) : (ds = this.panels[Xs], ds.update && ds.update(ss)), fs.push(ds), (ds.top ? Bs : Gs).push(ds)
          }
          this.specs = ds, this.panels = fs, this.top.sync(Bs), this.bottom.sync(Gs);
          for (let ss of Ys) ss.dom.classList.add("cm-panel"), ss.mount && ss.mount()
        } else
          for (let fs of this.panels) fs.update && fs.update(ss)
      }
      destroy() {
        this.top.sync([]), this.bottom.sync([])
      }
    }, {
      provide: ss => vf.scrollMargins.of((ds => {
        let xs = ds.plugin(ss);
        return xs && {
          top: xs.top.scrollMargin(),
          bottom: xs.bottom.scrollMargin()
        }
      }))
    });
    class fB {
      constructor(ss, ds, xs) {
        this.view = ss, this.top = ds, this.container = xs, this.dom = void 0, this.classes = "", this.panels = [], this.syncClasses()
      }
      sync(ss) {
        for (let ds of this.panels) ds.destroy && ss.indexOf(ds) < 0 && ds.destroy();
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
        for (let ds of this.panels)
          if (ds.dom.parentNode == this.dom) {
            for (; ss != ds.dom;) ss = JB(ss);
            ss = ss.nextSibling
          } else this.dom.insertBefore(ds.dom, ss);
        for (; ss;) ss = JB(ss)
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

    function JB(ss) {
      let ds = ss.nextSibling;
      return ss.remove(), ds
    }
    const BB = fs.r.define({
      enables: xB
    });

    function GB(ss, ds) {
      let xs, Bs = new Promise((ss => xs = ss)),
        Gs = ss => function(ss, ds, xs) {
          let fs = ds.content ? ds.content(ss, (() => Ys(null))) : null;
          if (!fs) {
            if (fs = (0, Ns.b)("form"), ds.input) {
              let ss = (0, Ns.b)("input", ds.input);
              /^(text|password|number|email|tel|url)$/.test(ss.type) && ss.classList.add("cm-textfield"), ss.name || (ss.name = "input"), fs.appendChild((0, Ns.b)("label", (ds.label || "") + ": ", ss))
            } else fs.appendChild(document.createTextNode(ds.label || ""));
            fs.appendChild(document.createTextNode(" ")), fs.appendChild((0, Ns.b)("button", {
              class: "cm-button",
              type: "submit"
            }, ds.submitLabel || "OK"))
          }
          let Bs = "FORM" == fs.nodeName ? [fs] : fs.querySelectorAll("form");
          for (let Xs = 0; Xs < Bs.length; Xs++) {
            let ss = Bs[Xs];
            ss.addEventListener("keydown", (ds => {
              27 == ds.keyCode ? (ds.preventDefault(), Ys(null)) : 13 == ds.keyCode && (ds.preventDefault(), Ys(ss))
            })), ss.addEventListener("submit", (ds => {
              ds.preventDefault(), Ys(ss)
            }))
          }
          let Gs = (0, Ns.b)("div", fs, (0, Ns.b)("button", {
            onclick: () => Ys(null),
            "aria-label": ss.state.phrase("close"),
            class: "cm-dialog-close",
            type: "button"
          }, ["\xd7"]));
          ds.class && (Gs.className = ds.class);

          function Ys(ds) {
            Gs.contains(Gs.ownerDocument.activeElement) && ss.focus(), xs(ds)
          }
          return Gs.classList.add("cm-dialog"), {
            dom: Gs,
            top: ds.top,
            mount: () => {
              if (ds.focus) {
                let ss;
                ss = "string" == typeof ds.focus ? fs.querySelector(ds.focus) : fs.querySelector("input") || fs.querySelector("button"), ss && "select" in ss ? ss.select() : ss && "focus" in ss && ss.focus()
              }
            }
          }
        }(ss, ds, xs);
      ss.state.field(YB, !1) ? ss.dispatch({
        effects: XB.of(Gs)
      }) : ss.dispatch({
        effects: fs.F.appendConfig.of(YB.init((() => [Gs])))
      });
      let Ys = rB.of(Gs);
      return {
        close: Ys,
        result: Bs.then((ds => ((ss.win.queueMicrotask || (ds => ss.win.setTimeout(ds, 10)))((() => {
          ss.state.field(YB).indexOf(Gs) > -1 && ss.dispatch({
            effects: Ys
          })
        })), ds)))
      }
    }
    const YB = fs.G.define({
        create: () => [],
        update(ss, ds) {
          for (let xs of ds.effects) xs.is(XB) ? ss = [xs.value].concat(ss) : xs.is(rB) && (ss = ss.filter((ss => ss != xs.value)));
          return ss
        },
        provide: ss => BB.computeN([ss], (ds => ds.field(ss)))
      }),
      XB = fs.F.define(),
      rB = fs.F.define();
    class EB extends fs.B {
      compare(ss) {
        return this == ss || this.constructor == ss.constructor && this.eq(ss)
      }
      eq(ss) {
        return !1
      }
      destroy(ss) {}
    }
    EB.prototype.elementClass = "", EB.prototype.toDOM = void 0, EB.prototype.mapMode = fs.s.TrackBefore, EB.prototype.startSide = EB.prototype.endSide = -1, EB.prototype.point = !0;
    const qB = fs.r.define(),
      NB = fs.r.define(),
      KB = {
        class: "",
        renderEmptyElements: !1,
        elementStyle: "",
        markers: () => fs.A.empty,
        lineMarker: () => null,
        widgetMarker: () => null,
        lineMarkerChange: null,
        initialSpacer: null,
        updateSpacer: null,
        domEventHandlers: {},
        side: "before"
      },
      wB = fs.r.define();

    function LB(ss) {
      return [FB(), wB.of({
        ...KB,
        ...ss
      })]
    }
    const VB = fs.r.define({
      combine: ss => ss.some((ss => ss))
    });

    function FB(ss) {
      let ds = [iB];
      return ss && !1 === ss.fixed && ds.push(VB.of(!0)), ds
    }
    const iB = hj.fromClass(class {
      constructor(ss) {
        this.view = ss, this.domAfter = null, this.prevViewport = ss.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.gutters = ss.state.facet(wB).map((ds => new gB(ss, ds))), this.fixed = !ss.state.facet(VB);
        for (let ds of this.gutters) "after" == ds.config.side ? this.getDOMAfter().appendChild(ds.dom) : this.dom.appendChild(ds.dom);
        this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), ss.scrollDOM.insertBefore(this.dom, ss.contentDOM)
      }
      getDOMAfter() {
        return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domAfter.style.position = this.fixed ? "sticky" : "", this.view.scrollDOM.appendChild(this.domAfter)), this.domAfter
      }
      update(ss) {
        if (this.updateGutters(ss)) {
          let ds = this.prevViewport,
            xs = ss.view.viewport,
            fs = Math.min(ds.to, xs.to) - Math.max(ds.from, xs.from);
          this.syncGutters(fs < .8 * (xs.to - xs.from))
        }
        if (ss.geometryChanged) {
          let ss = this.view.contentHeight / this.view.scaleY + "px";
          this.dom.style.minHeight = ss, this.domAfter && (this.domAfter.style.minHeight = ss)
        }
        this.view.state.facet(VB) != !this.fixed && (this.fixed = !this.fixed, this.dom.style.position = this.fixed ? "sticky" : "", this.domAfter && (this.domAfter.style.position = this.fixed ? "sticky" : "")), this.prevViewport = ss.view.viewport
      }
      syncGutters(ss) {
        let ds = this.dom.nextSibling;
        ss && (this.dom.remove(), this.domAfter && this.domAfter.remove());
        let xs = fs.A.iter(this.view.state.facet(qB), this.view.viewport.from),
          Bs = [],
          Gs = this.gutters.map((ss => new uB(ss, this.view.viewport, -this.view.documentPadding.top)));
        for (let fs of this.view.viewportLineBlocks)
          if (Bs.length && (Bs = []), Array.isArray(fs.type)) {
            let ss = !0;
            for (let ds of fs.type)
              if (ds.type == Us.Text && ss) {
                pB(xs, Bs, ds.from);
                for (let ss of Gs) ss.line(this.view, ds, Bs);
                ss = !1
              } else if (ds.widget)
              for (let ss of Gs) ss.widget(this.view, ds)
          } else if (fs.type == Us.Text) {
          pB(xs, Bs, fs.from);
          for (let ss of Gs) ss.line(this.view, fs, Bs)
        } else if (fs.widget)
          for (let ss of Gs) ss.widget(this.view, fs);
        for (let fs of Gs) fs.finish();
        ss && (this.view.scrollDOM.insertBefore(this.dom, ds), this.domAfter && this.view.scrollDOM.appendChild(this.domAfter))
      }
      updateGutters(ss) {
        let ds = ss.startState.facet(wB),
          xs = ss.state.facet(wB),
          Bs = ss.docChanged || ss.heightChanged || ss.viewportChanged || !fs.A.eq(ss.startState.facet(qB), ss.state.facet(qB), ss.view.viewport.from, ss.view.viewport.to);
        if (ds == xs)
          for (let fs of this.gutters) fs.update(ss) && (Bs = !0);
        else {
          Bs = !0;
          let fs = [];
          for (let Bs of xs) {
            let xs = ds.indexOf(Bs);
            xs < 0 ? fs.push(new gB(this.view, Bs)) : (this.gutters[xs].update(ss), fs.push(this.gutters[xs]))
          }
          for (let ss of this.gutters) ss.dom.remove(), fs.indexOf(ss) < 0 && ss.destroy();
          for (let ss of fs) "after" == ss.config.side ? this.getDOMAfter().appendChild(ss.dom) : this.dom.appendChild(ss.dom);
          this.gutters = fs
        }
        return Bs
      }
      destroy() {
        for (let ss of this.gutters) ss.destroy();
        this.dom.remove(), this.domAfter && this.domAfter.remove()
      }
    }, {
      provide: ss => vf.scrollMargins.of((ds => {
        let xs = ds.plugin(ss);
        if (!xs || 0 == xs.gutters.length || !xs.fixed) return null;
        let fs = xs.dom.offsetWidth * ds.scaleX,
          Bs = xs.domAfter ? xs.domAfter.offsetWidth * ds.scaleX : 0;
        return ds.textDirection == Ej.LTR ? {
          left: fs,
          right: Bs
        } : {
          right: fs,
          left: Bs
        }
      }))
    });

    function OB(ss) {
      return Array.isArray(ss) ? ss : [ss]
    }

    function pB(ss, ds, xs) {
      for (; ss.value && ss.from <= xs;) ss.from == xs && ds.push(ss.value), ss.next()
    }
    class uB {
      constructor(ss, ds, xs) {
        this.gutter = ss, this.height = xs, this.i = 0, this.cursor = fs.A.iter(ss.markers, ds.from)
      }
      addElement(ss, ds, xs) {
        let {
          gutter: fs
        } = this, Bs = (ds.top - this.height) / ss.scaleY, Gs = ds.height / ss.scaleY;
        if (this.i == fs.elements.length) {
          let ds = new eB(ss, Gs, Bs, xs);
          fs.elements.push(ds), fs.dom.appendChild(ds.dom)
        } else fs.elements[this.i].update(ss, Gs, Bs, xs);
        this.height = ds.bottom, this.i++
      }
      line(ss, ds, xs) {
        let fs = [];
        pB(this.cursor, fs, ds.from), xs.length && (fs = fs.concat(xs));
        let Bs = this.gutter.config.lineMarker(ss, ds, fs);
        Bs && fs.unshift(Bs);
        let Gs = this.gutter;
        (0 != fs.length || Gs.config.renderEmptyElements) && this.addElement(ss, ds, fs)
      }
      widget(ss, ds) {
        let xs = this.gutter.config.widgetMarker(ss, ds.widget, ds),
          fs = xs ? [xs] : null;
        for (let Bs of ss.state.facet(NB)) {
          let xs = Bs(ss, ds.widget, ds);
          xs && (fs || (fs = [])).push(xs)
        }
        fs && this.addElement(ss, ds, fs)
      }
      finish() {
        let ss = this.gutter;
        for (; ss.elements.length > this.i;) {
          let ds = ss.elements.pop();
          ss.dom.removeChild(ds.dom), ds.destroy()
        }
      }
    }
    class gB {
      constructor(ss, ds) {
        this.view = ss, this.config = ds, this.elements = [], this.spacer = null, this.dom = document.createElement("div"), this.dom.className = "cm-gutter" + (this.config.class ? " " + this.config.class : "");
        for (let xs in ds.domEventHandlers) this.dom.addEventListener(xs, (fs => {
          let Bs, Gs = fs.target;
          if (Gs != this.dom && this.dom.contains(Gs)) {
            for (; Gs.parentNode != this.dom;) Gs = Gs.parentNode;
            let ss = Gs.getBoundingClientRect();
            Bs = (ss.top + ss.bottom) / 2
          } else Bs = fs.clientY;
          let Ys = ss.lineBlockAtHeight(Bs - ss.documentTop);
          ds.domEventHandlers[xs](ss, Ys, fs) && fs.preventDefault()
        }));
        this.markers = OB(ds.markers(ss)), ds.initialSpacer && (this.spacer = new eB(ss, 0, 0, [ds.initialSpacer(ss)]), this.dom.appendChild(this.spacer.dom), this.spacer.dom.style.cssText += "visibility: hidden; pointer-events: none")
      }
      update(ss) {
        let ds = this.markers;
        if (this.markers = OB(this.config.markers(ss.view)), this.spacer && this.config.updateSpacer) {
          let ds = this.config.updateSpacer(this.spacer.markers[0], ss);
          ds != this.spacer.markers[0] && this.spacer.update(ss.view, 0, 0, [ds])
        }
        let xs = ss.view.viewport;
        return !fs.A.eq(this.markers, ds, xs.from, xs.to) || !!this.config.lineMarkerChange && this.config.lineMarkerChange(ss)
      }
      destroy() {
        for (let ss of this.elements) ss.destroy()
      }
    }
    class eB {
      constructor(ss, ds, xs, fs) {
        this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement("div"), this.dom.className = "cm-gutterElement", this.update(ss, ds, xs, fs)
      }
      update(ss, ds, xs, fs) {
        this.height != ds && (this.height = ds, this.dom.style.height = ds + "px"), this.above != xs && (this.dom.style.marginTop = (this.above = xs) ? xs + "px" : ""),
          function(ss, ds) {
            if (ss.length != ds.length) return !1;
            for (let xs = 0; xs < ss.length; xs++)
              if (!ss[xs].compare(ds[xs])) return !1;
            return !0
          }(this.markers, fs) || this.setMarkers(ss, fs)
      }
      setMarkers(ss, ds) {
        let xs = "cm-gutterElement",
          fs = this.dom.firstChild;
        for (let Bs = 0, Gs = 0;;) {
          let Ys = Gs,
            Xs = Bs < ds.length ? ds[Bs++] : null,
            rs = !1;
          if (Xs) {
            let ss = Xs.elementClass;
            ss && (xs += " " + ss);
            for (let ds = Gs; ds < this.markers.length; ds++)
              if (this.markers[ds].compare(Xs)) {
                Ys = ds, rs = !0;
                break
              }
          } else Ys = this.markers.length;
          for (; Gs < Ys;) {
            let ss = this.markers[Gs++];
            if (ss.toDOM) {
              ss.destroy(fs);
              let ds = fs.nextSibling;
              fs.remove(), fs = ds
            }
          }
          if (!Xs) break;
          Xs.toDOM && (rs ? fs = fs.nextSibling : this.dom.insertBefore(Xs.toDOM(ss), fs)), rs && Gs++
        }
        this.dom.className = xs, this.markers = ds
      }
      destroy() {
        this.setMarkers(null, [])
      }
    }
    const RB = fs.r.define(),
      SB = fs.r.define(),
      bB = fs.r.define({
        combine: ss => (0, fs.Q)(ss, {
          formatNumber: String,
          domEventHandlers: {}
        }, {
          domEventHandlers(ss, ds) {
            let xs = Object.assign({}, ss);
            for (let fs in ds) {
              let ss = xs[fs],
                Bs = ds[fs];
              xs[fs] = ss ? (ds, xs, fs) => ss(ds, xs, fs) || Bs(ds, xs, fs) : Bs
            }
            return xs
          }
        })
      });
    class WB extends EB {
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

    function cB(ss, ds) {
      return ss.state.facet(bB).formatNumber(ds, ss.state)
    }
    const HB = wB.compute([bB], (ss => ({
      class: "cm-lineNumbers",
      renderEmptyElements: !1,
      markers: ss => ss.state.facet(RB),
      lineMarker: (ss, ds, xs) => xs.some((ss => ss.toDOM)) ? null : new WB(cB(ss, ss.state.doc.lineAt(ds.from).number)),
      widgetMarker: (ss, ds, xs) => {
        for (let fs of ss.state.facet(SB)) {
          let Bs = fs(ss, ds, xs);
          if (Bs) return Bs
        }
        return null
      },
      lineMarkerChange: ss => ss.startState.facet(bB) != ss.state.facet(bB),
      initialSpacer: ss => new WB(cB(ss, UB(ss.state.doc.lines))),
      updateSpacer(ss, ds) {
        let xs = cB(ds.view, UB(ds.view.state.doc.lines));
        return xs == ss.number ? ss : new WB(xs)
      },
      domEventHandlers: ss.facet(bB).domEventHandlers,
      side: "before"
    })));

    function vB() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [bB.of(ss), FB(), HB]
    }

    function UB(ss) {
      let ds = 9;
      for (; ds < ss;) ds = 10 * ds + 9;
      return ds
    }
    const TB = new class extends EB {
        constructor() {
          super(...arguments), this.elementClass = "cm-activeLineGutter"
        }
      },
      yB = qB.compute(["selection"], (ss => {
        let ds = [],
          xs = -1;
        for (let fs of ss.selection.pL) {
          let Bs = ss.doc.lineAt(fs.head).from;
          Bs > xs && (xs = Bs, ds.push(TB.range(Bs)))
        }
        return fs.A.of(ds)
      }));

    function ZB() {
      return yB
    }
  },
  56090: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => fs,
      e: () => ws,
      h: () => Ys,
      i: () => qs,
      m: () => Es,
      o: () => ys,
      p: () => Cs,
      r: () => Zs,
      u: () => Ls
    });
    const fs = 1024;
    let Bs = 0;
    class Gs {
      constructor(ss, ds) {
        this.from = ss, this.to = ds
      }
    }
    class Ys {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.id = Bs++, this.perNode = !!ss.perNode, this.deserialize = ss.deserialize || (() => {
          throw new Error("This node type doesn't define a deserialize function")
        }), this.combine = ss.combine || null
      }
      add(ss) {
        if (this.perNode) throw new RangeError("Can't add per-node props to node types");
        return "function" != typeof ss && (ss = Es.match(ss)), ds => {
          let xs = ss(ds);
          return void 0 === xs ? null : [this, xs]
        }
      }
    }
    Ys.closedBy = new Ys({
      deserialize: ss => ss.split(" ")
    }), Ys.openedBy = new Ys({
      deserialize: ss => ss.split(" ")
    }), Ys.group = new Ys({
      deserialize: ss => ss.split(" ")
    }), Ys.isolate = new Ys({
      deserialize: ss => {
        if (ss && "rtl" != ss && "ltr" != ss && "auto" != ss) throw new RangeError("Invalid value for isolate: " + ss);
        return ss || "auto"
      }
    }), Ys.contextHash = new Ys({
      perNode: !0
    }), Ys.lookAhead = new Ys({
      perNode: !0
    }), Ys.mounted = new Ys({
      perNode: !0
    });
    class Xs {
      constructor(ss, ds, xs) {
        let fs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.tree = ss, this.overlay = ds, this.parser = xs, this.bracketed = fs
      }
      static get(ss) {
        return ss && ss.props && ss.props[Ys.mounted.id]
      }
    }
    const rs = Object.create(null);
    class Es {
      constructor(ss, ds, xs) {
        let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.name = ss, this.props = ds, this.id = xs, this.flags = fs
      }
      static define(ss) {
        let ds = ss.props && ss.props.length ? Object.create(null) : rs,
          xs = (ss.top ? 1 : 0) | (ss.skipped ? 2 : 0) | (ss.error ? 4 : 0) | (null == ss.name ? 8 : 0),
          fs = new Es(ss.name || "", ds, ss.id, xs);
        if (ss.props)
          for (let Bs of ss.props)
            if (Array.isArray(Bs) || (Bs = Bs(fs)), Bs) {
              if (Bs[0].perNode) throw new RangeError("Can't store a per-node prop on a node type");
              ds[Bs[0].id] = Bs[1]
            } return fs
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
          let ds = this.prop(Ys.group);
          return !!ds && ds.indexOf(ss) > -1
        }
        return this.id == ss
      }
      static match(ss) {
        let ds = Object.create(null);
        for (let xs in ss)
          for (let fs of xs.split(" ")) ds[fs] = ss[xs];
        return ss => {
          for (let xs = ss.prop(Ys.group), fs = -1; fs < (xs ? xs.length : 0); fs++) {
            let Bs = ds[fs < 0 ? ss.name : xs[fs]];
            if (Bs) return Bs
          }
        }
      }
    }
    Es.none = new Es("", Object.create(null), 0, 8);
    class qs {
      constructor(ss) {
        this.types = ss;
        for (let ds = 0; ds < ss.length; ds++)
          if (ss[ds].id != ds) throw new RangeError("Node type ids should correspond to array positions when creating a node set")
      }
      extend() {
        let ss = [];
        for (var ds = arguments.length, xs = new Array(ds), fs = 0; fs < ds; fs++) xs[fs] = arguments[fs];
        for (let Bs of this.types) {
          let ds = null;
          for (let ss of xs) {
            let xs = ss(Bs);
            if (xs) {
              ds || (ds = Object.assign({}, Bs.props));
              let ss = xs[1],
                fs = xs[0];
              fs.combine && fs.id in ds && (ss = fs.combine(ds[fs.id], ss)), ds[fs.id] = ss
            }
          }
          ss.push(ds ? new Es(Bs.name, ds, Bs.id, Bs.flags) : Bs)
        }
        return new qs(ss)
      }
    }
    const Ns = new WeakMap,
      Ks = new WeakMap;
    var ws;
    ! function(ss) {
      ss[ss.ExcludeBuffers = 1] = "ExcludeBuffers", ss[ss.IncludeAnonymous = 2] = "IncludeAnonymous", ss[ss.IgnoreMounts = 4] = "IgnoreMounts", ss[ss.IgnoreOverlays = 8] = "IgnoreOverlays", ss[ss.EnterBracketed = 16] = "EnterBracketed"
    }(ws || (ws = {}));
    class Ls {
      constructor(ss, ds, xs, fs, Bs) {
        if (this.type = ss, this.children = ds, this.positions = xs, this.length = fs, this.props = null, Bs && Bs.length) {
          this.props = Object.create(null);
          for (let [ss, ds] of Bs) this.props["number" == typeof ss ? ss : ss.id] = ds
        }
      }
      toString() {
        let ss = Xs.get(this);
        if (ss && !ss.overlay) return ss.tree.toString();
        let ds = "";
        for (let xs of this.children) {
          let ss = xs.toString();
          ss && (ds && (ds += ","), ds += ss)
        }
        return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (ds.length ? "(" + ds + ")" : "") : ds
      }
      cursor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return new cs(this.topNode, ss)
      }
      cursorAt(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          xs = Ns.get(this) || this.topNode,
          fs = new cs(xs);
        return fs.moveTo(ss, ds), Ns.set(this, fs._tree), fs
      }
      get topNode() {
        return new us(this, 0, 0, null)
      }
      resolve(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          xs = Os(Ns.get(this) || this.topNode, ss, ds, !1);
        return Ns.set(this, xs), xs
      }
      resolveInner(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          xs = Os(Ks.get(this) || this.topNode, ss, ds, !0);
        return Ks.set(this, xs), xs
      }
      resolveStack(ss) {
        return function(ss, ds, xs) {
          let fs = ss.resolveInner(ds, xs),
            Bs = null;
          for (let Gs = fs instanceof us ? fs : fs.context.parent; Gs; Gs = Gs.parent)
            if (Gs.index < 0) {
              let ss = Gs.parent;
              (Bs || (Bs = [fs])).push(ss.resolve(ds, xs)), Gs = ss
            } else {
              let ss = Xs.get(Gs.tree);
              if (ss && ss.overlay && ss.overlay[0].from <= ds && ss.overlay[ss.overlay.length - 1].to >= ds) {
                let Ys = new us(ss.tree, ss.overlay[0].from + Gs.from, -1, Gs);
                (Bs || (Bs = [fs])).push(Os(Ys, ds, xs, !1))
              }
            } return Bs ? bs(Bs) : fs
        }(this, ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0)
      }
      iterate(ss) {
        let {
          enter: ds,
          leave: xs,
          from: fs = 0,
          to: Bs = this.length
        } = ss, Gs = ss.mode || 0, Ys = (Gs & ws.IncludeAnonymous) > 0;
        for (let Xs = this.cursor(Gs | ws.IncludeAnonymous);;) {
          let ss = !1;
          if (Xs.from <= Bs && Xs.to >= fs && (!Ys && Xs.type.isAnonymous || !1 !== ds(Xs))) {
            if (Xs.firstChild()) continue;
            ss = !0
          }
          for (; ss && xs && (Ys || !Xs.type.isAnonymous) && xs(Xs), !Xs.nextSibling();) {
            if (!Xs.parent()) return;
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
          for (let ds in this.props) ss.push([+ds, this.props[ds]]);
        return ss
      }
      balance() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return this.children.length <= 8 ? this : Ts(Es.none, this.children, this.positions, 0, this.children.length, 0, this.length, ((ss, ds, xs) => new Ls(this.type, ss, ds, xs, this.propValues)), ss.makeTree || ((ss, ds, xs) => new Ls(Es.none, ss, ds, xs)))
      }
      static build(ss) {
        return function(ss) {
          var ds;
          let {
            buffer: xs,
            nodeSet: Bs,
            maxBufferLength: Gs = fs,
            reused: Xs = [],
            minRepeatType: rs = Bs.types.length
          } = ss, Es = Array.isArray(xs) ? new Vs(xs, xs.length) : xs, qs = Bs.types, Ns = 0, Ks = 0;

          function ws(ss, ds, xs, fs, Ys, Ls) {
            let {
              id: Vs,
              start: Rs,
              end: Ss,
              size: bs
            } = Es, Ws = Ks, cs = Ns;
            if (bs < 0) {
              if (Es.next(), -1 == bs) {
                let ds = Xs[Vs];
                return xs.push(ds), void fs.push(Rs - ss)
              }
              if (-3 == bs) return void(Ns = Vs);
              if (-4 == bs) return void(Ks = Vs);
              throw new RangeError(`Unrecognized record size: ${bs}`)
            }
            let Hs, vs, Us = qs[Vs],
              ys = Rs - ss;
            if (Ss - Rs <= Gs && (vs = gs(Es.pos - ds, Ys))) {
              let ds = new Uint16Array(vs.size - vs.skip),
                xs = Es.pos - vs.size,
                fs = ds.length;
              for (; Es.pos > xs;) fs = es(vs.start, ds, fs);
              Hs = new Fs(ds, Ss - vs.start, Bs), ys = vs.start - ss
            } else {
              let ss = Es.pos - bs;
              Es.next();
              let ds = [],
                xs = [],
                fs = Vs >= rs ? Vs : -1,
                Bs = 0,
                Ys = Ss;
              for (; Es.pos > ss;) fs >= 0 && Es.id == fs && Es.size >= 0 ? (Es.end <= Ys - Gs && (ps(ds, xs, Rs, Bs, Es.end, Ys, fs, Ws, cs), Bs = ds.length, Ys = Es.end), Es.next()) : Ls > 2500 ? is(Rs, ss, ds, xs) : ws(Rs, ss, ds, xs, fs, Ls + 1);
              if (fs >= 0 && Bs > 0 && Bs < ds.length && ps(ds, xs, Rs, Bs, Rs, Ys, fs, Ws, cs), ds.reverse(), xs.reverse(), fs > -1 && Bs > 0) {
                let ss = Os(Us, cs);
                Hs = Ts(Us, ds, xs, 0, ds.length, 0, Ss - Rs, ss, ss)
              } else Hs = us(Us, ds, xs, Ss - Rs, Ws - Ss, cs)
            }
            xs.push(Hs), fs.push(ys)
          }

          function is(ss, ds, xs, fs) {
            let Ys = [],
              Xs = 0,
              rs = -1;
            for (; Es.pos > ds;) {
              let {
                id: ss,
                start: ds,
                end: xs,
                size: fs
              } = Es;
              if (fs > 4) Es.next();
              else {
                if (rs > -1 && ds < rs) break;
                rs < 0 && (rs = xs - Gs), Ys.push(ss, ds, xs), Xs++, Es.next()
              }
            }
            if (Xs) {
              let ds = new Uint16Array(4 * Xs),
                Gs = Ys[Ys.length - 2];
              for (let ss = Ys.length - 3, xs = 0; ss >= 0; ss -= 3) ds[xs++] = Ys[ss], ds[xs++] = Ys[ss + 1] - Gs, ds[xs++] = Ys[ss + 2] - Gs, ds[xs++] = xs;
              xs.push(new Fs(ds, Ys[2] - Gs, Bs)), fs.push(Gs - ss)
            }
          }

          function Os(ss, ds) {
            return (xs, fs, Bs) => {
              let Gs, Xs, rs = 0,
                Es = xs.length - 1;
              if (Es >= 0 && (Gs = xs[Es]) instanceof Ls) {
                if (!Es && Gs.type == ss && Gs.length == Bs) return Gs;
                (Xs = Gs.prop(Ys.lookAhead)) && (rs = fs[Es] + Gs.length + Xs)
              }
              return us(ss, xs, fs, Bs, rs, ds)
            }
          }

          function ps(ss, ds, xs, fs, Gs, Ys, Xs, rs, Es) {
            let qs = [],
              Ns = [];
            for (; ss.length > fs;) qs.push(ss.pop()), Ns.push(ds.pop() + xs - Gs);
            ss.push(us(Bs.types[Xs], qs, Ns, Ys - Gs, rs - Ys, Es)), ds.push(Gs - xs)
          }

          function us(ss, ds, xs, fs, Bs, Gs, Xs) {
            if (Gs) {
              let ss = [Ys.contextHash, Gs];
              Xs = Xs ? [ss].concat(Xs) : [ss]
            }
            if (Bs > 25) {
              let ss = [Ys.lookAhead, Bs];
              Xs = Xs ? [ss].concat(Xs) : [ss]
            }
            return new Ls(ss, ds, xs, fs, Xs)
          }

          function gs(ss, ds) {
            let xs = Es.fork(),
              fs = 0,
              Bs = 0,
              Ys = 0,
              Xs = xs.end - Gs,
              qs = {
                size: 0,
                start: 0,
                skip: 0
              };
            ss: for (let Gs = xs.pos - ss; xs.pos > Gs;) {
              let ss = xs.size;
              if (xs.id == ds && ss >= 0) {
                qs.size = fs, qs.start = Bs, qs.skip = Ys, Ys += 4, fs += 4, xs.next();
                continue
              }
              let Es = xs.pos - ss;
              if (ss < 0 || Es < Gs || xs.start < Xs) break;
              let Ns = xs.id >= rs ? 4 : 0,
                Ks = xs.start;
              for (xs.next(); xs.pos > Es;) {
                if (xs.size < 0) {
                  if (-3 != xs.size && -4 != xs.size) break ss;
                  Ns += 4
                } else xs.id >= rs && (Ns += 4);
                xs.next()
              }
              Bs = Ks, fs += ss, Ys += Ns
            }
            return (ds < 0 || fs == ss) && (qs.size = fs, qs.start = Bs, qs.skip = Ys), qs.size > 4 ? qs : void 0
          }

          function es(ss, ds, xs) {
            let {
              id: fs,
              start: Bs,
              end: Gs,
              size: Ys
            } = Es;
            if (Es.next(), Ys >= 0 && fs < rs) {
              let Xs = xs;
              if (Ys > 4) {
                let fs = Es.pos - (Ys - 4);
                for (; Es.pos > fs;) xs = es(ss, ds, xs)
              }
              ds[--xs] = Xs, ds[--xs] = Gs - ss, ds[--xs] = Bs - ss, ds[--xs] = fs
            } else - 3 == Ys ? Ns = fs : -4 == Ys && (Ks = fs);
            return xs
          }
          let Rs = [],
            Ss = [];
          for (; Es.pos > 0;) ws(ss.start || 0, ss.bufferStart || 0, Rs, Ss, -1, 0);
          let bs = null !== (ds = ss.length) && void 0 !== ds ? ds : Rs.length ? Ss[0] + Rs[0].length : 0;
          return new Ls(qs[ss.topID], Rs.reverse(), Ss.reverse(), bs)
        }(ss)
      }
    }
    Ls.empty = new Ls(Es.none, [], [], 0);
    class Vs {
      constructor(ss, ds) {
        this.buffer = ss, this.index = ds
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
        return new Vs(this.buffer, this.index)
      }
    }
    class Fs {
      constructor(ss, ds, xs) {
        this.buffer = ss, this.length = ds, this.set = xs
      }
      get type() {
        return Es.none
      }
      toString() {
        let ss = [];
        for (let ds = 0; ds < this.buffer.length;) ss.push(this.childString(ds)), ds = this.buffer[ds + 3];
        return ss.join(",")
      }
      childString(ss) {
        let ds = this.buffer[ss],
          xs = this.buffer[ss + 3],
          fs = this.set.types[ds],
          Bs = fs.name;
        if (/\W/.test(Bs) && !fs.isError && (Bs = JSON.stringify(Bs)), xs == (ss += 4)) return Bs;
        let Gs = [];
        for (; ss < xs;) Gs.push(this.childString(ss)), ss = this.buffer[ss + 3];
        return Bs + "(" + Gs.join(",") + ")"
      }
      findChild(ss, ds, xs, fs, Bs) {
        let {
          buffer: Gs
        } = this, Ys = -1;
        for (let Xs = ss; Xs != ds && !(is(Bs, fs, Gs[Xs + 1], Gs[Xs + 2]) && (Ys = Xs, xs > 0)); Xs = Gs[Xs + 3]);
        return Ys
      }
      slice(ss, ds, xs) {
        let fs = this.buffer,
          Bs = new Uint16Array(ds - ss),
          Gs = 0;
        for (let Ys = ss, Xs = 0; Ys < ds;) {
          Bs[Xs++] = fs[Ys++], Bs[Xs++] = fs[Ys++] - xs;
          let ds = Bs[Xs++] = fs[Ys++] - xs;
          Bs[Xs++] = fs[Ys++] - ss, Gs = Math.max(Gs, ds)
        }
        return new Fs(Bs, Gs, this.set)
      }
    }

    function is(ss, ds, xs, fs) {
      switch (ss) {
        case -2:
          return xs < ds;
        case -1:
          return fs >= ds && xs < ds;
        case 0:
          return xs < ds && fs > ds;
        case 1:
          return xs <= ds && fs > ds;
        case 2:
          return fs > ds;
        case 4:
          return !0
      }
    }

    function Os(ss, ds, xs, fs) {
      for (var Bs; ss.from == ss.to || (xs < 1 ? ss.from >= ds : ss.from > ds) || (xs > -1 ? ss.to <= ds : ss.to < ds);) {
        let ds = !fs && ss instanceof us && ss.index < 0 ? null : ss.parent;
        if (!ds) return ss;
        ss = ds
      }
      let Gs = fs ? 0 : ws.IgnoreOverlays;
      if (fs)
        for (let Ys = ss, Xs = Ys.parent; Xs; Ys = Xs, Xs = Ys.parent) Ys instanceof us && Ys.index < 0 && (null === (Bs = Xs.enter(ds, xs, Gs)) || void 0 === Bs ? void 0 : Bs.from) != Ys.from && (ss = Xs);
      for (;;) {
        let fs = ss.enter(ds, xs, Gs);
        if (!fs) return ss;
        ss = fs
      }
    }
    class ps {
      cursor() {
        return new cs(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)
      }
      getChild(ss) {
        let ds = gs(this, ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null);
        return ds.length ? ds[0] : null
      }
      getChildren(ss) {
        return gs(this, ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
      }
      resolve(ss) {
        return Os(this, ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !1)
      }
      resolveInner(ss) {
        return Os(this, ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !0)
      }
      matchContext(ss) {
        return es(this.parent, ss)
      }
      enterUnfinishedNodesBefore(ss) {
        let ds = this.childBefore(ss),
          xs = this;
        for (; ds;) {
          let ss = ds.lastChild;
          if (!ss || ss.to != ds.to) break;
          ss.type.isError && ss.from == ss.to ? (xs = ds, ds = ss.prevSibling) : ds = ss
        }
        return xs
      }
      get node() {
        return this
      }
      get next() {
        return this.parent
      }
    }
    class us extends ps {
      constructor(ss, ds, xs, fs) {
        super(), this._tree = ss, this.from = ds, this.index = xs, this._parent = fs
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
      nextChild(ss, ds, xs, fs) {
        let Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        for (let Gs = this;;) {
          for (let {
              children: Ys,
              positions: rs
            } = Gs._tree, Es = ds > 0 ? Ys.length : -1; ss != Es; ss += ds) {
            let Es, qs = Ys[ss],
              Ns = rs[ss] + Gs.from;
            if (Bs & ws.EnterBracketed && qs instanceof Ls && (Es = Xs.get(qs)) && !Es.overlay && Es.bracketed && xs >= Ns && xs <= Ns + qs.length || is(fs, xs, Ns, Ns + qs.length))
              if (qs instanceof Fs) {
                if (Bs & ws.ExcludeBuffers) continue;
                let Ys = qs.findChild(0, qs.buffer.length, ds, xs - Ns, fs);
                if (Ys > -1) return new Ss(new Rs(Gs, qs, ss, Ns), null, Ys)
              } else if (Bs & ws.IncludeAnonymous || !qs.type.isAnonymous || Hs(qs)) {
              let Ys;
              if (!(Bs & ws.IgnoreMounts) && (Ys = Xs.get(qs)) && !Ys.overlay) return new us(Ys.tree, Ns, ss, Gs);
              let rs = new us(qs, Ns, ss, Gs);
              return Bs & ws.IncludeAnonymous || !rs.type.isAnonymous ? rs : rs.nextChild(ds < 0 ? qs.children.length - 1 : 0, ds, xs, fs, Bs)
            }
          }
          if (Bs & ws.IncludeAnonymous || !Gs.type.isAnonymous) return null;
          if (ss = Gs.index >= 0 ? Gs.index + ds : ds < 0 ? -1 : Gs._parent._tree.children.length, Gs = Gs._parent, !Gs) return null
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
      enter(ss, ds) {
        let xs, fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (!(fs & ws.IgnoreOverlays) && (xs = Xs.get(this._tree)) && xs.overlay) {
          let Bs = ss - this.from,
            Gs = fs & ws.EnterBracketed && xs.bracketed;
          for (let {
              from: ss,
              to: fs
            }
            of xs.overlay)
            if ((ds > 0 || Gs ? ss <= Bs : ss < Bs) && (ds < 0 || Gs ? fs >= Bs : fs > Bs)) return new us(xs.tree, xs.overlay[0].from + this.from, -1, this)
        }
        return this.nextChild(0, 1, ss, ds, fs)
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

    function gs(ss, ds, xs, fs) {
      let Bs = ss.cursor(),
        Gs = [];
      if (!Bs.firstChild()) return Gs;
      if (null != xs)
        for (let Ys = !1; !Ys;)
          if (Ys = Bs.type.is(xs), !Bs.nextSibling()) return Gs;
      for (;;) {
        if (null != fs && Bs.type.is(fs)) return Gs;
        if (Bs.type.is(ds) && Gs.push(Bs.node), !Bs.nextSibling()) return null == fs ? Gs : []
      }
    }

    function es(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ds.length - 1;
      for (let fs = ss; xs >= 0; fs = fs.parent) {
        if (!fs) return !1;
        if (!fs.type.isAnonymous) {
          if (ds[xs] && ds[xs] != fs.name) return !1;
          xs--
        }
      }
      return !0
    }
    class Rs {
      constructor(ss, ds, xs, fs) {
        this.parent = ss, this.buffer = ds, this.index = xs, this.start = fs
      }
    }
    class Ss extends ps {
      get name() {
        return this.type.name
      }
      get from() {
        return this.context.start + this.context.buffer.buffer[this.index + 1]
      }
      get to() {
        return this.context.start + this.context.buffer.buffer[this.index + 2]
      }
      constructor(ss, ds, xs) {
        super(), this.context = ss, this._parent = ds, this.index = xs, this.type = ss.buffer.set.types[ss.buffer.buffer[xs]]
      }
      child(ss, ds, xs) {
        let {
          buffer: fs
        } = this.context, Bs = fs.findChild(this.index + 4, fs.buffer[this.index + 3], ss, ds - this.context.start, xs);
        return Bs < 0 ? null : new Ss(this.context, this, Bs)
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
      enter(ss, ds) {
        if ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0) & ws.ExcludeBuffers) return null;
        let {
          buffer: xs
        } = this.context, fs = xs.findChild(this.index + 4, xs.buffer[this.index + 3], ds > 0 ? 1 : -1, ss - this.context.start, ds);
        return fs < 0 ? null : new Ss(this.context, this, fs)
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
        } = this.context, ds = ss.buffer[this.index + 3];
        return ds < (this._parent ? ss.buffer[this._parent.index + 3] : ss.buffer.length) ? new Ss(this.context, this._parent, ds) : this.externalSibling(1)
      }
      get prevSibling() {
        let {
          buffer: ss
        } = this.context, ds = this._parent ? this._parent.index + 4 : 0;
        return this.index == ds ? this.externalSibling(-1) : new Ss(this.context, this._parent, ss.findChild(ds, this.index, -1, 0, 4))
      }
      get tree() {
        return null
      }
      toTree() {
        let ss = [],
          ds = [],
          {
            buffer: xs
          } = this.context,
          fs = this.index + 4,
          Bs = xs.buffer[this.index + 3];
        if (Bs > fs) {
          let Gs = xs.buffer[this.index + 1];
          ss.push(xs.slice(fs, Bs, Gs)), ds.push(0)
        }
        return new Ls(this.type, ss, ds, this.to - this.from)
      }
      toString() {
        return this.context.buffer.childString(this.index)
      }
    }

    function bs(ss) {
      if (!ss.length) return null;
      let ds = 0,
        xs = ss[0];
      for (let Gs = 1; Gs < ss.length; Gs++) {
        let fs = ss[Gs];
        (fs.from > xs.from || fs.to < xs.to) && (xs = fs, ds = Gs)
      }
      let fs = xs instanceof us && xs.index < 0 ? null : xs.parent,
        Bs = ss.slice();
      return fs ? Bs[ds] = fs : Bs.splice(ds, 1), new Ws(Bs, xs)
    }
    class Ws {
      constructor(ss, ds) {
        this.heads = ss, this.node = ds
      }
      get next() {
        return bs(this.heads)
      }
    }
    class cs {
      get name() {
        return this.type.name
      }
      constructor(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = ds & ~ws.EnterBracketed, ss instanceof us) this.yieldNode(ss);
        else {
          this._tree = ss.context.parent, this.buffer = ss.context;
          for (let ds = ss._parent; ds; ds = ds._parent) this.stack.unshift(ds.index);
          this.bufferNode = ss, this.yieldBuf(ss.index)
        }
      }
      yieldNode(ss) {
        return !!ss && (this._tree = ss, this.type = ss.type, this.from = ss.from, this.to = ss.to, !0)
      }
      yieldBuf(ss, ds) {
        this.index = ss;
        let {
          start: xs,
          buffer: fs
        } = this.buffer;
        return this.type = ds || fs.set.types[fs.buffer[ss]], this.from = xs + fs.buffer[ss + 1], this.to = xs + fs.buffer[ss + 2], !0
      }
      yield(ss) {
        return !!ss && (ss instanceof us ? (this.buffer = null, this.yieldNode(ss)) : (this.buffer = ss.context, this.yieldBuf(ss.index, ss.type)))
      }
      toString() {
        return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString()
      }
      enterChild(ss, ds, xs) {
        if (!this.buffer) return this.yield(this._tree.nextChild(ss < 0 ? this._tree._tree.children.length - 1 : 0, ss, ds, xs, this.mode));
        let {
          buffer: fs
        } = this.buffer, Bs = fs.findChild(this.index + 4, fs.buffer[this.index + 3], ss, ds - this.buffer.start, xs);
        return !(Bs < 0) && (this.stack.push(this.index), this.yieldBuf(Bs))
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
      enter(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.mode;
        return this.buffer ? !(xs & ws.ExcludeBuffers) && this.enterChild(1, ss, ds) : this.yield(this._tree.enter(ss, ds, xs))
      }
      parent() {
        if (!this.buffer) return this.yieldNode(this.mode & ws.IncludeAnonymous ? this._tree._parent : this._tree.parent);
        if (this.stack.length) return this.yieldBuf(this.stack.pop());
        let ss = this.mode & ws.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
        return this.buffer = null, this.yieldNode(ss)
      }
      sibling(ss) {
        if (!this.buffer) return !!this._tree._parent && this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + ss, ss, 0, 4, this.mode));
        let {
          buffer: ds
        } = this.buffer, xs = this.stack.length - 1;
        if (ss < 0) {
          let ss = xs < 0 ? 0 : this.stack[xs] + 4;
          if (this.index != ss) return this.yieldBuf(ds.findChild(ss, this.index, -1, 0, 4))
        } else {
          let ss = ds.buffer[this.index + 3];
          if (ss < (xs < 0 ? ds.buffer.length : ds.buffer[this.stack[xs] + 3])) return this.yieldBuf(ss)
        }
        return xs < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + ss, ss, 0, 4, this.mode))
      }
      nextSibling() {
        return this.sibling(1)
      }
      prevSibling() {
        return this.sibling(-1)
      }
      atLastNode(ss) {
        let ds, xs, {
          buffer: fs
        } = this;
        if (fs) {
          if (ss > 0) {
            if (this.index < fs.buffer.buffer.length) return !1
          } else
            for (let ss = 0; ss < this.index; ss++)
              if (fs.buffer.buffer[ss + 3] < this.index) return !1;
          ({
            index: ds,
            parent: xs
          } = fs)
        } else({
          index: ds,
          _parent: xs
        } = this._tree);
        for (; xs;
          ({
            index: ds,
            _parent: xs
          } = xs))
          if (ds > -1)
            for (let fs = ds + ss, Bs = ss < 0 ? -1 : xs._tree.children.length; fs != Bs; fs += ss) {
              let ss = xs._tree.children[fs];
              if (this.mode & ws.IncludeAnonymous || ss instanceof Fs || !ss.type.isAnonymous || Hs(ss)) return !1
            }
        return !0
      }
      move(ss, ds) {
        if (ds && this.enterChild(ss, 0, 4)) return !0;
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
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        for (;
          (this.from == this.to || (ds < 1 ? this.from >= ss : this.from > ss) || (ds > -1 ? this.to <= ss : this.to < ss)) && this.parent(););
        for (; this.enterChild(1, ss, ds););
        return this
      }
      get node() {
        if (!this.buffer) return this._tree;
        let ss = this.bufferNode,
          ds = null,
          xs = 0;
        if (ss && ss.context == this.buffer) ss: for (let fs = this.index, Bs = this.stack.length; Bs >= 0;) {
          for (let Gs = ss; Gs; Gs = Gs._parent)
            if (Gs.index == fs) {
              if (fs == this.index) return Gs;
              ds = Gs, xs = Bs + 1;
              break ss
            } fs = this.stack[--Bs]
        }
        for (let fs = xs; fs < this.stack.length; fs++) ds = new Ss(this.buffer, ds, this.stack[fs]);
        return this.bufferNode = new Ss(this.buffer, ds, this.index)
      }
      get tree() {
        return this.buffer ? null : this._tree._tree
      }
      iterate(ss, ds) {
        for (let xs = 0;;) {
          let fs = !1;
          if (this.type.isAnonymous || !1 !== ss(this)) {
            if (this.firstChild()) {
              xs++;
              continue
            }
            this.type.isAnonymous || (fs = !0)
          }
          for (;;) {
            if (fs && ds && ds(this), fs = this.type.isAnonymous, !xs) return;
            if (this.nextSibling()) break;
            this.parent(), xs--, fs = !0
          }
        }
      }
      matchContext(ss) {
        if (!this.buffer) return es(this.node.parent, ss);
        let {
          buffer: ds
        } = this.buffer, {
          types: xs
        } = ds.set;
        for (let fs = ss.length - 1, Bs = this.stack.length - 1; fs >= 0; Bs--) {
          if (Bs < 0) return es(this._tree, ss, fs);
          let Gs = xs[ds.buffer[this.stack[Bs]]];
          if (!Gs.isAnonymous) {
            if (ss[fs] && ss[fs] != Gs.name) return !1;
            fs--
          }
        }
        return !0
      }
    }

    function Hs(ss) {
      return ss.children.some((ss => ss instanceof Fs || !ss.type.isAnonymous || Hs(ss)))
    }
    const vs = new WeakMap;

    function Us(ss, ds) {
      if (!ss.isAnonymous || ds instanceof Fs || ds.type != ss) return 1;
      let xs = vs.get(ds);
      if (null == xs) {
        xs = 1;
        for (let fs of ds.children) {
          if (fs.type != ss || !(fs instanceof Ls)) {
            xs = 1;
            break
          }
          xs += Us(ss, fs)
        }
        vs.set(ds, xs)
      }
      return xs
    }

    function Ts(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs) {
      let Es = 0;
      for (let ws = fs; ws < Bs; ws++) Es += Us(ss, ds[ws]);
      let qs = Math.ceil(1.5 * Es / 8),
        Ns = [],
        Ks = [];
      return function ds(xs, fs, Bs, Ys, Xs) {
        for (let Es = Bs; Es < Ys;) {
          let Bs = Es,
            ws = fs[Es],
            Ls = Us(ss, xs[Es]);
          for (Es++; Es < Ys; Es++) {
            let ds = Us(ss, xs[Es]);
            if (Ls + ds >= qs) break;
            Ls += ds
          }
          if (Es == Bs + 1) {
            if (Ls > qs) {
              let ss = xs[Bs];
              ds(ss.children, ss.positions, 0, ss.children.length, fs[Bs] + Xs);
              continue
            }
            Ns.push(xs[Bs])
          } else {
            let ds = fs[Es - 1] + xs[Es - 1].length - ws;
            Ns.push(Ts(ss, xs, fs, Bs, Es, ws, ds, null, rs))
          }
          Ks.push(ws + Xs - Gs)
        }
      }(ds, xs, fs, Bs, 0), (Xs || rs)(Ns, Ks, Ys)
    }
    class ys {
      constructor() {
        this.map = new WeakMap
      }
      setBuffer(ss, ds, xs) {
        let fs = this.map.get(ss);
        fs || this.map.set(ss, fs = new Map), fs.set(ds, xs)
      }
      getBuffer(ss, ds) {
        let xs = this.map.get(ss);
        return xs && xs.get(ds)
      }
      set(ss, ds) {
        ss instanceof Ss ? this.setBuffer(ss.context.buffer, ss.index, ds) : ss instanceof us && this.map.set(ss.tree, ds)
      }
      get(ss) {
        return ss instanceof Ss ? this.getBuffer(ss.context.buffer, ss.index) : ss instanceof us ? this.map.get(ss.tree) : void 0
      }
      cursorSet(ss, ds) {
        ss.buffer ? this.setBuffer(ss.buffer.buffer, ss.index, ds) : this.map.set(ss.tree, ds)
      }
      cursorGet(ss) {
        return ss.buffer ? this.getBuffer(ss.buffer.buffer, ss.index) : this.map.get(ss.tree)
      }
    }
    class Zs {
      constructor(ss, ds, xs, fs) {
        let Bs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Gs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.from = ss, this.to = ds, this.tree = xs, this.offset = fs, this.open = (Bs ? 1 : 0) | (Gs ? 2 : 0)
      }
      get openStart() {
        return (1 & this.open) > 0
      }
      get openEnd() {
        return (2 & this.open) > 0
      }
      static addTree(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          fs = [new Zs(0, ss.length, ss, 0, !1, xs)];
        for (let Bs of ds) Bs.to > ss.length && fs.push(Bs);
        return fs
      }
      static applyChanges(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 128;
        if (!ds.length) return ss;
        let fs = [],
          Bs = 1,
          Gs = ss.length ? ss[0] : null;
        for (let Ys = 0, Xs = 0, rs = 0;; Ys++) {
          let Es = Ys < ds.length ? ds[Ys] : null,
            qs = Es ? Es.fromA : 1e9;
          if (qs - Xs >= xs)
            for (; Gs && Gs.from < qs;) {
              let ds = Gs;
              if (Xs >= ds.from || qs <= ds.to || rs) {
                let ss = Math.max(ds.from, Xs) - rs,
                  xs = Math.min(ds.to, qs) - rs;
                ds = ss >= xs ? null : new Zs(ss, xs, ds.tree, ds.offset + rs, Ys > 0, !!Es)
              }
              if (ds && fs.push(ds), Gs.to > qs) break;
              Gs = Bs < ss.length ? ss[Bs++] : null
            }
          if (!Es) break;
          Xs = Es.toA, rs = Es.toA - Es.toB
        }
        return fs
      }
    }
    class Cs {
      startParse(ss, ds, xs) {
        return "string" == typeof ss && (ss = new As(ss)), xs = xs ? xs.length ? xs.map((ss => new Gs(ss.from, ss.to))) : [new Gs(0, 0)] : [new Gs(0, ss.length)], this.createParse(ss, ds || [], xs)
      }
      parse(ss, ds, xs) {
        let fs = this.startParse(ss, ds, xs);
        for (;;) {
          let ss = fs.advance();
          if (ss) return ss
        }
      }
    }
    class As {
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
      read(ss, ds) {
        return this.string.slice(ss, ds)
      }
    }
    new Ys({
      perNode: !0
    })
  },
  56097: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Ks,
      i: () => rs,
      k: () => Ns,
      o: () => vs
    });
    var fs = xs(56090);
    let Bs = 0;
    class Gs {
      constructor(ss, ds, xs, fs) {
        this.name = ss, this.set = ds, this.base = xs, this.modified = fs, this.id = Bs++
      }
      toString() {
        let {
          name: ss
        } = this;
        for (let ds of this.modified) ds.name && (ss = `${ds.name}(${ss})`);
        return ss
      }
      static define(ss, ds) {
        let xs = "string" == typeof ss ? ss : "?";
        if (ss instanceof Gs && (ds = ss), null === ds || void 0 === ds ? void 0 : ds.base) throw new Error("Can not derive from a modified tag");
        let fs = new Gs(xs, [], null, []);
        if (fs.set.push(fs), ds)
          for (let Bs of ds.set) fs.set.push(Bs);
        return fs
      }
      static defineModifier(ss) {
        let ds = new Xs(ss);
        return ss => ss.modified.indexOf(ds) > -1 ? ss : Xs.get(ss.base || ss, ss.modified.concat(ds).sort(((ss, ds) => ss.id - ds.id)))
      }
    }
    let Ys = 0;
    class Xs {
      constructor(ss) {
        this.name = ss, this.instances = [], this.id = Ys++
      }
      static get(ss, ds) {
        if (!ds.length) return ss;
        let xs = ds[0].instances.find((xs => {
          return xs.base == ss && (fs = ds, Bs = xs.modified, fs.length == Bs.length && fs.every(((ss, ds) => ss == Bs[ds])));
          var fs, Bs
        }));
        if (xs) return xs;
        let fs = [],
          Bs = new Gs(ss.name, fs, ss, ds);
        for (let Gs of ds) Gs.instances.push(Bs);
        let Ys = function(ss) {
          let ds = [
            []
          ];
          for (let xs = 0; xs < ss.length; xs++)
            for (let fs = 0, Bs = ds.length; fs < Bs; fs++) ds.push(ds[fs].concat(ss[xs]));
          return ds.sort(((ss, ds) => ds.length - ss.length))
        }(ds);
        for (let Gs of ss.set)
          if (!Gs.modified.length)
            for (let ss of Ys) fs.push(Xs.get(Gs, ss));
        return Bs
      }
    }

    function rs(ss) {
      let ds = Object.create(null);
      for (let xs in ss) {
        let fs = ss[xs];
        Array.isArray(fs) || (fs = [fs]);
        for (let ss of xs.split(" "))
          if (ss) {
            let xs = [],
              Bs = 2,
              Gs = ss;
            for (let ds = 0;;) {
              if ("..." == Gs && ds > 0 && ds + 3 == ss.length) {
                Bs = 1;
                break
              }
              let fs = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(Gs);
              if (!fs) throw new RangeError("Invalid path: " + ss);
              if (xs.push("*" == fs[0] ? "" : '"' == fs[0][0] ? JSON.parse(fs[0]) : fs[0]), ds += fs[0].length, ds == ss.length) break;
              let Ys = ss[ds++];
              if (ds == ss.length && "!" == Ys) {
                Bs = 0;
                break
              }
              if ("/" != Ys) throw new RangeError("Invalid path: " + ss);
              Gs = ss.slice(ds)
            }
            let Ys = xs.length - 1,
              Xs = xs[Ys];
            if (!Xs) throw new RangeError("Invalid path: " + ss);
            let rs = new qs(fs, Bs, Ys > 0 ? xs.slice(0, Ys) : null);
            ds[Xs] = rs.sort(ds[Xs])
          }
      }
      return Es.add(ds)
    }
    const Es = new fs.h({
      combine(ss, ds) {
        let xs, fs, Bs;
        for (; ss || ds;) {
          if (!ss || ds && ss.depth >= ds.depth ? (Bs = ds, ds = ds.next) : (Bs = ss, ss = ss.next), xs && xs.mode == Bs.mode && !Bs.context && !xs.context) continue;
          let Gs = new qs(Bs.tags, Bs.mode, Bs.context);
          xs ? xs.next = Gs : fs = Gs, xs = Gs
        }
        return fs
      }
    });
    class qs {
      constructor(ss, ds, xs, fs) {
        this.tags = ss, this.mode = ds, this.context = xs, this.next = fs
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

    function Ns(ss, ds) {
      let xs = Object.create(null);
      for (let Gs of ss)
        if (Array.isArray(Gs.tag))
          for (let ss of Gs.tag) xs[ss.id] = Gs.class;
        else xs[Gs.tag.id] = Gs.class;
      let {
        scope: fs,
        all: Bs = null
      } = ds || {};
      return {
        style: ss => {
          let ds = Bs;
          for (let fs of ss)
            for (let ss of fs.set) {
              let fs = xs[ss.id];
              if (fs) {
                ds = ds ? ds + " " + fs : fs;
                break
              }
            }
          return ds
        },
        scope: fs
      }
    }

    function Ks(ss, ds, xs) {
      let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ss.length,
        Gs = new ws(fs, Array.isArray(ds) ? ds : [ds], xs);
      Gs.highlightRange(ss.cursor(), fs, Bs, "", Gs.highlighters), Gs.flush(Bs)
    }
    qs.empty = new qs([], 2, null);
    class ws {
      constructor(ss, ds, xs) {
        this.at = ss, this.highlighters = ds, this.span = xs, this.class = ""
      }
      startSpan(ss, ds) {
        ds != this.class && (this.flush(ss), ss > this.at && (this.at = ss), this.class = ds)
      }
      flush(ss) {
        ss > this.at && this.class && this.span(this.at, ss, this.class)
      }
      highlightRange(ss, ds, xs, Bs, Gs) {
        let {
          type: Ys,
          from: Xs,
          to: rs
        } = ss;
        if (Xs >= xs || rs <= ds) return;
        Ys.isTop && (Gs = this.highlighters.filter((ss => !ss.scope || ss.scope(Ys))));
        let Ns = Bs,
          Ks = function(ss) {
            let ds = ss.type.prop(Es);
            for (; ds && ds.context && !ss.matchContext(ds.context);) ds = ds.next;
            return ds || null
          }(ss) || qs.empty,
          ws = function(ss, ds) {
            let xs = null;
            for (let fs of ss) {
              let ss = fs.style(ds);
              ss && (xs = xs ? xs + " " + ss : ss)
            }
            return xs
          }(Gs, Ks.tags);
        if (ws && (Ns && (Ns += " "), Ns += ws, 1 == Ks.mode && (Bs += (Bs ? " " : "") + ws)), this.startSpan(Math.max(ds, Xs), Ns), Ks.opaque) return;
        let Ls = ss.tree && ss.tree.prop(fs.h.mounted);
        if (Ls && Ls.overlay) {
          let fs = ss.node.enter(Ls.overlay[0].from + Xs, 1),
            Ys = this.highlighters.filter((ss => !ss.scope || ss.scope(Ls.tree.type))),
            Es = ss.firstChild();
          for (let qs = 0, Ks = Xs;; qs++) {
            let ws = qs < Ls.overlay.length ? Ls.overlay[qs] : null,
              Vs = ws ? ws.from + Xs : rs,
              Fs = Math.max(ds, Ks),
              is = Math.min(xs, Vs);
            if (Fs < is && Es)
              for (; ss.from < is && (this.highlightRange(ss, Fs, is, Bs, Gs), this.startSpan(Math.min(is, ss.to), Ns), !(ss.to >= Vs) && ss.nextSibling()););
            if (!ws || Vs > xs) break;
            Ks = ws.to + Xs, Ks > ds && (this.highlightRange(fs.cursor(), Math.max(ds, ws.from + Xs), Math.min(xs, Ks), "", Ys), this.startSpan(Math.min(xs, Ks), Ns))
          }
          Es && ss.parent()
        } else if (ss.firstChild()) {
          Ls && (Bs = "");
          do {
            if (!(ss.to <= ds)) {
              if (ss.from >= xs) break;
              this.highlightRange(ss, ds, xs, Bs, Gs), this.startSpan(Math.min(xs, ss.to), Ns)
            }
          } while (ss.nextSibling());
          ss.parent()
        }
      }
    }
    const Ls = Gs.define,
      Vs = Ls(),
      Fs = Ls(),
      is = Ls(Fs),
      Os = Ls(Fs),
      ps = Ls(),
      us = Ls(ps),
      gs = Ls(ps),
      es = Ls(),
      Rs = Ls(es),
      Ss = Ls(),
      bs = Ls(),
      Ws = Ls(),
      cs = Ls(Ws),
      Hs = Ls(),
      vs = {
        comment: Vs,
        lineComment: Ls(Vs),
        blockComment: Ls(Vs),
        docComment: Ls(Vs),
        name: Fs,
        variableName: Ls(Fs),
        typeName: is,
        tagName: Ls(is),
        propertyName: Os,
        attributeName: Ls(Os),
        className: Ls(Fs),
        labelName: Ls(Fs),
        namespace: Ls(Fs),
        macroName: Ls(Fs),
        literal: ps,
        string: us,
        docString: Ls(us),
        character: Ls(us),
        attributeValue: Ls(us),
        number: gs,
        integer: Ls(gs),
        float: Ls(gs),
        bool: Ls(ps),
        regexp: Ls(ps),
        escape: Ls(ps),
        color: Ls(ps),
        url: Ls(ps),
        keyword: Ss,
        self: Ls(Ss),
        null: Ls(Ss),
        atom: Ls(Ss),
        unit: Ls(Ss),
        modifier: Ls(Ss),
        operatorKeyword: Ls(Ss),
        controlKeyword: Ls(Ss),
        definitionKeyword: Ls(Ss),
        moduleKeyword: Ls(Ss),
        operator: bs,
        derefOperator: Ls(bs),
        arithmeticOperator: Ls(bs),
        logicOperator: Ls(bs),
        bitwiseOperator: Ls(bs),
        compareOperator: Ls(bs),
        updateOperator: Ls(bs),
        definitionOperator: Ls(bs),
        typeOperator: Ls(bs),
        controlOperator: Ls(bs),
        punctuation: Ws,
        separator: Ls(Ws),
        bracket: cs,
        angleBracket: Ls(cs),
        squareBracket: Ls(cs),
        paren: Ls(cs),
        brace: Ls(cs),
        content: es,
        heading: Rs,
        heading1: Ls(Rs),
        heading2: Ls(Rs),
        heading3: Ls(Rs),
        heading4: Ls(Rs),
        heading5: Ls(Rs),
        heading6: Ls(Rs),
        contentSeparator: Ls(es),
        list: Ls(es),
        quote: Ls(es),
        emphasis: Ls(es),
        strong: Ls(es),
        link: Ls(es),
        monospace: Ls(es),
        strikethrough: Ls(es),
        inserted: Ls(),
        deleted: Ls(),
        changed: Ls(),
        invalid: Ls(),
        meta: Hs,
        documentMeta: Ls(Hs),
        annotation: Ls(Hs),
        processingInstruction: Ls(Hs),
        definition: Gs.defineModifier("definition"),
        constant: Gs.defineModifier("constant"),
        function: Gs.defineModifier("function"),
        standard: Gs.defineModifier("standard"),
        local: Gs.defineModifier("local"),
        special: Gs.defineModifier("special")
      };
    for (let Us in vs) {
      let ss = vs[Us];
      ss instanceof Gs && (ss.name = Us)
    }
    Ns([{
      tag: vs.link,
      class: "tok-link"
    }, {
      tag: vs.heading,
      class: "tok-heading"
    }, {
      tag: vs.emphasis,
      class: "tok-emphasis"
    }, {
      tag: vs.strong,
      class: "tok-strong"
    }, {
      tag: vs.keyword,
      class: "tok-keyword"
    }, {
      tag: vs.atom,
      class: "tok-atom"
    }, {
      tag: vs.bool,
      class: "tok-bool"
    }, {
      tag: vs.url,
      class: "tok-url"
    }, {
      tag: vs.labelName,
      class: "tok-labelName"
    }, {
      tag: vs.inserted,
      class: "tok-inserted"
    }, {
      tag: vs.deleted,
      class: "tok-deleted"
    }, {
      tag: vs.literal,
      class: "tok-literal"
    }, {
      tag: vs.string,
      class: "tok-string"
    }, {
      tag: vs.number,
      class: "tok-number"
    }, {
      tag: [vs.regexp, vs.escape, vs.special(vs.string)],
      class: "tok-string2"
    }, {
      tag: vs.variableName,
      class: "tok-variableName"
    }, {
      tag: vs.local(vs.variableName),
      class: "tok-variableName tok-local"
    }, {
      tag: vs.definition(vs.variableName),
      class: "tok-variableName tok-definition"
    }, {
      tag: vs.special(vs.variableName),
      class: "tok-variableName2"
    }, {
      tag: vs.definition(vs.propertyName),
      class: "tok-propertyName tok-definition"
    }, {
      tag: vs.typeName,
      class: "tok-typeName"
    }, {
      tag: vs.namespace,
      class: "tok-namespace"
    }, {
      tag: vs.className,
      class: "tok-className"
    }, {
      tag: vs.macroName,
      class: "tok-macroName"
    }, {
      tag: vs.propertyName,
      class: "tok-propertyName"
    }, {
      tag: vs.operator,
      class: "tok-operator"
    }, {
      tag: vs.comment,
      class: "tok-comment"
    }, {
      tag: vs.meta,
      class: "tok-meta"
    }, {
      tag: vs.invalid,
      class: "tok-invalid"
    }, {
      tag: vs.punctuation,
      class: "tok-punctuation"
    }])
  },
  56107: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Xs.j,
      h: () => Ys.w,
      k: () => Ys.F,
      n: () => Ys.G,
      r: () => Xs.o,
      u: () => Sd,
      w: () => Xs.H,
      x: () => Xs.jb
    });
    var fs = xs(1662),
      Bs = xs(1654),
      Gs = xs(66),
      Ys = xs(56060),
      Xs = xs(56069),
      rs = xs(56088),
      Es = xs(56090);

    function qs(ss, ds) {
      return xs => {
        let {
          state: fs,
          dispatch: Bs
        } = xs;
        if (fs.readOnly) return !1;
        let Gs = ss(ds, fs);
        return !!Gs && (Bs(fs.update(Gs)), !0)
      }
    }
    const Ns = qs(is, 0),
      Ks = qs(Fs, 0),
      ws = qs(((ss, ds) => Fs(ss, ds, function(ss) {
        let ds = [];
        for (let xs of ss.selection.pL) {
          let fs = ss.doc.lineAt(xs.from),
            Bs = xs.to <= fs.to ? fs : ss.doc.lineAt(xs.to);
          Bs.from > fs.from && Bs.from == xs.to && (Bs = xs.to == fs.to + 1 ? fs : ss.doc.lineAt(xs.to - 1));
          let Gs = ds.length - 1;
          Gs >= 0 && ds[Gs].to > fs.from ? ds[Gs].to = Bs.to : ds.push({
            from: fs.from + /^\s*/.exec(fs.text)[0].length,
            to: Bs.to
          })
        }
        return ds
      }(ds))), 0);

    function Ls(ss, ds) {
      let xs = ss.languageDataAt("commentTokens", ds, 1);
      return xs.length ? xs[0] : {}
    }
    const Vs = 50;

    function Fs(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ds.selection.pL,
        fs = xs.map((ss => Ls(ds, ss.from).block));
      if (!fs.every((ss => ss))) return null;
      let Bs = xs.map(((ss, xs) => function(ss, ds, xs, fs) {
        let Bs, Gs, {
            open: Ys,
            close: Xs
          } = ds,
          rs = ss.sliceDoc(xs - Vs, xs),
          Es = ss.sliceDoc(fs, fs + Vs),
          qs = /\s*$/.exec(rs)[0].length,
          Ns = /^\s*/.exec(Es)[0].length,
          Ks = rs.length - qs;
        if (rs.slice(Ks - Ys.length, Ks) == Ys && Es.slice(Ns, Ns + Xs.length) == Xs) return {
          open: {
            pos: xs - qs,
            margin: qs && 1
          },
          close: {
            pos: fs + Ns,
            margin: Ns && 1
          }
        };
        fs - xs <= 2 * Vs ? Bs = Gs = ss.sliceDoc(xs, fs) : (Bs = ss.sliceDoc(xs, xs + Vs), Gs = ss.sliceDoc(fs - Vs, fs));
        let ws = /^\s*/.exec(Bs)[0].length,
          Ls = /\s*$/.exec(Gs)[0].length,
          Fs = Gs.length - Ls - Xs.length;
        return Bs.slice(ws, ws + Ys.length) == Ys && Gs.slice(Fs, Fs + Xs.length) == Xs ? {
          open: {
            pos: xs + ws + Ys.length,
            margin: /\s/.test(Bs.charAt(ws + Ys.length)) ? 1 : 0
          },
          close: {
            pos: fs - Ls - Xs.length,
            margin: /\s/.test(Gs.charAt(Fs - 1)) ? 1 : 0
          }
        } : null
      }(ds, fs[xs], ss.from, ss.to)));
      if (2 != ss && !Bs.every((ss => ss))) return {
        changes: ds.changes(xs.map(((ss, ds) => Bs[ds] ? [] : [{
          from: ss.from,
          insert: fs[ds].open + " "
        }, {
          from: ss.to,
          insert: " " + fs[ds].close
        }])))
      };
      if (1 != ss && Bs.some((ss => ss))) {
        let ss = [];
        for (let ds, xs = 0; xs < Bs.length; xs++)
          if (ds = Bs[xs]) {
            let Bs = fs[xs],
              {
                open: Gs,
                close: Ys
              } = ds;
            ss.push({
              from: Gs.pos - Bs.open.length,
              to: Gs.pos + Gs.margin
            }, {
              from: Ys.pos - Ys.margin,
              to: Ys.pos + Bs.close.length
            })
          } return {
          changes: ss
        }
      }
      return null
    }

    function is(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ds.selection.pL,
        fs = [],
        Bs = -1;
      ss: for (let {
          from: Gs,
          to: Ys
        }
        of xs) {
        let ss, xs = fs.length,
          Xs = 1e9;
        for (let rs = Gs; rs <= Ys;) {
          let xs = ds.doc.lineAt(rs);
          if (void 0 == ss && (ss = Ls(ds, xs.from).line, !ss)) continue ss;
          if (xs.from > Bs && (Gs == Ys || Ys > xs.from)) {
            Bs = xs.from;
            let ds = /^\s*/.exec(xs.text)[0].length,
              Gs = ds == xs.length,
              Ys = xs.text.slice(ds, ds + ss.length) == ss ? ds : -1;
            ds < xs.text.length && ds < Xs && (Xs = ds), fs.push({
              line: xs,
              comment: Ys,
              token: ss,
              indent: ds,
              empty: Gs,
              single: !1
            })
          }
          rs = xs.to + 1
        }
        if (Xs < 1e9)
          for (let ds = xs; ds < fs.length; ds++) fs[ds].indent < fs[ds].line.text.length && (fs[ds].indent = Xs);
        fs.length == xs + 1 && (fs[xs].single = !0)
      }
      if (2 != ss && fs.some((ss => ss.comment < 0 && (!ss.empty || ss.single)))) {
        let ss = [];
        for (let {
            line: ds,
            token: Bs,
            indent: Gs,
            empty: Ys,
            single: Xs
          }
          of fs) !Xs && Ys || ss.push({
          from: ds.from + Gs,
          insert: Bs + " "
        });
        let xs = ds.changes(ss);
        return {
          changes: xs,
          selection: ds.selection.map(xs, 1)
        }
      }
      if (1 != ss && fs.some((ss => ss.comment >= 0))) {
        let ss = [];
        for (let {
            line: ds,
            comment: xs,
            token: Bs
          }
          of fs)
          if (xs >= 0) {
            let fs = ds.from + xs,
              Gs = fs + Bs.length;
            " " == ds.text[Gs - ds.from] && Gs++, ss.push({
              from: fs,
              to: Gs
            })
          } return {
          changes: ss
        }
      }
      return null
    }
    const Os = Ys.d.define(),
      ps = Ys.d.define(),
      us = Ys.r.define(),
      gs = Ys.r.define({
        combine: ss => (0, Ys.Q)(ss, {
          minDepth: 100,
          newGroupDelay: 500,
          joinToEvent: (ss, ds) => ds
        }, {
          minDepth: Math.max,
          newGroupDelay: Math.min,
          joinToEvent: (ss, ds) => (xs, fs) => ss(xs, fs) || ds(xs, fs)
        })
      }),
      es = Ys.G.define({
        create: () => ls.empty,
        update(ss, ds) {
          let xs = ds.state.facet(gs),
            fs = ds.annotation(Os);
          if (fs) {
            let Bs = Hs.fromTransaction(ds, fs.selection),
              Gs = fs.side,
              Ys = 0 == Gs ? ss.undone : ss.done;
            return Ys = Bs ? vs(Ys, Ys.length, xs.minDepth, Bs) : Zs(Ys, ds.startState.selection), new ls(0 == Gs ? fs.rest : Ys, 0 == Gs ? Ys : fs.rest)
          }
          let Bs = ds.annotation(ps);
          if ("full" != Bs && "before" != Bs || (ss = ss.isolate()), !1 === ds.annotation(Ys.J.addToHistory)) return ds.changes.empty ? ss : ss.addMapping(ds.changes.desc);
          let Gs = Hs.fromTransaction(ds),
            Xs = ds.annotation(Ys.J.time),
            rs = ds.annotation(Ys.J.userEvent);
          return Gs ? ss = ss.addChanges(Gs, Xs, rs, xs, ds) : ds.selection && (ss = ss.addSelection(ds.startState.selection, Xs, rs, xs.newGroupDelay)), "full" != Bs && "after" != Bs || (ss = ss.isolate()), ss
        },
        toJSON: ss => ({
          done: ss.done.map((ss => ss.toJSON())),
          undone: ss.undone.map((ss => ss.toJSON()))
        }),
        fromJSON: ss => new ls(ss.done.map(Hs.fromJSON), ss.undone.map(Hs.fromJSON))
      });

    function Rs(ss, ds) {
      return function(xs) {
        let {
          state: fs,
          dispatch: Bs
        } = xs;
        if (!ds && fs.readOnly) return !1;
        let Gs = fs.field(es, !1);
        if (!Gs) return !1;
        let Ys = Gs.pop(ss, fs, ds);
        return !!Ys && (Bs(Ys), !0)
      }
    }
    const Ss = Rs(0, !1),
      bs = Rs(1, !1),
      Ws = Rs(0, !0),
      cs = Rs(1, !0);
    class Hs {
      constructor(ss, ds, xs, fs, Bs) {
        this.changes = ss, this.effects = ds, this.mapped = xs, this.startSelection = fs, this.selectionsAfter = Bs
      }
      setSelAfter(ss) {
        return new Hs(this.changes, this.effects, this.mapped, this.startSelection, ss)
      }
      toJSON() {
        var ss, ds, xs;
        return {
          changes: null === (ss = this.changes) || void 0 === ss ? void 0 : ss.toJSON(),
          mapped: null === (ds = this.mapped) || void 0 === ds ? void 0 : ds.toJSON(),
          startSelection: null === (xs = this.startSelection) || void 0 === xs ? void 0 : xs.toJSON(),
          selectionsAfter: this.selectionsAfter.map((ss => ss.toJSON()))
        }
      }
      static fromJSON(ss) {
        return new Hs(ss.changes && Ys.ChangeSet.fromJSON(ss.changes), [], ss.mapped && Ys.g.fromJSON(ss.mapped), ss.startSelection && Ys.j.fromJSON(ss.startSelection), ss.selectionsAfter.map(Ys.j.fromJSON))
      }
      static fromTransaction(ss, ds) {
        let xs = Ts;
        for (let fs of ss.startState.facet(us)) {
          let ds = fs(ss);
          ds.length && (xs = xs.concat(ds))
        }
        return !xs.length && ss.changes.empty ? null : new Hs(ss.changes.invert(ss.startState.doc), xs, void 0, ds || ss.startState.selection, Ts)
      }
      static selection(ss) {
        return new Hs(void 0, Ts, void 0, void 0, ss)
      }
    }

    function vs(ss, ds, xs, fs) {
      let Bs = ds + 1 > xs + 20 ? ds - xs - 1 : 0,
        Gs = ss.slice(Bs, ds);
      return Gs.push(fs), Gs
    }

    function Us(ss, ds) {
      return ss.length ? ds.length ? ss.concat(ds) : ss : ds
    }
    const Ts = [],
      ys = 200;

    function Zs(ss, ds) {
      if (ss.length) {
        let xs = ss[ss.length - 1],
          fs = xs.selectionsAfter.slice(Math.max(0, xs.selectionsAfter.length - ys));
        return fs.length && fs[fs.length - 1].eq(ds) ? ss : (fs.push(ds), vs(ss, ss.length - 1, 1e9, xs.setSelAfter(fs)))
      }
      return [Hs.selection([ds])]
    }

    function Cs(ss) {
      let ds = ss[ss.length - 1],
        xs = ss.slice();
      return xs[ss.length - 1] = ds.setSelAfter(ds.selectionsAfter.slice(0, ds.selectionsAfter.length - 1)), xs
    }

    function As(ss, ds) {
      if (!ss.length) return ss;
      let xs = ss.length,
        fs = Ts;
      for (; xs;) {
        let Bs = zs(ss[xs - 1], ds, fs);
        if (Bs.changes && !Bs.changes.empty || Bs.effects.length) {
          let ds = ss.slice(0, xs);
          return ds[xs - 1] = Bs, ds
        }
        ds = Bs.mapped, xs--, fs = Bs.selectionsAfter
      }
      return fs.length ? [Hs.selection(fs)] : Ts
    }

    function zs(ss, ds, xs) {
      let fs = Us(ss.selectionsAfter.length ? ss.selectionsAfter.map((ss => ss.map(ds))) : Ts, xs);
      if (!ss.changes) return Hs.selection(fs);
      let Bs = ss.changes.map(ds),
        Gs = ds.mapDesc(ss.changes, !0),
        Xs = ss.mapped ? ss.mapped.composeDesc(Gs) : Gs;
      return new Hs(Bs, Ys.F.mapEffects(ss.effects, ds), Xs, ss.startSelection.map(Gs), fs)
    }
    const as = /^(input\.type|delete)($|\.)/;
    class ls {
      constructor(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
        this.done = ss, this.undone = ds, this.prevTime = xs, this.prevUserEvent = fs
      }
      isolate() {
        return this.prevTime ? new ls(this.done, this.undone) : this
      }
      addChanges(ss, ds, xs, fs, Bs) {
        let Gs = this.done,
          Xs = Gs[Gs.length - 1];
        return Gs = Xs && Xs.changes && !Xs.changes.empty && ss.changes && (!xs || as.test(xs)) && (!Xs.selectionsAfter.length && ds - this.prevTime < fs.newGroupDelay && fs.joinToEvent(Bs, function(ss, ds) {
          let xs = [],
            fs = !1;
          return ss.iterChangedRanges(((ss, ds) => xs.push(ss, ds))), ds.iterChangedRanges(((ss, ds, Bs, Gs) => {
            for (let Ys = 0; Ys < xs.length;) {
              let ss = xs[Ys++],
                ds = xs[Ys++];
              Gs >= ss && Bs <= ds && (fs = !0)
            }
          })), fs
        }(Xs.changes, ss.changes)) || "input.type.compose" == xs) ? vs(Gs, Gs.length - 1, fs.minDepth, new Hs(ss.changes.compose(Xs.changes), Us(Ys.F.mapEffects(ss.effects, Xs.changes), Xs.effects), Xs.mapped, Xs.startSelection, Ts)) : vs(Gs, Gs.length, fs.minDepth, ss), new ls(Gs, Ts, ds, xs)
      }
      addSelection(ss, ds, xs, fs) {
        let Bs = this.done.length ? this.done[this.done.length - 1].selectionsAfter : Ts;
        return Bs.length > 0 && ds - this.prevTime < fs && xs == this.prevUserEvent && xs && /^select($|\.)/.test(xs) && (Gs = Bs[Bs.length - 1], Ys = ss, Gs.pL.length == Ys.pL.length && 0 === Gs.pL.filter(((ss, ds) => ss.empty != Ys.pL[ds].empty)).length) ? this : new ls(Zs(this.done, ss), this.undone, ds, xs);
        var Gs, Ys
      }
      addMapping(ss) {
        return new ls(As(this.done, ss), As(this.undone, ss), this.prevTime, this.prevUserEvent)
      }
      pop(ss, ds, xs) {
        let fs = 0 == ss ? this.done : this.undone;
        if (0 == fs.length) return null;
        let Bs = fs[fs.length - 1],
          Gs = Bs.selectionsAfter[0] || (Bs.startSelection ? Bs.startSelection.map(Bs.changes.invertedDesc, 1) : ds.selection);
        if (xs && Bs.selectionsAfter.length) return ds.update({
          selection: Bs.selectionsAfter[Bs.selectionsAfter.length - 1],
          annotations: Os.of({
            side: ss,
            rest: Cs(fs),
            selection: Gs
          }),
          userEvent: 0 == ss ? "select.undo" : "select.redo",
          scrollIntoView: !0
        });
        if (Bs.changes) {
          let xs = 1 == fs.length ? Ts : fs.slice(0, fs.length - 1);
          return Bs.mapped && (xs = As(xs, Bs.mapped)), ds.update({
            changes: Bs.changes,
            selection: Bs.startSelection,
            effects: Bs.effects,
            annotations: Os.of({
              side: ss,
              rest: xs,
              selection: Gs
            }),
            filter: !1,
            userEvent: 0 == ss ? "undo" : "redo",
            scrollIntoView: !0
          })
        }
        return null
      }
    }
    ls.empty = new ls(Ts, Ts);
    const os = [{
      key: "Mod-z",
      run: Ss,
      preventDefault: !0
    }, {
      key: "Mod-y",
      mac: "Mod-Shift-z",
      run: bs,
      preventDefault: !0
    }, {
      linux: "Ctrl-Shift-z",
      run: bs,
      preventDefault: !0
    }, {
      key: "Mod-u",
      run: Ws,
      preventDefault: !0
    }, {
      key: "Alt-u",
      mac: "Mod-Shift-u",
      run: cs,
      preventDefault: !0
    }];

    function ms(ss, ds) {
      return Ys.j.create(ss.pL.map(ds), ss.mainIndex)
    }

    function Is(ss, ds) {
      return ss.update({
        selection: ds,
        scrollIntoView: !0,
        userEvent: "select"
      })
    }

    function Qs(ss, ds) {
      let {
        state: xs,
        dispatch: fs
      } = ss, Bs = ms(xs.selection, ds);
      return !Bs.eq(xs.selection, !0) && (fs(Is(xs, Bs)), !0)
    }

    function ks(ss, ds) {
      return Ys.j.cursor(ds ? ss.to : ss.from)
    }

    function Ps(ss, ds) {
      return Qs(ss, (xs => xs.empty ? ss.moveByChar(xs, ds) : ks(xs, ds)))
    }

    function ns(ss) {
      return ss.textDirectionAt(ss.state.selection.main.head) == Xs.f.LTR
    }
    const Ms = ss => Ps(ss, !ns(ss)),
      ts = ss => Ps(ss, ns(ss));

    function hs(ss, ds) {
      return Qs(ss, (xs => xs.empty ? ss.moveByGroup(xs, ds) : ks(xs, ds)))
    }
    "undefined" != typeof Intl && Intl.Segmenter;

    function Ds(ss, ds, xs) {
      if (ds.type.prop(xs)) return !0;
      let fs = ds.to - ds.from;
      return fs && (fs > 2 || /[^\s,.;:]/.test(ss.sliceDoc(ds.from, ds.to))) || ds.firstChild
    }

    function sj(ss, ds, xs) {
      let fs, Bs, Gs = (0, rs.pb)(ss).resolveInner(ds.head),
        Xs = xs ? Es.h.closedBy : Es.h.openedBy;
      for (let Ys = ds.head;;) {
        let ds = xs ? Gs.childAfter(Ys) : Gs.childBefore(Ys);
        if (!ds) break;
        Ds(ss, ds, Xs) ? Gs = ds : Ys = xs ? ds.to : ds.from
      }
      return Bs = Gs.type.prop(Xs) && (fs = xs ? (0, rs.cb)(ss, Gs.from, 1) : (0, rs.cb)(ss, Gs.to, -1)) && fs.matched ? xs ? fs.end.to : fs.end.from : xs ? Gs.to : Gs.from, Ys.j.cursor(Bs, xs ? -1 : 1)
    }

    function jj(ss, ds) {
      return Qs(ss, (xs => {
        if (!xs.empty) return ks(xs, ds);
        let fs = ss.moveVertically(xs, ds);
        return fs.head != xs.head ? fs : ss.moveToLineBoundary(xs, ds)
      }))
    }
    const dj = ss => jj(ss, !1),
      xj = ss => jj(ss, !0);

    function fj(ss) {
      let ds, xs = ss.scrollDOM.clientHeight < ss.scrollDOM.scrollHeight - 2,
        fs = 0,
        Bs = 0;
      if (xs) {
        for (let ds of ss.state.facet(Xs.j.scrollMargins)) {
          let xs = ds(ss);
          (null === xs || void 0 === xs ? void 0 : xs.top) && (fs = Math.max(null === xs || void 0 === xs ? void 0 : xs.top, fs)), (null === xs || void 0 === xs ? void 0 : xs.bottom) && (Bs = Math.max(null === xs || void 0 === xs ? void 0 : xs.bottom, Bs))
        }
        ds = ss.scrollDOM.clientHeight - fs - Bs
      } else ds = (ss.dom.ownerDocument.defaultView || window).innerHeight;
      return {
        marginTop: fs,
        marginBottom: Bs,
        selfScroll: xs,
        height: Math.max(ss.defaultLineHeight, ds - 5)
      }
    }

    function Jj(ss, ds) {
      let xs, fs = fj(ss),
        {
          state: Bs
        } = ss,
        Gs = ms(Bs.selection, (xs => xs.empty ? ss.moveVertically(xs, ds, fs.height) : ks(xs, ds)));
      if (Gs.eq(Bs.selection)) return !1;
      if (fs.selfScroll) {
        let ds = ss.coordsAtPos(Bs.selection.main.head),
          Ys = ss.scrollDOM.getBoundingClientRect(),
          rs = Ys.top + fs.marginTop,
          Es = Ys.bottom - fs.marginBottom;
        ds && ds.top > rs && ds.bottom < Es && (xs = Xs.j.scrollIntoView(Gs.main.head, {
          y: "start",
          yMargin: ds.top - rs
        }))
      }
      return ss.dispatch(Is(Bs, Gs), {
        effects: xs
      }), !0
    }
    const Bj = ss => Jj(ss, !1),
      Gj = ss => Jj(ss, !0);

    function Yj(ss, ds, xs) {
      let fs = ss.lineBlockAt(ds.head),
        Bs = ss.moveToLineBoundary(ds, xs);
      if (Bs.head == ds.head && Bs.head != (xs ? fs.to : fs.from) && (Bs = ss.moveToLineBoundary(ds, xs, !1)), !xs && Bs.head == fs.from && fs.length) {
        let xs = /^\s*/.exec(ss.state.sliceDoc(fs.from, Math.min(fs.from + 100, fs.to)))[0].length;
        xs && ds.head != fs.from + xs && (Bs = Ys.j.cursor(fs.from + xs))
      }
      return Bs
    }

    function Xj(ss, ds, xs) {
      let fs = !1,
        Bs = ms(ss.selection, (ds => {
          let Bs = (0, rs.cb)(ss, ds.head, -1) || (0, rs.cb)(ss, ds.head, 1) || ds.head > 0 && (0, rs.cb)(ss, ds.head - 1, 1) || ds.head < ss.doc.length && (0, rs.cb)(ss, ds.head + 1, -1);
          if (!Bs || !Bs.end) return ds;
          fs = !0;
          let Gs = Bs.start.from == ds.head ? Bs.end.to : Bs.end.from;
          return xs ? Ys.j.range(ds.anchor, Gs) : Ys.j.cursor(Gs)
        }));
      return !!fs && (ds(Is(ss, Bs)), !0)
    }

    function rj(ss, ds) {
      let xs = ms(ss.state.selection, (ss => {
        let xs = ds(ss);
        return Ys.j.range(ss.anchor, xs.head, xs.goalColumn, xs.bidiLevel || void 0, xs.assoc)
      }));
      return !xs.eq(ss.state.selection) && (ss.dispatch(Is(ss.state, xs)), !0)
    }

    function Ej(ss, ds) {
      return rj(ss, (xs => ss.moveByChar(xs, ds)))
    }
    const qj = ss => Ej(ss, !ns(ss)),
      Nj = ss => Ej(ss, ns(ss));

    function Kj(ss, ds) {
      return rj(ss, (xs => ss.moveByGroup(xs, ds)))
    }

    function wj(ss, ds) {
      return rj(ss, (xs => ss.moveVertically(xs, ds)))
    }
    const Lj = ss => wj(ss, !1),
      Vj = ss => wj(ss, !0);

    function Fj(ss, ds) {
      return rj(ss, (xs => ss.moveVertically(xs, ds, fj(ss).height)))
    }
    const ij = ss => Fj(ss, !1),
      Oj = ss => Fj(ss, !0),
      pj = ss => {
        let {
          state: ds,
          dispatch: xs
        } = ss;
        return xs(Is(ds, {
          anchor: 0
        })), !0
      },
      uj = ss => {
        let {
          state: ds,
          dispatch: xs
        } = ss;
        return xs(Is(ds, {
          anchor: ds.doc.length
        })), !0
      },
      gj = ss => {
        let {
          state: ds,
          dispatch: xs
        } = ss;
        return xs(Is(ds, {
          anchor: ds.selection.main.anchor,
          head: 0
        })), !0
      },
      ej = ss => {
        let {
          state: ds,
          dispatch: xs
        } = ss;
        return xs(Is(ds, {
          anchor: ds.selection.main.anchor,
          head: ds.doc.length
        })), !0
      };

    function Rj(ss, ds) {
      let {
        state: xs
      } = ss, fs = xs.selection, Bs = xs.selection.pL.slice();
      for (let Gs of xs.selection.pL) {
        let fs = xs.doc.lineAt(Gs.head);
        if (ds ? fs.to < ss.state.doc.length : fs.from > 0)
          for (let xs = Gs;;) {
            let Gs = ss.moveVertically(xs, ds);
            if (Gs.head < fs.from || Gs.head > fs.to) {
              Bs.some((ss => ss.head == Gs.head)) || Bs.push(Gs);
              break
            }
            if (Gs.head == xs.head) break;
            xs = Gs
          }
      }
      return Bs.length != fs.pL.length && (ss.dispatch(Is(xs, Ys.j.create(Bs, Bs.length - 1))), !0)
    }

    function Sj(ss, ds) {
      if (ss.state.readOnly) return !1;
      let xs = "delete.selection",
        {
          state: fs
        } = ss,
        Bs = fs.changeByRange((fs => {
          let {
            from: Bs,
            to: Gs
          } = fs;
          if (Bs == Gs) {
            let Ys = ds(fs);
            Ys < Bs ? (xs = "delete.backward", Ys = bj(ss, Ys, !1)) : Ys > Bs && (xs = "delete.forward", Ys = bj(ss, Ys, !0)), Bs = Math.min(Bs, Ys), Gs = Math.max(Gs, Ys)
          } else Bs = bj(ss, Bs, !1), Gs = bj(ss, Gs, !0);
          return Bs == Gs ? {
            range: fs
          } : {
            changes: {
              from: Bs,
              to: Gs
            },
            range: Ys.j.cursor(Bs, Bs < fs.head ? -1 : 1)
          }
        }));
      return !Bs.changes.empty && (ss.dispatch(fs.update(Bs, {
        scrollIntoView: !0,
        userEvent: xs,
        effects: "delete.selection" == xs ? Xs.j.announce.of(fs.phrase("Selection deleted")) : void 0
      })), !0)
    }

    function bj(ss, ds, xs) {
      if (ss instanceof Xs.j)
        for (let fs of ss.state.facet(Xs.j.atomicRanges).map((ds => ds(ss)))) fs.between(ds, ds, ((ss, fs) => {
          ss < ds && fs > ds && (ds = xs ? fs : ss)
        }));
      return ds
    }
    const Wj = (ss, ds, xs) => Sj(ss, (fs => {
        let Bs, Gs, Xs = fs.from,
          {
            state: Es
          } = ss,
          qs = Es.doc.lineAt(Xs);
        if (xs && !ds && Xs > qs.from && Xs < qs.from + 200 && !/[^ \t]/.test(Bs = qs.text.slice(0, Xs - qs.from))) {
          if ("\t" == Bs[Bs.length - 1]) return Xs - 1;
          let ss = (0, Ys.U)(Bs, Es.tabSize) % (0, rs.Q)(Es) || (0, rs.Q)(Es);
          for (let ds = 0; ds < ss && " " == Bs[Bs.length - 1 - ds]; ds++) Xs--;
          Gs = Xs
        } else Gs = (0, Ys.W)(qs.text, Xs - qs.from, ds, ds) + qs.from, Gs == Xs && qs.number != (ds ? Es.doc.lines : 1) ? Gs += ds ? 1 : -1 : !ds && /[\ufe00-\ufe0f]/.test(qs.text.slice(Gs - qs.from, Xs - qs.from)) && (Gs = (0, Ys.W)(qs.text, Gs - qs.from, !1, !1) + qs.from);
        return Gs
      })),
      cj = ss => Wj(ss, !1, !0),
      Hj = ss => Wj(ss, !0, !1),
      vj = (ss, ds) => Sj(ss, (xs => {
        let fs = xs.head,
          {
            state: Bs
          } = ss,
          Gs = Bs.doc.lineAt(fs),
          Xs = Bs.charCategorizer(fs);
        for (let ss = null;;) {
          if (fs == (ds ? Gs.to : Gs.from)) {
            fs == xs.head && Gs.number != (ds ? Bs.doc.lines : 1) && (fs += ds ? 1 : -1);
            break
          }
          let rs = (0, Ys.W)(Gs.text, fs - Gs.from, ds) + Gs.from,
            Es = Gs.text.slice(Math.min(fs, rs) - Gs.from, Math.max(fs, rs) - Gs.from),
            qs = Xs(Es);
          if (null != ss && qs != ss) break;
          " " == Es && fs == xs.head || (ss = qs), fs = rs
        }
        return fs
      })),
      Uj = ss => vj(ss, !1);

    function Tj(ss) {
      let ds = [],
        xs = -1;
      for (let fs of ss.selection.pL) {
        let Bs = ss.doc.lineAt(fs.from),
          Gs = ss.doc.lineAt(fs.to);
        if (fs.empty || fs.to != Gs.from || (Gs = ss.doc.lineAt(fs.to - 1)), xs >= Bs.number) {
          let ss = ds[ds.length - 1];
          ss.to = Gs.to, ss.pL.push(fs)
        } else ds.push({
          from: Bs.from,
          to: Gs.to,
          pL: [fs]
        });
        xs = Gs.number + 1
      }
      return ds
    }

    function yj(ss, ds, xs) {
      if (ss.readOnly) return !1;
      let fs = [],
        Bs = [];
      for (let Gs of Tj(ss)) {
        if (xs ? Gs.to == ss.doc.length : 0 == Gs.from) continue;
        let ds = ss.doc.lineAt(xs ? Gs.to + 1 : Gs.from - 1),
          Xs = ds.length + 1;
        if (xs) {
          fs.push({
            from: Gs.to,
            to: ds.to
          }, {
            from: Gs.from,
            insert: ds.text + ss.lineBreak
          });
          for (let ds of Gs.pL) Bs.push(Ys.j.range(Math.min(ss.doc.length, ds.anchor + Xs), Math.min(ss.doc.length, ds.head + Xs)))
        } else {
          fs.push({
            from: ds.from,
            to: Gs.from
          }, {
            from: Gs.to,
            insert: ss.lineBreak + ds.text
          });
          for (let ss of Gs.pL) Bs.push(Ys.j.range(ss.anchor - Xs, ss.head - Xs))
        }
      }
      return !!fs.length && (ds(ss.update({
        changes: fs,
        scrollIntoView: !0,
        selection: Ys.j.create(Bs, ss.selection.mainIndex),
        userEvent: "move.line"
      })), !0)
    }

    function Zj(ss, ds, xs) {
      if (ss.readOnly) return !1;
      let fs = [];
      for (let Gs of Tj(ss)) xs ? fs.push({
        from: Gs.from,
        insert: ss.doc.slice(Gs.from, Gs.to) + ss.lineBreak
      }) : fs.push({
        from: Gs.to,
        insert: ss.lineBreak + ss.doc.slice(Gs.from, Gs.to)
      });
      let Bs = ss.changes(fs);
      return ds(ss.update({
        changes: Bs,
        selection: ss.selection.map(Bs, xs ? 1 : -1),
        scrollIntoView: !0,
        userEvent: "input.copyline"
      })), !0
    }
    const Cj = Aj(!1);

    function Aj(ss) {
      return ds => {
        let {
          state: xs,
          dispatch: fs
        } = ds;
        if (xs.readOnly) return !1;
        let Bs = xs.changeByRange((ds => {
          let {
            from: fs,
            to: Bs
          } = ds, Gs = xs.doc.lineAt(fs), Xs = !ss && fs == Bs && function(ss, ds) {
            if (/\(\)|\[\]|\{\}/.test(ss.sliceDoc(ds - 1, ds + 1))) return {
              from: ds,
              to: ds
            };
            let xs, fs = (0, rs.pb)(ss).resolveInner(ds),
              Bs = fs.childBefore(ds),
              Gs = fs.childAfter(ds);
            return Bs && Gs && Bs.to <= ds && Gs.from >= ds && (xs = Bs.type.prop(Es.h.closedBy)) && xs.indexOf(Gs.name) > -1 && ss.doc.lineAt(Bs.to).from == ss.doc.lineAt(Gs.from).from && !/\S/.test(ss.sliceDoc(Bs.to, Gs.from)) ? {
              from: Bs.to,
              to: Gs.from
            } : null
          }(xs, fs);
          ss && (fs = Bs = (Bs <= Gs.to ? Gs : xs.doc.lineAt(Bs)).to);
          let qs = new rs.g(xs, {
              simulateBreak: fs,
              simulateDoubleBreak: !!Xs
            }),
            Ns = (0, rs.T)(qs, fs);
          for (null == Ns && (Ns = (0, Ys.U)(/^\s*/.exec(xs.doc.lineAt(fs).text)[0], xs.tabSize)); Bs < Gs.to && /\s/.test(Gs.text[Bs - Gs.from]);) Bs++;
          Xs ? ({
            from: fs,
            to: Bs
          } = Xs) : fs > Gs.from && fs < Gs.from + 100 && !/\S/.test(Gs.text.slice(0, fs)) && (fs = Gs.from);
          let Ks = ["", (0, rs._)(xs, Ns)];
          return Xs && Ks.push((0, rs._)(xs, qs.lineIndent(Gs.from, -1))), {
            changes: {
              from: fs,
              to: Bs,
              insert: Ys.H.of(Ks)
            },
            range: Ys.j.cursor(fs + 1 + Ks[1].length)
          }
        }));
        return fs(xs.update(Bs, {
          scrollIntoView: !0,
          userEvent: "input"
        })), !0
      }
    }

    function zj(ss, ds) {
      let xs = -1;
      return ss.changeByRange((fs => {
        let Bs = [];
        for (let Ys = fs.from; Ys <= fs.to;) {
          let Gs = ss.doc.lineAt(Ys);
          Gs.number > xs && (fs.empty || fs.to > Gs.from) && (ds(Gs, Bs, fs), xs = Gs.number), Ys = Gs.to + 1
        }
        let Gs = ss.changes(Bs);
        return {
          changes: Bs,
          range: Ys.j.range(Gs.mapPos(fs.anchor, 1), Gs.mapPos(fs.head, 1))
        }
      }))
    }
    const aj = ss => {
        let {
          state: ds,
          dispatch: xs
        } = ss;
        return !ds.readOnly && (xs(ds.update(zj(ds, ((ss, xs) => {
          xs.push({
            from: ss.from,
            insert: ds.facet(rs.ab)
          })
        })), {
          userEvent: "input.indent"
        })), !0)
      },
      lj = ss => {
        let {
          state: ds,
          dispatch: xs
        } = ss;
        return !ds.readOnly && (xs(ds.update(zj(ds, ((ss, xs) => {
          let fs = /^\s*/.exec(ss.text)[0];
          if (!fs) return;
          let Bs = (0, Ys.U)(fs, ds.tabSize),
            Gs = 0,
            Xs = (0, rs._)(ds, Math.max(0, Bs - (0, rs.Q)(ds)));
          for (; Gs < fs.length && Gs < Xs.length && fs.charCodeAt(Gs) == Xs.charCodeAt(Gs);) Gs++;
          xs.push({
            from: ss.from + Gs,
            to: ss.from + fs.length,
            insert: Xs.slice(Gs)
          })
        })), {
          userEvent: "delete.dedent"
        })), !0)
      },
      oj = [{
        key: "Alt-ArrowLeft",
        mac: "Ctrl-ArrowLeft",
        run: ss => Qs(ss, (ds => sj(ss.state, ds, !ns(ss)))),
        shift: ss => rj(ss, (ds => sj(ss.state, ds, !ns(ss))))
      }, {
        key: "Alt-ArrowRight",
        mac: "Ctrl-ArrowRight",
        run: ss => Qs(ss, (ds => sj(ss.state, ds, ns(ss)))),
        shift: ss => rj(ss, (ds => sj(ss.state, ds, ns(ss))))
      }, {
        key: "Alt-ArrowUp",
        run: ss => {
          let {
            state: ds,
            dispatch: xs
          } = ss;
          return yj(ds, xs, !1)
        }
      }, {
        key: "Shift-Alt-ArrowUp",
        run: ss => {
          let {
            state: ds,
            dispatch: xs
          } = ss;
          return Zj(ds, xs, !1)
        }
      }, {
        key: "Alt-ArrowDown",
        run: ss => {
          let {
            state: ds,
            dispatch: xs
          } = ss;
          return yj(ds, xs, !0)
        }
      }, {
        key: "Shift-Alt-ArrowDown",
        run: ss => {
          let {
            state: ds,
            dispatch: xs
          } = ss;
          return Zj(ds, xs, !0)
        }
      }, {
        key: "Mod-Alt-ArrowUp",
        run: ss => Rj(ss, !1)
      }, {
        key: "Mod-Alt-ArrowDown",
        run: ss => Rj(ss, !0)
      }, {
        key: "Escape",
        run: ss => {
          let {
            state: ds,
            dispatch: xs
          } = ss, fs = ds.selection, Bs = null;
          return fs.pL.length > 1 ? Bs = Ys.j.create([fs.main]) : fs.main.empty || (Bs = Ys.j.create([Ys.j.cursor(fs.main.head)])), !!Bs && (xs(Is(ds, Bs)), !0)
        }
      }, {
        key: "Mod-Enter",
        run: Aj(!0)
      }, {
        key: "Alt-l",
        mac: "Ctrl-l",
        run: ss => {
          let {
            state: ds,
            dispatch: xs
          } = ss, fs = Tj(ds).map((ss => {
            let {
              from: xs,
              to: fs
            } = ss;
            return Ys.j.range(xs, Math.min(fs + 1, ds.doc.length))
          }));
          return xs(ds.update({
            selection: Ys.j.create(fs),
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Mod-i",
        run: ss => {
          let {
            state: ds,
            dispatch: xs
          } = ss, fs = ms(ds.selection, (ss => {
            let xs = (0, rs.pb)(ds),
              fs = xs.resolveStack(ss.from, 1);
            if (ss.empty) {
              let ds = xs.resolveStack(ss.from, -1);
              ds.node.from >= fs.node.from && ds.node.to <= fs.node.to && (fs = ds)
            }
            for (let ds = fs; ds; ds = ds.next) {
              let {
                node: xs
              } = ds;
              if ((xs.from < ss.from && xs.to >= ss.to || xs.to > ss.to && xs.from <= ss.from) && ds.next) return Ys.j.range(xs.to, xs.from)
            }
            return ss
          }));
          return !fs.eq(ds.selection) && (xs(Is(ds, fs)), !0)
        },
        preventDefault: !0
      }, {
        key: "Mod-[",
        run: lj
      }, {
        key: "Mod-]",
        run: aj
      }, {
        key: "Mod-Alt-\\",
        run: ss => {
          let {
            state: ds,
            dispatch: xs
          } = ss;
          if (ds.readOnly) return !1;
          let fs = Object.create(null),
            Bs = new rs.g(ds, {
              overrideIndentation: ss => {
                let ds = fs[ss];
                return null == ds ? -1 : ds
              }
            }),
            Gs = zj(ds, ((ss, xs, Gs) => {
              let Ys = (0, rs.T)(Bs, ss.from);
              if (null == Ys) return;
              /\S/.test(ss.text) || (Ys = 0);
              let Xs = /^\s*/.exec(ss.text)[0],
                Es = (0, rs._)(ds, Ys);
              (Xs != Es || Gs.from < ss.from + Xs.length) && (fs[ss.from] = Ys, xs.push({
                from: ss.from,
                to: ss.from + Xs.length,
                insert: Es
              }))
            }));
          return Gs.changes.empty || xs(ds.update(Gs, {
            userEvent: "indent"
          })), !0
        }
      }, {
        key: "Shift-Mod-k",
        run: ss => {
          if (ss.state.readOnly) return !1;
          let {
            state: ds
          } = ss, xs = ds.changes(Tj(ds).map((ss => {
            let {
              from: xs,
              to: fs
            } = ss;
            return xs > 0 ? xs-- : fs < ds.doc.length && fs++, {
              from: xs,
              to: fs
            }
          }))), fs = ms(ds.selection, (ds => {
            let xs;
            if (ss.lineWrapping) {
              let fs = ss.lineBlockAt(ds.head),
                Bs = ss.coordsAtPos(ds.head, ds.assoc || 1);
              Bs && (xs = fs.bottom + ss.documentTop - Bs.bottom + ss.defaultLineHeight / 2)
            }
            return ss.moveVertically(ds, !0, xs)
          })).map(xs);
          return ss.dispatch({
            changes: xs,
            selection: fs,
            scrollIntoView: !0,
            userEvent: "delete.line"
          }), !0
        }
      }, {
        key: "Shift-Mod-\\",
        run: ss => {
          let {
            state: ds,
            dispatch: xs
          } = ss;
          return Xj(ds, xs, !1)
        }
      }, {
        key: "Mod-/",
        run: ss => {
          let {
            state: ds
          } = ss, xs = ds.doc.lineAt(ds.selection.main.from), fs = Ls(ss.state, xs.from);
          return fs.line ? Ns(ss) : !!fs.block && ws(ss)
        }
      }, {
        key: "Alt-A",
        run: Ks
      }, {
        key: "Ctrl-m",
        mac: "Shift-Alt-m",
        run: ss => (ss.setTabFocusMode(), !0)
      }].concat([{
        key: "ArrowLeft",
        run: Ms,
        shift: qj,
        preventDefault: !0
      }, {
        key: "Mod-ArrowLeft",
        mac: "Alt-ArrowLeft",
        run: ss => hs(ss, !ns(ss)),
        shift: ss => Kj(ss, !ns(ss)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowLeft",
        run: ss => Qs(ss, (ds => Yj(ss, ds, !ns(ss)))),
        shift: ss => rj(ss, (ds => Yj(ss, ds, !ns(ss)))),
        preventDefault: !0
      }, {
        key: "ArrowRight",
        run: ts,
        shift: Nj,
        preventDefault: !0
      }, {
        key: "Mod-ArrowRight",
        mac: "Alt-ArrowRight",
        run: ss => hs(ss, ns(ss)),
        shift: ss => Kj(ss, ns(ss)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowRight",
        run: ss => Qs(ss, (ds => Yj(ss, ds, ns(ss)))),
        shift: ss => rj(ss, (ds => Yj(ss, ds, ns(ss)))),
        preventDefault: !0
      }, {
        key: "ArrowUp",
        run: dj,
        shift: Lj,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowUp",
        run: pj,
        shift: gj
      }, {
        mac: "Ctrl-ArrowUp",
        run: Bj,
        shift: ij
      }, {
        key: "ArrowDown",
        run: xj,
        shift: Vj,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowDown",
        run: uj,
        shift: ej
      }, {
        mac: "Ctrl-ArrowDown",
        run: Gj,
        shift: Oj
      }, {
        key: "PageUp",
        run: Bj,
        shift: ij
      }, {
        key: "PageDown",
        run: Gj,
        shift: Oj
      }, {
        key: "Home",
        run: ss => Qs(ss, (ds => Yj(ss, ds, !1))),
        shift: ss => rj(ss, (ds => Yj(ss, ds, !1))),
        preventDefault: !0
      }, {
        key: "Mod-Home",
        run: pj,
        shift: gj
      }, {
        key: "End",
        run: ss => Qs(ss, (ds => Yj(ss, ds, !0))),
        shift: ss => rj(ss, (ds => Yj(ss, ds, !0))),
        preventDefault: !0
      }, {
        key: "Mod-End",
        run: uj,
        shift: ej
      }, {
        key: "Enter",
        run: Cj,
        shift: Cj
      }, {
        key: "Mod-a",
        run: ss => {
          let {
            state: ds,
            dispatch: xs
          } = ss;
          return xs(ds.update({
            selection: {
              anchor: 0,
              head: ds.doc.length
            },
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Backspace",
        run: cj,
        shift: cj,
        preventDefault: !0
      }, {
        key: "Delete",
        run: Hj,
        preventDefault: !0
      }, {
        key: "Mod-Backspace",
        mac: "Alt-Backspace",
        run: Uj,
        preventDefault: !0
      }, {
        key: "Mod-Delete",
        mac: "Alt-Delete",
        run: ss => vj(ss, !0),
        preventDefault: !0
      }, {
        mac: "Mod-Backspace",
        run: ss => Sj(ss, (ds => {
          let xs = ss.moveToLineBoundary(ds, !1).head;
          return ds.head > xs ? xs : Math.max(0, ds.head - 1)
        })),
        preventDefault: !0
      }, {
        mac: "Mod-Delete",
        run: ss => Sj(ss, (ds => {
          let xs = ss.moveToLineBoundary(ds, !0).head;
          return ds.head < xs ? xs : Math.min(ss.state.doc.length, ds.head + 1)
        })),
        preventDefault: !0
      }].concat([{
        key: "Ctrl-b",
        run: Ms,
        shift: qj,
        preventDefault: !0
      }, {
        key: "Ctrl-f",
        run: ts,
        shift: Nj
      }, {
        key: "Ctrl-p",
        run: dj,
        shift: Lj
      }, {
        key: "Ctrl-n",
        run: xj,
        shift: Vj
      }, {
        key: "Ctrl-a",
        run: ss => Qs(ss, (ds => Ys.j.cursor(ss.lineBlockAt(ds.head).from, 1))),
        shift: ss => rj(ss, (ds => Ys.j.cursor(ss.lineBlockAt(ds.head).from)))
      }, {
        key: "Ctrl-e",
        run: ss => Qs(ss, (ds => Ys.j.cursor(ss.lineBlockAt(ds.head).to, -1))),
        shift: ss => rj(ss, (ds => Ys.j.cursor(ss.lineBlockAt(ds.head).to)))
      }, {
        key: "Ctrl-d",
        run: Hj
      }, {
        key: "Ctrl-h",
        run: cj
      }, {
        key: "Ctrl-k",
        run: ss => Sj(ss, (ds => {
          let xs = ss.lineBlockAt(ds.head).to;
          return ds.head < xs ? xs : Math.min(ss.state.doc.length, ds.head + 1)
        }))
      }, {
        key: "Ctrl-Alt-h",
        run: Uj
      }, {
        key: "Ctrl-o",
        run: ss => {
          let {
            state: ds,
            dispatch: xs
          } = ss;
          if (ds.readOnly) return !1;
          let fs = ds.changeByRange((ss => ({
            changes: {
              from: ss.from,
              to: ss.to,
              insert: Ys.H.of(["", ""])
            },
            range: Ys.j.cursor(ss.from)
          })));
          return xs(ds.update(fs, {
            scrollIntoView: !0,
            userEvent: "input"
          })), !0
        }
      }, {
        key: "Ctrl-t",
        run: ss => {
          let {
            state: ds,
            dispatch: xs
          } = ss;
          if (ds.readOnly) return !1;
          let fs = ds.changeByRange((ss => {
            if (!ss.empty || 0 == ss.from || ss.from == ds.doc.length) return {
              range: ss
            };
            let xs = ss.from,
              fs = ds.doc.lineAt(xs),
              Bs = xs == fs.from ? xs - 1 : (0, Ys.W)(fs.text, xs - fs.from, !1) + fs.from,
              Gs = xs == fs.to ? xs + 1 : (0, Ys.W)(fs.text, xs - fs.from, !0) + fs.from;
            return {
              changes: {
                from: Bs,
                to: Gs,
                insert: ds.doc.slice(xs, Gs).append(ds.doc.slice(Bs, xs))
              },
              range: Ys.j.cursor(Gs)
            }
          }));
          return !fs.changes.empty && (xs(ds.update(fs, {
            scrollIntoView: !0,
            userEvent: "move.character"
          })), !0)
        }
      }, {
        key: "Ctrl-v",
        run: Gj
      }].map((ss => ({
        mac: ss.key,
        run: ss.run,
        shift: ss.shift
      }))))),
      mj = {
        key: "Tab",
        run: aj,
        shift: lj
      };
    var Ij = xs(56110),
      Qj = xs(56058),
      kj = xs(56118),
      Pj = function(ss) {
        void 0 === ss && (ss = {});
        var {
          crosshairCursor: ds = !1
        } = ss, xs = [];
        !1 !== ss.closeBracketsKeymap && (xs = xs.concat(Qj.f)), !1 !== ss.defaultKeymap && (xs = xs.concat(oj)), !1 !== ss.searchKeymap && (xs = xs.concat(Ij.h)), !1 !== ss.historyKeymap && (xs = xs.concat(os)), !1 !== ss.foldKeymap && (xs = xs.concat(rs.K)), !1 !== ss.completionKeymap && (xs = xs.concat(Qj.n)), !1 !== ss.lintKeymap && (xs = xs.concat(kj.b));
        var fs = [];
        return !1 !== ss.lineNumbers && fs.push((0, Xs.O)()), !1 !== ss.highlightActiveLineGutter && fs.push((0, Xs.A)()), !1 !== ss.highlightSpecialChars && fs.push((0, Xs.D)()), !1 !== ss.history && fs.push(function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return [es, gs.of(ss), Xs.j.domEventHandlers({
            beforeinput(ss, ds) {
              let xs = "historyUndo" == ss.inputType ? Ss : "historyRedo" == ss.inputType ? bs : null;
              return !!xs && (ss.preventDefault(), xs(ds))
            }
          })]
        }()), !1 !== ss.foldGutter && fs.push((0, rs.C)()), !1 !== ss.drawSelection && fs.push((0, Xs.r)()), !1 !== ss.dropCursor && fs.push((0, Xs.t)()), !1 !== ss.allowMultipleSelections && fs.push(Ys.n.allowMultipleSelections.of(!0)), !1 !== ss.indentOnInput && fs.push((0, rs.X)()), !1 !== ss.syntaxHighlighting && fs.push((0, rs.jb)(rs.r, {
          fallback: !0
        })), !1 !== ss.bracketMatching && fs.push((0, rs.m)()), !1 !== ss.closeBrackets && fs.push((0, Qj.i)()), !1 !== ss.autocompletion && fs.push((0, Qj.c)()), !1 !== ss.rectangularSelection && fs.push((0, Xs.X)()), !1 !== ds && fs.push((0, Xs.q)()), !1 !== ss.highlightActiveLine && fs.push((0, Xs.B)()), !1 !== ss.highlightSelectionMatches && fs.push((0, Ij.f)()), ss.tabSize && "number" === typeof ss.tabSize && fs.push(rs.ab.of(" ".repeat(ss.tabSize))), fs.concat([Xs.K.of(xs.flat())]).filter(Boolean)
      },
      nj = xs(56097);
    const Mj = "#e5c07b",
      tj = "#e06c75",
      hj = "#56b6c2",
      Dj = "#ffffff",
      sd = "#abb2bf",
      jd = "#7d8799",
      dd = "#61afef",
      xd = "#98c379",
      fd = "#d19a66",
      Jd = "#c678dd",
      Bd = "#21252b",
      Gd = "#2c313a",
      Yd = "#282c34",
      Xd = "#353a42",
      rd = "#3E4451",
      Ed = "#528bff",
      qd = Xs.j.theme({
        "&": {
          color: sd,
          backgroundColor: Yd
        },
        ".cm-content": {
          caretColor: Ed
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: Ed
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: rd
        },
        ".cm-panels": {
          backgroundColor: Bd,
          color: sd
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
          backgroundColor: Yd,
          color: jd,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: Gd
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#ddd"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: Xd
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: Xd,
          borderBottomColor: Xd
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: Gd,
            color: sd
          }
        }
      }, {
        dark: !0
      }),
      Nd = rs.d.define([{
        tag: nj.o.keyword,
        color: Jd
      }, {
        tag: [nj.o.name, nj.o.deleted, nj.o.character, nj.o.propertyName, nj.o.macroName],
        color: tj
      }, {
        tag: [nj.o.function(nj.o.variableName), nj.o.labelName],
        color: dd
      }, {
        tag: [nj.o.color, nj.o.constant(nj.o.name), nj.o.standard(nj.o.name)],
        color: fd
      }, {
        tag: [nj.o.definition(nj.o.name), nj.o.separator],
        color: sd
      }, {
        tag: [nj.o.typeName, nj.o.className, nj.o.number, nj.o.changed, nj.o.annotation, nj.o.modifier, nj.o.self, nj.o.namespace],
        color: Mj
      }, {
        tag: [nj.o.operator, nj.o.operatorKeyword, nj.o.url, nj.o.escape, nj.o.regexp, nj.o.link, nj.o.special(nj.o.string)],
        color: hj
      }, {
        tag: [nj.o.meta, nj.o.comment],
        color: jd
      }, {
        tag: nj.o.strong,
        fontWeight: "bold"
      }, {
        tag: nj.o.emphasis,
        fontStyle: "italic"
      }, {
        tag: nj.o.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: nj.o.link,
        color: jd,
        textDecoration: "underline"
      }, {
        tag: nj.o.heading,
        fontWeight: "bold",
        color: tj
      }, {
        tag: [nj.o.atom, nj.o.bool, nj.o.special(nj.o.variableName)],
        color: fd
      }, {
        tag: [nj.o.processingInstruction, nj.o.string, nj.o.inserted],
        color: xd
      }, {
        tag: nj.o.invalid,
        color: Dj
      }]),
      Kd = [qd, (0, rs.jb)(Nd)];
    var wd = Xs.j.theme({
      "&": {
        backgroundColor: "#fff"
      }
    }, {
      dark: !1
    });
    class Ld {
      constructor(ss, ds) {
        this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = ds, this.timeoutMS = ds, this.callbacks.push(ss)
      }
      zE() {
        if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
          this.isTimeExhausted = !0;
          var ss = this.callbacks.slice();
          this.callbacks.length = 0, ss.forEach((ss => {
            try {
              ss()
            } catch (ds) {
              console.error("TimeoutLatch callback error:", ds)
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
    class Vd {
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
            ss.zE(), ss.isDone && this.remove(ss)
          }))
        }), 1))
      }
      stop() {
        null !== this.interval && (clearInterval(this.interval), this.interval = null)
      }
    }
    var Fd = null,
      Od = Ys.d.define(),
      pd = [];

    function ud(ss) {
      var {
        value: ds,
        selection: xs,
        onChange: fs,
        onStatistics: Bs,
        onCreateEditor: rs,
        onUpdate: Es,
        extensions: qs = pd,
        autoFocus: Ns,
        theme: Ks = "light",
        height: ws = null,
        minHeight: Ls = null,
        maxHeight: Vs = null,
        width: Fs = null,
        minWidth: is = null,
        maxWidth: Os = null,
        placeholder: ps = "",
        editable: us = !0,
        readOnly: gs = !1,
        indentWithTab: es = !0,
        basicSetup: Rs = !0,
        root: Ss,
        initialState: bs
      } = ss, [Ws, cs] = (0, Gs.useState)(), [Hs, vs] = (0, Gs.useState)(), [Us, Ts] = (0, Gs.useState)(), ys = (0, Gs.useState)((() => ({
        current: null
      })))[0], Zs = (0, Gs.useState)((() => ({
        current: null
      })))[0], Cs = Xs.j.theme({
        "&": {
          height: ws,
          minHeight: Ls,
          maxHeight: Vs,
          width: Fs,
          minWidth: is,
          maxWidth: Os
        },
        "& .cm-scroller": {
          height: "100% !important"
        }
      }), As = Xs.j.updateListener.of((ss => {
        if (ss.docChanged && "function" === typeof fs && !ss.transactions.some((ss => ss.annotation(Od)))) {
          ys.current ? ys.current.reset() : (ys.current = new Ld((() => {
            if (Zs.current) {
              var ss = Zs.current;
              Zs.current = null, ss()
            }
            ys.current = null
          }), 200), ("undefined" === typeof window ? new Vd : (Fd || (Fd = new Vd), Fd)).add(ys.current));
          var ds = ss.state.doc.toString();
          fs(ds, ss)
        }
        Bs && Bs((ss => ({
          line: ss.state.doc.lineAt(ss.state.selection.main.from),
          lineCount: ss.state.doc.lines,
          lineBreak: ss.state.lineBreak,
          length: ss.state.doc.length,
          readOnly: ss.state.readOnly,
          tabSize: ss.state.tabSize,
          selection: ss.state.selection,
          selectionAsSingle: ss.state.selection.asSingle().main,
          pL: ss.state.selection.pL,
          selectionCode: ss.state.sliceDoc(ss.state.selection.main.from, ss.state.selection.main.to),
          selections: ss.state.selection.pL.map((ds => ss.state.sliceDoc(ds.from, ds.to))),
          selectedText: ss.state.selection.pL.some((ss => !ss.empty))
        }))(ss))
      })), zs = function(ss) {
        void 0 === ss && (ss = {});
        var {
          indentWithTab: ds = !0,
          editable: xs = !0,
          readOnly: fs = !1,
          theme: Bs = "light",
          placeholder: Gs = "",
          basicSetup: rs = !0
        } = ss, Es = [];
        switch (ds && Es.unshift(Xs.K.of([mj])), rs && ("boolean" === typeof rs ? Es.unshift(Pj()) : Es.unshift(Pj(rs))), Gs && Es.unshift((0, Xs.U)(Gs)), Bs) {
          case "light":
            Es.push(wd);
            break;
          case "dark":
            Es.push(Kd);
            break;
          case "none":
            break;
          default:
            Es.push(Bs)
        }
        return !1 === xs && Es.push(Xs.j.editable.of(!1)), fs && Es.push(Ys.n.readOnly.of(!0)), [...Es]
      }({
        theme: Ks,
        editable: us,
        readOnly: gs,
        placeholder: ps,
        indentWithTab: es,
        basicSetup: Rs
      }), as = [As, Cs, ...zs];
      return Es && "function" === typeof Es && as.push(Xs.j.updateListener.of(Es)), as = as.concat(qs), (0, Gs.useLayoutEffect)((() => {
        if (Ws && !Us) {
          var ss = {
              doc: ds,
              selection: xs,
              extensions: as
            },
            fs = bs ? Ys.n.fromJSON(bs.json, ss, bs.fields) : Ys.n.create(ss);
          if (Ts(fs), !Hs) {
            var Bs = new Xs.j({
              state: fs,
              parent: Ws,
              root: Ss
            });
            vs(Bs), rs && rs(Bs, fs)
          }
        }
        return () => {
          Hs && (Ts(void 0), vs(void 0))
        }
      }), [Ws, Us]), (0, Gs.useEffect)((() => {
        ss.container && cs(ss.container)
      }), [ss.container]), (0, Gs.useEffect)((() => () => {
        Hs && (Hs.destroy(), vs(void 0)), ys.current && (ys.current.cancel(), ys.current = null)
      }), [Hs]), (0, Gs.useEffect)((() => {
        Ns && Hs && Hs.focus()
      }), [Ns, Hs]), (0, Gs.useEffect)((() => {
        Hs && Hs.dispatch({
          effects: Ys.F.reconfigure.of(as)
        })
      }), [Ks, qs, ws, Ls, Vs, Fs, is, Os, ps, us, gs, es, Rs, fs, Es]), (0, Gs.useEffect)((() => {
        if (void 0 !== ds) {
          var ss = Hs ? Hs.state.doc.toString() : "";
          if (Hs && ds !== ss) {
            var xs = () => {
              Hs && ds !== Hs.state.doc.toString() && Hs.dispatch({
                changes: {
                  from: 0,
                  to: Hs.state.doc.toString().length,
                  insert: ds || ""
                },
                annotations: [Od.of(!0)]
              })
            };
            ys.current && !ys.current.isDone ? Zs.current = xs : xs()
          }
        }
      }), [ds, Hs]), {
        state: Us,
        setState: Ts,
        view: Hs,
        setView: vs,
        container: Ws,
        setContainer: cs
      }
    }
    var gd = xs(1518),
      ed = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly", "root", "initialState"],
      Rd = (0, Gs.forwardRef)(((ss, ds) => {
        var {
          className: xs,
          value: Ys = "",
          selection: Xs,
          extensions: rs = [],
          onChange: Es,
          onStatistics: qs,
          onCreateEditor: Ns,
          onUpdate: Ks,
          autoFocus: ws,
          theme: Ls = "light",
          height: Vs,
          minHeight: Fs,
          maxHeight: is,
          width: Os,
          minWidth: ps,
          maxWidth: us,
          basicSetup: gs,
          placeholder: es,
          indentWithTab: Rs,
          editable: Ss,
          readOnly: bs,
          root: Ws,
          initialState: cs
        } = ss, Hs = (0, Bs.c)(ss, ed), vs = (0, Gs.useRef)(null), {
          state: Us,
          view: Ts,
          container: ys,
          setContainer: Zs
        } = ud({
          root: Ws,
          value: Ys,
          autoFocus: ws,
          theme: Ls,
          height: Vs,
          minHeight: Fs,
          maxHeight: is,
          width: Os,
          minWidth: ps,
          maxWidth: us,
          basicSetup: gs,
          placeholder: es,
          indentWithTab: Rs,
          editable: Ss,
          readOnly: bs,
          selection: Xs,
          onChange: Es,
          onStatistics: qs,
          onCreateEditor: Ns,
          onUpdate: Ks,
          extensions: rs,
          initialState: cs
        });
        (0, Gs.useImperativeHandle)(ds, (() => ({
          editor: vs.current,
          state: Us,
          view: Ts
        })), [vs, ys, Us, Ts]);
        var Cs = (0, Gs.useCallback)((ss => {
          vs.current = ss, Zs(ss)
        }), [Zs]);
        if ("string" !== typeof Ys) throw new Error("value must be typeof string but got " + typeof Ys);
        var As = "string" === typeof Ls ? "cm-theme-" + Ls : "cm-theme";
        return (0, gd.jsx)("div", (0, fs.d)({
          ref: Cs,
          className: As + (xs ? " " + xs : "")
        }, Hs))
      }));
    Rd.displayName = "CodeMirror";
    const Sd = Rd
  },
  56080: (ss, ds, xs) => {
    function fs() {
      var ss = arguments[0];
      "string" == typeof ss && (ss = document.createElement(ss));
      var ds = 1,
        xs = arguments[1];
      if (xs && "object" == typeof xs && null == xs.nodeType && !Array.isArray(xs)) {
        for (var fs in xs)
          if (Object.prototype.hasOwnProperty.call(xs, fs)) {
            var Gs = xs[fs];
            "string" == typeof Gs ? ss.setAttribute(fs, Gs) : null != Gs && (ss[fs] = Gs)
          } ds++
      }
      for (; ds < arguments.length; ds++) Bs(ss, arguments[ds]);
      return ss
    }

    function Bs(ss, ds) {
      if ("string" == typeof ds) ss.appendChild(document.createTextNode(ds));
      else if (null == ds);
      else if (null != ds.nodeType) ss.appendChild(ds);
      else {
        if (!Array.isArray(ds)) throw new RangeError("Unsupported child node: " + ds);
        for (var xs = 0; xs < ds.length; xs++) Bs(ss, ds[xs])
      }
    }
    xs.d(ds, {
      b: () => fs
    })
  },
  56076: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Ys
    });
    const fs = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
      Bs = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
      Gs = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
    class Ys {
      constructor(ss, ds) {
        this.rules = [];
        let {
          finish: xs
        } = ds || {};

        function fs(ss) {
          return /^@/.test(ss) ? [ss] : ss.split(/,\s*/)
        }

        function Bs(ss, ds, Gs, Ys) {
          let Xs = [],
            rs = /^@(\w+)\b/.exec(ss[0]),
            Es = rs && "keyframes" == rs[1];
          if (rs && null == ds) return Gs.push(ss[0] + ";");
          for (let xs in ds) {
            let Ys = ds[xs];
            if (/&/.test(xs)) Bs(xs.split(/,\s*/).map((ds => ss.map((ss => ds.replace(/&/, ss))))).reduce(((ss, ds) => ss.concat(ds))), Ys, Gs);
            else if (Ys && "object" == typeof Ys) {
              if (!rs) throw new RangeError("The value of a property (" + xs + ") should be a primitive value.");
              Bs(fs(xs), Ys, Xs, Es)
            } else null != Ys && Xs.push(xs.replace(/_.*/, "").replace(/[A-Z]/g, (ss => "-" + ss.toLowerCase())) + ": " + Ys + ";")
          }(Xs.length || Es) && Gs.push((!xs || rs || Ys ? ss : ss.map(xs)).join(", ") + " {" + Xs.join(" ") + "}")
        }
        for (let Gs in ss) Bs(fs(Gs), ss[Gs], this.rules)
      }
      getRules() {
        return this.rules.join("\n")
      }
      static newName() {
        let ss = Gs[fs] || 1;
        return Gs[fs] = ss + 1, "\u037c" + ss.toString(36)
      }
      static mount(ss, ds, xs) {
        let fs = ss[Bs],
          Gs = xs && xs.nonce;
        fs ? Gs && fs.setNonce(Gs) : fs = new rs(ss, Gs), fs.mount(Array.isArray(ds) ? ds : [ds], ss)
      }
    }
    let Xs = new Map;
    class rs {
      constructor(ss, ds) {
        let xs = ss.ownerDocument || ss,
          fs = xs.defaultView;
        if (!ss.head && ss.adoptedStyleSheets && fs.CSSStyleSheet) {
          let ds = Xs.get(xs);
          if (ds) return ss[Bs] = ds;
          this.sheet = new fs.CSSStyleSheet, Xs.set(xs, this)
        } else this.styleTag = xs.createElement("style"), ds && this.styleTag.setAttribute("nonce", ds);
        this.modules = [], ss[Bs] = this
      }
      mount(ss, ds) {
        let xs = this.sheet,
          fs = 0,
          Bs = 0;
        for (let Gs = 0; Gs < ss.length; Gs++) {
          let ds = ss[Gs],
            Ys = this.modules.indexOf(ds);
          if (Ys < Bs && Ys > -1 && (this.modules.splice(Ys, 1), Bs--, Ys = -1), -1 == Ys) {
            if (this.modules.splice(Bs++, 0, ds), xs)
              for (let ss = 0; ss < ds.rules.length; ss++) xs.insertRule(ds.rules[ss], fs++)
          } else {
            for (; Bs < Ys;) fs += this.modules[Bs++].rules.length;
            fs += ds.rules.length, Bs++
          }
        }
        if (xs) ds.adoptedStyleSheets.indexOf(this.sheet) < 0 && (ds.adoptedStyleSheets = [this.sheet, ...ds.adoptedStyleSheets]);
        else {
          let ss = "";
          for (let ds = 0; ds < this.modules.length; ds++) ss += this.modules[ds].getRules() + "\n";
          this.styleTag.textContent = ss;
          let xs = ds.head || ds;
          this.styleTag.parentNode != xs && xs.insertBefore(this.styleTag, xs.firstChild)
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