export const id = 322;
export const ids = [322];
export const modules = {
  53256: (ff, tf, If) => {
    If.d(tf, {
      d: () => Pt,
      g: () => Bt,
      h: () => rt,
      l: () => af,
      o: () => yt,
      p: () => df,
      q: () => Xt
    });
    var bf = If(53258),
      ef = If(53267),
      Lf = If(53282);
    class nf {
      constructor(ff, tf, If, bf) {
        this.state = ff, this.pos = tf, this.explicit = If, this.view = bf, this.abortListeners = [], this.abortOnDocChange = !1
      }
      tokenBefore(ff) {
        let tf = (0, Lf.mb)(this.state).resolveInner(this.pos, -1);
        for (; tf && ff.indexOf(tf.name) < 0;) tf = tf.parent;
        return tf ? {
          from: tf.from,
          to: this.pos,
          text: this.state.sliceDoc(tf.from, this.pos),
          type: tf.type
        } : null
      }
      matchBefore(ff) {
        let tf = this.state.doc.lineAt(this.pos),
          If = Math.max(tf.from, this.pos - 250),
          bf = tf.text.slice(If - tf.from, this.pos - tf.from),
          ef = bf.search(zf(ff, !1));
        return ef < 0 ? null : {
          from: If + ef,
          to: this.pos,
          text: bf.slice(ef)
        }
      }
      get aborted() {
        return null == this.abortListeners
      }
      addEventListener(ff, tf, If) {
        "abort" == ff && this.abortListeners && (this.abortListeners.push(tf), If && If.onDocChange && (this.abortOnDocChange = !0))
      }
    }

    function Ef(ff) {
      let tf = Object.keys(ff).join(""),
        If = /\w/.test(tf);
      return If && (tf = tf.replace(/\w/g, "")), `[${If?"\\w":""}${tf.replace(/[^\w\s]/g,"\\$&")}]`
    }

    function af(ff) {
      let tf = ff.map((ff => "string" == typeof ff ? {
          label: ff
        } : ff)),
        [If, bf] = tf.every((ff => /^\w+$/.test(ff.label))) ? [/\w*$/, /\w+$/] : function(ff) {
          let tf = Object.create(null),
            If = Object.create(null);
          for (let {
              label: ef
            }
            of ff) {
            tf[ef[0]] = !0;
            for (let ff = 1; ff < ef.length; ff++) If[ef[ff]] = !0
          }
          let bf = Ef(tf) + Ef(If) + "*$";
          return [new RegExp("^" + bf), new RegExp(bf)]
        }(tf);
      return ff => {
        let ef = ff.matchBefore(bf);
        return ef || ff.explicit ? {
          from: ef ? ef.from : ff.pos,
          options: tf,
          validFor: If
        } : null
      }
    }

    function df(ff, tf) {
      return If => {
        for (let tf = (0, Lf.mb)(If.state).resolveInner(If.pos, -1); tf; tf = tf.parent) {
          if (ff.indexOf(tf.name) > -1) return null;
          if (tf.type.isTop) break
        }
        return tf(If)
      }
    }
    class sf {
      constructor(ff, tf, If, bf) {
        this.completion = ff, this.source = tf, this.match = If, this.score = bf
      }
    }

    function Df(ff) {
      return ff.selection.main.from
    }

    function zf(ff, tf) {
      var If;
      let {
        source: bf
      } = ff, ef = tf && "^" != bf[0], Lf = "$" != bf[bf.length - 1];
      return ef || Lf ? new RegExp(`${ef?"^":""}(?:${bf})${Lf?"$":""}`, null !== (If = ff.flags) && void 0 !== If ? If : ff.ignoreCase ? "i" : "") : ff
    }
    const uf = bf.c.define();

    function Xf(ff, tf, If, ef) {
      let {
        main: Lf
      } = ff.selection, nf = If - Lf.from, Ef = ef - Lf.from;
      return {
        ...ff.changeByRange((af => {
          if (af != Lf && If != ef && ff.sliceDoc(af.from + nf, af.from + Ef) != ff.sliceDoc(If, ef)) return {
            range: af
          };
          let df = ff.toText(tf);
          return {
            changes: {
              from: af.from + nf,
              to: ef == Lf.from ? af.to : af.from + Ef,
              insert: df
            },
            range: bf.k.cursor(af.from + nf + df.length)
          }
        })),
        scrollIntoView: !0,
        userEvent: "input.complete"
      }
    }
    const of = new WeakMap;

    function Cf(ff) {
      if (!Array.isArray(ff)) return ff;
      let tf = of.get(ff);
      return tf || of.set(ff, tf = af(ff)), tf
    }
    const wf = bf.F.define(),
      Uf = bf.F.define();
    class Jf {
      constructor(ff) {
        this.pattern = ff, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
        for (let tf = 0; tf < ff.length;) {
          let If = (0, bf.P)(ff, tf),
            ef = (0, bf.Q)(If);
          this.chars.push(If);
          let Lf = ff.slice(tf, tf + ef),
            nf = Lf.toUpperCase();
          this.folded.push((0, bf.P)(nf == Lf ? Lf.toLowerCase() : nf, 0)), tf += ef
        }
        this.astral = ff.length != this.chars.length
      }
      ret(ff, tf) {
        return this.score = ff, this.matched = tf, this
      }
      match(ff) {
        if (0 == this.pattern.length) return this.ret(-100, []);
        if (ff.length < this.pattern.length) return null;
        let {
          chars: tf,
          folded: If,
          any: ef,
          precise: Lf,
          byWord: nf
        } = this;
        if (1 == tf.length) {
          let ef = (0, bf.P)(ff, 0),
            Lf = (0, bf.Q)(ef),
            nf = Lf == ff.length ? 0 : -100;
          if (ef == tf[0]);
          else {
            if (ef != If[0]) return null;
            nf += -200
          }
          return this.ret(nf, [0, Lf])
        }
        let Ef = ff.indexOf(this.pattern);
        if (0 == Ef) return this.ret(ff.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
        let af = tf.length,
          df = 0;
        if (Ef < 0) {
          for (let Lf = 0, nf = Math.min(ff.length, 200); Lf < nf && df < af;) {
            let nf = (0, bf.P)(ff, Lf);
            nf != tf[df] && nf != If[df] || (ef[df++] = Lf), Lf += (0, bf.Q)(nf)
          }
          if (df < af) return null
        }
        let sf = 0,
          Df = 0,
          zf = !1,
          uf = 0,
          Xf = -1,
          of = -1,
          Cf = /[a-z]/.test(ff),
          wf = !0;
        for (let Uf = 0, Jf = Math.min(ff.length, 200), rf = 0; Uf < Jf && Df < af;) {
          let ef = (0, bf.P)(ff, Uf);
          Ef < 0 && (sf < af && ef == tf[sf] && (Lf[sf++] = Uf), uf < af && (ef == tf[uf] || ef == If[uf] ? (0 == uf && (Xf = Uf), of = Uf + 1, uf++) : uf = 0));
          let df, Jf = ef < 255 ? ef >= 48 && ef <= 57 || ef >= 97 && ef <= 122 ? 2 : ef >= 65 && ef <= 90 ? 1 : 0 : (df = (0, bf.bb)(ef)) != df.toLowerCase() ? 1 : df != df.toUpperCase() ? 2 : 0;
          (!Uf || 1 == Jf && Cf || 0 == rf && 0 != Jf) && (tf[Df] == ef || If[Df] == ef && (zf = !0) ? nf[Df++] = Uf : nf.length && (wf = !1)), rf = Jf, Uf += (0, bf.Q)(ef)
        }
        return Df == af && 0 == nf[0] && wf ? this.result((zf ? -200 : 0) - 100, nf, ff) : uf == af && 0 == Xf ? this.ret(-200 - ff.length + (of == ff.length ? 0 : -100), [0, of]) : Ef > -1 ? this.ret(-700 - ff.length, [Ef, Ef + this.pattern.length]) : uf == af ? this.ret(-900 - ff.length, [Xf, of]) : Df == af ? this.result((zf ? -200 : 0) - 100 - 700 + (wf ? 0 : -1100), nf, ff) : 2 == tf.length ? null : this.result((ef[0] ? -700 : 0) - 200 - 1100, ef, ff)
      }
      result(ff, tf, If) {
        let ef = [],
          Lf = 0;
        for (let nf of tf) {
          let ff = nf + (this.astral ? (0, bf.Q)((0, bf.P)(If, nf)) : 1);
          Lf && ef[Lf - 1] == nf ? ef[Lf - 1] = ff : (ef[Lf++] = nf, ef[Lf++] = ff)
        }
        return this.ret(ff - If.length, ef)
      }
    }
    class rf {
      constructor(ff) {
        this.pattern = ff, this.matched = [], this.score = 0, this.folded = ff.toLowerCase()
      }
      match(ff) {
        if (ff.length < this.pattern.length) return null;
        let tf = ff.slice(0, this.pattern.length),
          If = tf == this.pattern ? 0 : tf.toLowerCase() == this.folded ? -200 : null;
        return null == If ? null : (this.matched = [0, tf.length], this.score = If + (ff.length == this.pattern.length ? 0 : -100), this)
      }
    }
    const Tf = bf.p.define({
      combine: ff => (0, bf.R)(ff, {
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
        positionInfo: kf,
        filterStrict: !1,
        compareCompletions: (ff, tf) => (ff.sortText || ff.label).localeCompare(tf.sortText || tf.label),
        interactionDelay: 75,
        updateSyncTime: 100
      }, {
        defaultKeymap: (ff, tf) => ff && tf,
        closeOnBlur: (ff, tf) => ff && tf,
        icons: (ff, tf) => ff && tf,
        tooltipClass: (ff, tf) => If => Of(ff(If), tf(If)),
        optionClass: (ff, tf) => If => Of(ff(If), tf(If)),
        addToOptions: (ff, tf) => ff.concat(tf),
        filterStrict: (ff, tf) => ff || tf
      })
    });

    function Of(ff, tf) {
      return ff ? tf ? ff + " " + tf : ff : tf
    }

    function kf(ff, tf, If, bf, Lf, nf) {
      let Ef, af, df = ff.textDirection == ef.d.RTL,
        sf = df,
        Df = !1,
        zf = "top",
        uf = tf.left - Lf.left,
        Xf = Lf.right - tf.right,
        of = bf.right - bf.left,
        Cf = bf.bottom - bf.top;
      if (sf && uf < Math.min(of, Xf) ? sf = !1 : !sf && Xf < Math.min(of, uf) && (sf = !0), of <= (sf ? uf : Xf)) Ef = Math.max(Lf.top, Math.min(If.top, Lf.bottom - Cf)) - tf.top, af = Math.min(400, sf ? uf : Xf);
      else {
        Df = !0, af = Math.min(400, (df ? tf.right : Lf.right - tf.left) - 30);
        let ff = Lf.bottom - tf.bottom;
        ff >= Cf || ff > tf.top ? Ef = If.bottom - tf.top : (zf = "bottom", Ef = tf.bottom - If.top)
      }
      return {
        style: `${zf}: ${Ef/((tf.bottom-tf.top)/nf.offsetHeight)}px; max-width: ${af/((tf.right-tf.left)/nf.offsetWidth)}px`,
        class: "cm-completionInfo-" + (Df ? df ? "left-narrow" : "right-narrow" : sf ? "left" : "right")
      }
    }
    const Kf = bf.F.define();

    function lf(ff, tf, If) {
      if (ff <= If) return {
        from: 0,
        to: ff
      };
      if (tf < 0 && (tf = 0), tf <= ff >> 1) {
        let ff = Math.floor(tf / If);
        return {
          from: ff * If,
          to: (ff + 1) * If
        }
      }
      let bf = Math.floor((ff - tf) / If);
      return {
        from: ff - (bf + 1) * If,
        to: ff - bf * If
      }
    }
    class Bf {
      constructor(ff, tf, If) {
        this.view = ff, this.stateField = tf, this.applyCompletion = If, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
          read: () => this.measureInfo(),
          write: ff => this.placeInfo(ff),
          key: this
        }, this.space = null, this.currentClass = "";
        let bf = ff.state.field(tf),
          {
            options: ef,
            selected: Lf
          } = bf.open,
          nf = ff.state.facet(Tf);
        this.optionContent = function(ff) {
          let tf = ff.addToOptions.slice();
          return ff.icons && tf.push({
            render(ff) {
              let tf = document.createElement("div");
              return tf.classList.add("cm-completionIcon"), ff.type && tf.classList.add(...ff.type.split(/\s+/g).map((ff => "cm-completionIcon-" + ff))), tf.setAttribute("aria-hidden", "true"), tf
            },
            position: 20
          }), tf.push({
            render(ff, tf, If, bf) {
              let ef = document.createElement("span");
              ef.className = "cm-completionLabel";
              let Lf = ff.displayLabel || ff.label,
                nf = 0;
              for (let Ef = 0; Ef < bf.length;) {
                let ff = bf[Ef++],
                  tf = bf[Ef++];
                ff > nf && ef.appendChild(document.createTextNode(Lf.slice(nf, ff)));
                let If = ef.appendChild(document.createElement("span"));
                If.appendChild(document.createTextNode(Lf.slice(ff, tf))), If.className = "cm-completionMatchedText", nf = tf
              }
              return nf < Lf.length && ef.appendChild(document.createTextNode(Lf.slice(nf))), ef
            },
            position: 50
          }, {
            render(ff) {
              if (!ff.detail) return null;
              let tf = document.createElement("span");
              return tf.className = "cm-completionDetail", tf.textContent = ff.detail, tf
            },
            position: 80
          }), tf.sort(((ff, tf) => ff.position - tf.position)).map((ff => ff.render))
        }(nf), this.optionClass = nf.optionClass, this.tooltipClass = nf.tooltipClass, this.range = lf(ef.length, Lf, nf.maxRenderedOptions), this.dom = document.createElement("div"), this.dom.className = "cm-tooltip-autocomplete", this.updateTooltipClass(ff.state), this.dom.addEventListener("mousedown", (If => {
          let {
            options: bf
          } = ff.state.field(tf).open;
          for (let tf, ef = If.target; ef && ef != this.dom; ef = ef.parentNode)
            if ("LI" == ef.nodeName && (tf = /-(\d+)$/.exec(ef.id)) && +tf[1] < bf.length) return this.applyCompletion(ff, bf[+tf[1]]), void If.preventDefault();
          if (If.target == this.list) {
            let tf = this.list.classList.contains("cm-completionListIncompleteTop") && If.clientY < this.list.firstChild.getBoundingClientRect().top ? this.range.from - 1 : this.list.classList.contains("cm-completionListIncompleteBottom") && If.clientY > this.list.lastChild.getBoundingClientRect().bottom ? this.range.to : null;
            null != tf && (ff.dispatch({
              effects: Kf.of(tf)
            }), If.preventDefault())
          }
        })), this.dom.addEventListener("focusout", (tf => {
          let If = ff.state.field(this.stateField, !1);
          If && If.tooltip && ff.state.facet(Tf).closeOnBlur && tf.relatedTarget != ff.contentDOM && ff.dispatch({
            effects: Uf.of(null)
          })
        })), this.showOptions(ef, bf.id)
      }
      mount() {
        this.updateSel()
      }
      showOptions(ff, tf) {
        this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(ff, tf, this.range)), this.list.addEventListener("scroll", (() => {
          this.info && this.view.requestMeasure(this.placeInfoReq)
        }))
      }
      update(ff) {
        var tf;
        let If = ff.state.field(this.stateField),
          bf = ff.startState.field(this.stateField);
        if (this.updateTooltipClass(ff.state), If != bf) {
          let {
            options: ef,
            selected: Lf,
            disabled: nf
          } = If.open;
          bf.open && bf.open.options == ef || (this.range = lf(ef.length, Lf, ff.state.facet(Tf).maxRenderedOptions), this.showOptions(ef, If.id)), this.updateSel(), nf != (null === (tf = bf.open) || void 0 === tf ? void 0 : tf.disabled) && this.dom.classList.toggle("cm-tooltip-autocomplete-disabled", !!nf)
        }
      }
      updateTooltipClass(ff) {
        let tf = this.tooltipClass(ff);
        if (tf != this.currentClass) {
          for (let ff of this.currentClass.split(" ")) ff && this.dom.classList.remove(ff);
          for (let ff of tf.split(" ")) ff && this.dom.classList.add(ff);
          this.currentClass = tf
        }
      }
      positioned(ff) {
        this.space = ff, this.info && this.view.requestMeasure(this.placeInfoReq)
      }
      updateSel() {
        let ff = this.view.state.field(this.stateField),
          tf = ff.open;
        (tf.selected > -1 && tf.selected < this.range.from || tf.selected >= this.range.to) && (this.range = lf(tf.options.length, tf.selected, this.view.state.facet(Tf).maxRenderedOptions), this.showOptions(tf.options, ff.id));
        let If = this.updateSelectedOption(tf.selected);
        if (If) {
          this.destroyInfo();
          let {
            completion: bf
          } = tf.options[tf.selected], {
            info: Lf
          } = bf;
          if (!Lf) return;
          let nf = "string" === typeof Lf ? document.createTextNode(Lf) : Lf(bf);
          if (!nf) return;
          "then" in nf ? nf.then((tf => {
            tf && this.view.state.field(this.stateField, !1) == ff && this.addInfoPane(tf, bf)
          })).catch((ff => (0, ef.Q)(this.view.state, ff, "completion info"))) : (this.addInfoPane(nf, bf), If.setAttribute("aria-describedby", this.info.id))
        }
      }
      addInfoPane(ff, tf) {
        this.destroyInfo();
        let If = this.info = document.createElement("div");
        if (If.className = "cm-tooltip cm-completionInfo", If.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != ff.nodeType) If.appendChild(ff), this.infoDestroy = null;
        else {
          let {
            dom: tf,
            destroy: bf
          } = ff;
          If.appendChild(tf), this.infoDestroy = bf || null
        }
        this.dom.appendChild(If), this.view.requestMeasure(this.placeInfoReq)
      }
      updateSelectedOption(ff) {
        let tf = null;
        for (let If = this.list.firstChild, bf = this.range.from; If; If = If.nextSibling, bf++) "LI" == If.nodeName && If.id ? bf == ff ? If.hasAttribute("aria-selected") || (If.setAttribute("aria-selected", "true"), tf = If) : If.hasAttribute("aria-selected") && (If.removeAttribute("aria-selected"), If.removeAttribute("aria-describedby")) : bf--;
        return tf && function(ff, tf) {
          let If = ff.getBoundingClientRect(),
            bf = tf.getBoundingClientRect(),
            ef = If.height / ff.offsetHeight;
          bf.top < If.top ? ff.scrollTop -= (If.top - bf.top) / ef : bf.bottom > If.bottom && (ff.scrollTop += (bf.bottom - If.bottom) / ef)
        }(this.list, tf), tf
      }
      measureInfo() {
        let ff = this.dom.querySelector("[aria-selected]");
        if (!ff || !this.info) return null;
        let tf = this.dom.getBoundingClientRect(),
          If = this.info.getBoundingClientRect(),
          bf = ff.getBoundingClientRect(),
          ef = this.space;
        if (!ef) {
          let ff = this.dom.ownerDocument.documentElement;
          ef = {
            left: 0,
            top: 0,
            right: ff.clientWidth,
            bottom: ff.clientHeight
          }
        }
        return bf.top > Math.min(ef.bottom, tf.bottom) - 10 || bf.bottom < Math.max(ef.top, tf.top) + 10 ? null : this.view.state.facet(Tf).positionInfo(this.view, tf, bf, If, ef, this.dom)
      }
      placeInfo(ff) {
        this.info && (ff ? (ff.style && (this.info.style.cssText = ff.style), this.info.className = "cm-tooltip cm-completionInfo " + (ff.class || "")) : this.info.style.cssText = "top: -1e6px")
      }
      createListBox(ff, tf, If) {
        const bf = document.createElement("ul");
        bf.id = tf, bf.setAttribute("role", "listbox"), bf.setAttribute("aria-expanded", "true"), bf.setAttribute("aria-label", this.view.state.phrase("Completions")), bf.addEventListener("mousedown", (ff => {
          ff.target == bf && ff.preventDefault()
        }));
        let ef = null;
        for (let Lf = If.from; Lf < If.to; Lf++) {
          let {
            completion: nf,
            match: Ef
          } = ff[Lf], {
            section: af
          } = nf;
          if (af) {
            let ff = "string" == typeof af ? af : af.name;
            if (ff != ef && (Lf > If.from || 0 == If.from))
              if (ef = ff, "string" != typeof af && af.header) bf.appendChild(af.header(af));
              else {
                bf.appendChild(document.createElement("completion-section")).textContent = ff
              }
          }
          const df = bf.appendChild(document.createElement("li"));
          df.id = tf + "-" + Lf, df.setAttribute("role", "option");
          let sf = this.optionClass(nf);
          sf && (df.className = sf);
          for (let ff of this.optionContent) {
            let tf = ff(nf, this.view.state, this.view, Ef);
            tf && df.appendChild(tf)
          }
        }
        return If.from && bf.classList.add("cm-completionListIncompleteTop"), If.to < ff.length && bf.classList.add("cm-completionListIncompleteBottom"), bf
      }
      destroyInfo() {
        this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
      }
      destroy() {
        this.destroyInfo()
      }
    }

    function Qf(ff, tf) {
      return If => new Bf(If, ff, tf)
    }

    function Yf(ff) {
      return 100 * (ff.boost || 0) + (ff.apply ? 10 : 0) + (ff.info ? 5 : 0) + (ff.type ? 1 : 0)
    }
    class Af {
      constructor(ff, tf, If, bf, ef, Lf) {
        this.options = ff, this.attrs = tf, this.tooltip = If, this.timestamp = bf, this.selected = ef, this.disabled = Lf
      }
      setSelected(ff, tf) {
        return ff == this.selected || ff >= this.options.length ? this : new Af(this.options, Rf(tf, ff), this.tooltip, this.timestamp, ff, this.disabled)
      }
      static build(ff, tf, If, bf, ef, Lf) {
        if (bf && !Lf && ff.some((ff => ff.isPending))) return bf.setDisabled();
        let nf = function(ff, tf) {
          let If = [],
            bf = null,
            ef = null,
            Lf = ff => {
              If.push(ff);
              let {
                section: tf
              } = ff.completion;
              if (tf) {
                bf || (bf = []);
                let ff = "string" == typeof tf ? tf : tf.name;
                bf.some((tf => tf.name == ff)) || bf.push("string" == typeof tf ? {
                  name: ff
                } : tf)
              }
            },
            nf = tf.facet(Tf);
          for (let Df of ff)
            if (Df.hasResult()) {
              let ff = Df.result.getMatch;
              if (!1 === Df.result.filter)
                for (let tf of Df.result.options) Lf(new sf(tf, Df.source, ff ? ff(tf) : [], 1e9 - If.length));
              else {
                let If, bf = tf.sliceDoc(Df.from, Df.to),
                  Ef = nf.filterStrict ? new rf(bf) : new Jf(bf);
                for (let tf of Df.result.options)
                  if (If = Ef.match(tf.label)) {
                    let bf = tf.displayLabel ? ff ? ff(tf, If.matched) : [] : If.matched,
                      nf = If.score + (tf.boost || 0);
                    if (Lf(new sf(tf, Df.source, bf, nf)), "object" == typeof tf.section && "dynamic" === tf.section.rank) {
                      let {
                        name: ff
                      } = tf.section;
                      ef || (ef = Object.create(null)), ef[ff] = Math.max(nf, ef[ff] || -1e9)
                    }
                  }
              }
            } if (bf) {
            let ff = Object.create(null),
              tf = 0,
              Lf = (ff, tf) => ("dynamic" === ff.rank && "dynamic" === tf.rank ? ef[tf.name] - ef[ff.name] : 0) || ("number" == typeof ff.rank ? ff.rank : 1e9) - ("number" == typeof tf.rank ? tf.rank : 1e9) || (ff.name < tf.name ? -1 : 1);
            for (let If of bf.sort(Lf)) tf -= 1e5, ff[If.name] = tf;
            for (let bf of If) {
              let {
                section: tf
              } = bf.completion;
              tf && (bf.score += ff["string" == typeof tf ? tf : tf.name])
            }
          }
          let Ef = [],
            af = null,
            df = nf.compareCompletions;
          for (let sf of If.sort(((ff, tf) => tf.score - ff.score || df(ff.completion, tf.completion)))) {
            let ff = sf.completion;
            !af || af.label != ff.label || af.detail != ff.detail || null != af.type && null != ff.type && af.type != ff.type || af.apply != ff.apply || af.boost != ff.boost ? Ef.push(sf) : Yf(sf.completion) > Yf(af) && (Ef[Ef.length - 1] = sf), af = sf.completion
          }
          return Ef
        }(ff, tf);
        if (!nf.length) return bf && ff.some((ff => ff.isPending)) ? bf.setDisabled() : null;
        let Ef = tf.facet(Tf).selectOnOpen ? 0 : -1;
        if (bf && bf.selected != Ef && -1 != bf.selected) {
          let ff = bf.options[bf.selected].completion;
          for (let tf = 0; tf < nf.length; tf++)
            if (nf[tf].completion == ff) {
              Ef = tf;
              break
            }
        }
        return new Af(nf, Rf(If, Ef), {
          pos: ff.reduce(((ff, tf) => tf.hasResult() ? Math.min(ff, tf.from) : ff), 1e8),
          create: Zf,
          above: ef.aboveCursor
        }, bf ? bf.timestamp : Date.now(), Ef, !1)
      }
      map(ff) {
        return new Af(this.options, this.attrs, {
          ...this.tooltip,
          pos: ff.mapPos(this.tooltip.pos)
        }, this.timestamp, this.selected, this.disabled)
      }
      setDisabled() {
        return new Af(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
      }
    }
    class Sf {
      constructor(ff, tf, If) {
        this.active = ff, this.id = tf, this.open = If
      }
      static start() {
        return new Sf(Pf, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
      }
      update(ff) {
        let {
          state: tf
        } = ff, If = tf.facet(Tf), bf = (If.override || tf.languageDataAt("autocomplete", Df(tf)).map(Cf)).map((tf => (this.active.find((ff => ff.source == tf)) || new mf(tf, this.active.some((ff => 0 != ff.state)) ? 1 : 0)).update(ff, If)));
        bf.length == this.active.length && bf.every(((ff, tf) => ff == this.active[tf])) && (bf = this.active);
        let ef = this.open,
          Lf = ff.effects.some((ff => ff.is(vf)));
        ef && ff.docChanged && (ef = ef.map(ff.changes)), ff.selection || bf.some((tf => tf.hasResult() && ff.changes.touchesRange(tf.from, tf.to))) || ! function(ff, tf) {
          if (ff == tf) return !0;
          for (let If = 0, bf = 0;;) {
            for (; If < ff.length && !ff[If].hasResult();) If++;
            for (; bf < tf.length && !tf[bf].hasResult();) bf++;
            let ef = If == ff.length,
              Lf = bf == tf.length;
            if (ef || Lf) return ef == Lf;
            if (ff[If++].result != tf[bf++].result) return !1
          }
        }(bf, this.active) || Lf ? ef = Af.build(bf, tf, this.id, ef, If, Lf) : ef && ef.disabled && !bf.some((ff => ff.isPending)) && (ef = null), !ef && bf.every((ff => !ff.isPending)) && bf.some((ff => ff.hasResult())) && (bf = bf.map((ff => ff.hasResult() ? new mf(ff.source, 0) : ff)));
        for (let nf of ff.effects) nf.is(Kf) && (ef = ef && ef.setSelected(nf.value, this.id));
        return bf == this.active && ef == this.open ? this : new Sf(bf, this.id, ef)
      }
      get tooltip() {
        return this.open ? this.open.tooltip : null
      }
      get attrs() {
        return this.open ? this.open.attrs : this.active.length ? Vf : jf
      }
    }
    const Vf = {
        "aria-autocomplete": "list"
      },
      jf = {};

    function Rf(ff, tf) {
      let If = {
        "aria-autocomplete": "list",
        "aria-haspopup": "listbox",
        "aria-controls": ff
      };
      return tf > -1 && (If["aria-activedescendant"] = ff + "-" + tf), If
    }
    const Pf = [];

    function yf(ff, tf) {
      if (ff.isUserEvent("input.complete")) {
        let If = ff.annotation(uf);
        if (If && tf.activateOnCompletion(If)) return 12
      }
      let If = ff.isUserEvent("input.type");
      return If && tf.activateOnTyping ? 5 : If ? 1 : ff.isUserEvent("delete.backward") ? 2 : ff.selection ? 8 : ff.docChanged ? 16 : 0
    }
    class mf {
      constructor(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.source = ff, this.state = tf, this.explicit = If
      }
      hasResult() {
        return !1
      }
      get isPending() {
        return 1 == this.state
      }
      update(ff, tf) {
        let If = yf(ff, tf),
          bf = this;
        (8 & If || 16 & If && this.touches(ff)) && (bf = new mf(bf.source, 0)), 4 & If && 0 == bf.state && (bf = new mf(this.source, 1)), bf = bf.updateFor(ff, If);
        for (let ef of ff.effects)
          if (ef.is(wf)) bf = new mf(bf.source, 1, ef.value);
          else if (ef.is(Uf)) bf = new mf(bf.source, 0);
        else if (ef.is(vf))
          for (let ff of ef.value) ff.source == bf.source && (bf = ff);
        return bf
      }
      updateFor(ff, tf) {
        return this.map(ff.changes)
      }
      map(ff) {
        return this
      }
      touches(ff) {
        return ff.changes.touchesRange(Df(ff.state))
      }
    }
    class hf extends mf {
      constructor(ff, tf, If, bf, ef, Lf) {
        super(ff, 3, tf), this.limit = If, this.result = bf, this.from = ef, this.to = Lf
      }
      hasResult() {
        return !0
      }
      updateFor(ff, tf) {
        var If;
        if (!(3 & tf)) return this.map(ff.changes);
        let bf = this.result;
        bf.map && !ff.changes.empty && (bf = bf.map(bf, ff.changes));
        let ef = ff.changes.mapPos(this.from),
          Lf = ff.changes.mapPos(this.to, 1),
          Ef = Df(ff.state);
        if (Ef > Lf || !bf || 2 & tf && (Df(ff.startState) == this.from || Ef < this.limit)) return new mf(this.source, 4 & tf ? 1 : 0);
        let af = ff.changes.mapPos(this.limit);
        return function(ff, tf, If, bf) {
          if (!ff) return !1;
          let ef = tf.sliceDoc(If, bf);
          return "function" == typeof ff ? ff(ef, If, bf, tf) : zf(ff, !0).test(ef)
        }(bf.validFor, ff.state, ef, Lf) ? new hf(this.source, this.explicit, af, bf, ef, Lf) : bf.update && (bf = bf.update(bf, ef, Lf, new nf(ff.state, Ef, !1))) ? new hf(this.source, this.explicit, af, bf, bf.from, null !== (If = bf.to) && void 0 !== If ? If : Df(ff.state)) : new mf(this.source, 1, this.explicit)
      }
      map(ff) {
        if (ff.empty) return this;
        return (this.result.map ? this.result.map(this.result, ff) : this.result) ? new hf(this.source, this.explicit, ff.mapPos(this.limit), this.result, ff.mapPos(this.from), ff.mapPos(this.to, 1)) : new mf(this.source, 0)
      }
      touches(ff) {
        return ff.changes.touchesRange(this.from, this.to)
      }
    }
    const vf = bf.F.define({
        map: (ff, tf) => ff.map((ff => ff.map(tf)))
      }),
      Nf = bf.G.define({
        create: () => Sf.start(),
        update: (ff, tf) => ff.update(tf),
        provide: ff => [ef.bb.from(ff, (ff => ff.tooltip)), ef.f.contentAttributes.from(ff, (ff => ff.attrs))]
      });

    function Gf(ff, tf) {
      const If = tf.completion.apply || tf.completion.label;
      let bf = ff.state.field(Nf).active.find((ff => ff.source == tf.source));
      return bf instanceof hf && ("string" == typeof If ? ff.dispatch({
        ...Xf(ff.state, If, bf.from, bf.to),
        annotations: uf.of(tf.completion)
      }) : If(ff, tf.completion, bf.from, bf.to), !0)
    }
    const Zf = Qf(Nf, Gf);

    function xf(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
      return If => {
        let bf = If.state.field(Nf, !1);
        if (!bf || !bf.open || bf.open.disabled || Date.now() - bf.open.timestamp < If.state.facet(Tf).interactionDelay) return !1;
        let Lf, nf = 1;
        "page" == tf && (Lf = (0, ef.z)(If, bf.open.tooltip)) && (nf = Math.max(2, Math.floor(Lf.dom.offsetHeight / Lf.dom.querySelector("li").offsetHeight) - 1));
        let {
          length: Ef
        } = bf.open.options, af = bf.open.selected > -1 ? bf.open.selected + nf * (ff ? 1 : -1) : ff ? 0 : Ef - 1;
        return af < 0 ? af = "page" == tf ? 0 : Ef - 1 : af >= Ef && (af = "page" == tf ? Ef - 1 : 0), If.dispatch({
          effects: Kf.of(af)
        }), !0
      }
    }
    const Mf = ff => !!ff.state.field(Nf, !1) && (ff.dispatch({
      effects: wf.of(!0)
    }), !0);
    class Wf {
      constructor(ff, tf) {
        this.active = ff, this.context = tf, this.time = Date.now(), this.updates = [], this.done = void 0
      }
    }
    const qf = ef.k.fromClass(class {
        constructor(ff) {
          this.view = ff, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = !1, this.composing = 0;
          for (let tf of ff.state.field(Nf).active) tf.isPending && this.startQuery(tf)
        }
        update(ff) {
          let tf = ff.state.field(Nf),
            If = ff.state.facet(Tf);
          if (!ff.selectionSet && !ff.docChanged && ff.startState.field(Nf) == tf) return;
          let bf = ff.transactions.some((ff => {
            let tf = yf(ff, If);
            return 8 & tf || (ff.selection || ff.docChanged) && !(3 & tf)
          }));
          for (let Ef = 0; Ef < this.running.length; Ef++) {
            let tf = this.running[Ef];
            if (bf || tf.context.abortOnDocChange && ff.docChanged || tf.updates.length + ff.transactions.length > 50 && Date.now() - tf.time > 1e3) {
              for (let ff of tf.context.abortListeners) try {
                ff()
              } catch (nf) {
                (0, ef.Q)(this.view.state, nf)
              }
              tf.context.abortListeners = null, this.running.splice(Ef--, 1)
            } else tf.updates.push(...ff.transactions)
          }
          this.debounceUpdate > -1 && clearTimeout(this.debounceUpdate), ff.transactions.some((ff => ff.effects.some((ff => ff.is(wf))))) && (this.pendingStart = !0);
          let Lf = this.pendingStart ? 50 : If.activateOnTypingDelay;
          if (this.debounceUpdate = tf.active.some((ff => ff.isPending && !this.running.some((tf => tf.active.source == ff.source)))) ? setTimeout((() => this.startUpdate()), Lf) : -1, 0 != this.composing)
            for (let ef of ff.transactions) ef.isUserEvent("input.type") ? this.composing = 2 : 2 == this.composing && ef.selection && (this.composing = 3)
        }
        startUpdate() {
          this.debounceUpdate = -1, this.pendingStart = !1;
          let {
            state: ff
          } = this.view, tf = ff.field(Nf);
          for (let If of tf.active) If.isPending && !this.running.some((ff => ff.active.source == If.source)) && this.startQuery(If);
          this.running.length && tf.open && tf.open.disabled && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(Tf).updateSyncTime))
        }
        startQuery(ff) {
          let {
            state: tf
          } = this.view, If = Df(tf), bf = new nf(tf, If, ff.explicit, this.view), Lf = new Wf(ff, bf);
          this.running.push(Lf), Promise.resolve(ff.source(bf)).then((ff => {
            Lf.context.aborted || (Lf.done = ff || null, this.scheduleAccept())
          }), (ff => {
            this.view.dispatch({
              effects: Uf.of(null)
            }), (0, ef.Q)(this.view.state, ff)
          }))
        }
        scheduleAccept() {
          this.running.every((ff => void 0 !== ff.done)) ? this.accept() : this.debounceAccept < 0 && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(Tf).updateSyncTime))
        }
        accept() {
          var ff;
          this.debounceAccept > -1 && clearTimeout(this.debounceAccept), this.debounceAccept = -1;
          let tf = [],
            If = this.view.state.facet(Tf),
            bf = this.view.state.field(Nf);
          for (let ef = 0; ef < this.running.length; ef++) {
            let Lf = this.running[ef];
            if (void 0 === Lf.done) continue;
            if (this.running.splice(ef--, 1), Lf.done) {
              let bf = Df(Lf.updates.length ? Lf.updates[0].startState : this.view.state),
                ef = Math.min(bf, Lf.done.from + (Lf.active.explicit ? 0 : 1)),
                nf = new hf(Lf.active.source, Lf.active.explicit, ef, Lf.done, Lf.done.from, null !== (ff = Lf.done.to) && void 0 !== ff ? ff : bf);
              for (let ff of Lf.updates) nf = nf.update(ff, If);
              if (nf.hasResult()) {
                tf.push(nf);
                continue
              }
            }
            let nf = bf.active.find((ff => ff.source == Lf.active.source));
            if (nf && nf.isPending)
              if (null == Lf.done) {
                let ff = new mf(Lf.active.source, 0);
                for (let tf of Lf.updates) ff = ff.update(tf, If);
                ff.isPending || tf.push(ff)
              } else this.startQuery(nf)
          }(tf.length || bf.open && bf.open.disabled) && this.view.dispatch({
            effects: vf.of(tf)
          })
        }
      }, {
        eventHandlers: {
          blur(ff) {
            let tf = this.view.state.field(Nf, !1);
            if (tf && tf.tooltip && this.view.state.facet(Tf).closeOnBlur) {
              let If = tf.open && (0, ef.z)(this.view, tf.open.tooltip);
              If && If.dom.contains(ff.relatedTarget) || setTimeout((() => this.view.dispatch({
                effects: Uf.of(null)
              })), 10)
            }
          },
          compositionstart() {
            this.composing = 1
          },
          compositionend() {
            3 == this.composing && setTimeout((() => this.view.dispatch({
              effects: wf.of(!1)
            })), 20), this.composing = 0
          }
        }
      }),
      gf = "object" == typeof navigator && /Win/.test(navigator.platform),
      pf = bf.r.highest(ef.f.domEventHandlers({
        keydown(ff, tf) {
          let If = tf.state.field(Nf, !1);
          if (!If || !If.open || If.open.disabled || If.open.selected < 0 || ff.key.length > 1 || ff.ctrlKey && (!gf || !ff.altKey) || ff.metaKey) return !1;
          let bf = If.open.options[If.open.selected],
            ef = If.active.find((ff => ff.source == bf.source)),
            Lf = bf.completion.commitCharacters || ef.result.commitCharacters;
          return Lf && Lf.indexOf(ff.key) > -1 && Gf(tf, bf), !1
        }
      })),
      Ff = ef.f.baseTheme({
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
    class Hf {
      constructor(ff, tf, If, bf) {
        this.field = ff, this.line = tf, this.from = If, this.to = bf
      }
    }
    class ft {
      constructor(ff, tf, If) {
        this.field = ff, this.from = tf, this.to = If
      }
      map(ff) {
        let tf = ff.mapPos(this.from, -1, bf.q.TrackDel),
          If = ff.mapPos(this.to, 1, bf.q.TrackDel);
        return null == tf || null == If ? null : new ft(this.field, tf, If)
      }
    }
    class tt {
      constructor(ff, tf) {
        this.lines = ff, this.fieldPositions = tf
      }
      instantiate(ff, tf) {
        let If = [],
          bf = [tf],
          ef = ff.doc.lineAt(tf),
          nf = /^\s*/.exec(ef.text)[0];
        for (let af of this.lines) {
          if (If.length) {
            let If = nf,
              ef = /^\t*/.exec(af)[0].length;
            for (let tf = 0; tf < ef; tf++) If += ff.facet(Lf.db);
            bf.push(tf + If.length - ef), af = If + af.slice(ef)
          }
          If.push(af), tf += af.length + 1
        }
        let Ef = this.fieldPositions.map((ff => new ft(ff.field, bf[ff.line] + ff.from, bf[ff.line] + ff.to)));
        return {
          text: If,
          zD: Ef
        }
      }
      static parse(ff) {
        let tf, If = [],
          bf = [],
          ef = [];
        for (let Lf of ff.split(/\r\n?|\n/)) {
          for (; tf = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(Lf);) {
            let ff = tf[1] ? +tf[1] : null,
              nf = tf[2] || tf[3] || "",
              Ef = -1,
              af = nf.replace(/\\[{}]/g, (ff => ff[1]));
            for (let tf = 0; tf < If.length; tf++)(null != ff ? If[tf].seq == ff : af && If[tf].name == af) && (Ef = tf);
            if (Ef < 0) {
              let tf = 0;
              for (; tf < If.length && (null == ff || null != If[tf].seq && If[tf].seq < ff);) tf++;
              If.splice(tf, 0, {
                seq: ff,
                name: af
              }), Ef = tf;
              for (let ff of ef) ff.field >= Ef && ff.field++
            }
            for (let If of ef)
              if (If.line == bf.length && If.from > tf.index) {
                let ff = tf[2] ? 3 + (tf[1] || "").length : 2;
                If.from -= ff, If.to -= ff
              } ef.push(new Hf(Ef, bf.length, tf.index, tf.index + af.length)), Lf = Lf.slice(0, tf.index) + nf + Lf.slice(tf.index + tf[0].length)
          }
          Lf = Lf.replace(/\\([{}])/g, ((ff, tf, If) => {
            for (let Lf of ef) Lf.line == bf.length && Lf.from > If && (Lf.from--, Lf.to--);
            return tf
          })), bf.push(Lf)
        }
        return new tt(bf, ef)
      }
    }
    let It = ef.b.widget({
        widget: new class extends ef.n {
          toDOM() {
            let ff = document.createElement("span");
            return ff.className = "cm-snippetFieldPosition", ff
          }
          ignoreEvent() {
            return !1
          }
        }
      }),
      bt = ef.b.mark({
        class: "cm-snippetField"
      });
    class et {
      constructor(ff, tf) {
        this.zD = ff, this.active = tf, this.deco = ef.b.set(ff.map((ff => (ff.from == ff.to ? It : bt).range(ff.from, ff.to))), !0)
      }
      map(ff) {
        let tf = [];
        for (let If of this.zD) {
          let bf = If.map(ff);
          if (!bf) return null;
          tf.push(bf)
        }
        return new et(tf, this.active)
      }
      selectionInsideField(ff) {
        return ff.zD.every((ff => this.zD.some((tf => tf.field == this.active && tf.from <= ff.from && tf.to >= ff.to))))
      }
    }
    const Lt = bf.F.define({
        map: (ff, tf) => ff && ff.map(tf)
      }),
      nt = bf.F.define(),
      Et = bf.G.define({
        create: () => null,
        update(ff, tf) {
          for (let If of tf.effects) {
            if (If.is(Lt)) return If.value;
            if (If.is(nt) && ff) return new et(ff.zD, If.value)
          }
          return ff && tf.docChanged && (ff = ff.map(tf.changes)), ff && tf.selection && !ff.selectionInsideField(tf.selection) && (ff = null), ff
        },
        provide: ff => ef.f.nb.from(ff, (ff => ff ? ff.deco : ef.b.none))
      });

    function dt(ff, tf) {
      return bf.k.create(ff.filter((ff => ff.field == tf)).map((ff => bf.k.range(ff.from, ff.to))))
    }

    function ct(ff) {
      let tf = tt.parse(ff);
      return (ff, If, ef, Lf) => {
        let {
          text: nf,
          zD: Ef
        } = tf.instantiate(ff.state, ef), {
          main: af
        } = ff.state.selection, df = {
          changes: {
            from: ef,
            to: Lf == af.from ? af.to : Lf,
            insert: bf.J.of(nf)
          },
          scrollIntoView: !0,
          annotations: If ? [uf.of(If), bf.N.userEvent.of("input.complete")] : void 0
        };
        if (Ef.length && (df.selection = dt(Ef, 0)), Ef.some((ff => ff.field > 0))) {
          let tf = new et(Ef, 0),
            If = df.effects = [Lt.of(tf)];
          void 0 === ff.state.field(Et, !1) && If.push(bf.F.appendConfig.of([Et, ut, ot, Ff]))
        }
        ff.dispatch(ff.state.update(df))
      }
    }

    function st(ff) {
      return tf => {
        let {
          state: If,
          dispatch: bf
        } = tf, ef = If.field(Et, !1);
        if (!ef || ff < 0 && 0 == ef.active) return !1;
        let Lf = ef.active + ff,
          nf = ff > 0 && !ef.zD.some((tf => tf.field == Lf + ff));
        return bf(If.update({
          selection: dt(ef.zD, Lf),
          effects: Lt.of(nf ? null : new et(ef.zD, Lf)),
          scrollIntoView: !0
        })), !0
      }
    }
    const Dt = [{
        key: "Tab",
        run: st(1),
        shift: st(-1)
      }, {
        key: "Escape",
        run: ff => {
          let {
            state: tf,
            dispatch: If
          } = ff;
          return !!tf.field(Et, !1) && (If(tf.update({
            effects: Lt.of(null)
          })), !0)
        }
      }],
      zt = bf.p.define({
        combine: ff => ff.length ? ff[0] : Dt
      }),
      ut = bf.r.highest(ef.L.compute([zt], (ff => ff.facet(zt))));

    function Xt(ff, tf) {
      return {
        ...tf,
        apply: ct(ff)
      }
    }
    const ot = ef.f.domEventHandlers({
      mousedown(ff, tf) {
        let If, bf = tf.state.field(Et, !1);
        if (!bf || null == (If = tf.posAtCoords({
            x: ff.clientX,
            y: ff.clientY
          }))) return !1;
        let ef = bf.zD.find((ff => ff.from <= If && ff.to >= If));
        return !(!ef || ef.field == bf.active) && (tf.dispatch({
          selection: dt(bf.zD, ef.field),
          effects: Lt.of(bf.zD.some((ff => ff.field > ef.field)) ? new et(bf.zD, ef.field) : null),
          scrollIntoView: !0
        }), !0)
      }
    });
    const Ct = {
        brackets: ["(", "[", "{", "'", '"'],
        before: ")]}:;>",
        stringPrefixes: []
      },
      wt = bf.F.define({
        map(ff, tf) {
          let If = tf.mapPos(ff, -1, bf.q.TrackAfter);
          return null == If ? void 0 : If
        }
      }),
      Ut = new class extends bf.C {};
    Ut.startSide = 1, Ut.endSide = -1;
    const Jt = bf.G.define({
      create: () => bf.y.empty,
      update(ff, tf) {
        if (ff = ff.map(tf.changes), tf.selection) {
          let If = tf.state.doc.lineAt(tf.selection.main.head);
          ff = ff.update({
            filter: ff => ff >= If.from && ff <= If.to
          })
        }
        for (let If of tf.effects) If.is(wt) && (ff = ff.update({
          add: [Ut.range(If.value, If.value + 1)]
        }));
        return ff
      }
    });

    function rt() {
      return [lt, Jt]
    }
    const Tt = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";

    function Ot(ff) {
      for (let tf = 0; tf < 16; tf += 2)
        if (Tt.charCodeAt(tf) == ff) return Tt.charAt(tf + 1);
      return (0, bf.bb)(ff < 128 ? ff : ff + 1)
    }

    function kt(ff, tf) {
      return ff.languageDataAt("closeBrackets", tf)[0] || Ct
    }
    const Kt = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      lt = ef.f.inputHandler.of(((ff, tf, If, ef) => {
        if ((Kt ? ff.composing : ff.compositionStarted) || ff.state.readOnly) return !1;
        let Lf = ff.state.selection.main;
        if (ef.length > 2 || 2 == ef.length && 1 == (0, bf.Q)((0, bf.P)(ef, 0)) || tf != Lf.from || If != Lf.to) return !1;
        let nf = function(ff, tf) {
          let If = kt(ff, ff.selection.main.head),
            ef = If.brackets || Ct.brackets;
          for (let Lf of ef) {
            let nf = Ot((0, bf.P)(Lf, 0));
            if (tf == Lf) return nf == Lf ? Vt(ff, Lf, ef.indexOf(Lf + Lf + Lf) > -1, If) : At(ff, Lf, nf, If.before || Ct.before);
            if (tf == nf && Qt(ff, ff.selection.main.from)) return St(ff, Lf, nf)
          }
          return null
        }(ff.state, ef);
        return !!nf && (ff.dispatch(nf), !0)
      })),
      Bt = [{
        key: "Backspace",
        run: ff => {
          let {
            state: tf,
            dispatch: If
          } = ff;
          if (tf.readOnly) return !1;
          let ef = kt(tf, tf.selection.main.head).brackets || Ct.brackets,
            Lf = null,
            nf = tf.changeByRange((ff => {
              if (ff.empty) {
                let If = function(ff, tf) {
                  let If = ff.sliceString(tf - 2, tf);
                  return (0, bf.Q)((0, bf.P)(If, 0)) == If.length ? If : If.slice(1)
                }(tf.doc, ff.head);
                for (let Lf of ef)
                  if (Lf == If && Yt(tf.doc, ff.head) == Ot((0, bf.P)(Lf, 0))) return {
                    changes: {
                      from: ff.head - Lf.length,
                      to: ff.head + Lf.length
                    },
                    range: bf.k.cursor(ff.head - Lf.length)
                  }
              }
              return {
                range: Lf = ff
              }
            }));
          return Lf || If(tf.update(nf, {
            scrollIntoView: !0,
            userEvent: "delete.backward"
          })), !Lf
        }
      }];

    function Qt(ff, tf) {
      let If = !1;
      return ff.field(Jt).between(0, ff.doc.length, (ff => {
        ff == tf && (If = !0)
      })), If
    }

    function Yt(ff, tf) {
      let If = ff.sliceString(tf, tf + 2);
      return If.slice(0, (0, bf.Q)((0, bf.P)(If, 0)))
    }

    function At(ff, tf, If, ef) {
      let Lf = null,
        nf = ff.changeByRange((nf => {
          if (!nf.empty) return {
            changes: [{
              insert: tf,
              from: nf.from
            }, {
              insert: If,
              from: nf.to
            }],
            effects: wt.of(nf.to + tf.length),
            range: bf.k.range(nf.anchor + tf.length, nf.head + tf.length)
          };
          let Ef = Yt(ff.doc, nf.head);
          return !Ef || /\s/.test(Ef) || ef.indexOf(Ef) > -1 ? {
            changes: {
              insert: tf + If,
              from: nf.head
            },
            effects: wt.of(nf.head + tf.length),
            range: bf.k.cursor(nf.head + tf.length)
          } : {
            range: Lf = nf
          }
        }));
      return Lf ? null : ff.update(nf, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function St(ff, tf, If) {
      let ef = null,
        Lf = ff.changeByRange((tf => tf.empty && Yt(ff.doc, tf.head) == If ? {
          changes: {
            from: tf.head,
            to: tf.head + If.length,
            insert: If
          },
          range: bf.k.cursor(tf.head + If.length)
        } : ef = {
          range: tf
        }));
      return ef ? null : ff.update(Lf, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function Vt(ff, tf, If, ef) {
      let nf = ef.stringPrefixes || Ct.stringPrefixes,
        Ef = null,
        af = ff.changeByRange((ef => {
          if (!ef.empty) return {
            changes: [{
              insert: tf,
              from: ef.from
            }, {
              insert: tf,
              from: ef.to
            }],
            effects: wt.of(ef.to + tf.length),
            range: bf.k.range(ef.anchor + tf.length, ef.head + tf.length)
          };
          let af, df = ef.head,
            sf = Yt(ff.doc, df);
          if (sf == tf) {
            if (jt(ff, df)) return {
              changes: {
                insert: tf + tf,
                from: df
              },
              effects: wt.of(df + tf.length),
              range: bf.k.cursor(df + tf.length)
            };
            if (Qt(ff, df)) {
              let ef = If && ff.sliceDoc(df, df + 3 * tf.length) == tf + tf + tf ? tf + tf + tf : tf;
              return {
                changes: {
                  from: df,
                  to: df + ef.length,
                  insert: ef
                },
                range: bf.k.cursor(df + ef.length)
              }
            }
          } else {
            if (If && ff.sliceDoc(df - 2 * tf.length, df) == tf + tf && (af = Rt(ff, df - 2 * tf.length, nf)) > -1 && jt(ff, af)) return {
              changes: {
                insert: tf + tf + tf + tf,
                from: df
              },
              effects: wt.of(df + tf.length),
              range: bf.k.cursor(df + tf.length)
            };
            if (ff.charCategorizer(df)(sf) != bf.i.Word && Rt(ff, df, nf) > -1 && ! function(ff, tf, If, bf) {
                let ef = (0, Lf.mb)(ff).resolveInner(tf, -1),
                  nf = bf.reduce(((ff, tf) => Math.max(ff, tf.length)), 0);
                for (let Lf = 0; Lf < 5; Lf++) {
                  let Lf = ff.sliceDoc(ef.from, Math.min(ef.to, ef.from + If.length + nf)),
                    Ef = Lf.indexOf(If);
                  if (!Ef || Ef > -1 && bf.indexOf(Lf.slice(0, Ef)) > -1) {
                    let tf = ef.firstChild;
                    for (; tf && tf.from == ef.from && tf.to - tf.from > If.length + Ef;) {
                      if (ff.sliceDoc(tf.to - If.length, tf.to) == If) return !1;
                      tf = tf.firstChild
                    }
                    return !0
                  }
                  let af = ef.to == tf && ef.parent;
                  if (!af) break;
                  ef = af
                }
                return !1
              }(ff, df, tf, nf)) return {
              changes: {
                insert: tf + tf,
                from: df
              },
              effects: wt.of(df + tf.length),
              range: bf.k.cursor(df + tf.length)
            }
          }
          return {
            range: Ef = ef
          }
        }));
      return Ef ? null : ff.update(af, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function jt(ff, tf) {
      let If = (0, Lf.mb)(ff).resolveInner(tf + 1);
      return If.parent && If.from == tf
    }

    function Rt(ff, tf, If) {
      let ef = ff.charCategorizer(tf);
      if (ef(ff.sliceDoc(tf - 1, tf)) != bf.i.Word) return tf;
      for (let Lf of If) {
        let If = tf - Lf.length;
        if (ff.sliceDoc(If, tf) == Lf && ef(ff.sliceDoc(If - 1, If)) != bf.i.Word) return If
      }
      return -1
    }

    function Pt() {
      let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [pf, Nf, Tf.of(ff), qf, mt, Ff]
    }
    const yt = [{
        key: "Ctrl-Space",
        run: Mf
      }, {
        mac: "Alt-`",
        run: Mf
      }, {
        mac: "Alt-i",
        run: Mf
      }, {
        key: "Escape",
        run: ff => {
          let tf = ff.state.field(Nf, !1);
          return !(!tf || !tf.active.some((ff => 0 != ff.state))) && (ff.dispatch({
            effects: Uf.of(null)
          }), !0)
        }
      }, {
        key: "ArrowDown",
        run: xf(!0)
      }, {
        key: "ArrowUp",
        run: xf(!1)
      }, {
        key: "PageDown",
        run: xf(!0, "page")
      }, {
        key: "PageUp",
        run: xf(!1, "page")
      }, {
        key: "Enter",
        run: ff => {
          let tf = ff.state.field(Nf, !1);
          return !(ff.state.readOnly || !tf || !tf.open || tf.open.selected < 0 || tf.open.disabled || Date.now() - tf.open.timestamp < ff.state.facet(Tf).interactionDelay) && Gf(ff, tf.open.options[tf.open.selected])
        }
      }],
      mt = bf.r.highest(ef.L.computeN([Tf], (ff => ff.facet(Tf).defaultKeymap ? [yt] : [])))
  },
  53411: (ff, tf, If) => {
    If.d(tf, {
      e: () => df,
      i: () => zf,
      j: () => sf,
      m: () => Df
    });
    var bf = If(53258);
    class ef {
      constructor(ff, tf, If, bf) {
        this.origin = ff, this.changes = tf, this.effects = If, this.clientID = bf
      }
    }
    class Lf {
      constructor(ff, tf) {
        this.version = ff, this.unconfirmed = tf
      }
    }
    const nf = bf.p.define({
        combine(ff) {
          let tf = (0, bf.R)(ff, {
            startVersion: 0,
            clientID: null,
            sharedEffects: () => []
          }, {
            generatedID: ff => ff
          });
          return null == tf.clientID && (tf.clientID = ff.length && ff[0].generatedID || ""), tf
        }
      }),
      Ef = bf.c.define(),
      af = bf.G.define({
        create: ff => new Lf(ff.facet(nf).startVersion, []),
        update(ff, tf) {
          let If = tf.annotation(Ef);
          if (If) return If;
          let {
            sharedEffects: bf,
            clientID: af
          } = tf.startState.facet(nf), df = bf(tf);
          return df.length || !tf.changes.empty ? new Lf(ff.version, ff.unconfirmed.concat(new ef(tf, tf.changes, df, af))) : ff
        }
      });

    function df() {
      let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [af, nf.of(Object.assign({
        generatedID: Math.floor(1e9 * Math.random()).toString(36)
      }, ff))]
    }

    function sf(ff, tf) {
      let {
        version: If,
        unconfirmed: df
      } = ff.field(af), {
        clientID: sf
      } = ff.facet(nf);
      If += tf.length;
      let Df = [],
        zf = null,
        uf = 0;
      for (let ef of tf) {
        let ff = uf < df.length ? df[uf] : null;
        ff && ff.clientID == ef.clientID ? (zf && (zf = zf.map(ff.changes, !0)), Df = bf.F.mapEffects(Df, ef.changes), uf++) : (Df = bf.F.mapEffects(Df, ef.changes), ef.effects && (Df = Df.concat(ef.effects)), zf = zf ? zf.compose(ef.changes) : ef.changes)
      }
      if (uf && (df = df.slice(uf)), df.length && (zf && (df = df.map((ff => {
          let tf = ff.changes.map(zf);
          return zf = zf.map(ff.changes, !0), new ef(ff.origin, tf, bf.F.mapEffects(ff.effects, zf), sf)
        }))), Df.length)) {
        let ff = df.reduce(((ff, tf) => ff.compose(tf.changes)), bf.ChangeSet.empty(df[0].changes.length));
        Df = bf.F.mapEffects(Df, ff)
      }
      return zf ? ff.update({
        changes: zf,
        effects: Df,
        annotations: [bf.N.addToHistory.of(!1), bf.N.remote.of(!0), Ef.of(new Lf(If, df))],
        filter: !1
      }) : ff.update({
        annotations: [Ef.of(new Lf(If, df))]
      })
    }

    function Df(ff) {
      return ff.field(af).unconfirmed
    }

    function zf(ff) {
      return ff.field(af).version
    }
  },
  53297: (ff, tf, If) => {
    If.d(tf, {
      d: () => wt
    });
    var bf = If(53284);
    class ef {
      constructor(ff, tf, If, bf, ef, Lf, nf, Ef, af) {
        let df = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          sf = arguments.length > 10 ? arguments[10] : void 0;
        this.p = ff, this.stack = tf, this.state = If, this.reducePos = bf, this.pos = ef, this.score = Lf, this.buffer = nf, this.bufferBase = Ef, this.curContext = af, this.lookAhead = df, this.parent = sf
      }
      toString() {
        return `[${this.stack.filter(((ff,tf)=>tf%3==0)).concat(this.state)}]@${this.pos}${this.score?"!"+this.score:""}`
      }
      static start(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          bf = ff.parser.context;
        return new ef(ff, [], tf, If, If, 0, [], 0, bf ? new Lf(bf, bf.start) : null, 0, null)
      }
      get context() {
        return this.curContext ? this.curContext.context : null
      }
      pushState(ff, tf) {
        this.stack.push(this.state, tf, this.bufferBase + this.buffer.length), this.state = ff
      }
      reduce(ff) {
        var tf;
        let If = ff >> 19,
          bf = 65535 & ff,
          {
            parser: ef
          } = this.p,
          Lf = this.reducePos < this.pos - 25 && this.setLookAhead(this.pos),
          nf = ef.dynamicPrecedence(bf);
        if (nf && (this.score += nf), 0 == If) return this.pushState(ef.getGoto(this.state, bf, !0), this.reducePos), bf < ef.minRepeatTerm && this.storeNode(bf, this.reducePos, this.reducePos, Lf ? 8 : 4, !0), void this.reduceContext(bf, this.reducePos);
        let Ef = this.stack.length - 3 * (If - 1) - (262144 & ff ? 6 : 0),
          af = Ef ? this.stack[Ef - 2] : this.p.zD[0].from,
          df = this.reducePos - af;
        df >= 2e3 && !(null === (tf = this.p.parser.nodeSet.types[bf]) || void 0 === tf ? void 0 : tf.isAnonymous) && (af == this.p.lastBigReductionStart ? (this.p.bigReductionCount++, this.p.lastBigReductionSize = df) : this.p.lastBigReductionSize < df && (this.p.bigReductionCount = 1, this.p.lastBigReductionStart = af, this.p.lastBigReductionSize = df));
        let sf = Ef ? this.stack[Ef - 1] : 0,
          Df = this.bufferBase + this.buffer.length - sf;
        if (bf < ef.minRepeatTerm || 131072 & ff) {
          let ff = ef.stateFlag(this.state, 1) ? this.pos : this.reducePos;
          this.storeNode(bf, af, ff, Df + 4, !0)
        }
        if (262144 & ff) this.state = this.stack[Ef];
        else {
          let ff = this.stack[Ef - 3];
          this.state = ef.getGoto(ff, bf, !0)
        }
        for (; this.stack.length > Ef;) this.stack.pop();
        this.reduceContext(bf, af)
      }
      storeNode(ff, tf, If) {
        let bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
          ef = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (0 == ff && (!this.stack.length || this.stack[this.stack.length - 1] < this.buffer.length + this.bufferBase)) {
          let ff = this,
            bf = this.buffer.length;
          if (0 == bf && ff.parent && (bf = ff.bufferBase - ff.parent.bufferBase, ff = ff.parent), bf > 0 && 0 == ff.buffer[bf - 4] && ff.buffer[bf - 1] > -1) {
            if (tf == If) return;
            if (ff.buffer[bf - 2] >= tf) return void(ff.buffer[bf - 2] = If)
          }
        }
        if (ef && this.pos != If) {
          let ef = this.buffer.length;
          if (ef > 0 && (0 != this.buffer[ef - 4] || this.buffer[ef - 1] < 0)) {
            let ff = !1;
            for (let tf = ef; tf > 0 && this.buffer[tf - 2] > If; tf -= 4)
              if (this.buffer[tf - 1] >= 0) {
                ff = !0;
                break
              } if (ff)
              for (; ef > 0 && this.buffer[ef - 2] > If;) this.buffer[ef] = this.buffer[ef - 4], this.buffer[ef + 1] = this.buffer[ef - 3], this.buffer[ef + 2] = this.buffer[ef - 2], this.buffer[ef + 3] = this.buffer[ef - 1], ef -= 4, bf > 4 && (bf -= 4)
          }
          this.buffer[ef] = ff, this.buffer[ef + 1] = tf, this.buffer[ef + 2] = If, this.buffer[ef + 3] = bf
        } else this.buffer.push(ff, tf, If, bf)
      }
      shift(ff, tf, If, bf) {
        if (131072 & ff) this.pushState(65535 & ff, this.pos);
        else if (0 == (262144 & ff)) {
          let ef = ff,
            {
              parser: Lf
            } = this.p;
          this.pos = bf;
          let nf = Lf.stateFlag(ef, 1);
          !nf && (bf > If || tf <= Lf.maxNode) && (this.reducePos = bf), this.pushState(ef, nf ? If : Math.min(If, this.reducePos)), this.shiftContext(tf, If), tf <= Lf.maxNode && this.buffer.push(tf, If, bf, 4)
        } else this.pos = bf, this.shiftContext(tf, If), tf <= this.p.parser.maxNode && this.buffer.push(tf, If, bf, 4)
      }
      apply(ff, tf, If, bf) {
        65536 & ff ? this.reduce(ff) : this.shift(ff, tf, If, bf)
      }
      useNode(ff, tf) {
        let If = this.p.reused.length - 1;
        (If < 0 || this.p.reused[If] != ff) && (this.p.reused.push(ff), If++);
        let bf = this.pos;
        this.reducePos = this.pos = bf + ff.length, this.pushState(tf, bf), this.buffer.push(If, bf, this.reducePos, -1), this.curContext && this.updateContext(this.curContext.tracker.reuse(this.curContext.context, ff, this, this.p.stream.reset(this.pos - ff.length)))
      }
      split() {
        let ff = this,
          tf = ff.buffer.length;
        for (; tf > 0 && ff.buffer[tf - 2] > ff.reducePos;) tf -= 4;
        let If = ff.buffer.slice(tf),
          bf = ff.bufferBase + tf;
        for (; ff && bf == ff.bufferBase;) ff = ff.parent;
        return new ef(this.p, this.stack.slice(), this.state, this.reducePos, this.pos, this.score, If, bf, this.curContext, this.lookAhead, ff)
      }
      recoverByDelete(ff, tf) {
        let If = ff <= this.p.parser.maxNode;
        If && this.storeNode(ff, this.pos, tf, 4), this.storeNode(0, this.pos, tf, If ? 8 : 4), this.pos = this.reducePos = tf, this.score -= 190
      }
      canShift(ff) {
        for (let tf = new nf(this);;) {
          let If = this.p.parser.stateSlot(tf.state, 4) || this.p.parser.hasAction(tf.state, ff);
          if (0 == If) return !1;
          if (0 == (65536 & If)) return !0;
          tf.reduce(If)
        }
      }
      recoverByInsert(ff) {
        if (this.stack.length >= 300) return [];
        let tf = this.p.parser.nextStates(this.state);
        if (tf.length > 8 || this.stack.length >= 120) {
          let If = [];
          for (let bf, ef = 0; ef < tf.length; ef += 2)(bf = tf[ef + 1]) != this.state && this.p.parser.hasAction(bf, ff) && If.push(tf[ef], bf);
          if (this.stack.length < 120)
            for (let ff = 0; If.length < 8 && ff < tf.length; ff += 2) {
              let bf = tf[ff + 1];
              If.some(((ff, tf) => 1 & tf && ff == bf)) || If.push(tf[ff], bf)
            }
          tf = If
        }
        let If = [];
        for (let bf = 0; bf < tf.length && If.length < 4; bf += 2) {
          let ff = tf[bf + 1];
          if (ff == this.state) continue;
          let ef = this.split();
          ef.pushState(ff, this.pos), ef.storeNode(0, ef.pos, ef.pos, 4, !0), ef.shiftContext(tf[bf], this.pos), ef.reducePos = this.pos, ef.score -= 200, If.push(ef)
        }
        return If
      }
      forceReduce() {
        let {
          parser: ff
        } = this.p, tf = ff.stateSlot(this.state, 5);
        if (0 == (65536 & tf)) return !1;
        if (!ff.validAction(this.state, tf)) {
          let If = tf >> 19,
            bf = 65535 & tf,
            ef = this.stack.length - 3 * If;
          if (ef < 0 || ff.getGoto(this.stack[ef], bf, !1) < 0) {
            let ff = this.findForcedReduction();
            if (null == ff) return !1;
            tf = ff
          }
          this.storeNode(0, this.pos, this.pos, 4, !0), this.score -= 100
        }
        return this.reducePos = this.pos, this.reduce(tf), !0
      }
      findForcedReduction() {
        let {
          parser: ff
        } = this.p, tf = [], If = (bf, ef) => {
          if (!tf.includes(bf)) return tf.push(bf), ff.allActions(bf, (tf => {
            if (393216 & tf);
            else if (65536 & tf) {
              let If = (tf >> 19) - ef;
              if (If > 1) {
                let bf = 65535 & tf,
                  ef = this.stack.length - 3 * If;
                if (ef >= 0 && ff.getGoto(this.stack[ef], bf, !1) >= 0) return If << 19 | 65536 | bf
              }
            } else {
              let ff = If(tf, ef + 1);
              if (null != ff) return ff
            }
          }))
        };
        return If(this.state, 0)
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
          parser: ff
        } = this.p;
        return 65535 == ff.data[ff.stateSlot(this.state, 1)] && !ff.stateSlot(this.state, 4)
      }
      restart() {
        this.storeNode(0, this.pos, this.pos, 4, !0), this.state = this.stack[0], this.stack.length = 0
      }
      sameState(ff) {
        if (this.state != ff.state || this.stack.length != ff.stack.length) return !1;
        for (let tf = 0; tf < this.stack.length; tf += 3)
          if (this.stack[tf] != ff.stack[tf]) return !1;
        return !0
      }
      get parser() {
        return this.p.parser
      }
      dialectEnabled(ff) {
        return this.p.parser.dialect.flags[ff]
      }
      shiftContext(ff, tf) {
        this.curContext && this.updateContext(this.curContext.tracker.shift(this.curContext.context, ff, this, this.p.stream.reset(tf)))
      }
      reduceContext(ff, tf) {
        this.curContext && this.updateContext(this.curContext.tracker.reduce(this.curContext.context, ff, this, this.p.stream.reset(tf)))
      }
      emitContext() {
        let ff = this.buffer.length - 1;
        (ff < 0 || -3 != this.buffer[ff]) && this.buffer.push(this.curContext.hash, this.pos, this.pos, -3)
      }
      emitLookAhead() {
        let ff = this.buffer.length - 1;
        (ff < 0 || -4 != this.buffer[ff]) && this.buffer.push(this.lookAhead, this.pos, this.pos, -4)
      }
      updateContext(ff) {
        if (ff != this.curContext.context) {
          let tf = new Lf(this.curContext.tracker, ff);
          tf.hash != this.curContext.hash && this.emitContext(), this.curContext = tf
        }
      }
      setLookAhead(ff) {
        return !(ff <= this.lookAhead) && (this.emitLookAhead(), this.lookAhead = ff, !0)
      }
      close() {
        this.curContext && this.curContext.tracker.strict && this.emitContext(), this.lookAhead > 0 && this.emitLookAhead()
      }
    }
    class Lf {
      constructor(ff, tf) {
        this.tracker = ff, this.context = tf, this.hash = ff.strict ? ff.hash(tf) : 0
      }
    }
    class nf {
      constructor(ff) {
        this.start = ff, this.state = ff.state, this.stack = ff.stack, this.base = this.stack.length
      }
      reduce(ff) {
        let tf = 65535 & ff,
          If = ff >> 19;
        0 == If ? (this.stack == this.start.stack && (this.stack = this.stack.slice()), this.stack.push(this.state, 0, 0), this.base += 3) : this.base -= 3 * (If - 1);
        let bf = this.start.p.parser.getGoto(this.stack[this.base - 3], tf, !0);
        this.state = bf
      }
    }
    class Ef {
      constructor(ff, tf, If) {
        this.stack = ff, this.pos = tf, this.index = If, this.buffer = ff.buffer, 0 == this.index && this.maybeNext()
      }
      static create(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ff.bufferBase + ff.buffer.length;
        return new Ef(ff, tf, tf - ff.bufferBase)
      }
      maybeNext() {
        let ff = this.stack.parent;
        null != ff && (this.index = this.stack.bufferBase - ff.bufferBase, this.stack = ff, this.buffer = ff.buffer)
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
        return new Ef(this.stack, this.pos, this.index)
      }
    }

    function af(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uint16Array;
      if ("string" != typeof ff) return ff;
      let If = null;
      for (let bf = 0, ef = 0; bf < ff.length;) {
        let Lf = 0;
        for (;;) {
          let tf = ff.charCodeAt(bf++),
            If = !1;
          if (126 == tf) {
            Lf = 65535;
            break
          }
          tf >= 92 && tf--, tf >= 34 && tf--;
          let ef = tf - 32;
          if (ef >= 46 && (ef -= 46, If = !0), Lf += ef, If) break;
          Lf *= 46
        }
        If ? If[ef++] = Lf : If = new tf(Lf)
      }
      return If
    }
    class df {
      constructor() {
        this.start = -1, this.value = -1, this.end = -1, this.extended = -1, this.lookAhead = 0, this.mask = 0, this.context = 0
      }
    }
    const sf = new df;
    class Df {
      constructor(ff, tf) {
        this.input = ff, this.zD = tf, this.chunk = "", this.chunkOff = 0, this.chunk2 = "", this.chunk2Pos = 0, this.next = -1, this.token = sf, this.rangeIndex = 0, this.pos = this.chunkPos = tf[0].from, this.range = tf[0], this.end = tf[tf.length - 1].to, this.readNext()
      }
      resolveOffset(ff, tf) {
        let If = this.range,
          bf = this.rangeIndex,
          ef = this.pos + ff;
        for (; ef < If.from;) {
          if (!bf) return null;
          let ff = this.zD[--bf];
          ef -= If.from - ff.to, If = ff
        }
        for (; tf < 0 ? ef > If.to : ef >= If.to;) {
          if (bf == this.zD.length - 1) return null;
          let ff = this.zD[++bf];
          ef += ff.from - If.to, If = ff
        }
        return ef
      }
      clipPos(ff) {
        if (ff >= this.range.from && ff < this.range.to) return ff;
        for (let tf of this.zD)
          if (tf.to > ff) return Math.max(ff, tf.from);
        return this.end
      }
      peek(ff) {
        let tf, If, bf = this.chunkOff + ff;
        if (bf >= 0 && bf < this.chunk.length) tf = this.pos + ff, If = this.chunk.charCodeAt(bf);
        else {
          let bf = this.resolveOffset(ff, 1);
          if (null == bf) return -1;
          if (tf = bf, tf >= this.chunk2Pos && tf < this.chunk2Pos + this.chunk2.length) If = this.chunk2.charCodeAt(tf - this.chunk2Pos);
          else {
            let ff = this.rangeIndex,
              bf = this.range;
            for (; bf.to <= tf;) bf = this.zD[++ff];
            this.chunk2 = this.input.chunk(this.chunk2Pos = tf), tf + this.chunk2.length > bf.to && (this.chunk2 = this.chunk2.slice(0, bf.to - tf)), If = this.chunk2.charCodeAt(0)
          }
        }
        return tf >= this.token.lookAhead && (this.token.lookAhead = tf + 1), If
      }
      acceptToken(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          If = tf ? this.resolveOffset(tf, -1) : this.pos;
        if (null == If || If < this.token.start) throw new RangeError("Token end out of bounds");
        this.token.value = ff, this.token.end = If
      }
      acceptTokenTo(ff, tf) {
        this.token.value = ff, this.token.end = tf
      }
      getChunk() {
        if (this.pos >= this.chunk2Pos && this.pos < this.chunk2Pos + this.chunk2.length) {
          let {
            chunk: ff,
            chunkPos: tf
          } = this;
          this.chunk = this.chunk2, this.chunkPos = this.chunk2Pos, this.chunk2 = ff, this.chunk2Pos = tf, this.chunkOff = this.pos - this.chunkPos
        } else {
          this.chunk2 = this.chunk, this.chunk2Pos = this.chunkPos;
          let ff = this.input.chunk(this.pos),
            tf = this.pos + ff.length;
          this.chunk = tf > this.range.to ? ff.slice(0, this.range.to - this.pos) : ff, this.chunkPos = this.pos, this.chunkOff = 0
        }
      }
      readNext() {
        return this.chunkOff >= this.chunk.length && (this.getChunk(), this.chunkOff == this.chunk.length) ? this.next = -1 : this.next = this.chunk.charCodeAt(this.chunkOff)
      }
      advance() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        for (this.chunkOff += ff; this.pos + ff >= this.range.to;) {
          if (this.rangeIndex == this.zD.length - 1) return this.setDone();
          ff -= this.range.to - this.pos, this.range = this.zD[++this.rangeIndex], this.pos = this.range.from
        }
        return this.pos += ff, this.pos >= this.token.lookAhead && (this.token.lookAhead = this.pos + 1), this.readNext()
      }
      setDone() {
        return this.pos = this.chunkPos = this.end, this.range = this.zD[this.rangeIndex = this.zD.length - 1], this.chunk = "", this.next = -1
      }
      reset(ff, tf) {
        if (tf ? (this.token = tf, tf.start = ff, tf.lookAhead = ff + 1, tf.value = tf.extended = -1) : this.token = sf, this.pos != ff) {
          if (this.pos = ff, ff == this.end) return this.setDone(), this;
          for (; ff < this.range.from;) this.range = this.zD[--this.rangeIndex];
          for (; ff >= this.range.to;) this.range = this.zD[++this.rangeIndex];
          ff >= this.chunkPos && ff < this.chunkPos + this.chunk.length ? this.chunkOff = ff - this.chunkPos : (this.chunk = "", this.chunkOff = 0), this.readNext()
        }
        return this
      }
      read(ff, tf) {
        if (ff >= this.chunkPos && tf <= this.chunkPos + this.chunk.length) return this.chunk.slice(ff - this.chunkPos, tf - this.chunkPos);
        if (ff >= this.chunk2Pos && tf <= this.chunk2Pos + this.chunk2.length) return this.chunk2.slice(ff - this.chunk2Pos, tf - this.chunk2Pos);
        if (ff >= this.range.from && tf <= this.range.to) return this.input.read(ff, tf);
        let If = "";
        for (let bf of this.zD) {
          if (bf.from >= tf) break;
          bf.to > ff && (If += this.input.read(Math.max(bf.from, ff), Math.min(bf.to, tf)))
        }
        return If
      }
    }
    class zf {
      constructor(ff, tf) {
        this.data = ff, this.id = tf
      }
      token(ff, tf) {
        let {
          parser: If
        } = tf.p;
        of(this.data, ff, tf, this.id, If.data, If.tokenPrecTable)
      }
    }
    zf.prototype.contextual = zf.prototype.fallback = zf.prototype.extend = !1;
    class uf {
      constructor(ff, tf, If) {
        this.precTable = tf, this.elseToken = If, this.data = "string" == typeof ff ? af(ff) : ff
      }
      token(ff, tf) {
        let If = ff.pos,
          bf = 0;
        for (;;) {
          let If = ff.next < 0,
            ef = ff.resolveOffset(1, 1);
          if (of(this.data, ff, tf, 0, this.data, this.precTable), ff.token.value > -1) break;
          if (null == this.elseToken) return;
          if (If || bf++, null == ef) break;
          ff.reset(ef, ff.token)
        }
        bf && (ff.reset(If, ff.token), ff.acceptToken(this.elseToken, bf))
      }
    }
    uf.prototype.contextual = zf.prototype.fallback = zf.prototype.extend = !1;
    class Xf {
      constructor(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.token = ff, this.contextual = !!tf.contextual, this.fallback = !!tf.fallback, this.extend = !!tf.extend
      }
    }

    function of(ff, tf, If, bf, ef, Lf) {
      let nf = 0,
        Ef = 1 << bf,
        {
          dialect: af
        } = If.p.parser;
      ff: for (; 0 != (Ef & ff[nf]);) {
        let If = ff[nf + 1];
        for (let Df = nf + 3; Df < If; Df += 2)
          if ((ff[Df + 1] & Ef) > 0) {
            let If = ff[Df];
            if (af.allows(If) && (-1 == tf.token.value || tf.token.value == If || wf(If, tf.token.value, ef, Lf))) {
              tf.acceptToken(If);
              break
            }
          } let bf = tf.next,
          df = 0,
          sf = ff[nf + 2];
        if (!(tf.next < 0 && sf > df && 65535 == ff[If + 3 * sf - 3])) {
          for (; df < sf;) {
            let ef = df + sf >> 1,
              Lf = If + ef + (ef << 1),
              Ef = ff[Lf],
              af = ff[Lf + 1] || 65536;
            if (bf < Ef) sf = ef;
            else {
              if (!(bf >= af)) {
                nf = ff[Lf + 2], tf.advance();
                continue ff
              }
              df = ef + 1
            }
          }
          break
        }
        nf = ff[If + 3 * sf - 1]
      }
    }

    function Cf(ff, tf, If) {
      for (let bf, ef = tf; 65535 != (bf = ff[ef]); ef++)
        if (bf == If) return ef - tf;
      return -1
    }

    function wf(ff, tf, If, bf) {
      let ef = Cf(If, bf, tf);
      return ef < 0 || Cf(If, bf, ff) < ef
    }
    const Uf = "undefined" != typeof process && {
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
    let Jf = null;

    function rf(ff, tf, If) {
      let ef = ff.cursor(bf.f.IncludeAnonymous);
      for (ef.moveTo(tf);;)
        if (!(If < 0 ? ef.childBefore(tf) : ef.childAfter(tf)))
          for (;;) {
            if ((If < 0 ? ef.to < tf : ef.from > tf) && !ef.type.isError) return If < 0 ? Math.max(0, Math.min(ef.to - 1, tf - 25)) : Math.min(ff.length, Math.max(ef.from + 1, tf + 25));
            if (If < 0 ? ef.prevSibling() : ef.nextSibling()) break;
            if (!ef.parent()) return If < 0 ? 0 : ff.length
          }
    }
    class Tf {
      constructor(ff, tf) {
        this.fragments = ff, this.nodeSet = tf, this.i = 0, this.fragment = null, this.safeFrom = -1, this.safeTo = -1, this.trees = [], this.start = [], this.index = [], this.nextFragment()
      }
      nextFragment() {
        let ff = this.fragment = this.i == this.fragments.length ? null : this.fragments[this.i++];
        if (ff) {
          for (this.safeFrom = ff.openStart ? rf(ff.tree, ff.from + ff.offset, 1) - ff.offset : ff.from, this.safeTo = ff.openEnd ? rf(ff.tree, ff.to + ff.offset, -1) - ff.offset : ff.to; this.trees.length;) this.trees.pop(), this.start.pop(), this.index.pop();
          this.trees.push(ff.tree), this.start.push(-ff.offset), this.index.push(0), this.nextStart = this.safeFrom
        } else this.nextStart = 1e9
      }
      nodeAt(ff) {
        if (ff < this.nextStart) return null;
        for (; this.fragment && this.safeTo <= ff;) this.nextFragment();
        if (!this.fragment) return null;
        for (;;) {
          let tf = this.trees.length - 1;
          if (tf < 0) return this.nextFragment(), null;
          let If = this.trees[tf],
            ef = this.index[tf];
          if (ef == If.children.length) {
            this.trees.pop(), this.start.pop(), this.index.pop();
            continue
          }
          let Lf = If.children[ef],
            nf = this.start[tf] + If.positions[ef];
          if (nf > ff) return this.nextStart = nf, null;
          if (Lf instanceof bf.v) {
            if (nf == ff) {
              if (nf < this.safeFrom) return null;
              let ff = nf + Lf.length;
              if (ff <= this.safeTo) {
                let tf = Lf.prop(bf.j.lookAhead);
                if (!tf || ff + tf < this.fragment.to) return Lf
              }
            }
            this.index[tf]++, nf + Lf.length >= Math.max(this.safeFrom, ff) && (this.trees.push(Lf), this.start.push(nf), this.index.push(0))
          } else this.index[tf]++, this.nextStart = nf + Lf.length
        }
      }
    }
    class Of {
      constructor(ff, tf) {
        this.stream = tf, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = ff.tokenizers.map((ff => new df))
      }
      getActions(ff) {
        let tf = 0,
          If = null,
          {
            parser: bf
          } = ff.p,
          {
            tokenizers: ef
          } = bf,
          Lf = bf.stateSlot(ff.state, 3),
          nf = ff.curContext ? ff.curContext.hash : 0,
          Ef = 0;
        for (let af = 0; af < ef.length; af++) {
          if (0 == (1 << af & Lf)) continue;
          let bf = ef[af],
            df = this.tokens[af];
          if ((!If || bf.fallback) && ((bf.contextual || df.start != ff.pos || df.mask != Lf || df.context != nf) && (this.updateCachedToken(df, bf, ff), df.mask = Lf, df.context = nf), df.lookAhead > df.end + 25 && (Ef = Math.max(df.lookAhead, Ef)), 0 != df.value)) {
            let ef = tf;
            if (df.extended > -1 && (tf = this.addActions(ff, df.extended, df.end, tf)), tf = this.addActions(ff, df.value, df.end, tf), !bf.extend && (If = df, tf > ef)) break
          }
        }
        for (; this.actions.length > tf;) this.actions.pop();
        return Ef && ff.setLookAhead(Ef), If || ff.pos != this.stream.end || (If = new df, If.value = ff.p.parser.eofTerm, If.start = If.end = ff.pos, tf = this.addActions(ff, If.value, If.end, tf)), this.mainToken = If, this.actions
      }
      getMainToken(ff) {
        if (this.mainToken) return this.mainToken;
        let tf = new df,
          {
            pos: If,
            p: bf
          } = ff;
        return tf.start = If, tf.end = Math.min(If + 1, bf.stream.end), tf.value = If == bf.stream.end ? bf.parser.eofTerm : 0, tf
      }
      updateCachedToken(ff, tf, If) {
        let bf = this.stream.clipPos(If.pos);
        if (tf.token(this.stream.reset(bf, ff), If), ff.value > -1) {
          let {
            parser: tf
          } = If.p;
          for (let bf = 0; bf < tf.specialized.length; bf++)
            if (tf.specialized[bf] == ff.value) {
              let ef = tf.specializers[bf](this.stream.read(ff.start, ff.end), If);
              if (ef >= 0 && If.p.parser.dialect.allows(ef >> 1)) {
                0 == (1 & ef) ? ff.value = ef >> 1 : ff.extended = ef >> 1;
                break
              }
            }
        } else ff.value = 0, ff.end = this.stream.clipPos(bf + 1)
      }
      putAction(ff, tf, If, bf) {
        for (let ef = 0; ef < bf; ef += 3)
          if (this.actions[ef] == ff) return bf;
        return this.actions[bf++] = ff, this.actions[bf++] = tf, this.actions[bf++] = If, bf
      }
      addActions(ff, tf, If, bf) {
        let {
          state: ef
        } = ff, {
          parser: Lf
        } = ff.p, {
          data: nf
        } = Lf;
        for (let Ef = 0; Ef < 2; Ef++)
          for (let ff = Lf.stateSlot(ef, Ef ? 2 : 1);; ff += 3) {
            if (65535 == nf[ff]) {
              if (1 != nf[ff + 1]) {
                0 == bf && 2 == nf[ff + 1] && (bf = this.putAction(Yf(nf, ff + 2), tf, If, bf));
                break
              }
              ff = Yf(nf, ff + 2)
            }
            nf[ff] == tf && (bf = this.putAction(Yf(nf, ff + 1), tf, If, bf))
          }
        return bf
      }
    }
    class kf {
      constructor(ff, tf, If, bf) {
        this.parser = ff, this.input = tf, this.zD = bf, this.recovering = 0, this.nextStackID = 9812, this.minStackPos = 0, this.reused = [], this.stoppedAt = null, this.lastBigReductionStart = -1, this.lastBigReductionSize = 0, this.bigReductionCount = 0, this.stream = new Df(tf, bf), this.tokens = new Of(ff, this.stream), this.topTerm = ff.top[1];
        let {
          from: Lf
        } = bf[0];
        this.stacks = [ef.start(this, ff.top[0], Lf)], this.fragments = If.length && this.stream.end - Lf > 4 * ff.bufferLength ? new Tf(If, ff.nodeSet) : null
      }
      get parsedPos() {
        return this.minStackPos
      }
      advance() {
        let ff, tf, If = this.stacks,
          bf = this.minStackPos,
          ef = this.stacks = [];
        if (this.bigReductionCount > 300 && 1 == If.length) {
          let [ff] = If;
          for (; ff.forceReduce() && ff.stack.length && ff.stack[ff.stack.length - 2] >= this.lastBigReductionStart;);
          this.bigReductionCount = this.lastBigReductionSize = 0
        }
        for (let Lf = 0; Lf < If.length; Lf++) {
          let nf = If[Lf];
          for (;;) {
            if (this.tokens.mainToken = null, nf.pos > bf) ef.push(nf);
            else {
              if (this.advanceStack(nf, ef, If)) continue;
              {
                ff || (ff = [], tf = []), ff.push(nf);
                let If = this.tokens.getMainToken(nf);
                tf.push(If.value, If.end)
              }
            }
            break
          }
        }
        if (!ef.length) {
          let tf = ff && function(ff) {
            let tf = null;
            for (let If of ff) {
              let ff = If.p.stoppedAt;
              (If.pos == If.p.stream.end || null != ff && If.pos > ff) && If.p.parser.stateFlag(If.state, 2) && (!tf || tf.score < If.score) && (tf = If)
            }
            return tf
          }(ff);
          if (tf) return Uf && console.log("Finish with " + this.stackID(tf)), this.stackToTree(tf);
          if (this.parser.strict) throw Uf && ff && console.log("Stuck with token " + (this.tokens.mainToken ? this.parser.getName(this.tokens.mainToken.value) : "none")), new SyntaxError("No parse at " + bf);
          this.recovering || (this.recovering = 5)
        }
        if (this.recovering && ff) {
          let If = null != this.stoppedAt && ff[0].pos > this.stoppedAt ? ff[0] : this.runRecovery(ff, tf, ef);
          if (If) return Uf && console.log("Force-finish " + this.stackID(If)), this.stackToTree(If.forceAll())
        }
        if (this.recovering) {
          let ff = 1 == this.recovering ? 1 : 3 * this.recovering;
          if (ef.length > ff)
            for (ef.sort(((ff, tf) => tf.score - ff.score)); ef.length > ff;) ef.pop();
          ef.some((ff => ff.reducePos > bf)) && this.recovering--
        } else if (ef.length > 1) {
          ff: for (let ff = 0; ff < ef.length - 1; ff++) {
            let tf = ef[ff];
            for (let If = ff + 1; If < ef.length; If++) {
              let bf = ef[If];
              if (tf.sameState(bf) || tf.buffer.length > 500 && bf.buffer.length > 500) {
                if (!((tf.score - bf.score || tf.buffer.length - bf.buffer.length) > 0)) {
                  ef.splice(ff--, 1);
                  continue ff
                }
                ef.splice(If--, 1)
              }
            }
          }
          ef.length > 12 && (ef.sort(((ff, tf) => tf.score - ff.score)), ef.splice(12, ef.length - 12))
        }
        this.minStackPos = ef[0].pos;
        for (let Lf = 1; Lf < ef.length; Lf++) ef[Lf].pos < this.minStackPos && (this.minStackPos = ef[Lf].pos);
        return null
      }
      stopAt(ff) {
        if (null != this.stoppedAt && this.stoppedAt < ff) throw new RangeError("Can't move stoppedAt forward");
        this.stoppedAt = ff
      }
      advanceStack(ff, tf, If) {
        let ef = ff.pos,
          {
            parser: Lf
          } = this,
          nf = Uf ? this.stackID(ff) + " -> " : "";
        if (null != this.stoppedAt && ef > this.stoppedAt) return ff.forceReduce() ? ff : null;
        if (this.fragments) {
          let tf = ff.curContext && ff.curContext.tracker.strict,
            If = tf ? ff.curContext.hash : 0;
          for (let Ef = this.fragments.nodeAt(ef); Ef;) {
            let ef = this.parser.nodeSet.types[Ef.type.id] == Ef.type ? Lf.getGoto(ff.state, Ef.type.id) : -1;
            if (ef > -1 && Ef.length && (!tf || (Ef.prop(bf.j.contextHash) || 0) == If)) return ff.useNode(Ef, ef), Uf && console.log(nf + this.stackID(ff) + ` (via reuse of ${Lf.getName(Ef.type.id)})`), !0;
            if (!(Ef instanceof bf.v) || 0 == Ef.children.length || Ef.positions[0] > 0) break;
            let af = Ef.children[0];
            if (!(af instanceof bf.v && 0 == Ef.positions[0])) break;
            Ef = af
          }
        }
        let Ef = Lf.stateSlot(ff.state, 4);
        if (Ef > 0) return ff.reduce(Ef), Uf && console.log(nf + this.stackID(ff) + ` (via always-reduce ${Lf.getName(65535&Ef)})`), !0;
        if (ff.stack.length >= 8400)
          for (; ff.stack.length > 6e3 && ff.forceReduce(););
        let af = this.tokens.getActions(ff);
        for (let bf = 0; bf < af.length;) {
          let Ef = af[bf++],
            df = af[bf++],
            sf = af[bf++],
            Df = bf == af.length || !If,
            zf = Df ? ff : ff.split(),
            uf = this.tokens.mainToken;
          if (zf.apply(Ef, df, uf ? uf.start : zf.pos, sf), Uf && console.log(nf + this.stackID(zf) + ` (via ${0==(65536&Ef)?"shift":`reduce of ${Lf.getName(65535&Ef)}`} for ${Lf.getName(df)} @ ${ef}${zf==ff?"":", split"})`), Df) return !0;
          zf.pos > ef ? tf.push(zf) : If.push(zf)
        }
        return !1
      }
      advanceFully(ff, tf) {
        let If = ff.pos;
        for (;;) {
          if (!this.advanceStack(ff, null, null)) return !1;
          if (ff.pos > If) return Kf(ff, tf), !0
        }
      }
      runRecovery(ff, tf, If) {
        let bf = null,
          ef = !1;
        for (let Lf = 0; Lf < ff.length; Lf++) {
          let nf = ff[Lf],
            Ef = tf[Lf << 1],
            af = tf[1 + (Lf << 1)],
            df = Uf ? this.stackID(nf) + " -> " : "";
          if (nf.deadEnd) {
            if (ef) continue;
            if (ef = !0, nf.restart(), Uf && console.log(df + this.stackID(nf) + " (restarted)"), this.advanceFully(nf, If)) continue
          }
          let sf = nf.split(),
            Df = df;
          for (let ff = 0; ff < 10 && sf.forceReduce(); ff++) {
            if (Uf && console.log(Df + this.stackID(sf) + " (via force-reduce)"), this.advanceFully(sf, If)) break;
            Uf && (Df = this.stackID(sf) + " -> ")
          }
          for (let ff of nf.recoverByInsert(Ef)) Uf && console.log(df + this.stackID(ff) + " (via recover-insert)"), this.advanceFully(ff, If);
          this.stream.end > nf.pos ? (af == nf.pos && (af++, Ef = 0), nf.recoverByDelete(Ef, af), Uf && console.log(df + this.stackID(nf) + ` (via recover-delete ${this.parser.getName(Ef)})`), Kf(nf, If)) : (!bf || bf.score < sf.score) && (bf = sf)
        }
        return bf
      }
      stackToTree(ff) {
        return ff.close(), bf.v.build({
          buffer: Ef.create(ff),
          nodeSet: this.parser.nodeSet,
          topID: this.topTerm,
          maxBufferLength: this.parser.bufferLength,
          reused: this.reused,
          start: this.zD[0].from,
          length: ff.pos - this.zD[0].from,
          minRepeatType: this.parser.minRepeatTerm
        })
      }
      stackID(ff) {
        let tf = (Jf || (Jf = new WeakMap)).get(ff);
        return tf || Jf.set(ff, tf = String.fromCodePoint(this.nextStackID++)), tf + ff
      }
    }

    function Kf(ff, tf) {
      for (let If = 0; If < tf.length; If++) {
        let bf = tf[If];
        if (bf.pos == ff.pos && bf.sameState(ff)) return void(tf[If].score < ff.score && (tf[If] = ff))
      }
      tf.push(ff)
    }
    class lf {
      constructor(ff, tf, If) {
        this.source = ff, this.flags = tf, this.disabled = If
      }
      allows(ff) {
        return !this.disabled || 0 == this.disabled[ff]
      }
    }
    const Bf = ff => ff;
    class Qf extends bf.s {
      constructor(ff) {
        if (super(), this.wrappers = [], 14 != ff.version) throw new RangeError(`Parser version (${ff.version}) doesn't match runtime version (14)`);
        let tf = ff.nodeNames.split(" ");
        this.minRepeatTerm = tf.length;
        for (let bf = 0; bf < ff.repeatNodeCount; bf++) tf.push("");
        let If = Object.keys(ff.topRules).map((tf => ff.topRules[tf][1])),
          ef = [];
        for (let bf = 0; bf < tf.length; bf++) ef.push([]);

        function Lf(ff, tf, If) {
          ef[ff].push([tf, tf.deserialize(String(If))])
        }
        if (ff.nodeProps)
          for (let Ef of ff.nodeProps) {
            let ff = Ef[0];
            "string" == typeof ff && (ff = bf.j[ff]);
            for (let tf = 1; tf < Ef.length;) {
              let If = Ef[tf++];
              if (If >= 0) Lf(If, ff, Ef[tf++]);
              else {
                let bf = Ef[tf + -If];
                for (let ef = -If; ef > 0; ef--) Lf(Ef[tf++], ff, bf);
                tf++
              }
            }
          }
        this.nodeSet = new bf.l(tf.map(((tf, Lf) => bf.o.define({
          name: Lf >= this.minRepeatTerm ? void 0 : tf,
          id: Lf,
          props: ef[Lf],
          top: If.indexOf(Lf) > -1,
          error: 0 == Lf,
          skipped: ff.skippedNodes && ff.skippedNodes.indexOf(Lf) > -1
        })))), ff.propSources && (this.nodeSet = this.nodeSet.extend(...ff.propSources)), this.strict = !1, this.bufferLength = bf.b;
        let nf = af(ff.tokenData);
        this.context = ff.context, this.specializerSpecs = ff.specialized || [], this.specialized = new Uint16Array(this.specializerSpecs.length);
        for (let bf = 0; bf < this.specializerSpecs.length; bf++) this.specialized[bf] = this.specializerSpecs[bf].term;
        this.specializers = this.specializerSpecs.map(Af), this.states = af(ff.states, Uint32Array), this.data = af(ff.stateData), this.goto = af(ff.goto), this.maxTerm = ff.maxTerm, this.tokenizers = ff.tokenizers.map((ff => "number" == typeof ff ? new zf(nf, ff) : ff)), this.topRules = ff.topRules, this.dialects = ff.dialects || {}, this.dynamicPrecedences = ff.dynamicPrecedences || null, this.tokenPrecTable = ff.tokenPrec, this.termNames = ff.termNames || null, this.maxNode = this.nodeSet.types.length - 1, this.dialect = this.parseDialect(), this.top = this.topRules[Object.keys(this.topRules)[0]]
      }
      createParse(ff, tf, If) {
        let bf = new kf(this, ff, tf, If);
        for (let ef of this.wrappers) bf = ef(bf, ff, tf, If);
        return bf
      }
      getGoto(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          bf = this.goto;
        if (tf >= bf[0]) return -1;
        for (let ef = bf[tf + 1];;) {
          let tf = bf[ef++],
            Lf = 1 & tf,
            nf = bf[ef++];
          if (Lf && If) return nf;
          for (let If = ef + (tf >> 1); ef < If; ef++)
            if (bf[ef] == ff) return nf;
          if (Lf) return -1
        }
      }
      hasAction(ff, tf) {
        let If = this.data;
        for (let bf = 0; bf < 2; bf++)
          for (let ef, Lf = this.stateSlot(ff, bf ? 2 : 1);; Lf += 3) {
            if (65535 == (ef = If[Lf])) {
              if (1 != If[Lf + 1]) {
                if (2 == If[Lf + 1]) return Yf(If, Lf + 2);
                break
              }
              ef = If[Lf = Yf(If, Lf + 2)]
            }
            if (ef == tf || 0 == ef) return Yf(If, Lf + 1)
          }
        return 0
      }
      stateSlot(ff, tf) {
        return this.states[6 * ff + tf]
      }
      stateFlag(ff, tf) {
        return (this.stateSlot(ff, 0) & tf) > 0
      }
      validAction(ff, tf) {
        return !!this.allActions(ff, (ff => ff == tf || null))
      }
      allActions(ff, tf) {
        let If = this.stateSlot(ff, 4),
          bf = If ? tf(If) : void 0;
        for (let ef = this.stateSlot(ff, 1); null == bf; ef += 3) {
          if (65535 == this.data[ef]) {
            if (1 != this.data[ef + 1]) break;
            ef = Yf(this.data, ef + 2)
          }
          bf = tf(Yf(this.data, ef + 1))
        }
        return bf
      }
      nextStates(ff) {
        let tf = [];
        for (let If = this.stateSlot(ff, 1);; If += 3) {
          if (65535 == this.data[If]) {
            if (1 != this.data[If + 1]) break;
            If = Yf(this.data, If + 2)
          }
          if (0 == (1 & this.data[If + 2])) {
            let ff = this.data[If + 1];
            tf.some(((tf, If) => 1 & If && tf == ff)) || tf.push(this.data[If], ff)
          }
        }
        return tf
      }
      configure(ff) {
        let tf = Object.assign(Object.create(Qf.prototype), this);
        if (ff.props && (tf.nodeSet = this.nodeSet.extend(...ff.props)), ff.top) {
          let If = this.topRules[ff.top];
          if (!If) throw new RangeError(`Invalid top rule name ${ff.top}`);
          tf.top = If
        }
        return ff.tokenizers && (tf.tokenizers = this.tokenizers.map((tf => {
          let If = ff.tokenizers.find((ff => ff.from == tf));
          return If ? If.to : tf
        }))), ff.specializers && (tf.specializers = this.specializers.slice(), tf.specializerSpecs = this.specializerSpecs.map(((If, bf) => {
          let ef = ff.specializers.find((ff => ff.from == If.external));
          if (!ef) return If;
          let Lf = Object.assign(Object.assign({}, If), {
            external: ef.to
          });
          return tf.specializers[bf] = Af(Lf), Lf
        }))), ff.contextTracker && (tf.context = ff.contextTracker), ff.dialect && (tf.dialect = this.parseDialect(ff.dialect)), null != ff.strict && (tf.strict = ff.strict), ff.wrap && (tf.wrappers = tf.wrappers.concat(ff.wrap)), null != ff.bufferLength && (tf.bufferLength = ff.bufferLength), tf
      }
      hasWrappers() {
        return this.wrappers.length > 0
      }
      getName(ff) {
        return this.termNames ? this.termNames[ff] : String(ff <= this.maxNode && this.nodeSet.types[ff].name || ff)
      }
      get eofTerm() {
        return this.maxNode + 1
      }
      get topNode() {
        return this.nodeSet.types[this.top[1]]
      }
      dynamicPrecedence(ff) {
        let tf = this.dynamicPrecedences;
        return null == tf ? 0 : tf[ff] || 0
      }
      parseDialect(ff) {
        let tf = Object.keys(this.dialects),
          If = tf.map((() => !1));
        if (ff)
          for (let ef of ff.split(" ")) {
            let ff = tf.indexOf(ef);
            ff >= 0 && (If[ff] = !0)
          }
        let bf = null;
        for (let ef = 0; ef < tf.length; ef++)
          if (!If[ef])
            for (let ff, If = this.dialects[tf[ef]]; 65535 != (ff = this.data[If++]);)(bf || (bf = new Uint8Array(this.maxTerm + 1)))[ff] = 1;
        return new lf(ff, If, bf)
      }
      static deserialize(ff) {
        return new Qf(ff)
      }
    }

    function Yf(ff, tf) {
      return ff[tf] | ff[tf + 1] << 16
    }

    function Af(ff) {
      if (ff.external) {
        let tf = ff.extend ? 1 : 0;
        return (If, bf) => ff.external(If, bf) << 1 | tf
      }
      return ff.get
    }
    var Sf = If(53290);
    const Vf = [9, 10, 11, 12, 13, 32, 133, 160, 5760, 8192, 8193, 8194, 8195, 8196, 8197, 8198, 8199, 8200, 8201, 8202, 8232, 8233, 8239, 8287, 12288],
      jf = new class {
        constructor(ff) {
          this.start = ff.start, this.shift = ff.shift || Bf, this.reduce = ff.reduce || Bf, this.reuse = ff.reuse || Bf, this.hash = ff.hash || (() => 0), this.strict = !1 !== ff.strict
        }
      }({
        start: !1,
        shift: (ff, tf) => 5 == tf || 6 == tf || 320 == tf ? ff : 321 == tf,
        strict: !1
      }),
      Rf = new Xf(((ff, tf) => {
        let {
          next: If
        } = ff;
        (125 == If || -1 == If || tf.context) && ff.acceptToken(318)
      }), {
        contextual: !0,
        fallback: !0
      }),
      Pf = new Xf(((ff, tf) => {
        let If, {
          next: bf
        } = ff;
        Vf.indexOf(bf) > -1 || (47 != bf || 47 != (If = ff.peek(1)) && 42 != If) && (125 == bf || 59 == bf || -1 == bf || tf.context || ff.acceptToken(316))
      }), {
        contextual: !0
      }),
      yf = new Xf(((ff, tf) => {
        91 != ff.next || tf.context || ff.acceptToken(317)
      }), {
        contextual: !0
      }),
      mf = new Xf(((ff, tf) => {
        let {
          next: If
        } = ff;
        if (43 == If || 45 == If) {
          if (ff.advance(), If == ff.next) {
            ff.advance();
            let If = !tf.context && tf.canShift(1);
            ff.acceptToken(If ? 1 : 2)
          }
        } else 63 == If && 46 == ff.peek(1) && (ff.advance(), ff.advance(), (ff.next < 48 || ff.next > 57) && ff.acceptToken(3))
      }), {
        contextual: !0
      });

    function hf(ff, tf) {
      return ff >= 65 && ff <= 90 || ff >= 97 && ff <= 122 || 95 == ff || ff >= 192 || !tf && ff >= 48 && ff <= 57
    }
    const vf = new Xf(((ff, tf) => {
        if (60 != ff.next || !tf.dialectEnabled(0)) return;
        if (ff.advance(), 47 == ff.next) return;
        let If = 0;
        for (; Vf.indexOf(ff.next) > -1;) ff.advance(), If++;
        if (hf(ff.next, !0)) {
          for (ff.advance(), If++; hf(ff.next, !1);) ff.advance(), If++;
          for (; Vf.indexOf(ff.next) > -1;) ff.advance(), If++;
          if (44 == ff.next) return;
          for (let tf = 0;; tf++) {
            if (7 == tf) {
              if (!hf(ff.next, !0)) return;
              break
            }
            if (ff.next != "extends".charCodeAt(tf)) break;
            ff.advance(), If++
          }
        }
        ff.acceptToken(4, -If)
      })),
      Nf = (0, Sf.e)({
        "get set async static": Sf.l.modifier,
        "for while do if else switch try catch finally return throw break continue default case defer": Sf.l.controlKeyword,
        "in of await yield void typeof delete instanceof as satisfies": Sf.l.operatorKeyword,
        "let var const using function class extends": Sf.l.definitionKeyword,
        "import export from": Sf.l.moduleKeyword,
        "with debugger new": Sf.l.keyword,
        TemplateString: Sf.l.special(Sf.l.string),
        super: Sf.l.atom,
        BooleanLiteral: Sf.l.bool,
        this: Sf.l.self,
        null: Sf.l.null,
        Star: Sf.l.modifier,
        VariableName: Sf.l.variableName,
        "CallExpression/VariableName TaggedTemplateExpression/VariableName": Sf.l.function(Sf.l.variableName),
        VariableDefinition: Sf.l.definition(Sf.l.variableName),
        Label: Sf.l.labelName,
        PropertyName: Sf.l.propertyName,
        PrivatePropertyName: Sf.l.special(Sf.l.propertyName),
        "CallExpression/MemberExpression/PropertyName": Sf.l.function(Sf.l.propertyName),
        "FunctionDeclaration/VariableDefinition": Sf.l.function(Sf.l.definition(Sf.l.variableName)),
        "ClassDeclaration/VariableDefinition": Sf.l.definition(Sf.l.className),
        "NewExpression/VariableName": Sf.l.className,
        PropertyDefinition: Sf.l.definition(Sf.l.propertyName),
        PrivatePropertyDefinition: Sf.l.definition(Sf.l.special(Sf.l.propertyName)),
        UpdateOp: Sf.l.updateOperator,
        "LineComment Hashbang": Sf.l.lineComment,
        BlockComment: Sf.l.blockComment,
        Number: Sf.l.number,
        String: Sf.l.string,
        Escape: Sf.l.escape,
        ArithOp: Sf.l.arithmeticOperator,
        LogicOp: Sf.l.logicOperator,
        BitOp: Sf.l.bitwiseOperator,
        CompareOp: Sf.l.compareOperator,
        RegExp: Sf.l.regexp,
        Equals: Sf.l.definitionOperator,
        Arrow: Sf.l.function(Sf.l.punctuation),
        ": Spread": Sf.l.punctuation,
        "( )": Sf.l.paren,
        "[ ]": Sf.l.squareBracket,
        "{ }": Sf.l.brace,
        "InterpolationStart InterpolationEnd": Sf.l.special(Sf.l.brace),
        ".": Sf.l.derefOperator,
        ", ;": Sf.l.separator,
        "@": Sf.l.meta,
        TypeName: Sf.l.typeName,
        TypeDefinition: Sf.l.definition(Sf.l.typeName),
        "type enum interface implements namespace module declare": Sf.l.definitionKeyword,
        "abstract global Privacy readonly override": Sf.l.modifier,
        "is keyof unique infer asserts": Sf.l.operatorKeyword,
        JSXAttributeValue: Sf.l.attributeValue,
        JSXText: Sf.l.content,
        "JSXStartTag JSXStartCloseTag JSXSelfCloseEndTag JSXEndTag": Sf.l.angleBracket,
        "JSXIdentifier JSXNameSpacedName": Sf.l.tagName,
        "JSXAttribute/JSXIdentifier JSXAttribute/JSXNameSpacedName": Sf.l.attributeName,
        "JSXBuiltin/JSXIdentifier": Sf.l.standard(Sf.l.tagName)
      }),
      Gf = {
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
      Zf = {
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
      xf = {
        __proto__: null,
        "<": 193
      },
      Mf = Qf.deserialize({
        version: 14,
        states: "$F|Q%TQlOOO%[QlOOO'_QpOOP(lO`OOO*zQ!0MxO'#CiO+RO#tO'#CjO+aO&jO'#CjO+oO#@ItO'#DaO.QQlO'#DgO.bQlO'#DrO%[QlO'#DzO0fQlO'#ESOOQ!0Lf'#E['#E[O1PQ`O'#EXOOQO'#Ep'#EpOOQO'#Il'#IlO1XQ`O'#GsO1dQ`O'#EoO1iQ`O'#EoO3hQ!0MxO'#JrO6[Q!0MxO'#JsO6uQ`O'#F]O6zQ,UO'#FtOOQ!0Lf'#Ff'#FfO7VO7dO'#FfO9XQMhO'#F|O9`Q`O'#F{OOQ!0Lf'#Js'#JsOOQ!0Lb'#Jr'#JrO9eQ`O'#GwOOQ['#K_'#K_O9pQ`O'#IYO9uQ!0LrO'#IZOOQ['#J`'#J`OOQ['#I_'#I_Q`QlOOQ`QlOOO9}Q!L^O'#DvO:UQlO'#EOO:]QlO'#EQO9kQ`O'#GsO:dQMhO'#CoO:rQ`O'#EnO:}Q`O'#EyO;hQMhO'#FeO;xQ`O'#GsOOQO'#K`'#K`O;}Q`O'#K`O<]Q`O'#G{O<]Q`O'#G|O<]Q`O'#HOO9kQ`O'#HRO=SQ`O'#HUO>kQ`O'#CeO>{Q`O'#HcO?TQ`O'#HiO?TQ`O'#HkO`QlO'#HmO?TQ`O'#HoO?TQ`O'#HrO?YQ`O'#HxO?_Q!0LsO'#IOO%[QlO'#IQO?jQ!0LsO'#ISO?uQ!0LsO'#IUO9uQ!0LrO'#IWO@QQ!0MxO'#CiOASQpO'#DlQOQ`OOO%[QlO'#EQOAjQ`O'#ETO:dQMhO'#EnOAuQ`O'#EnOBQQ!bO'#FeOOQ['#Cg'#CgOOQ!0Lb'#Dq'#DqOOQ!0Lb'#Jv'#JvO%[QlO'#JvOOQO'#Jy'#JyOOQO'#Ih'#IhOCQQpO'#EgOOQ!0Lb'#Ef'#EfOOQ!0Lb'#J}'#J}OC|Q!0MSO'#EgODWQpO'#EWOOQO'#Jx'#JxODlQpO'#JyOEyQpO'#EWODWQpO'#EgPFWO&2DjO'#CbPOOO)CD})CD}OOOO'#I`'#I`OFcO#tO,59UOOQ!0Lh,59U,59UOOOO'#Ia'#IaOFqO&jO,59UOGPQ!L^O'#DcOOOO'#Ic'#IcOGWO#@ItO,59{OOQ!0Lf,59{,59{OGfQlO'#IdOGyQ`O'#JtOIxQ!fO'#JtO+}QlO'#JtOJPQ`O,5:ROJgQ`O'#EpOJtQ`O'#KTOKPQ`O'#KSOKPQ`O'#KSOKXQ`O,5;^OK^Q`O'#KROOQ!0Ln,5:^,5:^OKeQlO,5:^OMcQ!0MxO,5:fONSQ`O,5:nONmQ!0LrO'#KQONtQ`O'#KPO9eQ`O'#KPO! YQ`O'#KPO! bQ`O,5;]O! gQ`O'#KPO!#lQ!fO'#JsOOQ!0Lh'#Ci'#CiO%[QlO'#ESO!$[Q!fO,5:sOOQS'#Jz'#JzOOQO-E<j-E<jO9kQ`O,5=_O!$rQ`O,5=_O!$wQlO,5;ZO!&zQMhO'#EkO!(eQ`O,5;ZO!(jQlO'#DyO!(tQpO,5;dO!(|QpO,5;dO%[QlO,5;dOOQ['#FT'#FTOOQ['#FV'#FVO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eOOQ['#FZ'#FZO!)[QlO,5;tOOQ!0Lf,5;y,5;yOOQ!0Lf,5;z,5;zOOQ!0Lf,5;|,5;|O%[QlO'#IpO!+_Q!0LrO,5<iO%[QlO,5;eO!&zQMhO,5;eO!+|QMhO,5;eO!-nQMhO'#E^O%[QlO,5;wOOQ!0Lf,5;{,5;{O!-uQ,UO'#FjO!.rQ,UO'#KXO!.^Q,UO'#KXO!.yQ,UO'#KXOOQO'#KX'#KXO!/_Q,UO,5<SOOOW,5<`,5<`O!/pQlO'#FvOOOW'#Io'#IoO7VO7dO,5<QO!/wQ,UO'#FxOOQ!0Lf,5<Q,5<QO!0hQ$IUO'#CyOOQ!0Lh'#C}'#C}O!0{O#@ItO'#DRO!1iQMjO,5<eO!1pQ`O,5<hO!3YQ(CWO'#GXO!3jQ`O'#GYO!3oQ`O'#GYO!5_Q(CWO'#G^O!6dQpO'#GbOOQO'#Gn'#GnO!,TQMhO'#GmOOQO'#Gp'#GpO!,TQMhO'#GoO!7VQ$IUO'#JlOOQ!0Lh'#Jl'#JlO!7aQ`O'#JkO!7oQ`O'#JjO!7wQ`O'#CuOOQ!0Lh'#C{'#C{O!8YQ`O'#C}OOQ!0Lh'#DV'#DVOOQ!0Lh'#DX'#DXO!8_Q`O,5<eO1SQ`O'#DZO!,TQMhO'#GPO!,TQMhO'#GRO!8gQ`O'#GTO!8lQ`O'#GUO!3oQ`O'#G[O!,TQMhO'#GaO<]Q`O'#JkO!8qQ`O'#EqO!9`Q`O,5<gOOQ!0Lb'#Cr'#CrO!9hQ`O'#ErO!:bQpO'#EsOOQ!0Lb'#KR'#KRO!:iQ!0LrO'#KaO9uQ!0LrO,5=cO`QlO,5>tOOQ['#Jh'#JhOOQ[,5>u,5>uOOQ[-E<]-E<]O!<hQ!0MxO,5:bO!:]QpO,5:`O!?RQ!0MxO,5:jO%[QlO,5:jO!AiQ!0MxO,5:lOOQO,5@z,5@zO!BYQMhO,5=_O!BhQ!0LrO'#JiO9`Q`O'#JiO!ByQ!0LrO,59ZO!CUQpO,59ZO!C^QMhO,59ZO:dQMhO,59ZO!CiQ`O,5;ZO!CqQ`O'#HbO!DVQ`O'#KdO%[QlO,5;}O!:]QpO,5<PO!D_Q`O,5=zO!DdQ`O,5=zO!DiQ`O,5=zO!DwQ`O,5=zO9uQ!0LrO,5=zO<]Q`O,5=jOOQO'#Cy'#CyO!EOQpO,5=gO!EWQMhO,5=hO!EcQ`O,5=jO!EhQ!bO,5=mO!EpQ`O'#K`O?YQ`O'#HWO9kQ`O'#HYO!EuQ`O'#HYO:dQMhO'#H[O!EzQ`O'#H[OOQ[,5=p,5=pO!FPQ`O'#H]O!FbQ`O'#CoO!FgQ`O,59PO!FqQ`O,59PO!HvQlO,59POOQ[,59P,59PO!IWQ!0LrO,59PO%[QlO,59PO!KcQlO'#HeOOQ['#Hf'#HfOOQ['#Hg'#HgO`QlO,5=}O!KyQ`O,5=}O`QlO,5>TO`QlO,5>VO!LOQ`O,5>XO`QlO,5>ZO!LTQ`O,5>^O!LYQlO,5>dOOQ[,5>j,5>jO%[QlO,5>jO9uQ!0LrO,5>lOOQ[,5>n,5>nO#!dQ`O,5>nOOQ[,5>p,5>pO#!dQ`O,5>pOOQ[,5>r,5>rO##QQpO'#D_O%[QlO'#JvO##sQpO'#JvO##}QpO'#DmO#$`QpO'#DmO#&qQlO'#DmO#&xQ`O'#JuO#'QQ`O,5:WO#'VQ`O'#EtO#'eQ`O'#KUO#'mQ`O,5;_O#'rQpO'#DmO#(PQpO'#EVOOQ!0Lf,5:o,5:oO%[QlO,5:oO#(WQ`O,5:oO?YQ`O,5;YO!CUQpO,5;YO!C^QMhO,5;YO:dQMhO,5;YO#(`Q`O,5@bO#(eQ07dO,5:sOOQO-E<f-E<fO#)kQ!0MSO,5;RODWQpO,5:rO#)uQpO,5:rODWQpO,5;RO!ByQ!0LrO,5:rOOQ!0Lb'#Ej'#EjOOQO,5;R,5;RO%[QlO,5;RO#*SQ!0LrO,5;RO#*_Q!0LrO,5;RO!CUQpO,5:rOOQO,5;X,5;XO#*mQ!0LrO,5;RPOOO'#I^'#I^P#+RO&2DjO,58|POOO,58|,58|OOOO-E<^-E<^OOQ!0Lh1G.p1G.pOOOO-E<_-E<_OOOO,59},59}O#+^Q!bO,59}OOOO-E<a-E<aOOQ!0Lf1G/g1G/gO#+cQ!fO,5?OO+}QlO,5?OOOQO,5?U,5?UO#+mQlO'#IdOOQO-E<b-E<bO#+zQ`O,5@`O#,SQ!fO,5@`O#,ZQ`O,5@nOOQ!0Lf1G/m1G/mO%[QlO,5@oO#,cQ`O'#IjOOQO-E<h-E<hO#,ZQ`O,5@nOOQ!0Lb1G0x1G0xOOQ!0Ln1G/x1G/xOOQ!0Ln1G0Y1G0YO%[QlO,5@lO#,wQ!0LrO,5@lO#-YQ!0LrO,5@lO#-aQ`O,5@kO9eQ`O,5@kO#-iQ`O,5@kO#-wQ`O'#ImO#-aQ`O,5@kOOQ!0Lb1G0w1G0wO!(tQpO,5:uO!)PQpO,5:uOOQS,5:w,5:wO#.iQdO,5:wO#.qQMhO1G2yO9kQ`O1G2yOOQ!0Lf1G0u1G0uO#/PQ!0MxO1G0uO#0UQ!0MvO,5;VOOQ!0Lh'#GW'#GWO#0rQ!0MzO'#JlO!$wQlO1G0uO#2}Q!fO'#JwO%[QlO'#JwO#3XQ`O,5:eOOQ!0Lh'#D_'#D_OOQ!0Lf1G1O1G1OO%[QlO1G1OOOQ!0Lf1G1f1G1fO#3^Q`O1G1OO#5rQ!0MxO1G1PO#5yQ!0MxO1G1PO#8aQ!0MxO1G1PO#8hQ!0MxO1G1PO#;OQ!0MxO1G1PO#=fQ!0MxO1G1PO#=mQ!0MxO1G1PO#=tQ!0MxO1G1PO#@[Q!0MxO1G1PO#@cQ!0MxO1G1PO#BpQ?MtO'#CiO#DkQ?MtO1G1`O#DrQ?MtO'#JsO#EVQ!0MxO,5?[OOQ!0Lb-E<n-E<nO#GdQ!0MxO1G1PO#HaQ!0MzO1G1POOQ!0Lf1G1P1G1PO#IdQMjO'#J|O#InQ`O,5:xO#IsQ!0MxO1G1cO#JgQ,UO,5<WO#JoQ,UO,5<XO#JwQ,UO'#FoO#K`Q`O'#FnOOQO'#KY'#KYOOQO'#In'#InO#KeQ,UO1G1nOOQ!0Lf1G1n1G1nOOOW1G1y1G1yO#KvQ?MtO'#JrO#LQQ`O,5<bO!)[QlO,5<bOOOW-E<m-E<mOOQ!0Lf1G1l1G1lO#LVQpO'#KXOOQ!0Lf,5<d,5<dO#L_QpO,5<dO#LdQMhO'#DTOOOO'#Ib'#IbO#LkO#@ItO,59mOOQ!0Lh,59m,59mO%[QlO1G2PO!8lQ`O'#IrO#LvQ`O,5<zOOQ!0Lh,5<w,5<wO!,TQMhO'#IuO#MdQMjO,5=XO!,TQMhO'#IwO#NVQMjO,5=ZO!&zQMhO,5=]OOQO1G2S1G2SO#NaQ!dO'#CrO#NtQ(CWO'#ErO$ |QpO'#GbO$!dQ!dO,5<sO$!kQ`O'#K[O9eQ`O'#K[O$!yQ`O,5<uO$#aQ!dO'#C{O!,TQMhO,5<tO$#kQ`O'#GZO$$PQ`O,5<tO$$UQ!dO'#GWO$$cQ!dO'#K]O$$mQ`O'#K]O!&zQMhO'#K]O$$rQ`O,5<xO$$wQlO'#JvO$%RQpO'#GcO#$`QpO'#GcO$%dQ`O'#GgO!3oQ`O'#GkO$%iQ!0LrO'#ItO$%tQpO,5<|OOQ!0Lp,5<|,5<|O$%{QpO'#GcO$&YQpO'#GdO$&kQpO'#GdO$&pQMjO,5=XO$'QQMjO,5=ZOOQ!0Lh,5=^,5=^O!,TQMhO,5@VO!,TQMhO,5@VO$'bQ`O'#IyO$'vQ`O,5@UO$(OQ`O,59aOOQ!0Lh,59i,59iO$(TQ`O,5@VO$)TQ$IYO,59uOOQ!0Lh'#Jp'#JpO$)vQMjO,5<kO$*iQMjO,5<mO@zQ`O,5<oOOQ!0Lh,5<p,5<pO$*sQ`O,5<vO$*xQMjO,5<{O$+YQ`O'#KPO!$wQlO1G2RO$+_Q`O1G2RO9eQ`O'#KSO9eQ`O'#EtO%[QlO'#EtO9eQ`O'#I{O$+dQ!0LrO,5@{OOQ[1G2}1G2}OOQ[1G4`1G4`OOQ!0Lf1G/|1G/|OOQ!0Lf1G/z1G/zO$-fQ!0MxO1G0UOOQ[1G2y1G2yO!&zQMhO1G2yO%[QlO1G2yO#.tQ`O1G2yO$/jQMhO'#EkOOQ!0Lb,5@T,5@TO$/wQ!0LrO,5@TOOQ[1G.u1G.uO!ByQ!0LrO1G.uO!CUQpO1G.uO!C^QMhO1G.uO$0YQ`O1G0uO$0_Q`O'#CiO$0jQ`O'#KeO$0rQ`O,5=|O$0wQ`O'#KeO$0|Q`O'#KeO$1[Q`O'#JRO$1jQ`O,5AOO$1rQ!fO1G1iOOQ!0Lf1G1k1G1kO9kQ`O1G3fO@zQ`O1G3fO$1yQ`O1G3fO$2OQ`O1G3fO!DiQ`O1G3fO9uQ!0LrO1G3fOOQ[1G3f1G3fO!EcQ`O1G3UO!&zQMhO1G3RO$2TQ`O1G3ROOQ[1G3S1G3SO!&zQMhO1G3SO$2YQ`O1G3SO$2bQpO'#HQOOQ[1G3U1G3UO!6_QpO'#I}O!EhQ!bO1G3XOOQ[1G3X1G3XOOQ[,5=r,5=rO$2jQMhO,5=tO9kQ`O,5=tO$%dQ`O,5=vO9`Q`O,5=vO!CUQpO,5=vO!C^QMhO,5=vO:dQMhO,5=vO$2xQ`O'#KcO$3TQ`O,5=wOOQ[1G.k1G.kO$3YQ!0LrO1G.kO@zQ`O1G.kO$3eQ`O1G.kO9uQ!0LrO1G.kO$5mQ!fO,5AQO$5zQ`O,5AQO9eQ`O,5AQO$6VQlO,5>PO$6^Q`O,5>POOQ[1G3i1G3iO`QlO1G3iOOQ[1G3o1G3oOOQ[1G3q1G3qO?TQ`O1G3sO$6cQlO1G3uO$:gQlO'#HtOOQ[1G3x1G3xO$:tQ`O'#HzO?YQ`O'#H|OOQ[1G4O1G4OO$:|QlO1G4OO9uQ!0LrO1G4UOOQ[1G4W1G4WOOQ!0Lb'#G_'#G_O9uQ!0LrO1G4YO9uQ!0LrO1G4[O$?TQ`O,5@bO!)[QlO,5;`O9eQ`O,5;`O?YQ`O,5:XO!)[QlO,5:XO!CUQpO,5:XO$?YQ?MtO,5:XOOQO,5;`,5;`O$?dQpO'#IeO$?zQ`O,5@aOOQ!0Lf1G/r1G/rO$@SQpO'#IkO$@^Q`O,5@pOOQ!0Lb1G0y1G0yO#$`QpO,5:XOOQO'#Ig'#IgO$@fQpO,5:qOOQ!0Ln,5:q,5:qO#(ZQ`O1G0ZOOQ!0Lf1G0Z1G0ZO%[QlO1G0ZOOQ!0Lf1G0t1G0tO?YQ`O1G0tO!CUQpO1G0tO!C^QMhO1G0tOOQ!0Lb1G5|1G5|O!ByQ!0LrO1G0^OOQO1G0m1G0mO%[QlO1G0mO$@mQ!0LrO1G0mO$@xQ!0LrO1G0mO!CUQpO1G0^ODWQpO1G0^O$AWQ!0LrO1G0mOOQO1G0^1G0^O$AlQ!0MxO1G0mPOOO-E<[-E<[POOO1G.h1G.hOOOO1G/i1G/iO$AvQ!bO,5<iO$BOQ!fO1G4jOOQO1G4p1G4pO%[QlO,5?OO$BYQ`O1G5zO$BbQ`O1G6YO$BjQ!fO1G6ZO9eQ`O,5?UO$BtQ!0MxO1G6WO%[QlO1G6WO$CUQ!0LrO1G6WO$CgQ`O1G6VO$CgQ`O1G6VO9eQ`O1G6VO$CoQ`O,5?XO9eQ`O,5?XOOQO,5?X,5?XO$DTQ`O,5?XO$+YQ`O,5?XOOQO-E<k-E<kOOQS1G0a1G0aOOQS1G0c1G0cO#.lQ`O1G0cOOQ[7+(e7+(eO!&zQMhO7+(eO%[QlO7+(eO$DcQ`O7+(eO$DnQMhO7+(eO$D|Q!0MzO,5=XO$GXQ!0MzO,5=ZO$IdQ!0MzO,5=XO$KuQ!0MzO,5=ZO$NWQ!0MzO,59uO%!]Q!0MzO,5<kO%$hQ!0MzO,5<mO%&sQ!0MzO,5<{OOQ!0Lf7+&a7+&aO%)UQ!0MxO7+&aO%)xQlO'#IfO%*VQ`O,5@cO%*_Q!fO,5@cOOQ!0Lf1G0P1G0PO%*iQ`O7+&jOOQ!0Lf7+&j7+&jO%*nQ?MtO,5:fO%[QlO7+&zO%*xQ?MtO,5:bO%+VQ?MtO,5:jO%+aQ?MtO,5:lO%+kQMhO'#IiO%+uQ`O,5@hOOQ!0Lh1G0d1G0dOOQO1G1r1G1rOOQO1G1s1G1sO%+}Q!jO,5<ZO!)[QlO,5<YOOQO-E<l-E<lOOQ!0Lf7+'Y7+'YOOOW7+'e7+'eOOOW1G1|1G1|O%,YQ`O1G1|OOQ!0Lf1G2O1G2OOOOO,59o,59oO%,_Q!dO,59oOOOO-E<`-E<`OOQ!0Lh1G/X1G/XO%,fQ!0MxO7+'kOOQ!0Lh,5?^,5?^O%-YQMhO1G2fP%-aQ`O'#IrPOQ!0Lh-E<p-E<pO%-}QMjO,5?aOOQ!0Lh-E<s-E<sO%.pQMjO,5?cOOQ!0Lh-E<u-E<uO%.zQ!dO1G2wO%/RQ!dO'#CrO%/iQMhO'#KSO$$wQlO'#JvOOQ!0Lh1G2_1G2_O%/sQ`O'#IqO%0[Q`O,5@vO%0[Q`O,5@vO%0dQ`O,5@vO%0oQ`O,5@vOOQO1G2a1G2aO%0}QMjO1G2`O$+YQ`O'#K[O!,TQMhO1G2`O%1_Q(CWO'#IsO%1lQ`O,5@wO!&zQMhO,5@wO%1tQ!dO,5@wOOQ!0Lh1G2d1G2dO%4UQ!fO'#CiO%4`Q`O,5=POOQ!0Lb,5<},5<}O%4hQpO,5<}OOQ!0Lb,5=O,5=OOCwQ`O,5<}O%4sQpO,5<}OOQ!0Lb,5=R,5=RO$+YQ`O,5=VOOQO,5?`,5?`OOQO-E<r-E<rOOQ!0Lp1G2h1G2hO#$`QpO,5<}O$$wQlO,5=PO%5RQ`O,5=OO%5^QpO,5=OO!,TQMhO'#IuO%6WQMjO1G2sO!,TQMhO'#IwO%6yQMjO1G2uO%7TQMjO1G5qO%7_QMjO1G5qOOQO,5?e,5?eOOQO-E<w-E<wOOQO1G.{1G.{O!,TQMhO1G5qO!,TQMhO1G5qO!:]QpO,59wO%[QlO,59wOOQ!0Lh,5<j,5<jO%7lQ`O1G2ZO!,TQMhO1G2bO%7qQ!0MxO7+'mOOQ!0Lf7+'m7+'mO!$wQlO7+'mO%8eQ`O,5;`OOQ!0Lb,5?g,5?gOOQ!0Lb-E<y-E<yO%8jQ!dO'#K^O#(ZQ`O7+(eO4UQ!fO7+(eO$DfQ`O7+(eO%8tQ!0MvO'#CiO%9XQ!0MvO,5=SO%9lQ`O,5=SO%9tQ`O,5=SOOQ!0Lb1G5o1G5oOOQ[7+$a7+$aO!ByQ!0LrO7+$aO!CUQpO7+$aO!$wQlO7+&aO%9yQ`O'#JQO%:bQ`O,5APOOQO1G3h1G3hO9kQ`O,5APO%:bQ`O,5APO%:jQ`O,5APOOQO,5?m,5?mOOQO-E=P-E=POOQ!0Lf7+'T7+'TO%:oQ`O7+)QO9uQ!0LrO7+)QO9kQ`O7+)QO@zQ`O7+)QO%:tQ`O7+)QOOQ[7+)Q7+)QOOQ[7+(p7+(pO%:yQ!0MvO7+(mO!&zQMhO7+(mO!E^Q`O7+(nOOQ[7+(n7+(nO!&zQMhO7+(nO%;TQ`O'#KbO%;`Q`O,5=lOOQO,5?i,5?iOOQO-E<{-E<{OOQ[7+(s7+(sO%<rQpO'#HZOOQ[1G3`1G3`O!&zQMhO1G3`O%[QlO1G3`O%<yQ`O1G3`O%=UQMhO1G3`O9uQ!0LrO1G3bO$%dQ`O1G3bO9`Q`O1G3bO!CUQpO1G3bO!C^QMhO1G3bO%=dQ`O'#JPO%=xQ`O,5@}O%>QQpO,5@}OOQ!0Lb1G3c1G3cOOQ[7+$V7+$VO@zQ`O7+$VO9uQ!0LrO7+$VO%>]Q`O7+$VO%[QlO1G6lO%[QlO1G6mO%>bQ!0LrO1G6lO%>lQlO1G3kO%>sQ`O1G3kO%>xQlO1G3kOOQ[7+)T7+)TO9uQ!0LrO7+)_O`QlO7+)aOOQ['#Kh'#KhOOQ['#JS'#JSO%?PQlO,5>`OOQ[,5>`,5>`O%[QlO'#HuO%?^Q`O'#HwOOQ[,5>f,5>fO9eQ`O,5>fOOQ[,5>h,5>hOOQ[7+)j7+)jOOQ[7+)p7+)pOOQ[7+)t7+)tOOQ[7+)v7+)vO%?cQpO1G5|O%?}Q?MtO1G0zO%@XQ`O1G0zOOQO1G/s1G/sO%@dQ?MtO1G/sO?YQ`O1G/sO!)[QlO'#DmOOQO,5?P,5?POOQO-E<c-E<cOOQO,5?V,5?VOOQO-E<i-E<iO!CUQpO1G/sOOQO-E<e-E<eOOQ!0Ln1G0]1G0]OOQ!0Lf7+%u7+%uO#(ZQ`O7+%uOOQ!0Lf7+&`7+&`O?YQ`O7+&`O!CUQpO7+&`OOQO7+%x7+%xO$AlQ!0MxO7+&XOOQO7+&X7+&XO%[QlO7+&XO%@nQ!0LrO7+&XO!ByQ!0LrO7+%xO!CUQpO7+%xO%@yQ!0LrO7+&XO%AXQ!0MxO7++rO%[QlO7++rO%AiQ`O7++qO%AiQ`O7++qOOQO1G4s1G4sO9eQ`O1G4sO%AqQ`O1G4sOOQS7+%}7+%}O#(ZQ`O<<LPO4UQ!fO<<LPO%BPQ`O<<LPOOQ[<<LP<<LPO!&zQMhO<<LPO%[QlO<<LPO%BXQ`O<<LPO%BdQ!0MzO,5?aO%DoQ!0MzO,5?cO%FzQ!0MzO1G2`O%I]Q!0MzO1G2sO%KhQ!0MzO1G2uO%MsQ!fO,5?QO%[QlO,5?QOOQO-E<d-E<dO%M}Q`O1G5}OOQ!0Lf<<JU<<JUO%NVQ?MtO1G0uO&!^Q?MtO1G1PO&!eQ?MtO1G1PO&$fQ?MtO1G1PO&$mQ?MtO1G1PO&&nQ?MtO1G1PO&(oQ?MtO1G1PO&(vQ?MtO1G1PO&(}Q?MtO1G1PO&+OQ?MtO1G1PO&+VQ?MtO1G1PO&+^Q!0MxO<<JfO&-UQ?MtO1G1PO&.RQ?MvO1G1PO&/UQ?MvO'#JlO&1[Q?MtO1G1cO&1iQ?MtO1G0UO&1sQMjO,5?TOOQO-E<g-E<gO!)[QlO'#FqOOQO'#KZ'#KZOOQO1G1u1G1uO&1}Q`O1G1tO&2SQ?MtO,5?[OOOW7+'h7+'hOOOO1G/Z1G/ZO&2^Q!dO1G4xOOQ!0Lh7+(Q7+(QP!&zQMhO,5?^O!,TQMhO7+(cO&2eQ`O,5?]O9eQ`O,5?]O$+YQ`O,5?]OOQO-E<o-E<oO&2sQ`O1G6bO&2sQ`O1G6bO&2{Q`O1G6bO&3WQMjO7+'zO&3hQ!dO,5?_O&3rQ`O,5?_O!&zQMhO,5?_OOQO-E<q-E<qO&3wQ!dO1G6cO&4RQ`O1G6cO&4ZQ`O1G2kO!&zQMhO1G2kOOQ!0Lb1G2i1G2iOOQ!0Lb1G2j1G2jO%4hQpO1G2iO!CUQpO1G2iOCwQ`O1G2iOOQ!0Lb1G2q1G2qO&4`QpO1G2iO&4nQ`O1G2kO$+YQ`O1G2jOCwQ`O1G2jO$$wQlO1G2kO&4vQ`O1G2jO&5jQMjO,5?aOOQ!0Lh-E<t-E<tO&6]QMjO,5?cOOQ!0Lh-E<v-E<vO!,TQMhO7++]O&6gQMjO7++]O&6qQMjO7++]OOQ!0Lh1G/c1G/cO&7OQ`O1G/cOOQ!0Lh7+'u7+'uO&7TQMjO7+'|O&7eQ!0MxO<<KXOOQ!0Lf<<KX<<KXO&8XQ`O1G0zO!&zQMhO'#IzO&8^Q`O,5@xO&:`Q!fO<<LPO!&zQMhO1G2nO&:gQ!0LrO1G2nOOQ[<<G{<<G{O!ByQ!0LrO<<G{O&:xQ!0MxO<<I{OOQ!0Lf<<I{<<I{OOQO,5?l,5?lO&;lQ`O,5?lO&;qQ`O,5?lOOQO-E=O-E=OO&<PQ`O1G6kO&<PQ`O1G6kO9kQ`O1G6kO@zQ`O<<LlOOQ[<<Ll<<LlO&<XQ`O<<LlO9uQ!0LrO<<LlO9kQ`O<<LlOOQ[<<LX<<LXO%:yQ!0MvO<<LXOOQ[<<LY<<LYO!E^Q`O<<LYO&<^QpO'#I|O&<iQ`O,5@|O!)[QlO,5@|OOQ[1G3W1G3WOOQO'#JO'#JOO9uQ!0LrO'#JOO&<qQpO,5=uOOQ[,5=u,5=uO&<xQpO'#EgO&=PQpO'#GeO&=UQ`O7+(zO&=ZQ`O7+(zOOQ[7+(z7+(zO!&zQMhO7+(zO%[QlO7+(zO&=cQ`O7+(zOOQ[7+(|7+(|O9uQ!0LrO7+(|O$%dQ`O7+(|O9`Q`O7+(|O!CUQpO7+(|O&=nQ`O,5?kOOQO-E<}-E<}OOQO'#H^'#H^O&=yQ`O1G6iO9uQ!0LrO<<GqOOQ[<<Gq<<GqO@zQ`O<<GqO&>RQ`O7+,WO&>WQ`O7+,XO%[QlO7+,WO%[QlO7+,XOOQ[7+)V7+)VO&>]Q`O7+)VO&>bQlO7+)VO&>iQ`O7+)VOOQ[<<Ly<<LyOOQ[<<L{<<L{OOQ[-E=Q-E=QOOQ[1G3z1G3zO&>nQ`O,5>aOOQ[,5>c,5>cO&>sQ`O1G4QO9eQ`O7+&fO!)[QlO7+&fOOQO7+%_7+%_O&>xQ?MtO1G6ZO?YQ`O7+%_OOQ!0Lf<<Ia<<IaOOQ!0Lf<<Iz<<IzO?YQ`O<<IzOOQO<<Is<<IsO$AlQ!0MxO<<IsO%[QlO<<IsOOQO<<Id<<IdO!ByQ!0LrO<<IdO&?SQ!0LrO<<IsO&?_Q!0MxO<= ^O&?oQ`O<= ]OOQO7+*_7+*_O9eQ`O7+*_OOQ[ANAkANAkO&?wQ!fOANAkO!&zQMhOANAkO#(ZQ`OANAkO4UQ!fOANAkO&@OQ`OANAkO%[QlOANAkO&@WQ!0MzO7+'zO&BiQ!0MzO,5?aO&DtQ!0MzO,5?cO&GPQ!0MzO7+'|O&IbQ!fO1G4lO&IlQ?MtO7+&aO&KpQ?MvO,5=XO&MwQ?MvO,5=ZO&NXQ?MvO,5=XO&NiQ?MvO,5=ZO&NyQ?MvO,59uO'#PQ?MvO,5<kO'%SQ?MvO,5<mO''hQ?MvO,5<{O')^Q?MtO7+'kO')kQ?MtO7+'mO')xQ`O,5<]OOQO7+'`7+'`OOQ!0Lh7+*d7+*dO')}QMjO<<K}OOQO1G4w1G4wO'*UQ`O1G4wO'*aQ`O1G4wO'*oQ`O7++|O'*oQ`O7++|O!&zQMhO1G4yO'*wQ!dO1G4yO'+RQ`O7++}O'+ZQ`O7+(VO'+fQ!dO7+(VOOQ!0Lb7+(T7+(TOOQ!0Lb7+(U7+(UO!CUQpO7+(TOCwQ`O7+(TO'+pQ`O7+(VO!&zQMhO7+(VO$+YQ`O7+(UO'+uQ`O7+(VOCwQ`O7+(UO'+}QMjO<<NwO!,TQMhO<<NwOOQ!0Lh7+$}7+$}O',XQ!dO,5?fOOQO-E<x-E<xO',cQ!0MvO7+(YO!&zQMhO7+(YOOQ[AN=gAN=gO9kQ`O1G5WOOQO1G5W1G5WO',sQ`O1G5WO',xQ`O7+,VO',xQ`O7+,VO9uQ!0LrOANBWO@zQ`OANBWOOQ[ANBWANBWO'-QQ`OANBWOOQ[ANAsANAsOOQ[ANAtANAtO'-VQ`O,5?hOOQO-E<z-E<zO'-bQ?MtO1G6hOOQO,5?j,5?jOOQO-E<|-E<|OOQ[1G3a1G3aO'-lQ`O,5=POOQ[<<Lf<<LfO!&zQMhO<<LfO&=UQ`O<<LfO'-qQ`O<<LfO%[QlO<<LfOOQ[<<Lh<<LhO9uQ!0LrO<<LhO$%dQ`O<<LhO9`Q`O<<LhO'-yQpO1G5VO'.UQ`O7+,TOOQ[AN=]AN=]O9uQ!0LrOAN=]OOQ[<= r<= rOOQ[<= s<= sO'.^Q`O<= rO'.cQ`O<= sOOQ[<<Lq<<LqO'.hQ`O<<LqO'.mQlO<<LqOOQ[1G3{1G3{O?YQ`O7+)lO'.tQ`O<<JQO'/PQ?MtO<<JQOOQO<<Hy<<HyOOQ!0LfAN?fAN?fOOQOAN?_AN?_O$AlQ!0MxOAN?_OOQOAN?OAN?OO%[QlOAN?_OOQO<<My<<MyOOQ[G27VG27VO!&zQMhOG27VO#(ZQ`OG27VO'/ZQ!fOG27VO4UQ!fOG27VO'/bQ`OG27VO'/jQ?MtO<<JfO'/wQ?MvO1G2`O'1mQ?MvO,5?aO'3pQ?MvO,5?cO'5sQ?MvO1G2sO'7vQ?MvO1G2uO'9yQ?MtO<<KXO':WQ?MtO<<I{OOQO1G1w1G1wO!,TQMhOANAiOOQO7+*c7+*cO':eQ`O7+*cO':pQ`O<= hO':xQ!dO7+*eOOQ!0Lb<<Kq<<KqO$+YQ`O<<KqOCwQ`O<<KqO';SQ`O<<KqO!&zQMhO<<KqOOQ!0Lb<<Ko<<KoO!CUQpO<<KoO';_Q!dO<<KqOOQ!0Lb<<Kp<<KpO';iQ`O<<KqO!&zQMhO<<KqO$+YQ`O<<KpO';nQMjOANDcO';xQ!0MvO<<KtOOQO7+*r7+*rO9kQ`O7+*rO'<YQ`O<= qOOQ[G27rG27rO9uQ!0LrOG27rO@zQ`OG27rO!)[QlO1G5SO'<bQ`O7+,SO'<jQ`O1G2kO&=UQ`OANBQOOQ[ANBQANBQO!&zQMhOANBQO'<oQ`OANBQOOQ[ANBSANBSO9uQ!0LrOANBSO$%dQ`OANBSOOQO'#H_'#H_OOQO7+*q7+*qOOQ[G22wG22wOOQ[ANE^ANE^OOQ[ANE_ANE_OOQ[ANB]ANB]O'<wQ`OANB]OOQ[<<MW<<MWO!)[QlOAN?lOOQOG24yG24yO$AlQ!0MxOG24yO#(ZQ`OLD,qOOQ[LD,qLD,qO!&zQMhOLD,qO'<|Q!fOLD,qO'=TQ?MvO7+'zO'>yQ?MvO,5?aO'@|Q?MvO,5?cO'CPQ?MvO7+'|O'DuQMjOG27TOOQO<<M}<<M}OOQ!0LbANA]ANA]O$+YQ`OANA]OCwQ`OANA]O'EVQ!dOANA]OOQ!0LbANAZANAZO'E^Q`OANA]O!&zQMhOANA]O'EiQ!dOANA]OOQ!0LbANA[ANA[OOQO<<N^<<N^OOQ[LD-^LD-^O9uQ!0LrOLD-^O'EsQ?MtO7+*nOOQO'#Gf'#GfOOQ[G27lG27lO&=UQ`OG27lO!&zQMhOG27lOOQ[G27nG27nO9uQ!0LrOG27nOOQ[G27wG27wO'E}Q?MtOG25WOOQOLD*eLD*eOOQ[!$(!]!$(!]O#(ZQ`O!$(!]O!&zQMhO!$(!]O'FXQ!0MzOG27TOOQ!0LbG26wG26wO$+YQ`OG26wO'HjQ`OG26wOCwQ`OG26wO'HuQ!dOG26wO!&zQMhOG26wOOQ[!$(!x!$(!xOOQ[LD-WLD-WO&=UQ`OLD-WOOQ[LD-YLD-YOOQ[!)9Ew!)9EwO#(ZQ`O!)9EwOOQ!0LbLD,cLD,cO$+YQ`OLD,cOCwQ`OLD,cO'H|Q`OLD,cO'IXQ!dOLD,cOOQ[!$(!r!$(!rOOQ[!.K;c!.K;cO'I`Q?MvOG27TOOQ!0Lb!$( }!$( }O$+YQ`O!$( }OCwQ`O!$( }O'KUQ`O!$( }OOQ!0Lb!)9Ei!)9EiO$+YQ`O!)9EiOCwQ`O!)9EiOOQ!0Lb!.K;T!.K;TO$+YQ`O!.K;TOOQ!0Lb!4/0o!4/0oO!)[QlO'#DzO1PQ`O'#EXO'KaQ!fO'#JrO'KhQ!L^O'#DvO'KoQlO'#EOO'KvQ!fO'#CiO'N^Q!fO'#CiO!)[QlO'#EQO'NnQlO,5;ZO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO'#IpO(!qQ`O,5<iO!)[QlO,5;eO(!yQMhO,5;eO($dQMhO,5;eO!)[QlO,5;wO!&zQMhO'#GmO(!yQMhO'#GmO!&zQMhO'#GoO(!yQMhO'#GoO1SQ`O'#DZO1SQ`O'#DZO!&zQMhO'#GPO(!yQMhO'#GPO!&zQMhO'#GRO(!yQMhO'#GRO!&zQMhO'#GaO(!yQMhO'#GaO!)[QlO,5:jO($kQpO'#D_O($uQpO'#JvO!)[QlO,5@oO'NnQlO1G0uO(%PQ?MtO'#CiO!)[QlO1G2PO!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO(%ZQ!dO'#CrO!&zQMhO,5<tO(!yQMhO,5<tO'NnQlO1G2RO!)[QlO7+&zO!&zQMhO1G2`O(!yQMhO1G2`O!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO!&zQMhO1G2bO(!yQMhO1G2bO'NnQlO7+'mO'NnQlO7+&aO!&zQMhOANAiO(!yQMhOANAiO(%nQ`O'#EoO(%sQ`O'#EoO(%{Q`O'#F]O(&QQ`O'#EyO(&VQ`O'#KTO(&bQ`O'#KRO(&mQ`O,5;ZO(&rQMjO,5<eO(&yQ`O'#GYO('OQ`O'#GYO('TQ`O,5<eO(']Q`O,5<gO('eQ`O,5;ZO('mQ?MtO1G1`O('tQ`O,5<tO('yQ`O,5<tO((OQ`O,5<vO((TQ`O,5<vO((YQ`O1G2RO((_Q`O1G0uO((dQMjO<<K}O((kQMjO<<K}O((rQMhO'#F|O9`Q`O'#F{OAuQ`O'#EnO!)[QlO,5;tO!3oQ`O'#GYO!3oQ`O'#GYO!3oQ`O'#G[O!3oQ`O'#G[O!,TQMhO7+(cO!,TQMhO7+(cO%.zQ!dO1G2wO%.zQ!dO1G2wO!&zQMhO,5=]O!&zQMhO,5=]",
        stateData: "()x~O'|OS'}OSTOS(ORQ~OPYOQYOSfOY!VOaqOdzOeyOl!POpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!uwO!xxO!|]O$W|O$niO%h}O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO&W!WO&^!XO&`!YO&b!ZO&d![O&g!]O&m!^O&s!_O&u!`O&w!aO&y!bO&{!cO(TSO(VTO(YUO(aVO(o[O~OWtO~P`OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa!wOs!nO!S!oO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!xO#W!pO#X!pO#[!zO#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O(O!{O~OP]XR]X[]Xa]Xj]Xr]X!Q]X!S]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X'z]X(a]X(r]X(y]X(z]X~O!g%RX~P(qO_!}O(V#PO(W!}O(X#PO~O_#QO(X#PO(Y#PO(Z#QO~Ox#SO!U#TO(b#TO(c#VO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T<ZO(VTO(YUO(aVO(o[O~O![#ZO!]#WO!Y(hP!Y(vP~P+}O!^#cO~P`OPYOQYOSfOd!jOe!iOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(VTO(YUO(aVO(o[O~Op#mO![#iO!|]O#i#lO#j#iO(T<[O!k(sP~P.iO!l#oO(T#nO~O!x#sO!|]O%h#tO~O#k#uO~O!g#vO#k#uO~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!]$_O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa(fX'z(fX'w(fX!k(fX!Y(fX!_(fX%i(fX!g(fX~P1qO#S$dO#`$eO$Q$eOP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX!_(gX%i(gX~Oa(gX'z(gX'w(gX!Y(gX!k(gXv(gX!g(gX~P4UO#`$eO~O$]$hO$_$gO$f$mO~OSfO!_$nO$i$oO$k$qO~Oh%VOj%dOk%dOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T$sO(VTO(YUO(a$uO(y$}O(z%POg(^P~Ol%[O~P7eO!l%eO~O!S%hO!_%iO(T%gO~O!g%mO~Oa%nO'z%nO~O!Q%rO~P%[O(U!lO~P%[O%n%vO~P%[Oh%VO!l%eO(T%gO(U!lO~Oe%}O!l%eO(T%gO~Oj$RO~O!_&PO(T%gO(U!lO(VTO(YUO`)WP~O!Q&SO!l&RO%j&VO&T&WO~P;SO!x#sO~O%s&YO!S)SX!_)SX(T)SX~O(T&ZO~Ol!PO!u&`O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO~Od&eOe&dO!x&bO%h&cO%{&aO~P<bOd&hOeyOl!PO!_&gO!u&`O!xxO!|]O%h}O%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO~Ob&kO#`&nO%j&iO(U!lO~P=gO!l&oO!u&sO~O!l#oO~O!_XO~Oa%nO'x&{O'z%nO~Oa%nO'x'OO'z%nO~Oa%nO'x'QO'z%nO~O'w]X!Y]Xv]X!k]X&[]X!_]X%i]X!g]X~P(qO!b'_O!c'WO!d'WO(U!lO(VTO(YUO~Os'UO!S'TO!['XO(e'SO!^(iP!^(xP~P@nOn'bO!_'`O(T%gO~Oe'gO!l%eO(T%gO~O!Q&SO!l&RO~Os!nO!S!oO!|<VO#T!pO#U!pO#W!pO#X!pO(U!lO(VTO(YUO(e!mO(o!sO~O!b'mO!c'lO!d'lO#V!pO#['nO#]'nO~PBYOa%nOh%VO!g#vO!l%eO'z%nO(r'pO~O!p'tO#`'rO~PChOs!nO!S!oO(VTO(YUO(e!mO(o!sO~O!_XOs(mX!S(mX!b(mX!c(mX!d(mX!|(mX#T(mX#U(mX#V(mX#W(mX#X(mX#[(mX#](mX(U(mX(V(mX(Y(mX(e(mX(o(mX~O!c'lO!d'lO(U!lO~PDWO(P'xO(Q'xO(R'zO~O_!}O(V'|O(W!}O(X'|O~O_#QO(X'|O(Y'|O(Z#QO~Ov(OO~P%[Ox#SO!U#TO(b#TO(c(RO~O![(TO!Y'WX!Y'^X!]'WX!]'^X~P+}O!](VO!Y(hX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!](VO!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~O!Y(hX~PHRO!Y([O~O!Y(uX!](uX!g(uX!k(uX(r(uX~O#`(uX#k#dX!^(uX~PJUO#`(]O!Y(wX!](wX~O!](^O!Y(vX~O!Y(aO~O#`$eO~PJUO!^(bO~P`OR#zO!Q#yO!S#{O!l#xO(aVOP!na[!naj!nar!na!]!na!p!na#R!na#n!na#o!na#p!na#q!na#r!na#s!na#t!na#u!na#v!na#x!na#z!na#{!na(r!na(y!na(z!na~Oa!na'z!na'w!na!Y!na!k!nav!na!_!na%i!na!g!na~PKlO!k(cO~O!g#vO#`(dO(r'pO!](tXa(tX'z(tX~O!k(tX~PNXO!S%hO!_%iO!|]O#i(iO#j(hO(T%gO~O!](jO!k(sX~O!k(lO~O!S%hO!_%iO#j(hO(T%gO~OP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~O!g#vO!k(gX~P! uOR(nO!Q(mO!l#xO#S$dO!|!{a!S!{a~O!x!{a%h!{a!_!{a#i!{a#j!{a(T!{a~P!#vO!x(rO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~O#k(xO~O![(zO!k(kP~P%[O(e(|O(o[O~O!S)OO!l#xO(e(|O(o[O~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]$_Oa$qa'z$qa'w$qa!k$qa!Y$qa!_$qa%i$qa!g$qa~Ol)dO~P!&zOh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Og(pP~P!,TO!Q)iO!g)hO!_$^X$Z$^X$]$^X$_$^X$f$^X~O!g)hO!_({X$Z({X$]({X$_({X$f({X~O!Q)iO~P!.^O!Q)iO!_({X$Z({X$]({X$_({X$f({X~O!_)kO$Z)oO$])jO$_)jO$f)pO~O![)sO~P!)[O$]$hO$_$gO$f)wO~On$zX!Q$zX#S$zX'y$zX(y$zX(z$zX~OgmXg$zXnmX!]mX#`mX~P!0SOx)yO(b)zO(c)|O~On*VO!Q*OO'y*PO(y$}O(z%PO~Og)}O~P!1WOg*WO~Oh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S*YO!_*ZO!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op*`O![*^O(T*XO!k)OP~P!1uO#k*aO~O!l*bO~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T*dO(VTO(YUO(a$uO(y$}O(z%PO~O![*gO!Y)PP~P!3tOr*sOs!nO!S*iO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO(e!mO~O!^*pO~P!5iO#S$dOn(`X!Q(`X'y(`X(y(`X(z(`X!](`X#`(`X~Og(`X$O(`X~P!6kOn*xO#`*wOg(_X!](_X~O!]*yOg(^X~Oj%dOk%dOl%dO(T&ZOg(^P~Os*|O~Og)}O(T&ZO~O!l+SO~O(T(vO~Op+WO!S%hO![#iO!_%iO!|]O#i#lO#j#iO(T%gO!k(sP~O!g#vO#k+XO~O!S%hO![+ZO!](^O!_%iO(T%gO!Y(vP~Os'[O!S+]O![+[O(VTO(YUO(e(|O~O!^(xP~P!9|O!]+^Oa)TX'z)TX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa!ja!]!ja'z!ja'w!ja!Y!ja!k!jav!ja!_!ja%i!ja!g!ja~P!:tOR#zO!Q#yO!S#{O!l#xO(aVOP!ra[!raj!rar!ra!]!ra!p!ra#R!ra#n!ra#o!ra#p!ra#q!ra#r!ra#s!ra#t!ra#u!ra#v!ra#x!ra#z!ra#{!ra(r!ra(y!ra(z!ra~Oa!ra'z!ra'w!ra!Y!ra!k!rav!ra!_!ra%i!ra!g!ra~P!=[OR#zO!Q#yO!S#{O!l#xO(aVOP!ta[!taj!tar!ta!]!ta!p!ta#R!ta#n!ta#o!ta#p!ta#q!ta#r!ta#s!ta#t!ta#u!ta#v!ta#x!ta#z!ta#{!ta(r!ta(y!ta(z!ta~Oa!ta'z!ta'w!ta!Y!ta!k!tav!ta!_!ta%i!ta!g!ta~P!?rOh%VOn+gO!_'`O%i+fO~O!g+iOa(]X!_(]X'z(]X!](]X~Oa%nO!_XO'z%nO~Oh%VO!l%eO~Oh%VO!l%eO(T%gO~O!g#vO#k(xO~Ob+tO%j+uO(T+qO(VTO(YUO!^)XP~O!]+vO`)WX~O[+zO~O`+{O~O!_&PO(T%gO(U!lO`)WP~O%j,OO~P;SOh%VO#`,SO~Oh%VOn,VO!_$|O~O!_,XO~O!Q,ZO!_XO~O%n%vO~O!x,`O~Oe,eO~Ob,fO(T#nO(VTO(YUO!^)VP~Oe%}O~O%j!QO(T&ZO~P=gO[,kO`,jO~OPYOQYOSfOdzOeyOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!iuO!lZO!oYO!pYO!qYO!svO!xxO!|]O$niO%h}O(VTO(YUO(aVO(o[O~O!_!eO!u!gO$W!kO(T!dO~P!FyO`,jOa%nO'z%nO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa,pOl!OO!uwO%l!OO%m!OO%n!OO~P!IcO!l&oO~O&^,vO~O!_,xO~O&o,zO&q,{OP&laQ&laS&laY&laa&lad&lae&lal&lap&lar&las&lat&laz&la|&la!O&la!S&la!W&la!X&la!_&la!i&la!l&la!o&la!p&la!q&la!s&la!u&la!x&la!|&la$W&la$n&la%h&la%j&la%l&la%m&la%n&la%q&la%s&la%v&la%w&la%y&la&W&la&^&la&`&la&b&la&d&la&g&la&m&la&s&la&u&la&w&la&y&la&{&la'w&la(T&la(V&la(Y&la(a&la(o&la!^&la&e&lab&la&j&la~O(T-QO~Oh!eX!]!RX!^!RX!g!RX!g!eX!l!eX#`!RX~O!]!eX!^!eX~P#!iO!g-VO#`-UOh(jX!]#hX!^#hX!g(jX!l(jX~O!](jX!^(jX~P##[Oh%VO!g-XO!l%eO!]!aX!^!aX~Os!nO!S!oO(VTO(YUO(e!mO~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(VTO(YUO(aVO(o[O~O(T=QO~P#$qO!]-]O!^(iX~O!^-_O~O!g-VO#`-UO!]#hX!^#hX~O!]-`O!^(xX~O!^-bO~O!c-cO!d-cO(U!lO~P#$`O!^-fO~P'_On-iO!_'`O~O!Y-nO~Os!{a!b!{a!c!{a!d!{a#T!{a#U!{a#V!{a#W!{a#X!{a#[!{a#]!{a(U!{a(V!{a(Y!{a(e!{a(o!{a~P!#vO!p-sO#`-qO~PChO!c-uO!d-uO(U!lO~PDWOa%nO#`-qO'z%nO~Oa%nO!g#vO#`-qO'z%nO~Oa%nO!g#vO!p-sO#`-qO'z%nO(r'pO~O(P'xO(Q'xO(R-zO~Ov-{O~O!Y'Wa!]'Wa~P!:tO![.PO!Y'WX!]'WX~P%[O!](VO!Y(ha~O!Y(ha~PHRO!](^O!Y(va~O!S%hO![.TO!_%iO(T%gO!Y'^X!]'^X~O#`.VO!](ta!k(taa(ta'z(ta~O!g#vO~P#,wO!](jO!k(sa~O!S%hO!_%iO#j.ZO(T%gO~Op.`O!S%hO![.]O!_%iO!|]O#i._O#j.]O(T%gO!]'aX!k'aX~OR.dO!l#xO~Oh%VOn.gO!_'`O%i.fO~Oa#ci!]#ci'z#ci'w#ci!Y#ci!k#civ#ci!_#ci%i#ci!g#ci~P!:tOn>]O!Q*OO'y*PO(y$}O(z%PO~O#k#_aa#_a#`#_a'z#_a!]#_a!k#_a!_#_a!Y#_a~P#/sO#k(`XP(`XR(`X[(`Xa(`Xj(`Xr(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X'z(`X(a(`X(r(`X!k(`X!Y(`X'w(`Xv(`X!_(`X%i(`X!g(`X~P!6kO!].tO!k(kX~P!:tO!k.wO~O!Y.yO~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mia#mij#mir#mi!]#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#n#mi~P#3cO#n$OO~P#3cOP$[OR#zOr$aO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO[#mia#mij#mi!]#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#r#mi~P#6QO#r$QO~P#6QOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO(aVOa#mi!]#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#v#mi~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO(aVO(z#}Oa#mi!]#mi#z#mi#{#mi'z#mi(r#mi(y#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#x$UO~P#;VO#x#mi~P#;VO#v$SO~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO(aVO(y#|O(z#}Oa#mi!]#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#z#mi~P#={O#z$WO~P#={OP]XR]X[]Xj]Xr]X!Q]X!S]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X!]]X!^]X~O$O]X~P#@jOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO#z<gO#{<hO(aVO(r$YO(y#|O(z#}O~O$O.{O~P#BwO#S$dO#`<nO$Q<nO$O(gX!^(gX~P! uOa'da!]'da'z'da'w'da!k'da!Y'dav'da!_'da%i'da!g'da~P!:tO[#mia#mij#mir#mi!]#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO(y#mi(z#mi~P#EyOn>]O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P#EyO!]/POg(pX~P!1WOg/RO~Oa$Pi!]$Pi'z$Pi'w$Pi!Y$Pi!k$Piv$Pi!_$Pi%i$Pi!g$Pi~P!:tO$]/SO$_/SO~O$]/TO$_/TO~O!g)hO#`/UO!_$cX$Z$cX$]$cX$_$cX$f$cX~O![/VO~O!_)kO$Z/XO$])jO$_)jO$f/YO~O!]<iO!^(fX~P#BwO!^/ZO~O!g)hO$f({X~O$f/]O~Ov/^O~P!&zOx)yO(b)zO(c/aO~O!S/dO~O(y$}On%aa!Q%aa'y%aa(z%aa!]%aa#`%aa~Og%aa$O%aa~P#L{O(z%POn%ca!Q%ca'y%ca(y%ca!]%ca#`%ca~Og%ca$O%ca~P#MnO!]fX!gfX!kfX!k$zX(rfX~P!0SOp%WO![/mO!](^O(T/lO!Y(vP!Y)PP~P!1uOr*sO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO~Os<}O!S/nO![+[O!^*pO(e<|O!^(xP~P$ [O!k/oO~P#/sO!]/pO!g#vO(r'pO!k)OX~O!k/uO~OnoX!QoX'yoX(yoX(zoX~O!g#vO!koX~P$#OOp/wO!S%hO![*^O!_%iO(T%gO!k)OP~O#k/xO~O!Y$zX!]$zX!g%RX~P!0SO!]/yO!Y)PX~P#/sO!g/{O~O!Y/}O~OpkO(T0OO~P.iOh%VOr0TO!g#vO!l%eO(r'pO~O!g+iO~Oa%nO!]0XO'z%nO~O!^0ZO~P!5iO!c0[O!d0[O(U!lO~P#$`Os!nO!S0]O(VTO(YUO(e!mO~O#[0_O~Og%aa!]%aa#`%aa$O%aa~P!1WOg%ca!]%ca#`%ca$O%ca~P!1WOj%dOk%dOl%dO(T&ZOg'mX!]'mX~O!]*yOg(^a~Og0hO~On0jO#`0iOg(_a!](_a~OR0kO!Q0kO!S0lO#S$dOn}a'y}a(y}a(z}a!]}a#`}a~Og}a$O}a~P$(cO!Q*OO'y*POn$sa(y$sa(z$sa!]$sa#`$sa~Og$sa$O$sa~P$)_O!Q*OO'y*POn$ua(y$ua(z$ua!]$ua#`$ua~Og$ua$O$ua~P$*QO#k0oO~Og%Ta!]%Ta#`%Ta$O%Ta~P!1WO!g#vO~O#k0rO~O!]+^Oa)Ta'z)Ta~OR#zO!Q#yO!S#{O!l#xO(aVOP!ri[!rij!rir!ri!]!ri!p!ri#R!ri#n!ri#o!ri#p!ri#q!ri#r!ri#s!ri#t!ri#u!ri#v!ri#x!ri#z!ri#{!ri(r!ri(y!ri(z!ri~Oa!ri'z!ri'w!ri!Y!ri!k!riv!ri!_!ri%i!ri!g!ri~P$+oOh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op0{O%]0|O(T0zO~P$.VO!g+iOa(]a!_(]a'z(]a!](]a~O#k1SO~O[]X!]fX!^fX~O!]1TO!^)XX~O!^1VO~O[1WO~Ob1YO(T+qO(VTO(YUO~O!_&PO(T%gO`'uX!]'uX~O!]+vO`)Wa~O!k1]O~P!:tO[1`O~O`1aO~O#`1fO~On1iO!_$|O~O(e(|O!^)UP~Oh%VOn1rO!_1oO%i1qO~O[1|O!]1zO!^)VX~O!^1}O~O`2POa%nO'z%nO~O(T#nO(VTO(YUO~O#S$dO#`$eO$Q$eOP(gXR(gX[(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~Oj2SO&[2TOa(gX~P$3pOj2SO#`$eO&[2TO~Oa2VO~P%[Oa2XO~O&e2[OP&ciQ&ciS&ciY&cia&cid&cie&cil&cip&cir&cis&cit&ciz&ci|&ci!O&ci!S&ci!W&ci!X&ci!_&ci!i&ci!l&ci!o&ci!p&ci!q&ci!s&ci!u&ci!x&ci!|&ci$W&ci$n&ci%h&ci%j&ci%l&ci%m&ci%n&ci%q&ci%s&ci%v&ci%w&ci%y&ci&W&ci&^&ci&`&ci&b&ci&d&ci&g&ci&m&ci&s&ci&u&ci&w&ci&y&ci&{&ci'w&ci(T&ci(V&ci(Y&ci(a&ci(o&ci!^&cib&ci&j&ci~Ob2bO!^2`O&j2aO~P`O!_XO!l2dO~O&q,{OP&liQ&liS&liY&lia&lid&lie&lil&lip&lir&lis&lit&liz&li|&li!O&li!S&li!W&li!X&li!_&li!i&li!l&li!o&li!p&li!q&li!s&li!u&li!x&li!|&li$W&li$n&li%h&li%j&li%l&li%m&li%n&li%q&li%s&li%v&li%w&li%y&li&W&li&^&li&`&li&b&li&d&li&g&li&m&li&s&li&u&li&w&li&y&li&{&li'w&li(T&li(V&li(Y&li(a&li(o&li!^&li&e&lib&li&j&li~O!Y2jO~O!]!aa!^!aa~P#BwOs!nO!S!oO![2pO(e!mO!]'XX!^'XX~P@nO!]-]O!^(ia~O!]'_X!^'_X~P!9|O!]-`O!^(xa~O!^2wO~P'_Oa%nO#`3QO'z%nO~Oa%nO!g#vO#`3QO'z%nO~Oa%nO!g#vO!p3UO#`3QO'z%nO(r'pO~Oa%nO'z%nO~P!:tO!]$_Ov$qa~O!Y'Wi!]'Wi~P!:tO!](VO!Y(hi~O!](^O!Y(vi~O!Y(wi!](wi~P!:tO!](ti!k(tia(ti'z(ti~P!:tO#`3WO!](ti!k(tia(ti'z(ti~O!](jO!k(si~O!S%hO!_%iO!|]O#i3]O#j3[O(T%gO~O!S%hO!_%iO#j3[O(T%gO~On3dO!_'`O%i3cO~Oh%VOn3dO!_'`O%i3cO~O#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aav%aa!_%aa%i%aa!g%aa~P#L{O#k%caP%caR%ca[%caa%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%cav%ca!_%ca%i%ca!g%ca~P#MnO#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!]%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aa#`%aav%aa!_%aa%i%aa!g%aa~P#/sO#k%caP%caR%ca[%caa%caj%car%ca!S%ca!]%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%ca#`%cav%ca!_%ca%i%ca!g%ca~P#/sO#k}aP}a[}aa}aj}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a'z}a(a}a(r}a!k}a!Y}a'w}av}a!_}a%i}a!g}a~P$(cO#k$saP$saR$sa[$saa$saj$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa'z$sa(a$sa(r$sa!k$sa!Y$sa'w$sav$sa!_$sa%i$sa!g$sa~P$)_O#k$uaP$uaR$ua[$uaa$uaj$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua'z$ua(a$ua(r$ua!k$ua!Y$ua'w$uav$ua!_$ua%i$ua!g$ua~P$*QO#k%TaP%TaR%Ta[%Taa%Taj%Tar%Ta!S%Ta!]%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta'z%Ta(a%Ta(r%Ta!k%Ta!Y%Ta'w%Ta#`%Tav%Ta!_%Ta%i%Ta!g%Ta~P#/sOa#cq!]#cq'z#cq'w#cq!Y#cq!k#cqv#cq!_#cq%i#cq!g#cq~P!:tO![3lO!]'YX!k'YX~P%[O!].tO!k(ka~O!].tO!k(ka~P!:tO!Y3oO~O$O!na!^!na~PKlO$O!ja!]!ja!^!ja~P#BwO$O!ra!^!ra~P!=[O$O!ta!^!ta~P!?rOg']X!]']X~P!,TO!]/POg(pa~OSfO!_4TO$d4UO~O!^4YO~Ov4ZO~P#/sOa$mq!]$mq'z$mq'w$mq!Y$mq!k$mqv$mq!_$mq%i$mq!g$mq~P!:tO!Y4]O~P!&zO!S4^O~O!Q*OO'y*PO(z%POn'ia(y'ia!]'ia#`'ia~Og'ia$O'ia~P%-fO!Q*OO'y*POn'ka(y'ka(z'ka!]'ka#`'ka~Og'ka$O'ka~P%.XO(r$YO~P#/sO!YfX!Y$zX!]fX!]$zX!g%RX#`fX~P!0SOp%WO(T=WO~P!1uOp4bO!S%hO![4aO!_%iO(T%gO!]'eX!k'eX~O!]/pO!k)Oa~O!]/pO!g#vO!k)Oa~O!]/pO!g#vO(r'pO!k)Oa~Og$|i!]$|i#`$|i$O$|i~P!1WO![4jO!Y'gX!]'gX~P!3tO!]/yO!Y)Pa~O!]/yO!Y)Pa~P#/sOP]XR]X[]Xj]Xr]X!Q]X!S]X!Y]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~Oj%YX!g%YX~P%2OOj4oO!g#vO~Oh%VO!g#vO!l%eO~Oh%VOr4tO!l%eO(r'pO~Or4yO!g#vO(r'pO~Os!nO!S4zO(VTO(YUO(e!mO~O(y$}On%ai!Q%ai'y%ai(z%ai!]%ai#`%ai~Og%ai$O%ai~P%5oO(z%POn%ci!Q%ci'y%ci(y%ci!]%ci#`%ci~Og%ci$O%ci~P%6bOg(_i!](_i~P!1WO#`5QOg(_i!](_i~P!1WO!k5VO~Oa$oq!]$oq'z$oq'w$oq!Y$oq!k$oqv$oq!_$oq%i$oq!g$oq~P!:tO!Y5ZO~O!]5[O!_)QX~P#/sOa$zX!_$zX%^]X'z$zX!]$zX~P!0SO%^5_OaoX!_oX'zoX!]oX~P$#OOp5`O(T#nO~O%^5_O~Ob5fO%j5gO(T+qO(VTO(YUO!]'tX!^'tX~O!]1TO!^)Xa~O[5kO~O`5lO~O[5pO~Oa%nO'z%nO~P#/sO!]5uO#`5wO!^)UX~O!^5xO~Or6OOs!nO!S*iO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!pO#W!pO#X!pO#[5}O#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O!^5|O~P%;eOn6TO!_1oO%i6SO~Oh%VOn6TO!_1oO%i6SO~Ob6[O(T#nO(VTO(YUO!]'sX!^'sX~O!]1zO!^)Va~O(VTO(YUO(e6^O~O`6bO~Oj6eO&[6fO~PNXO!k6gO~P%[Oa6iO~Oa6iO~P%[Ob2bO!^6nO&j2aO~P`O!g6pO~O!g6rOh(ji!](ji!^(ji!g(ji!l(jir(ji(r(ji~O!]#hi!^#hi~P#BwO#`6sO!]#hi!^#hi~O!]!ai!^!ai~P#BwOa%nO#`6|O'z%nO~Oa%nO!g#vO#`6|O'z%nO~O!](tq!k(tqa(tq'z(tq~P!:tO!](jO!k(sq~O!S%hO!_%iO#j7TO(T%gO~O!_'`O%i7WO~On7[O!_'`O%i7WO~O#k'iaP'iaR'ia['iaa'iaj'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia'z'ia(a'ia(r'ia!k'ia!Y'ia'w'iav'ia!_'ia%i'ia!g'ia~P%-fO#k'kaP'kaR'ka['kaa'kaj'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka'z'ka(a'ka(r'ka!k'ka!Y'ka'w'kav'ka!_'ka%i'ka!g'ka~P%.XO#k$|iP$|iR$|i[$|ia$|ij$|ir$|i!S$|i!]$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i'z$|i(a$|i(r$|i!k$|i!Y$|i'w$|i#`$|iv$|i!_$|i%i$|i!g$|i~P#/sO#k%aiP%aiR%ai[%aia%aij%air%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai'z%ai(a%ai(r%ai!k%ai!Y%ai'w%aiv%ai!_%ai%i%ai!g%ai~P%5oO#k%ciP%ciR%ci[%cia%cij%cir%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci'z%ci(a%ci(r%ci!k%ci!Y%ci'w%civ%ci!_%ci%i%ci!g%ci~P%6bO!]'Ya!k'Ya~P!:tO!].tO!k(ki~O$O#ci!]#ci!^#ci~P#BwOP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mij#mir#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#n#mi~P%NdO#n<_O~P%NdOP$[OR#zOr<kO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO[#mij#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#r#mi~P&!lO#r<aO~P&!lOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO(aVO#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#v#mi~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO(aVO(z#}O#z#mi#{#mi$O#mi(r#mi(y#mi!]#mi!^#mi~O#x<eO~P&&uO#x#mi~P&&uO#v<cO~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO(aVO(y#|O(z#}O#{#mi$O#mi(r#mi!]#mi!^#mi~O#z#mi~P&)UO#z<gO~P&)UOa#|y!]#|y'z#|y'w#|y!Y#|y!k#|yv#|y!_#|y%i#|y!g#|y~P!:tO[#mij#mir#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi!]#mi!^#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO(y#mi(z#mi~P&,QOn>^O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P&,QO#S$dOP(`XR(`X[(`Xj(`Xn(`Xr(`X!Q(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X$O(`X'y(`X(a(`X(r(`X(y(`X(z(`X!](`X!^(`X~O$O$Pi!]$Pi!^$Pi~P#BwO$O!ri!^!ri~P$+oOg']a!]']a~P!1WO!^7nO~O!]'da!^'da~P#BwO!Y7oO~P#/sO!g#vO(r'pO!]'ea!k'ea~O!]/pO!k)Oi~O!]/pO!g#vO!k)Oi~Og$|q!]$|q#`$|q$O$|q~P!1WO!Y'ga!]'ga~P#/sO!g7vO~O!]/yO!Y)Pi~P#/sO!]/yO!Y)Pi~O!Y7yO~Oh%VOr8OO!l%eO(r'pO~Oj8QO!g#vO~Or8TO!g#vO(r'pO~O!Q*OO'y*PO(z%POn'ja(y'ja!]'ja#`'ja~Og'ja$O'ja~P&5RO!Q*OO'y*POn'la(y'la(z'la!]'la#`'la~Og'la$O'la~P&5tOg(_q!](_q~P!1WO#`8VOg(_q!](_q~P!1WO!Y8WO~Og%Oq!]%Oq#`%Oq$O%Oq~P!1WOa$oy!]$oy'z$oy'w$oy!Y$oy!k$oyv$oy!_$oy%i$oy!g$oy~P!:tO!g6rO~O!]5[O!_)Qa~O!_'`OP$TaR$Ta[$Taj$Tar$Ta!Q$Ta!S$Ta!]$Ta!l$Ta!p$Ta#R$Ta#n$Ta#o$Ta#p$Ta#q$Ta#r$Ta#s$Ta#t$Ta#u$Ta#v$Ta#x$Ta#z$Ta#{$Ta(a$Ta(r$Ta(y$Ta(z$Ta~O%i7WO~P&8fO%^8[Oa%[i!_%[i'z%[i!]%[i~Oa#cy!]#cy'z#cy'w#cy!Y#cy!k#cyv#cy!_#cy%i#cy!g#cy~P!:tO[8^O~Ob8`O(T+qO(VTO(YUO~O!]1TO!^)Xi~O`8dO~O(e(|O!]'pX!^'pX~O!]5uO!^)Ua~O!^8nO~P%;eO(o!sO~P$&YO#[8oO~O!_1oO~O!_1oO%i8qO~On8tO!_1oO%i8qO~O[8yO!]'sa!^'sa~O!]1zO!^)Vi~O!k8}O~O!k9OO~O!k9RO~O!k9RO~P%[Oa9TO~O!g9UO~O!k9VO~O!](wi!^(wi~P#BwOa%nO#`9_O'z%nO~O!](ty!k(tya(ty'z(ty~P!:tO!](jO!k(sy~O%i9bO~P&8fO!_'`O%i9bO~O#k$|qP$|qR$|q[$|qa$|qj$|qr$|q!S$|q!]$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q'z$|q(a$|q(r$|q!k$|q!Y$|q'w$|q#`$|qv$|q!_$|q%i$|q!g$|q~P#/sO#k'jaP'jaR'ja['jaa'jaj'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja'z'ja(a'ja(r'ja!k'ja!Y'ja'w'jav'ja!_'ja%i'ja!g'ja~P&5RO#k'laP'laR'la['laa'laj'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la'z'la(a'la(r'la!k'la!Y'la'w'lav'la!_'la%i'la!g'la~P&5tO#k%OqP%OqR%Oq[%Oqa%Oqj%Oqr%Oq!S%Oq!]%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq'z%Oq(a%Oq(r%Oq!k%Oq!Y%Oq'w%Oq#`%Oqv%Oq!_%Oq%i%Oq!g%Oq~P#/sO!]'Yi!k'Yi~P!:tO$O#cq!]#cq!^#cq~P#BwO(y$}OP%aaR%aa[%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa$O%aa(a%aa(r%aa!]%aa!^%aa~On%aa!Q%aa'y%aa(z%aa~P&IyO(z%POP%caR%ca[%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca$O%ca(a%ca(r%ca!]%ca!^%ca~On%ca!Q%ca'y%ca(y%ca~P&LQOn>^O!Q*OO'y*PO(z%PO~P&IyOn>^O!Q*OO'y*PO(y$}O~P&LQOR0kO!Q0kO!S0lO#S$dOP}a[}aj}an}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a$O}a'y}a(a}a(r}a(y}a(z}a!]}a!^}a~O!Q*OO'y*POP$saR$sa[$saj$san$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa$O$sa(a$sa(r$sa(y$sa(z$sa!]$sa!^$sa~O!Q*OO'y*POP$uaR$ua[$uaj$uan$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua$O$ua(a$ua(r$ua(y$ua(z$ua!]$ua!^$ua~On>^O!Q*OO'y*PO(y$}O(z%PO~OP%TaR%Ta[%Taj%Tar%Ta!S%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta$O%Ta(a%Ta(r%Ta!]%Ta!^%Ta~P''VO$O$mq!]$mq!^$mq~P#BwO$O$oq!]$oq!^$oq~P#BwO!^9oO~O$O9pO~P!1WO!g#vO!]'ei!k'ei~O!g#vO(r'pO!]'ei!k'ei~O!]/pO!k)Oq~O!Y'gi!]'gi~P#/sO!]/yO!Y)Pq~Or9wO!g#vO(r'pO~O[9yO!Y9xO~P#/sO!Y9xO~Oj:PO!g#vO~Og(_y!](_y~P!1WO!]'na!_'na~P#/sOa%[q!_%[q'z%[q!]%[q~P#/sO[:UO~O!]1TO!^)Xq~O`:YO~O#`:ZO!]'pa!^'pa~O!]5uO!^)Ui~P#BwO!S:]O~O!_1oO%i:`O~O(VTO(YUO(e:eO~O!]1zO!^)Vq~O!k:hO~O!k:iO~O!k:jO~O!k:jO~P%[O#`:mO!]#hy!^#hy~O!]#hy!^#hy~P#BwO%i:rO~P&8fO!_'`O%i:rO~O$O#|y!]#|y!^#|y~P#BwOP$|iR$|i[$|ij$|ir$|i!S$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i$O$|i(a$|i(r$|i!]$|i!^$|i~P''VO!Q*OO'y*PO(z%POP'iaR'ia['iaj'ian'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia$O'ia(a'ia(r'ia(y'ia!]'ia!^'ia~O!Q*OO'y*POP'kaR'ka['kaj'kan'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka$O'ka(a'ka(r'ka(y'ka(z'ka!]'ka!^'ka~O(y$}OP%aiR%ai[%aij%ain%air%ai!Q%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai$O%ai'y%ai(a%ai(r%ai(z%ai!]%ai!^%ai~O(z%POP%ciR%ci[%cij%cin%cir%ci!Q%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci$O%ci'y%ci(a%ci(r%ci(y%ci!]%ci!^%ci~O$O$oy!]$oy!^$oy~P#BwO$O#cy!]#cy!^#cy~P#BwO!g#vO!]'eq!k'eq~O!]/pO!k)Oy~O!Y'gq!]'gq~P#/sOr:|O!g#vO(r'pO~O[;QO!Y;PO~P#/sO!Y;PO~Og(_!R!](_!R~P!1WOa%[y!_%[y'z%[y!]%[y~P#/sO!]1TO!^)Xy~O!]5uO!^)Uq~O(T;XO~O!_1oO%i;[O~O!k;_O~O%i;dO~P&8fOP$|qR$|q[$|qj$|qr$|q!S$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q$O$|q(a$|q(r$|q!]$|q!^$|q~P''VO!Q*OO'y*PO(z%POP'jaR'ja['jaj'jan'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja$O'ja(a'ja(r'ja(y'ja!]'ja!^'ja~O!Q*OO'y*POP'laR'la['laj'lan'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la$O'la(a'la(r'la(y'la(z'la!]'la!^'la~OP%OqR%Oq[%Oqj%Oqr%Oq!S%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq$O%Oq(a%Oq(r%Oq!]%Oq!^%Oq~P''VOg%e!Z!]%e!Z#`%e!Z$O%e!Z~P!1WO!Y;hO~P#/sOr;iO!g#vO(r'pO~O[;kO!Y;hO~P#/sO!]'pq!^'pq~P#BwO!]#h!Z!^#h!Z~P#BwO#k%e!ZP%e!ZR%e!Z[%e!Za%e!Zj%e!Zr%e!Z!S%e!Z!]%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z'z%e!Z(a%e!Z(r%e!Z!k%e!Z!Y%e!Z'w%e!Z#`%e!Zv%e!Z!_%e!Z%i%e!Z!g%e!Z~P#/sOr;tO!g#vO(r'pO~O!Y;uO~P#/sOr;|O!g#vO(r'pO~O!Y;}O~P#/sOP%e!ZR%e!Z[%e!Zj%e!Zr%e!Z!S%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z$O%e!Z(a%e!Z(r%e!Z!]%e!Z!^%e!Z~P''VOr<QO!g#vO(r'pO~Ov(fX~P1qO!Q%rO~P!)[O(U!lO~P!)[O!YfX!]fX#`fX~P%2OOP]XR]X[]Xj]Xr]X!Q]X!S]X!]]X!]fX!l]X!p]X#R]X#S]X#`]X#`fX#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~O!gfX!k]X!kfX(rfX~P'LTOP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_XO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]<iO!^$qa~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<tO!S${O!_$|O!i>WO!l$xO#j<zO$W%`O$t<vO$v<xO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Ol)dO~P(!yOr!eX(r!eX~P#!iOr(jX(r(jX~P##[O!^]X!^fX~P'LTO!YfX!Y$zX!]fX!]$zX#`fX~P!0SO#k<^O~O!g#vO#k<^O~O#`<nO~Oj<bO~O#`=OO!](wX!^(wX~O#`<nO!](uX!^(uX~O#k=PO~Og=RO~P!1WO#k=XO~O#k=YO~Og=RO(T&ZO~O!g#vO#k=ZO~O!g#vO#k=PO~O$O=[O~P#BwO#k=]O~O#k=^O~O#k=cO~O#k=dO~O#k=eO~O#k=fO~O$O=gO~P!1WO$O=hO~P!1WOl=sO~P7eOk#S#T#U#W#X#[#i#j#u$n$t$v$y%]%^%h%i%j%q%s%v%w%y%{~(OT#o!X'|(U#ps#n#qr!Q'}$]'}(T$_(e~",
        goto: "$9Y)]PPPPPP)^PP)aP)rP+W/]PPPP6mPP7TPP=QPPP@tPA^PA^PPPA^PCfPA^PA^PA^PCjPCoPD^PIWPPPI[PPPPI[L_PPPLeMVPI[PI[PP! eI[PPPI[PI[P!#lI[P!'S!(X!(bP!)U!)Y!)U!,gPPPPPPP!-W!(XPP!-h!/YP!2iI[I[!2n!5z!:h!:h!>gPPP!>oI[PPPPPPPPP!BOP!C]PPI[!DnPI[PI[I[I[I[I[PI[!FQP!I[P!LbP!Lf!Lp!Lt!LtP!IXP!Lx!LxP#!OP#!SI[PI[#!Y#%_CjA^PA^PA^A^P#&lA^A^#)OA^#+vA^#.SA^A^#.r#1W#1W#1]#1f#1W#1qPP#1WPA^#2ZA^#6YA^A^6mPPP#:_PPP#:x#:xP#:xP#;`#:xPP#;fP#;]P#;]#;y#;]#<e#<k#<n)aP#<q)aP#<z#<z#<zP)aP)aP)aP)aPP)aP#=Q#=TP#=T)aP#=XP#=[P)aP)aP)aP)aP)aP)a)aPP#=b#=h#=s#=y#>P#>V#>]#>k#>q#>{#?R#?]#?c#?s#?y#@k#@}#AT#AZ#Ai#BO#Cs#DR#DY#Et#FS#Gt#HS#HY#H`#Hf#Hp#Hv#H|#IW#Ij#IpPPPPPPPPPPP#IvPPPPPPP#Jk#Mx$ b$ i$ qPPP$']P$'f$*_$0x$0{$1O$1}$2Q$2X$2aP$2g$2jP$3W$3[$4S$5b$5g$5}PP$6S$6Y$6^$6a$6e$6i$7e$7|$8e$8i$8l$8o$8y$8|$9Q$9UR!|RoqOXst!Z#d%m&r&t&u&w,s,x2[2_Y!vQ'`-e1o5{Q%tvQ%|yQ&T|Q&j!VS'W!e-]Q'f!iS'l!r!yU*k$|*Z*oQ+o%}S+|&V&WQ,d&dQ-c'_Q-m'gQ-u'mQ0[*qQ1b,OQ1y,eR<{<Y%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_S#q]<V!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU+P%]<s<tQ+t&PQ,f&gQ,m&oQ0x+gQ0}+iQ1Y+uQ2R,kQ3`.gQ5`0|Q5f1TQ6[1zQ7Y3dQ8`5gR9e7['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S!S!nQ!r!v!y!z$|'W'_'`'l'm'n*k*o*q*r-]-c-e-u0[0_1o5{5}%[$ti#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q&X|Q'U!eS'[%i-`Q+t&PQ,P&WQ,f&gQ0n+SQ1Y+uQ1_+{Q2Q,jQ2R,kQ5f1TQ5o1aQ6[1zQ6_1|Q6`2PQ8`5gQ8c5lQ8|6bQ:X8dQ:f8yQ;V:YR<}*ZrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R,h&k&z^OPXYstuvwz!Z!`!g!j!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'b'r(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>R>S[#]WZ#W#Z'X(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ%wxQ%{yW&Q|&V&W,OQ&_!TQ'c!hQ'e!iQ(q#sS+n%|%}Q+r&PQ,_&bQ,c&dS-l'f'gQ.i(rQ1R+oQ1X+uQ1Z+vQ1^+zQ1t,`S1x,d,eQ2|-mQ5e1TQ5i1WQ5n1`Q6Z1yQ8_5gQ8b5kQ8f5pQ:T8^R;T:U!U$zi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y!^%yy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{Q+h%wQ,T&[Q,W&]Q,b&dQ.h(qQ1s,_U1w,c,d,eQ3e.iQ6U1tS6Y1x1yQ8x6Z#f>T#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o>U<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hW%Ti%V*y>PS&[!Q&iQ&]!RQ&^!SU*}%[%d=sR,R&Y%]%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^T)z$u){V+P%]<s<tW'[!e%i*Z-`S(}#y#zQ+c%rQ+y&SS.b(m(nQ1j,XQ5T0kR8i5u'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S$i$^c#Y#e%q%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.|.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vT#TV#U'RkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ'Y!eR2q-]!W!nQ!e!r!v!y!z$|'W'_'`'l'm'n*Z*k*o*q*r-]-c-e-u0[0_1o5{5}R1l,ZnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&y!^Q'v!xS(s#u<^Q+l%zQ,]&_Q,^&aQ-j'dQ-w'oS.r(x=PS0q+X=ZQ1P+mQ1n,[Q2c,zQ2e,{Q2m-WQ2z-kQ2}-oS5Y0r=eQ5a1QS5d1S=fQ6t2oQ6x2{Q6}3SQ8]5bQ9Y6vQ9Z6yQ9^7OR:l9V$d$]c#Y#e%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vS(o#p'iQ)P#zS+b%q.|S.c(n(pR3^.d'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS#q]<VQ&t!XQ&u!YQ&w![Q&x!]R2Z,vQ'a!hQ+e%wQ-h'cS.e(q+hQ2x-gW3b.h.i0w0yQ6w2yW7U3_3a3e5^U9a7V7X7ZU:q9c9d9fS;b:p:sQ;p;cR;x;qU!wQ'`-eT5y1o5{!Q_OXZ`st!V!Z#d#h%e%m&i&k&r&t&u&w(j,s,x.[2[2_]!pQ!r'`-e1o5{T#q]<V%^{OPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S(}#y#zS.b(m(n!s=l$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU$fd)_,mS(p#p'iU*v%R(w4OU0m+O.n7gQ5^0xQ7V3`Q9d7YR:s9em!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}Q't!uS(f#g2US-s'k'wQ/s*]Q0R*jQ3U-vQ4f/tQ4r0TQ4s0UQ4x0^Q7r4`S7}4t4vS8R4y4{Q9r7sQ9v7yQ9{8OQ:Q8TS:{9w9xS;g:|;PS;s;h;iS;{;t;uS<P;|;}R<S<QQ#wbQ's!uS(e#g2US(g#m+WQ+Y%fQ+j%xQ+p&OU-r'k't'wQ.W(fU/r*]*`/wQ0S*jQ0V*lQ1O+kQ1u,aS3R-s-vQ3Z.`S4e/s/tQ4n0PS4q0R0^Q4u0WQ6W1vQ7P3US7q4`4bQ7u4fU7|4r4x4{Q8P4wQ8v6XS9q7r7sQ9u7yQ9}8RQ:O8SQ:c8wQ:y9rS:z9v9xQ;S:QQ;^:dS;f:{;PS;r;g;hS;z;s;uS<O;{;}Q<R<PQ<T<SQ=o=jQ={=tR=|=uV!wQ'`-e%^aOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S#wz!j!r=i$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=o>R%^bOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Q%fj!^%xy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{S&Oz!jQ+k%yQ,a&dW1v,b,c,d,eU6X1w1x1yS8w6Y6ZQ:d8x!r=j$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ=t>QR=u>R%QeOPXYstuvw!Z!`!g!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Y#bWZ#W#Z(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ,n&o!p=k$Z$n)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=n'XU']!e%i*ZR2s-`%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ,m&oQ0x+gQ3`.gQ7Y3dR9e7[!b$Tc#Y%q(S(Y(t(y)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!P<d)^)q-Z.|2k2n3p3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!f$Vc#Y%q(S(Y(t(y)W)X)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!T<f)^)q-Z.|2k2n3p3v3w3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!^$Zc#Y%q(S(Y(t(y)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<WQ4_/kz>S)^)q-Z.|2k2n3p4P4X6u7b7k7l8k9X9g9m9n;W;`=vQ>X>ZR>Y>['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS$oh$pR4U/U'XgOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$kf$qQ$ifS)j$l)nR)v$qT$jf$qT)l$l)n'XhOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$oh$pQ$rhR)u$p%^jOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_!s>Q$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S#glOPXZst!Z!`!o#S#d#o#{$n%m&k&n&o&r&t&u&w&{'T'b)O)s*i+]+g,p,s,x-i.g/V/n0]0l1r2S2T2V2X2[2_2a3d4T4z6T6e6f6i7[8t9T!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^Q+T%aQ/c*Oo4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!U$yi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>YQ*c$zU*l$|*Z*oQ+U%bQ0W*m#f=q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n=r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hQ=w>TQ=x>UQ=y>VR=z>W!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hnoOXst!Z#d%m&r&t&u&w,s,x2[2_S*f${*YQ-R'OQ-S'QR4i/y%[%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q,U&]Q1h,WQ5s1gR8h5tV*n$|*Z*oU*n$|*Z*oT5z1o5{S0P*i/nQ4w0]T8S4z:]Q+j%xQ0V*lQ1O+kQ1u,aQ6W1vQ8v6XQ:c8wR;^:d!U%Oi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Yx*R$v)e*S*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>OS0`*t0a#f<o#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<p<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!d=S(u)c*[*e.j.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[`=T3}7c7f7j9h:t:w;yS=_.l3iT=`7e9k!U%Qi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y|*T$v)e*U*t+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>OS0b*u0c#f<q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!h=U(u)c*[*e.k.l.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[d=V3}7d7e7j9h9i:t:u:w;yS=a.m3jT=b7f9lrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q&f!UR,p&ornOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R&f!UQ,Y&^R1d,RsnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q1p,_S6R1s1tU8p6P6Q6US:_8r8sS;Y:^:aQ;m;ZR;w;nQ&m!VR,i&iR6_1|R:f8yW&Q|&V&W,OR1Z+vQ&r!WR,s&sR,y&xT2],x2_R,}&yQ,|&yR2f,}Q'y!{R-y'ySsOtQ#dXT%ps#dQ#OTR'{#OQ#RUR'}#RQ){$uR/`){Q#UVR(Q#UQ#XWU(W#X(X.QQ(X#YR.Q(YQ-^'YR2r-^Q.u(yS3m.u3nR3n.vQ-e'`R2v-eY!rQ'`-e1o5{R'j!rQ/Q)eR4S/QU#_W%h*YU(_#_(`.RQ(`#`R.R(ZQ-a']R2t-at`OXst!V!Z#d%m&i&k&r&t&u&w,s,x2[2_S#hZ%eU#r`#h.[R.[(jQ(k#jQ.X(gW.a(k.X3X7RQ3X.YR7R3YQ)n$lR/W)nQ$phR)t$pQ$`cU)a$`-|<jQ-|<WR<j)qQ/q*]W4c/q4d7t9sU4d/r/s/tS7t4e4fR9s7u$e*Q$v(u)c)e*[*e*t*u+Q+R+V.l.m.o.p.q/_/g/i/k/v/|0d0e0v1e3f3g3h3}4R4[4g4h4l4|5O5R5S5W5r7]7^7_7`7e7f7h7i7j7p7w7z8U8X8Z9h9i9j9t9|:R:S:t:u:v:w:x:};R;e;j;v;y=p=}>O>Z>[Q/z*eU4k/z4m7xQ4m/|R7x4lS*o$|*ZR0Y*ox*S$v)e*t*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>O!d.j(u)c*[*e.l.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/h*S.j7ca7c3}7e7f7j9h:t:w;yQ0a*tQ3i.lU4}0a3i9kR9k7e|*U$v)e*t*u+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>O!h.k(u)c*[*e.l.m.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/j*U.k7de7d3}7e7f7j9h9i:t:u:w;yQ0c*uQ3j.mU5P0c3j9lR9l7fQ*z%UR0g*zQ5]0vR8Y5]Q+_%kR0u+_Q5v1jS8j5v:[R:[8kQ,[&_R1m,[Q5{1oR8m5{Q1{,fS6]1{8zR8z6_Q1U+rW5h1U5j8a:VQ5j1XQ8a5iR:V8bQ+w&QR1[+wQ2_,xR6m2_YrOXst#dQ&v!ZQ+a%mQ,r&rQ,t&tQ,u&uQ,w&wQ2Y,sS2],x2_R6l2[Q%opQ&z!_Q&}!aQ'P!bQ'R!cQ'q!uQ+`%lQ+l%zQ,Q&XQ,h&mQ-P&|W-p'k's't'wQ-w'oQ0X*nQ1P+mQ1c,PS2O,i,lQ2g-OQ2h-RQ2i-SQ2}-oW3P-r-s-v-xQ5a1QQ5m1_Q5q1eQ6V1uQ6a2QQ6k2ZU6z3O3R3UQ6}3SQ8]5bQ8e5oQ8g5rQ8l5zQ8u6WQ8{6`S9[6{7PQ9^7OQ:W8cQ:b8vQ:g8|Q:n9]Q;U:XQ;]:cQ;a:oQ;l;VR;o;^Q%zyQ'd!iQ'o!uU+m%{%|%}Q-W'VU-k'e'f'gS-o'k'uQ0Q*jS1Q+n+oQ2o-YS2{-l-mQ3S-tS4p0R0UQ5b1RQ6v2uQ6y2|Q7O3TU7{4r4s4vQ9z7}R;O9{S$wi>PR*{%VU%Ui%V>PR0f*yQ$viS(u#v+iS)c$b$cQ)e$dQ*[$xS*e${*YQ*t%OQ*u%QQ+Q%^Q+R%_Q+V%cQ.l<oQ.m<qQ.o<uQ.p<wQ.q<yQ/_)yQ/g*RQ/i*TQ/k*VQ/v*aS/|*g/mQ0d*wQ0e*xl0v+f,V.f1i1q3c6S7W8q9b:`:r;[;dQ1e,SQ3f=SQ3g=UQ3h=XS3}<l<mQ4R/PS4[/d4^Q4g/xQ4h/yQ4l/{Q4|0`Q5O0bQ5R0iQ5S0jQ5W0oQ5r1fQ7]=]Q7^=_Q7_=aQ7`=cQ7e<pQ7f<rQ7h<vQ7i<xQ7j<zQ7p4_Q7w4jQ7z4oQ8U5QQ8X5[Q8Z5_Q9h=YQ9i=TQ9j=VQ9t7vQ9|8QQ:R8VQ:S8[Q:t=^Q:u=`Q:v=bQ:w=dQ:x9pQ:}9yQ;R:PQ;e=gQ;j;QQ;v;kQ;y=hQ=p>PQ=}>XQ>O>YQ>Z>]R>[>^Q+O%]Q.n<sR7g<tnpOXst!Z#d%m&r&t&u&w,s,x2[2_Q!fPS#fZ#oQ&|!`W'h!o*i0]4zQ(P#SQ)Q#{Q)r$nS,l&k&nQ,q&oQ-O&{S-T'T/nQ-g'bQ.x)OQ/[)sQ0s+]Q0y+gQ2W,pQ2y-iQ3a.gQ4W/VQ5U0lQ6Q1rQ6c2SQ6d2TQ6h2VQ6j2XQ6o2aQ7Z3dQ7m4TQ8s6TQ9P6eQ9Q6fQ9S6iQ9f7[Q:a8tR:k9T#[cOPXZst!Z!`!o#d#o#{%m&k&n&o&r&t&u&w&{'T'b)O*i+]+g,p,s,x-i.g/n0]0l1r2S2T2V2X2[2_2a3d4z6T6e6f6i7[8t9TQ#YWQ#eYQ%quQ%svS%uw!gS(S#W(VQ(Y#ZQ(t#uQ(y#xQ)R$OQ)S$PQ)T$QQ)U$RQ)V$SQ)W$TQ)X$UQ)Y$VQ)Z$WQ)[$XQ)^$ZQ)`$_Q)b$aQ)g$eW)q$n)s/V4TQ+d%tQ+x&RS-Z'X2pQ-x'rS-}(T.PQ.S(]Q.U(dQ.s(xQ.v(zQ.z<UQ.|<XQ.}<YQ/O<]Q/b)}Q0p+XQ2k-UQ2n-XQ3O-qQ3V.VQ3k.tQ3p<^Q3q<_Q3r<`Q3s<aQ3t<bQ3u<cQ3v<dQ3w<eQ3x<fQ3y<gQ3z<hQ3{.{Q3|<kQ4P<nQ4Q<{Q4X<iQ5X0rQ5c1SQ6u=OQ6{3QQ7Q3WQ7a3lQ7b=PQ7k=RQ7l=ZQ8k5wQ9X6sQ9]6|Q9g=[Q9m=eQ9n=fQ:o9_Q;W:ZQ;`:mQ<W#SR=v>SR#[WR'Z!el!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}S'V!e-]U*j$|*Z*oS-Y'W'_S0U*k*qQ0^*rQ2u-cQ4v0[R4{0_R({#xQ!fQT-d'`-e]!qQ!r'`-e1o5{Q#p]R'i<VR)f$dY!uQ'`-e1o5{Q'k!rS'u!v!yS'w!z5}S-t'l'mQ-v'nR3T-uT#kZ%eS#jZ%eS%km,oU(g#h#i#lS.Y(h(iQ.^(jQ0t+^Q3Y.ZU3Z.[.]._S7S3[3]R9`7Td#^W#W#Z%h(T(^*Y+Z.T/mr#gZm#h#i#l%e(h(i(j+^.Z.[.]._3[3]7TS*]$x*bQ/t*^Q2U,oQ2l-VQ4`/pQ6q2dQ7s4aQ9W6rT=m'X+[V#aW%h*YU#`W%h*YS(U#W(^U(Z#Z+Z/mS-['X+[T.O(T.TV'^!e%i*ZQ$lfR)x$qT)m$l)nR4V/UT*_$x*bT*h${*YQ0w+fQ1g,VQ3_.fQ5t1iQ6P1qQ7X3cQ8r6SQ9c7WQ:^8qQ:p9bQ;Z:`Q;c:rQ;n;[R;q;dnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&l!VR,h&itmOXst!U!V!Z#d%m&i&r&t&u&w,s,x2[2_R,o&oT%lm,oR1k,XR,g&gQ&U|S+}&V&WR1^,OR+s&PT&p!W&sT&q!W&sT2^,x2_",
        nodeNames: "\u26a0 ArithOp ArithOp ?. JSXStartTag LineComment BlockComment Script Hashbang ExportDeclaration export Star as VariableName String Escape from ; default FunctionDeclaration async function VariableDefinition > < TypeParamList in out const TypeDefinition extends ThisType this LiteralType ArithOp Number BooleanLiteral TemplateType InterpolationEnd Interpolation InterpolationStart NullType null VoidType void TypeofType typeof MemberExpression . PropertyName [ TemplateString Escape Interpolation super RegExp ] ArrayExpression Spread , } { ObjectExpression Property async get set PropertyDefinition Block : NewTarget new NewExpression ) ( ArgList UnaryExpression delete LogicOp BitOp YieldExpression yield AwaitExpression await ParenthesizedExpression ClassExpression class ClassBody MethodDeclaration Decorator @ MemberExpression PrivatePropertyName CallExpression TypeArgList CompareOp < declare Privacy static abstract override PrivatePropertyDefinition PropertyDeclaration readonly accessor Optional TypeAnnotation Equals StaticBlock FunctionExpression ArrowFunction ParamList ParamList ArrayPattern ObjectPattern PatternProperty Privacy readonly Arrow MemberExpression BinaryExpression ArithOp ArithOp ArithOp ArithOp BitOp CompareOp instanceof satisfies CompareOp BitOp BitOp BitOp LogicOp LogicOp ConditionalExpression LogicOp LogicOp AssignmentExpression UpdateOp PostfixExpression CallExpression InstantiationExpression TaggedTemplateExpression DynamicImport import ImportMeta JSXElement JSXSelfCloseEndTag JSXSelfClosingTag JSXIdentifier JSXBuiltin JSXIdentifier JSXNamespacedName JSXMemberExpression JSXSpreadAttribute JSXAttribute JSXAttributeValue JSXEscape JSXEndTag JSXOpenTag JSXFragmentTag JSXText JSXEscape JSXStartCloseTag JSXCloseTag PrefixCast < ArrowFunction TypeParamList SequenceExpression InstantiationExpression KeyofType keyof UniqueType unique ImportType InferredType infer TypeName ParenthesizedType FunctionSignature ParamList NewSignature IndexedType TupleType Label ArrayType ReadonlyType ObjectType MethodType PropertyType IndexSignature PropertyDefinition CallSignature TypePredicate asserts is NewSignature new UnionType LogicOp IntersectionType LogicOp ConditionalType ParameterizedType ClassDeclaration abstract implements type VariableDeclaration let var using TypeAliasDeclaration InterfaceDeclaration interface EnumDeclaration enum EnumBody NamespaceDeclaration namespace module AmbientDeclaration declare GlobalDeclaration global ClassDeclaration ClassBody AmbientFunctionDeclaration ExportGroup VariableName VariableName ImportDeclaration defer ImportGroup ForStatement for ForSpec ForInSpec ForOfSpec of WhileStatement while WithStatement with DoStatement do IfStatement if else SwitchStatement switch SwitchBody CaseLabel case DefaultLabel TryStatement try CatchClause catch FinallyClause finally ReturnStatement return ThrowStatement throw BreakStatement break ContinueStatement continue DebuggerStatement debugger LabeledStatement ExpressionStatement SingleExpression SingleClassItem",
        maxTerm: 380,
        context: jf,
        nodeProps: [
          ["isolate", -8, 5, 6, 14, 37, 39, 51, 53, 55, ""],
          ["group", -26, 9, 17, 19, 68, 207, 211, 215, 216, 218, 221, 224, 234, 237, 243, 245, 247, 249, 252, 258, 264, 266, 268, 270, 272, 274, 275, "Statement", -34, 13, 14, 32, 35, 36, 42, 51, 54, 55, 57, 62, 70, 72, 76, 80, 82, 84, 85, 110, 111, 120, 121, 136, 139, 141, 142, 143, 144, 145, 147, 148, 167, 169, 171, "Expression", -23, 31, 33, 37, 41, 43, 45, 173, 175, 177, 178, 180, 181, 182, 184, 185, 186, 188, 189, 190, 201, 203, 205, 206, "Type", -3, 88, 103, 109, "ClassItem"],
          ["openedBy", 23, "<", 38, "InterpolationStart", 56, "[", 60, "{", 73, "(", 160, "JSXStartCloseTag"],
          ["closedBy", -2, 24, 168, ">", 40, "InterpolationEnd", 50, "]", 61, "}", 74, ")", 165, "JSXEndTag"]
        ],
        propSources: [Nf],
        skippedNodes: [0, 5, 6, 278],
        repeatNodeCount: 37,
        tokenData: "$Fq07[R!bOX%ZXY+gYZ-yZ[+g[]%Z]^.c^p%Zpq+gqr/mrs3cst:_tuEruvJSvwLkwx! Yxy!'iyz!(sz{!)}{|!,q|}!.O}!O!,q!O!P!/Y!P!Q!9j!Q!R#:O!R![#<_![!]#I_!]!^#Jk!^!_#Ku!_!`$![!`!a$$v!a!b$*T!b!c$,r!c!}Er!}#O$-|#O#P$/W#P#Q$4o#Q#R$5y#R#SEr#S#T$7W#T#o$8b#o#p$<r#p#q$=h#q#r$>x#r#s$@U#s$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$I|Er$I|$I}$Dk$I}$JO$Dk$JO$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr(n%d_$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z&j&hT$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c&j&zP;=`<%l&c'|'U]$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!b(SU(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!b(iP;=`<%l'}'|(oP;=`<%l&}'[(y]$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(rp)wU(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)rp*^P;=`<%l)r'[*dP;=`<%l(r#S*nX(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g#S+^P;=`<%l*g(n+dP;=`<%l%Z07[+rq$i&j(Wp(Z!b'|0/lOX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p$f%Z$f$g+g$g#BY%Z#BY#BZ+g#BZ$IS%Z$IS$I_+g$I_$JT%Z$JT$JU+g$JU$KV%Z$KV$KW+g$KW&FU%Z&FU&FV+g&FV;'S%Z;'S;=`+a<%l?HT%Z?HT?HU+g?HUO%Z07[.ST(X#S$i&j'}0/lO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c07[.n_$i&j(Wp(Z!b'}0/lOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)3p/x`$i&j!p),Q(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW1V`#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`2X!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW2d_#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At3l_(V':f$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k(^4r_$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k&z5vX$i&jOr5qrs6cs!^5q!^!_6y!_#o5q#o#p6y#p;'S5q;'S;=`7h<%lO5q&z6jT$d`$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c`6|TOr6yrs7]s;'S6y;'S;=`7b<%lO6y`7bO$d``7eP;=`<%l6y&z7kP;=`<%l5q(^7w]$d`$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!r8uZ(Z!bOY8pYZ6yZr8prs9hsw8pwx6yx#O8p#O#P6y#P;'S8p;'S;=`:R<%lO8p!r9oU$d`(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!r:UP;=`<%l8p(^:[P;=`<%l4k%9[:hh$i&j(Wp(Z!bOY%ZYZ&cZq%Zqr<Srs&}st%ZtuCruw%Zwx(rx!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr(r<__WS$i&j(Wp(Z!bOY<SYZ&cZr<Srs=^sw<Swx@nx!^<S!^!_Bm!_#O<S#O#P>`#P#o<S#o#pBm#p;'S<S;'S;=`Cl<%lO<S(Q=g]WS$i&j(Z!bOY=^YZ&cZw=^wx>`x!^=^!^!_?q!_#O=^#O#P>`#P#o=^#o#p?q#p;'S=^;'S;=`@h<%lO=^&n>gXWS$i&jOY>`YZ&cZ!^>`!^!_?S!_#o>`#o#p?S#p;'S>`;'S;=`?k<%lO>`S?XSWSOY?SZ;'S?S;'S;=`?e<%lO?SS?hP;=`<%l?S&n?nP;=`<%l>`!f?xWWS(Z!bOY?qZw?qwx?Sx#O?q#O#P?S#P;'S?q;'S;=`@b<%lO?q!f@eP;=`<%l?q(Q@kP;=`<%l=^'`@w]WS$i&j(WpOY@nYZ&cZr@nrs>`s!^@n!^!_Ap!_#O@n#O#P>`#P#o@n#o#pAp#p;'S@n;'S;=`Bg<%lO@ntAwWWS(WpOYApZrAprs?Ss#OAp#O#P?S#P;'SAp;'S;=`Ba<%lOAptBdP;=`<%lAp'`BjP;=`<%l@n#WBvYWS(Wp(Z!bOYBmZrBmrs?qswBmwxApx#OBm#O#P?S#P;'SBm;'S;=`Cf<%lOBm#WCiP;=`<%lBm(rCoP;=`<%l<S%9[C}i$i&j(o%1l(Wp(Z!bOY%ZYZ&cZr%Zrs&}st%ZtuCruw%Zwx(rx!Q%Z!Q![Cr![!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr%9[EoP;=`<%lCr07[FRk$i&j(Wp(Z!b$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr+dHRk$i&j(Wp(Z!b$]#tOY%ZYZ&cZr%Zrs&}st%ZtuGvuw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Gv![!^%Z!^!_*g!_!c%Z!c!}Gv!}#O%Z#O#P&c#P#R%Z#R#SGv#S#T%Z#T#oGv#o#p*g#p$g%Z$g;'SGv;'S;=`Iv<%lOGv+dIyP;=`<%lGv07[JPP;=`<%lEr(KWJ_`$i&j(Wp(Z!b#p(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWKl_$i&j$Q(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,#xLva(z+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sv%ZvwM{wx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWNW`$i&j#z(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At! c_(Y';W$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b'l!!i_$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b&z!#mX$i&jOw!#hwx6cx!^!#h!^!_!$Y!_#o!#h#o#p!$Y#p;'S!#h;'S;=`!$r<%lO!#h`!$]TOw!$Ywx7]x;'S!$Y;'S;=`!$l<%lO!$Y`!$oP;=`<%l!$Y&z!$uP;=`<%l!#h'l!%R]$d`$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r!Q!&PZ(WpOY!%zYZ!$YZr!%zrs!$Ysw!%zwx!&rx#O!%z#O#P!$Y#P;'S!%z;'S;=`!']<%lO!%z!Q!&yU$d`(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)r!Q!'`P;=`<%l!%z'l!'fP;=`<%l!!b/5|!'t_!l/.^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#&U!)O_!k!Lf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z-!n!*[b$i&j(Wp(Z!b(U%&f#q(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rxz%Zz{!+d{!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW!+o`$i&j(Wp(Z!b#n(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;x!,|`$i&j(Wp(Z!br+4YOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,$U!.Z_!]+Jf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!/ec$i&j(Wp(Z!b!Q.2^OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!0p!P!Q%Z!Q![!3Y![!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!0ya$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!2O!P!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!2Z_![!L^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!3eg$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!3Y![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S!3Y#S#X%Z#X#Y!4|#Y#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!5Vg$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx{%Z{|!6n|}%Z}!O!6n!O!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!6wc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!8_c$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!9uf$i&j(Wp(Z!b#o(ChOY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcxz!;Zz{#-}{!P!;Z!P!Q#/d!Q!^!;Z!^!_#(i!_!`#7S!`!a#8i!a!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z?O!;fb$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z>^!<w`$i&j(Z!b!X7`OY!<nYZ&cZw!<nwx!=yx!P!<n!P!Q!Eq!Q!^!<n!^!_!Gr!_!}!<n!}#O!KS#O#P!Dy#P#o!<n#o#p!Gr#p;'S!<n;'S;=`!L]<%lO!<n<z!>Q^$i&j!X7`OY!=yYZ&cZ!P!=y!P!Q!>|!Q!^!=y!^!_!@c!_!}!=y!}#O!CW#O#P!Dy#P#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!?Td$i&j!X7`O!^&c!_#W&c#W#X!>|#X#Z&c#Z#[!>|#[#]&c#]#^!>|#^#a&c#a#b!>|#b#g&c#g#h!>|#h#i&c#i#j!>|#j#k!>|#k#m&c#m#n!>|#n#o&c#p;'S&c;'S;=`&w<%lO&c7`!@hX!X7`OY!@cZ!P!@c!P!Q!AT!Q!}!@c!}#O!Ar#O#P!Bq#P;'S!@c;'S;=`!CQ<%lO!@c7`!AYW!X7`#W#X!AT#Z#[!AT#]#^!AT#a#b!AT#g#h!AT#i#j!AT#j#k!AT#m#n!AT7`!AuVOY!ArZ#O!Ar#O#P!B[#P#Q!@c#Q;'S!Ar;'S;=`!Bk<%lO!Ar7`!B_SOY!ArZ;'S!Ar;'S;=`!Bk<%lO!Ar7`!BnP;=`<%l!Ar7`!BtSOY!@cZ;'S!@c;'S;=`!CQ<%lO!@c7`!CTP;=`<%l!@c<z!C][$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#O!CW#O#P!DR#P#Q!=y#Q#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DWX$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DvP;=`<%l!CW<z!EOX$i&jOY!=yYZ&cZ!^!=y!^!_!@c!_#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!EnP;=`<%l!=y>^!Ezl$i&j(Z!b!X7`OY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#W&}#W#X!Eq#X#Z&}#Z#[!Eq#[#]&}#]#^!Eq#^#a&}#a#b!Eq#b#g&}#g#h!Eq#h#i&}#i#j!Eq#j#k!Eq#k#m&}#m#n!Eq#n#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}8r!GyZ(Z!b!X7`OY!GrZw!Grwx!@cx!P!Gr!P!Q!Hl!Q!}!Gr!}#O!JU#O#P!Bq#P;'S!Gr;'S;=`!J|<%lO!Gr8r!Hse(Z!b!X7`OY'}Zw'}x#O'}#P#W'}#W#X!Hl#X#Z'}#Z#[!Hl#[#]'}#]#^!Hl#^#a'}#a#b!Hl#b#g'}#g#h!Hl#h#i'}#i#j!Hl#j#k!Hl#k#m'}#m#n!Hl#n;'S'};'S;=`(f<%lO'}8r!JZX(Z!bOY!JUZw!JUwx!Arx#O!JU#O#P!B[#P#Q!Gr#Q;'S!JU;'S;=`!Jv<%lO!JU8r!JyP;=`<%l!JU8r!KPP;=`<%l!Gr>^!KZ^$i&j(Z!bOY!KSYZ&cZw!KSwx!CWx!^!KS!^!_!JU!_#O!KS#O#P!DR#P#Q!<n#Q#o!KS#o#p!JU#p;'S!KS;'S;=`!LV<%lO!KS>^!LYP;=`<%l!KS>^!L`P;=`<%l!<n=l!Ll`$i&j(Wp!X7`OY!LcYZ&cZr!Lcrs!=ys!P!Lc!P!Q!Mn!Q!^!Lc!^!_# o!_!}!Lc!}#O#%P#O#P!Dy#P#o!Lc#o#p# o#p;'S!Lc;'S;=`#&Y<%lO!Lc=l!Mwl$i&j(Wp!X7`OY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#W(r#W#X!Mn#X#Z(r#Z#[!Mn#[#](r#]#^!Mn#^#a(r#a#b!Mn#b#g(r#g#h!Mn#h#i(r#i#j!Mn#j#k!Mn#k#m(r#m#n!Mn#n#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r8Q# vZ(Wp!X7`OY# oZr# ors!@cs!P# o!P!Q#!i!Q!}# o!}#O#$R#O#P!Bq#P;'S# o;'S;=`#$y<%lO# o8Q#!pe(Wp!X7`OY)rZr)rs#O)r#P#W)r#W#X#!i#X#Z)r#Z#[#!i#[#])r#]#^#!i#^#a)r#a#b#!i#b#g)r#g#h#!i#h#i)r#i#j#!i#j#k#!i#k#m)r#m#n#!i#n;'S)r;'S;=`*Z<%lO)r8Q#$WX(WpOY#$RZr#$Rrs!Ars#O#$R#O#P!B[#P#Q# o#Q;'S#$R;'S;=`#$s<%lO#$R8Q#$vP;=`<%l#$R8Q#$|P;=`<%l# o=l#%W^$i&j(WpOY#%PYZ&cZr#%Prs!CWs!^#%P!^!_#$R!_#O#%P#O#P!DR#P#Q!Lc#Q#o#%P#o#p#$R#p;'S#%P;'S;=`#&S<%lO#%P=l#&VP;=`<%l#%P=l#&]P;=`<%l!Lc?O#&kn$i&j(Wp(Z!b!X7`OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#W%Z#W#X#&`#X#Z%Z#Z#[#&`#[#]%Z#]#^#&`#^#a%Z#a#b#&`#b#g%Z#g#h#&`#h#i%Z#i#j#&`#j#k#&`#k#m%Z#m#n#&`#n#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z9d#(r](Wp(Z!b!X7`OY#(iZr#(irs!Grsw#(iwx# ox!P#(i!P!Q#)k!Q!}#(i!}#O#+`#O#P!Bq#P;'S#(i;'S;=`#,`<%lO#(i9d#)th(Wp(Z!b!X7`OY*gZr*grs'}sw*gwx)rx#O*g#P#W*g#W#X#)k#X#Z*g#Z#[#)k#[#]*g#]#^#)k#^#a*g#a#b#)k#b#g*g#g#h#)k#h#i*g#i#j#)k#j#k#)k#k#m*g#m#n#)k#n;'S*g;'S;=`+Z<%lO*g9d#+gZ(Wp(Z!bOY#+`Zr#+`rs!JUsw#+`wx#$Rx#O#+`#O#P!B[#P#Q#(i#Q;'S#+`;'S;=`#,Y<%lO#+`9d#,]P;=`<%l#+`9d#,cP;=`<%l#(i?O#,o`$i&j(Wp(Z!bOY#,fYZ&cZr#,frs!KSsw#,fwx#%Px!^#,f!^!_#+`!_#O#,f#O#P!DR#P#Q!;Z#Q#o#,f#o#p#+`#p;'S#,f;'S;=`#-q<%lO#,f?O#-tP;=`<%l#,f?O#-zP;=`<%l!;Z07[#.[b$i&j(Wp(Z!b(O0/l!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z07[#/o_$i&j(Wp(Z!bT0/lOY#/dYZ&cZr#/drs#0nsw#/dwx#4Ox!^#/d!^!_#5}!_#O#/d#O#P#1p#P#o#/d#o#p#5}#p;'S#/d;'S;=`#6|<%lO#/d06j#0w]$i&j(Z!bT0/lOY#0nYZ&cZw#0nwx#1px!^#0n!^!_#3R!_#O#0n#O#P#1p#P#o#0n#o#p#3R#p;'S#0n;'S;=`#3x<%lO#0n05W#1wX$i&jT0/lOY#1pYZ&cZ!^#1p!^!_#2d!_#o#1p#o#p#2d#p;'S#1p;'S;=`#2{<%lO#1p0/l#2iST0/lOY#2dZ;'S#2d;'S;=`#2u<%lO#2d0/l#2xP;=`<%l#2d05W#3OP;=`<%l#1p01O#3YW(Z!bT0/lOY#3RZw#3Rwx#2dx#O#3R#O#P#2d#P;'S#3R;'S;=`#3r<%lO#3R01O#3uP;=`<%l#3R06j#3{P;=`<%l#0n05x#4X]$i&j(WpT0/lOY#4OYZ&cZr#4Ors#1ps!^#4O!^!_#5Q!_#O#4O#O#P#1p#P#o#4O#o#p#5Q#p;'S#4O;'S;=`#5w<%lO#4O00^#5XW(WpT0/lOY#5QZr#5Qrs#2ds#O#5Q#O#P#2d#P;'S#5Q;'S;=`#5q<%lO#5Q00^#5tP;=`<%l#5Q05x#5zP;=`<%l#4O01p#6WY(Wp(Z!bT0/lOY#5}Zr#5}rs#3Rsw#5}wx#5Qx#O#5}#O#P#2d#P;'S#5};'S;=`#6v<%lO#5}01p#6yP;=`<%l#5}07[#7PP;=`<%l#/d)3h#7ab$i&j$Q(Ch(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;ZAt#8vb$Z#t$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z'Ad#:Zp$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#U%Z#U#V#?i#V#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#d#Bq#d#l%Z#l#m#Es#m#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#<jk$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#>j_$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#?rd$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#A]f$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Bzc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Dbe$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#E|g$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Gpi$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x#Il_!g$b$i&j$O)Lv(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)[#Jv_al$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f#LS^h#)`#R-<U(Wp(Z!b$n7`OY*gZr*grs'}sw*gwx)rx!P*g!P!Q#MO!Q!^*g!^!_#Mt!_!`$ f!`#O*g#P;'S*g;'S;=`+Z<%lO*g(n#MXX$k&j(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El#M}Z#r(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx!_*g!_!`#Np!`#O*g#P;'S*g;'S;=`+Z<%lO*g(El#NyX$Q(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El$ oX#s(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g*)x$!ga#`*!Y$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`!a$#l!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(K[$#w_#k(Cl$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x$%Vag!*r#s(Ch$f#|$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`$&[!`!a$'f!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$&g_#s(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$'qa#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`!a$(v!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$)R`#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(Kd$*`a(r(Ct$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!a%Z!a!b$+e!b#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$+p`$i&j#{(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z%#`$,}_!|$Ip$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f$.X_!S0,v$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(n$/]Z$i&jO!^$0O!^!_$0f!_#i$0O#i#j$0k#j#l$0O#l#m$2^#m#o$0O#o#p$0f#p;'S$0O;'S;=`$4i<%lO$0O(n$0VT_#S$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c#S$0kO_#S(n$0p[$i&jO!Q&c!Q![$1f![!^&c!_!c&c!c!i$1f!i#T&c#T#Z$1f#Z#o&c#o#p$3|#p;'S&c;'S;=`&w<%lO&c(n$1kZ$i&jO!Q&c!Q![$2^![!^&c!_!c&c!c!i$2^!i#T&c#T#Z$2^#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$2cZ$i&jO!Q&c!Q![$3U![!^&c!_!c&c!c!i$3U!i#T&c#T#Z$3U#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$3ZZ$i&jO!Q&c!Q![$0O![!^&c!_!c&c!c!i$0O!i#T&c#T#Z$0O#Z#o&c#p;'S&c;'S;=`&w<%lO&c#S$4PR!Q![$4Y!c!i$4Y#T#Z$4Y#S$4]S!Q![$4Y!c!i$4Y#T#Z$4Y#q#r$0f(n$4lP;=`<%l$0O#1[$4z_!Y#)l$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$6U`#x(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;p$7c_$i&j(Wp(Z!b(a+4QOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$8qk$i&j(Wp(Z!b(T,2j$_#t(e$I[OY%ZYZ&cZr%Zrs&}st%Ztu$8buw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$8b![!^%Z!^!_*g!_!c%Z!c!}$8b!}#O%Z#O#P&c#P#R%Z#R#S$8b#S#T%Z#T#o$8b#o#p*g#p$g%Z$g;'S$8b;'S;=`$<l<%lO$8b+d$:qk$i&j(Wp(Z!b$_#tOY%ZYZ&cZr%Zrs&}st%Ztu$:fuw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$:f![!^%Z!^!_*g!_!c%Z!c!}$:f!}#O%Z#O#P&c#P#R%Z#R#S$:f#S#T%Z#T#o$:f#o#p*g#p$g%Z$g;'S$:f;'S;=`$<f<%lO$:f+d$<iP;=`<%l$:f07[$<oP;=`<%l$8b#Jf$<{X!_#Hb(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g,#x$=sa(y+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p#q$+e#q;'S%Z;'S;=`+a<%lO%Z)>v$?V_!^(CdvBr$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z?O$@a_!q7`$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$Aq|$i&j(Wp(Z!b'|0/l$]#t(T,2j(e$I[OX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr07[$D|k$i&j(Wp(Z!b'}0/l$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr",
        tokenizers: [Pf, yf, mf, vf, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, Rf, new uf("$S~RRtu[#O#Pg#S#T#|~_P#o#pb~gOx~~jVO#i!P#i#j!U#j#l!P#l#m!q#m;'S!P;'S;=`#v<%lO!P~!UO!U~~!XS!Q![!e!c!i!e#T#Z!e#o#p#Z~!hR!Q![!q!c!i!q#T#Z!q~!tR!Q![!}!c!i!}#T#Z!}~#QR!Q![!P!c!i!P#T#Z!P~#^R!Q![#g!c!i#g#T#Z#g~#jS!Q![#g!c!i#g#T#Z#g#q#r!P~#yP;=`<%l!P~$RO(c~~", 141, 340), new uf("j~RQYZXz{^~^O(Q~~aP!P!Qd~iO(R~~", 25, 323)],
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
          get: ff => Gf[ff] || -1
        }, {
          term: 343,
          get: ff => Zf[ff] || -1
        }, {
          term: 95,
          get: ff => xf[ff] || -1
        }],
        tokenPrec: 15201
      });
    var Wf = If(53282),
      qf = If(53258),
      gf = If(53267),
      pf = If(53256);
    const Ff = [(0, pf.q)("function ${name}(${params}) {\n\t${}\n}", {
        label: "function",
        detail: "definition",
        type: "keyword"
      }), (0, pf.q)("for (let ${index} = 0; ${index} < ${bound}; ${index}++) {\n\t${}\n}", {
        label: "for",
        detail: "loop",
        type: "keyword"
      }), (0, pf.q)("for (let ${name} of ${collection}) {\n\t${}\n}", {
        label: "for",
        detail: "of loop",
        type: "keyword"
      }), (0, pf.q)("do {\n\t${}\n} while (${})", {
        label: "do",
        detail: "loop",
        type: "keyword"
      }), (0, pf.q)("while (${}) {\n\t${}\n}", {
        label: "while",
        detail: "loop",
        type: "keyword"
      }), (0, pf.q)("try {\n\t${}\n} catch (${error}) {\n\t${}\n}", {
        label: "try",
        detail: "/ catch block",
        type: "keyword"
      }), (0, pf.q)("if (${}) {\n\t${}\n}", {
        label: "if",
        detail: "block",
        type: "keyword"
      }), (0, pf.q)("if (${}) {\n\t${}\n} else {\n\t${}\n}", {
        label: "if",
        detail: "/ else block",
        type: "keyword"
      }), (0, pf.q)("class ${name} {\n\tconstructor(${params}) {\n\t\t${}\n\t}\n}", {
        label: "class",
        detail: "definition",
        type: "keyword"
      }), (0, pf.q)('import {${names}} from "${module}"\n${}', {
        label: "import",
        detail: "named",
        type: "keyword"
      }), (0, pf.q)('import ${name} from "${module}"\n${}', {
        label: "import",
        detail: "default",
        type: "keyword"
      })],
      Hf = Ff.concat([(0, pf.q)("interface ${name} {\n\t${}\n}", {
        label: "interface",
        detail: "definition",
        type: "keyword"
      }), (0, pf.q)("type ${name} = ${type}", {
        label: "type",
        detail: "definition",
        type: "keyword"
      }), (0, pf.q)("enum ${name} {\n\t${}\n}", {
        label: "enum",
        detail: "definition",
        type: "keyword"
      })]),
      ft = new bf.r,
      tt = new Set(["Script", "Block", "FunctionExpression", "FunctionDeclaration", "ArrowFunction", "MethodDeclaration", "ForStatement"]);

    function It(ff) {
      return (tf, If) => {
        let bf = tf.node.getChild("VariableDefinition");
        return bf && If(bf, ff), !0
      }
    }
    const bt = ["FunctionDeclaration"],
      et = {
        FunctionDeclaration: It("function"),
        ClassDeclaration: It("class"),
        ClassExpression: () => !0,
        EnumDeclaration: It("constant"),
        TypeAliasDeclaration: It("type"),
        NamespaceDeclaration: It("namespace"),
        VariableDefinition(ff, tf) {
          ff.matchContext(bt) || tf(ff, "variable")
        },
        TypeDefinition(ff, tf) {
          tf(ff, "type")
        },
        __proto__: null
      };

    function Lt(ff, tf) {
      let If = ft.get(tf);
      if (If) return If;
      let ef = [],
        Lf = !0;

      function nf(tf, If) {
        let bf = ff.sliceString(tf.from, tf.to);
        ef.push({
          label: bf,
          type: If
        })
      }
      return tf.cursor(bf.f.IncludeAnonymous).iterate((tf => {
        if (Lf) Lf = !1;
        else if (tf.name) {
          let ff = et[tf.name];
          if (ff && ff(tf, nf) || tt.has(tf.name)) return !1
        } else if (tf.to - tf.from > 8192) {
          for (let If of Lt(ff, tf.node)) ef.push(If);
          return !1
        }
      })), ft.set(tf, ef), ef
    }
    const nt = /^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/,
      Et = ["TemplateString", "String", "RegExp", "LineComment", "BlockComment", "VariableDefinition", "TypeDefinition", "Label", "PropertyDefinition", "PropertyName", "PrivatePropertyDefinition", "PrivatePropertyName", "JSXText", "JSXAttributeValue", "JSXOpenTag", "JSXCloseTag", "JSXSelfClosingTag", ".", "?."];

    function dt(ff) {
      let tf = (0, Wf.mb)(ff.state).resolveInner(ff.pos, -1);
      if (Et.indexOf(tf.name) > -1) return null;
      let If = "VariableName" == tf.name || tf.to - tf.from < 20 && nt.test(ff.state.sliceDoc(tf.from, tf.to));
      if (!If && !ff.explicit) return null;
      let bf = [];
      for (let ef = tf; ef; ef = ef.parent) tt.has(ef.name) && (bf = bf.concat(Lt(ff.state.doc, ef)));
      return {
        options: bf,
        from: If ? tf.from : ff.pos,
        validFor: nt
      }
    }
    const ct = Wf.k.define({
        name: "javascript",
        parser: Mf.configure({
          props: [Wf.Z.add({
            IfStatement: (0, Wf.r)({
              except: /^\s*({|else\b)/
            }),
            TryStatement: (0, Wf.r)({
              except: /^\s*({|catch\b|finally\b)/
            }),
            LabeledStatement: Wf.z,
            SwitchBody: ff => {
              let tf = ff.textAfter,
                If = /^\s*\}/.test(tf),
                bf = /^\s*(case|default)\b/.test(tf);
              return ff.baseIndent + (If ? 0 : bf ? 1 : 2) * ff.unit
            },
            Block: (0, Wf.v)({
              closing: "}"
            }),
            ArrowFunction: ff => ff.baseIndent + ff.unit,
            "TemplateString BlockComment": () => null,
            "Statement Property": (0, Wf.r)({
              except: /^\s*{/
            }),
            JSXElement(ff) {
              let tf = /^\s*<\//.test(ff.textAfter);
              return ff.lineIndent(ff.node.from) + (tf ? 0 : ff.unit)
            },
            JSXEscape(ff) {
              let tf = /\s*\}/.test(ff.textAfter);
              return ff.lineIndent(ff.node.from) + (tf ? 0 : ff.unit)
            },
            "JSXOpenTag JSXSelfClosingTag": ff => ff.column(ff.node.from) + ff.unit
          }), Wf.L.add({
            "Block ClassBody SwitchBody EnumBody ObjectExpression ArrayExpression ObjectType": Wf.G,
            BlockComment: ff => ({
              from: ff.from + 2,
              to: ff.to - 2
            }),
            JSXElement(ff) {
              let tf = ff.firstChild;
              if (!tf || "JSXSelfClosingTag" == tf.name) return null;
              let If = ff.lastChild;
              return {
                from: tf.to,
                to: If.type.isError ? ff.to : If.from
              }
            },
            "JSXSelfClosingTag JSXOpenTag"(ff) {
              var tf;
              let If = null === (tf = ff.firstChild) || void 0 === tf ? void 0 : tf.nextSibling,
                bf = ff.lastChild;
              return !If || If.type.isError ? null : {
                from: If.to,
                to: bf.type.isError ? ff.to : bf.from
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
      st = {
        test: ff => /^JSX/.test(ff.name),
        facet: (0, Wf.u)({
          commentTokens: {
            block: {
              open: "{/*",
              close: "*/}"
            }
          }
        })
      },
      Dt = ct.configure({
        dialect: "ts"
      }, "typescript"),
      zt = ct.configure({
        dialect: "jsx",
        props: [Wf.gb.add((ff => ff.isTop ? [st] : void 0))]
      }),
      ut = ct.configure({
        dialect: "jsx ts",
        props: [Wf.gb.add((ff => ff.isTop ? [st] : void 0))]
      }, "typescript");
    let Xt = ff => ({
      label: ff,
      type: "keyword"
    });
    const ot = "break case const continue default delete export extends false finally in instanceof let new return static super switch this throw true typeof var yield".split(" ").map(Xt),
      Ct = ot.concat(["declare", "implements", "private", "protected", "public"].map(Xt));

    function wt() {
      let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        tf = ff.jsx ? ff.typescript ? ut : zt : ff.typescript ? Dt : ct,
        If = ff.typescript ? Hf.concat(Ct) : Ff.concat(ot);
      return new Wf.n(tf, [ct.data.of({
        autocomplete: (0, pf.p)(Et, (0, pf.l)(If))
      }), ct.data.of({
        autocomplete: dt
      }), ff.jsx ? rt : []])
    }

    function Ut(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ff.length;
      for (let bf = null === tf || void 0 === tf ? void 0 : tf.firstChild; bf; bf = bf.nextSibling)
        if ("JSXIdentifier" == bf.name || "JSXBuiltin" == bf.name || "JSXNamespacedName" == bf.name || "JSXMemberExpression" == bf.name) return ff.sliceString(bf.from, Math.min(bf.to, If));
      return ""
    }
    const Jt = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      rt = gf.f.inputHandler.of(((ff, tf, If, bf, ef) => {
        if ((Jt ? ff.composing : ff.compositionStarted) || ff.state.readOnly || tf != If || ">" != bf && "/" != bf || !ct.isActiveAt(ff.state, tf, -1)) return !1;
        let Lf = ef(),
          {
            state: nf
          } = Lf,
          Ef = nf.changeByRange((ff => {
            var tf;
            let If, {
                head: ef
              } = ff,
              Lf = (0, Wf.mb)(nf).resolveInner(ef - 1, -1);
            if ("JSXStartTag" == Lf.name && (Lf = Lf.parent), nf.doc.sliceString(ef - 1, ef) != bf || "JSXAttributeValue" == Lf.name && Lf.to > ef);
            else {
              if (">" == bf && "JSXFragmentTag" == Lf.name) return {
                range: ff,
                changes: {
                  from: ef,
                  insert: "</>"
                }
              };
              if ("/" == bf && "JSXStartCloseTag" == Lf.name) {
                let ff = Lf.parent,
                  bf = ff.parent;
                if (bf && ff.from == ef - 2 && ((If = Ut(nf.doc, bf.firstChild, ef)) || "JSXFragmentTag" == (null === (tf = bf.firstChild) || void 0 === tf ? void 0 : tf.name))) {
                  let ff = `${If}>`;
                  return {
                    range: qf.k.cursor(ef + ff.length, -1),
                    changes: {
                      from: ef,
                      insert: ff
                    }
                  }
                }
              } else if (">" == bf) {
                let tf = function(ff) {
                  for (;;) {
                    if ("JSXOpenTag" == ff.name || "JSXSelfClosingTag" == ff.name || "JSXFragmentTag" == ff.name) return ff;
                    if ("JSXEscape" == ff.name || !ff.parent) return null;
                    ff = ff.parent
                  }
                }(Lf);
                if (tf && "JSXOpenTag" == tf.name && !/^\/?>|^<\//.test(nf.doc.sliceString(ef, ef + 2)) && (If = Ut(nf.doc, tf, ef))) return {
                  range: ff,
                  changes: {
                    from: ef,
                    insert: `</${If}>`
                  }
                }
              }
            }
            return {
              range: ff
            }
          }));
        return !Ef.changes.empty && (ff.dispatch([Lf, nf.update(Ef, {
          userEvent: "input.complete",
          scrollIntoView: !0
        })]), !0)
      }))
  },
  53282: (ff, tf, If) => {
    If.d(tf, {
      C: () => rt,
      G: () => Ff,
      J: () => Dt,
      L: () => pf,
      O: () => wf,
      S: () => Sf,
      W: () => jf,
      Z: () => Pf,
      ab: () => qf,
      cb: () => Vf,
      db: () => Af,
      e: () => Ot,
      eb: () => it,
      gb: () => Df,
      h: () => Rf,
      k: () => Xf,
      kb: () => Bt,
      lb: () => Cf,
      mb: () => of,
      n: () => Qf,
      q: () => Nt,
      r: () => Mf,
      s: () => At,
      u: () => sf,
      v: () => Gf,
      z: () => xf
    });
    var bf, ef = If(53284),
      Lf = If(53258),
      nf = If(53267),
      Ef = If(53290),
      af = If(53271);
    const df = new ef.j;

    function sf(ff) {
      return Lf.p.define({
        combine: ff ? tf => tf.concat(ff) : void 0
      })
    }
    const Df = new ef.j;
    class zf {
      constructor(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this.data = ff, this.name = bf, Lf.l.prototype.hasOwnProperty("tree") || Object.defineProperty(Lf.l.prototype, "tree", {
          get() {
            return of(this)
          }
        }), this.parser = tf, this.extension = [Bf.of(this), Lf.l.languageData.of(((ff, tf, If) => {
          let bf = uf(ff, tf, If),
            ef = bf.type.prop(df);
          if (!ef) return [];
          let Lf = ff.facet(ef),
            nf = bf.type.prop(Df);
          if (nf) {
            let ef = bf.resolve(tf - bf.from, If);
            for (let tf of nf)
              if (tf.test(ef, ff)) {
                let If = ff.facet(tf.facet);
                return "replace" == tf.type ? If : If.concat(Lf)
              }
          }
          return Lf
        }))].concat(If)
      }
      isActiveAt(ff, tf) {
        return uf(ff, tf, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1).type.prop(df) == this.data
      }
      findRegions(ff) {
        let tf = ff.facet(Bf);
        if ((null === tf || void 0 === tf ? void 0 : tf.data) == this.data) return [{
          from: 0,
          to: ff.doc.length
        }];
        if (!tf || !tf.allowsNesting) return [];
        let If = [],
          bf = (ff, tf) => {
            if (ff.prop(df) == this.data) return void If.push({
              from: tf,
              to: tf + ff.length
            });
            let Lf = ff.prop(ef.j.mounted);
            if (Lf) {
              if (Lf.tree.prop(df) == this.data) {
                if (Lf.overlay)
                  for (let ff of Lf.overlay) If.push({
                    from: ff.from + tf,
                    to: ff.to + tf
                  });
                else If.push({
                  from: tf,
                  to: tf + ff.length
                });
                return
              }
              if (Lf.overlay) {
                let ff = If.length;
                if (bf(Lf.tree, Lf.overlay[0].from + tf), If.length > ff) return
              }
            }
            for (let If = 0; If < ff.children.length; If++) {
              let Lf = ff.children[If];
              Lf instanceof ef.v && bf(Lf, ff.positions[If] + tf)
            }
          };
        return bf(of(ff), 0), If
      }
      get allowsNesting() {
        return !0
      }
    }

    function uf(ff, tf, If) {
      let bf = ff.facet(Bf),
        Lf = of(ff).topNode;
      if (!bf || bf.allowsNesting)
        for (let nf = Lf; nf; nf = nf.enter(tf, If, ef.f.ExcludeBuffers | ef.f.EnterBracketed)) nf.type.isTop && (Lf = nf);
      return Lf
    }
    zf.setState = Lf.F.define();
    class Xf extends zf {
      constructor(ff, tf, If) {
        super(ff, tf, [], If), this.parser = tf
      }
      static define(ff) {
        let tf = sf(ff.languageData);
        return new Xf(tf, ff.parser.configure({
          props: [df.add((ff => ff.isTop ? tf : void 0))]
        }), ff.name)
      }
      configure(ff, tf) {
        return new Xf(this.data, this.parser.configure(ff), tf || this.name)
      }
      get allowsNesting() {
        return this.parser.hasWrappers()
      }
    }

    function of(ff) {
      let tf = ff.field(zf.state, !1);
      return tf ? tf.tree : ef.v.empty
    }

    function Cf(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ff.doc.length;
      var If;
      return (null === (If = ff.field(zf.state, !1)) || void 0 === If ? void 0 : If.context.isDone(tf)) || !1
    }

    function wf(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ff.viewport.to,
        If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        bf = function(ff, tf) {
          let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
          var bf;
          let ef = null === (bf = ff.field(zf.state, !1)) || void 0 === bf ? void 0 : bf.context;
          if (!ef) return null;
          let Lf = ef.viewport;
          ef.updateViewport({
            from: 0,
            to: tf
          });
          let nf = ef.isDone(tf) || ef.work(If, tf) ? ef.tree : null;
          return ef.updateViewport(Lf), nf
        }(ff.state, tf, If);
      return bf != of(ff.state) && ff.dispatch({}), !!bf
    }
    class Uf {
      constructor(ff) {
        this.doc = ff, this.cursorPos = 0, this.string = "", this.cursor = ff.iter()
      }
      get length() {
        return this.doc.length
      }
      syncTo(ff) {
        return this.string = this.cursor.next(ff - this.cursorPos).value, this.cursorPos = ff + this.string.length, this.cursorPos - this.string.length
      }
      chunk(ff) {
        return this.syncTo(ff), this.string
      }
      get lineChunks() {
        return !0
      }
      read(ff, tf) {
        let If = this.cursorPos - this.string.length;
        return ff < If || tf >= this.cursorPos ? this.doc.sliceString(ff, tf) : this.string.slice(ff - If, tf - If)
      }
    }
    let Jf = null;
    class rf {
      constructor(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          bf = arguments.length > 3 ? arguments[3] : void 0,
          ef = arguments.length > 4 ? arguments[4] : void 0,
          Lf = arguments.length > 5 ? arguments[5] : void 0,
          nf = arguments.length > 6 ? arguments[6] : void 0,
          Ef = arguments.length > 7 ? arguments[7] : void 0;
        this.parser = ff, this.state = tf, this.fragments = If, this.tree = bf, this.treeLen = ef, this.viewport = Lf, this.skipped = nf, this.scheduleOn = Ef, this.parse = null, this.tempSkipped = []
      }
      static create(ff, tf, If) {
        return new rf(ff, tf, [], ef.v.empty, 0, If, [], null)
      }
      startParse() {
        return this.parser.startParse(new Uf(this.state.doc), this.fragments)
      }
      work(ff, tf) {
        return null != tf && tf >= this.state.doc.length && (tf = void 0), this.tree != ef.v.empty && this.isDone(null !== tf && void 0 !== tf ? tf : this.state.doc.length) ? (this.takeTree(), !0) : this.withContext((() => {
          var If;
          if ("number" == typeof ff) {
            let tf = Date.now() + ff;
            ff = () => Date.now() > tf
          }
          for (this.parse || (this.parse = this.startParse()), null != tf && (null == this.parse.stoppedAt || this.parse.stoppedAt > tf) && tf < this.state.doc.length && this.parse.stopAt(tf);;) {
            let bf = this.parse.advance();
            if (bf) {
              if (this.fragments = this.withoutTempSkipped(ef.t.addTree(bf, this.fragments, null != this.parse.stoppedAt)), this.treeLen = null !== (If = this.parse.stoppedAt) && void 0 !== If ? If : this.state.doc.length, this.tree = bf, this.parse = null, !(this.treeLen < (null !== tf && void 0 !== tf ? tf : this.state.doc.length))) return !0;
              this.parse = this.startParse()
            }
            if (ff()) return !1
          }
        }))
      }
      takeTree() {
        let ff, tf;
        this.parse && (ff = this.parse.parsedPos) >= this.treeLen && ((null == this.parse.stoppedAt || this.parse.stoppedAt > ff) && this.parse.stopAt(ff), this.withContext((() => {
          for (; !(tf = this.parse.advance()););
        })), this.treeLen = ff, this.tree = tf, this.fragments = this.withoutTempSkipped(ef.t.addTree(this.tree, this.fragments, !0)), this.parse = null)
      }
      withContext(ff) {
        let tf = Jf;
        Jf = this;
        try {
          return ff()
        } finally {
          Jf = tf
        }
      }
      withoutTempSkipped(ff) {
        for (let tf; tf = this.tempSkipped.pop();) ff = Tf(ff, tf.from, tf.to);
        return ff
      }
      changes(ff, tf) {
        let {
          fragments: If,
          tree: bf,
          treeLen: Lf,
          viewport: nf,
          skipped: Ef
        } = this;
        if (this.takeTree(), !ff.empty) {
          let tf = [];
          if (ff.iterChangedRanges(((ff, If, bf, ef) => tf.push({
              fromA: ff,
              toA: If,
              fromB: bf,
              toB: ef
            }))), If = ef.t.applyChanges(If, tf), bf = ef.v.empty, Lf = 0, nf = {
              from: ff.mapPos(nf.from, -1),
              to: ff.mapPos(nf.to, 1)
            }, this.skipped.length) {
            Ef = [];
            for (let tf of this.skipped) {
              let If = ff.mapPos(tf.from, 1),
                bf = ff.mapPos(tf.to, -1);
              If < bf && Ef.push({
                from: If,
                to: bf
              })
            }
          }
        }
        return new rf(this.parser, tf, If, bf, Lf, nf, Ef, this.scheduleOn)
      }
      updateViewport(ff) {
        if (this.viewport.from == ff.from && this.viewport.to == ff.to) return !1;
        this.viewport = ff;
        let tf = this.skipped.length;
        for (let If = 0; If < this.skipped.length; If++) {
          let {
            from: tf,
            to: bf
          } = this.skipped[If];
          tf < ff.to && bf > ff.from && (this.fragments = Tf(this.fragments, tf, bf), this.skipped.splice(If--, 1))
        }
        return !(this.skipped.length >= tf) && (this.reset(), !0)
      }
      reset() {
        this.parse && (this.takeTree(), this.parse = null)
      }
      skipUntilInView(ff, tf) {
        this.skipped.push({
          from: ff,
          to: tf
        })
      }
      static getSkippingParser(ff) {
        return new class extends ef.s {
          createParse(tf, If, bf) {
            let Lf = bf[0].from,
              nf = bf[bf.length - 1].to;
            return {
              parsedPos: Lf,
              advance() {
                let tf = Jf;
                if (tf) {
                  for (let ff of bf) tf.tempSkipped.push(ff);
                  ff && (tf.scheduleOn = tf.scheduleOn ? Promise.all([tf.scheduleOn, ff]) : ff)
                }
                return this.parsedPos = nf, new ef.v(ef.o.none, [], [], nf - Lf)
              },
              stoppedAt: null,
              stopAt() {}
            }
          }
        }
      }
      isDone(ff) {
        ff = Math.min(ff, this.state.doc.length);
        let tf = this.fragments;
        return this.treeLen >= ff && tf.length && 0 == tf[0].from && tf[0].to >= ff
      }
      static get() {
        return Jf
      }
    }

    function Tf(ff, tf, If) {
      return ef.t.applyChanges(ff, [{
        fromA: tf,
        toA: If,
        fromB: tf,
        toB: If
      }])
    }
    class Of {
      constructor(ff) {
        this.context = ff, this.tree = ff.tree
      }
      apply(ff) {
        if (!ff.docChanged && this.tree == this.context.tree) return this;
        let tf = this.context.changes(ff.changes, ff.state),
          If = this.context.treeLen == ff.startState.doc.length ? void 0 : Math.max(ff.changes.mapPos(this.context.treeLen), tf.viewport.to);
        return tf.work(20, If) || tf.takeTree(), new Of(tf)
      }
      static init(ff) {
        let tf = Math.min(3e3, ff.doc.length),
          If = rf.create(ff.facet(Bf).parser, ff, {
            from: 0,
            to: tf
          });
        return If.work(20, tf) || If.takeTree(), new Of(If)
      }
    }
    zf.state = Lf.G.define({
      create: Of.init,
      update(ff, tf) {
        for (let If of tf.effects)
          if (If.is(zf.setState)) return If.value;
        return tf.startState.facet(Bf) != tf.state.facet(Bf) ? Of.init(tf.state) : ff.apply(tf)
      }
    });
    let kf = ff => {
      let tf = setTimeout((() => ff()), 500);
      return () => clearTimeout(tf)
    };
    "undefined" != typeof requestIdleCallback && (kf = ff => {
      let tf = -1,
        If = setTimeout((() => {
          tf = requestIdleCallback(ff, {
            timeout: 400
          })
        }), 100);
      return () => tf < 0 ? clearTimeout(If) : cancelIdleCallback(tf)
    });
    const Kf = "undefined" != typeof navigator && (null === (bf = navigator.scheduling) || void 0 === bf ? void 0 : bf.isInputPending) ? () => navigator.scheduling.isInputPending() : null,
      lf = nf.k.fromClass(class {
        constructor(ff) {
          this.view = ff, this.working = null, this.workScheduled = 0, this.chunkEnd = -1, this.chunkBudget = -1, this.work = this.work.bind(this), this.scheduleWork()
        }
        update(ff) {
          let tf = this.view.state.field(zf.state).context;
          (tf.updateViewport(ff.view.viewport) || this.view.viewport.to > tf.treeLen) && this.scheduleWork(), (ff.docChanged || ff.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()), this.checkAsyncSchedule(tf)
        }
        scheduleWork() {
          if (this.working) return;
          let {
            state: ff
          } = this.view, tf = ff.field(zf.state);
          tf.tree == tf.context.tree && tf.context.isDone(ff.doc.length) || (this.working = kf(this.work))
        }
        work(ff) {
          this.working = null;
          let tf = Date.now();
          if (this.chunkEnd < tf && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = tf + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0) return;
          let {
            state: If,
            viewport: {
              to: bf
            }
          } = this.view, ef = If.field(zf.state);
          if (ef.tree == ef.context.tree && ef.context.isDone(bf + 1e5)) return;
          let Lf = Date.now() + Math.min(this.chunkBudget, 100, ff && !Kf ? Math.max(25, ff.timeRemaining() - 5) : 1e9),
            nf = ef.context.treeLen < bf && If.doc.length > bf + 1e3,
            Ef = ef.context.work((() => Kf && Kf() || Date.now() > Lf), bf + (nf ? 0 : 1e5));
          this.chunkBudget -= Date.now() - tf, (Ef || this.chunkBudget <= 0) && (ef.context.takeTree(), this.view.dispatch({
            effects: zf.setState.of(new Of(ef.context))
          })), this.chunkBudget > 0 && (!Ef || nf) && this.scheduleWork(), this.checkAsyncSchedule(ef.context)
        }
        checkAsyncSchedule(ff) {
          ff.scheduleOn && (this.workScheduled++, ff.scheduleOn.then((() => this.scheduleWork())).catch((ff => (0, nf.Q)(this.view.state, ff))).then((() => this.workScheduled--)), ff.scheduleOn = null)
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
      Bf = Lf.p.define({
        combine: ff => ff.length ? ff[0] : null,
        enables: ff => [zf.state, lf, nf.f.contentAttributes.compute([ff], (tf => {
          let If = tf.facet(ff);
          return If && If.name ? {
            "data-language": If.name
          } : {}
        }))]
      });
    class Qf {
      constructor(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        this.language = ff, this.support = tf, this.extension = [ff, tf]
      }
    }
    const Yf = Lf.p.define(),
      Af = Lf.p.define({
        combine: ff => {
          if (!ff.length) return "  ";
          let tf = ff[0];
          if (!tf || /\S/.test(tf) || Array.from(tf).some((ff => ff != tf[0]))) throw new Error("Invalid indent unit: " + JSON.stringify(ff[0]));
          return tf
        }
      });

    function Sf(ff) {
      let tf = ff.facet(Af);
      return 9 == tf.charCodeAt(0) ? ff.tabSize * tf.length : tf.length
    }

    function Vf(ff, tf) {
      let If = "",
        bf = ff.tabSize,
        ef = ff.facet(Af)[0];
      if ("\t" == ef) {
        for (; tf >= bf;) If += "\t", tf -= bf;
        ef = " "
      }
      for (let Lf = 0; Lf < tf; Lf++) If += ef;
      return If
    }

    function jf(ff, tf) {
      ff instanceof Lf.l && (ff = new Rf(ff));
      for (let bf of ff.state.facet(Yf)) {
        let If = bf(ff, tf);
        if (void 0 !== If) return If
      }
      let If = of(ff.state);
      return If.length >= tf ? function(ff, tf, If) {
        let bf = tf.resolveStack(If),
          ef = tf.resolveInner(If, -1).resolve(If, 0).enterUnfinishedNodesBefore(If);
        if (ef != bf.node) {
          let ff = [];
          for (let tf = ef; tf && !(tf.from < bf.node.from || tf.to > bf.node.to || tf.from == bf.node.from && tf.type == bf.node.type); tf = tf.parent) ff.push(tf);
          for (let tf = ff.length - 1; tf >= 0; tf--) bf = {
            node: ff[tf],
            next: bf
          }
        }
        return yf(bf, ff, If)
      }(ff, If, tf) : null
    }
    class Rf {
      constructor(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.state = ff, this.options = tf, this.unit = Sf(ff)
      }
      lineAt(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          If = this.state.doc.lineAt(ff),
          {
            simulateBreak: bf,
            simulateDoubleBreak: ef
          } = this.options;
        return null != bf && bf >= If.from && bf <= If.to ? ef && bf == ff ? {
          text: "",
          from: ff
        } : (tf < 0 ? bf < ff : bf <= ff) ? {
          text: If.text.slice(bf - If.from),
          from: bf
        } : {
          text: If.text.slice(0, bf - If.from),
          from: If.from
        } : If
      }
      textAfterPos(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        if (this.options.simulateDoubleBreak && ff == this.options.simulateBreak) return "";
        let {
          text: If,
          from: bf
        } = this.lineAt(ff, tf);
        return If.slice(ff - bf, Math.min(If.length, ff + 100 - bf))
      }
      column(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: If,
            from: bf
          } = this.lineAt(ff, tf),
          ef = this.countColumn(If, ff - bf),
          Lf = this.options.overrideIndentation ? this.options.overrideIndentation(bf) : -1;
        return Lf > -1 && (ef += Lf - this.countColumn(If, If.search(/\S|$/))), ef
      }
      countColumn(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ff.length;
        return (0, Lf.V)(ff, this.state.tabSize, tf)
      }
      lineIndent(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: If,
            from: bf
          } = this.lineAt(ff, tf),
          ef = this.options.overrideIndentation;
        if (ef) {
          let ff = ef(bf);
          if (ff > -1) return ff
        }
        return this.countColumn(If, If.search(/\S|$/))
      }
      get simulatedBreak() {
        return this.options.simulateBreak || null
      }
    }
    const Pf = new ef.j;

    function yf(ff, tf, If) {
      for (let bf = ff; bf; bf = bf.next) {
        let ff = mf(bf.node);
        if (ff) return ff(vf.create(tf, If, bf))
      }
      return 0
    }

    function mf(ff) {
      let tf = ff.type.prop(Pf);
      if (tf) return tf;
      let If, bf = ff.firstChild;
      if (bf && (If = bf.type.prop(ef.j.closedBy))) {
        let tf = ff.lastChild,
          bf = tf && If.indexOf(tf.name) > -1;
        return ff => Zf(ff, !0, 1, void 0, bf && ! function(ff) {
          return ff.pos == ff.options.simulateBreak && ff.options.simulateDoubleBreak
        }(ff) ? tf.from : void 0)
      }
      return null == ff.parent ? hf : null
    }

    function hf() {
      return 0
    }
    class vf extends Rf {
      constructor(ff, tf, If) {
        super(ff.state, ff.options), this.base = ff, this.pos = tf, this.context = If
      }
      get node() {
        return this.context.node
      }
      static create(ff, tf, If) {
        return new vf(ff, tf, If)
      }
      get textAfter() {
        return this.textAfterPos(this.pos)
      }
      get baseIndent() {
        return this.baseIndentFor(this.node)
      }
      baseIndentFor(ff) {
        let tf = this.state.doc.lineAt(ff.from);
        for (;;) {
          let If = ff.resolve(tf.from);
          for (; If.parent && If.parent.from == If.from;) If = If.parent;
          if (Nf(If, ff)) break;
          tf = this.state.doc.lineAt(If.from)
        }
        return this.lineIndent(tf.from)
      }
      continue () {
        return yf(this.context.next, this.base, this.pos)
      }
    }

    function Nf(ff, tf) {
      for (let If = tf; If; If = If.parent)
        if (ff == If) return !0;
      return !1
    }

    function Gf(ff) {
      let {
        closing: tf,
        align: If = !0,
        units: bf = 1
      } = ff;
      return ff => Zf(ff, If, bf, tf)
    }

    function Zf(ff, tf, If, bf, ef) {
      let Lf = ff.textAfter,
        nf = Lf.match(/^\s*/)[0].length,
        Ef = bf && Lf.slice(nf, nf + bf.length) == bf || ef == ff.pos + nf,
        af = tf ? function(ff) {
          let tf = ff.node,
            If = tf.childAfter(tf.from),
            bf = tf.lastChild;
          if (!If) return null;
          let ef = ff.options.simulateBreak,
            Lf = ff.state.doc.lineAt(If.from),
            nf = null == ef || ef <= Lf.from ? Lf.to : Math.min(Lf.to, ef);
          for (let Ef = If.to;;) {
            let ff = tf.childAfter(Ef);
            if (!ff || ff == bf) return null;
            if (!ff.type.isSkipped) {
              if (ff.from >= nf) return null;
              let tf = /^ */.exec(Lf.text.slice(If.to - Lf.from))[0].length;
              return {
                from: If.from,
                to: If.to + tf
              }
            }
            Ef = ff.to
          }
        }(ff) : null;
      return af ? Ef ? ff.column(af.from) : ff.column(af.to) : ff.baseIndent + (Ef ? 0 : ff.unit * If)
    }
    const xf = ff => ff.baseIndent;

    function Mf() {
      let {
        except: ff,
        units: tf = 1
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return If => {
        let bf = ff && ff.test(If.textAfter);
        return If.baseIndent + (bf ? 0 : tf * If.unit)
      }
    }
    const Wf = 200;

    function qf() {
      return Lf.l.transactionFilter.of((ff => {
        if (!ff.docChanged || !ff.isUserEvent("input.type") && !ff.isUserEvent("input.complete")) return ff;
        let tf = ff.startState.languageDataAt("indentOnInput", ff.startState.selection.main.head);
        if (!tf.length) return ff;
        let If = ff.newDoc,
          {
            head: bf
          } = ff.newSelection.main,
          ef = If.lineAt(bf);
        if (bf > ef.from + Wf) return ff;
        let Lf = If.sliceString(ef.from, bf);
        if (!tf.some((ff => ff.test(Lf)))) return ff;
        let {
          state: nf
        } = ff, Ef = -1, af = [];
        for (let {
            head: df
          }
          of nf.selection.zD) {
          let ff = nf.doc.lineAt(df);
          if (ff.from == Ef) continue;
          Ef = ff.from;
          let tf = jf(nf, ff.from);
          if (null == tf) continue;
          let If = /^\s*/.exec(ff.text)[0],
            bf = Vf(nf, tf);
          If != bf && af.push({
            from: ff.from,
            to: ff.from + If.length,
            insert: bf
          })
        }
        return af.length ? [ff, {
          changes: af,
          sequential: !0
        }] : ff
      }))
    }
    const gf = Lf.p.define(),
      pf = new ef.j;

    function Ff(ff) {
      let tf = ff.firstChild,
        If = ff.lastChild;
      return tf && tf.to < If.from ? {
        from: tf.to,
        to: If.type.isError ? ff.to : If.from
      } : null
    }

    function Hf(ff) {
      let tf = ff.lastChild;
      return tf && tf.to == ff.to && tf.type.isError
    }

    function ft(ff, tf, If) {
      for (let bf of ff.facet(gf)) {
        let ef = bf(ff, tf, If);
        if (ef) return ef
      }
      return function(ff, tf, If) {
        let bf = of(ff);
        if (bf.length < If) return null;
        let ef = null;
        for (let Lf = bf.resolveStack(If, 1); Lf; Lf = Lf.next) {
          let nf = Lf.node;
          if (nf.to <= If || nf.from > If) continue;
          if (ef && nf.from < tf) break;
          let Ef = nf.type.prop(pf);
          if (Ef && (nf.to < bf.length - 50 || bf.length == ff.doc.length || !Hf(nf))) {
            let bf = Ef(nf, ff);
            bf && bf.from <= If && bf.from >= tf && bf.to > If && (ef = bf)
          }
        }
        return ef
      }(ff, tf, If)
    }

    function tt(ff, tf) {
      let If = tf.mapPos(ff.from, 1),
        bf = tf.mapPos(ff.to, -1);
      return If >= bf ? void 0 : {
        from: If,
        to: bf
      }
    }
    const It = Lf.F.define({
        map: tt
      }),
      bt = Lf.F.define({
        map: tt
      });

    function et(ff) {
      let tf = [];
      for (let {
          head: If
        }
        of ff.state.selection.zD) tf.some((ff => ff.from <= If && ff.to >= If)) || tf.push(ff.lineBlockAt(If));
      return tf
    }
    const Lt = Lf.G.define({
      create: () => nf.b.none,
      update(ff, tf) {
        tf.isUserEvent("delete") && tf.changes.iterChangedRanges(((tf, If) => ff = nt(ff, tf, If))), ff = ff.map(tf.changes);
        for (let If of tf.effects)
          if (If.is(It) && !dt(ff, If.value.from, If.value.to)) {
            let {
              preparePlaceholder: bf
            } = tf.state.facet(ut), ef = bf ? nf.b.replace({
              widget: new wt(bf(tf.state, If.value))
            }) : Ct;
            ff = ff.update({
              add: [ef.range(If.value.from, If.value.to)]
            })
          } else If.is(bt) && (ff = ff.update({
            filter: (ff, tf) => If.value.from != ff || If.value.to != tf,
            filterFrom: If.value.from,
            filterTo: If.value.to
          }));
        return tf.selection && (ff = nt(ff, tf.selection.main.head)), ff
      },
      provide: ff => nf.f.nb.from(ff),
      toJSON(ff, tf) {
        let If = [];
        return ff.between(0, tf.doc.length, ((ff, tf) => {
          If.push(ff, tf)
        })), If
      },
      fromJSON(ff) {
        if (!Array.isArray(ff) || ff.length % 2) throw new RangeError("Invalid JSON for fold state");
        let tf = [];
        for (let If = 0; If < ff.length;) {
          let bf = ff[If++],
            ef = ff[If++];
          if ("number" != typeof bf || "number" != typeof ef) throw new RangeError("Invalid JSON for fold state");
          tf.push(Ct.range(bf, ef))
        }
        return nf.b.set(tf, !0)
      }
    });

    function nt(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tf,
        bf = !1;
      return ff.between(tf, If, ((ff, ef) => {
        ff < If && ef > tf && (bf = !0)
      })), bf ? ff.update({
        filterFrom: tf,
        filterTo: If,
        filter: (ff, bf) => ff >= If || bf <= tf
      }) : ff
    }

    function Et(ff, tf, If) {
      var bf;
      let ef = null;
      return null === (bf = ff.field(Lt, !1)) || void 0 === bf || bf.between(tf, If, ((ff, tf) => {
        (!ef || ef.from > ff) && (ef = {
          from: ff,
          to: tf
        })
      })), ef
    }

    function dt(ff, tf, If) {
      let bf = !1;
      return ff.between(tf, tf, ((ff, ef) => {
        ff == tf && ef == If && (bf = !0)
      })), bf
    }

    function ct(ff, tf) {
      return ff.field(Lt, !1) ? tf : tf.concat(Lf.F.appendConfig.of(Xt()))
    }

    function st(ff, tf) {
      let If = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
        bf = ff.state.doc.lineAt(tf.from).number,
        ef = ff.state.doc.lineAt(tf.to).number;
      return nf.f.announce.of(`${ff.state.phrase(If?"Folded lines":"Unfolded lines")} ${bf} ${ff.state.phrase("to")} ${ef}.`)
    }
    const Dt = [{
        key: "Ctrl-Shift-[",
        mac: "Cmd-Alt-[",
        run: ff => {
          for (let tf of et(ff)) {
            let If = ft(ff.state, tf.from, tf.to);
            if (If) return ff.dispatch({
              effects: ct(ff.state, [It.of(If), st(ff, If)])
            }), !0
          }
          return !1
        }
      }, {
        key: "Ctrl-Shift-]",
        mac: "Cmd-Alt-]",
        run: ff => {
          if (!ff.state.field(Lt, !1)) return !1;
          let tf = [];
          for (let If of et(ff)) {
            let bf = Et(ff.state, If.from, If.to);
            bf && tf.push(bt.of(bf), st(ff, bf, !1))
          }
          return tf.length && ff.dispatch({
            effects: tf
          }), tf.length > 0
        }
      }, {
        key: "Ctrl-Alt-[",
        run: ff => {
          let {
            state: tf
          } = ff, If = [];
          for (let bf = 0; bf < tf.doc.length;) {
            let ef = ff.lineBlockAt(bf),
              Lf = ft(tf, ef.from, ef.to);
            Lf && If.push(It.of(Lf)), bf = (Lf ? ff.lineBlockAt(Lf.to) : ef).to + 1
          }
          return If.length && ff.dispatch({
            effects: ct(ff.state, If)
          }), !!If.length
        }
      }, {
        key: "Ctrl-Alt-]",
        run: ff => {
          let tf = ff.state.field(Lt, !1);
          if (!tf || !tf.size) return !1;
          let If = [];
          return tf.between(0, ff.state.doc.length, ((ff, tf) => {
            If.push(bt.of({
              from: ff,
              to: tf
            }))
          })), ff.dispatch({
            effects: If
          }), !0
        }
      }],
      zt = {
        placeholderDOM: null,
        preparePlaceholder: null,
        placeholderText: "\u2026"
      },
      ut = Lf.p.define({
        combine: ff => (0, Lf.R)(ff, zt)
      });

    function Xt(ff) {
      let tf = [Lt, Tt];
      return ff && tf.push(ut.of(ff)), tf
    }

    function ot(ff, tf) {
      let {
        state: If
      } = ff, bf = If.facet(ut), ef = tf => {
        let If = ff.lineBlockAt(ff.posAtDOM(tf.target)),
          bf = Et(ff.state, If.from, If.to);
        bf && ff.dispatch({
          effects: bt.of(bf)
        }), tf.preventDefault()
      };
      if (bf.placeholderDOM) return bf.placeholderDOM(ff, ef, tf);
      let Lf = document.createElement("span");
      return Lf.textContent = bf.placeholderText, Lf.setAttribute("aria-label", If.phrase("folded code")), Lf.title = If.phrase("unfold"), Lf.className = "cm-foldPlaceholder", Lf.onclick = ef, Lf
    }
    const Ct = nf.b.replace({
      widget: new class extends nf.n {
        toDOM(ff) {
          return ot(ff, null)
        }
      }
    });
    class wt extends nf.n {
      constructor(ff) {
        super(), this.value = ff
      }
      eq(ff) {
        return this.value == ff.value
      }
      toDOM(ff) {
        return ot(ff, this.value)
      }
    }
    const Ut = {
      openText: "\u2304",
      closedText: "\u203a",
      markerDOM: null,
      domEventHandlers: {},
      foldingChanged: () => !1
    };
    class Jt extends nf.j {
      constructor(ff, tf) {
        super(), this.config = ff, this.open = tf
      }
      eq(ff) {
        return this.config == ff.config && this.open == ff.open
      }
      toDOM(ff) {
        if (this.config.markerDOM) return this.config.markerDOM(this.open);
        let tf = document.createElement("span");
        return tf.textContent = this.open ? this.config.openText : this.config.closedText, tf.title = ff.state.phrase(this.open ? "Fold line" : "Unfold line"), tf
      }
    }

    function rt() {
      let ff = {
          ...Ut,
          ...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
        },
        tf = new Jt(ff, !0),
        If = new Jt(ff, !1),
        bf = nf.k.fromClass(class {
          constructor(ff) {
            this.from = ff.viewport.from, this.markers = this.buildMarkers(ff)
          }
          update(tf) {
            (tf.docChanged || tf.viewportChanged || tf.startState.facet(Bf) != tf.state.facet(Bf) || tf.startState.field(Lt, !1) != tf.state.field(Lt, !1) || of(tf.startState) != of(tf.state) || ff.foldingChanged(tf)) && (this.markers = this.buildMarkers(tf.view))
          }
          buildMarkers(ff) {
            let bf = new Lf.u;
            for (let ef of ff.viewportLineBlocks) {
              let Lf = Et(ff.state, ef.from, ef.to) ? If : ft(ff.state, ef.from, ef.to) ? tf : null;
              Lf && bf.add(ef.from, ef.from, Lf)
            }
            return bf.finish()
          }
        }),
        {
          domEventHandlers: ef
        } = ff;
      return [bf, (0, nf.D)({
        class: "cm-foldGutter",
        markers(ff) {
          var tf;
          return (null === (tf = ff.plugin(bf)) || void 0 === tf ? void 0 : tf.markers) || Lf.y.empty
        },
        initialSpacer: () => new Jt(ff, !1),
        domEventHandlers: {
          ...ef,
          click: (ff, tf, If) => {
            if (ef.click && ef.click(ff, tf, If)) return !0;
            let bf = Et(ff.state, tf.from, tf.to);
            if (bf) return ff.dispatch({
              effects: bt.of(bf)
            }), !0;
            let Lf = ft(ff.state, tf.from, tf.to);
            return !!Lf && (ff.dispatch({
              effects: It.of(Lf)
            }), !0)
          }
        }
      }), Xt()]
    }
    const Tt = nf.f.baseTheme({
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
    class Ot {
      constructor(ff, tf) {
        let If;

        function bf(ff) {
          let tf = af.b.newName();
          return (If || (If = Object.create(null)))["." + tf] = ff, tf
        }
        this.specs = ff;
        const ef = "string" == typeof tf.all ? tf.all : tf.all ? bf(tf.all) : void 0,
          Lf = tf.scope;
        this.scope = Lf instanceof zf ? ff => ff.prop(df) == Lf.data : Lf ? ff => ff == Lf : void 0, this.style = (0, Ef.h)(ff.map((ff => ({
          tag: ff.tag,
          class: ff.class || bf(Object.assign({}, ff, {
            tag: null
          }))
        }))), {
          all: ef
        }).style, this.module = If ? new af.b(If) : null, this.themeType = tf.themeType
      }
      static define(ff, tf) {
        return new Ot(ff, tf || {})
      }
    }
    const kt = Lf.p.define(),
      Kt = Lf.p.define({
        combine: ff => ff.length ? [ff[0]] : null
      });

    function lt(ff) {
      let tf = ff.facet(kt);
      return tf.length ? tf : ff.facet(Kt)
    }

    function Bt(ff, tf) {
      let If, bf = [Yt];
      return ff instanceof Ot && (ff.module && bf.push(nf.f.styleModule.of(ff.module)), If = ff.themeType), (null === tf || void 0 === tf ? void 0 : tf.fallback) ? bf.push(Kt.of(ff)) : If ? bf.push(kt.computeN([nf.f.darkTheme], (tf => tf.facet(nf.f.darkTheme) == ("dark" == If) ? [ff] : []))) : bf.push(kt.of(ff)), bf
    }
    class Qt {
      constructor(ff) {
        this.markCache = Object.create(null), this.tree = of(ff.state), this.nb = this.buildDeco(ff, lt(ff.state)), this.decoratedTo = ff.viewport.to
      }
      update(ff) {
        let tf = of(ff.state),
          If = lt(ff.state),
          bf = If != lt(ff.startState),
          {
            viewport: ef
          } = ff.view,
          Lf = ff.changes.mapPos(this.decoratedTo, 1);
        tf.length < ef.to && !bf && tf.type == this.tree.type && Lf >= ef.to ? (this.nb = this.nb.map(ff.changes), this.decoratedTo = Lf) : (tf != this.tree || ff.viewportChanged || bf) && (this.tree = tf, this.nb = this.buildDeco(ff.view, If), this.decoratedTo = ef.to)
      }
      buildDeco(ff, tf) {
        if (!tf || !this.tree.length) return nf.b.none;
        let If = new Lf.u;
        for (let {
            from: bf,
            to: ef
          }
          of ff.ybf)(0, Ef.b)(this.tree, tf, ((ff, tf, bf) => {
          If.add(ff, tf, this.markCache[bf] || (this.markCache[bf] = nf.b.mark({
            class: bf
          })))
        }), bf, ef);
        return If.finish()
      }
    }
    const Yt = Lf.r.high(nf.k.fromClass(Qt, {
        nb: ff => ff.nb
      })),
      At = Ot.define([{
        tag: Ef.l.meta,
        color: "#404740"
      }, {
        tag: Ef.l.link,
        textDecoration: "underline"
      }, {
        tag: Ef.l.heading,
        textDecoration: "underline",
        fontWeight: "bold"
      }, {
        tag: Ef.l.emphasis,
        fontStyle: "italic"
      }, {
        tag: Ef.l.strong,
        fontWeight: "bold"
      }, {
        tag: Ef.l.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: Ef.l.keyword,
        color: "#708"
      }, {
        tag: [Ef.l.atom, Ef.l.bool, Ef.l.url, Ef.l.contentSeparator, Ef.l.labelName],
        color: "#219"
      }, {
        tag: [Ef.l.literal, Ef.l.inserted],
        color: "#164"
      }, {
        tag: [Ef.l.string, Ef.l.deleted],
        color: "#a11"
      }, {
        tag: [Ef.l.regexp, Ef.l.escape, Ef.l.special(Ef.l.string)],
        color: "#e40"
      }, {
        tag: Ef.l.definition(Ef.l.variableName),
        color: "#00f"
      }, {
        tag: Ef.l.local(Ef.l.variableName),
        color: "#30a"
      }, {
        tag: [Ef.l.typeName, Ef.l.namespace],
        color: "#085"
      }, {
        tag: Ef.l.className,
        color: "#167"
      }, {
        tag: [Ef.l.special(Ef.l.variableName), Ef.l.macroName],
        color: "#256"
      }, {
        tag: Ef.l.definition(Ef.l.propertyName),
        color: "#00c"
      }, {
        tag: Ef.l.comment,
        color: "#940"
      }, {
        tag: Ef.l.invalid,
        color: "#f00"
      }]),
      St = nf.f.baseTheme({
        "&.cm-focused .cm-matchingBracket": {
          backgroundColor: "#328c8252"
        },
        "&.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#bb555544"
        }
      }),
      Vt = 1e4,
      jt = "()[]{}",
      Rt = Lf.p.define({
        combine: ff => (0, Lf.R)(ff, {
          afterCursor: !0,
          brackets: jt,
          maxScanDistance: Vt,
          renderMatch: mt
        })
      }),
      Pt = nf.b.mark({
        class: "cm-matchingBracket"
      }),
      yt = nf.b.mark({
        class: "cm-nonmatchingBracket"
      });

    function mt(ff) {
      let tf = [],
        If = ff.matched ? Pt : yt;
      return tf.push(If.range(ff.start.from, ff.start.to)), ff.end && tf.push(If.range(ff.end.from, ff.end.to)), tf
    }

    function ht(ff) {
      let tf = [],
        If = ff.facet(Rt);
      for (let bf of ff.selection.zD) {
        if (!bf.empty) continue;
        let ef = it(ff, bf.head, -1, If) || bf.head > 0 && it(ff, bf.head - 1, 1, If) || If.afterCursor && (it(ff, bf.head, 1, If) || bf.head < ff.doc.length && it(ff, bf.head + 1, -1, If));
        ef && (tf = tf.concat(If.renderMatch(ef, ff)))
      }
      return nf.b.set(tf, !0)
    }
    const vt = [nf.k.fromClass(class {
      constructor(ff) {
        this.paused = !1, this.nb = ht(ff.state)
      }
      update(ff) {
        (ff.docChanged || ff.selectionSet || this.paused) && (ff.view.composing ? (this.nb = this.nb.map(ff.changes), this.paused = !0) : (this.nb = ht(ff.state), this.paused = !1))
      }
    }, {
      nb: ff => ff.nb
    }), St];

    function Nt() {
      let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Rt.of(ff), vt]
    }
    const Gt = new ef.j;

    function Zt(ff, tf, If) {
      let bf = ff.prop(tf < 0 ? ef.j.openedBy : ef.j.closedBy);
      if (bf) return bf;
      if (1 == ff.name.length) {
        let bf = If.indexOf(ff.name);
        if (bf > -1 && bf % 2 == (tf < 0 ? 1 : 0)) return [If[bf + tf]]
      }
      return null
    }

    function xt(ff) {
      let tf = ff.type.prop(Gt);
      return tf ? tf(ff.node) : ff
    }

    function it(ff, tf, If) {
      let bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        ef = bf.maxScanDistance || Vt,
        Lf = bf.brackets || jt,
        nf = of(ff),
        Ef = nf.resolveInner(tf, If);
      for (let af = Ef; af; af = af.parent) {
        let bf = Zt(af.type, If, Lf);
        if (bf && af.from < af.to) {
          let ef = xt(af);
          if (ef && (If > 0 ? tf >= ef.from && tf < ef.to : tf > ef.from && tf <= ef.to)) return Mt(ff, tf, If, af, ef, bf, Lf)
        }
      }
      return function(ff, tf, If, bf, ef, Lf, nf) {
        if (If < 0 ? !tf : tf == ff.doc.length) return null;
        let Ef = If < 0 ? ff.sliceDoc(tf - 1, tf) : ff.sliceDoc(tf, tf + 1),
          af = nf.indexOf(Ef);
        if (af < 0 || af % 2 == 0 != If > 0) return null;
        let df = {
            from: If < 0 ? tf - 1 : tf,
            to: If > 0 ? tf + 1 : tf
          },
          sf = ff.doc.iterRange(tf, If > 0 ? ff.doc.length : 0),
          Df = 0;
        for (let zf = 0; !sf.next().done && zf <= Lf;) {
          let ff = sf.value;
          If < 0 && (zf += ff.length);
          let Lf = tf + zf * If;
          for (let tf = If > 0 ? 0 : ff.length - 1, Ef = If > 0 ? ff.length : -1; tf != Ef; tf += If) {
            let Ef = nf.indexOf(ff[tf]);
            if (!(Ef < 0 || bf.resolveInner(Lf + tf, 1).type != ef))
              if (Ef % 2 == 0 == If > 0) Df++;
              else {
                if (1 == Df) return {
                  start: df,
                  end: {
                    from: Lf + tf,
                    to: Lf + tf + 1
                  },
                  matched: Ef >> 1 == af >> 1
                };
                Df--
              }
          }
          If > 0 && (zf += ff.length)
        }
        return sf.done ? {
          start: df,
          matched: !1
        } : null
      }(ff, tf, If, nf, Ef.type, ef, Lf)
    }

    function Mt(ff, tf, If, bf, ef, Lf, nf) {
      let Ef = bf.parent,
        af = {
          from: ef.from,
          to: ef.to
        },
        df = 0,
        sf = null === Ef || void 0 === Ef ? void 0 : Ef.cursor();
      if (sf && (If < 0 ? sf.childBefore(bf.from) : sf.childAfter(bf.to)))
        do {
          if (If < 0 ? sf.to <= bf.from : sf.from >= bf.to) {
            if (0 == df && Lf.indexOf(sf.type.name) > -1 && sf.from < sf.to) {
              let ff = xt(sf);
              return {
                start: af,
                end: ff ? {
                  from: ff.from,
                  to: ff.to
                } : void 0,
                matched: !0
              }
            }
            if (Zt(sf.type, If, nf)) df++;
            else if (Zt(sf.type, -If, nf)) {
              if (0 == df) {
                let ff = xt(sf);
                return {
                  start: af,
                  end: ff && ff.from < ff.to ? {
                    from: ff.from,
                    to: ff.to
                  } : void 0,
                  matched: !1
                }
              }
              df--
            }
          }
        } while (If < 0 ? sf.prevSibling() : sf.nextSibling());
      return {
        start: af,
        matched: !1
      }
    }
    const Wt = Object.create(null),
      qt = [ef.o.none],
      gt = [],
      pt = Object.create(null),
      Ft = Object.create(null);
    for (let [tI, II] of [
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
      ]) Ft[tI] = fI(Wt, II);

    function Ht(ff, tf) {
      gt.indexOf(ff) > -1 || (gt.push(ff), console.warn(tf))
    }

    function fI(ff, tf) {
      let If = [];
      for (let ef of tf.split(" ")) {
        let tf = [];
        for (let If of ef.split(".")) {
          let bf = ff[If] || Ef.l[If];
          bf ? "function" == typeof bf ? tf.length ? tf = tf.map(bf) : Ht(If, `Modifier ${If} used at start of tag`) : tf.length ? Ht(If, `Tag ${If} used as modifier`) : tf = Array.isArray(bf) ? bf : [bf] : Ht(If, `Unknown highlighting tag ${If}`)
        }
        for (let ff of tf) If.push(ff)
      }
      if (!If.length) return 0;
      let bf = tf.replace(/ /g, "_"),
        Lf = bf + " " + If.map((ff => ff.id)),
        nf = pt[Lf];
      if (nf) return nf.id;
      let af = pt[Lf] = ef.o.define({
        id: qt.length,
        name: bf,
        props: [(0, Ef.e)({
          [bf]: If
        })]
      });
      return qt.push(af), af.id
    }
    nf.d.RTL, nf.d.LTR
  },
  53317: (ff, tf, If) => {
    If.d(tf, {
      c: () => Jf,
      d: () => kf
    });
    var bf = If(53267),
      ef = If(53258),
      Lf = If(53279);
    class nf {
      constructor(ff, tf, If) {
        this.from = ff, this.to = tf, this.diagnostic = If
      }
    }
    class Ef {
      constructor(ff, tf, If) {
        this.diagnostics = ff, this.panel = tf, this.selected = If
      }
      static init(ff, tf, If) {
        let Lf = If.facet(Tf).markerFilter;
        Lf && (ff = Lf(ff, If));
        let nf = ff.slice().sort(((ff, tf) => ff.from - tf.from || ff.to - tf.to)),
          df = new ef.u,
          sf = [],
          Df = 0,
          zf = If.doc.iter(),
          uf = 0,
          Xf = If.doc.length;
        for (let ef = 0;;) {
          let ff, tf, If = ef == nf.length ? null : nf[ef];
          if (!If && !sf.length) break;
          if (sf.length) ff = Df, tf = sf.reduce(((ff, tf) => Math.min(ff, tf.to)), If && If.from > ff ? If.from : 1e8);
          else {
            if (ff = If.from, ff > Xf) break;
            tf = If.to, sf.push(If), ef++
          }
          for (; ef < nf.length;) {
            let If = nf[ef];
            if (If.from != ff || !(If.to > If.from || If.to == ff)) {
              tf = Math.min(If.from, tf);
              break
            }
            sf.push(If), ef++, tf = Math.min(If.to, tf)
          }
          tf = Math.min(tf, Xf);
          let Lf = !1;
          if (sf.some((If => If.from == ff && (If.to == tf || tf == Xf))) && (Lf = ff == tf, !Lf && tf - ff < 10)) {
            let If = ff - (uf + zf.value.length);
            If > 0 && (zf.next(If), uf = ff);
            for (let bf = ff;;) {
              if (bf >= tf) {
                Lf = !0;
                break
              }
              if (!zf.lineBreak && uf + zf.value.length > bf) break;
              bf = uf + zf.value.length, uf += zf.value.length, zf.next()
            }
          }
          let Ef = Rf(sf);
          if (Lf) df.add(ff, ff, bf.b.widget({
            widget: new Bf(Ef),
            diagnostics: sf.slice()
          }));
          else {
            let If = sf.reduce(((ff, tf) => tf.markClass ? ff + " " + tf.markClass : ff), "");
            df.add(ff, tf, bf.b.mark({
              class: "cm-lintRange cm-lintRange-" + Ef + If,
              diagnostics: sf.slice(),
              inclusiveEnd: sf.some((ff => ff.to > tf))
            }))
          }
          if (Df = tf, Df == Xf) break;
          for (let bf = 0; bf < sf.length; bf++) sf[bf].to <= Df && sf.splice(bf--, 1)
        }
        let of = df.finish();
        return new Ef(of, tf, af(of))
      }
    }

    function af(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        bf = null;
      return ff.between(If, 1e9, ((ff, If, ef) => {
        let {
          spec: Lf
        } = ef;
        if (!(tf && Lf.diagnostics.indexOf(tf) < 0))
          if (bf) {
            if (Lf.diagnostics.indexOf(bf.diagnostic) < 0) return !1;
            bf = new nf(bf.from, If, bf.diagnostic)
          } else bf = new nf(ff, If, tf || Lf.diagnostics[0])
      })), bf
    }

    function df(ff, tf) {
      let If = tf.pos,
        bf = tf.end || If,
        ef = ff.state.facet(Tf).hideOn(ff, If, bf);
      if (null != ef) return ef;
      let Lf = ff.startState.doc.lineAt(tf.pos);
      return !(!ff.effects.some((ff => ff.is(Df))) && !ff.changes.touchesRange(Lf.from, Math.max(Lf.to, bf)))
    }

    function sf(ff, tf) {
      return ff.field(Xf, !1) ? tf : tf.concat(ef.F.appendConfig.of(Pf))
    }
    const Df = ef.F.define(),
      zf = ef.F.define(),
      uf = ef.F.define(),
      Xf = ef.G.define({
        create: () => new Ef(bf.b.none, null, null),
        update(ff, tf) {
          if (tf.docChanged && ff.diagnostics.size) {
            let If = ff.diagnostics.map(tf.changes),
              bf = null,
              ef = ff.panel;
            if (ff.selected) {
              let ef = tf.changes.mapPos(ff.selected.from, 1);
              bf = af(If, ff.selected.diagnostic, ef) || af(If, null, ef)
            }!If.size && ef && tf.state.facet(Tf).autoPanel && (ef = null), ff = new Ef(If, ef, bf)
          }
          for (let If of tf.effects)
            if (If.is(Df)) {
              let bf = tf.state.facet(Tf).autoPanel ? If.value.length ? Yf.open : null : ff.panel;
              ff = Ef.init(If.value, bf, tf.state)
            } else If.is(zf) ? ff = new Ef(ff.diagnostics, If.value ? Yf.open : null, ff.selected) : If.is(uf) && (ff = new Ef(ff.diagnostics, ff.panel, If.value));
          return ff
        },
        provide: ff => [bf.$.from(ff, (ff => ff.panel)), bf.f.nb.from(ff, (ff => ff.diagnostics))]
      });
    const of = bf.b.mark({
      class: "cm-lintRange cm-lintRange-active"
    });

    function Cf(ff, tf, If) {
      let bf, {
          diagnostics: ef
        } = ff.state.field(Xf),
        Lf = -1,
        nf = -1;
      ef.between(tf - (If < 0 ? 1 : 0), tf + (If > 0 ? 1 : 0), ((ff, ef, Ef) => {
        let {
          spec: af
        } = Ef;
        if (tf >= ff && tf <= ef && (ff == ef || (tf > ff || If > 0) && (tf < ef || If < 0))) return bf = af.diagnostics, Lf = ff, nf = ef, !1
      }));
      let Ef = ff.state.facet(Tf).tooltipFilter;
      return bf && Ef && (bf = Ef(bf, ff.state)), bf ? {
        pos: Lf,
        end: nf,
        above: ff.state.doc.lineAt(Lf).to < nf,
        create: () => ({
          dom: wf(ff, bf)
        })
      } : null
    }

    function wf(ff, tf) {
      return (0, Lf.c)("ul", {
        class: "cm-tooltip-lint"
      }, tf.map((tf => lf(ff, tf, !1))))
    }
    const Uf = ff => {
        let tf = ff.state.field(Xf, !1);
        return !(!tf || !tf.panel) && (ff.dispatch({
          effects: zf.of(!1)
        }), !0)
      },
      Jf = [{
        key: "Mod-Shift-m",
        run: ff => {
          let tf = ff.state.field(Xf, !1);
          tf && tf.panel || ff.dispatch({
            effects: sf(ff.state, [zf.of(!0)])
          });
          let If = (0, bf.y)(ff, Yf.open);
          return If && If.dom.querySelector(".cm-panel-lint ul").focus(), !0
        },
        preventDefault: !0
      }, {
        key: "F8",
        run: ff => {
          let tf = ff.state.field(Xf, !1);
          if (!tf) return !1;
          let If = ff.state.selection.main,
            bf = af(tf.diagnostics, null, If.to + 1);
          return !(!bf && (bf = af(tf.diagnostics, null, 0), !bf || bf.from == If.from && bf.to == If.to)) && (ff.dispatch({
            selection: {
              anchor: bf.from,
              head: bf.to
            },
            scrollIntoView: !0
          }), !0)
        }
      }],
      rf = bf.k.fromClass(class {
        constructor(ff) {
          this.view = ff, this.timeout = -1, this.set = !0;
          let {
            delay: tf
          } = ff.state.facet(Tf);
          this.lintTime = Date.now() + tf, this.run = this.run.bind(this), this.timeout = setTimeout(this.run, tf)
        }
        run() {
          clearTimeout(this.timeout);
          let ff = Date.now();
          if (ff < this.lintTime - 10) this.timeout = setTimeout(this.run, this.lintTime - ff);
          else {
            this.set = !1;
            let {
              state: ff
            } = this.view, {
              sources: tf
            } = ff.facet(Tf);
            tf.length && function(ff, tf, If) {
              let bf = [],
                ef = -1;
              for (let Lf of ff) Lf.then((If => {
                bf.push(If), clearTimeout(ef), bf.length == ff.length ? tf(bf) : ef = setTimeout((() => tf(bf)), 200)
              }), If)
            }(tf.map((ff => Promise.resolve(ff(this.view)))), (tf => {
              this.view.state.doc == ff.doc && this.view.dispatch(function(ff, tf) {
                return {
                  effects: sf(ff, [Df.of(tf)])
                }
              }(this.view.state, tf.reduce(((ff, tf) => ff.concat(tf)))))
            }), (ff => {
              (0, bf.Q)(this.view.state, ff)
            }))
          }
        }
        update(ff) {
          let tf = ff.state.facet(Tf);
          (ff.docChanged || tf != ff.startState.facet(Tf) || tf.needsRefresh && tf.needsRefresh(ff)) && (this.lintTime = Date.now() + tf.delay, this.set || (this.set = !0, this.timeout = setTimeout(this.run, tf.delay)))
        }
        force() {
          this.set && (this.lintTime = Date.now(), this.run())
        }
        destroy() {
          clearTimeout(this.timeout)
        }
      });
    const Tf = ef.p.define({
      combine: ff => ({
        sources: ff.map((ff => ff.source)).filter((ff => null != ff)),
        ...(0, ef.R)(ff.map((ff => ff.config)), {
          delay: 750,
          markerFilter: null,
          tooltipFilter: null,
          needsRefresh: null,
          hideOn: () => null
        }, {
          delay: Math.max,
          markerFilter: Of,
          tooltipFilter: Of,
          needsRefresh: (ff, tf) => ff ? tf ? If => ff(If) || tf(If) : ff : tf,
          hideOn: (ff, tf) => ff ? tf ? (If, bf, ef) => ff(If, bf, ef) || tf(If, bf, ef) : ff : tf,
          autoPanel: (ff, tf) => ff || tf
        })
      })
    });

    function Of(ff, tf) {
      return ff ? tf ? (If, bf) => tf(ff(If, bf), bf) : ff : tf
    }

    function kf(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return [Tf.of({
        source: ff,
        config: tf
      }), rf, Pf]
    }

    function Kf(ff) {
      let tf = [];
      if (ff) ff: for (let {
          name: If
        }
        of ff) {
        for (let ff = 0; ff < If.length; ff++) {
          let bf = If[ff];
          if (/[a-zA-Z]/.test(bf) && !tf.some((ff => ff.toLowerCase() == bf.toLowerCase()))) {
            tf.push(bf);
            continue ff
          }
        }
        tf.push("")
      }
      return tf
    }

    function lf(ff, tf, If) {
      var bf;
      let ef = If ? Kf(tf.actions) : [];
      return (0, Lf.c)("li", {
        class: "cm-diagnostic cm-diagnostic-" + tf.severity
      }, (0, Lf.c)("span", {
        class: "cm-diagnosticText"
      }, tf.renderMessage ? tf.renderMessage(ff) : tf.message), null === (bf = tf.actions) || void 0 === bf ? void 0 : bf.map(((If, bf) => {
        let nf = !1,
          Ef = bf => {
            if (bf.preventDefault(), nf) return;
            nf = !0;
            let ef = af(ff.state.field(Xf).diagnostics, tf);
            ef && If.apply(ff, ef.from, ef.to)
          },
          {
            name: df
          } = If,
          sf = ef[bf] ? df.indexOf(ef[bf]) : -1,
          Df = sf < 0 ? df : [df.slice(0, sf), (0, Lf.c)("u", df.slice(sf, sf + 1)), df.slice(sf + 1)],
          zf = If.markClass ? " " + If.markClass : "";
        return (0, Lf.c)("button", {
          type: "button",
          class: "cm-diagnosticAction" + zf,
          onclick: Ef,
          onmousedown: Ef,
          "aria-label": ` Action: ${df}${sf<0?"":` (access key "${ef[bf]})"`}.`
        }, Df)
      })), tf.source && (0, Lf.c)("div", {
        class: "cm-diagnosticSource"
      }, tf.source))
    }
    class Bf extends bf.n {
      constructor(ff) {
        super(), this.sev = ff
      }
      eq(ff) {
        return ff.sev == this.sev
      }
      toDOM() {
        return (0, Lf.c)("span", {
          class: "cm-lintPoint cm-lintPoint-" + this.sev
        })
      }
    }
    class Qf {
      constructor(ff, tf) {
        this.diagnostic = tf, this.id = "item_" + Math.floor(4294967295 * Math.random()).toString(16), this.dom = lf(ff, tf, !0), this.dom.id = this.id, this.dom.setAttribute("role", "option")
      }
    }
    class Yf {
      constructor(ff) {
        this.view = ff, this.items = [];
        this.list = (0, Lf.c)("ul", {
          tabIndex: 0,
          role: "listbox",
          "aria-label": this.view.state.phrase("Diagnostics"),
          onkeydown: tf => {
            if (!(tf.ctrlKey || tf.altKey || tf.metaKey)) {
              if (27 == tf.keyCode) Uf(this.view), this.view.focus();
              else if (38 == tf.keyCode || 33 == tf.keyCode) this.moveSelection((this.selectedIndex - 1 + this.items.length) % this.items.length);
              else if (40 == tf.keyCode || 34 == tf.keyCode) this.moveSelection((this.selectedIndex + 1) % this.items.length);
              else if (36 == tf.keyCode) this.moveSelection(0);
              else if (35 == tf.keyCode) this.moveSelection(this.items.length - 1);
              else if (13 == tf.keyCode) this.view.focus();
              else {
                if (!(tf.keyCode >= 65 && tf.keyCode <= 90 && this.selectedIndex >= 0)) return;
                {
                  let {
                    diagnostic: If
                  } = this.items[this.selectedIndex], bf = Kf(If.actions);
                  for (let ef = 0; ef < bf.length; ef++)
                    if (bf[ef].toUpperCase().charCodeAt(0) == tf.keyCode) {
                      let tf = af(this.view.state.field(Xf).diagnostics, If);
                      tf && If.actions[ef].apply(ff, tf.from, tf.to)
                    }
                }
              }
              tf.preventDefault()
            }
          },
          onclick: ff => {
            for (let tf = 0; tf < this.items.length; tf++) this.items[tf].dom.contains(ff.target) && this.moveSelection(tf)
          }
        }), this.dom = (0, Lf.c)("div", {
          class: "cm-panel-lint"
        }, this.list, (0, Lf.c)("button", {
          type: "button",
          name: "close",
          "aria-label": this.view.state.phrase("close"),
          onclick: () => Uf(this.view)
        }, "\xd7")), this.update()
      }
      get selectedIndex() {
        let ff = this.view.state.field(Xf).selected;
        if (!ff) return -1;
        for (let tf = 0; tf < this.items.length; tf++)
          if (this.items[tf].diagnostic == ff.diagnostic) return tf;
        return -1
      }
      update() {
        let {
          diagnostics: ff,
          selected: tf
        } = this.view.state.field(Xf), If = 0, bf = !1, ef = null, Lf = new Set;
        for (ff.between(0, this.view.state.doc.length, ((ff, nf, Ef) => {
            let {
              spec: af
            } = Ef;
            for (let df of af.diagnostics) {
              if (Lf.has(df)) continue;
              Lf.add(df);
              let ff, nf = -1;
              for (let tf = If; tf < this.items.length; tf++)
                if (this.items[tf].diagnostic == df) {
                  nf = tf;
                  break
                } nf < 0 ? (ff = new Qf(this.view, df), this.items.splice(If, 0, ff), bf = !0) : (ff = this.items[nf], nf > If && (this.items.splice(If, nf - If), bf = !0)), tf && ff.diagnostic == tf.diagnostic ? ff.dom.hasAttribute("aria-selected") || (ff.dom.setAttribute("aria-selected", "true"), ef = ff) : ff.dom.hasAttribute("aria-selected") && ff.dom.removeAttribute("aria-selected"), If++
            }
          })); If < this.items.length && !(1 == this.items.length && this.items[0].diagnostic.from < 0);) bf = !0, this.items.pop();
        0 == this.items.length && (this.items.push(new Qf(this.view, {
          from: -1,
          to: -1,
          severity: "info",
          message: this.view.state.phrase("No diagnostics")
        })), bf = !0), ef ? (this.list.setAttribute("aria-activedescendant", ef.id), this.view.requestMeasure({
          key: this,
          read: () => ({
            sel: ef.dom.getBoundingClientRect(),
            panel: this.list.getBoundingClientRect()
          }),
          write: ff => {
            let {
              sel: tf,
              panel: If
            } = ff, bf = If.height / this.list.offsetHeight;
            tf.top < If.top ? this.list.scrollTop -= (If.top - tf.top) / bf : tf.bottom > If.bottom && (this.list.scrollTop += (tf.bottom - If.bottom) / bf)
          }
        })) : this.selectedIndex < 0 && this.list.removeAttribute("aria-activedescendant"), bf && this.sync()
      }
      sync() {
        let ff = this.list.firstChild;

        function tf() {
          let tf = ff;
          ff = tf.nextSibling, tf.remove()
        }
        for (let If of this.items)
          if (If.dom.parentNode == this.list) {
            for (; ff != If.dom;) tf();
            ff = If.dom.nextSibling
          } else this.list.insertBefore(If.dom, ff);
        for (; ff;) tf()
      }
      moveSelection(ff) {
        if (this.selectedIndex < 0) return;
        let tf = af(this.view.state.field(Xf).diagnostics, this.items[ff].diagnostic);
        tf && this.view.dispatch({
          selection: {
            anchor: tf.from,
            head: tf.to
          },
          scrollIntoView: !0,
          effects: uf.of(tf)
        })
      }
      static open(ff) {
        return new Yf(ff)
      }
    }

    function Af(ff) {
      return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${arguments.length>1&&void 0!==arguments[1]?arguments[1]:'viewBox="0 0 40 40"'}>${encodeURIComponent(ff)}</svg>')`
    }

    function Sf(ff) {
      return Af(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${ff}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"')
    }
    const Vf = bf.f.baseTheme({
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
        backgroundImage: Sf("#d11")
      },
      ".cm-lintRange-warning": {
        backgroundImage: Sf("orange")
      },
      ".cm-lintRange-info": {
        backgroundImage: Sf("#999")
      },
      ".cm-lintRange-hint": {
        backgroundImage: Sf("#66d")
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

    function jf(ff) {
      return "error" == ff ? 4 : "warning" == ff ? 3 : "info" == ff ? 2 : 1
    }

    function Rf(ff) {
      let tf = "hint",
        If = 1;
      for (let bf of ff) {
        let ff = jf(bf.severity);
        ff > If && (If = ff, tf = bf.severity)
      }
      return tf
    }
    bf.j;
    const Pf = [Xf, bf.f.nb.compute([Xf], (ff => {
      let {
        selected: tf,
        panel: If
      } = ff.field(Xf);
      return tf && If && tf.from != tf.to ? bf.b.set([of.range(tf.from, tf.to)]) : bf.b.none
    })), (0, bf.J)(Cf, {
      hideOn: df
    }), Vf]
  },
  53311: (ff, tf, If) => {
    If.d(tf, {
      d: () => ft,
      f: () => wf,
      i: () => tt
    });
    var bf = If(53267),
      ef = If(53258),
      Lf = If(53279);
    const nf = "function" == typeof String.prototype.normalize ? ff => ff.normalize("NFKD") : ff => ff;
    class Ef {
      constructor(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ff.length,
          ef = arguments.length > 4 ? arguments[4] : void 0,
          Lf = arguments.length > 5 ? arguments[5] : void 0;
        this.test = Lf, this.value = {
          from: 0,
          to: 0
        }, this.done = !1, this.matches = [], this.buffer = "", this.bufferPos = 0, this.iter = ff.iterRange(If, bf), this.bufferStart = If, this.normalize = ef ? ff => ef(nf(ff)) : nf, this.query = this.normalize(tf)
      }
      peek() {
        if (this.bufferPos == this.buffer.length) {
          if (this.bufferStart += this.buffer.length, this.iter.next(), this.iter.done) return -1;
          this.bufferPos = 0, this.buffer = this.iter.value
        }
        return (0, ef.P)(this.buffer, this.bufferPos)
      }
      next() {
        for (; this.matches.length;) this.matches.pop();
        return this.nextOverlapping()
      }
      nextOverlapping() {
        for (;;) {
          let ff = this.peek();
          if (ff < 0) return this.done = !0, this;
          let tf = (0, ef.bb)(ff),
            If = this.bufferStart + this.bufferPos;
          this.bufferPos += (0, ef.Q)(ff);
          let bf = this.normalize(tf);
          if (bf.length)
            for (let ef = 0, Lf = If;; ef++) {
              let ff = bf.charCodeAt(ef),
                nf = this.match(ff, Lf, this.bufferPos + this.bufferStart);
              if (ef == bf.length - 1) {
                if (nf) return this.value = nf, this;
                break
              }
              Lf == If && ef < tf.length && tf.charCodeAt(ef) == ff && Lf++
            }
        }
      }
      match(ff, tf, If) {
        let bf = null;
        for (let ef = 0; ef < this.matches.length; ef += 2) {
          let tf = this.matches[ef],
            Lf = !1;
          this.query.charCodeAt(tf) == ff && (tf == this.query.length - 1 ? bf = {
            from: this.matches[ef + 1],
            to: If
          } : (this.matches[ef]++, Lf = !0)), Lf || (this.matches.splice(ef, 2), ef -= 2)
        }
        return this.query.charCodeAt(0) == ff && (1 == this.query.length ? bf = {
          from: tf,
          to: If
        } : this.matches.push(1, tf)), bf && this.test && !this.test(bf.from, bf.to, this.buffer, this.bufferStart) && (bf = null), bf
      }
    }
    "undefined" != typeof Symbol && (Ef.prototype[Symbol.iterator] = function() {
      return this
    });
    const af = {
        from: -1,
        to: -1,
        match: /.*/.exec("")
      },
      df = "gm" + (null == /x/.unicode ? "" : "u");
    class sf {
      constructor(ff, tf, If) {
        let bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          ef = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ff.length;
        if (this.text = ff, this.to = ef, this.curLine = "", this.done = !1, this.value = af, /\\[sWDnr]|\n|\r|\[\^/.test(tf)) return new uf(ff, tf, If, bf, ef);
        this.re = new RegExp(tf, df + ((null === If || void 0 === If ? void 0 : If.ignoreCase) ? "i" : "")), this.test = null === If || void 0 === If ? void 0 : If.test, this.iter = ff.iter();
        let Lf = ff.lineAt(bf);
        this.curLineStart = Lf.from, this.matchPos = Xf(ff, bf), this.getLine(this.curLineStart)
      }
      getLine(ff) {
        this.iter.next(ff), this.iter.lineBreak ? this.curLine = "" : (this.curLine = this.iter.value, this.curLineStart + this.curLine.length > this.to && (this.curLine = this.curLine.slice(0, this.to - this.curLineStart)), this.iter.next())
      }
      nextLine() {
        this.curLineStart = this.curLineStart + this.curLine.length + 1, this.curLineStart > this.to ? this.curLine = "" : this.getLine(0)
      }
      next() {
        for (let ff = this.matchPos - this.curLineStart;;) {
          this.re.lastIndex = ff;
          let tf = this.matchPos <= this.to && this.re.exec(this.curLine);
          if (tf) {
            let If = this.curLineStart + tf.index,
              bf = If + tf[0].length;
            if (this.matchPos = Xf(this.text, bf + (If == bf ? 1 : 0)), If == this.curLineStart + this.curLine.length && this.nextLine(), (If < bf || If > this.value.to) && (!this.test || this.test(If, bf, tf))) return this.value = {
              from: If,
              to: bf,
              match: tf
            }, this;
            ff = this.matchPos - this.curLineStart
          } else {
            if (!(this.curLineStart + this.curLine.length < this.to)) return this.done = !0, this;
            this.nextLine(), ff = 0
          }
        }
      }
    }
    const Df = new WeakMap;
    class zf {
      constructor(ff, tf) {
        this.from = ff, this.text = tf
      }
      get to() {
        return this.from + this.text.length
      }
      static get(ff, tf, If) {
        let bf = Df.get(ff);
        if (!bf || bf.from >= If || bf.to <= tf) {
          let bf = new zf(tf, ff.sliceString(tf, If));
          return Df.set(ff, bf), bf
        }
        if (bf.from == tf && bf.to == If) return bf;
        let {
          text: ef,
          from: Lf
        } = bf;
        return Lf > tf && (ef = ff.sliceString(tf, Lf) + ef, Lf = tf), bf.to < If && (ef += ff.sliceString(bf.to, If)), Df.set(ff, new zf(Lf, ef)), new zf(tf, ef.slice(tf - Lf, If - Lf))
      }
    }
    class uf {
      constructor(ff, tf, If, bf, ef) {
        this.text = ff, this.to = ef, this.done = !1, this.value = af, this.matchPos = Xf(ff, bf), this.re = new RegExp(tf, df + ((null === If || void 0 === If ? void 0 : If.ignoreCase) ? "i" : "")), this.test = null === If || void 0 === If ? void 0 : If.test, this.flat = zf.get(ff, bf, this.chunkEnd(bf + 5e3))
      }
      chunkEnd(ff) {
        return ff >= this.to ? this.to : this.text.lineAt(ff).to
      }
      next() {
        for (;;) {
          let ff = this.re.lastIndex = this.matchPos - this.flat.from,
            tf = this.re.exec(this.flat.text);
          if (tf && !tf[0] && tf.index == ff && (this.re.lastIndex = ff + 1, tf = this.re.exec(this.flat.text)), tf) {
            let ff = this.flat.from + tf.index,
              If = ff + tf[0].length;
            if ((this.flat.to >= this.to || tf.index + tf[0].length <= this.flat.text.length - 10) && (!this.test || this.test(ff, If, tf))) return this.value = {
              from: ff,
              to: If,
              match: tf
            }, this.matchPos = Xf(this.text, If + (ff == If ? 1 : 0)), this
          }
          if (this.flat.to == this.to) return this.done = !0, this;
          this.flat = zf.get(this.text, this.flat.from, this.chunkEnd(this.flat.from + 2 * this.flat.text.length))
        }
      }
    }

    function Xf(ff, tf) {
      if (tf >= ff.length) return tf;
      let If, bf = ff.lineAt(tf);
      for (; tf < bf.to && (If = bf.text.charCodeAt(tf - bf.from)) >= 56320 && If < 57344;) tf++;
      return tf
    }
    "undefined" != typeof Symbol && (sf.prototype[Symbol.iterator] = uf.prototype[Symbol.iterator] = function() {
      return this
    });
    const of = {
      highlightWordAroundCursor: !1,
      minSelectionLength: 1,
      maxMatches: 100,
      wholeWords: !1
    }, Cf = ef.p.define({
      combine: ff => (0, ef.R)(ff, of, {
        highlightWordAroundCursor: (ff, tf) => ff || tf,
        minSelectionLength: Math.min,
        maxMatches: Math.min
      })
    });

    function wf(ff) {
      let tf = [Of, Tf];
      return ff && tf.push(Cf.of(ff)), tf
    }
    const Uf = bf.b.mark({
        class: "cm-selectionMatch"
      }),
      Jf = bf.b.mark({
        class: "cm-selectionMatch cm-selectionMatch-main"
      });

    function rf(ff, tf, If, bf) {
      return (0 == If || ff(tf.sliceDoc(If - 1, If)) != ef.i.Word) && (bf == tf.doc.length || ff(tf.sliceDoc(bf, bf + 1)) != ef.i.Word)
    }
    const Tf = bf.k.fromClass(class {
        constructor(ff) {
          this.nb = this.getDeco(ff)
        }
        update(ff) {
          (ff.selectionSet || ff.docChanged || ff.viewportChanged) && (this.nb = this.getDeco(ff.view))
        }
        getDeco(ff) {
          let tf = ff.state.facet(Cf),
            {
              state: If
            } = ff,
            Lf = If.selection;
          if (Lf.zD.length > 1) return bf.b.none;
          let nf, af = Lf.main,
            df = null;
          if (af.empty) {
            if (!tf.highlightWordAroundCursor) return bf.b.none;
            let ff = If.wordAt(af.head);
            if (!ff) return bf.b.none;
            df = If.charCategorizer(af.head), nf = If.sliceDoc(ff.from, ff.to)
          } else {
            let ff = af.to - af.from;
            if (ff < tf.minSelectionLength || ff > 200) return bf.b.none;
            if (tf.wholeWords) {
              if (nf = If.sliceDoc(af.from, af.to), df = If.charCategorizer(af.head), !rf(df, If, af.from, af.to) || ! function(ff, tf, If, bf) {
                  return ff(tf.sliceDoc(If, If + 1)) == ef.i.Word && ff(tf.sliceDoc(bf - 1, bf)) == ef.i.Word
                }(df, If, af.from, af.to)) return bf.b.none
            } else if (nf = If.sliceDoc(af.from, af.to), !nf) return bf.b.none
          }
          let sf = [];
          for (let ef of ff.ybf) {
            let ff = new Ef(If.doc, nf, ef.from, ef.to);
            for (; !ff.next().done;) {
              let {
                from: ef,
                to: Lf
              } = ff.value;
              if ((!df || rf(df, If, ef, Lf)) && (af.empty && ef <= af.from && Lf >= af.to ? sf.push(Jf.range(ef, Lf)) : (ef >= af.to || Lf <= af.from) && sf.push(Uf.range(ef, Lf)), sf.length > tf.maxMatches)) return bf.b.none
            }
          }
          return bf.b.set(sf)
        }
      }, {
        nb: ff => ff.nb
      }),
      Of = bf.f.baseTheme({
        ".cm-selectionMatch": {
          backgroundColor: "#99ff7780"
        },
        ".cm-searchMatch .cm-selectionMatch": {
          backgroundColor: "transparent"
        }
      });
    const kf = ef.p.define({
      combine: ff => (0, ef.R)(ff, {
        top: !1,
        caseSensitive: !1,
        literal: !1,
        regexp: !1,
        wholeWord: !1,
        createPanel: ff => new It(ff),
        scrollToMatch: ff => bf.f.scrollIntoView(ff)
      })
    });
    class Kf {
      constructor(ff) {
        this.search = ff.search, this.caseSensitive = !!ff.caseSensitive, this.literal = !!ff.literal, this.regexp = !!ff.regexp, this.replace = ff.replace || "", this.valid = !!this.search && (!this.regexp || function(ff) {
          try {
            return new RegExp(ff, df), !0
          } catch (tf) {
            return !1
          }
        }(this.search)), this.unquoted = this.unquote(this.search), this.wholeWord = !!ff.wholeWord, this.test = ff.test
      }
      unquote(ff) {
        return this.literal ? ff : ff.replace(/\\([nrt\\])/g, ((ff, tf) => "n" == tf ? "\n" : "r" == tf ? "\r" : "t" == tf ? "\t" : "\\"))
      }
      eq(ff) {
        return this.search == ff.search && this.replace == ff.replace && this.caseSensitive == ff.caseSensitive && this.regexp == ff.regexp && this.wholeWord == ff.wholeWord && this.test == ff.test
      }
      create() {
        return this.regexp ? new Vf(this) : new Qf(this)
      }
      getCursor(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          If = arguments.length > 2 ? arguments[2] : void 0,
          bf = ff.doc ? ff : ef.l.create({
            doc: ff
          });
        return null == If && (If = bf.doc.length), this.regexp ? Yf(this, bf, tf, If) : Bf(this, bf, tf, If)
      }
    }
    class lf {
      constructor(ff) {
        this.spec = ff
      }
    }

    function Bf(ff, tf, If, bf) {
      let Lf;
      var nf, af;
      return ff.wholeWord && (nf = tf.doc, af = tf.charCategorizer(tf.selection.main.head), Lf = (ff, tf, If, bf) => ((bf > ff || bf + If.length < tf) && (bf = Math.max(0, ff - 2), If = nf.sliceString(bf, Math.min(nf.length, tf + 2))), (af(Af(If, ff - bf)) != ef.i.Word || af(Sf(If, ff - bf)) != ef.i.Word) && (af(Sf(If, tf - bf)) != ef.i.Word || af(Af(If, tf - bf)) != ef.i.Word))), ff.test && (Lf = function(ff, tf, If) {
        return (bf, ef, Lf, nf) => {
          if (If && !If(bf, ef, Lf, nf)) return !1;
          let Ef = bf >= nf && ef <= nf + Lf.length ? Lf.slice(bf - nf, ef - nf) : tf.doc.sliceString(bf, ef);
          return ff(Ef, tf, bf, ef)
        }
      }(ff.test, tf, Lf)), new Ef(tf.doc, ff.unquoted, If, bf, ff.caseSensitive ? void 0 : ff => ff.toLowerCase(), Lf)
    }
    class Qf extends lf {
      constructor(ff) {
        super(ff)
      }
      nextMatch(ff, tf, If) {
        let bf = Bf(this.spec, ff, If, ff.doc.length).nextOverlapping();
        if (bf.done) {
          let If = Math.min(ff.doc.length, tf + this.spec.unquoted.length);
          bf = Bf(this.spec, ff, 0, If).nextOverlapping()
        }
        return bf.done || bf.value.from == tf && bf.value.to == If ? null : bf.value
      }
      prevMatchInRange(ff, tf, If) {
        for (let bf = If;;) {
          let If = Math.max(tf, bf - 1e4 - this.spec.unquoted.length),
            ef = Bf(this.spec, ff, If, bf),
            Lf = null;
          for (; !ef.nextOverlapping().done;) Lf = ef.value;
          if (Lf) return Lf;
          if (If == tf) return null;
          bf -= 1e4
        }
      }
      prevMatch(ff, tf, If) {
        let bf = this.prevMatchInRange(ff, 0, tf);
        return bf || (bf = this.prevMatchInRange(ff, Math.max(0, If - this.spec.unquoted.length), ff.doc.length)), !bf || bf.from == tf && bf.to == If ? null : bf
      }
      getReplacement(ff) {
        return this.spec.unquote(this.spec.replace)
      }
      matchAll(ff, tf) {
        let If = Bf(this.spec, ff, 0, ff.doc.length),
          bf = [];
        for (; !If.next().done;) {
          if (bf.length >= tf) return null;
          bf.push(If.value)
        }
        return bf
      }
      highlight(ff, tf, If, bf) {
        let ef = Bf(this.spec, ff, Math.max(0, tf - this.spec.unquoted.length), Math.min(If + this.spec.unquoted.length, ff.doc.length));
        for (; !ef.next().done;) bf(ef.value.from, ef.value.to)
      }
    }

    function Yf(ff, tf, If, bf) {
      let Lf;
      var nf;
      return ff.wholeWord && (nf = tf.charCategorizer(tf.selection.main.head), Lf = (ff, tf, If) => !If[0].length || (nf(Af(If.input, If.index)) != ef.i.Word || nf(Sf(If.input, If.index)) != ef.i.Word) && (nf(Sf(If.input, If.index + If[0].length)) != ef.i.Word || nf(Af(If.input, If.index + If[0].length)) != ef.i.Word)), ff.test && (Lf = function(ff, tf, If) {
        return (bf, ef, Lf) => (!If || If(bf, ef, Lf)) && ff(Lf[0], tf, bf, ef)
      }(ff.test, tf, Lf)), new sf(tf.doc, ff.search, {
        ignoreCase: !ff.caseSensitive,
        test: Lf
      }, If, bf)
    }

    function Af(ff, tf) {
      return ff.slice((0, ef.Y)(ff, tf, !1), tf)
    }

    function Sf(ff, tf) {
      return ff.slice(tf, (0, ef.Y)(ff, tf))
    }
    class Vf extends lf {
      nextMatch(ff, tf, If) {
        let bf = Yf(this.spec, ff, If, ff.doc.length).next();
        return bf.done && (bf = Yf(this.spec, ff, 0, tf).next()), bf.done ? null : bf.value
      }
      prevMatchInRange(ff, tf, If) {
        for (let bf = 1;; bf++) {
          let ef = Math.max(tf, If - 1e4 * bf),
            Lf = Yf(this.spec, ff, ef, If),
            nf = null;
          for (; !Lf.next().done;) nf = Lf.value;
          if (nf && (ef == tf || nf.from > ef + 10)) return nf;
          if (ef == tf) return null
        }
      }
      prevMatch(ff, tf, If) {
        return this.prevMatchInRange(ff, 0, tf) || this.prevMatchInRange(ff, If, ff.doc.length)
      }
      getReplacement(ff) {
        return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g, ((tf, If) => {
          if ("&" == If) return ff.match[0];
          if ("$" == If) return "$";
          for (let bf = If.length; bf > 0; bf--) {
            let tf = +If.slice(0, bf);
            if (tf > 0 && tf < ff.match.length) return ff.match[tf] + If.slice(bf)
          }
          return tf
        }))
      }
      matchAll(ff, tf) {
        let If = Yf(this.spec, ff, 0, ff.doc.length),
          bf = [];
        for (; !If.next().done;) {
          if (bf.length >= tf) return null;
          bf.push(If.value)
        }
        return bf
      }
      highlight(ff, tf, If, bf) {
        let ef = Yf(this.spec, ff, Math.max(0, tf - 250), Math.min(If + 250, ff.doc.length));
        for (; !ef.next().done;) bf(ef.value.from, ef.value.to)
      }
    }
    const jf = ef.F.define(),
      Rf = ef.F.define(),
      Pf = ef.G.define({
        create: ff => new yf(gf(ff).create(), null),
        update(ff, tf) {
          for (let If of tf.effects) If.is(jf) ? ff = new yf(If.value.create(), ff.panel) : If.is(Rf) && (ff = new yf(ff.query, If.value ? qf : null));
          return ff
        },
        provide: ff => bf.$.from(ff, (ff => ff.panel))
      });
    class yf {
      constructor(ff, tf) {
        this.query = ff, this.panel = tf
      }
    }
    const mf = bf.b.mark({
        class: "cm-searchMatch"
      }),
      hf = bf.b.mark({
        class: "cm-searchMatch cm-searchMatch-selected"
      }),
      vf = bf.k.fromClass(class {
        constructor(ff) {
          this.view = ff, this.nb = this.highlight(ff.state.field(Pf))
        }
        update(ff) {
          let tf = ff.state.field(Pf);
          (tf != ff.startState.field(Pf) || ff.docChanged || ff.selectionSet || ff.viewportChanged) && (this.nb = this.highlight(tf))
        }
        highlight(ff) {
          let {
            query: tf,
            panel: If
          } = ff;
          if (!If || !tf.spec.valid) return bf.b.none;
          let {
            view: Lf
          } = this, nf = new ef.u;
          for (let bf = 0, ef = Lf.ybf, Ef = ef.length; bf < Ef; bf++) {
            let {
              from: ff,
              to: If
            } = ef[bf];
            for (; bf < Ef - 1 && If > ef[bf + 1].from - 500;) If = ef[++bf].to;
            tf.highlight(Lf.state, ff, If, ((ff, tf) => {
              let If = Lf.state.selection.zD.some((If => If.from == ff && If.to == tf));
              nf.add(ff, tf, If ? hf : mf)
            }))
          }
          return nf.finish()
        }
      }, {
        nb: ff => ff.nb
      });

    function Nf(ff) {
      return tf => {
        let If = tf.state.field(Pf, !1);
        return If && If.query.spec.valid ? ff(tf, If) : Hf(tf)
      }
    }
    const Gf = Nf(((ff, tf) => {
        let {
          query: If
        } = tf, {
          to: bf
        } = ff.state.selection.main, Lf = If.nextMatch(ff.state, bf, bf);
        if (!Lf) return !1;
        let nf = ef.k.single(Lf.from, Lf.to),
          Ef = ff.state.facet(kf);
        return ff.dispatch({
          selection: nf,
          effects: [nt(ff, Lf), Ef.scrollToMatch(nf.main, ff)],
          userEvent: "select.search"
        }), Ff(ff), !0
      })),
      Zf = Nf(((ff, tf) => {
        let {
          query: If
        } = tf, {
          state: bf
        } = ff, {
          from: Lf
        } = bf.selection.main, nf = If.prevMatch(bf, Lf, Lf);
        if (!nf) return !1;
        let Ef = ef.k.single(nf.from, nf.to),
          af = ff.state.facet(kf);
        return ff.dispatch({
          selection: Ef,
          effects: [nt(ff, nf), af.scrollToMatch(Ef.main, ff)],
          userEvent: "select.search"
        }), Ff(ff), !0
      })),
      xf = Nf(((ff, tf) => {
        let {
          query: If
        } = tf, bf = If.matchAll(ff.state, 1e3);
        return !(!bf || !bf.length) && (ff.dispatch({
          selection: ef.k.create(bf.map((ff => ef.k.range(ff.from, ff.to)))),
          userEvent: "select.search.matches"
        }), !0)
      })),
      Mf = Nf(((ff, tf) => {
        let {
          query: If
        } = tf, {
          state: Lf
        } = ff, {
          from: nf,
          to: Ef
        } = Lf.selection.main;
        if (Lf.readOnly) return !1;
        let af = If.nextMatch(Lf, nf, nf);
        if (!af) return !1;
        let df, sf, Df = af,
          zf = [],
          uf = [];
        Df.from == nf && Df.to == Ef && (sf = Lf.toText(If.getReplacement(Df)), zf.push({
          from: Df.from,
          to: Df.to,
          insert: sf
        }), Df = If.nextMatch(Lf, Df.from, Df.to), uf.push(bf.f.announce.of(Lf.phrase("replaced match on line $", Lf.doc.lineAt(nf).number) + ".")));
        let Xf = ff.state.changes(zf);
        return Df && (df = ef.k.single(Df.from, Df.to).map(Xf), uf.push(nt(ff, Df)), uf.push(Lf.facet(kf).scrollToMatch(df.main, ff))), ff.dispatch({
          changes: Xf,
          selection: df,
          effects: uf,
          userEvent: "input.replace"
        }), !0
      })),
      Wf = Nf(((ff, tf) => {
        let {
          query: If
        } = tf;
        if (ff.state.readOnly) return !1;
        let ef = If.matchAll(ff.state, 1e9).map((ff => {
          let {
            from: tf,
            to: bf
          } = ff;
          return {
            from: tf,
            to: bf,
            insert: If.getReplacement(ff)
          }
        }));
        if (!ef.length) return !1;
        let Lf = ff.state.phrase("replaced $ matches", ef.length) + ".";
        return ff.dispatch({
          changes: ef,
          effects: bf.f.announce.of(Lf),
          userEvent: "input.replace.all"
        }), !0
      }));

    function qf(ff) {
      return ff.state.facet(kf).createPanel(ff)
    }

    function gf(ff, tf) {
      var If, bf, ef, Lf, nf;
      let Ef = ff.selection.main,
        af = Ef.empty || Ef.to > Ef.from + 100 ? "" : ff.sliceDoc(Ef.from, Ef.to);
      if (tf && !af) return tf;
      let df = ff.facet(kf);
      return new Kf({
        search: (null !== (If = null === tf || void 0 === tf ? void 0 : tf.literal) && void 0 !== If ? If : df.literal) ? af : af.replace(/\n/g, "\\n"),
        caseSensitive: null !== (bf = null === tf || void 0 === tf ? void 0 : tf.caseSensitive) && void 0 !== bf ? bf : df.caseSensitive,
        literal: null !== (ef = null === tf || void 0 === tf ? void 0 : tf.literal) && void 0 !== ef ? ef : df.literal,
        regexp: null !== (Lf = null === tf || void 0 === tf ? void 0 : tf.regexp) && void 0 !== Lf ? Lf : df.regexp,
        wholeWord: null !== (nf = null === tf || void 0 === tf ? void 0 : tf.wholeWord) && void 0 !== nf ? nf : df.wholeWord
      })
    }

    function pf(ff) {
      let tf = (0, bf.y)(ff, qf);
      return tf && tf.dom.querySelector("[main-field]")
    }

    function Ff(ff) {
      let tf = pf(ff);
      tf && tf == ff.root.activeElement && tf.select()
    }
    const Hf = ff => {
        let tf = ff.state.field(Pf, !1);
        if (tf && tf.panel) {
          let If = pf(ff);
          if (If && If != ff.root.activeElement) {
            let bf = gf(ff.state, tf.query.spec);
            bf.valid && ff.dispatch({
              effects: jf.of(bf)
            }), If.focus(), If.select()
          }
        } else ff.dispatch({
          effects: [Rf.of(!0), tf ? jf.of(gf(ff.state, tf.query.spec)) : ef.F.appendConfig.of(dt)]
        });
        return !0
      },
      ft = ff => {
        let tf = ff.state.field(Pf, !1);
        if (!tf || !tf.panel) return !1;
        let If = (0, bf.y)(ff, qf);
        return If && If.dom.contains(ff.root.activeElement) && ff.focus(), ff.dispatch({
          effects: Rf.of(!1)
        }), !0
      },
      tt = [{
        key: "Mod-f",
        run: Hf,
        scope: "editor search-panel"
      }, {
        key: "F3",
        run: Gf,
        shift: Zf,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Mod-g",
        run: Gf,
        shift: Zf,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Escape",
        run: ft,
        scope: "editor search-panel"
      }, {
        key: "Mod-Shift-l",
        run: ff => {
          let {
            state: tf,
            dispatch: If
          } = ff, bf = tf.selection;
          if (bf.zD.length > 1 || bf.main.empty) return !1;
          let {
            from: Lf,
            to: nf
          } = bf.main, af = [], df = 0;
          for (let sf = new Ef(tf.doc, tf.sliceDoc(Lf, nf)); !sf.next().done;) {
            if (af.length > 1e3) return !1;
            sf.value.from == Lf && (df = af.length), af.push(ef.k.range(sf.value.from, sf.value.to))
          }
          return If(tf.update({
            selection: ef.k.create(af, df),
            userEvent: "select.search.matches"
          })), !0
        }
      }, {
        key: "Mod-Alt-g",
        run: ff => {
          let {
            state: tf
          } = ff, If = String(tf.doc.lineAt(ff.state.selection.main.head).number), {
            close: Lf,
            result: nf
          } = (0, bf.Z)(ff, {
            label: tf.phrase("Go to line"),
            input: {
              type: "text",
              name: "line",
              value: If
            },
            focus: !0,
            submitLabel: tf.phrase("go")
          });
          return nf.then((If => {
            let nf = If && /^([+-])?(\d+)?(:\d+)?(%)?$/.exec(If.elements.line.value);
            if (!nf) return void ff.dispatch({
              effects: Lf
            });
            let Ef = tf.doc.lineAt(tf.selection.main.head),
              [, af, df, sf, Df] = nf,
              zf = sf ? +sf.slice(1) : 0,
              uf = df ? +df : Ef.number;
            if (df && Df) {
              let ff = uf / 100;
              af && (ff = ff * ("-" == af ? -1 : 1) + Ef.number / tf.doc.lines), uf = Math.round(tf.doc.lines * ff)
            } else df && af && (uf = uf * ("-" == af ? -1 : 1) + Ef.number);
            let Xf = tf.doc.line(Math.max(1, Math.min(tf.doc.lines, uf))),
              of = ef.k.cursor(Xf.from + Math.max(0, Math.min(zf, Xf.length)));
            ff.dispatch({
              effects: [Lf, bf.f.scrollIntoView(of.from, {
                y: "center"
              })],
              selection: of
            })
          })), !0
        }
      }, {
        key: "Mod-d",
        run: ff => {
          let {
            state: tf,
            dispatch: If
          } = ff, {
            zD: Lf
          } = tf.selection;
          if (Lf.some((ff => ff.from === ff.to))) return (ff => {
            let {
              state: tf,
              dispatch: If
            } = ff, {
              selection: bf
            } = tf, Lf = ef.k.create(bf.zD.map((ff => tf.wordAt(ff.head) || ef.k.cursor(ff.head))), bf.mainIndex);
            return !Lf.eq(bf) && (If(tf.update({
              selection: Lf
            })), !0)
          })({
            state: tf,
            dispatch: If
          });
          let nf = tf.sliceDoc(Lf[0].from, Lf[0].to);
          if (tf.selection.zD.some((ff => tf.sliceDoc(ff.from, ff.to) != nf))) return !1;
          let af = function(ff, tf) {
            let {
              main: If,
              zD: bf
            } = ff.selection, ef = ff.wordAt(If.head), Lf = ef && ef.from == If.from && ef.to == If.to;
            for (let nf = !1, af = new Ef(ff.doc, tf, bf[bf.length - 1].to);;) {
              if (af.next(), !af.done) {
                if (nf && bf.some((ff => ff.from == af.value.from))) continue;
                if (Lf) {
                  let tf = ff.wordAt(af.value.from);
                  if (!tf || tf.from != af.value.from || tf.to != af.value.to) continue
                }
                return af.value
              }
              if (nf) return null;
              af = new Ef(ff.doc, tf, 0, Math.max(0, bf[bf.length - 1].from - 1)), nf = !0
            }
          }(tf, nf);
          return !!af && (If(tf.update({
            selection: tf.selection.addRange(ef.k.range(af.from, af.to), !1),
            effects: bf.f.scrollIntoView(af.to)
          })), !0)
        },
        preventDefault: !0
      }];
    class It {
      constructor(ff) {
        this.view = ff;
        let tf = this.query = ff.state.field(Pf).query.spec;

        function If(ff, tf, If) {
          return (0, Lf.c)("button", {
            class: "cm-button",
            name: ff,
            onclick: tf,
            type: "button"
          }, If)
        }
        this.commit = this.commit.bind(this), this.searchField = (0, Lf.c)("input", {
          value: tf.search,
          placeholder: bt(ff, "Find"),
          "aria-label": bt(ff, "Find"),
          class: "cm-textfield",
          name: "search",
          form: "",
          "main-field": "true",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.replaceField = (0, Lf.c)("input", {
          value: tf.replace,
          placeholder: bt(ff, "Replace"),
          "aria-label": bt(ff, "Replace"),
          class: "cm-textfield",
          name: "replace",
          form: "",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.caseField = (0, Lf.c)("input", {
          type: "checkbox",
          name: "case",
          form: "",
          checked: tf.caseSensitive,
          onchange: this.commit
        }), this.reField = (0, Lf.c)("input", {
          type: "checkbox",
          name: "re",
          form: "",
          checked: tf.regexp,
          onchange: this.commit
        }), this.wordField = (0, Lf.c)("input", {
          type: "checkbox",
          name: "word",
          form: "",
          checked: tf.wholeWord,
          onchange: this.commit
        }), this.dom = (0, Lf.c)("div", {
          onkeydown: ff => this.keydown(ff),
          class: "cm-search"
        }, [this.searchField, If("next", (() => Gf(ff)), [bt(ff, "next")]), If("prev", (() => Zf(ff)), [bt(ff, "previous")]), If("select", (() => xf(ff)), [bt(ff, "all")]), (0, Lf.c)("label", null, [this.caseField, bt(ff, "match case")]), (0, Lf.c)("label", null, [this.reField, bt(ff, "regexp")]), (0, Lf.c)("label", null, [this.wordField, bt(ff, "by word")]), ...ff.state.readOnly ? [] : [(0, Lf.c)("br"), this.replaceField, If("replace", (() => Mf(ff)), [bt(ff, "replace")]), If("replaceAll", (() => Wf(ff)), [bt(ff, "replace all")])], (0, Lf.c)("button", {
          name: "close",
          onclick: () => ft(ff),
          "aria-label": bt(ff, "close"),
          type: "button"
        }, ["\xd7"])])
      }
      commit() {
        let ff = new Kf({
          search: this.searchField.value,
          caseSensitive: this.caseField.checked,
          regexp: this.reField.checked,
          wholeWord: this.wordField.checked,
          replace: this.replaceField.value
        });
        ff.eq(this.query) || (this.query = ff, this.view.dispatch({
          effects: jf.of(ff)
        }))
      }
      keydown(ff) {
        (0, bf.V)(this.view, ff, "search-panel") ? ff.preventDefault(): 13 == ff.keyCode && ff.target == this.searchField ? (ff.preventDefault(), (ff.shiftKey ? Zf : Gf)(this.view)) : 13 == ff.keyCode && ff.target == this.replaceField && (ff.preventDefault(), Mf(this.view))
      }
      update(ff) {
        for (let tf of ff.transactions)
          for (let ff of tf.effects) ff.is(jf) && !ff.value.eq(this.query) && this.setQuery(ff.value)
      }
      setQuery(ff) {
        this.query = ff, this.searchField.value = ff.search, this.replaceField.value = ff.replace, this.caseField.checked = ff.caseSensitive, this.reField.checked = ff.regexp, this.wordField.checked = ff.wholeWord
      }
      mount() {
        this.searchField.select()
      }
      get pos() {
        return 80
      }
      get top() {
        return this.view.state.facet(kf).top
      }
    }

    function bt(ff, tf) {
      return ff.state.phrase(tf)
    }
    const et = 30,
      Lt = /[\s\.,:;?!]/;

    function nt(ff, tf) {
      let {
        from: If,
        to: ef
      } = tf, Lf = ff.state.doc.lineAt(If), nf = ff.state.doc.lineAt(ef).to, Ef = Math.max(Lf.from, If - et), af = Math.min(nf, ef + et), df = ff.state.sliceDoc(Ef, af);
      if (Ef != Lf.from)
        for (let bf = 0; bf < et; bf++)
          if (!Lt.test(df[bf + 1]) && Lt.test(df[bf])) {
            df = df.slice(bf);
            break
          } if (af != nf)
        for (let bf = df.length - 1; bf > df.length - et; bf--)
          if (!Lt.test(df[bf - 1]) && Lt.test(df[bf])) {
            df = df.slice(0, bf);
            break
          } return bf.f.announce.of(`${ff.state.phrase("current match")}. ${df} ${ff.state.phrase("on line")} ${Lf.number}.`)
    }
    const Et = bf.f.baseTheme({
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
      dt = [Pf, ef.r.low(vf), Et]
  },
  53267: (ff, tf, If) => {
    If.d(tf, {
      b: () => Vf,
      d: () => Dt,
      f: () => Qe,
      j: () => an,
      k: () => Ht,
      n: () => Af,
      p: () => SL,
      q: () => He,
      u: () => aL,
      y: () => HL,
      z: () => gL,
      D: () => zn,
      G: () => JL,
      F: () => Rn,
      H: () => oL,
      J: () => qL,
      L: () => ye,
      P: () => An,
      Q: () => qt,
      R: () => kL,
      U: () => QL,
      V: () => ve,
      Z: () => en,
      $: () => bn,
      bb: () => GL
    });
    for (var bf = If(53258), ef = If(53271), Lf = {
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
      }, nf = {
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
      }, Ef = "undefined" != typeof navigator && /Mac/.test(navigator.platform), af = "undefined" != typeof navigator && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent), df = 0; df < 10; df++) Lf[48 + df] = Lf[96 + df] = String(df);
    for (df = 1; df <= 24; df++) Lf[df + 111] = "F" + df;
    for (df = 65; df <= 90; df++) Lf[df] = String.fromCharCode(df + 32), nf[df] = String.fromCharCode(df);
    for (var sf in Lf) nf.hasOwnProperty(sf) || (nf[sf] = Lf[sf]);
    var Df = If(53279);
    let zf = "undefined" != typeof navigator ? navigator : {
        userAgent: "",
        vendor: "",
        platform: ""
      },
      uf = "undefined" != typeof document ? document : {
        documentElement: {
          style: {}
        }
      };
    const Xf = /Edge\/(\d+)/.exec(zf.userAgent),
      of = /MSIE \d/.test(zf.userAgent),
      Cf = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(zf.userAgent),
      wf = !!(of || Cf || Xf),
      Uf = !wf && /gecko\/(\d+)/i.test(zf.userAgent),
      Jf = !wf && /Chrome\/(\d+)/.exec(zf.userAgent),
      rf = "webkitFontSmoothing" in uf.documentElement.style,
      Tf = !wf && /Apple Computer/.test(zf.vendor),
      Of = Tf && (/Mobile\/\w+/.test(zf.userAgent) || zf.maxTouchPoints > 2);
    var kf = {
      mac: Of || /Mac/.test(zf.platform),
      windows: /Win/.test(zf.platform),
      linux: /Linux|X11/.test(zf.platform),
      ie: wf,
      ie_version: of ? uf.documentMode || 6 : Cf ? +Cf[1] : Xf ? +Xf[1] : 0,
      gecko: Uf,
      gecko_version: Uf ? +(/Firefox\/(\d+)/.exec(zf.userAgent) || [0, 0])[1] : 0,
      chrome: !!Jf,
      chrome_version: Jf ? +Jf[1] : 0,
      ios: Of,
      android: /Android\b/.test(zf.userAgent),
      webkit: rf,
      webkit_version: rf ? +(/\bAppleWebKit\/(\d+)/.exec(zf.userAgent) || [0, 0])[1] : 0,
      safari: Tf,
      safari_version: Tf ? +(/\bVersion\/(\d+(\.\d+)?)/.exec(zf.userAgent) || [0, 0])[1] : 0,
      tabSize: null != uf.documentElement.style.tabSize ? "tab-size" : "-moz-tab-size"
    };

    function Kf(ff, tf) {
      for (let If in ff) "class" == If && tf.class ? tf.class += " " + ff.class : "style" == If && tf.style ? tf.style += ";" + ff.style : tf[If] = ff[If];
      return tf
    }
    const lf = Object.create(null);

    function Bf(ff, tf, If) {
      if (ff == tf) return !0;
      ff || (ff = lf), tf || (tf = lf);
      let bf = Object.keys(ff),
        ef = Object.keys(tf);
      if (bf.length - (If && bf.indexOf(If) > -1 ? 1 : 0) != ef.length - (If && ef.indexOf(If) > -1 ? 1 : 0)) return !1;
      for (let Lf of bf)
        if (Lf != If && (-1 == ef.indexOf(Lf) || ff[Lf] !== tf[Lf])) return !1;
      return !0
    }

    function Qf(ff, tf, If) {
      let bf = !1;
      if (tf)
        for (let ef in tf) If && ef in If || (bf = !0, "style" == ef ? ff.style.cssText = "" : ff.removeAttribute(ef));
      if (If)
        for (let ef in If) tf && tf[ef] == If[ef] || (bf = !0, "style" == ef ? ff.style.cssText = If[ef] : ff.setAttribute(ef, If[ef]));
      return bf
    }

    function Yf(ff) {
      let tf = Object.create(null);
      for (let If = 0; If < ff.attributes.length; If++) {
        let bf = ff.attributes[If];
        tf[bf.name] = bf.value
      }
      return tf
    }
    class Af {
      eq(ff) {
        return !1
      }
      updateDOM(ff, tf, If) {
        return !1
      }
      compare(ff) {
        return this == ff || this.constructor == ff.constructor && this.eq(ff)
      }
      get estimatedHeight() {
        return -1
      }
      get lineBreaks() {
        return 0
      }
      ignoreEvent(ff) {
        return !0
      }
      coordsAt(ff, tf, If) {
        return null
      }
      get isHidden() {
        return !1
      }
      get editable() {
        return !1
      }
      destroy(ff) {}
    }
    var Sf = function(ff) {
      return ff[ff.Text = 0] = "Text", ff[ff.WidgetBefore = 1] = "WidgetBefore", ff[ff.WidgetAfter = 2] = "WidgetAfter", ff[ff.WidgetRange = 3] = "WidgetRange", ff
    }(Sf || (Sf = {}));
    class Vf extends bf.C {
      constructor(ff, tf, If, bf) {
        super(), this.startSide = ff, this.endSide = tf, this.widget = If, this.spec = bf
      }
      get heightRelevant() {
        return !1
      }
      static mark(ff) {
        return new jf(ff)
      }
      static widget(ff) {
        let tf = Math.max(-1e4, Math.min(1e4, ff.side || 0)),
          If = !!ff.block;
        return tf += If && !ff.inlineOrder ? tf > 0 ? 3e8 : -4e8 : tf > 0 ? 1e8 : -1e8, new Pf(ff, tf, tf, If, ff.widget || null, !1)
      }
      static replace(ff) {
        let tf, If, bf = !!ff.block;
        if (ff.isBlockGap) tf = -5e8, If = 4e8;
        else {
          let {
            start: ef,
            end: Lf
          } = yf(ff, bf);
          tf = (ef ? bf ? -3e8 : -1 : 5e8) - 1, If = 1 + (Lf ? bf ? 2e8 : 1 : -6e8)
        }
        return new Pf(ff, tf, If, bf, ff.widget || null, !0)
      }
      static line(ff) {
        return new Rf(ff)
      }
      static set(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return bf.y.of(ff, tf)
      }
      hasHeight() {
        return !!this.widget && this.widget.estimatedHeight > -1
      }
    }
    Vf.none = bf.y.empty;
    class jf extends Vf {
      constructor(ff) {
        let {
          start: tf,
          end: If
        } = yf(ff);
        super(tf ? -1 : 5e8, If ? 1 : -6e8, null, ff), this.tagName = ff.tagName || "span", this.attrs = ff.class && ff.attributes ? Kf(ff.attributes, {
          class: ff.class
        }) : ff.class ? {
          class: ff.class
        } : ff.attributes || lf
      }
      eq(ff) {
        return this == ff || ff instanceof jf && this.tagName == ff.tagName && Bf(this.attrs, ff.attrs)
      }
      range(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ff;
        if (ff >= tf) throw new RangeError("Mark decorations may not be empty");
        return super.range(ff, tf)
      }
    }
    jf.prototype.point = !1;
    class Rf extends Vf {
      constructor(ff) {
        super(-2e8, -2e8, null, ff)
      }
      eq(ff) {
        return ff instanceof Rf && this.spec.class == ff.spec.class && Bf(this.spec.attributes, ff.spec.attributes)
      }
      range(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ff;
        if (tf != ff) throw new RangeError("Line decoration ranges must be zero-length");
        return super.range(ff, tf)
      }
    }
    Rf.prototype.mapMode = bf.q.TrackBefore, Rf.prototype.point = !0;
    class Pf extends Vf {
      constructor(ff, tf, If, ef, Lf, nf) {
        super(tf, If, Lf, ff), this.block = ef, this.isReplace = nf, this.mapMode = ef ? tf <= 0 ? bf.q.TrackBefore : bf.q.TrackAfter : bf.q.TrackDel
      }
      get type() {
        return this.startSide != this.endSide ? Sf.WidgetRange : this.startSide <= 0 ? Sf.WidgetBefore : Sf.WidgetAfter
      }
      get heightRelevant() {
        return this.block || !!this.widget && (this.widget.estimatedHeight >= 5 || this.widget.lineBreaks > 0)
      }
      eq(ff) {
        return ff instanceof Pf && (tf = this.widget, If = ff.widget, tf == If || !!(tf && If && tf.compare(If))) && this.block == ff.block && this.startSide == ff.startSide && this.endSide == ff.endSide;
        var tf, If
      }
      range(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ff;
        if (this.isReplace && (ff > tf || ff == tf && this.startSide > 0 && this.endSide <= 0)) throw new RangeError("Invalid range for replacement decoration");
        if (!this.isReplace && tf != ff) throw new RangeError("Widget decorations can only have zero-length ranges");
        return super.range(ff, tf)
      }
    }

    function yf(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        {
          inclusiveStart: If,
          inclusiveEnd: bf
        } = ff;
      return null == If && (If = ff.inclusive), null == bf && (bf = ff.inclusive), {
        start: null !== If && void 0 !== If ? If : tf,
        end: null !== bf && void 0 !== bf ? bf : tf
      }
    }

    function mf(ff, tf, If) {
      let bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        ef = If.length - 1;
      ef >= 0 && If[ef] + bf >= ff ? If[ef] = Math.max(If[ef], tf) : If.push(ff, tf)
    }
    Pf.prototype.point = !0;
    class hf extends bf.C {
      constructor(ff, tf) {
        super(), this.tagName = ff, this.attributes = tf
      }
      eq(ff) {
        return ff == this || ff instanceof hf && this.tagName == ff.tagName && Bf(this.attributes, ff.attributes)
      }
      static create(ff) {
        return new hf(ff.tagName, ff.attributes || lf)
      }
      static set(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return bf.y.of(ff, tf)
      }
    }

    function vf(ff) {
      let tf;
      return tf = 11 == ff.nodeType ? ff.getSelection ? ff : ff.ownerDocument : ff, tf.getSelection()
    }

    function Nf(ff, tf) {
      return !!tf && (ff == tf || ff.contains(1 != tf.nodeType ? tf.parentNode : tf))
    }

    function Gf(ff, tf) {
      if (!tf.anchorNode) return !1;
      try {
        return Nf(ff, tf.anchorNode)
      } catch (If) {
        return !1
      }
    }

    function Zf(ff) {
      return 3 == ff.nodeType ? Lt(ff, 0, ff.nodeValue.length).getClientRects() : 1 == ff.nodeType ? ff.getClientRects() : []
    }

    function xf(ff, tf, If, bf) {
      return !!If && (qf(ff, tf, If, bf, -1) || qf(ff, tf, If, bf, 1))
    }

    function Mf(ff) {
      for (var tf = 0;; tf++)
        if (!(ff = ff.previousSibling)) return tf
    }

    function Wf(ff) {
      return 1 == ff.nodeType && /^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(ff.nodeName)
    }

    function qf(ff, tf, If, bf, ef) {
      for (;;) {
        if (ff == If && tf == bf) return !0;
        if (tf == (ef < 0 ? 0 : gf(ff))) {
          if ("DIV" == ff.nodeName) return !1;
          let If = ff.parentNode;
          if (!If || 1 != If.nodeType) return !1;
          tf = Mf(ff) + (ef < 0 ? 0 : 1), ff = If
        } else {
          if (1 != ff.nodeType) return !1;
          if (1 == (ff = ff.childNodes[tf + (ef < 0 ? -1 : 0)]).nodeType && "false" == ff.contentEditable) return !1;
          tf = ef < 0 ? gf(ff) : 0
        }
      }
    }

    function gf(ff) {
      return 3 == ff.nodeType ? ff.nodeValue.length : ff.childNodes.length
    }

    function pf(ff, tf) {
      let If = tf ? ff.left : ff.right;
      return {
        left: If,
        right: If,
        top: ff.top,
        bottom: ff.bottom
      }
    }

    function Ff(ff) {
      let tf = ff.visualViewport;
      return tf ? {
        left: 0,
        right: tf.width,
        top: 0,
        bottom: tf.height
      } : {
        left: 0,
        right: ff.innerWidth,
        top: 0,
        bottom: ff.innerHeight
      }
    }

    function Hf(ff, tf) {
      let If = tf.width / ff.offsetWidth,
        bf = tf.height / ff.offsetHeight;
      return (If > .995 && If < 1.005 || !isFinite(If) || Math.abs(tf.width - ff.offsetWidth) < 1) && (If = 1), (bf > .995 && bf < 1.005 || !isFinite(bf) || Math.abs(tf.height - ff.offsetHeight) < 1) && (bf = 1), {
        scaleX: If,
        scaleY: bf
      }
    }

    function ft(ff) {
      let tf = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
        If = ff.ownerDocument,
        bf = null,
        ef = null;
      for (let Lf = ff.parentNode; Lf && (Lf != If.body && (tf && !bf || !ef));)
        if (1 == Lf.nodeType) !ef && Lf.scrollHeight > Lf.clientHeight && (ef = Lf), tf && !bf && Lf.scrollWidth > Lf.clientWidth && (bf = Lf), Lf = Lf.assignedSlot || Lf.parentNode;
        else {
          if (11 != Lf.nodeType) break;
          Lf = Lf.host
        } return {
        x: bf,
        y: ef
      }
    }
    hf.prototype.startSide = hf.prototype.endSide = -1;
    class tt {
      constructor() {
        this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0
      }
      eq(ff) {
        return this.anchorNode == ff.anchorNode && this.anchorOffset == ff.anchorOffset && this.focusNode == ff.focusNode && this.focusOffset == ff.focusOffset
      }
      setRange(ff) {
        let {
          anchorNode: tf,
          focusNode: If
        } = ff;
        this.set(tf, Math.min(ff.anchorOffset, tf ? gf(tf) : 0), If, Math.min(ff.focusOffset, If ? gf(If) : 0))
      }
      set(ff, tf, If, bf) {
        this.anchorNode = ff, this.anchorOffset = tf, this.focusNode = If, this.focusOffset = bf
      }
    }
    let It, bt = null;

    function et(ff) {
      if (ff.setActive) return ff.setActive();
      if (bt) return ff.focus(bt);
      let tf = [];
      for (let If = ff; If && (tf.push(If, If.scrollTop, If.scrollLeft), If != If.ownerDocument); If = If.parentNode);
      if (ff.focus(null == bt ? {
          get preventScroll() {
            return bt = {
              preventScroll: !0
            }, !0
          }
        } : void 0), !bt) {
        bt = !1;
        for (let ff = 0; ff < tf.length;) {
          let If = tf[ff++],
            bf = tf[ff++],
            ef = tf[ff++];
          If.scrollTop != bf && (If.scrollTop = bf), If.scrollLeft != ef && (If.scrollLeft = ef)
        }
      }
    }

    function Lt(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tf,
        bf = It || (It = document.createRange());
      return bf.setEnd(ff, If), bf.setStart(ff, tf), bf
    }

    function nt(ff, tf, If, bf) {
      let ef = {
        key: tf,
        code: tf,
        keyCode: If,
        which: If,
        cancelable: !0
      };
      bf && ({
        altKey: ef.altKey,
        ctrlKey: ef.ctrlKey,
        shiftKey: ef.shiftKey,
        metaKey: ef.metaKey
      } = bf);
      let Lf = new KeyboardEvent("keydown", ef);
      Lf.synthetic = !0, ff.dispatchEvent(Lf);
      let nf = new KeyboardEvent("keyup", ef);
      return nf.synthetic = !0, ff.dispatchEvent(nf), Lf.defaultPrevented || nf.defaultPrevented
    }

    function Et(ff) {
      return ff instanceof Window ? ff.pageYOffset > Math.max(0, ff.document.documentElement.scrollHeight - ff.innerHeight - 4) : ff.scrollTop > Math.max(1, ff.scrollHeight - ff.clientHeight - 4)
    }

    function dt(ff, tf) {
      for (let If = ff, bf = tf;;) {
        if (3 == If.nodeType && bf > 0) return {
          node: If,
          offset: bf
        };
        if (1 == If.nodeType && bf > 0) {
          if ("false" == If.contentEditable) return null;
          If = If.childNodes[bf - 1], bf = gf(If)
        } else {
          if (!If.parentNode || Wf(If)) return null;
          bf = Mf(If), If = If.parentNode
        }
      }
    }

    function ct(ff, tf) {
      for (let If = ff, bf = tf;;) {
        if (3 == If.nodeType && bf < If.nodeValue.length) return {
          node: If,
          offset: bf
        };
        if (1 == If.nodeType && bf < If.childNodes.length) {
          if ("false" == If.contentEditable) return null;
          If = If.childNodes[bf], bf = 0
        } else {
          if (!If.parentNode || Wf(If)) return null;
          bf = Mf(If) + 1, If = If.parentNode
        }
      }
    }
    kf.safari && kf.safari_version >= 26 && (bt = !1);
    class st {
      constructor(ff, tf) {
        let If = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.node = ff, this.offset = tf, this.precise = If
      }
      static before(ff, tf) {
        return new st(ff.parentNode, Mf(ff), tf)
      }
      static after(ff, tf) {
        return new st(ff.parentNode, Mf(ff) + 1, tf)
      }
    }
    var Dt = function(ff) {
      return ff[ff.LTR = 0] = "LTR", ff[ff.RTL = 1] = "RTL", ff
    }(Dt || (Dt = {}));
    const zt = Dt.LTR,
      ut = Dt.RTL;

    function Xt(ff) {
      let tf = [];
      for (let If = 0; If < ff.length; If++) tf.push(1 << +ff[If]);
      return tf
    }
    const ot = Xt("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"),
      Ct = Xt("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333"),
      wt = Object.create(null),
      Ut = [];
    for (let Pn of ["()", "[]", "{}"]) {
      let ff = Pn.charCodeAt(0),
        tf = Pn.charCodeAt(1);
      wt[ff] = tf, wt[tf] = -ff
    }

    function Jt(ff) {
      return ff <= 247 ? ot[ff] : 1424 <= ff && ff <= 1524 ? 2 : 1536 <= ff && ff <= 1785 ? Ct[ff - 1536] : 1774 <= ff && ff <= 2220 ? 4 : 8192 <= ff && ff <= 8204 ? 256 : 64336 <= ff && ff <= 65023 ? 4 : 1
    }
    const rt = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/;
    class Tt {
      get dir() {
        return this.level % 2 ? ut : zt
      }
      constructor(ff, tf, If) {
        this.from = ff, this.to = tf, this.level = If
      }
      side(ff, tf) {
        return this.dir == tf == ff ? this.to : this.from
      }
      forward(ff, tf) {
        return ff == (this.dir == tf)
      }
      static find(ff, tf, If, bf) {
        let ef = -1;
        for (let Lf = 0; Lf < ff.length; Lf++) {
          let nf = ff[Lf];
          if (nf.from <= tf && nf.to >= tf) {
            if (nf.level == If) return Lf;
            (ef < 0 || (0 != bf ? bf < 0 ? nf.from < tf : nf.to > tf : ff[ef].level > nf.level)) && (ef = Lf)
          }
        }
        if (ef < 0) throw new RangeError("Index out of range");
        return ef
      }
    }

    function Ot(ff, tf) {
      if (ff.length != tf.length) return !1;
      for (let If = 0; If < ff.length; If++) {
        let bf = ff[If],
          ef = tf[If];
        if (bf.from != ef.from || bf.to != ef.to || bf.direction != ef.direction || !Ot(bf.inner, ef.inner)) return !1
      }
      return !0
    }
    const kt = [];

    function Kt(ff, tf, If, bf, ef, Lf, nf) {
      let Ef = bf % 2 ? 2 : 1;
      if (bf % 2 == ef % 2)
        for (let af = tf, df = 0; af < If;) {
          let tf = !0,
            sf = !1;
          if (df == Lf.length || af < Lf[df].from) {
            let ff = kt[af];
            ff != Ef && (tf = !1, sf = 16 == ff)
          }
          let Df = tf || 1 != Ef ? null : [],
            zf = tf ? bf : bf + 1,
            uf = af;
          ff: for (;;)
            if (df < Lf.length && uf == Lf[df].from) {
              if (sf) break ff;
              let Xf = Lf[df];
              if (!tf)
                for (let ff = Xf.to, tf = df + 1;;) {
                  if (ff == If) break ff;
                  if (!(tf < Lf.length && Lf[tf].from == ff)) {
                    if (kt[ff] == Ef) break ff;
                    break
                  }
                  ff = Lf[tf++].to
                }
              if (df++, Df) Df.push(Xf);
              else {
                Xf.from > af && nf.push(new Tt(af, Xf.from, zf)), lt(ff, Xf.direction == zt != !(zf % 2) ? bf + 1 : bf, ef, Xf.inner, Xf.from, Xf.to, nf), af = Xf.to
              }
              uf = Xf.to
            } else {
              if (uf == If || (tf ? kt[uf] != Ef : kt[uf] == Ef)) break;
              uf++
            } Df ? Kt(ff, af, uf, bf + 1, ef, Df, nf) : af < uf && nf.push(new Tt(af, uf, zf)), af = uf
        } else
          for (let af = If, df = Lf.length; af > tf;) {
            let If = !0,
              sf = !1;
            if (!df || af > Lf[df - 1].to) {
              let ff = kt[af - 1];
              ff != Ef && (If = !1, sf = 16 == ff)
            }
            let Df = If || 1 != Ef ? null : [],
              zf = If ? bf : bf + 1,
              uf = af;
            ff: for (;;)
              if (df && uf == Lf[df - 1].to) {
                if (sf) break ff;
                let Xf = Lf[--df];
                if (!If)
                  for (let ff = Xf.from, If = df;;) {
                    if (ff == tf) break ff;
                    if (!If || Lf[If - 1].to != ff) {
                      if (kt[ff - 1] == Ef) break ff;
                      break
                    }
                    ff = Lf[--If].from
                  }
                if (Df) Df.push(Xf);
                else {
                  Xf.to < af && nf.push(new Tt(Xf.to, af, zf)), lt(ff, Xf.direction == zt != !(zf % 2) ? bf + 1 : bf, ef, Xf.inner, Xf.from, Xf.to, nf), af = Xf.from
                }
                uf = Xf.from
              } else {
                if (uf == tf || (If ? kt[uf - 1] != Ef : kt[uf - 1] == Ef)) break;
                uf--
              } Df ? Kt(ff, uf, af, bf + 1, ef, Df, nf) : uf < af && nf.push(new Tt(uf, af, zf)), af = uf
          }
    }

    function lt(ff, tf, If, bf, ef, Lf, nf) {
      let Ef = tf % 2 ? 2 : 1;
      ! function(ff, tf, If, bf, ef) {
        for (let Lf = 0; Lf <= bf.length; Lf++) {
          let nf = Lf ? bf[Lf - 1].to : tf,
            Ef = Lf < bf.length ? bf[Lf].from : If,
            af = Lf ? 256 : ef;
          for (let tf = nf, If = af, bf = af; tf < Ef; tf++) {
            let ef = Jt(ff.charCodeAt(tf));
            512 == ef ? ef = If : 8 == ef && 4 == bf && (ef = 16), kt[tf] = 4 == ef ? 2 : ef, 7 & ef && (bf = ef), If = ef
          }
          for (let ff = nf, tf = af, bf = af; ff < Ef; ff++) {
            let ef = kt[ff];
            if (128 == ef) ff < Ef - 1 && tf == kt[ff + 1] && 24 & tf ? ef = kt[ff] = tf : kt[ff] = 256;
            else if (64 == ef) {
              let ef = ff + 1;
              for (; ef < Ef && 64 == kt[ef];) ef++;
              let Lf = ff && 8 == tf || ef < If && 8 == kt[ef] ? 1 == bf ? 1 : 8 : 256;
              for (let tf = ff; tf < ef; tf++) kt[tf] = Lf;
              ff = ef - 1
            } else 8 == ef && 1 == bf && (kt[ff] = 1);
            tf = ef, 7 & ef && (bf = ef)
          }
        }
      }(ff, ef, Lf, bf, Ef),
      function(ff, tf, If, bf, ef) {
        let Lf = 1 == ef ? 2 : 1;
        for (let nf = 0, Ef = 0, af = 0; nf <= bf.length; nf++) {
          let df = nf ? bf[nf - 1].to : tf,
            sf = nf < bf.length ? bf[nf].from : If;
          for (let tf, If, bf, nf = df; nf < sf; nf++)
            if (If = wt[tf = ff.charCodeAt(nf)])
              if (If < 0) {
                for (let ff = Ef - 3; ff >= 0; ff -= 3)
                  if (Ut[ff + 1] == -If) {
                    let tf = Ut[ff + 2],
                      If = 2 & tf ? ef : 4 & tf ? 1 & tf ? Lf : ef : 0;
                    If && (kt[nf] = kt[Ut[ff]] = If), Ef = ff;
                    break
                  }
              } else {
                if (189 == Ut.length) break;
                Ut[Ef++] = nf, Ut[Ef++] = tf, Ut[Ef++] = af
              }
          else if (2 == (bf = kt[nf]) || 1 == bf) {
            let ff = bf == ef;
            af = ff ? 0 : 1;
            for (let tf = Ef - 3; tf >= 0; tf -= 3) {
              let If = Ut[tf + 2];
              if (2 & If) break;
              if (ff) Ut[tf + 2] |= 2;
              else {
                if (4 & If) break;
                Ut[tf + 2] |= 4
              }
            }
          }
        }
      }(ff, ef, Lf, bf, Ef),
      function(ff, tf, If, bf) {
        for (let ef = 0, Lf = bf; ef <= If.length; ef++) {
          let nf = ef ? If[ef - 1].to : ff,
            Ef = ef < If.length ? If[ef].from : tf;
          for (let af = nf; af < Ef;) {
            let nf = kt[af];
            if (256 == nf) {
              let nf = af + 1;
              for (;;)
                if (nf == Ef) {
                  if (ef == If.length) break;
                  nf = If[ef++].to, Ef = ef < If.length ? If[ef].from : tf
                } else {
                  if (256 != kt[nf]) break;
                  nf++
                } let df = 1 == Lf,
                sf = df == (1 == (nf < tf ? kt[nf] : bf)) ? df ? 1 : 2 : bf;
              for (let tf = nf, bf = ef, Lf = bf ? If[bf - 1].to : ff; tf > af;) tf == Lf && (tf = If[--bf].from, Lf = bf ? If[bf - 1].to : ff), kt[--tf] = sf;
              af = nf
            } else Lf = nf, af++
          }
        }
      }(ef, Lf, bf, Ef), Kt(ff, ef, Lf, tf, If, bf, nf)
    }

    function Bt(ff, tf, If) {
      if (!ff) return [new Tt(0, 0, tf == ut ? 1 : 0)];
      if (tf == zt && !If.length && !rt.test(ff)) return Qt(ff.length);
      if (If.length)
        for (; ff.length > kt.length;) kt[kt.length] = 256;
      let bf = [],
        ef = tf == zt ? 0 : 1;
      return lt(ff, ef, ef, If, 0, ff.length, bf), bf
    }

    function Qt(ff) {
      return [new Tt(0, ff, 0)]
    }
    let Yt = "";

    function At(ff, tf, If, ef, Lf) {
      var nf;
      let Ef = ef.head - ff.from,
        af = Tt.find(tf, Ef, null !== (nf = ef.bidiLevel) && void 0 !== nf ? nf : -1, ef.assoc),
        df = tf[af],
        sf = df.side(Lf, If);
      if (Ef == sf) {
        let ff = af += Lf ? 1 : -1;
        if (ff < 0 || ff >= tf.length) return null;
        df = tf[af = ff], Ef = df.side(!Lf, If), sf = df.side(Lf, If)
      }
      let Df = (0, bf.Y)(ff.text, Ef, df.forward(Lf, If));
      (Df < df.from || Df > df.to) && (Df = sf), Yt = ff.text.slice(Math.min(Ef, Df), Math.max(Ef, Df));
      let zf = af == (Lf ? tf.length - 1 : 0) ? null : tf[af + (Lf ? 1 : -1)];
      return zf && Df == sf && zf.level + (Lf ? 0 : 1) < df.level ? bf.k.cursor(zf.side(!Lf, If) + ff.from, zf.forward(Lf, If) ? 1 : -1, zf.level) : bf.k.cursor(Df + ff.from, df.forward(Lf, If) ? -1 : 1, df.level)
    }

    function St(ff, tf, If) {
      for (let bf = tf; bf < If; bf++) {
        let tf = Jt(ff.charCodeAt(bf));
        if (1 == tf) return zt;
        if (2 == tf || 4 == tf) return ut
      }
      return zt
    }
    const Vt = bf.p.define(),
      jt = bf.p.define(),
      Rt = bf.p.define(),
      Pt = bf.p.define(),
      yt = bf.p.define(),
      mt = bf.p.define(),
      ht = bf.p.define(),
      vt = bf.p.define(),
      Nt = bf.p.define(),
      Gt = bf.p.define({
        combine: ff => ff.some((ff => ff))
      }),
      Zt = bf.p.define({
        combine: ff => ff.some((ff => ff))
      }),
      xt = bf.p.define();
    class it {
      constructor(ff, tf, If, bf, ef) {
        let Lf = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.range = ff, this.y = tf, this.x = If, this.yMargin = bf, this.xMargin = ef, this.isSnapshot = Lf
      }
      map(ff) {
        return ff.empty ? this : new it(this.range.map(ff), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
      clip(ff) {
        return this.range.to <= ff.doc.length ? this : new it(bf.k.cursor(ff.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
    }
    const Mt = bf.F.define({
        map: (ff, tf) => ff.map(tf)
      }),
      Wt = bf.F.define();

    function qt(ff, tf, If) {
      let bf = ff.facet(Pt);
      bf.length ? bf[0](tf) : window.onerror && window.onerror(String(tf), If, void 0, void 0, tf) || (If ? console.error(If + ":", tf) : console.error(tf))
    }
    const gt = bf.p.define({
      combine: ff => !ff.length || ff[0]
    });
    let pt = 0;
    const Ft = bf.p.define({
      combine: ff => ff.filter(((tf, If) => {
        for (let bf = 0; bf < If; bf++)
          if (ff[bf].plugin == tf.plugin) return !1;
        return !0
      }))
    });
    class Ht {
      constructor(ff, tf, If, bf, ef) {
        this.id = ff, this.create = tf, this.domEventHandlers = If, this.domEventObservers = bf, this.baseExtensions = ef(this), this.extension = this.baseExtensions.concat(Ft.of({
          plugin: this,
          arg: void 0
        }))
      }
      of(ff) {
        return this.baseExtensions.concat(Ft.of({
          plugin: this,
          arg: ff
        }))
      }
      static define(ff, tf) {
        const {
          eventHandlers: If,
          eventObservers: bf,
          provide: ef,
          nb: Lf
        } = tf || {};
        return new Ht(pt++, ff, If, bf, (ff => {
          let tf = [];
          return Lf && tf.push(bI.of((tf => {
            let If = tf.plugin(ff);
            return If ? Lf(If) : Vf.none
          }))), ef && tf.push(ef(ff)), tf
        }))
      }
      static fromClass(ff, tf) {
        return Ht.define(((tf, If) => new ff(tf, If)), tf)
      }
    }
    class fI {
      constructor(ff) {
        this.spec = ff, this.mustUpdate = null, this.value = null
      }
      get plugin() {
        return this.spec && this.spec.plugin
      }
      update(ff) {
        if (this.value) {
          if (this.mustUpdate) {
            let ff = this.mustUpdate;
            if (this.mustUpdate = null, this.value.update) try {
              this.value.update(ff)
            } catch (tf) {
              if (qt(ff.state, tf, "CodeMirror plugin crashed"), this.value.destroy) try {
                this.value.destroy()
              } catch (If) {}
              this.deactivate()
            }
          }
        } else if (this.spec) try {
          this.value = this.spec.plugin.create(ff, this.spec.arg)
        } catch (tf) {
          qt(ff.state, tf, "CodeMirror plugin crashed"), this.deactivate()
        }
        return this
      }
      destroy(ff) {
        var tf;
        if (null === (tf = this.value) || void 0 === tf ? void 0 : tf.destroy) try {
          this.value.destroy()
        } catch (If) {
          qt(ff.state, If, "CodeMirror plugin crashed")
        }
      }
      deactivate() {
        this.spec = this.value = null
      }
    }
    const tI = bf.p.define(),
      II = bf.p.define(),
      bI = bf.p.define(),
      eI = bf.p.define(),
      LI = bf.p.define(),
      nI = bf.p.define(),
      EI = bf.p.define();

    function aI(ff, tf) {
      let If = ff.state.facet(EI);
      if (!If.length) return If;
      let ef = If.map((tf => tf instanceof Function ? tf(ff) : tf)),
        Lf = [];
      return bf.y.spans(ef, tf.from, tf.to, {
        point() {},
        span(ff, If, bf, ef) {
          let nf = ff - tf.from,
            Ef = If - tf.from,
            af = Lf;
          for (let Lf = bf.length - 1; Lf >= 0; Lf--, ef--) {
            let ff, If = bf[Lf].spec.bidiIsolate;
            if (null == If && (If = St(tf.text, nf, Ef)), ef > 0 && af.length && (ff = af[af.length - 1]).to == nf && ff.direction == If) ff.to = Ef, af = ff.inner;
            else {
              let ff = {
                from: nf,
                to: Ef,
                direction: If,
                inner: []
              };
              af.push(ff), af = ff.inner
            }
          }
        }
      }), Lf
    }
    const dI = bf.p.define();

    function cI(ff) {
      let tf = 0,
        If = 0,
        bf = 0,
        ef = 0;
      for (let Lf of ff.state.facet(dI)) {
        let nf = Lf(ff);
        nf && (null != nf.left && (tf = Math.max(tf, nf.left)), null != nf.right && (If = Math.max(If, nf.right)), null != nf.top && (bf = Math.max(bf, nf.top)), null != nf.bottom && (ef = Math.max(ef, nf.bottom)))
      }
      return {
        left: tf,
        right: If,
        top: bf,
        bottom: ef
      }
    }
    const sI = bf.p.define();
    class DI {
      constructor(ff, tf, If, bf) {
        this.fromA = ff, this.toA = tf, this.fromB = If, this.toB = bf
      }
      join(ff) {
        return new DI(Math.min(this.fromA, ff.fromA), Math.max(this.toA, ff.toA), Math.min(this.fromB, ff.fromB), Math.max(this.toB, ff.toB))
      }
      addToSet(ff) {
        let tf = ff.length,
          If = this;
        for (; tf > 0; tf--) {
          let bf = ff[tf - 1];
          if (!(bf.fromA > If.toA)) {
            if (bf.toA < If.fromA) break;
            If = If.join(bf), ff.splice(tf - 1, 1)
          }
        }
        return ff.splice(tf, 0, If), ff
      }
      static extendWithRanges(ff, tf) {
        if (0 == tf.length) return ff;
        let If = [];
        for (let bf = 0, ef = 0, Lf = 0;;) {
          let nf = bf < ff.length ? ff[bf].fromB : 1e9,
            Ef = ef < tf.length ? tf[ef] : 1e9,
            af = Math.min(nf, Ef);
          if (1e9 == af) break;
          let df = af + Lf,
            sf = af,
            Df = df;
          for (;;)
            if (ef < tf.length && tf[ef] <= sf) {
              let If = tf[ef + 1];
              ef += 2, sf = Math.max(sf, If);
              for (let tf = bf; tf < ff.length && ff[tf].fromB <= sf; tf++) Lf = ff[tf].toA - ff[tf].toB;
              Df = Math.max(Df, If + Lf)
            } else {
              if (!(bf < ff.length && ff[bf].fromB <= sf)) break;
              {
                let tf = ff[bf++];
                sf = Math.max(sf, tf.toB), Df = Math.max(Df, tf.toA), Lf = tf.toA - tf.toB
              }
            } If.push(new DI(df, Df, af, sf))
        }
        return If
      }
    }
    class zI {
      constructor(ff, tf, If) {
        this.view = ff, this.state = tf, this.transactions = If, this.flags = 0, this.startState = ff.state, this.changes = bf.ChangeSet.empty(this.startState.doc.length);
        for (let bf of If) this.changes = this.changes.compose(bf.changes);
        let ef = [];
        this.changes.iterChangedRanges(((ff, tf, If, bf) => ef.push(new DI(ff, tf, If, bf)))), this.changedRanges = ef
      }
      static create(ff, tf, If) {
        return new zI(ff, tf, If)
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
        return this.transactions.some((ff => ff.selection))
      }
      get empty() {
        return 0 == this.flags && 0 == this.transactions.length
      }
    }
    const uI = [];
    class XI {
      constructor(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.dom = ff, this.length = tf, this.flags = If, this.parent = null, ff.cmTile = this
      }
      get breakAfter() {
        return 1 & this.flags
      }
      get children() {
        return uI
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
      sync(ff) {
        if (this.flags |= 2, 4 & this.flags) {
          this.flags &= -5;
          let ff = this.domAttrs;
          ff && function(ff, tf) {
            for (let If = ff.attributes.length - 1; If >= 0; If--) {
              let bf = ff.attributes[If].name;
              null == tf[bf] && ff.removeAttribute(bf)
            }
            for (let If in tf) {
              let bf = tf[If];
              "style" == If ? ff.style.cssText = bf : ff.getAttribute(If) != bf && ff.setAttribute(If, bf)
            }
          }(this.dom, ff)
        }
      }
      toString() {
        return this.constructor.name + (this.children.length ? `(${this.children})` : "") + (this.breakAfter ? "#" : "")
      }
      destroy() {
        this.parent = null
      }
      setDOM(ff) {
        this.dom = ff, ff.cmTile = this
      }
      get posAtStart() {
        return this.parent ? this.parent.posBefore(this) : 0
      }
      get posAtEnd() {
        return this.posAtStart + this.length
      }
      posBefore(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.posAtStart;
        for (let If of this.children) {
          if (If == ff) return tf;
          tf += If.length + If.breakAfter
        }
        throw new RangeError("Invalid child in posBefore")
      }
      posAfter(ff) {
        return this.posBefore(ff) + ff.length
      }
      covers(ff) {
        return !0
      }
      coordsIn(ff, tf) {
        return null
      }
      domPosFor(ff, tf) {
        let If = Mf(this.dom),
          bf = this.length ? ff > 0 : tf > 0;
        return new st(this.parent.dom, If + (bf ? 1 : 0), 0 == ff || ff == this.length)
      }
      markDirty(ff) {
        this.flags &= -3, ff && (this.flags |= 4), this.parent && 2 & this.parent.flags && this.parent.markDirty(!1)
      }
      get overrideDOMText() {
        return null
      }
      get root() {
        for (let ff = this; ff; ff = ff.parent)
          if (ff instanceof wI) return ff;
        return null
      }
      static get(ff) {
        return ff.cmTile
      }
    }
    class oI extends XI {
      constructor(ff) {
        super(ff, 0), this._children = []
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
      append(ff) {
        this.children.push(ff), ff.parent = this
      }
      sync(ff) {
        if (2 & this.flags) return;
        super.sync(ff);
        let tf, If = this.dom,
          bf = null,
          ef = (null === ff || void 0 === ff ? void 0 : ff.node) == If ? ff : null,
          Lf = 0;
        for (let nf of this.children) {
          if (nf.sync(ff), Lf += nf.length + nf.breakAfter, tf = bf ? bf.nextSibling : If.firstChild, ef && tf != nf.dom && (ef.written = !0), nf.dom.parentNode == If)
            for (; tf && tf != nf.dom;) tf = CI(tf);
          else If.insertBefore(nf.dom, tf);
          bf = nf.dom
        }
        for (tf = bf ? bf.nextSibling : If.firstChild, ef && tf && (ef.written = !0); tf;) tf = CI(tf);
        this.length = Lf
      }
    }

    function CI(ff) {
      let tf = ff.nextSibling;
      return ff.parentNode.removeChild(ff), tf
    }
    class wI extends oI {
      constructor(ff, tf) {
        super(tf), this.view = ff
      }
      owns(ff) {
        for (; ff; ff = ff.parent)
          if (ff == this) return !0;
        return !1
      }
      isBlock() {
        return !0
      }
      nearest(ff) {
        for (;;) {
          if (!ff) return null;
          let tf = XI.get(ff);
          if (tf && this.owns(tf)) return tf;
          ff = ff.parentNode
        }
      }
      blockTiles(ff) {
        for (let tf = [], If = this, bf = 0, ef = 0;;)
          if (bf == If.children.length) {
            if (!tf.length) return;
            If = If.parent, If.breakAfter && ef++, bf = tf.pop()
          } else {
            let Lf = If.children[bf++];
            if (Lf instanceof UI) tf.push(bf), If = Lf, bf = 0;
            else {
              let tf = ef + Lf.length,
                If = ff(Lf, ef);
              if (void 0 !== If) return If;
              ef = tf + Lf.breakAfter
            }
          }
      }
      resolveBlock(ff, tf) {
        let If, bf, ef = -1,
          Lf = -1;
        if (this.blockTiles(((nf, Ef) => {
            let af = Ef + nf.length;
            if (ff >= Ef && ff <= af) {
              if (nf.isWidget() && tf >= -1 && tf <= 1) {
                if (32 & nf.flags) return !0;
                16 & nf.flags && (If = void 0)
              }(Ef < ff || ff == af && (tf < -1 ? nf.length : nf.covers(1))) && (!If || !nf.isWidget() && If.isWidget()) && (If = nf, ef = ff - Ef), (af > ff || ff == Ef && (tf > 1 ? nf.length : nf.covers(-1))) && (!bf || !nf.isWidget() && bf.isWidget()) && (bf = nf, Lf = ff - Ef)
            }
          })), !If && !bf) throw new Error("No tile at position " + ff);
        return If && tf < 0 || !bf ? {
          tile: If,
          offset: ef
        } : {
          tile: bf,
          offset: Lf
        }
      }
    }
    class UI extends oI {
      constructor(ff, tf) {
        super(ff), this.wrapper = tf
      }
      isBlock() {
        return !0
      }
      covers(ff) {
        return !!this.children.length && (ff < 0 ? this.children[0].covers(-1) : this.lastChild.covers(1))
      }
      get domAttrs() {
        return this.wrapper.attributes
      }
      static of (ff, tf) {
        let If = new UI(tf || document.createElement(ff.tagName), ff);
        return tf || (If.flags |= 4), If
      }
    }
    class JI extends oI {
      constructor(ff, tf) {
        super(ff), this.attrs = tf
      }
      isLine() {
        return !0
      }
      static start(ff, tf, If) {
        let bf = new JI(tf || document.createElement("div"), ff);
        return tf && If || (bf.flags |= 4), bf
      }
      get domAttrs() {
        return this.attrs
      }
      resolveInline(ff, tf, If) {
        let bf = null,
          ef = -1,
          Lf = null,
          nf = -1;
        ! function ff(Ef, af) {
          for (let df = 0, sf = 0; df < Ef.children.length && sf <= af; df++) {
            let Df = Ef.children[df],
              zf = sf + Df.length;
            zf >= af && (Df.isComposite() ? ff(Df, af - sf) : (!Lf || Lf.isHidden && (tf > 0 || If && rI(Lf, Df))) && (zf > af || 32 & Df.flags) ? (Lf = Df, nf = af - sf) : (sf < af || 16 & Df.flags && !Df.isHidden) && (bf = Df, ef = af - sf)), sf = zf
          }
        }(this, ff);
        let Ef = (tf < 0 ? bf : Lf) || bf || Lf;
        return Ef ? {
          tile: Ef,
          offset: Ef == bf ? ef : nf
        } : null
      }
      coordsIn(ff, tf) {
        let If = this.resolveInline(ff, tf, !0);
        return If ? If.tile.coordsIn(Math.max(0, If.offset), tf) : function(ff) {
          let tf = ff.dom.lastChild;
          if (!tf) return ff.dom.getBoundingClientRect();
          let If = Zf(tf);
          return If[If.length - 1] || null
        }(this)
      }
      domIn(ff, tf) {
        let If = this.resolveInline(ff, tf);
        if (If) {
          let {
            tile: ff,
            offset: bf
          } = If;
          if (this.dom.contains(ff.dom)) return ff.isText() ? new st(ff.dom, Math.min(ff.dom.nodeValue.length, bf)) : ff.domPosFor(bf, 16 & ff.flags ? 1 : 32 & ff.flags ? -1 : tf);
          let ef = If.tile.parent,
            Lf = !1;
          for (let tf of ef.children) {
            if (Lf) return new st(tf.dom, 0);
            tf == If.tile && (Lf = !0)
          }
        }
        return new st(this.dom, 0)
      }
    }

    function rI(ff, tf) {
      let If = ff.coordsIn(0, 1),
        bf = tf.coordsIn(0, 1);
      return If && bf && bf.top < If.bottom
    }
    class TI extends oI {
      constructor(ff, tf) {
        super(ff), this.mark = tf
      }
      get domAttrs() {
        return this.mark.attrs
      }
      static of (ff, tf) {
        let If = new TI(tf || document.createElement(ff.tagName), ff);
        return tf || (If.flags |= 4), If
      }
    }
    class OI extends XI {
      constructor(ff, tf) {
        super(ff, tf.length), this.text = tf
      }
      sync(ff) {
        2 & this.flags || (super.sync(ff), this.dom.nodeValue != this.text && (ff && ff.node == this.dom && (ff.written = !0), this.dom.nodeValue = this.text))
      }
      isText() {
        return !0
      }
      toString() {
        return JSON.stringify(this.text)
      }
      coordsIn(ff, tf) {
        let If = this.dom.nodeValue.length;
        ff > If && (ff = If);
        let bf = ff,
          ef = ff,
          Lf = 0;
        0 == ff && tf < 0 || ff == If && tf >= 0 ? kf.chrome || kf.gecko || (ff ? (bf--, Lf = 1) : ef < If && (ef++, Lf = -1)) : tf < 0 ? bf-- : ef < If && ef++;
        let nf = Lt(this.dom, bf, ef).getClientRects();
        if (!nf.length) return null;
        let Ef = nf[(Lf ? Lf < 0 : tf >= 0) ? 0 : nf.length - 1];
        return kf.safari && !Lf && 0 == Ef.width && (Ef = Array.prototype.find.call(nf, (ff => ff.width)) || Ef), Lf ? pf(Ef, Lf < 0) : Ef || null
      }
      static of (ff, tf) {
        let If = new OI(tf || document.createTextNode(ff), ff);
        return tf || (If.flags |= 2), If
      }
    }
    class kI extends XI {
      constructor(ff, tf, If, bf) {
        super(ff, tf, bf), this.widget = If
      }
      isWidget() {
        return !0
      }
      get isHidden() {
        return this.widget.isHidden
      }
      covers(ff) {
        return !(48 & this.flags) && (this.flags & (ff < 0 ? 64 : 128)) > 0
      }
      coordsIn(ff, tf) {
        return this.coordsInWidget(ff, tf, !1)
      }
      coordsInWidget(ff, tf, If) {
        let bf = this.widget.coordsAt(this.dom, ff, tf);
        if (bf) return bf;
        if (If) return pf(this.dom.getBoundingClientRect(), this.length ? 0 == ff : tf <= 0);
        {
          let tf = this.dom.getClientRects(),
            If = null;
          if (!tf.length) return null;
          let bf = !!(16 & this.flags) || !(32 & this.flags) && ff > 0;
          for (let ef = bf ? tf.length - 1 : 0; If = tf[ef], !(ff > 0 ? 0 == ef : ef == tf.length - 1 || If.top < If.bottom); ef += bf ? -1 : 1);
          return pf(If, !bf)
        }
      }
      get overrideDOMText() {
        if (!this.length) return bf.J.empty;
        let {
          root: ff
        } = this;
        if (!ff) return bf.J.empty;
        let tf = this.posAtStart;
        return ff.view.state.doc.slice(tf, tf + this.length)
      }
      destroy() {
        super.destroy(), this.widget.destroy(this.dom)
      }
      static of (ff, tf, If, bf, ef) {
        return ef || (ef = ff.toDOM(tf), ff.editable || (ef.contentEditable = "false")), new kI(ef, If, ff, bf)
      }
    }
    class KI extends XI {
      constructor(ff) {
        let tf = document.createElement("img");
        tf.className = "cm-widgetBuffer", tf.setAttribute("aria-hidden", "true"), super(tf, 0, ff)
      }
      get isHidden() {
        return !0
      }
      get overrideDOMText() {
        return bf.J.empty
      }
      coordsIn(ff) {
        return this.dom.getBoundingClientRect()
      }
    }
    class lI {
      constructor(ff) {
        this.index = 0, this.beforeBreak = !1, this.parents = [], this.tile = ff
      }
      advance(ff, tf, If) {
        let {
          tile: bf,
          index: ef,
          beforeBreak: Lf,
          parents: nf
        } = this;
        for (; ff || tf > 0;)
          if (bf.isComposite())
            if (Lf) {
              if (!ff) break;
              If && If.break(), ff--, Lf = !1
            } else if (ef == bf.children.length) {
          if (!ff && !nf.length) break;
          If && If.leave(bf), Lf = !!bf.breakAfter, ({
            tile: bf,
            index: ef
          } = nf.pop()), ef++
        } else {
          let Ef = bf.children[ef],
            af = Ef.breakAfter;
          !(tf > 0 ? Ef.length <= ff : Ef.length < ff) || If && !1 === If.skip(Ef, 0, Ef.length) && Ef.isComposite ? (nf.push({
            tile: bf,
            index: ef
          }), bf = Ef, ef = 0, If && Ef.isComposite() && If.enter(Ef)) : (Lf = !!af, ef++, ff -= Ef.length)
        } else if (ef == bf.length) Lf = !!bf.breakAfter, ({
          tile: bf,
          index: ef
        } = nf.pop()), ef++;
        else {
          if (!ff) break;
          {
            let tf = Math.min(ff, bf.length - ef);
            If && If.skip(bf, ef, ef + tf), ff -= tf, ef += tf
          }
        }
        return this.tile = bf, this.index = ef, this.beforeBreak = Lf, this
      }
      get root() {
        return this.parents.length ? this.parents[0].tile : this.tile
      }
    }
    class BI {
      constructor(ff, tf, If, bf) {
        this.from = ff, this.to = tf, this.wrapper = If, this.rank = bf
      }
    }
    class QI {
      constructor(ff, tf, If) {
        this.cache = ff, this.root = tf, this.blockWrappers = If, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.wrappers = [], this.wrapperPos = 0
      }
      addText(ff, tf, If, bf) {
        var ef;
        this.flushBuffer();
        let Lf = this.ensureMarks(tf, If),
          nf = Lf.lastChild;
        if (nf && nf.isText() && !(8 & nf.flags) && nf.length + ff.length < 512) {
          this.cache.reused.set(nf, 2), (Lf.children[Lf.children.length - 1] = new OI(nf.dom, nf.text + ff)).parent = Lf
        } else Lf.append(bf || OI.of(ff, null === (ef = this.cache.find(OI)) || void 0 === ef ? void 0 : ef.dom));
        this.pos += ff.length, this.afterWidget = null
      }
      addComposition(ff, tf) {
        let If = this.curLine;
        If.dom != tf.line.dom && (If.setDOM(this.cache.reused.has(tf.line) ? PI(tf.line.dom) : tf.line.dom), this.cache.reused.set(tf.line, 2));
        let bf = If;
        for (let nf = tf.marks.length - 1; nf >= 0; nf--) {
          let ff = tf.marks[nf],
            If = bf.lastChild;
          if (If instanceof TI && If.mark.eq(ff.mark)) If.dom != ff.dom && If.setDOM(PI(ff.dom)), bf = If;
          else {
            if (this.cache.reused.get(ff)) {
              let tf = XI.get(ff.dom);
              tf && tf.setDOM(PI(ff.dom))
            }
            let tf = TI.of(ff.mark, ff.dom);
            bf.append(tf), bf = tf
          }
          this.cache.reused.set(ff, 2)
        }
        let ef = XI.get(ff.text);
        ef && this.cache.reused.set(ef, 2);
        let Lf = new OI(ff.text, ff.text.nodeValue);
        Lf.flags |= 8, bf.append(Lf)
      }
      addInlineWidget(ff, tf, If) {
        let bf = this.afterWidget && 48 & ff.flags && (48 & this.afterWidget.flags) == (48 & ff.flags);
        bf || this.flushBuffer();
        let ef = this.ensureMarks(tf, If);
        bf || 16 & ff.flags || ef.append(this.getBuffer(1)), ef.append(ff), this.pos += ff.length, this.afterWidget = ff
      }
      addMark(ff, tf, If) {
        this.flushBuffer(), this.ensureMarks(tf, If).append(ff), this.pos += ff.length, this.afterWidget = null
      }
      addBlockWidget(ff) {
        this.getBlockPos().append(ff), this.pos += ff.length, this.lastBlock = ff, this.endLine()
      }
      continueWidget(ff) {
        (this.afterWidget || this.lastBlock).length += ff, this.pos += ff
      }
      addLineStart(ff, tf) {
        var If;
        ff || (ff = RI);
        let bf = JI.start(ff, tf || (null === (If = this.cache.find(JI)) || void 0 === If ? void 0 : If.dom), !!tf);
        this.getBlockPos().append(this.lastBlock = this.curLine = bf)
      }
      addLine(ff) {
        this.getBlockPos().append(ff), this.pos += ff.length, this.lastBlock = ff, this.endLine()
      }
      addBreak() {
        this.lastBlock.flags |= 1, this.endLine(), this.pos++
      }
      addLineStartIfNotCovered(ff) {
        this.blockPosCovered() || this.addLineStart(ff)
      }
      ensureLine(ff) {
        this.curLine || this.addLineStart(ff)
      }
      ensureMarks(ff, tf) {
        var If;
        let bf = this.curLine;
        for (let ef = ff.length - 1; ef >= 0; ef--) {
          let Lf, nf = ff[ef];
          if (tf > 0 && (Lf = bf.lastChild) && Lf instanceof TI && Lf.mark.eq(nf)) bf = Lf, tf--;
          else {
            let ff = TI.of(nf, null === (If = this.cache.find(TI, (ff => ff.mark.eq(nf)))) || void 0 === If ? void 0 : If.dom);
            bf.append(ff), bf = ff, tf = 0
          }
        }
        return bf
      }
      endLine() {
        if (this.curLine) {
          this.flushBuffer();
          let ff = this.curLine.lastChild;
          ff && jI(this.curLine, !1) && ("BR" == ff.dom.nodeName || !ff.isWidget() || kf.ios && jI(this.curLine, !0)) || this.curLine.append(this.cache.findWidget(mI, 0, 32) || new kI(mI.toDOM(), 0, mI, 32)), this.curLine = this.afterWidget = null
        }
      }
      updateBlockWrappers() {
        this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), this.wrappers.length = 0);
        for (let ff = this.wrappers.length - 1; ff >= 0; ff--) this.wrappers[ff].to < this.pos && this.wrappers.splice(ff, 1);
        for (let ff = this.blockWrappers; ff.value && ff.from <= this.pos; ff.next())
          if (ff.to >= this.pos) {
            let tf = new BI(ff.from, ff.to, ff.value, ff.rank),
              If = this.wrappers.length;
            for (; If > 0 && (this.wrappers[If - 1].rank - tf.rank || this.wrappers[If - 1].to - tf.to) < 0;) If--;
            this.wrappers.splice(If, 0, tf)
          } this.wrapperPos = this.pos
      }
      getBlockPos() {
        var ff;
        this.updateBlockWrappers();
        let tf = this.root;
        for (let If of this.wrappers) {
          let bf = tf.lastChild;
          if (If.from < this.pos && bf instanceof UI && bf.wrapper.eq(If.wrapper)) tf = bf;
          else {
            let bf = UI.of(If.wrapper, null === (ff = this.cache.find(UI, (ff => ff.wrapper.eq(If.wrapper)))) || void 0 === ff ? void 0 : ff.dom);
            tf.append(bf), tf = bf
          }
        }
        return tf
      }
      blockPosCovered() {
        let ff = this.lastBlock;
        return null != ff && !ff.breakAfter && (!ff.isWidget() || (160 & ff.flags) > 0)
      }
      getBuffer(ff) {
        let tf = 2 | (ff < 0 ? 16 : 32),
          If = this.cache.find(KI, void 0, 1);
        return If && (If.flags = tf), If || new KI(tf)
      }
      flushBuffer() {
        !this.afterWidget || 32 & this.afterWidget.flags || (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null)
      }
    }
    class YI {
      constructor(ff) {
        this.skipCount = 0, this.text = "", this.textOff = 0, this.cursor = ff.iter()
      }
      skip(ff) {
        this.textOff + ff <= this.text.length ? this.textOff += ff : (this.skipCount += ff - (this.text.length - this.textOff), this.text = "", this.textOff = 0)
      }
      next(ff) {
        if (this.textOff == this.text.length) {
          let {
            value: tf,
            lineBreak: If,
            done: bf
          } = this.cursor.next(this.skipCount);
          if (this.skipCount = 0, bf) throw new Error("Ran out of text content when drawing inline views");
          this.text = tf;
          let ef = this.textOff = Math.min(ff, tf.length);
          return If ? null : tf.slice(0, ef)
        }
        let tf = Math.min(this.text.length, this.textOff + ff),
          If = this.text.slice(this.textOff, tf);
        return this.textOff = tf, If
      }
    }
    const AI = [kI, JI, OI, TI, KI, UI, wI];
    for (let Pn = 0; Pn < AI.length; Pn++) AI[Pn].bucket = Pn;
    class SI {
      constructor(ff) {
        this.view = ff, this.buckets = AI.map((() => [])), this.index = AI.map((() => 0)), this.reused = new Map
      }
      add(ff) {
        let tf = ff.constructor.bucket,
          If = this.buckets[tf];
        If.length < 6 ? If.push(ff) : If[this.index[tf] = (this.index[tf] + 1) % 6] = ff
      }
      find(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
          bf = ff.bucket,
          ef = this.buckets[bf],
          Lf = this.index[bf];
        for (let nf = ef.length - 1; nf >= 0; nf--) {
          let ff = (nf + Lf) % ef.length,
            Ef = ef[ff];
          if ((!tf || tf(Ef)) && !this.reused.has(Ef)) return ef.splice(ff, 1), ff < Lf && this.index[bf]--, this.reused.set(Ef, If), Ef
        }
        return null
      }
      findWidget(ff, tf, If) {
        let bf = this.buckets[0];
        if (bf.length)
          for (let ef = 0, Lf = 0;; ef++) {
            if (ef == bf.length) {
              if (Lf) return null;
              Lf = 1, ef = 0
            }
            let nf = bf[ef];
            if (!this.reused.has(nf) && (0 == Lf ? nf.widget.compare(ff) : nf.widget.constructor == ff.constructor && ff.updateDOM(nf.dom, this.view, nf.widget))) return bf.splice(ef, 1), ef < this.index[0] && this.index[0]--, nf.widget == ff && nf.length == tf && (497 & nf.flags) == If ? (this.reused.set(nf, 1), nf) : (this.reused.set(nf, 2), new kI(nf.dom, tf, ff, -498 & nf.flags | If))
          }
      }
      reuse(ff) {
        return this.reused.set(ff, 1), ff
      }
      maybeReuse(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        if (!this.reused.has(ff)) return this.reused.set(ff, tf), ff.dom
      }
      clear() {
        for (let ff = 0; ff < this.buckets.length; ff++) this.buckets[ff].length = this.index[ff] = 0
      }
    }
    class VI {
      constructor(ff, tf, If, ef, Lf) {
        this.view = ff, this.nb = ef, this.disallowBlockEffectsFor = Lf, this.openWidget = !1, this.openMarks = 0, this.cache = new SI(ff), this.text = new YI(ff.state.doc), this.builder = new QI(this.cache, new wI(ff, ff.contentDOM), bf.y.iter(If)), this.cache.reused.set(tf, 2), this.old = new lI(tf), this.reuseWalker = {
          skip: (ff, tf, If) => {
            if (this.cache.add(ff), ff.isComposite()) return !1
          },
          enter: ff => this.cache.add(ff),
          leave: () => {},
          break: () => {}
        }
      }
      run(ff, tf) {
        let If = tf && this.getCompositionContext(tf.text);
        for (let bf = 0, ef = 0, Lf = 0;;) {
          let nf = Lf < ff.length ? ff[Lf++] : null,
            Ef = nf ? nf.fromA : this.old.root.length;
          if (Ef > bf) {
            let ff = Ef - bf;
            this.preserve(ff, !Lf, !nf), bf = Ef, ef += ff
          }
          if (!nf) break;
          tf && nf.fromA <= tf.range.fromA && nf.toA >= tf.range.toA ? (this.forward(nf.fromA, tf.range.fromA, tf.range.fromA < tf.range.toA ? 1 : -1), this.emit(ef, tf.range.fromB), this.cache.clear(), this.builder.addComposition(tf, If), this.text.skip(tf.range.toB - tf.range.fromB), this.forward(tf.range.fromA, nf.toA), this.emit(tf.range.toB, nf.toB)) : (this.forward(nf.fromA, nf.toA), this.emit(ef, nf.toB)), ef = nf.toB, bf = nf.toA
        }
        return this.builder.curLine && this.builder.endLine(), this.builder.root
      }
      preserve(ff, tf, If) {
        let bf = function(ff) {
            let tf = [];
            for (let If = ff.parents.length; If > 1; If--) {
              let bf = If == ff.parents.length ? ff.tile : ff.parents[If].tile;
              bf instanceof TI && tf.push(bf.mark)
            }
            return tf
          }(this.old),
          ef = this.openMarks;
        this.old.advance(ff, If ? 1 : -1, {
          skip: (ff, tf, If) => {
            if (ff.isWidget())
              if (this.openWidget) this.builder.continueWidget(If - tf);
              else {
                let Lf = If > 0 || tf < ff.length ? kI.of(ff.widget, this.view, If - tf, 496 & ff.flags, this.cache.maybeReuse(ff)) : this.cache.reuse(ff);
                256 & Lf.flags ? (Lf.flags &= -2, this.builder.addBlockWidget(Lf)) : (this.builder.ensureLine(null), this.builder.addInlineWidget(Lf, bf, ef), ef = bf.length)
              }
            else if (ff.isText()) this.builder.ensureLine(null), tf || If != ff.length || this.cache.reused.has(ff) ? (this.cache.add(ff), this.builder.addText(ff.text.slice(tf, If), bf, ef)) : this.builder.addText(ff.text, bf, ef, this.cache.reuse(ff)), ef = bf.length;
            else if (ff.isLine()) ff.flags &= -2, this.cache.reused.set(ff, 1), this.builder.addLine(ff);
            else if (ff instanceof KI) this.cache.add(ff);
            else {
              if (!(ff instanceof TI)) return !1;
              this.builder.ensureLine(null), this.builder.addMark(ff, bf, ef), this.cache.reused.set(ff, 1), ef = bf.length
            }
            this.openWidget = !1
          },
          enter: ff => {
            ff.isLine() ? this.builder.addLineStart(ff.attrs, this.cache.maybeReuse(ff)) : (this.cache.add(ff), ff instanceof TI && bf.unshift(ff.mark)), this.openWidget = !1
          },
          leave: ff => {
            ff.isLine() ? bf.length && (bf.length = ef = 0) : ff instanceof TI && (bf.shift(), ef = Math.min(ef, bf.length))
          },
          break: () => {
            this.builder.addBreak(), this.openWidget = !1
          }
        }), this.text.skip(ff)
      }
      emit(ff, tf) {
        let If = null,
          ef = this.builder,
          Lf = 0,
          nf = bf.y.spans(this.nb, ff, tf, {
            point: (ff, tf, bf, nf, Ef, af) => {
              if (bf instanceof Pf) {
                if (this.disallowBlockEffectsFor[af]) {
                  if (bf.block) throw new RangeError("Block decorations may not be specified via plugins");
                  if (tf > this.view.state.doc.lineAt(ff).to) throw new RangeError("Decorations that replace line breaks may not be specified via plugins")
                }
                if (Lf = nf.length, Ef > nf.length) ef.continueWidget(tf - ff);
                else {
                  let Lf = bf.widget || (bf.block ? yI.block : yI.inline),
                    af = function(ff) {
                      let tf = ff.isReplace ? (ff.startSide < 0 ? 64 : 0) | (ff.endSide > 0 ? 128 : 0) : ff.startSide > 0 ? 32 : 16;
                      ff.block && (tf |= 256);
                      return tf
                    }(bf),
                    df = this.cache.findWidget(Lf, tf - ff, af) || kI.of(Lf, this.view, tf - ff, af);
                  bf.block ? (bf.startSide > 0 && ef.addLineStartIfNotCovered(If), ef.addBlockWidget(df)) : (ef.ensureLine(If), ef.addInlineWidget(df, nf, Ef))
                }
                If = null
              } else If = function(ff, tf) {
                let If = tf.spec.attributes,
                  bf = tf.spec.class;
                if (!If && !bf) return ff;
                ff || (ff = {
                  class: "cm-line"
                });
                If && Kf(If, ff);
                bf && (ff.class += " " + bf);
                return ff
              }(If, bf);
              tf > ff && this.text.skip(tf - ff)
            },
            span: (ff, tf, bf, Lf) => {
              for (let nf = ff; nf < tf;) {
                let Ef = this.text.next(Math.min(512, tf - nf));
                null == Ef ? (ef.addLineStartIfNotCovered(If), ef.addBreak(), nf++) : (ef.ensureLine(If), ef.addText(Ef, bf, nf == ff ? Lf : bf.length), nf += Ef.length), If = null
              }
            }
          });
        ef.addLineStartIfNotCovered(If), this.openWidget = nf > Lf, this.openMarks = nf
      }
      forward(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        tf - ff <= 10 ? this.old.advance(tf - ff, If, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(tf - ff - 10, -1), this.old.advance(5, If, this.reuseWalker))
      }
      getCompositionContext(ff) {
        let tf = [],
          If = null;
        for (let bf = ff.parentNode;; bf = bf.parentNode) {
          let ff = XI.get(bf);
          if (bf == this.view.contentDOM) break;
          ff instanceof TI ? tf.push(ff) : (null === ff || void 0 === ff ? void 0 : ff.isLine()) ? If = ff : ff instanceof UI || ("DIV" != bf.nodeName || If || bf == this.view.contentDOM ? If || tf.push(TI.of(new jf({
            tagName: bf.nodeName.toLowerCase(),
            attributes: Yf(bf)
          }), bf)) : If = new JI(bf, RI))
        }
        return {
          line: If,
          marks: tf
        }
      }
    }

    function jI(ff, tf) {
      let If = ff => {
        for (let bf of ff.children)
          if ((tf ? bf.isText() : bf.length) || If(bf)) return !0;
        return !1
      };
      return If(ff)
    }
    const RI = {
      class: "cm-line"
    };

    function PI(ff) {
      let tf = XI.get(ff);
      return tf && tf.setDOM(ff.cloneNode()), ff
    }
    class yI extends Af {
      constructor(ff) {
        super(), this.tag = ff
      }
      eq(ff) {
        return ff.tag == this.tag
      }
      toDOM() {
        return document.createElement(this.tag)
      }
      updateDOM(ff) {
        return ff.nodeName.toLowerCase() == this.tag
      }
      get isHidden() {
        return !0
      }
    }
    yI.inline = new yI("span"), yI.block = new yI("div");
    const mI = new class extends Af {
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
    class hI {
      constructor(ff) {
        this.view = ff, this.nb = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = Vf.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidthTo = 0, this.impreciseAnchor = null, this.impreciseHead = null, this.forceSelection = !1, this.lastUpdate = Date.now(), this.updateDeco(), this.tile = new wI(ff, ff.contentDOM), this.updateInner([new DI(0, 0, 0, ff.state.doc.length)], null)
      }
      update(ff) {
        var tf;
        let If = ff.changedRanges;
        this.minWidth > 0 && If.length && (If.every((ff => {
          let {
            fromA: tf,
            toA: If
          } = ff;
          return If < this.minWidthFrom || tf > this.minWidthTo
        })) ? (this.minWidthFrom = ff.changes.mapPos(this.minWidthFrom, 1), this.minWidthTo = ff.changes.mapPos(this.minWidthTo, 1)) : this.minWidth = this.minWidthFrom = this.minWidthTo = 0), this.updateEditContextFormatting(ff);
        let ef = -1;
        this.view.inputState.composing >= 0 && !this.view.observer.editContext && ((null === (tf = this.domChanged) || void 0 === tf ? void 0 : tf.newSel) ? ef = this.domChanged.newSel.head : function(ff, tf) {
          let If = !1;
          tf && ff.iterChangedRanges(((ff, bf) => {
            ff < tf.to && bf > tf.from && (If = !0)
          }));
          return If
        }(ff.changes, this.hasComposition) || ff.selectionSet || (ef = ff.state.selection.main.head));
        let Lf = ef > -1 ? function(ff, tf, If) {
          let bf = NI(ff, If);
          if (!bf) return null;
          let {
            node: ef,
            from: Lf,
            to: nf
          } = bf, Ef = ef.nodeValue;
          if (/[\n\r]/.test(Ef)) return null;
          if (ff.state.doc.sliceString(bf.from, bf.to) != Ef) return null;
          let af = tf.invertedDesc;
          return {
            range: new DI(af.mapPos(Lf), af.mapPos(nf), Lf, nf),
            text: ef
          }
        }(this.view, ff.changes, ef) : null;
        if (this.domChanged = null, this.hasComposition) {
          let {
            from: tf,
            to: bf
          } = this.hasComposition;
          If = new DI(tf, bf, ff.changes.mapPos(tf, -1), ff.changes.mapPos(bf, 1)).addToSet(If.slice())
        }
        this.hasComposition = Lf ? {
          from: Lf.range.fromB,
          to: Lf.range.toB
        } : null, (kf.ie || kf.chrome) && !Lf && ff && ff.state.doc.lines != ff.startState.doc.lines && (this.forceSelection = !0);
        let nf = this.nb,
          Ef = this.blockWrappers;
        this.updateDeco();
        let af = function(ff, tf, If) {
          let ef = new GI;
          return bf.y.compare(ff, tf, If, ef), ef.changes
        }(nf, this.nb, ff.changes);
        af.length && (If = DI.extendWithRanges(If, af));
        let df = function(ff, tf, If) {
          let ef = new ZI;
          return bf.y.compare(ff, tf, If, ef), ef.changes
        }(Ef, this.blockWrappers, ff.changes);
        return df.length && (If = DI.extendWithRanges(If, df)), Lf && !If.some((ff => ff.fromA <= Lf.range.fromA && ff.toA >= Lf.range.toA)) && (If = Lf.range.addToSet(If.slice())), !(2 & this.tile.flags && 0 == If.length) && (this.updateInner(If, Lf), ff.transactions.length && (this.lastUpdate = Date.now()), !0)
      }
      updateInner(ff, tf) {
        this.view.viewState.mustMeasureContent = !0;
        let {
          observer: If
        } = this.view;
        If.ignore((() => {
          if (tf || ff.length) {
            let If = this.tile,
              bf = new VI(this.view, If, this.blockWrappers, this.nb, this.dynamicDecorationMap);
            tf && XI.get(tf.text) && bf.cache.reused.set(XI.get(tf.text), 2), this.tile = bf.run(ff, tf), vI(If, bf.cache.reused)
          }
          this.tile.dom.style.height = this.view.viewState.contentHeight / this.view.scaleY + "px", this.tile.dom.style.flexBasis = this.minWidth ? this.minWidth + "px" : "";
          let bf = kf.chrome || kf.ios ? {
            node: If.selectionRange.focusNode,
            written: !1
          } : void 0;
          this.tile.sync(bf), !bf || !bf.written && If.selectionRange.focusNode == bf.node && this.tile.dom.contains(bf.node) || (this.forceSelection = !0), this.tile.dom.style.height = ""
        }));
        let bf = [];
        if (this.view.viewport.from || this.view.viewport.to < this.view.state.doc.length)
          for (let ef of this.tile.children) ef.isWidget() && ef.widget instanceof xI && bf.push(ef.dom);
        If.updateGaps(bf)
      }
      updateEditContextFormatting(ff) {
        this.editContextFormatting = this.editContextFormatting.map(ff.changes);
        for (let tf of ff.transactions)
          for (let ff of tf.effects) ff.is(Wt) && (this.editContextFormatting = ff.value)
      }
      updateSelection() {
        let ff = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this.view.observer.selectionRange.focusNode || this.view.observer.readSelectionRange();
        let {
          dom: tf
        } = this.tile, If = this.view.root.activeElement, bf = If == tf, ef = !bf && !(this.view.state.facet(gt) || tf.tabIndex > -1) && Gf(tf, this.view.observer.selectionRange) && !(If && tf.contains(If));
        if (!(bf || ff || ef)) return;
        let Lf = this.forceSelection;
        this.forceSelection = !1;
        let nf, Ef, af = this.view.state.selection.main;
        if (af.empty ? Ef = nf = this.inlineDOMNearPos(af.anchor, af.assoc || 1) : (Ef = this.inlineDOMNearPos(af.head, af.head == af.from ? 1 : -1), nf = this.inlineDOMNearPos(af.anchor, af.anchor == af.from ? 1 : -1)), kf.gecko && af.empty && !this.hasComposition && (1 == (df = nf).node.nodeType && df.node.firstChild && (0 == df.offset || "false" == df.node.childNodes[df.offset - 1].contentEditable) && (df.offset == df.node.childNodes.length || "false" == df.node.childNodes[df.offset].contentEditable))) {
          let ff = document.createTextNode("");
          this.view.observer.ignore((() => nf.node.insertBefore(ff, nf.node.childNodes[nf.offset] || null))), nf = Ef = new st(ff, 0), Lf = !0
        }
        var df;
        let sf = this.view.observer.selectionRange;
        !Lf && sf.focusNode && (xf(nf.node, nf.offset, sf.anchorNode, sf.anchorOffset) && xf(Ef.node, Ef.offset, sf.focusNode, sf.focusOffset) || this.suppressWidgetCursorChange(sf, af)) || (this.view.observer.ignore((() => {
          kf.android && kf.chrome && tf.contains(sf.focusNode) && function(ff, tf) {
            for (let If = ff; If && If != tf; If = If.assignedSlot || If.parentNode)
              if (1 == If.nodeType && "false" == If.contentEditable) return !0;
            return !1
          }(sf.focusNode, tf) && (tf.blur(), tf.focus({
            preventScroll: !0
          }));
          let ff = vf(this.view.root);
          if (ff)
            if (af.empty) {
              if (kf.gecko) {
                let ff = (bf = nf.node, Lf = nf.offset, 1 != bf.nodeType ? 0 : (Lf && "false" == bf.childNodes[Lf - 1].contentEditable ? 1 : 0) | (Lf < bf.childNodes.length && "false" == bf.childNodes[Lf].contentEditable ? 2 : 0));
                if (ff && 3 != ff) {
                  let tf = (1 == ff ? dt : ct)(nf.node, nf.offset);
                  tf && (nf = new st(tf.node, tf.offset))
                }
              }
              ff.collapse(nf.node, nf.offset), null != af.bidiLevel && void 0 !== ff.caretBidiLevel && (ff.caretBidiLevel = af.bidiLevel)
            } else if (ff.extend) {
            ff.collapse(nf.node, nf.offset);
            try {
              ff.extend(Ef.node, Ef.offset)
            } catch (df) {}
          } else {
            let tf = document.createRange();
            af.anchor > af.head && ([nf, Ef] = [Ef, nf]), tf.setEnd(Ef.node, Ef.offset), tf.setStart(nf.node, nf.offset), ff.removeAllRanges(), ff.addRange(tf)
          } else;
          var bf, Lf;
          ef && this.view.root.activeElement == tf && (tf.blur(), If && If.focus())
        })), this.view.observer.setSelectionRange(nf, Ef)), this.impreciseAnchor = nf.precise ? null : new st(sf.anchorNode, sf.anchorOffset), this.impreciseHead = Ef.precise ? null : new st(sf.focusNode, sf.focusOffset)
      }
      suppressWidgetCursorChange(ff, tf) {
        return this.hasComposition && tf.empty && xf(ff.focusNode, ff.focusOffset, ff.anchorNode, ff.anchorOffset) && this.posFromDOM(ff.focusNode, ff.focusOffset) == tf.head
      }
      enforceCursorAssoc() {
        if (this.hasComposition) return;
        let {
          view: ff
        } = this, tf = ff.state.selection.main, If = vf(ff.root), {
          anchorNode: bf,
          anchorOffset: ef
        } = ff.observer.selectionRange;
        if (!If || !tf.empty || !tf.assoc || !If.modify) return;
        let Lf = this.lineAt(tf.head, tf.assoc);
        if (!Lf) return;
        let nf = Lf.posAtStart;
        if (tf.head == nf || tf.head == nf + Lf.length) return;
        let Ef = this.coordsAt(tf.head, -1),
          af = this.coordsAt(tf.head, 1);
        if (!Ef || !af || Ef.bottom > af.top) return;
        let df = this.domAtPos(tf.head + tf.assoc, tf.assoc);
        If.collapse(df.node, df.offset), If.modify("move", tf.assoc < 0 ? "forward" : "backward", "lineboundary"), ff.observer.readSelectionRange();
        let sf = ff.observer.selectionRange;
        ff.docView.posFromDOM(sf.anchorNode, sf.anchorOffset) != tf.from && If.collapse(bf, ef)
      }
      posFromDOM(ff, tf) {
        let If = this.tile.nearest(ff);
        if (!If) return 2 & this.tile.dom.compareDocumentPosition(ff) ? 0 : this.view.state.doc.length;
        let bf = If.posAtStart;
        if (!If.isComposite()) return If.isText() ? ff == If.dom ? bf + tf : bf + (tf ? If.length : 0) : bf;
        {
          let ef;
          if (ff == If.dom) ef = If.dom.childNodes[tf];
          else {
            let bf = 0 == gf(ff) ? 0 : 0 == tf ? -1 : 1;
            for (;;) {
              let tf = ff.parentNode;
              if (tf == If.dom) break;
              0 == bf && tf.firstChild != tf.lastChild && (bf = ff == tf.firstChild ? -1 : 1), ff = tf
            }
            ef = bf < 0 ? ff : ff.nextSibling
          }
          if (ef == If.dom.firstChild) return bf;
          for (; ef && !XI.get(ef);) ef = ef.nextSibling;
          if (!ef) return bf + If.length;
          for (let ff = 0, tf = bf;; ff++) {
            let bf = If.children[ff];
            if (bf.dom == ef) return tf;
            tf += bf.length + bf.breakAfter
          }
        }
      }
      domAtPos(ff, tf) {
        let {
          tile: If,
          offset: bf
        } = this.tile.resolveBlock(ff, tf);
        return If.isWidget() ? If.domPosFor(ff, tf) : If.domIn(bf, tf)
      }
      inlineDOMNearPos(ff, tf) {
        let If, bf, ef = -1,
          Lf = !1,
          nf = -1,
          Ef = !1;
        return this.tile.blockTiles(((tf, af) => {
          if (tf.isWidget()) {
            if (32 & tf.flags && af >= ff) return !0;
            16 & tf.flags && (Lf = !0)
          } else {
            let df = af + tf.length;
            if (af <= ff && (If = tf, ef = ff - af, Lf = df < ff), df >= ff && !bf && (bf = tf, nf = ff - af, Ef = af > ff), af > ff && bf) return !0
          }
        })), If || bf ? (Lf && bf ? If = null : Ef && If && (bf = null), If && tf < 0 || !bf ? If.domIn(ef, tf) : bf.domIn(nf, tf)) : this.domAtPos(ff, tf)
      }
      coordsAt(ff, tf) {
        let {
          tile: If,
          offset: bf
        } = this.tile.resolveBlock(ff, tf);
        return If.isWidget() ? If.widget instanceof xI ? null : If.coordsInWidget(bf, tf, !0) : If.coordsIn(bf, tf)
      }
      lineAt(ff, tf) {
        let {
          tile: If
        } = this.tile.resolveBlock(ff, tf);
        return If.isLine() ? If : null
      }
      coordsForChar(ff) {
        let {
          tile: tf,
          offset: If
        } = this.tile.resolveBlock(ff, 1);
        if (!tf.isLine()) return null;
        return function ff(tf, If) {
          if (tf.isComposite())
            for (let bf of tf.children) {
              if (bf.length >= If) {
                let tf = ff(bf, If);
                if (tf) return tf
              }
              if ((If -= bf.length) < 0) break
            } else if (tf.isText() && If < tf.length) {
              let ff = (0, bf.Y)(tf.text, If);
              if (ff == If) return null;
              let ef = Lt(tf.dom, If, ff).getClientRects();
              for (let tf = 0; tf < ef.length; tf++) {
                let ff = ef[tf];
                if (tf == ef.length - 1 || ff.top < ff.bottom && ff.left < ff.right) return ff
              }
            } return null
        }(tf, If)
      }
      measureVisibleLineHeights(ff) {
        let tf = [],
          {
            from: If,
            to: bf
          } = ff,
          ef = this.view.contentDOM.clientWidth,
          Lf = ef > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1,
          nf = -1,
          Ef = this.view.textDirection == Dt.LTR,
          af = 0,
          df = (ff, sf, Df) => {
            for (let zf = 0; zf < ff.children.length && !(sf > bf); zf++) {
              let bf = ff.children[zf],
                uf = sf + bf.length,
                Xf = bf.dom.getBoundingClientRect(),
                {
                  height: of
                } = Xf;
              if (Df && !zf && (af += Xf.top - Df.top), bf instanceof UI) uf > If && df(bf, sf, Xf);
              else if (sf >= If && (af > 0 && tf.push(-af), tf.push(of + af), af = 0, Lf)) {
                let ff = bf.dom.lastChild,
                  tf = ff ? Zf(ff) : [];
                if (tf.length) {
                  let ff = tf[tf.length - 1],
                    If = Ef ? ff.right - Xf.left : Xf.right - ff.left;
                  If > nf && (nf = If, this.minWidth = ef, this.minWidthFrom = sf, this.minWidthTo = uf)
                }
              }
              Df && zf == ff.children.length - 1 && (af += Df.bottom - Xf.bottom), sf = uf + bf.breakAfter
            }
          };
        return df(this.tile, 0, null), tf
      }
      textDirectionAt(ff) {
        let {
          tile: tf
        } = this.tile.resolveBlock(ff, 1);
        return "rtl" == getComputedStyle(tf.dom).direction ? Dt.RTL : Dt.LTR
      }
      measureTextSize() {
        let ff = this.tile.blockTiles((ff => {
          if (ff.isLine() && ff.children.length && ff.length <= 20) {
            let tf, If = 0;
            for (let bf of ff.children) {
              if (!bf.isText() || /[^ -~]/.test(bf.text)) return;
              let ff = Zf(bf.dom);
              if (1 != ff.length) return;
              If += ff[0].width, tf = ff[0].height
            }
            if (If) return {
              lineHeight: ff.dom.getBoundingClientRect().height,
              charWidth: If / ff.length,
              textHeight: tf
            }
          }
        }));
        if (ff) return ff;
        let tf, If, bf, ef = document.createElement("div");
        return ef.className = "cm-line", ef.style.width = "99999px", ef.style.position = "absolute", ef.textContent = "abc def ghi jkl mno pqr stu", this.view.observer.ignore((() => {
          this.tile.dom.appendChild(ef);
          let ff = Zf(ef.firstChild)[0];
          tf = ef.getBoundingClientRect().height, If = ff && ff.width ? ff.width / 27 : 7, bf = ff && ff.height ? ff.height : tf, ef.remove()
        })), {
          lineHeight: tf,
          charWidth: If,
          textHeight: bf
        }
      }
      computeBlockGapDeco() {
        let ff = [],
          tf = this.view.viewState;
        for (let If = 0, bf = 0;; bf++) {
          let ef = bf == tf.viewports.length ? null : tf.viewports[bf],
            Lf = ef ? ef.from - 1 : this.view.state.doc.length;
          if (Lf > If) {
            let bf = (tf.lineBlockAt(Lf).bottom - tf.lineBlockAt(If).top) / this.view.scaleY;
            ff.push(Vf.replace({
              widget: new xI(bf),
              block: !0,
              inclusive: !0,
              isBlockGap: !0
            }).range(If, Lf))
          }
          if (!ef) break;
          If = ef.to + 1
        }
        return Vf.set(ff)
      }
      updateDeco() {
        let ff = 1,
          tf = this.view.state.facet(bI).map((tf => (this.dynamicDecorationMap[ff++] = "function" == typeof tf) ? tf(this.view) : tf)),
          If = !1,
          ef = this.view.state.facet(LI).map(((ff, tf) => {
            let bf = "function" == typeof ff;
            return bf && (If = !0), bf ? ff(this.view) : ff
          }));
        for (ef.length && (this.dynamicDecorationMap[ff++] = If, tf.push(bf.y.join(ef))), this.nb = [this.editContextFormatting, ...tf, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco]; ff < this.nb.length;) this.dynamicDecorationMap[ff++] = !1;
        this.blockWrappers = this.view.state.facet(eI).map((ff => "function" == typeof ff ? ff(this.view) : ff))
      }
      scrollIntoView(ff) {
        var tf;
        if (ff.isSnapshot) {
          let tf = this.view.viewState.lineBlockAt(ff.range.head);
          return this.view.scrollDOM.scrollTop = tf.top - ff.yMargin, void(this.view.scrollDOM.scrollLeft = ff.xMargin)
        }
        for (let sf of this.view.state.facet(xt)) try {
          if (sf(this.view, ff.range, ff)) return !0
        } catch (df) {
          qt(this.view.state, df, "scroll handler")
        }
        let If, {
            range: bf
          } = ff,
          ef = this.coordsAt(bf.head, null !== (tf = bf.assoc) && void 0 !== tf ? tf : bf.empty ? 0 : bf.head > bf.anchor ? -1 : 1);
        if (!ef) return;
        !bf.empty && (If = this.coordsAt(bf.anchor, bf.anchor > bf.head ? -1 : 1)) && (ef = {
          left: Math.min(ef.left, If.left),
          top: Math.min(ef.top, If.top),
          right: Math.max(ef.right, If.right),
          bottom: Math.max(ef.bottom, If.bottom)
        });
        let Lf = cI(this.view),
          nf = {
            left: ef.left - Lf.left,
            top: ef.top - Lf.top,
            right: ef.right + Lf.right,
            bottom: ef.bottom + Lf.bottom
          },
          {
            offsetWidth: Ef,
            offsetHeight: af
          } = this.view.scrollDOM;
        if (function(ff, tf, If, bf, ef, Lf, nf, Ef) {
            let af = ff.ownerDocument,
              df = af.defaultView || window;
            for (let sf = ff, Df = !1; sf && !Df;)
              if (1 == sf.nodeType) {
                let ff, zf = sf == af.body,
                  uf = 1,
                  Xf = 1;
                if (zf) ff = Ff(df);
                else {
                  if (/^(fixed|sticky)$/.test(getComputedStyle(sf).position) && (Df = !0), sf.scrollHeight <= sf.clientHeight && sf.scrollWidth <= sf.clientWidth) {
                    sf = sf.assignedSlot || sf.parentNode;
                    continue
                  }
                  let tf = sf.getBoundingClientRect();
                  ({
                    scaleX: uf,
                    scaleY: Xf
                  } = Hf(sf, tf)), ff = {
                    left: tf.left,
                    right: tf.left + sf.clientWidth * uf,
                    top: tf.top,
                    bottom: tf.top + sf.clientHeight * Xf
                  }
                }
                let of = 0, Cf = 0;
                if ("nearest" == ef) tf.top < ff.top + nf ? (Cf = tf.top - (ff.top + nf), If > 0 && tf.bottom > ff.bottom + Cf && (Cf = tf.bottom - ff.bottom + nf)) : tf.bottom > ff.bottom - nf && (Cf = tf.bottom - ff.bottom + nf, If < 0 && tf.top - Cf < ff.top && (Cf = tf.top - (ff.top + nf)));
                else {
                  let bf = tf.bottom - tf.top,
                    Lf = ff.bottom - ff.top;
                  Cf = ("center" == ef && bf <= Lf ? tf.top + bf / 2 - Lf / 2 : "start" == ef || "center" == ef && If < 0 ? tf.top - nf : tf.bottom - Lf + nf) - ff.top
                }
                if ("nearest" == bf ? tf.left < ff.left + Lf ? (of = tf.left - (ff.left + Lf), If > 0 && tf.right > ff.right + of && (of = tf.right - ff.right + Lf)) : tf.right > ff.right - Lf && (of = tf.right - ff.right + Lf, If < 0 && tf.left < ff.left + of && (of = tf.left - (ff.left + Lf))) : of = ("center" == bf ? tf.left + (tf.right - tf.left) / 2 - (ff.right - ff.left) / 2 : "start" == bf == Ef ? tf.left - Lf : tf.right - (ff.right - ff.left) + Lf) - ff.left, of || Cf)
                  if (zf) df.scrollBy(of, Cf);
                  else {
                    let ff = 0,
                      If = 0;
                    if (Cf) {
                      let ff = sf.scrollTop;
                      sf.scrollTop += Cf / Xf, If = (sf.scrollTop - ff) * Xf
                    }
                    if (of) {
                      let tf = sf.scrollLeft;
                      sf.scrollLeft += of / uf, ff = (sf.scrollLeft - tf) * uf
                    }
                    tf = {
                      left: tf.left - ff,
                      top: tf.top - If,
                      right: tf.right - ff,
                      bottom: tf.bottom - If
                    }, ff && Math.abs(ff - of) < 1 && (bf = "nearest"), If && Math.abs(If - Cf) < 1 && (ef = "nearest")
                  } if (zf) break;
                (tf.top < ff.top || tf.bottom > ff.bottom || tf.left < ff.left || tf.right > ff.right) && (tf = {
                  left: Math.max(tf.left, ff.left),
                  right: Math.min(tf.right, ff.right),
                  top: Math.max(tf.top, ff.top),
                  bottom: Math.min(tf.bottom, ff.bottom)
                }), sf = sf.assignedSlot || sf.parentNode
              } else {
                if (11 != sf.nodeType) break;
                sf = sf.host
              }
          }(this.view.scrollDOM, nf, bf.head < bf.anchor ? -1 : 1, ff.x, ff.y, Math.max(Math.min(ff.xMargin, Ef), -Ef), Math.max(Math.min(ff.yMargin, af), -af), this.view.textDirection == Dt.LTR), window.visualViewport && window.innerHeight - window.visualViewport.height > 1 && (ef.top > window.pageYOffset + window.visualViewport.offsetTop + window.visualViewport.height || ef.bottom < window.pageYOffset + window.visualViewport.offsetTop)) {
          let ff = this.view.docView.lineAt(bf.head, 1);
          ff && ff.dom.scrollIntoView({
            block: "nearest"
          })
        }
      }
      lineHasWidget(ff) {
        let tf = ff => ff.isWidget() || ff.children.some(tf);
        return tf(this.tile.resolveBlock(ff, 1).tile)
      }
      destroy() {
        vI(this.tile)
      }
    }

    function vI(ff, tf) {
      let If = null === tf || void 0 === tf ? void 0 : tf.get(ff);
      if (1 != If) {
        null == If && ff.destroy();
        for (let If of ff.children) vI(If, tf)
      }
    }

    function NI(ff, tf) {
      let If = ff.observer.selectionRange;
      if (!If.focusNode) return null;
      let bf = dt(If.focusNode, If.focusOffset),
        ef = ct(If.focusNode, If.focusOffset),
        Lf = bf || ef;
      if (ef && bf && ef.node != bf.node) {
        let tf = XI.get(ef.node);
        if (!tf || tf.isText() && tf.text != ef.node.nodeValue) Lf = ef;
        else if (ff.docView.lastCompositionAfterCursor) {
          let ff = XI.get(bf.node);
          !ff || ff.isText() && ff.text != bf.node.nodeValue || (Lf = ef)
        }
      }
      if (ff.docView.lastCompositionAfterCursor = Lf != bf, !Lf) return null;
      let nf = tf - Lf.offset;
      return {
        from: nf,
        to: nf + Lf.node.nodeValue.length,
        node: Lf.node
      }
    }
    let GI = class {
      constructor() {
        this.changes = []
      }
      compareRange(ff, tf) {
        mf(ff, tf, this.changes)
      }
      comparePoint(ff, tf) {
        mf(ff, tf, this.changes)
      }
      boundChange(ff) {
        mf(ff, ff, this.changes)
      }
    };
    class ZI {
      constructor() {
        this.changes = []
      }
      compareRange(ff, tf) {
        mf(ff, tf, this.changes)
      }
      comparePoint() {}
      boundChange(ff) {
        mf(ff, ff, this.changes)
      }
    }
    class xI extends Af {
      constructor(ff) {
        super(), this.height = ff
      }
      toDOM() {
        let ff = document.createElement("div");
        return ff.className = "cm-gap", this.updateDOM(ff), ff
      }
      eq(ff) {
        return ff.height == this.height
      }
      updateDOM(ff) {
        return ff.style.height = this.height + "px", !0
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

    function iI(ff, tf, If) {
      let bf = ff.lineBlockAt(tf);
      if (Array.isArray(bf.type)) {
        let ff;
        for (let ef of bf.type) {
          if (ef.from > tf) break;
          if (!(ef.to < tf)) {
            if (ef.from < tf && ef.to > tf) return ef;
            ff && (ef.type != Sf.Text || ff.type == ef.type && !(If < 0 ? ef.from < tf : ef.to > tf)) || (ff = ef)
          }
        }
        return ff || bf
      }
      return bf
    }

    function MI(ff, tf, If, bf) {
      let ef = ff.state.doc.lineAt(tf.head),
        Lf = ff.bidiSpans(ef),
        nf = ff.textDirectionAt(ef.from);
      for (let Ef = tf, af = null;;) {
        let tf = At(ef, Lf, nf, Ef, If),
          df = Yt;
        if (!tf) {
          if (ef.number == (If ? ff.state.doc.lines : 1)) return Ef;
          df = "\n", ef = ff.state.doc.line(ef.number + (If ? 1 : -1)), Lf = ff.bidiSpans(ef), tf = ff.visualLineSide(ef, !If)
        }
        if (af) {
          if (!af(df)) return Ef
        } else {
          if (!bf) return tf;
          af = bf(df)
        }
        Ef = tf
      }
    }

    function WI(ff, tf, If) {
      for (;;) {
        let bf = 0;
        for (let ef of ff) ef.between(tf - 1, tf + 1, ((ff, ef, Lf) => {
          if (tf > ff && tf < ef) {
            let Lf = bf || If || (tf - ff < ef - tf ? -1 : 1);
            tf = Lf < 0 ? ff : ef, bf = Lf
          }
        }));
        if (!bf) return tf
      }
    }

    function qI(ff, tf) {
      let If = null;
      for (let ef = 0; ef < tf.zD.length; ef++) {
        let Lf = tf.zD[ef],
          nf = null;
        if (Lf.empty) {
          let tf = WI(ff, Lf.from, 0);
          tf != Lf.from && (nf = bf.k.cursor(tf, -1))
        } else {
          let tf = WI(ff, Lf.from, -1),
            If = WI(ff, Lf.to, 1);
          tf == Lf.from && If == Lf.to || (nf = bf.k.range(Lf.from == Lf.anchor ? tf : If, Lf.from == Lf.head ? tf : If))
        }
        nf && (If || (If = tf.zD.slice()), If[ef] = nf)
      }
      return If ? bf.k.create(If, tf.mainIndex) : tf
    }

    function gI(ff, tf, If) {
      let ef = WI(ff.state.facet(nI).map((tf => tf(ff))), If.from, tf.head > If.from ? -1 : 1);
      return ef == If.from ? If : bf.k.cursor(ef, ef < If.from ? 1 : -1)
    }
    class pI {
      constructor(ff, tf) {
        this.pos = ff, this.assoc = tf
      }
    }

    function FI(ff, tf, If, ef) {
      let Lf, nf = ff.contentDOM.getBoundingClientRect(),
        Ef = nf.top + ff.viewState.paddingTop,
        {
          x: af,
          y: df
        } = tf,
        sf = df - Ef;
      for (;;) {
        if (sf < 0) return new pI(0, 1);
        if (sf > ff.viewState.docHeight) return new pI(ff.state.doc.length, -1);
        if (Lf = ff.elementAtHeight(sf), null == ef) break;
        if (Lf.type == Sf.Text) {
          if (ef < 0 ? Lf.to < ff.viewport.from : Lf.from > ff.viewport.to) break;
          let tf = ff.docView.coordsAt(ef < 0 ? Lf.from : Lf.to, ef > 0 ? -1 : 1);
          if (tf && (ef < 0 ? tf.top <= sf + Ef : tf.bottom >= sf + Ef)) break
        }
        let tf = ff.viewState.heightOracle.textHeight / 2;
        sf = ef > 0 ? Lf.bottom + tf : Lf.top - tf
      }
      if (ff.viewport.from >= Lf.to || ff.viewport.to <= Lf.from) {
        if (If) return null;
        if (Lf.type == Sf.Text) {
          let tf = function(ff, tf, If, ef, Lf) {
            let nf = Math.round((ef - tf.left) * ff.defaultCharacterWidth);
            if (ff.lineWrapping && If.height > 1.5 * ff.defaultLineHeight) {
              let tf = ff.viewState.heightOracle.textHeight;
              nf += Math.floor((Lf - If.top - .5 * (ff.defaultLineHeight - tf)) / tf) * ff.viewState.heightOracle.lineLength
            }
            let Ef = ff.state.sliceDoc(If.from, If.to);
            return If.from + (0, bf.$)(Ef, nf, ff.state.tabSize)
          }(ff, nf, Lf, af, df);
          return new pI(tf, tf == Lf.from ? 1 : -1)
        }
      }
      if (Lf.type != Sf.Text) return sf < (Lf.top + Lf.bottom) / 2 ? new pI(Lf.from, 1) : new pI(Lf.to, -1);
      let Df = ff.docView.lineAt(Lf.from, 2);
      return Df && Df.length == Lf.length || (Df = ff.docView.lineAt(Lf.from, -2)), new HI(ff, af, df, ff.textDirectionAt(Lf.from)).scanTile(Df, Lf.from)
    }
    class HI {
      constructor(ff, tf, If, bf) {
        this.view = ff, this.x = tf, this.y = If, this.baseDir = bf, this.line = null, this.spans = null
      }
      bidiSpansAt(ff) {
        return (!this.line || this.line.from > ff || this.line.to < ff) && (this.line = this.view.state.doc.lineAt(ff), this.spans = this.view.bidiSpans(this.line)), this
      }
      baseDirAt(ff, tf) {
        let {
          line: If,
          spans: bf
        } = this.bidiSpansAt(ff);
        return bf[Tt.find(bf, ff - If.from, -1, tf)].level == this.baseDir
      }
      dirAt(ff, tf) {
        let {
          line: If,
          spans: bf
        } = this.bidiSpansAt(ff);
        return bf[Tt.find(bf, ff - If.from, -1, tf)].dir
      }
      bidiIn(ff, tf) {
        let {
          spans: If,
          line: bf
        } = this.bidiSpansAt(ff);
        return If.length > 1 || If.length && (If[0].level != this.baseDir || If[0].to + bf.from < tf)
      }
      scan(ff, tf) {
        let If, bf, ef, Lf = 0,
          nf = ff.length - 1,
          Ef = new Set,
          af = this.bidiIn(ff[0], ff[nf]),
          df = -1,
          sf = 1e9;
        ff: for (; Lf < nf;) {
          let Df = nf - Lf,
            zf = Lf + nf >> 1;
          tf: if (Ef.has(zf)) {
            let ff = Lf + Math.floor(Math.random() * Df);
            for (let tf = 0; tf < Df; tf++) {
              if (!Ef.has(ff)) {
                zf = ff;
                break tf
              }
              ff++, ff == nf && (ff = Lf)
            }
            break ff
          } Ef.add(zf);
          let uf = tf(zf);
          if (uf)
            for (let tf = 0; tf < uf.length; tf++) {
              let Ef = uf[tf],
                Df = 0;
              if (!(0 == Ef.width && uf.length > 1)) {
                if (Ef.bottom < this.y)(!If || If.bottom < Ef.bottom) && (If = Ef), Df = 1;
                else if (Ef.top > this.y)(!bf || bf.top > Ef.top) && (bf = Ef), Df = -1;
                else {
                  let ff = Ef.left > this.x ? this.x - Ef.left : Ef.right < this.x ? this.x - Ef.right : 0,
                    tf = Math.abs(ff);
                  tf < sf && (df = zf, sf = tf, ef = Ef), ff && (Df = ff < 0 == (this.baseDir == Dt.LTR) ? -1 : 1)
                } - 1 != Df || af && !this.baseDirAt(ff[zf], 1) ? 1 != Df || af && !this.baseDirAt(ff[zf + 1], -1) || (Lf = zf + 1) : nf = zf
              }
            }
        }
        if (!ef) {
          let ef = If && (!bf || this.y - If.bottom < bf.top - this.y) ? If : bf;
          return this.y = (ef.top + ef.bottom) / 2, this.scan(ff, tf)
        }
        if (sf) {
          if (If && If.bottom > ef.top) return this.y = If.bottom - 1, this.scan(ff, tf);
          if (bf && bf.top < ef.bottom) return this.y = bf.top + 1, this.scan(ff, tf)
        }
        let Df = (af ? this.dirAt(ff[df], 1) : this.baseDir) == Dt.LTR;
        return {
          i: df,
          after: this.x > (ef.left + ef.right) / 2 == Df
        }
      }
      scanText(ff, tf) {
        let If = [];
        for (let Lf = 0; Lf < ff.length; Lf = (0, bf.Y)(ff.text, Lf)) If.push(tf + Lf);
        If.push(tf + ff.length);
        let ef = this.scan(If, (bf => {
          let ef = If[bf] - tf,
            Lf = If[bf + 1] - tf;
          return Lt(ff.dom, ef, Lf).getClientRects()
        }));
        return ef.after ? new pI(If[ef.i + 1], -1) : new pI(If[ef.i], 1)
      }
      scanTile(ff, tf) {
        if (!ff.length) return new pI(tf, 1);
        if (1 == ff.children.length) {
          let If = ff.children[0];
          if (If.isText()) return this.scanText(If, tf);
          if (If.isComposite()) return this.scanTile(If, tf)
        }
        let If = [tf];
        for (let nf = 0, Ef = tf; nf < ff.children.length; nf++) If.push(Ef += ff.children[nf].length);
        let bf = this.scan(If, (tf => {
            let If = ff.children[tf];
            return 48 & If.flags ? null : (1 == If.dom.nodeType ? If.dom : Lt(If.dom, 0, If.length)).getClientRects()
          })),
          ef = ff.children[bf.i],
          Lf = If[bf.i];
        return ef.isText() ? this.scanText(ef, Lf) : ef.isComposite() ? this.scanTile(ef, Lf) : bf.after ? new pI(If[bf.i + 1], -1) : new pI(Lf, 1)
      }
    }
    const fb = "\uffff";
    class tb {
      constructor(ff, tf) {
        this.points = ff, this.view = tf, this.text = "", this.lineSeparator = tf.state.facet(bf.l.lineSeparator)
      }
      append(ff) {
        this.text += ff
      }
      lineBreak() {
        this.text += fb
      }
      readRange(ff, tf) {
        if (!ff) return this;
        let If = ff.parentNode;
        for (let bf = ff;;) {
          this.findPointBefore(If, bf);
          let ff = this.text.length;
          this.readNode(bf);
          let ef = XI.get(bf),
            Lf = bf.nextSibling;
          if (Lf == tf) {
            (null === ef || void 0 === ef ? void 0 : ef.breakAfter) && !Lf && If != this.view.contentDOM && this.lineBreak();
            break
          }
          let nf = XI.get(Lf);
          (ef && nf ? ef.breakAfter : (ef ? ef.breakAfter : Wf(bf)) || Wf(Lf) && ("BR" != bf.nodeName || (null === ef || void 0 === ef ? void 0 : ef.isWidget())) && this.text.length > ff) && !bb(Lf, tf) && this.lineBreak(), bf = Lf
        }
        return this.findPointBefore(If, tf), this
      }
      readTextNode(ff) {
        let tf = ff.nodeValue;
        for (let If of this.points) If.node == ff && (If.pos = this.text.length + Math.min(If.offset, tf.length));
        for (let If = 0, bf = this.lineSeparator ? null : /\r\n?|\n/g;;) {
          let ef, Lf = -1,
            nf = 1;
          if (this.lineSeparator ? (Lf = tf.indexOf(this.lineSeparator, If), nf = this.lineSeparator.length) : (ef = bf.exec(tf)) && (Lf = ef.index, nf = ef[0].length), this.append(tf.slice(If, Lf < 0 ? tf.length : Lf)), Lf < 0) break;
          if (this.lineBreak(), nf > 1)
            for (let tf of this.points) tf.node == ff && tf.pos > this.text.length && (tf.pos -= nf - 1);
          If = Lf + nf
        }
      }
      readNode(ff) {
        let tf = XI.get(ff),
          If = tf && tf.overrideDOMText;
        if (null != If) {
          this.findPointInside(ff, If.length);
          for (let ff = If.iter(); !ff.next().done;) ff.lineBreak ? this.lineBreak() : this.append(ff.value)
        } else 3 == ff.nodeType ? this.readTextNode(ff) : "BR" == ff.nodeName ? ff.nextSibling && this.lineBreak() : 1 == ff.nodeType && this.readRange(ff.firstChild, null)
      }
      findPointBefore(ff, tf) {
        for (let If of this.points) If.node == ff && ff.childNodes[If.offset] == tf && (If.pos = this.text.length)
      }
      findPointInside(ff, tf) {
        for (let If of this.points)(3 == ff.nodeType ? If.node == ff : ff.contains(If.node)) && (If.pos = this.text.length + (Ib(ff, If.node, If.offset) ? tf : 0))
      }
    }

    function Ib(ff, tf, If) {
      for (;;) {
        if (!tf || If < gf(tf)) return !1;
        if (tf == ff) return !0;
        If = Mf(tf) + 1, tf = tf.parentNode
      }
    }

    function bb(ff, tf) {
      let If;
      for (; ff != tf && ff; ff = ff.nextSibling) {
        let tf = XI.get(ff);
        if (!(null === tf || void 0 === tf ? void 0 : tf.isWidget())) return !1;
        tf && (If || (If = [])).push(tf)
      }
      if (If)
        for (let bf of If) {
          let ff = bf.overrideDOMText;
          if (null === ff || void 0 === ff ? void 0 : ff.length) return !1
        }
      return !0
    }
    class eb {
      constructor(ff, tf) {
        this.node = ff, this.offset = tf, this.pos = -1
      }
    }
    class Lb {
      constructor(ff, tf, If, ef) {
        this.typeOver = ef, this.bounds = null, this.text = "", this.domChanged = tf > -1;
        let {
          impreciseHead: Lf,
          impreciseAnchor: nf
        } = ff.docView, Ef = ff.state.selection;
        if (ff.state.readOnly && tf > -1) this.newSel = null;
        else if (tf > -1 && (this.bounds = nb(ff.docView.tile, tf, If, 0))) {
          let tf = Lf || nf ? [] : function(ff) {
              let tf = [];
              if (ff.root.activeElement != ff.contentDOM) return tf;
              let {
                anchorNode: If,
                anchorOffset: bf,
                focusNode: ef,
                focusOffset: Lf
              } = ff.observer.selectionRange;
              If && (tf.push(new eb(If, bf)), ef == If && Lf == bf || tf.push(new eb(ef, Lf)));
              return tf
            }(ff),
            If = new tb(tf, ff);
          If.readRange(this.bounds.startDOM, this.bounds.endDOM), this.text = If.text, this.newSel = function(ff, tf) {
            if (0 == ff.length) return null;
            let If = ff[0].pos,
              ef = 2 == ff.length ? ff[1].pos : If;
            return If > -1 && ef > -1 ? bf.k.single(If + tf, ef + tf) : null
          }(tf, this.bounds.from)
        } else {
          let tf = ff.observer.selectionRange,
            If = Lf && Lf.node == tf.focusNode && Lf.offset == tf.focusOffset || !Nf(ff.contentDOM, tf.focusNode) ? Ef.main.head : ff.docView.posFromDOM(tf.focusNode, tf.focusOffset),
            ef = nf && nf.node == tf.anchorNode && nf.offset == tf.anchorOffset || !Nf(ff.contentDOM, tf.anchorNode) ? Ef.main.anchor : ff.docView.posFromDOM(tf.anchorNode, tf.anchorOffset),
            af = ff.viewport;
          if ((kf.ios || kf.chrome) && Ef.main.empty && If != ef && (af.from > 0 || af.to < ff.state.doc.length)) {
            let tf = Math.min(If, ef),
              bf = Math.max(If, ef),
              Lf = af.from - tf,
              nf = af.to - bf;
            0 != Lf && 1 != Lf && 0 != tf || 0 != nf && -1 != nf && bf != ff.state.doc.length || (If = 0, ef = ff.state.doc.length)
          }
          if (ff.inputState.composing > -1 && Ef.zD.length > 1) this.newSel = Ef.replaceRange(bf.k.range(ef, If));
          else if (ff.lineWrapping && ef == If && (!Ef.main.empty || Ef.main.head != If) && ff.inputState.lastTouchTime > Date.now() - 100) {
            let tf = ff.coordsAtPos(If, -1),
              ef = 0;
            tf && (ef = ff.inputState.lastTouchY <= tf.bottom ? -1 : 1), this.newSel = bf.k.create([bf.k.cursor(If, ef)])
          } else this.newSel = bf.k.single(ef, If)
        }
      }
    }

    function nb(ff, tf, If, bf) {
      if (ff.isComposite()) {
        let ef = -1,
          Lf = -1,
          nf = -1,
          Ef = -1;
        for (let af = 0, df = bf, sf = bf; af < ff.children.length; af++) {
          let bf = ff.children[af],
            Df = df + bf.length;
          if (df < tf && Df > If) return nb(bf, tf, If, df);
          if (Df >= tf && -1 == ef && (ef = af, Lf = df), df > If && bf.dom.parentNode == ff.dom) {
            nf = af, Ef = sf;
            break
          }
          sf = Df, df = Df + bf.breakAfter
        }
        return {
          from: Lf,
          to: Ef < 0 ? bf + ff.length : Ef,
          startDOM: (ef ? ff.children[ef - 1].dom.nextSibling : null) || ff.dom.firstChild,
          endDOM: nf < ff.children.length && nf >= 0 ? ff.children[nf].dom : null
        }
      }
      return ff.isText() ? {
        from: bf,
        to: bf + ff.length,
        startDOM: ff.dom,
        endDOM: ff.dom.nextSibling
      } : null
    }

    function Eb(ff, tf) {
      let If, {
          newSel: ef
        } = tf,
        {
          state: Lf
        } = ff,
        nf = Lf.selection.main,
        Ef = ff.inputState.lastKeyTime > Date.now() - 100 ? ff.inputState.lastKeyCode : -1;
      if (tf.bounds) {
        let {
          from: ff,
          to: ef
        } = tf.bounds, af = nf.from, df = null;
        (8 === Ef || kf.android && tf.text.length < ef - ff) && (af = nf.to, df = "end");
        let sf, Df, zf = Lf.doc.sliceString(ff, ef, fb);
        !nf.empty && nf.from >= ff && nf.to <= ef && (tf.typeOver || zf != tf.text) && zf.slice(0, nf.from - ff) == tf.text.slice(0, nf.from - ff) && zf.slice(nf.to - ff) == tf.text.slice(sf = tf.text.length - (zf.length - (nf.to - ff))) ? If = {
          from: nf.from,
          to: nf.to,
          insert: bf.J.of(tf.text.slice(nf.from - ff, sf).split(fb))
        } : (Df = db(zf, tf.text, af - ff, df)) && (kf.chrome && 13 == Ef && Df.toB == Df.from + 2 && tf.text.slice(Df.from, Df.toB) == fb + fb && Df.toB--, If = {
          from: ff + Df.from,
          to: ff + Df.toA,
          insert: bf.J.of(tf.text.slice(Df.from, Df.toB).split(fb))
        })
      } else ef && (!ff.hasFocus && Lf.facet(gt) || cb(ef, nf)) && (ef = null);
      if (!If && !ef) return !1;
      if ((kf.mac || kf.android) && If && If.from == If.to && If.from == nf.head - 1 && /^\. ?$/.test(If.insert.toString()) && "off" == ff.contentDOM.getAttribute("autocorrect") ? (ef && 2 == If.insert.length && (ef = bf.k.single(ef.main.anchor - 1, ef.main.head - 1)), If = {
          from: If.from,
          to: If.to,
          insert: bf.J.of([If.insert.toString().replace(".", " ")])
        }) : Lf.doc.lineAt(nf.from).to < nf.to && ff.docView.lineHasWidget(nf.to) && ff.inputState.insertingTextAt > Date.now() - 50 ? If = {
          from: nf.from,
          to: nf.to,
          insert: Lf.toText(ff.inputState.insertingText)
        } : kf.chrome && If && If.from == If.to && If.from == nf.head && "\n " == If.insert.toString() && ff.lineWrapping && (ef && (ef = bf.k.single(ef.main.anchor - 1, ef.main.head - 1)), If = {
          from: nf.from,
          to: nf.to,
          insert: bf.J.of([" "])
        }), If) return ab(ff, If, ef, Ef);
      if (ef && !cb(ef, nf)) {
        let tf = !1,
          If = "select";
        return ff.inputState.lastSelectionTime > Date.now() - 50 && ("select" == ff.inputState.lastSelectionOrigin && (tf = !0), If = ff.inputState.lastSelectionOrigin, "select.pointer" == If && (ef = qI(Lf.facet(nI).map((tf => tf(ff))), ef))), ff.dispatch({
          selection: ef,
          scrollIntoView: tf,
          userEvent: If
        }), !0
      }
      return !1
    }

    function ab(ff, tf, If) {
      let ef = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1;
      if (kf.ios && ff.inputState.flushIOSKey(tf)) return !0;
      let Lf = ff.state.selection.main;
      if (kf.android && (tf.to == Lf.to && (tf.from == Lf.from || tf.from == Lf.from - 1 && " " == ff.state.sliceDoc(tf.from, Lf.from)) && 1 == tf.insert.length && 2 == tf.insert.lines && nt(ff.contentDOM, "Enter", 13) || (tf.from == Lf.from - 1 && tf.to == Lf.to && 0 == tf.insert.length || 8 == ef && tf.insert.length < tf.to - tf.from && tf.to > Lf.head) && nt(ff.contentDOM, "Backspace", 8) || tf.from == Lf.from && tf.to == Lf.to + 1 && 0 == tf.insert.length && nt(ff.contentDOM, "Delete", 46))) return !0;
      let nf, Ef = tf.insert.toString();
      ff.inputState.composing >= 0 && ff.inputState.composing++;
      let af = () => nf || (nf = function(ff, tf, If) {
        let ef, Lf = ff.state,
          nf = Lf.selection.main,
          Ef = -1;
        if (tf.from == tf.to && tf.from < nf.from || tf.from > nf.to) {
          let If = tf.from < nf.from ? -1 : 1,
            bf = If < 0 ? nf.from : nf.to,
            ef = WI(Lf.facet(nI).map((tf => tf(ff))), bf, If);
          tf.from == ef && (Ef = ef)
        }
        if (Ef > -1) ef = {
          changes: tf,
          selection: bf.k.cursor(tf.from + tf.insert.length, -1)
        };
        else if (tf.from >= nf.from && tf.to <= nf.to && tf.to - tf.from >= (nf.to - nf.from) / 3 && (!If || If.main.empty && If.main.from == tf.from + tf.insert.length) && ff.inputState.composing < 0) {
          let If = nf.from < tf.from ? Lf.sliceDoc(nf.from, tf.from) : "",
            bf = nf.to > tf.to ? Lf.sliceDoc(tf.to, nf.to) : "";
          ef = Lf.replaceSelection(ff.state.toText(If + tf.insert.sliceString(0, void 0, ff.state.lineBreak) + bf))
        } else {
          let Ef = Lf.changes(tf),
            af = If && If.main.to <= Ef.newLength ? If.main : void 0;
          if (Lf.selection.zD.length > 1 && (ff.inputState.composing >= 0 || ff.inputState.compositionPendingChange) && tf.to <= nf.to + 10 && tf.to >= nf.to - 10) {
            let df, sf = ff.state.sliceDoc(tf.from, tf.to),
              Df = If && NI(ff, If.main.head);
            if (Df) {
              let ff = tf.insert.length - (tf.to - tf.from);
              df = {
                from: Df.from,
                to: Df.to - ff
              }
            } else df = ff.state.doc.lineAt(nf.head);
            let zf = nf.to - tf.to;
            ef = Lf.changeByRange((If => {
              if (If.from == nf.from && If.to == nf.to) return {
                changes: Ef,
                range: af || If.map(Ef)
              };
              let ef = If.to - zf,
                Df = ef - sf.length;
              if (ff.state.sliceDoc(Df, ef) != sf || ef >= df.from && Df <= df.to) return {
                range: If
              };
              let uf = Lf.changes({
                  from: Df,
                  to: ef,
                  insert: tf.insert
                }),
                Xf = If.to - nf.to;
              return {
                changes: uf,
                range: af ? bf.k.range(Math.max(0, af.anchor + Xf), Math.max(0, af.head + Xf)) : If.map(uf)
              }
            }))
          } else ef = {
            changes: Ef,
            selection: af && Lf.selection.replaceRange(af)
          }
        }
        let af = "input.type";
        (ff.composing || ff.inputState.compositionPendingChange && ff.inputState.compositionEndedAt > Date.now() - 50) && (ff.inputState.compositionPendingChange = !1, af += ".compose", ff.inputState.compositionFirstChange && (af += ".start", ff.inputState.compositionFirstChange = !1));
        return Lf.update(ef, {
          userEvent: af,
          scrollIntoView: !0
        })
      }(ff, tf, If));
      return ff.state.facet(mt).some((If => If(ff, tf.from, tf.to, Ef, af))) || ff.dispatch(af()), !0
    }

    function db(ff, tf, If, bf) {
      let ef = Math.min(ff.length, tf.length),
        Lf = 0;
      for (; Lf < ef && ff.charCodeAt(Lf) == tf.charCodeAt(Lf);) Lf++;
      if (Lf == ef && ff.length == tf.length) return null;
      let nf = ff.length,
        Ef = tf.length;
      for (; nf > 0 && Ef > 0 && ff.charCodeAt(nf - 1) == tf.charCodeAt(Ef - 1);) nf--, Ef--;
      if ("end" == bf) {
        If -= nf + Math.max(0, Lf - Math.min(nf, Ef)) - Lf
      }
      if (nf < Lf && ff.length < tf.length) {
        Lf -= If <= Lf && If >= nf ? Lf - If : 0, Ef = Lf + (Ef - nf), nf = Lf
      } else if (Ef < Lf) {
        Lf -= If <= Lf && If >= Ef ? Lf - If : 0, nf = Lf + (nf - Ef), Ef = Lf
      }
      return {
        from: Lf,
        toA: nf,
        toB: Ef
      }
    }

    function cb(ff, tf) {
      return tf.head == ff.main.head && tf.anchor == ff.main.anchor
    }
    class sb {
      setSelectionOrigin(ff) {
        this.lastSelectionOrigin = ff, this.lastSelectionTime = Date.now()
      }
      constructor(ff) {
        this.view = ff, this.lastKeyCode = 0, this.lastKeyTime = 0, this.lastTouchTime = 0, this.lastTouchX = 0, this.lastTouchY = 0, this.lastFocusTime = 0, this.lastScrollTop = 0, this.lastScrollLeft = 0, this.lastWheelEvent = 0, this.pendingIOSKey = void 0, this.tabFocusMode = -1, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastContextMenu = 0, this.scrollHandlers = [], this.handlers = Object.create(null), this.composing = -1, this.compositionFirstChange = null, this.compositionEndedAt = 0, this.compositionPendingKey = !1, this.compositionPendingChange = !1, this.insertingText = "", this.insertingTextAt = 0, this.mouseSelection = null, this.draggedContent = null, this.handleEvent = this.handleEvent.bind(this), this.notifiedFocused = ff.hasFocus, kf.safari && ff.contentDOM.addEventListener("input", (() => null)), kf.gecko && function(ff) {
          Pb.has(ff) || (Pb.add(ff), ff.addEventListener("copy", (() => {})), ff.addEventListener("cut", (() => {})))
        }(ff.contentDOM.ownerDocument)
      }
      handleEvent(ff) {
        (function(ff, tf) {
          if (!tf.bubbles) return !0;
          if (tf.defaultPrevented) return !1;
          for (let If, bf = tf.target; bf != ff.contentDOM; bf = bf.parentNode)
            if (!bf || 11 == bf.nodeType || (If = XI.get(bf)) && If.isWidget() && !If.isHidden && If.widget.ignoreEvent(tf)) return !1;
          return !0
        })(this.view, ff) && !this.ignoreDuringComposition(ff) && ("keydown" == ff.type && this.keydown(ff) || (0 != this.view.updateState ? Promise.resolve().then((() => this.runHandlers(ff.type, ff))) : this.runHandlers(ff.type, ff)))
      }
      runHandlers(ff, tf) {
        let If = this.handlers[ff];
        if (If) {
          for (let ff of If.observers) ff(this.view, tf);
          for (let ff of If.handlers) {
            if (tf.defaultPrevented) break;
            if (ff(this.view, tf)) {
              tf.preventDefault();
              break
            }
          }
        }
      }
      ensureHandlers(ff) {
        let tf = zb(ff),
          If = this.handlers,
          bf = this.view.contentDOM;
        for (let ef in tf)
          if ("scroll" != ef) {
            let ff = !tf[ef].handlers.length,
              Lf = If[ef];
            Lf && ff != !Lf.handlers.length && (bf.removeEventListener(ef, this.handleEvent), Lf = null), Lf || bf.addEventListener(ef, this.handleEvent, {
              passive: ff
            })
          } for (let ef in If) "scroll" == ef || tf[ef] || bf.removeEventListener(ef, this.handleEvent);
        this.handlers = tf
      }
      keydown(ff) {
        if (this.lastKeyCode = ff.keyCode, this.lastKeyTime = Date.now(), 9 == ff.keyCode && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)) return !0;
        if (this.tabFocusMode > 0 && 27 != ff.keyCode && ob.indexOf(ff.keyCode) < 0 && (this.tabFocusMode = -1), kf.android && kf.chrome && !ff.synthetic && (13 == ff.keyCode || 8 == ff.keyCode)) return this.view.observer.delayAndroidKey(ff.key, ff.keyCode), !0;
        let tf;
        return !kf.ios || ff.synthetic || ff.altKey || ff.metaKey || ff.shiftKey || !((tf = ub.find((tf => tf.keyCode == ff.keyCode))) && !ff.ctrlKey || Xb.indexOf(ff.key) > -1 && ff.ctrlKey) ? (229 != ff.keyCode && this.view.observer.forceFlush(), !1) : (this.pendingIOSKey = tf || ff, setTimeout((() => this.flushIOSKey()), 250), !0)
      }
      flushIOSKey(ff) {
        let tf = this.pendingIOSKey;
        return !!tf && (!("Enter" == tf.key && ff && ff.from < ff.to && /^\S+$/.test(ff.insert.toString())) && (this.pendingIOSKey = void 0, nt(this.view.contentDOM, tf.key, tf.keyCode, tf instanceof KeyboardEvent ? tf : void 0)))
      }
      ignoreDuringComposition(ff) {
        return !(!/^key/.test(ff.type) || ff.synthetic) && (this.composing > 0 || !!(kf.safari && !kf.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100) && (this.compositionPendingKey = !1, !0))
      }
      startMouseSelection(ff) {
        this.mouseSelection && this.mouseSelection.destroy(), this.mouseSelection = ff
      }
      update(ff) {
        this.view.observer.update(ff), this.mouseSelection && this.mouseSelection.update(ff), this.draggedContent && ff.docChanged && (this.draggedContent = this.draggedContent.map(ff.changes)), ff.transactions.length && (this.lastKeyCode = this.lastSelectionTime = 0)
      }
      destroy() {
        this.mouseSelection && this.mouseSelection.destroy()
      }
    }

    function Db(ff, tf) {
      return (If, bf) => {
        try {
          return tf.call(ff, bf, If)
        } catch (ef) {
          qt(If.state, ef)
        }
      }
    }

    function zb(ff) {
      let tf = Object.create(null);

      function If(ff) {
        return tf[ff] || (tf[ff] = {
          observers: [],
          handlers: []
        })
      }
      for (let bf of ff) {
        let ff = bf.spec,
          tf = ff && ff.plugin.domEventHandlers,
          ef = ff && ff.plugin.domEventObservers;
        if (tf)
          for (let Lf in tf) {
            let ff = tf[Lf];
            ff && If(Lf).handlers.push(Db(bf.value, ff))
          }
        if (ef)
          for (let Lf in ef) {
            let ff = ef[Lf];
            ff && If(Lf).observers.push(Db(bf.value, ff))
          }
      }
      for (let bf in Ub) If(bf).handlers.push(Ub[bf]);
      for (let bf in Jb) If(bf).observers.push(Jb[bf]);
      return tf
    }
    const ub = [{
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
      Xb = "dthko",
      ob = [16, 17, 18, 20, 91, 92, 224, 225];

    function Cb(ff) {
      return .7 * Math.max(0, ff) + 8
    }
    class wb {
      constructor(ff, tf, If, ef) {
        this.view = ff, this.startEvent = tf, this.style = If, this.mustSelect = ef, this.scrollSpeed = {
          x: 0,
          y: 0
        }, this.scrolling = -1, this.lastEvent = tf, this.scrollParents = ft(ff.contentDOM), this.atoms = ff.state.facet(nI).map((tf => tf(ff)));
        let Lf = ff.contentDOM.ownerDocument;
        Lf.addEventListener("mousemove", this.move = this.move.bind(this)), Lf.addEventListener("mouseup", this.up = this.up.bind(this)), this.extend = tf.shiftKey, this.multiple = ff.state.facet(bf.l.allowMultipleSelections) && function(ff, tf) {
          let If = ff.state.facet(Vt);
          return If.length ? If[0](tf) : kf.mac ? tf.metaKey : tf.ctrlKey
        }(ff, tf), this.dragging = !(! function(ff, tf) {
          let {
            main: If
          } = ff.state.selection;
          if (If.empty) return !1;
          let bf = vf(ff.root);
          if (!bf || 0 == bf.rangeCount) return !0;
          let ef = bf.getRangeAt(0).getClientRects();
          for (let Lf = 0; Lf < ef.length; Lf++) {
            let ff = ef[Lf];
            if (ff.left <= tf.clientX && ff.right >= tf.clientX && ff.top <= tf.clientY && ff.bottom >= tf.clientY) return !0
          }
          return !1
        }(ff, tf) || 1 != Yb(tf)) && null
      }
      start(ff) {
        !1 === this.dragging && this.select(ff)
      }
      move(ff) {
        if (0 == ff.buttons) return this.destroy();
        if (this.dragging || null == this.dragging && (tf = this.startEvent, If = ff, Math.max(Math.abs(tf.clientX - If.clientX), Math.abs(tf.clientY - If.clientY)) < 10)) return;
        var tf, If;
        this.select(this.lastEvent = ff);
        let bf = 0,
          ef = 0,
          Lf = 0,
          nf = 0,
          Ef = this.view.win.innerWidth,
          af = this.view.win.innerHeight;
        this.scrollParents.x && ({
          left: Lf,
          right: Ef
        } = this.scrollParents.x.getBoundingClientRect()), this.scrollParents.y && ({
          top: nf,
          bottom: af
        } = this.scrollParents.y.getBoundingClientRect());
        let df = cI(this.view);
        ff.clientX - df.left <= Lf + 6 ? bf = -Cb(Lf - ff.clientX) : ff.clientX + df.right >= Ef - 6 && (bf = Cb(ff.clientX - Ef)), ff.clientY - df.top <= nf + 6 ? ef = -Cb(nf - ff.clientY) : ff.clientY + df.bottom >= af - 6 && (ef = Cb(ff.clientY - af)), this.setScrollSpeed(bf, ef)
      }
      up(ff) {
        null == this.dragging && this.select(this.lastEvent), this.dragging || ff.preventDefault(), this.destroy()
      }
      destroy() {
        this.setScrollSpeed(0, 0);
        let ff = this.view.contentDOM.ownerDocument;
        ff.removeEventListener("mousemove", this.move), ff.removeEventListener("mouseup", this.up), this.view.inputState.mouseSelection = this.view.inputState.draggedContent = null
      }
      setScrollSpeed(ff, tf) {
        this.scrollSpeed = {
          x: ff,
          y: tf
        }, ff || tf ? this.scrolling < 0 && (this.scrolling = setInterval((() => this.scroll()), 50)) : this.scrolling > -1 && (clearInterval(this.scrolling), this.scrolling = -1)
      }
      scroll() {
        let {
          x: ff,
          y: tf
        } = this.scrollSpeed;
        ff && this.scrollParents.x && (this.scrollParents.x.scrollLeft += ff, ff = 0), tf && this.scrollParents.y && (this.scrollParents.y.scrollTop += tf, tf = 0), (ff || tf) && this.view.win.scrollBy(ff, tf), !1 === this.dragging && this.select(this.lastEvent)
      }
      select(ff) {
        let {
          view: tf
        } = this, If = qI(this.atoms, this.style.get(ff, this.extend, this.multiple));
        !this.mustSelect && If.eq(tf.state.selection, !1 === this.dragging) || this.view.dispatch({
          selection: If,
          userEvent: "select.pointer"
        }), this.mustSelect = !1
      }
      update(ff) {
        ff.transactions.some((ff => ff.isUserEvent("input.type"))) ? this.destroy() : this.style.update(ff) && setTimeout((() => this.select(this.lastEvent)), 20)
      }
    }
    const Ub = Object.create(null),
      Jb = Object.create(null),
      rb = kf.ie && kf.ie_version < 15 || kf.ios && kf.webkit_version < 604;

    function Tb(ff, tf, If) {
      for (let bf of ff.facet(tf)) If = bf(If, ff);
      return If
    }

    function Ob(ff, tf) {
      tf = Tb(ff.state, vt, tf);
      let If, {
          state: ef
        } = ff,
        Lf = 1,
        nf = ef.toText(tf),
        Ef = nf.lines == ef.selection.zD.length;
      if (null != Sb && ef.selection.zD.every((ff => ff.empty)) && Sb == nf.toString()) {
        let ff = -1;
        If = ef.changeByRange((If => {
          let af = ef.doc.lineAt(If.from);
          if (af.from == ff) return {
            range: If
          };
          ff = af.from;
          let df = ef.toText((Ef ? nf.line(Lf++).text : tf) + ef.lineBreak);
          return {
            changes: {
              from: af.from,
              insert: df
            },
            range: bf.k.cursor(If.from + df.length)
          }
        }))
      } else If = Ef ? ef.changeByRange((ff => {
        let tf = nf.line(Lf++);
        return {
          changes: {
            from: ff.from,
            to: ff.to,
            insert: tf.text
          },
          range: bf.k.cursor(ff.from + tf.length)
        }
      })) : ef.replaceSelection(nf);
      ff.dispatch(If, {
        userEvent: "input.paste",
        scrollIntoView: !0
      })
    }

    function kb(ff, tf, If, ef) {
      if (1 == ef) return bf.k.cursor(tf, If);
      if (2 == ef) return function(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          ef = ff.charCategorizer(tf),
          Lf = ff.doc.lineAt(tf),
          nf = tf - Lf.from;
        if (0 == Lf.length) return bf.k.cursor(tf);
        0 == nf ? If = 1 : nf == Lf.length && (If = -1);
        let Ef = nf,
          af = nf;
        If < 0 ? Ef = (0, bf.Y)(Lf.text, nf, !1) : af = (0, bf.Y)(Lf.text, nf);
        let df = ef(Lf.text.slice(Ef, af));
        for (; Ef > 0;) {
          let ff = (0, bf.Y)(Lf.text, Ef, !1);
          if (ef(Lf.text.slice(ff, Ef)) != df) break;
          Ef = ff
        }
        for (; af < Lf.length;) {
          let ff = (0, bf.Y)(Lf.text, af);
          if (ef(Lf.text.slice(af, ff)) != df) break;
          af = ff
        }
        return bf.k.range(Ef + Lf.from, af + Lf.from)
      }(ff.state, tf, If);
      {
        let ef = ff.docView.lineAt(tf, If),
          Lf = ff.state.doc.lineAt(ef ? ef.posAtEnd : tf),
          nf = ef ? ef.posAtStart : Lf.from,
          Ef = ef ? ef.posAtEnd : Lf.to;
        return Ef < ff.state.doc.length && Ef == Lf.to && Ef++, bf.k.range(nf, Ef)
      }
    }
    Jb.scroll = ff => {
      ff.inputState.lastScrollTop = ff.scrollDOM.scrollTop, ff.inputState.lastScrollLeft = ff.scrollDOM.scrollLeft
    }, Jb.wheel = Jb.mousewheel = ff => {
      ff.inputState.lastWheelEvent = Date.now()
    }, Ub.keydown = (ff, tf) => (ff.inputState.setSelectionOrigin("select"), 27 == tf.keyCode && 0 != ff.inputState.tabFocusMode && (ff.inputState.tabFocusMode = Date.now() + 2e3), !1), Jb.touchstart = (ff, tf) => {
      let If = ff.inputState,
        bf = tf.targetTouches[0];
      If.lastTouchTime = Date.now(), bf && (If.lastTouchX = bf.clientX, If.lastTouchY = bf.clientY), If.setSelectionOrigin("select.pointer")
    }, Jb.touchmove = ff => {
      ff.inputState.setSelectionOrigin("select.pointer")
    }, Ub.mousedown = (ff, tf) => {
      if (ff.observer.flush(), ff.inputState.lastTouchTime > Date.now() - 2e3) return !1;
      let If = null;
      for (let bf of ff.state.facet(Rt))
        if (If = bf(ff, tf), If) break;
      if (If || 0 != tf.button || (If = function(ff, tf) {
          let If = ff.posAndSideAtCoords({
              x: tf.clientX,
              y: tf.clientY
            }, !1),
            ef = Yb(tf),
            Lf = ff.state.selection;
          return {
            update(ff) {
              ff.docChanged && (If.pos = ff.changes.mapPos(If.pos), Lf = Lf.map(ff.changes))
            },
            get(tf, nf, Ef) {
              let af, df = ff.posAndSideAtCoords({
                  x: tf.clientX,
                  y: tf.clientY
                }, !1),
                sf = kb(ff, df.pos, df.assoc, ef);
              if (If.pos != df.pos && !nf) {
                let tf = kb(ff, If.pos, If.assoc, ef),
                  Lf = Math.min(tf.from, sf.from),
                  nf = Math.max(tf.to, sf.to);
                sf = Lf < sf.from ? bf.k.range(Lf, nf, sf.assoc) : bf.k.range(nf, Lf, sf.assoc)
              }
              return nf ? Lf.replaceRange(Lf.main.extend(sf.from, sf.to, sf.assoc)) : Ef && 1 == ef && Lf.zD.length > 1 && (af = function(ff, tf) {
                for (let If = 0; If < ff.zD.length; If++) {
                  let {
                    from: ef,
                    to: Lf
                  } = ff.zD[If];
                  if (ef <= tf && Lf >= tf) return bf.k.create(ff.zD.slice(0, If).concat(ff.zD.slice(If + 1)), ff.mainIndex == If ? 0 : ff.mainIndex - (ff.mainIndex > If ? 1 : 0))
                }
                return null
              }(Lf, df.pos)) ? af : Ef ? Lf.addRange(sf) : bf.k.create([sf])
            }
          }
        }(ff, tf)), If) {
        let bf = !ff.hasFocus;
        ff.inputState.startMouseSelection(new wb(ff, tf, If, bf)), bf && ff.observer.ignore((() => {
          et(ff.contentDOM);
          let tf = ff.root.activeElement;
          tf && !tf.contains(ff.contentDOM) && tf.blur()
        }));
        let ef = ff.inputState.mouseSelection;
        if (ef) return ef.start(tf), !1 === ef.dragging
      } else ff.inputState.setSelectionOrigin("select.pointer");
      return !1
    };
    const Kb = kf.ie && kf.ie_version <= 11;
    let lb = null,
      Bb = 0,
      Qb = 0;

    function Yb(ff) {
      if (!Kb) return ff.detail;
      let tf = lb,
        If = Qb;
      return lb = ff, Qb = Date.now(), Bb = !tf || If > Date.now() - 400 && Math.abs(tf.clientX - ff.clientX) < 2 && Math.abs(tf.clientY - ff.clientY) < 2 ? (Bb + 1) % 3 : 1
    }

    function Ab(ff, tf, If, bf) {
      if (!(If = Tb(ff.state, vt, If))) return;
      let ef = ff.posAtCoords({
          x: tf.clientX,
          y: tf.clientY
        }, !1),
        {
          draggedContent: Lf
        } = ff.inputState,
        nf = bf && Lf && function(ff, tf) {
          let If = ff.state.facet(jt);
          return If.length ? If[0](tf) : kf.mac ? !tf.altKey : !tf.ctrlKey
        }(ff, tf) ? {
          from: Lf.from,
          to: Lf.to
        } : null,
        Ef = {
          from: ef,
          insert: If
        },
        af = ff.state.changes(nf ? [nf, Ef] : Ef);
      ff.focus(), ff.dispatch({
        changes: af,
        selection: {
          anchor: af.mapPos(ef, -1),
          head: af.mapPos(ef, 1)
        },
        userEvent: nf ? "move.drop" : "input.drop"
      }), ff.inputState.draggedContent = null
    }
    Ub.dragstart = (ff, tf) => {
      let {
        selection: {
          main: If
        }
      } = ff.state;
      if (tf.target.draggable) {
        let ef = ff.docView.tile.nearest(tf.target);
        if (ef && ef.isWidget()) {
          let ff = ef.posAtStart,
            tf = ff + ef.length;
          (ff >= If.to || tf <= If.from) && (If = bf.k.range(ff, tf))
        }
      }
      let {
        inputState: ef
      } = ff;
      return ef.mouseSelection && (ef.mouseSelection.dragging = !0), ef.draggedContent = If, tf.dataTransfer && (tf.dataTransfer.setData("Text", Tb(ff.state, Nt, ff.state.sliceDoc(If.from, If.to))), tf.dataTransfer.effectAllowed = "copyMove"), !1
    }, Ub.dragend = ff => (ff.inputState.draggedContent = null, !1), Ub.drop = (ff, tf) => {
      if (!tf.dataTransfer) return !1;
      if (ff.state.readOnly) return !0;
      let If = tf.dataTransfer.files;
      if (If && If.length) {
        let bf = Array(If.length),
          ef = 0,
          Lf = () => {
            ++ef == If.length && Ab(ff, tf, bf.filter((ff => null != ff)).join(ff.state.lineBreak), !1)
          };
        for (let ff = 0; ff < If.length; ff++) {
          let tf = new FileReader;
          tf.onerror = Lf, tf.onload = () => {
            /[\x00-\x08\x0e-\x1f]{2}/.test(tf.result) || (bf[ff] = tf.result), Lf()
          }, tf.readAsText(If[ff])
        }
        return !0
      } {
        let If = tf.dataTransfer.getData("Text");
        if (If) return Ab(ff, tf, If, !0), !0
      }
      return !1
    }, Ub.paste = (ff, tf) => {
      if (ff.state.readOnly) return !0;
      ff.observer.flush();
      let If = rb ? null : tf.clipboardData;
      return If ? (Ob(ff, If.getData("text/plain") || If.getData("text/uri-list")), !0) : (function(ff) {
        let tf = ff.dom.parentNode;
        if (!tf) return;
        let If = tf.appendChild(document.createElement("textarea"));
        If.style.cssText = "position: fixed; left: -10000px; top: 10px", If.focus(), setTimeout((() => {
          ff.focus(), If.remove(), Ob(ff, If.value)
        }), 50)
      }(ff), !1)
    };
    let Sb = null;
    Ub.copy = Ub.cut = (ff, tf) => {
      if (!Gf(ff.contentDOM, ff.observer.selectionRange)) return !1;
      let {
        text: If,
        zD: bf,
        linewise: ef
      } = function(ff) {
        let tf = [],
          If = [],
          bf = !1;
        for (let ef of ff.selection.zD) ef.empty || (tf.push(ff.sliceDoc(ef.from, ef.to)), If.push(ef));
        if (!tf.length) {
          let ef = -1;
          for (let {
              from: bf
            }
            of ff.selection.zD) {
            let Lf = ff.doc.lineAt(bf);
            Lf.number > ef && (tf.push(Lf.text), If.push({
              from: Lf.from,
              to: Math.min(ff.doc.length, Lf.to + 1)
            })), ef = Lf.number
          }
          bf = !0
        }
        return {
          text: Tb(ff, Nt, tf.join(ff.lineBreak)),
          zD: If,
          linewise: bf
        }
      }(ff.state);
      if (!If && !ef) return !1;
      Sb = ef ? If : null, "cut" != tf.type || ff.state.readOnly || ff.dispatch({
        changes: bf,
        scrollIntoView: !0,
        userEvent: "delete.cut"
      });
      let Lf = rb ? null : tf.clipboardData;
      return Lf ? (Lf.clearData(), Lf.setData("text/plain", If), !0) : (function(ff, tf) {
        let If = ff.dom.parentNode;
        if (!If) return;
        let bf = If.appendChild(document.createElement("textarea"));
        bf.style.cssText = "position: fixed; left: -10000px; top: 10px", bf.value = tf, bf.focus(), bf.selectionEnd = tf.length, bf.selectionStart = 0, setTimeout((() => {
          bf.remove(), ff.focus()
        }), 50)
      }(ff, If), !1)
    };
    const Vb = bf.c.define();

    function jb(ff, tf) {
      let If = [];
      for (let bf of ff.facet(ht)) {
        let ef = bf(ff, tf);
        ef && If.push(ef)
      }
      return If.length ? ff.update({
        effects: If,
        annotations: Vb.of(!0)
      }) : null
    }

    function Rb(ff) {
      setTimeout((() => {
        let tf = ff.hasFocus;
        if (tf != ff.inputState.notifiedFocused) {
          let If = jb(ff.state, tf);
          If ? ff.dispatch(If) : ff.update([])
        }
      }), 10)
    }
    Jb.focus = ff => {
      ff.inputState.lastFocusTime = Date.now(), ff.scrollDOM.scrollTop || !ff.inputState.lastScrollTop && !ff.inputState.lastScrollLeft || (ff.scrollDOM.scrollTop = ff.inputState.lastScrollTop, ff.scrollDOM.scrollLeft = ff.inputState.lastScrollLeft), Rb(ff)
    }, Jb.blur = ff => {
      ff.observer.clearSelectionRange(), Rb(ff)
    }, Jb.compositionstart = Jb.compositionupdate = ff => {
      ff.observer.editContext || (null == ff.inputState.compositionFirstChange && (ff.inputState.compositionFirstChange = !0), ff.inputState.composing < 0 && (ff.inputState.composing = 0))
    }, Jb.compositionend = ff => {
      ff.observer.editContext || (ff.inputState.composing = -1, ff.inputState.compositionEndedAt = Date.now(), ff.inputState.compositionPendingKey = !0, ff.inputState.compositionPendingChange = ff.observer.pendingRecords().length > 0, ff.inputState.compositionFirstChange = null, kf.chrome && kf.android ? ff.observer.flushSoon() : ff.inputState.compositionPendingChange ? Promise.resolve().then((() => ff.observer.flush())) : setTimeout((() => {
        ff.inputState.composing < 0 && ff.docView.hasComposition && ff.update([])
      }), 50))
    }, Jb.contextmenu = ff => {
      ff.inputState.lastContextMenu = Date.now()
    }, Ub.beforeinput = (ff, tf) => {
      var If, bf;
      if ("insertText" != tf.inputType && "insertCompositionText" != tf.inputType || (ff.inputState.insertingText = tf.data, ff.inputState.insertingTextAt = Date.now()), "insertReplacementText" == tf.inputType && ff.observer.editContext) {
        let bf = null === (If = tf.dataTransfer) || void 0 === If ? void 0 : If.getData("text/plain"),
          ef = tf.getTargetRanges();
        if (bf && ef.length) {
          let tf = ef[0],
            If = ff.posAtDOM(tf.startContainer, tf.startOffset),
            Lf = ff.posAtDOM(tf.endContainer, tf.endOffset);
          return ab(ff, {
            from: If,
            to: Lf,
            insert: ff.state.toText(bf)
          }, null), !0
        }
      }
      let ef;
      if (kf.chrome && kf.android && (ef = ub.find((ff => ff.inputType == tf.inputType))) && (ff.observer.delayAndroidKey(ef.key, ef.keyCode), "Backspace" == ef.key || "Delete" == ef.key)) {
        let tf = (null === (bf = window.visualViewport) || void 0 === bf ? void 0 : bf.height) || 0;
        setTimeout((() => {
          var If;
          ((null === (If = window.visualViewport) || void 0 === If ? void 0 : If.height) || 0) > tf + 10 && ff.hasFocus && (ff.contentDOM.blur(), ff.focus())
        }), 100)
      }
      return kf.ios && "deleteContentForward" == tf.inputType && ff.observer.flushSoon(), kf.safari && "insertText" == tf.inputType && ff.inputState.composing >= 0 && setTimeout((() => Jb.compositionend(ff, tf)), 20), !1
    };
    const Pb = new Set;
    const yb = ["pre-wrap", "normal", "pre-line", "break-spaces"];
    let mb = !1;

    function hb() {
      mb = !1
    }
    class vb {
      constructor(ff) {
        this.lineWrapping = ff, this.doc = bf.J.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
      }
      heightForGap(ff, tf) {
        let If = this.doc.lineAt(tf).number - this.doc.lineAt(ff).number + 1;
        return this.lineWrapping && (If += Math.max(0, Math.ceil((tf - ff - If * this.lineLength * .5) / this.lineLength))), this.lineHeight * If
      }
      heightForLine(ff) {
        if (!this.lineWrapping) return this.lineHeight;
        return (1 + Math.max(0, Math.ceil((ff - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight
      }
      setDoc(ff) {
        return this.doc = ff, this
      }
      mustRefreshForWrapping(ff) {
        return yb.indexOf(ff) > -1 != this.lineWrapping
      }
      mustRefreshForHeights(ff) {
        let tf = !1;
        for (let If = 0; If < ff.length; If++) {
          let bf = ff[If];
          bf < 0 ? If++ : this.heightSamples[Math.floor(10 * bf)] || (tf = !0, this.heightSamples[Math.floor(10 * bf)] = !0)
        }
        return tf
      }
      refresh(ff, tf, If, bf, ef, Lf) {
        let nf = yb.indexOf(ff) > -1,
          Ef = Math.abs(tf - this.lineHeight) > .3 || this.lineWrapping != nf || Math.abs(If - this.charWidth) > .1;
        if (this.lineWrapping = nf, this.lineHeight = tf, this.charWidth = If, this.textHeight = bf, this.lineLength = ef, Ef) {
          this.heightSamples = {};
          for (let ff = 0; ff < Lf.length; ff++) {
            let tf = Lf[ff];
            tf < 0 ? ff++ : this.heightSamples[Math.floor(10 * tf)] = !0
          }
        }
        return Ef
      }
    }
    class Nb {
      constructor(ff, tf) {
        this.from = ff, this.heights = tf, this.index = 0
      }
      get more() {
        return this.index < this.heights.length
      }
    }
    class Gb {
      constructor(ff, tf, If, bf, ef) {
        this.from = ff, this.length = tf, this.top = If, this.height = bf, this._content = ef
      }
      get type() {
        return "number" == typeof this._content ? Sf.Text : Array.isArray(this._content) ? this._content : this._content.type
      }
      get to() {
        return this.from + this.length
      }
      get bottom() {
        return this.top + this.height
      }
      get widget() {
        return this._content instanceof Pf ? this._content.widget : null
      }
      get widgetLineBreaks() {
        return "number" == typeof this._content ? this._content : 0
      }
      join(ff) {
        let tf = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(ff._content) ? ff._content : [ff]);
        return new Gb(this.from, this.length + ff.length, this.top, this.height + ff.height, tf)
      }
    }
    var Zb = function(ff) {
      return ff[ff.ByPos = 0] = "ByPos", ff[ff.ByHeight = 1] = "ByHeight", ff[ff.ByPosNoHeight = 2] = "ByPosNoHeight", ff
    }(Zb || (Zb = {}));
    const xb = .001;
    class ib {
      constructor(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.length = ff, this.height = tf, this.flags = If
      }
      get outdated() {
        return (2 & this.flags) > 0
      }
      set outdated(ff) {
        this.flags = (ff ? 2 : 0) | -3 & this.flags
      }
      setHeight(ff) {
        this.height != ff && (Math.abs(this.height - ff) > xb && (mb = !0), this.height = ff)
      }
      replace(ff, tf, If) {
        return ib.of(If)
      }
      decomposeLeft(ff, tf) {
        tf.push(this)
      }
      decomposeRight(ff, tf) {
        tf.push(this)
      }
      applyChanges(ff, tf, If, bf) {
        let ef = this,
          Lf = If.doc;
        for (let nf = bf.length - 1; nf >= 0; nf--) {
          let {
            fromA: Ef,
            toA: af,
            fromB: df,
            toB: sf
          } = bf[nf], Df = ef.lineAt(Ef, Zb.ByPosNoHeight, If.setDoc(tf), 0, 0), zf = Df.to >= af ? Df : ef.lineAt(af, Zb.ByPosNoHeight, If, 0, 0);
          for (sf += zf.to - af, af = zf.to; nf > 0 && Df.from <= bf[nf - 1].toA;) Ef = bf[nf - 1].fromA, df = bf[nf - 1].fromB, nf--, Ef < Df.from && (Df = ef.lineAt(Ef, Zb.ByPosNoHeight, If, 0, 0));
          df += Df.from - Ef, Ef = Df.from;
          let uf = fe.build(If.setDoc(Lf), ff, df, sf);
          ef = Mb(ef, ef.replace(Ef, af, uf))
        }
        return ef.updateHeight(If, 0)
      }
      static empty() {
        return new gb(0, 0, 0)
      }
      static of (ff) {
        if (1 == ff.length) return ff[0];
        let tf = 0,
          If = ff.length,
          bf = 0,
          ef = 0;
        for (;;)
          if (tf == If)
            if (bf > 2 * ef) {
              let ef = ff[tf - 1];
              ef.break ? ff.splice(--tf, 1, ef.left, null, ef.right) : ff.splice(--tf, 1, ef.left, ef.right), If += 1 + ef.break, bf -= ef.size
            } else {
              if (!(ef > 2 * bf)) break;
              {
                let tf = ff[If];
                tf.break ? ff.splice(If, 1, tf.left, null, tf.right) : ff.splice(If, 1, tf.left, tf.right), If += 2 + tf.break, ef -= tf.size
              }
            }
        else if (bf < ef) {
          let If = ff[tf++];
          If && (bf += If.size)
        } else {
          let tf = ff[--If];
          tf && (ef += tf.size)
        }
        let Lf = 0;
        return null == ff[tf - 1] ? (Lf = 1, tf--) : null == ff[tf] && (Lf = 1, If++), new Fb(ib.of(ff.slice(0, tf)), Lf, ib.of(ff.slice(If)))
      }
    }

    function Mb(ff, tf) {
      return ff == tf ? ff : (ff.constructor != tf.constructor && (mb = !0), tf)
    }
    ib.prototype.size = 1;
    const Wb = Vf.replace({});
    class qb extends ib {
      constructor(ff, tf, If) {
        super(ff, tf), this.deco = If, this.spaceAbove = 0
      }
      mainBlock(ff, tf) {
        return new Gb(tf, this.length, ff + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0)
      }
      blockAt(ff, tf, If, bf) {
        return this.spaceAbove && ff < If + this.spaceAbove ? new Gb(bf, 0, If, this.spaceAbove, Wb) : this.mainBlock(If, bf)
      }
      lineAt(ff, tf, If, bf, ef) {
        let Lf = this.mainBlock(bf, ef);
        return this.spaceAbove ? this.blockAt(0, If, bf, ef).join(Lf) : Lf
      }
      forEachLine(ff, tf, If, bf, ef, Lf) {
        ff <= ef + this.length && tf >= ef && Lf(this.lineAt(0, Zb.ByPos, If, bf, ef))
      }
      setMeasuredHeight(ff) {
        let tf = ff.heights[ff.index++];
        tf < 0 ? (this.spaceAbove = -tf, tf = ff.heights[ff.index++]) : this.spaceAbove = 0, this.setHeight(tf)
      }
      updateHeight(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          If = arguments.length > 3 ? arguments[3] : void 0;
        return If && If.from <= tf && If.more && this.setMeasuredHeight(If), this.outdated = !1, this
      }
      toString() {
        return `block(${this.length})`
      }
    }
    class gb extends qb {
      constructor(ff, tf, If) {
        super(ff, tf, null), this.collapsed = 0, this.widgetHeight = 0, this.breaks = 0, this.spaceAbove = If
      }
      mainBlock(ff, tf) {
        return new Gb(tf, this.length, ff + this.spaceAbove, this.height - this.spaceAbove, this.breaks)
      }
      replace(ff, tf, If) {
        let bf = If[0];
        return 1 == If.length && (bf instanceof gb || bf instanceof pb && 4 & bf.flags) && Math.abs(this.length - bf.length) < 10 ? (bf instanceof pb ? bf = new gb(bf.length, this.height, this.spaceAbove) : bf.height = this.height, this.outdated || (bf.outdated = !1), bf) : ib.of(If)
      }
      updateHeight(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          If = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          bf = arguments.length > 3 ? arguments[3] : void 0;
        return bf && bf.from <= tf && bf.more ? this.setMeasuredHeight(bf) : (If || this.outdated) && (this.spaceAbove = 0, this.setHeight(Math.max(this.widgetHeight, ff.heightForLine(this.length - this.collapsed)) + this.breaks * ff.lineHeight)), this.outdated = !1, this
      }
      toString() {
        return `line(${this.length}${this.collapsed?-this.collapsed:""}${this.widgetHeight?":"+this.widgetHeight:""})`
      }
    }
    class pb extends ib {
      constructor(ff) {
        super(ff, 0)
      }
      heightMetrics(ff, tf) {
        let If, bf = ff.doc.lineAt(tf).number,
          ef = ff.doc.lineAt(tf + this.length).number,
          Lf = ef - bf + 1,
          nf = 0;
        if (ff.lineWrapping) {
          let tf = Math.min(this.height, ff.lineHeight * Lf);
          If = tf / Lf, this.length > Lf + 1 && (nf = (this.height - tf) / (this.length - Lf - 1))
        } else If = this.height / Lf;
        return {
          firstLine: bf,
          lastLine: ef,
          perLine: If,
          perChar: nf
        }
      }
      blockAt(ff, tf, If, bf) {
        let {
          firstLine: ef,
          lastLine: Lf,
          perLine: nf,
          perChar: Ef
        } = this.heightMetrics(tf, bf);
        if (tf.lineWrapping) {
          let ef = bf + (ff < tf.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (ff - If) / this.height)) * this.length)),
            Lf = tf.doc.lineAt(ef),
            af = nf + Lf.length * Ef,
            df = Math.max(If, ff - af / 2);
          return new Gb(Lf.from, Lf.length, df, af, 0)
        } {
          let bf = Math.max(0, Math.min(Lf - ef, Math.floor((ff - If) / nf))),
            {
              from: Ef,
              length: af
            } = tf.doc.line(ef + bf);
          return new Gb(Ef, af, If + nf * bf, nf, 0)
        }
      }
      lineAt(ff, tf, If, bf, ef) {
        if (tf == Zb.ByHeight) return this.blockAt(ff, If, bf, ef);
        if (tf == Zb.ByPosNoHeight) {
          let {
            from: tf,
            to: bf
          } = If.doc.lineAt(ff);
          return new Gb(tf, bf - tf, 0, 0, 0)
        }
        let {
          firstLine: Lf,
          perLine: nf,
          perChar: Ef
        } = this.heightMetrics(If, ef), af = If.doc.lineAt(ff), df = nf + af.length * Ef, sf = af.number - Lf, Df = bf + nf * sf + Ef * (af.from - ef - sf);
        return new Gb(af.from, af.length, Math.max(bf, Math.min(Df, bf + this.height - df)), df, 0)
      }
      forEachLine(ff, tf, If, bf, ef, Lf) {
        ff = Math.max(ff, ef), tf = Math.min(tf, ef + this.length);
        let {
          firstLine: nf,
          perLine: Ef,
          perChar: af
        } = this.heightMetrics(If, ef);
        for (let df = ff, sf = bf; df <= tf;) {
          let tf = If.doc.lineAt(df);
          if (df == ff) {
            let If = tf.number - nf;
            sf += Ef * If + af * (ff - ef - If)
          }
          let bf = Ef + af * tf.length;
          Lf(new Gb(tf.from, tf.length, sf, bf, 0)), sf += bf, df = tf.to + 1
        }
      }
      replace(ff, tf, If) {
        let bf = this.length - tf;
        if (bf > 0) {
          let ff = If[If.length - 1];
          ff instanceof pb ? If[If.length - 1] = new pb(ff.length + bf) : If.push(null, new pb(bf - 1))
        }
        if (ff > 0) {
          let tf = If[0];
          tf instanceof pb ? If[0] = new pb(ff + tf.length) : If.unshift(new pb(ff - 1), null)
        }
        return ib.of(If)
      }
      decomposeLeft(ff, tf) {
        tf.push(new pb(ff - 1), null)
      }
      decomposeRight(ff, tf) {
        tf.push(null, new pb(this.length - ff - 1))
      }
      updateHeight(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          If = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          bf = arguments.length > 3 ? arguments[3] : void 0,
          ef = tf + this.length;
        if (bf && bf.from <= tf + this.length && bf.more) {
          let If = [],
            Lf = Math.max(tf, bf.from),
            nf = -1;
          for (bf.from > tf && If.push(new pb(bf.from - tf - 1).updateHeight(ff, tf)); Lf <= ef && bf.more;) {
            let tf = ff.doc.lineAt(Lf).length;
            If.length && If.push(null);
            let ef = bf.heights[bf.index++],
              Ef = 0;
            ef < 0 && (Ef = -ef, ef = bf.heights[bf.index++]), -1 == nf ? nf = ef : Math.abs(ef - nf) >= xb && (nf = -2);
            let af = new gb(tf, ef, Ef);
            af.outdated = !1, If.push(af), Lf += tf + 1
          }
          Lf <= ef && If.push(null, new pb(ef - Lf).updateHeight(ff, Lf));
          let Ef = ib.of(If);
          return (nf < 0 || Math.abs(Ef.height - this.height) >= xb || Math.abs(nf - this.heightMetrics(ff, tf).perLine) >= xb) && (mb = !0), Mb(this, Ef)
        }
        return (If || this.outdated) && (this.setHeight(ff.heightForGap(tf, tf + this.length)), this.outdated = !1), this
      }
      toString() {
        return `gap(${this.length})`
      }
    }
    class Fb extends ib {
      constructor(ff, tf, If) {
        super(ff.length + tf + If.length, ff.height + If.height, tf | (ff.outdated || If.outdated ? 2 : 0)), this.left = ff, this.right = If, this.size = ff.size + If.size
      }
      get break() {
        return 1 & this.flags
      }
      blockAt(ff, tf, If, bf) {
        let ef = If + this.left.height;
        return ff < ef ? this.left.blockAt(ff, tf, If, bf) : this.right.blockAt(ff, tf, ef, bf + this.left.length + this.break)
      }
      lineAt(ff, tf, If, bf, ef) {
        let Lf = bf + this.left.height,
          nf = ef + this.left.length + this.break,
          Ef = tf == Zb.ByHeight ? ff < Lf : ff < nf,
          af = Ef ? this.left.lineAt(ff, tf, If, bf, ef) : this.right.lineAt(ff, tf, If, Lf, nf);
        if (this.break || (Ef ? af.to < nf : af.from > nf)) return af;
        let df = tf == Zb.ByPosNoHeight ? Zb.ByPosNoHeight : Zb.ByPos;
        return Ef ? af.join(this.right.lineAt(nf, df, If, Lf, nf)) : this.left.lineAt(nf, df, If, bf, ef).join(af)
      }
      forEachLine(ff, tf, If, bf, ef, Lf) {
        let nf = bf + this.left.height,
          Ef = ef + this.left.length + this.break;
        if (this.break) ff < Ef && this.left.forEachLine(ff, tf, If, bf, ef, Lf), tf >= Ef && this.right.forEachLine(ff, tf, If, nf, Ef, Lf);
        else {
          let af = this.lineAt(Ef, Zb.ByPos, If, bf, ef);
          ff < af.from && this.left.forEachLine(ff, af.from - 1, If, bf, ef, Lf), af.to >= ff && af.from <= tf && Lf(af), tf > af.to && this.right.forEachLine(af.to + 1, tf, If, nf, Ef, Lf)
        }
      }
      replace(ff, tf, If) {
        let bf = this.left.length + this.break;
        if (tf < bf) return this.balanced(this.left.replace(ff, tf, If), this.right);
        if (ff > this.left.length) return this.balanced(this.left, this.right.replace(ff - bf, tf - bf, If));
        let ef = [];
        ff > 0 && this.decomposeLeft(ff, ef);
        let Lf = ef.length;
        for (let nf of If) ef.push(nf);
        if (ff > 0 && Hb(ef, Lf - 1), tf < this.length) {
          let ff = ef.length;
          this.decomposeRight(tf, ef), Hb(ef, ff)
        }
        return ib.of(ef)
      }
      decomposeLeft(ff, tf) {
        let If = this.left.length;
        if (ff <= If) return this.left.decomposeLeft(ff, tf);
        tf.push(this.left), this.break && (If++, ff >= If && tf.push(null)), ff > If && this.right.decomposeLeft(ff - If, tf)
      }
      decomposeRight(ff, tf) {
        let If = this.left.length,
          bf = If + this.break;
        if (ff >= bf) return this.right.decomposeRight(ff - bf, tf);
        ff < If && this.left.decomposeRight(ff, tf), this.break && ff < bf && tf.push(null), tf.push(this.right)
      }
      balanced(ff, tf) {
        return ff.size > 2 * tf.size || tf.size > 2 * ff.size ? ib.of(this.break ? [ff, null, tf] : [ff, tf]) : (this.left = Mb(this.left, ff), this.right = Mb(this.right, tf), this.setHeight(ff.height + tf.height), this.outdated = ff.outdated || tf.outdated, this.size = ff.size + tf.size, this.length = ff.length + this.break+tf.length, this)
      }
      updateHeight(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          If = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          bf = arguments.length > 3 ? arguments[3] : void 0,
          {
            left: ef,
            right: Lf
          } = this,
          nf = tf + ef.length + this.break,
          Ef = null;
        return bf && bf.from <= tf + ef.length && bf.more ? Ef = ef = ef.updateHeight(ff, tf, If, bf) : ef.updateHeight(ff, tf, If), bf && bf.from <= nf + Lf.length && bf.more ? Ef = Lf = Lf.updateHeight(ff, nf, If, bf) : Lf.updateHeight(ff, nf, If), Ef ? this.balanced(ef, Lf) : (this.height = this.left.height + this.right.height, this.outdated = !1, this)
      }
      toString() {
        return this.left + (this.break ? " " : "-") + this.right
      }
    }

    function Hb(ff, tf) {
      let If, bf;
      null == ff[tf] && (If = ff[tf - 1]) instanceof pb && (bf = ff[tf + 1]) instanceof pb && ff.splice(tf - 1, 3, new pb(If.length + 1 + bf.length))
    }
    class fe {
      constructor(ff, tf) {
        this.pos = ff, this.oracle = tf, this.nodes = [], this.lineStart = -1, this.lineEnd = -1, this.covering = null, this.writtenTo = ff
      }
      get isCovered() {
        return this.covering && this.nodes[this.nodes.length - 1] == this.covering
      }
      span(ff, tf) {
        if (this.lineStart > -1) {
          let ff = Math.min(tf, this.lineEnd),
            If = this.nodes[this.nodes.length - 1];
          If instanceof gb ? If.length += ff - this.pos : (ff > this.pos || !this.isCovered) && this.nodes.push(new gb(ff - this.pos, -1, 0)), this.writtenTo = ff, tf > ff && (this.nodes.push(null), this.writtenTo++, this.lineStart = -1)
        }
        this.pos = tf
      }
      point(ff, tf, If) {
        if (ff < tf || If.heightRelevant) {
          let bf = If.widget ? If.widget.estimatedHeight : 0,
            ef = If.widget ? If.widget.lineBreaks : 0;
          bf < 0 && (bf = this.oracle.lineHeight);
          let Lf = tf - ff;
          If.block ? this.mbf(new qb(Lf, bf, If)) : (Lf || ef || bf >= 5) && this.addLineDeco(bf, ef, Lf)
        } else tf > ff && this.span(ff, tf);
        this.lineEnd > -1 && this.lineEnd < this.pos && (this.lineEnd = this.oracle.doc.lineAt(this.pos).to)
      }
      enterLine() {
        if (this.lineStart > -1) return;
        let {
          from: ff,
          to: tf
        } = this.oracle.doc.lineAt(this.pos);
        this.lineStart = ff, this.lineEnd = tf, this.writtenTo < ff && ((this.writtenTo < ff - 1 || null == this.nodes[this.nodes.length - 1]) && this.nodes.push(this.blankContent(this.writtenTo, ff - 1)), this.nodes.push(null)), this.pos > ff && this.nodes.push(new gb(this.pos - ff, -1, 0)), this.writtenTo = this.pos
      }
      blankContent(ff, tf) {
        let If = new pb(tf - ff);
        return this.oracle.doc.lineAt(ff).to == tf && (If.flags |= 4), If
      }
      ensureLine() {
        this.enterLine();
        let ff = this.nodes.length ? this.nodes[this.nodes.length - 1] : null;
        if (ff instanceof gb) return ff;
        let tf = new gb(0, -1, 0);
        return this.nodes.push(tf), tf
      }
      mbf(ff) {
        this.enterLine();
        let tf = ff.deco;
        tf && tf.startSide > 0 && !this.isCovered && this.ensureLine(), this.nodes.push(ff), this.writtenTo = this.pos = this.pos + ff.length, tf && tf.endSide > 0 && (this.covering = ff)
      }
      addLineDeco(ff, tf, If) {
        let bf = this.ensureLine();
        bf.length += If, bf.collapsed += If, bf.widgetHeight = Math.max(bf.widgetHeight, ff), bf.breaks += tf, this.writtenTo = this.pos = this.pos + If
      }
      finish(ff) {
        let tf = 0 == this.nodes.length ? null : this.nodes[this.nodes.length - 1];
        !(this.lineStart > -1) || tf instanceof gb || this.isCovered ? (this.writtenTo < this.pos || null == tf) && this.nodes.push(this.blankContent(this.writtenTo, this.pos)) : this.nodes.push(new gb(0, -1, 0));
        let If = ff;
        for (let bf of this.nodes) bf instanceof gb && bf.updateHeight(this.oracle, If), If += bf ? bf.length : 1;
        return this.nodes
      }
      static build(ff, tf, If, ef) {
        let Lf = new fe(If, ff);
        return bf.y.spans(tf, If, ef, Lf, 0), Lf.finish(If)
      }
    }
    class te {
      constructor() {
        this.changes = []
      }
      compareRange() {}
      comparePoint(ff, tf, If, bf) {
        (ff < tf || If && If.heightRelevant || bf && bf.heightRelevant) && mf(ff, tf, this.changes, 5)
      }
    }

    function Ie(ff, tf) {
      let If = ff.getBoundingClientRect(),
        bf = ff.ownerDocument,
        ef = bf.defaultView || window,
        Lf = Math.max(0, If.left),
        nf = Math.min(ef.innerWidth, If.right),
        Ef = Math.max(0, If.top),
        af = Math.min(ef.innerHeight, If.bottom);
      for (let df = ff.parentNode; df && df != bf.body;)
        if (1 == df.nodeType) {
          let tf = df,
            If = window.getComputedStyle(tf);
          if ((tf.scrollHeight > tf.clientHeight || tf.scrollWidth > tf.clientWidth) && "visible" != If.overflow) {
            let If = tf.getBoundingClientRect();
            Lf = Math.max(Lf, If.left), nf = Math.min(nf, If.right), Ef = Math.max(Ef, If.top), af = Math.min(df == ff.parentNode ? ef.innerHeight : af, If.bottom)
          }
          df = "absolute" == If.position || "fixed" == If.position ? tf.offsetParent : tf.parentNode
        } else {
          if (11 != df.nodeType) break;
          df = df.host
        } return {
        left: Lf - If.left,
        right: Math.max(Lf, nf) - If.left,
        top: Ef - (If.top + tf),
        bottom: Math.max(Ef, af) - (If.top + tf)
      }
    }

    function be(ff, tf) {
      let If = ff.getBoundingClientRect();
      return {
        left: 0,
        right: If.right - If.left,
        top: tf,
        bottom: If.bottom - (If.top + tf)
      }
    }
    class ee {
      constructor(ff, tf, If, bf) {
        this.from = ff, this.to = tf, this.size = If, this.displaySize = bf
      }
      static same(ff, tf) {
        if (ff.length != tf.length) return !1;
        for (let If = 0; If < ff.length; If++) {
          let bf = ff[If],
            ef = tf[If];
          if (bf.from != ef.from || bf.to != ef.to || bf.size != ef.size) return !1
        }
        return !0
      }
      draw(ff, tf) {
        return Vf.replace({
          widget: new Le(this.displaySize * (tf ? ff.scaleY : ff.scaleX), tf)
        }).range(this.from, this.to)
      }
    }
    class Le extends Af {
      constructor(ff, tf) {
        super(), this.size = ff, this.vertical = tf
      }
      eq(ff) {
        return ff.size == this.size && ff.vertical == this.vertical
      }
      toDOM() {
        let ff = document.createElement("div");
        return this.vertical ? ff.style.height = this.size + "px" : (ff.style.width = this.size + "px", ff.style.height = "2px", ff.style.display = "inline-block"), ff
      }
      get estimatedHeight() {
        return this.vertical ? this.size : -1
      }
    }
    class ne {
      constructor(ff, tf) {
        this.view = ff, this.state = tf, this.pixelViewport = {
          left: 0,
          right: window.innerWidth,
          top: 0,
          bottom: 0
        }, this.inView = !0, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scaleX = 1, this.scaleY = 1, this.scrollOffset = 0, this.scrolledToBottom = !1, this.scrollAnchorPos = 0, this.scrollAnchorHeight = -1, this.scaler = ce, this.scrollTarget = null, this.printing = !1, this.mustMeasureContent = !0, this.defaultTextDirection = Dt.LTR, this.ybf = [], this.mustEnforceCursorAssoc = !1;
        let If = tf.facet(II).some((ff => "function" != typeof ff && "cm-lineWrapping" == ff.class));
        this.heightOracle = new vb(If), this.stateDeco = se(tf), this.heightMap = ib.empty().applyChanges(this.stateDeco, bf.J.empty, this.heightOracle.setDoc(tf.doc), [new DI(0, 0, 0, tf.doc.length)]);
        for (let bf = 0; bf < 2 && (this.viewport = this.getViewport(0, null), this.updateForViewport()); bf++);
        this.updateViewportLines(), this.lineGaps = this.ensureLineGaps([]), this.lineGapDeco = Vf.set(this.lineGaps.map((ff => ff.draw(this, !1)))), this.scrollParent = ff.scrollDOM, this.computeVisibleRanges()
      }
      updateForViewport() {
        let ff = [this.viewport],
          {
            main: tf
          } = this.state.selection;
        for (let If = 0; If <= 1; If++) {
          let bf = If ? tf.head : tf.anchor;
          if (!ff.some((ff => {
              let {
                from: tf,
                to: If
              } = ff;
              return bf >= tf && bf <= If
            }))) {
            let {
              from: tf,
              to: If
            } = this.lineBlockAt(bf);
            ff.push(new Ee(tf, If))
          }
        }
        return this.viewports = ff.sort(((ff, tf) => ff.from - tf.from)), this.updateScaler()
      }
      updateScaler() {
        let ff = this.scaler;
        return this.scaler = this.heightMap.height <= 7e6 ? ce : new De(this.heightOracle, this.heightMap, this.viewports), ff.eq(this.scaler) ? 0 : 2
      }
      updateViewportLines() {
        this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (ff => {
          this.viewportLines.push(ze(ff, this.scaler))
        }))
      }
      update(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.state = ff.state;
        let If = this.stateDeco;
        this.stateDeco = se(this.state);
        let ef = ff.changedRanges,
          Lf = DI.extendWithRanges(ef, function(ff, tf, If) {
            let ef = new te;
            return bf.y.compare(ff, tf, If, ef, 0), ef.changes
          }(If, this.stateDeco, ff ? ff.changes : bf.ChangeSet.empty(this.state.doc.length))),
          nf = this.heightMap.height,
          Ef = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollOffset);
        hb(), this.heightMap = this.heightMap.applyChanges(this.stateDeco, ff.startState.doc, this.heightOracle.setDoc(this.state.doc), Lf), (this.heightMap.height != nf || mb) && (ff.flags |= 2), Ef ? (this.scrollAnchorPos = ff.changes.mapPos(Ef.from, -1), this.scrollAnchorHeight = Ef.top) : (this.scrollAnchorPos = -1, this.scrollAnchorHeight = nf);
        let af = Lf.length ? this.mapViewport(this.viewport, ff.changes) : this.viewport;
        (tf && (tf.range.head < af.from || tf.range.head > af.to) || !this.viewportIsAppropriate(af)) && (af = this.getViewport(0, tf));
        let df = af.from != this.viewport.from || af.to != this.viewport.to;
        this.viewport = af, ff.flags |= this.updateForViewport(), (df || !ff.changes.empty || 2 & ff.flags) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps, ff.changes))), ff.flags |= this.computeVisibleRanges(ff.changes), tf && (this.scrollTarget = tf), !this.mustEnforceCursorAssoc && (ff.selectionSet || ff.focusChanged) && ff.view.lineWrapping && ff.state.selection.main.empty && ff.state.selection.main.assoc && !ff.state.facet(Zt) && (this.mustEnforceCursorAssoc = !0)
      }
      measure() {
        let {
          view: ff
        } = this, tf = ff.contentDOM, If = window.getComputedStyle(tf), ef = this.heightOracle, Lf = If.whiteSpace;
        this.defaultTextDirection = "rtl" == If.direction ? Dt.RTL : Dt.LTR;
        let nf = this.heightOracle.mustRefreshForWrapping(Lf) || "refresh" === this.mustMeasureContent,
          Ef = tf.getBoundingClientRect(),
          af = nf || this.mustMeasureContent || this.contentDOMHeight != Ef.height;
        this.contentDOMHeight = Ef.height, this.mustMeasureContent = !1;
        let df = 0,
          sf = 0;
        if (Ef.width && Ef.height) {
          let {
            scaleX: ff,
            scaleY: If
          } = Hf(tf, Ef);
          (ff > .005 && Math.abs(this.scaleX - ff) > .005 || If > .005 && Math.abs(this.scaleY - If) > .005) && (this.scaleX = ff, this.scaleY = If, df |= 16, nf = af = !0)
        }
        let Df = (parseInt(If.paddingTop) || 0) * this.scaleY,
          zf = (parseInt(If.paddingBottom) || 0) * this.scaleY;
        this.paddingTop == Df && this.paddingBottom == zf || (this.paddingTop = Df, this.paddingBottom = zf, df |= 18), this.editorWidth != ff.scrollDOM.clientWidth && (ef.lineWrapping && (af = !0), this.editorWidth = ff.scrollDOM.clientWidth, df |= 16);
        let uf = ft(this.view.contentDOM, !1).y;
        uf != this.scrollParent && (this.scrollParent = uf, this.scrollAnchorHeight = -1, this.scrollOffset = 0);
        let Xf = this.getScrollOffset();
        this.scrollOffset != Xf && (this.scrollAnchorHeight = -1, this.scrollOffset = Xf), this.scrolledToBottom = Et(this.scrollParent || ff.win);
        let of = (this.printing ? be : Ie)(tf, this.paddingTop), Cf = of.top - this.pixelViewport.top, wf = of.bottom - this.pixelViewport.bottom;
        this.pixelViewport = of;
        let Uf = this.pixelViewport.bottom > this.pixelViewport.top && this.pixelViewport.right > this.pixelViewport.left;
        if (Uf != this.inView && (this.inView = Uf, Uf && (af = !0)), !this.inView && !this.scrollTarget && ! function(ff) {
            let tf = ff.getBoundingClientRect(),
              If = ff.ownerDocument.defaultView || window;
            return tf.left < If.innerWidth && tf.right > 0 && tf.top < If.innerHeight && tf.bottom > 0
          }(ff.dom)) return 0;
        let Jf = Ef.width;
        if (this.contentDOMWidth == Jf && this.editorHeight == ff.scrollDOM.clientHeight || (this.contentDOMWidth = Ef.width, this.editorHeight = ff.scrollDOM.clientHeight, df |= 16), af) {
          let tf = ff.docView.measureVisibleLineHeights(this.viewport);
          if (ef.mustRefreshForHeights(tf) && (nf = !0), nf || ef.lineWrapping && Math.abs(Jf - this.contentDOMWidth) > ef.charWidth) {
            let {
              lineHeight: If,
              charWidth: bf,
              textHeight: Ef
            } = ff.docView.measureTextSize();
            nf = If > 0 && ef.refresh(Lf, If, bf, Ef, Math.max(5, Jf / bf), tf), nf && (ff.docView.minWidth = 0, df |= 16)
          }
          Cf > 0 && wf > 0 ? sf = Math.max(Cf, wf) : Cf < 0 && wf < 0 && (sf = Math.min(Cf, wf)), hb();
          for (let If of this.viewports) {
            let Lf = If.from == this.viewport.from ? tf : ff.docView.measureVisibleLineHeights(If);
            this.heightMap = (nf ? ib.empty().applyChanges(this.stateDeco, bf.J.empty, this.heightOracle, [new DI(0, 0, 0, ff.state.doc.length)]) : this.heightMap).updateHeight(ef, 0, nf, new Nb(If.from, Lf))
          }
          mb && (df |= 2)
        }
        let rf = !this.viewportIsAppropriate(this.viewport, sf) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
        return rf && (2 & df && (df |= this.updateScaler()), this.viewport = this.getViewport(sf, this.scrollTarget), df |= this.updateForViewport()), (2 & df || rf) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(nf ? [] : this.lineGaps, ff)), df |= this.computeVisibleRanges(), this.mustEnforceCursorAssoc && (this.mustEnforceCursorAssoc = !1, ff.docView.enforceCursorAssoc()), df
      }
      get visibleTop() {
        return this.scaler.fromDOM(this.pixelViewport.top)
      }
      get visibleBottom() {
        return this.scaler.fromDOM(this.pixelViewport.bottom)
      }
      getViewport(ff, tf) {
        let If = .5 - Math.max(-.5, Math.min(.5, ff / 1e3 / 2)),
          bf = this.heightMap,
          ef = this.heightOracle,
          {
            visibleTop: Lf,
            visibleBottom: nf
          } = this,
          Ef = new Ee(bf.lineAt(Lf - 1e3 * If, Zb.ByHeight, ef, 0, 0).from, bf.lineAt(nf + 1e3 * (1 - If), Zb.ByHeight, ef, 0, 0).to);
        if (tf) {
          let {
            head: ff
          } = tf.range;
          if (ff < Ef.from || ff > Ef.to) {
            let If, Lf = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top),
              nf = bf.lineAt(ff, Zb.ByPos, ef, 0, 0);
            If = "center" == tf.y ? (nf.top + nf.bottom) / 2 - Lf / 2 : "start" == tf.y || "nearest" == tf.y && ff < Ef.from ? nf.top : nf.bottom - Lf, Ef = new Ee(bf.lineAt(If - 500, Zb.ByHeight, ef, 0, 0).from, bf.lineAt(If + Lf + 500, Zb.ByHeight, ef, 0, 0).to)
          }
        }
        return Ef
      }
      mapViewport(ff, tf) {
        let If = tf.mapPos(ff.from, -1),
          bf = tf.mapPos(ff.to, 1);
        return new Ee(this.heightMap.lineAt(If, Zb.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(bf, Zb.ByPos, this.heightOracle, 0, 0).to)
      }
      viewportIsAppropriate(ff) {
        let {
          from: tf,
          to: If
        } = ff, bf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!this.inView) return !0;
        let {
          top: ef
        } = this.heightMap.lineAt(tf, Zb.ByPos, this.heightOracle, 0, 0), {
          bottom: Lf
        } = this.heightMap.lineAt(If, Zb.ByPos, this.heightOracle, 0, 0), {
          visibleTop: nf,
          visibleBottom: Ef
        } = this;
        return (0 == tf || ef <= nf - Math.max(10, Math.min(-bf, 250))) && (If == this.state.doc.length || Lf >= Ef + Math.max(10, Math.min(bf, 250))) && ef > nf - 2e3 && Lf < Ef + 2e3
      }
      mapLineGaps(ff, tf) {
        if (!ff.length || tf.empty) return ff;
        let If = [];
        for (let bf of ff) tf.touchesRange(bf.from, bf.to) || If.push(new ee(tf.mapPos(bf.from), tf.mapPos(bf.to), bf.size, bf.displaySize));
        return If
      }
      ensureLineGaps(ff, tf) {
        let If = this.heightOracle.lineWrapping,
          ef = If ? 1e4 : 2e3,
          Lf = ef >> 1,
          nf = ef << 1;
        if (this.defaultTextDirection != Dt.LTR && !If) return [];
        let Ef = [],
          af = (ef, nf, df, sf) => {
            if (nf - ef < Lf) return;
            let Df = this.state.selection.main,
              zf = [Df.from];
            Df.empty || zf.push(Df.to);
            for (let ff of zf)
              if (ff > ef && ff < nf) return af(ef, ff - 10, df, sf), void af(ff + 10, nf, df, sf);
            let uf = function(ff, tf) {
              for (let If of ff)
                if (tf(If)) return If;
              return
            }(ff, (ff => ff.from >= df.from && ff.to <= df.to && Math.abs(ff.from - ef) < Lf && Math.abs(ff.to - nf) < Lf && !zf.some((tf => ff.from < tf && ff.to > tf))));
            if (!uf) {
              if (nf < df.to && tf && If && tf.ybf.some((ff => ff.from <= nf && ff.to >= nf))) {
                let ff = tf.moveToLineBoundary(bf.k.cursor(nf), !1, !0).head;
                ff > ef && (nf = ff)
              }
              let ff = this.gapSize(df, ef, nf, sf);
              uf = new ee(ef, nf, ff, If || ff < 2e6 ? ff : 2e6)
            }
            Ef.push(uf)
          },
          df = tf => {
            if (tf.length < nf || tf.type != Sf.Text) return;
            let Lf = function(ff, tf, If) {
              let ef = [],
                Lf = ff,
                nf = 0;
              bf.y.spans(If, ff, tf, {
                span() {},
                point(ff, tf) {
                  ff > Lf && (ef.push({
                    from: Lf,
                    to: ff
                  }), nf += ff - Lf), Lf = tf
                }
              }, 20), Lf < tf && (ef.push({
                from: Lf,
                to: tf
              }), nf += tf - Lf);
              return {
                total: nf,
                zD: ef
              }
            }(tf.from, tf.to, this.stateDeco);
            if (Lf.total < nf) return;
            let Ef, df, sf = this.scrollTarget ? this.scrollTarget.range.head : null;
            if (If) {
              let ff, If, bf = ef / this.heightOracle.lineLength * this.heightOracle.lineHeight;
              if (null != sf) {
                let ef = de(Lf, sf),
                  nf = ((this.visibleBottom - this.visibleTop) / 2 + bf) / tf.height;
                ff = ef - nf, If = ef + nf
              } else ff = (this.visibleTop - tf.top - bf) / tf.height, If = (this.visibleBottom - tf.top + bf) / tf.height;
              Ef = ae(Lf, ff), df = ae(Lf, If)
            } else {
              let If = Lf.total * this.heightOracle.charWidth,
                bf = ef * this.heightOracle.charWidth,
                nf = 0;
              if (If > 2e6)
                for (let ef of ff) ef.from >= tf.from && ef.from < tf.to && ef.size != ef.displaySize && ef.from * this.heightOracle.charWidth + nf < this.pixelViewport.left && (nf = ef.size - ef.displaySize);
              let af, Df, zf = this.pixelViewport.left + nf,
                uf = this.pixelViewport.right + nf;
              if (null != sf) {
                let ff = de(Lf, sf),
                  tf = ((uf - zf) / 2 + bf) / If;
                af = ff - tf, Df = ff + tf
              } else af = (zf - bf) / If, Df = (uf + bf) / If;
              Ef = ae(Lf, af), df = ae(Lf, Df)
            }
            Ef > tf.from && af(tf.from, Ef, tf, Lf), df < tf.to && af(df, tf.to, tf, Lf)
          };
        for (let bf of this.viewportLines) Array.isArray(bf.type) ? bf.type.forEach(df) : df(bf);
        return Ef
      }
      gapSize(ff, tf, If, bf) {
        let ef = de(bf, If) - de(bf, tf);
        return this.heightOracle.lineWrapping ? ff.height * ef : bf.total * this.heightOracle.charWidth * ef
      }
      updateLineGaps(ff) {
        ee.same(ff, this.lineGaps) || (this.lineGaps = ff, this.lineGapDeco = Vf.set(ff.map((ff => ff.draw(this, this.heightOracle.lineWrapping)))))
      }
      computeVisibleRanges(ff) {
        let tf = this.stateDeco;
        this.lineGaps.length && (tf = tf.concat(this.lineGapDeco));
        let If = [];
        bf.y.spans(tf, this.viewport.from, this.viewport.to, {
          span(ff, tf) {
            If.push({
              from: ff,
              to: tf
            })
          },
          point() {}
        }, 20);
        let ef = 0;
        if (If.length != this.ybf.length) ef = 12;
        else
          for (let bf = 0; bf < If.length && !(8 & ef); bf++) {
            let tf = this.ybf[bf],
              Lf = If[bf];
            tf.from == Lf.from && tf.to == Lf.to || (ef |= 4, ff && ff.mapPos(tf.from, -1) == Lf.from && ff.mapPos(tf.to, 1) == Lf.to || (ef |= 8))
          }
        return this.ybf = If, ef
      }
      lineBlockAt(ff) {
        return ff >= this.viewport.from && ff <= this.viewport.to && this.viewportLines.find((tf => tf.from <= ff && tf.to >= ff)) || ze(this.heightMap.lineAt(ff, Zb.ByPos, this.heightOracle, 0, 0), this.scaler)
      }
      lineBlockAtHeight(ff) {
        return ff >= this.viewportLines[0].top && ff <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((tf => tf.top <= ff && tf.bottom >= ff)) || ze(this.heightMap.lineAt(this.scaler.fromDOM(ff), Zb.ByHeight, this.heightOracle, 0, 0), this.scaler)
      }
      getScrollOffset() {
        return (this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top) * this.scaleY
      }
      scrollAnchorAt(ff) {
        let tf = this.lineBlockAtHeight(ff + 8);
        return tf.from >= this.viewport.from || this.viewportLines[0].top - ff > 200 ? tf : this.viewportLines[0]
      }
      elementAtHeight(ff) {
        return ze(this.heightMap.blockAt(this.scaler.fromDOM(ff), this.heightOracle, 0, 0), this.scaler)
      }
      get docHeight() {
        return this.scaler.toDOM(this.heightMap.height)
      }
      get contentHeight() {
        return this.docHeight + this.paddingTop + this.paddingBottom
      }
    }
    class Ee {
      constructor(ff, tf) {
        this.from = ff, this.to = tf
      }
    }

    function ae(ff, tf) {
      let {
        total: If,
        zD: bf
      } = ff;
      if (tf <= 0) return bf[0].from;
      if (tf >= 1) return bf[bf.length - 1].to;
      let ef = Math.floor(If * tf);
      for (let Lf = 0;; Lf++) {
        let {
          from: ff,
          to: tf
        } = bf[Lf], If = tf - ff;
        if (ef <= If) return ff + ef;
        ef -= If
      }
    }

    function de(ff, tf) {
      let If = 0;
      for (let {
          from: bf,
          to: ef
        }
        of ff.zD) {
        if (tf <= ef) {
          If += tf - bf;
          break
        }
        If += ef - bf
      }
      return If / ff.total
    }
    const ce = {
      toDOM: ff => ff,
      fromDOM: ff => ff,
      scale: 1,
      eq(ff) {
        return ff == this
      }
    };

    function se(ff) {
      let tf = ff.facet(bI).filter((ff => "function" != typeof ff)),
        If = ff.facet(LI).filter((ff => "function" != typeof ff));
      return If.length && tf.push(bf.y.join(If)), tf
    }
    class De {
      constructor(ff, tf, If) {
        let bf = 0,
          ef = 0,
          Lf = 0;
        this.viewports = If.map((If => {
          let {
            from: ef,
            to: Lf
          } = If, nf = tf.lineAt(ef, Zb.ByPos, ff, 0, 0).top, Ef = tf.lineAt(Lf, Zb.ByPos, ff, 0, 0).bottom;
          return bf += Ef - nf, {
            from: ef,
            to: Lf,
            top: nf,
            bottom: Ef,
            domTop: 0,
            domBottom: 0
          }
        })), this.scale = (7e6 - bf) / (tf.height - bf);
        for (let nf of this.viewports) nf.domTop = Lf + (nf.top - ef) * this.scale, Lf = nf.domBottom = nf.domTop + (nf.bottom - nf.top), ef = nf.bottom
      }
      toDOM(ff) {
        for (let tf = 0, If = 0, bf = 0;; tf++) {
          let ef = tf < this.viewports.length ? this.viewports[tf] : null;
          if (!ef || ff < ef.top) return bf + (ff - If) * this.scale;
          if (ff <= ef.bottom) return ef.domTop + (ff - ef.top);
          If = ef.bottom, bf = ef.domBottom
        }
      }
      fromDOM(ff) {
        for (let tf = 0, If = 0, bf = 0;; tf++) {
          let ef = tf < this.viewports.length ? this.viewports[tf] : null;
          if (!ef || ff < ef.domTop) return If + (ff - bf) / this.scale;
          if (ff <= ef.domBottom) return ef.top + (ff - ef.domTop);
          If = ef.bottom, bf = ef.domBottom
        }
      }
      eq(ff) {
        return ff instanceof De && (this.scale == ff.scale && this.viewports.length == ff.viewports.length && this.viewports.every(((tf, If) => tf.from == ff.viewports[If].from && tf.to == ff.viewports[If].to)))
      }
    }

    function ze(ff, tf) {
      if (1 == tf.scale) return ff;
      let If = tf.toDOM(ff.top),
        bf = tf.toDOM(ff.bottom);
      return new Gb(ff.from, ff.length, If, bf - If, Array.isArray(ff._content) ? ff._content.map((ff => ze(ff, tf))) : ff._content)
    }
    const ue = bf.p.define({
        combine: ff => ff.join(" ")
      }),
      Xe = bf.p.define({
        combine: ff => ff.indexOf(!0) > -1
      }),
      oe = ef.b.newName(),
      Ce = ef.b.newName(),
      we = ef.b.newName(),
      Ue = {
        "&light": "." + Ce,
        "&dark": "." + we
      };

    function Je(ff, tf, If) {
      return new ef.b(tf, {
        finish: tf => /&/.test(tf) ? tf.replace(/&\w*/, (tf => {
          if ("&" == tf) return ff;
          if (!If || !If[tf]) throw new RangeError(`Unsupported selector: ${tf}`);
          return If[tf]
        })) : ff + " " + tf
      })
    }
    const re = Je("." + oe, {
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
      }, Ue),
      Te = {
        childList: !0,
        characterData: !0,
        subtree: !0,
        attributes: !0,
        characterDataOldValue: !0
      },
      Oe = kf.ie && kf.ie_version <= 11;
    class ke {
      constructor(ff) {
        this.view = ff, this.active = !1, this.editContext = null, this.selectionRange = new tt, this.selectionChanged = !1, this.delayedFlush = -1, this.resizeTimeout = -1, this.queue = [], this.delayedAndroidKey = null, this.flushingAndroidKey = -1, this.lastChange = 0, this.scrollTargets = [], this.intersection = null, this.resizeScroll = null, this.intersecting = !1, this.gapIntersection = null, this.gaps = [], this.printQuery = null, this.parentCheck = -1, this.dom = ff.contentDOM, this.observer = new MutationObserver((tf => {
          for (let ff of tf) this.queue.push(ff);
          (kf.ie && kf.ie_version <= 11 || kf.ios && ff.composing) && tf.some((ff => "childList" == ff.type && ff.removedNodes.length || "characterData" == ff.type && ff.oldValue.length > ff.target.nodeValue.length)) ? this.flushSoon() : this.flush()
        })), !window.EditContext || !kf.android || !1 === ff.constructor.EDIT_CONTEXT || kf.chrome && kf.chrome_version < 126 || (this.editContext = new Be(ff), ff.state.facet(gt) && (ff.contentDOM.editContext = this.editContext.editContext)), Oe && (this.onCharData = ff => {
          this.queue.push({
            target: ff.target,
            type: "characterData",
            oldValue: ff.prevValue
          }), this.flushSoon()
        }), this.onSelectionChange = this.onSelectionChange.bind(this), this.Iw = this.Iw.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), window.matchMedia && (this.printQuery = window.matchMedia("print")), "function" == typeof ResizeObserver && (this.resizeScroll = new ResizeObserver((() => {
          var ff;
          (null === (ff = this.view.docView) || void 0 === ff ? void 0 : ff.lastUpdate) < Date.now() - 75 && this.Iw()
        })), this.resizeScroll.observe(ff.scrollDOM)), this.addWindowListeners(this.win = ff.win), this.start(), "function" == typeof IntersectionObserver && (this.intersection = new IntersectionObserver((ff => {
          this.parentCheck < 0 && (this.parentCheck = setTimeout(this.listenForScroll.bind(this), 1e3)), ff.length > 0 && ff[ff.length - 1].intersectionRatio > 0 != this.intersecting && (this.intersecting = !this.intersecting, this.intersecting != this.view.inView && this.onScrollChanged(document.createEvent("Event")))
        }), {
          threshold: [0, .001]
        }), this.intersection.observe(this.dom), this.gapIntersection = new IntersectionObserver((ff => {
          ff.length > 0 && ff[ff.length - 1].intersectionRatio > 0 && this.onScrollChanged(document.createEvent("Event"))
        }), {})), this.listenForScroll(), this.readSelectionRange()
      }
      onScrollChanged(ff) {
        this.view.inputState.runHandlers("scroll", ff), this.intersecting && this.view.measure()
      }
      onScroll(ff) {
        this.intersecting && this.flush(!1), this.editContext && this.view.requestMeasure(this.editContext.measureReq), this.onScrollChanged(ff)
      }
      Iw() {
        this.resizeTimeout < 0 && (this.resizeTimeout = setTimeout((() => {
          this.resizeTimeout = -1, this.view.requestMeasure()
        }), 50))
      }
      onPrint(ff) {
        ("change" != ff.type && ff.type || ff.matches) && (this.view.viewState.printing = !0, this.view.measure(), setTimeout((() => {
          this.view.viewState.printing = !1, this.view.requestMeasure()
        }), 500))
      }
      updateGaps(ff) {
        if (this.gapIntersection && (ff.length != this.gaps.length || this.gaps.some(((tf, If) => tf != ff[If])))) {
          this.gapIntersection.disconnect();
          for (let tf of ff) this.gapIntersection.observe(tf);
          this.gaps = ff
        }
      }
      onSelectionChange(ff) {
        let tf = this.selectionChanged;
        if (!this.readSelectionRange() || this.delayedAndroidKey) return;
        let {
          view: If
        } = this, bf = this.selectionRange;
        if (If.state.facet(gt) ? If.root.activeElement != this.dom : !Gf(this.dom, bf)) return;
        let ef = bf.anchorNode && If.docView.tile.nearest(bf.anchorNode);
        ef && ef.isWidget() && ef.widget.ignoreEvent(ff) ? tf || (this.selectionChanged = !1) : (kf.ie && kf.ie_version <= 11 || kf.android && kf.chrome) && !If.state.selection.main.empty && bf.focusNode && xf(bf.focusNode, bf.focusOffset, bf.anchorNode, bf.anchorOffset) ? this.flushSoon() : this.flush(!1)
      }
      readSelectionRange() {
        let {
          view: ff
        } = this, tf = vf(ff.root);
        if (!tf) return !1;
        let If = kf.safari && 11 == ff.root.nodeType && ff.root.activeElement == this.dom && function(ff, tf) {
          if (tf.getComposedRanges) {
            let If = tf.getComposedRanges(ff.root)[0];
            if (If) return le(ff, If)
          }
          let If = null;

          function bf(ff) {
            ff.preventDefault(), ff.stopImmediatePropagation(), If = ff.getTargetRanges()[0]
          }
          return ff.contentDOM.addEventListener("beforeinput", bf, !0), ff.dom.ownerDocument.execCommand("indent"), ff.contentDOM.removeEventListener("beforeinput", bf, !0), If ? le(ff, If) : null
        }(this.view, tf) || tf;
        if (!If || this.selectionRange.eq(If)) return !1;
        let bf = Gf(this.dom, If);
        return bf && !this.selectionChanged && ff.inputState.lastFocusTime > Date.now() - 200 && ff.inputState.lastTouchTime < Date.now() - 300 && function(ff, tf) {
          let If = tf.focusNode,
            bf = tf.focusOffset;
          if (!If || tf.anchorNode != If || tf.anchorOffset != bf) return !1;
          for (bf = Math.min(bf, gf(If));;)
            if (bf) {
              if (1 != If.nodeType) return !1;
              let ff = If.childNodes[bf - 1];
              "false" == ff.contentEditable ? bf-- : (If = ff, bf = gf(If))
            } else {
              if (If == ff) return !0;
              bf = Mf(If), If = If.parentNode
            }
        }(this.dom, If) ? (this.view.inputState.lastFocusTime = 0, ff.docView.updateSelection(), !1) : (this.selectionRange.setRange(If), bf && (this.selectionChanged = !0), !0)
      }
      setSelectionRange(ff, tf) {
        this.selectionRange.set(ff.node, ff.offset, tf.node, tf.offset), this.selectionChanged = !1
      }
      clearSelectionRange() {
        this.selectionRange.set(null, 0, null, 0)
      }
      listenForScroll() {
        this.parentCheck = -1;
        let ff = 0,
          tf = null;
        for (let If = this.dom; If;)
          if (1 == If.nodeType) !tf && ff < this.scrollTargets.length && this.scrollTargets[ff] == If ? ff++ : tf || (tf = this.scrollTargets.slice(0, ff)), tf && tf.push(If), If = If.assignedSlot || If.parentNode;
          else {
            if (11 != If.nodeType) break;
            If = If.host
          } if (ff < this.scrollTargets.length && !tf && (tf = this.scrollTargets.slice(0, ff)), tf) {
          for (let ff of this.scrollTargets) ff.removeEventListener("scroll", this.onScroll);
          for (let ff of this.scrollTargets = tf) ff.addEventListener("scroll", this.onScroll)
        }
      }
      ignore(ff) {
        if (!this.active) return ff();
        try {
          return this.stop(), ff()
        } finally {
          this.start(), this.clear()
        }
      }
      start() {
        this.active || (this.observer.observe(this.dom, Te), Oe && this.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.active = !0)
      }
      stop() {
        this.active && (this.active = !1, this.observer.disconnect(), Oe && this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData))
      }
      clear() {
        this.processRecords(), this.queue.length = 0, this.selectionChanged = !1
      }
      delayAndroidKey(ff, tf) {
        var If;
        if (!this.delayedAndroidKey) {
          let ff = () => {
            let ff = this.delayedAndroidKey;
            if (ff) {
              this.clearDelayedAndroidKey(), this.view.inputState.lastKeyCode = ff.keyCode, this.view.inputState.lastKeyTime = Date.now(), !this.flush() && ff.force && nt(this.dom, ff.key, ff.keyCode)
            }
          };
          this.flushingAndroidKey = this.view.win.requestAnimationFrame(ff)
        }
        this.delayedAndroidKey && "Enter" != ff || (this.delayedAndroidKey = {
          key: ff,
          keyCode: tf,
          force: this.lastChange < Date.now() - 50 || !!(null === (If = this.delayedAndroidKey) || void 0 === If ? void 0 : If.force)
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
        for (let ff of this.observer.takeRecords()) this.queue.push(ff);
        return this.queue
      }
      processRecords() {
        let ff = this.pendingRecords();
        ff.length && (this.queue = []);
        let tf = -1,
          If = -1,
          bf = !1;
        for (let ef of ff) {
          let ff = this.readMutation(ef);
          ff && (ff.typeOver && (bf = !0), -1 == tf ? ({
            from: tf,
            to: If
          } = ff) : (tf = Math.min(ff.from, tf), If = Math.max(ff.to, If)))
        }
        return {
          from: tf,
          to: If,
          typeOver: bf
        }
      }
      readChange() {
        let {
          from: ff,
          to: tf,
          typeOver: If
        } = this.processRecords(), bf = this.selectionChanged && Gf(this.dom, this.selectionRange);
        if (ff < 0 && !bf) return null;
        ff > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1;
        let ef = new Lb(this.view, ff, tf, If);
        return this.view.docView.domChanged = {
          newSel: ef.newSel ? ef.newSel.main : null
        }, ef
      }
      flush() {
        let ff = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.delayedFlush >= 0 || this.delayedAndroidKey) return !1;
        ff && this.readSelectionRange();
        let tf = this.readChange();
        if (!tf) return this.view.requestMeasure(), !1;
        let If = this.view.state,
          bf = Eb(this.view, tf);
        return this.view.state == If && (tf.domChanged || tf.newSel && !cb(this.view.state.selection, tf.newSel.main)) && this.view.update([]), bf
      }
      readMutation(ff) {
        let tf = this.view.docView.tile.nearest(ff.target);
        if (!tf || tf.isWidget()) return null;
        if (tf.markDirty("attributes" == ff.type), "childList" == ff.type) {
          let If = Ke(tf, ff.previousSibling || ff.target.previousSibling, -1),
            bf = Ke(tf, ff.nextSibling || ff.target.nextSibling, 1);
          return {
            from: If ? tf.posAfter(If) : tf.posAtStart,
            to: bf ? tf.posBefore(bf) : tf.posAtEnd,
            typeOver: !1
          }
        }
        return "characterData" == ff.type ? {
          from: tf.posAtStart,
          to: tf.posAtEnd,
          typeOver: ff.target.nodeValue == ff.oldValue
        } : null
      }
      setWindow(ff) {
        ff != this.win && (this.removeWindowListeners(this.win), this.win = ff, this.addWindowListeners(this.win))
      }
      addWindowListeners(ff) {
        ff.addEventListener("resize", this.Iw), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : ff.addEventListener("beforeprint", this.onPrint), ff.addEventListener("scroll", this.onScroll), ff.document.addEventListener("selectionchange", this.onSelectionChange)
      }
      removeWindowListeners(ff) {
        ff.removeEventListener("scroll", this.onScroll), ff.removeEventListener("resize", this.Iw), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : ff.removeEventListener("beforeprint", this.onPrint), ff.document.removeEventListener("selectionchange", this.onSelectionChange)
      }
      update(ff) {
        this.editContext && (this.editContext.update(ff), ff.startState.facet(gt) != ff.state.facet(gt) && (ff.view.contentDOM.editContext = ff.state.facet(gt) ? this.editContext.editContext : null))
      }
      destroy() {
        var ff, tf, If;
        this.stop(), null === (ff = this.intersection) || void 0 === ff || ff.disconnect(), null === (tf = this.gapIntersection) || void 0 === tf || tf.disconnect(), null === (If = this.resizeScroll) || void 0 === If || If.disconnect();
        for (let bf of this.scrollTargets) bf.removeEventListener("scroll", this.onScroll);
        this.removeWindowListeners(this.win), clearTimeout(this.parentCheck), clearTimeout(this.resizeTimeout), this.win.cancelAnimationFrame(this.delayedFlush), this.win.cancelAnimationFrame(this.flushingAndroidKey), this.editContext && (this.view.contentDOM.editContext = null, this.editContext.destroy())
      }
    }

    function Ke(ff, tf, If) {
      for (; tf;) {
        let bf = XI.get(tf);
        if (bf && bf.parent == ff) return bf;
        let ef = tf.parentNode;
        tf = ef != ff.dom ? ef : If > 0 ? tf.nextSibling : tf.previousSibling
      }
      return null
    }

    function le(ff, tf) {
      let If = tf.startContainer,
        bf = tf.startOffset,
        ef = tf.endContainer,
        Lf = tf.endOffset,
        nf = ff.docView.domAtPos(ff.state.selection.main.anchor, 1);
      return xf(nf.node, nf.offset, ef, Lf) && ([If, bf, ef, Lf] = [ef, Lf, If, bf]), {
        anchorNode: If,
        anchorOffset: bf,
        focusNode: ef,
        focusOffset: Lf
      }
    }
    class Be {
      constructor(ff) {
        this.from = 0, this.to = 0, this.pendingContextChange = null, this.handlers = Object.create(null), this.composing = null, this.resetRange(ff.state);
        let tf = this.editContext = new window.EditContext({
          text: ff.state.doc.sliceString(this.from, this.to),
          selectionStart: this.toContextPos(Math.max(this.from, Math.min(this.to, ff.state.selection.main.anchor))),
          selectionEnd: this.toContextPos(ff.state.selection.main.head)
        });
        this.handlers.textupdate = If => {
          let ef = ff.state.selection.main,
            {
              anchor: Lf,
              head: nf
            } = ef,
            Ef = this.toEditorPos(If.updateRangeStart),
            af = this.toEditorPos(If.updateRangeEnd);
          ff.inputState.composing >= 0 && !this.composing && (this.composing = {
            contextBase: If.updateRangeStart,
            editorBase: Ef,
            drifted: !1
          });
          let df = af - Ef > If.text.length;
          Ef == this.from && Lf < this.from ? Ef = Lf : af == this.to && Lf > this.to && (af = Lf);
          let sf = db(ff.state.sliceDoc(Ef, af), If.text, (df ? ef.from : ef.to) - Ef, df ? "end" : null);
          if (!sf) {
            let tf = bf.k.single(this.toEditorPos(If.selectionStart), this.toEditorPos(If.selectionEnd));
            return void(cb(tf, ef) || ff.dispatch({
              selection: tf,
              userEvent: "select"
            }))
          }
          let Df = {
            from: sf.from + Ef,
            to: sf.toA + Ef,
            insert: bf.J.of(If.text.slice(sf.from, sf.toB).split("\n"))
          };
          if ((kf.mac || kf.android) && Df.from == nf - 1 && /^\. ?$/.test(If.text) && "off" == ff.contentDOM.getAttribute("autocorrect") && (Df = {
              from: Ef,
              to: af,
              insert: bf.J.of([If.text.replace(".", " ")])
            }), this.pendingContextChange = Df, !ff.state.readOnly) {
            let tf = this.to - this.from + (Df.to - Df.from + Df.insert.length);
            ab(ff, Df, bf.k.single(this.toEditorPos(If.selectionStart, tf), this.toEditorPos(If.selectionEnd, tf)))
          }
          this.pendingContextChange && (this.revertPending(ff.state), this.setSelection(ff.state)), Df.from < Df.to && !Df.insert.length && ff.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(tf.text.slice(Math.max(0, If.updateRangeStart - 1), Math.min(tf.text.length, If.updateRangeStart + 1))) && this.handlers.compositionend(If)
        }, this.handlers.characterboundsupdate = If => {
          let bf = [],
            ef = null;
          for (let tf = this.toEditorPos(If.rangeStart), Lf = this.toEditorPos(If.rangeEnd); tf < Lf; tf++) {
            let If = ff.coordsForChar(tf);
            ef = If && new DOMRect(If.left, If.top, If.right - If.left, If.bottom - If.top) || ef || new DOMRect, bf.push(ef)
          }
          tf.updateCharacterBounds(If.rangeStart, bf)
        }, this.handlers.textformatupdate = tf => {
          let If = [];
          for (let ff of tf.getTextFormats()) {
            let tf = ff.underlineStyle,
              bf = ff.underlineThickness;
            if (!/none/i.test(tf) && !/none/i.test(bf)) {
              let ef = this.toEditorPos(ff.rangeStart),
                Lf = this.toEditorPos(ff.rangeEnd);
              if (ef < Lf) {
                let ff = `text-decoration: underline ${/^[a-z]/.test(tf)?tf+" ":"Dashed"==tf?"dashed ":"Squiggle"==tf?"wavy ":""}${/thin/i.test(bf)?1:2}px`;
                If.push(Vf.mark({
                  attributes: {
                    style: ff
                  }
                }).range(ef, Lf))
              }
            }
          }
          ff.dispatch({
            effects: Wt.of(Vf.set(If))
          })
        }, this.handlers.compositionstart = () => {
          ff.inputState.composing < 0 && (ff.inputState.composing = 0, ff.inputState.compositionFirstChange = !0)
        }, this.handlers.compositionend = () => {
          if (ff.inputState.composing = -1, ff.inputState.compositionFirstChange = null, this.composing) {
            let {
              drifted: tf
            } = this.composing;
            this.composing = null, tf && this.reset(ff.state)
          }
        };
        for (let If in this.handlers) tf.addEventListener(If, this.handlers[If]);
        this.measureReq = {
          read: ff => {
            this.editContext.updateControlBounds(ff.contentDOM.getBoundingClientRect());
            let tf = vf(ff.root);
            tf && tf.rangeCount && this.editContext.updateSelectionBounds(tf.getRangeAt(0).getBoundingClientRect())
          }
        }
      }
      applyEdits(ff) {
        let tf = 0,
          If = !1,
          bf = this.pendingContextChange;
        return ff.changes.iterChanges(((ef, Lf, nf, Ef, af) => {
          if (If) return;
          let df = af.length - (Lf - ef);
          if (bf && Lf >= bf.to) {
            if (bf.from == ef && bf.to == Lf && bf.insert.eq(af)) return bf = this.pendingContextChange = null, tf += df, void(this.to += df);
            bf = null, this.revertPending(ff.state)
          }
          if (ef += tf, (Lf += tf) <= this.from) this.from += df, this.to += df;
          else if (ef < this.to) {
            if (ef < this.from || Lf > this.to || this.to - this.from + af.length > 3e4) return void(If = !0);
            this.editContext.updateText(this.toContextPos(ef), this.toContextPos(Lf), af.toString()), this.to += df
          }
          tf += df
        })), bf && !If && this.revertPending(ff.state), !If
      }
      update(ff) {
        let tf = this.pendingContextChange,
          If = ff.startState.selection.main;
        this.composing && (this.composing.drifted || !ff.changes.touchesRange(If.from, If.to) && ff.transactions.some((ff => !ff.isUserEvent("input.type") && ff.changes.touchesRange(this.from, this.to)))) ? (this.composing.drifted = !0, this.composing.editorBase = ff.changes.mapPos(this.composing.editorBase)) : this.applyEdits(ff) && this.rangeIsValid(ff.state) ? (ff.docChanged || ff.selectionSet || tf) && this.setSelection(ff.state) : (this.pendingContextChange = null, this.reset(ff.state)), (ff.geometryChanged || ff.docChanged || ff.selectionSet) && ff.view.requestMeasure(this.measureReq)
      }
      resetRange(ff) {
        let {
          head: tf
        } = ff.selection.main;
        this.from = Math.max(0, tf - 1e4), this.to = Math.min(ff.doc.length, tf + 1e4)
      }
      reset(ff) {
        this.resetRange(ff), this.editContext.updateText(0, this.editContext.text.length, ff.doc.sliceString(this.from, this.to)), this.setSelection(ff)
      }
      revertPending(ff) {
        let tf = this.pendingContextChange;
        this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(tf.from), this.toContextPos(tf.from + tf.insert.length), ff.doc.sliceString(tf.from, tf.to))
      }
      setSelection(ff) {
        let {
          main: tf
        } = ff.selection, If = this.toContextPos(Math.max(this.from, Math.min(this.to, tf.anchor))), bf = this.toContextPos(tf.head);
        this.editContext.selectionStart == If && this.editContext.selectionEnd == bf || this.editContext.updateSelection(If, bf)
      }
      rangeIsValid(ff) {
        let {
          head: tf
        } = ff.selection.main;
        return !(this.from > 0 && tf - this.from < 500 || this.to < ff.doc.length && this.to - tf < 500 || this.to - this.from > 3e4)
      }
      toEditorPos(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.to - this.from;
        ff = Math.min(ff, tf);
        let If = this.composing;
        return If && If.drifted ? If.editorBase + (ff - If.contextBase) : ff + this.from
      }
      toContextPos(ff) {
        let tf = this.composing;
        return tf && tf.drifted ? tf.contextBase + (ff - tf.editorBase) : ff - this.from
      }
      destroy() {
        for (let ff in this.handlers) this.editContext.removeEventListener(ff, this.handlers[ff])
      }
    }
    class Qe {
      get state() {
        return this.viewState.state
      }
      get viewport() {
        return this.viewState.viewport
      }
      get ybf() {
        return this.viewState.ybf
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
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var tf;
        this.plugins = [], this.pluginMap = new Map, this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = !1, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.contentDOM = document.createElement("div"), this.scrollDOM = document.createElement("div"), this.scrollDOM.tabIndex = -1, this.scrollDOM.className = "cm-scroller", this.scrollDOM.appendChild(this.contentDOM), this.announceDOM = document.createElement("div"), this.announceDOM.className = "cm-announced", this.announceDOM.setAttribute("aria-live", "polite"), this.dom = document.createElement("div"), this.dom.appendChild(this.announceDOM), this.dom.appendChild(this.scrollDOM), ff.parent && ff.parent.appendChild(this.dom);
        let {
          dispatch: If
        } = ff;
        this.dispatchTransactions = ff.dispatchTransactions || If && (ff => ff.forEach((ff => If(ff, this)))) || (ff => this.update(ff)), this.dispatch = this.dispatch.bind(this), this._root = ff.root || function(ff) {
          for (; ff;) {
            if (ff && (9 == ff.nodeType || 11 == ff.nodeType && ff.host)) return ff;
            ff = ff.assignedSlot || ff.parentNode
          }
          return null
        }(ff.parent) || document, this.viewState = new ne(this, ff.state || bf.l.create(ff)), ff.scrollTo && ff.scrollTo.is(Mt) && (this.viewState.scrollTarget = ff.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(Ft).map((ff => new fI(ff)));
        for (let bf of this.plugins) bf.update(this);
        this.observer = new ke(this), this.inputState = new sb(this), this.inputState.ensureHandlers(this.plugins), this.docView = new hI(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), (null === (tf = document.fonts) || void 0 === tf ? void 0 : tf.ready) && document.fonts.ready.then((() => {
          this.viewState.mustMeasureContent = "refresh", this.requestMeasure()
        }))
      }
      dispatch() {
        for (var ff = arguments.length, tf = new Array(ff), If = 0; If < ff; If++) tf[If] = arguments[If];
        let ef = 1 == tf.length && tf[0] instanceof bf.N ? tf : 1 == tf.length && Array.isArray(tf[0]) ? tf[0] : [this.state.update(...tf)];
        this.dispatchTransactions(ef, this)
      }
      update(ff) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.update are not allowed while an update is in progress");
        let tf, If = !1,
          ef = !1,
          Lf = this.state;
        for (let bf of ff) {
          if (bf.startState != Lf) throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");
          Lf = bf.state
        }
        if (this.destroyed) return void(this.viewState.state = Lf);
        let nf = this.hasFocus,
          Ef = 0,
          af = null;
        ff.some((ff => ff.annotation(Vb))) ? (this.inputState.notifiedFocused = nf, Ef = 1) : nf != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = nf, af = jb(Lf, nf), af || (Ef = 1));
        let df = this.observer.delayedAndroidKey,
          sf = null;
        if (df ? (this.observer.clearDelayedAndroidKey(), sf = this.observer.readChange(), (sf && !this.state.doc.eq(Lf.doc) || !this.state.selection.eq(Lf.selection)) && (sf = null)) : this.observer.clear(), Lf.facet(bf.l.phrases) != this.state.facet(bf.l.phrases)) return this.setState(Lf);
        tf = zI.create(this, Lf, ff), tf.flags |= Ef;
        let Df = this.viewState.scrollTarget;
        try {
          this.updateState = 2;
          for (let tf of ff) {
            if (Df && (Df = Df.map(tf.changes)), tf.scrollIntoView) {
              let {
                main: ff
              } = tf.state.selection, {
                x: If,
                y: ef
              } = this.state.facet(Qe.cursorScrollMargin);
              Df = new it(ff.empty ? ff : bf.k.cursor(ff.head, ff.head > ff.anchor ? -1 : 1), "nearest", "nearest", ef, If)
            }
            for (let ff of tf.effects) ff.is(Mt) && (Df = ff.value.clip(this.state))
          }
          this.viewState.update(tf, Df), this.bidiCache = Se.update(this.bidiCache, tf.changes), tf.empty || (this.updatePlugins(tf), this.inputState.update(tf)), If = this.docView.update(tf), this.state.facet(sI) != this.styleModules && this.mountStyles(), ef = this.updateAttrs(), this.showAnnouncements(ff), this.docView.updateSelection(If, ff.some((ff => ff.isUserEvent("select.pointer"))))
        } finally {
          this.updateState = 0
        }
        if (tf.startState.facet(ue) != tf.state.facet(ue) && (this.viewState.mustMeasureContent = !0), (If || ef || Df || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(), If && this.docViewUpdate(), !tf.empty)
          for (let bf of this.state.facet(yt)) try {
            bf(tf)
          } catch (zf) {
            qt(this.state, zf, "update listener")
          }(af || sf) && Promise.resolve().then((() => {
            af && this.state == af.startState && this.dispatch(af), sf && !Eb(this, sf) && df.force && nt(this.contentDOM, df.key, df.keyCode)
          }))
      }
      setState(ff) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");
        if (this.destroyed) return void(this.viewState.state = ff);
        this.updateState = 2;
        let tf = this.hasFocus;
        try {
          for (let ff of this.plugins) ff.destroy(this);
          this.viewState = new ne(this, ff), this.plugins = ff.facet(Ft).map((ff => new fI(ff))), this.pluginMap.clear();
          for (let ff of this.plugins) ff.update(this);
          this.docView.destroy(), this.docView = new hI(this), this.inputState.ensureHandlers(this.plugins), this.mountStyles(), this.updateAttrs(), this.bidiCache = []
        } finally {
          this.updateState = 0
        }
        tf && this.focus(), this.requestMeasure()
      }
      updatePlugins(ff) {
        let tf = ff.startState.facet(Ft),
          If = ff.state.facet(Ft);
        if (tf != If) {
          let bf = [];
          for (let ef of If) {
            let If = tf.indexOf(ef);
            if (If < 0) bf.push(new fI(ef));
            else {
              let tf = this.plugins[If];
              tf.mustUpdate = ff, bf.push(tf)
            }
          }
          for (let tf of this.plugins) tf.mustUpdate != ff && tf.destroy(this);
          this.plugins = bf, this.pluginMap.clear()
        } else
          for (let bf of this.plugins) bf.mustUpdate = ff;
        for (let bf = 0; bf < this.plugins.length; bf++) this.plugins[bf].update(this);
        tf != If && this.inputState.ensureHandlers(this.plugins)
      }
      docViewUpdate() {
        for (let tf of this.plugins) {
          let If = tf.value;
          if (If && If.docViewUpdate) try {
            If.docViewUpdate(this)
          } catch (ff) {
            qt(this.state, ff, "doc view update listener")
          }
        }
      }
      measure() {
        let ff = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.destroyed) return;
        if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) return this.measureScheduled = -1, void this.requestMeasure();
        this.measureScheduled = 0, ff && this.observer.forceFlush();
        let tf = null,
          If = this.viewState.scrollParent,
          bf = this.viewState.getScrollOffset(),
          {
            scrollAnchorPos: ef,
            scrollAnchorHeight: Lf
          } = this.viewState;
        Math.abs(bf - this.viewState.scrollOffset) > 1 && (Lf = -1), this.viewState.scrollAnchorHeight = -1;
        try {
          for (let ff = 0;; ff++) {
            if (Lf < 0)
              if (Et(If || this.win)) ef = -1, Lf = this.viewState.heightMap.height;
              else {
                let ff = this.viewState.scrollAnchorAt(bf);
                ef = ff.from, Lf = ff.top
              } this.updateState = 1;
            let Ef = this.viewState.measure();
            if (!Ef && !this.measureRequests.length && null == this.viewState.scrollTarget) break;
            if (ff > 5) {
              console.warn(this.measureRequests.length ? "Measure loop restarted more than 5 times" : "Viewport failed to stabilize");
              break
            }
            let af = [];
            4 & Ef || ([this.measureRequests, af] = [af, this.measureRequests]);
            let df = af.map((ff => {
                try {
                  return ff.read(this)
                } catch (tf) {
                  return qt(this.state, tf), Ae
                }
              })),
              sf = zI.create(this, this.state, []),
              Df = !1;
            sf.flags |= Ef, tf ? tf.flags |= Ef : tf = sf, this.updateState = 2, sf.empty || (this.updatePlugins(sf), this.inputState.update(sf), this.updateAttrs(), Df = this.docView.update(sf), Df && this.docViewUpdate());
            for (let ff = 0; ff < af.length; ff++)
              if (df[ff] != Ae) try {
                let tf = af[ff];
                tf.write && tf.write(df[ff], this)
              } catch (nf) {
                qt(this.state, nf)
              }
            if (Df && this.docView.updateSelection(!0), !sf.viewportChanged && 0 == this.measureRequests.length) {
              if (this.viewState.editorHeight) {
                if (this.viewState.scrollTarget) {
                  this.docView.scrollIntoView(this.viewState.scrollTarget), this.viewState.scrollTarget = null, Lf = -1;
                  continue
                } {
                  let ff = ((ef < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(ef).top) - Lf) / this.scaleY;
                  if ((ff > 1 || ff < -1) && (If == this.scrollDOM || this.hasFocus || Math.max(this.inputState.lastWheelEvent, this.inputState.lastTouchTime) > Date.now() - 100)) {
                    bf += ff, If ? If.scrollTop += ff : this.win.scrollBy(0, ff), Lf = -1;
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
        if (tf && !tf.empty)
          for (let Ef of this.state.facet(yt)) Ef(tf)
      }
      get themeClasses() {
        return oe + " " + (this.state.facet(Xe) ? we : Ce) + " " + this.state.facet(ue)
      }
      updateAttrs() {
        let ff = Ve(this, tI, {
            class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses
          }),
          tf = {
            spellcheck: "false",
            autocorrect: "off",
            autocapitalize: "off",
            writingsuggestions: "false",
            translate: "no",
            contenteditable: this.state.facet(gt) ? "true" : "false",
            class: "cm-content",
            style: `${kf.tabSize}: ${this.state.tabSize}`,
            role: "textbox",
            "aria-multiline": "true"
          };
        this.state.readOnly && (tf["aria-readonly"] = "true"), Ve(this, II, tf);
        let If = this.observer.ignore((() => {
          let If = Qf(this.contentDOM, this.contentAttrs, tf),
            bf = Qf(this.dom, this.editorAttrs, ff);
          return If || bf
        }));
        return this.editorAttrs = ff, this.contentAttrs = tf, If
      }
      showAnnouncements(ff) {
        let tf = !0;
        for (let If of ff)
          for (let ff of If.effects)
            if (ff.is(Qe.announce)) {
              tf && (this.announceDOM.textContent = ""), tf = !1, this.announceDOM.appendChild(document.createElement("div")).textContent = ff.value
            }
      }
      mountStyles() {
        this.styleModules = this.state.facet(sI);
        let ff = this.state.facet(Qe.cspNonce);
        ef.b.mount(this.root, this.styleModules.concat(re).reverse(), ff ? {
          nonce: ff
        } : void 0)
      }
      readMeasured() {
        if (2 == this.updateState) throw new Error("Reading the editor layout isn't allowed during an update");
        0 == this.updateState && this.measureScheduled > -1 && this.measure(!1)
      }
      requestMeasure(ff) {
        if (this.measureScheduled < 0 && (this.measureScheduled = this.win.requestAnimationFrame((() => this.measure()))), ff) {
          if (this.measureRequests.indexOf(ff) > -1) return;
          if (null != ff.key)
            for (let tf = 0; tf < this.measureRequests.length; tf++)
              if (this.measureRequests[tf].key === ff.key) return void(this.measureRequests[tf] = ff);
          this.measureRequests.push(ff)
        }
      }
      plugin(ff) {
        let tf = this.pluginMap.get(ff);
        return (void 0 === tf || tf && tf.plugin != ff) && this.pluginMap.set(ff, tf = this.plugins.find((tf => tf.plugin == ff)) || null), tf && tf.update(this).value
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
      elementAtHeight(ff) {
        return this.readMeasured(), this.viewState.elementAtHeight(ff)
      }
      lineBlockAtHeight(ff) {
        return this.readMeasured(), this.viewState.lineBlockAtHeight(ff)
      }
      get viewportLineBlocks() {
        return this.viewState.viewportLines
      }
      lineBlockAt(ff) {
        return this.viewState.lineBlockAt(ff)
      }
      get contentHeight() {
        return this.viewState.contentHeight
      }
      moveByChar(ff, tf, If) {
        return gI(this, ff, MI(this, ff, tf, If))
      }
      moveByGroup(ff, tf) {
        return gI(this, ff, MI(this, ff, tf, (tf => function(ff, tf, If) {
          let ef = ff.state.charCategorizer(tf),
            Lf = ef(If);
          return ff => {
            let tf = ef(ff);
            return Lf == bf.i.Space && (Lf = tf), Lf == tf
          }
        }(this, ff.head, tf))))
      }
      visualLineSide(ff, tf) {
        let If = this.bidiSpans(ff),
          ef = this.textDirectionAt(ff.from),
          Lf = If[tf ? If.length - 1 : 0];
        return bf.k.cursor(Lf.side(tf, ef) + ff.from, Lf.forward(!tf, ef) ? 1 : -1)
      }
      moveToLineBoundary(ff, tf) {
        return function(ff, tf, If, ef) {
          let Lf = iI(ff, tf.head, tf.assoc || -1),
            nf = ef && Lf.type == Sf.Text && (ff.lineWrapping || Lf.widgetLineBreaks) ? ff.coordsAtPos(tf.assoc < 0 && tf.head > Lf.from ? tf.head - 1 : tf.head) : null;
          if (nf) {
            let tf = ff.dom.getBoundingClientRect(),
              ef = ff.textDirectionAt(Lf.from),
              Ef = ff.posAtCoords({
                x: If == (ef == Dt.LTR) ? tf.right - 1 : tf.left + 1,
                y: (nf.top + nf.bottom) / 2
              });
            if (null != Ef) return bf.k.cursor(Ef, If ? -1 : 1)
          }
          return bf.k.cursor(If ? Lf.to : Lf.from, If ? -1 : 1)
        }(this, ff, tf, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2])
      }
      moveVertically(ff, tf, If) {
        return gI(this, ff, function(ff, tf, If, ef) {
          let Lf = tf.head,
            nf = If ? 1 : -1;
          if (Lf == (If ? ff.state.doc.length : 0)) return bf.k.cursor(Lf, tf.assoc);
          let Ef, af = tf.goalColumn,
            df = ff.contentDOM.getBoundingClientRect(),
            sf = ff.coordsAtPos(Lf, tf.assoc || ((tf.empty ? If : tf.head == tf.from) ? 1 : -1)),
            Df = ff.documentTop;
          if (sf) null == af && (af = sf.left - df.left), Ef = nf < 0 ? sf.top : sf.bottom;
          else {
            let tf = ff.viewState.lineBlockAt(Lf);
            null == af && (af = Math.min(df.right - df.left, ff.defaultCharacterWidth * (Lf - tf.from))), Ef = (nf < 0 ? tf.top : tf.bottom) + Df
          }
          let zf = df.left + af,
            uf = ff.viewState.heightOracle.textHeight >> 1,
            Xf = null !== ef && void 0 !== ef ? ef : uf;
          for (let of = 0;; of += uf) {
            let tf = Ef + (Xf + of) * nf,
              ef = FI(ff, {
                x: zf,
                y: tf
              }, !1, nf);
            if (If ? tf > df.bottom : tf < df.top) return bf.k.cursor(ef.pos, ef.assoc);
            let Lf = ff.coordsAtPos(ef.pos, ef.assoc),
              sf = Lf ? (Lf.top + Lf.bottom) / 2 : 0;
            if (!Lf || (If ? sf > Ef : sf < Ef)) return bf.k.cursor(ef.pos, ef.assoc, void 0, af)
          }
        }(this, ff, tf, If))
      }
      domAtPos(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return this.docView.domAtPos(ff, tf)
      }
      posAtDOM(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.docView.posFromDOM(ff, tf)
      }
      posAtCoords(ff) {
        let tf = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this.readMeasured();
        let If = FI(this, ff, tf);
        return If && If.pos
      }
      posAndSideAtCoords(ff) {
        let tf = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return this.readMeasured(), FI(this, ff, tf)
      }
      coordsAtPos(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.readMeasured();
        let If = this.docView.coordsAt(ff, tf);
        if (!If || If.left == If.right) return If;
        let bf = this.state.doc.lineAt(ff),
          ef = this.bidiSpans(bf);
        return pf(If, ef[Tt.find(ef, ff - bf.from, -1, tf)].dir == Dt.LTR == tf > 0)
      }
      coordsForChar(ff) {
        return this.readMeasured(), this.docView.coordsForChar(ff)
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
      textDirectionAt(ff) {
        return !this.state.facet(Gt) || ff < this.viewport.from || ff > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(ff))
      }
      get lineWrapping() {
        return this.viewState.heightOracle.lineWrapping
      }
      bidiSpans(ff) {
        if (ff.length > Ye) return Qt(ff.length);
        let tf, If = this.textDirectionAt(ff.from);
        for (let ef of this.bidiCache)
          if (ef.from == ff.from && ef.dir == If && (ef.fresh || Ot(ef.isolates, tf = aI(this, ff)))) return ef.order;
        tf || (tf = aI(this, ff));
        let bf = Bt(ff.text, If, tf);
        return this.bidiCache.push(new Se(ff.from, ff.to, If, tf, !0, bf)), bf
      }
      get hasFocus() {
        var ff;
        return (this.dom.ownerDocument.hasFocus() || kf.safari && (null === (ff = this.inputState) || void 0 === ff ? void 0 : ff.lastContextMenu) > Date.now() - 3e4) && this.root.activeElement == this.contentDOM
      }
      focus() {
        this.observer.ignore((() => {
          et(this.contentDOM), this.docView.updateSelection()
        }))
      }
      setRoot(ff) {
        this._root != ff && (this._root = ff, this.observer.setWindow((9 == ff.nodeType ? ff : ff.ownerDocument).defaultView || window), this.mountStyles())
      }
      destroy() {
        this.root.activeElement == this.contentDOM && this.contentDOM.blur();
        for (let ff of this.plugins) ff.destroy(this);
        this.plugins = [], this.inputState.destroy(), this.docView.destroy(), this.dom.remove(), this.observer.destroy(), this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.destroyed = !0
      }
      static scrollIntoView(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var If, ef, Lf, nf;
        return Mt.of(new it("number" == typeof ff ? bf.k.cursor(ff) : ff, null !== (If = tf.y) && void 0 !== If ? If : "nearest", null !== (ef = tf.x) && void 0 !== ef ? ef : "nearest", null !== (Lf = tf.yMargin) && void 0 !== Lf ? Lf : 5, null !== (nf = tf.xMargin) && void 0 !== nf ? nf : 5))
      }
      scrollSnapshot() {
        let {
          scrollTop: ff,
          scrollLeft: tf
        } = this.scrollDOM, If = this.viewState.scrollAnchorAt(ff);
        return Mt.of(new it(bf.k.cursor(If.from), "start", "start", If.top - ff, tf, !0))
      }
      setTabFocusMode(ff) {
        null == ff ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : "boolean" == typeof ff ? this.inputState.tabFocusMode = ff ? 0 : -1 : 0 != this.inputState.tabFocusMode && (this.inputState.tabFocusMode = Date.now() + ff)
      }
      static domEventHandlers(ff) {
        return Ht.define((() => ({})), {
          eventHandlers: ff
        })
      }
      static domEventObservers(ff) {
        return Ht.define((() => ({})), {
          eventObservers: ff
        })
      }
      static theme(ff, tf) {
        let If = ef.b.newName(),
          bf = [ue.of(If), sI.of(Je(`.${If}`, ff))];
        return tf && tf.dark && bf.push(Xe.of(!0)), bf
      }
      static baseTheme(ff) {
        return bf.r.lowest(sI.of(Je("." + oe, ff, Ue)))
      }
      static findFromDOM(ff) {
        var tf;
        let If = ff.querySelector(".cm-content"),
          bf = If && XI.get(If) || XI.get(ff);
        return (null === (tf = null === bf || void 0 === bf ? void 0 : bf.root) || void 0 === tf ? void 0 : tf.view) || null
      }
    }
    Qe.styleModule = sI, Qe.inputHandler = mt, Qe.clipboardInputFilter = vt, Qe.clipboardOutputFilter = Nt, Qe.scrollHandler = xt, Qe.focusChangeEffect = ht, Qe.perLineTextDirection = Gt, Qe.exceptionSink = Pt, Qe.updateListener = yt, Qe.editable = gt, Qe.mouseSelectionStyle = Rt, Qe.dragMovesSelection = jt, Qe.clickAddsSelectionRange = Vt, Qe.nb = bI, Qe.blockWrappers = eI, Qe.outerDecorations = LI, Qe.atomicRanges = nI, Qe.bidiIsolatedRanges = EI, Qe.cursorScrollMargin = bf.p.define({
      combine: ff => {
        let tf = 5,
          If = 5;
        for (let bf of ff) "number" == typeof bf ? tf = If = bf : ({
          x: tf,
          y: If
        } = bf);
        return {
          x: tf,
          y: If
        }
      }
    }), Qe.scrollMargins = dI, Qe.darkTheme = Xe, Qe.cspNonce = bf.p.define({
      combine: ff => ff.length ? ff[0] : ""
    }), Qe.contentAttributes = II, Qe.editorAttributes = tI, Qe.lineWrapping = Qe.contentAttributes.of({
      class: "cm-lineWrapping"
    }), Qe.announce = bf.F.define();
    const Ye = 4096,
      Ae = {};
    class Se {
      constructor(ff, tf, If, bf, ef, Lf) {
        this.from = ff, this.to = tf, this.dir = If, this.isolates = bf, this.fresh = ef, this.order = Lf
      }
      static update(ff, tf) {
        if (tf.empty && !ff.some((ff => ff.fresh))) return ff;
        let If = [],
          bf = ff.length ? ff[ff.length - 1].dir : Dt.LTR;
        for (let ef = Math.max(0, ff.length - 10); ef < ff.length; ef++) {
          let Lf = ff[ef];
          Lf.dir != bf || tf.touchesRange(Lf.from, Lf.to) || If.push(new Se(tf.mapPos(Lf.from, 1), tf.mapPos(Lf.to, -1), Lf.dir, Lf.isolates, !1, Lf.order))
        }
        return If
      }
    }

    function Ve(ff, tf, If) {
      for (let bf = ff.state.facet(tf), ef = bf.length - 1; ef >= 0; ef--) {
        let tf = bf[ef],
          Lf = "function" == typeof tf ? tf(ff) : tf;
        Lf && Kf(Lf, If)
      }
      return If
    }
    const je = kf.mac ? "mac" : kf.windows ? "win" : kf.linux ? "linux" : "key";

    function Re(ff, tf, If) {
      return tf.altKey && (ff = "Alt-" + ff), tf.ctrlKey && (ff = "Ctrl-" + ff), tf.metaKey && (ff = "Meta-" + ff), !1 !== If && tf.shiftKey && (ff = "Shift-" + ff), ff
    }
    const Pe = bf.r.default(Qe.domEventHandlers({
        keydown: (ff, tf) => xe(he(tf.state), ff, tf, "editor")
      })),
      ye = bf.p.define({
        enables: Pe
      }),
      me = new WeakMap;

    function he(ff) {
      let tf = ff.facet(ye),
        If = me.get(tf);
      return If || me.set(tf, If = function(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : je,
          If = Object.create(null),
          bf = Object.create(null),
          ef = (ff, tf) => {
            let If = bf[ff];
            if (null == If) bf[ff] = tf;
            else if (If != tf) throw new Error("Key binding " + ff + " is used both as a regular binding and as a multi-stroke prefix")
          },
          Lf = (ff, bf, Lf, nf, Ef) => {
            var af, df;
            let sf = If[ff] || (If[ff] = Object.create(null)),
              Df = bf.split(/ (?!$)/).map((ff => function(ff, tf) {
                const If = ff.split(/-(?!$)/);
                let bf, ef, Lf, nf, Ef = If[If.length - 1];
                "Space" == Ef && (Ef = " ");
                for (let af = 0; af < If.length - 1; ++af) {
                  const ff = If[af];
                  if (/^(cmd|meta|m)$/i.test(ff)) nf = !0;
                  else if (/^a(lt)?$/i.test(ff)) bf = !0;
                  else if (/^(c|ctrl|control)$/i.test(ff)) ef = !0;
                  else if (/^s(hift)?$/i.test(ff)) Lf = !0;
                  else {
                    if (!/^mod$/i.test(ff)) throw new Error("Unrecognized modifier name: " + ff);
                    "mac" == tf ? nf = !0 : ef = !0
                  }
                }
                return bf && (Ef = "Alt-" + Ef), ef && (Ef = "Ctrl-" + Ef), nf && (Ef = "Meta-" + Ef), Lf && (Ef = "Shift-" + Ef), Ef
              }(ff, tf)));
            for (let tf = 1; tf < Df.length; tf++) {
              let If = Df.slice(0, tf).join(" ");
              ef(If, !0), sf[If] || (sf[If] = {
                preventDefault: !0,
                stopPropagation: !1,
                run: [tf => {
                  let bf = Ne = {
                    view: tf,
                    prefix: If,
                    scope: ff
                  };
                  return setTimeout((() => {
                    Ne == bf && (Ne = null)
                  }), Ge), !0
                }]
              })
            }
            let zf = Df.join(" ");
            ef(zf, !1);
            let uf = sf[zf] || (sf[zf] = {
              preventDefault: !1,
              stopPropagation: !1,
              run: (null === (df = null === (af = sf._any) || void 0 === af ? void 0 : af.run) || void 0 === df ? void 0 : df.slice()) || []
            });
            Lf && uf.run.push(Lf), nf && (uf.preventDefault = !0), Ef && (uf.stopPropagation = !0)
          };
        for (let nf of ff) {
          let ff = nf.scope ? nf.scope.split(" ") : ["editor"];
          if (nf.any)
            for (let tf of ff) {
              let ff = If[tf] || (If[tf] = Object.create(null));
              ff._any || (ff._any = {
                preventDefault: !1,
                stopPropagation: !1,
                run: []
              });
              let {
                any: bf
              } = nf;
              for (let tf in ff) ff[tf].run.push((ff => bf(ff, Ze)))
            }
          let bf = nf[tf] || nf.key;
          if (bf)
            for (let tf of ff) Lf(tf, bf, nf.run, nf.preventDefault, nf.stopPropagation), nf.shift && Lf(tf, "Shift-" + bf, nf.shift, nf.preventDefault, nf.stopPropagation)
        }
        return If
      }(tf.reduce(((ff, tf) => ff.concat(tf)), []))), If
    }

    function ve(ff, tf, If) {
      return xe(he(ff.state), tf, ff, If)
    }
    let Ne = null;
    const Ge = 4e3;
    let Ze = null;

    function xe(ff, tf, If, ef) {
      Ze = tf;
      let df = function(ff) {
          var tf = !(Ef && ff.metaKey && ff.shiftKey && !ff.ctrlKey && !ff.altKey || af && ff.shiftKey && ff.key && 1 == ff.key.length || "Unidentified" == ff.key) && ff.key || (ff.shiftKey ? nf : Lf)[ff.keyCode] || ff.key || "Unidentified";
          return "Esc" == tf && (tf = "Escape"), "Del" == tf && (tf = "Delete"), "Left" == tf && (tf = "ArrowLeft"), "Up" == tf && (tf = "ArrowUp"), "Right" == tf && (tf = "ArrowRight"), "Down" == tf && (tf = "ArrowDown"), tf
        }(tf),
        sf = (0, bf.P)(df, 0),
        Df = (0, bf.Q)(sf) == df.length && " " != df,
        zf = "",
        uf = !1,
        Xf = !1,
        of = !1;
      Ne && Ne.view == If && Ne.scope == ef && (zf = Ne.prefix + " ", ob.indexOf(tf.keyCode) < 0 && (Xf = !0, Ne = null));
      let Cf, wf, Uf = new Set,
        Jf = ff => {
          if (ff) {
            for (let tf of ff.run)
              if (!Uf.has(tf) && (Uf.add(tf), tf(If))) return ff.stopPropagation && (of = !0), !0;
            ff.preventDefault && (ff.stopPropagation && (of = !0), Xf = !0)
          }
          return !1
        },
        rf = ff[ef];
      return rf && (Jf(rf[zf + Re(df, tf, !Df)]) ? uf = !0 : !Df || !(tf.altKey || tf.metaKey || tf.ctrlKey) || kf.windows && tf.ctrlKey && tf.altKey || kf.mac && tf.altKey && !tf.ctrlKey && !tf.metaKey || !(Cf = Lf[tf.keyCode]) || Cf == df ? Df && tf.shiftKey && Jf(rf[zf + Re(df, tf, !0)]) && (uf = !0) : (Jf(rf[zf + Re(Cf, tf, !0)]) || tf.shiftKey && (wf = nf[tf.keyCode]) != df && wf != Cf && Jf(rf[zf + Re(wf, tf, !1)])) && (uf = !0), !uf && Jf(rf._any) && (uf = !0)), Xf && (uf = !0), uf && of && tf.stopPropagation(), Ze = null, uf
    }
    class ie {
      constructor(ff, tf, If, bf, ef) {
        this.className = ff, this.left = tf, this.top = If, this.width = bf, this.height = ef
      }
      draw() {
        let ff = document.createElement("div");
        return ff.className = this.className, this.adjust(ff), ff
      }
      update(ff, tf) {
        return tf.className == this.className && (this.adjust(ff), !0)
      }
      adjust(ff) {
        ff.style.left = this.left + "px", ff.style.top = this.top + "px", null != this.width && (ff.style.width = this.width + "px"), ff.style.height = this.height + "px"
      }
      eq(ff) {
        return this.left == ff.left && this.top == ff.top && this.width == ff.width && this.height == ff.height && this.className == ff.className
      }
      static forRange(ff, tf, If) {
        if (If.empty) {
          let bf = ff.coordsAtPos(If.head, If.assoc || 1);
          if (!bf) return [];
          let ef = Me(ff);
          return [new ie(tf, bf.left - ef.left, bf.top - ef.top, null, bf.bottom - bf.top)]
        }
        return function(ff, tf, If) {
          if (If.to <= ff.viewport.from || If.from >= ff.viewport.to) return [];
          let bf = Math.max(If.from, ff.viewport.from),
            ef = Math.min(If.to, ff.viewport.to),
            Lf = ff.textDirection == Dt.LTR,
            nf = ff.contentDOM,
            Ef = nf.getBoundingClientRect(),
            af = Me(ff),
            df = nf.querySelector(".cm-line"),
            sf = df && window.getComputedStyle(df),
            Df = Ef.left + (sf ? parseInt(sf.paddingLeft) + Math.min(0, parseInt(sf.textIndent)) : 0),
            zf = Ef.right - (sf ? parseInt(sf.paddingRight) : 0),
            uf = iI(ff, bf, 1),
            Xf = iI(ff, ef, -1),
            of = uf.type == Sf.Text ? uf : null,
            Cf = Xf.type == Sf.Text ? Xf : null;
          of && (ff.lineWrapping || uf.widgetLineBreaks) && (of = We(ff, bf, 1, of));
          Cf && (ff.lineWrapping || Xf.widgetLineBreaks) && (Cf = We(ff, ef, -1, Cf));
          if (of && Cf && of.from == Cf.from && of.to == Cf.to) return Uf(Jf(If.from, If.to, of));
          {
            let tf = of ? Jf(If.from, null, of) : rf(uf, !1),
              bf = Cf ? Jf(null, If.to, Cf) : rf(Xf, !0),
              ef = [];
            return (of || uf).to < (Cf || Xf).from - (of && Cf ? 1 : 0) || uf.widgetLineBreaks > 1 && tf.bottom + ff.defaultLineHeight / 2 < bf.top ? ef.push(wf(Df, tf.bottom, zf, bf.top)) : tf.bottom < bf.top && ff.elementAtHeight((tf.bottom + bf.top) / 2).type == Sf.Text && (tf.bottom = bf.top = (tf.bottom + bf.top) / 2), Uf(tf).concat(ef).concat(Uf(bf))
          }

          function wf(ff, If, bf, ef) {
            return new ie(tf, ff - af.left, If - af.top, Math.max(0, bf - ff), ef - If)
          }

          function Uf(ff) {
            let {
              top: tf,
              bottom: If,
              horizontal: bf
            } = ff, ef = [];
            for (let Lf = 0; Lf < bf.length; Lf += 2) ef.push(wf(bf[Lf], tf, bf[Lf + 1], If));
            return ef
          }

          function Jf(tf, If, bf) {
            let ef = 1e9,
              nf = -1e9,
              Ef = [];

            function af(tf, If, af, df, sf) {
              let uf = ff.coordsAtPos(tf, tf == bf.to ? -2 : 2),
                Xf = ff.coordsAtPos(af, af == bf.from ? 2 : -2);
              uf && Xf && (ef = Math.min(uf.top, Xf.top, ef), nf = Math.max(uf.bottom, Xf.bottom, nf), sf == Dt.LTR ? Ef.push(Lf && If ? Df : uf.left, Lf && df ? zf : Xf.right) : Ef.push(!Lf && df ? Df : Xf.left, !Lf && If ? zf : uf.right))
            }
            let df = null !== tf && void 0 !== tf ? tf : bf.from,
              sf = null !== If && void 0 !== If ? If : bf.to;
            for (let Lf of ff.ybf)
              if (Lf.to > df && Lf.from < sf)
                for (let bf = Math.max(Lf.from, df), ef = Math.min(Lf.to, sf);;) {
                  let Lf = ff.state.doc.lineAt(bf);
                  for (let nf of ff.bidiSpans(Lf)) {
                    let ff = nf.from + Lf.from,
                      Ef = nf.to + Lf.from;
                    if (ff >= ef) break;
                    Ef > bf && af(Math.max(ff, bf), null == tf && ff <= df, Math.min(Ef, ef), null == If && Ef >= sf, nf.dir)
                  }
                  if (bf = Lf.to + 1, bf >= ef) break
                }
            return 0 == Ef.length && af(df, null == tf, sf, null == If, ff.textDirection), {
              top: ef,
              bottom: nf,
              horizontal: Ef
            }
          }

          function rf(ff, tf) {
            let If = Ef.top + (tf ? ff.top : ff.bottom);
            return {
              top: If,
              bottom: If,
              horizontal: []
            }
          }
        }(ff, tf, If)
      }
    }

    function Me(ff) {
      let tf = ff.scrollDOM.getBoundingClientRect();
      return {
        left: (ff.textDirection == Dt.LTR ? tf.left : tf.right - ff.scrollDOM.clientWidth * ff.scaleX) - ff.scrollDOM.scrollLeft * ff.scaleX,
        top: tf.top - ff.scrollDOM.scrollTop * ff.scaleY
      }
    }

    function We(ff, tf, If, bf) {
      let ef = ff.coordsAtPos(tf, 2 * If);
      if (!ef) return bf;
      let Lf = ff.dom.getBoundingClientRect(),
        nf = (ef.top + ef.bottom) / 2,
        Ef = ff.posAtCoords({
          x: Lf.left + 1,
          y: nf
        }),
        af = ff.posAtCoords({
          x: Lf.right - 1,
          y: nf
        });
      return null == Ef || null == af ? bf : {
        from: Math.max(bf.from, Math.min(Ef, af)),
        to: Math.min(bf.to, Math.max(Ef, af))
      }
    }
    class qe {
      constructor(ff, tf) {
        this.view = ff, this.layer = tf, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = {
          read: this.measure.bind(this),
          write: this.draw.bind(this)
        }, this.dom = ff.scrollDOM.appendChild(document.createElement("div")), this.dom.classList.add("cm-layer"), tf.above && this.dom.classList.add("cm-layer-above"), tf.class && this.dom.classList.add(tf.class), this.scale(), this.dom.setAttribute("aria-hidden", "true"), this.setOrder(ff.state), ff.requestMeasure(this.measureReq), tf.mount && tf.mount(this.dom, ff)
      }
      update(ff) {
        ff.startState.facet(ge) != ff.state.facet(ge) && this.setOrder(ff.state), (this.layer.update(ff, this.dom) || ff.geometryChanged) && (this.scale(), ff.view.requestMeasure(this.measureReq))
      }
      docViewUpdate(ff) {
        !1 !== this.layer.updateOnDocViewUpdate && ff.requestMeasure(this.measureReq)
      }
      setOrder(ff) {
        let tf = 0,
          If = ff.facet(ge);
        for (; tf < If.length && If[tf] != this.layer;) tf++;
        this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - tf)
      }
      measure() {
        return this.layer.markers(this.view)
      }
      scale() {
        let {
          scaleX: ff,
          scaleY: tf
        } = this.view;
        ff == this.scaleX && tf == this.scaleY || (this.scaleX = ff, this.scaleY = tf, this.dom.style.transform = `scale(${1/ff}, ${1/tf})`)
      }
      draw(ff) {
        if (ff.length != this.drawn.length || ff.some(((ff, tf) => {
            return If = ff, bf = this.drawn[tf], !(If.constructor == bf.constructor && If.eq(bf));
            var If, bf
          }))) {
          let tf = this.dom.firstChild,
            If = 0;
          for (let bf of ff) bf.update && tf && bf.constructor && this.drawn[If].constructor && bf.update(tf, this.drawn[If]) ? (tf = tf.nextSibling, If++) : this.dom.insertBefore(bf.draw(), tf);
          for (; tf;) {
            let ff = tf.nextSibling;
            tf.remove(), tf = ff
          }
          this.drawn = ff, kf.webkit && (this.dom.style.display = this.dom.firstChild ? "" : "none")
        }
      }
      destroy() {
        this.layer.destroy && this.layer.destroy(this.dom, this.view), this.dom.remove()
      }
    }
    const ge = bf.p.define();

    function pe(ff) {
      return [Ht.define((tf => new qe(tf, ff))), ge.of(ff)]
    }
    const Fe = bf.p.define({
      combine: ff => (0, bf.R)(ff, {
        cursorBlinkRate: 1200,
        drawRangeCursor: !0,
        iosSelectionHandles: !0
      }, {
        cursorBlinkRate: (ff, tf) => Math.min(ff, tf),
        drawRangeCursor: (ff, tf) => ff || tf
      })
    });

    function He() {
      let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Fe.of(ff), tL, bL, eL, Zt.of(!0)]
    }

    function fL(ff) {
      return ff.startState.facet(Fe) != ff.state.facet(Fe)
    }
    const tL = pe({
      above: !0,
      markers(ff) {
        let {
          state: tf
        } = ff, If = tf.facet(Fe), ef = [];
        for (let Lf of tf.selection.zD) {
          let nf = Lf == tf.selection.main;
          if (Lf.empty || If.drawRangeCursor && !(nf && kf.ios && If.iosSelectionHandles)) {
            let tf = nf ? "cm-cursor cm-cursor-primary" : "cm-cursor cm-cursor-secondary",
              If = Lf.empty ? Lf : bf.k.cursor(Lf.head, Lf.assoc);
            for (let bf of ie.forRange(ff, tf, If)) ef.push(bf)
          }
        }
        return ef
      },
      update(ff, tf) {
        ff.transactions.some((ff => ff.selection)) && (tf.style.animationName = "cm-blink" == tf.style.animationName ? "cm-blink2" : "cm-blink");
        let If = fL(ff);
        return If && IL(ff.state, tf), ff.docChanged || ff.selectionSet || If
      },
      mount(ff, tf) {
        IL(tf.state, ff)
      },
      class: "cm-cursorLayer"
    });

    function IL(ff, tf) {
      tf.style.animationDuration = ff.facet(Fe).cursorBlinkRate + "ms"
    }
    const bL = pe({
        above: !1,
        markers(ff) {
          let tf = [],
            {
              main: If,
              zD: ef
            } = ff.state.selection;
          for (let bf of ef)
            if (!bf.empty)
              for (let If of ie.forRange(ff, "cm-selectionBackground", bf)) tf.push(If);
          if (kf.ios && !If.empty && ff.state.facet(Fe).iosSelectionHandles) {
            for (let ef of ie.forRange(ff, "cm-selectionHandle cm-selectionHandle-start", bf.k.cursor(If.from, 1))) tf.push(ef);
            for (let ef of ie.forRange(ff, "cm-selectionHandle cm-selectionHandle-end", bf.k.cursor(If.to, 1))) tf.push(ef)
          }
          return tf
        },
        update: (ff, tf) => ff.docChanged || ff.selectionSet || ff.viewportChanged || fL(ff),
        class: "cm-selectionLayer"
      }),
      eL = bf.r.highest(Qe.theme({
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
      LL = bf.F.define({
        map: (ff, tf) => null == ff ? null : tf.mapPos(ff)
      }),
      nL = bf.G.define({
        create: () => null,
        update: (ff, tf) => (null != ff && (ff = tf.changes.mapPos(ff)), tf.effects.reduce(((ff, tf) => tf.is(LL) ? tf.value : ff), ff))
      }),
      EL = Ht.fromClass(class {
        constructor(ff) {
          this.view = ff, this.cursor = null, this.measureReq = {
            read: this.readPos.bind(this),
            write: this.drawCursor.bind(this)
          }
        }
        update(ff) {
          var tf;
          let If = ff.state.field(nL);
          null == If ? null != this.cursor && (null === (tf = this.cursor) || void 0 === tf || tf.remove(), this.cursor = null) : (this.cursor || (this.cursor = this.view.scrollDOM.appendChild(document.createElement("div")), this.cursor.className = "cm-dropCursor"), (ff.startState.field(nL) != If || ff.docChanged || ff.geometryChanged) && this.view.requestMeasure(this.measureReq))
        }
        readPos() {
          let {
            view: ff
          } = this, tf = ff.state.field(nL), If = null != tf && ff.coordsAtPos(tf);
          if (!If) return null;
          let bf = ff.scrollDOM.getBoundingClientRect();
          return {
            left: If.left - bf.left + ff.scrollDOM.scrollLeft * ff.scaleX,
            top: If.top - bf.top + ff.scrollDOM.scrollTop * ff.scaleY,
            height: If.bottom - If.top
          }
        }
        drawCursor(ff) {
          if (this.cursor) {
            let {
              scaleX: tf,
              scaleY: If
            } = this.view;
            ff ? (this.cursor.style.left = ff.left / tf + "px", this.cursor.style.top = ff.top / If + "px", this.cursor.style.height = ff.height / If + "px") : this.cursor.style.left = "-100000px"
          }
        }
        destroy() {
          this.cursor && this.cursor.remove()
        }
        setDropPos(ff) {
          this.view.state.field(nL) != ff && this.view.dispatch({
            effects: LL.of(ff)
          })
        }
      }, {
        eventObservers: {
          dragover(ff) {
            this.setDropPos(this.view.posAtCoords({
              x: ff.clientX,
              y: ff.clientY
            }))
          },
          dragleave(ff) {
            ff.target != this.view.contentDOM && this.view.contentDOM.contains(ff.relatedTarget) || this.setDropPos(null)
          },
          dragend() {
            this.setDropPos(null)
          },
          drop() {
            this.setDropPos(null)
          }
        }
      });

    function aL() {
      return [nL, EL]
    }

    function dL(ff, tf, If, bf, ef) {
      tf.lastIndex = 0;
      for (let Lf, nf = ff.iterRange(If, bf), Ef = If; !nf.next().done; Ef += nf.value.length)
        if (!nf.lineBreak)
          for (; Lf = tf.exec(nf.value);) ef(Ef + Lf.index, Lf)
    }
    class cL {
      constructor(ff) {
        const {
          regexp: tf,
          decoration: If,
          decorate: bf,
          boundary: ef,
          maxLength: Lf = 1e3
        } = ff;
        if (!tf.global) throw new RangeError("The regular expression given to MatchDecorator should have its 'g' flag set");
        if (this.regexp = tf, bf) this.addMatch = (ff, tf, If, ef) => bf(ef, If, If + ff[0].length, ff, tf);
        else if ("function" == typeof If) this.addMatch = (ff, tf, bf, ef) => {
          let Lf = If(ff, tf, bf);
          Lf && ef(bf, bf + ff[0].length, Lf)
        };
        else {
          if (!If) throw new RangeError("Either 'decorate' or 'decoration' should be provided to MatchDecorator");
          this.addMatch = (ff, tf, bf, ef) => ef(bf, bf + ff[0].length, If)
        }
        this.boundary = ef, this.maxLength = Lf
      }
      createDeco(ff) {
        let tf = new bf.u,
          If = tf.add.bind(tf);
        for (let {
            from: bf,
            to: ef
          }
          of
          function(ff, tf) {
            let If = ff.ybf;
            if (1 == If.length && If[0].from == ff.viewport.from && If[0].to == ff.viewport.to) return If;
            let bf = [];
            for (let {
                from: ef,
                to: Lf
              }
              of If) ef = Math.max(ff.state.doc.lineAt(ef).from, ef - tf), Lf = Math.min(ff.state.doc.lineAt(Lf).to, Lf + tf), bf.length && bf[bf.length - 1].to >= ef ? bf[bf.length - 1].to = Lf : bf.push({
              from: ef,
              to: Lf
            });
            return bf
          }(ff, this.maxLength)) dL(ff.state.doc, this.regexp, bf, ef, ((tf, bf) => this.addMatch(bf, ff, tf, If)));
        return tf.finish()
      }
      updateDeco(ff, tf) {
        let If = 1e9,
          bf = -1;
        return ff.docChanged && ff.changes.iterChanges(((tf, ef, Lf, nf) => {
          nf >= ff.view.viewport.from && Lf <= ff.view.viewport.to && (If = Math.min(Lf, If), bf = Math.max(nf, bf))
        })), ff.viewportMoved || bf - If > 1e3 ? this.createDeco(ff.view) : bf > -1 ? this.updateRange(ff.view, tf.map(ff.changes), If, bf) : tf
      }
      updateRange(ff, tf, If, bf) {
        for (let ef of ff.ybf) {
          let Lf = Math.max(ef.from, If),
            nf = Math.min(ef.to, bf);
          if (nf >= Lf) {
            let If = ff.state.doc.lineAt(Lf),
              bf = If.to < nf ? ff.state.doc.lineAt(nf) : If,
              Ef = Math.max(ef.from, If.from),
              af = Math.min(ef.to, bf.to);
            if (this.boundary) {
              for (; Lf > If.from; Lf--)
                if (this.boundary.test(If.text[Lf - 1 - If.from])) {
                  Ef = Lf;
                  break
                } for (; nf < bf.to; nf++)
                if (this.boundary.test(bf.text[nf - bf.from])) {
                  af = nf;
                  break
                }
            }
            let df, sf = [],
              Df = (ff, tf, If) => sf.push(If.range(ff, tf));
            if (If == bf)
              for (this.regexp.lastIndex = Ef - If.from;
                (df = this.regexp.exec(If.text)) && df.index < af - If.from;) this.addMatch(df, ff, df.index + If.from, Df);
            else dL(ff.state.doc, this.regexp, Ef, af, ((tf, If) => this.addMatch(If, ff, tf, Df)));
            tf = tf.update({
              filterFrom: Ef,
              filterTo: af,
              filter: (ff, tf) => ff < Ef || tf > af,
              add: sf
            })
          }
        }
        return tf
      }
    }
    const sL = null != /x/.unicode ? "gu" : "g",
      DL = new RegExp("[\0-\b\n-\x1f\x7f-\x9f\xad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]", sL),
      zL = {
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
    let uL = null;
    const XL = bf.p.define({
      combine(ff) {
        let tf = (0, bf.R)(ff, {
          render: null,
          specialChars: DL,
          addSpecialChars: null
        });
        return (tf.replaceTabs = ! function() {
          var ff;
          if (null == uL && "undefined" != typeof document && document.body) {
            let tf = document.body.style;
            uL = null != (null !== (ff = tf.tabSize) && void 0 !== ff ? ff : tf.MozTabSize)
          }
          return uL || !1
        }()) && (tf.specialChars = new RegExp("\t|" + tf.specialChars.source, sL)), tf.addSpecialChars && (tf.specialChars = new RegExp(tf.specialChars.source + "|" + tf.addSpecialChars.source, sL)), tf
      }
    });

    function oL() {
      let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [XL.of(ff), CL || (CL = Ht.fromClass(class {
        constructor(ff) {
          this.view = ff, this.nb = Vf.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(ff.state.facet(XL)), this.nb = this.decorator.createDeco(ff)
        }
        makeDecorator(ff) {
          return new cL({
            regexp: ff.specialChars,
            decoration: (tf, If, ef) => {
              let {
                doc: Lf
              } = If.state, nf = (0, bf.P)(tf[0], 0);
              if (9 == nf) {
                let ff = Lf.lineAt(ef),
                  tf = If.state.tabSize,
                  nf = (0, bf.V)(ff.text, tf, ef - ff.from);
                return Vf.replace({
                  widget: new UL((tf - nf % tf) * this.view.defaultCharacterWidth / this.view.scaleX)
                })
              }
              return this.decorationCache[nf] || (this.decorationCache[nf] = Vf.replace({
                widget: new wL(ff, nf)
              }))
            },
            boundary: ff.replaceTabs ? void 0 : /[^]/
          })
        }
        update(ff) {
          let tf = ff.state.facet(XL);
          ff.startState.facet(XL) != tf ? (this.decorator = this.makeDecorator(tf), this.nb = this.decorator.createDeco(ff.view)) : this.nb = this.decorator.updateDeco(ff, this.nb)
        }
      }, {
        nb: ff => ff.nb
      }))]
    }
    let CL = null;
    class wL extends Af {
      constructor(ff, tf) {
        super(), this.options = ff, this.code = tf
      }
      eq(ff) {
        return ff.code == this.code
      }
      toDOM(ff) {
        let tf = function(ff) {
            return ff >= 32 ? "\u2022" : 10 == ff ? "\u2424" : String.fromCharCode(9216 + ff)
          }(this.code),
          If = ff.state.phrase("Control character") + " " + (zL[this.code] || "0x" + this.code.toString(16)),
          bf = this.options.render && this.options.render(this.code, If, tf);
        if (bf) return bf;
        let ef = document.createElement("span");
        return ef.textContent = tf, ef.title = If, ef.setAttribute("aria-label", If), ef.className = "cm-specialChar", ef
      }
      ignoreEvent() {
        return !1
      }
    }
    class UL extends Af {
      constructor(ff) {
        super(), this.width = ff
      }
      eq(ff) {
        return ff.width == this.width
      }
      toDOM() {
        let ff = document.createElement("span");
        return ff.textContent = "\t", ff.className = "cm-tab", ff.style.width = this.width + "px", ff
      }
      ignoreEvent() {
        return !1
      }
    }

    function JL() {
      return TL
    }
    const rL = Vf.line({
        class: "cm-activeLine"
      }),
      TL = Ht.fromClass(class {
        constructor(ff) {
          this.nb = this.getDeco(ff)
        }
        update(ff) {
          (ff.docChanged || ff.selectionSet) && (this.nb = this.getDeco(ff.view))
        }
        getDeco(ff) {
          let tf = -1,
            If = [];
          for (let bf of ff.state.selection.zD) {
            let ef = ff.lineBlockAt(bf.head);
            ef.from > tf && (If.push(rL.range(ef.from)), tf = ef.from)
          }
          return Vf.set(If)
        }
      }, {
        nb: ff => ff.nb
      });
    class OL extends Af {
      constructor(ff) {
        super(), this.content = ff
      }
      toDOM(ff) {
        let tf = document.createElement("span");
        return tf.className = "cm-placeholder", tf.style.pointerEvents = "none", tf.appendChild("string" == typeof this.content ? document.createTextNode(this.content) : "function" == typeof this.content ? this.content(ff) : this.content.cloneNode(!0)), tf.setAttribute("aria-hidden", "true"), tf
      }
      coordsAt(ff) {
        let tf = ff.firstChild ? Zf(ff.firstChild) : [];
        if (!tf.length) return null;
        let If = window.getComputedStyle(ff.parentNode),
          bf = pf(tf[0], "rtl" != If.direction),
          ef = parseInt(If.lineHeight);
        return bf.bottom - bf.top > 1.5 * ef ? {
          left: bf.left,
          right: bf.right,
          top: bf.top,
          bottom: bf.top + ef
        } : bf
      }
      ignoreEvent() {
        return !1
      }
    }

    function kL(ff) {
      let tf = Ht.fromClass(class {
        constructor(tf) {
          this.view = tf, this.placeholder = ff ? Vf.set([Vf.widget({
            widget: new OL(ff),
            side: 1
          }).range(0)]) : Vf.none
        }
        get nb() {
          return this.view.state.doc.length ? Vf.none : this.placeholder
        }
      }, {
        nb: ff => ff.nb
      });
      return "string" == typeof ff ? [tf, Qe.contentAttributes.of({
        "aria-placeholder": ff
      })] : tf
    }
    const KL = 2e3;

    function lL(ff, tf) {
      let If = ff.posAtCoords({
          x: tf.clientX,
          y: tf.clientY
        }, !1),
        ef = ff.state.doc.lineAt(If),
        Lf = If - ef.from,
        nf = Lf > KL ? -1 : Lf == ef.length ? function(ff, tf) {
          let If = ff.coordsAtPos(ff.viewport.from);
          return If ? Math.round(Math.abs((If.left - tf) / ff.defaultCharacterWidth)) : -1
        }(ff, tf.clientX) : (0, bf.V)(ef.text, ff.state.tabSize, If - ef.from);
      return {
        line: ef.number,
        col: nf,
        off: Lf
      }
    }

    function BL(ff, tf) {
      let If = lL(ff, tf),
        ef = ff.state.selection;
      return If ? {
        update(ff) {
          if (ff.docChanged) {
            let tf = ff.changes.mapPos(ff.startState.doc.line(If.line).from),
              bf = ff.state.doc.lineAt(tf);
            If = {
              line: bf.number,
              col: If.col,
              off: Math.min(If.off, bf.length)
            }, ef = ef.map(ff.changes)
          }
        },
        get(tf, Lf, nf) {
          let Ef = lL(ff, tf);
          if (!Ef) return ef;
          let af = function(ff, tf, If) {
            let ef = Math.min(tf.line, If.line),
              Lf = Math.max(tf.line, If.line),
              nf = [];
            if (tf.off > KL || If.off > KL || tf.col < 0 || If.col < 0) {
              let Ef = Math.min(tf.off, If.off),
                af = Math.max(tf.off, If.off);
              for (let tf = ef; tf <= Lf; tf++) {
                let If = ff.doc.line(tf);
                If.length <= af && nf.push(bf.k.range(If.from + Ef, If.to + af))
              }
            } else {
              let Ef = Math.min(tf.col, If.col),
                af = Math.max(tf.col, If.col);
              for (let tf = ef; tf <= Lf; tf++) {
                let If = ff.doc.line(tf),
                  ef = (0, bf.$)(If.text, Ef, ff.tabSize, !0);
                if (ef < 0) nf.push(bf.k.cursor(If.to));
                else {
                  let tf = (0, bf.$)(If.text, af, ff.tabSize);
                  nf.push(bf.k.range(If.from + ef, If.from + tf))
                }
              }
            }
            return nf
          }(ff.state, If, Ef);
          return af.length ? nf ? bf.k.create(af.concat(ef.zD)) : bf.k.create(af) : ef
        }
      } : null
    }

    function QL(ff) {
      let tf = (null === ff || void 0 === ff ? void 0 : ff.eventFilter) || (ff => ff.altKey && 0 == ff.button);
      return Qe.mouseSelectionStyle.of(((ff, If) => tf(If) ? BL(ff, If) : null))
    }
    const YL = {
        Alt: [18, ff => !!ff.altKey],
        Control: [17, ff => !!ff.ctrlKey],
        Shift: [16, ff => !!ff.shiftKey],
        Meta: [91, ff => !!ff.metaKey]
      },
      AL = {
        style: "cursor: crosshair"
      };

    function SL() {
      let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        [tf, If] = YL[ff.key || "Alt"],
        bf = Ht.fromClass(class {
          constructor(ff) {
            this.view = ff, this.isDown = !1
          }
          set(ff) {
            this.isDown != ff && (this.isDown = ff, this.view.update([]))
          }
        }, {
          eventObservers: {
            keydown(ff) {
              this.set(ff.keyCode == tf || If(ff))
            },
            keyup(ff) {
              ff.keyCode != tf && If(ff) || this.set(!1)
            },
            mousemove(ff) {
              this.set(If(ff))
            }
          }
        });
      return [bf, Qe.contentAttributes.of((ff => {
        var tf;
        return (null === (tf = ff.plugin(bf)) || void 0 === tf ? void 0 : tf.isDown) ? AL : null
      }))]
    }
    const VL = "-10000px";
    class jL {
      constructor(ff, tf, If, bf) {
        this.facet = tf, this.createTooltipView = If, this.removeTooltipView = bf, this.input = ff.state.facet(tf), this.tooltips = this.input.filter((ff => ff));
        let ef = null;
        this.tooltipViews = this.tooltips.map((ff => ef = If(ff, ef)))
      }
      update(ff, tf) {
        var If;
        let bf = ff.state.facet(this.facet),
          ef = bf.filter((ff => ff));
        if (bf === this.input) {
          for (let tf of this.tooltipViews) tf.update && tf.update(ff);
          return !1
        }
        let Lf = [],
          nf = tf ? [] : null;
        for (let Ef = 0; Ef < ef.length; Ef++) {
          let If = ef[Ef],
            bf = -1;
          if (If) {
            for (let ff = 0; ff < this.tooltips.length; ff++) {
              let tf = this.tooltips[ff];
              tf && tf.create == If.create && (bf = ff)
            }
            if (bf < 0) Lf[Ef] = this.createTooltipView(If, Ef ? Lf[Ef - 1] : null), nf && (nf[Ef] = !!If.above);
            else {
              let If = Lf[Ef] = this.tooltipViews[bf];
              nf && (nf[Ef] = tf[bf]), If.update && If.update(ff)
            }
          }
        }
        for (let Ef of this.tooltipViews) Lf.indexOf(Ef) < 0 && (this.removeTooltipView(Ef), null === (If = Ef.destroy) || void 0 === If || If.call(Ef));
        return tf && (nf.forEach(((ff, If) => tf[If] = ff)), tf.length = nf.length), this.input = bf, this.tooltips = ef, this.tooltipViews = Lf, !0
      }
    }

    function RL(ff) {
      let tf = ff.dom.ownerDocument.documentElement;
      return {
        top: 0,
        left: 0,
        bottom: tf.clientHeight,
        right: tf.clientWidth
      }
    }
    const PL = bf.p.define({
        combine: ff => {
          var tf, If, bf;
          return {
            position: kf.ios ? "absolute" : (null === (tf = ff.find((ff => ff.position))) || void 0 === tf ? void 0 : tf.position) || "fixed",
            parent: (null === (If = ff.find((ff => ff.parent))) || void 0 === If ? void 0 : If.parent) || null,
            tooltipSpace: (null === (bf = ff.find((ff => ff.tooltipSpace))) || void 0 === bf ? void 0 : bf.tooltipSpace) || RL
          }
        }
      }),
      yL = new WeakMap,
      mL = Ht.fromClass(class {
        constructor(ff) {
          this.view = ff, this.above = [], this.inView = !0, this.madeAbsolute = !1, this.lastTransaction = 0, this.measureTimeout = -1;
          let tf = ff.state.facet(PL);
          this.position = tf.position, this.parent = tf.parent, this.classes = ff.themeClasses, this.createContainer(), this.measureReq = {
            read: this.readMeasure.bind(this),
            write: this.writeMeasure.bind(this),
            key: this
          }, this.resizeObserver = "function" == typeof ResizeObserver ? new ResizeObserver((() => this.measureSoon())) : null, this.manager = new jL(ff, GL, ((ff, tf) => this.createTooltip(ff, tf)), (ff => {
            this.resizeObserver && this.resizeObserver.unobserve(ff.dom), ff.dom.remove()
          })), this.above = this.manager.tooltips.map((ff => !!ff.above)), this.intersectionObserver = "function" == typeof IntersectionObserver ? new IntersectionObserver((ff => {
            Date.now() > this.lastTransaction - 50 && ff.length > 0 && ff[ff.length - 1].intersectionRatio < 1 && this.measureSoon()
          }), {
            threshold: [1]
          }) : null, this.observeIntersection(), ff.win.addEventListener("resize", this.measureSoon = this.measureSoon.bind(this)), this.maybeMeasure()
        }
        createContainer() {
          this.parent ? (this.container = document.createElement("div"), this.container.style.position = "relative", this.container.className = this.view.themeClasses, this.parent.appendChild(this.container)) : this.container = this.view.dom
        }
        observeIntersection() {
          if (this.intersectionObserver) {
            this.intersectionObserver.disconnect();
            for (let ff of this.manager.tooltipViews) this.intersectionObserver.observe(ff.dom)
          }
        }
        measureSoon() {
          this.measureTimeout < 0 && (this.measureTimeout = setTimeout((() => {
            this.measureTimeout = -1, this.maybeMeasure()
          }), 50))
        }
        update(ff) {
          ff.transactions.length && (this.lastTransaction = Date.now());
          let tf = this.manager.update(ff, this.above);
          tf && this.observeIntersection();
          let If = tf || ff.geometryChanged,
            bf = ff.state.facet(PL);
          if (bf.position != this.position && !this.madeAbsolute) {
            this.position = bf.position;
            for (let ff of this.manager.tooltipViews) ff.dom.style.position = this.position;
            If = !0
          }
          if (bf.parent != this.parent) {
            this.parent && this.container.remove(), this.parent = bf.parent, this.createContainer();
            for (let ff of this.manager.tooltipViews) this.container.appendChild(ff.dom);
            If = !0
          } else this.parent && this.view.themeClasses != this.classes && (this.classes = this.container.className = this.view.themeClasses);
          If && this.maybeMeasure()
        }
        createTooltip(ff, tf) {
          let If = ff.create(this.view),
            bf = tf ? tf.dom : null;
          if (If.dom.classList.add("cm-tooltip"), ff.arrow && !If.dom.querySelector(".cm-tooltip > .cm-tooltip-arrow")) {
            let ff = document.createElement("div");
            ff.className = "cm-tooltip-arrow", If.dom.appendChild(ff)
          }
          return If.dom.style.position = this.position, If.dom.style.top = VL, If.dom.style.left = "0px", this.container.insertBefore(If.dom, bf), If.mount && If.mount(this.view), this.resizeObserver && this.resizeObserver.observe(If.dom), If
        }
        destroy() {
          var ff, tf, If;
          this.view.win.removeEventListener("resize", this.measureSoon);
          for (let bf of this.manager.tooltipViews) bf.dom.remove(), null === (ff = bf.destroy) || void 0 === ff || ff.call(bf);
          this.parent && this.container.remove(), null === (tf = this.resizeObserver) || void 0 === tf || tf.disconnect(), null === (If = this.intersectionObserver) || void 0 === If || If.disconnect(), clearTimeout(this.measureTimeout)
        }
        readMeasure() {
          let ff = 1,
            tf = 1,
            If = !1;
          if ("fixed" == this.position && this.manager.tooltipViews.length) {
            let {
              dom: ff
            } = this.manager.tooltipViews[0];
            if (kf.safari) {
              let tf = ff.getBoundingClientRect();
              If = Math.abs(tf.top + 1e4) > 1 || Math.abs(tf.left) > 1
            } else If = !!ff.offsetParent && ff.offsetParent != this.container.ownerDocument.body
          }
          if (If || "absolute" == this.position)
            if (this.parent) {
              let If = this.parent.getBoundingClientRect();
              If.width && If.height && (ff = If.width / this.parent.offsetWidth, tf = If.height / this.parent.offsetHeight)
            } else({
              scaleX: ff,
              scaleY: tf
            } = this.view.viewState);
          let bf = this.view.scrollDOM.getBoundingClientRect(),
            ef = cI(this.view);
          return {
            visible: {
              left: bf.left + ef.left,
              top: bf.top + ef.top,
              right: bf.right - ef.right,
              bottom: bf.bottom - ef.bottom
            },
            parent: this.parent ? this.container.getBoundingClientRect() : this.view.dom.getBoundingClientRect(),
            pos: this.manager.tooltips.map(((ff, tf) => {
              let If = this.manager.tooltipViews[tf];
              return If.getCoords ? If.getCoords(ff.pos) : this.view.coordsAtPos(ff.pos)
            })),
            size: this.manager.tooltipViews.map((ff => {
              let {
                dom: tf
              } = ff;
              return tf.getBoundingClientRect()
            })),
            space: this.view.state.facet(PL).tooltipSpace(this.view),
            scaleX: ff,
            scaleY: tf,
            makeAbsolute: If
          }
        }
        writeMeasure(ff) {
          var tf;
          if (ff.makeAbsolute) {
            this.madeAbsolute = !0, this.position = "absolute";
            for (let ff of this.manager.tooltipViews) ff.dom.style.position = "absolute"
          }
          let {
            visible: If,
            space: bf,
            scaleX: ef,
            scaleY: Lf
          } = ff, nf = [];
          for (let Ef = 0; Ef < this.manager.tooltips.length; Ef++) {
            let af = this.manager.tooltips[Ef],
              df = this.manager.tooltipViews[Ef],
              {
                dom: sf
              } = df,
              Df = ff.pos[Ef],
              zf = ff.size[Ef];
            if (!Df || !1 !== af.clip && (Df.bottom <= Math.max(If.top, bf.top) || Df.top >= Math.min(If.bottom, bf.bottom) || Df.right < Math.max(If.left, bf.left) - .1 || Df.left > Math.min(If.right, bf.right) + .1)) {
              sf.style.top = VL;
              continue
            }
            let uf = af.arrow ? df.dom.querySelector(".cm-tooltip-arrow") : null,
              Xf = uf ? 7 : 0,
              of = zf.right - zf.left,
              Cf = null !== (tf = yL.get(df)) && void 0 !== tf ? tf : zf.bottom - zf.top,
              wf = df.offset || NL,
              Uf = this.view.textDirection == Dt.LTR,
              Jf = zf.width > bf.right - bf.left ? Uf ? bf.left : bf.right - zf.width : Uf ? Math.max(bf.left, Math.min(Df.left - (uf ? 14 : 0) + wf.x, bf.right - of)) : Math.min(Math.max(bf.left, Df.left - of + (uf ? 14 : 0) - wf.x), bf.right - of),
              rf = this.above[Ef];
            !af.strictSide && (rf ? Df.top - Cf - Xf - wf.y < bf.top : Df.bottom + Cf + Xf + wf.y > bf.bottom) && rf == bf.bottom - Df.bottom > Df.top - bf.top && (rf = this.above[Ef] = !rf);
            let Tf = (rf ? Df.top - bf.top : bf.bottom - Df.bottom) - Xf;
            if (Tf < Cf && !1 !== df.resize) {
              if (Tf < this.view.defaultLineHeight) {
                sf.style.top = VL;
                continue
              }
              yL.set(df, Cf), sf.style.height = (Cf = Tf) / Lf + "px"
            } else sf.style.height && (sf.style.height = "");
            let Of = rf ? Df.top - Cf - Xf - wf.y : Df.bottom + Xf + wf.y,
              kf = Jf + of;
            if (!0 !== df.overlap)
              for (let ff of nf) ff.left < kf && ff.right > Jf && ff.top < Of + Cf && ff.bottom > Of && (Of = rf ? ff.top - Cf - 2 - Xf : ff.bottom + Xf + 2);
            if ("absolute" == this.position ? (sf.style.top = (Of - ff.parent.top) / Lf + "px", hL(sf, (Jf - ff.parent.left) / ef)) : (sf.style.top = Of / Lf + "px", hL(sf, Jf / ef)), uf) {
              let ff = Df.left + (Uf ? wf.x : -wf.x) - (Jf + 14 - 7);
              uf.style.left = ff / ef + "px"
            }!0 !== df.overlap && nf.push({
              left: Jf,
              top: Of,
              right: kf,
              bottom: Of + Cf
            }), sf.classList.toggle("cm-tooltip-above", rf), sf.classList.toggle("cm-tooltip-below", !rf), df.positioned && df.positioned(ff.space)
          }
        }
        maybeMeasure() {
          if (this.manager.tooltips.length && (this.view.inView && this.view.requestMeasure(this.measureReq), this.inView != this.view.inView && (this.inView = this.view.inView, !this.inView)))
            for (let ff of this.manager.tooltipViews) ff.dom.style.top = VL
        }
      }, {
        eventObservers: {
          scroll() {
            this.maybeMeasure()
          }
        }
      });

    function hL(ff, tf) {
      let If = parseInt(ff.style.left, 10);
      (isNaN(If) || Math.abs(tf - If) > 1) && (ff.style.left = tf + "px")
    }
    const vL = Qe.baseTheme({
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
      NL = {
        x: 0,
        y: 0
      },
      GL = bf.p.define({
        enables: [mL, vL]
      }),
      ZL = bf.p.define({
        combine: ff => ff.reduce(((ff, tf) => ff.concat(tf)), [])
      });
    class xL {
      static create(ff) {
        return new xL(ff)
      }
      constructor(ff) {
        this.view = ff, this.mounted = !1, this.dom = document.createElement("div"), this.dom.classList.add("cm-tooltip-hover"), this.manager = new jL(ff, ZL, ((ff, tf) => this.createHostedView(ff, tf)), (ff => ff.dom.remove()))
      }
      createHostedView(ff, tf) {
        let If = ff.create(this.view);
        return If.dom.classList.add("cm-tooltip-section"), this.dom.insertBefore(If.dom, tf ? tf.dom.nextSibling : this.dom.firstChild), this.mounted && If.mount && If.mount(this.view), If
      }
      mount(ff) {
        for (let tf of this.manager.tooltipViews) tf.mount && tf.mount(ff);
        this.mounted = !0
      }
      positioned(ff) {
        for (let tf of this.manager.tooltipViews) tf.positioned && tf.positioned(ff)
      }
      update(ff) {
        this.manager.update(ff)
      }
      destroy() {
        var ff;
        for (let tf of this.manager.tooltipViews) null === (ff = tf.destroy) || void 0 === ff || ff.call(tf)
      }
      passProp(ff) {
        let tf;
        for (let If of this.manager.tooltipViews) {
          let bf = If[ff];
          if (void 0 !== bf)
            if (void 0 === tf) tf = bf;
            else if (tf !== bf) return
        }
        return tf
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
    const iL = GL.compute([ZL], (ff => {
      let tf = ff.facet(ZL);
      return 0 === tf.length ? null : {
        pos: Math.min(...tf.map((ff => ff.pos))),
        end: Math.max(...tf.map((ff => {
          var tf;
          return null !== (tf = ff.end) && void 0 !== tf ? tf : ff.pos
        }))),
        create: xL.create,
        above: tf[0].above,
        arrow: tf.some((ff => ff.arrow))
      }
    }));
    class ML {
      constructor(ff, tf, If, bf, ef) {
        this.view = ff, this.source = tf, this.field = If, this.setHover = bf, this.hoverTime = ef, this.hoverTimeout = -1, this.restartTimeout = -1, this.pending = null, this.lastMove = {
          x: 0,
          y: 0,
          target: ff.dom,
          time: 0
        }, this.checkHover = this.checkHover.bind(this), ff.dom.addEventListener("mouseleave", this.mouseleave = this.mouseleave.bind(this)), ff.dom.addEventListener("mousemove", this.mousemove = this.mousemove.bind(this))
      }
      update() {
        this.pending && (this.pending = null, clearTimeout(this.restartTimeout), this.restartTimeout = setTimeout((() => this.startHover()), 20))
      }
      get active() {
        return this.view.state.field(this.field)
      }
      checkHover() {
        if (this.hoverTimeout = -1, this.active.length) return;
        let ff = Date.now() - this.lastMove.time;
        ff < this.hoverTime ? this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime - ff) : this.startHover()
      }
      startHover() {
        clearTimeout(this.restartTimeout);
        let {
          view: ff,
          lastMove: tf
        } = this, If = ff.docView.tile.nearest(tf.target);
        if (!If) return;
        let bf, ef = 1;
        if (If.isWidget()) bf = If.posAtStart;
        else {
          if (bf = ff.posAtCoords(tf), null == bf) return;
          let If = ff.coordsAtPos(bf);
          if (!If || tf.y < If.top || tf.y > If.bottom || tf.x < If.left - ff.defaultCharacterWidth || tf.x > If.right + ff.defaultCharacterWidth) return;
          let Lf = ff.bidiSpans(ff.state.doc.lineAt(bf)).find((ff => ff.from <= bf && ff.to >= bf)),
            nf = Lf && Lf.dir == Dt.RTL ? -1 : 1;
          ef = tf.x < If.left ? -nf : nf
        }
        let Lf = this.source(ff, bf, ef);
        if (null === Lf || void 0 === Lf ? void 0 : Lf.then) {
          let tf = this.pending = {
            pos: bf
          };
          Lf.then((If => {
            this.pending == tf && (this.pending = null, !If || Array.isArray(If) && !If.length || ff.dispatch({
              effects: this.setHover.of(Array.isArray(If) ? If : [If])
            }))
          }), (tf => qt(ff.state, tf, "hover tooltip")))
        } else !Lf || Array.isArray(Lf) && !Lf.length || ff.dispatch({
          effects: this.setHover.of(Array.isArray(Lf) ? Lf : [Lf])
        })
      }
      get tooltip() {
        let ff = this.view.plugin(mL),
          tf = ff ? ff.manager.tooltips.findIndex((ff => ff.create == xL.create)) : -1;
        return tf > -1 ? ff.manager.tooltipViews[tf] : null
      }
      mousemove(ff) {
        var tf, If;
        this.lastMove = {
          x: ff.clientX,
          y: ff.clientY,
          target: ff.target,
          time: Date.now()
        }, this.hoverTimeout < 0 && (this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime));
        let {
          active: bf,
          tooltip: ef
        } = this;
        if (bf.length && ef && ! function(ff, tf) {
            let If, {
              left: bf,
              right: ef,
              top: Lf,
              bottom: nf
            } = ff.getBoundingClientRect();
            if (If = ff.querySelector(".cm-tooltip-arrow")) {
              let ff = If.getBoundingClientRect();
              Lf = Math.min(ff.top, Lf), nf = Math.max(ff.bottom, nf)
            }
            return tf.clientX >= bf - WL && tf.clientX <= ef + WL && tf.clientY >= Lf - WL && tf.clientY <= nf + WL
          }(ef.dom, ff) || this.pending) {
          let {
            pos: ef
          } = bf[0] || this.pending, Lf = null !== (If = null === (tf = bf[0]) || void 0 === tf ? void 0 : tf.end) && void 0 !== If ? If : ef;
          (ef == Lf ? this.view.posAtCoords(this.lastMove) == ef : function(ff, tf, If, bf, ef) {
            let Lf = ff.scrollDOM.getBoundingClientRect(),
              nf = ff.documentTop + ff.documentPadding.top + ff.contentHeight;
            if (Lf.left > bf || Lf.right < bf || Lf.top > ef || Math.min(Lf.bottom, nf) < ef) return !1;
            let Ef = ff.posAtCoords({
              x: bf,
              y: ef
            }, !1);
            return Ef >= tf && Ef <= If
          }(this.view, ef, Lf, ff.clientX, ff.clientY)) || (this.view.dispatch({
            effects: this.setHover.of([])
          }), this.pending = null)
        }
      }
      mouseleave(ff) {
        clearTimeout(this.hoverTimeout), this.hoverTimeout = -1;
        let {
          active: tf
        } = this;
        if (tf.length) {
          let {
            tooltip: tf
          } = this;
          tf && tf.dom.contains(ff.relatedTarget) ? this.watchTooltipLeave(tf.dom) : this.view.dispatch({
            effects: this.setHover.of([])
          })
        }
      }
      watchTooltipLeave(ff) {
        let tf = If => {
          ff.removeEventListener("mouseleave", tf), this.active.length && !this.view.dom.contains(If.relatedTarget) && this.view.dispatch({
            effects: this.setHover.of([])
          })
        };
        ff.addEventListener("mouseleave", tf)
      }
      destroy() {
        clearTimeout(this.hoverTimeout), clearTimeout(this.restartTimeout), this.view.dom.removeEventListener("mouseleave", this.mouseleave), this.view.dom.removeEventListener("mousemove", this.mousemove)
      }
    }
    const WL = 4;

    function qL(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        If = bf.F.define(),
        ef = bf.G.define({
          create: () => [],
          update(ff, ef) {
            if (ff.length && (tf.hideOnChange && (ef.docChanged || ef.selection) ? ff = [] : tf.hideOn && (ff = ff.filter((ff => !tf.hideOn(ef, ff)))), ef.docChanged)) {
              let tf = [];
              for (let If of ff) {
                let ff = ef.changes.mapPos(If.pos, -1, bf.q.TrackDel);
                if (null != ff) {
                  let bf = Object.assign(Object.create(null), If);
                  bf.pos = ff, null != bf.end && (bf.end = ef.changes.mapPos(bf.end)), tf.push(bf)
                }
              }
              ff = tf
            }
            for (let tf of ef.effects) tf.is(If) && (ff = tf.value), tf.is(pL) && (ff = []);
            return ff
          },
          provide: ff => ZL.from(ff)
        });
      return {
        active: ef,
        extension: [ef, Ht.define((bf => new ML(bf, ff, ef, If, tf.hoverTime || 300))), iL]
      }
    }

    function gL(ff, tf) {
      let If = ff.plugin(mL);
      if (!If) return null;
      let bf = If.manager.tooltips.indexOf(tf);
      return bf < 0 ? null : If.manager.tooltipViews[bf]
    }
    const pL = bf.F.define();
    const FL = bf.p.define({
      combine(ff) {
        let tf, If;
        for (let bf of ff) tf = tf || bf.topContainer, If = If || bf.bottomContainer;
        return {
          topContainer: tf,
          bottomContainer: If
        }
      }
    });

    function HL(ff, tf) {
      let If = ff.plugin(fn),
        bf = If ? If.specs.indexOf(tf) : -1;
      return bf > -1 ? If.panels[bf] : null
    }
    const fn = Ht.fromClass(class {
      constructor(ff) {
        this.input = ff.state.facet(bn), this.specs = this.input.filter((ff => ff)), this.panels = this.specs.map((tf => tf(ff)));
        let tf = ff.state.facet(FL);
        this.top = new tn(ff, !0, tf.topContainer), this.bottom = new tn(ff, !1, tf.bottomContainer), this.top.sync(this.panels.filter((ff => ff.top))), this.bottom.sync(this.panels.filter((ff => !ff.top)));
        for (let If of this.panels) If.dom.classList.add("cm-panel"), If.mount && If.mount()
      }
      update(ff) {
        let tf = ff.state.facet(FL);
        this.top.container != tf.topContainer && (this.top.sync([]), this.top = new tn(ff.view, !0, tf.topContainer)), this.bottom.container != tf.bottomContainer && (this.bottom.sync([]), this.bottom = new tn(ff.view, !1, tf.bottomContainer)), this.top.syncClasses(), this.bottom.syncClasses();
        let If = ff.state.facet(bn);
        if (If != this.input) {
          let tf = If.filter((ff => ff)),
            bf = [],
            ef = [],
            Lf = [],
            nf = [];
          for (let If of tf) {
            let tf, Ef = this.specs.indexOf(If);
            Ef < 0 ? (tf = If(ff.view), nf.push(tf)) : (tf = this.panels[Ef], tf.update && tf.update(ff)), bf.push(tf), (tf.top ? ef : Lf).push(tf)
          }
          this.specs = tf, this.panels = bf, this.top.sync(ef), this.bottom.sync(Lf);
          for (let ff of nf) ff.dom.classList.add("cm-panel"), ff.mount && ff.mount()
        } else
          for (let bf of this.panels) bf.update && bf.update(ff)
      }
      destroy() {
        this.top.sync([]), this.bottom.sync([])
      }
    }, {
      provide: ff => Qe.scrollMargins.of((tf => {
        let If = tf.plugin(ff);
        return If && {
          top: If.top.scrollMargin(),
          bottom: If.bottom.scrollMargin()
        }
      }))
    });
    class tn {
      constructor(ff, tf, If) {
        this.view = ff, this.top = tf, this.container = If, this.dom = void 0, this.classes = "", this.panels = [], this.syncClasses()
      }
      sync(ff) {
        for (let tf of this.panels) tf.destroy && ff.indexOf(tf) < 0 && tf.destroy();
        this.panels = ff, this.syncDOM()
      }
      syncDOM() {
        if (0 == this.panels.length) return void(this.dom && (this.dom.remove(), this.dom = void 0));
        if (!this.dom) {
          this.dom = document.createElement("div"), this.dom.className = this.top ? "cm-panels cm-panels-top" : "cm-panels cm-panels-bottom", this.dom.style[this.top ? "top" : "bottom"] = "0";
          let ff = this.container || this.view.dom;
          ff.insertBefore(this.dom, this.top ? ff.firstChild : null)
        }
        let ff = this.dom.firstChild;
        for (let tf of this.panels)
          if (tf.dom.parentNode == this.dom) {
            for (; ff != tf.dom;) ff = In(ff);
            ff = ff.nextSibling
          } else this.dom.insertBefore(tf.dom, ff);
        for (; ff;) ff = In(ff)
      }
      scrollMargin() {
        return !this.dom || this.container ? 0 : Math.max(0, this.top ? this.dom.getBoundingClientRect().bottom - Math.max(0, this.view.scrollDOM.getBoundingClientRect().top) : Math.min(innerHeight, this.view.scrollDOM.getBoundingClientRect().bottom) - this.dom.getBoundingClientRect().top)
      }
      syncClasses() {
        if (this.container && this.classes != this.view.themeClasses) {
          for (let ff of this.classes.split(" ")) ff && this.container.classList.remove(ff);
          for (let ff of (this.classes = this.view.themeClasses).split(" ")) ff && this.container.classList.add(ff)
        }
      }
    }

    function In(ff) {
      let tf = ff.nextSibling;
      return ff.remove(), tf
    }
    const bn = bf.p.define({
      enables: fn
    });

    function en(ff, tf) {
      let If, ef = new Promise((ff => If = ff)),
        Lf = ff => function(ff, tf, If) {
          let bf = tf.content ? tf.content(ff, (() => nf(null))) : null;
          if (!bf) {
            if (bf = (0, Df.c)("form"), tf.input) {
              let ff = (0, Df.c)("input", tf.input);
              /^(text|password|number|email|tel|url)$/.test(ff.type) && ff.classList.add("cm-textfield"), ff.name || (ff.name = "input"), bf.appendChild((0, Df.c)("label", (tf.label || "") + ": ", ff))
            } else bf.appendChild(document.createTextNode(tf.label || ""));
            bf.appendChild(document.createTextNode(" ")), bf.appendChild((0, Df.c)("button", {
              class: "cm-button",
              type: "submit"
            }, tf.submitLabel || "OK"))
          }
          let ef = "FORM" == bf.nodeName ? [bf] : bf.querySelectorAll("form");
          for (let Ef = 0; Ef < ef.length; Ef++) {
            let ff = ef[Ef];
            ff.addEventListener("keydown", (tf => {
              27 == tf.keyCode ? (tf.preventDefault(), nf(null)) : 13 == tf.keyCode && (tf.preventDefault(), nf(ff))
            })), ff.addEventListener("submit", (tf => {
              tf.preventDefault(), nf(ff)
            }))
          }
          let Lf = (0, Df.c)("div", bf, (0, Df.c)("button", {
            onclick: () => nf(null),
            "aria-label": ff.state.phrase("close"),
            class: "cm-dialog-close",
            type: "button"
          }, ["\xd7"]));
          tf.class && (Lf.className = tf.class);

          function nf(tf) {
            Lf.contains(Lf.ownerDocument.activeElement) && ff.focus(), If(tf)
          }
          return Lf.classList.add("cm-dialog"), {
            dom: Lf,
            top: tf.top,
            mount: () => {
              if (tf.focus) {
                let ff;
                ff = "string" == typeof tf.focus ? bf.querySelector(tf.focus) : bf.querySelector("input") || bf.querySelector("button"), ff && "select" in ff ? ff.select() : ff && "focus" in ff && ff.focus()
              }
            }
          }
        }(ff, tf, If);
      ff.state.field(Ln, !1) ? ff.dispatch({
        effects: nn.of(Lf)
      }) : ff.dispatch({
        effects: bf.F.appendConfig.of(Ln.init((() => [Lf])))
      });
      let nf = En.of(Lf);
      return {
        close: nf,
        result: ef.then((tf => ((ff.win.queueMicrotask || (tf => ff.win.setTimeout(tf, 10)))((() => {
          ff.state.field(Ln).indexOf(Lf) > -1 && ff.dispatch({
            effects: nf
          })
        })), tf)))
      }
    }
    const Ln = bf.G.define({
        create: () => [],
        update(ff, tf) {
          for (let If of tf.effects) If.is(nn) ? ff = [If.value].concat(ff) : If.is(En) && (ff = ff.filter((ff => ff != If.value)));
          return ff
        },
        provide: ff => bn.computeN([ff], (tf => tf.field(ff)))
      }),
      nn = bf.F.define(),
      En = bf.F.define();
    class an extends bf.C {
      compare(ff) {
        return this == ff || this.constructor == ff.constructor && this.eq(ff)
      }
      eq(ff) {
        return !1
      }
      destroy(ff) {}
    }
    an.prototype.elementClass = "", an.prototype.toDOM = void 0, an.prototype.mapMode = bf.q.TrackBefore, an.prototype.startSide = an.prototype.endSide = -1, an.prototype.point = !0;
    const dn = bf.p.define(),
      cn = bf.p.define(),
      sn = {
        class: "",
        renderEmptyElements: !1,
        elementStyle: "",
        markers: () => bf.y.empty,
        lineMarker: () => null,
        widgetMarker: () => null,
        lineMarkerChange: null,
        initialSpacer: null,
        updateSpacer: null,
        domEventHandlers: {},
        side: "before"
      },
      Dn = bf.p.define();

    function zn(ff) {
      return [Xn(), Dn.of({
        ...sn,
        ...ff
      })]
    }
    const un = bf.p.define({
      combine: ff => ff.some((ff => ff))
    });

    function Xn(ff) {
      let tf = [Cn];
      return ff && !1 === ff.fixed && tf.push(un.of(!0)), tf
    }
    const Cn = Ht.fromClass(class {
      constructor(ff) {
        this.view = ff, this.domAfter = null, this.prevViewport = ff.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.gutters = ff.state.facet(Dn).map((tf => new rn(ff, tf))), this.fixed = !ff.state.facet(un);
        for (let tf of this.gutters) "after" == tf.config.side ? this.getDOMAfter().appendChild(tf.dom) : this.dom.appendChild(tf.dom);
        this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), ff.scrollDOM.insertBefore(this.dom, ff.contentDOM)
      }
      getDOMAfter() {
        return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domAfter.style.position = this.fixed ? "sticky" : "", this.view.scrollDOM.appendChild(this.domAfter)), this.domAfter
      }
      update(ff) {
        if (this.updateGutters(ff)) {
          let tf = this.prevViewport,
            If = ff.view.viewport,
            bf = Math.min(tf.to, If.to) - Math.max(tf.from, If.from);
          this.syncGutters(bf < .8 * (If.to - If.from))
        }
        if (ff.geometryChanged) {
          let ff = this.view.contentHeight / this.view.scaleY + "px";
          this.dom.style.minHeight = ff, this.domAfter && (this.domAfter.style.minHeight = ff)
        }
        this.view.state.facet(un) != !this.fixed && (this.fixed = !this.fixed, this.dom.style.position = this.fixed ? "sticky" : "", this.domAfter && (this.domAfter.style.position = this.fixed ? "sticky" : "")), this.prevViewport = ff.view.viewport
      }
      syncGutters(ff) {
        let tf = this.dom.nextSibling;
        ff && (this.dom.remove(), this.domAfter && this.domAfter.remove());
        let If = bf.y.iter(this.view.state.facet(dn), this.view.viewport.from),
          ef = [],
          Lf = this.gutters.map((ff => new Jn(ff, this.view.viewport, -this.view.documentPadding.top)));
        for (let bf of this.view.viewportLineBlocks)
          if (ef.length && (ef = []), Array.isArray(bf.type)) {
            let ff = !0;
            for (let tf of bf.type)
              if (tf.type == Sf.Text && ff) {
                Un(If, ef, tf.from);
                for (let ff of Lf) ff.line(this.view, tf, ef);
                ff = !1
              } else if (tf.widget)
              for (let ff of Lf) ff.widget(this.view, tf)
          } else if (bf.type == Sf.Text) {
          Un(If, ef, bf.from);
          for (let ff of Lf) ff.line(this.view, bf, ef)
        } else if (bf.widget)
          for (let ff of Lf) ff.widget(this.view, bf);
        for (let bf of Lf) bf.finish();
        ff && (this.view.scrollDOM.insertBefore(this.dom, tf), this.domAfter && this.view.scrollDOM.appendChild(this.domAfter))
      }
      updateGutters(ff) {
        let tf = ff.startState.facet(Dn),
          If = ff.state.facet(Dn),
          ef = ff.docChanged || ff.heightChanged || ff.viewportChanged || !bf.y.eq(ff.startState.facet(dn), ff.state.facet(dn), ff.view.viewport.from, ff.view.viewport.to);
        if (tf == If)
          for (let bf of this.gutters) bf.update(ff) && (ef = !0);
        else {
          ef = !0;
          let bf = [];
          for (let ef of If) {
            let If = tf.indexOf(ef);
            If < 0 ? bf.push(new rn(this.view, ef)) : (this.gutters[If].update(ff), bf.push(this.gutters[If]))
          }
          for (let ff of this.gutters) ff.dom.remove(), bf.indexOf(ff) < 0 && ff.destroy();
          for (let ff of bf) "after" == ff.config.side ? this.getDOMAfter().appendChild(ff.dom) : this.dom.appendChild(ff.dom);
          this.gutters = bf
        }
        return ef
      }
      destroy() {
        for (let ff of this.gutters) ff.destroy();
        this.dom.remove(), this.domAfter && this.domAfter.remove()
      }
    }, {
      provide: ff => Qe.scrollMargins.of((tf => {
        let If = tf.plugin(ff);
        if (!If || 0 == If.gutters.length || !If.fixed) return null;
        let bf = If.dom.offsetWidth * tf.scaleX,
          ef = If.domAfter ? If.domAfter.offsetWidth * tf.scaleX : 0;
        return tf.textDirection == Dt.LTR ? {
          left: bf,
          right: ef
        } : {
          right: bf,
          left: ef
        }
      }))
    });

    function wn(ff) {
      return Array.isArray(ff) ? ff : [ff]
    }

    function Un(ff, tf, If) {
      for (; ff.value && ff.from <= If;) ff.from == If && tf.push(ff.value), ff.next()
    }
    class Jn {
      constructor(ff, tf, If) {
        this.gutter = ff, this.height = If, this.i = 0, this.cursor = bf.y.iter(ff.markers, tf.from)
      }
      addElement(ff, tf, If) {
        let {
          gutter: bf
        } = this, ef = (tf.top - this.height) / ff.scaleY, Lf = tf.height / ff.scaleY;
        if (this.i == bf.elements.length) {
          let tf = new Tn(ff, Lf, ef, If);
          bf.elements.push(tf), bf.dom.appendChild(tf.dom)
        } else bf.elements[this.i].update(ff, Lf, ef, If);
        this.height = tf.bottom, this.i++
      }
      line(ff, tf, If) {
        let bf = [];
        Un(this.cursor, bf, tf.from), If.length && (bf = bf.concat(If));
        let ef = this.gutter.config.lineMarker(ff, tf, bf);
        ef && bf.unshift(ef);
        let Lf = this.gutter;
        (0 != bf.length || Lf.config.renderEmptyElements) && this.addElement(ff, tf, bf)
      }
      widget(ff, tf) {
        let If = this.gutter.config.widgetMarker(ff, tf.widget, tf),
          bf = If ? [If] : null;
        for (let ef of ff.state.facet(cn)) {
          let If = ef(ff, tf.widget, tf);
          If && (bf || (bf = [])).push(If)
        }
        bf && this.addElement(ff, tf, bf)
      }
      finish() {
        let ff = this.gutter;
        for (; ff.elements.length > this.i;) {
          let tf = ff.elements.pop();
          ff.dom.removeChild(tf.dom), tf.destroy()
        }
      }
    }
    class rn {
      constructor(ff, tf) {
        this.view = ff, this.config = tf, this.elements = [], this.spacer = null, this.dom = document.createElement("div"), this.dom.className = "cm-gutter" + (this.config.class ? " " + this.config.class : "");
        for (let If in tf.domEventHandlers) this.dom.addEventListener(If, (bf => {
          let ef, Lf = bf.target;
          if (Lf != this.dom && this.dom.contains(Lf)) {
            for (; Lf.parentNode != this.dom;) Lf = Lf.parentNode;
            let ff = Lf.getBoundingClientRect();
            ef = (ff.top + ff.bottom) / 2
          } else ef = bf.clientY;
          let nf = ff.lineBlockAtHeight(ef - ff.documentTop);
          tf.domEventHandlers[If](ff, nf, bf) && bf.preventDefault()
        }));
        this.markers = wn(tf.markers(ff)), tf.initialSpacer && (this.spacer = new Tn(ff, 0, 0, [tf.initialSpacer(ff)]), this.dom.appendChild(this.spacer.dom), this.spacer.dom.style.cssText += "visibility: hidden; pointer-events: none")
      }
      update(ff) {
        let tf = this.markers;
        if (this.markers = wn(this.config.markers(ff.view)), this.spacer && this.config.updateSpacer) {
          let tf = this.config.updateSpacer(this.spacer.markers[0], ff);
          tf != this.spacer.markers[0] && this.spacer.update(ff.view, 0, 0, [tf])
        }
        let If = ff.view.viewport;
        return !bf.y.eq(this.markers, tf, If.from, If.to) || !!this.config.lineMarkerChange && this.config.lineMarkerChange(ff)
      }
      destroy() {
        for (let ff of this.elements) ff.destroy()
      }
    }
    class Tn {
      constructor(ff, tf, If, bf) {
        this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement("div"), this.dom.className = "cm-gutterElement", this.update(ff, tf, If, bf)
      }
      update(ff, tf, If, bf) {
        this.height != tf && (this.height = tf, this.dom.style.height = tf + "px"), this.above != If && (this.dom.style.marginTop = (this.above = If) ? If + "px" : ""),
          function(ff, tf) {
            if (ff.length != tf.length) return !1;
            for (let If = 0; If < ff.length; If++)
              if (!ff[If].compare(tf[If])) return !1;
            return !0
          }(this.markers, bf) || this.setMarkers(ff, bf)
      }
      setMarkers(ff, tf) {
        let If = "cm-gutterElement",
          bf = this.dom.firstChild;
        for (let ef = 0, Lf = 0;;) {
          let nf = Lf,
            Ef = ef < tf.length ? tf[ef++] : null,
            af = !1;
          if (Ef) {
            let ff = Ef.elementClass;
            ff && (If += " " + ff);
            for (let tf = Lf; tf < this.markers.length; tf++)
              if (this.markers[tf].compare(Ef)) {
                nf = tf, af = !0;
                break
              }
          } else nf = this.markers.length;
          for (; Lf < nf;) {
            let ff = this.markers[Lf++];
            if (ff.toDOM) {
              ff.destroy(bf);
              let tf = bf.nextSibling;
              bf.remove(), bf = tf
            }
          }
          if (!Ef) break;
          Ef.toDOM && (af ? bf = bf.nextSibling : this.dom.insertBefore(Ef.toDOM(ff), bf)), af && Lf++
        }
        this.dom.className = If, this.markers = tf
      }
      destroy() {
        this.setMarkers(null, [])
      }
    }
    const On = bf.p.define(),
      kn = bf.p.define(),
      Kn = bf.p.define({
        combine: ff => (0, bf.R)(ff, {
          formatNumber: String,
          domEventHandlers: {}
        }, {
          domEventHandlers(ff, tf) {
            let If = Object.assign({}, ff);
            for (let bf in tf) {
              let ff = If[bf],
                ef = tf[bf];
              If[bf] = ff ? (tf, If, bf) => ff(tf, If, bf) || ef(tf, If, bf) : ef
            }
            return If
          }
        })
      });
    class Bn extends an {
      constructor(ff) {
        super(), this.number = ff
      }
      eq(ff) {
        return this.number == ff.number
      }
      toDOM() {
        return document.createTextNode(this.number)
      }
    }

    function Qn(ff, tf) {
      return ff.state.facet(Kn).formatNumber(tf, ff.state)
    }
    const Yn = Dn.compute([Kn], (ff => ({
      class: "cm-lineNumbers",
      renderEmptyElements: !1,
      markers: ff => ff.state.facet(On),
      lineMarker: (ff, tf, If) => If.some((ff => ff.toDOM)) ? null : new Bn(Qn(ff, ff.state.doc.lineAt(tf.from).number)),
      widgetMarker: (ff, tf, If) => {
        for (let bf of ff.state.facet(kn)) {
          let ef = bf(ff, tf, If);
          if (ef) return ef
        }
        return null
      },
      lineMarkerChange: ff => ff.startState.facet(Kn) != ff.state.facet(Kn),
      initialSpacer: ff => new Bn(Qn(ff, Sn(ff.state.doc.lines))),
      updateSpacer(ff, tf) {
        let If = Qn(tf.view, Sn(tf.view.state.doc.lines));
        return If == ff.number ? ff : new Bn(If)
      },
      domEventHandlers: ff.facet(Kn).domEventHandlers,
      side: "before"
    })));

    function An() {
      let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Kn.of(ff), Xn(), Yn]
    }

    function Sn(ff) {
      let tf = 9;
      for (; tf < ff;) tf = 10 * tf + 9;
      return tf
    }
    const Vn = new class extends an {
        constructor() {
          super(...arguments), this.elementClass = "cm-activeLineGutter"
        }
      },
      jn = dn.compute(["selection"], (ff => {
        let tf = [],
          If = -1;
        for (let bf of ff.selection.zD) {
          let ef = ff.doc.lineAt(bf.head).from;
          ef > If && (If = ef, tf.push(Vn.range(ef)))
        }
        return bf.y.of(tf)
      }));

    function Rn() {
      return jn
    }
  },
  53284: (ff, tf, If) => {
    If.d(tf, {
      b: () => bf,
      f: () => uf,
      j: () => nf,
      l: () => sf,
      o: () => df,
      r: () => jf,
      s: () => Pf,
      t: () => Rf,
      v: () => Xf
    });
    const bf = 1024;
    let ef = 0;
    class Lf {
      constructor(ff, tf) {
        this.from = ff, this.to = tf
      }
    }
    class nf {
      constructor() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.id = ef++, this.perNode = !!ff.perNode, this.deserialize = ff.deserialize || (() => {
          throw new Error("This node type doesn't define a deserialize function")
        }), this.combine = ff.combine || null
      }
      add(ff) {
        if (this.perNode) throw new RangeError("Can't add per-node props to node types");
        return "function" != typeof ff && (ff = df.match(ff)), tf => {
          let If = ff(tf);
          return void 0 === If ? null : [this, If]
        }
      }
    }
    nf.closedBy = new nf({
      deserialize: ff => ff.split(" ")
    }), nf.openedBy = new nf({
      deserialize: ff => ff.split(" ")
    }), nf.group = new nf({
      deserialize: ff => ff.split(" ")
    }), nf.isolate = new nf({
      deserialize: ff => {
        if (ff && "rtl" != ff && "ltr" != ff && "auto" != ff) throw new RangeError("Invalid value for isolate: " + ff);
        return ff || "auto"
      }
    }), nf.contextHash = new nf({
      perNode: !0
    }), nf.lookAhead = new nf({
      perNode: !0
    }), nf.mounted = new nf({
      perNode: !0
    });
    class Ef {
      constructor(ff, tf, If) {
        let bf = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.tree = ff, this.overlay = tf, this.parser = If, this.bracketed = bf
      }
      static get(ff) {
        return ff && ff.props && ff.props[nf.mounted.id]
      }
    }
    const af = Object.create(null);
    class df {
      constructor(ff, tf, If) {
        let bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.name = ff, this.props = tf, this.id = If, this.flags = bf
      }
      static define(ff) {
        let tf = ff.props && ff.props.length ? Object.create(null) : af,
          If = (ff.top ? 1 : 0) | (ff.skipped ? 2 : 0) | (ff.error ? 4 : 0) | (null == ff.name ? 8 : 0),
          bf = new df(ff.name || "", tf, ff.id, If);
        if (ff.props)
          for (let ef of ff.props)
            if (Array.isArray(ef) || (ef = ef(bf)), ef) {
              if (ef[0].perNode) throw new RangeError("Can't store a per-node prop on a node type");
              tf[ef[0].id] = ef[1]
            } return bf
      }
      prop(ff) {
        return this.props[ff.id]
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
      is(ff) {
        if ("string" == typeof ff) {
          if (this.name == ff) return !0;
          let tf = this.prop(nf.group);
          return !!tf && tf.indexOf(ff) > -1
        }
        return this.id == ff
      }
      static match(ff) {
        let tf = Object.create(null);
        for (let If in ff)
          for (let bf of If.split(" ")) tf[bf] = ff[If];
        return ff => {
          for (let If = ff.prop(nf.group), bf = -1; bf < (If ? If.length : 0); bf++) {
            let ef = tf[bf < 0 ? ff.name : If[bf]];
            if (ef) return ef
          }
        }
      }
    }
    df.none = new df("", Object.create(null), 0, 8);
    class sf {
      constructor(ff) {
        this.types = ff;
        for (let tf = 0; tf < ff.length; tf++)
          if (ff[tf].id != tf) throw new RangeError("Node type ids should correspond to array positions when creating a node set")
      }
      extend() {
        let ff = [];
        for (var tf = arguments.length, If = new Array(tf), bf = 0; bf < tf; bf++) If[bf] = arguments[bf];
        for (let ef of this.types) {
          let tf = null;
          for (let ff of If) {
            let If = ff(ef);
            if (If) {
              tf || (tf = Object.assign({}, ef.props));
              let ff = If[1],
                bf = If[0];
              bf.combine && bf.id in tf && (ff = bf.combine(tf[bf.id], ff)), tf[bf.id] = ff
            }
          }
          ff.push(tf ? new df(ef.name, tf, ef.id, ef.flags) : ef)
        }
        return new sf(ff)
      }
    }
    const Df = new WeakMap,
      zf = new WeakMap;
    var uf;
    ! function(ff) {
      ff[ff.ExcludeBuffers = 1] = "ExcludeBuffers", ff[ff.IncludeAnonymous = 2] = "IncludeAnonymous", ff[ff.IgnoreMounts = 4] = "IgnoreMounts", ff[ff.IgnoreOverlays = 8] = "IgnoreOverlays", ff[ff.EnterBracketed = 16] = "EnterBracketed"
    }(uf || (uf = {}));
    class Xf {
      constructor(ff, tf, If, bf, ef) {
        if (this.type = ff, this.children = tf, this.positions = If, this.length = bf, this.props = null, ef && ef.length) {
          this.props = Object.create(null);
          for (let [ff, tf] of ef) this.props["number" == typeof ff ? ff : ff.id] = tf
        }
      }
      toString() {
        let ff = Ef.get(this);
        if (ff && !ff.overlay) return ff.tree.toString();
        let tf = "";
        for (let If of this.children) {
          let ff = If.toString();
          ff && (tf && (tf += ","), tf += ff)
        }
        return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (tf.length ? "(" + tf + ")" : "") : tf
      }
      cursor() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return new Qf(this.topNode, ff)
      }
      cursorAt(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          If = Df.get(this) || this.topNode,
          bf = new Qf(If);
        return bf.moveTo(ff, tf), Df.set(this, bf._tree), bf
      }
      get topNode() {
        return new rf(this, 0, 0, null)
      }
      resolve(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          If = Uf(Df.get(this) || this.topNode, ff, tf, !1);
        return Df.set(this, If), If
      }
      resolveInner(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          If = Uf(zf.get(this) || this.topNode, ff, tf, !0);
        return zf.set(this, If), If
      }
      resolveStack(ff) {
        return function(ff, tf, If) {
          let bf = ff.resolveInner(tf, If),
            ef = null;
          for (let Lf = bf instanceof rf ? bf : bf.context.parent; Lf; Lf = Lf.parent)
            if (Lf.index < 0) {
              let ff = Lf.parent;
              (ef || (ef = [bf])).push(ff.resolve(tf, If)), Lf = ff
            } else {
              let ff = Ef.get(Lf.tree);
              if (ff && ff.overlay && ff.overlay[0].from <= tf && ff.overlay[ff.overlay.length - 1].to >= tf) {
                let nf = new rf(ff.tree, ff.overlay[0].from + Lf.from, -1, Lf);
                (ef || (ef = [bf])).push(Uf(nf, tf, If, !1))
              }
            } return ef ? lf(ef) : bf
        }(this, ff, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0)
      }
      iterate(ff) {
        let {
          enter: tf,
          leave: If,
          from: bf = 0,
          to: ef = this.length
        } = ff, Lf = ff.mode || 0, nf = (Lf & uf.IncludeAnonymous) > 0;
        for (let Ef = this.cursor(Lf | uf.IncludeAnonymous);;) {
          let ff = !1;
          if (Ef.from <= ef && Ef.to >= bf && (!nf && Ef.type.isAnonymous || !1 !== tf(Ef))) {
            if (Ef.firstChild()) continue;
            ff = !0
          }
          for (; ff && If && (nf || !Ef.type.isAnonymous) && If(Ef), !Ef.nextSibling();) {
            if (!Ef.parent()) return;
            ff = !0
          }
        }
      }
      prop(ff) {
        return ff.perNode ? this.props ? this.props[ff.id] : void 0 : this.type.prop(ff)
      }
      get propValues() {
        let ff = [];
        if (this.props)
          for (let tf in this.props) ff.push([+tf, this.props[tf]]);
        return ff
      }
      balance() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return this.children.length <= 8 ? this : Vf(df.none, this.children, this.positions, 0, this.children.length, 0, this.length, ((ff, tf, If) => new Xf(this.type, ff, tf, If, this.propValues)), ff.makeTree || ((ff, tf, If) => new Xf(df.none, ff, tf, If)))
      }
      static build(ff) {
        return function(ff) {
          var tf;
          let {
            buffer: If,
            nodeSet: ef,
            maxBufferLength: Lf = bf,
            reused: Ef = [],
            minRepeatType: af = ef.types.length
          } = ff, df = Array.isArray(If) ? new of(If, If.length) : If, sf = ef.types, Df = 0, zf = 0;

          function uf(ff, tf, If, bf, nf, Xf) {
            let {
              id: of,
              start: kf,
              end: Kf,
              size: lf
            } = df, Bf = zf, Qf = Df;
            if (lf < 0) {
              if (df.next(), -1 == lf) {
                let tf = Ef[of];
                return If.push(tf), void bf.push(kf - ff)
              }
              if (-3 == lf) return void(Df = of);
              if (-4 == lf) return void(zf = of);
              throw new RangeError(`Unrecognized record size: ${lf}`)
            }
            let Yf, Af, Sf = sf[of],
              jf = kf - ff;
            if (Kf - kf <= Lf && (Af = Tf(df.pos - tf, nf))) {
              let tf = new Uint16Array(Af.size - Af.skip),
                If = df.pos - Af.size,
                bf = tf.length;
              for (; df.pos > If;) bf = Of(Af.start, tf, bf);
              Yf = new Cf(tf, Kf - Af.start, ef), jf = Af.start - ff
            } else {
              let ff = df.pos - lf;
              df.next();
              let tf = [],
                If = [],
                bf = of >= af ? of : -1,
                ef = 0,
                nf = Kf;
              for (; df.pos > ff;) bf >= 0 && df.id == bf && df.size >= 0 ? (df.end <= nf - Lf && (Jf(tf, If, kf, ef, df.end, nf, bf, Bf, Qf), ef = tf.length, nf = df.end), df.next()) : Xf > 2500 ? wf(kf, ff, tf, If) : uf(kf, ff, tf, If, bf, Xf + 1);
              if (bf >= 0 && ef > 0 && ef < tf.length && Jf(tf, If, kf, ef, kf, nf, bf, Bf, Qf), tf.reverse(), If.reverse(), bf > -1 && ef > 0) {
                let ff = Uf(Sf, Qf);
                Yf = Vf(Sf, tf, If, 0, tf.length, 0, Kf - kf, ff, ff)
              } else Yf = rf(Sf, tf, If, Kf - kf, Bf - Kf, Qf)
            }
            If.push(Yf), bf.push(jf)
          }

          function wf(ff, tf, If, bf) {
            let nf = [],
              Ef = 0,
              af = -1;
            for (; df.pos > tf;) {
              let {
                id: ff,
                start: tf,
                end: If,
                size: bf
              } = df;
              if (bf > 4) df.next();
              else {
                if (af > -1 && tf < af) break;
                af < 0 && (af = If - Lf), nf.push(ff, tf, If), Ef++, df.next()
              }
            }
            if (Ef) {
              let tf = new Uint16Array(4 * Ef),
                Lf = nf[nf.length - 2];
              for (let ff = nf.length - 3, If = 0; ff >= 0; ff -= 3) tf[If++] = nf[ff], tf[If++] = nf[ff + 1] - Lf, tf[If++] = nf[ff + 2] - Lf, tf[If++] = If;
              If.push(new Cf(tf, nf[2] - Lf, ef)), bf.push(Lf - ff)
            }
          }

          function Uf(ff, tf) {
            return (If, bf, ef) => {
              let Lf, Ef, af = 0,
                df = If.length - 1;
              if (df >= 0 && (Lf = If[df]) instanceof Xf) {
                if (!df && Lf.type == ff && Lf.length == ef) return Lf;
                (Ef = Lf.prop(nf.lookAhead)) && (af = bf[df] + Lf.length + Ef)
              }
              return rf(ff, If, bf, ef, af, tf)
            }
          }

          function Jf(ff, tf, If, bf, Lf, nf, Ef, af, df) {
            let sf = [],
              Df = [];
            for (; ff.length > bf;) sf.push(ff.pop()), Df.push(tf.pop() + If - Lf);
            ff.push(rf(ef.types[Ef], sf, Df, nf - Lf, af - nf, df)), tf.push(Lf - If)
          }

          function rf(ff, tf, If, bf, ef, Lf, Ef) {
            if (Lf) {
              let ff = [nf.contextHash, Lf];
              Ef = Ef ? [ff].concat(Ef) : [ff]
            }
            if (ef > 25) {
              let ff = [nf.lookAhead, ef];
              Ef = Ef ? [ff].concat(Ef) : [ff]
            }
            return new Xf(ff, tf, If, bf, Ef)
          }

          function Tf(ff, tf) {
            let If = df.fork(),
              bf = 0,
              ef = 0,
              nf = 0,
              Ef = If.end - Lf,
              sf = {
                size: 0,
                start: 0,
                skip: 0
              };
            ff: for (let Lf = If.pos - ff; If.pos > Lf;) {
              let ff = If.size;
              if (If.id == tf && ff >= 0) {
                sf.size = bf, sf.start = ef, sf.skip = nf, nf += 4, bf += 4, If.next();
                continue
              }
              let df = If.pos - ff;
              if (ff < 0 || df < Lf || If.start < Ef) break;
              let Df = If.id >= af ? 4 : 0,
                zf = If.start;
              for (If.next(); If.pos > df;) {
                if (If.size < 0) {
                  if (-3 != If.size && -4 != If.size) break ff;
                  Df += 4
                } else If.id >= af && (Df += 4);
                If.next()
              }
              ef = zf, bf += ff, nf += Df
            }
            return (tf < 0 || bf == ff) && (sf.size = bf, sf.start = ef, sf.skip = nf), sf.size > 4 ? sf : void 0
          }

          function Of(ff, tf, If) {
            let {
              id: bf,
              start: ef,
              end: Lf,
              size: nf
            } = df;
            if (df.next(), nf >= 0 && bf < af) {
              let Ef = If;
              if (nf > 4) {
                let bf = df.pos - (nf - 4);
                for (; df.pos > bf;) If = Of(ff, tf, If)
              }
              tf[--If] = Ef, tf[--If] = Lf - ff, tf[--If] = ef - ff, tf[--If] = bf
            } else - 3 == nf ? Df = bf : -4 == nf && (zf = bf);
            return If
          }
          let kf = [],
            Kf = [];
          for (; df.pos > 0;) uf(ff.start || 0, ff.bufferStart || 0, kf, Kf, -1, 0);
          let lf = null !== (tf = ff.length) && void 0 !== tf ? tf : kf.length ? Kf[0] + kf[0].length : 0;
          return new Xf(sf[ff.topID], kf.reverse(), Kf.reverse(), lf)
        }(ff)
      }
    }
    Xf.empty = new Xf(df.none, [], [], 0);
    class of {
      constructor(ff, tf) {
        this.buffer = ff, this.index = tf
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
        return new of(this.buffer, this.index)
      }
    }
    class Cf {
      constructor(ff, tf, If) {
        this.buffer = ff, this.length = tf, this.set = If
      }
      get type() {
        return df.none
      }
      toString() {
        let ff = [];
        for (let tf = 0; tf < this.buffer.length;) ff.push(this.childString(tf)), tf = this.buffer[tf + 3];
        return ff.join(",")
      }
      childString(ff) {
        let tf = this.buffer[ff],
          If = this.buffer[ff + 3],
          bf = this.set.types[tf],
          ef = bf.name;
        if (/\W/.test(ef) && !bf.isError && (ef = JSON.stringify(ef)), If == (ff += 4)) return ef;
        let Lf = [];
        for (; ff < If;) Lf.push(this.childString(ff)), ff = this.buffer[ff + 3];
        return ef + "(" + Lf.join(",") + ")"
      }
      findChild(ff, tf, If, bf, ef) {
        let {
          buffer: Lf
        } = this, nf = -1;
        for (let Ef = ff; Ef != tf && !(wf(ef, bf, Lf[Ef + 1], Lf[Ef + 2]) && (nf = Ef, If > 0)); Ef = Lf[Ef + 3]);
        return nf
      }
      slice(ff, tf, If) {
        let bf = this.buffer,
          ef = new Uint16Array(tf - ff),
          Lf = 0;
        for (let nf = ff, Ef = 0; nf < tf;) {
          ef[Ef++] = bf[nf++], ef[Ef++] = bf[nf++] - If;
          let tf = ef[Ef++] = bf[nf++] - If;
          ef[Ef++] = bf[nf++] - ff, Lf = Math.max(Lf, tf)
        }
        return new Cf(ef, Lf, this.set)
      }
    }

    function wf(ff, tf, If, bf) {
      switch (ff) {
        case -2:
          return If < tf;
        case -1:
          return bf >= tf && If < tf;
        case 0:
          return If < tf && bf > tf;
        case 1:
          return If <= tf && bf > tf;
        case 2:
          return bf > tf;
        case 4:
          return !0
      }
    }

    function Uf(ff, tf, If, bf) {
      for (var ef; ff.from == ff.to || (If < 1 ? ff.from >= tf : ff.from > tf) || (If > -1 ? ff.to <= tf : ff.to < tf);) {
        let tf = !bf && ff instanceof rf && ff.index < 0 ? null : ff.parent;
        if (!tf) return ff;
        ff = tf
      }
      let Lf = bf ? 0 : uf.IgnoreOverlays;
      if (bf)
        for (let nf = ff, Ef = nf.parent; Ef; nf = Ef, Ef = nf.parent) nf instanceof rf && nf.index < 0 && (null === (ef = Ef.enter(tf, If, Lf)) || void 0 === ef ? void 0 : ef.from) != nf.from && (ff = Ef);
      for (;;) {
        let bf = ff.enter(tf, If, Lf);
        if (!bf) return ff;
        ff = bf
      }
    }
    class Jf {
      cursor() {
        return new Qf(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)
      }
      getChild(ff) {
        let tf = Tf(this, ff, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null);
        return tf.length ? tf[0] : null
      }
      getChildren(ff) {
        return Tf(this, ff, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
      }
      resolve(ff) {
        return Uf(this, ff, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !1)
      }
      resolveInner(ff) {
        return Uf(this, ff, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !0)
      }
      matchContext(ff) {
        return Of(this.parent, ff)
      }
      enterUnfinishedNodesBefore(ff) {
        let tf = this.childBefore(ff),
          If = this;
        for (; tf;) {
          let ff = tf.lastChild;
          if (!ff || ff.to != tf.to) break;
          ff.type.isError && ff.from == ff.to ? (If = tf, tf = ff.prevSibling) : tf = ff
        }
        return If
      }
      get node() {
        return this
      }
      get next() {
        return this.parent
      }
    }
    class rf extends Jf {
      constructor(ff, tf, If, bf) {
        super(), this._tree = ff, this.from = tf, this.index = If, this._parent = bf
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
      nextChild(ff, tf, If, bf) {
        let ef = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        for (let Lf = this;;) {
          for (let {
              children: nf,
              positions: af
            } = Lf._tree, df = tf > 0 ? nf.length : -1; ff != df; ff += tf) {
            let df, sf = nf[ff],
              Df = af[ff] + Lf.from;
            if (ef & uf.EnterBracketed && sf instanceof Xf && (df = Ef.get(sf)) && !df.overlay && df.bracketed && If >= Df && If <= Df + sf.length || wf(bf, If, Df, Df + sf.length))
              if (sf instanceof Cf) {
                if (ef & uf.ExcludeBuffers) continue;
                let nf = sf.findChild(0, sf.buffer.length, tf, If - Df, bf);
                if (nf > -1) return new Kf(new kf(Lf, sf, ff, Df), null, nf)
              } else if (ef & uf.IncludeAnonymous || !sf.type.isAnonymous || Yf(sf)) {
              let nf;
              if (!(ef & uf.IgnoreMounts) && (nf = Ef.get(sf)) && !nf.overlay) return new rf(nf.tree, Df, ff, Lf);
              let af = new rf(sf, Df, ff, Lf);
              return ef & uf.IncludeAnonymous || !af.type.isAnonymous ? af : af.nextChild(tf < 0 ? sf.children.length - 1 : 0, tf, If, bf, ef)
            }
          }
          if (ef & uf.IncludeAnonymous || !Lf.type.isAnonymous) return null;
          if (ff = Lf.index >= 0 ? Lf.index + tf : tf < 0 ? -1 : Lf._parent._tree.children.length, Lf = Lf._parent, !Lf) return null
        }
      }
      get firstChild() {
        return this.nextChild(0, 1, 0, 4)
      }
      get lastChild() {
        return this.nextChild(this._tree.children.length - 1, -1, 0, 4)
      }
      childAfter(ff) {
        return this.nextChild(0, 1, ff, 2)
      }
      childBefore(ff) {
        return this.nextChild(this._tree.children.length - 1, -1, ff, -2)
      }
      prop(ff) {
        return this._tree.prop(ff)
      }
      enter(ff, tf) {
        let If, bf = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (!(bf & uf.IgnoreOverlays) && (If = Ef.get(this._tree)) && If.overlay) {
          let ef = ff - this.from,
            Lf = bf & uf.EnterBracketed && If.bracketed;
          for (let {
              from: ff,
              to: bf
            }
            of If.overlay)
            if ((tf > 0 || Lf ? ff <= ef : ff < ef) && (tf < 0 || Lf ? bf >= ef : bf > ef)) return new rf(If.tree, If.overlay[0].from + this.from, -1, this)
        }
        return this.nextChild(0, 1, ff, tf, bf)
      }
      nextSignificantParent() {
        let ff = this;
        for (; ff.type.isAnonymous && ff._parent;) ff = ff._parent;
        return ff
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

    function Tf(ff, tf, If, bf) {
      let ef = ff.cursor(),
        Lf = [];
      if (!ef.firstChild()) return Lf;
      if (null != If)
        for (let nf = !1; !nf;)
          if (nf = ef.type.is(If), !ef.nextSibling()) return Lf;
      for (;;) {
        if (null != bf && ef.type.is(bf)) return Lf;
        if (ef.type.is(tf) && Lf.push(ef.node), !ef.nextSibling()) return null == bf ? Lf : []
      }
    }

    function Of(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tf.length - 1;
      for (let bf = ff; If >= 0; bf = bf.parent) {
        if (!bf) return !1;
        if (!bf.type.isAnonymous) {
          if (tf[If] && tf[If] != bf.name) return !1;
          If--
        }
      }
      return !0
    }
    class kf {
      constructor(ff, tf, If, bf) {
        this.parent = ff, this.buffer = tf, this.index = If, this.start = bf
      }
    }
    class Kf extends Jf {
      get name() {
        return this.type.name
      }
      get from() {
        return this.context.start + this.context.buffer.buffer[this.index + 1]
      }
      get to() {
        return this.context.start + this.context.buffer.buffer[this.index + 2]
      }
      constructor(ff, tf, If) {
        super(), this.context = ff, this._parent = tf, this.index = If, this.type = ff.buffer.set.types[ff.buffer.buffer[If]]
      }
      child(ff, tf, If) {
        let {
          buffer: bf
        } = this.context, ef = bf.findChild(this.index + 4, bf.buffer[this.index + 3], ff, tf - this.context.start, If);
        return ef < 0 ? null : new Kf(this.context, this, ef)
      }
      get firstChild() {
        return this.child(1, 0, 4)
      }
      get lastChild() {
        return this.child(-1, 0, 4)
      }
      childAfter(ff) {
        return this.child(1, ff, 2)
      }
      childBefore(ff) {
        return this.child(-1, ff, -2)
      }
      prop(ff) {
        return this.type.prop(ff)
      }
      enter(ff, tf) {
        if ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0) & uf.ExcludeBuffers) return null;
        let {
          buffer: If
        } = this.context, bf = If.findChild(this.index + 4, If.buffer[this.index + 3], tf > 0 ? 1 : -1, ff - this.context.start, tf);
        return bf < 0 ? null : new Kf(this.context, this, bf)
      }
      get parent() {
        return this._parent || this.context.parent.nextSignificantParent()
      }
      externalSibling(ff) {
        return this._parent ? null : this.context.parent.nextChild(this.context.index + ff, ff, 0, 4)
      }
      get nextSibling() {
        let {
          buffer: ff
        } = this.context, tf = ff.buffer[this.index + 3];
        return tf < (this._parent ? ff.buffer[this._parent.index + 3] : ff.buffer.length) ? new Kf(this.context, this._parent, tf) : this.externalSibling(1)
      }
      get prevSibling() {
        let {
          buffer: ff
        } = this.context, tf = this._parent ? this._parent.index + 4 : 0;
        return this.index == tf ? this.externalSibling(-1) : new Kf(this.context, this._parent, ff.findChild(tf, this.index, -1, 0, 4))
      }
      get tree() {
        return null
      }
      toTree() {
        let ff = [],
          tf = [],
          {
            buffer: If
          } = this.context,
          bf = this.index + 4,
          ef = If.buffer[this.index + 3];
        if (ef > bf) {
          let Lf = If.buffer[this.index + 1];
          ff.push(If.slice(bf, ef, Lf)), tf.push(0)
        }
        return new Xf(this.type, ff, tf, this.to - this.from)
      }
      toString() {
        return this.context.buffer.childString(this.index)
      }
    }

    function lf(ff) {
      if (!ff.length) return null;
      let tf = 0,
        If = ff[0];
      for (let Lf = 1; Lf < ff.length; Lf++) {
        let bf = ff[Lf];
        (bf.from > If.from || bf.to < If.to) && (If = bf, tf = Lf)
      }
      let bf = If instanceof rf && If.index < 0 ? null : If.parent,
        ef = ff.slice();
      return bf ? ef[tf] = bf : ef.splice(tf, 1), new Bf(ef, If)
    }
    class Bf {
      constructor(ff, tf) {
        this.heads = ff, this.node = tf
      }
      get next() {
        return lf(this.heads)
      }
    }
    class Qf {
      get name() {
        return this.type.name
      }
      constructor(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = tf & ~uf.EnterBracketed, ff instanceof rf) this.yieldNode(ff);
        else {
          this._tree = ff.context.parent, this.buffer = ff.context;
          for (let tf = ff._parent; tf; tf = tf._parent) this.stack.unshift(tf.index);
          this.bufferNode = ff, this.yieldBuf(ff.index)
        }
      }
      yieldNode(ff) {
        return !!ff && (this._tree = ff, this.type = ff.type, this.from = ff.from, this.to = ff.to, !0)
      }
      yieldBuf(ff, tf) {
        this.index = ff;
        let {
          start: If,
          buffer: bf
        } = this.buffer;
        return this.type = tf || bf.set.types[bf.buffer[ff]], this.from = If + bf.buffer[ff + 1], this.to = If + bf.buffer[ff + 2], !0
      }
      yield(ff) {
        return !!ff && (ff instanceof rf ? (this.buffer = null, this.yieldNode(ff)) : (this.buffer = ff.context, this.yieldBuf(ff.index, ff.type)))
      }
      toString() {
        return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString()
      }
      enterChild(ff, tf, If) {
        if (!this.buffer) return this.yield(this._tree.nextChild(ff < 0 ? this._tree._tree.children.length - 1 : 0, ff, tf, If, this.mode));
        let {
          buffer: bf
        } = this.buffer, ef = bf.findChild(this.index + 4, bf.buffer[this.index + 3], ff, tf - this.buffer.start, If);
        return !(ef < 0) && (this.stack.push(this.index), this.yieldBuf(ef))
      }
      firstChild() {
        return this.enterChild(1, 0, 4)
      }
      lastChild() {
        return this.enterChild(-1, 0, 4)
      }
      childAfter(ff) {
        return this.enterChild(1, ff, 2)
      }
      childBefore(ff) {
        return this.enterChild(-1, ff, -2)
      }
      enter(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.mode;
        return this.buffer ? !(If & uf.ExcludeBuffers) && this.enterChild(1, ff, tf) : this.yield(this._tree.enter(ff, tf, If))
      }
      parent() {
        if (!this.buffer) return this.yieldNode(this.mode & uf.IncludeAnonymous ? this._tree._parent : this._tree.parent);
        if (this.stack.length) return this.yieldBuf(this.stack.pop());
        let ff = this.mode & uf.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
        return this.buffer = null, this.yieldNode(ff)
      }
      sibling(ff) {
        if (!this.buffer) return !!this._tree._parent && this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + ff, ff, 0, 4, this.mode));
        let {
          buffer: tf
        } = this.buffer, If = this.stack.length - 1;
        if (ff < 0) {
          let ff = If < 0 ? 0 : this.stack[If] + 4;
          if (this.index != ff) return this.yieldBuf(tf.findChild(ff, this.index, -1, 0, 4))
        } else {
          let ff = tf.buffer[this.index + 3];
          if (ff < (If < 0 ? tf.buffer.length : tf.buffer[this.stack[If] + 3])) return this.yieldBuf(ff)
        }
        return If < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + ff, ff, 0, 4, this.mode))
      }
      nextSibling() {
        return this.sibling(1)
      }
      prevSibling() {
        return this.sibling(-1)
      }
      atLastNode(ff) {
        let tf, If, {
          buffer: bf
        } = this;
        if (bf) {
          if (ff > 0) {
            if (this.index < bf.buffer.buffer.length) return !1
          } else
            for (let ff = 0; ff < this.index; ff++)
              if (bf.buffer.buffer[ff + 3] < this.index) return !1;
          ({
            index: tf,
            parent: If
          } = bf)
        } else({
          index: tf,
          _parent: If
        } = this._tree);
        for (; If;
          ({
            index: tf,
            _parent: If
          } = If))
          if (tf > -1)
            for (let bf = tf + ff, ef = ff < 0 ? -1 : If._tree.children.length; bf != ef; bf += ff) {
              let ff = If._tree.children[bf];
              if (this.mode & uf.IncludeAnonymous || ff instanceof Cf || !ff.type.isAnonymous || Yf(ff)) return !1
            }
        return !0
      }
      move(ff, tf) {
        if (tf && this.enterChild(ff, 0, 4)) return !0;
        for (;;) {
          if (this.sibling(ff)) return !0;
          if (this.atLastNode(ff) || !this.parent()) return !1
        }
      }
      next() {
        let ff = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(1, ff)
      }
      prev() {
        let ff = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(-1, ff)
      }
      moveTo(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        for (;
          (this.from == this.to || (tf < 1 ? this.from >= ff : this.from > ff) || (tf > -1 ? this.to <= ff : this.to < ff)) && this.parent(););
        for (; this.enterChild(1, ff, tf););
        return this
      }
      get node() {
        if (!this.buffer) return this._tree;
        let ff = this.bufferNode,
          tf = null,
          If = 0;
        if (ff && ff.context == this.buffer) ff: for (let bf = this.index, ef = this.stack.length; ef >= 0;) {
          for (let Lf = ff; Lf; Lf = Lf._parent)
            if (Lf.index == bf) {
              if (bf == this.index) return Lf;
              tf = Lf, If = ef + 1;
              break ff
            } bf = this.stack[--ef]
        }
        for (let bf = If; bf < this.stack.length; bf++) tf = new Kf(this.buffer, tf, this.stack[bf]);
        return this.bufferNode = new Kf(this.buffer, tf, this.index)
      }
      get tree() {
        return this.buffer ? null : this._tree._tree
      }
      iterate(ff, tf) {
        for (let If = 0;;) {
          let bf = !1;
          if (this.type.isAnonymous || !1 !== ff(this)) {
            if (this.firstChild()) {
              If++;
              continue
            }
            this.type.isAnonymous || (bf = !0)
          }
          for (;;) {
            if (bf && tf && tf(this), bf = this.type.isAnonymous, !If) return;
            if (this.nextSibling()) break;
            this.parent(), If--, bf = !0
          }
        }
      }
      matchContext(ff) {
        if (!this.buffer) return Of(this.node.parent, ff);
        let {
          buffer: tf
        } = this.buffer, {
          types: If
        } = tf.set;
        for (let bf = ff.length - 1, ef = this.stack.length - 1; bf >= 0; ef--) {
          if (ef < 0) return Of(this._tree, ff, bf);
          let Lf = If[tf.buffer[this.stack[ef]]];
          if (!Lf.isAnonymous) {
            if (ff[bf] && ff[bf] != Lf.name) return !1;
            bf--
          }
        }
        return !0
      }
    }

    function Yf(ff) {
      return ff.children.some((ff => ff instanceof Cf || !ff.type.isAnonymous || Yf(ff)))
    }
    const Af = new WeakMap;

    function Sf(ff, tf) {
      if (!ff.isAnonymous || tf instanceof Cf || tf.type != ff) return 1;
      let If = Af.get(tf);
      if (null == If) {
        If = 1;
        for (let bf of tf.children) {
          if (bf.type != ff || !(bf instanceof Xf)) {
            If = 1;
            break
          }
          If += Sf(ff, bf)
        }
        Af.set(tf, If)
      }
      return If
    }

    function Vf(ff, tf, If, bf, ef, Lf, nf, Ef, af) {
      let df = 0;
      for (let uf = bf; uf < ef; uf++) df += Sf(ff, tf[uf]);
      let sf = Math.ceil(1.5 * df / 8),
        Df = [],
        zf = [];
      return function tf(If, bf, ef, nf, Ef) {
        for (let df = ef; df < nf;) {
          let ef = df,
            uf = bf[df],
            Xf = Sf(ff, If[df]);
          for (df++; df < nf; df++) {
            let tf = Sf(ff, If[df]);
            if (Xf + tf >= sf) break;
            Xf += tf
          }
          if (df == ef + 1) {
            if (Xf > sf) {
              let ff = If[ef];
              tf(ff.children, ff.positions, 0, ff.children.length, bf[ef] + Ef);
              continue
            }
            Df.push(If[ef])
          } else {
            let tf = bf[df - 1] + If[df - 1].length - uf;
            Df.push(Vf(ff, If, bf, ef, df, uf, tf, null, af))
          }
          zf.push(uf + Ef - Lf)
        }
      }(tf, If, bf, ef, 0), (Ef || af)(Df, zf, nf)
    }
    class jf {
      constructor() {
        this.map = new WeakMap
      }
      setBuffer(ff, tf, If) {
        let bf = this.map.get(ff);
        bf || this.map.set(ff, bf = new Map), bf.set(tf, If)
      }
      getBuffer(ff, tf) {
        let If = this.map.get(ff);
        return If && If.get(tf)
      }
      set(ff, tf) {
        ff instanceof Kf ? this.setBuffer(ff.context.buffer, ff.index, tf) : ff instanceof rf && this.map.set(ff.tree, tf)
      }
      get(ff) {
        return ff instanceof Kf ? this.getBuffer(ff.context.buffer, ff.index) : ff instanceof rf ? this.map.get(ff.tree) : void 0
      }
      cursorSet(ff, tf) {
        ff.buffer ? this.setBuffer(ff.buffer.buffer, ff.index, tf) : this.map.set(ff.tree, tf)
      }
      cursorGet(ff) {
        return ff.buffer ? this.getBuffer(ff.buffer.buffer, ff.index) : this.map.get(ff.tree)
      }
    }
    class Rf {
      constructor(ff, tf, If, bf) {
        let ef = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Lf = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.from = ff, this.to = tf, this.tree = If, this.offset = bf, this.open = (ef ? 1 : 0) | (Lf ? 2 : 0)
      }
      get openStart() {
        return (1 & this.open) > 0
      }
      get openEnd() {
        return (2 & this.open) > 0
      }
      static addTree(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          If = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          bf = [new Rf(0, ff.length, ff, 0, !1, If)];
        for (let ef of tf) ef.to > ff.length && bf.push(ef);
        return bf
      }
      static applyChanges(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 128;
        if (!tf.length) return ff;
        let bf = [],
          ef = 1,
          Lf = ff.length ? ff[0] : null;
        for (let nf = 0, Ef = 0, af = 0;; nf++) {
          let df = nf < tf.length ? tf[nf] : null,
            sf = df ? df.fromA : 1e9;
          if (sf - Ef >= If)
            for (; Lf && Lf.from < sf;) {
              let tf = Lf;
              if (Ef >= tf.from || sf <= tf.to || af) {
                let ff = Math.max(tf.from, Ef) - af,
                  If = Math.min(tf.to, sf) - af;
                tf = ff >= If ? null : new Rf(ff, If, tf.tree, tf.offset + af, nf > 0, !!df)
              }
              if (tf && bf.push(tf), Lf.to > sf) break;
              Lf = ef < ff.length ? ff[ef++] : null
            }
          if (!df) break;
          Ef = df.toA, af = df.toA - df.toB
        }
        return bf
      }
    }
    class Pf {
      startParse(ff, tf, If) {
        return "string" == typeof ff && (ff = new yf(ff)), If = If ? If.length ? If.map((ff => new Lf(ff.from, ff.to))) : [new Lf(0, 0)] : [new Lf(0, ff.length)], this.createParse(ff, tf || [], If)
      }
      parse(ff, tf, If) {
        let bf = this.startParse(ff, tf, If);
        for (;;) {
          let ff = bf.advance();
          if (ff) return ff
        }
      }
    }
    class yf {
      constructor(ff) {
        this.string = ff
      }
      get length() {
        return this.string.length
      }
      chunk(ff) {
        return this.string.slice(ff)
      }
      get lineChunks() {
        return !1
      }
      read(ff, tf) {
        return this.string.slice(ff, tf)
      }
    }
    new nf({
      perNode: !0
    })
  },
  53290: (ff, tf, If) => {
    If.d(tf, {
      b: () => zf,
      e: () => af,
      h: () => Df,
      l: () => Af
    });
    var bf = If(53284);
    let ef = 0;
    class Lf {
      constructor(ff, tf, If, bf) {
        this.name = ff, this.set = tf, this.base = If, this.modified = bf, this.id = ef++
      }
      toString() {
        let {
          name: ff
        } = this;
        for (let tf of this.modified) tf.name && (ff = `${tf.name}(${ff})`);
        return ff
      }
      static define(ff, tf) {
        let If = "string" == typeof ff ? ff : "?";
        if (ff instanceof Lf && (tf = ff), null === tf || void 0 === tf ? void 0 : tf.base) throw new Error("Can not derive from a modified tag");
        let bf = new Lf(If, [], null, []);
        if (bf.set.push(bf), tf)
          for (let ef of tf.set) bf.set.push(ef);
        return bf
      }
      static defineModifier(ff) {
        let tf = new Ef(ff);
        return ff => ff.modified.indexOf(tf) > -1 ? ff : Ef.get(ff.base || ff, ff.modified.concat(tf).sort(((ff, tf) => ff.id - tf.id)))
      }
    }
    let nf = 0;
    class Ef {
      constructor(ff) {
        this.name = ff, this.instances = [], this.id = nf++
      }
      static get(ff, tf) {
        if (!tf.length) return ff;
        let If = tf[0].instances.find((If => {
          return If.base == ff && (bf = tf, ef = If.modified, bf.length == ef.length && bf.every(((ff, tf) => ff == ef[tf])));
          var bf, ef
        }));
        if (If) return If;
        let bf = [],
          ef = new Lf(ff.name, bf, ff, tf);
        for (let Lf of tf) Lf.instances.push(ef);
        let nf = function(ff) {
          let tf = [
            []
          ];
          for (let If = 0; If < ff.length; If++)
            for (let bf = 0, ef = tf.length; bf < ef; bf++) tf.push(tf[bf].concat(ff[If]));
          return tf.sort(((ff, tf) => tf.length - ff.length))
        }(tf);
        for (let Lf of ff.set)
          if (!Lf.modified.length)
            for (let ff of nf) bf.push(Ef.get(Lf, ff));
        return ef
      }
    }

    function af(ff) {
      let tf = Object.create(null);
      for (let If in ff) {
        let bf = ff[If];
        Array.isArray(bf) || (bf = [bf]);
        for (let ff of If.split(" "))
          if (ff) {
            let If = [],
              ef = 2,
              Lf = ff;
            for (let tf = 0;;) {
              if ("..." == Lf && tf > 0 && tf + 3 == ff.length) {
                ef = 1;
                break
              }
              let bf = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(Lf);
              if (!bf) throw new RangeError("Invalid path: " + ff);
              if (If.push("*" == bf[0] ? "" : '"' == bf[0][0] ? JSON.parse(bf[0]) : bf[0]), tf += bf[0].length, tf == ff.length) break;
              let nf = ff[tf++];
              if (tf == ff.length && "!" == nf) {
                ef = 0;
                break
              }
              if ("/" != nf) throw new RangeError("Invalid path: " + ff);
              Lf = ff.slice(tf)
            }
            let nf = If.length - 1,
              Ef = If[nf];
            if (!Ef) throw new RangeError("Invalid path: " + ff);
            let af = new sf(bf, ef, nf > 0 ? If.slice(0, nf) : null);
            tf[Ef] = af.sort(tf[Ef])
          }
      }
      return df.add(tf)
    }
    const df = new bf.j({
      combine(ff, tf) {
        let If, bf, ef;
        for (; ff || tf;) {
          if (!ff || tf && ff.depth >= tf.depth ? (ef = tf, tf = tf.next) : (ef = ff, ff = ff.next), If && If.mode == ef.mode && !ef.context && !If.context) continue;
          let Lf = new sf(ef.tags, ef.mode, ef.context);
          If ? If.next = Lf : bf = Lf, If = Lf
        }
        return bf
      }
    });
    class sf {
      constructor(ff, tf, If, bf) {
        this.tags = ff, this.mode = tf, this.context = If, this.next = bf
      }
      get opaque() {
        return 0 == this.mode
      }
      get inherit() {
        return 1 == this.mode
      }
      sort(ff) {
        return !ff || ff.depth < this.depth ? (this.next = ff, this) : (ff.next = this.sort(ff.next), ff)
      }
      get depth() {
        return this.context ? this.context.length : 0
      }
    }

    function Df(ff, tf) {
      let If = Object.create(null);
      for (let Lf of ff)
        if (Array.isArray(Lf.tag))
          for (let ff of Lf.tag) If[ff.id] = Lf.class;
        else If[Lf.tag.id] = Lf.class;
      let {
        scope: bf,
        all: ef = null
      } = tf || {};
      return {
        style: ff => {
          let tf = ef;
          for (let bf of ff)
            for (let ff of bf.set) {
              let bf = If[ff.id];
              if (bf) {
                tf = tf ? tf + " " + bf : bf;
                break
              }
            }
          return tf
        },
        scope: bf
      }
    }

    function zf(ff, tf, If) {
      let bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        ef = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ff.length,
        Lf = new uf(bf, Array.isArray(tf) ? tf : [tf], If);
      Lf.highlightRange(ff.cursor(), bf, ef, "", Lf.highlighters), Lf.flush(ef)
    }
    sf.empty = new sf([], 2, null);
    class uf {
      constructor(ff, tf, If) {
        this.at = ff, this.highlighters = tf, this.span = If, this.class = ""
      }
      startSpan(ff, tf) {
        tf != this.class && (this.flush(ff), ff > this.at && (this.at = ff), this.class = tf)
      }
      flush(ff) {
        ff > this.at && this.class && this.span(this.at, ff, this.class)
      }
      highlightRange(ff, tf, If, ef, Lf) {
        let {
          type: nf,
          from: Ef,
          to: af
        } = ff;
        if (Ef >= If || af <= tf) return;
        nf.isTop && (Lf = this.highlighters.filter((ff => !ff.scope || ff.scope(nf))));
        let Df = ef,
          zf = function(ff) {
            let tf = ff.type.prop(df);
            for (; tf && tf.context && !ff.matchContext(tf.context);) tf = tf.next;
            return tf || null
          }(ff) || sf.empty,
          uf = function(ff, tf) {
            let If = null;
            for (let bf of ff) {
              let ff = bf.style(tf);
              ff && (If = If ? If + " " + ff : ff)
            }
            return If
          }(Lf, zf.tags);
        if (uf && (Df && (Df += " "), Df += uf, 1 == zf.mode && (ef += (ef ? " " : "") + uf)), this.startSpan(Math.max(tf, Ef), Df), zf.opaque) return;
        let Xf = ff.tree && ff.tree.prop(bf.j.mounted);
        if (Xf && Xf.overlay) {
          let bf = ff.node.enter(Xf.overlay[0].from + Ef, 1),
            nf = this.highlighters.filter((ff => !ff.scope || ff.scope(Xf.tree.type))),
            df = ff.firstChild();
          for (let sf = 0, zf = Ef;; sf++) {
            let uf = sf < Xf.overlay.length ? Xf.overlay[sf] : null,
              of = uf ? uf.from + Ef : af,
              Cf = Math.max(tf, zf),
              wf = Math.min(If, of);
            if (Cf < wf && df)
              for (; ff.from < wf && (this.highlightRange(ff, Cf, wf, ef, Lf), this.startSpan(Math.min(wf, ff.to), Df), !(ff.to >= of) && ff.nextSibling()););
            if (!uf || of > If) break;
            zf = uf.to + Ef, zf > tf && (this.highlightRange(bf.cursor(), Math.max(tf, uf.from + Ef), Math.min(If, zf), "", nf), this.startSpan(Math.min(If, zf), Df))
          }
          df && ff.parent()
        } else if (ff.firstChild()) {
          Xf && (ef = "");
          do {
            if (!(ff.to <= tf)) {
              if (ff.from >= If) break;
              this.highlightRange(ff, tf, If, ef, Lf), this.startSpan(Math.min(If, ff.to), Df)
            }
          } while (ff.nextSibling());
          ff.parent()
        }
      }
    }
    const Xf = Lf.define,
      of = Xf(),
      Cf = Xf(),
      wf = Xf(Cf),
      Uf = Xf(Cf),
      Jf = Xf(),
      rf = Xf(Jf),
      Tf = Xf(Jf),
      Of = Xf(),
      kf = Xf(Of),
      Kf = Xf(),
      lf = Xf(),
      Bf = Xf(),
      Qf = Xf(Bf),
      Yf = Xf(),
      Af = {
        comment: of,
        lineComment: Xf(of),
        blockComment: Xf(of),
        docComment: Xf(of),
        name: Cf,
        variableName: Xf(Cf),
        typeName: wf,
        tagName: Xf(wf),
        propertyName: Uf,
        attributeName: Xf(Uf),
        className: Xf(Cf),
        labelName: Xf(Cf),
        namespace: Xf(Cf),
        macroName: Xf(Cf),
        literal: Jf,
        string: rf,
        docString: Xf(rf),
        character: Xf(rf),
        attributeValue: Xf(rf),
        number: Tf,
        integer: Xf(Tf),
        float: Xf(Tf),
        bool: Xf(Jf),
        regexp: Xf(Jf),
        escape: Xf(Jf),
        color: Xf(Jf),
        url: Xf(Jf),
        keyword: Kf,
        self: Xf(Kf),
        null: Xf(Kf),
        atom: Xf(Kf),
        unit: Xf(Kf),
        modifier: Xf(Kf),
        operatorKeyword: Xf(Kf),
        controlKeyword: Xf(Kf),
        definitionKeyword: Xf(Kf),
        moduleKeyword: Xf(Kf),
        operator: lf,
        derefOperator: Xf(lf),
        arithmeticOperator: Xf(lf),
        logicOperator: Xf(lf),
        bitwiseOperator: Xf(lf),
        compareOperator: Xf(lf),
        updateOperator: Xf(lf),
        definitionOperator: Xf(lf),
        typeOperator: Xf(lf),
        controlOperator: Xf(lf),
        punctuation: Bf,
        separator: Xf(Bf),
        bracket: Qf,
        angleBracket: Xf(Qf),
        squareBracket: Xf(Qf),
        paren: Xf(Qf),
        brace: Xf(Qf),
        content: Of,
        heading: kf,
        heading1: Xf(kf),
        heading2: Xf(kf),
        heading3: Xf(kf),
        heading4: Xf(kf),
        heading5: Xf(kf),
        heading6: Xf(kf),
        contentSeparator: Xf(Of),
        list: Xf(Of),
        quote: Xf(Of),
        emphasis: Xf(Of),
        strong: Xf(Of),
        link: Xf(Of),
        monospace: Xf(Of),
        strikethrough: Xf(Of),
        inserted: Xf(),
        deleted: Xf(),
        changed: Xf(),
        invalid: Xf(),
        meta: Yf,
        documentMeta: Xf(Yf),
        annotation: Xf(Yf),
        processingInstruction: Xf(Yf),
        definition: Lf.defineModifier("definition"),
        constant: Lf.defineModifier("constant"),
        function: Lf.defineModifier("function"),
        standard: Lf.defineModifier("standard"),
        local: Lf.defineModifier("local"),
        special: Lf.defineModifier("special")
      };
    for (let Sf in Af) {
      let ff = Af[Sf];
      ff instanceof Lf && (ff.name = Sf)
    }
    Df([{
      tag: Af.link,
      class: "tok-link"
    }, {
      tag: Af.heading,
      class: "tok-heading"
    }, {
      tag: Af.emphasis,
      class: "tok-emphasis"
    }, {
      tag: Af.strong,
      class: "tok-strong"
    }, {
      tag: Af.keyword,
      class: "tok-keyword"
    }, {
      tag: Af.atom,
      class: "tok-atom"
    }, {
      tag: Af.bool,
      class: "tok-bool"
    }, {
      tag: Af.url,
      class: "tok-url"
    }, {
      tag: Af.labelName,
      class: "tok-labelName"
    }, {
      tag: Af.inserted,
      class: "tok-inserted"
    }, {
      tag: Af.deleted,
      class: "tok-deleted"
    }, {
      tag: Af.literal,
      class: "tok-literal"
    }, {
      tag: Af.string,
      class: "tok-string"
    }, {
      tag: Af.number,
      class: "tok-number"
    }, {
      tag: [Af.regexp, Af.escape, Af.special(Af.string)],
      class: "tok-string2"
    }, {
      tag: Af.variableName,
      class: "tok-variableName"
    }, {
      tag: Af.local(Af.variableName),
      class: "tok-variableName tok-local"
    }, {
      tag: Af.definition(Af.variableName),
      class: "tok-variableName tok-definition"
    }, {
      tag: Af.special(Af.variableName),
      class: "tok-variableName2"
    }, {
      tag: Af.definition(Af.propertyName),
      class: "tok-propertyName tok-definition"
    }, {
      tag: Af.typeName,
      class: "tok-typeName"
    }, {
      tag: Af.namespace,
      class: "tok-namespace"
    }, {
      tag: Af.className,
      class: "tok-className"
    }, {
      tag: Af.macroName,
      class: "tok-macroName"
    }, {
      tag: Af.propertyName,
      class: "tok-propertyName"
    }, {
      tag: Af.operator,
      class: "tok-operator"
    }, {
      tag: Af.comment,
      class: "tok-comment"
    }, {
      tag: Af.meta,
      class: "tok-meta"
    }, {
      tag: Af.invalid,
      class: "tok-invalid"
    }, {
      tag: Af.punctuation,
      class: "tok-punctuation"
    }])
  },
  53304: (ff, tf, If) => {
    If.d(tf, {
      b: () => Ef.f,
      c: () => nf.r,
      e: () => nf.F,
      g: () => nf.G,
      h: () => Ef.k,
      i: () => lI,
      j: () => Ef.J,
      k: () => Ef.bb
    });
    var bf = If(1676),
      ef = If(1668),
      Lf = If(77),
      nf = If(53258),
      Ef = If(53267),
      af = If(53282),
      df = If(53284);

    function sf(ff, tf) {
      return If => {
        let {
          state: bf,
          dispatch: ef
        } = If;
        if (bf.readOnly) return !1;
        let Lf = ff(tf, bf);
        return !!Lf && (ef(bf.update(Lf)), !0)
      }
    }
    const Df = sf(wf, 0),
      zf = sf(Cf, 0),
      uf = sf(((ff, tf) => Cf(ff, tf, function(ff) {
        let tf = [];
        for (let If of ff.selection.zD) {
          let bf = ff.doc.lineAt(If.from),
            ef = If.to <= bf.to ? bf : ff.doc.lineAt(If.to);
          ef.from > bf.from && ef.from == If.to && (ef = If.to == bf.to + 1 ? bf : ff.doc.lineAt(If.to - 1));
          let Lf = tf.length - 1;
          Lf >= 0 && tf[Lf].to > bf.from ? tf[Lf].to = ef.to : tf.push({
            from: bf.from + /^\s*/.exec(bf.text)[0].length,
            to: ef.to
          })
        }
        return tf
      }(tf))), 0);

    function Xf(ff, tf) {
      let If = ff.languageDataAt("commentTokens", tf, 1);
      return If.length ? If[0] : {}
    }
    const of = 50;

    function Cf(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tf.selection.zD,
        bf = If.map((ff => Xf(tf, ff.from).block));
      if (!bf.every((ff => ff))) return null;
      let ef = If.map(((ff, If) => function(ff, tf, If, bf) {
        let ef, Lf, {
            open: nf,
            close: Ef
          } = tf,
          af = ff.sliceDoc(If - of, If),
          df = ff.sliceDoc(bf, bf + of),
          sf = /\s*$/.exec(af)[0].length,
          Df = /^\s*/.exec(df)[0].length,
          zf = af.length - sf;
        if (af.slice(zf - nf.length, zf) == nf && df.slice(Df, Df + Ef.length) == Ef) return {
          open: {
            pos: If - sf,
            margin: sf && 1
          },
          close: {
            pos: bf + Df,
            margin: Df && 1
          }
        };
        bf - If <= 2 * of ? ef = Lf = ff.sliceDoc(If, bf) : (ef = ff.sliceDoc(If, If + of), Lf = ff.sliceDoc(bf - of, bf));
        let uf = /^\s*/.exec(ef)[0].length,
          Xf = /\s*$/.exec(Lf)[0].length,
          Cf = Lf.length - Xf - Ef.length;
        return ef.slice(uf, uf + nf.length) == nf && Lf.slice(Cf, Cf + Ef.length) == Ef ? {
          open: {
            pos: If + uf + nf.length,
            margin: /\s/.test(ef.charAt(uf + nf.length)) ? 1 : 0
          },
          close: {
            pos: bf - Xf - Ef.length,
            margin: /\s/.test(Lf.charAt(Cf - 1)) ? 1 : 0
          }
        } : null
      }(tf, bf[If], ff.from, ff.to)));
      if (2 != ff && !ef.every((ff => ff))) return {
        changes: tf.changes(If.map(((ff, tf) => ef[tf] ? [] : [{
          from: ff.from,
          insert: bf[tf].open + " "
        }, {
          from: ff.to,
          insert: " " + bf[tf].close
        }])))
      };
      if (1 != ff && ef.some((ff => ff))) {
        let ff = [];
        for (let tf, If = 0; If < ef.length; If++)
          if (tf = ef[If]) {
            let ef = bf[If],
              {
                open: Lf,
                close: nf
              } = tf;
            ff.push({
              from: Lf.pos - ef.open.length,
              to: Lf.pos + Lf.margin
            }, {
              from: nf.pos - nf.margin,
              to: nf.pos + ef.close.length
            })
          } return {
          changes: ff
        }
      }
      return null
    }

    function wf(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tf.selection.zD,
        bf = [],
        ef = -1;
      ff: for (let {
          from: Lf,
          to: nf
        }
        of If) {
        let ff, If = bf.length,
          Ef = 1e9;
        for (let af = Lf; af <= nf;) {
          let If = tf.doc.lineAt(af);
          if (void 0 == ff && (ff = Xf(tf, If.from).line, !ff)) continue ff;
          if (If.from > ef && (Lf == nf || nf > If.from)) {
            ef = If.from;
            let tf = /^\s*/.exec(If.text)[0].length,
              Lf = tf == If.length,
              nf = If.text.slice(tf, tf + ff.length) == ff ? tf : -1;
            tf < If.text.length && tf < Ef && (Ef = tf), bf.push({
              line: If,
              comment: nf,
              token: ff,
              indent: tf,
              empty: Lf,
              single: !1
            })
          }
          af = If.to + 1
        }
        if (Ef < 1e9)
          for (let tf = If; tf < bf.length; tf++) bf[tf].indent < bf[tf].line.text.length && (bf[tf].indent = Ef);
        bf.length == If + 1 && (bf[If].single = !0)
      }
      if (2 != ff && bf.some((ff => ff.comment < 0 && (!ff.empty || ff.single)))) {
        let ff = [];
        for (let {
            line: tf,
            token: ef,
            indent: Lf,
            empty: nf,
            single: Ef
          }
          of bf) !Ef && nf || ff.push({
          from: tf.from + Lf,
          insert: ef + " "
        });
        let If = tf.changes(ff);
        return {
          changes: If,
          selection: tf.selection.map(If, 1)
        }
      }
      if (1 != ff && bf.some((ff => ff.comment >= 0))) {
        let ff = [];
        for (let {
            line: tf,
            comment: If,
            token: ef
          }
          of bf)
          if (If >= 0) {
            let bf = tf.from + If,
              Lf = bf + ef.length;
            " " == tf.text[Lf - tf.from] && Lf++, ff.push({
              from: bf,
              to: Lf
            })
          } return {
          changes: ff
        }
      }
      return null
    }
    const Uf = nf.c.define(),
      Jf = nf.c.define(),
      rf = nf.p.define(),
      Tf = nf.p.define({
        combine: ff => (0, nf.R)(ff, {
          minDepth: 100,
          newGroupDelay: 500,
          joinToEvent: (ff, tf) => tf
        }, {
          minDepth: Math.max,
          newGroupDelay: Math.min,
          joinToEvent: (ff, tf) => (If, bf) => ff(If, bf) || tf(If, bf)
        })
      }),
      Of = nf.G.define({
        create: () => vf.empty,
        update(ff, tf) {
          let If = tf.state.facet(Tf),
            bf = tf.annotation(Uf);
          if (bf) {
            let ef = Yf.fromTransaction(tf, bf.selection),
              Lf = bf.side,
              nf = 0 == Lf ? ff.undone : ff.done;
            return nf = ef ? Af(nf, nf.length, If.minDepth, ef) : Rf(nf, tf.startState.selection), new vf(0 == Lf ? bf.rest : nf, 0 == Lf ? nf : bf.rest)
          }
          let ef = tf.annotation(Jf);
          if ("full" != ef && "before" != ef || (ff = ff.isolate()), !1 === tf.annotation(nf.N.addToHistory)) return tf.changes.empty ? ff : ff.addMapping(tf.changes.desc);
          let Lf = Yf.fromTransaction(tf),
            Ef = tf.annotation(nf.N.time),
            af = tf.annotation(nf.N.userEvent);
          return Lf ? ff = ff.addChanges(Lf, Ef, af, If, tf) : tf.selection && (ff = ff.addSelection(tf.startState.selection, Ef, af, If.newGroupDelay)), "full" != ef && "after" != ef || (ff = ff.isolate()), ff
        },
        toJSON: ff => ({
          done: ff.done.map((ff => ff.toJSON())),
          undone: ff.undone.map((ff => ff.toJSON()))
        }),
        fromJSON: ff => new vf(ff.done.map(Yf.fromJSON), ff.undone.map(Yf.fromJSON))
      });

    function kf(ff, tf) {
      return function(If) {
        let {
          state: bf,
          dispatch: ef
        } = If;
        if (!tf && bf.readOnly) return !1;
        let Lf = bf.field(Of, !1);
        if (!Lf) return !1;
        let nf = Lf.pop(ff, bf, tf);
        return !!nf && (ef(nf), !0)
      }
    }
    const Kf = kf(0, !1),
      lf = kf(1, !1),
      Bf = kf(0, !0),
      Qf = kf(1, !0);
    class Yf {
      constructor(ff, tf, If, bf, ef) {
        this.changes = ff, this.effects = tf, this.mapped = If, this.startSelection = bf, this.selectionsAfter = ef
      }
      setSelAfter(ff) {
        return new Yf(this.changes, this.effects, this.mapped, this.startSelection, ff)
      }
      toJSON() {
        var ff, tf, If;
        return {
          changes: null === (ff = this.changes) || void 0 === ff ? void 0 : ff.toJSON(),
          mapped: null === (tf = this.mapped) || void 0 === tf ? void 0 : tf.toJSON(),
          startSelection: null === (If = this.startSelection) || void 0 === If ? void 0 : If.toJSON(),
          selectionsAfter: this.selectionsAfter.map((ff => ff.toJSON()))
        }
      }
      static fromJSON(ff) {
        return new Yf(ff.changes && nf.ChangeSet.fromJSON(ff.changes), [], ff.mapped && nf.e.fromJSON(ff.mapped), ff.startSelection && nf.k.fromJSON(ff.startSelection), ff.selectionsAfter.map(nf.k.fromJSON))
      }
      static fromTransaction(ff, tf) {
        let If = Vf;
        for (let bf of ff.startState.facet(rf)) {
          let tf = bf(ff);
          tf.length && (If = If.concat(tf))
        }
        return !If.length && ff.changes.empty ? null : new Yf(ff.changes.invert(ff.startState.doc), If, void 0, tf || ff.startState.selection, Vf)
      }
      static selection(ff) {
        return new Yf(void 0, Vf, void 0, void 0, ff)
      }
    }

    function Af(ff, tf, If, bf) {
      let ef = tf + 1 > If + 20 ? tf - If - 1 : 0,
        Lf = ff.slice(ef, tf);
      return Lf.push(bf), Lf
    }

    function Sf(ff, tf) {
      return ff.length ? tf.length ? ff.concat(tf) : ff : tf
    }
    const Vf = [],
      jf = 200;

    function Rf(ff, tf) {
      if (ff.length) {
        let If = ff[ff.length - 1],
          bf = If.selectionsAfter.slice(Math.max(0, If.selectionsAfter.length - jf));
        return bf.length && bf[bf.length - 1].eq(tf) ? ff : (bf.push(tf), Af(ff, ff.length - 1, 1e9, If.setSelAfter(bf)))
      }
      return [Yf.selection([tf])]
    }

    function Pf(ff) {
      let tf = ff[ff.length - 1],
        If = ff.slice();
      return If[ff.length - 1] = tf.setSelAfter(tf.selectionsAfter.slice(0, tf.selectionsAfter.length - 1)), If
    }

    function yf(ff, tf) {
      if (!ff.length) return ff;
      let If = ff.length,
        bf = Vf;
      for (; If;) {
        let ef = mf(ff[If - 1], tf, bf);
        if (ef.changes && !ef.changes.empty || ef.effects.length) {
          let tf = ff.slice(0, If);
          return tf[If - 1] = ef, tf
        }
        tf = ef.mapped, If--, bf = ef.selectionsAfter
      }
      return bf.length ? [Yf.selection(bf)] : Vf
    }

    function mf(ff, tf, If) {
      let bf = Sf(ff.selectionsAfter.length ? ff.selectionsAfter.map((ff => ff.map(tf))) : Vf, If);
      if (!ff.changes) return Yf.selection(bf);
      let ef = ff.changes.map(tf),
        Lf = tf.mapDesc(ff.changes, !0),
        Ef = ff.mapped ? ff.mapped.composeDesc(Lf) : Lf;
      return new Yf(ef, nf.F.mapEffects(ff.effects, tf), Ef, ff.startSelection.map(Lf), bf)
    }
    const hf = /^(input\.type|delete)($|\.)/;
    class vf {
      constructor(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
        this.done = ff, this.undone = tf, this.prevTime = If, this.prevUserEvent = bf
      }
      isolate() {
        return this.prevTime ? new vf(this.done, this.undone) : this
      }
      addChanges(ff, tf, If, bf, ef) {
        let Lf = this.done,
          Ef = Lf[Lf.length - 1];
        return Lf = Ef && Ef.changes && !Ef.changes.empty && ff.changes && (!If || hf.test(If)) && (!Ef.selectionsAfter.length && tf - this.prevTime < bf.newGroupDelay && bf.joinToEvent(ef, function(ff, tf) {
          let If = [],
            bf = !1;
          return ff.iterChangedRanges(((ff, tf) => If.push(ff, tf))), tf.iterChangedRanges(((ff, tf, ef, Lf) => {
            for (let nf = 0; nf < If.length;) {
              let ff = If[nf++],
                tf = If[nf++];
              Lf >= ff && ef <= tf && (bf = !0)
            }
          })), bf
        }(Ef.changes, ff.changes)) || "input.type.compose" == If) ? Af(Lf, Lf.length - 1, bf.minDepth, new Yf(ff.changes.compose(Ef.changes), Sf(nf.F.mapEffects(ff.effects, Ef.changes), Ef.effects), Ef.mapped, Ef.startSelection, Vf)) : Af(Lf, Lf.length, bf.minDepth, ff), new vf(Lf, Vf, tf, If)
      }
      addSelection(ff, tf, If, bf) {
        let ef = this.done.length ? this.done[this.done.length - 1].selectionsAfter : Vf;
        return ef.length > 0 && tf - this.prevTime < bf && If == this.prevUserEvent && If && /^select($|\.)/.test(If) && (Lf = ef[ef.length - 1], nf = ff, Lf.zD.length == nf.zD.length && 0 === Lf.zD.filter(((ff, tf) => ff.empty != nf.zD[tf].empty)).length) ? this : new vf(Rf(this.done, ff), this.undone, tf, If);
        var Lf, nf
      }
      addMapping(ff) {
        return new vf(yf(this.done, ff), yf(this.undone, ff), this.prevTime, this.prevUserEvent)
      }
      pop(ff, tf, If) {
        let bf = 0 == ff ? this.done : this.undone;
        if (0 == bf.length) return null;
        let ef = bf[bf.length - 1],
          Lf = ef.selectionsAfter[0] || (ef.startSelection ? ef.startSelection.map(ef.changes.invertedDesc, 1) : tf.selection);
        if (If && ef.selectionsAfter.length) return tf.update({
          selection: ef.selectionsAfter[ef.selectionsAfter.length - 1],
          annotations: Uf.of({
            side: ff,
            rest: Pf(bf),
            selection: Lf
          }),
          userEvent: 0 == ff ? "select.undo" : "select.redo",
          scrollIntoView: !0
        });
        if (ef.changes) {
          let If = 1 == bf.length ? Vf : bf.slice(0, bf.length - 1);
          return ef.mapped && (If = yf(If, ef.mapped)), tf.update({
            changes: ef.changes,
            selection: ef.startSelection,
            effects: ef.effects,
            annotations: Uf.of({
              side: ff,
              rest: If,
              selection: Lf
            }),
            filter: !1,
            userEvent: 0 == ff ? "undo" : "redo",
            scrollIntoView: !0
          })
        }
        return null
      }
    }
    vf.empty = new vf(Vf, Vf);
    const Nf = [{
      key: "Mod-z",
      run: Kf,
      preventDefault: !0
    }, {
      key: "Mod-y",
      mac: "Mod-Shift-z",
      run: lf,
      preventDefault: !0
    }, {
      linux: "Ctrl-Shift-z",
      run: lf,
      preventDefault: !0
    }, {
      key: "Mod-u",
      run: Bf,
      preventDefault: !0
    }, {
      key: "Alt-u",
      mac: "Mod-Shift-u",
      run: Qf,
      preventDefault: !0
    }];

    function Gf(ff, tf) {
      return nf.k.create(ff.zD.map(tf), ff.mainIndex)
    }

    function Zf(ff, tf) {
      return ff.update({
        selection: tf,
        scrollIntoView: !0,
        userEvent: "select"
      })
    }

    function xf(ff, tf) {
      let {
        state: If,
        dispatch: bf
      } = ff, ef = Gf(If.selection, tf);
      return !ef.eq(If.selection, !0) && (bf(Zf(If, ef)), !0)
    }

    function Mf(ff, tf) {
      return nf.k.cursor(tf ? ff.to : ff.from)
    }

    function Wf(ff, tf) {
      return xf(ff, (If => If.empty ? ff.moveByChar(If, tf) : Mf(If, tf)))
    }

    function qf(ff) {
      return ff.textDirectionAt(ff.state.selection.main.head) == Ef.d.LTR
    }
    const gf = ff => Wf(ff, !qf(ff)),
      pf = ff => Wf(ff, qf(ff));

    function Ff(ff, tf) {
      return xf(ff, (If => If.empty ? ff.moveByGroup(If, tf) : Mf(If, tf)))
    }
    "undefined" != typeof Intl && Intl.Segmenter;

    function Hf(ff, tf, If) {
      if (tf.type.prop(If)) return !0;
      let bf = tf.to - tf.from;
      return bf && (bf > 2 || /[^\s,.;:]/.test(ff.sliceDoc(tf.from, tf.to))) || tf.firstChild
    }

    function ft(ff, tf, If) {
      let bf, ef, Lf = (0, af.mb)(ff).resolveInner(tf.head),
        Ef = If ? df.j.closedBy : df.j.openedBy;
      for (let nf = tf.head;;) {
        let tf = If ? Lf.childAfter(nf) : Lf.childBefore(nf);
        if (!tf) break;
        Hf(ff, tf, Ef) ? Lf = tf : nf = If ? tf.to : tf.from
      }
      return ef = Lf.type.prop(Ef) && (bf = If ? (0, af.eb)(ff, Lf.from, 1) : (0, af.eb)(ff, Lf.to, -1)) && bf.matched ? If ? bf.end.to : bf.end.from : If ? Lf.to : Lf.from, nf.k.cursor(ef, If ? -1 : 1)
    }

    function tt(ff, tf) {
      return xf(ff, (If => {
        if (!If.empty) return Mf(If, tf);
        let bf = ff.moveVertically(If, tf);
        return bf.head != If.head ? bf : ff.moveToLineBoundary(If, tf)
      }))
    }
    const It = ff => tt(ff, !1),
      bt = ff => tt(ff, !0);

    function et(ff) {
      let tf, If = ff.scrollDOM.clientHeight < ff.scrollDOM.scrollHeight - 2,
        bf = 0,
        ef = 0;
      if (If) {
        for (let tf of ff.state.facet(Ef.f.scrollMargins)) {
          let If = tf(ff);
          (null === If || void 0 === If ? void 0 : If.top) && (bf = Math.max(null === If || void 0 === If ? void 0 : If.top, bf)), (null === If || void 0 === If ? void 0 : If.bottom) && (ef = Math.max(null === If || void 0 === If ? void 0 : If.bottom, ef))
        }
        tf = ff.scrollDOM.clientHeight - bf - ef
      } else tf = (ff.dom.ownerDocument.defaultView || window).innerHeight;
      return {
        marginTop: bf,
        marginBottom: ef,
        selfScroll: If,
        height: Math.max(ff.defaultLineHeight, tf - 5)
      }
    }

    function Lt(ff, tf) {
      let If, bf = et(ff),
        {
          state: ef
        } = ff,
        Lf = Gf(ef.selection, (If => If.empty ? ff.moveVertically(If, tf, bf.height) : Mf(If, tf)));
      if (Lf.eq(ef.selection)) return !1;
      if (bf.selfScroll) {
        let tf = ff.coordsAtPos(ef.selection.main.head),
          nf = ff.scrollDOM.getBoundingClientRect(),
          af = nf.top + bf.marginTop,
          df = nf.bottom - bf.marginBottom;
        tf && tf.top > af && tf.bottom < df && (If = Ef.f.scrollIntoView(Lf.main.head, {
          y: "start",
          yMargin: tf.top - af
        }))
      }
      return ff.dispatch(Zf(ef, Lf), {
        effects: If
      }), !0
    }
    const nt = ff => Lt(ff, !1),
      Et = ff => Lt(ff, !0);

    function dt(ff, tf, If) {
      let bf = ff.lineBlockAt(tf.head),
        ef = ff.moveToLineBoundary(tf, If);
      if (ef.head == tf.head && ef.head != (If ? bf.to : bf.from) && (ef = ff.moveToLineBoundary(tf, If, !1)), !If && ef.head == bf.from && bf.length) {
        let If = /^\s*/.exec(ff.state.sliceDoc(bf.from, Math.min(bf.from + 100, bf.to)))[0].length;
        If && tf.head != bf.from + If && (ef = nf.k.cursor(bf.from + If))
      }
      return ef
    }

    function ct(ff, tf, If) {
      let bf = !1,
        ef = Gf(ff.selection, (tf => {
          let ef = (0, af.eb)(ff, tf.head, -1) || (0, af.eb)(ff, tf.head, 1) || tf.head > 0 && (0, af.eb)(ff, tf.head - 1, 1) || tf.head < ff.doc.length && (0, af.eb)(ff, tf.head + 1, -1);
          if (!ef || !ef.end) return tf;
          bf = !0;
          let Lf = ef.start.from == tf.head ? ef.end.to : ef.end.from;
          return If ? nf.k.range(tf.anchor, Lf) : nf.k.cursor(Lf)
        }));
      return !!bf && (tf(Zf(ff, ef)), !0)
    }

    function st(ff, tf) {
      let If = Gf(ff.state.selection, (ff => {
        let If = tf(ff);
        return nf.k.range(ff.anchor, If.head, If.goalColumn, If.bidiLevel || void 0, If.assoc)
      }));
      return !If.eq(ff.state.selection) && (ff.dispatch(Zf(ff.state, If)), !0)
    }

    function Dt(ff, tf) {
      return st(ff, (If => ff.moveByChar(If, tf)))
    }
    const zt = ff => Dt(ff, !qf(ff)),
      ut = ff => Dt(ff, qf(ff));

    function Xt(ff, tf) {
      return st(ff, (If => ff.moveByGroup(If, tf)))
    }

    function ot(ff, tf) {
      return st(ff, (If => ff.moveVertically(If, tf)))
    }
    const Ct = ff => ot(ff, !1),
      wt = ff => ot(ff, !0);

    function Ut(ff, tf) {
      return st(ff, (If => ff.moveVertically(If, tf, et(ff).height)))
    }
    const Jt = ff => Ut(ff, !1),
      rt = ff => Ut(ff, !0),
      Tt = ff => {
        let {
          state: tf,
          dispatch: If
        } = ff;
        return If(Zf(tf, {
          anchor: 0
        })), !0
      },
      Ot = ff => {
        let {
          state: tf,
          dispatch: If
        } = ff;
        return If(Zf(tf, {
          anchor: tf.doc.length
        })), !0
      },
      kt = ff => {
        let {
          state: tf,
          dispatch: If
        } = ff;
        return If(Zf(tf, {
          anchor: tf.selection.main.anchor,
          head: 0
        })), !0
      },
      Kt = ff => {
        let {
          state: tf,
          dispatch: If
        } = ff;
        return If(Zf(tf, {
          anchor: tf.selection.main.anchor,
          head: tf.doc.length
        })), !0
      };

    function lt(ff, tf) {
      let {
        state: If
      } = ff, bf = If.selection, ef = If.selection.zD.slice();
      for (let Lf of If.selection.zD) {
        let bf = If.doc.lineAt(Lf.head);
        if (tf ? bf.to < ff.state.doc.length : bf.from > 0)
          for (let If = Lf;;) {
            let Lf = ff.moveVertically(If, tf);
            if (Lf.head < bf.from || Lf.head > bf.to) {
              ef.some((ff => ff.head == Lf.head)) || ef.push(Lf);
              break
            }
            if (Lf.head == If.head) break;
            If = Lf
          }
      }
      return ef.length != bf.zD.length && (ff.dispatch(Zf(If, nf.k.create(ef, ef.length - 1))), !0)
    }

    function Bt(ff, tf) {
      if (ff.state.readOnly) return !1;
      let If = "delete.selection",
        {
          state: bf
        } = ff,
        ef = bf.changeByRange((bf => {
          let {
            from: ef,
            to: Lf
          } = bf;
          if (ef == Lf) {
            let nf = tf(bf);
            nf < ef ? (If = "delete.backward", nf = Qt(ff, nf, !1)) : nf > ef && (If = "delete.forward", nf = Qt(ff, nf, !0)), ef = Math.min(ef, nf), Lf = Math.max(Lf, nf)
          } else ef = Qt(ff, ef, !1), Lf = Qt(ff, Lf, !0);
          return ef == Lf ? {
            range: bf
          } : {
            changes: {
              from: ef,
              to: Lf
            },
            range: nf.k.cursor(ef, ef < bf.head ? -1 : 1)
          }
        }));
      return !ef.changes.empty && (ff.dispatch(bf.update(ef, {
        scrollIntoView: !0,
        userEvent: If,
        effects: "delete.selection" == If ? Ef.f.announce.of(bf.phrase("Selection deleted")) : void 0
      })), !0)
    }

    function Qt(ff, tf, If) {
      if (ff instanceof Ef.f)
        for (let bf of ff.state.facet(Ef.f.atomicRanges).map((tf => tf(ff)))) bf.between(tf, tf, ((ff, bf) => {
          ff < tf && bf > tf && (tf = If ? bf : ff)
        }));
      return tf
    }
    const Yt = (ff, tf, If) => Bt(ff, (bf => {
        let ef, Lf, Ef = bf.from,
          {
            state: df
          } = ff,
          sf = df.doc.lineAt(Ef);
        if (If && !tf && Ef > sf.from && Ef < sf.from + 200 && !/[^ \t]/.test(ef = sf.text.slice(0, Ef - sf.from))) {
          if ("\t" == ef[ef.length - 1]) return Ef - 1;
          let ff = (0, nf.V)(ef, df.tabSize) % (0, af.S)(df) || (0, af.S)(df);
          for (let tf = 0; tf < ff && " " == ef[ef.length - 1 - tf]; tf++) Ef--;
          Lf = Ef
        } else Lf = (0, nf.Y)(sf.text, Ef - sf.from, tf, tf) + sf.from, Lf == Ef && sf.number != (tf ? df.doc.lines : 1) ? Lf += tf ? 1 : -1 : !tf && /[\ufe00-\ufe0f]/.test(sf.text.slice(Lf - sf.from, Ef - sf.from)) && (Lf = (0, nf.Y)(sf.text, Lf - sf.from, !1, !1) + sf.from);
        return Lf
      })),
      At = ff => Yt(ff, !1, !0),
      St = ff => Yt(ff, !0, !1),
      Vt = (ff, tf) => Bt(ff, (If => {
        let bf = If.head,
          {
            state: ef
          } = ff,
          Lf = ef.doc.lineAt(bf),
          Ef = ef.charCategorizer(bf);
        for (let ff = null;;) {
          if (bf == (tf ? Lf.to : Lf.from)) {
            bf == If.head && Lf.number != (tf ? ef.doc.lines : 1) && (bf += tf ? 1 : -1);
            break
          }
          let af = (0, nf.Y)(Lf.text, bf - Lf.from, tf) + Lf.from,
            df = Lf.text.slice(Math.min(bf, af) - Lf.from, Math.max(bf, af) - Lf.from),
            sf = Ef(df);
          if (null != ff && sf != ff) break;
          " " == df && bf == If.head || (ff = sf), bf = af
        }
        return bf
      })),
      jt = ff => Vt(ff, !1);

    function Rt(ff) {
      let tf = [],
        If = -1;
      for (let bf of ff.selection.zD) {
        let ef = ff.doc.lineAt(bf.from),
          Lf = ff.doc.lineAt(bf.to);
        if (bf.empty || bf.to != Lf.from || (Lf = ff.doc.lineAt(bf.to - 1)), If >= ef.number) {
          let ff = tf[tf.length - 1];
          ff.to = Lf.to, ff.zD.push(bf)
        } else tf.push({
          from: ef.from,
          to: Lf.to,
          zD: [bf]
        });
        If = Lf.number + 1
      }
      return tf
    }

    function Pt(ff, tf, If) {
      if (ff.readOnly) return !1;
      let bf = [],
        ef = [];
      for (let Lf of Rt(ff)) {
        if (If ? Lf.to == ff.doc.length : 0 == Lf.from) continue;
        let tf = ff.doc.lineAt(If ? Lf.to + 1 : Lf.from - 1),
          Ef = tf.length + 1;
        if (If) {
          bf.push({
            from: Lf.to,
            to: tf.to
          }, {
            from: Lf.from,
            insert: tf.text + ff.lineBreak
          });
          for (let tf of Lf.zD) ef.push(nf.k.range(Math.min(ff.doc.length, tf.anchor + Ef), Math.min(ff.doc.length, tf.head + Ef)))
        } else {
          bf.push({
            from: tf.from,
            to: Lf.from
          }, {
            from: Lf.to,
            insert: ff.lineBreak + tf.text
          });
          for (let ff of Lf.zD) ef.push(nf.k.range(ff.anchor - Ef, ff.head - Ef))
        }
      }
      return !!bf.length && (tf(ff.update({
        changes: bf,
        scrollIntoView: !0,
        selection: nf.k.create(ef, ff.selection.mainIndex),
        userEvent: "move.line"
      })), !0)
    }

    function yt(ff, tf, If) {
      if (ff.readOnly) return !1;
      let bf = [];
      for (let Lf of Rt(ff)) If ? bf.push({
        from: Lf.from,
        insert: ff.doc.slice(Lf.from, Lf.to) + ff.lineBreak
      }) : bf.push({
        from: Lf.to,
        insert: ff.lineBreak + ff.doc.slice(Lf.from, Lf.to)
      });
      let ef = ff.changes(bf);
      return tf(ff.update({
        changes: ef,
        selection: ff.selection.map(ef, If ? 1 : -1),
        scrollIntoView: !0,
        userEvent: "input.copyline"
      })), !0
    }
    const mt = ht(!1);

    function ht(ff) {
      return tf => {
        let {
          state: If,
          dispatch: bf
        } = tf;
        if (If.readOnly) return !1;
        let ef = If.changeByRange((tf => {
          let {
            from: bf,
            to: ef
          } = tf, Lf = If.doc.lineAt(bf), Ef = !ff && bf == ef && function(ff, tf) {
            if (/\(\)|\[\]|\{\}/.test(ff.sliceDoc(tf - 1, tf + 1))) return {
              from: tf,
              to: tf
            };
            let If, bf = (0, af.mb)(ff).resolveInner(tf),
              ef = bf.childBefore(tf),
              Lf = bf.childAfter(tf);
            return ef && Lf && ef.to <= tf && Lf.from >= tf && (If = ef.type.prop(df.j.closedBy)) && If.indexOf(Lf.name) > -1 && ff.doc.lineAt(ef.to).from == ff.doc.lineAt(Lf.from).from && !/\S/.test(ff.sliceDoc(ef.to, Lf.from)) ? {
              from: ef.to,
              to: Lf.from
            } : null
          }(If, bf);
          ff && (bf = ef = (ef <= Lf.to ? Lf : If.doc.lineAt(ef)).to);
          let sf = new af.h(If, {
              simulateBreak: bf,
              simulateDoubleBreak: !!Ef
            }),
            Df = (0, af.W)(sf, bf);
          for (null == Df && (Df = (0, nf.V)(/^\s*/.exec(If.doc.lineAt(bf).text)[0], If.tabSize)); ef < Lf.to && /\s/.test(Lf.text[ef - Lf.from]);) ef++;
          Ef ? ({
            from: bf,
            to: ef
          } = Ef) : bf > Lf.from && bf < Lf.from + 100 && !/\S/.test(Lf.text.slice(0, bf)) && (bf = Lf.from);
          let zf = ["", (0, af.cb)(If, Df)];
          return Ef && zf.push((0, af.cb)(If, sf.lineIndent(Lf.from, -1))), {
            changes: {
              from: bf,
              to: ef,
              insert: nf.J.of(zf)
            },
            range: nf.k.cursor(bf + 1 + zf[1].length)
          }
        }));
        return bf(If.update(ef, {
          scrollIntoView: !0,
          userEvent: "input"
        })), !0
      }
    }

    function vt(ff, tf) {
      let If = -1;
      return ff.changeByRange((bf => {
        let ef = [];
        for (let nf = bf.from; nf <= bf.to;) {
          let Lf = ff.doc.lineAt(nf);
          Lf.number > If && (bf.empty || bf.to > Lf.from) && (tf(Lf, ef, bf), If = Lf.number), nf = Lf.to + 1
        }
        let Lf = ff.changes(ef);
        return {
          changes: ef,
          range: nf.k.range(Lf.mapPos(bf.anchor, 1), Lf.mapPos(bf.head, 1))
        }
      }))
    }
    const Nt = ff => {
        let {
          state: tf,
          dispatch: If
        } = ff;
        return !tf.readOnly && (If(tf.update(vt(tf, ((ff, If) => {
          If.push({
            from: ff.from,
            insert: tf.facet(af.db)
          })
        })), {
          userEvent: "input.indent"
        })), !0)
      },
      Gt = ff => {
        let {
          state: tf,
          dispatch: If
        } = ff;
        return !tf.readOnly && (If(tf.update(vt(tf, ((ff, If) => {
          let bf = /^\s*/.exec(ff.text)[0];
          if (!bf) return;
          let ef = (0, nf.V)(bf, tf.tabSize),
            Lf = 0,
            Ef = (0, af.cb)(tf, Math.max(0, ef - (0, af.S)(tf)));
          for (; Lf < bf.length && Lf < Ef.length && bf.charCodeAt(Lf) == Ef.charCodeAt(Lf);) Lf++;
          If.push({
            from: ff.from + Lf,
            to: ff.from + bf.length,
            insert: Ef.slice(Lf)
          })
        })), {
          userEvent: "delete.dedent"
        })), !0)
      },
      Zt = [{
        key: "Alt-ArrowLeft",
        mac: "Ctrl-ArrowLeft",
        run: ff => xf(ff, (tf => ft(ff.state, tf, !qf(ff)))),
        shift: ff => st(ff, (tf => ft(ff.state, tf, !qf(ff))))
      }, {
        key: "Alt-ArrowRight",
        mac: "Ctrl-ArrowRight",
        run: ff => xf(ff, (tf => ft(ff.state, tf, qf(ff)))),
        shift: ff => st(ff, (tf => ft(ff.state, tf, qf(ff))))
      }, {
        key: "Alt-ArrowUp",
        run: ff => {
          let {
            state: tf,
            dispatch: If
          } = ff;
          return Pt(tf, If, !1)
        }
      }, {
        key: "Shift-Alt-ArrowUp",
        run: ff => {
          let {
            state: tf,
            dispatch: If
          } = ff;
          return yt(tf, If, !1)
        }
      }, {
        key: "Alt-ArrowDown",
        run: ff => {
          let {
            state: tf,
            dispatch: If
          } = ff;
          return Pt(tf, If, !0)
        }
      }, {
        key: "Shift-Alt-ArrowDown",
        run: ff => {
          let {
            state: tf,
            dispatch: If
          } = ff;
          return yt(tf, If, !0)
        }
      }, {
        key: "Mod-Alt-ArrowUp",
        run: ff => lt(ff, !1)
      }, {
        key: "Mod-Alt-ArrowDown",
        run: ff => lt(ff, !0)
      }, {
        key: "Escape",
        run: ff => {
          let {
            state: tf,
            dispatch: If
          } = ff, bf = tf.selection, ef = null;
          return bf.zD.length > 1 ? ef = nf.k.create([bf.main]) : bf.main.empty || (ef = nf.k.create([nf.k.cursor(bf.main.head)])), !!ef && (If(Zf(tf, ef)), !0)
        }
      }, {
        key: "Mod-Enter",
        run: ht(!0)
      }, {
        key: "Alt-l",
        mac: "Ctrl-l",
        run: ff => {
          let {
            state: tf,
            dispatch: If
          } = ff, bf = Rt(tf).map((ff => {
            let {
              from: If,
              to: bf
            } = ff;
            return nf.k.range(If, Math.min(bf + 1, tf.doc.length))
          }));
          return If(tf.update({
            selection: nf.k.create(bf),
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Mod-i",
        run: ff => {
          let {
            state: tf,
            dispatch: If
          } = ff, bf = Gf(tf.selection, (ff => {
            let If = (0, af.mb)(tf),
              bf = If.resolveStack(ff.from, 1);
            if (ff.empty) {
              let tf = If.resolveStack(ff.from, -1);
              tf.node.from >= bf.node.from && tf.node.to <= bf.node.to && (bf = tf)
            }
            for (let tf = bf; tf; tf = tf.next) {
              let {
                node: If
              } = tf;
              if ((If.from < ff.from && If.to >= ff.to || If.to > ff.to && If.from <= ff.from) && tf.next) return nf.k.range(If.to, If.from)
            }
            return ff
          }));
          return !bf.eq(tf.selection) && (If(Zf(tf, bf)), !0)
        },
        preventDefault: !0
      }, {
        key: "Mod-[",
        run: Gt
      }, {
        key: "Mod-]",
        run: Nt
      }, {
        key: "Mod-Alt-\\",
        run: ff => {
          let {
            state: tf,
            dispatch: If
          } = ff;
          if (tf.readOnly) return !1;
          let bf = Object.create(null),
            ef = new af.h(tf, {
              overrideIndentation: ff => {
                let tf = bf[ff];
                return null == tf ? -1 : tf
              }
            }),
            Lf = vt(tf, ((ff, If, Lf) => {
              let nf = (0, af.W)(ef, ff.from);
              if (null == nf) return;
              /\S/.test(ff.text) || (nf = 0);
              let Ef = /^\s*/.exec(ff.text)[0],
                df = (0, af.cb)(tf, nf);
              (Ef != df || Lf.from < ff.from + Ef.length) && (bf[ff.from] = nf, If.push({
                from: ff.from,
                to: ff.from + Ef.length,
                insert: df
              }))
            }));
          return Lf.changes.empty || If(tf.update(Lf, {
            userEvent: "indent"
          })), !0
        }
      }, {
        key: "Shift-Mod-k",
        run: ff => {
          if (ff.state.readOnly) return !1;
          let {
            state: tf
          } = ff, If = tf.changes(Rt(tf).map((ff => {
            let {
              from: If,
              to: bf
            } = ff;
            return If > 0 ? If-- : bf < tf.doc.length && bf++, {
              from: If,
              to: bf
            }
          }))), bf = Gf(tf.selection, (tf => {
            let If;
            if (ff.lineWrapping) {
              let bf = ff.lineBlockAt(tf.head),
                ef = ff.coordsAtPos(tf.head, tf.assoc || 1);
              ef && (If = bf.bottom + ff.documentTop - ef.bottom + ff.defaultLineHeight / 2)
            }
            return ff.moveVertically(tf, !0, If)
          })).map(If);
          return ff.dispatch({
            changes: If,
            selection: bf,
            scrollIntoView: !0,
            userEvent: "delete.line"
          }), !0
        }
      }, {
        key: "Shift-Mod-\\",
        run: ff => {
          let {
            state: tf,
            dispatch: If
          } = ff;
          return ct(tf, If, !1)
        }
      }, {
        key: "Mod-/",
        run: ff => {
          let {
            state: tf
          } = ff, If = tf.doc.lineAt(tf.selection.main.from), bf = Xf(ff.state, If.from);
          return bf.line ? Df(ff) : !!bf.block && uf(ff)
        }
      }, {
        key: "Alt-A",
        run: zf
      }, {
        key: "Ctrl-m",
        mac: "Shift-Alt-m",
        run: ff => (ff.setTabFocusMode(), !0)
      }].concat([{
        key: "ArrowLeft",
        run: gf,
        shift: zt,
        preventDefault: !0
      }, {
        key: "Mod-ArrowLeft",
        mac: "Alt-ArrowLeft",
        run: ff => Ff(ff, !qf(ff)),
        shift: ff => Xt(ff, !qf(ff)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowLeft",
        run: ff => xf(ff, (tf => dt(ff, tf, !qf(ff)))),
        shift: ff => st(ff, (tf => dt(ff, tf, !qf(ff)))),
        preventDefault: !0
      }, {
        key: "ArrowRight",
        run: pf,
        shift: ut,
        preventDefault: !0
      }, {
        key: "Mod-ArrowRight",
        mac: "Alt-ArrowRight",
        run: ff => Ff(ff, qf(ff)),
        shift: ff => Xt(ff, qf(ff)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowRight",
        run: ff => xf(ff, (tf => dt(ff, tf, qf(ff)))),
        shift: ff => st(ff, (tf => dt(ff, tf, qf(ff)))),
        preventDefault: !0
      }, {
        key: "ArrowUp",
        run: It,
        shift: Ct,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowUp",
        run: Tt,
        shift: kt
      }, {
        mac: "Ctrl-ArrowUp",
        run: nt,
        shift: Jt
      }, {
        key: "ArrowDown",
        run: bt,
        shift: wt,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowDown",
        run: Ot,
        shift: Kt
      }, {
        mac: "Ctrl-ArrowDown",
        run: Et,
        shift: rt
      }, {
        key: "PageUp",
        run: nt,
        shift: Jt
      }, {
        key: "PageDown",
        run: Et,
        shift: rt
      }, {
        key: "Home",
        run: ff => xf(ff, (tf => dt(ff, tf, !1))),
        shift: ff => st(ff, (tf => dt(ff, tf, !1))),
        preventDefault: !0
      }, {
        key: "Mod-Home",
        run: Tt,
        shift: kt
      }, {
        key: "End",
        run: ff => xf(ff, (tf => dt(ff, tf, !0))),
        shift: ff => st(ff, (tf => dt(ff, tf, !0))),
        preventDefault: !0
      }, {
        key: "Mod-End",
        run: Ot,
        shift: Kt
      }, {
        key: "Enter",
        run: mt,
        shift: mt
      }, {
        key: "Mod-a",
        run: ff => {
          let {
            state: tf,
            dispatch: If
          } = ff;
          return If(tf.update({
            selection: {
              anchor: 0,
              head: tf.doc.length
            },
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Backspace",
        run: At,
        shift: At,
        preventDefault: !0
      }, {
        key: "Delete",
        run: St,
        preventDefault: !0
      }, {
        key: "Mod-Backspace",
        mac: "Alt-Backspace",
        run: jt,
        preventDefault: !0
      }, {
        key: "Mod-Delete",
        mac: "Alt-Delete",
        run: ff => Vt(ff, !0),
        preventDefault: !0
      }, {
        mac: "Mod-Backspace",
        run: ff => Bt(ff, (tf => {
          let If = ff.moveToLineBoundary(tf, !1).head;
          return tf.head > If ? If : Math.max(0, tf.head - 1)
        })),
        preventDefault: !0
      }, {
        mac: "Mod-Delete",
        run: ff => Bt(ff, (tf => {
          let If = ff.moveToLineBoundary(tf, !0).head;
          return tf.head < If ? If : Math.min(ff.state.doc.length, tf.head + 1)
        })),
        preventDefault: !0
      }].concat([{
        key: "Ctrl-b",
        run: gf,
        shift: zt,
        preventDefault: !0
      }, {
        key: "Ctrl-f",
        run: pf,
        shift: ut
      }, {
        key: "Ctrl-p",
        run: It,
        shift: Ct
      }, {
        key: "Ctrl-n",
        run: bt,
        shift: wt
      }, {
        key: "Ctrl-a",
        run: ff => xf(ff, (tf => nf.k.cursor(ff.lineBlockAt(tf.head).from, 1))),
        shift: ff => st(ff, (tf => nf.k.cursor(ff.lineBlockAt(tf.head).from)))
      }, {
        key: "Ctrl-e",
        run: ff => xf(ff, (tf => nf.k.cursor(ff.lineBlockAt(tf.head).to, -1))),
        shift: ff => st(ff, (tf => nf.k.cursor(ff.lineBlockAt(tf.head).to)))
      }, {
        key: "Ctrl-d",
        run: St
      }, {
        key: "Ctrl-h",
        run: At
      }, {
        key: "Ctrl-k",
        run: ff => Bt(ff, (tf => {
          let If = ff.lineBlockAt(tf.head).to;
          return tf.head < If ? If : Math.min(ff.state.doc.length, tf.head + 1)
        }))
      }, {
        key: "Ctrl-Alt-h",
        run: jt
      }, {
        key: "Ctrl-o",
        run: ff => {
          let {
            state: tf,
            dispatch: If
          } = ff;
          if (tf.readOnly) return !1;
          let bf = tf.changeByRange((ff => ({
            changes: {
              from: ff.from,
              to: ff.to,
              insert: nf.J.of(["", ""])
            },
            range: nf.k.cursor(ff.from)
          })));
          return If(tf.update(bf, {
            scrollIntoView: !0,
            userEvent: "input"
          })), !0
        }
      }, {
        key: "Ctrl-t",
        run: ff => {
          let {
            state: tf,
            dispatch: If
          } = ff;
          if (tf.readOnly) return !1;
          let bf = tf.changeByRange((ff => {
            if (!ff.empty || 0 == ff.from || ff.from == tf.doc.length) return {
              range: ff
            };
            let If = ff.from,
              bf = tf.doc.lineAt(If),
              ef = If == bf.from ? If - 1 : (0, nf.Y)(bf.text, If - bf.from, !1) + bf.from,
              Lf = If == bf.to ? If + 1 : (0, nf.Y)(bf.text, If - bf.from, !0) + bf.from;
            return {
              changes: {
                from: ef,
                to: Lf,
                insert: tf.doc.slice(If, Lf).append(tf.doc.slice(ef, If))
              },
              range: nf.k.cursor(Lf)
            }
          }));
          return !bf.changes.empty && (If(tf.update(bf, {
            scrollIntoView: !0,
            userEvent: "move.character"
          })), !0)
        }
      }, {
        key: "Ctrl-v",
        run: Et
      }].map((ff => ({
        mac: ff.key,
        run: ff.run,
        shift: ff.shift
      }))))),
      xt = {
        key: "Tab",
        run: Nt,
        shift: Gt
      };
    var it = If(53311),
      Mt = If(53256),
      Wt = If(53317),
      qt = function(ff) {
        void 0 === ff && (ff = {});
        var {
          crosshairCursor: tf = !1
        } = ff, If = [];
        !1 !== ff.closeBracketsKeymap && (If = If.concat(Mt.g)), !1 !== ff.defaultKeymap && (If = If.concat(Zt)), !1 !== ff.searchKeymap && (If = If.concat(it.i)), !1 !== ff.historyKeymap && (If = If.concat(Nf)), !1 !== ff.foldKeymap && (If = If.concat(af.J)), !1 !== ff.completionKeymap && (If = If.concat(Mt.o)), !1 !== ff.lintKeymap && (If = If.concat(Wt.c));
        var bf = [];
        return !1 !== ff.lineNumbers && bf.push((0, Ef.P)()), !1 !== ff.highlightActiveLineGutter && bf.push((0, Ef.F)()), !1 !== ff.highlightSpecialChars && bf.push((0, Ef.H)()), !1 !== ff.history && bf.push(function() {
          let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return [Of, Tf.of(ff), Ef.f.domEventHandlers({
            beforeinput(ff, tf) {
              let If = "historyUndo" == ff.inputType ? Kf : "historyRedo" == ff.inputType ? lf : null;
              return !!If && (ff.preventDefault(), If(tf))
            }
          })]
        }()), !1 !== ff.foldGutter && bf.push((0, af.C)()), !1 !== ff.drawSelection && bf.push((0, Ef.q)()), !1 !== ff.dropCursor && bf.push((0, Ef.u)()), !1 !== ff.allowMultipleSelections && bf.push(nf.l.allowMultipleSelections.of(!0)), !1 !== ff.indentOnInput && bf.push((0, af.ab)()), !1 !== ff.syntaxHighlighting && bf.push((0, af.kb)(af.s, {
          fallback: !0
        })), !1 !== ff.bracketMatching && bf.push((0, af.q)()), !1 !== ff.closeBrackets && bf.push((0, Mt.h)()), !1 !== ff.autocompletion && bf.push((0, Mt.d)()), !1 !== ff.rectangularSelection && bf.push((0, Ef.U)()), !1 !== tf && bf.push((0, Ef.p)()), !1 !== ff.highlightActiveLine && bf.push((0, Ef.G)()), !1 !== ff.highlightSelectionMatches && bf.push((0, it.f)()), ff.tabSize && "number" === typeof ff.tabSize && bf.push(af.db.of(" ".repeat(ff.tabSize))), bf.concat([Ef.L.of(If.flat())]).filter(Boolean)
      },
      gt = If(53290);
    const pt = "#e5c07b",
      Ft = "#e06c75",
      Ht = "#56b6c2",
      fI = "#ffffff",
      tI = "#abb2bf",
      II = "#7d8799",
      bI = "#61afef",
      eI = "#98c379",
      LI = "#d19a66",
      nI = "#c678dd",
      EI = "#21252b",
      aI = "#2c313a",
      dI = "#282c34",
      cI = "#353a42",
      sI = "#3E4451",
      DI = "#528bff",
      zI = Ef.f.theme({
        "&": {
          color: tI,
          backgroundColor: dI
        },
        ".cm-content": {
          caretColor: DI
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: DI
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: sI
        },
        ".cm-panels": {
          backgroundColor: EI,
          color: tI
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
          backgroundColor: dI,
          color: II,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: aI
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#ddd"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: cI
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: cI,
          borderBottomColor: cI
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: aI,
            color: tI
          }
        }
      }, {
        dark: !0
      }),
      uI = af.e.define([{
        tag: gt.l.keyword,
        color: nI
      }, {
        tag: [gt.l.name, gt.l.deleted, gt.l.character, gt.l.propertyName, gt.l.macroName],
        color: Ft
      }, {
        tag: [gt.l.function(gt.l.variableName), gt.l.labelName],
        color: bI
      }, {
        tag: [gt.l.color, gt.l.constant(gt.l.name), gt.l.standard(gt.l.name)],
        color: LI
      }, {
        tag: [gt.l.definition(gt.l.name), gt.l.separator],
        color: tI
      }, {
        tag: [gt.l.typeName, gt.l.className, gt.l.number, gt.l.changed, gt.l.annotation, gt.l.modifier, gt.l.self, gt.l.namespace],
        color: pt
      }, {
        tag: [gt.l.operator, gt.l.operatorKeyword, gt.l.url, gt.l.escape, gt.l.regexp, gt.l.link, gt.l.special(gt.l.string)],
        color: Ht
      }, {
        tag: [gt.l.meta, gt.l.comment],
        color: II
      }, {
        tag: gt.l.strong,
        fontWeight: "bold"
      }, {
        tag: gt.l.emphasis,
        fontStyle: "italic"
      }, {
        tag: gt.l.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: gt.l.link,
        color: II,
        textDecoration: "underline"
      }, {
        tag: gt.l.heading,
        fontWeight: "bold",
        color: Ft
      }, {
        tag: [gt.l.atom, gt.l.bool, gt.l.special(gt.l.variableName)],
        color: LI
      }, {
        tag: [gt.l.processingInstruction, gt.l.string, gt.l.inserted],
        color: eI
      }, {
        tag: gt.l.invalid,
        color: fI
      }]),
      XI = [zI, (0, af.kb)(uI)];
    var oI = Ef.f.theme({
      "&": {
        backgroundColor: "#fff"
      }
    }, {
      dark: !1
    });
    class CI {
      constructor(ff, tf) {
        this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = tf, this.timeoutMS = tf, this.callbacks.push(ff)
      }
      tD() {
        if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
          this.isTimeExhausted = !0;
          var ff = this.callbacks.slice();
          this.callbacks.length = 0, ff.forEach((ff => {
            try {
              ff()
            } catch (tf) {
              console.error("TimeoutLatch callback error:", tf)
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
    class wI {
      constructor() {
        this.interval = null, this.latches = new Set
      }
      add(ff) {
        this.latches.add(ff), this.start()
      }
      remove(ff) {
        this.latches.delete(ff), 0 === this.latches.size && this.stop()
      }
      start() {
        null === this.interval && (this.interval = setInterval((() => {
          this.latches.forEach((ff => {
            ff.tD(), ff.isDone && this.remove(ff)
          }))
        }), 1))
      }
      stop() {
        null !== this.interval && (clearInterval(this.interval), this.interval = null)
      }
    }
    var UI = null,
      JI = nf.c.define(),
      rI = [];

    function TI(ff) {
      var {
        value: tf,
        selection: If,
        onChange: bf,
        onStatistics: ef,
        onCreateEditor: af,
        onUpdate: df,
        extensions: sf = rI,
        autoFocus: Df,
        theme: zf = "light",
        height: uf = null,
        minHeight: Xf = null,
        maxHeight: of = null,
        width: Cf = null,
        minWidth: wf = null,
        maxWidth: Uf = null,
        placeholder: Jf = "",
        editable: rf = !0,
        readOnly: Tf = !1,
        indentWithTab: Of = !0,
        basicSetup: kf = !0,
        root: Kf,
        initialState: lf
      } = ff, [Bf, Qf] = (0, Lf.useState)(), [Yf, Af] = (0, Lf.useState)(), [Sf, Vf] = (0, Lf.useState)(), jf = (0, Lf.useState)((() => ({
        current: null
      })))[0], Rf = (0, Lf.useState)((() => ({
        current: null
      })))[0], Pf = Ef.f.theme({
        "&": {
          height: uf,
          minHeight: Xf,
          maxHeight: of,
          width: Cf,
          minWidth: wf,
          maxWidth: Uf
        },
        "& .cm-scroller": {
          height: "100% !important"
        }
      }), yf = Ef.f.updateListener.of((ff => {
        if (ff.docChanged && "function" === typeof bf && !ff.transactions.some((ff => ff.annotation(JI)))) {
          jf.current ? jf.current.reset() : (jf.current = new CI((() => {
            if (Rf.current) {
              var ff = Rf.current;
              Rf.current = null, ff()
            }
            jf.current = null
          }), 200), ("undefined" === typeof window ? new wI : (UI || (UI = new wI), UI)).add(jf.current));
          var tf = ff.state.doc.toString();
          bf(tf, ff)
        }
        ef && ef((ff => ({
          line: ff.state.doc.lineAt(ff.state.selection.main.from),
          lineCount: ff.state.doc.lines,
          lineBreak: ff.state.lineBreak,
          length: ff.state.doc.length,
          readOnly: ff.state.readOnly,
          tabSize: ff.state.tabSize,
          selection: ff.state.selection,
          selectionAsSingle: ff.state.selection.asSingle().main,
          zD: ff.state.selection.zD,
          selectionCode: ff.state.sliceDoc(ff.state.selection.main.from, ff.state.selection.main.to),
          selections: ff.state.selection.zD.map((tf => ff.state.sliceDoc(tf.from, tf.to))),
          selectedText: ff.state.selection.zD.some((ff => !ff.empty))
        }))(ff))
      })), mf = function(ff) {
        void 0 === ff && (ff = {});
        var {
          indentWithTab: tf = !0,
          editable: If = !0,
          readOnly: bf = !1,
          theme: ef = "light",
          placeholder: Lf = "",
          basicSetup: af = !0
        } = ff, df = [];
        switch (tf && df.unshift(Ef.L.of([xt])), af && ("boolean" === typeof af ? df.unshift(qt()) : df.unshift(qt(af))), Lf && df.unshift((0, Ef.R)(Lf)), ef) {
          case "light":
            df.push(oI);
            break;
          case "dark":
            df.push(XI);
            break;
          case "none":
            break;
          default:
            df.push(ef)
        }
        return !1 === If && df.push(Ef.f.editable.of(!1)), bf && df.push(nf.l.readOnly.of(!0)), [...df]
      }({
        theme: zf,
        editable: rf,
        readOnly: Tf,
        placeholder: Jf,
        indentWithTab: Of,
        basicSetup: kf
      }), hf = [yf, Pf, ...mf];
      return df && "function" === typeof df && hf.push(Ef.f.updateListener.of(df)), hf = hf.concat(sf), (0, Lf.useLayoutEffect)((() => {
        if (Bf && !Sf) {
          var ff = {
              doc: tf,
              selection: If,
              extensions: hf
            },
            bf = lf ? nf.l.fromJSON(lf.json, ff, lf.fields) : nf.l.create(ff);
          if (Vf(bf), !Yf) {
            var ef = new Ef.f({
              state: bf,
              parent: Bf,
              root: Kf
            });
            Af(ef), af && af(ef, bf)
          }
        }
        return () => {
          Yf && (Vf(void 0), Af(void 0))
        }
      }), [Bf, Sf]), (0, Lf.useEffect)((() => {
        ff.container && Qf(ff.container)
      }), [ff.container]), (0, Lf.useEffect)((() => () => {
        Yf && (Yf.destroy(), Af(void 0)), jf.current && (jf.current.cancel(), jf.current = null)
      }), [Yf]), (0, Lf.useEffect)((() => {
        Df && Yf && Yf.focus()
      }), [Df, Yf]), (0, Lf.useEffect)((() => {
        Yf && Yf.dispatch({
          effects: nf.F.reconfigure.of(hf)
        })
      }), [zf, sf, uf, Xf, of, Cf, wf, Uf, Jf, rf, Tf, Of, kf, bf, df]), (0, Lf.useEffect)((() => {
        if (void 0 !== tf) {
          var ff = Yf ? Yf.state.doc.toString() : "";
          if (Yf && tf !== ff) {
            var If = () => {
              Yf && tf !== Yf.state.doc.toString() && Yf.dispatch({
                changes: {
                  from: 0,
                  to: Yf.state.doc.toString().length,
                  insert: tf || ""
                },
                annotations: [JI.of(!0)]
              })
            };
            jf.current && !jf.current.isDone ? Rf.current = If : If()
          }
        }
      }), [tf, Yf]), {
        state: Sf,
        setState: Vf,
        view: Yf,
        setView: Af,
        container: Bf,
        setContainer: Qf
      }
    }
    var OI = If(1474),
      kI = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly", "root", "initialState"],
      KI = (0, Lf.forwardRef)(((ff, tf) => {
        var {
          className: If,
          value: nf = "",
          selection: Ef,
          extensions: af = [],
          onChange: df,
          onStatistics: sf,
          onCreateEditor: Df,
          onUpdate: zf,
          autoFocus: uf,
          theme: Xf = "light",
          height: of,
          minHeight: Cf,
          maxHeight: wf,
          width: Uf,
          minWidth: Jf,
          maxWidth: rf,
          basicSetup: Tf,
          placeholder: Of,
          indentWithTab: kf,
          editable: Kf,
          readOnly: lf,
          root: Bf,
          initialState: Qf
        } = ff, Yf = (0, ef.b)(ff, kI), Af = (0, Lf.useRef)(null), {
          state: Sf,
          view: Vf,
          container: jf,
          setContainer: Rf
        } = TI({
          root: Bf,
          value: nf,
          autoFocus: uf,
          theme: Xf,
          height: of,
          minHeight: Cf,
          maxHeight: wf,
          width: Uf,
          minWidth: Jf,
          maxWidth: rf,
          basicSetup: Tf,
          placeholder: Of,
          indentWithTab: kf,
          editable: Kf,
          readOnly: lf,
          selection: Ef,
          onChange: df,
          onStatistics: sf,
          onCreateEditor: Df,
          onUpdate: zf,
          extensions: af,
          initialState: Qf
        });
        (0, Lf.useImperativeHandle)(tf, (() => ({
          editor: Af.current,
          state: Sf,
          view: Vf
        })), [Af, jf, Sf, Vf]);
        var Pf = (0, Lf.useCallback)((ff => {
          Af.current = ff, Rf(ff)
        }), [Rf]);
        if ("string" !== typeof nf) throw new Error("value must be typeof string but got " + typeof nf);
        var yf = "string" === typeof Xf ? "cm-theme-" + Xf : "cm-theme";
        return (0, OI.jsx)("div", (0, bf.b)({
          ref: Pf,
          className: yf + (If ? " " + If : "")
        }, Yf))
      }));
    KI.displayName = "CodeMirror";
    const lI = KI
  },
  53279: (ff, tf, If) => {
    function bf() {
      var ff = arguments[0];
      "string" == typeof ff && (ff = document.createElement(ff));
      var tf = 1,
        If = arguments[1];
      if (If && "object" == typeof If && null == If.nodeType && !Array.isArray(If)) {
        for (var bf in If)
          if (Object.prototype.hasOwnProperty.call(If, bf)) {
            var Lf = If[bf];
            "string" == typeof Lf ? ff.setAttribute(bf, Lf) : null != Lf && (ff[bf] = Lf)
          } tf++
      }
      for (; tf < arguments.length; tf++) ef(ff, arguments[tf]);
      return ff
    }

    function ef(ff, tf) {
      if ("string" == typeof tf) ff.appendChild(document.createTextNode(tf));
      else if (null == tf);
      else if (null != tf.nodeType) ff.appendChild(tf);
      else {
        if (!Array.isArray(tf)) throw new RangeError("Unsupported child node: " + tf);
        for (var If = 0; If < tf.length; If++) ef(ff, tf[If])
      }
    }
    If.d(tf, {
      c: () => bf
    })
  },
  53271: (ff, tf, If) => {
    If.d(tf, {
      b: () => nf
    });
    const bf = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
      ef = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
      Lf = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
    class nf {
      constructor(ff, tf) {
        this.rules = [];
        let {
          finish: If
        } = tf || {};

        function bf(ff) {
          return /^@/.test(ff) ? [ff] : ff.split(/,\s*/)
        }

        function ef(ff, tf, Lf, nf) {
          let Ef = [],
            af = /^@(\w+)\b/.exec(ff[0]),
            df = af && "keyframes" == af[1];
          if (af && null == tf) return Lf.push(ff[0] + ";");
          for (let If in tf) {
            let nf = tf[If];
            if (/&/.test(If)) ef(If.split(/,\s*/).map((tf => ff.map((ff => tf.replace(/&/, ff))))).reduce(((ff, tf) => ff.concat(tf))), nf, Lf);
            else if (nf && "object" == typeof nf) {
              if (!af) throw new RangeError("The value of a property (" + If + ") should be a primitive value.");
              ef(bf(If), nf, Ef, df)
            } else null != nf && Ef.push(If.replace(/_.*/, "").replace(/[A-Z]/g, (ff => "-" + ff.toLowerCase())) + ": " + nf + ";")
          }(Ef.length || df) && Lf.push((!If || af || nf ? ff : ff.map(If)).join(", ") + " {" + Ef.join(" ") + "}")
        }
        for (let Lf in ff) ef(bf(Lf), ff[Lf], this.rules)
      }
      getRules() {
        return this.rules.join("\n")
      }
      static newName() {
        let ff = Lf[bf] || 1;
        return Lf[bf] = ff + 1, "\u037c" + ff.toString(36)
      }
      static mount(ff, tf, If) {
        let bf = ff[ef],
          Lf = If && If.nonce;
        bf ? Lf && bf.setNonce(Lf) : bf = new af(ff, Lf), bf.mount(Array.isArray(tf) ? tf : [tf], ff)
      }
    }
    let Ef = new Map;
    class af {
      constructor(ff, tf) {
        let If = ff.ownerDocument || ff,
          bf = If.defaultView;
        if (!ff.head && ff.adoptedStyleSheets && bf.CSSStyleSheet) {
          let tf = Ef.get(If);
          if (tf) return ff[ef] = tf;
          this.sheet = new bf.CSSStyleSheet, Ef.set(If, this)
        } else this.styleTag = If.createElement("style"), tf && this.styleTag.setAttribute("nonce", tf);
        this.modules = [], ff[ef] = this
      }
      mount(ff, tf) {
        let If = this.sheet,
          bf = 0,
          ef = 0;
        for (let Lf = 0; Lf < ff.length; Lf++) {
          let tf = ff[Lf],
            nf = this.modules.indexOf(tf);
          if (nf < ef && nf > -1 && (this.modules.splice(nf, 1), ef--, nf = -1), -1 == nf) {
            if (this.modules.splice(ef++, 0, tf), If)
              for (let ff = 0; ff < tf.rules.length; ff++) If.insertRule(tf.rules[ff], bf++)
          } else {
            for (; ef < nf;) bf += this.modules[ef++].rules.length;
            bf += tf.rules.length, ef++
          }
        }
        if (If) tf.adoptedStyleSheets.indexOf(this.sheet) < 0 && (tf.adoptedStyleSheets = [this.sheet, ...tf.adoptedStyleSheets]);
        else {
          let ff = "";
          for (let tf = 0; tf < this.modules.length; tf++) ff += this.modules[tf].getRules() + "\n";
          this.styleTag.textContent = ff;
          let If = tf.head || tf;
          this.styleTag.parentNode != If && If.insertBefore(this.styleTag, If.firstChild)
        }
      }
      setNonce(ff) {
        this.styleTag && this.styleTag.getAttribute("nonce") != ff && this.styleTag.setAttribute("nonce", ff)
      }
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);