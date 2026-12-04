export const id = 646;
export const ids = [646];
export const modules = {
  56078: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => xM,
      i: () => cM,
      l: () => GM,
      n: () => vs,
      o: () => LM,
      p: () => Fs,
      s: () => BM
    });
    var Ps = qs(56083),
      as = qs(56091),
      Ys = qs(56106);
    class bs {
      constructor(ss, Ms, qs, Ps) {
        this.state = ss, this.pos = Ms, this.explicit = qs, this.view = Ps, this.abortListeners = [], this.abortOnDocChange = !1
      }
      tokenBefore(ss) {
        let Ms = (0, Ys.pb)(this.state).resolveInner(this.pos, -1);
        for (; Ms && ss.indexOf(Ms.name) < 0;) Ms = Ms.parent;
        return Ms ? {
          from: Ms.from,
          to: this.pos,
          text: this.state.sliceDoc(Ms.from, this.pos),
          type: Ms.type
        } : null
      }
      matchBefore(ss) {
        let Ms = this.state.doc.lineAt(this.pos),
          qs = Math.max(Ms.from, this.pos - 250),
          Ps = Ms.text.slice(qs - Ms.from, this.pos - Ms.from),
          as = Ps.search(ds(ss, !1));
        return as < 0 ? null : {
          from: qs + as,
          to: this.pos,
          text: Ps.slice(as)
        }
      }
      get aborted() {
        return null == this.abortListeners
      }
      addEventListener(ss, Ms, qs) {
        "abort" == ss && this.abortListeners && (this.abortListeners.push(Ms), qs && qs.onDocChange && (this.abortOnDocChange = !0))
      }
    }

    function gs(ss) {
      let Ms = Object.keys(ss).join(""),
        qs = /\w/.test(Ms);
      return qs && (Ms = Ms.replace(/\w/g, "")), `[${qs?"\\w":""}${Ms.replace(/[^\w\s]/g,"\\$&")}]`
    }

    function vs(ss) {
      let Ms = ss.map((ss => "string" == typeof ss ? {
          label: ss
        } : ss)),
        [qs, Ps] = Ms.every((ss => /^\w+$/.test(ss.label))) ? [/\w*$/, /\w+$/] : function(ss) {
          let Ms = Object.create(null),
            qs = Object.create(null);
          for (let {
              label: as
            }
            of ss) {
            Ms[as[0]] = !0;
            for (let ss = 1; ss < as.length; ss++) qs[as[ss]] = !0
          }
          let Ps = gs(Ms) + gs(qs) + "*$";
          return [new RegExp("^" + Ps), new RegExp(Ps)]
        }(Ms);
      return ss => {
        let as = ss.matchBefore(Ps);
        return as || ss.explicit ? {
          from: as ? as.from : ss.pos,
          options: Ms,
          validFor: qs
        } : null
      }
    }

    function Fs(ss, Ms) {
      return qs => {
        for (let Ms = (0, Ys.pb)(qs.state).resolveInner(qs.pos, -1); Ms; Ms = Ms.parent) {
          if (ss.indexOf(Ms.name) > -1) return null;
          if (Ms.type.isTop) break
        }
        return Ms(qs)
      }
    }
    class zs {
      constructor(ss, Ms, qs, Ps) {
        this.completion = ss, this.source = Ms, this.match = qs, this.score = Ps
      }
    }

    function Xs(ss) {
      return ss.selection.main.from
    }

    function ds(ss, Ms) {
      var qs;
      let {
        source: Ps
      } = ss, as = Ms && "^" != Ps[0], Ys = "$" != Ps[Ps.length - 1];
      return as || Ys ? new RegExp(`${as?"^":""}(?:${Ps})${Ys?"$":""}`, null !== (qs = ss.flags) && void 0 !== qs ? qs : ss.ignoreCase ? "i" : "") : ss
    }
    const os = Ps.d.define();

    function Bs(ss, Ms, qs, as) {
      let {
        main: Ys
      } = ss.selection, bs = qs - Ys.from, gs = as - Ys.from;
      return {
        ...ss.changeByRange((vs => {
          if (vs != Ys && qs != as && ss.sliceDoc(vs.from + bs, vs.from + gs) != ss.sliceDoc(qs, as)) return {
            range: vs
          };
          let Fs = ss.toText(Ms);
          return {
            changes: {
              from: vs.from + bs,
              to: as == Ys.from ? vs.to : vs.from + gs,
              insert: Fs
            },
            range: Ps.k.cursor(vs.from + bs + Fs.length)
          }
        })),
        scrollIntoView: !0,
        userEvent: "input.complete"
      }
    }
    const Os = new WeakMap;

    function is(ss) {
      if (!Array.isArray(ss)) return ss;
      let Ms = Os.get(ss);
      return Ms || Os.set(ss, Ms = vs(ss)), Ms
    }
    const Ds = Ps.M.define(),
      ts = Ps.M.define();
    class Gs {
      constructor(ss) {
        this.pattern = ss, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
        for (let Ms = 0; Ms < ss.length;) {
          let qs = (0, Ps.Z)(ss, Ms),
            as = (0, Ps.$)(qs);
          this.chars.push(qs);
          let Ys = ss.slice(Ms, Ms + as),
            bs = Ys.toUpperCase();
          this.folded.push((0, Ps.Z)(bs == Ys ? Ys.toLowerCase() : bs, 0)), Ms += as
        }
        this.astral = ss.length != this.chars.length
      }
      ret(ss, Ms) {
        return this.score = ss, this.matched = Ms, this
      }
      match(ss) {
        if (0 == this.pattern.length) return this.ret(-100, []);
        if (ss.length < this.pattern.length) return null;
        let {
          chars: Ms,
          folded: qs,
          any: as,
          precise: Ys,
          byWord: bs
        } = this;
        if (1 == Ms.length) {
          let as = (0, Ps.Z)(ss, 0),
            Ys = (0, Ps.$)(as),
            bs = Ys == ss.length ? 0 : -100;
          if (as == Ms[0]);
          else {
            if (as != qs[0]) return null;
            bs += -200
          }
          return this.ret(bs, [0, Ys])
        }
        let gs = ss.indexOf(this.pattern);
        if (0 == gs) return this.ret(ss.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
        let vs = Ms.length,
          Fs = 0;
        if (gs < 0) {
          for (let Ys = 0, bs = Math.min(ss.length, 200); Ys < bs && Fs < vs;) {
            let bs = (0, Ps.Z)(ss, Ys);
            bs != Ms[Fs] && bs != qs[Fs] || (as[Fs++] = Ys), Ys += (0, Ps.$)(bs)
          }
          if (Fs < vs) return null
        }
        let zs = 0,
          Xs = 0,
          ds = !1,
          os = 0,
          Bs = -1,
          Os = -1,
          is = /[a-z]/.test(ss),
          Ds = !0;
        for (let ts = 0, Gs = Math.min(ss.length, 200), Zs = 0; ts < Gs && Xs < vs;) {
          let as = (0, Ps.Z)(ss, ts);
          gs < 0 && (zs < vs && as == Ms[zs] && (Ys[zs++] = ts), os < vs && (as == Ms[os] || as == qs[os] ? (0 == os && (Bs = ts), Os = ts + 1, os++) : os = 0));
          let Fs, Gs = as < 255 ? as >= 48 && as <= 57 || as >= 97 && as <= 122 ? 2 : as >= 65 && as <= 90 ? 1 : 0 : (Fs = (0, Ps.mb)(as)) != Fs.toLowerCase() ? 1 : Fs != Fs.toUpperCase() ? 2 : 0;
          (!ts || 1 == Gs && is || 0 == Zs && 0 != Gs) && (Ms[Xs] == as || qs[Xs] == as && (ds = !0) ? bs[Xs++] = ts : bs.length && (Ds = !1)), Zs = Gs, ts += (0, Ps.$)(as)
        }
        return Xs == vs && 0 == bs[0] && Ds ? this.result((ds ? -200 : 0) - 100, bs, ss) : os == vs && 0 == Bs ? this.ret(-200 - ss.length + (Os == ss.length ? 0 : -100), [0, Os]) : gs > -1 ? this.ret(-700 - ss.length, [gs, gs + this.pattern.length]) : os == vs ? this.ret(-900 - ss.length, [Bs, Os]) : Xs == vs ? this.result((ds ? -200 : 0) - 100 - 700 + (Ds ? 0 : -1100), bs, ss) : 2 == Ms.length ? null : this.result((as[0] ? -700 : 0) - 200 - 1100, as, ss)
      }
      result(ss, Ms, qs) {
        let as = [],
          Ys = 0;
        for (let bs of Ms) {
          let ss = bs + (this.astral ? (0, Ps.$)((0, Ps.Z)(qs, bs)) : 1);
          Ys && as[Ys - 1] == bs ? as[Ys - 1] = ss : (as[Ys++] = bs, as[Ys++] = ss)
        }
        return this.ret(ss - qs.length, as)
      }
    }
    class Zs {
      constructor(ss) {
        this.pattern = ss, this.matched = [], this.score = 0, this.folded = ss.toLowerCase()
      }
      match(ss) {
        if (ss.length < this.pattern.length) return null;
        let Ms = ss.slice(0, this.pattern.length),
          qs = Ms == this.pattern ? 0 : Ms.toLowerCase() == this.folded ? -200 : null;
        return null == qs ? null : (this.matched = [0, Ms.length], this.score = qs + (ss.length == this.pattern.length ? 0 : -100), this)
      }
    }
    const Us = Ps.q.define({
      combine: ss => (0, Ps.bb)(ss, {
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
        positionInfo: Ws,
        filterStrict: !1,
        compareCompletions: (ss, Ms) => (ss.sortText || ss.label).localeCompare(Ms.sortText || Ms.label),
        interactionDelay: 75,
        updateSyncTime: 100
      }, {
        defaultKeymap: (ss, Ms) => ss && Ms,
        closeOnBlur: (ss, Ms) => ss && Ms,
        icons: (ss, Ms) => ss && Ms,
        tooltipClass: (ss, Ms) => qs => Qs(ss(qs), Ms(qs)),
        optionClass: (ss, Ms) => qs => Qs(ss(qs), Ms(qs)),
        addToOptions: (ss, Ms) => ss.concat(Ms),
        filterStrict: (ss, Ms) => ss || Ms
      })
    });

    function Qs(ss, Ms) {
      return ss ? Ms ? ss + " " + Ms : ss : Ms
    }

    function Ws(ss, Ms, qs, Ps, Ys, bs) {
      let gs, vs, Fs = ss.textDirection == as.g.RTL,
        zs = Fs,
        Xs = !1,
        ds = "top",
        os = Ms.left - Ys.left,
        Bs = Ys.right - Ms.right,
        Os = Ps.right - Ps.left,
        is = Ps.bottom - Ps.top;
      if (zs && os < Math.min(Os, Bs) ? zs = !1 : !zs && Bs < Math.min(Os, os) && (zs = !0), Os <= (zs ? os : Bs)) gs = Math.max(Ys.top, Math.min(qs.top, Ys.bottom - is)) - Ms.top, vs = Math.min(400, zs ? os : Bs);
      else {
        Xs = !0, vs = Math.min(400, (Fs ? Ms.right : Ys.right - Ms.left) - 30);
        let ss = Ys.bottom - Ms.bottom;
        ss >= is || ss > Ms.top ? gs = qs.bottom - Ms.top : (ds = "bottom", gs = Ms.bottom - qs.top)
      }
      return {
        style: `${ds}: ${gs/((Ms.bottom-Ms.top)/bs.offsetHeight)}px; max-width: ${vs/((Ms.right-Ms.left)/bs.offsetWidth)}px`,
        class: "cm-completionInfo-" + (Xs ? Fs ? "left-narrow" : "right-narrow" : zs ? "left" : "right")
      }
    }
    const Es = Ps.M.define();

    function cs(ss, Ms, qs) {
      if (ss <= qs) return {
        from: 0,
        to: ss
      };
      if (Ms < 0 && (Ms = 0), Ms <= ss >> 1) {
        let ss = Math.floor(Ms / qs);
        return {
          from: ss * qs,
          to: (ss + 1) * qs
        }
      }
      let Ps = Math.floor((ss - Ms) / qs);
      return {
        from: ss - (Ps + 1) * qs,
        to: ss - Ps * qs
      }
    }
    class Ss {
      constructor(ss, Ms, qs) {
        this.view = ss, this.stateField = Ms, this.applyCompletion = qs, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
          read: () => this.measureInfo(),
          write: ss => this.placeInfo(ss),
          key: this
        }, this.space = null, this.currentClass = "";
        let Ps = ss.state.field(Ms),
          {
            options: as,
            selected: Ys
          } = Ps.open,
          bs = ss.state.facet(Us);
        this.optionContent = function(ss) {
          let Ms = ss.addToOptions.slice();
          return ss.icons && Ms.push({
            render(ss) {
              let Ms = document.createElement("div");
              return Ms.classList.add("cm-completionIcon"), ss.type && Ms.classList.add(...ss.type.split(/\s+/g).map((ss => "cm-completionIcon-" + ss))), Ms.setAttribute("aria-hidden", "true"), Ms
            },
            position: 20
          }), Ms.push({
            render(ss, Ms, qs, Ps) {
              let as = document.createElement("span");
              as.className = "cm-completionLabel";
              let Ys = ss.displayLabel || ss.label,
                bs = 0;
              for (let gs = 0; gs < Ps.length;) {
                let ss = Ps[gs++],
                  Ms = Ps[gs++];
                ss > bs && as.appendChild(document.createTextNode(Ys.slice(bs, ss)));
                let qs = as.appendChild(document.createElement("span"));
                qs.appendChild(document.createTextNode(Ys.slice(ss, Ms))), qs.className = "cm-completionMatchedText", bs = Ms
              }
              return bs < Ys.length && as.appendChild(document.createTextNode(Ys.slice(bs))), as
            },
            position: 50
          }, {
            render(ss) {
              if (!ss.detail) return null;
              let Ms = document.createElement("span");
              return Ms.className = "cm-completionDetail", Ms.textContent = ss.detail, Ms
            },
            position: 80
          }), Ms.sort(((ss, Ms) => ss.position - Ms.position)).map((ss => ss.render))
        }(bs), this.optionClass = bs.optionClass, this.tooltipClass = bs.tooltipClass, this.range = cs(as.length, Ys, bs.maxRenderedOptions), this.dom = document.createElement("div"), this.dom.className = "cm-tooltip-autocomplete", this.updateTooltipClass(ss.state), this.dom.addEventListener("mousedown", (qs => {
          let {
            options: Ps
          } = ss.state.field(Ms).open;
          for (let Ms, as = qs.target; as && as != this.dom; as = as.parentNode)
            if ("LI" == as.nodeName && (Ms = /-(\d+)$/.exec(as.id)) && +Ms[1] < Ps.length) return this.applyCompletion(ss, Ps[+Ms[1]]), void qs.preventDefault();
          if (qs.target == this.list) {
            let Ms = this.list.classList.contains("cm-completionListIncompleteTop") && qs.clientY < this.list.firstChild.getBoundingClientRect().top ? this.range.from - 1 : this.list.classList.contains("cm-completionListIncompleteBottom") && qs.clientY > this.list.lastChild.getBoundingClientRect().bottom ? this.range.to : null;
            null != Ms && (ss.dispatch({
              effects: Es.of(Ms)
            }), qs.preventDefault())
          }
        })), this.dom.addEventListener("focusout", (Ms => {
          let qs = ss.state.field(this.stateField, !1);
          qs && qs.tooltip && ss.state.facet(Us).closeOnBlur && Ms.relatedTarget != ss.contentDOM && ss.dispatch({
            effects: ts.of(null)
          })
        })), this.showOptions(as, Ps.id)
      }
      mount() {
        this.updateSel()
      }
      showOptions(ss, Ms) {
        this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(ss, Ms, this.range)), this.list.addEventListener("scroll", (() => {
          this.info && this.view.requestMeasure(this.placeInfoReq)
        }))
      }
      update(ss) {
        var Ms;
        let qs = ss.state.field(this.stateField),
          Ps = ss.startState.field(this.stateField);
        if (this.updateTooltipClass(ss.state), qs != Ps) {
          let {
            options: as,
            selected: Ys,
            disabled: bs
          } = qs.open;
          Ps.open && Ps.open.options == as || (this.range = cs(as.length, Ys, ss.state.facet(Us).maxRenderedOptions), this.showOptions(as, qs.id)), this.updateSel(), bs != (null === (Ms = Ps.open) || void 0 === Ms ? void 0 : Ms.disabled) && this.dom.classList.toggle("cm-tooltip-autocomplete-disabled", !!bs)
        }
      }
      updateTooltipClass(ss) {
        let Ms = this.tooltipClass(ss);
        if (Ms != this.currentClass) {
          for (let ss of this.currentClass.split(" ")) ss && this.dom.classList.remove(ss);
          for (let ss of Ms.split(" ")) ss && this.dom.classList.add(ss);
          this.currentClass = Ms
        }
      }
      positioned(ss) {
        this.space = ss, this.info && this.view.requestMeasure(this.placeInfoReq)
      }
      updateSel() {
        let ss = this.view.state.field(this.stateField),
          Ms = ss.open;
        (Ms.selected > -1 && Ms.selected < this.range.from || Ms.selected >= this.range.to) && (this.range = cs(Ms.options.length, Ms.selected, this.view.state.facet(Us).maxRenderedOptions), this.showOptions(Ms.options, ss.id));
        let qs = this.updateSelectedOption(Ms.selected);
        if (qs) {
          this.destroyInfo();
          let {
            completion: Ps
          } = Ms.options[Ms.selected], {
            info: Ys
          } = Ps;
          if (!Ys) return;
          let bs = "string" === typeof Ys ? document.createTextNode(Ys) : Ys(Ps);
          if (!bs) return;
          "then" in bs ? bs.then((Ms => {
            Ms && this.view.state.field(this.stateField, !1) == ss && this.addInfoPane(Ms, Ps)
          })).catch((ss => (0, as.U)(this.view.state, ss, "completion info"))) : (this.addInfoPane(bs, Ps), qs.setAttribute("aria-describedby", this.info.id))
        }
      }
      addInfoPane(ss, Ms) {
        this.destroyInfo();
        let qs = this.info = document.createElement("div");
        if (qs.className = "cm-tooltip cm-completionInfo", qs.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != ss.nodeType) qs.appendChild(ss), this.infoDestroy = null;
        else {
          let {
            dom: Ms,
            destroy: Ps
          } = ss;
          qs.appendChild(Ms), this.infoDestroy = Ps || null
        }
        this.dom.appendChild(qs), this.view.requestMeasure(this.placeInfoReq)
      }
      updateSelectedOption(ss) {
        let Ms = null;
        for (let qs = this.list.firstChild, Ps = this.range.from; qs; qs = qs.nextSibling, Ps++) "LI" == qs.nodeName && qs.id ? Ps == ss ? qs.hasAttribute("aria-selected") || (qs.setAttribute("aria-selected", "true"), Ms = qs) : qs.hasAttribute("aria-selected") && (qs.removeAttribute("aria-selected"), qs.removeAttribute("aria-describedby")) : Ps--;
        return Ms && function(ss, Ms) {
          let qs = ss.getBoundingClientRect(),
            Ps = Ms.getBoundingClientRect(),
            as = qs.height / ss.offsetHeight;
          Ps.top < qs.top ? ss.scrollTop -= (qs.top - Ps.top) / as : Ps.bottom > qs.bottom && (ss.scrollTop += (Ps.bottom - qs.bottom) / as)
        }(this.list, Ms), Ms
      }
      measureInfo() {
        let ss = this.dom.querySelector("[aria-selected]");
        if (!ss || !this.info) return null;
        let Ms = this.dom.getBoundingClientRect(),
          qs = this.info.getBoundingClientRect(),
          Ps = ss.getBoundingClientRect(),
          as = this.space;
        if (!as) {
          let ss = this.dom.ownerDocument.documentElement;
          as = {
            left: 0,
            top: 0,
            right: ss.clientWidth,
            bottom: ss.clientHeight
          }
        }
        return Ps.top > Math.min(as.bottom, Ms.bottom) - 10 || Ps.bottom < Math.max(as.top, Ms.top) + 10 ? null : this.view.state.facet(Us).positionInfo(this.view, Ms, Ps, qs, as, this.dom)
      }
      placeInfo(ss) {
        this.info && (ss ? (ss.style && (this.info.style.cssText = ss.style), this.info.className = "cm-tooltip cm-completionInfo " + (ss.class || "")) : this.info.style.cssText = "top: -1e6px")
      }
      createListBox(ss, Ms, qs) {
        const Ps = document.createElement("ul");
        Ps.id = Ms, Ps.setAttribute("role", "listbox"), Ps.setAttribute("aria-expanded", "true"), Ps.setAttribute("aria-label", this.view.state.phrase("Completions")), Ps.addEventListener("mousedown", (ss => {
          ss.target == Ps && ss.preventDefault()
        }));
        let as = null;
        for (let Ys = qs.from; Ys < qs.to; Ys++) {
          let {
            completion: bs,
            match: gs
          } = ss[Ys], {
            section: vs
          } = bs;
          if (vs) {
            let ss = "string" == typeof vs ? vs : vs.name;
            if (ss != as && (Ys > qs.from || 0 == qs.from))
              if (as = ss, "string" != typeof vs && vs.header) Ps.appendChild(vs.header(vs));
              else {
                Ps.appendChild(document.createElement("completion-section")).textContent = ss
              }
          }
          const Fs = Ps.appendChild(document.createElement("li"));
          Fs.id = Ms + "-" + Ys, Fs.setAttribute("role", "option");
          let zs = this.optionClass(bs);
          zs && (Fs.className = zs);
          for (let ss of this.optionContent) {
            let Ms = ss(bs, this.view.state, this.view, gs);
            Ms && Fs.appendChild(Ms)
          }
        }
        return qs.from && Ps.classList.add("cm-completionListIncompleteTop"), qs.to < ss.length && Ps.classList.add("cm-completionListIncompleteBottom"), Ps
      }
      destroyInfo() {
        this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
      }
      destroy() {
        this.destroyInfo()
      }
    }

    function ps(ss, Ms) {
      return qs => new Ss(qs, ss, Ms)
    }

    function Hs(ss) {
      return 100 * (ss.boost || 0) + (ss.apply ? 10 : 0) + (ss.info ? 5 : 0) + (ss.type ? 1 : 0)
    }
    class Ks {
      constructor(ss, Ms, qs, Ps, as, Ys) {
        this.options = ss, this.attrs = Ms, this.tooltip = qs, this.timestamp = Ps, this.selected = as, this.disabled = Ys
      }
      setSelected(ss, Ms) {
        return ss == this.selected || ss >= this.options.length ? this : new Ks(this.options, xs(Ms, ss), this.tooltip, this.timestamp, ss, this.disabled)
      }
      static build(ss, Ms, qs, Ps, as, Ys) {
        if (Ps && !Ys && ss.some((ss => ss.isPending))) return Ps.setDisabled();
        let bs = function(ss, Ms) {
          let qs = [],
            Ps = null,
            as = null,
            Ys = ss => {
              qs.push(ss);
              let {
                section: Ms
              } = ss.completion;
              if (Ms) {
                Ps || (Ps = []);
                let ss = "string" == typeof Ms ? Ms : Ms.name;
                Ps.some((Ms => Ms.name == ss)) || Ps.push("string" == typeof Ms ? {
                  name: ss
                } : Ms)
              }
            },
            bs = Ms.facet(Us);
          for (let Xs of ss)
            if (Xs.hasResult()) {
              let ss = Xs.result.getMatch;
              if (!1 === Xs.result.filter)
                for (let Ms of Xs.result.options) Ys(new zs(Ms, Xs.source, ss ? ss(Ms) : [], 1e9 - qs.length));
              else {
                let qs, Ps = Ms.sliceDoc(Xs.from, Xs.to),
                  gs = bs.filterStrict ? new Zs(Ps) : new Gs(Ps);
                for (let Ms of Xs.result.options)
                  if (qs = gs.match(Ms.label)) {
                    let Ps = Ms.displayLabel ? ss ? ss(Ms, qs.matched) : [] : qs.matched,
                      bs = qs.score + (Ms.boost || 0);
                    if (Ys(new zs(Ms, Xs.source, Ps, bs)), "object" == typeof Ms.section && "dynamic" === Ms.section.rank) {
                      let {
                        name: ss
                      } = Ms.section;
                      as || (as = Object.create(null)), as[ss] = Math.max(bs, as[ss] || -1e9)
                    }
                  }
              }
            } if (Ps) {
            let ss = Object.create(null),
              Ms = 0,
              Ys = (ss, Ms) => ("dynamic" === ss.rank && "dynamic" === Ms.rank ? as[Ms.name] - as[ss.name] : 0) || ("number" == typeof ss.rank ? ss.rank : 1e9) - ("number" == typeof Ms.rank ? Ms.rank : 1e9) || (ss.name < Ms.name ? -1 : 1);
            for (let qs of Ps.sort(Ys)) Ms -= 1e5, ss[qs.name] = Ms;
            for (let Ps of qs) {
              let {
                section: Ms
              } = Ps.completion;
              Ms && (Ps.score += ss["string" == typeof Ms ? Ms : Ms.name])
            }
          }
          let gs = [],
            vs = null,
            Fs = bs.compareCompletions;
          for (let zs of qs.sort(((ss, Ms) => Ms.score - ss.score || Fs(ss.completion, Ms.completion)))) {
            let ss = zs.completion;
            !vs || vs.label != ss.label || vs.detail != ss.detail || null != vs.type && null != ss.type && vs.type != ss.type || vs.apply != ss.apply || vs.boost != ss.boost ? gs.push(zs) : Hs(zs.completion) > Hs(vs) && (gs[gs.length - 1] = zs), vs = zs.completion
          }
          return gs
        }(ss, Ms);
        if (!bs.length) return Ps && ss.some((ss => ss.isPending)) ? Ps.setDisabled() : null;
        let gs = Ms.facet(Us).selectOnOpen ? 0 : -1;
        if (Ps && Ps.selected != gs && -1 != Ps.selected) {
          let ss = Ps.options[Ps.selected].completion;
          for (let Ms = 0; Ms < bs.length; Ms++)
            if (bs[Ms].completion == ss) {
              gs = Ms;
              break
            }
        }
        return new Ks(bs, xs(qs, gs), {
          pos: ss.reduce(((ss, Ms) => Ms.hasResult() ? Math.min(ss, Ms.from) : ss), 1e8),
          create: Cs,
          above: as.aboveCursor
        }, Ps ? Ps.timestamp : Date.now(), gs, !1)
      }
      map(ss) {
        return new Ks(this.options, this.attrs, {
          ...this.tooltip,
          pos: ss.mapPos(this.tooltip.pos)
        }, this.timestamp, this.selected, this.disabled)
      }
      setDisabled() {
        return new Ks(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
      }
    }
    class ns {
      constructor(ss, Ms, qs) {
        this.active = ss, this.id = Ms, this.open = qs
      }
      static start() {
        return new ns(Ls, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
      }
      update(ss) {
        let {
          state: Ms
        } = ss, qs = Ms.facet(Us), Ps = (qs.override || Ms.languageDataAt("autocomplete", Xs(Ms)).map(is)).map((Ms => (this.active.find((ss => ss.source == Ms)) || new ls(Ms, this.active.some((ss => 0 != ss.state)) ? 1 : 0)).update(ss, qs)));
        Ps.length == this.active.length && Ps.every(((ss, Ms) => ss == this.active[Ms])) && (Ps = this.active);
        let as = this.open,
          Ys = ss.effects.some((ss => ss.is(fs)));
        as && ss.docChanged && (as = as.map(ss.changes)), ss.selection || Ps.some((Ms => Ms.hasResult() && ss.changes.touchesRange(Ms.from, Ms.to))) || ! function(ss, Ms) {
          if (ss == Ms) return !0;
          for (let qs = 0, Ps = 0;;) {
            for (; qs < ss.length && !ss[qs].hasResult();) qs++;
            for (; Ps < Ms.length && !Ms[Ps].hasResult();) Ps++;
            let as = qs == ss.length,
              Ys = Ps == Ms.length;
            if (as || Ys) return as == Ys;
            if (ss[qs++].result != Ms[Ps++].result) return !1
          }
        }(Ps, this.active) || Ys ? as = Ks.build(Ps, Ms, this.id, as, qs, Ys) : as && as.disabled && !Ps.some((ss => ss.isPending)) && (as = null), !as && Ps.every((ss => !ss.isPending)) && Ps.some((ss => ss.hasResult())) && (Ps = Ps.map((ss => ss.hasResult() ? new ls(ss.source, 0) : ss)));
        for (let bs of ss.effects) bs.is(Es) && (as = as && as.setSelected(bs.value, this.id));
        return Ps == this.active && as == this.open ? this : new ns(Ps, this.id, as)
      }
      get tooltip() {
        return this.open ? this.open.tooltip : null
      }
      get attrs() {
        return this.open ? this.open.attrs : this.active.length ? Is : ks
      }
    }
    const Is = {
        "aria-autocomplete": "list"
      },
      ks = {};

    function xs(ss, Ms) {
      let qs = {
        "aria-autocomplete": "list",
        "aria-haspopup": "listbox",
        "aria-controls": ss
      };
      return Ms > -1 && (qs["aria-activedescendant"] = ss + "-" + Ms), qs
    }
    const Ls = [];

    function Ts(ss, Ms) {
      if (ss.isUserEvent("input.complete")) {
        let qs = ss.annotation(os);
        if (qs && Ms.activateOnCompletion(qs)) return 12
      }
      let qs = ss.isUserEvent("input.type");
      return qs && Ms.activateOnTyping ? 5 : qs ? 1 : ss.isUserEvent("delete.backward") ? 2 : ss.selection ? 8 : ss.docChanged ? 16 : 0
    }
    class ls {
      constructor(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.source = ss, this.state = Ms, this.explicit = qs
      }
      hasResult() {
        return !1
      }
      get isPending() {
        return 1 == this.state
      }
      update(ss, Ms) {
        let qs = Ts(ss, Ms),
          Ps = this;
        (8 & qs || 16 & qs && this.touches(ss)) && (Ps = new ls(Ps.source, 0)), 4 & qs && 0 == Ps.state && (Ps = new ls(this.source, 1)), Ps = Ps.updateFor(ss, qs);
        for (let as of ss.effects)
          if (as.is(Ds)) Ps = new ls(Ps.source, 1, as.value);
          else if (as.is(ts)) Ps = new ls(Ps.source, 0);
        else if (as.is(fs))
          for (let ss of as.value) ss.source == Ps.source && (Ps = ss);
        return Ps
      }
      updateFor(ss, Ms) {
        return this.map(ss.changes)
      }
      map(ss) {
        return this
      }
      touches(ss) {
        return ss.changes.touchesRange(Xs(ss.state))
      }
    }
    class As extends ls {
      constructor(ss, Ms, qs, Ps, as, Ys) {
        super(ss, 3, Ms), this.limit = qs, this.result = Ps, this.from = as, this.to = Ys
      }
      hasResult() {
        return !0
      }
      updateFor(ss, Ms) {
        var qs;
        if (!(3 & Ms)) return this.map(ss.changes);
        let Ps = this.result;
        Ps.map && !ss.changes.empty && (Ps = Ps.map(Ps, ss.changes));
        let as = ss.changes.mapPos(this.from),
          Ys = ss.changes.mapPos(this.to, 1),
          gs = Xs(ss.state);
        if (gs > Ys || !Ps || 2 & Ms && (Xs(ss.startState) == this.from || gs < this.limit)) return new ls(this.source, 4 & Ms ? 1 : 0);
        let vs = ss.changes.mapPos(this.limit);
        return function(ss, Ms, qs, Ps) {
          if (!ss) return !1;
          let as = Ms.sliceDoc(qs, Ps);
          return "function" == typeof ss ? ss(as, qs, Ps, Ms) : ds(ss, !0).test(as)
        }(Ps.validFor, ss.state, as, Ys) ? new As(this.source, this.explicit, vs, Ps, as, Ys) : Ps.update && (Ps = Ps.update(Ps, as, Ys, new bs(ss.state, gs, !1))) ? new As(this.source, this.explicit, vs, Ps, Ps.from, null !== (qs = Ps.to) && void 0 !== qs ? qs : Xs(ss.state)) : new ls(this.source, 1, this.explicit)
      }
      map(ss) {
        if (ss.empty) return this;
        return (this.result.map ? this.result.map(this.result, ss) : this.result) ? new As(this.source, this.explicit, ss.mapPos(this.limit), this.result, ss.mapPos(this.from), ss.mapPos(this.to, 1)) : new ls(this.source, 0)
      }
      touches(ss) {
        return ss.changes.touchesRange(this.from, this.to)
      }
    }
    const fs = Ps.M.define({
        map: (ss, Ms) => ss.map((ss => ss.map(Ms)))
      }),
      Rs = Ps.P.define({
        create: () => ns.start(),
        update: (ss, Ms) => ss.update(Ms),
        provide: ss => [as.mb.from(ss, (ss => ss.tooltip)), as.h.contentAttributes.from(ss, (ss => ss.attrs))]
      });

    function ys(ss, Ms) {
      const qs = Ms.completion.apply || Ms.completion.label;
      let Ps = ss.state.field(Rs).active.find((ss => ss.source == Ms.source));
      return Ps instanceof As && ("string" == typeof qs ? ss.dispatch({
        ...Bs(ss.state, qs, Ps.from, Ps.to),
        annotations: os.of(Ms.completion)
      }) : qs(ss, Ms.completion, Ps.from, Ps.to), !0)
    }
    const Cs = ps(Rs, ys);

    function es(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
      return qs => {
        let Ps = qs.state.field(Rs, !1);
        if (!Ps || !Ps.open || Ps.open.disabled || Date.now() - Ps.open.timestamp < qs.state.facet(Us).interactionDelay) return !1;
        let Ys, bs = 1;
        "page" == Ms && (Ys = (0, as.y)(qs, Ps.open.tooltip)) && (bs = Math.max(2, Math.floor(Ys.dom.offsetHeight / Ys.dom.querySelector("li").offsetHeight) - 1));
        let {
          length: gs
        } = Ps.open.options, vs = Ps.open.selected > -1 ? Ps.open.selected + bs * (ss ? 1 : -1) : ss ? 0 : gs - 1;
        return vs < 0 ? vs = "page" == Ms ? 0 : gs - 1 : vs >= gs && (vs = "page" == Ms ? gs - 1 : 0), qs.dispatch({
          effects: Es.of(vs)
        }), !0
      }
    }
    const hs = ss => !!ss.state.field(Rs, !1) && (ss.dispatch({
      effects: Ds.of(!0)
    }), !0);
    class Ns {
      constructor(ss, Ms) {
        this.active = ss, this.context = Ms, this.time = Date.now(), this.updates = [], this.done = void 0
      }
    }
    const us = as.n.fromClass(class {
        constructor(ss) {
          this.view = ss, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = !1, this.composing = 0;
          for (let Ms of ss.state.field(Rs).active) Ms.isPending && this.startQuery(Ms)
        }
        update(ss) {
          let Ms = ss.state.field(Rs),
            qs = ss.state.facet(Us);
          if (!ss.selectionSet && !ss.docChanged && ss.startState.field(Rs) == Ms) return;
          let Ps = ss.transactions.some((ss => {
            let Ms = Ts(ss, qs);
            return 8 & Ms || (ss.selection || ss.docChanged) && !(3 & Ms)
          }));
          for (let gs = 0; gs < this.running.length; gs++) {
            let Ms = this.running[gs];
            if (Ps || Ms.context.abortOnDocChange && ss.docChanged || Ms.updates.length + ss.transactions.length > 50 && Date.now() - Ms.time > 1e3) {
              for (let ss of Ms.context.abortListeners) try {
                ss()
              } catch (bs) {
                (0, as.U)(this.view.state, bs)
              }
              Ms.context.abortListeners = null, this.running.splice(gs--, 1)
            } else Ms.updates.push(...ss.transactions)
          }
          this.debounceUpdate > -1 && clearTimeout(this.debounceUpdate), ss.transactions.some((ss => ss.effects.some((ss => ss.is(Ds))))) && (this.pendingStart = !0);
          let Ys = this.pendingStart ? 50 : qs.activateOnTypingDelay;
          if (this.debounceUpdate = Ms.active.some((ss => ss.isPending && !this.running.some((Ms => Ms.active.source == ss.source)))) ? setTimeout((() => this.startUpdate()), Ys) : -1, 0 != this.composing)
            for (let as of ss.transactions) as.isUserEvent("input.type") ? this.composing = 2 : 2 == this.composing && as.selection && (this.composing = 3)
        }
        startUpdate() {
          this.debounceUpdate = -1, this.pendingStart = !1;
          let {
            state: ss
          } = this.view, Ms = ss.field(Rs);
          for (let qs of Ms.active) qs.isPending && !this.running.some((ss => ss.active.source == qs.source)) && this.startQuery(qs);
          this.running.length && Ms.open && Ms.open.disabled && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(Us).updateSyncTime))
        }
        startQuery(ss) {
          let {
            state: Ms
          } = this.view, qs = Xs(Ms), Ps = new bs(Ms, qs, ss.explicit, this.view), Ys = new Ns(ss, Ps);
          this.running.push(Ys), Promise.resolve(ss.source(Ps)).then((ss => {
            Ys.context.aborted || (Ys.done = ss || null, this.scheduleAccept())
          }), (ss => {
            this.view.dispatch({
              effects: ts.of(null)
            }), (0, as.U)(this.view.state, ss)
          }))
        }
        scheduleAccept() {
          this.running.every((ss => void 0 !== ss.done)) ? this.accept() : this.debounceAccept < 0 && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(Us).updateSyncTime))
        }
        accept() {
          var ss;
          this.debounceAccept > -1 && clearTimeout(this.debounceAccept), this.debounceAccept = -1;
          let Ms = [],
            qs = this.view.state.facet(Us),
            Ps = this.view.state.field(Rs);
          for (let as = 0; as < this.running.length; as++) {
            let Ys = this.running[as];
            if (void 0 === Ys.done) continue;
            if (this.running.splice(as--, 1), Ys.done) {
              let Ps = Xs(Ys.updates.length ? Ys.updates[0].startState : this.view.state),
                as = Math.min(Ps, Ys.done.from + (Ys.active.explicit ? 0 : 1)),
                bs = new As(Ys.active.source, Ys.active.explicit, as, Ys.done, Ys.done.from, null !== (ss = Ys.done.to) && void 0 !== ss ? ss : Ps);
              for (let ss of Ys.updates) bs = bs.update(ss, qs);
              if (bs.hasResult()) {
                Ms.push(bs);
                continue
              }
            }
            let bs = Ps.active.find((ss => ss.source == Ys.active.source));
            if (bs && bs.isPending)
              if (null == Ys.done) {
                let ss = new ls(Ys.active.source, 0);
                for (let Ms of Ys.updates) ss = ss.update(Ms, qs);
                ss.isPending || Ms.push(ss)
              } else this.startQuery(bs)
          }(Ms.length || Ps.open && Ps.open.disabled) && this.view.dispatch({
            effects: fs.of(Ms)
          })
        }
      }, {
        eventHandlers: {
          blur(ss) {
            let Ms = this.view.state.field(Rs, !1);
            if (Ms && Ms.tooltip && this.view.state.facet(Us).closeOnBlur) {
              let qs = Ms.open && (0, as.y)(this.view, Ms.open.tooltip);
              qs && qs.dom.contains(ss.relatedTarget) || setTimeout((() => this.view.dispatch({
                effects: ts.of(null)
              })), 10)
            }
          },
          compositionstart() {
            this.composing = 1
          },
          compositionend() {
            3 == this.composing && setTimeout((() => this.view.dispatch({
              effects: Ds.of(!1)
            })), 20), this.composing = 0
          }
        }
      }),
      Vs = "object" == typeof navigator && /Win/.test(navigator.platform),
      ws = Ps.x.highest(as.h.domEventHandlers({
        keydown(ss, Ms) {
          let qs = Ms.state.field(Rs, !1);
          if (!qs || !qs.open || qs.open.disabled || qs.open.selected < 0 || ss.key.length > 1 || ss.ctrlKey && (!Vs || !ss.altKey) || ss.metaKey) return !1;
          let Ps = qs.open.options[qs.open.selected],
            as = qs.active.find((ss => ss.source == Ps.source)),
            Ys = Ps.completion.commitCharacters || as.result.commitCharacters;
          return Ys && Ys.indexOf(ss.key) > -1 && ys(Ms, Ps), !1
        }
      })),
      rs = as.h.baseTheme({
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
      constructor(ss, Ms, qs, Ps) {
        this.field = ss, this.line = Ms, this.from = qs, this.to = Ps
      }
    }
    class sM {
      constructor(ss, Ms, qs) {
        this.field = ss, this.from = Ms, this.to = qs
      }
      map(ss) {
        let Ms = ss.mapPos(this.from, -1, Ps.u.TrackDel),
          qs = ss.mapPos(this.to, 1, Ps.u.TrackDel);
        return null == Ms || null == qs ? null : new sM(this.field, Ms, qs)
      }
    }
    class MM {
      constructor(ss, Ms) {
        this.lines = ss, this.fieldPositions = Ms
      }
      instantiate(ss, Ms) {
        let qs = [],
          Ps = [Ms],
          as = ss.doc.lineAt(Ms),
          bs = /^\s*/.exec(as.text)[0];
        for (let vs of this.lines) {
          if (qs.length) {
            let qs = bs,
              as = /^\t*/.exec(vs)[0].length;
            for (let Ms = 0; Ms < as; Ms++) qs += ss.facet(Ys.eb);
            Ps.push(Ms + qs.length - as), vs = qs + vs.slice(as)
          }
          qs.push(vs), Ms += vs.length + 1
        }
        let gs = this.fieldPositions.map((ss => new sM(ss.field, Ps[ss.line] + ss.from, Ps[ss.line] + ss.to)));
        return {
          text: qs,
          GJ: gs
        }
      }
      static parse(ss) {
        let Ms, qs = [],
          Ps = [],
          as = [];
        for (let Ys of ss.split(/\r\n?|\n/)) {
          for (; Ms = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(Ys);) {
            let ss = Ms[1] ? +Ms[1] : null,
              bs = Ms[2] || Ms[3] || "",
              gs = -1,
              vs = bs.replace(/\\[{}]/g, (ss => ss[1]));
            for (let Ms = 0; Ms < qs.length; Ms++)(null != ss ? qs[Ms].seq == ss : vs && qs[Ms].name == vs) && (gs = Ms);
            if (gs < 0) {
              let Ms = 0;
              for (; Ms < qs.length && (null == ss || null != qs[Ms].seq && qs[Ms].seq < ss);) Ms++;
              qs.splice(Ms, 0, {
                seq: ss,
                name: vs
              }), gs = Ms;
              for (let ss of as) ss.field >= gs && ss.field++
            }
            for (let qs of as)
              if (qs.line == Ps.length && qs.from > Ms.index) {
                let ss = Ms[2] ? 3 + (Ms[1] || "").length : 2;
                qs.from -= ss, qs.to -= ss
              } as.push(new ms(gs, Ps.length, Ms.index, Ms.index + vs.length)), Ys = Ys.slice(0, Ms.index) + bs + Ys.slice(Ms.index + Ms[0].length)
          }
          Ys = Ys.replace(/\\([{}])/g, ((ss, Ms, qs) => {
            for (let Ys of as) Ys.line == Ps.length && Ys.from > qs && (Ys.from--, Ys.to--);
            return Ms
          })), Ps.push(Ys)
        }
        return new MM(Ps, as)
      }
    }
    let qM = as.e.widget({
        widget: new class extends as.p {
          toDOM() {
            let ss = document.createElement("span");
            return ss.className = "cm-snippetFieldPosition", ss
          }
          ignoreEvent() {
            return !1
          }
        }
      }),
      PM = as.e.mark({
        class: "cm-snippetField"
      });
    class aM {
      constructor(ss, Ms) {
        this.GJ = ss, this.active = Ms, this.deco = as.e.set(ss.map((ss => (ss.from == ss.to ? qM : PM).range(ss.from, ss.to))), !0)
      }
      map(ss) {
        let Ms = [];
        for (let qs of this.GJ) {
          let Ps = qs.map(ss);
          if (!Ps) return null;
          Ms.push(Ps)
        }
        return new aM(Ms, this.active)
      }
      selectionInsideField(ss) {
        return ss.GJ.every((ss => this.GJ.some((Ms => Ms.field == this.active && Ms.from <= ss.from && Ms.to >= ss.to))))
      }
    }
    const YM = Ps.M.define({
        map: (ss, Ms) => ss && ss.map(Ms)
      }),
      bM = Ps.M.define(),
      gM = Ps.P.define({
        create: () => null,
        update(ss, Ms) {
          for (let qs of Ms.effects) {
            if (qs.is(YM)) return qs.value;
            if (qs.is(bM) && ss) return new aM(ss.GJ, qs.value)
          }
          return ss && Ms.docChanged && (ss = ss.map(Ms.changes)), ss && Ms.selection && !ss.selectionInsideField(Ms.selection) && (ss = null), ss
        },
        provide: ss => as.h.AP.from(ss, (ss => ss ? ss.deco : as.e.none))
      });

    function vM(ss, Ms) {
      return Ps.k.create(ss.filter((ss => ss.field == Ms)).map((ss => Ps.k.range(ss.from, ss.to))))
    }

    function FM(ss) {
      let Ms = MM.parse(ss);
      return (ss, qs, as, Ys) => {
        let {
          text: bs,
          GJ: gs
        } = Ms.instantiate(ss.state, as), {
          main: vs
        } = ss.state.selection, Fs = {
          changes: {
            from: as,
            to: Ys == vs.from ? vs.to : Ys,
            insert: Ps.T.of(bs)
          },
          scrollIntoView: !0,
          annotations: qs ? [os.of(qs), Ps.X.userEvent.of("input.complete")] : void 0
        };
        if (gs.length && (Fs.selection = vM(gs, 0)), gs.some((ss => ss.field > 0))) {
          let Ms = new aM(gs, 0),
            qs = Fs.effects = [YM.of(Ms)];
          void 0 === ss.state.field(gM, !1) && qs.push(Ps.M.appendConfig.of([gM, oM, OM, rs]))
        }
        ss.dispatch(ss.state.update(Fs))
      }
    }

    function zM(ss) {
      return Ms => {
        let {
          state: qs,
          dispatch: Ps
        } = Ms, as = qs.field(gM, !1);
        if (!as || ss < 0 && 0 == as.active) return !1;
        let Ys = as.active + ss,
          bs = ss > 0 && !as.GJ.some((Ms => Ms.field == Ys + ss));
        return Ps(qs.update({
          selection: vM(as.GJ, Ys),
          effects: YM.of(bs ? null : new aM(as.GJ, Ys)),
          scrollIntoView: !0
        })), !0
      }
    }
    const XM = [{
        key: "Tab",
        run: zM(1),
        shift: zM(-1)
      }, {
        key: "Escape",
        run: ss => {
          let {
            state: Ms,
            dispatch: qs
          } = ss;
          return !!Ms.field(gM, !1) && (qs(Ms.update({
            effects: YM.of(null)
          })), !0)
        }
      }],
      dM = Ps.q.define({
        combine: ss => ss.length ? ss[0] : XM
      }),
      oM = Ps.x.highest(as.O.compute([dM], (ss => ss.facet(dM))));

    function BM(ss, Ms) {
      return {
        ...Ms,
        apply: FM(ss)
      }
    }
    const OM = as.h.domEventHandlers({
      mousedown(ss, Ms) {
        let qs, Ps = Ms.state.field(gM, !1);
        if (!Ps || null == (qs = Ms.posAtCoords({
            x: ss.clientX,
            y: ss.clientY
          }))) return !1;
        let as = Ps.GJ.find((ss => ss.from <= qs && ss.to >= qs));
        return !(!as || as.field == Ps.active) && (Ms.dispatch({
          selection: vM(Ps.GJ, as.field),
          effects: YM.of(Ps.GJ.some((ss => ss.field > as.field)) ? new aM(Ps.GJ, as.field) : null),
          scrollIntoView: !0
        }), !0)
      }
    });
    const JM = {
        brackets: ["(", "[", "{", "'", '"'],
        before: ")]}:;>",
        stringPrefixes: []
      },
      iM = Ps.M.define({
        map(ss, Ms) {
          let qs = Ms.mapPos(ss, -1, Ps.u.TrackAfter);
          return null == qs ? void 0 : qs
        }
      }),
      DM = new class extends Ps.J {};
    DM.startSide = 1, DM.endSide = -1;
    const tM = Ps.P.define({
      create: () => Ps.F.empty,
      update(ss, Ms) {
        if (ss = ss.map(Ms.changes), Ms.selection) {
          let qs = Ms.state.doc.lineAt(Ms.selection.main.head);
          ss = ss.update({
            filter: ss => ss >= qs.from && ss <= qs.to
          })
        }
        for (let qs of Ms.effects) qs.is(iM) && (ss = ss.update({
          add: [DM.range(qs.value, qs.value + 1)]
        }));
        return ss
      }
    });

    function GM() {
      return [EM, tM]
    }
    const ZM = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";

    function UM(ss) {
      for (let Ms = 0; Ms < 16; Ms += 2)
        if (ZM.charCodeAt(Ms) == ss) return ZM.charAt(Ms + 1);
      return (0, Ps.mb)(ss < 128 ? ss : ss + 1)
    }

    function QM(ss, Ms) {
      return ss.languageDataAt("closeBrackets", Ms)[0] || JM
    }
    const WM = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      EM = as.h.inputHandler.of(((ss, Ms, qs, as) => {
        if ((WM ? ss.composing : ss.compositionStarted) || ss.state.readOnly) return !1;
        let Ys = ss.state.selection.main;
        if (as.length > 2 || 2 == as.length && 1 == (0, Ps.$)((0, Ps.Z)(as, 0)) || Ms != Ys.from || qs != Ys.to) return !1;
        let bs = function(ss, Ms) {
          let qs = QM(ss, ss.selection.main.head),
            as = qs.brackets || JM.brackets;
          for (let Ys of as) {
            let bs = UM((0, Ps.Z)(Ys, 0));
            if (Ms == Ys) return bs == Ys ? nM(ss, Ys, as.indexOf(Ys + Ys + Ys) > -1, qs) : HM(ss, Ys, bs, qs.before || JM.before);
            if (Ms == bs && SM(ss, ss.selection.main.from)) return KM(ss, Ys, bs)
          }
          return null
        }(ss.state, as);
        return !!bs && (ss.dispatch(bs), !0)
      })),
      cM = [{
        key: "Backspace",
        run: ss => {
          let {
            state: Ms,
            dispatch: qs
          } = ss;
          if (Ms.readOnly) return !1;
          let as = QM(Ms, Ms.selection.main.head).brackets || JM.brackets,
            Ys = null,
            bs = Ms.changeByRange((ss => {
              if (ss.empty) {
                let qs = function(ss, Ms) {
                  let qs = ss.sliceString(Ms - 2, Ms);
                  return (0, Ps.$)((0, Ps.Z)(qs, 0)) == qs.length ? qs : qs.slice(1)
                }(Ms.doc, ss.head);
                for (let Ys of as)
                  if (Ys == qs && pM(Ms.doc, ss.head) == UM((0, Ps.Z)(Ys, 0))) return {
                    changes: {
                      from: ss.head - Ys.length,
                      to: ss.head + Ys.length
                    },
                    range: Ps.k.cursor(ss.head - Ys.length)
                  }
              }
              return {
                range: Ys = ss
              }
            }));
          return Ys || qs(Ms.update(bs, {
            scrollIntoView: !0,
            userEvent: "delete.backward"
          })), !Ys
        }
      }];

    function SM(ss, Ms) {
      let qs = !1;
      return ss.field(tM).between(0, ss.doc.length, (ss => {
        ss == Ms && (qs = !0)
      })), qs
    }

    function pM(ss, Ms) {
      let qs = ss.sliceString(Ms, Ms + 2);
      return qs.slice(0, (0, Ps.$)((0, Ps.Z)(qs, 0)))
    }

    function HM(ss, Ms, qs, as) {
      let Ys = null,
        bs = ss.changeByRange((bs => {
          if (!bs.empty) return {
            changes: [{
              insert: Ms,
              from: bs.from
            }, {
              insert: qs,
              from: bs.to
            }],
            effects: iM.of(bs.to + Ms.length),
            range: Ps.k.range(bs.anchor + Ms.length, bs.head + Ms.length)
          };
          let gs = pM(ss.doc, bs.head);
          return !gs || /\s/.test(gs) || as.indexOf(gs) > -1 ? {
            changes: {
              insert: Ms + qs,
              from: bs.head
            },
            effects: iM.of(bs.head + Ms.length),
            range: Ps.k.cursor(bs.head + Ms.length)
          } : {
            range: Ys = bs
          }
        }));
      return Ys ? null : ss.update(bs, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function KM(ss, Ms, qs) {
      let as = null,
        Ys = ss.changeByRange((Ms => Ms.empty && pM(ss.doc, Ms.head) == qs ? {
          changes: {
            from: Ms.head,
            to: Ms.head + qs.length,
            insert: qs
          },
          range: Ps.k.cursor(Ms.head + qs.length)
        } : as = {
          range: Ms
        }));
      return as ? null : ss.update(Ys, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function nM(ss, Ms, qs, as) {
      let bs = as.stringPrefixes || JM.stringPrefixes,
        gs = null,
        vs = ss.changeByRange((as => {
          if (!as.empty) return {
            changes: [{
              insert: Ms,
              from: as.from
            }, {
              insert: Ms,
              from: as.to
            }],
            effects: iM.of(as.to + Ms.length),
            range: Ps.k.range(as.anchor + Ms.length, as.head + Ms.length)
          };
          let vs, Fs = as.head,
            zs = pM(ss.doc, Fs);
          if (zs == Ms) {
            if (IM(ss, Fs)) return {
              changes: {
                insert: Ms + Ms,
                from: Fs
              },
              effects: iM.of(Fs + Ms.length),
              range: Ps.k.cursor(Fs + Ms.length)
            };
            if (SM(ss, Fs)) {
              let as = qs && ss.sliceDoc(Fs, Fs + 3 * Ms.length) == Ms + Ms + Ms ? Ms + Ms + Ms : Ms;
              return {
                changes: {
                  from: Fs,
                  to: Fs + as.length,
                  insert: as
                },
                range: Ps.k.cursor(Fs + as.length)
              }
            }
          } else {
            if (qs && ss.sliceDoc(Fs - 2 * Ms.length, Fs) == Ms + Ms && (vs = kM(ss, Fs - 2 * Ms.length, bs)) > -1 && IM(ss, vs)) return {
              changes: {
                insert: Ms + Ms + Ms + Ms,
                from: Fs
              },
              effects: iM.of(Fs + Ms.length),
              range: Ps.k.cursor(Fs + Ms.length)
            };
            if (ss.charCategorizer(Fs)(zs) != Ps.i.Word && kM(ss, Fs, bs) > -1 && ! function(ss, Ms, qs, Ps) {
                let as = (0, Ys.pb)(ss).resolveInner(Ms, -1),
                  bs = Ps.reduce(((ss, Ms) => Math.max(ss, Ms.length)), 0);
                for (let Ys = 0; Ys < 5; Ys++) {
                  let Ys = ss.sliceDoc(as.from, Math.min(as.to, as.from + qs.length + bs)),
                    gs = Ys.indexOf(qs);
                  if (!gs || gs > -1 && Ps.indexOf(Ys.slice(0, gs)) > -1) {
                    let Ms = as.firstChild;
                    for (; Ms && Ms.from == as.from && Ms.to - Ms.from > qs.length + gs;) {
                      if (ss.sliceDoc(Ms.to - qs.length, Ms.to) == qs) return !1;
                      Ms = Ms.firstChild
                    }
                    return !0
                  }
                  let vs = as.to == Ms && as.parent;
                  if (!vs) break;
                  as = vs
                }
                return !1
              }(ss, Fs, Ms, bs)) return {
              changes: {
                insert: Ms + Ms,
                from: Fs
              },
              effects: iM.of(Fs + Ms.length),
              range: Ps.k.cursor(Fs + Ms.length)
            }
          }
          return {
            range: gs = as
          }
        }));
      return gs ? null : ss.update(vs, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function IM(ss, Ms) {
      let qs = (0, Ys.pb)(ss).resolveInner(Ms + 1);
      return qs.parent && qs.from == Ms
    }

    function kM(ss, Ms, qs) {
      let as = ss.charCategorizer(Ms);
      if (as(ss.sliceDoc(Ms - 1, Ms)) != Ps.i.Word) return Ms;
      for (let Ys of qs) {
        let qs = Ms - Ys.length;
        if (ss.sliceDoc(qs, Ms) == Ys && as(ss.sliceDoc(qs - 1, qs)) != Ps.i.Word) return qs
      }
      return -1
    }

    function xM() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [ws, Rs, Us.of(ss), us, TM, rs]
    }
    const LM = [{
        key: "Ctrl-Space",
        run: hs
      }, {
        mac: "Alt-`",
        run: hs
      }, {
        mac: "Alt-i",
        run: hs
      }, {
        key: "Escape",
        run: ss => {
          let Ms = ss.state.field(Rs, !1);
          return !(!Ms || !Ms.active.some((ss => 0 != ss.state))) && (ss.dispatch({
            effects: ts.of(null)
          }), !0)
        }
      }, {
        key: "ArrowDown",
        run: es(!0)
      }, {
        key: "ArrowUp",
        run: es(!1)
      }, {
        key: "PageDown",
        run: es(!0, "page")
      }, {
        key: "PageUp",
        run: es(!1, "page")
      }, {
        key: "Enter",
        run: ss => {
          let Ms = ss.state.field(Rs, !1);
          return !(ss.state.readOnly || !Ms || !Ms.open || Ms.open.selected < 0 || Ms.open.disabled || Date.now() - Ms.open.timestamp < ss.state.facet(Us).interactionDelay) && ys(ss, Ms.open.options[Ms.open.selected])
        }
      }],
      TM = Ps.x.highest(as.O.computeN([Us], (ss => ss.facet(Us).defaultKeymap ? [LM] : [])))
  },
  56223: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Fs,
      f: () => ds,
      g: () => zs,
      j: () => Xs
    });
    var Ps = qs(56083);
    class as {
      constructor(ss, Ms, qs, Ps) {
        this.origin = ss, this.changes = Ms, this.effects = qs, this.clientID = Ps
      }
    }
    class Ys {
      constructor(ss, Ms) {
        this.version = ss, this.unconfirmed = Ms
      }
    }
    const bs = Ps.q.define({
        combine(ss) {
          let Ms = (0, Ps.bb)(ss, {
            startVersion: 0,
            clientID: null,
            sharedEffects: () => []
          }, {
            generatedID: ss => ss
          });
          return null == Ms.clientID && (Ms.clientID = ss.length && ss[0].generatedID || ""), Ms
        }
      }),
      gs = Ps.d.define(),
      vs = Ps.P.define({
        create: ss => new Ys(ss.facet(bs).startVersion, []),
        update(ss, Ms) {
          let qs = Ms.annotation(gs);
          if (qs) return qs;
          let {
            sharedEffects: Ps,
            clientID: vs
          } = Ms.startState.facet(bs), Fs = Ps(Ms);
          return Fs.length || !Ms.changes.empty ? new Ys(ss.version, ss.unconfirmed.concat(new as(Ms, Ms.changes, Fs, vs))) : ss
        }
      });

    function Fs() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [vs, bs.of(Object.assign({
        generatedID: Math.floor(1e9 * Math.random()).toString(36)
      }, ss))]
    }

    function zs(ss, Ms) {
      let {
        version: qs,
        unconfirmed: Fs
      } = ss.field(vs), {
        clientID: zs
      } = ss.facet(bs);
      qs += Ms.length;
      let Xs = [],
        ds = null,
        os = 0;
      for (let as of Ms) {
        let ss = os < Fs.length ? Fs[os] : null;
        ss && ss.clientID == as.clientID ? (ds && (ds = ds.map(ss.changes, !0)), Xs = Ps.M.mapEffects(Xs, as.changes), os++) : (Xs = Ps.M.mapEffects(Xs, as.changes), as.effects && (Xs = Xs.concat(as.effects)), ds = ds ? ds.compose(as.changes) : as.changes)
      }
      if (os && (Fs = Fs.slice(os)), Fs.length && (ds && (Fs = Fs.map((ss => {
          let Ms = ss.changes.map(ds);
          return ds = ds.map(ss.changes, !0), new as(ss.origin, Ms, Ps.M.mapEffects(ss.effects, ds), zs)
        }))), Xs.length)) {
        let ss = Fs.reduce(((ss, Ms) => ss.compose(Ms.changes)), Ps.ChangeSet.empty(Fs[0].changes.length));
        Xs = Ps.M.mapEffects(Xs, ss)
      }
      return ds ? ss.update({
        changes: ds,
        effects: Xs,
        annotations: [Ps.X.addToHistory.of(!1), Ps.X.remote.of(!0), gs.of(new Ys(qs, Fs))],
        filter: !1
      }) : ss.update({
        annotations: [gs.of(new Ys(qs, Fs))]
      })
    }

    function Xs(ss) {
      return ss.field(vs).unconfirmed
    }

    function ds(ss) {
      return ss.field(vs).version
    }
  },
  56121: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => iM
    });
    var Ps = qs(56111);
    class as {
      constructor(ss, Ms, qs, Ps, as, Ys, bs, gs, vs) {
        let Fs = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          zs = arguments.length > 10 ? arguments[10] : void 0;
        this.p = ss, this.stack = Ms, this.state = qs, this.reducePos = Ps, this.pos = as, this.score = Ys, this.buffer = bs, this.bufferBase = gs, this.curContext = vs, this.lookAhead = Fs, this.parent = zs
      }
      toString() {
        return `[${this.stack.filter(((ss,Ms)=>Ms%3==0)).concat(this.state)}]@${this.pos}${this.score?"!"+this.score:""}`
      }
      static start(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Ps = ss.parser.context;
        return new as(ss, [], Ms, qs, qs, 0, [], 0, Ps ? new Ys(Ps, Ps.start) : null, 0, null)
      }
      get context() {
        return this.curContext ? this.curContext.context : null
      }
      pushState(ss, Ms) {
        this.stack.push(this.state, Ms, this.bufferBase + this.buffer.length), this.state = ss
      }
      reduce(ss) {
        var Ms;
        let qs = ss >> 19,
          Ps = 65535 & ss,
          {
            parser: as
          } = this.p,
          Ys = this.reducePos < this.pos - 25 && this.setLookAhead(this.pos),
          bs = as.dynamicPrecedence(Ps);
        if (bs && (this.score += bs), 0 == qs) return this.pushState(as.getGoto(this.state, Ps, !0), this.reducePos), Ps < as.minRepeatTerm && this.storeNode(Ps, this.reducePos, this.reducePos, Ys ? 8 : 4, !0), void this.reduceContext(Ps, this.reducePos);
        let gs = this.stack.length - 3 * (qs - 1) - (262144 & ss ? 6 : 0),
          vs = gs ? this.stack[gs - 2] : this.p.GJ[0].from,
          Fs = this.reducePos - vs;
        Fs >= 2e3 && !(null === (Ms = this.p.parser.nodeSet.types[Ps]) || void 0 === Ms ? void 0 : Ms.isAnonymous) && (vs == this.p.lastBigReductionStart ? (this.p.bigReductionCount++, this.p.lastBigReductionSize = Fs) : this.p.lastBigReductionSize < Fs && (this.p.bigReductionCount = 1, this.p.lastBigReductionStart = vs, this.p.lastBigReductionSize = Fs));
        let zs = gs ? this.stack[gs - 1] : 0,
          Xs = this.bufferBase + this.buffer.length - zs;
        if (Ps < as.minRepeatTerm || 131072 & ss) {
          let ss = as.stateFlag(this.state, 1) ? this.pos : this.reducePos;
          this.storeNode(Ps, vs, ss, Xs + 4, !0)
        }
        if (262144 & ss) this.state = this.stack[gs];
        else {
          let ss = this.stack[gs - 3];
          this.state = as.getGoto(ss, Ps, !0)
        }
        for (; this.stack.length > gs;) this.stack.pop();
        this.reduceContext(Ps, vs)
      }
      storeNode(ss, Ms, qs) {
        let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
          as = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (0 == ss && (!this.stack.length || this.stack[this.stack.length - 1] < this.buffer.length + this.bufferBase)) {
          let ss = this,
            Ps = this.buffer.length;
          if (0 == Ps && ss.parent && (Ps = ss.bufferBase - ss.parent.bufferBase, ss = ss.parent), Ps > 0 && 0 == ss.buffer[Ps - 4] && ss.buffer[Ps - 1] > -1) {
            if (Ms == qs) return;
            if (ss.buffer[Ps - 2] >= Ms) return void(ss.buffer[Ps - 2] = qs)
          }
        }
        if (as && this.pos != qs) {
          let as = this.buffer.length;
          if (as > 0 && (0 != this.buffer[as - 4] || this.buffer[as - 1] < 0)) {
            let ss = !1;
            for (let Ms = as; Ms > 0 && this.buffer[Ms - 2] > qs; Ms -= 4)
              if (this.buffer[Ms - 1] >= 0) {
                ss = !0;
                break
              } if (ss)
              for (; as > 0 && this.buffer[as - 2] > qs;) this.buffer[as] = this.buffer[as - 4], this.buffer[as + 1] = this.buffer[as - 3], this.buffer[as + 2] = this.buffer[as - 2], this.buffer[as + 3] = this.buffer[as - 1], as -= 4, Ps > 4 && (Ps -= 4)
          }
          this.buffer[as] = ss, this.buffer[as + 1] = Ms, this.buffer[as + 2] = qs, this.buffer[as + 3] = Ps
        } else this.buffer.push(ss, Ms, qs, Ps)
      }
      shift(ss, Ms, qs, Ps) {
        if (131072 & ss) this.pushState(65535 & ss, this.pos);
        else if (0 == (262144 & ss)) {
          let as = ss,
            {
              parser: Ys
            } = this.p;
          this.pos = Ps;
          let bs = Ys.stateFlag(as, 1);
          !bs && (Ps > qs || Ms <= Ys.maxNode) && (this.reducePos = Ps), this.pushState(as, bs ? qs : Math.min(qs, this.reducePos)), this.shiftContext(Ms, qs), Ms <= Ys.maxNode && this.buffer.push(Ms, qs, Ps, 4)
        } else this.pos = Ps, this.shiftContext(Ms, qs), Ms <= this.p.parser.maxNode && this.buffer.push(Ms, qs, Ps, 4)
      }
      apply(ss, Ms, qs, Ps) {
        65536 & ss ? this.reduce(ss) : this.shift(ss, Ms, qs, Ps)
      }
      useNode(ss, Ms) {
        let qs = this.p.reused.length - 1;
        (qs < 0 || this.p.reused[qs] != ss) && (this.p.reused.push(ss), qs++);
        let Ps = this.pos;
        this.reducePos = this.pos = Ps + ss.length, this.pushState(Ms, Ps), this.buffer.push(qs, Ps, this.reducePos, -1), this.curContext && this.updateContext(this.curContext.tracker.reuse(this.curContext.context, ss, this, this.p.stream.reset(this.pos - ss.length)))
      }
      split() {
        let ss = this,
          Ms = ss.buffer.length;
        for (; Ms > 0 && ss.buffer[Ms - 2] > ss.reducePos;) Ms -= 4;
        let qs = ss.buffer.slice(Ms),
          Ps = ss.bufferBase + Ms;
        for (; ss && Ps == ss.bufferBase;) ss = ss.parent;
        return new as(this.p, this.stack.slice(), this.state, this.reducePos, this.pos, this.score, qs, Ps, this.curContext, this.lookAhead, ss)
      }
      recoverByDelete(ss, Ms) {
        let qs = ss <= this.p.parser.maxNode;
        qs && this.storeNode(ss, this.pos, Ms, 4), this.storeNode(0, this.pos, Ms, qs ? 8 : 4), this.pos = this.reducePos = Ms, this.score -= 190
      }
      canShift(ss) {
        for (let Ms = new bs(this);;) {
          let qs = this.p.parser.stateSlot(Ms.state, 4) || this.p.parser.hasAction(Ms.state, ss);
          if (0 == qs) return !1;
          if (0 == (65536 & qs)) return !0;
          Ms.reduce(qs)
        }
      }
      recoverByInsert(ss) {
        if (this.stack.length >= 300) return [];
        let Ms = this.p.parser.nextStates(this.state);
        if (Ms.length > 8 || this.stack.length >= 120) {
          let qs = [];
          for (let Ps, as = 0; as < Ms.length; as += 2)(Ps = Ms[as + 1]) != this.state && this.p.parser.hasAction(Ps, ss) && qs.push(Ms[as], Ps);
          if (this.stack.length < 120)
            for (let ss = 0; qs.length < 8 && ss < Ms.length; ss += 2) {
              let Ps = Ms[ss + 1];
              qs.some(((ss, Ms) => 1 & Ms && ss == Ps)) || qs.push(Ms[ss], Ps)
            }
          Ms = qs
        }
        let qs = [];
        for (let Ps = 0; Ps < Ms.length && qs.length < 4; Ps += 2) {
          let ss = Ms[Ps + 1];
          if (ss == this.state) continue;
          let as = this.split();
          as.pushState(ss, this.pos), as.storeNode(0, as.pos, as.pos, 4, !0), as.shiftContext(Ms[Ps], this.pos), as.reducePos = this.pos, as.score -= 200, qs.push(as)
        }
        return qs
      }
      forceReduce() {
        let {
          parser: ss
        } = this.p, Ms = ss.stateSlot(this.state, 5);
        if (0 == (65536 & Ms)) return !1;
        if (!ss.validAction(this.state, Ms)) {
          let qs = Ms >> 19,
            Ps = 65535 & Ms,
            as = this.stack.length - 3 * qs;
          if (as < 0 || ss.getGoto(this.stack[as], Ps, !1) < 0) {
            let ss = this.findForcedReduction();
            if (null == ss) return !1;
            Ms = ss
          }
          this.storeNode(0, this.pos, this.pos, 4, !0), this.score -= 100
        }
        return this.reducePos = this.pos, this.reduce(Ms), !0
      }
      findForcedReduction() {
        let {
          parser: ss
        } = this.p, Ms = [], qs = (Ps, as) => {
          if (!Ms.includes(Ps)) return Ms.push(Ps), ss.allActions(Ps, (Ms => {
            if (393216 & Ms);
            else if (65536 & Ms) {
              let qs = (Ms >> 19) - as;
              if (qs > 1) {
                let Ps = 65535 & Ms,
                  as = this.stack.length - 3 * qs;
                if (as >= 0 && ss.getGoto(this.stack[as], Ps, !1) >= 0) return qs << 19 | 65536 | Ps
              }
            } else {
              let ss = qs(Ms, as + 1);
              if (null != ss) return ss
            }
          }))
        };
        return qs(this.state, 0)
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
        for (let Ms = 0; Ms < this.stack.length; Ms += 3)
          if (this.stack[Ms] != ss.stack[Ms]) return !1;
        return !0
      }
      get parser() {
        return this.p.parser
      }
      dialectEnabled(ss) {
        return this.p.parser.dialect.flags[ss]
      }
      shiftContext(ss, Ms) {
        this.curContext && this.updateContext(this.curContext.tracker.shift(this.curContext.context, ss, this, this.p.stream.reset(Ms)))
      }
      reduceContext(ss, Ms) {
        this.curContext && this.updateContext(this.curContext.tracker.reduce(this.curContext.context, ss, this, this.p.stream.reset(Ms)))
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
          let Ms = new Ys(this.curContext.tracker, ss);
          Ms.hash != this.curContext.hash && this.emitContext(), this.curContext = Ms
        }
      }
      setLookAhead(ss) {
        return !(ss <= this.lookAhead) && (this.emitLookAhead(), this.lookAhead = ss, !0)
      }
      close() {
        this.curContext && this.curContext.tracker.strict && this.emitContext(), this.lookAhead > 0 && this.emitLookAhead()
      }
    }
    class Ys {
      constructor(ss, Ms) {
        this.tracker = ss, this.context = Ms, this.hash = ss.strict ? ss.hash(Ms) : 0
      }
    }
    class bs {
      constructor(ss) {
        this.start = ss, this.state = ss.state, this.stack = ss.stack, this.base = this.stack.length
      }
      reduce(ss) {
        let Ms = 65535 & ss,
          qs = ss >> 19;
        0 == qs ? (this.stack == this.start.stack && (this.stack = this.stack.slice()), this.stack.push(this.state, 0, 0), this.base += 3) : this.base -= 3 * (qs - 1);
        let Ps = this.start.p.parser.getGoto(this.stack[this.base - 3], Ms, !0);
        this.state = Ps
      }
    }
    class gs {
      constructor(ss, Ms, qs) {
        this.stack = ss, this.pos = Ms, this.index = qs, this.buffer = ss.buffer, 0 == this.index && this.maybeNext()
      }
      static create(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss.bufferBase + ss.buffer.length;
        return new gs(ss, Ms, Ms - ss.bufferBase)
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
        return new gs(this.stack, this.pos, this.index)
      }
    }

    function vs(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uint16Array;
      if ("string" != typeof ss) return ss;
      let qs = null;
      for (let Ps = 0, as = 0; Ps < ss.length;) {
        let Ys = 0;
        for (;;) {
          let Ms = ss.charCodeAt(Ps++),
            qs = !1;
          if (126 == Ms) {
            Ys = 65535;
            break
          }
          Ms >= 92 && Ms--, Ms >= 34 && Ms--;
          let as = Ms - 32;
          if (as >= 46 && (as -= 46, qs = !0), Ys += as, qs) break;
          Ys *= 46
        }
        qs ? qs[as++] = Ys : qs = new Ms(Ys)
      }
      return qs
    }
    class Fs {
      constructor() {
        this.start = -1, this.value = -1, this.end = -1, this.extended = -1, this.lookAhead = 0, this.mask = 0, this.context = 0
      }
    }
    const zs = new Fs;
    class Xs {
      constructor(ss, Ms) {
        this.input = ss, this.GJ = Ms, this.chunk = "", this.chunkOff = 0, this.chunk2 = "", this.chunk2Pos = 0, this.next = -1, this.token = zs, this.rangeIndex = 0, this.pos = this.chunkPos = Ms[0].from, this.range = Ms[0], this.end = Ms[Ms.length - 1].to, this.readNext()
      }
      resolveOffset(ss, Ms) {
        let qs = this.range,
          Ps = this.rangeIndex,
          as = this.pos + ss;
        for (; as < qs.from;) {
          if (!Ps) return null;
          let ss = this.GJ[--Ps];
          as -= qs.from - ss.to, qs = ss
        }
        for (; Ms < 0 ? as > qs.to : as >= qs.to;) {
          if (Ps == this.GJ.length - 1) return null;
          let ss = this.GJ[++Ps];
          as += ss.from - qs.to, qs = ss
        }
        return as
      }
      clipPos(ss) {
        if (ss >= this.range.from && ss < this.range.to) return ss;
        for (let Ms of this.GJ)
          if (Ms.to > ss) return Math.max(ss, Ms.from);
        return this.end
      }
      peek(ss) {
        let Ms, qs, Ps = this.chunkOff + ss;
        if (Ps >= 0 && Ps < this.chunk.length) Ms = this.pos + ss, qs = this.chunk.charCodeAt(Ps);
        else {
          let Ps = this.resolveOffset(ss, 1);
          if (null == Ps) return -1;
          if (Ms = Ps, Ms >= this.chunk2Pos && Ms < this.chunk2Pos + this.chunk2.length) qs = this.chunk2.charCodeAt(Ms - this.chunk2Pos);
          else {
            let ss = this.rangeIndex,
              Ps = this.range;
            for (; Ps.to <= Ms;) Ps = this.GJ[++ss];
            this.chunk2 = this.input.chunk(this.chunk2Pos = Ms), Ms + this.chunk2.length > Ps.to && (this.chunk2 = this.chunk2.slice(0, Ps.to - Ms)), qs = this.chunk2.charCodeAt(0)
          }
        }
        return Ms >= this.token.lookAhead && (this.token.lookAhead = Ms + 1), qs
      }
      acceptToken(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          qs = Ms ? this.resolveOffset(Ms, -1) : this.pos;
        if (null == qs || qs < this.token.start) throw new RangeError("Token end out of bounds");
        this.token.value = ss, this.token.end = qs
      }
      acceptTokenTo(ss, Ms) {
        this.token.value = ss, this.token.end = Ms
      }
      getChunk() {
        if (this.pos >= this.chunk2Pos && this.pos < this.chunk2Pos + this.chunk2.length) {
          let {
            chunk: ss,
            chunkPos: Ms
          } = this;
          this.chunk = this.chunk2, this.chunkPos = this.chunk2Pos, this.chunk2 = ss, this.chunk2Pos = Ms, this.chunkOff = this.pos - this.chunkPos
        } else {
          this.chunk2 = this.chunk, this.chunk2Pos = this.chunkPos;
          let ss = this.input.chunk(this.pos),
            Ms = this.pos + ss.length;
          this.chunk = Ms > this.range.to ? ss.slice(0, this.range.to - this.pos) : ss, this.chunkPos = this.pos, this.chunkOff = 0
        }
      }
      readNext() {
        return this.chunkOff >= this.chunk.length && (this.getChunk(), this.chunkOff == this.chunk.length) ? this.next = -1 : this.next = this.chunk.charCodeAt(this.chunkOff)
      }
      advance() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        for (this.chunkOff += ss; this.pos + ss >= this.range.to;) {
          if (this.rangeIndex == this.GJ.length - 1) return this.setDone();
          ss -= this.range.to - this.pos, this.range = this.GJ[++this.rangeIndex], this.pos = this.range.from
        }
        return this.pos += ss, this.pos >= this.token.lookAhead && (this.token.lookAhead = this.pos + 1), this.readNext()
      }
      setDone() {
        return this.pos = this.chunkPos = this.end, this.range = this.GJ[this.rangeIndex = this.GJ.length - 1], this.chunk = "", this.next = -1
      }
      reset(ss, Ms) {
        if (Ms ? (this.token = Ms, Ms.start = ss, Ms.lookAhead = ss + 1, Ms.value = Ms.extended = -1) : this.token = zs, this.pos != ss) {
          if (this.pos = ss, ss == this.end) return this.setDone(), this;
          for (; ss < this.range.from;) this.range = this.GJ[--this.rangeIndex];
          for (; ss >= this.range.to;) this.range = this.GJ[++this.rangeIndex];
          ss >= this.chunkPos && ss < this.chunkPos + this.chunk.length ? this.chunkOff = ss - this.chunkPos : (this.chunk = "", this.chunkOff = 0), this.readNext()
        }
        return this
      }
      read(ss, Ms) {
        if (ss >= this.chunkPos && Ms <= this.chunkPos + this.chunk.length) return this.chunk.slice(ss - this.chunkPos, Ms - this.chunkPos);
        if (ss >= this.chunk2Pos && Ms <= this.chunk2Pos + this.chunk2.length) return this.chunk2.slice(ss - this.chunk2Pos, Ms - this.chunk2Pos);
        if (ss >= this.range.from && Ms <= this.range.to) return this.input.read(ss, Ms);
        let qs = "";
        for (let Ps of this.GJ) {
          if (Ps.from >= Ms) break;
          Ps.to > ss && (qs += this.input.read(Math.max(Ps.from, ss), Math.min(Ps.to, Ms)))
        }
        return qs
      }
    }
    class ds {
      constructor(ss, Ms) {
        this.data = ss, this.id = Ms
      }
      token(ss, Ms) {
        let {
          parser: qs
        } = Ms.p;
        Os(this.data, ss, Ms, this.id, qs.data, qs.tokenPrecTable)
      }
    }
    ds.prototype.contextual = ds.prototype.fallback = ds.prototype.extend = !1;
    class os {
      constructor(ss, Ms, qs) {
        this.precTable = Ms, this.elseToken = qs, this.data = "string" == typeof ss ? vs(ss) : ss
      }
      token(ss, Ms) {
        let qs = ss.pos,
          Ps = 0;
        for (;;) {
          let qs = ss.next < 0,
            as = ss.resolveOffset(1, 1);
          if (Os(this.data, ss, Ms, 0, this.data, this.precTable), ss.token.value > -1) break;
          if (null == this.elseToken) return;
          if (qs || Ps++, null == as) break;
          ss.reset(as, ss.token)
        }
        Ps && (ss.reset(qs, ss.token), ss.acceptToken(this.elseToken, Ps))
      }
    }
    os.prototype.contextual = ds.prototype.fallback = ds.prototype.extend = !1;
    class Bs {
      constructor(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.token = ss, this.contextual = !!Ms.contextual, this.fallback = !!Ms.fallback, this.extend = !!Ms.extend
      }
    }

    function Os(ss, Ms, qs, Ps, as, Ys) {
      let bs = 0,
        gs = 1 << Ps,
        {
          dialect: vs
        } = qs.p.parser;
      ss: for (; 0 != (gs & ss[bs]);) {
        let qs = ss[bs + 1];
        for (let Xs = bs + 3; Xs < qs; Xs += 2)
          if ((ss[Xs + 1] & gs) > 0) {
            let qs = ss[Xs];
            if (vs.allows(qs) && (-1 == Ms.token.value || Ms.token.value == qs || Ds(qs, Ms.token.value, as, Ys))) {
              Ms.acceptToken(qs);
              break
            }
          } let Ps = Ms.next,
          Fs = 0,
          zs = ss[bs + 2];
        if (!(Ms.next < 0 && zs > Fs && 65535 == ss[qs + 3 * zs - 3])) {
          for (; Fs < zs;) {
            let as = Fs + zs >> 1,
              Ys = qs + as + (as << 1),
              gs = ss[Ys],
              vs = ss[Ys + 1] || 65536;
            if (Ps < gs) zs = as;
            else {
              if (!(Ps >= vs)) {
                bs = ss[Ys + 2], Ms.advance();
                continue ss
              }
              Fs = as + 1
            }
          }
          break
        }
        bs = ss[qs + 3 * zs - 1]
      }
    }

    function is(ss, Ms, qs) {
      for (let Ps, as = Ms; 65535 != (Ps = ss[as]); as++)
        if (Ps == qs) return as - Ms;
      return -1
    }

    function Ds(ss, Ms, qs, Ps) {
      let as = is(qs, Ps, Ms);
      return as < 0 || is(qs, Ps, ss) < as
    }
    const ts = "undefined" != typeof process && {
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
    let Gs = null;

    function Zs(ss, Ms, qs) {
      let as = ss.cursor(Ps.i.IncludeAnonymous);
      for (as.moveTo(Ms);;)
        if (!(qs < 0 ? as.childBefore(Ms) : as.childAfter(Ms)))
          for (;;) {
            if ((qs < 0 ? as.to < Ms : as.from > Ms) && !as.type.isError) return qs < 0 ? Math.max(0, Math.min(as.to - 1, Ms - 25)) : Math.min(ss.length, Math.max(as.from + 1, Ms + 25));
            if (qs < 0 ? as.prevSibling() : as.nextSibling()) break;
            if (!as.parent()) return qs < 0 ? 0 : ss.length
          }
    }
    class Us {
      constructor(ss, Ms) {
        this.fragments = ss, this.nodeSet = Ms, this.i = 0, this.fragment = null, this.safeFrom = -1, this.safeTo = -1, this.trees = [], this.start = [], this.index = [], this.nextFragment()
      }
      nextFragment() {
        let ss = this.fragment = this.i == this.fragments.length ? null : this.fragments[this.i++];
        if (ss) {
          for (this.safeFrom = ss.openStart ? Zs(ss.tree, ss.from + ss.offset, 1) - ss.offset : ss.from, this.safeTo = ss.openEnd ? Zs(ss.tree, ss.to + ss.offset, -1) - ss.offset : ss.to; this.trees.length;) this.trees.pop(), this.start.pop(), this.index.pop();
          this.trees.push(ss.tree), this.start.push(-ss.offset), this.index.push(0), this.nextStart = this.safeFrom
        } else this.nextStart = 1e9
      }
      nodeAt(ss) {
        if (ss < this.nextStart) return null;
        for (; this.fragment && this.safeTo <= ss;) this.nextFragment();
        if (!this.fragment) return null;
        for (;;) {
          let Ms = this.trees.length - 1;
          if (Ms < 0) return this.nextFragment(), null;
          let qs = this.trees[Ms],
            as = this.index[Ms];
          if (as == qs.children.length) {
            this.trees.pop(), this.start.pop(), this.index.pop();
            continue
          }
          let Ys = qs.children[as],
            bs = this.start[Ms] + qs.positions[as];
          if (bs > ss) return this.nextStart = bs, null;
          if (Ys instanceof Ps.A) {
            if (bs == ss) {
              if (bs < this.safeFrom) return null;
              let ss = bs + Ys.length;
              if (ss <= this.safeTo) {
                let Ms = Ys.prop(Ps.j.lookAhead);
                if (!Ms || ss + Ms < this.fragment.to) return Ys
              }
            }
            this.index[Ms]++, bs + Ys.length >= Math.max(this.safeFrom, ss) && (this.trees.push(Ys), this.start.push(bs), this.index.push(0))
          } else this.index[Ms]++, this.nextStart = bs + Ys.length
        }
      }
    }
    class Qs {
      constructor(ss, Ms) {
        this.stream = Ms, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = ss.tokenizers.map((ss => new Fs))
      }
      getActions(ss) {
        let Ms = 0,
          qs = null,
          {
            parser: Ps
          } = ss.p,
          {
            tokenizers: as
          } = Ps,
          Ys = Ps.stateSlot(ss.state, 3),
          bs = ss.curContext ? ss.curContext.hash : 0,
          gs = 0;
        for (let vs = 0; vs < as.length; vs++) {
          if (0 == (1 << vs & Ys)) continue;
          let Ps = as[vs],
            Fs = this.tokens[vs];
          if ((!qs || Ps.fallback) && ((Ps.contextual || Fs.start != ss.pos || Fs.mask != Ys || Fs.context != bs) && (this.updateCachedToken(Fs, Ps, ss), Fs.mask = Ys, Fs.context = bs), Fs.lookAhead > Fs.end + 25 && (gs = Math.max(Fs.lookAhead, gs)), 0 != Fs.value)) {
            let as = Ms;
            if (Fs.extended > -1 && (Ms = this.addActions(ss, Fs.extended, Fs.end, Ms)), Ms = this.addActions(ss, Fs.value, Fs.end, Ms), !Ps.extend && (qs = Fs, Ms > as)) break
          }
        }
        for (; this.actions.length > Ms;) this.actions.pop();
        return gs && ss.setLookAhead(gs), qs || ss.pos != this.stream.end || (qs = new Fs, qs.value = ss.p.parser.eofTerm, qs.start = qs.end = ss.pos, Ms = this.addActions(ss, qs.value, qs.end, Ms)), this.mainToken = qs, this.actions
      }
      getMainToken(ss) {
        if (this.mainToken) return this.mainToken;
        let Ms = new Fs,
          {
            pos: qs,
            p: Ps
          } = ss;
        return Ms.start = qs, Ms.end = Math.min(qs + 1, Ps.stream.end), Ms.value = qs == Ps.stream.end ? Ps.parser.eofTerm : 0, Ms
      }
      updateCachedToken(ss, Ms, qs) {
        let Ps = this.stream.clipPos(qs.pos);
        if (Ms.token(this.stream.reset(Ps, ss), qs), ss.value > -1) {
          let {
            parser: Ms
          } = qs.p;
          for (let Ps = 0; Ps < Ms.specialized.length; Ps++)
            if (Ms.specialized[Ps] == ss.value) {
              let as = Ms.specializers[Ps](this.stream.read(ss.start, ss.end), qs);
              if (as >= 0 && qs.p.parser.dialect.allows(as >> 1)) {
                0 == (1 & as) ? ss.value = as >> 1 : ss.extended = as >> 1;
                break
              }
            }
        } else ss.value = 0, ss.end = this.stream.clipPos(Ps + 1)
      }
      putAction(ss, Ms, qs, Ps) {
        for (let as = 0; as < Ps; as += 3)
          if (this.actions[as] == ss) return Ps;
        return this.actions[Ps++] = ss, this.actions[Ps++] = Ms, this.actions[Ps++] = qs, Ps
      }
      addActions(ss, Ms, qs, Ps) {
        let {
          state: as
        } = ss, {
          parser: Ys
        } = ss.p, {
          data: bs
        } = Ys;
        for (let gs = 0; gs < 2; gs++)
          for (let ss = Ys.stateSlot(as, gs ? 2 : 1);; ss += 3) {
            if (65535 == bs[ss]) {
              if (1 != bs[ss + 1]) {
                0 == Ps && 2 == bs[ss + 1] && (Ps = this.putAction(Hs(bs, ss + 2), Ms, qs, Ps));
                break
              }
              ss = Hs(bs, ss + 2)
            }
            bs[ss] == Ms && (Ps = this.putAction(Hs(bs, ss + 1), Ms, qs, Ps))
          }
        return Ps
      }
    }
    class Ws {
      constructor(ss, Ms, qs, Ps) {
        this.parser = ss, this.input = Ms, this.GJ = Ps, this.recovering = 0, this.nextStackID = 9812, this.minStackPos = 0, this.reused = [], this.stoppedAt = null, this.lastBigReductionStart = -1, this.lastBigReductionSize = 0, this.bigReductionCount = 0, this.stream = new Xs(Ms, Ps), this.tokens = new Qs(ss, this.stream), this.topTerm = ss.top[1];
        let {
          from: Ys
        } = Ps[0];
        this.stacks = [as.start(this, ss.top[0], Ys)], this.fragments = qs.length && this.stream.end - Ys > 4 * ss.bufferLength ? new Us(qs, ss.nodeSet) : null
      }
      get parsedPos() {
        return this.minStackPos
      }
      advance() {
        let ss, Ms, qs = this.stacks,
          Ps = this.minStackPos,
          as = this.stacks = [];
        if (this.bigReductionCount > 300 && 1 == qs.length) {
          let [ss] = qs;
          for (; ss.forceReduce() && ss.stack.length && ss.stack[ss.stack.length - 2] >= this.lastBigReductionStart;);
          this.bigReductionCount = this.lastBigReductionSize = 0
        }
        for (let Ys = 0; Ys < qs.length; Ys++) {
          let bs = qs[Ys];
          for (;;) {
            if (this.tokens.mainToken = null, bs.pos > Ps) as.push(bs);
            else {
              if (this.advanceStack(bs, as, qs)) continue;
              {
                ss || (ss = [], Ms = []), ss.push(bs);
                let qs = this.tokens.getMainToken(bs);
                Ms.push(qs.value, qs.end)
              }
            }
            break
          }
        }
        if (!as.length) {
          let Ms = ss && function(ss) {
            let Ms = null;
            for (let qs of ss) {
              let ss = qs.p.stoppedAt;
              (qs.pos == qs.p.stream.end || null != ss && qs.pos > ss) && qs.p.parser.stateFlag(qs.state, 2) && (!Ms || Ms.score < qs.score) && (Ms = qs)
            }
            return Ms
          }(ss);
          if (Ms) return ts && console.log("Finish with " + this.stackID(Ms)), this.stackToTree(Ms);
          if (this.parser.strict) throw ts && ss && console.log("Stuck with token " + (this.tokens.mainToken ? this.parser.getName(this.tokens.mainToken.value) : "none")), new SyntaxError("No parse at " + Ps);
          this.recovering || (this.recovering = 5)
        }
        if (this.recovering && ss) {
          let qs = null != this.stoppedAt && ss[0].pos > this.stoppedAt ? ss[0] : this.runRecovery(ss, Ms, as);
          if (qs) return ts && console.log("Force-finish " + this.stackID(qs)), this.stackToTree(qs.forceAll())
        }
        if (this.recovering) {
          let ss = 1 == this.recovering ? 1 : 3 * this.recovering;
          if (as.length > ss)
            for (as.sort(((ss, Ms) => Ms.score - ss.score)); as.length > ss;) as.pop();
          as.some((ss => ss.reducePos > Ps)) && this.recovering--
        } else if (as.length > 1) {
          ss: for (let ss = 0; ss < as.length - 1; ss++) {
            let Ms = as[ss];
            for (let qs = ss + 1; qs < as.length; qs++) {
              let Ps = as[qs];
              if (Ms.sameState(Ps) || Ms.buffer.length > 500 && Ps.buffer.length > 500) {
                if (!((Ms.score - Ps.score || Ms.buffer.length - Ps.buffer.length) > 0)) {
                  as.splice(ss--, 1);
                  continue ss
                }
                as.splice(qs--, 1)
              }
            }
          }
          as.length > 12 && (as.sort(((ss, Ms) => Ms.score - ss.score)), as.splice(12, as.length - 12))
        }
        this.minStackPos = as[0].pos;
        for (let Ys = 1; Ys < as.length; Ys++) as[Ys].pos < this.minStackPos && (this.minStackPos = as[Ys].pos);
        return null
      }
      stopAt(ss) {
        if (null != this.stoppedAt && this.stoppedAt < ss) throw new RangeError("Can't move stoppedAt forward");
        this.stoppedAt = ss
      }
      advanceStack(ss, Ms, qs) {
        let as = ss.pos,
          {
            parser: Ys
          } = this,
          bs = ts ? this.stackID(ss) + " -> " : "";
        if (null != this.stoppedAt && as > this.stoppedAt) return ss.forceReduce() ? ss : null;
        if (this.fragments) {
          let Ms = ss.curContext && ss.curContext.tracker.strict,
            qs = Ms ? ss.curContext.hash : 0;
          for (let gs = this.fragments.nodeAt(as); gs;) {
            let as = this.parser.nodeSet.types[gs.type.id] == gs.type ? Ys.getGoto(ss.state, gs.type.id) : -1;
            if (as > -1 && gs.length && (!Ms || (gs.prop(Ps.j.contextHash) || 0) == qs)) return ss.useNode(gs, as), ts && console.log(bs + this.stackID(ss) + ` (via reuse of ${Ys.getName(gs.type.id)})`), !0;
            if (!(gs instanceof Ps.A) || 0 == gs.children.length || gs.positions[0] > 0) break;
            let vs = gs.children[0];
            if (!(vs instanceof Ps.A && 0 == gs.positions[0])) break;
            gs = vs
          }
        }
        let gs = Ys.stateSlot(ss.state, 4);
        if (gs > 0) return ss.reduce(gs), ts && console.log(bs + this.stackID(ss) + ` (via always-reduce ${Ys.getName(65535&gs)})`), !0;
        if (ss.stack.length >= 8400)
          for (; ss.stack.length > 6e3 && ss.forceReduce(););
        let vs = this.tokens.getActions(ss);
        for (let Ps = 0; Ps < vs.length;) {
          let gs = vs[Ps++],
            Fs = vs[Ps++],
            zs = vs[Ps++],
            Xs = Ps == vs.length || !qs,
            ds = Xs ? ss : ss.split(),
            os = this.tokens.mainToken;
          if (ds.apply(gs, Fs, os ? os.start : ds.pos, zs), ts && console.log(bs + this.stackID(ds) + ` (via ${0==(65536&gs)?"shift":`reduce of ${Ys.getName(65535&gs)}`} for ${Ys.getName(Fs)} @ ${as}${ds==ss?"":", split"})`), Xs) return !0;
          ds.pos > as ? Ms.push(ds) : qs.push(ds)
        }
        return !1
      }
      advanceFully(ss, Ms) {
        let qs = ss.pos;
        for (;;) {
          if (!this.advanceStack(ss, null, null)) return !1;
          if (ss.pos > qs) return Es(ss, Ms), !0
        }
      }
      runRecovery(ss, Ms, qs) {
        let Ps = null,
          as = !1;
        for (let Ys = 0; Ys < ss.length; Ys++) {
          let bs = ss[Ys],
            gs = Ms[Ys << 1],
            vs = Ms[1 + (Ys << 1)],
            Fs = ts ? this.stackID(bs) + " -> " : "";
          if (bs.deadEnd) {
            if (as) continue;
            if (as = !0, bs.restart(), ts && console.log(Fs + this.stackID(bs) + " (restarted)"), this.advanceFully(bs, qs)) continue
          }
          let zs = bs.split(),
            Xs = Fs;
          for (let ss = 0; ss < 10 && zs.forceReduce(); ss++) {
            if (ts && console.log(Xs + this.stackID(zs) + " (via force-reduce)"), this.advanceFully(zs, qs)) break;
            ts && (Xs = this.stackID(zs) + " -> ")
          }
          for (let ss of bs.recoverByInsert(gs)) ts && console.log(Fs + this.stackID(ss) + " (via recover-insert)"), this.advanceFully(ss, qs);
          this.stream.end > bs.pos ? (vs == bs.pos && (vs++, gs = 0), bs.recoverByDelete(gs, vs), ts && console.log(Fs + this.stackID(bs) + ` (via recover-delete ${this.parser.getName(gs)})`), Es(bs, qs)) : (!Ps || Ps.score < zs.score) && (Ps = zs)
        }
        return Ps
      }
      stackToTree(ss) {
        return ss.close(), Ps.A.build({
          buffer: gs.create(ss),
          nodeSet: this.parser.nodeSet,
          topID: this.topTerm,
          maxBufferLength: this.parser.bufferLength,
          reused: this.reused,
          start: this.GJ[0].from,
          length: ss.pos - this.GJ[0].from,
          minRepeatType: this.parser.minRepeatTerm
        })
      }
      stackID(ss) {
        let Ms = (Gs || (Gs = new WeakMap)).get(ss);
        return Ms || Gs.set(ss, Ms = String.fromCodePoint(this.nextStackID++)), Ms + ss
      }
    }

    function Es(ss, Ms) {
      for (let qs = 0; qs < Ms.length; qs++) {
        let Ps = Ms[qs];
        if (Ps.pos == ss.pos && Ps.sameState(ss)) return void(Ms[qs].score < ss.score && (Ms[qs] = ss))
      }
      Ms.push(ss)
    }
    class cs {
      constructor(ss, Ms, qs) {
        this.source = ss, this.flags = Ms, this.disabled = qs
      }
      allows(ss) {
        return !this.disabled || 0 == this.disabled[ss]
      }
    }
    const Ss = ss => ss;
    class ps extends Ps.s {
      constructor(ss) {
        if (super(), this.wrappers = [], 14 != ss.version) throw new RangeError(`Parser version (${ss.version}) doesn't match runtime version (14)`);
        let Ms = ss.nodeNames.split(" ");
        this.minRepeatTerm = Ms.length;
        for (let Ps = 0; Ps < ss.repeatNodeCount; Ps++) Ms.push("");
        let qs = Object.keys(ss.topRules).map((Ms => ss.topRules[Ms][1])),
          as = [];
        for (let Ps = 0; Ps < Ms.length; Ps++) as.push([]);

        function Ys(ss, Ms, qs) {
          as[ss].push([Ms, Ms.deserialize(String(qs))])
        }
        if (ss.nodeProps)
          for (let gs of ss.nodeProps) {
            let ss = gs[0];
            "string" == typeof ss && (ss = Ps.j[ss]);
            for (let Ms = 1; Ms < gs.length;) {
              let qs = gs[Ms++];
              if (qs >= 0) Ys(qs, ss, gs[Ms++]);
              else {
                let Ps = gs[Ms + -qs];
                for (let as = -qs; as > 0; as--) Ys(gs[Ms++], ss, Ps);
                Ms++
              }
            }
          }
        this.nodeSet = new Ps.l(Ms.map(((Ms, Ys) => Ps.m.define({
          name: Ys >= this.minRepeatTerm ? void 0 : Ms,
          id: Ys,
          props: as[Ys],
          top: qs.indexOf(Ys) > -1,
          error: 0 == Ys,
          skipped: ss.skippedNodes && ss.skippedNodes.indexOf(Ys) > -1
        })))), ss.propSources && (this.nodeSet = this.nodeSet.extend(...ss.propSources)), this.strict = !1, this.bufferLength = Ps.e;
        let bs = vs(ss.tokenData);
        this.context = ss.context, this.specializerSpecs = ss.specialized || [], this.specialized = new Uint16Array(this.specializerSpecs.length);
        for (let Ps = 0; Ps < this.specializerSpecs.length; Ps++) this.specialized[Ps] = this.specializerSpecs[Ps].term;
        this.specializers = this.specializerSpecs.map(Ks), this.states = vs(ss.states, Uint32Array), this.data = vs(ss.stateData), this.goto = vs(ss.goto), this.maxTerm = ss.maxTerm, this.tokenizers = ss.tokenizers.map((ss => "number" == typeof ss ? new ds(bs, ss) : ss)), this.topRules = ss.topRules, this.dialects = ss.dialects || {}, this.dynamicPrecedences = ss.dynamicPrecedences || null, this.tokenPrecTable = ss.tokenPrec, this.termNames = ss.termNames || null, this.maxNode = this.nodeSet.types.length - 1, this.dialect = this.parseDialect(), this.top = this.topRules[Object.keys(this.topRules)[0]]
      }
      createParse(ss, Ms, qs) {
        let Ps = new Ws(this, ss, Ms, qs);
        for (let as of this.wrappers) Ps = as(Ps, ss, Ms, qs);
        return Ps
      }
      getGoto(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Ps = this.goto;
        if (Ms >= Ps[0]) return -1;
        for (let as = Ps[Ms + 1];;) {
          let Ms = Ps[as++],
            Ys = 1 & Ms,
            bs = Ps[as++];
          if (Ys && qs) return bs;
          for (let qs = as + (Ms >> 1); as < qs; as++)
            if (Ps[as] == ss) return bs;
          if (Ys) return -1
        }
      }
      hasAction(ss, Ms) {
        let qs = this.data;
        for (let Ps = 0; Ps < 2; Ps++)
          for (let as, Ys = this.stateSlot(ss, Ps ? 2 : 1);; Ys += 3) {
            if (65535 == (as = qs[Ys])) {
              if (1 != qs[Ys + 1]) {
                if (2 == qs[Ys + 1]) return Hs(qs, Ys + 2);
                break
              }
              as = qs[Ys = Hs(qs, Ys + 2)]
            }
            if (as == Ms || 0 == as) return Hs(qs, Ys + 1)
          }
        return 0
      }
      stateSlot(ss, Ms) {
        return this.states[6 * ss + Ms]
      }
      stateFlag(ss, Ms) {
        return (this.stateSlot(ss, 0) & Ms) > 0
      }
      validAction(ss, Ms) {
        return !!this.allActions(ss, (ss => ss == Ms || null))
      }
      allActions(ss, Ms) {
        let qs = this.stateSlot(ss, 4),
          Ps = qs ? Ms(qs) : void 0;
        for (let as = this.stateSlot(ss, 1); null == Ps; as += 3) {
          if (65535 == this.data[as]) {
            if (1 != this.data[as + 1]) break;
            as = Hs(this.data, as + 2)
          }
          Ps = Ms(Hs(this.data, as + 1))
        }
        return Ps
      }
      nextStates(ss) {
        let Ms = [];
        for (let qs = this.stateSlot(ss, 1);; qs += 3) {
          if (65535 == this.data[qs]) {
            if (1 != this.data[qs + 1]) break;
            qs = Hs(this.data, qs + 2)
          }
          if (0 == (1 & this.data[qs + 2])) {
            let ss = this.data[qs + 1];
            Ms.some(((Ms, qs) => 1 & qs && Ms == ss)) || Ms.push(this.data[qs], ss)
          }
        }
        return Ms
      }
      configure(ss) {
        let Ms = Object.assign(Object.create(ps.prototype), this);
        if (ss.props && (Ms.nodeSet = this.nodeSet.extend(...ss.props)), ss.top) {
          let qs = this.topRules[ss.top];
          if (!qs) throw new RangeError(`Invalid top rule name ${ss.top}`);
          Ms.top = qs
        }
        return ss.tokenizers && (Ms.tokenizers = this.tokenizers.map((Ms => {
          let qs = ss.tokenizers.find((ss => ss.from == Ms));
          return qs ? qs.to : Ms
        }))), ss.specializers && (Ms.specializers = this.specializers.slice(), Ms.specializerSpecs = this.specializerSpecs.map(((qs, Ps) => {
          let as = ss.specializers.find((ss => ss.from == qs.external));
          if (!as) return qs;
          let Ys = Object.assign(Object.assign({}, qs), {
            external: as.to
          });
          return Ms.specializers[Ps] = Ks(Ys), Ys
        }))), ss.contextTracker && (Ms.context = ss.contextTracker), ss.dialect && (Ms.dialect = this.parseDialect(ss.dialect)), null != ss.strict && (Ms.strict = ss.strict), ss.wrap && (Ms.wrappers = Ms.wrappers.concat(ss.wrap)), null != ss.bufferLength && (Ms.bufferLength = ss.bufferLength), Ms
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
        let Ms = this.dynamicPrecedences;
        return null == Ms ? 0 : Ms[ss] || 0
      }
      parseDialect(ss) {
        let Ms = Object.keys(this.dialects),
          qs = Ms.map((() => !1));
        if (ss)
          for (let as of ss.split(" ")) {
            let ss = Ms.indexOf(as);
            ss >= 0 && (qs[ss] = !0)
          }
        let Ps = null;
        for (let as = 0; as < Ms.length; as++)
          if (!qs[as])
            for (let ss, qs = this.dialects[Ms[as]]; 65535 != (ss = this.data[qs++]);)(Ps || (Ps = new Uint8Array(this.maxTerm + 1)))[ss] = 1;
        return new cs(ss, qs, Ps)
      }
      static deserialize(ss) {
        return new ps(ss)
      }
    }

    function Hs(ss, Ms) {
      return ss[Ms] | ss[Ms + 1] << 16
    }

    function Ks(ss) {
      if (ss.external) {
        let Ms = ss.extend ? 1 : 0;
        return (qs, Ps) => ss.external(qs, Ps) << 1 | Ms
      }
      return ss.get
    }
    var ns = qs(56115);
    const Is = [9, 10, 11, 12, 13, 32, 133, 160, 5760, 8192, 8193, 8194, 8195, 8196, 8197, 8198, 8199, 8200, 8201, 8202, 8232, 8233, 8239, 8287, 12288],
      ks = new class {
        constructor(ss) {
          this.start = ss.start, this.shift = ss.shift || Ss, this.reduce = ss.reduce || Ss, this.reuse = ss.reuse || Ss, this.hash = ss.hash || (() => 0), this.strict = !1 !== ss.strict
        }
      }({
        start: !1,
        shift: (ss, Ms) => 5 == Ms || 6 == Ms || 320 == Ms ? ss : 321 == Ms,
        strict: !1
      }),
      xs = new Bs(((ss, Ms) => {
        let {
          next: qs
        } = ss;
        (125 == qs || -1 == qs || Ms.context) && ss.acceptToken(318)
      }), {
        contextual: !0,
        fallback: !0
      }),
      Ls = new Bs(((ss, Ms) => {
        let qs, {
          next: Ps
        } = ss;
        Is.indexOf(Ps) > -1 || (47 != Ps || 47 != (qs = ss.peek(1)) && 42 != qs) && (125 == Ps || 59 == Ps || -1 == Ps || Ms.context || ss.acceptToken(316))
      }), {
        contextual: !0
      }),
      Ts = new Bs(((ss, Ms) => {
        91 != ss.next || Ms.context || ss.acceptToken(317)
      }), {
        contextual: !0
      }),
      ls = new Bs(((ss, Ms) => {
        let {
          next: qs
        } = ss;
        if (43 == qs || 45 == qs) {
          if (ss.advance(), qs == ss.next) {
            ss.advance();
            let qs = !Ms.context && Ms.canShift(1);
            ss.acceptToken(qs ? 1 : 2)
          }
        } else 63 == qs && 46 == ss.peek(1) && (ss.advance(), ss.advance(), (ss.next < 48 || ss.next > 57) && ss.acceptToken(3))
      }), {
        contextual: !0
      });

    function As(ss, Ms) {
      return ss >= 65 && ss <= 90 || ss >= 97 && ss <= 122 || 95 == ss || ss >= 192 || !Ms && ss >= 48 && ss <= 57
    }
    const fs = new Bs(((ss, Ms) => {
        if (60 != ss.next || !Ms.dialectEnabled(0)) return;
        if (ss.advance(), 47 == ss.next) return;
        let qs = 0;
        for (; Is.indexOf(ss.next) > -1;) ss.advance(), qs++;
        if (As(ss.next, !0)) {
          for (ss.advance(), qs++; As(ss.next, !1);) ss.advance(), qs++;
          for (; Is.indexOf(ss.next) > -1;) ss.advance(), qs++;
          if (44 == ss.next) return;
          for (let Ms = 0;; Ms++) {
            if (7 == Ms) {
              if (!As(ss.next, !0)) return;
              break
            }
            if (ss.next != "extends".charCodeAt(Ms)) break;
            ss.advance(), qs++
          }
        }
        ss.acceptToken(4, -qs)
      })),
      Rs = (0, ns.g)({
        "get set async static": ns.i.modifier,
        "for while do if else switch try catch finally return throw break continue default case defer": ns.i.controlKeyword,
        "in of await yield void typeof delete instanceof as satisfies": ns.i.operatorKeyword,
        "let var const using function class extends": ns.i.definitionKeyword,
        "import export from": ns.i.moduleKeyword,
        "with debugger new": ns.i.keyword,
        TemplateString: ns.i.special(ns.i.string),
        super: ns.i.atom,
        BooleanLiteral: ns.i.bool,
        this: ns.i.self,
        null: ns.i.null,
        Star: ns.i.modifier,
        VariableName: ns.i.variableName,
        "CallExpression/VariableName TaggedTemplateExpression/VariableName": ns.i.function(ns.i.variableName),
        VariableDefinition: ns.i.definition(ns.i.variableName),
        Label: ns.i.labelName,
        PropertyName: ns.i.propertyName,
        PrivatePropertyName: ns.i.special(ns.i.propertyName),
        "CallExpression/MemberExpression/PropertyName": ns.i.function(ns.i.propertyName),
        "FunctionDeclaration/VariableDefinition": ns.i.function(ns.i.definition(ns.i.variableName)),
        "ClassDeclaration/VariableDefinition": ns.i.definition(ns.i.className),
        "NewExpression/VariableName": ns.i.className,
        PropertyDefinition: ns.i.definition(ns.i.propertyName),
        PrivatePropertyDefinition: ns.i.definition(ns.i.special(ns.i.propertyName)),
        UpdateOp: ns.i.updateOperator,
        "LineComment Hashbang": ns.i.lineComment,
        BlockComment: ns.i.blockComment,
        Number: ns.i.number,
        String: ns.i.string,
        Escape: ns.i.escape,
        ArithOp: ns.i.arithmeticOperator,
        LogicOp: ns.i.logicOperator,
        BitOp: ns.i.bitwiseOperator,
        CompareOp: ns.i.compareOperator,
        RegExp: ns.i.regexp,
        Equals: ns.i.definitionOperator,
        Arrow: ns.i.function(ns.i.punctuation),
        ": Spread": ns.i.punctuation,
        "( )": ns.i.paren,
        "[ ]": ns.i.squareBracket,
        "{ }": ns.i.brace,
        "InterpolationStart InterpolationEnd": ns.i.special(ns.i.brace),
        ".": ns.i.derefOperator,
        ", ;": ns.i.separator,
        "@": ns.i.meta,
        TypeName: ns.i.typeName,
        TypeDefinition: ns.i.definition(ns.i.typeName),
        "type enum interface implements namespace module declare": ns.i.definitionKeyword,
        "abstract global Privacy readonly override": ns.i.modifier,
        "is keyof unique infer asserts": ns.i.operatorKeyword,
        JSXAttributeValue: ns.i.attributeValue,
        JSXText: ns.i.content,
        "JSXStartTag JSXStartCloseTag JSXSelfCloseEndTag JSXEndTag": ns.i.angleBracket,
        "JSXIdentifier JSXNameSpacedName": ns.i.tagName,
        "JSXAttribute/JSXIdentifier JSXAttribute/JSXNameSpacedName": ns.i.attributeName,
        "JSXBuiltin/JSXIdentifier": ns.i.standard(ns.i.tagName)
      }),
      ys = {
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
      Cs = {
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
      es = {
        __proto__: null,
        "<": 193
      },
      hs = ps.deserialize({
        version: 14,
        states: "$F|Q%TQlOOO%[QlOOO'_QpOOP(lO`OOO*zQ!0MxO'#CiO+RO#tO'#CjO+aO&jO'#CjO+oO#@ItO'#DaO.QQlO'#DgO.bQlO'#DrO%[QlO'#DzO0fQlO'#ESOOQ!0Lf'#E['#E[O1PQ`O'#EXOOQO'#Ep'#EpOOQO'#Il'#IlO1XQ`O'#GsO1dQ`O'#EoO1iQ`O'#EoO3hQ!0MxO'#JrO6[Q!0MxO'#JsO6uQ`O'#F]O6zQ,UO'#FtOOQ!0Lf'#Ff'#FfO7VO7dO'#FfO9XQMhO'#F|O9`Q`O'#F{OOQ!0Lf'#Js'#JsOOQ!0Lb'#Jr'#JrO9eQ`O'#GwOOQ['#K_'#K_O9pQ`O'#IYO9uQ!0LrO'#IZOOQ['#J`'#J`OOQ['#I_'#I_Q`QlOOQ`QlOOO9}Q!L^O'#DvO:UQlO'#EOO:]QlO'#EQO9kQ`O'#GsO:dQMhO'#CoO:rQ`O'#EnO:}Q`O'#EyO;hQMhO'#FeO;xQ`O'#GsOOQO'#K`'#K`O;}Q`O'#K`O<]Q`O'#G{O<]Q`O'#G|O<]Q`O'#HOO9kQ`O'#HRO=SQ`O'#HUO>kQ`O'#CeO>{Q`O'#HcO?TQ`O'#HiO?TQ`O'#HkO`QlO'#HmO?TQ`O'#HoO?TQ`O'#HrO?YQ`O'#HxO?_Q!0LsO'#IOO%[QlO'#IQO?jQ!0LsO'#ISO?uQ!0LsO'#IUO9uQ!0LrO'#IWO@QQ!0MxO'#CiOASQpO'#DlQOQ`OOO%[QlO'#EQOAjQ`O'#ETO:dQMhO'#EnOAuQ`O'#EnOBQQ!bO'#FeOOQ['#Cg'#CgOOQ!0Lb'#Dq'#DqOOQ!0Lb'#Jv'#JvO%[QlO'#JvOOQO'#Jy'#JyOOQO'#Ih'#IhOCQQpO'#EgOOQ!0Lb'#Ef'#EfOOQ!0Lb'#J}'#J}OC|Q!0MSO'#EgODWQpO'#EWOOQO'#Jx'#JxODlQpO'#JyOEyQpO'#EWODWQpO'#EgPFWO&2DjO'#CbPOOO)CD})CD}OOOO'#I`'#I`OFcO#tO,59UOOQ!0Lh,59U,59UOOOO'#Ia'#IaOFqO&jO,59UOGPQ!L^O'#DcOOOO'#Ic'#IcOGWO#@ItO,59{OOQ!0Lf,59{,59{OGfQlO'#IdOGyQ`O'#JtOIxQ!fO'#JtO+}QlO'#JtOJPQ`O,5:ROJgQ`O'#EpOJtQ`O'#KTOKPQ`O'#KSOKPQ`O'#KSOKXQ`O,5;^OK^Q`O'#KROOQ!0Ln,5:^,5:^OKeQlO,5:^OMcQ!0MxO,5:fONSQ`O,5:nONmQ!0LrO'#KQONtQ`O'#KPO9eQ`O'#KPO! YQ`O'#KPO! bQ`O,5;]O! gQ`O'#KPO!#lQ!fO'#JsOOQ!0Lh'#Ci'#CiO%[QlO'#ESO!$[Q!fO,5:sOOQS'#Jz'#JzOOQO-E<j-E<jO9kQ`O,5=_O!$rQ`O,5=_O!$wQlO,5;ZO!&zQMhO'#EkO!(eQ`O,5;ZO!(jQlO'#DyO!(tQpO,5;dO!(|QpO,5;dO%[QlO,5;dOOQ['#FT'#FTOOQ['#FV'#FVO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eOOQ['#FZ'#FZO!)[QlO,5;tOOQ!0Lf,5;y,5;yOOQ!0Lf,5;z,5;zOOQ!0Lf,5;|,5;|O%[QlO'#IpO!+_Q!0LrO,5<iO%[QlO,5;eO!&zQMhO,5;eO!+|QMhO,5;eO!-nQMhO'#E^O%[QlO,5;wOOQ!0Lf,5;{,5;{O!-uQ,UO'#FjO!.rQ,UO'#KXO!.^Q,UO'#KXO!.yQ,UO'#KXOOQO'#KX'#KXO!/_Q,UO,5<SOOOW,5<`,5<`O!/pQlO'#FvOOOW'#Io'#IoO7VO7dO,5<QO!/wQ,UO'#FxOOQ!0Lf,5<Q,5<QO!0hQ$IUO'#CyOOQ!0Lh'#C}'#C}O!0{O#@ItO'#DRO!1iQMjO,5<eO!1pQ`O,5<hO!3YQ(CWO'#GXO!3jQ`O'#GYO!3oQ`O'#GYO!5_Q(CWO'#G^O!6dQpO'#GbOOQO'#Gn'#GnO!,TQMhO'#GmOOQO'#Gp'#GpO!,TQMhO'#GoO!7VQ$IUO'#JlOOQ!0Lh'#Jl'#JlO!7aQ`O'#JkO!7oQ`O'#JjO!7wQ`O'#CuOOQ!0Lh'#C{'#C{O!8YQ`O'#C}OOQ!0Lh'#DV'#DVOOQ!0Lh'#DX'#DXO!8_Q`O,5<eO1SQ`O'#DZO!,TQMhO'#GPO!,TQMhO'#GRO!8gQ`O'#GTO!8lQ`O'#GUO!3oQ`O'#G[O!,TQMhO'#GaO<]Q`O'#JkO!8qQ`O'#EqO!9`Q`O,5<gOOQ!0Lb'#Cr'#CrO!9hQ`O'#ErO!:bQpO'#EsOOQ!0Lb'#KR'#KRO!:iQ!0LrO'#KaO9uQ!0LrO,5=cO`QlO,5>tOOQ['#Jh'#JhOOQ[,5>u,5>uOOQ[-E<]-E<]O!<hQ!0MxO,5:bO!:]QpO,5:`O!?RQ!0MxO,5:jO%[QlO,5:jO!AiQ!0MxO,5:lOOQO,5@z,5@zO!BYQMhO,5=_O!BhQ!0LrO'#JiO9`Q`O'#JiO!ByQ!0LrO,59ZO!CUQpO,59ZO!C^QMhO,59ZO:dQMhO,59ZO!CiQ`O,5;ZO!CqQ`O'#HbO!DVQ`O'#KdO%[QlO,5;}O!:]QpO,5<PO!D_Q`O,5=zO!DdQ`O,5=zO!DiQ`O,5=zO!DwQ`O,5=zO9uQ!0LrO,5=zO<]Q`O,5=jOOQO'#Cy'#CyO!EOQpO,5=gO!EWQMhO,5=hO!EcQ`O,5=jO!EhQ!bO,5=mO!EpQ`O'#K`O?YQ`O'#HWO9kQ`O'#HYO!EuQ`O'#HYO:dQMhO'#H[O!EzQ`O'#H[OOQ[,5=p,5=pO!FPQ`O'#H]O!FbQ`O'#CoO!FgQ`O,59PO!FqQ`O,59PO!HvQlO,59POOQ[,59P,59PO!IWQ!0LrO,59PO%[QlO,59PO!KcQlO'#HeOOQ['#Hf'#HfOOQ['#Hg'#HgO`QlO,5=}O!KyQ`O,5=}O`QlO,5>TO`QlO,5>VO!LOQ`O,5>XO`QlO,5>ZO!LTQ`O,5>^O!LYQlO,5>dOOQ[,5>j,5>jO%[QlO,5>jO9uQ!0LrO,5>lOOQ[,5>n,5>nO#!dQ`O,5>nOOQ[,5>p,5>pO#!dQ`O,5>pOOQ[,5>r,5>rO##QQpO'#D_O%[QlO'#JvO##sQpO'#JvO##}QpO'#DmO#$`QpO'#DmO#&qQlO'#DmO#&xQ`O'#JuO#'QQ`O,5:WO#'VQ`O'#EtO#'eQ`O'#KUO#'mQ`O,5;_O#'rQpO'#DmO#(PQpO'#EVOOQ!0Lf,5:o,5:oO%[QlO,5:oO#(WQ`O,5:oO?YQ`O,5;YO!CUQpO,5;YO!C^QMhO,5;YO:dQMhO,5;YO#(`Q`O,5@bO#(eQ07dO,5:sOOQO-E<f-E<fO#)kQ!0MSO,5;RODWQpO,5:rO#)uQpO,5:rODWQpO,5;RO!ByQ!0LrO,5:rOOQ!0Lb'#Ej'#EjOOQO,5;R,5;RO%[QlO,5;RO#*SQ!0LrO,5;RO#*_Q!0LrO,5;RO!CUQpO,5:rOOQO,5;X,5;XO#*mQ!0LrO,5;RPOOO'#I^'#I^P#+RO&2DjO,58|POOO,58|,58|OOOO-E<^-E<^OOQ!0Lh1G.p1G.pOOOO-E<_-E<_OOOO,59},59}O#+^Q!bO,59}OOOO-E<a-E<aOOQ!0Lf1G/g1G/gO#+cQ!fO,5?OO+}QlO,5?OOOQO,5?U,5?UO#+mQlO'#IdOOQO-E<b-E<bO#+zQ`O,5@`O#,SQ!fO,5@`O#,ZQ`O,5@nOOQ!0Lf1G/m1G/mO%[QlO,5@oO#,cQ`O'#IjOOQO-E<h-E<hO#,ZQ`O,5@nOOQ!0Lb1G0x1G0xOOQ!0Ln1G/x1G/xOOQ!0Ln1G0Y1G0YO%[QlO,5@lO#,wQ!0LrO,5@lO#-YQ!0LrO,5@lO#-aQ`O,5@kO9eQ`O,5@kO#-iQ`O,5@kO#-wQ`O'#ImO#-aQ`O,5@kOOQ!0Lb1G0w1G0wO!(tQpO,5:uO!)PQpO,5:uOOQS,5:w,5:wO#.iQdO,5:wO#.qQMhO1G2yO9kQ`O1G2yOOQ!0Lf1G0u1G0uO#/PQ!0MxO1G0uO#0UQ!0MvO,5;VOOQ!0Lh'#GW'#GWO#0rQ!0MzO'#JlO!$wQlO1G0uO#2}Q!fO'#JwO%[QlO'#JwO#3XQ`O,5:eOOQ!0Lh'#D_'#D_OOQ!0Lf1G1O1G1OO%[QlO1G1OOOQ!0Lf1G1f1G1fO#3^Q`O1G1OO#5rQ!0MxO1G1PO#5yQ!0MxO1G1PO#8aQ!0MxO1G1PO#8hQ!0MxO1G1PO#;OQ!0MxO1G1PO#=fQ!0MxO1G1PO#=mQ!0MxO1G1PO#=tQ!0MxO1G1PO#@[Q!0MxO1G1PO#@cQ!0MxO1G1PO#BpQ?MtO'#CiO#DkQ?MtO1G1`O#DrQ?MtO'#JsO#EVQ!0MxO,5?[OOQ!0Lb-E<n-E<nO#GdQ!0MxO1G1PO#HaQ!0MzO1G1POOQ!0Lf1G1P1G1PO#IdQMjO'#J|O#InQ`O,5:xO#IsQ!0MxO1G1cO#JgQ,UO,5<WO#JoQ,UO,5<XO#JwQ,UO'#FoO#K`Q`O'#FnOOQO'#KY'#KYOOQO'#In'#InO#KeQ,UO1G1nOOQ!0Lf1G1n1G1nOOOW1G1y1G1yO#KvQ?MtO'#JrO#LQQ`O,5<bO!)[QlO,5<bOOOW-E<m-E<mOOQ!0Lf1G1l1G1lO#LVQpO'#KXOOQ!0Lf,5<d,5<dO#L_QpO,5<dO#LdQMhO'#DTOOOO'#Ib'#IbO#LkO#@ItO,59mOOQ!0Lh,59m,59mO%[QlO1G2PO!8lQ`O'#IrO#LvQ`O,5<zOOQ!0Lh,5<w,5<wO!,TQMhO'#IuO#MdQMjO,5=XO!,TQMhO'#IwO#NVQMjO,5=ZO!&zQMhO,5=]OOQO1G2S1G2SO#NaQ!dO'#CrO#NtQ(CWO'#ErO$ |QpO'#GbO$!dQ!dO,5<sO$!kQ`O'#K[O9eQ`O'#K[O$!yQ`O,5<uO$#aQ!dO'#C{O!,TQMhO,5<tO$#kQ`O'#GZO$$PQ`O,5<tO$$UQ!dO'#GWO$$cQ!dO'#K]O$$mQ`O'#K]O!&zQMhO'#K]O$$rQ`O,5<xO$$wQlO'#JvO$%RQpO'#GcO#$`QpO'#GcO$%dQ`O'#GgO!3oQ`O'#GkO$%iQ!0LrO'#ItO$%tQpO,5<|OOQ!0Lp,5<|,5<|O$%{QpO'#GcO$&YQpO'#GdO$&kQpO'#GdO$&pQMjO,5=XO$'QQMjO,5=ZOOQ!0Lh,5=^,5=^O!,TQMhO,5@VO!,TQMhO,5@VO$'bQ`O'#IyO$'vQ`O,5@UO$(OQ`O,59aOOQ!0Lh,59i,59iO$(TQ`O,5@VO$)TQ$IYO,59uOOQ!0Lh'#Jp'#JpO$)vQMjO,5<kO$*iQMjO,5<mO@zQ`O,5<oOOQ!0Lh,5<p,5<pO$*sQ`O,5<vO$*xQMjO,5<{O$+YQ`O'#KPO!$wQlO1G2RO$+_Q`O1G2RO9eQ`O'#KSO9eQ`O'#EtO%[QlO'#EtO9eQ`O'#I{O$+dQ!0LrO,5@{OOQ[1G2}1G2}OOQ[1G4`1G4`OOQ!0Lf1G/|1G/|OOQ!0Lf1G/z1G/zO$-fQ!0MxO1G0UOOQ[1G2y1G2yO!&zQMhO1G2yO%[QlO1G2yO#.tQ`O1G2yO$/jQMhO'#EkOOQ!0Lb,5@T,5@TO$/wQ!0LrO,5@TOOQ[1G.u1G.uO!ByQ!0LrO1G.uO!CUQpO1G.uO!C^QMhO1G.uO$0YQ`O1G0uO$0_Q`O'#CiO$0jQ`O'#KeO$0rQ`O,5=|O$0wQ`O'#KeO$0|Q`O'#KeO$1[Q`O'#JRO$1jQ`O,5AOO$1rQ!fO1G1iOOQ!0Lf1G1k1G1kO9kQ`O1G3fO@zQ`O1G3fO$1yQ`O1G3fO$2OQ`O1G3fO!DiQ`O1G3fO9uQ!0LrO1G3fOOQ[1G3f1G3fO!EcQ`O1G3UO!&zQMhO1G3RO$2TQ`O1G3ROOQ[1G3S1G3SO!&zQMhO1G3SO$2YQ`O1G3SO$2bQpO'#HQOOQ[1G3U1G3UO!6_QpO'#I}O!EhQ!bO1G3XOOQ[1G3X1G3XOOQ[,5=r,5=rO$2jQMhO,5=tO9kQ`O,5=tO$%dQ`O,5=vO9`Q`O,5=vO!CUQpO,5=vO!C^QMhO,5=vO:dQMhO,5=vO$2xQ`O'#KcO$3TQ`O,5=wOOQ[1G.k1G.kO$3YQ!0LrO1G.kO@zQ`O1G.kO$3eQ`O1G.kO9uQ!0LrO1G.kO$5mQ!fO,5AQO$5zQ`O,5AQO9eQ`O,5AQO$6VQlO,5>PO$6^Q`O,5>POOQ[1G3i1G3iO`QlO1G3iOOQ[1G3o1G3oOOQ[1G3q1G3qO?TQ`O1G3sO$6cQlO1G3uO$:gQlO'#HtOOQ[1G3x1G3xO$:tQ`O'#HzO?YQ`O'#H|OOQ[1G4O1G4OO$:|QlO1G4OO9uQ!0LrO1G4UOOQ[1G4W1G4WOOQ!0Lb'#G_'#G_O9uQ!0LrO1G4YO9uQ!0LrO1G4[O$?TQ`O,5@bO!)[QlO,5;`O9eQ`O,5;`O?YQ`O,5:XO!)[QlO,5:XO!CUQpO,5:XO$?YQ?MtO,5:XOOQO,5;`,5;`O$?dQpO'#IeO$?zQ`O,5@aOOQ!0Lf1G/r1G/rO$@SQpO'#IkO$@^Q`O,5@pOOQ!0Lb1G0y1G0yO#$`QpO,5:XOOQO'#Ig'#IgO$@fQpO,5:qOOQ!0Ln,5:q,5:qO#(ZQ`O1G0ZOOQ!0Lf1G0Z1G0ZO%[QlO1G0ZOOQ!0Lf1G0t1G0tO?YQ`O1G0tO!CUQpO1G0tO!C^QMhO1G0tOOQ!0Lb1G5|1G5|O!ByQ!0LrO1G0^OOQO1G0m1G0mO%[QlO1G0mO$@mQ!0LrO1G0mO$@xQ!0LrO1G0mO!CUQpO1G0^ODWQpO1G0^O$AWQ!0LrO1G0mOOQO1G0^1G0^O$AlQ!0MxO1G0mPOOO-E<[-E<[POOO1G.h1G.hOOOO1G/i1G/iO$AvQ!bO,5<iO$BOQ!fO1G4jOOQO1G4p1G4pO%[QlO,5?OO$BYQ`O1G5zO$BbQ`O1G6YO$BjQ!fO1G6ZO9eQ`O,5?UO$BtQ!0MxO1G6WO%[QlO1G6WO$CUQ!0LrO1G6WO$CgQ`O1G6VO$CgQ`O1G6VO9eQ`O1G6VO$CoQ`O,5?XO9eQ`O,5?XOOQO,5?X,5?XO$DTQ`O,5?XO$+YQ`O,5?XOOQO-E<k-E<kOOQS1G0a1G0aOOQS1G0c1G0cO#.lQ`O1G0cOOQ[7+(e7+(eO!&zQMhO7+(eO%[QlO7+(eO$DcQ`O7+(eO$DnQMhO7+(eO$D|Q!0MzO,5=XO$GXQ!0MzO,5=ZO$IdQ!0MzO,5=XO$KuQ!0MzO,5=ZO$NWQ!0MzO,59uO%!]Q!0MzO,5<kO%$hQ!0MzO,5<mO%&sQ!0MzO,5<{OOQ!0Lf7+&a7+&aO%)UQ!0MxO7+&aO%)xQlO'#IfO%*VQ`O,5@cO%*_Q!fO,5@cOOQ!0Lf1G0P1G0PO%*iQ`O7+&jOOQ!0Lf7+&j7+&jO%*nQ?MtO,5:fO%[QlO7+&zO%*xQ?MtO,5:bO%+VQ?MtO,5:jO%+aQ?MtO,5:lO%+kQMhO'#IiO%+uQ`O,5@hOOQ!0Lh1G0d1G0dOOQO1G1r1G1rOOQO1G1s1G1sO%+}Q!jO,5<ZO!)[QlO,5<YOOQO-E<l-E<lOOQ!0Lf7+'Y7+'YOOOW7+'e7+'eOOOW1G1|1G1|O%,YQ`O1G1|OOQ!0Lf1G2O1G2OOOOO,59o,59oO%,_Q!dO,59oOOOO-E<`-E<`OOQ!0Lh1G/X1G/XO%,fQ!0MxO7+'kOOQ!0Lh,5?^,5?^O%-YQMhO1G2fP%-aQ`O'#IrPOQ!0Lh-E<p-E<pO%-}QMjO,5?aOOQ!0Lh-E<s-E<sO%.pQMjO,5?cOOQ!0Lh-E<u-E<uO%.zQ!dO1G2wO%/RQ!dO'#CrO%/iQMhO'#KSO$$wQlO'#JvOOQ!0Lh1G2_1G2_O%/sQ`O'#IqO%0[Q`O,5@vO%0[Q`O,5@vO%0dQ`O,5@vO%0oQ`O,5@vOOQO1G2a1G2aO%0}QMjO1G2`O$+YQ`O'#K[O!,TQMhO1G2`O%1_Q(CWO'#IsO%1lQ`O,5@wO!&zQMhO,5@wO%1tQ!dO,5@wOOQ!0Lh1G2d1G2dO%4UQ!fO'#CiO%4`Q`O,5=POOQ!0Lb,5<},5<}O%4hQpO,5<}OOQ!0Lb,5=O,5=OOCwQ`O,5<}O%4sQpO,5<}OOQ!0Lb,5=R,5=RO$+YQ`O,5=VOOQO,5?`,5?`OOQO-E<r-E<rOOQ!0Lp1G2h1G2hO#$`QpO,5<}O$$wQlO,5=PO%5RQ`O,5=OO%5^QpO,5=OO!,TQMhO'#IuO%6WQMjO1G2sO!,TQMhO'#IwO%6yQMjO1G2uO%7TQMjO1G5qO%7_QMjO1G5qOOQO,5?e,5?eOOQO-E<w-E<wOOQO1G.{1G.{O!,TQMhO1G5qO!,TQMhO1G5qO!:]QpO,59wO%[QlO,59wOOQ!0Lh,5<j,5<jO%7lQ`O1G2ZO!,TQMhO1G2bO%7qQ!0MxO7+'mOOQ!0Lf7+'m7+'mO!$wQlO7+'mO%8eQ`O,5;`OOQ!0Lb,5?g,5?gOOQ!0Lb-E<y-E<yO%8jQ!dO'#K^O#(ZQ`O7+(eO4UQ!fO7+(eO$DfQ`O7+(eO%8tQ!0MvO'#CiO%9XQ!0MvO,5=SO%9lQ`O,5=SO%9tQ`O,5=SOOQ!0Lb1G5o1G5oOOQ[7+$a7+$aO!ByQ!0LrO7+$aO!CUQpO7+$aO!$wQlO7+&aO%9yQ`O'#JQO%:bQ`O,5APOOQO1G3h1G3hO9kQ`O,5APO%:bQ`O,5APO%:jQ`O,5APOOQO,5?m,5?mOOQO-E=P-E=POOQ!0Lf7+'T7+'TO%:oQ`O7+)QO9uQ!0LrO7+)QO9kQ`O7+)QO@zQ`O7+)QO%:tQ`O7+)QOOQ[7+)Q7+)QOOQ[7+(p7+(pO%:yQ!0MvO7+(mO!&zQMhO7+(mO!E^Q`O7+(nOOQ[7+(n7+(nO!&zQMhO7+(nO%;TQ`O'#KbO%;`Q`O,5=lOOQO,5?i,5?iOOQO-E<{-E<{OOQ[7+(s7+(sO%<rQpO'#HZOOQ[1G3`1G3`O!&zQMhO1G3`O%[QlO1G3`O%<yQ`O1G3`O%=UQMhO1G3`O9uQ!0LrO1G3bO$%dQ`O1G3bO9`Q`O1G3bO!CUQpO1G3bO!C^QMhO1G3bO%=dQ`O'#JPO%=xQ`O,5@}O%>QQpO,5@}OOQ!0Lb1G3c1G3cOOQ[7+$V7+$VO@zQ`O7+$VO9uQ!0LrO7+$VO%>]Q`O7+$VO%[QlO1G6lO%[QlO1G6mO%>bQ!0LrO1G6lO%>lQlO1G3kO%>sQ`O1G3kO%>xQlO1G3kOOQ[7+)T7+)TO9uQ!0LrO7+)_O`QlO7+)aOOQ['#Kh'#KhOOQ['#JS'#JSO%?PQlO,5>`OOQ[,5>`,5>`O%[QlO'#HuO%?^Q`O'#HwOOQ[,5>f,5>fO9eQ`O,5>fOOQ[,5>h,5>hOOQ[7+)j7+)jOOQ[7+)p7+)pOOQ[7+)t7+)tOOQ[7+)v7+)vO%?cQpO1G5|O%?}Q?MtO1G0zO%@XQ`O1G0zOOQO1G/s1G/sO%@dQ?MtO1G/sO?YQ`O1G/sO!)[QlO'#DmOOQO,5?P,5?POOQO-E<c-E<cOOQO,5?V,5?VOOQO-E<i-E<iO!CUQpO1G/sOOQO-E<e-E<eOOQ!0Ln1G0]1G0]OOQ!0Lf7+%u7+%uO#(ZQ`O7+%uOOQ!0Lf7+&`7+&`O?YQ`O7+&`O!CUQpO7+&`OOQO7+%x7+%xO$AlQ!0MxO7+&XOOQO7+&X7+&XO%[QlO7+&XO%@nQ!0LrO7+&XO!ByQ!0LrO7+%xO!CUQpO7+%xO%@yQ!0LrO7+&XO%AXQ!0MxO7++rO%[QlO7++rO%AiQ`O7++qO%AiQ`O7++qOOQO1G4s1G4sO9eQ`O1G4sO%AqQ`O1G4sOOQS7+%}7+%}O#(ZQ`O<<LPO4UQ!fO<<LPO%BPQ`O<<LPOOQ[<<LP<<LPO!&zQMhO<<LPO%[QlO<<LPO%BXQ`O<<LPO%BdQ!0MzO,5?aO%DoQ!0MzO,5?cO%FzQ!0MzO1G2`O%I]Q!0MzO1G2sO%KhQ!0MzO1G2uO%MsQ!fO,5?QO%[QlO,5?QOOQO-E<d-E<dO%M}Q`O1G5}OOQ!0Lf<<JU<<JUO%NVQ?MtO1G0uO&!^Q?MtO1G1PO&!eQ?MtO1G1PO&$fQ?MtO1G1PO&$mQ?MtO1G1PO&&nQ?MtO1G1PO&(oQ?MtO1G1PO&(vQ?MtO1G1PO&(}Q?MtO1G1PO&+OQ?MtO1G1PO&+VQ?MtO1G1PO&+^Q!0MxO<<JfO&-UQ?MtO1G1PO&.RQ?MvO1G1PO&/UQ?MvO'#JlO&1[Q?MtO1G1cO&1iQ?MtO1G0UO&1sQMjO,5?TOOQO-E<g-E<gO!)[QlO'#FqOOQO'#KZ'#KZOOQO1G1u1G1uO&1}Q`O1G1tO&2SQ?MtO,5?[OOOW7+'h7+'hOOOO1G/Z1G/ZO&2^Q!dO1G4xOOQ!0Lh7+(Q7+(QP!&zQMhO,5?^O!,TQMhO7+(cO&2eQ`O,5?]O9eQ`O,5?]O$+YQ`O,5?]OOQO-E<o-E<oO&2sQ`O1G6bO&2sQ`O1G6bO&2{Q`O1G6bO&3WQMjO7+'zO&3hQ!dO,5?_O&3rQ`O,5?_O!&zQMhO,5?_OOQO-E<q-E<qO&3wQ!dO1G6cO&4RQ`O1G6cO&4ZQ`O1G2kO!&zQMhO1G2kOOQ!0Lb1G2i1G2iOOQ!0Lb1G2j1G2jO%4hQpO1G2iO!CUQpO1G2iOCwQ`O1G2iOOQ!0Lb1G2q1G2qO&4`QpO1G2iO&4nQ`O1G2kO$+YQ`O1G2jOCwQ`O1G2jO$$wQlO1G2kO&4vQ`O1G2jO&5jQMjO,5?aOOQ!0Lh-E<t-E<tO&6]QMjO,5?cOOQ!0Lh-E<v-E<vO!,TQMhO7++]O&6gQMjO7++]O&6qQMjO7++]OOQ!0Lh1G/c1G/cO&7OQ`O1G/cOOQ!0Lh7+'u7+'uO&7TQMjO7+'|O&7eQ!0MxO<<KXOOQ!0Lf<<KX<<KXO&8XQ`O1G0zO!&zQMhO'#IzO&8^Q`O,5@xO&:`Q!fO<<LPO!&zQMhO1G2nO&:gQ!0LrO1G2nOOQ[<<G{<<G{O!ByQ!0LrO<<G{O&:xQ!0MxO<<I{OOQ!0Lf<<I{<<I{OOQO,5?l,5?lO&;lQ`O,5?lO&;qQ`O,5?lOOQO-E=O-E=OO&<PQ`O1G6kO&<PQ`O1G6kO9kQ`O1G6kO@zQ`O<<LlOOQ[<<Ll<<LlO&<XQ`O<<LlO9uQ!0LrO<<LlO9kQ`O<<LlOOQ[<<LX<<LXO%:yQ!0MvO<<LXOOQ[<<LY<<LYO!E^Q`O<<LYO&<^QpO'#I|O&<iQ`O,5@|O!)[QlO,5@|OOQ[1G3W1G3WOOQO'#JO'#JOO9uQ!0LrO'#JOO&<qQpO,5=uOOQ[,5=u,5=uO&<xQpO'#EgO&=PQpO'#GeO&=UQ`O7+(zO&=ZQ`O7+(zOOQ[7+(z7+(zO!&zQMhO7+(zO%[QlO7+(zO&=cQ`O7+(zOOQ[7+(|7+(|O9uQ!0LrO7+(|O$%dQ`O7+(|O9`Q`O7+(|O!CUQpO7+(|O&=nQ`O,5?kOOQO-E<}-E<}OOQO'#H^'#H^O&=yQ`O1G6iO9uQ!0LrO<<GqOOQ[<<Gq<<GqO@zQ`O<<GqO&>RQ`O7+,WO&>WQ`O7+,XO%[QlO7+,WO%[QlO7+,XOOQ[7+)V7+)VO&>]Q`O7+)VO&>bQlO7+)VO&>iQ`O7+)VOOQ[<<Ly<<LyOOQ[<<L{<<L{OOQ[-E=Q-E=QOOQ[1G3z1G3zO&>nQ`O,5>aOOQ[,5>c,5>cO&>sQ`O1G4QO9eQ`O7+&fO!)[QlO7+&fOOQO7+%_7+%_O&>xQ?MtO1G6ZO?YQ`O7+%_OOQ!0Lf<<Ia<<IaOOQ!0Lf<<Iz<<IzO?YQ`O<<IzOOQO<<Is<<IsO$AlQ!0MxO<<IsO%[QlO<<IsOOQO<<Id<<IdO!ByQ!0LrO<<IdO&?SQ!0LrO<<IsO&?_Q!0MxO<= ^O&?oQ`O<= ]OOQO7+*_7+*_O9eQ`O7+*_OOQ[ANAkANAkO&?wQ!fOANAkO!&zQMhOANAkO#(ZQ`OANAkO4UQ!fOANAkO&@OQ`OANAkO%[QlOANAkO&@WQ!0MzO7+'zO&BiQ!0MzO,5?aO&DtQ!0MzO,5?cO&GPQ!0MzO7+'|O&IbQ!fO1G4lO&IlQ?MtO7+&aO&KpQ?MvO,5=XO&MwQ?MvO,5=ZO&NXQ?MvO,5=XO&NiQ?MvO,5=ZO&NyQ?MvO,59uO'#PQ?MvO,5<kO'%SQ?MvO,5<mO''hQ?MvO,5<{O')^Q?MtO7+'kO')kQ?MtO7+'mO')xQ`O,5<]OOQO7+'`7+'`OOQ!0Lh7+*d7+*dO')}QMjO<<K}OOQO1G4w1G4wO'*UQ`O1G4wO'*aQ`O1G4wO'*oQ`O7++|O'*oQ`O7++|O!&zQMhO1G4yO'*wQ!dO1G4yO'+RQ`O7++}O'+ZQ`O7+(VO'+fQ!dO7+(VOOQ!0Lb7+(T7+(TOOQ!0Lb7+(U7+(UO!CUQpO7+(TOCwQ`O7+(TO'+pQ`O7+(VO!&zQMhO7+(VO$+YQ`O7+(UO'+uQ`O7+(VOCwQ`O7+(UO'+}QMjO<<NwO!,TQMhO<<NwOOQ!0Lh7+$}7+$}O',XQ!dO,5?fOOQO-E<x-E<xO',cQ!0MvO7+(YO!&zQMhO7+(YOOQ[AN=gAN=gO9kQ`O1G5WOOQO1G5W1G5WO',sQ`O1G5WO',xQ`O7+,VO',xQ`O7+,VO9uQ!0LrOANBWO@zQ`OANBWOOQ[ANBWANBWO'-QQ`OANBWOOQ[ANAsANAsOOQ[ANAtANAtO'-VQ`O,5?hOOQO-E<z-E<zO'-bQ?MtO1G6hOOQO,5?j,5?jOOQO-E<|-E<|OOQ[1G3a1G3aO'-lQ`O,5=POOQ[<<Lf<<LfO!&zQMhO<<LfO&=UQ`O<<LfO'-qQ`O<<LfO%[QlO<<LfOOQ[<<Lh<<LhO9uQ!0LrO<<LhO$%dQ`O<<LhO9`Q`O<<LhO'-yQpO1G5VO'.UQ`O7+,TOOQ[AN=]AN=]O9uQ!0LrOAN=]OOQ[<= r<= rOOQ[<= s<= sO'.^Q`O<= rO'.cQ`O<= sOOQ[<<Lq<<LqO'.hQ`O<<LqO'.mQlO<<LqOOQ[1G3{1G3{O?YQ`O7+)lO'.tQ`O<<JQO'/PQ?MtO<<JQOOQO<<Hy<<HyOOQ!0LfAN?fAN?fOOQOAN?_AN?_O$AlQ!0MxOAN?_OOQOAN?OAN?OO%[QlOAN?_OOQO<<My<<MyOOQ[G27VG27VO!&zQMhOG27VO#(ZQ`OG27VO'/ZQ!fOG27VO4UQ!fOG27VO'/bQ`OG27VO'/jQ?MtO<<JfO'/wQ?MvO1G2`O'1mQ?MvO,5?aO'3pQ?MvO,5?cO'5sQ?MvO1G2sO'7vQ?MvO1G2uO'9yQ?MtO<<KXO':WQ?MtO<<I{OOQO1G1w1G1wO!,TQMhOANAiOOQO7+*c7+*cO':eQ`O7+*cO':pQ`O<= hO':xQ!dO7+*eOOQ!0Lb<<Kq<<KqO$+YQ`O<<KqOCwQ`O<<KqO';SQ`O<<KqO!&zQMhO<<KqOOQ!0Lb<<Ko<<KoO!CUQpO<<KoO';_Q!dO<<KqOOQ!0Lb<<Kp<<KpO';iQ`O<<KqO!&zQMhO<<KqO$+YQ`O<<KpO';nQMjOANDcO';xQ!0MvO<<KtOOQO7+*r7+*rO9kQ`O7+*rO'<YQ`O<= qOOQ[G27rG27rO9uQ!0LrOG27rO@zQ`OG27rO!)[QlO1G5SO'<bQ`O7+,SO'<jQ`O1G2kO&=UQ`OANBQOOQ[ANBQANBQO!&zQMhOANBQO'<oQ`OANBQOOQ[ANBSANBSO9uQ!0LrOANBSO$%dQ`OANBSOOQO'#H_'#H_OOQO7+*q7+*qOOQ[G22wG22wOOQ[ANE^ANE^OOQ[ANE_ANE_OOQ[ANB]ANB]O'<wQ`OANB]OOQ[<<MW<<MWO!)[QlOAN?lOOQOG24yG24yO$AlQ!0MxOG24yO#(ZQ`OLD,qOOQ[LD,qLD,qO!&zQMhOLD,qO'<|Q!fOLD,qO'=TQ?MvO7+'zO'>yQ?MvO,5?aO'@|Q?MvO,5?cO'CPQ?MvO7+'|O'DuQMjOG27TOOQO<<M}<<M}OOQ!0LbANA]ANA]O$+YQ`OANA]OCwQ`OANA]O'EVQ!dOANA]OOQ!0LbANAZANAZO'E^Q`OANA]O!&zQMhOANA]O'EiQ!dOANA]OOQ!0LbANA[ANA[OOQO<<N^<<N^OOQ[LD-^LD-^O9uQ!0LrOLD-^O'EsQ?MtO7+*nOOQO'#Gf'#GfOOQ[G27lG27lO&=UQ`OG27lO!&zQMhOG27lOOQ[G27nG27nO9uQ!0LrOG27nOOQ[G27wG27wO'E}Q?MtOG25WOOQOLD*eLD*eOOQ[!$(!]!$(!]O#(ZQ`O!$(!]O!&zQMhO!$(!]O'FXQ!0MzOG27TOOQ!0LbG26wG26wO$+YQ`OG26wO'HjQ`OG26wOCwQ`OG26wO'HuQ!dOG26wO!&zQMhOG26wOOQ[!$(!x!$(!xOOQ[LD-WLD-WO&=UQ`OLD-WOOQ[LD-YLD-YOOQ[!)9Ew!)9EwO#(ZQ`O!)9EwOOQ!0LbLD,cLD,cO$+YQ`OLD,cOCwQ`OLD,cO'H|Q`OLD,cO'IXQ!dOLD,cOOQ[!$(!r!$(!rOOQ[!.K;c!.K;cO'I`Q?MvOG27TOOQ!0Lb!$( }!$( }O$+YQ`O!$( }OCwQ`O!$( }O'KUQ`O!$( }OOQ!0Lb!)9Ei!)9EiO$+YQ`O!)9EiOCwQ`O!)9EiOOQ!0Lb!.K;T!.K;TO$+YQ`O!.K;TOOQ!0Lb!4/0o!4/0oO!)[QlO'#DzO1PQ`O'#EXO'KaQ!fO'#JrO'KhQ!L^O'#DvO'KoQlO'#EOO'KvQ!fO'#CiO'N^Q!fO'#CiO!)[QlO'#EQO'NnQlO,5;ZO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO'#IpO(!qQ`O,5<iO!)[QlO,5;eO(!yQMhO,5;eO($dQMhO,5;eO!)[QlO,5;wO!&zQMhO'#GmO(!yQMhO'#GmO!&zQMhO'#GoO(!yQMhO'#GoO1SQ`O'#DZO1SQ`O'#DZO!&zQMhO'#GPO(!yQMhO'#GPO!&zQMhO'#GRO(!yQMhO'#GRO!&zQMhO'#GaO(!yQMhO'#GaO!)[QlO,5:jO($kQpO'#D_O($uQpO'#JvO!)[QlO,5@oO'NnQlO1G0uO(%PQ?MtO'#CiO!)[QlO1G2PO!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO(%ZQ!dO'#CrO!&zQMhO,5<tO(!yQMhO,5<tO'NnQlO1G2RO!)[QlO7+&zO!&zQMhO1G2`O(!yQMhO1G2`O!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO!&zQMhO1G2bO(!yQMhO1G2bO'NnQlO7+'mO'NnQlO7+&aO!&zQMhOANAiO(!yQMhOANAiO(%nQ`O'#EoO(%sQ`O'#EoO(%{Q`O'#F]O(&QQ`O'#EyO(&VQ`O'#KTO(&bQ`O'#KRO(&mQ`O,5;ZO(&rQMjO,5<eO(&yQ`O'#GYO('OQ`O'#GYO('TQ`O,5<eO(']Q`O,5<gO('eQ`O,5;ZO('mQ?MtO1G1`O('tQ`O,5<tO('yQ`O,5<tO((OQ`O,5<vO((TQ`O,5<vO((YQ`O1G2RO((_Q`O1G0uO((dQMjO<<K}O((kQMjO<<K}O((rQMhO'#F|O9`Q`O'#F{OAuQ`O'#EnO!)[QlO,5;tO!3oQ`O'#GYO!3oQ`O'#GYO!3oQ`O'#G[O!3oQ`O'#G[O!,TQMhO7+(cO!,TQMhO7+(cO%.zQ!dO1G2wO%.zQ!dO1G2wO!&zQMhO,5=]O!&zQMhO,5=]",
        stateData: "()x~O'|OS'}OSTOS(ORQ~OPYOQYOSfOY!VOaqOdzOeyOl!POpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!uwO!xxO!|]O$W|O$niO%h}O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO&W!WO&^!XO&`!YO&b!ZO&d![O&g!]O&m!^O&s!_O&u!`O&w!aO&y!bO&{!cO(TSO(VTO(YUO(aVO(o[O~OWtO~P`OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa!wOs!nO!S!oO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!xO#W!pO#X!pO#[!zO#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O(O!{O~OP]XR]X[]Xa]Xj]Xr]X!Q]X!S]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X'z]X(a]X(r]X(y]X(z]X~O!g%RX~P(qO_!}O(V#PO(W!}O(X#PO~O_#QO(X#PO(Y#PO(Z#QO~Ox#SO!U#TO(b#TO(c#VO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T<ZO(VTO(YUO(aVO(o[O~O![#ZO!]#WO!Y(hP!Y(vP~P+}O!^#cO~P`OPYOQYOSfOd!jOe!iOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(VTO(YUO(aVO(o[O~Op#mO![#iO!|]O#i#lO#j#iO(T<[O!k(sP~P.iO!l#oO(T#nO~O!x#sO!|]O%h#tO~O#k#uO~O!g#vO#k#uO~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!]$_O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa(fX'z(fX'w(fX!k(fX!Y(fX!_(fX%i(fX!g(fX~P1qO#S$dO#`$eO$Q$eOP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX!_(gX%i(gX~Oa(gX'z(gX'w(gX!Y(gX!k(gXv(gX!g(gX~P4UO#`$eO~O$]$hO$_$gO$f$mO~OSfO!_$nO$i$oO$k$qO~Oh%VOj%dOk%dOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T$sO(VTO(YUO(a$uO(y$}O(z%POg(^P~Ol%[O~P7eO!l%eO~O!S%hO!_%iO(T%gO~O!g%mO~Oa%nO'z%nO~O!Q%rO~P%[O(U!lO~P%[O%n%vO~P%[Oh%VO!l%eO(T%gO(U!lO~Oe%}O!l%eO(T%gO~Oj$RO~O!_&PO(T%gO(U!lO(VTO(YUO`)WP~O!Q&SO!l&RO%j&VO&T&WO~P;SO!x#sO~O%s&YO!S)SX!_)SX(T)SX~O(T&ZO~Ol!PO!u&`O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO~Od&eOe&dO!x&bO%h&cO%{&aO~P<bOd&hOeyOl!PO!_&gO!u&`O!xxO!|]O%h}O%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO~Ob&kO#`&nO%j&iO(U!lO~P=gO!l&oO!u&sO~O!l#oO~O!_XO~Oa%nO'x&{O'z%nO~Oa%nO'x'OO'z%nO~Oa%nO'x'QO'z%nO~O'w]X!Y]Xv]X!k]X&[]X!_]X%i]X!g]X~P(qO!b'_O!c'WO!d'WO(U!lO(VTO(YUO~Os'UO!S'TO!['XO(e'SO!^(iP!^(xP~P@nOn'bO!_'`O(T%gO~Oe'gO!l%eO(T%gO~O!Q&SO!l&RO~Os!nO!S!oO!|<VO#T!pO#U!pO#W!pO#X!pO(U!lO(VTO(YUO(e!mO(o!sO~O!b'mO!c'lO!d'lO#V!pO#['nO#]'nO~PBYOa%nOh%VO!g#vO!l%eO'z%nO(r'pO~O!p'tO#`'rO~PChOs!nO!S!oO(VTO(YUO(e!mO(o!sO~O!_XOs(mX!S(mX!b(mX!c(mX!d(mX!|(mX#T(mX#U(mX#V(mX#W(mX#X(mX#[(mX#](mX(U(mX(V(mX(Y(mX(e(mX(o(mX~O!c'lO!d'lO(U!lO~PDWO(P'xO(Q'xO(R'zO~O_!}O(V'|O(W!}O(X'|O~O_#QO(X'|O(Y'|O(Z#QO~Ov(OO~P%[Ox#SO!U#TO(b#TO(c(RO~O![(TO!Y'WX!Y'^X!]'WX!]'^X~P+}O!](VO!Y(hX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!](VO!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~O!Y(hX~PHRO!Y([O~O!Y(uX!](uX!g(uX!k(uX(r(uX~O#`(uX#k#dX!^(uX~PJUO#`(]O!Y(wX!](wX~O!](^O!Y(vX~O!Y(aO~O#`$eO~PJUO!^(bO~P`OR#zO!Q#yO!S#{O!l#xO(aVOP!na[!naj!nar!na!]!na!p!na#R!na#n!na#o!na#p!na#q!na#r!na#s!na#t!na#u!na#v!na#x!na#z!na#{!na(r!na(y!na(z!na~Oa!na'z!na'w!na!Y!na!k!nav!na!_!na%i!na!g!na~PKlO!k(cO~O!g#vO#`(dO(r'pO!](tXa(tX'z(tX~O!k(tX~PNXO!S%hO!_%iO!|]O#i(iO#j(hO(T%gO~O!](jO!k(sX~O!k(lO~O!S%hO!_%iO#j(hO(T%gO~OP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~O!g#vO!k(gX~P! uOR(nO!Q(mO!l#xO#S$dO!|!{a!S!{a~O!x!{a%h!{a!_!{a#i!{a#j!{a(T!{a~P!#vO!x(rO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~O#k(xO~O![(zO!k(kP~P%[O(e(|O(o[O~O!S)OO!l#xO(e(|O(o[O~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]$_Oa$qa'z$qa'w$qa!k$qa!Y$qa!_$qa%i$qa!g$qa~Ol)dO~P!&zOh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Og(pP~P!,TO!Q)iO!g)hO!_$^X$Z$^X$]$^X$_$^X$f$^X~O!g)hO!_({X$Z({X$]({X$_({X$f({X~O!Q)iO~P!.^O!Q)iO!_({X$Z({X$]({X$_({X$f({X~O!_)kO$Z)oO$])jO$_)jO$f)pO~O![)sO~P!)[O$]$hO$_$gO$f)wO~On$zX!Q$zX#S$zX'y$zX(y$zX(z$zX~OgmXg$zXnmX!]mX#`mX~P!0SOx)yO(b)zO(c)|O~On*VO!Q*OO'y*PO(y$}O(z%PO~Og)}O~P!1WOg*WO~Oh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S*YO!_*ZO!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op*`O![*^O(T*XO!k)OP~P!1uO#k*aO~O!l*bO~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T*dO(VTO(YUO(a$uO(y$}O(z%PO~O![*gO!Y)PP~P!3tOr*sOs!nO!S*iO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO(e!mO~O!^*pO~P!5iO#S$dOn(`X!Q(`X'y(`X(y(`X(z(`X!](`X#`(`X~Og(`X$O(`X~P!6kOn*xO#`*wOg(_X!](_X~O!]*yOg(^X~Oj%dOk%dOl%dO(T&ZOg(^P~Os*|O~Og)}O(T&ZO~O!l+SO~O(T(vO~Op+WO!S%hO![#iO!_%iO!|]O#i#lO#j#iO(T%gO!k(sP~O!g#vO#k+XO~O!S%hO![+ZO!](^O!_%iO(T%gO!Y(vP~Os'[O!S+]O![+[O(VTO(YUO(e(|O~O!^(xP~P!9|O!]+^Oa)TX'z)TX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa!ja!]!ja'z!ja'w!ja!Y!ja!k!jav!ja!_!ja%i!ja!g!ja~P!:tOR#zO!Q#yO!S#{O!l#xO(aVOP!ra[!raj!rar!ra!]!ra!p!ra#R!ra#n!ra#o!ra#p!ra#q!ra#r!ra#s!ra#t!ra#u!ra#v!ra#x!ra#z!ra#{!ra(r!ra(y!ra(z!ra~Oa!ra'z!ra'w!ra!Y!ra!k!rav!ra!_!ra%i!ra!g!ra~P!=[OR#zO!Q#yO!S#{O!l#xO(aVOP!ta[!taj!tar!ta!]!ta!p!ta#R!ta#n!ta#o!ta#p!ta#q!ta#r!ta#s!ta#t!ta#u!ta#v!ta#x!ta#z!ta#{!ta(r!ta(y!ta(z!ta~Oa!ta'z!ta'w!ta!Y!ta!k!tav!ta!_!ta%i!ta!g!ta~P!?rOh%VOn+gO!_'`O%i+fO~O!g+iOa(]X!_(]X'z(]X!](]X~Oa%nO!_XO'z%nO~Oh%VO!l%eO~Oh%VO!l%eO(T%gO~O!g#vO#k(xO~Ob+tO%j+uO(T+qO(VTO(YUO!^)XP~O!]+vO`)WX~O[+zO~O`+{O~O!_&PO(T%gO(U!lO`)WP~O%j,OO~P;SOh%VO#`,SO~Oh%VOn,VO!_$|O~O!_,XO~O!Q,ZO!_XO~O%n%vO~O!x,`O~Oe,eO~Ob,fO(T#nO(VTO(YUO!^)VP~Oe%}O~O%j!QO(T&ZO~P=gO[,kO`,jO~OPYOQYOSfOdzOeyOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!iuO!lZO!oYO!pYO!qYO!svO!xxO!|]O$niO%h}O(VTO(YUO(aVO(o[O~O!_!eO!u!gO$W!kO(T!dO~P!FyO`,jOa%nO'z%nO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa,pOl!OO!uwO%l!OO%m!OO%n!OO~P!IcO!l&oO~O&^,vO~O!_,xO~O&o,zO&q,{OP&laQ&laS&laY&laa&lad&lae&lal&lap&lar&las&lat&laz&la|&la!O&la!S&la!W&la!X&la!_&la!i&la!l&la!o&la!p&la!q&la!s&la!u&la!x&la!|&la$W&la$n&la%h&la%j&la%l&la%m&la%n&la%q&la%s&la%v&la%w&la%y&la&W&la&^&la&`&la&b&la&d&la&g&la&m&la&s&la&u&la&w&la&y&la&{&la'w&la(T&la(V&la(Y&la(a&la(o&la!^&la&e&lab&la&j&la~O(T-QO~Oh!eX!]!RX!^!RX!g!RX!g!eX!l!eX#`!RX~O!]!eX!^!eX~P#!iO!g-VO#`-UOh(jX!]#hX!^#hX!g(jX!l(jX~O!](jX!^(jX~P##[Oh%VO!g-XO!l%eO!]!aX!^!aX~Os!nO!S!oO(VTO(YUO(e!mO~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(VTO(YUO(aVO(o[O~O(T=QO~P#$qO!]-]O!^(iX~O!^-_O~O!g-VO#`-UO!]#hX!^#hX~O!]-`O!^(xX~O!^-bO~O!c-cO!d-cO(U!lO~P#$`O!^-fO~P'_On-iO!_'`O~O!Y-nO~Os!{a!b!{a!c!{a!d!{a#T!{a#U!{a#V!{a#W!{a#X!{a#[!{a#]!{a(U!{a(V!{a(Y!{a(e!{a(o!{a~P!#vO!p-sO#`-qO~PChO!c-uO!d-uO(U!lO~PDWOa%nO#`-qO'z%nO~Oa%nO!g#vO#`-qO'z%nO~Oa%nO!g#vO!p-sO#`-qO'z%nO(r'pO~O(P'xO(Q'xO(R-zO~Ov-{O~O!Y'Wa!]'Wa~P!:tO![.PO!Y'WX!]'WX~P%[O!](VO!Y(ha~O!Y(ha~PHRO!](^O!Y(va~O!S%hO![.TO!_%iO(T%gO!Y'^X!]'^X~O#`.VO!](ta!k(taa(ta'z(ta~O!g#vO~P#,wO!](jO!k(sa~O!S%hO!_%iO#j.ZO(T%gO~Op.`O!S%hO![.]O!_%iO!|]O#i._O#j.]O(T%gO!]'aX!k'aX~OR.dO!l#xO~Oh%VOn.gO!_'`O%i.fO~Oa#ci!]#ci'z#ci'w#ci!Y#ci!k#civ#ci!_#ci%i#ci!g#ci~P!:tOn>]O!Q*OO'y*PO(y$}O(z%PO~O#k#_aa#_a#`#_a'z#_a!]#_a!k#_a!_#_a!Y#_a~P#/sO#k(`XP(`XR(`X[(`Xa(`Xj(`Xr(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X'z(`X(a(`X(r(`X!k(`X!Y(`X'w(`Xv(`X!_(`X%i(`X!g(`X~P!6kO!].tO!k(kX~P!:tO!k.wO~O!Y.yO~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mia#mij#mir#mi!]#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#n#mi~P#3cO#n$OO~P#3cOP$[OR#zOr$aO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO[#mia#mij#mi!]#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#r#mi~P#6QO#r$QO~P#6QOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO(aVOa#mi!]#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#v#mi~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO(aVO(z#}Oa#mi!]#mi#z#mi#{#mi'z#mi(r#mi(y#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#x$UO~P#;VO#x#mi~P#;VO#v$SO~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO(aVO(y#|O(z#}Oa#mi!]#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#z#mi~P#={O#z$WO~P#={OP]XR]X[]Xj]Xr]X!Q]X!S]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X!]]X!^]X~O$O]X~P#@jOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO#z<gO#{<hO(aVO(r$YO(y#|O(z#}O~O$O.{O~P#BwO#S$dO#`<nO$Q<nO$O(gX!^(gX~P! uOa'da!]'da'z'da'w'da!k'da!Y'dav'da!_'da%i'da!g'da~P!:tO[#mia#mij#mir#mi!]#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO(y#mi(z#mi~P#EyOn>]O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P#EyO!]/POg(pX~P!1WOg/RO~Oa$Pi!]$Pi'z$Pi'w$Pi!Y$Pi!k$Piv$Pi!_$Pi%i$Pi!g$Pi~P!:tO$]/SO$_/SO~O$]/TO$_/TO~O!g)hO#`/UO!_$cX$Z$cX$]$cX$_$cX$f$cX~O![/VO~O!_)kO$Z/XO$])jO$_)jO$f/YO~O!]<iO!^(fX~P#BwO!^/ZO~O!g)hO$f({X~O$f/]O~Ov/^O~P!&zOx)yO(b)zO(c/aO~O!S/dO~O(y$}On%aa!Q%aa'y%aa(z%aa!]%aa#`%aa~Og%aa$O%aa~P#L{O(z%POn%ca!Q%ca'y%ca(y%ca!]%ca#`%ca~Og%ca$O%ca~P#MnO!]fX!gfX!kfX!k$zX(rfX~P!0SOp%WO![/mO!](^O(T/lO!Y(vP!Y)PP~P!1uOr*sO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO~Os<}O!S/nO![+[O!^*pO(e<|O!^(xP~P$ [O!k/oO~P#/sO!]/pO!g#vO(r'pO!k)OX~O!k/uO~OnoX!QoX'yoX(yoX(zoX~O!g#vO!koX~P$#OOp/wO!S%hO![*^O!_%iO(T%gO!k)OP~O#k/xO~O!Y$zX!]$zX!g%RX~P!0SO!]/yO!Y)PX~P#/sO!g/{O~O!Y/}O~OpkO(T0OO~P.iOh%VOr0TO!g#vO!l%eO(r'pO~O!g+iO~Oa%nO!]0XO'z%nO~O!^0ZO~P!5iO!c0[O!d0[O(U!lO~P#$`Os!nO!S0]O(VTO(YUO(e!mO~O#[0_O~Og%aa!]%aa#`%aa$O%aa~P!1WOg%ca!]%ca#`%ca$O%ca~P!1WOj%dOk%dOl%dO(T&ZOg'mX!]'mX~O!]*yOg(^a~Og0hO~On0jO#`0iOg(_a!](_a~OR0kO!Q0kO!S0lO#S$dOn}a'y}a(y}a(z}a!]}a#`}a~Og}a$O}a~P$(cO!Q*OO'y*POn$sa(y$sa(z$sa!]$sa#`$sa~Og$sa$O$sa~P$)_O!Q*OO'y*POn$ua(y$ua(z$ua!]$ua#`$ua~Og$ua$O$ua~P$*QO#k0oO~Og%Ta!]%Ta#`%Ta$O%Ta~P!1WO!g#vO~O#k0rO~O!]+^Oa)Ta'z)Ta~OR#zO!Q#yO!S#{O!l#xO(aVOP!ri[!rij!rir!ri!]!ri!p!ri#R!ri#n!ri#o!ri#p!ri#q!ri#r!ri#s!ri#t!ri#u!ri#v!ri#x!ri#z!ri#{!ri(r!ri(y!ri(z!ri~Oa!ri'z!ri'w!ri!Y!ri!k!riv!ri!_!ri%i!ri!g!ri~P$+oOh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op0{O%]0|O(T0zO~P$.VO!g+iOa(]a!_(]a'z(]a!](]a~O#k1SO~O[]X!]fX!^fX~O!]1TO!^)XX~O!^1VO~O[1WO~Ob1YO(T+qO(VTO(YUO~O!_&PO(T%gO`'uX!]'uX~O!]+vO`)Wa~O!k1]O~P!:tO[1`O~O`1aO~O#`1fO~On1iO!_$|O~O(e(|O!^)UP~Oh%VOn1rO!_1oO%i1qO~O[1|O!]1zO!^)VX~O!^1}O~O`2POa%nO'z%nO~O(T#nO(VTO(YUO~O#S$dO#`$eO$Q$eOP(gXR(gX[(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~Oj2SO&[2TOa(gX~P$3pOj2SO#`$eO&[2TO~Oa2VO~P%[Oa2XO~O&e2[OP&ciQ&ciS&ciY&cia&cid&cie&cil&cip&cir&cis&cit&ciz&ci|&ci!O&ci!S&ci!W&ci!X&ci!_&ci!i&ci!l&ci!o&ci!p&ci!q&ci!s&ci!u&ci!x&ci!|&ci$W&ci$n&ci%h&ci%j&ci%l&ci%m&ci%n&ci%q&ci%s&ci%v&ci%w&ci%y&ci&W&ci&^&ci&`&ci&b&ci&d&ci&g&ci&m&ci&s&ci&u&ci&w&ci&y&ci&{&ci'w&ci(T&ci(V&ci(Y&ci(a&ci(o&ci!^&cib&ci&j&ci~Ob2bO!^2`O&j2aO~P`O!_XO!l2dO~O&q,{OP&liQ&liS&liY&lia&lid&lie&lil&lip&lir&lis&lit&liz&li|&li!O&li!S&li!W&li!X&li!_&li!i&li!l&li!o&li!p&li!q&li!s&li!u&li!x&li!|&li$W&li$n&li%h&li%j&li%l&li%m&li%n&li%q&li%s&li%v&li%w&li%y&li&W&li&^&li&`&li&b&li&d&li&g&li&m&li&s&li&u&li&w&li&y&li&{&li'w&li(T&li(V&li(Y&li(a&li(o&li!^&li&e&lib&li&j&li~O!Y2jO~O!]!aa!^!aa~P#BwOs!nO!S!oO![2pO(e!mO!]'XX!^'XX~P@nO!]-]O!^(ia~O!]'_X!^'_X~P!9|O!]-`O!^(xa~O!^2wO~P'_Oa%nO#`3QO'z%nO~Oa%nO!g#vO#`3QO'z%nO~Oa%nO!g#vO!p3UO#`3QO'z%nO(r'pO~Oa%nO'z%nO~P!:tO!]$_Ov$qa~O!Y'Wi!]'Wi~P!:tO!](VO!Y(hi~O!](^O!Y(vi~O!Y(wi!](wi~P!:tO!](ti!k(tia(ti'z(ti~P!:tO#`3WO!](ti!k(tia(ti'z(ti~O!](jO!k(si~O!S%hO!_%iO!|]O#i3]O#j3[O(T%gO~O!S%hO!_%iO#j3[O(T%gO~On3dO!_'`O%i3cO~Oh%VOn3dO!_'`O%i3cO~O#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aav%aa!_%aa%i%aa!g%aa~P#L{O#k%caP%caR%ca[%caa%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%cav%ca!_%ca%i%ca!g%ca~P#MnO#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!]%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aa#`%aav%aa!_%aa%i%aa!g%aa~P#/sO#k%caP%caR%ca[%caa%caj%car%ca!S%ca!]%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%ca#`%cav%ca!_%ca%i%ca!g%ca~P#/sO#k}aP}a[}aa}aj}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a'z}a(a}a(r}a!k}a!Y}a'w}av}a!_}a%i}a!g}a~P$(cO#k$saP$saR$sa[$saa$saj$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa'z$sa(a$sa(r$sa!k$sa!Y$sa'w$sav$sa!_$sa%i$sa!g$sa~P$)_O#k$uaP$uaR$ua[$uaa$uaj$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua'z$ua(a$ua(r$ua!k$ua!Y$ua'w$uav$ua!_$ua%i$ua!g$ua~P$*QO#k%TaP%TaR%Ta[%Taa%Taj%Tar%Ta!S%Ta!]%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta'z%Ta(a%Ta(r%Ta!k%Ta!Y%Ta'w%Ta#`%Tav%Ta!_%Ta%i%Ta!g%Ta~P#/sOa#cq!]#cq'z#cq'w#cq!Y#cq!k#cqv#cq!_#cq%i#cq!g#cq~P!:tO![3lO!]'YX!k'YX~P%[O!].tO!k(ka~O!].tO!k(ka~P!:tO!Y3oO~O$O!na!^!na~PKlO$O!ja!]!ja!^!ja~P#BwO$O!ra!^!ra~P!=[O$O!ta!^!ta~P!?rOg']X!]']X~P!,TO!]/POg(pa~OSfO!_4TO$d4UO~O!^4YO~Ov4ZO~P#/sOa$mq!]$mq'z$mq'w$mq!Y$mq!k$mqv$mq!_$mq%i$mq!g$mq~P!:tO!Y4]O~P!&zO!S4^O~O!Q*OO'y*PO(z%POn'ia(y'ia!]'ia#`'ia~Og'ia$O'ia~P%-fO!Q*OO'y*POn'ka(y'ka(z'ka!]'ka#`'ka~Og'ka$O'ka~P%.XO(r$YO~P#/sO!YfX!Y$zX!]fX!]$zX!g%RX#`fX~P!0SOp%WO(T=WO~P!1uOp4bO!S%hO![4aO!_%iO(T%gO!]'eX!k'eX~O!]/pO!k)Oa~O!]/pO!g#vO!k)Oa~O!]/pO!g#vO(r'pO!k)Oa~Og$|i!]$|i#`$|i$O$|i~P!1WO![4jO!Y'gX!]'gX~P!3tO!]/yO!Y)Pa~O!]/yO!Y)Pa~P#/sOP]XR]X[]Xj]Xr]X!Q]X!S]X!Y]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~Oj%YX!g%YX~P%2OOj4oO!g#vO~Oh%VO!g#vO!l%eO~Oh%VOr4tO!l%eO(r'pO~Or4yO!g#vO(r'pO~Os!nO!S4zO(VTO(YUO(e!mO~O(y$}On%ai!Q%ai'y%ai(z%ai!]%ai#`%ai~Og%ai$O%ai~P%5oO(z%POn%ci!Q%ci'y%ci(y%ci!]%ci#`%ci~Og%ci$O%ci~P%6bOg(_i!](_i~P!1WO#`5QOg(_i!](_i~P!1WO!k5VO~Oa$oq!]$oq'z$oq'w$oq!Y$oq!k$oqv$oq!_$oq%i$oq!g$oq~P!:tO!Y5ZO~O!]5[O!_)QX~P#/sOa$zX!_$zX%^]X'z$zX!]$zX~P!0SO%^5_OaoX!_oX'zoX!]oX~P$#OOp5`O(T#nO~O%^5_O~Ob5fO%j5gO(T+qO(VTO(YUO!]'tX!^'tX~O!]1TO!^)Xa~O[5kO~O`5lO~O[5pO~Oa%nO'z%nO~P#/sO!]5uO#`5wO!^)UX~O!^5xO~Or6OOs!nO!S*iO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!pO#W!pO#X!pO#[5}O#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O!^5|O~P%;eOn6TO!_1oO%i6SO~Oh%VOn6TO!_1oO%i6SO~Ob6[O(T#nO(VTO(YUO!]'sX!^'sX~O!]1zO!^)Va~O(VTO(YUO(e6^O~O`6bO~Oj6eO&[6fO~PNXO!k6gO~P%[Oa6iO~Oa6iO~P%[Ob2bO!^6nO&j2aO~P`O!g6pO~O!g6rOh(ji!](ji!^(ji!g(ji!l(jir(ji(r(ji~O!]#hi!^#hi~P#BwO#`6sO!]#hi!^#hi~O!]!ai!^!ai~P#BwOa%nO#`6|O'z%nO~Oa%nO!g#vO#`6|O'z%nO~O!](tq!k(tqa(tq'z(tq~P!:tO!](jO!k(sq~O!S%hO!_%iO#j7TO(T%gO~O!_'`O%i7WO~On7[O!_'`O%i7WO~O#k'iaP'iaR'ia['iaa'iaj'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia'z'ia(a'ia(r'ia!k'ia!Y'ia'w'iav'ia!_'ia%i'ia!g'ia~P%-fO#k'kaP'kaR'ka['kaa'kaj'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka'z'ka(a'ka(r'ka!k'ka!Y'ka'w'kav'ka!_'ka%i'ka!g'ka~P%.XO#k$|iP$|iR$|i[$|ia$|ij$|ir$|i!S$|i!]$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i'z$|i(a$|i(r$|i!k$|i!Y$|i'w$|i#`$|iv$|i!_$|i%i$|i!g$|i~P#/sO#k%aiP%aiR%ai[%aia%aij%air%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai'z%ai(a%ai(r%ai!k%ai!Y%ai'w%aiv%ai!_%ai%i%ai!g%ai~P%5oO#k%ciP%ciR%ci[%cia%cij%cir%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci'z%ci(a%ci(r%ci!k%ci!Y%ci'w%civ%ci!_%ci%i%ci!g%ci~P%6bO!]'Ya!k'Ya~P!:tO!].tO!k(ki~O$O#ci!]#ci!^#ci~P#BwOP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mij#mir#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#n#mi~P%NdO#n<_O~P%NdOP$[OR#zOr<kO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO[#mij#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#r#mi~P&!lO#r<aO~P&!lOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO(aVO#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#v#mi~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO(aVO(z#}O#z#mi#{#mi$O#mi(r#mi(y#mi!]#mi!^#mi~O#x<eO~P&&uO#x#mi~P&&uO#v<cO~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO(aVO(y#|O(z#}O#{#mi$O#mi(r#mi!]#mi!^#mi~O#z#mi~P&)UO#z<gO~P&)UOa#|y!]#|y'z#|y'w#|y!Y#|y!k#|yv#|y!_#|y%i#|y!g#|y~P!:tO[#mij#mir#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi!]#mi!^#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO(y#mi(z#mi~P&,QOn>^O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P&,QO#S$dOP(`XR(`X[(`Xj(`Xn(`Xr(`X!Q(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X$O(`X'y(`X(a(`X(r(`X(y(`X(z(`X!](`X!^(`X~O$O$Pi!]$Pi!^$Pi~P#BwO$O!ri!^!ri~P$+oOg']a!]']a~P!1WO!^7nO~O!]'da!^'da~P#BwO!Y7oO~P#/sO!g#vO(r'pO!]'ea!k'ea~O!]/pO!k)Oi~O!]/pO!g#vO!k)Oi~Og$|q!]$|q#`$|q$O$|q~P!1WO!Y'ga!]'ga~P#/sO!g7vO~O!]/yO!Y)Pi~P#/sO!]/yO!Y)Pi~O!Y7yO~Oh%VOr8OO!l%eO(r'pO~Oj8QO!g#vO~Or8TO!g#vO(r'pO~O!Q*OO'y*PO(z%POn'ja(y'ja!]'ja#`'ja~Og'ja$O'ja~P&5RO!Q*OO'y*POn'la(y'la(z'la!]'la#`'la~Og'la$O'la~P&5tOg(_q!](_q~P!1WO#`8VOg(_q!](_q~P!1WO!Y8WO~Og%Oq!]%Oq#`%Oq$O%Oq~P!1WOa$oy!]$oy'z$oy'w$oy!Y$oy!k$oyv$oy!_$oy%i$oy!g$oy~P!:tO!g6rO~O!]5[O!_)Qa~O!_'`OP$TaR$Ta[$Taj$Tar$Ta!Q$Ta!S$Ta!]$Ta!l$Ta!p$Ta#R$Ta#n$Ta#o$Ta#p$Ta#q$Ta#r$Ta#s$Ta#t$Ta#u$Ta#v$Ta#x$Ta#z$Ta#{$Ta(a$Ta(r$Ta(y$Ta(z$Ta~O%i7WO~P&8fO%^8[Oa%[i!_%[i'z%[i!]%[i~Oa#cy!]#cy'z#cy'w#cy!Y#cy!k#cyv#cy!_#cy%i#cy!g#cy~P!:tO[8^O~Ob8`O(T+qO(VTO(YUO~O!]1TO!^)Xi~O`8dO~O(e(|O!]'pX!^'pX~O!]5uO!^)Ua~O!^8nO~P%;eO(o!sO~P$&YO#[8oO~O!_1oO~O!_1oO%i8qO~On8tO!_1oO%i8qO~O[8yO!]'sa!^'sa~O!]1zO!^)Vi~O!k8}O~O!k9OO~O!k9RO~O!k9RO~P%[Oa9TO~O!g9UO~O!k9VO~O!](wi!^(wi~P#BwOa%nO#`9_O'z%nO~O!](ty!k(tya(ty'z(ty~P!:tO!](jO!k(sy~O%i9bO~P&8fO!_'`O%i9bO~O#k$|qP$|qR$|q[$|qa$|qj$|qr$|q!S$|q!]$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q'z$|q(a$|q(r$|q!k$|q!Y$|q'w$|q#`$|qv$|q!_$|q%i$|q!g$|q~P#/sO#k'jaP'jaR'ja['jaa'jaj'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja'z'ja(a'ja(r'ja!k'ja!Y'ja'w'jav'ja!_'ja%i'ja!g'ja~P&5RO#k'laP'laR'la['laa'laj'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la'z'la(a'la(r'la!k'la!Y'la'w'lav'la!_'la%i'la!g'la~P&5tO#k%OqP%OqR%Oq[%Oqa%Oqj%Oqr%Oq!S%Oq!]%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq'z%Oq(a%Oq(r%Oq!k%Oq!Y%Oq'w%Oq#`%Oqv%Oq!_%Oq%i%Oq!g%Oq~P#/sO!]'Yi!k'Yi~P!:tO$O#cq!]#cq!^#cq~P#BwO(y$}OP%aaR%aa[%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa$O%aa(a%aa(r%aa!]%aa!^%aa~On%aa!Q%aa'y%aa(z%aa~P&IyO(z%POP%caR%ca[%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca$O%ca(a%ca(r%ca!]%ca!^%ca~On%ca!Q%ca'y%ca(y%ca~P&LQOn>^O!Q*OO'y*PO(z%PO~P&IyOn>^O!Q*OO'y*PO(y$}O~P&LQOR0kO!Q0kO!S0lO#S$dOP}a[}aj}an}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a$O}a'y}a(a}a(r}a(y}a(z}a!]}a!^}a~O!Q*OO'y*POP$saR$sa[$saj$san$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa$O$sa(a$sa(r$sa(y$sa(z$sa!]$sa!^$sa~O!Q*OO'y*POP$uaR$ua[$uaj$uan$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua$O$ua(a$ua(r$ua(y$ua(z$ua!]$ua!^$ua~On>^O!Q*OO'y*PO(y$}O(z%PO~OP%TaR%Ta[%Taj%Tar%Ta!S%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta$O%Ta(a%Ta(r%Ta!]%Ta!^%Ta~P''VO$O$mq!]$mq!^$mq~P#BwO$O$oq!]$oq!^$oq~P#BwO!^9oO~O$O9pO~P!1WO!g#vO!]'ei!k'ei~O!g#vO(r'pO!]'ei!k'ei~O!]/pO!k)Oq~O!Y'gi!]'gi~P#/sO!]/yO!Y)Pq~Or9wO!g#vO(r'pO~O[9yO!Y9xO~P#/sO!Y9xO~Oj:PO!g#vO~Og(_y!](_y~P!1WO!]'na!_'na~P#/sOa%[q!_%[q'z%[q!]%[q~P#/sO[:UO~O!]1TO!^)Xq~O`:YO~O#`:ZO!]'pa!^'pa~O!]5uO!^)Ui~P#BwO!S:]O~O!_1oO%i:`O~O(VTO(YUO(e:eO~O!]1zO!^)Vq~O!k:hO~O!k:iO~O!k:jO~O!k:jO~P%[O#`:mO!]#hy!^#hy~O!]#hy!^#hy~P#BwO%i:rO~P&8fO!_'`O%i:rO~O$O#|y!]#|y!^#|y~P#BwOP$|iR$|i[$|ij$|ir$|i!S$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i$O$|i(a$|i(r$|i!]$|i!^$|i~P''VO!Q*OO'y*PO(z%POP'iaR'ia['iaj'ian'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia$O'ia(a'ia(r'ia(y'ia!]'ia!^'ia~O!Q*OO'y*POP'kaR'ka['kaj'kan'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka$O'ka(a'ka(r'ka(y'ka(z'ka!]'ka!^'ka~O(y$}OP%aiR%ai[%aij%ain%air%ai!Q%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai$O%ai'y%ai(a%ai(r%ai(z%ai!]%ai!^%ai~O(z%POP%ciR%ci[%cij%cin%cir%ci!Q%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci$O%ci'y%ci(a%ci(r%ci(y%ci!]%ci!^%ci~O$O$oy!]$oy!^$oy~P#BwO$O#cy!]#cy!^#cy~P#BwO!g#vO!]'eq!k'eq~O!]/pO!k)Oy~O!Y'gq!]'gq~P#/sOr:|O!g#vO(r'pO~O[;QO!Y;PO~P#/sO!Y;PO~Og(_!R!](_!R~P!1WOa%[y!_%[y'z%[y!]%[y~P#/sO!]1TO!^)Xy~O!]5uO!^)Uq~O(T;XO~O!_1oO%i;[O~O!k;_O~O%i;dO~P&8fOP$|qR$|q[$|qj$|qr$|q!S$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q$O$|q(a$|q(r$|q!]$|q!^$|q~P''VO!Q*OO'y*PO(z%POP'jaR'ja['jaj'jan'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja$O'ja(a'ja(r'ja(y'ja!]'ja!^'ja~O!Q*OO'y*POP'laR'la['laj'lan'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la$O'la(a'la(r'la(y'la(z'la!]'la!^'la~OP%OqR%Oq[%Oqj%Oqr%Oq!S%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq$O%Oq(a%Oq(r%Oq!]%Oq!^%Oq~P''VOg%e!Z!]%e!Z#`%e!Z$O%e!Z~P!1WO!Y;hO~P#/sOr;iO!g#vO(r'pO~O[;kO!Y;hO~P#/sO!]'pq!^'pq~P#BwO!]#h!Z!^#h!Z~P#BwO#k%e!ZP%e!ZR%e!Z[%e!Za%e!Zj%e!Zr%e!Z!S%e!Z!]%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z'z%e!Z(a%e!Z(r%e!Z!k%e!Z!Y%e!Z'w%e!Z#`%e!Zv%e!Z!_%e!Z%i%e!Z!g%e!Z~P#/sOr;tO!g#vO(r'pO~O!Y;uO~P#/sOr;|O!g#vO(r'pO~O!Y;}O~P#/sOP%e!ZR%e!Z[%e!Zj%e!Zr%e!Z!S%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z$O%e!Z(a%e!Z(r%e!Z!]%e!Z!^%e!Z~P''VOr<QO!g#vO(r'pO~Ov(fX~P1qO!Q%rO~P!)[O(U!lO~P!)[O!YfX!]fX#`fX~P%2OOP]XR]X[]Xj]Xr]X!Q]X!S]X!]]X!]fX!l]X!p]X#R]X#S]X#`]X#`fX#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~O!gfX!k]X!kfX(rfX~P'LTOP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_XO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]<iO!^$qa~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<tO!S${O!_$|O!i>WO!l$xO#j<zO$W%`O$t<vO$v<xO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Ol)dO~P(!yOr!eX(r!eX~P#!iOr(jX(r(jX~P##[O!^]X!^fX~P'LTO!YfX!Y$zX!]fX!]$zX#`fX~P!0SO#k<^O~O!g#vO#k<^O~O#`<nO~Oj<bO~O#`=OO!](wX!^(wX~O#`<nO!](uX!^(uX~O#k=PO~Og=RO~P!1WO#k=XO~O#k=YO~Og=RO(T&ZO~O!g#vO#k=ZO~O!g#vO#k=PO~O$O=[O~P#BwO#k=]O~O#k=^O~O#k=cO~O#k=dO~O#k=eO~O#k=fO~O$O=gO~P!1WO$O=hO~P!1WOl=sO~P7eOk#S#T#U#W#X#[#i#j#u$n$t$v$y%]%^%h%i%j%q%s%v%w%y%{~(OT#o!X'|(U#ps#n#qr!Q'}$]'}(T$_(e~",
        goto: "$9Y)]PPPPPP)^PP)aP)rP+W/]PPPP6mPP7TPP=QPPP@tPA^PA^PPPA^PCfPA^PA^PA^PCjPCoPD^PIWPPPI[PPPPI[L_PPPLeMVPI[PI[PP! eI[PPPI[PI[P!#lI[P!'S!(X!(bP!)U!)Y!)U!,gPPPPPPP!-W!(XPP!-h!/YP!2iI[I[!2n!5z!:h!:h!>gPPP!>oI[PPPPPPPPP!BOP!C]PPI[!DnPI[PI[I[I[I[I[PI[!FQP!I[P!LbP!Lf!Lp!Lt!LtP!IXP!Lx!LxP#!OP#!SI[PI[#!Y#%_CjA^PA^PA^A^P#&lA^A^#)OA^#+vA^#.SA^A^#.r#1W#1W#1]#1f#1W#1qPP#1WPA^#2ZA^#6YA^A^6mPPP#:_PPP#:x#:xP#:xP#;`#:xPP#;fP#;]P#;]#;y#;]#<e#<k#<n)aP#<q)aP#<z#<z#<zP)aP)aP)aP)aPP)aP#=Q#=TP#=T)aP#=XP#=[P)aP)aP)aP)aP)aP)a)aPP#=b#=h#=s#=y#>P#>V#>]#>k#>q#>{#?R#?]#?c#?s#?y#@k#@}#AT#AZ#Ai#BO#Cs#DR#DY#Et#FS#Gt#HS#HY#H`#Hf#Hp#Hv#H|#IW#Ij#IpPPPPPPPPPPP#IvPPPPPPP#Jk#Mx$ b$ i$ qPPP$']P$'f$*_$0x$0{$1O$1}$2Q$2X$2aP$2g$2jP$3W$3[$4S$5b$5g$5}PP$6S$6Y$6^$6a$6e$6i$7e$7|$8e$8i$8l$8o$8y$8|$9Q$9UR!|RoqOXst!Z#d%m&r&t&u&w,s,x2[2_Y!vQ'`-e1o5{Q%tvQ%|yQ&T|Q&j!VS'W!e-]Q'f!iS'l!r!yU*k$|*Z*oQ+o%}S+|&V&WQ,d&dQ-c'_Q-m'gQ-u'mQ0[*qQ1b,OQ1y,eR<{<Y%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_S#q]<V!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU+P%]<s<tQ+t&PQ,f&gQ,m&oQ0x+gQ0}+iQ1Y+uQ2R,kQ3`.gQ5`0|Q5f1TQ6[1zQ7Y3dQ8`5gR9e7['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S!S!nQ!r!v!y!z$|'W'_'`'l'm'n*k*o*q*r-]-c-e-u0[0_1o5{5}%[$ti#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q&X|Q'U!eS'[%i-`Q+t&PQ,P&WQ,f&gQ0n+SQ1Y+uQ1_+{Q2Q,jQ2R,kQ5f1TQ5o1aQ6[1zQ6_1|Q6`2PQ8`5gQ8c5lQ8|6bQ:X8dQ:f8yQ;V:YR<}*ZrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R,h&k&z^OPXYstuvwz!Z!`!g!j!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'b'r(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>R>S[#]WZ#W#Z'X(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ%wxQ%{yW&Q|&V&W,OQ&_!TQ'c!hQ'e!iQ(q#sS+n%|%}Q+r&PQ,_&bQ,c&dS-l'f'gQ.i(rQ1R+oQ1X+uQ1Z+vQ1^+zQ1t,`S1x,d,eQ2|-mQ5e1TQ5i1WQ5n1`Q6Z1yQ8_5gQ8b5kQ8f5pQ:T8^R;T:U!U$zi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y!^%yy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{Q+h%wQ,T&[Q,W&]Q,b&dQ.h(qQ1s,_U1w,c,d,eQ3e.iQ6U1tS6Y1x1yQ8x6Z#f>T#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o>U<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hW%Ti%V*y>PS&[!Q&iQ&]!RQ&^!SU*}%[%d=sR,R&Y%]%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^T)z$u){V+P%]<s<tW'[!e%i*Z-`S(}#y#zQ+c%rQ+y&SS.b(m(nQ1j,XQ5T0kR8i5u'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S$i$^c#Y#e%q%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.|.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vT#TV#U'RkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ'Y!eR2q-]!W!nQ!e!r!v!y!z$|'W'_'`'l'm'n*Z*k*o*q*r-]-c-e-u0[0_1o5{5}R1l,ZnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&y!^Q'v!xS(s#u<^Q+l%zQ,]&_Q,^&aQ-j'dQ-w'oS.r(x=PS0q+X=ZQ1P+mQ1n,[Q2c,zQ2e,{Q2m-WQ2z-kQ2}-oS5Y0r=eQ5a1QS5d1S=fQ6t2oQ6x2{Q6}3SQ8]5bQ9Y6vQ9Z6yQ9^7OR:l9V$d$]c#Y#e%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vS(o#p'iQ)P#zS+b%q.|S.c(n(pR3^.d'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS#q]<VQ&t!XQ&u!YQ&w![Q&x!]R2Z,vQ'a!hQ+e%wQ-h'cS.e(q+hQ2x-gW3b.h.i0w0yQ6w2yW7U3_3a3e5^U9a7V7X7ZU:q9c9d9fS;b:p:sQ;p;cR;x;qU!wQ'`-eT5y1o5{!Q_OXZ`st!V!Z#d#h%e%m&i&k&r&t&u&w(j,s,x.[2[2_]!pQ!r'`-e1o5{T#q]<V%^{OPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S(}#y#zS.b(m(n!s=l$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU$fd)_,mS(p#p'iU*v%R(w4OU0m+O.n7gQ5^0xQ7V3`Q9d7YR:s9em!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}Q't!uS(f#g2US-s'k'wQ/s*]Q0R*jQ3U-vQ4f/tQ4r0TQ4s0UQ4x0^Q7r4`S7}4t4vS8R4y4{Q9r7sQ9v7yQ9{8OQ:Q8TS:{9w9xS;g:|;PS;s;h;iS;{;t;uS<P;|;}R<S<QQ#wbQ's!uS(e#g2US(g#m+WQ+Y%fQ+j%xQ+p&OU-r'k't'wQ.W(fU/r*]*`/wQ0S*jQ0V*lQ1O+kQ1u,aS3R-s-vQ3Z.`S4e/s/tQ4n0PS4q0R0^Q4u0WQ6W1vQ7P3US7q4`4bQ7u4fU7|4r4x4{Q8P4wQ8v6XS9q7r7sQ9u7yQ9}8RQ:O8SQ:c8wQ:y9rS:z9v9xQ;S:QQ;^:dS;f:{;PS;r;g;hS;z;s;uS<O;{;}Q<R<PQ<T<SQ=o=jQ={=tR=|=uV!wQ'`-e%^aOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S#wz!j!r=i$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=o>R%^bOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Q%fj!^%xy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{S&Oz!jQ+k%yQ,a&dW1v,b,c,d,eU6X1w1x1yS8w6Y6ZQ:d8x!r=j$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ=t>QR=u>R%QeOPXYstuvw!Z!`!g!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Y#bWZ#W#Z(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ,n&o!p=k$Z$n)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=n'XU']!e%i*ZR2s-`%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ,m&oQ0x+gQ3`.gQ7Y3dR9e7[!b$Tc#Y%q(S(Y(t(y)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!P<d)^)q-Z.|2k2n3p3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!f$Vc#Y%q(S(Y(t(y)W)X)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!T<f)^)q-Z.|2k2n3p3v3w3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!^$Zc#Y%q(S(Y(t(y)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<WQ4_/kz>S)^)q-Z.|2k2n3p4P4X6u7b7k7l8k9X9g9m9n;W;`=vQ>X>ZR>Y>['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS$oh$pR4U/U'XgOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$kf$qQ$ifS)j$l)nR)v$qT$jf$qT)l$l)n'XhOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$oh$pQ$rhR)u$p%^jOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_!s>Q$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S#glOPXZst!Z!`!o#S#d#o#{$n%m&k&n&o&r&t&u&w&{'T'b)O)s*i+]+g,p,s,x-i.g/V/n0]0l1r2S2T2V2X2[2_2a3d4T4z6T6e6f6i7[8t9T!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^Q+T%aQ/c*Oo4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!U$yi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>YQ*c$zU*l$|*Z*oQ+U%bQ0W*m#f=q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n=r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hQ=w>TQ=x>UQ=y>VR=z>W!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hnoOXst!Z#d%m&r&t&u&w,s,x2[2_S*f${*YQ-R'OQ-S'QR4i/y%[%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q,U&]Q1h,WQ5s1gR8h5tV*n$|*Z*oU*n$|*Z*oT5z1o5{S0P*i/nQ4w0]T8S4z:]Q+j%xQ0V*lQ1O+kQ1u,aQ6W1vQ8v6XQ:c8wR;^:d!U%Oi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Yx*R$v)e*S*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>OS0`*t0a#f<o#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<p<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!d=S(u)c*[*e.j.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[`=T3}7c7f7j9h:t:w;yS=_.l3iT=`7e9k!U%Qi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y|*T$v)e*U*t+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>OS0b*u0c#f<q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!h=U(u)c*[*e.k.l.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[d=V3}7d7e7j9h9i:t:u:w;yS=a.m3jT=b7f9lrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q&f!UR,p&ornOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R&f!UQ,Y&^R1d,RsnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q1p,_S6R1s1tU8p6P6Q6US:_8r8sS;Y:^:aQ;m;ZR;w;nQ&m!VR,i&iR6_1|R:f8yW&Q|&V&W,OR1Z+vQ&r!WR,s&sR,y&xT2],x2_R,}&yQ,|&yR2f,}Q'y!{R-y'ySsOtQ#dXT%ps#dQ#OTR'{#OQ#RUR'}#RQ){$uR/`){Q#UVR(Q#UQ#XWU(W#X(X.QQ(X#YR.Q(YQ-^'YR2r-^Q.u(yS3m.u3nR3n.vQ-e'`R2v-eY!rQ'`-e1o5{R'j!rQ/Q)eR4S/QU#_W%h*YU(_#_(`.RQ(`#`R.R(ZQ-a']R2t-at`OXst!V!Z#d%m&i&k&r&t&u&w,s,x2[2_S#hZ%eU#r`#h.[R.[(jQ(k#jQ.X(gW.a(k.X3X7RQ3X.YR7R3YQ)n$lR/W)nQ$phR)t$pQ$`cU)a$`-|<jQ-|<WR<j)qQ/q*]W4c/q4d7t9sU4d/r/s/tS7t4e4fR9s7u$e*Q$v(u)c)e*[*e*t*u+Q+R+V.l.m.o.p.q/_/g/i/k/v/|0d0e0v1e3f3g3h3}4R4[4g4h4l4|5O5R5S5W5r7]7^7_7`7e7f7h7i7j7p7w7z8U8X8Z9h9i9j9t9|:R:S:t:u:v:w:x:};R;e;j;v;y=p=}>O>Z>[Q/z*eU4k/z4m7xQ4m/|R7x4lS*o$|*ZR0Y*ox*S$v)e*t*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>O!d.j(u)c*[*e.l.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/h*S.j7ca7c3}7e7f7j9h:t:w;yQ0a*tQ3i.lU4}0a3i9kR9k7e|*U$v)e*t*u+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>O!h.k(u)c*[*e.l.m.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/j*U.k7de7d3}7e7f7j9h9i:t:u:w;yQ0c*uQ3j.mU5P0c3j9lR9l7fQ*z%UR0g*zQ5]0vR8Y5]Q+_%kR0u+_Q5v1jS8j5v:[R:[8kQ,[&_R1m,[Q5{1oR8m5{Q1{,fS6]1{8zR8z6_Q1U+rW5h1U5j8a:VQ5j1XQ8a5iR:V8bQ+w&QR1[+wQ2_,xR6m2_YrOXst#dQ&v!ZQ+a%mQ,r&rQ,t&tQ,u&uQ,w&wQ2Y,sS2],x2_R6l2[Q%opQ&z!_Q&}!aQ'P!bQ'R!cQ'q!uQ+`%lQ+l%zQ,Q&XQ,h&mQ-P&|W-p'k's't'wQ-w'oQ0X*nQ1P+mQ1c,PS2O,i,lQ2g-OQ2h-RQ2i-SQ2}-oW3P-r-s-v-xQ5a1QQ5m1_Q5q1eQ6V1uQ6a2QQ6k2ZU6z3O3R3UQ6}3SQ8]5bQ8e5oQ8g5rQ8l5zQ8u6WQ8{6`S9[6{7PQ9^7OQ:W8cQ:b8vQ:g8|Q:n9]Q;U:XQ;]:cQ;a:oQ;l;VR;o;^Q%zyQ'd!iQ'o!uU+m%{%|%}Q-W'VU-k'e'f'gS-o'k'uQ0Q*jS1Q+n+oQ2o-YS2{-l-mQ3S-tS4p0R0UQ5b1RQ6v2uQ6y2|Q7O3TU7{4r4s4vQ9z7}R;O9{S$wi>PR*{%VU%Ui%V>PR0f*yQ$viS(u#v+iS)c$b$cQ)e$dQ*[$xS*e${*YQ*t%OQ*u%QQ+Q%^Q+R%_Q+V%cQ.l<oQ.m<qQ.o<uQ.p<wQ.q<yQ/_)yQ/g*RQ/i*TQ/k*VQ/v*aS/|*g/mQ0d*wQ0e*xl0v+f,V.f1i1q3c6S7W8q9b:`:r;[;dQ1e,SQ3f=SQ3g=UQ3h=XS3}<l<mQ4R/PS4[/d4^Q4g/xQ4h/yQ4l/{Q4|0`Q5O0bQ5R0iQ5S0jQ5W0oQ5r1fQ7]=]Q7^=_Q7_=aQ7`=cQ7e<pQ7f<rQ7h<vQ7i<xQ7j<zQ7p4_Q7w4jQ7z4oQ8U5QQ8X5[Q8Z5_Q9h=YQ9i=TQ9j=VQ9t7vQ9|8QQ:R8VQ:S8[Q:t=^Q:u=`Q:v=bQ:w=dQ:x9pQ:}9yQ;R:PQ;e=gQ;j;QQ;v;kQ;y=hQ=p>PQ=}>XQ>O>YQ>Z>]R>[>^Q+O%]Q.n<sR7g<tnpOXst!Z#d%m&r&t&u&w,s,x2[2_Q!fPS#fZ#oQ&|!`W'h!o*i0]4zQ(P#SQ)Q#{Q)r$nS,l&k&nQ,q&oQ-O&{S-T'T/nQ-g'bQ.x)OQ/[)sQ0s+]Q0y+gQ2W,pQ2y-iQ3a.gQ4W/VQ5U0lQ6Q1rQ6c2SQ6d2TQ6h2VQ6j2XQ6o2aQ7Z3dQ7m4TQ8s6TQ9P6eQ9Q6fQ9S6iQ9f7[Q:a8tR:k9T#[cOPXZst!Z!`!o#d#o#{%m&k&n&o&r&t&u&w&{'T'b)O*i+]+g,p,s,x-i.g/n0]0l1r2S2T2V2X2[2_2a3d4z6T6e6f6i7[8t9TQ#YWQ#eYQ%quQ%svS%uw!gS(S#W(VQ(Y#ZQ(t#uQ(y#xQ)R$OQ)S$PQ)T$QQ)U$RQ)V$SQ)W$TQ)X$UQ)Y$VQ)Z$WQ)[$XQ)^$ZQ)`$_Q)b$aQ)g$eW)q$n)s/V4TQ+d%tQ+x&RS-Z'X2pQ-x'rS-}(T.PQ.S(]Q.U(dQ.s(xQ.v(zQ.z<UQ.|<XQ.}<YQ/O<]Q/b)}Q0p+XQ2k-UQ2n-XQ3O-qQ3V.VQ3k.tQ3p<^Q3q<_Q3r<`Q3s<aQ3t<bQ3u<cQ3v<dQ3w<eQ3x<fQ3y<gQ3z<hQ3{.{Q3|<kQ4P<nQ4Q<{Q4X<iQ5X0rQ5c1SQ6u=OQ6{3QQ7Q3WQ7a3lQ7b=PQ7k=RQ7l=ZQ8k5wQ9X6sQ9]6|Q9g=[Q9m=eQ9n=fQ:o9_Q;W:ZQ;`:mQ<W#SR=v>SR#[WR'Z!el!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}S'V!e-]U*j$|*Z*oS-Y'W'_S0U*k*qQ0^*rQ2u-cQ4v0[R4{0_R({#xQ!fQT-d'`-e]!qQ!r'`-e1o5{Q#p]R'i<VR)f$dY!uQ'`-e1o5{Q'k!rS'u!v!yS'w!z5}S-t'l'mQ-v'nR3T-uT#kZ%eS#jZ%eS%km,oU(g#h#i#lS.Y(h(iQ.^(jQ0t+^Q3Y.ZU3Z.[.]._S7S3[3]R9`7Td#^W#W#Z%h(T(^*Y+Z.T/mr#gZm#h#i#l%e(h(i(j+^.Z.[.]._3[3]7TS*]$x*bQ/t*^Q2U,oQ2l-VQ4`/pQ6q2dQ7s4aQ9W6rT=m'X+[V#aW%h*YU#`W%h*YS(U#W(^U(Z#Z+Z/mS-['X+[T.O(T.TV'^!e%i*ZQ$lfR)x$qT)m$l)nR4V/UT*_$x*bT*h${*YQ0w+fQ1g,VQ3_.fQ5t1iQ6P1qQ7X3cQ8r6SQ9c7WQ:^8qQ:p9bQ;Z:`Q;c:rQ;n;[R;q;dnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&l!VR,h&itmOXst!U!V!Z#d%m&i&r&t&u&w,s,x2[2_R,o&oT%lm,oR1k,XR,g&gQ&U|S+}&V&WR1^,OR+s&PT&p!W&sT&q!W&sT2^,x2_",
        nodeNames: "\u26a0 ArithOp ArithOp ?. JSXStartTag LineComment BlockComment Script Hashbang ExportDeclaration export Star as VariableName String Escape from ; default FunctionDeclaration async function VariableDefinition > < TypeParamList in out const TypeDefinition extends ThisType this LiteralType ArithOp Number BooleanLiteral TemplateType InterpolationEnd Interpolation InterpolationStart NullType null VoidType void TypeofType typeof MemberExpression . PropertyName [ TemplateString Escape Interpolation super RegExp ] ArrayExpression Spread , } { ObjectExpression Property async get set PropertyDefinition Block : NewTarget new NewExpression ) ( ArgList UnaryExpression delete LogicOp BitOp YieldExpression yield AwaitExpression await ParenthesizedExpression ClassExpression class ClassBody MethodDeclaration Decorator @ MemberExpression PrivatePropertyName CallExpression TypeArgList CompareOp < declare Privacy static abstract override PrivatePropertyDefinition PropertyDeclaration readonly accessor Optional TypeAnnotation Equals StaticBlock FunctionExpression ArrowFunction ParamList ParamList ArrayPattern ObjectPattern PatternProperty Privacy readonly Arrow MemberExpression BinaryExpression ArithOp ArithOp ArithOp ArithOp BitOp CompareOp instanceof satisfies CompareOp BitOp BitOp BitOp LogicOp LogicOp ConditionalExpression LogicOp LogicOp AssignmentExpression UpdateOp PostfixExpression CallExpression InstantiationExpression TaggedTemplateExpression DynamicImport import ImportMeta JSXElement JSXSelfCloseEndTag JSXSelfClosingTag JSXIdentifier JSXBuiltin JSXIdentifier JSXNamespacedName JSXMemberExpression JSXSpreadAttribute JSXAttribute JSXAttributeValue JSXEscape JSXEndTag JSXOpenTag JSXFragmentTag JSXText JSXEscape JSXStartCloseTag JSXCloseTag PrefixCast < ArrowFunction TypeParamList SequenceExpression InstantiationExpression KeyofType keyof UniqueType unique ImportType InferredType infer TypeName ParenthesizedType FunctionSignature ParamList NewSignature IndexedType TupleType Label ArrayType ReadonlyType ObjectType MethodType PropertyType IndexSignature PropertyDefinition CallSignature TypePredicate asserts is NewSignature new UnionType LogicOp IntersectionType LogicOp ConditionalType ParameterizedType ClassDeclaration abstract implements type VariableDeclaration let var using TypeAliasDeclaration InterfaceDeclaration interface EnumDeclaration enum EnumBody NamespaceDeclaration namespace module AmbientDeclaration declare GlobalDeclaration global ClassDeclaration ClassBody AmbientFunctionDeclaration ExportGroup VariableName VariableName ImportDeclaration defer ImportGroup ForStatement for ForSpec ForInSpec ForOfSpec of WhileStatement while WithStatement with DoStatement do IfStatement if else SwitchStatement switch SwitchBody CaseLabel case DefaultLabel TryStatement try CatchClause catch FinallyClause finally ReturnStatement return ThrowStatement throw BreakStatement break ContinueStatement continue DebuggerStatement debugger LabeledStatement ExpressionStatement SingleExpression SingleClassItem",
        maxTerm: 380,
        context: ks,
        nodeProps: [
          ["isolate", -8, 5, 6, 14, 37, 39, 51, 53, 55, ""],
          ["group", -26, 9, 17, 19, 68, 207, 211, 215, 216, 218, 221, 224, 234, 237, 243, 245, 247, 249, 252, 258, 264, 266, 268, 270, 272, 274, 275, "Statement", -34, 13, 14, 32, 35, 36, 42, 51, 54, 55, 57, 62, 70, 72, 76, 80, 82, 84, 85, 110, 111, 120, 121, 136, 139, 141, 142, 143, 144, 145, 147, 148, 167, 169, 171, "Expression", -23, 31, 33, 37, 41, 43, 45, 173, 175, 177, 178, 180, 181, 182, 184, 185, 186, 188, 189, 190, 201, 203, 205, 206, "Type", -3, 88, 103, 109, "ClassItem"],
          ["openedBy", 23, "<", 38, "InterpolationStart", 56, "[", 60, "{", 73, "(", 160, "JSXStartCloseTag"],
          ["closedBy", -2, 24, 168, ">", 40, "InterpolationEnd", 50, "]", 61, "}", 74, ")", 165, "JSXEndTag"]
        ],
        propSources: [Rs],
        skippedNodes: [0, 5, 6, 278],
        repeatNodeCount: 37,
        tokenData: "$Fq07[R!bOX%ZXY+gYZ-yZ[+g[]%Z]^.c^p%Zpq+gqr/mrs3cst:_tuEruvJSvwLkwx! Yxy!'iyz!(sz{!)}{|!,q|}!.O}!O!,q!O!P!/Y!P!Q!9j!Q!R#:O!R![#<_![!]#I_!]!^#Jk!^!_#Ku!_!`$![!`!a$$v!a!b$*T!b!c$,r!c!}Er!}#O$-|#O#P$/W#P#Q$4o#Q#R$5y#R#SEr#S#T$7W#T#o$8b#o#p$<r#p#q$=h#q#r$>x#r#s$@U#s$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$I|Er$I|$I}$Dk$I}$JO$Dk$JO$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr(n%d_$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z&j&hT$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c&j&zP;=`<%l&c'|'U]$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!b(SU(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!b(iP;=`<%l'}'|(oP;=`<%l&}'[(y]$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(rp)wU(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)rp*^P;=`<%l)r'[*dP;=`<%l(r#S*nX(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g#S+^P;=`<%l*g(n+dP;=`<%l%Z07[+rq$i&j(Wp(Z!b'|0/lOX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p$f%Z$f$g+g$g#BY%Z#BY#BZ+g#BZ$IS%Z$IS$I_+g$I_$JT%Z$JT$JU+g$JU$KV%Z$KV$KW+g$KW&FU%Z&FU&FV+g&FV;'S%Z;'S;=`+a<%l?HT%Z?HT?HU+g?HUO%Z07[.ST(X#S$i&j'}0/lO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c07[.n_$i&j(Wp(Z!b'}0/lOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)3p/x`$i&j!p),Q(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW1V`#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`2X!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW2d_#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At3l_(V':f$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k(^4r_$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k&z5vX$i&jOr5qrs6cs!^5q!^!_6y!_#o5q#o#p6y#p;'S5q;'S;=`7h<%lO5q&z6jT$d`$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c`6|TOr6yrs7]s;'S6y;'S;=`7b<%lO6y`7bO$d``7eP;=`<%l6y&z7kP;=`<%l5q(^7w]$d`$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!r8uZ(Z!bOY8pYZ6yZr8prs9hsw8pwx6yx#O8p#O#P6y#P;'S8p;'S;=`:R<%lO8p!r9oU$d`(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!r:UP;=`<%l8p(^:[P;=`<%l4k%9[:hh$i&j(Wp(Z!bOY%ZYZ&cZq%Zqr<Srs&}st%ZtuCruw%Zwx(rx!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr(r<__WS$i&j(Wp(Z!bOY<SYZ&cZr<Srs=^sw<Swx@nx!^<S!^!_Bm!_#O<S#O#P>`#P#o<S#o#pBm#p;'S<S;'S;=`Cl<%lO<S(Q=g]WS$i&j(Z!bOY=^YZ&cZw=^wx>`x!^=^!^!_?q!_#O=^#O#P>`#P#o=^#o#p?q#p;'S=^;'S;=`@h<%lO=^&n>gXWS$i&jOY>`YZ&cZ!^>`!^!_?S!_#o>`#o#p?S#p;'S>`;'S;=`?k<%lO>`S?XSWSOY?SZ;'S?S;'S;=`?e<%lO?SS?hP;=`<%l?S&n?nP;=`<%l>`!f?xWWS(Z!bOY?qZw?qwx?Sx#O?q#O#P?S#P;'S?q;'S;=`@b<%lO?q!f@eP;=`<%l?q(Q@kP;=`<%l=^'`@w]WS$i&j(WpOY@nYZ&cZr@nrs>`s!^@n!^!_Ap!_#O@n#O#P>`#P#o@n#o#pAp#p;'S@n;'S;=`Bg<%lO@ntAwWWS(WpOYApZrAprs?Ss#OAp#O#P?S#P;'SAp;'S;=`Ba<%lOAptBdP;=`<%lAp'`BjP;=`<%l@n#WBvYWS(Wp(Z!bOYBmZrBmrs?qswBmwxApx#OBm#O#P?S#P;'SBm;'S;=`Cf<%lOBm#WCiP;=`<%lBm(rCoP;=`<%l<S%9[C}i$i&j(o%1l(Wp(Z!bOY%ZYZ&cZr%Zrs&}st%ZtuCruw%Zwx(rx!Q%Z!Q![Cr![!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr%9[EoP;=`<%lCr07[FRk$i&j(Wp(Z!b$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr+dHRk$i&j(Wp(Z!b$]#tOY%ZYZ&cZr%Zrs&}st%ZtuGvuw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Gv![!^%Z!^!_*g!_!c%Z!c!}Gv!}#O%Z#O#P&c#P#R%Z#R#SGv#S#T%Z#T#oGv#o#p*g#p$g%Z$g;'SGv;'S;=`Iv<%lOGv+dIyP;=`<%lGv07[JPP;=`<%lEr(KWJ_`$i&j(Wp(Z!b#p(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWKl_$i&j$Q(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,#xLva(z+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sv%ZvwM{wx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWNW`$i&j#z(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At! c_(Y';W$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b'l!!i_$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b&z!#mX$i&jOw!#hwx6cx!^!#h!^!_!$Y!_#o!#h#o#p!$Y#p;'S!#h;'S;=`!$r<%lO!#h`!$]TOw!$Ywx7]x;'S!$Y;'S;=`!$l<%lO!$Y`!$oP;=`<%l!$Y&z!$uP;=`<%l!#h'l!%R]$d`$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r!Q!&PZ(WpOY!%zYZ!$YZr!%zrs!$Ysw!%zwx!&rx#O!%z#O#P!$Y#P;'S!%z;'S;=`!']<%lO!%z!Q!&yU$d`(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)r!Q!'`P;=`<%l!%z'l!'fP;=`<%l!!b/5|!'t_!l/.^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#&U!)O_!k!Lf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z-!n!*[b$i&j(Wp(Z!b(U%&f#q(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rxz%Zz{!+d{!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW!+o`$i&j(Wp(Z!b#n(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;x!,|`$i&j(Wp(Z!br+4YOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,$U!.Z_!]+Jf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!/ec$i&j(Wp(Z!b!Q.2^OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!0p!P!Q%Z!Q![!3Y![!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!0ya$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!2O!P!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!2Z_![!L^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!3eg$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!3Y![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S!3Y#S#X%Z#X#Y!4|#Y#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!5Vg$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx{%Z{|!6n|}%Z}!O!6n!O!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!6wc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!8_c$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!9uf$i&j(Wp(Z!b#o(ChOY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcxz!;Zz{#-}{!P!;Z!P!Q#/d!Q!^!;Z!^!_#(i!_!`#7S!`!a#8i!a!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z?O!;fb$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z>^!<w`$i&j(Z!b!X7`OY!<nYZ&cZw!<nwx!=yx!P!<n!P!Q!Eq!Q!^!<n!^!_!Gr!_!}!<n!}#O!KS#O#P!Dy#P#o!<n#o#p!Gr#p;'S!<n;'S;=`!L]<%lO!<n<z!>Q^$i&j!X7`OY!=yYZ&cZ!P!=y!P!Q!>|!Q!^!=y!^!_!@c!_!}!=y!}#O!CW#O#P!Dy#P#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!?Td$i&j!X7`O!^&c!_#W&c#W#X!>|#X#Z&c#Z#[!>|#[#]&c#]#^!>|#^#a&c#a#b!>|#b#g&c#g#h!>|#h#i&c#i#j!>|#j#k!>|#k#m&c#m#n!>|#n#o&c#p;'S&c;'S;=`&w<%lO&c7`!@hX!X7`OY!@cZ!P!@c!P!Q!AT!Q!}!@c!}#O!Ar#O#P!Bq#P;'S!@c;'S;=`!CQ<%lO!@c7`!AYW!X7`#W#X!AT#Z#[!AT#]#^!AT#a#b!AT#g#h!AT#i#j!AT#j#k!AT#m#n!AT7`!AuVOY!ArZ#O!Ar#O#P!B[#P#Q!@c#Q;'S!Ar;'S;=`!Bk<%lO!Ar7`!B_SOY!ArZ;'S!Ar;'S;=`!Bk<%lO!Ar7`!BnP;=`<%l!Ar7`!BtSOY!@cZ;'S!@c;'S;=`!CQ<%lO!@c7`!CTP;=`<%l!@c<z!C][$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#O!CW#O#P!DR#P#Q!=y#Q#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DWX$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DvP;=`<%l!CW<z!EOX$i&jOY!=yYZ&cZ!^!=y!^!_!@c!_#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!EnP;=`<%l!=y>^!Ezl$i&j(Z!b!X7`OY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#W&}#W#X!Eq#X#Z&}#Z#[!Eq#[#]&}#]#^!Eq#^#a&}#a#b!Eq#b#g&}#g#h!Eq#h#i&}#i#j!Eq#j#k!Eq#k#m&}#m#n!Eq#n#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}8r!GyZ(Z!b!X7`OY!GrZw!Grwx!@cx!P!Gr!P!Q!Hl!Q!}!Gr!}#O!JU#O#P!Bq#P;'S!Gr;'S;=`!J|<%lO!Gr8r!Hse(Z!b!X7`OY'}Zw'}x#O'}#P#W'}#W#X!Hl#X#Z'}#Z#[!Hl#[#]'}#]#^!Hl#^#a'}#a#b!Hl#b#g'}#g#h!Hl#h#i'}#i#j!Hl#j#k!Hl#k#m'}#m#n!Hl#n;'S'};'S;=`(f<%lO'}8r!JZX(Z!bOY!JUZw!JUwx!Arx#O!JU#O#P!B[#P#Q!Gr#Q;'S!JU;'S;=`!Jv<%lO!JU8r!JyP;=`<%l!JU8r!KPP;=`<%l!Gr>^!KZ^$i&j(Z!bOY!KSYZ&cZw!KSwx!CWx!^!KS!^!_!JU!_#O!KS#O#P!DR#P#Q!<n#Q#o!KS#o#p!JU#p;'S!KS;'S;=`!LV<%lO!KS>^!LYP;=`<%l!KS>^!L`P;=`<%l!<n=l!Ll`$i&j(Wp!X7`OY!LcYZ&cZr!Lcrs!=ys!P!Lc!P!Q!Mn!Q!^!Lc!^!_# o!_!}!Lc!}#O#%P#O#P!Dy#P#o!Lc#o#p# o#p;'S!Lc;'S;=`#&Y<%lO!Lc=l!Mwl$i&j(Wp!X7`OY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#W(r#W#X!Mn#X#Z(r#Z#[!Mn#[#](r#]#^!Mn#^#a(r#a#b!Mn#b#g(r#g#h!Mn#h#i(r#i#j!Mn#j#k!Mn#k#m(r#m#n!Mn#n#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r8Q# vZ(Wp!X7`OY# oZr# ors!@cs!P# o!P!Q#!i!Q!}# o!}#O#$R#O#P!Bq#P;'S# o;'S;=`#$y<%lO# o8Q#!pe(Wp!X7`OY)rZr)rs#O)r#P#W)r#W#X#!i#X#Z)r#Z#[#!i#[#])r#]#^#!i#^#a)r#a#b#!i#b#g)r#g#h#!i#h#i)r#i#j#!i#j#k#!i#k#m)r#m#n#!i#n;'S)r;'S;=`*Z<%lO)r8Q#$WX(WpOY#$RZr#$Rrs!Ars#O#$R#O#P!B[#P#Q# o#Q;'S#$R;'S;=`#$s<%lO#$R8Q#$vP;=`<%l#$R8Q#$|P;=`<%l# o=l#%W^$i&j(WpOY#%PYZ&cZr#%Prs!CWs!^#%P!^!_#$R!_#O#%P#O#P!DR#P#Q!Lc#Q#o#%P#o#p#$R#p;'S#%P;'S;=`#&S<%lO#%P=l#&VP;=`<%l#%P=l#&]P;=`<%l!Lc?O#&kn$i&j(Wp(Z!b!X7`OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#W%Z#W#X#&`#X#Z%Z#Z#[#&`#[#]%Z#]#^#&`#^#a%Z#a#b#&`#b#g%Z#g#h#&`#h#i%Z#i#j#&`#j#k#&`#k#m%Z#m#n#&`#n#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z9d#(r](Wp(Z!b!X7`OY#(iZr#(irs!Grsw#(iwx# ox!P#(i!P!Q#)k!Q!}#(i!}#O#+`#O#P!Bq#P;'S#(i;'S;=`#,`<%lO#(i9d#)th(Wp(Z!b!X7`OY*gZr*grs'}sw*gwx)rx#O*g#P#W*g#W#X#)k#X#Z*g#Z#[#)k#[#]*g#]#^#)k#^#a*g#a#b#)k#b#g*g#g#h#)k#h#i*g#i#j#)k#j#k#)k#k#m*g#m#n#)k#n;'S*g;'S;=`+Z<%lO*g9d#+gZ(Wp(Z!bOY#+`Zr#+`rs!JUsw#+`wx#$Rx#O#+`#O#P!B[#P#Q#(i#Q;'S#+`;'S;=`#,Y<%lO#+`9d#,]P;=`<%l#+`9d#,cP;=`<%l#(i?O#,o`$i&j(Wp(Z!bOY#,fYZ&cZr#,frs!KSsw#,fwx#%Px!^#,f!^!_#+`!_#O#,f#O#P!DR#P#Q!;Z#Q#o#,f#o#p#+`#p;'S#,f;'S;=`#-q<%lO#,f?O#-tP;=`<%l#,f?O#-zP;=`<%l!;Z07[#.[b$i&j(Wp(Z!b(O0/l!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z07[#/o_$i&j(Wp(Z!bT0/lOY#/dYZ&cZr#/drs#0nsw#/dwx#4Ox!^#/d!^!_#5}!_#O#/d#O#P#1p#P#o#/d#o#p#5}#p;'S#/d;'S;=`#6|<%lO#/d06j#0w]$i&j(Z!bT0/lOY#0nYZ&cZw#0nwx#1px!^#0n!^!_#3R!_#O#0n#O#P#1p#P#o#0n#o#p#3R#p;'S#0n;'S;=`#3x<%lO#0n05W#1wX$i&jT0/lOY#1pYZ&cZ!^#1p!^!_#2d!_#o#1p#o#p#2d#p;'S#1p;'S;=`#2{<%lO#1p0/l#2iST0/lOY#2dZ;'S#2d;'S;=`#2u<%lO#2d0/l#2xP;=`<%l#2d05W#3OP;=`<%l#1p01O#3YW(Z!bT0/lOY#3RZw#3Rwx#2dx#O#3R#O#P#2d#P;'S#3R;'S;=`#3r<%lO#3R01O#3uP;=`<%l#3R06j#3{P;=`<%l#0n05x#4X]$i&j(WpT0/lOY#4OYZ&cZr#4Ors#1ps!^#4O!^!_#5Q!_#O#4O#O#P#1p#P#o#4O#o#p#5Q#p;'S#4O;'S;=`#5w<%lO#4O00^#5XW(WpT0/lOY#5QZr#5Qrs#2ds#O#5Q#O#P#2d#P;'S#5Q;'S;=`#5q<%lO#5Q00^#5tP;=`<%l#5Q05x#5zP;=`<%l#4O01p#6WY(Wp(Z!bT0/lOY#5}Zr#5}rs#3Rsw#5}wx#5Qx#O#5}#O#P#2d#P;'S#5};'S;=`#6v<%lO#5}01p#6yP;=`<%l#5}07[#7PP;=`<%l#/d)3h#7ab$i&j$Q(Ch(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;ZAt#8vb$Z#t$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z'Ad#:Zp$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#U%Z#U#V#?i#V#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#d#Bq#d#l%Z#l#m#Es#m#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#<jk$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#>j_$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#?rd$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#A]f$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Bzc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Dbe$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#E|g$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Gpi$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x#Il_!g$b$i&j$O)Lv(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)[#Jv_al$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f#LS^h#)`#R-<U(Wp(Z!b$n7`OY*gZr*grs'}sw*gwx)rx!P*g!P!Q#MO!Q!^*g!^!_#Mt!_!`$ f!`#O*g#P;'S*g;'S;=`+Z<%lO*g(n#MXX$k&j(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El#M}Z#r(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx!_*g!_!`#Np!`#O*g#P;'S*g;'S;=`+Z<%lO*g(El#NyX$Q(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El$ oX#s(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g*)x$!ga#`*!Y$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`!a$#l!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(K[$#w_#k(Cl$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x$%Vag!*r#s(Ch$f#|$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`$&[!`!a$'f!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$&g_#s(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$'qa#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`!a$(v!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$)R`#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(Kd$*`a(r(Ct$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!a%Z!a!b$+e!b#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$+p`$i&j#{(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z%#`$,}_!|$Ip$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f$.X_!S0,v$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(n$/]Z$i&jO!^$0O!^!_$0f!_#i$0O#i#j$0k#j#l$0O#l#m$2^#m#o$0O#o#p$0f#p;'S$0O;'S;=`$4i<%lO$0O(n$0VT_#S$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c#S$0kO_#S(n$0p[$i&jO!Q&c!Q![$1f![!^&c!_!c&c!c!i$1f!i#T&c#T#Z$1f#Z#o&c#o#p$3|#p;'S&c;'S;=`&w<%lO&c(n$1kZ$i&jO!Q&c!Q![$2^![!^&c!_!c&c!c!i$2^!i#T&c#T#Z$2^#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$2cZ$i&jO!Q&c!Q![$3U![!^&c!_!c&c!c!i$3U!i#T&c#T#Z$3U#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$3ZZ$i&jO!Q&c!Q![$0O![!^&c!_!c&c!c!i$0O!i#T&c#T#Z$0O#Z#o&c#p;'S&c;'S;=`&w<%lO&c#S$4PR!Q![$4Y!c!i$4Y#T#Z$4Y#S$4]S!Q![$4Y!c!i$4Y#T#Z$4Y#q#r$0f(n$4lP;=`<%l$0O#1[$4z_!Y#)l$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$6U`#x(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;p$7c_$i&j(Wp(Z!b(a+4QOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$8qk$i&j(Wp(Z!b(T,2j$_#t(e$I[OY%ZYZ&cZr%Zrs&}st%Ztu$8buw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$8b![!^%Z!^!_*g!_!c%Z!c!}$8b!}#O%Z#O#P&c#P#R%Z#R#S$8b#S#T%Z#T#o$8b#o#p*g#p$g%Z$g;'S$8b;'S;=`$<l<%lO$8b+d$:qk$i&j(Wp(Z!b$_#tOY%ZYZ&cZr%Zrs&}st%Ztu$:fuw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$:f![!^%Z!^!_*g!_!c%Z!c!}$:f!}#O%Z#O#P&c#P#R%Z#R#S$:f#S#T%Z#T#o$:f#o#p*g#p$g%Z$g;'S$:f;'S;=`$<f<%lO$:f+d$<iP;=`<%l$:f07[$<oP;=`<%l$8b#Jf$<{X!_#Hb(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g,#x$=sa(y+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p#q$+e#q;'S%Z;'S;=`+a<%lO%Z)>v$?V_!^(CdvBr$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z?O$@a_!q7`$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$Aq|$i&j(Wp(Z!b'|0/l$]#t(T,2j(e$I[OX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr07[$D|k$i&j(Wp(Z!b'}0/l$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr",
        tokenizers: [Ls, Ts, ls, fs, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, xs, new os("$S~RRtu[#O#Pg#S#T#|~_P#o#pb~gOx~~jVO#i!P#i#j!U#j#l!P#l#m!q#m;'S!P;'S;=`#v<%lO!P~!UO!U~~!XS!Q![!e!c!i!e#T#Z!e#o#p#Z~!hR!Q![!q!c!i!q#T#Z!q~!tR!Q![!}!c!i!}#T#Z!}~#QR!Q![!P!c!i!P#T#Z!P~#^R!Q![#g!c!i#g#T#Z#g~#jS!Q![#g!c!i#g#T#Z#g#q#r!P~#yP;=`<%l!P~$RO(c~~", 141, 340), new os("j~RQYZXz{^~^O(Q~~aP!P!Qd~iO(R~~", 25, 323)],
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
          get: ss => ys[ss] || -1
        }, {
          term: 343,
          get: ss => Cs[ss] || -1
        }, {
          term: 95,
          get: ss => es[ss] || -1
        }],
        tokenPrec: 15201
      });
    var Ns = qs(56106),
      us = qs(56083),
      Vs = qs(56091),
      ws = qs(56078);
    const rs = [(0, ws.s)("function ${name}(${params}) {\n\t${}\n}", {
        label: "function",
        detail: "definition",
        type: "keyword"
      }), (0, ws.s)("for (let ${index} = 0; ${index} < ${bound}; ${index}++) {\n\t${}\n}", {
        label: "for",
        detail: "loop",
        type: "keyword"
      }), (0, ws.s)("for (let ${name} of ${collection}) {\n\t${}\n}", {
        label: "for",
        detail: "of loop",
        type: "keyword"
      }), (0, ws.s)("do {\n\t${}\n} while (${})", {
        label: "do",
        detail: "loop",
        type: "keyword"
      }), (0, ws.s)("while (${}) {\n\t${}\n}", {
        label: "while",
        detail: "loop",
        type: "keyword"
      }), (0, ws.s)("try {\n\t${}\n} catch (${error}) {\n\t${}\n}", {
        label: "try",
        detail: "/ catch block",
        type: "keyword"
      }), (0, ws.s)("if (${}) {\n\t${}\n}", {
        label: "if",
        detail: "block",
        type: "keyword"
      }), (0, ws.s)("if (${}) {\n\t${}\n} else {\n\t${}\n}", {
        label: "if",
        detail: "/ else block",
        type: "keyword"
      }), (0, ws.s)("class ${name} {\n\tconstructor(${params}) {\n\t\t${}\n\t}\n}", {
        label: "class",
        detail: "definition",
        type: "keyword"
      }), (0, ws.s)('import {${names}} from "${module}"\n${}', {
        label: "import",
        detail: "named",
        type: "keyword"
      }), (0, ws.s)('import ${name} from "${module}"\n${}', {
        label: "import",
        detail: "default",
        type: "keyword"
      })],
      ms = rs.concat([(0, ws.s)("interface ${name} {\n\t${}\n}", {
        label: "interface",
        detail: "definition",
        type: "keyword"
      }), (0, ws.s)("type ${name} = ${type}", {
        label: "type",
        detail: "definition",
        type: "keyword"
      }), (0, ws.s)("enum ${name} {\n\t${}\n}", {
        label: "enum",
        detail: "definition",
        type: "keyword"
      })]),
      sM = new Ps.p,
      MM = new Set(["Script", "Block", "FunctionExpression", "FunctionDeclaration", "ArrowFunction", "MethodDeclaration", "ForStatement"]);

    function qM(ss) {
      return (Ms, qs) => {
        let Ps = Ms.node.getChild("VariableDefinition");
        return Ps && qs(Ps, ss), !0
      }
    }
    const PM = ["FunctionDeclaration"],
      aM = {
        FunctionDeclaration: qM("function"),
        ClassDeclaration: qM("class"),
        ClassExpression: () => !0,
        EnumDeclaration: qM("constant"),
        TypeAliasDeclaration: qM("type"),
        NamespaceDeclaration: qM("namespace"),
        VariableDefinition(ss, Ms) {
          ss.matchContext(PM) || Ms(ss, "variable")
        },
        TypeDefinition(ss, Ms) {
          Ms(ss, "type")
        },
        __proto__: null
      };

    function YM(ss, Ms) {
      let qs = sM.get(Ms);
      if (qs) return qs;
      let as = [],
        Ys = !0;

      function bs(Ms, qs) {
        let Ps = ss.sliceString(Ms.from, Ms.to);
        as.push({
          label: Ps,
          type: qs
        })
      }
      return Ms.cursor(Ps.i.IncludeAnonymous).iterate((Ms => {
        if (Ys) Ys = !1;
        else if (Ms.name) {
          let ss = aM[Ms.name];
          if (ss && ss(Ms, bs) || MM.has(Ms.name)) return !1
        } else if (Ms.to - Ms.from > 8192) {
          for (let qs of YM(ss, Ms.node)) as.push(qs);
          return !1
        }
      })), sM.set(Ms, as), as
    }
    const bM = /^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/,
      gM = ["TemplateString", "String", "RegExp", "LineComment", "BlockComment", "VariableDefinition", "TypeDefinition", "Label", "PropertyDefinition", "PropertyName", "PrivatePropertyDefinition", "PrivatePropertyName", "JSXText", "JSXAttributeValue", "JSXOpenTag", "JSXCloseTag", "JSXSelfClosingTag", ".", "?."];

    function vM(ss) {
      let Ms = (0, Ns.pb)(ss.state).resolveInner(ss.pos, -1);
      if (gM.indexOf(Ms.name) > -1) return null;
      let qs = "VariableName" == Ms.name || Ms.to - Ms.from < 20 && bM.test(ss.state.sliceDoc(Ms.from, Ms.to));
      if (!qs && !ss.explicit) return null;
      let Ps = [];
      for (let as = Ms; as; as = as.parent) MM.has(as.name) && (Ps = Ps.concat(YM(ss.state.doc, as)));
      return {
        options: Ps,
        from: qs ? Ms.from : ss.pos,
        validFor: bM
      }
    }
    const FM = Ns.l.define({
        name: "javascript",
        parser: hs.configure({
          props: [Ns.Z.add({
            IfStatement: (0, Ns.u)({
              except: /^\s*({|else\b)/
            }),
            TryStatement: (0, Ns.u)({
              except: /^\s*({|catch\b|finally\b)/
            }),
            LabeledStatement: Ns.D,
            SwitchBody: ss => {
              let Ms = ss.textAfter,
                qs = /^\s*\}/.test(Ms),
                Ps = /^\s*(case|default)\b/.test(Ms);
              return ss.baseIndent + (qs ? 0 : Ps ? 1 : 2) * ss.unit
            },
            Block: (0, Ns.z)({
              closing: "}"
            }),
            ArrowFunction: ss => ss.baseIndent + ss.unit,
            "TemplateString BlockComment": () => null,
            "Statement Property": (0, Ns.u)({
              except: /^\s*{/
            }),
            JSXElement(ss) {
              let Ms = /^\s*<\//.test(ss.textAfter);
              return ss.lineIndent(ss.node.from) + (Ms ? 0 : ss.unit)
            },
            JSXEscape(ss) {
              let Ms = /\s*\}/.test(ss.textAfter);
              return ss.lineIndent(ss.node.from) + (Ms ? 0 : ss.unit)
            },
            "JSXOpenTag JSXSelfClosingTag": ss => ss.column(ss.node.from) + ss.unit
          }), Ns.P.add({
            "Block ClassBody SwitchBody EnumBody ObjectExpression ArrayExpression ObjectType": Ns.J,
            BlockComment: ss => ({
              from: ss.from + 2,
              to: ss.to - 2
            }),
            JSXElement(ss) {
              let Ms = ss.firstChild;
              if (!Ms || "JSXSelfClosingTag" == Ms.name) return null;
              let qs = ss.lastChild;
              return {
                from: Ms.to,
                to: qs.type.isError ? ss.to : qs.from
              }
            },
            "JSXSelfClosingTag JSXOpenTag"(ss) {
              var Ms;
              let qs = null === (Ms = ss.firstChild) || void 0 === Ms ? void 0 : Ms.nextSibling,
                Ps = ss.lastChild;
              return !qs || qs.type.isError ? null : {
                from: qs.to,
                to: Ps.type.isError ? ss.to : Ps.from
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
      zM = {
        test: ss => /^JSX/.test(ss.name),
        facet: (0, Ns.x)({
          commentTokens: {
            block: {
              open: "{/*",
              close: "*/}"
            }
          }
        })
      },
      XM = FM.configure({
        dialect: "ts"
      }, "typescript"),
      dM = FM.configure({
        dialect: "jsx",
        props: [Ns.hb.add((ss => ss.isTop ? [zM] : void 0))]
      }),
      oM = FM.configure({
        dialect: "jsx ts",
        props: [Ns.hb.add((ss => ss.isTop ? [zM] : void 0))]
      }, "typescript");
    let BM = ss => ({
      label: ss,
      type: "keyword"
    });
    const OM = "break case const continue default delete export extends false finally in instanceof let new return static super switch this throw true typeof var yield".split(" ").map(BM),
      JM = OM.concat(["declare", "implements", "private", "protected", "public"].map(BM));

    function iM() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        Ms = ss.jsx ? ss.typescript ? oM : dM : ss.typescript ? XM : FM,
        qs = ss.typescript ? ms.concat(JM) : rs.concat(OM);
      return new Ns.o(Ms, [FM.data.of({
        autocomplete: (0, ws.p)(gM, (0, ws.n)(qs))
      }), FM.data.of({
        autocomplete: vM
      }), ss.jsx ? GM : []])
    }

    function DM(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ss.length;
      for (let Ps = null === Ms || void 0 === Ms ? void 0 : Ms.firstChild; Ps; Ps = Ps.nextSibling)
        if ("JSXIdentifier" == Ps.name || "JSXBuiltin" == Ps.name || "JSXNamespacedName" == Ps.name || "JSXMemberExpression" == Ps.name) return ss.sliceString(Ps.from, Math.min(Ps.to, qs));
      return ""
    }
    const tM = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      GM = Vs.h.inputHandler.of(((ss, Ms, qs, Ps, as) => {
        if ((tM ? ss.composing : ss.compositionStarted) || ss.state.readOnly || Ms != qs || ">" != Ps && "/" != Ps || !FM.isActiveAt(ss.state, Ms, -1)) return !1;
        let Ys = as(),
          {
            state: bs
          } = Ys,
          gs = bs.changeByRange((ss => {
            var Ms;
            let qs, {
                head: as
              } = ss,
              Ys = (0, Ns.pb)(bs).resolveInner(as - 1, -1);
            if ("JSXStartTag" == Ys.name && (Ys = Ys.parent), bs.doc.sliceString(as - 1, as) != Ps || "JSXAttributeValue" == Ys.name && Ys.to > as);
            else {
              if (">" == Ps && "JSXFragmentTag" == Ys.name) return {
                range: ss,
                changes: {
                  from: as,
                  insert: "</>"
                }
              };
              if ("/" == Ps && "JSXStartCloseTag" == Ys.name) {
                let ss = Ys.parent,
                  Ps = ss.parent;
                if (Ps && ss.from == as - 2 && ((qs = DM(bs.doc, Ps.firstChild, as)) || "JSXFragmentTag" == (null === (Ms = Ps.firstChild) || void 0 === Ms ? void 0 : Ms.name))) {
                  let ss = `${qs}>`;
                  return {
                    range: us.k.cursor(as + ss.length, -1),
                    changes: {
                      from: as,
                      insert: ss
                    }
                  }
                }
              } else if (">" == Ps) {
                let Ms = function(ss) {
                  for (;;) {
                    if ("JSXOpenTag" == ss.name || "JSXSelfClosingTag" == ss.name || "JSXFragmentTag" == ss.name) return ss;
                    if ("JSXEscape" == ss.name || !ss.parent) return null;
                    ss = ss.parent
                  }
                }(Ys);
                if (Ms && "JSXOpenTag" == Ms.name && !/^\/?>|^<\//.test(bs.doc.sliceString(as, as + 2)) && (qs = DM(bs.doc, Ms, as))) return {
                  range: ss,
                  changes: {
                    from: as,
                    insert: `</${qs}>`
                  }
                }
              }
            }
            return {
              range: ss
            }
          }));
        return !gs.changes.empty && (ss.dispatch([Ys, bs.update(gs, {
          userEvent: "input.complete",
          scrollIntoView: !0
        })]), !0)
      }))
  },
  56106: (ss, Ms, qs) => {
    qs.d(Ms, {
      D: () => es,
      F: () => GM,
      J: () => rs,
      N: () => XM,
      P: () => ws,
      Q: () => Ds,
      T: () => ns,
      W: () => ks,
      Z: () => Ls,
      ab: () => us,
      db: () => Is,
      e: () => UM,
      eb: () => Ks,
      gb: () => eM,
      hb: () => Xs,
      i: () => xs,
      kb: () => cM,
      l: () => Bs,
      nb: () => is,
      o: () => ps,
      pb: () => Os,
      q: () => fM,
      u: () => hs,
      w: () => HM,
      x: () => zs,
      z: () => ys
    });
    var Ps, as = qs(56111),
      Ys = qs(56083),
      bs = qs(56091),
      gs = qs(56115),
      vs = qs(56097);
    const Fs = new as.j;

    function zs(ss) {
      return Ys.q.define({
        combine: ss ? Ms => Ms.concat(ss) : void 0
      })
    }
    const Xs = new as.j;
    class ds {
      constructor(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this.data = ss, this.name = Ps, Ys.o.prototype.hasOwnProperty("tree") || Object.defineProperty(Ys.o.prototype, "tree", {
          get() {
            return Os(this)
          }
        }), this.parser = Ms, this.extension = [Ss.of(this), Ys.o.languageData.of(((ss, Ms, qs) => {
          let Ps = os(ss, Ms, qs),
            as = Ps.type.prop(Fs);
          if (!as) return [];
          let Ys = ss.facet(as),
            bs = Ps.type.prop(Xs);
          if (bs) {
            let as = Ps.resolve(Ms - Ps.from, qs);
            for (let Ms of bs)
              if (Ms.test(as, ss)) {
                let qs = ss.facet(Ms.facet);
                return "replace" == Ms.type ? qs : qs.concat(Ys)
              }
          }
          return Ys
        }))].concat(qs)
      }
      isActiveAt(ss, Ms) {
        return os(ss, Ms, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1).type.prop(Fs) == this.data
      }
      findRegions(ss) {
        let Ms = ss.facet(Ss);
        if ((null === Ms || void 0 === Ms ? void 0 : Ms.data) == this.data) return [{
          from: 0,
          to: ss.doc.length
        }];
        if (!Ms || !Ms.allowsNesting) return [];
        let qs = [],
          Ps = (ss, Ms) => {
            if (ss.prop(Fs) == this.data) return void qs.push({
              from: Ms,
              to: Ms + ss.length
            });
            let Ys = ss.prop(as.j.mounted);
            if (Ys) {
              if (Ys.tree.prop(Fs) == this.data) {
                if (Ys.overlay)
                  for (let ss of Ys.overlay) qs.push({
                    from: ss.from + Ms,
                    to: ss.to + Ms
                  });
                else qs.push({
                  from: Ms,
                  to: Ms + ss.length
                });
                return
              }
              if (Ys.overlay) {
                let ss = qs.length;
                if (Ps(Ys.tree, Ys.overlay[0].from + Ms), qs.length > ss) return
              }
            }
            for (let qs = 0; qs < ss.children.length; qs++) {
              let Ys = ss.children[qs];
              Ys instanceof as.A && Ps(Ys, ss.positions[qs] + Ms)
            }
          };
        return Ps(Os(ss), 0), qs
      }
      get allowsNesting() {
        return !0
      }
    }

    function os(ss, Ms, qs) {
      let Ps = ss.facet(Ss),
        Ys = Os(ss).topNode;
      if (!Ps || Ps.allowsNesting)
        for (let bs = Ys; bs; bs = bs.enter(Ms, qs, as.i.ExcludeBuffers | as.i.EnterBracketed)) bs.type.isTop && (Ys = bs);
      return Ys
    }
    ds.setState = Ys.M.define();
    class Bs extends ds {
      constructor(ss, Ms, qs) {
        super(ss, Ms, [], qs), this.parser = Ms
      }
      static define(ss) {
        let Ms = zs(ss.languageData);
        return new Bs(Ms, ss.parser.configure({
          props: [Fs.add((ss => ss.isTop ? Ms : void 0))]
        }), ss.name)
      }
      configure(ss, Ms) {
        return new Bs(this.data, this.parser.configure(ss), Ms || this.name)
      }
      get allowsNesting() {
        return this.parser.hasWrappers()
      }
    }

    function Os(ss) {
      let Ms = ss.field(ds.state, !1);
      return Ms ? Ms.tree : as.A.empty
    }

    function is(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss.doc.length;
      var qs;
      return (null === (qs = ss.field(ds.state, !1)) || void 0 === qs ? void 0 : qs.context.isDone(Ms)) || !1
    }

    function Ds(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss.viewport.to,
        qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        Ps = function(ss, Ms) {
          let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
          var Ps;
          let as = null === (Ps = ss.field(ds.state, !1)) || void 0 === Ps ? void 0 : Ps.context;
          if (!as) return null;
          let Ys = as.viewport;
          as.updateViewport({
            from: 0,
            to: Ms
          });
          let bs = as.isDone(Ms) || as.work(qs, Ms) ? as.tree : null;
          return as.updateViewport(Ys), bs
        }(ss.state, Ms, qs);
      return Ps != Os(ss.state) && ss.dispatch({}), !!Ps
    }
    class ts {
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
      read(ss, Ms) {
        let qs = this.cursorPos - this.string.length;
        return ss < qs || Ms >= this.cursorPos ? this.doc.sliceString(ss, Ms) : this.string.slice(ss - qs, Ms - qs)
      }
    }
    let Gs = null;
    class Zs {
      constructor(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          Ps = arguments.length > 3 ? arguments[3] : void 0,
          as = arguments.length > 4 ? arguments[4] : void 0,
          Ys = arguments.length > 5 ? arguments[5] : void 0,
          bs = arguments.length > 6 ? arguments[6] : void 0,
          gs = arguments.length > 7 ? arguments[7] : void 0;
        this.parser = ss, this.state = Ms, this.fragments = qs, this.tree = Ps, this.treeLen = as, this.viewport = Ys, this.skipped = bs, this.scheduleOn = gs, this.parse = null, this.tempSkipped = []
      }
      static create(ss, Ms, qs) {
        return new Zs(ss, Ms, [], as.A.empty, 0, qs, [], null)
      }
      startParse() {
        return this.parser.startParse(new ts(this.state.doc), this.fragments)
      }
      work(ss, Ms) {
        return null != Ms && Ms >= this.state.doc.length && (Ms = void 0), this.tree != as.A.empty && this.isDone(null !== Ms && void 0 !== Ms ? Ms : this.state.doc.length) ? (this.takeTree(), !0) : this.withContext((() => {
          var qs;
          if ("number" == typeof ss) {
            let Ms = Date.now() + ss;
            ss = () => Date.now() > Ms
          }
          for (this.parse || (this.parse = this.startParse()), null != Ms && (null == this.parse.stoppedAt || this.parse.stoppedAt > Ms) && Ms < this.state.doc.length && this.parse.stopAt(Ms);;) {
            let Ps = this.parse.advance();
            if (Ps) {
              if (this.fragments = this.withoutTempSkipped(as.w.addTree(Ps, this.fragments, null != this.parse.stoppedAt)), this.treeLen = null !== (qs = this.parse.stoppedAt) && void 0 !== qs ? qs : this.state.doc.length, this.tree = Ps, this.parse = null, !(this.treeLen < (null !== Ms && void 0 !== Ms ? Ms : this.state.doc.length))) return !0;
              this.parse = this.startParse()
            }
            if (ss()) return !1
          }
        }))
      }
      takeTree() {
        let ss, Ms;
        this.parse && (ss = this.parse.parsedPos) >= this.treeLen && ((null == this.parse.stoppedAt || this.parse.stoppedAt > ss) && this.parse.stopAt(ss), this.withContext((() => {
          for (; !(Ms = this.parse.advance()););
        })), this.treeLen = ss, this.tree = Ms, this.fragments = this.withoutTempSkipped(as.w.addTree(this.tree, this.fragments, !0)), this.parse = null)
      }
      withContext(ss) {
        let Ms = Gs;
        Gs = this;
        try {
          return ss()
        } finally {
          Gs = Ms
        }
      }
      withoutTempSkipped(ss) {
        for (let Ms; Ms = this.tempSkipped.pop();) ss = Us(ss, Ms.from, Ms.to);
        return ss
      }
      changes(ss, Ms) {
        let {
          fragments: qs,
          tree: Ps,
          treeLen: Ys,
          viewport: bs,
          skipped: gs
        } = this;
        if (this.takeTree(), !ss.empty) {
          let Ms = [];
          if (ss.iterChangedRanges(((ss, qs, Ps, as) => Ms.push({
              fromA: ss,
              toA: qs,
              fromB: Ps,
              toB: as
            }))), qs = as.w.applyChanges(qs, Ms), Ps = as.A.empty, Ys = 0, bs = {
              from: ss.mapPos(bs.from, -1),
              to: ss.mapPos(bs.to, 1)
            }, this.skipped.length) {
            gs = [];
            for (let Ms of this.skipped) {
              let qs = ss.mapPos(Ms.from, 1),
                Ps = ss.mapPos(Ms.to, -1);
              qs < Ps && gs.push({
                from: qs,
                to: Ps
              })
            }
          }
        }
        return new Zs(this.parser, Ms, qs, Ps, Ys, bs, gs, this.scheduleOn)
      }
      updateViewport(ss) {
        if (this.viewport.from == ss.from && this.viewport.to == ss.to) return !1;
        this.viewport = ss;
        let Ms = this.skipped.length;
        for (let qs = 0; qs < this.skipped.length; qs++) {
          let {
            from: Ms,
            to: Ps
          } = this.skipped[qs];
          Ms < ss.to && Ps > ss.from && (this.fragments = Us(this.fragments, Ms, Ps), this.skipped.splice(qs--, 1))
        }
        return !(this.skipped.length >= Ms) && (this.reset(), !0)
      }
      reset() {
        this.parse && (this.takeTree(), this.parse = null)
      }
      skipUntilInView(ss, Ms) {
        this.skipped.push({
          from: ss,
          to: Ms
        })
      }
      static getSkippingParser(ss) {
        return new class extends as.s {
          createParse(Ms, qs, Ps) {
            let Ys = Ps[0].from,
              bs = Ps[Ps.length - 1].to;
            return {
              parsedPos: Ys,
              advance() {
                let Ms = Gs;
                if (Ms) {
                  for (let ss of Ps) Ms.tempSkipped.push(ss);
                  ss && (Ms.scheduleOn = Ms.scheduleOn ? Promise.all([Ms.scheduleOn, ss]) : ss)
                }
                return this.parsedPos = bs, new as.A(as.m.none, [], [], bs - Ys)
              },
              stoppedAt: null,
              stopAt() {}
            }
          }
        }
      }
      isDone(ss) {
        ss = Math.min(ss, this.state.doc.length);
        let Ms = this.fragments;
        return this.treeLen >= ss && Ms.length && 0 == Ms[0].from && Ms[0].to >= ss
      }
      static get() {
        return Gs
      }
    }

    function Us(ss, Ms, qs) {
      return as.w.applyChanges(ss, [{
        fromA: Ms,
        toA: qs,
        fromB: Ms,
        toB: qs
      }])
    }
    class Qs {
      constructor(ss) {
        this.context = ss, this.tree = ss.tree
      }
      apply(ss) {
        if (!ss.docChanged && this.tree == this.context.tree) return this;
        let Ms = this.context.changes(ss.changes, ss.state),
          qs = this.context.treeLen == ss.startState.doc.length ? void 0 : Math.max(ss.changes.mapPos(this.context.treeLen), Ms.viewport.to);
        return Ms.work(20, qs) || Ms.takeTree(), new Qs(Ms)
      }
      static init(ss) {
        let Ms = Math.min(3e3, ss.doc.length),
          qs = Zs.create(ss.facet(Ss).parser, ss, {
            from: 0,
            to: Ms
          });
        return qs.work(20, Ms) || qs.takeTree(), new Qs(qs)
      }
    }
    ds.state = Ys.P.define({
      create: Qs.init,
      update(ss, Ms) {
        for (let qs of Ms.effects)
          if (qs.is(ds.setState)) return qs.value;
        return Ms.startState.facet(Ss) != Ms.state.facet(Ss) ? Qs.init(Ms.state) : ss.apply(Ms)
      }
    });
    let Ws = ss => {
      let Ms = setTimeout((() => ss()), 500);
      return () => clearTimeout(Ms)
    };
    "undefined" != typeof requestIdleCallback && (Ws = ss => {
      let Ms = -1,
        qs = setTimeout((() => {
          Ms = requestIdleCallback(ss, {
            timeout: 400
          })
        }), 100);
      return () => Ms < 0 ? clearTimeout(qs) : cancelIdleCallback(Ms)
    });
    const Es = "undefined" != typeof navigator && (null === (Ps = navigator.scheduling) || void 0 === Ps ? void 0 : Ps.isInputPending) ? () => navigator.scheduling.isInputPending() : null,
      cs = bs.n.fromClass(class {
        constructor(ss) {
          this.view = ss, this.working = null, this.workScheduled = 0, this.chunkEnd = -1, this.chunkBudget = -1, this.work = this.work.bind(this), this.scheduleWork()
        }
        update(ss) {
          let Ms = this.view.state.field(ds.state).context;
          (Ms.updateViewport(ss.view.viewport) || this.view.viewport.to > Ms.treeLen) && this.scheduleWork(), (ss.docChanged || ss.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()), this.checkAsyncSchedule(Ms)
        }
        scheduleWork() {
          if (this.working) return;
          let {
            state: ss
          } = this.view, Ms = ss.field(ds.state);
          Ms.tree == Ms.context.tree && Ms.context.isDone(ss.doc.length) || (this.working = Ws(this.work))
        }
        work(ss) {
          this.working = null;
          let Ms = Date.now();
          if (this.chunkEnd < Ms && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = Ms + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0) return;
          let {
            state: qs,
            viewport: {
              to: Ps
            }
          } = this.view, as = qs.field(ds.state);
          if (as.tree == as.context.tree && as.context.isDone(Ps + 1e5)) return;
          let Ys = Date.now() + Math.min(this.chunkBudget, 100, ss && !Es ? Math.max(25, ss.timeRemaining() - 5) : 1e9),
            bs = as.context.treeLen < Ps && qs.doc.length > Ps + 1e3,
            gs = as.context.work((() => Es && Es() || Date.now() > Ys), Ps + (bs ? 0 : 1e5));
          this.chunkBudget -= Date.now() - Ms, (gs || this.chunkBudget <= 0) && (as.context.takeTree(), this.view.dispatch({
            effects: ds.setState.of(new Qs(as.context))
          })), this.chunkBudget > 0 && (!gs || bs) && this.scheduleWork(), this.checkAsyncSchedule(as.context)
        }
        checkAsyncSchedule(ss) {
          ss.scheduleOn && (this.workScheduled++, ss.scheduleOn.then((() => this.scheduleWork())).catch((ss => (0, bs.U)(this.view.state, ss))).then((() => this.workScheduled--)), ss.scheduleOn = null)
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
      Ss = Ys.q.define({
        combine: ss => ss.length ? ss[0] : null,
        enables: ss => [ds.state, cs, bs.h.contentAttributes.compute([ss], (Ms => {
          let qs = Ms.facet(ss);
          return qs && qs.name ? {
            "data-language": qs.name
          } : {}
        }))]
      });
    class ps {
      constructor(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        this.language = ss, this.support = Ms, this.extension = [ss, Ms]
      }
    }
    const Hs = Ys.q.define(),
      Ks = Ys.q.define({
        combine: ss => {
          if (!ss.length) return "  ";
          let Ms = ss[0];
          if (!Ms || /\S/.test(Ms) || Array.from(Ms).some((ss => ss != Ms[0]))) throw new Error("Invalid indent unit: " + JSON.stringify(ss[0]));
          return Ms
        }
      });

    function ns(ss) {
      let Ms = ss.facet(Ks);
      return 9 == Ms.charCodeAt(0) ? ss.tabSize * Ms.length : Ms.length
    }

    function Is(ss, Ms) {
      let qs = "",
        Ps = ss.tabSize,
        as = ss.facet(Ks)[0];
      if ("\t" == as) {
        for (; Ms >= Ps;) qs += "\t", Ms -= Ps;
        as = " "
      }
      for (let Ys = 0; Ys < Ms; Ys++) qs += as;
      return qs
    }

    function ks(ss, Ms) {
      ss instanceof Ys.o && (ss = new xs(ss));
      for (let Ps of ss.state.facet(Hs)) {
        let qs = Ps(ss, Ms);
        if (void 0 !== qs) return qs
      }
      let qs = Os(ss.state);
      return qs.length >= Ms ? function(ss, Ms, qs) {
        let Ps = Ms.resolveStack(qs),
          as = Ms.resolveInner(qs, -1).resolve(qs, 0).enterUnfinishedNodesBefore(qs);
        if (as != Ps.node) {
          let ss = [];
          for (let Ms = as; Ms && !(Ms.from < Ps.node.from || Ms.to > Ps.node.to || Ms.from == Ps.node.from && Ms.type == Ps.node.type); Ms = Ms.parent) ss.push(Ms);
          for (let Ms = ss.length - 1; Ms >= 0; Ms--) Ps = {
            node: ss[Ms],
            next: Ps
          }
        }
        return Ts(Ps, ss, qs)
      }(ss, qs, Ms) : null
    }
    class xs {
      constructor(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.state = ss, this.options = Ms, this.unit = ns(ss)
      }
      lineAt(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          qs = this.state.doc.lineAt(ss),
          {
            simulateBreak: Ps,
            simulateDoubleBreak: as
          } = this.options;
        return null != Ps && Ps >= qs.from && Ps <= qs.to ? as && Ps == ss ? {
          text: "",
          from: ss
        } : (Ms < 0 ? Ps < ss : Ps <= ss) ? {
          text: qs.text.slice(Ps - qs.from),
          from: Ps
        } : {
          text: qs.text.slice(0, Ps - qs.from),
          from: qs.from
        } : qs
      }
      textAfterPos(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        if (this.options.simulateDoubleBreak && ss == this.options.simulateBreak) return "";
        let {
          text: qs,
          from: Ps
        } = this.lineAt(ss, Ms);
        return qs.slice(ss - Ps, Math.min(qs.length, ss + 100 - Ps))
      }
      column(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: qs,
            from: Ps
          } = this.lineAt(ss, Ms),
          as = this.countColumn(qs, ss - Ps),
          Ys = this.options.overrideIndentation ? this.options.overrideIndentation(Ps) : -1;
        return Ys > -1 && (as += Ys - this.countColumn(qs, qs.search(/\S|$/))), as
      }
      countColumn(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss.length;
        return (0, Ys.eb)(ss, this.state.tabSize, Ms)
      }
      lineIndent(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: qs,
            from: Ps
          } = this.lineAt(ss, Ms),
          as = this.options.overrideIndentation;
        if (as) {
          let ss = as(Ps);
          if (ss > -1) return ss
        }
        return this.countColumn(qs, qs.search(/\S|$/))
      }
      get simulatedBreak() {
        return this.options.simulateBreak || null
      }
    }
    const Ls = new as.j;

    function Ts(ss, Ms, qs) {
      for (let Ps = ss; Ps; Ps = Ps.next) {
        let ss = ls(Ps.node);
        if (ss) return ss(fs.create(Ms, qs, Ps))
      }
      return 0
    }

    function ls(ss) {
      let Ms = ss.type.prop(Ls);
      if (Ms) return Ms;
      let qs, Ps = ss.firstChild;
      if (Ps && (qs = Ps.type.prop(as.j.closedBy))) {
        let Ms = ss.lastChild,
          Ps = Ms && qs.indexOf(Ms.name) > -1;
        return ss => Cs(ss, !0, 1, void 0, Ps && ! function(ss) {
          return ss.pos == ss.options.simulateBreak && ss.options.simulateDoubleBreak
        }(ss) ? Ms.from : void 0)
      }
      return null == ss.parent ? As : null
    }

    function As() {
      return 0
    }
    class fs extends xs {
      constructor(ss, Ms, qs) {
        super(ss.state, ss.options), this.base = ss, this.pos = Ms, this.context = qs
      }
      get node() {
        return this.context.node
      }
      static create(ss, Ms, qs) {
        return new fs(ss, Ms, qs)
      }
      get textAfter() {
        return this.textAfterPos(this.pos)
      }
      get baseIndent() {
        return this.baseIndentFor(this.node)
      }
      baseIndentFor(ss) {
        let Ms = this.state.doc.lineAt(ss.from);
        for (;;) {
          let qs = ss.resolve(Ms.from);
          for (; qs.parent && qs.parent.from == qs.from;) qs = qs.parent;
          if (Rs(qs, ss)) break;
          Ms = this.state.doc.lineAt(qs.from)
        }
        return this.lineIndent(Ms.from)
      }
      continue () {
        return Ts(this.context.next, this.base, this.pos)
      }
    }

    function Rs(ss, Ms) {
      for (let qs = Ms; qs; qs = qs.parent)
        if (ss == qs) return !0;
      return !1
    }

    function ys(ss) {
      let {
        closing: Ms,
        align: qs = !0,
        units: Ps = 1
      } = ss;
      return ss => Cs(ss, qs, Ps, Ms)
    }

    function Cs(ss, Ms, qs, Ps, as) {
      let Ys = ss.textAfter,
        bs = Ys.match(/^\s*/)[0].length,
        gs = Ps && Ys.slice(bs, bs + Ps.length) == Ps || as == ss.pos + bs,
        vs = Ms ? function(ss) {
          let Ms = ss.node,
            qs = Ms.childAfter(Ms.from),
            Ps = Ms.lastChild;
          if (!qs) return null;
          let as = ss.options.simulateBreak,
            Ys = ss.state.doc.lineAt(qs.from),
            bs = null == as || as <= Ys.from ? Ys.to : Math.min(Ys.to, as);
          for (let gs = qs.to;;) {
            let ss = Ms.childAfter(gs);
            if (!ss || ss == Ps) return null;
            if (!ss.type.isSkipped) {
              if (ss.from >= bs) return null;
              let Ms = /^ */.exec(Ys.text.slice(qs.to - Ys.from))[0].length;
              return {
                from: qs.from,
                to: qs.to + Ms
              }
            }
            gs = ss.to
          }
        }(ss) : null;
      return vs ? gs ? ss.column(vs.from) : ss.column(vs.to) : ss.baseIndent + (gs ? 0 : ss.unit * qs)
    }
    const es = ss => ss.baseIndent;

    function hs() {
      let {
        except: ss,
        units: Ms = 1
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return qs => {
        let Ps = ss && ss.test(qs.textAfter);
        return qs.baseIndent + (Ps ? 0 : Ms * qs.unit)
      }
    }
    const Ns = 200;

    function us() {
      return Ys.o.transactionFilter.of((ss => {
        if (!ss.docChanged || !ss.isUserEvent("input.type") && !ss.isUserEvent("input.complete")) return ss;
        let Ms = ss.startState.languageDataAt("indentOnInput", ss.startState.selection.main.head);
        if (!Ms.length) return ss;
        let qs = ss.newDoc,
          {
            head: Ps
          } = ss.newSelection.main,
          as = qs.lineAt(Ps);
        if (Ps > as.from + Ns) return ss;
        let Ys = qs.sliceString(as.from, Ps);
        if (!Ms.some((ss => ss.test(Ys)))) return ss;
        let {
          state: bs
        } = ss, gs = -1, vs = [];
        for (let {
            head: Fs
          }
          of bs.selection.GJ) {
          let ss = bs.doc.lineAt(Fs);
          if (ss.from == gs) continue;
          gs = ss.from;
          let Ms = ks(bs, ss.from);
          if (null == Ms) continue;
          let qs = /^\s*/.exec(ss.text)[0],
            Ps = Is(bs, Ms);
          qs != Ps && vs.push({
            from: ss.from,
            to: ss.from + qs.length,
            insert: Ps
          })
        }
        return vs.length ? [ss, {
          changes: vs,
          sequential: !0
        }] : ss
      }))
    }
    const Vs = Ys.q.define(),
      ws = new as.j;

    function rs(ss) {
      let Ms = ss.firstChild,
        qs = ss.lastChild;
      return Ms && Ms.to < qs.from ? {
        from: Ms.to,
        to: qs.type.isError ? ss.to : qs.from
      } : null
    }

    function ms(ss) {
      let Ms = ss.lastChild;
      return Ms && Ms.to == ss.to && Ms.type.isError
    }

    function sM(ss, Ms, qs) {
      for (let Ps of ss.facet(Vs)) {
        let as = Ps(ss, Ms, qs);
        if (as) return as
      }
      return function(ss, Ms, qs) {
        let Ps = Os(ss);
        if (Ps.length < qs) return null;
        let as = null;
        for (let Ys = Ps.resolveStack(qs, 1); Ys; Ys = Ys.next) {
          let bs = Ys.node;
          if (bs.to <= qs || bs.from > qs) continue;
          if (as && bs.from < Ms) break;
          let gs = bs.type.prop(ws);
          if (gs && (bs.to < Ps.length - 50 || Ps.length == ss.doc.length || !ms(bs))) {
            let Ps = gs(bs, ss);
            Ps && Ps.from <= qs && Ps.from >= Ms && Ps.to > qs && (as = Ps)
          }
        }
        return as
      }(ss, Ms, qs)
    }

    function MM(ss, Ms) {
      let qs = Ms.mapPos(ss.from, 1),
        Ps = Ms.mapPos(ss.to, -1);
      return qs >= Ps ? void 0 : {
        from: qs,
        to: Ps
      }
    }
    const qM = Ys.M.define({
        map: MM
      }),
      PM = Ys.M.define({
        map: MM
      });

    function aM(ss) {
      let Ms = [];
      for (let {
          head: qs
        }
        of ss.state.selection.GJ) Ms.some((ss => ss.from <= qs && ss.to >= qs)) || Ms.push(ss.lineBlockAt(qs));
      return Ms
    }
    const YM = Ys.P.define({
      create: () => bs.e.none,
      update(ss, Ms) {
        Ms.isUserEvent("delete") && Ms.changes.iterChangedRanges(((Ms, qs) => ss = bM(ss, Ms, qs))), ss = ss.map(Ms.changes);
        for (let qs of Ms.effects)
          if (qs.is(qM) && !vM(ss, qs.value.from, qs.value.to)) {
            let {
              preparePlaceholder: Ps
            } = Ms.state.facet(oM), as = Ps ? bs.e.replace({
              widget: new iM(Ps(Ms.state, qs.value))
            }) : JM;
            ss = ss.update({
              add: [as.range(qs.value.from, qs.value.to)]
            })
          } else qs.is(PM) && (ss = ss.update({
            filter: (ss, Ms) => qs.value.from != ss || qs.value.to != Ms,
            filterFrom: qs.value.from,
            filterTo: qs.value.to
          }));
        return Ms.selection && (ss = bM(ss, Ms.selection.main.head)), ss
      },
      provide: ss => bs.h.AP.from(ss),
      toJSON(ss, Ms) {
        let qs = [];
        return ss.between(0, Ms.doc.length, ((ss, Ms) => {
          qs.push(ss, Ms)
        })), qs
      },
      fromJSON(ss) {
        if (!Array.isArray(ss) || ss.length % 2) throw new RangeError("Invalid JSON for fold state");
        let Ms = [];
        for (let qs = 0; qs < ss.length;) {
          let Ps = ss[qs++],
            as = ss[qs++];
          if ("number" != typeof Ps || "number" != typeof as) throw new RangeError("Invalid JSON for fold state");
          Ms.push(JM.range(Ps, as))
        }
        return bs.e.set(Ms, !0)
      }
    });

    function bM(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ms,
        Ps = !1;
      return ss.between(Ms, qs, ((ss, as) => {
        ss < qs && as > Ms && (Ps = !0)
      })), Ps ? ss.update({
        filterFrom: Ms,
        filterTo: qs,
        filter: (ss, Ps) => ss >= qs || Ps <= Ms
      }) : ss
    }

    function gM(ss, Ms, qs) {
      var Ps;
      let as = null;
      return null === (Ps = ss.field(YM, !1)) || void 0 === Ps || Ps.between(Ms, qs, ((ss, Ms) => {
        (!as || as.from > ss) && (as = {
          from: ss,
          to: Ms
        })
      })), as
    }

    function vM(ss, Ms, qs) {
      let Ps = !1;
      return ss.between(Ms, Ms, ((ss, as) => {
        ss == Ms && as == qs && (Ps = !0)
      })), Ps
    }

    function FM(ss, Ms) {
      return ss.field(YM, !1) ? Ms : Ms.concat(Ys.M.appendConfig.of(BM()))
    }

    function zM(ss, Ms) {
      let qs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
        Ps = ss.state.doc.lineAt(Ms.from).number,
        as = ss.state.doc.lineAt(Ms.to).number;
      return bs.h.announce.of(`${ss.state.phrase(qs?"Folded lines":"Unfolded lines")} ${Ps} ${ss.state.phrase("to")} ${as}.`)
    }
    const XM = [{
        key: "Ctrl-Shift-[",
        mac: "Cmd-Alt-[",
        run: ss => {
          for (let Ms of aM(ss)) {
            let qs = sM(ss.state, Ms.from, Ms.to);
            if (qs) return ss.dispatch({
              effects: FM(ss.state, [qM.of(qs), zM(ss, qs)])
            }), !0
          }
          return !1
        }
      }, {
        key: "Ctrl-Shift-]",
        mac: "Cmd-Alt-]",
        run: ss => {
          if (!ss.state.field(YM, !1)) return !1;
          let Ms = [];
          for (let qs of aM(ss)) {
            let Ps = gM(ss.state, qs.from, qs.to);
            Ps && Ms.push(PM.of(Ps), zM(ss, Ps, !1))
          }
          return Ms.length && ss.dispatch({
            effects: Ms
          }), Ms.length > 0
        }
      }, {
        key: "Ctrl-Alt-[",
        run: ss => {
          let {
            state: Ms
          } = ss, qs = [];
          for (let Ps = 0; Ps < Ms.doc.length;) {
            let as = ss.lineBlockAt(Ps),
              Ys = sM(Ms, as.from, as.to);
            Ys && qs.push(qM.of(Ys)), Ps = (Ys ? ss.lineBlockAt(Ys.to) : as).to + 1
          }
          return qs.length && ss.dispatch({
            effects: FM(ss.state, qs)
          }), !!qs.length
        }
      }, {
        key: "Ctrl-Alt-]",
        run: ss => {
          let Ms = ss.state.field(YM, !1);
          if (!Ms || !Ms.size) return !1;
          let qs = [];
          return Ms.between(0, ss.state.doc.length, ((ss, Ms) => {
            qs.push(PM.of({
              from: ss,
              to: Ms
            }))
          })), ss.dispatch({
            effects: qs
          }), !0
        }
      }],
      dM = {
        placeholderDOM: null,
        preparePlaceholder: null,
        placeholderText: "\u2026"
      },
      oM = Ys.q.define({
        combine: ss => (0, Ys.bb)(ss, dM)
      });

    function BM(ss) {
      let Ms = [YM, ZM];
      return ss && Ms.push(oM.of(ss)), Ms
    }

    function OM(ss, Ms) {
      let {
        state: qs
      } = ss, Ps = qs.facet(oM), as = Ms => {
        let qs = ss.lineBlockAt(ss.posAtDOM(Ms.target)),
          Ps = gM(ss.state, qs.from, qs.to);
        Ps && ss.dispatch({
          effects: PM.of(Ps)
        }), Ms.preventDefault()
      };
      if (Ps.placeholderDOM) return Ps.placeholderDOM(ss, as, Ms);
      let Ys = document.createElement("span");
      return Ys.textContent = Ps.placeholderText, Ys.setAttribute("aria-label", qs.phrase("folded code")), Ys.title = qs.phrase("unfold"), Ys.className = "cm-foldPlaceholder", Ys.onclick = as, Ys
    }
    const JM = bs.e.replace({
      widget: new class extends bs.p {
        toDOM(ss) {
          return OM(ss, null)
        }
      }
    });
    class iM extends bs.p {
      constructor(ss) {
        super(), this.value = ss
      }
      eq(ss) {
        return this.value == ss.value
      }
      toDOM(ss) {
        return OM(ss, this.value)
      }
    }
    const DM = {
      openText: "\u2304",
      closedText: "\u203a",
      markerDOM: null,
      domEventHandlers: {},
      foldingChanged: () => !1
    };
    class tM extends bs.l {
      constructor(ss, Ms) {
        super(), this.config = ss, this.open = Ms
      }
      eq(ss) {
        return this.config == ss.config && this.open == ss.open
      }
      toDOM(ss) {
        if (this.config.markerDOM) return this.config.markerDOM(this.open);
        let Ms = document.createElement("span");
        return Ms.textContent = this.open ? this.config.openText : this.config.closedText, Ms.title = ss.state.phrase(this.open ? "Fold line" : "Unfold line"), Ms
      }
    }

    function GM() {
      let ss = {
          ...DM,
          ...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
        },
        Ms = new tM(ss, !0),
        qs = new tM(ss, !1),
        Ps = bs.n.fromClass(class {
          constructor(ss) {
            this.from = ss.viewport.from, this.markers = this.buildMarkers(ss)
          }
          update(Ms) {
            (Ms.docChanged || Ms.viewportChanged || Ms.startState.facet(Ss) != Ms.state.facet(Ss) || Ms.startState.field(YM, !1) != Ms.state.field(YM, !1) || Os(Ms.startState) != Os(Ms.state) || ss.foldingChanged(Ms)) && (this.markers = this.buildMarkers(Ms.view))
          }
          buildMarkers(ss) {
            let Ps = new Ys.B;
            for (let as of ss.viewportLineBlocks) {
              let Ys = gM(ss.state, as.from, as.to) ? qs : sM(ss.state, as.from, as.to) ? Ms : null;
              Ys && Ps.add(as.from, as.from, Ys)
            }
            return Ps.finish()
          }
        }),
        {
          domEventHandlers: as
        } = ss;
      return [Ps, (0, bs.z)({
        class: "cm-foldGutter",
        markers(ss) {
          var Ms;
          return (null === (Ms = ss.plugin(Ps)) || void 0 === Ms ? void 0 : Ms.markers) || Ys.F.empty
        },
        initialSpacer: () => new tM(ss, !1),
        domEventHandlers: {
          ...as,
          click: (ss, Ms, qs) => {
            if (as.click && as.click(ss, Ms, qs)) return !0;
            let Ps = gM(ss.state, Ms.from, Ms.to);
            if (Ps) return ss.dispatch({
              effects: PM.of(Ps)
            }), !0;
            let Ys = sM(ss.state, Ms.from, Ms.to);
            return !!Ys && (ss.dispatch({
              effects: qM.of(Ys)
            }), !0)
          }
        }
      }), BM()]
    }
    const ZM = bs.h.baseTheme({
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
    class UM {
      constructor(ss, Ms) {
        let qs;

        function Ps(ss) {
          let Ms = vs.e.newName();
          return (qs || (qs = Object.create(null)))["." + Ms] = ss, Ms
        }
        this.specs = ss;
        const as = "string" == typeof Ms.all ? Ms.all : Ms.all ? Ps(Ms.all) : void 0,
          Ys = Ms.scope;
        this.scope = Ys instanceof ds ? ss => ss.prop(Fs) == Ys.data : Ys ? ss => ss == Ys : void 0, this.style = (0, gs.h)(ss.map((ss => ({
          tag: ss.tag,
          class: ss.class || Ps(Object.assign({}, ss, {
            tag: null
          }))
        }))), {
          all: as
        }).style, this.module = qs ? new vs.e(qs) : null, this.themeType = Ms.themeType
      }
      static define(ss, Ms) {
        return new UM(ss, Ms || {})
      }
    }
    const QM = Ys.q.define(),
      WM = Ys.q.define({
        combine: ss => ss.length ? [ss[0]] : null
      });

    function EM(ss) {
      let Ms = ss.facet(QM);
      return Ms.length ? Ms : ss.facet(WM)
    }

    function cM(ss, Ms) {
      let qs, Ps = [pM];
      return ss instanceof UM && (ss.module && Ps.push(bs.h.styleModule.of(ss.module)), qs = ss.themeType), (null === Ms || void 0 === Ms ? void 0 : Ms.fallback) ? Ps.push(WM.of(ss)) : qs ? Ps.push(QM.computeN([bs.h.darkTheme], (Ms => Ms.facet(bs.h.darkTheme) == ("dark" == qs) ? [ss] : []))) : Ps.push(QM.of(ss)), Ps
    }
    class SM {
      constructor(ss) {
        this.markCache = Object.create(null), this.tree = Os(ss.state), this.AP = this.buildDeco(ss, EM(ss.state)), this.decoratedTo = ss.viewport.to
      }
      update(ss) {
        let Ms = Os(ss.state),
          qs = EM(ss.state),
          Ps = qs != EM(ss.startState),
          {
            viewport: as
          } = ss.view,
          Ys = ss.changes.mapPos(this.decoratedTo, 1);
        Ms.length < as.to && !Ps && Ms.type == this.tree.type && Ys >= as.to ? (this.AP = this.AP.map(ss.changes), this.decoratedTo = Ys) : (Ms != this.tree || ss.viewportChanged || Ps) && (this.tree = Ms, this.AP = this.buildDeco(ss.view, qs), this.decoratedTo = as.to)
      }
      buildDeco(ss, Ms) {
        if (!Ms || !this.tree.length) return bs.e.none;
        let qs = new Ys.B;
        for (let {
            from: Ps,
            to: as
          }
          of ss.aPs)(0, gs.e)(this.tree, Ms, ((ss, Ms, Ps) => {
          qs.add(ss, Ms, this.markCache[Ps] || (this.markCache[Ps] = bs.e.mark({
            class: Ps
          })))
        }), Ps, as);
        return qs.finish()
      }
    }
    const pM = Ys.x.high(bs.n.fromClass(SM, {
        AP: ss => ss.AP
      })),
      HM = UM.define([{
        tag: gs.i.meta,
        color: "#404740"
      }, {
        tag: gs.i.link,
        textDecoration: "underline"
      }, {
        tag: gs.i.heading,
        textDecoration: "underline",
        fontWeight: "bold"
      }, {
        tag: gs.i.emphasis,
        fontStyle: "italic"
      }, {
        tag: gs.i.strong,
        fontWeight: "bold"
      }, {
        tag: gs.i.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: gs.i.keyword,
        color: "#708"
      }, {
        tag: [gs.i.atom, gs.i.bool, gs.i.url, gs.i.contentSeparator, gs.i.labelName],
        color: "#219"
      }, {
        tag: [gs.i.literal, gs.i.inserted],
        color: "#164"
      }, {
        tag: [gs.i.string, gs.i.deleted],
        color: "#a11"
      }, {
        tag: [gs.i.regexp, gs.i.escape, gs.i.special(gs.i.string)],
        color: "#e40"
      }, {
        tag: gs.i.definition(gs.i.variableName),
        color: "#00f"
      }, {
        tag: gs.i.local(gs.i.variableName),
        color: "#30a"
      }, {
        tag: [gs.i.typeName, gs.i.namespace],
        color: "#085"
      }, {
        tag: gs.i.className,
        color: "#167"
      }, {
        tag: [gs.i.special(gs.i.variableName), gs.i.macroName],
        color: "#256"
      }, {
        tag: gs.i.definition(gs.i.propertyName),
        color: "#00c"
      }, {
        tag: gs.i.comment,
        color: "#940"
      }, {
        tag: gs.i.invalid,
        color: "#f00"
      }]),
      KM = bs.h.baseTheme({
        "&.cm-focused .cm-matchingBracket": {
          backgroundColor: "#328c8252"
        },
        "&.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#bb555544"
        }
      }),
      nM = 1e4,
      IM = "()[]{}",
      kM = Ys.q.define({
        combine: ss => (0, Ys.bb)(ss, {
          afterCursor: !0,
          brackets: IM,
          maxScanDistance: nM,
          renderMatch: TM
        })
      }),
      xM = bs.e.mark({
        class: "cm-matchingBracket"
      }),
      LM = bs.e.mark({
        class: "cm-nonmatchingBracket"
      });

    function TM(ss) {
      let Ms = [],
        qs = ss.matched ? xM : LM;
      return Ms.push(qs.range(ss.start.from, ss.start.to)), ss.end && Ms.push(qs.range(ss.end.from, ss.end.to)), Ms
    }

    function lM(ss) {
      let Ms = [],
        qs = ss.facet(kM);
      for (let Ps of ss.selection.GJ) {
        if (!Ps.empty) continue;
        let as = eM(ss, Ps.head, -1, qs) || Ps.head > 0 && eM(ss, Ps.head - 1, 1, qs) || qs.afterCursor && (eM(ss, Ps.head, 1, qs) || Ps.head < ss.doc.length && eM(ss, Ps.head + 1, -1, qs));
        as && (Ms = Ms.concat(qs.renderMatch(as, ss)))
      }
      return bs.e.set(Ms, !0)
    }
    const AM = [bs.n.fromClass(class {
      constructor(ss) {
        this.paused = !1, this.AP = lM(ss.state)
      }
      update(ss) {
        (ss.docChanged || ss.selectionSet || this.paused) && (ss.view.composing ? (this.AP = this.AP.map(ss.changes), this.paused = !0) : (this.AP = lM(ss.state), this.paused = !1))
      }
    }, {
      AP: ss => ss.AP
    }), KM];

    function fM() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [kM.of(ss), AM]
    }
    const RM = new as.j;

    function yM(ss, Ms, qs) {
      let Ps = ss.prop(Ms < 0 ? as.j.openedBy : as.j.closedBy);
      if (Ps) return Ps;
      if (1 == ss.name.length) {
        let Ps = qs.indexOf(ss.name);
        if (Ps > -1 && Ps % 2 == (Ms < 0 ? 1 : 0)) return [qs[Ps + Ms]]
      }
      return null
    }

    function CM(ss) {
      let Ms = ss.type.prop(RM);
      return Ms ? Ms(ss.node) : ss
    }

    function eM(ss, Ms, qs) {
      let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        as = Ps.maxScanDistance || nM,
        Ys = Ps.brackets || IM,
        bs = Os(ss),
        gs = bs.resolveInner(Ms, qs);
      for (let vs = gs; vs; vs = vs.parent) {
        let Ps = yM(vs.type, qs, Ys);
        if (Ps && vs.from < vs.to) {
          let as = CM(vs);
          if (as && (qs > 0 ? Ms >= as.from && Ms < as.to : Ms > as.from && Ms <= as.to)) return hM(ss, Ms, qs, vs, as, Ps, Ys)
        }
      }
      return function(ss, Ms, qs, Ps, as, Ys, bs) {
        if (qs < 0 ? !Ms : Ms == ss.doc.length) return null;
        let gs = qs < 0 ? ss.sliceDoc(Ms - 1, Ms) : ss.sliceDoc(Ms, Ms + 1),
          vs = bs.indexOf(gs);
        if (vs < 0 || vs % 2 == 0 != qs > 0) return null;
        let Fs = {
            from: qs < 0 ? Ms - 1 : Ms,
            to: qs > 0 ? Ms + 1 : Ms
          },
          zs = ss.doc.iterRange(Ms, qs > 0 ? ss.doc.length : 0),
          Xs = 0;
        for (let ds = 0; !zs.next().done && ds <= Ys;) {
          let ss = zs.value;
          qs < 0 && (ds += ss.length);
          let Ys = Ms + ds * qs;
          for (let Ms = qs > 0 ? 0 : ss.length - 1, gs = qs > 0 ? ss.length : -1; Ms != gs; Ms += qs) {
            let gs = bs.indexOf(ss[Ms]);
            if (!(gs < 0 || Ps.resolveInner(Ys + Ms, 1).type != as))
              if (gs % 2 == 0 == qs > 0) Xs++;
              else {
                if (1 == Xs) return {
                  start: Fs,
                  end: {
                    from: Ys + Ms,
                    to: Ys + Ms + 1
                  },
                  matched: gs >> 1 == vs >> 1
                };
                Xs--
              }
          }
          qs > 0 && (ds += ss.length)
        }
        return zs.done ? {
          start: Fs,
          matched: !1
        } : null
      }(ss, Ms, qs, bs, gs.type, as, Ys)
    }

    function hM(ss, Ms, qs, Ps, as, Ys, bs) {
      let gs = Ps.parent,
        vs = {
          from: as.from,
          to: as.to
        },
        Fs = 0,
        zs = null === gs || void 0 === gs ? void 0 : gs.cursor();
      if (zs && (qs < 0 ? zs.childBefore(Ps.from) : zs.childAfter(Ps.to)))
        do {
          if (qs < 0 ? zs.to <= Ps.from : zs.from >= Ps.to) {
            if (0 == Fs && Ys.indexOf(zs.type.name) > -1 && zs.from < zs.to) {
              let ss = CM(zs);
              return {
                start: vs,
                end: ss ? {
                  from: ss.from,
                  to: ss.to
                } : void 0,
                matched: !0
              }
            }
            if (yM(zs.type, qs, bs)) Fs++;
            else if (yM(zs.type, -qs, bs)) {
              if (0 == Fs) {
                let ss = CM(zs);
                return {
                  start: vs,
                  end: ss && ss.from < ss.to ? {
                    from: ss.from,
                    to: ss.to
                  } : void 0,
                  matched: !1
                }
              }
              Fs--
            }
          }
        } while (qs < 0 ? zs.prevSibling() : zs.nextSibling());
      return {
        start: vs,
        matched: !1
      }
    }
    const NM = Object.create(null),
      uM = [as.m.none],
      VM = [],
      wM = Object.create(null),
      rM = Object.create(null);
    for (let [sq, Mq] of [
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
      ]) rM[sq] = mM(NM, Mq);

    function jM(ss, Ms) {
      VM.indexOf(ss) > -1 || (VM.push(ss), console.warn(Ms))
    }

    function mM(ss, Ms) {
      let qs = [];
      for (let as of Ms.split(" ")) {
        let Ms = [];
        for (let qs of as.split(".")) {
          let Ps = ss[qs] || gs.i[qs];
          Ps ? "function" == typeof Ps ? Ms.length ? Ms = Ms.map(Ps) : jM(qs, `Modifier ${qs} used at start of tag`) : Ms.length ? jM(qs, `Tag ${qs} used as modifier`) : Ms = Array.isArray(Ps) ? Ps : [Ps] : jM(qs, `Unknown highlighting tag ${qs}`)
        }
        for (let ss of Ms) qs.push(ss)
      }
      if (!qs.length) return 0;
      let Ps = Ms.replace(/ /g, "_"),
        Ys = Ps + " " + qs.map((ss => ss.id)),
        bs = wM[Ys];
      if (bs) return bs.id;
      let vs = wM[Ys] = as.m.define({
        id: uM.length,
        name: Ps,
        props: [(0, gs.g)({
          [Ps]: qs
        })]
      });
      return uM.push(vs), vs.id
    }
    bs.g.RTL, bs.g.LTR
  },
  56138: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Gs,
      f: () => Ws
    });
    var Ps = qs(56091),
      as = qs(56083),
      Ys = qs(56103);
    class bs {
      constructor(ss, Ms, qs) {
        this.from = ss, this.to = Ms, this.diagnostic = qs
      }
    }
    class gs {
      constructor(ss, Ms, qs) {
        this.diagnostics = ss, this.panel = Ms, this.selected = qs
      }
      static init(ss, Ms, qs) {
        let Ys = qs.facet(Us).markerFilter;
        Ys && (ss = Ys(ss, qs));
        let bs = ss.slice().sort(((ss, Ms) => ss.from - Ms.from || ss.to - Ms.to)),
          Fs = new as.B,
          zs = [],
          Xs = 0,
          ds = qs.doc.iter(),
          os = 0,
          Bs = qs.doc.length;
        for (let as = 0;;) {
          let ss, Ms, qs = as == bs.length ? null : bs[as];
          if (!qs && !zs.length) break;
          if (zs.length) ss = Xs, Ms = zs.reduce(((ss, Ms) => Math.min(ss, Ms.to)), qs && qs.from > ss ? qs.from : 1e8);
          else {
            if (ss = qs.from, ss > Bs) break;
            Ms = qs.to, zs.push(qs), as++
          }
          for (; as < bs.length;) {
            let qs = bs[as];
            if (qs.from != ss || !(qs.to > qs.from || qs.to == ss)) {
              Ms = Math.min(qs.from, Ms);
              break
            }
            zs.push(qs), as++, Ms = Math.min(qs.to, Ms)
          }
          Ms = Math.min(Ms, Bs);
          let Ys = !1;
          if (zs.some((qs => qs.from == ss && (qs.to == Ms || Ms == Bs))) && (Ys = ss == Ms, !Ys && Ms - ss < 10)) {
            let qs = ss - (os + ds.value.length);
            qs > 0 && (ds.next(qs), os = ss);
            for (let Ps = ss;;) {
              if (Ps >= Ms) {
                Ys = !0;
                break
              }
              if (!ds.lineBreak && os + ds.value.length > Ps) break;
              Ps = os + ds.value.length, os += ds.value.length, ds.next()
            }
          }
          let gs = xs(zs);
          if (Ys) Fs.add(ss, ss, Ps.e.widget({
            widget: new Ss(gs),
            diagnostics: zs.slice()
          }));
          else {
            let qs = zs.reduce(((ss, Ms) => Ms.markClass ? ss + " " + Ms.markClass : ss), "");
            Fs.add(ss, Ms, Ps.e.mark({
              class: "cm-lintRange cm-lintRange-" + gs + qs,
              diagnostics: zs.slice(),
              inclusiveEnd: zs.some((ss => ss.to > Ms))
            }))
          }
          if (Xs = Ms, Xs == Bs) break;
          for (let Ps = 0; Ps < zs.length; Ps++) zs[Ps].to <= Xs && zs.splice(Ps--, 1)
        }
        let Os = Fs.finish();
        return new gs(Os, Ms, vs(Os))
      }
    }

    function vs(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        Ps = null;
      return ss.between(qs, 1e9, ((ss, qs, as) => {
        let {
          spec: Ys
        } = as;
        if (!(Ms && Ys.diagnostics.indexOf(Ms) < 0))
          if (Ps) {
            if (Ys.diagnostics.indexOf(Ps.diagnostic) < 0) return !1;
            Ps = new bs(Ps.from, qs, Ps.diagnostic)
          } else Ps = new bs(ss, qs, Ms || Ys.diagnostics[0])
      })), Ps
    }

    function Fs(ss, Ms) {
      let qs = Ms.pos,
        Ps = Ms.end || qs,
        as = ss.state.facet(Us).hideOn(ss, qs, Ps);
      if (null != as) return as;
      let Ys = ss.startState.doc.lineAt(Ms.pos);
      return !(!ss.effects.some((ss => ss.is(Xs))) && !ss.changes.touchesRange(Ys.from, Math.max(Ys.to, Ps)))
    }

    function zs(ss, Ms) {
      return ss.field(Bs, !1) ? Ms : Ms.concat(as.M.appendConfig.of(Ls))
    }
    const Xs = as.M.define(),
      ds = as.M.define(),
      os = as.M.define(),
      Bs = as.P.define({
        create: () => new gs(Ps.e.none, null, null),
        update(ss, Ms) {
          if (Ms.docChanged && ss.diagnostics.size) {
            let qs = ss.diagnostics.map(Ms.changes),
              Ps = null,
              as = ss.panel;
            if (ss.selected) {
              let as = Ms.changes.mapPos(ss.selected.from, 1);
              Ps = vs(qs, ss.selected.diagnostic, as) || vs(qs, null, as)
            }!qs.size && as && Ms.state.facet(Us).autoPanel && (as = null), ss = new gs(qs, as, Ps)
          }
          for (let qs of Ms.effects)
            if (qs.is(Xs)) {
              let Ps = Ms.state.facet(Us).autoPanel ? qs.value.length ? Hs.open : null : ss.panel;
              ss = gs.init(qs.value, Ps, Ms.state)
            } else qs.is(ds) ? ss = new gs(ss.diagnostics, qs.value ? Hs.open : null, ss.selected) : qs.is(os) && (ss = new gs(ss.diagnostics, ss.panel, qs.value));
          return ss
        },
        provide: ss => [Ps.ib.from(ss, (ss => ss.panel)), Ps.h.AP.from(ss, (ss => ss.diagnostics))]
      });
    const Os = Ps.e.mark({
      class: "cm-lintRange cm-lintRange-active"
    });

    function is(ss, Ms, qs) {
      let Ps, {
          diagnostics: as
        } = ss.state.field(Bs),
        Ys = -1,
        bs = -1;
      as.between(Ms - (qs < 0 ? 1 : 0), Ms + (qs > 0 ? 1 : 0), ((ss, as, gs) => {
        let {
          spec: vs
        } = gs;
        if (Ms >= ss && Ms <= as && (ss == as || (Ms > ss || qs > 0) && (Ms < as || qs < 0))) return Ps = vs.diagnostics, Ys = ss, bs = as, !1
      }));
      let gs = ss.state.facet(Us).tooltipFilter;
      return Ps && gs && (Ps = gs(Ps, ss.state)), Ps ? {
        pos: Ys,
        end: bs,
        above: ss.state.doc.lineAt(Ys).to < bs,
        create: () => ({
          dom: Ds(ss, Ps)
        })
      } : null
    }

    function Ds(ss, Ms) {
      return (0, Ys.e)("ul", {
        class: "cm-tooltip-lint"
      }, Ms.map((Ms => cs(ss, Ms, !1))))
    }
    const ts = ss => {
        let Ms = ss.state.field(Bs, !1);
        return !(!Ms || !Ms.panel) && (ss.dispatch({
          effects: ds.of(!1)
        }), !0)
      },
      Gs = [{
        key: "Mod-Shift-m",
        run: ss => {
          let Ms = ss.state.field(Bs, !1);
          Ms && Ms.panel || ss.dispatch({
            effects: zs(ss.state, [ds.of(!0)])
          });
          let qs = (0, Ps.w)(ss, Hs.open);
          return qs && qs.dom.querySelector(".cm-panel-lint ul").focus(), !0
        },
        preventDefault: !0
      }, {
        key: "F8",
        run: ss => {
          let Ms = ss.state.field(Bs, !1);
          if (!Ms) return !1;
          let qs = ss.state.selection.main,
            Ps = vs(Ms.diagnostics, null, qs.to + 1);
          return !(!Ps && (Ps = vs(Ms.diagnostics, null, 0), !Ps || Ps.from == qs.from && Ps.to == qs.to)) && (ss.dispatch({
            selection: {
              anchor: Ps.from,
              head: Ps.to
            },
            scrollIntoView: !0
          }), !0)
        }
      }],
      Zs = Ps.n.fromClass(class {
        constructor(ss) {
          this.view = ss, this.timeout = -1, this.set = !0;
          let {
            delay: Ms
          } = ss.state.facet(Us);
          this.lintTime = Date.now() + Ms, this.run = this.run.bind(this), this.timeout = setTimeout(this.run, Ms)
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
              sources: Ms
            } = ss.facet(Us);
            Ms.length && function(ss, Ms, qs) {
              let Ps = [],
                as = -1;
              for (let Ys of ss) Ys.then((qs => {
                Ps.push(qs), clearTimeout(as), Ps.length == ss.length ? Ms(Ps) : as = setTimeout((() => Ms(Ps)), 200)
              }), qs)
            }(Ms.map((ss => Promise.resolve(ss(this.view)))), (Ms => {
              this.view.state.doc == ss.doc && this.view.dispatch(function(ss, Ms) {
                return {
                  effects: zs(ss, [Xs.of(Ms)])
                }
              }(this.view.state, Ms.reduce(((ss, Ms) => ss.concat(Ms)))))
            }), (ss => {
              (0, Ps.U)(this.view.state, ss)
            }))
          }
        }
        update(ss) {
          let Ms = ss.state.facet(Us);
          (ss.docChanged || Ms != ss.startState.facet(Us) || Ms.needsRefresh && Ms.needsRefresh(ss)) && (this.lintTime = Date.now() + Ms.delay, this.set || (this.set = !0, this.timeout = setTimeout(this.run, Ms.delay)))
        }
        force() {
          this.set && (this.lintTime = Date.now(), this.run())
        }
        destroy() {
          clearTimeout(this.timeout)
        }
      });
    const Us = as.q.define({
      combine: ss => ({
        sources: ss.map((ss => ss.source)).filter((ss => null != ss)),
        ...(0, as.bb)(ss.map((ss => ss.config)), {
          delay: 750,
          markerFilter: null,
          tooltipFilter: null,
          needsRefresh: null,
          hideOn: () => null
        }, {
          delay: Math.max,
          markerFilter: Qs,
          tooltipFilter: Qs,
          needsRefresh: (ss, Ms) => ss ? Ms ? qs => ss(qs) || Ms(qs) : ss : Ms,
          hideOn: (ss, Ms) => ss ? Ms ? (qs, Ps, as) => ss(qs, Ps, as) || Ms(qs, Ps, as) : ss : Ms,
          autoPanel: (ss, Ms) => ss || Ms
        })
      })
    });

    function Qs(ss, Ms) {
      return ss ? Ms ? (qs, Ps) => Ms(ss(qs, Ps), Ps) : ss : Ms
    }

    function Ws(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return [Us.of({
        source: ss,
        config: Ms
      }), Zs, Ls]
    }

    function Es(ss) {
      let Ms = [];
      if (ss) ss: for (let {
          name: qs
        }
        of ss) {
        for (let ss = 0; ss < qs.length; ss++) {
          let Ps = qs[ss];
          if (/[a-zA-Z]/.test(Ps) && !Ms.some((ss => ss.toLowerCase() == Ps.toLowerCase()))) {
            Ms.push(Ps);
            continue ss
          }
        }
        Ms.push("")
      }
      return Ms
    }

    function cs(ss, Ms, qs) {
      var Ps;
      let as = qs ? Es(Ms.actions) : [];
      return (0, Ys.e)("li", {
        class: "cm-diagnostic cm-diagnostic-" + Ms.severity
      }, (0, Ys.e)("span", {
        class: "cm-diagnosticText"
      }, Ms.renderMessage ? Ms.renderMessage(ss) : Ms.message), null === (Ps = Ms.actions) || void 0 === Ps ? void 0 : Ps.map(((qs, Ps) => {
        let bs = !1,
          gs = Ps => {
            if (Ps.preventDefault(), bs) return;
            bs = !0;
            let as = vs(ss.state.field(Bs).diagnostics, Ms);
            as && qs.apply(ss, as.from, as.to)
          },
          {
            name: Fs
          } = qs,
          zs = as[Ps] ? Fs.indexOf(as[Ps]) : -1,
          Xs = zs < 0 ? Fs : [Fs.slice(0, zs), (0, Ys.e)("u", Fs.slice(zs, zs + 1)), Fs.slice(zs + 1)],
          ds = qs.markClass ? " " + qs.markClass : "";
        return (0, Ys.e)("button", {
          type: "button",
          class: "cm-diagnosticAction" + ds,
          onclick: gs,
          onmousedown: gs,
          "aria-label": ` Action: ${Fs}${zs<0?"":` (access key "${as[Ps]})"`}.`
        }, Xs)
      })), Ms.source && (0, Ys.e)("div", {
        class: "cm-diagnosticSource"
      }, Ms.source))
    }
    class Ss extends Ps.p {
      constructor(ss) {
        super(), this.sev = ss
      }
      eq(ss) {
        return ss.sev == this.sev
      }
      toDOM() {
        return (0, Ys.e)("span", {
          class: "cm-lintPoint cm-lintPoint-" + this.sev
        })
      }
    }
    class ps {
      constructor(ss, Ms) {
        this.diagnostic = Ms, this.id = "item_" + Math.floor(4294967295 * Math.random()).toString(16), this.dom = cs(ss, Ms, !0), this.dom.id = this.id, this.dom.setAttribute("role", "option")
      }
    }
    class Hs {
      constructor(ss) {
        this.view = ss, this.items = [];
        this.list = (0, Ys.e)("ul", {
          tabIndex: 0,
          role: "listbox",
          "aria-label": this.view.state.phrase("Diagnostics"),
          onkeydown: Ms => {
            if (!(Ms.ctrlKey || Ms.altKey || Ms.metaKey)) {
              if (27 == Ms.keyCode) ts(this.view), this.view.focus();
              else if (38 == Ms.keyCode || 33 == Ms.keyCode) this.moveSelection((this.selectedIndex - 1 + this.items.length) % this.items.length);
              else if (40 == Ms.keyCode || 34 == Ms.keyCode) this.moveSelection((this.selectedIndex + 1) % this.items.length);
              else if (36 == Ms.keyCode) this.moveSelection(0);
              else if (35 == Ms.keyCode) this.moveSelection(this.items.length - 1);
              else if (13 == Ms.keyCode) this.view.focus();
              else {
                if (!(Ms.keyCode >= 65 && Ms.keyCode <= 90 && this.selectedIndex >= 0)) return;
                {
                  let {
                    diagnostic: qs
                  } = this.items[this.selectedIndex], Ps = Es(qs.actions);
                  for (let as = 0; as < Ps.length; as++)
                    if (Ps[as].toUpperCase().charCodeAt(0) == Ms.keyCode) {
                      let Ms = vs(this.view.state.field(Bs).diagnostics, qs);
                      Ms && qs.actions[as].apply(ss, Ms.from, Ms.to)
                    }
                }
              }
              Ms.preventDefault()
            }
          },
          onclick: ss => {
            for (let Ms = 0; Ms < this.items.length; Ms++) this.items[Ms].dom.contains(ss.target) && this.moveSelection(Ms)
          }
        }), this.dom = (0, Ys.e)("div", {
          class: "cm-panel-lint"
        }, this.list, (0, Ys.e)("button", {
          type: "button",
          name: "close",
          "aria-label": this.view.state.phrase("close"),
          onclick: () => ts(this.view)
        }, "\xd7")), this.update()
      }
      get selectedIndex() {
        let ss = this.view.state.field(Bs).selected;
        if (!ss) return -1;
        for (let Ms = 0; Ms < this.items.length; Ms++)
          if (this.items[Ms].diagnostic == ss.diagnostic) return Ms;
        return -1
      }
      update() {
        let {
          diagnostics: ss,
          selected: Ms
        } = this.view.state.field(Bs), qs = 0, Ps = !1, as = null, Ys = new Set;
        for (ss.between(0, this.view.state.doc.length, ((ss, bs, gs) => {
            let {
              spec: vs
            } = gs;
            for (let Fs of vs.diagnostics) {
              if (Ys.has(Fs)) continue;
              Ys.add(Fs);
              let ss, bs = -1;
              for (let Ms = qs; Ms < this.items.length; Ms++)
                if (this.items[Ms].diagnostic == Fs) {
                  bs = Ms;
                  break
                } bs < 0 ? (ss = new ps(this.view, Fs), this.items.splice(qs, 0, ss), Ps = !0) : (ss = this.items[bs], bs > qs && (this.items.splice(qs, bs - qs), Ps = !0)), Ms && ss.diagnostic == Ms.diagnostic ? ss.dom.hasAttribute("aria-selected") || (ss.dom.setAttribute("aria-selected", "true"), as = ss) : ss.dom.hasAttribute("aria-selected") && ss.dom.removeAttribute("aria-selected"), qs++
            }
          })); qs < this.items.length && !(1 == this.items.length && this.items[0].diagnostic.from < 0);) Ps = !0, this.items.pop();
        0 == this.items.length && (this.items.push(new ps(this.view, {
          from: -1,
          to: -1,
          severity: "info",
          message: this.view.state.phrase("No diagnostics")
        })), Ps = !0), as ? (this.list.setAttribute("aria-activedescendant", as.id), this.view.requestMeasure({
          key: this,
          read: () => ({
            sel: as.dom.getBoundingClientRect(),
            panel: this.list.getBoundingClientRect()
          }),
          write: ss => {
            let {
              sel: Ms,
              panel: qs
            } = ss, Ps = qs.height / this.list.offsetHeight;
            Ms.top < qs.top ? this.list.scrollTop -= (qs.top - Ms.top) / Ps : Ms.bottom > qs.bottom && (this.list.scrollTop += (Ms.bottom - qs.bottom) / Ps)
          }
        })) : this.selectedIndex < 0 && this.list.removeAttribute("aria-activedescendant"), Ps && this.sync()
      }
      sync() {
        let ss = this.list.firstChild;

        function Ms() {
          let Ms = ss;
          ss = Ms.nextSibling, Ms.remove()
        }
        for (let qs of this.items)
          if (qs.dom.parentNode == this.list) {
            for (; ss != qs.dom;) Ms();
            ss = qs.dom.nextSibling
          } else this.list.insertBefore(qs.dom, ss);
        for (; ss;) Ms()
      }
      moveSelection(ss) {
        if (this.selectedIndex < 0) return;
        let Ms = vs(this.view.state.field(Bs).diagnostics, this.items[ss].diagnostic);
        Ms && this.view.dispatch({
          selection: {
            anchor: Ms.from,
            head: Ms.to
          },
          scrollIntoView: !0,
          effects: os.of(Ms)
        })
      }
      static open(ss) {
        return new Hs(ss)
      }
    }

    function Ks(ss) {
      return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${arguments.length>1&&void 0!==arguments[1]?arguments[1]:'viewBox="0 0 40 40"'}>${encodeURIComponent(ss)}</svg>')`
    }

    function ns(ss) {
      return Ks(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${ss}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"')
    }
    const Is = Ps.h.baseTheme({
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
        backgroundImage: ns("#d11")
      },
      ".cm-lintRange-warning": {
        backgroundImage: ns("orange")
      },
      ".cm-lintRange-info": {
        backgroundImage: ns("#999")
      },
      ".cm-lintRange-hint": {
        backgroundImage: ns("#66d")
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

    function ks(ss) {
      return "error" == ss ? 4 : "warning" == ss ? 3 : "info" == ss ? 2 : 1
    }

    function xs(ss) {
      let Ms = "hint",
        qs = 1;
      for (let Ps of ss) {
        let ss = ks(Ps.severity);
        ss > qs && (qs = ss, Ms = Ps.severity)
      }
      return Ms
    }
    Ps.l;
    const Ls = [Bs, Ps.h.AP.compute([Bs], (ss => {
      let {
        selected: Ms,
        panel: qs
      } = ss.field(Bs);
      return Ms && qs && Ms.from != Ms.to ? Ps.e.set([Os.range(Ms.from, Ms.to)]) : Ps.e.none
    })), (0, Ps.M)(is, {
      hideOn: Fs
    }), Is]
  },
  56131: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => sM,
      f: () => Ds,
      h: () => MM
    });
    var Ps = qs(56091),
      as = qs(56083),
      Ys = qs(56103);
    const bs = "function" == typeof String.prototype.normalize ? ss => ss.normalize("NFKD") : ss => ss;
    class gs {
      constructor(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ss.length,
          as = arguments.length > 4 ? arguments[4] : void 0,
          Ys = arguments.length > 5 ? arguments[5] : void 0;
        this.test = Ys, this.value = {
          from: 0,
          to: 0
        }, this.done = !1, this.matches = [], this.buffer = "", this.bufferPos = 0, this.iter = ss.iterRange(qs, Ps), this.bufferStart = qs, this.normalize = as ? ss => as(bs(ss)) : bs, this.query = this.normalize(Ms)
      }
      peek() {
        if (this.bufferPos == this.buffer.length) {
          if (this.bufferStart += this.buffer.length, this.iter.next(), this.iter.done) return -1;
          this.bufferPos = 0, this.buffer = this.iter.value
        }
        return (0, as.Z)(this.buffer, this.bufferPos)
      }
      next() {
        for (; this.matches.length;) this.matches.pop();
        return this.nextOverlapping()
      }
      nextOverlapping() {
        for (;;) {
          let ss = this.peek();
          if (ss < 0) return this.done = !0, this;
          let Ms = (0, as.mb)(ss),
            qs = this.bufferStart + this.bufferPos;
          this.bufferPos += (0, as.$)(ss);
          let Ps = this.normalize(Ms);
          if (Ps.length)
            for (let as = 0, Ys = qs;; as++) {
              let ss = Ps.charCodeAt(as),
                bs = this.match(ss, Ys, this.bufferPos + this.bufferStart);
              if (as == Ps.length - 1) {
                if (bs) return this.value = bs, this;
                break
              }
              Ys == qs && as < Ms.length && Ms.charCodeAt(as) == ss && Ys++
            }
        }
      }
      match(ss, Ms, qs) {
        let Ps = null;
        for (let as = 0; as < this.matches.length; as += 2) {
          let Ms = this.matches[as],
            Ys = !1;
          this.query.charCodeAt(Ms) == ss && (Ms == this.query.length - 1 ? Ps = {
            from: this.matches[as + 1],
            to: qs
          } : (this.matches[as]++, Ys = !0)), Ys || (this.matches.splice(as, 2), as -= 2)
        }
        return this.query.charCodeAt(0) == ss && (1 == this.query.length ? Ps = {
          from: Ms,
          to: qs
        } : this.matches.push(1, Ms)), Ps && this.test && !this.test(Ps.from, Ps.to, this.buffer, this.bufferStart) && (Ps = null), Ps
      }
    }
    "undefined" != typeof Symbol && (gs.prototype[Symbol.iterator] = function() {
      return this
    });
    const vs = {
        from: -1,
        to: -1,
        match: /.*/.exec("")
      },
      Fs = "gm" + (null == /x/.unicode ? "" : "u");
    class zs {
      constructor(ss, Ms, qs) {
        let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ss.length;
        if (this.text = ss, this.to = as, this.curLine = "", this.done = !1, this.value = vs, /\\[sWDnr]|\n|\r|\[\^/.test(Ms)) return new os(ss, Ms, qs, Ps, as);
        this.re = new RegExp(Ms, Fs + ((null === qs || void 0 === qs ? void 0 : qs.ignoreCase) ? "i" : "")), this.test = null === qs || void 0 === qs ? void 0 : qs.test, this.iter = ss.iter();
        let Ys = ss.lineAt(Ps);
        this.curLineStart = Ys.from, this.matchPos = Bs(ss, Ps), this.getLine(this.curLineStart)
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
          let Ms = this.matchPos <= this.to && this.re.exec(this.curLine);
          if (Ms) {
            let qs = this.curLineStart + Ms.index,
              Ps = qs + Ms[0].length;
            if (this.matchPos = Bs(this.text, Ps + (qs == Ps ? 1 : 0)), qs == this.curLineStart + this.curLine.length && this.nextLine(), (qs < Ps || qs > this.value.to) && (!this.test || this.test(qs, Ps, Ms))) return this.value = {
              from: qs,
              to: Ps,
              match: Ms
            }, this;
            ss = this.matchPos - this.curLineStart
          } else {
            if (!(this.curLineStart + this.curLine.length < this.to)) return this.done = !0, this;
            this.nextLine(), ss = 0
          }
        }
      }
    }
    const Xs = new WeakMap;
    class ds {
      constructor(ss, Ms) {
        this.from = ss, this.text = Ms
      }
      get to() {
        return this.from + this.text.length
      }
      static get(ss, Ms, qs) {
        let Ps = Xs.get(ss);
        if (!Ps || Ps.from >= qs || Ps.to <= Ms) {
          let Ps = new ds(Ms, ss.sliceString(Ms, qs));
          return Xs.set(ss, Ps), Ps
        }
        if (Ps.from == Ms && Ps.to == qs) return Ps;
        let {
          text: as,
          from: Ys
        } = Ps;
        return Ys > Ms && (as = ss.sliceString(Ms, Ys) + as, Ys = Ms), Ps.to < qs && (as += ss.sliceString(Ps.to, qs)), Xs.set(ss, new ds(Ys, as)), new ds(Ms, as.slice(Ms - Ys, qs - Ys))
      }
    }
    class os {
      constructor(ss, Ms, qs, Ps, as) {
        this.text = ss, this.to = as, this.done = !1, this.value = vs, this.matchPos = Bs(ss, Ps), this.re = new RegExp(Ms, Fs + ((null === qs || void 0 === qs ? void 0 : qs.ignoreCase) ? "i" : "")), this.test = null === qs || void 0 === qs ? void 0 : qs.test, this.flat = ds.get(ss, Ps, this.chunkEnd(Ps + 5e3))
      }
      chunkEnd(ss) {
        return ss >= this.to ? this.to : this.text.lineAt(ss).to
      }
      next() {
        for (;;) {
          let ss = this.re.lastIndex = this.matchPos - this.flat.from,
            Ms = this.re.exec(this.flat.text);
          if (Ms && !Ms[0] && Ms.index == ss && (this.re.lastIndex = ss + 1, Ms = this.re.exec(this.flat.text)), Ms) {
            let ss = this.flat.from + Ms.index,
              qs = ss + Ms[0].length;
            if ((this.flat.to >= this.to || Ms.index + Ms[0].length <= this.flat.text.length - 10) && (!this.test || this.test(ss, qs, Ms))) return this.value = {
              from: ss,
              to: qs,
              match: Ms
            }, this.matchPos = Bs(this.text, qs + (ss == qs ? 1 : 0)), this
          }
          if (this.flat.to == this.to) return this.done = !0, this;
          this.flat = ds.get(this.text, this.flat.from, this.chunkEnd(this.flat.from + 2 * this.flat.text.length))
        }
      }
    }

    function Bs(ss, Ms) {
      if (Ms >= ss.length) return Ms;
      let qs, Ps = ss.lineAt(Ms);
      for (; Ms < Ps.to && (qs = Ps.text.charCodeAt(Ms - Ps.from)) >= 56320 && qs < 57344;) Ms++;
      return Ms
    }
    "undefined" != typeof Symbol && (zs.prototype[Symbol.iterator] = os.prototype[Symbol.iterator] = function() {
      return this
    });
    const Os = {
        highlightWordAroundCursor: !1,
        minSelectionLength: 1,
        maxMatches: 100,
        wholeWords: !1
      },
      is = as.q.define({
        combine: ss => (0, as.bb)(ss, Os, {
          highlightWordAroundCursor: (ss, Ms) => ss || Ms,
          minSelectionLength: Math.min,
          maxMatches: Math.min
        })
      });

    function Ds(ss) {
      let Ms = [Qs, Us];
      return ss && Ms.push(is.of(ss)), Ms
    }
    const ts = Ps.e.mark({
        class: "cm-selectionMatch"
      }),
      Gs = Ps.e.mark({
        class: "cm-selectionMatch cm-selectionMatch-main"
      });

    function Zs(ss, Ms, qs, Ps) {
      return (0 == qs || ss(Ms.sliceDoc(qs - 1, qs)) != as.i.Word) && (Ps == Ms.doc.length || ss(Ms.sliceDoc(Ps, Ps + 1)) != as.i.Word)
    }
    const Us = Ps.n.fromClass(class {
        constructor(ss) {
          this.AP = this.getDeco(ss)
        }
        update(ss) {
          (ss.selectionSet || ss.docChanged || ss.viewportChanged) && (this.AP = this.getDeco(ss.view))
        }
        getDeco(ss) {
          let Ms = ss.state.facet(is),
            {
              state: qs
            } = ss,
            Ys = qs.selection;
          if (Ys.GJ.length > 1) return Ps.e.none;
          let bs, vs = Ys.main,
            Fs = null;
          if (vs.empty) {
            if (!Ms.highlightWordAroundCursor) return Ps.e.none;
            let ss = qs.wordAt(vs.head);
            if (!ss) return Ps.e.none;
            Fs = qs.charCategorizer(vs.head), bs = qs.sliceDoc(ss.from, ss.to)
          } else {
            let ss = vs.to - vs.from;
            if (ss < Ms.minSelectionLength || ss > 200) return Ps.e.none;
            if (Ms.wholeWords) {
              if (bs = qs.sliceDoc(vs.from, vs.to), Fs = qs.charCategorizer(vs.head), !Zs(Fs, qs, vs.from, vs.to) || ! function(ss, Ms, qs, Ps) {
                  return ss(Ms.sliceDoc(qs, qs + 1)) == as.i.Word && ss(Ms.sliceDoc(Ps - 1, Ps)) == as.i.Word
                }(Fs, qs, vs.from, vs.to)) return Ps.e.none
            } else if (bs = qs.sliceDoc(vs.from, vs.to), !bs) return Ps.e.none
          }
          let zs = [];
          for (let as of ss.aPs) {
            let ss = new gs(qs.doc, bs, as.from, as.to);
            for (; !ss.next().done;) {
              let {
                from: as,
                to: Ys
              } = ss.value;
              if ((!Fs || Zs(Fs, qs, as, Ys)) && (vs.empty && as <= vs.from && Ys >= vs.to ? zs.push(Gs.range(as, Ys)) : (as >= vs.to || Ys <= vs.from) && zs.push(ts.range(as, Ys)), zs.length > Ms.maxMatches)) return Ps.e.none
            }
          }
          return Ps.e.set(zs)
        }
      }, {
        AP: ss => ss.AP
      }),
      Qs = Ps.h.baseTheme({
        ".cm-selectionMatch": {
          backgroundColor: "#99ff7780"
        },
        ".cm-searchMatch .cm-selectionMatch": {
          backgroundColor: "transparent"
        }
      });
    const Ws = as.q.define({
      combine: ss => (0, as.bb)(ss, {
        top: !1,
        caseSensitive: !1,
        literal: !1,
        regexp: !1,
        wholeWord: !1,
        createPanel: ss => new qM(ss),
        scrollToMatch: ss => Ps.h.scrollIntoView(ss)
      })
    });
    class Es {
      constructor(ss) {
        this.search = ss.search, this.caseSensitive = !!ss.caseSensitive, this.literal = !!ss.literal, this.regexp = !!ss.regexp, this.replace = ss.replace || "", this.valid = !!this.search && (!this.regexp || function(ss) {
          try {
            return new RegExp(ss, Fs), !0
          } catch (Ms) {
            return !1
          }
        }(this.search)), this.unquoted = this.unquote(this.search), this.wholeWord = !!ss.wholeWord, this.test = ss.test
      }
      unquote(ss) {
        return this.literal ? ss : ss.replace(/\\([nrt\\])/g, ((ss, Ms) => "n" == Ms ? "\n" : "r" == Ms ? "\r" : "t" == Ms ? "\t" : "\\"))
      }
      eq(ss) {
        return this.search == ss.search && this.replace == ss.replace && this.caseSensitive == ss.caseSensitive && this.regexp == ss.regexp && this.wholeWord == ss.wholeWord && this.test == ss.test
      }
      create() {
        return this.regexp ? new Is(this) : new ps(this)
      }
      getCursor(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          qs = arguments.length > 2 ? arguments[2] : void 0,
          Ps = ss.doc ? ss : as.o.create({
            doc: ss
          });
        return null == qs && (qs = Ps.doc.length), this.regexp ? Hs(this, Ps, Ms, qs) : Ss(this, Ps, Ms, qs)
      }
    }
    class cs {
      constructor(ss) {
        this.spec = ss
      }
    }

    function Ss(ss, Ms, qs, Ps) {
      let Ys;
      var bs, vs;
      return ss.wholeWord && (bs = Ms.doc, vs = Ms.charCategorizer(Ms.selection.main.head), Ys = (ss, Ms, qs, Ps) => ((Ps > ss || Ps + qs.length < Ms) && (Ps = Math.max(0, ss - 2), qs = bs.sliceString(Ps, Math.min(bs.length, Ms + 2))), (vs(Ks(qs, ss - Ps)) != as.i.Word || vs(ns(qs, ss - Ps)) != as.i.Word) && (vs(ns(qs, Ms - Ps)) != as.i.Word || vs(Ks(qs, Ms - Ps)) != as.i.Word))), ss.test && (Ys = function(ss, Ms, qs) {
        return (Ps, as, Ys, bs) => {
          if (qs && !qs(Ps, as, Ys, bs)) return !1;
          let gs = Ps >= bs && as <= bs + Ys.length ? Ys.slice(Ps - bs, as - bs) : Ms.doc.sliceString(Ps, as);
          return ss(gs, Ms, Ps, as)
        }
      }(ss.test, Ms, Ys)), new gs(Ms.doc, ss.unquoted, qs, Ps, ss.caseSensitive ? void 0 : ss => ss.toLowerCase(), Ys)
    }
    class ps extends cs {
      constructor(ss) {
        super(ss)
      }
      nextMatch(ss, Ms, qs) {
        let Ps = Ss(this.spec, ss, qs, ss.doc.length).nextOverlapping();
        if (Ps.done) {
          let qs = Math.min(ss.doc.length, Ms + this.spec.unquoted.length);
          Ps = Ss(this.spec, ss, 0, qs).nextOverlapping()
        }
        return Ps.done || Ps.value.from == Ms && Ps.value.to == qs ? null : Ps.value
      }
      prevMatchInRange(ss, Ms, qs) {
        for (let Ps = qs;;) {
          let qs = Math.max(Ms, Ps - 1e4 - this.spec.unquoted.length),
            as = Ss(this.spec, ss, qs, Ps),
            Ys = null;
          for (; !as.nextOverlapping().done;) Ys = as.value;
          if (Ys) return Ys;
          if (qs == Ms) return null;
          Ps -= 1e4
        }
      }
      prevMatch(ss, Ms, qs) {
        let Ps = this.prevMatchInRange(ss, 0, Ms);
        return Ps || (Ps = this.prevMatchInRange(ss, Math.max(0, qs - this.spec.unquoted.length), ss.doc.length)), !Ps || Ps.from == Ms && Ps.to == qs ? null : Ps
      }
      getReplacement(ss) {
        return this.spec.unquote(this.spec.replace)
      }
      matchAll(ss, Ms) {
        let qs = Ss(this.spec, ss, 0, ss.doc.length),
          Ps = [];
        for (; !qs.next().done;) {
          if (Ps.length >= Ms) return null;
          Ps.push(qs.value)
        }
        return Ps
      }
      highlight(ss, Ms, qs, Ps) {
        let as = Ss(this.spec, ss, Math.max(0, Ms - this.spec.unquoted.length), Math.min(qs + this.spec.unquoted.length, ss.doc.length));
        for (; !as.next().done;) Ps(as.value.from, as.value.to)
      }
    }

    function Hs(ss, Ms, qs, Ps) {
      let Ys;
      var bs;
      return ss.wholeWord && (bs = Ms.charCategorizer(Ms.selection.main.head), Ys = (ss, Ms, qs) => !qs[0].length || (bs(Ks(qs.input, qs.index)) != as.i.Word || bs(ns(qs.input, qs.index)) != as.i.Word) && (bs(ns(qs.input, qs.index + qs[0].length)) != as.i.Word || bs(Ks(qs.input, qs.index + qs[0].length)) != as.i.Word)), ss.test && (Ys = function(ss, Ms, qs) {
        return (Ps, as, Ys) => (!qs || qs(Ps, as, Ys)) && ss(Ys[0], Ms, Ps, as)
      }(ss.test, Ms, Ys)), new zs(Ms.doc, ss.search, {
        ignoreCase: !ss.caseSensitive,
        test: Ys
      }, qs, Ps)
    }

    function Ks(ss, Ms) {
      return ss.slice((0, as.ib)(ss, Ms, !1), Ms)
    }

    function ns(ss, Ms) {
      return ss.slice(Ms, (0, as.ib)(ss, Ms))
    }
    class Is extends cs {
      nextMatch(ss, Ms, qs) {
        let Ps = Hs(this.spec, ss, qs, ss.doc.length).next();
        return Ps.done && (Ps = Hs(this.spec, ss, 0, Ms).next()), Ps.done ? null : Ps.value
      }
      prevMatchInRange(ss, Ms, qs) {
        for (let Ps = 1;; Ps++) {
          let as = Math.max(Ms, qs - 1e4 * Ps),
            Ys = Hs(this.spec, ss, as, qs),
            bs = null;
          for (; !Ys.next().done;) bs = Ys.value;
          if (bs && (as == Ms || bs.from > as + 10)) return bs;
          if (as == Ms) return null
        }
      }
      prevMatch(ss, Ms, qs) {
        return this.prevMatchInRange(ss, 0, Ms) || this.prevMatchInRange(ss, qs, ss.doc.length)
      }
      getReplacement(ss) {
        return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g, ((Ms, qs) => {
          if ("&" == qs) return ss.match[0];
          if ("$" == qs) return "$";
          for (let Ps = qs.length; Ps > 0; Ps--) {
            let Ms = +qs.slice(0, Ps);
            if (Ms > 0 && Ms < ss.match.length) return ss.match[Ms] + qs.slice(Ps)
          }
          return Ms
        }))
      }
      matchAll(ss, Ms) {
        let qs = Hs(this.spec, ss, 0, ss.doc.length),
          Ps = [];
        for (; !qs.next().done;) {
          if (Ps.length >= Ms) return null;
          Ps.push(qs.value)
        }
        return Ps
      }
      highlight(ss, Ms, qs, Ps) {
        let as = Hs(this.spec, ss, Math.max(0, Ms - 250), Math.min(qs + 250, ss.doc.length));
        for (; !as.next().done;) Ps(as.value.from, as.value.to)
      }
    }
    const ks = as.M.define(),
      xs = as.M.define(),
      Ls = as.P.define({
        create: ss => new Ts(Vs(ss).create(), null),
        update(ss, Ms) {
          for (let qs of Ms.effects) qs.is(ks) ? ss = new Ts(qs.value.create(), ss.panel) : qs.is(xs) && (ss = new Ts(ss.query, qs.value ? us : null));
          return ss
        },
        provide: ss => Ps.ib.from(ss, (ss => ss.panel))
      });
    class Ts {
      constructor(ss, Ms) {
        this.query = ss, this.panel = Ms
      }
    }
    const ls = Ps.e.mark({
        class: "cm-searchMatch"
      }),
      As = Ps.e.mark({
        class: "cm-searchMatch cm-searchMatch-selected"
      }),
      fs = Ps.n.fromClass(class {
        constructor(ss) {
          this.view = ss, this.AP = this.highlight(ss.state.field(Ls))
        }
        update(ss) {
          let Ms = ss.state.field(Ls);
          (Ms != ss.startState.field(Ls) || ss.docChanged || ss.selectionSet || ss.viewportChanged) && (this.AP = this.highlight(Ms))
        }
        highlight(ss) {
          let {
            query: Ms,
            panel: qs
          } = ss;
          if (!qs || !Ms.spec.valid) return Ps.e.none;
          let {
            view: Ys
          } = this, bs = new as.B;
          for (let Ps = 0, as = Ys.aPs, gs = as.length; Ps < gs; Ps++) {
            let {
              from: ss,
              to: qs
            } = as[Ps];
            for (; Ps < gs - 1 && qs > as[Ps + 1].from - 500;) qs = as[++Ps].to;
            Ms.highlight(Ys.state, ss, qs, ((ss, Ms) => {
              let qs = Ys.state.selection.GJ.some((qs => qs.from == ss && qs.to == Ms));
              bs.add(ss, Ms, qs ? As : ls)
            }))
          }
          return bs.finish()
        }
      }, {
        AP: ss => ss.AP
      });

    function Rs(ss) {
      return Ms => {
        let qs = Ms.state.field(Ls, !1);
        return qs && qs.query.spec.valid ? ss(Ms, qs) : ms(Ms)
      }
    }
    const ys = Rs(((ss, Ms) => {
        let {
          query: qs
        } = Ms, {
          to: Ps
        } = ss.state.selection.main, Ys = qs.nextMatch(ss.state, Ps, Ps);
        if (!Ys) return !1;
        let bs = as.k.single(Ys.from, Ys.to),
          gs = ss.state.facet(Ws);
        return ss.dispatch({
          selection: bs,
          effects: [bM(ss, Ys), gs.scrollToMatch(bs.main, ss)],
          userEvent: "select.search"
        }), rs(ss), !0
      })),
      Cs = Rs(((ss, Ms) => {
        let {
          query: qs
        } = Ms, {
          state: Ps
        } = ss, {
          from: Ys
        } = Ps.selection.main, bs = qs.prevMatch(Ps, Ys, Ys);
        if (!bs) return !1;
        let gs = as.k.single(bs.from, bs.to),
          vs = ss.state.facet(Ws);
        return ss.dispatch({
          selection: gs,
          effects: [bM(ss, bs), vs.scrollToMatch(gs.main, ss)],
          userEvent: "select.search"
        }), rs(ss), !0
      })),
      es = Rs(((ss, Ms) => {
        let {
          query: qs
        } = Ms, Ps = qs.matchAll(ss.state, 1e3);
        return !(!Ps || !Ps.length) && (ss.dispatch({
          selection: as.k.create(Ps.map((ss => as.k.range(ss.from, ss.to)))),
          userEvent: "select.search.matches"
        }), !0)
      })),
      hs = Rs(((ss, Ms) => {
        let {
          query: qs
        } = Ms, {
          state: Ys
        } = ss, {
          from: bs,
          to: gs
        } = Ys.selection.main;
        if (Ys.readOnly) return !1;
        let vs = qs.nextMatch(Ys, bs, bs);
        if (!vs) return !1;
        let Fs, zs, Xs = vs,
          ds = [],
          os = [];
        Xs.from == bs && Xs.to == gs && (zs = Ys.toText(qs.getReplacement(Xs)), ds.push({
          from: Xs.from,
          to: Xs.to,
          insert: zs
        }), Xs = qs.nextMatch(Ys, Xs.from, Xs.to), os.push(Ps.h.announce.of(Ys.phrase("replaced match on line $", Ys.doc.lineAt(bs).number) + ".")));
        let Bs = ss.state.changes(ds);
        return Xs && (Fs = as.k.single(Xs.from, Xs.to).map(Bs), os.push(bM(ss, Xs)), os.push(Ys.facet(Ws).scrollToMatch(Fs.main, ss))), ss.dispatch({
          changes: Bs,
          selection: Fs,
          effects: os,
          userEvent: "input.replace"
        }), !0
      })),
      Ns = Rs(((ss, Ms) => {
        let {
          query: qs
        } = Ms;
        if (ss.state.readOnly) return !1;
        let as = qs.matchAll(ss.state, 1e9).map((ss => {
          let {
            from: Ms,
            to: Ps
          } = ss;
          return {
            from: Ms,
            to: Ps,
            insert: qs.getReplacement(ss)
          }
        }));
        if (!as.length) return !1;
        let Ys = ss.state.phrase("replaced $ matches", as.length) + ".";
        return ss.dispatch({
          changes: as,
          effects: Ps.h.announce.of(Ys),
          userEvent: "input.replace.all"
        }), !0
      }));

    function us(ss) {
      return ss.state.facet(Ws).createPanel(ss)
    }

    function Vs(ss, Ms) {
      var qs, Ps, as, Ys, bs;
      let gs = ss.selection.main,
        vs = gs.empty || gs.to > gs.from + 100 ? "" : ss.sliceDoc(gs.from, gs.to);
      if (Ms && !vs) return Ms;
      let Fs = ss.facet(Ws);
      return new Es({
        search: (null !== (qs = null === Ms || void 0 === Ms ? void 0 : Ms.literal) && void 0 !== qs ? qs : Fs.literal) ? vs : vs.replace(/\n/g, "\\n"),
        caseSensitive: null !== (Ps = null === Ms || void 0 === Ms ? void 0 : Ms.caseSensitive) && void 0 !== Ps ? Ps : Fs.caseSensitive,
        literal: null !== (as = null === Ms || void 0 === Ms ? void 0 : Ms.literal) && void 0 !== as ? as : Fs.literal,
        regexp: null !== (Ys = null === Ms || void 0 === Ms ? void 0 : Ms.regexp) && void 0 !== Ys ? Ys : Fs.regexp,
        wholeWord: null !== (bs = null === Ms || void 0 === Ms ? void 0 : Ms.wholeWord) && void 0 !== bs ? bs : Fs.wholeWord
      })
    }

    function ws(ss) {
      let Ms = (0, Ps.w)(ss, us);
      return Ms && Ms.dom.querySelector("[main-field]")
    }

    function rs(ss) {
      let Ms = ws(ss);
      Ms && Ms == ss.root.activeElement && Ms.select()
    }
    const ms = ss => {
        let Ms = ss.state.field(Ls, !1);
        if (Ms && Ms.panel) {
          let qs = ws(ss);
          if (qs && qs != ss.root.activeElement) {
            let Ps = Vs(ss.state, Ms.query.spec);
            Ps.valid && ss.dispatch({
              effects: ks.of(Ps)
            }), qs.focus(), qs.select()
          }
        } else ss.dispatch({
          effects: [xs.of(!0), Ms ? ks.of(Vs(ss.state, Ms.query.spec)) : as.M.appendConfig.of(vM)]
        });
        return !0
      },
      sM = ss => {
        let Ms = ss.state.field(Ls, !1);
        if (!Ms || !Ms.panel) return !1;
        let qs = (0, Ps.w)(ss, us);
        return qs && qs.dom.contains(ss.root.activeElement) && ss.focus(), ss.dispatch({
          effects: xs.of(!1)
        }), !0
      },
      MM = [{
        key: "Mod-f",
        run: ms,
        scope: "editor search-panel"
      }, {
        key: "F3",
        run: ys,
        shift: Cs,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Mod-g",
        run: ys,
        shift: Cs,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Escape",
        run: sM,
        scope: "editor search-panel"
      }, {
        key: "Mod-Shift-l",
        run: ss => {
          let {
            state: Ms,
            dispatch: qs
          } = ss, Ps = Ms.selection;
          if (Ps.GJ.length > 1 || Ps.main.empty) return !1;
          let {
            from: Ys,
            to: bs
          } = Ps.main, vs = [], Fs = 0;
          for (let zs = new gs(Ms.doc, Ms.sliceDoc(Ys, bs)); !zs.next().done;) {
            if (vs.length > 1e3) return !1;
            zs.value.from == Ys && (Fs = vs.length), vs.push(as.k.range(zs.value.from, zs.value.to))
          }
          return qs(Ms.update({
            selection: as.k.create(vs, Fs),
            userEvent: "select.search.matches"
          })), !0
        }
      }, {
        key: "Mod-Alt-g",
        run: ss => {
          let {
            state: Ms
          } = ss, qs = String(Ms.doc.lineAt(ss.state.selection.main.head).number), {
            close: Ys,
            result: bs
          } = (0, Ps.fb)(ss, {
            label: Ms.phrase("Go to line"),
            input: {
              type: "text",
              name: "line",
              value: qs
            },
            focus: !0,
            submitLabel: Ms.phrase("go")
          });
          return bs.then((qs => {
            let bs = qs && /^([+-])?(\d+)?(:\d+)?(%)?$/.exec(qs.elements.line.value);
            if (!bs) return void ss.dispatch({
              effects: Ys
            });
            let gs = Ms.doc.lineAt(Ms.selection.main.head),
              [, vs, Fs, zs, Xs] = bs,
              ds = zs ? +zs.slice(1) : 0,
              os = Fs ? +Fs : gs.number;
            if (Fs && Xs) {
              let ss = os / 100;
              vs && (ss = ss * ("-" == vs ? -1 : 1) + gs.number / Ms.doc.lines), os = Math.round(Ms.doc.lines * ss)
            } else Fs && vs && (os = os * ("-" == vs ? -1 : 1) + gs.number);
            let Bs = Ms.doc.line(Math.max(1, Math.min(Ms.doc.lines, os))),
              Os = as.k.cursor(Bs.from + Math.max(0, Math.min(ds, Bs.length)));
            ss.dispatch({
              effects: [Ys, Ps.h.scrollIntoView(Os.from, {
                y: "center"
              })],
              selection: Os
            })
          })), !0
        }
      }, {
        key: "Mod-d",
        run: ss => {
          let {
            state: Ms,
            dispatch: qs
          } = ss, {
            GJ: Ys
          } = Ms.selection;
          if (Ys.some((ss => ss.from === ss.to))) return (ss => {
            let {
              state: Ms,
              dispatch: qs
            } = ss, {
              selection: Ps
            } = Ms, Ys = as.k.create(Ps.GJ.map((ss => Ms.wordAt(ss.head) || as.k.cursor(ss.head))), Ps.mainIndex);
            return !Ys.eq(Ps) && (qs(Ms.update({
              selection: Ys
            })), !0)
          })({
            state: Ms,
            dispatch: qs
          });
          let bs = Ms.sliceDoc(Ys[0].from, Ys[0].to);
          if (Ms.selection.GJ.some((ss => Ms.sliceDoc(ss.from, ss.to) != bs))) return !1;
          let vs = function(ss, Ms) {
            let {
              main: qs,
              GJ: Ps
            } = ss.selection, as = ss.wordAt(qs.head), Ys = as && as.from == qs.from && as.to == qs.to;
            for (let bs = !1, vs = new gs(ss.doc, Ms, Ps[Ps.length - 1].to);;) {
              if (vs.next(), !vs.done) {
                if (bs && Ps.some((ss => ss.from == vs.value.from))) continue;
                if (Ys) {
                  let Ms = ss.wordAt(vs.value.from);
                  if (!Ms || Ms.from != vs.value.from || Ms.to != vs.value.to) continue
                }
                return vs.value
              }
              if (bs) return null;
              vs = new gs(ss.doc, Ms, 0, Math.max(0, Ps[Ps.length - 1].from - 1)), bs = !0
            }
          }(Ms, bs);
          return !!vs && (qs(Ms.update({
            selection: Ms.selection.addRange(as.k.range(vs.from, vs.to), !1),
            effects: Ps.h.scrollIntoView(vs.to)
          })), !0)
        },
        preventDefault: !0
      }];
    class qM {
      constructor(ss) {
        this.view = ss;
        let Ms = this.query = ss.state.field(Ls).query.spec;

        function qs(ss, Ms, qs) {
          return (0, Ys.e)("button", {
            class: "cm-button",
            name: ss,
            onclick: Ms,
            type: "button"
          }, qs)
        }
        this.commit = this.commit.bind(this), this.searchField = (0, Ys.e)("input", {
          value: Ms.search,
          placeholder: PM(ss, "Find"),
          "aria-label": PM(ss, "Find"),
          class: "cm-textfield",
          name: "search",
          form: "",
          "main-field": "true",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.replaceField = (0, Ys.e)("input", {
          value: Ms.replace,
          placeholder: PM(ss, "Replace"),
          "aria-label": PM(ss, "Replace"),
          class: "cm-textfield",
          name: "replace",
          form: "",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.caseField = (0, Ys.e)("input", {
          type: "checkbox",
          name: "case",
          form: "",
          checked: Ms.caseSensitive,
          onchange: this.commit
        }), this.reField = (0, Ys.e)("input", {
          type: "checkbox",
          name: "re",
          form: "",
          checked: Ms.regexp,
          onchange: this.commit
        }), this.wordField = (0, Ys.e)("input", {
          type: "checkbox",
          name: "word",
          form: "",
          checked: Ms.wholeWord,
          onchange: this.commit
        }), this.dom = (0, Ys.e)("div", {
          onkeydown: ss => this.keydown(ss),
          class: "cm-search"
        }, [this.searchField, qs("next", (() => ys(ss)), [PM(ss, "next")]), qs("prev", (() => Cs(ss)), [PM(ss, "previous")]), qs("select", (() => es(ss)), [PM(ss, "all")]), (0, Ys.e)("label", null, [this.caseField, PM(ss, "match case")]), (0, Ys.e)("label", null, [this.reField, PM(ss, "regexp")]), (0, Ys.e)("label", null, [this.wordField, PM(ss, "by word")]), ...ss.state.readOnly ? [] : [(0, Ys.e)("br"), this.replaceField, qs("replace", (() => hs(ss)), [PM(ss, "replace")]), qs("replaceAll", (() => Ns(ss)), [PM(ss, "replace all")])], (0, Ys.e)("button", {
          name: "close",
          onclick: () => sM(ss),
          "aria-label": PM(ss, "close"),
          type: "button"
        }, ["\xd7"])])
      }
      commit() {
        let ss = new Es({
          search: this.searchField.value,
          caseSensitive: this.caseField.checked,
          regexp: this.reField.checked,
          wholeWord: this.wordField.checked,
          replace: this.replaceField.value
        });
        ss.eq(this.query) || (this.query = ss, this.view.dispatch({
          effects: ks.of(ss)
        }))
      }
      keydown(ss) {
        (0, Ps.bb)(this.view, ss, "search-panel") ? ss.preventDefault(): 13 == ss.keyCode && ss.target == this.searchField ? (ss.preventDefault(), (ss.shiftKey ? Cs : ys)(this.view)) : 13 == ss.keyCode && ss.target == this.replaceField && (ss.preventDefault(), hs(this.view))
      }
      update(ss) {
        for (let Ms of ss.transactions)
          for (let ss of Ms.effects) ss.is(ks) && !ss.value.eq(this.query) && this.setQuery(ss.value)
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
        return this.view.state.facet(Ws).top
      }
    }

    function PM(ss, Ms) {
      return ss.state.phrase(Ms)
    }
    const aM = 30,
      YM = /[\s\.,:;?!]/;

    function bM(ss, Ms) {
      let {
        from: qs,
        to: as
      } = Ms, Ys = ss.state.doc.lineAt(qs), bs = ss.state.doc.lineAt(as).to, gs = Math.max(Ys.from, qs - aM), vs = Math.min(bs, as + aM), Fs = ss.state.sliceDoc(gs, vs);
      if (gs != Ys.from)
        for (let Ps = 0; Ps < aM; Ps++)
          if (!YM.test(Fs[Ps + 1]) && YM.test(Fs[Ps])) {
            Fs = Fs.slice(Ps);
            break
          } if (vs != bs)
        for (let Ps = Fs.length - 1; Ps > Fs.length - aM; Ps--)
          if (!YM.test(Fs[Ps - 1]) && YM.test(Fs[Ps])) {
            Fs = Fs.slice(0, Ps);
            break
          } return Ps.h.announce.of(`${ss.state.phrase("current match")}. ${Fs} ${ss.state.phrase("on line")} ${Ys.number}.`)
    }
    const gM = Ps.h.baseTheme({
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
      vM = [Ls, as.x.low(fs), gM]
  },
  56091: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Is,
      g: () => XM,
      h: () => Sa,
      l: () => gb,
      n: () => jM,
      p: () => Ks,
      r: () => KY,
      s: () => ja,
      v: () => gY,
      w: () => jY,
      y: () => VY,
      z: () => db,
      G: () => tY,
      C: () => nb,
      K: () => OY,
      M: () => uY,
      O: () => La,
      Q: () => Sb,
      U: () => uM,
      X: () => QY,
      Z: () => SY,
      bb: () => Aa,
      fb: () => Pb,
      ib: () => qb,
      mb: () => RY
    });
    for (var Ps = qs(56083), as = qs(56097), Ys = {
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
      }, bs = {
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
      }, gs = "undefined" != typeof navigator && /Mac/.test(navigator.platform), vs = "undefined" != typeof navigator && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent), Fs = 0; Fs < 10; Fs++) Ys[48 + Fs] = Ys[96 + Fs] = String(Fs);
    for (Fs = 1; Fs <= 24; Fs++) Ys[Fs + 111] = "F" + Fs;
    for (Fs = 65; Fs <= 90; Fs++) Ys[Fs] = String.fromCharCode(Fs + 32), bs[Fs] = String.fromCharCode(Fs);
    for (var zs in Ys) bs.hasOwnProperty(zs) || (bs[zs] = Ys[zs]);
    var Xs = qs(56103);
    let ds = "undefined" != typeof navigator ? navigator : {
        userAgent: "",
        vendor: "",
        platform: ""
      },
      os = "undefined" != typeof document ? document : {
        documentElement: {
          style: {}
        }
      };
    const Bs = /Edge\/(\d+)/.exec(ds.userAgent),
      Os = /MSIE \d/.test(ds.userAgent),
      is = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(ds.userAgent),
      Ds = !!(Os || is || Bs),
      ts = !Ds && /gecko\/(\d+)/i.test(ds.userAgent),
      Gs = !Ds && /Chrome\/(\d+)/.exec(ds.userAgent),
      Zs = "webkitFontSmoothing" in os.documentElement.style,
      Us = !Ds && /Apple Computer/.test(ds.vendor),
      Qs = Us && (/Mobile\/\w+/.test(ds.userAgent) || ds.maxTouchPoints > 2);
    var Ws = {
      mac: Qs || /Mac/.test(ds.platform),
      windows: /Win/.test(ds.platform),
      linux: /Linux|X11/.test(ds.platform),
      ie: Ds,
      ie_version: Os ? os.documentMode || 6 : is ? +is[1] : Bs ? +Bs[1] : 0,
      gecko: ts,
      gecko_version: ts ? +(/Firefox\/(\d+)/.exec(ds.userAgent) || [0, 0])[1] : 0,
      chrome: !!Gs,
      chrome_version: Gs ? +Gs[1] : 0,
      ios: Qs,
      android: /Android\b/.test(ds.userAgent),
      webkit: Zs,
      webkit_version: Zs ? +(/\bAppleWebKit\/(\d+)/.exec(ds.userAgent) || [0, 0])[1] : 0,
      safari: Us,
      safari_version: Us ? +(/\bVersion\/(\d+(\.\d+)?)/.exec(ds.userAgent) || [0, 0])[1] : 0,
      tabSize: null != os.documentElement.style.tabSize ? "tab-size" : "-moz-tab-size"
    };

    function Es(ss, Ms) {
      for (let qs in ss) "class" == qs && Ms.class ? Ms.class += " " + ss.class : "style" == qs && Ms.style ? Ms.style += ";" + ss.style : Ms[qs] = ss[qs];
      return Ms
    }
    const cs = Object.create(null);

    function Ss(ss, Ms, qs) {
      if (ss == Ms) return !0;
      ss || (ss = cs), Ms || (Ms = cs);
      let Ps = Object.keys(ss),
        as = Object.keys(Ms);
      if (Ps.length - (qs && Ps.indexOf(qs) > -1 ? 1 : 0) != as.length - (qs && as.indexOf(qs) > -1 ? 1 : 0)) return !1;
      for (let Ys of Ps)
        if (Ys != qs && (-1 == as.indexOf(Ys) || ss[Ys] !== Ms[Ys])) return !1;
      return !0
    }

    function ps(ss, Ms, qs) {
      let Ps = !1;
      if (Ms)
        for (let as in Ms) qs && as in qs || (Ps = !0, "style" == as ? ss.style.cssText = "" : ss.removeAttribute(as));
      if (qs)
        for (let as in qs) Ms && Ms[as] == qs[as] || (Ps = !0, "style" == as ? ss.style.cssText = qs[as] : ss.setAttribute(as, qs[as]));
      return Ps
    }

    function Hs(ss) {
      let Ms = Object.create(null);
      for (let qs = 0; qs < ss.attributes.length; qs++) {
        let Ps = ss.attributes[qs];
        Ms[Ps.name] = Ps.value
      }
      return Ms
    }
    class Ks {
      eq(ss) {
        return !1
      }
      updateDOM(ss, Ms, qs) {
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
      coordsAt(ss, Ms, qs) {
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
    var ns = function(ss) {
      return ss[ss.Text = 0] = "Text", ss[ss.WidgetBefore = 1] = "WidgetBefore", ss[ss.WidgetAfter = 2] = "WidgetAfter", ss[ss.WidgetRange = 3] = "WidgetRange", ss
    }(ns || (ns = {}));
    class Is extends Ps.J {
      constructor(ss, Ms, qs, Ps) {
        super(), this.startSide = ss, this.endSide = Ms, this.widget = qs, this.spec = Ps
      }
      get heightRelevant() {
        return !1
      }
      static mark(ss) {
        return new ks(ss)
      }
      static widget(ss) {
        let Ms = Math.max(-1e4, Math.min(1e4, ss.side || 0)),
          qs = !!ss.block;
        return Ms += qs && !ss.inlineOrder ? Ms > 0 ? 3e8 : -4e8 : Ms > 0 ? 1e8 : -1e8, new Ls(ss, Ms, Ms, qs, ss.widget || null, !1)
      }
      static replace(ss) {
        let Ms, qs, Ps = !!ss.block;
        if (ss.isBlockGap) Ms = -5e8, qs = 4e8;
        else {
          let {
            start: as,
            end: Ys
          } = Ts(ss, Ps);
          Ms = (as ? Ps ? -3e8 : -1 : 5e8) - 1, qs = 1 + (Ys ? Ps ? 2e8 : 1 : -6e8)
        }
        return new Ls(ss, Ms, qs, Ps, ss.widget || null, !0)
      }
      static line(ss) {
        return new xs(ss)
      }
      static set(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return Ps.F.of(ss, Ms)
      }
      hasHeight() {
        return !!this.widget && this.widget.estimatedHeight > -1
      }
    }
    Is.none = Ps.F.empty;
    class ks extends Is {
      constructor(ss) {
        let {
          start: Ms,
          end: qs
        } = Ts(ss);
        super(Ms ? -1 : 5e8, qs ? 1 : -6e8, null, ss), this.tagName = ss.tagName || "span", this.attrs = ss.class && ss.attributes ? Es(ss.attributes, {
          class: ss.class
        }) : ss.class ? {
          class: ss.class
        } : ss.attributes || cs
      }
      eq(ss) {
        return this == ss || ss instanceof ks && this.tagName == ss.tagName && Ss(this.attrs, ss.attrs)
      }
      range(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss;
        if (ss >= Ms) throw new RangeError("Mark decorations may not be empty");
        return super.range(ss, Ms)
      }
    }
    ks.prototype.point = !1;
    class xs extends Is {
      constructor(ss) {
        super(-2e8, -2e8, null, ss)
      }
      eq(ss) {
        return ss instanceof xs && this.spec.class == ss.spec.class && Ss(this.spec.attributes, ss.spec.attributes)
      }
      range(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss;
        if (Ms != ss) throw new RangeError("Line decoration ranges must be zero-length");
        return super.range(ss, Ms)
      }
    }
    xs.prototype.mapMode = Ps.u.TrackBefore, xs.prototype.point = !0;
    class Ls extends Is {
      constructor(ss, Ms, qs, as, Ys, bs) {
        super(Ms, qs, Ys, ss), this.block = as, this.isReplace = bs, this.mapMode = as ? Ms <= 0 ? Ps.u.TrackBefore : Ps.u.TrackAfter : Ps.u.TrackDel
      }
      get type() {
        return this.startSide != this.endSide ? ns.WidgetRange : this.startSide <= 0 ? ns.WidgetBefore : ns.WidgetAfter
      }
      get heightRelevant() {
        return this.block || !!this.widget && (this.widget.estimatedHeight >= 5 || this.widget.lineBreaks > 0)
      }
      eq(ss) {
        return ss instanceof Ls && (Ms = this.widget, qs = ss.widget, Ms == qs || !!(Ms && qs && Ms.compare(qs))) && this.block == ss.block && this.startSide == ss.startSide && this.endSide == ss.endSide;
        var Ms, qs
      }
      range(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss;
        if (this.isReplace && (ss > Ms || ss == Ms && this.startSide > 0 && this.endSide <= 0)) throw new RangeError("Invalid range for replacement decoration");
        if (!this.isReplace && Ms != ss) throw new RangeError("Widget decorations can only have zero-length ranges");
        return super.range(ss, Ms)
      }
    }

    function Ts(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        {
          inclusiveStart: qs,
          inclusiveEnd: Ps
        } = ss;
      return null == qs && (qs = ss.inclusive), null == Ps && (Ps = ss.inclusive), {
        start: null !== qs && void 0 !== qs ? qs : Ms,
        end: null !== Ps && void 0 !== Ps ? Ps : Ms
      }
    }

    function ls(ss, Ms, qs) {
      let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        as = qs.length - 1;
      as >= 0 && qs[as] + Ps >= ss ? qs[as] = Math.max(qs[as], Ms) : qs.push(ss, Ms)
    }
    Ls.prototype.point = !0;
    class As extends Ps.J {
      constructor(ss, Ms) {
        super(), this.tagName = ss, this.attributes = Ms
      }
      eq(ss) {
        return ss == this || ss instanceof As && this.tagName == ss.tagName && Ss(this.attributes, ss.attributes)
      }
      static create(ss) {
        return new As(ss.tagName, ss.attributes || cs)
      }
      static set(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return Ps.F.of(ss, Ms)
      }
    }

    function fs(ss) {
      let Ms;
      return Ms = 11 == ss.nodeType ? ss.getSelection ? ss : ss.ownerDocument : ss, Ms.getSelection()
    }

    function Rs(ss, Ms) {
      return !!Ms && (ss == Ms || ss.contains(1 != Ms.nodeType ? Ms.parentNode : Ms))
    }

    function ys(ss, Ms) {
      if (!Ms.anchorNode) return !1;
      try {
        return Rs(ss, Ms.anchorNode)
      } catch (qs) {
        return !1
      }
    }

    function Cs(ss) {
      return 3 == ss.nodeType ? YM(ss, 0, ss.nodeValue.length).getClientRects() : 1 == ss.nodeType ? ss.getClientRects() : []
    }

    function es(ss, Ms, qs, Ps) {
      return !!qs && (us(ss, Ms, qs, Ps, -1) || us(ss, Ms, qs, Ps, 1))
    }

    function hs(ss) {
      for (var Ms = 0;; Ms++)
        if (!(ss = ss.previousSibling)) return Ms
    }

    function Ns(ss) {
      return 1 == ss.nodeType && /^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(ss.nodeName)
    }

    function us(ss, Ms, qs, Ps, as) {
      for (;;) {
        if (ss == qs && Ms == Ps) return !0;
        if (Ms == (as < 0 ? 0 : Vs(ss))) {
          if ("DIV" == ss.nodeName) return !1;
          let qs = ss.parentNode;
          if (!qs || 1 != qs.nodeType) return !1;
          Ms = hs(ss) + (as < 0 ? 0 : 1), ss = qs
        } else {
          if (1 != ss.nodeType) return !1;
          if (1 == (ss = ss.childNodes[Ms + (as < 0 ? -1 : 0)]).nodeType && "false" == ss.contentEditable) return !1;
          Ms = as < 0 ? Vs(ss) : 0
        }
      }
    }

    function Vs(ss) {
      return 3 == ss.nodeType ? ss.nodeValue.length : ss.childNodes.length
    }

    function ws(ss, Ms) {
      let qs = Ms ? ss.left : ss.right;
      return {
        left: qs,
        right: qs,
        top: ss.top,
        bottom: ss.bottom
      }
    }

    function rs(ss) {
      let Ms = ss.visualViewport;
      return Ms ? {
        left: 0,
        right: Ms.width,
        top: 0,
        bottom: Ms.height
      } : {
        left: 0,
        right: ss.innerWidth,
        top: 0,
        bottom: ss.innerHeight
      }
    }

    function ms(ss, Ms) {
      let qs = Ms.width / ss.offsetWidth,
        Ps = Ms.height / ss.offsetHeight;
      return (qs > .995 && qs < 1.005 || !isFinite(qs) || Math.abs(Ms.width - ss.offsetWidth) < 1) && (qs = 1), (Ps > .995 && Ps < 1.005 || !isFinite(Ps) || Math.abs(Ms.height - ss.offsetHeight) < 1) && (Ps = 1), {
        scaleX: qs,
        scaleY: Ps
      }
    }

    function sM(ss) {
      let Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
        qs = ss.ownerDocument,
        Ps = null,
        as = null;
      for (let Ys = ss.parentNode; Ys && (Ys != qs.body && (Ms && !Ps || !as));)
        if (1 == Ys.nodeType) !as && Ys.scrollHeight > Ys.clientHeight && (as = Ys), Ms && !Ps && Ys.scrollWidth > Ys.clientWidth && (Ps = Ys), Ys = Ys.assignedSlot || Ys.parentNode;
        else {
          if (11 != Ys.nodeType) break;
          Ys = Ys.host
        } return {
        x: Ps,
        y: as
      }
    }
    As.prototype.startSide = As.prototype.endSide = -1;
    class MM {
      constructor() {
        this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0
      }
      eq(ss) {
        return this.anchorNode == ss.anchorNode && this.anchorOffset == ss.anchorOffset && this.focusNode == ss.focusNode && this.focusOffset == ss.focusOffset
      }
      setRange(ss) {
        let {
          anchorNode: Ms,
          focusNode: qs
        } = ss;
        this.set(Ms, Math.min(ss.anchorOffset, Ms ? Vs(Ms) : 0), qs, Math.min(ss.focusOffset, qs ? Vs(qs) : 0))
      }
      set(ss, Ms, qs, Ps) {
        this.anchorNode = ss, this.anchorOffset = Ms, this.focusNode = qs, this.focusOffset = Ps
      }
    }
    let qM, PM = null;

    function aM(ss) {
      if (ss.setActive) return ss.setActive();
      if (PM) return ss.focus(PM);
      let Ms = [];
      for (let qs = ss; qs && (Ms.push(qs, qs.scrollTop, qs.scrollLeft), qs != qs.ownerDocument); qs = qs.parentNode);
      if (ss.focus(null == PM ? {
          get preventScroll() {
            return PM = {
              preventScroll: !0
            }, !0
          }
        } : void 0), !PM) {
        PM = !1;
        for (let ss = 0; ss < Ms.length;) {
          let qs = Ms[ss++],
            Ps = Ms[ss++],
            as = Ms[ss++];
          qs.scrollTop != Ps && (qs.scrollTop = Ps), qs.scrollLeft != as && (qs.scrollLeft = as)
        }
      }
    }

    function YM(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ms,
        Ps = qM || (qM = document.createRange());
      return Ps.setEnd(ss, qs), Ps.setStart(ss, Ms), Ps
    }

    function bM(ss, Ms, qs, Ps) {
      let as = {
        key: Ms,
        code: Ms,
        keyCode: qs,
        which: qs,
        cancelable: !0
      };
      Ps && ({
        altKey: as.altKey,
        ctrlKey: as.ctrlKey,
        shiftKey: as.shiftKey,
        metaKey: as.metaKey
      } = Ps);
      let Ys = new KeyboardEvent("keydown", as);
      Ys.synthetic = !0, ss.dispatchEvent(Ys);
      let bs = new KeyboardEvent("keyup", as);
      return bs.synthetic = !0, ss.dispatchEvent(bs), Ys.defaultPrevented || bs.defaultPrevented
    }

    function gM(ss) {
      return ss instanceof Window ? ss.pageYOffset > Math.max(0, ss.document.documentElement.scrollHeight - ss.innerHeight - 4) : ss.scrollTop > Math.max(1, ss.scrollHeight - ss.clientHeight - 4)
    }

    function vM(ss, Ms) {
      for (let qs = ss, Ps = Ms;;) {
        if (3 == qs.nodeType && Ps > 0) return {
          node: qs,
          offset: Ps
        };
        if (1 == qs.nodeType && Ps > 0) {
          if ("false" == qs.contentEditable) return null;
          qs = qs.childNodes[Ps - 1], Ps = Vs(qs)
        } else {
          if (!qs.parentNode || Ns(qs)) return null;
          Ps = hs(qs), qs = qs.parentNode
        }
      }
    }

    function FM(ss, Ms) {
      for (let qs = ss, Ps = Ms;;) {
        if (3 == qs.nodeType && Ps < qs.nodeValue.length) return {
          node: qs,
          offset: Ps
        };
        if (1 == qs.nodeType && Ps < qs.childNodes.length) {
          if ("false" == qs.contentEditable) return null;
          qs = qs.childNodes[Ps], Ps = 0
        } else {
          if (!qs.parentNode || Ns(qs)) return null;
          Ps = hs(qs) + 1, qs = qs.parentNode
        }
      }
    }
    Ws.safari && Ws.safari_version >= 26 && (PM = !1);
    class zM {
      constructor(ss, Ms) {
        let qs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.node = ss, this.offset = Ms, this.precise = qs
      }
      static before(ss, Ms) {
        return new zM(ss.parentNode, hs(ss), Ms)
      }
      static after(ss, Ms) {
        return new zM(ss.parentNode, hs(ss) + 1, Ms)
      }
    }
    var XM = function(ss) {
      return ss[ss.LTR = 0] = "LTR", ss[ss.RTL = 1] = "RTL", ss
    }(XM || (XM = {}));
    const dM = XM.LTR,
      oM = XM.RTL;

    function BM(ss) {
      let Ms = [];
      for (let qs = 0; qs < ss.length; qs++) Ms.push(1 << +ss[qs]);
      return Ms
    }
    const OM = BM("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"),
      JM = BM("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333"),
      iM = Object.create(null),
      DM = [];
    for (let Ib of ["()", "[]", "{}"]) {
      let ss = Ib.charCodeAt(0),
        Ms = Ib.charCodeAt(1);
      iM[ss] = Ms, iM[Ms] = -ss
    }

    function tM(ss) {
      return ss <= 247 ? OM[ss] : 1424 <= ss && ss <= 1524 ? 2 : 1536 <= ss && ss <= 1785 ? JM[ss - 1536] : 1774 <= ss && ss <= 2220 ? 4 : 8192 <= ss && ss <= 8204 ? 256 : 64336 <= ss && ss <= 65023 ? 4 : 1
    }
    const GM = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/;
    class ZM {
      get dir() {
        return this.level % 2 ? oM : dM
      }
      constructor(ss, Ms, qs) {
        this.from = ss, this.to = Ms, this.level = qs
      }
      side(ss, Ms) {
        return this.dir == Ms == ss ? this.to : this.from
      }
      forward(ss, Ms) {
        return ss == (this.dir == Ms)
      }
      static find(ss, Ms, qs, Ps) {
        let as = -1;
        for (let Ys = 0; Ys < ss.length; Ys++) {
          let bs = ss[Ys];
          if (bs.from <= Ms && bs.to >= Ms) {
            if (bs.level == qs) return Ys;
            (as < 0 || (0 != Ps ? Ps < 0 ? bs.from < Ms : bs.to > Ms : ss[as].level > bs.level)) && (as = Ys)
          }
        }
        if (as < 0) throw new RangeError("Index out of range");
        return as
      }
    }

    function UM(ss, Ms) {
      if (ss.length != Ms.length) return !1;
      for (let qs = 0; qs < ss.length; qs++) {
        let Ps = ss[qs],
          as = Ms[qs];
        if (Ps.from != as.from || Ps.to != as.to || Ps.direction != as.direction || !UM(Ps.inner, as.inner)) return !1
      }
      return !0
    }
    const QM = [];

    function WM(ss, Ms, qs, Ps, as, Ys, bs) {
      let gs = Ps % 2 ? 2 : 1;
      if (Ps % 2 == as % 2)
        for (let vs = Ms, Fs = 0; vs < qs;) {
          let Ms = !0,
            zs = !1;
          if (Fs == Ys.length || vs < Ys[Fs].from) {
            let ss = QM[vs];
            ss != gs && (Ms = !1, zs = 16 == ss)
          }
          let Xs = Ms || 1 != gs ? null : [],
            ds = Ms ? Ps : Ps + 1,
            os = vs;
          ss: for (;;)
            if (Fs < Ys.length && os == Ys[Fs].from) {
              if (zs) break ss;
              let Bs = Ys[Fs];
              if (!Ms)
                for (let ss = Bs.to, Ms = Fs + 1;;) {
                  if (ss == qs) break ss;
                  if (!(Ms < Ys.length && Ys[Ms].from == ss)) {
                    if (QM[ss] == gs) break ss;
                    break
                  }
                  ss = Ys[Ms++].to
                }
              if (Fs++, Xs) Xs.push(Bs);
              else {
                Bs.from > vs && bs.push(new ZM(vs, Bs.from, ds)), EM(ss, Bs.direction == dM != !(ds % 2) ? Ps + 1 : Ps, as, Bs.inner, Bs.from, Bs.to, bs), vs = Bs.to
              }
              os = Bs.to
            } else {
              if (os == qs || (Ms ? QM[os] != gs : QM[os] == gs)) break;
              os++
            } Xs ? WM(ss, vs, os, Ps + 1, as, Xs, bs) : vs < os && bs.push(new ZM(vs, os, ds)), vs = os
        } else
          for (let vs = qs, Fs = Ys.length; vs > Ms;) {
            let qs = !0,
              zs = !1;
            if (!Fs || vs > Ys[Fs - 1].to) {
              let ss = QM[vs - 1];
              ss != gs && (qs = !1, zs = 16 == ss)
            }
            let Xs = qs || 1 != gs ? null : [],
              ds = qs ? Ps : Ps + 1,
              os = vs;
            ss: for (;;)
              if (Fs && os == Ys[Fs - 1].to) {
                if (zs) break ss;
                let Bs = Ys[--Fs];
                if (!qs)
                  for (let ss = Bs.from, qs = Fs;;) {
                    if (ss == Ms) break ss;
                    if (!qs || Ys[qs - 1].to != ss) {
                      if (QM[ss - 1] == gs) break ss;
                      break
                    }
                    ss = Ys[--qs].from
                  }
                if (Xs) Xs.push(Bs);
                else {
                  Bs.to < vs && bs.push(new ZM(Bs.to, vs, ds)), EM(ss, Bs.direction == dM != !(ds % 2) ? Ps + 1 : Ps, as, Bs.inner, Bs.from, Bs.to, bs), vs = Bs.from
                }
                os = Bs.from
              } else {
                if (os == Ms || (qs ? QM[os - 1] != gs : QM[os - 1] == gs)) break;
                os--
              } Xs ? WM(ss, os, vs, Ps + 1, as, Xs, bs) : os < vs && bs.push(new ZM(os, vs, ds)), vs = os
          }
    }

    function EM(ss, Ms, qs, Ps, as, Ys, bs) {
      let gs = Ms % 2 ? 2 : 1;
      ! function(ss, Ms, qs, Ps, as) {
        for (let Ys = 0; Ys <= Ps.length; Ys++) {
          let bs = Ys ? Ps[Ys - 1].to : Ms,
            gs = Ys < Ps.length ? Ps[Ys].from : qs,
            vs = Ys ? 256 : as;
          for (let Ms = bs, qs = vs, Ps = vs; Ms < gs; Ms++) {
            let as = tM(ss.charCodeAt(Ms));
            512 == as ? as = qs : 8 == as && 4 == Ps && (as = 16), QM[Ms] = 4 == as ? 2 : as, 7 & as && (Ps = as), qs = as
          }
          for (let ss = bs, Ms = vs, Ps = vs; ss < gs; ss++) {
            let as = QM[ss];
            if (128 == as) ss < gs - 1 && Ms == QM[ss + 1] && 24 & Ms ? as = QM[ss] = Ms : QM[ss] = 256;
            else if (64 == as) {
              let as = ss + 1;
              for (; as < gs && 64 == QM[as];) as++;
              let Ys = ss && 8 == Ms || as < qs && 8 == QM[as] ? 1 == Ps ? 1 : 8 : 256;
              for (let Ms = ss; Ms < as; Ms++) QM[Ms] = Ys;
              ss = as - 1
            } else 8 == as && 1 == Ps && (QM[ss] = 1);
            Ms = as, 7 & as && (Ps = as)
          }
        }
      }(ss, as, Ys, Ps, gs),
      function(ss, Ms, qs, Ps, as) {
        let Ys = 1 == as ? 2 : 1;
        for (let bs = 0, gs = 0, vs = 0; bs <= Ps.length; bs++) {
          let Fs = bs ? Ps[bs - 1].to : Ms,
            zs = bs < Ps.length ? Ps[bs].from : qs;
          for (let Ms, qs, Ps, bs = Fs; bs < zs; bs++)
            if (qs = iM[Ms = ss.charCodeAt(bs)])
              if (qs < 0) {
                for (let ss = gs - 3; ss >= 0; ss -= 3)
                  if (DM[ss + 1] == -qs) {
                    let Ms = DM[ss + 2],
                      qs = 2 & Ms ? as : 4 & Ms ? 1 & Ms ? Ys : as : 0;
                    qs && (QM[bs] = QM[DM[ss]] = qs), gs = ss;
                    break
                  }
              } else {
                if (189 == DM.length) break;
                DM[gs++] = bs, DM[gs++] = Ms, DM[gs++] = vs
              }
          else if (2 == (Ps = QM[bs]) || 1 == Ps) {
            let ss = Ps == as;
            vs = ss ? 0 : 1;
            for (let Ms = gs - 3; Ms >= 0; Ms -= 3) {
              let qs = DM[Ms + 2];
              if (2 & qs) break;
              if (ss) DM[Ms + 2] |= 2;
              else {
                if (4 & qs) break;
                DM[Ms + 2] |= 4
              }
            }
          }
        }
      }(ss, as, Ys, Ps, gs),
      function(ss, Ms, qs, Ps) {
        for (let as = 0, Ys = Ps; as <= qs.length; as++) {
          let bs = as ? qs[as - 1].to : ss,
            gs = as < qs.length ? qs[as].from : Ms;
          for (let vs = bs; vs < gs;) {
            let bs = QM[vs];
            if (256 == bs) {
              let bs = vs + 1;
              for (;;)
                if (bs == gs) {
                  if (as == qs.length) break;
                  bs = qs[as++].to, gs = as < qs.length ? qs[as].from : Ms
                } else {
                  if (256 != QM[bs]) break;
                  bs++
                } let Fs = 1 == Ys,
                zs = Fs == (1 == (bs < Ms ? QM[bs] : Ps)) ? Fs ? 1 : 2 : Ps;
              for (let Ms = bs, Ps = as, Ys = Ps ? qs[Ps - 1].to : ss; Ms > vs;) Ms == Ys && (Ms = qs[--Ps].from, Ys = Ps ? qs[Ps - 1].to : ss), QM[--Ms] = zs;
              vs = bs
            } else Ys = bs, vs++
          }
        }
      }(as, Ys, Ps, gs), WM(ss, as, Ys, Ms, qs, Ps, bs)
    }

    function cM(ss, Ms, qs) {
      if (!ss) return [new ZM(0, 0, Ms == oM ? 1 : 0)];
      if (Ms == dM && !qs.length && !GM.test(ss)) return SM(ss.length);
      if (qs.length)
        for (; ss.length > QM.length;) QM[QM.length] = 256;
      let Ps = [],
        as = Ms == dM ? 0 : 1;
      return EM(ss, as, as, qs, 0, ss.length, Ps), Ps
    }

    function SM(ss) {
      return [new ZM(0, ss, 0)]
    }
    let pM = "";

    function HM(ss, Ms, qs, as, Ys) {
      var bs;
      let gs = as.head - ss.from,
        vs = ZM.find(Ms, gs, null !== (bs = as.bidiLevel) && void 0 !== bs ? bs : -1, as.assoc),
        Fs = Ms[vs],
        zs = Fs.side(Ys, qs);
      if (gs == zs) {
        let ss = vs += Ys ? 1 : -1;
        if (ss < 0 || ss >= Ms.length) return null;
        Fs = Ms[vs = ss], gs = Fs.side(!Ys, qs), zs = Fs.side(Ys, qs)
      }
      let Xs = (0, Ps.ib)(ss.text, gs, Fs.forward(Ys, qs));
      (Xs < Fs.from || Xs > Fs.to) && (Xs = zs), pM = ss.text.slice(Math.min(gs, Xs), Math.max(gs, Xs));
      let ds = vs == (Ys ? Ms.length - 1 : 0) ? null : Ms[vs + (Ys ? 1 : -1)];
      return ds && Xs == zs && ds.level + (Ys ? 0 : 1) < Fs.level ? Ps.k.cursor(ds.side(!Ys, qs) + ss.from, ds.forward(Ys, qs) ? 1 : -1, ds.level) : Ps.k.cursor(Xs + ss.from, Fs.forward(Ys, qs) ? -1 : 1, Fs.level)
    }

    function KM(ss, Ms, qs) {
      for (let Ps = Ms; Ps < qs; Ps++) {
        let Ms = tM(ss.charCodeAt(Ps));
        if (1 == Ms) return dM;
        if (2 == Ms || 4 == Ms) return oM
      }
      return dM
    }
    const nM = Ps.q.define(),
      IM = Ps.q.define(),
      kM = Ps.q.define(),
      xM = Ps.q.define(),
      LM = Ps.q.define(),
      TM = Ps.q.define(),
      lM = Ps.q.define(),
      AM = Ps.q.define(),
      fM = Ps.q.define(),
      RM = Ps.q.define({
        combine: ss => ss.some((ss => ss))
      }),
      yM = Ps.q.define({
        combine: ss => ss.some((ss => ss))
      }),
      CM = Ps.q.define();
    class eM {
      constructor(ss, Ms, qs, Ps, as) {
        let Ys = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.range = ss, this.y = Ms, this.x = qs, this.yMargin = Ps, this.xMargin = as, this.isSnapshot = Ys
      }
      map(ss) {
        return ss.empty ? this : new eM(this.range.map(ss), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
      clip(ss) {
        return this.range.to <= ss.doc.length ? this : new eM(Ps.k.cursor(ss.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
    }
    const hM = Ps.M.define({
        map: (ss, Ms) => ss.map(Ms)
      }),
      NM = Ps.M.define();

    function uM(ss, Ms, qs) {
      let Ps = ss.facet(xM);
      Ps.length ? Ps[0](Ms) : window.onerror && window.onerror(String(Ms), qs, void 0, void 0, Ms) || (qs ? console.error(qs + ":", Ms) : console.error(Ms))
    }
    const VM = Ps.q.define({
      combine: ss => !ss.length || ss[0]
    });
    let wM = 0;
    const rM = Ps.q.define({
      combine: ss => ss.filter(((Ms, qs) => {
        for (let Ps = 0; Ps < qs; Ps++)
          if (ss[Ps].plugin == Ms.plugin) return !1;
        return !0
      }))
    });
    class jM {
      constructor(ss, Ms, qs, Ps, as) {
        this.id = ss, this.create = Ms, this.domEventHandlers = qs, this.domEventObservers = Ps, this.baseExtensions = as(this), this.extension = this.baseExtensions.concat(rM.of({
          plugin: this,
          arg: void 0
        }))
      }
      of(ss) {
        return this.baseExtensions.concat(rM.of({
          plugin: this,
          arg: ss
        }))
      }
      static define(ss, Ms) {
        const {
          eventHandlers: qs,
          eventObservers: Ps,
          provide: as,
          AP: Ys
        } = Ms || {};
        return new jM(wM++, ss, qs, Ps, (ss => {
          let Ms = [];
          return Ys && Ms.push(qq.of((Ms => {
            let qs = Ms.plugin(ss);
            return qs ? Ys(qs) : Is.none
          }))), as && Ms.push(as(ss)), Ms
        }))
      }
      static fromClass(ss, Ms) {
        return jM.define(((Ms, qs) => new ss(Ms, qs)), Ms)
      }
    }
    class mM {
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
            } catch (Ms) {
              if (uM(ss.state, Ms, "CodeMirror plugin crashed"), this.value.destroy) try {
                this.value.destroy()
              } catch (qs) {}
              this.deactivate()
            }
          }
        } else if (this.spec) try {
          this.value = this.spec.plugin.create(ss, this.spec.arg)
        } catch (Ms) {
          uM(ss.state, Ms, "CodeMirror plugin crashed"), this.deactivate()
        }
        return this
      }
      destroy(ss) {
        var Ms;
        if (null === (Ms = this.value) || void 0 === Ms ? void 0 : Ms.destroy) try {
          this.value.destroy()
        } catch (qs) {
          uM(ss.state, qs, "CodeMirror plugin crashed")
        }
      }
      deactivate() {
        this.spec = this.value = null
      }
    }
    const sq = Ps.q.define(),
      Mq = Ps.q.define(),
      qq = Ps.q.define(),
      Pq = Ps.q.define(),
      aq = Ps.q.define(),
      Yq = Ps.q.define(),
      bq = Ps.q.define();

    function gq(ss, Ms) {
      let qs = ss.state.facet(bq);
      if (!qs.length) return qs;
      let as = qs.map((Ms => Ms instanceof Function ? Ms(ss) : Ms)),
        Ys = [];
      return Ps.F.spans(as, Ms.from, Ms.to, {
        point() {},
        span(ss, qs, Ps, as) {
          let bs = ss - Ms.from,
            gs = qs - Ms.from,
            vs = Ys;
          for (let Ys = Ps.length - 1; Ys >= 0; Ys--, as--) {
            let ss, qs = Ps[Ys].spec.bidiIsolate;
            if (null == qs && (qs = KM(Ms.text, bs, gs)), as > 0 && vs.length && (ss = vs[vs.length - 1]).to == bs && ss.direction == qs) ss.to = gs, vs = ss.inner;
            else {
              let ss = {
                from: bs,
                to: gs,
                direction: qs,
                inner: []
              };
              vs.push(ss), vs = ss.inner
            }
          }
        }
      }), Ys
    }
    const vq = Ps.q.define();

    function Fq(ss) {
      let Ms = 0,
        qs = 0,
        Ps = 0,
        as = 0;
      for (let Ys of ss.state.facet(vq)) {
        let bs = Ys(ss);
        bs && (null != bs.left && (Ms = Math.max(Ms, bs.left)), null != bs.right && (qs = Math.max(qs, bs.right)), null != bs.top && (Ps = Math.max(Ps, bs.top)), null != bs.bottom && (as = Math.max(as, bs.bottom)))
      }
      return {
        left: Ms,
        right: qs,
        top: Ps,
        bottom: as
      }
    }
    const zq = Ps.q.define();
    class Xq {
      constructor(ss, Ms, qs, Ps) {
        this.fromA = ss, this.toA = Ms, this.fromB = qs, this.toB = Ps
      }
      join(ss) {
        return new Xq(Math.min(this.fromA, ss.fromA), Math.max(this.toA, ss.toA), Math.min(this.fromB, ss.fromB), Math.max(this.toB, ss.toB))
      }
      addToSet(ss) {
        let Ms = ss.length,
          qs = this;
        for (; Ms > 0; Ms--) {
          let Ps = ss[Ms - 1];
          if (!(Ps.fromA > qs.toA)) {
            if (Ps.toA < qs.fromA) break;
            qs = qs.join(Ps), ss.splice(Ms - 1, 1)
          }
        }
        return ss.splice(Ms, 0, qs), ss
      }
      static extendWithRanges(ss, Ms) {
        if (0 == Ms.length) return ss;
        let qs = [];
        for (let Ps = 0, as = 0, Ys = 0;;) {
          let bs = Ps < ss.length ? ss[Ps].fromB : 1e9,
            gs = as < Ms.length ? Ms[as] : 1e9,
            vs = Math.min(bs, gs);
          if (1e9 == vs) break;
          let Fs = vs + Ys,
            zs = vs,
            Xs = Fs;
          for (;;)
            if (as < Ms.length && Ms[as] <= zs) {
              let qs = Ms[as + 1];
              as += 2, zs = Math.max(zs, qs);
              for (let Ms = Ps; Ms < ss.length && ss[Ms].fromB <= zs; Ms++) Ys = ss[Ms].toA - ss[Ms].toB;
              Xs = Math.max(Xs, qs + Ys)
            } else {
              if (!(Ps < ss.length && ss[Ps].fromB <= zs)) break;
              {
                let Ms = ss[Ps++];
                zs = Math.max(zs, Ms.toB), Xs = Math.max(Xs, Ms.toA), Ys = Ms.toA - Ms.toB
              }
            } qs.push(new Xq(Fs, Xs, vs, zs))
        }
        return qs
      }
    }
    class dq {
      constructor(ss, Ms, qs) {
        this.view = ss, this.state = Ms, this.transactions = qs, this.flags = 0, this.startState = ss.state, this.changes = Ps.ChangeSet.empty(this.startState.doc.length);
        for (let Ps of qs) this.changes = this.changes.compose(Ps.changes);
        let as = [];
        this.changes.iterChangedRanges(((ss, Ms, qs, Ps) => as.push(new Xq(ss, Ms, qs, Ps)))), this.changedRanges = as
      }
      static create(ss, Ms, qs) {
        return new dq(ss, Ms, qs)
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
    const oq = [];
    class Bq {
      constructor(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.dom = ss, this.length = Ms, this.flags = qs, this.parent = null, ss.cmTile = this
      }
      get breakAfter() {
        return 1 & this.flags
      }
      get children() {
        return oq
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
          ss && function(ss, Ms) {
            for (let qs = ss.attributes.length - 1; qs >= 0; qs--) {
              let Ps = ss.attributes[qs].name;
              null == Ms[Ps] && ss.removeAttribute(Ps)
            }
            for (let qs in Ms) {
              let Ps = Ms[qs];
              "style" == qs ? ss.style.cssText = Ps : ss.getAttribute(qs) != Ps && ss.setAttribute(qs, Ps)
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
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.posAtStart;
        for (let qs of this.children) {
          if (qs == ss) return Ms;
          Ms += qs.length + qs.breakAfter
        }
        throw new RangeError("Invalid child in posBefore")
      }
      posAfter(ss) {
        return this.posBefore(ss) + ss.length
      }
      covers(ss) {
        return !0
      }
      coordsIn(ss, Ms) {
        return null
      }
      domPosFor(ss, Ms) {
        let qs = hs(this.dom),
          Ps = this.length ? ss > 0 : Ms > 0;
        return new zM(this.parent.dom, qs + (Ps ? 1 : 0), 0 == ss || ss == this.length)
      }
      markDirty(ss) {
        this.flags &= -3, ss && (this.flags |= 4), this.parent && 2 & this.parent.flags && this.parent.markDirty(!1)
      }
      get overrideDOMText() {
        return null
      }
      get root() {
        for (let ss = this; ss; ss = ss.parent)
          if (ss instanceof iq) return ss;
        return null
      }
      static get(ss) {
        return ss.cmTile
      }
    }
    class Oq extends Bq {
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
        let Ms, qs = this.dom,
          Ps = null,
          as = (null === ss || void 0 === ss ? void 0 : ss.node) == qs ? ss : null,
          Ys = 0;
        for (let bs of this.children) {
          if (bs.sync(ss), Ys += bs.length + bs.breakAfter, Ms = Ps ? Ps.nextSibling : qs.firstChild, as && Ms != bs.dom && (as.written = !0), bs.dom.parentNode == qs)
            for (; Ms && Ms != bs.dom;) Ms = Jq(Ms);
          else qs.insertBefore(bs.dom, Ms);
          Ps = bs.dom
        }
        for (Ms = Ps ? Ps.nextSibling : qs.firstChild, as && Ms && (as.written = !0); Ms;) Ms = Jq(Ms);
        this.length = Ys
      }
    }

    function Jq(ss) {
      let Ms = ss.nextSibling;
      return ss.parentNode.removeChild(ss), Ms
    }
    class iq extends Oq {
      constructor(ss, Ms) {
        super(Ms), this.view = ss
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
          let Ms = Bq.get(ss);
          if (Ms && this.owns(Ms)) return Ms;
          ss = ss.parentNode
        }
      }
      blockTiles(ss) {
        for (let Ms = [], qs = this, Ps = 0, as = 0;;)
          if (Ps == qs.children.length) {
            if (!Ms.length) return;
            qs = qs.parent, qs.breakAfter && as++, Ps = Ms.pop()
          } else {
            let Ys = qs.children[Ps++];
            if (Ys instanceof Dq) Ms.push(Ps), qs = Ys, Ps = 0;
            else {
              let Ms = as + Ys.length,
                qs = ss(Ys, as);
              if (void 0 !== qs) return qs;
              as = Ms + Ys.breakAfter
            }
          }
      }
      resolveBlock(ss, Ms) {
        let qs, Ps, as = -1,
          Ys = -1;
        if (this.blockTiles(((bs, gs) => {
            let vs = gs + bs.length;
            if (ss >= gs && ss <= vs) {
              if (bs.isWidget() && Ms >= -1 && Ms <= 1) {
                if (32 & bs.flags) return !0;
                16 & bs.flags && (qs = void 0)
              }(gs < ss || ss == vs && (Ms < -1 ? bs.length : bs.covers(1))) && (!qs || !bs.isWidget() && qs.isWidget()) && (qs = bs, as = ss - gs), (vs > ss || ss == gs && (Ms > 1 ? bs.length : bs.covers(-1))) && (!Ps || !bs.isWidget() && Ps.isWidget()) && (Ps = bs, Ys = ss - gs)
            }
          })), !qs && !Ps) throw new Error("No tile at position " + ss);
        return qs && Ms < 0 || !Ps ? {
          tile: qs,
          offset: as
        } : {
          tile: Ps,
          offset: Ys
        }
      }
    }
    class Dq extends Oq {
      constructor(ss, Ms) {
        super(ss), this.wrapper = Ms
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
      static of (ss, Ms) {
        let qs = new Dq(Ms || document.createElement(ss.tagName), ss);
        return Ms || (qs.flags |= 4), qs
      }
    }
    class tq extends Oq {
      constructor(ss, Ms) {
        super(ss), this.attrs = Ms
      }
      isLine() {
        return !0
      }
      static start(ss, Ms, qs) {
        let Ps = new tq(Ms || document.createElement("div"), ss);
        return Ms && qs || (Ps.flags |= 4), Ps
      }
      get domAttrs() {
        return this.attrs
      }
      resolveInline(ss, Ms, qs) {
        let Ps = null,
          as = -1,
          Ys = null,
          bs = -1;
        ! function ss(gs, vs) {
          for (let Fs = 0, zs = 0; Fs < gs.children.length && zs <= vs; Fs++) {
            let Xs = gs.children[Fs],
              ds = zs + Xs.length;
            ds >= vs && (Xs.isComposite() ? ss(Xs, vs - zs) : (!Ys || Ys.isHidden && (Ms > 0 || qs && Gq(Ys, Xs))) && (ds > vs || 32 & Xs.flags) ? (Ys = Xs, bs = vs - zs) : (zs < vs || 16 & Xs.flags && !Xs.isHidden) && (Ps = Xs, as = vs - zs)), zs = ds
          }
        }(this, ss);
        let gs = (Ms < 0 ? Ps : Ys) || Ps || Ys;
        return gs ? {
          tile: gs,
          offset: gs == Ps ? as : bs
        } : null
      }
      coordsIn(ss, Ms) {
        let qs = this.resolveInline(ss, Ms, !0);
        return qs ? qs.tile.coordsIn(Math.max(0, qs.offset), Ms) : function(ss) {
          let Ms = ss.dom.lastChild;
          if (!Ms) return ss.dom.getBoundingClientRect();
          let qs = Cs(Ms);
          return qs[qs.length - 1] || null
        }(this)
      }
      domIn(ss, Ms) {
        let qs = this.resolveInline(ss, Ms);
        if (qs) {
          let {
            tile: ss,
            offset: Ps
          } = qs;
          if (this.dom.contains(ss.dom)) return ss.isText() ? new zM(ss.dom, Math.min(ss.dom.nodeValue.length, Ps)) : ss.domPosFor(Ps, 16 & ss.flags ? 1 : 32 & ss.flags ? -1 : Ms);
          let as = qs.tile.parent,
            Ys = !1;
          for (let Ms of as.children) {
            if (Ys) return new zM(Ms.dom, 0);
            Ms == qs.tile && (Ys = !0)
          }
        }
        return new zM(this.dom, 0)
      }
    }

    function Gq(ss, Ms) {
      let qs = ss.coordsIn(0, 1),
        Ps = Ms.coordsIn(0, 1);
      return qs && Ps && Ps.top < qs.bottom
    }
    class Zq extends Oq {
      constructor(ss, Ms) {
        super(ss), this.mark = Ms
      }
      get domAttrs() {
        return this.mark.attrs
      }
      static of (ss, Ms) {
        let qs = new Zq(Ms || document.createElement(ss.tagName), ss);
        return Ms || (qs.flags |= 4), qs
      }
    }
    class Uq extends Bq {
      constructor(ss, Ms) {
        super(ss, Ms.length), this.text = Ms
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
      coordsIn(ss, Ms) {
        let qs = this.dom.nodeValue.length;
        ss > qs && (ss = qs);
        let Ps = ss,
          as = ss,
          Ys = 0;
        0 == ss && Ms < 0 || ss == qs && Ms >= 0 ? Ws.chrome || Ws.gecko || (ss ? (Ps--, Ys = 1) : as < qs && (as++, Ys = -1)) : Ms < 0 ? Ps-- : as < qs && as++;
        let bs = YM(this.dom, Ps, as).getClientRects();
        if (!bs.length) return null;
        let gs = bs[(Ys ? Ys < 0 : Ms >= 0) ? 0 : bs.length - 1];
        return Ws.safari && !Ys && 0 == gs.width && (gs = Array.prototype.find.call(bs, (ss => ss.width)) || gs), Ys ? ws(gs, Ys < 0) : gs || null
      }
      static of (ss, Ms) {
        let qs = new Uq(Ms || document.createTextNode(ss), ss);
        return Ms || (qs.flags |= 2), qs
      }
    }
    class Qq extends Bq {
      constructor(ss, Ms, qs, Ps) {
        super(ss, Ms, Ps), this.widget = qs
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
      coordsIn(ss, Ms) {
        return this.coordsInWidget(ss, Ms, !1)
      }
      coordsInWidget(ss, Ms, qs) {
        let Ps = this.widget.coordsAt(this.dom, ss, Ms);
        if (Ps) return Ps;
        if (qs) return ws(this.dom.getBoundingClientRect(), this.length ? 0 == ss : Ms <= 0);
        {
          let Ms = this.dom.getClientRects(),
            qs = null;
          if (!Ms.length) return null;
          let Ps = !!(16 & this.flags) || !(32 & this.flags) && ss > 0;
          for (let as = Ps ? Ms.length - 1 : 0; qs = Ms[as], !(ss > 0 ? 0 == as : as == Ms.length - 1 || qs.top < qs.bottom); as += Ps ? -1 : 1);
          return ws(qs, !Ps)
        }
      }
      get overrideDOMText() {
        if (!this.length) return Ps.T.empty;
        let {
          root: ss
        } = this;
        if (!ss) return Ps.T.empty;
        let Ms = this.posAtStart;
        return ss.view.state.doc.slice(Ms, Ms + this.length)
      }
      destroy() {
        super.destroy(), this.widget.destroy(this.dom)
      }
      static of (ss, Ms, qs, Ps, as) {
        return as || (as = ss.toDOM(Ms), ss.editable || (as.contentEditable = "false")), new Qq(as, qs, ss, Ps)
      }
    }
    class Wq extends Bq {
      constructor(ss) {
        let Ms = document.createElement("img");
        Ms.className = "cm-widgetBuffer", Ms.setAttribute("aria-hidden", "true"), super(Ms, 0, ss)
      }
      get isHidden() {
        return !0
      }
      get overrideDOMText() {
        return Ps.T.empty
      }
      coordsIn(ss) {
        return this.dom.getBoundingClientRect()
      }
    }
    class Eq {
      constructor(ss) {
        this.index = 0, this.beforeBreak = !1, this.parents = [], this.tile = ss
      }
      advance(ss, Ms, qs) {
        let {
          tile: Ps,
          index: as,
          beforeBreak: Ys,
          parents: bs
        } = this;
        for (; ss || Ms > 0;)
          if (Ps.isComposite())
            if (Ys) {
              if (!ss) break;
              qs && qs.break(), ss--, Ys = !1
            } else if (as == Ps.children.length) {
          if (!ss && !bs.length) break;
          qs && qs.leave(Ps), Ys = !!Ps.breakAfter, ({
            tile: Ps,
            index: as
          } = bs.pop()), as++
        } else {
          let gs = Ps.children[as],
            vs = gs.breakAfter;
          !(Ms > 0 ? gs.length <= ss : gs.length < ss) || qs && !1 === qs.skip(gs, 0, gs.length) && gs.isComposite ? (bs.push({
            tile: Ps,
            index: as
          }), Ps = gs, as = 0, qs && gs.isComposite() && qs.enter(gs)) : (Ys = !!vs, as++, ss -= gs.length)
        } else if (as == Ps.length) Ys = !!Ps.breakAfter, ({
          tile: Ps,
          index: as
        } = bs.pop()), as++;
        else {
          if (!ss) break;
          {
            let Ms = Math.min(ss, Ps.length - as);
            qs && qs.skip(Ps, as, as + Ms), ss -= Ms, as += Ms
          }
        }
        return this.tile = Ps, this.index = as, this.beforeBreak = Ys, this
      }
      get root() {
        return this.parents.length ? this.parents[0].tile : this.tile
      }
    }
    class cq {
      constructor(ss, Ms, qs, Ps) {
        this.from = ss, this.to = Ms, this.wrapper = qs, this.rank = Ps
      }
    }
    class Sq {
      constructor(ss, Ms, qs) {
        this.cache = ss, this.root = Ms, this.blockWrappers = qs, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.wrappers = [], this.wrapperPos = 0
      }
      addText(ss, Ms, qs, Ps) {
        var as;
        this.flushBuffer();
        let Ys = this.ensureMarks(Ms, qs),
          bs = Ys.lastChild;
        if (bs && bs.isText() && !(8 & bs.flags) && bs.length + ss.length < 512) {
          this.cache.reused.set(bs, 2), (Ys.children[Ys.children.length - 1] = new Uq(bs.dom, bs.text + ss)).parent = Ys
        } else Ys.append(Ps || Uq.of(ss, null === (as = this.cache.find(Uq)) || void 0 === as ? void 0 : as.dom));
        this.pos += ss.length, this.afterWidget = null
      }
      addComposition(ss, Ms) {
        let qs = this.curLine;
        qs.dom != Ms.line.dom && (qs.setDOM(this.cache.reused.has(Ms.line) ? xq(Ms.line.dom) : Ms.line.dom), this.cache.reused.set(Ms.line, 2));
        let Ps = qs;
        for (let bs = Ms.marks.length - 1; bs >= 0; bs--) {
          let ss = Ms.marks[bs],
            qs = Ps.lastChild;
          if (qs instanceof Zq && qs.mark.eq(ss.mark)) qs.dom != ss.dom && qs.setDOM(xq(ss.dom)), Ps = qs;
          else {
            if (this.cache.reused.get(ss)) {
              let Ms = Bq.get(ss.dom);
              Ms && Ms.setDOM(xq(ss.dom))
            }
            let Ms = Zq.of(ss.mark, ss.dom);
            Ps.append(Ms), Ps = Ms
          }
          this.cache.reused.set(ss, 2)
        }
        let as = Bq.get(ss.text);
        as && this.cache.reused.set(as, 2);
        let Ys = new Uq(ss.text, ss.text.nodeValue);
        Ys.flags |= 8, Ps.append(Ys)
      }
      addInlineWidget(ss, Ms, qs) {
        let Ps = this.afterWidget && 48 & ss.flags && (48 & this.afterWidget.flags) == (48 & ss.flags);
        Ps || this.flushBuffer();
        let as = this.ensureMarks(Ms, qs);
        Ps || 16 & ss.flags || as.append(this.getBuffer(1)), as.append(ss), this.pos += ss.length, this.afterWidget = ss
      }
      addMark(ss, Ms, qs) {
        this.flushBuffer(), this.ensureMarks(Ms, qs).append(ss), this.pos += ss.length, this.afterWidget = null
      }
      addBlockWidget(ss) {
        this.getBlockPos().append(ss), this.pos += ss.length, this.lastBlock = ss, this.endLine()
      }
      continueWidget(ss) {
        (this.afterWidget || this.lastBlock).length += ss, this.pos += ss
      }
      addLineStart(ss, Ms) {
        var qs;
        ss || (ss = kq);
        let Ps = tq.start(ss, Ms || (null === (qs = this.cache.find(tq)) || void 0 === qs ? void 0 : qs.dom), !!Ms);
        this.getBlockPos().append(this.lastBlock = this.curLine = Ps)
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
      ensureMarks(ss, Ms) {
        var qs;
        let Ps = this.curLine;
        for (let as = ss.length - 1; as >= 0; as--) {
          let Ys, bs = ss[as];
          if (Ms > 0 && (Ys = Ps.lastChild) && Ys instanceof Zq && Ys.mark.eq(bs)) Ps = Ys, Ms--;
          else {
            let ss = Zq.of(bs, null === (qs = this.cache.find(Zq, (ss => ss.mark.eq(bs)))) || void 0 === qs ? void 0 : qs.dom);
            Ps.append(ss), Ps = ss, Ms = 0
          }
        }
        return Ps
      }
      endLine() {
        if (this.curLine) {
          this.flushBuffer();
          let ss = this.curLine.lastChild;
          ss && Iq(this.curLine, !1) && ("BR" == ss.dom.nodeName || !ss.isWidget() || Ws.ios && Iq(this.curLine, !0)) || this.curLine.append(this.cache.findWidget(Tq, 0, 32) || new Qq(Tq.toDOM(), 0, Tq, 32)), this.curLine = this.afterWidget = null
        }
      }
      updateBlockWrappers() {
        this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), this.wrappers.length = 0);
        for (let ss = this.wrappers.length - 1; ss >= 0; ss--) this.wrappers[ss].to < this.pos && this.wrappers.splice(ss, 1);
        for (let ss = this.blockWrappers; ss.value && ss.from <= this.pos; ss.next())
          if (ss.to >= this.pos) {
            let Ms = new cq(ss.from, ss.to, ss.value, ss.rank),
              qs = this.wrappers.length;
            for (; qs > 0 && (this.wrappers[qs - 1].rank - Ms.rank || this.wrappers[qs - 1].to - Ms.to) < 0;) qs--;
            this.wrappers.splice(qs, 0, Ms)
          } this.wrapperPos = this.pos
      }
      getBlockPos() {
        var ss;
        this.updateBlockWrappers();
        let Ms = this.root;
        for (let qs of this.wrappers) {
          let Ps = Ms.lastChild;
          if (qs.from < this.pos && Ps instanceof Dq && Ps.wrapper.eq(qs.wrapper)) Ms = Ps;
          else {
            let Ps = Dq.of(qs.wrapper, null === (ss = this.cache.find(Dq, (ss => ss.wrapper.eq(qs.wrapper)))) || void 0 === ss ? void 0 : ss.dom);
            Ms.append(Ps), Ms = Ps
          }
        }
        return Ms
      }
      blockPosCovered() {
        let ss = this.lastBlock;
        return null != ss && !ss.breakAfter && (!ss.isWidget() || (160 & ss.flags) > 0)
      }
      getBuffer(ss) {
        let Ms = 2 | (ss < 0 ? 16 : 32),
          qs = this.cache.find(Wq, void 0, 1);
        return qs && (qs.flags = Ms), qs || new Wq(Ms)
      }
      flushBuffer() {
        !this.afterWidget || 32 & this.afterWidget.flags || (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null)
      }
    }
    class pq {
      constructor(ss) {
        this.skipCount = 0, this.text = "", this.textOff = 0, this.cursor = ss.iter()
      }
      skip(ss) {
        this.textOff + ss <= this.text.length ? this.textOff += ss : (this.skipCount += ss - (this.text.length - this.textOff), this.text = "", this.textOff = 0)
      }
      next(ss) {
        if (this.textOff == this.text.length) {
          let {
            value: Ms,
            lineBreak: qs,
            done: Ps
          } = this.cursor.next(this.skipCount);
          if (this.skipCount = 0, Ps) throw new Error("Ran out of text content when drawing inline views");
          this.text = Ms;
          let as = this.textOff = Math.min(ss, Ms.length);
          return qs ? null : Ms.slice(0, as)
        }
        let Ms = Math.min(this.text.length, this.textOff + ss),
          qs = this.text.slice(this.textOff, Ms);
        return this.textOff = Ms, qs
      }
    }
    const Hq = [Qq, tq, Uq, Zq, Wq, Dq, iq];
    for (let Ib = 0; Ib < Hq.length; Ib++) Hq[Ib].bucket = Ib;
    class Kq {
      constructor(ss) {
        this.view = ss, this.buckets = Hq.map((() => [])), this.index = Hq.map((() => 0)), this.reused = new Map
      }
      add(ss) {
        let Ms = ss.constructor.bucket,
          qs = this.buckets[Ms];
        qs.length < 6 ? qs.push(ss) : qs[this.index[Ms] = (this.index[Ms] + 1) % 6] = ss
      }
      find(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
          Ps = ss.bucket,
          as = this.buckets[Ps],
          Ys = this.index[Ps];
        for (let bs = as.length - 1; bs >= 0; bs--) {
          let ss = (bs + Ys) % as.length,
            gs = as[ss];
          if ((!Ms || Ms(gs)) && !this.reused.has(gs)) return as.splice(ss, 1), ss < Ys && this.index[Ps]--, this.reused.set(gs, qs), gs
        }
        return null
      }
      findWidget(ss, Ms, qs) {
        let Ps = this.buckets[0];
        if (Ps.length)
          for (let as = 0, Ys = 0;; as++) {
            if (as == Ps.length) {
              if (Ys) return null;
              Ys = 1, as = 0
            }
            let bs = Ps[as];
            if (!this.reused.has(bs) && (0 == Ys ? bs.widget.compare(ss) : bs.widget.constructor == ss.constructor && ss.updateDOM(bs.dom, this.view, bs.widget))) return Ps.splice(as, 1), as < this.index[0] && this.index[0]--, bs.widget == ss && bs.length == Ms && (497 & bs.flags) == qs ? (this.reused.set(bs, 1), bs) : (this.reused.set(bs, 2), new Qq(bs.dom, Ms, ss, -498 & bs.flags | qs))
          }
      }
      reuse(ss) {
        return this.reused.set(ss, 1), ss
      }
      maybeReuse(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        if (!this.reused.has(ss)) return this.reused.set(ss, Ms), ss.dom
      }
      clear() {
        for (let ss = 0; ss < this.buckets.length; ss++) this.buckets[ss].length = this.index[ss] = 0
      }
    }
    class nq {
      constructor(ss, Ms, qs, as, Ys) {
        this.view = ss, this.AP = as, this.disallowBlockEffectsFor = Ys, this.openWidget = !1, this.openMarks = 0, this.cache = new Kq(ss), this.text = new pq(ss.state.doc), this.builder = new Sq(this.cache, new iq(ss, ss.contentDOM), Ps.F.iter(qs)), this.cache.reused.set(Ms, 2), this.old = new Eq(Ms), this.reuseWalker = {
          skip: (ss, Ms, qs) => {
            if (this.cache.add(ss), ss.isComposite()) return !1
          },
          enter: ss => this.cache.add(ss),
          leave: () => {},
          break: () => {}
        }
      }
      run(ss, Ms) {
        let qs = Ms && this.getCompositionContext(Ms.text);
        for (let Ps = 0, as = 0, Ys = 0;;) {
          let bs = Ys < ss.length ? ss[Ys++] : null,
            gs = bs ? bs.fromA : this.old.root.length;
          if (gs > Ps) {
            let ss = gs - Ps;
            this.preserve(ss, !Ys, !bs), Ps = gs, as += ss
          }
          if (!bs) break;
          Ms && bs.fromA <= Ms.range.fromA && bs.toA >= Ms.range.toA ? (this.forward(bs.fromA, Ms.range.fromA, Ms.range.fromA < Ms.range.toA ? 1 : -1), this.emit(as, Ms.range.fromB), this.cache.clear(), this.builder.addComposition(Ms, qs), this.text.skip(Ms.range.toB - Ms.range.fromB), this.forward(Ms.range.fromA, bs.toA), this.emit(Ms.range.toB, bs.toB)) : (this.forward(bs.fromA, bs.toA), this.emit(as, bs.toB)), as = bs.toB, Ps = bs.toA
        }
        return this.builder.curLine && this.builder.endLine(), this.builder.root
      }
      preserve(ss, Ms, qs) {
        let Ps = function(ss) {
            let Ms = [];
            for (let qs = ss.parents.length; qs > 1; qs--) {
              let Ps = qs == ss.parents.length ? ss.tile : ss.parents[qs].tile;
              Ps instanceof Zq && Ms.push(Ps.mark)
            }
            return Ms
          }(this.old),
          as = this.openMarks;
        this.old.advance(ss, qs ? 1 : -1, {
          skip: (ss, Ms, qs) => {
            if (ss.isWidget())
              if (this.openWidget) this.builder.continueWidget(qs - Ms);
              else {
                let Ys = qs > 0 || Ms < ss.length ? Qq.of(ss.widget, this.view, qs - Ms, 496 & ss.flags, this.cache.maybeReuse(ss)) : this.cache.reuse(ss);
                256 & Ys.flags ? (Ys.flags &= -2, this.builder.addBlockWidget(Ys)) : (this.builder.ensureLine(null), this.builder.addInlineWidget(Ys, Ps, as), as = Ps.length)
              }
            else if (ss.isText()) this.builder.ensureLine(null), Ms || qs != ss.length || this.cache.reused.has(ss) ? (this.cache.add(ss), this.builder.addText(ss.text.slice(Ms, qs), Ps, as)) : this.builder.addText(ss.text, Ps, as, this.cache.reuse(ss)), as = Ps.length;
            else if (ss.isLine()) ss.flags &= -2, this.cache.reused.set(ss, 1), this.builder.addLine(ss);
            else if (ss instanceof Wq) this.cache.add(ss);
            else {
              if (!(ss instanceof Zq)) return !1;
              this.builder.ensureLine(null), this.builder.addMark(ss, Ps, as), this.cache.reused.set(ss, 1), as = Ps.length
            }
            this.openWidget = !1
          },
          enter: ss => {
            ss.isLine() ? this.builder.addLineStart(ss.attrs, this.cache.maybeReuse(ss)) : (this.cache.add(ss), ss instanceof Zq && Ps.unshift(ss.mark)), this.openWidget = !1
          },
          leave: ss => {
            ss.isLine() ? Ps.length && (Ps.length = as = 0) : ss instanceof Zq && (Ps.shift(), as = Math.min(as, Ps.length))
          },
          break: () => {
            this.builder.addBreak(), this.openWidget = !1
          }
        }), this.text.skip(ss)
      }
      emit(ss, Ms) {
        let qs = null,
          as = this.builder,
          Ys = 0,
          bs = Ps.F.spans(this.AP, ss, Ms, {
            point: (ss, Ms, Ps, bs, gs, vs) => {
              if (Ps instanceof Ls) {
                if (this.disallowBlockEffectsFor[vs]) {
                  if (Ps.block) throw new RangeError("Block decorations may not be specified via plugins");
                  if (Ms > this.view.state.doc.lineAt(ss).to) throw new RangeError("Decorations that replace line breaks may not be specified via plugins")
                }
                if (Ys = bs.length, gs > bs.length) as.continueWidget(Ms - ss);
                else {
                  let Ys = Ps.widget || (Ps.block ? Lq.block : Lq.inline),
                    vs = function(ss) {
                      let Ms = ss.isReplace ? (ss.startSide < 0 ? 64 : 0) | (ss.endSide > 0 ? 128 : 0) : ss.startSide > 0 ? 32 : 16;
                      ss.block && (Ms |= 256);
                      return Ms
                    }(Ps),
                    Fs = this.cache.findWidget(Ys, Ms - ss, vs) || Qq.of(Ys, this.view, Ms - ss, vs);
                  Ps.block ? (Ps.startSide > 0 && as.addLineStartIfNotCovered(qs), as.addBlockWidget(Fs)) : (as.ensureLine(qs), as.addInlineWidget(Fs, bs, gs))
                }
                qs = null
              } else qs = function(ss, Ms) {
                let qs = Ms.spec.attributes,
                  Ps = Ms.spec.class;
                if (!qs && !Ps) return ss;
                ss || (ss = {
                  class: "cm-line"
                });
                qs && Es(qs, ss);
                Ps && (ss.class += " " + Ps);
                return ss
              }(qs, Ps);
              Ms > ss && this.text.skip(Ms - ss)
            },
            span: (ss, Ms, Ps, Ys) => {
              for (let bs = ss; bs < Ms;) {
                let gs = this.text.next(Math.min(512, Ms - bs));
                null == gs ? (as.addLineStartIfNotCovered(qs), as.addBreak(), bs++) : (as.ensureLine(qs), as.addText(gs, Ps, bs == ss ? Ys : Ps.length), bs += gs.length), qs = null
              }
            }
          });
        as.addLineStartIfNotCovered(qs), this.openWidget = bs > Ys, this.openMarks = bs
      }
      forward(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        Ms - ss <= 10 ? this.old.advance(Ms - ss, qs, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(Ms - ss - 10, -1), this.old.advance(5, qs, this.reuseWalker))
      }
      getCompositionContext(ss) {
        let Ms = [],
          qs = null;
        for (let Ps = ss.parentNode;; Ps = Ps.parentNode) {
          let ss = Bq.get(Ps);
          if (Ps == this.view.contentDOM) break;
          ss instanceof Zq ? Ms.push(ss) : (null === ss || void 0 === ss ? void 0 : ss.isLine()) ? qs = ss : ss instanceof Dq || ("DIV" != Ps.nodeName || qs || Ps == this.view.contentDOM ? qs || Ms.push(Zq.of(new ks({
            tagName: Ps.nodeName.toLowerCase(),
            attributes: Hs(Ps)
          }), Ps)) : qs = new tq(Ps, kq))
        }
        return {
          line: qs,
          marks: Ms
        }
      }
    }

    function Iq(ss, Ms) {
      let qs = ss => {
        for (let Ps of ss.children)
          if ((Ms ? Ps.isText() : Ps.length) || qs(Ps)) return !0;
        return !1
      };
      return qs(ss)
    }
    const kq = {
      class: "cm-line"
    };

    function xq(ss) {
      let Ms = Bq.get(ss);
      return Ms && Ms.setDOM(ss.cloneNode()), ss
    }
    class Lq extends Ks {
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
    Lq.inline = new Lq("span"), Lq.block = new Lq("div");
    const Tq = new class extends Ks {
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
    class lq {
      constructor(ss) {
        this.view = ss, this.AP = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = Is.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidthTo = 0, this.impreciseAnchor = null, this.impreciseHead = null, this.forceSelection = !1, this.lastUpdate = Date.now(), this.updateDeco(), this.tile = new iq(ss, ss.contentDOM), this.updateInner([new Xq(0, 0, 0, ss.state.doc.length)], null)
      }
      update(ss) {
        var Ms;
        let qs = ss.changedRanges;
        this.minWidth > 0 && qs.length && (qs.every((ss => {
          let {
            fromA: Ms,
            toA: qs
          } = ss;
          return qs < this.minWidthFrom || Ms > this.minWidthTo
        })) ? (this.minWidthFrom = ss.changes.mapPos(this.minWidthFrom, 1), this.minWidthTo = ss.changes.mapPos(this.minWidthTo, 1)) : this.minWidth = this.minWidthFrom = this.minWidthTo = 0), this.updateEditContextFormatting(ss);
        let as = -1;
        this.view.inputState.composing >= 0 && !this.view.observer.editContext && ((null === (Ms = this.domChanged) || void 0 === Ms ? void 0 : Ms.newSel) ? as = this.domChanged.newSel.head : function(ss, Ms) {
          let qs = !1;
          Ms && ss.iterChangedRanges(((ss, Ps) => {
            ss < Ms.to && Ps > Ms.from && (qs = !0)
          }));
          return qs
        }(ss.changes, this.hasComposition) || ss.selectionSet || (as = ss.state.selection.main.head));
        let Ys = as > -1 ? function(ss, Ms, qs) {
          let Ps = fq(ss, qs);
          if (!Ps) return null;
          let {
            node: as,
            from: Ys,
            to: bs
          } = Ps, gs = as.nodeValue;
          if (/[\n\r]/.test(gs)) return null;
          if (ss.state.doc.sliceString(Ps.from, Ps.to) != gs) return null;
          let vs = Ms.invertedDesc;
          return {
            range: new Xq(vs.mapPos(Ys), vs.mapPos(bs), Ys, bs),
            text: as
          }
        }(this.view, ss.changes, as) : null;
        if (this.domChanged = null, this.hasComposition) {
          let {
            from: Ms,
            to: Ps
          } = this.hasComposition;
          qs = new Xq(Ms, Ps, ss.changes.mapPos(Ms, -1), ss.changes.mapPos(Ps, 1)).addToSet(qs.slice())
        }
        this.hasComposition = Ys ? {
          from: Ys.range.fromB,
          to: Ys.range.toB
        } : null, (Ws.ie || Ws.chrome) && !Ys && ss && ss.state.doc.lines != ss.startState.doc.lines && (this.forceSelection = !0);
        let bs = this.AP,
          gs = this.blockWrappers;
        this.updateDeco();
        let vs = function(ss, Ms, qs) {
          let as = new Rq;
          return Ps.F.compare(ss, Ms, qs, as), as.changes
        }(bs, this.AP, ss.changes);
        vs.length && (qs = Xq.extendWithRanges(qs, vs));
        let Fs = function(ss, Ms, qs) {
          let as = new yq;
          return Ps.F.compare(ss, Ms, qs, as), as.changes
        }(gs, this.blockWrappers, ss.changes);
        return Fs.length && (qs = Xq.extendWithRanges(qs, Fs)), Ys && !qs.some((ss => ss.fromA <= Ys.range.fromA && ss.toA >= Ys.range.toA)) && (qs = Ys.range.addToSet(qs.slice())), !(2 & this.tile.flags && 0 == qs.length) && (this.updateInner(qs, Ys), ss.transactions.length && (this.lastUpdate = Date.now()), !0)
      }
      updateInner(ss, Ms) {
        this.view.viewState.mustMeasureContent = !0;
        let {
          observer: qs
        } = this.view;
        qs.ignore((() => {
          if (Ms || ss.length) {
            let qs = this.tile,
              Ps = new nq(this.view, qs, this.blockWrappers, this.AP, this.dynamicDecorationMap);
            Ms && Bq.get(Ms.text) && Ps.cache.reused.set(Bq.get(Ms.text), 2), this.tile = Ps.run(ss, Ms), Aq(qs, Ps.cache.reused)
          }
          this.tile.dom.style.height = this.view.viewState.contentHeight / this.view.scaleY + "px", this.tile.dom.style.flexBasis = this.minWidth ? this.minWidth + "px" : "";
          let Ps = Ws.chrome || Ws.ios ? {
            node: qs.selectionRange.focusNode,
            written: !1
          } : void 0;
          this.tile.sync(Ps), !Ps || !Ps.written && qs.selectionRange.focusNode == Ps.node && this.tile.dom.contains(Ps.node) || (this.forceSelection = !0), this.tile.dom.style.height = ""
        }));
        let Ps = [];
        if (this.view.viewport.from || this.view.viewport.to < this.view.state.doc.length)
          for (let as of this.tile.children) as.isWidget() && as.widget instanceof Cq && Ps.push(as.dom);
        qs.updateGaps(Ps)
      }
      updateEditContextFormatting(ss) {
        this.editContextFormatting = this.editContextFormatting.map(ss.changes);
        for (let Ms of ss.transactions)
          for (let ss of Ms.effects) ss.is(NM) && (this.editContextFormatting = ss.value)
      }
      updateSelection() {
        let ss = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this.view.observer.selectionRange.focusNode || this.view.observer.readSelectionRange();
        let {
          dom: Ms
        } = this.tile, qs = this.view.root.activeElement, Ps = qs == Ms, as = !Ps && !(this.view.state.facet(VM) || Ms.tabIndex > -1) && ys(Ms, this.view.observer.selectionRange) && !(qs && Ms.contains(qs));
        if (!(Ps || ss || as)) return;
        let Ys = this.forceSelection;
        this.forceSelection = !1;
        let bs, gs, vs = this.view.state.selection.main;
        if (vs.empty ? gs = bs = this.inlineDOMNearPos(vs.anchor, vs.assoc || 1) : (gs = this.inlineDOMNearPos(vs.head, vs.head == vs.from ? 1 : -1), bs = this.inlineDOMNearPos(vs.anchor, vs.anchor == vs.from ? 1 : -1)), Ws.gecko && vs.empty && !this.hasComposition && (1 == (Fs = bs).node.nodeType && Fs.node.firstChild && (0 == Fs.offset || "false" == Fs.node.childNodes[Fs.offset - 1].contentEditable) && (Fs.offset == Fs.node.childNodes.length || "false" == Fs.node.childNodes[Fs.offset].contentEditable))) {
          let ss = document.createTextNode("");
          this.view.observer.ignore((() => bs.node.insertBefore(ss, bs.node.childNodes[bs.offset] || null))), bs = gs = new zM(ss, 0), Ys = !0
        }
        var Fs;
        let zs = this.view.observer.selectionRange;
        !Ys && zs.focusNode && (es(bs.node, bs.offset, zs.anchorNode, zs.anchorOffset) && es(gs.node, gs.offset, zs.focusNode, zs.focusOffset) || this.suppressWidgetCursorChange(zs, vs)) || (this.view.observer.ignore((() => {
          Ws.android && Ws.chrome && Ms.contains(zs.focusNode) && function(ss, Ms) {
            for (let qs = ss; qs && qs != Ms; qs = qs.assignedSlot || qs.parentNode)
              if (1 == qs.nodeType && "false" == qs.contentEditable) return !0;
            return !1
          }(zs.focusNode, Ms) && (Ms.blur(), Ms.focus({
            preventScroll: !0
          }));
          let ss = fs(this.view.root);
          if (ss)
            if (vs.empty) {
              if (Ws.gecko) {
                let ss = (Ps = bs.node, Ys = bs.offset, 1 != Ps.nodeType ? 0 : (Ys && "false" == Ps.childNodes[Ys - 1].contentEditable ? 1 : 0) | (Ys < Ps.childNodes.length && "false" == Ps.childNodes[Ys].contentEditable ? 2 : 0));
                if (ss && 3 != ss) {
                  let Ms = (1 == ss ? vM : FM)(bs.node, bs.offset);
                  Ms && (bs = new zM(Ms.node, Ms.offset))
                }
              }
              ss.collapse(bs.node, bs.offset), null != vs.bidiLevel && void 0 !== ss.caretBidiLevel && (ss.caretBidiLevel = vs.bidiLevel)
            } else if (ss.extend) {
            ss.collapse(bs.node, bs.offset);
            try {
              ss.extend(gs.node, gs.offset)
            } catch (Fs) {}
          } else {
            let Ms = document.createRange();
            vs.anchor > vs.head && ([bs, gs] = [gs, bs]), Ms.setEnd(gs.node, gs.offset), Ms.setStart(bs.node, bs.offset), ss.removeAllRanges(), ss.addRange(Ms)
          } else;
          var Ps, Ys;
          as && this.view.root.activeElement == Ms && (Ms.blur(), qs && qs.focus())
        })), this.view.observer.setSelectionRange(bs, gs)), this.impreciseAnchor = bs.precise ? null : new zM(zs.anchorNode, zs.anchorOffset), this.impreciseHead = gs.precise ? null : new zM(zs.focusNode, zs.focusOffset)
      }
      suppressWidgetCursorChange(ss, Ms) {
        return this.hasComposition && Ms.empty && es(ss.focusNode, ss.focusOffset, ss.anchorNode, ss.anchorOffset) && this.posFromDOM(ss.focusNode, ss.focusOffset) == Ms.head
      }
      enforceCursorAssoc() {
        if (this.hasComposition) return;
        let {
          view: ss
        } = this, Ms = ss.state.selection.main, qs = fs(ss.root), {
          anchorNode: Ps,
          anchorOffset: as
        } = ss.observer.selectionRange;
        if (!qs || !Ms.empty || !Ms.assoc || !qs.modify) return;
        let Ys = this.lineAt(Ms.head, Ms.assoc);
        if (!Ys) return;
        let bs = Ys.posAtStart;
        if (Ms.head == bs || Ms.head == bs + Ys.length) return;
        let gs = this.coordsAt(Ms.head, -1),
          vs = this.coordsAt(Ms.head, 1);
        if (!gs || !vs || gs.bottom > vs.top) return;
        let Fs = this.domAtPos(Ms.head + Ms.assoc, Ms.assoc);
        qs.collapse(Fs.node, Fs.offset), qs.modify("move", Ms.assoc < 0 ? "forward" : "backward", "lineboundary"), ss.observer.readSelectionRange();
        let zs = ss.observer.selectionRange;
        ss.docView.posFromDOM(zs.anchorNode, zs.anchorOffset) != Ms.from && qs.collapse(Ps, as)
      }
      posFromDOM(ss, Ms) {
        let qs = this.tile.nearest(ss);
        if (!qs) return 2 & this.tile.dom.compareDocumentPosition(ss) ? 0 : this.view.state.doc.length;
        let Ps = qs.posAtStart;
        if (!qs.isComposite()) return qs.isText() ? ss == qs.dom ? Ps + Ms : Ps + (Ms ? qs.length : 0) : Ps;
        {
          let as;
          if (ss == qs.dom) as = qs.dom.childNodes[Ms];
          else {
            let Ps = 0 == Vs(ss) ? 0 : 0 == Ms ? -1 : 1;
            for (;;) {
              let Ms = ss.parentNode;
              if (Ms == qs.dom) break;
              0 == Ps && Ms.firstChild != Ms.lastChild && (Ps = ss == Ms.firstChild ? -1 : 1), ss = Ms
            }
            as = Ps < 0 ? ss : ss.nextSibling
          }
          if (as == qs.dom.firstChild) return Ps;
          for (; as && !Bq.get(as);) as = as.nextSibling;
          if (!as) return Ps + qs.length;
          for (let ss = 0, Ms = Ps;; ss++) {
            let Ps = qs.children[ss];
            if (Ps.dom == as) return Ms;
            Ms += Ps.length + Ps.breakAfter
          }
        }
      }
      domAtPos(ss, Ms) {
        let {
          tile: qs,
          offset: Ps
        } = this.tile.resolveBlock(ss, Ms);
        return qs.isWidget() ? qs.domPosFor(ss, Ms) : qs.domIn(Ps, Ms)
      }
      inlineDOMNearPos(ss, Ms) {
        let qs, Ps, as = -1,
          Ys = !1,
          bs = -1,
          gs = !1;
        return this.tile.blockTiles(((Ms, vs) => {
          if (Ms.isWidget()) {
            if (32 & Ms.flags && vs >= ss) return !0;
            16 & Ms.flags && (Ys = !0)
          } else {
            let Fs = vs + Ms.length;
            if (vs <= ss && (qs = Ms, as = ss - vs, Ys = Fs < ss), Fs >= ss && !Ps && (Ps = Ms, bs = ss - vs, gs = vs > ss), vs > ss && Ps) return !0
          }
        })), qs || Ps ? (Ys && Ps ? qs = null : gs && qs && (Ps = null), qs && Ms < 0 || !Ps ? qs.domIn(as, Ms) : Ps.domIn(bs, Ms)) : this.domAtPos(ss, Ms)
      }
      coordsAt(ss, Ms) {
        let {
          tile: qs,
          offset: Ps
        } = this.tile.resolveBlock(ss, Ms);
        return qs.isWidget() ? qs.widget instanceof Cq ? null : qs.coordsInWidget(Ps, Ms, !0) : qs.coordsIn(Ps, Ms)
      }
      lineAt(ss, Ms) {
        let {
          tile: qs
        } = this.tile.resolveBlock(ss, Ms);
        return qs.isLine() ? qs : null
      }
      coordsForChar(ss) {
        let {
          tile: Ms,
          offset: qs
        } = this.tile.resolveBlock(ss, 1);
        if (!Ms.isLine()) return null;
        return function ss(Ms, qs) {
          if (Ms.isComposite())
            for (let Ps of Ms.children) {
              if (Ps.length >= qs) {
                let Ms = ss(Ps, qs);
                if (Ms) return Ms
              }
              if ((qs -= Ps.length) < 0) break
            } else if (Ms.isText() && qs < Ms.length) {
              let ss = (0, Ps.ib)(Ms.text, qs);
              if (ss == qs) return null;
              let as = YM(Ms.dom, qs, ss).getClientRects();
              for (let Ms = 0; Ms < as.length; Ms++) {
                let ss = as[Ms];
                if (Ms == as.length - 1 || ss.top < ss.bottom && ss.left < ss.right) return ss
              }
            } return null
        }(Ms, qs)
      }
      measureVisibleLineHeights(ss) {
        let Ms = [],
          {
            from: qs,
            to: Ps
          } = ss,
          as = this.view.contentDOM.clientWidth,
          Ys = as > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1,
          bs = -1,
          gs = this.view.textDirection == XM.LTR,
          vs = 0,
          Fs = (ss, zs, Xs) => {
            for (let ds = 0; ds < ss.children.length && !(zs > Ps); ds++) {
              let Ps = ss.children[ds],
                os = zs + Ps.length,
                Bs = Ps.dom.getBoundingClientRect(),
                {
                  height: Os
                } = Bs;
              if (Xs && !ds && (vs += Bs.top - Xs.top), Ps instanceof Dq) os > qs && Fs(Ps, zs, Bs);
              else if (zs >= qs && (vs > 0 && Ms.push(-vs), Ms.push(Os + vs), vs = 0, Ys)) {
                let ss = Ps.dom.lastChild,
                  Ms = ss ? Cs(ss) : [];
                if (Ms.length) {
                  let ss = Ms[Ms.length - 1],
                    qs = gs ? ss.right - Bs.left : Bs.right - ss.left;
                  qs > bs && (bs = qs, this.minWidth = as, this.minWidthFrom = zs, this.minWidthTo = os)
                }
              }
              Xs && ds == ss.children.length - 1 && (vs += Xs.bottom - Bs.bottom), zs = os + Ps.breakAfter
            }
          };
        return Fs(this.tile, 0, null), Ms
      }
      textDirectionAt(ss) {
        let {
          tile: Ms
        } = this.tile.resolveBlock(ss, 1);
        return "rtl" == getComputedStyle(Ms.dom).direction ? XM.RTL : XM.LTR
      }
      measureTextSize() {
        let ss = this.tile.blockTiles((ss => {
          if (ss.isLine() && ss.children.length && ss.length <= 20) {
            let Ms, qs = 0;
            for (let Ps of ss.children) {
              if (!Ps.isText() || /[^ -~]/.test(Ps.text)) return;
              let ss = Cs(Ps.dom);
              if (1 != ss.length) return;
              qs += ss[0].width, Ms = ss[0].height
            }
            if (qs) return {
              lineHeight: ss.dom.getBoundingClientRect().height,
              charWidth: qs / ss.length,
              textHeight: Ms
            }
          }
        }));
        if (ss) return ss;
        let Ms, qs, Ps, as = document.createElement("div");
        return as.className = "cm-line", as.style.width = "99999px", as.style.position = "absolute", as.textContent = "abc def ghi jkl mno pqr stu", this.view.observer.ignore((() => {
          this.tile.dom.appendChild(as);
          let ss = Cs(as.firstChild)[0];
          Ms = as.getBoundingClientRect().height, qs = ss && ss.width ? ss.width / 27 : 7, Ps = ss && ss.height ? ss.height : Ms, as.remove()
        })), {
          lineHeight: Ms,
          charWidth: qs,
          textHeight: Ps
        }
      }
      computeBlockGapDeco() {
        let ss = [],
          Ms = this.view.viewState;
        for (let qs = 0, Ps = 0;; Ps++) {
          let as = Ps == Ms.viewports.length ? null : Ms.viewports[Ps],
            Ys = as ? as.from - 1 : this.view.state.doc.length;
          if (Ys > qs) {
            let Ps = (Ms.lineBlockAt(Ys).bottom - Ms.lineBlockAt(qs).top) / this.view.scaleY;
            ss.push(Is.replace({
              widget: new Cq(Ps),
              block: !0,
              inclusive: !0,
              isBlockGap: !0
            }).range(qs, Ys))
          }
          if (!as) break;
          qs = as.to + 1
        }
        return Is.set(ss)
      }
      updateDeco() {
        let ss = 1,
          Ms = this.view.state.facet(qq).map((Ms => (this.dynamicDecorationMap[ss++] = "function" == typeof Ms) ? Ms(this.view) : Ms)),
          qs = !1,
          as = this.view.state.facet(aq).map(((ss, Ms) => {
            let Ps = "function" == typeof ss;
            return Ps && (qs = !0), Ps ? ss(this.view) : ss
          }));
        for (as.length && (this.dynamicDecorationMap[ss++] = qs, Ms.push(Ps.F.join(as))), this.AP = [this.editContextFormatting, ...Ms, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco]; ss < this.AP.length;) this.dynamicDecorationMap[ss++] = !1;
        this.blockWrappers = this.view.state.facet(Pq).map((ss => "function" == typeof ss ? ss(this.view) : ss))
      }
      scrollIntoView(ss) {
        var Ms;
        if (ss.isSnapshot) {
          let Ms = this.view.viewState.lineBlockAt(ss.range.head);
          return this.view.scrollDOM.scrollTop = Ms.top - ss.yMargin, void(this.view.scrollDOM.scrollLeft = ss.xMargin)
        }
        for (let zs of this.view.state.facet(CM)) try {
          if (zs(this.view, ss.range, ss)) return !0
        } catch (Fs) {
          uM(this.view.state, Fs, "scroll handler")
        }
        let qs, {
            range: Ps
          } = ss,
          as = this.coordsAt(Ps.head, null !== (Ms = Ps.assoc) && void 0 !== Ms ? Ms : Ps.empty ? 0 : Ps.head > Ps.anchor ? -1 : 1);
        if (!as) return;
        !Ps.empty && (qs = this.coordsAt(Ps.anchor, Ps.anchor > Ps.head ? -1 : 1)) && (as = {
          left: Math.min(as.left, qs.left),
          top: Math.min(as.top, qs.top),
          right: Math.max(as.right, qs.right),
          bottom: Math.max(as.bottom, qs.bottom)
        });
        let Ys = Fq(this.view),
          bs = {
            left: as.left - Ys.left,
            top: as.top - Ys.top,
            right: as.right + Ys.right,
            bottom: as.bottom + Ys.bottom
          },
          {
            offsetWidth: gs,
            offsetHeight: vs
          } = this.view.scrollDOM;
        if (function(ss, Ms, qs, Ps, as, Ys, bs, gs) {
            let vs = ss.ownerDocument,
              Fs = vs.defaultView || window;
            for (let zs = ss, Xs = !1; zs && !Xs;)
              if (1 == zs.nodeType) {
                let ss, ds = zs == vs.body,
                  os = 1,
                  Bs = 1;
                if (ds) ss = rs(Fs);
                else {
                  if (/^(fixed|sticky)$/.test(getComputedStyle(zs).position) && (Xs = !0), zs.scrollHeight <= zs.clientHeight && zs.scrollWidth <= zs.clientWidth) {
                    zs = zs.assignedSlot || zs.parentNode;
                    continue
                  }
                  let Ms = zs.getBoundingClientRect();
                  ({
                    scaleX: os,
                    scaleY: Bs
                  } = ms(zs, Ms)), ss = {
                    left: Ms.left,
                    right: Ms.left + zs.clientWidth * os,
                    top: Ms.top,
                    bottom: Ms.top + zs.clientHeight * Bs
                  }
                }
                let Os = 0,
                  is = 0;
                if ("nearest" == as) Ms.top < ss.top + bs ? (is = Ms.top - (ss.top + bs), qs > 0 && Ms.bottom > ss.bottom + is && (is = Ms.bottom - ss.bottom + bs)) : Ms.bottom > ss.bottom - bs && (is = Ms.bottom - ss.bottom + bs, qs < 0 && Ms.top - is < ss.top && (is = Ms.top - (ss.top + bs)));
                else {
                  let Ps = Ms.bottom - Ms.top,
                    Ys = ss.bottom - ss.top;
                  is = ("center" == as && Ps <= Ys ? Ms.top + Ps / 2 - Ys / 2 : "start" == as || "center" == as && qs < 0 ? Ms.top - bs : Ms.bottom - Ys + bs) - ss.top
                }
                if ("nearest" == Ps ? Ms.left < ss.left + Ys ? (Os = Ms.left - (ss.left + Ys), qs > 0 && Ms.right > ss.right + Os && (Os = Ms.right - ss.right + Ys)) : Ms.right > ss.right - Ys && (Os = Ms.right - ss.right + Ys, qs < 0 && Ms.left < ss.left + Os && (Os = Ms.left - (ss.left + Ys))) : Os = ("center" == Ps ? Ms.left + (Ms.right - Ms.left) / 2 - (ss.right - ss.left) / 2 : "start" == Ps == gs ? Ms.left - Ys : Ms.right - (ss.right - ss.left) + Ys) - ss.left, Os || is)
                  if (ds) Fs.scrollBy(Os, is);
                  else {
                    let ss = 0,
                      qs = 0;
                    if (is) {
                      let ss = zs.scrollTop;
                      zs.scrollTop += is / Bs, qs = (zs.scrollTop - ss) * Bs
                    }
                    if (Os) {
                      let Ms = zs.scrollLeft;
                      zs.scrollLeft += Os / os, ss = (zs.scrollLeft - Ms) * os
                    }
                    Ms = {
                      left: Ms.left - ss,
                      top: Ms.top - qs,
                      right: Ms.right - ss,
                      bottom: Ms.bottom - qs
                    }, ss && Math.abs(ss - Os) < 1 && (Ps = "nearest"), qs && Math.abs(qs - is) < 1 && (as = "nearest")
                  } if (ds) break;
                (Ms.top < ss.top || Ms.bottom > ss.bottom || Ms.left < ss.left || Ms.right > ss.right) && (Ms = {
                  left: Math.max(Ms.left, ss.left),
                  right: Math.min(Ms.right, ss.right),
                  top: Math.max(Ms.top, ss.top),
                  bottom: Math.min(Ms.bottom, ss.bottom)
                }), zs = zs.assignedSlot || zs.parentNode
              } else {
                if (11 != zs.nodeType) break;
                zs = zs.host
              }
          }(this.view.scrollDOM, bs, Ps.head < Ps.anchor ? -1 : 1, ss.x, ss.y, Math.max(Math.min(ss.xMargin, gs), -gs), Math.max(Math.min(ss.yMargin, vs), -vs), this.view.textDirection == XM.LTR), window.visualViewport && window.innerHeight - window.visualViewport.height > 1 && (as.top > window.pageYOffset + window.visualViewport.offsetTop + window.visualViewport.height || as.bottom < window.pageYOffset + window.visualViewport.offsetTop)) {
          let ss = this.view.docView.lineAt(Ps.head, 1);
          ss && ss.dom.scrollIntoView({
            block: "nearest"
          })
        }
      }
      lineHasWidget(ss) {
        let Ms = ss => ss.isWidget() || ss.children.some(Ms);
        return Ms(this.tile.resolveBlock(ss, 1).tile)
      }
      destroy() {
        Aq(this.tile)
      }
    }

    function Aq(ss, Ms) {
      let qs = null === Ms || void 0 === Ms ? void 0 : Ms.get(ss);
      if (1 != qs) {
        null == qs && ss.destroy();
        for (let qs of ss.children) Aq(qs, Ms)
      }
    }

    function fq(ss, Ms) {
      let qs = ss.observer.selectionRange;
      if (!qs.focusNode) return null;
      let Ps = vM(qs.focusNode, qs.focusOffset),
        as = FM(qs.focusNode, qs.focusOffset),
        Ys = Ps || as;
      if (as && Ps && as.node != Ps.node) {
        let Ms = Bq.get(as.node);
        if (!Ms || Ms.isText() && Ms.text != as.node.nodeValue) Ys = as;
        else if (ss.docView.lastCompositionAfterCursor) {
          let ss = Bq.get(Ps.node);
          !ss || ss.isText() && ss.text != Ps.node.nodeValue || (Ys = as)
        }
      }
      if (ss.docView.lastCompositionAfterCursor = Ys != Ps, !Ys) return null;
      let bs = Ms - Ys.offset;
      return {
        from: bs,
        to: bs + Ys.node.nodeValue.length,
        node: Ys.node
      }
    }
    let Rq = class {
      constructor() {
        this.changes = []
      }
      compareRange(ss, Ms) {
        ls(ss, Ms, this.changes)
      }
      comparePoint(ss, Ms) {
        ls(ss, Ms, this.changes)
      }
      boundChange(ss) {
        ls(ss, ss, this.changes)
      }
    };
    class yq {
      constructor() {
        this.changes = []
      }
      compareRange(ss, Ms) {
        ls(ss, Ms, this.changes)
      }
      comparePoint() {}
      boundChange(ss) {
        ls(ss, ss, this.changes)
      }
    }
    class Cq extends Ks {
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

    function eq(ss, Ms, qs) {
      let Ps = ss.lineBlockAt(Ms);
      if (Array.isArray(Ps.type)) {
        let ss;
        for (let as of Ps.type) {
          if (as.from > Ms) break;
          if (!(as.to < Ms)) {
            if (as.from < Ms && as.to > Ms) return as;
            ss && (as.type != ns.Text || ss.type == as.type && !(qs < 0 ? as.from < Ms : as.to > Ms)) || (ss = as)
          }
        }
        return ss || Ps
      }
      return Ps
    }

    function hq(ss, Ms, qs, Ps) {
      let as = ss.state.doc.lineAt(Ms.head),
        Ys = ss.bidiSpans(as),
        bs = ss.textDirectionAt(as.from);
      for (let gs = Ms, vs = null;;) {
        let Ms = HM(as, Ys, bs, gs, qs),
          Fs = pM;
        if (!Ms) {
          if (as.number == (qs ? ss.state.doc.lines : 1)) return gs;
          Fs = "\n", as = ss.state.doc.line(as.number + (qs ? 1 : -1)), Ys = ss.bidiSpans(as), Ms = ss.visualLineSide(as, !qs)
        }
        if (vs) {
          if (!vs(Fs)) return gs
        } else {
          if (!Ps) return Ms;
          vs = Ps(Fs)
        }
        gs = Ms
      }
    }

    function Nq(ss, Ms, qs) {
      for (;;) {
        let Ps = 0;
        for (let as of ss) as.between(Ms - 1, Ms + 1, ((ss, as, Ys) => {
          if (Ms > ss && Ms < as) {
            let Ys = Ps || qs || (Ms - ss < as - Ms ? -1 : 1);
            Ms = Ys < 0 ? ss : as, Ps = Ys
          }
        }));
        if (!Ps) return Ms
      }
    }

    function uq(ss, Ms) {
      let qs = null;
      for (let as = 0; as < Ms.GJ.length; as++) {
        let Ys = Ms.GJ[as],
          bs = null;
        if (Ys.empty) {
          let Ms = Nq(ss, Ys.from, 0);
          Ms != Ys.from && (bs = Ps.k.cursor(Ms, -1))
        } else {
          let Ms = Nq(ss, Ys.from, -1),
            qs = Nq(ss, Ys.to, 1);
          Ms == Ys.from && qs == Ys.to || (bs = Ps.k.range(Ys.from == Ys.anchor ? Ms : qs, Ys.from == Ys.head ? Ms : qs))
        }
        bs && (qs || (qs = Ms.GJ.slice()), qs[as] = bs)
      }
      return qs ? Ps.k.create(qs, Ms.mainIndex) : Ms
    }

    function Vq(ss, Ms, qs) {
      let as = Nq(ss.state.facet(Yq).map((Ms => Ms(ss))), qs.from, Ms.head > qs.from ? -1 : 1);
      return as == qs.from ? qs : Ps.k.cursor(as, as < qs.from ? 1 : -1)
    }
    class wq {
      constructor(ss, Ms) {
        this.pos = ss, this.assoc = Ms
      }
    }

    function rq(ss, Ms, qs, as) {
      let Ys, bs = ss.contentDOM.getBoundingClientRect(),
        gs = bs.top + ss.viewState.paddingTop,
        {
          x: vs,
          y: Fs
        } = Ms,
        zs = Fs - gs;
      for (;;) {
        if (zs < 0) return new wq(0, 1);
        if (zs > ss.viewState.docHeight) return new wq(ss.state.doc.length, -1);
        if (Ys = ss.elementAtHeight(zs), null == as) break;
        if (Ys.type == ns.Text) {
          if (as < 0 ? Ys.to < ss.viewport.from : Ys.from > ss.viewport.to) break;
          let Ms = ss.docView.coordsAt(as < 0 ? Ys.from : Ys.to, as > 0 ? -1 : 1);
          if (Ms && (as < 0 ? Ms.top <= zs + gs : Ms.bottom >= zs + gs)) break
        }
        let Ms = ss.viewState.heightOracle.textHeight / 2;
        zs = as > 0 ? Ys.bottom + Ms : Ys.top - Ms
      }
      if (ss.viewport.from >= Ys.to || ss.viewport.to <= Ys.from) {
        if (qs) return null;
        if (Ys.type == ns.Text) {
          let Ms = function(ss, Ms, qs, as, Ys) {
            let bs = Math.round((as - Ms.left) * ss.defaultCharacterWidth);
            if (ss.lineWrapping && qs.height > 1.5 * ss.defaultLineHeight) {
              let Ms = ss.viewState.heightOracle.textHeight;
              bs += Math.floor((Ys - qs.top - .5 * (ss.defaultLineHeight - Ms)) / Ms) * ss.viewState.heightOracle.lineLength
            }
            let gs = ss.state.sliceDoc(qs.from, qs.to);
            return qs.from + (0, Ps.lb)(gs, bs, ss.state.tabSize)
          }(ss, bs, Ys, vs, Fs);
          return new wq(Ms, Ms == Ys.from ? 1 : -1)
        }
      }
      if (Ys.type != ns.Text) return zs < (Ys.top + Ys.bottom) / 2 ? new wq(Ys.from, 1) : new wq(Ys.to, -1);
      let Xs = ss.docView.lineAt(Ys.from, 2);
      return Xs && Xs.length == Ys.length || (Xs = ss.docView.lineAt(Ys.from, -2)), new jq(ss, vs, Fs, ss.textDirectionAt(Ys.from)).scanTile(Xs, Ys.from)
    }
    class jq {
      constructor(ss, Ms, qs, Ps) {
        this.view = ss, this.x = Ms, this.y = qs, this.baseDir = Ps, this.line = null, this.spans = null
      }
      bidiSpansAt(ss) {
        return (!this.line || this.line.from > ss || this.line.to < ss) && (this.line = this.view.state.doc.lineAt(ss), this.spans = this.view.bidiSpans(this.line)), this
      }
      baseDirAt(ss, Ms) {
        let {
          line: qs,
          spans: Ps
        } = this.bidiSpansAt(ss);
        return Ps[ZM.find(Ps, ss - qs.from, -1, Ms)].level == this.baseDir
      }
      dirAt(ss, Ms) {
        let {
          line: qs,
          spans: Ps
        } = this.bidiSpansAt(ss);
        return Ps[ZM.find(Ps, ss - qs.from, -1, Ms)].dir
      }
      bidiIn(ss, Ms) {
        let {
          spans: qs,
          line: Ps
        } = this.bidiSpansAt(ss);
        return qs.length > 1 || qs.length && (qs[0].level != this.baseDir || qs[0].to + Ps.from < Ms)
      }
      scan(ss, Ms) {
        let qs, Ps, as, Ys = 0,
          bs = ss.length - 1,
          gs = new Set,
          vs = this.bidiIn(ss[0], ss[bs]),
          Fs = -1,
          zs = 1e9;
        ss: for (; Ys < bs;) {
          let Xs = bs - Ys,
            ds = Ys + bs >> 1;
          Ms: if (gs.has(ds)) {
            let ss = Ys + Math.floor(Math.random() * Xs);
            for (let Ms = 0; Ms < Xs; Ms++) {
              if (!gs.has(ss)) {
                ds = ss;
                break Ms
              }
              ss++, ss == bs && (ss = Ys)
            }
            break ss
          } gs.add(ds);
          let os = Ms(ds);
          if (os)
            for (let Ms = 0; Ms < os.length; Ms++) {
              let gs = os[Ms],
                Xs = 0;
              if (!(0 == gs.width && os.length > 1)) {
                if (gs.bottom < this.y)(!qs || qs.bottom < gs.bottom) && (qs = gs), Xs = 1;
                else if (gs.top > this.y)(!Ps || Ps.top > gs.top) && (Ps = gs), Xs = -1;
                else {
                  let ss = gs.left > this.x ? this.x - gs.left : gs.right < this.x ? this.x - gs.right : 0,
                    Ms = Math.abs(ss);
                  Ms < zs && (Fs = ds, zs = Ms, as = gs), ss && (Xs = ss < 0 == (this.baseDir == XM.LTR) ? -1 : 1)
                } - 1 != Xs || vs && !this.baseDirAt(ss[ds], 1) ? 1 != Xs || vs && !this.baseDirAt(ss[ds + 1], -1) || (Ys = ds + 1) : bs = ds
              }
            }
        }
        if (!as) {
          let as = qs && (!Ps || this.y - qs.bottom < Ps.top - this.y) ? qs : Ps;
          return this.y = (as.top + as.bottom) / 2, this.scan(ss, Ms)
        }
        if (zs) {
          if (qs && qs.bottom > as.top) return this.y = qs.bottom - 1, this.scan(ss, Ms);
          if (Ps && Ps.top < as.bottom) return this.y = Ps.top + 1, this.scan(ss, Ms)
        }
        let Xs = (vs ? this.dirAt(ss[Fs], 1) : this.baseDir) == XM.LTR;
        return {
          i: Fs,
          after: this.x > (as.left + as.right) / 2 == Xs
        }
      }
      scanText(ss, Ms) {
        let qs = [];
        for (let Ys = 0; Ys < ss.length; Ys = (0, Ps.ib)(ss.text, Ys)) qs.push(Ms + Ys);
        qs.push(Ms + ss.length);
        let as = this.scan(qs, (Ps => {
          let as = qs[Ps] - Ms,
            Ys = qs[Ps + 1] - Ms;
          return YM(ss.dom, as, Ys).getClientRects()
        }));
        return as.after ? new wq(qs[as.i + 1], -1) : new wq(qs[as.i], 1)
      }
      scanTile(ss, Ms) {
        if (!ss.length) return new wq(Ms, 1);
        if (1 == ss.children.length) {
          let qs = ss.children[0];
          if (qs.isText()) return this.scanText(qs, Ms);
          if (qs.isComposite()) return this.scanTile(qs, Ms)
        }
        let qs = [Ms];
        for (let bs = 0, gs = Ms; bs < ss.children.length; bs++) qs.push(gs += ss.children[bs].length);
        let Ps = this.scan(qs, (Ms => {
            let qs = ss.children[Ms];
            return 48 & qs.flags ? null : (1 == qs.dom.nodeType ? qs.dom : YM(qs.dom, 0, qs.length)).getClientRects()
          })),
          as = ss.children[Ps.i],
          Ys = qs[Ps.i];
        return as.isText() ? this.scanText(as, Ys) : as.isComposite() ? this.scanTile(as, Ys) : Ps.after ? new wq(qs[Ps.i + 1], -1) : new wq(Ys, 1)
      }
    }
    const mq = "\uffff";
    class sP {
      constructor(ss, Ms) {
        this.points = ss, this.view = Ms, this.text = "", this.lineSeparator = Ms.state.facet(Ps.o.lineSeparator)
      }
      append(ss) {
        this.text += ss
      }
      lineBreak() {
        this.text += mq
      }
      readRange(ss, Ms) {
        if (!ss) return this;
        let qs = ss.parentNode;
        for (let Ps = ss;;) {
          this.findPointBefore(qs, Ps);
          let ss = this.text.length;
          this.readNode(Ps);
          let as = Bq.get(Ps),
            Ys = Ps.nextSibling;
          if (Ys == Ms) {
            (null === as || void 0 === as ? void 0 : as.breakAfter) && !Ys && qs != this.view.contentDOM && this.lineBreak();
            break
          }
          let bs = Bq.get(Ys);
          (as && bs ? as.breakAfter : (as ? as.breakAfter : Ns(Ps)) || Ns(Ys) && ("BR" != Ps.nodeName || (null === as || void 0 === as ? void 0 : as.isWidget())) && this.text.length > ss) && !qP(Ys, Ms) && this.lineBreak(), Ps = Ys
        }
        return this.findPointBefore(qs, Ms), this
      }
      readTextNode(ss) {
        let Ms = ss.nodeValue;
        for (let qs of this.points) qs.node == ss && (qs.pos = this.text.length + Math.min(qs.offset, Ms.length));
        for (let qs = 0, Ps = this.lineSeparator ? null : /\r\n?|\n/g;;) {
          let as, Ys = -1,
            bs = 1;
          if (this.lineSeparator ? (Ys = Ms.indexOf(this.lineSeparator, qs), bs = this.lineSeparator.length) : (as = Ps.exec(Ms)) && (Ys = as.index, bs = as[0].length), this.append(Ms.slice(qs, Ys < 0 ? Ms.length : Ys)), Ys < 0) break;
          if (this.lineBreak(), bs > 1)
            for (let Ms of this.points) Ms.node == ss && Ms.pos > this.text.length && (Ms.pos -= bs - 1);
          qs = Ys + bs
        }
      }
      readNode(ss) {
        let Ms = Bq.get(ss),
          qs = Ms && Ms.overrideDOMText;
        if (null != qs) {
          this.findPointInside(ss, qs.length);
          for (let ss = qs.iter(); !ss.next().done;) ss.lineBreak ? this.lineBreak() : this.append(ss.value)
        } else 3 == ss.nodeType ? this.readTextNode(ss) : "BR" == ss.nodeName ? ss.nextSibling && this.lineBreak() : 1 == ss.nodeType && this.readRange(ss.firstChild, null)
      }
      findPointBefore(ss, Ms) {
        for (let qs of this.points) qs.node == ss && ss.childNodes[qs.offset] == Ms && (qs.pos = this.text.length)
      }
      findPointInside(ss, Ms) {
        for (let qs of this.points)(3 == ss.nodeType ? qs.node == ss : ss.contains(qs.node)) && (qs.pos = this.text.length + (MP(ss, qs.node, qs.offset) ? Ms : 0))
      }
    }

    function MP(ss, Ms, qs) {
      for (;;) {
        if (!Ms || qs < Vs(Ms)) return !1;
        if (Ms == ss) return !0;
        qs = hs(Ms) + 1, Ms = Ms.parentNode
      }
    }

    function qP(ss, Ms) {
      let qs;
      for (; ss != Ms && ss; ss = ss.nextSibling) {
        let Ms = Bq.get(ss);
        if (!(null === Ms || void 0 === Ms ? void 0 : Ms.isWidget())) return !1;
        Ms && (qs || (qs = [])).push(Ms)
      }
      if (qs)
        for (let Ps of qs) {
          let ss = Ps.overrideDOMText;
          if (null === ss || void 0 === ss ? void 0 : ss.length) return !1
        }
      return !0
    }
    class PP {
      constructor(ss, Ms) {
        this.node = ss, this.offset = Ms, this.pos = -1
      }
    }
    class aP {
      constructor(ss, Ms, qs, as) {
        this.typeOver = as, this.bounds = null, this.text = "", this.domChanged = Ms > -1;
        let {
          impreciseHead: Ys,
          impreciseAnchor: bs
        } = ss.docView, gs = ss.state.selection;
        if (ss.state.readOnly && Ms > -1) this.newSel = null;
        else if (Ms > -1 && (this.bounds = YP(ss.docView.tile, Ms, qs, 0))) {
          let Ms = Ys || bs ? [] : function(ss) {
              let Ms = [];
              if (ss.root.activeElement != ss.contentDOM) return Ms;
              let {
                anchorNode: qs,
                anchorOffset: Ps,
                focusNode: as,
                focusOffset: Ys
              } = ss.observer.selectionRange;
              qs && (Ms.push(new PP(qs, Ps)), as == qs && Ys == Ps || Ms.push(new PP(as, Ys)));
              return Ms
            }(ss),
            qs = new sP(Ms, ss);
          qs.readRange(this.bounds.startDOM, this.bounds.endDOM), this.text = qs.text, this.newSel = function(ss, Ms) {
            if (0 == ss.length) return null;
            let qs = ss[0].pos,
              as = 2 == ss.length ? ss[1].pos : qs;
            return qs > -1 && as > -1 ? Ps.k.single(qs + Ms, as + Ms) : null
          }(Ms, this.bounds.from)
        } else {
          let Ms = ss.observer.selectionRange,
            qs = Ys && Ys.node == Ms.focusNode && Ys.offset == Ms.focusOffset || !Rs(ss.contentDOM, Ms.focusNode) ? gs.main.head : ss.docView.posFromDOM(Ms.focusNode, Ms.focusOffset),
            as = bs && bs.node == Ms.anchorNode && bs.offset == Ms.anchorOffset || !Rs(ss.contentDOM, Ms.anchorNode) ? gs.main.anchor : ss.docView.posFromDOM(Ms.anchorNode, Ms.anchorOffset),
            vs = ss.viewport;
          if ((Ws.ios || Ws.chrome) && gs.main.empty && qs != as && (vs.from > 0 || vs.to < ss.state.doc.length)) {
            let Ms = Math.min(qs, as),
              Ps = Math.max(qs, as),
              Ys = vs.from - Ms,
              bs = vs.to - Ps;
            0 != Ys && 1 != Ys && 0 != Ms || 0 != bs && -1 != bs && Ps != ss.state.doc.length || (qs = 0, as = ss.state.doc.length)
          }
          if (ss.inputState.composing > -1 && gs.GJ.length > 1) this.newSel = gs.replaceRange(Ps.k.range(as, qs));
          else if (ss.lineWrapping && as == qs && (!gs.main.empty || gs.main.head != qs) && ss.inputState.lastTouchTime > Date.now() - 100) {
            let Ms = ss.coordsAtPos(qs, -1),
              as = 0;
            Ms && (as = ss.inputState.lastTouchY <= Ms.bottom ? -1 : 1), this.newSel = Ps.k.create([Ps.k.cursor(qs, as)])
          } else this.newSel = Ps.k.single(as, qs)
        }
      }
    }

    function YP(ss, Ms, qs, Ps) {
      if (ss.isComposite()) {
        let as = -1,
          Ys = -1,
          bs = -1,
          gs = -1;
        for (let vs = 0, Fs = Ps, zs = Ps; vs < ss.children.length; vs++) {
          let Ps = ss.children[vs],
            Xs = Fs + Ps.length;
          if (Fs < Ms && Xs > qs) return YP(Ps, Ms, qs, Fs);
          if (Xs >= Ms && -1 == as && (as = vs, Ys = Fs), Fs > qs && Ps.dom.parentNode == ss.dom) {
            bs = vs, gs = zs;
            break
          }
          zs = Xs, Fs = Xs + Ps.breakAfter
        }
        return {
          from: Ys,
          to: gs < 0 ? Ps + ss.length : gs,
          startDOM: (as ? ss.children[as - 1].dom.nextSibling : null) || ss.dom.firstChild,
          endDOM: bs < ss.children.length && bs >= 0 ? ss.children[bs].dom : null
        }
      }
      return ss.isText() ? {
        from: Ps,
        to: Ps + ss.length,
        startDOM: ss.dom,
        endDOM: ss.dom.nextSibling
      } : null
    }

    function bP(ss, Ms) {
      let qs, {
          newSel: as
        } = Ms,
        {
          state: Ys
        } = ss,
        bs = Ys.selection.main,
        gs = ss.inputState.lastKeyTime > Date.now() - 100 ? ss.inputState.lastKeyCode : -1;
      if (Ms.bounds) {
        let {
          from: ss,
          to: as
        } = Ms.bounds, vs = bs.from, Fs = null;
        (8 === gs || Ws.android && Ms.text.length < as - ss) && (vs = bs.to, Fs = "end");
        let zs, Xs, ds = Ys.doc.sliceString(ss, as, mq);
        !bs.empty && bs.from >= ss && bs.to <= as && (Ms.typeOver || ds != Ms.text) && ds.slice(0, bs.from - ss) == Ms.text.slice(0, bs.from - ss) && ds.slice(bs.to - ss) == Ms.text.slice(zs = Ms.text.length - (ds.length - (bs.to - ss))) ? qs = {
          from: bs.from,
          to: bs.to,
          insert: Ps.T.of(Ms.text.slice(bs.from - ss, zs).split(mq))
        } : (Xs = vP(ds, Ms.text, vs - ss, Fs)) && (Ws.chrome && 13 == gs && Xs.toB == Xs.from + 2 && Ms.text.slice(Xs.from, Xs.toB) == mq + mq && Xs.toB--, qs = {
          from: ss + Xs.from,
          to: ss + Xs.toA,
          insert: Ps.T.of(Ms.text.slice(Xs.from, Xs.toB).split(mq))
        })
      } else as && (!ss.hasFocus && Ys.facet(VM) || FP(as, bs)) && (as = null);
      if (!qs && !as) return !1;
      if ((Ws.mac || Ws.android) && qs && qs.from == qs.to && qs.from == bs.head - 1 && /^\. ?$/.test(qs.insert.toString()) && "off" == ss.contentDOM.getAttribute("autocorrect") ? (as && 2 == qs.insert.length && (as = Ps.k.single(as.main.anchor - 1, as.main.head - 1)), qs = {
          from: qs.from,
          to: qs.to,
          insert: Ps.T.of([qs.insert.toString().replace(".", " ")])
        }) : Ys.doc.lineAt(bs.from).to < bs.to && ss.docView.lineHasWidget(bs.to) && ss.inputState.insertingTextAt > Date.now() - 50 ? qs = {
          from: bs.from,
          to: bs.to,
          insert: Ys.toText(ss.inputState.insertingText)
        } : Ws.chrome && qs && qs.from == qs.to && qs.from == bs.head && "\n " == qs.insert.toString() && ss.lineWrapping && (as && (as = Ps.k.single(as.main.anchor - 1, as.main.head - 1)), qs = {
          from: bs.from,
          to: bs.to,
          insert: Ps.T.of([" "])
        }), qs) return gP(ss, qs, as, gs);
      if (as && !FP(as, bs)) {
        let Ms = !1,
          qs = "select";
        return ss.inputState.lastSelectionTime > Date.now() - 50 && ("select" == ss.inputState.lastSelectionOrigin && (Ms = !0), qs = ss.inputState.lastSelectionOrigin, "select.pointer" == qs && (as = uq(Ys.facet(Yq).map((Ms => Ms(ss))), as))), ss.dispatch({
          selection: as,
          scrollIntoView: Ms,
          userEvent: qs
        }), !0
      }
      return !1
    }

    function gP(ss, Ms, qs) {
      let as = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1;
      if (Ws.ios && ss.inputState.flushIOSKey(Ms)) return !0;
      let Ys = ss.state.selection.main;
      if (Ws.android && (Ms.to == Ys.to && (Ms.from == Ys.from || Ms.from == Ys.from - 1 && " " == ss.state.sliceDoc(Ms.from, Ys.from)) && 1 == Ms.insert.length && 2 == Ms.insert.lines && bM(ss.contentDOM, "Enter", 13) || (Ms.from == Ys.from - 1 && Ms.to == Ys.to && 0 == Ms.insert.length || 8 == as && Ms.insert.length < Ms.to - Ms.from && Ms.to > Ys.head) && bM(ss.contentDOM, "Backspace", 8) || Ms.from == Ys.from && Ms.to == Ys.to + 1 && 0 == Ms.insert.length && bM(ss.contentDOM, "Delete", 46))) return !0;
      let bs, gs = Ms.insert.toString();
      ss.inputState.composing >= 0 && ss.inputState.composing++;
      let vs = () => bs || (bs = function(ss, Ms, qs) {
        let as, Ys = ss.state,
          bs = Ys.selection.main,
          gs = -1;
        if (Ms.from == Ms.to && Ms.from < bs.from || Ms.from > bs.to) {
          let qs = Ms.from < bs.from ? -1 : 1,
            Ps = qs < 0 ? bs.from : bs.to,
            as = Nq(Ys.facet(Yq).map((Ms => Ms(ss))), Ps, qs);
          Ms.from == as && (gs = as)
        }
        if (gs > -1) as = {
          changes: Ms,
          selection: Ps.k.cursor(Ms.from + Ms.insert.length, -1)
        };
        else if (Ms.from >= bs.from && Ms.to <= bs.to && Ms.to - Ms.from >= (bs.to - bs.from) / 3 && (!qs || qs.main.empty && qs.main.from == Ms.from + Ms.insert.length) && ss.inputState.composing < 0) {
          let qs = bs.from < Ms.from ? Ys.sliceDoc(bs.from, Ms.from) : "",
            Ps = bs.to > Ms.to ? Ys.sliceDoc(Ms.to, bs.to) : "";
          as = Ys.replaceSelection(ss.state.toText(qs + Ms.insert.sliceString(0, void 0, ss.state.lineBreak) + Ps))
        } else {
          let gs = Ys.changes(Ms),
            vs = qs && qs.main.to <= gs.newLength ? qs.main : void 0;
          if (Ys.selection.GJ.length > 1 && (ss.inputState.composing >= 0 || ss.inputState.compositionPendingChange) && Ms.to <= bs.to + 10 && Ms.to >= bs.to - 10) {
            let Fs, zs = ss.state.sliceDoc(Ms.from, Ms.to),
              Xs = qs && fq(ss, qs.main.head);
            if (Xs) {
              let ss = Ms.insert.length - (Ms.to - Ms.from);
              Fs = {
                from: Xs.from,
                to: Xs.to - ss
              }
            } else Fs = ss.state.doc.lineAt(bs.head);
            let ds = bs.to - Ms.to;
            as = Ys.changeByRange((qs => {
              if (qs.from == bs.from && qs.to == bs.to) return {
                changes: gs,
                range: vs || qs.map(gs)
              };
              let as = qs.to - ds,
                Xs = as - zs.length;
              if (ss.state.sliceDoc(Xs, as) != zs || as >= Fs.from && Xs <= Fs.to) return {
                range: qs
              };
              let os = Ys.changes({
                  from: Xs,
                  to: as,
                  insert: Ms.insert
                }),
                Bs = qs.to - bs.to;
              return {
                changes: os,
                range: vs ? Ps.k.range(Math.max(0, vs.anchor + Bs), Math.max(0, vs.head + Bs)) : qs.map(os)
              }
            }))
          } else as = {
            changes: gs,
            selection: vs && Ys.selection.replaceRange(vs)
          }
        }
        let vs = "input.type";
        (ss.composing || ss.inputState.compositionPendingChange && ss.inputState.compositionEndedAt > Date.now() - 50) && (ss.inputState.compositionPendingChange = !1, vs += ".compose", ss.inputState.compositionFirstChange && (vs += ".start", ss.inputState.compositionFirstChange = !1));
        return Ys.update(as, {
          userEvent: vs,
          scrollIntoView: !0
        })
      }(ss, Ms, qs));
      return ss.state.facet(TM).some((qs => qs(ss, Ms.from, Ms.to, gs, vs))) || ss.dispatch(vs()), !0
    }

    function vP(ss, Ms, qs, Ps) {
      let as = Math.min(ss.length, Ms.length),
        Ys = 0;
      for (; Ys < as && ss.charCodeAt(Ys) == Ms.charCodeAt(Ys);) Ys++;
      if (Ys == as && ss.length == Ms.length) return null;
      let bs = ss.length,
        gs = Ms.length;
      for (; bs > 0 && gs > 0 && ss.charCodeAt(bs - 1) == Ms.charCodeAt(gs - 1);) bs--, gs--;
      if ("end" == Ps) {
        qs -= bs + Math.max(0, Ys - Math.min(bs, gs)) - Ys
      }
      if (bs < Ys && ss.length < Ms.length) {
        Ys -= qs <= Ys && qs >= bs ? Ys - qs : 0, gs = Ys + (gs - bs), bs = Ys
      } else if (gs < Ys) {
        Ys -= qs <= Ys && qs >= gs ? Ys - qs : 0, bs = Ys + (bs - gs), gs = Ys
      }
      return {
        from: Ys,
        toA: bs,
        toB: gs
      }
    }

    function FP(ss, Ms) {
      return Ms.head == ss.main.head && Ms.anchor == ss.main.anchor
    }
    class zP {
      setSelectionOrigin(ss) {
        this.lastSelectionOrigin = ss, this.lastSelectionTime = Date.now()
      }
      constructor(ss) {
        this.view = ss, this.lastKeyCode = 0, this.lastKeyTime = 0, this.lastTouchTime = 0, this.lastTouchX = 0, this.lastTouchY = 0, this.lastFocusTime = 0, this.lastScrollTop = 0, this.lastScrollLeft = 0, this.lastWheelEvent = 0, this.pendingIOSKey = void 0, this.tabFocusMode = -1, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastContextMenu = 0, this.scrollHandlers = [], this.handlers = Object.create(null), this.composing = -1, this.compositionFirstChange = null, this.compositionEndedAt = 0, this.compositionPendingKey = !1, this.compositionPendingChange = !1, this.insertingText = "", this.insertingTextAt = 0, this.mouseSelection = null, this.draggedContent = null, this.handleEvent = this.handleEvent.bind(this), this.notifiedFocused = ss.hasFocus, Ws.safari && ss.contentDOM.addEventListener("input", (() => null)), Ws.gecko && function(ss) {
          xP.has(ss) || (xP.add(ss), ss.addEventListener("copy", (() => {})), ss.addEventListener("cut", (() => {})))
        }(ss.contentDOM.ownerDocument)
      }
      handleEvent(ss) {
        (function(ss, Ms) {
          if (!Ms.bubbles) return !0;
          if (Ms.defaultPrevented) return !1;
          for (let qs, Ps = Ms.target; Ps != ss.contentDOM; Ps = Ps.parentNode)
            if (!Ps || 11 == Ps.nodeType || (qs = Bq.get(Ps)) && qs.isWidget() && !qs.isHidden && qs.widget.ignoreEvent(Ms)) return !1;
          return !0
        })(this.view, ss) && !this.ignoreDuringComposition(ss) && ("keydown" == ss.type && this.keydown(ss) || (0 != this.view.updateState ? Promise.resolve().then((() => this.runHandlers(ss.type, ss))) : this.runHandlers(ss.type, ss)))
      }
      runHandlers(ss, Ms) {
        let qs = this.handlers[ss];
        if (qs) {
          for (let ss of qs.observers) ss(this.view, Ms);
          for (let ss of qs.handlers) {
            if (Ms.defaultPrevented) break;
            if (ss(this.view, Ms)) {
              Ms.preventDefault();
              break
            }
          }
        }
      }
      ensureHandlers(ss) {
        let Ms = dP(ss),
          qs = this.handlers,
          Ps = this.view.contentDOM;
        for (let as in Ms)
          if ("scroll" != as) {
            let ss = !Ms[as].handlers.length,
              Ys = qs[as];
            Ys && ss != !Ys.handlers.length && (Ps.removeEventListener(as, this.handleEvent), Ys = null), Ys || Ps.addEventListener(as, this.handleEvent, {
              passive: ss
            })
          } for (let as in qs) "scroll" == as || Ms[as] || Ps.removeEventListener(as, this.handleEvent);
        this.handlers = Ms
      }
      keydown(ss) {
        if (this.lastKeyCode = ss.keyCode, this.lastKeyTime = Date.now(), 9 == ss.keyCode && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)) return !0;
        if (this.tabFocusMode > 0 && 27 != ss.keyCode && OP.indexOf(ss.keyCode) < 0 && (this.tabFocusMode = -1), Ws.android && Ws.chrome && !ss.synthetic && (13 == ss.keyCode || 8 == ss.keyCode)) return this.view.observer.delayAndroidKey(ss.key, ss.keyCode), !0;
        let Ms;
        return !Ws.ios || ss.synthetic || ss.altKey || ss.metaKey || ss.shiftKey || !((Ms = oP.find((Ms => Ms.keyCode == ss.keyCode))) && !ss.ctrlKey || BP.indexOf(ss.key) > -1 && ss.ctrlKey) ? (229 != ss.keyCode && this.view.observer.forceFlush(), !1) : (this.pendingIOSKey = Ms || ss, setTimeout((() => this.flushIOSKey()), 250), !0)
      }
      flushIOSKey(ss) {
        let Ms = this.pendingIOSKey;
        return !!Ms && (!("Enter" == Ms.key && ss && ss.from < ss.to && /^\S+$/.test(ss.insert.toString())) && (this.pendingIOSKey = void 0, bM(this.view.contentDOM, Ms.key, Ms.keyCode, Ms instanceof KeyboardEvent ? Ms : void 0)))
      }
      ignoreDuringComposition(ss) {
        return !(!/^key/.test(ss.type) || ss.synthetic) && (this.composing > 0 || !!(Ws.safari && !Ws.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100) && (this.compositionPendingKey = !1, !0))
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

    function XP(ss, Ms) {
      return (qs, Ps) => {
        try {
          return Ms.call(ss, Ps, qs)
        } catch (as) {
          uM(qs.state, as)
        }
      }
    }

    function dP(ss) {
      let Ms = Object.create(null);

      function qs(ss) {
        return Ms[ss] || (Ms[ss] = {
          observers: [],
          handlers: []
        })
      }
      for (let Ps of ss) {
        let ss = Ps.spec,
          Ms = ss && ss.plugin.domEventHandlers,
          as = ss && ss.plugin.domEventObservers;
        if (Ms)
          for (let Ys in Ms) {
            let ss = Ms[Ys];
            ss && qs(Ys).handlers.push(XP(Ps.value, ss))
          }
        if (as)
          for (let Ys in as) {
            let ss = as[Ys];
            ss && qs(Ys).observers.push(XP(Ps.value, ss))
          }
      }
      for (let Ps in DP) qs(Ps).handlers.push(DP[Ps]);
      for (let Ps in tP) qs(Ps).observers.push(tP[Ps]);
      return Ms
    }
    const oP = [{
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
      BP = "dthko",
      OP = [16, 17, 18, 20, 91, 92, 224, 225];

    function JP(ss) {
      return .7 * Math.max(0, ss) + 8
    }
    class iP {
      constructor(ss, Ms, qs, as) {
        this.view = ss, this.startEvent = Ms, this.style = qs, this.mustSelect = as, this.scrollSpeed = {
          x: 0,
          y: 0
        }, this.scrolling = -1, this.lastEvent = Ms, this.scrollParents = sM(ss.contentDOM), this.atoms = ss.state.facet(Yq).map((Ms => Ms(ss)));
        let Ys = ss.contentDOM.ownerDocument;
        Ys.addEventListener("mousemove", this.move = this.move.bind(this)), Ys.addEventListener("mouseup", this.up = this.up.bind(this)), this.extend = Ms.shiftKey, this.multiple = ss.state.facet(Ps.o.allowMultipleSelections) && function(ss, Ms) {
          let qs = ss.state.facet(nM);
          return qs.length ? qs[0](Ms) : Ws.mac ? Ms.metaKey : Ms.ctrlKey
        }(ss, Ms), this.dragging = !(! function(ss, Ms) {
          let {
            main: qs
          } = ss.state.selection;
          if (qs.empty) return !1;
          let Ps = fs(ss.root);
          if (!Ps || 0 == Ps.rangeCount) return !0;
          let as = Ps.getRangeAt(0).getClientRects();
          for (let Ys = 0; Ys < as.length; Ys++) {
            let ss = as[Ys];
            if (ss.left <= Ms.clientX && ss.right >= Ms.clientX && ss.top <= Ms.clientY && ss.bottom >= Ms.clientY) return !0
          }
          return !1
        }(ss, Ms) || 1 != pP(Ms)) && null
      }
      start(ss) {
        !1 === this.dragging && this.select(ss)
      }
      move(ss) {
        if (0 == ss.buttons) return this.destroy();
        if (this.dragging || null == this.dragging && (Ms = this.startEvent, qs = ss, Math.max(Math.abs(Ms.clientX - qs.clientX), Math.abs(Ms.clientY - qs.clientY)) < 10)) return;
        var Ms, qs;
        this.select(this.lastEvent = ss);
        let Ps = 0,
          as = 0,
          Ys = 0,
          bs = 0,
          gs = this.view.win.innerWidth,
          vs = this.view.win.innerHeight;
        this.scrollParents.x && ({
          left: Ys,
          right: gs
        } = this.scrollParents.x.getBoundingClientRect()), this.scrollParents.y && ({
          top: bs,
          bottom: vs
        } = this.scrollParents.y.getBoundingClientRect());
        let Fs = Fq(this.view);
        ss.clientX - Fs.left <= Ys + 6 ? Ps = -JP(Ys - ss.clientX) : ss.clientX + Fs.right >= gs - 6 && (Ps = JP(ss.clientX - gs)), ss.clientY - Fs.top <= bs + 6 ? as = -JP(bs - ss.clientY) : ss.clientY + Fs.bottom >= vs - 6 && (as = JP(ss.clientY - vs)), this.setScrollSpeed(Ps, as)
      }
      up(ss) {
        null == this.dragging && this.select(this.lastEvent), this.dragging || ss.preventDefault(), this.destroy()
      }
      destroy() {
        this.setScrollSpeed(0, 0);
        let ss = this.view.contentDOM.ownerDocument;
        ss.removeEventListener("mousemove", this.move), ss.removeEventListener("mouseup", this.up), this.view.inputState.mouseSelection = this.view.inputState.draggedContent = null
      }
      setScrollSpeed(ss, Ms) {
        this.scrollSpeed = {
          x: ss,
          y: Ms
        }, ss || Ms ? this.scrolling < 0 && (this.scrolling = setInterval((() => this.scroll()), 50)) : this.scrolling > -1 && (clearInterval(this.scrolling), this.scrolling = -1)
      }
      scroll() {
        let {
          x: ss,
          y: Ms
        } = this.scrollSpeed;
        ss && this.scrollParents.x && (this.scrollParents.x.scrollLeft += ss, ss = 0), Ms && this.scrollParents.y && (this.scrollParents.y.scrollTop += Ms, Ms = 0), (ss || Ms) && this.view.win.scrollBy(ss, Ms), !1 === this.dragging && this.select(this.lastEvent)
      }
      select(ss) {
        let {
          view: Ms
        } = this, qs = uq(this.atoms, this.style.get(ss, this.extend, this.multiple));
        !this.mustSelect && qs.eq(Ms.state.selection, !1 === this.dragging) || this.view.dispatch({
          selection: qs,
          userEvent: "select.pointer"
        }), this.mustSelect = !1
      }
      update(ss) {
        ss.transactions.some((ss => ss.isUserEvent("input.type"))) ? this.destroy() : this.style.update(ss) && setTimeout((() => this.select(this.lastEvent)), 20)
      }
    }
    const DP = Object.create(null),
      tP = Object.create(null),
      GP = Ws.ie && Ws.ie_version < 15 || Ws.ios && Ws.webkit_version < 604;

    function ZP(ss, Ms, qs) {
      for (let Ps of ss.facet(Ms)) qs = Ps(qs, ss);
      return qs
    }

    function UP(ss, Ms) {
      Ms = ZP(ss.state, AM, Ms);
      let qs, {
          state: as
        } = ss,
        Ys = 1,
        bs = as.toText(Ms),
        gs = bs.lines == as.selection.GJ.length;
      if (null != KP && as.selection.GJ.every((ss => ss.empty)) && KP == bs.toString()) {
        let ss = -1;
        qs = as.changeByRange((qs => {
          let vs = as.doc.lineAt(qs.from);
          if (vs.from == ss) return {
            range: qs
          };
          ss = vs.from;
          let Fs = as.toText((gs ? bs.line(Ys++).text : Ms) + as.lineBreak);
          return {
            changes: {
              from: vs.from,
              insert: Fs
            },
            range: Ps.k.cursor(qs.from + Fs.length)
          }
        }))
      } else qs = gs ? as.changeByRange((ss => {
        let Ms = bs.line(Ys++);
        return {
          changes: {
            from: ss.from,
            to: ss.to,
            insert: Ms.text
          },
          range: Ps.k.cursor(ss.from + Ms.length)
        }
      })) : as.replaceSelection(bs);
      ss.dispatch(qs, {
        userEvent: "input.paste",
        scrollIntoView: !0
      })
    }

    function QP(ss, Ms, qs, as) {
      if (1 == as) return Ps.k.cursor(Ms, qs);
      if (2 == as) return function(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          as = ss.charCategorizer(Ms),
          Ys = ss.doc.lineAt(Ms),
          bs = Ms - Ys.from;
        if (0 == Ys.length) return Ps.k.cursor(Ms);
        0 == bs ? qs = 1 : bs == Ys.length && (qs = -1);
        let gs = bs,
          vs = bs;
        qs < 0 ? gs = (0, Ps.ib)(Ys.text, bs, !1) : vs = (0, Ps.ib)(Ys.text, bs);
        let Fs = as(Ys.text.slice(gs, vs));
        for (; gs > 0;) {
          let ss = (0, Ps.ib)(Ys.text, gs, !1);
          if (as(Ys.text.slice(ss, gs)) != Fs) break;
          gs = ss
        }
        for (; vs < Ys.length;) {
          let ss = (0, Ps.ib)(Ys.text, vs);
          if (as(Ys.text.slice(vs, ss)) != Fs) break;
          vs = ss
        }
        return Ps.k.range(gs + Ys.from, vs + Ys.from)
      }(ss.state, Ms, qs);
      {
        let as = ss.docView.lineAt(Ms, qs),
          Ys = ss.state.doc.lineAt(as ? as.posAtEnd : Ms),
          bs = as ? as.posAtStart : Ys.from,
          gs = as ? as.posAtEnd : Ys.to;
        return gs < ss.state.doc.length && gs == Ys.to && gs++, Ps.k.range(bs, gs)
      }
    }
    tP.scroll = ss => {
      ss.inputState.lastScrollTop = ss.scrollDOM.scrollTop, ss.inputState.lastScrollLeft = ss.scrollDOM.scrollLeft
    }, tP.wheel = tP.mousewheel = ss => {
      ss.inputState.lastWheelEvent = Date.now()
    }, DP.keydown = (ss, Ms) => (ss.inputState.setSelectionOrigin("select"), 27 == Ms.keyCode && 0 != ss.inputState.tabFocusMode && (ss.inputState.tabFocusMode = Date.now() + 2e3), !1), tP.touchstart = (ss, Ms) => {
      let qs = ss.inputState,
        Ps = Ms.targetTouches[0];
      qs.lastTouchTime = Date.now(), Ps && (qs.lastTouchX = Ps.clientX, qs.lastTouchY = Ps.clientY), qs.setSelectionOrigin("select.pointer")
    }, tP.touchmove = ss => {
      ss.inputState.setSelectionOrigin("select.pointer")
    }, DP.mousedown = (ss, Ms) => {
      if (ss.observer.flush(), ss.inputState.lastTouchTime > Date.now() - 2e3) return !1;
      let qs = null;
      for (let Ps of ss.state.facet(kM))
        if (qs = Ps(ss, Ms), qs) break;
      if (qs || 0 != Ms.button || (qs = function(ss, Ms) {
          let qs = ss.posAndSideAtCoords({
              x: Ms.clientX,
              y: Ms.clientY
            }, !1),
            as = pP(Ms),
            Ys = ss.state.selection;
          return {
            update(ss) {
              ss.docChanged && (qs.pos = ss.changes.mapPos(qs.pos), Ys = Ys.map(ss.changes))
            },
            get(Ms, bs, gs) {
              let vs, Fs = ss.posAndSideAtCoords({
                  x: Ms.clientX,
                  y: Ms.clientY
                }, !1),
                zs = QP(ss, Fs.pos, Fs.assoc, as);
              if (qs.pos != Fs.pos && !bs) {
                let Ms = QP(ss, qs.pos, qs.assoc, as),
                  Ys = Math.min(Ms.from, zs.from),
                  bs = Math.max(Ms.to, zs.to);
                zs = Ys < zs.from ? Ps.k.range(Ys, bs, zs.assoc) : Ps.k.range(bs, Ys, zs.assoc)
              }
              return bs ? Ys.replaceRange(Ys.main.extend(zs.from, zs.to, zs.assoc)) : gs && 1 == as && Ys.GJ.length > 1 && (vs = function(ss, Ms) {
                for (let qs = 0; qs < ss.GJ.length; qs++) {
                  let {
                    from: as,
                    to: Ys
                  } = ss.GJ[qs];
                  if (as <= Ms && Ys >= Ms) return Ps.k.create(ss.GJ.slice(0, qs).concat(ss.GJ.slice(qs + 1)), ss.mainIndex == qs ? 0 : ss.mainIndex - (ss.mainIndex > qs ? 1 : 0))
                }
                return null
              }(Ys, Fs.pos)) ? vs : gs ? Ys.addRange(zs) : Ps.k.create([zs])
            }
          }
        }(ss, Ms)), qs) {
        let Ps = !ss.hasFocus;
        ss.inputState.startMouseSelection(new iP(ss, Ms, qs, Ps)), Ps && ss.observer.ignore((() => {
          aM(ss.contentDOM);
          let Ms = ss.root.activeElement;
          Ms && !Ms.contains(ss.contentDOM) && Ms.blur()
        }));
        let as = ss.inputState.mouseSelection;
        if (as) return as.start(Ms), !1 === as.dragging
      } else ss.inputState.setSelectionOrigin("select.pointer");
      return !1
    };
    const WP = Ws.ie && Ws.ie_version <= 11;
    let EP = null,
      cP = 0,
      SP = 0;

    function pP(ss) {
      if (!WP) return ss.detail;
      let Ms = EP,
        qs = SP;
      return EP = ss, SP = Date.now(), cP = !Ms || qs > Date.now() - 400 && Math.abs(Ms.clientX - ss.clientX) < 2 && Math.abs(Ms.clientY - ss.clientY) < 2 ? (cP + 1) % 3 : 1
    }

    function HP(ss, Ms, qs, Ps) {
      if (!(qs = ZP(ss.state, AM, qs))) return;
      let as = ss.posAtCoords({
          x: Ms.clientX,
          y: Ms.clientY
        }, !1),
        {
          draggedContent: Ys
        } = ss.inputState,
        bs = Ps && Ys && function(ss, Ms) {
          let qs = ss.state.facet(IM);
          return qs.length ? qs[0](Ms) : Ws.mac ? !Ms.altKey : !Ms.ctrlKey
        }(ss, Ms) ? {
          from: Ys.from,
          to: Ys.to
        } : null,
        gs = {
          from: as,
          insert: qs
        },
        vs = ss.state.changes(bs ? [bs, gs] : gs);
      ss.focus(), ss.dispatch({
        changes: vs,
        selection: {
          anchor: vs.mapPos(as, -1),
          head: vs.mapPos(as, 1)
        },
        userEvent: bs ? "move.drop" : "input.drop"
      }), ss.inputState.draggedContent = null
    }
    DP.dragstart = (ss, Ms) => {
      let {
        selection: {
          main: qs
        }
      } = ss.state;
      if (Ms.target.draggable) {
        let as = ss.docView.tile.nearest(Ms.target);
        if (as && as.isWidget()) {
          let ss = as.posAtStart,
            Ms = ss + as.length;
          (ss >= qs.to || Ms <= qs.from) && (qs = Ps.k.range(ss, Ms))
        }
      }
      let {
        inputState: as
      } = ss;
      return as.mouseSelection && (as.mouseSelection.dragging = !0), as.draggedContent = qs, Ms.dataTransfer && (Ms.dataTransfer.setData("Text", ZP(ss.state, fM, ss.state.sliceDoc(qs.from, qs.to))), Ms.dataTransfer.effectAllowed = "copyMove"), !1
    }, DP.dragend = ss => (ss.inputState.draggedContent = null, !1), DP.drop = (ss, Ms) => {
      if (!Ms.dataTransfer) return !1;
      if (ss.state.readOnly) return !0;
      let qs = Ms.dataTransfer.files;
      if (qs && qs.length) {
        let Ps = Array(qs.length),
          as = 0,
          Ys = () => {
            ++as == qs.length && HP(ss, Ms, Ps.filter((ss => null != ss)).join(ss.state.lineBreak), !1)
          };
        for (let ss = 0; ss < qs.length; ss++) {
          let Ms = new FileReader;
          Ms.onerror = Ys, Ms.onload = () => {
            /[\x00-\x08\x0e-\x1f]{2}/.test(Ms.result) || (Ps[ss] = Ms.result), Ys()
          }, Ms.readAsText(qs[ss])
        }
        return !0
      } {
        let qs = Ms.dataTransfer.getData("Text");
        if (qs) return HP(ss, Ms, qs, !0), !0
      }
      return !1
    }, DP.paste = (ss, Ms) => {
      if (ss.state.readOnly) return !0;
      ss.observer.flush();
      let qs = GP ? null : Ms.clipboardData;
      return qs ? (UP(ss, qs.getData("text/plain") || qs.getData("text/uri-list")), !0) : (function(ss) {
        let Ms = ss.dom.parentNode;
        if (!Ms) return;
        let qs = Ms.appendChild(document.createElement("textarea"));
        qs.style.cssText = "position: fixed; left: -10000px; top: 10px", qs.focus(), setTimeout((() => {
          ss.focus(), qs.remove(), UP(ss, qs.value)
        }), 50)
      }(ss), !1)
    };
    let KP = null;
    DP.copy = DP.cut = (ss, Ms) => {
      if (!ys(ss.contentDOM, ss.observer.selectionRange)) return !1;
      let {
        text: qs,
        GJ: Ps,
        linewise: as
      } = function(ss) {
        let Ms = [],
          qs = [],
          Ps = !1;
        for (let as of ss.selection.GJ) as.empty || (Ms.push(ss.sliceDoc(as.from, as.to)), qs.push(as));
        if (!Ms.length) {
          let as = -1;
          for (let {
              from: Ps
            }
            of ss.selection.GJ) {
            let Ys = ss.doc.lineAt(Ps);
            Ys.number > as && (Ms.push(Ys.text), qs.push({
              from: Ys.from,
              to: Math.min(ss.doc.length, Ys.to + 1)
            })), as = Ys.number
          }
          Ps = !0
        }
        return {
          text: ZP(ss, fM, Ms.join(ss.lineBreak)),
          GJ: qs,
          linewise: Ps
        }
      }(ss.state);
      if (!qs && !as) return !1;
      KP = as ? qs : null, "cut" != Ms.type || ss.state.readOnly || ss.dispatch({
        changes: Ps,
        scrollIntoView: !0,
        userEvent: "delete.cut"
      });
      let Ys = GP ? null : Ms.clipboardData;
      return Ys ? (Ys.clearData(), Ys.setData("text/plain", qs), !0) : (function(ss, Ms) {
        let qs = ss.dom.parentNode;
        if (!qs) return;
        let Ps = qs.appendChild(document.createElement("textarea"));
        Ps.style.cssText = "position: fixed; left: -10000px; top: 10px", Ps.value = Ms, Ps.focus(), Ps.selectionEnd = Ms.length, Ps.selectionStart = 0, setTimeout((() => {
          Ps.remove(), ss.focus()
        }), 50)
      }(ss, qs), !1)
    };
    const nP = Ps.d.define();

    function IP(ss, Ms) {
      let qs = [];
      for (let Ps of ss.facet(lM)) {
        let as = Ps(ss, Ms);
        as && qs.push(as)
      }
      return qs.length ? ss.update({
        effects: qs,
        annotations: nP.of(!0)
      }) : null
    }

    function kP(ss) {
      setTimeout((() => {
        let Ms = ss.hasFocus;
        if (Ms != ss.inputState.notifiedFocused) {
          let qs = IP(ss.state, Ms);
          qs ? ss.dispatch(qs) : ss.update([])
        }
      }), 10)
    }
    tP.focus = ss => {
      ss.inputState.lastFocusTime = Date.now(), ss.scrollDOM.scrollTop || !ss.inputState.lastScrollTop && !ss.inputState.lastScrollLeft || (ss.scrollDOM.scrollTop = ss.inputState.lastScrollTop, ss.scrollDOM.scrollLeft = ss.inputState.lastScrollLeft), kP(ss)
    }, tP.blur = ss => {
      ss.observer.clearSelectionRange(), kP(ss)
    }, tP.compositionstart = tP.compositionupdate = ss => {
      ss.observer.editContext || (null == ss.inputState.compositionFirstChange && (ss.inputState.compositionFirstChange = !0), ss.inputState.composing < 0 && (ss.inputState.composing = 0))
    }, tP.compositionend = ss => {
      ss.observer.editContext || (ss.inputState.composing = -1, ss.inputState.compositionEndedAt = Date.now(), ss.inputState.compositionPendingKey = !0, ss.inputState.compositionPendingChange = ss.observer.pendingRecords().length > 0, ss.inputState.compositionFirstChange = null, Ws.chrome && Ws.android ? ss.observer.flushSoon() : ss.inputState.compositionPendingChange ? Promise.resolve().then((() => ss.observer.flush())) : setTimeout((() => {
        ss.inputState.composing < 0 && ss.docView.hasComposition && ss.update([])
      }), 50))
    }, tP.contextmenu = ss => {
      ss.inputState.lastContextMenu = Date.now()
    }, DP.beforeinput = (ss, Ms) => {
      var qs, Ps;
      if ("insertText" != Ms.inputType && "insertCompositionText" != Ms.inputType || (ss.inputState.insertingText = Ms.data, ss.inputState.insertingTextAt = Date.now()), "insertReplacementText" == Ms.inputType && ss.observer.editContext) {
        let Ps = null === (qs = Ms.dataTransfer) || void 0 === qs ? void 0 : qs.getData("text/plain"),
          as = Ms.getTargetRanges();
        if (Ps && as.length) {
          let Ms = as[0],
            qs = ss.posAtDOM(Ms.startContainer, Ms.startOffset),
            Ys = ss.posAtDOM(Ms.endContainer, Ms.endOffset);
          return gP(ss, {
            from: qs,
            to: Ys,
            insert: ss.state.toText(Ps)
          }, null), !0
        }
      }
      let as;
      if (Ws.chrome && Ws.android && (as = oP.find((ss => ss.inputType == Ms.inputType))) && (ss.observer.delayAndroidKey(as.key, as.keyCode), "Backspace" == as.key || "Delete" == as.key)) {
        let Ms = (null === (Ps = window.visualViewport) || void 0 === Ps ? void 0 : Ps.height) || 0;
        setTimeout((() => {
          var qs;
          ((null === (qs = window.visualViewport) || void 0 === qs ? void 0 : qs.height) || 0) > Ms + 10 && ss.hasFocus && (ss.contentDOM.blur(), ss.focus())
        }), 100)
      }
      return Ws.ios && "deleteContentForward" == Ms.inputType && ss.observer.flushSoon(), Ws.safari && "insertText" == Ms.inputType && ss.inputState.composing >= 0 && setTimeout((() => tP.compositionend(ss, Ms)), 20), !1
    };
    const xP = new Set;
    const LP = ["pre-wrap", "normal", "pre-line", "break-spaces"];
    let TP = !1;

    function lP() {
      TP = !1
    }
    class AP {
      constructor(ss) {
        this.lineWrapping = ss, this.doc = Ps.T.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
      }
      heightForGap(ss, Ms) {
        let qs = this.doc.lineAt(Ms).number - this.doc.lineAt(ss).number + 1;
        return this.lineWrapping && (qs += Math.max(0, Math.ceil((Ms - ss - qs * this.lineLength * .5) / this.lineLength))), this.lineHeight * qs
      }
      heightForLine(ss) {
        if (!this.lineWrapping) return this.lineHeight;
        return (1 + Math.max(0, Math.ceil((ss - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight
      }
      setDoc(ss) {
        return this.doc = ss, this
      }
      mustRefreshForWrapping(ss) {
        return LP.indexOf(ss) > -1 != this.lineWrapping
      }
      mustRefreshForHeights(ss) {
        let Ms = !1;
        for (let qs = 0; qs < ss.length; qs++) {
          let Ps = ss[qs];
          Ps < 0 ? qs++ : this.heightSamples[Math.floor(10 * Ps)] || (Ms = !0, this.heightSamples[Math.floor(10 * Ps)] = !0)
        }
        return Ms
      }
      refresh(ss, Ms, qs, Ps, as, Ys) {
        let bs = LP.indexOf(ss) > -1,
          gs = Math.abs(Ms - this.lineHeight) > .3 || this.lineWrapping != bs || Math.abs(qs - this.charWidth) > .1;
        if (this.lineWrapping = bs, this.lineHeight = Ms, this.charWidth = qs, this.textHeight = Ps, this.lineLength = as, gs) {
          this.heightSamples = {};
          for (let ss = 0; ss < Ys.length; ss++) {
            let Ms = Ys[ss];
            Ms < 0 ? ss++ : this.heightSamples[Math.floor(10 * Ms)] = !0
          }
        }
        return gs
      }
    }
    class fP {
      constructor(ss, Ms) {
        this.from = ss, this.heights = Ms, this.index = 0
      }
      get more() {
        return this.index < this.heights.length
      }
    }
    class RP {
      constructor(ss, Ms, qs, Ps, as) {
        this.from = ss, this.length = Ms, this.top = qs, this.height = Ps, this._content = as
      }
      get type() {
        return "number" == typeof this._content ? ns.Text : Array.isArray(this._content) ? this._content : this._content.type
      }
      get to() {
        return this.from + this.length
      }
      get bottom() {
        return this.top + this.height
      }
      get widget() {
        return this._content instanceof Ls ? this._content.widget : null
      }
      get widgetLineBreaks() {
        return "number" == typeof this._content ? this._content : 0
      }
      join(ss) {
        let Ms = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(ss._content) ? ss._content : [ss]);
        return new RP(this.from, this.length + ss.length, this.top, this.height + ss.height, Ms)
      }
    }
    var yP = function(ss) {
      return ss[ss.ByPos = 0] = "ByPos", ss[ss.ByHeight = 1] = "ByHeight", ss[ss.ByPosNoHeight = 2] = "ByPosNoHeight", ss
    }(yP || (yP = {}));
    const CP = .001;
    class eP {
      constructor(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.length = ss, this.height = Ms, this.flags = qs
      }
      get outdated() {
        return (2 & this.flags) > 0
      }
      set outdated(ss) {
        this.flags = (ss ? 2 : 0) | -3 & this.flags
      }
      setHeight(ss) {
        this.height != ss && (Math.abs(this.height - ss) > CP && (TP = !0), this.height = ss)
      }
      replace(ss, Ms, qs) {
        return eP.of(qs)
      }
      decomposeLeft(ss, Ms) {
        Ms.push(this)
      }
      decomposeRight(ss, Ms) {
        Ms.push(this)
      }
      applyChanges(ss, Ms, qs, Ps) {
        let as = this,
          Ys = qs.doc;
        for (let bs = Ps.length - 1; bs >= 0; bs--) {
          let {
            fromA: gs,
            toA: vs,
            fromB: Fs,
            toB: zs
          } = Ps[bs], Xs = as.lineAt(gs, yP.ByPosNoHeight, qs.setDoc(Ms), 0, 0), ds = Xs.to >= vs ? Xs : as.lineAt(vs, yP.ByPosNoHeight, qs, 0, 0);
          for (zs += ds.to - vs, vs = ds.to; bs > 0 && Xs.from <= Ps[bs - 1].toA;) gs = Ps[bs - 1].fromA, Fs = Ps[bs - 1].fromB, bs--, gs < Xs.from && (Xs = as.lineAt(gs, yP.ByPosNoHeight, qs, 0, 0));
          Fs += Xs.from - gs, gs = Xs.from;
          let os = mP.build(qs.setDoc(Ys), ss, Fs, zs);
          as = hP(as, as.replace(gs, vs, os))
        }
        return as.updateHeight(qs, 0)
      }
      static empty() {
        return new VP(0, 0, 0)
      }
      static of (ss) {
        if (1 == ss.length) return ss[0];
        let Ms = 0,
          qs = ss.length,
          Ps = 0,
          as = 0;
        for (;;)
          if (Ms == qs)
            if (Ps > 2 * as) {
              let as = ss[Ms - 1];
              as.break ? ss.splice(--Ms, 1, as.left, null, as.right) : ss.splice(--Ms, 1, as.left, as.right), qs += 1 + as.break, Ps -= as.size
            } else {
              if (!(as > 2 * Ps)) break;
              {
                let Ms = ss[qs];
                Ms.break ? ss.splice(qs, 1, Ms.left, null, Ms.right) : ss.splice(qs, 1, Ms.left, Ms.right), qs += 2 + Ms.break, as -= Ms.size
              }
            }
        else if (Ps < as) {
          let qs = ss[Ms++];
          qs && (Ps += qs.size)
        } else {
          let Ms = ss[--qs];
          Ms && (as += Ms.size)
        }
        let Ys = 0;
        return null == ss[Ms - 1] ? (Ys = 1, Ms--) : null == ss[Ms] && (Ys = 1, qs++), new rP(eP.of(ss.slice(0, Ms)), Ys, eP.of(ss.slice(qs)))
      }
    }

    function hP(ss, Ms) {
      return ss == Ms ? ss : (ss.constructor != Ms.constructor && (TP = !0), Ms)
    }
    eP.prototype.size = 1;
    const NP = Is.replace({});
    class uP extends eP {
      constructor(ss, Ms, qs) {
        super(ss, Ms), this.deco = qs, this.spaceAbove = 0
      }
      mainBlock(ss, Ms) {
        return new RP(Ms, this.length, ss + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0)
      }
      blockAt(ss, Ms, qs, Ps) {
        return this.spaceAbove && ss < qs + this.spaceAbove ? new RP(Ps, 0, qs, this.spaceAbove, NP) : this.mainBlock(qs, Ps)
      }
      lineAt(ss, Ms, qs, Ps, as) {
        let Ys = this.mainBlock(Ps, as);
        return this.spaceAbove ? this.blockAt(0, qs, Ps, as).join(Ys) : Ys
      }
      forEachLine(ss, Ms, qs, Ps, as, Ys) {
        ss <= as + this.length && Ms >= as && Ys(this.lineAt(0, yP.ByPos, qs, Ps, as))
      }
      setMeasuredHeight(ss) {
        let Ms = ss.heights[ss.index++];
        Ms < 0 ? (this.spaceAbove = -Ms, Ms = ss.heights[ss.index++]) : this.spaceAbove = 0, this.setHeight(Ms)
      }
      updateHeight(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          qs = arguments.length > 3 ? arguments[3] : void 0;
        return qs && qs.from <= Ms && qs.more && this.setMeasuredHeight(qs), this.outdated = !1, this
      }
      toString() {
        return `block(${this.length})`
      }
    }
    class VP extends uP {
      constructor(ss, Ms, qs) {
        super(ss, Ms, null), this.collapsed = 0, this.widgetHeight = 0, this.breaks = 0, this.spaceAbove = qs
      }
      mainBlock(ss, Ms) {
        return new RP(Ms, this.length, ss + this.spaceAbove, this.height - this.spaceAbove, this.breaks)
      }
      replace(ss, Ms, qs) {
        let Ps = qs[0];
        return 1 == qs.length && (Ps instanceof VP || Ps instanceof wP && 4 & Ps.flags) && Math.abs(this.length - Ps.length) < 10 ? (Ps instanceof wP ? Ps = new VP(Ps.length, this.height, this.spaceAbove) : Ps.height = this.height, this.outdated || (Ps.outdated = !1), Ps) : eP.of(qs)
      }
      updateHeight(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Ps = arguments.length > 3 ? arguments[3] : void 0;
        return Ps && Ps.from <= Ms && Ps.more ? this.setMeasuredHeight(Ps) : (qs || this.outdated) && (this.spaceAbove = 0, this.setHeight(Math.max(this.widgetHeight, ss.heightForLine(this.length - this.collapsed)) + this.breaks * ss.lineHeight)), this.outdated = !1, this
      }
      toString() {
        return `line(${this.length}${this.collapsed?-this.collapsed:""}${this.widgetHeight?":"+this.widgetHeight:""})`
      }
    }
    class wP extends eP {
      constructor(ss) {
        super(ss, 0)
      }
      heightMetrics(ss, Ms) {
        let qs, Ps = ss.doc.lineAt(Ms).number,
          as = ss.doc.lineAt(Ms + this.length).number,
          Ys = as - Ps + 1,
          bs = 0;
        if (ss.lineWrapping) {
          let Ms = Math.min(this.height, ss.lineHeight * Ys);
          qs = Ms / Ys, this.length > Ys + 1 && (bs = (this.height - Ms) / (this.length - Ys - 1))
        } else qs = this.height / Ys;
        return {
          firstLine: Ps,
          lastLine: as,
          perLine: qs,
          perChar: bs
        }
      }
      blockAt(ss, Ms, qs, Ps) {
        let {
          firstLine: as,
          lastLine: Ys,
          perLine: bs,
          perChar: gs
        } = this.heightMetrics(Ms, Ps);
        if (Ms.lineWrapping) {
          let as = Ps + (ss < Ms.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (ss - qs) / this.height)) * this.length)),
            Ys = Ms.doc.lineAt(as),
            vs = bs + Ys.length * gs,
            Fs = Math.max(qs, ss - vs / 2);
          return new RP(Ys.from, Ys.length, Fs, vs, 0)
        } {
          let Ps = Math.max(0, Math.min(Ys - as, Math.floor((ss - qs) / bs))),
            {
              from: gs,
              length: vs
            } = Ms.doc.line(as + Ps);
          return new RP(gs, vs, qs + bs * Ps, bs, 0)
        }
      }
      lineAt(ss, Ms, qs, Ps, as) {
        if (Ms == yP.ByHeight) return this.blockAt(ss, qs, Ps, as);
        if (Ms == yP.ByPosNoHeight) {
          let {
            from: Ms,
            to: Ps
          } = qs.doc.lineAt(ss);
          return new RP(Ms, Ps - Ms, 0, 0, 0)
        }
        let {
          firstLine: Ys,
          perLine: bs,
          perChar: gs
        } = this.heightMetrics(qs, as), vs = qs.doc.lineAt(ss), Fs = bs + vs.length * gs, zs = vs.number - Ys, Xs = Ps + bs * zs + gs * (vs.from - as - zs);
        return new RP(vs.from, vs.length, Math.max(Ps, Math.min(Xs, Ps + this.height - Fs)), Fs, 0)
      }
      forEachLine(ss, Ms, qs, Ps, as, Ys) {
        ss = Math.max(ss, as), Ms = Math.min(Ms, as + this.length);
        let {
          firstLine: bs,
          perLine: gs,
          perChar: vs
        } = this.heightMetrics(qs, as);
        for (let Fs = ss, zs = Ps; Fs <= Ms;) {
          let Ms = qs.doc.lineAt(Fs);
          if (Fs == ss) {
            let qs = Ms.number - bs;
            zs += gs * qs + vs * (ss - as - qs)
          }
          let Ps = gs + vs * Ms.length;
          Ys(new RP(Ms.from, Ms.length, zs, Ps, 0)), zs += Ps, Fs = Ms.to + 1
        }
      }
      replace(ss, Ms, qs) {
        let Ps = this.length - Ms;
        if (Ps > 0) {
          let ss = qs[qs.length - 1];
          ss instanceof wP ? qs[qs.length - 1] = new wP(ss.length + Ps) : qs.push(null, new wP(Ps - 1))
        }
        if (ss > 0) {
          let Ms = qs[0];
          Ms instanceof wP ? qs[0] = new wP(ss + Ms.length) : qs.unshift(new wP(ss - 1), null)
        }
        return eP.of(qs)
      }
      decomposeLeft(ss, Ms) {
        Ms.push(new wP(ss - 1), null)
      }
      decomposeRight(ss, Ms) {
        Ms.push(null, new wP(this.length - ss - 1))
      }
      updateHeight(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Ps = arguments.length > 3 ? arguments[3] : void 0,
          as = Ms + this.length;
        if (Ps && Ps.from <= Ms + this.length && Ps.more) {
          let qs = [],
            Ys = Math.max(Ms, Ps.from),
            bs = -1;
          for (Ps.from > Ms && qs.push(new wP(Ps.from - Ms - 1).updateHeight(ss, Ms)); Ys <= as && Ps.more;) {
            let Ms = ss.doc.lineAt(Ys).length;
            qs.length && qs.push(null);
            let as = Ps.heights[Ps.index++],
              gs = 0;
            as < 0 && (gs = -as, as = Ps.heights[Ps.index++]), -1 == bs ? bs = as : Math.abs(as - bs) >= CP && (bs = -2);
            let vs = new VP(Ms, as, gs);
            vs.outdated = !1, qs.push(vs), Ys += Ms + 1
          }
          Ys <= as && qs.push(null, new wP(as - Ys).updateHeight(ss, Ys));
          let gs = eP.of(qs);
          return (bs < 0 || Math.abs(gs.height - this.height) >= CP || Math.abs(bs - this.heightMetrics(ss, Ms).perLine) >= CP) && (TP = !0), hP(this, gs)
        }
        return (qs || this.outdated) && (this.setHeight(ss.heightForGap(Ms, Ms + this.length)), this.outdated = !1), this
      }
      toString() {
        return `gap(${this.length})`
      }
    }
    class rP extends eP {
      constructor(ss, Ms, qs) {
        super(ss.length + Ms + qs.length, ss.height + qs.height, Ms | (ss.outdated || qs.outdated ? 2 : 0)), this.left = ss, this.right = qs, this.size = ss.size + qs.size
      }
      get break() {
        return 1 & this.flags
      }
      blockAt(ss, Ms, qs, Ps) {
        let as = qs + this.left.height;
        return ss < as ? this.left.blockAt(ss, Ms, qs, Ps) : this.right.blockAt(ss, Ms, as, Ps + this.left.length + this.break)
      }
      lineAt(ss, Ms, qs, Ps, as) {
        let Ys = Ps + this.left.height,
          bs = as + this.left.length + this.break,
          gs = Ms == yP.ByHeight ? ss < Ys : ss < bs,
          vs = gs ? this.left.lineAt(ss, Ms, qs, Ps, as) : this.right.lineAt(ss, Ms, qs, Ys, bs);
        if (this.break || (gs ? vs.to < bs : vs.from > bs)) return vs;
        let Fs = Ms == yP.ByPosNoHeight ? yP.ByPosNoHeight : yP.ByPos;
        return gs ? vs.join(this.right.lineAt(bs, Fs, qs, Ys, bs)) : this.left.lineAt(bs, Fs, qs, Ps, as).join(vs)
      }
      forEachLine(ss, Ms, qs, Ps, as, Ys) {
        let bs = Ps + this.left.height,
          gs = as + this.left.length + this.break;
        if (this.break) ss < gs && this.left.forEachLine(ss, Ms, qs, Ps, as, Ys), Ms >= gs && this.right.forEachLine(ss, Ms, qs, bs, gs, Ys);
        else {
          let vs = this.lineAt(gs, yP.ByPos, qs, Ps, as);
          ss < vs.from && this.left.forEachLine(ss, vs.from - 1, qs, Ps, as, Ys), vs.to >= ss && vs.from <= Ms && Ys(vs), Ms > vs.to && this.right.forEachLine(vs.to + 1, Ms, qs, bs, gs, Ys)
        }
      }
      replace(ss, Ms, qs) {
        let Ps = this.left.length + this.break;
        if (Ms < Ps) return this.balanced(this.left.replace(ss, Ms, qs), this.right);
        if (ss > this.left.length) return this.balanced(this.left, this.right.replace(ss - Ps, Ms - Ps, qs));
        let as = [];
        ss > 0 && this.decomposeLeft(ss, as);
        let Ys = as.length;
        for (let bs of qs) as.push(bs);
        if (ss > 0 && jP(as, Ys - 1), Ms < this.length) {
          let ss = as.length;
          this.decomposeRight(Ms, as), jP(as, ss)
        }
        return eP.of(as)
      }
      decomposeLeft(ss, Ms) {
        let qs = this.left.length;
        if (ss <= qs) return this.left.decomposeLeft(ss, Ms);
        Ms.push(this.left), this.break && (qs++, ss >= qs && Ms.push(null)), ss > qs && this.right.decomposeLeft(ss - qs, Ms)
      }
      decomposeRight(ss, Ms) {
        let qs = this.left.length,
          Ps = qs + this.break;
        if (ss >= Ps) return this.right.decomposeRight(ss - Ps, Ms);
        ss < qs && this.left.decomposeRight(ss, Ms), this.break && ss < Ps && Ms.push(null), Ms.push(this.right)
      }
      balanced(ss, Ms) {
        return ss.size > 2 * Ms.size || Ms.size > 2 * ss.size ? eP.of(this.break ? [ss, null, Ms] : [ss, Ms]) : (this.left = hP(this.left, ss), this.right = hP(this.right, Ms), this.setHeight(ss.height + Ms.height), this.outdated = ss.outdated || Ms.outdated, this.size = ss.size + Ms.size, this.length = ss.length + this.break+Ms.length, this)
      }
      updateHeight(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Ps = arguments.length > 3 ? arguments[3] : void 0,
          {
            left: as,
            right: Ys
          } = this,
          bs = Ms + as.length + this.break,
          gs = null;
        return Ps && Ps.from <= Ms + as.length && Ps.more ? gs = as = as.updateHeight(ss, Ms, qs, Ps) : as.updateHeight(ss, Ms, qs), Ps && Ps.from <= bs + Ys.length && Ps.more ? gs = Ys = Ys.updateHeight(ss, bs, qs, Ps) : Ys.updateHeight(ss, bs, qs), gs ? this.balanced(as, Ys) : (this.height = this.left.height + this.right.height, this.outdated = !1, this)
      }
      toString() {
        return this.left + (this.break ? " " : "-") + this.right
      }
    }

    function jP(ss, Ms) {
      let qs, Ps;
      null == ss[Ms] && (qs = ss[Ms - 1]) instanceof wP && (Ps = ss[Ms + 1]) instanceof wP && ss.splice(Ms - 1, 3, new wP(qs.length + 1 + Ps.length))
    }
    class mP {
      constructor(ss, Ms) {
        this.pos = ss, this.oracle = Ms, this.nodes = [], this.lineStart = -1, this.lineEnd = -1, this.covering = null, this.writtenTo = ss
      }
      get isCovered() {
        return this.covering && this.nodes[this.nodes.length - 1] == this.covering
      }
      span(ss, Ms) {
        if (this.lineStart > -1) {
          let ss = Math.min(Ms, this.lineEnd),
            qs = this.nodes[this.nodes.length - 1];
          qs instanceof VP ? qs.length += ss - this.pos : (ss > this.pos || !this.isCovered) && this.nodes.push(new VP(ss - this.pos, -1, 0)), this.writtenTo = ss, Ms > ss && (this.nodes.push(null), this.writtenTo++, this.lineStart = -1)
        }
        this.pos = Ms
      }
      point(ss, Ms, qs) {
        if (ss < Ms || qs.heightRelevant) {
          let Ps = qs.widget ? qs.widget.estimatedHeight : 0,
            as = qs.widget ? qs.widget.lineBreaks : 0;
          Ps < 0 && (Ps = this.oracle.lineHeight);
          let Ys = Ms - ss;
          qs.block ? this.xas(new uP(Ys, Ps, qs)) : (Ys || as || Ps >= 5) && this.addLineDeco(Ps, as, Ys)
        } else Ms > ss && this.span(ss, Ms);
        this.lineEnd > -1 && this.lineEnd < this.pos && (this.lineEnd = this.oracle.doc.lineAt(this.pos).to)
      }
      enterLine() {
        if (this.lineStart > -1) return;
        let {
          from: ss,
          to: Ms
        } = this.oracle.doc.lineAt(this.pos);
        this.lineStart = ss, this.lineEnd = Ms, this.writtenTo < ss && ((this.writtenTo < ss - 1 || null == this.nodes[this.nodes.length - 1]) && this.nodes.push(this.blankContent(this.writtenTo, ss - 1)), this.nodes.push(null)), this.pos > ss && this.nodes.push(new VP(this.pos - ss, -1, 0)), this.writtenTo = this.pos
      }
      blankContent(ss, Ms) {
        let qs = new wP(Ms - ss);
        return this.oracle.doc.lineAt(ss).to == Ms && (qs.flags |= 4), qs
      }
      ensureLine() {
        this.enterLine();
        let ss = this.nodes.length ? this.nodes[this.nodes.length - 1] : null;
        if (ss instanceof VP) return ss;
        let Ms = new VP(0, -1, 0);
        return this.nodes.push(Ms), Ms
      }
      xas(ss) {
        this.enterLine();
        let Ms = ss.deco;
        Ms && Ms.startSide > 0 && !this.isCovered && this.ensureLine(), this.nodes.push(ss), this.writtenTo = this.pos = this.pos + ss.length, Ms && Ms.endSide > 0 && (this.covering = ss)
      }
      addLineDeco(ss, Ms, qs) {
        let Ps = this.ensureLine();
        Ps.length += qs, Ps.collapsed += qs, Ps.widgetHeight = Math.max(Ps.widgetHeight, ss), Ps.breaks += Ms, this.writtenTo = this.pos = this.pos + qs
      }
      finish(ss) {
        let Ms = 0 == this.nodes.length ? null : this.nodes[this.nodes.length - 1];
        !(this.lineStart > -1) || Ms instanceof VP || this.isCovered ? (this.writtenTo < this.pos || null == Ms) && this.nodes.push(this.blankContent(this.writtenTo, this.pos)) : this.nodes.push(new VP(0, -1, 0));
        let qs = ss;
        for (let Ps of this.nodes) Ps instanceof VP && Ps.updateHeight(this.oracle, qs), qs += Ps ? Ps.length : 1;
        return this.nodes
      }
      static build(ss, Ms, qs, as) {
        let Ys = new mP(qs, ss);
        return Ps.F.spans(Ms, qs, as, Ys, 0), Ys.finish(qs)
      }
    }
    class sa {
      constructor() {
        this.changes = []
      }
      compareRange() {}
      comparePoint(ss, Ms, qs, Ps) {
        (ss < Ms || qs && qs.heightRelevant || Ps && Ps.heightRelevant) && ls(ss, Ms, this.changes, 5)
      }
    }

    function Ma(ss, Ms) {
      let qs = ss.getBoundingClientRect(),
        Ps = ss.ownerDocument,
        as = Ps.defaultView || window,
        Ys = Math.max(0, qs.left),
        bs = Math.min(as.innerWidth, qs.right),
        gs = Math.max(0, qs.top),
        vs = Math.min(as.innerHeight, qs.bottom);
      for (let Fs = ss.parentNode; Fs && Fs != Ps.body;)
        if (1 == Fs.nodeType) {
          let Ms = Fs,
            qs = window.getComputedStyle(Ms);
          if ((Ms.scrollHeight > Ms.clientHeight || Ms.scrollWidth > Ms.clientWidth) && "visible" != qs.overflow) {
            let qs = Ms.getBoundingClientRect();
            Ys = Math.max(Ys, qs.left), bs = Math.min(bs, qs.right), gs = Math.max(gs, qs.top), vs = Math.min(Fs == ss.parentNode ? as.innerHeight : vs, qs.bottom)
          }
          Fs = "absolute" == qs.position || "fixed" == qs.position ? Ms.offsetParent : Ms.parentNode
        } else {
          if (11 != Fs.nodeType) break;
          Fs = Fs.host
        } return {
        left: Ys - qs.left,
        right: Math.max(Ys, bs) - qs.left,
        top: gs - (qs.top + Ms),
        bottom: Math.max(gs, vs) - (qs.top + Ms)
      }
    }

    function qa(ss, Ms) {
      let qs = ss.getBoundingClientRect();
      return {
        left: 0,
        right: qs.right - qs.left,
        top: Ms,
        bottom: qs.bottom - (qs.top + Ms)
      }
    }
    class Pa {
      constructor(ss, Ms, qs, Ps) {
        this.from = ss, this.to = Ms, this.size = qs, this.displaySize = Ps
      }
      static same(ss, Ms) {
        if (ss.length != Ms.length) return !1;
        for (let qs = 0; qs < ss.length; qs++) {
          let Ps = ss[qs],
            as = Ms[qs];
          if (Ps.from != as.from || Ps.to != as.to || Ps.size != as.size) return !1
        }
        return !0
      }
      draw(ss, Ms) {
        return Is.replace({
          widget: new aa(this.displaySize * (Ms ? ss.scaleY : ss.scaleX), Ms)
        }).range(this.from, this.to)
      }
    }
    class aa extends Ks {
      constructor(ss, Ms) {
        super(), this.size = ss, this.vertical = Ms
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
    class Ya {
      constructor(ss, Ms) {
        this.view = ss, this.state = Ms, this.pixelViewport = {
          left: 0,
          right: window.innerWidth,
          top: 0,
          bottom: 0
        }, this.inView = !0, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scaleX = 1, this.scaleY = 1, this.scrollOffset = 0, this.scrolledToBottom = !1, this.scrollAnchorPos = 0, this.scrollAnchorHeight = -1, this.scaler = Fa, this.scrollTarget = null, this.printing = !1, this.mustMeasureContent = !0, this.defaultTextDirection = XM.LTR, this.aPs = [], this.mustEnforceCursorAssoc = !1;
        let qs = Ms.facet(Mq).some((ss => "function" != typeof ss && "cm-lineWrapping" == ss.class));
        this.heightOracle = new AP(qs), this.stateDeco = za(Ms), this.heightMap = eP.empty().applyChanges(this.stateDeco, Ps.T.empty, this.heightOracle.setDoc(Ms.doc), [new Xq(0, 0, 0, Ms.doc.length)]);
        for (let Ps = 0; Ps < 2 && (this.viewport = this.getViewport(0, null), this.updateForViewport()); Ps++);
        this.updateViewportLines(), this.lineGaps = this.ensureLineGaps([]), this.lineGapDeco = Is.set(this.lineGaps.map((ss => ss.draw(this, !1)))), this.scrollParent = ss.scrollDOM, this.computeVisibleRanges()
      }
      updateForViewport() {
        let ss = [this.viewport],
          {
            main: Ms
          } = this.state.selection;
        for (let qs = 0; qs <= 1; qs++) {
          let Ps = qs ? Ms.head : Ms.anchor;
          if (!ss.some((ss => {
              let {
                from: Ms,
                to: qs
              } = ss;
              return Ps >= Ms && Ps <= qs
            }))) {
            let {
              from: Ms,
              to: qs
            } = this.lineBlockAt(Ps);
            ss.push(new ba(Ms, qs))
          }
        }
        return this.viewports = ss.sort(((ss, Ms) => ss.from - Ms.from)), this.updateScaler()
      }
      updateScaler() {
        let ss = this.scaler;
        return this.scaler = this.heightMap.height <= 7e6 ? Fa : new Xa(this.heightOracle, this.heightMap, this.viewports), ss.eq(this.scaler) ? 0 : 2
      }
      updateViewportLines() {
        this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (ss => {
          this.viewportLines.push(da(ss, this.scaler))
        }))
      }
      update(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.state = ss.state;
        let qs = this.stateDeco;
        this.stateDeco = za(this.state);
        let as = ss.changedRanges,
          Ys = Xq.extendWithRanges(as, function(ss, Ms, qs) {
            let as = new sa;
            return Ps.F.compare(ss, Ms, qs, as, 0), as.changes
          }(qs, this.stateDeco, ss ? ss.changes : Ps.ChangeSet.empty(this.state.doc.length))),
          bs = this.heightMap.height,
          gs = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollOffset);
        lP(), this.heightMap = this.heightMap.applyChanges(this.stateDeco, ss.startState.doc, this.heightOracle.setDoc(this.state.doc), Ys), (this.heightMap.height != bs || TP) && (ss.flags |= 2), gs ? (this.scrollAnchorPos = ss.changes.mapPos(gs.from, -1), this.scrollAnchorHeight = gs.top) : (this.scrollAnchorPos = -1, this.scrollAnchorHeight = bs);
        let vs = Ys.length ? this.mapViewport(this.viewport, ss.changes) : this.viewport;
        (Ms && (Ms.range.head < vs.from || Ms.range.head > vs.to) || !this.viewportIsAppropriate(vs)) && (vs = this.getViewport(0, Ms));
        let Fs = vs.from != this.viewport.from || vs.to != this.viewport.to;
        this.viewport = vs, ss.flags |= this.updateForViewport(), (Fs || !ss.changes.empty || 2 & ss.flags) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps, ss.changes))), ss.flags |= this.computeVisibleRanges(ss.changes), Ms && (this.scrollTarget = Ms), !this.mustEnforceCursorAssoc && (ss.selectionSet || ss.focusChanged) && ss.view.lineWrapping && ss.state.selection.main.empty && ss.state.selection.main.assoc && !ss.state.facet(yM) && (this.mustEnforceCursorAssoc = !0)
      }
      measure() {
        let {
          view: ss
        } = this, Ms = ss.contentDOM, qs = window.getComputedStyle(Ms), as = this.heightOracle, Ys = qs.whiteSpace;
        this.defaultTextDirection = "rtl" == qs.direction ? XM.RTL : XM.LTR;
        let bs = this.heightOracle.mustRefreshForWrapping(Ys) || "refresh" === this.mustMeasureContent,
          gs = Ms.getBoundingClientRect(),
          vs = bs || this.mustMeasureContent || this.contentDOMHeight != gs.height;
        this.contentDOMHeight = gs.height, this.mustMeasureContent = !1;
        let Fs = 0,
          zs = 0;
        if (gs.width && gs.height) {
          let {
            scaleX: ss,
            scaleY: qs
          } = ms(Ms, gs);
          (ss > .005 && Math.abs(this.scaleX - ss) > .005 || qs > .005 && Math.abs(this.scaleY - qs) > .005) && (this.scaleX = ss, this.scaleY = qs, Fs |= 16, bs = vs = !0)
        }
        let Xs = (parseInt(qs.paddingTop) || 0) * this.scaleY,
          ds = (parseInt(qs.paddingBottom) || 0) * this.scaleY;
        this.paddingTop == Xs && this.paddingBottom == ds || (this.paddingTop = Xs, this.paddingBottom = ds, Fs |= 18), this.editorWidth != ss.scrollDOM.clientWidth && (as.lineWrapping && (vs = !0), this.editorWidth = ss.scrollDOM.clientWidth, Fs |= 16);
        let os = sM(this.view.contentDOM, !1).y;
        os != this.scrollParent && (this.scrollParent = os, this.scrollAnchorHeight = -1, this.scrollOffset = 0);
        let Bs = this.getScrollOffset();
        this.scrollOffset != Bs && (this.scrollAnchorHeight = -1, this.scrollOffset = Bs), this.scrolledToBottom = gM(this.scrollParent || ss.win);
        let Os = (this.printing ? qa : Ma)(Ms, this.paddingTop),
          is = Os.top - this.pixelViewport.top,
          Ds = Os.bottom - this.pixelViewport.bottom;
        this.pixelViewport = Os;
        let ts = this.pixelViewport.bottom > this.pixelViewport.top && this.pixelViewport.right > this.pixelViewport.left;
        if (ts != this.inView && (this.inView = ts, ts && (vs = !0)), !this.inView && !this.scrollTarget && ! function(ss) {
            let Ms = ss.getBoundingClientRect(),
              qs = ss.ownerDocument.defaultView || window;
            return Ms.left < qs.innerWidth && Ms.right > 0 && Ms.top < qs.innerHeight && Ms.bottom > 0
          }(ss.dom)) return 0;
        let Gs = gs.width;
        if (this.contentDOMWidth == Gs && this.editorHeight == ss.scrollDOM.clientHeight || (this.contentDOMWidth = gs.width, this.editorHeight = ss.scrollDOM.clientHeight, Fs |= 16), vs) {
          let Ms = ss.docView.measureVisibleLineHeights(this.viewport);
          if (as.mustRefreshForHeights(Ms) && (bs = !0), bs || as.lineWrapping && Math.abs(Gs - this.contentDOMWidth) > as.charWidth) {
            let {
              lineHeight: qs,
              charWidth: Ps,
              textHeight: gs
            } = ss.docView.measureTextSize();
            bs = qs > 0 && as.refresh(Ys, qs, Ps, gs, Math.max(5, Gs / Ps), Ms), bs && (ss.docView.minWidth = 0, Fs |= 16)
          }
          is > 0 && Ds > 0 ? zs = Math.max(is, Ds) : is < 0 && Ds < 0 && (zs = Math.min(is, Ds)), lP();
          for (let qs of this.viewports) {
            let Ys = qs.from == this.viewport.from ? Ms : ss.docView.measureVisibleLineHeights(qs);
            this.heightMap = (bs ? eP.empty().applyChanges(this.stateDeco, Ps.T.empty, this.heightOracle, [new Xq(0, 0, 0, ss.state.doc.length)]) : this.heightMap).updateHeight(as, 0, bs, new fP(qs.from, Ys))
          }
          TP && (Fs |= 2)
        }
        let Zs = !this.viewportIsAppropriate(this.viewport, zs) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
        return Zs && (2 & Fs && (Fs |= this.updateScaler()), this.viewport = this.getViewport(zs, this.scrollTarget), Fs |= this.updateForViewport()), (2 & Fs || Zs) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(bs ? [] : this.lineGaps, ss)), Fs |= this.computeVisibleRanges(), this.mustEnforceCursorAssoc && (this.mustEnforceCursorAssoc = !1, ss.docView.enforceCursorAssoc()), Fs
      }
      get visibleTop() {
        return this.scaler.fromDOM(this.pixelViewport.top)
      }
      get visibleBottom() {
        return this.scaler.fromDOM(this.pixelViewport.bottom)
      }
      getViewport(ss, Ms) {
        let qs = .5 - Math.max(-.5, Math.min(.5, ss / 1e3 / 2)),
          Ps = this.heightMap,
          as = this.heightOracle,
          {
            visibleTop: Ys,
            visibleBottom: bs
          } = this,
          gs = new ba(Ps.lineAt(Ys - 1e3 * qs, yP.ByHeight, as, 0, 0).from, Ps.lineAt(bs + 1e3 * (1 - qs), yP.ByHeight, as, 0, 0).to);
        if (Ms) {
          let {
            head: ss
          } = Ms.range;
          if (ss < gs.from || ss > gs.to) {
            let qs, Ys = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top),
              bs = Ps.lineAt(ss, yP.ByPos, as, 0, 0);
            qs = "center" == Ms.y ? (bs.top + bs.bottom) / 2 - Ys / 2 : "start" == Ms.y || "nearest" == Ms.y && ss < gs.from ? bs.top : bs.bottom - Ys, gs = new ba(Ps.lineAt(qs - 500, yP.ByHeight, as, 0, 0).from, Ps.lineAt(qs + Ys + 500, yP.ByHeight, as, 0, 0).to)
          }
        }
        return gs
      }
      mapViewport(ss, Ms) {
        let qs = Ms.mapPos(ss.from, -1),
          Ps = Ms.mapPos(ss.to, 1);
        return new ba(this.heightMap.lineAt(qs, yP.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(Ps, yP.ByPos, this.heightOracle, 0, 0).to)
      }
      viewportIsAppropriate(ss) {
        let {
          from: Ms,
          to: qs
        } = ss, Ps = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!this.inView) return !0;
        let {
          top: as
        } = this.heightMap.lineAt(Ms, yP.ByPos, this.heightOracle, 0, 0), {
          bottom: Ys
        } = this.heightMap.lineAt(qs, yP.ByPos, this.heightOracle, 0, 0), {
          visibleTop: bs,
          visibleBottom: gs
        } = this;
        return (0 == Ms || as <= bs - Math.max(10, Math.min(-Ps, 250))) && (qs == this.state.doc.length || Ys >= gs + Math.max(10, Math.min(Ps, 250))) && as > bs - 2e3 && Ys < gs + 2e3
      }
      mapLineGaps(ss, Ms) {
        if (!ss.length || Ms.empty) return ss;
        let qs = [];
        for (let Ps of ss) Ms.touchesRange(Ps.from, Ps.to) || qs.push(new Pa(Ms.mapPos(Ps.from), Ms.mapPos(Ps.to), Ps.size, Ps.displaySize));
        return qs
      }
      ensureLineGaps(ss, Ms) {
        let qs = this.heightOracle.lineWrapping,
          as = qs ? 1e4 : 2e3,
          Ys = as >> 1,
          bs = as << 1;
        if (this.defaultTextDirection != XM.LTR && !qs) return [];
        let gs = [],
          vs = (as, bs, Fs, zs) => {
            if (bs - as < Ys) return;
            let Xs = this.state.selection.main,
              ds = [Xs.from];
            Xs.empty || ds.push(Xs.to);
            for (let ss of ds)
              if (ss > as && ss < bs) return vs(as, ss - 10, Fs, zs), void vs(ss + 10, bs, Fs, zs);
            let os = function(ss, Ms) {
              for (let qs of ss)
                if (Ms(qs)) return qs;
              return
            }(ss, (ss => ss.from >= Fs.from && ss.to <= Fs.to && Math.abs(ss.from - as) < Ys && Math.abs(ss.to - bs) < Ys && !ds.some((Ms => ss.from < Ms && ss.to > Ms))));
            if (!os) {
              if (bs < Fs.to && Ms && qs && Ms.aPs.some((ss => ss.from <= bs && ss.to >= bs))) {
                let ss = Ms.moveToLineBoundary(Ps.k.cursor(bs), !1, !0).head;
                ss > as && (bs = ss)
              }
              let ss = this.gapSize(Fs, as, bs, zs);
              os = new Pa(as, bs, ss, qs || ss < 2e6 ? ss : 2e6)
            }
            gs.push(os)
          },
          Fs = Ms => {
            if (Ms.length < bs || Ms.type != ns.Text) return;
            let Ys = function(ss, Ms, qs) {
              let as = [],
                Ys = ss,
                bs = 0;
              Ps.F.spans(qs, ss, Ms, {
                span() {},
                point(ss, Ms) {
                  ss > Ys && (as.push({
                    from: Ys,
                    to: ss
                  }), bs += ss - Ys), Ys = Ms
                }
              }, 20), Ys < Ms && (as.push({
                from: Ys,
                to: Ms
              }), bs += Ms - Ys);
              return {
                total: bs,
                GJ: as
              }
            }(Ms.from, Ms.to, this.stateDeco);
            if (Ys.total < bs) return;
            let gs, Fs, zs = this.scrollTarget ? this.scrollTarget.range.head : null;
            if (qs) {
              let ss, qs, Ps = as / this.heightOracle.lineLength * this.heightOracle.lineHeight;
              if (null != zs) {
                let as = va(Ys, zs),
                  bs = ((this.visibleBottom - this.visibleTop) / 2 + Ps) / Ms.height;
                ss = as - bs, qs = as + bs
              } else ss = (this.visibleTop - Ms.top - Ps) / Ms.height, qs = (this.visibleBottom - Ms.top + Ps) / Ms.height;
              gs = ga(Ys, ss), Fs = ga(Ys, qs)
            } else {
              let qs = Ys.total * this.heightOracle.charWidth,
                Ps = as * this.heightOracle.charWidth,
                bs = 0;
              if (qs > 2e6)
                for (let as of ss) as.from >= Ms.from && as.from < Ms.to && as.size != as.displaySize && as.from * this.heightOracle.charWidth + bs < this.pixelViewport.left && (bs = as.size - as.displaySize);
              let vs, Xs, ds = this.pixelViewport.left + bs,
                os = this.pixelViewport.right + bs;
              if (null != zs) {
                let ss = va(Ys, zs),
                  Ms = ((os - ds) / 2 + Ps) / qs;
                vs = ss - Ms, Xs = ss + Ms
              } else vs = (ds - Ps) / qs, Xs = (os + Ps) / qs;
              gs = ga(Ys, vs), Fs = ga(Ys, Xs)
            }
            gs > Ms.from && vs(Ms.from, gs, Ms, Ys), Fs < Ms.to && vs(Fs, Ms.to, Ms, Ys)
          };
        for (let Ps of this.viewportLines) Array.isArray(Ps.type) ? Ps.type.forEach(Fs) : Fs(Ps);
        return gs
      }
      gapSize(ss, Ms, qs, Ps) {
        let as = va(Ps, qs) - va(Ps, Ms);
        return this.heightOracle.lineWrapping ? ss.height * as : Ps.total * this.heightOracle.charWidth * as
      }
      updateLineGaps(ss) {
        Pa.same(ss, this.lineGaps) || (this.lineGaps = ss, this.lineGapDeco = Is.set(ss.map((ss => ss.draw(this, this.heightOracle.lineWrapping)))))
      }
      computeVisibleRanges(ss) {
        let Ms = this.stateDeco;
        this.lineGaps.length && (Ms = Ms.concat(this.lineGapDeco));
        let qs = [];
        Ps.F.spans(Ms, this.viewport.from, this.viewport.to, {
          span(ss, Ms) {
            qs.push({
              from: ss,
              to: Ms
            })
          },
          point() {}
        }, 20);
        let as = 0;
        if (qs.length != this.aPs.length) as = 12;
        else
          for (let Ps = 0; Ps < qs.length && !(8 & as); Ps++) {
            let Ms = this.aPs[Ps],
              Ys = qs[Ps];
            Ms.from == Ys.from && Ms.to == Ys.to || (as |= 4, ss && ss.mapPos(Ms.from, -1) == Ys.from && ss.mapPos(Ms.to, 1) == Ys.to || (as |= 8))
          }
        return this.aPs = qs, as
      }
      lineBlockAt(ss) {
        return ss >= this.viewport.from && ss <= this.viewport.to && this.viewportLines.find((Ms => Ms.from <= ss && Ms.to >= ss)) || da(this.heightMap.lineAt(ss, yP.ByPos, this.heightOracle, 0, 0), this.scaler)
      }
      lineBlockAtHeight(ss) {
        return ss >= this.viewportLines[0].top && ss <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((Ms => Ms.top <= ss && Ms.bottom >= ss)) || da(this.heightMap.lineAt(this.scaler.fromDOM(ss), yP.ByHeight, this.heightOracle, 0, 0), this.scaler)
      }
      getScrollOffset() {
        return (this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top) * this.scaleY
      }
      scrollAnchorAt(ss) {
        let Ms = this.lineBlockAtHeight(ss + 8);
        return Ms.from >= this.viewport.from || this.viewportLines[0].top - ss > 200 ? Ms : this.viewportLines[0]
      }
      elementAtHeight(ss) {
        return da(this.heightMap.blockAt(this.scaler.fromDOM(ss), this.heightOracle, 0, 0), this.scaler)
      }
      get docHeight() {
        return this.scaler.toDOM(this.heightMap.height)
      }
      get contentHeight() {
        return this.docHeight + this.paddingTop + this.paddingBottom
      }
    }
    class ba {
      constructor(ss, Ms) {
        this.from = ss, this.to = Ms
      }
    }

    function ga(ss, Ms) {
      let {
        total: qs,
        GJ: Ps
      } = ss;
      if (Ms <= 0) return Ps[0].from;
      if (Ms >= 1) return Ps[Ps.length - 1].to;
      let as = Math.floor(qs * Ms);
      for (let Ys = 0;; Ys++) {
        let {
          from: ss,
          to: Ms
        } = Ps[Ys], qs = Ms - ss;
        if (as <= qs) return ss + as;
        as -= qs
      }
    }

    function va(ss, Ms) {
      let qs = 0;
      for (let {
          from: Ps,
          to: as
        }
        of ss.GJ) {
        if (Ms <= as) {
          qs += Ms - Ps;
          break
        }
        qs += as - Ps
      }
      return qs / ss.total
    }
    const Fa = {
      toDOM: ss => ss,
      fromDOM: ss => ss,
      scale: 1,
      eq(ss) {
        return ss == this
      }
    };

    function za(ss) {
      let Ms = ss.facet(qq).filter((ss => "function" != typeof ss)),
        qs = ss.facet(aq).filter((ss => "function" != typeof ss));
      return qs.length && Ms.push(Ps.F.join(qs)), Ms
    }
    class Xa {
      constructor(ss, Ms, qs) {
        let Ps = 0,
          as = 0,
          Ys = 0;
        this.viewports = qs.map((qs => {
          let {
            from: as,
            to: Ys
          } = qs, bs = Ms.lineAt(as, yP.ByPos, ss, 0, 0).top, gs = Ms.lineAt(Ys, yP.ByPos, ss, 0, 0).bottom;
          return Ps += gs - bs, {
            from: as,
            to: Ys,
            top: bs,
            bottom: gs,
            domTop: 0,
            domBottom: 0
          }
        })), this.scale = (7e6 - Ps) / (Ms.height - Ps);
        for (let bs of this.viewports) bs.domTop = Ys + (bs.top - as) * this.scale, Ys = bs.domBottom = bs.domTop + (bs.bottom - bs.top), as = bs.bottom
      }
      toDOM(ss) {
        for (let Ms = 0, qs = 0, Ps = 0;; Ms++) {
          let as = Ms < this.viewports.length ? this.viewports[Ms] : null;
          if (!as || ss < as.top) return Ps + (ss - qs) * this.scale;
          if (ss <= as.bottom) return as.domTop + (ss - as.top);
          qs = as.bottom, Ps = as.domBottom
        }
      }
      fromDOM(ss) {
        for (let Ms = 0, qs = 0, Ps = 0;; Ms++) {
          let as = Ms < this.viewports.length ? this.viewports[Ms] : null;
          if (!as || ss < as.domTop) return qs + (ss - Ps) / this.scale;
          if (ss <= as.domBottom) return as.top + (ss - as.domTop);
          qs = as.bottom, Ps = as.domBottom
        }
      }
      eq(ss) {
        return ss instanceof Xa && (this.scale == ss.scale && this.viewports.length == ss.viewports.length && this.viewports.every(((Ms, qs) => Ms.from == ss.viewports[qs].from && Ms.to == ss.viewports[qs].to)))
      }
    }

    function da(ss, Ms) {
      if (1 == Ms.scale) return ss;
      let qs = Ms.toDOM(ss.top),
        Ps = Ms.toDOM(ss.bottom);
      return new RP(ss.from, ss.length, qs, Ps - qs, Array.isArray(ss._content) ? ss._content.map((ss => da(ss, Ms))) : ss._content)
    }
    const oa = Ps.q.define({
        combine: ss => ss.join(" ")
      }),
      Ba = Ps.q.define({
        combine: ss => ss.indexOf(!0) > -1
      }),
      Oa = as.e.newName(),
      Ja = as.e.newName(),
      ia = as.e.newName(),
      Da = {
        "&light": "." + Ja,
        "&dark": "." + ia
      };

    function ta(ss, Ms, qs) {
      return new as.e(Ms, {
        finish: Ms => /&/.test(Ms) ? Ms.replace(/&\w*/, (Ms => {
          if ("&" == Ms) return ss;
          if (!qs || !qs[Ms]) throw new RangeError(`Unsupported selector: ${Ms}`);
          return qs[Ms]
        })) : ss + " " + Ms
      })
    }
    const Ga = ta("." + Oa, {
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
      }, Da),
      Za = {
        childList: !0,
        characterData: !0,
        subtree: !0,
        attributes: !0,
        characterDataOldValue: !0
      },
      Ua = Ws.ie && Ws.ie_version <= 11;
    class Qa {
      constructor(ss) {
        this.view = ss, this.active = !1, this.editContext = null, this.selectionRange = new MM, this.selectionChanged = !1, this.delayedFlush = -1, this.resizeTimeout = -1, this.queue = [], this.delayedAndroidKey = null, this.flushingAndroidKey = -1, this.lastChange = 0, this.scrollTargets = [], this.intersection = null, this.resizeScroll = null, this.intersecting = !1, this.gapIntersection = null, this.gaps = [], this.printQuery = null, this.parentCheck = -1, this.dom = ss.contentDOM, this.observer = new MutationObserver((Ms => {
          for (let ss of Ms) this.queue.push(ss);
          (Ws.ie && Ws.ie_version <= 11 || Ws.ios && ss.composing) && Ms.some((ss => "childList" == ss.type && ss.removedNodes.length || "characterData" == ss.type && ss.oldValue.length > ss.target.nodeValue.length)) ? this.flushSoon() : this.flush()
        })), !window.EditContext || !Ws.android || !1 === ss.constructor.EDIT_CONTEXT || Ws.chrome && Ws.chrome_version < 126 || (this.editContext = new ca(ss), ss.state.facet(VM) && (ss.contentDOM.editContext = this.editContext.editContext)), Ua && (this.onCharData = ss => {
          this.queue.push({
            target: ss.target,
            type: "characterData",
            oldValue: ss.prevValue
          }), this.flushSoon()
        }), this.onSelectionChange = this.onSelectionChange.bind(this), this.pG = this.pG.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), window.matchMedia && (this.printQuery = window.matchMedia("print")), "function" == typeof ResizeObserver && (this.resizeScroll = new ResizeObserver((() => {
          var ss;
          (null === (ss = this.view.docView) || void 0 === ss ? void 0 : ss.lastUpdate) < Date.now() - 75 && this.pG()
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
      pG() {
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
        if (this.gapIntersection && (ss.length != this.gaps.length || this.gaps.some(((Ms, qs) => Ms != ss[qs])))) {
          this.gapIntersection.disconnect();
          for (let Ms of ss) this.gapIntersection.observe(Ms);
          this.gaps = ss
        }
      }
      onSelectionChange(ss) {
        let Ms = this.selectionChanged;
        if (!this.readSelectionRange() || this.delayedAndroidKey) return;
        let {
          view: qs
        } = this, Ps = this.selectionRange;
        if (qs.state.facet(VM) ? qs.root.activeElement != this.dom : !ys(this.dom, Ps)) return;
        let as = Ps.anchorNode && qs.docView.tile.nearest(Ps.anchorNode);
        as && as.isWidget() && as.widget.ignoreEvent(ss) ? Ms || (this.selectionChanged = !1) : (Ws.ie && Ws.ie_version <= 11 || Ws.android && Ws.chrome) && !qs.state.selection.main.empty && Ps.focusNode && es(Ps.focusNode, Ps.focusOffset, Ps.anchorNode, Ps.anchorOffset) ? this.flushSoon() : this.flush(!1)
      }
      readSelectionRange() {
        let {
          view: ss
        } = this, Ms = fs(ss.root);
        if (!Ms) return !1;
        let qs = Ws.safari && 11 == ss.root.nodeType && ss.root.activeElement == this.dom && function(ss, Ms) {
          if (Ms.getComposedRanges) {
            let qs = Ms.getComposedRanges(ss.root)[0];
            if (qs) return Ea(ss, qs)
          }
          let qs = null;

          function Ps(ss) {
            ss.preventDefault(), ss.stopImmediatePropagation(), qs = ss.getTargetRanges()[0]
          }
          return ss.contentDOM.addEventListener("beforeinput", Ps, !0), ss.dom.ownerDocument.execCommand("indent"), ss.contentDOM.removeEventListener("beforeinput", Ps, !0), qs ? Ea(ss, qs) : null
        }(this.view, Ms) || Ms;
        if (!qs || this.selectionRange.eq(qs)) return !1;
        let Ps = ys(this.dom, qs);
        return Ps && !this.selectionChanged && ss.inputState.lastFocusTime > Date.now() - 200 && ss.inputState.lastTouchTime < Date.now() - 300 && function(ss, Ms) {
          let qs = Ms.focusNode,
            Ps = Ms.focusOffset;
          if (!qs || Ms.anchorNode != qs || Ms.anchorOffset != Ps) return !1;
          for (Ps = Math.min(Ps, Vs(qs));;)
            if (Ps) {
              if (1 != qs.nodeType) return !1;
              let ss = qs.childNodes[Ps - 1];
              "false" == ss.contentEditable ? Ps-- : (qs = ss, Ps = Vs(qs))
            } else {
              if (qs == ss) return !0;
              Ps = hs(qs), qs = qs.parentNode
            }
        }(this.dom, qs) ? (this.view.inputState.lastFocusTime = 0, ss.docView.updateSelection(), !1) : (this.selectionRange.setRange(qs), Ps && (this.selectionChanged = !0), !0)
      }
      setSelectionRange(ss, Ms) {
        this.selectionRange.set(ss.node, ss.offset, Ms.node, Ms.offset), this.selectionChanged = !1
      }
      clearSelectionRange() {
        this.selectionRange.set(null, 0, null, 0)
      }
      listenForScroll() {
        this.parentCheck = -1;
        let ss = 0,
          Ms = null;
        for (let qs = this.dom; qs;)
          if (1 == qs.nodeType) !Ms && ss < this.scrollTargets.length && this.scrollTargets[ss] == qs ? ss++ : Ms || (Ms = this.scrollTargets.slice(0, ss)), Ms && Ms.push(qs), qs = qs.assignedSlot || qs.parentNode;
          else {
            if (11 != qs.nodeType) break;
            qs = qs.host
          } if (ss < this.scrollTargets.length && !Ms && (Ms = this.scrollTargets.slice(0, ss)), Ms) {
          for (let ss of this.scrollTargets) ss.removeEventListener("scroll", this.onScroll);
          for (let ss of this.scrollTargets = Ms) ss.addEventListener("scroll", this.onScroll)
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
        this.active || (this.observer.observe(this.dom, Za), Ua && this.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.active = !0)
      }
      stop() {
        this.active && (this.active = !1, this.observer.disconnect(), Ua && this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData))
      }
      clear() {
        this.processRecords(), this.queue.length = 0, this.selectionChanged = !1
      }
      delayAndroidKey(ss, Ms) {
        var qs;
        if (!this.delayedAndroidKey) {
          let ss = () => {
            let ss = this.delayedAndroidKey;
            if (ss) {
              this.clearDelayedAndroidKey(), this.view.inputState.lastKeyCode = ss.keyCode, this.view.inputState.lastKeyTime = Date.now(), !this.flush() && ss.force && bM(this.dom, ss.key, ss.keyCode)
            }
          };
          this.flushingAndroidKey = this.view.win.requestAnimationFrame(ss)
        }
        this.delayedAndroidKey && "Enter" != ss || (this.delayedAndroidKey = {
          key: ss,
          keyCode: Ms,
          force: this.lastChange < Date.now() - 50 || !!(null === (qs = this.delayedAndroidKey) || void 0 === qs ? void 0 : qs.force)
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
        let Ms = -1,
          qs = -1,
          Ps = !1;
        for (let as of ss) {
          let ss = this.readMutation(as);
          ss && (ss.typeOver && (Ps = !0), -1 == Ms ? ({
            from: Ms,
            to: qs
          } = ss) : (Ms = Math.min(ss.from, Ms), qs = Math.max(ss.to, qs)))
        }
        return {
          from: Ms,
          to: qs,
          typeOver: Ps
        }
      }
      readChange() {
        let {
          from: ss,
          to: Ms,
          typeOver: qs
        } = this.processRecords(), Ps = this.selectionChanged && ys(this.dom, this.selectionRange);
        if (ss < 0 && !Ps) return null;
        ss > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1;
        let as = new aP(this.view, ss, Ms, qs);
        return this.view.docView.domChanged = {
          newSel: as.newSel ? as.newSel.main : null
        }, as
      }
      flush() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.delayedFlush >= 0 || this.delayedAndroidKey) return !1;
        ss && this.readSelectionRange();
        let Ms = this.readChange();
        if (!Ms) return this.view.requestMeasure(), !1;
        let qs = this.view.state,
          Ps = bP(this.view, Ms);
        return this.view.state == qs && (Ms.domChanged || Ms.newSel && !FP(this.view.state.selection, Ms.newSel.main)) && this.view.update([]), Ps
      }
      readMutation(ss) {
        let Ms = this.view.docView.tile.nearest(ss.target);
        if (!Ms || Ms.isWidget()) return null;
        if (Ms.markDirty("attributes" == ss.type), "childList" == ss.type) {
          let qs = Wa(Ms, ss.previousSibling || ss.target.previousSibling, -1),
            Ps = Wa(Ms, ss.nextSibling || ss.target.nextSibling, 1);
          return {
            from: qs ? Ms.posAfter(qs) : Ms.posAtStart,
            to: Ps ? Ms.posBefore(Ps) : Ms.posAtEnd,
            typeOver: !1
          }
        }
        return "characterData" == ss.type ? {
          from: Ms.posAtStart,
          to: Ms.posAtEnd,
          typeOver: ss.target.nodeValue == ss.oldValue
        } : null
      }
      setWindow(ss) {
        ss != this.win && (this.removeWindowListeners(this.win), this.win = ss, this.addWindowListeners(this.win))
      }
      addWindowListeners(ss) {
        ss.addEventListener("resize", this.pG), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : ss.addEventListener("beforeprint", this.onPrint), ss.addEventListener("scroll", this.onScroll), ss.document.addEventListener("selectionchange", this.onSelectionChange)
      }
      removeWindowListeners(ss) {
        ss.removeEventListener("scroll", this.onScroll), ss.removeEventListener("resize", this.pG), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : ss.removeEventListener("beforeprint", this.onPrint), ss.document.removeEventListener("selectionchange", this.onSelectionChange)
      }
      update(ss) {
        this.editContext && (this.editContext.update(ss), ss.startState.facet(VM) != ss.state.facet(VM) && (ss.view.contentDOM.editContext = ss.state.facet(VM) ? this.editContext.editContext : null))
      }
      destroy() {
        var ss, Ms, qs;
        this.stop(), null === (ss = this.intersection) || void 0 === ss || ss.disconnect(), null === (Ms = this.gapIntersection) || void 0 === Ms || Ms.disconnect(), null === (qs = this.resizeScroll) || void 0 === qs || qs.disconnect();
        for (let Ps of this.scrollTargets) Ps.removeEventListener("scroll", this.onScroll);
        this.removeWindowListeners(this.win), clearTimeout(this.parentCheck), clearTimeout(this.resizeTimeout), this.win.cancelAnimationFrame(this.delayedFlush), this.win.cancelAnimationFrame(this.flushingAndroidKey), this.editContext && (this.view.contentDOM.editContext = null, this.editContext.destroy())
      }
    }

    function Wa(ss, Ms, qs) {
      for (; Ms;) {
        let Ps = Bq.get(Ms);
        if (Ps && Ps.parent == ss) return Ps;
        let as = Ms.parentNode;
        Ms = as != ss.dom ? as : qs > 0 ? Ms.nextSibling : Ms.previousSibling
      }
      return null
    }

    function Ea(ss, Ms) {
      let qs = Ms.startContainer,
        Ps = Ms.startOffset,
        as = Ms.endContainer,
        Ys = Ms.endOffset,
        bs = ss.docView.domAtPos(ss.state.selection.main.anchor, 1);
      return es(bs.node, bs.offset, as, Ys) && ([qs, Ps, as, Ys] = [as, Ys, qs, Ps]), {
        anchorNode: qs,
        anchorOffset: Ps,
        focusNode: as,
        focusOffset: Ys
      }
    }
    class ca {
      constructor(ss) {
        this.from = 0, this.to = 0, this.pendingContextChange = null, this.handlers = Object.create(null), this.composing = null, this.resetRange(ss.state);
        let Ms = this.editContext = new window.EditContext({
          text: ss.state.doc.sliceString(this.from, this.to),
          selectionStart: this.toContextPos(Math.max(this.from, Math.min(this.to, ss.state.selection.main.anchor))),
          selectionEnd: this.toContextPos(ss.state.selection.main.head)
        });
        this.handlers.textupdate = qs => {
          let as = ss.state.selection.main,
            {
              anchor: Ys,
              head: bs
            } = as,
            gs = this.toEditorPos(qs.updateRangeStart),
            vs = this.toEditorPos(qs.updateRangeEnd);
          ss.inputState.composing >= 0 && !this.composing && (this.composing = {
            contextBase: qs.updateRangeStart,
            editorBase: gs,
            drifted: !1
          });
          let Fs = vs - gs > qs.text.length;
          gs == this.from && Ys < this.from ? gs = Ys : vs == this.to && Ys > this.to && (vs = Ys);
          let zs = vP(ss.state.sliceDoc(gs, vs), qs.text, (Fs ? as.from : as.to) - gs, Fs ? "end" : null);
          if (!zs) {
            let Ms = Ps.k.single(this.toEditorPos(qs.selectionStart), this.toEditorPos(qs.selectionEnd));
            return void(FP(Ms, as) || ss.dispatch({
              selection: Ms,
              userEvent: "select"
            }))
          }
          let Xs = {
            from: zs.from + gs,
            to: zs.toA + gs,
            insert: Ps.T.of(qs.text.slice(zs.from, zs.toB).split("\n"))
          };
          if ((Ws.mac || Ws.android) && Xs.from == bs - 1 && /^\. ?$/.test(qs.text) && "off" == ss.contentDOM.getAttribute("autocorrect") && (Xs = {
              from: gs,
              to: vs,
              insert: Ps.T.of([qs.text.replace(".", " ")])
            }), this.pendingContextChange = Xs, !ss.state.readOnly) {
            let Ms = this.to - this.from + (Xs.to - Xs.from + Xs.insert.length);
            gP(ss, Xs, Ps.k.single(this.toEditorPos(qs.selectionStart, Ms), this.toEditorPos(qs.selectionEnd, Ms)))
          }
          this.pendingContextChange && (this.revertPending(ss.state), this.setSelection(ss.state)), Xs.from < Xs.to && !Xs.insert.length && ss.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(Ms.text.slice(Math.max(0, qs.updateRangeStart - 1), Math.min(Ms.text.length, qs.updateRangeStart + 1))) && this.handlers.compositionend(qs)
        }, this.handlers.characterboundsupdate = qs => {
          let Ps = [],
            as = null;
          for (let Ms = this.toEditorPos(qs.rangeStart), Ys = this.toEditorPos(qs.rangeEnd); Ms < Ys; Ms++) {
            let qs = ss.coordsForChar(Ms);
            as = qs && new DOMRect(qs.left, qs.top, qs.right - qs.left, qs.bottom - qs.top) || as || new DOMRect, Ps.push(as)
          }
          Ms.updateCharacterBounds(qs.rangeStart, Ps)
        }, this.handlers.textformatupdate = Ms => {
          let qs = [];
          for (let ss of Ms.getTextFormats()) {
            let Ms = ss.underlineStyle,
              Ps = ss.underlineThickness;
            if (!/none/i.test(Ms) && !/none/i.test(Ps)) {
              let as = this.toEditorPos(ss.rangeStart),
                Ys = this.toEditorPos(ss.rangeEnd);
              if (as < Ys) {
                let ss = `text-decoration: underline ${/^[a-z]/.test(Ms)?Ms+" ":"Dashed"==Ms?"dashed ":"Squiggle"==Ms?"wavy ":""}${/thin/i.test(Ps)?1:2}px`;
                qs.push(Is.mark({
                  attributes: {
                    style: ss
                  }
                }).range(as, Ys))
              }
            }
          }
          ss.dispatch({
            effects: NM.of(Is.set(qs))
          })
        }, this.handlers.compositionstart = () => {
          ss.inputState.composing < 0 && (ss.inputState.composing = 0, ss.inputState.compositionFirstChange = !0)
        }, this.handlers.compositionend = () => {
          if (ss.inputState.composing = -1, ss.inputState.compositionFirstChange = null, this.composing) {
            let {
              drifted: Ms
            } = this.composing;
            this.composing = null, Ms && this.reset(ss.state)
          }
        };
        for (let qs in this.handlers) Ms.addEventListener(qs, this.handlers[qs]);
        this.measureReq = {
          read: ss => {
            this.editContext.updateControlBounds(ss.contentDOM.getBoundingClientRect());
            let Ms = fs(ss.root);
            Ms && Ms.rangeCount && this.editContext.updateSelectionBounds(Ms.getRangeAt(0).getBoundingClientRect())
          }
        }
      }
      applyEdits(ss) {
        let Ms = 0,
          qs = !1,
          Ps = this.pendingContextChange;
        return ss.changes.iterChanges(((as, Ys, bs, gs, vs) => {
          if (qs) return;
          let Fs = vs.length - (Ys - as);
          if (Ps && Ys >= Ps.to) {
            if (Ps.from == as && Ps.to == Ys && Ps.insert.eq(vs)) return Ps = this.pendingContextChange = null, Ms += Fs, void(this.to += Fs);
            Ps = null, this.revertPending(ss.state)
          }
          if (as += Ms, (Ys += Ms) <= this.from) this.from += Fs, this.to += Fs;
          else if (as < this.to) {
            if (as < this.from || Ys > this.to || this.to - this.from + vs.length > 3e4) return void(qs = !0);
            this.editContext.updateText(this.toContextPos(as), this.toContextPos(Ys), vs.toString()), this.to += Fs
          }
          Ms += Fs
        })), Ps && !qs && this.revertPending(ss.state), !qs
      }
      update(ss) {
        let Ms = this.pendingContextChange,
          qs = ss.startState.selection.main;
        this.composing && (this.composing.drifted || !ss.changes.touchesRange(qs.from, qs.to) && ss.transactions.some((ss => !ss.isUserEvent("input.type") && ss.changes.touchesRange(this.from, this.to)))) ? (this.composing.drifted = !0, this.composing.editorBase = ss.changes.mapPos(this.composing.editorBase)) : this.applyEdits(ss) && this.rangeIsValid(ss.state) ? (ss.docChanged || ss.selectionSet || Ms) && this.setSelection(ss.state) : (this.pendingContextChange = null, this.reset(ss.state)), (ss.geometryChanged || ss.docChanged || ss.selectionSet) && ss.view.requestMeasure(this.measureReq)
      }
      resetRange(ss) {
        let {
          head: Ms
        } = ss.selection.main;
        this.from = Math.max(0, Ms - 1e4), this.to = Math.min(ss.doc.length, Ms + 1e4)
      }
      reset(ss) {
        this.resetRange(ss), this.editContext.updateText(0, this.editContext.text.length, ss.doc.sliceString(this.from, this.to)), this.setSelection(ss)
      }
      revertPending(ss) {
        let Ms = this.pendingContextChange;
        this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(Ms.from), this.toContextPos(Ms.from + Ms.insert.length), ss.doc.sliceString(Ms.from, Ms.to))
      }
      setSelection(ss) {
        let {
          main: Ms
        } = ss.selection, qs = this.toContextPos(Math.max(this.from, Math.min(this.to, Ms.anchor))), Ps = this.toContextPos(Ms.head);
        this.editContext.selectionStart == qs && this.editContext.selectionEnd == Ps || this.editContext.updateSelection(qs, Ps)
      }
      rangeIsValid(ss) {
        let {
          head: Ms
        } = ss.selection.main;
        return !(this.from > 0 && Ms - this.from < 500 || this.to < ss.doc.length && this.to - Ms < 500 || this.to - this.from > 3e4)
      }
      toEditorPos(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.to - this.from;
        ss = Math.min(ss, Ms);
        let qs = this.composing;
        return qs && qs.drifted ? qs.editorBase + (ss - qs.contextBase) : ss + this.from
      }
      toContextPos(ss) {
        let Ms = this.composing;
        return Ms && Ms.drifted ? Ms.contextBase + (ss - Ms.editorBase) : ss - this.from
      }
      destroy() {
        for (let ss in this.handlers) this.editContext.removeEventListener(ss, this.handlers[ss])
      }
    }
    class Sa {
      get state() {
        return this.viewState.state
      }
      get viewport() {
        return this.viewState.viewport
      }
      get aPs() {
        return this.viewState.aPs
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
        var Ms;
        this.plugins = [], this.pluginMap = new Map, this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = !1, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.contentDOM = document.createElement("div"), this.scrollDOM = document.createElement("div"), this.scrollDOM.tabIndex = -1, this.scrollDOM.className = "cm-scroller", this.scrollDOM.appendChild(this.contentDOM), this.announceDOM = document.createElement("div"), this.announceDOM.className = "cm-announced", this.announceDOM.setAttribute("aria-live", "polite"), this.dom = document.createElement("div"), this.dom.appendChild(this.announceDOM), this.dom.appendChild(this.scrollDOM), ss.parent && ss.parent.appendChild(this.dom);
        let {
          dispatch: qs
        } = ss;
        this.dispatchTransactions = ss.dispatchTransactions || qs && (ss => ss.forEach((ss => qs(ss, this)))) || (ss => this.update(ss)), this.dispatch = this.dispatch.bind(this), this._root = ss.root || function(ss) {
          for (; ss;) {
            if (ss && (9 == ss.nodeType || 11 == ss.nodeType && ss.host)) return ss;
            ss = ss.assignedSlot || ss.parentNode
          }
          return null
        }(ss.parent) || document, this.viewState = new Ya(this, ss.state || Ps.o.create(ss)), ss.scrollTo && ss.scrollTo.is(hM) && (this.viewState.scrollTarget = ss.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(rM).map((ss => new mM(ss)));
        for (let Ps of this.plugins) Ps.update(this);
        this.observer = new Qa(this), this.inputState = new zP(this), this.inputState.ensureHandlers(this.plugins), this.docView = new lq(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), (null === (Ms = document.fonts) || void 0 === Ms ? void 0 : Ms.ready) && document.fonts.ready.then((() => {
          this.viewState.mustMeasureContent = "refresh", this.requestMeasure()
        }))
      }
      dispatch() {
        for (var ss = arguments.length, Ms = new Array(ss), qs = 0; qs < ss; qs++) Ms[qs] = arguments[qs];
        let as = 1 == Ms.length && Ms[0] instanceof Ps.X ? Ms : 1 == Ms.length && Array.isArray(Ms[0]) ? Ms[0] : [this.state.update(...Ms)];
        this.dispatchTransactions(as, this)
      }
      update(ss) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.update are not allowed while an update is in progress");
        let Ms, qs = !1,
          as = !1,
          Ys = this.state;
        for (let Ps of ss) {
          if (Ps.startState != Ys) throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");
          Ys = Ps.state
        }
        if (this.destroyed) return void(this.viewState.state = Ys);
        let bs = this.hasFocus,
          gs = 0,
          vs = null;
        ss.some((ss => ss.annotation(nP))) ? (this.inputState.notifiedFocused = bs, gs = 1) : bs != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = bs, vs = IP(Ys, bs), vs || (gs = 1));
        let Fs = this.observer.delayedAndroidKey,
          zs = null;
        if (Fs ? (this.observer.clearDelayedAndroidKey(), zs = this.observer.readChange(), (zs && !this.state.doc.eq(Ys.doc) || !this.state.selection.eq(Ys.selection)) && (zs = null)) : this.observer.clear(), Ys.facet(Ps.o.phrases) != this.state.facet(Ps.o.phrases)) return this.setState(Ys);
        Ms = dq.create(this, Ys, ss), Ms.flags |= gs;
        let Xs = this.viewState.scrollTarget;
        try {
          this.updateState = 2;
          for (let Ms of ss) {
            if (Xs && (Xs = Xs.map(Ms.changes)), Ms.scrollIntoView) {
              let {
                main: ss
              } = Ms.state.selection, {
                x: qs,
                y: as
              } = this.state.facet(Sa.cursorScrollMargin);
              Xs = new eM(ss.empty ? ss : Ps.k.cursor(ss.head, ss.head > ss.anchor ? -1 : 1), "nearest", "nearest", as, qs)
            }
            for (let ss of Ms.effects) ss.is(hM) && (Xs = ss.value.clip(this.state))
          }
          this.viewState.update(Ms, Xs), this.bidiCache = Ka.update(this.bidiCache, Ms.changes), Ms.empty || (this.updatePlugins(Ms), this.inputState.update(Ms)), qs = this.docView.update(Ms), this.state.facet(zq) != this.styleModules && this.mountStyles(), as = this.updateAttrs(), this.showAnnouncements(ss), this.docView.updateSelection(qs, ss.some((ss => ss.isUserEvent("select.pointer"))))
        } finally {
          this.updateState = 0
        }
        if (Ms.startState.facet(oa) != Ms.state.facet(oa) && (this.viewState.mustMeasureContent = !0), (qs || as || Xs || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(), qs && this.docViewUpdate(), !Ms.empty)
          for (let Ps of this.state.facet(LM)) try {
            Ps(Ms)
          } catch (ds) {
            uM(this.state, ds, "update listener")
          }(vs || zs) && Promise.resolve().then((() => {
            vs && this.state == vs.startState && this.dispatch(vs), zs && !bP(this, zs) && Fs.force && bM(this.contentDOM, Fs.key, Fs.keyCode)
          }))
      }
      setState(ss) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");
        if (this.destroyed) return void(this.viewState.state = ss);
        this.updateState = 2;
        let Ms = this.hasFocus;
        try {
          for (let ss of this.plugins) ss.destroy(this);
          this.viewState = new Ya(this, ss), this.plugins = ss.facet(rM).map((ss => new mM(ss))), this.pluginMap.clear();
          for (let ss of this.plugins) ss.update(this);
          this.docView.destroy(), this.docView = new lq(this), this.inputState.ensureHandlers(this.plugins), this.mountStyles(), this.updateAttrs(), this.bidiCache = []
        } finally {
          this.updateState = 0
        }
        Ms && this.focus(), this.requestMeasure()
      }
      updatePlugins(ss) {
        let Ms = ss.startState.facet(rM),
          qs = ss.state.facet(rM);
        if (Ms != qs) {
          let Ps = [];
          for (let as of qs) {
            let qs = Ms.indexOf(as);
            if (qs < 0) Ps.push(new mM(as));
            else {
              let Ms = this.plugins[qs];
              Ms.mustUpdate = ss, Ps.push(Ms)
            }
          }
          for (let Ms of this.plugins) Ms.mustUpdate != ss && Ms.destroy(this);
          this.plugins = Ps, this.pluginMap.clear()
        } else
          for (let Ps of this.plugins) Ps.mustUpdate = ss;
        for (let Ps = 0; Ps < this.plugins.length; Ps++) this.plugins[Ps].update(this);
        Ms != qs && this.inputState.ensureHandlers(this.plugins)
      }
      docViewUpdate() {
        for (let Ms of this.plugins) {
          let qs = Ms.value;
          if (qs && qs.docViewUpdate) try {
            qs.docViewUpdate(this)
          } catch (ss) {
            uM(this.state, ss, "doc view update listener")
          }
        }
      }
      measure() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.destroyed) return;
        if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) return this.measureScheduled = -1, void this.requestMeasure();
        this.measureScheduled = 0, ss && this.observer.forceFlush();
        let Ms = null,
          qs = this.viewState.scrollParent,
          Ps = this.viewState.getScrollOffset(),
          {
            scrollAnchorPos: as,
            scrollAnchorHeight: Ys
          } = this.viewState;
        Math.abs(Ps - this.viewState.scrollOffset) > 1 && (Ys = -1), this.viewState.scrollAnchorHeight = -1;
        try {
          for (let ss = 0;; ss++) {
            if (Ys < 0)
              if (gM(qs || this.win)) as = -1, Ys = this.viewState.heightMap.height;
              else {
                let ss = this.viewState.scrollAnchorAt(Ps);
                as = ss.from, Ys = ss.top
              } this.updateState = 1;
            let gs = this.viewState.measure();
            if (!gs && !this.measureRequests.length && null == this.viewState.scrollTarget) break;
            if (ss > 5) {
              console.warn(this.measureRequests.length ? "Measure loop restarted more than 5 times" : "Viewport failed to stabilize");
              break
            }
            let vs = [];
            4 & gs || ([this.measureRequests, vs] = [vs, this.measureRequests]);
            let Fs = vs.map((ss => {
                try {
                  return ss.read(this)
                } catch (Ms) {
                  return uM(this.state, Ms), Ha
                }
              })),
              zs = dq.create(this, this.state, []),
              Xs = !1;
            zs.flags |= gs, Ms ? Ms.flags |= gs : Ms = zs, this.updateState = 2, zs.empty || (this.updatePlugins(zs), this.inputState.update(zs), this.updateAttrs(), Xs = this.docView.update(zs), Xs && this.docViewUpdate());
            for (let ss = 0; ss < vs.length; ss++)
              if (Fs[ss] != Ha) try {
                let Ms = vs[ss];
                Ms.write && Ms.write(Fs[ss], this)
              } catch (bs) {
                uM(this.state, bs)
              }
            if (Xs && this.docView.updateSelection(!0), !zs.viewportChanged && 0 == this.measureRequests.length) {
              if (this.viewState.editorHeight) {
                if (this.viewState.scrollTarget) {
                  this.docView.scrollIntoView(this.viewState.scrollTarget), this.viewState.scrollTarget = null, Ys = -1;
                  continue
                } {
                  let ss = ((as < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(as).top) - Ys) / this.scaleY;
                  if ((ss > 1 || ss < -1) && (qs == this.scrollDOM || this.hasFocus || Math.max(this.inputState.lastWheelEvent, this.inputState.lastTouchTime) > Date.now() - 100)) {
                    Ps += ss, qs ? qs.scrollTop += ss : this.win.scrollBy(0, ss), Ys = -1;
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
        if (Ms && !Ms.empty)
          for (let gs of this.state.facet(LM)) gs(Ms)
      }
      get themeClasses() {
        return Oa + " " + (this.state.facet(Ba) ? ia : Ja) + " " + this.state.facet(oa)
      }
      updateAttrs() {
        let ss = na(this, sq, {
            class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses
          }),
          Ms = {
            spellcheck: "false",
            autocorrect: "off",
            autocapitalize: "off",
            writingsuggestions: "false",
            translate: "no",
            contenteditable: this.state.facet(VM) ? "true" : "false",
            class: "cm-content",
            style: `${Ws.tabSize}: ${this.state.tabSize}`,
            role: "textbox",
            "aria-multiline": "true"
          };
        this.state.readOnly && (Ms["aria-readonly"] = "true"), na(this, Mq, Ms);
        let qs = this.observer.ignore((() => {
          let qs = ps(this.contentDOM, this.contentAttrs, Ms),
            Ps = ps(this.dom, this.editorAttrs, ss);
          return qs || Ps
        }));
        return this.editorAttrs = ss, this.contentAttrs = Ms, qs
      }
      showAnnouncements(ss) {
        let Ms = !0;
        for (let qs of ss)
          for (let ss of qs.effects)
            if (ss.is(Sa.announce)) {
              Ms && (this.announceDOM.textContent = ""), Ms = !1, this.announceDOM.appendChild(document.createElement("div")).textContent = ss.value
            }
      }
      mountStyles() {
        this.styleModules = this.state.facet(zq);
        let ss = this.state.facet(Sa.cspNonce);
        as.e.mount(this.root, this.styleModules.concat(Ga).reverse(), ss ? {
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
            for (let Ms = 0; Ms < this.measureRequests.length; Ms++)
              if (this.measureRequests[Ms].key === ss.key) return void(this.measureRequests[Ms] = ss);
          this.measureRequests.push(ss)
        }
      }
      plugin(ss) {
        let Ms = this.pluginMap.get(ss);
        return (void 0 === Ms || Ms && Ms.plugin != ss) && this.pluginMap.set(ss, Ms = this.plugins.find((Ms => Ms.plugin == ss)) || null), Ms && Ms.update(this).value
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
      moveByChar(ss, Ms, qs) {
        return Vq(this, ss, hq(this, ss, Ms, qs))
      }
      moveByGroup(ss, Ms) {
        return Vq(this, ss, hq(this, ss, Ms, (Ms => function(ss, Ms, qs) {
          let as = ss.state.charCategorizer(Ms),
            Ys = as(qs);
          return ss => {
            let Ms = as(ss);
            return Ys == Ps.i.Space && (Ys = Ms), Ys == Ms
          }
        }(this, ss.head, Ms))))
      }
      visualLineSide(ss, Ms) {
        let qs = this.bidiSpans(ss),
          as = this.textDirectionAt(ss.from),
          Ys = qs[Ms ? qs.length - 1 : 0];
        return Ps.k.cursor(Ys.side(Ms, as) + ss.from, Ys.forward(!Ms, as) ? 1 : -1)
      }
      moveToLineBoundary(ss, Ms) {
        return function(ss, Ms, qs, as) {
          let Ys = eq(ss, Ms.head, Ms.assoc || -1),
            bs = as && Ys.type == ns.Text && (ss.lineWrapping || Ys.widgetLineBreaks) ? ss.coordsAtPos(Ms.assoc < 0 && Ms.head > Ys.from ? Ms.head - 1 : Ms.head) : null;
          if (bs) {
            let Ms = ss.dom.getBoundingClientRect(),
              as = ss.textDirectionAt(Ys.from),
              gs = ss.posAtCoords({
                x: qs == (as == XM.LTR) ? Ms.right - 1 : Ms.left + 1,
                y: (bs.top + bs.bottom) / 2
              });
            if (null != gs) return Ps.k.cursor(gs, qs ? -1 : 1)
          }
          return Ps.k.cursor(qs ? Ys.to : Ys.from, qs ? -1 : 1)
        }(this, ss, Ms, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2])
      }
      moveVertically(ss, Ms, qs) {
        return Vq(this, ss, function(ss, Ms, qs, as) {
          let Ys = Ms.head,
            bs = qs ? 1 : -1;
          if (Ys == (qs ? ss.state.doc.length : 0)) return Ps.k.cursor(Ys, Ms.assoc);
          let gs, vs = Ms.goalColumn,
            Fs = ss.contentDOM.getBoundingClientRect(),
            zs = ss.coordsAtPos(Ys, Ms.assoc || ((Ms.empty ? qs : Ms.head == Ms.from) ? 1 : -1)),
            Xs = ss.documentTop;
          if (zs) null == vs && (vs = zs.left - Fs.left), gs = bs < 0 ? zs.top : zs.bottom;
          else {
            let Ms = ss.viewState.lineBlockAt(Ys);
            null == vs && (vs = Math.min(Fs.right - Fs.left, ss.defaultCharacterWidth * (Ys - Ms.from))), gs = (bs < 0 ? Ms.top : Ms.bottom) + Xs
          }
          let ds = Fs.left + vs,
            os = ss.viewState.heightOracle.textHeight >> 1,
            Bs = null !== as && void 0 !== as ? as : os;
          for (let Os = 0;; Os += os) {
            let Ms = gs + (Bs + Os) * bs,
              as = rq(ss, {
                x: ds,
                y: Ms
              }, !1, bs);
            if (qs ? Ms > Fs.bottom : Ms < Fs.top) return Ps.k.cursor(as.pos, as.assoc);
            let Ys = ss.coordsAtPos(as.pos, as.assoc),
              zs = Ys ? (Ys.top + Ys.bottom) / 2 : 0;
            if (!Ys || (qs ? zs > gs : zs < gs)) return Ps.k.cursor(as.pos, as.assoc, void 0, vs)
          }
        }(this, ss, Ms, qs))
      }
      domAtPos(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return this.docView.domAtPos(ss, Ms)
      }
      posAtDOM(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.docView.posFromDOM(ss, Ms)
      }
      posAtCoords(ss) {
        let Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this.readMeasured();
        let qs = rq(this, ss, Ms);
        return qs && qs.pos
      }
      posAndSideAtCoords(ss) {
        let Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return this.readMeasured(), rq(this, ss, Ms)
      }
      coordsAtPos(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.readMeasured();
        let qs = this.docView.coordsAt(ss, Ms);
        if (!qs || qs.left == qs.right) return qs;
        let Ps = this.state.doc.lineAt(ss),
          as = this.bidiSpans(Ps);
        return ws(qs, as[ZM.find(as, ss - Ps.from, -1, Ms)].dir == XM.LTR == Ms > 0)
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
        return !this.state.facet(RM) || ss < this.viewport.from || ss > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(ss))
      }
      get lineWrapping() {
        return this.viewState.heightOracle.lineWrapping
      }
      bidiSpans(ss) {
        if (ss.length > pa) return SM(ss.length);
        let Ms, qs = this.textDirectionAt(ss.from);
        for (let as of this.bidiCache)
          if (as.from == ss.from && as.dir == qs && (as.fresh || UM(as.isolates, Ms = gq(this, ss)))) return as.order;
        Ms || (Ms = gq(this, ss));
        let Ps = cM(ss.text, qs, Ms);
        return this.bidiCache.push(new Ka(ss.from, ss.to, qs, Ms, !0, Ps)), Ps
      }
      get hasFocus() {
        var ss;
        return (this.dom.ownerDocument.hasFocus() || Ws.safari && (null === (ss = this.inputState) || void 0 === ss ? void 0 : ss.lastContextMenu) > Date.now() - 3e4) && this.root.activeElement == this.contentDOM
      }
      focus() {
        this.observer.ignore((() => {
          aM(this.contentDOM), this.docView.updateSelection()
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
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var qs, as, Ys, bs;
        return hM.of(new eM("number" == typeof ss ? Ps.k.cursor(ss) : ss, null !== (qs = Ms.y) && void 0 !== qs ? qs : "nearest", null !== (as = Ms.x) && void 0 !== as ? as : "nearest", null !== (Ys = Ms.yMargin) && void 0 !== Ys ? Ys : 5, null !== (bs = Ms.xMargin) && void 0 !== bs ? bs : 5))
      }
      scrollSnapshot() {
        let {
          scrollTop: ss,
          scrollLeft: Ms
        } = this.scrollDOM, qs = this.viewState.scrollAnchorAt(ss);
        return hM.of(new eM(Ps.k.cursor(qs.from), "start", "start", qs.top - ss, Ms, !0))
      }
      setTabFocusMode(ss) {
        null == ss ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : "boolean" == typeof ss ? this.inputState.tabFocusMode = ss ? 0 : -1 : 0 != this.inputState.tabFocusMode && (this.inputState.tabFocusMode = Date.now() + ss)
      }
      static domEventHandlers(ss) {
        return jM.define((() => ({})), {
          eventHandlers: ss
        })
      }
      static domEventObservers(ss) {
        return jM.define((() => ({})), {
          eventObservers: ss
        })
      }
      static theme(ss, Ms) {
        let qs = as.e.newName(),
          Ps = [oa.of(qs), zq.of(ta(`.${qs}`, ss))];
        return Ms && Ms.dark && Ps.push(Ba.of(!0)), Ps
      }
      static baseTheme(ss) {
        return Ps.x.lowest(zq.of(ta("." + Oa, ss, Da)))
      }
      static findFromDOM(ss) {
        var Ms;
        let qs = ss.querySelector(".cm-content"),
          Ps = qs && Bq.get(qs) || Bq.get(ss);
        return (null === (Ms = null === Ps || void 0 === Ps ? void 0 : Ps.root) || void 0 === Ms ? void 0 : Ms.view) || null
      }
    }
    Sa.styleModule = zq, Sa.inputHandler = TM, Sa.clipboardInputFilter = AM, Sa.clipboardOutputFilter = fM, Sa.scrollHandler = CM, Sa.focusChangeEffect = lM, Sa.perLineTextDirection = RM, Sa.exceptionSink = xM, Sa.updateListener = LM, Sa.editable = VM, Sa.mouseSelectionStyle = kM, Sa.dragMovesSelection = IM, Sa.clickAddsSelectionRange = nM, Sa.AP = qq, Sa.blockWrappers = Pq, Sa.outerDecorations = aq, Sa.atomicRanges = Yq, Sa.bidiIsolatedRanges = bq, Sa.cursorScrollMargin = Ps.q.define({
      combine: ss => {
        let Ms = 5,
          qs = 5;
        for (let Ps of ss) "number" == typeof Ps ? Ms = qs = Ps : ({
          x: Ms,
          y: qs
        } = Ps);
        return {
          x: Ms,
          y: qs
        }
      }
    }), Sa.scrollMargins = vq, Sa.darkTheme = Ba, Sa.cspNonce = Ps.q.define({
      combine: ss => ss.length ? ss[0] : ""
    }), Sa.contentAttributes = Mq, Sa.editorAttributes = sq, Sa.lineWrapping = Sa.contentAttributes.of({
      class: "cm-lineWrapping"
    }), Sa.announce = Ps.M.define();
    const pa = 4096,
      Ha = {};
    class Ka {
      constructor(ss, Ms, qs, Ps, as, Ys) {
        this.from = ss, this.to = Ms, this.dir = qs, this.isolates = Ps, this.fresh = as, this.order = Ys
      }
      static update(ss, Ms) {
        if (Ms.empty && !ss.some((ss => ss.fresh))) return ss;
        let qs = [],
          Ps = ss.length ? ss[ss.length - 1].dir : XM.LTR;
        for (let as = Math.max(0, ss.length - 10); as < ss.length; as++) {
          let Ys = ss[as];
          Ys.dir != Ps || Ms.touchesRange(Ys.from, Ys.to) || qs.push(new Ka(Ms.mapPos(Ys.from, 1), Ms.mapPos(Ys.to, -1), Ys.dir, Ys.isolates, !1, Ys.order))
        }
        return qs
      }
    }

    function na(ss, Ms, qs) {
      for (let Ps = ss.state.facet(Ms), as = Ps.length - 1; as >= 0; as--) {
        let Ms = Ps[as],
          Ys = "function" == typeof Ms ? Ms(ss) : Ms;
        Ys && Es(Ys, qs)
      }
      return qs
    }
    const Ia = Ws.mac ? "mac" : Ws.windows ? "win" : Ws.linux ? "linux" : "key";

    function ka(ss, Ms, qs) {
      return Ms.altKey && (ss = "Alt-" + ss), Ms.ctrlKey && (ss = "Ctrl-" + ss), Ms.metaKey && (ss = "Meta-" + ss), !1 !== qs && Ms.shiftKey && (ss = "Shift-" + ss), ss
    }
    const xa = Ps.x.default(Sa.domEventHandlers({
        keydown: (ss, Ms) => Ca(la(Ms.state), ss, Ms, "editor")
      })),
      La = Ps.q.define({
        enables: xa
      }),
      Ta = new WeakMap;

    function la(ss) {
      let Ms = ss.facet(La),
        qs = Ta.get(Ms);
      return qs || Ta.set(Ms, qs = function(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ia,
          qs = Object.create(null),
          Ps = Object.create(null),
          as = (ss, Ms) => {
            let qs = Ps[ss];
            if (null == qs) Ps[ss] = Ms;
            else if (qs != Ms) throw new Error("Key binding " + ss + " is used both as a regular binding and as a multi-stroke prefix")
          },
          Ys = (ss, Ps, Ys, bs, gs) => {
            var vs, Fs;
            let zs = qs[ss] || (qs[ss] = Object.create(null)),
              Xs = Ps.split(/ (?!$)/).map((ss => function(ss, Ms) {
                const qs = ss.split(/-(?!$)/);
                let Ps, as, Ys, bs, gs = qs[qs.length - 1];
                "Space" == gs && (gs = " ");
                for (let vs = 0; vs < qs.length - 1; ++vs) {
                  const ss = qs[vs];
                  if (/^(cmd|meta|m)$/i.test(ss)) bs = !0;
                  else if (/^a(lt)?$/i.test(ss)) Ps = !0;
                  else if (/^(c|ctrl|control)$/i.test(ss)) as = !0;
                  else if (/^s(hift)?$/i.test(ss)) Ys = !0;
                  else {
                    if (!/^mod$/i.test(ss)) throw new Error("Unrecognized modifier name: " + ss);
                    "mac" == Ms ? bs = !0 : as = !0
                  }
                }
                return Ps && (gs = "Alt-" + gs), as && (gs = "Ctrl-" + gs), bs && (gs = "Meta-" + gs), Ys && (gs = "Shift-" + gs), gs
              }(ss, Ms)));
            for (let Ms = 1; Ms < Xs.length; Ms++) {
              let qs = Xs.slice(0, Ms).join(" ");
              as(qs, !0), zs[qs] || (zs[qs] = {
                preventDefault: !0,
                stopPropagation: !1,
                run: [Ms => {
                  let Ps = fa = {
                    view: Ms,
                    prefix: qs,
                    scope: ss
                  };
                  return setTimeout((() => {
                    fa == Ps && (fa = null)
                  }), Ra), !0
                }]
              })
            }
            let ds = Xs.join(" ");
            as(ds, !1);
            let os = zs[ds] || (zs[ds] = {
              preventDefault: !1,
              stopPropagation: !1,
              run: (null === (Fs = null === (vs = zs._any) || void 0 === vs ? void 0 : vs.run) || void 0 === Fs ? void 0 : Fs.slice()) || []
            });
            Ys && os.run.push(Ys), bs && (os.preventDefault = !0), gs && (os.stopPropagation = !0)
          };
        for (let bs of ss) {
          let ss = bs.scope ? bs.scope.split(" ") : ["editor"];
          if (bs.any)
            for (let Ms of ss) {
              let ss = qs[Ms] || (qs[Ms] = Object.create(null));
              ss._any || (ss._any = {
                preventDefault: !1,
                stopPropagation: !1,
                run: []
              });
              let {
                any: Ps
              } = bs;
              for (let Ms in ss) ss[Ms].run.push((ss => Ps(ss, ya)))
            }
          let Ps = bs[Ms] || bs.key;
          if (Ps)
            for (let Ms of ss) Ys(Ms, Ps, bs.run, bs.preventDefault, bs.stopPropagation), bs.shift && Ys(Ms, "Shift-" + Ps, bs.shift, bs.preventDefault, bs.stopPropagation)
        }
        return qs
      }(Ms.reduce(((ss, Ms) => ss.concat(Ms)), []))), qs
    }

    function Aa(ss, Ms, qs) {
      return Ca(la(ss.state), Ms, ss, qs)
    }
    let fa = null;
    const Ra = 4e3;
    let ya = null;

    function Ca(ss, Ms, qs, as) {
      ya = Ms;
      let Fs = function(ss) {
          var Ms = !(gs && ss.metaKey && ss.shiftKey && !ss.ctrlKey && !ss.altKey || vs && ss.shiftKey && ss.key && 1 == ss.key.length || "Unidentified" == ss.key) && ss.key || (ss.shiftKey ? bs : Ys)[ss.keyCode] || ss.key || "Unidentified";
          return "Esc" == Ms && (Ms = "Escape"), "Del" == Ms && (Ms = "Delete"), "Left" == Ms && (Ms = "ArrowLeft"), "Up" == Ms && (Ms = "ArrowUp"), "Right" == Ms && (Ms = "ArrowRight"), "Down" == Ms && (Ms = "ArrowDown"), Ms
        }(Ms),
        zs = (0, Ps.Z)(Fs, 0),
        Xs = (0, Ps.$)(zs) == Fs.length && " " != Fs,
        ds = "",
        os = !1,
        Bs = !1,
        Os = !1;
      fa && fa.view == qs && fa.scope == as && (ds = fa.prefix + " ", OP.indexOf(Ms.keyCode) < 0 && (Bs = !0, fa = null));
      let is, Ds, ts = new Set,
        Gs = ss => {
          if (ss) {
            for (let Ms of ss.run)
              if (!ts.has(Ms) && (ts.add(Ms), Ms(qs))) return ss.stopPropagation && (Os = !0), !0;
            ss.preventDefault && (ss.stopPropagation && (Os = !0), Bs = !0)
          }
          return !1
        },
        Zs = ss[as];
      return Zs && (Gs(Zs[ds + ka(Fs, Ms, !Xs)]) ? os = !0 : !Xs || !(Ms.altKey || Ms.metaKey || Ms.ctrlKey) || Ws.windows && Ms.ctrlKey && Ms.altKey || Ws.mac && Ms.altKey && !Ms.ctrlKey && !Ms.metaKey || !(is = Ys[Ms.keyCode]) || is == Fs ? Xs && Ms.shiftKey && Gs(Zs[ds + ka(Fs, Ms, !0)]) && (os = !0) : (Gs(Zs[ds + ka(is, Ms, !0)]) || Ms.shiftKey && (Ds = bs[Ms.keyCode]) != Fs && Ds != is && Gs(Zs[ds + ka(Ds, Ms, !1)])) && (os = !0), !os && Gs(Zs._any) && (os = !0)), Bs && (os = !0), os && Os && Ms.stopPropagation(), ya = null, os
    }
    class ea {
      constructor(ss, Ms, qs, Ps, as) {
        this.className = ss, this.left = Ms, this.top = qs, this.width = Ps, this.height = as
      }
      draw() {
        let ss = document.createElement("div");
        return ss.className = this.className, this.adjust(ss), ss
      }
      update(ss, Ms) {
        return Ms.className == this.className && (this.adjust(ss), !0)
      }
      adjust(ss) {
        ss.style.left = this.left + "px", ss.style.top = this.top + "px", null != this.width && (ss.style.width = this.width + "px"), ss.style.height = this.height + "px"
      }
      eq(ss) {
        return this.left == ss.left && this.top == ss.top && this.width == ss.width && this.height == ss.height && this.className == ss.className
      }
      static forRange(ss, Ms, qs) {
        if (qs.empty) {
          let Ps = ss.coordsAtPos(qs.head, qs.assoc || 1);
          if (!Ps) return [];
          let as = ha(ss);
          return [new ea(Ms, Ps.left - as.left, Ps.top - as.top, null, Ps.bottom - Ps.top)]
        }
        return function(ss, Ms, qs) {
          if (qs.to <= ss.viewport.from || qs.from >= ss.viewport.to) return [];
          let Ps = Math.max(qs.from, ss.viewport.from),
            as = Math.min(qs.to, ss.viewport.to),
            Ys = ss.textDirection == XM.LTR,
            bs = ss.contentDOM,
            gs = bs.getBoundingClientRect(),
            vs = ha(ss),
            Fs = bs.querySelector(".cm-line"),
            zs = Fs && window.getComputedStyle(Fs),
            Xs = gs.left + (zs ? parseInt(zs.paddingLeft) + Math.min(0, parseInt(zs.textIndent)) : 0),
            ds = gs.right - (zs ? parseInt(zs.paddingRight) : 0),
            os = eq(ss, Ps, 1),
            Bs = eq(ss, as, -1),
            Os = os.type == ns.Text ? os : null,
            is = Bs.type == ns.Text ? Bs : null;
          Os && (ss.lineWrapping || os.widgetLineBreaks) && (Os = Na(ss, Ps, 1, Os));
          is && (ss.lineWrapping || Bs.widgetLineBreaks) && (is = Na(ss, as, -1, is));
          if (Os && is && Os.from == is.from && Os.to == is.to) return ts(Gs(qs.from, qs.to, Os));
          {
            let Ms = Os ? Gs(qs.from, null, Os) : Zs(os, !1),
              Ps = is ? Gs(null, qs.to, is) : Zs(Bs, !0),
              as = [];
            return (Os || os).to < (is || Bs).from - (Os && is ? 1 : 0) || os.widgetLineBreaks > 1 && Ms.bottom + ss.defaultLineHeight / 2 < Ps.top ? as.push(Ds(Xs, Ms.bottom, ds, Ps.top)) : Ms.bottom < Ps.top && ss.elementAtHeight((Ms.bottom + Ps.top) / 2).type == ns.Text && (Ms.bottom = Ps.top = (Ms.bottom + Ps.top) / 2), ts(Ms).concat(as).concat(ts(Ps))
          }

          function Ds(ss, qs, Ps, as) {
            return new ea(Ms, ss - vs.left, qs - vs.top, Math.max(0, Ps - ss), as - qs)
          }

          function ts(ss) {
            let {
              top: Ms,
              bottom: qs,
              horizontal: Ps
            } = ss, as = [];
            for (let Ys = 0; Ys < Ps.length; Ys += 2) as.push(Ds(Ps[Ys], Ms, Ps[Ys + 1], qs));
            return as
          }

          function Gs(Ms, qs, Ps) {
            let as = 1e9,
              bs = -1e9,
              gs = [];

            function vs(Ms, qs, vs, Fs, zs) {
              let os = ss.coordsAtPos(Ms, Ms == Ps.to ? -2 : 2),
                Bs = ss.coordsAtPos(vs, vs == Ps.from ? 2 : -2);
              os && Bs && (as = Math.min(os.top, Bs.top, as), bs = Math.max(os.bottom, Bs.bottom, bs), zs == XM.LTR ? gs.push(Ys && qs ? Xs : os.left, Ys && Fs ? ds : Bs.right) : gs.push(!Ys && Fs ? Xs : Bs.left, !Ys && qs ? ds : os.right))
            }
            let Fs = null !== Ms && void 0 !== Ms ? Ms : Ps.from,
              zs = null !== qs && void 0 !== qs ? qs : Ps.to;
            for (let Ys of ss.aPs)
              if (Ys.to > Fs && Ys.from < zs)
                for (let Ps = Math.max(Ys.from, Fs), as = Math.min(Ys.to, zs);;) {
                  let Ys = ss.state.doc.lineAt(Ps);
                  for (let bs of ss.bidiSpans(Ys)) {
                    let ss = bs.from + Ys.from,
                      gs = bs.to + Ys.from;
                    if (ss >= as) break;
                    gs > Ps && vs(Math.max(ss, Ps), null == Ms && ss <= Fs, Math.min(gs, as), null == qs && gs >= zs, bs.dir)
                  }
                  if (Ps = Ys.to + 1, Ps >= as) break
                }
            return 0 == gs.length && vs(Fs, null == Ms, zs, null == qs, ss.textDirection), {
              top: as,
              bottom: bs,
              horizontal: gs
            }
          }

          function Zs(ss, Ms) {
            let qs = gs.top + (Ms ? ss.top : ss.bottom);
            return {
              top: qs,
              bottom: qs,
              horizontal: []
            }
          }
        }(ss, Ms, qs)
      }
    }

    function ha(ss) {
      let Ms = ss.scrollDOM.getBoundingClientRect();
      return {
        left: (ss.textDirection == XM.LTR ? Ms.left : Ms.right - ss.scrollDOM.clientWidth * ss.scaleX) - ss.scrollDOM.scrollLeft * ss.scaleX,
        top: Ms.top - ss.scrollDOM.scrollTop * ss.scaleY
      }
    }

    function Na(ss, Ms, qs, Ps) {
      let as = ss.coordsAtPos(Ms, 2 * qs);
      if (!as) return Ps;
      let Ys = ss.dom.getBoundingClientRect(),
        bs = (as.top + as.bottom) / 2,
        gs = ss.posAtCoords({
          x: Ys.left + 1,
          y: bs
        }),
        vs = ss.posAtCoords({
          x: Ys.right - 1,
          y: bs
        });
      return null == gs || null == vs ? Ps : {
        from: Math.max(Ps.from, Math.min(gs, vs)),
        to: Math.min(Ps.to, Math.max(gs, vs))
      }
    }
    class ua {
      constructor(ss, Ms) {
        this.view = ss, this.layer = Ms, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = {
          read: this.measure.bind(this),
          write: this.draw.bind(this)
        }, this.dom = ss.scrollDOM.appendChild(document.createElement("div")), this.dom.classList.add("cm-layer"), Ms.above && this.dom.classList.add("cm-layer-above"), Ms.class && this.dom.classList.add(Ms.class), this.scale(), this.dom.setAttribute("aria-hidden", "true"), this.setOrder(ss.state), ss.requestMeasure(this.measureReq), Ms.mount && Ms.mount(this.dom, ss)
      }
      update(ss) {
        ss.startState.facet(Va) != ss.state.facet(Va) && this.setOrder(ss.state), (this.layer.update(ss, this.dom) || ss.geometryChanged) && (this.scale(), ss.view.requestMeasure(this.measureReq))
      }
      docViewUpdate(ss) {
        !1 !== this.layer.updateOnDocViewUpdate && ss.requestMeasure(this.measureReq)
      }
      setOrder(ss) {
        let Ms = 0,
          qs = ss.facet(Va);
        for (; Ms < qs.length && qs[Ms] != this.layer;) Ms++;
        this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - Ms)
      }
      measure() {
        return this.layer.markers(this.view)
      }
      scale() {
        let {
          scaleX: ss,
          scaleY: Ms
        } = this.view;
        ss == this.scaleX && Ms == this.scaleY || (this.scaleX = ss, this.scaleY = Ms, this.dom.style.transform = `scale(${1/ss}, ${1/Ms})`)
      }
      draw(ss) {
        if (ss.length != this.drawn.length || ss.some(((ss, Ms) => {
            return qs = ss, Ps = this.drawn[Ms], !(qs.constructor == Ps.constructor && qs.eq(Ps));
            var qs, Ps
          }))) {
          let Ms = this.dom.firstChild,
            qs = 0;
          for (let Ps of ss) Ps.update && Ms && Ps.constructor && this.drawn[qs].constructor && Ps.update(Ms, this.drawn[qs]) ? (Ms = Ms.nextSibling, qs++) : this.dom.insertBefore(Ps.draw(), Ms);
          for (; Ms;) {
            let ss = Ms.nextSibling;
            Ms.remove(), Ms = ss
          }
          this.drawn = ss, Ws.webkit && (this.dom.style.display = this.dom.firstChild ? "" : "none")
        }
      }
      destroy() {
        this.layer.destroy && this.layer.destroy(this.dom, this.view), this.dom.remove()
      }
    }
    const Va = Ps.q.define();

    function wa(ss) {
      return [jM.define((Ms => new ua(Ms, ss))), Va.of(ss)]
    }
    const ra = Ps.q.define({
      combine: ss => (0, Ps.bb)(ss, {
        cursorBlinkRate: 1200,
        drawRangeCursor: !0,
        iosSelectionHandles: !0
      }, {
        cursorBlinkRate: (ss, Ms) => Math.min(ss, Ms),
        drawRangeCursor: (ss, Ms) => ss || Ms
      })
    });

    function ja() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [ra.of(ss), sY, qY, PY, yM.of(!0)]
    }

    function ma(ss) {
      return ss.startState.facet(ra) != ss.state.facet(ra)
    }
    const sY = wa({
      above: !0,
      markers(ss) {
        let {
          state: Ms
        } = ss, qs = Ms.facet(ra), as = [];
        for (let Ys of Ms.selection.GJ) {
          let bs = Ys == Ms.selection.main;
          if (Ys.empty || qs.drawRangeCursor && !(bs && Ws.ios && qs.iosSelectionHandles)) {
            let Ms = bs ? "cm-cursor cm-cursor-primary" : "cm-cursor cm-cursor-secondary",
              qs = Ys.empty ? Ys : Ps.k.cursor(Ys.head, Ys.assoc);
            for (let Ps of ea.forRange(ss, Ms, qs)) as.push(Ps)
          }
        }
        return as
      },
      update(ss, Ms) {
        ss.transactions.some((ss => ss.selection)) && (Ms.style.animationName = "cm-blink" == Ms.style.animationName ? "cm-blink2" : "cm-blink");
        let qs = ma(ss);
        return qs && MY(ss.state, Ms), ss.docChanged || ss.selectionSet || qs
      },
      mount(ss, Ms) {
        MY(Ms.state, ss)
      },
      class: "cm-cursorLayer"
    });

    function MY(ss, Ms) {
      Ms.style.animationDuration = ss.facet(ra).cursorBlinkRate + "ms"
    }
    const qY = wa({
        above: !1,
        markers(ss) {
          let Ms = [],
            {
              main: qs,
              GJ: as
            } = ss.state.selection;
          for (let Ps of as)
            if (!Ps.empty)
              for (let qs of ea.forRange(ss, "cm-selectionBackground", Ps)) Ms.push(qs);
          if (Ws.ios && !qs.empty && ss.state.facet(ra).iosSelectionHandles) {
            for (let as of ea.forRange(ss, "cm-selectionHandle cm-selectionHandle-start", Ps.k.cursor(qs.from, 1))) Ms.push(as);
            for (let as of ea.forRange(ss, "cm-selectionHandle cm-selectionHandle-end", Ps.k.cursor(qs.to, 1))) Ms.push(as)
          }
          return Ms
        },
        update: (ss, Ms) => ss.docChanged || ss.selectionSet || ss.viewportChanged || ma(ss),
        class: "cm-selectionLayer"
      }),
      PY = Ps.x.highest(Sa.theme({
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
      aY = Ps.M.define({
        map: (ss, Ms) => null == ss ? null : Ms.mapPos(ss)
      }),
      YY = Ps.P.define({
        create: () => null,
        update: (ss, Ms) => (null != ss && (ss = Ms.changes.mapPos(ss)), Ms.effects.reduce(((ss, Ms) => Ms.is(aY) ? Ms.value : ss), ss))
      }),
      bY = jM.fromClass(class {
        constructor(ss) {
          this.view = ss, this.cursor = null, this.measureReq = {
            read: this.readPos.bind(this),
            write: this.drawCursor.bind(this)
          }
        }
        update(ss) {
          var Ms;
          let qs = ss.state.field(YY);
          null == qs ? null != this.cursor && (null === (Ms = this.cursor) || void 0 === Ms || Ms.remove(), this.cursor = null) : (this.cursor || (this.cursor = this.view.scrollDOM.appendChild(document.createElement("div")), this.cursor.className = "cm-dropCursor"), (ss.startState.field(YY) != qs || ss.docChanged || ss.geometryChanged) && this.view.requestMeasure(this.measureReq))
        }
        readPos() {
          let {
            view: ss
          } = this, Ms = ss.state.field(YY), qs = null != Ms && ss.coordsAtPos(Ms);
          if (!qs) return null;
          let Ps = ss.scrollDOM.getBoundingClientRect();
          return {
            left: qs.left - Ps.left + ss.scrollDOM.scrollLeft * ss.scaleX,
            top: qs.top - Ps.top + ss.scrollDOM.scrollTop * ss.scaleY,
            height: qs.bottom - qs.top
          }
        }
        drawCursor(ss) {
          if (this.cursor) {
            let {
              scaleX: Ms,
              scaleY: qs
            } = this.view;
            ss ? (this.cursor.style.left = ss.left / Ms + "px", this.cursor.style.top = ss.top / qs + "px", this.cursor.style.height = ss.height / qs + "px") : this.cursor.style.left = "-100000px"
          }
        }
        destroy() {
          this.cursor && this.cursor.remove()
        }
        setDropPos(ss) {
          this.view.state.field(YY) != ss && this.view.dispatch({
            effects: aY.of(ss)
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

    function gY() {
      return [YY, bY]
    }

    function vY(ss, Ms, qs, Ps, as) {
      Ms.lastIndex = 0;
      for (let Ys, bs = ss.iterRange(qs, Ps), gs = qs; !bs.next().done; gs += bs.value.length)
        if (!bs.lineBreak)
          for (; Ys = Ms.exec(bs.value);) as(gs + Ys.index, Ys)
    }
    class FY {
      constructor(ss) {
        const {
          regexp: Ms,
          decoration: qs,
          decorate: Ps,
          boundary: as,
          maxLength: Ys = 1e3
        } = ss;
        if (!Ms.global) throw new RangeError("The regular expression given to MatchDecorator should have its 'g' flag set");
        if (this.regexp = Ms, Ps) this.addMatch = (ss, Ms, qs, as) => Ps(as, qs, qs + ss[0].length, ss, Ms);
        else if ("function" == typeof qs) this.addMatch = (ss, Ms, Ps, as) => {
          let Ys = qs(ss, Ms, Ps);
          Ys && as(Ps, Ps + ss[0].length, Ys)
        };
        else {
          if (!qs) throw new RangeError("Either 'decorate' or 'decoration' should be provided to MatchDecorator");
          this.addMatch = (ss, Ms, Ps, as) => as(Ps, Ps + ss[0].length, qs)
        }
        this.boundary = as, this.maxLength = Ys
      }
      createDeco(ss) {
        let Ms = new Ps.B,
          qs = Ms.add.bind(Ms);
        for (let {
            from: Ps,
            to: as
          }
          of
          function(ss, Ms) {
            let qs = ss.aPs;
            if (1 == qs.length && qs[0].from == ss.viewport.from && qs[0].to == ss.viewport.to) return qs;
            let Ps = [];
            for (let {
                from: as,
                to: Ys
              }
              of qs) as = Math.max(ss.state.doc.lineAt(as).from, as - Ms), Ys = Math.min(ss.state.doc.lineAt(Ys).to, Ys + Ms), Ps.length && Ps[Ps.length - 1].to >= as ? Ps[Ps.length - 1].to = Ys : Ps.push({
              from: as,
              to: Ys
            });
            return Ps
          }(ss, this.maxLength)) vY(ss.state.doc, this.regexp, Ps, as, ((Ms, Ps) => this.addMatch(Ps, ss, Ms, qs)));
        return Ms.finish()
      }
      updateDeco(ss, Ms) {
        let qs = 1e9,
          Ps = -1;
        return ss.docChanged && ss.changes.iterChanges(((Ms, as, Ys, bs) => {
          bs >= ss.view.viewport.from && Ys <= ss.view.viewport.to && (qs = Math.min(Ys, qs), Ps = Math.max(bs, Ps))
        })), ss.viewportMoved || Ps - qs > 1e3 ? this.createDeco(ss.view) : Ps > -1 ? this.updateRange(ss.view, Ms.map(ss.changes), qs, Ps) : Ms
      }
      updateRange(ss, Ms, qs, Ps) {
        for (let as of ss.aPs) {
          let Ys = Math.max(as.from, qs),
            bs = Math.min(as.to, Ps);
          if (bs >= Ys) {
            let qs = ss.state.doc.lineAt(Ys),
              Ps = qs.to < bs ? ss.state.doc.lineAt(bs) : qs,
              gs = Math.max(as.from, qs.from),
              vs = Math.min(as.to, Ps.to);
            if (this.boundary) {
              for (; Ys > qs.from; Ys--)
                if (this.boundary.test(qs.text[Ys - 1 - qs.from])) {
                  gs = Ys;
                  break
                } for (; bs < Ps.to; bs++)
                if (this.boundary.test(Ps.text[bs - Ps.from])) {
                  vs = bs;
                  break
                }
            }
            let Fs, zs = [],
              Xs = (ss, Ms, qs) => zs.push(qs.range(ss, Ms));
            if (qs == Ps)
              for (this.regexp.lastIndex = gs - qs.from;
                (Fs = this.regexp.exec(qs.text)) && Fs.index < vs - qs.from;) this.addMatch(Fs, ss, Fs.index + qs.from, Xs);
            else vY(ss.state.doc, this.regexp, gs, vs, ((Ms, qs) => this.addMatch(qs, ss, Ms, Xs)));
            Ms = Ms.update({
              filterFrom: gs,
              filterTo: vs,
              filter: (ss, Ms) => ss < gs || Ms > vs,
              add: zs
            })
          }
        }
        return Ms
      }
    }
    const zY = null != /x/.unicode ? "gu" : "g",
      XY = new RegExp("[\0-\b\n-\x1f\x7f-\x9f\xad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]", zY),
      dY = {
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
    let oY = null;
    const BY = Ps.q.define({
      combine(ss) {
        let Ms = (0, Ps.bb)(ss, {
          render: null,
          specialChars: XY,
          addSpecialChars: null
        });
        return (Ms.replaceTabs = ! function() {
          var ss;
          if (null == oY && "undefined" != typeof document && document.body) {
            let Ms = document.body.style;
            oY = null != (null !== (ss = Ms.tabSize) && void 0 !== ss ? ss : Ms.MozTabSize)
          }
          return oY || !1
        }()) && (Ms.specialChars = new RegExp("\t|" + Ms.specialChars.source, zY)), Ms.addSpecialChars && (Ms.specialChars = new RegExp(Ms.specialChars.source + "|" + Ms.addSpecialChars.source, zY)), Ms
      }
    });

    function OY() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [BY.of(ss), JY || (JY = jM.fromClass(class {
        constructor(ss) {
          this.view = ss, this.AP = Is.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(ss.state.facet(BY)), this.AP = this.decorator.createDeco(ss)
        }
        makeDecorator(ss) {
          return new FY({
            regexp: ss.specialChars,
            decoration: (Ms, qs, as) => {
              let {
                doc: Ys
              } = qs.state, bs = (0, Ps.Z)(Ms[0], 0);
              if (9 == bs) {
                let ss = Ys.lineAt(as),
                  Ms = qs.state.tabSize,
                  bs = (0, Ps.eb)(ss.text, Ms, as - ss.from);
                return Is.replace({
                  widget: new DY((Ms - bs % Ms) * this.view.defaultCharacterWidth / this.view.scaleX)
                })
              }
              return this.decorationCache[bs] || (this.decorationCache[bs] = Is.replace({
                widget: new iY(ss, bs)
              }))
            },
            boundary: ss.replaceTabs ? void 0 : /[^]/
          })
        }
        update(ss) {
          let Ms = ss.state.facet(BY);
          ss.startState.facet(BY) != Ms ? (this.decorator = this.makeDecorator(Ms), this.AP = this.decorator.createDeco(ss.view)) : this.AP = this.decorator.updateDeco(ss, this.AP)
        }
      }, {
        AP: ss => ss.AP
      }))]
    }
    let JY = null;
    class iY extends Ks {
      constructor(ss, Ms) {
        super(), this.options = ss, this.code = Ms
      }
      eq(ss) {
        return ss.code == this.code
      }
      toDOM(ss) {
        let Ms = function(ss) {
            return ss >= 32 ? "\u2022" : 10 == ss ? "\u2424" : String.fromCharCode(9216 + ss)
          }(this.code),
          qs = ss.state.phrase("Control character") + " " + (dY[this.code] || "0x" + this.code.toString(16)),
          Ps = this.options.render && this.options.render(this.code, qs, Ms);
        if (Ps) return Ps;
        let as = document.createElement("span");
        return as.textContent = Ms, as.title = qs, as.setAttribute("aria-label", qs), as.className = "cm-specialChar", as
      }
      ignoreEvent() {
        return !1
      }
    }
    class DY extends Ks {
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

    function tY() {
      return ZY
    }
    const GY = Is.line({
        class: "cm-activeLine"
      }),
      ZY = jM.fromClass(class {
        constructor(ss) {
          this.AP = this.getDeco(ss)
        }
        update(ss) {
          (ss.docChanged || ss.selectionSet) && (this.AP = this.getDeco(ss.view))
        }
        getDeco(ss) {
          let Ms = -1,
            qs = [];
          for (let Ps of ss.state.selection.GJ) {
            let as = ss.lineBlockAt(Ps.head);
            as.from > Ms && (qs.push(GY.range(as.from)), Ms = as.from)
          }
          return Is.set(qs)
        }
      }, {
        AP: ss => ss.AP
      });
    class UY extends Ks {
      constructor(ss) {
        super(), this.content = ss
      }
      toDOM(ss) {
        let Ms = document.createElement("span");
        return Ms.className = "cm-placeholder", Ms.style.pointerEvents = "none", Ms.appendChild("string" == typeof this.content ? document.createTextNode(this.content) : "function" == typeof this.content ? this.content(ss) : this.content.cloneNode(!0)), Ms.setAttribute("aria-hidden", "true"), Ms
      }
      coordsAt(ss) {
        let Ms = ss.firstChild ? Cs(ss.firstChild) : [];
        if (!Ms.length) return null;
        let qs = window.getComputedStyle(ss.parentNode),
          Ps = ws(Ms[0], "rtl" != qs.direction),
          as = parseInt(qs.lineHeight);
        return Ps.bottom - Ps.top > 1.5 * as ? {
          left: Ps.left,
          right: Ps.right,
          top: Ps.top,
          bottom: Ps.top + as
        } : Ps
      }
      ignoreEvent() {
        return !1
      }
    }

    function QY(ss) {
      let Ms = jM.fromClass(class {
        constructor(Ms) {
          this.view = Ms, this.placeholder = ss ? Is.set([Is.widget({
            widget: new UY(ss),
            side: 1
          }).range(0)]) : Is.none
        }
        get AP() {
          return this.view.state.doc.length ? Is.none : this.placeholder
        }
      }, {
        AP: ss => ss.AP
      });
      return "string" == typeof ss ? [Ms, Sa.contentAttributes.of({
        "aria-placeholder": ss
      })] : Ms
    }
    const WY = 2e3;

    function EY(ss, Ms) {
      let qs = ss.posAtCoords({
          x: Ms.clientX,
          y: Ms.clientY
        }, !1),
        as = ss.state.doc.lineAt(qs),
        Ys = qs - as.from,
        bs = Ys > WY ? -1 : Ys == as.length ? function(ss, Ms) {
          let qs = ss.coordsAtPos(ss.viewport.from);
          return qs ? Math.round(Math.abs((qs.left - Ms) / ss.defaultCharacterWidth)) : -1
        }(ss, Ms.clientX) : (0, Ps.eb)(as.text, ss.state.tabSize, qs - as.from);
      return {
        line: as.number,
        col: bs,
        off: Ys
      }
    }

    function cY(ss, Ms) {
      let qs = EY(ss, Ms),
        as = ss.state.selection;
      return qs ? {
        update(ss) {
          if (ss.docChanged) {
            let Ms = ss.changes.mapPos(ss.startState.doc.line(qs.line).from),
              Ps = ss.state.doc.lineAt(Ms);
            qs = {
              line: Ps.number,
              col: qs.col,
              off: Math.min(qs.off, Ps.length)
            }, as = as.map(ss.changes)
          }
        },
        get(Ms, Ys, bs) {
          let gs = EY(ss, Ms);
          if (!gs) return as;
          let vs = function(ss, Ms, qs) {
            let as = Math.min(Ms.line, qs.line),
              Ys = Math.max(Ms.line, qs.line),
              bs = [];
            if (Ms.off > WY || qs.off > WY || Ms.col < 0 || qs.col < 0) {
              let gs = Math.min(Ms.off, qs.off),
                vs = Math.max(Ms.off, qs.off);
              for (let Ms = as; Ms <= Ys; Ms++) {
                let qs = ss.doc.line(Ms);
                qs.length <= vs && bs.push(Ps.k.range(qs.from + gs, qs.to + vs))
              }
            } else {
              let gs = Math.min(Ms.col, qs.col),
                vs = Math.max(Ms.col, qs.col);
              for (let Ms = as; Ms <= Ys; Ms++) {
                let qs = ss.doc.line(Ms),
                  as = (0, Ps.lb)(qs.text, gs, ss.tabSize, !0);
                if (as < 0) bs.push(Ps.k.cursor(qs.to));
                else {
                  let Ms = (0, Ps.lb)(qs.text, vs, ss.tabSize);
                  bs.push(Ps.k.range(qs.from + as, qs.from + Ms))
                }
              }
            }
            return bs
          }(ss.state, qs, gs);
          return vs.length ? bs ? Ps.k.create(vs.concat(as.GJ)) : Ps.k.create(vs) : as
        }
      } : null
    }

    function SY(ss) {
      let Ms = (null === ss || void 0 === ss ? void 0 : ss.eventFilter) || (ss => ss.altKey && 0 == ss.button);
      return Sa.mouseSelectionStyle.of(((ss, qs) => Ms(qs) ? cY(ss, qs) : null))
    }
    const pY = {
        Alt: [18, ss => !!ss.altKey],
        Control: [17, ss => !!ss.ctrlKey],
        Shift: [16, ss => !!ss.shiftKey],
        Meta: [91, ss => !!ss.metaKey]
      },
      HY = {
        style: "cursor: crosshair"
      };

    function KY() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        [Ms, qs] = pY[ss.key || "Alt"],
        Ps = jM.fromClass(class {
          constructor(ss) {
            this.view = ss, this.isDown = !1
          }
          set(ss) {
            this.isDown != ss && (this.isDown = ss, this.view.update([]))
          }
        }, {
          eventObservers: {
            keydown(ss) {
              this.set(ss.keyCode == Ms || qs(ss))
            },
            keyup(ss) {
              ss.keyCode != Ms && qs(ss) || this.set(!1)
            },
            mousemove(ss) {
              this.set(qs(ss))
            }
          }
        });
      return [Ps, Sa.contentAttributes.of((ss => {
        var Ms;
        return (null === (Ms = ss.plugin(Ps)) || void 0 === Ms ? void 0 : Ms.isDown) ? HY : null
      }))]
    }
    const nY = "-10000px";
    class IY {
      constructor(ss, Ms, qs, Ps) {
        this.facet = Ms, this.createTooltipView = qs, this.removeTooltipView = Ps, this.input = ss.state.facet(Ms), this.tooltips = this.input.filter((ss => ss));
        let as = null;
        this.tooltipViews = this.tooltips.map((ss => as = qs(ss, as)))
      }
      update(ss, Ms) {
        var qs;
        let Ps = ss.state.facet(this.facet),
          as = Ps.filter((ss => ss));
        if (Ps === this.input) {
          for (let Ms of this.tooltipViews) Ms.update && Ms.update(ss);
          return !1
        }
        let Ys = [],
          bs = Ms ? [] : null;
        for (let gs = 0; gs < as.length; gs++) {
          let qs = as[gs],
            Ps = -1;
          if (qs) {
            for (let ss = 0; ss < this.tooltips.length; ss++) {
              let Ms = this.tooltips[ss];
              Ms && Ms.create == qs.create && (Ps = ss)
            }
            if (Ps < 0) Ys[gs] = this.createTooltipView(qs, gs ? Ys[gs - 1] : null), bs && (bs[gs] = !!qs.above);
            else {
              let qs = Ys[gs] = this.tooltipViews[Ps];
              bs && (bs[gs] = Ms[Ps]), qs.update && qs.update(ss)
            }
          }
        }
        for (let gs of this.tooltipViews) Ys.indexOf(gs) < 0 && (this.removeTooltipView(gs), null === (qs = gs.destroy) || void 0 === qs || qs.call(gs));
        return Ms && (bs.forEach(((ss, qs) => Ms[qs] = ss)), Ms.length = bs.length), this.input = Ps, this.tooltips = as, this.tooltipViews = Ys, !0
      }
    }

    function kY(ss) {
      let Ms = ss.dom.ownerDocument.documentElement;
      return {
        top: 0,
        left: 0,
        bottom: Ms.clientHeight,
        right: Ms.clientWidth
      }
    }
    const xY = Ps.q.define({
        combine: ss => {
          var Ms, qs, Ps;
          return {
            position: Ws.ios ? "absolute" : (null === (Ms = ss.find((ss => ss.position))) || void 0 === Ms ? void 0 : Ms.position) || "fixed",
            parent: (null === (qs = ss.find((ss => ss.parent))) || void 0 === qs ? void 0 : qs.parent) || null,
            tooltipSpace: (null === (Ps = ss.find((ss => ss.tooltipSpace))) || void 0 === Ps ? void 0 : Ps.tooltipSpace) || kY
          }
        }
      }),
      LY = new WeakMap,
      TY = jM.fromClass(class {
        constructor(ss) {
          this.view = ss, this.above = [], this.inView = !0, this.madeAbsolute = !1, this.lastTransaction = 0, this.measureTimeout = -1;
          let Ms = ss.state.facet(xY);
          this.position = Ms.position, this.parent = Ms.parent, this.classes = ss.themeClasses, this.createContainer(), this.measureReq = {
            read: this.readMeasure.bind(this),
            write: this.writeMeasure.bind(this),
            key: this
          }, this.resizeObserver = "function" == typeof ResizeObserver ? new ResizeObserver((() => this.measureSoon())) : null, this.manager = new IY(ss, RY, ((ss, Ms) => this.createTooltip(ss, Ms)), (ss => {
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
          let Ms = this.manager.update(ss, this.above);
          Ms && this.observeIntersection();
          let qs = Ms || ss.geometryChanged,
            Ps = ss.state.facet(xY);
          if (Ps.position != this.position && !this.madeAbsolute) {
            this.position = Ps.position;
            for (let ss of this.manager.tooltipViews) ss.dom.style.position = this.position;
            qs = !0
          }
          if (Ps.parent != this.parent) {
            this.parent && this.container.remove(), this.parent = Ps.parent, this.createContainer();
            for (let ss of this.manager.tooltipViews) this.container.appendChild(ss.dom);
            qs = !0
          } else this.parent && this.view.themeClasses != this.classes && (this.classes = this.container.className = this.view.themeClasses);
          qs && this.maybeMeasure()
        }
        createTooltip(ss, Ms) {
          let qs = ss.create(this.view),
            Ps = Ms ? Ms.dom : null;
          if (qs.dom.classList.add("cm-tooltip"), ss.arrow && !qs.dom.querySelector(".cm-tooltip > .cm-tooltip-arrow")) {
            let ss = document.createElement("div");
            ss.className = "cm-tooltip-arrow", qs.dom.appendChild(ss)
          }
          return qs.dom.style.position = this.position, qs.dom.style.top = nY, qs.dom.style.left = "0px", this.container.insertBefore(qs.dom, Ps), qs.mount && qs.mount(this.view), this.resizeObserver && this.resizeObserver.observe(qs.dom), qs
        }
        destroy() {
          var ss, Ms, qs;
          this.view.win.removeEventListener("resize", this.measureSoon);
          for (let Ps of this.manager.tooltipViews) Ps.dom.remove(), null === (ss = Ps.destroy) || void 0 === ss || ss.call(Ps);
          this.parent && this.container.remove(), null === (Ms = this.resizeObserver) || void 0 === Ms || Ms.disconnect(), null === (qs = this.intersectionObserver) || void 0 === qs || qs.disconnect(), clearTimeout(this.measureTimeout)
        }
        readMeasure() {
          let ss = 1,
            Ms = 1,
            qs = !1;
          if ("fixed" == this.position && this.manager.tooltipViews.length) {
            let {
              dom: ss
            } = this.manager.tooltipViews[0];
            if (Ws.safari) {
              let Ms = ss.getBoundingClientRect();
              qs = Math.abs(Ms.top + 1e4) > 1 || Math.abs(Ms.left) > 1
            } else qs = !!ss.offsetParent && ss.offsetParent != this.container.ownerDocument.body
          }
          if (qs || "absolute" == this.position)
            if (this.parent) {
              let qs = this.parent.getBoundingClientRect();
              qs.width && qs.height && (ss = qs.width / this.parent.offsetWidth, Ms = qs.height / this.parent.offsetHeight)
            } else({
              scaleX: ss,
              scaleY: Ms
            } = this.view.viewState);
          let Ps = this.view.scrollDOM.getBoundingClientRect(),
            as = Fq(this.view);
          return {
            visible: {
              left: Ps.left + as.left,
              top: Ps.top + as.top,
              right: Ps.right - as.right,
              bottom: Ps.bottom - as.bottom
            },
            parent: this.parent ? this.container.getBoundingClientRect() : this.view.dom.getBoundingClientRect(),
            pos: this.manager.tooltips.map(((ss, Ms) => {
              let qs = this.manager.tooltipViews[Ms];
              return qs.getCoords ? qs.getCoords(ss.pos) : this.view.coordsAtPos(ss.pos)
            })),
            size: this.manager.tooltipViews.map((ss => {
              let {
                dom: Ms
              } = ss;
              return Ms.getBoundingClientRect()
            })),
            space: this.view.state.facet(xY).tooltipSpace(this.view),
            scaleX: ss,
            scaleY: Ms,
            makeAbsolute: qs
          }
        }
        writeMeasure(ss) {
          var Ms;
          if (ss.makeAbsolute) {
            this.madeAbsolute = !0, this.position = "absolute";
            for (let ss of this.manager.tooltipViews) ss.dom.style.position = "absolute"
          }
          let {
            visible: qs,
            space: Ps,
            scaleX: as,
            scaleY: Ys
          } = ss, bs = [];
          for (let gs = 0; gs < this.manager.tooltips.length; gs++) {
            let vs = this.manager.tooltips[gs],
              Fs = this.manager.tooltipViews[gs],
              {
                dom: zs
              } = Fs,
              Xs = ss.pos[gs],
              ds = ss.size[gs];
            if (!Xs || !1 !== vs.clip && (Xs.bottom <= Math.max(qs.top, Ps.top) || Xs.top >= Math.min(qs.bottom, Ps.bottom) || Xs.right < Math.max(qs.left, Ps.left) - .1 || Xs.left > Math.min(qs.right, Ps.right) + .1)) {
              zs.style.top = nY;
              continue
            }
            let os = vs.arrow ? Fs.dom.querySelector(".cm-tooltip-arrow") : null,
              Bs = os ? 7 : 0,
              Os = ds.right - ds.left,
              is = null !== (Ms = LY.get(Fs)) && void 0 !== Ms ? Ms : ds.bottom - ds.top,
              Ds = Fs.offset || fY,
              ts = this.view.textDirection == XM.LTR,
              Gs = ds.width > Ps.right - Ps.left ? ts ? Ps.left : Ps.right - ds.width : ts ? Math.max(Ps.left, Math.min(Xs.left - (os ? 14 : 0) + Ds.x, Ps.right - Os)) : Math.min(Math.max(Ps.left, Xs.left - Os + (os ? 14 : 0) - Ds.x), Ps.right - Os),
              Zs = this.above[gs];
            !vs.strictSide && (Zs ? Xs.top - is - Bs - Ds.y < Ps.top : Xs.bottom + is + Bs + Ds.y > Ps.bottom) && Zs == Ps.bottom - Xs.bottom > Xs.top - Ps.top && (Zs = this.above[gs] = !Zs);
            let Us = (Zs ? Xs.top - Ps.top : Ps.bottom - Xs.bottom) - Bs;
            if (Us < is && !1 !== Fs.resize) {
              if (Us < this.view.defaultLineHeight) {
                zs.style.top = nY;
                continue
              }
              LY.set(Fs, is), zs.style.height = (is = Us) / Ys + "px"
            } else zs.style.height && (zs.style.height = "");
            let Qs = Zs ? Xs.top - is - Bs - Ds.y : Xs.bottom + Bs + Ds.y,
              Ws = Gs + Os;
            if (!0 !== Fs.overlap)
              for (let ss of bs) ss.left < Ws && ss.right > Gs && ss.top < Qs + is && ss.bottom > Qs && (Qs = Zs ? ss.top - is - 2 - Bs : ss.bottom + Bs + 2);
            if ("absolute" == this.position ? (zs.style.top = (Qs - ss.parent.top) / Ys + "px", lY(zs, (Gs - ss.parent.left) / as)) : (zs.style.top = Qs / Ys + "px", lY(zs, Gs / as)), os) {
              let ss = Xs.left + (ts ? Ds.x : -Ds.x) - (Gs + 14 - 7);
              os.style.left = ss / as + "px"
            }!0 !== Fs.overlap && bs.push({
              left: Gs,
              top: Qs,
              right: Ws,
              bottom: Qs + is
            }), zs.classList.toggle("cm-tooltip-above", Zs), zs.classList.toggle("cm-tooltip-below", !Zs), Fs.positioned && Fs.positioned(ss.space)
          }
        }
        maybeMeasure() {
          if (this.manager.tooltips.length && (this.view.inView && this.view.requestMeasure(this.measureReq), this.inView != this.view.inView && (this.inView = this.view.inView, !this.inView)))
            for (let ss of this.manager.tooltipViews) ss.dom.style.top = nY
        }
      }, {
        eventObservers: {
          scroll() {
            this.maybeMeasure()
          }
        }
      });

    function lY(ss, Ms) {
      let qs = parseInt(ss.style.left, 10);
      (isNaN(qs) || Math.abs(Ms - qs) > 1) && (ss.style.left = Ms + "px")
    }
    const AY = Sa.baseTheme({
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
      fY = {
        x: 0,
        y: 0
      },
      RY = Ps.q.define({
        enables: [TY, AY]
      }),
      yY = Ps.q.define({
        combine: ss => ss.reduce(((ss, Ms) => ss.concat(Ms)), [])
      });
    class CY {
      static create(ss) {
        return new CY(ss)
      }
      constructor(ss) {
        this.view = ss, this.mounted = !1, this.dom = document.createElement("div"), this.dom.classList.add("cm-tooltip-hover"), this.manager = new IY(ss, yY, ((ss, Ms) => this.createHostedView(ss, Ms)), (ss => ss.dom.remove()))
      }
      createHostedView(ss, Ms) {
        let qs = ss.create(this.view);
        return qs.dom.classList.add("cm-tooltip-section"), this.dom.insertBefore(qs.dom, Ms ? Ms.dom.nextSibling : this.dom.firstChild), this.mounted && qs.mount && qs.mount(this.view), qs
      }
      mount(ss) {
        for (let Ms of this.manager.tooltipViews) Ms.mount && Ms.mount(ss);
        this.mounted = !0
      }
      positioned(ss) {
        for (let Ms of this.manager.tooltipViews) Ms.positioned && Ms.positioned(ss)
      }
      update(ss) {
        this.manager.update(ss)
      }
      destroy() {
        var ss;
        for (let Ms of this.manager.tooltipViews) null === (ss = Ms.destroy) || void 0 === ss || ss.call(Ms)
      }
      passProp(ss) {
        let Ms;
        for (let qs of this.manager.tooltipViews) {
          let Ps = qs[ss];
          if (void 0 !== Ps)
            if (void 0 === Ms) Ms = Ps;
            else if (Ms !== Ps) return
        }
        return Ms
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
    const eY = RY.compute([yY], (ss => {
      let Ms = ss.facet(yY);
      return 0 === Ms.length ? null : {
        pos: Math.min(...Ms.map((ss => ss.pos))),
        end: Math.max(...Ms.map((ss => {
          var Ms;
          return null !== (Ms = ss.end) && void 0 !== Ms ? Ms : ss.pos
        }))),
        create: CY.create,
        above: Ms[0].above,
        arrow: Ms.some((ss => ss.arrow))
      }
    }));
    class hY {
      constructor(ss, Ms, qs, Ps, as) {
        this.view = ss, this.source = Ms, this.field = qs, this.setHover = Ps, this.hoverTime = as, this.hoverTimeout = -1, this.restartTimeout = -1, this.pending = null, this.lastMove = {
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
          lastMove: Ms
        } = this, qs = ss.docView.tile.nearest(Ms.target);
        if (!qs) return;
        let Ps, as = 1;
        if (qs.isWidget()) Ps = qs.posAtStart;
        else {
          if (Ps = ss.posAtCoords(Ms), null == Ps) return;
          let qs = ss.coordsAtPos(Ps);
          if (!qs || Ms.y < qs.top || Ms.y > qs.bottom || Ms.x < qs.left - ss.defaultCharacterWidth || Ms.x > qs.right + ss.defaultCharacterWidth) return;
          let Ys = ss.bidiSpans(ss.state.doc.lineAt(Ps)).find((ss => ss.from <= Ps && ss.to >= Ps)),
            bs = Ys && Ys.dir == XM.RTL ? -1 : 1;
          as = Ms.x < qs.left ? -bs : bs
        }
        let Ys = this.source(ss, Ps, as);
        if (null === Ys || void 0 === Ys ? void 0 : Ys.then) {
          let Ms = this.pending = {
            pos: Ps
          };
          Ys.then((qs => {
            this.pending == Ms && (this.pending = null, !qs || Array.isArray(qs) && !qs.length || ss.dispatch({
              effects: this.setHover.of(Array.isArray(qs) ? qs : [qs])
            }))
          }), (Ms => uM(ss.state, Ms, "hover tooltip")))
        } else !Ys || Array.isArray(Ys) && !Ys.length || ss.dispatch({
          effects: this.setHover.of(Array.isArray(Ys) ? Ys : [Ys])
        })
      }
      get tooltip() {
        let ss = this.view.plugin(TY),
          Ms = ss ? ss.manager.tooltips.findIndex((ss => ss.create == CY.create)) : -1;
        return Ms > -1 ? ss.manager.tooltipViews[Ms] : null
      }
      mousemove(ss) {
        var Ms, qs;
        this.lastMove = {
          x: ss.clientX,
          y: ss.clientY,
          target: ss.target,
          time: Date.now()
        }, this.hoverTimeout < 0 && (this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime));
        let {
          active: Ps,
          tooltip: as
        } = this;
        if (Ps.length && as && ! function(ss, Ms) {
            let qs, {
              left: Ps,
              right: as,
              top: Ys,
              bottom: bs
            } = ss.getBoundingClientRect();
            if (qs = ss.querySelector(".cm-tooltip-arrow")) {
              let ss = qs.getBoundingClientRect();
              Ys = Math.min(ss.top, Ys), bs = Math.max(ss.bottom, bs)
            }
            return Ms.clientX >= Ps - NY && Ms.clientX <= as + NY && Ms.clientY >= Ys - NY && Ms.clientY <= bs + NY
          }(as.dom, ss) || this.pending) {
          let {
            pos: as
          } = Ps[0] || this.pending, Ys = null !== (qs = null === (Ms = Ps[0]) || void 0 === Ms ? void 0 : Ms.end) && void 0 !== qs ? qs : as;
          (as == Ys ? this.view.posAtCoords(this.lastMove) == as : function(ss, Ms, qs, Ps, as) {
            let Ys = ss.scrollDOM.getBoundingClientRect(),
              bs = ss.documentTop + ss.documentPadding.top + ss.contentHeight;
            if (Ys.left > Ps || Ys.right < Ps || Ys.top > as || Math.min(Ys.bottom, bs) < as) return !1;
            let gs = ss.posAtCoords({
              x: Ps,
              y: as
            }, !1);
            return gs >= Ms && gs <= qs
          }(this.view, as, Ys, ss.clientX, ss.clientY)) || (this.view.dispatch({
            effects: this.setHover.of([])
          }), this.pending = null)
        }
      }
      mouseleave(ss) {
        clearTimeout(this.hoverTimeout), this.hoverTimeout = -1;
        let {
          active: Ms
        } = this;
        if (Ms.length) {
          let {
            tooltip: Ms
          } = this;
          Ms && Ms.dom.contains(ss.relatedTarget) ? this.watchTooltipLeave(Ms.dom) : this.view.dispatch({
            effects: this.setHover.of([])
          })
        }
      }
      watchTooltipLeave(ss) {
        let Ms = qs => {
          ss.removeEventListener("mouseleave", Ms), this.active.length && !this.view.dom.contains(qs.relatedTarget) && this.view.dispatch({
            effects: this.setHover.of([])
          })
        };
        ss.addEventListener("mouseleave", Ms)
      }
      destroy() {
        clearTimeout(this.hoverTimeout), clearTimeout(this.restartTimeout), this.view.dom.removeEventListener("mouseleave", this.mouseleave), this.view.dom.removeEventListener("mousemove", this.mousemove)
      }
    }
    const NY = 4;

    function uY(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        qs = Ps.M.define(),
        as = Ps.P.define({
          create: () => [],
          update(ss, as) {
            if (ss.length && (Ms.hideOnChange && (as.docChanged || as.selection) ? ss = [] : Ms.hideOn && (ss = ss.filter((ss => !Ms.hideOn(as, ss)))), as.docChanged)) {
              let Ms = [];
              for (let qs of ss) {
                let ss = as.changes.mapPos(qs.pos, -1, Ps.u.TrackDel);
                if (null != ss) {
                  let Ps = Object.assign(Object.create(null), qs);
                  Ps.pos = ss, null != Ps.end && (Ps.end = as.changes.mapPos(Ps.end)), Ms.push(Ps)
                }
              }
              ss = Ms
            }
            for (let Ms of as.effects) Ms.is(qs) && (ss = Ms.value), Ms.is(wY) && (ss = []);
            return ss
          },
          provide: ss => yY.from(ss)
        });
      return {
        active: as,
        extension: [as, jM.define((Ps => new hY(Ps, ss, as, qs, Ms.hoverTime || 300))), eY]
      }
    }

    function VY(ss, Ms) {
      let qs = ss.plugin(TY);
      if (!qs) return null;
      let Ps = qs.manager.tooltips.indexOf(Ms);
      return Ps < 0 ? null : qs.manager.tooltipViews[Ps]
    }
    const wY = Ps.M.define();
    const rY = Ps.q.define({
      combine(ss) {
        let Ms, qs;
        for (let Ps of ss) Ms = Ms || Ps.topContainer, qs = qs || Ps.bottomContainer;
        return {
          topContainer: Ms,
          bottomContainer: qs
        }
      }
    });

    function jY(ss, Ms) {
      let qs = ss.plugin(mY),
        Ps = qs ? qs.specs.indexOf(Ms) : -1;
      return Ps > -1 ? qs.panels[Ps] : null
    }
    const mY = jM.fromClass(class {
      constructor(ss) {
        this.input = ss.state.facet(qb), this.specs = this.input.filter((ss => ss)), this.panels = this.specs.map((Ms => Ms(ss)));
        let Ms = ss.state.facet(rY);
        this.top = new sb(ss, !0, Ms.topContainer), this.bottom = new sb(ss, !1, Ms.bottomContainer), this.top.sync(this.panels.filter((ss => ss.top))), this.bottom.sync(this.panels.filter((ss => !ss.top)));
        for (let qs of this.panels) qs.dom.classList.add("cm-panel"), qs.mount && qs.mount()
      }
      update(ss) {
        let Ms = ss.state.facet(rY);
        this.top.container != Ms.topContainer && (this.top.sync([]), this.top = new sb(ss.view, !0, Ms.topContainer)), this.bottom.container != Ms.bottomContainer && (this.bottom.sync([]), this.bottom = new sb(ss.view, !1, Ms.bottomContainer)), this.top.syncClasses(), this.bottom.syncClasses();
        let qs = ss.state.facet(qb);
        if (qs != this.input) {
          let Ms = qs.filter((ss => ss)),
            Ps = [],
            as = [],
            Ys = [],
            bs = [];
          for (let qs of Ms) {
            let Ms, gs = this.specs.indexOf(qs);
            gs < 0 ? (Ms = qs(ss.view), bs.push(Ms)) : (Ms = this.panels[gs], Ms.update && Ms.update(ss)), Ps.push(Ms), (Ms.top ? as : Ys).push(Ms)
          }
          this.specs = Ms, this.panels = Ps, this.top.sync(as), this.bottom.sync(Ys);
          for (let ss of bs) ss.dom.classList.add("cm-panel"), ss.mount && ss.mount()
        } else
          for (let Ps of this.panels) Ps.update && Ps.update(ss)
      }
      destroy() {
        this.top.sync([]), this.bottom.sync([])
      }
    }, {
      provide: ss => Sa.scrollMargins.of((Ms => {
        let qs = Ms.plugin(ss);
        return qs && {
          top: qs.top.scrollMargin(),
          bottom: qs.bottom.scrollMargin()
        }
      }))
    });
    class sb {
      constructor(ss, Ms, qs) {
        this.view = ss, this.top = Ms, this.container = qs, this.dom = void 0, this.classes = "", this.panels = [], this.syncClasses()
      }
      sync(ss) {
        for (let Ms of this.panels) Ms.destroy && ss.indexOf(Ms) < 0 && Ms.destroy();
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
        for (let Ms of this.panels)
          if (Ms.dom.parentNode == this.dom) {
            for (; ss != Ms.dom;) ss = Mb(ss);
            ss = ss.nextSibling
          } else this.dom.insertBefore(Ms.dom, ss);
        for (; ss;) ss = Mb(ss)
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

    function Mb(ss) {
      let Ms = ss.nextSibling;
      return ss.remove(), Ms
    }
    const qb = Ps.q.define({
      enables: mY
    });

    function Pb(ss, Ms) {
      let qs, as = new Promise((ss => qs = ss)),
        Ys = ss => function(ss, Ms, qs) {
          let Ps = Ms.content ? Ms.content(ss, (() => bs(null))) : null;
          if (!Ps) {
            if (Ps = (0, Xs.e)("form"), Ms.input) {
              let ss = (0, Xs.e)("input", Ms.input);
              /^(text|password|number|email|tel|url)$/.test(ss.type) && ss.classList.add("cm-textfield"), ss.name || (ss.name = "input"), Ps.appendChild((0, Xs.e)("label", (Ms.label || "") + ": ", ss))
            } else Ps.appendChild(document.createTextNode(Ms.label || ""));
            Ps.appendChild(document.createTextNode(" ")), Ps.appendChild((0, Xs.e)("button", {
              class: "cm-button",
              type: "submit"
            }, Ms.submitLabel || "OK"))
          }
          let as = "FORM" == Ps.nodeName ? [Ps] : Ps.querySelectorAll("form");
          for (let gs = 0; gs < as.length; gs++) {
            let ss = as[gs];
            ss.addEventListener("keydown", (Ms => {
              27 == Ms.keyCode ? (Ms.preventDefault(), bs(null)) : 13 == Ms.keyCode && (Ms.preventDefault(), bs(ss))
            })), ss.addEventListener("submit", (Ms => {
              Ms.preventDefault(), bs(ss)
            }))
          }
          let Ys = (0, Xs.e)("div", Ps, (0, Xs.e)("button", {
            onclick: () => bs(null),
            "aria-label": ss.state.phrase("close"),
            class: "cm-dialog-close",
            type: "button"
          }, ["\xd7"]));
          Ms.class && (Ys.className = Ms.class);

          function bs(Ms) {
            Ys.contains(Ys.ownerDocument.activeElement) && ss.focus(), qs(Ms)
          }
          return Ys.classList.add("cm-dialog"), {
            dom: Ys,
            top: Ms.top,
            mount: () => {
              if (Ms.focus) {
                let ss;
                ss = "string" == typeof Ms.focus ? Ps.querySelector(Ms.focus) : Ps.querySelector("input") || Ps.querySelector("button"), ss && "select" in ss ? ss.select() : ss && "focus" in ss && ss.focus()
              }
            }
          }
        }(ss, Ms, qs);
      ss.state.field(ab, !1) ? ss.dispatch({
        effects: Yb.of(Ys)
      }) : ss.dispatch({
        effects: Ps.M.appendConfig.of(ab.init((() => [Ys])))
      });
      let bs = bb.of(Ys);
      return {
        close: bs,
        result: as.then((Ms => ((ss.win.queueMicrotask || (Ms => ss.win.setTimeout(Ms, 10)))((() => {
          ss.state.field(ab).indexOf(Ys) > -1 && ss.dispatch({
            effects: bs
          })
        })), Ms)))
      }
    }
    const ab = Ps.P.define({
        create: () => [],
        update(ss, Ms) {
          for (let qs of Ms.effects) qs.is(Yb) ? ss = [qs.value].concat(ss) : qs.is(bb) && (ss = ss.filter((ss => ss != qs.value)));
          return ss
        },
        provide: ss => qb.computeN([ss], (Ms => Ms.field(ss)))
      }),
      Yb = Ps.M.define(),
      bb = Ps.M.define();
    class gb extends Ps.J {
      compare(ss) {
        return this == ss || this.constructor == ss.constructor && this.eq(ss)
      }
      eq(ss) {
        return !1
      }
      destroy(ss) {}
    }
    gb.prototype.elementClass = "", gb.prototype.toDOM = void 0, gb.prototype.mapMode = Ps.u.TrackBefore, gb.prototype.startSide = gb.prototype.endSide = -1, gb.prototype.point = !0;
    const vb = Ps.q.define(),
      Fb = Ps.q.define(),
      zb = {
        class: "",
        renderEmptyElements: !1,
        elementStyle: "",
        markers: () => Ps.F.empty,
        lineMarker: () => null,
        widgetMarker: () => null,
        lineMarkerChange: null,
        initialSpacer: null,
        updateSpacer: null,
        domEventHandlers: {},
        side: "before"
      },
      Xb = Ps.q.define();

    function db(ss) {
      return [Bb(), Xb.of({
        ...zb,
        ...ss
      })]
    }
    const ob = Ps.q.define({
      combine: ss => ss.some((ss => ss))
    });

    function Bb(ss) {
      let Ms = [Ob];
      return ss && !1 === ss.fixed && Ms.push(ob.of(!0)), Ms
    }
    const Ob = jM.fromClass(class {
      constructor(ss) {
        this.view = ss, this.domAfter = null, this.prevViewport = ss.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.gutters = ss.state.facet(Xb).map((Ms => new tb(ss, Ms))), this.fixed = !ss.state.facet(ob);
        for (let Ms of this.gutters) "after" == Ms.config.side ? this.getDOMAfter().appendChild(Ms.dom) : this.dom.appendChild(Ms.dom);
        this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), ss.scrollDOM.insertBefore(this.dom, ss.contentDOM)
      }
      getDOMAfter() {
        return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domAfter.style.position = this.fixed ? "sticky" : "", this.view.scrollDOM.appendChild(this.domAfter)), this.domAfter
      }
      update(ss) {
        if (this.updateGutters(ss)) {
          let Ms = this.prevViewport,
            qs = ss.view.viewport,
            Ps = Math.min(Ms.to, qs.to) - Math.max(Ms.from, qs.from);
          this.syncGutters(Ps < .8 * (qs.to - qs.from))
        }
        if (ss.geometryChanged) {
          let ss = this.view.contentHeight / this.view.scaleY + "px";
          this.dom.style.minHeight = ss, this.domAfter && (this.domAfter.style.minHeight = ss)
        }
        this.view.state.facet(ob) != !this.fixed && (this.fixed = !this.fixed, this.dom.style.position = this.fixed ? "sticky" : "", this.domAfter && (this.domAfter.style.position = this.fixed ? "sticky" : "")), this.prevViewport = ss.view.viewport
      }
      syncGutters(ss) {
        let Ms = this.dom.nextSibling;
        ss && (this.dom.remove(), this.domAfter && this.domAfter.remove());
        let qs = Ps.F.iter(this.view.state.facet(vb), this.view.viewport.from),
          as = [],
          Ys = this.gutters.map((ss => new Db(ss, this.view.viewport, -this.view.documentPadding.top)));
        for (let Ps of this.view.viewportLineBlocks)
          if (as.length && (as = []), Array.isArray(Ps.type)) {
            let ss = !0;
            for (let Ms of Ps.type)
              if (Ms.type == ns.Text && ss) {
                ib(qs, as, Ms.from);
                for (let ss of Ys) ss.line(this.view, Ms, as);
                ss = !1
              } else if (Ms.widget)
              for (let ss of Ys) ss.widget(this.view, Ms)
          } else if (Ps.type == ns.Text) {
          ib(qs, as, Ps.from);
          for (let ss of Ys) ss.line(this.view, Ps, as)
        } else if (Ps.widget)
          for (let ss of Ys) ss.widget(this.view, Ps);
        for (let Ps of Ys) Ps.finish();
        ss && (this.view.scrollDOM.insertBefore(this.dom, Ms), this.domAfter && this.view.scrollDOM.appendChild(this.domAfter))
      }
      updateGutters(ss) {
        let Ms = ss.startState.facet(Xb),
          qs = ss.state.facet(Xb),
          as = ss.docChanged || ss.heightChanged || ss.viewportChanged || !Ps.F.eq(ss.startState.facet(vb), ss.state.facet(vb), ss.view.viewport.from, ss.view.viewport.to);
        if (Ms == qs)
          for (let Ps of this.gutters) Ps.update(ss) && (as = !0);
        else {
          as = !0;
          let Ps = [];
          for (let as of qs) {
            let qs = Ms.indexOf(as);
            qs < 0 ? Ps.push(new tb(this.view, as)) : (this.gutters[qs].update(ss), Ps.push(this.gutters[qs]))
          }
          for (let ss of this.gutters) ss.dom.remove(), Ps.indexOf(ss) < 0 && ss.destroy();
          for (let ss of Ps) "after" == ss.config.side ? this.getDOMAfter().appendChild(ss.dom) : this.dom.appendChild(ss.dom);
          this.gutters = Ps
        }
        return as
      }
      destroy() {
        for (let ss of this.gutters) ss.destroy();
        this.dom.remove(), this.domAfter && this.domAfter.remove()
      }
    }, {
      provide: ss => Sa.scrollMargins.of((Ms => {
        let qs = Ms.plugin(ss);
        if (!qs || 0 == qs.gutters.length || !qs.fixed) return null;
        let Ps = qs.dom.offsetWidth * Ms.scaleX,
          as = qs.domAfter ? qs.domAfter.offsetWidth * Ms.scaleX : 0;
        return Ms.textDirection == XM.LTR ? {
          left: Ps,
          right: as
        } : {
          right: Ps,
          left: as
        }
      }))
    });

    function Jb(ss) {
      return Array.isArray(ss) ? ss : [ss]
    }

    function ib(ss, Ms, qs) {
      for (; ss.value && ss.from <= qs;) ss.from == qs && Ms.push(ss.value), ss.next()
    }
    class Db {
      constructor(ss, Ms, qs) {
        this.gutter = ss, this.height = qs, this.i = 0, this.cursor = Ps.F.iter(ss.markers, Ms.from)
      }
      addElement(ss, Ms, qs) {
        let {
          gutter: Ps
        } = this, as = (Ms.top - this.height) / ss.scaleY, Ys = Ms.height / ss.scaleY;
        if (this.i == Ps.elements.length) {
          let Ms = new Gb(ss, Ys, as, qs);
          Ps.elements.push(Ms), Ps.dom.appendChild(Ms.dom)
        } else Ps.elements[this.i].update(ss, Ys, as, qs);
        this.height = Ms.bottom, this.i++
      }
      line(ss, Ms, qs) {
        let Ps = [];
        ib(this.cursor, Ps, Ms.from), qs.length && (Ps = Ps.concat(qs));
        let as = this.gutter.config.lineMarker(ss, Ms, Ps);
        as && Ps.unshift(as);
        let Ys = this.gutter;
        (0 != Ps.length || Ys.config.renderEmptyElements) && this.addElement(ss, Ms, Ps)
      }
      widget(ss, Ms) {
        let qs = this.gutter.config.widgetMarker(ss, Ms.widget, Ms),
          Ps = qs ? [qs] : null;
        for (let as of ss.state.facet(Fb)) {
          let qs = as(ss, Ms.widget, Ms);
          qs && (Ps || (Ps = [])).push(qs)
        }
        Ps && this.addElement(ss, Ms, Ps)
      }
      finish() {
        let ss = this.gutter;
        for (; ss.elements.length > this.i;) {
          let Ms = ss.elements.pop();
          ss.dom.removeChild(Ms.dom), Ms.destroy()
        }
      }
    }
    class tb {
      constructor(ss, Ms) {
        this.view = ss, this.config = Ms, this.elements = [], this.spacer = null, this.dom = document.createElement("div"), this.dom.className = "cm-gutter" + (this.config.class ? " " + this.config.class : "");
        for (let qs in Ms.domEventHandlers) this.dom.addEventListener(qs, (Ps => {
          let as, Ys = Ps.target;
          if (Ys != this.dom && this.dom.contains(Ys)) {
            for (; Ys.parentNode != this.dom;) Ys = Ys.parentNode;
            let ss = Ys.getBoundingClientRect();
            as = (ss.top + ss.bottom) / 2
          } else as = Ps.clientY;
          let bs = ss.lineBlockAtHeight(as - ss.documentTop);
          Ms.domEventHandlers[qs](ss, bs, Ps) && Ps.preventDefault()
        }));
        this.markers = Jb(Ms.markers(ss)), Ms.initialSpacer && (this.spacer = new Gb(ss, 0, 0, [Ms.initialSpacer(ss)]), this.dom.appendChild(this.spacer.dom), this.spacer.dom.style.cssText += "visibility: hidden; pointer-events: none")
      }
      update(ss) {
        let Ms = this.markers;
        if (this.markers = Jb(this.config.markers(ss.view)), this.spacer && this.config.updateSpacer) {
          let Ms = this.config.updateSpacer(this.spacer.markers[0], ss);
          Ms != this.spacer.markers[0] && this.spacer.update(ss.view, 0, 0, [Ms])
        }
        let qs = ss.view.viewport;
        return !Ps.F.eq(this.markers, Ms, qs.from, qs.to) || !!this.config.lineMarkerChange && this.config.lineMarkerChange(ss)
      }
      destroy() {
        for (let ss of this.elements) ss.destroy()
      }
    }
    class Gb {
      constructor(ss, Ms, qs, Ps) {
        this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement("div"), this.dom.className = "cm-gutterElement", this.update(ss, Ms, qs, Ps)
      }
      update(ss, Ms, qs, Ps) {
        this.height != Ms && (this.height = Ms, this.dom.style.height = Ms + "px"), this.above != qs && (this.dom.style.marginTop = (this.above = qs) ? qs + "px" : ""),
          function(ss, Ms) {
            if (ss.length != Ms.length) return !1;
            for (let qs = 0; qs < ss.length; qs++)
              if (!ss[qs].compare(Ms[qs])) return !1;
            return !0
          }(this.markers, Ps) || this.setMarkers(ss, Ps)
      }
      setMarkers(ss, Ms) {
        let qs = "cm-gutterElement",
          Ps = this.dom.firstChild;
        for (let as = 0, Ys = 0;;) {
          let bs = Ys,
            gs = as < Ms.length ? Ms[as++] : null,
            vs = !1;
          if (gs) {
            let ss = gs.elementClass;
            ss && (qs += " " + ss);
            for (let Ms = Ys; Ms < this.markers.length; Ms++)
              if (this.markers[Ms].compare(gs)) {
                bs = Ms, vs = !0;
                break
              }
          } else bs = this.markers.length;
          for (; Ys < bs;) {
            let ss = this.markers[Ys++];
            if (ss.toDOM) {
              ss.destroy(Ps);
              let Ms = Ps.nextSibling;
              Ps.remove(), Ps = Ms
            }
          }
          if (!gs) break;
          gs.toDOM && (vs ? Ps = Ps.nextSibling : this.dom.insertBefore(gs.toDOM(ss), Ps)), vs && Ys++
        }
        this.dom.className = qs, this.markers = Ms
      }
      destroy() {
        this.setMarkers(null, [])
      }
    }
    const Zb = Ps.q.define(),
      Ub = Ps.q.define(),
      Qb = Ps.q.define({
        combine: ss => (0, Ps.bb)(ss, {
          formatNumber: String,
          domEventHandlers: {}
        }, {
          domEventHandlers(ss, Ms) {
            let qs = Object.assign({}, ss);
            for (let Ps in Ms) {
              let ss = qs[Ps],
                as = Ms[Ps];
              qs[Ps] = ss ? (Ms, qs, Ps) => ss(Ms, qs, Ps) || as(Ms, qs, Ps) : as
            }
            return qs
          }
        })
      });
    class Wb extends gb {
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

    function Eb(ss, Ms) {
      return ss.state.facet(Qb).formatNumber(Ms, ss.state)
    }
    const cb = Xb.compute([Qb], (ss => ({
      class: "cm-lineNumbers",
      renderEmptyElements: !1,
      markers: ss => ss.state.facet(Zb),
      lineMarker: (ss, Ms, qs) => qs.some((ss => ss.toDOM)) ? null : new Wb(Eb(ss, ss.state.doc.lineAt(Ms.from).number)),
      widgetMarker: (ss, Ms, qs) => {
        for (let Ps of ss.state.facet(Ub)) {
          let as = Ps(ss, Ms, qs);
          if (as) return as
        }
        return null
      },
      lineMarkerChange: ss => ss.startState.facet(Qb) != ss.state.facet(Qb),
      initialSpacer: ss => new Wb(Eb(ss, pb(ss.state.doc.lines))),
      updateSpacer(ss, Ms) {
        let qs = Eb(Ms.view, pb(Ms.view.state.doc.lines));
        return qs == ss.number ? ss : new Wb(qs)
      },
      domEventHandlers: ss.facet(Qb).domEventHandlers,
      side: "before"
    })));

    function Sb() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Qb.of(ss), Bb(), cb]
    }

    function pb(ss) {
      let Ms = 9;
      for (; Ms < ss;) Ms = 10 * Ms + 9;
      return Ms
    }
    const Hb = new class extends gb {
        constructor() {
          super(...arguments), this.elementClass = "cm-activeLineGutter"
        }
      },
      Kb = vb.compute(["selection"], (ss => {
        let Ms = [],
          qs = -1;
        for (let Ps of ss.selection.GJ) {
          let as = ss.doc.lineAt(Ps.head).from;
          as > qs && (qs = as, Ms.push(Hb.range(as)))
        }
        return Ps.F.of(Ms)
      }));

    function nb() {
      return Kb
    }
  },
  56111: (ss, Ms, qs) => {
    qs.d(Ms, {
      A: () => Bs,
      e: () => Ps,
      i: () => os,
      j: () => bs,
      l: () => zs,
      m: () => Fs,
      p: () => ks,
      s: () => Ls,
      w: () => xs
    });
    const Ps = 1024;
    let as = 0;
    class Ys {
      constructor(ss, Ms) {
        this.from = ss, this.to = Ms
      }
    }
    class bs {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.id = as++, this.perNode = !!ss.perNode, this.deserialize = ss.deserialize || (() => {
          throw new Error("This node type doesn't define a deserialize function")
        }), this.combine = ss.combine || null
      }
      add(ss) {
        if (this.perNode) throw new RangeError("Can't add per-node props to node types");
        return "function" != typeof ss && (ss = Fs.match(ss)), Ms => {
          let qs = ss(Ms);
          return void 0 === qs ? null : [this, qs]
        }
      }
    }
    bs.closedBy = new bs({
      deserialize: ss => ss.split(" ")
    }), bs.openedBy = new bs({
      deserialize: ss => ss.split(" ")
    }), bs.group = new bs({
      deserialize: ss => ss.split(" ")
    }), bs.isolate = new bs({
      deserialize: ss => {
        if (ss && "rtl" != ss && "ltr" != ss && "auto" != ss) throw new RangeError("Invalid value for isolate: " + ss);
        return ss || "auto"
      }
    }), bs.contextHash = new bs({
      perNode: !0
    }), bs.lookAhead = new bs({
      perNode: !0
    }), bs.mounted = new bs({
      perNode: !0
    });
    class gs {
      constructor(ss, Ms, qs) {
        let Ps = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.tree = ss, this.overlay = Ms, this.parser = qs, this.bracketed = Ps
      }
      static get(ss) {
        return ss && ss.props && ss.props[bs.mounted.id]
      }
    }
    const vs = Object.create(null);
    class Fs {
      constructor(ss, Ms, qs) {
        let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.name = ss, this.props = Ms, this.id = qs, this.flags = Ps
      }
      static define(ss) {
        let Ms = ss.props && ss.props.length ? Object.create(null) : vs,
          qs = (ss.top ? 1 : 0) | (ss.skipped ? 2 : 0) | (ss.error ? 4 : 0) | (null == ss.name ? 8 : 0),
          Ps = new Fs(ss.name || "", Ms, ss.id, qs);
        if (ss.props)
          for (let as of ss.props)
            if (Array.isArray(as) || (as = as(Ps)), as) {
              if (as[0].perNode) throw new RangeError("Can't store a per-node prop on a node type");
              Ms[as[0].id] = as[1]
            } return Ps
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
          let Ms = this.prop(bs.group);
          return !!Ms && Ms.indexOf(ss) > -1
        }
        return this.id == ss
      }
      static match(ss) {
        let Ms = Object.create(null);
        for (let qs in ss)
          for (let Ps of qs.split(" ")) Ms[Ps] = ss[qs];
        return ss => {
          for (let qs = ss.prop(bs.group), Ps = -1; Ps < (qs ? qs.length : 0); Ps++) {
            let as = Ms[Ps < 0 ? ss.name : qs[Ps]];
            if (as) return as
          }
        }
      }
    }
    Fs.none = new Fs("", Object.create(null), 0, 8);
    class zs {
      constructor(ss) {
        this.types = ss;
        for (let Ms = 0; Ms < ss.length; Ms++)
          if (ss[Ms].id != Ms) throw new RangeError("Node type ids should correspond to array positions when creating a node set")
      }
      extend() {
        let ss = [];
        for (var Ms = arguments.length, qs = new Array(Ms), Ps = 0; Ps < Ms; Ps++) qs[Ps] = arguments[Ps];
        for (let as of this.types) {
          let Ms = null;
          for (let ss of qs) {
            let qs = ss(as);
            if (qs) {
              Ms || (Ms = Object.assign({}, as.props));
              let ss = qs[1],
                Ps = qs[0];
              Ps.combine && Ps.id in Ms && (ss = Ps.combine(Ms[Ps.id], ss)), Ms[Ps.id] = ss
            }
          }
          ss.push(Ms ? new Fs(as.name, Ms, as.id, as.flags) : as)
        }
        return new zs(ss)
      }
    }
    const Xs = new WeakMap,
      ds = new WeakMap;
    var os;
    ! function(ss) {
      ss[ss.ExcludeBuffers = 1] = "ExcludeBuffers", ss[ss.IncludeAnonymous = 2] = "IncludeAnonymous", ss[ss.IgnoreMounts = 4] = "IgnoreMounts", ss[ss.IgnoreOverlays = 8] = "IgnoreOverlays", ss[ss.EnterBracketed = 16] = "EnterBracketed"
    }(os || (os = {}));
    class Bs {
      constructor(ss, Ms, qs, Ps, as) {
        if (this.type = ss, this.children = Ms, this.positions = qs, this.length = Ps, this.props = null, as && as.length) {
          this.props = Object.create(null);
          for (let [ss, Ms] of as) this.props["number" == typeof ss ? ss : ss.id] = Ms
        }
      }
      toString() {
        let ss = gs.get(this);
        if (ss && !ss.overlay) return ss.tree.toString();
        let Ms = "";
        for (let qs of this.children) {
          let ss = qs.toString();
          ss && (Ms && (Ms += ","), Ms += ss)
        }
        return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (Ms.length ? "(" + Ms + ")" : "") : Ms
      }
      cursor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return new ps(this.topNode, ss)
      }
      cursorAt(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          qs = Xs.get(this) || this.topNode,
          Ps = new ps(qs);
        return Ps.moveTo(ss, Ms), Xs.set(this, Ps._tree), Ps
      }
      get topNode() {
        return new Zs(this, 0, 0, null)
      }
      resolve(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          qs = ts(Xs.get(this) || this.topNode, ss, Ms, !1);
        return Xs.set(this, qs), qs
      }
      resolveInner(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          qs = ts(ds.get(this) || this.topNode, ss, Ms, !0);
        return ds.set(this, qs), qs
      }
      resolveStack(ss) {
        return function(ss, Ms, qs) {
          let Ps = ss.resolveInner(Ms, qs),
            as = null;
          for (let Ys = Ps instanceof Zs ? Ps : Ps.context.parent; Ys; Ys = Ys.parent)
            if (Ys.index < 0) {
              let ss = Ys.parent;
              (as || (as = [Ps])).push(ss.resolve(Ms, qs)), Ys = ss
            } else {
              let ss = gs.get(Ys.tree);
              if (ss && ss.overlay && ss.overlay[0].from <= Ms && ss.overlay[ss.overlay.length - 1].to >= Ms) {
                let bs = new Zs(ss.tree, ss.overlay[0].from + Ys.from, -1, Ys);
                (as || (as = [Ps])).push(ts(bs, Ms, qs, !1))
              }
            } return as ? cs(as) : Ps
        }(this, ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0)
      }
      iterate(ss) {
        let {
          enter: Ms,
          leave: qs,
          from: Ps = 0,
          to: as = this.length
        } = ss, Ys = ss.mode || 0, bs = (Ys & os.IncludeAnonymous) > 0;
        for (let gs = this.cursor(Ys | os.IncludeAnonymous);;) {
          let ss = !1;
          if (gs.from <= as && gs.to >= Ps && (!bs && gs.type.isAnonymous || !1 !== Ms(gs))) {
            if (gs.firstChild()) continue;
            ss = !0
          }
          for (; ss && qs && (bs || !gs.type.isAnonymous) && qs(gs), !gs.nextSibling();) {
            if (!gs.parent()) return;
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
          for (let Ms in this.props) ss.push([+Ms, this.props[Ms]]);
        return ss
      }
      balance() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return this.children.length <= 8 ? this : Is(Fs.none, this.children, this.positions, 0, this.children.length, 0, this.length, ((ss, Ms, qs) => new Bs(this.type, ss, Ms, qs, this.propValues)), ss.makeTree || ((ss, Ms, qs) => new Bs(Fs.none, ss, Ms, qs)))
      }
      static build(ss) {
        return function(ss) {
          var Ms;
          let {
            buffer: qs,
            nodeSet: as,
            maxBufferLength: Ys = Ps,
            reused: gs = [],
            minRepeatType: vs = as.types.length
          } = ss, Fs = Array.isArray(qs) ? new Os(qs, qs.length) : qs, zs = as.types, Xs = 0, ds = 0;

          function os(ss, Ms, qs, Ps, bs, Bs) {
            let {
              id: Os,
              start: Ws,
              end: Es,
              size: cs
            } = Fs, Ss = ds, ps = Xs;
            if (cs < 0) {
              if (Fs.next(), -1 == cs) {
                let Ms = gs[Os];
                return qs.push(Ms), void Ps.push(Ws - ss)
              }
              if (-3 == cs) return void(Xs = Os);
              if (-4 == cs) return void(ds = Os);
              throw new RangeError(`Unrecognized record size: ${cs}`)
            }
            let Hs, Ks, ns = zs[Os],
              ks = Ws - ss;
            if (Es - Ws <= Ys && (Ks = Us(Fs.pos - Ms, bs))) {
              let Ms = new Uint16Array(Ks.size - Ks.skip),
                qs = Fs.pos - Ks.size,
                Ps = Ms.length;
              for (; Fs.pos > qs;) Ps = Qs(Ks.start, Ms, Ps);
              Hs = new is(Ms, Es - Ks.start, as), ks = Ks.start - ss
            } else {
              let ss = Fs.pos - cs;
              Fs.next();
              let Ms = [],
                qs = [],
                Ps = Os >= vs ? Os : -1,
                as = 0,
                bs = Es;
              for (; Fs.pos > ss;) Ps >= 0 && Fs.id == Ps && Fs.size >= 0 ? (Fs.end <= bs - Ys && (Gs(Ms, qs, Ws, as, Fs.end, bs, Ps, Ss, ps), as = Ms.length, bs = Fs.end), Fs.next()) : Bs > 2500 ? Ds(Ws, ss, Ms, qs) : os(Ws, ss, Ms, qs, Ps, Bs + 1);
              if (Ps >= 0 && as > 0 && as < Ms.length && Gs(Ms, qs, Ws, as, Ws, bs, Ps, Ss, ps), Ms.reverse(), qs.reverse(), Ps > -1 && as > 0) {
                let ss = ts(ns, ps);
                Hs = Is(ns, Ms, qs, 0, Ms.length, 0, Es - Ws, ss, ss)
              } else Hs = Zs(ns, Ms, qs, Es - Ws, Ss - Es, ps)
            }
            qs.push(Hs), Ps.push(ks)
          }

          function Ds(ss, Ms, qs, Ps) {
            let bs = [],
              gs = 0,
              vs = -1;
            for (; Fs.pos > Ms;) {
              let {
                id: ss,
                start: Ms,
                end: qs,
                size: Ps
              } = Fs;
              if (Ps > 4) Fs.next();
              else {
                if (vs > -1 && Ms < vs) break;
                vs < 0 && (vs = qs - Ys), bs.push(ss, Ms, qs), gs++, Fs.next()
              }
            }
            if (gs) {
              let Ms = new Uint16Array(4 * gs),
                Ys = bs[bs.length - 2];
              for (let ss = bs.length - 3, qs = 0; ss >= 0; ss -= 3) Ms[qs++] = bs[ss], Ms[qs++] = bs[ss + 1] - Ys, Ms[qs++] = bs[ss + 2] - Ys, Ms[qs++] = qs;
              qs.push(new is(Ms, bs[2] - Ys, as)), Ps.push(Ys - ss)
            }
          }

          function ts(ss, Ms) {
            return (qs, Ps, as) => {
              let Ys, gs, vs = 0,
                Fs = qs.length - 1;
              if (Fs >= 0 && (Ys = qs[Fs]) instanceof Bs) {
                if (!Fs && Ys.type == ss && Ys.length == as) return Ys;
                (gs = Ys.prop(bs.lookAhead)) && (vs = Ps[Fs] + Ys.length + gs)
              }
              return Zs(ss, qs, Ps, as, vs, Ms)
            }
          }

          function Gs(ss, Ms, qs, Ps, Ys, bs, gs, vs, Fs) {
            let zs = [],
              Xs = [];
            for (; ss.length > Ps;) zs.push(ss.pop()), Xs.push(Ms.pop() + qs - Ys);
            ss.push(Zs(as.types[gs], zs, Xs, bs - Ys, vs - bs, Fs)), Ms.push(Ys - qs)
          }

          function Zs(ss, Ms, qs, Ps, as, Ys, gs) {
            if (Ys) {
              let ss = [bs.contextHash, Ys];
              gs = gs ? [ss].concat(gs) : [ss]
            }
            if (as > 25) {
              let ss = [bs.lookAhead, as];
              gs = gs ? [ss].concat(gs) : [ss]
            }
            return new Bs(ss, Ms, qs, Ps, gs)
          }

          function Us(ss, Ms) {
            let qs = Fs.fork(),
              Ps = 0,
              as = 0,
              bs = 0,
              gs = qs.end - Ys,
              zs = {
                size: 0,
                start: 0,
                skip: 0
              };
            ss: for (let Ys = qs.pos - ss; qs.pos > Ys;) {
              let ss = qs.size;
              if (qs.id == Ms && ss >= 0) {
                zs.size = Ps, zs.start = as, zs.skip = bs, bs += 4, Ps += 4, qs.next();
                continue
              }
              let Fs = qs.pos - ss;
              if (ss < 0 || Fs < Ys || qs.start < gs) break;
              let Xs = qs.id >= vs ? 4 : 0,
                ds = qs.start;
              for (qs.next(); qs.pos > Fs;) {
                if (qs.size < 0) {
                  if (-3 != qs.size && -4 != qs.size) break ss;
                  Xs += 4
                } else qs.id >= vs && (Xs += 4);
                qs.next()
              }
              as = ds, Ps += ss, bs += Xs
            }
            return (Ms < 0 || Ps == ss) && (zs.size = Ps, zs.start = as, zs.skip = bs), zs.size > 4 ? zs : void 0
          }

          function Qs(ss, Ms, qs) {
            let {
              id: Ps,
              start: as,
              end: Ys,
              size: bs
            } = Fs;
            if (Fs.next(), bs >= 0 && Ps < vs) {
              let gs = qs;
              if (bs > 4) {
                let Ps = Fs.pos - (bs - 4);
                for (; Fs.pos > Ps;) qs = Qs(ss, Ms, qs)
              }
              Ms[--qs] = gs, Ms[--qs] = Ys - ss, Ms[--qs] = as - ss, Ms[--qs] = Ps
            } else - 3 == bs ? Xs = Ps : -4 == bs && (ds = Ps);
            return qs
          }
          let Ws = [],
            Es = [];
          for (; Fs.pos > 0;) os(ss.start || 0, ss.bufferStart || 0, Ws, Es, -1, 0);
          let cs = null !== (Ms = ss.length) && void 0 !== Ms ? Ms : Ws.length ? Es[0] + Ws[0].length : 0;
          return new Bs(zs[ss.topID], Ws.reverse(), Es.reverse(), cs)
        }(ss)
      }
    }
    Bs.empty = new Bs(Fs.none, [], [], 0);
    class Os {
      constructor(ss, Ms) {
        this.buffer = ss, this.index = Ms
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
        return new Os(this.buffer, this.index)
      }
    }
    class is {
      constructor(ss, Ms, qs) {
        this.buffer = ss, this.length = Ms, this.set = qs
      }
      get type() {
        return Fs.none
      }
      toString() {
        let ss = [];
        for (let Ms = 0; Ms < this.buffer.length;) ss.push(this.childString(Ms)), Ms = this.buffer[Ms + 3];
        return ss.join(",")
      }
      childString(ss) {
        let Ms = this.buffer[ss],
          qs = this.buffer[ss + 3],
          Ps = this.set.types[Ms],
          as = Ps.name;
        if (/\W/.test(as) && !Ps.isError && (as = JSON.stringify(as)), qs == (ss += 4)) return as;
        let Ys = [];
        for (; ss < qs;) Ys.push(this.childString(ss)), ss = this.buffer[ss + 3];
        return as + "(" + Ys.join(",") + ")"
      }
      findChild(ss, Ms, qs, Ps, as) {
        let {
          buffer: Ys
        } = this, bs = -1;
        for (let gs = ss; gs != Ms && !(Ds(as, Ps, Ys[gs + 1], Ys[gs + 2]) && (bs = gs, qs > 0)); gs = Ys[gs + 3]);
        return bs
      }
      slice(ss, Ms, qs) {
        let Ps = this.buffer,
          as = new Uint16Array(Ms - ss),
          Ys = 0;
        for (let bs = ss, gs = 0; bs < Ms;) {
          as[gs++] = Ps[bs++], as[gs++] = Ps[bs++] - qs;
          let Ms = as[gs++] = Ps[bs++] - qs;
          as[gs++] = Ps[bs++] - ss, Ys = Math.max(Ys, Ms)
        }
        return new is(as, Ys, this.set)
      }
    }

    function Ds(ss, Ms, qs, Ps) {
      switch (ss) {
        case -2:
          return qs < Ms;
        case -1:
          return Ps >= Ms && qs < Ms;
        case 0:
          return qs < Ms && Ps > Ms;
        case 1:
          return qs <= Ms && Ps > Ms;
        case 2:
          return Ps > Ms;
        case 4:
          return !0
      }
    }

    function ts(ss, Ms, qs, Ps) {
      for (var as; ss.from == ss.to || (qs < 1 ? ss.from >= Ms : ss.from > Ms) || (qs > -1 ? ss.to <= Ms : ss.to < Ms);) {
        let Ms = !Ps && ss instanceof Zs && ss.index < 0 ? null : ss.parent;
        if (!Ms) return ss;
        ss = Ms
      }
      let Ys = Ps ? 0 : os.IgnoreOverlays;
      if (Ps)
        for (let bs = ss, gs = bs.parent; gs; bs = gs, gs = bs.parent) bs instanceof Zs && bs.index < 0 && (null === (as = gs.enter(Ms, qs, Ys)) || void 0 === as ? void 0 : as.from) != bs.from && (ss = gs);
      for (;;) {
        let Ps = ss.enter(Ms, qs, Ys);
        if (!Ps) return ss;
        ss = Ps
      }
    }
    class Gs {
      cursor() {
        return new ps(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)
      }
      getChild(ss) {
        let Ms = Us(this, ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null);
        return Ms.length ? Ms[0] : null
      }
      getChildren(ss) {
        return Us(this, ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
      }
      resolve(ss) {
        return ts(this, ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !1)
      }
      resolveInner(ss) {
        return ts(this, ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !0)
      }
      matchContext(ss) {
        return Qs(this.parent, ss)
      }
      enterUnfinishedNodesBefore(ss) {
        let Ms = this.childBefore(ss),
          qs = this;
        for (; Ms;) {
          let ss = Ms.lastChild;
          if (!ss || ss.to != Ms.to) break;
          ss.type.isError && ss.from == ss.to ? (qs = Ms, Ms = ss.prevSibling) : Ms = ss
        }
        return qs
      }
      get node() {
        return this
      }
      get next() {
        return this.parent
      }
    }
    class Zs extends Gs {
      constructor(ss, Ms, qs, Ps) {
        super(), this._tree = ss, this.from = Ms, this.index = qs, this._parent = Ps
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
      nextChild(ss, Ms, qs, Ps) {
        let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        for (let Ys = this;;) {
          for (let {
              children: bs,
              positions: vs
            } = Ys._tree, Fs = Ms > 0 ? bs.length : -1; ss != Fs; ss += Ms) {
            let Fs, zs = bs[ss],
              Xs = vs[ss] + Ys.from;
            if (as & os.EnterBracketed && zs instanceof Bs && (Fs = gs.get(zs)) && !Fs.overlay && Fs.bracketed && qs >= Xs && qs <= Xs + zs.length || Ds(Ps, qs, Xs, Xs + zs.length))
              if (zs instanceof is) {
                if (as & os.ExcludeBuffers) continue;
                let bs = zs.findChild(0, zs.buffer.length, Ms, qs - Xs, Ps);
                if (bs > -1) return new Es(new Ws(Ys, zs, ss, Xs), null, bs)
              } else if (as & os.IncludeAnonymous || !zs.type.isAnonymous || Hs(zs)) {
              let bs;
              if (!(as & os.IgnoreMounts) && (bs = gs.get(zs)) && !bs.overlay) return new Zs(bs.tree, Xs, ss, Ys);
              let vs = new Zs(zs, Xs, ss, Ys);
              return as & os.IncludeAnonymous || !vs.type.isAnonymous ? vs : vs.nextChild(Ms < 0 ? zs.children.length - 1 : 0, Ms, qs, Ps, as)
            }
          }
          if (as & os.IncludeAnonymous || !Ys.type.isAnonymous) return null;
          if (ss = Ys.index >= 0 ? Ys.index + Ms : Ms < 0 ? -1 : Ys._parent._tree.children.length, Ys = Ys._parent, !Ys) return null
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
      enter(ss, Ms) {
        let qs, Ps = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (!(Ps & os.IgnoreOverlays) && (qs = gs.get(this._tree)) && qs.overlay) {
          let as = ss - this.from,
            Ys = Ps & os.EnterBracketed && qs.bracketed;
          for (let {
              from: ss,
              to: Ps
            }
            of qs.overlay)
            if ((Ms > 0 || Ys ? ss <= as : ss < as) && (Ms < 0 || Ys ? Ps >= as : Ps > as)) return new Zs(qs.tree, qs.overlay[0].from + this.from, -1, this)
        }
        return this.nextChild(0, 1, ss, Ms, Ps)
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

    function Us(ss, Ms, qs, Ps) {
      let as = ss.cursor(),
        Ys = [];
      if (!as.firstChild()) return Ys;
      if (null != qs)
        for (let bs = !1; !bs;)
          if (bs = as.type.is(qs), !as.nextSibling()) return Ys;
      for (;;) {
        if (null != Ps && as.type.is(Ps)) return Ys;
        if (as.type.is(Ms) && Ys.push(as.node), !as.nextSibling()) return null == Ps ? Ys : []
      }
    }

    function Qs(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ms.length - 1;
      for (let Ps = ss; qs >= 0; Ps = Ps.parent) {
        if (!Ps) return !1;
        if (!Ps.type.isAnonymous) {
          if (Ms[qs] && Ms[qs] != Ps.name) return !1;
          qs--
        }
      }
      return !0
    }
    class Ws {
      constructor(ss, Ms, qs, Ps) {
        this.parent = ss, this.buffer = Ms, this.index = qs, this.start = Ps
      }
    }
    class Es extends Gs {
      get name() {
        return this.type.name
      }
      get from() {
        return this.context.start + this.context.buffer.buffer[this.index + 1]
      }
      get to() {
        return this.context.start + this.context.buffer.buffer[this.index + 2]
      }
      constructor(ss, Ms, qs) {
        super(), this.context = ss, this._parent = Ms, this.index = qs, this.type = ss.buffer.set.types[ss.buffer.buffer[qs]]
      }
      child(ss, Ms, qs) {
        let {
          buffer: Ps
        } = this.context, as = Ps.findChild(this.index + 4, Ps.buffer[this.index + 3], ss, Ms - this.context.start, qs);
        return as < 0 ? null : new Es(this.context, this, as)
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
      enter(ss, Ms) {
        if ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0) & os.ExcludeBuffers) return null;
        let {
          buffer: qs
        } = this.context, Ps = qs.findChild(this.index + 4, qs.buffer[this.index + 3], Ms > 0 ? 1 : -1, ss - this.context.start, Ms);
        return Ps < 0 ? null : new Es(this.context, this, Ps)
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
        } = this.context, Ms = ss.buffer[this.index + 3];
        return Ms < (this._parent ? ss.buffer[this._parent.index + 3] : ss.buffer.length) ? new Es(this.context, this._parent, Ms) : this.externalSibling(1)
      }
      get prevSibling() {
        let {
          buffer: ss
        } = this.context, Ms = this._parent ? this._parent.index + 4 : 0;
        return this.index == Ms ? this.externalSibling(-1) : new Es(this.context, this._parent, ss.findChild(Ms, this.index, -1, 0, 4))
      }
      get tree() {
        return null
      }
      toTree() {
        let ss = [],
          Ms = [],
          {
            buffer: qs
          } = this.context,
          Ps = this.index + 4,
          as = qs.buffer[this.index + 3];
        if (as > Ps) {
          let Ys = qs.buffer[this.index + 1];
          ss.push(qs.slice(Ps, as, Ys)), Ms.push(0)
        }
        return new Bs(this.type, ss, Ms, this.to - this.from)
      }
      toString() {
        return this.context.buffer.childString(this.index)
      }
    }

    function cs(ss) {
      if (!ss.length) return null;
      let Ms = 0,
        qs = ss[0];
      for (let Ys = 1; Ys < ss.length; Ys++) {
        let Ps = ss[Ys];
        (Ps.from > qs.from || Ps.to < qs.to) && (qs = Ps, Ms = Ys)
      }
      let Ps = qs instanceof Zs && qs.index < 0 ? null : qs.parent,
        as = ss.slice();
      return Ps ? as[Ms] = Ps : as.splice(Ms, 1), new Ss(as, qs)
    }
    class Ss {
      constructor(ss, Ms) {
        this.heads = ss, this.node = Ms
      }
      get next() {
        return cs(this.heads)
      }
    }
    class ps {
      get name() {
        return this.type.name
      }
      constructor(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = Ms & ~os.EnterBracketed, ss instanceof Zs) this.yieldNode(ss);
        else {
          this._tree = ss.context.parent, this.buffer = ss.context;
          for (let Ms = ss._parent; Ms; Ms = Ms._parent) this.stack.unshift(Ms.index);
          this.bufferNode = ss, this.yieldBuf(ss.index)
        }
      }
      yieldNode(ss) {
        return !!ss && (this._tree = ss, this.type = ss.type, this.from = ss.from, this.to = ss.to, !0)
      }
      yieldBuf(ss, Ms) {
        this.index = ss;
        let {
          start: qs,
          buffer: Ps
        } = this.buffer;
        return this.type = Ms || Ps.set.types[Ps.buffer[ss]], this.from = qs + Ps.buffer[ss + 1], this.to = qs + Ps.buffer[ss + 2], !0
      }
      yield(ss) {
        return !!ss && (ss instanceof Zs ? (this.buffer = null, this.yieldNode(ss)) : (this.buffer = ss.context, this.yieldBuf(ss.index, ss.type)))
      }
      toString() {
        return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString()
      }
      enterChild(ss, Ms, qs) {
        if (!this.buffer) return this.yield(this._tree.nextChild(ss < 0 ? this._tree._tree.children.length - 1 : 0, ss, Ms, qs, this.mode));
        let {
          buffer: Ps
        } = this.buffer, as = Ps.findChild(this.index + 4, Ps.buffer[this.index + 3], ss, Ms - this.buffer.start, qs);
        return !(as < 0) && (this.stack.push(this.index), this.yieldBuf(as))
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
      enter(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.mode;
        return this.buffer ? !(qs & os.ExcludeBuffers) && this.enterChild(1, ss, Ms) : this.yield(this._tree.enter(ss, Ms, qs))
      }
      parent() {
        if (!this.buffer) return this.yieldNode(this.mode & os.IncludeAnonymous ? this._tree._parent : this._tree.parent);
        if (this.stack.length) return this.yieldBuf(this.stack.pop());
        let ss = this.mode & os.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
        return this.buffer = null, this.yieldNode(ss)
      }
      sibling(ss) {
        if (!this.buffer) return !!this._tree._parent && this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + ss, ss, 0, 4, this.mode));
        let {
          buffer: Ms
        } = this.buffer, qs = this.stack.length - 1;
        if (ss < 0) {
          let ss = qs < 0 ? 0 : this.stack[qs] + 4;
          if (this.index != ss) return this.yieldBuf(Ms.findChild(ss, this.index, -1, 0, 4))
        } else {
          let ss = Ms.buffer[this.index + 3];
          if (ss < (qs < 0 ? Ms.buffer.length : Ms.buffer[this.stack[qs] + 3])) return this.yieldBuf(ss)
        }
        return qs < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + ss, ss, 0, 4, this.mode))
      }
      nextSibling() {
        return this.sibling(1)
      }
      prevSibling() {
        return this.sibling(-1)
      }
      atLastNode(ss) {
        let Ms, qs, {
          buffer: Ps
        } = this;
        if (Ps) {
          if (ss > 0) {
            if (this.index < Ps.buffer.buffer.length) return !1
          } else
            for (let ss = 0; ss < this.index; ss++)
              if (Ps.buffer.buffer[ss + 3] < this.index) return !1;
          ({
            index: Ms,
            parent: qs
          } = Ps)
        } else({
          index: Ms,
          _parent: qs
        } = this._tree);
        for (; qs;
          ({
            index: Ms,
            _parent: qs
          } = qs))
          if (Ms > -1)
            for (let Ps = Ms + ss, as = ss < 0 ? -1 : qs._tree.children.length; Ps != as; Ps += ss) {
              let ss = qs._tree.children[Ps];
              if (this.mode & os.IncludeAnonymous || ss instanceof is || !ss.type.isAnonymous || Hs(ss)) return !1
            }
        return !0
      }
      move(ss, Ms) {
        if (Ms && this.enterChild(ss, 0, 4)) return !0;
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
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        for (;
          (this.from == this.to || (Ms < 1 ? this.from >= ss : this.from > ss) || (Ms > -1 ? this.to <= ss : this.to < ss)) && this.parent(););
        for (; this.enterChild(1, ss, Ms););
        return this
      }
      get node() {
        if (!this.buffer) return this._tree;
        let ss = this.bufferNode,
          Ms = null,
          qs = 0;
        if (ss && ss.context == this.buffer) ss: for (let Ps = this.index, as = this.stack.length; as >= 0;) {
          for (let Ys = ss; Ys; Ys = Ys._parent)
            if (Ys.index == Ps) {
              if (Ps == this.index) return Ys;
              Ms = Ys, qs = as + 1;
              break ss
            } Ps = this.stack[--as]
        }
        for (let Ps = qs; Ps < this.stack.length; Ps++) Ms = new Es(this.buffer, Ms, this.stack[Ps]);
        return this.bufferNode = new Es(this.buffer, Ms, this.index)
      }
      get tree() {
        return this.buffer ? null : this._tree._tree
      }
      iterate(ss, Ms) {
        for (let qs = 0;;) {
          let Ps = !1;
          if (this.type.isAnonymous || !1 !== ss(this)) {
            if (this.firstChild()) {
              qs++;
              continue
            }
            this.type.isAnonymous || (Ps = !0)
          }
          for (;;) {
            if (Ps && Ms && Ms(this), Ps = this.type.isAnonymous, !qs) return;
            if (this.nextSibling()) break;
            this.parent(), qs--, Ps = !0
          }
        }
      }
      matchContext(ss) {
        if (!this.buffer) return Qs(this.node.parent, ss);
        let {
          buffer: Ms
        } = this.buffer, {
          types: qs
        } = Ms.set;
        for (let Ps = ss.length - 1, as = this.stack.length - 1; Ps >= 0; as--) {
          if (as < 0) return Qs(this._tree, ss, Ps);
          let Ys = qs[Ms.buffer[this.stack[as]]];
          if (!Ys.isAnonymous) {
            if (ss[Ps] && ss[Ps] != Ys.name) return !1;
            Ps--
          }
        }
        return !0
      }
    }

    function Hs(ss) {
      return ss.children.some((ss => ss instanceof is || !ss.type.isAnonymous || Hs(ss)))
    }
    const Ks = new WeakMap;

    function ns(ss, Ms) {
      if (!ss.isAnonymous || Ms instanceof is || Ms.type != ss) return 1;
      let qs = Ks.get(Ms);
      if (null == qs) {
        qs = 1;
        for (let Ps of Ms.children) {
          if (Ps.type != ss || !(Ps instanceof Bs)) {
            qs = 1;
            break
          }
          qs += ns(ss, Ps)
        }
        Ks.set(Ms, qs)
      }
      return qs
    }

    function Is(ss, Ms, qs, Ps, as, Ys, bs, gs, vs) {
      let Fs = 0;
      for (let os = Ps; os < as; os++) Fs += ns(ss, Ms[os]);
      let zs = Math.ceil(1.5 * Fs / 8),
        Xs = [],
        ds = [];
      return function Ms(qs, Ps, as, bs, gs) {
        for (let Fs = as; Fs < bs;) {
          let as = Fs,
            os = Ps[Fs],
            Bs = ns(ss, qs[Fs]);
          for (Fs++; Fs < bs; Fs++) {
            let Ms = ns(ss, qs[Fs]);
            if (Bs + Ms >= zs) break;
            Bs += Ms
          }
          if (Fs == as + 1) {
            if (Bs > zs) {
              let ss = qs[as];
              Ms(ss.children, ss.positions, 0, ss.children.length, Ps[as] + gs);
              continue
            }
            Xs.push(qs[as])
          } else {
            let Ms = Ps[Fs - 1] + qs[Fs - 1].length - os;
            Xs.push(Is(ss, qs, Ps, as, Fs, os, Ms, null, vs))
          }
          ds.push(os + gs - Ys)
        }
      }(Ms, qs, Ps, as, 0), (gs || vs)(Xs, ds, bs)
    }
    class ks {
      constructor() {
        this.map = new WeakMap
      }
      setBuffer(ss, Ms, qs) {
        let Ps = this.map.get(ss);
        Ps || this.map.set(ss, Ps = new Map), Ps.set(Ms, qs)
      }
      getBuffer(ss, Ms) {
        let qs = this.map.get(ss);
        return qs && qs.get(Ms)
      }
      set(ss, Ms) {
        ss instanceof Es ? this.setBuffer(ss.context.buffer, ss.index, Ms) : ss instanceof Zs && this.map.set(ss.tree, Ms)
      }
      get(ss) {
        return ss instanceof Es ? this.getBuffer(ss.context.buffer, ss.index) : ss instanceof Zs ? this.map.get(ss.tree) : void 0
      }
      cursorSet(ss, Ms) {
        ss.buffer ? this.setBuffer(ss.buffer.buffer, ss.index, Ms) : this.map.set(ss.tree, Ms)
      }
      cursorGet(ss) {
        return ss.buffer ? this.getBuffer(ss.buffer.buffer, ss.index) : this.map.get(ss.tree)
      }
    }
    class xs {
      constructor(ss, Ms, qs, Ps) {
        let as = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Ys = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.from = ss, this.to = Ms, this.tree = qs, this.offset = Ps, this.open = (as ? 1 : 0) | (Ys ? 2 : 0)
      }
      get openStart() {
        return (1 & this.open) > 0
      }
      get openEnd() {
        return (2 & this.open) > 0
      }
      static addTree(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Ps = [new xs(0, ss.length, ss, 0, !1, qs)];
        for (let as of Ms) as.to > ss.length && Ps.push(as);
        return Ps
      }
      static applyChanges(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 128;
        if (!Ms.length) return ss;
        let Ps = [],
          as = 1,
          Ys = ss.length ? ss[0] : null;
        for (let bs = 0, gs = 0, vs = 0;; bs++) {
          let Fs = bs < Ms.length ? Ms[bs] : null,
            zs = Fs ? Fs.fromA : 1e9;
          if (zs - gs >= qs)
            for (; Ys && Ys.from < zs;) {
              let Ms = Ys;
              if (gs >= Ms.from || zs <= Ms.to || vs) {
                let ss = Math.max(Ms.from, gs) - vs,
                  qs = Math.min(Ms.to, zs) - vs;
                Ms = ss >= qs ? null : new xs(ss, qs, Ms.tree, Ms.offset + vs, bs > 0, !!Fs)
              }
              if (Ms && Ps.push(Ms), Ys.to > zs) break;
              Ys = as < ss.length ? ss[as++] : null
            }
          if (!Fs) break;
          gs = Fs.toA, vs = Fs.toA - Fs.toB
        }
        return Ps
      }
    }
    class Ls {
      startParse(ss, Ms, qs) {
        return "string" == typeof ss && (ss = new Ts(ss)), qs = qs ? qs.length ? qs.map((ss => new Ys(ss.from, ss.to))) : [new Ys(0, 0)] : [new Ys(0, ss.length)], this.createParse(ss, Ms || [], qs)
      }
      parse(ss, Ms, qs) {
        let Ps = this.startParse(ss, Ms, qs);
        for (;;) {
          let ss = Ps.advance();
          if (ss) return ss
        }
      }
    }
    class Ts {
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
      read(ss, Ms) {
        return this.string.slice(ss, Ms)
      }
    }
    new bs({
      perNode: !0
    })
  },
  56115: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => ds,
      g: () => vs,
      h: () => Xs,
      i: () => Ks
    });
    var Ps = qs(56111);
    let as = 0;
    class Ys {
      constructor(ss, Ms, qs, Ps) {
        this.name = ss, this.set = Ms, this.base = qs, this.modified = Ps, this.id = as++
      }
      toString() {
        let {
          name: ss
        } = this;
        for (let Ms of this.modified) Ms.name && (ss = `${Ms.name}(${ss})`);
        return ss
      }
      static define(ss, Ms) {
        let qs = "string" == typeof ss ? ss : "?";
        if (ss instanceof Ys && (Ms = ss), null === Ms || void 0 === Ms ? void 0 : Ms.base) throw new Error("Can not derive from a modified tag");
        let Ps = new Ys(qs, [], null, []);
        if (Ps.set.push(Ps), Ms)
          for (let as of Ms.set) Ps.set.push(as);
        return Ps
      }
      static defineModifier(ss) {
        let Ms = new gs(ss);
        return ss => ss.modified.indexOf(Ms) > -1 ? ss : gs.get(ss.base || ss, ss.modified.concat(Ms).sort(((ss, Ms) => ss.id - Ms.id)))
      }
    }
    let bs = 0;
    class gs {
      constructor(ss) {
        this.name = ss, this.instances = [], this.id = bs++
      }
      static get(ss, Ms) {
        if (!Ms.length) return ss;
        let qs = Ms[0].instances.find((qs => {
          return qs.base == ss && (Ps = Ms, as = qs.modified, Ps.length == as.length && Ps.every(((ss, Ms) => ss == as[Ms])));
          var Ps, as
        }));
        if (qs) return qs;
        let Ps = [],
          as = new Ys(ss.name, Ps, ss, Ms);
        for (let Ys of Ms) Ys.instances.push(as);
        let bs = function(ss) {
          let Ms = [
            []
          ];
          for (let qs = 0; qs < ss.length; qs++)
            for (let Ps = 0, as = Ms.length; Ps < as; Ps++) Ms.push(Ms[Ps].concat(ss[qs]));
          return Ms.sort(((ss, Ms) => Ms.length - ss.length))
        }(Ms);
        for (let Ys of ss.set)
          if (!Ys.modified.length)
            for (let ss of bs) Ps.push(gs.get(Ys, ss));
        return as
      }
    }

    function vs(ss) {
      let Ms = Object.create(null);
      for (let qs in ss) {
        let Ps = ss[qs];
        Array.isArray(Ps) || (Ps = [Ps]);
        for (let ss of qs.split(" "))
          if (ss) {
            let qs = [],
              as = 2,
              Ys = ss;
            for (let Ms = 0;;) {
              if ("..." == Ys && Ms > 0 && Ms + 3 == ss.length) {
                as = 1;
                break
              }
              let Ps = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(Ys);
              if (!Ps) throw new RangeError("Invalid path: " + ss);
              if (qs.push("*" == Ps[0] ? "" : '"' == Ps[0][0] ? JSON.parse(Ps[0]) : Ps[0]), Ms += Ps[0].length, Ms == ss.length) break;
              let bs = ss[Ms++];
              if (Ms == ss.length && "!" == bs) {
                as = 0;
                break
              }
              if ("/" != bs) throw new RangeError("Invalid path: " + ss);
              Ys = ss.slice(Ms)
            }
            let bs = qs.length - 1,
              gs = qs[bs];
            if (!gs) throw new RangeError("Invalid path: " + ss);
            let vs = new zs(Ps, as, bs > 0 ? qs.slice(0, bs) : null);
            Ms[gs] = vs.sort(Ms[gs])
          }
      }
      return Fs.add(Ms)
    }
    const Fs = new Ps.j({
      combine(ss, Ms) {
        let qs, Ps, as;
        for (; ss || Ms;) {
          if (!ss || Ms && ss.depth >= Ms.depth ? (as = Ms, Ms = Ms.next) : (as = ss, ss = ss.next), qs && qs.mode == as.mode && !as.context && !qs.context) continue;
          let Ys = new zs(as.tags, as.mode, as.context);
          qs ? qs.next = Ys : Ps = Ys, qs = Ys
        }
        return Ps
      }
    });
    class zs {
      constructor(ss, Ms, qs, Ps) {
        this.tags = ss, this.mode = Ms, this.context = qs, this.next = Ps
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

    function Xs(ss, Ms) {
      let qs = Object.create(null);
      for (let Ys of ss)
        if (Array.isArray(Ys.tag))
          for (let ss of Ys.tag) qs[ss.id] = Ys.class;
        else qs[Ys.tag.id] = Ys.class;
      let {
        scope: Ps,
        all: as = null
      } = Ms || {};
      return {
        style: ss => {
          let Ms = as;
          for (let Ps of ss)
            for (let ss of Ps.set) {
              let Ps = qs[ss.id];
              if (Ps) {
                Ms = Ms ? Ms + " " + Ps : Ps;
                break
              }
            }
          return Ms
        },
        scope: Ps
      }
    }

    function ds(ss, Ms, qs) {
      let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ss.length,
        Ys = new os(Ps, Array.isArray(Ms) ? Ms : [Ms], qs);
      Ys.highlightRange(ss.cursor(), Ps, as, "", Ys.highlighters), Ys.flush(as)
    }
    zs.empty = new zs([], 2, null);
    class os {
      constructor(ss, Ms, qs) {
        this.at = ss, this.highlighters = Ms, this.span = qs, this.class = ""
      }
      startSpan(ss, Ms) {
        Ms != this.class && (this.flush(ss), ss > this.at && (this.at = ss), this.class = Ms)
      }
      flush(ss) {
        ss > this.at && this.class && this.span(this.at, ss, this.class)
      }
      highlightRange(ss, Ms, qs, as, Ys) {
        let {
          type: bs,
          from: gs,
          to: vs
        } = ss;
        if (gs >= qs || vs <= Ms) return;
        bs.isTop && (Ys = this.highlighters.filter((ss => !ss.scope || ss.scope(bs))));
        let Xs = as,
          ds = function(ss) {
            let Ms = ss.type.prop(Fs);
            for (; Ms && Ms.context && !ss.matchContext(Ms.context);) Ms = Ms.next;
            return Ms || null
          }(ss) || zs.empty,
          os = function(ss, Ms) {
            let qs = null;
            for (let Ps of ss) {
              let ss = Ps.style(Ms);
              ss && (qs = qs ? qs + " " + ss : ss)
            }
            return qs
          }(Ys, ds.tags);
        if (os && (Xs && (Xs += " "), Xs += os, 1 == ds.mode && (as += (as ? " " : "") + os)), this.startSpan(Math.max(Ms, gs), Xs), ds.opaque) return;
        let Bs = ss.tree && ss.tree.prop(Ps.j.mounted);
        if (Bs && Bs.overlay) {
          let Ps = ss.node.enter(Bs.overlay[0].from + gs, 1),
            bs = this.highlighters.filter((ss => !ss.scope || ss.scope(Bs.tree.type))),
            Fs = ss.firstChild();
          for (let zs = 0, ds = gs;; zs++) {
            let os = zs < Bs.overlay.length ? Bs.overlay[zs] : null,
              Os = os ? os.from + gs : vs,
              is = Math.max(Ms, ds),
              Ds = Math.min(qs, Os);
            if (is < Ds && Fs)
              for (; ss.from < Ds && (this.highlightRange(ss, is, Ds, as, Ys), this.startSpan(Math.min(Ds, ss.to), Xs), !(ss.to >= Os) && ss.nextSibling()););
            if (!os || Os > qs) break;
            ds = os.to + gs, ds > Ms && (this.highlightRange(Ps.cursor(), Math.max(Ms, os.from + gs), Math.min(qs, ds), "", bs), this.startSpan(Math.min(qs, ds), Xs))
          }
          Fs && ss.parent()
        } else if (ss.firstChild()) {
          Bs && (as = "");
          do {
            if (!(ss.to <= Ms)) {
              if (ss.from >= qs) break;
              this.highlightRange(ss, Ms, qs, as, Ys), this.startSpan(Math.min(qs, ss.to), Xs)
            }
          } while (ss.nextSibling());
          ss.parent()
        }
      }
    }
    const Bs = Ys.define,
      Os = Bs(),
      is = Bs(),
      Ds = Bs(is),
      ts = Bs(is),
      Gs = Bs(),
      Zs = Bs(Gs),
      Us = Bs(Gs),
      Qs = Bs(),
      Ws = Bs(Qs),
      Es = Bs(),
      cs = Bs(),
      Ss = Bs(),
      ps = Bs(Ss),
      Hs = Bs(),
      Ks = {
        comment: Os,
        lineComment: Bs(Os),
        blockComment: Bs(Os),
        docComment: Bs(Os),
        name: is,
        variableName: Bs(is),
        typeName: Ds,
        tagName: Bs(Ds),
        propertyName: ts,
        attributeName: Bs(ts),
        className: Bs(is),
        labelName: Bs(is),
        namespace: Bs(is),
        macroName: Bs(is),
        literal: Gs,
        string: Zs,
        docString: Bs(Zs),
        character: Bs(Zs),
        attributeValue: Bs(Zs),
        number: Us,
        integer: Bs(Us),
        float: Bs(Us),
        bool: Bs(Gs),
        regexp: Bs(Gs),
        escape: Bs(Gs),
        color: Bs(Gs),
        url: Bs(Gs),
        keyword: Es,
        self: Bs(Es),
        null: Bs(Es),
        atom: Bs(Es),
        unit: Bs(Es),
        modifier: Bs(Es),
        operatorKeyword: Bs(Es),
        controlKeyword: Bs(Es),
        definitionKeyword: Bs(Es),
        moduleKeyword: Bs(Es),
        operator: cs,
        derefOperator: Bs(cs),
        arithmeticOperator: Bs(cs),
        logicOperator: Bs(cs),
        bitwiseOperator: Bs(cs),
        compareOperator: Bs(cs),
        updateOperator: Bs(cs),
        definitionOperator: Bs(cs),
        typeOperator: Bs(cs),
        controlOperator: Bs(cs),
        punctuation: Ss,
        separator: Bs(Ss),
        bracket: ps,
        angleBracket: Bs(ps),
        squareBracket: Bs(ps),
        paren: Bs(ps),
        brace: Bs(ps),
        content: Qs,
        heading: Ws,
        heading1: Bs(Ws),
        heading2: Bs(Ws),
        heading3: Bs(Ws),
        heading4: Bs(Ws),
        heading5: Bs(Ws),
        heading6: Bs(Ws),
        contentSeparator: Bs(Qs),
        list: Bs(Qs),
        quote: Bs(Qs),
        emphasis: Bs(Qs),
        strong: Bs(Qs),
        link: Bs(Qs),
        monospace: Bs(Qs),
        strikethrough: Bs(Qs),
        inserted: Bs(),
        deleted: Bs(),
        changed: Bs(),
        invalid: Bs(),
        meta: Hs,
        documentMeta: Bs(Hs),
        annotation: Bs(Hs),
        processingInstruction: Bs(Hs),
        definition: Ys.defineModifier("definition"),
        constant: Ys.defineModifier("constant"),
        function: Ys.defineModifier("function"),
        standard: Ys.defineModifier("standard"),
        local: Ys.defineModifier("local"),
        special: Ys.defineModifier("special")
      };
    for (let ns in Ks) {
      let ss = Ks[ns];
      ss instanceof Ys && (ss.name = ns)
    }
    Xs([{
      tag: Ks.link,
      class: "tok-link"
    }, {
      tag: Ks.heading,
      class: "tok-heading"
    }, {
      tag: Ks.emphasis,
      class: "tok-emphasis"
    }, {
      tag: Ks.strong,
      class: "tok-strong"
    }, {
      tag: Ks.keyword,
      class: "tok-keyword"
    }, {
      tag: Ks.atom,
      class: "tok-atom"
    }, {
      tag: Ks.bool,
      class: "tok-bool"
    }, {
      tag: Ks.url,
      class: "tok-url"
    }, {
      tag: Ks.labelName,
      class: "tok-labelName"
    }, {
      tag: Ks.inserted,
      class: "tok-inserted"
    }, {
      tag: Ks.deleted,
      class: "tok-deleted"
    }, {
      tag: Ks.literal,
      class: "tok-literal"
    }, {
      tag: Ks.string,
      class: "tok-string"
    }, {
      tag: Ks.number,
      class: "tok-number"
    }, {
      tag: [Ks.regexp, Ks.escape, Ks.special(Ks.string)],
      class: "tok-string2"
    }, {
      tag: Ks.variableName,
      class: "tok-variableName"
    }, {
      tag: Ks.local(Ks.variableName),
      class: "tok-variableName tok-local"
    }, {
      tag: Ks.definition(Ks.variableName),
      class: "tok-variableName tok-definition"
    }, {
      tag: Ks.special(Ks.variableName),
      class: "tok-variableName2"
    }, {
      tag: Ks.definition(Ks.propertyName),
      class: "tok-propertyName tok-definition"
    }, {
      tag: Ks.typeName,
      class: "tok-typeName"
    }, {
      tag: Ks.namespace,
      class: "tok-namespace"
    }, {
      tag: Ks.className,
      class: "tok-className"
    }, {
      tag: Ks.macroName,
      class: "tok-macroName"
    }, {
      tag: Ks.propertyName,
      class: "tok-propertyName"
    }, {
      tag: Ks.operator,
      class: "tok-operator"
    }, {
      tag: Ks.comment,
      class: "tok-comment"
    }, {
      tag: Ks.meta,
      class: "tok-meta"
    }, {
      tag: Ks.invalid,
      class: "tok-invalid"
    }, {
      tag: Ks.punctuation,
      class: "tok-punctuation"
    }])
  },
  56126: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => gs.h,
      f: () => bs.x,
      h: () => bs.M,
      k: () => bs.P,
      o: () => gs.n,
      s: () => Eq,
      u: () => gs.M,
      w: () => gs.mb
    });
    var Ps = qs(1698),
      as = qs(1690),
      Ys = qs(60),
      bs = qs(56083),
      gs = qs(56091),
      vs = qs(56106),
      Fs = qs(56111);

    function zs(ss, Ms) {
      return qs => {
        let {
          state: Ps,
          dispatch: as
        } = qs;
        if (Ps.readOnly) return !1;
        let Ys = ss(Ms, Ps);
        return !!Ys && (as(Ps.update(Ys)), !0)
      }
    }
    const Xs = zs(Ds, 0),
      ds = zs(is, 0),
      os = zs(((ss, Ms) => is(ss, Ms, function(ss) {
        let Ms = [];
        for (let qs of ss.selection.GJ) {
          let Ps = ss.doc.lineAt(qs.from),
            as = qs.to <= Ps.to ? Ps : ss.doc.lineAt(qs.to);
          as.from > Ps.from && as.from == qs.to && (as = qs.to == Ps.to + 1 ? Ps : ss.doc.lineAt(qs.to - 1));
          let Ys = Ms.length - 1;
          Ys >= 0 && Ms[Ys].to > Ps.from ? Ms[Ys].to = as.to : Ms.push({
            from: Ps.from + /^\s*/.exec(Ps.text)[0].length,
            to: as.to
          })
        }
        return Ms
      }(Ms))), 0);

    function Bs(ss, Ms) {
      let qs = ss.languageDataAt("commentTokens", Ms, 1);
      return qs.length ? qs[0] : {}
    }
    const Os = 50;

    function is(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ms.selection.GJ,
        Ps = qs.map((ss => Bs(Ms, ss.from).block));
      if (!Ps.every((ss => ss))) return null;
      let as = qs.map(((ss, qs) => function(ss, Ms, qs, Ps) {
        let as, Ys, {
            open: bs,
            close: gs
          } = Ms,
          vs = ss.sliceDoc(qs - Os, qs),
          Fs = ss.sliceDoc(Ps, Ps + Os),
          zs = /\s*$/.exec(vs)[0].length,
          Xs = /^\s*/.exec(Fs)[0].length,
          ds = vs.length - zs;
        if (vs.slice(ds - bs.length, ds) == bs && Fs.slice(Xs, Xs + gs.length) == gs) return {
          open: {
            pos: qs - zs,
            margin: zs && 1
          },
          close: {
            pos: Ps + Xs,
            margin: Xs && 1
          }
        };
        Ps - qs <= 2 * Os ? as = Ys = ss.sliceDoc(qs, Ps) : (as = ss.sliceDoc(qs, qs + Os), Ys = ss.sliceDoc(Ps - Os, Ps));
        let os = /^\s*/.exec(as)[0].length,
          Bs = /\s*$/.exec(Ys)[0].length,
          is = Ys.length - Bs - gs.length;
        return as.slice(os, os + bs.length) == bs && Ys.slice(is, is + gs.length) == gs ? {
          open: {
            pos: qs + os + bs.length,
            margin: /\s/.test(as.charAt(os + bs.length)) ? 1 : 0
          },
          close: {
            pos: Ps - Bs - gs.length,
            margin: /\s/.test(Ys.charAt(is - 1)) ? 1 : 0
          }
        } : null
      }(Ms, Ps[qs], ss.from, ss.to)));
      if (2 != ss && !as.every((ss => ss))) return {
        changes: Ms.changes(qs.map(((ss, Ms) => as[Ms] ? [] : [{
          from: ss.from,
          insert: Ps[Ms].open + " "
        }, {
          from: ss.to,
          insert: " " + Ps[Ms].close
        }])))
      };
      if (1 != ss && as.some((ss => ss))) {
        let ss = [];
        for (let Ms, qs = 0; qs < as.length; qs++)
          if (Ms = as[qs]) {
            let as = Ps[qs],
              {
                open: Ys,
                close: bs
              } = Ms;
            ss.push({
              from: Ys.pos - as.open.length,
              to: Ys.pos + Ys.margin
            }, {
              from: bs.pos - bs.margin,
              to: bs.pos + as.close.length
            })
          } return {
          changes: ss
        }
      }
      return null
    }

    function Ds(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ms.selection.GJ,
        Ps = [],
        as = -1;
      ss: for (let {
          from: Ys,
          to: bs
        }
        of qs) {
        let ss, qs = Ps.length,
          gs = 1e9;
        for (let vs = Ys; vs <= bs;) {
          let qs = Ms.doc.lineAt(vs);
          if (void 0 == ss && (ss = Bs(Ms, qs.from).line, !ss)) continue ss;
          if (qs.from > as && (Ys == bs || bs > qs.from)) {
            as = qs.from;
            let Ms = /^\s*/.exec(qs.text)[0].length,
              Ys = Ms == qs.length,
              bs = qs.text.slice(Ms, Ms + ss.length) == ss ? Ms : -1;
            Ms < qs.text.length && Ms < gs && (gs = Ms), Ps.push({
              line: qs,
              comment: bs,
              token: ss,
              indent: Ms,
              empty: Ys,
              single: !1
            })
          }
          vs = qs.to + 1
        }
        if (gs < 1e9)
          for (let Ms = qs; Ms < Ps.length; Ms++) Ps[Ms].indent < Ps[Ms].line.text.length && (Ps[Ms].indent = gs);
        Ps.length == qs + 1 && (Ps[qs].single = !0)
      }
      if (2 != ss && Ps.some((ss => ss.comment < 0 && (!ss.empty || ss.single)))) {
        let ss = [];
        for (let {
            line: Ms,
            token: as,
            indent: Ys,
            empty: bs,
            single: gs
          }
          of Ps) !gs && bs || ss.push({
          from: Ms.from + Ys,
          insert: as + " "
        });
        let qs = Ms.changes(ss);
        return {
          changes: qs,
          selection: Ms.selection.map(qs, 1)
        }
      }
      if (1 != ss && Ps.some((ss => ss.comment >= 0))) {
        let ss = [];
        for (let {
            line: Ms,
            comment: qs,
            token: as
          }
          of Ps)
          if (qs >= 0) {
            let Ps = Ms.from + qs,
              Ys = Ps + as.length;
            " " == Ms.text[Ys - Ms.from] && Ys++, ss.push({
              from: Ps,
              to: Ys
            })
          } return {
          changes: ss
        }
      }
      return null
    }
    const ts = bs.d.define(),
      Gs = bs.d.define(),
      Zs = bs.q.define(),
      Us = bs.q.define({
        combine: ss => (0, bs.bb)(ss, {
          minDepth: 100,
          newGroupDelay: 500,
          joinToEvent: (ss, Ms) => Ms
        }, {
          minDepth: Math.max,
          newGroupDelay: Math.min,
          joinToEvent: (ss, Ms) => (qs, Ps) => ss(qs, Ps) || Ms(qs, Ps)
        })
      }),
      Qs = bs.P.define({
        create: () => fs.empty,
        update(ss, Ms) {
          let qs = Ms.state.facet(Us),
            Ps = Ms.annotation(ts);
          if (Ps) {
            let as = Hs.fromTransaction(Ms, Ps.selection),
              Ys = Ps.side,
              bs = 0 == Ys ? ss.undone : ss.done;
            return bs = as ? Ks(bs, bs.length, qs.minDepth, as) : xs(bs, Ms.startState.selection), new fs(0 == Ys ? Ps.rest : bs, 0 == Ys ? bs : Ps.rest)
          }
          let as = Ms.annotation(Gs);
          if ("full" != as && "before" != as || (ss = ss.isolate()), !1 === Ms.annotation(bs.X.addToHistory)) return Ms.changes.empty ? ss : ss.addMapping(Ms.changes.desc);
          let Ys = Hs.fromTransaction(Ms),
            gs = Ms.annotation(bs.X.time),
            vs = Ms.annotation(bs.X.userEvent);
          return Ys ? ss = ss.addChanges(Ys, gs, vs, qs, Ms) : Ms.selection && (ss = ss.addSelection(Ms.startState.selection, gs, vs, qs.newGroupDelay)), "full" != as && "after" != as || (ss = ss.isolate()), ss
        },
        toJSON: ss => ({
          done: ss.done.map((ss => ss.toJSON())),
          undone: ss.undone.map((ss => ss.toJSON()))
        }),
        fromJSON: ss => new fs(ss.done.map(Hs.fromJSON), ss.undone.map(Hs.fromJSON))
      });

    function Ws(ss, Ms) {
      return function(qs) {
        let {
          state: Ps,
          dispatch: as
        } = qs;
        if (!Ms && Ps.readOnly) return !1;
        let Ys = Ps.field(Qs, !1);
        if (!Ys) return !1;
        let bs = Ys.pop(ss, Ps, Ms);
        return !!bs && (as(bs), !0)
      }
    }
    const Es = Ws(0, !1),
      cs = Ws(1, !1),
      Ss = Ws(0, !0),
      ps = Ws(1, !0);
    class Hs {
      constructor(ss, Ms, qs, Ps, as) {
        this.changes = ss, this.effects = Ms, this.mapped = qs, this.startSelection = Ps, this.selectionsAfter = as
      }
      setSelAfter(ss) {
        return new Hs(this.changes, this.effects, this.mapped, this.startSelection, ss)
      }
      toJSON() {
        var ss, Ms, qs;
        return {
          changes: null === (ss = this.changes) || void 0 === ss ? void 0 : ss.toJSON(),
          mapped: null === (Ms = this.mapped) || void 0 === Ms ? void 0 : Ms.toJSON(),
          startSelection: null === (qs = this.startSelection) || void 0 === qs ? void 0 : qs.toJSON(),
          selectionsAfter: this.selectionsAfter.map((ss => ss.toJSON()))
        }
      }
      static fromJSON(ss) {
        return new Hs(ss.changes && bs.ChangeSet.fromJSON(ss.changes), [], ss.mapped && bs.f.fromJSON(ss.mapped), ss.startSelection && bs.k.fromJSON(ss.startSelection), ss.selectionsAfter.map(bs.k.fromJSON))
      }
      static fromTransaction(ss, Ms) {
        let qs = Is;
        for (let Ps of ss.startState.facet(Zs)) {
          let Ms = Ps(ss);
          Ms.length && (qs = qs.concat(Ms))
        }
        return !qs.length && ss.changes.empty ? null : new Hs(ss.changes.invert(ss.startState.doc), qs, void 0, Ms || ss.startState.selection, Is)
      }
      static selection(ss) {
        return new Hs(void 0, Is, void 0, void 0, ss)
      }
    }

    function Ks(ss, Ms, qs, Ps) {
      let as = Ms + 1 > qs + 20 ? Ms - qs - 1 : 0,
        Ys = ss.slice(as, Ms);
      return Ys.push(Ps), Ys
    }

    function ns(ss, Ms) {
      return ss.length ? Ms.length ? ss.concat(Ms) : ss : Ms
    }
    const Is = [],
      ks = 200;

    function xs(ss, Ms) {
      if (ss.length) {
        let qs = ss[ss.length - 1],
          Ps = qs.selectionsAfter.slice(Math.max(0, qs.selectionsAfter.length - ks));
        return Ps.length && Ps[Ps.length - 1].eq(Ms) ? ss : (Ps.push(Ms), Ks(ss, ss.length - 1, 1e9, qs.setSelAfter(Ps)))
      }
      return [Hs.selection([Ms])]
    }

    function Ls(ss) {
      let Ms = ss[ss.length - 1],
        qs = ss.slice();
      return qs[ss.length - 1] = Ms.setSelAfter(Ms.selectionsAfter.slice(0, Ms.selectionsAfter.length - 1)), qs
    }

    function Ts(ss, Ms) {
      if (!ss.length) return ss;
      let qs = ss.length,
        Ps = Is;
      for (; qs;) {
        let as = ls(ss[qs - 1], Ms, Ps);
        if (as.changes && !as.changes.empty || as.effects.length) {
          let Ms = ss.slice(0, qs);
          return Ms[qs - 1] = as, Ms
        }
        Ms = as.mapped, qs--, Ps = as.selectionsAfter
      }
      return Ps.length ? [Hs.selection(Ps)] : Is
    }

    function ls(ss, Ms, qs) {
      let Ps = ns(ss.selectionsAfter.length ? ss.selectionsAfter.map((ss => ss.map(Ms))) : Is, qs);
      if (!ss.changes) return Hs.selection(Ps);
      let as = ss.changes.map(Ms),
        Ys = Ms.mapDesc(ss.changes, !0),
        gs = ss.mapped ? ss.mapped.composeDesc(Ys) : Ys;
      return new Hs(as, bs.M.mapEffects(ss.effects, Ms), gs, ss.startSelection.map(Ys), Ps)
    }
    const As = /^(input\.type|delete)($|\.)/;
    class fs {
      constructor(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
        this.done = ss, this.undone = Ms, this.prevTime = qs, this.prevUserEvent = Ps
      }
      isolate() {
        return this.prevTime ? new fs(this.done, this.undone) : this
      }
      addChanges(ss, Ms, qs, Ps, as) {
        let Ys = this.done,
          gs = Ys[Ys.length - 1];
        return Ys = gs && gs.changes && !gs.changes.empty && ss.changes && (!qs || As.test(qs)) && (!gs.selectionsAfter.length && Ms - this.prevTime < Ps.newGroupDelay && Ps.joinToEvent(as, function(ss, Ms) {
          let qs = [],
            Ps = !1;
          return ss.iterChangedRanges(((ss, Ms) => qs.push(ss, Ms))), Ms.iterChangedRanges(((ss, Ms, as, Ys) => {
            for (let bs = 0; bs < qs.length;) {
              let ss = qs[bs++],
                Ms = qs[bs++];
              Ys >= ss && as <= Ms && (Ps = !0)
            }
          })), Ps
        }(gs.changes, ss.changes)) || "input.type.compose" == qs) ? Ks(Ys, Ys.length - 1, Ps.minDepth, new Hs(ss.changes.compose(gs.changes), ns(bs.M.mapEffects(ss.effects, gs.changes), gs.effects), gs.mapped, gs.startSelection, Is)) : Ks(Ys, Ys.length, Ps.minDepth, ss), new fs(Ys, Is, Ms, qs)
      }
      addSelection(ss, Ms, qs, Ps) {
        let as = this.done.length ? this.done[this.done.length - 1].selectionsAfter : Is;
        return as.length > 0 && Ms - this.prevTime < Ps && qs == this.prevUserEvent && qs && /^select($|\.)/.test(qs) && (Ys = as[as.length - 1], bs = ss, Ys.GJ.length == bs.GJ.length && 0 === Ys.GJ.filter(((ss, Ms) => ss.empty != bs.GJ[Ms].empty)).length) ? this : new fs(xs(this.done, ss), this.undone, Ms, qs);
        var Ys, bs
      }
      addMapping(ss) {
        return new fs(Ts(this.done, ss), Ts(this.undone, ss), this.prevTime, this.prevUserEvent)
      }
      pop(ss, Ms, qs) {
        let Ps = 0 == ss ? this.done : this.undone;
        if (0 == Ps.length) return null;
        let as = Ps[Ps.length - 1],
          Ys = as.selectionsAfter[0] || (as.startSelection ? as.startSelection.map(as.changes.invertedDesc, 1) : Ms.selection);
        if (qs && as.selectionsAfter.length) return Ms.update({
          selection: as.selectionsAfter[as.selectionsAfter.length - 1],
          annotations: ts.of({
            side: ss,
            rest: Ls(Ps),
            selection: Ys
          }),
          userEvent: 0 == ss ? "select.undo" : "select.redo",
          scrollIntoView: !0
        });
        if (as.changes) {
          let qs = 1 == Ps.length ? Is : Ps.slice(0, Ps.length - 1);
          return as.mapped && (qs = Ts(qs, as.mapped)), Ms.update({
            changes: as.changes,
            selection: as.startSelection,
            effects: as.effects,
            annotations: ts.of({
              side: ss,
              rest: qs,
              selection: Ys
            }),
            filter: !1,
            userEvent: 0 == ss ? "undo" : "redo",
            scrollIntoView: !0
          })
        }
        return null
      }
    }
    fs.empty = new fs(Is, Is);
    const Rs = [{
      key: "Mod-z",
      run: Es,
      preventDefault: !0
    }, {
      key: "Mod-y",
      mac: "Mod-Shift-z",
      run: cs,
      preventDefault: !0
    }, {
      linux: "Ctrl-Shift-z",
      run: cs,
      preventDefault: !0
    }, {
      key: "Mod-u",
      run: Ss,
      preventDefault: !0
    }, {
      key: "Alt-u",
      mac: "Mod-Shift-u",
      run: ps,
      preventDefault: !0
    }];

    function ys(ss, Ms) {
      return bs.k.create(ss.GJ.map(Ms), ss.mainIndex)
    }

    function Cs(ss, Ms) {
      return ss.update({
        selection: Ms,
        scrollIntoView: !0,
        userEvent: "select"
      })
    }

    function es(ss, Ms) {
      let {
        state: qs,
        dispatch: Ps
      } = ss, as = ys(qs.selection, Ms);
      return !as.eq(qs.selection, !0) && (Ps(Cs(qs, as)), !0)
    }

    function hs(ss, Ms) {
      return bs.k.cursor(Ms ? ss.to : ss.from)
    }

    function Ns(ss, Ms) {
      return es(ss, (qs => qs.empty ? ss.moveByChar(qs, Ms) : hs(qs, Ms)))
    }

    function us(ss) {
      return ss.textDirectionAt(ss.state.selection.main.head) == gs.g.LTR
    }
    const Vs = ss => Ns(ss, !us(ss)),
      ws = ss => Ns(ss, us(ss));

    function rs(ss, Ms) {
      return es(ss, (qs => qs.empty ? ss.moveByGroup(qs, Ms) : hs(qs, Ms)))
    }
    "undefined" != typeof Intl && Intl.Segmenter;

    function ms(ss, Ms, qs) {
      if (Ms.type.prop(qs)) return !0;
      let Ps = Ms.to - Ms.from;
      return Ps && (Ps > 2 || /[^\s,.;:]/.test(ss.sliceDoc(Ms.from, Ms.to))) || Ms.firstChild
    }

    function sM(ss, Ms, qs) {
      let Ps, as, Ys = (0, vs.pb)(ss).resolveInner(Ms.head),
        gs = qs ? Fs.j.closedBy : Fs.j.openedBy;
      for (let bs = Ms.head;;) {
        let Ms = qs ? Ys.childAfter(bs) : Ys.childBefore(bs);
        if (!Ms) break;
        ms(ss, Ms, gs) ? Ys = Ms : bs = qs ? Ms.to : Ms.from
      }
      return as = Ys.type.prop(gs) && (Ps = qs ? (0, vs.gb)(ss, Ys.from, 1) : (0, vs.gb)(ss, Ys.to, -1)) && Ps.matched ? qs ? Ps.end.to : Ps.end.from : qs ? Ys.to : Ys.from, bs.k.cursor(as, qs ? -1 : 1)
    }

    function MM(ss, Ms) {
      return es(ss, (qs => {
        if (!qs.empty) return hs(qs, Ms);
        let Ps = ss.moveVertically(qs, Ms);
        return Ps.head != qs.head ? Ps : ss.moveToLineBoundary(qs, Ms)
      }))
    }
    const qM = ss => MM(ss, !1),
      PM = ss => MM(ss, !0);

    function aM(ss) {
      let Ms, qs = ss.scrollDOM.clientHeight < ss.scrollDOM.scrollHeight - 2,
        Ps = 0,
        as = 0;
      if (qs) {
        for (let Ms of ss.state.facet(gs.h.scrollMargins)) {
          let qs = Ms(ss);
          (null === qs || void 0 === qs ? void 0 : qs.top) && (Ps = Math.max(null === qs || void 0 === qs ? void 0 : qs.top, Ps)), (null === qs || void 0 === qs ? void 0 : qs.bottom) && (as = Math.max(null === qs || void 0 === qs ? void 0 : qs.bottom, as))
        }
        Ms = ss.scrollDOM.clientHeight - Ps - as
      } else Ms = (ss.dom.ownerDocument.defaultView || window).innerHeight;
      return {
        marginTop: Ps,
        marginBottom: as,
        selfScroll: qs,
        height: Math.max(ss.defaultLineHeight, Ms - 5)
      }
    }

    function YM(ss, Ms) {
      let qs, Ps = aM(ss),
        {
          state: as
        } = ss,
        Ys = ys(as.selection, (qs => qs.empty ? ss.moveVertically(qs, Ms, Ps.height) : hs(qs, Ms)));
      if (Ys.eq(as.selection)) return !1;
      if (Ps.selfScroll) {
        let Ms = ss.coordsAtPos(as.selection.main.head),
          bs = ss.scrollDOM.getBoundingClientRect(),
          vs = bs.top + Ps.marginTop,
          Fs = bs.bottom - Ps.marginBottom;
        Ms && Ms.top > vs && Ms.bottom < Fs && (qs = gs.h.scrollIntoView(Ys.main.head, {
          y: "start",
          yMargin: Ms.top - vs
        }))
      }
      return ss.dispatch(Cs(as, Ys), {
        effects: qs
      }), !0
    }
    const bM = ss => YM(ss, !1),
      gM = ss => YM(ss, !0);

    function vM(ss, Ms, qs) {
      let Ps = ss.lineBlockAt(Ms.head),
        as = ss.moveToLineBoundary(Ms, qs);
      if (as.head == Ms.head && as.head != (qs ? Ps.to : Ps.from) && (as = ss.moveToLineBoundary(Ms, qs, !1)), !qs && as.head == Ps.from && Ps.length) {
        let qs = /^\s*/.exec(ss.state.sliceDoc(Ps.from, Math.min(Ps.from + 100, Ps.to)))[0].length;
        qs && Ms.head != Ps.from + qs && (as = bs.k.cursor(Ps.from + qs))
      }
      return as
    }

    function FM(ss, Ms, qs) {
      let Ps = !1,
        as = ys(ss.selection, (Ms => {
          let as = (0, vs.gb)(ss, Ms.head, -1) || (0, vs.gb)(ss, Ms.head, 1) || Ms.head > 0 && (0, vs.gb)(ss, Ms.head - 1, 1) || Ms.head < ss.doc.length && (0, vs.gb)(ss, Ms.head + 1, -1);
          if (!as || !as.end) return Ms;
          Ps = !0;
          let Ys = as.start.from == Ms.head ? as.end.to : as.end.from;
          return qs ? bs.k.range(Ms.anchor, Ys) : bs.k.cursor(Ys)
        }));
      return !!Ps && (Ms(Cs(ss, as)), !0)
    }

    function zM(ss, Ms) {
      let qs = ys(ss.state.selection, (ss => {
        let qs = Ms(ss);
        return bs.k.range(ss.anchor, qs.head, qs.goalColumn, qs.bidiLevel || void 0, qs.assoc)
      }));
      return !qs.eq(ss.state.selection) && (ss.dispatch(Cs(ss.state, qs)), !0)
    }

    function XM(ss, Ms) {
      return zM(ss, (qs => ss.moveByChar(qs, Ms)))
    }
    const dM = ss => XM(ss, !us(ss)),
      oM = ss => XM(ss, us(ss));

    function BM(ss, Ms) {
      return zM(ss, (qs => ss.moveByGroup(qs, Ms)))
    }

    function OM(ss, Ms) {
      return zM(ss, (qs => ss.moveVertically(qs, Ms)))
    }
    const JM = ss => OM(ss, !1),
      iM = ss => OM(ss, !0);

    function DM(ss, Ms) {
      return zM(ss, (qs => ss.moveVertically(qs, Ms, aM(ss).height)))
    }
    const tM = ss => DM(ss, !1),
      GM = ss => DM(ss, !0),
      ZM = ss => {
        let {
          state: Ms,
          dispatch: qs
        } = ss;
        return qs(Cs(Ms, {
          anchor: 0
        })), !0
      },
      UM = ss => {
        let {
          state: Ms,
          dispatch: qs
        } = ss;
        return qs(Cs(Ms, {
          anchor: Ms.doc.length
        })), !0
      },
      QM = ss => {
        let {
          state: Ms,
          dispatch: qs
        } = ss;
        return qs(Cs(Ms, {
          anchor: Ms.selection.main.anchor,
          head: 0
        })), !0
      },
      WM = ss => {
        let {
          state: Ms,
          dispatch: qs
        } = ss;
        return qs(Cs(Ms, {
          anchor: Ms.selection.main.anchor,
          head: Ms.doc.length
        })), !0
      };

    function EM(ss, Ms) {
      let {
        state: qs
      } = ss, Ps = qs.selection, as = qs.selection.GJ.slice();
      for (let Ys of qs.selection.GJ) {
        let Ps = qs.doc.lineAt(Ys.head);
        if (Ms ? Ps.to < ss.state.doc.length : Ps.from > 0)
          for (let qs = Ys;;) {
            let Ys = ss.moveVertically(qs, Ms);
            if (Ys.head < Ps.from || Ys.head > Ps.to) {
              as.some((ss => ss.head == Ys.head)) || as.push(Ys);
              break
            }
            if (Ys.head == qs.head) break;
            qs = Ys
          }
      }
      return as.length != Ps.GJ.length && (ss.dispatch(Cs(qs, bs.k.create(as, as.length - 1))), !0)
    }

    function cM(ss, Ms) {
      if (ss.state.readOnly) return !1;
      let qs = "delete.selection",
        {
          state: Ps
        } = ss,
        as = Ps.changeByRange((Ps => {
          let {
            from: as,
            to: Ys
          } = Ps;
          if (as == Ys) {
            let bs = Ms(Ps);
            bs < as ? (qs = "delete.backward", bs = SM(ss, bs, !1)) : bs > as && (qs = "delete.forward", bs = SM(ss, bs, !0)), as = Math.min(as, bs), Ys = Math.max(Ys, bs)
          } else as = SM(ss, as, !1), Ys = SM(ss, Ys, !0);
          return as == Ys ? {
            range: Ps
          } : {
            changes: {
              from: as,
              to: Ys
            },
            range: bs.k.cursor(as, as < Ps.head ? -1 : 1)
          }
        }));
      return !as.changes.empty && (ss.dispatch(Ps.update(as, {
        scrollIntoView: !0,
        userEvent: qs,
        effects: "delete.selection" == qs ? gs.h.announce.of(Ps.phrase("Selection deleted")) : void 0
      })), !0)
    }

    function SM(ss, Ms, qs) {
      if (ss instanceof gs.h)
        for (let Ps of ss.state.facet(gs.h.atomicRanges).map((Ms => Ms(ss)))) Ps.between(Ms, Ms, ((ss, Ps) => {
          ss < Ms && Ps > Ms && (Ms = qs ? Ps : ss)
        }));
      return Ms
    }
    const pM = (ss, Ms, qs) => cM(ss, (Ps => {
        let as, Ys, gs = Ps.from,
          {
            state: Fs
          } = ss,
          zs = Fs.doc.lineAt(gs);
        if (qs && !Ms && gs > zs.from && gs < zs.from + 200 && !/[^ \t]/.test(as = zs.text.slice(0, gs - zs.from))) {
          if ("\t" == as[as.length - 1]) return gs - 1;
          let ss = (0, bs.eb)(as, Fs.tabSize) % (0, vs.T)(Fs) || (0, vs.T)(Fs);
          for (let Ms = 0; Ms < ss && " " == as[as.length - 1 - Ms]; Ms++) gs--;
          Ys = gs
        } else Ys = (0, bs.ib)(zs.text, gs - zs.from, Ms, Ms) + zs.from, Ys == gs && zs.number != (Ms ? Fs.doc.lines : 1) ? Ys += Ms ? 1 : -1 : !Ms && /[\ufe00-\ufe0f]/.test(zs.text.slice(Ys - zs.from, gs - zs.from)) && (Ys = (0, bs.ib)(zs.text, Ys - zs.from, !1, !1) + zs.from);
        return Ys
      })),
      HM = ss => pM(ss, !1, !0),
      KM = ss => pM(ss, !0, !1),
      nM = (ss, Ms) => cM(ss, (qs => {
        let Ps = qs.head,
          {
            state: as
          } = ss,
          Ys = as.doc.lineAt(Ps),
          gs = as.charCategorizer(Ps);
        for (let ss = null;;) {
          if (Ps == (Ms ? Ys.to : Ys.from)) {
            Ps == qs.head && Ys.number != (Ms ? as.doc.lines : 1) && (Ps += Ms ? 1 : -1);
            break
          }
          let vs = (0, bs.ib)(Ys.text, Ps - Ys.from, Ms) + Ys.from,
            Fs = Ys.text.slice(Math.min(Ps, vs) - Ys.from, Math.max(Ps, vs) - Ys.from),
            zs = gs(Fs);
          if (null != ss && zs != ss) break;
          " " == Fs && Ps == qs.head || (ss = zs), Ps = vs
        }
        return Ps
      })),
      IM = ss => nM(ss, !1);

    function kM(ss) {
      let Ms = [],
        qs = -1;
      for (let Ps of ss.selection.GJ) {
        let as = ss.doc.lineAt(Ps.from),
          Ys = ss.doc.lineAt(Ps.to);
        if (Ps.empty || Ps.to != Ys.from || (Ys = ss.doc.lineAt(Ps.to - 1)), qs >= as.number) {
          let ss = Ms[Ms.length - 1];
          ss.to = Ys.to, ss.GJ.push(Ps)
        } else Ms.push({
          from: as.from,
          to: Ys.to,
          GJ: [Ps]
        });
        qs = Ys.number + 1
      }
      return Ms
    }

    function xM(ss, Ms, qs) {
      if (ss.readOnly) return !1;
      let Ps = [],
        as = [];
      for (let Ys of kM(ss)) {
        if (qs ? Ys.to == ss.doc.length : 0 == Ys.from) continue;
        let Ms = ss.doc.lineAt(qs ? Ys.to + 1 : Ys.from - 1),
          gs = Ms.length + 1;
        if (qs) {
          Ps.push({
            from: Ys.to,
            to: Ms.to
          }, {
            from: Ys.from,
            insert: Ms.text + ss.lineBreak
          });
          for (let Ms of Ys.GJ) as.push(bs.k.range(Math.min(ss.doc.length, Ms.anchor + gs), Math.min(ss.doc.length, Ms.head + gs)))
        } else {
          Ps.push({
            from: Ms.from,
            to: Ys.from
          }, {
            from: Ys.to,
            insert: ss.lineBreak + Ms.text
          });
          for (let ss of Ys.GJ) as.push(bs.k.range(ss.anchor - gs, ss.head - gs))
        }
      }
      return !!Ps.length && (Ms(ss.update({
        changes: Ps,
        scrollIntoView: !0,
        selection: bs.k.create(as, ss.selection.mainIndex),
        userEvent: "move.line"
      })), !0)
    }

    function LM(ss, Ms, qs) {
      if (ss.readOnly) return !1;
      let Ps = [];
      for (let Ys of kM(ss)) qs ? Ps.push({
        from: Ys.from,
        insert: ss.doc.slice(Ys.from, Ys.to) + ss.lineBreak
      }) : Ps.push({
        from: Ys.to,
        insert: ss.lineBreak + ss.doc.slice(Ys.from, Ys.to)
      });
      let as = ss.changes(Ps);
      return Ms(ss.update({
        changes: as,
        selection: ss.selection.map(as, qs ? 1 : -1),
        scrollIntoView: !0,
        userEvent: "input.copyline"
      })), !0
    }
    const TM = lM(!1);

    function lM(ss) {
      return Ms => {
        let {
          state: qs,
          dispatch: Ps
        } = Ms;
        if (qs.readOnly) return !1;
        let as = qs.changeByRange((Ms => {
          let {
            from: Ps,
            to: as
          } = Ms, Ys = qs.doc.lineAt(Ps), gs = !ss && Ps == as && function(ss, Ms) {
            if (/\(\)|\[\]|\{\}/.test(ss.sliceDoc(Ms - 1, Ms + 1))) return {
              from: Ms,
              to: Ms
            };
            let qs, Ps = (0, vs.pb)(ss).resolveInner(Ms),
              as = Ps.childBefore(Ms),
              Ys = Ps.childAfter(Ms);
            return as && Ys && as.to <= Ms && Ys.from >= Ms && (qs = as.type.prop(Fs.j.closedBy)) && qs.indexOf(Ys.name) > -1 && ss.doc.lineAt(as.to).from == ss.doc.lineAt(Ys.from).from && !/\S/.test(ss.sliceDoc(as.to, Ys.from)) ? {
              from: as.to,
              to: Ys.from
            } : null
          }(qs, Ps);
          ss && (Ps = as = (as <= Ys.to ? Ys : qs.doc.lineAt(as)).to);
          let zs = new vs.i(qs, {
              simulateBreak: Ps,
              simulateDoubleBreak: !!gs
            }),
            Xs = (0, vs.W)(zs, Ps);
          for (null == Xs && (Xs = (0, bs.eb)(/^\s*/.exec(qs.doc.lineAt(Ps).text)[0], qs.tabSize)); as < Ys.to && /\s/.test(Ys.text[as - Ys.from]);) as++;
          gs ? ({
            from: Ps,
            to: as
          } = gs) : Ps > Ys.from && Ps < Ys.from + 100 && !/\S/.test(Ys.text.slice(0, Ps)) && (Ps = Ys.from);
          let ds = ["", (0, vs.db)(qs, Xs)];
          return gs && ds.push((0, vs.db)(qs, zs.lineIndent(Ys.from, -1))), {
            changes: {
              from: Ps,
              to: as,
              insert: bs.T.of(ds)
            },
            range: bs.k.cursor(Ps + 1 + ds[1].length)
          }
        }));
        return Ps(qs.update(as, {
          scrollIntoView: !0,
          userEvent: "input"
        })), !0
      }
    }

    function AM(ss, Ms) {
      let qs = -1;
      return ss.changeByRange((Ps => {
        let as = [];
        for (let bs = Ps.from; bs <= Ps.to;) {
          let Ys = ss.doc.lineAt(bs);
          Ys.number > qs && (Ps.empty || Ps.to > Ys.from) && (Ms(Ys, as, Ps), qs = Ys.number), bs = Ys.to + 1
        }
        let Ys = ss.changes(as);
        return {
          changes: as,
          range: bs.k.range(Ys.mapPos(Ps.anchor, 1), Ys.mapPos(Ps.head, 1))
        }
      }))
    }
    const fM = ss => {
        let {
          state: Ms,
          dispatch: qs
        } = ss;
        return !Ms.readOnly && (qs(Ms.update(AM(Ms, ((ss, qs) => {
          qs.push({
            from: ss.from,
            insert: Ms.facet(vs.eb)
          })
        })), {
          userEvent: "input.indent"
        })), !0)
      },
      RM = ss => {
        let {
          state: Ms,
          dispatch: qs
        } = ss;
        return !Ms.readOnly && (qs(Ms.update(AM(Ms, ((ss, qs) => {
          let Ps = /^\s*/.exec(ss.text)[0];
          if (!Ps) return;
          let as = (0, bs.eb)(Ps, Ms.tabSize),
            Ys = 0,
            gs = (0, vs.db)(Ms, Math.max(0, as - (0, vs.T)(Ms)));
          for (; Ys < Ps.length && Ys < gs.length && Ps.charCodeAt(Ys) == gs.charCodeAt(Ys);) Ys++;
          qs.push({
            from: ss.from + Ys,
            to: ss.from + Ps.length,
            insert: gs.slice(Ys)
          })
        })), {
          userEvent: "delete.dedent"
        })), !0)
      },
      yM = [{
        key: "Alt-ArrowLeft",
        mac: "Ctrl-ArrowLeft",
        run: ss => es(ss, (Ms => sM(ss.state, Ms, !us(ss)))),
        shift: ss => zM(ss, (Ms => sM(ss.state, Ms, !us(ss))))
      }, {
        key: "Alt-ArrowRight",
        mac: "Ctrl-ArrowRight",
        run: ss => es(ss, (Ms => sM(ss.state, Ms, us(ss)))),
        shift: ss => zM(ss, (Ms => sM(ss.state, Ms, us(ss))))
      }, {
        key: "Alt-ArrowUp",
        run: ss => {
          let {
            state: Ms,
            dispatch: qs
          } = ss;
          return xM(Ms, qs, !1)
        }
      }, {
        key: "Shift-Alt-ArrowUp",
        run: ss => {
          let {
            state: Ms,
            dispatch: qs
          } = ss;
          return LM(Ms, qs, !1)
        }
      }, {
        key: "Alt-ArrowDown",
        run: ss => {
          let {
            state: Ms,
            dispatch: qs
          } = ss;
          return xM(Ms, qs, !0)
        }
      }, {
        key: "Shift-Alt-ArrowDown",
        run: ss => {
          let {
            state: Ms,
            dispatch: qs
          } = ss;
          return LM(Ms, qs, !0)
        }
      }, {
        key: "Mod-Alt-ArrowUp",
        run: ss => EM(ss, !1)
      }, {
        key: "Mod-Alt-ArrowDown",
        run: ss => EM(ss, !0)
      }, {
        key: "Escape",
        run: ss => {
          let {
            state: Ms,
            dispatch: qs
          } = ss, Ps = Ms.selection, as = null;
          return Ps.GJ.length > 1 ? as = bs.k.create([Ps.main]) : Ps.main.empty || (as = bs.k.create([bs.k.cursor(Ps.main.head)])), !!as && (qs(Cs(Ms, as)), !0)
        }
      }, {
        key: "Mod-Enter",
        run: lM(!0)
      }, {
        key: "Alt-l",
        mac: "Ctrl-l",
        run: ss => {
          let {
            state: Ms,
            dispatch: qs
          } = ss, Ps = kM(Ms).map((ss => {
            let {
              from: qs,
              to: Ps
            } = ss;
            return bs.k.range(qs, Math.min(Ps + 1, Ms.doc.length))
          }));
          return qs(Ms.update({
            selection: bs.k.create(Ps),
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Mod-i",
        run: ss => {
          let {
            state: Ms,
            dispatch: qs
          } = ss, Ps = ys(Ms.selection, (ss => {
            let qs = (0, vs.pb)(Ms),
              Ps = qs.resolveStack(ss.from, 1);
            if (ss.empty) {
              let Ms = qs.resolveStack(ss.from, -1);
              Ms.node.from >= Ps.node.from && Ms.node.to <= Ps.node.to && (Ps = Ms)
            }
            for (let Ms = Ps; Ms; Ms = Ms.next) {
              let {
                node: qs
              } = Ms;
              if ((qs.from < ss.from && qs.to >= ss.to || qs.to > ss.to && qs.from <= ss.from) && Ms.next) return bs.k.range(qs.to, qs.from)
            }
            return ss
          }));
          return !Ps.eq(Ms.selection) && (qs(Cs(Ms, Ps)), !0)
        },
        preventDefault: !0
      }, {
        key: "Mod-[",
        run: RM
      }, {
        key: "Mod-]",
        run: fM
      }, {
        key: "Mod-Alt-\\",
        run: ss => {
          let {
            state: Ms,
            dispatch: qs
          } = ss;
          if (Ms.readOnly) return !1;
          let Ps = Object.create(null),
            as = new vs.i(Ms, {
              overrideIndentation: ss => {
                let Ms = Ps[ss];
                return null == Ms ? -1 : Ms
              }
            }),
            Ys = AM(Ms, ((ss, qs, Ys) => {
              let bs = (0, vs.W)(as, ss.from);
              if (null == bs) return;
              /\S/.test(ss.text) || (bs = 0);
              let gs = /^\s*/.exec(ss.text)[0],
                Fs = (0, vs.db)(Ms, bs);
              (gs != Fs || Ys.from < ss.from + gs.length) && (Ps[ss.from] = bs, qs.push({
                from: ss.from,
                to: ss.from + gs.length,
                insert: Fs
              }))
            }));
          return Ys.changes.empty || qs(Ms.update(Ys, {
            userEvent: "indent"
          })), !0
        }
      }, {
        key: "Shift-Mod-k",
        run: ss => {
          if (ss.state.readOnly) return !1;
          let {
            state: Ms
          } = ss, qs = Ms.changes(kM(Ms).map((ss => {
            let {
              from: qs,
              to: Ps
            } = ss;
            return qs > 0 ? qs-- : Ps < Ms.doc.length && Ps++, {
              from: qs,
              to: Ps
            }
          }))), Ps = ys(Ms.selection, (Ms => {
            let qs;
            if (ss.lineWrapping) {
              let Ps = ss.lineBlockAt(Ms.head),
                as = ss.coordsAtPos(Ms.head, Ms.assoc || 1);
              as && (qs = Ps.bottom + ss.documentTop - as.bottom + ss.defaultLineHeight / 2)
            }
            return ss.moveVertically(Ms, !0, qs)
          })).map(qs);
          return ss.dispatch({
            changes: qs,
            selection: Ps,
            scrollIntoView: !0,
            userEvent: "delete.line"
          }), !0
        }
      }, {
        key: "Shift-Mod-\\",
        run: ss => {
          let {
            state: Ms,
            dispatch: qs
          } = ss;
          return FM(Ms, qs, !1)
        }
      }, {
        key: "Mod-/",
        run: ss => {
          let {
            state: Ms
          } = ss, qs = Ms.doc.lineAt(Ms.selection.main.from), Ps = Bs(ss.state, qs.from);
          return Ps.line ? Xs(ss) : !!Ps.block && os(ss)
        }
      }, {
        key: "Alt-A",
        run: ds
      }, {
        key: "Ctrl-m",
        mac: "Shift-Alt-m",
        run: ss => (ss.setTabFocusMode(), !0)
      }].concat([{
        key: "ArrowLeft",
        run: Vs,
        shift: dM,
        preventDefault: !0
      }, {
        key: "Mod-ArrowLeft",
        mac: "Alt-ArrowLeft",
        run: ss => rs(ss, !us(ss)),
        shift: ss => BM(ss, !us(ss)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowLeft",
        run: ss => es(ss, (Ms => vM(ss, Ms, !us(ss)))),
        shift: ss => zM(ss, (Ms => vM(ss, Ms, !us(ss)))),
        preventDefault: !0
      }, {
        key: "ArrowRight",
        run: ws,
        shift: oM,
        preventDefault: !0
      }, {
        key: "Mod-ArrowRight",
        mac: "Alt-ArrowRight",
        run: ss => rs(ss, us(ss)),
        shift: ss => BM(ss, us(ss)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowRight",
        run: ss => es(ss, (Ms => vM(ss, Ms, us(ss)))),
        shift: ss => zM(ss, (Ms => vM(ss, Ms, us(ss)))),
        preventDefault: !0
      }, {
        key: "ArrowUp",
        run: qM,
        shift: JM,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowUp",
        run: ZM,
        shift: QM
      }, {
        mac: "Ctrl-ArrowUp",
        run: bM,
        shift: tM
      }, {
        key: "ArrowDown",
        run: PM,
        shift: iM,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowDown",
        run: UM,
        shift: WM
      }, {
        mac: "Ctrl-ArrowDown",
        run: gM,
        shift: GM
      }, {
        key: "PageUp",
        run: bM,
        shift: tM
      }, {
        key: "PageDown",
        run: gM,
        shift: GM
      }, {
        key: "Home",
        run: ss => es(ss, (Ms => vM(ss, Ms, !1))),
        shift: ss => zM(ss, (Ms => vM(ss, Ms, !1))),
        preventDefault: !0
      }, {
        key: "Mod-Home",
        run: ZM,
        shift: QM
      }, {
        key: "End",
        run: ss => es(ss, (Ms => vM(ss, Ms, !0))),
        shift: ss => zM(ss, (Ms => vM(ss, Ms, !0))),
        preventDefault: !0
      }, {
        key: "Mod-End",
        run: UM,
        shift: WM
      }, {
        key: "Enter",
        run: TM,
        shift: TM
      }, {
        key: "Mod-a",
        run: ss => {
          let {
            state: Ms,
            dispatch: qs
          } = ss;
          return qs(Ms.update({
            selection: {
              anchor: 0,
              head: Ms.doc.length
            },
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Backspace",
        run: HM,
        shift: HM,
        preventDefault: !0
      }, {
        key: "Delete",
        run: KM,
        preventDefault: !0
      }, {
        key: "Mod-Backspace",
        mac: "Alt-Backspace",
        run: IM,
        preventDefault: !0
      }, {
        key: "Mod-Delete",
        mac: "Alt-Delete",
        run: ss => nM(ss, !0),
        preventDefault: !0
      }, {
        mac: "Mod-Backspace",
        run: ss => cM(ss, (Ms => {
          let qs = ss.moveToLineBoundary(Ms, !1).head;
          return Ms.head > qs ? qs : Math.max(0, Ms.head - 1)
        })),
        preventDefault: !0
      }, {
        mac: "Mod-Delete",
        run: ss => cM(ss, (Ms => {
          let qs = ss.moveToLineBoundary(Ms, !0).head;
          return Ms.head < qs ? qs : Math.min(ss.state.doc.length, Ms.head + 1)
        })),
        preventDefault: !0
      }].concat([{
        key: "Ctrl-b",
        run: Vs,
        shift: dM,
        preventDefault: !0
      }, {
        key: "Ctrl-f",
        run: ws,
        shift: oM
      }, {
        key: "Ctrl-p",
        run: qM,
        shift: JM
      }, {
        key: "Ctrl-n",
        run: PM,
        shift: iM
      }, {
        key: "Ctrl-a",
        run: ss => es(ss, (Ms => bs.k.cursor(ss.lineBlockAt(Ms.head).from, 1))),
        shift: ss => zM(ss, (Ms => bs.k.cursor(ss.lineBlockAt(Ms.head).from)))
      }, {
        key: "Ctrl-e",
        run: ss => es(ss, (Ms => bs.k.cursor(ss.lineBlockAt(Ms.head).to, -1))),
        shift: ss => zM(ss, (Ms => bs.k.cursor(ss.lineBlockAt(Ms.head).to)))
      }, {
        key: "Ctrl-d",
        run: KM
      }, {
        key: "Ctrl-h",
        run: HM
      }, {
        key: "Ctrl-k",
        run: ss => cM(ss, (Ms => {
          let qs = ss.lineBlockAt(Ms.head).to;
          return Ms.head < qs ? qs : Math.min(ss.state.doc.length, Ms.head + 1)
        }))
      }, {
        key: "Ctrl-Alt-h",
        run: IM
      }, {
        key: "Ctrl-o",
        run: ss => {
          let {
            state: Ms,
            dispatch: qs
          } = ss;
          if (Ms.readOnly) return !1;
          let Ps = Ms.changeByRange((ss => ({
            changes: {
              from: ss.from,
              to: ss.to,
              insert: bs.T.of(["", ""])
            },
            range: bs.k.cursor(ss.from)
          })));
          return qs(Ms.update(Ps, {
            scrollIntoView: !0,
            userEvent: "input"
          })), !0
        }
      }, {
        key: "Ctrl-t",
        run: ss => {
          let {
            state: Ms,
            dispatch: qs
          } = ss;
          if (Ms.readOnly) return !1;
          let Ps = Ms.changeByRange((ss => {
            if (!ss.empty || 0 == ss.from || ss.from == Ms.doc.length) return {
              range: ss
            };
            let qs = ss.from,
              Ps = Ms.doc.lineAt(qs),
              as = qs == Ps.from ? qs - 1 : (0, bs.ib)(Ps.text, qs - Ps.from, !1) + Ps.from,
              Ys = qs == Ps.to ? qs + 1 : (0, bs.ib)(Ps.text, qs - Ps.from, !0) + Ps.from;
            return {
              changes: {
                from: as,
                to: Ys,
                insert: Ms.doc.slice(qs, Ys).append(Ms.doc.slice(as, qs))
              },
              range: bs.k.cursor(Ys)
            }
          }));
          return !Ps.changes.empty && (qs(Ms.update(Ps, {
            scrollIntoView: !0,
            userEvent: "move.character"
          })), !0)
        }
      }, {
        key: "Ctrl-v",
        run: gM
      }].map((ss => ({
        mac: ss.key,
        run: ss.run,
        shift: ss.shift
      }))))),
      CM = {
        key: "Tab",
        run: fM,
        shift: RM
      };
    var eM = qs(56131),
      hM = qs(56078),
      NM = qs(56138),
      uM = function(ss) {
        void 0 === ss && (ss = {});
        var {
          crosshairCursor: Ms = !1
        } = ss, qs = [];
        !1 !== ss.closeBracketsKeymap && (qs = qs.concat(hM.i)), !1 !== ss.defaultKeymap && (qs = qs.concat(yM)), !1 !== ss.searchKeymap && (qs = qs.concat(eM.h)), !1 !== ss.historyKeymap && (qs = qs.concat(Rs)), !1 !== ss.foldKeymap && (qs = qs.concat(vs.N)), !1 !== ss.completionKeymap && (qs = qs.concat(hM.o)), !1 !== ss.lintKeymap && (qs = qs.concat(NM.d));
        var Ps = [];
        return !1 !== ss.lineNumbers && Ps.push((0, gs.Q)()), !1 !== ss.highlightActiveLineGutter && Ps.push((0, gs.C)()), !1 !== ss.highlightSpecialChars && Ps.push((0, gs.K)()), !1 !== ss.history && Ps.push(function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return [Qs, Us.of(ss), gs.h.domEventHandlers({
            beforeinput(ss, Ms) {
              let qs = "historyUndo" == ss.inputType ? Es : "historyRedo" == ss.inputType ? cs : null;
              return !!qs && (ss.preventDefault(), qs(Ms))
            }
          })]
        }()), !1 !== ss.foldGutter && Ps.push((0, vs.F)()), !1 !== ss.drawSelection && Ps.push((0, gs.s)()), !1 !== ss.dropCursor && Ps.push((0, gs.v)()), !1 !== ss.allowMultipleSelections && Ps.push(bs.o.allowMultipleSelections.of(!0)), !1 !== ss.indentOnInput && Ps.push((0, vs.ab)()), !1 !== ss.syntaxHighlighting && Ps.push((0, vs.kb)(vs.w, {
          fallback: !0
        })), !1 !== ss.bracketMatching && Ps.push((0, vs.q)()), !1 !== ss.closeBrackets && Ps.push((0, hM.l)()), !1 !== ss.autocompletion && Ps.push((0, hM.e)()), !1 !== ss.rectangularSelection && Ps.push((0, gs.Z)()), !1 !== Ms && Ps.push((0, gs.r)()), !1 !== ss.highlightActiveLine && Ps.push((0, gs.G)()), !1 !== ss.highlightSelectionMatches && Ps.push((0, eM.f)()), ss.tabSize && "number" === typeof ss.tabSize && Ps.push(vs.eb.of(" ".repeat(ss.tabSize))), Ps.concat([gs.O.of(qs.flat())]).filter(Boolean)
      },
      VM = qs(56115);
    const wM = "#e5c07b",
      rM = "#e06c75",
      jM = "#56b6c2",
      mM = "#ffffff",
      sq = "#abb2bf",
      Mq = "#7d8799",
      qq = "#61afef",
      Pq = "#98c379",
      aq = "#d19a66",
      Yq = "#c678dd",
      bq = "#21252b",
      gq = "#2c313a",
      vq = "#282c34",
      Fq = "#353a42",
      zq = "#3E4451",
      Xq = "#528bff",
      dq = gs.h.theme({
        "&": {
          color: sq,
          backgroundColor: vq
        },
        ".cm-content": {
          caretColor: Xq
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: Xq
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: zq
        },
        ".cm-panels": {
          backgroundColor: bq,
          color: sq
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
          backgroundColor: vq,
          color: Mq,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: gq
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#ddd"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: Fq
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: Fq,
          borderBottomColor: Fq
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: gq,
            color: sq
          }
        }
      }, {
        dark: !0
      }),
      oq = vs.e.define([{
        tag: VM.i.keyword,
        color: Yq
      }, {
        tag: [VM.i.name, VM.i.deleted, VM.i.character, VM.i.propertyName, VM.i.macroName],
        color: rM
      }, {
        tag: [VM.i.function(VM.i.variableName), VM.i.labelName],
        color: qq
      }, {
        tag: [VM.i.color, VM.i.constant(VM.i.name), VM.i.standard(VM.i.name)],
        color: aq
      }, {
        tag: [VM.i.definition(VM.i.name), VM.i.separator],
        color: sq
      }, {
        tag: [VM.i.typeName, VM.i.className, VM.i.number, VM.i.changed, VM.i.annotation, VM.i.modifier, VM.i.self, VM.i.namespace],
        color: wM
      }, {
        tag: [VM.i.operator, VM.i.operatorKeyword, VM.i.url, VM.i.escape, VM.i.regexp, VM.i.link, VM.i.special(VM.i.string)],
        color: jM
      }, {
        tag: [VM.i.meta, VM.i.comment],
        color: Mq
      }, {
        tag: VM.i.strong,
        fontWeight: "bold"
      }, {
        tag: VM.i.emphasis,
        fontStyle: "italic"
      }, {
        tag: VM.i.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: VM.i.link,
        color: Mq,
        textDecoration: "underline"
      }, {
        tag: VM.i.heading,
        fontWeight: "bold",
        color: rM
      }, {
        tag: [VM.i.atom, VM.i.bool, VM.i.special(VM.i.variableName)],
        color: aq
      }, {
        tag: [VM.i.processingInstruction, VM.i.string, VM.i.inserted],
        color: Pq
      }, {
        tag: VM.i.invalid,
        color: mM
      }]),
      Bq = [dq, (0, vs.kb)(oq)];
    var Oq = gs.h.theme({
      "&": {
        backgroundColor: "#fff"
      }
    }, {
      dark: !1
    });
    class Jq {
      constructor(ss, Ms) {
        this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = Ms, this.timeoutMS = Ms, this.callbacks.push(ss)
      }
      iX() {
        if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
          this.isTimeExhausted = !0;
          var ss = this.callbacks.slice();
          this.callbacks.length = 0, ss.forEach((ss => {
            try {
              ss()
            } catch (Ms) {
              console.error("TimeoutLatch callback error:", Ms)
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
    class iq {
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
            ss.iX(), ss.isDone && this.remove(ss)
          }))
        }), 1))
      }
      stop() {
        null !== this.interval && (clearInterval(this.interval), this.interval = null)
      }
    }
    var Dq = null,
      tq = bs.d.define(),
      Gq = [];

    function Zq(ss) {
      var {
        value: Ms,
        selection: qs,
        onChange: Ps,
        onStatistics: as,
        onCreateEditor: vs,
        onUpdate: Fs,
        extensions: zs = Gq,
        autoFocus: Xs,
        theme: ds = "light",
        height: os = null,
        minHeight: Bs = null,
        maxHeight: Os = null,
        width: is = null,
        minWidth: Ds = null,
        maxWidth: ts = null,
        placeholder: Gs = "",
        editable: Zs = !0,
        readOnly: Us = !1,
        indentWithTab: Qs = !0,
        basicSetup: Ws = !0,
        root: Es,
        initialState: cs
      } = ss, [Ss, ps] = (0, Ys.useState)(), [Hs, Ks] = (0, Ys.useState)(), [ns, Is] = (0, Ys.useState)(), ks = (0, Ys.useState)((() => ({
        current: null
      })))[0], xs = (0, Ys.useState)((() => ({
        current: null
      })))[0], Ls = gs.h.theme({
        "&": {
          height: os,
          minHeight: Bs,
          maxHeight: Os,
          width: is,
          minWidth: Ds,
          maxWidth: ts
        },
        "& .cm-scroller": {
          height: "100% !important"
        }
      }), Ts = gs.h.updateListener.of((ss => {
        if (ss.docChanged && "function" === typeof Ps && !ss.transactions.some((ss => ss.annotation(tq)))) {
          ks.current ? ks.current.reset() : (ks.current = new Jq((() => {
            if (xs.current) {
              var ss = xs.current;
              xs.current = null, ss()
            }
            ks.current = null
          }), 200), ("undefined" === typeof window ? new iq : (Dq || (Dq = new iq), Dq)).add(ks.current));
          var Ms = ss.state.doc.toString();
          Ps(Ms, ss)
        }
        as && as((ss => ({
          line: ss.state.doc.lineAt(ss.state.selection.main.from),
          lineCount: ss.state.doc.lines,
          lineBreak: ss.state.lineBreak,
          length: ss.state.doc.length,
          readOnly: ss.state.readOnly,
          tabSize: ss.state.tabSize,
          selection: ss.state.selection,
          selectionAsSingle: ss.state.selection.asSingle().main,
          GJ: ss.state.selection.GJ,
          selectionCode: ss.state.sliceDoc(ss.state.selection.main.from, ss.state.selection.main.to),
          selections: ss.state.selection.GJ.map((Ms => ss.state.sliceDoc(Ms.from, Ms.to))),
          selectedText: ss.state.selection.GJ.some((ss => !ss.empty))
        }))(ss))
      })), ls = function(ss) {
        void 0 === ss && (ss = {});
        var {
          indentWithTab: Ms = !0,
          editable: qs = !0,
          readOnly: Ps = !1,
          theme: as = "light",
          placeholder: Ys = "",
          basicSetup: vs = !0
        } = ss, Fs = [];
        switch (Ms && Fs.unshift(gs.O.of([CM])), vs && ("boolean" === typeof vs ? Fs.unshift(uM()) : Fs.unshift(uM(vs))), Ys && Fs.unshift((0, gs.X)(Ys)), as) {
          case "light":
            Fs.push(Oq);
            break;
          case "dark":
            Fs.push(Bq);
            break;
          case "none":
            break;
          default:
            Fs.push(as)
        }
        return !1 === qs && Fs.push(gs.h.editable.of(!1)), Ps && Fs.push(bs.o.readOnly.of(!0)), [...Fs]
      }({
        theme: ds,
        editable: Zs,
        readOnly: Us,
        placeholder: Gs,
        indentWithTab: Qs,
        basicSetup: Ws
      }), As = [Ts, Ls, ...ls];
      return Fs && "function" === typeof Fs && As.push(gs.h.updateListener.of(Fs)), As = As.concat(zs), (0, Ys.useLayoutEffect)((() => {
        if (Ss && !ns) {
          var ss = {
              doc: Ms,
              selection: qs,
              extensions: As
            },
            Ps = cs ? bs.o.fromJSON(cs.json, ss, cs.fields) : bs.o.create(ss);
          if (Is(Ps), !Hs) {
            var as = new gs.h({
              state: Ps,
              parent: Ss,
              root: Es
            });
            Ks(as), vs && vs(as, Ps)
          }
        }
        return () => {
          Hs && (Is(void 0), Ks(void 0))
        }
      }), [Ss, ns]), (0, Ys.useEffect)((() => {
        ss.container && ps(ss.container)
      }), [ss.container]), (0, Ys.useEffect)((() => () => {
        Hs && (Hs.destroy(), Ks(void 0)), ks.current && (ks.current.cancel(), ks.current = null)
      }), [Hs]), (0, Ys.useEffect)((() => {
        Xs && Hs && Hs.focus()
      }), [Xs, Hs]), (0, Ys.useEffect)((() => {
        Hs && Hs.dispatch({
          effects: bs.M.reconfigure.of(As)
        })
      }), [ds, zs, os, Bs, Os, is, Ds, ts, Gs, Zs, Us, Qs, Ws, Ps, Fs]), (0, Ys.useEffect)((() => {
        if (void 0 !== Ms) {
          var ss = Hs ? Hs.state.doc.toString() : "";
          if (Hs && Ms !== ss) {
            var qs = () => {
              Hs && Ms !== Hs.state.doc.toString() && Hs.dispatch({
                changes: {
                  from: 0,
                  to: Hs.state.doc.toString().length,
                  insert: Ms || ""
                },
                annotations: [tq.of(!0)]
              })
            };
            ks.current && !ks.current.isDone ? xs.current = qs : qs()
          }
        }
      }), [Ms, Hs]), {
        state: ns,
        setState: Is,
        view: Hs,
        setView: Ks,
        container: Ss,
        setContainer: ps
      }
    }
    var Uq = qs(1552),
      Qq = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly", "root", "initialState"],
      Wq = (0, Ys.forwardRef)(((ss, Ms) => {
        var {
          className: qs,
          value: bs = "",
          selection: gs,
          extensions: vs = [],
          onChange: Fs,
          onStatistics: zs,
          onCreateEditor: Xs,
          onUpdate: ds,
          autoFocus: os,
          theme: Bs = "light",
          height: Os,
          minHeight: is,
          maxHeight: Ds,
          width: ts,
          minWidth: Gs,
          maxWidth: Zs,
          basicSetup: Us,
          placeholder: Qs,
          indentWithTab: Ws,
          editable: Es,
          readOnly: cs,
          root: Ss,
          initialState: ps
        } = ss, Hs = (0, as.c)(ss, Qq), Ks = (0, Ys.useRef)(null), {
          state: ns,
          view: Is,
          container: ks,
          setContainer: xs
        } = Zq({
          root: Ss,
          value: bs,
          autoFocus: os,
          theme: Bs,
          height: Os,
          minHeight: is,
          maxHeight: Ds,
          width: ts,
          minWidth: Gs,
          maxWidth: Zs,
          basicSetup: Us,
          placeholder: Qs,
          indentWithTab: Ws,
          editable: Es,
          readOnly: cs,
          selection: gs,
          onChange: Fs,
          onStatistics: zs,
          onCreateEditor: Xs,
          onUpdate: ds,
          extensions: vs,
          initialState: ps
        });
        (0, Ys.useImperativeHandle)(Ms, (() => ({
          editor: Ks.current,
          state: ns,
          view: Is
        })), [Ks, ks, ns, Is]);
        var Ls = (0, Ys.useCallback)((ss => {
          Ks.current = ss, xs(ss)
        }), [xs]);
        if ("string" !== typeof bs) throw new Error("value must be typeof string but got " + typeof bs);
        var Ts = "string" === typeof Bs ? "cm-theme-" + Bs : "cm-theme";
        return (0, Uq.jsx)("div", (0, Ps.c)({
          ref: Ls,
          className: Ts + (qs ? " " + qs : "")
        }, Hs))
      }));
    Wq.displayName = "CodeMirror";
    const Eq = Wq
  },
  56103: (ss, Ms, qs) => {
    function Ps() {
      var ss = arguments[0];
      "string" == typeof ss && (ss = document.createElement(ss));
      var Ms = 1,
        qs = arguments[1];
      if (qs && "object" == typeof qs && null == qs.nodeType && !Array.isArray(qs)) {
        for (var Ps in qs)
          if (Object.prototype.hasOwnProperty.call(qs, Ps)) {
            var Ys = qs[Ps];
            "string" == typeof Ys ? ss.setAttribute(Ps, Ys) : null != Ys && (ss[Ps] = Ys)
          } Ms++
      }
      for (; Ms < arguments.length; Ms++) as(ss, arguments[Ms]);
      return ss
    }

    function as(ss, Ms) {
      if ("string" == typeof Ms) ss.appendChild(document.createTextNode(Ms));
      else if (null == Ms);
      else if (null != Ms.nodeType) ss.appendChild(Ms);
      else {
        if (!Array.isArray(Ms)) throw new RangeError("Unsupported child node: " + Ms);
        for (var qs = 0; qs < Ms.length; qs++) as(ss, Ms[qs])
      }
    }
    qs.d(Ms, {
      e: () => Ps
    })
  },
  56097: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => bs
    });
    const Ps = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
      as = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
      Ys = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
    class bs {
      constructor(ss, Ms) {
        this.rules = [];
        let {
          finish: qs
        } = Ms || {};

        function Ps(ss) {
          return /^@/.test(ss) ? [ss] : ss.split(/,\s*/)
        }

        function as(ss, Ms, Ys, bs) {
          let gs = [],
            vs = /^@(\w+)\b/.exec(ss[0]),
            Fs = vs && "keyframes" == vs[1];
          if (vs && null == Ms) return Ys.push(ss[0] + ";");
          for (let qs in Ms) {
            let bs = Ms[qs];
            if (/&/.test(qs)) as(qs.split(/,\s*/).map((Ms => ss.map((ss => Ms.replace(/&/, ss))))).reduce(((ss, Ms) => ss.concat(Ms))), bs, Ys);
            else if (bs && "object" == typeof bs) {
              if (!vs) throw new RangeError("The value of a property (" + qs + ") should be a primitive value.");
              as(Ps(qs), bs, gs, Fs)
            } else null != bs && gs.push(qs.replace(/_.*/, "").replace(/[A-Z]/g, (ss => "-" + ss.toLowerCase())) + ": " + bs + ";")
          }(gs.length || Fs) && Ys.push((!qs || vs || bs ? ss : ss.map(qs)).join(", ") + " {" + gs.join(" ") + "}")
        }
        for (let Ys in ss) as(Ps(Ys), ss[Ys], this.rules)
      }
      getRules() {
        return this.rules.join("\n")
      }
      static newName() {
        let ss = Ys[Ps] || 1;
        return Ys[Ps] = ss + 1, "\u037c" + ss.toString(36)
      }
      static mount(ss, Ms, qs) {
        let Ps = ss[as],
          Ys = qs && qs.nonce;
        Ps ? Ys && Ps.setNonce(Ys) : Ps = new vs(ss, Ys), Ps.mount(Array.isArray(Ms) ? Ms : [Ms], ss)
      }
    }
    let gs = new Map;
    class vs {
      constructor(ss, Ms) {
        let qs = ss.ownerDocument || ss,
          Ps = qs.defaultView;
        if (!ss.head && ss.adoptedStyleSheets && Ps.CSSStyleSheet) {
          let Ms = gs.get(qs);
          if (Ms) return ss[as] = Ms;
          this.sheet = new Ps.CSSStyleSheet, gs.set(qs, this)
        } else this.styleTag = qs.createElement("style"), Ms && this.styleTag.setAttribute("nonce", Ms);
        this.modules = [], ss[as] = this
      }
      mount(ss, Ms) {
        let qs = this.sheet,
          Ps = 0,
          as = 0;
        for (let Ys = 0; Ys < ss.length; Ys++) {
          let Ms = ss[Ys],
            bs = this.modules.indexOf(Ms);
          if (bs < as && bs > -1 && (this.modules.splice(bs, 1), as--, bs = -1), -1 == bs) {
            if (this.modules.splice(as++, 0, Ms), qs)
              for (let ss = 0; ss < Ms.rules.length; ss++) qs.insertRule(Ms.rules[ss], Ps++)
          } else {
            for (; as < bs;) Ps += this.modules[as++].rules.length;
            Ps += Ms.rules.length, as++
          }
        }
        if (qs) Ms.adoptedStyleSheets.indexOf(this.sheet) < 0 && (Ms.adoptedStyleSheets = [this.sheet, ...Ms.adoptedStyleSheets]);
        else {
          let ss = "";
          for (let Ms = 0; Ms < this.modules.length; Ms++) ss += this.modules[Ms].getRules() + "\n";
          this.styleTag.textContent = ss;
          let qs = Ms.head || Ms;
          this.styleTag.parentNode != qs && qs.insertBefore(this.styleTag, qs.firstChild)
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