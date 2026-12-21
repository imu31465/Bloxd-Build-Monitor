export const id = 369;
export const ids = [369];
export const modules = {
  55291: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => tR,
      g: () => KR,
      j: () => IR,
      n: () => ck,
      q: () => XR,
      t: () => yk,
      u: () => ER
    });
    var rk = jk(55297),
      Yk = jk(55306),
      Qk = jk(55324);
    class wk {
      constructor(kk, Rk, jk, rk) {
        this.state = kk, this.pos = Rk, this.explicit = jk, this.view = rk, this.abortListeners = [], this.abortOnDocChange = !1
      }
      tokenBefore(kk) {
        let Rk = (0, Qk.eb)(this.state).resolveInner(this.pos, -1);
        for (; Rk && kk.indexOf(Rk.name) < 0;) Rk = Rk.parent;
        return Rk ? {
          from: Rk.from,
          to: this.pos,
          text: this.state.sliceDoc(Rk.from, this.pos),
          type: Rk.type
        } : null
      }
      matchBefore(kk) {
        let Rk = this.state.doc.lineAt(this.pos),
          jk = Math.max(Rk.from, this.pos - 250),
          rk = Rk.text.slice(jk - Rk.from, this.pos - Rk.from),
          Yk = rk.search(Ck(kk, !1));
        return Yk < 0 ? null : {
          from: jk + Yk,
          to: this.pos,
          text: rk.slice(Yk)
        }
      }
      get aborted() {
        return null == this.abortListeners
      }
      addEventListener(kk, Rk, jk) {
        "abort" == kk && this.abortListeners && (this.abortListeners.push(Rk), jk && jk.onDocChange && (this.abortOnDocChange = !0))
      }
    }

    function Tk(kk) {
      let Rk = Object.keys(kk).join(""),
        jk = /\w/.test(Rk);
      return jk && (Rk = Rk.replace(/\w/g, "")), `[${jk?"\\w":""}${Rk.replace(/[^\w\s]/g,"\\$&")}]`
    }

    function ck(kk) {
      let Rk = kk.map((kk => "string" == typeof kk ? {
          label: kk
        } : kk)),
        [jk, rk] = Rk.every((kk => /^\w+$/.test(kk.label))) ? [/\w*$/, /\w+$/] : function(kk) {
          let Rk = Object.create(null),
            jk = Object.create(null);
          for (let {
              label: Yk
            }
            of kk) {
            Rk[Yk[0]] = !0;
            for (let kk = 1; kk < Yk.length; kk++) jk[Yk[kk]] = !0
          }
          let rk = Tk(Rk) + Tk(jk) + "*$";
          return [new RegExp("^" + rk), new RegExp(rk)]
        }(Rk);
      return kk => {
        let Yk = kk.matchBefore(rk);
        return Yk || kk.explicit ? {
          from: Yk ? Yk.from : kk.pos,
          options: Rk,
          validFor: jk
        } : null
      }
    }

    function yk(kk, Rk) {
      return jk => {
        for (let Rk = (0, Qk.eb)(jk.state).resolveInner(jk.pos, -1); Rk; Rk = Rk.parent) {
          if (kk.indexOf(Rk.name) > -1) return null;
          if (Rk.type.isTop) break
        }
        return Rk(jk)
      }
    }
    class Uk {
      constructor(kk, Rk, jk, rk) {
        this.completion = kk, this.source = Rk, this.match = jk, this.score = rk
      }
    }

    function Ak(kk) {
      return kk.selection.main.from
    }

    function Ck(kk, Rk) {
      var jk;
      let {
        source: rk
      } = kk, Yk = Rk && "^" != rk[0], Qk = "$" != rk[rk.length - 1];
      return Yk || Qk ? new RegExp(`${Yk?"^":""}(?:${rk})${Qk?"$":""}`, null !== (jk = kk.flags) && void 0 !== jk ? jk : kk.ignoreCase ? "i" : "") : kk
    }
    const Ek = rk.e.define();

    function Gk(kk, Rk, jk, Yk) {
      let {
        main: Qk
      } = kk.selection, wk = jk - Qk.from, Tk = Yk - Qk.from;
      return {
        ...kk.changeByRange((ck => {
          if (ck != Qk && jk != Yk && kk.sliceDoc(ck.from + wk, ck.from + Tk) != kk.sliceDoc(jk, Yk)) return {
            range: ck
          };
          let yk = kk.toText(Rk);
          return {
            changes: {
              from: ck.from + wk,
              to: Yk == Qk.from ? ck.to : ck.from + Tk,
              insert: yk
            },
            range: rk.n.cursor(ck.from + wk + yk.length)
          }
        })),
        scrollIntoView: !0,
        userEvent: "input.complete"
      }
    }
    const Lk = new WeakMap;

    function Dk(kk) {
      if (!Array.isArray(kk)) return kk;
      let Rk = Lk.get(kk);
      return Rk || Lk.set(kk, Rk = ck(kk)), Rk
    }
    const bk = rk.F.define(),
      Bk = rk.F.define();
    class Ik {
      constructor(kk) {
        this.pattern = kk, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
        for (let Rk = 0; Rk < kk.length;) {
          let jk = (0, rk.O)(kk, Rk),
            Yk = (0, rk.R)(jk);
          this.chars.push(jk);
          let Qk = kk.slice(Rk, Rk + Yk),
            wk = Qk.toUpperCase();
          this.folded.push((0, rk.O)(wk == Qk ? Qk.toLowerCase() : wk, 0)), Rk += Yk
        }
        this.astral = kk.length != this.chars.length
      }
      ret(kk, Rk) {
        return this.score = kk, this.matched = Rk, this
      }
      match(kk) {
        if (0 == this.pattern.length) return this.ret(-100, []);
        if (kk.length < this.pattern.length) return null;
        let {
          chars: Rk,
          folded: jk,
          any: Yk,
          precise: Qk,
          byWord: wk
        } = this;
        if (1 == Rk.length) {
          let Yk = (0, rk.O)(kk, 0),
            Qk = (0, rk.R)(Yk),
            wk = Qk == kk.length ? 0 : -100;
          if (Yk == Rk[0]);
          else {
            if (Yk != jk[0]) return null;
            wk += -200
          }
          return this.ret(wk, [0, Qk])
        }
        let Tk = kk.indexOf(this.pattern);
        if (0 == Tk) return this.ret(kk.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
        let ck = Rk.length,
          yk = 0;
        if (Tk < 0) {
          for (let Qk = 0, wk = Math.min(kk.length, 200); Qk < wk && yk < ck;) {
            let wk = (0, rk.O)(kk, Qk);
            wk != Rk[yk] && wk != jk[yk] || (Yk[yk++] = Qk), Qk += (0, rk.R)(wk)
          }
          if (yk < ck) return null
        }
        let Uk = 0,
          Ak = 0,
          Ck = !1,
          Ek = 0,
          Gk = -1,
          Lk = -1,
          Dk = /[a-z]/.test(kk),
          bk = !0;
        for (let Bk = 0, Ik = Math.min(kk.length, 200), dk = 0; Bk < Ik && Ak < ck;) {
          let Yk = (0, rk.O)(kk, Bk);
          Tk < 0 && (Uk < ck && Yk == Rk[Uk] && (Qk[Uk++] = Bk), Ek < ck && (Yk == Rk[Ek] || Yk == jk[Ek] ? (0 == Ek && (Gk = Bk), Lk = Bk + 1, Ek++) : Ek = 0));
          let yk, Ik = Yk < 255 ? Yk >= 48 && Yk <= 57 || Yk >= 97 && Yk <= 122 ? 2 : Yk >= 65 && Yk <= 90 ? 1 : 0 : (yk = (0, rk.cb)(Yk)) != yk.toLowerCase() ? 1 : yk != yk.toUpperCase() ? 2 : 0;
          (!Bk || 1 == Ik && Dk || 0 == dk && 0 != Ik) && (Rk[Ak] == Yk || jk[Ak] == Yk && (Ck = !0) ? wk[Ak++] = Bk : wk.length && (bk = !1)), dk = Ik, Bk += (0, rk.R)(Yk)
        }
        return Ak == ck && 0 == wk[0] && bk ? this.result((Ck ? -200 : 0) - 100, wk, kk) : Ek == ck && 0 == Gk ? this.ret(-200 - kk.length + (Lk == kk.length ? 0 : -100), [0, Lk]) : Tk > -1 ? this.ret(-700 - kk.length, [Tk, Tk + this.pattern.length]) : Ek == ck ? this.ret(-900 - kk.length, [Gk, Lk]) : Ak == ck ? this.result((Ck ? -200 : 0) - 100 - 700 + (bk ? 0 : -1100), wk, kk) : 2 == Rk.length ? null : this.result((Yk[0] ? -700 : 0) - 200 - 1100, Yk, kk)
      }
      result(kk, Rk, jk) {
        let Yk = [],
          Qk = 0;
        for (let wk of Rk) {
          let kk = wk + (this.astral ? (0, rk.R)((0, rk.O)(jk, wk)) : 1);
          Qk && Yk[Qk - 1] == wk ? Yk[Qk - 1] = kk : (Yk[Qk++] = wk, Yk[Qk++] = kk)
        }
        return this.ret(kk - jk.length, Yk)
      }
    }
    class dk {
      constructor(kk) {
        this.pattern = kk, this.matched = [], this.score = 0, this.folded = kk.toLowerCase()
      }
      match(kk) {
        if (kk.length < this.pattern.length) return null;
        let Rk = kk.slice(0, this.pattern.length),
          jk = Rk == this.pattern ? 0 : Rk.toLowerCase() == this.folded ? -200 : null;
        return null == jk ? null : (this.matched = [0, Rk.length], this.score = jk + (kk.length == this.pattern.length ? 0 : -100), this)
      }
    }
    const lk = rk.s.define({
      combine: kk => (0, rk.T)(kk, {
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
        positionInfo: qk,
        filterStrict: !1,
        compareCompletions: (kk, Rk) => (kk.sortText || kk.label).localeCompare(Rk.sortText || Rk.label),
        interactionDelay: 75,
        updateSyncTime: 100
      }, {
        defaultKeymap: (kk, Rk) => kk && Rk,
        closeOnBlur: (kk, Rk) => kk && Rk,
        icons: (kk, Rk) => kk && Rk,
        tooltipClass: (kk, Rk) => jk => Sk(kk(jk), Rk(jk)),
        optionClass: (kk, Rk) => jk => Sk(kk(jk), Rk(jk)),
        addToOptions: (kk, Rk) => kk.concat(Rk),
        filterStrict: (kk, Rk) => kk || Rk
      })
    });

    function Sk(kk, Rk) {
      return kk ? Rk ? kk + " " + Rk : kk : Rk
    }

    function qk(kk, Rk, jk, rk, Qk, wk) {
      let Tk, ck, yk = kk.textDirection == Yk.g.RTL,
        Uk = yk,
        Ak = !1,
        Ck = "top",
        Ek = Rk.left - Qk.left,
        Gk = Qk.right - Rk.right,
        Lk = rk.right - rk.left,
        Dk = rk.bottom - rk.top;
      if (Uk && Ek < Math.min(Lk, Gk) ? Uk = !1 : !Uk && Gk < Math.min(Lk, Ek) && (Uk = !0), Lk <= (Uk ? Ek : Gk)) Tk = Math.max(Qk.top, Math.min(jk.top, Qk.bottom - Dk)) - Rk.top, ck = Math.min(400, Uk ? Ek : Gk);
      else {
        Ak = !0, ck = Math.min(400, (yk ? Rk.right : Qk.right - Rk.left) - 30);
        let kk = Qk.bottom - Rk.bottom;
        kk >= Dk || kk > Rk.top ? Tk = jk.bottom - Rk.top : (Ck = "bottom", Tk = Rk.bottom - jk.top)
      }
      return {
        style: `${Ck}: ${Tk/((Rk.bottom-Rk.top)/wk.offsetHeight)}px; max-width: ${ck/((Rk.right-Rk.left)/wk.offsetWidth)}px`,
        class: "cm-completionInfo-" + (Ak ? yk ? "left-narrow" : "right-narrow" : Uk ? "left" : "right")
      }
    }
    const nk = rk.F.define();

    function Kk(kk, Rk, jk) {
      if (kk <= jk) return {
        from: 0,
        to: kk
      };
      if (Rk < 0 && (Rk = 0), Rk <= kk >> 1) {
        let kk = Math.floor(Rk / jk);
        return {
          from: kk * jk,
          to: (kk + 1) * jk
        }
      }
      let rk = Math.floor((kk - Rk) / jk);
      return {
        from: kk - (rk + 1) * jk,
        to: kk - rk * jk
      }
    }
    class ak {
      constructor(kk, Rk, jk) {
        this.view = kk, this.stateField = Rk, this.applyCompletion = jk, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
          read: () => this.measureInfo(),
          write: kk => this.placeInfo(kk),
          key: this
        }, this.space = null, this.currentClass = "";
        let rk = kk.state.field(Rk),
          {
            options: Yk,
            selected: Qk
          } = rk.open,
          wk = kk.state.facet(lk);
        this.optionContent = function(kk) {
          let Rk = kk.addToOptions.slice();
          return kk.icons && Rk.push({
            render(kk) {
              let Rk = document.createElement("div");
              return Rk.classList.add("cm-completionIcon"), kk.type && Rk.classList.add(...kk.type.split(/\s+/g).map((kk => "cm-completionIcon-" + kk))), Rk.setAttribute("aria-hidden", "true"), Rk
            },
            position: 20
          }), Rk.push({
            render(kk, Rk, jk, rk) {
              let Yk = document.createElement("span");
              Yk.className = "cm-completionLabel";
              let Qk = kk.displayLabel || kk.label,
                wk = 0;
              for (let Tk = 0; Tk < rk.length;) {
                let kk = rk[Tk++],
                  Rk = rk[Tk++];
                kk > wk && Yk.appendChild(document.createTextNode(Qk.slice(wk, kk)));
                let jk = Yk.appendChild(document.createElement("span"));
                jk.appendChild(document.createTextNode(Qk.slice(kk, Rk))), jk.className = "cm-completionMatchedText", wk = Rk
              }
              return wk < Qk.length && Yk.appendChild(document.createTextNode(Qk.slice(wk))), Yk
            },
            position: 50
          }, {
            render(kk) {
              if (!kk.detail) return null;
              let Rk = document.createElement("span");
              return Rk.className = "cm-completionDetail", Rk.textContent = kk.detail, Rk
            },
            position: 80
          }), Rk.sort(((kk, Rk) => kk.position - Rk.position)).map((kk => kk.render))
        }(wk), this.optionClass = wk.optionClass, this.tooltipClass = wk.tooltipClass, this.range = Kk(Yk.length, Qk, wk.maxRenderedOptions), this.dom = document.createElement("div"), this.dom.className = "cm-tooltip-autocomplete", this.updateTooltipClass(kk.state), this.dom.addEventListener("mousedown", (jk => {
          let {
            options: rk
          } = kk.state.field(Rk).open;
          for (let Rk, Yk = jk.target; Yk && Yk != this.dom; Yk = Yk.parentNode)
            if ("LI" == Yk.nodeName && (Rk = /-(\d+)$/.exec(Yk.id)) && +Rk[1] < rk.length) return this.applyCompletion(kk, rk[+Rk[1]]), void jk.preventDefault();
          if (jk.target == this.list) {
            let Rk = this.list.classList.contains("cm-completionListIncompleteTop") && jk.clientY < this.list.firstChild.getBoundingClientRect().top ? this.range.from - 1 : this.list.classList.contains("cm-completionListIncompleteBottom") && jk.clientY > this.list.lastChild.getBoundingClientRect().bottom ? this.range.to : null;
            null != Rk && (kk.dispatch({
              effects: nk.of(Rk)
            }), jk.preventDefault())
          }
        })), this.dom.addEventListener("focusout", (Rk => {
          let jk = kk.state.field(this.stateField, !1);
          jk && jk.tooltip && kk.state.facet(lk).closeOnBlur && Rk.relatedTarget != kk.contentDOM && kk.dispatch({
            effects: Bk.of(null)
          })
        })), this.showOptions(Yk, rk.id)
      }
      mount() {
        this.updateSel()
      }
      showOptions(kk, Rk) {
        this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(kk, Rk, this.range)), this.list.addEventListener("scroll", (() => {
          this.info && this.view.requestMeasure(this.placeInfoReq)
        }))
      }
      update(kk) {
        var Rk;
        let jk = kk.state.field(this.stateField),
          rk = kk.startState.field(this.stateField);
        if (this.updateTooltipClass(kk.state), jk != rk) {
          let {
            options: Yk,
            selected: Qk,
            disabled: wk
          } = jk.open;
          rk.open && rk.open.options == Yk || (this.range = Kk(Yk.length, Qk, kk.state.facet(lk).maxRenderedOptions), this.showOptions(Yk, jk.id)), this.updateSel(), wk != (null === (Rk = rk.open) || void 0 === Rk ? void 0 : Rk.disabled) && this.dom.classList.toggle("cm-tooltip-autocomplete-disabled", !!wk)
        }
      }
      updateTooltipClass(kk) {
        let Rk = this.tooltipClass(kk);
        if (Rk != this.currentClass) {
          for (let kk of this.currentClass.split(" ")) kk && this.dom.classList.remove(kk);
          for (let kk of Rk.split(" ")) kk && this.dom.classList.add(kk);
          this.currentClass = Rk
        }
      }
      positioned(kk) {
        this.space = kk, this.info && this.view.requestMeasure(this.placeInfoReq)
      }
      updateSel() {
        let kk = this.view.state.field(this.stateField),
          Rk = kk.open;
        (Rk.selected > -1 && Rk.selected < this.range.from || Rk.selected >= this.range.to) && (this.range = Kk(Rk.options.length, Rk.selected, this.view.state.facet(lk).maxRenderedOptions), this.showOptions(Rk.options, kk.id));
        let jk = this.updateSelectedOption(Rk.selected);
        if (jk) {
          this.destroyInfo();
          let {
            completion: rk
          } = Rk.options[Rk.selected], {
            info: Qk
          } = rk;
          if (!Qk) return;
          let wk = "string" === typeof Qk ? document.createTextNode(Qk) : Qk(rk);
          if (!wk) return;
          "then" in wk ? wk.then((Rk => {
            Rk && this.view.state.field(this.stateField, !1) == kk && this.addInfoPane(Rk, rk)
          })).catch((kk => (0, Yk.O)(this.view.state, kk, "completion info"))) : (this.addInfoPane(wk, rk), jk.setAttribute("aria-describedby", this.info.id))
        }
      }
      addInfoPane(kk, Rk) {
        this.destroyInfo();
        let jk = this.info = document.createElement("div");
        if (jk.className = "cm-tooltip cm-completionInfo", jk.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != kk.nodeType) jk.appendChild(kk), this.infoDestroy = null;
        else {
          let {
            dom: Rk,
            destroy: rk
          } = kk;
          jk.appendChild(Rk), this.infoDestroy = rk || null
        }
        this.dom.appendChild(jk), this.view.requestMeasure(this.placeInfoReq)
      }
      updateSelectedOption(kk) {
        let Rk = null;
        for (let jk = this.list.firstChild, rk = this.range.from; jk; jk = jk.nextSibling, rk++) "LI" == jk.nodeName && jk.id ? rk == kk ? jk.hasAttribute("aria-selected") || (jk.setAttribute("aria-selected", "true"), Rk = jk) : jk.hasAttribute("aria-selected") && (jk.removeAttribute("aria-selected"), jk.removeAttribute("aria-describedby")) : rk--;
        return Rk && function(kk, Rk) {
          let jk = kk.getBoundingClientRect(),
            rk = Rk.getBoundingClientRect(),
            Yk = jk.height / kk.offsetHeight;
          rk.top < jk.top ? kk.scrollTop -= (jk.top - rk.top) / Yk : rk.bottom > jk.bottom && (kk.scrollTop += (rk.bottom - jk.bottom) / Yk)
        }(this.list, Rk), Rk
      }
      measureInfo() {
        let kk = this.dom.querySelector("[aria-selected]");
        if (!kk || !this.info) return null;
        let Rk = this.dom.getBoundingClientRect(),
          jk = this.info.getBoundingClientRect(),
          rk = kk.getBoundingClientRect(),
          Yk = this.space;
        if (!Yk) {
          let kk = this.dom.ownerDocument.documentElement;
          Yk = {
            left: 0,
            top: 0,
            right: kk.clientWidth,
            bottom: kk.clientHeight
          }
        }
        return rk.top > Math.min(Yk.bottom, Rk.bottom) - 10 || rk.bottom < Math.max(Yk.top, Rk.top) + 10 ? null : this.view.state.facet(lk).positionInfo(this.view, Rk, rk, jk, Yk, this.dom)
      }
      placeInfo(kk) {
        this.info && (kk ? (kk.style && (this.info.style.cssText = kk.style), this.info.className = "cm-tooltip cm-completionInfo " + (kk.class || "")) : this.info.style.cssText = "top: -1e6px")
      }
      createListBox(kk, Rk, jk) {
        const rk = document.createElement("ul");
        rk.id = Rk, rk.setAttribute("role", "listbox"), rk.setAttribute("aria-expanded", "true"), rk.setAttribute("aria-label", this.view.state.phrase("Completions")), rk.addEventListener("mousedown", (kk => {
          kk.target == rk && kk.preventDefault()
        }));
        let Yk = null;
        for (let Qk = jk.from; Qk < jk.to; Qk++) {
          let {
            completion: wk,
            match: Tk
          } = kk[Qk], {
            section: ck
          } = wk;
          if (ck) {
            let kk = "string" == typeof ck ? ck : ck.name;
            if (kk != Yk && (Qk > jk.from || 0 == jk.from))
              if (Yk = kk, "string" != typeof ck && ck.header) rk.appendChild(ck.header(ck));
              else {
                rk.appendChild(document.createElement("completion-section")).textContent = kk
              }
          }
          const yk = rk.appendChild(document.createElement("li"));
          yk.id = Rk + "-" + Qk, yk.setAttribute("role", "option");
          let Uk = this.optionClass(wk);
          Uk && (yk.className = Uk);
          for (let kk of this.optionContent) {
            let Rk = kk(wk, this.view.state, this.view, Tk);
            Rk && yk.appendChild(Rk)
          }
        }
        return jk.from && rk.classList.add("cm-completionListIncompleteTop"), jk.to < kk.length && rk.classList.add("cm-completionListIncompleteBottom"), rk
      }
      destroyInfo() {
        this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
      }
      destroy() {
        this.destroyInfo()
      }
    }

    function pk(kk, Rk) {
      return jk => new ak(jk, kk, Rk)
    }

    function zk(kk) {
      return 100 * (kk.boost || 0) + (kk.apply ? 10 : 0) + (kk.info ? 5 : 0) + (kk.type ? 1 : 0)
    }
    class Fk {
      constructor(kk, Rk, jk, rk, Yk, Qk) {
        this.options = kk, this.attrs = Rk, this.tooltip = jk, this.timestamp = rk, this.selected = Yk, this.disabled = Qk
      }
      setSelected(kk, Rk) {
        return kk == this.selected || kk >= this.options.length ? this : new Fk(this.options, Xk(Rk, kk), this.tooltip, this.timestamp, kk, this.disabled)
      }
      static build(kk, Rk, jk, rk, Yk, Qk) {
        if (rk && !Qk && kk.some((kk => kk.isPending))) return rk.setDisabled();
        let wk = function(kk, Rk) {
          let jk = [],
            rk = null,
            Yk = null,
            Qk = kk => {
              jk.push(kk);
              let {
                section: Rk
              } = kk.completion;
              if (Rk) {
                rk || (rk = []);
                let kk = "string" == typeof Rk ? Rk : Rk.name;
                rk.some((Rk => Rk.name == kk)) || rk.push("string" == typeof Rk ? {
                  name: kk
                } : Rk)
              }
            },
            wk = Rk.facet(lk);
          for (let Ak of kk)
            if (Ak.hasResult()) {
              let kk = Ak.result.getMatch;
              if (!1 === Ak.result.filter)
                for (let Rk of Ak.result.options) Qk(new Uk(Rk, Ak.source, kk ? kk(Rk) : [], 1e9 - jk.length));
              else {
                let jk, rk = Rk.sliceDoc(Ak.from, Ak.to),
                  Tk = wk.filterStrict ? new dk(rk) : new Ik(rk);
                for (let Rk of Ak.result.options)
                  if (jk = Tk.match(Rk.label)) {
                    let rk = Rk.displayLabel ? kk ? kk(Rk, jk.matched) : [] : jk.matched,
                      wk = jk.score + (Rk.boost || 0);
                    if (Qk(new Uk(Rk, Ak.source, rk, wk)), "object" == typeof Rk.section && "dynamic" === Rk.section.rank) {
                      let {
                        name: kk
                      } = Rk.section;
                      Yk || (Yk = Object.create(null)), Yk[kk] = Math.max(wk, Yk[kk] || -1e9)
                    }
                  }
              }
            } if (rk) {
            let kk = Object.create(null),
              Rk = 0,
              Qk = (kk, Rk) => ("dynamic" === kk.rank && "dynamic" === Rk.rank ? Yk[Rk.name] - Yk[kk.name] : 0) || ("number" == typeof kk.rank ? kk.rank : 1e9) - ("number" == typeof Rk.rank ? Rk.rank : 1e9) || (kk.name < Rk.name ? -1 : 1);
            for (let jk of rk.sort(Qk)) Rk -= 1e5, kk[jk.name] = Rk;
            for (let rk of jk) {
              let {
                section: Rk
              } = rk.completion;
              Rk && (rk.score += kk["string" == typeof Rk ? Rk : Rk.name])
            }
          }
          let Tk = [],
            ck = null,
            yk = wk.compareCompletions;
          for (let Uk of jk.sort(((kk, Rk) => Rk.score - kk.score || yk(kk.completion, Rk.completion)))) {
            let kk = Uk.completion;
            !ck || ck.label != kk.label || ck.detail != kk.detail || null != ck.type && null != kk.type && ck.type != kk.type || ck.apply != kk.apply || ck.boost != kk.boost ? Tk.push(Uk) : zk(Uk.completion) > zk(ck) && (Tk[Tk.length - 1] = Uk), ck = Uk.completion
          }
          return Tk
        }(kk, Rk);
        if (!wk.length) return rk && kk.some((kk => kk.isPending)) ? rk.setDisabled() : null;
        let Tk = Rk.facet(lk).selectOnOpen ? 0 : -1;
        if (rk && rk.selected != Tk && -1 != rk.selected) {
          let kk = rk.options[rk.selected].completion;
          for (let Rk = 0; Rk < wk.length; Rk++)
            if (wk[Rk].completion == kk) {
              Tk = Rk;
              break
            }
        }
        return new Fk(wk, Xk(jk, Tk), {
          pos: kk.reduce(((kk, Rk) => Rk.hasResult() ? Math.min(kk, Rk.from) : kk), 1e8),
          create: sk,
          above: Yk.aboveCursor
        }, rk ? rk.timestamp : Date.now(), Tk, !1)
      }
      map(kk) {
        return new Fk(this.options, this.attrs, {
          ...this.tooltip,
          pos: kk.mapPos(this.tooltip.pos)
        }, this.timestamp, this.selected, this.disabled)
      }
      setDisabled() {
        return new Fk(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
      }
    }
    class Hk {
      constructor(kk, Rk, jk) {
        this.active = kk, this.id = Rk, this.open = jk
      }
      static start() {
        return new Hk(xk, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
      }
      update(kk) {
        let {
          state: Rk
        } = kk, jk = Rk.facet(lk), rk = (jk.override || Rk.languageDataAt("autocomplete", Ak(Rk)).map(Dk)).map((Rk => (this.active.find((kk => kk.source == Rk)) || new Nk(Rk, this.active.some((kk => 0 != kk.state)) ? 1 : 0)).update(kk, jk)));
        rk.length == this.active.length && rk.every(((kk, Rk) => kk == this.active[Rk])) && (rk = this.active);
        let Yk = this.open,
          Qk = kk.effects.some((kk => kk.is(fk)));
        Yk && kk.docChanged && (Yk = Yk.map(kk.changes)), kk.selection || rk.some((Rk => Rk.hasResult() && kk.changes.touchesRange(Rk.from, Rk.to))) || ! function(kk, Rk) {
          if (kk == Rk) return !0;
          for (let jk = 0, rk = 0;;) {
            for (; jk < kk.length && !kk[jk].hasResult();) jk++;
            for (; rk < Rk.length && !Rk[rk].hasResult();) rk++;
            let Yk = jk == kk.length,
              Qk = rk == Rk.length;
            if (Yk || Qk) return Yk == Qk;
            if (kk[jk++].result != Rk[rk++].result) return !1
          }
        }(rk, this.active) || Qk ? Yk = Fk.build(rk, Rk, this.id, Yk, jk, Qk) : Yk && Yk.disabled && !rk.some((kk => kk.isPending)) && (Yk = null), !Yk && rk.every((kk => !kk.isPending)) && rk.some((kk => kk.hasResult())) && (rk = rk.map((kk => kk.hasResult() ? new Nk(kk.source, 0) : kk)));
        for (let wk of kk.effects) wk.is(nk) && (Yk = Yk && Yk.setSelected(wk.value, this.id));
        return rk == this.active && Yk == this.open ? this : new Hk(rk, this.id, Yk)
      }
      get tooltip() {
        return this.open ? this.open.tooltip : null
      }
      get attrs() {
        return this.open ? this.open.attrs : this.active.length ? Zk : tk
      }
    }
    const Zk = {
        "aria-autocomplete": "list"
      },
      tk = {};

    function Xk(kk, Rk) {
      let jk = {
        "aria-autocomplete": "list",
        "aria-haspopup": "listbox",
        "aria-controls": kk
      };
      return Rk > -1 && (jk["aria-activedescendant"] = kk + "-" + Rk), jk
    }
    const xk = [];

    function Jk(kk, Rk) {
      if (kk.isUserEvent("input.complete")) {
        let jk = kk.annotation(Ek);
        if (jk && Rk.activateOnCompletion(jk)) return 12
      }
      let jk = kk.isUserEvent("input.type");
      return jk && Rk.activateOnTyping ? 5 : jk ? 1 : kk.isUserEvent("delete.backward") ? 2 : kk.selection ? 8 : kk.docChanged ? 16 : 0
    }
    class Nk {
      constructor(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.source = kk, this.state = Rk, this.explicit = jk
      }
      hasResult() {
        return !1
      }
      get isPending() {
        return 1 == this.state
      }
      update(kk, Rk) {
        let jk = Jk(kk, Rk),
          rk = this;
        (8 & jk || 16 & jk && this.touches(kk)) && (rk = new Nk(rk.source, 0)), 4 & jk && 0 == rk.state && (rk = new Nk(this.source, 1)), rk = rk.updateFor(kk, jk);
        for (let Yk of kk.effects)
          if (Yk.is(bk)) rk = new Nk(rk.source, 1, Yk.value);
          else if (Yk.is(Bk)) rk = new Nk(rk.source, 0);
        else if (Yk.is(fk))
          for (let kk of Yk.value) kk.source == rk.source && (rk = kk);
        return rk
      }
      updateFor(kk, Rk) {
        return this.map(kk.changes)
      }
      map(kk) {
        return this
      }
      touches(kk) {
        return kk.changes.touchesRange(Ak(kk.state))
      }
    }
    class vk extends Nk {
      constructor(kk, Rk, jk, rk, Yk, Qk) {
        super(kk, 3, Rk), this.limit = jk, this.result = rk, this.from = Yk, this.to = Qk
      }
      hasResult() {
        return !0
      }
      updateFor(kk, Rk) {
        var jk;
        if (!(3 & Rk)) return this.map(kk.changes);
        let rk = this.result;
        rk.map && !kk.changes.empty && (rk = rk.map(rk, kk.changes));
        let Yk = kk.changes.mapPos(this.from),
          Qk = kk.changes.mapPos(this.to, 1),
          Tk = Ak(kk.state);
        if (Tk > Qk || !rk || 2 & Rk && (Ak(kk.startState) == this.from || Tk < this.limit)) return new Nk(this.source, 4 & Rk ? 1 : 0);
        let ck = kk.changes.mapPos(this.limit);
        return function(kk, Rk, jk, rk) {
          if (!kk) return !1;
          let Yk = Rk.sliceDoc(jk, rk);
          return "function" == typeof kk ? kk(Yk, jk, rk, Rk) : Ck(kk, !0).test(Yk)
        }(rk.validFor, kk.state, Yk, Qk) ? new vk(this.source, this.explicit, ck, rk, Yk, Qk) : rk.update && (rk = rk.update(rk, Yk, Qk, new wk(kk.state, Tk, !1))) ? new vk(this.source, this.explicit, ck, rk, rk.from, null !== (jk = rk.to) && void 0 !== jk ? jk : Ak(kk.state)) : new Nk(this.source, 1, this.explicit)
      }
      map(kk) {
        if (kk.empty) return this;
        return (this.result.map ? this.result.map(this.result, kk) : this.result) ? new vk(this.source, this.explicit, kk.mapPos(this.limit), this.result, kk.mapPos(this.from), kk.mapPos(this.to, 1)) : new Nk(this.source, 0)
      }
      touches(kk) {
        return kk.changes.touchesRange(this.from, this.to)
      }
    }
    const fk = rk.F.define({
        map: (kk, Rk) => kk.map((kk => kk.map(Rk)))
      }),
      ik = rk.H.define({
        create: () => Hk.start(),
        update: (kk, Rk) => kk.update(Rk),
        provide: kk => [Yk.cb.from(kk, (kk => kk.tooltip)), Yk.h.contentAttributes.from(kk, (kk => kk.attrs))]
      });

    function Vk(kk, Rk) {
      const jk = Rk.completion.apply || Rk.completion.label;
      let rk = kk.state.field(ik).active.find((kk => kk.source == Rk.source));
      return rk instanceof vk && ("string" == typeof jk ? kk.dispatch({
        ...Gk(kk.state, jk, rk.from, rk.to),
        annotations: Ek.of(Rk.completion)
      }) : jk(kk, Rk.completion, rk.from, rk.to), !0)
    }
    const sk = pk(ik, Vk);

    function uk(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
      return jk => {
        let rk = jk.state.field(ik, !1);
        if (!rk || !rk.open || rk.open.disabled || Date.now() - rk.open.timestamp < jk.state.facet(lk).interactionDelay) return !1;
        let Qk, wk = 1;
        "page" == Rk && (Qk = (0, Yk.x)(jk, rk.open.tooltip)) && (wk = Math.max(2, Math.floor(Qk.dom.offsetHeight / Qk.dom.querySelector("li").offsetHeight) - 1));
        let {
          length: Tk
        } = rk.open.options, ck = rk.open.selected > -1 ? rk.open.selected + wk * (kk ? 1 : -1) : kk ? 0 : Tk - 1;
        return ck < 0 ? ck = "page" == Rk ? 0 : Tk - 1 : ck >= Tk && (ck = "page" == Rk ? Tk - 1 : 0), jk.dispatch({
          effects: nk.of(ck)
        }), !0
      }
    }
    const Pk = kk => !!kk.state.field(ik, !1) && (kk.dispatch({
      effects: bk.of(!0)
    }), !0);
    class mk {
      constructor(kk, Rk) {
        this.active = kk, this.context = Rk, this.time = Date.now(), this.updates = [], this.done = void 0
      }
    }
    const hk = Yk.m.fromClass(class {
        constructor(kk) {
          this.view = kk, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = !1, this.composing = 0;
          for (let Rk of kk.state.field(ik).active) Rk.isPending && this.startQuery(Rk)
        }
        update(kk) {
          let Rk = kk.state.field(ik),
            jk = kk.state.facet(lk);
          if (!kk.selectionSet && !kk.docChanged && kk.startState.field(ik) == Rk) return;
          let rk = kk.transactions.some((kk => {
            let Rk = Jk(kk, jk);
            return 8 & Rk || (kk.selection || kk.docChanged) && !(3 & Rk)
          }));
          for (let Tk = 0; Tk < this.running.length; Tk++) {
            let Rk = this.running[Tk];
            if (rk || Rk.context.abortOnDocChange && kk.docChanged || Rk.updates.length + kk.transactions.length > 50 && Date.now() - Rk.time > 1e3) {
              for (let kk of Rk.context.abortListeners) try {
                kk()
              } catch (wk) {
                (0, Yk.O)(this.view.state, wk)
              }
              Rk.context.abortListeners = null, this.running.splice(Tk--, 1)
            } else Rk.updates.push(...kk.transactions)
          }
          this.debounceUpdate > -1 && clearTimeout(this.debounceUpdate), kk.transactions.some((kk => kk.effects.some((kk => kk.is(bk))))) && (this.pendingStart = !0);
          let Qk = this.pendingStart ? 50 : jk.activateOnTypingDelay;
          if (this.debounceUpdate = Rk.active.some((kk => kk.isPending && !this.running.some((Rk => Rk.active.source == kk.source)))) ? setTimeout((() => this.startUpdate()), Qk) : -1, 0 != this.composing)
            for (let Yk of kk.transactions) Yk.isUserEvent("input.type") ? this.composing = 2 : 2 == this.composing && Yk.selection && (this.composing = 3)
        }
        startUpdate() {
          this.debounceUpdate = -1, this.pendingStart = !1;
          let {
            state: kk
          } = this.view, Rk = kk.field(ik);
          for (let jk of Rk.active) jk.isPending && !this.running.some((kk => kk.active.source == jk.source)) && this.startQuery(jk);
          this.running.length && Rk.open && Rk.open.disabled && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(lk).updateSyncTime))
        }
        startQuery(kk) {
          let {
            state: Rk
          } = this.view, jk = Ak(Rk), rk = new wk(Rk, jk, kk.explicit, this.view), Qk = new mk(kk, rk);
          this.running.push(Qk), Promise.resolve(kk.source(rk)).then((kk => {
            Qk.context.aborted || (Qk.done = kk || null, this.scheduleAccept())
          }), (kk => {
            this.view.dispatch({
              effects: Bk.of(null)
            }), (0, Yk.O)(this.view.state, kk)
          }))
        }
        scheduleAccept() {
          this.running.every((kk => void 0 !== kk.done)) ? this.accept() : this.debounceAccept < 0 && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(lk).updateSyncTime))
        }
        accept() {
          var kk;
          this.debounceAccept > -1 && clearTimeout(this.debounceAccept), this.debounceAccept = -1;
          let Rk = [],
            jk = this.view.state.facet(lk),
            rk = this.view.state.field(ik);
          for (let Yk = 0; Yk < this.running.length; Yk++) {
            let Qk = this.running[Yk];
            if (void 0 === Qk.done) continue;
            if (this.running.splice(Yk--, 1), Qk.done) {
              let rk = Ak(Qk.updates.length ? Qk.updates[0].startState : this.view.state),
                Yk = Math.min(rk, Qk.done.from + (Qk.active.explicit ? 0 : 1)),
                wk = new vk(Qk.active.source, Qk.active.explicit, Yk, Qk.done, Qk.done.from, null !== (kk = Qk.done.to) && void 0 !== kk ? kk : rk);
              for (let kk of Qk.updates) wk = wk.update(kk, jk);
              if (wk.hasResult()) {
                Rk.push(wk);
                continue
              }
            }
            let wk = rk.active.find((kk => kk.source == Qk.active.source));
            if (wk && wk.isPending)
              if (null == Qk.done) {
                let kk = new Nk(Qk.active.source, 0);
                for (let Rk of Qk.updates) kk = kk.update(Rk, jk);
                kk.isPending || Rk.push(kk)
              } else this.startQuery(wk)
          }(Rk.length || rk.open && rk.open.disabled) && this.view.dispatch({
            effects: fk.of(Rk)
          })
        }
      }, {
        eventHandlers: {
          blur(kk) {
            let Rk = this.view.state.field(ik, !1);
            if (Rk && Rk.tooltip && this.view.state.facet(lk).closeOnBlur) {
              let jk = Rk.open && (0, Yk.x)(this.view, Rk.open.tooltip);
              jk && jk.dom.contains(kk.relatedTarget) || setTimeout((() => this.view.dispatch({
                effects: Bk.of(null)
              })), 10)
            }
          },
          compositionstart() {
            this.composing = 1
          },
          compositionend() {
            3 == this.composing && setTimeout((() => this.view.dispatch({
              effects: bk.of(!1)
            })), 20), this.composing = 0
          }
        }
      }),
      gk = "object" == typeof navigator && /Win/.test(navigator.platform),
      ek = rk.v.highest(Yk.h.domEventHandlers({
        keydown(kk, Rk) {
          let jk = Rk.state.field(ik, !1);
          if (!jk || !jk.open || jk.open.disabled || jk.open.selected < 0 || kk.key.length > 1 || kk.ctrlKey && (!gk || !kk.altKey) || kk.metaKey) return !1;
          let rk = jk.open.options[jk.open.selected],
            Yk = jk.active.find((kk => kk.source == rk.source)),
            Qk = rk.completion.commitCharacters || Yk.result.commitCharacters;
          return Qk && Qk.indexOf(kk.key) > -1 && Vk(Rk, rk), !1
        }
      })),
      Wk = Yk.h.baseTheme({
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
    class Ok {
      constructor(kk, Rk, jk, rk) {
        this.field = kk, this.line = Rk, this.from = jk, this.to = rk
      }
    }
    class Mk {
      constructor(kk, Rk, jk) {
        this.field = kk, this.from = Rk, this.to = jk
      }
      map(kk) {
        let Rk = kk.mapPos(this.from, -1, rk.u.TrackDel),
          jk = kk.mapPos(this.to, 1, rk.u.TrackDel);
        return null == Rk || null == jk ? null : new Mk(this.field, Rk, jk)
      }
    }
    class kR {
      constructor(kk, Rk) {
        this.lines = kk, this.fieldPositions = Rk
      }
      instantiate(kk, Rk) {
        let jk = [],
          rk = [Rk],
          Yk = kk.doc.lineAt(Rk),
          wk = /^\s*/.exec(Yk.text)[0];
        for (let ck of this.lines) {
          if (jk.length) {
            let jk = wk,
              Yk = /^\t*/.exec(ck)[0].length;
            for (let Rk = 0; Rk < Yk; Rk++) jk += kk.facet(Qk.W);
            rk.push(Rk + jk.length - Yk), ck = jk + ck.slice(Yk)
          }
          jk.push(ck), Rk += ck.length + 1
        }
        let Tk = this.fieldPositions.map((kk => new Mk(kk.field, rk[kk.line] + kk.from, rk[kk.line] + kk.to)));
        return {
          text: jk,
          AC: Tk
        }
      }
      static parse(kk) {
        let Rk, jk = [],
          rk = [],
          Yk = [];
        for (let Qk of kk.split(/\r\n?|\n/)) {
          for (; Rk = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(Qk);) {
            let kk = Rk[1] ? +Rk[1] : null,
              wk = Rk[2] || Rk[3] || "",
              Tk = -1,
              ck = wk.replace(/\\[{}]/g, (kk => kk[1]));
            for (let Rk = 0; Rk < jk.length; Rk++)(null != kk ? jk[Rk].seq == kk : ck && jk[Rk].name == ck) && (Tk = Rk);
            if (Tk < 0) {
              let Rk = 0;
              for (; Rk < jk.length && (null == kk || null != jk[Rk].seq && jk[Rk].seq < kk);) Rk++;
              jk.splice(Rk, 0, {
                seq: kk,
                name: ck
              }), Tk = Rk;
              for (let kk of Yk) kk.field >= Tk && kk.field++
            }
            for (let jk of Yk)
              if (jk.line == rk.length && jk.from > Rk.index) {
                let kk = Rk[2] ? 3 + (Rk[1] || "").length : 2;
                jk.from -= kk, jk.to -= kk
              } Yk.push(new Ok(Tk, rk.length, Rk.index, Rk.index + ck.length)), Qk = Qk.slice(0, Rk.index) + wk + Qk.slice(Rk.index + Rk[0].length)
          }
          Qk = Qk.replace(/\\([{}])/g, ((kk, Rk, jk) => {
            for (let Qk of Yk) Qk.line == rk.length && Qk.from > jk && (Qk.from--, Qk.to--);
            return Rk
          })), rk.push(Qk)
        }
        return new kR(rk, Yk)
      }
    }
    let RR = Yk.c.widget({
        widget: new class extends Yk.q {
          toDOM() {
            let kk = document.createElement("span");
            return kk.className = "cm-snippetFieldPosition", kk
          }
          ignoreEvent() {
            return !1
          }
        }
      }),
      jR = Yk.c.mark({
        class: "cm-snippetField"
      });
    class rR {
      constructor(kk, Rk) {
        this.AC = kk, this.active = Rk, this.deco = Yk.c.set(kk.map((kk => (kk.from == kk.to ? RR : jR).range(kk.from, kk.to))), !0)
      }
      map(kk) {
        let Rk = [];
        for (let jk of this.AC) {
          let rk = jk.map(kk);
          if (!rk) return null;
          Rk.push(rk)
        }
        return new rR(Rk, this.active)
      }
      selectionInsideField(kk) {
        return kk.AC.every((kk => this.AC.some((Rk => Rk.field == this.active && Rk.from <= kk.from && Rk.to >= kk.to))))
      }
    }
    const YR = rk.F.define({
        map: (kk, Rk) => kk && kk.map(Rk)
      }),
      QR = rk.F.define(),
      wR = rk.H.define({
        create: () => null,
        update(kk, Rk) {
          for (let jk of Rk.effects) {
            if (jk.is(YR)) return jk.value;
            if (jk.is(QR) && kk) return new rR(kk.AC, jk.value)
          }
          return kk && Rk.docChanged && (kk = kk.map(Rk.changes)), kk && Rk.selection && !kk.selectionInsideField(Rk.selection) && (kk = null), kk
        },
        provide: kk => Yk.h.VR.from(kk, (kk => kk ? kk.deco : Yk.c.none))
      });

    function TR(kk, Rk) {
      return rk.n.create(kk.filter((kk => kk.field == Rk)).map((kk => rk.n.range(kk.from, kk.to))))
    }

    function cR(kk) {
      let Rk = kR.parse(kk);
      return (kk, jk, Yk, Qk) => {
        let {
          text: wk,
          AC: Tk
        } = Rk.instantiate(kk.state, Yk), {
          main: ck
        } = kk.state.selection, yk = {
          changes: {
            from: Yk,
            to: Qk == ck.from ? ck.to : Qk,
            insert: rk.K.of(wk)
          },
          scrollIntoView: !0,
          annotations: jk ? [Ek.of(jk), rk.N.userEvent.of("input.complete")] : void 0
        };
        if (Tk.length && (yk.selection = TR(Tk, 0)), Tk.some((kk => kk.field > 0))) {
          let Rk = new rR(Tk, 0),
            jk = yk.effects = [YR.of(Rk)];
          void 0 === kk.state.field(wR, !1) && jk.push(rk.F.appendConfig.of([wR, CR, GR, Wk]))
        }
        kk.dispatch(kk.state.update(yk))
      }
    }

    function yR(kk) {
      return Rk => {
        let {
          state: jk,
          dispatch: rk
        } = Rk, Yk = jk.field(wR, !1);
        if (!Yk || kk < 0 && 0 == Yk.active) return !1;
        let Qk = Yk.active + kk,
          wk = kk > 0 && !Yk.AC.some((Rk => Rk.field == Qk + kk));
        return rk(jk.update({
          selection: TR(Yk.AC, Qk),
          effects: YR.of(wk ? null : new rR(Yk.AC, Qk)),
          scrollIntoView: !0
        })), !0
      }
    }
    const UR = [{
        key: "Tab",
        run: yR(1),
        shift: yR(-1)
      }, {
        key: "Escape",
        run: kk => {
          let {
            state: Rk,
            dispatch: jk
          } = kk;
          return !!Rk.field(wR, !1) && (jk(Rk.update({
            effects: YR.of(null)
          })), !0)
        }
      }],
      AR = rk.s.define({
        combine: kk => kk.length ? kk[0] : UR
      }),
      CR = rk.v.highest(Yk.K.compute([AR], (kk => kk.facet(AR))));

    function ER(kk, Rk) {
      return {
        ...Rk,
        apply: cR(kk)
      }
    }
    const GR = Yk.h.domEventHandlers({
      mousedown(kk, Rk) {
        let jk, rk = Rk.state.field(wR, !1);
        if (!rk || null == (jk = Rk.posAtCoords({
            x: kk.clientX,
            y: kk.clientY
          }))) return !1;
        let Yk = rk.AC.find((kk => kk.from <= jk && kk.to >= jk));
        return !(!Yk || Yk.field == rk.active) && (Rk.dispatch({
          selection: TR(rk.AC, Yk.field),
          effects: YR.of(rk.AC.some((kk => kk.field > Yk.field)) ? new rR(rk.AC, Yk.field) : null),
          scrollIntoView: !0
        }), !0)
      }
    });
    const LR = {
        brackets: ["(", "[", "{", "'", '"'],
        before: ")]}:;>",
        stringPrefixes: []
      },
      DR = rk.F.define({
        map(kk, Rk) {
          let jk = Rk.mapPos(kk, -1, rk.u.TrackAfter);
          return null == jk ? void 0 : jk
        }
      }),
      bR = new class extends rk.B {};
    bR.startSide = 1, bR.endSide = -1;
    const BR = rk.H.define({
      create: () => rk.A.empty,
      update(kk, Rk) {
        if (kk = kk.map(Rk.changes), Rk.selection) {
          let jk = Rk.state.doc.lineAt(Rk.selection.main.head);
          kk = kk.update({
            filter: kk => kk >= jk.from && kk <= jk.to
          })
        }
        for (let jk of Rk.effects) jk.is(DR) && (kk = kk.update({
          add: [bR.range(jk.value, jk.value + 1)]
        }));
        return kk
      }
    });

    function IR() {
      return [nR, BR]
    }
    const dR = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";

    function lR(kk) {
      for (let Rk = 0; Rk < 16; Rk += 2)
        if (dR.charCodeAt(Rk) == kk) return dR.charAt(Rk + 1);
      return (0, rk.cb)(kk < 128 ? kk : kk + 1)
    }

    function SR(kk, Rk) {
      return kk.languageDataAt("closeBrackets", Rk)[0] || LR
    }
    const qR = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      nR = Yk.h.inputHandler.of(((kk, Rk, jk, Yk) => {
        if ((qR ? kk.composing : kk.compositionStarted) || kk.state.readOnly) return !1;
        let Qk = kk.state.selection.main;
        if (Yk.length > 2 || 2 == Yk.length && 1 == (0, rk.R)((0, rk.O)(Yk, 0)) || Rk != Qk.from || jk != Qk.to) return !1;
        let wk = function(kk, Rk) {
          let jk = SR(kk, kk.selection.main.head),
            Yk = jk.brackets || LR.brackets;
          for (let Qk of Yk) {
            let wk = lR((0, rk.O)(Qk, 0));
            if (Rk == Qk) return wk == Qk ? HR(kk, Qk, Yk.indexOf(Qk + Qk + Qk) > -1, jk) : zR(kk, Qk, wk, jk.before || LR.before);
            if (Rk == wk && aR(kk, kk.selection.main.from)) return FR(kk, Qk, wk)
          }
          return null
        }(kk.state, Yk);
        return !!wk && (kk.dispatch(wk), !0)
      })),
      KR = [{
        key: "Backspace",
        run: kk => {
          let {
            state: Rk,
            dispatch: jk
          } = kk;
          if (Rk.readOnly) return !1;
          let Yk = SR(Rk, Rk.selection.main.head).brackets || LR.brackets,
            Qk = null,
            wk = Rk.changeByRange((kk => {
              if (kk.empty) {
                let jk = function(kk, Rk) {
                  let jk = kk.sliceString(Rk - 2, Rk);
                  return (0, rk.R)((0, rk.O)(jk, 0)) == jk.length ? jk : jk.slice(1)
                }(Rk.doc, kk.head);
                for (let Qk of Yk)
                  if (Qk == jk && pR(Rk.doc, kk.head) == lR((0, rk.O)(Qk, 0))) return {
                    changes: {
                      from: kk.head - Qk.length,
                      to: kk.head + Qk.length
                    },
                    range: rk.n.cursor(kk.head - Qk.length)
                  }
              }
              return {
                range: Qk = kk
              }
            }));
          return Qk || jk(Rk.update(wk, {
            scrollIntoView: !0,
            userEvent: "delete.backward"
          })), !Qk
        }
      }];

    function aR(kk, Rk) {
      let jk = !1;
      return kk.field(BR).between(0, kk.doc.length, (kk => {
        kk == Rk && (jk = !0)
      })), jk
    }

    function pR(kk, Rk) {
      let jk = kk.sliceString(Rk, Rk + 2);
      return jk.slice(0, (0, rk.R)((0, rk.O)(jk, 0)))
    }

    function zR(kk, Rk, jk, Yk) {
      let Qk = null,
        wk = kk.changeByRange((wk => {
          if (!wk.empty) return {
            changes: [{
              insert: Rk,
              from: wk.from
            }, {
              insert: jk,
              from: wk.to
            }],
            effects: DR.of(wk.to + Rk.length),
            range: rk.n.range(wk.anchor + Rk.length, wk.head + Rk.length)
          };
          let Tk = pR(kk.doc, wk.head);
          return !Tk || /\s/.test(Tk) || Yk.indexOf(Tk) > -1 ? {
            changes: {
              insert: Rk + jk,
              from: wk.head
            },
            effects: DR.of(wk.head + Rk.length),
            range: rk.n.cursor(wk.head + Rk.length)
          } : {
            range: Qk = wk
          }
        }));
      return Qk ? null : kk.update(wk, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function FR(kk, Rk, jk) {
      let Yk = null,
        Qk = kk.changeByRange((Rk => Rk.empty && pR(kk.doc, Rk.head) == jk ? {
          changes: {
            from: Rk.head,
            to: Rk.head + jk.length,
            insert: jk
          },
          range: rk.n.cursor(Rk.head + jk.length)
        } : Yk = {
          range: Rk
        }));
      return Yk ? null : kk.update(Qk, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function HR(kk, Rk, jk, Yk) {
      let wk = Yk.stringPrefixes || LR.stringPrefixes,
        Tk = null,
        ck = kk.changeByRange((Yk => {
          if (!Yk.empty) return {
            changes: [{
              insert: Rk,
              from: Yk.from
            }, {
              insert: Rk,
              from: Yk.to
            }],
            effects: DR.of(Yk.to + Rk.length),
            range: rk.n.range(Yk.anchor + Rk.length, Yk.head + Rk.length)
          };
          let ck, yk = Yk.head,
            Uk = pR(kk.doc, yk);
          if (Uk == Rk) {
            if (ZR(kk, yk)) return {
              changes: {
                insert: Rk + Rk,
                from: yk
              },
              effects: DR.of(yk + Rk.length),
              range: rk.n.cursor(yk + Rk.length)
            };
            if (aR(kk, yk)) {
              let Yk = jk && kk.sliceDoc(yk, yk + 3 * Rk.length) == Rk + Rk + Rk ? Rk + Rk + Rk : Rk;
              return {
                changes: {
                  from: yk,
                  to: yk + Yk.length,
                  insert: Yk
                },
                range: rk.n.cursor(yk + Yk.length)
              }
            }
          } else {
            if (jk && kk.sliceDoc(yk - 2 * Rk.length, yk) == Rk + Rk && (ck = oR(kk, yk - 2 * Rk.length, wk)) > -1 && ZR(kk, ck)) return {
              changes: {
                insert: Rk + Rk + Rk + Rk,
                from: yk
              },
              effects: DR.of(yk + Rk.length),
              range: rk.n.cursor(yk + Rk.length)
            };
            if (kk.charCategorizer(yk)(Uk) != rk.j.Word && oR(kk, yk, wk) > -1 && ! function(kk, Rk, jk, rk) {
                let Yk = (0, Qk.eb)(kk).resolveInner(Rk, -1),
                  wk = rk.reduce(((kk, Rk) => Math.max(kk, Rk.length)), 0);
                for (let Qk = 0; Qk < 5; Qk++) {
                  let Qk = kk.sliceDoc(Yk.from, Math.min(Yk.to, Yk.from + jk.length + wk)),
                    Tk = Qk.indexOf(jk);
                  if (!Tk || Tk > -1 && rk.indexOf(Qk.slice(0, Tk)) > -1) {
                    let Rk = Yk.firstChild;
                    for (; Rk && Rk.from == Yk.from && Rk.to - Rk.from > jk.length + Tk;) {
                      if (kk.sliceDoc(Rk.to - jk.length, Rk.to) == jk) return !1;
                      Rk = Rk.firstChild
                    }
                    return !0
                  }
                  let ck = Yk.to == Rk && Yk.parent;
                  if (!ck) break;
                  Yk = ck
                }
                return !1
              }(kk, yk, Rk, wk)) return {
              changes: {
                insert: Rk + Rk,
                from: yk
              },
              effects: DR.of(yk + Rk.length),
              range: rk.n.cursor(yk + Rk.length)
            }
          }
          return {
            range: Tk = Yk
          }
        }));
      return Tk ? null : kk.update(ck, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function ZR(kk, Rk) {
      let jk = (0, Qk.eb)(kk).resolveInner(Rk + 1);
      return jk.parent && jk.from == Rk
    }

    function oR(kk, Rk, jk) {
      let Yk = kk.charCategorizer(Rk);
      if (Yk(kk.sliceDoc(Rk - 1, Rk)) != rk.j.Word) return Rk;
      for (let Qk of jk) {
        let jk = Rk - Qk.length;
        if (kk.sliceDoc(jk, Rk) == Qk && Yk(kk.sliceDoc(jk - 1, jk)) != rk.j.Word) return jk
      }
      return -1
    }

    function tR() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [ek, ik, lk.of(kk), hk, xR, Wk]
    }
    const XR = [{
        key: "Ctrl-Space",
        run: Pk
      }, {
        mac: "Alt-`",
        run: Pk
      }, {
        mac: "Alt-i",
        run: Pk
      }, {
        key: "Escape",
        run: kk => {
          let Rk = kk.state.field(ik, !1);
          return !(!Rk || !Rk.active.some((kk => 0 != kk.state))) && (kk.dispatch({
            effects: Bk.of(null)
          }), !0)
        }
      }, {
        key: "ArrowDown",
        run: uk(!0)
      }, {
        key: "ArrowUp",
        run: uk(!1)
      }, {
        key: "PageDown",
        run: uk(!0, "page")
      }, {
        key: "PageUp",
        run: uk(!1, "page")
      }, {
        key: "Enter",
        run: kk => {
          let Rk = kk.state.field(ik, !1);
          return !(kk.state.readOnly || !Rk || !Rk.open || Rk.open.selected < 0 || Rk.open.disabled || Date.now() - Rk.open.timestamp < kk.state.facet(lk).interactionDelay) && Vk(kk, Rk.open.options[Rk.open.selected])
        }
      }],
      xR = rk.v.highest(Yk.K.computeN([lk], (kk => kk.facet(lk).defaultKeymap ? [XR] : [])))
  },
  55454: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => yk,
      f: () => Ck,
      h: () => Uk,
      k: () => Ak
    });
    var rk = jk(55297);
    class Yk {
      constructor(kk, Rk, jk, rk) {
        this.origin = kk, this.changes = Rk, this.effects = jk, this.clientID = rk
      }
    }
    class Qk {
      constructor(kk, Rk) {
        this.version = kk, this.unconfirmed = Rk
      }
    }
    const wk = rk.s.define({
        combine(kk) {
          let Rk = (0, rk.T)(kk, {
            startVersion: 0,
            clientID: null,
            sharedEffects: () => []
          }, {
            generatedID: kk => kk
          });
          return null == Rk.clientID && (Rk.clientID = kk.length && kk[0].generatedID || ""), Rk
        }
      }),
      Tk = rk.e.define(),
      ck = rk.H.define({
        create: kk => new Qk(kk.facet(wk).startVersion, []),
        update(kk, Rk) {
          let jk = Rk.annotation(Tk);
          if (jk) return jk;
          let {
            sharedEffects: rk,
            clientID: ck
          } = Rk.startState.facet(wk), yk = rk(Rk);
          return yk.length || !Rk.changes.empty ? new Qk(kk.version, kk.unconfirmed.concat(new Yk(Rk, Rk.changes, yk, ck))) : kk
        }
      });

    function yk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [ck, wk.of(Object.assign({
        generatedID: Math.floor(1e9 * Math.random()).toString(36)
      }, kk))]
    }

    function Uk(kk, Rk) {
      let {
        version: jk,
        unconfirmed: yk
      } = kk.field(ck), {
        clientID: Uk
      } = kk.facet(wk);
      jk += Rk.length;
      let Ak = [],
        Ck = null,
        Ek = 0;
      for (let Yk of Rk) {
        let kk = Ek < yk.length ? yk[Ek] : null;
        kk && kk.clientID == Yk.clientID ? (Ck && (Ck = Ck.map(kk.changes, !0)), Ak = rk.F.mapEffects(Ak, Yk.changes), Ek++) : (Ak = rk.F.mapEffects(Ak, Yk.changes), Yk.effects && (Ak = Ak.concat(Yk.effects)), Ck = Ck ? Ck.compose(Yk.changes) : Yk.changes)
      }
      if (Ek && (yk = yk.slice(Ek)), yk.length && (Ck && (yk = yk.map((kk => {
          let Rk = kk.changes.map(Ck);
          return Ck = Ck.map(kk.changes, !0), new Yk(kk.origin, Rk, rk.F.mapEffects(kk.effects, Ck), Uk)
        }))), Ak.length)) {
        let kk = yk.reduce(((kk, Rk) => kk.compose(Rk.changes)), rk.ChangeSet.empty(yk[0].changes.length));
        Ak = rk.F.mapEffects(Ak, kk)
      }
      return Ck ? kk.update({
        changes: Ck,
        effects: Ak,
        annotations: [rk.N.addToHistory.of(!1), rk.N.remote.of(!0), Tk.of(new Qk(jk, yk))],
        filter: !1
      }) : kk.update({
        annotations: [Tk.of(new Qk(jk, yk))]
      })
    }

    function Ak(kk) {
      return kk.field(ck).unconfirmed
    }

    function Ck(kk) {
      return kk.field(ck).version
    }
  },
  55339: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => DR
    });
    var rk = jk(55333);
    class Yk {
      constructor(kk, Rk, jk, rk, Yk, Qk, wk, Tk, ck) {
        let yk = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          Uk = arguments.length > 10 ? arguments[10] : void 0;
        this.p = kk, this.stack = Rk, this.state = jk, this.reducePos = rk, this.pos = Yk, this.score = Qk, this.buffer = wk, this.bufferBase = Tk, this.curContext = ck, this.lookAhead = yk, this.parent = Uk
      }
      toString() {
        return `[${this.stack.filter(((kk,Rk)=>Rk%3==0)).concat(this.state)}]@${this.pos}${this.score?"!"+this.score:""}`
      }
      static start(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          rk = kk.parser.context;
        return new Yk(kk, [], Rk, jk, jk, 0, [], 0, rk ? new Qk(rk, rk.start) : null, 0, null)
      }
      get context() {
        return this.curContext ? this.curContext.context : null
      }
      pushState(kk, Rk) {
        this.stack.push(this.state, Rk, this.bufferBase + this.buffer.length), this.state = kk
      }
      reduce(kk) {
        var Rk;
        let jk = kk >> 19,
          rk = 65535 & kk,
          {
            parser: Yk
          } = this.p,
          Qk = this.reducePos < this.pos - 25 && this.setLookAhead(this.pos),
          wk = Yk.dynamicPrecedence(rk);
        if (wk && (this.score += wk), 0 == jk) return this.pushState(Yk.getGoto(this.state, rk, !0), this.reducePos), rk < Yk.minRepeatTerm && this.storeNode(rk, this.reducePos, this.reducePos, Qk ? 8 : 4, !0), void this.reduceContext(rk, this.reducePos);
        let Tk = this.stack.length - 3 * (jk - 1) - (262144 & kk ? 6 : 0),
          ck = Tk ? this.stack[Tk - 2] : this.p.AC[0].from,
          yk = this.reducePos - ck;
        yk >= 2e3 && !(null === (Rk = this.p.parser.nodeSet.types[rk]) || void 0 === Rk ? void 0 : Rk.isAnonymous) && (ck == this.p.lastBigReductionStart ? (this.p.bigReductionCount++, this.p.lastBigReductionSize = yk) : this.p.lastBigReductionSize < yk && (this.p.bigReductionCount = 1, this.p.lastBigReductionStart = ck, this.p.lastBigReductionSize = yk));
        let Uk = Tk ? this.stack[Tk - 1] : 0,
          Ak = this.bufferBase + this.buffer.length - Uk;
        if (rk < Yk.minRepeatTerm || 131072 & kk) {
          let kk = Yk.stateFlag(this.state, 1) ? this.pos : this.reducePos;
          this.storeNode(rk, ck, kk, Ak + 4, !0)
        }
        if (262144 & kk) this.state = this.stack[Tk];
        else {
          let kk = this.stack[Tk - 3];
          this.state = Yk.getGoto(kk, rk, !0)
        }
        for (; this.stack.length > Tk;) this.stack.pop();
        this.reduceContext(rk, ck)
      }
      storeNode(kk, Rk, jk) {
        let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
          Yk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (0 == kk && (!this.stack.length || this.stack[this.stack.length - 1] < this.buffer.length + this.bufferBase)) {
          let kk = this,
            rk = this.buffer.length;
          if (0 == rk && kk.parent && (rk = kk.bufferBase - kk.parent.bufferBase, kk = kk.parent), rk > 0 && 0 == kk.buffer[rk - 4] && kk.buffer[rk - 1] > -1) {
            if (Rk == jk) return;
            if (kk.buffer[rk - 2] >= Rk) return void(kk.buffer[rk - 2] = jk)
          }
        }
        if (Yk && this.pos != jk) {
          let Yk = this.buffer.length;
          if (Yk > 0 && (0 != this.buffer[Yk - 4] || this.buffer[Yk - 1] < 0)) {
            let kk = !1;
            for (let Rk = Yk; Rk > 0 && this.buffer[Rk - 2] > jk; Rk -= 4)
              if (this.buffer[Rk - 1] >= 0) {
                kk = !0;
                break
              } if (kk)
              for (; Yk > 0 && this.buffer[Yk - 2] > jk;) this.buffer[Yk] = this.buffer[Yk - 4], this.buffer[Yk + 1] = this.buffer[Yk - 3], this.buffer[Yk + 2] = this.buffer[Yk - 2], this.buffer[Yk + 3] = this.buffer[Yk - 1], Yk -= 4, rk > 4 && (rk -= 4)
          }
          this.buffer[Yk] = kk, this.buffer[Yk + 1] = Rk, this.buffer[Yk + 2] = jk, this.buffer[Yk + 3] = rk
        } else this.buffer.push(kk, Rk, jk, rk)
      }
      shift(kk, Rk, jk, rk) {
        if (131072 & kk) this.pushState(65535 & kk, this.pos);
        else if (0 == (262144 & kk)) {
          let Yk = kk,
            {
              parser: Qk
            } = this.p;
          this.pos = rk;
          let wk = Qk.stateFlag(Yk, 1);
          !wk && (rk > jk || Rk <= Qk.maxNode) && (this.reducePos = rk), this.pushState(Yk, wk ? jk : Math.min(jk, this.reducePos)), this.shiftContext(Rk, jk), Rk <= Qk.maxNode && this.buffer.push(Rk, jk, rk, 4)
        } else this.pos = rk, this.shiftContext(Rk, jk), Rk <= this.p.parser.maxNode && this.buffer.push(Rk, jk, rk, 4)
      }
      apply(kk, Rk, jk, rk) {
        65536 & kk ? this.reduce(kk) : this.shift(kk, Rk, jk, rk)
      }
      useNode(kk, Rk) {
        let jk = this.p.reused.length - 1;
        (jk < 0 || this.p.reused[jk] != kk) && (this.p.reused.push(kk), jk++);
        let rk = this.pos;
        this.reducePos = this.pos = rk + kk.length, this.pushState(Rk, rk), this.buffer.push(jk, rk, this.reducePos, -1), this.curContext && this.updateContext(this.curContext.tracker.reuse(this.curContext.context, kk, this, this.p.stream.reset(this.pos - kk.length)))
      }
      split() {
        let kk = this,
          Rk = kk.buffer.length;
        for (; Rk > 0 && kk.buffer[Rk - 2] > kk.reducePos;) Rk -= 4;
        let jk = kk.buffer.slice(Rk),
          rk = kk.bufferBase + Rk;
        for (; kk && rk == kk.bufferBase;) kk = kk.parent;
        return new Yk(this.p, this.stack.slice(), this.state, this.reducePos, this.pos, this.score, jk, rk, this.curContext, this.lookAhead, kk)
      }
      recoverByDelete(kk, Rk) {
        let jk = kk <= this.p.parser.maxNode;
        jk && this.storeNode(kk, this.pos, Rk, 4), this.storeNode(0, this.pos, Rk, jk ? 8 : 4), this.pos = this.reducePos = Rk, this.score -= 190
      }
      canShift(kk) {
        for (let Rk = new wk(this);;) {
          let jk = this.p.parser.stateSlot(Rk.state, 4) || this.p.parser.hasAction(Rk.state, kk);
          if (0 == jk) return !1;
          if (0 == (65536 & jk)) return !0;
          Rk.reduce(jk)
        }
      }
      recoverByInsert(kk) {
        if (this.stack.length >= 300) return [];
        let Rk = this.p.parser.nextStates(this.state);
        if (Rk.length > 8 || this.stack.length >= 120) {
          let jk = [];
          for (let rk, Yk = 0; Yk < Rk.length; Yk += 2)(rk = Rk[Yk + 1]) != this.state && this.p.parser.hasAction(rk, kk) && jk.push(Rk[Yk], rk);
          if (this.stack.length < 120)
            for (let kk = 0; jk.length < 8 && kk < Rk.length; kk += 2) {
              let rk = Rk[kk + 1];
              jk.some(((kk, Rk) => 1 & Rk && kk == rk)) || jk.push(Rk[kk], rk)
            }
          Rk = jk
        }
        let jk = [];
        for (let rk = 0; rk < Rk.length && jk.length < 4; rk += 2) {
          let kk = Rk[rk + 1];
          if (kk == this.state) continue;
          let Yk = this.split();
          Yk.pushState(kk, this.pos), Yk.storeNode(0, Yk.pos, Yk.pos, 4, !0), Yk.shiftContext(Rk[rk], this.pos), Yk.reducePos = this.pos, Yk.score -= 200, jk.push(Yk)
        }
        return jk
      }
      forceReduce() {
        let {
          parser: kk
        } = this.p, Rk = kk.stateSlot(this.state, 5);
        if (0 == (65536 & Rk)) return !1;
        if (!kk.validAction(this.state, Rk)) {
          let jk = Rk >> 19,
            rk = 65535 & Rk,
            Yk = this.stack.length - 3 * jk;
          if (Yk < 0 || kk.getGoto(this.stack[Yk], rk, !1) < 0) {
            let kk = this.findForcedReduction();
            if (null == kk) return !1;
            Rk = kk
          }
          this.storeNode(0, this.pos, this.pos, 4, !0), this.score -= 100
        }
        return this.reducePos = this.pos, this.reduce(Rk), !0
      }
      findForcedReduction() {
        let {
          parser: kk
        } = this.p, Rk = [], jk = (rk, Yk) => {
          if (!Rk.includes(rk)) return Rk.push(rk), kk.allActions(rk, (Rk => {
            if (393216 & Rk);
            else if (65536 & Rk) {
              let jk = (Rk >> 19) - Yk;
              if (jk > 1) {
                let rk = 65535 & Rk,
                  Yk = this.stack.length - 3 * jk;
                if (Yk >= 0 && kk.getGoto(this.stack[Yk], rk, !1) >= 0) return jk << 19 | 65536 | rk
              }
            } else {
              let kk = jk(Rk, Yk + 1);
              if (null != kk) return kk
            }
          }))
        };
        return jk(this.state, 0)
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
          parser: kk
        } = this.p;
        return 65535 == kk.data[kk.stateSlot(this.state, 1)] && !kk.stateSlot(this.state, 4)
      }
      restart() {
        this.storeNode(0, this.pos, this.pos, 4, !0), this.state = this.stack[0], this.stack.length = 0
      }
      sameState(kk) {
        if (this.state != kk.state || this.stack.length != kk.stack.length) return !1;
        for (let Rk = 0; Rk < this.stack.length; Rk += 3)
          if (this.stack[Rk] != kk.stack[Rk]) return !1;
        return !0
      }
      get parser() {
        return this.p.parser
      }
      dialectEnabled(kk) {
        return this.p.parser.dialect.flags[kk]
      }
      shiftContext(kk, Rk) {
        this.curContext && this.updateContext(this.curContext.tracker.shift(this.curContext.context, kk, this, this.p.stream.reset(Rk)))
      }
      reduceContext(kk, Rk) {
        this.curContext && this.updateContext(this.curContext.tracker.reduce(this.curContext.context, kk, this, this.p.stream.reset(Rk)))
      }
      emitContext() {
        let kk = this.buffer.length - 1;
        (kk < 0 || -3 != this.buffer[kk]) && this.buffer.push(this.curContext.hash, this.pos, this.pos, -3)
      }
      emitLookAhead() {
        let kk = this.buffer.length - 1;
        (kk < 0 || -4 != this.buffer[kk]) && this.buffer.push(this.lookAhead, this.pos, this.pos, -4)
      }
      updateContext(kk) {
        if (kk != this.curContext.context) {
          let Rk = new Qk(this.curContext.tracker, kk);
          Rk.hash != this.curContext.hash && this.emitContext(), this.curContext = Rk
        }
      }
      setLookAhead(kk) {
        return !(kk <= this.lookAhead) && (this.emitLookAhead(), this.lookAhead = kk, !0)
      }
      close() {
        this.curContext && this.curContext.tracker.strict && this.emitContext(), this.lookAhead > 0 && this.emitLookAhead()
      }
    }
    class Qk {
      constructor(kk, Rk) {
        this.tracker = kk, this.context = Rk, this.hash = kk.strict ? kk.hash(Rk) : 0
      }
    }
    class wk {
      constructor(kk) {
        this.start = kk, this.state = kk.state, this.stack = kk.stack, this.base = this.stack.length
      }
      reduce(kk) {
        let Rk = 65535 & kk,
          jk = kk >> 19;
        0 == jk ? (this.stack == this.start.stack && (this.stack = this.stack.slice()), this.stack.push(this.state, 0, 0), this.base += 3) : this.base -= 3 * (jk - 1);
        let rk = this.start.p.parser.getGoto(this.stack[this.base - 3], Rk, !0);
        this.state = rk
      }
    }
    class Tk {
      constructor(kk, Rk, jk) {
        this.stack = kk, this.pos = Rk, this.index = jk, this.buffer = kk.buffer, 0 == this.index && this.maybeNext()
      }
      static create(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk.bufferBase + kk.buffer.length;
        return new Tk(kk, Rk, Rk - kk.bufferBase)
      }
      maybeNext() {
        let kk = this.stack.parent;
        null != kk && (this.index = this.stack.bufferBase - kk.bufferBase, this.stack = kk, this.buffer = kk.buffer)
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
        return new Tk(this.stack, this.pos, this.index)
      }
    }

    function ck(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uint16Array;
      if ("string" != typeof kk) return kk;
      let jk = null;
      for (let rk = 0, Yk = 0; rk < kk.length;) {
        let Qk = 0;
        for (;;) {
          let Rk = kk.charCodeAt(rk++),
            jk = !1;
          if (126 == Rk) {
            Qk = 65535;
            break
          }
          Rk >= 92 && Rk--, Rk >= 34 && Rk--;
          let Yk = Rk - 32;
          if (Yk >= 46 && (Yk -= 46, jk = !0), Qk += Yk, jk) break;
          Qk *= 46
        }
        jk ? jk[Yk++] = Qk : jk = new Rk(Qk)
      }
      return jk
    }
    class yk {
      constructor() {
        this.start = -1, this.value = -1, this.end = -1, this.extended = -1, this.lookAhead = 0, this.mask = 0, this.context = 0
      }
    }
    const Uk = new yk;
    class Ak {
      constructor(kk, Rk) {
        this.input = kk, this.AC = Rk, this.chunk = "", this.chunkOff = 0, this.chunk2 = "", this.chunk2Pos = 0, this.next = -1, this.token = Uk, this.rangeIndex = 0, this.pos = this.chunkPos = Rk[0].from, this.range = Rk[0], this.end = Rk[Rk.length - 1].to, this.readNext()
      }
      resolveOffset(kk, Rk) {
        let jk = this.range,
          rk = this.rangeIndex,
          Yk = this.pos + kk;
        for (; Yk < jk.from;) {
          if (!rk) return null;
          let kk = this.AC[--rk];
          Yk -= jk.from - kk.to, jk = kk
        }
        for (; Rk < 0 ? Yk > jk.to : Yk >= jk.to;) {
          if (rk == this.AC.length - 1) return null;
          let kk = this.AC[++rk];
          Yk += kk.from - jk.to, jk = kk
        }
        return Yk
      }
      clipPos(kk) {
        if (kk >= this.range.from && kk < this.range.to) return kk;
        for (let Rk of this.AC)
          if (Rk.to > kk) return Math.max(kk, Rk.from);
        return this.end
      }
      peek(kk) {
        let Rk, jk, rk = this.chunkOff + kk;
        if (rk >= 0 && rk < this.chunk.length) Rk = this.pos + kk, jk = this.chunk.charCodeAt(rk);
        else {
          let rk = this.resolveOffset(kk, 1);
          if (null == rk) return -1;
          if (Rk = rk, Rk >= this.chunk2Pos && Rk < this.chunk2Pos + this.chunk2.length) jk = this.chunk2.charCodeAt(Rk - this.chunk2Pos);
          else {
            let kk = this.rangeIndex,
              rk = this.range;
            for (; rk.to <= Rk;) rk = this.AC[++kk];
            this.chunk2 = this.input.chunk(this.chunk2Pos = Rk), Rk + this.chunk2.length > rk.to && (this.chunk2 = this.chunk2.slice(0, rk.to - Rk)), jk = this.chunk2.charCodeAt(0)
          }
        }
        return Rk >= this.token.lookAhead && (this.token.lookAhead = Rk + 1), jk
      }
      acceptToken(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          jk = Rk ? this.resolveOffset(Rk, -1) : this.pos;
        if (null == jk || jk < this.token.start) throw new RangeError("Token end out of bounds");
        this.token.value = kk, this.token.end = jk
      }
      acceptTokenTo(kk, Rk) {
        this.token.value = kk, this.token.end = Rk
      }
      getChunk() {
        if (this.pos >= this.chunk2Pos && this.pos < this.chunk2Pos + this.chunk2.length) {
          let {
            chunk: kk,
            chunkPos: Rk
          } = this;
          this.chunk = this.chunk2, this.chunkPos = this.chunk2Pos, this.chunk2 = kk, this.chunk2Pos = Rk, this.chunkOff = this.pos - this.chunkPos
        } else {
          this.chunk2 = this.chunk, this.chunk2Pos = this.chunkPos;
          let kk = this.input.chunk(this.pos),
            Rk = this.pos + kk.length;
          this.chunk = Rk > this.range.to ? kk.slice(0, this.range.to - this.pos) : kk, this.chunkPos = this.pos, this.chunkOff = 0
        }
      }
      readNext() {
        return this.chunkOff >= this.chunk.length && (this.getChunk(), this.chunkOff == this.chunk.length) ? this.next = -1 : this.next = this.chunk.charCodeAt(this.chunkOff)
      }
      advance() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        for (this.chunkOff += kk; this.pos + kk >= this.range.to;) {
          if (this.rangeIndex == this.AC.length - 1) return this.setDone();
          kk -= this.range.to - this.pos, this.range = this.AC[++this.rangeIndex], this.pos = this.range.from
        }
        return this.pos += kk, this.pos >= this.token.lookAhead && (this.token.lookAhead = this.pos + 1), this.readNext()
      }
      setDone() {
        return this.pos = this.chunkPos = this.end, this.range = this.AC[this.rangeIndex = this.AC.length - 1], this.chunk = "", this.next = -1
      }
      reset(kk, Rk) {
        if (Rk ? (this.token = Rk, Rk.start = kk, Rk.lookAhead = kk + 1, Rk.value = Rk.extended = -1) : this.token = Uk, this.pos != kk) {
          if (this.pos = kk, kk == this.end) return this.setDone(), this;
          for (; kk < this.range.from;) this.range = this.AC[--this.rangeIndex];
          for (; kk >= this.range.to;) this.range = this.AC[++this.rangeIndex];
          kk >= this.chunkPos && kk < this.chunkPos + this.chunk.length ? this.chunkOff = kk - this.chunkPos : (this.chunk = "", this.chunkOff = 0), this.readNext()
        }
        return this
      }
      read(kk, Rk) {
        if (kk >= this.chunkPos && Rk <= this.chunkPos + this.chunk.length) return this.chunk.slice(kk - this.chunkPos, Rk - this.chunkPos);
        if (kk >= this.chunk2Pos && Rk <= this.chunk2Pos + this.chunk2.length) return this.chunk2.slice(kk - this.chunk2Pos, Rk - this.chunk2Pos);
        if (kk >= this.range.from && Rk <= this.range.to) return this.input.read(kk, Rk);
        let jk = "";
        for (let rk of this.AC) {
          if (rk.from >= Rk) break;
          rk.to > kk && (jk += this.input.read(Math.max(rk.from, kk), Math.min(rk.to, Rk)))
        }
        return jk
      }
    }
    class Ck {
      constructor(kk, Rk) {
        this.data = kk, this.id = Rk
      }
      token(kk, Rk) {
        let {
          parser: jk
        } = Rk.p;
        Lk(this.data, kk, Rk, this.id, jk.data, jk.tokenPrecTable)
      }
    }
    Ck.prototype.contextual = Ck.prototype.fallback = Ck.prototype.extend = !1;
    class Ek {
      constructor(kk, Rk, jk) {
        this.precTable = Rk, this.elseToken = jk, this.data = "string" == typeof kk ? ck(kk) : kk
      }
      token(kk, Rk) {
        let jk = kk.pos,
          rk = 0;
        for (;;) {
          let jk = kk.next < 0,
            Yk = kk.resolveOffset(1, 1);
          if (Lk(this.data, kk, Rk, 0, this.data, this.precTable), kk.token.value > -1) break;
          if (null == this.elseToken) return;
          if (jk || rk++, null == Yk) break;
          kk.reset(Yk, kk.token)
        }
        rk && (kk.reset(jk, kk.token), kk.acceptToken(this.elseToken, rk))
      }
    }
    Ek.prototype.contextual = Ck.prototype.fallback = Ck.prototype.extend = !1;
    class Gk {
      constructor(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.token = kk, this.contextual = !!Rk.contextual, this.fallback = !!Rk.fallback, this.extend = !!Rk.extend
      }
    }

    function Lk(kk, Rk, jk, rk, Yk, Qk) {
      let wk = 0,
        Tk = 1 << rk,
        {
          dialect: ck
        } = jk.p.parser;
      kk: for (; 0 != (Tk & kk[wk]);) {
        let jk = kk[wk + 1];
        for (let Ak = wk + 3; Ak < jk; Ak += 2)
          if ((kk[Ak + 1] & Tk) > 0) {
            let jk = kk[Ak];
            if (ck.allows(jk) && (-1 == Rk.token.value || Rk.token.value == jk || bk(jk, Rk.token.value, Yk, Qk))) {
              Rk.acceptToken(jk);
              break
            }
          } let rk = Rk.next,
          yk = 0,
          Uk = kk[wk + 2];
        if (!(Rk.next < 0 && Uk > yk && 65535 == kk[jk + 3 * Uk - 3])) {
          for (; yk < Uk;) {
            let Yk = yk + Uk >> 1,
              Qk = jk + Yk + (Yk << 1),
              Tk = kk[Qk],
              ck = kk[Qk + 1] || 65536;
            if (rk < Tk) Uk = Yk;
            else {
              if (!(rk >= ck)) {
                wk = kk[Qk + 2], Rk.advance();
                continue kk
              }
              yk = Yk + 1
            }
          }
          break
        }
        wk = kk[jk + 3 * Uk - 1]
      }
    }

    function Dk(kk, Rk, jk) {
      for (let rk, Yk = Rk; 65535 != (rk = kk[Yk]); Yk++)
        if (rk == jk) return Yk - Rk;
      return -1
    }

    function bk(kk, Rk, jk, rk) {
      let Yk = Dk(jk, rk, Rk);
      return Yk < 0 || Dk(jk, rk, kk) < Yk
    }
    const Bk = "undefined" != typeof process && {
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
    let Ik = null;

    function dk(kk, Rk, jk) {
      let Yk = kk.cursor(rk.h.IncludeAnonymous);
      for (Yk.moveTo(Rk);;)
        if (!(jk < 0 ? Yk.childBefore(Rk) : Yk.childAfter(Rk)))
          for (;;) {
            if ((jk < 0 ? Yk.to < Rk : Yk.from > Rk) && !Yk.type.isError) return jk < 0 ? Math.max(0, Math.min(Yk.to - 1, Rk - 25)) : Math.min(kk.length, Math.max(Yk.from + 1, Rk + 25));
            if (jk < 0 ? Yk.prevSibling() : Yk.nextSibling()) break;
            if (!Yk.parent()) return jk < 0 ? 0 : kk.length
          }
    }
    class lk {
      constructor(kk, Rk) {
        this.fragments = kk, this.nodeSet = Rk, this.i = 0, this.fragment = null, this.safeFrom = -1, this.safeTo = -1, this.trees = [], this.start = [], this.index = [], this.nextFragment()
      }
      nextFragment() {
        let kk = this.fragment = this.i == this.fragments.length ? null : this.fragments[this.i++];
        if (kk) {
          for (this.safeFrom = kk.openStart ? dk(kk.tree, kk.from + kk.offset, 1) - kk.offset : kk.from, this.safeTo = kk.openEnd ? dk(kk.tree, kk.to + kk.offset, -1) - kk.offset : kk.to; this.trees.length;) this.trees.pop(), this.start.pop(), this.index.pop();
          this.trees.push(kk.tree), this.start.push(-kk.offset), this.index.push(0), this.nextStart = this.safeFrom
        } else this.nextStart = 1e9
      }
      nodeAt(kk) {
        if (kk < this.nextStart) return null;
        for (; this.fragment && this.safeTo <= kk;) this.nextFragment();
        if (!this.fragment) return null;
        for (;;) {
          let Rk = this.trees.length - 1;
          if (Rk < 0) return this.nextFragment(), null;
          let jk = this.trees[Rk],
            Yk = this.index[Rk];
          if (Yk == jk.children.length) {
            this.trees.pop(), this.start.pop(), this.index.pop();
            continue
          }
          let Qk = jk.children[Yk],
            wk = this.start[Rk] + jk.positions[Yk];
          if (wk > kk) return this.nextStart = wk, null;
          if (Qk instanceof rk.B) {
            if (wk == kk) {
              if (wk < this.safeFrom) return null;
              let kk = wk + Qk.length;
              if (kk <= this.safeTo) {
                let Rk = Qk.prop(rk.k.lookAhead);
                if (!Rk || kk + Rk < this.fragment.to) return Qk
              }
            }
            this.index[Rk]++, wk + Qk.length >= Math.max(this.safeFrom, kk) && (this.trees.push(Qk), this.start.push(wk), this.index.push(0))
          } else this.index[Rk]++, this.nextStart = wk + Qk.length
        }
      }
    }
    class Sk {
      constructor(kk, Rk) {
        this.stream = Rk, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = kk.tokenizers.map((kk => new yk))
      }
      getActions(kk) {
        let Rk = 0,
          jk = null,
          {
            parser: rk
          } = kk.p,
          {
            tokenizers: Yk
          } = rk,
          Qk = rk.stateSlot(kk.state, 3),
          wk = kk.curContext ? kk.curContext.hash : 0,
          Tk = 0;
        for (let ck = 0; ck < Yk.length; ck++) {
          if (0 == (1 << ck & Qk)) continue;
          let rk = Yk[ck],
            yk = this.tokens[ck];
          if ((!jk || rk.fallback) && ((rk.contextual || yk.start != kk.pos || yk.mask != Qk || yk.context != wk) && (this.updateCachedToken(yk, rk, kk), yk.mask = Qk, yk.context = wk), yk.lookAhead > yk.end + 25 && (Tk = Math.max(yk.lookAhead, Tk)), 0 != yk.value)) {
            let Yk = Rk;
            if (yk.extended > -1 && (Rk = this.addActions(kk, yk.extended, yk.end, Rk)), Rk = this.addActions(kk, yk.value, yk.end, Rk), !rk.extend && (jk = yk, Rk > Yk)) break
          }
        }
        for (; this.actions.length > Rk;) this.actions.pop();
        return Tk && kk.setLookAhead(Tk), jk || kk.pos != this.stream.end || (jk = new yk, jk.value = kk.p.parser.eofTerm, jk.start = jk.end = kk.pos, Rk = this.addActions(kk, jk.value, jk.end, Rk)), this.mainToken = jk, this.actions
      }
      getMainToken(kk) {
        if (this.mainToken) return this.mainToken;
        let Rk = new yk,
          {
            pos: jk,
            p: rk
          } = kk;
        return Rk.start = jk, Rk.end = Math.min(jk + 1, rk.stream.end), Rk.value = jk == rk.stream.end ? rk.parser.eofTerm : 0, Rk
      }
      updateCachedToken(kk, Rk, jk) {
        let rk = this.stream.clipPos(jk.pos);
        if (Rk.token(this.stream.reset(rk, kk), jk), kk.value > -1) {
          let {
            parser: Rk
          } = jk.p;
          for (let rk = 0; rk < Rk.specialized.length; rk++)
            if (Rk.specialized[rk] == kk.value) {
              let Yk = Rk.specializers[rk](this.stream.read(kk.start, kk.end), jk);
              if (Yk >= 0 && jk.p.parser.dialect.allows(Yk >> 1)) {
                0 == (1 & Yk) ? kk.value = Yk >> 1 : kk.extended = Yk >> 1;
                break
              }
            }
        } else kk.value = 0, kk.end = this.stream.clipPos(rk + 1)
      }
      putAction(kk, Rk, jk, rk) {
        for (let Yk = 0; Yk < rk; Yk += 3)
          if (this.actions[Yk] == kk) return rk;
        return this.actions[rk++] = kk, this.actions[rk++] = Rk, this.actions[rk++] = jk, rk
      }
      addActions(kk, Rk, jk, rk) {
        let {
          state: Yk
        } = kk, {
          parser: Qk
        } = kk.p, {
          data: wk
        } = Qk;
        for (let Tk = 0; Tk < 2; Tk++)
          for (let kk = Qk.stateSlot(Yk, Tk ? 2 : 1);; kk += 3) {
            if (65535 == wk[kk]) {
              if (1 != wk[kk + 1]) {
                0 == rk && 2 == wk[kk + 1] && (rk = this.putAction(zk(wk, kk + 2), Rk, jk, rk));
                break
              }
              kk = zk(wk, kk + 2)
            }
            wk[kk] == Rk && (rk = this.putAction(zk(wk, kk + 1), Rk, jk, rk))
          }
        return rk
      }
    }
    class qk {
      constructor(kk, Rk, jk, rk) {
        this.parser = kk, this.input = Rk, this.AC = rk, this.recovering = 0, this.nextStackID = 9812, this.minStackPos = 0, this.reused = [], this.stoppedAt = null, this.lastBigReductionStart = -1, this.lastBigReductionSize = 0, this.bigReductionCount = 0, this.stream = new Ak(Rk, rk), this.tokens = new Sk(kk, this.stream), this.topTerm = kk.top[1];
        let {
          from: Qk
        } = rk[0];
        this.stacks = [Yk.start(this, kk.top[0], Qk)], this.fragments = jk.length && this.stream.end - Qk > 4 * kk.bufferLength ? new lk(jk, kk.nodeSet) : null
      }
      get parsedPos() {
        return this.minStackPos
      }
      advance() {
        let kk, Rk, jk = this.stacks,
          rk = this.minStackPos,
          Yk = this.stacks = [];
        if (this.bigReductionCount > 300 && 1 == jk.length) {
          let [kk] = jk;
          for (; kk.forceReduce() && kk.stack.length && kk.stack[kk.stack.length - 2] >= this.lastBigReductionStart;);
          this.bigReductionCount = this.lastBigReductionSize = 0
        }
        for (let Qk = 0; Qk < jk.length; Qk++) {
          let wk = jk[Qk];
          for (;;) {
            if (this.tokens.mainToken = null, wk.pos > rk) Yk.push(wk);
            else {
              if (this.advanceStack(wk, Yk, jk)) continue;
              {
                kk || (kk = [], Rk = []), kk.push(wk);
                let jk = this.tokens.getMainToken(wk);
                Rk.push(jk.value, jk.end)
              }
            }
            break
          }
        }
        if (!Yk.length) {
          let Rk = kk && function(kk) {
            let Rk = null;
            for (let jk of kk) {
              let kk = jk.p.stoppedAt;
              (jk.pos == jk.p.stream.end || null != kk && jk.pos > kk) && jk.p.parser.stateFlag(jk.state, 2) && (!Rk || Rk.score < jk.score) && (Rk = jk)
            }
            return Rk
          }(kk);
          if (Rk) return Bk && console.log("Finish with " + this.stackID(Rk)), this.stackToTree(Rk);
          if (this.parser.strict) throw Bk && kk && console.log("Stuck with token " + (this.tokens.mainToken ? this.parser.getName(this.tokens.mainToken.value) : "none")), new SyntaxError("No parse at " + rk);
          this.recovering || (this.recovering = 5)
        }
        if (this.recovering && kk) {
          let jk = null != this.stoppedAt && kk[0].pos > this.stoppedAt ? kk[0] : this.runRecovery(kk, Rk, Yk);
          if (jk) return Bk && console.log("Force-finish " + this.stackID(jk)), this.stackToTree(jk.forceAll())
        }
        if (this.recovering) {
          let kk = 1 == this.recovering ? 1 : 3 * this.recovering;
          if (Yk.length > kk)
            for (Yk.sort(((kk, Rk) => Rk.score - kk.score)); Yk.length > kk;) Yk.pop();
          Yk.some((kk => kk.reducePos > rk)) && this.recovering--
        } else if (Yk.length > 1) {
          kk: for (let kk = 0; kk < Yk.length - 1; kk++) {
            let Rk = Yk[kk];
            for (let jk = kk + 1; jk < Yk.length; jk++) {
              let rk = Yk[jk];
              if (Rk.sameState(rk) || Rk.buffer.length > 500 && rk.buffer.length > 500) {
                if (!((Rk.score - rk.score || Rk.buffer.length - rk.buffer.length) > 0)) {
                  Yk.splice(kk--, 1);
                  continue kk
                }
                Yk.splice(jk--, 1)
              }
            }
          }
          Yk.length > 12 && (Yk.sort(((kk, Rk) => Rk.score - kk.score)), Yk.splice(12, Yk.length - 12))
        }
        this.minStackPos = Yk[0].pos;
        for (let Qk = 1; Qk < Yk.length; Qk++) Yk[Qk].pos < this.minStackPos && (this.minStackPos = Yk[Qk].pos);
        return null
      }
      stopAt(kk) {
        if (null != this.stoppedAt && this.stoppedAt < kk) throw new RangeError("Can't move stoppedAt forward");
        this.stoppedAt = kk
      }
      advanceStack(kk, Rk, jk) {
        let Yk = kk.pos,
          {
            parser: Qk
          } = this,
          wk = Bk ? this.stackID(kk) + " -> " : "";
        if (null != this.stoppedAt && Yk > this.stoppedAt) return kk.forceReduce() ? kk : null;
        if (this.fragments) {
          let Rk = kk.curContext && kk.curContext.tracker.strict,
            jk = Rk ? kk.curContext.hash : 0;
          for (let Tk = this.fragments.nodeAt(Yk); Tk;) {
            let Yk = this.parser.nodeSet.types[Tk.type.id] == Tk.type ? Qk.getGoto(kk.state, Tk.type.id) : -1;
            if (Yk > -1 && Tk.length && (!Rk || (Tk.prop(rk.k.contextHash) || 0) == jk)) return kk.useNode(Tk, Yk), Bk && console.log(wk + this.stackID(kk) + ` (via reuse of ${Qk.getName(Tk.type.id)})`), !0;
            if (!(Tk instanceof rk.B) || 0 == Tk.children.length || Tk.positions[0] > 0) break;
            let ck = Tk.children[0];
            if (!(ck instanceof rk.B && 0 == Tk.positions[0])) break;
            Tk = ck
          }
        }
        let Tk = Qk.stateSlot(kk.state, 4);
        if (Tk > 0) return kk.reduce(Tk), Bk && console.log(wk + this.stackID(kk) + ` (via always-reduce ${Qk.getName(65535&Tk)})`), !0;
        if (kk.stack.length >= 8400)
          for (; kk.stack.length > 6e3 && kk.forceReduce(););
        let ck = this.tokens.getActions(kk);
        for (let rk = 0; rk < ck.length;) {
          let Tk = ck[rk++],
            yk = ck[rk++],
            Uk = ck[rk++],
            Ak = rk == ck.length || !jk,
            Ck = Ak ? kk : kk.split(),
            Ek = this.tokens.mainToken;
          if (Ck.apply(Tk, yk, Ek ? Ek.start : Ck.pos, Uk), Bk && console.log(wk + this.stackID(Ck) + ` (via ${0==(65536&Tk)?"shift":`reduce of ${Qk.getName(65535&Tk)}`} for ${Qk.getName(yk)} @ ${Yk}${Ck==kk?"":", split"})`), Ak) return !0;
          Ck.pos > Yk ? Rk.push(Ck) : jk.push(Ck)
        }
        return !1
      }
      advanceFully(kk, Rk) {
        let jk = kk.pos;
        for (;;) {
          if (!this.advanceStack(kk, null, null)) return !1;
          if (kk.pos > jk) return nk(kk, Rk), !0
        }
      }
      runRecovery(kk, Rk, jk) {
        let rk = null,
          Yk = !1;
        for (let Qk = 0; Qk < kk.length; Qk++) {
          let wk = kk[Qk],
            Tk = Rk[Qk << 1],
            ck = Rk[1 + (Qk << 1)],
            yk = Bk ? this.stackID(wk) + " -> " : "";
          if (wk.deadEnd) {
            if (Yk) continue;
            if (Yk = !0, wk.restart(), Bk && console.log(yk + this.stackID(wk) + " (restarted)"), this.advanceFully(wk, jk)) continue
          }
          let Uk = wk.split(),
            Ak = yk;
          for (let kk = 0; kk < 10 && Uk.forceReduce(); kk++) {
            if (Bk && console.log(Ak + this.stackID(Uk) + " (via force-reduce)"), this.advanceFully(Uk, jk)) break;
            Bk && (Ak = this.stackID(Uk) + " -> ")
          }
          for (let kk of wk.recoverByInsert(Tk)) Bk && console.log(yk + this.stackID(kk) + " (via recover-insert)"), this.advanceFully(kk, jk);
          this.stream.end > wk.pos ? (ck == wk.pos && (ck++, Tk = 0), wk.recoverByDelete(Tk, ck), Bk && console.log(yk + this.stackID(wk) + ` (via recover-delete ${this.parser.getName(Tk)})`), nk(wk, jk)) : (!rk || rk.score < Uk.score) && (rk = Uk)
        }
        return rk
      }
      stackToTree(kk) {
        return kk.close(), rk.B.build({
          buffer: Tk.create(kk),
          nodeSet: this.parser.nodeSet,
          topID: this.topTerm,
          maxBufferLength: this.parser.bufferLength,
          reused: this.reused,
          start: this.AC[0].from,
          length: kk.pos - this.AC[0].from,
          minRepeatType: this.parser.minRepeatTerm
        })
      }
      stackID(kk) {
        let Rk = (Ik || (Ik = new WeakMap)).get(kk);
        return Rk || Ik.set(kk, Rk = String.fromCodePoint(this.nextStackID++)), Rk + kk
      }
    }

    function nk(kk, Rk) {
      for (let jk = 0; jk < Rk.length; jk++) {
        let rk = Rk[jk];
        if (rk.pos == kk.pos && rk.sameState(kk)) return void(Rk[jk].score < kk.score && (Rk[jk] = kk))
      }
      Rk.push(kk)
    }
    class Kk {
      constructor(kk, Rk, jk) {
        this.source = kk, this.flags = Rk, this.disabled = jk
      }
      allows(kk) {
        return !this.disabled || 0 == this.disabled[kk]
      }
    }
    const ak = kk => kk;
    class pk extends rk.v {
      constructor(kk) {
        if (super(), this.wrappers = [], 14 != kk.version) throw new RangeError(`Parser version (${kk.version}) doesn't match runtime version (14)`);
        let Rk = kk.nodeNames.split(" ");
        this.minRepeatTerm = Rk.length;
        for (let rk = 0; rk < kk.repeatNodeCount; rk++) Rk.push("");
        let jk = Object.keys(kk.topRules).map((Rk => kk.topRules[Rk][1])),
          Yk = [];
        for (let rk = 0; rk < Rk.length; rk++) Yk.push([]);

        function Qk(kk, Rk, jk) {
          Yk[kk].push([Rk, Rk.deserialize(String(jk))])
        }
        if (kk.nodeProps)
          for (let Tk of kk.nodeProps) {
            let kk = Tk[0];
            "string" == typeof kk && (kk = rk.k[kk]);
            for (let Rk = 1; Rk < Tk.length;) {
              let jk = Tk[Rk++];
              if (jk >= 0) Qk(jk, kk, Tk[Rk++]);
              else {
                let rk = Tk[Rk + -jk];
                for (let Yk = -jk; Yk > 0; Yk--) Qk(Tk[Rk++], kk, rk);
                Rk++
              }
            }
          }
        this.nodeSet = new rk.m(Rk.map(((Rk, Qk) => rk.q.define({
          name: Qk >= this.minRepeatTerm ? void 0 : Rk,
          id: Qk,
          props: Yk[Qk],
          top: jk.indexOf(Qk) > -1,
          error: 0 == Qk,
          skipped: kk.skippedNodes && kk.skippedNodes.indexOf(Qk) > -1
        })))), kk.propSources && (this.nodeSet = this.nodeSet.extend(...kk.propSources)), this.strict = !1, this.bufferLength = rk.d;
        let wk = ck(kk.tokenData);
        this.context = kk.context, this.specializerSpecs = kk.specialized || [], this.specialized = new Uint16Array(this.specializerSpecs.length);
        for (let rk = 0; rk < this.specializerSpecs.length; rk++) this.specialized[rk] = this.specializerSpecs[rk].term;
        this.specializers = this.specializerSpecs.map(Fk), this.states = ck(kk.states, Uint32Array), this.data = ck(kk.stateData), this.goto = ck(kk.goto), this.maxTerm = kk.maxTerm, this.tokenizers = kk.tokenizers.map((kk => "number" == typeof kk ? new Ck(wk, kk) : kk)), this.topRules = kk.topRules, this.dialects = kk.dialects || {}, this.dynamicPrecedences = kk.dynamicPrecedences || null, this.tokenPrecTable = kk.tokenPrec, this.termNames = kk.termNames || null, this.maxNode = this.nodeSet.types.length - 1, this.dialect = this.parseDialect(), this.top = this.topRules[Object.keys(this.topRules)[0]]
      }
      createParse(kk, Rk, jk) {
        let rk = new qk(this, kk, Rk, jk);
        for (let Yk of this.wrappers) rk = Yk(rk, kk, Rk, jk);
        return rk
      }
      getGoto(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          rk = this.goto;
        if (Rk >= rk[0]) return -1;
        for (let Yk = rk[Rk + 1];;) {
          let Rk = rk[Yk++],
            Qk = 1 & Rk,
            wk = rk[Yk++];
          if (Qk && jk) return wk;
          for (let jk = Yk + (Rk >> 1); Yk < jk; Yk++)
            if (rk[Yk] == kk) return wk;
          if (Qk) return -1
        }
      }
      hasAction(kk, Rk) {
        let jk = this.data;
        for (let rk = 0; rk < 2; rk++)
          for (let Yk, Qk = this.stateSlot(kk, rk ? 2 : 1);; Qk += 3) {
            if (65535 == (Yk = jk[Qk])) {
              if (1 != jk[Qk + 1]) {
                if (2 == jk[Qk + 1]) return zk(jk, Qk + 2);
                break
              }
              Yk = jk[Qk = zk(jk, Qk + 2)]
            }
            if (Yk == Rk || 0 == Yk) return zk(jk, Qk + 1)
          }
        return 0
      }
      stateSlot(kk, Rk) {
        return this.states[6 * kk + Rk]
      }
      stateFlag(kk, Rk) {
        return (this.stateSlot(kk, 0) & Rk) > 0
      }
      validAction(kk, Rk) {
        return !!this.allActions(kk, (kk => kk == Rk || null))
      }
      allActions(kk, Rk) {
        let jk = this.stateSlot(kk, 4),
          rk = jk ? Rk(jk) : void 0;
        for (let Yk = this.stateSlot(kk, 1); null == rk; Yk += 3) {
          if (65535 == this.data[Yk]) {
            if (1 != this.data[Yk + 1]) break;
            Yk = zk(this.data, Yk + 2)
          }
          rk = Rk(zk(this.data, Yk + 1))
        }
        return rk
      }
      nextStates(kk) {
        let Rk = [];
        for (let jk = this.stateSlot(kk, 1);; jk += 3) {
          if (65535 == this.data[jk]) {
            if (1 != this.data[jk + 1]) break;
            jk = zk(this.data, jk + 2)
          }
          if (0 == (1 & this.data[jk + 2])) {
            let kk = this.data[jk + 1];
            Rk.some(((Rk, jk) => 1 & jk && Rk == kk)) || Rk.push(this.data[jk], kk)
          }
        }
        return Rk
      }
      configure(kk) {
        let Rk = Object.assign(Object.create(pk.prototype), this);
        if (kk.props && (Rk.nodeSet = this.nodeSet.extend(...kk.props)), kk.top) {
          let jk = this.topRules[kk.top];
          if (!jk) throw new RangeError(`Invalid top rule name ${kk.top}`);
          Rk.top = jk
        }
        return kk.tokenizers && (Rk.tokenizers = this.tokenizers.map((Rk => {
          let jk = kk.tokenizers.find((kk => kk.from == Rk));
          return jk ? jk.to : Rk
        }))), kk.specializers && (Rk.specializers = this.specializers.slice(), Rk.specializerSpecs = this.specializerSpecs.map(((jk, rk) => {
          let Yk = kk.specializers.find((kk => kk.from == jk.external));
          if (!Yk) return jk;
          let Qk = Object.assign(Object.assign({}, jk), {
            external: Yk.to
          });
          return Rk.specializers[rk] = Fk(Qk), Qk
        }))), kk.contextTracker && (Rk.context = kk.contextTracker), kk.dialect && (Rk.dialect = this.parseDialect(kk.dialect)), null != kk.strict && (Rk.strict = kk.strict), kk.wrap && (Rk.wrappers = Rk.wrappers.concat(kk.wrap)), null != kk.bufferLength && (Rk.bufferLength = kk.bufferLength), Rk
      }
      hasWrappers() {
        return this.wrappers.length > 0
      }
      getName(kk) {
        return this.termNames ? this.termNames[kk] : String(kk <= this.maxNode && this.nodeSet.types[kk].name || kk)
      }
      get eofTerm() {
        return this.maxNode + 1
      }
      get topNode() {
        return this.nodeSet.types[this.top[1]]
      }
      dynamicPrecedence(kk) {
        let Rk = this.dynamicPrecedences;
        return null == Rk ? 0 : Rk[kk] || 0
      }
      parseDialect(kk) {
        let Rk = Object.keys(this.dialects),
          jk = Rk.map((() => !1));
        if (kk)
          for (let Yk of kk.split(" ")) {
            let kk = Rk.indexOf(Yk);
            kk >= 0 && (jk[kk] = !0)
          }
        let rk = null;
        for (let Yk = 0; Yk < Rk.length; Yk++)
          if (!jk[Yk])
            for (let kk, jk = this.dialects[Rk[Yk]]; 65535 != (kk = this.data[jk++]);)(rk || (rk = new Uint8Array(this.maxTerm + 1)))[kk] = 1;
        return new Kk(kk, jk, rk)
      }
      static deserialize(kk) {
        return new pk(kk)
      }
    }

    function zk(kk, Rk) {
      return kk[Rk] | kk[Rk + 1] << 16
    }

    function Fk(kk) {
      if (kk.external) {
        let Rk = kk.extend ? 1 : 0;
        return (jk, rk) => kk.external(jk, rk) << 1 | Rk
      }
      return kk.get
    }
    var Hk = jk(55336);
    const Zk = [9, 10, 11, 12, 13, 32, 133, 160, 5760, 8192, 8193, 8194, 8195, 8196, 8197, 8198, 8199, 8200, 8201, 8202, 8232, 8233, 8239, 8287, 12288],
      tk = new class {
        constructor(kk) {
          this.start = kk.start, this.shift = kk.shift || ak, this.reduce = kk.reduce || ak, this.reuse = kk.reuse || ak, this.hash = kk.hash || (() => 0), this.strict = !1 !== kk.strict
        }
      }({
        start: !1,
        shift: (kk, Rk) => 5 == Rk || 6 == Rk || 320 == Rk ? kk : 321 == Rk,
        strict: !1
      }),
      Xk = new Gk(((kk, Rk) => {
        let {
          next: jk
        } = kk;
        (125 == jk || -1 == jk || Rk.context) && kk.acceptToken(318)
      }), {
        contextual: !0,
        fallback: !0
      }),
      xk = new Gk(((kk, Rk) => {
        let jk, {
          next: rk
        } = kk;
        Zk.indexOf(rk) > -1 || (47 != rk || 47 != (jk = kk.peek(1)) && 42 != jk) && (125 == rk || 59 == rk || -1 == rk || Rk.context || kk.acceptToken(316))
      }), {
        contextual: !0
      }),
      Jk = new Gk(((kk, Rk) => {
        91 != kk.next || Rk.context || kk.acceptToken(317)
      }), {
        contextual: !0
      }),
      Nk = new Gk(((kk, Rk) => {
        let {
          next: jk
        } = kk;
        if (43 == jk || 45 == jk) {
          if (kk.advance(), jk == kk.next) {
            kk.advance();
            let jk = !Rk.context && Rk.canShift(1);
            kk.acceptToken(jk ? 1 : 2)
          }
        } else 63 == jk && 46 == kk.peek(1) && (kk.advance(), kk.advance(), (kk.next < 48 || kk.next > 57) && kk.acceptToken(3))
      }), {
        contextual: !0
      });

    function vk(kk, Rk) {
      return kk >= 65 && kk <= 90 || kk >= 97 && kk <= 122 || 95 == kk || kk >= 192 || !Rk && kk >= 48 && kk <= 57
    }
    const fk = new Gk(((kk, Rk) => {
        if (60 != kk.next || !Rk.dialectEnabled(0)) return;
        if (kk.advance(), 47 == kk.next) return;
        let jk = 0;
        for (; Zk.indexOf(kk.next) > -1;) kk.advance(), jk++;
        if (vk(kk.next, !0)) {
          for (kk.advance(), jk++; vk(kk.next, !1);) kk.advance(), jk++;
          for (; Zk.indexOf(kk.next) > -1;) kk.advance(), jk++;
          if (44 == kk.next) return;
          for (let Rk = 0;; Rk++) {
            if (7 == Rk) {
              if (!vk(kk.next, !0)) return;
              break
            }
            if (kk.next != "extends".charCodeAt(Rk)) break;
            kk.advance(), jk++
          }
        }
        kk.acceptToken(4, -jk)
      })),
      ik = (0, Hk.d)({
        "get set async static": Hk.k.modifier,
        "for while do if else switch try catch finally return throw break continue default case defer": Hk.k.controlKeyword,
        "in of await yield void typeof delete instanceof as satisfies": Hk.k.operatorKeyword,
        "let var const using function class extends": Hk.k.definitionKeyword,
        "import export from": Hk.k.moduleKeyword,
        "with debugger new": Hk.k.keyword,
        TemplateString: Hk.k.special(Hk.k.string),
        super: Hk.k.atom,
        BooleanLiteral: Hk.k.bool,
        this: Hk.k.self,
        null: Hk.k.null,
        Star: Hk.k.modifier,
        VariableName: Hk.k.variableName,
        "CallExpression/VariableName TaggedTemplateExpression/VariableName": Hk.k.function(Hk.k.variableName),
        VariableDefinition: Hk.k.definition(Hk.k.variableName),
        Label: Hk.k.labelName,
        PropertyName: Hk.k.propertyName,
        PrivatePropertyName: Hk.k.special(Hk.k.propertyName),
        "CallExpression/MemberExpression/PropertyName": Hk.k.function(Hk.k.propertyName),
        "FunctionDeclaration/VariableDefinition": Hk.k.function(Hk.k.definition(Hk.k.variableName)),
        "ClassDeclaration/VariableDefinition": Hk.k.definition(Hk.k.className),
        "NewExpression/VariableName": Hk.k.className,
        PropertyDefinition: Hk.k.definition(Hk.k.propertyName),
        PrivatePropertyDefinition: Hk.k.definition(Hk.k.special(Hk.k.propertyName)),
        UpdateOp: Hk.k.updateOperator,
        "LineComment Hashbang": Hk.k.lineComment,
        BlockComment: Hk.k.blockComment,
        Number: Hk.k.number,
        String: Hk.k.string,
        Escape: Hk.k.escape,
        ArithOp: Hk.k.arithmeticOperator,
        LogicOp: Hk.k.logicOperator,
        BitOp: Hk.k.bitwiseOperator,
        CompareOp: Hk.k.compareOperator,
        RegExp: Hk.k.regexp,
        Equals: Hk.k.definitionOperator,
        Arrow: Hk.k.function(Hk.k.punctuation),
        ": Spread": Hk.k.punctuation,
        "( )": Hk.k.paren,
        "[ ]": Hk.k.squareBracket,
        "{ }": Hk.k.brace,
        "InterpolationStart InterpolationEnd": Hk.k.special(Hk.k.brace),
        ".": Hk.k.derefOperator,
        ", ;": Hk.k.separator,
        "@": Hk.k.meta,
        TypeName: Hk.k.typeName,
        TypeDefinition: Hk.k.definition(Hk.k.typeName),
        "type enum interface implements namespace module declare": Hk.k.definitionKeyword,
        "abstract global Privacy readonly override": Hk.k.modifier,
        "is keyof unique infer asserts": Hk.k.operatorKeyword,
        JSXAttributeValue: Hk.k.attributeValue,
        JSXText: Hk.k.content,
        "JSXStartTag JSXStartCloseTag JSXSelfCloseEndTag JSXEndTag": Hk.k.angleBracket,
        "JSXIdentifier JSXNameSpacedName": Hk.k.tagName,
        "JSXAttribute/JSXIdentifier JSXAttribute/JSXNameSpacedName": Hk.k.attributeName,
        "JSXBuiltin/JSXIdentifier": Hk.k.standard(Hk.k.tagName)
      }),
      Vk = {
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
      sk = {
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
      uk = {
        __proto__: null,
        "<": 193
      },
      Pk = pk.deserialize({
        version: 14,
        states: "$F|Q%TQlOOO%[QlOOO'_QpOOP(lO`OOO*zQ!0MxO'#CiO+RO#tO'#CjO+aO&jO'#CjO+oO#@ItO'#DaO.QQlO'#DgO.bQlO'#DrO%[QlO'#DzO0fQlO'#ESOOQ!0Lf'#E['#E[O1PQ`O'#EXOOQO'#Ep'#EpOOQO'#Il'#IlO1XQ`O'#GsO1dQ`O'#EoO1iQ`O'#EoO3hQ!0MxO'#JrO6[Q!0MxO'#JsO6uQ`O'#F]O6zQ,UO'#FtOOQ!0Lf'#Ff'#FfO7VO7dO'#FfO9XQMhO'#F|O9`Q`O'#F{OOQ!0Lf'#Js'#JsOOQ!0Lb'#Jr'#JrO9eQ`O'#GwOOQ['#K_'#K_O9pQ`O'#IYO9uQ!0LrO'#IZOOQ['#J`'#J`OOQ['#I_'#I_Q`QlOOQ`QlOOO9}Q!L^O'#DvO:UQlO'#EOO:]QlO'#EQO9kQ`O'#GsO:dQMhO'#CoO:rQ`O'#EnO:}Q`O'#EyO;hQMhO'#FeO;xQ`O'#GsOOQO'#K`'#K`O;}Q`O'#K`O<]Q`O'#G{O<]Q`O'#G|O<]Q`O'#HOO9kQ`O'#HRO=SQ`O'#HUO>kQ`O'#CeO>{Q`O'#HcO?TQ`O'#HiO?TQ`O'#HkO`QlO'#HmO?TQ`O'#HoO?TQ`O'#HrO?YQ`O'#HxO?_Q!0LsO'#IOO%[QlO'#IQO?jQ!0LsO'#ISO?uQ!0LsO'#IUO9uQ!0LrO'#IWO@QQ!0MxO'#CiOASQpO'#DlQOQ`OOO%[QlO'#EQOAjQ`O'#ETO:dQMhO'#EnOAuQ`O'#EnOBQQ!bO'#FeOOQ['#Cg'#CgOOQ!0Lb'#Dq'#DqOOQ!0Lb'#Jv'#JvO%[QlO'#JvOOQO'#Jy'#JyOOQO'#Ih'#IhOCQQpO'#EgOOQ!0Lb'#Ef'#EfOOQ!0Lb'#J}'#J}OC|Q!0MSO'#EgODWQpO'#EWOOQO'#Jx'#JxODlQpO'#JyOEyQpO'#EWODWQpO'#EgPFWO&2DjO'#CbPOOO)CD})CD}OOOO'#I`'#I`OFcO#tO,59UOOQ!0Lh,59U,59UOOOO'#Ia'#IaOFqO&jO,59UOGPQ!L^O'#DcOOOO'#Ic'#IcOGWO#@ItO,59{OOQ!0Lf,59{,59{OGfQlO'#IdOGyQ`O'#JtOIxQ!fO'#JtO+}QlO'#JtOJPQ`O,5:ROJgQ`O'#EpOJtQ`O'#KTOKPQ`O'#KSOKPQ`O'#KSOKXQ`O,5;^OK^Q`O'#KROOQ!0Ln,5:^,5:^OKeQlO,5:^OMcQ!0MxO,5:fONSQ`O,5:nONmQ!0LrO'#KQONtQ`O'#KPO9eQ`O'#KPO! YQ`O'#KPO! bQ`O,5;]O! gQ`O'#KPO!#lQ!fO'#JsOOQ!0Lh'#Ci'#CiO%[QlO'#ESO!$[Q!fO,5:sOOQS'#Jz'#JzOOQO-E<j-E<jO9kQ`O,5=_O!$rQ`O,5=_O!$wQlO,5;ZO!&zQMhO'#EkO!(eQ`O,5;ZO!(jQlO'#DyO!(tQpO,5;dO!(|QpO,5;dO%[QlO,5;dOOQ['#FT'#FTOOQ['#FV'#FVO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eOOQ['#FZ'#FZO!)[QlO,5;tOOQ!0Lf,5;y,5;yOOQ!0Lf,5;z,5;zOOQ!0Lf,5;|,5;|O%[QlO'#IpO!+_Q!0LrO,5<iO%[QlO,5;eO!&zQMhO,5;eO!+|QMhO,5;eO!-nQMhO'#E^O%[QlO,5;wOOQ!0Lf,5;{,5;{O!-uQ,UO'#FjO!.rQ,UO'#KXO!.^Q,UO'#KXO!.yQ,UO'#KXOOQO'#KX'#KXO!/_Q,UO,5<SOOOW,5<`,5<`O!/pQlO'#FvOOOW'#Io'#IoO7VO7dO,5<QO!/wQ,UO'#FxOOQ!0Lf,5<Q,5<QO!0hQ$IUO'#CyOOQ!0Lh'#C}'#C}O!0{O#@ItO'#DRO!1iQMjO,5<eO!1pQ`O,5<hO!3YQ(CWO'#GXO!3jQ`O'#GYO!3oQ`O'#GYO!5_Q(CWO'#G^O!6dQpO'#GbOOQO'#Gn'#GnO!,TQMhO'#GmOOQO'#Gp'#GpO!,TQMhO'#GoO!7VQ$IUO'#JlOOQ!0Lh'#Jl'#JlO!7aQ`O'#JkO!7oQ`O'#JjO!7wQ`O'#CuOOQ!0Lh'#C{'#C{O!8YQ`O'#C}OOQ!0Lh'#DV'#DVOOQ!0Lh'#DX'#DXO!8_Q`O,5<eO1SQ`O'#DZO!,TQMhO'#GPO!,TQMhO'#GRO!8gQ`O'#GTO!8lQ`O'#GUO!3oQ`O'#G[O!,TQMhO'#GaO<]Q`O'#JkO!8qQ`O'#EqO!9`Q`O,5<gOOQ!0Lb'#Cr'#CrO!9hQ`O'#ErO!:bQpO'#EsOOQ!0Lb'#KR'#KRO!:iQ!0LrO'#KaO9uQ!0LrO,5=cO`QlO,5>tOOQ['#Jh'#JhOOQ[,5>u,5>uOOQ[-E<]-E<]O!<hQ!0MxO,5:bO!:]QpO,5:`O!?RQ!0MxO,5:jO%[QlO,5:jO!AiQ!0MxO,5:lOOQO,5@z,5@zO!BYQMhO,5=_O!BhQ!0LrO'#JiO9`Q`O'#JiO!ByQ!0LrO,59ZO!CUQpO,59ZO!C^QMhO,59ZO:dQMhO,59ZO!CiQ`O,5;ZO!CqQ`O'#HbO!DVQ`O'#KdO%[QlO,5;}O!:]QpO,5<PO!D_Q`O,5=zO!DdQ`O,5=zO!DiQ`O,5=zO!DwQ`O,5=zO9uQ!0LrO,5=zO<]Q`O,5=jOOQO'#Cy'#CyO!EOQpO,5=gO!EWQMhO,5=hO!EcQ`O,5=jO!EhQ!bO,5=mO!EpQ`O'#K`O?YQ`O'#HWO9kQ`O'#HYO!EuQ`O'#HYO:dQMhO'#H[O!EzQ`O'#H[OOQ[,5=p,5=pO!FPQ`O'#H]O!FbQ`O'#CoO!FgQ`O,59PO!FqQ`O,59PO!HvQlO,59POOQ[,59P,59PO!IWQ!0LrO,59PO%[QlO,59PO!KcQlO'#HeOOQ['#Hf'#HfOOQ['#Hg'#HgO`QlO,5=}O!KyQ`O,5=}O`QlO,5>TO`QlO,5>VO!LOQ`O,5>XO`QlO,5>ZO!LTQ`O,5>^O!LYQlO,5>dOOQ[,5>j,5>jO%[QlO,5>jO9uQ!0LrO,5>lOOQ[,5>n,5>nO#!dQ`O,5>nOOQ[,5>p,5>pO#!dQ`O,5>pOOQ[,5>r,5>rO##QQpO'#D_O%[QlO'#JvO##sQpO'#JvO##}QpO'#DmO#$`QpO'#DmO#&qQlO'#DmO#&xQ`O'#JuO#'QQ`O,5:WO#'VQ`O'#EtO#'eQ`O'#KUO#'mQ`O,5;_O#'rQpO'#DmO#(PQpO'#EVOOQ!0Lf,5:o,5:oO%[QlO,5:oO#(WQ`O,5:oO?YQ`O,5;YO!CUQpO,5;YO!C^QMhO,5;YO:dQMhO,5;YO#(`Q`O,5@bO#(eQ07dO,5:sOOQO-E<f-E<fO#)kQ!0MSO,5;RODWQpO,5:rO#)uQpO,5:rODWQpO,5;RO!ByQ!0LrO,5:rOOQ!0Lb'#Ej'#EjOOQO,5;R,5;RO%[QlO,5;RO#*SQ!0LrO,5;RO#*_Q!0LrO,5;RO!CUQpO,5:rOOQO,5;X,5;XO#*mQ!0LrO,5;RPOOO'#I^'#I^P#+RO&2DjO,58|POOO,58|,58|OOOO-E<^-E<^OOQ!0Lh1G.p1G.pOOOO-E<_-E<_OOOO,59},59}O#+^Q!bO,59}OOOO-E<a-E<aOOQ!0Lf1G/g1G/gO#+cQ!fO,5?OO+}QlO,5?OOOQO,5?U,5?UO#+mQlO'#IdOOQO-E<b-E<bO#+zQ`O,5@`O#,SQ!fO,5@`O#,ZQ`O,5@nOOQ!0Lf1G/m1G/mO%[QlO,5@oO#,cQ`O'#IjOOQO-E<h-E<hO#,ZQ`O,5@nOOQ!0Lb1G0x1G0xOOQ!0Ln1G/x1G/xOOQ!0Ln1G0Y1G0YO%[QlO,5@lO#,wQ!0LrO,5@lO#-YQ!0LrO,5@lO#-aQ`O,5@kO9eQ`O,5@kO#-iQ`O,5@kO#-wQ`O'#ImO#-aQ`O,5@kOOQ!0Lb1G0w1G0wO!(tQpO,5:uO!)PQpO,5:uOOQS,5:w,5:wO#.iQdO,5:wO#.qQMhO1G2yO9kQ`O1G2yOOQ!0Lf1G0u1G0uO#/PQ!0MxO1G0uO#0UQ!0MvO,5;VOOQ!0Lh'#GW'#GWO#0rQ!0MzO'#JlO!$wQlO1G0uO#2}Q!fO'#JwO%[QlO'#JwO#3XQ`O,5:eOOQ!0Lh'#D_'#D_OOQ!0Lf1G1O1G1OO%[QlO1G1OOOQ!0Lf1G1f1G1fO#3^Q`O1G1OO#5rQ!0MxO1G1PO#5yQ!0MxO1G1PO#8aQ!0MxO1G1PO#8hQ!0MxO1G1PO#;OQ!0MxO1G1PO#=fQ!0MxO1G1PO#=mQ!0MxO1G1PO#=tQ!0MxO1G1PO#@[Q!0MxO1G1PO#@cQ!0MxO1G1PO#BpQ?MtO'#CiO#DkQ?MtO1G1`O#DrQ?MtO'#JsO#EVQ!0MxO,5?[OOQ!0Lb-E<n-E<nO#GdQ!0MxO1G1PO#HaQ!0MzO1G1POOQ!0Lf1G1P1G1PO#IdQMjO'#J|O#InQ`O,5:xO#IsQ!0MxO1G1cO#JgQ,UO,5<WO#JoQ,UO,5<XO#JwQ,UO'#FoO#K`Q`O'#FnOOQO'#KY'#KYOOQO'#In'#InO#KeQ,UO1G1nOOQ!0Lf1G1n1G1nOOOW1G1y1G1yO#KvQ?MtO'#JrO#LQQ`O,5<bO!)[QlO,5<bOOOW-E<m-E<mOOQ!0Lf1G1l1G1lO#LVQpO'#KXOOQ!0Lf,5<d,5<dO#L_QpO,5<dO#LdQMhO'#DTOOOO'#Ib'#IbO#LkO#@ItO,59mOOQ!0Lh,59m,59mO%[QlO1G2PO!8lQ`O'#IrO#LvQ`O,5<zOOQ!0Lh,5<w,5<wO!,TQMhO'#IuO#MdQMjO,5=XO!,TQMhO'#IwO#NVQMjO,5=ZO!&zQMhO,5=]OOQO1G2S1G2SO#NaQ!dO'#CrO#NtQ(CWO'#ErO$ |QpO'#GbO$!dQ!dO,5<sO$!kQ`O'#K[O9eQ`O'#K[O$!yQ`O,5<uO$#aQ!dO'#C{O!,TQMhO,5<tO$#kQ`O'#GZO$$PQ`O,5<tO$$UQ!dO'#GWO$$cQ!dO'#K]O$$mQ`O'#K]O!&zQMhO'#K]O$$rQ`O,5<xO$$wQlO'#JvO$%RQpO'#GcO#$`QpO'#GcO$%dQ`O'#GgO!3oQ`O'#GkO$%iQ!0LrO'#ItO$%tQpO,5<|OOQ!0Lp,5<|,5<|O$%{QpO'#GcO$&YQpO'#GdO$&kQpO'#GdO$&pQMjO,5=XO$'QQMjO,5=ZOOQ!0Lh,5=^,5=^O!,TQMhO,5@VO!,TQMhO,5@VO$'bQ`O'#IyO$'vQ`O,5@UO$(OQ`O,59aOOQ!0Lh,59i,59iO$(TQ`O,5@VO$)TQ$IYO,59uOOQ!0Lh'#Jp'#JpO$)vQMjO,5<kO$*iQMjO,5<mO@zQ`O,5<oOOQ!0Lh,5<p,5<pO$*sQ`O,5<vO$*xQMjO,5<{O$+YQ`O'#KPO!$wQlO1G2RO$+_Q`O1G2RO9eQ`O'#KSO9eQ`O'#EtO%[QlO'#EtO9eQ`O'#I{O$+dQ!0LrO,5@{OOQ[1G2}1G2}OOQ[1G4`1G4`OOQ!0Lf1G/|1G/|OOQ!0Lf1G/z1G/zO$-fQ!0MxO1G0UOOQ[1G2y1G2yO!&zQMhO1G2yO%[QlO1G2yO#.tQ`O1G2yO$/jQMhO'#EkOOQ!0Lb,5@T,5@TO$/wQ!0LrO,5@TOOQ[1G.u1G.uO!ByQ!0LrO1G.uO!CUQpO1G.uO!C^QMhO1G.uO$0YQ`O1G0uO$0_Q`O'#CiO$0jQ`O'#KeO$0rQ`O,5=|O$0wQ`O'#KeO$0|Q`O'#KeO$1[Q`O'#JRO$1jQ`O,5AOO$1rQ!fO1G1iOOQ!0Lf1G1k1G1kO9kQ`O1G3fO@zQ`O1G3fO$1yQ`O1G3fO$2OQ`O1G3fO!DiQ`O1G3fO9uQ!0LrO1G3fOOQ[1G3f1G3fO!EcQ`O1G3UO!&zQMhO1G3RO$2TQ`O1G3ROOQ[1G3S1G3SO!&zQMhO1G3SO$2YQ`O1G3SO$2bQpO'#HQOOQ[1G3U1G3UO!6_QpO'#I}O!EhQ!bO1G3XOOQ[1G3X1G3XOOQ[,5=r,5=rO$2jQMhO,5=tO9kQ`O,5=tO$%dQ`O,5=vO9`Q`O,5=vO!CUQpO,5=vO!C^QMhO,5=vO:dQMhO,5=vO$2xQ`O'#KcO$3TQ`O,5=wOOQ[1G.k1G.kO$3YQ!0LrO1G.kO@zQ`O1G.kO$3eQ`O1G.kO9uQ!0LrO1G.kO$5mQ!fO,5AQO$5zQ`O,5AQO9eQ`O,5AQO$6VQlO,5>PO$6^Q`O,5>POOQ[1G3i1G3iO`QlO1G3iOOQ[1G3o1G3oOOQ[1G3q1G3qO?TQ`O1G3sO$6cQlO1G3uO$:gQlO'#HtOOQ[1G3x1G3xO$:tQ`O'#HzO?YQ`O'#H|OOQ[1G4O1G4OO$:|QlO1G4OO9uQ!0LrO1G4UOOQ[1G4W1G4WOOQ!0Lb'#G_'#G_O9uQ!0LrO1G4YO9uQ!0LrO1G4[O$?TQ`O,5@bO!)[QlO,5;`O9eQ`O,5;`O?YQ`O,5:XO!)[QlO,5:XO!CUQpO,5:XO$?YQ?MtO,5:XOOQO,5;`,5;`O$?dQpO'#IeO$?zQ`O,5@aOOQ!0Lf1G/r1G/rO$@SQpO'#IkO$@^Q`O,5@pOOQ!0Lb1G0y1G0yO#$`QpO,5:XOOQO'#Ig'#IgO$@fQpO,5:qOOQ!0Ln,5:q,5:qO#(ZQ`O1G0ZOOQ!0Lf1G0Z1G0ZO%[QlO1G0ZOOQ!0Lf1G0t1G0tO?YQ`O1G0tO!CUQpO1G0tO!C^QMhO1G0tOOQ!0Lb1G5|1G5|O!ByQ!0LrO1G0^OOQO1G0m1G0mO%[QlO1G0mO$@mQ!0LrO1G0mO$@xQ!0LrO1G0mO!CUQpO1G0^ODWQpO1G0^O$AWQ!0LrO1G0mOOQO1G0^1G0^O$AlQ!0MxO1G0mPOOO-E<[-E<[POOO1G.h1G.hOOOO1G/i1G/iO$AvQ!bO,5<iO$BOQ!fO1G4jOOQO1G4p1G4pO%[QlO,5?OO$BYQ`O1G5zO$BbQ`O1G6YO$BjQ!fO1G6ZO9eQ`O,5?UO$BtQ!0MxO1G6WO%[QlO1G6WO$CUQ!0LrO1G6WO$CgQ`O1G6VO$CgQ`O1G6VO9eQ`O1G6VO$CoQ`O,5?XO9eQ`O,5?XOOQO,5?X,5?XO$DTQ`O,5?XO$+YQ`O,5?XOOQO-E<k-E<kOOQS1G0a1G0aOOQS1G0c1G0cO#.lQ`O1G0cOOQ[7+(e7+(eO!&zQMhO7+(eO%[QlO7+(eO$DcQ`O7+(eO$DnQMhO7+(eO$D|Q!0MzO,5=XO$GXQ!0MzO,5=ZO$IdQ!0MzO,5=XO$KuQ!0MzO,5=ZO$NWQ!0MzO,59uO%!]Q!0MzO,5<kO%$hQ!0MzO,5<mO%&sQ!0MzO,5<{OOQ!0Lf7+&a7+&aO%)UQ!0MxO7+&aO%)xQlO'#IfO%*VQ`O,5@cO%*_Q!fO,5@cOOQ!0Lf1G0P1G0PO%*iQ`O7+&jOOQ!0Lf7+&j7+&jO%*nQ?MtO,5:fO%[QlO7+&zO%*xQ?MtO,5:bO%+VQ?MtO,5:jO%+aQ?MtO,5:lO%+kQMhO'#IiO%+uQ`O,5@hOOQ!0Lh1G0d1G0dOOQO1G1r1G1rOOQO1G1s1G1sO%+}Q!jO,5<ZO!)[QlO,5<YOOQO-E<l-E<lOOQ!0Lf7+'Y7+'YOOOW7+'e7+'eOOOW1G1|1G1|O%,YQ`O1G1|OOQ!0Lf1G2O1G2OOOOO,59o,59oO%,_Q!dO,59oOOOO-E<`-E<`OOQ!0Lh1G/X1G/XO%,fQ!0MxO7+'kOOQ!0Lh,5?^,5?^O%-YQMhO1G2fP%-aQ`O'#IrPOQ!0Lh-E<p-E<pO%-}QMjO,5?aOOQ!0Lh-E<s-E<sO%.pQMjO,5?cOOQ!0Lh-E<u-E<uO%.zQ!dO1G2wO%/RQ!dO'#CrO%/iQMhO'#KSO$$wQlO'#JvOOQ!0Lh1G2_1G2_O%/sQ`O'#IqO%0[Q`O,5@vO%0[Q`O,5@vO%0dQ`O,5@vO%0oQ`O,5@vOOQO1G2a1G2aO%0}QMjO1G2`O$+YQ`O'#K[O!,TQMhO1G2`O%1_Q(CWO'#IsO%1lQ`O,5@wO!&zQMhO,5@wO%1tQ!dO,5@wOOQ!0Lh1G2d1G2dO%4UQ!fO'#CiO%4`Q`O,5=POOQ!0Lb,5<},5<}O%4hQpO,5<}OOQ!0Lb,5=O,5=OOCwQ`O,5<}O%4sQpO,5<}OOQ!0Lb,5=R,5=RO$+YQ`O,5=VOOQO,5?`,5?`OOQO-E<r-E<rOOQ!0Lp1G2h1G2hO#$`QpO,5<}O$$wQlO,5=PO%5RQ`O,5=OO%5^QpO,5=OO!,TQMhO'#IuO%6WQMjO1G2sO!,TQMhO'#IwO%6yQMjO1G2uO%7TQMjO1G5qO%7_QMjO1G5qOOQO,5?e,5?eOOQO-E<w-E<wOOQO1G.{1G.{O!,TQMhO1G5qO!,TQMhO1G5qO!:]QpO,59wO%[QlO,59wOOQ!0Lh,5<j,5<jO%7lQ`O1G2ZO!,TQMhO1G2bO%7qQ!0MxO7+'mOOQ!0Lf7+'m7+'mO!$wQlO7+'mO%8eQ`O,5;`OOQ!0Lb,5?g,5?gOOQ!0Lb-E<y-E<yO%8jQ!dO'#K^O#(ZQ`O7+(eO4UQ!fO7+(eO$DfQ`O7+(eO%8tQ!0MvO'#CiO%9XQ!0MvO,5=SO%9lQ`O,5=SO%9tQ`O,5=SOOQ!0Lb1G5o1G5oOOQ[7+$a7+$aO!ByQ!0LrO7+$aO!CUQpO7+$aO!$wQlO7+&aO%9yQ`O'#JQO%:bQ`O,5APOOQO1G3h1G3hO9kQ`O,5APO%:bQ`O,5APO%:jQ`O,5APOOQO,5?m,5?mOOQO-E=P-E=POOQ!0Lf7+'T7+'TO%:oQ`O7+)QO9uQ!0LrO7+)QO9kQ`O7+)QO@zQ`O7+)QO%:tQ`O7+)QOOQ[7+)Q7+)QOOQ[7+(p7+(pO%:yQ!0MvO7+(mO!&zQMhO7+(mO!E^Q`O7+(nOOQ[7+(n7+(nO!&zQMhO7+(nO%;TQ`O'#KbO%;`Q`O,5=lOOQO,5?i,5?iOOQO-E<{-E<{OOQ[7+(s7+(sO%<rQpO'#HZOOQ[1G3`1G3`O!&zQMhO1G3`O%[QlO1G3`O%<yQ`O1G3`O%=UQMhO1G3`O9uQ!0LrO1G3bO$%dQ`O1G3bO9`Q`O1G3bO!CUQpO1G3bO!C^QMhO1G3bO%=dQ`O'#JPO%=xQ`O,5@}O%>QQpO,5@}OOQ!0Lb1G3c1G3cOOQ[7+$V7+$VO@zQ`O7+$VO9uQ!0LrO7+$VO%>]Q`O7+$VO%[QlO1G6lO%[QlO1G6mO%>bQ!0LrO1G6lO%>lQlO1G3kO%>sQ`O1G3kO%>xQlO1G3kOOQ[7+)T7+)TO9uQ!0LrO7+)_O`QlO7+)aOOQ['#Kh'#KhOOQ['#JS'#JSO%?PQlO,5>`OOQ[,5>`,5>`O%[QlO'#HuO%?^Q`O'#HwOOQ[,5>f,5>fO9eQ`O,5>fOOQ[,5>h,5>hOOQ[7+)j7+)jOOQ[7+)p7+)pOOQ[7+)t7+)tOOQ[7+)v7+)vO%?cQpO1G5|O%?}Q?MtO1G0zO%@XQ`O1G0zOOQO1G/s1G/sO%@dQ?MtO1G/sO?YQ`O1G/sO!)[QlO'#DmOOQO,5?P,5?POOQO-E<c-E<cOOQO,5?V,5?VOOQO-E<i-E<iO!CUQpO1G/sOOQO-E<e-E<eOOQ!0Ln1G0]1G0]OOQ!0Lf7+%u7+%uO#(ZQ`O7+%uOOQ!0Lf7+&`7+&`O?YQ`O7+&`O!CUQpO7+&`OOQO7+%x7+%xO$AlQ!0MxO7+&XOOQO7+&X7+&XO%[QlO7+&XO%@nQ!0LrO7+&XO!ByQ!0LrO7+%xO!CUQpO7+%xO%@yQ!0LrO7+&XO%AXQ!0MxO7++rO%[QlO7++rO%AiQ`O7++qO%AiQ`O7++qOOQO1G4s1G4sO9eQ`O1G4sO%AqQ`O1G4sOOQS7+%}7+%}O#(ZQ`O<<LPO4UQ!fO<<LPO%BPQ`O<<LPOOQ[<<LP<<LPO!&zQMhO<<LPO%[QlO<<LPO%BXQ`O<<LPO%BdQ!0MzO,5?aO%DoQ!0MzO,5?cO%FzQ!0MzO1G2`O%I]Q!0MzO1G2sO%KhQ!0MzO1G2uO%MsQ!fO,5?QO%[QlO,5?QOOQO-E<d-E<dO%M}Q`O1G5}OOQ!0Lf<<JU<<JUO%NVQ?MtO1G0uO&!^Q?MtO1G1PO&!eQ?MtO1G1PO&$fQ?MtO1G1PO&$mQ?MtO1G1PO&&nQ?MtO1G1PO&(oQ?MtO1G1PO&(vQ?MtO1G1PO&(}Q?MtO1G1PO&+OQ?MtO1G1PO&+VQ?MtO1G1PO&+^Q!0MxO<<JfO&-UQ?MtO1G1PO&.RQ?MvO1G1PO&/UQ?MvO'#JlO&1[Q?MtO1G1cO&1iQ?MtO1G0UO&1sQMjO,5?TOOQO-E<g-E<gO!)[QlO'#FqOOQO'#KZ'#KZOOQO1G1u1G1uO&1}Q`O1G1tO&2SQ?MtO,5?[OOOW7+'h7+'hOOOO1G/Z1G/ZO&2^Q!dO1G4xOOQ!0Lh7+(Q7+(QP!&zQMhO,5?^O!,TQMhO7+(cO&2eQ`O,5?]O9eQ`O,5?]O$+YQ`O,5?]OOQO-E<o-E<oO&2sQ`O1G6bO&2sQ`O1G6bO&2{Q`O1G6bO&3WQMjO7+'zO&3hQ!dO,5?_O&3rQ`O,5?_O!&zQMhO,5?_OOQO-E<q-E<qO&3wQ!dO1G6cO&4RQ`O1G6cO&4ZQ`O1G2kO!&zQMhO1G2kOOQ!0Lb1G2i1G2iOOQ!0Lb1G2j1G2jO%4hQpO1G2iO!CUQpO1G2iOCwQ`O1G2iOOQ!0Lb1G2q1G2qO&4`QpO1G2iO&4nQ`O1G2kO$+YQ`O1G2jOCwQ`O1G2jO$$wQlO1G2kO&4vQ`O1G2jO&5jQMjO,5?aOOQ!0Lh-E<t-E<tO&6]QMjO,5?cOOQ!0Lh-E<v-E<vO!,TQMhO7++]O&6gQMjO7++]O&6qQMjO7++]OOQ!0Lh1G/c1G/cO&7OQ`O1G/cOOQ!0Lh7+'u7+'uO&7TQMjO7+'|O&7eQ!0MxO<<KXOOQ!0Lf<<KX<<KXO&8XQ`O1G0zO!&zQMhO'#IzO&8^Q`O,5@xO&:`Q!fO<<LPO!&zQMhO1G2nO&:gQ!0LrO1G2nOOQ[<<G{<<G{O!ByQ!0LrO<<G{O&:xQ!0MxO<<I{OOQ!0Lf<<I{<<I{OOQO,5?l,5?lO&;lQ`O,5?lO&;qQ`O,5?lOOQO-E=O-E=OO&<PQ`O1G6kO&<PQ`O1G6kO9kQ`O1G6kO@zQ`O<<LlOOQ[<<Ll<<LlO&<XQ`O<<LlO9uQ!0LrO<<LlO9kQ`O<<LlOOQ[<<LX<<LXO%:yQ!0MvO<<LXOOQ[<<LY<<LYO!E^Q`O<<LYO&<^QpO'#I|O&<iQ`O,5@|O!)[QlO,5@|OOQ[1G3W1G3WOOQO'#JO'#JOO9uQ!0LrO'#JOO&<qQpO,5=uOOQ[,5=u,5=uO&<xQpO'#EgO&=PQpO'#GeO&=UQ`O7+(zO&=ZQ`O7+(zOOQ[7+(z7+(zO!&zQMhO7+(zO%[QlO7+(zO&=cQ`O7+(zOOQ[7+(|7+(|O9uQ!0LrO7+(|O$%dQ`O7+(|O9`Q`O7+(|O!CUQpO7+(|O&=nQ`O,5?kOOQO-E<}-E<}OOQO'#H^'#H^O&=yQ`O1G6iO9uQ!0LrO<<GqOOQ[<<Gq<<GqO@zQ`O<<GqO&>RQ`O7+,WO&>WQ`O7+,XO%[QlO7+,WO%[QlO7+,XOOQ[7+)V7+)VO&>]Q`O7+)VO&>bQlO7+)VO&>iQ`O7+)VOOQ[<<Ly<<LyOOQ[<<L{<<L{OOQ[-E=Q-E=QOOQ[1G3z1G3zO&>nQ`O,5>aOOQ[,5>c,5>cO&>sQ`O1G4QO9eQ`O7+&fO!)[QlO7+&fOOQO7+%_7+%_O&>xQ?MtO1G6ZO?YQ`O7+%_OOQ!0Lf<<Ia<<IaOOQ!0Lf<<Iz<<IzO?YQ`O<<IzOOQO<<Is<<IsO$AlQ!0MxO<<IsO%[QlO<<IsOOQO<<Id<<IdO!ByQ!0LrO<<IdO&?SQ!0LrO<<IsO&?_Q!0MxO<= ^O&?oQ`O<= ]OOQO7+*_7+*_O9eQ`O7+*_OOQ[ANAkANAkO&?wQ!fOANAkO!&zQMhOANAkO#(ZQ`OANAkO4UQ!fOANAkO&@OQ`OANAkO%[QlOANAkO&@WQ!0MzO7+'zO&BiQ!0MzO,5?aO&DtQ!0MzO,5?cO&GPQ!0MzO7+'|O&IbQ!fO1G4lO&IlQ?MtO7+&aO&KpQ?MvO,5=XO&MwQ?MvO,5=ZO&NXQ?MvO,5=XO&NiQ?MvO,5=ZO&NyQ?MvO,59uO'#PQ?MvO,5<kO'%SQ?MvO,5<mO''hQ?MvO,5<{O')^Q?MtO7+'kO')kQ?MtO7+'mO')xQ`O,5<]OOQO7+'`7+'`OOQ!0Lh7+*d7+*dO')}QMjO<<K}OOQO1G4w1G4wO'*UQ`O1G4wO'*aQ`O1G4wO'*oQ`O7++|O'*oQ`O7++|O!&zQMhO1G4yO'*wQ!dO1G4yO'+RQ`O7++}O'+ZQ`O7+(VO'+fQ!dO7+(VOOQ!0Lb7+(T7+(TOOQ!0Lb7+(U7+(UO!CUQpO7+(TOCwQ`O7+(TO'+pQ`O7+(VO!&zQMhO7+(VO$+YQ`O7+(UO'+uQ`O7+(VOCwQ`O7+(UO'+}QMjO<<NwO!,TQMhO<<NwOOQ!0Lh7+$}7+$}O',XQ!dO,5?fOOQO-E<x-E<xO',cQ!0MvO7+(YO!&zQMhO7+(YOOQ[AN=gAN=gO9kQ`O1G5WOOQO1G5W1G5WO',sQ`O1G5WO',xQ`O7+,VO',xQ`O7+,VO9uQ!0LrOANBWO@zQ`OANBWOOQ[ANBWANBWO'-QQ`OANBWOOQ[ANAsANAsOOQ[ANAtANAtO'-VQ`O,5?hOOQO-E<z-E<zO'-bQ?MtO1G6hOOQO,5?j,5?jOOQO-E<|-E<|OOQ[1G3a1G3aO'-lQ`O,5=POOQ[<<Lf<<LfO!&zQMhO<<LfO&=UQ`O<<LfO'-qQ`O<<LfO%[QlO<<LfOOQ[<<Lh<<LhO9uQ!0LrO<<LhO$%dQ`O<<LhO9`Q`O<<LhO'-yQpO1G5VO'.UQ`O7+,TOOQ[AN=]AN=]O9uQ!0LrOAN=]OOQ[<= r<= rOOQ[<= s<= sO'.^Q`O<= rO'.cQ`O<= sOOQ[<<Lq<<LqO'.hQ`O<<LqO'.mQlO<<LqOOQ[1G3{1G3{O?YQ`O7+)lO'.tQ`O<<JQO'/PQ?MtO<<JQOOQO<<Hy<<HyOOQ!0LfAN?fAN?fOOQOAN?_AN?_O$AlQ!0MxOAN?_OOQOAN?OAN?OO%[QlOAN?_OOQO<<My<<MyOOQ[G27VG27VO!&zQMhOG27VO#(ZQ`OG27VO'/ZQ!fOG27VO4UQ!fOG27VO'/bQ`OG27VO'/jQ?MtO<<JfO'/wQ?MvO1G2`O'1mQ?MvO,5?aO'3pQ?MvO,5?cO'5sQ?MvO1G2sO'7vQ?MvO1G2uO'9yQ?MtO<<KXO':WQ?MtO<<I{OOQO1G1w1G1wO!,TQMhOANAiOOQO7+*c7+*cO':eQ`O7+*cO':pQ`O<= hO':xQ!dO7+*eOOQ!0Lb<<Kq<<KqO$+YQ`O<<KqOCwQ`O<<KqO';SQ`O<<KqO!&zQMhO<<KqOOQ!0Lb<<Ko<<KoO!CUQpO<<KoO';_Q!dO<<KqOOQ!0Lb<<Kp<<KpO';iQ`O<<KqO!&zQMhO<<KqO$+YQ`O<<KpO';nQMjOANDcO';xQ!0MvO<<KtOOQO7+*r7+*rO9kQ`O7+*rO'<YQ`O<= qOOQ[G27rG27rO9uQ!0LrOG27rO@zQ`OG27rO!)[QlO1G5SO'<bQ`O7+,SO'<jQ`O1G2kO&=UQ`OANBQOOQ[ANBQANBQO!&zQMhOANBQO'<oQ`OANBQOOQ[ANBSANBSO9uQ!0LrOANBSO$%dQ`OANBSOOQO'#H_'#H_OOQO7+*q7+*qOOQ[G22wG22wOOQ[ANE^ANE^OOQ[ANE_ANE_OOQ[ANB]ANB]O'<wQ`OANB]OOQ[<<MW<<MWO!)[QlOAN?lOOQOG24yG24yO$AlQ!0MxOG24yO#(ZQ`OLD,qOOQ[LD,qLD,qO!&zQMhOLD,qO'<|Q!fOLD,qO'=TQ?MvO7+'zO'>yQ?MvO,5?aO'@|Q?MvO,5?cO'CPQ?MvO7+'|O'DuQMjOG27TOOQO<<M}<<M}OOQ!0LbANA]ANA]O$+YQ`OANA]OCwQ`OANA]O'EVQ!dOANA]OOQ!0LbANAZANAZO'E^Q`OANA]O!&zQMhOANA]O'EiQ!dOANA]OOQ!0LbANA[ANA[OOQO<<N^<<N^OOQ[LD-^LD-^O9uQ!0LrOLD-^O'EsQ?MtO7+*nOOQO'#Gf'#GfOOQ[G27lG27lO&=UQ`OG27lO!&zQMhOG27lOOQ[G27nG27nO9uQ!0LrOG27nOOQ[G27wG27wO'E}Q?MtOG25WOOQOLD*eLD*eOOQ[!$(!]!$(!]O#(ZQ`O!$(!]O!&zQMhO!$(!]O'FXQ!0MzOG27TOOQ!0LbG26wG26wO$+YQ`OG26wO'HjQ`OG26wOCwQ`OG26wO'HuQ!dOG26wO!&zQMhOG26wOOQ[!$(!x!$(!xOOQ[LD-WLD-WO&=UQ`OLD-WOOQ[LD-YLD-YOOQ[!)9Ew!)9EwO#(ZQ`O!)9EwOOQ!0LbLD,cLD,cO$+YQ`OLD,cOCwQ`OLD,cO'H|Q`OLD,cO'IXQ!dOLD,cOOQ[!$(!r!$(!rOOQ[!.K;c!.K;cO'I`Q?MvOG27TOOQ!0Lb!$( }!$( }O$+YQ`O!$( }OCwQ`O!$( }O'KUQ`O!$( }OOQ!0Lb!)9Ei!)9EiO$+YQ`O!)9EiOCwQ`O!)9EiOOQ!0Lb!.K;T!.K;TO$+YQ`O!.K;TOOQ!0Lb!4/0o!4/0oO!)[QlO'#DzO1PQ`O'#EXO'KaQ!fO'#JrO'KhQ!L^O'#DvO'KoQlO'#EOO'KvQ!fO'#CiO'N^Q!fO'#CiO!)[QlO'#EQO'NnQlO,5;ZO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO'#IpO(!qQ`O,5<iO!)[QlO,5;eO(!yQMhO,5;eO($dQMhO,5;eO!)[QlO,5;wO!&zQMhO'#GmO(!yQMhO'#GmO!&zQMhO'#GoO(!yQMhO'#GoO1SQ`O'#DZO1SQ`O'#DZO!&zQMhO'#GPO(!yQMhO'#GPO!&zQMhO'#GRO(!yQMhO'#GRO!&zQMhO'#GaO(!yQMhO'#GaO!)[QlO,5:jO($kQpO'#D_O($uQpO'#JvO!)[QlO,5@oO'NnQlO1G0uO(%PQ?MtO'#CiO!)[QlO1G2PO!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO(%ZQ!dO'#CrO!&zQMhO,5<tO(!yQMhO,5<tO'NnQlO1G2RO!)[QlO7+&zO!&zQMhO1G2`O(!yQMhO1G2`O!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO!&zQMhO1G2bO(!yQMhO1G2bO'NnQlO7+'mO'NnQlO7+&aO!&zQMhOANAiO(!yQMhOANAiO(%nQ`O'#EoO(%sQ`O'#EoO(%{Q`O'#F]O(&QQ`O'#EyO(&VQ`O'#KTO(&bQ`O'#KRO(&mQ`O,5;ZO(&rQMjO,5<eO(&yQ`O'#GYO('OQ`O'#GYO('TQ`O,5<eO(']Q`O,5<gO('eQ`O,5;ZO('mQ?MtO1G1`O('tQ`O,5<tO('yQ`O,5<tO((OQ`O,5<vO((TQ`O,5<vO((YQ`O1G2RO((_Q`O1G0uO((dQMjO<<K}O((kQMjO<<K}O((rQMhO'#F|O9`Q`O'#F{OAuQ`O'#EnO!)[QlO,5;tO!3oQ`O'#GYO!3oQ`O'#GYO!3oQ`O'#G[O!3oQ`O'#G[O!,TQMhO7+(cO!,TQMhO7+(cO%.zQ!dO1G2wO%.zQ!dO1G2wO!&zQMhO,5=]O!&zQMhO,5=]",
        stateData: "()x~O'|OS'}OSTOS(ORQ~OPYOQYOSfOY!VOaqOdzOeyOl!POpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!uwO!xxO!|]O$W|O$niO%h}O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO&W!WO&^!XO&`!YO&b!ZO&d![O&g!]O&m!^O&s!_O&u!`O&w!aO&y!bO&{!cO(TSO(VTO(YUO(aVO(o[O~OWtO~P`OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa!wOs!nO!S!oO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!xO#W!pO#X!pO#[!zO#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O(O!{O~OP]XR]X[]Xa]Xj]Xr]X!Q]X!S]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X'z]X(a]X(r]X(y]X(z]X~O!g%RX~P(qO_!}O(V#PO(W!}O(X#PO~O_#QO(X#PO(Y#PO(Z#QO~Ox#SO!U#TO(b#TO(c#VO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T<ZO(VTO(YUO(aVO(o[O~O![#ZO!]#WO!Y(hP!Y(vP~P+}O!^#cO~P`OPYOQYOSfOd!jOe!iOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(VTO(YUO(aVO(o[O~Op#mO![#iO!|]O#i#lO#j#iO(T<[O!k(sP~P.iO!l#oO(T#nO~O!x#sO!|]O%h#tO~O#k#uO~O!g#vO#k#uO~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!]$_O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa(fX'z(fX'w(fX!k(fX!Y(fX!_(fX%i(fX!g(fX~P1qO#S$dO#`$eO$Q$eOP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX!_(gX%i(gX~Oa(gX'z(gX'w(gX!Y(gX!k(gXv(gX!g(gX~P4UO#`$eO~O$]$hO$_$gO$f$mO~OSfO!_$nO$i$oO$k$qO~Oh%VOj%dOk%dOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T$sO(VTO(YUO(a$uO(y$}O(z%POg(^P~Ol%[O~P7eO!l%eO~O!S%hO!_%iO(T%gO~O!g%mO~Oa%nO'z%nO~O!Q%rO~P%[O(U!lO~P%[O%n%vO~P%[Oh%VO!l%eO(T%gO(U!lO~Oe%}O!l%eO(T%gO~Oj$RO~O!_&PO(T%gO(U!lO(VTO(YUO`)WP~O!Q&SO!l&RO%j&VO&T&WO~P;SO!x#sO~O%s&YO!S)SX!_)SX(T)SX~O(T&ZO~Ol!PO!u&`O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO~Od&eOe&dO!x&bO%h&cO%{&aO~P<bOd&hOeyOl!PO!_&gO!u&`O!xxO!|]O%h}O%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO~Ob&kO#`&nO%j&iO(U!lO~P=gO!l&oO!u&sO~O!l#oO~O!_XO~Oa%nO'x&{O'z%nO~Oa%nO'x'OO'z%nO~Oa%nO'x'QO'z%nO~O'w]X!Y]Xv]X!k]X&[]X!_]X%i]X!g]X~P(qO!b'_O!c'WO!d'WO(U!lO(VTO(YUO~Os'UO!S'TO!['XO(e'SO!^(iP!^(xP~P@nOn'bO!_'`O(T%gO~Oe'gO!l%eO(T%gO~O!Q&SO!l&RO~Os!nO!S!oO!|<VO#T!pO#U!pO#W!pO#X!pO(U!lO(VTO(YUO(e!mO(o!sO~O!b'mO!c'lO!d'lO#V!pO#['nO#]'nO~PBYOa%nOh%VO!g#vO!l%eO'z%nO(r'pO~O!p'tO#`'rO~PChOs!nO!S!oO(VTO(YUO(e!mO(o!sO~O!_XOs(mX!S(mX!b(mX!c(mX!d(mX!|(mX#T(mX#U(mX#V(mX#W(mX#X(mX#[(mX#](mX(U(mX(V(mX(Y(mX(e(mX(o(mX~O!c'lO!d'lO(U!lO~PDWO(P'xO(Q'xO(R'zO~O_!}O(V'|O(W!}O(X'|O~O_#QO(X'|O(Y'|O(Z#QO~Ov(OO~P%[Ox#SO!U#TO(b#TO(c(RO~O![(TO!Y'WX!Y'^X!]'WX!]'^X~P+}O!](VO!Y(hX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!](VO!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~O!Y(hX~PHRO!Y([O~O!Y(uX!](uX!g(uX!k(uX(r(uX~O#`(uX#k#dX!^(uX~PJUO#`(]O!Y(wX!](wX~O!](^O!Y(vX~O!Y(aO~O#`$eO~PJUO!^(bO~P`OR#zO!Q#yO!S#{O!l#xO(aVOP!na[!naj!nar!na!]!na!p!na#R!na#n!na#o!na#p!na#q!na#r!na#s!na#t!na#u!na#v!na#x!na#z!na#{!na(r!na(y!na(z!na~Oa!na'z!na'w!na!Y!na!k!nav!na!_!na%i!na!g!na~PKlO!k(cO~O!g#vO#`(dO(r'pO!](tXa(tX'z(tX~O!k(tX~PNXO!S%hO!_%iO!|]O#i(iO#j(hO(T%gO~O!](jO!k(sX~O!k(lO~O!S%hO!_%iO#j(hO(T%gO~OP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~O!g#vO!k(gX~P! uOR(nO!Q(mO!l#xO#S$dO!|!{a!S!{a~O!x!{a%h!{a!_!{a#i!{a#j!{a(T!{a~P!#vO!x(rO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~O#k(xO~O![(zO!k(kP~P%[O(e(|O(o[O~O!S)OO!l#xO(e(|O(o[O~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]$_Oa$qa'z$qa'w$qa!k$qa!Y$qa!_$qa%i$qa!g$qa~Ol)dO~P!&zOh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Og(pP~P!,TO!Q)iO!g)hO!_$^X$Z$^X$]$^X$_$^X$f$^X~O!g)hO!_({X$Z({X$]({X$_({X$f({X~O!Q)iO~P!.^O!Q)iO!_({X$Z({X$]({X$_({X$f({X~O!_)kO$Z)oO$])jO$_)jO$f)pO~O![)sO~P!)[O$]$hO$_$gO$f)wO~On$zX!Q$zX#S$zX'y$zX(y$zX(z$zX~OgmXg$zXnmX!]mX#`mX~P!0SOx)yO(b)zO(c)|O~On*VO!Q*OO'y*PO(y$}O(z%PO~Og)}O~P!1WOg*WO~Oh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S*YO!_*ZO!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op*`O![*^O(T*XO!k)OP~P!1uO#k*aO~O!l*bO~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T*dO(VTO(YUO(a$uO(y$}O(z%PO~O![*gO!Y)PP~P!3tOr*sOs!nO!S*iO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO(e!mO~O!^*pO~P!5iO#S$dOn(`X!Q(`X'y(`X(y(`X(z(`X!](`X#`(`X~Og(`X$O(`X~P!6kOn*xO#`*wOg(_X!](_X~O!]*yOg(^X~Oj%dOk%dOl%dO(T&ZOg(^P~Os*|O~Og)}O(T&ZO~O!l+SO~O(T(vO~Op+WO!S%hO![#iO!_%iO!|]O#i#lO#j#iO(T%gO!k(sP~O!g#vO#k+XO~O!S%hO![+ZO!](^O!_%iO(T%gO!Y(vP~Os'[O!S+]O![+[O(VTO(YUO(e(|O~O!^(xP~P!9|O!]+^Oa)TX'z)TX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa!ja!]!ja'z!ja'w!ja!Y!ja!k!jav!ja!_!ja%i!ja!g!ja~P!:tOR#zO!Q#yO!S#{O!l#xO(aVOP!ra[!raj!rar!ra!]!ra!p!ra#R!ra#n!ra#o!ra#p!ra#q!ra#r!ra#s!ra#t!ra#u!ra#v!ra#x!ra#z!ra#{!ra(r!ra(y!ra(z!ra~Oa!ra'z!ra'w!ra!Y!ra!k!rav!ra!_!ra%i!ra!g!ra~P!=[OR#zO!Q#yO!S#{O!l#xO(aVOP!ta[!taj!tar!ta!]!ta!p!ta#R!ta#n!ta#o!ta#p!ta#q!ta#r!ta#s!ta#t!ta#u!ta#v!ta#x!ta#z!ta#{!ta(r!ta(y!ta(z!ta~Oa!ta'z!ta'w!ta!Y!ta!k!tav!ta!_!ta%i!ta!g!ta~P!?rOh%VOn+gO!_'`O%i+fO~O!g+iOa(]X!_(]X'z(]X!](]X~Oa%nO!_XO'z%nO~Oh%VO!l%eO~Oh%VO!l%eO(T%gO~O!g#vO#k(xO~Ob+tO%j+uO(T+qO(VTO(YUO!^)XP~O!]+vO`)WX~O[+zO~O`+{O~O!_&PO(T%gO(U!lO`)WP~O%j,OO~P;SOh%VO#`,SO~Oh%VOn,VO!_$|O~O!_,XO~O!Q,ZO!_XO~O%n%vO~O!x,`O~Oe,eO~Ob,fO(T#nO(VTO(YUO!^)VP~Oe%}O~O%j!QO(T&ZO~P=gO[,kO`,jO~OPYOQYOSfOdzOeyOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!iuO!lZO!oYO!pYO!qYO!svO!xxO!|]O$niO%h}O(VTO(YUO(aVO(o[O~O!_!eO!u!gO$W!kO(T!dO~P!FyO`,jOa%nO'z%nO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa,pOl!OO!uwO%l!OO%m!OO%n!OO~P!IcO!l&oO~O&^,vO~O!_,xO~O&o,zO&q,{OP&laQ&laS&laY&laa&lad&lae&lal&lap&lar&las&lat&laz&la|&la!O&la!S&la!W&la!X&la!_&la!i&la!l&la!o&la!p&la!q&la!s&la!u&la!x&la!|&la$W&la$n&la%h&la%j&la%l&la%m&la%n&la%q&la%s&la%v&la%w&la%y&la&W&la&^&la&`&la&b&la&d&la&g&la&m&la&s&la&u&la&w&la&y&la&{&la'w&la(T&la(V&la(Y&la(a&la(o&la!^&la&e&lab&la&j&la~O(T-QO~Oh!eX!]!RX!^!RX!g!RX!g!eX!l!eX#`!RX~O!]!eX!^!eX~P#!iO!g-VO#`-UOh(jX!]#hX!^#hX!g(jX!l(jX~O!](jX!^(jX~P##[Oh%VO!g-XO!l%eO!]!aX!^!aX~Os!nO!S!oO(VTO(YUO(e!mO~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(VTO(YUO(aVO(o[O~O(T=QO~P#$qO!]-]O!^(iX~O!^-_O~O!g-VO#`-UO!]#hX!^#hX~O!]-`O!^(xX~O!^-bO~O!c-cO!d-cO(U!lO~P#$`O!^-fO~P'_On-iO!_'`O~O!Y-nO~Os!{a!b!{a!c!{a!d!{a#T!{a#U!{a#V!{a#W!{a#X!{a#[!{a#]!{a(U!{a(V!{a(Y!{a(e!{a(o!{a~P!#vO!p-sO#`-qO~PChO!c-uO!d-uO(U!lO~PDWOa%nO#`-qO'z%nO~Oa%nO!g#vO#`-qO'z%nO~Oa%nO!g#vO!p-sO#`-qO'z%nO(r'pO~O(P'xO(Q'xO(R-zO~Ov-{O~O!Y'Wa!]'Wa~P!:tO![.PO!Y'WX!]'WX~P%[O!](VO!Y(ha~O!Y(ha~PHRO!](^O!Y(va~O!S%hO![.TO!_%iO(T%gO!Y'^X!]'^X~O#`.VO!](ta!k(taa(ta'z(ta~O!g#vO~P#,wO!](jO!k(sa~O!S%hO!_%iO#j.ZO(T%gO~Op.`O!S%hO![.]O!_%iO!|]O#i._O#j.]O(T%gO!]'aX!k'aX~OR.dO!l#xO~Oh%VOn.gO!_'`O%i.fO~Oa#ci!]#ci'z#ci'w#ci!Y#ci!k#civ#ci!_#ci%i#ci!g#ci~P!:tOn>]O!Q*OO'y*PO(y$}O(z%PO~O#k#_aa#_a#`#_a'z#_a!]#_a!k#_a!_#_a!Y#_a~P#/sO#k(`XP(`XR(`X[(`Xa(`Xj(`Xr(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X'z(`X(a(`X(r(`X!k(`X!Y(`X'w(`Xv(`X!_(`X%i(`X!g(`X~P!6kO!].tO!k(kX~P!:tO!k.wO~O!Y.yO~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mia#mij#mir#mi!]#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#n#mi~P#3cO#n$OO~P#3cOP$[OR#zOr$aO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO[#mia#mij#mi!]#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#r#mi~P#6QO#r$QO~P#6QOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO(aVOa#mi!]#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#v#mi~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO(aVO(z#}Oa#mi!]#mi#z#mi#{#mi'z#mi(r#mi(y#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#x$UO~P#;VO#x#mi~P#;VO#v$SO~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO(aVO(y#|O(z#}Oa#mi!]#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#z#mi~P#={O#z$WO~P#={OP]XR]X[]Xj]Xr]X!Q]X!S]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X!]]X!^]X~O$O]X~P#@jOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO#z<gO#{<hO(aVO(r$YO(y#|O(z#}O~O$O.{O~P#BwO#S$dO#`<nO$Q<nO$O(gX!^(gX~P! uOa'da!]'da'z'da'w'da!k'da!Y'dav'da!_'da%i'da!g'da~P!:tO[#mia#mij#mir#mi!]#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO(y#mi(z#mi~P#EyOn>]O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P#EyO!]/POg(pX~P!1WOg/RO~Oa$Pi!]$Pi'z$Pi'w$Pi!Y$Pi!k$Piv$Pi!_$Pi%i$Pi!g$Pi~P!:tO$]/SO$_/SO~O$]/TO$_/TO~O!g)hO#`/UO!_$cX$Z$cX$]$cX$_$cX$f$cX~O![/VO~O!_)kO$Z/XO$])jO$_)jO$f/YO~O!]<iO!^(fX~P#BwO!^/ZO~O!g)hO$f({X~O$f/]O~Ov/^O~P!&zOx)yO(b)zO(c/aO~O!S/dO~O(y$}On%aa!Q%aa'y%aa(z%aa!]%aa#`%aa~Og%aa$O%aa~P#L{O(z%POn%ca!Q%ca'y%ca(y%ca!]%ca#`%ca~Og%ca$O%ca~P#MnO!]fX!gfX!kfX!k$zX(rfX~P!0SOp%WO![/mO!](^O(T/lO!Y(vP!Y)PP~P!1uOr*sO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO~Os<}O!S/nO![+[O!^*pO(e<|O!^(xP~P$ [O!k/oO~P#/sO!]/pO!g#vO(r'pO!k)OX~O!k/uO~OnoX!QoX'yoX(yoX(zoX~O!g#vO!koX~P$#OOp/wO!S%hO![*^O!_%iO(T%gO!k)OP~O#k/xO~O!Y$zX!]$zX!g%RX~P!0SO!]/yO!Y)PX~P#/sO!g/{O~O!Y/}O~OpkO(T0OO~P.iOh%VOr0TO!g#vO!l%eO(r'pO~O!g+iO~Oa%nO!]0XO'z%nO~O!^0ZO~P!5iO!c0[O!d0[O(U!lO~P#$`Os!nO!S0]O(VTO(YUO(e!mO~O#[0_O~Og%aa!]%aa#`%aa$O%aa~P!1WOg%ca!]%ca#`%ca$O%ca~P!1WOj%dOk%dOl%dO(T&ZOg'mX!]'mX~O!]*yOg(^a~Og0hO~On0jO#`0iOg(_a!](_a~OR0kO!Q0kO!S0lO#S$dOn}a'y}a(y}a(z}a!]}a#`}a~Og}a$O}a~P$(cO!Q*OO'y*POn$sa(y$sa(z$sa!]$sa#`$sa~Og$sa$O$sa~P$)_O!Q*OO'y*POn$ua(y$ua(z$ua!]$ua#`$ua~Og$ua$O$ua~P$*QO#k0oO~Og%Ta!]%Ta#`%Ta$O%Ta~P!1WO!g#vO~O#k0rO~O!]+^Oa)Ta'z)Ta~OR#zO!Q#yO!S#{O!l#xO(aVOP!ri[!rij!rir!ri!]!ri!p!ri#R!ri#n!ri#o!ri#p!ri#q!ri#r!ri#s!ri#t!ri#u!ri#v!ri#x!ri#z!ri#{!ri(r!ri(y!ri(z!ri~Oa!ri'z!ri'w!ri!Y!ri!k!riv!ri!_!ri%i!ri!g!ri~P$+oOh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op0{O%]0|O(T0zO~P$.VO!g+iOa(]a!_(]a'z(]a!](]a~O#k1SO~O[]X!]fX!^fX~O!]1TO!^)XX~O!^1VO~O[1WO~Ob1YO(T+qO(VTO(YUO~O!_&PO(T%gO`'uX!]'uX~O!]+vO`)Wa~O!k1]O~P!:tO[1`O~O`1aO~O#`1fO~On1iO!_$|O~O(e(|O!^)UP~Oh%VOn1rO!_1oO%i1qO~O[1|O!]1zO!^)VX~O!^1}O~O`2POa%nO'z%nO~O(T#nO(VTO(YUO~O#S$dO#`$eO$Q$eOP(gXR(gX[(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~Oj2SO&[2TOa(gX~P$3pOj2SO#`$eO&[2TO~Oa2VO~P%[Oa2XO~O&e2[OP&ciQ&ciS&ciY&cia&cid&cie&cil&cip&cir&cis&cit&ciz&ci|&ci!O&ci!S&ci!W&ci!X&ci!_&ci!i&ci!l&ci!o&ci!p&ci!q&ci!s&ci!u&ci!x&ci!|&ci$W&ci$n&ci%h&ci%j&ci%l&ci%m&ci%n&ci%q&ci%s&ci%v&ci%w&ci%y&ci&W&ci&^&ci&`&ci&b&ci&d&ci&g&ci&m&ci&s&ci&u&ci&w&ci&y&ci&{&ci'w&ci(T&ci(V&ci(Y&ci(a&ci(o&ci!^&cib&ci&j&ci~Ob2bO!^2`O&j2aO~P`O!_XO!l2dO~O&q,{OP&liQ&liS&liY&lia&lid&lie&lil&lip&lir&lis&lit&liz&li|&li!O&li!S&li!W&li!X&li!_&li!i&li!l&li!o&li!p&li!q&li!s&li!u&li!x&li!|&li$W&li$n&li%h&li%j&li%l&li%m&li%n&li%q&li%s&li%v&li%w&li%y&li&W&li&^&li&`&li&b&li&d&li&g&li&m&li&s&li&u&li&w&li&y&li&{&li'w&li(T&li(V&li(Y&li(a&li(o&li!^&li&e&lib&li&j&li~O!Y2jO~O!]!aa!^!aa~P#BwOs!nO!S!oO![2pO(e!mO!]'XX!^'XX~P@nO!]-]O!^(ia~O!]'_X!^'_X~P!9|O!]-`O!^(xa~O!^2wO~P'_Oa%nO#`3QO'z%nO~Oa%nO!g#vO#`3QO'z%nO~Oa%nO!g#vO!p3UO#`3QO'z%nO(r'pO~Oa%nO'z%nO~P!:tO!]$_Ov$qa~O!Y'Wi!]'Wi~P!:tO!](VO!Y(hi~O!](^O!Y(vi~O!Y(wi!](wi~P!:tO!](ti!k(tia(ti'z(ti~P!:tO#`3WO!](ti!k(tia(ti'z(ti~O!](jO!k(si~O!S%hO!_%iO!|]O#i3]O#j3[O(T%gO~O!S%hO!_%iO#j3[O(T%gO~On3dO!_'`O%i3cO~Oh%VOn3dO!_'`O%i3cO~O#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aav%aa!_%aa%i%aa!g%aa~P#L{O#k%caP%caR%ca[%caa%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%cav%ca!_%ca%i%ca!g%ca~P#MnO#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!]%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aa#`%aav%aa!_%aa%i%aa!g%aa~P#/sO#k%caP%caR%ca[%caa%caj%car%ca!S%ca!]%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%ca#`%cav%ca!_%ca%i%ca!g%ca~P#/sO#k}aP}a[}aa}aj}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a'z}a(a}a(r}a!k}a!Y}a'w}av}a!_}a%i}a!g}a~P$(cO#k$saP$saR$sa[$saa$saj$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa'z$sa(a$sa(r$sa!k$sa!Y$sa'w$sav$sa!_$sa%i$sa!g$sa~P$)_O#k$uaP$uaR$ua[$uaa$uaj$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua'z$ua(a$ua(r$ua!k$ua!Y$ua'w$uav$ua!_$ua%i$ua!g$ua~P$*QO#k%TaP%TaR%Ta[%Taa%Taj%Tar%Ta!S%Ta!]%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta'z%Ta(a%Ta(r%Ta!k%Ta!Y%Ta'w%Ta#`%Tav%Ta!_%Ta%i%Ta!g%Ta~P#/sOa#cq!]#cq'z#cq'w#cq!Y#cq!k#cqv#cq!_#cq%i#cq!g#cq~P!:tO![3lO!]'YX!k'YX~P%[O!].tO!k(ka~O!].tO!k(ka~P!:tO!Y3oO~O$O!na!^!na~PKlO$O!ja!]!ja!^!ja~P#BwO$O!ra!^!ra~P!=[O$O!ta!^!ta~P!?rOg']X!]']X~P!,TO!]/POg(pa~OSfO!_4TO$d4UO~O!^4YO~Ov4ZO~P#/sOa$mq!]$mq'z$mq'w$mq!Y$mq!k$mqv$mq!_$mq%i$mq!g$mq~P!:tO!Y4]O~P!&zO!S4^O~O!Q*OO'y*PO(z%POn'ia(y'ia!]'ia#`'ia~Og'ia$O'ia~P%-fO!Q*OO'y*POn'ka(y'ka(z'ka!]'ka#`'ka~Og'ka$O'ka~P%.XO(r$YO~P#/sO!YfX!Y$zX!]fX!]$zX!g%RX#`fX~P!0SOp%WO(T=WO~P!1uOp4bO!S%hO![4aO!_%iO(T%gO!]'eX!k'eX~O!]/pO!k)Oa~O!]/pO!g#vO!k)Oa~O!]/pO!g#vO(r'pO!k)Oa~Og$|i!]$|i#`$|i$O$|i~P!1WO![4jO!Y'gX!]'gX~P!3tO!]/yO!Y)Pa~O!]/yO!Y)Pa~P#/sOP]XR]X[]Xj]Xr]X!Q]X!S]X!Y]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~Oj%YX!g%YX~P%2OOj4oO!g#vO~Oh%VO!g#vO!l%eO~Oh%VOr4tO!l%eO(r'pO~Or4yO!g#vO(r'pO~Os!nO!S4zO(VTO(YUO(e!mO~O(y$}On%ai!Q%ai'y%ai(z%ai!]%ai#`%ai~Og%ai$O%ai~P%5oO(z%POn%ci!Q%ci'y%ci(y%ci!]%ci#`%ci~Og%ci$O%ci~P%6bOg(_i!](_i~P!1WO#`5QOg(_i!](_i~P!1WO!k5VO~Oa$oq!]$oq'z$oq'w$oq!Y$oq!k$oqv$oq!_$oq%i$oq!g$oq~P!:tO!Y5ZO~O!]5[O!_)QX~P#/sOa$zX!_$zX%^]X'z$zX!]$zX~P!0SO%^5_OaoX!_oX'zoX!]oX~P$#OOp5`O(T#nO~O%^5_O~Ob5fO%j5gO(T+qO(VTO(YUO!]'tX!^'tX~O!]1TO!^)Xa~O[5kO~O`5lO~O[5pO~Oa%nO'z%nO~P#/sO!]5uO#`5wO!^)UX~O!^5xO~Or6OOs!nO!S*iO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!pO#W!pO#X!pO#[5}O#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O!^5|O~P%;eOn6TO!_1oO%i6SO~Oh%VOn6TO!_1oO%i6SO~Ob6[O(T#nO(VTO(YUO!]'sX!^'sX~O!]1zO!^)Va~O(VTO(YUO(e6^O~O`6bO~Oj6eO&[6fO~PNXO!k6gO~P%[Oa6iO~Oa6iO~P%[Ob2bO!^6nO&j2aO~P`O!g6pO~O!g6rOh(ji!](ji!^(ji!g(ji!l(jir(ji(r(ji~O!]#hi!^#hi~P#BwO#`6sO!]#hi!^#hi~O!]!ai!^!ai~P#BwOa%nO#`6|O'z%nO~Oa%nO!g#vO#`6|O'z%nO~O!](tq!k(tqa(tq'z(tq~P!:tO!](jO!k(sq~O!S%hO!_%iO#j7TO(T%gO~O!_'`O%i7WO~On7[O!_'`O%i7WO~O#k'iaP'iaR'ia['iaa'iaj'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia'z'ia(a'ia(r'ia!k'ia!Y'ia'w'iav'ia!_'ia%i'ia!g'ia~P%-fO#k'kaP'kaR'ka['kaa'kaj'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka'z'ka(a'ka(r'ka!k'ka!Y'ka'w'kav'ka!_'ka%i'ka!g'ka~P%.XO#k$|iP$|iR$|i[$|ia$|ij$|ir$|i!S$|i!]$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i'z$|i(a$|i(r$|i!k$|i!Y$|i'w$|i#`$|iv$|i!_$|i%i$|i!g$|i~P#/sO#k%aiP%aiR%ai[%aia%aij%air%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai'z%ai(a%ai(r%ai!k%ai!Y%ai'w%aiv%ai!_%ai%i%ai!g%ai~P%5oO#k%ciP%ciR%ci[%cia%cij%cir%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci'z%ci(a%ci(r%ci!k%ci!Y%ci'w%civ%ci!_%ci%i%ci!g%ci~P%6bO!]'Ya!k'Ya~P!:tO!].tO!k(ki~O$O#ci!]#ci!^#ci~P#BwOP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mij#mir#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#n#mi~P%NdO#n<_O~P%NdOP$[OR#zOr<kO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO[#mij#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#r#mi~P&!lO#r<aO~P&!lOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO(aVO#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#v#mi~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO(aVO(z#}O#z#mi#{#mi$O#mi(r#mi(y#mi!]#mi!^#mi~O#x<eO~P&&uO#x#mi~P&&uO#v<cO~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO(aVO(y#|O(z#}O#{#mi$O#mi(r#mi!]#mi!^#mi~O#z#mi~P&)UO#z<gO~P&)UOa#|y!]#|y'z#|y'w#|y!Y#|y!k#|yv#|y!_#|y%i#|y!g#|y~P!:tO[#mij#mir#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi!]#mi!^#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO(y#mi(z#mi~P&,QOn>^O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P&,QO#S$dOP(`XR(`X[(`Xj(`Xn(`Xr(`X!Q(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X$O(`X'y(`X(a(`X(r(`X(y(`X(z(`X!](`X!^(`X~O$O$Pi!]$Pi!^$Pi~P#BwO$O!ri!^!ri~P$+oOg']a!]']a~P!1WO!^7nO~O!]'da!^'da~P#BwO!Y7oO~P#/sO!g#vO(r'pO!]'ea!k'ea~O!]/pO!k)Oi~O!]/pO!g#vO!k)Oi~Og$|q!]$|q#`$|q$O$|q~P!1WO!Y'ga!]'ga~P#/sO!g7vO~O!]/yO!Y)Pi~P#/sO!]/yO!Y)Pi~O!Y7yO~Oh%VOr8OO!l%eO(r'pO~Oj8QO!g#vO~Or8TO!g#vO(r'pO~O!Q*OO'y*PO(z%POn'ja(y'ja!]'ja#`'ja~Og'ja$O'ja~P&5RO!Q*OO'y*POn'la(y'la(z'la!]'la#`'la~Og'la$O'la~P&5tOg(_q!](_q~P!1WO#`8VOg(_q!](_q~P!1WO!Y8WO~Og%Oq!]%Oq#`%Oq$O%Oq~P!1WOa$oy!]$oy'z$oy'w$oy!Y$oy!k$oyv$oy!_$oy%i$oy!g$oy~P!:tO!g6rO~O!]5[O!_)Qa~O!_'`OP$TaR$Ta[$Taj$Tar$Ta!Q$Ta!S$Ta!]$Ta!l$Ta!p$Ta#R$Ta#n$Ta#o$Ta#p$Ta#q$Ta#r$Ta#s$Ta#t$Ta#u$Ta#v$Ta#x$Ta#z$Ta#{$Ta(a$Ta(r$Ta(y$Ta(z$Ta~O%i7WO~P&8fO%^8[Oa%[i!_%[i'z%[i!]%[i~Oa#cy!]#cy'z#cy'w#cy!Y#cy!k#cyv#cy!_#cy%i#cy!g#cy~P!:tO[8^O~Ob8`O(T+qO(VTO(YUO~O!]1TO!^)Xi~O`8dO~O(e(|O!]'pX!^'pX~O!]5uO!^)Ua~O!^8nO~P%;eO(o!sO~P$&YO#[8oO~O!_1oO~O!_1oO%i8qO~On8tO!_1oO%i8qO~O[8yO!]'sa!^'sa~O!]1zO!^)Vi~O!k8}O~O!k9OO~O!k9RO~O!k9RO~P%[Oa9TO~O!g9UO~O!k9VO~O!](wi!^(wi~P#BwOa%nO#`9_O'z%nO~O!](ty!k(tya(ty'z(ty~P!:tO!](jO!k(sy~O%i9bO~P&8fO!_'`O%i9bO~O#k$|qP$|qR$|q[$|qa$|qj$|qr$|q!S$|q!]$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q'z$|q(a$|q(r$|q!k$|q!Y$|q'w$|q#`$|qv$|q!_$|q%i$|q!g$|q~P#/sO#k'jaP'jaR'ja['jaa'jaj'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja'z'ja(a'ja(r'ja!k'ja!Y'ja'w'jav'ja!_'ja%i'ja!g'ja~P&5RO#k'laP'laR'la['laa'laj'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la'z'la(a'la(r'la!k'la!Y'la'w'lav'la!_'la%i'la!g'la~P&5tO#k%OqP%OqR%Oq[%Oqa%Oqj%Oqr%Oq!S%Oq!]%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq'z%Oq(a%Oq(r%Oq!k%Oq!Y%Oq'w%Oq#`%Oqv%Oq!_%Oq%i%Oq!g%Oq~P#/sO!]'Yi!k'Yi~P!:tO$O#cq!]#cq!^#cq~P#BwO(y$}OP%aaR%aa[%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa$O%aa(a%aa(r%aa!]%aa!^%aa~On%aa!Q%aa'y%aa(z%aa~P&IyO(z%POP%caR%ca[%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca$O%ca(a%ca(r%ca!]%ca!^%ca~On%ca!Q%ca'y%ca(y%ca~P&LQOn>^O!Q*OO'y*PO(z%PO~P&IyOn>^O!Q*OO'y*PO(y$}O~P&LQOR0kO!Q0kO!S0lO#S$dOP}a[}aj}an}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a$O}a'y}a(a}a(r}a(y}a(z}a!]}a!^}a~O!Q*OO'y*POP$saR$sa[$saj$san$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa$O$sa(a$sa(r$sa(y$sa(z$sa!]$sa!^$sa~O!Q*OO'y*POP$uaR$ua[$uaj$uan$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua$O$ua(a$ua(r$ua(y$ua(z$ua!]$ua!^$ua~On>^O!Q*OO'y*PO(y$}O(z%PO~OP%TaR%Ta[%Taj%Tar%Ta!S%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta$O%Ta(a%Ta(r%Ta!]%Ta!^%Ta~P''VO$O$mq!]$mq!^$mq~P#BwO$O$oq!]$oq!^$oq~P#BwO!^9oO~O$O9pO~P!1WO!g#vO!]'ei!k'ei~O!g#vO(r'pO!]'ei!k'ei~O!]/pO!k)Oq~O!Y'gi!]'gi~P#/sO!]/yO!Y)Pq~Or9wO!g#vO(r'pO~O[9yO!Y9xO~P#/sO!Y9xO~Oj:PO!g#vO~Og(_y!](_y~P!1WO!]'na!_'na~P#/sOa%[q!_%[q'z%[q!]%[q~P#/sO[:UO~O!]1TO!^)Xq~O`:YO~O#`:ZO!]'pa!^'pa~O!]5uO!^)Ui~P#BwO!S:]O~O!_1oO%i:`O~O(VTO(YUO(e:eO~O!]1zO!^)Vq~O!k:hO~O!k:iO~O!k:jO~O!k:jO~P%[O#`:mO!]#hy!^#hy~O!]#hy!^#hy~P#BwO%i:rO~P&8fO!_'`O%i:rO~O$O#|y!]#|y!^#|y~P#BwOP$|iR$|i[$|ij$|ir$|i!S$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i$O$|i(a$|i(r$|i!]$|i!^$|i~P''VO!Q*OO'y*PO(z%POP'iaR'ia['iaj'ian'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia$O'ia(a'ia(r'ia(y'ia!]'ia!^'ia~O!Q*OO'y*POP'kaR'ka['kaj'kan'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka$O'ka(a'ka(r'ka(y'ka(z'ka!]'ka!^'ka~O(y$}OP%aiR%ai[%aij%ain%air%ai!Q%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai$O%ai'y%ai(a%ai(r%ai(z%ai!]%ai!^%ai~O(z%POP%ciR%ci[%cij%cin%cir%ci!Q%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci$O%ci'y%ci(a%ci(r%ci(y%ci!]%ci!^%ci~O$O$oy!]$oy!^$oy~P#BwO$O#cy!]#cy!^#cy~P#BwO!g#vO!]'eq!k'eq~O!]/pO!k)Oy~O!Y'gq!]'gq~P#/sOr:|O!g#vO(r'pO~O[;QO!Y;PO~P#/sO!Y;PO~Og(_!R!](_!R~P!1WOa%[y!_%[y'z%[y!]%[y~P#/sO!]1TO!^)Xy~O!]5uO!^)Uq~O(T;XO~O!_1oO%i;[O~O!k;_O~O%i;dO~P&8fOP$|qR$|q[$|qj$|qr$|q!S$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q$O$|q(a$|q(r$|q!]$|q!^$|q~P''VO!Q*OO'y*PO(z%POP'jaR'ja['jaj'jan'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja$O'ja(a'ja(r'ja(y'ja!]'ja!^'ja~O!Q*OO'y*POP'laR'la['laj'lan'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la$O'la(a'la(r'la(y'la(z'la!]'la!^'la~OP%OqR%Oq[%Oqj%Oqr%Oq!S%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq$O%Oq(a%Oq(r%Oq!]%Oq!^%Oq~P''VOg%e!Z!]%e!Z#`%e!Z$O%e!Z~P!1WO!Y;hO~P#/sOr;iO!g#vO(r'pO~O[;kO!Y;hO~P#/sO!]'pq!^'pq~P#BwO!]#h!Z!^#h!Z~P#BwO#k%e!ZP%e!ZR%e!Z[%e!Za%e!Zj%e!Zr%e!Z!S%e!Z!]%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z'z%e!Z(a%e!Z(r%e!Z!k%e!Z!Y%e!Z'w%e!Z#`%e!Zv%e!Z!_%e!Z%i%e!Z!g%e!Z~P#/sOr;tO!g#vO(r'pO~O!Y;uO~P#/sOr;|O!g#vO(r'pO~O!Y;}O~P#/sOP%e!ZR%e!Z[%e!Zj%e!Zr%e!Z!S%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z$O%e!Z(a%e!Z(r%e!Z!]%e!Z!^%e!Z~P''VOr<QO!g#vO(r'pO~Ov(fX~P1qO!Q%rO~P!)[O(U!lO~P!)[O!YfX!]fX#`fX~P%2OOP]XR]X[]Xj]Xr]X!Q]X!S]X!]]X!]fX!l]X!p]X#R]X#S]X#`]X#`fX#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~O!gfX!k]X!kfX(rfX~P'LTOP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_XO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]<iO!^$qa~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<tO!S${O!_$|O!i>WO!l$xO#j<zO$W%`O$t<vO$v<xO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Ol)dO~P(!yOr!eX(r!eX~P#!iOr(jX(r(jX~P##[O!^]X!^fX~P'LTO!YfX!Y$zX!]fX!]$zX#`fX~P!0SO#k<^O~O!g#vO#k<^O~O#`<nO~Oj<bO~O#`=OO!](wX!^(wX~O#`<nO!](uX!^(uX~O#k=PO~Og=RO~P!1WO#k=XO~O#k=YO~Og=RO(T&ZO~O!g#vO#k=ZO~O!g#vO#k=PO~O$O=[O~P#BwO#k=]O~O#k=^O~O#k=cO~O#k=dO~O#k=eO~O#k=fO~O$O=gO~P!1WO$O=hO~P!1WOl=sO~P7eOk#S#T#U#W#X#[#i#j#u$n$t$v$y%]%^%h%i%j%q%s%v%w%y%{~(OT#o!X'|(U#ps#n#qr!Q'}$]'}(T$_(e~",
        goto: "$9Y)]PPPPPP)^PP)aP)rP+W/]PPPP6mPP7TPP=QPPP@tPA^PA^PPPA^PCfPA^PA^PA^PCjPCoPD^PIWPPPI[PPPPI[L_PPPLeMVPI[PI[PP! eI[PPPI[PI[P!#lI[P!'S!(X!(bP!)U!)Y!)U!,gPPPPPPP!-W!(XPP!-h!/YP!2iI[I[!2n!5z!:h!:h!>gPPP!>oI[PPPPPPPPP!BOP!C]PPI[!DnPI[PI[I[I[I[I[PI[!FQP!I[P!LbP!Lf!Lp!Lt!LtP!IXP!Lx!LxP#!OP#!SI[PI[#!Y#%_CjA^PA^PA^A^P#&lA^A^#)OA^#+vA^#.SA^A^#.r#1W#1W#1]#1f#1W#1qPP#1WPA^#2ZA^#6YA^A^6mPPP#:_PPP#:x#:xP#:xP#;`#:xPP#;fP#;]P#;]#;y#;]#<e#<k#<n)aP#<q)aP#<z#<z#<zP)aP)aP)aP)aPP)aP#=Q#=TP#=T)aP#=XP#=[P)aP)aP)aP)aP)aP)a)aPP#=b#=h#=s#=y#>P#>V#>]#>k#>q#>{#?R#?]#?c#?s#?y#@k#@}#AT#AZ#Ai#BO#Cs#DR#DY#Et#FS#Gt#HS#HY#H`#Hf#Hp#Hv#H|#IW#Ij#IpPPPPPPPPPPP#IvPPPPPPP#Jk#Mx$ b$ i$ qPPP$']P$'f$*_$0x$0{$1O$1}$2Q$2X$2aP$2g$2jP$3W$3[$4S$5b$5g$5}PP$6S$6Y$6^$6a$6e$6i$7e$7|$8e$8i$8l$8o$8y$8|$9Q$9UR!|RoqOXst!Z#d%m&r&t&u&w,s,x2[2_Y!vQ'`-e1o5{Q%tvQ%|yQ&T|Q&j!VS'W!e-]Q'f!iS'l!r!yU*k$|*Z*oQ+o%}S+|&V&WQ,d&dQ-c'_Q-m'gQ-u'mQ0[*qQ1b,OQ1y,eR<{<Y%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_S#q]<V!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU+P%]<s<tQ+t&PQ,f&gQ,m&oQ0x+gQ0}+iQ1Y+uQ2R,kQ3`.gQ5`0|Q5f1TQ6[1zQ7Y3dQ8`5gR9e7['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S!S!nQ!r!v!y!z$|'W'_'`'l'm'n*k*o*q*r-]-c-e-u0[0_1o5{5}%[$ti#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q&X|Q'U!eS'[%i-`Q+t&PQ,P&WQ,f&gQ0n+SQ1Y+uQ1_+{Q2Q,jQ2R,kQ5f1TQ5o1aQ6[1zQ6_1|Q6`2PQ8`5gQ8c5lQ8|6bQ:X8dQ:f8yQ;V:YR<}*ZrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R,h&k&z^OPXYstuvwz!Z!`!g!j!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'b'r(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>R>S[#]WZ#W#Z'X(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ%wxQ%{yW&Q|&V&W,OQ&_!TQ'c!hQ'e!iQ(q#sS+n%|%}Q+r&PQ,_&bQ,c&dS-l'f'gQ.i(rQ1R+oQ1X+uQ1Z+vQ1^+zQ1t,`S1x,d,eQ2|-mQ5e1TQ5i1WQ5n1`Q6Z1yQ8_5gQ8b5kQ8f5pQ:T8^R;T:U!U$zi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y!^%yy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{Q+h%wQ,T&[Q,W&]Q,b&dQ.h(qQ1s,_U1w,c,d,eQ3e.iQ6U1tS6Y1x1yQ8x6Z#f>T#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o>U<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hW%Ti%V*y>PS&[!Q&iQ&]!RQ&^!SU*}%[%d=sR,R&Y%]%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^T)z$u){V+P%]<s<tW'[!e%i*Z-`S(}#y#zQ+c%rQ+y&SS.b(m(nQ1j,XQ5T0kR8i5u'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S$i$^c#Y#e%q%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.|.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vT#TV#U'RkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ'Y!eR2q-]!W!nQ!e!r!v!y!z$|'W'_'`'l'm'n*Z*k*o*q*r-]-c-e-u0[0_1o5{5}R1l,ZnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&y!^Q'v!xS(s#u<^Q+l%zQ,]&_Q,^&aQ-j'dQ-w'oS.r(x=PS0q+X=ZQ1P+mQ1n,[Q2c,zQ2e,{Q2m-WQ2z-kQ2}-oS5Y0r=eQ5a1QS5d1S=fQ6t2oQ6x2{Q6}3SQ8]5bQ9Y6vQ9Z6yQ9^7OR:l9V$d$]c#Y#e%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vS(o#p'iQ)P#zS+b%q.|S.c(n(pR3^.d'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS#q]<VQ&t!XQ&u!YQ&w![Q&x!]R2Z,vQ'a!hQ+e%wQ-h'cS.e(q+hQ2x-gW3b.h.i0w0yQ6w2yW7U3_3a3e5^U9a7V7X7ZU:q9c9d9fS;b:p:sQ;p;cR;x;qU!wQ'`-eT5y1o5{!Q_OXZ`st!V!Z#d#h%e%m&i&k&r&t&u&w(j,s,x.[2[2_]!pQ!r'`-e1o5{T#q]<V%^{OPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S(}#y#zS.b(m(n!s=l$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU$fd)_,mS(p#p'iU*v%R(w4OU0m+O.n7gQ5^0xQ7V3`Q9d7YR:s9em!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}Q't!uS(f#g2US-s'k'wQ/s*]Q0R*jQ3U-vQ4f/tQ4r0TQ4s0UQ4x0^Q7r4`S7}4t4vS8R4y4{Q9r7sQ9v7yQ9{8OQ:Q8TS:{9w9xS;g:|;PS;s;h;iS;{;t;uS<P;|;}R<S<QQ#wbQ's!uS(e#g2US(g#m+WQ+Y%fQ+j%xQ+p&OU-r'k't'wQ.W(fU/r*]*`/wQ0S*jQ0V*lQ1O+kQ1u,aS3R-s-vQ3Z.`S4e/s/tQ4n0PS4q0R0^Q4u0WQ6W1vQ7P3US7q4`4bQ7u4fU7|4r4x4{Q8P4wQ8v6XS9q7r7sQ9u7yQ9}8RQ:O8SQ:c8wQ:y9rS:z9v9xQ;S:QQ;^:dS;f:{;PS;r;g;hS;z;s;uS<O;{;}Q<R<PQ<T<SQ=o=jQ={=tR=|=uV!wQ'`-e%^aOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S#wz!j!r=i$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=o>R%^bOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Q%fj!^%xy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{S&Oz!jQ+k%yQ,a&dW1v,b,c,d,eU6X1w1x1yS8w6Y6ZQ:d8x!r=j$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ=t>QR=u>R%QeOPXYstuvw!Z!`!g!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Y#bWZ#W#Z(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ,n&o!p=k$Z$n)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=n'XU']!e%i*ZR2s-`%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ,m&oQ0x+gQ3`.gQ7Y3dR9e7[!b$Tc#Y%q(S(Y(t(y)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!P<d)^)q-Z.|2k2n3p3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!f$Vc#Y%q(S(Y(t(y)W)X)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!T<f)^)q-Z.|2k2n3p3v3w3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!^$Zc#Y%q(S(Y(t(y)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<WQ4_/kz>S)^)q-Z.|2k2n3p4P4X6u7b7k7l8k9X9g9m9n;W;`=vQ>X>ZR>Y>['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS$oh$pR4U/U'XgOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$kf$qQ$ifS)j$l)nR)v$qT$jf$qT)l$l)n'XhOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$oh$pQ$rhR)u$p%^jOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_!s>Q$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S#glOPXZst!Z!`!o#S#d#o#{$n%m&k&n&o&r&t&u&w&{'T'b)O)s*i+]+g,p,s,x-i.g/V/n0]0l1r2S2T2V2X2[2_2a3d4T4z6T6e6f6i7[8t9T!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^Q+T%aQ/c*Oo4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!U$yi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>YQ*c$zU*l$|*Z*oQ+U%bQ0W*m#f=q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n=r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hQ=w>TQ=x>UQ=y>VR=z>W!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hnoOXst!Z#d%m&r&t&u&w,s,x2[2_S*f${*YQ-R'OQ-S'QR4i/y%[%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q,U&]Q1h,WQ5s1gR8h5tV*n$|*Z*oU*n$|*Z*oT5z1o5{S0P*i/nQ4w0]T8S4z:]Q+j%xQ0V*lQ1O+kQ1u,aQ6W1vQ8v6XQ:c8wR;^:d!U%Oi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Yx*R$v)e*S*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>OS0`*t0a#f<o#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<p<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!d=S(u)c*[*e.j.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[`=T3}7c7f7j9h:t:w;yS=_.l3iT=`7e9k!U%Qi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y|*T$v)e*U*t+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>OS0b*u0c#f<q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!h=U(u)c*[*e.k.l.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[d=V3}7d7e7j9h9i:t:u:w;yS=a.m3jT=b7f9lrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q&f!UR,p&ornOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R&f!UQ,Y&^R1d,RsnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q1p,_S6R1s1tU8p6P6Q6US:_8r8sS;Y:^:aQ;m;ZR;w;nQ&m!VR,i&iR6_1|R:f8yW&Q|&V&W,OR1Z+vQ&r!WR,s&sR,y&xT2],x2_R,}&yQ,|&yR2f,}Q'y!{R-y'ySsOtQ#dXT%ps#dQ#OTR'{#OQ#RUR'}#RQ){$uR/`){Q#UVR(Q#UQ#XWU(W#X(X.QQ(X#YR.Q(YQ-^'YR2r-^Q.u(yS3m.u3nR3n.vQ-e'`R2v-eY!rQ'`-e1o5{R'j!rQ/Q)eR4S/QU#_W%h*YU(_#_(`.RQ(`#`R.R(ZQ-a']R2t-at`OXst!V!Z#d%m&i&k&r&t&u&w,s,x2[2_S#hZ%eU#r`#h.[R.[(jQ(k#jQ.X(gW.a(k.X3X7RQ3X.YR7R3YQ)n$lR/W)nQ$phR)t$pQ$`cU)a$`-|<jQ-|<WR<j)qQ/q*]W4c/q4d7t9sU4d/r/s/tS7t4e4fR9s7u$e*Q$v(u)c)e*[*e*t*u+Q+R+V.l.m.o.p.q/_/g/i/k/v/|0d0e0v1e3f3g3h3}4R4[4g4h4l4|5O5R5S5W5r7]7^7_7`7e7f7h7i7j7p7w7z8U8X8Z9h9i9j9t9|:R:S:t:u:v:w:x:};R;e;j;v;y=p=}>O>Z>[Q/z*eU4k/z4m7xQ4m/|R7x4lS*o$|*ZR0Y*ox*S$v)e*t*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>O!d.j(u)c*[*e.l.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/h*S.j7ca7c3}7e7f7j9h:t:w;yQ0a*tQ3i.lU4}0a3i9kR9k7e|*U$v)e*t*u+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>O!h.k(u)c*[*e.l.m.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/j*U.k7de7d3}7e7f7j9h9i:t:u:w;yQ0c*uQ3j.mU5P0c3j9lR9l7fQ*z%UR0g*zQ5]0vR8Y5]Q+_%kR0u+_Q5v1jS8j5v:[R:[8kQ,[&_R1m,[Q5{1oR8m5{Q1{,fS6]1{8zR8z6_Q1U+rW5h1U5j8a:VQ5j1XQ8a5iR:V8bQ+w&QR1[+wQ2_,xR6m2_YrOXst#dQ&v!ZQ+a%mQ,r&rQ,t&tQ,u&uQ,w&wQ2Y,sS2],x2_R6l2[Q%opQ&z!_Q&}!aQ'P!bQ'R!cQ'q!uQ+`%lQ+l%zQ,Q&XQ,h&mQ-P&|W-p'k's't'wQ-w'oQ0X*nQ1P+mQ1c,PS2O,i,lQ2g-OQ2h-RQ2i-SQ2}-oW3P-r-s-v-xQ5a1QQ5m1_Q5q1eQ6V1uQ6a2QQ6k2ZU6z3O3R3UQ6}3SQ8]5bQ8e5oQ8g5rQ8l5zQ8u6WQ8{6`S9[6{7PQ9^7OQ:W8cQ:b8vQ:g8|Q:n9]Q;U:XQ;]:cQ;a:oQ;l;VR;o;^Q%zyQ'd!iQ'o!uU+m%{%|%}Q-W'VU-k'e'f'gS-o'k'uQ0Q*jS1Q+n+oQ2o-YS2{-l-mQ3S-tS4p0R0UQ5b1RQ6v2uQ6y2|Q7O3TU7{4r4s4vQ9z7}R;O9{S$wi>PR*{%VU%Ui%V>PR0f*yQ$viS(u#v+iS)c$b$cQ)e$dQ*[$xS*e${*YQ*t%OQ*u%QQ+Q%^Q+R%_Q+V%cQ.l<oQ.m<qQ.o<uQ.p<wQ.q<yQ/_)yQ/g*RQ/i*TQ/k*VQ/v*aS/|*g/mQ0d*wQ0e*xl0v+f,V.f1i1q3c6S7W8q9b:`:r;[;dQ1e,SQ3f=SQ3g=UQ3h=XS3}<l<mQ4R/PS4[/d4^Q4g/xQ4h/yQ4l/{Q4|0`Q5O0bQ5R0iQ5S0jQ5W0oQ5r1fQ7]=]Q7^=_Q7_=aQ7`=cQ7e<pQ7f<rQ7h<vQ7i<xQ7j<zQ7p4_Q7w4jQ7z4oQ8U5QQ8X5[Q8Z5_Q9h=YQ9i=TQ9j=VQ9t7vQ9|8QQ:R8VQ:S8[Q:t=^Q:u=`Q:v=bQ:w=dQ:x9pQ:}9yQ;R:PQ;e=gQ;j;QQ;v;kQ;y=hQ=p>PQ=}>XQ>O>YQ>Z>]R>[>^Q+O%]Q.n<sR7g<tnpOXst!Z#d%m&r&t&u&w,s,x2[2_Q!fPS#fZ#oQ&|!`W'h!o*i0]4zQ(P#SQ)Q#{Q)r$nS,l&k&nQ,q&oQ-O&{S-T'T/nQ-g'bQ.x)OQ/[)sQ0s+]Q0y+gQ2W,pQ2y-iQ3a.gQ4W/VQ5U0lQ6Q1rQ6c2SQ6d2TQ6h2VQ6j2XQ6o2aQ7Z3dQ7m4TQ8s6TQ9P6eQ9Q6fQ9S6iQ9f7[Q:a8tR:k9T#[cOPXZst!Z!`!o#d#o#{%m&k&n&o&r&t&u&w&{'T'b)O*i+]+g,p,s,x-i.g/n0]0l1r2S2T2V2X2[2_2a3d4z6T6e6f6i7[8t9TQ#YWQ#eYQ%quQ%svS%uw!gS(S#W(VQ(Y#ZQ(t#uQ(y#xQ)R$OQ)S$PQ)T$QQ)U$RQ)V$SQ)W$TQ)X$UQ)Y$VQ)Z$WQ)[$XQ)^$ZQ)`$_Q)b$aQ)g$eW)q$n)s/V4TQ+d%tQ+x&RS-Z'X2pQ-x'rS-}(T.PQ.S(]Q.U(dQ.s(xQ.v(zQ.z<UQ.|<XQ.}<YQ/O<]Q/b)}Q0p+XQ2k-UQ2n-XQ3O-qQ3V.VQ3k.tQ3p<^Q3q<_Q3r<`Q3s<aQ3t<bQ3u<cQ3v<dQ3w<eQ3x<fQ3y<gQ3z<hQ3{.{Q3|<kQ4P<nQ4Q<{Q4X<iQ5X0rQ5c1SQ6u=OQ6{3QQ7Q3WQ7a3lQ7b=PQ7k=RQ7l=ZQ8k5wQ9X6sQ9]6|Q9g=[Q9m=eQ9n=fQ:o9_Q;W:ZQ;`:mQ<W#SR=v>SR#[WR'Z!el!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}S'V!e-]U*j$|*Z*oS-Y'W'_S0U*k*qQ0^*rQ2u-cQ4v0[R4{0_R({#xQ!fQT-d'`-e]!qQ!r'`-e1o5{Q#p]R'i<VR)f$dY!uQ'`-e1o5{Q'k!rS'u!v!yS'w!z5}S-t'l'mQ-v'nR3T-uT#kZ%eS#jZ%eS%km,oU(g#h#i#lS.Y(h(iQ.^(jQ0t+^Q3Y.ZU3Z.[.]._S7S3[3]R9`7Td#^W#W#Z%h(T(^*Y+Z.T/mr#gZm#h#i#l%e(h(i(j+^.Z.[.]._3[3]7TS*]$x*bQ/t*^Q2U,oQ2l-VQ4`/pQ6q2dQ7s4aQ9W6rT=m'X+[V#aW%h*YU#`W%h*YS(U#W(^U(Z#Z+Z/mS-['X+[T.O(T.TV'^!e%i*ZQ$lfR)x$qT)m$l)nR4V/UT*_$x*bT*h${*YQ0w+fQ1g,VQ3_.fQ5t1iQ6P1qQ7X3cQ8r6SQ9c7WQ:^8qQ:p9bQ;Z:`Q;c:rQ;n;[R;q;dnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&l!VR,h&itmOXst!U!V!Z#d%m&i&r&t&u&w,s,x2[2_R,o&oT%lm,oR1k,XR,g&gQ&U|S+}&V&WR1^,OR+s&PT&p!W&sT&q!W&sT2^,x2_",
        nodeNames: "\u26a0 ArithOp ArithOp ?. JSXStartTag LineComment BlockComment Script Hashbang ExportDeclaration export Star as VariableName String Escape from ; default FunctionDeclaration async function VariableDefinition > < TypeParamList in out const TypeDefinition extends ThisType this LiteralType ArithOp Number BooleanLiteral TemplateType InterpolationEnd Interpolation InterpolationStart NullType null VoidType void TypeofType typeof MemberExpression . PropertyName [ TemplateString Escape Interpolation super RegExp ] ArrayExpression Spread , } { ObjectExpression Property async get set PropertyDefinition Block : NewTarget new NewExpression ) ( ArgList UnaryExpression delete LogicOp BitOp YieldExpression yield AwaitExpression await ParenthesizedExpression ClassExpression class ClassBody MethodDeclaration Decorator @ MemberExpression PrivatePropertyName CallExpression TypeArgList CompareOp < declare Privacy static abstract override PrivatePropertyDefinition PropertyDeclaration readonly accessor Optional TypeAnnotation Equals StaticBlock FunctionExpression ArrowFunction ParamList ParamList ArrayPattern ObjectPattern PatternProperty Privacy readonly Arrow MemberExpression BinaryExpression ArithOp ArithOp ArithOp ArithOp BitOp CompareOp instanceof satisfies CompareOp BitOp BitOp BitOp LogicOp LogicOp ConditionalExpression LogicOp LogicOp AssignmentExpression UpdateOp PostfixExpression CallExpression InstantiationExpression TaggedTemplateExpression DynamicImport import ImportMeta JSXElement JSXSelfCloseEndTag JSXSelfClosingTag JSXIdentifier JSXBuiltin JSXIdentifier JSXNamespacedName JSXMemberExpression JSXSpreadAttribute JSXAttribute JSXAttributeValue JSXEscape JSXEndTag JSXOpenTag JSXFragmentTag JSXText JSXEscape JSXStartCloseTag JSXCloseTag PrefixCast < ArrowFunction TypeParamList SequenceExpression InstantiationExpression KeyofType keyof UniqueType unique ImportType InferredType infer TypeName ParenthesizedType FunctionSignature ParamList NewSignature IndexedType TupleType Label ArrayType ReadonlyType ObjectType MethodType PropertyType IndexSignature PropertyDefinition CallSignature TypePredicate asserts is NewSignature new UnionType LogicOp IntersectionType LogicOp ConditionalType ParameterizedType ClassDeclaration abstract implements type VariableDeclaration let var using TypeAliasDeclaration InterfaceDeclaration interface EnumDeclaration enum EnumBody NamespaceDeclaration namespace module AmbientDeclaration declare GlobalDeclaration global ClassDeclaration ClassBody AmbientFunctionDeclaration ExportGroup VariableName VariableName ImportDeclaration defer ImportGroup ForStatement for ForSpec ForInSpec ForOfSpec of WhileStatement while WithStatement with DoStatement do IfStatement if else SwitchStatement switch SwitchBody CaseLabel case DefaultLabel TryStatement try CatchClause catch FinallyClause finally ReturnStatement return ThrowStatement throw BreakStatement break ContinueStatement continue DebuggerStatement debugger LabeledStatement ExpressionStatement SingleExpression SingleClassItem",
        maxTerm: 380,
        context: tk,
        nodeProps: [
          ["isolate", -8, 5, 6, 14, 37, 39, 51, 53, 55, ""],
          ["group", -26, 9, 17, 19, 68, 207, 211, 215, 216, 218, 221, 224, 234, 237, 243, 245, 247, 249, 252, 258, 264, 266, 268, 270, 272, 274, 275, "Statement", -34, 13, 14, 32, 35, 36, 42, 51, 54, 55, 57, 62, 70, 72, 76, 80, 82, 84, 85, 110, 111, 120, 121, 136, 139, 141, 142, 143, 144, 145, 147, 148, 167, 169, 171, "Expression", -23, 31, 33, 37, 41, 43, 45, 173, 175, 177, 178, 180, 181, 182, 184, 185, 186, 188, 189, 190, 201, 203, 205, 206, "Type", -3, 88, 103, 109, "ClassItem"],
          ["openedBy", 23, "<", 38, "InterpolationStart", 56, "[", 60, "{", 73, "(", 160, "JSXStartCloseTag"],
          ["closedBy", -2, 24, 168, ">", 40, "InterpolationEnd", 50, "]", 61, "}", 74, ")", 165, "JSXEndTag"]
        ],
        propSources: [ik],
        skippedNodes: [0, 5, 6, 278],
        repeatNodeCount: 37,
        tokenData: "$Fq07[R!bOX%ZXY+gYZ-yZ[+g[]%Z]^.c^p%Zpq+gqr/mrs3cst:_tuEruvJSvwLkwx! Yxy!'iyz!(sz{!)}{|!,q|}!.O}!O!,q!O!P!/Y!P!Q!9j!Q!R#:O!R![#<_![!]#I_!]!^#Jk!^!_#Ku!_!`$![!`!a$$v!a!b$*T!b!c$,r!c!}Er!}#O$-|#O#P$/W#P#Q$4o#Q#R$5y#R#SEr#S#T$7W#T#o$8b#o#p$<r#p#q$=h#q#r$>x#r#s$@U#s$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$I|Er$I|$I}$Dk$I}$JO$Dk$JO$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr(n%d_$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z&j&hT$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c&j&zP;=`<%l&c'|'U]$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!b(SU(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!b(iP;=`<%l'}'|(oP;=`<%l&}'[(y]$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(rp)wU(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)rp*^P;=`<%l)r'[*dP;=`<%l(r#S*nX(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g#S+^P;=`<%l*g(n+dP;=`<%l%Z07[+rq$i&j(Wp(Z!b'|0/lOX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p$f%Z$f$g+g$g#BY%Z#BY#BZ+g#BZ$IS%Z$IS$I_+g$I_$JT%Z$JT$JU+g$JU$KV%Z$KV$KW+g$KW&FU%Z&FU&FV+g&FV;'S%Z;'S;=`+a<%l?HT%Z?HT?HU+g?HUO%Z07[.ST(X#S$i&j'}0/lO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c07[.n_$i&j(Wp(Z!b'}0/lOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)3p/x`$i&j!p),Q(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW1V`#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`2X!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW2d_#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At3l_(V':f$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k(^4r_$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k&z5vX$i&jOr5qrs6cs!^5q!^!_6y!_#o5q#o#p6y#p;'S5q;'S;=`7h<%lO5q&z6jT$d`$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c`6|TOr6yrs7]s;'S6y;'S;=`7b<%lO6y`7bO$d``7eP;=`<%l6y&z7kP;=`<%l5q(^7w]$d`$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!r8uZ(Z!bOY8pYZ6yZr8prs9hsw8pwx6yx#O8p#O#P6y#P;'S8p;'S;=`:R<%lO8p!r9oU$d`(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!r:UP;=`<%l8p(^:[P;=`<%l4k%9[:hh$i&j(Wp(Z!bOY%ZYZ&cZq%Zqr<Srs&}st%ZtuCruw%Zwx(rx!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr(r<__WS$i&j(Wp(Z!bOY<SYZ&cZr<Srs=^sw<Swx@nx!^<S!^!_Bm!_#O<S#O#P>`#P#o<S#o#pBm#p;'S<S;'S;=`Cl<%lO<S(Q=g]WS$i&j(Z!bOY=^YZ&cZw=^wx>`x!^=^!^!_?q!_#O=^#O#P>`#P#o=^#o#p?q#p;'S=^;'S;=`@h<%lO=^&n>gXWS$i&jOY>`YZ&cZ!^>`!^!_?S!_#o>`#o#p?S#p;'S>`;'S;=`?k<%lO>`S?XSWSOY?SZ;'S?S;'S;=`?e<%lO?SS?hP;=`<%l?S&n?nP;=`<%l>`!f?xWWS(Z!bOY?qZw?qwx?Sx#O?q#O#P?S#P;'S?q;'S;=`@b<%lO?q!f@eP;=`<%l?q(Q@kP;=`<%l=^'`@w]WS$i&j(WpOY@nYZ&cZr@nrs>`s!^@n!^!_Ap!_#O@n#O#P>`#P#o@n#o#pAp#p;'S@n;'S;=`Bg<%lO@ntAwWWS(WpOYApZrAprs?Ss#OAp#O#P?S#P;'SAp;'S;=`Ba<%lOAptBdP;=`<%lAp'`BjP;=`<%l@n#WBvYWS(Wp(Z!bOYBmZrBmrs?qswBmwxApx#OBm#O#P?S#P;'SBm;'S;=`Cf<%lOBm#WCiP;=`<%lBm(rCoP;=`<%l<S%9[C}i$i&j(o%1l(Wp(Z!bOY%ZYZ&cZr%Zrs&}st%ZtuCruw%Zwx(rx!Q%Z!Q![Cr![!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr%9[EoP;=`<%lCr07[FRk$i&j(Wp(Z!b$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr+dHRk$i&j(Wp(Z!b$]#tOY%ZYZ&cZr%Zrs&}st%ZtuGvuw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Gv![!^%Z!^!_*g!_!c%Z!c!}Gv!}#O%Z#O#P&c#P#R%Z#R#SGv#S#T%Z#T#oGv#o#p*g#p$g%Z$g;'SGv;'S;=`Iv<%lOGv+dIyP;=`<%lGv07[JPP;=`<%lEr(KWJ_`$i&j(Wp(Z!b#p(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWKl_$i&j$Q(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,#xLva(z+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sv%ZvwM{wx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWNW`$i&j#z(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At! c_(Y';W$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b'l!!i_$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b&z!#mX$i&jOw!#hwx6cx!^!#h!^!_!$Y!_#o!#h#o#p!$Y#p;'S!#h;'S;=`!$r<%lO!#h`!$]TOw!$Ywx7]x;'S!$Y;'S;=`!$l<%lO!$Y`!$oP;=`<%l!$Y&z!$uP;=`<%l!#h'l!%R]$d`$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r!Q!&PZ(WpOY!%zYZ!$YZr!%zrs!$Ysw!%zwx!&rx#O!%z#O#P!$Y#P;'S!%z;'S;=`!']<%lO!%z!Q!&yU$d`(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)r!Q!'`P;=`<%l!%z'l!'fP;=`<%l!!b/5|!'t_!l/.^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#&U!)O_!k!Lf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z-!n!*[b$i&j(Wp(Z!b(U%&f#q(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rxz%Zz{!+d{!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW!+o`$i&j(Wp(Z!b#n(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;x!,|`$i&j(Wp(Z!br+4YOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,$U!.Z_!]+Jf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!/ec$i&j(Wp(Z!b!Q.2^OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!0p!P!Q%Z!Q![!3Y![!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!0ya$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!2O!P!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!2Z_![!L^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!3eg$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!3Y![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S!3Y#S#X%Z#X#Y!4|#Y#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!5Vg$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx{%Z{|!6n|}%Z}!O!6n!O!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!6wc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!8_c$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!9uf$i&j(Wp(Z!b#o(ChOY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcxz!;Zz{#-}{!P!;Z!P!Q#/d!Q!^!;Z!^!_#(i!_!`#7S!`!a#8i!a!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z?O!;fb$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z>^!<w`$i&j(Z!b!X7`OY!<nYZ&cZw!<nwx!=yx!P!<n!P!Q!Eq!Q!^!<n!^!_!Gr!_!}!<n!}#O!KS#O#P!Dy#P#o!<n#o#p!Gr#p;'S!<n;'S;=`!L]<%lO!<n<z!>Q^$i&j!X7`OY!=yYZ&cZ!P!=y!P!Q!>|!Q!^!=y!^!_!@c!_!}!=y!}#O!CW#O#P!Dy#P#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!?Td$i&j!X7`O!^&c!_#W&c#W#X!>|#X#Z&c#Z#[!>|#[#]&c#]#^!>|#^#a&c#a#b!>|#b#g&c#g#h!>|#h#i&c#i#j!>|#j#k!>|#k#m&c#m#n!>|#n#o&c#p;'S&c;'S;=`&w<%lO&c7`!@hX!X7`OY!@cZ!P!@c!P!Q!AT!Q!}!@c!}#O!Ar#O#P!Bq#P;'S!@c;'S;=`!CQ<%lO!@c7`!AYW!X7`#W#X!AT#Z#[!AT#]#^!AT#a#b!AT#g#h!AT#i#j!AT#j#k!AT#m#n!AT7`!AuVOY!ArZ#O!Ar#O#P!B[#P#Q!@c#Q;'S!Ar;'S;=`!Bk<%lO!Ar7`!B_SOY!ArZ;'S!Ar;'S;=`!Bk<%lO!Ar7`!BnP;=`<%l!Ar7`!BtSOY!@cZ;'S!@c;'S;=`!CQ<%lO!@c7`!CTP;=`<%l!@c<z!C][$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#O!CW#O#P!DR#P#Q!=y#Q#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DWX$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DvP;=`<%l!CW<z!EOX$i&jOY!=yYZ&cZ!^!=y!^!_!@c!_#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!EnP;=`<%l!=y>^!Ezl$i&j(Z!b!X7`OY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#W&}#W#X!Eq#X#Z&}#Z#[!Eq#[#]&}#]#^!Eq#^#a&}#a#b!Eq#b#g&}#g#h!Eq#h#i&}#i#j!Eq#j#k!Eq#k#m&}#m#n!Eq#n#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}8r!GyZ(Z!b!X7`OY!GrZw!Grwx!@cx!P!Gr!P!Q!Hl!Q!}!Gr!}#O!JU#O#P!Bq#P;'S!Gr;'S;=`!J|<%lO!Gr8r!Hse(Z!b!X7`OY'}Zw'}x#O'}#P#W'}#W#X!Hl#X#Z'}#Z#[!Hl#[#]'}#]#^!Hl#^#a'}#a#b!Hl#b#g'}#g#h!Hl#h#i'}#i#j!Hl#j#k!Hl#k#m'}#m#n!Hl#n;'S'};'S;=`(f<%lO'}8r!JZX(Z!bOY!JUZw!JUwx!Arx#O!JU#O#P!B[#P#Q!Gr#Q;'S!JU;'S;=`!Jv<%lO!JU8r!JyP;=`<%l!JU8r!KPP;=`<%l!Gr>^!KZ^$i&j(Z!bOY!KSYZ&cZw!KSwx!CWx!^!KS!^!_!JU!_#O!KS#O#P!DR#P#Q!<n#Q#o!KS#o#p!JU#p;'S!KS;'S;=`!LV<%lO!KS>^!LYP;=`<%l!KS>^!L`P;=`<%l!<n=l!Ll`$i&j(Wp!X7`OY!LcYZ&cZr!Lcrs!=ys!P!Lc!P!Q!Mn!Q!^!Lc!^!_# o!_!}!Lc!}#O#%P#O#P!Dy#P#o!Lc#o#p# o#p;'S!Lc;'S;=`#&Y<%lO!Lc=l!Mwl$i&j(Wp!X7`OY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#W(r#W#X!Mn#X#Z(r#Z#[!Mn#[#](r#]#^!Mn#^#a(r#a#b!Mn#b#g(r#g#h!Mn#h#i(r#i#j!Mn#j#k!Mn#k#m(r#m#n!Mn#n#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r8Q# vZ(Wp!X7`OY# oZr# ors!@cs!P# o!P!Q#!i!Q!}# o!}#O#$R#O#P!Bq#P;'S# o;'S;=`#$y<%lO# o8Q#!pe(Wp!X7`OY)rZr)rs#O)r#P#W)r#W#X#!i#X#Z)r#Z#[#!i#[#])r#]#^#!i#^#a)r#a#b#!i#b#g)r#g#h#!i#h#i)r#i#j#!i#j#k#!i#k#m)r#m#n#!i#n;'S)r;'S;=`*Z<%lO)r8Q#$WX(WpOY#$RZr#$Rrs!Ars#O#$R#O#P!B[#P#Q# o#Q;'S#$R;'S;=`#$s<%lO#$R8Q#$vP;=`<%l#$R8Q#$|P;=`<%l# o=l#%W^$i&j(WpOY#%PYZ&cZr#%Prs!CWs!^#%P!^!_#$R!_#O#%P#O#P!DR#P#Q!Lc#Q#o#%P#o#p#$R#p;'S#%P;'S;=`#&S<%lO#%P=l#&VP;=`<%l#%P=l#&]P;=`<%l!Lc?O#&kn$i&j(Wp(Z!b!X7`OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#W%Z#W#X#&`#X#Z%Z#Z#[#&`#[#]%Z#]#^#&`#^#a%Z#a#b#&`#b#g%Z#g#h#&`#h#i%Z#i#j#&`#j#k#&`#k#m%Z#m#n#&`#n#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z9d#(r](Wp(Z!b!X7`OY#(iZr#(irs!Grsw#(iwx# ox!P#(i!P!Q#)k!Q!}#(i!}#O#+`#O#P!Bq#P;'S#(i;'S;=`#,`<%lO#(i9d#)th(Wp(Z!b!X7`OY*gZr*grs'}sw*gwx)rx#O*g#P#W*g#W#X#)k#X#Z*g#Z#[#)k#[#]*g#]#^#)k#^#a*g#a#b#)k#b#g*g#g#h#)k#h#i*g#i#j#)k#j#k#)k#k#m*g#m#n#)k#n;'S*g;'S;=`+Z<%lO*g9d#+gZ(Wp(Z!bOY#+`Zr#+`rs!JUsw#+`wx#$Rx#O#+`#O#P!B[#P#Q#(i#Q;'S#+`;'S;=`#,Y<%lO#+`9d#,]P;=`<%l#+`9d#,cP;=`<%l#(i?O#,o`$i&j(Wp(Z!bOY#,fYZ&cZr#,frs!KSsw#,fwx#%Px!^#,f!^!_#+`!_#O#,f#O#P!DR#P#Q!;Z#Q#o#,f#o#p#+`#p;'S#,f;'S;=`#-q<%lO#,f?O#-tP;=`<%l#,f?O#-zP;=`<%l!;Z07[#.[b$i&j(Wp(Z!b(O0/l!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z07[#/o_$i&j(Wp(Z!bT0/lOY#/dYZ&cZr#/drs#0nsw#/dwx#4Ox!^#/d!^!_#5}!_#O#/d#O#P#1p#P#o#/d#o#p#5}#p;'S#/d;'S;=`#6|<%lO#/d06j#0w]$i&j(Z!bT0/lOY#0nYZ&cZw#0nwx#1px!^#0n!^!_#3R!_#O#0n#O#P#1p#P#o#0n#o#p#3R#p;'S#0n;'S;=`#3x<%lO#0n05W#1wX$i&jT0/lOY#1pYZ&cZ!^#1p!^!_#2d!_#o#1p#o#p#2d#p;'S#1p;'S;=`#2{<%lO#1p0/l#2iST0/lOY#2dZ;'S#2d;'S;=`#2u<%lO#2d0/l#2xP;=`<%l#2d05W#3OP;=`<%l#1p01O#3YW(Z!bT0/lOY#3RZw#3Rwx#2dx#O#3R#O#P#2d#P;'S#3R;'S;=`#3r<%lO#3R01O#3uP;=`<%l#3R06j#3{P;=`<%l#0n05x#4X]$i&j(WpT0/lOY#4OYZ&cZr#4Ors#1ps!^#4O!^!_#5Q!_#O#4O#O#P#1p#P#o#4O#o#p#5Q#p;'S#4O;'S;=`#5w<%lO#4O00^#5XW(WpT0/lOY#5QZr#5Qrs#2ds#O#5Q#O#P#2d#P;'S#5Q;'S;=`#5q<%lO#5Q00^#5tP;=`<%l#5Q05x#5zP;=`<%l#4O01p#6WY(Wp(Z!bT0/lOY#5}Zr#5}rs#3Rsw#5}wx#5Qx#O#5}#O#P#2d#P;'S#5};'S;=`#6v<%lO#5}01p#6yP;=`<%l#5}07[#7PP;=`<%l#/d)3h#7ab$i&j$Q(Ch(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;ZAt#8vb$Z#t$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z'Ad#:Zp$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#U%Z#U#V#?i#V#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#d#Bq#d#l%Z#l#m#Es#m#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#<jk$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#>j_$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#?rd$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#A]f$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Bzc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Dbe$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#E|g$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Gpi$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x#Il_!g$b$i&j$O)Lv(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)[#Jv_al$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f#LS^h#)`#R-<U(Wp(Z!b$n7`OY*gZr*grs'}sw*gwx)rx!P*g!P!Q#MO!Q!^*g!^!_#Mt!_!`$ f!`#O*g#P;'S*g;'S;=`+Z<%lO*g(n#MXX$k&j(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El#M}Z#r(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx!_*g!_!`#Np!`#O*g#P;'S*g;'S;=`+Z<%lO*g(El#NyX$Q(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El$ oX#s(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g*)x$!ga#`*!Y$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`!a$#l!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(K[$#w_#k(Cl$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x$%Vag!*r#s(Ch$f#|$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`$&[!`!a$'f!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$&g_#s(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$'qa#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`!a$(v!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$)R`#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(Kd$*`a(r(Ct$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!a%Z!a!b$+e!b#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$+p`$i&j#{(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z%#`$,}_!|$Ip$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f$.X_!S0,v$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(n$/]Z$i&jO!^$0O!^!_$0f!_#i$0O#i#j$0k#j#l$0O#l#m$2^#m#o$0O#o#p$0f#p;'S$0O;'S;=`$4i<%lO$0O(n$0VT_#S$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c#S$0kO_#S(n$0p[$i&jO!Q&c!Q![$1f![!^&c!_!c&c!c!i$1f!i#T&c#T#Z$1f#Z#o&c#o#p$3|#p;'S&c;'S;=`&w<%lO&c(n$1kZ$i&jO!Q&c!Q![$2^![!^&c!_!c&c!c!i$2^!i#T&c#T#Z$2^#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$2cZ$i&jO!Q&c!Q![$3U![!^&c!_!c&c!c!i$3U!i#T&c#T#Z$3U#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$3ZZ$i&jO!Q&c!Q![$0O![!^&c!_!c&c!c!i$0O!i#T&c#T#Z$0O#Z#o&c#p;'S&c;'S;=`&w<%lO&c#S$4PR!Q![$4Y!c!i$4Y#T#Z$4Y#S$4]S!Q![$4Y!c!i$4Y#T#Z$4Y#q#r$0f(n$4lP;=`<%l$0O#1[$4z_!Y#)l$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$6U`#x(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;p$7c_$i&j(Wp(Z!b(a+4QOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$8qk$i&j(Wp(Z!b(T,2j$_#t(e$I[OY%ZYZ&cZr%Zrs&}st%Ztu$8buw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$8b![!^%Z!^!_*g!_!c%Z!c!}$8b!}#O%Z#O#P&c#P#R%Z#R#S$8b#S#T%Z#T#o$8b#o#p*g#p$g%Z$g;'S$8b;'S;=`$<l<%lO$8b+d$:qk$i&j(Wp(Z!b$_#tOY%ZYZ&cZr%Zrs&}st%Ztu$:fuw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$:f![!^%Z!^!_*g!_!c%Z!c!}$:f!}#O%Z#O#P&c#P#R%Z#R#S$:f#S#T%Z#T#o$:f#o#p*g#p$g%Z$g;'S$:f;'S;=`$<f<%lO$:f+d$<iP;=`<%l$:f07[$<oP;=`<%l$8b#Jf$<{X!_#Hb(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g,#x$=sa(y+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p#q$+e#q;'S%Z;'S;=`+a<%lO%Z)>v$?V_!^(CdvBr$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z?O$@a_!q7`$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$Aq|$i&j(Wp(Z!b'|0/l$]#t(T,2j(e$I[OX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr07[$D|k$i&j(Wp(Z!b'}0/l$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr",
        tokenizers: [xk, Jk, Nk, fk, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, Xk, new Ek("$S~RRtu[#O#Pg#S#T#|~_P#o#pb~gOx~~jVO#i!P#i#j!U#j#l!P#l#m!q#m;'S!P;'S;=`#v<%lO!P~!UO!U~~!XS!Q![!e!c!i!e#T#Z!e#o#p#Z~!hR!Q![!q!c!i!q#T#Z!q~!tR!Q![!}!c!i!}#T#Z!}~#QR!Q![!P!c!i!P#T#Z!P~#^R!Q![#g!c!i#g#T#Z#g~#jS!Q![#g!c!i#g#T#Z#g#q#r!P~#yP;=`<%l!P~$RO(c~~", 141, 340), new Ek("j~RQYZXz{^~^O(Q~~aP!P!Qd~iO(R~~", 25, 323)],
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
          get: kk => Vk[kk] || -1
        }, {
          term: 343,
          get: kk => sk[kk] || -1
        }, {
          term: 95,
          get: kk => uk[kk] || -1
        }],
        tokenPrec: 15201
      });
    var mk = jk(55324),
      hk = jk(55297),
      gk = jk(55306),
      ek = jk(55291);
    const Wk = [(0, ek.u)("function ${name}(${params}) {\n\t${}\n}", {
        label: "function",
        detail: "definition",
        type: "keyword"
      }), (0, ek.u)("for (let ${index} = 0; ${index} < ${bound}; ${index}++) {\n\t${}\n}", {
        label: "for",
        detail: "loop",
        type: "keyword"
      }), (0, ek.u)("for (let ${name} of ${collection}) {\n\t${}\n}", {
        label: "for",
        detail: "of loop",
        type: "keyword"
      }), (0, ek.u)("do {\n\t${}\n} while (${})", {
        label: "do",
        detail: "loop",
        type: "keyword"
      }), (0, ek.u)("while (${}) {\n\t${}\n}", {
        label: "while",
        detail: "loop",
        type: "keyword"
      }), (0, ek.u)("try {\n\t${}\n} catch (${error}) {\n\t${}\n}", {
        label: "try",
        detail: "/ catch block",
        type: "keyword"
      }), (0, ek.u)("if (${}) {\n\t${}\n}", {
        label: "if",
        detail: "block",
        type: "keyword"
      }), (0, ek.u)("if (${}) {\n\t${}\n} else {\n\t${}\n}", {
        label: "if",
        detail: "/ else block",
        type: "keyword"
      }), (0, ek.u)("class ${name} {\n\tconstructor(${params}) {\n\t\t${}\n\t}\n}", {
        label: "class",
        detail: "definition",
        type: "keyword"
      }), (0, ek.u)('import {${names}} from "${module}"\n${}', {
        label: "import",
        detail: "named",
        type: "keyword"
      }), (0, ek.u)('import ${name} from "${module}"\n${}', {
        label: "import",
        detail: "default",
        type: "keyword"
      })],
      Ok = Wk.concat([(0, ek.u)("interface ${name} {\n\t${}\n}", {
        label: "interface",
        detail: "definition",
        type: "keyword"
      }), (0, ek.u)("type ${name} = ${type}", {
        label: "type",
        detail: "definition",
        type: "keyword"
      }), (0, ek.u)("enum ${name} {\n\t${}\n}", {
        label: "enum",
        detail: "definition",
        type: "keyword"
      })]),
      Mk = new rk.s,
      kR = new Set(["Script", "Block", "FunctionExpression", "FunctionDeclaration", "ArrowFunction", "MethodDeclaration", "ForStatement"]);

    function RR(kk) {
      return (Rk, jk) => {
        let rk = Rk.node.getChild("VariableDefinition");
        return rk && jk(rk, kk), !0
      }
    }
    const jR = ["FunctionDeclaration"],
      rR = {
        FunctionDeclaration: RR("function"),
        ClassDeclaration: RR("class"),
        ClassExpression: () => !0,
        EnumDeclaration: RR("constant"),
        TypeAliasDeclaration: RR("type"),
        NamespaceDeclaration: RR("namespace"),
        VariableDefinition(kk, Rk) {
          kk.matchContext(jR) || Rk(kk, "variable")
        },
        TypeDefinition(kk, Rk) {
          Rk(kk, "type")
        },
        __proto__: null
      };

    function YR(kk, Rk) {
      let jk = Mk.get(Rk);
      if (jk) return jk;
      let Yk = [],
        Qk = !0;

      function wk(Rk, jk) {
        let rk = kk.sliceString(Rk.from, Rk.to);
        Yk.push({
          label: rk,
          type: jk
        })
      }
      return Rk.cursor(rk.h.IncludeAnonymous).iterate((Rk => {
        if (Qk) Qk = !1;
        else if (Rk.name) {
          let kk = rR[Rk.name];
          if (kk && kk(Rk, wk) || kR.has(Rk.name)) return !1
        } else if (Rk.to - Rk.from > 8192) {
          for (let jk of YR(kk, Rk.node)) Yk.push(jk);
          return !1
        }
      })), Mk.set(Rk, Yk), Yk
    }
    const QR = /^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/,
      wR = ["TemplateString", "String", "RegExp", "LineComment", "BlockComment", "VariableDefinition", "TypeDefinition", "Label", "PropertyDefinition", "PropertyName", "PrivatePropertyDefinition", "PrivatePropertyName", "JSXText", "JSXAttributeValue", "JSXOpenTag", "JSXCloseTag", "JSXSelfClosingTag", ".", "?."];

    function TR(kk) {
      let Rk = (0, mk.eb)(kk.state).resolveInner(kk.pos, -1);
      if (wR.indexOf(Rk.name) > -1) return null;
      let jk = "VariableName" == Rk.name || Rk.to - Rk.from < 20 && QR.test(kk.state.sliceDoc(Rk.from, Rk.to));
      if (!jk && !kk.explicit) return null;
      let rk = [];
      for (let Yk = Rk; Yk; Yk = Yk.parent) kR.has(Yk.name) && (rk = rk.concat(YR(kk.state.doc, Yk)));
      return {
        options: rk,
        from: jk ? Rk.from : kk.pos,
        validFor: QR
      }
    }
    const cR = mk.j.define({
        name: "javascript",
        parser: Pk.configure({
          props: [mk.R.add({
            IfStatement: (0, mk.p)({
              except: /^\s*({|else\b)/
            }),
            TryStatement: (0, mk.p)({
              except: /^\s*({|catch\b|finally\b)/
            }),
            LabeledStatement: mk.A,
            SwitchBody: kk => {
              let Rk = kk.textAfter,
                jk = /^\s*\}/.test(Rk),
                rk = /^\s*(case|default)\b/.test(Rk);
              return kk.baseIndent + (jk ? 0 : rk ? 1 : 2) * kk.unit
            },
            Block: (0, mk.x)({
              closing: "}"
            }),
            ArrowFunction: kk => kk.baseIndent + kk.unit,
            "TemplateString BlockComment": () => null,
            "Statement Property": (0, mk.p)({
              except: /^\s*{/
            }),
            JSXElement(kk) {
              let Rk = /^\s*<\//.test(kk.textAfter);
              return kk.lineIndent(kk.node.from) + (Rk ? 0 : kk.unit)
            },
            JSXEscape(kk) {
              let Rk = /\s*\}/.test(kk.textAfter);
              return kk.lineIndent(kk.node.from) + (Rk ? 0 : kk.unit)
            },
            "JSXOpenTag JSXSelfClosingTag": kk => kk.column(kk.node.from) + kk.unit
          }), mk.J.add({
            "Block ClassBody SwitchBody EnumBody ObjectExpression ArrayExpression ObjectType": mk.C,
            BlockComment: kk => ({
              from: kk.from + 2,
              to: kk.to - 2
            }),
            JSXElement(kk) {
              let Rk = kk.firstChild;
              if (!Rk || "JSXSelfClosingTag" == Rk.name) return null;
              let jk = kk.lastChild;
              return {
                from: Rk.to,
                to: jk.type.isError ? kk.to : jk.from
              }
            },
            "JSXSelfClosingTag JSXOpenTag"(kk) {
              var Rk;
              let jk = null === (Rk = kk.firstChild) || void 0 === Rk ? void 0 : Rk.nextSibling,
                rk = kk.lastChild;
              return !jk || jk.type.isError ? null : {
                from: jk.to,
                to: rk.type.isError ? kk.to : rk.from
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
      yR = {
        test: kk => /^JSX/.test(kk.name),
        facet: (0, mk.t)({
          commentTokens: {
            block: {
              open: "{/*",
              close: "*/}"
            }
          }
        })
      },
      UR = cR.configure({
        dialect: "ts"
      }, "typescript"),
      AR = cR.configure({
        dialect: "jsx",
        props: [mk.$.add((kk => kk.isTop ? [yR] : void 0))]
      }),
      CR = cR.configure({
        dialect: "jsx ts",
        props: [mk.$.add((kk => kk.isTop ? [yR] : void 0))]
      }, "typescript");
    let ER = kk => ({
      label: kk,
      type: "keyword"
    });
    const GR = "break case const continue default delete export extends false finally in instanceof let new return static super switch this throw true typeof var yield".split(" ").map(ER),
      LR = GR.concat(["declare", "implements", "private", "protected", "public"].map(ER));

    function DR() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        Rk = kk.jsx ? kk.typescript ? CR : AR : kk.typescript ? UR : cR,
        jk = kk.typescript ? Ok.concat(LR) : Wk.concat(GR);
      return new mk.k(Rk, [cR.data.of({
        autocomplete: (0, ek.t)(wR, (0, ek.n)(jk))
      }), cR.data.of({
        autocomplete: TR
      }), kk.jsx ? IR : []])
    }

    function bR(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kk.length;
      for (let rk = null === Rk || void 0 === Rk ? void 0 : Rk.firstChild; rk; rk = rk.nextSibling)
        if ("JSXIdentifier" == rk.name || "JSXBuiltin" == rk.name || "JSXNamespacedName" == rk.name || "JSXMemberExpression" == rk.name) return kk.sliceString(rk.from, Math.min(rk.to, jk));
      return ""
    }
    const BR = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      IR = gk.h.inputHandler.of(((kk, Rk, jk, rk, Yk) => {
        if ((BR ? kk.composing : kk.compositionStarted) || kk.state.readOnly || Rk != jk || ">" != rk && "/" != rk || !cR.isActiveAt(kk.state, Rk, -1)) return !1;
        let Qk = Yk(),
          {
            state: wk
          } = Qk,
          Tk = wk.changeByRange((kk => {
            var Rk;
            let jk, {
                head: Yk
              } = kk,
              Qk = (0, mk.eb)(wk).resolveInner(Yk - 1, -1);
            if ("JSXStartTag" == Qk.name && (Qk = Qk.parent), wk.doc.sliceString(Yk - 1, Yk) != rk || "JSXAttributeValue" == Qk.name && Qk.to > Yk);
            else {
              if (">" == rk && "JSXFragmentTag" == Qk.name) return {
                range: kk,
                changes: {
                  from: Yk,
                  insert: "</>"
                }
              };
              if ("/" == rk && "JSXStartCloseTag" == Qk.name) {
                let kk = Qk.parent,
                  rk = kk.parent;
                if (rk && kk.from == Yk - 2 && ((jk = bR(wk.doc, rk.firstChild, Yk)) || "JSXFragmentTag" == (null === (Rk = rk.firstChild) || void 0 === Rk ? void 0 : Rk.name))) {
                  let kk = `${jk}>`;
                  return {
                    range: hk.n.cursor(Yk + kk.length, -1),
                    changes: {
                      from: Yk,
                      insert: kk
                    }
                  }
                }
              } else if (">" == rk) {
                let Rk = function(kk) {
                  for (;;) {
                    if ("JSXOpenTag" == kk.name || "JSXSelfClosingTag" == kk.name || "JSXFragmentTag" == kk.name) return kk;
                    if ("JSXEscape" == kk.name || !kk.parent) return null;
                    kk = kk.parent
                  }
                }(Qk);
                if (Rk && "JSXOpenTag" == Rk.name && !/^\/?>|^<\//.test(wk.doc.sliceString(Yk, Yk + 2)) && (jk = bR(wk.doc, Rk, Yk))) return {
                  range: kk,
                  changes: {
                    from: Yk,
                    insert: `</${jk}>`
                  }
                }
              }
            }
            return {
              range: kk
            }
          }));
        return !Tk.changes.empty && (kk.dispatch([Qk, wk.update(Tk, {
          userEvent: "input.complete",
          scrollIntoView: !0
        })]), !0)
      }))
  },
  55324: (kk, Rk, jk) => {
    jk.d(Rk, {
      $: () => Ak,
      A: () => uk,
      B: () => IR,
      C: () => Wk,
      G: () => UR,
      J: () => ek,
      M: () => bk,
      N: () => Hk,
      P: () => tk,
      R: () => xk,
      S: () => hk,
      V: () => Zk,
      W: () => Fk,
      Z: () => sR,
      bb: () => KR,
      cb: () => Dk,
      d: () => lR,
      eb: () => Lk,
      g: () => Xk,
      j: () => Gk,
      k: () => pk,
      n: () => vR,
      p: () => Pk,
      r: () => zR,
      t: () => Uk,
      x: () => Vk
    });
    var rk, Yk = jk(55333),
      Qk = jk(55297),
      wk = jk(55306),
      Tk = jk(55336),
      ck = jk(55311);
    const yk = new Yk.k;

    function Uk(kk) {
      return Qk.s.define({
        combine: kk ? Rk => Rk.concat(kk) : void 0
      })
    }
    const Ak = new Yk.k;
    class Ck {
      constructor(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this.data = kk, this.name = rk, Qk.p.prototype.hasOwnProperty("tree") || Object.defineProperty(Qk.p.prototype, "tree", {
          get() {
            return Lk(this)
          }
        }), this.parser = Rk, this.extension = [ak.of(this), Qk.p.languageData.of(((kk, Rk, jk) => {
          let rk = Ek(kk, Rk, jk),
            Yk = rk.type.prop(yk);
          if (!Yk) return [];
          let Qk = kk.facet(Yk),
            wk = rk.type.prop(Ak);
          if (wk) {
            let Yk = rk.resolve(Rk - rk.from, jk);
            for (let Rk of wk)
              if (Rk.test(Yk, kk)) {
                let jk = kk.facet(Rk.facet);
                return "replace" == Rk.type ? jk : jk.concat(Qk)
              }
          }
          return Qk
        }))].concat(jk)
      }
      isActiveAt(kk, Rk) {
        return Ek(kk, Rk, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1).type.prop(yk) == this.data
      }
      findRegions(kk) {
        let Rk = kk.facet(ak);
        if ((null === Rk || void 0 === Rk ? void 0 : Rk.data) == this.data) return [{
          from: 0,
          to: kk.doc.length
        }];
        if (!Rk || !Rk.allowsNesting) return [];
        let jk = [],
          rk = (kk, Rk) => {
            if (kk.prop(yk) == this.data) return void jk.push({
              from: Rk,
              to: Rk + kk.length
            });
            let Qk = kk.prop(Yk.k.mounted);
            if (Qk) {
              if (Qk.tree.prop(yk) == this.data) {
                if (Qk.overlay)
                  for (let kk of Qk.overlay) jk.push({
                    from: kk.from + Rk,
                    to: kk.to + Rk
                  });
                else jk.push({
                  from: Rk,
                  to: Rk + kk.length
                });
                return
              }
              if (Qk.overlay) {
                let kk = jk.length;
                if (rk(Qk.tree, Qk.overlay[0].from + Rk), jk.length > kk) return
              }
            }
            for (let jk = 0; jk < kk.children.length; jk++) {
              let Qk = kk.children[jk];
              Qk instanceof Yk.B && rk(Qk, kk.positions[jk] + Rk)
            }
          };
        return rk(Lk(kk), 0), jk
      }
      get allowsNesting() {
        return !0
      }
    }

    function Ek(kk, Rk, jk) {
      let rk = kk.facet(ak),
        Qk = Lk(kk).topNode;
      if (!rk || rk.allowsNesting)
        for (let wk = Qk; wk; wk = wk.enter(Rk, jk, Yk.h.ExcludeBuffers | Yk.h.EnterBracketed)) wk.type.isTop && (Qk = wk);
      return Qk
    }
    Ck.setState = Qk.F.define();
    class Gk extends Ck {
      constructor(kk, Rk, jk) {
        super(kk, Rk, [], jk), this.parser = Rk
      }
      static define(kk) {
        let Rk = Uk(kk.languageData);
        return new Gk(Rk, kk.parser.configure({
          props: [yk.add((kk => kk.isTop ? Rk : void 0))]
        }), kk.name)
      }
      configure(kk, Rk) {
        return new Gk(this.data, this.parser.configure(kk), Rk || this.name)
      }
      get allowsNesting() {
        return this.parser.hasWrappers()
      }
    }

    function Lk(kk) {
      let Rk = kk.field(Ck.state, !1);
      return Rk ? Rk.tree : Yk.B.empty
    }

    function Dk(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk.doc.length;
      var jk;
      return (null === (jk = kk.field(Ck.state, !1)) || void 0 === jk ? void 0 : jk.context.isDone(Rk)) || !1
    }

    function bk(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk.viewport.to,
        jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        rk = function(kk, Rk) {
          let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
          var rk;
          let Yk = null === (rk = kk.field(Ck.state, !1)) || void 0 === rk ? void 0 : rk.context;
          if (!Yk) return null;
          let Qk = Yk.viewport;
          Yk.updateViewport({
            from: 0,
            to: Rk
          });
          let wk = Yk.isDone(Rk) || Yk.work(jk, Rk) ? Yk.tree : null;
          return Yk.updateViewport(Qk), wk
        }(kk.state, Rk, jk);
      return rk != Lk(kk.state) && kk.dispatch({}), !!rk
    }
    class Bk {
      constructor(kk) {
        this.doc = kk, this.cursorPos = 0, this.string = "", this.cursor = kk.iter()
      }
      get length() {
        return this.doc.length
      }
      syncTo(kk) {
        return this.string = this.cursor.next(kk - this.cursorPos).value, this.cursorPos = kk + this.string.length, this.cursorPos - this.string.length
      }
      chunk(kk) {
        return this.syncTo(kk), this.string
      }
      get lineChunks() {
        return !0
      }
      read(kk, Rk) {
        let jk = this.cursorPos - this.string.length;
        return kk < jk || Rk >= this.cursorPos ? this.doc.sliceString(kk, Rk) : this.string.slice(kk - jk, Rk - jk)
      }
    }
    let Ik = null;
    class dk {
      constructor(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          rk = arguments.length > 3 ? arguments[3] : void 0,
          Yk = arguments.length > 4 ? arguments[4] : void 0,
          Qk = arguments.length > 5 ? arguments[5] : void 0,
          wk = arguments.length > 6 ? arguments[6] : void 0,
          Tk = arguments.length > 7 ? arguments[7] : void 0;
        this.parser = kk, this.state = Rk, this.fragments = jk, this.tree = rk, this.treeLen = Yk, this.viewport = Qk, this.skipped = wk, this.scheduleOn = Tk, this.parse = null, this.tempSkipped = []
      }
      static create(kk, Rk, jk) {
        return new dk(kk, Rk, [], Yk.B.empty, 0, jk, [], null)
      }
      startParse() {
        return this.parser.startParse(new Bk(this.state.doc), this.fragments)
      }
      work(kk, Rk) {
        return null != Rk && Rk >= this.state.doc.length && (Rk = void 0), this.tree != Yk.B.empty && this.isDone(null !== Rk && void 0 !== Rk ? Rk : this.state.doc.length) ? (this.takeTree(), !0) : this.withContext((() => {
          var jk;
          if ("number" == typeof kk) {
            let Rk = Date.now() + kk;
            kk = () => Date.now() > Rk
          }
          for (this.parse || (this.parse = this.startParse()), null != Rk && (null == this.parse.stoppedAt || this.parse.stoppedAt > Rk) && Rk < this.state.doc.length && this.parse.stopAt(Rk);;) {
            let rk = this.parse.advance();
            if (rk) {
              if (this.fragments = this.withoutTempSkipped(Yk.y.addTree(rk, this.fragments, null != this.parse.stoppedAt)), this.treeLen = null !== (jk = this.parse.stoppedAt) && void 0 !== jk ? jk : this.state.doc.length, this.tree = rk, this.parse = null, !(this.treeLen < (null !== Rk && void 0 !== Rk ? Rk : this.state.doc.length))) return !0;
              this.parse = this.startParse()
            }
            if (kk()) return !1
          }
        }))
      }
      takeTree() {
        let kk, Rk;
        this.parse && (kk = this.parse.parsedPos) >= this.treeLen && ((null == this.parse.stoppedAt || this.parse.stoppedAt > kk) && this.parse.stopAt(kk), this.withContext((() => {
          for (; !(Rk = this.parse.advance()););
        })), this.treeLen = kk, this.tree = Rk, this.fragments = this.withoutTempSkipped(Yk.y.addTree(this.tree, this.fragments, !0)), this.parse = null)
      }
      withContext(kk) {
        let Rk = Ik;
        Ik = this;
        try {
          return kk()
        } finally {
          Ik = Rk
        }
      }
      withoutTempSkipped(kk) {
        for (let Rk; Rk = this.tempSkipped.pop();) kk = lk(kk, Rk.from, Rk.to);
        return kk
      }
      changes(kk, Rk) {
        let {
          fragments: jk,
          tree: rk,
          treeLen: Qk,
          viewport: wk,
          skipped: Tk
        } = this;
        if (this.takeTree(), !kk.empty) {
          let Rk = [];
          if (kk.iterChangedRanges(((kk, jk, rk, Yk) => Rk.push({
              fromA: kk,
              toA: jk,
              fromB: rk,
              toB: Yk
            }))), jk = Yk.y.applyChanges(jk, Rk), rk = Yk.B.empty, Qk = 0, wk = {
              from: kk.mapPos(wk.from, -1),
              to: kk.mapPos(wk.to, 1)
            }, this.skipped.length) {
            Tk = [];
            for (let Rk of this.skipped) {
              let jk = kk.mapPos(Rk.from, 1),
                rk = kk.mapPos(Rk.to, -1);
              jk < rk && Tk.push({
                from: jk,
                to: rk
              })
            }
          }
        }
        return new dk(this.parser, Rk, jk, rk, Qk, wk, Tk, this.scheduleOn)
      }
      updateViewport(kk) {
        if (this.viewport.from == kk.from && this.viewport.to == kk.to) return !1;
        this.viewport = kk;
        let Rk = this.skipped.length;
        for (let jk = 0; jk < this.skipped.length; jk++) {
          let {
            from: Rk,
            to: rk
          } = this.skipped[jk];
          Rk < kk.to && rk > kk.from && (this.fragments = lk(this.fragments, Rk, rk), this.skipped.splice(jk--, 1))
        }
        return !(this.skipped.length >= Rk) && (this.reset(), !0)
      }
      reset() {
        this.parse && (this.takeTree(), this.parse = null)
      }
      skipUntilInView(kk, Rk) {
        this.skipped.push({
          from: kk,
          to: Rk
        })
      }
      static getSkippingParser(kk) {
        return new class extends Yk.v {
          createParse(Rk, jk, rk) {
            let Qk = rk[0].from,
              wk = rk[rk.length - 1].to;
            return {
              parsedPos: Qk,
              advance() {
                let Rk = Ik;
                if (Rk) {
                  for (let kk of rk) Rk.tempSkipped.push(kk);
                  kk && (Rk.scheduleOn = Rk.scheduleOn ? Promise.all([Rk.scheduleOn, kk]) : kk)
                }
                return this.parsedPos = wk, new Yk.B(Yk.q.none, [], [], wk - Qk)
              },
              stoppedAt: null,
              stopAt() {}
            }
          }
        }
      }
      isDone(kk) {
        kk = Math.min(kk, this.state.doc.length);
        let Rk = this.fragments;
        return this.treeLen >= kk && Rk.length && 0 == Rk[0].from && Rk[0].to >= kk
      }
      static get() {
        return Ik
      }
    }

    function lk(kk, Rk, jk) {
      return Yk.y.applyChanges(kk, [{
        fromA: Rk,
        toA: jk,
        fromB: Rk,
        toB: jk
      }])
    }
    class Sk {
      constructor(kk) {
        this.context = kk, this.tree = kk.tree
      }
      apply(kk) {
        if (!kk.docChanged && this.tree == this.context.tree) return this;
        let Rk = this.context.changes(kk.changes, kk.state),
          jk = this.context.treeLen == kk.startState.doc.length ? void 0 : Math.max(kk.changes.mapPos(this.context.treeLen), Rk.viewport.to);
        return Rk.work(20, jk) || Rk.takeTree(), new Sk(Rk)
      }
      static init(kk) {
        let Rk = Math.min(3e3, kk.doc.length),
          jk = dk.create(kk.facet(ak).parser, kk, {
            from: 0,
            to: Rk
          });
        return jk.work(20, Rk) || jk.takeTree(), new Sk(jk)
      }
    }
    Ck.state = Qk.H.define({
      create: Sk.init,
      update(kk, Rk) {
        for (let jk of Rk.effects)
          if (jk.is(Ck.setState)) return jk.value;
        return Rk.startState.facet(ak) != Rk.state.facet(ak) ? Sk.init(Rk.state) : kk.apply(Rk)
      }
    });
    let qk = kk => {
      let Rk = setTimeout((() => kk()), 500);
      return () => clearTimeout(Rk)
    };
    "undefined" != typeof requestIdleCallback && (qk = kk => {
      let Rk = -1,
        jk = setTimeout((() => {
          Rk = requestIdleCallback(kk, {
            timeout: 400
          })
        }), 100);
      return () => Rk < 0 ? clearTimeout(jk) : cancelIdleCallback(Rk)
    });
    const nk = "undefined" != typeof navigator && (null === (rk = navigator.scheduling) || void 0 === rk ? void 0 : rk.isInputPending) ? () => navigator.scheduling.isInputPending() : null,
      Kk = wk.m.fromClass(class {
        constructor(kk) {
          this.view = kk, this.working = null, this.workScheduled = 0, this.chunkEnd = -1, this.chunkBudget = -1, this.work = this.work.bind(this), this.scheduleWork()
        }
        update(kk) {
          let Rk = this.view.state.field(Ck.state).context;
          (Rk.updateViewport(kk.view.viewport) || this.view.viewport.to > Rk.treeLen) && this.scheduleWork(), (kk.docChanged || kk.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()), this.checkAsyncSchedule(Rk)
        }
        scheduleWork() {
          if (this.working) return;
          let {
            state: kk
          } = this.view, Rk = kk.field(Ck.state);
          Rk.tree == Rk.context.tree && Rk.context.isDone(kk.doc.length) || (this.working = qk(this.work))
        }
        work(kk) {
          this.working = null;
          let Rk = Date.now();
          if (this.chunkEnd < Rk && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = Rk + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0) return;
          let {
            state: jk,
            viewport: {
              to: rk
            }
          } = this.view, Yk = jk.field(Ck.state);
          if (Yk.tree == Yk.context.tree && Yk.context.isDone(rk + 1e5)) return;
          let Qk = Date.now() + Math.min(this.chunkBudget, 100, kk && !nk ? Math.max(25, kk.timeRemaining() - 5) : 1e9),
            wk = Yk.context.treeLen < rk && jk.doc.length > rk + 1e3,
            Tk = Yk.context.work((() => nk && nk() || Date.now() > Qk), rk + (wk ? 0 : 1e5));
          this.chunkBudget -= Date.now() - Rk, (Tk || this.chunkBudget <= 0) && (Yk.context.takeTree(), this.view.dispatch({
            effects: Ck.setState.of(new Sk(Yk.context))
          })), this.chunkBudget > 0 && (!Tk || wk) && this.scheduleWork(), this.checkAsyncSchedule(Yk.context)
        }
        checkAsyncSchedule(kk) {
          kk.scheduleOn && (this.workScheduled++, kk.scheduleOn.then((() => this.scheduleWork())).catch((kk => (0, wk.O)(this.view.state, kk))).then((() => this.workScheduled--)), kk.scheduleOn = null)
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
      ak = Qk.s.define({
        combine: kk => kk.length ? kk[0] : null,
        enables: kk => [Ck.state, Kk, wk.h.contentAttributes.compute([kk], (Rk => {
          let jk = Rk.facet(kk);
          return jk && jk.name ? {
            "data-language": jk.name
          } : {}
        }))]
      });
    class pk {
      constructor(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        this.language = kk, this.support = Rk, this.extension = [kk, Rk]
      }
    }
    const zk = Qk.s.define(),
      Fk = Qk.s.define({
        combine: kk => {
          if (!kk.length) return "  ";
          let Rk = kk[0];
          if (!Rk || /\S/.test(Rk) || Array.from(Rk).some((kk => kk != Rk[0]))) throw new Error("Invalid indent unit: " + JSON.stringify(kk[0]));
          return Rk
        }
      });

    function Hk(kk) {
      let Rk = kk.facet(Fk);
      return 9 == Rk.charCodeAt(0) ? kk.tabSize * Rk.length : Rk.length
    }

    function Zk(kk, Rk) {
      let jk = "",
        rk = kk.tabSize,
        Yk = kk.facet(Fk)[0];
      if ("\t" == Yk) {
        for (; Rk >= rk;) jk += "\t", Rk -= rk;
        Yk = " "
      }
      for (let Qk = 0; Qk < Rk; Qk++) jk += Yk;
      return jk
    }

    function tk(kk, Rk) {
      kk instanceof Qk.p && (kk = new Xk(kk));
      for (let rk of kk.state.facet(zk)) {
        let jk = rk(kk, Rk);
        if (void 0 !== jk) return jk
      }
      let jk = Lk(kk.state);
      return jk.length >= Rk ? function(kk, Rk, jk) {
        let rk = Rk.resolveStack(jk),
          Yk = Rk.resolveInner(jk, -1).resolve(jk, 0).enterUnfinishedNodesBefore(jk);
        if (Yk != rk.node) {
          let kk = [];
          for (let Rk = Yk; Rk && !(Rk.from < rk.node.from || Rk.to > rk.node.to || Rk.from == rk.node.from && Rk.type == rk.node.type); Rk = Rk.parent) kk.push(Rk);
          for (let Rk = kk.length - 1; Rk >= 0; Rk--) rk = {
            node: kk[Rk],
            next: rk
          }
        }
        return Jk(rk, kk, jk)
      }(kk, jk, Rk) : null
    }
    class Xk {
      constructor(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.state = kk, this.options = Rk, this.unit = Hk(kk)
      }
      lineAt(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          jk = this.state.doc.lineAt(kk),
          {
            simulateBreak: rk,
            simulateDoubleBreak: Yk
          } = this.options;
        return null != rk && rk >= jk.from && rk <= jk.to ? Yk && rk == kk ? {
          text: "",
          from: kk
        } : (Rk < 0 ? rk < kk : rk <= kk) ? {
          text: jk.text.slice(rk - jk.from),
          from: rk
        } : {
          text: jk.text.slice(0, rk - jk.from),
          from: jk.from
        } : jk
      }
      textAfterPos(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        if (this.options.simulateDoubleBreak && kk == this.options.simulateBreak) return "";
        let {
          text: jk,
          from: rk
        } = this.lineAt(kk, Rk);
        return jk.slice(kk - rk, Math.min(jk.length, kk + 100 - rk))
      }
      column(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: jk,
            from: rk
          } = this.lineAt(kk, Rk),
          Yk = this.countColumn(jk, kk - rk),
          Qk = this.options.overrideIndentation ? this.options.overrideIndentation(rk) : -1;
        return Qk > -1 && (Yk += Qk - this.countColumn(jk, jk.search(/\S|$/))), Yk
      }
      countColumn(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk.length;
        return (0, Qk.V)(kk, this.state.tabSize, Rk)
      }
      lineIndent(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: jk,
            from: rk
          } = this.lineAt(kk, Rk),
          Yk = this.options.overrideIndentation;
        if (Yk) {
          let kk = Yk(rk);
          if (kk > -1) return kk
        }
        return this.countColumn(jk, jk.search(/\S|$/))
      }
      get simulatedBreak() {
        return this.options.simulateBreak || null
      }
    }
    const xk = new Yk.k;

    function Jk(kk, Rk, jk) {
      for (let rk = kk; rk; rk = rk.next) {
        let kk = Nk(rk.node);
        if (kk) return kk(fk.create(Rk, jk, rk))
      }
      return 0
    }

    function Nk(kk) {
      let Rk = kk.type.prop(xk);
      if (Rk) return Rk;
      let jk, rk = kk.firstChild;
      if (rk && (jk = rk.type.prop(Yk.k.closedBy))) {
        let Rk = kk.lastChild,
          rk = Rk && jk.indexOf(Rk.name) > -1;
        return kk => sk(kk, !0, 1, void 0, rk && ! function(kk) {
          return kk.pos == kk.options.simulateBreak && kk.options.simulateDoubleBreak
        }(kk) ? Rk.from : void 0)
      }
      return null == kk.parent ? vk : null
    }

    function vk() {
      return 0
    }
    class fk extends Xk {
      constructor(kk, Rk, jk) {
        super(kk.state, kk.options), this.base = kk, this.pos = Rk, this.context = jk
      }
      get node() {
        return this.context.node
      }
      static create(kk, Rk, jk) {
        return new fk(kk, Rk, jk)
      }
      get textAfter() {
        return this.textAfterPos(this.pos)
      }
      get baseIndent() {
        return this.baseIndentFor(this.node)
      }
      baseIndentFor(kk) {
        let Rk = this.state.doc.lineAt(kk.from);
        for (;;) {
          let jk = kk.resolve(Rk.from);
          for (; jk.parent && jk.parent.from == jk.from;) jk = jk.parent;
          if (ik(jk, kk)) break;
          Rk = this.state.doc.lineAt(jk.from)
        }
        return this.lineIndent(Rk.from)
      }
      continue () {
        return Jk(this.context.next, this.base, this.pos)
      }
    }

    function ik(kk, Rk) {
      for (let jk = Rk; jk; jk = jk.parent)
        if (kk == jk) return !0;
      return !1
    }

    function Vk(kk) {
      let {
        closing: Rk,
        align: jk = !0,
        units: rk = 1
      } = kk;
      return kk => sk(kk, jk, rk, Rk)
    }

    function sk(kk, Rk, jk, rk, Yk) {
      let Qk = kk.textAfter,
        wk = Qk.match(/^\s*/)[0].length,
        Tk = rk && Qk.slice(wk, wk + rk.length) == rk || Yk == kk.pos + wk,
        ck = Rk ? function(kk) {
          let Rk = kk.node,
            jk = Rk.childAfter(Rk.from),
            rk = Rk.lastChild;
          if (!jk) return null;
          let Yk = kk.options.simulateBreak,
            Qk = kk.state.doc.lineAt(jk.from),
            wk = null == Yk || Yk <= Qk.from ? Qk.to : Math.min(Qk.to, Yk);
          for (let Tk = jk.to;;) {
            let kk = Rk.childAfter(Tk);
            if (!kk || kk == rk) return null;
            if (!kk.type.isSkipped) {
              if (kk.from >= wk) return null;
              let Rk = /^ */.exec(Qk.text.slice(jk.to - Qk.from))[0].length;
              return {
                from: jk.from,
                to: jk.to + Rk
              }
            }
            Tk = kk.to
          }
        }(kk) : null;
      return ck ? Tk ? kk.column(ck.from) : kk.column(ck.to) : kk.baseIndent + (Tk ? 0 : kk.unit * jk)
    }
    const uk = kk => kk.baseIndent;

    function Pk() {
      let {
        except: kk,
        units: Rk = 1
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return jk => {
        let rk = kk && kk.test(jk.textAfter);
        return jk.baseIndent + (rk ? 0 : Rk * jk.unit)
      }
    }
    const mk = 200;

    function hk() {
      return Qk.p.transactionFilter.of((kk => {
        if (!kk.docChanged || !kk.isUserEvent("input.type") && !kk.isUserEvent("input.complete")) return kk;
        let Rk = kk.startState.languageDataAt("indentOnInput", kk.startState.selection.main.head);
        if (!Rk.length) return kk;
        let jk = kk.newDoc,
          {
            head: rk
          } = kk.newSelection.main,
          Yk = jk.lineAt(rk);
        if (rk > Yk.from + mk) return kk;
        let Qk = jk.sliceString(Yk.from, rk);
        if (!Rk.some((kk => kk.test(Qk)))) return kk;
        let {
          state: wk
        } = kk, Tk = -1, ck = [];
        for (let {
            head: yk
          }
          of wk.selection.AC) {
          let kk = wk.doc.lineAt(yk);
          if (kk.from == Tk) continue;
          Tk = kk.from;
          let Rk = tk(wk, kk.from);
          if (null == Rk) continue;
          let jk = /^\s*/.exec(kk.text)[0],
            rk = Zk(wk, Rk);
          jk != rk && ck.push({
            from: kk.from,
            to: kk.from + jk.length,
            insert: rk
          })
        }
        return ck.length ? [kk, {
          changes: ck,
          sequential: !0
        }] : kk
      }))
    }
    const gk = Qk.s.define(),
      ek = new Yk.k;

    function Wk(kk) {
      let Rk = kk.firstChild,
        jk = kk.lastChild;
      return Rk && Rk.to < jk.from ? {
        from: Rk.to,
        to: jk.type.isError ? kk.to : jk.from
      } : null
    }

    function Ok(kk) {
      let Rk = kk.lastChild;
      return Rk && Rk.to == kk.to && Rk.type.isError
    }

    function Mk(kk, Rk, jk) {
      for (let rk of kk.facet(gk)) {
        let Yk = rk(kk, Rk, jk);
        if (Yk) return Yk
      }
      return function(kk, Rk, jk) {
        let rk = Lk(kk);
        if (rk.length < jk) return null;
        let Yk = null;
        for (let Qk = rk.resolveStack(jk, 1); Qk; Qk = Qk.next) {
          let wk = Qk.node;
          if (wk.to <= jk || wk.from > jk) continue;
          if (Yk && wk.from < Rk) break;
          let Tk = wk.type.prop(ek);
          if (Tk && (wk.to < rk.length - 50 || rk.length == kk.doc.length || !Ok(wk))) {
            let rk = Tk(wk, kk);
            rk && rk.from <= jk && rk.from >= Rk && rk.to > jk && (Yk = rk)
          }
        }
        return Yk
      }(kk, Rk, jk)
    }

    function kR(kk, Rk) {
      let jk = Rk.mapPos(kk.from, 1),
        rk = Rk.mapPos(kk.to, -1);
      return jk >= rk ? void 0 : {
        from: jk,
        to: rk
      }
    }
    const RR = Qk.F.define({
        map: kR
      }),
      jR = Qk.F.define({
        map: kR
      });

    function rR(kk) {
      let Rk = [];
      for (let {
          head: jk
        }
        of kk.state.selection.AC) Rk.some((kk => kk.from <= jk && kk.to >= jk)) || Rk.push(kk.lineBlockAt(jk));
      return Rk
    }
    const YR = Qk.H.define({
      create: () => wk.c.none,
      update(kk, Rk) {
        Rk.isUserEvent("delete") && Rk.changes.iterChangedRanges(((Rk, jk) => kk = QR(kk, Rk, jk))), kk = kk.map(Rk.changes);
        for (let jk of Rk.effects)
          if (jk.is(RR) && !TR(kk, jk.value.from, jk.value.to)) {
            let {
              preparePlaceholder: rk
            } = Rk.state.facet(CR), Yk = rk ? wk.c.replace({
              widget: new DR(rk(Rk.state, jk.value))
            }) : LR;
            kk = kk.update({
              add: [Yk.range(jk.value.from, jk.value.to)]
            })
          } else jk.is(jR) && (kk = kk.update({
            filter: (kk, Rk) => jk.value.from != kk || jk.value.to != Rk,
            filterFrom: jk.value.from,
            filterTo: jk.value.to
          }));
        return Rk.selection && (kk = QR(kk, Rk.selection.main.head)), kk
      },
      provide: kk => wk.h.VR.from(kk),
      toJSON(kk, Rk) {
        let jk = [];
        return kk.between(0, Rk.doc.length, ((kk, Rk) => {
          jk.push(kk, Rk)
        })), jk
      },
      fromJSON(kk) {
        if (!Array.isArray(kk) || kk.length % 2) throw new RangeError("Invalid JSON for fold state");
        let Rk = [];
        for (let jk = 0; jk < kk.length;) {
          let rk = kk[jk++],
            Yk = kk[jk++];
          if ("number" != typeof rk || "number" != typeof Yk) throw new RangeError("Invalid JSON for fold state");
          Rk.push(LR.range(rk, Yk))
        }
        return wk.c.set(Rk, !0)
      }
    });

    function QR(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Rk,
        rk = !1;
      return kk.between(Rk, jk, ((kk, Yk) => {
        kk < jk && Yk > Rk && (rk = !0)
      })), rk ? kk.update({
        filterFrom: Rk,
        filterTo: jk,
        filter: (kk, rk) => kk >= jk || rk <= Rk
      }) : kk
    }

    function wR(kk, Rk, jk) {
      var rk;
      let Yk = null;
      return null === (rk = kk.field(YR, !1)) || void 0 === rk || rk.between(Rk, jk, ((kk, Rk) => {
        (!Yk || Yk.from > kk) && (Yk = {
          from: kk,
          to: Rk
        })
      })), Yk
    }

    function TR(kk, Rk, jk) {
      let rk = !1;
      return kk.between(Rk, Rk, ((kk, Yk) => {
        kk == Rk && Yk == jk && (rk = !0)
      })), rk
    }

    function cR(kk, Rk) {
      return kk.field(YR, !1) ? Rk : Rk.concat(Qk.F.appendConfig.of(ER()))
    }

    function yR(kk, Rk) {
      let jk = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
        rk = kk.state.doc.lineAt(Rk.from).number,
        Yk = kk.state.doc.lineAt(Rk.to).number;
      return wk.h.announce.of(`${kk.state.phrase(jk?"Folded lines":"Unfolded lines")} ${rk} ${kk.state.phrase("to")} ${Yk}.`)
    }
    const UR = [{
        key: "Ctrl-Shift-[",
        mac: "Cmd-Alt-[",
        run: kk => {
          for (let Rk of rR(kk)) {
            let jk = Mk(kk.state, Rk.from, Rk.to);
            if (jk) return kk.dispatch({
              effects: cR(kk.state, [RR.of(jk), yR(kk, jk)])
            }), !0
          }
          return !1
        }
      }, {
        key: "Ctrl-Shift-]",
        mac: "Cmd-Alt-]",
        run: kk => {
          if (!kk.state.field(YR, !1)) return !1;
          let Rk = [];
          for (let jk of rR(kk)) {
            let rk = wR(kk.state, jk.from, jk.to);
            rk && Rk.push(jR.of(rk), yR(kk, rk, !1))
          }
          return Rk.length && kk.dispatch({
            effects: Rk
          }), Rk.length > 0
        }
      }, {
        key: "Ctrl-Alt-[",
        run: kk => {
          let {
            state: Rk
          } = kk, jk = [];
          for (let rk = 0; rk < Rk.doc.length;) {
            let Yk = kk.lineBlockAt(rk),
              Qk = Mk(Rk, Yk.from, Yk.to);
            Qk && jk.push(RR.of(Qk)), rk = (Qk ? kk.lineBlockAt(Qk.to) : Yk).to + 1
          }
          return jk.length && kk.dispatch({
            effects: cR(kk.state, jk)
          }), !!jk.length
        }
      }, {
        key: "Ctrl-Alt-]",
        run: kk => {
          let Rk = kk.state.field(YR, !1);
          if (!Rk || !Rk.size) return !1;
          let jk = [];
          return Rk.between(0, kk.state.doc.length, ((kk, Rk) => {
            jk.push(jR.of({
              from: kk,
              to: Rk
            }))
          })), kk.dispatch({
            effects: jk
          }), !0
        }
      }],
      AR = {
        placeholderDOM: null,
        preparePlaceholder: null,
        placeholderText: "\u2026"
      },
      CR = Qk.s.define({
        combine: kk => (0, Qk.T)(kk, AR)
      });

    function ER(kk) {
      let Rk = [YR, dR];
      return kk && Rk.push(CR.of(kk)), Rk
    }

    function GR(kk, Rk) {
      let {
        state: jk
      } = kk, rk = jk.facet(CR), Yk = Rk => {
        let jk = kk.lineBlockAt(kk.posAtDOM(Rk.target)),
          rk = wR(kk.state, jk.from, jk.to);
        rk && kk.dispatch({
          effects: jR.of(rk)
        }), Rk.preventDefault()
      };
      if (rk.placeholderDOM) return rk.placeholderDOM(kk, Yk, Rk);
      let Qk = document.createElement("span");
      return Qk.textContent = rk.placeholderText, Qk.setAttribute("aria-label", jk.phrase("folded code")), Qk.title = jk.phrase("unfold"), Qk.className = "cm-foldPlaceholder", Qk.onclick = Yk, Qk
    }
    const LR = wk.c.replace({
      widget: new class extends wk.q {
        toDOM(kk) {
          return GR(kk, null)
        }
      }
    });
    class DR extends wk.q {
      constructor(kk) {
        super(), this.value = kk
      }
      eq(kk) {
        return this.value == kk.value
      }
      toDOM(kk) {
        return GR(kk, this.value)
      }
    }
    const bR = {
      openText: "\u2304",
      closedText: "\u203a",
      markerDOM: null,
      domEventHandlers: {},
      foldingChanged: () => !1
    };
    class BR extends wk.l {
      constructor(kk, Rk) {
        super(), this.config = kk, this.open = Rk
      }
      eq(kk) {
        return this.config == kk.config && this.open == kk.open
      }
      toDOM(kk) {
        if (this.config.markerDOM) return this.config.markerDOM(this.open);
        let Rk = document.createElement("span");
        return Rk.textContent = this.open ? this.config.openText : this.config.closedText, Rk.title = kk.state.phrase(this.open ? "Fold line" : "Unfold line"), Rk
      }
    }

    function IR() {
      let kk = {
          ...bR,
          ...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
        },
        Rk = new BR(kk, !0),
        jk = new BR(kk, !1),
        rk = wk.m.fromClass(class {
          constructor(kk) {
            this.from = kk.viewport.from, this.markers = this.buildMarkers(kk)
          }
          update(Rk) {
            (Rk.docChanged || Rk.viewportChanged || Rk.startState.facet(ak) != Rk.state.facet(ak) || Rk.startState.field(YR, !1) != Rk.state.field(YR, !1) || Lk(Rk.startState) != Lk(Rk.state) || kk.foldingChanged(Rk)) && (this.markers = this.buildMarkers(Rk.view))
          }
          buildMarkers(kk) {
            let rk = new Qk.y;
            for (let Yk of kk.viewportLineBlocks) {
              let Qk = wR(kk.state, Yk.from, Yk.to) ? jk : Mk(kk.state, Yk.from, Yk.to) ? Rk : null;
              Qk && rk.add(Yk.from, Yk.from, Qk)
            }
            return rk.finish()
          }
        }),
        {
          domEventHandlers: Yk
        } = kk;
      return [rk, (0, wk.y)({
        class: "cm-foldGutter",
        markers(kk) {
          var Rk;
          return (null === (Rk = kk.plugin(rk)) || void 0 === Rk ? void 0 : Rk.markers) || Qk.A.empty
        },
        initialSpacer: () => new BR(kk, !1),
        domEventHandlers: {
          ...Yk,
          click: (kk, Rk, jk) => {
            if (Yk.click && Yk.click(kk, Rk, jk)) return !0;
            let rk = wR(kk.state, Rk.from, Rk.to);
            if (rk) return kk.dispatch({
              effects: jR.of(rk)
            }), !0;
            let Qk = Mk(kk.state, Rk.from, Rk.to);
            return !!Qk && (kk.dispatch({
              effects: RR.of(Qk)
            }), !0)
          }
        }
      }), ER()]
    }
    const dR = wk.h.baseTheme({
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
    class lR {
      constructor(kk, Rk) {
        let jk;

        function rk(kk) {
          let Rk = ck.d.newName();
          return (jk || (jk = Object.create(null)))["." + Rk] = kk, Rk
        }
        this.specs = kk;
        const Yk = "string" == typeof Rk.all ? Rk.all : Rk.all ? rk(Rk.all) : void 0,
          Qk = Rk.scope;
        this.scope = Qk instanceof Ck ? kk => kk.prop(yk) == Qk.data : Qk ? kk => kk == Qk : void 0, this.style = (0, Tk.g)(kk.map((kk => ({
          tag: kk.tag,
          class: kk.class || rk(Object.assign({}, kk, {
            tag: null
          }))
        }))), {
          all: Yk
        }).style, this.module = jk ? new ck.d(jk) : null, this.themeType = Rk.themeType
      }
      static define(kk, Rk) {
        return new lR(kk, Rk || {})
      }
    }
    const SR = Qk.s.define(),
      qR = Qk.s.define({
        combine: kk => kk.length ? [kk[0]] : null
      });

    function nR(kk) {
      let Rk = kk.facet(SR);
      return Rk.length ? Rk : kk.facet(qR)
    }

    function KR(kk, Rk) {
      let jk, rk = [pR];
      return kk instanceof lR && (kk.module && rk.push(wk.h.styleModule.of(kk.module)), jk = kk.themeType), (null === Rk || void 0 === Rk ? void 0 : Rk.fallback) ? rk.push(qR.of(kk)) : jk ? rk.push(SR.computeN([wk.h.darkTheme], (Rk => Rk.facet(wk.h.darkTheme) == ("dark" == jk) ? [kk] : []))) : rk.push(SR.of(kk)), rk
    }
    class aR {
      constructor(kk) {
        this.markCache = Object.create(null), this.tree = Lk(kk.state), this.VR = this.buildDeco(kk, nR(kk.state)), this.decoratedTo = kk.viewport.to
      }
      update(kk) {
        let Rk = Lk(kk.state),
          jk = nR(kk.state),
          rk = jk != nR(kk.startState),
          {
            viewport: Yk
          } = kk.view,
          Qk = kk.changes.mapPos(this.decoratedTo, 1);
        Rk.length < Yk.to && !rk && Rk.type == this.tree.type && Qk >= Yk.to ? (this.VR = this.VR.map(kk.changes), this.decoratedTo = Qk) : (Rk != this.tree || kk.viewportChanged || rk) && (this.tree = Rk, this.VR = this.buildDeco(kk.view, jk), this.decoratedTo = Yk.to)
      }
      buildDeco(kk, Rk) {
        if (!Rk || !this.tree.length) return wk.c.none;
        let jk = new Qk.y;
        for (let {
            from: rk,
            to: Yk
          }
          of kk.hjk)(0, Tk.b)(this.tree, Rk, ((kk, Rk, rk) => {
          jk.add(kk, Rk, this.markCache[rk] || (this.markCache[rk] = wk.c.mark({
            class: rk
          })))
        }), rk, Yk);
        return jk.finish()
      }
    }
    const pR = Qk.v.high(wk.m.fromClass(aR, {
        VR: kk => kk.VR
      })),
      zR = lR.define([{
        tag: Tk.k.meta,
        color: "#404740"
      }, {
        tag: Tk.k.link,
        textDecoration: "underline"
      }, {
        tag: Tk.k.heading,
        textDecoration: "underline",
        fontWeight: "bold"
      }, {
        tag: Tk.k.emphasis,
        fontStyle: "italic"
      }, {
        tag: Tk.k.strong,
        fontWeight: "bold"
      }, {
        tag: Tk.k.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: Tk.k.keyword,
        color: "#708"
      }, {
        tag: [Tk.k.atom, Tk.k.bool, Tk.k.url, Tk.k.contentSeparator, Tk.k.labelName],
        color: "#219"
      }, {
        tag: [Tk.k.literal, Tk.k.inserted],
        color: "#164"
      }, {
        tag: [Tk.k.string, Tk.k.deleted],
        color: "#a11"
      }, {
        tag: [Tk.k.regexp, Tk.k.escape, Tk.k.special(Tk.k.string)],
        color: "#e40"
      }, {
        tag: Tk.k.definition(Tk.k.variableName),
        color: "#00f"
      }, {
        tag: Tk.k.local(Tk.k.variableName),
        color: "#30a"
      }, {
        tag: [Tk.k.typeName, Tk.k.namespace],
        color: "#085"
      }, {
        tag: Tk.k.className,
        color: "#167"
      }, {
        tag: [Tk.k.special(Tk.k.variableName), Tk.k.macroName],
        color: "#256"
      }, {
        tag: Tk.k.definition(Tk.k.propertyName),
        color: "#00c"
      }, {
        tag: Tk.k.comment,
        color: "#940"
      }, {
        tag: Tk.k.invalid,
        color: "#f00"
      }]),
      FR = wk.h.baseTheme({
        "&.cm-focused .cm-matchingBracket": {
          backgroundColor: "#328c8252"
        },
        "&.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#bb555544"
        }
      }),
      HR = 1e4,
      ZR = "()[]{}",
      oR = Qk.s.define({
        combine: kk => (0, Qk.T)(kk, {
          afterCursor: !0,
          brackets: ZR,
          maxScanDistance: HR,
          renderMatch: xR
        })
      }),
      tR = wk.c.mark({
        class: "cm-matchingBracket"
      }),
      XR = wk.c.mark({
        class: "cm-nonmatchingBracket"
      });

    function xR(kk) {
      let Rk = [],
        jk = kk.matched ? tR : XR;
      return Rk.push(jk.range(kk.start.from, kk.start.to)), kk.end && Rk.push(jk.range(kk.end.from, kk.end.to)), Rk
    }

    function JR(kk) {
      let Rk = [],
        jk = kk.facet(oR);
      for (let rk of kk.selection.AC) {
        if (!rk.empty) continue;
        let Yk = sR(kk, rk.head, -1, jk) || rk.head > 0 && sR(kk, rk.head - 1, 1, jk) || jk.afterCursor && (sR(kk, rk.head, 1, jk) || rk.head < kk.doc.length && sR(kk, rk.head + 1, -1, jk));
        Yk && (Rk = Rk.concat(jk.renderMatch(Yk, kk)))
      }
      return wk.c.set(Rk, !0)
    }
    const NR = [wk.m.fromClass(class {
      constructor(kk) {
        this.paused = !1, this.VR = JR(kk.state)
      }
      update(kk) {
        (kk.docChanged || kk.selectionSet || this.paused) && (kk.view.composing ? (this.VR = this.VR.map(kk.changes), this.paused = !0) : (this.VR = JR(kk.state), this.paused = !1))
      }
    }, {
      VR: kk => kk.VR
    }), FR];

    function vR() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [oR.of(kk), NR]
    }
    const fR = new Yk.k;

    function iR(kk, Rk, jk) {
      let rk = kk.prop(Rk < 0 ? Yk.k.openedBy : Yk.k.closedBy);
      if (rk) return rk;
      if (1 == kk.name.length) {
        let rk = jk.indexOf(kk.name);
        if (rk > -1 && rk % 2 == (Rk < 0 ? 1 : 0)) return [jk[rk + Rk]]
      }
      return null
    }

    function VR(kk) {
      let Rk = kk.type.prop(fR);
      return Rk ? Rk(kk.node) : kk
    }

    function sR(kk, Rk, jk) {
      let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        Yk = rk.maxScanDistance || HR,
        Qk = rk.brackets || ZR,
        wk = Lk(kk),
        Tk = wk.resolveInner(Rk, jk);
      for (let ck = Tk; ck; ck = ck.parent) {
        let rk = iR(ck.type, jk, Qk);
        if (rk && ck.from < ck.to) {
          let Yk = VR(ck);
          if (Yk && (jk > 0 ? Rk >= Yk.from && Rk < Yk.to : Rk > Yk.from && Rk <= Yk.to)) return uR(kk, Rk, jk, ck, Yk, rk, Qk)
        }
      }
      return function(kk, Rk, jk, rk, Yk, Qk, wk) {
        if (jk < 0 ? !Rk : Rk == kk.doc.length) return null;
        let Tk = jk < 0 ? kk.sliceDoc(Rk - 1, Rk) : kk.sliceDoc(Rk, Rk + 1),
          ck = wk.indexOf(Tk);
        if (ck < 0 || ck % 2 == 0 != jk > 0) return null;
        let yk = {
            from: jk < 0 ? Rk - 1 : Rk,
            to: jk > 0 ? Rk + 1 : Rk
          },
          Uk = kk.doc.iterRange(Rk, jk > 0 ? kk.doc.length : 0),
          Ak = 0;
        for (let Ck = 0; !Uk.next().done && Ck <= Qk;) {
          let kk = Uk.value;
          jk < 0 && (Ck += kk.length);
          let Qk = Rk + Ck * jk;
          for (let Rk = jk > 0 ? 0 : kk.length - 1, Tk = jk > 0 ? kk.length : -1; Rk != Tk; Rk += jk) {
            let Tk = wk.indexOf(kk[Rk]);
            if (!(Tk < 0 || rk.resolveInner(Qk + Rk, 1).type != Yk))
              if (Tk % 2 == 0 == jk > 0) Ak++;
              else {
                if (1 == Ak) return {
                  start: yk,
                  end: {
                    from: Qk + Rk,
                    to: Qk + Rk + 1
                  },
                  matched: Tk >> 1 == ck >> 1
                };
                Ak--
              }
          }
          jk > 0 && (Ck += kk.length)
        }
        return Uk.done ? {
          start: yk,
          matched: !1
        } : null
      }(kk, Rk, jk, wk, Tk.type, Yk, Qk)
    }

    function uR(kk, Rk, jk, rk, Yk, Qk, wk) {
      let Tk = rk.parent,
        ck = {
          from: Yk.from,
          to: Yk.to
        },
        yk = 0,
        Uk = null === Tk || void 0 === Tk ? void 0 : Tk.cursor();
      if (Uk && (jk < 0 ? Uk.childBefore(rk.from) : Uk.childAfter(rk.to)))
        do {
          if (jk < 0 ? Uk.to <= rk.from : Uk.from >= rk.to) {
            if (0 == yk && Qk.indexOf(Uk.type.name) > -1 && Uk.from < Uk.to) {
              let kk = VR(Uk);
              return {
                start: ck,
                end: kk ? {
                  from: kk.from,
                  to: kk.to
                } : void 0,
                matched: !0
              }
            }
            if (iR(Uk.type, jk, wk)) yk++;
            else if (iR(Uk.type, -jk, wk)) {
              if (0 == yk) {
                let kk = VR(Uk);
                return {
                  start: ck,
                  end: kk && kk.from < kk.to ? {
                    from: kk.from,
                    to: kk.to
                  } : void 0,
                  matched: !1
                }
              }
              yk--
            }
          }
        } while (jk < 0 ? Uk.prevSibling() : Uk.nextSibling());
      return {
        start: ck,
        matched: !1
      }
    }
    const PR = Object.create(null),
      mR = [Yk.q.none],
      hR = [],
      gR = Object.create(null),
      eR = Object.create(null);
    for (let [MR, kj] of [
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
      ]) eR[MR] = OR(PR, kj);

    function WR(kk, Rk) {
      hR.indexOf(kk) > -1 || (hR.push(kk), console.warn(Rk))
    }

    function OR(kk, Rk) {
      let jk = [];
      for (let Yk of Rk.split(" ")) {
        let Rk = [];
        for (let jk of Yk.split(".")) {
          let rk = kk[jk] || Tk.k[jk];
          rk ? "function" == typeof rk ? Rk.length ? Rk = Rk.map(rk) : WR(jk, `Modifier ${jk} used at start of tag`) : Rk.length ? WR(jk, `Tag ${jk} used as modifier`) : Rk = Array.isArray(rk) ? rk : [rk] : WR(jk, `Unknown highlighting tag ${jk}`)
        }
        for (let kk of Rk) jk.push(kk)
      }
      if (!jk.length) return 0;
      let rk = Rk.replace(/ /g, "_"),
        Qk = rk + " " + jk.map((kk => kk.id)),
        wk = gR[Qk];
      if (wk) return wk.id;
      let ck = gR[Qk] = Yk.q.define({
        id: mR.length,
        name: rk,
        props: [(0, Tk.d)({
          [rk]: jk
        })]
      });
      return mR.push(ck), ck.id
    }
    wk.g.RTL, wk.g.LTR
  },
  55362: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Ik,
      d: () => qk
    });
    var rk = jk(55306),
      Yk = jk(55297),
      Qk = jk(55319);
    class wk {
      constructor(kk, Rk, jk) {
        this.from = kk, this.to = Rk, this.diagnostic = jk
      }
    }
    class Tk {
      constructor(kk, Rk, jk) {
        this.diagnostics = kk, this.panel = Rk, this.selected = jk
      }
      static init(kk, Rk, jk) {
        let Qk = jk.facet(lk).markerFilter;
        Qk && (kk = Qk(kk, jk));
        let wk = kk.slice().sort(((kk, Rk) => kk.from - Rk.from || kk.to - Rk.to)),
          yk = new Yk.y,
          Uk = [],
          Ak = 0,
          Ck = jk.doc.iter(),
          Ek = 0,
          Gk = jk.doc.length;
        for (let Yk = 0;;) {
          let kk, Rk, jk = Yk == wk.length ? null : wk[Yk];
          if (!jk && !Uk.length) break;
          if (Uk.length) kk = Ak, Rk = Uk.reduce(((kk, Rk) => Math.min(kk, Rk.to)), jk && jk.from > kk ? jk.from : 1e8);
          else {
            if (kk = jk.from, kk > Gk) break;
            Rk = jk.to, Uk.push(jk), Yk++
          }
          for (; Yk < wk.length;) {
            let jk = wk[Yk];
            if (jk.from != kk || !(jk.to > jk.from || jk.to == kk)) {
              Rk = Math.min(jk.from, Rk);
              break
            }
            Uk.push(jk), Yk++, Rk = Math.min(jk.to, Rk)
          }
          Rk = Math.min(Rk, Gk);
          let Qk = !1;
          if (Uk.some((jk => jk.from == kk && (jk.to == Rk || Rk == Gk))) && (Qk = kk == Rk, !Qk && Rk - kk < 10)) {
            let jk = kk - (Ek + Ck.value.length);
            jk > 0 && (Ck.next(jk), Ek = kk);
            for (let rk = kk;;) {
              if (rk >= Rk) {
                Qk = !0;
                break
              }
              if (!Ck.lineBreak && Ek + Ck.value.length > rk) break;
              rk = Ek + Ck.value.length, Ek += Ck.value.length, Ck.next()
            }
          }
          let Tk = Xk(Uk);
          if (Qk) yk.add(kk, kk, rk.c.widget({
            widget: new ak(Tk),
            diagnostics: Uk.slice()
          }));
          else {
            let jk = Uk.reduce(((kk, Rk) => Rk.markClass ? kk + " " + Rk.markClass : kk), "");
            yk.add(kk, Rk, rk.c.mark({
              class: "cm-lintRange cm-lintRange-" + Tk + jk,
              diagnostics: Uk.slice(),
              inclusiveEnd: Uk.some((kk => kk.to > Rk))
            }))
          }
          if (Ak = Rk, Ak == Gk) break;
          for (let rk = 0; rk < Uk.length; rk++) Uk[rk].to <= Ak && Uk.splice(rk--, 1)
        }
        let Lk = yk.finish();
        return new Tk(Lk, Rk, ck(Lk))
      }
    }

    function ck(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        rk = null;
      return kk.between(jk, 1e9, ((kk, jk, Yk) => {
        let {
          spec: Qk
        } = Yk;
        if (!(Rk && Qk.diagnostics.indexOf(Rk) < 0))
          if (rk) {
            if (Qk.diagnostics.indexOf(rk.diagnostic) < 0) return !1;
            rk = new wk(rk.from, jk, rk.diagnostic)
          } else rk = new wk(kk, jk, Rk || Qk.diagnostics[0])
      })), rk
    }

    function yk(kk, Rk) {
      let jk = Rk.pos,
        rk = Rk.end || jk,
        Yk = kk.state.facet(lk).hideOn(kk, jk, rk);
      if (null != Yk) return Yk;
      let Qk = kk.startState.doc.lineAt(Rk.pos);
      return !(!kk.effects.some((kk => kk.is(Ak))) && !kk.changes.touchesRange(Qk.from, Math.max(Qk.to, rk)))
    }

    function Uk(kk, Rk) {
      return kk.field(Gk, !1) ? Rk : Rk.concat(Yk.F.appendConfig.of(xk))
    }
    const Ak = Yk.F.define(),
      Ck = Yk.F.define(),
      Ek = Yk.F.define(),
      Gk = Yk.H.define({
        create: () => new Tk(rk.c.none, null, null),
        update(kk, Rk) {
          if (Rk.docChanged && kk.diagnostics.size) {
            let jk = kk.diagnostics.map(Rk.changes),
              rk = null,
              Yk = kk.panel;
            if (kk.selected) {
              let Yk = Rk.changes.mapPos(kk.selected.from, 1);
              rk = ck(jk, kk.selected.diagnostic, Yk) || ck(jk, null, Yk)
            }!jk.size && Yk && Rk.state.facet(lk).autoPanel && (Yk = null), kk = new Tk(jk, Yk, rk)
          }
          for (let jk of Rk.effects)
            if (jk.is(Ak)) {
              let rk = Rk.state.facet(lk).autoPanel ? jk.value.length ? zk.open : null : kk.panel;
              kk = Tk.init(jk.value, rk, Rk.state)
            } else jk.is(Ck) ? kk = new Tk(kk.diagnostics, jk.value ? zk.open : null, kk.selected) : jk.is(Ek) && (kk = new Tk(kk.diagnostics, kk.panel, jk.value));
          return kk
        },
        provide: kk => [rk._.from(kk, (kk => kk.panel)), rk.h.VR.from(kk, (kk => kk.diagnostics))]
      });
    const Lk = rk.c.mark({
      class: "cm-lintRange cm-lintRange-active"
    });

    function Dk(kk, Rk, jk) {
      let rk, {
          diagnostics: Yk
        } = kk.state.field(Gk),
        Qk = -1,
        wk = -1;
      Yk.between(Rk - (jk < 0 ? 1 : 0), Rk + (jk > 0 ? 1 : 0), ((kk, Yk, Tk) => {
        let {
          spec: ck
        } = Tk;
        if (Rk >= kk && Rk <= Yk && (kk == Yk || (Rk > kk || jk > 0) && (Rk < Yk || jk < 0))) return rk = ck.diagnostics, Qk = kk, wk = Yk, !1
      }));
      let Tk = kk.state.facet(lk).tooltipFilter;
      return rk && Tk && (rk = Tk(rk, kk.state)), rk ? {
        pos: Qk,
        end: wk,
        above: kk.state.doc.lineAt(Qk).to < wk,
        create: () => ({
          dom: bk(kk, rk)
        })
      } : null
    }

    function bk(kk, Rk) {
      return (0, Qk.d)("ul", {
        class: "cm-tooltip-lint"
      }, Rk.map((Rk => Kk(kk, Rk, !1))))
    }
    const Bk = kk => {
        let Rk = kk.state.field(Gk, !1);
        return !(!Rk || !Rk.panel) && (kk.dispatch({
          effects: Ck.of(!1)
        }), !0)
      },
      Ik = [{
        key: "Mod-Shift-m",
        run: kk => {
          let Rk = kk.state.field(Gk, !1);
          Rk && Rk.panel || kk.dispatch({
            effects: Uk(kk.state, [Ck.of(!0)])
          });
          let jk = (0, rk.u)(kk, zk.open);
          return jk && jk.dom.querySelector(".cm-panel-lint ul").focus(), !0
        },
        preventDefault: !0
      }, {
        key: "F8",
        run: kk => {
          let Rk = kk.state.field(Gk, !1);
          if (!Rk) return !1;
          let jk = kk.state.selection.main,
            rk = ck(Rk.diagnostics, null, jk.to + 1);
          return !(!rk && (rk = ck(Rk.diagnostics, null, 0), !rk || rk.from == jk.from && rk.to == jk.to)) && (kk.dispatch({
            selection: {
              anchor: rk.from,
              head: rk.to
            },
            scrollIntoView: !0
          }), !0)
        }
      }],
      dk = rk.m.fromClass(class {
        constructor(kk) {
          this.view = kk, this.timeout = -1, this.set = !0;
          let {
            delay: Rk
          } = kk.state.facet(lk);
          this.lintTime = Date.now() + Rk, this.run = this.run.bind(this), this.timeout = setTimeout(this.run, Rk)
        }
        run() {
          clearTimeout(this.timeout);
          let kk = Date.now();
          if (kk < this.lintTime - 10) this.timeout = setTimeout(this.run, this.lintTime - kk);
          else {
            this.set = !1;
            let {
              state: kk
            } = this.view, {
              sources: Rk
            } = kk.facet(lk);
            Rk.length && function(kk, Rk, jk) {
              let rk = [],
                Yk = -1;
              for (let Qk of kk) Qk.then((jk => {
                rk.push(jk), clearTimeout(Yk), rk.length == kk.length ? Rk(rk) : Yk = setTimeout((() => Rk(rk)), 200)
              }), jk)
            }(Rk.map((kk => Promise.resolve(kk(this.view)))), (Rk => {
              this.view.state.doc == kk.doc && this.view.dispatch(function(kk, Rk) {
                return {
                  effects: Uk(kk, [Ak.of(Rk)])
                }
              }(this.view.state, Rk.reduce(((kk, Rk) => kk.concat(Rk)))))
            }), (kk => {
              (0, rk.O)(this.view.state, kk)
            }))
          }
        }
        update(kk) {
          let Rk = kk.state.facet(lk);
          (kk.docChanged || Rk != kk.startState.facet(lk) || Rk.needsRefresh && Rk.needsRefresh(kk)) && (this.lintTime = Date.now() + Rk.delay, this.set || (this.set = !0, this.timeout = setTimeout(this.run, Rk.delay)))
        }
        force() {
          this.set && (this.lintTime = Date.now(), this.run())
        }
        destroy() {
          clearTimeout(this.timeout)
        }
      });
    const lk = Yk.s.define({
      combine: kk => ({
        sources: kk.map((kk => kk.source)).filter((kk => null != kk)),
        ...(0, Yk.T)(kk.map((kk => kk.config)), {
          delay: 750,
          markerFilter: null,
          tooltipFilter: null,
          needsRefresh: null,
          hideOn: () => null
        }, {
          delay: Math.max,
          markerFilter: Sk,
          tooltipFilter: Sk,
          needsRefresh: (kk, Rk) => kk ? Rk ? jk => kk(jk) || Rk(jk) : kk : Rk,
          hideOn: (kk, Rk) => kk ? Rk ? (jk, rk, Yk) => kk(jk, rk, Yk) || Rk(jk, rk, Yk) : kk : Rk,
          autoPanel: (kk, Rk) => kk || Rk
        })
      })
    });

    function Sk(kk, Rk) {
      return kk ? Rk ? (jk, rk) => Rk(kk(jk, rk), rk) : kk : Rk
    }

    function qk(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return [lk.of({
        source: kk,
        config: Rk
      }), dk, xk]
    }

    function nk(kk) {
      let Rk = [];
      if (kk) kk: for (let {
          name: jk
        }
        of kk) {
        for (let kk = 0; kk < jk.length; kk++) {
          let rk = jk[kk];
          if (/[a-zA-Z]/.test(rk) && !Rk.some((kk => kk.toLowerCase() == rk.toLowerCase()))) {
            Rk.push(rk);
            continue kk
          }
        }
        Rk.push("")
      }
      return Rk
    }

    function Kk(kk, Rk, jk) {
      var rk;
      let Yk = jk ? nk(Rk.actions) : [];
      return (0, Qk.d)("li", {
        class: "cm-diagnostic cm-diagnostic-" + Rk.severity
      }, (0, Qk.d)("span", {
        class: "cm-diagnosticText"
      }, Rk.renderMessage ? Rk.renderMessage(kk) : Rk.message), null === (rk = Rk.actions) || void 0 === rk ? void 0 : rk.map(((jk, rk) => {
        let wk = !1,
          Tk = rk => {
            if (rk.preventDefault(), wk) return;
            wk = !0;
            let Yk = ck(kk.state.field(Gk).diagnostics, Rk);
            Yk && jk.apply(kk, Yk.from, Yk.to)
          },
          {
            name: yk
          } = jk,
          Uk = Yk[rk] ? yk.indexOf(Yk[rk]) : -1,
          Ak = Uk < 0 ? yk : [yk.slice(0, Uk), (0, Qk.d)("u", yk.slice(Uk, Uk + 1)), yk.slice(Uk + 1)],
          Ck = jk.markClass ? " " + jk.markClass : "";
        return (0, Qk.d)("button", {
          type: "button",
          class: "cm-diagnosticAction" + Ck,
          onclick: Tk,
          onmousedown: Tk,
          "aria-label": ` Action: ${yk}${Uk<0?"":` (access key "${Yk[rk]})"`}.`
        }, Ak)
      })), Rk.source && (0, Qk.d)("div", {
        class: "cm-diagnosticSource"
      }, Rk.source))
    }
    class ak extends rk.q {
      constructor(kk) {
        super(), this.sev = kk
      }
      eq(kk) {
        return kk.sev == this.sev
      }
      toDOM() {
        return (0, Qk.d)("span", {
          class: "cm-lintPoint cm-lintPoint-" + this.sev
        })
      }
    }
    class pk {
      constructor(kk, Rk) {
        this.diagnostic = Rk, this.id = "item_" + Math.floor(4294967295 * Math.random()).toString(16), this.dom = Kk(kk, Rk, !0), this.dom.id = this.id, this.dom.setAttribute("role", "option")
      }
    }
    class zk {
      constructor(kk) {
        this.view = kk, this.items = [];
        this.list = (0, Qk.d)("ul", {
          tabIndex: 0,
          role: "listbox",
          "aria-label": this.view.state.phrase("Diagnostics"),
          onkeydown: Rk => {
            if (!(Rk.ctrlKey || Rk.altKey || Rk.metaKey)) {
              if (27 == Rk.keyCode) Bk(this.view), this.view.focus();
              else if (38 == Rk.keyCode || 33 == Rk.keyCode) this.moveSelection((this.selectedIndex - 1 + this.items.length) % this.items.length);
              else if (40 == Rk.keyCode || 34 == Rk.keyCode) this.moveSelection((this.selectedIndex + 1) % this.items.length);
              else if (36 == Rk.keyCode) this.moveSelection(0);
              else if (35 == Rk.keyCode) this.moveSelection(this.items.length - 1);
              else if (13 == Rk.keyCode) this.view.focus();
              else {
                if (!(Rk.keyCode >= 65 && Rk.keyCode <= 90 && this.selectedIndex >= 0)) return;
                {
                  let {
                    diagnostic: jk
                  } = this.items[this.selectedIndex], rk = nk(jk.actions);
                  for (let Yk = 0; Yk < rk.length; Yk++)
                    if (rk[Yk].toUpperCase().charCodeAt(0) == Rk.keyCode) {
                      let Rk = ck(this.view.state.field(Gk).diagnostics, jk);
                      Rk && jk.actions[Yk].apply(kk, Rk.from, Rk.to)
                    }
                }
              }
              Rk.preventDefault()
            }
          },
          onclick: kk => {
            for (let Rk = 0; Rk < this.items.length; Rk++) this.items[Rk].dom.contains(kk.target) && this.moveSelection(Rk)
          }
        }), this.dom = (0, Qk.d)("div", {
          class: "cm-panel-lint"
        }, this.list, (0, Qk.d)("button", {
          type: "button",
          name: "close",
          "aria-label": this.view.state.phrase("close"),
          onclick: () => Bk(this.view)
        }, "\xd7")), this.update()
      }
      get selectedIndex() {
        let kk = this.view.state.field(Gk).selected;
        if (!kk) return -1;
        for (let Rk = 0; Rk < this.items.length; Rk++)
          if (this.items[Rk].diagnostic == kk.diagnostic) return Rk;
        return -1
      }
      update() {
        let {
          diagnostics: kk,
          selected: Rk
        } = this.view.state.field(Gk), jk = 0, rk = !1, Yk = null, Qk = new Set;
        for (kk.between(0, this.view.state.doc.length, ((kk, wk, Tk) => {
            let {
              spec: ck
            } = Tk;
            for (let yk of ck.diagnostics) {
              if (Qk.has(yk)) continue;
              Qk.add(yk);
              let kk, wk = -1;
              for (let Rk = jk; Rk < this.items.length; Rk++)
                if (this.items[Rk].diagnostic == yk) {
                  wk = Rk;
                  break
                } wk < 0 ? (kk = new pk(this.view, yk), this.items.splice(jk, 0, kk), rk = !0) : (kk = this.items[wk], wk > jk && (this.items.splice(jk, wk - jk), rk = !0)), Rk && kk.diagnostic == Rk.diagnostic ? kk.dom.hasAttribute("aria-selected") || (kk.dom.setAttribute("aria-selected", "true"), Yk = kk) : kk.dom.hasAttribute("aria-selected") && kk.dom.removeAttribute("aria-selected"), jk++
            }
          })); jk < this.items.length && !(1 == this.items.length && this.items[0].diagnostic.from < 0);) rk = !0, this.items.pop();
        0 == this.items.length && (this.items.push(new pk(this.view, {
          from: -1,
          to: -1,
          severity: "info",
          message: this.view.state.phrase("No diagnostics")
        })), rk = !0), Yk ? (this.list.setAttribute("aria-activedescendant", Yk.id), this.view.requestMeasure({
          key: this,
          read: () => ({
            sel: Yk.dom.getBoundingClientRect(),
            panel: this.list.getBoundingClientRect()
          }),
          write: kk => {
            let {
              sel: Rk,
              panel: jk
            } = kk, rk = jk.height / this.list.offsetHeight;
            Rk.top < jk.top ? this.list.scrollTop -= (jk.top - Rk.top) / rk : Rk.bottom > jk.bottom && (this.list.scrollTop += (Rk.bottom - jk.bottom) / rk)
          }
        })) : this.selectedIndex < 0 && this.list.removeAttribute("aria-activedescendant"), rk && this.sync()
      }
      sync() {
        let kk = this.list.firstChild;

        function Rk() {
          let Rk = kk;
          kk = Rk.nextSibling, Rk.remove()
        }
        for (let jk of this.items)
          if (jk.dom.parentNode == this.list) {
            for (; kk != jk.dom;) Rk();
            kk = jk.dom.nextSibling
          } else this.list.insertBefore(jk.dom, kk);
        for (; kk;) Rk()
      }
      moveSelection(kk) {
        if (this.selectedIndex < 0) return;
        let Rk = ck(this.view.state.field(Gk).diagnostics, this.items[kk].diagnostic);
        Rk && this.view.dispatch({
          selection: {
            anchor: Rk.from,
            head: Rk.to
          },
          scrollIntoView: !0,
          effects: Ek.of(Rk)
        })
      }
      static open(kk) {
        return new zk(kk)
      }
    }

    function Fk(kk) {
      return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${arguments.length>1&&void 0!==arguments[1]?arguments[1]:'viewBox="0 0 40 40"'}>${encodeURIComponent(kk)}</svg>')`
    }

    function Hk(kk) {
      return Fk(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${kk}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"')
    }
    const Zk = rk.h.baseTheme({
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
        backgroundImage: Hk("#d11")
      },
      ".cm-lintRange-warning": {
        backgroundImage: Hk("orange")
      },
      ".cm-lintRange-info": {
        backgroundImage: Hk("#999")
      },
      ".cm-lintRange-hint": {
        backgroundImage: Hk("#66d")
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

    function tk(kk) {
      return "error" == kk ? 4 : "warning" == kk ? 3 : "info" == kk ? 2 : 1
    }

    function Xk(kk) {
      let Rk = "hint",
        jk = 1;
      for (let rk of kk) {
        let kk = tk(rk.severity);
        kk > jk && (jk = kk, Rk = rk.severity)
      }
      return Rk
    }
    rk.l;
    const xk = [Gk, rk.h.VR.compute([Gk], (kk => {
      let {
        selected: Rk,
        panel: jk
      } = kk.field(Gk);
      return Rk && jk && Rk.from != Rk.to ? rk.c.set([Lk.range(Rk.from, Rk.to)]) : rk.c.none
    })), (0, rk.J)(Dk, {
      hideOn: yk
    }), Zk]
  },
  55354: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Mk,
      f: () => bk,
      j: () => kR
    });
    var rk = jk(55306),
      Yk = jk(55297),
      Qk = jk(55319);
    const wk = "function" == typeof String.prototype.normalize ? kk => kk.normalize("NFKD") : kk => kk;
    class Tk {
      constructor(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : kk.length,
          Yk = arguments.length > 4 ? arguments[4] : void 0,
          Qk = arguments.length > 5 ? arguments[5] : void 0;
        this.test = Qk, this.value = {
          from: 0,
          to: 0
        }, this.done = !1, this.matches = [], this.buffer = "", this.bufferPos = 0, this.iter = kk.iterRange(jk, rk), this.bufferStart = jk, this.normalize = Yk ? kk => Yk(wk(kk)) : wk, this.query = this.normalize(Rk)
      }
      peek() {
        if (this.bufferPos == this.buffer.length) {
          if (this.bufferStart += this.buffer.length, this.iter.next(), this.iter.done) return -1;
          this.bufferPos = 0, this.buffer = this.iter.value
        }
        return (0, Yk.O)(this.buffer, this.bufferPos)
      }
      next() {
        for (; this.matches.length;) this.matches.pop();
        return this.nextOverlapping()
      }
      nextOverlapping() {
        for (;;) {
          let kk = this.peek();
          if (kk < 0) return this.done = !0, this;
          let Rk = (0, Yk.cb)(kk),
            jk = this.bufferStart + this.bufferPos;
          this.bufferPos += (0, Yk.R)(kk);
          let rk = this.normalize(Rk);
          if (rk.length)
            for (let Yk = 0, Qk = jk;; Yk++) {
              let kk = rk.charCodeAt(Yk),
                wk = this.match(kk, Qk, this.bufferPos + this.bufferStart);
              if (Yk == rk.length - 1) {
                if (wk) return this.value = wk, this;
                break
              }
              Qk == jk && Yk < Rk.length && Rk.charCodeAt(Yk) == kk && Qk++
            }
        }
      }
      match(kk, Rk, jk) {
        let rk = null;
        for (let Yk = 0; Yk < this.matches.length; Yk += 2) {
          let Rk = this.matches[Yk],
            Qk = !1;
          this.query.charCodeAt(Rk) == kk && (Rk == this.query.length - 1 ? rk = {
            from: this.matches[Yk + 1],
            to: jk
          } : (this.matches[Yk]++, Qk = !0)), Qk || (this.matches.splice(Yk, 2), Yk -= 2)
        }
        return this.query.charCodeAt(0) == kk && (1 == this.query.length ? rk = {
          from: Rk,
          to: jk
        } : this.matches.push(1, Rk)), rk && this.test && !this.test(rk.from, rk.to, this.buffer, this.bufferStart) && (rk = null), rk
      }
    }
    "undefined" != typeof Symbol && (Tk.prototype[Symbol.iterator] = function() {
      return this
    });
    const ck = {
        from: -1,
        to: -1,
        match: /.*/.exec("")
      },
      yk = "gm" + (null == /x/.unicode ? "" : "u");
    class Uk {
      constructor(kk, Rk, jk) {
        let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Yk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : kk.length;
        if (this.text = kk, this.to = Yk, this.curLine = "", this.done = !1, this.value = ck, /\\[sWDnr]|\n|\r|\[\^/.test(Rk)) return new Ek(kk, Rk, jk, rk, Yk);
        this.re = new RegExp(Rk, yk + ((null === jk || void 0 === jk ? void 0 : jk.ignoreCase) ? "i" : "")), this.test = null === jk || void 0 === jk ? void 0 : jk.test, this.iter = kk.iter();
        let Qk = kk.lineAt(rk);
        this.curLineStart = Qk.from, this.matchPos = Gk(kk, rk), this.getLine(this.curLineStart)
      }
      getLine(kk) {
        this.iter.next(kk), this.iter.lineBreak ? this.curLine = "" : (this.curLine = this.iter.value, this.curLineStart + this.curLine.length > this.to && (this.curLine = this.curLine.slice(0, this.to - this.curLineStart)), this.iter.next())
      }
      nextLine() {
        this.curLineStart = this.curLineStart + this.curLine.length + 1, this.curLineStart > this.to ? this.curLine = "" : this.getLine(0)
      }
      next() {
        for (let kk = this.matchPos - this.curLineStart;;) {
          this.re.lastIndex = kk;
          let Rk = this.matchPos <= this.to && this.re.exec(this.curLine);
          if (Rk) {
            let jk = this.curLineStart + Rk.index,
              rk = jk + Rk[0].length;
            if (this.matchPos = Gk(this.text, rk + (jk == rk ? 1 : 0)), jk == this.curLineStart + this.curLine.length && this.nextLine(), (jk < rk || jk > this.value.to) && (!this.test || this.test(jk, rk, Rk))) return this.value = {
              from: jk,
              to: rk,
              match: Rk
            }, this;
            kk = this.matchPos - this.curLineStart
          } else {
            if (!(this.curLineStart + this.curLine.length < this.to)) return this.done = !0, this;
            this.nextLine(), kk = 0
          }
        }
      }
    }
    const Ak = new WeakMap;
    class Ck {
      constructor(kk, Rk) {
        this.from = kk, this.text = Rk
      }
      get to() {
        return this.from + this.text.length
      }
      static get(kk, Rk, jk) {
        let rk = Ak.get(kk);
        if (!rk || rk.from >= jk || rk.to <= Rk) {
          let rk = new Ck(Rk, kk.sliceString(Rk, jk));
          return Ak.set(kk, rk), rk
        }
        if (rk.from == Rk && rk.to == jk) return rk;
        let {
          text: Yk,
          from: Qk
        } = rk;
        return Qk > Rk && (Yk = kk.sliceString(Rk, Qk) + Yk, Qk = Rk), rk.to < jk && (Yk += kk.sliceString(rk.to, jk)), Ak.set(kk, new Ck(Qk, Yk)), new Ck(Rk, Yk.slice(Rk - Qk, jk - Qk))
      }
    }
    class Ek {
      constructor(kk, Rk, jk, rk, Yk) {
        this.text = kk, this.to = Yk, this.done = !1, this.value = ck, this.matchPos = Gk(kk, rk), this.re = new RegExp(Rk, yk + ((null === jk || void 0 === jk ? void 0 : jk.ignoreCase) ? "i" : "")), this.test = null === jk || void 0 === jk ? void 0 : jk.test, this.flat = Ck.get(kk, rk, this.chunkEnd(rk + 5e3))
      }
      chunkEnd(kk) {
        return kk >= this.to ? this.to : this.text.lineAt(kk).to
      }
      next() {
        for (;;) {
          let kk = this.re.lastIndex = this.matchPos - this.flat.from,
            Rk = this.re.exec(this.flat.text);
          if (Rk && !Rk[0] && Rk.index == kk && (this.re.lastIndex = kk + 1, Rk = this.re.exec(this.flat.text)), Rk) {
            let kk = this.flat.from + Rk.index,
              jk = kk + Rk[0].length;
            if ((this.flat.to >= this.to || Rk.index + Rk[0].length <= this.flat.text.length - 10) && (!this.test || this.test(kk, jk, Rk))) return this.value = {
              from: kk,
              to: jk,
              match: Rk
            }, this.matchPos = Gk(this.text, jk + (kk == jk ? 1 : 0)), this
          }
          if (this.flat.to == this.to) return this.done = !0, this;
          this.flat = Ck.get(this.text, this.flat.from, this.chunkEnd(this.flat.from + 2 * this.flat.text.length))
        }
      }
    }

    function Gk(kk, Rk) {
      if (Rk >= kk.length) return Rk;
      let jk, rk = kk.lineAt(Rk);
      for (; Rk < rk.to && (jk = rk.text.charCodeAt(Rk - rk.from)) >= 56320 && jk < 57344;) Rk++;
      return Rk
    }
    "undefined" != typeof Symbol && (Uk.prototype[Symbol.iterator] = Ek.prototype[Symbol.iterator] = function() {
      return this
    });
    const Lk = {
        highlightWordAroundCursor: !1,
        minSelectionLength: 1,
        maxMatches: 100,
        wholeWords: !1
      },
      Dk = Yk.s.define({
        combine: kk => (0, Yk.T)(kk, Lk, {
          highlightWordAroundCursor: (kk, Rk) => kk || Rk,
          minSelectionLength: Math.min,
          maxMatches: Math.min
        })
      });

    function bk(kk) {
      let Rk = [Sk, lk];
      return kk && Rk.push(Dk.of(kk)), Rk
    }
    const Bk = rk.c.mark({
        class: "cm-selectionMatch"
      }),
      Ik = rk.c.mark({
        class: "cm-selectionMatch cm-selectionMatch-main"
      });

    function dk(kk, Rk, jk, rk) {
      return (0 == jk || kk(Rk.sliceDoc(jk - 1, jk)) != Yk.j.Word) && (rk == Rk.doc.length || kk(Rk.sliceDoc(rk, rk + 1)) != Yk.j.Word)
    }
    const lk = rk.m.fromClass(class {
        constructor(kk) {
          this.VR = this.getDeco(kk)
        }
        update(kk) {
          (kk.selectionSet || kk.docChanged || kk.viewportChanged) && (this.VR = this.getDeco(kk.view))
        }
        getDeco(kk) {
          let Rk = kk.state.facet(Dk),
            {
              state: jk
            } = kk,
            Qk = jk.selection;
          if (Qk.AC.length > 1) return rk.c.none;
          let wk, ck = Qk.main,
            yk = null;
          if (ck.empty) {
            if (!Rk.highlightWordAroundCursor) return rk.c.none;
            let kk = jk.wordAt(ck.head);
            if (!kk) return rk.c.none;
            yk = jk.charCategorizer(ck.head), wk = jk.sliceDoc(kk.from, kk.to)
          } else {
            let kk = ck.to - ck.from;
            if (kk < Rk.minSelectionLength || kk > 200) return rk.c.none;
            if (Rk.wholeWords) {
              if (wk = jk.sliceDoc(ck.from, ck.to), yk = jk.charCategorizer(ck.head), !dk(yk, jk, ck.from, ck.to) || ! function(kk, Rk, jk, rk) {
                  return kk(Rk.sliceDoc(jk, jk + 1)) == Yk.j.Word && kk(Rk.sliceDoc(rk - 1, rk)) == Yk.j.Word
                }(yk, jk, ck.from, ck.to)) return rk.c.none
            } else if (wk = jk.sliceDoc(ck.from, ck.to), !wk) return rk.c.none
          }
          let Uk = [];
          for (let Yk of kk.hjk) {
            let kk = new Tk(jk.doc, wk, Yk.from, Yk.to);
            for (; !kk.next().done;) {
              let {
                from: Yk,
                to: Qk
              } = kk.value;
              if ((!yk || dk(yk, jk, Yk, Qk)) && (ck.empty && Yk <= ck.from && Qk >= ck.to ? Uk.push(Ik.range(Yk, Qk)) : (Yk >= ck.to || Qk <= ck.from) && Uk.push(Bk.range(Yk, Qk)), Uk.length > Rk.maxMatches)) return rk.c.none
            }
          }
          return rk.c.set(Uk)
        }
      }, {
        VR: kk => kk.VR
      }),
      Sk = rk.h.baseTheme({
        ".cm-selectionMatch": {
          backgroundColor: "#99ff7780"
        },
        ".cm-searchMatch .cm-selectionMatch": {
          backgroundColor: "transparent"
        }
      });
    const qk = Yk.s.define({
      combine: kk => (0, Yk.T)(kk, {
        top: !1,
        caseSensitive: !1,
        literal: !1,
        regexp: !1,
        wholeWord: !1,
        createPanel: kk => new RR(kk),
        scrollToMatch: kk => rk.h.scrollIntoView(kk)
      })
    });
    class nk {
      constructor(kk) {
        this.search = kk.search, this.caseSensitive = !!kk.caseSensitive, this.literal = !!kk.literal, this.regexp = !!kk.regexp, this.replace = kk.replace || "", this.valid = !!this.search && (!this.regexp || function(kk) {
          try {
            return new RegExp(kk, yk), !0
          } catch (Rk) {
            return !1
          }
        }(this.search)), this.unquoted = this.unquote(this.search), this.wholeWord = !!kk.wholeWord, this.test = kk.test
      }
      unquote(kk) {
        return this.literal ? kk : kk.replace(/\\([nrt\\])/g, ((kk, Rk) => "n" == Rk ? "\n" : "r" == Rk ? "\r" : "t" == Rk ? "\t" : "\\"))
      }
      eq(kk) {
        return this.search == kk.search && this.replace == kk.replace && this.caseSensitive == kk.caseSensitive && this.regexp == kk.regexp && this.wholeWord == kk.wholeWord && this.test == kk.test
      }
      create() {
        return this.regexp ? new Zk(this) : new pk(this)
      }
      getCursor(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          jk = arguments.length > 2 ? arguments[2] : void 0,
          rk = kk.doc ? kk : Yk.p.create({
            doc: kk
          });
        return null == jk && (jk = rk.doc.length), this.regexp ? zk(this, rk, Rk, jk) : ak(this, rk, Rk, jk)
      }
    }
    class Kk {
      constructor(kk) {
        this.spec = kk
      }
    }

    function ak(kk, Rk, jk, rk) {
      let Qk;
      var wk, ck;
      return kk.wholeWord && (wk = Rk.doc, ck = Rk.charCategorizer(Rk.selection.main.head), Qk = (kk, Rk, jk, rk) => ((rk > kk || rk + jk.length < Rk) && (rk = Math.max(0, kk - 2), jk = wk.sliceString(rk, Math.min(wk.length, Rk + 2))), (ck(Fk(jk, kk - rk)) != Yk.j.Word || ck(Hk(jk, kk - rk)) != Yk.j.Word) && (ck(Hk(jk, Rk - rk)) != Yk.j.Word || ck(Fk(jk, Rk - rk)) != Yk.j.Word))), kk.test && (Qk = function(kk, Rk, jk) {
        return (rk, Yk, Qk, wk) => {
          if (jk && !jk(rk, Yk, Qk, wk)) return !1;
          let Tk = rk >= wk && Yk <= wk + Qk.length ? Qk.slice(rk - wk, Yk - wk) : Rk.doc.sliceString(rk, Yk);
          return kk(Tk, Rk, rk, Yk)
        }
      }(kk.test, Rk, Qk)), new Tk(Rk.doc, kk.unquoted, jk, rk, kk.caseSensitive ? void 0 : kk => kk.toLowerCase(), Qk)
    }
    class pk extends Kk {
      constructor(kk) {
        super(kk)
      }
      nextMatch(kk, Rk, jk) {
        let rk = ak(this.spec, kk, jk, kk.doc.length).nextOverlapping();
        if (rk.done) {
          let jk = Math.min(kk.doc.length, Rk + this.spec.unquoted.length);
          rk = ak(this.spec, kk, 0, jk).nextOverlapping()
        }
        return rk.done || rk.value.from == Rk && rk.value.to == jk ? null : rk.value
      }
      prevMatchInRange(kk, Rk, jk) {
        for (let rk = jk;;) {
          let jk = Math.max(Rk, rk - 1e4 - this.spec.unquoted.length),
            Yk = ak(this.spec, kk, jk, rk),
            Qk = null;
          for (; !Yk.nextOverlapping().done;) Qk = Yk.value;
          if (Qk) return Qk;
          if (jk == Rk) return null;
          rk -= 1e4
        }
      }
      prevMatch(kk, Rk, jk) {
        let rk = this.prevMatchInRange(kk, 0, Rk);
        return rk || (rk = this.prevMatchInRange(kk, Math.max(0, jk - this.spec.unquoted.length), kk.doc.length)), !rk || rk.from == Rk && rk.to == jk ? null : rk
      }
      getReplacement(kk) {
        return this.spec.unquote(this.spec.replace)
      }
      matchAll(kk, Rk) {
        let jk = ak(this.spec, kk, 0, kk.doc.length),
          rk = [];
        for (; !jk.next().done;) {
          if (rk.length >= Rk) return null;
          rk.push(jk.value)
        }
        return rk
      }
      highlight(kk, Rk, jk, rk) {
        let Yk = ak(this.spec, kk, Math.max(0, Rk - this.spec.unquoted.length), Math.min(jk + this.spec.unquoted.length, kk.doc.length));
        for (; !Yk.next().done;) rk(Yk.value.from, Yk.value.to)
      }
    }

    function zk(kk, Rk, jk, rk) {
      let Qk;
      var wk;
      return kk.wholeWord && (wk = Rk.charCategorizer(Rk.selection.main.head), Qk = (kk, Rk, jk) => !jk[0].length || (wk(Fk(jk.input, jk.index)) != Yk.j.Word || wk(Hk(jk.input, jk.index)) != Yk.j.Word) && (wk(Hk(jk.input, jk.index + jk[0].length)) != Yk.j.Word || wk(Fk(jk.input, jk.index + jk[0].length)) != Yk.j.Word)), kk.test && (Qk = function(kk, Rk, jk) {
        return (rk, Yk, Qk) => (!jk || jk(rk, Yk, Qk)) && kk(Qk[0], Rk, rk, Yk)
      }(kk.test, Rk, Qk)), new Uk(Rk.doc, kk.search, {
        ignoreCase: !kk.caseSensitive,
        test: Qk
      }, jk, rk)
    }

    function Fk(kk, Rk) {
      return kk.slice((0, Yk.X)(kk, Rk, !1), Rk)
    }

    function Hk(kk, Rk) {
      return kk.slice(Rk, (0, Yk.X)(kk, Rk))
    }
    class Zk extends Kk {
      nextMatch(kk, Rk, jk) {
        let rk = zk(this.spec, kk, jk, kk.doc.length).next();
        return rk.done && (rk = zk(this.spec, kk, 0, Rk).next()), rk.done ? null : rk.value
      }
      prevMatchInRange(kk, Rk, jk) {
        for (let rk = 1;; rk++) {
          let Yk = Math.max(Rk, jk - 1e4 * rk),
            Qk = zk(this.spec, kk, Yk, jk),
            wk = null;
          for (; !Qk.next().done;) wk = Qk.value;
          if (wk && (Yk == Rk || wk.from > Yk + 10)) return wk;
          if (Yk == Rk) return null
        }
      }
      prevMatch(kk, Rk, jk) {
        return this.prevMatchInRange(kk, 0, Rk) || this.prevMatchInRange(kk, jk, kk.doc.length)
      }
      getReplacement(kk) {
        return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g, ((Rk, jk) => {
          if ("&" == jk) return kk.match[0];
          if ("$" == jk) return "$";
          for (let rk = jk.length; rk > 0; rk--) {
            let Rk = +jk.slice(0, rk);
            if (Rk > 0 && Rk < kk.match.length) return kk.match[Rk] + jk.slice(rk)
          }
          return Rk
        }))
      }
      matchAll(kk, Rk) {
        let jk = zk(this.spec, kk, 0, kk.doc.length),
          rk = [];
        for (; !jk.next().done;) {
          if (rk.length >= Rk) return null;
          rk.push(jk.value)
        }
        return rk
      }
      highlight(kk, Rk, jk, rk) {
        let Yk = zk(this.spec, kk, Math.max(0, Rk - 250), Math.min(jk + 250, kk.doc.length));
        for (; !Yk.next().done;) rk(Yk.value.from, Yk.value.to)
      }
    }
    const tk = Yk.F.define(),
      Xk = Yk.F.define(),
      xk = Yk.H.define({
        create: kk => new Jk(gk(kk).create(), null),
        update(kk, Rk) {
          for (let jk of Rk.effects) jk.is(tk) ? kk = new Jk(jk.value.create(), kk.panel) : jk.is(Xk) && (kk = new Jk(kk.query, jk.value ? hk : null));
          return kk
        },
        provide: kk => rk._.from(kk, (kk => kk.panel))
      });
    class Jk {
      constructor(kk, Rk) {
        this.query = kk, this.panel = Rk
      }
    }
    const Nk = rk.c.mark({
        class: "cm-searchMatch"
      }),
      vk = rk.c.mark({
        class: "cm-searchMatch cm-searchMatch-selected"
      }),
      fk = rk.m.fromClass(class {
        constructor(kk) {
          this.view = kk, this.VR = this.highlight(kk.state.field(xk))
        }
        update(kk) {
          let Rk = kk.state.field(xk);
          (Rk != kk.startState.field(xk) || kk.docChanged || kk.selectionSet || kk.viewportChanged) && (this.VR = this.highlight(Rk))
        }
        highlight(kk) {
          let {
            query: Rk,
            panel: jk
          } = kk;
          if (!jk || !Rk.spec.valid) return rk.c.none;
          let {
            view: Qk
          } = this, wk = new Yk.y;
          for (let rk = 0, Yk = Qk.hjk, Tk = Yk.length; rk < Tk; rk++) {
            let {
              from: kk,
              to: jk
            } = Yk[rk];
            for (; rk < Tk - 1 && jk > Yk[rk + 1].from - 500;) jk = Yk[++rk].to;
            Rk.highlight(Qk.state, kk, jk, ((kk, Rk) => {
              let jk = Qk.state.selection.AC.some((jk => jk.from == kk && jk.to == Rk));
              wk.add(kk, Rk, jk ? vk : Nk)
            }))
          }
          return wk.finish()
        }
      }, {
        VR: kk => kk.VR
      });

    function ik(kk) {
      return Rk => {
        let jk = Rk.state.field(xk, !1);
        return jk && jk.query.spec.valid ? kk(Rk, jk) : Ok(Rk)
      }
    }
    const Vk = ik(((kk, Rk) => {
        let {
          query: jk
        } = Rk, {
          to: rk
        } = kk.state.selection.main, Qk = jk.nextMatch(kk.state, rk, rk);
        if (!Qk) return !1;
        let wk = Yk.n.single(Qk.from, Qk.to),
          Tk = kk.state.facet(qk);
        return kk.dispatch({
          selection: wk,
          effects: [QR(kk, Qk), Tk.scrollToMatch(wk.main, kk)],
          userEvent: "select.search"
        }), Wk(kk), !0
      })),
      sk = ik(((kk, Rk) => {
        let {
          query: jk
        } = Rk, {
          state: rk
        } = kk, {
          from: Qk
        } = rk.selection.main, wk = jk.prevMatch(rk, Qk, Qk);
        if (!wk) return !1;
        let Tk = Yk.n.single(wk.from, wk.to),
          ck = kk.state.facet(qk);
        return kk.dispatch({
          selection: Tk,
          effects: [QR(kk, wk), ck.scrollToMatch(Tk.main, kk)],
          userEvent: "select.search"
        }), Wk(kk), !0
      })),
      uk = ik(((kk, Rk) => {
        let {
          query: jk
        } = Rk, rk = jk.matchAll(kk.state, 1e3);
        return !(!rk || !rk.length) && (kk.dispatch({
          selection: Yk.n.create(rk.map((kk => Yk.n.range(kk.from, kk.to)))),
          userEvent: "select.search.matches"
        }), !0)
      })),
      Pk = ik(((kk, Rk) => {
        let {
          query: jk
        } = Rk, {
          state: Qk
        } = kk, {
          from: wk,
          to: Tk
        } = Qk.selection.main;
        if (Qk.readOnly) return !1;
        let ck = jk.nextMatch(Qk, wk, wk);
        if (!ck) return !1;
        let yk, Uk, Ak = ck,
          Ck = [],
          Ek = [];
        Ak.from == wk && Ak.to == Tk && (Uk = Qk.toText(jk.getReplacement(Ak)), Ck.push({
          from: Ak.from,
          to: Ak.to,
          insert: Uk
        }), Ak = jk.nextMatch(Qk, Ak.from, Ak.to), Ek.push(rk.h.announce.of(Qk.phrase("replaced match on line $", Qk.doc.lineAt(wk).number) + ".")));
        let Gk = kk.state.changes(Ck);
        return Ak && (yk = Yk.n.single(Ak.from, Ak.to).map(Gk), Ek.push(QR(kk, Ak)), Ek.push(Qk.facet(qk).scrollToMatch(yk.main, kk))), kk.dispatch({
          changes: Gk,
          selection: yk,
          effects: Ek,
          userEvent: "input.replace"
        }), !0
      })),
      mk = ik(((kk, Rk) => {
        let {
          query: jk
        } = Rk;
        if (kk.state.readOnly) return !1;
        let Yk = jk.matchAll(kk.state, 1e9).map((kk => {
          let {
            from: Rk,
            to: rk
          } = kk;
          return {
            from: Rk,
            to: rk,
            insert: jk.getReplacement(kk)
          }
        }));
        if (!Yk.length) return !1;
        let Qk = kk.state.phrase("replaced $ matches", Yk.length) + ".";
        return kk.dispatch({
          changes: Yk,
          effects: rk.h.announce.of(Qk),
          userEvent: "input.replace.all"
        }), !0
      }));

    function hk(kk) {
      return kk.state.facet(qk).createPanel(kk)
    }

    function gk(kk, Rk) {
      var jk, rk, Yk, Qk, wk;
      let Tk = kk.selection.main,
        ck = Tk.empty || Tk.to > Tk.from + 100 ? "" : kk.sliceDoc(Tk.from, Tk.to);
      if (Rk && !ck) return Rk;
      let yk = kk.facet(qk);
      return new nk({
        search: (null !== (jk = null === Rk || void 0 === Rk ? void 0 : Rk.literal) && void 0 !== jk ? jk : yk.literal) ? ck : ck.replace(/\n/g, "\\n"),
        caseSensitive: null !== (rk = null === Rk || void 0 === Rk ? void 0 : Rk.caseSensitive) && void 0 !== rk ? rk : yk.caseSensitive,
        literal: null !== (Yk = null === Rk || void 0 === Rk ? void 0 : Rk.literal) && void 0 !== Yk ? Yk : yk.literal,
        regexp: null !== (Qk = null === Rk || void 0 === Rk ? void 0 : Rk.regexp) && void 0 !== Qk ? Qk : yk.regexp,
        wholeWord: null !== (wk = null === Rk || void 0 === Rk ? void 0 : Rk.wholeWord) && void 0 !== wk ? wk : yk.wholeWord
      })
    }

    function ek(kk) {
      let Rk = (0, rk.u)(kk, hk);
      return Rk && Rk.dom.querySelector("[main-field]")
    }

    function Wk(kk) {
      let Rk = ek(kk);
      Rk && Rk == kk.root.activeElement && Rk.select()
    }
    const Ok = kk => {
        let Rk = kk.state.field(xk, !1);
        if (Rk && Rk.panel) {
          let jk = ek(kk);
          if (jk && jk != kk.root.activeElement) {
            let rk = gk(kk.state, Rk.query.spec);
            rk.valid && kk.dispatch({
              effects: tk.of(rk)
            }), jk.focus(), jk.select()
          }
        } else kk.dispatch({
          effects: [Xk.of(!0), Rk ? tk.of(gk(kk.state, Rk.query.spec)) : Yk.F.appendConfig.of(TR)]
        });
        return !0
      },
      Mk = kk => {
        let Rk = kk.state.field(xk, !1);
        if (!Rk || !Rk.panel) return !1;
        let jk = (0, rk.u)(kk, hk);
        return jk && jk.dom.contains(kk.root.activeElement) && kk.focus(), kk.dispatch({
          effects: Xk.of(!1)
        }), !0
      },
      kR = [{
        key: "Mod-f",
        run: Ok,
        scope: "editor search-panel"
      }, {
        key: "F3",
        run: Vk,
        shift: sk,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Mod-g",
        run: Vk,
        shift: sk,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Escape",
        run: Mk,
        scope: "editor search-panel"
      }, {
        key: "Mod-Shift-l",
        run: kk => {
          let {
            state: Rk,
            dispatch: jk
          } = kk, rk = Rk.selection;
          if (rk.AC.length > 1 || rk.main.empty) return !1;
          let {
            from: Qk,
            to: wk
          } = rk.main, ck = [], yk = 0;
          for (let Uk = new Tk(Rk.doc, Rk.sliceDoc(Qk, wk)); !Uk.next().done;) {
            if (ck.length > 1e3) return !1;
            Uk.value.from == Qk && (yk = ck.length), ck.push(Yk.n.range(Uk.value.from, Uk.value.to))
          }
          return jk(Rk.update({
            selection: Yk.n.create(ck, yk),
            userEvent: "select.search.matches"
          })), !0
        }
      }, {
        key: "Mod-Alt-g",
        run: kk => {
          let {
            state: Rk
          } = kk, jk = String(Rk.doc.lineAt(kk.state.selection.main.head).number), {
            close: Qk,
            result: wk
          } = (0, rk.Z)(kk, {
            label: Rk.phrase("Go to line"),
            input: {
              type: "text",
              name: "line",
              value: jk
            },
            focus: !0,
            submitLabel: Rk.phrase("go")
          });
          return wk.then((jk => {
            let wk = jk && /^([+-])?(\d+)?(:\d+)?(%)?$/.exec(jk.elements.line.value);
            if (!wk) return void kk.dispatch({
              effects: Qk
            });
            let Tk = Rk.doc.lineAt(Rk.selection.main.head),
              [, ck, yk, Uk, Ak] = wk,
              Ck = Uk ? +Uk.slice(1) : 0,
              Ek = yk ? +yk : Tk.number;
            if (yk && Ak) {
              let kk = Ek / 100;
              ck && (kk = kk * ("-" == ck ? -1 : 1) + Tk.number / Rk.doc.lines), Ek = Math.round(Rk.doc.lines * kk)
            } else yk && ck && (Ek = Ek * ("-" == ck ? -1 : 1) + Tk.number);
            let Gk = Rk.doc.line(Math.max(1, Math.min(Rk.doc.lines, Ek))),
              Lk = Yk.n.cursor(Gk.from + Math.max(0, Math.min(Ck, Gk.length)));
            kk.dispatch({
              effects: [Qk, rk.h.scrollIntoView(Lk.from, {
                y: "center"
              })],
              selection: Lk
            })
          })), !0
        }
      }, {
        key: "Mod-d",
        run: kk => {
          let {
            state: Rk,
            dispatch: jk
          } = kk, {
            AC: Qk
          } = Rk.selection;
          if (Qk.some((kk => kk.from === kk.to))) return (kk => {
            let {
              state: Rk,
              dispatch: jk
            } = kk, {
              selection: rk
            } = Rk, Qk = Yk.n.create(rk.AC.map((kk => Rk.wordAt(kk.head) || Yk.n.cursor(kk.head))), rk.mainIndex);
            return !Qk.eq(rk) && (jk(Rk.update({
              selection: Qk
            })), !0)
          })({
            state: Rk,
            dispatch: jk
          });
          let wk = Rk.sliceDoc(Qk[0].from, Qk[0].to);
          if (Rk.selection.AC.some((kk => Rk.sliceDoc(kk.from, kk.to) != wk))) return !1;
          let ck = function(kk, Rk) {
            let {
              main: jk,
              AC: rk
            } = kk.selection, Yk = kk.wordAt(jk.head), Qk = Yk && Yk.from == jk.from && Yk.to == jk.to;
            for (let wk = !1, ck = new Tk(kk.doc, Rk, rk[rk.length - 1].to);;) {
              if (ck.next(), !ck.done) {
                if (wk && rk.some((kk => kk.from == ck.value.from))) continue;
                if (Qk) {
                  let Rk = kk.wordAt(ck.value.from);
                  if (!Rk || Rk.from != ck.value.from || Rk.to != ck.value.to) continue
                }
                return ck.value
              }
              if (wk) return null;
              ck = new Tk(kk.doc, Rk, 0, Math.max(0, rk[rk.length - 1].from - 1)), wk = !0
            }
          }(Rk, wk);
          return !!ck && (jk(Rk.update({
            selection: Rk.selection.addRange(Yk.n.range(ck.from, ck.to), !1),
            effects: rk.h.scrollIntoView(ck.to)
          })), !0)
        },
        preventDefault: !0
      }];
    class RR {
      constructor(kk) {
        this.view = kk;
        let Rk = this.query = kk.state.field(xk).query.spec;

        function jk(kk, Rk, jk) {
          return (0, Qk.d)("button", {
            class: "cm-button",
            name: kk,
            onclick: Rk,
            type: "button"
          }, jk)
        }
        this.commit = this.commit.bind(this), this.searchField = (0, Qk.d)("input", {
          value: Rk.search,
          placeholder: jR(kk, "Find"),
          "aria-label": jR(kk, "Find"),
          class: "cm-textfield",
          name: "search",
          form: "",
          "main-field": "true",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.replaceField = (0, Qk.d)("input", {
          value: Rk.replace,
          placeholder: jR(kk, "Replace"),
          "aria-label": jR(kk, "Replace"),
          class: "cm-textfield",
          name: "replace",
          form: "",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.caseField = (0, Qk.d)("input", {
          type: "checkbox",
          name: "case",
          form: "",
          checked: Rk.caseSensitive,
          onchange: this.commit
        }), this.reField = (0, Qk.d)("input", {
          type: "checkbox",
          name: "re",
          form: "",
          checked: Rk.regexp,
          onchange: this.commit
        }), this.wordField = (0, Qk.d)("input", {
          type: "checkbox",
          name: "word",
          form: "",
          checked: Rk.wholeWord,
          onchange: this.commit
        }), this.dom = (0, Qk.d)("div", {
          onkeydown: kk => this.keydown(kk),
          class: "cm-search"
        }, [this.searchField, jk("next", (() => Vk(kk)), [jR(kk, "next")]), jk("prev", (() => sk(kk)), [jR(kk, "previous")]), jk("select", (() => uk(kk)), [jR(kk, "all")]), (0, Qk.d)("label", null, [this.caseField, jR(kk, "match case")]), (0, Qk.d)("label", null, [this.reField, jR(kk, "regexp")]), (0, Qk.d)("label", null, [this.wordField, jR(kk, "by word")]), ...kk.state.readOnly ? [] : [(0, Qk.d)("br"), this.replaceField, jk("replace", (() => Pk(kk)), [jR(kk, "replace")]), jk("replaceAll", (() => mk(kk)), [jR(kk, "replace all")])], (0, Qk.d)("button", {
          name: "close",
          onclick: () => Mk(kk),
          "aria-label": jR(kk, "close"),
          type: "button"
        }, ["\xd7"])])
      }
      commit() {
        let kk = new nk({
          search: this.searchField.value,
          caseSensitive: this.caseField.checked,
          regexp: this.reField.checked,
          wholeWord: this.wordField.checked,
          replace: this.replaceField.value
        });
        kk.eq(this.query) || (this.query = kk, this.view.dispatch({
          effects: tk.of(kk)
        }))
      }
      keydown(kk) {
        (0, rk.W)(this.view, kk, "search-panel") ? kk.preventDefault(): 13 == kk.keyCode && kk.target == this.searchField ? (kk.preventDefault(), (kk.shiftKey ? sk : Vk)(this.view)) : 13 == kk.keyCode && kk.target == this.replaceField && (kk.preventDefault(), Pk(this.view))
      }
      update(kk) {
        for (let Rk of kk.transactions)
          for (let kk of Rk.effects) kk.is(tk) && !kk.value.eq(this.query) && this.setQuery(kk.value)
      }
      setQuery(kk) {
        this.query = kk, this.searchField.value = kk.search, this.replaceField.value = kk.replace, this.caseField.checked = kk.caseSensitive, this.reField.checked = kk.regexp, this.wordField.checked = kk.wholeWord
      }
      mount() {
        this.searchField.select()
      }
      get pos() {
        return 80
      }
      get top() {
        return this.view.state.facet(qk).top
      }
    }

    function jR(kk, Rk) {
      return kk.state.phrase(Rk)
    }
    const rR = 30,
      YR = /[\s\.,:;?!]/;

    function QR(kk, Rk) {
      let {
        from: jk,
        to: Yk
      } = Rk, Qk = kk.state.doc.lineAt(jk), wk = kk.state.doc.lineAt(Yk).to, Tk = Math.max(Qk.from, jk - rR), ck = Math.min(wk, Yk + rR), yk = kk.state.sliceDoc(Tk, ck);
      if (Tk != Qk.from)
        for (let rk = 0; rk < rR; rk++)
          if (!YR.test(yk[rk + 1]) && YR.test(yk[rk])) {
            yk = yk.slice(rk);
            break
          } if (ck != wk)
        for (let rk = yk.length - 1; rk > yk.length - rR; rk--)
          if (!YR.test(yk[rk - 1]) && YR.test(yk[rk])) {
            yk = yk.slice(0, rk);
            break
          } return rk.h.announce.of(`${kk.state.phrase("current match")}. ${yk} ${kk.state.phrase("on line")} ${Qk.number}.`)
    }
    const wR = rk.h.baseTheme({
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
      TR = [xk, Yk.v.low(fk), wR]
  },
  55306: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Zk,
      g: () => UR,
      h: () => aY,
      l: () => ww,
      m: () => WR,
      q: () => Fk,
      r: () => FQ,
      s: () => WY,
      t: () => wQ,
      u: () => WQ,
      x: () => hQ,
      y: () => Cw,
      D: () => BQ,
      z: () => Zw,
      F: () => GQ,
      J: () => mQ,
      K: () => XY,
      M: () => pw,
      O: () => mR,
      S: () => SQ,
      V: () => aQ,
      W: () => NY,
      Z: () => jw,
      _: () => Rw,
      cb: () => fQ
    });
    for (var rk = jk(55297), Yk = jk(55311), Qk = {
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
      }, wk = {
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
      }, Tk = "undefined" != typeof navigator && /Mac/.test(navigator.platform), ck = "undefined" != typeof navigator && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent), yk = 0; yk < 10; yk++) Qk[48 + yk] = Qk[96 + yk] = String(yk);
    for (yk = 1; yk <= 24; yk++) Qk[yk + 111] = "F" + yk;
    for (yk = 65; yk <= 90; yk++) Qk[yk] = String.fromCharCode(yk + 32), wk[yk] = String.fromCharCode(yk);
    for (var Uk in Qk) wk.hasOwnProperty(Uk) || (wk[Uk] = Qk[Uk]);
    var Ak = jk(55319);
    let Ck = "undefined" != typeof navigator ? navigator : {
        userAgent: "",
        vendor: "",
        platform: ""
      },
      Ek = "undefined" != typeof document ? document : {
        documentElement: {
          style: {}
        }
      };
    const Gk = /Edge\/(\d+)/.exec(Ck.userAgent),
      Lk = /MSIE \d/.test(Ck.userAgent),
      Dk = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(Ck.userAgent),
      bk = !!(Lk || Dk || Gk),
      Bk = !bk && /gecko\/(\d+)/i.test(Ck.userAgent),
      Ik = !bk && /Chrome\/(\d+)/.exec(Ck.userAgent),
      dk = "webkitFontSmoothing" in Ek.documentElement.style,
      lk = !bk && /Apple Computer/.test(Ck.vendor),
      Sk = lk && (/Mobile\/\w+/.test(Ck.userAgent) || Ck.maxTouchPoints > 2);
    var qk = {
      mac: Sk || /Mac/.test(Ck.platform),
      windows: /Win/.test(Ck.platform),
      linux: /Linux|X11/.test(Ck.platform),
      ie: bk,
      ie_version: Lk ? Ek.documentMode || 6 : Dk ? +Dk[1] : Gk ? +Gk[1] : 0,
      gecko: Bk,
      gecko_version: Bk ? +(/Firefox\/(\d+)/.exec(Ck.userAgent) || [0, 0])[1] : 0,
      chrome: !!Ik,
      chrome_version: Ik ? +Ik[1] : 0,
      ios: Sk,
      android: /Android\b/.test(Ck.userAgent),
      webkit: dk,
      webkit_version: dk ? +(/\bAppleWebKit\/(\d+)/.exec(Ck.userAgent) || [0, 0])[1] : 0,
      safari: lk,
      safari_version: lk ? +(/\bVersion\/(\d+(\.\d+)?)/.exec(Ck.userAgent) || [0, 0])[1] : 0,
      tabSize: null != Ek.documentElement.style.tabSize ? "tab-size" : "-moz-tab-size"
    };

    function nk(kk, Rk) {
      for (let jk in kk) "class" == jk && Rk.class ? Rk.class += " " + kk.class : "style" == jk && Rk.style ? Rk.style += ";" + kk.style : Rk[jk] = kk[jk];
      return Rk
    }
    const Kk = Object.create(null);

    function ak(kk, Rk, jk) {
      if (kk == Rk) return !0;
      kk || (kk = Kk), Rk || (Rk = Kk);
      let rk = Object.keys(kk),
        Yk = Object.keys(Rk);
      if (rk.length - (jk && rk.indexOf(jk) > -1 ? 1 : 0) != Yk.length - (jk && Yk.indexOf(jk) > -1 ? 1 : 0)) return !1;
      for (let Qk of rk)
        if (Qk != jk && (-1 == Yk.indexOf(Qk) || kk[Qk] !== Rk[Qk])) return !1;
      return !0
    }

    function pk(kk, Rk, jk) {
      let rk = !1;
      if (Rk)
        for (let Yk in Rk) jk && Yk in jk || (rk = !0, "style" == Yk ? kk.style.cssText = "" : kk.removeAttribute(Yk));
      if (jk)
        for (let Yk in jk) Rk && Rk[Yk] == jk[Yk] || (rk = !0, "style" == Yk ? kk.style.cssText = jk[Yk] : kk.setAttribute(Yk, jk[Yk]));
      return rk
    }

    function zk(kk) {
      let Rk = Object.create(null);
      for (let jk = 0; jk < kk.attributes.length; jk++) {
        let rk = kk.attributes[jk];
        Rk[rk.name] = rk.value
      }
      return Rk
    }
    class Fk {
      eq(kk) {
        return !1
      }
      updateDOM(kk, Rk, jk) {
        return !1
      }
      compare(kk) {
        return this == kk || this.constructor == kk.constructor && this.eq(kk)
      }
      get estimatedHeight() {
        return -1
      }
      get lineBreaks() {
        return 0
      }
      ignoreEvent(kk) {
        return !0
      }
      coordsAt(kk, Rk, jk) {
        return null
      }
      get isHidden() {
        return !1
      }
      get editable() {
        return !1
      }
      destroy(kk) {}
    }
    var Hk = function(kk) {
      return kk[kk.Text = 0] = "Text", kk[kk.WidgetBefore = 1] = "WidgetBefore", kk[kk.WidgetAfter = 2] = "WidgetAfter", kk[kk.WidgetRange = 3] = "WidgetRange", kk
    }(Hk || (Hk = {}));
    class Zk extends rk.B {
      constructor(kk, Rk, jk, rk) {
        super(), this.startSide = kk, this.endSide = Rk, this.widget = jk, this.spec = rk
      }
      get heightRelevant() {
        return !1
      }
      static mark(kk) {
        return new tk(kk)
      }
      static widget(kk) {
        let Rk = Math.max(-1e4, Math.min(1e4, kk.side || 0)),
          jk = !!kk.block;
        return Rk += jk && !kk.inlineOrder ? Rk > 0 ? 3e8 : -4e8 : Rk > 0 ? 1e8 : -1e8, new xk(kk, Rk, Rk, jk, kk.widget || null, !1)
      }
      static replace(kk) {
        let Rk, jk, rk = !!kk.block;
        if (kk.isBlockGap) Rk = -5e8, jk = 4e8;
        else {
          let {
            start: Yk,
            end: Qk
          } = Jk(kk, rk);
          Rk = (Yk ? rk ? -3e8 : -1 : 5e8) - 1, jk = 1 + (Qk ? rk ? 2e8 : 1 : -6e8)
        }
        return new xk(kk, Rk, jk, rk, kk.widget || null, !0)
      }
      static line(kk) {
        return new Xk(kk)
      }
      static set(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return rk.A.of(kk, Rk)
      }
      hasHeight() {
        return !!this.widget && this.widget.estimatedHeight > -1
      }
    }
    Zk.none = rk.A.empty;
    class tk extends Zk {
      constructor(kk) {
        let {
          start: Rk,
          end: jk
        } = Jk(kk);
        super(Rk ? -1 : 5e8, jk ? 1 : -6e8, null, kk), this.tagName = kk.tagName || "span", this.attrs = kk.class && kk.attributes ? nk(kk.attributes, {
          class: kk.class
        }) : kk.class ? {
          class: kk.class
        } : kk.attributes || Kk
      }
      eq(kk) {
        return this == kk || kk instanceof tk && this.tagName == kk.tagName && ak(this.attrs, kk.attrs)
      }
      range(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk;
        if (kk >= Rk) throw new RangeError("Mark decorations may not be empty");
        return super.range(kk, Rk)
      }
    }
    tk.prototype.point = !1;
    class Xk extends Zk {
      constructor(kk) {
        super(-2e8, -2e8, null, kk)
      }
      eq(kk) {
        return kk instanceof Xk && this.spec.class == kk.spec.class && ak(this.spec.attributes, kk.spec.attributes)
      }
      range(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk;
        if (Rk != kk) throw new RangeError("Line decoration ranges must be zero-length");
        return super.range(kk, Rk)
      }
    }
    Xk.prototype.mapMode = rk.u.TrackBefore, Xk.prototype.point = !0;
    class xk extends Zk {
      constructor(kk, Rk, jk, Yk, Qk, wk) {
        super(Rk, jk, Qk, kk), this.block = Yk, this.isReplace = wk, this.mapMode = Yk ? Rk <= 0 ? rk.u.TrackBefore : rk.u.TrackAfter : rk.u.TrackDel
      }
      get type() {
        return this.startSide != this.endSide ? Hk.WidgetRange : this.startSide <= 0 ? Hk.WidgetBefore : Hk.WidgetAfter
      }
      get heightRelevant() {
        return this.block || !!this.widget && (this.widget.estimatedHeight >= 5 || this.widget.lineBreaks > 0)
      }
      eq(kk) {
        return kk instanceof xk && (Rk = this.widget, jk = kk.widget, Rk == jk || !!(Rk && jk && Rk.compare(jk))) && this.block == kk.block && this.startSide == kk.startSide && this.endSide == kk.endSide;
        var Rk, jk
      }
      range(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk;
        if (this.isReplace && (kk > Rk || kk == Rk && this.startSide > 0 && this.endSide <= 0)) throw new RangeError("Invalid range for replacement decoration");
        if (!this.isReplace && Rk != kk) throw new RangeError("Widget decorations can only have zero-length ranges");
        return super.range(kk, Rk)
      }
    }

    function Jk(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        {
          inclusiveStart: jk,
          inclusiveEnd: rk
        } = kk;
      return null == jk && (jk = kk.inclusive), null == rk && (rk = kk.inclusive), {
        start: null !== jk && void 0 !== jk ? jk : Rk,
        end: null !== rk && void 0 !== rk ? rk : Rk
      }
    }

    function Nk(kk, Rk, jk) {
      let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Yk = jk.length - 1;
      Yk >= 0 && jk[Yk] + rk >= kk ? jk[Yk] = Math.max(jk[Yk], Rk) : jk.push(kk, Rk)
    }
    xk.prototype.point = !0;
    class vk extends rk.B {
      constructor(kk, Rk) {
        super(), this.tagName = kk, this.attributes = Rk
      }
      eq(kk) {
        return kk == this || kk instanceof vk && this.tagName == kk.tagName && ak(this.attributes, kk.attributes)
      }
      static create(kk) {
        return new vk(kk.tagName, kk.attributes || Kk)
      }
      static set(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return rk.A.of(kk, Rk)
      }
    }

    function fk(kk) {
      let Rk;
      return Rk = 11 == kk.nodeType ? kk.getSelection ? kk : kk.ownerDocument : kk, Rk.getSelection()
    }

    function ik(kk, Rk) {
      return !!Rk && (kk == Rk || kk.contains(1 != Rk.nodeType ? Rk.parentNode : Rk))
    }

    function Vk(kk, Rk) {
      if (!Rk.anchorNode) return !1;
      try {
        return ik(kk, Rk.anchorNode)
      } catch (jk) {
        return !1
      }
    }

    function sk(kk) {
      return 3 == kk.nodeType ? YR(kk, 0, kk.nodeValue.length).getClientRects() : 1 == kk.nodeType ? kk.getClientRects() : []
    }

    function uk(kk, Rk, jk, rk) {
      return !!jk && (hk(kk, Rk, jk, rk, -1) || hk(kk, Rk, jk, rk, 1))
    }

    function Pk(kk) {
      for (var Rk = 0;; Rk++)
        if (!(kk = kk.previousSibling)) return Rk
    }

    function mk(kk) {
      return 1 == kk.nodeType && /^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(kk.nodeName)
    }

    function hk(kk, Rk, jk, rk, Yk) {
      for (;;) {
        if (kk == jk && Rk == rk) return !0;
        if (Rk == (Yk < 0 ? 0 : gk(kk))) {
          if ("DIV" == kk.nodeName) return !1;
          let jk = kk.parentNode;
          if (!jk || 1 != jk.nodeType) return !1;
          Rk = Pk(kk) + (Yk < 0 ? 0 : 1), kk = jk
        } else {
          if (1 != kk.nodeType) return !1;
          if (1 == (kk = kk.childNodes[Rk + (Yk < 0 ? -1 : 0)]).nodeType && "false" == kk.contentEditable) return !1;
          Rk = Yk < 0 ? gk(kk) : 0
        }
      }
    }

    function gk(kk) {
      return 3 == kk.nodeType ? kk.nodeValue.length : kk.childNodes.length
    }

    function ek(kk, Rk) {
      let jk = Rk ? kk.left : kk.right;
      return {
        left: jk,
        right: jk,
        top: kk.top,
        bottom: kk.bottom
      }
    }

    function Wk(kk) {
      let Rk = kk.visualViewport;
      return Rk ? {
        left: 0,
        right: Rk.width,
        top: 0,
        bottom: Rk.height
      } : {
        left: 0,
        right: kk.innerWidth,
        top: 0,
        bottom: kk.innerHeight
      }
    }

    function Ok(kk, Rk) {
      let jk = Rk.width / kk.offsetWidth,
        rk = Rk.height / kk.offsetHeight;
      return (jk > .995 && jk < 1.005 || !isFinite(jk) || Math.abs(Rk.width - kk.offsetWidth) < 1) && (jk = 1), (rk > .995 && rk < 1.005 || !isFinite(rk) || Math.abs(Rk.height - kk.offsetHeight) < 1) && (rk = 1), {
        scaleX: jk,
        scaleY: rk
      }
    }

    function Mk(kk) {
      let Rk = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
        jk = kk.ownerDocument,
        rk = null,
        Yk = null;
      for (let Qk = kk.parentNode; Qk && (Qk != jk.body && (Rk && !rk || !Yk));)
        if (1 == Qk.nodeType) !Yk && Qk.scrollHeight > Qk.clientHeight && (Yk = Qk), Rk && !rk && Qk.scrollWidth > Qk.clientWidth && (rk = Qk), Qk = Qk.assignedSlot || Qk.parentNode;
        else {
          if (11 != Qk.nodeType) break;
          Qk = Qk.host
        } return {
        x: rk,
        y: Yk
      }
    }
    vk.prototype.startSide = vk.prototype.endSide = -1;
    class kR {
      constructor() {
        this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0
      }
      eq(kk) {
        return this.anchorNode == kk.anchorNode && this.anchorOffset == kk.anchorOffset && this.focusNode == kk.focusNode && this.focusOffset == kk.focusOffset
      }
      setRange(kk) {
        let {
          anchorNode: Rk,
          focusNode: jk
        } = kk;
        this.set(Rk, Math.min(kk.anchorOffset, Rk ? gk(Rk) : 0), jk, Math.min(kk.focusOffset, jk ? gk(jk) : 0))
      }
      set(kk, Rk, jk, rk) {
        this.anchorNode = kk, this.anchorOffset = Rk, this.focusNode = jk, this.focusOffset = rk
      }
    }
    let RR, jR = null;

    function rR(kk) {
      if (kk.setActive) return kk.setActive();
      if (jR) return kk.focus(jR);
      let Rk = [];
      for (let jk = kk; jk && (Rk.push(jk, jk.scrollTop, jk.scrollLeft), jk != jk.ownerDocument); jk = jk.parentNode);
      if (kk.focus(null == jR ? {
          get preventScroll() {
            return jR = {
              preventScroll: !0
            }, !0
          }
        } : void 0), !jR) {
        jR = !1;
        for (let kk = 0; kk < Rk.length;) {
          let jk = Rk[kk++],
            rk = Rk[kk++],
            Yk = Rk[kk++];
          jk.scrollTop != rk && (jk.scrollTop = rk), jk.scrollLeft != Yk && (jk.scrollLeft = Yk)
        }
      }
    }

    function YR(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Rk,
        rk = RR || (RR = document.createRange());
      return rk.setEnd(kk, jk), rk.setStart(kk, Rk), rk
    }

    function QR(kk, Rk, jk, rk) {
      let Yk = {
        key: Rk,
        code: Rk,
        keyCode: jk,
        which: jk,
        cancelable: !0
      };
      rk && ({
        altKey: Yk.altKey,
        ctrlKey: Yk.ctrlKey,
        shiftKey: Yk.shiftKey,
        metaKey: Yk.metaKey
      } = rk);
      let Qk = new KeyboardEvent("keydown", Yk);
      Qk.synthetic = !0, kk.dispatchEvent(Qk);
      let wk = new KeyboardEvent("keyup", Yk);
      return wk.synthetic = !0, kk.dispatchEvent(wk), Qk.defaultPrevented || wk.defaultPrevented
    }

    function wR(kk) {
      return kk instanceof Window ? kk.pageYOffset > Math.max(0, kk.document.documentElement.scrollHeight - kk.innerHeight - 4) : kk.scrollTop > Math.max(1, kk.scrollHeight - kk.clientHeight - 4)
    }

    function TR(kk, Rk) {
      for (let jk = kk, rk = Rk;;) {
        if (3 == jk.nodeType && rk > 0) return {
          node: jk,
          offset: rk
        };
        if (1 == jk.nodeType && rk > 0) {
          if ("false" == jk.contentEditable) return null;
          jk = jk.childNodes[rk - 1], rk = gk(jk)
        } else {
          if (!jk.parentNode || mk(jk)) return null;
          rk = Pk(jk), jk = jk.parentNode
        }
      }
    }

    function cR(kk, Rk) {
      for (let jk = kk, rk = Rk;;) {
        if (3 == jk.nodeType && rk < jk.nodeValue.length) return {
          node: jk,
          offset: rk
        };
        if (1 == jk.nodeType && rk < jk.childNodes.length) {
          if ("false" == jk.contentEditable) return null;
          jk = jk.childNodes[rk], rk = 0
        } else {
          if (!jk.parentNode || mk(jk)) return null;
          rk = Pk(jk) + 1, jk = jk.parentNode
        }
      }
    }
    qk.safari && qk.safari_version >= 26 && (jR = !1);
    class yR {
      constructor(kk, Rk) {
        let jk = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.node = kk, this.offset = Rk, this.precise = jk
      }
      static before(kk, Rk) {
        return new yR(kk.parentNode, Pk(kk), Rk)
      }
      static after(kk, Rk) {
        return new yR(kk.parentNode, Pk(kk) + 1, Rk)
      }
    }
    var UR = function(kk) {
      return kk[kk.LTR = 0] = "LTR", kk[kk.RTL = 1] = "RTL", kk
    }(UR || (UR = {}));
    const AR = UR.LTR,
      CR = UR.RTL;

    function ER(kk) {
      let Rk = [];
      for (let jk = 0; jk < kk.length; jk++) Rk.push(1 << +kk[jk]);
      return Rk
    }
    const GR = ER("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"),
      LR = ER("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333"),
      DR = Object.create(null),
      bR = [];
    for (let ow of ["()", "[]", "{}"]) {
      let kk = ow.charCodeAt(0),
        Rk = ow.charCodeAt(1);
      DR[kk] = Rk, DR[Rk] = -kk
    }

    function BR(kk) {
      return kk <= 247 ? GR[kk] : 1424 <= kk && kk <= 1524 ? 2 : 1536 <= kk && kk <= 1785 ? LR[kk - 1536] : 1774 <= kk && kk <= 2220 ? 4 : 8192 <= kk && kk <= 8204 ? 256 : 64336 <= kk && kk <= 65023 ? 4 : 1
    }
    const IR = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/;
    class dR {
      get dir() {
        return this.level % 2 ? CR : AR
      }
      constructor(kk, Rk, jk) {
        this.from = kk, this.to = Rk, this.level = jk
      }
      side(kk, Rk) {
        return this.dir == Rk == kk ? this.to : this.from
      }
      forward(kk, Rk) {
        return kk == (this.dir == Rk)
      }
      static find(kk, Rk, jk, rk) {
        let Yk = -1;
        for (let Qk = 0; Qk < kk.length; Qk++) {
          let wk = kk[Qk];
          if (wk.from <= Rk && wk.to >= Rk) {
            if (wk.level == jk) return Qk;
            (Yk < 0 || (0 != rk ? rk < 0 ? wk.from < Rk : wk.to > Rk : kk[Yk].level > wk.level)) && (Yk = Qk)
          }
        }
        if (Yk < 0) throw new RangeError("Index out of range");
        return Yk
      }
    }

    function lR(kk, Rk) {
      if (kk.length != Rk.length) return !1;
      for (let jk = 0; jk < kk.length; jk++) {
        let rk = kk[jk],
          Yk = Rk[jk];
        if (rk.from != Yk.from || rk.to != Yk.to || rk.direction != Yk.direction || !lR(rk.inner, Yk.inner)) return !1
      }
      return !0
    }
    const SR = [];

    function qR(kk, Rk, jk, rk, Yk, Qk, wk) {
      let Tk = rk % 2 ? 2 : 1;
      if (rk % 2 == Yk % 2)
        for (let ck = Rk, yk = 0; ck < jk;) {
          let Rk = !0,
            Uk = !1;
          if (yk == Qk.length || ck < Qk[yk].from) {
            let kk = SR[ck];
            kk != Tk && (Rk = !1, Uk = 16 == kk)
          }
          let Ak = Rk || 1 != Tk ? null : [],
            Ck = Rk ? rk : rk + 1,
            Ek = ck;
          kk: for (;;)
            if (yk < Qk.length && Ek == Qk[yk].from) {
              if (Uk) break kk;
              let Gk = Qk[yk];
              if (!Rk)
                for (let kk = Gk.to, Rk = yk + 1;;) {
                  if (kk == jk) break kk;
                  if (!(Rk < Qk.length && Qk[Rk].from == kk)) {
                    if (SR[kk] == Tk) break kk;
                    break
                  }
                  kk = Qk[Rk++].to
                }
              if (yk++, Ak) Ak.push(Gk);
              else {
                Gk.from > ck && wk.push(new dR(ck, Gk.from, Ck)), nR(kk, Gk.direction == AR != !(Ck % 2) ? rk + 1 : rk, Yk, Gk.inner, Gk.from, Gk.to, wk), ck = Gk.to
              }
              Ek = Gk.to
            } else {
              if (Ek == jk || (Rk ? SR[Ek] != Tk : SR[Ek] == Tk)) break;
              Ek++
            } Ak ? qR(kk, ck, Ek, rk + 1, Yk, Ak, wk) : ck < Ek && wk.push(new dR(ck, Ek, Ck)), ck = Ek
        } else
          for (let ck = jk, yk = Qk.length; ck > Rk;) {
            let jk = !0,
              Uk = !1;
            if (!yk || ck > Qk[yk - 1].to) {
              let kk = SR[ck - 1];
              kk != Tk && (jk = !1, Uk = 16 == kk)
            }
            let Ak = jk || 1 != Tk ? null : [],
              Ck = jk ? rk : rk + 1,
              Ek = ck;
            kk: for (;;)
              if (yk && Ek == Qk[yk - 1].to) {
                if (Uk) break kk;
                let Gk = Qk[--yk];
                if (!jk)
                  for (let kk = Gk.from, jk = yk;;) {
                    if (kk == Rk) break kk;
                    if (!jk || Qk[jk - 1].to != kk) {
                      if (SR[kk - 1] == Tk) break kk;
                      break
                    }
                    kk = Qk[--jk].from
                  }
                if (Ak) Ak.push(Gk);
                else {
                  Gk.to < ck && wk.push(new dR(Gk.to, ck, Ck)), nR(kk, Gk.direction == AR != !(Ck % 2) ? rk + 1 : rk, Yk, Gk.inner, Gk.from, Gk.to, wk), ck = Gk.from
                }
                Ek = Gk.from
              } else {
                if (Ek == Rk || (jk ? SR[Ek - 1] != Tk : SR[Ek - 1] == Tk)) break;
                Ek--
              } Ak ? qR(kk, Ek, ck, rk + 1, Yk, Ak, wk) : Ek < ck && wk.push(new dR(Ek, ck, Ck)), ck = Ek
          }
    }

    function nR(kk, Rk, jk, rk, Yk, Qk, wk) {
      let Tk = Rk % 2 ? 2 : 1;
      ! function(kk, Rk, jk, rk, Yk) {
        for (let Qk = 0; Qk <= rk.length; Qk++) {
          let wk = Qk ? rk[Qk - 1].to : Rk,
            Tk = Qk < rk.length ? rk[Qk].from : jk,
            ck = Qk ? 256 : Yk;
          for (let Rk = wk, jk = ck, rk = ck; Rk < Tk; Rk++) {
            let Yk = BR(kk.charCodeAt(Rk));
            512 == Yk ? Yk = jk : 8 == Yk && 4 == rk && (Yk = 16), SR[Rk] = 4 == Yk ? 2 : Yk, 7 & Yk && (rk = Yk), jk = Yk
          }
          for (let kk = wk, Rk = ck, rk = ck; kk < Tk; kk++) {
            let Yk = SR[kk];
            if (128 == Yk) kk < Tk - 1 && Rk == SR[kk + 1] && 24 & Rk ? Yk = SR[kk] = Rk : SR[kk] = 256;
            else if (64 == Yk) {
              let Yk = kk + 1;
              for (; Yk < Tk && 64 == SR[Yk];) Yk++;
              let Qk = kk && 8 == Rk || Yk < jk && 8 == SR[Yk] ? 1 == rk ? 1 : 8 : 256;
              for (let Rk = kk; Rk < Yk; Rk++) SR[Rk] = Qk;
              kk = Yk - 1
            } else 8 == Yk && 1 == rk && (SR[kk] = 1);
            Rk = Yk, 7 & Yk && (rk = Yk)
          }
        }
      }(kk, Yk, Qk, rk, Tk),
      function(kk, Rk, jk, rk, Yk) {
        let Qk = 1 == Yk ? 2 : 1;
        for (let wk = 0, Tk = 0, ck = 0; wk <= rk.length; wk++) {
          let yk = wk ? rk[wk - 1].to : Rk,
            Uk = wk < rk.length ? rk[wk].from : jk;
          for (let Rk, jk, rk, wk = yk; wk < Uk; wk++)
            if (jk = DR[Rk = kk.charCodeAt(wk)])
              if (jk < 0) {
                for (let kk = Tk - 3; kk >= 0; kk -= 3)
                  if (bR[kk + 1] == -jk) {
                    let Rk = bR[kk + 2],
                      jk = 2 & Rk ? Yk : 4 & Rk ? 1 & Rk ? Qk : Yk : 0;
                    jk && (SR[wk] = SR[bR[kk]] = jk), Tk = kk;
                    break
                  }
              } else {
                if (189 == bR.length) break;
                bR[Tk++] = wk, bR[Tk++] = Rk, bR[Tk++] = ck
              }
          else if (2 == (rk = SR[wk]) || 1 == rk) {
            let kk = rk == Yk;
            ck = kk ? 0 : 1;
            for (let Rk = Tk - 3; Rk >= 0; Rk -= 3) {
              let jk = bR[Rk + 2];
              if (2 & jk) break;
              if (kk) bR[Rk + 2] |= 2;
              else {
                if (4 & jk) break;
                bR[Rk + 2] |= 4
              }
            }
          }
        }
      }(kk, Yk, Qk, rk, Tk),
      function(kk, Rk, jk, rk) {
        for (let Yk = 0, Qk = rk; Yk <= jk.length; Yk++) {
          let wk = Yk ? jk[Yk - 1].to : kk,
            Tk = Yk < jk.length ? jk[Yk].from : Rk;
          for (let ck = wk; ck < Tk;) {
            let wk = SR[ck];
            if (256 == wk) {
              let wk = ck + 1;
              for (;;)
                if (wk == Tk) {
                  if (Yk == jk.length) break;
                  wk = jk[Yk++].to, Tk = Yk < jk.length ? jk[Yk].from : Rk
                } else {
                  if (256 != SR[wk]) break;
                  wk++
                } let yk = 1 == Qk,
                Uk = yk == (1 == (wk < Rk ? SR[wk] : rk)) ? yk ? 1 : 2 : rk;
              for (let Rk = wk, rk = Yk, Qk = rk ? jk[rk - 1].to : kk; Rk > ck;) Rk == Qk && (Rk = jk[--rk].from, Qk = rk ? jk[rk - 1].to : kk), SR[--Rk] = Uk;
              ck = wk
            } else Qk = wk, ck++
          }
        }
      }(Yk, Qk, rk, Tk), qR(kk, Yk, Qk, Rk, jk, rk, wk)
    }

    function KR(kk, Rk, jk) {
      if (!kk) return [new dR(0, 0, Rk == CR ? 1 : 0)];
      if (Rk == AR && !jk.length && !IR.test(kk)) return aR(kk.length);
      if (jk.length)
        for (; kk.length > SR.length;) SR[SR.length] = 256;
      let rk = [],
        Yk = Rk == AR ? 0 : 1;
      return nR(kk, Yk, Yk, jk, 0, kk.length, rk), rk
    }

    function aR(kk) {
      return [new dR(0, kk, 0)]
    }
    let pR = "";

    function zR(kk, Rk, jk, Yk, Qk) {
      var wk;
      let Tk = Yk.head - kk.from,
        ck = dR.find(Rk, Tk, null !== (wk = Yk.bidiLevel) && void 0 !== wk ? wk : -1, Yk.assoc),
        yk = Rk[ck],
        Uk = yk.side(Qk, jk);
      if (Tk == Uk) {
        let kk = ck += Qk ? 1 : -1;
        if (kk < 0 || kk >= Rk.length) return null;
        yk = Rk[ck = kk], Tk = yk.side(!Qk, jk), Uk = yk.side(Qk, jk)
      }
      let Ak = (0, rk.X)(kk.text, Tk, yk.forward(Qk, jk));
      (Ak < yk.from || Ak > yk.to) && (Ak = Uk), pR = kk.text.slice(Math.min(Tk, Ak), Math.max(Tk, Ak));
      let Ck = ck == (Qk ? Rk.length - 1 : 0) ? null : Rk[ck + (Qk ? 1 : -1)];
      return Ck && Ak == Uk && Ck.level + (Qk ? 0 : 1) < yk.level ? rk.n.cursor(Ck.side(!Qk, jk) + kk.from, Ck.forward(Qk, jk) ? 1 : -1, Ck.level) : rk.n.cursor(Ak + kk.from, yk.forward(Qk, jk) ? -1 : 1, yk.level)
    }

    function FR(kk, Rk, jk) {
      for (let rk = Rk; rk < jk; rk++) {
        let Rk = BR(kk.charCodeAt(rk));
        if (1 == Rk) return AR;
        if (2 == Rk || 4 == Rk) return CR
      }
      return AR
    }
    const HR = rk.s.define(),
      ZR = rk.s.define(),
      oR = rk.s.define(),
      tR = rk.s.define(),
      XR = rk.s.define(),
      xR = rk.s.define(),
      JR = rk.s.define(),
      NR = rk.s.define(),
      vR = rk.s.define(),
      fR = rk.s.define({
        combine: kk => kk.some((kk => kk))
      }),
      iR = rk.s.define({
        combine: kk => kk.some((kk => kk))
      }),
      VR = rk.s.define();
    class sR {
      constructor(kk, Rk, jk, rk, Yk) {
        let Qk = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.range = kk, this.y = Rk, this.x = jk, this.yMargin = rk, this.xMargin = Yk, this.isSnapshot = Qk
      }
      map(kk) {
        return kk.empty ? this : new sR(this.range.map(kk), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
      clip(kk) {
        return this.range.to <= kk.doc.length ? this : new sR(rk.n.cursor(kk.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
    }
    const uR = rk.F.define({
        map: (kk, Rk) => kk.map(Rk)
      }),
      PR = rk.F.define();

    function mR(kk, Rk, jk) {
      let rk = kk.facet(tR);
      rk.length ? rk[0](Rk) : window.onerror && window.onerror(String(Rk), jk, void 0, void 0, Rk) || (jk ? console.error(jk + ":", Rk) : console.error(Rk))
    }
    const hR = rk.s.define({
      combine: kk => !kk.length || kk[0]
    });
    let gR = 0;
    const eR = rk.s.define({
      combine: kk => kk.filter(((Rk, jk) => {
        for (let rk = 0; rk < jk; rk++)
          if (kk[rk].plugin == Rk.plugin) return !1;
        return !0
      }))
    });
    class WR {
      constructor(kk, Rk, jk, rk, Yk) {
        this.id = kk, this.create = Rk, this.domEventHandlers = jk, this.domEventObservers = rk, this.baseExtensions = Yk(this), this.extension = this.baseExtensions.concat(eR.of({
          plugin: this,
          arg: void 0
        }))
      }
      of(kk) {
        return this.baseExtensions.concat(eR.of({
          plugin: this,
          arg: kk
        }))
      }
      static define(kk, Rk) {
        const {
          eventHandlers: jk,
          eventObservers: rk,
          provide: Yk,
          VR: Qk
        } = Rk || {};
        return new WR(gR++, kk, jk, rk, (kk => {
          let Rk = [];
          return Qk && Rk.push(Rj.of((Rk => {
            let jk = Rk.plugin(kk);
            return jk ? Qk(jk) : Zk.none
          }))), Yk && Rk.push(Yk(kk)), Rk
        }))
      }
      static fromClass(kk, Rk) {
        return WR.define(((Rk, jk) => new kk(Rk, jk)), Rk)
      }
    }
    class OR {
      constructor(kk) {
        this.spec = kk, this.mustUpdate = null, this.value = null
      }
      get plugin() {
        return this.spec && this.spec.plugin
      }
      update(kk) {
        if (this.value) {
          if (this.mustUpdate) {
            let kk = this.mustUpdate;
            if (this.mustUpdate = null, this.value.update) try {
              this.value.update(kk)
            } catch (Rk) {
              if (mR(kk.state, Rk, "CodeMirror plugin crashed"), this.value.destroy) try {
                this.value.destroy()
              } catch (jk) {}
              this.deactivate()
            }
          }
        } else if (this.spec) try {
          this.value = this.spec.plugin.create(kk, this.spec.arg)
        } catch (Rk) {
          mR(kk.state, Rk, "CodeMirror plugin crashed"), this.deactivate()
        }
        return this
      }
      destroy(kk) {
        var Rk;
        if (null === (Rk = this.value) || void 0 === Rk ? void 0 : Rk.destroy) try {
          this.value.destroy()
        } catch (jk) {
          mR(kk.state, jk, "CodeMirror plugin crashed")
        }
      }
      deactivate() {
        this.spec = this.value = null
      }
    }
    const MR = rk.s.define(),
      kj = rk.s.define(),
      Rj = rk.s.define(),
      jj = rk.s.define(),
      rj = rk.s.define(),
      Yj = rk.s.define(),
      Qj = rk.s.define();

    function wj(kk, Rk) {
      let jk = kk.state.facet(Qj);
      if (!jk.length) return jk;
      let Yk = jk.map((Rk => Rk instanceof Function ? Rk(kk) : Rk)),
        Qk = [];
      return rk.A.spans(Yk, Rk.from, Rk.to, {
        point() {},
        span(kk, jk, rk, Yk) {
          let wk = kk - Rk.from,
            Tk = jk - Rk.from,
            ck = Qk;
          for (let Qk = rk.length - 1; Qk >= 0; Qk--, Yk--) {
            let kk, jk = rk[Qk].spec.bidiIsolate;
            if (null == jk && (jk = FR(Rk.text, wk, Tk)), Yk > 0 && ck.length && (kk = ck[ck.length - 1]).to == wk && kk.direction == jk) kk.to = Tk, ck = kk.inner;
            else {
              let kk = {
                from: wk,
                to: Tk,
                direction: jk,
                inner: []
              };
              ck.push(kk), ck = kk.inner
            }
          }
        }
      }), Qk
    }
    const Tj = rk.s.define();

    function cj(kk) {
      let Rk = 0,
        jk = 0,
        rk = 0,
        Yk = 0;
      for (let Qk of kk.state.facet(Tj)) {
        let wk = Qk(kk);
        wk && (null != wk.left && (Rk = Math.max(Rk, wk.left)), null != wk.right && (jk = Math.max(jk, wk.right)), null != wk.top && (rk = Math.max(rk, wk.top)), null != wk.bottom && (Yk = Math.max(Yk, wk.bottom)))
      }
      return {
        left: Rk,
        right: jk,
        top: rk,
        bottom: Yk
      }
    }
    const yj = rk.s.define();
    class Uj {
      constructor(kk, Rk, jk, rk) {
        this.fromA = kk, this.toA = Rk, this.fromB = jk, this.toB = rk
      }
      join(kk) {
        return new Uj(Math.min(this.fromA, kk.fromA), Math.max(this.toA, kk.toA), Math.min(this.fromB, kk.fromB), Math.max(this.toB, kk.toB))
      }
      addToSet(kk) {
        let Rk = kk.length,
          jk = this;
        for (; Rk > 0; Rk--) {
          let rk = kk[Rk - 1];
          if (!(rk.fromA > jk.toA)) {
            if (rk.toA < jk.fromA) break;
            jk = jk.join(rk), kk.splice(Rk - 1, 1)
          }
        }
        return kk.splice(Rk, 0, jk), kk
      }
      static extendWithRanges(kk, Rk) {
        if (0 == Rk.length) return kk;
        let jk = [];
        for (let rk = 0, Yk = 0, Qk = 0;;) {
          let wk = rk < kk.length ? kk[rk].fromB : 1e9,
            Tk = Yk < Rk.length ? Rk[Yk] : 1e9,
            ck = Math.min(wk, Tk);
          if (1e9 == ck) break;
          let yk = ck + Qk,
            Uk = ck,
            Ak = yk;
          for (;;)
            if (Yk < Rk.length && Rk[Yk] <= Uk) {
              let jk = Rk[Yk + 1];
              Yk += 2, Uk = Math.max(Uk, jk);
              for (let Rk = rk; Rk < kk.length && kk[Rk].fromB <= Uk; Rk++) Qk = kk[Rk].toA - kk[Rk].toB;
              Ak = Math.max(Ak, jk + Qk)
            } else {
              if (!(rk < kk.length && kk[rk].fromB <= Uk)) break;
              {
                let Rk = kk[rk++];
                Uk = Math.max(Uk, Rk.toB), Ak = Math.max(Ak, Rk.toA), Qk = Rk.toA - Rk.toB
              }
            } jk.push(new Uj(yk, Ak, ck, Uk))
        }
        return jk
      }
    }
    class Aj {
      constructor(kk, Rk, jk) {
        this.view = kk, this.state = Rk, this.transactions = jk, this.flags = 0, this.startState = kk.state, this.changes = rk.ChangeSet.empty(this.startState.doc.length);
        for (let rk of jk) this.changes = this.changes.compose(rk.changes);
        let Yk = [];
        this.changes.iterChangedRanges(((kk, Rk, jk, rk) => Yk.push(new Uj(kk, Rk, jk, rk)))), this.changedRanges = Yk
      }
      static create(kk, Rk, jk) {
        return new Aj(kk, Rk, jk)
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
        return this.transactions.some((kk => kk.selection))
      }
      get empty() {
        return 0 == this.flags && 0 == this.transactions.length
      }
    }
    const Cj = [];
    class Ej {
      constructor(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.dom = kk, this.length = Rk, this.flags = jk, this.parent = null, kk.cmTile = this
      }
      get breakAfter() {
        return 1 & this.flags
      }
      get children() {
        return Cj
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
      sync(kk) {
        if (this.flags |= 2, 4 & this.flags) {
          this.flags &= -5;
          let kk = this.domAttrs;
          kk && function(kk, Rk) {
            for (let jk = kk.attributes.length - 1; jk >= 0; jk--) {
              let rk = kk.attributes[jk].name;
              null == Rk[rk] && kk.removeAttribute(rk)
            }
            for (let jk in Rk) {
              let rk = Rk[jk];
              "style" == jk ? kk.style.cssText = rk : kk.getAttribute(jk) != rk && kk.setAttribute(jk, rk)
            }
          }(this.dom, kk)
        }
      }
      toString() {
        return this.constructor.name + (this.children.length ? `(${this.children})` : "") + (this.breakAfter ? "#" : "")
      }
      destroy() {
        this.parent = null
      }
      setDOM(kk) {
        this.dom = kk, kk.cmTile = this
      }
      get posAtStart() {
        return this.parent ? this.parent.posBefore(this) : 0
      }
      get posAtEnd() {
        return this.posAtStart + this.length
      }
      posBefore(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.posAtStart;
        for (let jk of this.children) {
          if (jk == kk) return Rk;
          Rk += jk.length + jk.breakAfter
        }
        throw new RangeError("Invalid child in posBefore")
      }
      posAfter(kk) {
        return this.posBefore(kk) + kk.length
      }
      covers(kk) {
        return !0
      }
      coordsIn(kk, Rk) {
        return null
      }
      domPosFor(kk, Rk) {
        let jk = Pk(this.dom),
          rk = this.length ? kk > 0 : Rk > 0;
        return new yR(this.parent.dom, jk + (rk ? 1 : 0), 0 == kk || kk == this.length)
      }
      markDirty(kk) {
        this.flags &= -3, kk && (this.flags |= 4), this.parent && 2 & this.parent.flags && this.parent.markDirty(!1)
      }
      get overrideDOMText() {
        return null
      }
      get root() {
        for (let kk = this; kk; kk = kk.parent)
          if (kk instanceof Dj) return kk;
        return null
      }
      static get(kk) {
        return kk.cmTile
      }
    }
    class Gj extends Ej {
      constructor(kk) {
        super(kk, 0), this._children = []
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
      append(kk) {
        this.children.push(kk), kk.parent = this
      }
      sync(kk) {
        if (2 & this.flags) return;
        super.sync(kk);
        let Rk, jk = this.dom,
          rk = null,
          Yk = (null === kk || void 0 === kk ? void 0 : kk.node) == jk ? kk : null,
          Qk = 0;
        for (let wk of this.children) {
          if (wk.sync(kk), Qk += wk.length + wk.breakAfter, Rk = rk ? rk.nextSibling : jk.firstChild, Yk && Rk != wk.dom && (Yk.written = !0), wk.dom.parentNode == jk)
            for (; Rk && Rk != wk.dom;) Rk = Lj(Rk);
          else jk.insertBefore(wk.dom, Rk);
          rk = wk.dom
        }
        for (Rk = rk ? rk.nextSibling : jk.firstChild, Yk && Rk && (Yk.written = !0); Rk;) Rk = Lj(Rk);
        this.length = Qk
      }
    }

    function Lj(kk) {
      let Rk = kk.nextSibling;
      return kk.parentNode.removeChild(kk), Rk
    }
    class Dj extends Gj {
      constructor(kk, Rk) {
        super(Rk), this.view = kk
      }
      owns(kk) {
        for (; kk; kk = kk.parent)
          if (kk == this) return !0;
        return !1
      }
      isBlock() {
        return !0
      }
      nearest(kk) {
        for (;;) {
          if (!kk) return null;
          let Rk = Ej.get(kk);
          if (Rk && this.owns(Rk)) return Rk;
          kk = kk.parentNode
        }
      }
      blockTiles(kk) {
        for (let Rk = [], jk = this, rk = 0, Yk = 0;;)
          if (rk == jk.children.length) {
            if (!Rk.length) return;
            jk = jk.parent, jk.breakAfter && Yk++, rk = Rk.pop()
          } else {
            let Qk = jk.children[rk++];
            if (Qk instanceof bj) Rk.push(rk), jk = Qk, rk = 0;
            else {
              let Rk = Yk + Qk.length,
                jk = kk(Qk, Yk);
              if (void 0 !== jk) return jk;
              Yk = Rk + Qk.breakAfter
            }
          }
      }
      resolveBlock(kk, Rk) {
        let jk, rk, Yk = -1,
          Qk = -1;
        if (this.blockTiles(((wk, Tk) => {
            let ck = Tk + wk.length;
            if (kk >= Tk && kk <= ck) {
              if (wk.isWidget() && Rk >= -1 && Rk <= 1) {
                if (32 & wk.flags) return !0;
                16 & wk.flags && (jk = void 0)
              }(Tk < kk || kk == ck && (Rk < -1 ? wk.length : wk.covers(1))) && (!jk || !wk.isWidget() && jk.isWidget()) && (jk = wk, Yk = kk - Tk), (ck > kk || kk == Tk && (Rk > 1 ? wk.length : wk.covers(-1))) && (!rk || !wk.isWidget() && rk.isWidget()) && (rk = wk, Qk = kk - Tk)
            }
          })), !jk && !rk) throw new Error("No tile at position " + kk);
        return jk && Rk < 0 || !rk ? {
          tile: jk,
          offset: Yk
        } : {
          tile: rk,
          offset: Qk
        }
      }
    }
    class bj extends Gj {
      constructor(kk, Rk) {
        super(kk), this.wrapper = Rk
      }
      isBlock() {
        return !0
      }
      covers(kk) {
        return !!this.children.length && (kk < 0 ? this.children[0].covers(-1) : this.lastChild.covers(1))
      }
      get domAttrs() {
        return this.wrapper.attributes
      }
      static of (kk, Rk) {
        let jk = new bj(Rk || document.createElement(kk.tagName), kk);
        return Rk || (jk.flags |= 4), jk
      }
    }
    class Bj extends Gj {
      constructor(kk, Rk) {
        super(kk), this.attrs = Rk
      }
      isLine() {
        return !0
      }
      static start(kk, Rk, jk) {
        let rk = new Bj(Rk || document.createElement("div"), kk);
        return Rk && jk || (rk.flags |= 4), rk
      }
      get domAttrs() {
        return this.attrs
      }
      resolveInline(kk, Rk, jk) {
        let rk = null,
          Yk = -1,
          Qk = null,
          wk = -1;
        ! function kk(Tk, ck) {
          for (let yk = 0, Uk = 0; yk < Tk.children.length && Uk <= ck; yk++) {
            let Ak = Tk.children[yk],
              Ck = Uk + Ak.length;
            Ck >= ck && (Ak.isComposite() ? kk(Ak, ck - Uk) : (!Qk || Qk.isHidden && (Rk > 0 || jk && Ij(Qk, Ak))) && (Ck > ck || 32 & Ak.flags) ? (Qk = Ak, wk = ck - Uk) : (Uk < ck || 16 & Ak.flags && !Ak.isHidden) && (rk = Ak, Yk = ck - Uk)), Uk = Ck
          }
        }(this, kk);
        let Tk = (Rk < 0 ? rk : Qk) || rk || Qk;
        return Tk ? {
          tile: Tk,
          offset: Tk == rk ? Yk : wk
        } : null
      }
      coordsIn(kk, Rk) {
        let jk = this.resolveInline(kk, Rk, !0);
        return jk ? jk.tile.coordsIn(Math.max(0, jk.offset), Rk) : function(kk) {
          let Rk = kk.dom.lastChild;
          if (!Rk) return kk.dom.getBoundingClientRect();
          let jk = sk(Rk);
          return jk[jk.length - 1] || null
        }(this)
      }
      domIn(kk, Rk) {
        let jk = this.resolveInline(kk, Rk);
        if (jk) {
          let {
            tile: kk,
            offset: rk
          } = jk;
          if (this.dom.contains(kk.dom)) return kk.isText() ? new yR(kk.dom, Math.min(kk.dom.nodeValue.length, rk)) : kk.domPosFor(rk, 16 & kk.flags ? 1 : 32 & kk.flags ? -1 : Rk);
          let Yk = jk.tile.parent,
            Qk = !1;
          for (let Rk of Yk.children) {
            if (Qk) return new yR(Rk.dom, 0);
            Rk == jk.tile && (Qk = !0)
          }
        }
        return new yR(this.dom, 0)
      }
    }

    function Ij(kk, Rk) {
      let jk = kk.coordsIn(0, 1),
        rk = Rk.coordsIn(0, 1);
      return jk && rk && rk.top < jk.bottom
    }
    class dj extends Gj {
      constructor(kk, Rk) {
        super(kk), this.mark = Rk
      }
      get domAttrs() {
        return this.mark.attrs
      }
      static of (kk, Rk) {
        let jk = new dj(Rk || document.createElement(kk.tagName), kk);
        return Rk || (jk.flags |= 4), jk
      }
    }
    class lj extends Ej {
      constructor(kk, Rk) {
        super(kk, Rk.length), this.text = Rk
      }
      sync(kk) {
        2 & this.flags || (super.sync(kk), this.dom.nodeValue != this.text && (kk && kk.node == this.dom && (kk.written = !0), this.dom.nodeValue = this.text))
      }
      isText() {
        return !0
      }
      toString() {
        return JSON.stringify(this.text)
      }
      coordsIn(kk, Rk) {
        let jk = this.dom.nodeValue.length;
        kk > jk && (kk = jk);
        let rk = kk,
          Yk = kk,
          Qk = 0;
        0 == kk && Rk < 0 || kk == jk && Rk >= 0 ? qk.chrome || qk.gecko || (kk ? (rk--, Qk = 1) : Yk < jk && (Yk++, Qk = -1)) : Rk < 0 ? rk-- : Yk < jk && Yk++;
        let wk = YR(this.dom, rk, Yk).getClientRects();
        if (!wk.length) return null;
        let Tk = wk[(Qk ? Qk < 0 : Rk >= 0) ? 0 : wk.length - 1];
        return qk.safari && !Qk && 0 == Tk.width && (Tk = Array.prototype.find.call(wk, (kk => kk.width)) || Tk), Qk ? ek(Tk, Qk < 0) : Tk || null
      }
      static of (kk, Rk) {
        let jk = new lj(Rk || document.createTextNode(kk), kk);
        return Rk || (jk.flags |= 2), jk
      }
    }
    class Sj extends Ej {
      constructor(kk, Rk, jk, rk) {
        super(kk, Rk, rk), this.widget = jk
      }
      isWidget() {
        return !0
      }
      get isHidden() {
        return this.widget.isHidden
      }
      covers(kk) {
        return !(48 & this.flags) && (this.flags & (kk < 0 ? 64 : 128)) > 0
      }
      coordsIn(kk, Rk) {
        return this.coordsInWidget(kk, Rk, !1)
      }
      coordsInWidget(kk, Rk, jk) {
        let rk = this.widget.coordsAt(this.dom, kk, Rk);
        if (rk) return rk;
        if (jk) return ek(this.dom.getBoundingClientRect(), this.length ? 0 == kk : Rk <= 0);
        {
          let Rk = this.dom.getClientRects(),
            jk = null;
          if (!Rk.length) return null;
          let rk = !!(16 & this.flags) || !(32 & this.flags) && kk > 0;
          for (let Yk = rk ? Rk.length - 1 : 0; jk = Rk[Yk], !(kk > 0 ? 0 == Yk : Yk == Rk.length - 1 || jk.top < jk.bottom); Yk += rk ? -1 : 1);
          return ek(jk, !rk)
        }
      }
      get overrideDOMText() {
        if (!this.length) return rk.K.empty;
        let {
          root: kk
        } = this;
        if (!kk) return rk.K.empty;
        let Rk = this.posAtStart;
        return kk.view.state.doc.slice(Rk, Rk + this.length)
      }
      destroy() {
        super.destroy(), this.widget.destroy(this.dom)
      }
      static of (kk, Rk, jk, rk, Yk) {
        return Yk || (Yk = kk.toDOM(Rk), kk.editable || (Yk.contentEditable = "false")), new Sj(Yk, jk, kk, rk)
      }
    }
    class qj extends Ej {
      constructor(kk) {
        let Rk = document.createElement("img");
        Rk.className = "cm-widgetBuffer", Rk.setAttribute("aria-hidden", "true"), super(Rk, 0, kk)
      }
      get isHidden() {
        return !0
      }
      get overrideDOMText() {
        return rk.K.empty
      }
      coordsIn(kk) {
        return this.dom.getBoundingClientRect()
      }
    }
    class nj {
      constructor(kk) {
        this.index = 0, this.beforeBreak = !1, this.parents = [], this.tile = kk
      }
      advance(kk, Rk, jk) {
        let {
          tile: rk,
          index: Yk,
          beforeBreak: Qk,
          parents: wk
        } = this;
        for (; kk || Rk > 0;)
          if (rk.isComposite())
            if (Qk) {
              if (!kk) break;
              jk && jk.break(), kk--, Qk = !1
            } else if (Yk == rk.children.length) {
          if (!kk && !wk.length) break;
          jk && jk.leave(rk), Qk = !!rk.breakAfter, ({
            tile: rk,
            index: Yk
          } = wk.pop()), Yk++
        } else {
          let Tk = rk.children[Yk],
            ck = Tk.breakAfter;
          !(Rk > 0 ? Tk.length <= kk : Tk.length < kk) || jk && !1 === jk.skip(Tk, 0, Tk.length) && Tk.isComposite ? (wk.push({
            tile: rk,
            index: Yk
          }), rk = Tk, Yk = 0, jk && Tk.isComposite() && jk.enter(Tk)) : (Qk = !!ck, Yk++, kk -= Tk.length)
        } else if (Yk == rk.length) Qk = !!rk.breakAfter, ({
          tile: rk,
          index: Yk
        } = wk.pop()), Yk++;
        else {
          if (!kk) break;
          {
            let Rk = Math.min(kk, rk.length - Yk);
            jk && jk.skip(rk, Yk, Yk + Rk), kk -= Rk, Yk += Rk
          }
        }
        return this.tile = rk, this.index = Yk, this.beforeBreak = Qk, this
      }
      get root() {
        return this.parents.length ? this.parents[0].tile : this.tile
      }
    }
    class Kj {
      constructor(kk, Rk, jk, rk) {
        this.from = kk, this.to = Rk, this.wrapper = jk, this.rank = rk
      }
    }
    class aj {
      constructor(kk, Rk, jk) {
        this.cache = kk, this.root = Rk, this.blockWrappers = jk, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.wrappers = [], this.wrapperPos = 0
      }
      addText(kk, Rk, jk, rk) {
        var Yk;
        this.flushBuffer();
        let Qk = this.ensureMarks(Rk, jk),
          wk = Qk.lastChild;
        if (wk && wk.isText() && !(8 & wk.flags) && wk.length + kk.length < 512) {
          this.cache.reused.set(wk, 2), (Qk.children[Qk.children.length - 1] = new lj(wk.dom, wk.text + kk)).parent = Qk
        } else Qk.append(rk || lj.of(kk, null === (Yk = this.cache.find(lj)) || void 0 === Yk ? void 0 : Yk.dom));
        this.pos += kk.length, this.afterWidget = null
      }
      addComposition(kk, Rk) {
        let jk = this.curLine;
        jk.dom != Rk.line.dom && (jk.setDOM(this.cache.reused.has(Rk.line) ? tj(Rk.line.dom) : Rk.line.dom), this.cache.reused.set(Rk.line, 2));
        let rk = jk;
        for (let wk = Rk.marks.length - 1; wk >= 0; wk--) {
          let kk = Rk.marks[wk],
            jk = rk.lastChild;
          if (jk instanceof dj && jk.mark.eq(kk.mark)) jk.dom != kk.dom && jk.setDOM(tj(kk.dom)), rk = jk;
          else {
            if (this.cache.reused.get(kk)) {
              let Rk = Ej.get(kk.dom);
              Rk && Rk.setDOM(tj(kk.dom))
            }
            let Rk = dj.of(kk.mark, kk.dom);
            rk.append(Rk), rk = Rk
          }
          this.cache.reused.set(kk, 2)
        }
        let Yk = Ej.get(kk.text);
        Yk && this.cache.reused.set(Yk, 2);
        let Qk = new lj(kk.text, kk.text.nodeValue);
        Qk.flags |= 8, rk.append(Qk)
      }
      addInlineWidget(kk, Rk, jk) {
        let rk = this.afterWidget && 48 & kk.flags && (48 & this.afterWidget.flags) == (48 & kk.flags);
        rk || this.flushBuffer();
        let Yk = this.ensureMarks(Rk, jk);
        rk || 16 & kk.flags || Yk.append(this.getBuffer(1)), Yk.append(kk), this.pos += kk.length, this.afterWidget = kk
      }
      addMark(kk, Rk, jk) {
        this.flushBuffer(), this.ensureMarks(Rk, jk).append(kk), this.pos += kk.length, this.afterWidget = null
      }
      addBlockWidget(kk) {
        this.getBlockPos().append(kk), this.pos += kk.length, this.lastBlock = kk, this.endLine()
      }
      continueWidget(kk) {
        (this.afterWidget || this.lastBlock).length += kk, this.pos += kk
      }
      addLineStart(kk, Rk) {
        var jk;
        kk || (kk = oj);
        let rk = Bj.start(kk, Rk || (null === (jk = this.cache.find(Bj)) || void 0 === jk ? void 0 : jk.dom), !!Rk);
        this.getBlockPos().append(this.lastBlock = this.curLine = rk)
      }
      addLine(kk) {
        this.getBlockPos().append(kk), this.pos += kk.length, this.lastBlock = kk, this.endLine()
      }
      addBreak() {
        this.lastBlock.flags |= 1, this.endLine(), this.pos++
      }
      addLineStartIfNotCovered(kk) {
        this.blockPosCovered() || this.addLineStart(kk)
      }
      ensureLine(kk) {
        this.curLine || this.addLineStart(kk)
      }
      ensureMarks(kk, Rk) {
        var jk;
        let rk = this.curLine;
        for (let Yk = kk.length - 1; Yk >= 0; Yk--) {
          let Qk, wk = kk[Yk];
          if (Rk > 0 && (Qk = rk.lastChild) && Qk instanceof dj && Qk.mark.eq(wk)) rk = Qk, Rk--;
          else {
            let kk = dj.of(wk, null === (jk = this.cache.find(dj, (kk => kk.mark.eq(wk)))) || void 0 === jk ? void 0 : jk.dom);
            rk.append(kk), rk = kk, Rk = 0
          }
        }
        return rk
      }
      endLine() {
        if (this.curLine) {
          this.flushBuffer();
          let kk = this.curLine.lastChild;
          kk && Zj(this.curLine, !1) && ("BR" == kk.dom.nodeName || !kk.isWidget() || qk.ios && Zj(this.curLine, !0)) || this.curLine.append(this.cache.findWidget(xj, 0, 32) || new Sj(xj.toDOM(), 0, xj, 32)), this.curLine = this.afterWidget = null
        }
      }
      updateBlockWrappers() {
        this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), this.wrappers.length = 0);
        for (let kk = this.wrappers.length - 1; kk >= 0; kk--) this.wrappers[kk].to < this.pos && this.wrappers.splice(kk, 1);
        for (let kk = this.blockWrappers; kk.value && kk.from <= this.pos; kk.next())
          if (kk.to >= this.pos) {
            let Rk = new Kj(kk.from, kk.to, kk.value, kk.rank),
              jk = this.wrappers.length;
            for (; jk > 0 && (this.wrappers[jk - 1].rank - Rk.rank || this.wrappers[jk - 1].to - Rk.to) < 0;) jk--;
            this.wrappers.splice(jk, 0, Rk)
          } this.wrapperPos = this.pos
      }
      getBlockPos() {
        var kk;
        this.updateBlockWrappers();
        let Rk = this.root;
        for (let jk of this.wrappers) {
          let rk = Rk.lastChild;
          if (jk.from < this.pos && rk instanceof bj && rk.wrapper.eq(jk.wrapper)) Rk = rk;
          else {
            let rk = bj.of(jk.wrapper, null === (kk = this.cache.find(bj, (kk => kk.wrapper.eq(jk.wrapper)))) || void 0 === kk ? void 0 : kk.dom);
            Rk.append(rk), Rk = rk
          }
        }
        return Rk
      }
      blockPosCovered() {
        let kk = this.lastBlock;
        return null != kk && !kk.breakAfter && (!kk.isWidget() || (160 & kk.flags) > 0)
      }
      getBuffer(kk) {
        let Rk = 2 | (kk < 0 ? 16 : 32),
          jk = this.cache.find(qj, void 0, 1);
        return jk && (jk.flags = Rk), jk || new qj(Rk)
      }
      flushBuffer() {
        !this.afterWidget || 32 & this.afterWidget.flags || (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null)
      }
    }
    class pj {
      constructor(kk) {
        this.skipCount = 0, this.text = "", this.textOff = 0, this.cursor = kk.iter()
      }
      skip(kk) {
        this.textOff + kk <= this.text.length ? this.textOff += kk : (this.skipCount += kk - (this.text.length - this.textOff), this.text = "", this.textOff = 0)
      }
      next(kk) {
        if (this.textOff == this.text.length) {
          let {
            value: Rk,
            lineBreak: jk,
            done: rk
          } = this.cursor.next(this.skipCount);
          if (this.skipCount = 0, rk) throw new Error("Ran out of text content when drawing inline views");
          this.text = Rk;
          let Yk = this.textOff = Math.min(kk, Rk.length);
          return jk ? null : Rk.slice(0, Yk)
        }
        let Rk = Math.min(this.text.length, this.textOff + kk),
          jk = this.text.slice(this.textOff, Rk);
        return this.textOff = Rk, jk
      }
    }
    const zj = [Sj, Bj, lj, dj, qj, bj, Dj];
    for (let ow = 0; ow < zj.length; ow++) zj[ow].bucket = ow;
    class Fj {
      constructor(kk) {
        this.view = kk, this.buckets = zj.map((() => [])), this.index = zj.map((() => 0)), this.reused = new Map
      }
      add(kk) {
        let Rk = kk.constructor.bucket,
          jk = this.buckets[Rk];
        jk.length < 6 ? jk.push(kk) : jk[this.index[Rk] = (this.index[Rk] + 1) % 6] = kk
      }
      find(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
          rk = kk.bucket,
          Yk = this.buckets[rk],
          Qk = this.index[rk];
        for (let wk = Yk.length - 1; wk >= 0; wk--) {
          let kk = (wk + Qk) % Yk.length,
            Tk = Yk[kk];
          if ((!Rk || Rk(Tk)) && !this.reused.has(Tk)) return Yk.splice(kk, 1), kk < Qk && this.index[rk]--, this.reused.set(Tk, jk), Tk
        }
        return null
      }
      findWidget(kk, Rk, jk) {
        let rk = this.buckets[0];
        if (rk.length)
          for (let Yk = 0, Qk = 0;; Yk++) {
            if (Yk == rk.length) {
              if (Qk) return null;
              Qk = 1, Yk = 0
            }
            let wk = rk[Yk];
            if (!this.reused.has(wk) && (0 == Qk ? wk.widget.compare(kk) : wk.widget.constructor == kk.constructor && kk.updateDOM(wk.dom, this.view, wk.widget))) return rk.splice(Yk, 1), Yk < this.index[0] && this.index[0]--, wk.widget == kk && wk.length == Rk && (497 & wk.flags) == jk ? (this.reused.set(wk, 1), wk) : (this.reused.set(wk, 2), new Sj(wk.dom, Rk, kk, -498 & wk.flags | jk))
          }
      }
      reuse(kk) {
        return this.reused.set(kk, 1), kk
      }
      maybeReuse(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        if (!this.reused.has(kk)) return this.reused.set(kk, Rk), kk.dom
      }
      clear() {
        for (let kk = 0; kk < this.buckets.length; kk++) this.buckets[kk].length = this.index[kk] = 0
      }
    }
    class Hj {
      constructor(kk, Rk, jk, Yk, Qk) {
        this.view = kk, this.VR = Yk, this.disallowBlockEffectsFor = Qk, this.openWidget = !1, this.openMarks = 0, this.cache = new Fj(kk), this.text = new pj(kk.state.doc), this.builder = new aj(this.cache, new Dj(kk, kk.contentDOM), rk.A.iter(jk)), this.cache.reused.set(Rk, 2), this.old = new nj(Rk), this.reuseWalker = {
          skip: (kk, Rk, jk) => {
            if (this.cache.add(kk), kk.isComposite()) return !1
          },
          enter: kk => this.cache.add(kk),
          leave: () => {},
          break: () => {}
        }
      }
      run(kk, Rk) {
        let jk = Rk && this.getCompositionContext(Rk.text);
        for (let rk = 0, Yk = 0, Qk = 0;;) {
          let wk = Qk < kk.length ? kk[Qk++] : null,
            Tk = wk ? wk.fromA : this.old.root.length;
          if (Tk > rk) {
            let kk = Tk - rk;
            this.preserve(kk, !Qk, !wk), rk = Tk, Yk += kk
          }
          if (!wk) break;
          Rk && wk.fromA <= Rk.range.fromA && wk.toA >= Rk.range.toA ? (this.forward(wk.fromA, Rk.range.fromA, Rk.range.fromA < Rk.range.toA ? 1 : -1), this.emit(Yk, Rk.range.fromB), this.cache.clear(), this.builder.addComposition(Rk, jk), this.text.skip(Rk.range.toB - Rk.range.fromB), this.forward(Rk.range.fromA, wk.toA), this.emit(Rk.range.toB, wk.toB)) : (this.forward(wk.fromA, wk.toA), this.emit(Yk, wk.toB)), Yk = wk.toB, rk = wk.toA
        }
        return this.builder.curLine && this.builder.endLine(), this.builder.root
      }
      preserve(kk, Rk, jk) {
        let rk = function(kk) {
            let Rk = [];
            for (let jk = kk.parents.length; jk > 1; jk--) {
              let rk = jk == kk.parents.length ? kk.tile : kk.parents[jk].tile;
              rk instanceof dj && Rk.push(rk.mark)
            }
            return Rk
          }(this.old),
          Yk = this.openMarks;
        this.old.advance(kk, jk ? 1 : -1, {
          skip: (kk, Rk, jk) => {
            if (kk.isWidget())
              if (this.openWidget) this.builder.continueWidget(jk - Rk);
              else {
                let Qk = jk > 0 || Rk < kk.length ? Sj.of(kk.widget, this.view, jk - Rk, 496 & kk.flags, this.cache.maybeReuse(kk)) : this.cache.reuse(kk);
                256 & Qk.flags ? (Qk.flags &= -2, this.builder.addBlockWidget(Qk)) : (this.builder.ensureLine(null), this.builder.addInlineWidget(Qk, rk, Yk), Yk = rk.length)
              }
            else if (kk.isText()) this.builder.ensureLine(null), Rk || jk != kk.length || this.cache.reused.has(kk) ? (this.cache.add(kk), this.builder.addText(kk.text.slice(Rk, jk), rk, Yk)) : this.builder.addText(kk.text, rk, Yk, this.cache.reuse(kk)), Yk = rk.length;
            else if (kk.isLine()) kk.flags &= -2, this.cache.reused.set(kk, 1), this.builder.addLine(kk);
            else if (kk instanceof qj) this.cache.add(kk);
            else {
              if (!(kk instanceof dj)) return !1;
              this.builder.ensureLine(null), this.builder.addMark(kk, rk, Yk), this.cache.reused.set(kk, 1), Yk = rk.length
            }
            this.openWidget = !1
          },
          enter: kk => {
            kk.isLine() ? this.builder.addLineStart(kk.attrs, this.cache.maybeReuse(kk)) : (this.cache.add(kk), kk instanceof dj && rk.unshift(kk.mark)), this.openWidget = !1
          },
          leave: kk => {
            kk.isLine() ? rk.length && (rk.length = Yk = 0) : kk instanceof dj && (rk.shift(), Yk = Math.min(Yk, rk.length))
          },
          break: () => {
            this.builder.addBreak(), this.openWidget = !1
          }
        }), this.text.skip(kk)
      }
      emit(kk, Rk) {
        let jk = null,
          Yk = this.builder,
          Qk = 0,
          wk = rk.A.spans(this.VR, kk, Rk, {
            point: (kk, Rk, rk, wk, Tk, ck) => {
              if (rk instanceof xk) {
                if (this.disallowBlockEffectsFor[ck]) {
                  if (rk.block) throw new RangeError("Block decorations may not be specified via plugins");
                  if (Rk > this.view.state.doc.lineAt(kk).to) throw new RangeError("Decorations that replace line breaks may not be specified via plugins")
                }
                if (Qk = wk.length, Tk > wk.length) Yk.continueWidget(Rk - kk);
                else {
                  let Qk = rk.widget || (rk.block ? Xj.block : Xj.inline),
                    ck = function(kk) {
                      let Rk = kk.isReplace ? (kk.startSide < 0 ? 64 : 0) | (kk.endSide > 0 ? 128 : 0) : kk.startSide > 0 ? 32 : 16;
                      kk.block && (Rk |= 256);
                      return Rk
                    }(rk),
                    yk = this.cache.findWidget(Qk, Rk - kk, ck) || Sj.of(Qk, this.view, Rk - kk, ck);
                  rk.block ? (rk.startSide > 0 && Yk.addLineStartIfNotCovered(jk), Yk.addBlockWidget(yk)) : (Yk.ensureLine(jk), Yk.addInlineWidget(yk, wk, Tk))
                }
                jk = null
              } else jk = function(kk, Rk) {
                let jk = Rk.spec.attributes,
                  rk = Rk.spec.class;
                if (!jk && !rk) return kk;
                kk || (kk = {
                  class: "cm-line"
                });
                jk && nk(jk, kk);
                rk && (kk.class += " " + rk);
                return kk
              }(jk, rk);
              Rk > kk && this.text.skip(Rk - kk)
            },
            span: (kk, Rk, rk, Qk) => {
              for (let wk = kk; wk < Rk;) {
                let Tk = this.text.next(Math.min(512, Rk - wk));
                null == Tk ? (Yk.addLineStartIfNotCovered(jk), Yk.addBreak(), wk++) : (Yk.ensureLine(jk), Yk.addText(Tk, rk, wk == kk ? Qk : rk.length), wk += Tk.length), jk = null
              }
            }
          });
        Yk.addLineStartIfNotCovered(jk), this.openWidget = wk > Qk, this.openMarks = wk
      }
      forward(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        Rk - kk <= 10 ? this.old.advance(Rk - kk, jk, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(Rk - kk - 10, -1), this.old.advance(5, jk, this.reuseWalker))
      }
      getCompositionContext(kk) {
        let Rk = [],
          jk = null;
        for (let rk = kk.parentNode;; rk = rk.parentNode) {
          let kk = Ej.get(rk);
          if (rk == this.view.contentDOM) break;
          kk instanceof dj ? Rk.push(kk) : (null === kk || void 0 === kk ? void 0 : kk.isLine()) ? jk = kk : kk instanceof bj || ("DIV" != rk.nodeName || jk || rk == this.view.contentDOM ? jk || Rk.push(dj.of(new tk({
            tagName: rk.nodeName.toLowerCase(),
            attributes: zk(rk)
          }), rk)) : jk = new Bj(rk, oj))
        }
        return {
          line: jk,
          marks: Rk
        }
      }
    }

    function Zj(kk, Rk) {
      let jk = kk => {
        for (let rk of kk.children)
          if ((Rk ? rk.isText() : rk.length) || jk(rk)) return !0;
        return !1
      };
      return jk(kk)
    }
    const oj = {
      class: "cm-line"
    };

    function tj(kk) {
      let Rk = Ej.get(kk);
      return Rk && Rk.setDOM(kk.cloneNode()), kk
    }
    class Xj extends Fk {
      constructor(kk) {
        super(), this.tag = kk
      }
      eq(kk) {
        return kk.tag == this.tag
      }
      toDOM() {
        return document.createElement(this.tag)
      }
      updateDOM(kk) {
        return kk.nodeName.toLowerCase() == this.tag
      }
      get isHidden() {
        return !0
      }
    }
    Xj.inline = new Xj("span"), Xj.block = new Xj("div");
    const xj = new class extends Fk {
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
    class Jj {
      constructor(kk) {
        this.view = kk, this.VR = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = Zk.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidthTo = 0, this.impreciseAnchor = null, this.impreciseHead = null, this.forceSelection = !1, this.lastUpdate = Date.now(), this.updateDeco(), this.tile = new Dj(kk, kk.contentDOM), this.updateInner([new Uj(0, 0, 0, kk.state.doc.length)], null)
      }
      update(kk) {
        var Rk;
        let jk = kk.changedRanges;
        this.minWidth > 0 && jk.length && (jk.every((kk => {
          let {
            fromA: Rk,
            toA: jk
          } = kk;
          return jk < this.minWidthFrom || Rk > this.minWidthTo
        })) ? (this.minWidthFrom = kk.changes.mapPos(this.minWidthFrom, 1), this.minWidthTo = kk.changes.mapPos(this.minWidthTo, 1)) : this.minWidth = this.minWidthFrom = this.minWidthTo = 0), this.updateEditContextFormatting(kk);
        let Yk = -1;
        this.view.inputState.composing >= 0 && !this.view.observer.editContext && ((null === (Rk = this.domChanged) || void 0 === Rk ? void 0 : Rk.newSel) ? Yk = this.domChanged.newSel.head : function(kk, Rk) {
          let jk = !1;
          Rk && kk.iterChangedRanges(((kk, rk) => {
            kk < Rk.to && rk > Rk.from && (jk = !0)
          }));
          return jk
        }(kk.changes, this.hasComposition) || kk.selectionSet || (Yk = kk.state.selection.main.head));
        let Qk = Yk > -1 ? function(kk, Rk, jk) {
          let rk = vj(kk, jk);
          if (!rk) return null;
          let {
            node: Yk,
            from: Qk,
            to: wk
          } = rk, Tk = Yk.nodeValue;
          if (/[\n\r]/.test(Tk)) return null;
          if (kk.state.doc.sliceString(rk.from, rk.to) != Tk) return null;
          let ck = Rk.invertedDesc;
          return {
            range: new Uj(ck.mapPos(Qk), ck.mapPos(wk), Qk, wk),
            text: Yk
          }
        }(this.view, kk.changes, Yk) : null;
        if (this.domChanged = null, this.hasComposition) {
          let {
            from: Rk,
            to: rk
          } = this.hasComposition;
          jk = new Uj(Rk, rk, kk.changes.mapPos(Rk, -1), kk.changes.mapPos(rk, 1)).addToSet(jk.slice())
        }
        this.hasComposition = Qk ? {
          from: Qk.range.fromB,
          to: Qk.range.toB
        } : null, (qk.ie || qk.chrome) && !Qk && kk && kk.state.doc.lines != kk.startState.doc.lines && (this.forceSelection = !0);
        let wk = this.VR,
          Tk = this.blockWrappers;
        this.updateDeco();
        let ck = function(kk, Rk, jk) {
          let Yk = new fj;
          return rk.A.compare(kk, Rk, jk, Yk), Yk.changes
        }(wk, this.VR, kk.changes);
        ck.length && (jk = Uj.extendWithRanges(jk, ck));
        let yk = function(kk, Rk, jk) {
          let Yk = new ij;
          return rk.A.compare(kk, Rk, jk, Yk), Yk.changes
        }(Tk, this.blockWrappers, kk.changes);
        return yk.length && (jk = Uj.extendWithRanges(jk, yk)), Qk && !jk.some((kk => kk.fromA <= Qk.range.fromA && kk.toA >= Qk.range.toA)) && (jk = Qk.range.addToSet(jk.slice())), !(2 & this.tile.flags && 0 == jk.length) && (this.updateInner(jk, Qk), kk.transactions.length && (this.lastUpdate = Date.now()), !0)
      }
      updateInner(kk, Rk) {
        this.view.viewState.mustMeasureContent = !0;
        let {
          observer: jk
        } = this.view;
        jk.ignore((() => {
          if (Rk || kk.length) {
            let jk = this.tile,
              rk = new Hj(this.view, jk, this.blockWrappers, this.VR, this.dynamicDecorationMap);
            Rk && Ej.get(Rk.text) && rk.cache.reused.set(Ej.get(Rk.text), 2), this.tile = rk.run(kk, Rk), Nj(jk, rk.cache.reused)
          }
          this.tile.dom.style.height = this.view.viewState.contentHeight / this.view.scaleY + "px", this.tile.dom.style.flexBasis = this.minWidth ? this.minWidth + "px" : "";
          let rk = qk.chrome || qk.ios ? {
            node: jk.selectionRange.focusNode,
            written: !1
          } : void 0;
          this.tile.sync(rk), !rk || !rk.written && jk.selectionRange.focusNode == rk.node && this.tile.dom.contains(rk.node) || (this.forceSelection = !0), this.tile.dom.style.height = ""
        }));
        let rk = [];
        if (this.view.viewport.from || this.view.viewport.to < this.view.state.doc.length)
          for (let Yk of this.tile.children) Yk.isWidget() && Yk.widget instanceof Vj && rk.push(Yk.dom);
        jk.updateGaps(rk)
      }
      updateEditContextFormatting(kk) {
        this.editContextFormatting = this.editContextFormatting.map(kk.changes);
        for (let Rk of kk.transactions)
          for (let kk of Rk.effects) kk.is(PR) && (this.editContextFormatting = kk.value)
      }
      updateSelection() {
        let kk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this.view.observer.selectionRange.focusNode || this.view.observer.readSelectionRange();
        let {
          dom: Rk
        } = this.tile, jk = this.view.root.activeElement, rk = jk == Rk, Yk = !rk && !(this.view.state.facet(hR) || Rk.tabIndex > -1) && Vk(Rk, this.view.observer.selectionRange) && !(jk && Rk.contains(jk));
        if (!(rk || kk || Yk)) return;
        let Qk = this.forceSelection;
        this.forceSelection = !1;
        let wk, Tk, ck = this.view.state.selection.main;
        if (ck.empty ? Tk = wk = this.inlineDOMNearPos(ck.anchor, ck.assoc || 1) : (Tk = this.inlineDOMNearPos(ck.head, ck.head == ck.from ? 1 : -1), wk = this.inlineDOMNearPos(ck.anchor, ck.anchor == ck.from ? 1 : -1)), qk.gecko && ck.empty && !this.hasComposition && (1 == (yk = wk).node.nodeType && yk.node.firstChild && (0 == yk.offset || "false" == yk.node.childNodes[yk.offset - 1].contentEditable) && (yk.offset == yk.node.childNodes.length || "false" == yk.node.childNodes[yk.offset].contentEditable))) {
          let kk = document.createTextNode("");
          this.view.observer.ignore((() => wk.node.insertBefore(kk, wk.node.childNodes[wk.offset] || null))), wk = Tk = new yR(kk, 0), Qk = !0
        }
        var yk;
        let Uk = this.view.observer.selectionRange;
        !Qk && Uk.focusNode && (uk(wk.node, wk.offset, Uk.anchorNode, Uk.anchorOffset) && uk(Tk.node, Tk.offset, Uk.focusNode, Uk.focusOffset) || this.suppressWidgetCursorChange(Uk, ck)) || (this.view.observer.ignore((() => {
          qk.android && qk.chrome && Rk.contains(Uk.focusNode) && function(kk, Rk) {
            for (let jk = kk; jk && jk != Rk; jk = jk.assignedSlot || jk.parentNode)
              if (1 == jk.nodeType && "false" == jk.contentEditable) return !0;
            return !1
          }(Uk.focusNode, Rk) && (Rk.blur(), Rk.focus({
            preventScroll: !0
          }));
          let kk = fk(this.view.root);
          if (kk)
            if (ck.empty) {
              if (qk.gecko) {
                let kk = (rk = wk.node, Qk = wk.offset, 1 != rk.nodeType ? 0 : (Qk && "false" == rk.childNodes[Qk - 1].contentEditable ? 1 : 0) | (Qk < rk.childNodes.length && "false" == rk.childNodes[Qk].contentEditable ? 2 : 0));
                if (kk && 3 != kk) {
                  let Rk = (1 == kk ? TR : cR)(wk.node, wk.offset);
                  Rk && (wk = new yR(Rk.node, Rk.offset))
                }
              }
              kk.collapse(wk.node, wk.offset), null != ck.bidiLevel && void 0 !== kk.caretBidiLevel && (kk.caretBidiLevel = ck.bidiLevel)
            } else if (kk.extend) {
            kk.collapse(wk.node, wk.offset);
            try {
              kk.extend(Tk.node, Tk.offset)
            } catch (yk) {}
          } else {
            let Rk = document.createRange();
            ck.anchor > ck.head && ([wk, Tk] = [Tk, wk]), Rk.setEnd(Tk.node, Tk.offset), Rk.setStart(wk.node, wk.offset), kk.removeAllRanges(), kk.addRange(Rk)
          } else;
          var rk, Qk;
          Yk && this.view.root.activeElement == Rk && (Rk.blur(), jk && jk.focus())
        })), this.view.observer.setSelectionRange(wk, Tk)), this.impreciseAnchor = wk.precise ? null : new yR(Uk.anchorNode, Uk.anchorOffset), this.impreciseHead = Tk.precise ? null : new yR(Uk.focusNode, Uk.focusOffset)
      }
      suppressWidgetCursorChange(kk, Rk) {
        return this.hasComposition && Rk.empty && uk(kk.focusNode, kk.focusOffset, kk.anchorNode, kk.anchorOffset) && this.posFromDOM(kk.focusNode, kk.focusOffset) == Rk.head
      }
      enforceCursorAssoc() {
        if (this.hasComposition) return;
        let {
          view: kk
        } = this, Rk = kk.state.selection.main, jk = fk(kk.root), {
          anchorNode: rk,
          anchorOffset: Yk
        } = kk.observer.selectionRange;
        if (!jk || !Rk.empty || !Rk.assoc || !jk.modify) return;
        let Qk = this.lineAt(Rk.head, Rk.assoc);
        if (!Qk) return;
        let wk = Qk.posAtStart;
        if (Rk.head == wk || Rk.head == wk + Qk.length) return;
        let Tk = this.coordsAt(Rk.head, -1),
          ck = this.coordsAt(Rk.head, 1);
        if (!Tk || !ck || Tk.bottom > ck.top) return;
        let yk = this.domAtPos(Rk.head + Rk.assoc, Rk.assoc);
        jk.collapse(yk.node, yk.offset), jk.modify("move", Rk.assoc < 0 ? "forward" : "backward", "lineboundary"), kk.observer.readSelectionRange();
        let Uk = kk.observer.selectionRange;
        kk.docView.posFromDOM(Uk.anchorNode, Uk.anchorOffset) != Rk.from && jk.collapse(rk, Yk)
      }
      posFromDOM(kk, Rk) {
        let jk = this.tile.nearest(kk);
        if (!jk) return 2 & this.tile.dom.compareDocumentPosition(kk) ? 0 : this.view.state.doc.length;
        let rk = jk.posAtStart;
        if (!jk.isComposite()) return jk.isText() ? kk == jk.dom ? rk + Rk : rk + (Rk ? jk.length : 0) : rk;
        {
          let Yk;
          if (kk == jk.dom) Yk = jk.dom.childNodes[Rk];
          else {
            let rk = 0 == gk(kk) ? 0 : 0 == Rk ? -1 : 1;
            for (;;) {
              let Rk = kk.parentNode;
              if (Rk == jk.dom) break;
              0 == rk && Rk.firstChild != Rk.lastChild && (rk = kk == Rk.firstChild ? -1 : 1), kk = Rk
            }
            Yk = rk < 0 ? kk : kk.nextSibling
          }
          if (Yk == jk.dom.firstChild) return rk;
          for (; Yk && !Ej.get(Yk);) Yk = Yk.nextSibling;
          if (!Yk) return rk + jk.length;
          for (let kk = 0, Rk = rk;; kk++) {
            let rk = jk.children[kk];
            if (rk.dom == Yk) return Rk;
            Rk += rk.length + rk.breakAfter
          }
        }
      }
      domAtPos(kk, Rk) {
        let {
          tile: jk,
          offset: rk
        } = this.tile.resolveBlock(kk, Rk);
        return jk.isWidget() ? jk.domPosFor(kk, Rk) : jk.domIn(rk, Rk)
      }
      inlineDOMNearPos(kk, Rk) {
        let jk, rk, Yk = -1,
          Qk = !1,
          wk = -1,
          Tk = !1;
        return this.tile.blockTiles(((Rk, ck) => {
          if (Rk.isWidget()) {
            if (32 & Rk.flags && ck >= kk) return !0;
            16 & Rk.flags && (Qk = !0)
          } else {
            let yk = ck + Rk.length;
            if (ck <= kk && (jk = Rk, Yk = kk - ck, Qk = yk < kk), yk >= kk && !rk && (rk = Rk, wk = kk - ck, Tk = ck > kk), ck > kk && rk) return !0
          }
        })), jk || rk ? (Qk && rk ? jk = null : Tk && jk && (rk = null), jk && Rk < 0 || !rk ? jk.domIn(Yk, Rk) : rk.domIn(wk, Rk)) : this.domAtPos(kk, Rk)
      }
      coordsAt(kk, Rk) {
        let {
          tile: jk,
          offset: rk
        } = this.tile.resolveBlock(kk, Rk);
        return jk.isWidget() ? jk.widget instanceof Vj ? null : jk.coordsInWidget(rk, Rk, !0) : jk.coordsIn(rk, Rk)
      }
      lineAt(kk, Rk) {
        let {
          tile: jk
        } = this.tile.resolveBlock(kk, Rk);
        return jk.isLine() ? jk : null
      }
      coordsForChar(kk) {
        let {
          tile: Rk,
          offset: jk
        } = this.tile.resolveBlock(kk, 1);
        if (!Rk.isLine()) return null;
        return function kk(Rk, jk) {
          if (Rk.isComposite())
            for (let rk of Rk.children) {
              if (rk.length >= jk) {
                let Rk = kk(rk, jk);
                if (Rk) return Rk
              }
              if ((jk -= rk.length) < 0) break
            } else if (Rk.isText() && jk < Rk.length) {
              let kk = (0, rk.X)(Rk.text, jk);
              if (kk == jk) return null;
              let Yk = YR(Rk.dom, jk, kk).getClientRects();
              for (let Rk = 0; Rk < Yk.length; Rk++) {
                let kk = Yk[Rk];
                if (Rk == Yk.length - 1 || kk.top < kk.bottom && kk.left < kk.right) return kk
              }
            } return null
        }(Rk, jk)
      }
      measureVisibleLineHeights(kk) {
        let Rk = [],
          {
            from: jk,
            to: rk
          } = kk,
          Yk = this.view.contentDOM.clientWidth,
          Qk = Yk > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1,
          wk = -1,
          Tk = this.view.textDirection == UR.LTR,
          ck = 0,
          yk = (kk, Uk, Ak) => {
            for (let Ck = 0; Ck < kk.children.length && !(Uk > rk); Ck++) {
              let rk = kk.children[Ck],
                Ek = Uk + rk.length,
                Gk = rk.dom.getBoundingClientRect(),
                {
                  height: Lk
                } = Gk;
              if (Ak && !Ck && (ck += Gk.top - Ak.top), rk instanceof bj) Ek > jk && yk(rk, Uk, Gk);
              else if (Uk >= jk && (ck > 0 && Rk.push(-ck), Rk.push(Lk + ck), ck = 0, Qk)) {
                let kk = rk.dom.lastChild,
                  Rk = kk ? sk(kk) : [];
                if (Rk.length) {
                  let kk = Rk[Rk.length - 1],
                    jk = Tk ? kk.right - Gk.left : Gk.right - kk.left;
                  jk > wk && (wk = jk, this.minWidth = Yk, this.minWidthFrom = Uk, this.minWidthTo = Ek)
                }
              }
              Ak && Ck == kk.children.length - 1 && (ck += Ak.bottom - Gk.bottom), Uk = Ek + rk.breakAfter
            }
          };
        return yk(this.tile, 0, null), Rk
      }
      textDirectionAt(kk) {
        let {
          tile: Rk
        } = this.tile.resolveBlock(kk, 1);
        return "rtl" == getComputedStyle(Rk.dom).direction ? UR.RTL : UR.LTR
      }
      measureTextSize() {
        let kk = this.tile.blockTiles((kk => {
          if (kk.isLine() && kk.children.length && kk.length <= 20) {
            let Rk, jk = 0;
            for (let rk of kk.children) {
              if (!rk.isText() || /[^ -~]/.test(rk.text)) return;
              let kk = sk(rk.dom);
              if (1 != kk.length) return;
              jk += kk[0].width, Rk = kk[0].height
            }
            if (jk) return {
              lineHeight: kk.dom.getBoundingClientRect().height,
              charWidth: jk / kk.length,
              textHeight: Rk
            }
          }
        }));
        if (kk) return kk;
        let Rk, jk, rk, Yk = document.createElement("div");
        return Yk.className = "cm-line", Yk.style.width = "99999px", Yk.style.position = "absolute", Yk.textContent = "abc def ghi jkl mno pqr stu", this.view.observer.ignore((() => {
          this.tile.dom.appendChild(Yk);
          let kk = sk(Yk.firstChild)[0];
          Rk = Yk.getBoundingClientRect().height, jk = kk && kk.width ? kk.width / 27 : 7, rk = kk && kk.height ? kk.height : Rk, Yk.remove()
        })), {
          lineHeight: Rk,
          charWidth: jk,
          textHeight: rk
        }
      }
      computeBlockGapDeco() {
        let kk = [],
          Rk = this.view.viewState;
        for (let jk = 0, rk = 0;; rk++) {
          let Yk = rk == Rk.viewports.length ? null : Rk.viewports[rk],
            Qk = Yk ? Yk.from - 1 : this.view.state.doc.length;
          if (Qk > jk) {
            let rk = (Rk.lineBlockAt(Qk).bottom - Rk.lineBlockAt(jk).top) / this.view.scaleY;
            kk.push(Zk.replace({
              widget: new Vj(rk),
              block: !0,
              inclusive: !0,
              isBlockGap: !0
            }).range(jk, Qk))
          }
          if (!Yk) break;
          jk = Yk.to + 1
        }
        return Zk.set(kk)
      }
      updateDeco() {
        let kk = 1,
          Rk = this.view.state.facet(Rj).map((Rk => (this.dynamicDecorationMap[kk++] = "function" == typeof Rk) ? Rk(this.view) : Rk)),
          jk = !1,
          Yk = this.view.state.facet(rj).map(((kk, Rk) => {
            let rk = "function" == typeof kk;
            return rk && (jk = !0), rk ? kk(this.view) : kk
          }));
        for (Yk.length && (this.dynamicDecorationMap[kk++] = jk, Rk.push(rk.A.join(Yk))), this.VR = [this.editContextFormatting, ...Rk, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco]; kk < this.VR.length;) this.dynamicDecorationMap[kk++] = !1;
        this.blockWrappers = this.view.state.facet(jj).map((kk => "function" == typeof kk ? kk(this.view) : kk))
      }
      scrollIntoView(kk) {
        var Rk;
        if (kk.isSnapshot) {
          let Rk = this.view.viewState.lineBlockAt(kk.range.head);
          return this.view.scrollDOM.scrollTop = Rk.top - kk.yMargin, void(this.view.scrollDOM.scrollLeft = kk.xMargin)
        }
        for (let Uk of this.view.state.facet(VR)) try {
          if (Uk(this.view, kk.range, kk)) return !0
        } catch (yk) {
          mR(this.view.state, yk, "scroll handler")
        }
        let jk, {
            range: rk
          } = kk,
          Yk = this.coordsAt(rk.head, null !== (Rk = rk.assoc) && void 0 !== Rk ? Rk : rk.empty ? 0 : rk.head > rk.anchor ? -1 : 1);
        if (!Yk) return;
        !rk.empty && (jk = this.coordsAt(rk.anchor, rk.anchor > rk.head ? -1 : 1)) && (Yk = {
          left: Math.min(Yk.left, jk.left),
          top: Math.min(Yk.top, jk.top),
          right: Math.max(Yk.right, jk.right),
          bottom: Math.max(Yk.bottom, jk.bottom)
        });
        let Qk = cj(this.view),
          wk = {
            left: Yk.left - Qk.left,
            top: Yk.top - Qk.top,
            right: Yk.right + Qk.right,
            bottom: Yk.bottom + Qk.bottom
          },
          {
            offsetWidth: Tk,
            offsetHeight: ck
          } = this.view.scrollDOM;
        if (function(kk, Rk, jk, rk, Yk, Qk, wk, Tk) {
            let ck = kk.ownerDocument,
              yk = ck.defaultView || window;
            for (let Uk = kk, Ak = !1; Uk && !Ak;)
              if (1 == Uk.nodeType) {
                let kk, Ck = Uk == ck.body,
                  Ek = 1,
                  Gk = 1;
                if (Ck) kk = Wk(yk);
                else {
                  if (/^(fixed|sticky)$/.test(getComputedStyle(Uk).position) && (Ak = !0), Uk.scrollHeight <= Uk.clientHeight && Uk.scrollWidth <= Uk.clientWidth) {
                    Uk = Uk.assignedSlot || Uk.parentNode;
                    continue
                  }
                  let Rk = Uk.getBoundingClientRect();
                  ({
                    scaleX: Ek,
                    scaleY: Gk
                  } = Ok(Uk, Rk)), kk = {
                    left: Rk.left,
                    right: Rk.left + Uk.clientWidth * Ek,
                    top: Rk.top,
                    bottom: Rk.top + Uk.clientHeight * Gk
                  }
                }
                let Lk = 0,
                  Dk = 0;
                if ("nearest" == Yk) Rk.top < kk.top + wk ? (Dk = Rk.top - (kk.top + wk), jk > 0 && Rk.bottom > kk.bottom + Dk && (Dk = Rk.bottom - kk.bottom + wk)) : Rk.bottom > kk.bottom - wk && (Dk = Rk.bottom - kk.bottom + wk, jk < 0 && Rk.top - Dk < kk.top && (Dk = Rk.top - (kk.top + wk)));
                else {
                  let rk = Rk.bottom - Rk.top,
                    Qk = kk.bottom - kk.top;
                  Dk = ("center" == Yk && rk <= Qk ? Rk.top + rk / 2 - Qk / 2 : "start" == Yk || "center" == Yk && jk < 0 ? Rk.top - wk : Rk.bottom - Qk + wk) - kk.top
                }
                if ("nearest" == rk ? Rk.left < kk.left + Qk ? (Lk = Rk.left - (kk.left + Qk), jk > 0 && Rk.right > kk.right + Lk && (Lk = Rk.right - kk.right + Qk)) : Rk.right > kk.right - Qk && (Lk = Rk.right - kk.right + Qk, jk < 0 && Rk.left < kk.left + Lk && (Lk = Rk.left - (kk.left + Qk))) : Lk = ("center" == rk ? Rk.left + (Rk.right - Rk.left) / 2 - (kk.right - kk.left) / 2 : "start" == rk == Tk ? Rk.left - Qk : Rk.right - (kk.right - kk.left) + Qk) - kk.left, Lk || Dk)
                  if (Ck) yk.scrollBy(Lk, Dk);
                  else {
                    let kk = 0,
                      jk = 0;
                    if (Dk) {
                      let kk = Uk.scrollTop;
                      Uk.scrollTop += Dk / Gk, jk = (Uk.scrollTop - kk) * Gk
                    }
                    if (Lk) {
                      let Rk = Uk.scrollLeft;
                      Uk.scrollLeft += Lk / Ek, kk = (Uk.scrollLeft - Rk) * Ek
                    }
                    Rk = {
                      left: Rk.left - kk,
                      top: Rk.top - jk,
                      right: Rk.right - kk,
                      bottom: Rk.bottom - jk
                    }, kk && Math.abs(kk - Lk) < 1 && (rk = "nearest"), jk && Math.abs(jk - Dk) < 1 && (Yk = "nearest")
                  } if (Ck) break;
                (Rk.top < kk.top || Rk.bottom > kk.bottom || Rk.left < kk.left || Rk.right > kk.right) && (Rk = {
                  left: Math.max(Rk.left, kk.left),
                  right: Math.min(Rk.right, kk.right),
                  top: Math.max(Rk.top, kk.top),
                  bottom: Math.min(Rk.bottom, kk.bottom)
                }), Uk = Uk.assignedSlot || Uk.parentNode
              } else {
                if (11 != Uk.nodeType) break;
                Uk = Uk.host
              }
          }(this.view.scrollDOM, wk, rk.head < rk.anchor ? -1 : 1, kk.x, kk.y, Math.max(Math.min(kk.xMargin, Tk), -Tk), Math.max(Math.min(kk.yMargin, ck), -ck), this.view.textDirection == UR.LTR), window.visualViewport && window.innerHeight - window.visualViewport.height > 1 && (Yk.top > window.pageYOffset + window.visualViewport.offsetTop + window.visualViewport.height || Yk.bottom < window.pageYOffset + window.visualViewport.offsetTop)) {
          let kk = this.view.docView.lineAt(rk.head, 1);
          kk && kk.dom.scrollIntoView({
            block: "nearest"
          })
        }
      }
      lineHasWidget(kk) {
        let Rk = kk => kk.isWidget() || kk.children.some(Rk);
        return Rk(this.tile.resolveBlock(kk, 1).tile)
      }
      destroy() {
        Nj(this.tile)
      }
    }

    function Nj(kk, Rk) {
      let jk = null === Rk || void 0 === Rk ? void 0 : Rk.get(kk);
      if (1 != jk) {
        null == jk && kk.destroy();
        for (let jk of kk.children) Nj(jk, Rk)
      }
    }

    function vj(kk, Rk) {
      let jk = kk.observer.selectionRange;
      if (!jk.focusNode) return null;
      let rk = TR(jk.focusNode, jk.focusOffset),
        Yk = cR(jk.focusNode, jk.focusOffset),
        Qk = rk || Yk;
      if (Yk && rk && Yk.node != rk.node) {
        let Rk = Ej.get(Yk.node);
        if (!Rk || Rk.isText() && Rk.text != Yk.node.nodeValue) Qk = Yk;
        else if (kk.docView.lastCompositionAfterCursor) {
          let kk = Ej.get(rk.node);
          !kk || kk.isText() && kk.text != rk.node.nodeValue || (Qk = Yk)
        }
      }
      if (kk.docView.lastCompositionAfterCursor = Qk != rk, !Qk) return null;
      let wk = Rk - Qk.offset;
      return {
        from: wk,
        to: wk + Qk.node.nodeValue.length,
        node: Qk.node
      }
    }
    let fj = class {
      constructor() {
        this.changes = []
      }
      compareRange(kk, Rk) {
        Nk(kk, Rk, this.changes)
      }
      comparePoint(kk, Rk) {
        Nk(kk, Rk, this.changes)
      }
      boundChange(kk) {
        Nk(kk, kk, this.changes)
      }
    };
    class ij {
      constructor() {
        this.changes = []
      }
      compareRange(kk, Rk) {
        Nk(kk, Rk, this.changes)
      }
      comparePoint() {}
      boundChange(kk) {
        Nk(kk, kk, this.changes)
      }
    }
    class Vj extends Fk {
      constructor(kk) {
        super(), this.height = kk
      }
      toDOM() {
        let kk = document.createElement("div");
        return kk.className = "cm-gap", this.updateDOM(kk), kk
      }
      eq(kk) {
        return kk.height == this.height
      }
      updateDOM(kk) {
        return kk.style.height = this.height + "px", !0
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

    function sj(kk, Rk, jk) {
      let rk = kk.lineBlockAt(Rk);
      if (Array.isArray(rk.type)) {
        let kk;
        for (let Yk of rk.type) {
          if (Yk.from > Rk) break;
          if (!(Yk.to < Rk)) {
            if (Yk.from < Rk && Yk.to > Rk) return Yk;
            kk && (Yk.type != Hk.Text || kk.type == Yk.type && !(jk < 0 ? Yk.from < Rk : Yk.to > Rk)) || (kk = Yk)
          }
        }
        return kk || rk
      }
      return rk
    }

    function uj(kk, Rk, jk, rk) {
      let Yk = kk.state.doc.lineAt(Rk.head),
        Qk = kk.bidiSpans(Yk),
        wk = kk.textDirectionAt(Yk.from);
      for (let Tk = Rk, ck = null;;) {
        let Rk = zR(Yk, Qk, wk, Tk, jk),
          yk = pR;
        if (!Rk) {
          if (Yk.number == (jk ? kk.state.doc.lines : 1)) return Tk;
          yk = "\n", Yk = kk.state.doc.line(Yk.number + (jk ? 1 : -1)), Qk = kk.bidiSpans(Yk), Rk = kk.visualLineSide(Yk, !jk)
        }
        if (ck) {
          if (!ck(yk)) return Tk
        } else {
          if (!rk) return Rk;
          ck = rk(yk)
        }
        Tk = Rk
      }
    }

    function Pj(kk, Rk, jk) {
      for (;;) {
        let rk = 0;
        for (let Yk of kk) Yk.between(Rk - 1, Rk + 1, ((kk, Yk, Qk) => {
          if (Rk > kk && Rk < Yk) {
            let Qk = rk || jk || (Rk - kk < Yk - Rk ? -1 : 1);
            Rk = Qk < 0 ? kk : Yk, rk = Qk
          }
        }));
        if (!rk) return Rk
      }
    }

    function mj(kk, Rk) {
      let jk = null;
      for (let Yk = 0; Yk < Rk.AC.length; Yk++) {
        let Qk = Rk.AC[Yk],
          wk = null;
        if (Qk.empty) {
          let Rk = Pj(kk, Qk.from, 0);
          Rk != Qk.from && (wk = rk.n.cursor(Rk, -1))
        } else {
          let Rk = Pj(kk, Qk.from, -1),
            jk = Pj(kk, Qk.to, 1);
          Rk == Qk.from && jk == Qk.to || (wk = rk.n.range(Qk.from == Qk.anchor ? Rk : jk, Qk.from == Qk.head ? Rk : jk))
        }
        wk && (jk || (jk = Rk.AC.slice()), jk[Yk] = wk)
      }
      return jk ? rk.n.create(jk, Rk.mainIndex) : Rk
    }

    function hj(kk, Rk, jk) {
      let Yk = Pj(kk.state.facet(Yj).map((Rk => Rk(kk))), jk.from, Rk.head > jk.from ? -1 : 1);
      return Yk == jk.from ? jk : rk.n.cursor(Yk, Yk < jk.from ? 1 : -1)
    }
    class gj {
      constructor(kk, Rk) {
        this.pos = kk, this.assoc = Rk
      }
    }

    function ej(kk, Rk, jk, Yk) {
      let Qk, wk = kk.contentDOM.getBoundingClientRect(),
        Tk = wk.top + kk.viewState.paddingTop,
        {
          x: ck,
          y: yk
        } = Rk,
        Uk = yk - Tk;
      for (;;) {
        if (Uk < 0) return new gj(0, 1);
        if (Uk > kk.viewState.docHeight) return new gj(kk.state.doc.length, -1);
        if (Qk = kk.elementAtHeight(Uk), null == Yk) break;
        if (Qk.type == Hk.Text) {
          if (Yk < 0 ? Qk.to < kk.viewport.from : Qk.from > kk.viewport.to) break;
          let Rk = kk.docView.coordsAt(Yk < 0 ? Qk.from : Qk.to, Yk > 0 ? -1 : 1);
          if (Rk && (Yk < 0 ? Rk.top <= Uk + Tk : Rk.bottom >= Uk + Tk)) break
        }
        let Rk = kk.viewState.heightOracle.textHeight / 2;
        Uk = Yk > 0 ? Qk.bottom + Rk : Qk.top - Rk
      }
      if (kk.viewport.from >= Qk.to || kk.viewport.to <= Qk.from) {
        if (jk) return null;
        if (Qk.type == Hk.Text) {
          let Rk = function(kk, Rk, jk, Yk, Qk) {
            let wk = Math.round((Yk - Rk.left) * kk.defaultCharacterWidth);
            if (kk.lineWrapping && jk.height > 1.5 * kk.defaultLineHeight) {
              let Rk = kk.viewState.heightOracle.textHeight;
              wk += Math.floor((Qk - jk.top - .5 * (kk.defaultLineHeight - Rk)) / Rk) * kk.viewState.heightOracle.lineLength
            }
            let Tk = kk.state.sliceDoc(jk.from, jk.to);
            return jk.from + (0, rk._)(Tk, wk, kk.state.tabSize)
          }(kk, wk, Qk, ck, yk);
          return new gj(Rk, Rk == Qk.from ? 1 : -1)
        }
      }
      if (Qk.type != Hk.Text) return Uk < (Qk.top + Qk.bottom) / 2 ? new gj(Qk.from, 1) : new gj(Qk.to, -1);
      let Ak = kk.docView.lineAt(Qk.from, 2);
      return Ak && Ak.length == Qk.length || (Ak = kk.docView.lineAt(Qk.from, -2)), new Wj(kk, ck, yk, kk.textDirectionAt(Qk.from)).scanTile(Ak, Qk.from)
    }
    class Wj {
      constructor(kk, Rk, jk, rk) {
        this.view = kk, this.x = Rk, this.y = jk, this.baseDir = rk, this.line = null, this.spans = null
      }
      bidiSpansAt(kk) {
        return (!this.line || this.line.from > kk || this.line.to < kk) && (this.line = this.view.state.doc.lineAt(kk), this.spans = this.view.bidiSpans(this.line)), this
      }
      baseDirAt(kk, Rk) {
        let {
          line: jk,
          spans: rk
        } = this.bidiSpansAt(kk);
        return rk[dR.find(rk, kk - jk.from, -1, Rk)].level == this.baseDir
      }
      dirAt(kk, Rk) {
        let {
          line: jk,
          spans: rk
        } = this.bidiSpansAt(kk);
        return rk[dR.find(rk, kk - jk.from, -1, Rk)].dir
      }
      bidiIn(kk, Rk) {
        let {
          spans: jk,
          line: rk
        } = this.bidiSpansAt(kk);
        return jk.length > 1 || jk.length && (jk[0].level != this.baseDir || jk[0].to + rk.from < Rk)
      }
      scan(kk, Rk) {
        let jk, rk, Yk, Qk = 0,
          wk = kk.length - 1,
          Tk = new Set,
          ck = this.bidiIn(kk[0], kk[wk]),
          yk = -1,
          Uk = 1e9;
        kk: for (; Qk < wk;) {
          let Ak = wk - Qk,
            Ck = Qk + wk >> 1;
          Rk: if (Tk.has(Ck)) {
            let kk = Qk + Math.floor(Math.random() * Ak);
            for (let Rk = 0; Rk < Ak; Rk++) {
              if (!Tk.has(kk)) {
                Ck = kk;
                break Rk
              }
              kk++, kk == wk && (kk = Qk)
            }
            break kk
          } Tk.add(Ck);
          let Ek = Rk(Ck);
          if (Ek)
            for (let Rk = 0; Rk < Ek.length; Rk++) {
              let Tk = Ek[Rk],
                Ak = 0;
              if (!(0 == Tk.width && Ek.length > 1)) {
                if (Tk.bottom < this.y)(!jk || jk.bottom < Tk.bottom) && (jk = Tk), Ak = 1;
                else if (Tk.top > this.y)(!rk || rk.top > Tk.top) && (rk = Tk), Ak = -1;
                else {
                  let kk = Tk.left > this.x ? this.x - Tk.left : Tk.right < this.x ? this.x - Tk.right : 0,
                    Rk = Math.abs(kk);
                  Rk < Uk && (yk = Ck, Uk = Rk, Yk = Tk), kk && (Ak = kk < 0 == (this.baseDir == UR.LTR) ? -1 : 1)
                } - 1 != Ak || ck && !this.baseDirAt(kk[Ck], 1) ? 1 != Ak || ck && !this.baseDirAt(kk[Ck + 1], -1) || (Qk = Ck + 1) : wk = Ck
              }
            }
        }
        if (!Yk) {
          let Yk = jk && (!rk || this.y - jk.bottom < rk.top - this.y) ? jk : rk;
          return this.y = (Yk.top + Yk.bottom) / 2, this.scan(kk, Rk)
        }
        if (Uk) {
          if (jk && jk.bottom > Yk.top) return this.y = jk.bottom - 1, this.scan(kk, Rk);
          if (rk && rk.top < Yk.bottom) return this.y = rk.top + 1, this.scan(kk, Rk)
        }
        let Ak = (ck ? this.dirAt(kk[yk], 1) : this.baseDir) == UR.LTR;
        return {
          i: yk,
          after: this.x > (Yk.left + Yk.right) / 2 == Ak
        }
      }
      scanText(kk, Rk) {
        let jk = [];
        for (let Qk = 0; Qk < kk.length; Qk = (0, rk.X)(kk.text, Qk)) jk.push(Rk + Qk);
        jk.push(Rk + kk.length);
        let Yk = this.scan(jk, (rk => {
          let Yk = jk[rk] - Rk,
            Qk = jk[rk + 1] - Rk;
          return YR(kk.dom, Yk, Qk).getClientRects()
        }));
        return Yk.after ? new gj(jk[Yk.i + 1], -1) : new gj(jk[Yk.i], 1)
      }
      scanTile(kk, Rk) {
        if (!kk.length) return new gj(Rk, 1);
        if (1 == kk.children.length) {
          let jk = kk.children[0];
          if (jk.isText()) return this.scanText(jk, Rk);
          if (jk.isComposite()) return this.scanTile(jk, Rk)
        }
        let jk = [Rk];
        for (let wk = 0, Tk = Rk; wk < kk.children.length; wk++) jk.push(Tk += kk.children[wk].length);
        let rk = this.scan(jk, (Rk => {
            let jk = kk.children[Rk];
            return 48 & jk.flags ? null : (1 == jk.dom.nodeType ? jk.dom : YR(jk.dom, 0, jk.length)).getClientRects()
          })),
          Yk = kk.children[rk.i],
          Qk = jk[rk.i];
        return Yk.isText() ? this.scanText(Yk, Qk) : Yk.isComposite() ? this.scanTile(Yk, Qk) : rk.after ? new gj(jk[rk.i + 1], -1) : new gj(Qk, 1)
      }
    }
    const Oj = "\uffff";
    class Mj {
      constructor(kk, Rk) {
        this.points = kk, this.view = Rk, this.text = "", this.lineSeparator = Rk.state.facet(rk.p.lineSeparator)
      }
      append(kk) {
        this.text += kk
      }
      lineBreak() {
        this.text += Oj
      }
      readRange(kk, Rk) {
        if (!kk) return this;
        let jk = kk.parentNode;
        for (let rk = kk;;) {
          this.findPointBefore(jk, rk);
          let kk = this.text.length;
          this.readNode(rk);
          let Yk = Ej.get(rk),
            Qk = rk.nextSibling;
          if (Qk == Rk) {
            (null === Yk || void 0 === Yk ? void 0 : Yk.breakAfter) && !Qk && jk != this.view.contentDOM && this.lineBreak();
            break
          }
          let wk = Ej.get(Qk);
          (Yk && wk ? Yk.breakAfter : (Yk ? Yk.breakAfter : mk(rk)) || mk(Qk) && ("BR" != rk.nodeName || (null === Yk || void 0 === Yk ? void 0 : Yk.isWidget())) && this.text.length > kk) && !Rr(Qk, Rk) && this.lineBreak(), rk = Qk
        }
        return this.findPointBefore(jk, Rk), this
      }
      readTextNode(kk) {
        let Rk = kk.nodeValue;
        for (let jk of this.points) jk.node == kk && (jk.pos = this.text.length + Math.min(jk.offset, Rk.length));
        for (let jk = 0, rk = this.lineSeparator ? null : /\r\n?|\n/g;;) {
          let Yk, Qk = -1,
            wk = 1;
          if (this.lineSeparator ? (Qk = Rk.indexOf(this.lineSeparator, jk), wk = this.lineSeparator.length) : (Yk = rk.exec(Rk)) && (Qk = Yk.index, wk = Yk[0].length), this.append(Rk.slice(jk, Qk < 0 ? Rk.length : Qk)), Qk < 0) break;
          if (this.lineBreak(), wk > 1)
            for (let Rk of this.points) Rk.node == kk && Rk.pos > this.text.length && (Rk.pos -= wk - 1);
          jk = Qk + wk
        }
      }
      readNode(kk) {
        let Rk = Ej.get(kk),
          jk = Rk && Rk.overrideDOMText;
        if (null != jk) {
          this.findPointInside(kk, jk.length);
          for (let kk = jk.iter(); !kk.next().done;) kk.lineBreak ? this.lineBreak() : this.append(kk.value)
        } else 3 == kk.nodeType ? this.readTextNode(kk) : "BR" == kk.nodeName ? kk.nextSibling && this.lineBreak() : 1 == kk.nodeType && this.readRange(kk.firstChild, null)
      }
      findPointBefore(kk, Rk) {
        for (let jk of this.points) jk.node == kk && kk.childNodes[jk.offset] == Rk && (jk.pos = this.text.length)
      }
      findPointInside(kk, Rk) {
        for (let jk of this.points)(3 == kk.nodeType ? jk.node == kk : kk.contains(jk.node)) && (jk.pos = this.text.length + (kr(kk, jk.node, jk.offset) ? Rk : 0))
      }
    }

    function kr(kk, Rk, jk) {
      for (;;) {
        if (!Rk || jk < gk(Rk)) return !1;
        if (Rk == kk) return !0;
        jk = Pk(Rk) + 1, Rk = Rk.parentNode
      }
    }

    function Rr(kk, Rk) {
      let jk;
      for (; kk != Rk && kk; kk = kk.nextSibling) {
        let Rk = Ej.get(kk);
        if (!(null === Rk || void 0 === Rk ? void 0 : Rk.isWidget())) return !1;
        Rk && (jk || (jk = [])).push(Rk)
      }
      if (jk)
        for (let rk of jk) {
          let kk = rk.overrideDOMText;
          if (null === kk || void 0 === kk ? void 0 : kk.length) return !1
        }
      return !0
    }
    class jr {
      constructor(kk, Rk) {
        this.node = kk, this.offset = Rk, this.pos = -1
      }
    }
    class rr {
      constructor(kk, Rk, jk, Yk) {
        this.typeOver = Yk, this.bounds = null, this.text = "", this.domChanged = Rk > -1;
        let {
          impreciseHead: Qk,
          impreciseAnchor: wk
        } = kk.docView, Tk = kk.state.selection;
        if (kk.state.readOnly && Rk > -1) this.newSel = null;
        else if (Rk > -1 && (this.bounds = Yr(kk.docView.tile, Rk, jk, 0))) {
          let Rk = Qk || wk ? [] : function(kk) {
              let Rk = [];
              if (kk.root.activeElement != kk.contentDOM) return Rk;
              let {
                anchorNode: jk,
                anchorOffset: rk,
                focusNode: Yk,
                focusOffset: Qk
              } = kk.observer.selectionRange;
              jk && (Rk.push(new jr(jk, rk)), Yk == jk && Qk == rk || Rk.push(new jr(Yk, Qk)));
              return Rk
            }(kk),
            jk = new Mj(Rk, kk);
          jk.readRange(this.bounds.startDOM, this.bounds.endDOM), this.text = jk.text, this.newSel = function(kk, Rk) {
            if (0 == kk.length) return null;
            let jk = kk[0].pos,
              Yk = 2 == kk.length ? kk[1].pos : jk;
            return jk > -1 && Yk > -1 ? rk.n.single(jk + Rk, Yk + Rk) : null
          }(Rk, this.bounds.from)
        } else {
          let Rk = kk.observer.selectionRange,
            jk = Qk && Qk.node == Rk.focusNode && Qk.offset == Rk.focusOffset || !ik(kk.contentDOM, Rk.focusNode) ? Tk.main.head : kk.docView.posFromDOM(Rk.focusNode, Rk.focusOffset),
            Yk = wk && wk.node == Rk.anchorNode && wk.offset == Rk.anchorOffset || !ik(kk.contentDOM, Rk.anchorNode) ? Tk.main.anchor : kk.docView.posFromDOM(Rk.anchorNode, Rk.anchorOffset),
            ck = kk.viewport;
          if ((qk.ios || qk.chrome) && Tk.main.empty && jk != Yk && (ck.from > 0 || ck.to < kk.state.doc.length)) {
            let Rk = Math.min(jk, Yk),
              rk = Math.max(jk, Yk),
              Qk = ck.from - Rk,
              wk = ck.to - rk;
            0 != Qk && 1 != Qk && 0 != Rk || 0 != wk && -1 != wk && rk != kk.state.doc.length || (jk = 0, Yk = kk.state.doc.length)
          }
          if (kk.inputState.composing > -1 && Tk.AC.length > 1) this.newSel = Tk.replaceRange(rk.n.range(Yk, jk));
          else if (kk.lineWrapping && Yk == jk && (!Tk.main.empty || Tk.main.head != jk) && kk.inputState.lastTouchTime > Date.now() - 100) {
            let Rk = kk.coordsAtPos(jk, -1),
              Yk = 0;
            Rk && (Yk = kk.inputState.lastTouchY <= Rk.bottom ? -1 : 1), this.newSel = rk.n.create([rk.n.cursor(jk, Yk)])
          } else this.newSel = rk.n.single(Yk, jk)
        }
      }
    }

    function Yr(kk, Rk, jk, rk) {
      if (kk.isComposite()) {
        let Yk = -1,
          Qk = -1,
          wk = -1,
          Tk = -1;
        for (let ck = 0, yk = rk, Uk = rk; ck < kk.children.length; ck++) {
          let rk = kk.children[ck],
            Ak = yk + rk.length;
          if (yk < Rk && Ak > jk) return Yr(rk, Rk, jk, yk);
          if (Ak >= Rk && -1 == Yk && (Yk = ck, Qk = yk), yk > jk && rk.dom.parentNode == kk.dom) {
            wk = ck, Tk = Uk;
            break
          }
          Uk = Ak, yk = Ak + rk.breakAfter
        }
        return {
          from: Qk,
          to: Tk < 0 ? rk + kk.length : Tk,
          startDOM: (Yk ? kk.children[Yk - 1].dom.nextSibling : null) || kk.dom.firstChild,
          endDOM: wk < kk.children.length && wk >= 0 ? kk.children[wk].dom : null
        }
      }
      return kk.isText() ? {
        from: rk,
        to: rk + kk.length,
        startDOM: kk.dom,
        endDOM: kk.dom.nextSibling
      } : null
    }

    function Qr(kk, Rk) {
      let jk, {
          newSel: Yk
        } = Rk,
        {
          state: Qk
        } = kk,
        wk = Qk.selection.main,
        Tk = kk.inputState.lastKeyTime > Date.now() - 100 ? kk.inputState.lastKeyCode : -1;
      if (Rk.bounds) {
        let {
          from: kk,
          to: Yk
        } = Rk.bounds, ck = wk.from, yk = null;
        (8 === Tk || qk.android && Rk.text.length < Yk - kk) && (ck = wk.to, yk = "end");
        let Uk, Ak, Ck = Qk.doc.sliceString(kk, Yk, Oj);
        !wk.empty && wk.from >= kk && wk.to <= Yk && (Rk.typeOver || Ck != Rk.text) && Ck.slice(0, wk.from - kk) == Rk.text.slice(0, wk.from - kk) && Ck.slice(wk.to - kk) == Rk.text.slice(Uk = Rk.text.length - (Ck.length - (wk.to - kk))) ? jk = {
          from: wk.from,
          to: wk.to,
          insert: rk.K.of(Rk.text.slice(wk.from - kk, Uk).split(Oj))
        } : (Ak = Tr(Ck, Rk.text, ck - kk, yk)) && (qk.chrome && 13 == Tk && Ak.toB == Ak.from + 2 && Rk.text.slice(Ak.from, Ak.toB) == Oj + Oj && Ak.toB--, jk = {
          from: kk + Ak.from,
          to: kk + Ak.toA,
          insert: rk.K.of(Rk.text.slice(Ak.from, Ak.toB).split(Oj))
        })
      } else Yk && (!kk.hasFocus && Qk.facet(hR) || cr(Yk, wk)) && (Yk = null);
      if (!jk && !Yk) return !1;
      if ((qk.mac || qk.android) && jk && jk.from == jk.to && jk.from == wk.head - 1 && /^\. ?$/.test(jk.insert.toString()) && "off" == kk.contentDOM.getAttribute("autocorrect") ? (Yk && 2 == jk.insert.length && (Yk = rk.n.single(Yk.main.anchor - 1, Yk.main.head - 1)), jk = {
          from: jk.from,
          to: jk.to,
          insert: rk.K.of([jk.insert.toString().replace(".", " ")])
        }) : Qk.doc.lineAt(wk.from).to < wk.to && kk.docView.lineHasWidget(wk.to) && kk.inputState.insertingTextAt > Date.now() - 50 ? jk = {
          from: wk.from,
          to: wk.to,
          insert: Qk.toText(kk.inputState.insertingText)
        } : qk.chrome && jk && jk.from == jk.to && jk.from == wk.head && "\n " == jk.insert.toString() && kk.lineWrapping && (Yk && (Yk = rk.n.single(Yk.main.anchor - 1, Yk.main.head - 1)), jk = {
          from: wk.from,
          to: wk.to,
          insert: rk.K.of([" "])
        }), jk) return wr(kk, jk, Yk, Tk);
      if (Yk && !cr(Yk, wk)) {
        let Rk = !1,
          jk = "select";
        return kk.inputState.lastSelectionTime > Date.now() - 50 && ("select" == kk.inputState.lastSelectionOrigin && (Rk = !0), jk = kk.inputState.lastSelectionOrigin, "select.pointer" == jk && (Yk = mj(Qk.facet(Yj).map((Rk => Rk(kk))), Yk))), kk.dispatch({
          selection: Yk,
          scrollIntoView: Rk,
          userEvent: jk
        }), !0
      }
      return !1
    }

    function wr(kk, Rk, jk) {
      let Yk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1;
      if (qk.ios && kk.inputState.flushIOSKey(Rk)) return !0;
      let Qk = kk.state.selection.main;
      if (qk.android && (Rk.to == Qk.to && (Rk.from == Qk.from || Rk.from == Qk.from - 1 && " " == kk.state.sliceDoc(Rk.from, Qk.from)) && 1 == Rk.insert.length && 2 == Rk.insert.lines && QR(kk.contentDOM, "Enter", 13) || (Rk.from == Qk.from - 1 && Rk.to == Qk.to && 0 == Rk.insert.length || 8 == Yk && Rk.insert.length < Rk.to - Rk.from && Rk.to > Qk.head) && QR(kk.contentDOM, "Backspace", 8) || Rk.from == Qk.from && Rk.to == Qk.to + 1 && 0 == Rk.insert.length && QR(kk.contentDOM, "Delete", 46))) return !0;
      let wk, Tk = Rk.insert.toString();
      kk.inputState.composing >= 0 && kk.inputState.composing++;
      let ck = () => wk || (wk = function(kk, Rk, jk) {
        let Yk, Qk = kk.state,
          wk = Qk.selection.main,
          Tk = -1;
        if (Rk.from == Rk.to && Rk.from < wk.from || Rk.from > wk.to) {
          let jk = Rk.from < wk.from ? -1 : 1,
            rk = jk < 0 ? wk.from : wk.to,
            Yk = Pj(Qk.facet(Yj).map((Rk => Rk(kk))), rk, jk);
          Rk.from == Yk && (Tk = Yk)
        }
        if (Tk > -1) Yk = {
          changes: Rk,
          selection: rk.n.cursor(Rk.from + Rk.insert.length, -1)
        };
        else if (Rk.from >= wk.from && Rk.to <= wk.to && Rk.to - Rk.from >= (wk.to - wk.from) / 3 && (!jk || jk.main.empty && jk.main.from == Rk.from + Rk.insert.length) && kk.inputState.composing < 0) {
          let jk = wk.from < Rk.from ? Qk.sliceDoc(wk.from, Rk.from) : "",
            rk = wk.to > Rk.to ? Qk.sliceDoc(Rk.to, wk.to) : "";
          Yk = Qk.replaceSelection(kk.state.toText(jk + Rk.insert.sliceString(0, void 0, kk.state.lineBreak) + rk))
        } else {
          let Tk = Qk.changes(Rk),
            ck = jk && jk.main.to <= Tk.newLength ? jk.main : void 0;
          if (Qk.selection.AC.length > 1 && (kk.inputState.composing >= 0 || kk.inputState.compositionPendingChange) && Rk.to <= wk.to + 10 && Rk.to >= wk.to - 10) {
            let yk, Uk = kk.state.sliceDoc(Rk.from, Rk.to),
              Ak = jk && vj(kk, jk.main.head);
            if (Ak) {
              let kk = Rk.insert.length - (Rk.to - Rk.from);
              yk = {
                from: Ak.from,
                to: Ak.to - kk
              }
            } else yk = kk.state.doc.lineAt(wk.head);
            let Ck = wk.to - Rk.to;
            Yk = Qk.changeByRange((jk => {
              if (jk.from == wk.from && jk.to == wk.to) return {
                changes: Tk,
                range: ck || jk.map(Tk)
              };
              let Yk = jk.to - Ck,
                Ak = Yk - Uk.length;
              if (kk.state.sliceDoc(Ak, Yk) != Uk || Yk >= yk.from && Ak <= yk.to) return {
                range: jk
              };
              let Ek = Qk.changes({
                  from: Ak,
                  to: Yk,
                  insert: Rk.insert
                }),
                Gk = jk.to - wk.to;
              return {
                changes: Ek,
                range: ck ? rk.n.range(Math.max(0, ck.anchor + Gk), Math.max(0, ck.head + Gk)) : jk.map(Ek)
              }
            }))
          } else Yk = {
            changes: Tk,
            selection: ck && Qk.selection.replaceRange(ck)
          }
        }
        let ck = "input.type";
        (kk.composing || kk.inputState.compositionPendingChange && kk.inputState.compositionEndedAt > Date.now() - 50) && (kk.inputState.compositionPendingChange = !1, ck += ".compose", kk.inputState.compositionFirstChange && (ck += ".start", kk.inputState.compositionFirstChange = !1));
        return Qk.update(Yk, {
          userEvent: ck,
          scrollIntoView: !0
        })
      }(kk, Rk, jk));
      return kk.state.facet(xR).some((jk => jk(kk, Rk.from, Rk.to, Tk, ck))) || kk.dispatch(ck()), !0
    }

    function Tr(kk, Rk, jk, rk) {
      let Yk = Math.min(kk.length, Rk.length),
        Qk = 0;
      for (; Qk < Yk && kk.charCodeAt(Qk) == Rk.charCodeAt(Qk);) Qk++;
      if (Qk == Yk && kk.length == Rk.length) return null;
      let wk = kk.length,
        Tk = Rk.length;
      for (; wk > 0 && Tk > 0 && kk.charCodeAt(wk - 1) == Rk.charCodeAt(Tk - 1);) wk--, Tk--;
      if ("end" == rk) {
        jk -= wk + Math.max(0, Qk - Math.min(wk, Tk)) - Qk
      }
      if (wk < Qk && kk.length < Rk.length) {
        Qk -= jk <= Qk && jk >= wk ? Qk - jk : 0, Tk = Qk + (Tk - wk), wk = Qk
      } else if (Tk < Qk) {
        Qk -= jk <= Qk && jk >= Tk ? Qk - jk : 0, wk = Qk + (wk - Tk), Tk = Qk
      }
      return {
        from: Qk,
        toA: wk,
        toB: Tk
      }
    }

    function cr(kk, Rk) {
      return Rk.head == kk.main.head && Rk.anchor == kk.main.anchor
    }
    class yr {
      setSelectionOrigin(kk) {
        this.lastSelectionOrigin = kk, this.lastSelectionTime = Date.now()
      }
      constructor(kk) {
        this.view = kk, this.lastKeyCode = 0, this.lastKeyTime = 0, this.lastTouchTime = 0, this.lastTouchX = 0, this.lastTouchY = 0, this.lastFocusTime = 0, this.lastScrollTop = 0, this.lastScrollLeft = 0, this.lastWheelEvent = 0, this.pendingIOSKey = void 0, this.tabFocusMode = -1, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastContextMenu = 0, this.scrollHandlers = [], this.handlers = Object.create(null), this.composing = -1, this.compositionFirstChange = null, this.compositionEndedAt = 0, this.compositionPendingKey = !1, this.compositionPendingChange = !1, this.insertingText = "", this.insertingTextAt = 0, this.mouseSelection = null, this.draggedContent = null, this.handleEvent = this.handleEvent.bind(this), this.notifiedFocused = kk.hasFocus, qk.safari && kk.contentDOM.addEventListener("input", (() => null)), qk.gecko && function(kk) {
          tr.has(kk) || (tr.add(kk), kk.addEventListener("copy", (() => {})), kk.addEventListener("cut", (() => {})))
        }(kk.contentDOM.ownerDocument)
      }
      handleEvent(kk) {
        (function(kk, Rk) {
          if (!Rk.bubbles) return !0;
          if (Rk.defaultPrevented) return !1;
          for (let jk, rk = Rk.target; rk != kk.contentDOM; rk = rk.parentNode)
            if (!rk || 11 == rk.nodeType || (jk = Ej.get(rk)) && jk.isWidget() && !jk.isHidden && jk.widget.ignoreEvent(Rk)) return !1;
          return !0
        })(this.view, kk) && !this.ignoreDuringComposition(kk) && ("keydown" == kk.type && this.keydown(kk) || (0 != this.view.updateState ? Promise.resolve().then((() => this.runHandlers(kk.type, kk))) : this.runHandlers(kk.type, kk)))
      }
      runHandlers(kk, Rk) {
        let jk = this.handlers[kk];
        if (jk) {
          for (let kk of jk.observers) kk(this.view, Rk);
          for (let kk of jk.handlers) {
            if (Rk.defaultPrevented) break;
            if (kk(this.view, Rk)) {
              Rk.preventDefault();
              break
            }
          }
        }
      }
      ensureHandlers(kk) {
        let Rk = Ar(kk),
          jk = this.handlers,
          rk = this.view.contentDOM;
        for (let Yk in Rk)
          if ("scroll" != Yk) {
            let kk = !Rk[Yk].handlers.length,
              Qk = jk[Yk];
            Qk && kk != !Qk.handlers.length && (rk.removeEventListener(Yk, this.handleEvent), Qk = null), Qk || rk.addEventListener(Yk, this.handleEvent, {
              passive: kk
            })
          } for (let Yk in jk) "scroll" == Yk || Rk[Yk] || rk.removeEventListener(Yk, this.handleEvent);
        this.handlers = Rk
      }
      keydown(kk) {
        if (this.lastKeyCode = kk.keyCode, this.lastKeyTime = Date.now(), 9 == kk.keyCode && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)) return !0;
        if (this.tabFocusMode > 0 && 27 != kk.keyCode && Gr.indexOf(kk.keyCode) < 0 && (this.tabFocusMode = -1), qk.android && qk.chrome && !kk.synthetic && (13 == kk.keyCode || 8 == kk.keyCode)) return this.view.observer.delayAndroidKey(kk.key, kk.keyCode), !0;
        let Rk;
        return !qk.ios || kk.synthetic || kk.altKey || kk.metaKey || kk.shiftKey || !((Rk = Cr.find((Rk => Rk.keyCode == kk.keyCode))) && !kk.ctrlKey || Er.indexOf(kk.key) > -1 && kk.ctrlKey) ? (229 != kk.keyCode && this.view.observer.forceFlush(), !1) : (this.pendingIOSKey = Rk || kk, setTimeout((() => this.flushIOSKey()), 250), !0)
      }
      flushIOSKey(kk) {
        let Rk = this.pendingIOSKey;
        return !!Rk && (!("Enter" == Rk.key && kk && kk.from < kk.to && /^\S+$/.test(kk.insert.toString())) && (this.pendingIOSKey = void 0, QR(this.view.contentDOM, Rk.key, Rk.keyCode, Rk instanceof KeyboardEvent ? Rk : void 0)))
      }
      ignoreDuringComposition(kk) {
        return !(!/^key/.test(kk.type) || kk.synthetic) && (this.composing > 0 || !!(qk.safari && !qk.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100) && (this.compositionPendingKey = !1, !0))
      }
      startMouseSelection(kk) {
        this.mouseSelection && this.mouseSelection.destroy(), this.mouseSelection = kk
      }
      update(kk) {
        this.view.observer.update(kk), this.mouseSelection && this.mouseSelection.update(kk), this.draggedContent && kk.docChanged && (this.draggedContent = this.draggedContent.map(kk.changes)), kk.transactions.length && (this.lastKeyCode = this.lastSelectionTime = 0)
      }
      destroy() {
        this.mouseSelection && this.mouseSelection.destroy()
      }
    }

    function Ur(kk, Rk) {
      return (jk, rk) => {
        try {
          return Rk.call(kk, rk, jk)
        } catch (Yk) {
          mR(jk.state, Yk)
        }
      }
    }

    function Ar(kk) {
      let Rk = Object.create(null);

      function jk(kk) {
        return Rk[kk] || (Rk[kk] = {
          observers: [],
          handlers: []
        })
      }
      for (let rk of kk) {
        let kk = rk.spec,
          Rk = kk && kk.plugin.domEventHandlers,
          Yk = kk && kk.plugin.domEventObservers;
        if (Rk)
          for (let Qk in Rk) {
            let kk = Rk[Qk];
            kk && jk(Qk).handlers.push(Ur(rk.value, kk))
          }
        if (Yk)
          for (let Qk in Yk) {
            let kk = Yk[Qk];
            kk && jk(Qk).observers.push(Ur(rk.value, kk))
          }
      }
      for (let rk in br) jk(rk).handlers.push(br[rk]);
      for (let rk in Br) jk(rk).observers.push(Br[rk]);
      return Rk
    }
    const Cr = [{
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
      Er = "dthko",
      Gr = [16, 17, 18, 20, 91, 92, 224, 225];

    function Lr(kk) {
      return .7 * Math.max(0, kk) + 8
    }
    class Dr {
      constructor(kk, Rk, jk, Yk) {
        this.view = kk, this.startEvent = Rk, this.style = jk, this.mustSelect = Yk, this.scrollSpeed = {
          x: 0,
          y: 0
        }, this.scrolling = -1, this.lastEvent = Rk, this.scrollParents = Mk(kk.contentDOM), this.atoms = kk.state.facet(Yj).map((Rk => Rk(kk)));
        let Qk = kk.contentDOM.ownerDocument;
        Qk.addEventListener("mousemove", this.move = this.move.bind(this)), Qk.addEventListener("mouseup", this.up = this.up.bind(this)), this.extend = Rk.shiftKey, this.multiple = kk.state.facet(rk.p.allowMultipleSelections) && function(kk, Rk) {
          let jk = kk.state.facet(HR);
          return jk.length ? jk[0](Rk) : qk.mac ? Rk.metaKey : Rk.ctrlKey
        }(kk, Rk), this.dragging = !(! function(kk, Rk) {
          let {
            main: jk
          } = kk.state.selection;
          if (jk.empty) return !1;
          let rk = fk(kk.root);
          if (!rk || 0 == rk.rangeCount) return !0;
          let Yk = rk.getRangeAt(0).getClientRects();
          for (let Qk = 0; Qk < Yk.length; Qk++) {
            let kk = Yk[Qk];
            if (kk.left <= Rk.clientX && kk.right >= Rk.clientX && kk.top <= Rk.clientY && kk.bottom >= Rk.clientY) return !0
          }
          return !1
        }(kk, Rk) || 1 != pr(Rk)) && null
      }
      start(kk) {
        !1 === this.dragging && this.select(kk)
      }
      move(kk) {
        if (0 == kk.buttons) return this.destroy();
        if (this.dragging || null == this.dragging && (Rk = this.startEvent, jk = kk, Math.max(Math.abs(Rk.clientX - jk.clientX), Math.abs(Rk.clientY - jk.clientY)) < 10)) return;
        var Rk, jk;
        this.select(this.lastEvent = kk);
        let rk = 0,
          Yk = 0,
          Qk = 0,
          wk = 0,
          Tk = this.view.win.innerWidth,
          ck = this.view.win.innerHeight;
        this.scrollParents.x && ({
          left: Qk,
          right: Tk
        } = this.scrollParents.x.getBoundingClientRect()), this.scrollParents.y && ({
          top: wk,
          bottom: ck
        } = this.scrollParents.y.getBoundingClientRect());
        let yk = cj(this.view);
        kk.clientX - yk.left <= Qk + 6 ? rk = -Lr(Qk - kk.clientX) : kk.clientX + yk.right >= Tk - 6 && (rk = Lr(kk.clientX - Tk)), kk.clientY - yk.top <= wk + 6 ? Yk = -Lr(wk - kk.clientY) : kk.clientY + yk.bottom >= ck - 6 && (Yk = Lr(kk.clientY - ck)), this.setScrollSpeed(rk, Yk)
      }
      up(kk) {
        null == this.dragging && this.select(this.lastEvent), this.dragging || kk.preventDefault(), this.destroy()
      }
      destroy() {
        this.setScrollSpeed(0, 0);
        let kk = this.view.contentDOM.ownerDocument;
        kk.removeEventListener("mousemove", this.move), kk.removeEventListener("mouseup", this.up), this.view.inputState.mouseSelection = this.view.inputState.draggedContent = null
      }
      setScrollSpeed(kk, Rk) {
        this.scrollSpeed = {
          x: kk,
          y: Rk
        }, kk || Rk ? this.scrolling < 0 && (this.scrolling = setInterval((() => this.scroll()), 50)) : this.scrolling > -1 && (clearInterval(this.scrolling), this.scrolling = -1)
      }
      scroll() {
        let {
          x: kk,
          y: Rk
        } = this.scrollSpeed;
        kk && this.scrollParents.x && (this.scrollParents.x.scrollLeft += kk, kk = 0), Rk && this.scrollParents.y && (this.scrollParents.y.scrollTop += Rk, Rk = 0), (kk || Rk) && this.view.win.scrollBy(kk, Rk), !1 === this.dragging && this.select(this.lastEvent)
      }
      select(kk) {
        let {
          view: Rk
        } = this, jk = mj(this.atoms, this.style.get(kk, this.extend, this.multiple));
        !this.mustSelect && jk.eq(Rk.state.selection, !1 === this.dragging) || this.view.dispatch({
          selection: jk,
          userEvent: "select.pointer"
        }), this.mustSelect = !1
      }
      update(kk) {
        kk.transactions.some((kk => kk.isUserEvent("input.type"))) ? this.destroy() : this.style.update(kk) && setTimeout((() => this.select(this.lastEvent)), 20)
      }
    }
    const br = Object.create(null),
      Br = Object.create(null),
      Ir = qk.ie && qk.ie_version < 15 || qk.ios && qk.webkit_version < 604;

    function dr(kk, Rk, jk) {
      for (let rk of kk.facet(Rk)) jk = rk(jk, kk);
      return jk
    }

    function lr(kk, Rk) {
      Rk = dr(kk.state, NR, Rk);
      let jk, {
          state: Yk
        } = kk,
        Qk = 1,
        wk = Yk.toText(Rk),
        Tk = wk.lines == Yk.selection.AC.length;
      if (null != Fr && Yk.selection.AC.every((kk => kk.empty)) && Fr == wk.toString()) {
        let kk = -1;
        jk = Yk.changeByRange((jk => {
          let ck = Yk.doc.lineAt(jk.from);
          if (ck.from == kk) return {
            range: jk
          };
          kk = ck.from;
          let yk = Yk.toText((Tk ? wk.line(Qk++).text : Rk) + Yk.lineBreak);
          return {
            changes: {
              from: ck.from,
              insert: yk
            },
            range: rk.n.cursor(jk.from + yk.length)
          }
        }))
      } else jk = Tk ? Yk.changeByRange((kk => {
        let Rk = wk.line(Qk++);
        return {
          changes: {
            from: kk.from,
            to: kk.to,
            insert: Rk.text
          },
          range: rk.n.cursor(kk.from + Rk.length)
        }
      })) : Yk.replaceSelection(wk);
      kk.dispatch(jk, {
        userEvent: "input.paste",
        scrollIntoView: !0
      })
    }

    function Sr(kk, Rk, jk, Yk) {
      if (1 == Yk) return rk.n.cursor(Rk, jk);
      if (2 == Yk) return function(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          Yk = kk.charCategorizer(Rk),
          Qk = kk.doc.lineAt(Rk),
          wk = Rk - Qk.from;
        if (0 == Qk.length) return rk.n.cursor(Rk);
        0 == wk ? jk = 1 : wk == Qk.length && (jk = -1);
        let Tk = wk,
          ck = wk;
        jk < 0 ? Tk = (0, rk.X)(Qk.text, wk, !1) : ck = (0, rk.X)(Qk.text, wk);
        let yk = Yk(Qk.text.slice(Tk, ck));
        for (; Tk > 0;) {
          let kk = (0, rk.X)(Qk.text, Tk, !1);
          if (Yk(Qk.text.slice(kk, Tk)) != yk) break;
          Tk = kk
        }
        for (; ck < Qk.length;) {
          let kk = (0, rk.X)(Qk.text, ck);
          if (Yk(Qk.text.slice(ck, kk)) != yk) break;
          ck = kk
        }
        return rk.n.range(Tk + Qk.from, ck + Qk.from)
      }(kk.state, Rk, jk);
      {
        let Yk = kk.docView.lineAt(Rk, jk),
          Qk = kk.state.doc.lineAt(Yk ? Yk.posAtEnd : Rk),
          wk = Yk ? Yk.posAtStart : Qk.from,
          Tk = Yk ? Yk.posAtEnd : Qk.to;
        return Tk < kk.state.doc.length && Tk == Qk.to && Tk++, rk.n.range(wk, Tk)
      }
    }
    Br.scroll = kk => {
      kk.inputState.lastScrollTop = kk.scrollDOM.scrollTop, kk.inputState.lastScrollLeft = kk.scrollDOM.scrollLeft
    }, Br.wheel = Br.mousewheel = kk => {
      kk.inputState.lastWheelEvent = Date.now()
    }, br.keydown = (kk, Rk) => (kk.inputState.setSelectionOrigin("select"), 27 == Rk.keyCode && 0 != kk.inputState.tabFocusMode && (kk.inputState.tabFocusMode = Date.now() + 2e3), !1), Br.touchstart = (kk, Rk) => {
      let jk = kk.inputState,
        rk = Rk.targetTouches[0];
      jk.lastTouchTime = Date.now(), rk && (jk.lastTouchX = rk.clientX, jk.lastTouchY = rk.clientY), jk.setSelectionOrigin("select.pointer")
    }, Br.touchmove = kk => {
      kk.inputState.setSelectionOrigin("select.pointer")
    }, br.mousedown = (kk, Rk) => {
      if (kk.observer.flush(), kk.inputState.lastTouchTime > Date.now() - 2e3) return !1;
      let jk = null;
      for (let rk of kk.state.facet(oR))
        if (jk = rk(kk, Rk), jk) break;
      if (jk || 0 != Rk.button || (jk = function(kk, Rk) {
          let jk = kk.posAndSideAtCoords({
              x: Rk.clientX,
              y: Rk.clientY
            }, !1),
            Yk = pr(Rk),
            Qk = kk.state.selection;
          return {
            update(kk) {
              kk.docChanged && (jk.pos = kk.changes.mapPos(jk.pos), Qk = Qk.map(kk.changes))
            },
            get(Rk, wk, Tk) {
              let ck, yk = kk.posAndSideAtCoords({
                  x: Rk.clientX,
                  y: Rk.clientY
                }, !1),
                Uk = Sr(kk, yk.pos, yk.assoc, Yk);
              if (jk.pos != yk.pos && !wk) {
                let Rk = Sr(kk, jk.pos, jk.assoc, Yk),
                  Qk = Math.min(Rk.from, Uk.from),
                  wk = Math.max(Rk.to, Uk.to);
                Uk = Qk < Uk.from ? rk.n.range(Qk, wk, Uk.assoc) : rk.n.range(wk, Qk, Uk.assoc)
              }
              return wk ? Qk.replaceRange(Qk.main.extend(Uk.from, Uk.to, Uk.assoc)) : Tk && 1 == Yk && Qk.AC.length > 1 && (ck = function(kk, Rk) {
                for (let jk = 0; jk < kk.AC.length; jk++) {
                  let {
                    from: Yk,
                    to: Qk
                  } = kk.AC[jk];
                  if (Yk <= Rk && Qk >= Rk) return rk.n.create(kk.AC.slice(0, jk).concat(kk.AC.slice(jk + 1)), kk.mainIndex == jk ? 0 : kk.mainIndex - (kk.mainIndex > jk ? 1 : 0))
                }
                return null
              }(Qk, yk.pos)) ? ck : Tk ? Qk.addRange(Uk) : rk.n.create([Uk])
            }
          }
        }(kk, Rk)), jk) {
        let rk = !kk.hasFocus;
        kk.inputState.startMouseSelection(new Dr(kk, Rk, jk, rk)), rk && kk.observer.ignore((() => {
          rR(kk.contentDOM);
          let Rk = kk.root.activeElement;
          Rk && !Rk.contains(kk.contentDOM) && Rk.blur()
        }));
        let Yk = kk.inputState.mouseSelection;
        if (Yk) return Yk.start(Rk), !1 === Yk.dragging
      } else kk.inputState.setSelectionOrigin("select.pointer");
      return !1
    };
    const qr = qk.ie && qk.ie_version <= 11;
    let nr = null,
      Kr = 0,
      ar = 0;

    function pr(kk) {
      if (!qr) return kk.detail;
      let Rk = nr,
        jk = ar;
      return nr = kk, ar = Date.now(), Kr = !Rk || jk > Date.now() - 400 && Math.abs(Rk.clientX - kk.clientX) < 2 && Math.abs(Rk.clientY - kk.clientY) < 2 ? (Kr + 1) % 3 : 1
    }

    function zr(kk, Rk, jk, rk) {
      if (!(jk = dr(kk.state, NR, jk))) return;
      let Yk = kk.posAtCoords({
          x: Rk.clientX,
          y: Rk.clientY
        }, !1),
        {
          draggedContent: Qk
        } = kk.inputState,
        wk = rk && Qk && function(kk, Rk) {
          let jk = kk.state.facet(ZR);
          return jk.length ? jk[0](Rk) : qk.mac ? !Rk.altKey : !Rk.ctrlKey
        }(kk, Rk) ? {
          from: Qk.from,
          to: Qk.to
        } : null,
        Tk = {
          from: Yk,
          insert: jk
        },
        ck = kk.state.changes(wk ? [wk, Tk] : Tk);
      kk.focus(), kk.dispatch({
        changes: ck,
        selection: {
          anchor: ck.mapPos(Yk, -1),
          head: ck.mapPos(Yk, 1)
        },
        userEvent: wk ? "move.drop" : "input.drop"
      }), kk.inputState.draggedContent = null
    }
    br.dragstart = (kk, Rk) => {
      let {
        selection: {
          main: jk
        }
      } = kk.state;
      if (Rk.target.draggable) {
        let Yk = kk.docView.tile.nearest(Rk.target);
        if (Yk && Yk.isWidget()) {
          let kk = Yk.posAtStart,
            Rk = kk + Yk.length;
          (kk >= jk.to || Rk <= jk.from) && (jk = rk.n.range(kk, Rk))
        }
      }
      let {
        inputState: Yk
      } = kk;
      return Yk.mouseSelection && (Yk.mouseSelection.dragging = !0), Yk.draggedContent = jk, Rk.dataTransfer && (Rk.dataTransfer.setData("Text", dr(kk.state, vR, kk.state.sliceDoc(jk.from, jk.to))), Rk.dataTransfer.effectAllowed = "copyMove"), !1
    }, br.dragend = kk => (kk.inputState.draggedContent = null, !1), br.drop = (kk, Rk) => {
      if (!Rk.dataTransfer) return !1;
      if (kk.state.readOnly) return !0;
      let jk = Rk.dataTransfer.files;
      if (jk && jk.length) {
        let rk = Array(jk.length),
          Yk = 0,
          Qk = () => {
            ++Yk == jk.length && zr(kk, Rk, rk.filter((kk => null != kk)).join(kk.state.lineBreak), !1)
          };
        for (let kk = 0; kk < jk.length; kk++) {
          let Rk = new FileReader;
          Rk.onerror = Qk, Rk.onload = () => {
            /[\x00-\x08\x0e-\x1f]{2}/.test(Rk.result) || (rk[kk] = Rk.result), Qk()
          }, Rk.readAsText(jk[kk])
        }
        return !0
      } {
        let jk = Rk.dataTransfer.getData("Text");
        if (jk) return zr(kk, Rk, jk, !0), !0
      }
      return !1
    }, br.paste = (kk, Rk) => {
      if (kk.state.readOnly) return !0;
      kk.observer.flush();
      let jk = Ir ? null : Rk.clipboardData;
      return jk ? (lr(kk, jk.getData("text/plain") || jk.getData("text/uri-list")), !0) : (function(kk) {
        let Rk = kk.dom.parentNode;
        if (!Rk) return;
        let jk = Rk.appendChild(document.createElement("textarea"));
        jk.style.cssText = "position: fixed; left: -10000px; top: 10px", jk.focus(), setTimeout((() => {
          kk.focus(), jk.remove(), lr(kk, jk.value)
        }), 50)
      }(kk), !1)
    };
    let Fr = null;
    br.copy = br.cut = (kk, Rk) => {
      if (!Vk(kk.contentDOM, kk.observer.selectionRange)) return !1;
      let {
        text: jk,
        AC: rk,
        linewise: Yk
      } = function(kk) {
        let Rk = [],
          jk = [],
          rk = !1;
        for (let Yk of kk.selection.AC) Yk.empty || (Rk.push(kk.sliceDoc(Yk.from, Yk.to)), jk.push(Yk));
        if (!Rk.length) {
          let Yk = -1;
          for (let {
              from: rk
            }
            of kk.selection.AC) {
            let Qk = kk.doc.lineAt(rk);
            Qk.number > Yk && (Rk.push(Qk.text), jk.push({
              from: Qk.from,
              to: Math.min(kk.doc.length, Qk.to + 1)
            })), Yk = Qk.number
          }
          rk = !0
        }
        return {
          text: dr(kk, vR, Rk.join(kk.lineBreak)),
          AC: jk,
          linewise: rk
        }
      }(kk.state);
      if (!jk && !Yk) return !1;
      Fr = Yk ? jk : null, "cut" != Rk.type || kk.state.readOnly || kk.dispatch({
        changes: rk,
        scrollIntoView: !0,
        userEvent: "delete.cut"
      });
      let Qk = Ir ? null : Rk.clipboardData;
      return Qk ? (Qk.clearData(), Qk.setData("text/plain", jk), !0) : (function(kk, Rk) {
        let jk = kk.dom.parentNode;
        if (!jk) return;
        let rk = jk.appendChild(document.createElement("textarea"));
        rk.style.cssText = "position: fixed; left: -10000px; top: 10px", rk.value = Rk, rk.focus(), rk.selectionEnd = Rk.length, rk.selectionStart = 0, setTimeout((() => {
          rk.remove(), kk.focus()
        }), 50)
      }(kk, jk), !1)
    };
    const Hr = rk.e.define();

    function Zr(kk, Rk) {
      let jk = [];
      for (let rk of kk.facet(JR)) {
        let Yk = rk(kk, Rk);
        Yk && jk.push(Yk)
      }
      return jk.length ? kk.update({
        effects: jk,
        annotations: Hr.of(!0)
      }) : null
    }

    function or(kk) {
      setTimeout((() => {
        let Rk = kk.hasFocus;
        if (Rk != kk.inputState.notifiedFocused) {
          let jk = Zr(kk.state, Rk);
          jk ? kk.dispatch(jk) : kk.update([])
        }
      }), 10)
    }
    Br.focus = kk => {
      kk.inputState.lastFocusTime = Date.now(), kk.scrollDOM.scrollTop || !kk.inputState.lastScrollTop && !kk.inputState.lastScrollLeft || (kk.scrollDOM.scrollTop = kk.inputState.lastScrollTop, kk.scrollDOM.scrollLeft = kk.inputState.lastScrollLeft), or(kk)
    }, Br.blur = kk => {
      kk.observer.clearSelectionRange(), or(kk)
    }, Br.compositionstart = Br.compositionupdate = kk => {
      kk.observer.editContext || (null == kk.inputState.compositionFirstChange && (kk.inputState.compositionFirstChange = !0), kk.inputState.composing < 0 && (kk.inputState.composing = 0))
    }, Br.compositionend = kk => {
      kk.observer.editContext || (kk.inputState.composing = -1, kk.inputState.compositionEndedAt = Date.now(), kk.inputState.compositionPendingKey = !0, kk.inputState.compositionPendingChange = kk.observer.pendingRecords().length > 0, kk.inputState.compositionFirstChange = null, qk.chrome && qk.android ? kk.observer.flushSoon() : kk.inputState.compositionPendingChange ? Promise.resolve().then((() => kk.observer.flush())) : setTimeout((() => {
        kk.inputState.composing < 0 && kk.docView.hasComposition && kk.update([])
      }), 50))
    }, Br.contextmenu = kk => {
      kk.inputState.lastContextMenu = Date.now()
    }, br.beforeinput = (kk, Rk) => {
      var jk, rk;
      if ("insertText" != Rk.inputType && "insertCompositionText" != Rk.inputType || (kk.inputState.insertingText = Rk.data, kk.inputState.insertingTextAt = Date.now()), "insertReplacementText" == Rk.inputType && kk.observer.editContext) {
        let rk = null === (jk = Rk.dataTransfer) || void 0 === jk ? void 0 : jk.getData("text/plain"),
          Yk = Rk.getTargetRanges();
        if (rk && Yk.length) {
          let Rk = Yk[0],
            jk = kk.posAtDOM(Rk.startContainer, Rk.startOffset),
            Qk = kk.posAtDOM(Rk.endContainer, Rk.endOffset);
          return wr(kk, {
            from: jk,
            to: Qk,
            insert: kk.state.toText(rk)
          }, null), !0
        }
      }
      let Yk;
      if (qk.chrome && qk.android && (Yk = Cr.find((kk => kk.inputType == Rk.inputType))) && (kk.observer.delayAndroidKey(Yk.key, Yk.keyCode), "Backspace" == Yk.key || "Delete" == Yk.key)) {
        let Rk = (null === (rk = window.visualViewport) || void 0 === rk ? void 0 : rk.height) || 0;
        setTimeout((() => {
          var jk;
          ((null === (jk = window.visualViewport) || void 0 === jk ? void 0 : jk.height) || 0) > Rk + 10 && kk.hasFocus && (kk.contentDOM.blur(), kk.focus())
        }), 100)
      }
      return qk.ios && "deleteContentForward" == Rk.inputType && kk.observer.flushSoon(), qk.safari && "insertText" == Rk.inputType && kk.inputState.composing >= 0 && setTimeout((() => Br.compositionend(kk, Rk)), 20), !1
    };
    const tr = new Set;
    const Xr = ["pre-wrap", "normal", "pre-line", "break-spaces"];
    let xr = !1;

    function Jr() {
      xr = !1
    }
    class Nr {
      constructor(kk) {
        this.lineWrapping = kk, this.doc = rk.K.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
      }
      heightForGap(kk, Rk) {
        let jk = this.doc.lineAt(Rk).number - this.doc.lineAt(kk).number + 1;
        return this.lineWrapping && (jk += Math.max(0, Math.ceil((Rk - kk - jk * this.lineLength * .5) / this.lineLength))), this.lineHeight * jk
      }
      heightForLine(kk) {
        if (!this.lineWrapping) return this.lineHeight;
        return (1 + Math.max(0, Math.ceil((kk - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight
      }
      setDoc(kk) {
        return this.doc = kk, this
      }
      mustRefreshForWrapping(kk) {
        return Xr.indexOf(kk) > -1 != this.lineWrapping
      }
      mustRefreshForHeights(kk) {
        let Rk = !1;
        for (let jk = 0; jk < kk.length; jk++) {
          let rk = kk[jk];
          rk < 0 ? jk++ : this.heightSamples[Math.floor(10 * rk)] || (Rk = !0, this.heightSamples[Math.floor(10 * rk)] = !0)
        }
        return Rk
      }
      refresh(kk, Rk, jk, rk, Yk, Qk) {
        let wk = Xr.indexOf(kk) > -1,
          Tk = Math.abs(Rk - this.lineHeight) > .3 || this.lineWrapping != wk || Math.abs(jk - this.charWidth) > .1;
        if (this.lineWrapping = wk, this.lineHeight = Rk, this.charWidth = jk, this.textHeight = rk, this.lineLength = Yk, Tk) {
          this.heightSamples = {};
          for (let kk = 0; kk < Qk.length; kk++) {
            let Rk = Qk[kk];
            Rk < 0 ? kk++ : this.heightSamples[Math.floor(10 * Rk)] = !0
          }
        }
        return Tk
      }
    }
    class vr {
      constructor(kk, Rk) {
        this.from = kk, this.heights = Rk, this.index = 0
      }
      get more() {
        return this.index < this.heights.length
      }
    }
    class fr {
      constructor(kk, Rk, jk, rk, Yk) {
        this.from = kk, this.length = Rk, this.top = jk, this.height = rk, this._content = Yk
      }
      get type() {
        return "number" == typeof this._content ? Hk.Text : Array.isArray(this._content) ? this._content : this._content.type
      }
      get to() {
        return this.from + this.length
      }
      get bottom() {
        return this.top + this.height
      }
      get widget() {
        return this._content instanceof xk ? this._content.widget : null
      }
      get widgetLineBreaks() {
        return "number" == typeof this._content ? this._content : 0
      }
      join(kk) {
        let Rk = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(kk._content) ? kk._content : [kk]);
        return new fr(this.from, this.length + kk.length, this.top, this.height + kk.height, Rk)
      }
    }
    var ir = function(kk) {
      return kk[kk.ByPos = 0] = "ByPos", kk[kk.ByHeight = 1] = "ByHeight", kk[kk.ByPosNoHeight = 2] = "ByPosNoHeight", kk
    }(ir || (ir = {}));
    const Vr = .001;
    class sr {
      constructor(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.length = kk, this.height = Rk, this.flags = jk
      }
      get outdated() {
        return (2 & this.flags) > 0
      }
      set outdated(kk) {
        this.flags = (kk ? 2 : 0) | -3 & this.flags
      }
      setHeight(kk) {
        this.height != kk && (Math.abs(this.height - kk) > Vr && (xr = !0), this.height = kk)
      }
      replace(kk, Rk, jk) {
        return sr.of(jk)
      }
      decomposeLeft(kk, Rk) {
        Rk.push(this)
      }
      decomposeRight(kk, Rk) {
        Rk.push(this)
      }
      applyChanges(kk, Rk, jk, rk) {
        let Yk = this,
          Qk = jk.doc;
        for (let wk = rk.length - 1; wk >= 0; wk--) {
          let {
            fromA: Tk,
            toA: ck,
            fromB: yk,
            toB: Uk
          } = rk[wk], Ak = Yk.lineAt(Tk, ir.ByPosNoHeight, jk.setDoc(Rk), 0, 0), Ck = Ak.to >= ck ? Ak : Yk.lineAt(ck, ir.ByPosNoHeight, jk, 0, 0);
          for (Uk += Ck.to - ck, ck = Ck.to; wk > 0 && Ak.from <= rk[wk - 1].toA;) Tk = rk[wk - 1].fromA, yk = rk[wk - 1].fromB, wk--, Tk < Ak.from && (Ak = Yk.lineAt(Tk, ir.ByPosNoHeight, jk, 0, 0));
          yk += Ak.from - Tk, Tk = Ak.from;
          let Ek = Or.build(jk.setDoc(Qk), kk, yk, Uk);
          Yk = ur(Yk, Yk.replace(Tk, ck, Ek))
        }
        return Yk.updateHeight(jk, 0)
      }
      static empty() {
        return new hr(0, 0, 0)
      }
      static of (kk) {
        if (1 == kk.length) return kk[0];
        let Rk = 0,
          jk = kk.length,
          rk = 0,
          Yk = 0;
        for (;;)
          if (Rk == jk)
            if (rk > 2 * Yk) {
              let Yk = kk[Rk - 1];
              Yk.break ? kk.splice(--Rk, 1, Yk.left, null, Yk.right) : kk.splice(--Rk, 1, Yk.left, Yk.right), jk += 1 + Yk.break, rk -= Yk.size
            } else {
              if (!(Yk > 2 * rk)) break;
              {
                let Rk = kk[jk];
                Rk.break ? kk.splice(jk, 1, Rk.left, null, Rk.right) : kk.splice(jk, 1, Rk.left, Rk.right), jk += 2 + Rk.break, Yk -= Rk.size
              }
            }
        else if (rk < Yk) {
          let jk = kk[Rk++];
          jk && (rk += jk.size)
        } else {
          let Rk = kk[--jk];
          Rk && (Yk += Rk.size)
        }
        let Qk = 0;
        return null == kk[Rk - 1] ? (Qk = 1, Rk--) : null == kk[Rk] && (Qk = 1, jk++), new er(sr.of(kk.slice(0, Rk)), Qk, sr.of(kk.slice(jk)))
      }
    }

    function ur(kk, Rk) {
      return kk == Rk ? kk : (kk.constructor != Rk.constructor && (xr = !0), Rk)
    }
    sr.prototype.size = 1;
    const Pr = Zk.replace({});
    class mr extends sr {
      constructor(kk, Rk, jk) {
        super(kk, Rk), this.deco = jk, this.spaceAbove = 0
      }
      mainBlock(kk, Rk) {
        return new fr(Rk, this.length, kk + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0)
      }
      blockAt(kk, Rk, jk, rk) {
        return this.spaceAbove && kk < jk + this.spaceAbove ? new fr(rk, 0, jk, this.spaceAbove, Pr) : this.mainBlock(jk, rk)
      }
      lineAt(kk, Rk, jk, rk, Yk) {
        let Qk = this.mainBlock(rk, Yk);
        return this.spaceAbove ? this.blockAt(0, jk, rk, Yk).join(Qk) : Qk
      }
      forEachLine(kk, Rk, jk, rk, Yk, Qk) {
        kk <= Yk + this.length && Rk >= Yk && Qk(this.lineAt(0, ir.ByPos, jk, rk, Yk))
      }
      setMeasuredHeight(kk) {
        let Rk = kk.heights[kk.index++];
        Rk < 0 ? (this.spaceAbove = -Rk, Rk = kk.heights[kk.index++]) : this.spaceAbove = 0, this.setHeight(Rk)
      }
      updateHeight(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          jk = arguments.length > 3 ? arguments[3] : void 0;
        return jk && jk.from <= Rk && jk.more && this.setMeasuredHeight(jk), this.outdated = !1, this
      }
      toString() {
        return `block(${this.length})`
      }
    }
    class hr extends mr {
      constructor(kk, Rk, jk) {
        super(kk, Rk, null), this.collapsed = 0, this.widgetHeight = 0, this.breaks = 0, this.spaceAbove = jk
      }
      mainBlock(kk, Rk) {
        return new fr(Rk, this.length, kk + this.spaceAbove, this.height - this.spaceAbove, this.breaks)
      }
      replace(kk, Rk, jk) {
        let rk = jk[0];
        return 1 == jk.length && (rk instanceof hr || rk instanceof gr && 4 & rk.flags) && Math.abs(this.length - rk.length) < 10 ? (rk instanceof gr ? rk = new hr(rk.length, this.height, this.spaceAbove) : rk.height = this.height, this.outdated || (rk.outdated = !1), rk) : sr.of(jk)
      }
      updateHeight(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          jk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          rk = arguments.length > 3 ? arguments[3] : void 0;
        return rk && rk.from <= Rk && rk.more ? this.setMeasuredHeight(rk) : (jk || this.outdated) && (this.spaceAbove = 0, this.setHeight(Math.max(this.widgetHeight, kk.heightForLine(this.length - this.collapsed)) + this.breaks * kk.lineHeight)), this.outdated = !1, this
      }
      toString() {
        return `line(${this.length}${this.collapsed?-this.collapsed:""}${this.widgetHeight?":"+this.widgetHeight:""})`
      }
    }
    class gr extends sr {
      constructor(kk) {
        super(kk, 0)
      }
      heightMetrics(kk, Rk) {
        let jk, rk = kk.doc.lineAt(Rk).number,
          Yk = kk.doc.lineAt(Rk + this.length).number,
          Qk = Yk - rk + 1,
          wk = 0;
        if (kk.lineWrapping) {
          let Rk = Math.min(this.height, kk.lineHeight * Qk);
          jk = Rk / Qk, this.length > Qk + 1 && (wk = (this.height - Rk) / (this.length - Qk - 1))
        } else jk = this.height / Qk;
        return {
          firstLine: rk,
          lastLine: Yk,
          perLine: jk,
          perChar: wk
        }
      }
      blockAt(kk, Rk, jk, rk) {
        let {
          firstLine: Yk,
          lastLine: Qk,
          perLine: wk,
          perChar: Tk
        } = this.heightMetrics(Rk, rk);
        if (Rk.lineWrapping) {
          let Yk = rk + (kk < Rk.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (kk - jk) / this.height)) * this.length)),
            Qk = Rk.doc.lineAt(Yk),
            ck = wk + Qk.length * Tk,
            yk = Math.max(jk, kk - ck / 2);
          return new fr(Qk.from, Qk.length, yk, ck, 0)
        } {
          let rk = Math.max(0, Math.min(Qk - Yk, Math.floor((kk - jk) / wk))),
            {
              from: Tk,
              length: ck
            } = Rk.doc.line(Yk + rk);
          return new fr(Tk, ck, jk + wk * rk, wk, 0)
        }
      }
      lineAt(kk, Rk, jk, rk, Yk) {
        if (Rk == ir.ByHeight) return this.blockAt(kk, jk, rk, Yk);
        if (Rk == ir.ByPosNoHeight) {
          let {
            from: Rk,
            to: rk
          } = jk.doc.lineAt(kk);
          return new fr(Rk, rk - Rk, 0, 0, 0)
        }
        let {
          firstLine: Qk,
          perLine: wk,
          perChar: Tk
        } = this.heightMetrics(jk, Yk), ck = jk.doc.lineAt(kk), yk = wk + ck.length * Tk, Uk = ck.number - Qk, Ak = rk + wk * Uk + Tk * (ck.from - Yk - Uk);
        return new fr(ck.from, ck.length, Math.max(rk, Math.min(Ak, rk + this.height - yk)), yk, 0)
      }
      forEachLine(kk, Rk, jk, rk, Yk, Qk) {
        kk = Math.max(kk, Yk), Rk = Math.min(Rk, Yk + this.length);
        let {
          firstLine: wk,
          perLine: Tk,
          perChar: ck
        } = this.heightMetrics(jk, Yk);
        for (let yk = kk, Uk = rk; yk <= Rk;) {
          let Rk = jk.doc.lineAt(yk);
          if (yk == kk) {
            let jk = Rk.number - wk;
            Uk += Tk * jk + ck * (kk - Yk - jk)
          }
          let rk = Tk + ck * Rk.length;
          Qk(new fr(Rk.from, Rk.length, Uk, rk, 0)), Uk += rk, yk = Rk.to + 1
        }
      }
      replace(kk, Rk, jk) {
        let rk = this.length - Rk;
        if (rk > 0) {
          let kk = jk[jk.length - 1];
          kk instanceof gr ? jk[jk.length - 1] = new gr(kk.length + rk) : jk.push(null, new gr(rk - 1))
        }
        if (kk > 0) {
          let Rk = jk[0];
          Rk instanceof gr ? jk[0] = new gr(kk + Rk.length) : jk.unshift(new gr(kk - 1), null)
        }
        return sr.of(jk)
      }
      decomposeLeft(kk, Rk) {
        Rk.push(new gr(kk - 1), null)
      }
      decomposeRight(kk, Rk) {
        Rk.push(null, new gr(this.length - kk - 1))
      }
      updateHeight(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          jk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          rk = arguments.length > 3 ? arguments[3] : void 0,
          Yk = Rk + this.length;
        if (rk && rk.from <= Rk + this.length && rk.more) {
          let jk = [],
            Qk = Math.max(Rk, rk.from),
            wk = -1;
          for (rk.from > Rk && jk.push(new gr(rk.from - Rk - 1).updateHeight(kk, Rk)); Qk <= Yk && rk.more;) {
            let Rk = kk.doc.lineAt(Qk).length;
            jk.length && jk.push(null);
            let Yk = rk.heights[rk.index++],
              Tk = 0;
            Yk < 0 && (Tk = -Yk, Yk = rk.heights[rk.index++]), -1 == wk ? wk = Yk : Math.abs(Yk - wk) >= Vr && (wk = -2);
            let ck = new hr(Rk, Yk, Tk);
            ck.outdated = !1, jk.push(ck), Qk += Rk + 1
          }
          Qk <= Yk && jk.push(null, new gr(Yk - Qk).updateHeight(kk, Qk));
          let Tk = sr.of(jk);
          return (wk < 0 || Math.abs(Tk.height - this.height) >= Vr || Math.abs(wk - this.heightMetrics(kk, Rk).perLine) >= Vr) && (xr = !0), ur(this, Tk)
        }
        return (jk || this.outdated) && (this.setHeight(kk.heightForGap(Rk, Rk + this.length)), this.outdated = !1), this
      }
      toString() {
        return `gap(${this.length})`
      }
    }
    class er extends sr {
      constructor(kk, Rk, jk) {
        super(kk.length + Rk + jk.length, kk.height + jk.height, Rk | (kk.outdated || jk.outdated ? 2 : 0)), this.left = kk, this.right = jk, this.size = kk.size + jk.size
      }
      get break() {
        return 1 & this.flags
      }
      blockAt(kk, Rk, jk, rk) {
        let Yk = jk + this.left.height;
        return kk < Yk ? this.left.blockAt(kk, Rk, jk, rk) : this.right.blockAt(kk, Rk, Yk, rk + this.left.length + this.break)
      }
      lineAt(kk, Rk, jk, rk, Yk) {
        let Qk = rk + this.left.height,
          wk = Yk + this.left.length + this.break,
          Tk = Rk == ir.ByHeight ? kk < Qk : kk < wk,
          ck = Tk ? this.left.lineAt(kk, Rk, jk, rk, Yk) : this.right.lineAt(kk, Rk, jk, Qk, wk);
        if (this.break || (Tk ? ck.to < wk : ck.from > wk)) return ck;
        let yk = Rk == ir.ByPosNoHeight ? ir.ByPosNoHeight : ir.ByPos;
        return Tk ? ck.join(this.right.lineAt(wk, yk, jk, Qk, wk)) : this.left.lineAt(wk, yk, jk, rk, Yk).join(ck)
      }
      forEachLine(kk, Rk, jk, rk, Yk, Qk) {
        let wk = rk + this.left.height,
          Tk = Yk + this.left.length + this.break;
        if (this.break) kk < Tk && this.left.forEachLine(kk, Rk, jk, rk, Yk, Qk), Rk >= Tk && this.right.forEachLine(kk, Rk, jk, wk, Tk, Qk);
        else {
          let ck = this.lineAt(Tk, ir.ByPos, jk, rk, Yk);
          kk < ck.from && this.left.forEachLine(kk, ck.from - 1, jk, rk, Yk, Qk), ck.to >= kk && ck.from <= Rk && Qk(ck), Rk > ck.to && this.right.forEachLine(ck.to + 1, Rk, jk, wk, Tk, Qk)
        }
      }
      replace(kk, Rk, jk) {
        let rk = this.left.length + this.break;
        if (Rk < rk) return this.balanced(this.left.replace(kk, Rk, jk), this.right);
        if (kk > this.left.length) return this.balanced(this.left, this.right.replace(kk - rk, Rk - rk, jk));
        let Yk = [];
        kk > 0 && this.decomposeLeft(kk, Yk);
        let Qk = Yk.length;
        for (let wk of jk) Yk.push(wk);
        if (kk > 0 && Wr(Yk, Qk - 1), Rk < this.length) {
          let kk = Yk.length;
          this.decomposeRight(Rk, Yk), Wr(Yk, kk)
        }
        return sr.of(Yk)
      }
      decomposeLeft(kk, Rk) {
        let jk = this.left.length;
        if (kk <= jk) return this.left.decomposeLeft(kk, Rk);
        Rk.push(this.left), this.break && (jk++, kk >= jk && Rk.push(null)), kk > jk && this.right.decomposeLeft(kk - jk, Rk)
      }
      decomposeRight(kk, Rk) {
        let jk = this.left.length,
          rk = jk + this.break;
        if (kk >= rk) return this.right.decomposeRight(kk - rk, Rk);
        kk < jk && this.left.decomposeRight(kk, Rk), this.break && kk < rk && Rk.push(null), Rk.push(this.right)
      }
      balanced(kk, Rk) {
        return kk.size > 2 * Rk.size || Rk.size > 2 * kk.size ? sr.of(this.break ? [kk, null, Rk] : [kk, Rk]) : (this.left = ur(this.left, kk), this.right = ur(this.right, Rk), this.setHeight(kk.height + Rk.height), this.outdated = kk.outdated || Rk.outdated, this.size = kk.size + Rk.size, this.length = kk.length + this.break+Rk.length, this)
      }
      updateHeight(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          jk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          rk = arguments.length > 3 ? arguments[3] : void 0,
          {
            left: Yk,
            right: Qk
          } = this,
          wk = Rk + Yk.length + this.break,
          Tk = null;
        return rk && rk.from <= Rk + Yk.length && rk.more ? Tk = Yk = Yk.updateHeight(kk, Rk, jk, rk) : Yk.updateHeight(kk, Rk, jk), rk && rk.from <= wk + Qk.length && rk.more ? Tk = Qk = Qk.updateHeight(kk, wk, jk, rk) : Qk.updateHeight(kk, wk, jk), Tk ? this.balanced(Yk, Qk) : (this.height = this.left.height + this.right.height, this.outdated = !1, this)
      }
      toString() {
        return this.left + (this.break ? " " : "-") + this.right
      }
    }

    function Wr(kk, Rk) {
      let jk, rk;
      null == kk[Rk] && (jk = kk[Rk - 1]) instanceof gr && (rk = kk[Rk + 1]) instanceof gr && kk.splice(Rk - 1, 3, new gr(jk.length + 1 + rk.length))
    }
    class Or {
      constructor(kk, Rk) {
        this.pos = kk, this.oracle = Rk, this.nodes = [], this.lineStart = -1, this.lineEnd = -1, this.covering = null, this.writtenTo = kk
      }
      get isCovered() {
        return this.covering && this.nodes[this.nodes.length - 1] == this.covering
      }
      span(kk, Rk) {
        if (this.lineStart > -1) {
          let kk = Math.min(Rk, this.lineEnd),
            jk = this.nodes[this.nodes.length - 1];
          jk instanceof hr ? jk.length += kk - this.pos : (kk > this.pos || !this.isCovered) && this.nodes.push(new hr(kk - this.pos, -1, 0)), this.writtenTo = kk, Rk > kk && (this.nodes.push(null), this.writtenTo++, this.lineStart = -1)
        }
        this.pos = Rk
      }
      point(kk, Rk, jk) {
        if (kk < Rk || jk.heightRelevant) {
          let rk = jk.widget ? jk.widget.estimatedHeight : 0,
            Yk = jk.widget ? jk.widget.lineBreaks : 0;
          rk < 0 && (rk = this.oracle.lineHeight);
          let Qk = Rk - kk;
          jk.block ? this.WYk(new mr(Qk, rk, jk)) : (Qk || Yk || rk >= 5) && this.addLineDeco(rk, Yk, Qk)
        } else Rk > kk && this.span(kk, Rk);
        this.lineEnd > -1 && this.lineEnd < this.pos && (this.lineEnd = this.oracle.doc.lineAt(this.pos).to)
      }
      enterLine() {
        if (this.lineStart > -1) return;
        let {
          from: kk,
          to: Rk
        } = this.oracle.doc.lineAt(this.pos);
        this.lineStart = kk, this.lineEnd = Rk, this.writtenTo < kk && ((this.writtenTo < kk - 1 || null == this.nodes[this.nodes.length - 1]) && this.nodes.push(this.blankContent(this.writtenTo, kk - 1)), this.nodes.push(null)), this.pos > kk && this.nodes.push(new hr(this.pos - kk, -1, 0)), this.writtenTo = this.pos
      }
      blankContent(kk, Rk) {
        let jk = new gr(Rk - kk);
        return this.oracle.doc.lineAt(kk).to == Rk && (jk.flags |= 4), jk
      }
      ensureLine() {
        this.enterLine();
        let kk = this.nodes.length ? this.nodes[this.nodes.length - 1] : null;
        if (kk instanceof hr) return kk;
        let Rk = new hr(0, -1, 0);
        return this.nodes.push(Rk), Rk
      }
      WYk(kk) {
        this.enterLine();
        let Rk = kk.deco;
        Rk && Rk.startSide > 0 && !this.isCovered && this.ensureLine(), this.nodes.push(kk), this.writtenTo = this.pos = this.pos + kk.length, Rk && Rk.endSide > 0 && (this.covering = kk)
      }
      addLineDeco(kk, Rk, jk) {
        let rk = this.ensureLine();
        rk.length += jk, rk.collapsed += jk, rk.widgetHeight = Math.max(rk.widgetHeight, kk), rk.breaks += Rk, this.writtenTo = this.pos = this.pos + jk
      }
      finish(kk) {
        let Rk = 0 == this.nodes.length ? null : this.nodes[this.nodes.length - 1];
        !(this.lineStart > -1) || Rk instanceof hr || this.isCovered ? (this.writtenTo < this.pos || null == Rk) && this.nodes.push(this.blankContent(this.writtenTo, this.pos)) : this.nodes.push(new hr(0, -1, 0));
        let jk = kk;
        for (let rk of this.nodes) rk instanceof hr && rk.updateHeight(this.oracle, jk), jk += rk ? rk.length : 1;
        return this.nodes
      }
      static build(kk, Rk, jk, Yk) {
        let Qk = new Or(jk, kk);
        return rk.A.spans(Rk, jk, Yk, Qk, 0), Qk.finish(jk)
      }
    }
    class Mr {
      constructor() {
        this.changes = []
      }
      compareRange() {}
      comparePoint(kk, Rk, jk, rk) {
        (kk < Rk || jk && jk.heightRelevant || rk && rk.heightRelevant) && Nk(kk, Rk, this.changes, 5)
      }
    }

    function kY(kk, Rk) {
      let jk = kk.getBoundingClientRect(),
        rk = kk.ownerDocument,
        Yk = rk.defaultView || window,
        Qk = Math.max(0, jk.left),
        wk = Math.min(Yk.innerWidth, jk.right),
        Tk = Math.max(0, jk.top),
        ck = Math.min(Yk.innerHeight, jk.bottom);
      for (let yk = kk.parentNode; yk && yk != rk.body;)
        if (1 == yk.nodeType) {
          let Rk = yk,
            jk = window.getComputedStyle(Rk);
          if ((Rk.scrollHeight > Rk.clientHeight || Rk.scrollWidth > Rk.clientWidth) && "visible" != jk.overflow) {
            let jk = Rk.getBoundingClientRect();
            Qk = Math.max(Qk, jk.left), wk = Math.min(wk, jk.right), Tk = Math.max(Tk, jk.top), ck = Math.min(yk == kk.parentNode ? Yk.innerHeight : ck, jk.bottom)
          }
          yk = "absolute" == jk.position || "fixed" == jk.position ? Rk.offsetParent : Rk.parentNode
        } else {
          if (11 != yk.nodeType) break;
          yk = yk.host
        } return {
        left: Qk - jk.left,
        right: Math.max(Qk, wk) - jk.left,
        top: Tk - (jk.top + Rk),
        bottom: Math.max(Tk, ck) - (jk.top + Rk)
      }
    }

    function RY(kk, Rk) {
      let jk = kk.getBoundingClientRect();
      return {
        left: 0,
        right: jk.right - jk.left,
        top: Rk,
        bottom: jk.bottom - (jk.top + Rk)
      }
    }
    class jY {
      constructor(kk, Rk, jk, rk) {
        this.from = kk, this.to = Rk, this.size = jk, this.displaySize = rk
      }
      static same(kk, Rk) {
        if (kk.length != Rk.length) return !1;
        for (let jk = 0; jk < kk.length; jk++) {
          let rk = kk[jk],
            Yk = Rk[jk];
          if (rk.from != Yk.from || rk.to != Yk.to || rk.size != Yk.size) return !1
        }
        return !0
      }
      draw(kk, Rk) {
        return Zk.replace({
          widget: new rY(this.displaySize * (Rk ? kk.scaleY : kk.scaleX), Rk)
        }).range(this.from, this.to)
      }
    }
    class rY extends Fk {
      constructor(kk, Rk) {
        super(), this.size = kk, this.vertical = Rk
      }
      eq(kk) {
        return kk.size == this.size && kk.vertical == this.vertical
      }
      toDOM() {
        let kk = document.createElement("div");
        return this.vertical ? kk.style.height = this.size + "px" : (kk.style.width = this.size + "px", kk.style.height = "2px", kk.style.display = "inline-block"), kk
      }
      get estimatedHeight() {
        return this.vertical ? this.size : -1
      }
    }
    class YY {
      constructor(kk, Rk) {
        this.view = kk, this.state = Rk, this.pixelViewport = {
          left: 0,
          right: window.innerWidth,
          top: 0,
          bottom: 0
        }, this.inView = !0, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scaleX = 1, this.scaleY = 1, this.scrollOffset = 0, this.scrolledToBottom = !1, this.scrollAnchorPos = 0, this.scrollAnchorHeight = -1, this.scaler = cY, this.scrollTarget = null, this.printing = !1, this.mustMeasureContent = !0, this.defaultTextDirection = UR.LTR, this.hjk = [], this.mustEnforceCursorAssoc = !1;
        let jk = Rk.facet(kj).some((kk => "function" != typeof kk && "cm-lineWrapping" == kk.class));
        this.heightOracle = new Nr(jk), this.stateDeco = yY(Rk), this.heightMap = sr.empty().applyChanges(this.stateDeco, rk.K.empty, this.heightOracle.setDoc(Rk.doc), [new Uj(0, 0, 0, Rk.doc.length)]);
        for (let rk = 0; rk < 2 && (this.viewport = this.getViewport(0, null), this.updateForViewport()); rk++);
        this.updateViewportLines(), this.lineGaps = this.ensureLineGaps([]), this.lineGapDeco = Zk.set(this.lineGaps.map((kk => kk.draw(this, !1)))), this.scrollParent = kk.scrollDOM, this.computeVisibleRanges()
      }
      updateForViewport() {
        let kk = [this.viewport],
          {
            main: Rk
          } = this.state.selection;
        for (let jk = 0; jk <= 1; jk++) {
          let rk = jk ? Rk.head : Rk.anchor;
          if (!kk.some((kk => {
              let {
                from: Rk,
                to: jk
              } = kk;
              return rk >= Rk && rk <= jk
            }))) {
            let {
              from: Rk,
              to: jk
            } = this.lineBlockAt(rk);
            kk.push(new QY(Rk, jk))
          }
        }
        return this.viewports = kk.sort(((kk, Rk) => kk.from - Rk.from)), this.updateScaler()
      }
      updateScaler() {
        let kk = this.scaler;
        return this.scaler = this.heightMap.height <= 7e6 ? cY : new UY(this.heightOracle, this.heightMap, this.viewports), kk.eq(this.scaler) ? 0 : 2
      }
      updateViewportLines() {
        this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (kk => {
          this.viewportLines.push(AY(kk, this.scaler))
        }))
      }
      update(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.state = kk.state;
        let jk = this.stateDeco;
        this.stateDeco = yY(this.state);
        let Yk = kk.changedRanges,
          Qk = Uj.extendWithRanges(Yk, function(kk, Rk, jk) {
            let Yk = new Mr;
            return rk.A.compare(kk, Rk, jk, Yk, 0), Yk.changes
          }(jk, this.stateDeco, kk ? kk.changes : rk.ChangeSet.empty(this.state.doc.length))),
          wk = this.heightMap.height,
          Tk = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollOffset);
        Jr(), this.heightMap = this.heightMap.applyChanges(this.stateDeco, kk.startState.doc, this.heightOracle.setDoc(this.state.doc), Qk), (this.heightMap.height != wk || xr) && (kk.flags |= 2), Tk ? (this.scrollAnchorPos = kk.changes.mapPos(Tk.from, -1), this.scrollAnchorHeight = Tk.top) : (this.scrollAnchorPos = -1, this.scrollAnchorHeight = wk);
        let ck = Qk.length ? this.mapViewport(this.viewport, kk.changes) : this.viewport;
        (Rk && (Rk.range.head < ck.from || Rk.range.head > ck.to) || !this.viewportIsAppropriate(ck)) && (ck = this.getViewport(0, Rk));
        let yk = ck.from != this.viewport.from || ck.to != this.viewport.to;
        this.viewport = ck, kk.flags |= this.updateForViewport(), (yk || !kk.changes.empty || 2 & kk.flags) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps, kk.changes))), kk.flags |= this.computeVisibleRanges(kk.changes), Rk && (this.scrollTarget = Rk), !this.mustEnforceCursorAssoc && (kk.selectionSet || kk.focusChanged) && kk.view.lineWrapping && kk.state.selection.main.empty && kk.state.selection.main.assoc && !kk.state.facet(iR) && (this.mustEnforceCursorAssoc = !0)
      }
      measure() {
        let {
          view: kk
        } = this, Rk = kk.contentDOM, jk = window.getComputedStyle(Rk), Yk = this.heightOracle, Qk = jk.whiteSpace;
        this.defaultTextDirection = "rtl" == jk.direction ? UR.RTL : UR.LTR;
        let wk = this.heightOracle.mustRefreshForWrapping(Qk) || "refresh" === this.mustMeasureContent,
          Tk = Rk.getBoundingClientRect(),
          ck = wk || this.mustMeasureContent || this.contentDOMHeight != Tk.height;
        this.contentDOMHeight = Tk.height, this.mustMeasureContent = !1;
        let yk = 0,
          Uk = 0;
        if (Tk.width && Tk.height) {
          let {
            scaleX: kk,
            scaleY: jk
          } = Ok(Rk, Tk);
          (kk > .005 && Math.abs(this.scaleX - kk) > .005 || jk > .005 && Math.abs(this.scaleY - jk) > .005) && (this.scaleX = kk, this.scaleY = jk, yk |= 16, wk = ck = !0)
        }
        let Ak = (parseInt(jk.paddingTop) || 0) * this.scaleY,
          Ck = (parseInt(jk.paddingBottom) || 0) * this.scaleY;
        this.paddingTop == Ak && this.paddingBottom == Ck || (this.paddingTop = Ak, this.paddingBottom = Ck, yk |= 18), this.editorWidth != kk.scrollDOM.clientWidth && (Yk.lineWrapping && (ck = !0), this.editorWidth = kk.scrollDOM.clientWidth, yk |= 16);
        let Ek = Mk(this.view.contentDOM, !1).y;
        Ek != this.scrollParent && (this.scrollParent = Ek, this.scrollAnchorHeight = -1, this.scrollOffset = 0);
        let Gk = this.getScrollOffset();
        this.scrollOffset != Gk && (this.scrollAnchorHeight = -1, this.scrollOffset = Gk), this.scrolledToBottom = wR(this.scrollParent || kk.win);
        let Lk = (this.printing ? RY : kY)(Rk, this.paddingTop),
          Dk = Lk.top - this.pixelViewport.top,
          bk = Lk.bottom - this.pixelViewport.bottom;
        this.pixelViewport = Lk;
        let Bk = this.pixelViewport.bottom > this.pixelViewport.top && this.pixelViewport.right > this.pixelViewport.left;
        if (Bk != this.inView && (this.inView = Bk, Bk && (ck = !0)), !this.inView && !this.scrollTarget && ! function(kk) {
            let Rk = kk.getBoundingClientRect(),
              jk = kk.ownerDocument.defaultView || window;
            return Rk.left < jk.innerWidth && Rk.right > 0 && Rk.top < jk.innerHeight && Rk.bottom > 0
          }(kk.dom)) return 0;
        let Ik = Tk.width;
        if (this.contentDOMWidth == Ik && this.editorHeight == kk.scrollDOM.clientHeight || (this.contentDOMWidth = Tk.width, this.editorHeight = kk.scrollDOM.clientHeight, yk |= 16), ck) {
          let Rk = kk.docView.measureVisibleLineHeights(this.viewport);
          if (Yk.mustRefreshForHeights(Rk) && (wk = !0), wk || Yk.lineWrapping && Math.abs(Ik - this.contentDOMWidth) > Yk.charWidth) {
            let {
              lineHeight: jk,
              charWidth: rk,
              textHeight: Tk
            } = kk.docView.measureTextSize();
            wk = jk > 0 && Yk.refresh(Qk, jk, rk, Tk, Math.max(5, Ik / rk), Rk), wk && (kk.docView.minWidth = 0, yk |= 16)
          }
          Dk > 0 && bk > 0 ? Uk = Math.max(Dk, bk) : Dk < 0 && bk < 0 && (Uk = Math.min(Dk, bk)), Jr();
          for (let jk of this.viewports) {
            let Qk = jk.from == this.viewport.from ? Rk : kk.docView.measureVisibleLineHeights(jk);
            this.heightMap = (wk ? sr.empty().applyChanges(this.stateDeco, rk.K.empty, this.heightOracle, [new Uj(0, 0, 0, kk.state.doc.length)]) : this.heightMap).updateHeight(Yk, 0, wk, new vr(jk.from, Qk))
          }
          xr && (yk |= 2)
        }
        let dk = !this.viewportIsAppropriate(this.viewport, Uk) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
        return dk && (2 & yk && (yk |= this.updateScaler()), this.viewport = this.getViewport(Uk, this.scrollTarget), yk |= this.updateForViewport()), (2 & yk || dk) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(wk ? [] : this.lineGaps, kk)), yk |= this.computeVisibleRanges(), this.mustEnforceCursorAssoc && (this.mustEnforceCursorAssoc = !1, kk.docView.enforceCursorAssoc()), yk
      }
      get visibleTop() {
        return this.scaler.fromDOM(this.pixelViewport.top)
      }
      get visibleBottom() {
        return this.scaler.fromDOM(this.pixelViewport.bottom)
      }
      getViewport(kk, Rk) {
        let jk = .5 - Math.max(-.5, Math.min(.5, kk / 1e3 / 2)),
          rk = this.heightMap,
          Yk = this.heightOracle,
          {
            visibleTop: Qk,
            visibleBottom: wk
          } = this,
          Tk = new QY(rk.lineAt(Qk - 1e3 * jk, ir.ByHeight, Yk, 0, 0).from, rk.lineAt(wk + 1e3 * (1 - jk), ir.ByHeight, Yk, 0, 0).to);
        if (Rk) {
          let {
            head: kk
          } = Rk.range;
          if (kk < Tk.from || kk > Tk.to) {
            let jk, Qk = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top),
              wk = rk.lineAt(kk, ir.ByPos, Yk, 0, 0);
            jk = "center" == Rk.y ? (wk.top + wk.bottom) / 2 - Qk / 2 : "start" == Rk.y || "nearest" == Rk.y && kk < Tk.from ? wk.top : wk.bottom - Qk, Tk = new QY(rk.lineAt(jk - 500, ir.ByHeight, Yk, 0, 0).from, rk.lineAt(jk + Qk + 500, ir.ByHeight, Yk, 0, 0).to)
          }
        }
        return Tk
      }
      mapViewport(kk, Rk) {
        let jk = Rk.mapPos(kk.from, -1),
          rk = Rk.mapPos(kk.to, 1);
        return new QY(this.heightMap.lineAt(jk, ir.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(rk, ir.ByPos, this.heightOracle, 0, 0).to)
      }
      viewportIsAppropriate(kk) {
        let {
          from: Rk,
          to: jk
        } = kk, rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!this.inView) return !0;
        let {
          top: Yk
        } = this.heightMap.lineAt(Rk, ir.ByPos, this.heightOracle, 0, 0), {
          bottom: Qk
        } = this.heightMap.lineAt(jk, ir.ByPos, this.heightOracle, 0, 0), {
          visibleTop: wk,
          visibleBottom: Tk
        } = this;
        return (0 == Rk || Yk <= wk - Math.max(10, Math.min(-rk, 250))) && (jk == this.state.doc.length || Qk >= Tk + Math.max(10, Math.min(rk, 250))) && Yk > wk - 2e3 && Qk < Tk + 2e3
      }
      mapLineGaps(kk, Rk) {
        if (!kk.length || Rk.empty) return kk;
        let jk = [];
        for (let rk of kk) Rk.touchesRange(rk.from, rk.to) || jk.push(new jY(Rk.mapPos(rk.from), Rk.mapPos(rk.to), rk.size, rk.displaySize));
        return jk
      }
      ensureLineGaps(kk, Rk) {
        let jk = this.heightOracle.lineWrapping,
          Yk = jk ? 1e4 : 2e3,
          Qk = Yk >> 1,
          wk = Yk << 1;
        if (this.defaultTextDirection != UR.LTR && !jk) return [];
        let Tk = [],
          ck = (Yk, wk, yk, Uk) => {
            if (wk - Yk < Qk) return;
            let Ak = this.state.selection.main,
              Ck = [Ak.from];
            Ak.empty || Ck.push(Ak.to);
            for (let kk of Ck)
              if (kk > Yk && kk < wk) return ck(Yk, kk - 10, yk, Uk), void ck(kk + 10, wk, yk, Uk);
            let Ek = function(kk, Rk) {
              for (let jk of kk)
                if (Rk(jk)) return jk;
              return
            }(kk, (kk => kk.from >= yk.from && kk.to <= yk.to && Math.abs(kk.from - Yk) < Qk && Math.abs(kk.to - wk) < Qk && !Ck.some((Rk => kk.from < Rk && kk.to > Rk))));
            if (!Ek) {
              if (wk < yk.to && Rk && jk && Rk.hjk.some((kk => kk.from <= wk && kk.to >= wk))) {
                let kk = Rk.moveToLineBoundary(rk.n.cursor(wk), !1, !0).head;
                kk > Yk && (wk = kk)
              }
              let kk = this.gapSize(yk, Yk, wk, Uk);
              Ek = new jY(Yk, wk, kk, jk || kk < 2e6 ? kk : 2e6)
            }
            Tk.push(Ek)
          },
          yk = Rk => {
            if (Rk.length < wk || Rk.type != Hk.Text) return;
            let Qk = function(kk, Rk, jk) {
              let Yk = [],
                Qk = kk,
                wk = 0;
              rk.A.spans(jk, kk, Rk, {
                span() {},
                point(kk, Rk) {
                  kk > Qk && (Yk.push({
                    from: Qk,
                    to: kk
                  }), wk += kk - Qk), Qk = Rk
                }
              }, 20), Qk < Rk && (Yk.push({
                from: Qk,
                to: Rk
              }), wk += Rk - Qk);
              return {
                total: wk,
                AC: Yk
              }
            }(Rk.from, Rk.to, this.stateDeco);
            if (Qk.total < wk) return;
            let Tk, yk, Uk = this.scrollTarget ? this.scrollTarget.range.head : null;
            if (jk) {
              let kk, jk, rk = Yk / this.heightOracle.lineLength * this.heightOracle.lineHeight;
              if (null != Uk) {
                let Yk = TY(Qk, Uk),
                  wk = ((this.visibleBottom - this.visibleTop) / 2 + rk) / Rk.height;
                kk = Yk - wk, jk = Yk + wk
              } else kk = (this.visibleTop - Rk.top - rk) / Rk.height, jk = (this.visibleBottom - Rk.top + rk) / Rk.height;
              Tk = wY(Qk, kk), yk = wY(Qk, jk)
            } else {
              let jk = Qk.total * this.heightOracle.charWidth,
                rk = Yk * this.heightOracle.charWidth,
                wk = 0;
              if (jk > 2e6)
                for (let Yk of kk) Yk.from >= Rk.from && Yk.from < Rk.to && Yk.size != Yk.displaySize && Yk.from * this.heightOracle.charWidth + wk < this.pixelViewport.left && (wk = Yk.size - Yk.displaySize);
              let ck, Ak, Ck = this.pixelViewport.left + wk,
                Ek = this.pixelViewport.right + wk;
              if (null != Uk) {
                let kk = TY(Qk, Uk),
                  Rk = ((Ek - Ck) / 2 + rk) / jk;
                ck = kk - Rk, Ak = kk + Rk
              } else ck = (Ck - rk) / jk, Ak = (Ek + rk) / jk;
              Tk = wY(Qk, ck), yk = wY(Qk, Ak)
            }
            Tk > Rk.from && ck(Rk.from, Tk, Rk, Qk), yk < Rk.to && ck(yk, Rk.to, Rk, Qk)
          };
        for (let rk of this.viewportLines) Array.isArray(rk.type) ? rk.type.forEach(yk) : yk(rk);
        return Tk
      }
      gapSize(kk, Rk, jk, rk) {
        let Yk = TY(rk, jk) - TY(rk, Rk);
        return this.heightOracle.lineWrapping ? kk.height * Yk : rk.total * this.heightOracle.charWidth * Yk
      }
      updateLineGaps(kk) {
        jY.same(kk, this.lineGaps) || (this.lineGaps = kk, this.lineGapDeco = Zk.set(kk.map((kk => kk.draw(this, this.heightOracle.lineWrapping)))))
      }
      computeVisibleRanges(kk) {
        let Rk = this.stateDeco;
        this.lineGaps.length && (Rk = Rk.concat(this.lineGapDeco));
        let jk = [];
        rk.A.spans(Rk, this.viewport.from, this.viewport.to, {
          span(kk, Rk) {
            jk.push({
              from: kk,
              to: Rk
            })
          },
          point() {}
        }, 20);
        let Yk = 0;
        if (jk.length != this.hjk.length) Yk = 12;
        else
          for (let rk = 0; rk < jk.length && !(8 & Yk); rk++) {
            let Rk = this.hjk[rk],
              Qk = jk[rk];
            Rk.from == Qk.from && Rk.to == Qk.to || (Yk |= 4, kk && kk.mapPos(Rk.from, -1) == Qk.from && kk.mapPos(Rk.to, 1) == Qk.to || (Yk |= 8))
          }
        return this.hjk = jk, Yk
      }
      lineBlockAt(kk) {
        return kk >= this.viewport.from && kk <= this.viewport.to && this.viewportLines.find((Rk => Rk.from <= kk && Rk.to >= kk)) || AY(this.heightMap.lineAt(kk, ir.ByPos, this.heightOracle, 0, 0), this.scaler)
      }
      lineBlockAtHeight(kk) {
        return kk >= this.viewportLines[0].top && kk <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((Rk => Rk.top <= kk && Rk.bottom >= kk)) || AY(this.heightMap.lineAt(this.scaler.fromDOM(kk), ir.ByHeight, this.heightOracle, 0, 0), this.scaler)
      }
      getScrollOffset() {
        return (this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top) * this.scaleY
      }
      scrollAnchorAt(kk) {
        let Rk = this.lineBlockAtHeight(kk + 8);
        return Rk.from >= this.viewport.from || this.viewportLines[0].top - kk > 200 ? Rk : this.viewportLines[0]
      }
      elementAtHeight(kk) {
        return AY(this.heightMap.blockAt(this.scaler.fromDOM(kk), this.heightOracle, 0, 0), this.scaler)
      }
      get docHeight() {
        return this.scaler.toDOM(this.heightMap.height)
      }
      get contentHeight() {
        return this.docHeight + this.paddingTop + this.paddingBottom
      }
    }
    class QY {
      constructor(kk, Rk) {
        this.from = kk, this.to = Rk
      }
    }

    function wY(kk, Rk) {
      let {
        total: jk,
        AC: rk
      } = kk;
      if (Rk <= 0) return rk[0].from;
      if (Rk >= 1) return rk[rk.length - 1].to;
      let Yk = Math.floor(jk * Rk);
      for (let Qk = 0;; Qk++) {
        let {
          from: kk,
          to: Rk
        } = rk[Qk], jk = Rk - kk;
        if (Yk <= jk) return kk + Yk;
        Yk -= jk
      }
    }

    function TY(kk, Rk) {
      let jk = 0;
      for (let {
          from: rk,
          to: Yk
        }
        of kk.AC) {
        if (Rk <= Yk) {
          jk += Rk - rk;
          break
        }
        jk += Yk - rk
      }
      return jk / kk.total
    }
    const cY = {
      toDOM: kk => kk,
      fromDOM: kk => kk,
      scale: 1,
      eq(kk) {
        return kk == this
      }
    };

    function yY(kk) {
      let Rk = kk.facet(Rj).filter((kk => "function" != typeof kk)),
        jk = kk.facet(rj).filter((kk => "function" != typeof kk));
      return jk.length && Rk.push(rk.A.join(jk)), Rk
    }
    class UY {
      constructor(kk, Rk, jk) {
        let rk = 0,
          Yk = 0,
          Qk = 0;
        this.viewports = jk.map((jk => {
          let {
            from: Yk,
            to: Qk
          } = jk, wk = Rk.lineAt(Yk, ir.ByPos, kk, 0, 0).top, Tk = Rk.lineAt(Qk, ir.ByPos, kk, 0, 0).bottom;
          return rk += Tk - wk, {
            from: Yk,
            to: Qk,
            top: wk,
            bottom: Tk,
            domTop: 0,
            domBottom: 0
          }
        })), this.scale = (7e6 - rk) / (Rk.height - rk);
        for (let wk of this.viewports) wk.domTop = Qk + (wk.top - Yk) * this.scale, Qk = wk.domBottom = wk.domTop + (wk.bottom - wk.top), Yk = wk.bottom
      }
      toDOM(kk) {
        for (let Rk = 0, jk = 0, rk = 0;; Rk++) {
          let Yk = Rk < this.viewports.length ? this.viewports[Rk] : null;
          if (!Yk || kk < Yk.top) return rk + (kk - jk) * this.scale;
          if (kk <= Yk.bottom) return Yk.domTop + (kk - Yk.top);
          jk = Yk.bottom, rk = Yk.domBottom
        }
      }
      fromDOM(kk) {
        for (let Rk = 0, jk = 0, rk = 0;; Rk++) {
          let Yk = Rk < this.viewports.length ? this.viewports[Rk] : null;
          if (!Yk || kk < Yk.domTop) return jk + (kk - rk) / this.scale;
          if (kk <= Yk.domBottom) return Yk.top + (kk - Yk.domTop);
          jk = Yk.bottom, rk = Yk.domBottom
        }
      }
      eq(kk) {
        return kk instanceof UY && (this.scale == kk.scale && this.viewports.length == kk.viewports.length && this.viewports.every(((Rk, jk) => Rk.from == kk.viewports[jk].from && Rk.to == kk.viewports[jk].to)))
      }
    }

    function AY(kk, Rk) {
      if (1 == Rk.scale) return kk;
      let jk = Rk.toDOM(kk.top),
        rk = Rk.toDOM(kk.bottom);
      return new fr(kk.from, kk.length, jk, rk - jk, Array.isArray(kk._content) ? kk._content.map((kk => AY(kk, Rk))) : kk._content)
    }
    const CY = rk.s.define({
        combine: kk => kk.join(" ")
      }),
      EY = rk.s.define({
        combine: kk => kk.indexOf(!0) > -1
      }),
      GY = Yk.d.newName(),
      LY = Yk.d.newName(),
      DY = Yk.d.newName(),
      bY = {
        "&light": "." + LY,
        "&dark": "." + DY
      };

    function BY(kk, Rk, jk) {
      return new Yk.d(Rk, {
        finish: Rk => /&/.test(Rk) ? Rk.replace(/&\w*/, (Rk => {
          if ("&" == Rk) return kk;
          if (!jk || !jk[Rk]) throw new RangeError(`Unsupported selector: ${Rk}`);
          return jk[Rk]
        })) : kk + " " + Rk
      })
    }
    const IY = BY("." + GY, {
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
      }, bY),
      dY = {
        childList: !0,
        characterData: !0,
        subtree: !0,
        attributes: !0,
        characterDataOldValue: !0
      },
      lY = qk.ie && qk.ie_version <= 11;
    class SY {
      constructor(kk) {
        this.view = kk, this.active = !1, this.editContext = null, this.selectionRange = new kR, this.selectionChanged = !1, this.delayedFlush = -1, this.resizeTimeout = -1, this.queue = [], this.delayedAndroidKey = null, this.flushingAndroidKey = -1, this.lastChange = 0, this.scrollTargets = [], this.intersection = null, this.resizeScroll = null, this.intersecting = !1, this.gapIntersection = null, this.gaps = [], this.printQuery = null, this.parentCheck = -1, this.dom = kk.contentDOM, this.observer = new MutationObserver((Rk => {
          for (let kk of Rk) this.queue.push(kk);
          (qk.ie && qk.ie_version <= 11 || qk.ios && kk.composing) && Rk.some((kk => "childList" == kk.type && kk.removedNodes.length || "characterData" == kk.type && kk.oldValue.length > kk.target.nodeValue.length)) ? this.flushSoon() : this.flush()
        })), !window.EditContext || !qk.android || !1 === kk.constructor.EDIT_CONTEXT || qk.chrome && qk.chrome_version < 126 || (this.editContext = new KY(kk), kk.state.facet(hR) && (kk.contentDOM.editContext = this.editContext.editContext)), lY && (this.onCharData = kk => {
          this.queue.push({
            target: kk.target,
            type: "characterData",
            oldValue: kk.prevValue
          }), this.flushSoon()
        }), this.onSelectionChange = this.onSelectionChange.bind(this), this.zB = this.zB.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), window.matchMedia && (this.printQuery = window.matchMedia("print")), "function" == typeof ResizeObserver && (this.resizeScroll = new ResizeObserver((() => {
          var kk;
          (null === (kk = this.view.docView) || void 0 === kk ? void 0 : kk.lastUpdate) < Date.now() - 75 && this.zB()
        })), this.resizeScroll.observe(kk.scrollDOM)), this.addWindowListeners(this.win = kk.win), this.start(), "function" == typeof IntersectionObserver && (this.intersection = new IntersectionObserver((kk => {
          this.parentCheck < 0 && (this.parentCheck = setTimeout(this.listenForScroll.bind(this), 1e3)), kk.length > 0 && kk[kk.length - 1].intersectionRatio > 0 != this.intersecting && (this.intersecting = !this.intersecting, this.intersecting != this.view.inView && this.onScrollChanged(document.createEvent("Event")))
        }), {
          threshold: [0, .001]
        }), this.intersection.observe(this.dom), this.gapIntersection = new IntersectionObserver((kk => {
          kk.length > 0 && kk[kk.length - 1].intersectionRatio > 0 && this.onScrollChanged(document.createEvent("Event"))
        }), {})), this.listenForScroll(), this.readSelectionRange()
      }
      onScrollChanged(kk) {
        this.view.inputState.runHandlers("scroll", kk), this.intersecting && this.view.measure()
      }
      onScroll(kk) {
        this.intersecting && this.flush(!1), this.editContext && this.view.requestMeasure(this.editContext.measureReq), this.onScrollChanged(kk)
      }
      zB() {
        this.resizeTimeout < 0 && (this.resizeTimeout = setTimeout((() => {
          this.resizeTimeout = -1, this.view.requestMeasure()
        }), 50))
      }
      onPrint(kk) {
        ("change" != kk.type && kk.type || kk.matches) && (this.view.viewState.printing = !0, this.view.measure(), setTimeout((() => {
          this.view.viewState.printing = !1, this.view.requestMeasure()
        }), 500))
      }
      updateGaps(kk) {
        if (this.gapIntersection && (kk.length != this.gaps.length || this.gaps.some(((Rk, jk) => Rk != kk[jk])))) {
          this.gapIntersection.disconnect();
          for (let Rk of kk) this.gapIntersection.observe(Rk);
          this.gaps = kk
        }
      }
      onSelectionChange(kk) {
        let Rk = this.selectionChanged;
        if (!this.readSelectionRange() || this.delayedAndroidKey) return;
        let {
          view: jk
        } = this, rk = this.selectionRange;
        if (jk.state.facet(hR) ? jk.root.activeElement != this.dom : !Vk(this.dom, rk)) return;
        let Yk = rk.anchorNode && jk.docView.tile.nearest(rk.anchorNode);
        Yk && Yk.isWidget() && Yk.widget.ignoreEvent(kk) ? Rk || (this.selectionChanged = !1) : (qk.ie && qk.ie_version <= 11 || qk.android && qk.chrome) && !jk.state.selection.main.empty && rk.focusNode && uk(rk.focusNode, rk.focusOffset, rk.anchorNode, rk.anchorOffset) ? this.flushSoon() : this.flush(!1)
      }
      readSelectionRange() {
        let {
          view: kk
        } = this, Rk = fk(kk.root);
        if (!Rk) return !1;
        let jk = qk.safari && 11 == kk.root.nodeType && kk.root.activeElement == this.dom && function(kk, Rk) {
          if (Rk.getComposedRanges) {
            let jk = Rk.getComposedRanges(kk.root)[0];
            if (jk) return nY(kk, jk)
          }
          let jk = null;

          function rk(kk) {
            kk.preventDefault(), kk.stopImmediatePropagation(), jk = kk.getTargetRanges()[0]
          }
          return kk.contentDOM.addEventListener("beforeinput", rk, !0), kk.dom.ownerDocument.execCommand("indent"), kk.contentDOM.removeEventListener("beforeinput", rk, !0), jk ? nY(kk, jk) : null
        }(this.view, Rk) || Rk;
        if (!jk || this.selectionRange.eq(jk)) return !1;
        let rk = Vk(this.dom, jk);
        return rk && !this.selectionChanged && kk.inputState.lastFocusTime > Date.now() - 200 && kk.inputState.lastTouchTime < Date.now() - 300 && function(kk, Rk) {
          let jk = Rk.focusNode,
            rk = Rk.focusOffset;
          if (!jk || Rk.anchorNode != jk || Rk.anchorOffset != rk) return !1;
          for (rk = Math.min(rk, gk(jk));;)
            if (rk) {
              if (1 != jk.nodeType) return !1;
              let kk = jk.childNodes[rk - 1];
              "false" == kk.contentEditable ? rk-- : (jk = kk, rk = gk(jk))
            } else {
              if (jk == kk) return !0;
              rk = Pk(jk), jk = jk.parentNode
            }
        }(this.dom, jk) ? (this.view.inputState.lastFocusTime = 0, kk.docView.updateSelection(), !1) : (this.selectionRange.setRange(jk), rk && (this.selectionChanged = !0), !0)
      }
      setSelectionRange(kk, Rk) {
        this.selectionRange.set(kk.node, kk.offset, Rk.node, Rk.offset), this.selectionChanged = !1
      }
      clearSelectionRange() {
        this.selectionRange.set(null, 0, null, 0)
      }
      listenForScroll() {
        this.parentCheck = -1;
        let kk = 0,
          Rk = null;
        for (let jk = this.dom; jk;)
          if (1 == jk.nodeType) !Rk && kk < this.scrollTargets.length && this.scrollTargets[kk] == jk ? kk++ : Rk || (Rk = this.scrollTargets.slice(0, kk)), Rk && Rk.push(jk), jk = jk.assignedSlot || jk.parentNode;
          else {
            if (11 != jk.nodeType) break;
            jk = jk.host
          } if (kk < this.scrollTargets.length && !Rk && (Rk = this.scrollTargets.slice(0, kk)), Rk) {
          for (let kk of this.scrollTargets) kk.removeEventListener("scroll", this.onScroll);
          for (let kk of this.scrollTargets = Rk) kk.addEventListener("scroll", this.onScroll)
        }
      }
      ignore(kk) {
        if (!this.active) return kk();
        try {
          return this.stop(), kk()
        } finally {
          this.start(), this.clear()
        }
      }
      start() {
        this.active || (this.observer.observe(this.dom, dY), lY && this.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.active = !0)
      }
      stop() {
        this.active && (this.active = !1, this.observer.disconnect(), lY && this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData))
      }
      clear() {
        this.processRecords(), this.queue.length = 0, this.selectionChanged = !1
      }
      delayAndroidKey(kk, Rk) {
        var jk;
        if (!this.delayedAndroidKey) {
          let kk = () => {
            let kk = this.delayedAndroidKey;
            if (kk) {
              this.clearDelayedAndroidKey(), this.view.inputState.lastKeyCode = kk.keyCode, this.view.inputState.lastKeyTime = Date.now(), !this.flush() && kk.force && QR(this.dom, kk.key, kk.keyCode)
            }
          };
          this.flushingAndroidKey = this.view.win.requestAnimationFrame(kk)
        }
        this.delayedAndroidKey && "Enter" != kk || (this.delayedAndroidKey = {
          key: kk,
          keyCode: Rk,
          force: this.lastChange < Date.now() - 50 || !!(null === (jk = this.delayedAndroidKey) || void 0 === jk ? void 0 : jk.force)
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
        for (let kk of this.observer.takeRecords()) this.queue.push(kk);
        return this.queue
      }
      processRecords() {
        let kk = this.pendingRecords();
        kk.length && (this.queue = []);
        let Rk = -1,
          jk = -1,
          rk = !1;
        for (let Yk of kk) {
          let kk = this.readMutation(Yk);
          kk && (kk.typeOver && (rk = !0), -1 == Rk ? ({
            from: Rk,
            to: jk
          } = kk) : (Rk = Math.min(kk.from, Rk), jk = Math.max(kk.to, jk)))
        }
        return {
          from: Rk,
          to: jk,
          typeOver: rk
        }
      }
      readChange() {
        let {
          from: kk,
          to: Rk,
          typeOver: jk
        } = this.processRecords(), rk = this.selectionChanged && Vk(this.dom, this.selectionRange);
        if (kk < 0 && !rk) return null;
        kk > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1;
        let Yk = new rr(this.view, kk, Rk, jk);
        return this.view.docView.domChanged = {
          newSel: Yk.newSel ? Yk.newSel.main : null
        }, Yk
      }
      flush() {
        let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.delayedFlush >= 0 || this.delayedAndroidKey) return !1;
        kk && this.readSelectionRange();
        let Rk = this.readChange();
        if (!Rk) return this.view.requestMeasure(), !1;
        let jk = this.view.state,
          rk = Qr(this.view, Rk);
        return this.view.state == jk && (Rk.domChanged || Rk.newSel && !cr(this.view.state.selection, Rk.newSel.main)) && this.view.update([]), rk
      }
      readMutation(kk) {
        let Rk = this.view.docView.tile.nearest(kk.target);
        if (!Rk || Rk.isWidget()) return null;
        if (Rk.markDirty("attributes" == kk.type), "childList" == kk.type) {
          let jk = qY(Rk, kk.previousSibling || kk.target.previousSibling, -1),
            rk = qY(Rk, kk.nextSibling || kk.target.nextSibling, 1);
          return {
            from: jk ? Rk.posAfter(jk) : Rk.posAtStart,
            to: rk ? Rk.posBefore(rk) : Rk.posAtEnd,
            typeOver: !1
          }
        }
        return "characterData" == kk.type ? {
          from: Rk.posAtStart,
          to: Rk.posAtEnd,
          typeOver: kk.target.nodeValue == kk.oldValue
        } : null
      }
      setWindow(kk) {
        kk != this.win && (this.removeWindowListeners(this.win), this.win = kk, this.addWindowListeners(this.win))
      }
      addWindowListeners(kk) {
        kk.addEventListener("resize", this.zB), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : kk.addEventListener("beforeprint", this.onPrint), kk.addEventListener("scroll", this.onScroll), kk.document.addEventListener("selectionchange", this.onSelectionChange)
      }
      removeWindowListeners(kk) {
        kk.removeEventListener("scroll", this.onScroll), kk.removeEventListener("resize", this.zB), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : kk.removeEventListener("beforeprint", this.onPrint), kk.document.removeEventListener("selectionchange", this.onSelectionChange)
      }
      update(kk) {
        this.editContext && (this.editContext.update(kk), kk.startState.facet(hR) != kk.state.facet(hR) && (kk.view.contentDOM.editContext = kk.state.facet(hR) ? this.editContext.editContext : null))
      }
      destroy() {
        var kk, Rk, jk;
        this.stop(), null === (kk = this.intersection) || void 0 === kk || kk.disconnect(), null === (Rk = this.gapIntersection) || void 0 === Rk || Rk.disconnect(), null === (jk = this.resizeScroll) || void 0 === jk || jk.disconnect();
        for (let rk of this.scrollTargets) rk.removeEventListener("scroll", this.onScroll);
        this.removeWindowListeners(this.win), clearTimeout(this.parentCheck), clearTimeout(this.resizeTimeout), this.win.cancelAnimationFrame(this.delayedFlush), this.win.cancelAnimationFrame(this.flushingAndroidKey), this.editContext && (this.view.contentDOM.editContext = null, this.editContext.destroy())
      }
    }

    function qY(kk, Rk, jk) {
      for (; Rk;) {
        let rk = Ej.get(Rk);
        if (rk && rk.parent == kk) return rk;
        let Yk = Rk.parentNode;
        Rk = Yk != kk.dom ? Yk : jk > 0 ? Rk.nextSibling : Rk.previousSibling
      }
      return null
    }

    function nY(kk, Rk) {
      let jk = Rk.startContainer,
        rk = Rk.startOffset,
        Yk = Rk.endContainer,
        Qk = Rk.endOffset,
        wk = kk.docView.domAtPos(kk.state.selection.main.anchor, 1);
      return uk(wk.node, wk.offset, Yk, Qk) && ([jk, rk, Yk, Qk] = [Yk, Qk, jk, rk]), {
        anchorNode: jk,
        anchorOffset: rk,
        focusNode: Yk,
        focusOffset: Qk
      }
    }
    class KY {
      constructor(kk) {
        this.from = 0, this.to = 0, this.pendingContextChange = null, this.handlers = Object.create(null), this.composing = null, this.resetRange(kk.state);
        let Rk = this.editContext = new window.EditContext({
          text: kk.state.doc.sliceString(this.from, this.to),
          selectionStart: this.toContextPos(Math.max(this.from, Math.min(this.to, kk.state.selection.main.anchor))),
          selectionEnd: this.toContextPos(kk.state.selection.main.head)
        });
        this.handlers.textupdate = jk => {
          let Yk = kk.state.selection.main,
            {
              anchor: Qk,
              head: wk
            } = Yk,
            Tk = this.toEditorPos(jk.updateRangeStart),
            ck = this.toEditorPos(jk.updateRangeEnd);
          kk.inputState.composing >= 0 && !this.composing && (this.composing = {
            contextBase: jk.updateRangeStart,
            editorBase: Tk,
            drifted: !1
          });
          let yk = ck - Tk > jk.text.length;
          Tk == this.from && Qk < this.from ? Tk = Qk : ck == this.to && Qk > this.to && (ck = Qk);
          let Uk = Tr(kk.state.sliceDoc(Tk, ck), jk.text, (yk ? Yk.from : Yk.to) - Tk, yk ? "end" : null);
          if (!Uk) {
            let Rk = rk.n.single(this.toEditorPos(jk.selectionStart), this.toEditorPos(jk.selectionEnd));
            return void(cr(Rk, Yk) || kk.dispatch({
              selection: Rk,
              userEvent: "select"
            }))
          }
          let Ak = {
            from: Uk.from + Tk,
            to: Uk.toA + Tk,
            insert: rk.K.of(jk.text.slice(Uk.from, Uk.toB).split("\n"))
          };
          if ((qk.mac || qk.android) && Ak.from == wk - 1 && /^\. ?$/.test(jk.text) && "off" == kk.contentDOM.getAttribute("autocorrect") && (Ak = {
              from: Tk,
              to: ck,
              insert: rk.K.of([jk.text.replace(".", " ")])
            }), this.pendingContextChange = Ak, !kk.state.readOnly) {
            let Rk = this.to - this.from + (Ak.to - Ak.from + Ak.insert.length);
            wr(kk, Ak, rk.n.single(this.toEditorPos(jk.selectionStart, Rk), this.toEditorPos(jk.selectionEnd, Rk)))
          }
          this.pendingContextChange && (this.revertPending(kk.state), this.setSelection(kk.state)), Ak.from < Ak.to && !Ak.insert.length && kk.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(Rk.text.slice(Math.max(0, jk.updateRangeStart - 1), Math.min(Rk.text.length, jk.updateRangeStart + 1))) && this.handlers.compositionend(jk)
        }, this.handlers.characterboundsupdate = jk => {
          let rk = [],
            Yk = null;
          for (let Rk = this.toEditorPos(jk.rangeStart), Qk = this.toEditorPos(jk.rangeEnd); Rk < Qk; Rk++) {
            let jk = kk.coordsForChar(Rk);
            Yk = jk && new DOMRect(jk.left, jk.top, jk.right - jk.left, jk.bottom - jk.top) || Yk || new DOMRect, rk.push(Yk)
          }
          Rk.updateCharacterBounds(jk.rangeStart, rk)
        }, this.handlers.textformatupdate = Rk => {
          let jk = [];
          for (let kk of Rk.getTextFormats()) {
            let Rk = kk.underlineStyle,
              rk = kk.underlineThickness;
            if (!/none/i.test(Rk) && !/none/i.test(rk)) {
              let Yk = this.toEditorPos(kk.rangeStart),
                Qk = this.toEditorPos(kk.rangeEnd);
              if (Yk < Qk) {
                let kk = `text-decoration: underline ${/^[a-z]/.test(Rk)?Rk+" ":"Dashed"==Rk?"dashed ":"Squiggle"==Rk?"wavy ":""}${/thin/i.test(rk)?1:2}px`;
                jk.push(Zk.mark({
                  attributes: {
                    style: kk
                  }
                }).range(Yk, Qk))
              }
            }
          }
          kk.dispatch({
            effects: PR.of(Zk.set(jk))
          })
        }, this.handlers.compositionstart = () => {
          kk.inputState.composing < 0 && (kk.inputState.composing = 0, kk.inputState.compositionFirstChange = !0)
        }, this.handlers.compositionend = () => {
          if (kk.inputState.composing = -1, kk.inputState.compositionFirstChange = null, this.composing) {
            let {
              drifted: Rk
            } = this.composing;
            this.composing = null, Rk && this.reset(kk.state)
          }
        };
        for (let jk in this.handlers) Rk.addEventListener(jk, this.handlers[jk]);
        this.measureReq = {
          read: kk => {
            this.editContext.updateControlBounds(kk.contentDOM.getBoundingClientRect());
            let Rk = fk(kk.root);
            Rk && Rk.rangeCount && this.editContext.updateSelectionBounds(Rk.getRangeAt(0).getBoundingClientRect())
          }
        }
      }
      applyEdits(kk) {
        let Rk = 0,
          jk = !1,
          rk = this.pendingContextChange;
        return kk.changes.iterChanges(((Yk, Qk, wk, Tk, ck) => {
          if (jk) return;
          let yk = ck.length - (Qk - Yk);
          if (rk && Qk >= rk.to) {
            if (rk.from == Yk && rk.to == Qk && rk.insert.eq(ck)) return rk = this.pendingContextChange = null, Rk += yk, void(this.to += yk);
            rk = null, this.revertPending(kk.state)
          }
          if (Yk += Rk, (Qk += Rk) <= this.from) this.from += yk, this.to += yk;
          else if (Yk < this.to) {
            if (Yk < this.from || Qk > this.to || this.to - this.from + ck.length > 3e4) return void(jk = !0);
            this.editContext.updateText(this.toContextPos(Yk), this.toContextPos(Qk), ck.toString()), this.to += yk
          }
          Rk += yk
        })), rk && !jk && this.revertPending(kk.state), !jk
      }
      update(kk) {
        let Rk = this.pendingContextChange,
          jk = kk.startState.selection.main;
        this.composing && (this.composing.drifted || !kk.changes.touchesRange(jk.from, jk.to) && kk.transactions.some((kk => !kk.isUserEvent("input.type") && kk.changes.touchesRange(this.from, this.to)))) ? (this.composing.drifted = !0, this.composing.editorBase = kk.changes.mapPos(this.composing.editorBase)) : this.applyEdits(kk) && this.rangeIsValid(kk.state) ? (kk.docChanged || kk.selectionSet || Rk) && this.setSelection(kk.state) : (this.pendingContextChange = null, this.reset(kk.state)), (kk.geometryChanged || kk.docChanged || kk.selectionSet) && kk.view.requestMeasure(this.measureReq)
      }
      resetRange(kk) {
        let {
          head: Rk
        } = kk.selection.main;
        this.from = Math.max(0, Rk - 1e4), this.to = Math.min(kk.doc.length, Rk + 1e4)
      }
      reset(kk) {
        this.resetRange(kk), this.editContext.updateText(0, this.editContext.text.length, kk.doc.sliceString(this.from, this.to)), this.setSelection(kk)
      }
      revertPending(kk) {
        let Rk = this.pendingContextChange;
        this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(Rk.from), this.toContextPos(Rk.from + Rk.insert.length), kk.doc.sliceString(Rk.from, Rk.to))
      }
      setSelection(kk) {
        let {
          main: Rk
        } = kk.selection, jk = this.toContextPos(Math.max(this.from, Math.min(this.to, Rk.anchor))), rk = this.toContextPos(Rk.head);
        this.editContext.selectionStart == jk && this.editContext.selectionEnd == rk || this.editContext.updateSelection(jk, rk)
      }
      rangeIsValid(kk) {
        let {
          head: Rk
        } = kk.selection.main;
        return !(this.from > 0 && Rk - this.from < 500 || this.to < kk.doc.length && this.to - Rk < 500 || this.to - this.from > 3e4)
      }
      toEditorPos(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.to - this.from;
        kk = Math.min(kk, Rk);
        let jk = this.composing;
        return jk && jk.drifted ? jk.editorBase + (kk - jk.contextBase) : kk + this.from
      }
      toContextPos(kk) {
        let Rk = this.composing;
        return Rk && Rk.drifted ? Rk.contextBase + (kk - Rk.editorBase) : kk - this.from
      }
      destroy() {
        for (let kk in this.handlers) this.editContext.removeEventListener(kk, this.handlers[kk])
      }
    }
    class aY {
      get state() {
        return this.viewState.state
      }
      get viewport() {
        return this.viewState.viewport
      }
      get hjk() {
        return this.viewState.hjk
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
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var Rk;
        this.plugins = [], this.pluginMap = new Map, this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = !1, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.contentDOM = document.createElement("div"), this.scrollDOM = document.createElement("div"), this.scrollDOM.tabIndex = -1, this.scrollDOM.className = "cm-scroller", this.scrollDOM.appendChild(this.contentDOM), this.announceDOM = document.createElement("div"), this.announceDOM.className = "cm-announced", this.announceDOM.setAttribute("aria-live", "polite"), this.dom = document.createElement("div"), this.dom.appendChild(this.announceDOM), this.dom.appendChild(this.scrollDOM), kk.parent && kk.parent.appendChild(this.dom);
        let {
          dispatch: jk
        } = kk;
        this.dispatchTransactions = kk.dispatchTransactions || jk && (kk => kk.forEach((kk => jk(kk, this)))) || (kk => this.update(kk)), this.dispatch = this.dispatch.bind(this), this._root = kk.root || function(kk) {
          for (; kk;) {
            if (kk && (9 == kk.nodeType || 11 == kk.nodeType && kk.host)) return kk;
            kk = kk.assignedSlot || kk.parentNode
          }
          return null
        }(kk.parent) || document, this.viewState = new YY(this, kk.state || rk.p.create(kk)), kk.scrollTo && kk.scrollTo.is(uR) && (this.viewState.scrollTarget = kk.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(eR).map((kk => new OR(kk)));
        for (let rk of this.plugins) rk.update(this);
        this.observer = new SY(this), this.inputState = new yr(this), this.inputState.ensureHandlers(this.plugins), this.docView = new Jj(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), (null === (Rk = document.fonts) || void 0 === Rk ? void 0 : Rk.ready) && document.fonts.ready.then((() => {
          this.viewState.mustMeasureContent = "refresh", this.requestMeasure()
        }))
      }
      dispatch() {
        for (var kk = arguments.length, Rk = new Array(kk), jk = 0; jk < kk; jk++) Rk[jk] = arguments[jk];
        let Yk = 1 == Rk.length && Rk[0] instanceof rk.N ? Rk : 1 == Rk.length && Array.isArray(Rk[0]) ? Rk[0] : [this.state.update(...Rk)];
        this.dispatchTransactions(Yk, this)
      }
      update(kk) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.update are not allowed while an update is in progress");
        let Rk, jk = !1,
          Yk = !1,
          Qk = this.state;
        for (let rk of kk) {
          if (rk.startState != Qk) throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");
          Qk = rk.state
        }
        if (this.destroyed) return void(this.viewState.state = Qk);
        let wk = this.hasFocus,
          Tk = 0,
          ck = null;
        kk.some((kk => kk.annotation(Hr))) ? (this.inputState.notifiedFocused = wk, Tk = 1) : wk != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = wk, ck = Zr(Qk, wk), ck || (Tk = 1));
        let yk = this.observer.delayedAndroidKey,
          Uk = null;
        if (yk ? (this.observer.clearDelayedAndroidKey(), Uk = this.observer.readChange(), (Uk && !this.state.doc.eq(Qk.doc) || !this.state.selection.eq(Qk.selection)) && (Uk = null)) : this.observer.clear(), Qk.facet(rk.p.phrases) != this.state.facet(rk.p.phrases)) return this.setState(Qk);
        Rk = Aj.create(this, Qk, kk), Rk.flags |= Tk;
        let Ak = this.viewState.scrollTarget;
        try {
          this.updateState = 2;
          for (let Rk of kk) {
            if (Ak && (Ak = Ak.map(Rk.changes)), Rk.scrollIntoView) {
              let {
                main: kk
              } = Rk.state.selection, {
                x: jk,
                y: Yk
              } = this.state.facet(aY.cursorScrollMargin);
              Ak = new sR(kk.empty ? kk : rk.n.cursor(kk.head, kk.head > kk.anchor ? -1 : 1), "nearest", "nearest", Yk, jk)
            }
            for (let kk of Rk.effects) kk.is(uR) && (Ak = kk.value.clip(this.state))
          }
          this.viewState.update(Rk, Ak), this.bidiCache = FY.update(this.bidiCache, Rk.changes), Rk.empty || (this.updatePlugins(Rk), this.inputState.update(Rk)), jk = this.docView.update(Rk), this.state.facet(yj) != this.styleModules && this.mountStyles(), Yk = this.updateAttrs(), this.showAnnouncements(kk), this.docView.updateSelection(jk, kk.some((kk => kk.isUserEvent("select.pointer"))))
        } finally {
          this.updateState = 0
        }
        if (Rk.startState.facet(CY) != Rk.state.facet(CY) && (this.viewState.mustMeasureContent = !0), (jk || Yk || Ak || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(), jk && this.docViewUpdate(), !Rk.empty)
          for (let rk of this.state.facet(XR)) try {
            rk(Rk)
          } catch (Ck) {
            mR(this.state, Ck, "update listener")
          }(ck || Uk) && Promise.resolve().then((() => {
            ck && this.state == ck.startState && this.dispatch(ck), Uk && !Qr(this, Uk) && yk.force && QR(this.contentDOM, yk.key, yk.keyCode)
          }))
      }
      setState(kk) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");
        if (this.destroyed) return void(this.viewState.state = kk);
        this.updateState = 2;
        let Rk = this.hasFocus;
        try {
          for (let kk of this.plugins) kk.destroy(this);
          this.viewState = new YY(this, kk), this.plugins = kk.facet(eR).map((kk => new OR(kk))), this.pluginMap.clear();
          for (let kk of this.plugins) kk.update(this);
          this.docView.destroy(), this.docView = new Jj(this), this.inputState.ensureHandlers(this.plugins), this.mountStyles(), this.updateAttrs(), this.bidiCache = []
        } finally {
          this.updateState = 0
        }
        Rk && this.focus(), this.requestMeasure()
      }
      updatePlugins(kk) {
        let Rk = kk.startState.facet(eR),
          jk = kk.state.facet(eR);
        if (Rk != jk) {
          let rk = [];
          for (let Yk of jk) {
            let jk = Rk.indexOf(Yk);
            if (jk < 0) rk.push(new OR(Yk));
            else {
              let Rk = this.plugins[jk];
              Rk.mustUpdate = kk, rk.push(Rk)
            }
          }
          for (let Rk of this.plugins) Rk.mustUpdate != kk && Rk.destroy(this);
          this.plugins = rk, this.pluginMap.clear()
        } else
          for (let rk of this.plugins) rk.mustUpdate = kk;
        for (let rk = 0; rk < this.plugins.length; rk++) this.plugins[rk].update(this);
        Rk != jk && this.inputState.ensureHandlers(this.plugins)
      }
      docViewUpdate() {
        for (let Rk of this.plugins) {
          let jk = Rk.value;
          if (jk && jk.docViewUpdate) try {
            jk.docViewUpdate(this)
          } catch (kk) {
            mR(this.state, kk, "doc view update listener")
          }
        }
      }
      measure() {
        let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.destroyed) return;
        if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) return this.measureScheduled = -1, void this.requestMeasure();
        this.measureScheduled = 0, kk && this.observer.forceFlush();
        let Rk = null,
          jk = this.viewState.scrollParent,
          rk = this.viewState.getScrollOffset(),
          {
            scrollAnchorPos: Yk,
            scrollAnchorHeight: Qk
          } = this.viewState;
        Math.abs(rk - this.viewState.scrollOffset) > 1 && (Qk = -1), this.viewState.scrollAnchorHeight = -1;
        try {
          for (let kk = 0;; kk++) {
            if (Qk < 0)
              if (wR(jk || this.win)) Yk = -1, Qk = this.viewState.heightMap.height;
              else {
                let kk = this.viewState.scrollAnchorAt(rk);
                Yk = kk.from, Qk = kk.top
              } this.updateState = 1;
            let Tk = this.viewState.measure();
            if (!Tk && !this.measureRequests.length && null == this.viewState.scrollTarget) break;
            if (kk > 5) {
              console.warn(this.measureRequests.length ? "Measure loop restarted more than 5 times" : "Viewport failed to stabilize");
              break
            }
            let ck = [];
            4 & Tk || ([this.measureRequests, ck] = [ck, this.measureRequests]);
            let yk = ck.map((kk => {
                try {
                  return kk.read(this)
                } catch (Rk) {
                  return mR(this.state, Rk), zY
                }
              })),
              Uk = Aj.create(this, this.state, []),
              Ak = !1;
            Uk.flags |= Tk, Rk ? Rk.flags |= Tk : Rk = Uk, this.updateState = 2, Uk.empty || (this.updatePlugins(Uk), this.inputState.update(Uk), this.updateAttrs(), Ak = this.docView.update(Uk), Ak && this.docViewUpdate());
            for (let kk = 0; kk < ck.length; kk++)
              if (yk[kk] != zY) try {
                let Rk = ck[kk];
                Rk.write && Rk.write(yk[kk], this)
              } catch (wk) {
                mR(this.state, wk)
              }
            if (Ak && this.docView.updateSelection(!0), !Uk.viewportChanged && 0 == this.measureRequests.length) {
              if (this.viewState.editorHeight) {
                if (this.viewState.scrollTarget) {
                  this.docView.scrollIntoView(this.viewState.scrollTarget), this.viewState.scrollTarget = null, Qk = -1;
                  continue
                } {
                  let kk = ((Yk < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(Yk).top) - Qk) / this.scaleY;
                  if ((kk > 1 || kk < -1) && (jk == this.scrollDOM || this.hasFocus || Math.max(this.inputState.lastWheelEvent, this.inputState.lastTouchTime) > Date.now() - 100)) {
                    rk += kk, jk ? jk.scrollTop += kk : this.win.scrollBy(0, kk), Qk = -1;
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
        if (Rk && !Rk.empty)
          for (let Tk of this.state.facet(XR)) Tk(Rk)
      }
      get themeClasses() {
        return GY + " " + (this.state.facet(EY) ? DY : LY) + " " + this.state.facet(CY)
      }
      updateAttrs() {
        let kk = HY(this, MR, {
            class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses
          }),
          Rk = {
            spellcheck: "false",
            autocorrect: "off",
            autocapitalize: "off",
            writingsuggestions: "false",
            translate: "no",
            contenteditable: this.state.facet(hR) ? "true" : "false",
            class: "cm-content",
            style: `${qk.tabSize}: ${this.state.tabSize}`,
            role: "textbox",
            "aria-multiline": "true"
          };
        this.state.readOnly && (Rk["aria-readonly"] = "true"), HY(this, kj, Rk);
        let jk = this.observer.ignore((() => {
          let jk = pk(this.contentDOM, this.contentAttrs, Rk),
            rk = pk(this.dom, this.editorAttrs, kk);
          return jk || rk
        }));
        return this.editorAttrs = kk, this.contentAttrs = Rk, jk
      }
      showAnnouncements(kk) {
        let Rk = !0;
        for (let jk of kk)
          for (let kk of jk.effects)
            if (kk.is(aY.announce)) {
              Rk && (this.announceDOM.textContent = ""), Rk = !1, this.announceDOM.appendChild(document.createElement("div")).textContent = kk.value
            }
      }
      mountStyles() {
        this.styleModules = this.state.facet(yj);
        let kk = this.state.facet(aY.cspNonce);
        Yk.d.mount(this.root, this.styleModules.concat(IY).reverse(), kk ? {
          nonce: kk
        } : void 0)
      }
      readMeasured() {
        if (2 == this.updateState) throw new Error("Reading the editor layout isn't allowed during an update");
        0 == this.updateState && this.measureScheduled > -1 && this.measure(!1)
      }
      requestMeasure(kk) {
        if (this.measureScheduled < 0 && (this.measureScheduled = this.win.requestAnimationFrame((() => this.measure()))), kk) {
          if (this.measureRequests.indexOf(kk) > -1) return;
          if (null != kk.key)
            for (let Rk = 0; Rk < this.measureRequests.length; Rk++)
              if (this.measureRequests[Rk].key === kk.key) return void(this.measureRequests[Rk] = kk);
          this.measureRequests.push(kk)
        }
      }
      plugin(kk) {
        let Rk = this.pluginMap.get(kk);
        return (void 0 === Rk || Rk && Rk.plugin != kk) && this.pluginMap.set(kk, Rk = this.plugins.find((Rk => Rk.plugin == kk)) || null), Rk && Rk.update(this).value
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
      elementAtHeight(kk) {
        return this.readMeasured(), this.viewState.elementAtHeight(kk)
      }
      lineBlockAtHeight(kk) {
        return this.readMeasured(), this.viewState.lineBlockAtHeight(kk)
      }
      get viewportLineBlocks() {
        return this.viewState.viewportLines
      }
      lineBlockAt(kk) {
        return this.viewState.lineBlockAt(kk)
      }
      get contentHeight() {
        return this.viewState.contentHeight
      }
      moveByChar(kk, Rk, jk) {
        return hj(this, kk, uj(this, kk, Rk, jk))
      }
      moveByGroup(kk, Rk) {
        return hj(this, kk, uj(this, kk, Rk, (Rk => function(kk, Rk, jk) {
          let Yk = kk.state.charCategorizer(Rk),
            Qk = Yk(jk);
          return kk => {
            let Rk = Yk(kk);
            return Qk == rk.j.Space && (Qk = Rk), Qk == Rk
          }
        }(this, kk.head, Rk))))
      }
      visualLineSide(kk, Rk) {
        let jk = this.bidiSpans(kk),
          Yk = this.textDirectionAt(kk.from),
          Qk = jk[Rk ? jk.length - 1 : 0];
        return rk.n.cursor(Qk.side(Rk, Yk) + kk.from, Qk.forward(!Rk, Yk) ? 1 : -1)
      }
      moveToLineBoundary(kk, Rk) {
        return function(kk, Rk, jk, Yk) {
          let Qk = sj(kk, Rk.head, Rk.assoc || -1),
            wk = Yk && Qk.type == Hk.Text && (kk.lineWrapping || Qk.widgetLineBreaks) ? kk.coordsAtPos(Rk.assoc < 0 && Rk.head > Qk.from ? Rk.head - 1 : Rk.head) : null;
          if (wk) {
            let Rk = kk.dom.getBoundingClientRect(),
              Yk = kk.textDirectionAt(Qk.from),
              Tk = kk.posAtCoords({
                x: jk == (Yk == UR.LTR) ? Rk.right - 1 : Rk.left + 1,
                y: (wk.top + wk.bottom) / 2
              });
            if (null != Tk) return rk.n.cursor(Tk, jk ? -1 : 1)
          }
          return rk.n.cursor(jk ? Qk.to : Qk.from, jk ? -1 : 1)
        }(this, kk, Rk, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2])
      }
      moveVertically(kk, Rk, jk) {
        return hj(this, kk, function(kk, Rk, jk, Yk) {
          let Qk = Rk.head,
            wk = jk ? 1 : -1;
          if (Qk == (jk ? kk.state.doc.length : 0)) return rk.n.cursor(Qk, Rk.assoc);
          let Tk, ck = Rk.goalColumn,
            yk = kk.contentDOM.getBoundingClientRect(),
            Uk = kk.coordsAtPos(Qk, Rk.assoc || ((Rk.empty ? jk : Rk.head == Rk.from) ? 1 : -1)),
            Ak = kk.documentTop;
          if (Uk) null == ck && (ck = Uk.left - yk.left), Tk = wk < 0 ? Uk.top : Uk.bottom;
          else {
            let Rk = kk.viewState.lineBlockAt(Qk);
            null == ck && (ck = Math.min(yk.right - yk.left, kk.defaultCharacterWidth * (Qk - Rk.from))), Tk = (wk < 0 ? Rk.top : Rk.bottom) + Ak
          }
          let Ck = yk.left + ck,
            Ek = kk.viewState.heightOracle.textHeight >> 1,
            Gk = null !== Yk && void 0 !== Yk ? Yk : Ek;
          for (let Lk = 0;; Lk += Ek) {
            let Rk = Tk + (Gk + Lk) * wk,
              Yk = ej(kk, {
                x: Ck,
                y: Rk
              }, !1, wk);
            if (jk ? Rk > yk.bottom : Rk < yk.top) return rk.n.cursor(Yk.pos, Yk.assoc);
            let Qk = kk.coordsAtPos(Yk.pos, Yk.assoc),
              Uk = Qk ? (Qk.top + Qk.bottom) / 2 : 0;
            if (!Qk || (jk ? Uk > Tk : Uk < Tk)) return rk.n.cursor(Yk.pos, Yk.assoc, void 0, ck)
          }
        }(this, kk, Rk, jk))
      }
      domAtPos(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return this.docView.domAtPos(kk, Rk)
      }
      posAtDOM(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.docView.posFromDOM(kk, Rk)
      }
      posAtCoords(kk) {
        let Rk = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this.readMeasured();
        let jk = ej(this, kk, Rk);
        return jk && jk.pos
      }
      posAndSideAtCoords(kk) {
        let Rk = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return this.readMeasured(), ej(this, kk, Rk)
      }
      coordsAtPos(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.readMeasured();
        let jk = this.docView.coordsAt(kk, Rk);
        if (!jk || jk.left == jk.right) return jk;
        let rk = this.state.doc.lineAt(kk),
          Yk = this.bidiSpans(rk);
        return ek(jk, Yk[dR.find(Yk, kk - rk.from, -1, Rk)].dir == UR.LTR == Rk > 0)
      }
      coordsForChar(kk) {
        return this.readMeasured(), this.docView.coordsForChar(kk)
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
      textDirectionAt(kk) {
        return !this.state.facet(fR) || kk < this.viewport.from || kk > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(kk))
      }
      get lineWrapping() {
        return this.viewState.heightOracle.lineWrapping
      }
      bidiSpans(kk) {
        if (kk.length > pY) return aR(kk.length);
        let Rk, jk = this.textDirectionAt(kk.from);
        for (let Yk of this.bidiCache)
          if (Yk.from == kk.from && Yk.dir == jk && (Yk.fresh || lR(Yk.isolates, Rk = wj(this, kk)))) return Yk.order;
        Rk || (Rk = wj(this, kk));
        let rk = KR(kk.text, jk, Rk);
        return this.bidiCache.push(new FY(kk.from, kk.to, jk, Rk, !0, rk)), rk
      }
      get hasFocus() {
        var kk;
        return (this.dom.ownerDocument.hasFocus() || qk.safari && (null === (kk = this.inputState) || void 0 === kk ? void 0 : kk.lastContextMenu) > Date.now() - 3e4) && this.root.activeElement == this.contentDOM
      }
      focus() {
        this.observer.ignore((() => {
          rR(this.contentDOM), this.docView.updateSelection()
        }))
      }
      setRoot(kk) {
        this._root != kk && (this._root = kk, this.observer.setWindow((9 == kk.nodeType ? kk : kk.ownerDocument).defaultView || window), this.mountStyles())
      }
      destroy() {
        this.root.activeElement == this.contentDOM && this.contentDOM.blur();
        for (let kk of this.plugins) kk.destroy(this);
        this.plugins = [], this.inputState.destroy(), this.docView.destroy(), this.dom.remove(), this.observer.destroy(), this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.destroyed = !0
      }
      static scrollIntoView(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var jk, Yk, Qk, wk;
        return uR.of(new sR("number" == typeof kk ? rk.n.cursor(kk) : kk, null !== (jk = Rk.y) && void 0 !== jk ? jk : "nearest", null !== (Yk = Rk.x) && void 0 !== Yk ? Yk : "nearest", null !== (Qk = Rk.yMargin) && void 0 !== Qk ? Qk : 5, null !== (wk = Rk.xMargin) && void 0 !== wk ? wk : 5))
      }
      scrollSnapshot() {
        let {
          scrollTop: kk,
          scrollLeft: Rk
        } = this.scrollDOM, jk = this.viewState.scrollAnchorAt(kk);
        return uR.of(new sR(rk.n.cursor(jk.from), "start", "start", jk.top - kk, Rk, !0))
      }
      setTabFocusMode(kk) {
        null == kk ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : "boolean" == typeof kk ? this.inputState.tabFocusMode = kk ? 0 : -1 : 0 != this.inputState.tabFocusMode && (this.inputState.tabFocusMode = Date.now() + kk)
      }
      static domEventHandlers(kk) {
        return WR.define((() => ({})), {
          eventHandlers: kk
        })
      }
      static domEventObservers(kk) {
        return WR.define((() => ({})), {
          eventObservers: kk
        })
      }
      static theme(kk, Rk) {
        let jk = Yk.d.newName(),
          rk = [CY.of(jk), yj.of(BY(`.${jk}`, kk))];
        return Rk && Rk.dark && rk.push(EY.of(!0)), rk
      }
      static baseTheme(kk) {
        return rk.v.lowest(yj.of(BY("." + GY, kk, bY)))
      }
      static findFromDOM(kk) {
        var Rk;
        let jk = kk.querySelector(".cm-content"),
          rk = jk && Ej.get(jk) || Ej.get(kk);
        return (null === (Rk = null === rk || void 0 === rk ? void 0 : rk.root) || void 0 === Rk ? void 0 : Rk.view) || null
      }
    }
    aY.styleModule = yj, aY.inputHandler = xR, aY.clipboardInputFilter = NR, aY.clipboardOutputFilter = vR, aY.scrollHandler = VR, aY.focusChangeEffect = JR, aY.perLineTextDirection = fR, aY.exceptionSink = tR, aY.updateListener = XR, aY.editable = hR, aY.mouseSelectionStyle = oR, aY.dragMovesSelection = ZR, aY.clickAddsSelectionRange = HR, aY.VR = Rj, aY.blockWrappers = jj, aY.outerDecorations = rj, aY.atomicRanges = Yj, aY.bidiIsolatedRanges = Qj, aY.cursorScrollMargin = rk.s.define({
      combine: kk => {
        let Rk = 5,
          jk = 5;
        for (let rk of kk) "number" == typeof rk ? Rk = jk = rk : ({
          x: Rk,
          y: jk
        } = rk);
        return {
          x: Rk,
          y: jk
        }
      }
    }), aY.scrollMargins = Tj, aY.darkTheme = EY, aY.cspNonce = rk.s.define({
      combine: kk => kk.length ? kk[0] : ""
    }), aY.contentAttributes = kj, aY.editorAttributes = MR, aY.lineWrapping = aY.contentAttributes.of({
      class: "cm-lineWrapping"
    }), aY.announce = rk.F.define();
    const pY = 4096,
      zY = {};
    class FY {
      constructor(kk, Rk, jk, rk, Yk, Qk) {
        this.from = kk, this.to = Rk, this.dir = jk, this.isolates = rk, this.fresh = Yk, this.order = Qk
      }
      static update(kk, Rk) {
        if (Rk.empty && !kk.some((kk => kk.fresh))) return kk;
        let jk = [],
          rk = kk.length ? kk[kk.length - 1].dir : UR.LTR;
        for (let Yk = Math.max(0, kk.length - 10); Yk < kk.length; Yk++) {
          let Qk = kk[Yk];
          Qk.dir != rk || Rk.touchesRange(Qk.from, Qk.to) || jk.push(new FY(Rk.mapPos(Qk.from, 1), Rk.mapPos(Qk.to, -1), Qk.dir, Qk.isolates, !1, Qk.order))
        }
        return jk
      }
    }

    function HY(kk, Rk, jk) {
      for (let rk = kk.state.facet(Rk), Yk = rk.length - 1; Yk >= 0; Yk--) {
        let Rk = rk[Yk],
          Qk = "function" == typeof Rk ? Rk(kk) : Rk;
        Qk && nk(Qk, jk)
      }
      return jk
    }
    const ZY = qk.mac ? "mac" : qk.windows ? "win" : qk.linux ? "linux" : "key";

    function oY(kk, Rk, jk) {
      return Rk.altKey && (kk = "Alt-" + kk), Rk.ctrlKey && (kk = "Ctrl-" + kk), Rk.metaKey && (kk = "Meta-" + kk), !1 !== jk && Rk.shiftKey && (kk = "Shift-" + kk), kk
    }
    const tY = rk.v.default(aY.domEventHandlers({
        keydown: (kk, Rk) => VY(JY(Rk.state), kk, Rk, "editor")
      })),
      XY = rk.s.define({
        enables: tY
      }),
      xY = new WeakMap;

    function JY(kk) {
      let Rk = kk.facet(XY),
        jk = xY.get(Rk);
      return jk || xY.set(Rk, jk = function(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ZY,
          jk = Object.create(null),
          rk = Object.create(null),
          Yk = (kk, Rk) => {
            let jk = rk[kk];
            if (null == jk) rk[kk] = Rk;
            else if (jk != Rk) throw new Error("Key binding " + kk + " is used both as a regular binding and as a multi-stroke prefix")
          },
          Qk = (kk, rk, Qk, wk, Tk) => {
            var ck, yk;
            let Uk = jk[kk] || (jk[kk] = Object.create(null)),
              Ak = rk.split(/ (?!$)/).map((kk => function(kk, Rk) {
                const jk = kk.split(/-(?!$)/);
                let rk, Yk, Qk, wk, Tk = jk[jk.length - 1];
                "Space" == Tk && (Tk = " ");
                for (let ck = 0; ck < jk.length - 1; ++ck) {
                  const kk = jk[ck];
                  if (/^(cmd|meta|m)$/i.test(kk)) wk = !0;
                  else if (/^a(lt)?$/i.test(kk)) rk = !0;
                  else if (/^(c|ctrl|control)$/i.test(kk)) Yk = !0;
                  else if (/^s(hift)?$/i.test(kk)) Qk = !0;
                  else {
                    if (!/^mod$/i.test(kk)) throw new Error("Unrecognized modifier name: " + kk);
                    "mac" == Rk ? wk = !0 : Yk = !0
                  }
                }
                return rk && (Tk = "Alt-" + Tk), Yk && (Tk = "Ctrl-" + Tk), wk && (Tk = "Meta-" + Tk), Qk && (Tk = "Shift-" + Tk), Tk
              }(kk, Rk)));
            for (let Rk = 1; Rk < Ak.length; Rk++) {
              let jk = Ak.slice(0, Rk).join(" ");
              Yk(jk, !0), Uk[jk] || (Uk[jk] = {
                preventDefault: !0,
                stopPropagation: !1,
                run: [Rk => {
                  let rk = vY = {
                    view: Rk,
                    prefix: jk,
                    scope: kk
                  };
                  return setTimeout((() => {
                    vY == rk && (vY = null)
                  }), fY), !0
                }]
              })
            }
            let Ck = Ak.join(" ");
            Yk(Ck, !1);
            let Ek = Uk[Ck] || (Uk[Ck] = {
              preventDefault: !1,
              stopPropagation: !1,
              run: (null === (yk = null === (ck = Uk._any) || void 0 === ck ? void 0 : ck.run) || void 0 === yk ? void 0 : yk.slice()) || []
            });
            Qk && Ek.run.push(Qk), wk && (Ek.preventDefault = !0), Tk && (Ek.stopPropagation = !0)
          };
        for (let wk of kk) {
          let kk = wk.scope ? wk.scope.split(" ") : ["editor"];
          if (wk.any)
            for (let Rk of kk) {
              let kk = jk[Rk] || (jk[Rk] = Object.create(null));
              kk._any || (kk._any = {
                preventDefault: !1,
                stopPropagation: !1,
                run: []
              });
              let {
                any: rk
              } = wk;
              for (let Rk in kk) kk[Rk].run.push((kk => rk(kk, iY)))
            }
          let rk = wk[Rk] || wk.key;
          if (rk)
            for (let Rk of kk) Qk(Rk, rk, wk.run, wk.preventDefault, wk.stopPropagation), wk.shift && Qk(Rk, "Shift-" + rk, wk.shift, wk.preventDefault, wk.stopPropagation)
        }
        return jk
      }(Rk.reduce(((kk, Rk) => kk.concat(Rk)), []))), jk
    }

    function NY(kk, Rk, jk) {
      return VY(JY(kk.state), Rk, kk, jk)
    }
    let vY = null;
    const fY = 4e3;
    let iY = null;

    function VY(kk, Rk, jk, Yk) {
      iY = Rk;
      let yk = function(kk) {
          var Rk = !(Tk && kk.metaKey && kk.shiftKey && !kk.ctrlKey && !kk.altKey || ck && kk.shiftKey && kk.key && 1 == kk.key.length || "Unidentified" == kk.key) && kk.key || (kk.shiftKey ? wk : Qk)[kk.keyCode] || kk.key || "Unidentified";
          return "Esc" == Rk && (Rk = "Escape"), "Del" == Rk && (Rk = "Delete"), "Left" == Rk && (Rk = "ArrowLeft"), "Up" == Rk && (Rk = "ArrowUp"), "Right" == Rk && (Rk = "ArrowRight"), "Down" == Rk && (Rk = "ArrowDown"), Rk
        }(Rk),
        Uk = (0, rk.O)(yk, 0),
        Ak = (0, rk.R)(Uk) == yk.length && " " != yk,
        Ck = "",
        Ek = !1,
        Gk = !1,
        Lk = !1;
      vY && vY.view == jk && vY.scope == Yk && (Ck = vY.prefix + " ", Gr.indexOf(Rk.keyCode) < 0 && (Gk = !0, vY = null));
      let Dk, bk, Bk = new Set,
        Ik = kk => {
          if (kk) {
            for (let Rk of kk.run)
              if (!Bk.has(Rk) && (Bk.add(Rk), Rk(jk))) return kk.stopPropagation && (Lk = !0), !0;
            kk.preventDefault && (kk.stopPropagation && (Lk = !0), Gk = !0)
          }
          return !1
        },
        dk = kk[Yk];
      return dk && (Ik(dk[Ck + oY(yk, Rk, !Ak)]) ? Ek = !0 : !Ak || !(Rk.altKey || Rk.metaKey || Rk.ctrlKey) || qk.windows && Rk.ctrlKey && Rk.altKey || qk.mac && Rk.altKey && !Rk.ctrlKey && !Rk.metaKey || !(Dk = Qk[Rk.keyCode]) || Dk == yk ? Ak && Rk.shiftKey && Ik(dk[Ck + oY(yk, Rk, !0)]) && (Ek = !0) : (Ik(dk[Ck + oY(Dk, Rk, !0)]) || Rk.shiftKey && (bk = wk[Rk.keyCode]) != yk && bk != Dk && Ik(dk[Ck + oY(bk, Rk, !1)])) && (Ek = !0), !Ek && Ik(dk._any) && (Ek = !0)), Gk && (Ek = !0), Ek && Lk && Rk.stopPropagation(), iY = null, Ek
    }
    class sY {
      constructor(kk, Rk, jk, rk, Yk) {
        this.className = kk, this.left = Rk, this.top = jk, this.width = rk, this.height = Yk
      }
      draw() {
        let kk = document.createElement("div");
        return kk.className = this.className, this.adjust(kk), kk
      }
      update(kk, Rk) {
        return Rk.className == this.className && (this.adjust(kk), !0)
      }
      adjust(kk) {
        kk.style.left = this.left + "px", kk.style.top = this.top + "px", null != this.width && (kk.style.width = this.width + "px"), kk.style.height = this.height + "px"
      }
      eq(kk) {
        return this.left == kk.left && this.top == kk.top && this.width == kk.width && this.height == kk.height && this.className == kk.className
      }
      static forRange(kk, Rk, jk) {
        if (jk.empty) {
          let rk = kk.coordsAtPos(jk.head, jk.assoc || 1);
          if (!rk) return [];
          let Yk = uY(kk);
          return [new sY(Rk, rk.left - Yk.left, rk.top - Yk.top, null, rk.bottom - rk.top)]
        }
        return function(kk, Rk, jk) {
          if (jk.to <= kk.viewport.from || jk.from >= kk.viewport.to) return [];
          let rk = Math.max(jk.from, kk.viewport.from),
            Yk = Math.min(jk.to, kk.viewport.to),
            Qk = kk.textDirection == UR.LTR,
            wk = kk.contentDOM,
            Tk = wk.getBoundingClientRect(),
            ck = uY(kk),
            yk = wk.querySelector(".cm-line"),
            Uk = yk && window.getComputedStyle(yk),
            Ak = Tk.left + (Uk ? parseInt(Uk.paddingLeft) + Math.min(0, parseInt(Uk.textIndent)) : 0),
            Ck = Tk.right - (Uk ? parseInt(Uk.paddingRight) : 0),
            Ek = sj(kk, rk, 1),
            Gk = sj(kk, Yk, -1),
            Lk = Ek.type == Hk.Text ? Ek : null,
            Dk = Gk.type == Hk.Text ? Gk : null;
          Lk && (kk.lineWrapping || Ek.widgetLineBreaks) && (Lk = PY(kk, rk, 1, Lk));
          Dk && (kk.lineWrapping || Gk.widgetLineBreaks) && (Dk = PY(kk, Yk, -1, Dk));
          if (Lk && Dk && Lk.from == Dk.from && Lk.to == Dk.to) return Bk(Ik(jk.from, jk.to, Lk));
          {
            let Rk = Lk ? Ik(jk.from, null, Lk) : dk(Ek, !1),
              rk = Dk ? Ik(null, jk.to, Dk) : dk(Gk, !0),
              Yk = [];
            return (Lk || Ek).to < (Dk || Gk).from - (Lk && Dk ? 1 : 0) || Ek.widgetLineBreaks > 1 && Rk.bottom + kk.defaultLineHeight / 2 < rk.top ? Yk.push(bk(Ak, Rk.bottom, Ck, rk.top)) : Rk.bottom < rk.top && kk.elementAtHeight((Rk.bottom + rk.top) / 2).type == Hk.Text && (Rk.bottom = rk.top = (Rk.bottom + rk.top) / 2), Bk(Rk).concat(Yk).concat(Bk(rk))
          }

          function bk(kk, jk, rk, Yk) {
            return new sY(Rk, kk - ck.left, jk - ck.top, Math.max(0, rk - kk), Yk - jk)
          }

          function Bk(kk) {
            let {
              top: Rk,
              bottom: jk,
              horizontal: rk
            } = kk, Yk = [];
            for (let Qk = 0; Qk < rk.length; Qk += 2) Yk.push(bk(rk[Qk], Rk, rk[Qk + 1], jk));
            return Yk
          }

          function Ik(Rk, jk, rk) {
            let Yk = 1e9,
              wk = -1e9,
              Tk = [];

            function ck(Rk, jk, ck, yk, Uk) {
              let Ek = kk.coordsAtPos(Rk, Rk == rk.to ? -2 : 2),
                Gk = kk.coordsAtPos(ck, ck == rk.from ? 2 : -2);
              Ek && Gk && (Yk = Math.min(Ek.top, Gk.top, Yk), wk = Math.max(Ek.bottom, Gk.bottom, wk), Uk == UR.LTR ? Tk.push(Qk && jk ? Ak : Ek.left, Qk && yk ? Ck : Gk.right) : Tk.push(!Qk && yk ? Ak : Gk.left, !Qk && jk ? Ck : Ek.right))
            }
            let yk = null !== Rk && void 0 !== Rk ? Rk : rk.from,
              Uk = null !== jk && void 0 !== jk ? jk : rk.to;
            for (let Qk of kk.hjk)
              if (Qk.to > yk && Qk.from < Uk)
                for (let rk = Math.max(Qk.from, yk), Yk = Math.min(Qk.to, Uk);;) {
                  let Qk = kk.state.doc.lineAt(rk);
                  for (let wk of kk.bidiSpans(Qk)) {
                    let kk = wk.from + Qk.from,
                      Tk = wk.to + Qk.from;
                    if (kk >= Yk) break;
                    Tk > rk && ck(Math.max(kk, rk), null == Rk && kk <= yk, Math.min(Tk, Yk), null == jk && Tk >= Uk, wk.dir)
                  }
                  if (rk = Qk.to + 1, rk >= Yk) break
                }
            return 0 == Tk.length && ck(yk, null == Rk, Uk, null == jk, kk.textDirection), {
              top: Yk,
              bottom: wk,
              horizontal: Tk
            }
          }

          function dk(kk, Rk) {
            let jk = Tk.top + (Rk ? kk.top : kk.bottom);
            return {
              top: jk,
              bottom: jk,
              horizontal: []
            }
          }
        }(kk, Rk, jk)
      }
    }

    function uY(kk) {
      let Rk = kk.scrollDOM.getBoundingClientRect();
      return {
        left: (kk.textDirection == UR.LTR ? Rk.left : Rk.right - kk.scrollDOM.clientWidth * kk.scaleX) - kk.scrollDOM.scrollLeft * kk.scaleX,
        top: Rk.top - kk.scrollDOM.scrollTop * kk.scaleY
      }
    }

    function PY(kk, Rk, jk, rk) {
      let Yk = kk.coordsAtPos(Rk, 2 * jk);
      if (!Yk) return rk;
      let Qk = kk.dom.getBoundingClientRect(),
        wk = (Yk.top + Yk.bottom) / 2,
        Tk = kk.posAtCoords({
          x: Qk.left + 1,
          y: wk
        }),
        ck = kk.posAtCoords({
          x: Qk.right - 1,
          y: wk
        });
      return null == Tk || null == ck ? rk : {
        from: Math.max(rk.from, Math.min(Tk, ck)),
        to: Math.min(rk.to, Math.max(Tk, ck))
      }
    }
    class mY {
      constructor(kk, Rk) {
        this.view = kk, this.layer = Rk, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = {
          read: this.measure.bind(this),
          write: this.draw.bind(this)
        }, this.dom = kk.scrollDOM.appendChild(document.createElement("div")), this.dom.classList.add("cm-layer"), Rk.above && this.dom.classList.add("cm-layer-above"), Rk.class && this.dom.classList.add(Rk.class), this.scale(), this.dom.setAttribute("aria-hidden", "true"), this.setOrder(kk.state), kk.requestMeasure(this.measureReq), Rk.mount && Rk.mount(this.dom, kk)
      }
      update(kk) {
        kk.startState.facet(hY) != kk.state.facet(hY) && this.setOrder(kk.state), (this.layer.update(kk, this.dom) || kk.geometryChanged) && (this.scale(), kk.view.requestMeasure(this.measureReq))
      }
      docViewUpdate(kk) {
        !1 !== this.layer.updateOnDocViewUpdate && kk.requestMeasure(this.measureReq)
      }
      setOrder(kk) {
        let Rk = 0,
          jk = kk.facet(hY);
        for (; Rk < jk.length && jk[Rk] != this.layer;) Rk++;
        this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - Rk)
      }
      measure() {
        return this.layer.markers(this.view)
      }
      scale() {
        let {
          scaleX: kk,
          scaleY: Rk
        } = this.view;
        kk == this.scaleX && Rk == this.scaleY || (this.scaleX = kk, this.scaleY = Rk, this.dom.style.transform = `scale(${1/kk}, ${1/Rk})`)
      }
      draw(kk) {
        if (kk.length != this.drawn.length || kk.some(((kk, Rk) => {
            return jk = kk, rk = this.drawn[Rk], !(jk.constructor == rk.constructor && jk.eq(rk));
            var jk, rk
          }))) {
          let Rk = this.dom.firstChild,
            jk = 0;
          for (let rk of kk) rk.update && Rk && rk.constructor && this.drawn[jk].constructor && rk.update(Rk, this.drawn[jk]) ? (Rk = Rk.nextSibling, jk++) : this.dom.insertBefore(rk.draw(), Rk);
          for (; Rk;) {
            let kk = Rk.nextSibling;
            Rk.remove(), Rk = kk
          }
          this.drawn = kk, qk.webkit && (this.dom.style.display = this.dom.firstChild ? "" : "none")
        }
      }
      destroy() {
        this.layer.destroy && this.layer.destroy(this.dom, this.view), this.dom.remove()
      }
    }
    const hY = rk.s.define();

    function gY(kk) {
      return [WR.define((Rk => new mY(Rk, kk))), hY.of(kk)]
    }
    const eY = rk.s.define({
      combine: kk => (0, rk.T)(kk, {
        cursorBlinkRate: 1200,
        drawRangeCursor: !0,
        iosSelectionHandles: !0
      }, {
        cursorBlinkRate: (kk, Rk) => Math.min(kk, Rk),
        drawRangeCursor: (kk, Rk) => kk || Rk
      })
    });

    function WY() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [eY.of(kk), MY, RQ, jQ, iR.of(!0)]
    }

    function OY(kk) {
      return kk.startState.facet(eY) != kk.state.facet(eY)
    }
    const MY = gY({
      above: !0,
      markers(kk) {
        let {
          state: Rk
        } = kk, jk = Rk.facet(eY), Yk = [];
        for (let Qk of Rk.selection.AC) {
          let wk = Qk == Rk.selection.main;
          if (Qk.empty || jk.drawRangeCursor && !(wk && qk.ios && jk.iosSelectionHandles)) {
            let Rk = wk ? "cm-cursor cm-cursor-primary" : "cm-cursor cm-cursor-secondary",
              jk = Qk.empty ? Qk : rk.n.cursor(Qk.head, Qk.assoc);
            for (let rk of sY.forRange(kk, Rk, jk)) Yk.push(rk)
          }
        }
        return Yk
      },
      update(kk, Rk) {
        kk.transactions.some((kk => kk.selection)) && (Rk.style.animationName = "cm-blink" == Rk.style.animationName ? "cm-blink2" : "cm-blink");
        let jk = OY(kk);
        return jk && kQ(kk.state, Rk), kk.docChanged || kk.selectionSet || jk
      },
      mount(kk, Rk) {
        kQ(Rk.state, kk)
      },
      class: "cm-cursorLayer"
    });

    function kQ(kk, Rk) {
      Rk.style.animationDuration = kk.facet(eY).cursorBlinkRate + "ms"
    }
    const RQ = gY({
        above: !1,
        markers(kk) {
          let Rk = [],
            {
              main: jk,
              AC: Yk
            } = kk.state.selection;
          for (let rk of Yk)
            if (!rk.empty)
              for (let jk of sY.forRange(kk, "cm-selectionBackground", rk)) Rk.push(jk);
          if (qk.ios && !jk.empty && kk.state.facet(eY).iosSelectionHandles) {
            for (let Yk of sY.forRange(kk, "cm-selectionHandle cm-selectionHandle-start", rk.n.cursor(jk.from, 1))) Rk.push(Yk);
            for (let Yk of sY.forRange(kk, "cm-selectionHandle cm-selectionHandle-end", rk.n.cursor(jk.to, 1))) Rk.push(Yk)
          }
          return Rk
        },
        update: (kk, Rk) => kk.docChanged || kk.selectionSet || kk.viewportChanged || OY(kk),
        class: "cm-selectionLayer"
      }),
      jQ = rk.v.highest(aY.theme({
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
      rQ = rk.F.define({
        map: (kk, Rk) => null == kk ? null : Rk.mapPos(kk)
      }),
      YQ = rk.H.define({
        create: () => null,
        update: (kk, Rk) => (null != kk && (kk = Rk.changes.mapPos(kk)), Rk.effects.reduce(((kk, Rk) => Rk.is(rQ) ? Rk.value : kk), kk))
      }),
      QQ = WR.fromClass(class {
        constructor(kk) {
          this.view = kk, this.cursor = null, this.measureReq = {
            read: this.readPos.bind(this),
            write: this.drawCursor.bind(this)
          }
        }
        update(kk) {
          var Rk;
          let jk = kk.state.field(YQ);
          null == jk ? null != this.cursor && (null === (Rk = this.cursor) || void 0 === Rk || Rk.remove(), this.cursor = null) : (this.cursor || (this.cursor = this.view.scrollDOM.appendChild(document.createElement("div")), this.cursor.className = "cm-dropCursor"), (kk.startState.field(YQ) != jk || kk.docChanged || kk.geometryChanged) && this.view.requestMeasure(this.measureReq))
        }
        readPos() {
          let {
            view: kk
          } = this, Rk = kk.state.field(YQ), jk = null != Rk && kk.coordsAtPos(Rk);
          if (!jk) return null;
          let rk = kk.scrollDOM.getBoundingClientRect();
          return {
            left: jk.left - rk.left + kk.scrollDOM.scrollLeft * kk.scaleX,
            top: jk.top - rk.top + kk.scrollDOM.scrollTop * kk.scaleY,
            height: jk.bottom - jk.top
          }
        }
        drawCursor(kk) {
          if (this.cursor) {
            let {
              scaleX: Rk,
              scaleY: jk
            } = this.view;
            kk ? (this.cursor.style.left = kk.left / Rk + "px", this.cursor.style.top = kk.top / jk + "px", this.cursor.style.height = kk.height / jk + "px") : this.cursor.style.left = "-100000px"
          }
        }
        destroy() {
          this.cursor && this.cursor.remove()
        }
        setDropPos(kk) {
          this.view.state.field(YQ) != kk && this.view.dispatch({
            effects: rQ.of(kk)
          })
        }
      }, {
        eventObservers: {
          dragover(kk) {
            this.setDropPos(this.view.posAtCoords({
              x: kk.clientX,
              y: kk.clientY
            }))
          },
          dragleave(kk) {
            kk.target != this.view.contentDOM && this.view.contentDOM.contains(kk.relatedTarget) || this.setDropPos(null)
          },
          dragend() {
            this.setDropPos(null)
          },
          drop() {
            this.setDropPos(null)
          }
        }
      });

    function wQ() {
      return [YQ, QQ]
    }

    function TQ(kk, Rk, jk, rk, Yk) {
      Rk.lastIndex = 0;
      for (let Qk, wk = kk.iterRange(jk, rk), Tk = jk; !wk.next().done; Tk += wk.value.length)
        if (!wk.lineBreak)
          for (; Qk = Rk.exec(wk.value);) Yk(Tk + Qk.index, Qk)
    }
    class cQ {
      constructor(kk) {
        const {
          regexp: Rk,
          decoration: jk,
          decorate: rk,
          boundary: Yk,
          maxLength: Qk = 1e3
        } = kk;
        if (!Rk.global) throw new RangeError("The regular expression given to MatchDecorator should have its 'g' flag set");
        if (this.regexp = Rk, rk) this.addMatch = (kk, Rk, jk, Yk) => rk(Yk, jk, jk + kk[0].length, kk, Rk);
        else if ("function" == typeof jk) this.addMatch = (kk, Rk, rk, Yk) => {
          let Qk = jk(kk, Rk, rk);
          Qk && Yk(rk, rk + kk[0].length, Qk)
        };
        else {
          if (!jk) throw new RangeError("Either 'decorate' or 'decoration' should be provided to MatchDecorator");
          this.addMatch = (kk, Rk, rk, Yk) => Yk(rk, rk + kk[0].length, jk)
        }
        this.boundary = Yk, this.maxLength = Qk
      }
      createDeco(kk) {
        let Rk = new rk.y,
          jk = Rk.add.bind(Rk);
        for (let {
            from: rk,
            to: Yk
          }
          of
          function(kk, Rk) {
            let jk = kk.hjk;
            if (1 == jk.length && jk[0].from == kk.viewport.from && jk[0].to == kk.viewport.to) return jk;
            let rk = [];
            for (let {
                from: Yk,
                to: Qk
              }
              of jk) Yk = Math.max(kk.state.doc.lineAt(Yk).from, Yk - Rk), Qk = Math.min(kk.state.doc.lineAt(Qk).to, Qk + Rk), rk.length && rk[rk.length - 1].to >= Yk ? rk[rk.length - 1].to = Qk : rk.push({
              from: Yk,
              to: Qk
            });
            return rk
          }(kk, this.maxLength)) TQ(kk.state.doc, this.regexp, rk, Yk, ((Rk, rk) => this.addMatch(rk, kk, Rk, jk)));
        return Rk.finish()
      }
      updateDeco(kk, Rk) {
        let jk = 1e9,
          rk = -1;
        return kk.docChanged && kk.changes.iterChanges(((Rk, Yk, Qk, wk) => {
          wk >= kk.view.viewport.from && Qk <= kk.view.viewport.to && (jk = Math.min(Qk, jk), rk = Math.max(wk, rk))
        })), kk.viewportMoved || rk - jk > 1e3 ? this.createDeco(kk.view) : rk > -1 ? this.updateRange(kk.view, Rk.map(kk.changes), jk, rk) : Rk
      }
      updateRange(kk, Rk, jk, rk) {
        for (let Yk of kk.hjk) {
          let Qk = Math.max(Yk.from, jk),
            wk = Math.min(Yk.to, rk);
          if (wk >= Qk) {
            let jk = kk.state.doc.lineAt(Qk),
              rk = jk.to < wk ? kk.state.doc.lineAt(wk) : jk,
              Tk = Math.max(Yk.from, jk.from),
              ck = Math.min(Yk.to, rk.to);
            if (this.boundary) {
              for (; Qk > jk.from; Qk--)
                if (this.boundary.test(jk.text[Qk - 1 - jk.from])) {
                  Tk = Qk;
                  break
                } for (; wk < rk.to; wk++)
                if (this.boundary.test(rk.text[wk - rk.from])) {
                  ck = wk;
                  break
                }
            }
            let yk, Uk = [],
              Ak = (kk, Rk, jk) => Uk.push(jk.range(kk, Rk));
            if (jk == rk)
              for (this.regexp.lastIndex = Tk - jk.from;
                (yk = this.regexp.exec(jk.text)) && yk.index < ck - jk.from;) this.addMatch(yk, kk, yk.index + jk.from, Ak);
            else TQ(kk.state.doc, this.regexp, Tk, ck, ((Rk, jk) => this.addMatch(jk, kk, Rk, Ak)));
            Rk = Rk.update({
              filterFrom: Tk,
              filterTo: ck,
              filter: (kk, Rk) => kk < Tk || Rk > ck,
              add: Uk
            })
          }
        }
        return Rk
      }
    }
    const yQ = null != /x/.unicode ? "gu" : "g",
      UQ = new RegExp("[\0-\b\n-\x1f\x7f-\x9f\xad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]", yQ),
      AQ = {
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
    let CQ = null;
    const EQ = rk.s.define({
      combine(kk) {
        let Rk = (0, rk.T)(kk, {
          render: null,
          specialChars: UQ,
          addSpecialChars: null
        });
        return (Rk.replaceTabs = ! function() {
          var kk;
          if (null == CQ && "undefined" != typeof document && document.body) {
            let Rk = document.body.style;
            CQ = null != (null !== (kk = Rk.tabSize) && void 0 !== kk ? kk : Rk.MozTabSize)
          }
          return CQ || !1
        }()) && (Rk.specialChars = new RegExp("\t|" + Rk.specialChars.source, yQ)), Rk.addSpecialChars && (Rk.specialChars = new RegExp(Rk.specialChars.source + "|" + Rk.addSpecialChars.source, yQ)), Rk
      }
    });

    function GQ() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [EQ.of(kk), LQ || (LQ = WR.fromClass(class {
        constructor(kk) {
          this.view = kk, this.VR = Zk.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(kk.state.facet(EQ)), this.VR = this.decorator.createDeco(kk)
        }
        makeDecorator(kk) {
          return new cQ({
            regexp: kk.specialChars,
            decoration: (Rk, jk, Yk) => {
              let {
                doc: Qk
              } = jk.state, wk = (0, rk.O)(Rk[0], 0);
              if (9 == wk) {
                let kk = Qk.lineAt(Yk),
                  Rk = jk.state.tabSize,
                  wk = (0, rk.V)(kk.text, Rk, Yk - kk.from);
                return Zk.replace({
                  widget: new bQ((Rk - wk % Rk) * this.view.defaultCharacterWidth / this.view.scaleX)
                })
              }
              return this.decorationCache[wk] || (this.decorationCache[wk] = Zk.replace({
                widget: new DQ(kk, wk)
              }))
            },
            boundary: kk.replaceTabs ? void 0 : /[^]/
          })
        }
        update(kk) {
          let Rk = kk.state.facet(EQ);
          kk.startState.facet(EQ) != Rk ? (this.decorator = this.makeDecorator(Rk), this.VR = this.decorator.createDeco(kk.view)) : this.VR = this.decorator.updateDeco(kk, this.VR)
        }
      }, {
        VR: kk => kk.VR
      }))]
    }
    let LQ = null;
    class DQ extends Fk {
      constructor(kk, Rk) {
        super(), this.options = kk, this.code = Rk
      }
      eq(kk) {
        return kk.code == this.code
      }
      toDOM(kk) {
        let Rk = function(kk) {
            return kk >= 32 ? "\u2022" : 10 == kk ? "\u2424" : String.fromCharCode(9216 + kk)
          }(this.code),
          jk = kk.state.phrase("Control character") + " " + (AQ[this.code] || "0x" + this.code.toString(16)),
          rk = this.options.render && this.options.render(this.code, jk, Rk);
        if (rk) return rk;
        let Yk = document.createElement("span");
        return Yk.textContent = Rk, Yk.title = jk, Yk.setAttribute("aria-label", jk), Yk.className = "cm-specialChar", Yk
      }
      ignoreEvent() {
        return !1
      }
    }
    class bQ extends Fk {
      constructor(kk) {
        super(), this.width = kk
      }
      eq(kk) {
        return kk.width == this.width
      }
      toDOM() {
        let kk = document.createElement("span");
        return kk.textContent = "\t", kk.className = "cm-tab", kk.style.width = this.width + "px", kk
      }
      ignoreEvent() {
        return !1
      }
    }

    function BQ() {
      return dQ
    }
    const IQ = Zk.line({
        class: "cm-activeLine"
      }),
      dQ = WR.fromClass(class {
        constructor(kk) {
          this.VR = this.getDeco(kk)
        }
        update(kk) {
          (kk.docChanged || kk.selectionSet) && (this.VR = this.getDeco(kk.view))
        }
        getDeco(kk) {
          let Rk = -1,
            jk = [];
          for (let rk of kk.state.selection.AC) {
            let Yk = kk.lineBlockAt(rk.head);
            Yk.from > Rk && (jk.push(IQ.range(Yk.from)), Rk = Yk.from)
          }
          return Zk.set(jk)
        }
      }, {
        VR: kk => kk.VR
      });
    class lQ extends Fk {
      constructor(kk) {
        super(), this.content = kk
      }
      toDOM(kk) {
        let Rk = document.createElement("span");
        return Rk.className = "cm-placeholder", Rk.style.pointerEvents = "none", Rk.appendChild("string" == typeof this.content ? document.createTextNode(this.content) : "function" == typeof this.content ? this.content(kk) : this.content.cloneNode(!0)), Rk.setAttribute("aria-hidden", "true"), Rk
      }
      coordsAt(kk) {
        let Rk = kk.firstChild ? sk(kk.firstChild) : [];
        if (!Rk.length) return null;
        let jk = window.getComputedStyle(kk.parentNode),
          rk = ek(Rk[0], "rtl" != jk.direction),
          Yk = parseInt(jk.lineHeight);
        return rk.bottom - rk.top > 1.5 * Yk ? {
          left: rk.left,
          right: rk.right,
          top: rk.top,
          bottom: rk.top + Yk
        } : rk
      }
      ignoreEvent() {
        return !1
      }
    }

    function SQ(kk) {
      let Rk = WR.fromClass(class {
        constructor(Rk) {
          this.view = Rk, this.placeholder = kk ? Zk.set([Zk.widget({
            widget: new lQ(kk),
            side: 1
          }).range(0)]) : Zk.none
        }
        get VR() {
          return this.view.state.doc.length ? Zk.none : this.placeholder
        }
      }, {
        VR: kk => kk.VR
      });
      return "string" == typeof kk ? [Rk, aY.contentAttributes.of({
        "aria-placeholder": kk
      })] : Rk
    }
    const qQ = 2e3;

    function nQ(kk, Rk) {
      let jk = kk.posAtCoords({
          x: Rk.clientX,
          y: Rk.clientY
        }, !1),
        Yk = kk.state.doc.lineAt(jk),
        Qk = jk - Yk.from,
        wk = Qk > qQ ? -1 : Qk == Yk.length ? function(kk, Rk) {
          let jk = kk.coordsAtPos(kk.viewport.from);
          return jk ? Math.round(Math.abs((jk.left - Rk) / kk.defaultCharacterWidth)) : -1
        }(kk, Rk.clientX) : (0, rk.V)(Yk.text, kk.state.tabSize, jk - Yk.from);
      return {
        line: Yk.number,
        col: wk,
        off: Qk
      }
    }

    function KQ(kk, Rk) {
      let jk = nQ(kk, Rk),
        Yk = kk.state.selection;
      return jk ? {
        update(kk) {
          if (kk.docChanged) {
            let Rk = kk.changes.mapPos(kk.startState.doc.line(jk.line).from),
              rk = kk.state.doc.lineAt(Rk);
            jk = {
              line: rk.number,
              col: jk.col,
              off: Math.min(jk.off, rk.length)
            }, Yk = Yk.map(kk.changes)
          }
        },
        get(Rk, Qk, wk) {
          let Tk = nQ(kk, Rk);
          if (!Tk) return Yk;
          let ck = function(kk, Rk, jk) {
            let Yk = Math.min(Rk.line, jk.line),
              Qk = Math.max(Rk.line, jk.line),
              wk = [];
            if (Rk.off > qQ || jk.off > qQ || Rk.col < 0 || jk.col < 0) {
              let Tk = Math.min(Rk.off, jk.off),
                ck = Math.max(Rk.off, jk.off);
              for (let Rk = Yk; Rk <= Qk; Rk++) {
                let jk = kk.doc.line(Rk);
                jk.length <= ck && wk.push(rk.n.range(jk.from + Tk, jk.to + ck))
              }
            } else {
              let Tk = Math.min(Rk.col, jk.col),
                ck = Math.max(Rk.col, jk.col);
              for (let Rk = Yk; Rk <= Qk; Rk++) {
                let jk = kk.doc.line(Rk),
                  Yk = (0, rk._)(jk.text, Tk, kk.tabSize, !0);
                if (Yk < 0) wk.push(rk.n.cursor(jk.to));
                else {
                  let Rk = (0, rk._)(jk.text, ck, kk.tabSize);
                  wk.push(rk.n.range(jk.from + Yk, jk.from + Rk))
                }
              }
            }
            return wk
          }(kk.state, jk, Tk);
          return ck.length ? wk ? rk.n.create(ck.concat(Yk.AC)) : rk.n.create(ck) : Yk
        }
      } : null
    }

    function aQ(kk) {
      let Rk = (null === kk || void 0 === kk ? void 0 : kk.eventFilter) || (kk => kk.altKey && 0 == kk.button);
      return aY.mouseSelectionStyle.of(((kk, jk) => Rk(jk) ? KQ(kk, jk) : null))
    }
    const pQ = {
        Alt: [18, kk => !!kk.altKey],
        Control: [17, kk => !!kk.ctrlKey],
        Shift: [16, kk => !!kk.shiftKey],
        Meta: [91, kk => !!kk.metaKey]
      },
      zQ = {
        style: "cursor: crosshair"
      };

    function FQ() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        [Rk, jk] = pQ[kk.key || "Alt"],
        rk = WR.fromClass(class {
          constructor(kk) {
            this.view = kk, this.isDown = !1
          }
          set(kk) {
            this.isDown != kk && (this.isDown = kk, this.view.update([]))
          }
        }, {
          eventObservers: {
            keydown(kk) {
              this.set(kk.keyCode == Rk || jk(kk))
            },
            keyup(kk) {
              kk.keyCode != Rk && jk(kk) || this.set(!1)
            },
            mousemove(kk) {
              this.set(jk(kk))
            }
          }
        });
      return [rk, aY.contentAttributes.of((kk => {
        var Rk;
        return (null === (Rk = kk.plugin(rk)) || void 0 === Rk ? void 0 : Rk.isDown) ? zQ : null
      }))]
    }
    const HQ = "-10000px";
    class ZQ {
      constructor(kk, Rk, jk, rk) {
        this.facet = Rk, this.createTooltipView = jk, this.removeTooltipView = rk, this.input = kk.state.facet(Rk), this.tooltips = this.input.filter((kk => kk));
        let Yk = null;
        this.tooltipViews = this.tooltips.map((kk => Yk = jk(kk, Yk)))
      }
      update(kk, Rk) {
        var jk;
        let rk = kk.state.facet(this.facet),
          Yk = rk.filter((kk => kk));
        if (rk === this.input) {
          for (let Rk of this.tooltipViews) Rk.update && Rk.update(kk);
          return !1
        }
        let Qk = [],
          wk = Rk ? [] : null;
        for (let Tk = 0; Tk < Yk.length; Tk++) {
          let jk = Yk[Tk],
            rk = -1;
          if (jk) {
            for (let kk = 0; kk < this.tooltips.length; kk++) {
              let Rk = this.tooltips[kk];
              Rk && Rk.create == jk.create && (rk = kk)
            }
            if (rk < 0) Qk[Tk] = this.createTooltipView(jk, Tk ? Qk[Tk - 1] : null), wk && (wk[Tk] = !!jk.above);
            else {
              let jk = Qk[Tk] = this.tooltipViews[rk];
              wk && (wk[Tk] = Rk[rk]), jk.update && jk.update(kk)
            }
          }
        }
        for (let Tk of this.tooltipViews) Qk.indexOf(Tk) < 0 && (this.removeTooltipView(Tk), null === (jk = Tk.destroy) || void 0 === jk || jk.call(Tk));
        return Rk && (wk.forEach(((kk, jk) => Rk[jk] = kk)), Rk.length = wk.length), this.input = rk, this.tooltips = Yk, this.tooltipViews = Qk, !0
      }
    }

    function oQ(kk) {
      let Rk = kk.dom.ownerDocument.documentElement;
      return {
        top: 0,
        left: 0,
        bottom: Rk.clientHeight,
        right: Rk.clientWidth
      }
    }
    const tQ = rk.s.define({
        combine: kk => {
          var Rk, jk, rk;
          return {
            position: qk.ios ? "absolute" : (null === (Rk = kk.find((kk => kk.position))) || void 0 === Rk ? void 0 : Rk.position) || "fixed",
            parent: (null === (jk = kk.find((kk => kk.parent))) || void 0 === jk ? void 0 : jk.parent) || null,
            tooltipSpace: (null === (rk = kk.find((kk => kk.tooltipSpace))) || void 0 === rk ? void 0 : rk.tooltipSpace) || oQ
          }
        }
      }),
      XQ = new WeakMap,
      xQ = WR.fromClass(class {
        constructor(kk) {
          this.view = kk, this.above = [], this.inView = !0, this.madeAbsolute = !1, this.lastTransaction = 0, this.measureTimeout = -1;
          let Rk = kk.state.facet(tQ);
          this.position = Rk.position, this.parent = Rk.parent, this.classes = kk.themeClasses, this.createContainer(), this.measureReq = {
            read: this.readMeasure.bind(this),
            write: this.writeMeasure.bind(this),
            key: this
          }, this.resizeObserver = "function" == typeof ResizeObserver ? new ResizeObserver((() => this.measureSoon())) : null, this.manager = new ZQ(kk, fQ, ((kk, Rk) => this.createTooltip(kk, Rk)), (kk => {
            this.resizeObserver && this.resizeObserver.unobserve(kk.dom), kk.dom.remove()
          })), this.above = this.manager.tooltips.map((kk => !!kk.above)), this.intersectionObserver = "function" == typeof IntersectionObserver ? new IntersectionObserver((kk => {
            Date.now() > this.lastTransaction - 50 && kk.length > 0 && kk[kk.length - 1].intersectionRatio < 1 && this.measureSoon()
          }), {
            threshold: [1]
          }) : null, this.observeIntersection(), kk.win.addEventListener("resize", this.measureSoon = this.measureSoon.bind(this)), this.maybeMeasure()
        }
        createContainer() {
          this.parent ? (this.container = document.createElement("div"), this.container.style.position = "relative", this.container.className = this.view.themeClasses, this.parent.appendChild(this.container)) : this.container = this.view.dom
        }
        observeIntersection() {
          if (this.intersectionObserver) {
            this.intersectionObserver.disconnect();
            for (let kk of this.manager.tooltipViews) this.intersectionObserver.observe(kk.dom)
          }
        }
        measureSoon() {
          this.measureTimeout < 0 && (this.measureTimeout = setTimeout((() => {
            this.measureTimeout = -1, this.maybeMeasure()
          }), 50))
        }
        update(kk) {
          kk.transactions.length && (this.lastTransaction = Date.now());
          let Rk = this.manager.update(kk, this.above);
          Rk && this.observeIntersection();
          let jk = Rk || kk.geometryChanged,
            rk = kk.state.facet(tQ);
          if (rk.position != this.position && !this.madeAbsolute) {
            this.position = rk.position;
            for (let kk of this.manager.tooltipViews) kk.dom.style.position = this.position;
            jk = !0
          }
          if (rk.parent != this.parent) {
            this.parent && this.container.remove(), this.parent = rk.parent, this.createContainer();
            for (let kk of this.manager.tooltipViews) this.container.appendChild(kk.dom);
            jk = !0
          } else this.parent && this.view.themeClasses != this.classes && (this.classes = this.container.className = this.view.themeClasses);
          jk && this.maybeMeasure()
        }
        createTooltip(kk, Rk) {
          let jk = kk.create(this.view),
            rk = Rk ? Rk.dom : null;
          if (jk.dom.classList.add("cm-tooltip"), kk.arrow && !jk.dom.querySelector(".cm-tooltip > .cm-tooltip-arrow")) {
            let kk = document.createElement("div");
            kk.className = "cm-tooltip-arrow", jk.dom.appendChild(kk)
          }
          return jk.dom.style.position = this.position, jk.dom.style.top = HQ, jk.dom.style.left = "0px", this.container.insertBefore(jk.dom, rk), jk.mount && jk.mount(this.view), this.resizeObserver && this.resizeObserver.observe(jk.dom), jk
        }
        destroy() {
          var kk, Rk, jk;
          this.view.win.removeEventListener("resize", this.measureSoon);
          for (let rk of this.manager.tooltipViews) rk.dom.remove(), null === (kk = rk.destroy) || void 0 === kk || kk.call(rk);
          this.parent && this.container.remove(), null === (Rk = this.resizeObserver) || void 0 === Rk || Rk.disconnect(), null === (jk = this.intersectionObserver) || void 0 === jk || jk.disconnect(), clearTimeout(this.measureTimeout)
        }
        readMeasure() {
          let kk = 1,
            Rk = 1,
            jk = !1;
          if ("fixed" == this.position && this.manager.tooltipViews.length) {
            let {
              dom: kk
            } = this.manager.tooltipViews[0];
            if (qk.safari) {
              let Rk = kk.getBoundingClientRect();
              jk = Math.abs(Rk.top + 1e4) > 1 || Math.abs(Rk.left) > 1
            } else jk = !!kk.offsetParent && kk.offsetParent != this.container.ownerDocument.body
          }
          if (jk || "absolute" == this.position)
            if (this.parent) {
              let jk = this.parent.getBoundingClientRect();
              jk.width && jk.height && (kk = jk.width / this.parent.offsetWidth, Rk = jk.height / this.parent.offsetHeight)
            } else({
              scaleX: kk,
              scaleY: Rk
            } = this.view.viewState);
          let rk = this.view.scrollDOM.getBoundingClientRect(),
            Yk = cj(this.view);
          return {
            visible: {
              left: rk.left + Yk.left,
              top: rk.top + Yk.top,
              right: rk.right - Yk.right,
              bottom: rk.bottom - Yk.bottom
            },
            parent: this.parent ? this.container.getBoundingClientRect() : this.view.dom.getBoundingClientRect(),
            pos: this.manager.tooltips.map(((kk, Rk) => {
              let jk = this.manager.tooltipViews[Rk];
              return jk.getCoords ? jk.getCoords(kk.pos) : this.view.coordsAtPos(kk.pos)
            })),
            size: this.manager.tooltipViews.map((kk => {
              let {
                dom: Rk
              } = kk;
              return Rk.getBoundingClientRect()
            })),
            space: this.view.state.facet(tQ).tooltipSpace(this.view),
            scaleX: kk,
            scaleY: Rk,
            makeAbsolute: jk
          }
        }
        writeMeasure(kk) {
          var Rk;
          if (kk.makeAbsolute) {
            this.madeAbsolute = !0, this.position = "absolute";
            for (let kk of this.manager.tooltipViews) kk.dom.style.position = "absolute"
          }
          let {
            visible: jk,
            space: rk,
            scaleX: Yk,
            scaleY: Qk
          } = kk, wk = [];
          for (let Tk = 0; Tk < this.manager.tooltips.length; Tk++) {
            let ck = this.manager.tooltips[Tk],
              yk = this.manager.tooltipViews[Tk],
              {
                dom: Uk
              } = yk,
              Ak = kk.pos[Tk],
              Ck = kk.size[Tk];
            if (!Ak || !1 !== ck.clip && (Ak.bottom <= Math.max(jk.top, rk.top) || Ak.top >= Math.min(jk.bottom, rk.bottom) || Ak.right < Math.max(jk.left, rk.left) - .1 || Ak.left > Math.min(jk.right, rk.right) + .1)) {
              Uk.style.top = HQ;
              continue
            }
            let Ek = ck.arrow ? yk.dom.querySelector(".cm-tooltip-arrow") : null,
              Gk = Ek ? 7 : 0,
              Lk = Ck.right - Ck.left,
              Dk = null !== (Rk = XQ.get(yk)) && void 0 !== Rk ? Rk : Ck.bottom - Ck.top,
              bk = yk.offset || vQ,
              Bk = this.view.textDirection == UR.LTR,
              Ik = Ck.width > rk.right - rk.left ? Bk ? rk.left : rk.right - Ck.width : Bk ? Math.max(rk.left, Math.min(Ak.left - (Ek ? 14 : 0) + bk.x, rk.right - Lk)) : Math.min(Math.max(rk.left, Ak.left - Lk + (Ek ? 14 : 0) - bk.x), rk.right - Lk),
              dk = this.above[Tk];
            !ck.strictSide && (dk ? Ak.top - Dk - Gk - bk.y < rk.top : Ak.bottom + Dk + Gk + bk.y > rk.bottom) && dk == rk.bottom - Ak.bottom > Ak.top - rk.top && (dk = this.above[Tk] = !dk);
            let lk = (dk ? Ak.top - rk.top : rk.bottom - Ak.bottom) - Gk;
            if (lk < Dk && !1 !== yk.resize) {
              if (lk < this.view.defaultLineHeight) {
                Uk.style.top = HQ;
                continue
              }
              XQ.set(yk, Dk), Uk.style.height = (Dk = lk) / Qk + "px"
            } else Uk.style.height && (Uk.style.height = "");
            let Sk = dk ? Ak.top - Dk - Gk - bk.y : Ak.bottom + Gk + bk.y,
              qk = Ik + Lk;
            if (!0 !== yk.overlap)
              for (let kk of wk) kk.left < qk && kk.right > Ik && kk.top < Sk + Dk && kk.bottom > Sk && (Sk = dk ? kk.top - Dk - 2 - Gk : kk.bottom + Gk + 2);
            if ("absolute" == this.position ? (Uk.style.top = (Sk - kk.parent.top) / Qk + "px", JQ(Uk, (Ik - kk.parent.left) / Yk)) : (Uk.style.top = Sk / Qk + "px", JQ(Uk, Ik / Yk)), Ek) {
              let kk = Ak.left + (Bk ? bk.x : -bk.x) - (Ik + 14 - 7);
              Ek.style.left = kk / Yk + "px"
            }!0 !== yk.overlap && wk.push({
              left: Ik,
              top: Sk,
              right: qk,
              bottom: Sk + Dk
            }), Uk.classList.toggle("cm-tooltip-above", dk), Uk.classList.toggle("cm-tooltip-below", !dk), yk.positioned && yk.positioned(kk.space)
          }
        }
        maybeMeasure() {
          if (this.manager.tooltips.length && (this.view.inView && this.view.requestMeasure(this.measureReq), this.inView != this.view.inView && (this.inView = this.view.inView, !this.inView)))
            for (let kk of this.manager.tooltipViews) kk.dom.style.top = HQ
        }
      }, {
        eventObservers: {
          scroll() {
            this.maybeMeasure()
          }
        }
      });

    function JQ(kk, Rk) {
      let jk = parseInt(kk.style.left, 10);
      (isNaN(jk) || Math.abs(Rk - jk) > 1) && (kk.style.left = Rk + "px")
    }
    const NQ = aY.baseTheme({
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
      vQ = {
        x: 0,
        y: 0
      },
      fQ = rk.s.define({
        enables: [xQ, NQ]
      }),
      iQ = rk.s.define({
        combine: kk => kk.reduce(((kk, Rk) => kk.concat(Rk)), [])
      });
    class VQ {
      static create(kk) {
        return new VQ(kk)
      }
      constructor(kk) {
        this.view = kk, this.mounted = !1, this.dom = document.createElement("div"), this.dom.classList.add("cm-tooltip-hover"), this.manager = new ZQ(kk, iQ, ((kk, Rk) => this.createHostedView(kk, Rk)), (kk => kk.dom.remove()))
      }
      createHostedView(kk, Rk) {
        let jk = kk.create(this.view);
        return jk.dom.classList.add("cm-tooltip-section"), this.dom.insertBefore(jk.dom, Rk ? Rk.dom.nextSibling : this.dom.firstChild), this.mounted && jk.mount && jk.mount(this.view), jk
      }
      mount(kk) {
        for (let Rk of this.manager.tooltipViews) Rk.mount && Rk.mount(kk);
        this.mounted = !0
      }
      positioned(kk) {
        for (let Rk of this.manager.tooltipViews) Rk.positioned && Rk.positioned(kk)
      }
      update(kk) {
        this.manager.update(kk)
      }
      destroy() {
        var kk;
        for (let Rk of this.manager.tooltipViews) null === (kk = Rk.destroy) || void 0 === kk || kk.call(Rk)
      }
      passProp(kk) {
        let Rk;
        for (let jk of this.manager.tooltipViews) {
          let rk = jk[kk];
          if (void 0 !== rk)
            if (void 0 === Rk) Rk = rk;
            else if (Rk !== rk) return
        }
        return Rk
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
    const sQ = fQ.compute([iQ], (kk => {
      let Rk = kk.facet(iQ);
      return 0 === Rk.length ? null : {
        pos: Math.min(...Rk.map((kk => kk.pos))),
        end: Math.max(...Rk.map((kk => {
          var Rk;
          return null !== (Rk = kk.end) && void 0 !== Rk ? Rk : kk.pos
        }))),
        create: VQ.create,
        above: Rk[0].above,
        arrow: Rk.some((kk => kk.arrow))
      }
    }));
    class uQ {
      constructor(kk, Rk, jk, rk, Yk) {
        this.view = kk, this.source = Rk, this.field = jk, this.setHover = rk, this.hoverTime = Yk, this.hoverTimeout = -1, this.restartTimeout = -1, this.pending = null, this.lastMove = {
          x: 0,
          y: 0,
          target: kk.dom,
          time: 0
        }, this.checkHover = this.checkHover.bind(this), kk.dom.addEventListener("mouseleave", this.mouseleave = this.mouseleave.bind(this)), kk.dom.addEventListener("mousemove", this.mousemove = this.mousemove.bind(this))
      }
      update() {
        this.pending && (this.pending = null, clearTimeout(this.restartTimeout), this.restartTimeout = setTimeout((() => this.startHover()), 20))
      }
      get active() {
        return this.view.state.field(this.field)
      }
      checkHover() {
        if (this.hoverTimeout = -1, this.active.length) return;
        let kk = Date.now() - this.lastMove.time;
        kk < this.hoverTime ? this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime - kk) : this.startHover()
      }
      startHover() {
        clearTimeout(this.restartTimeout);
        let {
          view: kk,
          lastMove: Rk
        } = this, jk = kk.docView.tile.nearest(Rk.target);
        if (!jk) return;
        let rk, Yk = 1;
        if (jk.isWidget()) rk = jk.posAtStart;
        else {
          if (rk = kk.posAtCoords(Rk), null == rk) return;
          let jk = kk.coordsAtPos(rk);
          if (!jk || Rk.y < jk.top || Rk.y > jk.bottom || Rk.x < jk.left - kk.defaultCharacterWidth || Rk.x > jk.right + kk.defaultCharacterWidth) return;
          let Qk = kk.bidiSpans(kk.state.doc.lineAt(rk)).find((kk => kk.from <= rk && kk.to >= rk)),
            wk = Qk && Qk.dir == UR.RTL ? -1 : 1;
          Yk = Rk.x < jk.left ? -wk : wk
        }
        let Qk = this.source(kk, rk, Yk);
        if (null === Qk || void 0 === Qk ? void 0 : Qk.then) {
          let Rk = this.pending = {
            pos: rk
          };
          Qk.then((jk => {
            this.pending == Rk && (this.pending = null, !jk || Array.isArray(jk) && !jk.length || kk.dispatch({
              effects: this.setHover.of(Array.isArray(jk) ? jk : [jk])
            }))
          }), (Rk => mR(kk.state, Rk, "hover tooltip")))
        } else !Qk || Array.isArray(Qk) && !Qk.length || kk.dispatch({
          effects: this.setHover.of(Array.isArray(Qk) ? Qk : [Qk])
        })
      }
      get tooltip() {
        let kk = this.view.plugin(xQ),
          Rk = kk ? kk.manager.tooltips.findIndex((kk => kk.create == VQ.create)) : -1;
        return Rk > -1 ? kk.manager.tooltipViews[Rk] : null
      }
      mousemove(kk) {
        var Rk, jk;
        this.lastMove = {
          x: kk.clientX,
          y: kk.clientY,
          target: kk.target,
          time: Date.now()
        }, this.hoverTimeout < 0 && (this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime));
        let {
          active: rk,
          tooltip: Yk
        } = this;
        if (rk.length && Yk && ! function(kk, Rk) {
            let jk, {
              left: rk,
              right: Yk,
              top: Qk,
              bottom: wk
            } = kk.getBoundingClientRect();
            if (jk = kk.querySelector(".cm-tooltip-arrow")) {
              let kk = jk.getBoundingClientRect();
              Qk = Math.min(kk.top, Qk), wk = Math.max(kk.bottom, wk)
            }
            return Rk.clientX >= rk - PQ && Rk.clientX <= Yk + PQ && Rk.clientY >= Qk - PQ && Rk.clientY <= wk + PQ
          }(Yk.dom, kk) || this.pending) {
          let {
            pos: Yk
          } = rk[0] || this.pending, Qk = null !== (jk = null === (Rk = rk[0]) || void 0 === Rk ? void 0 : Rk.end) && void 0 !== jk ? jk : Yk;
          (Yk == Qk ? this.view.posAtCoords(this.lastMove) == Yk : function(kk, Rk, jk, rk, Yk) {
            let Qk = kk.scrollDOM.getBoundingClientRect(),
              wk = kk.documentTop + kk.documentPadding.top + kk.contentHeight;
            if (Qk.left > rk || Qk.right < rk || Qk.top > Yk || Math.min(Qk.bottom, wk) < Yk) return !1;
            let Tk = kk.posAtCoords({
              x: rk,
              y: Yk
            }, !1);
            return Tk >= Rk && Tk <= jk
          }(this.view, Yk, Qk, kk.clientX, kk.clientY)) || (this.view.dispatch({
            effects: this.setHover.of([])
          }), this.pending = null)
        }
      }
      mouseleave(kk) {
        clearTimeout(this.hoverTimeout), this.hoverTimeout = -1;
        let {
          active: Rk
        } = this;
        if (Rk.length) {
          let {
            tooltip: Rk
          } = this;
          Rk && Rk.dom.contains(kk.relatedTarget) ? this.watchTooltipLeave(Rk.dom) : this.view.dispatch({
            effects: this.setHover.of([])
          })
        }
      }
      watchTooltipLeave(kk) {
        let Rk = jk => {
          kk.removeEventListener("mouseleave", Rk), this.active.length && !this.view.dom.contains(jk.relatedTarget) && this.view.dispatch({
            effects: this.setHover.of([])
          })
        };
        kk.addEventListener("mouseleave", Rk)
      }
      destroy() {
        clearTimeout(this.hoverTimeout), clearTimeout(this.restartTimeout), this.view.dom.removeEventListener("mouseleave", this.mouseleave), this.view.dom.removeEventListener("mousemove", this.mousemove)
      }
    }
    const PQ = 4;

    function mQ(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        jk = rk.F.define(),
        Yk = rk.H.define({
          create: () => [],
          update(kk, Yk) {
            if (kk.length && (Rk.hideOnChange && (Yk.docChanged || Yk.selection) ? kk = [] : Rk.hideOn && (kk = kk.filter((kk => !Rk.hideOn(Yk, kk)))), Yk.docChanged)) {
              let Rk = [];
              for (let jk of kk) {
                let kk = Yk.changes.mapPos(jk.pos, -1, rk.u.TrackDel);
                if (null != kk) {
                  let rk = Object.assign(Object.create(null), jk);
                  rk.pos = kk, null != rk.end && (rk.end = Yk.changes.mapPos(rk.end)), Rk.push(rk)
                }
              }
              kk = Rk
            }
            for (let Rk of Yk.effects) Rk.is(jk) && (kk = Rk.value), Rk.is(gQ) && (kk = []);
            return kk
          },
          provide: kk => iQ.from(kk)
        });
      return {
        active: Yk,
        extension: [Yk, WR.define((rk => new uQ(rk, kk, Yk, jk, Rk.hoverTime || 300))), sQ]
      }
    }

    function hQ(kk, Rk) {
      let jk = kk.plugin(xQ);
      if (!jk) return null;
      let rk = jk.manager.tooltips.indexOf(Rk);
      return rk < 0 ? null : jk.manager.tooltipViews[rk]
    }
    const gQ = rk.F.define();
    const eQ = rk.s.define({
      combine(kk) {
        let Rk, jk;
        for (let rk of kk) Rk = Rk || rk.topContainer, jk = jk || rk.bottomContainer;
        return {
          topContainer: Rk,
          bottomContainer: jk
        }
      }
    });

    function WQ(kk, Rk) {
      let jk = kk.plugin(OQ),
        rk = jk ? jk.specs.indexOf(Rk) : -1;
      return rk > -1 ? jk.panels[rk] : null
    }
    const OQ = WR.fromClass(class {
      constructor(kk) {
        this.input = kk.state.facet(Rw), this.specs = this.input.filter((kk => kk)), this.panels = this.specs.map((Rk => Rk(kk)));
        let Rk = kk.state.facet(eQ);
        this.top = new MQ(kk, !0, Rk.topContainer), this.bottom = new MQ(kk, !1, Rk.bottomContainer), this.top.sync(this.panels.filter((kk => kk.top))), this.bottom.sync(this.panels.filter((kk => !kk.top)));
        for (let jk of this.panels) jk.dom.classList.add("cm-panel"), jk.mount && jk.mount()
      }
      update(kk) {
        let Rk = kk.state.facet(eQ);
        this.top.container != Rk.topContainer && (this.top.sync([]), this.top = new MQ(kk.view, !0, Rk.topContainer)), this.bottom.container != Rk.bottomContainer && (this.bottom.sync([]), this.bottom = new MQ(kk.view, !1, Rk.bottomContainer)), this.top.syncClasses(), this.bottom.syncClasses();
        let jk = kk.state.facet(Rw);
        if (jk != this.input) {
          let Rk = jk.filter((kk => kk)),
            rk = [],
            Yk = [],
            Qk = [],
            wk = [];
          for (let jk of Rk) {
            let Rk, Tk = this.specs.indexOf(jk);
            Tk < 0 ? (Rk = jk(kk.view), wk.push(Rk)) : (Rk = this.panels[Tk], Rk.update && Rk.update(kk)), rk.push(Rk), (Rk.top ? Yk : Qk).push(Rk)
          }
          this.specs = Rk, this.panels = rk, this.top.sync(Yk), this.bottom.sync(Qk);
          for (let kk of wk) kk.dom.classList.add("cm-panel"), kk.mount && kk.mount()
        } else
          for (let rk of this.panels) rk.update && rk.update(kk)
      }
      destroy() {
        this.top.sync([]), this.bottom.sync([])
      }
    }, {
      provide: kk => aY.scrollMargins.of((Rk => {
        let jk = Rk.plugin(kk);
        return jk && {
          top: jk.top.scrollMargin(),
          bottom: jk.bottom.scrollMargin()
        }
      }))
    });
    class MQ {
      constructor(kk, Rk, jk) {
        this.view = kk, this.top = Rk, this.container = jk, this.dom = void 0, this.classes = "", this.panels = [], this.syncClasses()
      }
      sync(kk) {
        for (let Rk of this.panels) Rk.destroy && kk.indexOf(Rk) < 0 && Rk.destroy();
        this.panels = kk, this.syncDOM()
      }
      syncDOM() {
        if (0 == this.panels.length) return void(this.dom && (this.dom.remove(), this.dom = void 0));
        if (!this.dom) {
          this.dom = document.createElement("div"), this.dom.className = this.top ? "cm-panels cm-panels-top" : "cm-panels cm-panels-bottom", this.dom.style[this.top ? "top" : "bottom"] = "0";
          let kk = this.container || this.view.dom;
          kk.insertBefore(this.dom, this.top ? kk.firstChild : null)
        }
        let kk = this.dom.firstChild;
        for (let Rk of this.panels)
          if (Rk.dom.parentNode == this.dom) {
            for (; kk != Rk.dom;) kk = kw(kk);
            kk = kk.nextSibling
          } else this.dom.insertBefore(Rk.dom, kk);
        for (; kk;) kk = kw(kk)
      }
      scrollMargin() {
        return !this.dom || this.container ? 0 : Math.max(0, this.top ? this.dom.getBoundingClientRect().bottom - Math.max(0, this.view.scrollDOM.getBoundingClientRect().top) : Math.min(innerHeight, this.view.scrollDOM.getBoundingClientRect().bottom) - this.dom.getBoundingClientRect().top)
      }
      syncClasses() {
        if (this.container && this.classes != this.view.themeClasses) {
          for (let kk of this.classes.split(" ")) kk && this.container.classList.remove(kk);
          for (let kk of (this.classes = this.view.themeClasses).split(" ")) kk && this.container.classList.add(kk)
        }
      }
    }

    function kw(kk) {
      let Rk = kk.nextSibling;
      return kk.remove(), Rk
    }
    const Rw = rk.s.define({
      enables: OQ
    });

    function jw(kk, Rk) {
      let jk, Yk = new Promise((kk => jk = kk)),
        Qk = kk => function(kk, Rk, jk) {
          let rk = Rk.content ? Rk.content(kk, (() => wk(null))) : null;
          if (!rk) {
            if (rk = (0, Ak.d)("form"), Rk.input) {
              let kk = (0, Ak.d)("input", Rk.input);
              /^(text|password|number|email|tel|url)$/.test(kk.type) && kk.classList.add("cm-textfield"), kk.name || (kk.name = "input"), rk.appendChild((0, Ak.d)("label", (Rk.label || "") + ": ", kk))
            } else rk.appendChild(document.createTextNode(Rk.label || ""));
            rk.appendChild(document.createTextNode(" ")), rk.appendChild((0, Ak.d)("button", {
              class: "cm-button",
              type: "submit"
            }, Rk.submitLabel || "OK"))
          }
          let Yk = "FORM" == rk.nodeName ? [rk] : rk.querySelectorAll("form");
          for (let Tk = 0; Tk < Yk.length; Tk++) {
            let kk = Yk[Tk];
            kk.addEventListener("keydown", (Rk => {
              27 == Rk.keyCode ? (Rk.preventDefault(), wk(null)) : 13 == Rk.keyCode && (Rk.preventDefault(), wk(kk))
            })), kk.addEventListener("submit", (Rk => {
              Rk.preventDefault(), wk(kk)
            }))
          }
          let Qk = (0, Ak.d)("div", rk, (0, Ak.d)("button", {
            onclick: () => wk(null),
            "aria-label": kk.state.phrase("close"),
            class: "cm-dialog-close",
            type: "button"
          }, ["\xd7"]));
          Rk.class && (Qk.className = Rk.class);

          function wk(Rk) {
            Qk.contains(Qk.ownerDocument.activeElement) && kk.focus(), jk(Rk)
          }
          return Qk.classList.add("cm-dialog"), {
            dom: Qk,
            top: Rk.top,
            mount: () => {
              if (Rk.focus) {
                let kk;
                kk = "string" == typeof Rk.focus ? rk.querySelector(Rk.focus) : rk.querySelector("input") || rk.querySelector("button"), kk && "select" in kk ? kk.select() : kk && "focus" in kk && kk.focus()
              }
            }
          }
        }(kk, Rk, jk);
      kk.state.field(rw, !1) ? kk.dispatch({
        effects: Yw.of(Qk)
      }) : kk.dispatch({
        effects: rk.F.appendConfig.of(rw.init((() => [Qk])))
      });
      let wk = Qw.of(Qk);
      return {
        close: wk,
        result: Yk.then((Rk => ((kk.win.queueMicrotask || (Rk => kk.win.setTimeout(Rk, 10)))((() => {
          kk.state.field(rw).indexOf(Qk) > -1 && kk.dispatch({
            effects: wk
          })
        })), Rk)))
      }
    }
    const rw = rk.H.define({
        create: () => [],
        update(kk, Rk) {
          for (let jk of Rk.effects) jk.is(Yw) ? kk = [jk.value].concat(kk) : jk.is(Qw) && (kk = kk.filter((kk => kk != jk.value)));
          return kk
        },
        provide: kk => Rw.computeN([kk], (Rk => Rk.field(kk)))
      }),
      Yw = rk.F.define(),
      Qw = rk.F.define();
    class ww extends rk.B {
      compare(kk) {
        return this == kk || this.constructor == kk.constructor && this.eq(kk)
      }
      eq(kk) {
        return !1
      }
      destroy(kk) {}
    }
    ww.prototype.elementClass = "", ww.prototype.toDOM = void 0, ww.prototype.mapMode = rk.u.TrackBefore, ww.prototype.startSide = ww.prototype.endSide = -1, ww.prototype.point = !0;
    const Tw = rk.s.define(),
      yw = rk.s.define(),
      Uw = {
        class: "",
        renderEmptyElements: !1,
        elementStyle: "",
        markers: () => rk.A.empty,
        lineMarker: () => null,
        widgetMarker: () => null,
        lineMarkerChange: null,
        initialSpacer: null,
        updateSpacer: null,
        domEventHandlers: {},
        side: "before"
      },
      Aw = rk.s.define();

    function Cw(kk) {
      return [Gw(), Aw.of({
        ...Uw,
        ...kk
      })]
    }
    const Ew = rk.s.define({
      combine: kk => kk.some((kk => kk))
    });

    function Gw(kk) {
      let Rk = [Lw];
      return kk && !1 === kk.fixed && Rk.push(Ew.of(!0)), Rk
    }
    const Lw = WR.fromClass(class {
      constructor(kk) {
        this.view = kk, this.domAfter = null, this.prevViewport = kk.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.gutters = kk.state.facet(Aw).map((Rk => new Iw(kk, Rk))), this.fixed = !kk.state.facet(Ew);
        for (let Rk of this.gutters) "after" == Rk.config.side ? this.getDOMAfter().appendChild(Rk.dom) : this.dom.appendChild(Rk.dom);
        this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), kk.scrollDOM.insertBefore(this.dom, kk.contentDOM)
      }
      getDOMAfter() {
        return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domAfter.style.position = this.fixed ? "sticky" : "", this.view.scrollDOM.appendChild(this.domAfter)), this.domAfter
      }
      update(kk) {
        if (this.updateGutters(kk)) {
          let Rk = this.prevViewport,
            jk = kk.view.viewport,
            rk = Math.min(Rk.to, jk.to) - Math.max(Rk.from, jk.from);
          this.syncGutters(rk < .8 * (jk.to - jk.from))
        }
        if (kk.geometryChanged) {
          let kk = this.view.contentHeight / this.view.scaleY + "px";
          this.dom.style.minHeight = kk, this.domAfter && (this.domAfter.style.minHeight = kk)
        }
        this.view.state.facet(Ew) != !this.fixed && (this.fixed = !this.fixed, this.dom.style.position = this.fixed ? "sticky" : "", this.domAfter && (this.domAfter.style.position = this.fixed ? "sticky" : "")), this.prevViewport = kk.view.viewport
      }
      syncGutters(kk) {
        let Rk = this.dom.nextSibling;
        kk && (this.dom.remove(), this.domAfter && this.domAfter.remove());
        let jk = rk.A.iter(this.view.state.facet(Tw), this.view.viewport.from),
          Yk = [],
          Qk = this.gutters.map((kk => new Bw(kk, this.view.viewport, -this.view.documentPadding.top)));
        for (let rk of this.view.viewportLineBlocks)
          if (Yk.length && (Yk = []), Array.isArray(rk.type)) {
            let kk = !0;
            for (let Rk of rk.type)
              if (Rk.type == Hk.Text && kk) {
                bw(jk, Yk, Rk.from);
                for (let kk of Qk) kk.line(this.view, Rk, Yk);
                kk = !1
              } else if (Rk.widget)
              for (let kk of Qk) kk.widget(this.view, Rk)
          } else if (rk.type == Hk.Text) {
          bw(jk, Yk, rk.from);
          for (let kk of Qk) kk.line(this.view, rk, Yk)
        } else if (rk.widget)
          for (let kk of Qk) kk.widget(this.view, rk);
        for (let rk of Qk) rk.finish();
        kk && (this.view.scrollDOM.insertBefore(this.dom, Rk), this.domAfter && this.view.scrollDOM.appendChild(this.domAfter))
      }
      updateGutters(kk) {
        let Rk = kk.startState.facet(Aw),
          jk = kk.state.facet(Aw),
          Yk = kk.docChanged || kk.heightChanged || kk.viewportChanged || !rk.A.eq(kk.startState.facet(Tw), kk.state.facet(Tw), kk.view.viewport.from, kk.view.viewport.to);
        if (Rk == jk)
          for (let rk of this.gutters) rk.update(kk) && (Yk = !0);
        else {
          Yk = !0;
          let rk = [];
          for (let Yk of jk) {
            let jk = Rk.indexOf(Yk);
            jk < 0 ? rk.push(new Iw(this.view, Yk)) : (this.gutters[jk].update(kk), rk.push(this.gutters[jk]))
          }
          for (let kk of this.gutters) kk.dom.remove(), rk.indexOf(kk) < 0 && kk.destroy();
          for (let kk of rk) "after" == kk.config.side ? this.getDOMAfter().appendChild(kk.dom) : this.dom.appendChild(kk.dom);
          this.gutters = rk
        }
        return Yk
      }
      destroy() {
        for (let kk of this.gutters) kk.destroy();
        this.dom.remove(), this.domAfter && this.domAfter.remove()
      }
    }, {
      provide: kk => aY.scrollMargins.of((Rk => {
        let jk = Rk.plugin(kk);
        if (!jk || 0 == jk.gutters.length || !jk.fixed) return null;
        let rk = jk.dom.offsetWidth * Rk.scaleX,
          Yk = jk.domAfter ? jk.domAfter.offsetWidth * Rk.scaleX : 0;
        return Rk.textDirection == UR.LTR ? {
          left: rk,
          right: Yk
        } : {
          right: rk,
          left: Yk
        }
      }))
    });

    function Dw(kk) {
      return Array.isArray(kk) ? kk : [kk]
    }

    function bw(kk, Rk, jk) {
      for (; kk.value && kk.from <= jk;) kk.from == jk && Rk.push(kk.value), kk.next()
    }
    class Bw {
      constructor(kk, Rk, jk) {
        this.gutter = kk, this.height = jk, this.i = 0, this.cursor = rk.A.iter(kk.markers, Rk.from)
      }
      addElement(kk, Rk, jk) {
        let {
          gutter: rk
        } = this, Yk = (Rk.top - this.height) / kk.scaleY, Qk = Rk.height / kk.scaleY;
        if (this.i == rk.elements.length) {
          let Rk = new dw(kk, Qk, Yk, jk);
          rk.elements.push(Rk), rk.dom.appendChild(Rk.dom)
        } else rk.elements[this.i].update(kk, Qk, Yk, jk);
        this.height = Rk.bottom, this.i++
      }
      line(kk, Rk, jk) {
        let rk = [];
        bw(this.cursor, rk, Rk.from), jk.length && (rk = rk.concat(jk));
        let Yk = this.gutter.config.lineMarker(kk, Rk, rk);
        Yk && rk.unshift(Yk);
        let Qk = this.gutter;
        (0 != rk.length || Qk.config.renderEmptyElements) && this.addElement(kk, Rk, rk)
      }
      widget(kk, Rk) {
        let jk = this.gutter.config.widgetMarker(kk, Rk.widget, Rk),
          rk = jk ? [jk] : null;
        for (let Yk of kk.state.facet(yw)) {
          let jk = Yk(kk, Rk.widget, Rk);
          jk && (rk || (rk = [])).push(jk)
        }
        rk && this.addElement(kk, Rk, rk)
      }
      finish() {
        let kk = this.gutter;
        for (; kk.elements.length > this.i;) {
          let Rk = kk.elements.pop();
          kk.dom.removeChild(Rk.dom), Rk.destroy()
        }
      }
    }
    class Iw {
      constructor(kk, Rk) {
        this.view = kk, this.config = Rk, this.elements = [], this.spacer = null, this.dom = document.createElement("div"), this.dom.className = "cm-gutter" + (this.config.class ? " " + this.config.class : "");
        for (let jk in Rk.domEventHandlers) this.dom.addEventListener(jk, (rk => {
          let Yk, Qk = rk.target;
          if (Qk != this.dom && this.dom.contains(Qk)) {
            for (; Qk.parentNode != this.dom;) Qk = Qk.parentNode;
            let kk = Qk.getBoundingClientRect();
            Yk = (kk.top + kk.bottom) / 2
          } else Yk = rk.clientY;
          let wk = kk.lineBlockAtHeight(Yk - kk.documentTop);
          Rk.domEventHandlers[jk](kk, wk, rk) && rk.preventDefault()
        }));
        this.markers = Dw(Rk.markers(kk)), Rk.initialSpacer && (this.spacer = new dw(kk, 0, 0, [Rk.initialSpacer(kk)]), this.dom.appendChild(this.spacer.dom), this.spacer.dom.style.cssText += "visibility: hidden; pointer-events: none")
      }
      update(kk) {
        let Rk = this.markers;
        if (this.markers = Dw(this.config.markers(kk.view)), this.spacer && this.config.updateSpacer) {
          let Rk = this.config.updateSpacer(this.spacer.markers[0], kk);
          Rk != this.spacer.markers[0] && this.spacer.update(kk.view, 0, 0, [Rk])
        }
        let jk = kk.view.viewport;
        return !rk.A.eq(this.markers, Rk, jk.from, jk.to) || !!this.config.lineMarkerChange && this.config.lineMarkerChange(kk)
      }
      destroy() {
        for (let kk of this.elements) kk.destroy()
      }
    }
    class dw {
      constructor(kk, Rk, jk, rk) {
        this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement("div"), this.dom.className = "cm-gutterElement", this.update(kk, Rk, jk, rk)
      }
      update(kk, Rk, jk, rk) {
        this.height != Rk && (this.height = Rk, this.dom.style.height = Rk + "px"), this.above != jk && (this.dom.style.marginTop = (this.above = jk) ? jk + "px" : ""),
          function(kk, Rk) {
            if (kk.length != Rk.length) return !1;
            for (let jk = 0; jk < kk.length; jk++)
              if (!kk[jk].compare(Rk[jk])) return !1;
            return !0
          }(this.markers, rk) || this.setMarkers(kk, rk)
      }
      setMarkers(kk, Rk) {
        let jk = "cm-gutterElement",
          rk = this.dom.firstChild;
        for (let Yk = 0, Qk = 0;;) {
          let wk = Qk,
            Tk = Yk < Rk.length ? Rk[Yk++] : null,
            ck = !1;
          if (Tk) {
            let kk = Tk.elementClass;
            kk && (jk += " " + kk);
            for (let Rk = Qk; Rk < this.markers.length; Rk++)
              if (this.markers[Rk].compare(Tk)) {
                wk = Rk, ck = !0;
                break
              }
          } else wk = this.markers.length;
          for (; Qk < wk;) {
            let kk = this.markers[Qk++];
            if (kk.toDOM) {
              kk.destroy(rk);
              let Rk = rk.nextSibling;
              rk.remove(), rk = Rk
            }
          }
          if (!Tk) break;
          Tk.toDOM && (ck ? rk = rk.nextSibling : this.dom.insertBefore(Tk.toDOM(kk), rk)), ck && Qk++
        }
        this.dom.className = jk, this.markers = Rk
      }
      destroy() {
        this.setMarkers(null, [])
      }
    }
    const lw = rk.s.define(),
      Sw = rk.s.define(),
      qw = rk.s.define({
        combine: kk => (0, rk.T)(kk, {
          formatNumber: String,
          domEventHandlers: {}
        }, {
          domEventHandlers(kk, Rk) {
            let jk = Object.assign({}, kk);
            for (let rk in Rk) {
              let kk = jk[rk],
                Yk = Rk[rk];
              jk[rk] = kk ? (Rk, jk, rk) => kk(Rk, jk, rk) || Yk(Rk, jk, rk) : Yk
            }
            return jk
          }
        })
      });
    class nw extends ww {
      constructor(kk) {
        super(), this.number = kk
      }
      eq(kk) {
        return this.number == kk.number
      }
      toDOM() {
        return document.createTextNode(this.number)
      }
    }

    function Kw(kk, Rk) {
      return kk.state.facet(qw).formatNumber(Rk, kk.state)
    }
    const aw = Aw.compute([qw], (kk => ({
      class: "cm-lineNumbers",
      renderEmptyElements: !1,
      markers: kk => kk.state.facet(lw),
      lineMarker: (kk, Rk, jk) => jk.some((kk => kk.toDOM)) ? null : new nw(Kw(kk, kk.state.doc.lineAt(Rk.from).number)),
      widgetMarker: (kk, Rk, jk) => {
        for (let rk of kk.state.facet(Sw)) {
          let Yk = rk(kk, Rk, jk);
          if (Yk) return Yk
        }
        return null
      },
      lineMarkerChange: kk => kk.startState.facet(qw) != kk.state.facet(qw),
      initialSpacer: kk => new nw(Kw(kk, zw(kk.state.doc.lines))),
      updateSpacer(kk, Rk) {
        let jk = Kw(Rk.view, zw(Rk.view.state.doc.lines));
        return jk == kk.number ? kk : new nw(jk)
      },
      domEventHandlers: kk.facet(qw).domEventHandlers,
      side: "before"
    })));

    function pw() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [qw.of(kk), Gw(), aw]
    }

    function zw(kk) {
      let Rk = 9;
      for (; Rk < kk;) Rk = 10 * Rk + 9;
      return Rk
    }
    const Fw = new class extends ww {
        constructor() {
          super(...arguments), this.elementClass = "cm-activeLineGutter"
        }
      },
      Hw = Tw.compute(["selection"], (kk => {
        let Rk = [],
          jk = -1;
        for (let rk of kk.selection.AC) {
          let Yk = kk.doc.lineAt(rk.head).from;
          Yk > jk && (jk = Yk, Rk.push(Fw.range(Yk)))
        }
        return rk.A.of(Rk)
      }));

    function Zw() {
      return Hw
    }
  },
  55333: (kk, Rk, jk) => {
    jk.d(Rk, {
      B: () => Gk,
      d: () => rk,
      h: () => Ek,
      k: () => wk,
      m: () => Uk,
      q: () => yk,
      s: () => tk,
      v: () => xk,
      y: () => Xk
    });
    const rk = 1024;
    let Yk = 0;
    class Qk {
      constructor(kk, Rk) {
        this.from = kk, this.to = Rk
      }
    }
    class wk {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.id = Yk++, this.perNode = !!kk.perNode, this.deserialize = kk.deserialize || (() => {
          throw new Error("This node type doesn't define a deserialize function")
        }), this.combine = kk.combine || null
      }
      add(kk) {
        if (this.perNode) throw new RangeError("Can't add per-node props to node types");
        return "function" != typeof kk && (kk = yk.match(kk)), Rk => {
          let jk = kk(Rk);
          return void 0 === jk ? null : [this, jk]
        }
      }
    }
    wk.closedBy = new wk({
      deserialize: kk => kk.split(" ")
    }), wk.openedBy = new wk({
      deserialize: kk => kk.split(" ")
    }), wk.group = new wk({
      deserialize: kk => kk.split(" ")
    }), wk.isolate = new wk({
      deserialize: kk => {
        if (kk && "rtl" != kk && "ltr" != kk && "auto" != kk) throw new RangeError("Invalid value for isolate: " + kk);
        return kk || "auto"
      }
    }), wk.contextHash = new wk({
      perNode: !0
    }), wk.lookAhead = new wk({
      perNode: !0
    }), wk.mounted = new wk({
      perNode: !0
    });
    class Tk {
      constructor(kk, Rk, jk) {
        let rk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.tree = kk, this.overlay = Rk, this.parser = jk, this.bracketed = rk
      }
      static get(kk) {
        return kk && kk.props && kk.props[wk.mounted.id]
      }
    }
    const ck = Object.create(null);
    class yk {
      constructor(kk, Rk, jk) {
        let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.name = kk, this.props = Rk, this.id = jk, this.flags = rk
      }
      static define(kk) {
        let Rk = kk.props && kk.props.length ? Object.create(null) : ck,
          jk = (kk.top ? 1 : 0) | (kk.skipped ? 2 : 0) | (kk.error ? 4 : 0) | (null == kk.name ? 8 : 0),
          rk = new yk(kk.name || "", Rk, kk.id, jk);
        if (kk.props)
          for (let Yk of kk.props)
            if (Array.isArray(Yk) || (Yk = Yk(rk)), Yk) {
              if (Yk[0].perNode) throw new RangeError("Can't store a per-node prop on a node type");
              Rk[Yk[0].id] = Yk[1]
            } return rk
      }
      prop(kk) {
        return this.props[kk.id]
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
      is(kk) {
        if ("string" == typeof kk) {
          if (this.name == kk) return !0;
          let Rk = this.prop(wk.group);
          return !!Rk && Rk.indexOf(kk) > -1
        }
        return this.id == kk
      }
      static match(kk) {
        let Rk = Object.create(null);
        for (let jk in kk)
          for (let rk of jk.split(" ")) Rk[rk] = kk[jk];
        return kk => {
          for (let jk = kk.prop(wk.group), rk = -1; rk < (jk ? jk.length : 0); rk++) {
            let Yk = Rk[rk < 0 ? kk.name : jk[rk]];
            if (Yk) return Yk
          }
        }
      }
    }
    yk.none = new yk("", Object.create(null), 0, 8);
    class Uk {
      constructor(kk) {
        this.types = kk;
        for (let Rk = 0; Rk < kk.length; Rk++)
          if (kk[Rk].id != Rk) throw new RangeError("Node type ids should correspond to array positions when creating a node set")
      }
      extend() {
        let kk = [];
        for (var Rk = arguments.length, jk = new Array(Rk), rk = 0; rk < Rk; rk++) jk[rk] = arguments[rk];
        for (let Yk of this.types) {
          let Rk = null;
          for (let kk of jk) {
            let jk = kk(Yk);
            if (jk) {
              Rk || (Rk = Object.assign({}, Yk.props));
              let kk = jk[1],
                rk = jk[0];
              rk.combine && rk.id in Rk && (kk = rk.combine(Rk[rk.id], kk)), Rk[rk.id] = kk
            }
          }
          kk.push(Rk ? new yk(Yk.name, Rk, Yk.id, Yk.flags) : Yk)
        }
        return new Uk(kk)
      }
    }
    const Ak = new WeakMap,
      Ck = new WeakMap;
    var Ek;
    ! function(kk) {
      kk[kk.ExcludeBuffers = 1] = "ExcludeBuffers", kk[kk.IncludeAnonymous = 2] = "IncludeAnonymous", kk[kk.IgnoreMounts = 4] = "IgnoreMounts", kk[kk.IgnoreOverlays = 8] = "IgnoreOverlays", kk[kk.EnterBracketed = 16] = "EnterBracketed"
    }(Ek || (Ek = {}));
    class Gk {
      constructor(kk, Rk, jk, rk, Yk) {
        if (this.type = kk, this.children = Rk, this.positions = jk, this.length = rk, this.props = null, Yk && Yk.length) {
          this.props = Object.create(null);
          for (let [kk, Rk] of Yk) this.props["number" == typeof kk ? kk : kk.id] = Rk
        }
      }
      toString() {
        let kk = Tk.get(this);
        if (kk && !kk.overlay) return kk.tree.toString();
        let Rk = "";
        for (let jk of this.children) {
          let kk = jk.toString();
          kk && (Rk && (Rk += ","), Rk += kk)
        }
        return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (Rk.length ? "(" + Rk + ")" : "") : Rk
      }
      cursor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return new pk(this.topNode, kk)
      }
      cursorAt(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          jk = Ak.get(this) || this.topNode,
          rk = new pk(jk);
        return rk.moveTo(kk, Rk), Ak.set(this, rk._tree), rk
      }
      get topNode() {
        return new dk(this, 0, 0, null)
      }
      resolve(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          jk = Bk(Ak.get(this) || this.topNode, kk, Rk, !1);
        return Ak.set(this, jk), jk
      }
      resolveInner(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          jk = Bk(Ck.get(this) || this.topNode, kk, Rk, !0);
        return Ck.set(this, jk), jk
      }
      resolveStack(kk) {
        return function(kk, Rk, jk) {
          let rk = kk.resolveInner(Rk, jk),
            Yk = null;
          for (let Qk = rk instanceof dk ? rk : rk.context.parent; Qk; Qk = Qk.parent)
            if (Qk.index < 0) {
              let kk = Qk.parent;
              (Yk || (Yk = [rk])).push(kk.resolve(Rk, jk)), Qk = kk
            } else {
              let kk = Tk.get(Qk.tree);
              if (kk && kk.overlay && kk.overlay[0].from <= Rk && kk.overlay[kk.overlay.length - 1].to >= Rk) {
                let wk = new dk(kk.tree, kk.overlay[0].from + Qk.from, -1, Qk);
                (Yk || (Yk = [rk])).push(Bk(wk, Rk, jk, !1))
              }
            } return Yk ? Kk(Yk) : rk
        }(this, kk, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0)
      }
      iterate(kk) {
        let {
          enter: Rk,
          leave: jk,
          from: rk = 0,
          to: Yk = this.length
        } = kk, Qk = kk.mode || 0, wk = (Qk & Ek.IncludeAnonymous) > 0;
        for (let Tk = this.cursor(Qk | Ek.IncludeAnonymous);;) {
          let kk = !1;
          if (Tk.from <= Yk && Tk.to >= rk && (!wk && Tk.type.isAnonymous || !1 !== Rk(Tk))) {
            if (Tk.firstChild()) continue;
            kk = !0
          }
          for (; kk && jk && (wk || !Tk.type.isAnonymous) && jk(Tk), !Tk.nextSibling();) {
            if (!Tk.parent()) return;
            kk = !0
          }
        }
      }
      prop(kk) {
        return kk.perNode ? this.props ? this.props[kk.id] : void 0 : this.type.prop(kk)
      }
      get propValues() {
        let kk = [];
        if (this.props)
          for (let Rk in this.props) kk.push([+Rk, this.props[Rk]]);
        return kk
      }
      balance() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return this.children.length <= 8 ? this : Zk(yk.none, this.children, this.positions, 0, this.children.length, 0, this.length, ((kk, Rk, jk) => new Gk(this.type, kk, Rk, jk, this.propValues)), kk.makeTree || ((kk, Rk, jk) => new Gk(yk.none, kk, Rk, jk)))
      }
      static build(kk) {
        return function(kk) {
          var Rk;
          let {
            buffer: jk,
            nodeSet: Yk,
            maxBufferLength: Qk = rk,
            reused: Tk = [],
            minRepeatType: ck = Yk.types.length
          } = kk, yk = Array.isArray(jk) ? new Lk(jk, jk.length) : jk, Uk = Yk.types, Ak = 0, Ck = 0;

          function Ek(kk, Rk, jk, rk, wk, Gk) {
            let {
              id: Lk,
              start: qk,
              end: nk,
              size: Kk
            } = yk, ak = Ck, pk = Ak;
            if (Kk < 0) {
              if (yk.next(), -1 == Kk) {
                let Rk = Tk[Lk];
                return jk.push(Rk), void rk.push(qk - kk)
              }
              if (-3 == Kk) return void(Ak = Lk);
              if (-4 == Kk) return void(Ck = Lk);
              throw new RangeError(`Unrecognized record size: ${Kk}`)
            }
            let zk, Fk, Hk = Uk[Lk],
              tk = qk - kk;
            if (nk - qk <= Qk && (Fk = lk(yk.pos - Rk, wk))) {
              let Rk = new Uint16Array(Fk.size - Fk.skip),
                jk = yk.pos - Fk.size,
                rk = Rk.length;
              for (; yk.pos > jk;) rk = Sk(Fk.start, Rk, rk);
              zk = new Dk(Rk, nk - Fk.start, Yk), tk = Fk.start - kk
            } else {
              let kk = yk.pos - Kk;
              yk.next();
              let Rk = [],
                jk = [],
                rk = Lk >= ck ? Lk : -1,
                Yk = 0,
                wk = nk;
              for (; yk.pos > kk;) rk >= 0 && yk.id == rk && yk.size >= 0 ? (yk.end <= wk - Qk && (Ik(Rk, jk, qk, Yk, yk.end, wk, rk, ak, pk), Yk = Rk.length, wk = yk.end), yk.next()) : Gk > 2500 ? bk(qk, kk, Rk, jk) : Ek(qk, kk, Rk, jk, rk, Gk + 1);
              if (rk >= 0 && Yk > 0 && Yk < Rk.length && Ik(Rk, jk, qk, Yk, qk, wk, rk, ak, pk), Rk.reverse(), jk.reverse(), rk > -1 && Yk > 0) {
                let kk = Bk(Hk, pk);
                zk = Zk(Hk, Rk, jk, 0, Rk.length, 0, nk - qk, kk, kk)
              } else zk = dk(Hk, Rk, jk, nk - qk, ak - nk, pk)
            }
            jk.push(zk), rk.push(tk)
          }

          function bk(kk, Rk, jk, rk) {
            let wk = [],
              Tk = 0,
              ck = -1;
            for (; yk.pos > Rk;) {
              let {
                id: kk,
                start: Rk,
                end: jk,
                size: rk
              } = yk;
              if (rk > 4) yk.next();
              else {
                if (ck > -1 && Rk < ck) break;
                ck < 0 && (ck = jk - Qk), wk.push(kk, Rk, jk), Tk++, yk.next()
              }
            }
            if (Tk) {
              let Rk = new Uint16Array(4 * Tk),
                Qk = wk[wk.length - 2];
              for (let kk = wk.length - 3, jk = 0; kk >= 0; kk -= 3) Rk[jk++] = wk[kk], Rk[jk++] = wk[kk + 1] - Qk, Rk[jk++] = wk[kk + 2] - Qk, Rk[jk++] = jk;
              jk.push(new Dk(Rk, wk[2] - Qk, Yk)), rk.push(Qk - kk)
            }
          }

          function Bk(kk, Rk) {
            return (jk, rk, Yk) => {
              let Qk, Tk, ck = 0,
                yk = jk.length - 1;
              if (yk >= 0 && (Qk = jk[yk]) instanceof Gk) {
                if (!yk && Qk.type == kk && Qk.length == Yk) return Qk;
                (Tk = Qk.prop(wk.lookAhead)) && (ck = rk[yk] + Qk.length + Tk)
              }
              return dk(kk, jk, rk, Yk, ck, Rk)
            }
          }

          function Ik(kk, Rk, jk, rk, Qk, wk, Tk, ck, yk) {
            let Uk = [],
              Ak = [];
            for (; kk.length > rk;) Uk.push(kk.pop()), Ak.push(Rk.pop() + jk - Qk);
            kk.push(dk(Yk.types[Tk], Uk, Ak, wk - Qk, ck - wk, yk)), Rk.push(Qk - jk)
          }

          function dk(kk, Rk, jk, rk, Yk, Qk, Tk) {
            if (Qk) {
              let kk = [wk.contextHash, Qk];
              Tk = Tk ? [kk].concat(Tk) : [kk]
            }
            if (Yk > 25) {
              let kk = [wk.lookAhead, Yk];
              Tk = Tk ? [kk].concat(Tk) : [kk]
            }
            return new Gk(kk, Rk, jk, rk, Tk)
          }

          function lk(kk, Rk) {
            let jk = yk.fork(),
              rk = 0,
              Yk = 0,
              wk = 0,
              Tk = jk.end - Qk,
              Uk = {
                size: 0,
                start: 0,
                skip: 0
              };
            kk: for (let Qk = jk.pos - kk; jk.pos > Qk;) {
              let kk = jk.size;
              if (jk.id == Rk && kk >= 0) {
                Uk.size = rk, Uk.start = Yk, Uk.skip = wk, wk += 4, rk += 4, jk.next();
                continue
              }
              let yk = jk.pos - kk;
              if (kk < 0 || yk < Qk || jk.start < Tk) break;
              let Ak = jk.id >= ck ? 4 : 0,
                Ck = jk.start;
              for (jk.next(); jk.pos > yk;) {
                if (jk.size < 0) {
                  if (-3 != jk.size && -4 != jk.size) break kk;
                  Ak += 4
                } else jk.id >= ck && (Ak += 4);
                jk.next()
              }
              Yk = Ck, rk += kk, wk += Ak
            }
            return (Rk < 0 || rk == kk) && (Uk.size = rk, Uk.start = Yk, Uk.skip = wk), Uk.size > 4 ? Uk : void 0
          }

          function Sk(kk, Rk, jk) {
            let {
              id: rk,
              start: Yk,
              end: Qk,
              size: wk
            } = yk;
            if (yk.next(), wk >= 0 && rk < ck) {
              let Tk = jk;
              if (wk > 4) {
                let rk = yk.pos - (wk - 4);
                for (; yk.pos > rk;) jk = Sk(kk, Rk, jk)
              }
              Rk[--jk] = Tk, Rk[--jk] = Qk - kk, Rk[--jk] = Yk - kk, Rk[--jk] = rk
            } else - 3 == wk ? Ak = rk : -4 == wk && (Ck = rk);
            return jk
          }
          let qk = [],
            nk = [];
          for (; yk.pos > 0;) Ek(kk.start || 0, kk.bufferStart || 0, qk, nk, -1, 0);
          let Kk = null !== (Rk = kk.length) && void 0 !== Rk ? Rk : qk.length ? nk[0] + qk[0].length : 0;
          return new Gk(Uk[kk.topID], qk.reverse(), nk.reverse(), Kk)
        }(kk)
      }
    }
    Gk.empty = new Gk(yk.none, [], [], 0);
    class Lk {
      constructor(kk, Rk) {
        this.buffer = kk, this.index = Rk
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
        return new Lk(this.buffer, this.index)
      }
    }
    class Dk {
      constructor(kk, Rk, jk) {
        this.buffer = kk, this.length = Rk, this.set = jk
      }
      get type() {
        return yk.none
      }
      toString() {
        let kk = [];
        for (let Rk = 0; Rk < this.buffer.length;) kk.push(this.childString(Rk)), Rk = this.buffer[Rk + 3];
        return kk.join(",")
      }
      childString(kk) {
        let Rk = this.buffer[kk],
          jk = this.buffer[kk + 3],
          rk = this.set.types[Rk],
          Yk = rk.name;
        if (/\W/.test(Yk) && !rk.isError && (Yk = JSON.stringify(Yk)), jk == (kk += 4)) return Yk;
        let Qk = [];
        for (; kk < jk;) Qk.push(this.childString(kk)), kk = this.buffer[kk + 3];
        return Yk + "(" + Qk.join(",") + ")"
      }
      findChild(kk, Rk, jk, rk, Yk) {
        let {
          buffer: Qk
        } = this, wk = -1;
        for (let Tk = kk; Tk != Rk && !(bk(Yk, rk, Qk[Tk + 1], Qk[Tk + 2]) && (wk = Tk, jk > 0)); Tk = Qk[Tk + 3]);
        return wk
      }
      slice(kk, Rk, jk) {
        let rk = this.buffer,
          Yk = new Uint16Array(Rk - kk),
          Qk = 0;
        for (let wk = kk, Tk = 0; wk < Rk;) {
          Yk[Tk++] = rk[wk++], Yk[Tk++] = rk[wk++] - jk;
          let Rk = Yk[Tk++] = rk[wk++] - jk;
          Yk[Tk++] = rk[wk++] - kk, Qk = Math.max(Qk, Rk)
        }
        return new Dk(Yk, Qk, this.set)
      }
    }

    function bk(kk, Rk, jk, rk) {
      switch (kk) {
        case -2:
          return jk < Rk;
        case -1:
          return rk >= Rk && jk < Rk;
        case 0:
          return jk < Rk && rk > Rk;
        case 1:
          return jk <= Rk && rk > Rk;
        case 2:
          return rk > Rk;
        case 4:
          return !0
      }
    }

    function Bk(kk, Rk, jk, rk) {
      for (var Yk; kk.from == kk.to || (jk < 1 ? kk.from >= Rk : kk.from > Rk) || (jk > -1 ? kk.to <= Rk : kk.to < Rk);) {
        let Rk = !rk && kk instanceof dk && kk.index < 0 ? null : kk.parent;
        if (!Rk) return kk;
        kk = Rk
      }
      let Qk = rk ? 0 : Ek.IgnoreOverlays;
      if (rk)
        for (let wk = kk, Tk = wk.parent; Tk; wk = Tk, Tk = wk.parent) wk instanceof dk && wk.index < 0 && (null === (Yk = Tk.enter(Rk, jk, Qk)) || void 0 === Yk ? void 0 : Yk.from) != wk.from && (kk = Tk);
      for (;;) {
        let rk = kk.enter(Rk, jk, Qk);
        if (!rk) return kk;
        kk = rk
      }
    }
    class Ik {
      cursor() {
        return new pk(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)
      }
      getChild(kk) {
        let Rk = lk(this, kk, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null);
        return Rk.length ? Rk[0] : null
      }
      getChildren(kk) {
        return lk(this, kk, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
      }
      resolve(kk) {
        return Bk(this, kk, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !1)
      }
      resolveInner(kk) {
        return Bk(this, kk, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !0)
      }
      matchContext(kk) {
        return Sk(this.parent, kk)
      }
      enterUnfinishedNodesBefore(kk) {
        let Rk = this.childBefore(kk),
          jk = this;
        for (; Rk;) {
          let kk = Rk.lastChild;
          if (!kk || kk.to != Rk.to) break;
          kk.type.isError && kk.from == kk.to ? (jk = Rk, Rk = kk.prevSibling) : Rk = kk
        }
        return jk
      }
      get node() {
        return this
      }
      get next() {
        return this.parent
      }
    }
    class dk extends Ik {
      constructor(kk, Rk, jk, rk) {
        super(), this._tree = kk, this.from = Rk, this.index = jk, this._parent = rk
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
      nextChild(kk, Rk, jk, rk) {
        let Yk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        for (let Qk = this;;) {
          for (let {
              children: wk,
              positions: ck
            } = Qk._tree, yk = Rk > 0 ? wk.length : -1; kk != yk; kk += Rk) {
            let yk, Uk = wk[kk],
              Ak = ck[kk] + Qk.from;
            if (Yk & Ek.EnterBracketed && Uk instanceof Gk && (yk = Tk.get(Uk)) && !yk.overlay && yk.bracketed && jk >= Ak && jk <= Ak + Uk.length || bk(rk, jk, Ak, Ak + Uk.length))
              if (Uk instanceof Dk) {
                if (Yk & Ek.ExcludeBuffers) continue;
                let wk = Uk.findChild(0, Uk.buffer.length, Rk, jk - Ak, rk);
                if (wk > -1) return new nk(new qk(Qk, Uk, kk, Ak), null, wk)
              } else if (Yk & Ek.IncludeAnonymous || !Uk.type.isAnonymous || zk(Uk)) {
              let wk;
              if (!(Yk & Ek.IgnoreMounts) && (wk = Tk.get(Uk)) && !wk.overlay) return new dk(wk.tree, Ak, kk, Qk);
              let ck = new dk(Uk, Ak, kk, Qk);
              return Yk & Ek.IncludeAnonymous || !ck.type.isAnonymous ? ck : ck.nextChild(Rk < 0 ? Uk.children.length - 1 : 0, Rk, jk, rk, Yk)
            }
          }
          if (Yk & Ek.IncludeAnonymous || !Qk.type.isAnonymous) return null;
          if (kk = Qk.index >= 0 ? Qk.index + Rk : Rk < 0 ? -1 : Qk._parent._tree.children.length, Qk = Qk._parent, !Qk) return null
        }
      }
      get firstChild() {
        return this.nextChild(0, 1, 0, 4)
      }
      get lastChild() {
        return this.nextChild(this._tree.children.length - 1, -1, 0, 4)
      }
      childAfter(kk) {
        return this.nextChild(0, 1, kk, 2)
      }
      childBefore(kk) {
        return this.nextChild(this._tree.children.length - 1, -1, kk, -2)
      }
      prop(kk) {
        return this._tree.prop(kk)
      }
      enter(kk, Rk) {
        let jk, rk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (!(rk & Ek.IgnoreOverlays) && (jk = Tk.get(this._tree)) && jk.overlay) {
          let Yk = kk - this.from,
            Qk = rk & Ek.EnterBracketed && jk.bracketed;
          for (let {
              from: kk,
              to: rk
            }
            of jk.overlay)
            if ((Rk > 0 || Qk ? kk <= Yk : kk < Yk) && (Rk < 0 || Qk ? rk >= Yk : rk > Yk)) return new dk(jk.tree, jk.overlay[0].from + this.from, -1, this)
        }
        return this.nextChild(0, 1, kk, Rk, rk)
      }
      nextSignificantParent() {
        let kk = this;
        for (; kk.type.isAnonymous && kk._parent;) kk = kk._parent;
        return kk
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

    function lk(kk, Rk, jk, rk) {
      let Yk = kk.cursor(),
        Qk = [];
      if (!Yk.firstChild()) return Qk;
      if (null != jk)
        for (let wk = !1; !wk;)
          if (wk = Yk.type.is(jk), !Yk.nextSibling()) return Qk;
      for (;;) {
        if (null != rk && Yk.type.is(rk)) return Qk;
        if (Yk.type.is(Rk) && Qk.push(Yk.node), !Yk.nextSibling()) return null == rk ? Qk : []
      }
    }

    function Sk(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Rk.length - 1;
      for (let rk = kk; jk >= 0; rk = rk.parent) {
        if (!rk) return !1;
        if (!rk.type.isAnonymous) {
          if (Rk[jk] && Rk[jk] != rk.name) return !1;
          jk--
        }
      }
      return !0
    }
    class qk {
      constructor(kk, Rk, jk, rk) {
        this.parent = kk, this.buffer = Rk, this.index = jk, this.start = rk
      }
    }
    class nk extends Ik {
      get name() {
        return this.type.name
      }
      get from() {
        return this.context.start + this.context.buffer.buffer[this.index + 1]
      }
      get to() {
        return this.context.start + this.context.buffer.buffer[this.index + 2]
      }
      constructor(kk, Rk, jk) {
        super(), this.context = kk, this._parent = Rk, this.index = jk, this.type = kk.buffer.set.types[kk.buffer.buffer[jk]]
      }
      child(kk, Rk, jk) {
        let {
          buffer: rk
        } = this.context, Yk = rk.findChild(this.index + 4, rk.buffer[this.index + 3], kk, Rk - this.context.start, jk);
        return Yk < 0 ? null : new nk(this.context, this, Yk)
      }
      get firstChild() {
        return this.child(1, 0, 4)
      }
      get lastChild() {
        return this.child(-1, 0, 4)
      }
      childAfter(kk) {
        return this.child(1, kk, 2)
      }
      childBefore(kk) {
        return this.child(-1, kk, -2)
      }
      prop(kk) {
        return this.type.prop(kk)
      }
      enter(kk, Rk) {
        if ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0) & Ek.ExcludeBuffers) return null;
        let {
          buffer: jk
        } = this.context, rk = jk.findChild(this.index + 4, jk.buffer[this.index + 3], Rk > 0 ? 1 : -1, kk - this.context.start, Rk);
        return rk < 0 ? null : new nk(this.context, this, rk)
      }
      get parent() {
        return this._parent || this.context.parent.nextSignificantParent()
      }
      externalSibling(kk) {
        return this._parent ? null : this.context.parent.nextChild(this.context.index + kk, kk, 0, 4)
      }
      get nextSibling() {
        let {
          buffer: kk
        } = this.context, Rk = kk.buffer[this.index + 3];
        return Rk < (this._parent ? kk.buffer[this._parent.index + 3] : kk.buffer.length) ? new nk(this.context, this._parent, Rk) : this.externalSibling(1)
      }
      get prevSibling() {
        let {
          buffer: kk
        } = this.context, Rk = this._parent ? this._parent.index + 4 : 0;
        return this.index == Rk ? this.externalSibling(-1) : new nk(this.context, this._parent, kk.findChild(Rk, this.index, -1, 0, 4))
      }
      get tree() {
        return null
      }
      toTree() {
        let kk = [],
          Rk = [],
          {
            buffer: jk
          } = this.context,
          rk = this.index + 4,
          Yk = jk.buffer[this.index + 3];
        if (Yk > rk) {
          let Qk = jk.buffer[this.index + 1];
          kk.push(jk.slice(rk, Yk, Qk)), Rk.push(0)
        }
        return new Gk(this.type, kk, Rk, this.to - this.from)
      }
      toString() {
        return this.context.buffer.childString(this.index)
      }
    }

    function Kk(kk) {
      if (!kk.length) return null;
      let Rk = 0,
        jk = kk[0];
      for (let Qk = 1; Qk < kk.length; Qk++) {
        let rk = kk[Qk];
        (rk.from > jk.from || rk.to < jk.to) && (jk = rk, Rk = Qk)
      }
      let rk = jk instanceof dk && jk.index < 0 ? null : jk.parent,
        Yk = kk.slice();
      return rk ? Yk[Rk] = rk : Yk.splice(Rk, 1), new ak(Yk, jk)
    }
    class ak {
      constructor(kk, Rk) {
        this.heads = kk, this.node = Rk
      }
      get next() {
        return Kk(this.heads)
      }
    }
    class pk {
      get name() {
        return this.type.name
      }
      constructor(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = Rk & ~Ek.EnterBracketed, kk instanceof dk) this.yieldNode(kk);
        else {
          this._tree = kk.context.parent, this.buffer = kk.context;
          for (let Rk = kk._parent; Rk; Rk = Rk._parent) this.stack.unshift(Rk.index);
          this.bufferNode = kk, this.yieldBuf(kk.index)
        }
      }
      yieldNode(kk) {
        return !!kk && (this._tree = kk, this.type = kk.type, this.from = kk.from, this.to = kk.to, !0)
      }
      yieldBuf(kk, Rk) {
        this.index = kk;
        let {
          start: jk,
          buffer: rk
        } = this.buffer;
        return this.type = Rk || rk.set.types[rk.buffer[kk]], this.from = jk + rk.buffer[kk + 1], this.to = jk + rk.buffer[kk + 2], !0
      }
      yield(kk) {
        return !!kk && (kk instanceof dk ? (this.buffer = null, this.yieldNode(kk)) : (this.buffer = kk.context, this.yieldBuf(kk.index, kk.type)))
      }
      toString() {
        return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString()
      }
      enterChild(kk, Rk, jk) {
        if (!this.buffer) return this.yield(this._tree.nextChild(kk < 0 ? this._tree._tree.children.length - 1 : 0, kk, Rk, jk, this.mode));
        let {
          buffer: rk
        } = this.buffer, Yk = rk.findChild(this.index + 4, rk.buffer[this.index + 3], kk, Rk - this.buffer.start, jk);
        return !(Yk < 0) && (this.stack.push(this.index), this.yieldBuf(Yk))
      }
      firstChild() {
        return this.enterChild(1, 0, 4)
      }
      lastChild() {
        return this.enterChild(-1, 0, 4)
      }
      childAfter(kk) {
        return this.enterChild(1, kk, 2)
      }
      childBefore(kk) {
        return this.enterChild(-1, kk, -2)
      }
      enter(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.mode;
        return this.buffer ? !(jk & Ek.ExcludeBuffers) && this.enterChild(1, kk, Rk) : this.yield(this._tree.enter(kk, Rk, jk))
      }
      parent() {
        if (!this.buffer) return this.yieldNode(this.mode & Ek.IncludeAnonymous ? this._tree._parent : this._tree.parent);
        if (this.stack.length) return this.yieldBuf(this.stack.pop());
        let kk = this.mode & Ek.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
        return this.buffer = null, this.yieldNode(kk)
      }
      sibling(kk) {
        if (!this.buffer) return !!this._tree._parent && this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + kk, kk, 0, 4, this.mode));
        let {
          buffer: Rk
        } = this.buffer, jk = this.stack.length - 1;
        if (kk < 0) {
          let kk = jk < 0 ? 0 : this.stack[jk] + 4;
          if (this.index != kk) return this.yieldBuf(Rk.findChild(kk, this.index, -1, 0, 4))
        } else {
          let kk = Rk.buffer[this.index + 3];
          if (kk < (jk < 0 ? Rk.buffer.length : Rk.buffer[this.stack[jk] + 3])) return this.yieldBuf(kk)
        }
        return jk < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + kk, kk, 0, 4, this.mode))
      }
      nextSibling() {
        return this.sibling(1)
      }
      prevSibling() {
        return this.sibling(-1)
      }
      atLastNode(kk) {
        let Rk, jk, {
          buffer: rk
        } = this;
        if (rk) {
          if (kk > 0) {
            if (this.index < rk.buffer.buffer.length) return !1
          } else
            for (let kk = 0; kk < this.index; kk++)
              if (rk.buffer.buffer[kk + 3] < this.index) return !1;
          ({
            index: Rk,
            parent: jk
          } = rk)
        } else({
          index: Rk,
          _parent: jk
        } = this._tree);
        for (; jk;
          ({
            index: Rk,
            _parent: jk
          } = jk))
          if (Rk > -1)
            for (let rk = Rk + kk, Yk = kk < 0 ? -1 : jk._tree.children.length; rk != Yk; rk += kk) {
              let kk = jk._tree.children[rk];
              if (this.mode & Ek.IncludeAnonymous || kk instanceof Dk || !kk.type.isAnonymous || zk(kk)) return !1
            }
        return !0
      }
      move(kk, Rk) {
        if (Rk && this.enterChild(kk, 0, 4)) return !0;
        for (;;) {
          if (this.sibling(kk)) return !0;
          if (this.atLastNode(kk) || !this.parent()) return !1
        }
      }
      next() {
        let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(1, kk)
      }
      prev() {
        let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(-1, kk)
      }
      moveTo(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        for (;
          (this.from == this.to || (Rk < 1 ? this.from >= kk : this.from > kk) || (Rk > -1 ? this.to <= kk : this.to < kk)) && this.parent(););
        for (; this.enterChild(1, kk, Rk););
        return this
      }
      get node() {
        if (!this.buffer) return this._tree;
        let kk = this.bufferNode,
          Rk = null,
          jk = 0;
        if (kk && kk.context == this.buffer) kk: for (let rk = this.index, Yk = this.stack.length; Yk >= 0;) {
          for (let Qk = kk; Qk; Qk = Qk._parent)
            if (Qk.index == rk) {
              if (rk == this.index) return Qk;
              Rk = Qk, jk = Yk + 1;
              break kk
            } rk = this.stack[--Yk]
        }
        for (let rk = jk; rk < this.stack.length; rk++) Rk = new nk(this.buffer, Rk, this.stack[rk]);
        return this.bufferNode = new nk(this.buffer, Rk, this.index)
      }
      get tree() {
        return this.buffer ? null : this._tree._tree
      }
      iterate(kk, Rk) {
        for (let jk = 0;;) {
          let rk = !1;
          if (this.type.isAnonymous || !1 !== kk(this)) {
            if (this.firstChild()) {
              jk++;
              continue
            }
            this.type.isAnonymous || (rk = !0)
          }
          for (;;) {
            if (rk && Rk && Rk(this), rk = this.type.isAnonymous, !jk) return;
            if (this.nextSibling()) break;
            this.parent(), jk--, rk = !0
          }
        }
      }
      matchContext(kk) {
        if (!this.buffer) return Sk(this.node.parent, kk);
        let {
          buffer: Rk
        } = this.buffer, {
          types: jk
        } = Rk.set;
        for (let rk = kk.length - 1, Yk = this.stack.length - 1; rk >= 0; Yk--) {
          if (Yk < 0) return Sk(this._tree, kk, rk);
          let Qk = jk[Rk.buffer[this.stack[Yk]]];
          if (!Qk.isAnonymous) {
            if (kk[rk] && kk[rk] != Qk.name) return !1;
            rk--
          }
        }
        return !0
      }
    }

    function zk(kk) {
      return kk.children.some((kk => kk instanceof Dk || !kk.type.isAnonymous || zk(kk)))
    }
    const Fk = new WeakMap;

    function Hk(kk, Rk) {
      if (!kk.isAnonymous || Rk instanceof Dk || Rk.type != kk) return 1;
      let jk = Fk.get(Rk);
      if (null == jk) {
        jk = 1;
        for (let rk of Rk.children) {
          if (rk.type != kk || !(rk instanceof Gk)) {
            jk = 1;
            break
          }
          jk += Hk(kk, rk)
        }
        Fk.set(Rk, jk)
      }
      return jk
    }

    function Zk(kk, Rk, jk, rk, Yk, Qk, wk, Tk, ck) {
      let yk = 0;
      for (let Ek = rk; Ek < Yk; Ek++) yk += Hk(kk, Rk[Ek]);
      let Uk = Math.ceil(1.5 * yk / 8),
        Ak = [],
        Ck = [];
      return function Rk(jk, rk, Yk, wk, Tk) {
        for (let yk = Yk; yk < wk;) {
          let Yk = yk,
            Ek = rk[yk],
            Gk = Hk(kk, jk[yk]);
          for (yk++; yk < wk; yk++) {
            let Rk = Hk(kk, jk[yk]);
            if (Gk + Rk >= Uk) break;
            Gk += Rk
          }
          if (yk == Yk + 1) {
            if (Gk > Uk) {
              let kk = jk[Yk];
              Rk(kk.children, kk.positions, 0, kk.children.length, rk[Yk] + Tk);
              continue
            }
            Ak.push(jk[Yk])
          } else {
            let Rk = rk[yk - 1] + jk[yk - 1].length - Ek;
            Ak.push(Zk(kk, jk, rk, Yk, yk, Ek, Rk, null, ck))
          }
          Ck.push(Ek + Tk - Qk)
        }
      }(Rk, jk, rk, Yk, 0), (Tk || ck)(Ak, Ck, wk)
    }
    class tk {
      constructor() {
        this.map = new WeakMap
      }
      setBuffer(kk, Rk, jk) {
        let rk = this.map.get(kk);
        rk || this.map.set(kk, rk = new Map), rk.set(Rk, jk)
      }
      getBuffer(kk, Rk) {
        let jk = this.map.get(kk);
        return jk && jk.get(Rk)
      }
      set(kk, Rk) {
        kk instanceof nk ? this.setBuffer(kk.context.buffer, kk.index, Rk) : kk instanceof dk && this.map.set(kk.tree, Rk)
      }
      get(kk) {
        return kk instanceof nk ? this.getBuffer(kk.context.buffer, kk.index) : kk instanceof dk ? this.map.get(kk.tree) : void 0
      }
      cursorSet(kk, Rk) {
        kk.buffer ? this.setBuffer(kk.buffer.buffer, kk.index, Rk) : this.map.set(kk.tree, Rk)
      }
      cursorGet(kk) {
        return kk.buffer ? this.getBuffer(kk.buffer.buffer, kk.index) : this.map.get(kk.tree)
      }
    }
    class Xk {
      constructor(kk, Rk, jk, rk) {
        let Yk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Qk = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.from = kk, this.to = Rk, this.tree = jk, this.offset = rk, this.open = (Yk ? 1 : 0) | (Qk ? 2 : 0)
      }
      get openStart() {
        return (1 & this.open) > 0
      }
      get openEnd() {
        return (2 & this.open) > 0
      }
      static addTree(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          jk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          rk = [new Xk(0, kk.length, kk, 0, !1, jk)];
        for (let Yk of Rk) Yk.to > kk.length && rk.push(Yk);
        return rk
      }
      static applyChanges(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 128;
        if (!Rk.length) return kk;
        let rk = [],
          Yk = 1,
          Qk = kk.length ? kk[0] : null;
        for (let wk = 0, Tk = 0, ck = 0;; wk++) {
          let yk = wk < Rk.length ? Rk[wk] : null,
            Uk = yk ? yk.fromA : 1e9;
          if (Uk - Tk >= jk)
            for (; Qk && Qk.from < Uk;) {
              let Rk = Qk;
              if (Tk >= Rk.from || Uk <= Rk.to || ck) {
                let kk = Math.max(Rk.from, Tk) - ck,
                  jk = Math.min(Rk.to, Uk) - ck;
                Rk = kk >= jk ? null : new Xk(kk, jk, Rk.tree, Rk.offset + ck, wk > 0, !!yk)
              }
              if (Rk && rk.push(Rk), Qk.to > Uk) break;
              Qk = Yk < kk.length ? kk[Yk++] : null
            }
          if (!yk) break;
          Tk = yk.toA, ck = yk.toA - yk.toB
        }
        return rk
      }
    }
    class xk {
      startParse(kk, Rk, jk) {
        return "string" == typeof kk && (kk = new Jk(kk)), jk = jk ? jk.length ? jk.map((kk => new Qk(kk.from, kk.to))) : [new Qk(0, 0)] : [new Qk(0, kk.length)], this.createParse(kk, Rk || [], jk)
      }
      parse(kk, Rk, jk) {
        let rk = this.startParse(kk, Rk, jk);
        for (;;) {
          let kk = rk.advance();
          if (kk) return kk
        }
      }
    }
    class Jk {
      constructor(kk) {
        this.string = kk
      }
      get length() {
        return this.string.length
      }
      chunk(kk) {
        return this.string.slice(kk)
      }
      get lineChunks() {
        return !1
      }
      read(kk, Rk) {
        return this.string.slice(kk, Rk)
      }
    }
    new wk({
      perNode: !0
    })
  },
  55336: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Ck,
      d: () => ck,
      g: () => Ak,
      k: () => Fk
    });
    var rk = jk(55333);
    let Yk = 0;
    class Qk {
      constructor(kk, Rk, jk, rk) {
        this.name = kk, this.set = Rk, this.base = jk, this.modified = rk, this.id = Yk++
      }
      toString() {
        let {
          name: kk
        } = this;
        for (let Rk of this.modified) Rk.name && (kk = `${Rk.name}(${kk})`);
        return kk
      }
      static define(kk, Rk) {
        let jk = "string" == typeof kk ? kk : "?";
        if (kk instanceof Qk && (Rk = kk), null === Rk || void 0 === Rk ? void 0 : Rk.base) throw new Error("Can not derive from a modified tag");
        let rk = new Qk(jk, [], null, []);
        if (rk.set.push(rk), Rk)
          for (let Yk of Rk.set) rk.set.push(Yk);
        return rk
      }
      static defineModifier(kk) {
        let Rk = new Tk(kk);
        return kk => kk.modified.indexOf(Rk) > -1 ? kk : Tk.get(kk.base || kk, kk.modified.concat(Rk).sort(((kk, Rk) => kk.id - Rk.id)))
      }
    }
    let wk = 0;
    class Tk {
      constructor(kk) {
        this.name = kk, this.instances = [], this.id = wk++
      }
      static get(kk, Rk) {
        if (!Rk.length) return kk;
        let jk = Rk[0].instances.find((jk => {
          return jk.base == kk && (rk = Rk, Yk = jk.modified, rk.length == Yk.length && rk.every(((kk, Rk) => kk == Yk[Rk])));
          var rk, Yk
        }));
        if (jk) return jk;
        let rk = [],
          Yk = new Qk(kk.name, rk, kk, Rk);
        for (let Qk of Rk) Qk.instances.push(Yk);
        let wk = function(kk) {
          let Rk = [
            []
          ];
          for (let jk = 0; jk < kk.length; jk++)
            for (let rk = 0, Yk = Rk.length; rk < Yk; rk++) Rk.push(Rk[rk].concat(kk[jk]));
          return Rk.sort(((kk, Rk) => Rk.length - kk.length))
        }(Rk);
        for (let Qk of kk.set)
          if (!Qk.modified.length)
            for (let kk of wk) rk.push(Tk.get(Qk, kk));
        return Yk
      }
    }

    function ck(kk) {
      let Rk = Object.create(null);
      for (let jk in kk) {
        let rk = kk[jk];
        Array.isArray(rk) || (rk = [rk]);
        for (let kk of jk.split(" "))
          if (kk) {
            let jk = [],
              Yk = 2,
              Qk = kk;
            for (let Rk = 0;;) {
              if ("..." == Qk && Rk > 0 && Rk + 3 == kk.length) {
                Yk = 1;
                break
              }
              let rk = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(Qk);
              if (!rk) throw new RangeError("Invalid path: " + kk);
              if (jk.push("*" == rk[0] ? "" : '"' == rk[0][0] ? JSON.parse(rk[0]) : rk[0]), Rk += rk[0].length, Rk == kk.length) break;
              let wk = kk[Rk++];
              if (Rk == kk.length && "!" == wk) {
                Yk = 0;
                break
              }
              if ("/" != wk) throw new RangeError("Invalid path: " + kk);
              Qk = kk.slice(Rk)
            }
            let wk = jk.length - 1,
              Tk = jk[wk];
            if (!Tk) throw new RangeError("Invalid path: " + kk);
            let ck = new Uk(rk, Yk, wk > 0 ? jk.slice(0, wk) : null);
            Rk[Tk] = ck.sort(Rk[Tk])
          }
      }
      return yk.add(Rk)
    }
    const yk = new rk.k({
      combine(kk, Rk) {
        let jk, rk, Yk;
        for (; kk || Rk;) {
          if (!kk || Rk && kk.depth >= Rk.depth ? (Yk = Rk, Rk = Rk.next) : (Yk = kk, kk = kk.next), jk && jk.mode == Yk.mode && !Yk.context && !jk.context) continue;
          let Qk = new Uk(Yk.tags, Yk.mode, Yk.context);
          jk ? jk.next = Qk : rk = Qk, jk = Qk
        }
        return rk
      }
    });
    class Uk {
      constructor(kk, Rk, jk, rk) {
        this.tags = kk, this.mode = Rk, this.context = jk, this.next = rk
      }
      get opaque() {
        return 0 == this.mode
      }
      get inherit() {
        return 1 == this.mode
      }
      sort(kk) {
        return !kk || kk.depth < this.depth ? (this.next = kk, this) : (kk.next = this.sort(kk.next), kk)
      }
      get depth() {
        return this.context ? this.context.length : 0
      }
    }

    function Ak(kk, Rk) {
      let jk = Object.create(null);
      for (let Qk of kk)
        if (Array.isArray(Qk.tag))
          for (let kk of Qk.tag) jk[kk.id] = Qk.class;
        else jk[Qk.tag.id] = Qk.class;
      let {
        scope: rk,
        all: Yk = null
      } = Rk || {};
      return {
        style: kk => {
          let Rk = Yk;
          for (let rk of kk)
            for (let kk of rk.set) {
              let rk = jk[kk.id];
              if (rk) {
                Rk = Rk ? Rk + " " + rk : rk;
                break
              }
            }
          return Rk
        },
        scope: rk
      }
    }

    function Ck(kk, Rk, jk) {
      let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Yk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : kk.length,
        Qk = new Ek(rk, Array.isArray(Rk) ? Rk : [Rk], jk);
      Qk.highlightRange(kk.cursor(), rk, Yk, "", Qk.highlighters), Qk.flush(Yk)
    }
    Uk.empty = new Uk([], 2, null);
    class Ek {
      constructor(kk, Rk, jk) {
        this.at = kk, this.highlighters = Rk, this.span = jk, this.class = ""
      }
      startSpan(kk, Rk) {
        Rk != this.class && (this.flush(kk), kk > this.at && (this.at = kk), this.class = Rk)
      }
      flush(kk) {
        kk > this.at && this.class && this.span(this.at, kk, this.class)
      }
      highlightRange(kk, Rk, jk, Yk, Qk) {
        let {
          type: wk,
          from: Tk,
          to: ck
        } = kk;
        if (Tk >= jk || ck <= Rk) return;
        wk.isTop && (Qk = this.highlighters.filter((kk => !kk.scope || kk.scope(wk))));
        let Ak = Yk,
          Ck = function(kk) {
            let Rk = kk.type.prop(yk);
            for (; Rk && Rk.context && !kk.matchContext(Rk.context);) Rk = Rk.next;
            return Rk || null
          }(kk) || Uk.empty,
          Ek = function(kk, Rk) {
            let jk = null;
            for (let rk of kk) {
              let kk = rk.style(Rk);
              kk && (jk = jk ? jk + " " + kk : kk)
            }
            return jk
          }(Qk, Ck.tags);
        if (Ek && (Ak && (Ak += " "), Ak += Ek, 1 == Ck.mode && (Yk += (Yk ? " " : "") + Ek)), this.startSpan(Math.max(Rk, Tk), Ak), Ck.opaque) return;
        let Gk = kk.tree && kk.tree.prop(rk.k.mounted);
        if (Gk && Gk.overlay) {
          let rk = kk.node.enter(Gk.overlay[0].from + Tk, 1),
            wk = this.highlighters.filter((kk => !kk.scope || kk.scope(Gk.tree.type))),
            yk = kk.firstChild();
          for (let Uk = 0, Ck = Tk;; Uk++) {
            let Ek = Uk < Gk.overlay.length ? Gk.overlay[Uk] : null,
              Lk = Ek ? Ek.from + Tk : ck,
              Dk = Math.max(Rk, Ck),
              bk = Math.min(jk, Lk);
            if (Dk < bk && yk)
              for (; kk.from < bk && (this.highlightRange(kk, Dk, bk, Yk, Qk), this.startSpan(Math.min(bk, kk.to), Ak), !(kk.to >= Lk) && kk.nextSibling()););
            if (!Ek || Lk > jk) break;
            Ck = Ek.to + Tk, Ck > Rk && (this.highlightRange(rk.cursor(), Math.max(Rk, Ek.from + Tk), Math.min(jk, Ck), "", wk), this.startSpan(Math.min(jk, Ck), Ak))
          }
          yk && kk.parent()
        } else if (kk.firstChild()) {
          Gk && (Yk = "");
          do {
            if (!(kk.to <= Rk)) {
              if (kk.from >= jk) break;
              this.highlightRange(kk, Rk, jk, Yk, Qk), this.startSpan(Math.min(jk, kk.to), Ak)
            }
          } while (kk.nextSibling());
          kk.parent()
        }
      }
    }
    const Gk = Qk.define,
      Lk = Gk(),
      Dk = Gk(),
      bk = Gk(Dk),
      Bk = Gk(Dk),
      Ik = Gk(),
      dk = Gk(Ik),
      lk = Gk(Ik),
      Sk = Gk(),
      qk = Gk(Sk),
      nk = Gk(),
      Kk = Gk(),
      ak = Gk(),
      pk = Gk(ak),
      zk = Gk(),
      Fk = {
        comment: Lk,
        lineComment: Gk(Lk),
        blockComment: Gk(Lk),
        docComment: Gk(Lk),
        name: Dk,
        variableName: Gk(Dk),
        typeName: bk,
        tagName: Gk(bk),
        propertyName: Bk,
        attributeName: Gk(Bk),
        className: Gk(Dk),
        labelName: Gk(Dk),
        namespace: Gk(Dk),
        macroName: Gk(Dk),
        literal: Ik,
        string: dk,
        docString: Gk(dk),
        character: Gk(dk),
        attributeValue: Gk(dk),
        number: lk,
        integer: Gk(lk),
        float: Gk(lk),
        bool: Gk(Ik),
        regexp: Gk(Ik),
        escape: Gk(Ik),
        color: Gk(Ik),
        url: Gk(Ik),
        keyword: nk,
        self: Gk(nk),
        null: Gk(nk),
        atom: Gk(nk),
        unit: Gk(nk),
        modifier: Gk(nk),
        operatorKeyword: Gk(nk),
        controlKeyword: Gk(nk),
        definitionKeyword: Gk(nk),
        moduleKeyword: Gk(nk),
        operator: Kk,
        derefOperator: Gk(Kk),
        arithmeticOperator: Gk(Kk),
        logicOperator: Gk(Kk),
        bitwiseOperator: Gk(Kk),
        compareOperator: Gk(Kk),
        updateOperator: Gk(Kk),
        definitionOperator: Gk(Kk),
        typeOperator: Gk(Kk),
        controlOperator: Gk(Kk),
        punctuation: ak,
        separator: Gk(ak),
        bracket: pk,
        angleBracket: Gk(pk),
        squareBracket: Gk(pk),
        paren: Gk(pk),
        brace: Gk(pk),
        content: Sk,
        heading: qk,
        heading1: Gk(qk),
        heading2: Gk(qk),
        heading3: Gk(qk),
        heading4: Gk(qk),
        heading5: Gk(qk),
        heading6: Gk(qk),
        contentSeparator: Gk(Sk),
        list: Gk(Sk),
        quote: Gk(Sk),
        emphasis: Gk(Sk),
        strong: Gk(Sk),
        link: Gk(Sk),
        monospace: Gk(Sk),
        strikethrough: Gk(Sk),
        inserted: Gk(),
        deleted: Gk(),
        changed: Gk(),
        invalid: Gk(),
        meta: zk,
        documentMeta: Gk(zk),
        annotation: Gk(zk),
        processingInstruction: Gk(zk),
        definition: Qk.defineModifier("definition"),
        constant: Qk.defineModifier("constant"),
        function: Qk.defineModifier("function"),
        standard: Qk.defineModifier("standard"),
        local: Qk.defineModifier("local"),
        special: Qk.defineModifier("special")
      };
    for (let Hk in Fk) {
      let kk = Fk[Hk];
      kk instanceof Qk && (kk.name = Hk)
    }
    Ak([{
      tag: Fk.link,
      class: "tok-link"
    }, {
      tag: Fk.heading,
      class: "tok-heading"
    }, {
      tag: Fk.emphasis,
      class: "tok-emphasis"
    }, {
      tag: Fk.strong,
      class: "tok-strong"
    }, {
      tag: Fk.keyword,
      class: "tok-keyword"
    }, {
      tag: Fk.atom,
      class: "tok-atom"
    }, {
      tag: Fk.bool,
      class: "tok-bool"
    }, {
      tag: Fk.url,
      class: "tok-url"
    }, {
      tag: Fk.labelName,
      class: "tok-labelName"
    }, {
      tag: Fk.inserted,
      class: "tok-inserted"
    }, {
      tag: Fk.deleted,
      class: "tok-deleted"
    }, {
      tag: Fk.literal,
      class: "tok-literal"
    }, {
      tag: Fk.string,
      class: "tok-string"
    }, {
      tag: Fk.number,
      class: "tok-number"
    }, {
      tag: [Fk.regexp, Fk.escape, Fk.special(Fk.string)],
      class: "tok-string2"
    }, {
      tag: Fk.variableName,
      class: "tok-variableName"
    }, {
      tag: Fk.local(Fk.variableName),
      class: "tok-variableName tok-local"
    }, {
      tag: Fk.definition(Fk.variableName),
      class: "tok-variableName tok-definition"
    }, {
      tag: Fk.special(Fk.variableName),
      class: "tok-variableName2"
    }, {
      tag: Fk.definition(Fk.propertyName),
      class: "tok-propertyName tok-definition"
    }, {
      tag: Fk.typeName,
      class: "tok-typeName"
    }, {
      tag: Fk.namespace,
      class: "tok-namespace"
    }, {
      tag: Fk.className,
      class: "tok-className"
    }, {
      tag: Fk.macroName,
      class: "tok-macroName"
    }, {
      tag: Fk.propertyName,
      class: "tok-propertyName"
    }, {
      tag: Fk.operator,
      class: "tok-operator"
    }, {
      tag: Fk.comment,
      class: "tok-comment"
    }, {
      tag: Fk.meta,
      class: "tok-meta"
    }, {
      tag: Fk.invalid,
      class: "tok-invalid"
    }, {
      tag: Fk.punctuation,
      class: "tok-punctuation"
    }])
  },
  55345: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Tk.h,
      h: () => wk.v,
      l: () => wk.F,
      o: () => wk.H,
      r: () => Tk.m,
      s: () => nj,
      t: () => Tk.J,
      w: () => Tk.cb
    });
    var rk = jk(1860),
      Yk = jk(1852),
      Qk = jk(76),
      wk = jk(55297),
      Tk = jk(55306),
      ck = jk(55324),
      yk = jk(55333);

    function Uk(kk, Rk) {
      return jk => {
        let {
          state: rk,
          dispatch: Yk
        } = jk;
        if (rk.readOnly) return !1;
        let Qk = kk(Rk, rk);
        return !!Qk && (Yk(rk.update(Qk)), !0)
      }
    }
    const Ak = Uk(bk, 0),
      Ck = Uk(Dk, 0),
      Ek = Uk(((kk, Rk) => Dk(kk, Rk, function(kk) {
        let Rk = [];
        for (let jk of kk.selection.AC) {
          let rk = kk.doc.lineAt(jk.from),
            Yk = jk.to <= rk.to ? rk : kk.doc.lineAt(jk.to);
          Yk.from > rk.from && Yk.from == jk.to && (Yk = jk.to == rk.to + 1 ? rk : kk.doc.lineAt(jk.to - 1));
          let Qk = Rk.length - 1;
          Qk >= 0 && Rk[Qk].to > rk.from ? Rk[Qk].to = Yk.to : Rk.push({
            from: rk.from + /^\s*/.exec(rk.text)[0].length,
            to: Yk.to
          })
        }
        return Rk
      }(Rk))), 0);

    function Gk(kk, Rk) {
      let jk = kk.languageDataAt("commentTokens", Rk, 1);
      return jk.length ? jk[0] : {}
    }
    const Lk = 50;

    function Dk(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Rk.selection.AC,
        rk = jk.map((kk => Gk(Rk, kk.from).block));
      if (!rk.every((kk => kk))) return null;
      let Yk = jk.map(((kk, jk) => function(kk, Rk, jk, rk) {
        let Yk, Qk, {
            open: wk,
            close: Tk
          } = Rk,
          ck = kk.sliceDoc(jk - Lk, jk),
          yk = kk.sliceDoc(rk, rk + Lk),
          Uk = /\s*$/.exec(ck)[0].length,
          Ak = /^\s*/.exec(yk)[0].length,
          Ck = ck.length - Uk;
        if (ck.slice(Ck - wk.length, Ck) == wk && yk.slice(Ak, Ak + Tk.length) == Tk) return {
          open: {
            pos: jk - Uk,
            margin: Uk && 1
          },
          close: {
            pos: rk + Ak,
            margin: Ak && 1
          }
        };
        rk - jk <= 2 * Lk ? Yk = Qk = kk.sliceDoc(jk, rk) : (Yk = kk.sliceDoc(jk, jk + Lk), Qk = kk.sliceDoc(rk - Lk, rk));
        let Ek = /^\s*/.exec(Yk)[0].length,
          Gk = /\s*$/.exec(Qk)[0].length,
          Dk = Qk.length - Gk - Tk.length;
        return Yk.slice(Ek, Ek + wk.length) == wk && Qk.slice(Dk, Dk + Tk.length) == Tk ? {
          open: {
            pos: jk + Ek + wk.length,
            margin: /\s/.test(Yk.charAt(Ek + wk.length)) ? 1 : 0
          },
          close: {
            pos: rk - Gk - Tk.length,
            margin: /\s/.test(Qk.charAt(Dk - 1)) ? 1 : 0
          }
        } : null
      }(Rk, rk[jk], kk.from, kk.to)));
      if (2 != kk && !Yk.every((kk => kk))) return {
        changes: Rk.changes(jk.map(((kk, Rk) => Yk[Rk] ? [] : [{
          from: kk.from,
          insert: rk[Rk].open + " "
        }, {
          from: kk.to,
          insert: " " + rk[Rk].close
        }])))
      };
      if (1 != kk && Yk.some((kk => kk))) {
        let kk = [];
        for (let Rk, jk = 0; jk < Yk.length; jk++)
          if (Rk = Yk[jk]) {
            let Yk = rk[jk],
              {
                open: Qk,
                close: wk
              } = Rk;
            kk.push({
              from: Qk.pos - Yk.open.length,
              to: Qk.pos + Qk.margin
            }, {
              from: wk.pos - wk.margin,
              to: wk.pos + Yk.close.length
            })
          } return {
          changes: kk
        }
      }
      return null
    }

    function bk(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Rk.selection.AC,
        rk = [],
        Yk = -1;
      kk: for (let {
          from: Qk,
          to: wk
        }
        of jk) {
        let kk, jk = rk.length,
          Tk = 1e9;
        for (let ck = Qk; ck <= wk;) {
          let jk = Rk.doc.lineAt(ck);
          if (void 0 == kk && (kk = Gk(Rk, jk.from).line, !kk)) continue kk;
          if (jk.from > Yk && (Qk == wk || wk > jk.from)) {
            Yk = jk.from;
            let Rk = /^\s*/.exec(jk.text)[0].length,
              Qk = Rk == jk.length,
              wk = jk.text.slice(Rk, Rk + kk.length) == kk ? Rk : -1;
            Rk < jk.text.length && Rk < Tk && (Tk = Rk), rk.push({
              line: jk,
              comment: wk,
              token: kk,
              indent: Rk,
              empty: Qk,
              single: !1
            })
          }
          ck = jk.to + 1
        }
        if (Tk < 1e9)
          for (let Rk = jk; Rk < rk.length; Rk++) rk[Rk].indent < rk[Rk].line.text.length && (rk[Rk].indent = Tk);
        rk.length == jk + 1 && (rk[jk].single = !0)
      }
      if (2 != kk && rk.some((kk => kk.comment < 0 && (!kk.empty || kk.single)))) {
        let kk = [];
        for (let {
            line: Rk,
            token: Yk,
            indent: Qk,
            empty: wk,
            single: Tk
          }
          of rk) !Tk && wk || kk.push({
          from: Rk.from + Qk,
          insert: Yk + " "
        });
        let jk = Rk.changes(kk);
        return {
          changes: jk,
          selection: Rk.selection.map(jk, 1)
        }
      }
      if (1 != kk && rk.some((kk => kk.comment >= 0))) {
        let kk = [];
        for (let {
            line: Rk,
            comment: jk,
            token: Yk
          }
          of rk)
          if (jk >= 0) {
            let rk = Rk.from + jk,
              Qk = rk + Yk.length;
            " " == Rk.text[Qk - Rk.from] && Qk++, kk.push({
              from: rk,
              to: Qk
            })
          } return {
          changes: kk
        }
      }
      return null
    }
    const Bk = wk.e.define(),
      Ik = wk.e.define(),
      dk = wk.s.define(),
      lk = wk.s.define({
        combine: kk => (0, wk.T)(kk, {
          minDepth: 100,
          newGroupDelay: 500,
          joinToEvent: (kk, Rk) => Rk
        }, {
          minDepth: Math.max,
          newGroupDelay: Math.min,
          joinToEvent: (kk, Rk) => (jk, rk) => kk(jk, rk) || Rk(jk, rk)
        })
      }),
      Sk = wk.H.define({
        create: () => fk.empty,
        update(kk, Rk) {
          let jk = Rk.state.facet(lk),
            rk = Rk.annotation(Bk);
          if (rk) {
            let Yk = zk.fromTransaction(Rk, rk.selection),
              Qk = rk.side,
              wk = 0 == Qk ? kk.undone : kk.done;
            return wk = Yk ? Fk(wk, wk.length, jk.minDepth, Yk) : Xk(wk, Rk.startState.selection), new fk(0 == Qk ? rk.rest : wk, 0 == Qk ? wk : rk.rest)
          }
          let Yk = Rk.annotation(Ik);
          if ("full" != Yk && "before" != Yk || (kk = kk.isolate()), !1 === Rk.annotation(wk.N.addToHistory)) return Rk.changes.empty ? kk : kk.addMapping(Rk.changes.desc);
          let Qk = zk.fromTransaction(Rk),
            Tk = Rk.annotation(wk.N.time),
            ck = Rk.annotation(wk.N.userEvent);
          return Qk ? kk = kk.addChanges(Qk, Tk, ck, jk, Rk) : Rk.selection && (kk = kk.addSelection(Rk.startState.selection, Tk, ck, jk.newGroupDelay)), "full" != Yk && "after" != Yk || (kk = kk.isolate()), kk
        },
        toJSON: kk => ({
          done: kk.done.map((kk => kk.toJSON())),
          undone: kk.undone.map((kk => kk.toJSON()))
        }),
        fromJSON: kk => new fk(kk.done.map(zk.fromJSON), kk.undone.map(zk.fromJSON))
      });

    function qk(kk, Rk) {
      return function(jk) {
        let {
          state: rk,
          dispatch: Yk
        } = jk;
        if (!Rk && rk.readOnly) return !1;
        let Qk = rk.field(Sk, !1);
        if (!Qk) return !1;
        let wk = Qk.pop(kk, rk, Rk);
        return !!wk && (Yk(wk), !0)
      }
    }
    const nk = qk(0, !1),
      Kk = qk(1, !1),
      ak = qk(0, !0),
      pk = qk(1, !0);
    class zk {
      constructor(kk, Rk, jk, rk, Yk) {
        this.changes = kk, this.effects = Rk, this.mapped = jk, this.startSelection = rk, this.selectionsAfter = Yk
      }
      setSelAfter(kk) {
        return new zk(this.changes, this.effects, this.mapped, this.startSelection, kk)
      }
      toJSON() {
        var kk, Rk, jk;
        return {
          changes: null === (kk = this.changes) || void 0 === kk ? void 0 : kk.toJSON(),
          mapped: null === (Rk = this.mapped) || void 0 === Rk ? void 0 : Rk.toJSON(),
          startSelection: null === (jk = this.startSelection) || void 0 === jk ? void 0 : jk.toJSON(),
          selectionsAfter: this.selectionsAfter.map((kk => kk.toJSON()))
        }
      }
      static fromJSON(kk) {
        return new zk(kk.changes && wk.ChangeSet.fromJSON(kk.changes), [], kk.mapped && wk.f.fromJSON(kk.mapped), kk.startSelection && wk.n.fromJSON(kk.startSelection), kk.selectionsAfter.map(wk.n.fromJSON))
      }
      static fromTransaction(kk, Rk) {
        let jk = Zk;
        for (let rk of kk.startState.facet(dk)) {
          let Rk = rk(kk);
          Rk.length && (jk = jk.concat(Rk))
        }
        return !jk.length && kk.changes.empty ? null : new zk(kk.changes.invert(kk.startState.doc), jk, void 0, Rk || kk.startState.selection, Zk)
      }
      static selection(kk) {
        return new zk(void 0, Zk, void 0, void 0, kk)
      }
    }

    function Fk(kk, Rk, jk, rk) {
      let Yk = Rk + 1 > jk + 20 ? Rk - jk - 1 : 0,
        Qk = kk.slice(Yk, Rk);
      return Qk.push(rk), Qk
    }

    function Hk(kk, Rk) {
      return kk.length ? Rk.length ? kk.concat(Rk) : kk : Rk
    }
    const Zk = [],
      tk = 200;

    function Xk(kk, Rk) {
      if (kk.length) {
        let jk = kk[kk.length - 1],
          rk = jk.selectionsAfter.slice(Math.max(0, jk.selectionsAfter.length - tk));
        return rk.length && rk[rk.length - 1].eq(Rk) ? kk : (rk.push(Rk), Fk(kk, kk.length - 1, 1e9, jk.setSelAfter(rk)))
      }
      return [zk.selection([Rk])]
    }

    function xk(kk) {
      let Rk = kk[kk.length - 1],
        jk = kk.slice();
      return jk[kk.length - 1] = Rk.setSelAfter(Rk.selectionsAfter.slice(0, Rk.selectionsAfter.length - 1)), jk
    }

    function Jk(kk, Rk) {
      if (!kk.length) return kk;
      let jk = kk.length,
        rk = Zk;
      for (; jk;) {
        let Yk = Nk(kk[jk - 1], Rk, rk);
        if (Yk.changes && !Yk.changes.empty || Yk.effects.length) {
          let Rk = kk.slice(0, jk);
          return Rk[jk - 1] = Yk, Rk
        }
        Rk = Yk.mapped, jk--, rk = Yk.selectionsAfter
      }
      return rk.length ? [zk.selection(rk)] : Zk
    }

    function Nk(kk, Rk, jk) {
      let rk = Hk(kk.selectionsAfter.length ? kk.selectionsAfter.map((kk => kk.map(Rk))) : Zk, jk);
      if (!kk.changes) return zk.selection(rk);
      let Yk = kk.changes.map(Rk),
        Qk = Rk.mapDesc(kk.changes, !0),
        Tk = kk.mapped ? kk.mapped.composeDesc(Qk) : Qk;
      return new zk(Yk, wk.F.mapEffects(kk.effects, Rk), Tk, kk.startSelection.map(Qk), rk)
    }
    const vk = /^(input\.type|delete)($|\.)/;
    class fk {
      constructor(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
        this.done = kk, this.undone = Rk, this.prevTime = jk, this.prevUserEvent = rk
      }
      isolate() {
        return this.prevTime ? new fk(this.done, this.undone) : this
      }
      addChanges(kk, Rk, jk, rk, Yk) {
        let Qk = this.done,
          Tk = Qk[Qk.length - 1];
        return Qk = Tk && Tk.changes && !Tk.changes.empty && kk.changes && (!jk || vk.test(jk)) && (!Tk.selectionsAfter.length && Rk - this.prevTime < rk.newGroupDelay && rk.joinToEvent(Yk, function(kk, Rk) {
          let jk = [],
            rk = !1;
          return kk.iterChangedRanges(((kk, Rk) => jk.push(kk, Rk))), Rk.iterChangedRanges(((kk, Rk, Yk, Qk) => {
            for (let wk = 0; wk < jk.length;) {
              let kk = jk[wk++],
                Rk = jk[wk++];
              Qk >= kk && Yk <= Rk && (rk = !0)
            }
          })), rk
        }(Tk.changes, kk.changes)) || "input.type.compose" == jk) ? Fk(Qk, Qk.length - 1, rk.minDepth, new zk(kk.changes.compose(Tk.changes), Hk(wk.F.mapEffects(kk.effects, Tk.changes), Tk.effects), Tk.mapped, Tk.startSelection, Zk)) : Fk(Qk, Qk.length, rk.minDepth, kk), new fk(Qk, Zk, Rk, jk)
      }
      addSelection(kk, Rk, jk, rk) {
        let Yk = this.done.length ? this.done[this.done.length - 1].selectionsAfter : Zk;
        return Yk.length > 0 && Rk - this.prevTime < rk && jk == this.prevUserEvent && jk && /^select($|\.)/.test(jk) && (Qk = Yk[Yk.length - 1], wk = kk, Qk.AC.length == wk.AC.length && 0 === Qk.AC.filter(((kk, Rk) => kk.empty != wk.AC[Rk].empty)).length) ? this : new fk(Xk(this.done, kk), this.undone, Rk, jk);
        var Qk, wk
      }
      addMapping(kk) {
        return new fk(Jk(this.done, kk), Jk(this.undone, kk), this.prevTime, this.prevUserEvent)
      }
      pop(kk, Rk, jk) {
        let rk = 0 == kk ? this.done : this.undone;
        if (0 == rk.length) return null;
        let Yk = rk[rk.length - 1],
          Qk = Yk.selectionsAfter[0] || (Yk.startSelection ? Yk.startSelection.map(Yk.changes.invertedDesc, 1) : Rk.selection);
        if (jk && Yk.selectionsAfter.length) return Rk.update({
          selection: Yk.selectionsAfter[Yk.selectionsAfter.length - 1],
          annotations: Bk.of({
            side: kk,
            rest: xk(rk),
            selection: Qk
          }),
          userEvent: 0 == kk ? "select.undo" : "select.redo",
          scrollIntoView: !0
        });
        if (Yk.changes) {
          let jk = 1 == rk.length ? Zk : rk.slice(0, rk.length - 1);
          return Yk.mapped && (jk = Jk(jk, Yk.mapped)), Rk.update({
            changes: Yk.changes,
            selection: Yk.startSelection,
            effects: Yk.effects,
            annotations: Bk.of({
              side: kk,
              rest: jk,
              selection: Qk
            }),
            filter: !1,
            userEvent: 0 == kk ? "undo" : "redo",
            scrollIntoView: !0
          })
        }
        return null
      }
    }
    fk.empty = new fk(Zk, Zk);
    const ik = [{
      key: "Mod-z",
      run: nk,
      preventDefault: !0
    }, {
      key: "Mod-y",
      mac: "Mod-Shift-z",
      run: Kk,
      preventDefault: !0
    }, {
      linux: "Ctrl-Shift-z",
      run: Kk,
      preventDefault: !0
    }, {
      key: "Mod-u",
      run: ak,
      preventDefault: !0
    }, {
      key: "Alt-u",
      mac: "Mod-Shift-u",
      run: pk,
      preventDefault: !0
    }];

    function Vk(kk, Rk) {
      return wk.n.create(kk.AC.map(Rk), kk.mainIndex)
    }

    function sk(kk, Rk) {
      return kk.update({
        selection: Rk,
        scrollIntoView: !0,
        userEvent: "select"
      })
    }

    function uk(kk, Rk) {
      let {
        state: jk,
        dispatch: rk
      } = kk, Yk = Vk(jk.selection, Rk);
      return !Yk.eq(jk.selection, !0) && (rk(sk(jk, Yk)), !0)
    }

    function Pk(kk, Rk) {
      return wk.n.cursor(Rk ? kk.to : kk.from)
    }

    function mk(kk, Rk) {
      return uk(kk, (jk => jk.empty ? kk.moveByChar(jk, Rk) : Pk(jk, Rk)))
    }

    function hk(kk) {
      return kk.textDirectionAt(kk.state.selection.main.head) == Tk.g.LTR
    }
    const gk = kk => mk(kk, !hk(kk)),
      ek = kk => mk(kk, hk(kk));

    function Wk(kk, Rk) {
      return uk(kk, (jk => jk.empty ? kk.moveByGroup(jk, Rk) : Pk(jk, Rk)))
    }
    "undefined" != typeof Intl && Intl.Segmenter;

    function Ok(kk, Rk, jk) {
      if (Rk.type.prop(jk)) return !0;
      let rk = Rk.to - Rk.from;
      return rk && (rk > 2 || /[^\s,.;:]/.test(kk.sliceDoc(Rk.from, Rk.to))) || Rk.firstChild
    }

    function Mk(kk, Rk, jk) {
      let rk, Yk, Qk = (0, ck.eb)(kk).resolveInner(Rk.head),
        Tk = jk ? yk.k.closedBy : yk.k.openedBy;
      for (let wk = Rk.head;;) {
        let Rk = jk ? Qk.childAfter(wk) : Qk.childBefore(wk);
        if (!Rk) break;
        Ok(kk, Rk, Tk) ? Qk = Rk : wk = jk ? Rk.to : Rk.from
      }
      return Yk = Qk.type.prop(Tk) && (rk = jk ? (0, ck.Z)(kk, Qk.from, 1) : (0, ck.Z)(kk, Qk.to, -1)) && rk.matched ? jk ? rk.end.to : rk.end.from : jk ? Qk.to : Qk.from, wk.n.cursor(Yk, jk ? -1 : 1)
    }

    function kR(kk, Rk) {
      return uk(kk, (jk => {
        if (!jk.empty) return Pk(jk, Rk);
        let rk = kk.moveVertically(jk, Rk);
        return rk.head != jk.head ? rk : kk.moveToLineBoundary(jk, Rk)
      }))
    }
    const RR = kk => kR(kk, !1),
      jR = kk => kR(kk, !0);

    function rR(kk) {
      let Rk, jk = kk.scrollDOM.clientHeight < kk.scrollDOM.scrollHeight - 2,
        rk = 0,
        Yk = 0;
      if (jk) {
        for (let Rk of kk.state.facet(Tk.h.scrollMargins)) {
          let jk = Rk(kk);
          (null === jk || void 0 === jk ? void 0 : jk.top) && (rk = Math.max(null === jk || void 0 === jk ? void 0 : jk.top, rk)), (null === jk || void 0 === jk ? void 0 : jk.bottom) && (Yk = Math.max(null === jk || void 0 === jk ? void 0 : jk.bottom, Yk))
        }
        Rk = kk.scrollDOM.clientHeight - rk - Yk
      } else Rk = (kk.dom.ownerDocument.defaultView || window).innerHeight;
      return {
        marginTop: rk,
        marginBottom: Yk,
        selfScroll: jk,
        height: Math.max(kk.defaultLineHeight, Rk - 5)
      }
    }

    function YR(kk, Rk) {
      let jk, rk = rR(kk),
        {
          state: Yk
        } = kk,
        Qk = Vk(Yk.selection, (jk => jk.empty ? kk.moveVertically(jk, Rk, rk.height) : Pk(jk, Rk)));
      if (Qk.eq(Yk.selection)) return !1;
      if (rk.selfScroll) {
        let Rk = kk.coordsAtPos(Yk.selection.main.head),
          wk = kk.scrollDOM.getBoundingClientRect(),
          ck = wk.top + rk.marginTop,
          yk = wk.bottom - rk.marginBottom;
        Rk && Rk.top > ck && Rk.bottom < yk && (jk = Tk.h.scrollIntoView(Qk.main.head, {
          y: "start",
          yMargin: Rk.top - ck
        }))
      }
      return kk.dispatch(sk(Yk, Qk), {
        effects: jk
      }), !0
    }
    const QR = kk => YR(kk, !1),
      wR = kk => YR(kk, !0);

    function TR(kk, Rk, jk) {
      let rk = kk.lineBlockAt(Rk.head),
        Yk = kk.moveToLineBoundary(Rk, jk);
      if (Yk.head == Rk.head && Yk.head != (jk ? rk.to : rk.from) && (Yk = kk.moveToLineBoundary(Rk, jk, !1)), !jk && Yk.head == rk.from && rk.length) {
        let jk = /^\s*/.exec(kk.state.sliceDoc(rk.from, Math.min(rk.from + 100, rk.to)))[0].length;
        jk && Rk.head != rk.from + jk && (Yk = wk.n.cursor(rk.from + jk))
      }
      return Yk
    }

    function cR(kk, Rk, jk) {
      let rk = !1,
        Yk = Vk(kk.selection, (Rk => {
          let Yk = (0, ck.Z)(kk, Rk.head, -1) || (0, ck.Z)(kk, Rk.head, 1) || Rk.head > 0 && (0, ck.Z)(kk, Rk.head - 1, 1) || Rk.head < kk.doc.length && (0, ck.Z)(kk, Rk.head + 1, -1);
          if (!Yk || !Yk.end) return Rk;
          rk = !0;
          let Qk = Yk.start.from == Rk.head ? Yk.end.to : Yk.end.from;
          return jk ? wk.n.range(Rk.anchor, Qk) : wk.n.cursor(Qk)
        }));
      return !!rk && (Rk(sk(kk, Yk)), !0)
    }

    function yR(kk, Rk) {
      let jk = Vk(kk.state.selection, (kk => {
        let jk = Rk(kk);
        return wk.n.range(kk.anchor, jk.head, jk.goalColumn, jk.bidiLevel || void 0, jk.assoc)
      }));
      return !jk.eq(kk.state.selection) && (kk.dispatch(sk(kk.state, jk)), !0)
    }

    function UR(kk, Rk) {
      return yR(kk, (jk => kk.moveByChar(jk, Rk)))
    }
    const AR = kk => UR(kk, !hk(kk)),
      CR = kk => UR(kk, hk(kk));

    function ER(kk, Rk) {
      return yR(kk, (jk => kk.moveByGroup(jk, Rk)))
    }

    function GR(kk, Rk) {
      return yR(kk, (jk => kk.moveVertically(jk, Rk)))
    }
    const LR = kk => GR(kk, !1),
      DR = kk => GR(kk, !0);

    function bR(kk, Rk) {
      return yR(kk, (jk => kk.moveVertically(jk, Rk, rR(kk).height)))
    }
    const BR = kk => bR(kk, !1),
      IR = kk => bR(kk, !0),
      dR = kk => {
        let {
          state: Rk,
          dispatch: jk
        } = kk;
        return jk(sk(Rk, {
          anchor: 0
        })), !0
      },
      lR = kk => {
        let {
          state: Rk,
          dispatch: jk
        } = kk;
        return jk(sk(Rk, {
          anchor: Rk.doc.length
        })), !0
      },
      SR = kk => {
        let {
          state: Rk,
          dispatch: jk
        } = kk;
        return jk(sk(Rk, {
          anchor: Rk.selection.main.anchor,
          head: 0
        })), !0
      },
      qR = kk => {
        let {
          state: Rk,
          dispatch: jk
        } = kk;
        return jk(sk(Rk, {
          anchor: Rk.selection.main.anchor,
          head: Rk.doc.length
        })), !0
      };

    function nR(kk, Rk) {
      let {
        state: jk
      } = kk, rk = jk.selection, Yk = jk.selection.AC.slice();
      for (let Qk of jk.selection.AC) {
        let rk = jk.doc.lineAt(Qk.head);
        if (Rk ? rk.to < kk.state.doc.length : rk.from > 0)
          for (let jk = Qk;;) {
            let Qk = kk.moveVertically(jk, Rk);
            if (Qk.head < rk.from || Qk.head > rk.to) {
              Yk.some((kk => kk.head == Qk.head)) || Yk.push(Qk);
              break
            }
            if (Qk.head == jk.head) break;
            jk = Qk
          }
      }
      return Yk.length != rk.AC.length && (kk.dispatch(sk(jk, wk.n.create(Yk, Yk.length - 1))), !0)
    }

    function KR(kk, Rk) {
      if (kk.state.readOnly) return !1;
      let jk = "delete.selection",
        {
          state: rk
        } = kk,
        Yk = rk.changeByRange((rk => {
          let {
            from: Yk,
            to: Qk
          } = rk;
          if (Yk == Qk) {
            let wk = Rk(rk);
            wk < Yk ? (jk = "delete.backward", wk = aR(kk, wk, !1)) : wk > Yk && (jk = "delete.forward", wk = aR(kk, wk, !0)), Yk = Math.min(Yk, wk), Qk = Math.max(Qk, wk)
          } else Yk = aR(kk, Yk, !1), Qk = aR(kk, Qk, !0);
          return Yk == Qk ? {
            range: rk
          } : {
            changes: {
              from: Yk,
              to: Qk
            },
            range: wk.n.cursor(Yk, Yk < rk.head ? -1 : 1)
          }
        }));
      return !Yk.changes.empty && (kk.dispatch(rk.update(Yk, {
        scrollIntoView: !0,
        userEvent: jk,
        effects: "delete.selection" == jk ? Tk.h.announce.of(rk.phrase("Selection deleted")) : void 0
      })), !0)
    }

    function aR(kk, Rk, jk) {
      if (kk instanceof Tk.h)
        for (let rk of kk.state.facet(Tk.h.atomicRanges).map((Rk => Rk(kk)))) rk.between(Rk, Rk, ((kk, rk) => {
          kk < Rk && rk > Rk && (Rk = jk ? rk : kk)
        }));
      return Rk
    }
    const pR = (kk, Rk, jk) => KR(kk, (rk => {
        let Yk, Qk, Tk = rk.from,
          {
            state: yk
          } = kk,
          Uk = yk.doc.lineAt(Tk);
        if (jk && !Rk && Tk > Uk.from && Tk < Uk.from + 200 && !/[^ \t]/.test(Yk = Uk.text.slice(0, Tk - Uk.from))) {
          if ("\t" == Yk[Yk.length - 1]) return Tk - 1;
          let kk = (0, wk.V)(Yk, yk.tabSize) % (0, ck.N)(yk) || (0, ck.N)(yk);
          for (let Rk = 0; Rk < kk && " " == Yk[Yk.length - 1 - Rk]; Rk++) Tk--;
          Qk = Tk
        } else Qk = (0, wk.X)(Uk.text, Tk - Uk.from, Rk, Rk) + Uk.from, Qk == Tk && Uk.number != (Rk ? yk.doc.lines : 1) ? Qk += Rk ? 1 : -1 : !Rk && /[\ufe00-\ufe0f]/.test(Uk.text.slice(Qk - Uk.from, Tk - Uk.from)) && (Qk = (0, wk.X)(Uk.text, Qk - Uk.from, !1, !1) + Uk.from);
        return Qk
      })),
      zR = kk => pR(kk, !1, !0),
      FR = kk => pR(kk, !0, !1),
      HR = (kk, Rk) => KR(kk, (jk => {
        let rk = jk.head,
          {
            state: Yk
          } = kk,
          Qk = Yk.doc.lineAt(rk),
          Tk = Yk.charCategorizer(rk);
        for (let kk = null;;) {
          if (rk == (Rk ? Qk.to : Qk.from)) {
            rk == jk.head && Qk.number != (Rk ? Yk.doc.lines : 1) && (rk += Rk ? 1 : -1);
            break
          }
          let ck = (0, wk.X)(Qk.text, rk - Qk.from, Rk) + Qk.from,
            yk = Qk.text.slice(Math.min(rk, ck) - Qk.from, Math.max(rk, ck) - Qk.from),
            Uk = Tk(yk);
          if (null != kk && Uk != kk) break;
          " " == yk && rk == jk.head || (kk = Uk), rk = ck
        }
        return rk
      })),
      ZR = kk => HR(kk, !1);

    function oR(kk) {
      let Rk = [],
        jk = -1;
      for (let rk of kk.selection.AC) {
        let Yk = kk.doc.lineAt(rk.from),
          Qk = kk.doc.lineAt(rk.to);
        if (rk.empty || rk.to != Qk.from || (Qk = kk.doc.lineAt(rk.to - 1)), jk >= Yk.number) {
          let kk = Rk[Rk.length - 1];
          kk.to = Qk.to, kk.AC.push(rk)
        } else Rk.push({
          from: Yk.from,
          to: Qk.to,
          AC: [rk]
        });
        jk = Qk.number + 1
      }
      return Rk
    }

    function tR(kk, Rk, jk) {
      if (kk.readOnly) return !1;
      let rk = [],
        Yk = [];
      for (let Qk of oR(kk)) {
        if (jk ? Qk.to == kk.doc.length : 0 == Qk.from) continue;
        let Rk = kk.doc.lineAt(jk ? Qk.to + 1 : Qk.from - 1),
          Tk = Rk.length + 1;
        if (jk) {
          rk.push({
            from: Qk.to,
            to: Rk.to
          }, {
            from: Qk.from,
            insert: Rk.text + kk.lineBreak
          });
          for (let Rk of Qk.AC) Yk.push(wk.n.range(Math.min(kk.doc.length, Rk.anchor + Tk), Math.min(kk.doc.length, Rk.head + Tk)))
        } else {
          rk.push({
            from: Rk.from,
            to: Qk.from
          }, {
            from: Qk.to,
            insert: kk.lineBreak + Rk.text
          });
          for (let kk of Qk.AC) Yk.push(wk.n.range(kk.anchor - Tk, kk.head - Tk))
        }
      }
      return !!rk.length && (Rk(kk.update({
        changes: rk,
        scrollIntoView: !0,
        selection: wk.n.create(Yk, kk.selection.mainIndex),
        userEvent: "move.line"
      })), !0)
    }

    function XR(kk, Rk, jk) {
      if (kk.readOnly) return !1;
      let rk = [];
      for (let Qk of oR(kk)) jk ? rk.push({
        from: Qk.from,
        insert: kk.doc.slice(Qk.from, Qk.to) + kk.lineBreak
      }) : rk.push({
        from: Qk.to,
        insert: kk.lineBreak + kk.doc.slice(Qk.from, Qk.to)
      });
      let Yk = kk.changes(rk);
      return Rk(kk.update({
        changes: Yk,
        selection: kk.selection.map(Yk, jk ? 1 : -1),
        scrollIntoView: !0,
        userEvent: "input.copyline"
      })), !0
    }
    const xR = JR(!1);

    function JR(kk) {
      return Rk => {
        let {
          state: jk,
          dispatch: rk
        } = Rk;
        if (jk.readOnly) return !1;
        let Yk = jk.changeByRange((Rk => {
          let {
            from: rk,
            to: Yk
          } = Rk, Qk = jk.doc.lineAt(rk), Tk = !kk && rk == Yk && function(kk, Rk) {
            if (/\(\)|\[\]|\{\}/.test(kk.sliceDoc(Rk - 1, Rk + 1))) return {
              from: Rk,
              to: Rk
            };
            let jk, rk = (0, ck.eb)(kk).resolveInner(Rk),
              Yk = rk.childBefore(Rk),
              Qk = rk.childAfter(Rk);
            return Yk && Qk && Yk.to <= Rk && Qk.from >= Rk && (jk = Yk.type.prop(yk.k.closedBy)) && jk.indexOf(Qk.name) > -1 && kk.doc.lineAt(Yk.to).from == kk.doc.lineAt(Qk.from).from && !/\S/.test(kk.sliceDoc(Yk.to, Qk.from)) ? {
              from: Yk.to,
              to: Qk.from
            } : null
          }(jk, rk);
          kk && (rk = Yk = (Yk <= Qk.to ? Qk : jk.doc.lineAt(Yk)).to);
          let Uk = new ck.g(jk, {
              simulateBreak: rk,
              simulateDoubleBreak: !!Tk
            }),
            Ak = (0, ck.P)(Uk, rk);
          for (null == Ak && (Ak = (0, wk.V)(/^\s*/.exec(jk.doc.lineAt(rk).text)[0], jk.tabSize)); Yk < Qk.to && /\s/.test(Qk.text[Yk - Qk.from]);) Yk++;
          Tk ? ({
            from: rk,
            to: Yk
          } = Tk) : rk > Qk.from && rk < Qk.from + 100 && !/\S/.test(Qk.text.slice(0, rk)) && (rk = Qk.from);
          let Ck = ["", (0, ck.V)(jk, Ak)];
          return Tk && Ck.push((0, ck.V)(jk, Uk.lineIndent(Qk.from, -1))), {
            changes: {
              from: rk,
              to: Yk,
              insert: wk.K.of(Ck)
            },
            range: wk.n.cursor(rk + 1 + Ck[1].length)
          }
        }));
        return rk(jk.update(Yk, {
          scrollIntoView: !0,
          userEvent: "input"
        })), !0
      }
    }

    function NR(kk, Rk) {
      let jk = -1;
      return kk.changeByRange((rk => {
        let Yk = [];
        for (let wk = rk.from; wk <= rk.to;) {
          let Qk = kk.doc.lineAt(wk);
          Qk.number > jk && (rk.empty || rk.to > Qk.from) && (Rk(Qk, Yk, rk), jk = Qk.number), wk = Qk.to + 1
        }
        let Qk = kk.changes(Yk);
        return {
          changes: Yk,
          range: wk.n.range(Qk.mapPos(rk.anchor, 1), Qk.mapPos(rk.head, 1))
        }
      }))
    }
    const vR = kk => {
        let {
          state: Rk,
          dispatch: jk
        } = kk;
        return !Rk.readOnly && (jk(Rk.update(NR(Rk, ((kk, jk) => {
          jk.push({
            from: kk.from,
            insert: Rk.facet(ck.W)
          })
        })), {
          userEvent: "input.indent"
        })), !0)
      },
      fR = kk => {
        let {
          state: Rk,
          dispatch: jk
        } = kk;
        return !Rk.readOnly && (jk(Rk.update(NR(Rk, ((kk, jk) => {
          let rk = /^\s*/.exec(kk.text)[0];
          if (!rk) return;
          let Yk = (0, wk.V)(rk, Rk.tabSize),
            Qk = 0,
            Tk = (0, ck.V)(Rk, Math.max(0, Yk - (0, ck.N)(Rk)));
          for (; Qk < rk.length && Qk < Tk.length && rk.charCodeAt(Qk) == Tk.charCodeAt(Qk);) Qk++;
          jk.push({
            from: kk.from + Qk,
            to: kk.from + rk.length,
            insert: Tk.slice(Qk)
          })
        })), {
          userEvent: "delete.dedent"
        })), !0)
      },
      iR = [{
        key: "Alt-ArrowLeft",
        mac: "Ctrl-ArrowLeft",
        run: kk => uk(kk, (Rk => Mk(kk.state, Rk, !hk(kk)))),
        shift: kk => yR(kk, (Rk => Mk(kk.state, Rk, !hk(kk))))
      }, {
        key: "Alt-ArrowRight",
        mac: "Ctrl-ArrowRight",
        run: kk => uk(kk, (Rk => Mk(kk.state, Rk, hk(kk)))),
        shift: kk => yR(kk, (Rk => Mk(kk.state, Rk, hk(kk))))
      }, {
        key: "Alt-ArrowUp",
        run: kk => {
          let {
            state: Rk,
            dispatch: jk
          } = kk;
          return tR(Rk, jk, !1)
        }
      }, {
        key: "Shift-Alt-ArrowUp",
        run: kk => {
          let {
            state: Rk,
            dispatch: jk
          } = kk;
          return XR(Rk, jk, !1)
        }
      }, {
        key: "Alt-ArrowDown",
        run: kk => {
          let {
            state: Rk,
            dispatch: jk
          } = kk;
          return tR(Rk, jk, !0)
        }
      }, {
        key: "Shift-Alt-ArrowDown",
        run: kk => {
          let {
            state: Rk,
            dispatch: jk
          } = kk;
          return XR(Rk, jk, !0)
        }
      }, {
        key: "Mod-Alt-ArrowUp",
        run: kk => nR(kk, !1)
      }, {
        key: "Mod-Alt-ArrowDown",
        run: kk => nR(kk, !0)
      }, {
        key: "Escape",
        run: kk => {
          let {
            state: Rk,
            dispatch: jk
          } = kk, rk = Rk.selection, Yk = null;
          return rk.AC.length > 1 ? Yk = wk.n.create([rk.main]) : rk.main.empty || (Yk = wk.n.create([wk.n.cursor(rk.main.head)])), !!Yk && (jk(sk(Rk, Yk)), !0)
        }
      }, {
        key: "Mod-Enter",
        run: JR(!0)
      }, {
        key: "Alt-l",
        mac: "Ctrl-l",
        run: kk => {
          let {
            state: Rk,
            dispatch: jk
          } = kk, rk = oR(Rk).map((kk => {
            let {
              from: jk,
              to: rk
            } = kk;
            return wk.n.range(jk, Math.min(rk + 1, Rk.doc.length))
          }));
          return jk(Rk.update({
            selection: wk.n.create(rk),
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Mod-i",
        run: kk => {
          let {
            state: Rk,
            dispatch: jk
          } = kk, rk = Vk(Rk.selection, (kk => {
            let jk = (0, ck.eb)(Rk),
              rk = jk.resolveStack(kk.from, 1);
            if (kk.empty) {
              let Rk = jk.resolveStack(kk.from, -1);
              Rk.node.from >= rk.node.from && Rk.node.to <= rk.node.to && (rk = Rk)
            }
            for (let Rk = rk; Rk; Rk = Rk.next) {
              let {
                node: jk
              } = Rk;
              if ((jk.from < kk.from && jk.to >= kk.to || jk.to > kk.to && jk.from <= kk.from) && Rk.next) return wk.n.range(jk.to, jk.from)
            }
            return kk
          }));
          return !rk.eq(Rk.selection) && (jk(sk(Rk, rk)), !0)
        },
        preventDefault: !0
      }, {
        key: "Mod-[",
        run: fR
      }, {
        key: "Mod-]",
        run: vR
      }, {
        key: "Mod-Alt-\\",
        run: kk => {
          let {
            state: Rk,
            dispatch: jk
          } = kk;
          if (Rk.readOnly) return !1;
          let rk = Object.create(null),
            Yk = new ck.g(Rk, {
              overrideIndentation: kk => {
                let Rk = rk[kk];
                return null == Rk ? -1 : Rk
              }
            }),
            Qk = NR(Rk, ((kk, jk, Qk) => {
              let wk = (0, ck.P)(Yk, kk.from);
              if (null == wk) return;
              /\S/.test(kk.text) || (wk = 0);
              let Tk = /^\s*/.exec(kk.text)[0],
                yk = (0, ck.V)(Rk, wk);
              (Tk != yk || Qk.from < kk.from + Tk.length) && (rk[kk.from] = wk, jk.push({
                from: kk.from,
                to: kk.from + Tk.length,
                insert: yk
              }))
            }));
          return Qk.changes.empty || jk(Rk.update(Qk, {
            userEvent: "indent"
          })), !0
        }
      }, {
        key: "Shift-Mod-k",
        run: kk => {
          if (kk.state.readOnly) return !1;
          let {
            state: Rk
          } = kk, jk = Rk.changes(oR(Rk).map((kk => {
            let {
              from: jk,
              to: rk
            } = kk;
            return jk > 0 ? jk-- : rk < Rk.doc.length && rk++, {
              from: jk,
              to: rk
            }
          }))), rk = Vk(Rk.selection, (Rk => {
            let jk;
            if (kk.lineWrapping) {
              let rk = kk.lineBlockAt(Rk.head),
                Yk = kk.coordsAtPos(Rk.head, Rk.assoc || 1);
              Yk && (jk = rk.bottom + kk.documentTop - Yk.bottom + kk.defaultLineHeight / 2)
            }
            return kk.moveVertically(Rk, !0, jk)
          })).map(jk);
          return kk.dispatch({
            changes: jk,
            selection: rk,
            scrollIntoView: !0,
            userEvent: "delete.line"
          }), !0
        }
      }, {
        key: "Shift-Mod-\\",
        run: kk => {
          let {
            state: Rk,
            dispatch: jk
          } = kk;
          return cR(Rk, jk, !1)
        }
      }, {
        key: "Mod-/",
        run: kk => {
          let {
            state: Rk
          } = kk, jk = Rk.doc.lineAt(Rk.selection.main.from), rk = Gk(kk.state, jk.from);
          return rk.line ? Ak(kk) : !!rk.block && Ek(kk)
        }
      }, {
        key: "Alt-A",
        run: Ck
      }, {
        key: "Ctrl-m",
        mac: "Shift-Alt-m",
        run: kk => (kk.setTabFocusMode(), !0)
      }].concat([{
        key: "ArrowLeft",
        run: gk,
        shift: AR,
        preventDefault: !0
      }, {
        key: "Mod-ArrowLeft",
        mac: "Alt-ArrowLeft",
        run: kk => Wk(kk, !hk(kk)),
        shift: kk => ER(kk, !hk(kk)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowLeft",
        run: kk => uk(kk, (Rk => TR(kk, Rk, !hk(kk)))),
        shift: kk => yR(kk, (Rk => TR(kk, Rk, !hk(kk)))),
        preventDefault: !0
      }, {
        key: "ArrowRight",
        run: ek,
        shift: CR,
        preventDefault: !0
      }, {
        key: "Mod-ArrowRight",
        mac: "Alt-ArrowRight",
        run: kk => Wk(kk, hk(kk)),
        shift: kk => ER(kk, hk(kk)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowRight",
        run: kk => uk(kk, (Rk => TR(kk, Rk, hk(kk)))),
        shift: kk => yR(kk, (Rk => TR(kk, Rk, hk(kk)))),
        preventDefault: !0
      }, {
        key: "ArrowUp",
        run: RR,
        shift: LR,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowUp",
        run: dR,
        shift: SR
      }, {
        mac: "Ctrl-ArrowUp",
        run: QR,
        shift: BR
      }, {
        key: "ArrowDown",
        run: jR,
        shift: DR,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowDown",
        run: lR,
        shift: qR
      }, {
        mac: "Ctrl-ArrowDown",
        run: wR,
        shift: IR
      }, {
        key: "PageUp",
        run: QR,
        shift: BR
      }, {
        key: "PageDown",
        run: wR,
        shift: IR
      }, {
        key: "Home",
        run: kk => uk(kk, (Rk => TR(kk, Rk, !1))),
        shift: kk => yR(kk, (Rk => TR(kk, Rk, !1))),
        preventDefault: !0
      }, {
        key: "Mod-Home",
        run: dR,
        shift: SR
      }, {
        key: "End",
        run: kk => uk(kk, (Rk => TR(kk, Rk, !0))),
        shift: kk => yR(kk, (Rk => TR(kk, Rk, !0))),
        preventDefault: !0
      }, {
        key: "Mod-End",
        run: lR,
        shift: qR
      }, {
        key: "Enter",
        run: xR,
        shift: xR
      }, {
        key: "Mod-a",
        run: kk => {
          let {
            state: Rk,
            dispatch: jk
          } = kk;
          return jk(Rk.update({
            selection: {
              anchor: 0,
              head: Rk.doc.length
            },
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Backspace",
        run: zR,
        shift: zR,
        preventDefault: !0
      }, {
        key: "Delete",
        run: FR,
        preventDefault: !0
      }, {
        key: "Mod-Backspace",
        mac: "Alt-Backspace",
        run: ZR,
        preventDefault: !0
      }, {
        key: "Mod-Delete",
        mac: "Alt-Delete",
        run: kk => HR(kk, !0),
        preventDefault: !0
      }, {
        mac: "Mod-Backspace",
        run: kk => KR(kk, (Rk => {
          let jk = kk.moveToLineBoundary(Rk, !1).head;
          return Rk.head > jk ? jk : Math.max(0, Rk.head - 1)
        })),
        preventDefault: !0
      }, {
        mac: "Mod-Delete",
        run: kk => KR(kk, (Rk => {
          let jk = kk.moveToLineBoundary(Rk, !0).head;
          return Rk.head < jk ? jk : Math.min(kk.state.doc.length, Rk.head + 1)
        })),
        preventDefault: !0
      }].concat([{
        key: "Ctrl-b",
        run: gk,
        shift: AR,
        preventDefault: !0
      }, {
        key: "Ctrl-f",
        run: ek,
        shift: CR
      }, {
        key: "Ctrl-p",
        run: RR,
        shift: LR
      }, {
        key: "Ctrl-n",
        run: jR,
        shift: DR
      }, {
        key: "Ctrl-a",
        run: kk => uk(kk, (Rk => wk.n.cursor(kk.lineBlockAt(Rk.head).from, 1))),
        shift: kk => yR(kk, (Rk => wk.n.cursor(kk.lineBlockAt(Rk.head).from)))
      }, {
        key: "Ctrl-e",
        run: kk => uk(kk, (Rk => wk.n.cursor(kk.lineBlockAt(Rk.head).to, -1))),
        shift: kk => yR(kk, (Rk => wk.n.cursor(kk.lineBlockAt(Rk.head).to)))
      }, {
        key: "Ctrl-d",
        run: FR
      }, {
        key: "Ctrl-h",
        run: zR
      }, {
        key: "Ctrl-k",
        run: kk => KR(kk, (Rk => {
          let jk = kk.lineBlockAt(Rk.head).to;
          return Rk.head < jk ? jk : Math.min(kk.state.doc.length, Rk.head + 1)
        }))
      }, {
        key: "Ctrl-Alt-h",
        run: ZR
      }, {
        key: "Ctrl-o",
        run: kk => {
          let {
            state: Rk,
            dispatch: jk
          } = kk;
          if (Rk.readOnly) return !1;
          let rk = Rk.changeByRange((kk => ({
            changes: {
              from: kk.from,
              to: kk.to,
              insert: wk.K.of(["", ""])
            },
            range: wk.n.cursor(kk.from)
          })));
          return jk(Rk.update(rk, {
            scrollIntoView: !0,
            userEvent: "input"
          })), !0
        }
      }, {
        key: "Ctrl-t",
        run: kk => {
          let {
            state: Rk,
            dispatch: jk
          } = kk;
          if (Rk.readOnly) return !1;
          let rk = Rk.changeByRange((kk => {
            if (!kk.empty || 0 == kk.from || kk.from == Rk.doc.length) return {
              range: kk
            };
            let jk = kk.from,
              rk = Rk.doc.lineAt(jk),
              Yk = jk == rk.from ? jk - 1 : (0, wk.X)(rk.text, jk - rk.from, !1) + rk.from,
              Qk = jk == rk.to ? jk + 1 : (0, wk.X)(rk.text, jk - rk.from, !0) + rk.from;
            return {
              changes: {
                from: Yk,
                to: Qk,
                insert: Rk.doc.slice(jk, Qk).append(Rk.doc.slice(Yk, jk))
              },
              range: wk.n.cursor(Qk)
            }
          }));
          return !rk.changes.empty && (jk(Rk.update(rk, {
            scrollIntoView: !0,
            userEvent: "move.character"
          })), !0)
        }
      }, {
        key: "Ctrl-v",
        run: wR
      }].map((kk => ({
        mac: kk.key,
        run: kk.run,
        shift: kk.shift
      }))))),
      VR = {
        key: "Tab",
        run: vR,
        shift: fR
      };
    var sR = jk(55354),
      uR = jk(55291),
      PR = jk(55362),
      mR = function(kk) {
        void 0 === kk && (kk = {});
        var {
          crosshairCursor: Rk = !1
        } = kk, jk = [];
        !1 !== kk.closeBracketsKeymap && (jk = jk.concat(uR.g)), !1 !== kk.defaultKeymap && (jk = jk.concat(iR)), !1 !== kk.searchKeymap && (jk = jk.concat(sR.j)), !1 !== kk.historyKeymap && (jk = jk.concat(ik)), !1 !== kk.foldKeymap && (jk = jk.concat(ck.G)), !1 !== kk.completionKeymap && (jk = jk.concat(uR.q)), !1 !== kk.lintKeymap && (jk = jk.concat(PR.c));
        var rk = [];
        return !1 !== kk.lineNumbers && rk.push((0, Tk.M)()), !1 !== kk.highlightActiveLineGutter && rk.push((0, Tk.z)()), !1 !== kk.highlightSpecialChars && rk.push((0, Tk.F)()), !1 !== kk.history && rk.push(function() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return [Sk, lk.of(kk), Tk.h.domEventHandlers({
            beforeinput(kk, Rk) {
              let jk = "historyUndo" == kk.inputType ? nk : "historyRedo" == kk.inputType ? Kk : null;
              return !!jk && (kk.preventDefault(), jk(Rk))
            }
          })]
        }()), !1 !== kk.foldGutter && rk.push((0, ck.B)()), !1 !== kk.drawSelection && rk.push((0, Tk.s)()), !1 !== kk.dropCursor && rk.push((0, Tk.t)()), !1 !== kk.allowMultipleSelections && rk.push(wk.p.allowMultipleSelections.of(!0)), !1 !== kk.indentOnInput && rk.push((0, ck.S)()), !1 !== kk.syntaxHighlighting && rk.push((0, ck.bb)(ck.r, {
          fallback: !0
        })), !1 !== kk.bracketMatching && rk.push((0, ck.n)()), !1 !== kk.closeBrackets && rk.push((0, uR.j)()), !1 !== kk.autocompletion && rk.push((0, uR.e)()), !1 !== kk.rectangularSelection && rk.push((0, Tk.V)()), !1 !== Rk && rk.push((0, Tk.r)()), !1 !== kk.highlightActiveLine && rk.push((0, Tk.D)()), !1 !== kk.highlightSelectionMatches && rk.push((0, sR.f)()), kk.tabSize && "number" === typeof kk.tabSize && rk.push(ck.W.of(" ".repeat(kk.tabSize))), rk.concat([Tk.K.of(jk.flat())]).filter(Boolean)
      },
      hR = jk(55336);
    const gR = "#e5c07b",
      eR = "#e06c75",
      WR = "#56b6c2",
      OR = "#ffffff",
      MR = "#abb2bf",
      kj = "#7d8799",
      Rj = "#61afef",
      jj = "#98c379",
      rj = "#d19a66",
      Yj = "#c678dd",
      Qj = "#21252b",
      wj = "#2c313a",
      Tj = "#282c34",
      cj = "#353a42",
      yj = "#3E4451",
      Uj = "#528bff",
      Aj = Tk.h.theme({
        "&": {
          color: MR,
          backgroundColor: Tj
        },
        ".cm-content": {
          caretColor: Uj
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: Uj
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: yj
        },
        ".cm-panels": {
          backgroundColor: Qj,
          color: MR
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
          backgroundColor: Tj,
          color: kj,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: wj
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#ddd"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: cj
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: cj,
          borderBottomColor: cj
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: wj,
            color: MR
          }
        }
      }, {
        dark: !0
      }),
      Cj = ck.d.define([{
        tag: hR.k.keyword,
        color: Yj
      }, {
        tag: [hR.k.name, hR.k.deleted, hR.k.character, hR.k.propertyName, hR.k.macroName],
        color: eR
      }, {
        tag: [hR.k.function(hR.k.variableName), hR.k.labelName],
        color: Rj
      }, {
        tag: [hR.k.color, hR.k.constant(hR.k.name), hR.k.standard(hR.k.name)],
        color: rj
      }, {
        tag: [hR.k.definition(hR.k.name), hR.k.separator],
        color: MR
      }, {
        tag: [hR.k.typeName, hR.k.className, hR.k.number, hR.k.changed, hR.k.annotation, hR.k.modifier, hR.k.self, hR.k.namespace],
        color: gR
      }, {
        tag: [hR.k.operator, hR.k.operatorKeyword, hR.k.url, hR.k.escape, hR.k.regexp, hR.k.link, hR.k.special(hR.k.string)],
        color: WR
      }, {
        tag: [hR.k.meta, hR.k.comment],
        color: kj
      }, {
        tag: hR.k.strong,
        fontWeight: "bold"
      }, {
        tag: hR.k.emphasis,
        fontStyle: "italic"
      }, {
        tag: hR.k.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: hR.k.link,
        color: kj,
        textDecoration: "underline"
      }, {
        tag: hR.k.heading,
        fontWeight: "bold",
        color: eR
      }, {
        tag: [hR.k.atom, hR.k.bool, hR.k.special(hR.k.variableName)],
        color: rj
      }, {
        tag: [hR.k.processingInstruction, hR.k.string, hR.k.inserted],
        color: jj
      }, {
        tag: hR.k.invalid,
        color: OR
      }]),
      Ej = [Aj, (0, ck.bb)(Cj)];
    var Gj = Tk.h.theme({
      "&": {
        backgroundColor: "#fff"
      }
    }, {
      dark: !1
    });
    class Lj {
      constructor(kk, Rk) {
        this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = Rk, this.timeoutMS = Rk, this.callbacks.push(kk)
      }
      vA() {
        if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
          this.isTimeExhausted = !0;
          var kk = this.callbacks.slice();
          this.callbacks.length = 0, kk.forEach((kk => {
            try {
              kk()
            } catch (Rk) {
              console.error("TimeoutLatch callback error:", Rk)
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
    class Dj {
      constructor() {
        this.interval = null, this.latches = new Set
      }
      add(kk) {
        this.latches.add(kk), this.start()
      }
      remove(kk) {
        this.latches.delete(kk), 0 === this.latches.size && this.stop()
      }
      start() {
        null === this.interval && (this.interval = setInterval((() => {
          this.latches.forEach((kk => {
            kk.vA(), kk.isDone && this.remove(kk)
          }))
        }), 1))
      }
      stop() {
        null !== this.interval && (clearInterval(this.interval), this.interval = null)
      }
    }
    var bj = null,
      Bj = wk.e.define(),
      Ij = [];

    function dj(kk) {
      var {
        value: Rk,
        selection: jk,
        onChange: rk,
        onStatistics: Yk,
        onCreateEditor: ck,
        onUpdate: yk,
        extensions: Uk = Ij,
        autoFocus: Ak,
        theme: Ck = "light",
        height: Ek = null,
        minHeight: Gk = null,
        maxHeight: Lk = null,
        width: Dk = null,
        minWidth: bk = null,
        maxWidth: Bk = null,
        placeholder: Ik = "",
        editable: dk = !0,
        readOnly: lk = !1,
        indentWithTab: Sk = !0,
        basicSetup: qk = !0,
        root: nk,
        initialState: Kk
      } = kk, [ak, pk] = (0, Qk.useState)(), [zk, Fk] = (0, Qk.useState)(), [Hk, Zk] = (0, Qk.useState)(), tk = (0, Qk.useState)((() => ({
        current: null
      })))[0], Xk = (0, Qk.useState)((() => ({
        current: null
      })))[0], xk = Tk.h.theme({
        "&": {
          height: Ek,
          minHeight: Gk,
          maxHeight: Lk,
          width: Dk,
          minWidth: bk,
          maxWidth: Bk
        },
        "& .cm-scroller": {
          height: "100% !important"
        }
      }), Jk = Tk.h.updateListener.of((kk => {
        if (kk.docChanged && "function" === typeof rk && !kk.transactions.some((kk => kk.annotation(Bj)))) {
          tk.current ? tk.current.reset() : (tk.current = new Lj((() => {
            if (Xk.current) {
              var kk = Xk.current;
              Xk.current = null, kk()
            }
            tk.current = null
          }), 200), ("undefined" === typeof window ? new Dj : (bj || (bj = new Dj), bj)).add(tk.current));
          var Rk = kk.state.doc.toString();
          rk(Rk, kk)
        }
        Yk && Yk((kk => ({
          line: kk.state.doc.lineAt(kk.state.selection.main.from),
          lineCount: kk.state.doc.lines,
          lineBreak: kk.state.lineBreak,
          length: kk.state.doc.length,
          readOnly: kk.state.readOnly,
          tabSize: kk.state.tabSize,
          selection: kk.state.selection,
          selectionAsSingle: kk.state.selection.asSingle().main,
          AC: kk.state.selection.AC,
          selectionCode: kk.state.sliceDoc(kk.state.selection.main.from, kk.state.selection.main.to),
          selections: kk.state.selection.AC.map((Rk => kk.state.sliceDoc(Rk.from, Rk.to))),
          selectedText: kk.state.selection.AC.some((kk => !kk.empty))
        }))(kk))
      })), Nk = function(kk) {
        void 0 === kk && (kk = {});
        var {
          indentWithTab: Rk = !0,
          editable: jk = !0,
          readOnly: rk = !1,
          theme: Yk = "light",
          placeholder: Qk = "",
          basicSetup: ck = !0
        } = kk, yk = [];
        switch (Rk && yk.unshift(Tk.K.of([VR])), ck && ("boolean" === typeof ck ? yk.unshift(mR()) : yk.unshift(mR(ck))), Qk && yk.unshift((0, Tk.S)(Qk)), Yk) {
          case "light":
            yk.push(Gj);
            break;
          case "dark":
            yk.push(Ej);
            break;
          case "none":
            break;
          default:
            yk.push(Yk)
        }
        return !1 === jk && yk.push(Tk.h.editable.of(!1)), rk && yk.push(wk.p.readOnly.of(!0)), [...yk]
      }({
        theme: Ck,
        editable: dk,
        readOnly: lk,
        placeholder: Ik,
        indentWithTab: Sk,
        basicSetup: qk
      }), vk = [Jk, xk, ...Nk];
      return yk && "function" === typeof yk && vk.push(Tk.h.updateListener.of(yk)), vk = vk.concat(Uk), (0, Qk.useLayoutEffect)((() => {
        if (ak && !Hk) {
          var kk = {
              doc: Rk,
              selection: jk,
              extensions: vk
            },
            rk = Kk ? wk.p.fromJSON(Kk.json, kk, Kk.fields) : wk.p.create(kk);
          if (Zk(rk), !zk) {
            var Yk = new Tk.h({
              state: rk,
              parent: ak,
              root: nk
            });
            Fk(Yk), ck && ck(Yk, rk)
          }
        }
        return () => {
          zk && (Zk(void 0), Fk(void 0))
        }
      }), [ak, Hk]), (0, Qk.useEffect)((() => {
        kk.container && pk(kk.container)
      }), [kk.container]), (0, Qk.useEffect)((() => () => {
        zk && (zk.destroy(), Fk(void 0)), tk.current && (tk.current.cancel(), tk.current = null)
      }), [zk]), (0, Qk.useEffect)((() => {
        Ak && zk && zk.focus()
      }), [Ak, zk]), (0, Qk.useEffect)((() => {
        zk && zk.dispatch({
          effects: wk.F.reconfigure.of(vk)
        })
      }), [Ck, Uk, Ek, Gk, Lk, Dk, bk, Bk, Ik, dk, lk, Sk, qk, rk, yk]), (0, Qk.useEffect)((() => {
        if (void 0 !== Rk) {
          var kk = zk ? zk.state.doc.toString() : "";
          if (zk && Rk !== kk) {
            var jk = () => {
              zk && Rk !== zk.state.doc.toString() && zk.dispatch({
                changes: {
                  from: 0,
                  to: zk.state.doc.toString().length,
                  insert: Rk || ""
                },
                annotations: [Bj.of(!0)]
              })
            };
            tk.current && !tk.current.isDone ? Xk.current = jk : jk()
          }
        }
      }), [Rk, zk]), {
        state: Hk,
        setState: Zk,
        view: zk,
        setView: Fk,
        container: ak,
        setContainer: pk
      }
    }
    var lj = jk(1413),
      Sj = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly", "root", "initialState"],
      qj = (0, Qk.forwardRef)(((kk, Rk) => {
        var {
          className: jk,
          value: wk = "",
          selection: Tk,
          extensions: ck = [],
          onChange: yk,
          onStatistics: Uk,
          onCreateEditor: Ak,
          onUpdate: Ck,
          autoFocus: Ek,
          theme: Gk = "light",
          height: Lk,
          minHeight: Dk,
          maxHeight: bk,
          width: Bk,
          minWidth: Ik,
          maxWidth: dk,
          basicSetup: lk,
          placeholder: Sk,
          indentWithTab: qk,
          editable: nk,
          readOnly: Kk,
          root: ak,
          initialState: pk
        } = kk, zk = (0, Yk.b)(kk, Sj), Fk = (0, Qk.useRef)(null), {
          state: Hk,
          view: Zk,
          container: tk,
          setContainer: Xk
        } = dj({
          root: ak,
          value: wk,
          autoFocus: Ek,
          theme: Gk,
          height: Lk,
          minHeight: Dk,
          maxHeight: bk,
          width: Bk,
          minWidth: Ik,
          maxWidth: dk,
          basicSetup: lk,
          placeholder: Sk,
          indentWithTab: qk,
          editable: nk,
          readOnly: Kk,
          selection: Tk,
          onChange: yk,
          onStatistics: Uk,
          onCreateEditor: Ak,
          onUpdate: Ck,
          extensions: ck,
          initialState: pk
        });
        (0, Qk.useImperativeHandle)(Rk, (() => ({
          editor: Fk.current,
          state: Hk,
          view: Zk
        })), [Fk, tk, Hk, Zk]);
        var xk = (0, Qk.useCallback)((kk => {
          Fk.current = kk, Xk(kk)
        }), [Xk]);
        if ("string" !== typeof wk) throw new Error("value must be typeof string but got " + typeof wk);
        var Jk = "string" === typeof Gk ? "cm-theme-" + Gk : "cm-theme";
        return (0, lj.jsx)("div", (0, rk.c)({
          ref: xk,
          className: Jk + (jk ? " " + jk : "")
        }, zk))
      }));
    qj.displayName = "CodeMirror";
    const nj = qj
  },
  55319: (kk, Rk, jk) => {
    function rk() {
      var kk = arguments[0];
      "string" == typeof kk && (kk = document.createElement(kk));
      var Rk = 1,
        jk = arguments[1];
      if (jk && "object" == typeof jk && null == jk.nodeType && !Array.isArray(jk)) {
        for (var rk in jk)
          if (Object.prototype.hasOwnProperty.call(jk, rk)) {
            var Qk = jk[rk];
            "string" == typeof Qk ? kk.setAttribute(rk, Qk) : null != Qk && (kk[rk] = Qk)
          } Rk++
      }
      for (; Rk < arguments.length; Rk++) Yk(kk, arguments[Rk]);
      return kk
    }

    function Yk(kk, Rk) {
      if ("string" == typeof Rk) kk.appendChild(document.createTextNode(Rk));
      else if (null == Rk);
      else if (null != Rk.nodeType) kk.appendChild(Rk);
      else {
        if (!Array.isArray(Rk)) throw new RangeError("Unsupported child node: " + Rk);
        for (var jk = 0; jk < Rk.length; jk++) Yk(kk, Rk[jk])
      }
    }
    jk.d(Rk, {
      d: () => rk
    })
  },
  55311: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => wk
    });
    const rk = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
      Yk = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
      Qk = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
    class wk {
      constructor(kk, Rk) {
        this.rules = [];
        let {
          finish: jk
        } = Rk || {};

        function rk(kk) {
          return /^@/.test(kk) ? [kk] : kk.split(/,\s*/)
        }

        function Yk(kk, Rk, Qk, wk) {
          let Tk = [],
            ck = /^@(\w+)\b/.exec(kk[0]),
            yk = ck && "keyframes" == ck[1];
          if (ck && null == Rk) return Qk.push(kk[0] + ";");
          for (let jk in Rk) {
            let wk = Rk[jk];
            if (/&/.test(jk)) Yk(jk.split(/,\s*/).map((Rk => kk.map((kk => Rk.replace(/&/, kk))))).reduce(((kk, Rk) => kk.concat(Rk))), wk, Qk);
            else if (wk && "object" == typeof wk) {
              if (!ck) throw new RangeError("The value of a property (" + jk + ") should be a primitive value.");
              Yk(rk(jk), wk, Tk, yk)
            } else null != wk && Tk.push(jk.replace(/_.*/, "").replace(/[A-Z]/g, (kk => "-" + kk.toLowerCase())) + ": " + wk + ";")
          }(Tk.length || yk) && Qk.push((!jk || ck || wk ? kk : kk.map(jk)).join(", ") + " {" + Tk.join(" ") + "}")
        }
        for (let Qk in kk) Yk(rk(Qk), kk[Qk], this.rules)
      }
      getRules() {
        return this.rules.join("\n")
      }
      static newName() {
        let kk = Qk[rk] || 1;
        return Qk[rk] = kk + 1, "\u037c" + kk.toString(36)
      }
      static mount(kk, Rk, jk) {
        let rk = kk[Yk],
          Qk = jk && jk.nonce;
        rk ? Qk && rk.setNonce(Qk) : rk = new ck(kk, Qk), rk.mount(Array.isArray(Rk) ? Rk : [Rk], kk)
      }
    }
    let Tk = new Map;
    class ck {
      constructor(kk, Rk) {
        let jk = kk.ownerDocument || kk,
          rk = jk.defaultView;
        if (!kk.head && kk.adoptedStyleSheets && rk.CSSStyleSheet) {
          let Rk = Tk.get(jk);
          if (Rk) return kk[Yk] = Rk;
          this.sheet = new rk.CSSStyleSheet, Tk.set(jk, this)
        } else this.styleTag = jk.createElement("style"), Rk && this.styleTag.setAttribute("nonce", Rk);
        this.modules = [], kk[Yk] = this
      }
      mount(kk, Rk) {
        let jk = this.sheet,
          rk = 0,
          Yk = 0;
        for (let Qk = 0; Qk < kk.length; Qk++) {
          let Rk = kk[Qk],
            wk = this.modules.indexOf(Rk);
          if (wk < Yk && wk > -1 && (this.modules.splice(wk, 1), Yk--, wk = -1), -1 == wk) {
            if (this.modules.splice(Yk++, 0, Rk), jk)
              for (let kk = 0; kk < Rk.rules.length; kk++) jk.insertRule(Rk.rules[kk], rk++)
          } else {
            for (; Yk < wk;) rk += this.modules[Yk++].rules.length;
            rk += Rk.rules.length, Yk++
          }
        }
        if (jk) Rk.adoptedStyleSheets.indexOf(this.sheet) < 0 && (Rk.adoptedStyleSheets = [this.sheet, ...Rk.adoptedStyleSheets]);
        else {
          let kk = "";
          for (let Rk = 0; Rk < this.modules.length; Rk++) kk += this.modules[Rk].getRules() + "\n";
          this.styleTag.textContent = kk;
          let jk = Rk.head || Rk;
          this.styleTag.parentNode != jk && jk.insertBefore(this.styleTag, jk.firstChild)
        }
      }
      setNonce(kk) {
        this.styleTag && this.styleTag.getAttribute("nonce") != kk && this.styleTag.setAttribute("nonce", kk)
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);