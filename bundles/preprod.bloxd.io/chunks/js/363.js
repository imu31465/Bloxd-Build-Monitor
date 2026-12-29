export const id = 363;
export const ids = [363];
export const modules = {
  55360: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Me,
      g: () => pe,
      k: () => ce,
      n: () => Gk,
      q: () => je,
      u: () => Vk,
      y: () => ue
    });
    var Xk = Ck(55367),
      Sk = Ck(55372),
      Tk = Ck(55392);
    class wk {
      constructor(kk, ek, Ck, Xk) {
        this.state = kk, this.pos = ek, this.explicit = Ck, this.view = Xk, this.abortListeners = [], this.abortOnDocChange = !1
      }
      tokenBefore(kk) {
        let ek = (0, Tk.bb)(this.state).resolveInner(this.pos, -1);
        for (; ek && kk.indexOf(ek.name) < 0;) ek = ek.parent;
        return ek ? {
          from: ek.from,
          to: this.pos,
          text: this.state.sliceDoc(ek.from, this.pos),
          type: ek.type
        } : null
      }
      matchBefore(kk) {
        let ek = this.state.doc.lineAt(this.pos),
          Ck = Math.max(ek.from, this.pos - 250),
          Xk = ek.text.slice(Ck - ek.from, this.pos - ek.from),
          Sk = Xk.search(uk(kk, !1));
        return Sk < 0 ? null : {
          from: Ck + Sk,
          to: this.pos,
          text: Xk.slice(Sk)
        }
      }
      get aborted() {
        return null == this.abortListeners
      }
      addEventListener(kk, ek, Ck) {
        "abort" == kk && this.abortListeners && (this.abortListeners.push(ek), Ck && Ck.onDocChange && (this.abortOnDocChange = !0))
      }
    }

    function ik(kk) {
      let ek = Object.keys(kk).join(""),
        Ck = /\w/.test(ek);
      return Ck && (ek = ek.replace(/\w/g, "")), `[${Ck?"\\w":""}${ek.replace(/[^\w\s]/g,"\\$&")}]`
    }

    function Gk(kk) {
      let ek = kk.map((kk => "string" == typeof kk ? {
          label: kk
        } : kk)),
        [Ck, Xk] = ek.every((kk => /^\w+$/.test(kk.label))) ? [/\w*$/, /\w+$/] : function(kk) {
          let ek = Object.create(null),
            Ck = Object.create(null);
          for (let {
              label: Sk
            }
            of kk) {
            ek[Sk[0]] = !0;
            for (let kk = 1; kk < Sk.length; kk++) Ck[Sk[kk]] = !0
          }
          let Xk = ik(ek) + ik(Ck) + "*$";
          return [new RegExp("^" + Xk), new RegExp(Xk)]
        }(ek);
      return kk => {
        let Sk = kk.matchBefore(Xk);
        return Sk || kk.explicit ? {
          from: Sk ? Sk.from : kk.pos,
          options: ek,
          validFor: Ck
        } : null
      }
    }

    function Vk(kk, ek) {
      return Ck => {
        for (let ek = (0, Tk.bb)(Ck.state).resolveInner(Ck.pos, -1); ek; ek = ek.parent) {
          if (kk.indexOf(ek.name) > -1) return null;
          if (ek.type.isTop) break
        }
        return ek(Ck)
      }
    }
    class Yk {
      constructor(kk, ek, Ck, Xk) {
        this.completion = kk, this.source = ek, this.match = Ck, this.score = Xk
      }
    }

    function dk(kk) {
      return kk.selection.main.from
    }

    function uk(kk, ek) {
      var Ck;
      let {
        source: Xk
      } = kk, Sk = ek && "^" != Xk[0], Tk = "$" != Xk[Xk.length - 1];
      return Sk || Tk ? new RegExp(`${Sk?"^":""}(?:${Xk})${Tk?"$":""}`, null !== (Ck = kk.flags) && void 0 !== Ck ? Ck : kk.ignoreCase ? "i" : "") : kk
    }
    const Kk = Xk.b.define();

    function Qk(kk, ek, Ck, Sk) {
      let {
        main: Tk
      } = kk.selection, wk = Ck - Tk.from, ik = Sk - Tk.from;
      return {
        ...kk.changeByRange((Gk => {
          if (Gk != Tk && Ck != Sk && kk.sliceDoc(Gk.from + wk, Gk.from + ik) != kk.sliceDoc(Ck, Sk)) return {
            range: Gk
          };
          let Vk = kk.toText(ek);
          return {
            changes: {
              from: Gk.from + wk,
              to: Sk == Tk.from ? Gk.to : Gk.from + ik,
              insert: Vk
            },
            range: Xk.j.cursor(Gk.from + wk + Vk.length)
          }
        })),
        scrollIntoView: !0,
        userEvent: "input.complete"
      }
    }
    const Jk = new WeakMap;

    function Pk(kk) {
      if (!Array.isArray(kk)) return kk;
      let ek = Jk.get(kk);
      return ek || Jk.set(kk, ek = Gk(kk)), ek
    }
    const xk = Xk.C.define(),
      ck = Xk.C.define();
    class Ak {
      constructor(kk) {
        this.pattern = kk, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
        for (let ek = 0; ek < kk.length;) {
          let Ck = (0, Xk.N)(kk, ek),
            Sk = (0, Xk.Q)(Ck);
          this.chars.push(Ck);
          let Tk = kk.slice(ek, ek + Sk),
            wk = Tk.toUpperCase();
          this.folded.push((0, Xk.N)(wk == Tk ? Tk.toLowerCase() : wk, 0)), ek += Sk
        }
        this.astral = kk.length != this.chars.length
      }
      ret(kk, ek) {
        return this.score = kk, this.matched = ek, this
      }
      match(kk) {
        if (0 == this.pattern.length) return this.ret(-100, []);
        if (kk.length < this.pattern.length) return null;
        let {
          chars: ek,
          folded: Ck,
          any: Sk,
          precise: Tk,
          byWord: wk
        } = this;
        if (1 == ek.length) {
          let Sk = (0, Xk.N)(kk, 0),
            Tk = (0, Xk.Q)(Sk),
            wk = Tk == kk.length ? 0 : -100;
          if (Sk == ek[0]);
          else {
            if (Sk != Ck[0]) return null;
            wk += -200
          }
          return this.ret(wk, [0, Tk])
        }
        let ik = kk.indexOf(this.pattern);
        if (0 == ik) return this.ret(kk.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
        let Gk = ek.length,
          Vk = 0;
        if (ik < 0) {
          for (let Tk = 0, wk = Math.min(kk.length, 200); Tk < wk && Vk < Gk;) {
            let wk = (0, Xk.N)(kk, Tk);
            wk != ek[Vk] && wk != Ck[Vk] || (Sk[Vk++] = Tk), Tk += (0, Xk.Q)(wk)
          }
          if (Vk < Gk) return null
        }
        let Yk = 0,
          dk = 0,
          uk = !1,
          Kk = 0,
          Qk = -1,
          Jk = -1,
          Pk = /[a-z]/.test(kk),
          xk = !0;
        for (let ck = 0, Ak = Math.min(kk.length, 200), yk = 0; ck < Ak && dk < Gk;) {
          let Sk = (0, Xk.N)(kk, ck);
          ik < 0 && (Yk < Gk && Sk == ek[Yk] && (Tk[Yk++] = ck), Kk < Gk && (Sk == ek[Kk] || Sk == Ck[Kk] ? (0 == Kk && (Qk = ck), Jk = ck + 1, Kk++) : Kk = 0));
          let Vk, Ak = Sk < 255 ? Sk >= 48 && Sk <= 57 || Sk >= 97 && Sk <= 122 ? 2 : Sk >= 65 && Sk <= 90 ? 1 : 0 : (Vk = (0, Xk.Y)(Sk)) != Vk.toLowerCase() ? 1 : Vk != Vk.toUpperCase() ? 2 : 0;
          (!ck || 1 == Ak && Pk || 0 == yk && 0 != Ak) && (ek[dk] == Sk || Ck[dk] == Sk && (uk = !0) ? wk[dk++] = ck : wk.length && (xk = !1)), yk = Ak, ck += (0, Xk.Q)(Sk)
        }
        return dk == Gk && 0 == wk[0] && xk ? this.result((uk ? -200 : 0) - 100, wk, kk) : Kk == Gk && 0 == Qk ? this.ret(-200 - kk.length + (Jk == kk.length ? 0 : -100), [0, Jk]) : ik > -1 ? this.ret(-700 - kk.length, [ik, ik + this.pattern.length]) : Kk == Gk ? this.ret(-900 - kk.length, [Qk, Jk]) : dk == Gk ? this.result((uk ? -200 : 0) - 100 - 700 + (xk ? 0 : -1100), wk, kk) : 2 == ek.length ? null : this.result((Sk[0] ? -700 : 0) - 200 - 1100, Sk, kk)
      }
      result(kk, ek, Ck) {
        let Sk = [],
          Tk = 0;
        for (let wk of ek) {
          let kk = wk + (this.astral ? (0, Xk.Q)((0, Xk.N)(Ck, wk)) : 1);
          Tk && Sk[Tk - 1] == wk ? Sk[Tk - 1] = kk : (Sk[Tk++] = wk, Sk[Tk++] = kk)
        }
        return this.ret(kk - Ck.length, Sk)
      }
    }
    class yk {
      constructor(kk) {
        this.pattern = kk, this.matched = [], this.score = 0, this.folded = kk.toLowerCase()
      }
      match(kk) {
        if (kk.length < this.pattern.length) return null;
        let ek = kk.slice(0, this.pattern.length),
          Ck = ek == this.pattern ? 0 : ek.toLowerCase() == this.folded ? -200 : null;
        return null == Ck ? null : (this.matched = [0, ek.length], this.score = Ck + (kk.length == this.pattern.length ? 0 : -100), this)
      }
    }
    const Uk = Xk.o.define({
      combine: kk => (0, Xk.R)(kk, {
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
        positionInfo: lk,
        filterStrict: !1,
        compareCompletions: (kk, ek) => (kk.sortText || kk.label).localeCompare(ek.sortText || ek.label),
        interactionDelay: 75,
        updateSyncTime: 100
      }, {
        defaultKeymap: (kk, ek) => kk && ek,
        closeOnBlur: (kk, ek) => kk && ek,
        icons: (kk, ek) => kk && ek,
        tooltipClass: (kk, ek) => Ck => Rk(kk(Ck), ek(Ck)),
        optionClass: (kk, ek) => Ck => Rk(kk(Ck), ek(Ck)),
        addToOptions: (kk, ek) => kk.concat(ek),
        filterStrict: (kk, ek) => kk || ek
      })
    });

    function Rk(kk, ek) {
      return kk ? ek ? kk + " " + ek : kk : ek
    }

    function lk(kk, ek, Ck, Xk, Tk, wk) {
      let ik, Gk, Vk = kk.textDirection == Sk.f.RTL,
        Yk = Vk,
        dk = !1,
        uk = "top",
        Kk = ek.left - Tk.left,
        Qk = Tk.right - ek.right,
        Jk = Xk.right - Xk.left,
        Pk = Xk.bottom - Xk.top;
      if (Yk && Kk < Math.min(Jk, Qk) ? Yk = !1 : !Yk && Qk < Math.min(Jk, Kk) && (Yk = !0), Jk <= (Yk ? Kk : Qk)) ik = Math.max(Tk.top, Math.min(Ck.top, Tk.bottom - Pk)) - ek.top, Gk = Math.min(400, Yk ? Kk : Qk);
      else {
        dk = !0, Gk = Math.min(400, (Vk ? ek.right : Tk.right - ek.left) - 30);
        let kk = Tk.bottom - ek.bottom;
        kk >= Pk || kk > ek.top ? ik = Ck.bottom - ek.top : (uk = "bottom", ik = ek.bottom - Ck.top)
      }
      return {
        style: `${uk}: ${ik/((ek.bottom-ek.top)/wk.offsetHeight)}px; max-width: ${Gk/((ek.right-ek.left)/wk.offsetWidth)}px`,
        class: "cm-completionInfo-" + (dk ? Vk ? "left-narrow" : "right-narrow" : Yk ? "left" : "right")
      }
    }
    const pk = Xk.C.define();

    function nk(kk, ek, Ck) {
      if (kk <= Ck) return {
        from: 0,
        to: kk
      };
      if (ek < 0 && (ek = 0), ek <= kk >> 1) {
        let kk = Math.floor(ek / Ck);
        return {
          from: kk * Ck,
          to: (kk + 1) * Ck
        }
      }
      let Xk = Math.floor((kk - ek) / Ck);
      return {
        from: kk - (Xk + 1) * Ck,
        to: kk - Xk * Ck
      }
    }
    class fk {
      constructor(kk, ek, Ck) {
        this.view = kk, this.stateField = ek, this.applyCompletion = Ck, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
          read: () => this.measureInfo(),
          write: kk => this.placeInfo(kk),
          key: this
        }, this.space = null, this.currentClass = "";
        let Xk = kk.state.field(ek),
          {
            options: Sk,
            selected: Tk
          } = Xk.open,
          wk = kk.state.facet(Uk);
        this.optionContent = function(kk) {
          let ek = kk.addToOptions.slice();
          return kk.icons && ek.push({
            render(kk) {
              let ek = document.createElement("div");
              return ek.classList.add("cm-completionIcon"), kk.type && ek.classList.add(...kk.type.split(/\s+/g).map((kk => "cm-completionIcon-" + kk))), ek.setAttribute("aria-hidden", "true"), ek
            },
            position: 20
          }), ek.push({
            render(kk, ek, Ck, Xk) {
              let Sk = document.createElement("span");
              Sk.className = "cm-completionLabel";
              let Tk = kk.displayLabel || kk.label,
                wk = 0;
              for (let ik = 0; ik < Xk.length;) {
                let kk = Xk[ik++],
                  ek = Xk[ik++];
                kk > wk && Sk.appendChild(document.createTextNode(Tk.slice(wk, kk)));
                let Ck = Sk.appendChild(document.createElement("span"));
                Ck.appendChild(document.createTextNode(Tk.slice(kk, ek))), Ck.className = "cm-completionMatchedText", wk = ek
              }
              return wk < Tk.length && Sk.appendChild(document.createTextNode(Tk.slice(wk))), Sk
            },
            position: 50
          }, {
            render(kk) {
              if (!kk.detail) return null;
              let ek = document.createElement("span");
              return ek.className = "cm-completionDetail", ek.textContent = kk.detail, ek
            },
            position: 80
          }), ek.sort(((kk, ek) => kk.position - ek.position)).map((kk => kk.render))
        }(wk), this.optionClass = wk.optionClass, this.tooltipClass = wk.tooltipClass, this.range = nk(Sk.length, Tk, wk.maxRenderedOptions), this.dom = document.createElement("div"), this.dom.className = "cm-tooltip-autocomplete", this.updateTooltipClass(kk.state), this.dom.addEventListener("mousedown", (Ck => {
          let {
            options: Xk
          } = kk.state.field(ek).open;
          for (let ek, Sk = Ck.target; Sk && Sk != this.dom; Sk = Sk.parentNode)
            if ("LI" == Sk.nodeName && (ek = /-(\d+)$/.exec(Sk.id)) && +ek[1] < Xk.length) return this.applyCompletion(kk, Xk[+ek[1]]), void Ck.preventDefault();
          if (Ck.target == this.list) {
            let ek = this.list.classList.contains("cm-completionListIncompleteTop") && Ck.clientY < this.list.firstChild.getBoundingClientRect().top ? this.range.from - 1 : this.list.classList.contains("cm-completionListIncompleteBottom") && Ck.clientY > this.list.lastChild.getBoundingClientRect().bottom ? this.range.to : null;
            null != ek && (kk.dispatch({
              effects: pk.of(ek)
            }), Ck.preventDefault())
          }
        })), this.dom.addEventListener("focusout", (ek => {
          let Ck = kk.state.field(this.stateField, !1);
          Ck && Ck.tooltip && kk.state.facet(Uk).closeOnBlur && ek.relatedTarget != kk.contentDOM && kk.dispatch({
            effects: ck.of(null)
          })
        })), this.showOptions(Sk, Xk.id)
      }
      mount() {
        this.updateSel()
      }
      showOptions(kk, ek) {
        this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(kk, ek, this.range)), this.list.addEventListener("scroll", (() => {
          this.info && this.view.requestMeasure(this.placeInfoReq)
        }))
      }
      update(kk) {
        var ek;
        let Ck = kk.state.field(this.stateField),
          Xk = kk.startState.field(this.stateField);
        if (this.updateTooltipClass(kk.state), Ck != Xk) {
          let {
            options: Sk,
            selected: Tk,
            disabled: wk
          } = Ck.open;
          Xk.open && Xk.open.options == Sk || (this.range = nk(Sk.length, Tk, kk.state.facet(Uk).maxRenderedOptions), this.showOptions(Sk, Ck.id)), this.updateSel(), wk != (null === (ek = Xk.open) || void 0 === ek ? void 0 : ek.disabled) && this.dom.classList.toggle("cm-tooltip-autocomplete-disabled", !!wk)
        }
      }
      updateTooltipClass(kk) {
        let ek = this.tooltipClass(kk);
        if (ek != this.currentClass) {
          for (let kk of this.currentClass.split(" ")) kk && this.dom.classList.remove(kk);
          for (let kk of ek.split(" ")) kk && this.dom.classList.add(kk);
          this.currentClass = ek
        }
      }
      positioned(kk) {
        this.space = kk, this.info && this.view.requestMeasure(this.placeInfoReq)
      }
      updateSel() {
        let kk = this.view.state.field(this.stateField),
          ek = kk.open;
        (ek.selected > -1 && ek.selected < this.range.from || ek.selected >= this.range.to) && (this.range = nk(ek.options.length, ek.selected, this.view.state.facet(Uk).maxRenderedOptions), this.showOptions(ek.options, kk.id));
        let Ck = this.updateSelectedOption(ek.selected);
        if (Ck) {
          this.destroyInfo();
          let {
            completion: Xk
          } = ek.options[ek.selected], {
            info: Tk
          } = Xk;
          if (!Tk) return;
          let wk = "string" === typeof Tk ? document.createTextNode(Tk) : Tk(Xk);
          if (!wk) return;
          "then" in wk ? wk.then((ek => {
            ek && this.view.state.field(this.stateField, !1) == kk && this.addInfoPane(ek, Xk)
          })).catch((kk => (0, Sk.U)(this.view.state, kk, "completion info"))) : (this.addInfoPane(wk, Xk), Ck.setAttribute("aria-describedby", this.info.id))
        }
      }
      addInfoPane(kk, ek) {
        this.destroyInfo();
        let Ck = this.info = document.createElement("div");
        if (Ck.className = "cm-tooltip cm-completionInfo", Ck.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != kk.nodeType) Ck.appendChild(kk), this.infoDestroy = null;
        else {
          let {
            dom: ek,
            destroy: Xk
          } = kk;
          Ck.appendChild(ek), this.infoDestroy = Xk || null
        }
        this.dom.appendChild(Ck), this.view.requestMeasure(this.placeInfoReq)
      }
      updateSelectedOption(kk) {
        let ek = null;
        for (let Ck = this.list.firstChild, Xk = this.range.from; Ck; Ck = Ck.nextSibling, Xk++) "LI" == Ck.nodeName && Ck.id ? Xk == kk ? Ck.hasAttribute("aria-selected") || (Ck.setAttribute("aria-selected", "true"), ek = Ck) : Ck.hasAttribute("aria-selected") && (Ck.removeAttribute("aria-selected"), Ck.removeAttribute("aria-describedby")) : Xk--;
        return ek && function(kk, ek) {
          let Ck = kk.getBoundingClientRect(),
            Xk = ek.getBoundingClientRect(),
            Sk = Ck.height / kk.offsetHeight;
          Xk.top < Ck.top ? kk.scrollTop -= (Ck.top - Xk.top) / Sk : Xk.bottom > Ck.bottom && (kk.scrollTop += (Xk.bottom - Ck.bottom) / Sk)
        }(this.list, ek), ek
      }
      measureInfo() {
        let kk = this.dom.querySelector("[aria-selected]");
        if (!kk || !this.info) return null;
        let ek = this.dom.getBoundingClientRect(),
          Ck = this.info.getBoundingClientRect(),
          Xk = kk.getBoundingClientRect(),
          Sk = this.space;
        if (!Sk) {
          let kk = this.dom.ownerDocument.documentElement;
          Sk = {
            left: 0,
            top: 0,
            right: kk.clientWidth,
            bottom: kk.clientHeight
          }
        }
        return Xk.top > Math.min(Sk.bottom, ek.bottom) - 10 || Xk.bottom < Math.max(Sk.top, ek.top) + 10 ? null : this.view.state.facet(Uk).positionInfo(this.view, ek, Xk, Ck, Sk, this.dom)
      }
      placeInfo(kk) {
        this.info && (kk ? (kk.style && (this.info.style.cssText = kk.style), this.info.className = "cm-tooltip cm-completionInfo " + (kk.class || "")) : this.info.style.cssText = "top: -1e6px")
      }
      createListBox(kk, ek, Ck) {
        const Xk = document.createElement("ul");
        Xk.id = ek, Xk.setAttribute("role", "listbox"), Xk.setAttribute("aria-expanded", "true"), Xk.setAttribute("aria-label", this.view.state.phrase("Completions")), Xk.addEventListener("mousedown", (kk => {
          kk.target == Xk && kk.preventDefault()
        }));
        let Sk = null;
        for (let Tk = Ck.from; Tk < Ck.to; Tk++) {
          let {
            completion: wk,
            match: ik
          } = kk[Tk], {
            section: Gk
          } = wk;
          if (Gk) {
            let kk = "string" == typeof Gk ? Gk : Gk.name;
            if (kk != Sk && (Tk > Ck.from || 0 == Ck.from))
              if (Sk = kk, "string" != typeof Gk && Gk.header) Xk.appendChild(Gk.header(Gk));
              else {
                Xk.appendChild(document.createElement("completion-section")).textContent = kk
              }
          }
          const Vk = Xk.appendChild(document.createElement("li"));
          Vk.id = ek + "-" + Tk, Vk.setAttribute("role", "option");
          let Yk = this.optionClass(wk);
          Yk && (Vk.className = Yk);
          for (let kk of this.optionContent) {
            let ek = kk(wk, this.view.state, this.view, ik);
            ek && Vk.appendChild(ek)
          }
        }
        return Ck.from && Xk.classList.add("cm-completionListIncompleteTop"), Ck.to < kk.length && Xk.classList.add("cm-completionListIncompleteBottom"), Xk
      }
      destroyInfo() {
        this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
      }
      destroy() {
        this.destroyInfo()
      }
    }

    function Zk(kk, ek) {
      return Ck => new fk(Ck, kk, ek)
    }

    function ak(kk) {
      return 100 * (kk.boost || 0) + (kk.apply ? 10 : 0) + (kk.info ? 5 : 0) + (kk.type ? 1 : 0)
    }
    class qk {
      constructor(kk, ek, Ck, Xk, Sk, Tk) {
        this.options = kk, this.attrs = ek, this.tooltip = Ck, this.timestamp = Xk, this.selected = Sk, this.disabled = Tk
      }
      setSelected(kk, ek) {
        return kk == this.selected || kk >= this.options.length ? this : new qk(this.options, jk(ek, kk), this.tooltip, this.timestamp, kk, this.disabled)
      }
      static build(kk, ek, Ck, Xk, Sk, Tk) {
        if (Xk && !Tk && kk.some((kk => kk.isPending))) return Xk.setDisabled();
        let wk = function(kk, ek) {
          let Ck = [],
            Xk = null,
            Sk = null,
            Tk = kk => {
              Ck.push(kk);
              let {
                section: ek
              } = kk.completion;
              if (ek) {
                Xk || (Xk = []);
                let kk = "string" == typeof ek ? ek : ek.name;
                Xk.some((ek => ek.name == kk)) || Xk.push("string" == typeof ek ? {
                  name: kk
                } : ek)
              }
            },
            wk = ek.facet(Uk);
          for (let dk of kk)
            if (dk.hasResult()) {
              let kk = dk.result.getMatch;
              if (!1 === dk.result.filter)
                for (let ek of dk.result.options) Tk(new Yk(ek, dk.source, kk ? kk(ek) : [], 1e9 - Ck.length));
              else {
                let Ck, Xk = ek.sliceDoc(dk.from, dk.to),
                  ik = wk.filterStrict ? new yk(Xk) : new Ak(Xk);
                for (let ek of dk.result.options)
                  if (Ck = ik.match(ek.label)) {
                    let Xk = ek.displayLabel ? kk ? kk(ek, Ck.matched) : [] : Ck.matched,
                      wk = Ck.score + (ek.boost || 0);
                    if (Tk(new Yk(ek, dk.source, Xk, wk)), "object" == typeof ek.section && "dynamic" === ek.section.rank) {
                      let {
                        name: kk
                      } = ek.section;
                      Sk || (Sk = Object.create(null)), Sk[kk] = Math.max(wk, Sk[kk] || -1e9)
                    }
                  }
              }
            } if (Xk) {
            let kk = Object.create(null),
              ek = 0,
              Tk = (kk, ek) => ("dynamic" === kk.rank && "dynamic" === ek.rank ? Sk[ek.name] - Sk[kk.name] : 0) || ("number" == typeof kk.rank ? kk.rank : 1e9) - ("number" == typeof ek.rank ? ek.rank : 1e9) || (kk.name < ek.name ? -1 : 1);
            for (let Ck of Xk.sort(Tk)) ek -= 1e5, kk[Ck.name] = ek;
            for (let Xk of Ck) {
              let {
                section: ek
              } = Xk.completion;
              ek && (Xk.score += kk["string" == typeof ek ? ek : ek.name])
            }
          }
          let ik = [],
            Gk = null,
            Vk = wk.compareCompletions;
          for (let Yk of Ck.sort(((kk, ek) => ek.score - kk.score || Vk(kk.completion, ek.completion)))) {
            let kk = Yk.completion;
            !Gk || Gk.label != kk.label || Gk.detail != kk.detail || null != Gk.type && null != kk.type && Gk.type != kk.type || Gk.apply != kk.apply || Gk.boost != kk.boost ? ik.push(Yk) : ak(Yk.completion) > ak(Gk) && (ik[ik.length - 1] = Yk), Gk = Yk.completion
          }
          return ik
        }(kk, ek);
        if (!wk.length) return Xk && kk.some((kk => kk.isPending)) ? Xk.setDisabled() : null;
        let ik = ek.facet(Uk).selectOnOpen ? 0 : -1;
        if (Xk && Xk.selected != ik && -1 != Xk.selected) {
          let kk = Xk.options[Xk.selected].completion;
          for (let ek = 0; ek < wk.length; ek++)
            if (wk[ek].completion == kk) {
              ik = ek;
              break
            }
        }
        return new qk(wk, jk(Ck, ik), {
          pos: kk.reduce(((kk, ek) => ek.hasResult() ? Math.min(kk, ek.from) : kk), 1e8),
          create: tk,
          above: Sk.aboveCursor
        }, Xk ? Xk.timestamp : Date.now(), ik, !1)
      }
      map(kk) {
        return new qk(this.options, this.attrs, {
          ...this.tooltip,
          pos: kk.mapPos(this.tooltip.pos)
        }, this.timestamp, this.selected, this.disabled)
      }
      setDisabled() {
        return new qk(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
      }
    }
    class bk {
      constructor(kk, ek, Ck) {
        this.active = kk, this.id = ek, this.open = Ck
      }
      static start() {
        return new bk(Lk, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
      }
      update(kk) {
        let {
          state: ek
        } = kk, Ck = ek.facet(Uk), Xk = (Ck.override || ek.languageDataAt("autocomplete", dk(ek)).map(Pk)).map((ek => (this.active.find((kk => kk.source == ek)) || new hk(ek, this.active.some((kk => 0 != kk.state)) ? 1 : 0)).update(kk, Ck)));
        Xk.length == this.active.length && Xk.every(((kk, ek) => kk == this.active[ek])) && (Xk = this.active);
        let Sk = this.open,
          Tk = kk.effects.some((kk => kk.is(Ek)));
        Sk && kk.docChanged && (Sk = Sk.map(kk.changes)), kk.selection || Xk.some((ek => ek.hasResult() && kk.changes.touchesRange(ek.from, ek.to))) || ! function(kk, ek) {
          if (kk == ek) return !0;
          for (let Ck = 0, Xk = 0;;) {
            for (; Ck < kk.length && !kk[Ck].hasResult();) Ck++;
            for (; Xk < ek.length && !ek[Xk].hasResult();) Xk++;
            let Sk = Ck == kk.length,
              Tk = Xk == ek.length;
            if (Sk || Tk) return Sk == Tk;
            if (kk[Ck++].result != ek[Xk++].result) return !1
          }
        }(Xk, this.active) || Tk ? Sk = qk.build(Xk, ek, this.id, Sk, Ck, Tk) : Sk && Sk.disabled && !Xk.some((kk => kk.isPending)) && (Sk = null), !Sk && Xk.every((kk => !kk.isPending)) && Xk.some((kk => kk.hasResult())) && (Xk = Xk.map((kk => kk.hasResult() ? new hk(kk.source, 0) : kk)));
        for (let wk of kk.effects) wk.is(pk) && (Sk = Sk && Sk.setSelected(wk.value, this.id));
        return Xk == this.active && Sk == this.open ? this : new bk(Xk, this.id, Sk)
      }
      get tooltip() {
        return this.open ? this.open.tooltip : null
      }
      get attrs() {
        return this.open ? this.open.attrs : this.active.length ? rk : Mk
      }
    }
    const rk = {
        "aria-autocomplete": "list"
      },
      Mk = {};

    function jk(kk, ek) {
      let Ck = {
        "aria-autocomplete": "list",
        "aria-haspopup": "listbox",
        "aria-controls": kk
      };
      return ek > -1 && (Ck["aria-activedescendant"] = kk + "-" + ek), Ck
    }
    const Lk = [];

    function zk(kk, ek) {
      if (kk.isUserEvent("input.complete")) {
        let Ck = kk.annotation(Kk);
        if (Ck && ek.activateOnCompletion(Ck)) return 12
      }
      let Ck = kk.isUserEvent("input.type");
      return Ck && ek.activateOnTyping ? 5 : Ck ? 1 : kk.isUserEvent("delete.backward") ? 2 : kk.selection ? 8 : kk.docChanged ? 16 : 0
    }
    class hk {
      constructor(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.source = kk, this.state = ek, this.explicit = Ck
      }
      hasResult() {
        return !1
      }
      get isPending() {
        return 1 == this.state
      }
      update(kk, ek) {
        let Ck = zk(kk, ek),
          Xk = this;
        (8 & Ck || 16 & Ck && this.touches(kk)) && (Xk = new hk(Xk.source, 0)), 4 & Ck && 0 == Xk.state && (Xk = new hk(this.source, 1)), Xk = Xk.updateFor(kk, Ck);
        for (let Sk of kk.effects)
          if (Sk.is(xk)) Xk = new hk(Xk.source, 1, Sk.value);
          else if (Sk.is(ck)) Xk = new hk(Xk.source, 0);
        else if (Sk.is(Ek))
          for (let kk of Sk.value) kk.source == Xk.source && (Xk = kk);
        return Xk
      }
      updateFor(kk, ek) {
        return this.map(kk.changes)
      }
      map(kk) {
        return this
      }
      touches(kk) {
        return kk.changes.touchesRange(dk(kk.state))
      }
    }
    class Dk extends hk {
      constructor(kk, ek, Ck, Xk, Sk, Tk) {
        super(kk, 3, ek), this.limit = Ck, this.result = Xk, this.from = Sk, this.to = Tk
      }
      hasResult() {
        return !0
      }
      updateFor(kk, ek) {
        var Ck;
        if (!(3 & ek)) return this.map(kk.changes);
        let Xk = this.result;
        Xk.map && !kk.changes.empty && (Xk = Xk.map(Xk, kk.changes));
        let Sk = kk.changes.mapPos(this.from),
          Tk = kk.changes.mapPos(this.to, 1),
          ik = dk(kk.state);
        if (ik > Tk || !Xk || 2 & ek && (dk(kk.startState) == this.from || ik < this.limit)) return new hk(this.source, 4 & ek ? 1 : 0);
        let Gk = kk.changes.mapPos(this.limit);
        return function(kk, ek, Ck, Xk) {
          if (!kk) return !1;
          let Sk = ek.sliceDoc(Ck, Xk);
          return "function" == typeof kk ? kk(Sk, Ck, Xk, ek) : uk(kk, !0).test(Sk)
        }(Xk.validFor, kk.state, Sk, Tk) ? new Dk(this.source, this.explicit, Gk, Xk, Sk, Tk) : Xk.update && (Xk = Xk.update(Xk, Sk, Tk, new wk(kk.state, ik, !1))) ? new Dk(this.source, this.explicit, Gk, Xk, Xk.from, null !== (Ck = Xk.to) && void 0 !== Ck ? Ck : dk(kk.state)) : new hk(this.source, 1, this.explicit)
      }
      map(kk) {
        if (kk.empty) return this;
        return (this.result.map ? this.result.map(this.result, kk) : this.result) ? new Dk(this.source, this.explicit, kk.mapPos(this.limit), this.result, kk.mapPos(this.from), kk.mapPos(this.to, 1)) : new hk(this.source, 0)
      }
      touches(kk) {
        return kk.changes.touchesRange(this.from, this.to)
      }
    }
    const Ek = Xk.C.define({
        map: (kk, ek) => kk.map((kk => kk.map(ek)))
      }),
      sk = Xk.D.define({
        create: () => bk.start(),
        update: (kk, ek) => kk.update(ek),
        provide: kk => [Sk.jb.from(kk, (kk => kk.tooltip)), Sk.j.contentAttributes.from(kk, (kk => kk.attrs))]
      });

    function Ik(kk, ek) {
      const Ck = ek.completion.apply || ek.completion.label;
      let Xk = kk.state.field(sk).active.find((kk => kk.source == ek.source));
      return Xk instanceof Dk && ("string" == typeof Ck ? kk.dispatch({
        ...Qk(kk.state, Ck, Xk.from, Xk.to),
        annotations: Kk.of(ek.completion)
      }) : Ck(kk, ek.completion, Xk.from, Xk.to), !0)
    }
    const tk = Zk(sk, Ik);

    function Wk(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
      return Ck => {
        let Xk = Ck.state.field(sk, !1);
        if (!Xk || !Xk.open || Xk.open.disabled || Date.now() - Xk.open.timestamp < Ck.state.facet(Uk).interactionDelay) return !1;
        let Tk, wk = 1;
        "page" == ek && (Tk = (0, Sk.D)(Ck, Xk.open.tooltip)) && (wk = Math.max(2, Math.floor(Tk.dom.offsetHeight / Tk.dom.querySelector("li").offsetHeight) - 1));
        let {
          length: ik
        } = Xk.open.options, Gk = Xk.open.selected > -1 ? Xk.open.selected + wk * (kk ? 1 : -1) : kk ? 0 : ik - 1;
        return Gk < 0 ? Gk = "page" == ek ? 0 : ik - 1 : Gk >= ik && (Gk = "page" == ek ? ik - 1 : 0), Ck.dispatch({
          effects: pk.of(Gk)
        }), !0
      }
    }
    const Hk = kk => !!kk.state.field(sk, !1) && (kk.dispatch({
      effects: xk.of(!0)
    }), !0);
    class vk {
      constructor(kk, ek) {
        this.active = kk, this.context = ek, this.time = Date.now(), this.updates = [], this.done = void 0
      }
    }
    const mk = Sk.m.fromClass(class {
        constructor(kk) {
          this.view = kk, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = !1, this.composing = 0;
          for (let ek of kk.state.field(sk).active) ek.isPending && this.startQuery(ek)
        }
        update(kk) {
          let ek = kk.state.field(sk),
            Ck = kk.state.facet(Uk);
          if (!kk.selectionSet && !kk.docChanged && kk.startState.field(sk) == ek) return;
          let Xk = kk.transactions.some((kk => {
            let ek = zk(kk, Ck);
            return 8 & ek || (kk.selection || kk.docChanged) && !(3 & ek)
          }));
          for (let ik = 0; ik < this.running.length; ik++) {
            let ek = this.running[ik];
            if (Xk || ek.context.abortOnDocChange && kk.docChanged || ek.updates.length + kk.transactions.length > 50 && Date.now() - ek.time > 1e3) {
              for (let kk of ek.context.abortListeners) try {
                kk()
              } catch (wk) {
                (0, Sk.U)(this.view.state, wk)
              }
              ek.context.abortListeners = null, this.running.splice(ik--, 1)
            } else ek.updates.push(...kk.transactions)
          }
          this.debounceUpdate > -1 && clearTimeout(this.debounceUpdate), kk.transactions.some((kk => kk.effects.some((kk => kk.is(xk))))) && (this.pendingStart = !0);
          let Tk = this.pendingStart ? 50 : Ck.activateOnTypingDelay;
          if (this.debounceUpdate = ek.active.some((kk => kk.isPending && !this.running.some((ek => ek.active.source == kk.source)))) ? setTimeout((() => this.startUpdate()), Tk) : -1, 0 != this.composing)
            for (let Sk of kk.transactions) Sk.isUserEvent("input.type") ? this.composing = 2 : 2 == this.composing && Sk.selection && (this.composing = 3)
        }
        startUpdate() {
          this.debounceUpdate = -1, this.pendingStart = !1;
          let {
            state: kk
          } = this.view, ek = kk.field(sk);
          for (let Ck of ek.active) Ck.isPending && !this.running.some((kk => kk.active.source == Ck.source)) && this.startQuery(Ck);
          this.running.length && ek.open && ek.open.disabled && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(Uk).updateSyncTime))
        }
        startQuery(kk) {
          let {
            state: ek
          } = this.view, Ck = dk(ek), Xk = new wk(ek, Ck, kk.explicit, this.view), Tk = new vk(kk, Xk);
          this.running.push(Tk), Promise.resolve(kk.source(Xk)).then((kk => {
            Tk.context.aborted || (Tk.done = kk || null, this.scheduleAccept())
          }), (kk => {
            this.view.dispatch({
              effects: ck.of(null)
            }), (0, Sk.U)(this.view.state, kk)
          }))
        }
        scheduleAccept() {
          this.running.every((kk => void 0 !== kk.done)) ? this.accept() : this.debounceAccept < 0 && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(Uk).updateSyncTime))
        }
        accept() {
          var kk;
          this.debounceAccept > -1 && clearTimeout(this.debounceAccept), this.debounceAccept = -1;
          let ek = [],
            Ck = this.view.state.facet(Uk),
            Xk = this.view.state.field(sk);
          for (let Sk = 0; Sk < this.running.length; Sk++) {
            let Tk = this.running[Sk];
            if (void 0 === Tk.done) continue;
            if (this.running.splice(Sk--, 1), Tk.done) {
              let Xk = dk(Tk.updates.length ? Tk.updates[0].startState : this.view.state),
                Sk = Math.min(Xk, Tk.done.from + (Tk.active.explicit ? 0 : 1)),
                wk = new Dk(Tk.active.source, Tk.active.explicit, Sk, Tk.done, Tk.done.from, null !== (kk = Tk.done.to) && void 0 !== kk ? kk : Xk);
              for (let kk of Tk.updates) wk = wk.update(kk, Ck);
              if (wk.hasResult()) {
                ek.push(wk);
                continue
              }
            }
            let wk = Xk.active.find((kk => kk.source == Tk.active.source));
            if (wk && wk.isPending)
              if (null == Tk.done) {
                let kk = new hk(Tk.active.source, 0);
                for (let ek of Tk.updates) kk = kk.update(ek, Ck);
                kk.isPending || ek.push(kk)
              } else this.startQuery(wk)
          }(ek.length || Xk.open && Xk.open.disabled) && this.view.dispatch({
            effects: Ek.of(ek)
          })
        }
      }, {
        eventHandlers: {
          blur(kk) {
            let ek = this.view.state.field(sk, !1);
            if (ek && ek.tooltip && this.view.state.facet(Uk).closeOnBlur) {
              let Ck = ek.open && (0, Sk.D)(this.view, ek.open.tooltip);
              Ck && Ck.dom.contains(kk.relatedTarget) || setTimeout((() => this.view.dispatch({
                effects: ck.of(null)
              })), 10)
            }
          },
          compositionstart() {
            this.composing = 1
          },
          compositionend() {
            3 == this.composing && setTimeout((() => this.view.dispatch({
              effects: xk.of(!1)
            })), 20), this.composing = 0
          }
        }
      }),
      Ok = "object" == typeof navigator && /Win/.test(navigator.platform),
      gk = Xk.v.highest(Sk.j.domEventHandlers({
        keydown(kk, ek) {
          let Ck = ek.state.field(sk, !1);
          if (!Ck || !Ck.open || Ck.open.disabled || Ck.open.selected < 0 || kk.key.length > 1 || kk.ctrlKey && (!Ok || !kk.altKey) || kk.metaKey) return !1;
          let Xk = Ck.open.options[Ck.open.selected],
            Sk = Ck.active.find((kk => kk.source == Xk.source)),
            Tk = Xk.completion.commitCharacters || Sk.result.commitCharacters;
          return Tk && Tk.indexOf(kk.key) > -1 && Ik(ek, Xk), !1
        }
      })),
      Nk = Sk.j.baseTheme({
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
    class Bk {
      constructor(kk, ek, Ck, Xk) {
        this.field = kk, this.line = ek, this.from = Ck, this.to = Xk
      }
    }
    class Fk {
      constructor(kk, ek, Ck) {
        this.field = kk, this.from = ek, this.to = Ck
      }
      map(kk) {
        let ek = kk.mapPos(this.from, -1, Xk.s.TrackDel),
          Ck = kk.mapPos(this.to, 1, Xk.s.TrackDel);
        return null == ek || null == Ck ? null : new Fk(this.field, ek, Ck)
      }
    }
    class ke {
      constructor(kk, ek) {
        this.lines = kk, this.fieldPositions = ek
      }
      instantiate(kk, ek) {
        let Ck = [],
          Xk = [ek],
          Sk = kk.doc.lineAt(ek),
          wk = /^\s*/.exec(Sk.text)[0];
        for (let Gk of this.lines) {
          if (Ck.length) {
            let Ck = wk,
              Sk = /^\t*/.exec(Gk)[0].length;
            for (let ek = 0; ek < Sk; ek++) Ck += kk.facet(Tk.S);
            Xk.push(ek + Ck.length - Sk), Gk = Ck + Gk.slice(Sk)
          }
          Ck.push(Gk), ek += Gk.length + 1
        }
        let ik = this.fieldPositions.map((kk => new Fk(kk.field, Xk[kk.line] + kk.from, Xk[kk.line] + kk.to)));
        return {
          text: Ck,
          Ld: ik
        }
      }
      static parse(kk) {
        let ek, Ck = [],
          Xk = [],
          Sk = [];
        for (let Tk of kk.split(/\r\n?|\n/)) {
          for (; ek = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(Tk);) {
            let kk = ek[1] ? +ek[1] : null,
              wk = ek[2] || ek[3] || "",
              ik = -1,
              Gk = wk.replace(/\\[{}]/g, (kk => kk[1]));
            for (let ek = 0; ek < Ck.length; ek++)(null != kk ? Ck[ek].seq == kk : Gk && Ck[ek].name == Gk) && (ik = ek);
            if (ik < 0) {
              let ek = 0;
              for (; ek < Ck.length && (null == kk || null != Ck[ek].seq && Ck[ek].seq < kk);) ek++;
              Ck.splice(ek, 0, {
                seq: kk,
                name: Gk
              }), ik = ek;
              for (let kk of Sk) kk.field >= ik && kk.field++
            }
            for (let Ck of Sk)
              if (Ck.line == Xk.length && Ck.from > ek.index) {
                let kk = ek[2] ? 3 + (ek[1] || "").length : 2;
                Ck.from -= kk, Ck.to -= kk
              } Sk.push(new Bk(ik, Xk.length, ek.index, ek.index + Gk.length)), Tk = Tk.slice(0, ek.index) + wk + Tk.slice(ek.index + ek[0].length)
          }
          Tk = Tk.replace(/\\([{}])/g, ((kk, ek, Ck) => {
            for (let Tk of Sk) Tk.line == Xk.length && Tk.from > Ck && (Tk.from--, Tk.to--);
            return ek
          })), Xk.push(Tk)
        }
        return new ke(Xk, Sk)
      }
    }
    let ee = Sk.c.widget({
        widget: new class extends Sk.p {
          toDOM() {
            let kk = document.createElement("span");
            return kk.className = "cm-snippetFieldPosition", kk
          }
          ignoreEvent() {
            return !1
          }
        }
      }),
      Ce = Sk.c.mark({
        class: "cm-snippetField"
      });
    class Xe {
      constructor(kk, ek) {
        this.Ld = kk, this.active = ek, this.deco = Sk.c.set(kk.map((kk => (kk.from == kk.to ? ee : Ce).range(kk.from, kk.to))), !0)
      }
      map(kk) {
        let ek = [];
        for (let Ck of this.Ld) {
          let Xk = Ck.map(kk);
          if (!Xk) return null;
          ek.push(Xk)
        }
        return new Xe(ek, this.active)
      }
      selectionInsideField(kk) {
        return kk.Ld.every((kk => this.Ld.some((ek => ek.field == this.active && ek.from <= kk.from && ek.to >= kk.to))))
      }
    }
    const Se = Xk.C.define({
        map: (kk, ek) => kk && kk.map(ek)
      }),
      oe = Xk.C.define(),
      Te = Xk.D.define({
        create: () => null,
        update(kk, ek) {
          for (let Ck of ek.effects) {
            if (Ck.is(Se)) return Ck.value;
            if (Ck.is(oe) && kk) return new Xe(kk.Ld, Ck.value)
          }
          return kk && ek.docChanged && (kk = kk.map(ek.changes)), kk && ek.selection && !kk.selectionInsideField(ek.selection) && (kk = null), kk
        },
        provide: kk => Sk.j.xe.from(kk, (kk => kk ? kk.deco : Sk.c.none))
      });

    function we(kk, ek) {
      return Xk.j.create(kk.filter((kk => kk.field == ek)).map((kk => Xk.j.range(kk.from, kk.to))))
    }

    function ie(kk) {
      let ek = ke.parse(kk);
      return (kk, Ck, Sk, Tk) => {
        let {
          text: wk,
          Ld: ik
        } = ek.instantiate(kk.state, Sk), {
          main: Gk
        } = kk.state.selection, Vk = {
          changes: {
            from: Sk,
            to: Tk == Gk.from ? Gk.to : Tk,
            insert: Xk.F.of(wk)
          },
          scrollIntoView: !0,
          annotations: Ck ? [Kk.of(Ck), Xk.J.userEvent.of("input.complete")] : void 0
        };
        if (ik.length && (Vk.selection = we(ik, 0)), ik.some((kk => kk.field > 0))) {
          let ek = new Xe(ik, 0),
            Ck = Vk.effects = [Se.of(ek)];
          void 0 === kk.state.field(Te, !1) && Ck.push(Xk.C.appendConfig.of([Te, de, Ke, Nk]))
        }
        kk.dispatch(kk.state.update(Vk))
      }
    }

    function Ge(kk) {
      return ek => {
        let {
          state: Ck,
          dispatch: Xk
        } = ek, Sk = Ck.field(Te, !1);
        if (!Sk || kk < 0 && 0 == Sk.active) return !1;
        let Tk = Sk.active + kk,
          wk = kk > 0 && !Sk.Ld.some((ek => ek.field == Tk + kk));
        return Xk(Ck.update({
          selection: we(Sk.Ld, Tk),
          effects: Se.of(wk ? null : new Xe(Sk.Ld, Tk)),
          scrollIntoView: !0
        })), !0
      }
    }
    const Ve = [{
        key: "Tab",
        run: Ge(1),
        shift: Ge(-1)
      }, {
        key: "Escape",
        run: kk => {
          let {
            state: ek,
            dispatch: Ck
          } = kk;
          return !!ek.field(Te, !1) && (Ck(ek.update({
            effects: Se.of(null)
          })), !0)
        }
      }],
      Ye = Xk.o.define({
        combine: kk => kk.length ? kk[0] : Ve
      }),
      de = Xk.v.highest(Sk.P.compute([Ye], (kk => kk.facet(Ye))));

    function ue(kk, ek) {
      return {
        ...ek,
        apply: ie(kk)
      }
    }
    const Ke = Sk.j.domEventHandlers({
      mousedown(kk, ek) {
        let Ck, Xk = ek.state.field(Te, !1);
        if (!Xk || null == (Ck = ek.posAtCoords({
            x: kk.clientX,
            y: kk.clientY
          }))) return !1;
        let Sk = Xk.Ld.find((kk => kk.from <= Ck && kk.to >= Ck));
        return !(!Sk || Sk.field == Xk.active) && (ek.dispatch({
          selection: we(Xk.Ld, Sk.field),
          effects: Se.of(Xk.Ld.some((kk => kk.field > Sk.field)) ? new Xe(Xk.Ld, Sk.field) : null),
          scrollIntoView: !0
        }), !0)
      }
    });
    const Qe = {
        brackets: ["(", "[", "{", "'", '"'],
        before: ")]}:;>",
        stringPrefixes: []
      },
      Je = Xk.C.define({
        map(kk, ek) {
          let Ck = ek.mapPos(kk, -1, Xk.s.TrackAfter);
          return null == Ck ? void 0 : Ck
        }
      }),
      Pe = new class extends Xk.B {};
    Pe.startSide = 1, Pe.endSide = -1;
    const xe = Xk.D.define({
      create: () => Xk.z.empty,
      update(kk, ek) {
        if (kk = kk.map(ek.changes), ek.selection) {
          let Ck = ek.state.doc.lineAt(ek.selection.main.head);
          kk = kk.update({
            filter: kk => kk >= Ck.from && kk <= Ck.to
          })
        }
        for (let Ck of ek.effects) Ck.is(Je) && (kk = kk.update({
          add: [Pe.range(Ck.value, Ck.value + 1)]
        }));
        return kk
      }
    });

    function ce() {
      return [le, xe]
    }
    const Ae = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";

    function ye(kk) {
      for (let ek = 0; ek < 16; ek += 2)
        if (Ae.charCodeAt(ek) == kk) return Ae.charAt(ek + 1);
      return (0, Xk.Y)(kk < 128 ? kk : kk + 1)
    }

    function Ue(kk, ek) {
      return kk.languageDataAt("closeBrackets", ek)[0] || Qe
    }
    const Re = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      le = Sk.j.inputHandler.of(((kk, ek, Ck, Sk) => {
        if ((Re ? kk.composing : kk.compositionStarted) || kk.state.readOnly) return !1;
        let Tk = kk.state.selection.main;
        if (Sk.length > 2 || 2 == Sk.length && 1 == (0, Xk.Q)((0, Xk.N)(Sk, 0)) || ek != Tk.from || Ck != Tk.to) return !1;
        let wk = function(kk, ek) {
          let Ck = Ue(kk, kk.selection.main.head),
            Sk = Ck.brackets || Qe.brackets;
          for (let Tk of Sk) {
            let wk = ye((0, Xk.N)(Tk, 0));
            if (ek == Tk) return wk == Tk ? qe(kk, Tk, Sk.indexOf(Tk + Tk + Tk) > -1, Ck) : Ze(kk, Tk, wk, Ck.before || Qe.before);
            if (ek == wk && ne(kk, kk.selection.main.from)) return ae(kk, Tk, wk)
          }
          return null
        }(kk.state, Sk);
        return !!wk && (kk.dispatch(wk), !0)
      })),
      pe = [{
        key: "Backspace",
        run: kk => {
          let {
            state: ek,
            dispatch: Ck
          } = kk;
          if (ek.readOnly) return !1;
          let Sk = Ue(ek, ek.selection.main.head).brackets || Qe.brackets,
            Tk = null,
            wk = ek.changeByRange((kk => {
              if (kk.empty) {
                let Ck = function(kk, ek) {
                  let Ck = kk.sliceString(ek - 2, ek);
                  return (0, Xk.Q)((0, Xk.N)(Ck, 0)) == Ck.length ? Ck : Ck.slice(1)
                }(ek.doc, kk.head);
                for (let Tk of Sk)
                  if (Tk == Ck && fe(ek.doc, kk.head) == ye((0, Xk.N)(Tk, 0))) return {
                    changes: {
                      from: kk.head - Tk.length,
                      to: kk.head + Tk.length
                    },
                    range: Xk.j.cursor(kk.head - Tk.length)
                  }
              }
              return {
                range: Tk = kk
              }
            }));
          return Tk || Ck(ek.update(wk, {
            scrollIntoView: !0,
            userEvent: "delete.backward"
          })), !Tk
        }
      }];

    function ne(kk, ek) {
      let Ck = !1;
      return kk.field(xe).between(0, kk.doc.length, (kk => {
        kk == ek && (Ck = !0)
      })), Ck
    }

    function fe(kk, ek) {
      let Ck = kk.sliceString(ek, ek + 2);
      return Ck.slice(0, (0, Xk.Q)((0, Xk.N)(Ck, 0)))
    }

    function Ze(kk, ek, Ck, Sk) {
      let Tk = null,
        wk = kk.changeByRange((wk => {
          if (!wk.empty) return {
            changes: [{
              insert: ek,
              from: wk.from
            }, {
              insert: Ck,
              from: wk.to
            }],
            effects: Je.of(wk.to + ek.length),
            range: Xk.j.range(wk.anchor + ek.length, wk.head + ek.length)
          };
          let ik = fe(kk.doc, wk.head);
          return !ik || /\s/.test(ik) || Sk.indexOf(ik) > -1 ? {
            changes: {
              insert: ek + Ck,
              from: wk.head
            },
            effects: Je.of(wk.head + ek.length),
            range: Xk.j.cursor(wk.head + ek.length)
          } : {
            range: Tk = wk
          }
        }));
      return Tk ? null : kk.update(wk, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function ae(kk, ek, Ck) {
      let Sk = null,
        Tk = kk.changeByRange((ek => ek.empty && fe(kk.doc, ek.head) == Ck ? {
          changes: {
            from: ek.head,
            to: ek.head + Ck.length,
            insert: Ck
          },
          range: Xk.j.cursor(ek.head + Ck.length)
        } : Sk = {
          range: ek
        }));
      return Sk ? null : kk.update(Tk, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function qe(kk, ek, Ck, Sk) {
      let wk = Sk.stringPrefixes || Qe.stringPrefixes,
        ik = null,
        Gk = kk.changeByRange((Sk => {
          if (!Sk.empty) return {
            changes: [{
              insert: ek,
              from: Sk.from
            }, {
              insert: ek,
              from: Sk.to
            }],
            effects: Je.of(Sk.to + ek.length),
            range: Xk.j.range(Sk.anchor + ek.length, Sk.head + ek.length)
          };
          let Gk, Vk = Sk.head,
            Yk = fe(kk.doc, Vk);
          if (Yk == ek) {
            if (be(kk, Vk)) return {
              changes: {
                insert: ek + ek,
                from: Vk
              },
              effects: Je.of(Vk + ek.length),
              range: Xk.j.cursor(Vk + ek.length)
            };
            if (ne(kk, Vk)) {
              let Sk = Ck && kk.sliceDoc(Vk, Vk + 3 * ek.length) == ek + ek + ek ? ek + ek + ek : ek;
              return {
                changes: {
                  from: Vk,
                  to: Vk + Sk.length,
                  insert: Sk
                },
                range: Xk.j.cursor(Vk + Sk.length)
              }
            }
          } else {
            if (Ck && kk.sliceDoc(Vk - 2 * ek.length, Vk) == ek + ek && (Gk = re(kk, Vk - 2 * ek.length, wk)) > -1 && be(kk, Gk)) return {
              changes: {
                insert: ek + ek + ek + ek,
                from: Vk
              },
              effects: Je.of(Vk + ek.length),
              range: Xk.j.cursor(Vk + ek.length)
            };
            if (kk.charCategorizer(Vk)(Yk) != Xk.h.Word && re(kk, Vk, wk) > -1 && ! function(kk, ek, Ck, Xk) {
                let Sk = (0, Tk.bb)(kk).resolveInner(ek, -1),
                  wk = Xk.reduce(((kk, ek) => Math.max(kk, ek.length)), 0);
                for (let Tk = 0; Tk < 5; Tk++) {
                  let Tk = kk.sliceDoc(Sk.from, Math.min(Sk.to, Sk.from + Ck.length + wk)),
                    ik = Tk.indexOf(Ck);
                  if (!ik || ik > -1 && Xk.indexOf(Tk.slice(0, ik)) > -1) {
                    let ek = Sk.firstChild;
                    for (; ek && ek.from == Sk.from && ek.to - ek.from > Ck.length + ik;) {
                      if (kk.sliceDoc(ek.to - Ck.length, ek.to) == Ck) return !1;
                      ek = ek.firstChild
                    }
                    return !0
                  }
                  let Gk = Sk.to == ek && Sk.parent;
                  if (!Gk) break;
                  Sk = Gk
                }
                return !1
              }(kk, Vk, ek, wk)) return {
              changes: {
                insert: ek + ek,
                from: Vk
              },
              effects: Je.of(Vk + ek.length),
              range: Xk.j.cursor(Vk + ek.length)
            }
          }
          return {
            range: ik = Sk
          }
        }));
      return ik ? null : kk.update(Gk, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function be(kk, ek) {
      let Ck = (0, Tk.bb)(kk).resolveInner(ek + 1);
      return Ck.parent && Ck.from == ek
    }

    function re(kk, ek, Ck) {
      let Sk = kk.charCategorizer(ek);
      if (Sk(kk.sliceDoc(ek - 1, ek)) != Xk.h.Word) return ek;
      for (let Tk of Ck) {
        let Ck = ek - Tk.length;
        if (kk.sliceDoc(Ck, ek) == Tk && Sk(kk.sliceDoc(Ck - 1, Ck)) != Xk.h.Word) return Ck
      }
      return -1
    }

    function Me() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [gk, sk, Uk.of(kk), mk, Le, Nk]
    }
    const je = [{
        key: "Ctrl-Space",
        run: Hk
      }, {
        mac: "Alt-`",
        run: Hk
      }, {
        mac: "Alt-i",
        run: Hk
      }, {
        key: "Escape",
        run: kk => {
          let ek = kk.state.field(sk, !1);
          return !(!ek || !ek.active.some((kk => 0 != kk.state))) && (kk.dispatch({
            effects: ck.of(null)
          }), !0)
        }
      }, {
        key: "ArrowDown",
        run: Wk(!0)
      }, {
        key: "ArrowUp",
        run: Wk(!1)
      }, {
        key: "PageDown",
        run: Wk(!0, "page")
      }, {
        key: "PageUp",
        run: Wk(!1, "page")
      }, {
        key: "Enter",
        run: kk => {
          let ek = kk.state.field(sk, !1);
          return !(kk.state.readOnly || !ek || !ek.open || ek.open.selected < 0 || ek.open.disabled || Date.now() - ek.open.timestamp < kk.state.facet(Uk).interactionDelay) && Ik(kk, ek.open.options[ek.open.selected])
        }
      }],
      Le = Xk.v.highest(Sk.P.computeN([Uk], (kk => kk.facet(Uk).defaultKeymap ? [je] : [])))
  },
  55516: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Vk,
      d: () => uk,
      h: () => Yk,
      j: () => dk
    });
    var Xk = Ck(55367);
    class Sk {
      constructor(kk, ek, Ck, Xk) {
        this.origin = kk, this.changes = ek, this.effects = Ck, this.clientID = Xk
      }
    }
    class Tk {
      constructor(kk, ek) {
        this.version = kk, this.unconfirmed = ek
      }
    }
    const wk = Xk.o.define({
        combine(kk) {
          let ek = (0, Xk.R)(kk, {
            startVersion: 0,
            clientID: null,
            sharedEffects: () => []
          }, {
            generatedID: kk => kk
          });
          return null == ek.clientID && (ek.clientID = kk.length && kk[0].generatedID || ""), ek
        }
      }),
      ik = Xk.b.define(),
      Gk = Xk.D.define({
        create: kk => new Tk(kk.facet(wk).startVersion, []),
        update(kk, ek) {
          let Ck = ek.annotation(ik);
          if (Ck) return Ck;
          let {
            sharedEffects: Xk,
            clientID: Gk
          } = ek.startState.facet(wk), Vk = Xk(ek);
          return Vk.length || !ek.changes.empty ? new Tk(kk.version, kk.unconfirmed.concat(new Sk(ek, ek.changes, Vk, Gk))) : kk
        }
      });

    function Vk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Gk, wk.of(Object.assign({
        generatedID: Math.floor(1e9 * Math.random()).toString(36)
      }, kk))]
    }

    function Yk(kk, ek) {
      let {
        version: Ck,
        unconfirmed: Vk
      } = kk.field(Gk), {
        clientID: Yk
      } = kk.facet(wk);
      Ck += ek.length;
      let dk = [],
        uk = null,
        Kk = 0;
      for (let Sk of ek) {
        let kk = Kk < Vk.length ? Vk[Kk] : null;
        kk && kk.clientID == Sk.clientID ? (uk && (uk = uk.map(kk.changes, !0)), dk = Xk.C.mapEffects(dk, Sk.changes), Kk++) : (dk = Xk.C.mapEffects(dk, Sk.changes), Sk.effects && (dk = dk.concat(Sk.effects)), uk = uk ? uk.compose(Sk.changes) : Sk.changes)
      }
      if (Kk && (Vk = Vk.slice(Kk)), Vk.length && (uk && (Vk = Vk.map((kk => {
          let ek = kk.changes.map(uk);
          return uk = uk.map(kk.changes, !0), new Sk(kk.origin, ek, Xk.C.mapEffects(kk.effects, uk), Yk)
        }))), dk.length)) {
        let kk = Vk.reduce(((kk, ek) => kk.compose(ek.changes)), Xk.ChangeSet.empty(Vk[0].changes.length));
        dk = Xk.C.mapEffects(dk, kk)
      }
      return uk ? kk.update({
        changes: uk,
        effects: dk,
        annotations: [Xk.J.addToHistory.of(!1), Xk.J.remote.of(!0), ik.of(new Tk(Ck, Vk))],
        filter: !1
      }) : kk.update({
        annotations: [ik.of(new Tk(Ck, Vk))]
      })
    }

    function dk(kk) {
      return kk.field(Gk).unconfirmed
    }

    function uk(kk) {
      return kk.field(Gk).version
    }
  },
  55406: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Je
    });
    var Xk = Ck(55401);
    class Sk {
      constructor(kk, ek, Ck, Xk, Sk, Tk, wk, ik, Gk) {
        let Vk = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          Yk = arguments.length > 10 ? arguments[10] : void 0;
        this.p = kk, this.stack = ek, this.state = Ck, this.reducePos = Xk, this.pos = Sk, this.score = Tk, this.buffer = wk, this.bufferBase = ik, this.curContext = Gk, this.lookAhead = Vk, this.parent = Yk
      }
      toString() {
        return `[${this.stack.filter(((kk,ek)=>ek%3==0)).concat(this.state)}]@${this.pos}${this.score?"!"+this.score:""}`
      }
      static start(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Xk = kk.parser.context;
        return new Sk(kk, [], ek, Ck, Ck, 0, [], 0, Xk ? new Tk(Xk, Xk.start) : null, 0, null)
      }
      get context() {
        return this.curContext ? this.curContext.context : null
      }
      pushState(kk, ek) {
        this.stack.push(this.state, ek, this.bufferBase + this.buffer.length), this.state = kk
      }
      reduce(kk) {
        var ek;
        let Ck = kk >> 19,
          Xk = 65535 & kk,
          {
            parser: Sk
          } = this.p,
          Tk = this.reducePos < this.pos - 25 && this.setLookAhead(this.pos),
          wk = Sk.dynamicPrecedence(Xk);
        if (wk && (this.score += wk), 0 == Ck) return this.pushState(Sk.getGoto(this.state, Xk, !0), this.reducePos), Xk < Sk.minRepeatTerm && this.storeNode(Xk, this.reducePos, this.reducePos, Tk ? 8 : 4, !0), void this.reduceContext(Xk, this.reducePos);
        let ik = this.stack.length - 3 * (Ck - 1) - (262144 & kk ? 6 : 0),
          Gk = ik ? this.stack[ik - 2] : this.p.Ld[0].from,
          Vk = this.reducePos - Gk;
        Vk >= 2e3 && !(null === (ek = this.p.parser.nodeSet.types[Xk]) || void 0 === ek ? void 0 : ek.isAnonymous) && (Gk == this.p.lastBigReductionStart ? (this.p.bigReductionCount++, this.p.lastBigReductionSize = Vk) : this.p.lastBigReductionSize < Vk && (this.p.bigReductionCount = 1, this.p.lastBigReductionStart = Gk, this.p.lastBigReductionSize = Vk));
        let Yk = ik ? this.stack[ik - 1] : 0,
          dk = this.bufferBase + this.buffer.length - Yk;
        if (Xk < Sk.minRepeatTerm || 131072 & kk) {
          let kk = Sk.stateFlag(this.state, 1) ? this.pos : this.reducePos;
          this.storeNode(Xk, Gk, kk, dk + 4, !0)
        }
        if (262144 & kk) this.state = this.stack[ik];
        else {
          let kk = this.stack[ik - 3];
          this.state = Sk.getGoto(kk, Xk, !0)
        }
        for (; this.stack.length > ik;) this.stack.pop();
        this.reduceContext(Xk, Gk)
      }
      storeNode(kk, ek, Ck) {
        let Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
          Sk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (0 == kk && (!this.stack.length || this.stack[this.stack.length - 1] < this.buffer.length + this.bufferBase)) {
          let kk = this,
            Xk = this.buffer.length;
          if (0 == Xk && kk.parent && (Xk = kk.bufferBase - kk.parent.bufferBase, kk = kk.parent), Xk > 0 && 0 == kk.buffer[Xk - 4] && kk.buffer[Xk - 1] > -1) {
            if (ek == Ck) return;
            if (kk.buffer[Xk - 2] >= ek) return void(kk.buffer[Xk - 2] = Ck)
          }
        }
        if (Sk && this.pos != Ck) {
          let Sk = this.buffer.length;
          if (Sk > 0 && (0 != this.buffer[Sk - 4] || this.buffer[Sk - 1] < 0)) {
            let kk = !1;
            for (let ek = Sk; ek > 0 && this.buffer[ek - 2] > Ck; ek -= 4)
              if (this.buffer[ek - 1] >= 0) {
                kk = !0;
                break
              } if (kk)
              for (; Sk > 0 && this.buffer[Sk - 2] > Ck;) this.buffer[Sk] = this.buffer[Sk - 4], this.buffer[Sk + 1] = this.buffer[Sk - 3], this.buffer[Sk + 2] = this.buffer[Sk - 2], this.buffer[Sk + 3] = this.buffer[Sk - 1], Sk -= 4, Xk > 4 && (Xk -= 4)
          }
          this.buffer[Sk] = kk, this.buffer[Sk + 1] = ek, this.buffer[Sk + 2] = Ck, this.buffer[Sk + 3] = Xk
        } else this.buffer.push(kk, ek, Ck, Xk)
      }
      shift(kk, ek, Ck, Xk) {
        if (131072 & kk) this.pushState(65535 & kk, this.pos);
        else if (0 == (262144 & kk)) {
          let Sk = kk,
            {
              parser: Tk
            } = this.p;
          this.pos = Xk;
          let wk = Tk.stateFlag(Sk, 1);
          !wk && (Xk > Ck || ek <= Tk.maxNode) && (this.reducePos = Xk), this.pushState(Sk, wk ? Ck : Math.min(Ck, this.reducePos)), this.shiftContext(ek, Ck), ek <= Tk.maxNode && this.buffer.push(ek, Ck, Xk, 4)
        } else this.pos = Xk, this.shiftContext(ek, Ck), ek <= this.p.parser.maxNode && this.buffer.push(ek, Ck, Xk, 4)
      }
      apply(kk, ek, Ck, Xk) {
        65536 & kk ? this.reduce(kk) : this.shift(kk, ek, Ck, Xk)
      }
      useNode(kk, ek) {
        let Ck = this.p.reused.length - 1;
        (Ck < 0 || this.p.reused[Ck] != kk) && (this.p.reused.push(kk), Ck++);
        let Xk = this.pos;
        this.reducePos = this.pos = Xk + kk.length, this.pushState(ek, Xk), this.buffer.push(Ck, Xk, this.reducePos, -1), this.curContext && this.updateContext(this.curContext.tracker.reuse(this.curContext.context, kk, this, this.p.stream.reset(this.pos - kk.length)))
      }
      split() {
        let kk = this,
          ek = kk.buffer.length;
        for (; ek > 0 && kk.buffer[ek - 2] > kk.reducePos;) ek -= 4;
        let Ck = kk.buffer.slice(ek),
          Xk = kk.bufferBase + ek;
        for (; kk && Xk == kk.bufferBase;) kk = kk.parent;
        return new Sk(this.p, this.stack.slice(), this.state, this.reducePos, this.pos, this.score, Ck, Xk, this.curContext, this.lookAhead, kk)
      }
      recoverByDelete(kk, ek) {
        let Ck = kk <= this.p.parser.maxNode;
        Ck && this.storeNode(kk, this.pos, ek, 4), this.storeNode(0, this.pos, ek, Ck ? 8 : 4), this.pos = this.reducePos = ek, this.score -= 190
      }
      canShift(kk) {
        for (let ek = new wk(this);;) {
          let Ck = this.p.parser.stateSlot(ek.state, 4) || this.p.parser.hasAction(ek.state, kk);
          if (0 == Ck) return !1;
          if (0 == (65536 & Ck)) return !0;
          ek.reduce(Ck)
        }
      }
      recoverByInsert(kk) {
        if (this.stack.length >= 300) return [];
        let ek = this.p.parser.nextStates(this.state);
        if (ek.length > 8 || this.stack.length >= 120) {
          let Ck = [];
          for (let Xk, Sk = 0; Sk < ek.length; Sk += 2)(Xk = ek[Sk + 1]) != this.state && this.p.parser.hasAction(Xk, kk) && Ck.push(ek[Sk], Xk);
          if (this.stack.length < 120)
            for (let kk = 0; Ck.length < 8 && kk < ek.length; kk += 2) {
              let Xk = ek[kk + 1];
              Ck.some(((kk, ek) => 1 & ek && kk == Xk)) || Ck.push(ek[kk], Xk)
            }
          ek = Ck
        }
        let Ck = [];
        for (let Xk = 0; Xk < ek.length && Ck.length < 4; Xk += 2) {
          let kk = ek[Xk + 1];
          if (kk == this.state) continue;
          let Sk = this.split();
          Sk.pushState(kk, this.pos), Sk.storeNode(0, Sk.pos, Sk.pos, 4, !0), Sk.shiftContext(ek[Xk], this.pos), Sk.reducePos = this.pos, Sk.score -= 200, Ck.push(Sk)
        }
        return Ck
      }
      forceReduce() {
        let {
          parser: kk
        } = this.p, ek = kk.stateSlot(this.state, 5);
        if (0 == (65536 & ek)) return !1;
        if (!kk.validAction(this.state, ek)) {
          let Ck = ek >> 19,
            Xk = 65535 & ek,
            Sk = this.stack.length - 3 * Ck;
          if (Sk < 0 || kk.getGoto(this.stack[Sk], Xk, !1) < 0) {
            let kk = this.findForcedReduction();
            if (null == kk) return !1;
            ek = kk
          }
          this.storeNode(0, this.pos, this.pos, 4, !0), this.score -= 100
        }
        return this.reducePos = this.pos, this.reduce(ek), !0
      }
      findForcedReduction() {
        let {
          parser: kk
        } = this.p, ek = [], Ck = (Xk, Sk) => {
          if (!ek.includes(Xk)) return ek.push(Xk), kk.allActions(Xk, (ek => {
            if (393216 & ek);
            else if (65536 & ek) {
              let Ck = (ek >> 19) - Sk;
              if (Ck > 1) {
                let Xk = 65535 & ek,
                  Sk = this.stack.length - 3 * Ck;
                if (Sk >= 0 && kk.getGoto(this.stack[Sk], Xk, !1) >= 0) return Ck << 19 | 65536 | Xk
              }
            } else {
              let kk = Ck(ek, Sk + 1);
              if (null != kk) return kk
            }
          }))
        };
        return Ck(this.state, 0)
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
        for (let ek = 0; ek < this.stack.length; ek += 3)
          if (this.stack[ek] != kk.stack[ek]) return !1;
        return !0
      }
      get parser() {
        return this.p.parser
      }
      dialectEnabled(kk) {
        return this.p.parser.dialect.flags[kk]
      }
      shiftContext(kk, ek) {
        this.curContext && this.updateContext(this.curContext.tracker.shift(this.curContext.context, kk, this, this.p.stream.reset(ek)))
      }
      reduceContext(kk, ek) {
        this.curContext && this.updateContext(this.curContext.tracker.reduce(this.curContext.context, kk, this, this.p.stream.reset(ek)))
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
          let ek = new Tk(this.curContext.tracker, kk);
          ek.hash != this.curContext.hash && this.emitContext(), this.curContext = ek
        }
      }
      setLookAhead(kk) {
        return !(kk <= this.lookAhead) && (this.emitLookAhead(), this.lookAhead = kk, !0)
      }
      close() {
        this.curContext && this.curContext.tracker.strict && this.emitContext(), this.lookAhead > 0 && this.emitLookAhead()
      }
    }
    class Tk {
      constructor(kk, ek) {
        this.tracker = kk, this.context = ek, this.hash = kk.strict ? kk.hash(ek) : 0
      }
    }
    class wk {
      constructor(kk) {
        this.start = kk, this.state = kk.state, this.stack = kk.stack, this.base = this.stack.length
      }
      reduce(kk) {
        let ek = 65535 & kk,
          Ck = kk >> 19;
        0 == Ck ? (this.stack == this.start.stack && (this.stack = this.stack.slice()), this.stack.push(this.state, 0, 0), this.base += 3) : this.base -= 3 * (Ck - 1);
        let Xk = this.start.p.parser.getGoto(this.stack[this.base - 3], ek, !0);
        this.state = Xk
      }
    }
    class ik {
      constructor(kk, ek, Ck) {
        this.stack = kk, this.pos = ek, this.index = Ck, this.buffer = kk.buffer, 0 == this.index && this.maybeNext()
      }
      static create(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk.bufferBase + kk.buffer.length;
        return new ik(kk, ek, ek - kk.bufferBase)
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
        return new ik(this.stack, this.pos, this.index)
      }
    }

    function Gk(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uint16Array;
      if ("string" != typeof kk) return kk;
      let Ck = null;
      for (let Xk = 0, Sk = 0; Xk < kk.length;) {
        let Tk = 0;
        for (;;) {
          let ek = kk.charCodeAt(Xk++),
            Ck = !1;
          if (126 == ek) {
            Tk = 65535;
            break
          }
          ek >= 92 && ek--, ek >= 34 && ek--;
          let Sk = ek - 32;
          if (Sk >= 46 && (Sk -= 46, Ck = !0), Tk += Sk, Ck) break;
          Tk *= 46
        }
        Ck ? Ck[Sk++] = Tk : Ck = new ek(Tk)
      }
      return Ck
    }
    class Vk {
      constructor() {
        this.start = -1, this.value = -1, this.end = -1, this.extended = -1, this.lookAhead = 0, this.mask = 0, this.context = 0
      }
    }
    const Yk = new Vk;
    class dk {
      constructor(kk, ek) {
        this.input = kk, this.Ld = ek, this.chunk = "", this.chunkOff = 0, this.chunk2 = "", this.chunk2Pos = 0, this.next = -1, this.token = Yk, this.rangeIndex = 0, this.pos = this.chunkPos = ek[0].from, this.range = ek[0], this.end = ek[ek.length - 1].to, this.readNext()
      }
      resolveOffset(kk, ek) {
        let Ck = this.range,
          Xk = this.rangeIndex,
          Sk = this.pos + kk;
        for (; Sk < Ck.from;) {
          if (!Xk) return null;
          let kk = this.Ld[--Xk];
          Sk -= Ck.from - kk.to, Ck = kk
        }
        for (; ek < 0 ? Sk > Ck.to : Sk >= Ck.to;) {
          if (Xk == this.Ld.length - 1) return null;
          let kk = this.Ld[++Xk];
          Sk += kk.from - Ck.to, Ck = kk
        }
        return Sk
      }
      clipPos(kk) {
        if (kk >= this.range.from && kk < this.range.to) return kk;
        for (let ek of this.Ld)
          if (ek.to > kk) return Math.max(kk, ek.from);
        return this.end
      }
      peek(kk) {
        let ek, Ck, Xk = this.chunkOff + kk;
        if (Xk >= 0 && Xk < this.chunk.length) ek = this.pos + kk, Ck = this.chunk.charCodeAt(Xk);
        else {
          let Xk = this.resolveOffset(kk, 1);
          if (null == Xk) return -1;
          if (ek = Xk, ek >= this.chunk2Pos && ek < this.chunk2Pos + this.chunk2.length) Ck = this.chunk2.charCodeAt(ek - this.chunk2Pos);
          else {
            let kk = this.rangeIndex,
              Xk = this.range;
            for (; Xk.to <= ek;) Xk = this.Ld[++kk];
            this.chunk2 = this.input.chunk(this.chunk2Pos = ek), ek + this.chunk2.length > Xk.to && (this.chunk2 = this.chunk2.slice(0, Xk.to - ek)), Ck = this.chunk2.charCodeAt(0)
          }
        }
        return ek >= this.token.lookAhead && (this.token.lookAhead = ek + 1), Ck
      }
      acceptToken(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ck = ek ? this.resolveOffset(ek, -1) : this.pos;
        if (null == Ck || Ck < this.token.start) throw new RangeError("Token end out of bounds");
        this.token.value = kk, this.token.end = Ck
      }
      acceptTokenTo(kk, ek) {
        this.token.value = kk, this.token.end = ek
      }
      getChunk() {
        if (this.pos >= this.chunk2Pos && this.pos < this.chunk2Pos + this.chunk2.length) {
          let {
            chunk: kk,
            chunkPos: ek
          } = this;
          this.chunk = this.chunk2, this.chunkPos = this.chunk2Pos, this.chunk2 = kk, this.chunk2Pos = ek, this.chunkOff = this.pos - this.chunkPos
        } else {
          this.chunk2 = this.chunk, this.chunk2Pos = this.chunkPos;
          let kk = this.input.chunk(this.pos),
            ek = this.pos + kk.length;
          this.chunk = ek > this.range.to ? kk.slice(0, this.range.to - this.pos) : kk, this.chunkPos = this.pos, this.chunkOff = 0
        }
      }
      readNext() {
        return this.chunkOff >= this.chunk.length && (this.getChunk(), this.chunkOff == this.chunk.length) ? this.next = -1 : this.next = this.chunk.charCodeAt(this.chunkOff)
      }
      advance() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        for (this.chunkOff += kk; this.pos + kk >= this.range.to;) {
          if (this.rangeIndex == this.Ld.length - 1) return this.setDone();
          kk -= this.range.to - this.pos, this.range = this.Ld[++this.rangeIndex], this.pos = this.range.from
        }
        return this.pos += kk, this.pos >= this.token.lookAhead && (this.token.lookAhead = this.pos + 1), this.readNext()
      }
      setDone() {
        return this.pos = this.chunkPos = this.end, this.range = this.Ld[this.rangeIndex = this.Ld.length - 1], this.chunk = "", this.next = -1
      }
      reset(kk, ek) {
        if (ek ? (this.token = ek, ek.start = kk, ek.lookAhead = kk + 1, ek.value = ek.extended = -1) : this.token = Yk, this.pos != kk) {
          if (this.pos = kk, kk == this.end) return this.setDone(), this;
          for (; kk < this.range.from;) this.range = this.Ld[--this.rangeIndex];
          for (; kk >= this.range.to;) this.range = this.Ld[++this.rangeIndex];
          kk >= this.chunkPos && kk < this.chunkPos + this.chunk.length ? this.chunkOff = kk - this.chunkPos : (this.chunk = "", this.chunkOff = 0), this.readNext()
        }
        return this
      }
      read(kk, ek) {
        if (kk >= this.chunkPos && ek <= this.chunkPos + this.chunk.length) return this.chunk.slice(kk - this.chunkPos, ek - this.chunkPos);
        if (kk >= this.chunk2Pos && ek <= this.chunk2Pos + this.chunk2.length) return this.chunk2.slice(kk - this.chunk2Pos, ek - this.chunk2Pos);
        if (kk >= this.range.from && ek <= this.range.to) return this.input.read(kk, ek);
        let Ck = "";
        for (let Xk of this.Ld) {
          if (Xk.from >= ek) break;
          Xk.to > kk && (Ck += this.input.read(Math.max(Xk.from, kk), Math.min(Xk.to, ek)))
        }
        return Ck
      }
    }
    class uk {
      constructor(kk, ek) {
        this.data = kk, this.id = ek
      }
      token(kk, ek) {
        let {
          parser: Ck
        } = ek.p;
        Jk(this.data, kk, ek, this.id, Ck.data, Ck.tokenPrecTable)
      }
    }
    uk.prototype.contextual = uk.prototype.fallback = uk.prototype.extend = !1;
    class Kk {
      constructor(kk, ek, Ck) {
        this.precTable = ek, this.elseToken = Ck, this.data = "string" == typeof kk ? Gk(kk) : kk
      }
      token(kk, ek) {
        let Ck = kk.pos,
          Xk = 0;
        for (;;) {
          let Ck = kk.next < 0,
            Sk = kk.resolveOffset(1, 1);
          if (Jk(this.data, kk, ek, 0, this.data, this.precTable), kk.token.value > -1) break;
          if (null == this.elseToken) return;
          if (Ck || Xk++, null == Sk) break;
          kk.reset(Sk, kk.token)
        }
        Xk && (kk.reset(Ck, kk.token), kk.acceptToken(this.elseToken, Xk))
      }
    }
    Kk.prototype.contextual = uk.prototype.fallback = uk.prototype.extend = !1;
    class Qk {
      constructor(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.token = kk, this.contextual = !!ek.contextual, this.fallback = !!ek.fallback, this.extend = !!ek.extend
      }
    }

    function Jk(kk, ek, Ck, Xk, Sk, Tk) {
      let wk = 0,
        ik = 1 << Xk,
        {
          dialect: Gk
        } = Ck.p.parser;
      kk: for (; 0 != (ik & kk[wk]);) {
        let Ck = kk[wk + 1];
        for (let dk = wk + 3; dk < Ck; dk += 2)
          if ((kk[dk + 1] & ik) > 0) {
            let Ck = kk[dk];
            if (Gk.allows(Ck) && (-1 == ek.token.value || ek.token.value == Ck || xk(Ck, ek.token.value, Sk, Tk))) {
              ek.acceptToken(Ck);
              break
            }
          } let Xk = ek.next,
          Vk = 0,
          Yk = kk[wk + 2];
        if (!(ek.next < 0 && Yk > Vk && 65535 == kk[Ck + 3 * Yk - 3])) {
          for (; Vk < Yk;) {
            let Sk = Vk + Yk >> 1,
              Tk = Ck + Sk + (Sk << 1),
              ik = kk[Tk],
              Gk = kk[Tk + 1] || 65536;
            if (Xk < ik) Yk = Sk;
            else {
              if (!(Xk >= Gk)) {
                wk = kk[Tk + 2], ek.advance();
                continue kk
              }
              Vk = Sk + 1
            }
          }
          break
        }
        wk = kk[Ck + 3 * Yk - 1]
      }
    }

    function Pk(kk, ek, Ck) {
      for (let Xk, Sk = ek; 65535 != (Xk = kk[Sk]); Sk++)
        if (Xk == Ck) return Sk - ek;
      return -1
    }

    function xk(kk, ek, Ck, Xk) {
      let Sk = Pk(Ck, Xk, ek);
      return Sk < 0 || Pk(Ck, Xk, kk) < Sk
    }
    const ck = "undefined" != typeof process && {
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
    let Ak = null;

    function yk(kk, ek, Ck) {
      let Sk = kk.cursor(Xk.f.IncludeAnonymous);
      for (Sk.moveTo(ek);;)
        if (!(Ck < 0 ? Sk.childBefore(ek) : Sk.childAfter(ek)))
          for (;;) {
            if ((Ck < 0 ? Sk.to < ek : Sk.from > ek) && !Sk.type.isError) return Ck < 0 ? Math.max(0, Math.min(Sk.to - 1, ek - 25)) : Math.min(kk.length, Math.max(Sk.from + 1, ek + 25));
            if (Ck < 0 ? Sk.prevSibling() : Sk.nextSibling()) break;
            if (!Sk.parent()) return Ck < 0 ? 0 : kk.length
          }
    }
    class Uk {
      constructor(kk, ek) {
        this.fragments = kk, this.nodeSet = ek, this.i = 0, this.fragment = null, this.safeFrom = -1, this.safeTo = -1, this.trees = [], this.start = [], this.index = [], this.nextFragment()
      }
      nextFragment() {
        let kk = this.fragment = this.i == this.fragments.length ? null : this.fragments[this.i++];
        if (kk) {
          for (this.safeFrom = kk.openStart ? yk(kk.tree, kk.from + kk.offset, 1) - kk.offset : kk.from, this.safeTo = kk.openEnd ? yk(kk.tree, kk.to + kk.offset, -1) - kk.offset : kk.to; this.trees.length;) this.trees.pop(), this.start.pop(), this.index.pop();
          this.trees.push(kk.tree), this.start.push(-kk.offset), this.index.push(0), this.nextStart = this.safeFrom
        } else this.nextStart = 1e9
      }
      nodeAt(kk) {
        if (kk < this.nextStart) return null;
        for (; this.fragment && this.safeTo <= kk;) this.nextFragment();
        if (!this.fragment) return null;
        for (;;) {
          let ek = this.trees.length - 1;
          if (ek < 0) return this.nextFragment(), null;
          let Ck = this.trees[ek],
            Sk = this.index[ek];
          if (Sk == Ck.children.length) {
            this.trees.pop(), this.start.pop(), this.index.pop();
            continue
          }
          let Tk = Ck.children[Sk],
            wk = this.start[ek] + Ck.positions[Sk];
          if (wk > kk) return this.nextStart = wk, null;
          if (Tk instanceof Xk.u) {
            if (wk == kk) {
              if (wk < this.safeFrom) return null;
              let kk = wk + Tk.length;
              if (kk <= this.safeTo) {
                let ek = Tk.prop(Xk.h.lookAhead);
                if (!ek || kk + ek < this.fragment.to) return Tk
              }
            }
            this.index[ek]++, wk + Tk.length >= Math.max(this.safeFrom, kk) && (this.trees.push(Tk), this.start.push(wk), this.index.push(0))
          } else this.index[ek]++, this.nextStart = wk + Tk.length
        }
      }
    }
    class Rk {
      constructor(kk, ek) {
        this.stream = ek, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = kk.tokenizers.map((kk => new Vk))
      }
      getActions(kk) {
        let ek = 0,
          Ck = null,
          {
            parser: Xk
          } = kk.p,
          {
            tokenizers: Sk
          } = Xk,
          Tk = Xk.stateSlot(kk.state, 3),
          wk = kk.curContext ? kk.curContext.hash : 0,
          ik = 0;
        for (let Gk = 0; Gk < Sk.length; Gk++) {
          if (0 == (1 << Gk & Tk)) continue;
          let Xk = Sk[Gk],
            Vk = this.tokens[Gk];
          if ((!Ck || Xk.fallback) && ((Xk.contextual || Vk.start != kk.pos || Vk.mask != Tk || Vk.context != wk) && (this.updateCachedToken(Vk, Xk, kk), Vk.mask = Tk, Vk.context = wk), Vk.lookAhead > Vk.end + 25 && (ik = Math.max(Vk.lookAhead, ik)), 0 != Vk.value)) {
            let Sk = ek;
            if (Vk.extended > -1 && (ek = this.addActions(kk, Vk.extended, Vk.end, ek)), ek = this.addActions(kk, Vk.value, Vk.end, ek), !Xk.extend && (Ck = Vk, ek > Sk)) break
          }
        }
        for (; this.actions.length > ek;) this.actions.pop();
        return ik && kk.setLookAhead(ik), Ck || kk.pos != this.stream.end || (Ck = new Vk, Ck.value = kk.p.parser.eofTerm, Ck.start = Ck.end = kk.pos, ek = this.addActions(kk, Ck.value, Ck.end, ek)), this.mainToken = Ck, this.actions
      }
      getMainToken(kk) {
        if (this.mainToken) return this.mainToken;
        let ek = new Vk,
          {
            pos: Ck,
            p: Xk
          } = kk;
        return ek.start = Ck, ek.end = Math.min(Ck + 1, Xk.stream.end), ek.value = Ck == Xk.stream.end ? Xk.parser.eofTerm : 0, ek
      }
      updateCachedToken(kk, ek, Ck) {
        let Xk = this.stream.clipPos(Ck.pos);
        if (ek.token(this.stream.reset(Xk, kk), Ck), kk.value > -1) {
          let {
            parser: ek
          } = Ck.p;
          for (let Xk = 0; Xk < ek.specialized.length; Xk++)
            if (ek.specialized[Xk] == kk.value) {
              let Sk = ek.specializers[Xk](this.stream.read(kk.start, kk.end), Ck);
              if (Sk >= 0 && Ck.p.parser.dialect.allows(Sk >> 1)) {
                0 == (1 & Sk) ? kk.value = Sk >> 1 : kk.extended = Sk >> 1;
                break
              }
            }
        } else kk.value = 0, kk.end = this.stream.clipPos(Xk + 1)
      }
      putAction(kk, ek, Ck, Xk) {
        for (let Sk = 0; Sk < Xk; Sk += 3)
          if (this.actions[Sk] == kk) return Xk;
        return this.actions[Xk++] = kk, this.actions[Xk++] = ek, this.actions[Xk++] = Ck, Xk
      }
      addActions(kk, ek, Ck, Xk) {
        let {
          state: Sk
        } = kk, {
          parser: Tk
        } = kk.p, {
          data: wk
        } = Tk;
        for (let ik = 0; ik < 2; ik++)
          for (let kk = Tk.stateSlot(Sk, ik ? 2 : 1);; kk += 3) {
            if (65535 == wk[kk]) {
              if (1 != wk[kk + 1]) {
                0 == Xk && 2 == wk[kk + 1] && (Xk = this.putAction(ak(wk, kk + 2), ek, Ck, Xk));
                break
              }
              kk = ak(wk, kk + 2)
            }
            wk[kk] == ek && (Xk = this.putAction(ak(wk, kk + 1), ek, Ck, Xk))
          }
        return Xk
      }
    }
    class lk {
      constructor(kk, ek, Ck, Xk) {
        this.parser = kk, this.input = ek, this.Ld = Xk, this.recovering = 0, this.nextStackID = 9812, this.minStackPos = 0, this.reused = [], this.stoppedAt = null, this.lastBigReductionStart = -1, this.lastBigReductionSize = 0, this.bigReductionCount = 0, this.stream = new dk(ek, Xk), this.tokens = new Rk(kk, this.stream), this.topTerm = kk.top[1];
        let {
          from: Tk
        } = Xk[0];
        this.stacks = [Sk.start(this, kk.top[0], Tk)], this.fragments = Ck.length && this.stream.end - Tk > 4 * kk.bufferLength ? new Uk(Ck, kk.nodeSet) : null
      }
      get parsedPos() {
        return this.minStackPos
      }
      advance() {
        let kk, ek, Ck = this.stacks,
          Xk = this.minStackPos,
          Sk = this.stacks = [];
        if (this.bigReductionCount > 300 && 1 == Ck.length) {
          let [kk] = Ck;
          for (; kk.forceReduce() && kk.stack.length && kk.stack[kk.stack.length - 2] >= this.lastBigReductionStart;);
          this.bigReductionCount = this.lastBigReductionSize = 0
        }
        for (let Tk = 0; Tk < Ck.length; Tk++) {
          let wk = Ck[Tk];
          for (;;) {
            if (this.tokens.mainToken = null, wk.pos > Xk) Sk.push(wk);
            else {
              if (this.advanceStack(wk, Sk, Ck)) continue;
              {
                kk || (kk = [], ek = []), kk.push(wk);
                let Ck = this.tokens.getMainToken(wk);
                ek.push(Ck.value, Ck.end)
              }
            }
            break
          }
        }
        if (!Sk.length) {
          let ek = kk && function(kk) {
            let ek = null;
            for (let Ck of kk) {
              let kk = Ck.p.stoppedAt;
              (Ck.pos == Ck.p.stream.end || null != kk && Ck.pos > kk) && Ck.p.parser.stateFlag(Ck.state, 2) && (!ek || ek.score < Ck.score) && (ek = Ck)
            }
            return ek
          }(kk);
          if (ek) return ck && console.log("Finish with " + this.stackID(ek)), this.stackToTree(ek);
          if (this.parser.strict) throw ck && kk && console.log("Stuck with token " + (this.tokens.mainToken ? this.parser.getName(this.tokens.mainToken.value) : "none")), new SyntaxError("No parse at " + Xk);
          this.recovering || (this.recovering = 5)
        }
        if (this.recovering && kk) {
          let Ck = null != this.stoppedAt && kk[0].pos > this.stoppedAt ? kk[0] : this.runRecovery(kk, ek, Sk);
          if (Ck) return ck && console.log("Force-finish " + this.stackID(Ck)), this.stackToTree(Ck.forceAll())
        }
        if (this.recovering) {
          let kk = 1 == this.recovering ? 1 : 3 * this.recovering;
          if (Sk.length > kk)
            for (Sk.sort(((kk, ek) => ek.score - kk.score)); Sk.length > kk;) Sk.pop();
          Sk.some((kk => kk.reducePos > Xk)) && this.recovering--
        } else if (Sk.length > 1) {
          kk: for (let kk = 0; kk < Sk.length - 1; kk++) {
            let ek = Sk[kk];
            for (let Ck = kk + 1; Ck < Sk.length; Ck++) {
              let Xk = Sk[Ck];
              if (ek.sameState(Xk) || ek.buffer.length > 500 && Xk.buffer.length > 500) {
                if (!((ek.score - Xk.score || ek.buffer.length - Xk.buffer.length) > 0)) {
                  Sk.splice(kk--, 1);
                  continue kk
                }
                Sk.splice(Ck--, 1)
              }
            }
          }
          Sk.length > 12 && (Sk.sort(((kk, ek) => ek.score - kk.score)), Sk.splice(12, Sk.length - 12))
        }
        this.minStackPos = Sk[0].pos;
        for (let Tk = 1; Tk < Sk.length; Tk++) Sk[Tk].pos < this.minStackPos && (this.minStackPos = Sk[Tk].pos);
        return null
      }
      stopAt(kk) {
        if (null != this.stoppedAt && this.stoppedAt < kk) throw new RangeError("Can't move stoppedAt forward");
        this.stoppedAt = kk
      }
      advanceStack(kk, ek, Ck) {
        let Sk = kk.pos,
          {
            parser: Tk
          } = this,
          wk = ck ? this.stackID(kk) + " -> " : "";
        if (null != this.stoppedAt && Sk > this.stoppedAt) return kk.forceReduce() ? kk : null;
        if (this.fragments) {
          let ek = kk.curContext && kk.curContext.tracker.strict,
            Ck = ek ? kk.curContext.hash : 0;
          for (let ik = this.fragments.nodeAt(Sk); ik;) {
            let Sk = this.parser.nodeSet.types[ik.type.id] == ik.type ? Tk.getGoto(kk.state, ik.type.id) : -1;
            if (Sk > -1 && ik.length && (!ek || (ik.prop(Xk.h.contextHash) || 0) == Ck)) return kk.useNode(ik, Sk), ck && console.log(wk + this.stackID(kk) + ` (via reuse of ${Tk.getName(ik.type.id)})`), !0;
            if (!(ik instanceof Xk.u) || 0 == ik.children.length || ik.positions[0] > 0) break;
            let Gk = ik.children[0];
            if (!(Gk instanceof Xk.u && 0 == ik.positions[0])) break;
            ik = Gk
          }
        }
        let ik = Tk.stateSlot(kk.state, 4);
        if (ik > 0) return kk.reduce(ik), ck && console.log(wk + this.stackID(kk) + ` (via always-reduce ${Tk.getName(65535&ik)})`), !0;
        if (kk.stack.length >= 8400)
          for (; kk.stack.length > 6e3 && kk.forceReduce(););
        let Gk = this.tokens.getActions(kk);
        for (let Xk = 0; Xk < Gk.length;) {
          let ik = Gk[Xk++],
            Vk = Gk[Xk++],
            Yk = Gk[Xk++],
            dk = Xk == Gk.length || !Ck,
            uk = dk ? kk : kk.split(),
            Kk = this.tokens.mainToken;
          if (uk.apply(ik, Vk, Kk ? Kk.start : uk.pos, Yk), ck && console.log(wk + this.stackID(uk) + ` (via ${0==(65536&ik)?"shift":`reduce of ${Tk.getName(65535&ik)}`} for ${Tk.getName(Vk)} @ ${Sk}${uk==kk?"":", split"})`), dk) return !0;
          uk.pos > Sk ? ek.push(uk) : Ck.push(uk)
        }
        return !1
      }
      advanceFully(kk, ek) {
        let Ck = kk.pos;
        for (;;) {
          if (!this.advanceStack(kk, null, null)) return !1;
          if (kk.pos > Ck) return pk(kk, ek), !0
        }
      }
      runRecovery(kk, ek, Ck) {
        let Xk = null,
          Sk = !1;
        for (let Tk = 0; Tk < kk.length; Tk++) {
          let wk = kk[Tk],
            ik = ek[Tk << 1],
            Gk = ek[1 + (Tk << 1)],
            Vk = ck ? this.stackID(wk) + " -> " : "";
          if (wk.deadEnd) {
            if (Sk) continue;
            if (Sk = !0, wk.restart(), ck && console.log(Vk + this.stackID(wk) + " (restarted)"), this.advanceFully(wk, Ck)) continue
          }
          let Yk = wk.split(),
            dk = Vk;
          for (let kk = 0; kk < 10 && Yk.forceReduce(); kk++) {
            if (ck && console.log(dk + this.stackID(Yk) + " (via force-reduce)"), this.advanceFully(Yk, Ck)) break;
            ck && (dk = this.stackID(Yk) + " -> ")
          }
          for (let kk of wk.recoverByInsert(ik)) ck && console.log(Vk + this.stackID(kk) + " (via recover-insert)"), this.advanceFully(kk, Ck);
          this.stream.end > wk.pos ? (Gk == wk.pos && (Gk++, ik = 0), wk.recoverByDelete(ik, Gk), ck && console.log(Vk + this.stackID(wk) + ` (via recover-delete ${this.parser.getName(ik)})`), pk(wk, Ck)) : (!Xk || Xk.score < Yk.score) && (Xk = Yk)
        }
        return Xk
      }
      stackToTree(kk) {
        return kk.close(), Xk.u.build({
          buffer: ik.create(kk),
          nodeSet: this.parser.nodeSet,
          topID: this.topTerm,
          maxBufferLength: this.parser.bufferLength,
          reused: this.reused,
          start: this.Ld[0].from,
          length: kk.pos - this.Ld[0].from,
          minRepeatType: this.parser.minRepeatTerm
        })
      }
      stackID(kk) {
        let ek = (Ak || (Ak = new WeakMap)).get(kk);
        return ek || Ak.set(kk, ek = String.fromCodePoint(this.nextStackID++)), ek + kk
      }
    }

    function pk(kk, ek) {
      for (let Ck = 0; Ck < ek.length; Ck++) {
        let Xk = ek[Ck];
        if (Xk.pos == kk.pos && Xk.sameState(kk)) return void(ek[Ck].score < kk.score && (ek[Ck] = kk))
      }
      ek.push(kk)
    }
    class nk {
      constructor(kk, ek, Ck) {
        this.source = kk, this.flags = ek, this.disabled = Ck
      }
      allows(kk) {
        return !this.disabled || 0 == this.disabled[kk]
      }
    }
    const fk = kk => kk;
    class Zk extends Xk.q {
      constructor(kk) {
        if (super(), this.wrappers = [], 14 != kk.version) throw new RangeError(`Parser version (${kk.version}) doesn't match runtime version (14)`);
        let ek = kk.nodeNames.split(" ");
        this.minRepeatTerm = ek.length;
        for (let Xk = 0; Xk < kk.repeatNodeCount; Xk++) ek.push("");
        let Ck = Object.keys(kk.topRules).map((ek => kk.topRules[ek][1])),
          Sk = [];
        for (let Xk = 0; Xk < ek.length; Xk++) Sk.push([]);

        function Tk(kk, ek, Ck) {
          Sk[kk].push([ek, ek.deserialize(String(Ck))])
        }
        if (kk.nodeProps)
          for (let ik of kk.nodeProps) {
            let kk = ik[0];
            "string" == typeof kk && (kk = Xk.h[kk]);
            for (let ek = 1; ek < ik.length;) {
              let Ck = ik[ek++];
              if (Ck >= 0) Tk(Ck, kk, ik[ek++]);
              else {
                let Xk = ik[ek + -Ck];
                for (let Sk = -Ck; Sk > 0; Sk--) Tk(ik[ek++], kk, Xk);
                ek++
              }
            }
          }
        this.nodeSet = new Xk.j(ek.map(((ek, Tk) => Xk.n.define({
          name: Tk >= this.minRepeatTerm ? void 0 : ek,
          id: Tk,
          props: Sk[Tk],
          top: Ck.indexOf(Tk) > -1,
          error: 0 == Tk,
          skipped: kk.skippedNodes && kk.skippedNodes.indexOf(Tk) > -1
        })))), kk.propSources && (this.nodeSet = this.nodeSet.extend(...kk.propSources)), this.strict = !1, this.bufferLength = Xk.d;
        let wk = Gk(kk.tokenData);
        this.context = kk.context, this.specializerSpecs = kk.specialized || [], this.specialized = new Uint16Array(this.specializerSpecs.length);
        for (let Xk = 0; Xk < this.specializerSpecs.length; Xk++) this.specialized[Xk] = this.specializerSpecs[Xk].term;
        this.specializers = this.specializerSpecs.map(qk), this.states = Gk(kk.states, Uint32Array), this.data = Gk(kk.stateData), this.goto = Gk(kk.goto), this.maxTerm = kk.maxTerm, this.tokenizers = kk.tokenizers.map((kk => "number" == typeof kk ? new uk(wk, kk) : kk)), this.topRules = kk.topRules, this.dialects = kk.dialects || {}, this.dynamicPrecedences = kk.dynamicPrecedences || null, this.tokenPrecTable = kk.tokenPrec, this.termNames = kk.termNames || null, this.maxNode = this.nodeSet.types.length - 1, this.dialect = this.parseDialect(), this.top = this.topRules[Object.keys(this.topRules)[0]]
      }
      createParse(kk, ek, Ck) {
        let Xk = new lk(this, kk, ek, Ck);
        for (let Sk of this.wrappers) Xk = Sk(Xk, kk, ek, Ck);
        return Xk
      }
      getGoto(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Xk = this.goto;
        if (ek >= Xk[0]) return -1;
        for (let Sk = Xk[ek + 1];;) {
          let ek = Xk[Sk++],
            Tk = 1 & ek,
            wk = Xk[Sk++];
          if (Tk && Ck) return wk;
          for (let Ck = Sk + (ek >> 1); Sk < Ck; Sk++)
            if (Xk[Sk] == kk) return wk;
          if (Tk) return -1
        }
      }
      hasAction(kk, ek) {
        let Ck = this.data;
        for (let Xk = 0; Xk < 2; Xk++)
          for (let Sk, Tk = this.stateSlot(kk, Xk ? 2 : 1);; Tk += 3) {
            if (65535 == (Sk = Ck[Tk])) {
              if (1 != Ck[Tk + 1]) {
                if (2 == Ck[Tk + 1]) return ak(Ck, Tk + 2);
                break
              }
              Sk = Ck[Tk = ak(Ck, Tk + 2)]
            }
            if (Sk == ek || 0 == Sk) return ak(Ck, Tk + 1)
          }
        return 0
      }
      stateSlot(kk, ek) {
        return this.states[6 * kk + ek]
      }
      stateFlag(kk, ek) {
        return (this.stateSlot(kk, 0) & ek) > 0
      }
      validAction(kk, ek) {
        return !!this.allActions(kk, (kk => kk == ek || null))
      }
      allActions(kk, ek) {
        let Ck = this.stateSlot(kk, 4),
          Xk = Ck ? ek(Ck) : void 0;
        for (let Sk = this.stateSlot(kk, 1); null == Xk; Sk += 3) {
          if (65535 == this.data[Sk]) {
            if (1 != this.data[Sk + 1]) break;
            Sk = ak(this.data, Sk + 2)
          }
          Xk = ek(ak(this.data, Sk + 1))
        }
        return Xk
      }
      nextStates(kk) {
        let ek = [];
        for (let Ck = this.stateSlot(kk, 1);; Ck += 3) {
          if (65535 == this.data[Ck]) {
            if (1 != this.data[Ck + 1]) break;
            Ck = ak(this.data, Ck + 2)
          }
          if (0 == (1 & this.data[Ck + 2])) {
            let kk = this.data[Ck + 1];
            ek.some(((ek, Ck) => 1 & Ck && ek == kk)) || ek.push(this.data[Ck], kk)
          }
        }
        return ek
      }
      configure(kk) {
        let ek = Object.assign(Object.create(Zk.prototype), this);
        if (kk.props && (ek.nodeSet = this.nodeSet.extend(...kk.props)), kk.top) {
          let Ck = this.topRules[kk.top];
          if (!Ck) throw new RangeError(`Invalid top rule name ${kk.top}`);
          ek.top = Ck
        }
        return kk.tokenizers && (ek.tokenizers = this.tokenizers.map((ek => {
          let Ck = kk.tokenizers.find((kk => kk.from == ek));
          return Ck ? Ck.to : ek
        }))), kk.specializers && (ek.specializers = this.specializers.slice(), ek.specializerSpecs = this.specializerSpecs.map(((Ck, Xk) => {
          let Sk = kk.specializers.find((kk => kk.from == Ck.external));
          if (!Sk) return Ck;
          let Tk = Object.assign(Object.assign({}, Ck), {
            external: Sk.to
          });
          return ek.specializers[Xk] = qk(Tk), Tk
        }))), kk.contextTracker && (ek.context = kk.contextTracker), kk.dialect && (ek.dialect = this.parseDialect(kk.dialect)), null != kk.strict && (ek.strict = kk.strict), kk.wrap && (ek.wrappers = ek.wrappers.concat(kk.wrap)), null != kk.bufferLength && (ek.bufferLength = kk.bufferLength), ek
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
        let ek = this.dynamicPrecedences;
        return null == ek ? 0 : ek[kk] || 0
      }
      parseDialect(kk) {
        let ek = Object.keys(this.dialects),
          Ck = ek.map((() => !1));
        if (kk)
          for (let Sk of kk.split(" ")) {
            let kk = ek.indexOf(Sk);
            kk >= 0 && (Ck[kk] = !0)
          }
        let Xk = null;
        for (let Sk = 0; Sk < ek.length; Sk++)
          if (!Ck[Sk])
            for (let kk, Ck = this.dialects[ek[Sk]]; 65535 != (kk = this.data[Ck++]);)(Xk || (Xk = new Uint8Array(this.maxTerm + 1)))[kk] = 1;
        return new nk(kk, Ck, Xk)
      }
      static deserialize(kk) {
        return new Zk(kk)
      }
    }

    function ak(kk, ek) {
      return kk[ek] | kk[ek + 1] << 16
    }

    function qk(kk) {
      if (kk.external) {
        let ek = kk.extend ? 1 : 0;
        return (Ck, Xk) => kk.external(Ck, Xk) << 1 | ek
      }
      return kk.get
    }
    var bk = Ck(55404);
    const rk = [9, 10, 11, 12, 13, 32, 133, 160, 5760, 8192, 8193, 8194, 8195, 8196, 8197, 8198, 8199, 8200, 8201, 8202, 8232, 8233, 8239, 8287, 12288],
      Mk = new class {
        constructor(kk) {
          this.start = kk.start, this.shift = kk.shift || fk, this.reduce = kk.reduce || fk, this.reuse = kk.reuse || fk, this.hash = kk.hash || (() => 0), this.strict = !1 !== kk.strict
        }
      }({
        start: !1,
        shift: (kk, ek) => 5 == ek || 6 == ek || 320 == ek ? kk : 321 == ek,
        strict: !1
      }),
      jk = new Qk(((kk, ek) => {
        let {
          next: Ck
        } = kk;
        (125 == Ck || -1 == Ck || ek.context) && kk.acceptToken(318)
      }), {
        contextual: !0,
        fallback: !0
      }),
      Lk = new Qk(((kk, ek) => {
        let Ck, {
          next: Xk
        } = kk;
        rk.indexOf(Xk) > -1 || (47 != Xk || 47 != (Ck = kk.peek(1)) && 42 != Ck) && (125 == Xk || 59 == Xk || -1 == Xk || ek.context || kk.acceptToken(316))
      }), {
        contextual: !0
      }),
      zk = new Qk(((kk, ek) => {
        91 != kk.next || ek.context || kk.acceptToken(317)
      }), {
        contextual: !0
      }),
      hk = new Qk(((kk, ek) => {
        let {
          next: Ck
        } = kk;
        if (43 == Ck || 45 == Ck) {
          if (kk.advance(), Ck == kk.next) {
            kk.advance();
            let Ck = !ek.context && ek.canShift(1);
            kk.acceptToken(Ck ? 1 : 2)
          }
        } else 63 == Ck && 46 == kk.peek(1) && (kk.advance(), kk.advance(), (kk.next < 48 || kk.next > 57) && kk.acceptToken(3))
      }), {
        contextual: !0
      });

    function Dk(kk, ek) {
      return kk >= 65 && kk <= 90 || kk >= 97 && kk <= 122 || 95 == kk || kk >= 192 || !ek && kk >= 48 && kk <= 57
    }
    const Ek = new Qk(((kk, ek) => {
        if (60 != kk.next || !ek.dialectEnabled(0)) return;
        if (kk.advance(), 47 == kk.next) return;
        let Ck = 0;
        for (; rk.indexOf(kk.next) > -1;) kk.advance(), Ck++;
        if (Dk(kk.next, !0)) {
          for (kk.advance(), Ck++; Dk(kk.next, !1);) kk.advance(), Ck++;
          for (; rk.indexOf(kk.next) > -1;) kk.advance(), Ck++;
          if (44 == kk.next) return;
          for (let ek = 0;; ek++) {
            if (7 == ek) {
              if (!Dk(kk.next, !0)) return;
              break
            }
            if (kk.next != "extends".charCodeAt(ek)) break;
            kk.advance(), Ck++
          }
        }
        kk.acceptToken(4, -Ck)
      })),
      sk = (0, bk.f)({
        "get set async static": bk.j.modifier,
        "for while do if else switch try catch finally return throw break continue default case defer": bk.j.controlKeyword,
        "in of await yield void typeof delete instanceof as satisfies": bk.j.operatorKeyword,
        "let var const using function class extends": bk.j.definitionKeyword,
        "import export from": bk.j.moduleKeyword,
        "with debugger new": bk.j.keyword,
        TemplateString: bk.j.special(bk.j.string),
        super: bk.j.atom,
        BooleanLiteral: bk.j.bool,
        this: bk.j.self,
        null: bk.j.null,
        Star: bk.j.modifier,
        VariableName: bk.j.variableName,
        "CallExpression/VariableName TaggedTemplateExpression/VariableName": bk.j.function(bk.j.variableName),
        VariableDefinition: bk.j.definition(bk.j.variableName),
        Label: bk.j.labelName,
        PropertyName: bk.j.propertyName,
        PrivatePropertyName: bk.j.special(bk.j.propertyName),
        "CallExpression/MemberExpression/PropertyName": bk.j.function(bk.j.propertyName),
        "FunctionDeclaration/VariableDefinition": bk.j.function(bk.j.definition(bk.j.variableName)),
        "ClassDeclaration/VariableDefinition": bk.j.definition(bk.j.className),
        "NewExpression/VariableName": bk.j.className,
        PropertyDefinition: bk.j.definition(bk.j.propertyName),
        PrivatePropertyDefinition: bk.j.definition(bk.j.special(bk.j.propertyName)),
        UpdateOp: bk.j.updateOperator,
        "LineComment Hashbang": bk.j.lineComment,
        BlockComment: bk.j.blockComment,
        Number: bk.j.number,
        String: bk.j.string,
        Escape: bk.j.escape,
        ArithOp: bk.j.arithmeticOperator,
        LogicOp: bk.j.logicOperator,
        BitOp: bk.j.bitwiseOperator,
        CompareOp: bk.j.compareOperator,
        RegExp: bk.j.regexp,
        Equals: bk.j.definitionOperator,
        Arrow: bk.j.function(bk.j.punctuation),
        ": Spread": bk.j.punctuation,
        "( )": bk.j.paren,
        "[ ]": bk.j.squareBracket,
        "{ }": bk.j.brace,
        "InterpolationStart InterpolationEnd": bk.j.special(bk.j.brace),
        ".": bk.j.derefOperator,
        ", ;": bk.j.separator,
        "@": bk.j.meta,
        TypeName: bk.j.typeName,
        TypeDefinition: bk.j.definition(bk.j.typeName),
        "type enum interface implements namespace module declare": bk.j.definitionKeyword,
        "abstract global Privacy readonly override": bk.j.modifier,
        "is keyof unique infer asserts": bk.j.operatorKeyword,
        JSXAttributeValue: bk.j.attributeValue,
        JSXText: bk.j.content,
        "JSXStartTag JSXStartCloseTag JSXSelfCloseEndTag JSXEndTag": bk.j.angleBracket,
        "JSXIdentifier JSXNameSpacedName": bk.j.tagName,
        "JSXAttribute/JSXIdentifier JSXAttribute/JSXNameSpacedName": bk.j.attributeName,
        "JSXBuiltin/JSXIdentifier": bk.j.standard(bk.j.tagName)
      }),
      Ik = {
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
      tk = {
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
      Wk = {
        __proto__: null,
        "<": 193
      },
      Hk = Zk.deserialize({
        version: 14,
        states: "$F|Q%TQlOOO%[QlOOO'_QpOOP(lO`OOO*zQ!0MxO'#CiO+RO#tO'#CjO+aO&jO'#CjO+oO#@ItO'#DaO.QQlO'#DgO.bQlO'#DrO%[QlO'#DzO0fQlO'#ESOOQ!0Lf'#E['#E[O1PQ`O'#EXOOQO'#Ep'#EpOOQO'#Il'#IlO1XQ`O'#GsO1dQ`O'#EoO1iQ`O'#EoO3hQ!0MxO'#JrO6[Q!0MxO'#JsO6uQ`O'#F]O6zQ,UO'#FtOOQ!0Lf'#Ff'#FfO7VO7dO'#FfO9XQMhO'#F|O9`Q`O'#F{OOQ!0Lf'#Js'#JsOOQ!0Lb'#Jr'#JrO9eQ`O'#GwOOQ['#K_'#K_O9pQ`O'#IYO9uQ!0LrO'#IZOOQ['#J`'#J`OOQ['#I_'#I_Q`QlOOQ`QlOOO9}Q!L^O'#DvO:UQlO'#EOO:]QlO'#EQO9kQ`O'#GsO:dQMhO'#CoO:rQ`O'#EnO:}Q`O'#EyO;hQMhO'#FeO;xQ`O'#GsOOQO'#K`'#K`O;}Q`O'#K`O<]Q`O'#G{O<]Q`O'#G|O<]Q`O'#HOO9kQ`O'#HRO=SQ`O'#HUO>kQ`O'#CeO>{Q`O'#HcO?TQ`O'#HiO?TQ`O'#HkO`QlO'#HmO?TQ`O'#HoO?TQ`O'#HrO?YQ`O'#HxO?_Q!0LsO'#IOO%[QlO'#IQO?jQ!0LsO'#ISO?uQ!0LsO'#IUO9uQ!0LrO'#IWO@QQ!0MxO'#CiOASQpO'#DlQOQ`OOO%[QlO'#EQOAjQ`O'#ETO:dQMhO'#EnOAuQ`O'#EnOBQQ!bO'#FeOOQ['#Cg'#CgOOQ!0Lb'#Dq'#DqOOQ!0Lb'#Jv'#JvO%[QlO'#JvOOQO'#Jy'#JyOOQO'#Ih'#IhOCQQpO'#EgOOQ!0Lb'#Ef'#EfOOQ!0Lb'#J}'#J}OC|Q!0MSO'#EgODWQpO'#EWOOQO'#Jx'#JxODlQpO'#JyOEyQpO'#EWODWQpO'#EgPFWO&2DjO'#CbPOOO)CD})CD}OOOO'#I`'#I`OFcO#tO,59UOOQ!0Lh,59U,59UOOOO'#Ia'#IaOFqO&jO,59UOGPQ!L^O'#DcOOOO'#Ic'#IcOGWO#@ItO,59{OOQ!0Lf,59{,59{OGfQlO'#IdOGyQ`O'#JtOIxQ!fO'#JtO+}QlO'#JtOJPQ`O,5:ROJgQ`O'#EpOJtQ`O'#KTOKPQ`O'#KSOKPQ`O'#KSOKXQ`O,5;^OK^Q`O'#KROOQ!0Ln,5:^,5:^OKeQlO,5:^OMcQ!0MxO,5:fONSQ`O,5:nONmQ!0LrO'#KQONtQ`O'#KPO9eQ`O'#KPO! YQ`O'#KPO! bQ`O,5;]O! gQ`O'#KPO!#lQ!fO'#JsOOQ!0Lh'#Ci'#CiO%[QlO'#ESO!$[Q!fO,5:sOOQS'#Jz'#JzOOQO-E<j-E<jO9kQ`O,5=_O!$rQ`O,5=_O!$wQlO,5;ZO!&zQMhO'#EkO!(eQ`O,5;ZO!(jQlO'#DyO!(tQpO,5;dO!(|QpO,5;dO%[QlO,5;dOOQ['#FT'#FTOOQ['#FV'#FVO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eOOQ['#FZ'#FZO!)[QlO,5;tOOQ!0Lf,5;y,5;yOOQ!0Lf,5;z,5;zOOQ!0Lf,5;|,5;|O%[QlO'#IpO!+_Q!0LrO,5<iO%[QlO,5;eO!&zQMhO,5;eO!+|QMhO,5;eO!-nQMhO'#E^O%[QlO,5;wOOQ!0Lf,5;{,5;{O!-uQ,UO'#FjO!.rQ,UO'#KXO!.^Q,UO'#KXO!.yQ,UO'#KXOOQO'#KX'#KXO!/_Q,UO,5<SOOOW,5<`,5<`O!/pQlO'#FvOOOW'#Io'#IoO7VO7dO,5<QO!/wQ,UO'#FxOOQ!0Lf,5<Q,5<QO!0hQ$IUO'#CyOOQ!0Lh'#C}'#C}O!0{O#@ItO'#DRO!1iQMjO,5<eO!1pQ`O,5<hO!3YQ(CWO'#GXO!3jQ`O'#GYO!3oQ`O'#GYO!5_Q(CWO'#G^O!6dQpO'#GbOOQO'#Gn'#GnO!,TQMhO'#GmOOQO'#Gp'#GpO!,TQMhO'#GoO!7VQ$IUO'#JlOOQ!0Lh'#Jl'#JlO!7aQ`O'#JkO!7oQ`O'#JjO!7wQ`O'#CuOOQ!0Lh'#C{'#C{O!8YQ`O'#C}OOQ!0Lh'#DV'#DVOOQ!0Lh'#DX'#DXO!8_Q`O,5<eO1SQ`O'#DZO!,TQMhO'#GPO!,TQMhO'#GRO!8gQ`O'#GTO!8lQ`O'#GUO!3oQ`O'#G[O!,TQMhO'#GaO<]Q`O'#JkO!8qQ`O'#EqO!9`Q`O,5<gOOQ!0Lb'#Cr'#CrO!9hQ`O'#ErO!:bQpO'#EsOOQ!0Lb'#KR'#KRO!:iQ!0LrO'#KaO9uQ!0LrO,5=cO`QlO,5>tOOQ['#Jh'#JhOOQ[,5>u,5>uOOQ[-E<]-E<]O!<hQ!0MxO,5:bO!:]QpO,5:`O!?RQ!0MxO,5:jO%[QlO,5:jO!AiQ!0MxO,5:lOOQO,5@z,5@zO!BYQMhO,5=_O!BhQ!0LrO'#JiO9`Q`O'#JiO!ByQ!0LrO,59ZO!CUQpO,59ZO!C^QMhO,59ZO:dQMhO,59ZO!CiQ`O,5;ZO!CqQ`O'#HbO!DVQ`O'#KdO%[QlO,5;}O!:]QpO,5<PO!D_Q`O,5=zO!DdQ`O,5=zO!DiQ`O,5=zO!DwQ`O,5=zO9uQ!0LrO,5=zO<]Q`O,5=jOOQO'#Cy'#CyO!EOQpO,5=gO!EWQMhO,5=hO!EcQ`O,5=jO!EhQ!bO,5=mO!EpQ`O'#K`O?YQ`O'#HWO9kQ`O'#HYO!EuQ`O'#HYO:dQMhO'#H[O!EzQ`O'#H[OOQ[,5=p,5=pO!FPQ`O'#H]O!FbQ`O'#CoO!FgQ`O,59PO!FqQ`O,59PO!HvQlO,59POOQ[,59P,59PO!IWQ!0LrO,59PO%[QlO,59PO!KcQlO'#HeOOQ['#Hf'#HfOOQ['#Hg'#HgO`QlO,5=}O!KyQ`O,5=}O`QlO,5>TO`QlO,5>VO!LOQ`O,5>XO`QlO,5>ZO!LTQ`O,5>^O!LYQlO,5>dOOQ[,5>j,5>jO%[QlO,5>jO9uQ!0LrO,5>lOOQ[,5>n,5>nO#!dQ`O,5>nOOQ[,5>p,5>pO#!dQ`O,5>pOOQ[,5>r,5>rO##QQpO'#D_O%[QlO'#JvO##sQpO'#JvO##}QpO'#DmO#$`QpO'#DmO#&qQlO'#DmO#&xQ`O'#JuO#'QQ`O,5:WO#'VQ`O'#EtO#'eQ`O'#KUO#'mQ`O,5;_O#'rQpO'#DmO#(PQpO'#EVOOQ!0Lf,5:o,5:oO%[QlO,5:oO#(WQ`O,5:oO?YQ`O,5;YO!CUQpO,5;YO!C^QMhO,5;YO:dQMhO,5;YO#(`Q`O,5@bO#(eQ07dO,5:sOOQO-E<f-E<fO#)kQ!0MSO,5;RODWQpO,5:rO#)uQpO,5:rODWQpO,5;RO!ByQ!0LrO,5:rOOQ!0Lb'#Ej'#EjOOQO,5;R,5;RO%[QlO,5;RO#*SQ!0LrO,5;RO#*_Q!0LrO,5;RO!CUQpO,5:rOOQO,5;X,5;XO#*mQ!0LrO,5;RPOOO'#I^'#I^P#+RO&2DjO,58|POOO,58|,58|OOOO-E<^-E<^OOQ!0Lh1G.p1G.pOOOO-E<_-E<_OOOO,59},59}O#+^Q!bO,59}OOOO-E<a-E<aOOQ!0Lf1G/g1G/gO#+cQ!fO,5?OO+}QlO,5?OOOQO,5?U,5?UO#+mQlO'#IdOOQO-E<b-E<bO#+zQ`O,5@`O#,SQ!fO,5@`O#,ZQ`O,5@nOOQ!0Lf1G/m1G/mO%[QlO,5@oO#,cQ`O'#IjOOQO-E<h-E<hO#,ZQ`O,5@nOOQ!0Lb1G0x1G0xOOQ!0Ln1G/x1G/xOOQ!0Ln1G0Y1G0YO%[QlO,5@lO#,wQ!0LrO,5@lO#-YQ!0LrO,5@lO#-aQ`O,5@kO9eQ`O,5@kO#-iQ`O,5@kO#-wQ`O'#ImO#-aQ`O,5@kOOQ!0Lb1G0w1G0wO!(tQpO,5:uO!)PQpO,5:uOOQS,5:w,5:wO#.iQdO,5:wO#.qQMhO1G2yO9kQ`O1G2yOOQ!0Lf1G0u1G0uO#/PQ!0MxO1G0uO#0UQ!0MvO,5;VOOQ!0Lh'#GW'#GWO#0rQ!0MzO'#JlO!$wQlO1G0uO#2}Q!fO'#JwO%[QlO'#JwO#3XQ`O,5:eOOQ!0Lh'#D_'#D_OOQ!0Lf1G1O1G1OO%[QlO1G1OOOQ!0Lf1G1f1G1fO#3^Q`O1G1OO#5rQ!0MxO1G1PO#5yQ!0MxO1G1PO#8aQ!0MxO1G1PO#8hQ!0MxO1G1PO#;OQ!0MxO1G1PO#=fQ!0MxO1G1PO#=mQ!0MxO1G1PO#=tQ!0MxO1G1PO#@[Q!0MxO1G1PO#@cQ!0MxO1G1PO#BpQ?MtO'#CiO#DkQ?MtO1G1`O#DrQ?MtO'#JsO#EVQ!0MxO,5?[OOQ!0Lb-E<n-E<nO#GdQ!0MxO1G1PO#HaQ!0MzO1G1POOQ!0Lf1G1P1G1PO#IdQMjO'#J|O#InQ`O,5:xO#IsQ!0MxO1G1cO#JgQ,UO,5<WO#JoQ,UO,5<XO#JwQ,UO'#FoO#K`Q`O'#FnOOQO'#KY'#KYOOQO'#In'#InO#KeQ,UO1G1nOOQ!0Lf1G1n1G1nOOOW1G1y1G1yO#KvQ?MtO'#JrO#LQQ`O,5<bO!)[QlO,5<bOOOW-E<m-E<mOOQ!0Lf1G1l1G1lO#LVQpO'#KXOOQ!0Lf,5<d,5<dO#L_QpO,5<dO#LdQMhO'#DTOOOO'#Ib'#IbO#LkO#@ItO,59mOOQ!0Lh,59m,59mO%[QlO1G2PO!8lQ`O'#IrO#LvQ`O,5<zOOQ!0Lh,5<w,5<wO!,TQMhO'#IuO#MdQMjO,5=XO!,TQMhO'#IwO#NVQMjO,5=ZO!&zQMhO,5=]OOQO1G2S1G2SO#NaQ!dO'#CrO#NtQ(CWO'#ErO$ |QpO'#GbO$!dQ!dO,5<sO$!kQ`O'#K[O9eQ`O'#K[O$!yQ`O,5<uO$#aQ!dO'#C{O!,TQMhO,5<tO$#kQ`O'#GZO$$PQ`O,5<tO$$UQ!dO'#GWO$$cQ!dO'#K]O$$mQ`O'#K]O!&zQMhO'#K]O$$rQ`O,5<xO$$wQlO'#JvO$%RQpO'#GcO#$`QpO'#GcO$%dQ`O'#GgO!3oQ`O'#GkO$%iQ!0LrO'#ItO$%tQpO,5<|OOQ!0Lp,5<|,5<|O$%{QpO'#GcO$&YQpO'#GdO$&kQpO'#GdO$&pQMjO,5=XO$'QQMjO,5=ZOOQ!0Lh,5=^,5=^O!,TQMhO,5@VO!,TQMhO,5@VO$'bQ`O'#IyO$'vQ`O,5@UO$(OQ`O,59aOOQ!0Lh,59i,59iO$(TQ`O,5@VO$)TQ$IYO,59uOOQ!0Lh'#Jp'#JpO$)vQMjO,5<kO$*iQMjO,5<mO@zQ`O,5<oOOQ!0Lh,5<p,5<pO$*sQ`O,5<vO$*xQMjO,5<{O$+YQ`O'#KPO!$wQlO1G2RO$+_Q`O1G2RO9eQ`O'#KSO9eQ`O'#EtO%[QlO'#EtO9eQ`O'#I{O$+dQ!0LrO,5@{OOQ[1G2}1G2}OOQ[1G4`1G4`OOQ!0Lf1G/|1G/|OOQ!0Lf1G/z1G/zO$-fQ!0MxO1G0UOOQ[1G2y1G2yO!&zQMhO1G2yO%[QlO1G2yO#.tQ`O1G2yO$/jQMhO'#EkOOQ!0Lb,5@T,5@TO$/wQ!0LrO,5@TOOQ[1G.u1G.uO!ByQ!0LrO1G.uO!CUQpO1G.uO!C^QMhO1G.uO$0YQ`O1G0uO$0_Q`O'#CiO$0jQ`O'#KeO$0rQ`O,5=|O$0wQ`O'#KeO$0|Q`O'#KeO$1[Q`O'#JRO$1jQ`O,5AOO$1rQ!fO1G1iOOQ!0Lf1G1k1G1kO9kQ`O1G3fO@zQ`O1G3fO$1yQ`O1G3fO$2OQ`O1G3fO!DiQ`O1G3fO9uQ!0LrO1G3fOOQ[1G3f1G3fO!EcQ`O1G3UO!&zQMhO1G3RO$2TQ`O1G3ROOQ[1G3S1G3SO!&zQMhO1G3SO$2YQ`O1G3SO$2bQpO'#HQOOQ[1G3U1G3UO!6_QpO'#I}O!EhQ!bO1G3XOOQ[1G3X1G3XOOQ[,5=r,5=rO$2jQMhO,5=tO9kQ`O,5=tO$%dQ`O,5=vO9`Q`O,5=vO!CUQpO,5=vO!C^QMhO,5=vO:dQMhO,5=vO$2xQ`O'#KcO$3TQ`O,5=wOOQ[1G.k1G.kO$3YQ!0LrO1G.kO@zQ`O1G.kO$3eQ`O1G.kO9uQ!0LrO1G.kO$5mQ!fO,5AQO$5zQ`O,5AQO9eQ`O,5AQO$6VQlO,5>PO$6^Q`O,5>POOQ[1G3i1G3iO`QlO1G3iOOQ[1G3o1G3oOOQ[1G3q1G3qO?TQ`O1G3sO$6cQlO1G3uO$:gQlO'#HtOOQ[1G3x1G3xO$:tQ`O'#HzO?YQ`O'#H|OOQ[1G4O1G4OO$:|QlO1G4OO9uQ!0LrO1G4UOOQ[1G4W1G4WOOQ!0Lb'#G_'#G_O9uQ!0LrO1G4YO9uQ!0LrO1G4[O$?TQ`O,5@bO!)[QlO,5;`O9eQ`O,5;`O?YQ`O,5:XO!)[QlO,5:XO!CUQpO,5:XO$?YQ?MtO,5:XOOQO,5;`,5;`O$?dQpO'#IeO$?zQ`O,5@aOOQ!0Lf1G/r1G/rO$@SQpO'#IkO$@^Q`O,5@pOOQ!0Lb1G0y1G0yO#$`QpO,5:XOOQO'#Ig'#IgO$@fQpO,5:qOOQ!0Ln,5:q,5:qO#(ZQ`O1G0ZOOQ!0Lf1G0Z1G0ZO%[QlO1G0ZOOQ!0Lf1G0t1G0tO?YQ`O1G0tO!CUQpO1G0tO!C^QMhO1G0tOOQ!0Lb1G5|1G5|O!ByQ!0LrO1G0^OOQO1G0m1G0mO%[QlO1G0mO$@mQ!0LrO1G0mO$@xQ!0LrO1G0mO!CUQpO1G0^ODWQpO1G0^O$AWQ!0LrO1G0mOOQO1G0^1G0^O$AlQ!0MxO1G0mPOOO-E<[-E<[POOO1G.h1G.hOOOO1G/i1G/iO$AvQ!bO,5<iO$BOQ!fO1G4jOOQO1G4p1G4pO%[QlO,5?OO$BYQ`O1G5zO$BbQ`O1G6YO$BjQ!fO1G6ZO9eQ`O,5?UO$BtQ!0MxO1G6WO%[QlO1G6WO$CUQ!0LrO1G6WO$CgQ`O1G6VO$CgQ`O1G6VO9eQ`O1G6VO$CoQ`O,5?XO9eQ`O,5?XOOQO,5?X,5?XO$DTQ`O,5?XO$+YQ`O,5?XOOQO-E<k-E<kOOQS1G0a1G0aOOQS1G0c1G0cO#.lQ`O1G0cOOQ[7+(e7+(eO!&zQMhO7+(eO%[QlO7+(eO$DcQ`O7+(eO$DnQMhO7+(eO$D|Q!0MzO,5=XO$GXQ!0MzO,5=ZO$IdQ!0MzO,5=XO$KuQ!0MzO,5=ZO$NWQ!0MzO,59uO%!]Q!0MzO,5<kO%$hQ!0MzO,5<mO%&sQ!0MzO,5<{OOQ!0Lf7+&a7+&aO%)UQ!0MxO7+&aO%)xQlO'#IfO%*VQ`O,5@cO%*_Q!fO,5@cOOQ!0Lf1G0P1G0PO%*iQ`O7+&jOOQ!0Lf7+&j7+&jO%*nQ?MtO,5:fO%[QlO7+&zO%*xQ?MtO,5:bO%+VQ?MtO,5:jO%+aQ?MtO,5:lO%+kQMhO'#IiO%+uQ`O,5@hOOQ!0Lh1G0d1G0dOOQO1G1r1G1rOOQO1G1s1G1sO%+}Q!jO,5<ZO!)[QlO,5<YOOQO-E<l-E<lOOQ!0Lf7+'Y7+'YOOOW7+'e7+'eOOOW1G1|1G1|O%,YQ`O1G1|OOQ!0Lf1G2O1G2OOOOO,59o,59oO%,_Q!dO,59oOOOO-E<`-E<`OOQ!0Lh1G/X1G/XO%,fQ!0MxO7+'kOOQ!0Lh,5?^,5?^O%-YQMhO1G2fP%-aQ`O'#IrPOQ!0Lh-E<p-E<pO%-}QMjO,5?aOOQ!0Lh-E<s-E<sO%.pQMjO,5?cOOQ!0Lh-E<u-E<uO%.zQ!dO1G2wO%/RQ!dO'#CrO%/iQMhO'#KSO$$wQlO'#JvOOQ!0Lh1G2_1G2_O%/sQ`O'#IqO%0[Q`O,5@vO%0[Q`O,5@vO%0dQ`O,5@vO%0oQ`O,5@vOOQO1G2a1G2aO%0}QMjO1G2`O$+YQ`O'#K[O!,TQMhO1G2`O%1_Q(CWO'#IsO%1lQ`O,5@wO!&zQMhO,5@wO%1tQ!dO,5@wOOQ!0Lh1G2d1G2dO%4UQ!fO'#CiO%4`Q`O,5=POOQ!0Lb,5<},5<}O%4hQpO,5<}OOQ!0Lb,5=O,5=OOCwQ`O,5<}O%4sQpO,5<}OOQ!0Lb,5=R,5=RO$+YQ`O,5=VOOQO,5?`,5?`OOQO-E<r-E<rOOQ!0Lp1G2h1G2hO#$`QpO,5<}O$$wQlO,5=PO%5RQ`O,5=OO%5^QpO,5=OO!,TQMhO'#IuO%6WQMjO1G2sO!,TQMhO'#IwO%6yQMjO1G2uO%7TQMjO1G5qO%7_QMjO1G5qOOQO,5?e,5?eOOQO-E<w-E<wOOQO1G.{1G.{O!,TQMhO1G5qO!,TQMhO1G5qO!:]QpO,59wO%[QlO,59wOOQ!0Lh,5<j,5<jO%7lQ`O1G2ZO!,TQMhO1G2bO%7qQ!0MxO7+'mOOQ!0Lf7+'m7+'mO!$wQlO7+'mO%8eQ`O,5;`OOQ!0Lb,5?g,5?gOOQ!0Lb-E<y-E<yO%8jQ!dO'#K^O#(ZQ`O7+(eO4UQ!fO7+(eO$DfQ`O7+(eO%8tQ!0MvO'#CiO%9XQ!0MvO,5=SO%9lQ`O,5=SO%9tQ`O,5=SOOQ!0Lb1G5o1G5oOOQ[7+$a7+$aO!ByQ!0LrO7+$aO!CUQpO7+$aO!$wQlO7+&aO%9yQ`O'#JQO%:bQ`O,5APOOQO1G3h1G3hO9kQ`O,5APO%:bQ`O,5APO%:jQ`O,5APOOQO,5?m,5?mOOQO-E=P-E=POOQ!0Lf7+'T7+'TO%:oQ`O7+)QO9uQ!0LrO7+)QO9kQ`O7+)QO@zQ`O7+)QO%:tQ`O7+)QOOQ[7+)Q7+)QOOQ[7+(p7+(pO%:yQ!0MvO7+(mO!&zQMhO7+(mO!E^Q`O7+(nOOQ[7+(n7+(nO!&zQMhO7+(nO%;TQ`O'#KbO%;`Q`O,5=lOOQO,5?i,5?iOOQO-E<{-E<{OOQ[7+(s7+(sO%<rQpO'#HZOOQ[1G3`1G3`O!&zQMhO1G3`O%[QlO1G3`O%<yQ`O1G3`O%=UQMhO1G3`O9uQ!0LrO1G3bO$%dQ`O1G3bO9`Q`O1G3bO!CUQpO1G3bO!C^QMhO1G3bO%=dQ`O'#JPO%=xQ`O,5@}O%>QQpO,5@}OOQ!0Lb1G3c1G3cOOQ[7+$V7+$VO@zQ`O7+$VO9uQ!0LrO7+$VO%>]Q`O7+$VO%[QlO1G6lO%[QlO1G6mO%>bQ!0LrO1G6lO%>lQlO1G3kO%>sQ`O1G3kO%>xQlO1G3kOOQ[7+)T7+)TO9uQ!0LrO7+)_O`QlO7+)aOOQ['#Kh'#KhOOQ['#JS'#JSO%?PQlO,5>`OOQ[,5>`,5>`O%[QlO'#HuO%?^Q`O'#HwOOQ[,5>f,5>fO9eQ`O,5>fOOQ[,5>h,5>hOOQ[7+)j7+)jOOQ[7+)p7+)pOOQ[7+)t7+)tOOQ[7+)v7+)vO%?cQpO1G5|O%?}Q?MtO1G0zO%@XQ`O1G0zOOQO1G/s1G/sO%@dQ?MtO1G/sO?YQ`O1G/sO!)[QlO'#DmOOQO,5?P,5?POOQO-E<c-E<cOOQO,5?V,5?VOOQO-E<i-E<iO!CUQpO1G/sOOQO-E<e-E<eOOQ!0Ln1G0]1G0]OOQ!0Lf7+%u7+%uO#(ZQ`O7+%uOOQ!0Lf7+&`7+&`O?YQ`O7+&`O!CUQpO7+&`OOQO7+%x7+%xO$AlQ!0MxO7+&XOOQO7+&X7+&XO%[QlO7+&XO%@nQ!0LrO7+&XO!ByQ!0LrO7+%xO!CUQpO7+%xO%@yQ!0LrO7+&XO%AXQ!0MxO7++rO%[QlO7++rO%AiQ`O7++qO%AiQ`O7++qOOQO1G4s1G4sO9eQ`O1G4sO%AqQ`O1G4sOOQS7+%}7+%}O#(ZQ`O<<LPO4UQ!fO<<LPO%BPQ`O<<LPOOQ[<<LP<<LPO!&zQMhO<<LPO%[QlO<<LPO%BXQ`O<<LPO%BdQ!0MzO,5?aO%DoQ!0MzO,5?cO%FzQ!0MzO1G2`O%I]Q!0MzO1G2sO%KhQ!0MzO1G2uO%MsQ!fO,5?QO%[QlO,5?QOOQO-E<d-E<dO%M}Q`O1G5}OOQ!0Lf<<JU<<JUO%NVQ?MtO1G0uO&!^Q?MtO1G1PO&!eQ?MtO1G1PO&$fQ?MtO1G1PO&$mQ?MtO1G1PO&&nQ?MtO1G1PO&(oQ?MtO1G1PO&(vQ?MtO1G1PO&(}Q?MtO1G1PO&+OQ?MtO1G1PO&+VQ?MtO1G1PO&+^Q!0MxO<<JfO&-UQ?MtO1G1PO&.RQ?MvO1G1PO&/UQ?MvO'#JlO&1[Q?MtO1G1cO&1iQ?MtO1G0UO&1sQMjO,5?TOOQO-E<g-E<gO!)[QlO'#FqOOQO'#KZ'#KZOOQO1G1u1G1uO&1}Q`O1G1tO&2SQ?MtO,5?[OOOW7+'h7+'hOOOO1G/Z1G/ZO&2^Q!dO1G4xOOQ!0Lh7+(Q7+(QP!&zQMhO,5?^O!,TQMhO7+(cO&2eQ`O,5?]O9eQ`O,5?]O$+YQ`O,5?]OOQO-E<o-E<oO&2sQ`O1G6bO&2sQ`O1G6bO&2{Q`O1G6bO&3WQMjO7+'zO&3hQ!dO,5?_O&3rQ`O,5?_O!&zQMhO,5?_OOQO-E<q-E<qO&3wQ!dO1G6cO&4RQ`O1G6cO&4ZQ`O1G2kO!&zQMhO1G2kOOQ!0Lb1G2i1G2iOOQ!0Lb1G2j1G2jO%4hQpO1G2iO!CUQpO1G2iOCwQ`O1G2iOOQ!0Lb1G2q1G2qO&4`QpO1G2iO&4nQ`O1G2kO$+YQ`O1G2jOCwQ`O1G2jO$$wQlO1G2kO&4vQ`O1G2jO&5jQMjO,5?aOOQ!0Lh-E<t-E<tO&6]QMjO,5?cOOQ!0Lh-E<v-E<vO!,TQMhO7++]O&6gQMjO7++]O&6qQMjO7++]OOQ!0Lh1G/c1G/cO&7OQ`O1G/cOOQ!0Lh7+'u7+'uO&7TQMjO7+'|O&7eQ!0MxO<<KXOOQ!0Lf<<KX<<KXO&8XQ`O1G0zO!&zQMhO'#IzO&8^Q`O,5@xO&:`Q!fO<<LPO!&zQMhO1G2nO&:gQ!0LrO1G2nOOQ[<<G{<<G{O!ByQ!0LrO<<G{O&:xQ!0MxO<<I{OOQ!0Lf<<I{<<I{OOQO,5?l,5?lO&;lQ`O,5?lO&;qQ`O,5?lOOQO-E=O-E=OO&<PQ`O1G6kO&<PQ`O1G6kO9kQ`O1G6kO@zQ`O<<LlOOQ[<<Ll<<LlO&<XQ`O<<LlO9uQ!0LrO<<LlO9kQ`O<<LlOOQ[<<LX<<LXO%:yQ!0MvO<<LXOOQ[<<LY<<LYO!E^Q`O<<LYO&<^QpO'#I|O&<iQ`O,5@|O!)[QlO,5@|OOQ[1G3W1G3WOOQO'#JO'#JOO9uQ!0LrO'#JOO&<qQpO,5=uOOQ[,5=u,5=uO&<xQpO'#EgO&=PQpO'#GeO&=UQ`O7+(zO&=ZQ`O7+(zOOQ[7+(z7+(zO!&zQMhO7+(zO%[QlO7+(zO&=cQ`O7+(zOOQ[7+(|7+(|O9uQ!0LrO7+(|O$%dQ`O7+(|O9`Q`O7+(|O!CUQpO7+(|O&=nQ`O,5?kOOQO-E<}-E<}OOQO'#H^'#H^O&=yQ`O1G6iO9uQ!0LrO<<GqOOQ[<<Gq<<GqO@zQ`O<<GqO&>RQ`O7+,WO&>WQ`O7+,XO%[QlO7+,WO%[QlO7+,XOOQ[7+)V7+)VO&>]Q`O7+)VO&>bQlO7+)VO&>iQ`O7+)VOOQ[<<Ly<<LyOOQ[<<L{<<L{OOQ[-E=Q-E=QOOQ[1G3z1G3zO&>nQ`O,5>aOOQ[,5>c,5>cO&>sQ`O1G4QO9eQ`O7+&fO!)[QlO7+&fOOQO7+%_7+%_O&>xQ?MtO1G6ZO?YQ`O7+%_OOQ!0Lf<<Ia<<IaOOQ!0Lf<<Iz<<IzO?YQ`O<<IzOOQO<<Is<<IsO$AlQ!0MxO<<IsO%[QlO<<IsOOQO<<Id<<IdO!ByQ!0LrO<<IdO&?SQ!0LrO<<IsO&?_Q!0MxO<= ^O&?oQ`O<= ]OOQO7+*_7+*_O9eQ`O7+*_OOQ[ANAkANAkO&?wQ!fOANAkO!&zQMhOANAkO#(ZQ`OANAkO4UQ!fOANAkO&@OQ`OANAkO%[QlOANAkO&@WQ!0MzO7+'zO&BiQ!0MzO,5?aO&DtQ!0MzO,5?cO&GPQ!0MzO7+'|O&IbQ!fO1G4lO&IlQ?MtO7+&aO&KpQ?MvO,5=XO&MwQ?MvO,5=ZO&NXQ?MvO,5=XO&NiQ?MvO,5=ZO&NyQ?MvO,59uO'#PQ?MvO,5<kO'%SQ?MvO,5<mO''hQ?MvO,5<{O')^Q?MtO7+'kO')kQ?MtO7+'mO')xQ`O,5<]OOQO7+'`7+'`OOQ!0Lh7+*d7+*dO')}QMjO<<K}OOQO1G4w1G4wO'*UQ`O1G4wO'*aQ`O1G4wO'*oQ`O7++|O'*oQ`O7++|O!&zQMhO1G4yO'*wQ!dO1G4yO'+RQ`O7++}O'+ZQ`O7+(VO'+fQ!dO7+(VOOQ!0Lb7+(T7+(TOOQ!0Lb7+(U7+(UO!CUQpO7+(TOCwQ`O7+(TO'+pQ`O7+(VO!&zQMhO7+(VO$+YQ`O7+(UO'+uQ`O7+(VOCwQ`O7+(UO'+}QMjO<<NwO!,TQMhO<<NwOOQ!0Lh7+$}7+$}O',XQ!dO,5?fOOQO-E<x-E<xO',cQ!0MvO7+(YO!&zQMhO7+(YOOQ[AN=gAN=gO9kQ`O1G5WOOQO1G5W1G5WO',sQ`O1G5WO',xQ`O7+,VO',xQ`O7+,VO9uQ!0LrOANBWO@zQ`OANBWOOQ[ANBWANBWO'-QQ`OANBWOOQ[ANAsANAsOOQ[ANAtANAtO'-VQ`O,5?hOOQO-E<z-E<zO'-bQ?MtO1G6hOOQO,5?j,5?jOOQO-E<|-E<|OOQ[1G3a1G3aO'-lQ`O,5=POOQ[<<Lf<<LfO!&zQMhO<<LfO&=UQ`O<<LfO'-qQ`O<<LfO%[QlO<<LfOOQ[<<Lh<<LhO9uQ!0LrO<<LhO$%dQ`O<<LhO9`Q`O<<LhO'-yQpO1G5VO'.UQ`O7+,TOOQ[AN=]AN=]O9uQ!0LrOAN=]OOQ[<= r<= rOOQ[<= s<= sO'.^Q`O<= rO'.cQ`O<= sOOQ[<<Lq<<LqO'.hQ`O<<LqO'.mQlO<<LqOOQ[1G3{1G3{O?YQ`O7+)lO'.tQ`O<<JQO'/PQ?MtO<<JQOOQO<<Hy<<HyOOQ!0LfAN?fAN?fOOQOAN?_AN?_O$AlQ!0MxOAN?_OOQOAN?OAN?OO%[QlOAN?_OOQO<<My<<MyOOQ[G27VG27VO!&zQMhOG27VO#(ZQ`OG27VO'/ZQ!fOG27VO4UQ!fOG27VO'/bQ`OG27VO'/jQ?MtO<<JfO'/wQ?MvO1G2`O'1mQ?MvO,5?aO'3pQ?MvO,5?cO'5sQ?MvO1G2sO'7vQ?MvO1G2uO'9yQ?MtO<<KXO':WQ?MtO<<I{OOQO1G1w1G1wO!,TQMhOANAiOOQO7+*c7+*cO':eQ`O7+*cO':pQ`O<= hO':xQ!dO7+*eOOQ!0Lb<<Kq<<KqO$+YQ`O<<KqOCwQ`O<<KqO';SQ`O<<KqO!&zQMhO<<KqOOQ!0Lb<<Ko<<KoO!CUQpO<<KoO';_Q!dO<<KqOOQ!0Lb<<Kp<<KpO';iQ`O<<KqO!&zQMhO<<KqO$+YQ`O<<KpO';nQMjOANDcO';xQ!0MvO<<KtOOQO7+*r7+*rO9kQ`O7+*rO'<YQ`O<= qOOQ[G27rG27rO9uQ!0LrOG27rO@zQ`OG27rO!)[QlO1G5SO'<bQ`O7+,SO'<jQ`O1G2kO&=UQ`OANBQOOQ[ANBQANBQO!&zQMhOANBQO'<oQ`OANBQOOQ[ANBSANBSO9uQ!0LrOANBSO$%dQ`OANBSOOQO'#H_'#H_OOQO7+*q7+*qOOQ[G22wG22wOOQ[ANE^ANE^OOQ[ANE_ANE_OOQ[ANB]ANB]O'<wQ`OANB]OOQ[<<MW<<MWO!)[QlOAN?lOOQOG24yG24yO$AlQ!0MxOG24yO#(ZQ`OLD,qOOQ[LD,qLD,qO!&zQMhOLD,qO'<|Q!fOLD,qO'=TQ?MvO7+'zO'>yQ?MvO,5?aO'@|Q?MvO,5?cO'CPQ?MvO7+'|O'DuQMjOG27TOOQO<<M}<<M}OOQ!0LbANA]ANA]O$+YQ`OANA]OCwQ`OANA]O'EVQ!dOANA]OOQ!0LbANAZANAZO'E^Q`OANA]O!&zQMhOANA]O'EiQ!dOANA]OOQ!0LbANA[ANA[OOQO<<N^<<N^OOQ[LD-^LD-^O9uQ!0LrOLD-^O'EsQ?MtO7+*nOOQO'#Gf'#GfOOQ[G27lG27lO&=UQ`OG27lO!&zQMhOG27lOOQ[G27nG27nO9uQ!0LrOG27nOOQ[G27wG27wO'E}Q?MtOG25WOOQOLD*eLD*eOOQ[!$(!]!$(!]O#(ZQ`O!$(!]O!&zQMhO!$(!]O'FXQ!0MzOG27TOOQ!0LbG26wG26wO$+YQ`OG26wO'HjQ`OG26wOCwQ`OG26wO'HuQ!dOG26wO!&zQMhOG26wOOQ[!$(!x!$(!xOOQ[LD-WLD-WO&=UQ`OLD-WOOQ[LD-YLD-YOOQ[!)9Ew!)9EwO#(ZQ`O!)9EwOOQ!0LbLD,cLD,cO$+YQ`OLD,cOCwQ`OLD,cO'H|Q`OLD,cO'IXQ!dOLD,cOOQ[!$(!r!$(!rOOQ[!.K;c!.K;cO'I`Q?MvOG27TOOQ!0Lb!$( }!$( }O$+YQ`O!$( }OCwQ`O!$( }O'KUQ`O!$( }OOQ!0Lb!)9Ei!)9EiO$+YQ`O!)9EiOCwQ`O!)9EiOOQ!0Lb!.K;T!.K;TO$+YQ`O!.K;TOOQ!0Lb!4/0o!4/0oO!)[QlO'#DzO1PQ`O'#EXO'KaQ!fO'#JrO'KhQ!L^O'#DvO'KoQlO'#EOO'KvQ!fO'#CiO'N^Q!fO'#CiO!)[QlO'#EQO'NnQlO,5;ZO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO'#IpO(!qQ`O,5<iO!)[QlO,5;eO(!yQMhO,5;eO($dQMhO,5;eO!)[QlO,5;wO!&zQMhO'#GmO(!yQMhO'#GmO!&zQMhO'#GoO(!yQMhO'#GoO1SQ`O'#DZO1SQ`O'#DZO!&zQMhO'#GPO(!yQMhO'#GPO!&zQMhO'#GRO(!yQMhO'#GRO!&zQMhO'#GaO(!yQMhO'#GaO!)[QlO,5:jO($kQpO'#D_O($uQpO'#JvO!)[QlO,5@oO'NnQlO1G0uO(%PQ?MtO'#CiO!)[QlO1G2PO!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO(%ZQ!dO'#CrO!&zQMhO,5<tO(!yQMhO,5<tO'NnQlO1G2RO!)[QlO7+&zO!&zQMhO1G2`O(!yQMhO1G2`O!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO!&zQMhO1G2bO(!yQMhO1G2bO'NnQlO7+'mO'NnQlO7+&aO!&zQMhOANAiO(!yQMhOANAiO(%nQ`O'#EoO(%sQ`O'#EoO(%{Q`O'#F]O(&QQ`O'#EyO(&VQ`O'#KTO(&bQ`O'#KRO(&mQ`O,5;ZO(&rQMjO,5<eO(&yQ`O'#GYO('OQ`O'#GYO('TQ`O,5<eO(']Q`O,5<gO('eQ`O,5;ZO('mQ?MtO1G1`O('tQ`O,5<tO('yQ`O,5<tO((OQ`O,5<vO((TQ`O,5<vO((YQ`O1G2RO((_Q`O1G0uO((dQMjO<<K}O((kQMjO<<K}O((rQMhO'#F|O9`Q`O'#F{OAuQ`O'#EnO!)[QlO,5;tO!3oQ`O'#GYO!3oQ`O'#GYO!3oQ`O'#G[O!3oQ`O'#G[O!,TQMhO7+(cO!,TQMhO7+(cO%.zQ!dO1G2wO%.zQ!dO1G2wO!&zQMhO,5=]O!&zQMhO,5=]",
        stateData: "()x~O'|OS'}OSTOS(ORQ~OPYOQYOSfOY!VOaqOdzOeyOl!POpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!uwO!xxO!|]O$W|O$niO%h}O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO&W!WO&^!XO&`!YO&b!ZO&d![O&g!]O&m!^O&s!_O&u!`O&w!aO&y!bO&{!cO(TSO(VTO(YUO(aVO(o[O~OWtO~P`OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa!wOs!nO!S!oO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!xO#W!pO#X!pO#[!zO#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O(O!{O~OP]XR]X[]Xa]Xj]Xr]X!Q]X!S]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X'z]X(a]X(r]X(y]X(z]X~O!g%RX~P(qO_!}O(V#PO(W!}O(X#PO~O_#QO(X#PO(Y#PO(Z#QO~Ox#SO!U#TO(b#TO(c#VO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T<ZO(VTO(YUO(aVO(o[O~O![#ZO!]#WO!Y(hP!Y(vP~P+}O!^#cO~P`OPYOQYOSfOd!jOe!iOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(VTO(YUO(aVO(o[O~Op#mO![#iO!|]O#i#lO#j#iO(T<[O!k(sP~P.iO!l#oO(T#nO~O!x#sO!|]O%h#tO~O#k#uO~O!g#vO#k#uO~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!]$_O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa(fX'z(fX'w(fX!k(fX!Y(fX!_(fX%i(fX!g(fX~P1qO#S$dO#`$eO$Q$eOP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX!_(gX%i(gX~Oa(gX'z(gX'w(gX!Y(gX!k(gXv(gX!g(gX~P4UO#`$eO~O$]$hO$_$gO$f$mO~OSfO!_$nO$i$oO$k$qO~Oh%VOj%dOk%dOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T$sO(VTO(YUO(a$uO(y$}O(z%POg(^P~Ol%[O~P7eO!l%eO~O!S%hO!_%iO(T%gO~O!g%mO~Oa%nO'z%nO~O!Q%rO~P%[O(U!lO~P%[O%n%vO~P%[Oh%VO!l%eO(T%gO(U!lO~Oe%}O!l%eO(T%gO~Oj$RO~O!_&PO(T%gO(U!lO(VTO(YUO`)WP~O!Q&SO!l&RO%j&VO&T&WO~P;SO!x#sO~O%s&YO!S)SX!_)SX(T)SX~O(T&ZO~Ol!PO!u&`O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO~Od&eOe&dO!x&bO%h&cO%{&aO~P<bOd&hOeyOl!PO!_&gO!u&`O!xxO!|]O%h}O%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO~Ob&kO#`&nO%j&iO(U!lO~P=gO!l&oO!u&sO~O!l#oO~O!_XO~Oa%nO'x&{O'z%nO~Oa%nO'x'OO'z%nO~Oa%nO'x'QO'z%nO~O'w]X!Y]Xv]X!k]X&[]X!_]X%i]X!g]X~P(qO!b'_O!c'WO!d'WO(U!lO(VTO(YUO~Os'UO!S'TO!['XO(e'SO!^(iP!^(xP~P@nOn'bO!_'`O(T%gO~Oe'gO!l%eO(T%gO~O!Q&SO!l&RO~Os!nO!S!oO!|<VO#T!pO#U!pO#W!pO#X!pO(U!lO(VTO(YUO(e!mO(o!sO~O!b'mO!c'lO!d'lO#V!pO#['nO#]'nO~PBYOa%nOh%VO!g#vO!l%eO'z%nO(r'pO~O!p'tO#`'rO~PChOs!nO!S!oO(VTO(YUO(e!mO(o!sO~O!_XOs(mX!S(mX!b(mX!c(mX!d(mX!|(mX#T(mX#U(mX#V(mX#W(mX#X(mX#[(mX#](mX(U(mX(V(mX(Y(mX(e(mX(o(mX~O!c'lO!d'lO(U!lO~PDWO(P'xO(Q'xO(R'zO~O_!}O(V'|O(W!}O(X'|O~O_#QO(X'|O(Y'|O(Z#QO~Ov(OO~P%[Ox#SO!U#TO(b#TO(c(RO~O![(TO!Y'WX!Y'^X!]'WX!]'^X~P+}O!](VO!Y(hX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!](VO!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~O!Y(hX~PHRO!Y([O~O!Y(uX!](uX!g(uX!k(uX(r(uX~O#`(uX#k#dX!^(uX~PJUO#`(]O!Y(wX!](wX~O!](^O!Y(vX~O!Y(aO~O#`$eO~PJUO!^(bO~P`OR#zO!Q#yO!S#{O!l#xO(aVOP!na[!naj!nar!na!]!na!p!na#R!na#n!na#o!na#p!na#q!na#r!na#s!na#t!na#u!na#v!na#x!na#z!na#{!na(r!na(y!na(z!na~Oa!na'z!na'w!na!Y!na!k!nav!na!_!na%i!na!g!na~PKlO!k(cO~O!g#vO#`(dO(r'pO!](tXa(tX'z(tX~O!k(tX~PNXO!S%hO!_%iO!|]O#i(iO#j(hO(T%gO~O!](jO!k(sX~O!k(lO~O!S%hO!_%iO#j(hO(T%gO~OP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~O!g#vO!k(gX~P! uOR(nO!Q(mO!l#xO#S$dO!|!{a!S!{a~O!x!{a%h!{a!_!{a#i!{a#j!{a(T!{a~P!#vO!x(rO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~O#k(xO~O![(zO!k(kP~P%[O(e(|O(o[O~O!S)OO!l#xO(e(|O(o[O~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]$_Oa$qa'z$qa'w$qa!k$qa!Y$qa!_$qa%i$qa!g$qa~Ol)dO~P!&zOh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Og(pP~P!,TO!Q)iO!g)hO!_$^X$Z$^X$]$^X$_$^X$f$^X~O!g)hO!_({X$Z({X$]({X$_({X$f({X~O!Q)iO~P!.^O!Q)iO!_({X$Z({X$]({X$_({X$f({X~O!_)kO$Z)oO$])jO$_)jO$f)pO~O![)sO~P!)[O$]$hO$_$gO$f)wO~On$zX!Q$zX#S$zX'y$zX(y$zX(z$zX~OgmXg$zXnmX!]mX#`mX~P!0SOx)yO(b)zO(c)|O~On*VO!Q*OO'y*PO(y$}O(z%PO~Og)}O~P!1WOg*WO~Oh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S*YO!_*ZO!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op*`O![*^O(T*XO!k)OP~P!1uO#k*aO~O!l*bO~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T*dO(VTO(YUO(a$uO(y$}O(z%PO~O![*gO!Y)PP~P!3tOr*sOs!nO!S*iO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO(e!mO~O!^*pO~P!5iO#S$dOn(`X!Q(`X'y(`X(y(`X(z(`X!](`X#`(`X~Og(`X$O(`X~P!6kOn*xO#`*wOg(_X!](_X~O!]*yOg(^X~Oj%dOk%dOl%dO(T&ZOg(^P~Os*|O~Og)}O(T&ZO~O!l+SO~O(T(vO~Op+WO!S%hO![#iO!_%iO!|]O#i#lO#j#iO(T%gO!k(sP~O!g#vO#k+XO~O!S%hO![+ZO!](^O!_%iO(T%gO!Y(vP~Os'[O!S+]O![+[O(VTO(YUO(e(|O~O!^(xP~P!9|O!]+^Oa)TX'z)TX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa!ja!]!ja'z!ja'w!ja!Y!ja!k!jav!ja!_!ja%i!ja!g!ja~P!:tOR#zO!Q#yO!S#{O!l#xO(aVOP!ra[!raj!rar!ra!]!ra!p!ra#R!ra#n!ra#o!ra#p!ra#q!ra#r!ra#s!ra#t!ra#u!ra#v!ra#x!ra#z!ra#{!ra(r!ra(y!ra(z!ra~Oa!ra'z!ra'w!ra!Y!ra!k!rav!ra!_!ra%i!ra!g!ra~P!=[OR#zO!Q#yO!S#{O!l#xO(aVOP!ta[!taj!tar!ta!]!ta!p!ta#R!ta#n!ta#o!ta#p!ta#q!ta#r!ta#s!ta#t!ta#u!ta#v!ta#x!ta#z!ta#{!ta(r!ta(y!ta(z!ta~Oa!ta'z!ta'w!ta!Y!ta!k!tav!ta!_!ta%i!ta!g!ta~P!?rOh%VOn+gO!_'`O%i+fO~O!g+iOa(]X!_(]X'z(]X!](]X~Oa%nO!_XO'z%nO~Oh%VO!l%eO~Oh%VO!l%eO(T%gO~O!g#vO#k(xO~Ob+tO%j+uO(T+qO(VTO(YUO!^)XP~O!]+vO`)WX~O[+zO~O`+{O~O!_&PO(T%gO(U!lO`)WP~O%j,OO~P;SOh%VO#`,SO~Oh%VOn,VO!_$|O~O!_,XO~O!Q,ZO!_XO~O%n%vO~O!x,`O~Oe,eO~Ob,fO(T#nO(VTO(YUO!^)VP~Oe%}O~O%j!QO(T&ZO~P=gO[,kO`,jO~OPYOQYOSfOdzOeyOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!iuO!lZO!oYO!pYO!qYO!svO!xxO!|]O$niO%h}O(VTO(YUO(aVO(o[O~O!_!eO!u!gO$W!kO(T!dO~P!FyO`,jOa%nO'z%nO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa,pOl!OO!uwO%l!OO%m!OO%n!OO~P!IcO!l&oO~O&^,vO~O!_,xO~O&o,zO&q,{OP&laQ&laS&laY&laa&lad&lae&lal&lap&lar&las&lat&laz&la|&la!O&la!S&la!W&la!X&la!_&la!i&la!l&la!o&la!p&la!q&la!s&la!u&la!x&la!|&la$W&la$n&la%h&la%j&la%l&la%m&la%n&la%q&la%s&la%v&la%w&la%y&la&W&la&^&la&`&la&b&la&d&la&g&la&m&la&s&la&u&la&w&la&y&la&{&la'w&la(T&la(V&la(Y&la(a&la(o&la!^&la&e&lab&la&j&la~O(T-QO~Oh!eX!]!RX!^!RX!g!RX!g!eX!l!eX#`!RX~O!]!eX!^!eX~P#!iO!g-VO#`-UOh(jX!]#hX!^#hX!g(jX!l(jX~O!](jX!^(jX~P##[Oh%VO!g-XO!l%eO!]!aX!^!aX~Os!nO!S!oO(VTO(YUO(e!mO~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(VTO(YUO(aVO(o[O~O(T=QO~P#$qO!]-]O!^(iX~O!^-_O~O!g-VO#`-UO!]#hX!^#hX~O!]-`O!^(xX~O!^-bO~O!c-cO!d-cO(U!lO~P#$`O!^-fO~P'_On-iO!_'`O~O!Y-nO~Os!{a!b!{a!c!{a!d!{a#T!{a#U!{a#V!{a#W!{a#X!{a#[!{a#]!{a(U!{a(V!{a(Y!{a(e!{a(o!{a~P!#vO!p-sO#`-qO~PChO!c-uO!d-uO(U!lO~PDWOa%nO#`-qO'z%nO~Oa%nO!g#vO#`-qO'z%nO~Oa%nO!g#vO!p-sO#`-qO'z%nO(r'pO~O(P'xO(Q'xO(R-zO~Ov-{O~O!Y'Wa!]'Wa~P!:tO![.PO!Y'WX!]'WX~P%[O!](VO!Y(ha~O!Y(ha~PHRO!](^O!Y(va~O!S%hO![.TO!_%iO(T%gO!Y'^X!]'^X~O#`.VO!](ta!k(taa(ta'z(ta~O!g#vO~P#,wO!](jO!k(sa~O!S%hO!_%iO#j.ZO(T%gO~Op.`O!S%hO![.]O!_%iO!|]O#i._O#j.]O(T%gO!]'aX!k'aX~OR.dO!l#xO~Oh%VOn.gO!_'`O%i.fO~Oa#ci!]#ci'z#ci'w#ci!Y#ci!k#civ#ci!_#ci%i#ci!g#ci~P!:tOn>]O!Q*OO'y*PO(y$}O(z%PO~O#k#_aa#_a#`#_a'z#_a!]#_a!k#_a!_#_a!Y#_a~P#/sO#k(`XP(`XR(`X[(`Xa(`Xj(`Xr(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X'z(`X(a(`X(r(`X!k(`X!Y(`X'w(`Xv(`X!_(`X%i(`X!g(`X~P!6kO!].tO!k(kX~P!:tO!k.wO~O!Y.yO~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mia#mij#mir#mi!]#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#n#mi~P#3cO#n$OO~P#3cOP$[OR#zOr$aO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO[#mia#mij#mi!]#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#r#mi~P#6QO#r$QO~P#6QOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO(aVOa#mi!]#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#v#mi~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO(aVO(z#}Oa#mi!]#mi#z#mi#{#mi'z#mi(r#mi(y#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#x$UO~P#;VO#x#mi~P#;VO#v$SO~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO(aVO(y#|O(z#}Oa#mi!]#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#z#mi~P#={O#z$WO~P#={OP]XR]X[]Xj]Xr]X!Q]X!S]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X!]]X!^]X~O$O]X~P#@jOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO#z<gO#{<hO(aVO(r$YO(y#|O(z#}O~O$O.{O~P#BwO#S$dO#`<nO$Q<nO$O(gX!^(gX~P! uOa'da!]'da'z'da'w'da!k'da!Y'dav'da!_'da%i'da!g'da~P!:tO[#mia#mij#mir#mi!]#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO(y#mi(z#mi~P#EyOn>]O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P#EyO!]/POg(pX~P!1WOg/RO~Oa$Pi!]$Pi'z$Pi'w$Pi!Y$Pi!k$Piv$Pi!_$Pi%i$Pi!g$Pi~P!:tO$]/SO$_/SO~O$]/TO$_/TO~O!g)hO#`/UO!_$cX$Z$cX$]$cX$_$cX$f$cX~O![/VO~O!_)kO$Z/XO$])jO$_)jO$f/YO~O!]<iO!^(fX~P#BwO!^/ZO~O!g)hO$f({X~O$f/]O~Ov/^O~P!&zOx)yO(b)zO(c/aO~O!S/dO~O(y$}On%aa!Q%aa'y%aa(z%aa!]%aa#`%aa~Og%aa$O%aa~P#L{O(z%POn%ca!Q%ca'y%ca(y%ca!]%ca#`%ca~Og%ca$O%ca~P#MnO!]fX!gfX!kfX!k$zX(rfX~P!0SOp%WO![/mO!](^O(T/lO!Y(vP!Y)PP~P!1uOr*sO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO~Os<}O!S/nO![+[O!^*pO(e<|O!^(xP~P$ [O!k/oO~P#/sO!]/pO!g#vO(r'pO!k)OX~O!k/uO~OnoX!QoX'yoX(yoX(zoX~O!g#vO!koX~P$#OOp/wO!S%hO![*^O!_%iO(T%gO!k)OP~O#k/xO~O!Y$zX!]$zX!g%RX~P!0SO!]/yO!Y)PX~P#/sO!g/{O~O!Y/}O~OpkO(T0OO~P.iOh%VOr0TO!g#vO!l%eO(r'pO~O!g+iO~Oa%nO!]0XO'z%nO~O!^0ZO~P!5iO!c0[O!d0[O(U!lO~P#$`Os!nO!S0]O(VTO(YUO(e!mO~O#[0_O~Og%aa!]%aa#`%aa$O%aa~P!1WOg%ca!]%ca#`%ca$O%ca~P!1WOj%dOk%dOl%dO(T&ZOg'mX!]'mX~O!]*yOg(^a~Og0hO~On0jO#`0iOg(_a!](_a~OR0kO!Q0kO!S0lO#S$dOn}a'y}a(y}a(z}a!]}a#`}a~Og}a$O}a~P$(cO!Q*OO'y*POn$sa(y$sa(z$sa!]$sa#`$sa~Og$sa$O$sa~P$)_O!Q*OO'y*POn$ua(y$ua(z$ua!]$ua#`$ua~Og$ua$O$ua~P$*QO#k0oO~Og%Ta!]%Ta#`%Ta$O%Ta~P!1WO!g#vO~O#k0rO~O!]+^Oa)Ta'z)Ta~OR#zO!Q#yO!S#{O!l#xO(aVOP!ri[!rij!rir!ri!]!ri!p!ri#R!ri#n!ri#o!ri#p!ri#q!ri#r!ri#s!ri#t!ri#u!ri#v!ri#x!ri#z!ri#{!ri(r!ri(y!ri(z!ri~Oa!ri'z!ri'w!ri!Y!ri!k!riv!ri!_!ri%i!ri!g!ri~P$+oOh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op0{O%]0|O(T0zO~P$.VO!g+iOa(]a!_(]a'z(]a!](]a~O#k1SO~O[]X!]fX!^fX~O!]1TO!^)XX~O!^1VO~O[1WO~Ob1YO(T+qO(VTO(YUO~O!_&PO(T%gO`'uX!]'uX~O!]+vO`)Wa~O!k1]O~P!:tO[1`O~O`1aO~O#`1fO~On1iO!_$|O~O(e(|O!^)UP~Oh%VOn1rO!_1oO%i1qO~O[1|O!]1zO!^)VX~O!^1}O~O`2POa%nO'z%nO~O(T#nO(VTO(YUO~O#S$dO#`$eO$Q$eOP(gXR(gX[(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~Oj2SO&[2TOa(gX~P$3pOj2SO#`$eO&[2TO~Oa2VO~P%[Oa2XO~O&e2[OP&ciQ&ciS&ciY&cia&cid&cie&cil&cip&cir&cis&cit&ciz&ci|&ci!O&ci!S&ci!W&ci!X&ci!_&ci!i&ci!l&ci!o&ci!p&ci!q&ci!s&ci!u&ci!x&ci!|&ci$W&ci$n&ci%h&ci%j&ci%l&ci%m&ci%n&ci%q&ci%s&ci%v&ci%w&ci%y&ci&W&ci&^&ci&`&ci&b&ci&d&ci&g&ci&m&ci&s&ci&u&ci&w&ci&y&ci&{&ci'w&ci(T&ci(V&ci(Y&ci(a&ci(o&ci!^&cib&ci&j&ci~Ob2bO!^2`O&j2aO~P`O!_XO!l2dO~O&q,{OP&liQ&liS&liY&lia&lid&lie&lil&lip&lir&lis&lit&liz&li|&li!O&li!S&li!W&li!X&li!_&li!i&li!l&li!o&li!p&li!q&li!s&li!u&li!x&li!|&li$W&li$n&li%h&li%j&li%l&li%m&li%n&li%q&li%s&li%v&li%w&li%y&li&W&li&^&li&`&li&b&li&d&li&g&li&m&li&s&li&u&li&w&li&y&li&{&li'w&li(T&li(V&li(Y&li(a&li(o&li!^&li&e&lib&li&j&li~O!Y2jO~O!]!aa!^!aa~P#BwOs!nO!S!oO![2pO(e!mO!]'XX!^'XX~P@nO!]-]O!^(ia~O!]'_X!^'_X~P!9|O!]-`O!^(xa~O!^2wO~P'_Oa%nO#`3QO'z%nO~Oa%nO!g#vO#`3QO'z%nO~Oa%nO!g#vO!p3UO#`3QO'z%nO(r'pO~Oa%nO'z%nO~P!:tO!]$_Ov$qa~O!Y'Wi!]'Wi~P!:tO!](VO!Y(hi~O!](^O!Y(vi~O!Y(wi!](wi~P!:tO!](ti!k(tia(ti'z(ti~P!:tO#`3WO!](ti!k(tia(ti'z(ti~O!](jO!k(si~O!S%hO!_%iO!|]O#i3]O#j3[O(T%gO~O!S%hO!_%iO#j3[O(T%gO~On3dO!_'`O%i3cO~Oh%VOn3dO!_'`O%i3cO~O#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aav%aa!_%aa%i%aa!g%aa~P#L{O#k%caP%caR%ca[%caa%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%cav%ca!_%ca%i%ca!g%ca~P#MnO#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!]%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aa#`%aav%aa!_%aa%i%aa!g%aa~P#/sO#k%caP%caR%ca[%caa%caj%car%ca!S%ca!]%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%ca#`%cav%ca!_%ca%i%ca!g%ca~P#/sO#k}aP}a[}aa}aj}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a'z}a(a}a(r}a!k}a!Y}a'w}av}a!_}a%i}a!g}a~P$(cO#k$saP$saR$sa[$saa$saj$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa'z$sa(a$sa(r$sa!k$sa!Y$sa'w$sav$sa!_$sa%i$sa!g$sa~P$)_O#k$uaP$uaR$ua[$uaa$uaj$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua'z$ua(a$ua(r$ua!k$ua!Y$ua'w$uav$ua!_$ua%i$ua!g$ua~P$*QO#k%TaP%TaR%Ta[%Taa%Taj%Tar%Ta!S%Ta!]%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta'z%Ta(a%Ta(r%Ta!k%Ta!Y%Ta'w%Ta#`%Tav%Ta!_%Ta%i%Ta!g%Ta~P#/sOa#cq!]#cq'z#cq'w#cq!Y#cq!k#cqv#cq!_#cq%i#cq!g#cq~P!:tO![3lO!]'YX!k'YX~P%[O!].tO!k(ka~O!].tO!k(ka~P!:tO!Y3oO~O$O!na!^!na~PKlO$O!ja!]!ja!^!ja~P#BwO$O!ra!^!ra~P!=[O$O!ta!^!ta~P!?rOg']X!]']X~P!,TO!]/POg(pa~OSfO!_4TO$d4UO~O!^4YO~Ov4ZO~P#/sOa$mq!]$mq'z$mq'w$mq!Y$mq!k$mqv$mq!_$mq%i$mq!g$mq~P!:tO!Y4]O~P!&zO!S4^O~O!Q*OO'y*PO(z%POn'ia(y'ia!]'ia#`'ia~Og'ia$O'ia~P%-fO!Q*OO'y*POn'ka(y'ka(z'ka!]'ka#`'ka~Og'ka$O'ka~P%.XO(r$YO~P#/sO!YfX!Y$zX!]fX!]$zX!g%RX#`fX~P!0SOp%WO(T=WO~P!1uOp4bO!S%hO![4aO!_%iO(T%gO!]'eX!k'eX~O!]/pO!k)Oa~O!]/pO!g#vO!k)Oa~O!]/pO!g#vO(r'pO!k)Oa~Og$|i!]$|i#`$|i$O$|i~P!1WO![4jO!Y'gX!]'gX~P!3tO!]/yO!Y)Pa~O!]/yO!Y)Pa~P#/sOP]XR]X[]Xj]Xr]X!Q]X!S]X!Y]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~Oj%YX!g%YX~P%2OOj4oO!g#vO~Oh%VO!g#vO!l%eO~Oh%VOr4tO!l%eO(r'pO~Or4yO!g#vO(r'pO~Os!nO!S4zO(VTO(YUO(e!mO~O(y$}On%ai!Q%ai'y%ai(z%ai!]%ai#`%ai~Og%ai$O%ai~P%5oO(z%POn%ci!Q%ci'y%ci(y%ci!]%ci#`%ci~Og%ci$O%ci~P%6bOg(_i!](_i~P!1WO#`5QOg(_i!](_i~P!1WO!k5VO~Oa$oq!]$oq'z$oq'w$oq!Y$oq!k$oqv$oq!_$oq%i$oq!g$oq~P!:tO!Y5ZO~O!]5[O!_)QX~P#/sOa$zX!_$zX%^]X'z$zX!]$zX~P!0SO%^5_OaoX!_oX'zoX!]oX~P$#OOp5`O(T#nO~O%^5_O~Ob5fO%j5gO(T+qO(VTO(YUO!]'tX!^'tX~O!]1TO!^)Xa~O[5kO~O`5lO~O[5pO~Oa%nO'z%nO~P#/sO!]5uO#`5wO!^)UX~O!^5xO~Or6OOs!nO!S*iO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!pO#W!pO#X!pO#[5}O#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O!^5|O~P%;eOn6TO!_1oO%i6SO~Oh%VOn6TO!_1oO%i6SO~Ob6[O(T#nO(VTO(YUO!]'sX!^'sX~O!]1zO!^)Va~O(VTO(YUO(e6^O~O`6bO~Oj6eO&[6fO~PNXO!k6gO~P%[Oa6iO~Oa6iO~P%[Ob2bO!^6nO&j2aO~P`O!g6pO~O!g6rOh(ji!](ji!^(ji!g(ji!l(jir(ji(r(ji~O!]#hi!^#hi~P#BwO#`6sO!]#hi!^#hi~O!]!ai!^!ai~P#BwOa%nO#`6|O'z%nO~Oa%nO!g#vO#`6|O'z%nO~O!](tq!k(tqa(tq'z(tq~P!:tO!](jO!k(sq~O!S%hO!_%iO#j7TO(T%gO~O!_'`O%i7WO~On7[O!_'`O%i7WO~O#k'iaP'iaR'ia['iaa'iaj'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia'z'ia(a'ia(r'ia!k'ia!Y'ia'w'iav'ia!_'ia%i'ia!g'ia~P%-fO#k'kaP'kaR'ka['kaa'kaj'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka'z'ka(a'ka(r'ka!k'ka!Y'ka'w'kav'ka!_'ka%i'ka!g'ka~P%.XO#k$|iP$|iR$|i[$|ia$|ij$|ir$|i!S$|i!]$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i'z$|i(a$|i(r$|i!k$|i!Y$|i'w$|i#`$|iv$|i!_$|i%i$|i!g$|i~P#/sO#k%aiP%aiR%ai[%aia%aij%air%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai'z%ai(a%ai(r%ai!k%ai!Y%ai'w%aiv%ai!_%ai%i%ai!g%ai~P%5oO#k%ciP%ciR%ci[%cia%cij%cir%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci'z%ci(a%ci(r%ci!k%ci!Y%ci'w%civ%ci!_%ci%i%ci!g%ci~P%6bO!]'Ya!k'Ya~P!:tO!].tO!k(ki~O$O#ci!]#ci!^#ci~P#BwOP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mij#mir#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#n#mi~P%NdO#n<_O~P%NdOP$[OR#zOr<kO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO[#mij#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#r#mi~P&!lO#r<aO~P&!lOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO(aVO#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#v#mi~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO(aVO(z#}O#z#mi#{#mi$O#mi(r#mi(y#mi!]#mi!^#mi~O#x<eO~P&&uO#x#mi~P&&uO#v<cO~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO(aVO(y#|O(z#}O#{#mi$O#mi(r#mi!]#mi!^#mi~O#z#mi~P&)UO#z<gO~P&)UOa#|y!]#|y'z#|y'w#|y!Y#|y!k#|yv#|y!_#|y%i#|y!g#|y~P!:tO[#mij#mir#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi!]#mi!^#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO(y#mi(z#mi~P&,QOn>^O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P&,QO#S$dOP(`XR(`X[(`Xj(`Xn(`Xr(`X!Q(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X$O(`X'y(`X(a(`X(r(`X(y(`X(z(`X!](`X!^(`X~O$O$Pi!]$Pi!^$Pi~P#BwO$O!ri!^!ri~P$+oOg']a!]']a~P!1WO!^7nO~O!]'da!^'da~P#BwO!Y7oO~P#/sO!g#vO(r'pO!]'ea!k'ea~O!]/pO!k)Oi~O!]/pO!g#vO!k)Oi~Og$|q!]$|q#`$|q$O$|q~P!1WO!Y'ga!]'ga~P#/sO!g7vO~O!]/yO!Y)Pi~P#/sO!]/yO!Y)Pi~O!Y7yO~Oh%VOr8OO!l%eO(r'pO~Oj8QO!g#vO~Or8TO!g#vO(r'pO~O!Q*OO'y*PO(z%POn'ja(y'ja!]'ja#`'ja~Og'ja$O'ja~P&5RO!Q*OO'y*POn'la(y'la(z'la!]'la#`'la~Og'la$O'la~P&5tOg(_q!](_q~P!1WO#`8VOg(_q!](_q~P!1WO!Y8WO~Og%Oq!]%Oq#`%Oq$O%Oq~P!1WOa$oy!]$oy'z$oy'w$oy!Y$oy!k$oyv$oy!_$oy%i$oy!g$oy~P!:tO!g6rO~O!]5[O!_)Qa~O!_'`OP$TaR$Ta[$Taj$Tar$Ta!Q$Ta!S$Ta!]$Ta!l$Ta!p$Ta#R$Ta#n$Ta#o$Ta#p$Ta#q$Ta#r$Ta#s$Ta#t$Ta#u$Ta#v$Ta#x$Ta#z$Ta#{$Ta(a$Ta(r$Ta(y$Ta(z$Ta~O%i7WO~P&8fO%^8[Oa%[i!_%[i'z%[i!]%[i~Oa#cy!]#cy'z#cy'w#cy!Y#cy!k#cyv#cy!_#cy%i#cy!g#cy~P!:tO[8^O~Ob8`O(T+qO(VTO(YUO~O!]1TO!^)Xi~O`8dO~O(e(|O!]'pX!^'pX~O!]5uO!^)Ua~O!^8nO~P%;eO(o!sO~P$&YO#[8oO~O!_1oO~O!_1oO%i8qO~On8tO!_1oO%i8qO~O[8yO!]'sa!^'sa~O!]1zO!^)Vi~O!k8}O~O!k9OO~O!k9RO~O!k9RO~P%[Oa9TO~O!g9UO~O!k9VO~O!](wi!^(wi~P#BwOa%nO#`9_O'z%nO~O!](ty!k(tya(ty'z(ty~P!:tO!](jO!k(sy~O%i9bO~P&8fO!_'`O%i9bO~O#k$|qP$|qR$|q[$|qa$|qj$|qr$|q!S$|q!]$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q'z$|q(a$|q(r$|q!k$|q!Y$|q'w$|q#`$|qv$|q!_$|q%i$|q!g$|q~P#/sO#k'jaP'jaR'ja['jaa'jaj'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja'z'ja(a'ja(r'ja!k'ja!Y'ja'w'jav'ja!_'ja%i'ja!g'ja~P&5RO#k'laP'laR'la['laa'laj'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la'z'la(a'la(r'la!k'la!Y'la'w'lav'la!_'la%i'la!g'la~P&5tO#k%OqP%OqR%Oq[%Oqa%Oqj%Oqr%Oq!S%Oq!]%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq'z%Oq(a%Oq(r%Oq!k%Oq!Y%Oq'w%Oq#`%Oqv%Oq!_%Oq%i%Oq!g%Oq~P#/sO!]'Yi!k'Yi~P!:tO$O#cq!]#cq!^#cq~P#BwO(y$}OP%aaR%aa[%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa$O%aa(a%aa(r%aa!]%aa!^%aa~On%aa!Q%aa'y%aa(z%aa~P&IyO(z%POP%caR%ca[%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca$O%ca(a%ca(r%ca!]%ca!^%ca~On%ca!Q%ca'y%ca(y%ca~P&LQOn>^O!Q*OO'y*PO(z%PO~P&IyOn>^O!Q*OO'y*PO(y$}O~P&LQOR0kO!Q0kO!S0lO#S$dOP}a[}aj}an}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a$O}a'y}a(a}a(r}a(y}a(z}a!]}a!^}a~O!Q*OO'y*POP$saR$sa[$saj$san$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa$O$sa(a$sa(r$sa(y$sa(z$sa!]$sa!^$sa~O!Q*OO'y*POP$uaR$ua[$uaj$uan$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua$O$ua(a$ua(r$ua(y$ua(z$ua!]$ua!^$ua~On>^O!Q*OO'y*PO(y$}O(z%PO~OP%TaR%Ta[%Taj%Tar%Ta!S%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta$O%Ta(a%Ta(r%Ta!]%Ta!^%Ta~P''VO$O$mq!]$mq!^$mq~P#BwO$O$oq!]$oq!^$oq~P#BwO!^9oO~O$O9pO~P!1WO!g#vO!]'ei!k'ei~O!g#vO(r'pO!]'ei!k'ei~O!]/pO!k)Oq~O!Y'gi!]'gi~P#/sO!]/yO!Y)Pq~Or9wO!g#vO(r'pO~O[9yO!Y9xO~P#/sO!Y9xO~Oj:PO!g#vO~Og(_y!](_y~P!1WO!]'na!_'na~P#/sOa%[q!_%[q'z%[q!]%[q~P#/sO[:UO~O!]1TO!^)Xq~O`:YO~O#`:ZO!]'pa!^'pa~O!]5uO!^)Ui~P#BwO!S:]O~O!_1oO%i:`O~O(VTO(YUO(e:eO~O!]1zO!^)Vq~O!k:hO~O!k:iO~O!k:jO~O!k:jO~P%[O#`:mO!]#hy!^#hy~O!]#hy!^#hy~P#BwO%i:rO~P&8fO!_'`O%i:rO~O$O#|y!]#|y!^#|y~P#BwOP$|iR$|i[$|ij$|ir$|i!S$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i$O$|i(a$|i(r$|i!]$|i!^$|i~P''VO!Q*OO'y*PO(z%POP'iaR'ia['iaj'ian'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia$O'ia(a'ia(r'ia(y'ia!]'ia!^'ia~O!Q*OO'y*POP'kaR'ka['kaj'kan'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka$O'ka(a'ka(r'ka(y'ka(z'ka!]'ka!^'ka~O(y$}OP%aiR%ai[%aij%ain%air%ai!Q%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai$O%ai'y%ai(a%ai(r%ai(z%ai!]%ai!^%ai~O(z%POP%ciR%ci[%cij%cin%cir%ci!Q%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci$O%ci'y%ci(a%ci(r%ci(y%ci!]%ci!^%ci~O$O$oy!]$oy!^$oy~P#BwO$O#cy!]#cy!^#cy~P#BwO!g#vO!]'eq!k'eq~O!]/pO!k)Oy~O!Y'gq!]'gq~P#/sOr:|O!g#vO(r'pO~O[;QO!Y;PO~P#/sO!Y;PO~Og(_!R!](_!R~P!1WOa%[y!_%[y'z%[y!]%[y~P#/sO!]1TO!^)Xy~O!]5uO!^)Uq~O(T;XO~O!_1oO%i;[O~O!k;_O~O%i;dO~P&8fOP$|qR$|q[$|qj$|qr$|q!S$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q$O$|q(a$|q(r$|q!]$|q!^$|q~P''VO!Q*OO'y*PO(z%POP'jaR'ja['jaj'jan'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja$O'ja(a'ja(r'ja(y'ja!]'ja!^'ja~O!Q*OO'y*POP'laR'la['laj'lan'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la$O'la(a'la(r'la(y'la(z'la!]'la!^'la~OP%OqR%Oq[%Oqj%Oqr%Oq!S%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq$O%Oq(a%Oq(r%Oq!]%Oq!^%Oq~P''VOg%e!Z!]%e!Z#`%e!Z$O%e!Z~P!1WO!Y;hO~P#/sOr;iO!g#vO(r'pO~O[;kO!Y;hO~P#/sO!]'pq!^'pq~P#BwO!]#h!Z!^#h!Z~P#BwO#k%e!ZP%e!ZR%e!Z[%e!Za%e!Zj%e!Zr%e!Z!S%e!Z!]%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z'z%e!Z(a%e!Z(r%e!Z!k%e!Z!Y%e!Z'w%e!Z#`%e!Zv%e!Z!_%e!Z%i%e!Z!g%e!Z~P#/sOr;tO!g#vO(r'pO~O!Y;uO~P#/sOr;|O!g#vO(r'pO~O!Y;}O~P#/sOP%e!ZR%e!Z[%e!Zj%e!Zr%e!Z!S%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z$O%e!Z(a%e!Z(r%e!Z!]%e!Z!^%e!Z~P''VOr<QO!g#vO(r'pO~Ov(fX~P1qO!Q%rO~P!)[O(U!lO~P!)[O!YfX!]fX#`fX~P%2OOP]XR]X[]Xj]Xr]X!Q]X!S]X!]]X!]fX!l]X!p]X#R]X#S]X#`]X#`fX#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~O!gfX!k]X!kfX(rfX~P'LTOP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_XO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]<iO!^$qa~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<tO!S${O!_$|O!i>WO!l$xO#j<zO$W%`O$t<vO$v<xO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Ol)dO~P(!yOr!eX(r!eX~P#!iOr(jX(r(jX~P##[O!^]X!^fX~P'LTO!YfX!Y$zX!]fX!]$zX#`fX~P!0SO#k<^O~O!g#vO#k<^O~O#`<nO~Oj<bO~O#`=OO!](wX!^(wX~O#`<nO!](uX!^(uX~O#k=PO~Og=RO~P!1WO#k=XO~O#k=YO~Og=RO(T&ZO~O!g#vO#k=ZO~O!g#vO#k=PO~O$O=[O~P#BwO#k=]O~O#k=^O~O#k=cO~O#k=dO~O#k=eO~O#k=fO~O$O=gO~P!1WO$O=hO~P!1WOl=sO~P7eOk#S#T#U#W#X#[#i#j#u$n$t$v$y%]%^%h%i%j%q%s%v%w%y%{~(OT#o!X'|(U#ps#n#qr!Q'}$]'}(T$_(e~",
        goto: "$9Y)]PPPPPP)^PP)aP)rP+W/]PPPP6mPP7TPP=QPPP@tPA^PA^PPPA^PCfPA^PA^PA^PCjPCoPD^PIWPPPI[PPPPI[L_PPPLeMVPI[PI[PP! eI[PPPI[PI[P!#lI[P!'S!(X!(bP!)U!)Y!)U!,gPPPPPPP!-W!(XPP!-h!/YP!2iI[I[!2n!5z!:h!:h!>gPPP!>oI[PPPPPPPPP!BOP!C]PPI[!DnPI[PI[I[I[I[I[PI[!FQP!I[P!LbP!Lf!Lp!Lt!LtP!IXP!Lx!LxP#!OP#!SI[PI[#!Y#%_CjA^PA^PA^A^P#&lA^A^#)OA^#+vA^#.SA^A^#.r#1W#1W#1]#1f#1W#1qPP#1WPA^#2ZA^#6YA^A^6mPPP#:_PPP#:x#:xP#:xP#;`#:xPP#;fP#;]P#;]#;y#;]#<e#<k#<n)aP#<q)aP#<z#<z#<zP)aP)aP)aP)aPP)aP#=Q#=TP#=T)aP#=XP#=[P)aP)aP)aP)aP)aP)a)aPP#=b#=h#=s#=y#>P#>V#>]#>k#>q#>{#?R#?]#?c#?s#?y#@k#@}#AT#AZ#Ai#BO#Cs#DR#DY#Et#FS#Gt#HS#HY#H`#Hf#Hp#Hv#H|#IW#Ij#IpPPPPPPPPPPP#IvPPPPPPP#Jk#Mx$ b$ i$ qPPP$']P$'f$*_$0x$0{$1O$1}$2Q$2X$2aP$2g$2jP$3W$3[$4S$5b$5g$5}PP$6S$6Y$6^$6a$6e$6i$7e$7|$8e$8i$8l$8o$8y$8|$9Q$9UR!|RoqOXst!Z#d%m&r&t&u&w,s,x2[2_Y!vQ'`-e1o5{Q%tvQ%|yQ&T|Q&j!VS'W!e-]Q'f!iS'l!r!yU*k$|*Z*oQ+o%}S+|&V&WQ,d&dQ-c'_Q-m'gQ-u'mQ0[*qQ1b,OQ1y,eR<{<Y%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_S#q]<V!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU+P%]<s<tQ+t&PQ,f&gQ,m&oQ0x+gQ0}+iQ1Y+uQ2R,kQ3`.gQ5`0|Q5f1TQ6[1zQ7Y3dQ8`5gR9e7['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S!S!nQ!r!v!y!z$|'W'_'`'l'm'n*k*o*q*r-]-c-e-u0[0_1o5{5}%[$ti#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q&X|Q'U!eS'[%i-`Q+t&PQ,P&WQ,f&gQ0n+SQ1Y+uQ1_+{Q2Q,jQ2R,kQ5f1TQ5o1aQ6[1zQ6_1|Q6`2PQ8`5gQ8c5lQ8|6bQ:X8dQ:f8yQ;V:YR<}*ZrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R,h&k&z^OPXYstuvwz!Z!`!g!j!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'b'r(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>R>S[#]WZ#W#Z'X(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ%wxQ%{yW&Q|&V&W,OQ&_!TQ'c!hQ'e!iQ(q#sS+n%|%}Q+r&PQ,_&bQ,c&dS-l'f'gQ.i(rQ1R+oQ1X+uQ1Z+vQ1^+zQ1t,`S1x,d,eQ2|-mQ5e1TQ5i1WQ5n1`Q6Z1yQ8_5gQ8b5kQ8f5pQ:T8^R;T:U!U$zi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y!^%yy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{Q+h%wQ,T&[Q,W&]Q,b&dQ.h(qQ1s,_U1w,c,d,eQ3e.iQ6U1tS6Y1x1yQ8x6Z#f>T#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o>U<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hW%Ti%V*y>PS&[!Q&iQ&]!RQ&^!SU*}%[%d=sR,R&Y%]%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^T)z$u){V+P%]<s<tW'[!e%i*Z-`S(}#y#zQ+c%rQ+y&SS.b(m(nQ1j,XQ5T0kR8i5u'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S$i$^c#Y#e%q%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.|.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vT#TV#U'RkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ'Y!eR2q-]!W!nQ!e!r!v!y!z$|'W'_'`'l'm'n*Z*k*o*q*r-]-c-e-u0[0_1o5{5}R1l,ZnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&y!^Q'v!xS(s#u<^Q+l%zQ,]&_Q,^&aQ-j'dQ-w'oS.r(x=PS0q+X=ZQ1P+mQ1n,[Q2c,zQ2e,{Q2m-WQ2z-kQ2}-oS5Y0r=eQ5a1QS5d1S=fQ6t2oQ6x2{Q6}3SQ8]5bQ9Y6vQ9Z6yQ9^7OR:l9V$d$]c#Y#e%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vS(o#p'iQ)P#zS+b%q.|S.c(n(pR3^.d'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS#q]<VQ&t!XQ&u!YQ&w![Q&x!]R2Z,vQ'a!hQ+e%wQ-h'cS.e(q+hQ2x-gW3b.h.i0w0yQ6w2yW7U3_3a3e5^U9a7V7X7ZU:q9c9d9fS;b:p:sQ;p;cR;x;qU!wQ'`-eT5y1o5{!Q_OXZ`st!V!Z#d#h%e%m&i&k&r&t&u&w(j,s,x.[2[2_]!pQ!r'`-e1o5{T#q]<V%^{OPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S(}#y#zS.b(m(n!s=l$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU$fd)_,mS(p#p'iU*v%R(w4OU0m+O.n7gQ5^0xQ7V3`Q9d7YR:s9em!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}Q't!uS(f#g2US-s'k'wQ/s*]Q0R*jQ3U-vQ4f/tQ4r0TQ4s0UQ4x0^Q7r4`S7}4t4vS8R4y4{Q9r7sQ9v7yQ9{8OQ:Q8TS:{9w9xS;g:|;PS;s;h;iS;{;t;uS<P;|;}R<S<QQ#wbQ's!uS(e#g2US(g#m+WQ+Y%fQ+j%xQ+p&OU-r'k't'wQ.W(fU/r*]*`/wQ0S*jQ0V*lQ1O+kQ1u,aS3R-s-vQ3Z.`S4e/s/tQ4n0PS4q0R0^Q4u0WQ6W1vQ7P3US7q4`4bQ7u4fU7|4r4x4{Q8P4wQ8v6XS9q7r7sQ9u7yQ9}8RQ:O8SQ:c8wQ:y9rS:z9v9xQ;S:QQ;^:dS;f:{;PS;r;g;hS;z;s;uS<O;{;}Q<R<PQ<T<SQ=o=jQ={=tR=|=uV!wQ'`-e%^aOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S#wz!j!r=i$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=o>R%^bOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Q%fj!^%xy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{S&Oz!jQ+k%yQ,a&dW1v,b,c,d,eU6X1w1x1yS8w6Y6ZQ:d8x!r=j$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ=t>QR=u>R%QeOPXYstuvw!Z!`!g!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Y#bWZ#W#Z(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ,n&o!p=k$Z$n)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=n'XU']!e%i*ZR2s-`%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ,m&oQ0x+gQ3`.gQ7Y3dR9e7[!b$Tc#Y%q(S(Y(t(y)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!P<d)^)q-Z.|2k2n3p3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!f$Vc#Y%q(S(Y(t(y)W)X)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!T<f)^)q-Z.|2k2n3p3v3w3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!^$Zc#Y%q(S(Y(t(y)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<WQ4_/kz>S)^)q-Z.|2k2n3p4P4X6u7b7k7l8k9X9g9m9n;W;`=vQ>X>ZR>Y>['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS$oh$pR4U/U'XgOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$kf$qQ$ifS)j$l)nR)v$qT$jf$qT)l$l)n'XhOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$oh$pQ$rhR)u$p%^jOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_!s>Q$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S#glOPXZst!Z!`!o#S#d#o#{$n%m&k&n&o&r&t&u&w&{'T'b)O)s*i+]+g,p,s,x-i.g/V/n0]0l1r2S2T2V2X2[2_2a3d4T4z6T6e6f6i7[8t9T!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^Q+T%aQ/c*Oo4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!U$yi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>YQ*c$zU*l$|*Z*oQ+U%bQ0W*m#f=q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n=r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hQ=w>TQ=x>UQ=y>VR=z>W!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hnoOXst!Z#d%m&r&t&u&w,s,x2[2_S*f${*YQ-R'OQ-S'QR4i/y%[%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q,U&]Q1h,WQ5s1gR8h5tV*n$|*Z*oU*n$|*Z*oT5z1o5{S0P*i/nQ4w0]T8S4z:]Q+j%xQ0V*lQ1O+kQ1u,aQ6W1vQ8v6XQ:c8wR;^:d!U%Oi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Yx*R$v)e*S*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>OS0`*t0a#f<o#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<p<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!d=S(u)c*[*e.j.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[`=T3}7c7f7j9h:t:w;yS=_.l3iT=`7e9k!U%Qi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y|*T$v)e*U*t+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>OS0b*u0c#f<q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!h=U(u)c*[*e.k.l.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[d=V3}7d7e7j9h9i:t:u:w;yS=a.m3jT=b7f9lrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q&f!UR,p&ornOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R&f!UQ,Y&^R1d,RsnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q1p,_S6R1s1tU8p6P6Q6US:_8r8sS;Y:^:aQ;m;ZR;w;nQ&m!VR,i&iR6_1|R:f8yW&Q|&V&W,OR1Z+vQ&r!WR,s&sR,y&xT2],x2_R,}&yQ,|&yR2f,}Q'y!{R-y'ySsOtQ#dXT%ps#dQ#OTR'{#OQ#RUR'}#RQ){$uR/`){Q#UVR(Q#UQ#XWU(W#X(X.QQ(X#YR.Q(YQ-^'YR2r-^Q.u(yS3m.u3nR3n.vQ-e'`R2v-eY!rQ'`-e1o5{R'j!rQ/Q)eR4S/QU#_W%h*YU(_#_(`.RQ(`#`R.R(ZQ-a']R2t-at`OXst!V!Z#d%m&i&k&r&t&u&w,s,x2[2_S#hZ%eU#r`#h.[R.[(jQ(k#jQ.X(gW.a(k.X3X7RQ3X.YR7R3YQ)n$lR/W)nQ$phR)t$pQ$`cU)a$`-|<jQ-|<WR<j)qQ/q*]W4c/q4d7t9sU4d/r/s/tS7t4e4fR9s7u$e*Q$v(u)c)e*[*e*t*u+Q+R+V.l.m.o.p.q/_/g/i/k/v/|0d0e0v1e3f3g3h3}4R4[4g4h4l4|5O5R5S5W5r7]7^7_7`7e7f7h7i7j7p7w7z8U8X8Z9h9i9j9t9|:R:S:t:u:v:w:x:};R;e;j;v;y=p=}>O>Z>[Q/z*eU4k/z4m7xQ4m/|R7x4lS*o$|*ZR0Y*ox*S$v)e*t*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>O!d.j(u)c*[*e.l.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/h*S.j7ca7c3}7e7f7j9h:t:w;yQ0a*tQ3i.lU4}0a3i9kR9k7e|*U$v)e*t*u+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>O!h.k(u)c*[*e.l.m.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/j*U.k7de7d3}7e7f7j9h9i:t:u:w;yQ0c*uQ3j.mU5P0c3j9lR9l7fQ*z%UR0g*zQ5]0vR8Y5]Q+_%kR0u+_Q5v1jS8j5v:[R:[8kQ,[&_R1m,[Q5{1oR8m5{Q1{,fS6]1{8zR8z6_Q1U+rW5h1U5j8a:VQ5j1XQ8a5iR:V8bQ+w&QR1[+wQ2_,xR6m2_YrOXst#dQ&v!ZQ+a%mQ,r&rQ,t&tQ,u&uQ,w&wQ2Y,sS2],x2_R6l2[Q%opQ&z!_Q&}!aQ'P!bQ'R!cQ'q!uQ+`%lQ+l%zQ,Q&XQ,h&mQ-P&|W-p'k's't'wQ-w'oQ0X*nQ1P+mQ1c,PS2O,i,lQ2g-OQ2h-RQ2i-SQ2}-oW3P-r-s-v-xQ5a1QQ5m1_Q5q1eQ6V1uQ6a2QQ6k2ZU6z3O3R3UQ6}3SQ8]5bQ8e5oQ8g5rQ8l5zQ8u6WQ8{6`S9[6{7PQ9^7OQ:W8cQ:b8vQ:g8|Q:n9]Q;U:XQ;]:cQ;a:oQ;l;VR;o;^Q%zyQ'd!iQ'o!uU+m%{%|%}Q-W'VU-k'e'f'gS-o'k'uQ0Q*jS1Q+n+oQ2o-YS2{-l-mQ3S-tS4p0R0UQ5b1RQ6v2uQ6y2|Q7O3TU7{4r4s4vQ9z7}R;O9{S$wi>PR*{%VU%Ui%V>PR0f*yQ$viS(u#v+iS)c$b$cQ)e$dQ*[$xS*e${*YQ*t%OQ*u%QQ+Q%^Q+R%_Q+V%cQ.l<oQ.m<qQ.o<uQ.p<wQ.q<yQ/_)yQ/g*RQ/i*TQ/k*VQ/v*aS/|*g/mQ0d*wQ0e*xl0v+f,V.f1i1q3c6S7W8q9b:`:r;[;dQ1e,SQ3f=SQ3g=UQ3h=XS3}<l<mQ4R/PS4[/d4^Q4g/xQ4h/yQ4l/{Q4|0`Q5O0bQ5R0iQ5S0jQ5W0oQ5r1fQ7]=]Q7^=_Q7_=aQ7`=cQ7e<pQ7f<rQ7h<vQ7i<xQ7j<zQ7p4_Q7w4jQ7z4oQ8U5QQ8X5[Q8Z5_Q9h=YQ9i=TQ9j=VQ9t7vQ9|8QQ:R8VQ:S8[Q:t=^Q:u=`Q:v=bQ:w=dQ:x9pQ:}9yQ;R:PQ;e=gQ;j;QQ;v;kQ;y=hQ=p>PQ=}>XQ>O>YQ>Z>]R>[>^Q+O%]Q.n<sR7g<tnpOXst!Z#d%m&r&t&u&w,s,x2[2_Q!fPS#fZ#oQ&|!`W'h!o*i0]4zQ(P#SQ)Q#{Q)r$nS,l&k&nQ,q&oQ-O&{S-T'T/nQ-g'bQ.x)OQ/[)sQ0s+]Q0y+gQ2W,pQ2y-iQ3a.gQ4W/VQ5U0lQ6Q1rQ6c2SQ6d2TQ6h2VQ6j2XQ6o2aQ7Z3dQ7m4TQ8s6TQ9P6eQ9Q6fQ9S6iQ9f7[Q:a8tR:k9T#[cOPXZst!Z!`!o#d#o#{%m&k&n&o&r&t&u&w&{'T'b)O*i+]+g,p,s,x-i.g/n0]0l1r2S2T2V2X2[2_2a3d4z6T6e6f6i7[8t9TQ#YWQ#eYQ%quQ%svS%uw!gS(S#W(VQ(Y#ZQ(t#uQ(y#xQ)R$OQ)S$PQ)T$QQ)U$RQ)V$SQ)W$TQ)X$UQ)Y$VQ)Z$WQ)[$XQ)^$ZQ)`$_Q)b$aQ)g$eW)q$n)s/V4TQ+d%tQ+x&RS-Z'X2pQ-x'rS-}(T.PQ.S(]Q.U(dQ.s(xQ.v(zQ.z<UQ.|<XQ.}<YQ/O<]Q/b)}Q0p+XQ2k-UQ2n-XQ3O-qQ3V.VQ3k.tQ3p<^Q3q<_Q3r<`Q3s<aQ3t<bQ3u<cQ3v<dQ3w<eQ3x<fQ3y<gQ3z<hQ3{.{Q3|<kQ4P<nQ4Q<{Q4X<iQ5X0rQ5c1SQ6u=OQ6{3QQ7Q3WQ7a3lQ7b=PQ7k=RQ7l=ZQ8k5wQ9X6sQ9]6|Q9g=[Q9m=eQ9n=fQ:o9_Q;W:ZQ;`:mQ<W#SR=v>SR#[WR'Z!el!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}S'V!e-]U*j$|*Z*oS-Y'W'_S0U*k*qQ0^*rQ2u-cQ4v0[R4{0_R({#xQ!fQT-d'`-e]!qQ!r'`-e1o5{Q#p]R'i<VR)f$dY!uQ'`-e1o5{Q'k!rS'u!v!yS'w!z5}S-t'l'mQ-v'nR3T-uT#kZ%eS#jZ%eS%km,oU(g#h#i#lS.Y(h(iQ.^(jQ0t+^Q3Y.ZU3Z.[.]._S7S3[3]R9`7Td#^W#W#Z%h(T(^*Y+Z.T/mr#gZm#h#i#l%e(h(i(j+^.Z.[.]._3[3]7TS*]$x*bQ/t*^Q2U,oQ2l-VQ4`/pQ6q2dQ7s4aQ9W6rT=m'X+[V#aW%h*YU#`W%h*YS(U#W(^U(Z#Z+Z/mS-['X+[T.O(T.TV'^!e%i*ZQ$lfR)x$qT)m$l)nR4V/UT*_$x*bT*h${*YQ0w+fQ1g,VQ3_.fQ5t1iQ6P1qQ7X3cQ8r6SQ9c7WQ:^8qQ:p9bQ;Z:`Q;c:rQ;n;[R;q;dnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&l!VR,h&itmOXst!U!V!Z#d%m&i&r&t&u&w,s,x2[2_R,o&oT%lm,oR1k,XR,g&gQ&U|S+}&V&WR1^,OR+s&PT&p!W&sT&q!W&sT2^,x2_",
        nodeNames: "\u26a0 ArithOp ArithOp ?. JSXStartTag LineComment BlockComment Script Hashbang ExportDeclaration export Star as VariableName String Escape from ; default FunctionDeclaration async function VariableDefinition > < TypeParamList in out const TypeDefinition extends ThisType this LiteralType ArithOp Number BooleanLiteral TemplateType InterpolationEnd Interpolation InterpolationStart NullType null VoidType void TypeofType typeof MemberExpression . PropertyName [ TemplateString Escape Interpolation super RegExp ] ArrayExpression Spread , } { ObjectExpression Property async get set PropertyDefinition Block : NewTarget new NewExpression ) ( ArgList UnaryExpression delete LogicOp BitOp YieldExpression yield AwaitExpression await ParenthesizedExpression ClassExpression class ClassBody MethodDeclaration Decorator @ MemberExpression PrivatePropertyName CallExpression TypeArgList CompareOp < declare Privacy static abstract override PrivatePropertyDefinition PropertyDeclaration readonly accessor Optional TypeAnnotation Equals StaticBlock FunctionExpression ArrowFunction ParamList ParamList ArrayPattern ObjectPattern PatternProperty Privacy readonly Arrow MemberExpression BinaryExpression ArithOp ArithOp ArithOp ArithOp BitOp CompareOp instanceof satisfies CompareOp BitOp BitOp BitOp LogicOp LogicOp ConditionalExpression LogicOp LogicOp AssignmentExpression UpdateOp PostfixExpression CallExpression InstantiationExpression TaggedTemplateExpression DynamicImport import ImportMeta JSXElement JSXSelfCloseEndTag JSXSelfClosingTag JSXIdentifier JSXBuiltin JSXIdentifier JSXNamespacedName JSXMemberExpression JSXSpreadAttribute JSXAttribute JSXAttributeValue JSXEscape JSXEndTag JSXOpenTag JSXFragmentTag JSXText JSXEscape JSXStartCloseTag JSXCloseTag PrefixCast < ArrowFunction TypeParamList SequenceExpression InstantiationExpression KeyofType keyof UniqueType unique ImportType InferredType infer TypeName ParenthesizedType FunctionSignature ParamList NewSignature IndexedType TupleType Label ArrayType ReadonlyType ObjectType MethodType PropertyType IndexSignature PropertyDefinition CallSignature TypePredicate asserts is NewSignature new UnionType LogicOp IntersectionType LogicOp ConditionalType ParameterizedType ClassDeclaration abstract implements type VariableDeclaration let var using TypeAliasDeclaration InterfaceDeclaration interface EnumDeclaration enum EnumBody NamespaceDeclaration namespace module AmbientDeclaration declare GlobalDeclaration global ClassDeclaration ClassBody AmbientFunctionDeclaration ExportGroup VariableName VariableName ImportDeclaration defer ImportGroup ForStatement for ForSpec ForInSpec ForOfSpec of WhileStatement while WithStatement with DoStatement do IfStatement if else SwitchStatement switch SwitchBody CaseLabel case DefaultLabel TryStatement try CatchClause catch FinallyClause finally ReturnStatement return ThrowStatement throw BreakStatement break ContinueStatement continue DebuggerStatement debugger LabeledStatement ExpressionStatement SingleExpression SingleClassItem",
        maxTerm: 380,
        context: Mk,
        nodeProps: [
          ["isolate", -8, 5, 6, 14, 37, 39, 51, 53, 55, ""],
          ["group", -26, 9, 17, 19, 68, 207, 211, 215, 216, 218, 221, 224, 234, 237, 243, 245, 247, 249, 252, 258, 264, 266, 268, 270, 272, 274, 275, "Statement", -34, 13, 14, 32, 35, 36, 42, 51, 54, 55, 57, 62, 70, 72, 76, 80, 82, 84, 85, 110, 111, 120, 121, 136, 139, 141, 142, 143, 144, 145, 147, 148, 167, 169, 171, "Expression", -23, 31, 33, 37, 41, 43, 45, 173, 175, 177, 178, 180, 181, 182, 184, 185, 186, 188, 189, 190, 201, 203, 205, 206, "Type", -3, 88, 103, 109, "ClassItem"],
          ["openedBy", 23, "<", 38, "InterpolationStart", 56, "[", 60, "{", 73, "(", 160, "JSXStartCloseTag"],
          ["closedBy", -2, 24, 168, ">", 40, "InterpolationEnd", 50, "]", 61, "}", 74, ")", 165, "JSXEndTag"]
        ],
        propSources: [sk],
        skippedNodes: [0, 5, 6, 278],
        repeatNodeCount: 37,
        tokenData: "$Fq07[R!bOX%ZXY+gYZ-yZ[+g[]%Z]^.c^p%Zpq+gqr/mrs3cst:_tuEruvJSvwLkwx! Yxy!'iyz!(sz{!)}{|!,q|}!.O}!O!,q!O!P!/Y!P!Q!9j!Q!R#:O!R![#<_![!]#I_!]!^#Jk!^!_#Ku!_!`$![!`!a$$v!a!b$*T!b!c$,r!c!}Er!}#O$-|#O#P$/W#P#Q$4o#Q#R$5y#R#SEr#S#T$7W#T#o$8b#o#p$<r#p#q$=h#q#r$>x#r#s$@U#s$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$I|Er$I|$I}$Dk$I}$JO$Dk$JO$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr(n%d_$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z&j&hT$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c&j&zP;=`<%l&c'|'U]$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!b(SU(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!b(iP;=`<%l'}'|(oP;=`<%l&}'[(y]$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(rp)wU(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)rp*^P;=`<%l)r'[*dP;=`<%l(r#S*nX(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g#S+^P;=`<%l*g(n+dP;=`<%l%Z07[+rq$i&j(Wp(Z!b'|0/lOX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p$f%Z$f$g+g$g#BY%Z#BY#BZ+g#BZ$IS%Z$IS$I_+g$I_$JT%Z$JT$JU+g$JU$KV%Z$KV$KW+g$KW&FU%Z&FU&FV+g&FV;'S%Z;'S;=`+a<%l?HT%Z?HT?HU+g?HUO%Z07[.ST(X#S$i&j'}0/lO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c07[.n_$i&j(Wp(Z!b'}0/lOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)3p/x`$i&j!p),Q(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW1V`#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`2X!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW2d_#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At3l_(V':f$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k(^4r_$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k&z5vX$i&jOr5qrs6cs!^5q!^!_6y!_#o5q#o#p6y#p;'S5q;'S;=`7h<%lO5q&z6jT$d`$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c`6|TOr6yrs7]s;'S6y;'S;=`7b<%lO6y`7bO$d``7eP;=`<%l6y&z7kP;=`<%l5q(^7w]$d`$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!r8uZ(Z!bOY8pYZ6yZr8prs9hsw8pwx6yx#O8p#O#P6y#P;'S8p;'S;=`:R<%lO8p!r9oU$d`(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!r:UP;=`<%l8p(^:[P;=`<%l4k%9[:hh$i&j(Wp(Z!bOY%ZYZ&cZq%Zqr<Srs&}st%ZtuCruw%Zwx(rx!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr(r<__WS$i&j(Wp(Z!bOY<SYZ&cZr<Srs=^sw<Swx@nx!^<S!^!_Bm!_#O<S#O#P>`#P#o<S#o#pBm#p;'S<S;'S;=`Cl<%lO<S(Q=g]WS$i&j(Z!bOY=^YZ&cZw=^wx>`x!^=^!^!_?q!_#O=^#O#P>`#P#o=^#o#p?q#p;'S=^;'S;=`@h<%lO=^&n>gXWS$i&jOY>`YZ&cZ!^>`!^!_?S!_#o>`#o#p?S#p;'S>`;'S;=`?k<%lO>`S?XSWSOY?SZ;'S?S;'S;=`?e<%lO?SS?hP;=`<%l?S&n?nP;=`<%l>`!f?xWWS(Z!bOY?qZw?qwx?Sx#O?q#O#P?S#P;'S?q;'S;=`@b<%lO?q!f@eP;=`<%l?q(Q@kP;=`<%l=^'`@w]WS$i&j(WpOY@nYZ&cZr@nrs>`s!^@n!^!_Ap!_#O@n#O#P>`#P#o@n#o#pAp#p;'S@n;'S;=`Bg<%lO@ntAwWWS(WpOYApZrAprs?Ss#OAp#O#P?S#P;'SAp;'S;=`Ba<%lOAptBdP;=`<%lAp'`BjP;=`<%l@n#WBvYWS(Wp(Z!bOYBmZrBmrs?qswBmwxApx#OBm#O#P?S#P;'SBm;'S;=`Cf<%lOBm#WCiP;=`<%lBm(rCoP;=`<%l<S%9[C}i$i&j(o%1l(Wp(Z!bOY%ZYZ&cZr%Zrs&}st%ZtuCruw%Zwx(rx!Q%Z!Q![Cr![!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr%9[EoP;=`<%lCr07[FRk$i&j(Wp(Z!b$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr+dHRk$i&j(Wp(Z!b$]#tOY%ZYZ&cZr%Zrs&}st%ZtuGvuw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Gv![!^%Z!^!_*g!_!c%Z!c!}Gv!}#O%Z#O#P&c#P#R%Z#R#SGv#S#T%Z#T#oGv#o#p*g#p$g%Z$g;'SGv;'S;=`Iv<%lOGv+dIyP;=`<%lGv07[JPP;=`<%lEr(KWJ_`$i&j(Wp(Z!b#p(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWKl_$i&j$Q(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,#xLva(z+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sv%ZvwM{wx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWNW`$i&j#z(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At! c_(Y';W$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b'l!!i_$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b&z!#mX$i&jOw!#hwx6cx!^!#h!^!_!$Y!_#o!#h#o#p!$Y#p;'S!#h;'S;=`!$r<%lO!#h`!$]TOw!$Ywx7]x;'S!$Y;'S;=`!$l<%lO!$Y`!$oP;=`<%l!$Y&z!$uP;=`<%l!#h'l!%R]$d`$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r!Q!&PZ(WpOY!%zYZ!$YZr!%zrs!$Ysw!%zwx!&rx#O!%z#O#P!$Y#P;'S!%z;'S;=`!']<%lO!%z!Q!&yU$d`(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)r!Q!'`P;=`<%l!%z'l!'fP;=`<%l!!b/5|!'t_!l/.^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#&U!)O_!k!Lf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z-!n!*[b$i&j(Wp(Z!b(U%&f#q(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rxz%Zz{!+d{!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW!+o`$i&j(Wp(Z!b#n(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;x!,|`$i&j(Wp(Z!br+4YOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,$U!.Z_!]+Jf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!/ec$i&j(Wp(Z!b!Q.2^OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!0p!P!Q%Z!Q![!3Y![!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!0ya$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!2O!P!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!2Z_![!L^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!3eg$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!3Y![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S!3Y#S#X%Z#X#Y!4|#Y#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!5Vg$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx{%Z{|!6n|}%Z}!O!6n!O!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!6wc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!8_c$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!9uf$i&j(Wp(Z!b#o(ChOY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcxz!;Zz{#-}{!P!;Z!P!Q#/d!Q!^!;Z!^!_#(i!_!`#7S!`!a#8i!a!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z?O!;fb$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z>^!<w`$i&j(Z!b!X7`OY!<nYZ&cZw!<nwx!=yx!P!<n!P!Q!Eq!Q!^!<n!^!_!Gr!_!}!<n!}#O!KS#O#P!Dy#P#o!<n#o#p!Gr#p;'S!<n;'S;=`!L]<%lO!<n<z!>Q^$i&j!X7`OY!=yYZ&cZ!P!=y!P!Q!>|!Q!^!=y!^!_!@c!_!}!=y!}#O!CW#O#P!Dy#P#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!?Td$i&j!X7`O!^&c!_#W&c#W#X!>|#X#Z&c#Z#[!>|#[#]&c#]#^!>|#^#a&c#a#b!>|#b#g&c#g#h!>|#h#i&c#i#j!>|#j#k!>|#k#m&c#m#n!>|#n#o&c#p;'S&c;'S;=`&w<%lO&c7`!@hX!X7`OY!@cZ!P!@c!P!Q!AT!Q!}!@c!}#O!Ar#O#P!Bq#P;'S!@c;'S;=`!CQ<%lO!@c7`!AYW!X7`#W#X!AT#Z#[!AT#]#^!AT#a#b!AT#g#h!AT#i#j!AT#j#k!AT#m#n!AT7`!AuVOY!ArZ#O!Ar#O#P!B[#P#Q!@c#Q;'S!Ar;'S;=`!Bk<%lO!Ar7`!B_SOY!ArZ;'S!Ar;'S;=`!Bk<%lO!Ar7`!BnP;=`<%l!Ar7`!BtSOY!@cZ;'S!@c;'S;=`!CQ<%lO!@c7`!CTP;=`<%l!@c<z!C][$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#O!CW#O#P!DR#P#Q!=y#Q#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DWX$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DvP;=`<%l!CW<z!EOX$i&jOY!=yYZ&cZ!^!=y!^!_!@c!_#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!EnP;=`<%l!=y>^!Ezl$i&j(Z!b!X7`OY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#W&}#W#X!Eq#X#Z&}#Z#[!Eq#[#]&}#]#^!Eq#^#a&}#a#b!Eq#b#g&}#g#h!Eq#h#i&}#i#j!Eq#j#k!Eq#k#m&}#m#n!Eq#n#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}8r!GyZ(Z!b!X7`OY!GrZw!Grwx!@cx!P!Gr!P!Q!Hl!Q!}!Gr!}#O!JU#O#P!Bq#P;'S!Gr;'S;=`!J|<%lO!Gr8r!Hse(Z!b!X7`OY'}Zw'}x#O'}#P#W'}#W#X!Hl#X#Z'}#Z#[!Hl#[#]'}#]#^!Hl#^#a'}#a#b!Hl#b#g'}#g#h!Hl#h#i'}#i#j!Hl#j#k!Hl#k#m'}#m#n!Hl#n;'S'};'S;=`(f<%lO'}8r!JZX(Z!bOY!JUZw!JUwx!Arx#O!JU#O#P!B[#P#Q!Gr#Q;'S!JU;'S;=`!Jv<%lO!JU8r!JyP;=`<%l!JU8r!KPP;=`<%l!Gr>^!KZ^$i&j(Z!bOY!KSYZ&cZw!KSwx!CWx!^!KS!^!_!JU!_#O!KS#O#P!DR#P#Q!<n#Q#o!KS#o#p!JU#p;'S!KS;'S;=`!LV<%lO!KS>^!LYP;=`<%l!KS>^!L`P;=`<%l!<n=l!Ll`$i&j(Wp!X7`OY!LcYZ&cZr!Lcrs!=ys!P!Lc!P!Q!Mn!Q!^!Lc!^!_# o!_!}!Lc!}#O#%P#O#P!Dy#P#o!Lc#o#p# o#p;'S!Lc;'S;=`#&Y<%lO!Lc=l!Mwl$i&j(Wp!X7`OY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#W(r#W#X!Mn#X#Z(r#Z#[!Mn#[#](r#]#^!Mn#^#a(r#a#b!Mn#b#g(r#g#h!Mn#h#i(r#i#j!Mn#j#k!Mn#k#m(r#m#n!Mn#n#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r8Q# vZ(Wp!X7`OY# oZr# ors!@cs!P# o!P!Q#!i!Q!}# o!}#O#$R#O#P!Bq#P;'S# o;'S;=`#$y<%lO# o8Q#!pe(Wp!X7`OY)rZr)rs#O)r#P#W)r#W#X#!i#X#Z)r#Z#[#!i#[#])r#]#^#!i#^#a)r#a#b#!i#b#g)r#g#h#!i#h#i)r#i#j#!i#j#k#!i#k#m)r#m#n#!i#n;'S)r;'S;=`*Z<%lO)r8Q#$WX(WpOY#$RZr#$Rrs!Ars#O#$R#O#P!B[#P#Q# o#Q;'S#$R;'S;=`#$s<%lO#$R8Q#$vP;=`<%l#$R8Q#$|P;=`<%l# o=l#%W^$i&j(WpOY#%PYZ&cZr#%Prs!CWs!^#%P!^!_#$R!_#O#%P#O#P!DR#P#Q!Lc#Q#o#%P#o#p#$R#p;'S#%P;'S;=`#&S<%lO#%P=l#&VP;=`<%l#%P=l#&]P;=`<%l!Lc?O#&kn$i&j(Wp(Z!b!X7`OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#W%Z#W#X#&`#X#Z%Z#Z#[#&`#[#]%Z#]#^#&`#^#a%Z#a#b#&`#b#g%Z#g#h#&`#h#i%Z#i#j#&`#j#k#&`#k#m%Z#m#n#&`#n#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z9d#(r](Wp(Z!b!X7`OY#(iZr#(irs!Grsw#(iwx# ox!P#(i!P!Q#)k!Q!}#(i!}#O#+`#O#P!Bq#P;'S#(i;'S;=`#,`<%lO#(i9d#)th(Wp(Z!b!X7`OY*gZr*grs'}sw*gwx)rx#O*g#P#W*g#W#X#)k#X#Z*g#Z#[#)k#[#]*g#]#^#)k#^#a*g#a#b#)k#b#g*g#g#h#)k#h#i*g#i#j#)k#j#k#)k#k#m*g#m#n#)k#n;'S*g;'S;=`+Z<%lO*g9d#+gZ(Wp(Z!bOY#+`Zr#+`rs!JUsw#+`wx#$Rx#O#+`#O#P!B[#P#Q#(i#Q;'S#+`;'S;=`#,Y<%lO#+`9d#,]P;=`<%l#+`9d#,cP;=`<%l#(i?O#,o`$i&j(Wp(Z!bOY#,fYZ&cZr#,frs!KSsw#,fwx#%Px!^#,f!^!_#+`!_#O#,f#O#P!DR#P#Q!;Z#Q#o#,f#o#p#+`#p;'S#,f;'S;=`#-q<%lO#,f?O#-tP;=`<%l#,f?O#-zP;=`<%l!;Z07[#.[b$i&j(Wp(Z!b(O0/l!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z07[#/o_$i&j(Wp(Z!bT0/lOY#/dYZ&cZr#/drs#0nsw#/dwx#4Ox!^#/d!^!_#5}!_#O#/d#O#P#1p#P#o#/d#o#p#5}#p;'S#/d;'S;=`#6|<%lO#/d06j#0w]$i&j(Z!bT0/lOY#0nYZ&cZw#0nwx#1px!^#0n!^!_#3R!_#O#0n#O#P#1p#P#o#0n#o#p#3R#p;'S#0n;'S;=`#3x<%lO#0n05W#1wX$i&jT0/lOY#1pYZ&cZ!^#1p!^!_#2d!_#o#1p#o#p#2d#p;'S#1p;'S;=`#2{<%lO#1p0/l#2iST0/lOY#2dZ;'S#2d;'S;=`#2u<%lO#2d0/l#2xP;=`<%l#2d05W#3OP;=`<%l#1p01O#3YW(Z!bT0/lOY#3RZw#3Rwx#2dx#O#3R#O#P#2d#P;'S#3R;'S;=`#3r<%lO#3R01O#3uP;=`<%l#3R06j#3{P;=`<%l#0n05x#4X]$i&j(WpT0/lOY#4OYZ&cZr#4Ors#1ps!^#4O!^!_#5Q!_#O#4O#O#P#1p#P#o#4O#o#p#5Q#p;'S#4O;'S;=`#5w<%lO#4O00^#5XW(WpT0/lOY#5QZr#5Qrs#2ds#O#5Q#O#P#2d#P;'S#5Q;'S;=`#5q<%lO#5Q00^#5tP;=`<%l#5Q05x#5zP;=`<%l#4O01p#6WY(Wp(Z!bT0/lOY#5}Zr#5}rs#3Rsw#5}wx#5Qx#O#5}#O#P#2d#P;'S#5};'S;=`#6v<%lO#5}01p#6yP;=`<%l#5}07[#7PP;=`<%l#/d)3h#7ab$i&j$Q(Ch(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;ZAt#8vb$Z#t$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z'Ad#:Zp$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#U%Z#U#V#?i#V#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#d#Bq#d#l%Z#l#m#Es#m#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#<jk$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#>j_$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#?rd$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#A]f$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Bzc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Dbe$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#E|g$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Gpi$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x#Il_!g$b$i&j$O)Lv(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)[#Jv_al$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f#LS^h#)`#R-<U(Wp(Z!b$n7`OY*gZr*grs'}sw*gwx)rx!P*g!P!Q#MO!Q!^*g!^!_#Mt!_!`$ f!`#O*g#P;'S*g;'S;=`+Z<%lO*g(n#MXX$k&j(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El#M}Z#r(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx!_*g!_!`#Np!`#O*g#P;'S*g;'S;=`+Z<%lO*g(El#NyX$Q(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El$ oX#s(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g*)x$!ga#`*!Y$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`!a$#l!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(K[$#w_#k(Cl$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x$%Vag!*r#s(Ch$f#|$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`$&[!`!a$'f!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$&g_#s(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$'qa#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`!a$(v!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$)R`#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(Kd$*`a(r(Ct$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!a%Z!a!b$+e!b#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$+p`$i&j#{(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z%#`$,}_!|$Ip$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f$.X_!S0,v$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(n$/]Z$i&jO!^$0O!^!_$0f!_#i$0O#i#j$0k#j#l$0O#l#m$2^#m#o$0O#o#p$0f#p;'S$0O;'S;=`$4i<%lO$0O(n$0VT_#S$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c#S$0kO_#S(n$0p[$i&jO!Q&c!Q![$1f![!^&c!_!c&c!c!i$1f!i#T&c#T#Z$1f#Z#o&c#o#p$3|#p;'S&c;'S;=`&w<%lO&c(n$1kZ$i&jO!Q&c!Q![$2^![!^&c!_!c&c!c!i$2^!i#T&c#T#Z$2^#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$2cZ$i&jO!Q&c!Q![$3U![!^&c!_!c&c!c!i$3U!i#T&c#T#Z$3U#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$3ZZ$i&jO!Q&c!Q![$0O![!^&c!_!c&c!c!i$0O!i#T&c#T#Z$0O#Z#o&c#p;'S&c;'S;=`&w<%lO&c#S$4PR!Q![$4Y!c!i$4Y#T#Z$4Y#S$4]S!Q![$4Y!c!i$4Y#T#Z$4Y#q#r$0f(n$4lP;=`<%l$0O#1[$4z_!Y#)l$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$6U`#x(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;p$7c_$i&j(Wp(Z!b(a+4QOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$8qk$i&j(Wp(Z!b(T,2j$_#t(e$I[OY%ZYZ&cZr%Zrs&}st%Ztu$8buw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$8b![!^%Z!^!_*g!_!c%Z!c!}$8b!}#O%Z#O#P&c#P#R%Z#R#S$8b#S#T%Z#T#o$8b#o#p*g#p$g%Z$g;'S$8b;'S;=`$<l<%lO$8b+d$:qk$i&j(Wp(Z!b$_#tOY%ZYZ&cZr%Zrs&}st%Ztu$:fuw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$:f![!^%Z!^!_*g!_!c%Z!c!}$:f!}#O%Z#O#P&c#P#R%Z#R#S$:f#S#T%Z#T#o$:f#o#p*g#p$g%Z$g;'S$:f;'S;=`$<f<%lO$:f+d$<iP;=`<%l$:f07[$<oP;=`<%l$8b#Jf$<{X!_#Hb(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g,#x$=sa(y+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p#q$+e#q;'S%Z;'S;=`+a<%lO%Z)>v$?V_!^(CdvBr$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z?O$@a_!q7`$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$Aq|$i&j(Wp(Z!b'|0/l$]#t(T,2j(e$I[OX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr07[$D|k$i&j(Wp(Z!b'}0/l$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr",
        tokenizers: [Lk, zk, hk, Ek, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, jk, new Kk("$S~RRtu[#O#Pg#S#T#|~_P#o#pb~gOx~~jVO#i!P#i#j!U#j#l!P#l#m!q#m;'S!P;'S;=`#v<%lO!P~!UO!U~~!XS!Q![!e!c!i!e#T#Z!e#o#p#Z~!hR!Q![!q!c!i!q#T#Z!q~!tR!Q![!}!c!i!}#T#Z!}~#QR!Q![!P!c!i!P#T#Z!P~#^R!Q![#g!c!i#g#T#Z#g~#jS!Q![#g!c!i#g#T#Z#g#q#r!P~#yP;=`<%l!P~$RO(c~~", 141, 340), new Kk("j~RQYZXz{^~^O(Q~~aP!P!Qd~iO(R~~", 25, 323)],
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
          get: kk => Ik[kk] || -1
        }, {
          term: 343,
          get: kk => tk[kk] || -1
        }, {
          term: 95,
          get: kk => Wk[kk] || -1
        }],
        tokenPrec: 15201
      });
    var vk = Ck(55392),
      mk = Ck(55367),
      Ok = Ck(55372),
      gk = Ck(55360);
    const Nk = [(0, gk.y)("function ${name}(${params}) {\n\t${}\n}", {
        label: "function",
        detail: "definition",
        type: "keyword"
      }), (0, gk.y)("for (let ${index} = 0; ${index} < ${bound}; ${index}++) {\n\t${}\n}", {
        label: "for",
        detail: "loop",
        type: "keyword"
      }), (0, gk.y)("for (let ${name} of ${collection}) {\n\t${}\n}", {
        label: "for",
        detail: "of loop",
        type: "keyword"
      }), (0, gk.y)("do {\n\t${}\n} while (${})", {
        label: "do",
        detail: "loop",
        type: "keyword"
      }), (0, gk.y)("while (${}) {\n\t${}\n}", {
        label: "while",
        detail: "loop",
        type: "keyword"
      }), (0, gk.y)("try {\n\t${}\n} catch (${error}) {\n\t${}\n}", {
        label: "try",
        detail: "/ catch block",
        type: "keyword"
      }), (0, gk.y)("if (${}) {\n\t${}\n}", {
        label: "if",
        detail: "block",
        type: "keyword"
      }), (0, gk.y)("if (${}) {\n\t${}\n} else {\n\t${}\n}", {
        label: "if",
        detail: "/ else block",
        type: "keyword"
      }), (0, gk.y)("class ${name} {\n\tconstructor(${params}) {\n\t\t${}\n\t}\n}", {
        label: "class",
        detail: "definition",
        type: "keyword"
      }), (0, gk.y)('import {${names}} from "${module}"\n${}', {
        label: "import",
        detail: "named",
        type: "keyword"
      }), (0, gk.y)('import ${name} from "${module}"\n${}', {
        label: "import",
        detail: "default",
        type: "keyword"
      })],
      Bk = Nk.concat([(0, gk.y)("interface ${name} {\n\t${}\n}", {
        label: "interface",
        detail: "definition",
        type: "keyword"
      }), (0, gk.y)("type ${name} = ${type}", {
        label: "type",
        detail: "definition",
        type: "keyword"
      }), (0, gk.y)("enum ${name} {\n\t${}\n}", {
        label: "enum",
        detail: "definition",
        type: "keyword"
      })]),
      Fk = new Xk.o,
      ke = new Set(["Script", "Block", "FunctionExpression", "FunctionDeclaration", "ArrowFunction", "MethodDeclaration", "ForStatement"]);

    function ee(kk) {
      return (ek, Ck) => {
        let Xk = ek.node.getChild("VariableDefinition");
        return Xk && Ck(Xk, kk), !0
      }
    }
    const Ce = ["FunctionDeclaration"],
      Xe = {
        FunctionDeclaration: ee("function"),
        ClassDeclaration: ee("class"),
        ClassExpression: () => !0,
        EnumDeclaration: ee("constant"),
        TypeAliasDeclaration: ee("type"),
        NamespaceDeclaration: ee("namespace"),
        VariableDefinition(kk, ek) {
          kk.matchContext(Ce) || ek(kk, "variable")
        },
        TypeDefinition(kk, ek) {
          ek(kk, "type")
        },
        __proto__: null
      };

    function Se(kk, ek) {
      let Ck = Fk.get(ek);
      if (Ck) return Ck;
      let Sk = [],
        Tk = !0;

      function wk(ek, Ck) {
        let Xk = kk.sliceString(ek.from, ek.to);
        Sk.push({
          label: Xk,
          type: Ck
        })
      }
      return ek.cursor(Xk.f.IncludeAnonymous).iterate((ek => {
        if (Tk) Tk = !1;
        else if (ek.name) {
          let kk = Xe[ek.name];
          if (kk && kk(ek, wk) || ke.has(ek.name)) return !1
        } else if (ek.to - ek.from > 8192) {
          for (let Ck of Se(kk, ek.node)) Sk.push(Ck);
          return !1
        }
      })), Fk.set(ek, Sk), Sk
    }
    const oe = /^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/,
      Te = ["TemplateString", "String", "RegExp", "LineComment", "BlockComment", "VariableDefinition", "TypeDefinition", "Label", "PropertyDefinition", "PropertyName", "PrivatePropertyDefinition", "PrivatePropertyName", "JSXText", "JSXAttributeValue", "JSXOpenTag", "JSXCloseTag", "JSXSelfClosingTag", ".", "?."];

    function we(kk) {
      let ek = (0, vk.bb)(kk.state).resolveInner(kk.pos, -1);
      if (Te.indexOf(ek.name) > -1) return null;
      let Ck = "VariableName" == ek.name || ek.to - ek.from < 20 && oe.test(kk.state.sliceDoc(ek.from, ek.to));
      if (!Ck && !kk.explicit) return null;
      let Xk = [];
      for (let Sk = ek; Sk; Sk = Sk.parent) ke.has(Sk.name) && (Xk = Xk.concat(Se(kk.state.doc, Sk)));
      return {
        options: Xk,
        from: Ck ? ek.from : kk.pos,
        validFor: oe
      }
    }
    const ie = vk.e.define({
        name: "javascript",
        parser: Hk.configure({
          props: [vk.M.add({
            IfStatement: (0, vk.m)({
              except: /^\s*({|else\b)/
            }),
            TryStatement: (0, vk.m)({
              except: /^\s*({|catch\b|finally\b)/
            }),
            LabeledStatement: vk.u,
            SwitchBody: kk => {
              let ek = kk.textAfter,
                Ck = /^\s*\}/.test(ek),
                Xk = /^\s*(case|default)\b/.test(ek);
              return kk.baseIndent + (Ck ? 0 : Xk ? 1 : 2) * kk.unit
            },
            Block: (0, vk.r)({
              closing: "}"
            }),
            ArrowFunction: kk => kk.baseIndent + kk.unit,
            "TemplateString BlockComment": () => null,
            "Statement Property": (0, vk.m)({
              except: /^\s*{/
            }),
            JSXElement(kk) {
              let ek = /^\s*<\//.test(kk.textAfter);
              return kk.lineIndent(kk.node.from) + (ek ? 0 : kk.unit)
            },
            JSXEscape(kk) {
              let ek = /\s*\}/.test(kk.textAfter);
              return kk.lineIndent(kk.node.from) + (ek ? 0 : kk.unit)
            },
            "JSXOpenTag JSXSelfClosingTag": kk => kk.column(kk.node.from) + kk.unit
          }), vk.C.add({
            "Block ClassBody SwitchBody EnumBody ObjectExpression ArrayExpression ObjectType": vk.y,
            BlockComment: kk => ({
              from: kk.from + 2,
              to: kk.to - 2
            }),
            JSXElement(kk) {
              let ek = kk.firstChild;
              if (!ek || "JSXSelfClosingTag" == ek.name) return null;
              let Ck = kk.lastChild;
              return {
                from: ek.to,
                to: Ck.type.isError ? kk.to : Ck.from
              }
            },
            "JSXSelfClosingTag JSXOpenTag"(kk) {
              var ek;
              let Ck = null === (ek = kk.firstChild) || void 0 === ek ? void 0 : ek.nextSibling,
                Xk = kk.lastChild;
              return !Ck || Ck.type.isError ? null : {
                from: Ck.to,
                to: Xk.type.isError ? kk.to : Xk.from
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
      Ge = {
        test: kk => /^JSX/.test(kk.name),
        facet: (0, vk.p)({
          commentTokens: {
            block: {
              open: "{/*",
              close: "*/}"
            }
          }
        })
      },
      Ve = ie.configure({
        dialect: "ts"
      }, "typescript"),
      Ye = ie.configure({
        dialect: "jsx",
        props: [vk.W.add((kk => kk.isTop ? [Ge] : void 0))]
      }),
      de = ie.configure({
        dialect: "jsx ts",
        props: [vk.W.add((kk => kk.isTop ? [Ge] : void 0))]
      }, "typescript");
    let ue = kk => ({
      label: kk,
      type: "keyword"
    });
    const Ke = "break case const continue default delete export extends false finally in instanceof let new return static super switch this throw true typeof var yield".split(" ").map(ue),
      Qe = Ke.concat(["declare", "implements", "private", "protected", "public"].map(ue));

    function Je() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        ek = kk.jsx ? kk.typescript ? de : Ye : kk.typescript ? Ve : ie,
        Ck = kk.typescript ? Bk.concat(Qe) : Nk.concat(Ke);
      return new vk.i(ek, [ie.data.of({
        autocomplete: (0, gk.u)(Te, (0, gk.n)(Ck))
      }), ie.data.of({
        autocomplete: we
      }), kk.jsx ? ce : []])
    }

    function Pe(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kk.length;
      for (let Xk = null === ek || void 0 === ek ? void 0 : ek.firstChild; Xk; Xk = Xk.nextSibling)
        if ("JSXIdentifier" == Xk.name || "JSXBuiltin" == Xk.name || "JSXNamespacedName" == Xk.name || "JSXMemberExpression" == Xk.name) return kk.sliceString(Xk.from, Math.min(Xk.to, Ck));
      return ""
    }
    const xe = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      ce = Ok.j.inputHandler.of(((kk, ek, Ck, Xk, Sk) => {
        if ((xe ? kk.composing : kk.compositionStarted) || kk.state.readOnly || ek != Ck || ">" != Xk && "/" != Xk || !ie.isActiveAt(kk.state, ek, -1)) return !1;
        let Tk = Sk(),
          {
            state: wk
          } = Tk,
          ik = wk.changeByRange((kk => {
            var ek;
            let Ck, {
                head: Sk
              } = kk,
              Tk = (0, vk.bb)(wk).resolveInner(Sk - 1, -1);
            if ("JSXStartTag" == Tk.name && (Tk = Tk.parent), wk.doc.sliceString(Sk - 1, Sk) != Xk || "JSXAttributeValue" == Tk.name && Tk.to > Sk);
            else {
              if (">" == Xk && "JSXFragmentTag" == Tk.name) return {
                range: kk,
                changes: {
                  from: Sk,
                  insert: "</>"
                }
              };
              if ("/" == Xk && "JSXStartCloseTag" == Tk.name) {
                let kk = Tk.parent,
                  Xk = kk.parent;
                if (Xk && kk.from == Sk - 2 && ((Ck = Pe(wk.doc, Xk.firstChild, Sk)) || "JSXFragmentTag" == (null === (ek = Xk.firstChild) || void 0 === ek ? void 0 : ek.name))) {
                  let kk = `${Ck}>`;
                  return {
                    range: mk.j.cursor(Sk + kk.length, -1),
                    changes: {
                      from: Sk,
                      insert: kk
                    }
                  }
                }
              } else if (">" == Xk) {
                let ek = function(kk) {
                  for (;;) {
                    if ("JSXOpenTag" == kk.name || "JSXSelfClosingTag" == kk.name || "JSXFragmentTag" == kk.name) return kk;
                    if ("JSXEscape" == kk.name || !kk.parent) return null;
                    kk = kk.parent
                  }
                }(Tk);
                if (ek && "JSXOpenTag" == ek.name && !/^\/?>|^<\//.test(wk.doc.sliceString(Sk, Sk + 2)) && (Ck = Pe(wk.doc, ek, Sk))) return {
                  range: kk,
                  changes: {
                    from: Sk,
                    insert: `</${Ck}>`
                  }
                }
              }
            }
            return {
              range: kk
            }
          }));
        return !ik.changes.empty && (kk.dispatch([Tk, wk.update(ik, {
          userEvent: "input.complete",
          scrollIntoView: !0
        })]), !0)
      }))
  },
  55392: (kk, ek, Ck) => {
    Ck.d(ek, {
      $: () => Pk,
      B: () => Ve,
      C: () => gk,
      G: () => xk,
      J: () => bk,
      K: () => Mk,
      M: () => Lk,
      O: () => mk,
      R: () => rk,
      S: () => qk,
      V: () => te,
      W: () => dk,
      _: () => pe,
      bb: () => Jk,
      c: () => ye,
      d: () => jk,
      e: () => Qk,
      i: () => Zk,
      l: () => De,
      m: () => Hk,
      n: () => Ze,
      p: () => Yk,
      r: () => Ik,
      u: () => Wk,
      x: () => ce,
      y: () => Nk
    });
    var Xk, Sk = Ck(55401),
      Tk = Ck(55367),
      wk = Ck(55372),
      ik = Ck(55404),
      Gk = Ck(55381);
    const Vk = new Sk.h;

    function Yk(kk) {
      return Tk.o.define({
        combine: kk ? ek => ek.concat(kk) : void 0
      })
    }
    const dk = new Sk.h;
    class uk {
      constructor(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this.data = kk, this.name = Xk, Tk.n.prototype.hasOwnProperty("tree") || Object.defineProperty(Tk.n.prototype, "tree", {
          get() {
            return Jk(this)
          }
        }), this.parser = ek, this.extension = [fk.of(this), Tk.n.languageData.of(((kk, ek, Ck) => {
          let Xk = Kk(kk, ek, Ck),
            Sk = Xk.type.prop(Vk);
          if (!Sk) return [];
          let Tk = kk.facet(Sk),
            wk = Xk.type.prop(dk);
          if (wk) {
            let Sk = Xk.resolve(ek - Xk.from, Ck);
            for (let ek of wk)
              if (ek.test(Sk, kk)) {
                let Ck = kk.facet(ek.facet);
                return "replace" == ek.type ? Ck : Ck.concat(Tk)
              }
          }
          return Tk
        }))].concat(Ck)
      }
      isActiveAt(kk, ek) {
        return Kk(kk, ek, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1).type.prop(Vk) == this.data
      }
      findRegions(kk) {
        let ek = kk.facet(fk);
        if ((null === ek || void 0 === ek ? void 0 : ek.data) == this.data) return [{
          from: 0,
          to: kk.doc.length
        }];
        if (!ek || !ek.allowsNesting) return [];
        let Ck = [],
          Xk = (kk, ek) => {
            if (kk.prop(Vk) == this.data) return void Ck.push({
              from: ek,
              to: ek + kk.length
            });
            let Tk = kk.prop(Sk.h.mounted);
            if (Tk) {
              if (Tk.tree.prop(Vk) == this.data) {
                if (Tk.overlay)
                  for (let kk of Tk.overlay) Ck.push({
                    from: kk.from + ek,
                    to: kk.to + ek
                  });
                else Ck.push({
                  from: ek,
                  to: ek + kk.length
                });
                return
              }
              if (Tk.overlay) {
                let kk = Ck.length;
                if (Xk(Tk.tree, Tk.overlay[0].from + ek), Ck.length > kk) return
              }
            }
            for (let Ck = 0; Ck < kk.children.length; Ck++) {
              let Tk = kk.children[Ck];
              Tk instanceof Sk.u && Xk(Tk, kk.positions[Ck] + ek)
            }
          };
        return Xk(Jk(kk), 0), Ck
      }
      get allowsNesting() {
        return !0
      }
    }

    function Kk(kk, ek, Ck) {
      let Xk = kk.facet(fk),
        Tk = Jk(kk).topNode;
      if (!Xk || Xk.allowsNesting)
        for (let wk = Tk; wk; wk = wk.enter(ek, Ck, Sk.f.ExcludeBuffers | Sk.f.EnterBracketed)) wk.type.isTop && (Tk = wk);
      return Tk
    }
    uk.setState = Tk.C.define();
    class Qk extends uk {
      constructor(kk, ek, Ck) {
        super(kk, ek, [], Ck), this.parser = ek
      }
      static define(kk) {
        let ek = Yk(kk.languageData);
        return new Qk(ek, kk.parser.configure({
          props: [Vk.add((kk => kk.isTop ? ek : void 0))]
        }), kk.name)
      }
      configure(kk, ek) {
        return new Qk(this.data, this.parser.configure(kk), ek || this.name)
      }
      get allowsNesting() {
        return this.parser.hasWrappers()
      }
    }

    function Jk(kk) {
      let ek = kk.field(uk.state, !1);
      return ek ? ek.tree : Sk.u.empty
    }

    function Pk(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk.doc.length;
      var Ck;
      return (null === (Ck = kk.field(uk.state, !1)) || void 0 === Ck ? void 0 : Ck.context.isDone(ek)) || !1
    }

    function xk(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk.viewport.to,
        Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        Xk = function(kk, ek) {
          let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
          var Xk;
          let Sk = null === (Xk = kk.field(uk.state, !1)) || void 0 === Xk ? void 0 : Xk.context;
          if (!Sk) return null;
          let Tk = Sk.viewport;
          Sk.updateViewport({
            from: 0,
            to: ek
          });
          let wk = Sk.isDone(ek) || Sk.work(Ck, ek) ? Sk.tree : null;
          return Sk.updateViewport(Tk), wk
        }(kk.state, ek, Ck);
      return Xk != Jk(kk.state) && kk.dispatch({}), !!Xk
    }
    class ck {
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
      read(kk, ek) {
        let Ck = this.cursorPos - this.string.length;
        return kk < Ck || ek >= this.cursorPos ? this.doc.sliceString(kk, ek) : this.string.slice(kk - Ck, ek - Ck)
      }
    }
    let Ak = null;
    class yk {
      constructor(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          Xk = arguments.length > 3 ? arguments[3] : void 0,
          Sk = arguments.length > 4 ? arguments[4] : void 0,
          Tk = arguments.length > 5 ? arguments[5] : void 0,
          wk = arguments.length > 6 ? arguments[6] : void 0,
          ik = arguments.length > 7 ? arguments[7] : void 0;
        this.parser = kk, this.state = ek, this.fragments = Ck, this.tree = Xk, this.treeLen = Sk, this.viewport = Tk, this.skipped = wk, this.scheduleOn = ik, this.parse = null, this.tempSkipped = []
      }
      static create(kk, ek, Ck) {
        return new yk(kk, ek, [], Sk.u.empty, 0, Ck, [], null)
      }
      startParse() {
        return this.parser.startParse(new ck(this.state.doc), this.fragments)
      }
      work(kk, ek) {
        return null != ek && ek >= this.state.doc.length && (ek = void 0), this.tree != Sk.u.empty && this.isDone(null !== ek && void 0 !== ek ? ek : this.state.doc.length) ? (this.takeTree(), !0) : this.withContext((() => {
          var Ck;
          if ("number" == typeof kk) {
            let ek = Date.now() + kk;
            kk = () => Date.now() > ek
          }
          for (this.parse || (this.parse = this.startParse()), null != ek && (null == this.parse.stoppedAt || this.parse.stoppedAt > ek) && ek < this.state.doc.length && this.parse.stopAt(ek);;) {
            let Xk = this.parse.advance();
            if (Xk) {
              if (this.fragments = this.withoutTempSkipped(Sk.s.addTree(Xk, this.fragments, null != this.parse.stoppedAt)), this.treeLen = null !== (Ck = this.parse.stoppedAt) && void 0 !== Ck ? Ck : this.state.doc.length, this.tree = Xk, this.parse = null, !(this.treeLen < (null !== ek && void 0 !== ek ? ek : this.state.doc.length))) return !0;
              this.parse = this.startParse()
            }
            if (kk()) return !1
          }
        }))
      }
      takeTree() {
        let kk, ek;
        this.parse && (kk = this.parse.parsedPos) >= this.treeLen && ((null == this.parse.stoppedAt || this.parse.stoppedAt > kk) && this.parse.stopAt(kk), this.withContext((() => {
          for (; !(ek = this.parse.advance()););
        })), this.treeLen = kk, this.tree = ek, this.fragments = this.withoutTempSkipped(Sk.s.addTree(this.tree, this.fragments, !0)), this.parse = null)
      }
      withContext(kk) {
        let ek = Ak;
        Ak = this;
        try {
          return kk()
        } finally {
          Ak = ek
        }
      }
      withoutTempSkipped(kk) {
        for (let ek; ek = this.tempSkipped.pop();) kk = Uk(kk, ek.from, ek.to);
        return kk
      }
      changes(kk, ek) {
        let {
          fragments: Ck,
          tree: Xk,
          treeLen: Tk,
          viewport: wk,
          skipped: ik
        } = this;
        if (this.takeTree(), !kk.empty) {
          let ek = [];
          if (kk.iterChangedRanges(((kk, Ck, Xk, Sk) => ek.push({
              fromA: kk,
              toA: Ck,
              fromB: Xk,
              toB: Sk
            }))), Ck = Sk.s.applyChanges(Ck, ek), Xk = Sk.u.empty, Tk = 0, wk = {
              from: kk.mapPos(wk.from, -1),
              to: kk.mapPos(wk.to, 1)
            }, this.skipped.length) {
            ik = [];
            for (let ek of this.skipped) {
              let Ck = kk.mapPos(ek.from, 1),
                Xk = kk.mapPos(ek.to, -1);
              Ck < Xk && ik.push({
                from: Ck,
                to: Xk
              })
            }
          }
        }
        return new yk(this.parser, ek, Ck, Xk, Tk, wk, ik, this.scheduleOn)
      }
      updateViewport(kk) {
        if (this.viewport.from == kk.from && this.viewport.to == kk.to) return !1;
        this.viewport = kk;
        let ek = this.skipped.length;
        for (let Ck = 0; Ck < this.skipped.length; Ck++) {
          let {
            from: ek,
            to: Xk
          } = this.skipped[Ck];
          ek < kk.to && Xk > kk.from && (this.fragments = Uk(this.fragments, ek, Xk), this.skipped.splice(Ck--, 1))
        }
        return !(this.skipped.length >= ek) && (this.reset(), !0)
      }
      reset() {
        this.parse && (this.takeTree(), this.parse = null)
      }
      skipUntilInView(kk, ek) {
        this.skipped.push({
          from: kk,
          to: ek
        })
      }
      static getSkippingParser(kk) {
        return new class extends Sk.q {
          createParse(ek, Ck, Xk) {
            let Tk = Xk[0].from,
              wk = Xk[Xk.length - 1].to;
            return {
              parsedPos: Tk,
              advance() {
                let ek = Ak;
                if (ek) {
                  for (let kk of Xk) ek.tempSkipped.push(kk);
                  kk && (ek.scheduleOn = ek.scheduleOn ? Promise.all([ek.scheduleOn, kk]) : kk)
                }
                return this.parsedPos = wk, new Sk.u(Sk.n.none, [], [], wk - Tk)
              },
              stoppedAt: null,
              stopAt() {}
            }
          }
        }
      }
      isDone(kk) {
        kk = Math.min(kk, this.state.doc.length);
        let ek = this.fragments;
        return this.treeLen >= kk && ek.length && 0 == ek[0].from && ek[0].to >= kk
      }
      static get() {
        return Ak
      }
    }

    function Uk(kk, ek, Ck) {
      return Sk.s.applyChanges(kk, [{
        fromA: ek,
        toA: Ck,
        fromB: ek,
        toB: Ck
      }])
    }
    class Rk {
      constructor(kk) {
        this.context = kk, this.tree = kk.tree
      }
      apply(kk) {
        if (!kk.docChanged && this.tree == this.context.tree) return this;
        let ek = this.context.changes(kk.changes, kk.state),
          Ck = this.context.treeLen == kk.startState.doc.length ? void 0 : Math.max(kk.changes.mapPos(this.context.treeLen), ek.viewport.to);
        return ek.work(20, Ck) || ek.takeTree(), new Rk(ek)
      }
      static init(kk) {
        let ek = Math.min(3e3, kk.doc.length),
          Ck = yk.create(kk.facet(fk).parser, kk, {
            from: 0,
            to: ek
          });
        return Ck.work(20, ek) || Ck.takeTree(), new Rk(Ck)
      }
    }
    uk.state = Tk.D.define({
      create: Rk.init,
      update(kk, ek) {
        for (let Ck of ek.effects)
          if (Ck.is(uk.setState)) return Ck.value;
        return ek.startState.facet(fk) != ek.state.facet(fk) ? Rk.init(ek.state) : kk.apply(ek)
      }
    });
    let lk = kk => {
      let ek = setTimeout((() => kk()), 500);
      return () => clearTimeout(ek)
    };
    "undefined" != typeof requestIdleCallback && (lk = kk => {
      let ek = -1,
        Ck = setTimeout((() => {
          ek = requestIdleCallback(kk, {
            timeout: 400
          })
        }), 100);
      return () => ek < 0 ? clearTimeout(Ck) : cancelIdleCallback(ek)
    });
    const pk = "undefined" != typeof navigator && (null === (Xk = navigator.scheduling) || void 0 === Xk ? void 0 : Xk.isInputPending) ? () => navigator.scheduling.isInputPending() : null,
      nk = wk.m.fromClass(class {
        constructor(kk) {
          this.view = kk, this.working = null, this.workScheduled = 0, this.chunkEnd = -1, this.chunkBudget = -1, this.work = this.work.bind(this), this.scheduleWork()
        }
        update(kk) {
          let ek = this.view.state.field(uk.state).context;
          (ek.updateViewport(kk.view.viewport) || this.view.viewport.to > ek.treeLen) && this.scheduleWork(), (kk.docChanged || kk.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()), this.checkAsyncSchedule(ek)
        }
        scheduleWork() {
          if (this.working) return;
          let {
            state: kk
          } = this.view, ek = kk.field(uk.state);
          ek.tree == ek.context.tree && ek.context.isDone(kk.doc.length) || (this.working = lk(this.work))
        }
        work(kk) {
          this.working = null;
          let ek = Date.now();
          if (this.chunkEnd < ek && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = ek + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0) return;
          let {
            state: Ck,
            viewport: {
              to: Xk
            }
          } = this.view, Sk = Ck.field(uk.state);
          if (Sk.tree == Sk.context.tree && Sk.context.isDone(Xk + 1e5)) return;
          let Tk = Date.now() + Math.min(this.chunkBudget, 100, kk && !pk ? Math.max(25, kk.timeRemaining() - 5) : 1e9),
            wk = Sk.context.treeLen < Xk && Ck.doc.length > Xk + 1e3,
            ik = Sk.context.work((() => pk && pk() || Date.now() > Tk), Xk + (wk ? 0 : 1e5));
          this.chunkBudget -= Date.now() - ek, (ik || this.chunkBudget <= 0) && (Sk.context.takeTree(), this.view.dispatch({
            effects: uk.setState.of(new Rk(Sk.context))
          })), this.chunkBudget > 0 && (!ik || wk) && this.scheduleWork(), this.checkAsyncSchedule(Sk.context)
        }
        checkAsyncSchedule(kk) {
          kk.scheduleOn && (this.workScheduled++, kk.scheduleOn.then((() => this.scheduleWork())).catch((kk => (0, wk.U)(this.view.state, kk))).then((() => this.workScheduled--)), kk.scheduleOn = null)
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
      fk = Tk.o.define({
        combine: kk => kk.length ? kk[0] : null,
        enables: kk => [uk.state, nk, wk.j.contentAttributes.compute([kk], (ek => {
          let Ck = ek.facet(kk);
          return Ck && Ck.name ? {
            "data-language": Ck.name
          } : {}
        }))]
      });
    class Zk {
      constructor(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        this.language = kk, this.support = ek, this.extension = [kk, ek]
      }
    }
    const ak = Tk.o.define(),
      qk = Tk.o.define({
        combine: kk => {
          if (!kk.length) return "  ";
          let ek = kk[0];
          if (!ek || /\S/.test(ek) || Array.from(ek).some((kk => kk != ek[0]))) throw new Error("Invalid indent unit: " + JSON.stringify(kk[0]));
          return ek
        }
      });

    function bk(kk) {
      let ek = kk.facet(qk);
      return 9 == ek.charCodeAt(0) ? kk.tabSize * ek.length : ek.length
    }

    function rk(kk, ek) {
      let Ck = "",
        Xk = kk.tabSize,
        Sk = kk.facet(qk)[0];
      if ("\t" == Sk) {
        for (; ek >= Xk;) Ck += "\t", ek -= Xk;
        Sk = " "
      }
      for (let Tk = 0; Tk < ek; Tk++) Ck += Sk;
      return Ck
    }

    function Mk(kk, ek) {
      kk instanceof Tk.n && (kk = new jk(kk));
      for (let Xk of kk.state.facet(ak)) {
        let Ck = Xk(kk, ek);
        if (void 0 !== Ck) return Ck
      }
      let Ck = Jk(kk.state);
      return Ck.length >= ek ? function(kk, ek, Ck) {
        let Xk = ek.resolveStack(Ck),
          Sk = ek.resolveInner(Ck, -1).resolve(Ck, 0).enterUnfinishedNodesBefore(Ck);
        if (Sk != Xk.node) {
          let kk = [];
          for (let ek = Sk; ek && !(ek.from < Xk.node.from || ek.to > Xk.node.to || ek.from == Xk.node.from && ek.type == Xk.node.type); ek = ek.parent) kk.push(ek);
          for (let ek = kk.length - 1; ek >= 0; ek--) Xk = {
            node: kk[ek],
            next: Xk
          }
        }
        return zk(Xk, kk, Ck)
      }(kk, Ck, ek) : null
    }
    class jk {
      constructor(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.state = kk, this.options = ek, this.unit = bk(kk)
      }
      lineAt(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Ck = this.state.doc.lineAt(kk),
          {
            simulateBreak: Xk,
            simulateDoubleBreak: Sk
          } = this.options;
        return null != Xk && Xk >= Ck.from && Xk <= Ck.to ? Sk && Xk == kk ? {
          text: "",
          from: kk
        } : (ek < 0 ? Xk < kk : Xk <= kk) ? {
          text: Ck.text.slice(Xk - Ck.from),
          from: Xk
        } : {
          text: Ck.text.slice(0, Xk - Ck.from),
          from: Ck.from
        } : Ck
      }
      textAfterPos(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        if (this.options.simulateDoubleBreak && kk == this.options.simulateBreak) return "";
        let {
          text: Ck,
          from: Xk
        } = this.lineAt(kk, ek);
        return Ck.slice(kk - Xk, Math.min(Ck.length, kk + 100 - Xk))
      }
      column(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: Ck,
            from: Xk
          } = this.lineAt(kk, ek),
          Sk = this.countColumn(Ck, kk - Xk),
          Tk = this.options.overrideIndentation ? this.options.overrideIndentation(Xk) : -1;
        return Tk > -1 && (Sk += Tk - this.countColumn(Ck, Ck.search(/\S|$/))), Sk
      }
      countColumn(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk.length;
        return (0, Tk.S)(kk, this.state.tabSize, ek)
      }
      lineIndent(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: Ck,
            from: Xk
          } = this.lineAt(kk, ek),
          Sk = this.options.overrideIndentation;
        if (Sk) {
          let kk = Sk(Xk);
          if (kk > -1) return kk
        }
        return this.countColumn(Ck, Ck.search(/\S|$/))
      }
      get simulatedBreak() {
        return this.options.simulateBreak || null
      }
    }
    const Lk = new Sk.h;

    function zk(kk, ek, Ck) {
      for (let Xk = kk; Xk; Xk = Xk.next) {
        let kk = hk(Xk.node);
        if (kk) return kk(Ek.create(ek, Ck, Xk))
      }
      return 0
    }

    function hk(kk) {
      let ek = kk.type.prop(Lk);
      if (ek) return ek;
      let Ck, Xk = kk.firstChild;
      if (Xk && (Ck = Xk.type.prop(Sk.h.closedBy))) {
        let ek = kk.lastChild,
          Xk = ek && Ck.indexOf(ek.name) > -1;
        return kk => tk(kk, !0, 1, void 0, Xk && ! function(kk) {
          return kk.pos == kk.options.simulateBreak && kk.options.simulateDoubleBreak
        }(kk) ? ek.from : void 0)
      }
      return null == kk.parent ? Dk : null
    }

    function Dk() {
      return 0
    }
    class Ek extends jk {
      constructor(kk, ek, Ck) {
        super(kk.state, kk.options), this.base = kk, this.pos = ek, this.context = Ck
      }
      get node() {
        return this.context.node
      }
      static create(kk, ek, Ck) {
        return new Ek(kk, ek, Ck)
      }
      get textAfter() {
        return this.textAfterPos(this.pos)
      }
      get baseIndent() {
        return this.baseIndentFor(this.node)
      }
      baseIndentFor(kk) {
        let ek = this.state.doc.lineAt(kk.from);
        for (;;) {
          let Ck = kk.resolve(ek.from);
          for (; Ck.parent && Ck.parent.from == Ck.from;) Ck = Ck.parent;
          if (sk(Ck, kk)) break;
          ek = this.state.doc.lineAt(Ck.from)
        }
        return this.lineIndent(ek.from)
      }
      continue () {
        return zk(this.context.next, this.base, this.pos)
      }
    }

    function sk(kk, ek) {
      for (let Ck = ek; Ck; Ck = Ck.parent)
        if (kk == Ck) return !0;
      return !1
    }

    function Ik(kk) {
      let {
        closing: ek,
        align: Ck = !0,
        units: Xk = 1
      } = kk;
      return kk => tk(kk, Ck, Xk, ek)
    }

    function tk(kk, ek, Ck, Xk, Sk) {
      let Tk = kk.textAfter,
        wk = Tk.match(/^\s*/)[0].length,
        ik = Xk && Tk.slice(wk, wk + Xk.length) == Xk || Sk == kk.pos + wk,
        Gk = ek ? function(kk) {
          let ek = kk.node,
            Ck = ek.childAfter(ek.from),
            Xk = ek.lastChild;
          if (!Ck) return null;
          let Sk = kk.options.simulateBreak,
            Tk = kk.state.doc.lineAt(Ck.from),
            wk = null == Sk || Sk <= Tk.from ? Tk.to : Math.min(Tk.to, Sk);
          for (let ik = Ck.to;;) {
            let kk = ek.childAfter(ik);
            if (!kk || kk == Xk) return null;
            if (!kk.type.isSkipped) {
              if (kk.from >= wk) return null;
              let ek = /^ */.exec(Tk.text.slice(Ck.to - Tk.from))[0].length;
              return {
                from: Ck.from,
                to: Ck.to + ek
              }
            }
            ik = kk.to
          }
        }(kk) : null;
      return Gk ? ik ? kk.column(Gk.from) : kk.column(Gk.to) : kk.baseIndent + (ik ? 0 : kk.unit * Ck)
    }
    const Wk = kk => kk.baseIndent;

    function Hk() {
      let {
        except: kk,
        units: ek = 1
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return Ck => {
        let Xk = kk && kk.test(Ck.textAfter);
        return Ck.baseIndent + (Xk ? 0 : ek * Ck.unit)
      }
    }
    const vk = 200;

    function mk() {
      return Tk.n.transactionFilter.of((kk => {
        if (!kk.docChanged || !kk.isUserEvent("input.type") && !kk.isUserEvent("input.complete")) return kk;
        let ek = kk.startState.languageDataAt("indentOnInput", kk.startState.selection.main.head);
        if (!ek.length) return kk;
        let Ck = kk.newDoc,
          {
            head: Xk
          } = kk.newSelection.main,
          Sk = Ck.lineAt(Xk);
        if (Xk > Sk.from + vk) return kk;
        let Tk = Ck.sliceString(Sk.from, Xk);
        if (!ek.some((kk => kk.test(Tk)))) return kk;
        let {
          state: wk
        } = kk, ik = -1, Gk = [];
        for (let {
            head: Vk
          }
          of wk.selection.Ld) {
          let kk = wk.doc.lineAt(Vk);
          if (kk.from == ik) continue;
          ik = kk.from;
          let ek = Mk(wk, kk.from);
          if (null == ek) continue;
          let Ck = /^\s*/.exec(kk.text)[0],
            Xk = rk(wk, ek);
          Ck != Xk && Gk.push({
            from: kk.from,
            to: kk.from + Ck.length,
            insert: Xk
          })
        }
        return Gk.length ? [kk, {
          changes: Gk,
          sequential: !0
        }] : kk
      }))
    }
    const Ok = Tk.o.define(),
      gk = new Sk.h;

    function Nk(kk) {
      let ek = kk.firstChild,
        Ck = kk.lastChild;
      return ek && ek.to < Ck.from ? {
        from: ek.to,
        to: Ck.type.isError ? kk.to : Ck.from
      } : null
    }

    function Bk(kk) {
      let ek = kk.lastChild;
      return ek && ek.to == kk.to && ek.type.isError
    }

    function Fk(kk, ek, Ck) {
      for (let Xk of kk.facet(Ok)) {
        let Sk = Xk(kk, ek, Ck);
        if (Sk) return Sk
      }
      return function(kk, ek, Ck) {
        let Xk = Jk(kk);
        if (Xk.length < Ck) return null;
        let Sk = null;
        for (let Tk = Xk.resolveStack(Ck, 1); Tk; Tk = Tk.next) {
          let wk = Tk.node;
          if (wk.to <= Ck || wk.from > Ck) continue;
          if (Sk && wk.from < ek) break;
          let ik = wk.type.prop(gk);
          if (ik && (wk.to < Xk.length - 50 || Xk.length == kk.doc.length || !Bk(wk))) {
            let Xk = ik(wk, kk);
            Xk && Xk.from <= Ck && Xk.from >= ek && Xk.to > Ck && (Sk = Xk)
          }
        }
        return Sk
      }(kk, ek, Ck)
    }

    function ke(kk, ek) {
      let Ck = ek.mapPos(kk.from, 1),
        Xk = ek.mapPos(kk.to, -1);
      return Ck >= Xk ? void 0 : {
        from: Ck,
        to: Xk
      }
    }
    const ee = Tk.C.define({
        map: ke
      }),
      Ce = Tk.C.define({
        map: ke
      });

    function Xe(kk) {
      let ek = [];
      for (let {
          head: Ck
        }
        of kk.state.selection.Ld) ek.some((kk => kk.from <= Ck && kk.to >= Ck)) || ek.push(kk.lineBlockAt(Ck));
      return ek
    }
    const Se = Tk.D.define({
      create: () => wk.c.none,
      update(kk, ek) {
        ek.isUserEvent("delete") && ek.changes.iterChangedRanges(((ek, Ck) => kk = oe(kk, ek, Ck))), kk = kk.map(ek.changes);
        for (let Ck of ek.effects)
          if (Ck.is(ee) && !we(kk, Ck.value.from, Ck.value.to)) {
            let {
              preparePlaceholder: Xk
            } = ek.state.facet(de), Sk = Xk ? wk.c.replace({
              widget: new Je(Xk(ek.state, Ck.value))
            }) : Qe;
            kk = kk.update({
              add: [Sk.range(Ck.value.from, Ck.value.to)]
            })
          } else Ck.is(Ce) && (kk = kk.update({
            filter: (kk, ek) => Ck.value.from != kk || Ck.value.to != ek,
            filterFrom: Ck.value.from,
            filterTo: Ck.value.to
          }));
        return ek.selection && (kk = oe(kk, ek.selection.main.head)), kk
      },
      provide: kk => wk.j.xe.from(kk),
      toJSON(kk, ek) {
        let Ck = [];
        return kk.between(0, ek.doc.length, ((kk, ek) => {
          Ck.push(kk, ek)
        })), Ck
      },
      fromJSON(kk) {
        if (!Array.isArray(kk) || kk.length % 2) throw new RangeError("Invalid JSON for fold state");
        let ek = [];
        for (let Ck = 0; Ck < kk.length;) {
          let Xk = kk[Ck++],
            Sk = kk[Ck++];
          if ("number" != typeof Xk || "number" != typeof Sk) throw new RangeError("Invalid JSON for fold state");
          ek.push(Qe.range(Xk, Sk))
        }
        return wk.c.set(ek, !0)
      }
    });

    function oe(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ek,
        Xk = !1;
      return kk.between(ek, Ck, ((kk, Sk) => {
        kk < Ck && Sk > ek && (Xk = !0)
      })), Xk ? kk.update({
        filterFrom: ek,
        filterTo: Ck,
        filter: (kk, Xk) => kk >= Ck || Xk <= ek
      }) : kk
    }

    function Te(kk, ek, Ck) {
      var Xk;
      let Sk = null;
      return null === (Xk = kk.field(Se, !1)) || void 0 === Xk || Xk.between(ek, Ck, ((kk, ek) => {
        (!Sk || Sk.from > kk) && (Sk = {
          from: kk,
          to: ek
        })
      })), Sk
    }

    function we(kk, ek, Ck) {
      let Xk = !1;
      return kk.between(ek, ek, ((kk, Sk) => {
        kk == ek && Sk == Ck && (Xk = !0)
      })), Xk
    }

    function ie(kk, ek) {
      return kk.field(Se, !1) ? ek : ek.concat(Tk.C.appendConfig.of(ue()))
    }

    function Ge(kk, ek) {
      let Ck = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
        Xk = kk.state.doc.lineAt(ek.from).number,
        Sk = kk.state.doc.lineAt(ek.to).number;
      return wk.j.announce.of(`${kk.state.phrase(Ck?"Folded lines":"Unfolded lines")} ${Xk} ${kk.state.phrase("to")} ${Sk}.`)
    }
    const Ve = [{
        key: "Ctrl-Shift-[",
        mac: "Cmd-Alt-[",
        run: kk => {
          for (let ek of Xe(kk)) {
            let Ck = Fk(kk.state, ek.from, ek.to);
            if (Ck) return kk.dispatch({
              effects: ie(kk.state, [ee.of(Ck), Ge(kk, Ck)])
            }), !0
          }
          return !1
        }
      }, {
        key: "Ctrl-Shift-]",
        mac: "Cmd-Alt-]",
        run: kk => {
          if (!kk.state.field(Se, !1)) return !1;
          let ek = [];
          for (let Ck of Xe(kk)) {
            let Xk = Te(kk.state, Ck.from, Ck.to);
            Xk && ek.push(Ce.of(Xk), Ge(kk, Xk, !1))
          }
          return ek.length && kk.dispatch({
            effects: ek
          }), ek.length > 0
        }
      }, {
        key: "Ctrl-Alt-[",
        run: kk => {
          let {
            state: ek
          } = kk, Ck = [];
          for (let Xk = 0; Xk < ek.doc.length;) {
            let Sk = kk.lineBlockAt(Xk),
              Tk = Fk(ek, Sk.from, Sk.to);
            Tk && Ck.push(ee.of(Tk)), Xk = (Tk ? kk.lineBlockAt(Tk.to) : Sk).to + 1
          }
          return Ck.length && kk.dispatch({
            effects: ie(kk.state, Ck)
          }), !!Ck.length
        }
      }, {
        key: "Ctrl-Alt-]",
        run: kk => {
          let ek = kk.state.field(Se, !1);
          if (!ek || !ek.size) return !1;
          let Ck = [];
          return ek.between(0, kk.state.doc.length, ((kk, ek) => {
            Ck.push(Ce.of({
              from: kk,
              to: ek
            }))
          })), kk.dispatch({
            effects: Ck
          }), !0
        }
      }],
      Ye = {
        placeholderDOM: null,
        preparePlaceholder: null,
        placeholderText: "\u2026"
      },
      de = Tk.o.define({
        combine: kk => (0, Tk.R)(kk, Ye)
      });

    function ue(kk) {
      let ek = [Se, Ae];
      return kk && ek.push(de.of(kk)), ek
    }

    function Ke(kk, ek) {
      let {
        state: Ck
      } = kk, Xk = Ck.facet(de), Sk = ek => {
        let Ck = kk.lineBlockAt(kk.posAtDOM(ek.target)),
          Xk = Te(kk.state, Ck.from, Ck.to);
        Xk && kk.dispatch({
          effects: Ce.of(Xk)
        }), ek.preventDefault()
      };
      if (Xk.placeholderDOM) return Xk.placeholderDOM(kk, Sk, ek);
      let Tk = document.createElement("span");
      return Tk.textContent = Xk.placeholderText, Tk.setAttribute("aria-label", Ck.phrase("folded code")), Tk.title = Ck.phrase("unfold"), Tk.className = "cm-foldPlaceholder", Tk.onclick = Sk, Tk
    }
    const Qe = wk.c.replace({
      widget: new class extends wk.p {
        toDOM(kk) {
          return Ke(kk, null)
        }
      }
    });
    class Je extends wk.p {
      constructor(kk) {
        super(), this.value = kk
      }
      eq(kk) {
        return this.value == kk.value
      }
      toDOM(kk) {
        return Ke(kk, this.value)
      }
    }
    const Pe = {
      openText: "\u2304",
      closedText: "\u203a",
      markerDOM: null,
      domEventHandlers: {},
      foldingChanged: () => !1
    };
    class xe extends wk.k {
      constructor(kk, ek) {
        super(), this.config = kk, this.open = ek
      }
      eq(kk) {
        return this.config == kk.config && this.open == kk.open
      }
      toDOM(kk) {
        if (this.config.markerDOM) return this.config.markerDOM(this.open);
        let ek = document.createElement("span");
        return ek.textContent = this.open ? this.config.openText : this.config.closedText, ek.title = kk.state.phrase(this.open ? "Fold line" : "Unfold line"), ek
      }
    }

    function ce() {
      let kk = {
          ...Pe,
          ...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
        },
        ek = new xe(kk, !0),
        Ck = new xe(kk, !1),
        Xk = wk.m.fromClass(class {
          constructor(kk) {
            this.from = kk.viewport.from, this.markers = this.buildMarkers(kk)
          }
          update(ek) {
            (ek.docChanged || ek.viewportChanged || ek.startState.facet(fk) != ek.state.facet(fk) || ek.startState.field(Se, !1) != ek.state.field(Se, !1) || Jk(ek.startState) != Jk(ek.state) || kk.foldingChanged(ek)) && (this.markers = this.buildMarkers(ek.view))
          }
          buildMarkers(kk) {
            let Xk = new Tk.w;
            for (let Sk of kk.viewportLineBlocks) {
              let Tk = Te(kk.state, Sk.from, Sk.to) ? Ck : Fk(kk.state, Sk.from, Sk.to) ? ek : null;
              Tk && Xk.add(Sk.from, Sk.from, Tk)
            }
            return Xk.finish()
          }
        }),
        {
          domEventHandlers: Sk
        } = kk;
      return [Xk, (0, wk.E)({
        class: "cm-foldGutter",
        markers(kk) {
          var ek;
          return (null === (ek = kk.plugin(Xk)) || void 0 === ek ? void 0 : ek.markers) || Tk.z.empty
        },
        initialSpacer: () => new xe(kk, !1),
        domEventHandlers: {
          ...Sk,
          click: (kk, ek, Ck) => {
            if (Sk.click && Sk.click(kk, ek, Ck)) return !0;
            let Xk = Te(kk.state, ek.from, ek.to);
            if (Xk) return kk.dispatch({
              effects: Ce.of(Xk)
            }), !0;
            let Tk = Fk(kk.state, ek.from, ek.to);
            return !!Tk && (kk.dispatch({
              effects: ee.of(Tk)
            }), !0)
          }
        }
      }), ue()]
    }
    const Ae = wk.j.baseTheme({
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
    class ye {
      constructor(kk, ek) {
        let Ck;

        function Xk(kk) {
          let ek = Gk.c.newName();
          return (Ck || (Ck = Object.create(null)))["." + ek] = kk, ek
        }
        this.specs = kk;
        const Sk = "string" == typeof ek.all ? ek.all : ek.all ? Xk(ek.all) : void 0,
          Tk = ek.scope;
        this.scope = Tk instanceof uk ? kk => kk.prop(Vk) == Tk.data : Tk ? kk => kk == Tk : void 0, this.style = (0, ik.i)(kk.map((kk => ({
          tag: kk.tag,
          class: kk.class || Xk(Object.assign({}, kk, {
            tag: null
          }))
        }))), {
          all: Sk
        }).style, this.module = Ck ? new Gk.c(Ck) : null, this.themeType = ek.themeType
      }
      static define(kk, ek) {
        return new ye(kk, ek || {})
      }
    }
    const Ue = Tk.o.define(),
      Re = Tk.o.define({
        combine: kk => kk.length ? [kk[0]] : null
      });

    function le(kk) {
      let ek = kk.facet(Ue);
      return ek.length ? ek : kk.facet(Re)
    }

    function pe(kk, ek) {
      let Ck, Xk = [fe];
      return kk instanceof ye && (kk.module && Xk.push(wk.j.styleModule.of(kk.module)), Ck = kk.themeType), (null === ek || void 0 === ek ? void 0 : ek.fallback) ? Xk.push(Re.of(kk)) : Ck ? Xk.push(Ue.computeN([wk.j.darkTheme], (ek => ek.facet(wk.j.darkTheme) == ("dark" == Ck) ? [kk] : []))) : Xk.push(Ue.of(kk)), Xk
    }
    class ne {
      constructor(kk) {
        this.markCache = Object.create(null), this.tree = Jk(kk.state), this.xe = this.buildDeco(kk, le(kk.state)), this.decoratedTo = kk.viewport.to
      }
      update(kk) {
        let ek = Jk(kk.state),
          Ck = le(kk.state),
          Xk = Ck != le(kk.startState),
          {
            viewport: Sk
          } = kk.view,
          Tk = kk.changes.mapPos(this.decoratedTo, 1);
        ek.length < Sk.to && !Xk && ek.type == this.tree.type && Tk >= Sk.to ? (this.xe = this.xe.map(kk.changes), this.decoratedTo = Tk) : (ek != this.tree || kk.viewportChanged || Xk) && (this.tree = ek, this.xe = this.buildDeco(kk.view, Ck), this.decoratedTo = Sk.to)
      }
      buildDeco(kk, ek) {
        if (!ek || !this.tree.length) return wk.c.none;
        let Ck = new Tk.w;
        for (let {
            from: Xk,
            to: Sk
          }
          of kk.pCk)(0, ik.b)(this.tree, ek, ((kk, ek, Xk) => {
          Ck.add(kk, ek, this.markCache[Xk] || (this.markCache[Xk] = wk.c.mark({
            class: Xk
          })))
        }), Xk, Sk);
        return Ck.finish()
      }
    }
    const fe = Tk.v.high(wk.m.fromClass(ne, {
        xe: kk => kk.xe
      })),
      Ze = ye.define([{
        tag: ik.j.meta,
        color: "#404740"
      }, {
        tag: ik.j.link,
        textDecoration: "underline"
      }, {
        tag: ik.j.heading,
        textDecoration: "underline",
        fontWeight: "bold"
      }, {
        tag: ik.j.emphasis,
        fontStyle: "italic"
      }, {
        tag: ik.j.strong,
        fontWeight: "bold"
      }, {
        tag: ik.j.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: ik.j.keyword,
        color: "#708"
      }, {
        tag: [ik.j.atom, ik.j.bool, ik.j.url, ik.j.contentSeparator, ik.j.labelName],
        color: "#219"
      }, {
        tag: [ik.j.literal, ik.j.inserted],
        color: "#164"
      }, {
        tag: [ik.j.string, ik.j.deleted],
        color: "#a11"
      }, {
        tag: [ik.j.regexp, ik.j.escape, ik.j.special(ik.j.string)],
        color: "#e40"
      }, {
        tag: ik.j.definition(ik.j.variableName),
        color: "#00f"
      }, {
        tag: ik.j.local(ik.j.variableName),
        color: "#30a"
      }, {
        tag: [ik.j.typeName, ik.j.namespace],
        color: "#085"
      }, {
        tag: ik.j.className,
        color: "#167"
      }, {
        tag: [ik.j.special(ik.j.variableName), ik.j.macroName],
        color: "#256"
      }, {
        tag: ik.j.definition(ik.j.propertyName),
        color: "#00c"
      }, {
        tag: ik.j.comment,
        color: "#940"
      }, {
        tag: ik.j.invalid,
        color: "#f00"
      }]),
      ae = wk.j.baseTheme({
        "&.cm-focused .cm-matchingBracket": {
          backgroundColor: "#328c8252"
        },
        "&.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#bb555544"
        }
      }),
      qe = 1e4,
      be = "()[]{}",
      re = Tk.o.define({
        combine: kk => (0, Tk.R)(kk, {
          afterCursor: !0,
          brackets: be,
          maxScanDistance: qe,
          renderMatch: Le
        })
      }),
      Me = wk.c.mark({
        class: "cm-matchingBracket"
      }),
      je = wk.c.mark({
        class: "cm-nonmatchingBracket"
      });

    function Le(kk) {
      let ek = [],
        Ck = kk.matched ? Me : je;
      return ek.push(Ck.range(kk.start.from, kk.start.to)), kk.end && ek.push(Ck.range(kk.end.from, kk.end.to)), ek
    }

    function ze(kk) {
      let ek = [],
        Ck = kk.facet(re);
      for (let Xk of kk.selection.Ld) {
        if (!Xk.empty) continue;
        let Sk = te(kk, Xk.head, -1, Ck) || Xk.head > 0 && te(kk, Xk.head - 1, 1, Ck) || Ck.afterCursor && (te(kk, Xk.head, 1, Ck) || Xk.head < kk.doc.length && te(kk, Xk.head + 1, -1, Ck));
        Sk && (ek = ek.concat(Ck.renderMatch(Sk, kk)))
      }
      return wk.c.set(ek, !0)
    }
    const he = [wk.m.fromClass(class {
      constructor(kk) {
        this.paused = !1, this.xe = ze(kk.state)
      }
      update(kk) {
        (kk.docChanged || kk.selectionSet || this.paused) && (kk.view.composing ? (this.xe = this.xe.map(kk.changes), this.paused = !0) : (this.xe = ze(kk.state), this.paused = !1))
      }
    }, {
      xe: kk => kk.xe
    }), ae];

    function De() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [re.of(kk), he]
    }
    const Ee = new Sk.h;

    function se(kk, ek, Ck) {
      let Xk = kk.prop(ek < 0 ? Sk.h.openedBy : Sk.h.closedBy);
      if (Xk) return Xk;
      if (1 == kk.name.length) {
        let Xk = Ck.indexOf(kk.name);
        if (Xk > -1 && Xk % 2 == (ek < 0 ? 1 : 0)) return [Ck[Xk + ek]]
      }
      return null
    }

    function Ie(kk) {
      let ek = kk.type.prop(Ee);
      return ek ? ek(kk.node) : kk
    }

    function te(kk, ek, Ck) {
      let Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        Sk = Xk.maxScanDistance || qe,
        Tk = Xk.brackets || be,
        wk = Jk(kk),
        ik = wk.resolveInner(ek, Ck);
      for (let Gk = ik; Gk; Gk = Gk.parent) {
        let Xk = se(Gk.type, Ck, Tk);
        if (Xk && Gk.from < Gk.to) {
          let Sk = Ie(Gk);
          if (Sk && (Ck > 0 ? ek >= Sk.from && ek < Sk.to : ek > Sk.from && ek <= Sk.to)) return We(kk, ek, Ck, Gk, Sk, Xk, Tk)
        }
      }
      return function(kk, ek, Ck, Xk, Sk, Tk, wk) {
        if (Ck < 0 ? !ek : ek == kk.doc.length) return null;
        let ik = Ck < 0 ? kk.sliceDoc(ek - 1, ek) : kk.sliceDoc(ek, ek + 1),
          Gk = wk.indexOf(ik);
        if (Gk < 0 || Gk % 2 == 0 != Ck > 0) return null;
        let Vk = {
            from: Ck < 0 ? ek - 1 : ek,
            to: Ck > 0 ? ek + 1 : ek
          },
          Yk = kk.doc.iterRange(ek, Ck > 0 ? kk.doc.length : 0),
          dk = 0;
        for (let uk = 0; !Yk.next().done && uk <= Tk;) {
          let kk = Yk.value;
          Ck < 0 && (uk += kk.length);
          let Tk = ek + uk * Ck;
          for (let ek = Ck > 0 ? 0 : kk.length - 1, ik = Ck > 0 ? kk.length : -1; ek != ik; ek += Ck) {
            let ik = wk.indexOf(kk[ek]);
            if (!(ik < 0 || Xk.resolveInner(Tk + ek, 1).type != Sk))
              if (ik % 2 == 0 == Ck > 0) dk++;
              else {
                if (1 == dk) return {
                  start: Vk,
                  end: {
                    from: Tk + ek,
                    to: Tk + ek + 1
                  },
                  matched: ik >> 1 == Gk >> 1
                };
                dk--
              }
          }
          Ck > 0 && (uk += kk.length)
        }
        return Yk.done ? {
          start: Vk,
          matched: !1
        } : null
      }(kk, ek, Ck, wk, ik.type, Sk, Tk)
    }

    function We(kk, ek, Ck, Xk, Sk, Tk, wk) {
      let ik = Xk.parent,
        Gk = {
          from: Sk.from,
          to: Sk.to
        },
        Vk = 0,
        Yk = null === ik || void 0 === ik ? void 0 : ik.cursor();
      if (Yk && (Ck < 0 ? Yk.childBefore(Xk.from) : Yk.childAfter(Xk.to)))
        do {
          if (Ck < 0 ? Yk.to <= Xk.from : Yk.from >= Xk.to) {
            if (0 == Vk && Tk.indexOf(Yk.type.name) > -1 && Yk.from < Yk.to) {
              let kk = Ie(Yk);
              return {
                start: Gk,
                end: kk ? {
                  from: kk.from,
                  to: kk.to
                } : void 0,
                matched: !0
              }
            }
            if (se(Yk.type, Ck, wk)) Vk++;
            else if (se(Yk.type, -Ck, wk)) {
              if (0 == Vk) {
                let kk = Ie(Yk);
                return {
                  start: Gk,
                  end: kk && kk.from < kk.to ? {
                    from: kk.from,
                    to: kk.to
                  } : void 0,
                  matched: !1
                }
              }
              Vk--
            }
          }
        } while (Ck < 0 ? Yk.prevSibling() : Yk.nextSibling());
      return {
        start: Gk,
        matched: !1
      }
    }
    const He = Object.create(null),
      ve = [Sk.n.none],
      me = [],
      Oe = Object.create(null),
      ge = Object.create(null);
    for (let [Fe, kC] of [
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
      ]) ge[Fe] = Be(He, kC);

    function Ne(kk, ek) {
      me.indexOf(kk) > -1 || (me.push(kk), console.warn(ek))
    }

    function Be(kk, ek) {
      let Ck = [];
      for (let Sk of ek.split(" ")) {
        let ek = [];
        for (let Ck of Sk.split(".")) {
          let Xk = kk[Ck] || ik.j[Ck];
          Xk ? "function" == typeof Xk ? ek.length ? ek = ek.map(Xk) : Ne(Ck, `Modifier ${Ck} used at start of tag`) : ek.length ? Ne(Ck, `Tag ${Ck} used as modifier`) : ek = Array.isArray(Xk) ? Xk : [Xk] : Ne(Ck, `Unknown highlighting tag ${Ck}`)
        }
        for (let kk of ek) Ck.push(kk)
      }
      if (!Ck.length) return 0;
      let Xk = ek.replace(/ /g, "_"),
        Tk = Xk + " " + Ck.map((kk => kk.id)),
        wk = Oe[Tk];
      if (wk) return wk.id;
      let Gk = Oe[Tk] = Sk.n.define({
        id: ve.length,
        name: Xk,
        props: [(0, ik.f)({
          [Xk]: Ck
        })]
      });
      return ve.push(Gk), Gk.id
    }
    wk.f.RTL, wk.f.LTR
  },
  55420: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Ak,
      g: () => lk
    });
    var Xk = Ck(55372),
      Sk = Ck(55367),
      Tk = Ck(55383);
    class wk {
      constructor(kk, ek, Ck) {
        this.from = kk, this.to = ek, this.diagnostic = Ck
      }
    }
    class ik {
      constructor(kk, ek, Ck) {
        this.diagnostics = kk, this.panel = ek, this.selected = Ck
      }
      static init(kk, ek, Ck) {
        let Tk = Ck.facet(Uk).markerFilter;
        Tk && (kk = Tk(kk, Ck));
        let wk = kk.slice().sort(((kk, ek) => kk.from - ek.from || kk.to - ek.to)),
          Vk = new Sk.w,
          Yk = [],
          dk = 0,
          uk = Ck.doc.iter(),
          Kk = 0,
          Qk = Ck.doc.length;
        for (let Sk = 0;;) {
          let kk, ek, Ck = Sk == wk.length ? null : wk[Sk];
          if (!Ck && !Yk.length) break;
          if (Yk.length) kk = dk, ek = Yk.reduce(((kk, ek) => Math.min(kk, ek.to)), Ck && Ck.from > kk ? Ck.from : 1e8);
          else {
            if (kk = Ck.from, kk > Qk) break;
            ek = Ck.to, Yk.push(Ck), Sk++
          }
          for (; Sk < wk.length;) {
            let Ck = wk[Sk];
            if (Ck.from != kk || !(Ck.to > Ck.from || Ck.to == kk)) {
              ek = Math.min(Ck.from, ek);
              break
            }
            Yk.push(Ck), Sk++, ek = Math.min(Ck.to, ek)
          }
          ek = Math.min(ek, Qk);
          let Tk = !1;
          if (Yk.some((Ck => Ck.from == kk && (Ck.to == ek || ek == Qk))) && (Tk = kk == ek, !Tk && ek - kk < 10)) {
            let Ck = kk - (Kk + uk.value.length);
            Ck > 0 && (uk.next(Ck), Kk = kk);
            for (let Xk = kk;;) {
              if (Xk >= ek) {
                Tk = !0;
                break
              }
              if (!uk.lineBreak && Kk + uk.value.length > Xk) break;
              Xk = Kk + uk.value.length, Kk += uk.value.length, uk.next()
            }
          }
          let ik = jk(Yk);
          if (Tk) Vk.add(kk, kk, Xk.c.widget({
            widget: new fk(ik),
            diagnostics: Yk.slice()
          }));
          else {
            let Ck = Yk.reduce(((kk, ek) => ek.markClass ? kk + " " + ek.markClass : kk), "");
            Vk.add(kk, ek, Xk.c.mark({
              class: "cm-lintRange cm-lintRange-" + ik + Ck,
              diagnostics: Yk.slice(),
              inclusiveEnd: Yk.some((kk => kk.to > ek))
            }))
          }
          if (dk = ek, dk == Qk) break;
          for (let Xk = 0; Xk < Yk.length; Xk++) Yk[Xk].to <= dk && Yk.splice(Xk--, 1)
        }
        let Jk = Vk.finish();
        return new ik(Jk, ek, Gk(Jk))
      }
    }

    function Gk(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        Xk = null;
      return kk.between(Ck, 1e9, ((kk, Ck, Sk) => {
        let {
          spec: Tk
        } = Sk;
        if (!(ek && Tk.diagnostics.indexOf(ek) < 0))
          if (Xk) {
            if (Tk.diagnostics.indexOf(Xk.diagnostic) < 0) return !1;
            Xk = new wk(Xk.from, Ck, Xk.diagnostic)
          } else Xk = new wk(kk, Ck, ek || Tk.diagnostics[0])
      })), Xk
    }

    function Vk(kk, ek) {
      let Ck = ek.pos,
        Xk = ek.end || Ck,
        Sk = kk.state.facet(Uk).hideOn(kk, Ck, Xk);
      if (null != Sk) return Sk;
      let Tk = kk.startState.doc.lineAt(ek.pos);
      return !(!kk.effects.some((kk => kk.is(dk))) && !kk.changes.touchesRange(Tk.from, Math.max(Tk.to, Xk)))
    }

    function Yk(kk, ek) {
      return kk.field(Qk, !1) ? ek : ek.concat(Sk.C.appendConfig.of(Lk))
    }
    const dk = Sk.C.define(),
      uk = Sk.C.define(),
      Kk = Sk.C.define(),
      Qk = Sk.D.define({
        create: () => new ik(Xk.c.none, null, null),
        update(kk, ek) {
          if (ek.docChanged && kk.diagnostics.size) {
            let Ck = kk.diagnostics.map(ek.changes),
              Xk = null,
              Sk = kk.panel;
            if (kk.selected) {
              let Sk = ek.changes.mapPos(kk.selected.from, 1);
              Xk = Gk(Ck, kk.selected.diagnostic, Sk) || Gk(Ck, null, Sk)
            }!Ck.size && Sk && ek.state.facet(Uk).autoPanel && (Sk = null), kk = new ik(Ck, Sk, Xk)
          }
          for (let Ck of ek.effects)
            if (Ck.is(dk)) {
              let Xk = ek.state.facet(Uk).autoPanel ? Ck.value.length ? ak.open : null : kk.panel;
              kk = ik.init(Ck.value, Xk, ek.state)
            } else Ck.is(uk) ? kk = new ik(kk.diagnostics, Ck.value ? ak.open : null, kk.selected) : Ck.is(Kk) && (kk = new ik(kk.diagnostics, kk.panel, Ck.value));
          return kk
        },
        provide: kk => [Xk.gb.from(kk, (kk => kk.panel)), Xk.j.xe.from(kk, (kk => kk.diagnostics))]
      });
    const Jk = Xk.c.mark({
      class: "cm-lintRange cm-lintRange-active"
    });

    function Pk(kk, ek, Ck) {
      let Xk, {
          diagnostics: Sk
        } = kk.state.field(Qk),
        Tk = -1,
        wk = -1;
      Sk.between(ek - (Ck < 0 ? 1 : 0), ek + (Ck > 0 ? 1 : 0), ((kk, Sk, ik) => {
        let {
          spec: Gk
        } = ik;
        if (ek >= kk && ek <= Sk && (kk == Sk || (ek > kk || Ck > 0) && (ek < Sk || Ck < 0))) return Xk = Gk.diagnostics, Tk = kk, wk = Sk, !1
      }));
      let ik = kk.state.facet(Uk).tooltipFilter;
      return Xk && ik && (Xk = ik(Xk, kk.state)), Xk ? {
        pos: Tk,
        end: wk,
        above: kk.state.doc.lineAt(Tk).to < wk,
        create: () => ({
          dom: xk(kk, Xk)
        })
      } : null
    }

    function xk(kk, ek) {
      return (0, Tk.c)("ul", {
        class: "cm-tooltip-lint"
      }, ek.map((ek => nk(kk, ek, !1))))
    }
    const ck = kk => {
        let ek = kk.state.field(Qk, !1);
        return !(!ek || !ek.panel) && (kk.dispatch({
          effects: uk.of(!1)
        }), !0)
      },
      Ak = [{
        key: "Mod-Shift-m",
        run: kk => {
          let ek = kk.state.field(Qk, !1);
          ek && ek.panel || kk.dispatch({
            effects: Yk(kk.state, [uk.of(!0)])
          });
          let Ck = (0, Xk.B)(kk, ak.open);
          return Ck && Ck.dom.querySelector(".cm-panel-lint ul").focus(), !0
        },
        preventDefault: !0
      }, {
        key: "F8",
        run: kk => {
          let ek = kk.state.field(Qk, !1);
          if (!ek) return !1;
          let Ck = kk.state.selection.main,
            Xk = Gk(ek.diagnostics, null, Ck.to + 1);
          return !(!Xk && (Xk = Gk(ek.diagnostics, null, 0), !Xk || Xk.from == Ck.from && Xk.to == Ck.to)) && (kk.dispatch({
            selection: {
              anchor: Xk.from,
              head: Xk.to
            },
            scrollIntoView: !0
          }), !0)
        }
      }],
      yk = Xk.m.fromClass(class {
        constructor(kk) {
          this.view = kk, this.timeout = -1, this.set = !0;
          let {
            delay: ek
          } = kk.state.facet(Uk);
          this.lintTime = Date.now() + ek, this.run = this.run.bind(this), this.timeout = setTimeout(this.run, ek)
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
              sources: ek
            } = kk.facet(Uk);
            ek.length && function(kk, ek, Ck) {
              let Xk = [],
                Sk = -1;
              for (let Tk of kk) Tk.then((Ck => {
                Xk.push(Ck), clearTimeout(Sk), Xk.length == kk.length ? ek(Xk) : Sk = setTimeout((() => ek(Xk)), 200)
              }), Ck)
            }(ek.map((kk => Promise.resolve(kk(this.view)))), (ek => {
              this.view.state.doc == kk.doc && this.view.dispatch(function(kk, ek) {
                return {
                  effects: Yk(kk, [dk.of(ek)])
                }
              }(this.view.state, ek.reduce(((kk, ek) => kk.concat(ek)))))
            }), (kk => {
              (0, Xk.U)(this.view.state, kk)
            }))
          }
        }
        update(kk) {
          let ek = kk.state.facet(Uk);
          (kk.docChanged || ek != kk.startState.facet(Uk) || ek.needsRefresh && ek.needsRefresh(kk)) && (this.lintTime = Date.now() + ek.delay, this.set || (this.set = !0, this.timeout = setTimeout(this.run, ek.delay)))
        }
        force() {
          this.set && (this.lintTime = Date.now(), this.run())
        }
        destroy() {
          clearTimeout(this.timeout)
        }
      });
    const Uk = Sk.o.define({
      combine: kk => ({
        sources: kk.map((kk => kk.source)).filter((kk => null != kk)),
        ...(0, Sk.R)(kk.map((kk => kk.config)), {
          delay: 750,
          markerFilter: null,
          tooltipFilter: null,
          needsRefresh: null,
          hideOn: () => null
        }, {
          delay: Math.max,
          markerFilter: Rk,
          tooltipFilter: Rk,
          needsRefresh: (kk, ek) => kk ? ek ? Ck => kk(Ck) || ek(Ck) : kk : ek,
          hideOn: (kk, ek) => kk ? ek ? (Ck, Xk, Sk) => kk(Ck, Xk, Sk) || ek(Ck, Xk, Sk) : kk : ek,
          autoPanel: (kk, ek) => kk || ek
        })
      })
    });

    function Rk(kk, ek) {
      return kk ? ek ? (Ck, Xk) => ek(kk(Ck, Xk), Xk) : kk : ek
    }

    function lk(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return [Uk.of({
        source: kk,
        config: ek
      }), yk, Lk]
    }

    function pk(kk) {
      let ek = [];
      if (kk) kk: for (let {
          name: Ck
        }
        of kk) {
        for (let kk = 0; kk < Ck.length; kk++) {
          let Xk = Ck[kk];
          if (/[a-zA-Z]/.test(Xk) && !ek.some((kk => kk.toLowerCase() == Xk.toLowerCase()))) {
            ek.push(Xk);
            continue kk
          }
        }
        ek.push("")
      }
      return ek
    }

    function nk(kk, ek, Ck) {
      var Xk;
      let Sk = Ck ? pk(ek.actions) : [];
      return (0, Tk.c)("li", {
        class: "cm-diagnostic cm-diagnostic-" + ek.severity
      }, (0, Tk.c)("span", {
        class: "cm-diagnosticText"
      }, ek.renderMessage ? ek.renderMessage(kk) : ek.message), null === (Xk = ek.actions) || void 0 === Xk ? void 0 : Xk.map(((Ck, Xk) => {
        let wk = !1,
          ik = Xk => {
            if (Xk.preventDefault(), wk) return;
            wk = !0;
            let Sk = Gk(kk.state.field(Qk).diagnostics, ek);
            Sk && Ck.apply(kk, Sk.from, Sk.to)
          },
          {
            name: Vk
          } = Ck,
          Yk = Sk[Xk] ? Vk.indexOf(Sk[Xk]) : -1,
          dk = Yk < 0 ? Vk : [Vk.slice(0, Yk), (0, Tk.c)("u", Vk.slice(Yk, Yk + 1)), Vk.slice(Yk + 1)],
          uk = Ck.markClass ? " " + Ck.markClass : "";
        return (0, Tk.c)("button", {
          type: "button",
          class: "cm-diagnosticAction" + uk,
          onclick: ik,
          onmousedown: ik,
          "aria-label": ` Action: ${Vk}${Yk<0?"":` (access key "${Sk[Xk]})"`}.`
        }, dk)
      })), ek.source && (0, Tk.c)("div", {
        class: "cm-diagnosticSource"
      }, ek.source))
    }
    class fk extends Xk.p {
      constructor(kk) {
        super(), this.sev = kk
      }
      eq(kk) {
        return kk.sev == this.sev
      }
      toDOM() {
        return (0, Tk.c)("span", {
          class: "cm-lintPoint cm-lintPoint-" + this.sev
        })
      }
    }
    class Zk {
      constructor(kk, ek) {
        this.diagnostic = ek, this.id = "item_" + Math.floor(4294967295 * Math.random()).toString(16), this.dom = nk(kk, ek, !0), this.dom.id = this.id, this.dom.setAttribute("role", "option")
      }
    }
    class ak {
      constructor(kk) {
        this.view = kk, this.items = [];
        this.list = (0, Tk.c)("ul", {
          tabIndex: 0,
          role: "listbox",
          "aria-label": this.view.state.phrase("Diagnostics"),
          onkeydown: ek => {
            if (!(ek.ctrlKey || ek.altKey || ek.metaKey)) {
              if (27 == ek.keyCode) ck(this.view), this.view.focus();
              else if (38 == ek.keyCode || 33 == ek.keyCode) this.moveSelection((this.selectedIndex - 1 + this.items.length) % this.items.length);
              else if (40 == ek.keyCode || 34 == ek.keyCode) this.moveSelection((this.selectedIndex + 1) % this.items.length);
              else if (36 == ek.keyCode) this.moveSelection(0);
              else if (35 == ek.keyCode) this.moveSelection(this.items.length - 1);
              else if (13 == ek.keyCode) this.view.focus();
              else {
                if (!(ek.keyCode >= 65 && ek.keyCode <= 90 && this.selectedIndex >= 0)) return;
                {
                  let {
                    diagnostic: Ck
                  } = this.items[this.selectedIndex], Xk = pk(Ck.actions);
                  for (let Sk = 0; Sk < Xk.length; Sk++)
                    if (Xk[Sk].toUpperCase().charCodeAt(0) == ek.keyCode) {
                      let ek = Gk(this.view.state.field(Qk).diagnostics, Ck);
                      ek && Ck.actions[Sk].apply(kk, ek.from, ek.to)
                    }
                }
              }
              ek.preventDefault()
            }
          },
          onclick: kk => {
            for (let ek = 0; ek < this.items.length; ek++) this.items[ek].dom.contains(kk.target) && this.moveSelection(ek)
          }
        }), this.dom = (0, Tk.c)("div", {
          class: "cm-panel-lint"
        }, this.list, (0, Tk.c)("button", {
          type: "button",
          name: "close",
          "aria-label": this.view.state.phrase("close"),
          onclick: () => ck(this.view)
        }, "\xd7")), this.update()
      }
      get selectedIndex() {
        let kk = this.view.state.field(Qk).selected;
        if (!kk) return -1;
        for (let ek = 0; ek < this.items.length; ek++)
          if (this.items[ek].diagnostic == kk.diagnostic) return ek;
        return -1
      }
      update() {
        let {
          diagnostics: kk,
          selected: ek
        } = this.view.state.field(Qk), Ck = 0, Xk = !1, Sk = null, Tk = new Set;
        for (kk.between(0, this.view.state.doc.length, ((kk, wk, ik) => {
            let {
              spec: Gk
            } = ik;
            for (let Vk of Gk.diagnostics) {
              if (Tk.has(Vk)) continue;
              Tk.add(Vk);
              let kk, wk = -1;
              for (let ek = Ck; ek < this.items.length; ek++)
                if (this.items[ek].diagnostic == Vk) {
                  wk = ek;
                  break
                } wk < 0 ? (kk = new Zk(this.view, Vk), this.items.splice(Ck, 0, kk), Xk = !0) : (kk = this.items[wk], wk > Ck && (this.items.splice(Ck, wk - Ck), Xk = !0)), ek && kk.diagnostic == ek.diagnostic ? kk.dom.hasAttribute("aria-selected") || (kk.dom.setAttribute("aria-selected", "true"), Sk = kk) : kk.dom.hasAttribute("aria-selected") && kk.dom.removeAttribute("aria-selected"), Ck++
            }
          })); Ck < this.items.length && !(1 == this.items.length && this.items[0].diagnostic.from < 0);) Xk = !0, this.items.pop();
        0 == this.items.length && (this.items.push(new Zk(this.view, {
          from: -1,
          to: -1,
          severity: "info",
          message: this.view.state.phrase("No diagnostics")
        })), Xk = !0), Sk ? (this.list.setAttribute("aria-activedescendant", Sk.id), this.view.requestMeasure({
          key: this,
          read: () => ({
            sel: Sk.dom.getBoundingClientRect(),
            panel: this.list.getBoundingClientRect()
          }),
          write: kk => {
            let {
              sel: ek,
              panel: Ck
            } = kk, Xk = Ck.height / this.list.offsetHeight;
            ek.top < Ck.top ? this.list.scrollTop -= (Ck.top - ek.top) / Xk : ek.bottom > Ck.bottom && (this.list.scrollTop += (ek.bottom - Ck.bottom) / Xk)
          }
        })) : this.selectedIndex < 0 && this.list.removeAttribute("aria-activedescendant"), Xk && this.sync()
      }
      sync() {
        let kk = this.list.firstChild;

        function ek() {
          let ek = kk;
          kk = ek.nextSibling, ek.remove()
        }
        for (let Ck of this.items)
          if (Ck.dom.parentNode == this.list) {
            for (; kk != Ck.dom;) ek();
            kk = Ck.dom.nextSibling
          } else this.list.insertBefore(Ck.dom, kk);
        for (; kk;) ek()
      }
      moveSelection(kk) {
        if (this.selectedIndex < 0) return;
        let ek = Gk(this.view.state.field(Qk).diagnostics, this.items[kk].diagnostic);
        ek && this.view.dispatch({
          selection: {
            anchor: ek.from,
            head: ek.to
          },
          scrollIntoView: !0,
          effects: Kk.of(ek)
        })
      }
      static open(kk) {
        return new ak(kk)
      }
    }

    function qk(kk) {
      return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${arguments.length>1&&void 0!==arguments[1]?arguments[1]:'viewBox="0 0 40 40"'}>${encodeURIComponent(kk)}</svg>')`
    }

    function bk(kk) {
      return qk(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${kk}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"')
    }
    const rk = Xk.j.baseTheme({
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
        backgroundImage: bk("#d11")
      },
      ".cm-lintRange-warning": {
        backgroundImage: bk("orange")
      },
      ".cm-lintRange-info": {
        backgroundImage: bk("#999")
      },
      ".cm-lintRange-hint": {
        backgroundImage: bk("#66d")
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

    function Mk(kk) {
      return "error" == kk ? 4 : "warning" == kk ? 3 : "info" == kk ? 2 : 1
    }

    function jk(kk) {
      let ek = "hint",
        Ck = 1;
      for (let Xk of kk) {
        let kk = Mk(Xk.severity);
        kk > Ck && (Ck = kk, ek = Xk.severity)
      }
      return ek
    }
    Xk.k;
    const Lk = [Qk, Xk.j.xe.compute([Qk], (kk => {
      let {
        selected: ek,
        panel: Ck
      } = kk.field(Qk);
      return ek && Ck && ek.from != ek.to ? Xk.c.set([Jk.range(ek.from, ek.to)]) : Xk.c.none
    })), (0, Xk.O)(Pk, {
      hideOn: Vk
    }), rk]
  },
  55417: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Fk,
      g: () => xk,
      j: () => ke
    });
    var Xk = Ck(55372),
      Sk = Ck(55367),
      Tk = Ck(55383);
    const wk = "function" == typeof String.prototype.normalize ? kk => kk.normalize("NFKD") : kk => kk;
    class ik {
      constructor(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : kk.length,
          Sk = arguments.length > 4 ? arguments[4] : void 0,
          Tk = arguments.length > 5 ? arguments[5] : void 0;
        this.test = Tk, this.value = {
          from: 0,
          to: 0
        }, this.done = !1, this.matches = [], this.buffer = "", this.bufferPos = 0, this.iter = kk.iterRange(Ck, Xk), this.bufferStart = Ck, this.normalize = Sk ? kk => Sk(wk(kk)) : wk, this.query = this.normalize(ek)
      }
      peek() {
        if (this.bufferPos == this.buffer.length) {
          if (this.bufferStart += this.buffer.length, this.iter.next(), this.iter.done) return -1;
          this.bufferPos = 0, this.buffer = this.iter.value
        }
        return (0, Sk.N)(this.buffer, this.bufferPos)
      }
      next() {
        for (; this.matches.length;) this.matches.pop();
        return this.nextOverlapping()
      }
      nextOverlapping() {
        for (;;) {
          let kk = this.peek();
          if (kk < 0) return this.done = !0, this;
          let ek = (0, Sk.Y)(kk),
            Ck = this.bufferStart + this.bufferPos;
          this.bufferPos += (0, Sk.Q)(kk);
          let Xk = this.normalize(ek);
          if (Xk.length)
            for (let Sk = 0, Tk = Ck;; Sk++) {
              let kk = Xk.charCodeAt(Sk),
                wk = this.match(kk, Tk, this.bufferPos + this.bufferStart);
              if (Sk == Xk.length - 1) {
                if (wk) return this.value = wk, this;
                break
              }
              Tk == Ck && Sk < ek.length && ek.charCodeAt(Sk) == kk && Tk++
            }
        }
      }
      match(kk, ek, Ck) {
        let Xk = null;
        for (let Sk = 0; Sk < this.matches.length; Sk += 2) {
          let ek = this.matches[Sk],
            Tk = !1;
          this.query.charCodeAt(ek) == kk && (ek == this.query.length - 1 ? Xk = {
            from: this.matches[Sk + 1],
            to: Ck
          } : (this.matches[Sk]++, Tk = !0)), Tk || (this.matches.splice(Sk, 2), Sk -= 2)
        }
        return this.query.charCodeAt(0) == kk && (1 == this.query.length ? Xk = {
          from: ek,
          to: Ck
        } : this.matches.push(1, ek)), Xk && this.test && !this.test(Xk.from, Xk.to, this.buffer, this.bufferStart) && (Xk = null), Xk
      }
    }
    "undefined" != typeof Symbol && (ik.prototype[Symbol.iterator] = function() {
      return this
    });
    const Gk = {
        from: -1,
        to: -1,
        match: /.*/.exec("")
      },
      Vk = "gm" + (null == /x/.unicode ? "" : "u");
    class Yk {
      constructor(kk, ek, Ck) {
        let Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Sk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : kk.length;
        if (this.text = kk, this.to = Sk, this.curLine = "", this.done = !1, this.value = Gk, /\\[sWDnr]|\n|\r|\[\^/.test(ek)) return new Kk(kk, ek, Ck, Xk, Sk);
        this.re = new RegExp(ek, Vk + ((null === Ck || void 0 === Ck ? void 0 : Ck.ignoreCase) ? "i" : "")), this.test = null === Ck || void 0 === Ck ? void 0 : Ck.test, this.iter = kk.iter();
        let Tk = kk.lineAt(Xk);
        this.curLineStart = Tk.from, this.matchPos = Qk(kk, Xk), this.getLine(this.curLineStart)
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
          let ek = this.matchPos <= this.to && this.re.exec(this.curLine);
          if (ek) {
            let Ck = this.curLineStart + ek.index,
              Xk = Ck + ek[0].length;
            if (this.matchPos = Qk(this.text, Xk + (Ck == Xk ? 1 : 0)), Ck == this.curLineStart + this.curLine.length && this.nextLine(), (Ck < Xk || Ck > this.value.to) && (!this.test || this.test(Ck, Xk, ek))) return this.value = {
              from: Ck,
              to: Xk,
              match: ek
            }, this;
            kk = this.matchPos - this.curLineStart
          } else {
            if (!(this.curLineStart + this.curLine.length < this.to)) return this.done = !0, this;
            this.nextLine(), kk = 0
          }
        }
      }
    }
    const dk = new WeakMap;
    class uk {
      constructor(kk, ek) {
        this.from = kk, this.text = ek
      }
      get to() {
        return this.from + this.text.length
      }
      static get(kk, ek, Ck) {
        let Xk = dk.get(kk);
        if (!Xk || Xk.from >= Ck || Xk.to <= ek) {
          let Xk = new uk(ek, kk.sliceString(ek, Ck));
          return dk.set(kk, Xk), Xk
        }
        if (Xk.from == ek && Xk.to == Ck) return Xk;
        let {
          text: Sk,
          from: Tk
        } = Xk;
        return Tk > ek && (Sk = kk.sliceString(ek, Tk) + Sk, Tk = ek), Xk.to < Ck && (Sk += kk.sliceString(Xk.to, Ck)), dk.set(kk, new uk(Tk, Sk)), new uk(ek, Sk.slice(ek - Tk, Ck - Tk))
      }
    }
    class Kk {
      constructor(kk, ek, Ck, Xk, Sk) {
        this.text = kk, this.to = Sk, this.done = !1, this.value = Gk, this.matchPos = Qk(kk, Xk), this.re = new RegExp(ek, Vk + ((null === Ck || void 0 === Ck ? void 0 : Ck.ignoreCase) ? "i" : "")), this.test = null === Ck || void 0 === Ck ? void 0 : Ck.test, this.flat = uk.get(kk, Xk, this.chunkEnd(Xk + 5e3))
      }
      chunkEnd(kk) {
        return kk >= this.to ? this.to : this.text.lineAt(kk).to
      }
      next() {
        for (;;) {
          let kk = this.re.lastIndex = this.matchPos - this.flat.from,
            ek = this.re.exec(this.flat.text);
          if (ek && !ek[0] && ek.index == kk && (this.re.lastIndex = kk + 1, ek = this.re.exec(this.flat.text)), ek) {
            let kk = this.flat.from + ek.index,
              Ck = kk + ek[0].length;
            if ((this.flat.to >= this.to || ek.index + ek[0].length <= this.flat.text.length - 10) && (!this.test || this.test(kk, Ck, ek))) return this.value = {
              from: kk,
              to: Ck,
              match: ek
            }, this.matchPos = Qk(this.text, Ck + (kk == Ck ? 1 : 0)), this
          }
          if (this.flat.to == this.to) return this.done = !0, this;
          this.flat = uk.get(this.text, this.flat.from, this.chunkEnd(this.flat.from + 2 * this.flat.text.length))
        }
      }
    }

    function Qk(kk, ek) {
      if (ek >= kk.length) return ek;
      let Ck, Xk = kk.lineAt(ek);
      for (; ek < Xk.to && (Ck = Xk.text.charCodeAt(ek - Xk.from)) >= 56320 && Ck < 57344;) ek++;
      return ek
    }
    "undefined" != typeof Symbol && (Yk.prototype[Symbol.iterator] = Kk.prototype[Symbol.iterator] = function() {
      return this
    });
    const Jk = {
        highlightWordAroundCursor: !1,
        minSelectionLength: 1,
        maxMatches: 100,
        wholeWords: !1
      },
      Pk = Sk.o.define({
        combine: kk => (0, Sk.R)(kk, Jk, {
          highlightWordAroundCursor: (kk, ek) => kk || ek,
          minSelectionLength: Math.min,
          maxMatches: Math.min
        })
      });

    function xk(kk) {
      let ek = [Rk, Uk];
      return kk && ek.push(Pk.of(kk)), ek
    }
    const ck = Xk.c.mark({
        class: "cm-selectionMatch"
      }),
      Ak = Xk.c.mark({
        class: "cm-selectionMatch cm-selectionMatch-main"
      });

    function yk(kk, ek, Ck, Xk) {
      return (0 == Ck || kk(ek.sliceDoc(Ck - 1, Ck)) != Sk.h.Word) && (Xk == ek.doc.length || kk(ek.sliceDoc(Xk, Xk + 1)) != Sk.h.Word)
    }
    const Uk = Xk.m.fromClass(class {
        constructor(kk) {
          this.xe = this.getDeco(kk)
        }
        update(kk) {
          (kk.selectionSet || kk.docChanged || kk.viewportChanged) && (this.xe = this.getDeco(kk.view))
        }
        getDeco(kk) {
          let ek = kk.state.facet(Pk),
            {
              state: Ck
            } = kk,
            Tk = Ck.selection;
          if (Tk.Ld.length > 1) return Xk.c.none;
          let wk, Gk = Tk.main,
            Vk = null;
          if (Gk.empty) {
            if (!ek.highlightWordAroundCursor) return Xk.c.none;
            let kk = Ck.wordAt(Gk.head);
            if (!kk) return Xk.c.none;
            Vk = Ck.charCategorizer(Gk.head), wk = Ck.sliceDoc(kk.from, kk.to)
          } else {
            let kk = Gk.to - Gk.from;
            if (kk < ek.minSelectionLength || kk > 200) return Xk.c.none;
            if (ek.wholeWords) {
              if (wk = Ck.sliceDoc(Gk.from, Gk.to), Vk = Ck.charCategorizer(Gk.head), !yk(Vk, Ck, Gk.from, Gk.to) || ! function(kk, ek, Ck, Xk) {
                  return kk(ek.sliceDoc(Ck, Ck + 1)) == Sk.h.Word && kk(ek.sliceDoc(Xk - 1, Xk)) == Sk.h.Word
                }(Vk, Ck, Gk.from, Gk.to)) return Xk.c.none
            } else if (wk = Ck.sliceDoc(Gk.from, Gk.to), !wk) return Xk.c.none
          }
          let Yk = [];
          for (let Sk of kk.pCk) {
            let kk = new ik(Ck.doc, wk, Sk.from, Sk.to);
            for (; !kk.next().done;) {
              let {
                from: Sk,
                to: Tk
              } = kk.value;
              if ((!Vk || yk(Vk, Ck, Sk, Tk)) && (Gk.empty && Sk <= Gk.from && Tk >= Gk.to ? Yk.push(Ak.range(Sk, Tk)) : (Sk >= Gk.to || Tk <= Gk.from) && Yk.push(ck.range(Sk, Tk)), Yk.length > ek.maxMatches)) return Xk.c.none
            }
          }
          return Xk.c.set(Yk)
        }
      }, {
        xe: kk => kk.xe
      }),
      Rk = Xk.j.baseTheme({
        ".cm-selectionMatch": {
          backgroundColor: "#99ff7780"
        },
        ".cm-searchMatch .cm-selectionMatch": {
          backgroundColor: "transparent"
        }
      });
    const lk = Sk.o.define({
      combine: kk => (0, Sk.R)(kk, {
        top: !1,
        caseSensitive: !1,
        literal: !1,
        regexp: !1,
        wholeWord: !1,
        createPanel: kk => new ee(kk),
        scrollToMatch: kk => Xk.j.scrollIntoView(kk)
      })
    });
    class pk {
      constructor(kk) {
        this.search = kk.search, this.caseSensitive = !!kk.caseSensitive, this.literal = !!kk.literal, this.regexp = !!kk.regexp, this.replace = kk.replace || "", this.valid = !!this.search && (!this.regexp || function(kk) {
          try {
            return new RegExp(kk, Vk), !0
          } catch (ek) {
            return !1
          }
        }(this.search)), this.unquoted = this.unquote(this.search), this.wholeWord = !!kk.wholeWord, this.test = kk.test
      }
      unquote(kk) {
        return this.literal ? kk : kk.replace(/\\([nrt\\])/g, ((kk, ek) => "n" == ek ? "\n" : "r" == ek ? "\r" : "t" == ek ? "\t" : "\\"))
      }
      eq(kk) {
        return this.search == kk.search && this.replace == kk.replace && this.caseSensitive == kk.caseSensitive && this.regexp == kk.regexp && this.wholeWord == kk.wholeWord && this.test == kk.test
      }
      create() {
        return this.regexp ? new rk(this) : new Zk(this)
      }
      getCursor(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ck = arguments.length > 2 ? arguments[2] : void 0,
          Xk = kk.doc ? kk : Sk.n.create({
            doc: kk
          });
        return null == Ck && (Ck = Xk.doc.length), this.regexp ? ak(this, Xk, ek, Ck) : fk(this, Xk, ek, Ck)
      }
    }
    class nk {
      constructor(kk) {
        this.spec = kk
      }
    }

    function fk(kk, ek, Ck, Xk) {
      let Tk;
      var wk, Gk;
      return kk.wholeWord && (wk = ek.doc, Gk = ek.charCategorizer(ek.selection.main.head), Tk = (kk, ek, Ck, Xk) => ((Xk > kk || Xk + Ck.length < ek) && (Xk = Math.max(0, kk - 2), Ck = wk.sliceString(Xk, Math.min(wk.length, ek + 2))), (Gk(qk(Ck, kk - Xk)) != Sk.h.Word || Gk(bk(Ck, kk - Xk)) != Sk.h.Word) && (Gk(bk(Ck, ek - Xk)) != Sk.h.Word || Gk(qk(Ck, ek - Xk)) != Sk.h.Word))), kk.test && (Tk = function(kk, ek, Ck) {
        return (Xk, Sk, Tk, wk) => {
          if (Ck && !Ck(Xk, Sk, Tk, wk)) return !1;
          let ik = Xk >= wk && Sk <= wk + Tk.length ? Tk.slice(Xk - wk, Sk - wk) : ek.doc.sliceString(Xk, Sk);
          return kk(ik, ek, Xk, Sk)
        }
      }(kk.test, ek, Tk)), new ik(ek.doc, kk.unquoted, Ck, Xk, kk.caseSensitive ? void 0 : kk => kk.toLowerCase(), Tk)
    }
    class Zk extends nk {
      constructor(kk) {
        super(kk)
      }
      nextMatch(kk, ek, Ck) {
        let Xk = fk(this.spec, kk, Ck, kk.doc.length).nextOverlapping();
        if (Xk.done) {
          let Ck = Math.min(kk.doc.length, ek + this.spec.unquoted.length);
          Xk = fk(this.spec, kk, 0, Ck).nextOverlapping()
        }
        return Xk.done || Xk.value.from == ek && Xk.value.to == Ck ? null : Xk.value
      }
      prevMatchInRange(kk, ek, Ck) {
        for (let Xk = Ck;;) {
          let Ck = Math.max(ek, Xk - 1e4 - this.spec.unquoted.length),
            Sk = fk(this.spec, kk, Ck, Xk),
            Tk = null;
          for (; !Sk.nextOverlapping().done;) Tk = Sk.value;
          if (Tk) return Tk;
          if (Ck == ek) return null;
          Xk -= 1e4
        }
      }
      prevMatch(kk, ek, Ck) {
        let Xk = this.prevMatchInRange(kk, 0, ek);
        return Xk || (Xk = this.prevMatchInRange(kk, Math.max(0, Ck - this.spec.unquoted.length), kk.doc.length)), !Xk || Xk.from == ek && Xk.to == Ck ? null : Xk
      }
      getReplacement(kk) {
        return this.spec.unquote(this.spec.replace)
      }
      matchAll(kk, ek) {
        let Ck = fk(this.spec, kk, 0, kk.doc.length),
          Xk = [];
        for (; !Ck.next().done;) {
          if (Xk.length >= ek) return null;
          Xk.push(Ck.value)
        }
        return Xk
      }
      highlight(kk, ek, Ck, Xk) {
        let Sk = fk(this.spec, kk, Math.max(0, ek - this.spec.unquoted.length), Math.min(Ck + this.spec.unquoted.length, kk.doc.length));
        for (; !Sk.next().done;) Xk(Sk.value.from, Sk.value.to)
      }
    }

    function ak(kk, ek, Ck, Xk) {
      let Tk;
      var wk;
      return kk.wholeWord && (wk = ek.charCategorizer(ek.selection.main.head), Tk = (kk, ek, Ck) => !Ck[0].length || (wk(qk(Ck.input, Ck.index)) != Sk.h.Word || wk(bk(Ck.input, Ck.index)) != Sk.h.Word) && (wk(bk(Ck.input, Ck.index + Ck[0].length)) != Sk.h.Word || wk(qk(Ck.input, Ck.index + Ck[0].length)) != Sk.h.Word)), kk.test && (Tk = function(kk, ek, Ck) {
        return (Xk, Sk, Tk) => (!Ck || Ck(Xk, Sk, Tk)) && kk(Tk[0], ek, Xk, Sk)
      }(kk.test, ek, Tk)), new Yk(ek.doc, kk.search, {
        ignoreCase: !kk.caseSensitive,
        test: Tk
      }, Ck, Xk)
    }

    function qk(kk, ek) {
      return kk.slice((0, Sk.W)(kk, ek, !1), ek)
    }

    function bk(kk, ek) {
      return kk.slice(ek, (0, Sk.W)(kk, ek))
    }
    class rk extends nk {
      nextMatch(kk, ek, Ck) {
        let Xk = ak(this.spec, kk, Ck, kk.doc.length).next();
        return Xk.done && (Xk = ak(this.spec, kk, 0, ek).next()), Xk.done ? null : Xk.value
      }
      prevMatchInRange(kk, ek, Ck) {
        for (let Xk = 1;; Xk++) {
          let Sk = Math.max(ek, Ck - 1e4 * Xk),
            Tk = ak(this.spec, kk, Sk, Ck),
            wk = null;
          for (; !Tk.next().done;) wk = Tk.value;
          if (wk && (Sk == ek || wk.from > Sk + 10)) return wk;
          if (Sk == ek) return null
        }
      }
      prevMatch(kk, ek, Ck) {
        return this.prevMatchInRange(kk, 0, ek) || this.prevMatchInRange(kk, Ck, kk.doc.length)
      }
      getReplacement(kk) {
        return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g, ((ek, Ck) => {
          if ("&" == Ck) return kk.match[0];
          if ("$" == Ck) return "$";
          for (let Xk = Ck.length; Xk > 0; Xk--) {
            let ek = +Ck.slice(0, Xk);
            if (ek > 0 && ek < kk.match.length) return kk.match[ek] + Ck.slice(Xk)
          }
          return ek
        }))
      }
      matchAll(kk, ek) {
        let Ck = ak(this.spec, kk, 0, kk.doc.length),
          Xk = [];
        for (; !Ck.next().done;) {
          if (Xk.length >= ek) return null;
          Xk.push(Ck.value)
        }
        return Xk
      }
      highlight(kk, ek, Ck, Xk) {
        let Sk = ak(this.spec, kk, Math.max(0, ek - 250), Math.min(Ck + 250, kk.doc.length));
        for (; !Sk.next().done;) Xk(Sk.value.from, Sk.value.to)
      }
    }
    const Mk = Sk.C.define(),
      jk = Sk.C.define(),
      Lk = Sk.D.define({
        create: kk => new zk(Ok(kk).create(), null),
        update(kk, ek) {
          for (let Ck of ek.effects) Ck.is(Mk) ? kk = new zk(Ck.value.create(), kk.panel) : Ck.is(jk) && (kk = new zk(kk.query, Ck.value ? mk : null));
          return kk
        },
        provide: kk => Xk.gb.from(kk, (kk => kk.panel))
      });
    class zk {
      constructor(kk, ek) {
        this.query = kk, this.panel = ek
      }
    }
    const hk = Xk.c.mark({
        class: "cm-searchMatch"
      }),
      Dk = Xk.c.mark({
        class: "cm-searchMatch cm-searchMatch-selected"
      }),
      Ek = Xk.m.fromClass(class {
        constructor(kk) {
          this.view = kk, this.xe = this.highlight(kk.state.field(Lk))
        }
        update(kk) {
          let ek = kk.state.field(Lk);
          (ek != kk.startState.field(Lk) || kk.docChanged || kk.selectionSet || kk.viewportChanged) && (this.xe = this.highlight(ek))
        }
        highlight(kk) {
          let {
            query: ek,
            panel: Ck
          } = kk;
          if (!Ck || !ek.spec.valid) return Xk.c.none;
          let {
            view: Tk
          } = this, wk = new Sk.w;
          for (let Xk = 0, Sk = Tk.pCk, ik = Sk.length; Xk < ik; Xk++) {
            let {
              from: kk,
              to: Ck
            } = Sk[Xk];
            for (; Xk < ik - 1 && Ck > Sk[Xk + 1].from - 500;) Ck = Sk[++Xk].to;
            ek.highlight(Tk.state, kk, Ck, ((kk, ek) => {
              let Ck = Tk.state.selection.Ld.some((Ck => Ck.from == kk && Ck.to == ek));
              wk.add(kk, ek, Ck ? Dk : hk)
            }))
          }
          return wk.finish()
        }
      }, {
        xe: kk => kk.xe
      });

    function sk(kk) {
      return ek => {
        let Ck = ek.state.field(Lk, !1);
        return Ck && Ck.query.spec.valid ? kk(ek, Ck) : Bk(ek)
      }
    }
    const Ik = sk(((kk, ek) => {
        let {
          query: Ck
        } = ek, {
          to: Xk
        } = kk.state.selection.main, Tk = Ck.nextMatch(kk.state, Xk, Xk);
        if (!Tk) return !1;
        let wk = Sk.j.single(Tk.from, Tk.to),
          ik = kk.state.facet(lk);
        return kk.dispatch({
          selection: wk,
          effects: [oe(kk, Tk), ik.scrollToMatch(wk.main, kk)],
          userEvent: "select.search"
        }), Nk(kk), !0
      })),
      tk = sk(((kk, ek) => {
        let {
          query: Ck
        } = ek, {
          state: Xk
        } = kk, {
          from: Tk
        } = Xk.selection.main, wk = Ck.prevMatch(Xk, Tk, Tk);
        if (!wk) return !1;
        let ik = Sk.j.single(wk.from, wk.to),
          Gk = kk.state.facet(lk);
        return kk.dispatch({
          selection: ik,
          effects: [oe(kk, wk), Gk.scrollToMatch(ik.main, kk)],
          userEvent: "select.search"
        }), Nk(kk), !0
      })),
      Wk = sk(((kk, ek) => {
        let {
          query: Ck
        } = ek, Xk = Ck.matchAll(kk.state, 1e3);
        return !(!Xk || !Xk.length) && (kk.dispatch({
          selection: Sk.j.create(Xk.map((kk => Sk.j.range(kk.from, kk.to)))),
          userEvent: "select.search.matches"
        }), !0)
      })),
      Hk = sk(((kk, ek) => {
        let {
          query: Ck
        } = ek, {
          state: Tk
        } = kk, {
          from: wk,
          to: ik
        } = Tk.selection.main;
        if (Tk.readOnly) return !1;
        let Gk = Ck.nextMatch(Tk, wk, wk);
        if (!Gk) return !1;
        let Vk, Yk, dk = Gk,
          uk = [],
          Kk = [];
        dk.from == wk && dk.to == ik && (Yk = Tk.toText(Ck.getReplacement(dk)), uk.push({
          from: dk.from,
          to: dk.to,
          insert: Yk
        }), dk = Ck.nextMatch(Tk, dk.from, dk.to), Kk.push(Xk.j.announce.of(Tk.phrase("replaced match on line $", Tk.doc.lineAt(wk).number) + ".")));
        let Qk = kk.state.changes(uk);
        return dk && (Vk = Sk.j.single(dk.from, dk.to).map(Qk), Kk.push(oe(kk, dk)), Kk.push(Tk.facet(lk).scrollToMatch(Vk.main, kk))), kk.dispatch({
          changes: Qk,
          selection: Vk,
          effects: Kk,
          userEvent: "input.replace"
        }), !0
      })),
      vk = sk(((kk, ek) => {
        let {
          query: Ck
        } = ek;
        if (kk.state.readOnly) return !1;
        let Sk = Ck.matchAll(kk.state, 1e9).map((kk => {
          let {
            from: ek,
            to: Xk
          } = kk;
          return {
            from: ek,
            to: Xk,
            insert: Ck.getReplacement(kk)
          }
        }));
        if (!Sk.length) return !1;
        let Tk = kk.state.phrase("replaced $ matches", Sk.length) + ".";
        return kk.dispatch({
          changes: Sk,
          effects: Xk.j.announce.of(Tk),
          userEvent: "input.replace.all"
        }), !0
      }));

    function mk(kk) {
      return kk.state.facet(lk).createPanel(kk)
    }

    function Ok(kk, ek) {
      var Ck, Xk, Sk, Tk, wk;
      let ik = kk.selection.main,
        Gk = ik.empty || ik.to > ik.from + 100 ? "" : kk.sliceDoc(ik.from, ik.to);
      if (ek && !Gk) return ek;
      let Vk = kk.facet(lk);
      return new pk({
        search: (null !== (Ck = null === ek || void 0 === ek ? void 0 : ek.literal) && void 0 !== Ck ? Ck : Vk.literal) ? Gk : Gk.replace(/\n/g, "\\n"),
        caseSensitive: null !== (Xk = null === ek || void 0 === ek ? void 0 : ek.caseSensitive) && void 0 !== Xk ? Xk : Vk.caseSensitive,
        literal: null !== (Sk = null === ek || void 0 === ek ? void 0 : ek.literal) && void 0 !== Sk ? Sk : Vk.literal,
        regexp: null !== (Tk = null === ek || void 0 === ek ? void 0 : ek.regexp) && void 0 !== Tk ? Tk : Vk.regexp,
        wholeWord: null !== (wk = null === ek || void 0 === ek ? void 0 : ek.wholeWord) && void 0 !== wk ? wk : Vk.wholeWord
      })
    }

    function gk(kk) {
      let ek = (0, Xk.B)(kk, mk);
      return ek && ek.dom.querySelector("[main-field]")
    }

    function Nk(kk) {
      let ek = gk(kk);
      ek && ek == kk.root.activeElement && ek.select()
    }
    const Bk = kk => {
        let ek = kk.state.field(Lk, !1);
        if (ek && ek.panel) {
          let Ck = gk(kk);
          if (Ck && Ck != kk.root.activeElement) {
            let Xk = Ok(kk.state, ek.query.spec);
            Xk.valid && kk.dispatch({
              effects: Mk.of(Xk)
            }), Ck.focus(), Ck.select()
          }
        } else kk.dispatch({
          effects: [jk.of(!0), ek ? Mk.of(Ok(kk.state, ek.query.spec)) : Sk.C.appendConfig.of(we)]
        });
        return !0
      },
      Fk = kk => {
        let ek = kk.state.field(Lk, !1);
        if (!ek || !ek.panel) return !1;
        let Ck = (0, Xk.B)(kk, mk);
        return Ck && Ck.dom.contains(kk.root.activeElement) && kk.focus(), kk.dispatch({
          effects: jk.of(!1)
        }), !0
      },
      ke = [{
        key: "Mod-f",
        run: Bk,
        scope: "editor search-panel"
      }, {
        key: "F3",
        run: Ik,
        shift: tk,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Mod-g",
        run: Ik,
        shift: tk,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Escape",
        run: Fk,
        scope: "editor search-panel"
      }, {
        key: "Mod-Shift-l",
        run: kk => {
          let {
            state: ek,
            dispatch: Ck
          } = kk, Xk = ek.selection;
          if (Xk.Ld.length > 1 || Xk.main.empty) return !1;
          let {
            from: Tk,
            to: wk
          } = Xk.main, Gk = [], Vk = 0;
          for (let Yk = new ik(ek.doc, ek.sliceDoc(Tk, wk)); !Yk.next().done;) {
            if (Gk.length > 1e3) return !1;
            Yk.value.from == Tk && (Vk = Gk.length), Gk.push(Sk.j.range(Yk.value.from, Yk.value.to))
          }
          return Ck(ek.update({
            selection: Sk.j.create(Gk, Vk),
            userEvent: "select.search.matches"
          })), !0
        }
      }, {
        key: "Mod-Alt-g",
        run: kk => {
          let {
            state: ek
          } = kk, Ck = String(ek.doc.lineAt(kk.state.selection.main.head).number), {
            close: Tk,
            result: wk
          } = (0, Xk.cb)(kk, {
            label: ek.phrase("Go to line"),
            input: {
              type: "text",
              name: "line",
              value: Ck
            },
            focus: !0,
            submitLabel: ek.phrase("go")
          });
          return wk.then((Ck => {
            let wk = Ck && /^([+-])?(\d+)?(:\d+)?(%)?$/.exec(Ck.elements.line.value);
            if (!wk) return void kk.dispatch({
              effects: Tk
            });
            let ik = ek.doc.lineAt(ek.selection.main.head),
              [, Gk, Vk, Yk, dk] = wk,
              uk = Yk ? +Yk.slice(1) : 0,
              Kk = Vk ? +Vk : ik.number;
            if (Vk && dk) {
              let kk = Kk / 100;
              Gk && (kk = kk * ("-" == Gk ? -1 : 1) + ik.number / ek.doc.lines), Kk = Math.round(ek.doc.lines * kk)
            } else Vk && Gk && (Kk = Kk * ("-" == Gk ? -1 : 1) + ik.number);
            let Qk = ek.doc.line(Math.max(1, Math.min(ek.doc.lines, Kk))),
              Jk = Sk.j.cursor(Qk.from + Math.max(0, Math.min(uk, Qk.length)));
            kk.dispatch({
              effects: [Tk, Xk.j.scrollIntoView(Jk.from, {
                y: "center"
              })],
              selection: Jk
            })
          })), !0
        }
      }, {
        key: "Mod-d",
        run: kk => {
          let {
            state: ek,
            dispatch: Ck
          } = kk, {
            Ld: Tk
          } = ek.selection;
          if (Tk.some((kk => kk.from === kk.to))) return (kk => {
            let {
              state: ek,
              dispatch: Ck
            } = kk, {
              selection: Xk
            } = ek, Tk = Sk.j.create(Xk.Ld.map((kk => ek.wordAt(kk.head) || Sk.j.cursor(kk.head))), Xk.mainIndex);
            return !Tk.eq(Xk) && (Ck(ek.update({
              selection: Tk
            })), !0)
          })({
            state: ek,
            dispatch: Ck
          });
          let wk = ek.sliceDoc(Tk[0].from, Tk[0].to);
          if (ek.selection.Ld.some((kk => ek.sliceDoc(kk.from, kk.to) != wk))) return !1;
          let Gk = function(kk, ek) {
            let {
              main: Ck,
              Ld: Xk
            } = kk.selection, Sk = kk.wordAt(Ck.head), Tk = Sk && Sk.from == Ck.from && Sk.to == Ck.to;
            for (let wk = !1, Gk = new ik(kk.doc, ek, Xk[Xk.length - 1].to);;) {
              if (Gk.next(), !Gk.done) {
                if (wk && Xk.some((kk => kk.from == Gk.value.from))) continue;
                if (Tk) {
                  let ek = kk.wordAt(Gk.value.from);
                  if (!ek || ek.from != Gk.value.from || ek.to != Gk.value.to) continue
                }
                return Gk.value
              }
              if (wk) return null;
              Gk = new ik(kk.doc, ek, 0, Math.max(0, Xk[Xk.length - 1].from - 1)), wk = !0
            }
          }(ek, wk);
          return !!Gk && (Ck(ek.update({
            selection: ek.selection.addRange(Sk.j.range(Gk.from, Gk.to), !1),
            effects: Xk.j.scrollIntoView(Gk.to)
          })), !0)
        },
        preventDefault: !0
      }];
    class ee {
      constructor(kk) {
        this.view = kk;
        let ek = this.query = kk.state.field(Lk).query.spec;

        function Ck(kk, ek, Ck) {
          return (0, Tk.c)("button", {
            class: "cm-button",
            name: kk,
            onclick: ek,
            type: "button"
          }, Ck)
        }
        this.commit = this.commit.bind(this), this.searchField = (0, Tk.c)("input", {
          value: ek.search,
          placeholder: Ce(kk, "Find"),
          "aria-label": Ce(kk, "Find"),
          class: "cm-textfield",
          name: "search",
          form: "",
          "main-field": "true",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.replaceField = (0, Tk.c)("input", {
          value: ek.replace,
          placeholder: Ce(kk, "Replace"),
          "aria-label": Ce(kk, "Replace"),
          class: "cm-textfield",
          name: "replace",
          form: "",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.caseField = (0, Tk.c)("input", {
          type: "checkbox",
          name: "case",
          form: "",
          checked: ek.caseSensitive,
          onchange: this.commit
        }), this.reField = (0, Tk.c)("input", {
          type: "checkbox",
          name: "re",
          form: "",
          checked: ek.regexp,
          onchange: this.commit
        }), this.wordField = (0, Tk.c)("input", {
          type: "checkbox",
          name: "word",
          form: "",
          checked: ek.wholeWord,
          onchange: this.commit
        }), this.dom = (0, Tk.c)("div", {
          onkeydown: kk => this.keydown(kk),
          class: "cm-search"
        }, [this.searchField, Ck("next", (() => Ik(kk)), [Ce(kk, "next")]), Ck("prev", (() => tk(kk)), [Ce(kk, "previous")]), Ck("select", (() => Wk(kk)), [Ce(kk, "all")]), (0, Tk.c)("label", null, [this.caseField, Ce(kk, "match case")]), (0, Tk.c)("label", null, [this.reField, Ce(kk, "regexp")]), (0, Tk.c)("label", null, [this.wordField, Ce(kk, "by word")]), ...kk.state.readOnly ? [] : [(0, Tk.c)("br"), this.replaceField, Ck("replace", (() => Hk(kk)), [Ce(kk, "replace")]), Ck("replaceAll", (() => vk(kk)), [Ce(kk, "replace all")])], (0, Tk.c)("button", {
          name: "close",
          onclick: () => Fk(kk),
          "aria-label": Ce(kk, "close"),
          type: "button"
        }, ["\xd7"])])
      }
      commit() {
        let kk = new pk({
          search: this.searchField.value,
          caseSensitive: this.caseField.checked,
          regexp: this.reField.checked,
          wholeWord: this.wordField.checked,
          replace: this.replaceField.value
        });
        kk.eq(this.query) || (this.query = kk, this.view.dispatch({
          effects: Mk.of(kk)
        }))
      }
      keydown(kk) {
        (0, Xk.$)(this.view, kk, "search-panel") ? kk.preventDefault(): 13 == kk.keyCode && kk.target == this.searchField ? (kk.preventDefault(), (kk.shiftKey ? tk : Ik)(this.view)) : 13 == kk.keyCode && kk.target == this.replaceField && (kk.preventDefault(), Hk(this.view))
      }
      update(kk) {
        for (let ek of kk.transactions)
          for (let kk of ek.effects) kk.is(Mk) && !kk.value.eq(this.query) && this.setQuery(kk.value)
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
        return this.view.state.facet(lk).top
      }
    }

    function Ce(kk, ek) {
      return kk.state.phrase(ek)
    }
    const Xe = 30,
      Se = /[\s\.,:;?!]/;

    function oe(kk, ek) {
      let {
        from: Ck,
        to: Sk
      } = ek, Tk = kk.state.doc.lineAt(Ck), wk = kk.state.doc.lineAt(Sk).to, ik = Math.max(Tk.from, Ck - Xe), Gk = Math.min(wk, Sk + Xe), Vk = kk.state.sliceDoc(ik, Gk);
      if (ik != Tk.from)
        for (let Xk = 0; Xk < Xe; Xk++)
          if (!Se.test(Vk[Xk + 1]) && Se.test(Vk[Xk])) {
            Vk = Vk.slice(Xk);
            break
          } if (Gk != wk)
        for (let Xk = Vk.length - 1; Xk > Vk.length - Xe; Xk--)
          if (!Se.test(Vk[Xk - 1]) && Se.test(Vk[Xk])) {
            Vk = Vk.slice(0, Xk);
            break
          } return Xk.j.announce.of(`${kk.state.phrase("current match")}. ${Vk} ${kk.state.phrase("on line")} ${Tk.number}.`)
    }
    const Te = Xk.j.baseTheme({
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
      we = [Lk, Sk.v.low(Ek), Te]
  },
  55372: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => rk,
      f: () => Ve,
      j: () => nS,
      k: () => iT,
      m: () => Ne,
      p: () => qk,
      t: () => bo,
      w: () => NS,
      A: () => To,
      B: () => Fo,
      D: () => go,
      E: () => uT,
      I: () => co,
      H: () => rT,
      K: () => Qo,
      O: () => Oo,
      P: () => jS,
      R: () => ZT,
      U: () => ve,
      X: () => Ro,
      Z: () => Zo,
      $: () => hS,
      cb: () => ST,
      gb: () => XT,
      jb: () => Io
    });
    for (var Xk = Ck(55367), Sk = Ck(55381), Tk = {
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
      }, ik = "undefined" != typeof navigator && /Mac/.test(navigator.platform), Gk = "undefined" != typeof navigator && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent), Vk = 0; Vk < 10; Vk++) Tk[48 + Vk] = Tk[96 + Vk] = String(Vk);
    for (Vk = 1; Vk <= 24; Vk++) Tk[Vk + 111] = "F" + Vk;
    for (Vk = 65; Vk <= 90; Vk++) Tk[Vk] = String.fromCharCode(Vk + 32), wk[Vk] = String.fromCharCode(Vk);
    for (var Yk in Tk) wk.hasOwnProperty(Yk) || (wk[Yk] = Tk[Yk]);
    var dk = Ck(55383);
    let uk = "undefined" != typeof navigator ? navigator : {
        userAgent: "",
        vendor: "",
        platform: ""
      },
      Kk = "undefined" != typeof document ? document : {
        documentElement: {
          style: {}
        }
      };
    const Qk = /Edge\/(\d+)/.exec(uk.userAgent),
      Jk = /MSIE \d/.test(uk.userAgent),
      Pk = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(uk.userAgent),
      xk = !!(Jk || Pk || Qk),
      ck = !xk && /gecko\/(\d+)/i.test(uk.userAgent),
      Ak = !xk && /Chrome\/(\d+)/.exec(uk.userAgent),
      yk = "webkitFontSmoothing" in Kk.documentElement.style,
      Uk = !xk && /Apple Computer/.test(uk.vendor),
      Rk = Uk && (/Mobile\/\w+/.test(uk.userAgent) || uk.maxTouchPoints > 2);
    var lk = {
      mac: Rk || /Mac/.test(uk.platform),
      windows: /Win/.test(uk.platform),
      linux: /Linux|X11/.test(uk.platform),
      ie: xk,
      ie_version: Jk ? Kk.documentMode || 6 : Pk ? +Pk[1] : Qk ? +Qk[1] : 0,
      gecko: ck,
      gecko_version: ck ? +(/Firefox\/(\d+)/.exec(uk.userAgent) || [0, 0])[1] : 0,
      chrome: !!Ak,
      chrome_version: Ak ? +Ak[1] : 0,
      ios: Rk,
      android: /Android\b/.test(uk.userAgent),
      webkit: yk,
      webkit_version: yk ? +(/\bAppleWebKit\/(\d+)/.exec(uk.userAgent) || [0, 0])[1] : 0,
      safari: Uk,
      safari_version: Uk ? +(/\bVersion\/(\d+(\.\d+)?)/.exec(uk.userAgent) || [0, 0])[1] : 0,
      tabSize: null != Kk.documentElement.style.tabSize ? "tab-size" : "-moz-tab-size"
    };

    function pk(kk, ek) {
      for (let Ck in kk) "class" == Ck && ek.class ? ek.class += " " + kk.class : "style" == Ck && ek.style ? ek.style += ";" + kk.style : ek[Ck] = kk[Ck];
      return ek
    }
    const nk = Object.create(null);

    function fk(kk, ek, Ck) {
      if (kk == ek) return !0;
      kk || (kk = nk), ek || (ek = nk);
      let Xk = Object.keys(kk),
        Sk = Object.keys(ek);
      if (Xk.length - (Ck && Xk.indexOf(Ck) > -1 ? 1 : 0) != Sk.length - (Ck && Sk.indexOf(Ck) > -1 ? 1 : 0)) return !1;
      for (let Tk of Xk)
        if (Tk != Ck && (-1 == Sk.indexOf(Tk) || kk[Tk] !== ek[Tk])) return !1;
      return !0
    }

    function Zk(kk, ek, Ck) {
      let Xk = !1;
      if (ek)
        for (let Sk in ek) Ck && Sk in Ck || (Xk = !0, "style" == Sk ? kk.style.cssText = "" : kk.removeAttribute(Sk));
      if (Ck)
        for (let Sk in Ck) ek && ek[Sk] == Ck[Sk] || (Xk = !0, "style" == Sk ? kk.style.cssText = Ck[Sk] : kk.setAttribute(Sk, Ck[Sk]));
      return Xk
    }

    function ak(kk) {
      let ek = Object.create(null);
      for (let Ck = 0; Ck < kk.attributes.length; Ck++) {
        let Xk = kk.attributes[Ck];
        ek[Xk.name] = Xk.value
      }
      return ek
    }
    class qk {
      eq(kk) {
        return !1
      }
      updateDOM(kk, ek, Ck) {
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
      coordsAt(kk, ek, Ck) {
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
    var bk = function(kk) {
      return kk[kk.Text = 0] = "Text", kk[kk.WidgetBefore = 1] = "WidgetBefore", kk[kk.WidgetAfter = 2] = "WidgetAfter", kk[kk.WidgetRange = 3] = "WidgetRange", kk
    }(bk || (bk = {}));
    class rk extends Xk.B {
      constructor(kk, ek, Ck, Xk) {
        super(), this.startSide = kk, this.endSide = ek, this.widget = Ck, this.spec = Xk
      }
      get heightRelevant() {
        return !1
      }
      static mark(kk) {
        return new Mk(kk)
      }
      static widget(kk) {
        let ek = Math.max(-1e4, Math.min(1e4, kk.side || 0)),
          Ck = !!kk.block;
        return ek += Ck && !kk.inlineOrder ? ek > 0 ? 3e8 : -4e8 : ek > 0 ? 1e8 : -1e8, new Lk(kk, ek, ek, Ck, kk.widget || null, !1)
      }
      static replace(kk) {
        let ek, Ck, Xk = !!kk.block;
        if (kk.isBlockGap) ek = -5e8, Ck = 4e8;
        else {
          let {
            start: Sk,
            end: Tk
          } = zk(kk, Xk);
          ek = (Sk ? Xk ? -3e8 : -1 : 5e8) - 1, Ck = 1 + (Tk ? Xk ? 2e8 : 1 : -6e8)
        }
        return new Lk(kk, ek, Ck, Xk, kk.widget || null, !0)
      }
      static line(kk) {
        return new jk(kk)
      }
      static set(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return Xk.z.of(kk, ek)
      }
      hasHeight() {
        return !!this.widget && this.widget.estimatedHeight > -1
      }
    }
    rk.none = Xk.z.empty;
    class Mk extends rk {
      constructor(kk) {
        let {
          start: ek,
          end: Ck
        } = zk(kk);
        super(ek ? -1 : 5e8, Ck ? 1 : -6e8, null, kk), this.tagName = kk.tagName || "span", this.attrs = kk.class && kk.attributes ? pk(kk.attributes, {
          class: kk.class
        }) : kk.class ? {
          class: kk.class
        } : kk.attributes || nk
      }
      eq(kk) {
        return this == kk || kk instanceof Mk && this.tagName == kk.tagName && fk(this.attrs, kk.attrs)
      }
      range(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk;
        if (kk >= ek) throw new RangeError("Mark decorations may not be empty");
        return super.range(kk, ek)
      }
    }
    Mk.prototype.point = !1;
    class jk extends rk {
      constructor(kk) {
        super(-2e8, -2e8, null, kk)
      }
      eq(kk) {
        return kk instanceof jk && this.spec.class == kk.spec.class && fk(this.spec.attributes, kk.spec.attributes)
      }
      range(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk;
        if (ek != kk) throw new RangeError("Line decoration ranges must be zero-length");
        return super.range(kk, ek)
      }
    }
    jk.prototype.mapMode = Xk.s.TrackBefore, jk.prototype.point = !0;
    class Lk extends rk {
      constructor(kk, ek, Ck, Sk, Tk, wk) {
        super(ek, Ck, Tk, kk), this.block = Sk, this.isReplace = wk, this.mapMode = Sk ? ek <= 0 ? Xk.s.TrackBefore : Xk.s.TrackAfter : Xk.s.TrackDel
      }
      get type() {
        return this.startSide != this.endSide ? bk.WidgetRange : this.startSide <= 0 ? bk.WidgetBefore : bk.WidgetAfter
      }
      get heightRelevant() {
        return this.block || !!this.widget && (this.widget.estimatedHeight >= 5 || this.widget.lineBreaks > 0)
      }
      eq(kk) {
        return kk instanceof Lk && (ek = this.widget, Ck = kk.widget, ek == Ck || !!(ek && Ck && ek.compare(Ck))) && this.block == kk.block && this.startSide == kk.startSide && this.endSide == kk.endSide;
        var ek, Ck
      }
      range(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk;
        if (this.isReplace && (kk > ek || kk == ek && this.startSide > 0 && this.endSide <= 0)) throw new RangeError("Invalid range for replacement decoration");
        if (!this.isReplace && ek != kk) throw new RangeError("Widget decorations can only have zero-length ranges");
        return super.range(kk, ek)
      }
    }

    function zk(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        {
          inclusiveStart: Ck,
          inclusiveEnd: Xk
        } = kk;
      return null == Ck && (Ck = kk.inclusive), null == Xk && (Xk = kk.inclusive), {
        start: null !== Ck && void 0 !== Ck ? Ck : ek,
        end: null !== Xk && void 0 !== Xk ? Xk : ek
      }
    }

    function hk(kk, ek, Ck) {
      let Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Sk = Ck.length - 1;
      Sk >= 0 && Ck[Sk] + Xk >= kk ? Ck[Sk] = Math.max(Ck[Sk], ek) : Ck.push(kk, ek)
    }
    Lk.prototype.point = !0;
    class Dk extends Xk.B {
      constructor(kk, ek) {
        super(), this.tagName = kk, this.attributes = ek
      }
      eq(kk) {
        return kk == this || kk instanceof Dk && this.tagName == kk.tagName && fk(this.attributes, kk.attributes)
      }
      static create(kk) {
        return new Dk(kk.tagName, kk.attributes || nk)
      }
      static set(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return Xk.z.of(kk, ek)
      }
    }

    function Ek(kk) {
      let ek;
      return ek = 11 == kk.nodeType ? kk.getSelection ? kk : kk.ownerDocument : kk, ek.getSelection()
    }

    function sk(kk, ek) {
      return !!ek && (kk == ek || kk.contains(1 != ek.nodeType ? ek.parentNode : ek))
    }

    function Ik(kk, ek) {
      if (!ek.anchorNode) return !1;
      try {
        return sk(kk, ek.anchorNode)
      } catch (Ck) {
        return !1
      }
    }

    function tk(kk) {
      return 3 == kk.nodeType ? Se(kk, 0, kk.nodeValue.length).getClientRects() : 1 == kk.nodeType ? kk.getClientRects() : []
    }

    function Wk(kk, ek, Ck, Xk) {
      return !!Ck && (mk(kk, ek, Ck, Xk, -1) || mk(kk, ek, Ck, Xk, 1))
    }

    function Hk(kk) {
      for (var ek = 0;; ek++)
        if (!(kk = kk.previousSibling)) return ek
    }

    function vk(kk) {
      return 1 == kk.nodeType && /^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(kk.nodeName)
    }

    function mk(kk, ek, Ck, Xk, Sk) {
      for (;;) {
        if (kk == Ck && ek == Xk) return !0;
        if (ek == (Sk < 0 ? 0 : Ok(kk))) {
          if ("DIV" == kk.nodeName) return !1;
          let Ck = kk.parentNode;
          if (!Ck || 1 != Ck.nodeType) return !1;
          ek = Hk(kk) + (Sk < 0 ? 0 : 1), kk = Ck
        } else {
          if (1 != kk.nodeType) return !1;
          if (1 == (kk = kk.childNodes[ek + (Sk < 0 ? -1 : 0)]).nodeType && "false" == kk.contentEditable) return !1;
          ek = Sk < 0 ? Ok(kk) : 0
        }
      }
    }

    function Ok(kk) {
      return 3 == kk.nodeType ? kk.nodeValue.length : kk.childNodes.length
    }

    function gk(kk, ek) {
      let Ck = ek ? kk.left : kk.right;
      return {
        left: Ck,
        right: Ck,
        top: kk.top,
        bottom: kk.bottom
      }
    }

    function Nk(kk) {
      let ek = kk.visualViewport;
      return ek ? {
        left: 0,
        right: ek.width,
        top: 0,
        bottom: ek.height
      } : {
        left: 0,
        right: kk.innerWidth,
        top: 0,
        bottom: kk.innerHeight
      }
    }

    function Bk(kk, ek) {
      let Ck = ek.width / kk.offsetWidth,
        Xk = ek.height / kk.offsetHeight;
      return (Ck > .995 && Ck < 1.005 || !isFinite(Ck) || Math.abs(ek.width - kk.offsetWidth) < 1) && (Ck = 1), (Xk > .995 && Xk < 1.005 || !isFinite(Xk) || Math.abs(ek.height - kk.offsetHeight) < 1) && (Xk = 1), {
        scaleX: Ck,
        scaleY: Xk
      }
    }

    function Fk(kk) {
      let ek = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
        Ck = kk.ownerDocument,
        Xk = null,
        Sk = null;
      for (let Tk = kk.parentNode; Tk && (Tk != Ck.body && (ek && !Xk || !Sk));)
        if (1 == Tk.nodeType) !Sk && Tk.scrollHeight > Tk.clientHeight && (Sk = Tk), ek && !Xk && Tk.scrollWidth > Tk.clientWidth && (Xk = Tk), Tk = Tk.assignedSlot || Tk.parentNode;
        else {
          if (11 != Tk.nodeType) break;
          Tk = Tk.host
        } return {
        x: Xk,
        y: Sk
      }
    }
    Dk.prototype.startSide = Dk.prototype.endSide = -1;
    class ke {
      constructor() {
        this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0
      }
      eq(kk) {
        return this.anchorNode == kk.anchorNode && this.anchorOffset == kk.anchorOffset && this.focusNode == kk.focusNode && this.focusOffset == kk.focusOffset
      }
      setRange(kk) {
        let {
          anchorNode: ek,
          focusNode: Ck
        } = kk;
        this.set(ek, Math.min(kk.anchorOffset, ek ? Ok(ek) : 0), Ck, Math.min(kk.focusOffset, Ck ? Ok(Ck) : 0))
      }
      set(kk, ek, Ck, Xk) {
        this.anchorNode = kk, this.anchorOffset = ek, this.focusNode = Ck, this.focusOffset = Xk
      }
    }
    let ee, Ce = null;

    function Xe(kk) {
      if (kk.setActive) return kk.setActive();
      if (Ce) return kk.focus(Ce);
      let ek = [];
      for (let Ck = kk; Ck && (ek.push(Ck, Ck.scrollTop, Ck.scrollLeft), Ck != Ck.ownerDocument); Ck = Ck.parentNode);
      if (kk.focus(null == Ce ? {
          get preventScroll() {
            return Ce = {
              preventScroll: !0
            }, !0
          }
        } : void 0), !Ce) {
        Ce = !1;
        for (let kk = 0; kk < ek.length;) {
          let Ck = ek[kk++],
            Xk = ek[kk++],
            Sk = ek[kk++];
          Ck.scrollTop != Xk && (Ck.scrollTop = Xk), Ck.scrollLeft != Sk && (Ck.scrollLeft = Sk)
        }
      }
    }

    function Se(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ek,
        Xk = ee || (ee = document.createRange());
      return Xk.setEnd(kk, Ck), Xk.setStart(kk, ek), Xk
    }

    function oe(kk, ek, Ck, Xk) {
      let Sk = {
        key: ek,
        code: ek,
        keyCode: Ck,
        which: Ck,
        cancelable: !0
      };
      Xk && ({
        altKey: Sk.altKey,
        ctrlKey: Sk.ctrlKey,
        shiftKey: Sk.shiftKey,
        metaKey: Sk.metaKey
      } = Xk);
      let Tk = new KeyboardEvent("keydown", Sk);
      Tk.synthetic = !0, kk.dispatchEvent(Tk);
      let wk = new KeyboardEvent("keyup", Sk);
      return wk.synthetic = !0, kk.dispatchEvent(wk), Tk.defaultPrevented || wk.defaultPrevented
    }

    function Te(kk) {
      return kk instanceof Window ? kk.pageYOffset > Math.max(0, kk.document.documentElement.scrollHeight - kk.innerHeight - 4) : kk.scrollTop > Math.max(1, kk.scrollHeight - kk.clientHeight - 4)
    }

    function we(kk, ek) {
      for (let Ck = kk, Xk = ek;;) {
        if (3 == Ck.nodeType && Xk > 0) return {
          node: Ck,
          offset: Xk
        };
        if (1 == Ck.nodeType && Xk > 0) {
          if ("false" == Ck.contentEditable) return null;
          Ck = Ck.childNodes[Xk - 1], Xk = Ok(Ck)
        } else {
          if (!Ck.parentNode || vk(Ck)) return null;
          Xk = Hk(Ck), Ck = Ck.parentNode
        }
      }
    }

    function ie(kk, ek) {
      for (let Ck = kk, Xk = ek;;) {
        if (3 == Ck.nodeType && Xk < Ck.nodeValue.length) return {
          node: Ck,
          offset: Xk
        };
        if (1 == Ck.nodeType && Xk < Ck.childNodes.length) {
          if ("false" == Ck.contentEditable) return null;
          Ck = Ck.childNodes[Xk], Xk = 0
        } else {
          if (!Ck.parentNode || vk(Ck)) return null;
          Xk = Hk(Ck) + 1, Ck = Ck.parentNode
        }
      }
    }
    lk.safari && lk.safari_version >= 26 && (Ce = !1);
    class Ge {
      constructor(kk, ek) {
        let Ck = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.node = kk, this.offset = ek, this.precise = Ck
      }
      static before(kk, ek) {
        return new Ge(kk.parentNode, Hk(kk), ek)
      }
      static after(kk, ek) {
        return new Ge(kk.parentNode, Hk(kk) + 1, ek)
      }
    }
    var Ve = function(kk) {
      return kk[kk.LTR = 0] = "LTR", kk[kk.RTL = 1] = "RTL", kk
    }(Ve || (Ve = {}));
    const Ye = Ve.LTR,
      de = Ve.RTL;

    function ue(kk) {
      let ek = [];
      for (let Ck = 0; Ck < kk.length; Ck++) ek.push(1 << +kk[Ck]);
      return ek
    }
    const Ke = ue("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"),
      Qe = ue("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333"),
      Je = Object.create(null),
      Pe = [];
    for (let MT of ["()", "[]", "{}"]) {
      let kk = MT.charCodeAt(0),
        ek = MT.charCodeAt(1);
      Je[kk] = ek, Je[ek] = -kk
    }

    function xe(kk) {
      return kk <= 247 ? Ke[kk] : 1424 <= kk && kk <= 1524 ? 2 : 1536 <= kk && kk <= 1785 ? Qe[kk - 1536] : 1774 <= kk && kk <= 2220 ? 4 : 8192 <= kk && kk <= 8204 ? 256 : 64336 <= kk && kk <= 65023 ? 4 : 1
    }
    const ce = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/;
    class Ae {
      get dir() {
        return this.level % 2 ? de : Ye
      }
      constructor(kk, ek, Ck) {
        this.from = kk, this.to = ek, this.level = Ck
      }
      side(kk, ek) {
        return this.dir == ek == kk ? this.to : this.from
      }
      forward(kk, ek) {
        return kk == (this.dir == ek)
      }
      static find(kk, ek, Ck, Xk) {
        let Sk = -1;
        for (let Tk = 0; Tk < kk.length; Tk++) {
          let wk = kk[Tk];
          if (wk.from <= ek && wk.to >= ek) {
            if (wk.level == Ck) return Tk;
            (Sk < 0 || (0 != Xk ? Xk < 0 ? wk.from < ek : wk.to > ek : kk[Sk].level > wk.level)) && (Sk = Tk)
          }
        }
        if (Sk < 0) throw new RangeError("Index out of range");
        return Sk
      }
    }

    function ye(kk, ek) {
      if (kk.length != ek.length) return !1;
      for (let Ck = 0; Ck < kk.length; Ck++) {
        let Xk = kk[Ck],
          Sk = ek[Ck];
        if (Xk.from != Sk.from || Xk.to != Sk.to || Xk.direction != Sk.direction || !ye(Xk.inner, Sk.inner)) return !1
      }
      return !0
    }
    const Ue = [];

    function Re(kk, ek, Ck, Xk, Sk, Tk, wk) {
      let ik = Xk % 2 ? 2 : 1;
      if (Xk % 2 == Sk % 2)
        for (let Gk = ek, Vk = 0; Gk < Ck;) {
          let ek = !0,
            Yk = !1;
          if (Vk == Tk.length || Gk < Tk[Vk].from) {
            let kk = Ue[Gk];
            kk != ik && (ek = !1, Yk = 16 == kk)
          }
          let dk = ek || 1 != ik ? null : [],
            uk = ek ? Xk : Xk + 1,
            Kk = Gk;
          kk: for (;;)
            if (Vk < Tk.length && Kk == Tk[Vk].from) {
              if (Yk) break kk;
              let Qk = Tk[Vk];
              if (!ek)
                for (let kk = Qk.to, ek = Vk + 1;;) {
                  if (kk == Ck) break kk;
                  if (!(ek < Tk.length && Tk[ek].from == kk)) {
                    if (Ue[kk] == ik) break kk;
                    break
                  }
                  kk = Tk[ek++].to
                }
              if (Vk++, dk) dk.push(Qk);
              else {
                Qk.from > Gk && wk.push(new Ae(Gk, Qk.from, uk)), le(kk, Qk.direction == Ye != !(uk % 2) ? Xk + 1 : Xk, Sk, Qk.inner, Qk.from, Qk.to, wk), Gk = Qk.to
              }
              Kk = Qk.to
            } else {
              if (Kk == Ck || (ek ? Ue[Kk] != ik : Ue[Kk] == ik)) break;
              Kk++
            } dk ? Re(kk, Gk, Kk, Xk + 1, Sk, dk, wk) : Gk < Kk && wk.push(new Ae(Gk, Kk, uk)), Gk = Kk
        } else
          for (let Gk = Ck, Vk = Tk.length; Gk > ek;) {
            let Ck = !0,
              Yk = !1;
            if (!Vk || Gk > Tk[Vk - 1].to) {
              let kk = Ue[Gk - 1];
              kk != ik && (Ck = !1, Yk = 16 == kk)
            }
            let dk = Ck || 1 != ik ? null : [],
              uk = Ck ? Xk : Xk + 1,
              Kk = Gk;
            kk: for (;;)
              if (Vk && Kk == Tk[Vk - 1].to) {
                if (Yk) break kk;
                let Qk = Tk[--Vk];
                if (!Ck)
                  for (let kk = Qk.from, Ck = Vk;;) {
                    if (kk == ek) break kk;
                    if (!Ck || Tk[Ck - 1].to != kk) {
                      if (Ue[kk - 1] == ik) break kk;
                      break
                    }
                    kk = Tk[--Ck].from
                  }
                if (dk) dk.push(Qk);
                else {
                  Qk.to < Gk && wk.push(new Ae(Qk.to, Gk, uk)), le(kk, Qk.direction == Ye != !(uk % 2) ? Xk + 1 : Xk, Sk, Qk.inner, Qk.from, Qk.to, wk), Gk = Qk.from
                }
                Kk = Qk.from
              } else {
                if (Kk == ek || (Ck ? Ue[Kk - 1] != ik : Ue[Kk - 1] == ik)) break;
                Kk--
              } dk ? Re(kk, Kk, Gk, Xk + 1, Sk, dk, wk) : Kk < Gk && wk.push(new Ae(Kk, Gk, uk)), Gk = Kk
          }
    }

    function le(kk, ek, Ck, Xk, Sk, Tk, wk) {
      let ik = ek % 2 ? 2 : 1;
      ! function(kk, ek, Ck, Xk, Sk) {
        for (let Tk = 0; Tk <= Xk.length; Tk++) {
          let wk = Tk ? Xk[Tk - 1].to : ek,
            ik = Tk < Xk.length ? Xk[Tk].from : Ck,
            Gk = Tk ? 256 : Sk;
          for (let ek = wk, Ck = Gk, Xk = Gk; ek < ik; ek++) {
            let Sk = xe(kk.charCodeAt(ek));
            512 == Sk ? Sk = Ck : 8 == Sk && 4 == Xk && (Sk = 16), Ue[ek] = 4 == Sk ? 2 : Sk, 7 & Sk && (Xk = Sk), Ck = Sk
          }
          for (let kk = wk, ek = Gk, Xk = Gk; kk < ik; kk++) {
            let Sk = Ue[kk];
            if (128 == Sk) kk < ik - 1 && ek == Ue[kk + 1] && 24 & ek ? Sk = Ue[kk] = ek : Ue[kk] = 256;
            else if (64 == Sk) {
              let Sk = kk + 1;
              for (; Sk < ik && 64 == Ue[Sk];) Sk++;
              let Tk = kk && 8 == ek || Sk < Ck && 8 == Ue[Sk] ? 1 == Xk ? 1 : 8 : 256;
              for (let ek = kk; ek < Sk; ek++) Ue[ek] = Tk;
              kk = Sk - 1
            } else 8 == Sk && 1 == Xk && (Ue[kk] = 1);
            ek = Sk, 7 & Sk && (Xk = Sk)
          }
        }
      }(kk, Sk, Tk, Xk, ik),
      function(kk, ek, Ck, Xk, Sk) {
        let Tk = 1 == Sk ? 2 : 1;
        for (let wk = 0, ik = 0, Gk = 0; wk <= Xk.length; wk++) {
          let Vk = wk ? Xk[wk - 1].to : ek,
            Yk = wk < Xk.length ? Xk[wk].from : Ck;
          for (let ek, Ck, Xk, wk = Vk; wk < Yk; wk++)
            if (Ck = Je[ek = kk.charCodeAt(wk)])
              if (Ck < 0) {
                for (let kk = ik - 3; kk >= 0; kk -= 3)
                  if (Pe[kk + 1] == -Ck) {
                    let ek = Pe[kk + 2],
                      Ck = 2 & ek ? Sk : 4 & ek ? 1 & ek ? Tk : Sk : 0;
                    Ck && (Ue[wk] = Ue[Pe[kk]] = Ck), ik = kk;
                    break
                  }
              } else {
                if (189 == Pe.length) break;
                Pe[ik++] = wk, Pe[ik++] = ek, Pe[ik++] = Gk
              }
          else if (2 == (Xk = Ue[wk]) || 1 == Xk) {
            let kk = Xk == Sk;
            Gk = kk ? 0 : 1;
            for (let ek = ik - 3; ek >= 0; ek -= 3) {
              let Ck = Pe[ek + 2];
              if (2 & Ck) break;
              if (kk) Pe[ek + 2] |= 2;
              else {
                if (4 & Ck) break;
                Pe[ek + 2] |= 4
              }
            }
          }
        }
      }(kk, Sk, Tk, Xk, ik),
      function(kk, ek, Ck, Xk) {
        for (let Sk = 0, Tk = Xk; Sk <= Ck.length; Sk++) {
          let wk = Sk ? Ck[Sk - 1].to : kk,
            ik = Sk < Ck.length ? Ck[Sk].from : ek;
          for (let Gk = wk; Gk < ik;) {
            let wk = Ue[Gk];
            if (256 == wk) {
              let wk = Gk + 1;
              for (;;)
                if (wk == ik) {
                  if (Sk == Ck.length) break;
                  wk = Ck[Sk++].to, ik = Sk < Ck.length ? Ck[Sk].from : ek
                } else {
                  if (256 != Ue[wk]) break;
                  wk++
                } let Vk = 1 == Tk,
                Yk = Vk == (1 == (wk < ek ? Ue[wk] : Xk)) ? Vk ? 1 : 2 : Xk;
              for (let ek = wk, Xk = Sk, Tk = Xk ? Ck[Xk - 1].to : kk; ek > Gk;) ek == Tk && (ek = Ck[--Xk].from, Tk = Xk ? Ck[Xk - 1].to : kk), Ue[--ek] = Yk;
              Gk = wk
            } else Tk = wk, Gk++
          }
        }
      }(Sk, Tk, Xk, ik), Re(kk, Sk, Tk, ek, Ck, Xk, wk)
    }

    function pe(kk, ek, Ck) {
      if (!kk) return [new Ae(0, 0, ek == de ? 1 : 0)];
      if (ek == Ye && !Ck.length && !ce.test(kk)) return ne(kk.length);
      if (Ck.length)
        for (; kk.length > Ue.length;) Ue[Ue.length] = 256;
      let Xk = [],
        Sk = ek == Ye ? 0 : 1;
      return le(kk, Sk, Sk, Ck, 0, kk.length, Xk), Xk
    }

    function ne(kk) {
      return [new Ae(0, kk, 0)]
    }
    let fe = "";

    function Ze(kk, ek, Ck, Sk, Tk) {
      var wk;
      let ik = Sk.head - kk.from,
        Gk = Ae.find(ek, ik, null !== (wk = Sk.bidiLevel) && void 0 !== wk ? wk : -1, Sk.assoc),
        Vk = ek[Gk],
        Yk = Vk.side(Tk, Ck);
      if (ik == Yk) {
        let kk = Gk += Tk ? 1 : -1;
        if (kk < 0 || kk >= ek.length) return null;
        Vk = ek[Gk = kk], ik = Vk.side(!Tk, Ck), Yk = Vk.side(Tk, Ck)
      }
      let dk = (0, Xk.W)(kk.text, ik, Vk.forward(Tk, Ck));
      (dk < Vk.from || dk > Vk.to) && (dk = Yk), fe = kk.text.slice(Math.min(ik, dk), Math.max(ik, dk));
      let uk = Gk == (Tk ? ek.length - 1 : 0) ? null : ek[Gk + (Tk ? 1 : -1)];
      return uk && dk == Yk && uk.level + (Tk ? 0 : 1) < Vk.level ? Xk.j.cursor(uk.side(!Tk, Ck) + kk.from, uk.forward(Tk, Ck) ? 1 : -1, uk.level) : Xk.j.cursor(dk + kk.from, Vk.forward(Tk, Ck) ? -1 : 1, Vk.level)
    }

    function ae(kk, ek, Ck) {
      for (let Xk = ek; Xk < Ck; Xk++) {
        let ek = xe(kk.charCodeAt(Xk));
        if (1 == ek) return Ye;
        if (2 == ek || 4 == ek) return de
      }
      return Ye
    }
    const qe = Xk.o.define(),
      be = Xk.o.define(),
      re = Xk.o.define(),
      Me = Xk.o.define(),
      je = Xk.o.define(),
      Le = Xk.o.define(),
      ze = Xk.o.define(),
      he = Xk.o.define(),
      De = Xk.o.define(),
      Ee = Xk.o.define({
        combine: kk => kk.some((kk => kk))
      }),
      se = Xk.o.define({
        combine: kk => kk.some((kk => kk))
      }),
      Ie = Xk.o.define();
    class te {
      constructor(kk, ek, Ck, Xk, Sk) {
        let Tk = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.range = kk, this.y = ek, this.x = Ck, this.yMargin = Xk, this.xMargin = Sk, this.isSnapshot = Tk
      }
      map(kk) {
        return kk.empty ? this : new te(this.range.map(kk), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
      clip(kk) {
        return this.range.to <= kk.doc.length ? this : new te(Xk.j.cursor(kk.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
    }
    const We = Xk.C.define({
        map: (kk, ek) => kk.map(ek)
      }),
      He = Xk.C.define();

    function ve(kk, ek, Ck) {
      let Xk = kk.facet(Me);
      Xk.length ? Xk[0](ek) : window.onerror && window.onerror(String(ek), Ck, void 0, void 0, ek) || (Ck ? console.error(Ck + ":", ek) : console.error(ek))
    }
    const me = Xk.o.define({
      combine: kk => !kk.length || kk[0]
    });
    let Oe = 0;
    const ge = Xk.o.define({
      combine: kk => kk.filter(((ek, Ck) => {
        for (let Xk = 0; Xk < Ck; Xk++)
          if (kk[Xk].plugin == ek.plugin) return !1;
        return !0
      }))
    });
    class Ne {
      constructor(kk, ek, Ck, Xk, Sk) {
        this.id = kk, this.create = ek, this.domEventHandlers = Ck, this.domEventObservers = Xk, this.baseExtensions = Sk(this), this.extension = this.baseExtensions.concat(ge.of({
          plugin: this,
          arg: void 0
        }))
      }
      of(kk) {
        return this.baseExtensions.concat(ge.of({
          plugin: this,
          arg: kk
        }))
      }
      static define(kk, ek) {
        const {
          eventHandlers: Ck,
          eventObservers: Xk,
          provide: Sk,
          xe: Tk
        } = ek || {};
        return new Ne(Oe++, kk, Ck, Xk, (kk => {
          let ek = [];
          return Tk && ek.push(eC.of((ek => {
            let Ck = ek.plugin(kk);
            return Ck ? Tk(Ck) : rk.none
          }))), Sk && ek.push(Sk(kk)), ek
        }))
      }
      static fromClass(kk, ek) {
        return Ne.define(((ek, Ck) => new kk(ek, Ck)), ek)
      }
    }
    class Be {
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
            } catch (ek) {
              if (ve(kk.state, ek, "CodeMirror plugin crashed"), this.value.destroy) try {
                this.value.destroy()
              } catch (Ck) {}
              this.deactivate()
            }
          }
        } else if (this.spec) try {
          this.value = this.spec.plugin.create(kk, this.spec.arg)
        } catch (ek) {
          ve(kk.state, ek, "CodeMirror plugin crashed"), this.deactivate()
        }
        return this
      }
      destroy(kk) {
        var ek;
        if (null === (ek = this.value) || void 0 === ek ? void 0 : ek.destroy) try {
          this.value.destroy()
        } catch (Ck) {
          ve(kk.state, Ck, "CodeMirror plugin crashed")
        }
      }
      deactivate() {
        this.spec = this.value = null
      }
    }
    const Fe = Xk.o.define(),
      kC = Xk.o.define(),
      eC = Xk.o.define(),
      CC = Xk.o.define(),
      XC = Xk.o.define(),
      SC = Xk.o.define(),
      oC = Xk.o.define();

    function TC(kk, ek) {
      let Ck = kk.state.facet(oC);
      if (!Ck.length) return Ck;
      let Sk = Ck.map((ek => ek instanceof Function ? ek(kk) : ek)),
        Tk = [];
      return Xk.z.spans(Sk, ek.from, ek.to, {
        point() {},
        span(kk, Ck, Xk, Sk) {
          let wk = kk - ek.from,
            ik = Ck - ek.from,
            Gk = Tk;
          for (let Tk = Xk.length - 1; Tk >= 0; Tk--, Sk--) {
            let kk, Ck = Xk[Tk].spec.bidiIsolate;
            if (null == Ck && (Ck = ae(ek.text, wk, ik)), Sk > 0 && Gk.length && (kk = Gk[Gk.length - 1]).to == wk && kk.direction == Ck) kk.to = ik, Gk = kk.inner;
            else {
              let kk = {
                from: wk,
                to: ik,
                direction: Ck,
                inner: []
              };
              Gk.push(kk), Gk = kk.inner
            }
          }
        }
      }), Tk
    }
    const wC = Xk.o.define();

    function iC(kk) {
      let ek = 0,
        Ck = 0,
        Xk = 0,
        Sk = 0;
      for (let Tk of kk.state.facet(wC)) {
        let wk = Tk(kk);
        wk && (null != wk.left && (ek = Math.max(ek, wk.left)), null != wk.right && (Ck = Math.max(Ck, wk.right)), null != wk.top && (Xk = Math.max(Xk, wk.top)), null != wk.bottom && (Sk = Math.max(Sk, wk.bottom)))
      }
      return {
        left: ek,
        right: Ck,
        top: Xk,
        bottom: Sk
      }
    }
    const GC = Xk.o.define();
    class VC {
      constructor(kk, ek, Ck, Xk) {
        this.fromA = kk, this.toA = ek, this.fromB = Ck, this.toB = Xk
      }
      join(kk) {
        return new VC(Math.min(this.fromA, kk.fromA), Math.max(this.toA, kk.toA), Math.min(this.fromB, kk.fromB), Math.max(this.toB, kk.toB))
      }
      addToSet(kk) {
        let ek = kk.length,
          Ck = this;
        for (; ek > 0; ek--) {
          let Xk = kk[ek - 1];
          if (!(Xk.fromA > Ck.toA)) {
            if (Xk.toA < Ck.fromA) break;
            Ck = Ck.join(Xk), kk.splice(ek - 1, 1)
          }
        }
        return kk.splice(ek, 0, Ck), kk
      }
      static extendWithRanges(kk, ek) {
        if (0 == ek.length) return kk;
        let Ck = [];
        for (let Xk = 0, Sk = 0, Tk = 0;;) {
          let wk = Xk < kk.length ? kk[Xk].fromB : 1e9,
            ik = Sk < ek.length ? ek[Sk] : 1e9,
            Gk = Math.min(wk, ik);
          if (1e9 == Gk) break;
          let Vk = Gk + Tk,
            Yk = Gk,
            dk = Vk;
          for (;;)
            if (Sk < ek.length && ek[Sk] <= Yk) {
              let Ck = ek[Sk + 1];
              Sk += 2, Yk = Math.max(Yk, Ck);
              for (let ek = Xk; ek < kk.length && kk[ek].fromB <= Yk; ek++) Tk = kk[ek].toA - kk[ek].toB;
              dk = Math.max(dk, Ck + Tk)
            } else {
              if (!(Xk < kk.length && kk[Xk].fromB <= Yk)) break;
              {
                let ek = kk[Xk++];
                Yk = Math.max(Yk, ek.toB), dk = Math.max(dk, ek.toA), Tk = ek.toA - ek.toB
              }
            } Ck.push(new VC(Vk, dk, Gk, Yk))
        }
        return Ck
      }
    }
    class YC {
      constructor(kk, ek, Ck) {
        this.view = kk, this.state = ek, this.transactions = Ck, this.flags = 0, this.startState = kk.state, this.changes = Xk.ChangeSet.empty(this.startState.doc.length);
        for (let Xk of Ck) this.changes = this.changes.compose(Xk.changes);
        let Sk = [];
        this.changes.iterChangedRanges(((kk, ek, Ck, Xk) => Sk.push(new VC(kk, ek, Ck, Xk)))), this.changedRanges = Sk
      }
      static create(kk, ek, Ck) {
        return new YC(kk, ek, Ck)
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
    const dC = [];
    class uC {
      constructor(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.dom = kk, this.length = ek, this.flags = Ck, this.parent = null, kk.cmTile = this
      }
      get breakAfter() {
        return 1 & this.flags
      }
      get children() {
        return dC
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
          kk && function(kk, ek) {
            for (let Ck = kk.attributes.length - 1; Ck >= 0; Ck--) {
              let Xk = kk.attributes[Ck].name;
              null == ek[Xk] && kk.removeAttribute(Xk)
            }
            for (let Ck in ek) {
              let Xk = ek[Ck];
              "style" == Ck ? kk.style.cssText = Xk : kk.getAttribute(Ck) != Xk && kk.setAttribute(Ck, Xk)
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
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.posAtStart;
        for (let Ck of this.children) {
          if (Ck == kk) return ek;
          ek += Ck.length + Ck.breakAfter
        }
        throw new RangeError("Invalid child in posBefore")
      }
      posAfter(kk) {
        return this.posBefore(kk) + kk.length
      }
      covers(kk) {
        return !0
      }
      coordsIn(kk, ek) {
        return null
      }
      domPosFor(kk, ek) {
        let Ck = Hk(this.dom),
          Xk = this.length ? kk > 0 : ek > 0;
        return new Ge(this.parent.dom, Ck + (Xk ? 1 : 0), 0 == kk || kk == this.length)
      }
      markDirty(kk) {
        this.flags &= -3, kk && (this.flags |= 4), this.parent && 2 & this.parent.flags && this.parent.markDirty(!1)
      }
      get overrideDOMText() {
        return null
      }
      get root() {
        for (let kk = this; kk; kk = kk.parent)
          if (kk instanceof JC) return kk;
        return null
      }
      static get(kk) {
        return kk.cmTile
      }
    }
    class KC extends uC {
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
        let ek, Ck = this.dom,
          Xk = null,
          Sk = (null === kk || void 0 === kk ? void 0 : kk.node) == Ck ? kk : null,
          Tk = 0;
        for (let wk of this.children) {
          if (wk.sync(kk), Tk += wk.length + wk.breakAfter, ek = Xk ? Xk.nextSibling : Ck.firstChild, Sk && ek != wk.dom && (Sk.written = !0), wk.dom.parentNode == Ck)
            for (; ek && ek != wk.dom;) ek = QC(ek);
          else Ck.insertBefore(wk.dom, ek);
          Xk = wk.dom
        }
        for (ek = Xk ? Xk.nextSibling : Ck.firstChild, Sk && ek && (Sk.written = !0); ek;) ek = QC(ek);
        this.length = Tk
      }
    }

    function QC(kk) {
      let ek = kk.nextSibling;
      return kk.parentNode.removeChild(kk), ek
    }
    class JC extends KC {
      constructor(kk, ek) {
        super(ek), this.view = kk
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
          let ek = uC.get(kk);
          if (ek && this.owns(ek)) return ek;
          kk = kk.parentNode
        }
      }
      blockTiles(kk) {
        for (let ek = [], Ck = this, Xk = 0, Sk = 0;;)
          if (Xk == Ck.children.length) {
            if (!ek.length) return;
            Ck = Ck.parent, Ck.breakAfter && Sk++, Xk = ek.pop()
          } else {
            let Tk = Ck.children[Xk++];
            if (Tk instanceof PC) ek.push(Xk), Ck = Tk, Xk = 0;
            else {
              let ek = Sk + Tk.length,
                Ck = kk(Tk, Sk);
              if (void 0 !== Ck) return Ck;
              Sk = ek + Tk.breakAfter
            }
          }
      }
      resolveBlock(kk, ek) {
        let Ck, Xk, Sk = -1,
          Tk = -1;
        if (this.blockTiles(((wk, ik) => {
            let Gk = ik + wk.length;
            if (kk >= ik && kk <= Gk) {
              if (wk.isWidget() && ek >= -1 && ek <= 1) {
                if (32 & wk.flags) return !0;
                16 & wk.flags && (Ck = void 0)
              }(ik < kk || kk == Gk && (ek < -1 ? wk.length : wk.covers(1))) && (!Ck || !wk.isWidget() && Ck.isWidget()) && (Ck = wk, Sk = kk - ik), (Gk > kk || kk == ik && (ek > 1 ? wk.length : wk.covers(-1))) && (!Xk || !wk.isWidget() && Xk.isWidget()) && (Xk = wk, Tk = kk - ik)
            }
          })), !Ck && !Xk) throw new Error("No tile at position " + kk);
        return Ck && ek < 0 || !Xk ? {
          tile: Ck,
          offset: Sk
        } : {
          tile: Xk,
          offset: Tk
        }
      }
    }
    class PC extends KC {
      constructor(kk, ek) {
        super(kk), this.wrapper = ek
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
      static of (kk, ek) {
        let Ck = new PC(ek || document.createElement(kk.tagName), kk);
        return ek || (Ck.flags |= 4), Ck
      }
    }
    class xC extends KC {
      constructor(kk, ek) {
        super(kk), this.attrs = ek
      }
      isLine() {
        return !0
      }
      static start(kk, ek, Ck) {
        let Xk = new xC(ek || document.createElement("div"), kk);
        return ek && Ck || (Xk.flags |= 4), Xk
      }
      get domAttrs() {
        return this.attrs
      }
      resolveInline(kk, ek, Ck) {
        let Xk = null,
          Sk = -1,
          Tk = null,
          wk = -1;
        ! function kk(ik, Gk) {
          for (let Vk = 0, Yk = 0; Vk < ik.children.length && Yk <= Gk; Vk++) {
            let dk = ik.children[Vk],
              uk = Yk + dk.length;
            uk >= Gk && (dk.isComposite() ? kk(dk, Gk - Yk) : (!Tk || Tk.isHidden && (ek > 0 || Ck && cC(Tk, dk))) && (uk > Gk || 32 & dk.flags) ? (Tk = dk, wk = Gk - Yk) : (Yk < Gk || 16 & dk.flags && !dk.isHidden) && (Xk = dk, Sk = Gk - Yk)), Yk = uk
          }
        }(this, kk);
        let ik = (ek < 0 ? Xk : Tk) || Xk || Tk;
        return ik ? {
          tile: ik,
          offset: ik == Xk ? Sk : wk
        } : null
      }
      coordsIn(kk, ek) {
        let Ck = this.resolveInline(kk, ek, !0);
        return Ck ? Ck.tile.coordsIn(Math.max(0, Ck.offset), ek) : function(kk) {
          let ek = kk.dom.lastChild;
          if (!ek) return kk.dom.getBoundingClientRect();
          let Ck = tk(ek);
          return Ck[Ck.length - 1] || null
        }(this)
      }
      domIn(kk, ek) {
        let Ck = this.resolveInline(kk, ek);
        if (Ck) {
          let {
            tile: kk,
            offset: Xk
          } = Ck;
          if (this.dom.contains(kk.dom)) return kk.isText() ? new Ge(kk.dom, Math.min(kk.dom.nodeValue.length, Xk)) : kk.domPosFor(Xk, 16 & kk.flags ? 1 : 32 & kk.flags ? -1 : ek);
          let Sk = Ck.tile.parent,
            Tk = !1;
          for (let ek of Sk.children) {
            if (Tk) return new Ge(ek.dom, 0);
            ek == Ck.tile && (Tk = !0)
          }
        }
        return new Ge(this.dom, 0)
      }
    }

    function cC(kk, ek) {
      let Ck = kk.coordsIn(0, 1),
        Xk = ek.coordsIn(0, 1);
      return Ck && Xk && Xk.top < Ck.bottom
    }
    class AC extends KC {
      constructor(kk, ek) {
        super(kk), this.mark = ek
      }
      get domAttrs() {
        return this.mark.attrs
      }
      static of (kk, ek) {
        let Ck = new AC(ek || document.createElement(kk.tagName), kk);
        return ek || (Ck.flags |= 4), Ck
      }
    }
    class yC extends uC {
      constructor(kk, ek) {
        super(kk, ek.length), this.text = ek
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
      coordsIn(kk, ek) {
        let Ck = this.dom.nodeValue.length;
        kk > Ck && (kk = Ck);
        let Xk = kk,
          Sk = kk,
          Tk = 0;
        0 == kk && ek < 0 || kk == Ck && ek >= 0 ? lk.chrome || lk.gecko || (kk ? (Xk--, Tk = 1) : Sk < Ck && (Sk++, Tk = -1)) : ek < 0 ? Xk-- : Sk < Ck && Sk++;
        let wk = Se(this.dom, Xk, Sk).getClientRects();
        if (!wk.length) return null;
        let ik = wk[(Tk ? Tk < 0 : ek >= 0) ? 0 : wk.length - 1];
        return lk.safari && !Tk && 0 == ik.width && (ik = Array.prototype.find.call(wk, (kk => kk.width)) || ik), Tk ? gk(ik, Tk < 0) : ik || null
      }
      static of (kk, ek) {
        let Ck = new yC(ek || document.createTextNode(kk), kk);
        return ek || (Ck.flags |= 2), Ck
      }
    }
    class UC extends uC {
      constructor(kk, ek, Ck, Xk) {
        super(kk, ek, Xk), this.widget = Ck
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
      coordsIn(kk, ek) {
        return this.coordsInWidget(kk, ek, !1)
      }
      coordsInWidget(kk, ek, Ck) {
        let Xk = this.widget.coordsAt(this.dom, kk, ek);
        if (Xk) return Xk;
        if (Ck) return gk(this.dom.getBoundingClientRect(), this.length ? 0 == kk : ek <= 0);
        {
          let ek = this.dom.getClientRects(),
            Ck = null;
          if (!ek.length) return null;
          let Xk = !!(16 & this.flags) || !(32 & this.flags) && kk > 0;
          for (let Sk = Xk ? ek.length - 1 : 0; Ck = ek[Sk], !(kk > 0 ? 0 == Sk : Sk == ek.length - 1 || Ck.top < Ck.bottom); Sk += Xk ? -1 : 1);
          return gk(Ck, !Xk)
        }
      }
      get overrideDOMText() {
        if (!this.length) return Xk.F.empty;
        let {
          root: kk
        } = this;
        if (!kk) return Xk.F.empty;
        let ek = this.posAtStart;
        return kk.view.state.doc.slice(ek, ek + this.length)
      }
      destroy() {
        super.destroy(), this.widget.destroy(this.dom)
      }
      static of (kk, ek, Ck, Xk, Sk) {
        return Sk || (Sk = kk.toDOM(ek), kk.editable || (Sk.contentEditable = "false")), new UC(Sk, Ck, kk, Xk)
      }
    }
    class RC extends uC {
      constructor(kk) {
        let ek = document.createElement("img");
        ek.className = "cm-widgetBuffer", ek.setAttribute("aria-hidden", "true"), super(ek, 0, kk)
      }
      get isHidden() {
        return !0
      }
      get overrideDOMText() {
        return Xk.F.empty
      }
      coordsIn(kk) {
        return this.dom.getBoundingClientRect()
      }
    }
    class lC {
      constructor(kk) {
        this.index = 0, this.beforeBreak = !1, this.parents = [], this.tile = kk
      }
      advance(kk, ek, Ck) {
        let {
          tile: Xk,
          index: Sk,
          beforeBreak: Tk,
          parents: wk
        } = this;
        for (; kk || ek > 0;)
          if (Xk.isComposite())
            if (Tk) {
              if (!kk) break;
              Ck && Ck.break(), kk--, Tk = !1
            } else if (Sk == Xk.children.length) {
          if (!kk && !wk.length) break;
          Ck && Ck.leave(Xk), Tk = !!Xk.breakAfter, ({
            tile: Xk,
            index: Sk
          } = wk.pop()), Sk++
        } else {
          let ik = Xk.children[Sk],
            Gk = ik.breakAfter;
          !(ek > 0 ? ik.length <= kk : ik.length < kk) || Ck && !1 === Ck.skip(ik, 0, ik.length) && ik.isComposite ? (wk.push({
            tile: Xk,
            index: Sk
          }), Xk = ik, Sk = 0, Ck && ik.isComposite() && Ck.enter(ik)) : (Tk = !!Gk, Sk++, kk -= ik.length)
        } else if (Sk == Xk.length) Tk = !!Xk.breakAfter, ({
          tile: Xk,
          index: Sk
        } = wk.pop()), Sk++;
        else {
          if (!kk) break;
          {
            let ek = Math.min(kk, Xk.length - Sk);
            Ck && Ck.skip(Xk, Sk, Sk + ek), kk -= ek, Sk += ek
          }
        }
        return this.tile = Xk, this.index = Sk, this.beforeBreak = Tk, this
      }
      get root() {
        return this.parents.length ? this.parents[0].tile : this.tile
      }
    }
    class pC {
      constructor(kk, ek, Ck, Xk) {
        this.from = kk, this.to = ek, this.wrapper = Ck, this.rank = Xk
      }
    }
    class nC {
      constructor(kk, ek, Ck) {
        this.cache = kk, this.root = ek, this.blockWrappers = Ck, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.wrappers = [], this.wrapperPos = 0
      }
      addText(kk, ek, Ck, Xk) {
        var Sk;
        this.flushBuffer();
        let Tk = this.ensureMarks(ek, Ck),
          wk = Tk.lastChild;
        if (wk && wk.isText() && !(8 & wk.flags) && wk.length + kk.length < 512) {
          this.cache.reused.set(wk, 2), (Tk.children[Tk.children.length - 1] = new yC(wk.dom, wk.text + kk)).parent = Tk
        } else Tk.append(Xk || yC.of(kk, null === (Sk = this.cache.find(yC)) || void 0 === Sk ? void 0 : Sk.dom));
        this.pos += kk.length, this.afterWidget = null
      }
      addComposition(kk, ek) {
        let Ck = this.curLine;
        Ck.dom != ek.line.dom && (Ck.setDOM(this.cache.reused.has(ek.line) ? MC(ek.line.dom) : ek.line.dom), this.cache.reused.set(ek.line, 2));
        let Xk = Ck;
        for (let wk = ek.marks.length - 1; wk >= 0; wk--) {
          let kk = ek.marks[wk],
            Ck = Xk.lastChild;
          if (Ck instanceof AC && Ck.mark.eq(kk.mark)) Ck.dom != kk.dom && Ck.setDOM(MC(kk.dom)), Xk = Ck;
          else {
            if (this.cache.reused.get(kk)) {
              let ek = uC.get(kk.dom);
              ek && ek.setDOM(MC(kk.dom))
            }
            let ek = AC.of(kk.mark, kk.dom);
            Xk.append(ek), Xk = ek
          }
          this.cache.reused.set(kk, 2)
        }
        let Sk = uC.get(kk.text);
        Sk && this.cache.reused.set(Sk, 2);
        let Tk = new yC(kk.text, kk.text.nodeValue);
        Tk.flags |= 8, Xk.append(Tk)
      }
      addInlineWidget(kk, ek, Ck) {
        let Xk = this.afterWidget && 48 & kk.flags && (48 & this.afterWidget.flags) == (48 & kk.flags);
        Xk || this.flushBuffer();
        let Sk = this.ensureMarks(ek, Ck);
        Xk || 16 & kk.flags || Sk.append(this.getBuffer(1)), Sk.append(kk), this.pos += kk.length, this.afterWidget = kk
      }
      addMark(kk, ek, Ck) {
        this.flushBuffer(), this.ensureMarks(ek, Ck).append(kk), this.pos += kk.length, this.afterWidget = null
      }
      addBlockWidget(kk) {
        this.getBlockPos().append(kk), this.pos += kk.length, this.lastBlock = kk, this.endLine()
      }
      continueWidget(kk) {
        (this.afterWidget || this.lastBlock).length += kk, this.pos += kk
      }
      addLineStart(kk, ek) {
        var Ck;
        kk || (kk = rC);
        let Xk = xC.start(kk, ek || (null === (Ck = this.cache.find(xC)) || void 0 === Ck ? void 0 : Ck.dom), !!ek);
        this.getBlockPos().append(this.lastBlock = this.curLine = Xk)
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
      ensureMarks(kk, ek) {
        var Ck;
        let Xk = this.curLine;
        for (let Sk = kk.length - 1; Sk >= 0; Sk--) {
          let Tk, wk = kk[Sk];
          if (ek > 0 && (Tk = Xk.lastChild) && Tk instanceof AC && Tk.mark.eq(wk)) Xk = Tk, ek--;
          else {
            let kk = AC.of(wk, null === (Ck = this.cache.find(AC, (kk => kk.mark.eq(wk)))) || void 0 === Ck ? void 0 : Ck.dom);
            Xk.append(kk), Xk = kk, ek = 0
          }
        }
        return Xk
      }
      endLine() {
        if (this.curLine) {
          this.flushBuffer();
          let kk = this.curLine.lastChild;
          kk && bC(this.curLine, !1) && ("BR" == kk.dom.nodeName || !kk.isWidget() || lk.ios && bC(this.curLine, !0)) || this.curLine.append(this.cache.findWidget(LC, 0, 32) || new UC(LC.toDOM(), 0, LC, 32)), this.curLine = this.afterWidget = null
        }
      }
      updateBlockWrappers() {
        this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), this.wrappers.length = 0);
        for (let kk = this.wrappers.length - 1; kk >= 0; kk--) this.wrappers[kk].to < this.pos && this.wrappers.splice(kk, 1);
        for (let kk = this.blockWrappers; kk.value && kk.from <= this.pos; kk.next())
          if (kk.to >= this.pos) {
            let ek = new pC(kk.from, kk.to, kk.value, kk.rank),
              Ck = this.wrappers.length;
            for (; Ck > 0 && (this.wrappers[Ck - 1].rank - ek.rank || this.wrappers[Ck - 1].to - ek.to) < 0;) Ck--;
            this.wrappers.splice(Ck, 0, ek)
          } this.wrapperPos = this.pos
      }
      getBlockPos() {
        var kk;
        this.updateBlockWrappers();
        let ek = this.root;
        for (let Ck of this.wrappers) {
          let Xk = ek.lastChild;
          if (Ck.from < this.pos && Xk instanceof PC && Xk.wrapper.eq(Ck.wrapper)) ek = Xk;
          else {
            let Xk = PC.of(Ck.wrapper, null === (kk = this.cache.find(PC, (kk => kk.wrapper.eq(Ck.wrapper)))) || void 0 === kk ? void 0 : kk.dom);
            ek.append(Xk), ek = Xk
          }
        }
        return ek
      }
      blockPosCovered() {
        let kk = this.lastBlock;
        return null != kk && !kk.breakAfter && (!kk.isWidget() || (160 & kk.flags) > 0)
      }
      getBuffer(kk) {
        let ek = 2 | (kk < 0 ? 16 : 32),
          Ck = this.cache.find(RC, void 0, 1);
        return Ck && (Ck.flags = ek), Ck || new RC(ek)
      }
      flushBuffer() {
        !this.afterWidget || 32 & this.afterWidget.flags || (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null)
      }
    }
    class fC {
      constructor(kk) {
        this.skipCount = 0, this.text = "", this.textOff = 0, this.cursor = kk.iter()
      }
      skip(kk) {
        this.textOff + kk <= this.text.length ? this.textOff += kk : (this.skipCount += kk - (this.text.length - this.textOff), this.text = "", this.textOff = 0)
      }
      next(kk) {
        if (this.textOff == this.text.length) {
          let {
            value: ek,
            lineBreak: Ck,
            done: Xk
          } = this.cursor.next(this.skipCount);
          if (this.skipCount = 0, Xk) throw new Error("Ran out of text content when drawing inline views");
          this.text = ek;
          let Sk = this.textOff = Math.min(kk, ek.length);
          return Ck ? null : ek.slice(0, Sk)
        }
        let ek = Math.min(this.text.length, this.textOff + kk),
          Ck = this.text.slice(this.textOff, ek);
        return this.textOff = ek, Ck
      }
    }
    const ZC = [UC, xC, yC, AC, RC, PC, JC];
    for (let MT = 0; MT < ZC.length; MT++) ZC[MT].bucket = MT;
    class aC {
      constructor(kk) {
        this.view = kk, this.buckets = ZC.map((() => [])), this.index = ZC.map((() => 0)), this.reused = new Map
      }
      add(kk) {
        let ek = kk.constructor.bucket,
          Ck = this.buckets[ek];
        Ck.length < 6 ? Ck.push(kk) : Ck[this.index[ek] = (this.index[ek] + 1) % 6] = kk
      }
      find(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
          Xk = kk.bucket,
          Sk = this.buckets[Xk],
          Tk = this.index[Xk];
        for (let wk = Sk.length - 1; wk >= 0; wk--) {
          let kk = (wk + Tk) % Sk.length,
            ik = Sk[kk];
          if ((!ek || ek(ik)) && !this.reused.has(ik)) return Sk.splice(kk, 1), kk < Tk && this.index[Xk]--, this.reused.set(ik, Ck), ik
        }
        return null
      }
      findWidget(kk, ek, Ck) {
        let Xk = this.buckets[0];
        if (Xk.length)
          for (let Sk = 0, Tk = 0;; Sk++) {
            if (Sk == Xk.length) {
              if (Tk) return null;
              Tk = 1, Sk = 0
            }
            let wk = Xk[Sk];
            if (!this.reused.has(wk) && (0 == Tk ? wk.widget.compare(kk) : wk.widget.constructor == kk.constructor && kk.updateDOM(wk.dom, this.view, wk.widget))) return Xk.splice(Sk, 1), Sk < this.index[0] && this.index[0]--, wk.widget == kk && wk.length == ek && (497 & wk.flags) == Ck ? (this.reused.set(wk, 1), wk) : (this.reused.set(wk, 2), new UC(wk.dom, ek, kk, -498 & wk.flags | Ck))
          }
      }
      reuse(kk) {
        return this.reused.set(kk, 1), kk
      }
      maybeReuse(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        if (!this.reused.has(kk)) return this.reused.set(kk, ek), kk.dom
      }
      clear() {
        for (let kk = 0; kk < this.buckets.length; kk++) this.buckets[kk].length = this.index[kk] = 0
      }
    }
    class qC {
      constructor(kk, ek, Ck, Sk, Tk) {
        this.view = kk, this.xe = Sk, this.disallowBlockEffectsFor = Tk, this.openWidget = !1, this.openMarks = 0, this.cache = new aC(kk), this.text = new fC(kk.state.doc), this.builder = new nC(this.cache, new JC(kk, kk.contentDOM), Xk.z.iter(Ck)), this.cache.reused.set(ek, 2), this.old = new lC(ek), this.reuseWalker = {
          skip: (kk, ek, Ck) => {
            if (this.cache.add(kk), kk.isComposite()) return !1
          },
          enter: kk => this.cache.add(kk),
          leave: () => {},
          break: () => {}
        }
      }
      run(kk, ek) {
        let Ck = ek && this.getCompositionContext(ek.text);
        for (let Xk = 0, Sk = 0, Tk = 0;;) {
          let wk = Tk < kk.length ? kk[Tk++] : null,
            ik = wk ? wk.fromA : this.old.root.length;
          if (ik > Xk) {
            let kk = ik - Xk;
            this.preserve(kk, !Tk, !wk), Xk = ik, Sk += kk
          }
          if (!wk) break;
          ek && wk.fromA <= ek.range.fromA && wk.toA >= ek.range.toA ? (this.forward(wk.fromA, ek.range.fromA, ek.range.fromA < ek.range.toA ? 1 : -1), this.emit(Sk, ek.range.fromB), this.cache.clear(), this.builder.addComposition(ek, Ck), this.text.skip(ek.range.toB - ek.range.fromB), this.forward(ek.range.fromA, wk.toA), this.emit(ek.range.toB, wk.toB)) : (this.forward(wk.fromA, wk.toA), this.emit(Sk, wk.toB)), Sk = wk.toB, Xk = wk.toA
        }
        return this.builder.curLine && this.builder.endLine(), this.builder.root
      }
      preserve(kk, ek, Ck) {
        let Xk = function(kk) {
            let ek = [];
            for (let Ck = kk.parents.length; Ck > 1; Ck--) {
              let Xk = Ck == kk.parents.length ? kk.tile : kk.parents[Ck].tile;
              Xk instanceof AC && ek.push(Xk.mark)
            }
            return ek
          }(this.old),
          Sk = this.openMarks;
        this.old.advance(kk, Ck ? 1 : -1, {
          skip: (kk, ek, Ck) => {
            if (kk.isWidget())
              if (this.openWidget) this.builder.continueWidget(Ck - ek);
              else {
                let Tk = Ck > 0 || ek < kk.length ? UC.of(kk.widget, this.view, Ck - ek, 496 & kk.flags, this.cache.maybeReuse(kk)) : this.cache.reuse(kk);
                256 & Tk.flags ? (Tk.flags &= -2, this.builder.addBlockWidget(Tk)) : (this.builder.ensureLine(null), this.builder.addInlineWidget(Tk, Xk, Sk), Sk = Xk.length)
              }
            else if (kk.isText()) this.builder.ensureLine(null), ek || Ck != kk.length || this.cache.reused.has(kk) ? (this.cache.add(kk), this.builder.addText(kk.text.slice(ek, Ck), Xk, Sk)) : this.builder.addText(kk.text, Xk, Sk, this.cache.reuse(kk)), Sk = Xk.length;
            else if (kk.isLine()) kk.flags &= -2, this.cache.reused.set(kk, 1), this.builder.addLine(kk);
            else if (kk instanceof RC) this.cache.add(kk);
            else {
              if (!(kk instanceof AC)) return !1;
              this.builder.ensureLine(null), this.builder.addMark(kk, Xk, Sk), this.cache.reused.set(kk, 1), Sk = Xk.length
            }
            this.openWidget = !1
          },
          enter: kk => {
            kk.isLine() ? this.builder.addLineStart(kk.attrs, this.cache.maybeReuse(kk)) : (this.cache.add(kk), kk instanceof AC && Xk.unshift(kk.mark)), this.openWidget = !1
          },
          leave: kk => {
            kk.isLine() ? Xk.length && (Xk.length = Sk = 0) : kk instanceof AC && (Xk.shift(), Sk = Math.min(Sk, Xk.length))
          },
          break: () => {
            this.builder.addBreak(), this.openWidget = !1
          }
        }), this.text.skip(kk)
      }
      emit(kk, ek) {
        let Ck = null,
          Sk = this.builder,
          Tk = 0,
          wk = Xk.z.spans(this.xe, kk, ek, {
            point: (kk, ek, Xk, wk, ik, Gk) => {
              if (Xk instanceof Lk) {
                if (this.disallowBlockEffectsFor[Gk]) {
                  if (Xk.block) throw new RangeError("Block decorations may not be specified via plugins");
                  if (ek > this.view.state.doc.lineAt(kk).to) throw new RangeError("Decorations that replace line breaks may not be specified via plugins")
                }
                if (Tk = wk.length, ik > wk.length) Sk.continueWidget(ek - kk);
                else {
                  let Tk = Xk.widget || (Xk.block ? jC.block : jC.inline),
                    Gk = function(kk) {
                      let ek = kk.isReplace ? (kk.startSide < 0 ? 64 : 0) | (kk.endSide > 0 ? 128 : 0) : kk.startSide > 0 ? 32 : 16;
                      kk.block && (ek |= 256);
                      return ek
                    }(Xk),
                    Vk = this.cache.findWidget(Tk, ek - kk, Gk) || UC.of(Tk, this.view, ek - kk, Gk);
                  Xk.block ? (Xk.startSide > 0 && Sk.addLineStartIfNotCovered(Ck), Sk.addBlockWidget(Vk)) : (Sk.ensureLine(Ck), Sk.addInlineWidget(Vk, wk, ik))
                }
                Ck = null
              } else Ck = function(kk, ek) {
                let Ck = ek.spec.attributes,
                  Xk = ek.spec.class;
                if (!Ck && !Xk) return kk;
                kk || (kk = {
                  class: "cm-line"
                });
                Ck && pk(Ck, kk);
                Xk && (kk.class += " " + Xk);
                return kk
              }(Ck, Xk);
              ek > kk && this.text.skip(ek - kk)
            },
            span: (kk, ek, Xk, Tk) => {
              for (let wk = kk; wk < ek;) {
                let ik = this.text.next(Math.min(512, ek - wk));
                null == ik ? (Sk.addLineStartIfNotCovered(Ck), Sk.addBreak(), wk++) : (Sk.ensureLine(Ck), Sk.addText(ik, Xk, wk == kk ? Tk : Xk.length), wk += ik.length), Ck = null
              }
            }
          });
        Sk.addLineStartIfNotCovered(Ck), this.openWidget = wk > Tk, this.openMarks = wk
      }
      forward(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        ek - kk <= 10 ? this.old.advance(ek - kk, Ck, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(ek - kk - 10, -1), this.old.advance(5, Ck, this.reuseWalker))
      }
      getCompositionContext(kk) {
        let ek = [],
          Ck = null;
        for (let Xk = kk.parentNode;; Xk = Xk.parentNode) {
          let kk = uC.get(Xk);
          if (Xk == this.view.contentDOM) break;
          kk instanceof AC ? ek.push(kk) : (null === kk || void 0 === kk ? void 0 : kk.isLine()) ? Ck = kk : kk instanceof PC || ("DIV" != Xk.nodeName || Ck || Xk == this.view.contentDOM ? Ck || ek.push(AC.of(new Mk({
            tagName: Xk.nodeName.toLowerCase(),
            attributes: ak(Xk)
          }), Xk)) : Ck = new xC(Xk, rC))
        }
        return {
          line: Ck,
          marks: ek
        }
      }
    }

    function bC(kk, ek) {
      let Ck = kk => {
        for (let Xk of kk.children)
          if ((ek ? Xk.isText() : Xk.length) || Ck(Xk)) return !0;
        return !1
      };
      return Ck(kk)
    }
    const rC = {
      class: "cm-line"
    };

    function MC(kk) {
      let ek = uC.get(kk);
      return ek && ek.setDOM(kk.cloneNode()), kk
    }
    class jC extends qk {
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
    jC.inline = new jC("span"), jC.block = new jC("div");
    const LC = new class extends qk {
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
    class zC {
      constructor(kk) {
        this.view = kk, this.xe = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = rk.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidthTo = 0, this.impreciseAnchor = null, this.impreciseHead = null, this.forceSelection = !1, this.lastUpdate = Date.now(), this.updateDeco(), this.tile = new JC(kk, kk.contentDOM), this.updateInner([new VC(0, 0, 0, kk.state.doc.length)], null)
      }
      update(kk) {
        var ek;
        let Ck = kk.changedRanges;
        this.minWidth > 0 && Ck.length && (Ck.every((kk => {
          let {
            fromA: ek,
            toA: Ck
          } = kk;
          return Ck < this.minWidthFrom || ek > this.minWidthTo
        })) ? (this.minWidthFrom = kk.changes.mapPos(this.minWidthFrom, 1), this.minWidthTo = kk.changes.mapPos(this.minWidthTo, 1)) : this.minWidth = this.minWidthFrom = this.minWidthTo = 0), this.updateEditContextFormatting(kk);
        let Sk = -1;
        this.view.inputState.composing >= 0 && !this.view.observer.editContext && ((null === (ek = this.domChanged) || void 0 === ek ? void 0 : ek.newSel) ? Sk = this.domChanged.newSel.head : function(kk, ek) {
          let Ck = !1;
          ek && kk.iterChangedRanges(((kk, Xk) => {
            kk < ek.to && Xk > ek.from && (Ck = !0)
          }));
          return Ck
        }(kk.changes, this.hasComposition) || kk.selectionSet || (Sk = kk.state.selection.main.head));
        let Tk = Sk > -1 ? function(kk, ek, Ck) {
          let Xk = DC(kk, Ck);
          if (!Xk) return null;
          let {
            node: Sk,
            from: Tk,
            to: wk
          } = Xk, ik = Sk.nodeValue;
          if (/[\n\r]/.test(ik)) return null;
          if (kk.state.doc.sliceString(Xk.from, Xk.to) != ik) return null;
          let Gk = ek.invertedDesc;
          return {
            range: new VC(Gk.mapPos(Tk), Gk.mapPos(wk), Tk, wk),
            text: Sk
          }
        }(this.view, kk.changes, Sk) : null;
        if (this.domChanged = null, this.hasComposition) {
          let {
            from: ek,
            to: Xk
          } = this.hasComposition;
          Ck = new VC(ek, Xk, kk.changes.mapPos(ek, -1), kk.changes.mapPos(Xk, 1)).addToSet(Ck.slice())
        }
        this.hasComposition = Tk ? {
          from: Tk.range.fromB,
          to: Tk.range.toB
        } : null, (lk.ie || lk.chrome) && !Tk && kk && kk.state.doc.lines != kk.startState.doc.lines && (this.forceSelection = !0);
        let wk = this.xe,
          ik = this.blockWrappers;
        this.updateDeco();
        let Gk = function(kk, ek, Ck) {
          let Sk = new EC;
          return Xk.z.compare(kk, ek, Ck, Sk), Sk.changes
        }(wk, this.xe, kk.changes);
        Gk.length && (Ck = VC.extendWithRanges(Ck, Gk));
        let Vk = function(kk, ek, Ck) {
          let Sk = new sC;
          return Xk.z.compare(kk, ek, Ck, Sk), Sk.changes
        }(ik, this.blockWrappers, kk.changes);
        return Vk.length && (Ck = VC.extendWithRanges(Ck, Vk)), Tk && !Ck.some((kk => kk.fromA <= Tk.range.fromA && kk.toA >= Tk.range.toA)) && (Ck = Tk.range.addToSet(Ck.slice())), !(2 & this.tile.flags && 0 == Ck.length) && (this.updateInner(Ck, Tk), kk.transactions.length && (this.lastUpdate = Date.now()), !0)
      }
      updateInner(kk, ek) {
        this.view.viewState.mustMeasureContent = !0;
        let {
          observer: Ck
        } = this.view;
        Ck.ignore((() => {
          if (ek || kk.length) {
            let Ck = this.tile,
              Xk = new qC(this.view, Ck, this.blockWrappers, this.xe, this.dynamicDecorationMap);
            ek && uC.get(ek.text) && Xk.cache.reused.set(uC.get(ek.text), 2), this.tile = Xk.run(kk, ek), hC(Ck, Xk.cache.reused)
          }
          this.tile.dom.style.height = this.view.viewState.contentHeight / this.view.scaleY + "px", this.tile.dom.style.flexBasis = this.minWidth ? this.minWidth + "px" : "";
          let Xk = lk.chrome || lk.ios ? {
            node: Ck.selectionRange.focusNode,
            written: !1
          } : void 0;
          this.tile.sync(Xk), !Xk || !Xk.written && Ck.selectionRange.focusNode == Xk.node && this.tile.dom.contains(Xk.node) || (this.forceSelection = !0), this.tile.dom.style.height = ""
        }));
        let Xk = [];
        if (this.view.viewport.from || this.view.viewport.to < this.view.state.doc.length)
          for (let Sk of this.tile.children) Sk.isWidget() && Sk.widget instanceof IC && Xk.push(Sk.dom);
        Ck.updateGaps(Xk)
      }
      updateEditContextFormatting(kk) {
        this.editContextFormatting = this.editContextFormatting.map(kk.changes);
        for (let ek of kk.transactions)
          for (let kk of ek.effects) kk.is(He) && (this.editContextFormatting = kk.value)
      }
      updateSelection() {
        let kk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this.view.observer.selectionRange.focusNode || this.view.observer.readSelectionRange();
        let {
          dom: ek
        } = this.tile, Ck = this.view.root.activeElement, Xk = Ck == ek, Sk = !Xk && !(this.view.state.facet(me) || ek.tabIndex > -1) && Ik(ek, this.view.observer.selectionRange) && !(Ck && ek.contains(Ck));
        if (!(Xk || kk || Sk)) return;
        let Tk = this.forceSelection;
        this.forceSelection = !1;
        let wk, ik, Gk = this.view.state.selection.main;
        if (Gk.empty ? ik = wk = this.inlineDOMNearPos(Gk.anchor, Gk.assoc || 1) : (ik = this.inlineDOMNearPos(Gk.head, Gk.head == Gk.from ? 1 : -1), wk = this.inlineDOMNearPos(Gk.anchor, Gk.anchor == Gk.from ? 1 : -1)), lk.gecko && Gk.empty && !this.hasComposition && (1 == (Vk = wk).node.nodeType && Vk.node.firstChild && (0 == Vk.offset || "false" == Vk.node.childNodes[Vk.offset - 1].contentEditable) && (Vk.offset == Vk.node.childNodes.length || "false" == Vk.node.childNodes[Vk.offset].contentEditable))) {
          let kk = document.createTextNode("");
          this.view.observer.ignore((() => wk.node.insertBefore(kk, wk.node.childNodes[wk.offset] || null))), wk = ik = new Ge(kk, 0), Tk = !0
        }
        var Vk;
        let Yk = this.view.observer.selectionRange;
        !Tk && Yk.focusNode && (Wk(wk.node, wk.offset, Yk.anchorNode, Yk.anchorOffset) && Wk(ik.node, ik.offset, Yk.focusNode, Yk.focusOffset) || this.suppressWidgetCursorChange(Yk, Gk)) || (this.view.observer.ignore((() => {
          lk.android && lk.chrome && ek.contains(Yk.focusNode) && function(kk, ek) {
            for (let Ck = kk; Ck && Ck != ek; Ck = Ck.assignedSlot || Ck.parentNode)
              if (1 == Ck.nodeType && "false" == Ck.contentEditable) return !0;
            return !1
          }(Yk.focusNode, ek) && (ek.blur(), ek.focus({
            preventScroll: !0
          }));
          let kk = Ek(this.view.root);
          if (kk)
            if (Gk.empty) {
              if (lk.gecko) {
                let kk = (Xk = wk.node, Tk = wk.offset, 1 != Xk.nodeType ? 0 : (Tk && "false" == Xk.childNodes[Tk - 1].contentEditable ? 1 : 0) | (Tk < Xk.childNodes.length && "false" == Xk.childNodes[Tk].contentEditable ? 2 : 0));
                if (kk && 3 != kk) {
                  let ek = (1 == kk ? we : ie)(wk.node, wk.offset);
                  ek && (wk = new Ge(ek.node, ek.offset))
                }
              }
              kk.collapse(wk.node, wk.offset), null != Gk.bidiLevel && void 0 !== kk.caretBidiLevel && (kk.caretBidiLevel = Gk.bidiLevel)
            } else if (kk.extend) {
            kk.collapse(wk.node, wk.offset);
            try {
              kk.extend(ik.node, ik.offset)
            } catch (Vk) {}
          } else {
            let ek = document.createRange();
            Gk.anchor > Gk.head && ([wk, ik] = [ik, wk]), ek.setEnd(ik.node, ik.offset), ek.setStart(wk.node, wk.offset), kk.removeAllRanges(), kk.addRange(ek)
          } else;
          var Xk, Tk;
          Sk && this.view.root.activeElement == ek && (ek.blur(), Ck && Ck.focus())
        })), this.view.observer.setSelectionRange(wk, ik)), this.impreciseAnchor = wk.precise ? null : new Ge(Yk.anchorNode, Yk.anchorOffset), this.impreciseHead = ik.precise ? null : new Ge(Yk.focusNode, Yk.focusOffset)
      }
      suppressWidgetCursorChange(kk, ek) {
        return this.hasComposition && ek.empty && Wk(kk.focusNode, kk.focusOffset, kk.anchorNode, kk.anchorOffset) && this.posFromDOM(kk.focusNode, kk.focusOffset) == ek.head
      }
      enforceCursorAssoc() {
        if (this.hasComposition) return;
        let {
          view: kk
        } = this, ek = kk.state.selection.main, Ck = Ek(kk.root), {
          anchorNode: Xk,
          anchorOffset: Sk
        } = kk.observer.selectionRange;
        if (!Ck || !ek.empty || !ek.assoc || !Ck.modify) return;
        let Tk = this.lineAt(ek.head, ek.assoc);
        if (!Tk) return;
        let wk = Tk.posAtStart;
        if (ek.head == wk || ek.head == wk + Tk.length) return;
        let ik = this.coordsAt(ek.head, -1),
          Gk = this.coordsAt(ek.head, 1);
        if (!ik || !Gk || ik.bottom > Gk.top) return;
        let Vk = this.domAtPos(ek.head + ek.assoc, ek.assoc);
        Ck.collapse(Vk.node, Vk.offset), Ck.modify("move", ek.assoc < 0 ? "forward" : "backward", "lineboundary"), kk.observer.readSelectionRange();
        let Yk = kk.observer.selectionRange;
        kk.docView.posFromDOM(Yk.anchorNode, Yk.anchorOffset) != ek.from && Ck.collapse(Xk, Sk)
      }
      posFromDOM(kk, ek) {
        let Ck = this.tile.nearest(kk);
        if (!Ck) return 2 & this.tile.dom.compareDocumentPosition(kk) ? 0 : this.view.state.doc.length;
        let Xk = Ck.posAtStart;
        if (!Ck.isComposite()) return Ck.isText() ? kk == Ck.dom ? Xk + ek : Xk + (ek ? Ck.length : 0) : Xk;
        {
          let Sk;
          if (kk == Ck.dom) Sk = Ck.dom.childNodes[ek];
          else {
            let Xk = 0 == Ok(kk) ? 0 : 0 == ek ? -1 : 1;
            for (;;) {
              let ek = kk.parentNode;
              if (ek == Ck.dom) break;
              0 == Xk && ek.firstChild != ek.lastChild && (Xk = kk == ek.firstChild ? -1 : 1), kk = ek
            }
            Sk = Xk < 0 ? kk : kk.nextSibling
          }
          if (Sk == Ck.dom.firstChild) return Xk;
          for (; Sk && !uC.get(Sk);) Sk = Sk.nextSibling;
          if (!Sk) return Xk + Ck.length;
          for (let kk = 0, ek = Xk;; kk++) {
            let Xk = Ck.children[kk];
            if (Xk.dom == Sk) return ek;
            ek += Xk.length + Xk.breakAfter
          }
        }
      }
      domAtPos(kk, ek) {
        let {
          tile: Ck,
          offset: Xk
        } = this.tile.resolveBlock(kk, ek);
        return Ck.isWidget() ? Ck.domPosFor(kk, ek) : Ck.domIn(Xk, ek)
      }
      inlineDOMNearPos(kk, ek) {
        let Ck, Xk, Sk = -1,
          Tk = !1,
          wk = -1,
          ik = !1;
        return this.tile.blockTiles(((ek, Gk) => {
          if (ek.isWidget()) {
            if (32 & ek.flags && Gk >= kk) return !0;
            16 & ek.flags && (Tk = !0)
          } else {
            let Vk = Gk + ek.length;
            if (Gk <= kk && (Ck = ek, Sk = kk - Gk, Tk = Vk < kk), Vk >= kk && !Xk && (Xk = ek, wk = kk - Gk, ik = Gk > kk), Gk > kk && Xk) return !0
          }
        })), Ck || Xk ? (Tk && Xk ? Ck = null : ik && Ck && (Xk = null), Ck && ek < 0 || !Xk ? Ck.domIn(Sk, ek) : Xk.domIn(wk, ek)) : this.domAtPos(kk, ek)
      }
      coordsAt(kk, ek) {
        let {
          tile: Ck,
          offset: Xk
        } = this.tile.resolveBlock(kk, ek);
        return Ck.isWidget() ? Ck.widget instanceof IC ? null : Ck.coordsInWidget(Xk, ek, !0) : Ck.coordsIn(Xk, ek)
      }
      lineAt(kk, ek) {
        let {
          tile: Ck
        } = this.tile.resolveBlock(kk, ek);
        return Ck.isLine() ? Ck : null
      }
      coordsForChar(kk) {
        let {
          tile: ek,
          offset: Ck
        } = this.tile.resolveBlock(kk, 1);
        if (!ek.isLine()) return null;
        return function kk(ek, Ck) {
          if (ek.isComposite())
            for (let Xk of ek.children) {
              if (Xk.length >= Ck) {
                let ek = kk(Xk, Ck);
                if (ek) return ek
              }
              if ((Ck -= Xk.length) < 0) break
            } else if (ek.isText() && Ck < ek.length) {
              let kk = (0, Xk.W)(ek.text, Ck);
              if (kk == Ck) return null;
              let Sk = Se(ek.dom, Ck, kk).getClientRects();
              for (let ek = 0; ek < Sk.length; ek++) {
                let kk = Sk[ek];
                if (ek == Sk.length - 1 || kk.top < kk.bottom && kk.left < kk.right) return kk
              }
            } return null
        }(ek, Ck)
      }
      measureVisibleLineHeights(kk) {
        let ek = [],
          {
            from: Ck,
            to: Xk
          } = kk,
          Sk = this.view.contentDOM.clientWidth,
          Tk = Sk > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1,
          wk = -1,
          ik = this.view.textDirection == Ve.LTR,
          Gk = 0,
          Vk = (kk, Yk, dk) => {
            for (let uk = 0; uk < kk.children.length && !(Yk > Xk); uk++) {
              let Xk = kk.children[uk],
                Kk = Yk + Xk.length,
                Qk = Xk.dom.getBoundingClientRect(),
                {
                  height: Jk
                } = Qk;
              if (dk && !uk && (Gk += Qk.top - dk.top), Xk instanceof PC) Kk > Ck && Vk(Xk, Yk, Qk);
              else if (Yk >= Ck && (Gk > 0 && ek.push(-Gk), ek.push(Jk + Gk), Gk = 0, Tk)) {
                let kk = Xk.dom.lastChild,
                  ek = kk ? tk(kk) : [];
                if (ek.length) {
                  let kk = ek[ek.length - 1],
                    Ck = ik ? kk.right - Qk.left : Qk.right - kk.left;
                  Ck > wk && (wk = Ck, this.minWidth = Sk, this.minWidthFrom = Yk, this.minWidthTo = Kk)
                }
              }
              dk && uk == kk.children.length - 1 && (Gk += dk.bottom - Qk.bottom), Yk = Kk + Xk.breakAfter
            }
          };
        return Vk(this.tile, 0, null), ek
      }
      textDirectionAt(kk) {
        let {
          tile: ek
        } = this.tile.resolveBlock(kk, 1);
        return "rtl" == getComputedStyle(ek.dom).direction ? Ve.RTL : Ve.LTR
      }
      measureTextSize() {
        let kk = this.tile.blockTiles((kk => {
          if (kk.isLine() && kk.children.length && kk.length <= 20) {
            let ek, Ck = 0;
            for (let Xk of kk.children) {
              if (!Xk.isText() || /[^ -~]/.test(Xk.text)) return;
              let kk = tk(Xk.dom);
              if (1 != kk.length) return;
              Ck += kk[0].width, ek = kk[0].height
            }
            if (Ck) return {
              lineHeight: kk.dom.getBoundingClientRect().height,
              charWidth: Ck / kk.length,
              textHeight: ek
            }
          }
        }));
        if (kk) return kk;
        let ek, Ck, Xk, Sk = document.createElement("div");
        return Sk.className = "cm-line", Sk.style.width = "99999px", Sk.style.position = "absolute", Sk.textContent = "abc def ghi jkl mno pqr stu", this.view.observer.ignore((() => {
          this.tile.dom.appendChild(Sk);
          let kk = tk(Sk.firstChild)[0];
          ek = Sk.getBoundingClientRect().height, Ck = kk && kk.width ? kk.width / 27 : 7, Xk = kk && kk.height ? kk.height : ek, Sk.remove()
        })), {
          lineHeight: ek,
          charWidth: Ck,
          textHeight: Xk
        }
      }
      computeBlockGapDeco() {
        let kk = [],
          ek = this.view.viewState;
        for (let Ck = 0, Xk = 0;; Xk++) {
          let Sk = Xk == ek.viewports.length ? null : ek.viewports[Xk],
            Tk = Sk ? Sk.from - 1 : this.view.state.doc.length;
          if (Tk > Ck) {
            let Xk = (ek.lineBlockAt(Tk).bottom - ek.lineBlockAt(Ck).top) / this.view.scaleY;
            kk.push(rk.replace({
              widget: new IC(Xk),
              block: !0,
              inclusive: !0,
              isBlockGap: !0
            }).range(Ck, Tk))
          }
          if (!Sk) break;
          Ck = Sk.to + 1
        }
        return rk.set(kk)
      }
      updateDeco() {
        let kk = 1,
          ek = this.view.state.facet(eC).map((ek => (this.dynamicDecorationMap[kk++] = "function" == typeof ek) ? ek(this.view) : ek)),
          Ck = !1,
          Sk = this.view.state.facet(XC).map(((kk, ek) => {
            let Xk = "function" == typeof kk;
            return Xk && (Ck = !0), Xk ? kk(this.view) : kk
          }));
        for (Sk.length && (this.dynamicDecorationMap[kk++] = Ck, ek.push(Xk.z.join(Sk))), this.xe = [this.editContextFormatting, ...ek, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco]; kk < this.xe.length;) this.dynamicDecorationMap[kk++] = !1;
        this.blockWrappers = this.view.state.facet(CC).map((kk => "function" == typeof kk ? kk(this.view) : kk))
      }
      scrollIntoView(kk) {
        var ek;
        if (kk.isSnapshot) {
          let ek = this.view.viewState.lineBlockAt(kk.range.head);
          return this.view.scrollDOM.scrollTop = ek.top - kk.yMargin, void(this.view.scrollDOM.scrollLeft = kk.xMargin)
        }
        for (let Yk of this.view.state.facet(Ie)) try {
          if (Yk(this.view, kk.range, kk)) return !0
        } catch (Vk) {
          ve(this.view.state, Vk, "scroll handler")
        }
        let Ck, {
            range: Xk
          } = kk,
          Sk = this.coordsAt(Xk.head, null !== (ek = Xk.assoc) && void 0 !== ek ? ek : Xk.empty ? 0 : Xk.head > Xk.anchor ? -1 : 1);
        if (!Sk) return;
        !Xk.empty && (Ck = this.coordsAt(Xk.anchor, Xk.anchor > Xk.head ? -1 : 1)) && (Sk = {
          left: Math.min(Sk.left, Ck.left),
          top: Math.min(Sk.top, Ck.top),
          right: Math.max(Sk.right, Ck.right),
          bottom: Math.max(Sk.bottom, Ck.bottom)
        });
        let Tk = iC(this.view),
          wk = {
            left: Sk.left - Tk.left,
            top: Sk.top - Tk.top,
            right: Sk.right + Tk.right,
            bottom: Sk.bottom + Tk.bottom
          },
          {
            offsetWidth: ik,
            offsetHeight: Gk
          } = this.view.scrollDOM;
        if (function(kk, ek, Ck, Xk, Sk, Tk, wk, ik) {
            let Gk = kk.ownerDocument,
              Vk = Gk.defaultView || window;
            for (let Yk = kk, dk = !1; Yk && !dk;)
              if (1 == Yk.nodeType) {
                let kk, uk = Yk == Gk.body,
                  Kk = 1,
                  Qk = 1;
                if (uk) kk = Nk(Vk);
                else {
                  if (/^(fixed|sticky)$/.test(getComputedStyle(Yk).position) && (dk = !0), Yk.scrollHeight <= Yk.clientHeight && Yk.scrollWidth <= Yk.clientWidth) {
                    Yk = Yk.assignedSlot || Yk.parentNode;
                    continue
                  }
                  let ek = Yk.getBoundingClientRect();
                  ({
                    scaleX: Kk,
                    scaleY: Qk
                  } = Bk(Yk, ek)), kk = {
                    left: ek.left,
                    right: ek.left + Yk.clientWidth * Kk,
                    top: ek.top,
                    bottom: ek.top + Yk.clientHeight * Qk
                  }
                }
                let Jk = 0,
                  Pk = 0;
                if ("nearest" == Sk) ek.top < kk.top + wk ? (Pk = ek.top - (kk.top + wk), Ck > 0 && ek.bottom > kk.bottom + Pk && (Pk = ek.bottom - kk.bottom + wk)) : ek.bottom > kk.bottom - wk && (Pk = ek.bottom - kk.bottom + wk, Ck < 0 && ek.top - Pk < kk.top && (Pk = ek.top - (kk.top + wk)));
                else {
                  let Xk = ek.bottom - ek.top,
                    Tk = kk.bottom - kk.top;
                  Pk = ("center" == Sk && Xk <= Tk ? ek.top + Xk / 2 - Tk / 2 : "start" == Sk || "center" == Sk && Ck < 0 ? ek.top - wk : ek.bottom - Tk + wk) - kk.top
                }
                if ("nearest" == Xk ? ek.left < kk.left + Tk ? (Jk = ek.left - (kk.left + Tk), Ck > 0 && ek.right > kk.right + Jk && (Jk = ek.right - kk.right + Tk)) : ek.right > kk.right - Tk && (Jk = ek.right - kk.right + Tk, Ck < 0 && ek.left < kk.left + Jk && (Jk = ek.left - (kk.left + Tk))) : Jk = ("center" == Xk ? ek.left + (ek.right - ek.left) / 2 - (kk.right - kk.left) / 2 : "start" == Xk == ik ? ek.left - Tk : ek.right - (kk.right - kk.left) + Tk) - kk.left, Jk || Pk)
                  if (uk) Vk.scrollBy(Jk, Pk);
                  else {
                    let kk = 0,
                      Ck = 0;
                    if (Pk) {
                      let kk = Yk.scrollTop;
                      Yk.scrollTop += Pk / Qk, Ck = (Yk.scrollTop - kk) * Qk
                    }
                    if (Jk) {
                      let ek = Yk.scrollLeft;
                      Yk.scrollLeft += Jk / Kk, kk = (Yk.scrollLeft - ek) * Kk
                    }
                    ek = {
                      left: ek.left - kk,
                      top: ek.top - Ck,
                      right: ek.right - kk,
                      bottom: ek.bottom - Ck
                    }, kk && Math.abs(kk - Jk) < 1 && (Xk = "nearest"), Ck && Math.abs(Ck - Pk) < 1 && (Sk = "nearest")
                  } if (uk) break;
                (ek.top < kk.top || ek.bottom > kk.bottom || ek.left < kk.left || ek.right > kk.right) && (ek = {
                  left: Math.max(ek.left, kk.left),
                  right: Math.min(ek.right, kk.right),
                  top: Math.max(ek.top, kk.top),
                  bottom: Math.min(ek.bottom, kk.bottom)
                }), Yk = Yk.assignedSlot || Yk.parentNode
              } else {
                if (11 != Yk.nodeType) break;
                Yk = Yk.host
              }
          }(this.view.scrollDOM, wk, Xk.head < Xk.anchor ? -1 : 1, kk.x, kk.y, Math.max(Math.min(kk.xMargin, ik), -ik), Math.max(Math.min(kk.yMargin, Gk), -Gk), this.view.textDirection == Ve.LTR), window.visualViewport && window.innerHeight - window.visualViewport.height > 1 && (Sk.top > window.pageYOffset + window.visualViewport.offsetTop + window.visualViewport.height || Sk.bottom < window.pageYOffset + window.visualViewport.offsetTop)) {
          let kk = this.view.docView.lineAt(Xk.head, 1);
          kk && kk.dom.scrollIntoView({
            block: "nearest"
          })
        }
      }
      lineHasWidget(kk) {
        let ek = kk => kk.isWidget() || kk.children.some(ek);
        return ek(this.tile.resolveBlock(kk, 1).tile)
      }
      destroy() {
        hC(this.tile)
      }
    }

    function hC(kk, ek) {
      let Ck = null === ek || void 0 === ek ? void 0 : ek.get(kk);
      if (1 != Ck) {
        null == Ck && kk.destroy();
        for (let Ck of kk.children) hC(Ck, ek)
      }
    }

    function DC(kk, ek) {
      let Ck = kk.observer.selectionRange;
      if (!Ck.focusNode) return null;
      let Xk = we(Ck.focusNode, Ck.focusOffset),
        Sk = ie(Ck.focusNode, Ck.focusOffset),
        Tk = Xk || Sk;
      if (Sk && Xk && Sk.node != Xk.node) {
        let ek = uC.get(Sk.node);
        if (!ek || ek.isText() && ek.text != Sk.node.nodeValue) Tk = Sk;
        else if (kk.docView.lastCompositionAfterCursor) {
          let kk = uC.get(Xk.node);
          !kk || kk.isText() && kk.text != Xk.node.nodeValue || (Tk = Sk)
        }
      }
      if (kk.docView.lastCompositionAfterCursor = Tk != Xk, !Tk) return null;
      let wk = ek - Tk.offset;
      return {
        from: wk,
        to: wk + Tk.node.nodeValue.length,
        node: Tk.node
      }
    }
    let EC = class {
      constructor() {
        this.changes = []
      }
      compareRange(kk, ek) {
        hk(kk, ek, this.changes)
      }
      comparePoint(kk, ek) {
        hk(kk, ek, this.changes)
      }
      boundChange(kk) {
        hk(kk, kk, this.changes)
      }
    };
    class sC {
      constructor() {
        this.changes = []
      }
      compareRange(kk, ek) {
        hk(kk, ek, this.changes)
      }
      comparePoint() {}
      boundChange(kk) {
        hk(kk, kk, this.changes)
      }
    }
    class IC extends qk {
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

    function tC(kk, ek, Ck) {
      let Xk = kk.lineBlockAt(ek);
      if (Array.isArray(Xk.type)) {
        let kk;
        for (let Sk of Xk.type) {
          if (Sk.from > ek) break;
          if (!(Sk.to < ek)) {
            if (Sk.from < ek && Sk.to > ek) return Sk;
            kk && (Sk.type != bk.Text || kk.type == Sk.type && !(Ck < 0 ? Sk.from < ek : Sk.to > ek)) || (kk = Sk)
          }
        }
        return kk || Xk
      }
      return Xk
    }

    function WC(kk, ek, Ck, Xk) {
      let Sk = kk.state.doc.lineAt(ek.head),
        Tk = kk.bidiSpans(Sk),
        wk = kk.textDirectionAt(Sk.from);
      for (let ik = ek, Gk = null;;) {
        let ek = Ze(Sk, Tk, wk, ik, Ck),
          Vk = fe;
        if (!ek) {
          if (Sk.number == (Ck ? kk.state.doc.lines : 1)) return ik;
          Vk = "\n", Sk = kk.state.doc.line(Sk.number + (Ck ? 1 : -1)), Tk = kk.bidiSpans(Sk), ek = kk.visualLineSide(Sk, !Ck)
        }
        if (Gk) {
          if (!Gk(Vk)) return ik
        } else {
          if (!Xk) return ek;
          Gk = Xk(Vk)
        }
        ik = ek
      }
    }

    function HC(kk, ek, Ck) {
      for (;;) {
        let Xk = 0;
        for (let Sk of kk) Sk.between(ek - 1, ek + 1, ((kk, Sk, Tk) => {
          if (ek > kk && ek < Sk) {
            let Tk = Xk || Ck || (ek - kk < Sk - ek ? -1 : 1);
            ek = Tk < 0 ? kk : Sk, Xk = Tk
          }
        }));
        if (!Xk) return ek
      }
    }

    function vC(kk, ek) {
      let Ck = null;
      for (let Sk = 0; Sk < ek.Ld.length; Sk++) {
        let Tk = ek.Ld[Sk],
          wk = null;
        if (Tk.empty) {
          let ek = HC(kk, Tk.from, 0);
          ek != Tk.from && (wk = Xk.j.cursor(ek, -1))
        } else {
          let ek = HC(kk, Tk.from, -1),
            Ck = HC(kk, Tk.to, 1);
          ek == Tk.from && Ck == Tk.to || (wk = Xk.j.range(Tk.from == Tk.anchor ? ek : Ck, Tk.from == Tk.head ? ek : Ck))
        }
        wk && (Ck || (Ck = ek.Ld.slice()), Ck[Sk] = wk)
      }
      return Ck ? Xk.j.create(Ck, ek.mainIndex) : ek
    }

    function mC(kk, ek, Ck) {
      let Sk = HC(kk.state.facet(SC).map((ek => ek(kk))), Ck.from, ek.head > Ck.from ? -1 : 1);
      return Sk == Ck.from ? Ck : Xk.j.cursor(Sk, Sk < Ck.from ? 1 : -1)
    }
    class OC {
      constructor(kk, ek) {
        this.pos = kk, this.assoc = ek
      }
    }

    function gC(kk, ek, Ck, Sk) {
      let Tk, wk = kk.contentDOM.getBoundingClientRect(),
        ik = wk.top + kk.viewState.paddingTop,
        {
          x: Gk,
          y: Vk
        } = ek,
        Yk = Vk - ik;
      for (;;) {
        if (Yk < 0) return new OC(0, 1);
        if (Yk > kk.viewState.docHeight) return new OC(kk.state.doc.length, -1);
        if (Tk = kk.elementAtHeight(Yk), null == Sk) break;
        if (Tk.type == bk.Text) {
          if (Sk < 0 ? Tk.to < kk.viewport.from : Tk.from > kk.viewport.to) break;
          let ek = kk.docView.coordsAt(Sk < 0 ? Tk.from : Tk.to, Sk > 0 ? -1 : 1);
          if (ek && (Sk < 0 ? ek.top <= Yk + ik : ek.bottom >= Yk + ik)) break
        }
        let ek = kk.viewState.heightOracle.textHeight / 2;
        Yk = Sk > 0 ? Tk.bottom + ek : Tk.top - ek
      }
      if (kk.viewport.from >= Tk.to || kk.viewport.to <= Tk.from) {
        if (Ck) return null;
        if (Tk.type == bk.Text) {
          let ek = function(kk, ek, Ck, Sk, Tk) {
            let wk = Math.round((Sk - ek.left) * kk.defaultCharacterWidth);
            if (kk.lineWrapping && Ck.height > 1.5 * kk.defaultLineHeight) {
              let ek = kk.viewState.heightOracle.textHeight;
              wk += Math.floor((Tk - Ck.top - .5 * (kk.defaultLineHeight - ek)) / ek) * kk.viewState.heightOracle.lineLength
            }
            let ik = kk.state.sliceDoc(Ck.from, Ck.to);
            return Ck.from + (0, Xk.X)(ik, wk, kk.state.tabSize)
          }(kk, wk, Tk, Gk, Vk);
          return new OC(ek, ek == Tk.from ? 1 : -1)
        }
      }
      if (Tk.type != bk.Text) return Yk < (Tk.top + Tk.bottom) / 2 ? new OC(Tk.from, 1) : new OC(Tk.to, -1);
      let dk = kk.docView.lineAt(Tk.from, 2);
      return dk && dk.length == Tk.length || (dk = kk.docView.lineAt(Tk.from, -2)), new NC(kk, Gk, Vk, kk.textDirectionAt(Tk.from)).scanTile(dk, Tk.from)
    }
    class NC {
      constructor(kk, ek, Ck, Xk) {
        this.view = kk, this.x = ek, this.y = Ck, this.baseDir = Xk, this.line = null, this.spans = null
      }
      bidiSpansAt(kk) {
        return (!this.line || this.line.from > kk || this.line.to < kk) && (this.line = this.view.state.doc.lineAt(kk), this.spans = this.view.bidiSpans(this.line)), this
      }
      baseDirAt(kk, ek) {
        let {
          line: Ck,
          spans: Xk
        } = this.bidiSpansAt(kk);
        return Xk[Ae.find(Xk, kk - Ck.from, -1, ek)].level == this.baseDir
      }
      dirAt(kk, ek) {
        let {
          line: Ck,
          spans: Xk
        } = this.bidiSpansAt(kk);
        return Xk[Ae.find(Xk, kk - Ck.from, -1, ek)].dir
      }
      bidiIn(kk, ek) {
        let {
          spans: Ck,
          line: Xk
        } = this.bidiSpansAt(kk);
        return Ck.length > 1 || Ck.length && (Ck[0].level != this.baseDir || Ck[0].to + Xk.from < ek)
      }
      scan(kk, ek) {
        let Ck, Xk, Sk, Tk = 0,
          wk = kk.length - 1,
          ik = new Set,
          Gk = this.bidiIn(kk[0], kk[wk]),
          Vk = -1,
          Yk = 1e9;
        kk: for (; Tk < wk;) {
          let dk = wk - Tk,
            uk = Tk + wk >> 1;
          ek: if (ik.has(uk)) {
            let kk = Tk + Math.floor(Math.random() * dk);
            for (let ek = 0; ek < dk; ek++) {
              if (!ik.has(kk)) {
                uk = kk;
                break ek
              }
              kk++, kk == wk && (kk = Tk)
            }
            break kk
          } ik.add(uk);
          let Kk = ek(uk);
          if (Kk)
            for (let ek = 0; ek < Kk.length; ek++) {
              let ik = Kk[ek],
                dk = 0;
              if (!(0 == ik.width && Kk.length > 1)) {
                if (ik.bottom < this.y)(!Ck || Ck.bottom < ik.bottom) && (Ck = ik), dk = 1;
                else if (ik.top > this.y)(!Xk || Xk.top > ik.top) && (Xk = ik), dk = -1;
                else {
                  let kk = ik.left > this.x ? this.x - ik.left : ik.right < this.x ? this.x - ik.right : 0,
                    ek = Math.abs(kk);
                  ek < Yk && (Vk = uk, Yk = ek, Sk = ik), kk && (dk = kk < 0 == (this.baseDir == Ve.LTR) ? -1 : 1)
                } - 1 != dk || Gk && !this.baseDirAt(kk[uk], 1) ? 1 != dk || Gk && !this.baseDirAt(kk[uk + 1], -1) || (Tk = uk + 1) : wk = uk
              }
            }
        }
        if (!Sk) {
          let Sk = Ck && (!Xk || this.y - Ck.bottom < Xk.top - this.y) ? Ck : Xk;
          return this.y = (Sk.top + Sk.bottom) / 2, this.scan(kk, ek)
        }
        if (Yk) {
          if (Ck && Ck.bottom > Sk.top) return this.y = Ck.bottom - 1, this.scan(kk, ek);
          if (Xk && Xk.top < Sk.bottom) return this.y = Xk.top + 1, this.scan(kk, ek)
        }
        let dk = (Gk ? this.dirAt(kk[Vk], 1) : this.baseDir) == Ve.LTR;
        return {
          i: Vk,
          after: this.x > (Sk.left + Sk.right) / 2 == dk
        }
      }
      scanText(kk, ek) {
        let Ck = [];
        for (let Tk = 0; Tk < kk.length; Tk = (0, Xk.W)(kk.text, Tk)) Ck.push(ek + Tk);
        Ck.push(ek + kk.length);
        let Sk = this.scan(Ck, (Xk => {
          let Sk = Ck[Xk] - ek,
            Tk = Ck[Xk + 1] - ek;
          return Se(kk.dom, Sk, Tk).getClientRects()
        }));
        return Sk.after ? new OC(Ck[Sk.i + 1], -1) : new OC(Ck[Sk.i], 1)
      }
      scanTile(kk, ek) {
        if (!kk.length) return new OC(ek, 1);
        if (1 == kk.children.length) {
          let Ck = kk.children[0];
          if (Ck.isText()) return this.scanText(Ck, ek);
          if (Ck.isComposite()) return this.scanTile(Ck, ek)
        }
        let Ck = [ek];
        for (let wk = 0, ik = ek; wk < kk.children.length; wk++) Ck.push(ik += kk.children[wk].length);
        let Xk = this.scan(Ck, (ek => {
            let Ck = kk.children[ek];
            return 48 & Ck.flags ? null : (1 == Ck.dom.nodeType ? Ck.dom : Se(Ck.dom, 0, Ck.length)).getClientRects()
          })),
          Sk = kk.children[Xk.i],
          Tk = Ck[Xk.i];
        return Sk.isText() ? this.scanText(Sk, Tk) : Sk.isComposite() ? this.scanTile(Sk, Tk) : Xk.after ? new OC(Ck[Xk.i + 1], -1) : new OC(Tk, 1)
      }
    }
    const BC = "\uffff";
    class FC {
      constructor(kk, ek) {
        this.points = kk, this.view = ek, this.text = "", this.lineSeparator = ek.state.facet(Xk.n.lineSeparator)
      }
      append(kk) {
        this.text += kk
      }
      lineBreak() {
        this.text += BC
      }
      readRange(kk, ek) {
        if (!kk) return this;
        let Ck = kk.parentNode;
        for (let Xk = kk;;) {
          this.findPointBefore(Ck, Xk);
          let kk = this.text.length;
          this.readNode(Xk);
          let Sk = uC.get(Xk),
            Tk = Xk.nextSibling;
          if (Tk == ek) {
            (null === Sk || void 0 === Sk ? void 0 : Sk.breakAfter) && !Tk && Ck != this.view.contentDOM && this.lineBreak();
            break
          }
          let wk = uC.get(Tk);
          (Sk && wk ? Sk.breakAfter : (Sk ? Sk.breakAfter : vk(Xk)) || vk(Tk) && ("BR" != Xk.nodeName || (null === Sk || void 0 === Sk ? void 0 : Sk.isWidget())) && this.text.length > kk) && !eX(Tk, ek) && this.lineBreak(), Xk = Tk
        }
        return this.findPointBefore(Ck, ek), this
      }
      readTextNode(kk) {
        let ek = kk.nodeValue;
        for (let Ck of this.points) Ck.node == kk && (Ck.pos = this.text.length + Math.min(Ck.offset, ek.length));
        for (let Ck = 0, Xk = this.lineSeparator ? null : /\r\n?|\n/g;;) {
          let Sk, Tk = -1,
            wk = 1;
          if (this.lineSeparator ? (Tk = ek.indexOf(this.lineSeparator, Ck), wk = this.lineSeparator.length) : (Sk = Xk.exec(ek)) && (Tk = Sk.index, wk = Sk[0].length), this.append(ek.slice(Ck, Tk < 0 ? ek.length : Tk)), Tk < 0) break;
          if (this.lineBreak(), wk > 1)
            for (let ek of this.points) ek.node == kk && ek.pos > this.text.length && (ek.pos -= wk - 1);
          Ck = Tk + wk
        }
      }
      readNode(kk) {
        let ek = uC.get(kk),
          Ck = ek && ek.overrideDOMText;
        if (null != Ck) {
          this.findPointInside(kk, Ck.length);
          for (let kk = Ck.iter(); !kk.next().done;) kk.lineBreak ? this.lineBreak() : this.append(kk.value)
        } else 3 == kk.nodeType ? this.readTextNode(kk) : "BR" == kk.nodeName ? kk.nextSibling && this.lineBreak() : 1 == kk.nodeType && this.readRange(kk.firstChild, null)
      }
      findPointBefore(kk, ek) {
        for (let Ck of this.points) Ck.node == kk && kk.childNodes[Ck.offset] == ek && (Ck.pos = this.text.length)
      }
      findPointInside(kk, ek) {
        for (let Ck of this.points)(3 == kk.nodeType ? Ck.node == kk : kk.contains(Ck.node)) && (Ck.pos = this.text.length + (kX(kk, Ck.node, Ck.offset) ? ek : 0))
      }
    }

    function kX(kk, ek, Ck) {
      for (;;) {
        if (!ek || Ck < Ok(ek)) return !1;
        if (ek == kk) return !0;
        Ck = Hk(ek) + 1, ek = ek.parentNode
      }
    }

    function eX(kk, ek) {
      let Ck;
      for (; kk != ek && kk; kk = kk.nextSibling) {
        let ek = uC.get(kk);
        if (!(null === ek || void 0 === ek ? void 0 : ek.isWidget())) return !1;
        ek && (Ck || (Ck = [])).push(ek)
      }
      if (Ck)
        for (let Xk of Ck) {
          let kk = Xk.overrideDOMText;
          if (null === kk || void 0 === kk ? void 0 : kk.length) return !1
        }
      return !0
    }
    class CX {
      constructor(kk, ek) {
        this.node = kk, this.offset = ek, this.pos = -1
      }
    }
    class XX {
      constructor(kk, ek, Ck, Sk) {
        this.typeOver = Sk, this.bounds = null, this.text = "", this.domChanged = ek > -1;
        let {
          impreciseHead: Tk,
          impreciseAnchor: wk
        } = kk.docView, ik = kk.state.selection;
        if (kk.state.readOnly && ek > -1) this.newSel = null;
        else if (ek > -1 && (this.bounds = SX(kk.docView.tile, ek, Ck, 0))) {
          let ek = Tk || wk ? [] : function(kk) {
              let ek = [];
              if (kk.root.activeElement != kk.contentDOM) return ek;
              let {
                anchorNode: Ck,
                anchorOffset: Xk,
                focusNode: Sk,
                focusOffset: Tk
              } = kk.observer.selectionRange;
              Ck && (ek.push(new CX(Ck, Xk)), Sk == Ck && Tk == Xk || ek.push(new CX(Sk, Tk)));
              return ek
            }(kk),
            Ck = new FC(ek, kk);
          Ck.readRange(this.bounds.startDOM, this.bounds.endDOM), this.text = Ck.text, this.newSel = function(kk, ek) {
            if (0 == kk.length) return null;
            let Ck = kk[0].pos,
              Sk = 2 == kk.length ? kk[1].pos : Ck;
            return Ck > -1 && Sk > -1 ? Xk.j.single(Ck + ek, Sk + ek) : null
          }(ek, this.bounds.from)
        } else {
          let ek = kk.observer.selectionRange,
            Ck = Tk && Tk.node == ek.focusNode && Tk.offset == ek.focusOffset || !sk(kk.contentDOM, ek.focusNode) ? ik.main.head : kk.docView.posFromDOM(ek.focusNode, ek.focusOffset),
            Sk = wk && wk.node == ek.anchorNode && wk.offset == ek.anchorOffset || !sk(kk.contentDOM, ek.anchorNode) ? ik.main.anchor : kk.docView.posFromDOM(ek.anchorNode, ek.anchorOffset),
            Gk = kk.viewport;
          if ((lk.ios || lk.chrome) && ik.main.empty && Ck != Sk && (Gk.from > 0 || Gk.to < kk.state.doc.length)) {
            let ek = Math.min(Ck, Sk),
              Xk = Math.max(Ck, Sk),
              Tk = Gk.from - ek,
              wk = Gk.to - Xk;
            0 != Tk && 1 != Tk && 0 != ek || 0 != wk && -1 != wk && Xk != kk.state.doc.length || (Ck = 0, Sk = kk.state.doc.length)
          }
          if (kk.inputState.composing > -1 && ik.Ld.length > 1) this.newSel = ik.replaceRange(Xk.j.range(Sk, Ck));
          else if (kk.lineWrapping && Sk == Ck && (!ik.main.empty || ik.main.head != Ck) && kk.inputState.lastTouchTime > Date.now() - 100) {
            let ek = kk.coordsAtPos(Ck, -1),
              Sk = 0;
            ek && (Sk = kk.inputState.lastTouchY <= ek.bottom ? -1 : 1), this.newSel = Xk.j.create([Xk.j.cursor(Ck, Sk)])
          } else this.newSel = Xk.j.single(Sk, Ck)
        }
      }
    }

    function SX(kk, ek, Ck, Xk) {
      if (kk.isComposite()) {
        let Sk = -1,
          Tk = -1,
          wk = -1,
          ik = -1;
        for (let Gk = 0, Vk = Xk, Yk = Xk; Gk < kk.children.length; Gk++) {
          let Xk = kk.children[Gk],
            dk = Vk + Xk.length;
          if (Vk < ek && dk > Ck) return SX(Xk, ek, Ck, Vk);
          if (dk >= ek && -1 == Sk && (Sk = Gk, Tk = Vk), Vk > Ck && Xk.dom.parentNode == kk.dom) {
            wk = Gk, ik = Yk;
            break
          }
          Yk = dk, Vk = dk + Xk.breakAfter
        }
        return {
          from: Tk,
          to: ik < 0 ? Xk + kk.length : ik,
          startDOM: (Sk ? kk.children[Sk - 1].dom.nextSibling : null) || kk.dom.firstChild,
          endDOM: wk < kk.children.length && wk >= 0 ? kk.children[wk].dom : null
        }
      }
      return kk.isText() ? {
        from: Xk,
        to: Xk + kk.length,
        startDOM: kk.dom,
        endDOM: kk.dom.nextSibling
      } : null
    }

    function oX(kk, ek) {
      let Ck, {
          newSel: Sk
        } = ek,
        {
          state: Tk
        } = kk,
        wk = Tk.selection.main,
        ik = kk.inputState.lastKeyTime > Date.now() - 100 ? kk.inputState.lastKeyCode : -1;
      if (ek.bounds) {
        let {
          from: kk,
          to: Sk
        } = ek.bounds, Gk = wk.from, Vk = null;
        (8 === ik || lk.android && ek.text.length < Sk - kk) && (Gk = wk.to, Vk = "end");
        let Yk, dk, uk = Tk.doc.sliceString(kk, Sk, BC);
        !wk.empty && wk.from >= kk && wk.to <= Sk && (ek.typeOver || uk != ek.text) && uk.slice(0, wk.from - kk) == ek.text.slice(0, wk.from - kk) && uk.slice(wk.to - kk) == ek.text.slice(Yk = ek.text.length - (uk.length - (wk.to - kk))) ? Ck = {
          from: wk.from,
          to: wk.to,
          insert: Xk.F.of(ek.text.slice(wk.from - kk, Yk).split(BC))
        } : (dk = wX(uk, ek.text, Gk - kk, Vk)) && (lk.chrome && 13 == ik && dk.toB == dk.from + 2 && ek.text.slice(dk.from, dk.toB) == BC + BC && dk.toB--, Ck = {
          from: kk + dk.from,
          to: kk + dk.toA,
          insert: Xk.F.of(ek.text.slice(dk.from, dk.toB).split(BC))
        })
      } else Sk && (!kk.hasFocus && Tk.facet(me) || iX(Sk, wk)) && (Sk = null);
      if (!Ck && !Sk) return !1;
      if ((lk.mac || lk.android) && Ck && Ck.from == Ck.to && Ck.from == wk.head - 1 && /^\. ?$/.test(Ck.insert.toString()) && "off" == kk.contentDOM.getAttribute("autocorrect") ? (Sk && 2 == Ck.insert.length && (Sk = Xk.j.single(Sk.main.anchor - 1, Sk.main.head - 1)), Ck = {
          from: Ck.from,
          to: Ck.to,
          insert: Xk.F.of([Ck.insert.toString().replace(".", " ")])
        }) : Tk.doc.lineAt(wk.from).to < wk.to && kk.docView.lineHasWidget(wk.to) && kk.inputState.insertingTextAt > Date.now() - 50 ? Ck = {
          from: wk.from,
          to: wk.to,
          insert: Tk.toText(kk.inputState.insertingText)
        } : lk.chrome && Ck && Ck.from == Ck.to && Ck.from == wk.head && "\n " == Ck.insert.toString() && kk.lineWrapping && (Sk && (Sk = Xk.j.single(Sk.main.anchor - 1, Sk.main.head - 1)), Ck = {
          from: wk.from,
          to: wk.to,
          insert: Xk.F.of([" "])
        }), Ck) return TX(kk, Ck, Sk, ik);
      if (Sk && !iX(Sk, wk)) {
        let ek = !1,
          Ck = "select";
        return kk.inputState.lastSelectionTime > Date.now() - 50 && ("select" == kk.inputState.lastSelectionOrigin && (ek = !0), Ck = kk.inputState.lastSelectionOrigin, "select.pointer" == Ck && (Sk = vC(Tk.facet(SC).map((ek => ek(kk))), Sk))), kk.dispatch({
          selection: Sk,
          scrollIntoView: ek,
          userEvent: Ck
        }), !0
      }
      return !1
    }

    function TX(kk, ek, Ck) {
      let Sk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1;
      if (lk.ios && kk.inputState.flushIOSKey(ek)) return !0;
      let Tk = kk.state.selection.main;
      if (lk.android && (ek.to == Tk.to && (ek.from == Tk.from || ek.from == Tk.from - 1 && " " == kk.state.sliceDoc(ek.from, Tk.from)) && 1 == ek.insert.length && 2 == ek.insert.lines && oe(kk.contentDOM, "Enter", 13) || (ek.from == Tk.from - 1 && ek.to == Tk.to && 0 == ek.insert.length || 8 == Sk && ek.insert.length < ek.to - ek.from && ek.to > Tk.head) && oe(kk.contentDOM, "Backspace", 8) || ek.from == Tk.from && ek.to == Tk.to + 1 && 0 == ek.insert.length && oe(kk.contentDOM, "Delete", 46))) return !0;
      let wk, ik = ek.insert.toString();
      kk.inputState.composing >= 0 && kk.inputState.composing++;
      let Gk = () => wk || (wk = function(kk, ek, Ck) {
        let Sk, Tk = kk.state,
          wk = Tk.selection.main,
          ik = -1;
        if (ek.from == ek.to && ek.from < wk.from || ek.from > wk.to) {
          let Ck = ek.from < wk.from ? -1 : 1,
            Xk = Ck < 0 ? wk.from : wk.to,
            Sk = HC(Tk.facet(SC).map((ek => ek(kk))), Xk, Ck);
          ek.from == Sk && (ik = Sk)
        }
        if (ik > -1) Sk = {
          changes: ek,
          selection: Xk.j.cursor(ek.from + ek.insert.length, -1)
        };
        else if (ek.from >= wk.from && ek.to <= wk.to && ek.to - ek.from >= (wk.to - wk.from) / 3 && (!Ck || Ck.main.empty && Ck.main.from == ek.from + ek.insert.length) && kk.inputState.composing < 0) {
          let Ck = wk.from < ek.from ? Tk.sliceDoc(wk.from, ek.from) : "",
            Xk = wk.to > ek.to ? Tk.sliceDoc(ek.to, wk.to) : "";
          Sk = Tk.replaceSelection(kk.state.toText(Ck + ek.insert.sliceString(0, void 0, kk.state.lineBreak) + Xk))
        } else {
          let ik = Tk.changes(ek),
            Gk = Ck && Ck.main.to <= ik.newLength ? Ck.main : void 0;
          if (Tk.selection.Ld.length > 1 && (kk.inputState.composing >= 0 || kk.inputState.compositionPendingChange) && ek.to <= wk.to + 10 && ek.to >= wk.to - 10) {
            let Vk, Yk = kk.state.sliceDoc(ek.from, ek.to),
              dk = Ck && DC(kk, Ck.main.head);
            if (dk) {
              let kk = ek.insert.length - (ek.to - ek.from);
              Vk = {
                from: dk.from,
                to: dk.to - kk
              }
            } else Vk = kk.state.doc.lineAt(wk.head);
            let uk = wk.to - ek.to;
            Sk = Tk.changeByRange((Ck => {
              if (Ck.from == wk.from && Ck.to == wk.to) return {
                changes: ik,
                range: Gk || Ck.map(ik)
              };
              let Sk = Ck.to - uk,
                dk = Sk - Yk.length;
              if (kk.state.sliceDoc(dk, Sk) != Yk || Sk >= Vk.from && dk <= Vk.to) return {
                range: Ck
              };
              let Kk = Tk.changes({
                  from: dk,
                  to: Sk,
                  insert: ek.insert
                }),
                Qk = Ck.to - wk.to;
              return {
                changes: Kk,
                range: Gk ? Xk.j.range(Math.max(0, Gk.anchor + Qk), Math.max(0, Gk.head + Qk)) : Ck.map(Kk)
              }
            }))
          } else Sk = {
            changes: ik,
            selection: Gk && Tk.selection.replaceRange(Gk)
          }
        }
        let Gk = "input.type";
        (kk.composing || kk.inputState.compositionPendingChange && kk.inputState.compositionEndedAt > Date.now() - 50) && (kk.inputState.compositionPendingChange = !1, Gk += ".compose", kk.inputState.compositionFirstChange && (Gk += ".start", kk.inputState.compositionFirstChange = !1));
        return Tk.update(Sk, {
          userEvent: Gk,
          scrollIntoView: !0
        })
      }(kk, ek, Ck));
      return kk.state.facet(Le).some((Ck => Ck(kk, ek.from, ek.to, ik, Gk))) || kk.dispatch(Gk()), !0
    }

    function wX(kk, ek, Ck, Xk) {
      let Sk = Math.min(kk.length, ek.length),
        Tk = 0;
      for (; Tk < Sk && kk.charCodeAt(Tk) == ek.charCodeAt(Tk);) Tk++;
      if (Tk == Sk && kk.length == ek.length) return null;
      let wk = kk.length,
        ik = ek.length;
      for (; wk > 0 && ik > 0 && kk.charCodeAt(wk - 1) == ek.charCodeAt(ik - 1);) wk--, ik--;
      if ("end" == Xk) {
        Ck -= wk + Math.max(0, Tk - Math.min(wk, ik)) - Tk
      }
      if (wk < Tk && kk.length < ek.length) {
        Tk -= Ck <= Tk && Ck >= wk ? Tk - Ck : 0, ik = Tk + (ik - wk), wk = Tk
      } else if (ik < Tk) {
        Tk -= Ck <= Tk && Ck >= ik ? Tk - Ck : 0, wk = Tk + (wk - ik), ik = Tk
      }
      return {
        from: Tk,
        toA: wk,
        toB: ik
      }
    }

    function iX(kk, ek) {
      return ek.head == kk.main.head && ek.anchor == kk.main.anchor
    }
    class GX {
      setSelectionOrigin(kk) {
        this.lastSelectionOrigin = kk, this.lastSelectionTime = Date.now()
      }
      constructor(kk) {
        this.view = kk, this.lastKeyCode = 0, this.lastKeyTime = 0, this.lastTouchTime = 0, this.lastTouchX = 0, this.lastTouchY = 0, this.lastFocusTime = 0, this.lastScrollTop = 0, this.lastScrollLeft = 0, this.lastWheelEvent = 0, this.pendingIOSKey = void 0, this.tabFocusMode = -1, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastContextMenu = 0, this.scrollHandlers = [], this.handlers = Object.create(null), this.composing = -1, this.compositionFirstChange = null, this.compositionEndedAt = 0, this.compositionPendingKey = !1, this.compositionPendingChange = !1, this.insertingText = "", this.insertingTextAt = 0, this.mouseSelection = null, this.draggedContent = null, this.handleEvent = this.handleEvent.bind(this), this.notifiedFocused = kk.hasFocus, lk.safari && kk.contentDOM.addEventListener("input", (() => null)), lk.gecko && function(kk) {
          MX.has(kk) || (MX.add(kk), kk.addEventListener("copy", (() => {})), kk.addEventListener("cut", (() => {})))
        }(kk.contentDOM.ownerDocument)
      }
      handleEvent(kk) {
        (function(kk, ek) {
          if (!ek.bubbles) return !0;
          if (ek.defaultPrevented) return !1;
          for (let Ck, Xk = ek.target; Xk != kk.contentDOM; Xk = Xk.parentNode)
            if (!Xk || 11 == Xk.nodeType || (Ck = uC.get(Xk)) && Ck.isWidget() && !Ck.isHidden && Ck.widget.ignoreEvent(ek)) return !1;
          return !0
        })(this.view, kk) && !this.ignoreDuringComposition(kk) && ("keydown" == kk.type && this.keydown(kk) || (0 != this.view.updateState ? Promise.resolve().then((() => this.runHandlers(kk.type, kk))) : this.runHandlers(kk.type, kk)))
      }
      runHandlers(kk, ek) {
        let Ck = this.handlers[kk];
        if (Ck) {
          for (let kk of Ck.observers) kk(this.view, ek);
          for (let kk of Ck.handlers) {
            if (ek.defaultPrevented) break;
            if (kk(this.view, ek)) {
              ek.preventDefault();
              break
            }
          }
        }
      }
      ensureHandlers(kk) {
        let ek = YX(kk),
          Ck = this.handlers,
          Xk = this.view.contentDOM;
        for (let Sk in ek)
          if ("scroll" != Sk) {
            let kk = !ek[Sk].handlers.length,
              Tk = Ck[Sk];
            Tk && kk != !Tk.handlers.length && (Xk.removeEventListener(Sk, this.handleEvent), Tk = null), Tk || Xk.addEventListener(Sk, this.handleEvent, {
              passive: kk
            })
          } for (let Sk in Ck) "scroll" == Sk || ek[Sk] || Xk.removeEventListener(Sk, this.handleEvent);
        this.handlers = ek
      }
      keydown(kk) {
        if (this.lastKeyCode = kk.keyCode, this.lastKeyTime = Date.now(), 9 == kk.keyCode && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)) return !0;
        if (this.tabFocusMode > 0 && 27 != kk.keyCode && KX.indexOf(kk.keyCode) < 0 && (this.tabFocusMode = -1), lk.android && lk.chrome && !kk.synthetic && (13 == kk.keyCode || 8 == kk.keyCode)) return this.view.observer.delayAndroidKey(kk.key, kk.keyCode), !0;
        let ek;
        return !lk.ios || kk.synthetic || kk.altKey || kk.metaKey || kk.shiftKey || !((ek = dX.find((ek => ek.keyCode == kk.keyCode))) && !kk.ctrlKey || uX.indexOf(kk.key) > -1 && kk.ctrlKey) ? (229 != kk.keyCode && this.view.observer.forceFlush(), !1) : (this.pendingIOSKey = ek || kk, setTimeout((() => this.flushIOSKey()), 250), !0)
      }
      flushIOSKey(kk) {
        let ek = this.pendingIOSKey;
        return !!ek && (!("Enter" == ek.key && kk && kk.from < kk.to && /^\S+$/.test(kk.insert.toString())) && (this.pendingIOSKey = void 0, oe(this.view.contentDOM, ek.key, ek.keyCode, ek instanceof KeyboardEvent ? ek : void 0)))
      }
      ignoreDuringComposition(kk) {
        return !(!/^key/.test(kk.type) || kk.synthetic) && (this.composing > 0 || !!(lk.safari && !lk.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100) && (this.compositionPendingKey = !1, !0))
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

    function VX(kk, ek) {
      return (Ck, Xk) => {
        try {
          return ek.call(kk, Xk, Ck)
        } catch (Sk) {
          ve(Ck.state, Sk)
        }
      }
    }

    function YX(kk) {
      let ek = Object.create(null);

      function Ck(kk) {
        return ek[kk] || (ek[kk] = {
          observers: [],
          handlers: []
        })
      }
      for (let Xk of kk) {
        let kk = Xk.spec,
          ek = kk && kk.plugin.domEventHandlers,
          Sk = kk && kk.plugin.domEventObservers;
        if (ek)
          for (let Tk in ek) {
            let kk = ek[Tk];
            kk && Ck(Tk).handlers.push(VX(Xk.value, kk))
          }
        if (Sk)
          for (let Tk in Sk) {
            let kk = Sk[Tk];
            kk && Ck(Tk).observers.push(VX(Xk.value, kk))
          }
      }
      for (let Xk in PX) Ck(Xk).handlers.push(PX[Xk]);
      for (let Xk in xX) Ck(Xk).observers.push(xX[Xk]);
      return ek
    }
    const dX = [{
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
      uX = "dthko",
      KX = [16, 17, 18, 20, 91, 92, 224, 225];

    function QX(kk) {
      return .7 * Math.max(0, kk) + 8
    }
    class JX {
      constructor(kk, ek, Ck, Sk) {
        this.view = kk, this.startEvent = ek, this.style = Ck, this.mustSelect = Sk, this.scrollSpeed = {
          x: 0,
          y: 0
        }, this.scrolling = -1, this.lastEvent = ek, this.scrollParents = Fk(kk.contentDOM), this.atoms = kk.state.facet(SC).map((ek => ek(kk)));
        let Tk = kk.contentDOM.ownerDocument;
        Tk.addEventListener("mousemove", this.move = this.move.bind(this)), Tk.addEventListener("mouseup", this.up = this.up.bind(this)), this.extend = ek.shiftKey, this.multiple = kk.state.facet(Xk.n.allowMultipleSelections) && function(kk, ek) {
          let Ck = kk.state.facet(qe);
          return Ck.length ? Ck[0](ek) : lk.mac ? ek.metaKey : ek.ctrlKey
        }(kk, ek), this.dragging = !(! function(kk, ek) {
          let {
            main: Ck
          } = kk.state.selection;
          if (Ck.empty) return !1;
          let Xk = Ek(kk.root);
          if (!Xk || 0 == Xk.rangeCount) return !0;
          let Sk = Xk.getRangeAt(0).getClientRects();
          for (let Tk = 0; Tk < Sk.length; Tk++) {
            let kk = Sk[Tk];
            if (kk.left <= ek.clientX && kk.right >= ek.clientX && kk.top <= ek.clientY && kk.bottom >= ek.clientY) return !0
          }
          return !1
        }(kk, ek) || 1 != fX(ek)) && null
      }
      start(kk) {
        !1 === this.dragging && this.select(kk)
      }
      move(kk) {
        if (0 == kk.buttons) return this.destroy();
        if (this.dragging || null == this.dragging && (ek = this.startEvent, Ck = kk, Math.max(Math.abs(ek.clientX - Ck.clientX), Math.abs(ek.clientY - Ck.clientY)) < 10)) return;
        var ek, Ck;
        this.select(this.lastEvent = kk);
        let Xk = 0,
          Sk = 0,
          Tk = 0,
          wk = 0,
          ik = this.view.win.innerWidth,
          Gk = this.view.win.innerHeight;
        this.scrollParents.x && ({
          left: Tk,
          right: ik
        } = this.scrollParents.x.getBoundingClientRect()), this.scrollParents.y && ({
          top: wk,
          bottom: Gk
        } = this.scrollParents.y.getBoundingClientRect());
        let Vk = iC(this.view);
        kk.clientX - Vk.left <= Tk + 6 ? Xk = -QX(Tk - kk.clientX) : kk.clientX + Vk.right >= ik - 6 && (Xk = QX(kk.clientX - ik)), kk.clientY - Vk.top <= wk + 6 ? Sk = -QX(wk - kk.clientY) : kk.clientY + Vk.bottom >= Gk - 6 && (Sk = QX(kk.clientY - Gk)), this.setScrollSpeed(Xk, Sk)
      }
      up(kk) {
        null == this.dragging && this.select(this.lastEvent), this.dragging || kk.preventDefault(), this.destroy()
      }
      destroy() {
        this.setScrollSpeed(0, 0);
        let kk = this.view.contentDOM.ownerDocument;
        kk.removeEventListener("mousemove", this.move), kk.removeEventListener("mouseup", this.up), this.view.inputState.mouseSelection = this.view.inputState.draggedContent = null
      }
      setScrollSpeed(kk, ek) {
        this.scrollSpeed = {
          x: kk,
          y: ek
        }, kk || ek ? this.scrolling < 0 && (this.scrolling = setInterval((() => this.scroll()), 50)) : this.scrolling > -1 && (clearInterval(this.scrolling), this.scrolling = -1)
      }
      scroll() {
        let {
          x: kk,
          y: ek
        } = this.scrollSpeed;
        kk && this.scrollParents.x && (this.scrollParents.x.scrollLeft += kk, kk = 0), ek && this.scrollParents.y && (this.scrollParents.y.scrollTop += ek, ek = 0), (kk || ek) && this.view.win.scrollBy(kk, ek), !1 === this.dragging && this.select(this.lastEvent)
      }
      select(kk) {
        let {
          view: ek
        } = this, Ck = vC(this.atoms, this.style.get(kk, this.extend, this.multiple));
        !this.mustSelect && Ck.eq(ek.state.selection, !1 === this.dragging) || this.view.dispatch({
          selection: Ck,
          userEvent: "select.pointer"
        }), this.mustSelect = !1
      }
      update(kk) {
        kk.transactions.some((kk => kk.isUserEvent("input.type"))) ? this.destroy() : this.style.update(kk) && setTimeout((() => this.select(this.lastEvent)), 20)
      }
    }
    const PX = Object.create(null),
      xX = Object.create(null),
      cX = lk.ie && lk.ie_version < 15 || lk.ios && lk.webkit_version < 604;

    function AX(kk, ek, Ck) {
      for (let Xk of kk.facet(ek)) Ck = Xk(Ck, kk);
      return Ck
    }

    function yX(kk, ek) {
      ek = AX(kk.state, he, ek);
      let Ck, {
          state: Sk
        } = kk,
        Tk = 1,
        wk = Sk.toText(ek),
        ik = wk.lines == Sk.selection.Ld.length;
      if (null != aX && Sk.selection.Ld.every((kk => kk.empty)) && aX == wk.toString()) {
        let kk = -1;
        Ck = Sk.changeByRange((Ck => {
          let Gk = Sk.doc.lineAt(Ck.from);
          if (Gk.from == kk) return {
            range: Ck
          };
          kk = Gk.from;
          let Vk = Sk.toText((ik ? wk.line(Tk++).text : ek) + Sk.lineBreak);
          return {
            changes: {
              from: Gk.from,
              insert: Vk
            },
            range: Xk.j.cursor(Ck.from + Vk.length)
          }
        }))
      } else Ck = ik ? Sk.changeByRange((kk => {
        let ek = wk.line(Tk++);
        return {
          changes: {
            from: kk.from,
            to: kk.to,
            insert: ek.text
          },
          range: Xk.j.cursor(kk.from + ek.length)
        }
      })) : Sk.replaceSelection(wk);
      kk.dispatch(Ck, {
        userEvent: "input.paste",
        scrollIntoView: !0
      })
    }

    function UX(kk, ek, Ck, Sk) {
      if (1 == Sk) return Xk.j.cursor(ek, Ck);
      if (2 == Sk) return function(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          Sk = kk.charCategorizer(ek),
          Tk = kk.doc.lineAt(ek),
          wk = ek - Tk.from;
        if (0 == Tk.length) return Xk.j.cursor(ek);
        0 == wk ? Ck = 1 : wk == Tk.length && (Ck = -1);
        let ik = wk,
          Gk = wk;
        Ck < 0 ? ik = (0, Xk.W)(Tk.text, wk, !1) : Gk = (0, Xk.W)(Tk.text, wk);
        let Vk = Sk(Tk.text.slice(ik, Gk));
        for (; ik > 0;) {
          let kk = (0, Xk.W)(Tk.text, ik, !1);
          if (Sk(Tk.text.slice(kk, ik)) != Vk) break;
          ik = kk
        }
        for (; Gk < Tk.length;) {
          let kk = (0, Xk.W)(Tk.text, Gk);
          if (Sk(Tk.text.slice(Gk, kk)) != Vk) break;
          Gk = kk
        }
        return Xk.j.range(ik + Tk.from, Gk + Tk.from)
      }(kk.state, ek, Ck);
      {
        let Sk = kk.docView.lineAt(ek, Ck),
          Tk = kk.state.doc.lineAt(Sk ? Sk.posAtEnd : ek),
          wk = Sk ? Sk.posAtStart : Tk.from,
          ik = Sk ? Sk.posAtEnd : Tk.to;
        return ik < kk.state.doc.length && ik == Tk.to && ik++, Xk.j.range(wk, ik)
      }
    }
    xX.scroll = kk => {
      kk.inputState.lastScrollTop = kk.scrollDOM.scrollTop, kk.inputState.lastScrollLeft = kk.scrollDOM.scrollLeft
    }, xX.wheel = xX.mousewheel = kk => {
      kk.inputState.lastWheelEvent = Date.now()
    }, PX.keydown = (kk, ek) => (kk.inputState.setSelectionOrigin("select"), 27 == ek.keyCode && 0 != kk.inputState.tabFocusMode && (kk.inputState.tabFocusMode = Date.now() + 2e3), !1), xX.touchstart = (kk, ek) => {
      let Ck = kk.inputState,
        Xk = ek.targetTouches[0];
      Ck.lastTouchTime = Date.now(), Xk && (Ck.lastTouchX = Xk.clientX, Ck.lastTouchY = Xk.clientY), Ck.setSelectionOrigin("select.pointer")
    }, xX.touchmove = kk => {
      kk.inputState.setSelectionOrigin("select.pointer")
    }, PX.mousedown = (kk, ek) => {
      if (kk.observer.flush(), kk.inputState.lastTouchTime > Date.now() - 2e3) return !1;
      let Ck = null;
      for (let Xk of kk.state.facet(re))
        if (Ck = Xk(kk, ek), Ck) break;
      if (Ck || 0 != ek.button || (Ck = function(kk, ek) {
          let Ck = kk.posAndSideAtCoords({
              x: ek.clientX,
              y: ek.clientY
            }, !1),
            Sk = fX(ek),
            Tk = kk.state.selection;
          return {
            update(kk) {
              kk.docChanged && (Ck.pos = kk.changes.mapPos(Ck.pos), Tk = Tk.map(kk.changes))
            },
            get(ek, wk, ik) {
              let Gk, Vk = kk.posAndSideAtCoords({
                  x: ek.clientX,
                  y: ek.clientY
                }, !1),
                Yk = UX(kk, Vk.pos, Vk.assoc, Sk);
              if (Ck.pos != Vk.pos && !wk) {
                let ek = UX(kk, Ck.pos, Ck.assoc, Sk),
                  Tk = Math.min(ek.from, Yk.from),
                  wk = Math.max(ek.to, Yk.to);
                Yk = Tk < Yk.from ? Xk.j.range(Tk, wk, Yk.assoc) : Xk.j.range(wk, Tk, Yk.assoc)
              }
              return wk ? Tk.replaceRange(Tk.main.extend(Yk.from, Yk.to, Yk.assoc)) : ik && 1 == Sk && Tk.Ld.length > 1 && (Gk = function(kk, ek) {
                for (let Ck = 0; Ck < kk.Ld.length; Ck++) {
                  let {
                    from: Sk,
                    to: Tk
                  } = kk.Ld[Ck];
                  if (Sk <= ek && Tk >= ek) return Xk.j.create(kk.Ld.slice(0, Ck).concat(kk.Ld.slice(Ck + 1)), kk.mainIndex == Ck ? 0 : kk.mainIndex - (kk.mainIndex > Ck ? 1 : 0))
                }
                return null
              }(Tk, Vk.pos)) ? Gk : ik ? Tk.addRange(Yk) : Xk.j.create([Yk])
            }
          }
        }(kk, ek)), Ck) {
        let Xk = !kk.hasFocus;
        kk.inputState.startMouseSelection(new JX(kk, ek, Ck, Xk)), Xk && kk.observer.ignore((() => {
          Xe(kk.contentDOM);
          let ek = kk.root.activeElement;
          ek && !ek.contains(kk.contentDOM) && ek.blur()
        }));
        let Sk = kk.inputState.mouseSelection;
        if (Sk) return Sk.start(ek), !1 === Sk.dragging
      } else kk.inputState.setSelectionOrigin("select.pointer");
      return !1
    };
    const RX = lk.ie && lk.ie_version <= 11;
    let lX = null,
      pX = 0,
      nX = 0;

    function fX(kk) {
      if (!RX) return kk.detail;
      let ek = lX,
        Ck = nX;
      return lX = kk, nX = Date.now(), pX = !ek || Ck > Date.now() - 400 && Math.abs(ek.clientX - kk.clientX) < 2 && Math.abs(ek.clientY - kk.clientY) < 2 ? (pX + 1) % 3 : 1
    }

    function ZX(kk, ek, Ck, Xk) {
      if (!(Ck = AX(kk.state, he, Ck))) return;
      let Sk = kk.posAtCoords({
          x: ek.clientX,
          y: ek.clientY
        }, !1),
        {
          draggedContent: Tk
        } = kk.inputState,
        wk = Xk && Tk && function(kk, ek) {
          let Ck = kk.state.facet(be);
          return Ck.length ? Ck[0](ek) : lk.mac ? !ek.altKey : !ek.ctrlKey
        }(kk, ek) ? {
          from: Tk.from,
          to: Tk.to
        } : null,
        ik = {
          from: Sk,
          insert: Ck
        },
        Gk = kk.state.changes(wk ? [wk, ik] : ik);
      kk.focus(), kk.dispatch({
        changes: Gk,
        selection: {
          anchor: Gk.mapPos(Sk, -1),
          head: Gk.mapPos(Sk, 1)
        },
        userEvent: wk ? "move.drop" : "input.drop"
      }), kk.inputState.draggedContent = null
    }
    PX.dragstart = (kk, ek) => {
      let {
        selection: {
          main: Ck
        }
      } = kk.state;
      if (ek.target.draggable) {
        let Sk = kk.docView.tile.nearest(ek.target);
        if (Sk && Sk.isWidget()) {
          let kk = Sk.posAtStart,
            ek = kk + Sk.length;
          (kk >= Ck.to || ek <= Ck.from) && (Ck = Xk.j.range(kk, ek))
        }
      }
      let {
        inputState: Sk
      } = kk;
      return Sk.mouseSelection && (Sk.mouseSelection.dragging = !0), Sk.draggedContent = Ck, ek.dataTransfer && (ek.dataTransfer.setData("Text", AX(kk.state, De, kk.state.sliceDoc(Ck.from, Ck.to))), ek.dataTransfer.effectAllowed = "copyMove"), !1
    }, PX.dragend = kk => (kk.inputState.draggedContent = null, !1), PX.drop = (kk, ek) => {
      if (!ek.dataTransfer) return !1;
      if (kk.state.readOnly) return !0;
      let Ck = ek.dataTransfer.files;
      if (Ck && Ck.length) {
        let Xk = Array(Ck.length),
          Sk = 0,
          Tk = () => {
            ++Sk == Ck.length && ZX(kk, ek, Xk.filter((kk => null != kk)).join(kk.state.lineBreak), !1)
          };
        for (let kk = 0; kk < Ck.length; kk++) {
          let ek = new FileReader;
          ek.onerror = Tk, ek.onload = () => {
            /[\x00-\x08\x0e-\x1f]{2}/.test(ek.result) || (Xk[kk] = ek.result), Tk()
          }, ek.readAsText(Ck[kk])
        }
        return !0
      } {
        let Ck = ek.dataTransfer.getData("Text");
        if (Ck) return ZX(kk, ek, Ck, !0), !0
      }
      return !1
    }, PX.paste = (kk, ek) => {
      if (kk.state.readOnly) return !0;
      kk.observer.flush();
      let Ck = cX ? null : ek.clipboardData;
      return Ck ? (yX(kk, Ck.getData("text/plain") || Ck.getData("text/uri-list")), !0) : (function(kk) {
        let ek = kk.dom.parentNode;
        if (!ek) return;
        let Ck = ek.appendChild(document.createElement("textarea"));
        Ck.style.cssText = "position: fixed; left: -10000px; top: 10px", Ck.focus(), setTimeout((() => {
          kk.focus(), Ck.remove(), yX(kk, Ck.value)
        }), 50)
      }(kk), !1)
    };
    let aX = null;
    PX.copy = PX.cut = (kk, ek) => {
      if (!Ik(kk.contentDOM, kk.observer.selectionRange)) return !1;
      let {
        text: Ck,
        Ld: Xk,
        linewise: Sk
      } = function(kk) {
        let ek = [],
          Ck = [],
          Xk = !1;
        for (let Sk of kk.selection.Ld) Sk.empty || (ek.push(kk.sliceDoc(Sk.from, Sk.to)), Ck.push(Sk));
        if (!ek.length) {
          let Sk = -1;
          for (let {
              from: Xk
            }
            of kk.selection.Ld) {
            let Tk = kk.doc.lineAt(Xk);
            Tk.number > Sk && (ek.push(Tk.text), Ck.push({
              from: Tk.from,
              to: Math.min(kk.doc.length, Tk.to + 1)
            })), Sk = Tk.number
          }
          Xk = !0
        }
        return {
          text: AX(kk, De, ek.join(kk.lineBreak)),
          Ld: Ck,
          linewise: Xk
        }
      }(kk.state);
      if (!Ck && !Sk) return !1;
      aX = Sk ? Ck : null, "cut" != ek.type || kk.state.readOnly || kk.dispatch({
        changes: Xk,
        scrollIntoView: !0,
        userEvent: "delete.cut"
      });
      let Tk = cX ? null : ek.clipboardData;
      return Tk ? (Tk.clearData(), Tk.setData("text/plain", Ck), !0) : (function(kk, ek) {
        let Ck = kk.dom.parentNode;
        if (!Ck) return;
        let Xk = Ck.appendChild(document.createElement("textarea"));
        Xk.style.cssText = "position: fixed; left: -10000px; top: 10px", Xk.value = ek, Xk.focus(), Xk.selectionEnd = ek.length, Xk.selectionStart = 0, setTimeout((() => {
          Xk.remove(), kk.focus()
        }), 50)
      }(kk, Ck), !1)
    };
    const qX = Xk.b.define();

    function bX(kk, ek) {
      let Ck = [];
      for (let Xk of kk.facet(ze)) {
        let Sk = Xk(kk, ek);
        Sk && Ck.push(Sk)
      }
      return Ck.length ? kk.update({
        effects: Ck,
        annotations: qX.of(!0)
      }) : null
    }

    function rX(kk) {
      setTimeout((() => {
        let ek = kk.hasFocus;
        if (ek != kk.inputState.notifiedFocused) {
          let Ck = bX(kk.state, ek);
          Ck ? kk.dispatch(Ck) : kk.update([])
        }
      }), 10)
    }
    xX.focus = kk => {
      kk.inputState.lastFocusTime = Date.now(), kk.scrollDOM.scrollTop || !kk.inputState.lastScrollTop && !kk.inputState.lastScrollLeft || (kk.scrollDOM.scrollTop = kk.inputState.lastScrollTop, kk.scrollDOM.scrollLeft = kk.inputState.lastScrollLeft), rX(kk)
    }, xX.blur = kk => {
      kk.observer.clearSelectionRange(), rX(kk)
    }, xX.compositionstart = xX.compositionupdate = kk => {
      kk.observer.editContext || (null == kk.inputState.compositionFirstChange && (kk.inputState.compositionFirstChange = !0), kk.inputState.composing < 0 && (kk.inputState.composing = 0))
    }, xX.compositionend = kk => {
      kk.observer.editContext || (kk.inputState.composing = -1, kk.inputState.compositionEndedAt = Date.now(), kk.inputState.compositionPendingKey = !0, kk.inputState.compositionPendingChange = kk.observer.pendingRecords().length > 0, kk.inputState.compositionFirstChange = null, lk.chrome && lk.android ? kk.observer.flushSoon() : kk.inputState.compositionPendingChange ? Promise.resolve().then((() => kk.observer.flush())) : setTimeout((() => {
        kk.inputState.composing < 0 && kk.docView.hasComposition && kk.update([])
      }), 50))
    }, xX.contextmenu = kk => {
      kk.inputState.lastContextMenu = Date.now()
    }, PX.beforeinput = (kk, ek) => {
      var Ck, Xk;
      if ("insertText" != ek.inputType && "insertCompositionText" != ek.inputType || (kk.inputState.insertingText = ek.data, kk.inputState.insertingTextAt = Date.now()), "insertReplacementText" == ek.inputType && kk.observer.editContext) {
        let Xk = null === (Ck = ek.dataTransfer) || void 0 === Ck ? void 0 : Ck.getData("text/plain"),
          Sk = ek.getTargetRanges();
        if (Xk && Sk.length) {
          let ek = Sk[0],
            Ck = kk.posAtDOM(ek.startContainer, ek.startOffset),
            Tk = kk.posAtDOM(ek.endContainer, ek.endOffset);
          return TX(kk, {
            from: Ck,
            to: Tk,
            insert: kk.state.toText(Xk)
          }, null), !0
        }
      }
      let Sk;
      if (lk.chrome && lk.android && (Sk = dX.find((kk => kk.inputType == ek.inputType))) && (kk.observer.delayAndroidKey(Sk.key, Sk.keyCode), "Backspace" == Sk.key || "Delete" == Sk.key)) {
        let ek = (null === (Xk = window.visualViewport) || void 0 === Xk ? void 0 : Xk.height) || 0;
        setTimeout((() => {
          var Ck;
          ((null === (Ck = window.visualViewport) || void 0 === Ck ? void 0 : Ck.height) || 0) > ek + 10 && kk.hasFocus && (kk.contentDOM.blur(), kk.focus())
        }), 100)
      }
      return lk.ios && "deleteContentForward" == ek.inputType && kk.observer.flushSoon(), lk.safari && "insertText" == ek.inputType && kk.inputState.composing >= 0 && setTimeout((() => xX.compositionend(kk, ek)), 20), !1
    };
    const MX = new Set;
    const jX = ["pre-wrap", "normal", "pre-line", "break-spaces"];
    let LX = !1;

    function zX() {
      LX = !1
    }
    class hX {
      constructor(kk) {
        this.lineWrapping = kk, this.doc = Xk.F.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
      }
      heightForGap(kk, ek) {
        let Ck = this.doc.lineAt(ek).number - this.doc.lineAt(kk).number + 1;
        return this.lineWrapping && (Ck += Math.max(0, Math.ceil((ek - kk - Ck * this.lineLength * .5) / this.lineLength))), this.lineHeight * Ck
      }
      heightForLine(kk) {
        if (!this.lineWrapping) return this.lineHeight;
        return (1 + Math.max(0, Math.ceil((kk - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight
      }
      setDoc(kk) {
        return this.doc = kk, this
      }
      mustRefreshForWrapping(kk) {
        return jX.indexOf(kk) > -1 != this.lineWrapping
      }
      mustRefreshForHeights(kk) {
        let ek = !1;
        for (let Ck = 0; Ck < kk.length; Ck++) {
          let Xk = kk[Ck];
          Xk < 0 ? Ck++ : this.heightSamples[Math.floor(10 * Xk)] || (ek = !0, this.heightSamples[Math.floor(10 * Xk)] = !0)
        }
        return ek
      }
      refresh(kk, ek, Ck, Xk, Sk, Tk) {
        let wk = jX.indexOf(kk) > -1,
          ik = Math.abs(ek - this.lineHeight) > .3 || this.lineWrapping != wk || Math.abs(Ck - this.charWidth) > .1;
        if (this.lineWrapping = wk, this.lineHeight = ek, this.charWidth = Ck, this.textHeight = Xk, this.lineLength = Sk, ik) {
          this.heightSamples = {};
          for (let kk = 0; kk < Tk.length; kk++) {
            let ek = Tk[kk];
            ek < 0 ? kk++ : this.heightSamples[Math.floor(10 * ek)] = !0
          }
        }
        return ik
      }
    }
    class DX {
      constructor(kk, ek) {
        this.from = kk, this.heights = ek, this.index = 0
      }
      get more() {
        return this.index < this.heights.length
      }
    }
    class EX {
      constructor(kk, ek, Ck, Xk, Sk) {
        this.from = kk, this.length = ek, this.top = Ck, this.height = Xk, this._content = Sk
      }
      get type() {
        return "number" == typeof this._content ? bk.Text : Array.isArray(this._content) ? this._content : this._content.type
      }
      get to() {
        return this.from + this.length
      }
      get bottom() {
        return this.top + this.height
      }
      get widget() {
        return this._content instanceof Lk ? this._content.widget : null
      }
      get widgetLineBreaks() {
        return "number" == typeof this._content ? this._content : 0
      }
      join(kk) {
        let ek = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(kk._content) ? kk._content : [kk]);
        return new EX(this.from, this.length + kk.length, this.top, this.height + kk.height, ek)
      }
    }
    var sX = function(kk) {
      return kk[kk.ByPos = 0] = "ByPos", kk[kk.ByHeight = 1] = "ByHeight", kk[kk.ByPosNoHeight = 2] = "ByPosNoHeight", kk
    }(sX || (sX = {}));
    const IX = .001;
    class tX {
      constructor(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.length = kk, this.height = ek, this.flags = Ck
      }
      get outdated() {
        return (2 & this.flags) > 0
      }
      set outdated(kk) {
        this.flags = (kk ? 2 : 0) | -3 & this.flags
      }
      setHeight(kk) {
        this.height != kk && (Math.abs(this.height - kk) > IX && (LX = !0), this.height = kk)
      }
      replace(kk, ek, Ck) {
        return tX.of(Ck)
      }
      decomposeLeft(kk, ek) {
        ek.push(this)
      }
      decomposeRight(kk, ek) {
        ek.push(this)
      }
      applyChanges(kk, ek, Ck, Xk) {
        let Sk = this,
          Tk = Ck.doc;
        for (let wk = Xk.length - 1; wk >= 0; wk--) {
          let {
            fromA: ik,
            toA: Gk,
            fromB: Vk,
            toB: Yk
          } = Xk[wk], dk = Sk.lineAt(ik, sX.ByPosNoHeight, Ck.setDoc(ek), 0, 0), uk = dk.to >= Gk ? dk : Sk.lineAt(Gk, sX.ByPosNoHeight, Ck, 0, 0);
          for (Yk += uk.to - Gk, Gk = uk.to; wk > 0 && dk.from <= Xk[wk - 1].toA;) ik = Xk[wk - 1].fromA, Vk = Xk[wk - 1].fromB, wk--, ik < dk.from && (dk = Sk.lineAt(ik, sX.ByPosNoHeight, Ck, 0, 0));
          Vk += dk.from - ik, ik = dk.from;
          let Kk = BX.build(Ck.setDoc(Tk), kk, Vk, Yk);
          Sk = WX(Sk, Sk.replace(ik, Gk, Kk))
        }
        return Sk.updateHeight(Ck, 0)
      }
      static empty() {
        return new mX(0, 0, 0)
      }
      static of (kk) {
        if (1 == kk.length) return kk[0];
        let ek = 0,
          Ck = kk.length,
          Xk = 0,
          Sk = 0;
        for (;;)
          if (ek == Ck)
            if (Xk > 2 * Sk) {
              let Sk = kk[ek - 1];
              Sk.break ? kk.splice(--ek, 1, Sk.left, null, Sk.right) : kk.splice(--ek, 1, Sk.left, Sk.right), Ck += 1 + Sk.break, Xk -= Sk.size
            } else {
              if (!(Sk > 2 * Xk)) break;
              {
                let ek = kk[Ck];
                ek.break ? kk.splice(Ck, 1, ek.left, null, ek.right) : kk.splice(Ck, 1, ek.left, ek.right), Ck += 2 + ek.break, Sk -= ek.size
              }
            }
        else if (Xk < Sk) {
          let Ck = kk[ek++];
          Ck && (Xk += Ck.size)
        } else {
          let ek = kk[--Ck];
          ek && (Sk += ek.size)
        }
        let Tk = 0;
        return null == kk[ek - 1] ? (Tk = 1, ek--) : null == kk[ek] && (Tk = 1, Ck++), new gX(tX.of(kk.slice(0, ek)), Tk, tX.of(kk.slice(Ck)))
      }
    }

    function WX(kk, ek) {
      return kk == ek ? kk : (kk.constructor != ek.constructor && (LX = !0), ek)
    }
    tX.prototype.size = 1;
    const HX = rk.replace({});
    class vX extends tX {
      constructor(kk, ek, Ck) {
        super(kk, ek), this.deco = Ck, this.spaceAbove = 0
      }
      mainBlock(kk, ek) {
        return new EX(ek, this.length, kk + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0)
      }
      blockAt(kk, ek, Ck, Xk) {
        return this.spaceAbove && kk < Ck + this.spaceAbove ? new EX(Xk, 0, Ck, this.spaceAbove, HX) : this.mainBlock(Ck, Xk)
      }
      lineAt(kk, ek, Ck, Xk, Sk) {
        let Tk = this.mainBlock(Xk, Sk);
        return this.spaceAbove ? this.blockAt(0, Ck, Xk, Sk).join(Tk) : Tk
      }
      forEachLine(kk, ek, Ck, Xk, Sk, Tk) {
        kk <= Sk + this.length && ek >= Sk && Tk(this.lineAt(0, sX.ByPos, Ck, Xk, Sk))
      }
      setMeasuredHeight(kk) {
        let ek = kk.heights[kk.index++];
        ek < 0 ? (this.spaceAbove = -ek, ek = kk.heights[kk.index++]) : this.spaceAbove = 0, this.setHeight(ek)
      }
      updateHeight(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ck = arguments.length > 3 ? arguments[3] : void 0;
        return Ck && Ck.from <= ek && Ck.more && this.setMeasuredHeight(Ck), this.outdated = !1, this
      }
      toString() {
        return `block(${this.length})`
      }
    }
    class mX extends vX {
      constructor(kk, ek, Ck) {
        super(kk, ek, null), this.collapsed = 0, this.widgetHeight = 0, this.breaks = 0, this.spaceAbove = Ck
      }
      mainBlock(kk, ek) {
        return new EX(ek, this.length, kk + this.spaceAbove, this.height - this.spaceAbove, this.breaks)
      }
      replace(kk, ek, Ck) {
        let Xk = Ck[0];
        return 1 == Ck.length && (Xk instanceof mX || Xk instanceof OX && 4 & Xk.flags) && Math.abs(this.length - Xk.length) < 10 ? (Xk instanceof OX ? Xk = new mX(Xk.length, this.height, this.spaceAbove) : Xk.height = this.height, this.outdated || (Xk.outdated = !1), Xk) : tX.of(Ck)
      }
      updateHeight(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ck = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Xk = arguments.length > 3 ? arguments[3] : void 0;
        return Xk && Xk.from <= ek && Xk.more ? this.setMeasuredHeight(Xk) : (Ck || this.outdated) && (this.spaceAbove = 0, this.setHeight(Math.max(this.widgetHeight, kk.heightForLine(this.length - this.collapsed)) + this.breaks * kk.lineHeight)), this.outdated = !1, this
      }
      toString() {
        return `line(${this.length}${this.collapsed?-this.collapsed:""}${this.widgetHeight?":"+this.widgetHeight:""})`
      }
    }
    class OX extends tX {
      constructor(kk) {
        super(kk, 0)
      }
      heightMetrics(kk, ek) {
        let Ck, Xk = kk.doc.lineAt(ek).number,
          Sk = kk.doc.lineAt(ek + this.length).number,
          Tk = Sk - Xk + 1,
          wk = 0;
        if (kk.lineWrapping) {
          let ek = Math.min(this.height, kk.lineHeight * Tk);
          Ck = ek / Tk, this.length > Tk + 1 && (wk = (this.height - ek) / (this.length - Tk - 1))
        } else Ck = this.height / Tk;
        return {
          firstLine: Xk,
          lastLine: Sk,
          perLine: Ck,
          perChar: wk
        }
      }
      blockAt(kk, ek, Ck, Xk) {
        let {
          firstLine: Sk,
          lastLine: Tk,
          perLine: wk,
          perChar: ik
        } = this.heightMetrics(ek, Xk);
        if (ek.lineWrapping) {
          let Sk = Xk + (kk < ek.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (kk - Ck) / this.height)) * this.length)),
            Tk = ek.doc.lineAt(Sk),
            Gk = wk + Tk.length * ik,
            Vk = Math.max(Ck, kk - Gk / 2);
          return new EX(Tk.from, Tk.length, Vk, Gk, 0)
        } {
          let Xk = Math.max(0, Math.min(Tk - Sk, Math.floor((kk - Ck) / wk))),
            {
              from: ik,
              length: Gk
            } = ek.doc.line(Sk + Xk);
          return new EX(ik, Gk, Ck + wk * Xk, wk, 0)
        }
      }
      lineAt(kk, ek, Ck, Xk, Sk) {
        if (ek == sX.ByHeight) return this.blockAt(kk, Ck, Xk, Sk);
        if (ek == sX.ByPosNoHeight) {
          let {
            from: ek,
            to: Xk
          } = Ck.doc.lineAt(kk);
          return new EX(ek, Xk - ek, 0, 0, 0)
        }
        let {
          firstLine: Tk,
          perLine: wk,
          perChar: ik
        } = this.heightMetrics(Ck, Sk), Gk = Ck.doc.lineAt(kk), Vk = wk + Gk.length * ik, Yk = Gk.number - Tk, dk = Xk + wk * Yk + ik * (Gk.from - Sk - Yk);
        return new EX(Gk.from, Gk.length, Math.max(Xk, Math.min(dk, Xk + this.height - Vk)), Vk, 0)
      }
      forEachLine(kk, ek, Ck, Xk, Sk, Tk) {
        kk = Math.max(kk, Sk), ek = Math.min(ek, Sk + this.length);
        let {
          firstLine: wk,
          perLine: ik,
          perChar: Gk
        } = this.heightMetrics(Ck, Sk);
        for (let Vk = kk, Yk = Xk; Vk <= ek;) {
          let ek = Ck.doc.lineAt(Vk);
          if (Vk == kk) {
            let Ck = ek.number - wk;
            Yk += ik * Ck + Gk * (kk - Sk - Ck)
          }
          let Xk = ik + Gk * ek.length;
          Tk(new EX(ek.from, ek.length, Yk, Xk, 0)), Yk += Xk, Vk = ek.to + 1
        }
      }
      replace(kk, ek, Ck) {
        let Xk = this.length - ek;
        if (Xk > 0) {
          let kk = Ck[Ck.length - 1];
          kk instanceof OX ? Ck[Ck.length - 1] = new OX(kk.length + Xk) : Ck.push(null, new OX(Xk - 1))
        }
        if (kk > 0) {
          let ek = Ck[0];
          ek instanceof OX ? Ck[0] = new OX(kk + ek.length) : Ck.unshift(new OX(kk - 1), null)
        }
        return tX.of(Ck)
      }
      decomposeLeft(kk, ek) {
        ek.push(new OX(kk - 1), null)
      }
      decomposeRight(kk, ek) {
        ek.push(null, new OX(this.length - kk - 1))
      }
      updateHeight(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ck = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Xk = arguments.length > 3 ? arguments[3] : void 0,
          Sk = ek + this.length;
        if (Xk && Xk.from <= ek + this.length && Xk.more) {
          let Ck = [],
            Tk = Math.max(ek, Xk.from),
            wk = -1;
          for (Xk.from > ek && Ck.push(new OX(Xk.from - ek - 1).updateHeight(kk, ek)); Tk <= Sk && Xk.more;) {
            let ek = kk.doc.lineAt(Tk).length;
            Ck.length && Ck.push(null);
            let Sk = Xk.heights[Xk.index++],
              ik = 0;
            Sk < 0 && (ik = -Sk, Sk = Xk.heights[Xk.index++]), -1 == wk ? wk = Sk : Math.abs(Sk - wk) >= IX && (wk = -2);
            let Gk = new mX(ek, Sk, ik);
            Gk.outdated = !1, Ck.push(Gk), Tk += ek + 1
          }
          Tk <= Sk && Ck.push(null, new OX(Sk - Tk).updateHeight(kk, Tk));
          let ik = tX.of(Ck);
          return (wk < 0 || Math.abs(ik.height - this.height) >= IX || Math.abs(wk - this.heightMetrics(kk, ek).perLine) >= IX) && (LX = !0), WX(this, ik)
        }
        return (Ck || this.outdated) && (this.setHeight(kk.heightForGap(ek, ek + this.length)), this.outdated = !1), this
      }
      toString() {
        return `gap(${this.length})`
      }
    }
    class gX extends tX {
      constructor(kk, ek, Ck) {
        super(kk.length + ek + Ck.length, kk.height + Ck.height, ek | (kk.outdated || Ck.outdated ? 2 : 0)), this.left = kk, this.right = Ck, this.size = kk.size + Ck.size
      }
      get break() {
        return 1 & this.flags
      }
      blockAt(kk, ek, Ck, Xk) {
        let Sk = Ck + this.left.height;
        return kk < Sk ? this.left.blockAt(kk, ek, Ck, Xk) : this.right.blockAt(kk, ek, Sk, Xk + this.left.length + this.break)
      }
      lineAt(kk, ek, Ck, Xk, Sk) {
        let Tk = Xk + this.left.height,
          wk = Sk + this.left.length + this.break,
          ik = ek == sX.ByHeight ? kk < Tk : kk < wk,
          Gk = ik ? this.left.lineAt(kk, ek, Ck, Xk, Sk) : this.right.lineAt(kk, ek, Ck, Tk, wk);
        if (this.break || (ik ? Gk.to < wk : Gk.from > wk)) return Gk;
        let Vk = ek == sX.ByPosNoHeight ? sX.ByPosNoHeight : sX.ByPos;
        return ik ? Gk.join(this.right.lineAt(wk, Vk, Ck, Tk, wk)) : this.left.lineAt(wk, Vk, Ck, Xk, Sk).join(Gk)
      }
      forEachLine(kk, ek, Ck, Xk, Sk, Tk) {
        let wk = Xk + this.left.height,
          ik = Sk + this.left.length + this.break;
        if (this.break) kk < ik && this.left.forEachLine(kk, ek, Ck, Xk, Sk, Tk), ek >= ik && this.right.forEachLine(kk, ek, Ck, wk, ik, Tk);
        else {
          let Gk = this.lineAt(ik, sX.ByPos, Ck, Xk, Sk);
          kk < Gk.from && this.left.forEachLine(kk, Gk.from - 1, Ck, Xk, Sk, Tk), Gk.to >= kk && Gk.from <= ek && Tk(Gk), ek > Gk.to && this.right.forEachLine(Gk.to + 1, ek, Ck, wk, ik, Tk)
        }
      }
      replace(kk, ek, Ck) {
        let Xk = this.left.length + this.break;
        if (ek < Xk) return this.balanced(this.left.replace(kk, ek, Ck), this.right);
        if (kk > this.left.length) return this.balanced(this.left, this.right.replace(kk - Xk, ek - Xk, Ck));
        let Sk = [];
        kk > 0 && this.decomposeLeft(kk, Sk);
        let Tk = Sk.length;
        for (let wk of Ck) Sk.push(wk);
        if (kk > 0 && NX(Sk, Tk - 1), ek < this.length) {
          let kk = Sk.length;
          this.decomposeRight(ek, Sk), NX(Sk, kk)
        }
        return tX.of(Sk)
      }
      decomposeLeft(kk, ek) {
        let Ck = this.left.length;
        if (kk <= Ck) return this.left.decomposeLeft(kk, ek);
        ek.push(this.left), this.break && (Ck++, kk >= Ck && ek.push(null)), kk > Ck && this.right.decomposeLeft(kk - Ck, ek)
      }
      decomposeRight(kk, ek) {
        let Ck = this.left.length,
          Xk = Ck + this.break;
        if (kk >= Xk) return this.right.decomposeRight(kk - Xk, ek);
        kk < Ck && this.left.decomposeRight(kk, ek), this.break && kk < Xk && ek.push(null), ek.push(this.right)
      }
      balanced(kk, ek) {
        return kk.size > 2 * ek.size || ek.size > 2 * kk.size ? tX.of(this.break ? [kk, null, ek] : [kk, ek]) : (this.left = WX(this.left, kk), this.right = WX(this.right, ek), this.setHeight(kk.height + ek.height), this.outdated = kk.outdated || ek.outdated, this.size = kk.size + ek.size, this.length = kk.length + this.break+ek.length, this)
      }
      updateHeight(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ck = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Xk = arguments.length > 3 ? arguments[3] : void 0,
          {
            left: Sk,
            right: Tk
          } = this,
          wk = ek + Sk.length + this.break,
          ik = null;
        return Xk && Xk.from <= ek + Sk.length && Xk.more ? ik = Sk = Sk.updateHeight(kk, ek, Ck, Xk) : Sk.updateHeight(kk, ek, Ck), Xk && Xk.from <= wk + Tk.length && Xk.more ? ik = Tk = Tk.updateHeight(kk, wk, Ck, Xk) : Tk.updateHeight(kk, wk, Ck), ik ? this.balanced(Sk, Tk) : (this.height = this.left.height + this.right.height, this.outdated = !1, this)
      }
      toString() {
        return this.left + (this.break ? " " : "-") + this.right
      }
    }

    function NX(kk, ek) {
      let Ck, Xk;
      null == kk[ek] && (Ck = kk[ek - 1]) instanceof OX && (Xk = kk[ek + 1]) instanceof OX && kk.splice(ek - 1, 3, new OX(Ck.length + 1 + Xk.length))
    }
    class BX {
      constructor(kk, ek) {
        this.pos = kk, this.oracle = ek, this.nodes = [], this.lineStart = -1, this.lineEnd = -1, this.covering = null, this.writtenTo = kk
      }
      get isCovered() {
        return this.covering && this.nodes[this.nodes.length - 1] == this.covering
      }
      span(kk, ek) {
        if (this.lineStart > -1) {
          let kk = Math.min(ek, this.lineEnd),
            Ck = this.nodes[this.nodes.length - 1];
          Ck instanceof mX ? Ck.length += kk - this.pos : (kk > this.pos || !this.isCovered) && this.nodes.push(new mX(kk - this.pos, -1, 0)), this.writtenTo = kk, ek > kk && (this.nodes.push(null), this.writtenTo++, this.lineStart = -1)
        }
        this.pos = ek
      }
      point(kk, ek, Ck) {
        if (kk < ek || Ck.heightRelevant) {
          let Xk = Ck.widget ? Ck.widget.estimatedHeight : 0,
            Sk = Ck.widget ? Ck.widget.lineBreaks : 0;
          Xk < 0 && (Xk = this.oracle.lineHeight);
          let Tk = ek - kk;
          Ck.block ? this.addBlock(new vX(Tk, Xk, Ck)) : (Tk || Sk || Xk >= 5) && this.addLineDeco(Xk, Sk, Tk)
        } else ek > kk && this.span(kk, ek);
        this.lineEnd > -1 && this.lineEnd < this.pos && (this.lineEnd = this.oracle.doc.lineAt(this.pos).to)
      }
      enterLine() {
        if (this.lineStart > -1) return;
        let {
          from: kk,
          to: ek
        } = this.oracle.doc.lineAt(this.pos);
        this.lineStart = kk, this.lineEnd = ek, this.writtenTo < kk && ((this.writtenTo < kk - 1 || null == this.nodes[this.nodes.length - 1]) && this.nodes.push(this.blankContent(this.writtenTo, kk - 1)), this.nodes.push(null)), this.pos > kk && this.nodes.push(new mX(this.pos - kk, -1, 0)), this.writtenTo = this.pos
      }
      blankContent(kk, ek) {
        let Ck = new OX(ek - kk);
        return this.oracle.doc.lineAt(kk).to == ek && (Ck.flags |= 4), Ck
      }
      ensureLine() {
        this.enterLine();
        let kk = this.nodes.length ? this.nodes[this.nodes.length - 1] : null;
        if (kk instanceof mX) return kk;
        let ek = new mX(0, -1, 0);
        return this.nodes.push(ek), ek
      }
      addBlock(kk) {
        this.enterLine();
        let ek = kk.deco;
        ek && ek.startSide > 0 && !this.isCovered && this.ensureLine(), this.nodes.push(kk), this.writtenTo = this.pos = this.pos + kk.length, ek && ek.endSide > 0 && (this.covering = kk)
      }
      addLineDeco(kk, ek, Ck) {
        let Xk = this.ensureLine();
        Xk.length += Ck, Xk.collapsed += Ck, Xk.widgetHeight = Math.max(Xk.widgetHeight, kk), Xk.breaks += ek, this.writtenTo = this.pos = this.pos + Ck
      }
      finish(kk) {
        let ek = 0 == this.nodes.length ? null : this.nodes[this.nodes.length - 1];
        !(this.lineStart > -1) || ek instanceof mX || this.isCovered ? (this.writtenTo < this.pos || null == ek) && this.nodes.push(this.blankContent(this.writtenTo, this.pos)) : this.nodes.push(new mX(0, -1, 0));
        let Ck = kk;
        for (let Xk of this.nodes) Xk instanceof mX && Xk.updateHeight(this.oracle, Ck), Ck += Xk ? Xk.length : 1;
        return this.nodes
      }
      static build(kk, ek, Ck, Sk) {
        let Tk = new BX(Ck, kk);
        return Xk.z.spans(ek, Ck, Sk, Tk, 0), Tk.finish(Ck)
      }
    }
    class FX {
      constructor() {
        this.changes = []
      }
      compareRange() {}
      comparePoint(kk, ek, Ck, Xk) {
        (kk < ek || Ck && Ck.heightRelevant || Xk && Xk.heightRelevant) && hk(kk, ek, this.changes, 5)
      }
    }

    function kS(kk, ek) {
      let Ck = kk.getBoundingClientRect(),
        Xk = kk.ownerDocument,
        Sk = Xk.defaultView || window,
        Tk = Math.max(0, Ck.left),
        wk = Math.min(Sk.innerWidth, Ck.right),
        ik = Math.max(0, Ck.top),
        Gk = Math.min(Sk.innerHeight, Ck.bottom);
      for (let Vk = kk.parentNode; Vk && Vk != Xk.body;)
        if (1 == Vk.nodeType) {
          let ek = Vk,
            Ck = window.getComputedStyle(ek);
          if ((ek.scrollHeight > ek.clientHeight || ek.scrollWidth > ek.clientWidth) && "visible" != Ck.overflow) {
            let Ck = ek.getBoundingClientRect();
            Tk = Math.max(Tk, Ck.left), wk = Math.min(wk, Ck.right), ik = Math.max(ik, Ck.top), Gk = Math.min(Vk == kk.parentNode ? Sk.innerHeight : Gk, Ck.bottom)
          }
          Vk = "absolute" == Ck.position || "fixed" == Ck.position ? ek.offsetParent : ek.parentNode
        } else {
          if (11 != Vk.nodeType) break;
          Vk = Vk.host
        } return {
        left: Tk - Ck.left,
        right: Math.max(Tk, wk) - Ck.left,
        top: ik - (Ck.top + ek),
        bottom: Math.max(ik, Gk) - (Ck.top + ek)
      }
    }

    function eS(kk, ek) {
      let Ck = kk.getBoundingClientRect();
      return {
        left: 0,
        right: Ck.right - Ck.left,
        top: ek,
        bottom: Ck.bottom - (Ck.top + ek)
      }
    }
    class CS {
      constructor(kk, ek, Ck, Xk) {
        this.from = kk, this.to = ek, this.size = Ck, this.displaySize = Xk
      }
      static same(kk, ek) {
        if (kk.length != ek.length) return !1;
        for (let Ck = 0; Ck < kk.length; Ck++) {
          let Xk = kk[Ck],
            Sk = ek[Ck];
          if (Xk.from != Sk.from || Xk.to != Sk.to || Xk.size != Sk.size) return !1
        }
        return !0
      }
      draw(kk, ek) {
        return rk.replace({
          widget: new XS(this.displaySize * (ek ? kk.scaleY : kk.scaleX), ek)
        }).range(this.from, this.to)
      }
    }
    class XS extends qk {
      constructor(kk, ek) {
        super(), this.size = kk, this.vertical = ek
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
    class SS {
      constructor(kk, ek) {
        this.view = kk, this.state = ek, this.pixelViewport = {
          left: 0,
          right: window.innerWidth,
          top: 0,
          bottom: 0
        }, this.inView = !0, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scaleX = 1, this.scaleY = 1, this.scrollOffset = 0, this.scrolledToBottom = !1, this.scrollAnchorPos = 0, this.scrollAnchorHeight = -1, this.scaler = iS, this.scrollTarget = null, this.printing = !1, this.mustMeasureContent = !0, this.defaultTextDirection = Ve.LTR, this.pCk = [], this.mustEnforceCursorAssoc = !1;
        let Ck = ek.facet(kC).some((kk => "function" != typeof kk && "cm-lineWrapping" == kk.class));
        this.heightOracle = new hX(Ck), this.stateDeco = GS(ek), this.heightMap = tX.empty().applyChanges(this.stateDeco, Xk.F.empty, this.heightOracle.setDoc(ek.doc), [new VC(0, 0, 0, ek.doc.length)]);
        for (let Xk = 0; Xk < 2 && (this.viewport = this.getViewport(0, null), this.updateForViewport()); Xk++);
        this.updateViewportLines(), this.lineGaps = this.ensureLineGaps([]), this.lineGapDeco = rk.set(this.lineGaps.map((kk => kk.draw(this, !1)))), this.scrollParent = kk.scrollDOM, this.computeVisibleRanges()
      }
      updateForViewport() {
        let kk = [this.viewport],
          {
            main: ek
          } = this.state.selection;
        for (let Ck = 0; Ck <= 1; Ck++) {
          let Xk = Ck ? ek.head : ek.anchor;
          if (!kk.some((kk => {
              let {
                from: ek,
                to: Ck
              } = kk;
              return Xk >= ek && Xk <= Ck
            }))) {
            let {
              from: ek,
              to: Ck
            } = this.lineBlockAt(Xk);
            kk.push(new oS(ek, Ck))
          }
        }
        return this.viewports = kk.sort(((kk, ek) => kk.from - ek.from)), this.updateScaler()
      }
      updateScaler() {
        let kk = this.scaler;
        return this.scaler = this.heightMap.height <= 7e6 ? iS : new VS(this.heightOracle, this.heightMap, this.viewports), kk.eq(this.scaler) ? 0 : 2
      }
      updateViewportLines() {
        this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (kk => {
          this.viewportLines.push(YS(kk, this.scaler))
        }))
      }
      update(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.state = kk.state;
        let Ck = this.stateDeco;
        this.stateDeco = GS(this.state);
        let Sk = kk.changedRanges,
          Tk = VC.extendWithRanges(Sk, function(kk, ek, Ck) {
            let Sk = new FX;
            return Xk.z.compare(kk, ek, Ck, Sk, 0), Sk.changes
          }(Ck, this.stateDeco, kk ? kk.changes : Xk.ChangeSet.empty(this.state.doc.length))),
          wk = this.heightMap.height,
          ik = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollOffset);
        zX(), this.heightMap = this.heightMap.applyChanges(this.stateDeco, kk.startState.doc, this.heightOracle.setDoc(this.state.doc), Tk), (this.heightMap.height != wk || LX) && (kk.flags |= 2), ik ? (this.scrollAnchorPos = kk.changes.mapPos(ik.from, -1), this.scrollAnchorHeight = ik.top) : (this.scrollAnchorPos = -1, this.scrollAnchorHeight = wk);
        let Gk = Tk.length ? this.mapViewport(this.viewport, kk.changes) : this.viewport;
        (ek && (ek.range.head < Gk.from || ek.range.head > Gk.to) || !this.viewportIsAppropriate(Gk)) && (Gk = this.getViewport(0, ek));
        let Vk = Gk.from != this.viewport.from || Gk.to != this.viewport.to;
        this.viewport = Gk, kk.flags |= this.updateForViewport(), (Vk || !kk.changes.empty || 2 & kk.flags) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps, kk.changes))), kk.flags |= this.computeVisibleRanges(kk.changes), ek && (this.scrollTarget = ek), !this.mustEnforceCursorAssoc && (kk.selectionSet || kk.focusChanged) && kk.view.lineWrapping && kk.state.selection.main.empty && kk.state.selection.main.assoc && !kk.state.facet(se) && (this.mustEnforceCursorAssoc = !0)
      }
      measure() {
        let {
          view: kk
        } = this, ek = kk.contentDOM, Ck = window.getComputedStyle(ek), Sk = this.heightOracle, Tk = Ck.whiteSpace;
        this.defaultTextDirection = "rtl" == Ck.direction ? Ve.RTL : Ve.LTR;
        let wk = this.heightOracle.mustRefreshForWrapping(Tk) || "refresh" === this.mustMeasureContent,
          ik = ek.getBoundingClientRect(),
          Gk = wk || this.mustMeasureContent || this.contentDOMHeight != ik.height;
        this.contentDOMHeight = ik.height, this.mustMeasureContent = !1;
        let Vk = 0,
          Yk = 0;
        if (ik.width && ik.height) {
          let {
            scaleX: kk,
            scaleY: Ck
          } = Bk(ek, ik);
          (kk > .005 && Math.abs(this.scaleX - kk) > .005 || Ck > .005 && Math.abs(this.scaleY - Ck) > .005) && (this.scaleX = kk, this.scaleY = Ck, Vk |= 16, wk = Gk = !0)
        }
        let dk = (parseInt(Ck.paddingTop) || 0) * this.scaleY,
          uk = (parseInt(Ck.paddingBottom) || 0) * this.scaleY;
        this.paddingTop == dk && this.paddingBottom == uk || (this.paddingTop = dk, this.paddingBottom = uk, Vk |= 18), this.editorWidth != kk.scrollDOM.clientWidth && (Sk.lineWrapping && (Gk = !0), this.editorWidth = kk.scrollDOM.clientWidth, Vk |= 16);
        let Kk = Fk(this.view.contentDOM, !1).y;
        Kk != this.scrollParent && (this.scrollParent = Kk, this.scrollAnchorHeight = -1, this.scrollOffset = 0);
        let Qk = this.getScrollOffset();
        this.scrollOffset != Qk && (this.scrollAnchorHeight = -1, this.scrollOffset = Qk), this.scrolledToBottom = Te(this.scrollParent || kk.win);
        let Jk = (this.printing ? eS : kS)(ek, this.paddingTop),
          Pk = Jk.top - this.pixelViewport.top,
          xk = Jk.bottom - this.pixelViewport.bottom;
        this.pixelViewport = Jk;
        let ck = this.pixelViewport.bottom > this.pixelViewport.top && this.pixelViewport.right > this.pixelViewport.left;
        if (ck != this.inView && (this.inView = ck, ck && (Gk = !0)), !this.inView && !this.scrollTarget && ! function(kk) {
            let ek = kk.getBoundingClientRect(),
              Ck = kk.ownerDocument.defaultView || window;
            return ek.left < Ck.innerWidth && ek.right > 0 && ek.top < Ck.innerHeight && ek.bottom > 0
          }(kk.dom)) return 0;
        let Ak = ik.width;
        if (this.contentDOMWidth == Ak && this.editorHeight == kk.scrollDOM.clientHeight || (this.contentDOMWidth = ik.width, this.editorHeight = kk.scrollDOM.clientHeight, Vk |= 16), Gk) {
          let ek = kk.docView.measureVisibleLineHeights(this.viewport);
          if (Sk.mustRefreshForHeights(ek) && (wk = !0), wk || Sk.lineWrapping && Math.abs(Ak - this.contentDOMWidth) > Sk.charWidth) {
            let {
              lineHeight: Ck,
              charWidth: Xk,
              textHeight: ik
            } = kk.docView.measureTextSize();
            wk = Ck > 0 && Sk.refresh(Tk, Ck, Xk, ik, Math.max(5, Ak / Xk), ek), wk && (kk.docView.minWidth = 0, Vk |= 16)
          }
          Pk > 0 && xk > 0 ? Yk = Math.max(Pk, xk) : Pk < 0 && xk < 0 && (Yk = Math.min(Pk, xk)), zX();
          for (let Ck of this.viewports) {
            let Tk = Ck.from == this.viewport.from ? ek : kk.docView.measureVisibleLineHeights(Ck);
            this.heightMap = (wk ? tX.empty().applyChanges(this.stateDeco, Xk.F.empty, this.heightOracle, [new VC(0, 0, 0, kk.state.doc.length)]) : this.heightMap).updateHeight(Sk, 0, wk, new DX(Ck.from, Tk))
          }
          LX && (Vk |= 2)
        }
        let yk = !this.viewportIsAppropriate(this.viewport, Yk) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
        return yk && (2 & Vk && (Vk |= this.updateScaler()), this.viewport = this.getViewport(Yk, this.scrollTarget), Vk |= this.updateForViewport()), (2 & Vk || yk) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(wk ? [] : this.lineGaps, kk)), Vk |= this.computeVisibleRanges(), this.mustEnforceCursorAssoc && (this.mustEnforceCursorAssoc = !1, kk.docView.enforceCursorAssoc()), Vk
      }
      get visibleTop() {
        return this.scaler.fromDOM(this.pixelViewport.top)
      }
      get visibleBottom() {
        return this.scaler.fromDOM(this.pixelViewport.bottom)
      }
      getViewport(kk, ek) {
        let Ck = .5 - Math.max(-.5, Math.min(.5, kk / 1e3 / 2)),
          Xk = this.heightMap,
          Sk = this.heightOracle,
          {
            visibleTop: Tk,
            visibleBottom: wk
          } = this,
          ik = new oS(Xk.lineAt(Tk - 1e3 * Ck, sX.ByHeight, Sk, 0, 0).from, Xk.lineAt(wk + 1e3 * (1 - Ck), sX.ByHeight, Sk, 0, 0).to);
        if (ek) {
          let {
            head: kk
          } = ek.range;
          if (kk < ik.from || kk > ik.to) {
            let Ck, Tk = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top),
              wk = Xk.lineAt(kk, sX.ByPos, Sk, 0, 0);
            Ck = "center" == ek.y ? (wk.top + wk.bottom) / 2 - Tk / 2 : "start" == ek.y || "nearest" == ek.y && kk < ik.from ? wk.top : wk.bottom - Tk, ik = new oS(Xk.lineAt(Ck - 500, sX.ByHeight, Sk, 0, 0).from, Xk.lineAt(Ck + Tk + 500, sX.ByHeight, Sk, 0, 0).to)
          }
        }
        return ik
      }
      mapViewport(kk, ek) {
        let Ck = ek.mapPos(kk.from, -1),
          Xk = ek.mapPos(kk.to, 1);
        return new oS(this.heightMap.lineAt(Ck, sX.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(Xk, sX.ByPos, this.heightOracle, 0, 0).to)
      }
      viewportIsAppropriate(kk) {
        let {
          from: ek,
          to: Ck
        } = kk, Xk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!this.inView) return !0;
        let {
          top: Sk
        } = this.heightMap.lineAt(ek, sX.ByPos, this.heightOracle, 0, 0), {
          bottom: Tk
        } = this.heightMap.lineAt(Ck, sX.ByPos, this.heightOracle, 0, 0), {
          visibleTop: wk,
          visibleBottom: ik
        } = this;
        return (0 == ek || Sk <= wk - Math.max(10, Math.min(-Xk, 250))) && (Ck == this.state.doc.length || Tk >= ik + Math.max(10, Math.min(Xk, 250))) && Sk > wk - 2e3 && Tk < ik + 2e3
      }
      mapLineGaps(kk, ek) {
        if (!kk.length || ek.empty) return kk;
        let Ck = [];
        for (let Xk of kk) ek.touchesRange(Xk.from, Xk.to) || Ck.push(new CS(ek.mapPos(Xk.from), ek.mapPos(Xk.to), Xk.size, Xk.displaySize));
        return Ck
      }
      ensureLineGaps(kk, ek) {
        let Ck = this.heightOracle.lineWrapping,
          Sk = Ck ? 1e4 : 2e3,
          Tk = Sk >> 1,
          wk = Sk << 1;
        if (this.defaultTextDirection != Ve.LTR && !Ck) return [];
        let ik = [],
          Gk = (Sk, wk, Vk, Yk) => {
            if (wk - Sk < Tk) return;
            let dk = this.state.selection.main,
              uk = [dk.from];
            dk.empty || uk.push(dk.to);
            for (let kk of uk)
              if (kk > Sk && kk < wk) return Gk(Sk, kk - 10, Vk, Yk), void Gk(kk + 10, wk, Vk, Yk);
            let Kk = function(kk, ek) {
              for (let Ck of kk)
                if (ek(Ck)) return Ck;
              return
            }(kk, (kk => kk.from >= Vk.from && kk.to <= Vk.to && Math.abs(kk.from - Sk) < Tk && Math.abs(kk.to - wk) < Tk && !uk.some((ek => kk.from < ek && kk.to > ek))));
            if (!Kk) {
              if (wk < Vk.to && ek && Ck && ek.pCk.some((kk => kk.from <= wk && kk.to >= wk))) {
                let kk = ek.moveToLineBoundary(Xk.j.cursor(wk), !1, !0).head;
                kk > Sk && (wk = kk)
              }
              let kk = this.gapSize(Vk, Sk, wk, Yk);
              Kk = new CS(Sk, wk, kk, Ck || kk < 2e6 ? kk : 2e6)
            }
            ik.push(Kk)
          },
          Vk = ek => {
            if (ek.length < wk || ek.type != bk.Text) return;
            let Tk = function(kk, ek, Ck) {
              let Sk = [],
                Tk = kk,
                wk = 0;
              Xk.z.spans(Ck, kk, ek, {
                span() {},
                point(kk, ek) {
                  kk > Tk && (Sk.push({
                    from: Tk,
                    to: kk
                  }), wk += kk - Tk), Tk = ek
                }
              }, 20), Tk < ek && (Sk.push({
                from: Tk,
                to: ek
              }), wk += ek - Tk);
              return {
                total: wk,
                Ld: Sk
              }
            }(ek.from, ek.to, this.stateDeco);
            if (Tk.total < wk) return;
            let ik, Vk, Yk = this.scrollTarget ? this.scrollTarget.range.head : null;
            if (Ck) {
              let kk, Ck, Xk = Sk / this.heightOracle.lineLength * this.heightOracle.lineHeight;
              if (null != Yk) {
                let Sk = wS(Tk, Yk),
                  wk = ((this.visibleBottom - this.visibleTop) / 2 + Xk) / ek.height;
                kk = Sk - wk, Ck = Sk + wk
              } else kk = (this.visibleTop - ek.top - Xk) / ek.height, Ck = (this.visibleBottom - ek.top + Xk) / ek.height;
              ik = TS(Tk, kk), Vk = TS(Tk, Ck)
            } else {
              let Ck = Tk.total * this.heightOracle.charWidth,
                Xk = Sk * this.heightOracle.charWidth,
                wk = 0;
              if (Ck > 2e6)
                for (let Sk of kk) Sk.from >= ek.from && Sk.from < ek.to && Sk.size != Sk.displaySize && Sk.from * this.heightOracle.charWidth + wk < this.pixelViewport.left && (wk = Sk.size - Sk.displaySize);
              let Gk, dk, uk = this.pixelViewport.left + wk,
                Kk = this.pixelViewport.right + wk;
              if (null != Yk) {
                let kk = wS(Tk, Yk),
                  ek = ((Kk - uk) / 2 + Xk) / Ck;
                Gk = kk - ek, dk = kk + ek
              } else Gk = (uk - Xk) / Ck, dk = (Kk + Xk) / Ck;
              ik = TS(Tk, Gk), Vk = TS(Tk, dk)
            }
            ik > ek.from && Gk(ek.from, ik, ek, Tk), Vk < ek.to && Gk(Vk, ek.to, ek, Tk)
          };
        for (let Xk of this.viewportLines) Array.isArray(Xk.type) ? Xk.type.forEach(Vk) : Vk(Xk);
        return ik
      }
      gapSize(kk, ek, Ck, Xk) {
        let Sk = wS(Xk, Ck) - wS(Xk, ek);
        return this.heightOracle.lineWrapping ? kk.height * Sk : Xk.total * this.heightOracle.charWidth * Sk
      }
      updateLineGaps(kk) {
        CS.same(kk, this.lineGaps) || (this.lineGaps = kk, this.lineGapDeco = rk.set(kk.map((kk => kk.draw(this, this.heightOracle.lineWrapping)))))
      }
      computeVisibleRanges(kk) {
        let ek = this.stateDeco;
        this.lineGaps.length && (ek = ek.concat(this.lineGapDeco));
        let Ck = [];
        Xk.z.spans(ek, this.viewport.from, this.viewport.to, {
          span(kk, ek) {
            Ck.push({
              from: kk,
              to: ek
            })
          },
          point() {}
        }, 20);
        let Sk = 0;
        if (Ck.length != this.pCk.length) Sk = 12;
        else
          for (let Xk = 0; Xk < Ck.length && !(8 & Sk); Xk++) {
            let ek = this.pCk[Xk],
              Tk = Ck[Xk];
            ek.from == Tk.from && ek.to == Tk.to || (Sk |= 4, kk && kk.mapPos(ek.from, -1) == Tk.from && kk.mapPos(ek.to, 1) == Tk.to || (Sk |= 8))
          }
        return this.pCk = Ck, Sk
      }
      lineBlockAt(kk) {
        return kk >= this.viewport.from && kk <= this.viewport.to && this.viewportLines.find((ek => ek.from <= kk && ek.to >= kk)) || YS(this.heightMap.lineAt(kk, sX.ByPos, this.heightOracle, 0, 0), this.scaler)
      }
      lineBlockAtHeight(kk) {
        return kk >= this.viewportLines[0].top && kk <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((ek => ek.top <= kk && ek.bottom >= kk)) || YS(this.heightMap.lineAt(this.scaler.fromDOM(kk), sX.ByHeight, this.heightOracle, 0, 0), this.scaler)
      }
      getScrollOffset() {
        return (this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top) * this.scaleY
      }
      scrollAnchorAt(kk) {
        let ek = this.lineBlockAtHeight(kk + 8);
        return ek.from >= this.viewport.from || this.viewportLines[0].top - kk > 200 ? ek : this.viewportLines[0]
      }
      elementAtHeight(kk) {
        return YS(this.heightMap.blockAt(this.scaler.fromDOM(kk), this.heightOracle, 0, 0), this.scaler)
      }
      get docHeight() {
        return this.scaler.toDOM(this.heightMap.height)
      }
      get contentHeight() {
        return this.docHeight + this.paddingTop + this.paddingBottom
      }
    }
    class oS {
      constructor(kk, ek) {
        this.from = kk, this.to = ek
      }
    }

    function TS(kk, ek) {
      let {
        total: Ck,
        Ld: Xk
      } = kk;
      if (ek <= 0) return Xk[0].from;
      if (ek >= 1) return Xk[Xk.length - 1].to;
      let Sk = Math.floor(Ck * ek);
      for (let Tk = 0;; Tk++) {
        let {
          from: kk,
          to: ek
        } = Xk[Tk], Ck = ek - kk;
        if (Sk <= Ck) return kk + Sk;
        Sk -= Ck
      }
    }

    function wS(kk, ek) {
      let Ck = 0;
      for (let {
          from: Xk,
          to: Sk
        }
        of kk.Ld) {
        if (ek <= Sk) {
          Ck += ek - Xk;
          break
        }
        Ck += Sk - Xk
      }
      return Ck / kk.total
    }
    const iS = {
      toDOM: kk => kk,
      fromDOM: kk => kk,
      scale: 1,
      eq(kk) {
        return kk == this
      }
    };

    function GS(kk) {
      let ek = kk.facet(eC).filter((kk => "function" != typeof kk)),
        Ck = kk.facet(XC).filter((kk => "function" != typeof kk));
      return Ck.length && ek.push(Xk.z.join(Ck)), ek
    }
    class VS {
      constructor(kk, ek, Ck) {
        let Xk = 0,
          Sk = 0,
          Tk = 0;
        this.viewports = Ck.map((Ck => {
          let {
            from: Sk,
            to: Tk
          } = Ck, wk = ek.lineAt(Sk, sX.ByPos, kk, 0, 0).top, ik = ek.lineAt(Tk, sX.ByPos, kk, 0, 0).bottom;
          return Xk += ik - wk, {
            from: Sk,
            to: Tk,
            top: wk,
            bottom: ik,
            domTop: 0,
            domBottom: 0
          }
        })), this.scale = (7e6 - Xk) / (ek.height - Xk);
        for (let wk of this.viewports) wk.domTop = Tk + (wk.top - Sk) * this.scale, Tk = wk.domBottom = wk.domTop + (wk.bottom - wk.top), Sk = wk.bottom
      }
      toDOM(kk) {
        for (let ek = 0, Ck = 0, Xk = 0;; ek++) {
          let Sk = ek < this.viewports.length ? this.viewports[ek] : null;
          if (!Sk || kk < Sk.top) return Xk + (kk - Ck) * this.scale;
          if (kk <= Sk.bottom) return Sk.domTop + (kk - Sk.top);
          Ck = Sk.bottom, Xk = Sk.domBottom
        }
      }
      fromDOM(kk) {
        for (let ek = 0, Ck = 0, Xk = 0;; ek++) {
          let Sk = ek < this.viewports.length ? this.viewports[ek] : null;
          if (!Sk || kk < Sk.domTop) return Ck + (kk - Xk) / this.scale;
          if (kk <= Sk.domBottom) return Sk.top + (kk - Sk.domTop);
          Ck = Sk.bottom, Xk = Sk.domBottom
        }
      }
      eq(kk) {
        return kk instanceof VS && (this.scale == kk.scale && this.viewports.length == kk.viewports.length && this.viewports.every(((ek, Ck) => ek.from == kk.viewports[Ck].from && ek.to == kk.viewports[Ck].to)))
      }
    }

    function YS(kk, ek) {
      if (1 == ek.scale) return kk;
      let Ck = ek.toDOM(kk.top),
        Xk = ek.toDOM(kk.bottom);
      return new EX(kk.from, kk.length, Ck, Xk - Ck, Array.isArray(kk._content) ? kk._content.map((kk => YS(kk, ek))) : kk._content)
    }
    const dS = Xk.o.define({
        combine: kk => kk.join(" ")
      }),
      uS = Xk.o.define({
        combine: kk => kk.indexOf(!0) > -1
      }),
      KS = Sk.c.newName(),
      QS = Sk.c.newName(),
      JS = Sk.c.newName(),
      PS = {
        "&light": "." + QS,
        "&dark": "." + JS
      };

    function xS(kk, ek, Ck) {
      return new Sk.c(ek, {
        finish: ek => /&/.test(ek) ? ek.replace(/&\w*/, (ek => {
          if ("&" == ek) return kk;
          if (!Ck || !Ck[ek]) throw new RangeError(`Unsupported selector: ${ek}`);
          return Ck[ek]
        })) : kk + " " + ek
      })
    }
    const cS = xS("." + KS, {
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
      }, PS),
      AS = {
        childList: !0,
        characterData: !0,
        subtree: !0,
        attributes: !0,
        characterDataOldValue: !0
      },
      yS = lk.ie && lk.ie_version <= 11;
    class US {
      constructor(kk) {
        this.view = kk, this.active = !1, this.editContext = null, this.selectionRange = new ke, this.selectionChanged = !1, this.delayedFlush = -1, this.resizeTimeout = -1, this.queue = [], this.delayedAndroidKey = null, this.flushingAndroidKey = -1, this.lastChange = 0, this.scrollTargets = [], this.intersection = null, this.resizeScroll = null, this.intersecting = !1, this.gapIntersection = null, this.gaps = [], this.printQuery = null, this.parentCheck = -1, this.dom = kk.contentDOM, this.observer = new MutationObserver((ek => {
          for (let kk of ek) this.queue.push(kk);
          (lk.ie && lk.ie_version <= 11 || lk.ios && kk.composing) && ek.some((kk => "childList" == kk.type && kk.removedNodes.length || "characterData" == kk.type && kk.oldValue.length > kk.target.nodeValue.length)) ? this.flushSoon() : this.flush()
        })), !window.EditContext || !lk.android || !1 === kk.constructor.EDIT_CONTEXT || lk.chrome && lk.chrome_version < 126 || (this.editContext = new pS(kk), kk.state.facet(me) && (kk.contentDOM.editContext = this.editContext.editContext)), yS && (this.onCharData = kk => {
          this.queue.push({
            target: kk.target,
            type: "characterData",
            oldValue: kk.prevValue
          }), this.flushSoon()
        }), this.onSelectionChange = this.onSelectionChange.bind(this), this.Nx = this.Nx.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), window.matchMedia && (this.printQuery = window.matchMedia("print")), "function" == typeof ResizeObserver && (this.resizeScroll = new ResizeObserver((() => {
          var kk;
          (null === (kk = this.view.docView) || void 0 === kk ? void 0 : kk.lastUpdate) < Date.now() - 75 && this.Nx()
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
      Nx() {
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
        if (this.gapIntersection && (kk.length != this.gaps.length || this.gaps.some(((ek, Ck) => ek != kk[Ck])))) {
          this.gapIntersection.disconnect();
          for (let ek of kk) this.gapIntersection.observe(ek);
          this.gaps = kk
        }
      }
      onSelectionChange(kk) {
        let ek = this.selectionChanged;
        if (!this.readSelectionRange() || this.delayedAndroidKey) return;
        let {
          view: Ck
        } = this, Xk = this.selectionRange;
        if (Ck.state.facet(me) ? Ck.root.activeElement != this.dom : !Ik(this.dom, Xk)) return;
        let Sk = Xk.anchorNode && Ck.docView.tile.nearest(Xk.anchorNode);
        Sk && Sk.isWidget() && Sk.widget.ignoreEvent(kk) ? ek || (this.selectionChanged = !1) : (lk.ie && lk.ie_version <= 11 || lk.android && lk.chrome) && !Ck.state.selection.main.empty && Xk.focusNode && Wk(Xk.focusNode, Xk.focusOffset, Xk.anchorNode, Xk.anchorOffset) ? this.flushSoon() : this.flush(!1)
      }
      readSelectionRange() {
        let {
          view: kk
        } = this, ek = Ek(kk.root);
        if (!ek) return !1;
        let Ck = lk.safari && 11 == kk.root.nodeType && kk.root.activeElement == this.dom && function(kk, ek) {
          if (ek.getComposedRanges) {
            let Ck = ek.getComposedRanges(kk.root)[0];
            if (Ck) return lS(kk, Ck)
          }
          let Ck = null;

          function Xk(kk) {
            kk.preventDefault(), kk.stopImmediatePropagation(), Ck = kk.getTargetRanges()[0]
          }
          return kk.contentDOM.addEventListener("beforeinput", Xk, !0), kk.dom.ownerDocument.execCommand("indent"), kk.contentDOM.removeEventListener("beforeinput", Xk, !0), Ck ? lS(kk, Ck) : null
        }(this.view, ek) || ek;
        if (!Ck || this.selectionRange.eq(Ck)) return !1;
        let Xk = Ik(this.dom, Ck);
        return Xk && !this.selectionChanged && kk.inputState.lastFocusTime > Date.now() - 200 && kk.inputState.lastTouchTime < Date.now() - 300 && function(kk, ek) {
          let Ck = ek.focusNode,
            Xk = ek.focusOffset;
          if (!Ck || ek.anchorNode != Ck || ek.anchorOffset != Xk) return !1;
          for (Xk = Math.min(Xk, Ok(Ck));;)
            if (Xk) {
              if (1 != Ck.nodeType) return !1;
              let kk = Ck.childNodes[Xk - 1];
              "false" == kk.contentEditable ? Xk-- : (Ck = kk, Xk = Ok(Ck))
            } else {
              if (Ck == kk) return !0;
              Xk = Hk(Ck), Ck = Ck.parentNode
            }
        }(this.dom, Ck) ? (this.view.inputState.lastFocusTime = 0, kk.docView.updateSelection(), !1) : (this.selectionRange.setRange(Ck), Xk && (this.selectionChanged = !0), !0)
      }
      setSelectionRange(kk, ek) {
        this.selectionRange.set(kk.node, kk.offset, ek.node, ek.offset), this.selectionChanged = !1
      }
      clearSelectionRange() {
        this.selectionRange.set(null, 0, null, 0)
      }
      listenForScroll() {
        this.parentCheck = -1;
        let kk = 0,
          ek = null;
        for (let Ck = this.dom; Ck;)
          if (1 == Ck.nodeType) !ek && kk < this.scrollTargets.length && this.scrollTargets[kk] == Ck ? kk++ : ek || (ek = this.scrollTargets.slice(0, kk)), ek && ek.push(Ck), Ck = Ck.assignedSlot || Ck.parentNode;
          else {
            if (11 != Ck.nodeType) break;
            Ck = Ck.host
          } if (kk < this.scrollTargets.length && !ek && (ek = this.scrollTargets.slice(0, kk)), ek) {
          for (let kk of this.scrollTargets) kk.removeEventListener("scroll", this.onScroll);
          for (let kk of this.scrollTargets = ek) kk.addEventListener("scroll", this.onScroll)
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
        this.active || (this.observer.observe(this.dom, AS), yS && this.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.active = !0)
      }
      stop() {
        this.active && (this.active = !1, this.observer.disconnect(), yS && this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData))
      }
      clear() {
        this.processRecords(), this.queue.length = 0, this.selectionChanged = !1
      }
      delayAndroidKey(kk, ek) {
        var Ck;
        if (!this.delayedAndroidKey) {
          let kk = () => {
            let kk = this.delayedAndroidKey;
            if (kk) {
              this.clearDelayedAndroidKey(), this.view.inputState.lastKeyCode = kk.keyCode, this.view.inputState.lastKeyTime = Date.now(), !this.flush() && kk.force && oe(this.dom, kk.key, kk.keyCode)
            }
          };
          this.flushingAndroidKey = this.view.win.requestAnimationFrame(kk)
        }
        this.delayedAndroidKey && "Enter" != kk || (this.delayedAndroidKey = {
          key: kk,
          keyCode: ek,
          force: this.lastChange < Date.now() - 50 || !!(null === (Ck = this.delayedAndroidKey) || void 0 === Ck ? void 0 : Ck.force)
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
        let ek = -1,
          Ck = -1,
          Xk = !1;
        for (let Sk of kk) {
          let kk = this.readMutation(Sk);
          kk && (kk.typeOver && (Xk = !0), -1 == ek ? ({
            from: ek,
            to: Ck
          } = kk) : (ek = Math.min(kk.from, ek), Ck = Math.max(kk.to, Ck)))
        }
        return {
          from: ek,
          to: Ck,
          typeOver: Xk
        }
      }
      readChange() {
        let {
          from: kk,
          to: ek,
          typeOver: Ck
        } = this.processRecords(), Xk = this.selectionChanged && Ik(this.dom, this.selectionRange);
        if (kk < 0 && !Xk) return null;
        kk > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1;
        let Sk = new XX(this.view, kk, ek, Ck);
        return this.view.docView.domChanged = {
          newSel: Sk.newSel ? Sk.newSel.main : null
        }, Sk
      }
      flush() {
        let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.delayedFlush >= 0 || this.delayedAndroidKey) return !1;
        kk && this.readSelectionRange();
        let ek = this.readChange();
        if (!ek) return this.view.requestMeasure(), !1;
        let Ck = this.view.state,
          Xk = oX(this.view, ek);
        return this.view.state == Ck && (ek.domChanged || ek.newSel && !iX(this.view.state.selection, ek.newSel.main)) && this.view.update([]), Xk
      }
      readMutation(kk) {
        let ek = this.view.docView.tile.nearest(kk.target);
        if (!ek || ek.isWidget()) return null;
        if (ek.markDirty("attributes" == kk.type), "childList" == kk.type) {
          let Ck = RS(ek, kk.previousSibling || kk.target.previousSibling, -1),
            Xk = RS(ek, kk.nextSibling || kk.target.nextSibling, 1);
          return {
            from: Ck ? ek.posAfter(Ck) : ek.posAtStart,
            to: Xk ? ek.posBefore(Xk) : ek.posAtEnd,
            typeOver: !1
          }
        }
        return "characterData" == kk.type ? {
          from: ek.posAtStart,
          to: ek.posAtEnd,
          typeOver: kk.target.nodeValue == kk.oldValue
        } : null
      }
      setWindow(kk) {
        kk != this.win && (this.removeWindowListeners(this.win), this.win = kk, this.addWindowListeners(this.win))
      }
      addWindowListeners(kk) {
        kk.addEventListener("resize", this.Nx), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : kk.addEventListener("beforeprint", this.onPrint), kk.addEventListener("scroll", this.onScroll), kk.document.addEventListener("selectionchange", this.onSelectionChange)
      }
      removeWindowListeners(kk) {
        kk.removeEventListener("scroll", this.onScroll), kk.removeEventListener("resize", this.Nx), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : kk.removeEventListener("beforeprint", this.onPrint), kk.document.removeEventListener("selectionchange", this.onSelectionChange)
      }
      update(kk) {
        this.editContext && (this.editContext.update(kk), kk.startState.facet(me) != kk.state.facet(me) && (kk.view.contentDOM.editContext = kk.state.facet(me) ? this.editContext.editContext : null))
      }
      destroy() {
        var kk, ek, Ck;
        this.stop(), null === (kk = this.intersection) || void 0 === kk || kk.disconnect(), null === (ek = this.gapIntersection) || void 0 === ek || ek.disconnect(), null === (Ck = this.resizeScroll) || void 0 === Ck || Ck.disconnect();
        for (let Xk of this.scrollTargets) Xk.removeEventListener("scroll", this.onScroll);
        this.removeWindowListeners(this.win), clearTimeout(this.parentCheck), clearTimeout(this.resizeTimeout), this.win.cancelAnimationFrame(this.delayedFlush), this.win.cancelAnimationFrame(this.flushingAndroidKey), this.editContext && (this.view.contentDOM.editContext = null, this.editContext.destroy())
      }
    }

    function RS(kk, ek, Ck) {
      for (; ek;) {
        let Xk = uC.get(ek);
        if (Xk && Xk.parent == kk) return Xk;
        let Sk = ek.parentNode;
        ek = Sk != kk.dom ? Sk : Ck > 0 ? ek.nextSibling : ek.previousSibling
      }
      return null
    }

    function lS(kk, ek) {
      let Ck = ek.startContainer,
        Xk = ek.startOffset,
        Sk = ek.endContainer,
        Tk = ek.endOffset,
        wk = kk.docView.domAtPos(kk.state.selection.main.anchor, 1);
      return Wk(wk.node, wk.offset, Sk, Tk) && ([Ck, Xk, Sk, Tk] = [Sk, Tk, Ck, Xk]), {
        anchorNode: Ck,
        anchorOffset: Xk,
        focusNode: Sk,
        focusOffset: Tk
      }
    }
    class pS {
      constructor(kk) {
        this.from = 0, this.to = 0, this.pendingContextChange = null, this.handlers = Object.create(null), this.composing = null, this.resetRange(kk.state);
        let ek = this.editContext = new window.EditContext({
          text: kk.state.doc.sliceString(this.from, this.to),
          selectionStart: this.toContextPos(Math.max(this.from, Math.min(this.to, kk.state.selection.main.anchor))),
          selectionEnd: this.toContextPos(kk.state.selection.main.head)
        });
        this.handlers.textupdate = Ck => {
          let Sk = kk.state.selection.main,
            {
              anchor: Tk,
              head: wk
            } = Sk,
            ik = this.toEditorPos(Ck.updateRangeStart),
            Gk = this.toEditorPos(Ck.updateRangeEnd);
          kk.inputState.composing >= 0 && !this.composing && (this.composing = {
            contextBase: Ck.updateRangeStart,
            editorBase: ik,
            drifted: !1
          });
          let Vk = Gk - ik > Ck.text.length;
          ik == this.from && Tk < this.from ? ik = Tk : Gk == this.to && Tk > this.to && (Gk = Tk);
          let Yk = wX(kk.state.sliceDoc(ik, Gk), Ck.text, (Vk ? Sk.from : Sk.to) - ik, Vk ? "end" : null);
          if (!Yk) {
            let ek = Xk.j.single(this.toEditorPos(Ck.selectionStart), this.toEditorPos(Ck.selectionEnd));
            return void(iX(ek, Sk) || kk.dispatch({
              selection: ek,
              userEvent: "select"
            }))
          }
          let dk = {
            from: Yk.from + ik,
            to: Yk.toA + ik,
            insert: Xk.F.of(Ck.text.slice(Yk.from, Yk.toB).split("\n"))
          };
          if ((lk.mac || lk.android) && dk.from == wk - 1 && /^\. ?$/.test(Ck.text) && "off" == kk.contentDOM.getAttribute("autocorrect") && (dk = {
              from: ik,
              to: Gk,
              insert: Xk.F.of([Ck.text.replace(".", " ")])
            }), this.pendingContextChange = dk, !kk.state.readOnly) {
            let ek = this.to - this.from + (dk.to - dk.from + dk.insert.length);
            TX(kk, dk, Xk.j.single(this.toEditorPos(Ck.selectionStart, ek), this.toEditorPos(Ck.selectionEnd, ek)))
          }
          this.pendingContextChange && (this.revertPending(kk.state), this.setSelection(kk.state)), dk.from < dk.to && !dk.insert.length && kk.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(ek.text.slice(Math.max(0, Ck.updateRangeStart - 1), Math.min(ek.text.length, Ck.updateRangeStart + 1))) && this.handlers.compositionend(Ck)
        }, this.handlers.characterboundsupdate = Ck => {
          let Xk = [],
            Sk = null;
          for (let ek = this.toEditorPos(Ck.rangeStart), Tk = this.toEditorPos(Ck.rangeEnd); ek < Tk; ek++) {
            let Ck = kk.coordsForChar(ek);
            Sk = Ck && new DOMRect(Ck.left, Ck.top, Ck.right - Ck.left, Ck.bottom - Ck.top) || Sk || new DOMRect, Xk.push(Sk)
          }
          ek.updateCharacterBounds(Ck.rangeStart, Xk)
        }, this.handlers.textformatupdate = ek => {
          let Ck = [];
          for (let kk of ek.getTextFormats()) {
            let ek = kk.underlineStyle,
              Xk = kk.underlineThickness;
            if (!/none/i.test(ek) && !/none/i.test(Xk)) {
              let Sk = this.toEditorPos(kk.rangeStart),
                Tk = this.toEditorPos(kk.rangeEnd);
              if (Sk < Tk) {
                let kk = `text-decoration: underline ${/^[a-z]/.test(ek)?ek+" ":"Dashed"==ek?"dashed ":"Squiggle"==ek?"wavy ":""}${/thin/i.test(Xk)?1:2}px`;
                Ck.push(rk.mark({
                  attributes: {
                    style: kk
                  }
                }).range(Sk, Tk))
              }
            }
          }
          kk.dispatch({
            effects: He.of(rk.set(Ck))
          })
        }, this.handlers.compositionstart = () => {
          kk.inputState.composing < 0 && (kk.inputState.composing = 0, kk.inputState.compositionFirstChange = !0)
        }, this.handlers.compositionend = () => {
          if (kk.inputState.composing = -1, kk.inputState.compositionFirstChange = null, this.composing) {
            let {
              drifted: ek
            } = this.composing;
            this.composing = null, ek && this.reset(kk.state)
          }
        };
        for (let Ck in this.handlers) ek.addEventListener(Ck, this.handlers[Ck]);
        this.measureReq = {
          read: kk => {
            this.editContext.updateControlBounds(kk.contentDOM.getBoundingClientRect());
            let ek = Ek(kk.root);
            ek && ek.rangeCount && this.editContext.updateSelectionBounds(ek.getRangeAt(0).getBoundingClientRect())
          }
        }
      }
      applyEdits(kk) {
        let ek = 0,
          Ck = !1,
          Xk = this.pendingContextChange;
        return kk.changes.iterChanges(((Sk, Tk, wk, ik, Gk) => {
          if (Ck) return;
          let Vk = Gk.length - (Tk - Sk);
          if (Xk && Tk >= Xk.to) {
            if (Xk.from == Sk && Xk.to == Tk && Xk.insert.eq(Gk)) return Xk = this.pendingContextChange = null, ek += Vk, void(this.to += Vk);
            Xk = null, this.revertPending(kk.state)
          }
          if (Sk += ek, (Tk += ek) <= this.from) this.from += Vk, this.to += Vk;
          else if (Sk < this.to) {
            if (Sk < this.from || Tk > this.to || this.to - this.from + Gk.length > 3e4) return void(Ck = !0);
            this.editContext.updateText(this.toContextPos(Sk), this.toContextPos(Tk), Gk.toString()), this.to += Vk
          }
          ek += Vk
        })), Xk && !Ck && this.revertPending(kk.state), !Ck
      }
      update(kk) {
        let ek = this.pendingContextChange,
          Ck = kk.startState.selection.main;
        this.composing && (this.composing.drifted || !kk.changes.touchesRange(Ck.from, Ck.to) && kk.transactions.some((kk => !kk.isUserEvent("input.type") && kk.changes.touchesRange(this.from, this.to)))) ? (this.composing.drifted = !0, this.composing.editorBase = kk.changes.mapPos(this.composing.editorBase)) : this.applyEdits(kk) && this.rangeIsValid(kk.state) ? (kk.docChanged || kk.selectionSet || ek) && this.setSelection(kk.state) : (this.pendingContextChange = null, this.reset(kk.state)), (kk.geometryChanged || kk.docChanged || kk.selectionSet) && kk.view.requestMeasure(this.measureReq)
      }
      resetRange(kk) {
        let {
          head: ek
        } = kk.selection.main;
        this.from = Math.max(0, ek - 1e4), this.to = Math.min(kk.doc.length, ek + 1e4)
      }
      reset(kk) {
        this.resetRange(kk), this.editContext.updateText(0, this.editContext.text.length, kk.doc.sliceString(this.from, this.to)), this.setSelection(kk)
      }
      revertPending(kk) {
        let ek = this.pendingContextChange;
        this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(ek.from), this.toContextPos(ek.from + ek.insert.length), kk.doc.sliceString(ek.from, ek.to))
      }
      setSelection(kk) {
        let {
          main: ek
        } = kk.selection, Ck = this.toContextPos(Math.max(this.from, Math.min(this.to, ek.anchor))), Xk = this.toContextPos(ek.head);
        this.editContext.selectionStart == Ck && this.editContext.selectionEnd == Xk || this.editContext.updateSelection(Ck, Xk)
      }
      rangeIsValid(kk) {
        let {
          head: ek
        } = kk.selection.main;
        return !(this.from > 0 && ek - this.from < 500 || this.to < kk.doc.length && this.to - ek < 500 || this.to - this.from > 3e4)
      }
      toEditorPos(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.to - this.from;
        kk = Math.min(kk, ek);
        let Ck = this.composing;
        return Ck && Ck.drifted ? Ck.editorBase + (kk - Ck.contextBase) : kk + this.from
      }
      toContextPos(kk) {
        let ek = this.composing;
        return ek && ek.drifted ? ek.contextBase + (kk - ek.editorBase) : kk - this.from
      }
      destroy() {
        for (let kk in this.handlers) this.editContext.removeEventListener(kk, this.handlers[kk])
      }
    }
    class nS {
      get state() {
        return this.viewState.state
      }
      get viewport() {
        return this.viewState.viewport
      }
      get pCk() {
        return this.viewState.pCk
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
        var ek;
        this.plugins = [], this.pluginMap = new Map, this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = !1, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.contentDOM = document.createElement("div"), this.scrollDOM = document.createElement("div"), this.scrollDOM.tabIndex = -1, this.scrollDOM.className = "cm-scroller", this.scrollDOM.appendChild(this.contentDOM), this.announceDOM = document.createElement("div"), this.announceDOM.className = "cm-announced", this.announceDOM.setAttribute("aria-live", "polite"), this.dom = document.createElement("div"), this.dom.appendChild(this.announceDOM), this.dom.appendChild(this.scrollDOM), kk.parent && kk.parent.appendChild(this.dom);
        let {
          dispatch: Ck
        } = kk;
        this.dispatchTransactions = kk.dispatchTransactions || Ck && (kk => kk.forEach((kk => Ck(kk, this)))) || (kk => this.update(kk)), this.dispatch = this.dispatch.bind(this), this._root = kk.root || function(kk) {
          for (; kk;) {
            if (kk && (9 == kk.nodeType || 11 == kk.nodeType && kk.host)) return kk;
            kk = kk.assignedSlot || kk.parentNode
          }
          return null
        }(kk.parent) || document, this.viewState = new SS(this, kk.state || Xk.n.create(kk)), kk.scrollTo && kk.scrollTo.is(We) && (this.viewState.scrollTarget = kk.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(ge).map((kk => new Be(kk)));
        for (let Xk of this.plugins) Xk.update(this);
        this.observer = new US(this), this.inputState = new GX(this), this.inputState.ensureHandlers(this.plugins), this.docView = new zC(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), (null === (ek = document.fonts) || void 0 === ek ? void 0 : ek.ready) && document.fonts.ready.then((() => {
          this.viewState.mustMeasureContent = "refresh", this.requestMeasure()
        }))
      }
      dispatch() {
        for (var kk = arguments.length, ek = new Array(kk), Ck = 0; Ck < kk; Ck++) ek[Ck] = arguments[Ck];
        let Sk = 1 == ek.length && ek[0] instanceof Xk.J ? ek : 1 == ek.length && Array.isArray(ek[0]) ? ek[0] : [this.state.update(...ek)];
        this.dispatchTransactions(Sk, this)
      }
      update(kk) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.update are not allowed while an update is in progress");
        let ek, Ck = !1,
          Sk = !1,
          Tk = this.state;
        for (let Xk of kk) {
          if (Xk.startState != Tk) throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");
          Tk = Xk.state
        }
        if (this.destroyed) return void(this.viewState.state = Tk);
        let wk = this.hasFocus,
          ik = 0,
          Gk = null;
        kk.some((kk => kk.annotation(qX))) ? (this.inputState.notifiedFocused = wk, ik = 1) : wk != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = wk, Gk = bX(Tk, wk), Gk || (ik = 1));
        let Vk = this.observer.delayedAndroidKey,
          Yk = null;
        if (Vk ? (this.observer.clearDelayedAndroidKey(), Yk = this.observer.readChange(), (Yk && !this.state.doc.eq(Tk.doc) || !this.state.selection.eq(Tk.selection)) && (Yk = null)) : this.observer.clear(), Tk.facet(Xk.n.phrases) != this.state.facet(Xk.n.phrases)) return this.setState(Tk);
        ek = YC.create(this, Tk, kk), ek.flags |= ik;
        let dk = this.viewState.scrollTarget;
        try {
          this.updateState = 2;
          for (let ek of kk) {
            if (dk && (dk = dk.map(ek.changes)), ek.scrollIntoView) {
              let {
                main: kk
              } = ek.state.selection, {
                x: Ck,
                y: Sk
              } = this.state.facet(nS.cursorScrollMargin);
              dk = new te(kk.empty ? kk : Xk.j.cursor(kk.head, kk.head > kk.anchor ? -1 : 1), "nearest", "nearest", Sk, Ck)
            }
            for (let kk of ek.effects) kk.is(We) && (dk = kk.value.clip(this.state))
          }
          this.viewState.update(ek, dk), this.bidiCache = aS.update(this.bidiCache, ek.changes), ek.empty || (this.updatePlugins(ek), this.inputState.update(ek)), Ck = this.docView.update(ek), this.state.facet(GC) != this.styleModules && this.mountStyles(), Sk = this.updateAttrs(), this.showAnnouncements(kk), this.docView.updateSelection(Ck, kk.some((kk => kk.isUserEvent("select.pointer"))))
        } finally {
          this.updateState = 0
        }
        if (ek.startState.facet(dS) != ek.state.facet(dS) && (this.viewState.mustMeasureContent = !0), (Ck || Sk || dk || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(), Ck && this.docViewUpdate(), !ek.empty)
          for (let Xk of this.state.facet(je)) try {
            Xk(ek)
          } catch (uk) {
            ve(this.state, uk, "update listener")
          }(Gk || Yk) && Promise.resolve().then((() => {
            Gk && this.state == Gk.startState && this.dispatch(Gk), Yk && !oX(this, Yk) && Vk.force && oe(this.contentDOM, Vk.key, Vk.keyCode)
          }))
      }
      setState(kk) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");
        if (this.destroyed) return void(this.viewState.state = kk);
        this.updateState = 2;
        let ek = this.hasFocus;
        try {
          for (let kk of this.plugins) kk.destroy(this);
          this.viewState = new SS(this, kk), this.plugins = kk.facet(ge).map((kk => new Be(kk))), this.pluginMap.clear();
          for (let kk of this.plugins) kk.update(this);
          this.docView.destroy(), this.docView = new zC(this), this.inputState.ensureHandlers(this.plugins), this.mountStyles(), this.updateAttrs(), this.bidiCache = []
        } finally {
          this.updateState = 0
        }
        ek && this.focus(), this.requestMeasure()
      }
      updatePlugins(kk) {
        let ek = kk.startState.facet(ge),
          Ck = kk.state.facet(ge);
        if (ek != Ck) {
          let Xk = [];
          for (let Sk of Ck) {
            let Ck = ek.indexOf(Sk);
            if (Ck < 0) Xk.push(new Be(Sk));
            else {
              let ek = this.plugins[Ck];
              ek.mustUpdate = kk, Xk.push(ek)
            }
          }
          for (let ek of this.plugins) ek.mustUpdate != kk && ek.destroy(this);
          this.plugins = Xk, this.pluginMap.clear()
        } else
          for (let Xk of this.plugins) Xk.mustUpdate = kk;
        for (let Xk = 0; Xk < this.plugins.length; Xk++) this.plugins[Xk].update(this);
        ek != Ck && this.inputState.ensureHandlers(this.plugins)
      }
      docViewUpdate() {
        for (let ek of this.plugins) {
          let Ck = ek.value;
          if (Ck && Ck.docViewUpdate) try {
            Ck.docViewUpdate(this)
          } catch (kk) {
            ve(this.state, kk, "doc view update listener")
          }
        }
      }
      measure() {
        let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.destroyed) return;
        if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) return this.measureScheduled = -1, void this.requestMeasure();
        this.measureScheduled = 0, kk && this.observer.forceFlush();
        let ek = null,
          Ck = this.viewState.scrollParent,
          Xk = this.viewState.getScrollOffset(),
          {
            scrollAnchorPos: Sk,
            scrollAnchorHeight: Tk
          } = this.viewState;
        Math.abs(Xk - this.viewState.scrollOffset) > 1 && (Tk = -1), this.viewState.scrollAnchorHeight = -1;
        try {
          for (let kk = 0;; kk++) {
            if (Tk < 0)
              if (Te(Ck || this.win)) Sk = -1, Tk = this.viewState.heightMap.height;
              else {
                let kk = this.viewState.scrollAnchorAt(Xk);
                Sk = kk.from, Tk = kk.top
              } this.updateState = 1;
            let ik = this.viewState.measure();
            if (!ik && !this.measureRequests.length && null == this.viewState.scrollTarget) break;
            if (kk > 5) {
              console.warn(this.measureRequests.length ? "Measure loop restarted more than 5 times" : "Viewport failed to stabilize");
              break
            }
            let Gk = [];
            4 & ik || ([this.measureRequests, Gk] = [Gk, this.measureRequests]);
            let Vk = Gk.map((kk => {
                try {
                  return kk.read(this)
                } catch (ek) {
                  return ve(this.state, ek), ZS
                }
              })),
              Yk = YC.create(this, this.state, []),
              dk = !1;
            Yk.flags |= ik, ek ? ek.flags |= ik : ek = Yk, this.updateState = 2, Yk.empty || (this.updatePlugins(Yk), this.inputState.update(Yk), this.updateAttrs(), dk = this.docView.update(Yk), dk && this.docViewUpdate());
            for (let kk = 0; kk < Gk.length; kk++)
              if (Vk[kk] != ZS) try {
                let ek = Gk[kk];
                ek.write && ek.write(Vk[kk], this)
              } catch (wk) {
                ve(this.state, wk)
              }
            if (dk && this.docView.updateSelection(!0), !Yk.viewportChanged && 0 == this.measureRequests.length) {
              if (this.viewState.editorHeight) {
                if (this.viewState.scrollTarget) {
                  this.docView.scrollIntoView(this.viewState.scrollTarget), this.viewState.scrollTarget = null, Tk = -1;
                  continue
                } {
                  let kk = ((Sk < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(Sk).top) - Tk) / this.scaleY;
                  if ((kk > 1 || kk < -1) && (Ck == this.scrollDOM || this.hasFocus || Math.max(this.inputState.lastWheelEvent, this.inputState.lastTouchTime) > Date.now() - 100)) {
                    Xk += kk, Ck ? Ck.scrollTop += kk : this.win.scrollBy(0, kk), Tk = -1;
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
        if (ek && !ek.empty)
          for (let ik of this.state.facet(je)) ik(ek)
      }
      get themeClasses() {
        return KS + " " + (this.state.facet(uS) ? JS : QS) + " " + this.state.facet(dS)
      }
      updateAttrs() {
        let kk = qS(this, Fe, {
            class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses
          }),
          ek = {
            spellcheck: "false",
            autocorrect: "off",
            autocapitalize: "off",
            writingsuggestions: "false",
            translate: "no",
            contenteditable: this.state.facet(me) ? "true" : "false",
            class: "cm-content",
            style: `${lk.tabSize}: ${this.state.tabSize}`,
            role: "textbox",
            "aria-multiline": "true"
          };
        this.state.readOnly && (ek["aria-readonly"] = "true"), qS(this, kC, ek);
        let Ck = this.observer.ignore((() => {
          let Ck = Zk(this.contentDOM, this.contentAttrs, ek),
            Xk = Zk(this.dom, this.editorAttrs, kk);
          return Ck || Xk
        }));
        return this.editorAttrs = kk, this.contentAttrs = ek, Ck
      }
      showAnnouncements(kk) {
        let ek = !0;
        for (let Ck of kk)
          for (let kk of Ck.effects)
            if (kk.is(nS.announce)) {
              ek && (this.announceDOM.textContent = ""), ek = !1, this.announceDOM.appendChild(document.createElement("div")).textContent = kk.value
            }
      }
      mountStyles() {
        this.styleModules = this.state.facet(GC);
        let kk = this.state.facet(nS.cspNonce);
        Sk.c.mount(this.root, this.styleModules.concat(cS).reverse(), kk ? {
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
            for (let ek = 0; ek < this.measureRequests.length; ek++)
              if (this.measureRequests[ek].key === kk.key) return void(this.measureRequests[ek] = kk);
          this.measureRequests.push(kk)
        }
      }
      plugin(kk) {
        let ek = this.pluginMap.get(kk);
        return (void 0 === ek || ek && ek.plugin != kk) && this.pluginMap.set(kk, ek = this.plugins.find((ek => ek.plugin == kk)) || null), ek && ek.update(this).value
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
      moveByChar(kk, ek, Ck) {
        return mC(this, kk, WC(this, kk, ek, Ck))
      }
      moveByGroup(kk, ek) {
        return mC(this, kk, WC(this, kk, ek, (ek => function(kk, ek, Ck) {
          let Sk = kk.state.charCategorizer(ek),
            Tk = Sk(Ck);
          return kk => {
            let ek = Sk(kk);
            return Tk == Xk.h.Space && (Tk = ek), Tk == ek
          }
        }(this, kk.head, ek))))
      }
      visualLineSide(kk, ek) {
        let Ck = this.bidiSpans(kk),
          Sk = this.textDirectionAt(kk.from),
          Tk = Ck[ek ? Ck.length - 1 : 0];
        return Xk.j.cursor(Tk.side(ek, Sk) + kk.from, Tk.forward(!ek, Sk) ? 1 : -1)
      }
      moveToLineBoundary(kk, ek) {
        return function(kk, ek, Ck, Sk) {
          let Tk = tC(kk, ek.head, ek.assoc || -1),
            wk = Sk && Tk.type == bk.Text && (kk.lineWrapping || Tk.widgetLineBreaks) ? kk.coordsAtPos(ek.assoc < 0 && ek.head > Tk.from ? ek.head - 1 : ek.head) : null;
          if (wk) {
            let ek = kk.dom.getBoundingClientRect(),
              Sk = kk.textDirectionAt(Tk.from),
              ik = kk.posAtCoords({
                x: Ck == (Sk == Ve.LTR) ? ek.right - 1 : ek.left + 1,
                y: (wk.top + wk.bottom) / 2
              });
            if (null != ik) return Xk.j.cursor(ik, Ck ? -1 : 1)
          }
          return Xk.j.cursor(Ck ? Tk.to : Tk.from, Ck ? -1 : 1)
        }(this, kk, ek, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2])
      }
      moveVertically(kk, ek, Ck) {
        return mC(this, kk, function(kk, ek, Ck, Sk) {
          let Tk = ek.head,
            wk = Ck ? 1 : -1;
          if (Tk == (Ck ? kk.state.doc.length : 0)) return Xk.j.cursor(Tk, ek.assoc);
          let ik, Gk = ek.goalColumn,
            Vk = kk.contentDOM.getBoundingClientRect(),
            Yk = kk.coordsAtPos(Tk, ek.assoc || ((ek.empty ? Ck : ek.head == ek.from) ? 1 : -1)),
            dk = kk.documentTop;
          if (Yk) null == Gk && (Gk = Yk.left - Vk.left), ik = wk < 0 ? Yk.top : Yk.bottom;
          else {
            let ek = kk.viewState.lineBlockAt(Tk);
            null == Gk && (Gk = Math.min(Vk.right - Vk.left, kk.defaultCharacterWidth * (Tk - ek.from))), ik = (wk < 0 ? ek.top : ek.bottom) + dk
          }
          let uk = Vk.left + Gk,
            Kk = kk.viewState.heightOracle.textHeight >> 1,
            Qk = null !== Sk && void 0 !== Sk ? Sk : Kk;
          for (let Jk = 0;; Jk += Kk) {
            let ek = ik + (Qk + Jk) * wk,
              Sk = gC(kk, {
                x: uk,
                y: ek
              }, !1, wk);
            if (Ck ? ek > Vk.bottom : ek < Vk.top) return Xk.j.cursor(Sk.pos, Sk.assoc);
            let Tk = kk.coordsAtPos(Sk.pos, Sk.assoc),
              Yk = Tk ? (Tk.top + Tk.bottom) / 2 : 0;
            if (!Tk || (Ck ? Yk > ik : Yk < ik)) return Xk.j.cursor(Sk.pos, Sk.assoc, void 0, Gk)
          }
        }(this, kk, ek, Ck))
      }
      domAtPos(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return this.docView.domAtPos(kk, ek)
      }
      posAtDOM(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.docView.posFromDOM(kk, ek)
      }
      posAtCoords(kk) {
        let ek = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this.readMeasured();
        let Ck = gC(this, kk, ek);
        return Ck && Ck.pos
      }
      posAndSideAtCoords(kk) {
        let ek = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return this.readMeasured(), gC(this, kk, ek)
      }
      coordsAtPos(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.readMeasured();
        let Ck = this.docView.coordsAt(kk, ek);
        if (!Ck || Ck.left == Ck.right) return Ck;
        let Xk = this.state.doc.lineAt(kk),
          Sk = this.bidiSpans(Xk);
        return gk(Ck, Sk[Ae.find(Sk, kk - Xk.from, -1, ek)].dir == Ve.LTR == ek > 0)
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
        return !this.state.facet(Ee) || kk < this.viewport.from || kk > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(kk))
      }
      get lineWrapping() {
        return this.viewState.heightOracle.lineWrapping
      }
      bidiSpans(kk) {
        if (kk.length > fS) return ne(kk.length);
        let ek, Ck = this.textDirectionAt(kk.from);
        for (let Sk of this.bidiCache)
          if (Sk.from == kk.from && Sk.dir == Ck && (Sk.fresh || ye(Sk.isolates, ek = TC(this, kk)))) return Sk.order;
        ek || (ek = TC(this, kk));
        let Xk = pe(kk.text, Ck, ek);
        return this.bidiCache.push(new aS(kk.from, kk.to, Ck, ek, !0, Xk)), Xk
      }
      get hasFocus() {
        var kk;
        return (this.dom.ownerDocument.hasFocus() || lk.safari && (null === (kk = this.inputState) || void 0 === kk ? void 0 : kk.lastContextMenu) > Date.now() - 3e4) && this.root.activeElement == this.contentDOM
      }
      focus() {
        this.observer.ignore((() => {
          Xe(this.contentDOM), this.docView.updateSelection()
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
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var Ck, Sk, Tk, wk;
        return We.of(new te("number" == typeof kk ? Xk.j.cursor(kk) : kk, null !== (Ck = ek.y) && void 0 !== Ck ? Ck : "nearest", null !== (Sk = ek.x) && void 0 !== Sk ? Sk : "nearest", null !== (Tk = ek.yMargin) && void 0 !== Tk ? Tk : 5, null !== (wk = ek.xMargin) && void 0 !== wk ? wk : 5))
      }
      scrollSnapshot() {
        let {
          scrollTop: kk,
          scrollLeft: ek
        } = this.scrollDOM, Ck = this.viewState.scrollAnchorAt(kk);
        return We.of(new te(Xk.j.cursor(Ck.from), "start", "start", Ck.top - kk, ek, !0))
      }
      setTabFocusMode(kk) {
        null == kk ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : "boolean" == typeof kk ? this.inputState.tabFocusMode = kk ? 0 : -1 : 0 != this.inputState.tabFocusMode && (this.inputState.tabFocusMode = Date.now() + kk)
      }
      static domEventHandlers(kk) {
        return Ne.define((() => ({})), {
          eventHandlers: kk
        })
      }
      static domEventObservers(kk) {
        return Ne.define((() => ({})), {
          eventObservers: kk
        })
      }
      static theme(kk, ek) {
        let Ck = Sk.c.newName(),
          Xk = [dS.of(Ck), GC.of(xS(`.${Ck}`, kk))];
        return ek && ek.dark && Xk.push(uS.of(!0)), Xk
      }
      static baseTheme(kk) {
        return Xk.v.lowest(GC.of(xS("." + KS, kk, PS)))
      }
      static findFromDOM(kk) {
        var ek;
        let Ck = kk.querySelector(".cm-content"),
          Xk = Ck && uC.get(Ck) || uC.get(kk);
        return (null === (ek = null === Xk || void 0 === Xk ? void 0 : Xk.root) || void 0 === ek ? void 0 : ek.view) || null
      }
    }
    nS.styleModule = GC, nS.inputHandler = Le, nS.clipboardInputFilter = he, nS.clipboardOutputFilter = De, nS.scrollHandler = Ie, nS.focusChangeEffect = ze, nS.perLineTextDirection = Ee, nS.exceptionSink = Me, nS.updateListener = je, nS.editable = me, nS.mouseSelectionStyle = re, nS.dragMovesSelection = be, nS.clickAddsSelectionRange = qe, nS.xe = eC, nS.blockWrappers = CC, nS.outerDecorations = XC, nS.atomicRanges = SC, nS.bidiIsolatedRanges = oC, nS.cursorScrollMargin = Xk.o.define({
      combine: kk => {
        let ek = 5,
          Ck = 5;
        for (let Xk of kk) "number" == typeof Xk ? ek = Ck = Xk : ({
          x: ek,
          y: Ck
        } = Xk);
        return {
          x: ek,
          y: Ck
        }
      }
    }), nS.scrollMargins = wC, nS.darkTheme = uS, nS.cspNonce = Xk.o.define({
      combine: kk => kk.length ? kk[0] : ""
    }), nS.contentAttributes = kC, nS.editorAttributes = Fe, nS.lineWrapping = nS.contentAttributes.of({
      class: "cm-lineWrapping"
    }), nS.announce = Xk.C.define();
    const fS = 4096,
      ZS = {};
    class aS {
      constructor(kk, ek, Ck, Xk, Sk, Tk) {
        this.from = kk, this.to = ek, this.dir = Ck, this.isolates = Xk, this.fresh = Sk, this.order = Tk
      }
      static update(kk, ek) {
        if (ek.empty && !kk.some((kk => kk.fresh))) return kk;
        let Ck = [],
          Xk = kk.length ? kk[kk.length - 1].dir : Ve.LTR;
        for (let Sk = Math.max(0, kk.length - 10); Sk < kk.length; Sk++) {
          let Tk = kk[Sk];
          Tk.dir != Xk || ek.touchesRange(Tk.from, Tk.to) || Ck.push(new aS(ek.mapPos(Tk.from, 1), ek.mapPos(Tk.to, -1), Tk.dir, Tk.isolates, !1, Tk.order))
        }
        return Ck
      }
    }

    function qS(kk, ek, Ck) {
      for (let Xk = kk.state.facet(ek), Sk = Xk.length - 1; Sk >= 0; Sk--) {
        let ek = Xk[Sk],
          Tk = "function" == typeof ek ? ek(kk) : ek;
        Tk && pk(Tk, Ck)
      }
      return Ck
    }
    const bS = lk.mac ? "mac" : lk.windows ? "win" : lk.linux ? "linux" : "key";

    function rS(kk, ek, Ck) {
      return ek.altKey && (kk = "Alt-" + kk), ek.ctrlKey && (kk = "Ctrl-" + kk), ek.metaKey && (kk = "Meta-" + kk), !1 !== Ck && ek.shiftKey && (kk = "Shift-" + kk), kk
    }
    const MS = Xk.v.default(nS.domEventHandlers({
        keydown: (kk, ek) => IS(zS(ek.state), kk, ek, "editor")
      })),
      jS = Xk.o.define({
        enables: MS
      }),
      LS = new WeakMap;

    function zS(kk) {
      let ek = kk.facet(jS),
        Ck = LS.get(ek);
      return Ck || LS.set(ek, Ck = function(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bS,
          Ck = Object.create(null),
          Xk = Object.create(null),
          Sk = (kk, ek) => {
            let Ck = Xk[kk];
            if (null == Ck) Xk[kk] = ek;
            else if (Ck != ek) throw new Error("Key binding " + kk + " is used both as a regular binding and as a multi-stroke prefix")
          },
          Tk = (kk, Xk, Tk, wk, ik) => {
            var Gk, Vk;
            let Yk = Ck[kk] || (Ck[kk] = Object.create(null)),
              dk = Xk.split(/ (?!$)/).map((kk => function(kk, ek) {
                const Ck = kk.split(/-(?!$)/);
                let Xk, Sk, Tk, wk, ik = Ck[Ck.length - 1];
                "Space" == ik && (ik = " ");
                for (let Gk = 0; Gk < Ck.length - 1; ++Gk) {
                  const kk = Ck[Gk];
                  if (/^(cmd|meta|m)$/i.test(kk)) wk = !0;
                  else if (/^a(lt)?$/i.test(kk)) Xk = !0;
                  else if (/^(c|ctrl|control)$/i.test(kk)) Sk = !0;
                  else if (/^s(hift)?$/i.test(kk)) Tk = !0;
                  else {
                    if (!/^mod$/i.test(kk)) throw new Error("Unrecognized modifier name: " + kk);
                    "mac" == ek ? wk = !0 : Sk = !0
                  }
                }
                return Xk && (ik = "Alt-" + ik), Sk && (ik = "Ctrl-" + ik), wk && (ik = "Meta-" + ik), Tk && (ik = "Shift-" + ik), ik
              }(kk, ek)));
            for (let ek = 1; ek < dk.length; ek++) {
              let Ck = dk.slice(0, ek).join(" ");
              Sk(Ck, !0), Yk[Ck] || (Yk[Ck] = {
                preventDefault: !0,
                stopPropagation: !1,
                run: [ek => {
                  let Xk = DS = {
                    view: ek,
                    prefix: Ck,
                    scope: kk
                  };
                  return setTimeout((() => {
                    DS == Xk && (DS = null)
                  }), ES), !0
                }]
              })
            }
            let uk = dk.join(" ");
            Sk(uk, !1);
            let Kk = Yk[uk] || (Yk[uk] = {
              preventDefault: !1,
              stopPropagation: !1,
              run: (null === (Vk = null === (Gk = Yk._any) || void 0 === Gk ? void 0 : Gk.run) || void 0 === Vk ? void 0 : Vk.slice()) || []
            });
            Tk && Kk.run.push(Tk), wk && (Kk.preventDefault = !0), ik && (Kk.stopPropagation = !0)
          };
        for (let wk of kk) {
          let kk = wk.scope ? wk.scope.split(" ") : ["editor"];
          if (wk.any)
            for (let ek of kk) {
              let kk = Ck[ek] || (Ck[ek] = Object.create(null));
              kk._any || (kk._any = {
                preventDefault: !1,
                stopPropagation: !1,
                run: []
              });
              let {
                any: Xk
              } = wk;
              for (let ek in kk) kk[ek].run.push((kk => Xk(kk, sS)))
            }
          let Xk = wk[ek] || wk.key;
          if (Xk)
            for (let ek of kk) Tk(ek, Xk, wk.run, wk.preventDefault, wk.stopPropagation), wk.shift && Tk(ek, "Shift-" + Xk, wk.shift, wk.preventDefault, wk.stopPropagation)
        }
        return Ck
      }(ek.reduce(((kk, ek) => kk.concat(ek)), []))), Ck
    }

    function hS(kk, ek, Ck) {
      return IS(zS(kk.state), ek, kk, Ck)
    }
    let DS = null;
    const ES = 4e3;
    let sS = null;

    function IS(kk, ek, Ck, Sk) {
      sS = ek;
      let Vk = function(kk) {
          var ek = !(ik && kk.metaKey && kk.shiftKey && !kk.ctrlKey && !kk.altKey || Gk && kk.shiftKey && kk.key && 1 == kk.key.length || "Unidentified" == kk.key) && kk.key || (kk.shiftKey ? wk : Tk)[kk.keyCode] || kk.key || "Unidentified";
          return "Esc" == ek && (ek = "Escape"), "Del" == ek && (ek = "Delete"), "Left" == ek && (ek = "ArrowLeft"), "Up" == ek && (ek = "ArrowUp"), "Right" == ek && (ek = "ArrowRight"), "Down" == ek && (ek = "ArrowDown"), ek
        }(ek),
        Yk = (0, Xk.N)(Vk, 0),
        dk = (0, Xk.Q)(Yk) == Vk.length && " " != Vk,
        uk = "",
        Kk = !1,
        Qk = !1,
        Jk = !1;
      DS && DS.view == Ck && DS.scope == Sk && (uk = DS.prefix + " ", KX.indexOf(ek.keyCode) < 0 && (Qk = !0, DS = null));
      let Pk, xk, ck = new Set,
        Ak = kk => {
          if (kk) {
            for (let ek of kk.run)
              if (!ck.has(ek) && (ck.add(ek), ek(Ck))) return kk.stopPropagation && (Jk = !0), !0;
            kk.preventDefault && (kk.stopPropagation && (Jk = !0), Qk = !0)
          }
          return !1
        },
        yk = kk[Sk];
      return yk && (Ak(yk[uk + rS(Vk, ek, !dk)]) ? Kk = !0 : !dk || !(ek.altKey || ek.metaKey || ek.ctrlKey) || lk.windows && ek.ctrlKey && ek.altKey || lk.mac && ek.altKey && !ek.ctrlKey && !ek.metaKey || !(Pk = Tk[ek.keyCode]) || Pk == Vk ? dk && ek.shiftKey && Ak(yk[uk + rS(Vk, ek, !0)]) && (Kk = !0) : (Ak(yk[uk + rS(Pk, ek, !0)]) || ek.shiftKey && (xk = wk[ek.keyCode]) != Vk && xk != Pk && Ak(yk[uk + rS(xk, ek, !1)])) && (Kk = !0), !Kk && Ak(yk._any) && (Kk = !0)), Qk && (Kk = !0), Kk && Jk && ek.stopPropagation(), sS = null, Kk
    }
    class tS {
      constructor(kk, ek, Ck, Xk, Sk) {
        this.className = kk, this.left = ek, this.top = Ck, this.width = Xk, this.height = Sk
      }
      draw() {
        let kk = document.createElement("div");
        return kk.className = this.className, this.adjust(kk), kk
      }
      update(kk, ek) {
        return ek.className == this.className && (this.adjust(kk), !0)
      }
      adjust(kk) {
        kk.style.left = this.left + "px", kk.style.top = this.top + "px", null != this.width && (kk.style.width = this.width + "px"), kk.style.height = this.height + "px"
      }
      eq(kk) {
        return this.left == kk.left && this.top == kk.top && this.width == kk.width && this.height == kk.height && this.className == kk.className
      }
      static forRange(kk, ek, Ck) {
        if (Ck.empty) {
          let Xk = kk.coordsAtPos(Ck.head, Ck.assoc || 1);
          if (!Xk) return [];
          let Sk = WS(kk);
          return [new tS(ek, Xk.left - Sk.left, Xk.top - Sk.top, null, Xk.bottom - Xk.top)]
        }
        return function(kk, ek, Ck) {
          if (Ck.to <= kk.viewport.from || Ck.from >= kk.viewport.to) return [];
          let Xk = Math.max(Ck.from, kk.viewport.from),
            Sk = Math.min(Ck.to, kk.viewport.to),
            Tk = kk.textDirection == Ve.LTR,
            wk = kk.contentDOM,
            ik = wk.getBoundingClientRect(),
            Gk = WS(kk),
            Vk = wk.querySelector(".cm-line"),
            Yk = Vk && window.getComputedStyle(Vk),
            dk = ik.left + (Yk ? parseInt(Yk.paddingLeft) + Math.min(0, parseInt(Yk.textIndent)) : 0),
            uk = ik.right - (Yk ? parseInt(Yk.paddingRight) : 0),
            Kk = tC(kk, Xk, 1),
            Qk = tC(kk, Sk, -1),
            Jk = Kk.type == bk.Text ? Kk : null,
            Pk = Qk.type == bk.Text ? Qk : null;
          Jk && (kk.lineWrapping || Kk.widgetLineBreaks) && (Jk = HS(kk, Xk, 1, Jk));
          Pk && (kk.lineWrapping || Qk.widgetLineBreaks) && (Pk = HS(kk, Sk, -1, Pk));
          if (Jk && Pk && Jk.from == Pk.from && Jk.to == Pk.to) return ck(Ak(Ck.from, Ck.to, Jk));
          {
            let ek = Jk ? Ak(Ck.from, null, Jk) : yk(Kk, !1),
              Xk = Pk ? Ak(null, Ck.to, Pk) : yk(Qk, !0),
              Sk = [];
            return (Jk || Kk).to < (Pk || Qk).from - (Jk && Pk ? 1 : 0) || Kk.widgetLineBreaks > 1 && ek.bottom + kk.defaultLineHeight / 2 < Xk.top ? Sk.push(xk(dk, ek.bottom, uk, Xk.top)) : ek.bottom < Xk.top && kk.elementAtHeight((ek.bottom + Xk.top) / 2).type == bk.Text && (ek.bottom = Xk.top = (ek.bottom + Xk.top) / 2), ck(ek).concat(Sk).concat(ck(Xk))
          }

          function xk(kk, Ck, Xk, Sk) {
            return new tS(ek, kk - Gk.left, Ck - Gk.top, Math.max(0, Xk - kk), Sk - Ck)
          }

          function ck(kk) {
            let {
              top: ek,
              bottom: Ck,
              horizontal: Xk
            } = kk, Sk = [];
            for (let Tk = 0; Tk < Xk.length; Tk += 2) Sk.push(xk(Xk[Tk], ek, Xk[Tk + 1], Ck));
            return Sk
          }

          function Ak(ek, Ck, Xk) {
            let Sk = 1e9,
              wk = -1e9,
              ik = [];

            function Gk(ek, Ck, Gk, Vk, Yk) {
              let Kk = kk.coordsAtPos(ek, ek == Xk.to ? -2 : 2),
                Qk = kk.coordsAtPos(Gk, Gk == Xk.from ? 2 : -2);
              Kk && Qk && (Sk = Math.min(Kk.top, Qk.top, Sk), wk = Math.max(Kk.bottom, Qk.bottom, wk), Yk == Ve.LTR ? ik.push(Tk && Ck ? dk : Kk.left, Tk && Vk ? uk : Qk.right) : ik.push(!Tk && Vk ? dk : Qk.left, !Tk && Ck ? uk : Kk.right))
            }
            let Vk = null !== ek && void 0 !== ek ? ek : Xk.from,
              Yk = null !== Ck && void 0 !== Ck ? Ck : Xk.to;
            for (let Tk of kk.pCk)
              if (Tk.to > Vk && Tk.from < Yk)
                for (let Xk = Math.max(Tk.from, Vk), Sk = Math.min(Tk.to, Yk);;) {
                  let Tk = kk.state.doc.lineAt(Xk);
                  for (let wk of kk.bidiSpans(Tk)) {
                    let kk = wk.from + Tk.from,
                      ik = wk.to + Tk.from;
                    if (kk >= Sk) break;
                    ik > Xk && Gk(Math.max(kk, Xk), null == ek && kk <= Vk, Math.min(ik, Sk), null == Ck && ik >= Yk, wk.dir)
                  }
                  if (Xk = Tk.to + 1, Xk >= Sk) break
                }
            return 0 == ik.length && Gk(Vk, null == ek, Yk, null == Ck, kk.textDirection), {
              top: Sk,
              bottom: wk,
              horizontal: ik
            }
          }

          function yk(kk, ek) {
            let Ck = ik.top + (ek ? kk.top : kk.bottom);
            return {
              top: Ck,
              bottom: Ck,
              horizontal: []
            }
          }
        }(kk, ek, Ck)
      }
    }

    function WS(kk) {
      let ek = kk.scrollDOM.getBoundingClientRect();
      return {
        left: (kk.textDirection == Ve.LTR ? ek.left : ek.right - kk.scrollDOM.clientWidth * kk.scaleX) - kk.scrollDOM.scrollLeft * kk.scaleX,
        top: ek.top - kk.scrollDOM.scrollTop * kk.scaleY
      }
    }

    function HS(kk, ek, Ck, Xk) {
      let Sk = kk.coordsAtPos(ek, 2 * Ck);
      if (!Sk) return Xk;
      let Tk = kk.dom.getBoundingClientRect(),
        wk = (Sk.top + Sk.bottom) / 2,
        ik = kk.posAtCoords({
          x: Tk.left + 1,
          y: wk
        }),
        Gk = kk.posAtCoords({
          x: Tk.right - 1,
          y: wk
        });
      return null == ik || null == Gk ? Xk : {
        from: Math.max(Xk.from, Math.min(ik, Gk)),
        to: Math.min(Xk.to, Math.max(ik, Gk))
      }
    }
    class vS {
      constructor(kk, ek) {
        this.view = kk, this.layer = ek, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = {
          read: this.measure.bind(this),
          write: this.draw.bind(this)
        }, this.dom = kk.scrollDOM.appendChild(document.createElement("div")), this.dom.classList.add("cm-layer"), ek.above && this.dom.classList.add("cm-layer-above"), ek.class && this.dom.classList.add(ek.class), this.scale(), this.dom.setAttribute("aria-hidden", "true"), this.setOrder(kk.state), kk.requestMeasure(this.measureReq), ek.mount && ek.mount(this.dom, kk)
      }
      update(kk) {
        kk.startState.facet(mS) != kk.state.facet(mS) && this.setOrder(kk.state), (this.layer.update(kk, this.dom) || kk.geometryChanged) && (this.scale(), kk.view.requestMeasure(this.measureReq))
      }
      docViewUpdate(kk) {
        !1 !== this.layer.updateOnDocViewUpdate && kk.requestMeasure(this.measureReq)
      }
      setOrder(kk) {
        let ek = 0,
          Ck = kk.facet(mS);
        for (; ek < Ck.length && Ck[ek] != this.layer;) ek++;
        this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - ek)
      }
      measure() {
        return this.layer.markers(this.view)
      }
      scale() {
        let {
          scaleX: kk,
          scaleY: ek
        } = this.view;
        kk == this.scaleX && ek == this.scaleY || (this.scaleX = kk, this.scaleY = ek, this.dom.style.transform = `scale(${1/kk}, ${1/ek})`)
      }
      draw(kk) {
        if (kk.length != this.drawn.length || kk.some(((kk, ek) => {
            return Ck = kk, Xk = this.drawn[ek], !(Ck.constructor == Xk.constructor && Ck.eq(Xk));
            var Ck, Xk
          }))) {
          let ek = this.dom.firstChild,
            Ck = 0;
          for (let Xk of kk) Xk.update && ek && Xk.constructor && this.drawn[Ck].constructor && Xk.update(ek, this.drawn[Ck]) ? (ek = ek.nextSibling, Ck++) : this.dom.insertBefore(Xk.draw(), ek);
          for (; ek;) {
            let kk = ek.nextSibling;
            ek.remove(), ek = kk
          }
          this.drawn = kk, lk.webkit && (this.dom.style.display = this.dom.firstChild ? "" : "none")
        }
      }
      destroy() {
        this.layer.destroy && this.layer.destroy(this.dom, this.view), this.dom.remove()
      }
    }
    const mS = Xk.o.define();

    function OS(kk) {
      return [Ne.define((ek => new vS(ek, kk))), mS.of(kk)]
    }
    const gS = Xk.o.define({
      combine: kk => (0, Xk.R)(kk, {
        cursorBlinkRate: 1200,
        drawRangeCursor: !0,
        iosSelectionHandles: !0
      }, {
        cursorBlinkRate: (kk, ek) => Math.min(kk, ek),
        drawRangeCursor: (kk, ek) => kk || ek
      })
    });

    function NS() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [gS.of(kk), FS, eo, Co, se.of(!0)]
    }

    function BS(kk) {
      return kk.startState.facet(gS) != kk.state.facet(gS)
    }
    const FS = OS({
      above: !0,
      markers(kk) {
        let {
          state: ek
        } = kk, Ck = ek.facet(gS), Sk = [];
        for (let Tk of ek.selection.Ld) {
          let wk = Tk == ek.selection.main;
          if (Tk.empty || Ck.drawRangeCursor && !(wk && lk.ios && Ck.iosSelectionHandles)) {
            let ek = wk ? "cm-cursor cm-cursor-primary" : "cm-cursor cm-cursor-secondary",
              Ck = Tk.empty ? Tk : Xk.j.cursor(Tk.head, Tk.assoc);
            for (let Xk of tS.forRange(kk, ek, Ck)) Sk.push(Xk)
          }
        }
        return Sk
      },
      update(kk, ek) {
        kk.transactions.some((kk => kk.selection)) && (ek.style.animationName = "cm-blink" == ek.style.animationName ? "cm-blink2" : "cm-blink");
        let Ck = BS(kk);
        return Ck && ko(kk.state, ek), kk.docChanged || kk.selectionSet || Ck
      },
      mount(kk, ek) {
        ko(ek.state, kk)
      },
      class: "cm-cursorLayer"
    });

    function ko(kk, ek) {
      ek.style.animationDuration = kk.facet(gS).cursorBlinkRate + "ms"
    }
    const eo = OS({
        above: !1,
        markers(kk) {
          let ek = [],
            {
              main: Ck,
              Ld: Sk
            } = kk.state.selection;
          for (let Xk of Sk)
            if (!Xk.empty)
              for (let Ck of tS.forRange(kk, "cm-selectionBackground", Xk)) ek.push(Ck);
          if (lk.ios && !Ck.empty && kk.state.facet(gS).iosSelectionHandles) {
            for (let Sk of tS.forRange(kk, "cm-selectionHandle cm-selectionHandle-start", Xk.j.cursor(Ck.from, 1))) ek.push(Sk);
            for (let Sk of tS.forRange(kk, "cm-selectionHandle cm-selectionHandle-end", Xk.j.cursor(Ck.to, 1))) ek.push(Sk)
          }
          return ek
        },
        update: (kk, ek) => kk.docChanged || kk.selectionSet || kk.viewportChanged || BS(kk),
        class: "cm-selectionLayer"
      }),
      Co = Xk.v.highest(nS.theme({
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
      Xo = Xk.C.define({
        map: (kk, ek) => null == kk ? null : ek.mapPos(kk)
      }),
      So = Xk.D.define({
        create: () => null,
        update: (kk, ek) => (null != kk && (kk = ek.changes.mapPos(kk)), ek.effects.reduce(((kk, ek) => ek.is(Xo) ? ek.value : kk), kk))
      }),
      oo = Ne.fromClass(class {
        constructor(kk) {
          this.view = kk, this.cursor = null, this.measureReq = {
            read: this.readPos.bind(this),
            write: this.drawCursor.bind(this)
          }
        }
        update(kk) {
          var ek;
          let Ck = kk.state.field(So);
          null == Ck ? null != this.cursor && (null === (ek = this.cursor) || void 0 === ek || ek.remove(), this.cursor = null) : (this.cursor || (this.cursor = this.view.scrollDOM.appendChild(document.createElement("div")), this.cursor.className = "cm-dropCursor"), (kk.startState.field(So) != Ck || kk.docChanged || kk.geometryChanged) && this.view.requestMeasure(this.measureReq))
        }
        readPos() {
          let {
            view: kk
          } = this, ek = kk.state.field(So), Ck = null != ek && kk.coordsAtPos(ek);
          if (!Ck) return null;
          let Xk = kk.scrollDOM.getBoundingClientRect();
          return {
            left: Ck.left - Xk.left + kk.scrollDOM.scrollLeft * kk.scaleX,
            top: Ck.top - Xk.top + kk.scrollDOM.scrollTop * kk.scaleY,
            height: Ck.bottom - Ck.top
          }
        }
        drawCursor(kk) {
          if (this.cursor) {
            let {
              scaleX: ek,
              scaleY: Ck
            } = this.view;
            kk ? (this.cursor.style.left = kk.left / ek + "px", this.cursor.style.top = kk.top / Ck + "px", this.cursor.style.height = kk.height / Ck + "px") : this.cursor.style.left = "-100000px"
          }
        }
        destroy() {
          this.cursor && this.cursor.remove()
        }
        setDropPos(kk) {
          this.view.state.field(So) != kk && this.view.dispatch({
            effects: Xo.of(kk)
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

    function To() {
      return [So, oo]
    }

    function wo(kk, ek, Ck, Xk, Sk) {
      ek.lastIndex = 0;
      for (let Tk, wk = kk.iterRange(Ck, Xk), ik = Ck; !wk.next().done; ik += wk.value.length)
        if (!wk.lineBreak)
          for (; Tk = ek.exec(wk.value);) Sk(ik + Tk.index, Tk)
    }
    class io {
      constructor(kk) {
        const {
          regexp: ek,
          decoration: Ck,
          decorate: Xk,
          boundary: Sk,
          maxLength: Tk = 1e3
        } = kk;
        if (!ek.global) throw new RangeError("The regular expression given to MatchDecorator should have its 'g' flag set");
        if (this.regexp = ek, Xk) this.addMatch = (kk, ek, Ck, Sk) => Xk(Sk, Ck, Ck + kk[0].length, kk, ek);
        else if ("function" == typeof Ck) this.addMatch = (kk, ek, Xk, Sk) => {
          let Tk = Ck(kk, ek, Xk);
          Tk && Sk(Xk, Xk + kk[0].length, Tk)
        };
        else {
          if (!Ck) throw new RangeError("Either 'decorate' or 'decoration' should be provided to MatchDecorator");
          this.addMatch = (kk, ek, Xk, Sk) => Sk(Xk, Xk + kk[0].length, Ck)
        }
        this.boundary = Sk, this.maxLength = Tk
      }
      createDeco(kk) {
        let ek = new Xk.w,
          Ck = ek.add.bind(ek);
        for (let {
            from: Xk,
            to: Sk
          }
          of
          function(kk, ek) {
            let Ck = kk.pCk;
            if (1 == Ck.length && Ck[0].from == kk.viewport.from && Ck[0].to == kk.viewport.to) return Ck;
            let Xk = [];
            for (let {
                from: Sk,
                to: Tk
              }
              of Ck) Sk = Math.max(kk.state.doc.lineAt(Sk).from, Sk - ek), Tk = Math.min(kk.state.doc.lineAt(Tk).to, Tk + ek), Xk.length && Xk[Xk.length - 1].to >= Sk ? Xk[Xk.length - 1].to = Tk : Xk.push({
              from: Sk,
              to: Tk
            });
            return Xk
          }(kk, this.maxLength)) wo(kk.state.doc, this.regexp, Xk, Sk, ((ek, Xk) => this.addMatch(Xk, kk, ek, Ck)));
        return ek.finish()
      }
      updateDeco(kk, ek) {
        let Ck = 1e9,
          Xk = -1;
        return kk.docChanged && kk.changes.iterChanges(((ek, Sk, Tk, wk) => {
          wk >= kk.view.viewport.from && Tk <= kk.view.viewport.to && (Ck = Math.min(Tk, Ck), Xk = Math.max(wk, Xk))
        })), kk.viewportMoved || Xk - Ck > 1e3 ? this.createDeco(kk.view) : Xk > -1 ? this.updateRange(kk.view, ek.map(kk.changes), Ck, Xk) : ek
      }
      updateRange(kk, ek, Ck, Xk) {
        for (let Sk of kk.pCk) {
          let Tk = Math.max(Sk.from, Ck),
            wk = Math.min(Sk.to, Xk);
          if (wk >= Tk) {
            let Ck = kk.state.doc.lineAt(Tk),
              Xk = Ck.to < wk ? kk.state.doc.lineAt(wk) : Ck,
              ik = Math.max(Sk.from, Ck.from),
              Gk = Math.min(Sk.to, Xk.to);
            if (this.boundary) {
              for (; Tk > Ck.from; Tk--)
                if (this.boundary.test(Ck.text[Tk - 1 - Ck.from])) {
                  ik = Tk;
                  break
                } for (; wk < Xk.to; wk++)
                if (this.boundary.test(Xk.text[wk - Xk.from])) {
                  Gk = wk;
                  break
                }
            }
            let Vk, Yk = [],
              dk = (kk, ek, Ck) => Yk.push(Ck.range(kk, ek));
            if (Ck == Xk)
              for (this.regexp.lastIndex = ik - Ck.from;
                (Vk = this.regexp.exec(Ck.text)) && Vk.index < Gk - Ck.from;) this.addMatch(Vk, kk, Vk.index + Ck.from, dk);
            else wo(kk.state.doc, this.regexp, ik, Gk, ((ek, Ck) => this.addMatch(Ck, kk, ek, dk)));
            ek = ek.update({
              filterFrom: ik,
              filterTo: Gk,
              filter: (kk, ek) => kk < ik || ek > Gk,
              add: Yk
            })
          }
        }
        return ek
      }
    }
    const Go = null != /x/.unicode ? "gu" : "g",
      Vo = new RegExp("[\0-\b\n-\x1f\x7f-\x9f\xad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]", Go),
      Yo = {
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
    let uo = null;
    const Ko = Xk.o.define({
      combine(kk) {
        let ek = (0, Xk.R)(kk, {
          render: null,
          specialChars: Vo,
          addSpecialChars: null
        });
        return (ek.replaceTabs = ! function() {
          var kk;
          if (null == uo && "undefined" != typeof document && document.body) {
            let ek = document.body.style;
            uo = null != (null !== (kk = ek.tabSize) && void 0 !== kk ? kk : ek.MozTabSize)
          }
          return uo || !1
        }()) && (ek.specialChars = new RegExp("\t|" + ek.specialChars.source, Go)), ek.addSpecialChars && (ek.specialChars = new RegExp(ek.specialChars.source + "|" + ek.addSpecialChars.source, Go)), ek
      }
    });

    function Qo() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Ko.of(kk), Jo || (Jo = Ne.fromClass(class {
        constructor(kk) {
          this.view = kk, this.xe = rk.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(kk.state.facet(Ko)), this.xe = this.decorator.createDeco(kk)
        }
        makeDecorator(kk) {
          return new io({
            regexp: kk.specialChars,
            decoration: (ek, Ck, Sk) => {
              let {
                doc: Tk
              } = Ck.state, wk = (0, Xk.N)(ek[0], 0);
              if (9 == wk) {
                let kk = Tk.lineAt(Sk),
                  ek = Ck.state.tabSize,
                  wk = (0, Xk.S)(kk.text, ek, Sk - kk.from);
                return rk.replace({
                  widget: new xo((ek - wk % ek) * this.view.defaultCharacterWidth / this.view.scaleX)
                })
              }
              return this.decorationCache[wk] || (this.decorationCache[wk] = rk.replace({
                widget: new Po(kk, wk)
              }))
            },
            boundary: kk.replaceTabs ? void 0 : /[^]/
          })
        }
        update(kk) {
          let ek = kk.state.facet(Ko);
          kk.startState.facet(Ko) != ek ? (this.decorator = this.makeDecorator(ek), this.xe = this.decorator.createDeco(kk.view)) : this.xe = this.decorator.updateDeco(kk, this.xe)
        }
      }, {
        xe: kk => kk.xe
      }))]
    }
    let Jo = null;
    class Po extends qk {
      constructor(kk, ek) {
        super(), this.options = kk, this.code = ek
      }
      eq(kk) {
        return kk.code == this.code
      }
      toDOM(kk) {
        let ek = function(kk) {
            return kk >= 32 ? "\u2022" : 10 == kk ? "\u2424" : String.fromCharCode(9216 + kk)
          }(this.code),
          Ck = kk.state.phrase("Control character") + " " + (Yo[this.code] || "0x" + this.code.toString(16)),
          Xk = this.options.render && this.options.render(this.code, Ck, ek);
        if (Xk) return Xk;
        let Sk = document.createElement("span");
        return Sk.textContent = ek, Sk.title = Ck, Sk.setAttribute("aria-label", Ck), Sk.className = "cm-specialChar", Sk
      }
      ignoreEvent() {
        return !1
      }
    }
    class xo extends qk {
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

    function co() {
      return yo
    }
    const Ao = rk.line({
        class: "cm-activeLine"
      }),
      yo = Ne.fromClass(class {
        constructor(kk) {
          this.xe = this.getDeco(kk)
        }
        update(kk) {
          (kk.docChanged || kk.selectionSet) && (this.xe = this.getDeco(kk.view))
        }
        getDeco(kk) {
          let ek = -1,
            Ck = [];
          for (let Xk of kk.state.selection.Ld) {
            let Sk = kk.lineBlockAt(Xk.head);
            Sk.from > ek && (Ck.push(Ao.range(Sk.from)), ek = Sk.from)
          }
          return rk.set(Ck)
        }
      }, {
        xe: kk => kk.xe
      });
    class Uo extends qk {
      constructor(kk) {
        super(), this.content = kk
      }
      toDOM(kk) {
        let ek = document.createElement("span");
        return ek.className = "cm-placeholder", ek.style.pointerEvents = "none", ek.appendChild("string" == typeof this.content ? document.createTextNode(this.content) : "function" == typeof this.content ? this.content(kk) : this.content.cloneNode(!0)), ek.setAttribute("aria-hidden", "true"), ek
      }
      coordsAt(kk) {
        let ek = kk.firstChild ? tk(kk.firstChild) : [];
        if (!ek.length) return null;
        let Ck = window.getComputedStyle(kk.parentNode),
          Xk = gk(ek[0], "rtl" != Ck.direction),
          Sk = parseInt(Ck.lineHeight);
        return Xk.bottom - Xk.top > 1.5 * Sk ? {
          left: Xk.left,
          right: Xk.right,
          top: Xk.top,
          bottom: Xk.top + Sk
        } : Xk
      }
      ignoreEvent() {
        return !1
      }
    }

    function Ro(kk) {
      let ek = Ne.fromClass(class {
        constructor(ek) {
          this.view = ek, this.placeholder = kk ? rk.set([rk.widget({
            widget: new Uo(kk),
            side: 1
          }).range(0)]) : rk.none
        }
        get xe() {
          return this.view.state.doc.length ? rk.none : this.placeholder
        }
      }, {
        xe: kk => kk.xe
      });
      return "string" == typeof kk ? [ek, nS.contentAttributes.of({
        "aria-placeholder": kk
      })] : ek
    }
    const po = 2e3;

    function no(kk, ek) {
      let Ck = kk.posAtCoords({
          x: ek.clientX,
          y: ek.clientY
        }, !1),
        Sk = kk.state.doc.lineAt(Ck),
        Tk = Ck - Sk.from,
        wk = Tk > po ? -1 : Tk == Sk.length ? function(kk, ek) {
          let Ck = kk.coordsAtPos(kk.viewport.from);
          return Ck ? Math.round(Math.abs((Ck.left - ek) / kk.defaultCharacterWidth)) : -1
        }(kk, ek.clientX) : (0, Xk.S)(Sk.text, kk.state.tabSize, Ck - Sk.from);
      return {
        line: Sk.number,
        col: wk,
        off: Tk
      }
    }

    function fo(kk, ek) {
      let Ck = no(kk, ek),
        Sk = kk.state.selection;
      return Ck ? {
        update(kk) {
          if (kk.docChanged) {
            let ek = kk.changes.mapPos(kk.startState.doc.line(Ck.line).from),
              Xk = kk.state.doc.lineAt(ek);
            Ck = {
              line: Xk.number,
              col: Ck.col,
              off: Math.min(Ck.off, Xk.length)
            }, Sk = Sk.map(kk.changes)
          }
        },
        get(ek, Tk, wk) {
          let ik = no(kk, ek);
          if (!ik) return Sk;
          let Gk = function(kk, ek, Ck) {
            let Sk = Math.min(ek.line, Ck.line),
              Tk = Math.max(ek.line, Ck.line),
              wk = [];
            if (ek.off > po || Ck.off > po || ek.col < 0 || Ck.col < 0) {
              let ik = Math.min(ek.off, Ck.off),
                Gk = Math.max(ek.off, Ck.off);
              for (let ek = Sk; ek <= Tk; ek++) {
                let Ck = kk.doc.line(ek);
                Ck.length <= Gk && wk.push(Xk.j.range(Ck.from + ik, Ck.to + Gk))
              }
            } else {
              let ik = Math.min(ek.col, Ck.col),
                Gk = Math.max(ek.col, Ck.col);
              for (let ek = Sk; ek <= Tk; ek++) {
                let Ck = kk.doc.line(ek),
                  Sk = (0, Xk.X)(Ck.text, ik, kk.tabSize, !0);
                if (Sk < 0) wk.push(Xk.j.cursor(Ck.to));
                else {
                  let ek = (0, Xk.X)(Ck.text, Gk, kk.tabSize);
                  wk.push(Xk.j.range(Ck.from + Sk, Ck.from + ek))
                }
              }
            }
            return wk
          }(kk.state, Ck, ik);
          return Gk.length ? wk ? Xk.j.create(Gk.concat(Sk.Ld)) : Xk.j.create(Gk) : Sk
        }
      } : null
    }

    function Zo(kk) {
      let ek = (null === kk || void 0 === kk ? void 0 : kk.eventFilter) || (kk => kk.altKey && 0 == kk.button);
      return nS.mouseSelectionStyle.of(((kk, Ck) => ek(Ck) ? fo(kk, Ck) : null))
    }
    const ao = {
        Alt: [18, kk => !!kk.altKey],
        Control: [17, kk => !!kk.ctrlKey],
        Shift: [16, kk => !!kk.shiftKey],
        Meta: [91, kk => !!kk.metaKey]
      },
      qo = {
        style: "cursor: crosshair"
      };

    function bo() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        [ek, Ck] = ao[kk.key || "Alt"],
        Xk = Ne.fromClass(class {
          constructor(kk) {
            this.view = kk, this.isDown = !1
          }
          set(kk) {
            this.isDown != kk && (this.isDown = kk, this.view.update([]))
          }
        }, {
          eventObservers: {
            keydown(kk) {
              this.set(kk.keyCode == ek || Ck(kk))
            },
            keyup(kk) {
              kk.keyCode != ek && Ck(kk) || this.set(!1)
            },
            mousemove(kk) {
              this.set(Ck(kk))
            }
          }
        });
      return [Xk, nS.contentAttributes.of((kk => {
        var ek;
        return (null === (ek = kk.plugin(Xk)) || void 0 === ek ? void 0 : ek.isDown) ? qo : null
      }))]
    }
    const ro = "-10000px";
    class Mo {
      constructor(kk, ek, Ck, Xk) {
        this.facet = ek, this.createTooltipView = Ck, this.removeTooltipView = Xk, this.input = kk.state.facet(ek), this.tooltips = this.input.filter((kk => kk));
        let Sk = null;
        this.tooltipViews = this.tooltips.map((kk => Sk = Ck(kk, Sk)))
      }
      update(kk, ek) {
        var Ck;
        let Xk = kk.state.facet(this.facet),
          Sk = Xk.filter((kk => kk));
        if (Xk === this.input) {
          for (let ek of this.tooltipViews) ek.update && ek.update(kk);
          return !1
        }
        let Tk = [],
          wk = ek ? [] : null;
        for (let ik = 0; ik < Sk.length; ik++) {
          let Ck = Sk[ik],
            Xk = -1;
          if (Ck) {
            for (let kk = 0; kk < this.tooltips.length; kk++) {
              let ek = this.tooltips[kk];
              ek && ek.create == Ck.create && (Xk = kk)
            }
            if (Xk < 0) Tk[ik] = this.createTooltipView(Ck, ik ? Tk[ik - 1] : null), wk && (wk[ik] = !!Ck.above);
            else {
              let Ck = Tk[ik] = this.tooltipViews[Xk];
              wk && (wk[ik] = ek[Xk]), Ck.update && Ck.update(kk)
            }
          }
        }
        for (let ik of this.tooltipViews) Tk.indexOf(ik) < 0 && (this.removeTooltipView(ik), null === (Ck = ik.destroy) || void 0 === Ck || Ck.call(ik));
        return ek && (wk.forEach(((kk, Ck) => ek[Ck] = kk)), ek.length = wk.length), this.input = Xk, this.tooltips = Sk, this.tooltipViews = Tk, !0
      }
    }

    function jo(kk) {
      let ek = kk.dom.ownerDocument.documentElement;
      return {
        top: 0,
        left: 0,
        bottom: ek.clientHeight,
        right: ek.clientWidth
      }
    }
    const Lo = Xk.o.define({
        combine: kk => {
          var ek, Ck, Xk;
          return {
            position: lk.ios ? "absolute" : (null === (ek = kk.find((kk => kk.position))) || void 0 === ek ? void 0 : ek.position) || "fixed",
            parent: (null === (Ck = kk.find((kk => kk.parent))) || void 0 === Ck ? void 0 : Ck.parent) || null,
            tooltipSpace: (null === (Xk = kk.find((kk => kk.tooltipSpace))) || void 0 === Xk ? void 0 : Xk.tooltipSpace) || jo
          }
        }
      }),
      zo = new WeakMap,
      ho = Ne.fromClass(class {
        constructor(kk) {
          this.view = kk, this.above = [], this.inView = !0, this.madeAbsolute = !1, this.lastTransaction = 0, this.measureTimeout = -1;
          let ek = kk.state.facet(Lo);
          this.position = ek.position, this.parent = ek.parent, this.classes = kk.themeClasses, this.createContainer(), this.measureReq = {
            read: this.readMeasure.bind(this),
            write: this.writeMeasure.bind(this),
            key: this
          }, this.resizeObserver = "function" == typeof ResizeObserver ? new ResizeObserver((() => this.measureSoon())) : null, this.manager = new Mo(kk, Io, ((kk, ek) => this.createTooltip(kk, ek)), (kk => {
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
          let ek = this.manager.update(kk, this.above);
          ek && this.observeIntersection();
          let Ck = ek || kk.geometryChanged,
            Xk = kk.state.facet(Lo);
          if (Xk.position != this.position && !this.madeAbsolute) {
            this.position = Xk.position;
            for (let kk of this.manager.tooltipViews) kk.dom.style.position = this.position;
            Ck = !0
          }
          if (Xk.parent != this.parent) {
            this.parent && this.container.remove(), this.parent = Xk.parent, this.createContainer();
            for (let kk of this.manager.tooltipViews) this.container.appendChild(kk.dom);
            Ck = !0
          } else this.parent && this.view.themeClasses != this.classes && (this.classes = this.container.className = this.view.themeClasses);
          Ck && this.maybeMeasure()
        }
        createTooltip(kk, ek) {
          let Ck = kk.create(this.view),
            Xk = ek ? ek.dom : null;
          if (Ck.dom.classList.add("cm-tooltip"), kk.arrow && !Ck.dom.querySelector(".cm-tooltip > .cm-tooltip-arrow")) {
            let kk = document.createElement("div");
            kk.className = "cm-tooltip-arrow", Ck.dom.appendChild(kk)
          }
          return Ck.dom.style.position = this.position, Ck.dom.style.top = ro, Ck.dom.style.left = "0px", this.container.insertBefore(Ck.dom, Xk), Ck.mount && Ck.mount(this.view), this.resizeObserver && this.resizeObserver.observe(Ck.dom), Ck
        }
        destroy() {
          var kk, ek, Ck;
          this.view.win.removeEventListener("resize", this.measureSoon);
          for (let Xk of this.manager.tooltipViews) Xk.dom.remove(), null === (kk = Xk.destroy) || void 0 === kk || kk.call(Xk);
          this.parent && this.container.remove(), null === (ek = this.resizeObserver) || void 0 === ek || ek.disconnect(), null === (Ck = this.intersectionObserver) || void 0 === Ck || Ck.disconnect(), clearTimeout(this.measureTimeout)
        }
        readMeasure() {
          let kk = 1,
            ek = 1,
            Ck = !1;
          if ("fixed" == this.position && this.manager.tooltipViews.length) {
            let {
              dom: kk
            } = this.manager.tooltipViews[0];
            if (lk.safari) {
              let ek = kk.getBoundingClientRect();
              Ck = Math.abs(ek.top + 1e4) > 1 || Math.abs(ek.left) > 1
            } else Ck = !!kk.offsetParent && kk.offsetParent != this.container.ownerDocument.body
          }
          if (Ck || "absolute" == this.position)
            if (this.parent) {
              let Ck = this.parent.getBoundingClientRect();
              Ck.width && Ck.height && (kk = Ck.width / this.parent.offsetWidth, ek = Ck.height / this.parent.offsetHeight)
            } else({
              scaleX: kk,
              scaleY: ek
            } = this.view.viewState);
          let Xk = this.view.scrollDOM.getBoundingClientRect(),
            Sk = iC(this.view);
          return {
            visible: {
              left: Xk.left + Sk.left,
              top: Xk.top + Sk.top,
              right: Xk.right - Sk.right,
              bottom: Xk.bottom - Sk.bottom
            },
            parent: this.parent ? this.container.getBoundingClientRect() : this.view.dom.getBoundingClientRect(),
            pos: this.manager.tooltips.map(((kk, ek) => {
              let Ck = this.manager.tooltipViews[ek];
              return Ck.getCoords ? Ck.getCoords(kk.pos) : this.view.coordsAtPos(kk.pos)
            })),
            size: this.manager.tooltipViews.map((kk => {
              let {
                dom: ek
              } = kk;
              return ek.getBoundingClientRect()
            })),
            space: this.view.state.facet(Lo).tooltipSpace(this.view),
            scaleX: kk,
            scaleY: ek,
            makeAbsolute: Ck
          }
        }
        writeMeasure(kk) {
          var ek;
          if (kk.makeAbsolute) {
            this.madeAbsolute = !0, this.position = "absolute";
            for (let kk of this.manager.tooltipViews) kk.dom.style.position = "absolute"
          }
          let {
            visible: Ck,
            space: Xk,
            scaleX: Sk,
            scaleY: Tk
          } = kk, wk = [];
          for (let ik = 0; ik < this.manager.tooltips.length; ik++) {
            let Gk = this.manager.tooltips[ik],
              Vk = this.manager.tooltipViews[ik],
              {
                dom: Yk
              } = Vk,
              dk = kk.pos[ik],
              uk = kk.size[ik];
            if (!dk || !1 !== Gk.clip && (dk.bottom <= Math.max(Ck.top, Xk.top) || dk.top >= Math.min(Ck.bottom, Xk.bottom) || dk.right < Math.max(Ck.left, Xk.left) - .1 || dk.left > Math.min(Ck.right, Xk.right) + .1)) {
              Yk.style.top = ro;
              continue
            }
            let Kk = Gk.arrow ? Vk.dom.querySelector(".cm-tooltip-arrow") : null,
              Qk = Kk ? 7 : 0,
              Jk = uk.right - uk.left,
              Pk = null !== (ek = zo.get(Vk)) && void 0 !== ek ? ek : uk.bottom - uk.top,
              xk = Vk.offset || so,
              ck = this.view.textDirection == Ve.LTR,
              Ak = uk.width > Xk.right - Xk.left ? ck ? Xk.left : Xk.right - uk.width : ck ? Math.max(Xk.left, Math.min(dk.left - (Kk ? 14 : 0) + xk.x, Xk.right - Jk)) : Math.min(Math.max(Xk.left, dk.left - Jk + (Kk ? 14 : 0) - xk.x), Xk.right - Jk),
              yk = this.above[ik];
            !Gk.strictSide && (yk ? dk.top - Pk - Qk - xk.y < Xk.top : dk.bottom + Pk + Qk + xk.y > Xk.bottom) && yk == Xk.bottom - dk.bottom > dk.top - Xk.top && (yk = this.above[ik] = !yk);
            let Uk = (yk ? dk.top - Xk.top : Xk.bottom - dk.bottom) - Qk;
            if (Uk < Pk && !1 !== Vk.resize) {
              if (Uk < this.view.defaultLineHeight) {
                Yk.style.top = ro;
                continue
              }
              zo.set(Vk, Pk), Yk.style.height = (Pk = Uk) / Tk + "px"
            } else Yk.style.height && (Yk.style.height = "");
            let Rk = yk ? dk.top - Pk - Qk - xk.y : dk.bottom + Qk + xk.y,
              lk = Ak + Jk;
            if (!0 !== Vk.overlap)
              for (let kk of wk) kk.left < lk && kk.right > Ak && kk.top < Rk + Pk && kk.bottom > Rk && (Rk = yk ? kk.top - Pk - 2 - Qk : kk.bottom + Qk + 2);
            if ("absolute" == this.position ? (Yk.style.top = (Rk - kk.parent.top) / Tk + "px", Do(Yk, (Ak - kk.parent.left) / Sk)) : (Yk.style.top = Rk / Tk + "px", Do(Yk, Ak / Sk)), Kk) {
              let kk = dk.left + (ck ? xk.x : -xk.x) - (Ak + 14 - 7);
              Kk.style.left = kk / Sk + "px"
            }!0 !== Vk.overlap && wk.push({
              left: Ak,
              top: Rk,
              right: lk,
              bottom: Rk + Pk
            }), Yk.classList.toggle("cm-tooltip-above", yk), Yk.classList.toggle("cm-tooltip-below", !yk), Vk.positioned && Vk.positioned(kk.space)
          }
        }
        maybeMeasure() {
          if (this.manager.tooltips.length && (this.view.inView && this.view.requestMeasure(this.measureReq), this.inView != this.view.inView && (this.inView = this.view.inView, !this.inView)))
            for (let kk of this.manager.tooltipViews) kk.dom.style.top = ro
        }
      }, {
        eventObservers: {
          scroll() {
            this.maybeMeasure()
          }
        }
      });

    function Do(kk, ek) {
      let Ck = parseInt(kk.style.left, 10);
      (isNaN(Ck) || Math.abs(ek - Ck) > 1) && (kk.style.left = ek + "px")
    }
    const Eo = nS.baseTheme({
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
      so = {
        x: 0,
        y: 0
      },
      Io = Xk.o.define({
        enables: [ho, Eo]
      }),
      to = Xk.o.define({
        combine: kk => kk.reduce(((kk, ek) => kk.concat(ek)), [])
      });
    class Wo {
      static create(kk) {
        return new Wo(kk)
      }
      constructor(kk) {
        this.view = kk, this.mounted = !1, this.dom = document.createElement("div"), this.dom.classList.add("cm-tooltip-hover"), this.manager = new Mo(kk, to, ((kk, ek) => this.createHostedView(kk, ek)), (kk => kk.dom.remove()))
      }
      createHostedView(kk, ek) {
        let Ck = kk.create(this.view);
        return Ck.dom.classList.add("cm-tooltip-section"), this.dom.insertBefore(Ck.dom, ek ? ek.dom.nextSibling : this.dom.firstChild), this.mounted && Ck.mount && Ck.mount(this.view), Ck
      }
      mount(kk) {
        for (let ek of this.manager.tooltipViews) ek.mount && ek.mount(kk);
        this.mounted = !0
      }
      positioned(kk) {
        for (let ek of this.manager.tooltipViews) ek.positioned && ek.positioned(kk)
      }
      update(kk) {
        this.manager.update(kk)
      }
      destroy() {
        var kk;
        for (let ek of this.manager.tooltipViews) null === (kk = ek.destroy) || void 0 === kk || kk.call(ek)
      }
      passProp(kk) {
        let ek;
        for (let Ck of this.manager.tooltipViews) {
          let Xk = Ck[kk];
          if (void 0 !== Xk)
            if (void 0 === ek) ek = Xk;
            else if (ek !== Xk) return
        }
        return ek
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
    const Ho = Io.compute([to], (kk => {
      let ek = kk.facet(to);
      return 0 === ek.length ? null : {
        pos: Math.min(...ek.map((kk => kk.pos))),
        end: Math.max(...ek.map((kk => {
          var ek;
          return null !== (ek = kk.end) && void 0 !== ek ? ek : kk.pos
        }))),
        create: Wo.create,
        above: ek[0].above,
        arrow: ek.some((kk => kk.arrow))
      }
    }));
    class vo {
      constructor(kk, ek, Ck, Xk, Sk) {
        this.view = kk, this.source = ek, this.field = Ck, this.setHover = Xk, this.hoverTime = Sk, this.hoverTimeout = -1, this.restartTimeout = -1, this.pending = null, this.lastMove = {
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
          lastMove: ek
        } = this, Ck = kk.docView.tile.nearest(ek.target);
        if (!Ck) return;
        let Xk, Sk = 1;
        if (Ck.isWidget()) Xk = Ck.posAtStart;
        else {
          if (Xk = kk.posAtCoords(ek), null == Xk) return;
          let Ck = kk.coordsAtPos(Xk);
          if (!Ck || ek.y < Ck.top || ek.y > Ck.bottom || ek.x < Ck.left - kk.defaultCharacterWidth || ek.x > Ck.right + kk.defaultCharacterWidth) return;
          let Tk = kk.bidiSpans(kk.state.doc.lineAt(Xk)).find((kk => kk.from <= Xk && kk.to >= Xk)),
            wk = Tk && Tk.dir == Ve.RTL ? -1 : 1;
          Sk = ek.x < Ck.left ? -wk : wk
        }
        let Tk = this.source(kk, Xk, Sk);
        if (null === Tk || void 0 === Tk ? void 0 : Tk.then) {
          let ek = this.pending = {
            pos: Xk
          };
          Tk.then((Ck => {
            this.pending == ek && (this.pending = null, !Ck || Array.isArray(Ck) && !Ck.length || kk.dispatch({
              effects: this.setHover.of(Array.isArray(Ck) ? Ck : [Ck])
            }))
          }), (ek => ve(kk.state, ek, "hover tooltip")))
        } else !Tk || Array.isArray(Tk) && !Tk.length || kk.dispatch({
          effects: this.setHover.of(Array.isArray(Tk) ? Tk : [Tk])
        })
      }
      get tooltip() {
        let kk = this.view.plugin(ho),
          ek = kk ? kk.manager.tooltips.findIndex((kk => kk.create == Wo.create)) : -1;
        return ek > -1 ? kk.manager.tooltipViews[ek] : null
      }
      mousemove(kk) {
        var ek, Ck;
        this.lastMove = {
          x: kk.clientX,
          y: kk.clientY,
          target: kk.target,
          time: Date.now()
        }, this.hoverTimeout < 0 && (this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime));
        let {
          active: Xk,
          tooltip: Sk
        } = this;
        if (Xk.length && Sk && ! function(kk, ek) {
            let Ck, {
              left: Xk,
              right: Sk,
              top: Tk,
              bottom: wk
            } = kk.getBoundingClientRect();
            if (Ck = kk.querySelector(".cm-tooltip-arrow")) {
              let kk = Ck.getBoundingClientRect();
              Tk = Math.min(kk.top, Tk), wk = Math.max(kk.bottom, wk)
            }
            return ek.clientX >= Xk - mo && ek.clientX <= Sk + mo && ek.clientY >= Tk - mo && ek.clientY <= wk + mo
          }(Sk.dom, kk) || this.pending) {
          let {
            pos: Sk
          } = Xk[0] || this.pending, Tk = null !== (Ck = null === (ek = Xk[0]) || void 0 === ek ? void 0 : ek.end) && void 0 !== Ck ? Ck : Sk;
          (Sk == Tk ? this.view.posAtCoords(this.lastMove) == Sk : function(kk, ek, Ck, Xk, Sk) {
            let Tk = kk.scrollDOM.getBoundingClientRect(),
              wk = kk.documentTop + kk.documentPadding.top + kk.contentHeight;
            if (Tk.left > Xk || Tk.right < Xk || Tk.top > Sk || Math.min(Tk.bottom, wk) < Sk) return !1;
            let ik = kk.posAtCoords({
              x: Xk,
              y: Sk
            }, !1);
            return ik >= ek && ik <= Ck
          }(this.view, Sk, Tk, kk.clientX, kk.clientY)) || (this.view.dispatch({
            effects: this.setHover.of([])
          }), this.pending = null)
        }
      }
      mouseleave(kk) {
        clearTimeout(this.hoverTimeout), this.hoverTimeout = -1;
        let {
          active: ek
        } = this;
        if (ek.length) {
          let {
            tooltip: ek
          } = this;
          ek && ek.dom.contains(kk.relatedTarget) ? this.watchTooltipLeave(ek.dom) : this.view.dispatch({
            effects: this.setHover.of([])
          })
        }
      }
      watchTooltipLeave(kk) {
        let ek = Ck => {
          kk.removeEventListener("mouseleave", ek), this.active.length && !this.view.dom.contains(Ck.relatedTarget) && this.view.dispatch({
            effects: this.setHover.of([])
          })
        };
        kk.addEventListener("mouseleave", ek)
      }
      destroy() {
        clearTimeout(this.hoverTimeout), clearTimeout(this.restartTimeout), this.view.dom.removeEventListener("mouseleave", this.mouseleave), this.view.dom.removeEventListener("mousemove", this.mousemove)
      }
    }
    const mo = 4;

    function Oo(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        Ck = Xk.C.define(),
        Sk = Xk.D.define({
          create: () => [],
          update(kk, Sk) {
            if (kk.length && (ek.hideOnChange && (Sk.docChanged || Sk.selection) ? kk = [] : ek.hideOn && (kk = kk.filter((kk => !ek.hideOn(Sk, kk)))), Sk.docChanged)) {
              let ek = [];
              for (let Ck of kk) {
                let kk = Sk.changes.mapPos(Ck.pos, -1, Xk.s.TrackDel);
                if (null != kk) {
                  let Xk = Object.assign(Object.create(null), Ck);
                  Xk.pos = kk, null != Xk.end && (Xk.end = Sk.changes.mapPos(Xk.end)), ek.push(Xk)
                }
              }
              kk = ek
            }
            for (let ek of Sk.effects) ek.is(Ck) && (kk = ek.value), ek.is(No) && (kk = []);
            return kk
          },
          provide: kk => to.from(kk)
        });
      return {
        active: Sk,
        extension: [Sk, Ne.define((Xk => new vo(Xk, kk, Sk, Ck, ek.hoverTime || 300))), Ho]
      }
    }

    function go(kk, ek) {
      let Ck = kk.plugin(ho);
      if (!Ck) return null;
      let Xk = Ck.manager.tooltips.indexOf(ek);
      return Xk < 0 ? null : Ck.manager.tooltipViews[Xk]
    }
    const No = Xk.C.define();
    const Bo = Xk.o.define({
      combine(kk) {
        let ek, Ck;
        for (let Xk of kk) ek = ek || Xk.topContainer, Ck = Ck || Xk.bottomContainer;
        return {
          topContainer: ek,
          bottomContainer: Ck
        }
      }
    });

    function Fo(kk, ek) {
      let Ck = kk.plugin(kT),
        Xk = Ck ? Ck.specs.indexOf(ek) : -1;
      return Xk > -1 ? Ck.panels[Xk] : null
    }
    const kT = Ne.fromClass(class {
      constructor(kk) {
        this.input = kk.state.facet(XT), this.specs = this.input.filter((kk => kk)), this.panels = this.specs.map((ek => ek(kk)));
        let ek = kk.state.facet(Bo);
        this.top = new eT(kk, !0, ek.topContainer), this.bottom = new eT(kk, !1, ek.bottomContainer), this.top.sync(this.panels.filter((kk => kk.top))), this.bottom.sync(this.panels.filter((kk => !kk.top)));
        for (let Ck of this.panels) Ck.dom.classList.add("cm-panel"), Ck.mount && Ck.mount()
      }
      update(kk) {
        let ek = kk.state.facet(Bo);
        this.top.container != ek.topContainer && (this.top.sync([]), this.top = new eT(kk.view, !0, ek.topContainer)), this.bottom.container != ek.bottomContainer && (this.bottom.sync([]), this.bottom = new eT(kk.view, !1, ek.bottomContainer)), this.top.syncClasses(), this.bottom.syncClasses();
        let Ck = kk.state.facet(XT);
        if (Ck != this.input) {
          let ek = Ck.filter((kk => kk)),
            Xk = [],
            Sk = [],
            Tk = [],
            wk = [];
          for (let Ck of ek) {
            let ek, ik = this.specs.indexOf(Ck);
            ik < 0 ? (ek = Ck(kk.view), wk.push(ek)) : (ek = this.panels[ik], ek.update && ek.update(kk)), Xk.push(ek), (ek.top ? Sk : Tk).push(ek)
          }
          this.specs = ek, this.panels = Xk, this.top.sync(Sk), this.bottom.sync(Tk);
          for (let kk of wk) kk.dom.classList.add("cm-panel"), kk.mount && kk.mount()
        } else
          for (let Xk of this.panels) Xk.update && Xk.update(kk)
      }
      destroy() {
        this.top.sync([]), this.bottom.sync([])
      }
    }, {
      provide: kk => nS.scrollMargins.of((ek => {
        let Ck = ek.plugin(kk);
        return Ck && {
          top: Ck.top.scrollMargin(),
          bottom: Ck.bottom.scrollMargin()
        }
      }))
    });
    class eT {
      constructor(kk, ek, Ck) {
        this.view = kk, this.top = ek, this.container = Ck, this.dom = void 0, this.classes = "", this.panels = [], this.syncClasses()
      }
      sync(kk) {
        for (let ek of this.panels) ek.destroy && kk.indexOf(ek) < 0 && ek.destroy();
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
        for (let ek of this.panels)
          if (ek.dom.parentNode == this.dom) {
            for (; kk != ek.dom;) kk = CT(kk);
            kk = kk.nextSibling
          } else this.dom.insertBefore(ek.dom, kk);
        for (; kk;) kk = CT(kk)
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

    function CT(kk) {
      let ek = kk.nextSibling;
      return kk.remove(), ek
    }
    const XT = Xk.o.define({
      enables: kT
    });

    function ST(kk, ek) {
      let Ck, Sk = new Promise((kk => Ck = kk)),
        Tk = kk => function(kk, ek, Ck) {
          let Xk = ek.content ? ek.content(kk, (() => wk(null))) : null;
          if (!Xk) {
            if (Xk = (0, dk.c)("form"), ek.input) {
              let kk = (0, dk.c)("input", ek.input);
              /^(text|password|number|email|tel|url)$/.test(kk.type) && kk.classList.add("cm-textfield"), kk.name || (kk.name = "input"), Xk.appendChild((0, dk.c)("label", (ek.label || "") + ": ", kk))
            } else Xk.appendChild(document.createTextNode(ek.label || ""));
            Xk.appendChild(document.createTextNode(" ")), Xk.appendChild((0, dk.c)("button", {
              class: "cm-button",
              type: "submit"
            }, ek.submitLabel || "OK"))
          }
          let Sk = "FORM" == Xk.nodeName ? [Xk] : Xk.querySelectorAll("form");
          for (let ik = 0; ik < Sk.length; ik++) {
            let kk = Sk[ik];
            kk.addEventListener("keydown", (ek => {
              27 == ek.keyCode ? (ek.preventDefault(), wk(null)) : 13 == ek.keyCode && (ek.preventDefault(), wk(kk))
            })), kk.addEventListener("submit", (ek => {
              ek.preventDefault(), wk(kk)
            }))
          }
          let Tk = (0, dk.c)("div", Xk, (0, dk.c)("button", {
            onclick: () => wk(null),
            "aria-label": kk.state.phrase("close"),
            class: "cm-dialog-close",
            type: "button"
          }, ["\xd7"]));
          ek.class && (Tk.className = ek.class);

          function wk(ek) {
            Tk.contains(Tk.ownerDocument.activeElement) && kk.focus(), Ck(ek)
          }
          return Tk.classList.add("cm-dialog"), {
            dom: Tk,
            top: ek.top,
            mount: () => {
              if (ek.focus) {
                let kk;
                kk = "string" == typeof ek.focus ? Xk.querySelector(ek.focus) : Xk.querySelector("input") || Xk.querySelector("button"), kk && "select" in kk ? kk.select() : kk && "focus" in kk && kk.focus()
              }
            }
          }
        }(kk, ek, Ck);
      kk.state.field(oT, !1) ? kk.dispatch({
        effects: TT.of(Tk)
      }) : kk.dispatch({
        effects: Xk.C.appendConfig.of(oT.init((() => [Tk])))
      });
      let wk = wT.of(Tk);
      return {
        close: wk,
        result: Sk.then((ek => ((kk.win.queueMicrotask || (ek => kk.win.setTimeout(ek, 10)))((() => {
          kk.state.field(oT).indexOf(Tk) > -1 && kk.dispatch({
            effects: wk
          })
        })), ek)))
      }
    }
    const oT = Xk.D.define({
        create: () => [],
        update(kk, ek) {
          for (let Ck of ek.effects) Ck.is(TT) ? kk = [Ck.value].concat(kk) : Ck.is(wT) && (kk = kk.filter((kk => kk != Ck.value)));
          return kk
        },
        provide: kk => XT.computeN([kk], (ek => ek.field(kk)))
      }),
      TT = Xk.C.define(),
      wT = Xk.C.define();
    class iT extends Xk.B {
      compare(kk) {
        return this == kk || this.constructor == kk.constructor && this.eq(kk)
      }
      eq(kk) {
        return !1
      }
      destroy(kk) {}
    }
    iT.prototype.elementClass = "", iT.prototype.toDOM = void 0, iT.prototype.mapMode = Xk.s.TrackBefore, iT.prototype.startSide = iT.prototype.endSide = -1, iT.prototype.point = !0;
    const GT = Xk.o.define(),
      VT = Xk.o.define(),
      YT = {
        class: "",
        renderEmptyElements: !1,
        elementStyle: "",
        markers: () => Xk.z.empty,
        lineMarker: () => null,
        widgetMarker: () => null,
        lineMarkerChange: null,
        initialSpacer: null,
        updateSpacer: null,
        domEventHandlers: {},
        side: "before"
      },
      dT = Xk.o.define();

    function uT(kk) {
      return [QT(), dT.of({
        ...YT,
        ...kk
      })]
    }
    const KT = Xk.o.define({
      combine: kk => kk.some((kk => kk))
    });

    function QT(kk) {
      let ek = [JT];
      return kk && !1 === kk.fixed && ek.push(KT.of(!0)), ek
    }
    const JT = Ne.fromClass(class {
      constructor(kk) {
        this.view = kk, this.domAfter = null, this.prevViewport = kk.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.gutters = kk.state.facet(dT).map((ek => new AT(kk, ek))), this.fixed = !kk.state.facet(KT);
        for (let ek of this.gutters) "after" == ek.config.side ? this.getDOMAfter().appendChild(ek.dom) : this.dom.appendChild(ek.dom);
        this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), kk.scrollDOM.insertBefore(this.dom, kk.contentDOM)
      }
      getDOMAfter() {
        return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domAfter.style.position = this.fixed ? "sticky" : "", this.view.scrollDOM.appendChild(this.domAfter)), this.domAfter
      }
      update(kk) {
        if (this.updateGutters(kk)) {
          let ek = this.prevViewport,
            Ck = kk.view.viewport,
            Xk = Math.min(ek.to, Ck.to) - Math.max(ek.from, Ck.from);
          this.syncGutters(Xk < .8 * (Ck.to - Ck.from))
        }
        if (kk.geometryChanged) {
          let kk = this.view.contentHeight / this.view.scaleY + "px";
          this.dom.style.minHeight = kk, this.domAfter && (this.domAfter.style.minHeight = kk)
        }
        this.view.state.facet(KT) != !this.fixed && (this.fixed = !this.fixed, this.dom.style.position = this.fixed ? "sticky" : "", this.domAfter && (this.domAfter.style.position = this.fixed ? "sticky" : "")), this.prevViewport = kk.view.viewport
      }
      syncGutters(kk) {
        let ek = this.dom.nextSibling;
        kk && (this.dom.remove(), this.domAfter && this.domAfter.remove());
        let Ck = Xk.z.iter(this.view.state.facet(GT), this.view.viewport.from),
          Sk = [],
          Tk = this.gutters.map((kk => new cT(kk, this.view.viewport, -this.view.documentPadding.top)));
        for (let Xk of this.view.viewportLineBlocks)
          if (Sk.length && (Sk = []), Array.isArray(Xk.type)) {
            let kk = !0;
            for (let ek of Xk.type)
              if (ek.type == bk.Text && kk) {
                xT(Ck, Sk, ek.from);
                for (let kk of Tk) kk.line(this.view, ek, Sk);
                kk = !1
              } else if (ek.widget)
              for (let kk of Tk) kk.widget(this.view, ek)
          } else if (Xk.type == bk.Text) {
          xT(Ck, Sk, Xk.from);
          for (let kk of Tk) kk.line(this.view, Xk, Sk)
        } else if (Xk.widget)
          for (let kk of Tk) kk.widget(this.view, Xk);
        for (let Xk of Tk) Xk.finish();
        kk && (this.view.scrollDOM.insertBefore(this.dom, ek), this.domAfter && this.view.scrollDOM.appendChild(this.domAfter))
      }
      updateGutters(kk) {
        let ek = kk.startState.facet(dT),
          Ck = kk.state.facet(dT),
          Sk = kk.docChanged || kk.heightChanged || kk.viewportChanged || !Xk.z.eq(kk.startState.facet(GT), kk.state.facet(GT), kk.view.viewport.from, kk.view.viewport.to);
        if (ek == Ck)
          for (let Xk of this.gutters) Xk.update(kk) && (Sk = !0);
        else {
          Sk = !0;
          let Xk = [];
          for (let Sk of Ck) {
            let Ck = ek.indexOf(Sk);
            Ck < 0 ? Xk.push(new AT(this.view, Sk)) : (this.gutters[Ck].update(kk), Xk.push(this.gutters[Ck]))
          }
          for (let kk of this.gutters) kk.dom.remove(), Xk.indexOf(kk) < 0 && kk.destroy();
          for (let kk of Xk) "after" == kk.config.side ? this.getDOMAfter().appendChild(kk.dom) : this.dom.appendChild(kk.dom);
          this.gutters = Xk
        }
        return Sk
      }
      destroy() {
        for (let kk of this.gutters) kk.destroy();
        this.dom.remove(), this.domAfter && this.domAfter.remove()
      }
    }, {
      provide: kk => nS.scrollMargins.of((ek => {
        let Ck = ek.plugin(kk);
        if (!Ck || 0 == Ck.gutters.length || !Ck.fixed) return null;
        let Xk = Ck.dom.offsetWidth * ek.scaleX,
          Sk = Ck.domAfter ? Ck.domAfter.offsetWidth * ek.scaleX : 0;
        return ek.textDirection == Ve.LTR ? {
          left: Xk,
          right: Sk
        } : {
          right: Xk,
          left: Sk
        }
      }))
    });

    function PT(kk) {
      return Array.isArray(kk) ? kk : [kk]
    }

    function xT(kk, ek, Ck) {
      for (; kk.value && kk.from <= Ck;) kk.from == Ck && ek.push(kk.value), kk.next()
    }
    class cT {
      constructor(kk, ek, Ck) {
        this.gutter = kk, this.height = Ck, this.i = 0, this.cursor = Xk.z.iter(kk.markers, ek.from)
      }
      addElement(kk, ek, Ck) {
        let {
          gutter: Xk
        } = this, Sk = (ek.top - this.height) / kk.scaleY, Tk = ek.height / kk.scaleY;
        if (this.i == Xk.elements.length) {
          let ek = new yT(kk, Tk, Sk, Ck);
          Xk.elements.push(ek), Xk.dom.appendChild(ek.dom)
        } else Xk.elements[this.i].update(kk, Tk, Sk, Ck);
        this.height = ek.bottom, this.i++
      }
      line(kk, ek, Ck) {
        let Xk = [];
        xT(this.cursor, Xk, ek.from), Ck.length && (Xk = Xk.concat(Ck));
        let Sk = this.gutter.config.lineMarker(kk, ek, Xk);
        Sk && Xk.unshift(Sk);
        let Tk = this.gutter;
        (0 != Xk.length || Tk.config.renderEmptyElements) && this.addElement(kk, ek, Xk)
      }
      widget(kk, ek) {
        let Ck = this.gutter.config.widgetMarker(kk, ek.widget, ek),
          Xk = Ck ? [Ck] : null;
        for (let Sk of kk.state.facet(VT)) {
          let Ck = Sk(kk, ek.widget, ek);
          Ck && (Xk || (Xk = [])).push(Ck)
        }
        Xk && this.addElement(kk, ek, Xk)
      }
      finish() {
        let kk = this.gutter;
        for (; kk.elements.length > this.i;) {
          let ek = kk.elements.pop();
          kk.dom.removeChild(ek.dom), ek.destroy()
        }
      }
    }
    class AT {
      constructor(kk, ek) {
        this.view = kk, this.config = ek, this.elements = [], this.spacer = null, this.dom = document.createElement("div"), this.dom.className = "cm-gutter" + (this.config.class ? " " + this.config.class : "");
        for (let Ck in ek.domEventHandlers) this.dom.addEventListener(Ck, (Xk => {
          let Sk, Tk = Xk.target;
          if (Tk != this.dom && this.dom.contains(Tk)) {
            for (; Tk.parentNode != this.dom;) Tk = Tk.parentNode;
            let kk = Tk.getBoundingClientRect();
            Sk = (kk.top + kk.bottom) / 2
          } else Sk = Xk.clientY;
          let wk = kk.lineBlockAtHeight(Sk - kk.documentTop);
          ek.domEventHandlers[Ck](kk, wk, Xk) && Xk.preventDefault()
        }));
        this.markers = PT(ek.markers(kk)), ek.initialSpacer && (this.spacer = new yT(kk, 0, 0, [ek.initialSpacer(kk)]), this.dom.appendChild(this.spacer.dom), this.spacer.dom.style.cssText += "visibility: hidden; pointer-events: none")
      }
      update(kk) {
        let ek = this.markers;
        if (this.markers = PT(this.config.markers(kk.view)), this.spacer && this.config.updateSpacer) {
          let ek = this.config.updateSpacer(this.spacer.markers[0], kk);
          ek != this.spacer.markers[0] && this.spacer.update(kk.view, 0, 0, [ek])
        }
        let Ck = kk.view.viewport;
        return !Xk.z.eq(this.markers, ek, Ck.from, Ck.to) || !!this.config.lineMarkerChange && this.config.lineMarkerChange(kk)
      }
      destroy() {
        for (let kk of this.elements) kk.destroy()
      }
    }
    class yT {
      constructor(kk, ek, Ck, Xk) {
        this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement("div"), this.dom.className = "cm-gutterElement", this.update(kk, ek, Ck, Xk)
      }
      update(kk, ek, Ck, Xk) {
        this.height != ek && (this.height = ek, this.dom.style.height = ek + "px"), this.above != Ck && (this.dom.style.marginTop = (this.above = Ck) ? Ck + "px" : ""),
          function(kk, ek) {
            if (kk.length != ek.length) return !1;
            for (let Ck = 0; Ck < kk.length; Ck++)
              if (!kk[Ck].compare(ek[Ck])) return !1;
            return !0
          }(this.markers, Xk) || this.setMarkers(kk, Xk)
      }
      setMarkers(kk, ek) {
        let Ck = "cm-gutterElement",
          Xk = this.dom.firstChild;
        for (let Sk = 0, Tk = 0;;) {
          let wk = Tk,
            ik = Sk < ek.length ? ek[Sk++] : null,
            Gk = !1;
          if (ik) {
            let kk = ik.elementClass;
            kk && (Ck += " " + kk);
            for (let ek = Tk; ek < this.markers.length; ek++)
              if (this.markers[ek].compare(ik)) {
                wk = ek, Gk = !0;
                break
              }
          } else wk = this.markers.length;
          for (; Tk < wk;) {
            let kk = this.markers[Tk++];
            if (kk.toDOM) {
              kk.destroy(Xk);
              let ek = Xk.nextSibling;
              Xk.remove(), Xk = ek
            }
          }
          if (!ik) break;
          ik.toDOM && (Gk ? Xk = Xk.nextSibling : this.dom.insertBefore(ik.toDOM(kk), Xk)), Gk && Tk++
        }
        this.dom.className = Ck, this.markers = ek
      }
      destroy() {
        this.setMarkers(null, [])
      }
    }
    const UT = Xk.o.define(),
      RT = Xk.o.define(),
      lT = Xk.o.define({
        combine: kk => (0, Xk.R)(kk, {
          formatNumber: String,
          domEventHandlers: {}
        }, {
          domEventHandlers(kk, ek) {
            let Ck = Object.assign({}, kk);
            for (let Xk in ek) {
              let kk = Ck[Xk],
                Sk = ek[Xk];
              Ck[Xk] = kk ? (ek, Ck, Xk) => kk(ek, Ck, Xk) || Sk(ek, Ck, Xk) : Sk
            }
            return Ck
          }
        })
      });
    class pT extends iT {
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

    function nT(kk, ek) {
      return kk.state.facet(lT).formatNumber(ek, kk.state)
    }
    const fT = dT.compute([lT], (kk => ({
      class: "cm-lineNumbers",
      renderEmptyElements: !1,
      markers: kk => kk.state.facet(UT),
      lineMarker: (kk, ek, Ck) => Ck.some((kk => kk.toDOM)) ? null : new pT(nT(kk, kk.state.doc.lineAt(ek.from).number)),
      widgetMarker: (kk, ek, Ck) => {
        for (let Xk of kk.state.facet(RT)) {
          let Sk = Xk(kk, ek, Ck);
          if (Sk) return Sk
        }
        return null
      },
      lineMarkerChange: kk => kk.startState.facet(lT) != kk.state.facet(lT),
      initialSpacer: kk => new pT(nT(kk, aT(kk.state.doc.lines))),
      updateSpacer(kk, ek) {
        let Ck = nT(ek.view, aT(ek.view.state.doc.lines));
        return Ck == kk.number ? kk : new pT(Ck)
      },
      domEventHandlers: kk.facet(lT).domEventHandlers,
      side: "before"
    })));

    function ZT() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [lT.of(kk), QT(), fT]
    }

    function aT(kk) {
      let ek = 9;
      for (; ek < kk;) ek = 10 * ek + 9;
      return ek
    }
    const qT = new class extends iT {
        constructor() {
          super(...arguments), this.elementClass = "cm-activeLineGutter"
        }
      },
      bT = GT.compute(["selection"], (kk => {
        let ek = [],
          Ck = -1;
        for (let Xk of kk.selection.Ld) {
          let Sk = kk.doc.lineAt(Xk.head).from;
          Sk > Ck && (Ck = Sk, ek.push(qT.range(Sk)))
        }
        return Xk.z.of(ek)
      }));

    function rT() {
      return bT
    }
  },
  55401: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Xk,
      f: () => Kk,
      h: () => wk,
      j: () => Yk,
      n: () => Vk,
      o: () => Mk,
      q: () => Lk,
      s: () => jk,
      u: () => Qk
    });
    const Xk = 1024;
    let Sk = 0;
    class Tk {
      constructor(kk, ek) {
        this.from = kk, this.to = ek
      }
    }
    class wk {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.id = Sk++, this.perNode = !!kk.perNode, this.deserialize = kk.deserialize || (() => {
          throw new Error("This node type doesn't define a deserialize function")
        }), this.combine = kk.combine || null
      }
      add(kk) {
        if (this.perNode) throw new RangeError("Can't add per-node props to node types");
        return "function" != typeof kk && (kk = Vk.match(kk)), ek => {
          let Ck = kk(ek);
          return void 0 === Ck ? null : [this, Ck]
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
    class ik {
      constructor(kk, ek, Ck) {
        let Xk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.tree = kk, this.overlay = ek, this.parser = Ck, this.bracketed = Xk
      }
      static get(kk) {
        return kk && kk.props && kk.props[wk.mounted.id]
      }
    }
    const Gk = Object.create(null);
    class Vk {
      constructor(kk, ek, Ck) {
        let Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.name = kk, this.props = ek, this.id = Ck, this.flags = Xk
      }
      static define(kk) {
        let ek = kk.props && kk.props.length ? Object.create(null) : Gk,
          Ck = (kk.top ? 1 : 0) | (kk.skipped ? 2 : 0) | (kk.error ? 4 : 0) | (null == kk.name ? 8 : 0),
          Xk = new Vk(kk.name || "", ek, kk.id, Ck);
        if (kk.props)
          for (let Sk of kk.props)
            if (Array.isArray(Sk) || (Sk = Sk(Xk)), Sk) {
              if (Sk[0].perNode) throw new RangeError("Can't store a per-node prop on a node type");
              ek[Sk[0].id] = Sk[1]
            } return Xk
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
          let ek = this.prop(wk.group);
          return !!ek && ek.indexOf(kk) > -1
        }
        return this.id == kk
      }
      static match(kk) {
        let ek = Object.create(null);
        for (let Ck in kk)
          for (let Xk of Ck.split(" ")) ek[Xk] = kk[Ck];
        return kk => {
          for (let Ck = kk.prop(wk.group), Xk = -1; Xk < (Ck ? Ck.length : 0); Xk++) {
            let Sk = ek[Xk < 0 ? kk.name : Ck[Xk]];
            if (Sk) return Sk
          }
        }
      }
    }
    Vk.none = new Vk("", Object.create(null), 0, 8);
    class Yk {
      constructor(kk) {
        this.types = kk;
        for (let ek = 0; ek < kk.length; ek++)
          if (kk[ek].id != ek) throw new RangeError("Node type ids should correspond to array positions when creating a node set")
      }
      extend() {
        let kk = [];
        for (var ek = arguments.length, Ck = new Array(ek), Xk = 0; Xk < ek; Xk++) Ck[Xk] = arguments[Xk];
        for (let Sk of this.types) {
          let ek = null;
          for (let kk of Ck) {
            let Ck = kk(Sk);
            if (Ck) {
              ek || (ek = Object.assign({}, Sk.props));
              let kk = Ck[1],
                Xk = Ck[0];
              Xk.combine && Xk.id in ek && (kk = Xk.combine(ek[Xk.id], kk)), ek[Xk.id] = kk
            }
          }
          kk.push(ek ? new Vk(Sk.name, ek, Sk.id, Sk.flags) : Sk)
        }
        return new Yk(kk)
      }
    }
    const dk = new WeakMap,
      uk = new WeakMap;
    var Kk;
    ! function(kk) {
      kk[kk.ExcludeBuffers = 1] = "ExcludeBuffers", kk[kk.IncludeAnonymous = 2] = "IncludeAnonymous", kk[kk.IgnoreMounts = 4] = "IgnoreMounts", kk[kk.IgnoreOverlays = 8] = "IgnoreOverlays", kk[kk.EnterBracketed = 16] = "EnterBracketed"
    }(Kk || (Kk = {}));
    class Qk {
      constructor(kk, ek, Ck, Xk, Sk) {
        if (this.type = kk, this.children = ek, this.positions = Ck, this.length = Xk, this.props = null, Sk && Sk.length) {
          this.props = Object.create(null);
          for (let [kk, ek] of Sk) this.props["number" == typeof kk ? kk : kk.id] = ek
        }
      }
      toString() {
        let kk = ik.get(this);
        if (kk && !kk.overlay) return kk.tree.toString();
        let ek = "";
        for (let Ck of this.children) {
          let kk = Ck.toString();
          kk && (ek && (ek += ","), ek += kk)
        }
        return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (ek.length ? "(" + ek + ")" : "") : ek
      }
      cursor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return new Zk(this.topNode, kk)
      }
      cursorAt(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ck = dk.get(this) || this.topNode,
          Xk = new Zk(Ck);
        return Xk.moveTo(kk, ek), dk.set(this, Xk._tree), Xk
      }
      get topNode() {
        return new yk(this, 0, 0, null)
      }
      resolve(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ck = ck(dk.get(this) || this.topNode, kk, ek, !1);
        return dk.set(this, Ck), Ck
      }
      resolveInner(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ck = ck(uk.get(this) || this.topNode, kk, ek, !0);
        return uk.set(this, Ck), Ck
      }
      resolveStack(kk) {
        return function(kk, ek, Ck) {
          let Xk = kk.resolveInner(ek, Ck),
            Sk = null;
          for (let Tk = Xk instanceof yk ? Xk : Xk.context.parent; Tk; Tk = Tk.parent)
            if (Tk.index < 0) {
              let kk = Tk.parent;
              (Sk || (Sk = [Xk])).push(kk.resolve(ek, Ck)), Tk = kk
            } else {
              let kk = ik.get(Tk.tree);
              if (kk && kk.overlay && kk.overlay[0].from <= ek && kk.overlay[kk.overlay.length - 1].to >= ek) {
                let wk = new yk(kk.tree, kk.overlay[0].from + Tk.from, -1, Tk);
                (Sk || (Sk = [Xk])).push(ck(wk, ek, Ck, !1))
              }
            } return Sk ? nk(Sk) : Xk
        }(this, kk, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0)
      }
      iterate(kk) {
        let {
          enter: ek,
          leave: Ck,
          from: Xk = 0,
          to: Sk = this.length
        } = kk, Tk = kk.mode || 0, wk = (Tk & Kk.IncludeAnonymous) > 0;
        for (let ik = this.cursor(Tk | Kk.IncludeAnonymous);;) {
          let kk = !1;
          if (ik.from <= Sk && ik.to >= Xk && (!wk && ik.type.isAnonymous || !1 !== ek(ik))) {
            if (ik.firstChild()) continue;
            kk = !0
          }
          for (; kk && Ck && (wk || !ik.type.isAnonymous) && Ck(ik), !ik.nextSibling();) {
            if (!ik.parent()) return;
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
          for (let ek in this.props) kk.push([+ek, this.props[ek]]);
        return kk
      }
      balance() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return this.children.length <= 8 ? this : rk(Vk.none, this.children, this.positions, 0, this.children.length, 0, this.length, ((kk, ek, Ck) => new Qk(this.type, kk, ek, Ck, this.propValues)), kk.makeTree || ((kk, ek, Ck) => new Qk(Vk.none, kk, ek, Ck)))
      }
      static build(kk) {
        return function(kk) {
          var ek;
          let {
            buffer: Ck,
            nodeSet: Sk,
            maxBufferLength: Tk = Xk,
            reused: ik = [],
            minRepeatType: Gk = Sk.types.length
          } = kk, Vk = Array.isArray(Ck) ? new Jk(Ck, Ck.length) : Ck, Yk = Sk.types, dk = 0, uk = 0;

          function Kk(kk, ek, Ck, Xk, wk, Qk) {
            let {
              id: Jk,
              start: lk,
              end: pk,
              size: nk
            } = Vk, fk = uk, Zk = dk;
            if (nk < 0) {
              if (Vk.next(), -1 == nk) {
                let ek = ik[Jk];
                return Ck.push(ek), void Xk.push(lk - kk)
              }
              if (-3 == nk) return void(dk = Jk);
              if (-4 == nk) return void(uk = Jk);
              throw new RangeError(`Unrecognized record size: ${nk}`)
            }
            let ak, qk, bk = Yk[Jk],
              Mk = lk - kk;
            if (pk - lk <= Tk && (qk = Uk(Vk.pos - ek, wk))) {
              let ek = new Uint16Array(qk.size - qk.skip),
                Ck = Vk.pos - qk.size,
                Xk = ek.length;
              for (; Vk.pos > Ck;) Xk = Rk(qk.start, ek, Xk);
              ak = new Pk(ek, pk - qk.start, Sk), Mk = qk.start - kk
            } else {
              let kk = Vk.pos - nk;
              Vk.next();
              let ek = [],
                Ck = [],
                Xk = Jk >= Gk ? Jk : -1,
                Sk = 0,
                wk = pk;
              for (; Vk.pos > kk;) Xk >= 0 && Vk.id == Xk && Vk.size >= 0 ? (Vk.end <= wk - Tk && (Ak(ek, Ck, lk, Sk, Vk.end, wk, Xk, fk, Zk), Sk = ek.length, wk = Vk.end), Vk.next()) : Qk > 2500 ? xk(lk, kk, ek, Ck) : Kk(lk, kk, ek, Ck, Xk, Qk + 1);
              if (Xk >= 0 && Sk > 0 && Sk < ek.length && Ak(ek, Ck, lk, Sk, lk, wk, Xk, fk, Zk), ek.reverse(), Ck.reverse(), Xk > -1 && Sk > 0) {
                let kk = ck(bk, Zk);
                ak = rk(bk, ek, Ck, 0, ek.length, 0, pk - lk, kk, kk)
              } else ak = yk(bk, ek, Ck, pk - lk, fk - pk, Zk)
            }
            Ck.push(ak), Xk.push(Mk)
          }

          function xk(kk, ek, Ck, Xk) {
            let wk = [],
              ik = 0,
              Gk = -1;
            for (; Vk.pos > ek;) {
              let {
                id: kk,
                start: ek,
                end: Ck,
                size: Xk
              } = Vk;
              if (Xk > 4) Vk.next();
              else {
                if (Gk > -1 && ek < Gk) break;
                Gk < 0 && (Gk = Ck - Tk), wk.push(kk, ek, Ck), ik++, Vk.next()
              }
            }
            if (ik) {
              let ek = new Uint16Array(4 * ik),
                Tk = wk[wk.length - 2];
              for (let kk = wk.length - 3, Ck = 0; kk >= 0; kk -= 3) ek[Ck++] = wk[kk], ek[Ck++] = wk[kk + 1] - Tk, ek[Ck++] = wk[kk + 2] - Tk, ek[Ck++] = Ck;
              Ck.push(new Pk(ek, wk[2] - Tk, Sk)), Xk.push(Tk - kk)
            }
          }

          function ck(kk, ek) {
            return (Ck, Xk, Sk) => {
              let Tk, ik, Gk = 0,
                Vk = Ck.length - 1;
              if (Vk >= 0 && (Tk = Ck[Vk]) instanceof Qk) {
                if (!Vk && Tk.type == kk && Tk.length == Sk) return Tk;
                (ik = Tk.prop(wk.lookAhead)) && (Gk = Xk[Vk] + Tk.length + ik)
              }
              return yk(kk, Ck, Xk, Sk, Gk, ek)
            }
          }

          function Ak(kk, ek, Ck, Xk, Tk, wk, ik, Gk, Vk) {
            let Yk = [],
              dk = [];
            for (; kk.length > Xk;) Yk.push(kk.pop()), dk.push(ek.pop() + Ck - Tk);
            kk.push(yk(Sk.types[ik], Yk, dk, wk - Tk, Gk - wk, Vk)), ek.push(Tk - Ck)
          }

          function yk(kk, ek, Ck, Xk, Sk, Tk, ik) {
            if (Tk) {
              let kk = [wk.contextHash, Tk];
              ik = ik ? [kk].concat(ik) : [kk]
            }
            if (Sk > 25) {
              let kk = [wk.lookAhead, Sk];
              ik = ik ? [kk].concat(ik) : [kk]
            }
            return new Qk(kk, ek, Ck, Xk, ik)
          }

          function Uk(kk, ek) {
            let Ck = Vk.fork(),
              Xk = 0,
              Sk = 0,
              wk = 0,
              ik = Ck.end - Tk,
              Yk = {
                size: 0,
                start: 0,
                skip: 0
              };
            kk: for (let Tk = Ck.pos - kk; Ck.pos > Tk;) {
              let kk = Ck.size;
              if (Ck.id == ek && kk >= 0) {
                Yk.size = Xk, Yk.start = Sk, Yk.skip = wk, wk += 4, Xk += 4, Ck.next();
                continue
              }
              let Vk = Ck.pos - kk;
              if (kk < 0 || Vk < Tk || Ck.start < ik) break;
              let dk = Ck.id >= Gk ? 4 : 0,
                uk = Ck.start;
              for (Ck.next(); Ck.pos > Vk;) {
                if (Ck.size < 0) {
                  if (-3 != Ck.size && -4 != Ck.size) break kk;
                  dk += 4
                } else Ck.id >= Gk && (dk += 4);
                Ck.next()
              }
              Sk = uk, Xk += kk, wk += dk
            }
            return (ek < 0 || Xk == kk) && (Yk.size = Xk, Yk.start = Sk, Yk.skip = wk), Yk.size > 4 ? Yk : void 0
          }

          function Rk(kk, ek, Ck) {
            let {
              id: Xk,
              start: Sk,
              end: Tk,
              size: wk
            } = Vk;
            if (Vk.next(), wk >= 0 && Xk < Gk) {
              let ik = Ck;
              if (wk > 4) {
                let Xk = Vk.pos - (wk - 4);
                for (; Vk.pos > Xk;) Ck = Rk(kk, ek, Ck)
              }
              ek[--Ck] = ik, ek[--Ck] = Tk - kk, ek[--Ck] = Sk - kk, ek[--Ck] = Xk
            } else - 3 == wk ? dk = Xk : -4 == wk && (uk = Xk);
            return Ck
          }
          let lk = [],
            pk = [];
          for (; Vk.pos > 0;) Kk(kk.start || 0, kk.bufferStart || 0, lk, pk, -1, 0);
          let nk = null !== (ek = kk.length) && void 0 !== ek ? ek : lk.length ? pk[0] + lk[0].length : 0;
          return new Qk(Yk[kk.topID], lk.reverse(), pk.reverse(), nk)
        }(kk)
      }
    }
    Qk.empty = new Qk(Vk.none, [], [], 0);
    class Jk {
      constructor(kk, ek) {
        this.buffer = kk, this.index = ek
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
        return new Jk(this.buffer, this.index)
      }
    }
    class Pk {
      constructor(kk, ek, Ck) {
        this.buffer = kk, this.length = ek, this.set = Ck
      }
      get type() {
        return Vk.none
      }
      toString() {
        let kk = [];
        for (let ek = 0; ek < this.buffer.length;) kk.push(this.childString(ek)), ek = this.buffer[ek + 3];
        return kk.join(",")
      }
      childString(kk) {
        let ek = this.buffer[kk],
          Ck = this.buffer[kk + 3],
          Xk = this.set.types[ek],
          Sk = Xk.name;
        if (/\W/.test(Sk) && !Xk.isError && (Sk = JSON.stringify(Sk)), Ck == (kk += 4)) return Sk;
        let Tk = [];
        for (; kk < Ck;) Tk.push(this.childString(kk)), kk = this.buffer[kk + 3];
        return Sk + "(" + Tk.join(",") + ")"
      }
      findChild(kk, ek, Ck, Xk, Sk) {
        let {
          buffer: Tk
        } = this, wk = -1;
        for (let ik = kk; ik != ek && !(xk(Sk, Xk, Tk[ik + 1], Tk[ik + 2]) && (wk = ik, Ck > 0)); ik = Tk[ik + 3]);
        return wk
      }
      slice(kk, ek, Ck) {
        let Xk = this.buffer,
          Sk = new Uint16Array(ek - kk),
          Tk = 0;
        for (let wk = kk, ik = 0; wk < ek;) {
          Sk[ik++] = Xk[wk++], Sk[ik++] = Xk[wk++] - Ck;
          let ek = Sk[ik++] = Xk[wk++] - Ck;
          Sk[ik++] = Xk[wk++] - kk, Tk = Math.max(Tk, ek)
        }
        return new Pk(Sk, Tk, this.set)
      }
    }

    function xk(kk, ek, Ck, Xk) {
      switch (kk) {
        case -2:
          return Ck < ek;
        case -1:
          return Xk >= ek && Ck < ek;
        case 0:
          return Ck < ek && Xk > ek;
        case 1:
          return Ck <= ek && Xk > ek;
        case 2:
          return Xk > ek;
        case 4:
          return !0
      }
    }

    function ck(kk, ek, Ck, Xk) {
      for (var Sk; kk.from == kk.to || (Ck < 1 ? kk.from >= ek : kk.from > ek) || (Ck > -1 ? kk.to <= ek : kk.to < ek);) {
        let ek = !Xk && kk instanceof yk && kk.index < 0 ? null : kk.parent;
        if (!ek) return kk;
        kk = ek
      }
      let Tk = Xk ? 0 : Kk.IgnoreOverlays;
      if (Xk)
        for (let wk = kk, ik = wk.parent; ik; wk = ik, ik = wk.parent) wk instanceof yk && wk.index < 0 && (null === (Sk = ik.enter(ek, Ck, Tk)) || void 0 === Sk ? void 0 : Sk.from) != wk.from && (kk = ik);
      for (;;) {
        let Xk = kk.enter(ek, Ck, Tk);
        if (!Xk) return kk;
        kk = Xk
      }
    }
    class Ak {
      cursor() {
        return new Zk(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)
      }
      getChild(kk) {
        let ek = Uk(this, kk, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null);
        return ek.length ? ek[0] : null
      }
      getChildren(kk) {
        return Uk(this, kk, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
      }
      resolve(kk) {
        return ck(this, kk, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !1)
      }
      resolveInner(kk) {
        return ck(this, kk, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !0)
      }
      matchContext(kk) {
        return Rk(this.parent, kk)
      }
      enterUnfinishedNodesBefore(kk) {
        let ek = this.childBefore(kk),
          Ck = this;
        for (; ek;) {
          let kk = ek.lastChild;
          if (!kk || kk.to != ek.to) break;
          kk.type.isError && kk.from == kk.to ? (Ck = ek, ek = kk.prevSibling) : ek = kk
        }
        return Ck
      }
      get node() {
        return this
      }
      get next() {
        return this.parent
      }
    }
    class yk extends Ak {
      constructor(kk, ek, Ck, Xk) {
        super(), this._tree = kk, this.from = ek, this.index = Ck, this._parent = Xk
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
      nextChild(kk, ek, Ck, Xk) {
        let Sk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        for (let Tk = this;;) {
          for (let {
              children: wk,
              positions: Gk
            } = Tk._tree, Vk = ek > 0 ? wk.length : -1; kk != Vk; kk += ek) {
            let Vk, Yk = wk[kk],
              dk = Gk[kk] + Tk.from;
            if (Sk & Kk.EnterBracketed && Yk instanceof Qk && (Vk = ik.get(Yk)) && !Vk.overlay && Vk.bracketed && Ck >= dk && Ck <= dk + Yk.length || xk(Xk, Ck, dk, dk + Yk.length))
              if (Yk instanceof Pk) {
                if (Sk & Kk.ExcludeBuffers) continue;
                let wk = Yk.findChild(0, Yk.buffer.length, ek, Ck - dk, Xk);
                if (wk > -1) return new pk(new lk(Tk, Yk, kk, dk), null, wk)
              } else if (Sk & Kk.IncludeAnonymous || !Yk.type.isAnonymous || ak(Yk)) {
              let wk;
              if (!(Sk & Kk.IgnoreMounts) && (wk = ik.get(Yk)) && !wk.overlay) return new yk(wk.tree, dk, kk, Tk);
              let Gk = new yk(Yk, dk, kk, Tk);
              return Sk & Kk.IncludeAnonymous || !Gk.type.isAnonymous ? Gk : Gk.nextChild(ek < 0 ? Yk.children.length - 1 : 0, ek, Ck, Xk, Sk)
            }
          }
          if (Sk & Kk.IncludeAnonymous || !Tk.type.isAnonymous) return null;
          if (kk = Tk.index >= 0 ? Tk.index + ek : ek < 0 ? -1 : Tk._parent._tree.children.length, Tk = Tk._parent, !Tk) return null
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
      enter(kk, ek) {
        let Ck, Xk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (!(Xk & Kk.IgnoreOverlays) && (Ck = ik.get(this._tree)) && Ck.overlay) {
          let Sk = kk - this.from,
            Tk = Xk & Kk.EnterBracketed && Ck.bracketed;
          for (let {
              from: kk,
              to: Xk
            }
            of Ck.overlay)
            if ((ek > 0 || Tk ? kk <= Sk : kk < Sk) && (ek < 0 || Tk ? Xk >= Sk : Xk > Sk)) return new yk(Ck.tree, Ck.overlay[0].from + this.from, -1, this)
        }
        return this.nextChild(0, 1, kk, ek, Xk)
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

    function Uk(kk, ek, Ck, Xk) {
      let Sk = kk.cursor(),
        Tk = [];
      if (!Sk.firstChild()) return Tk;
      if (null != Ck)
        for (let wk = !1; !wk;)
          if (wk = Sk.type.is(Ck), !Sk.nextSibling()) return Tk;
      for (;;) {
        if (null != Xk && Sk.type.is(Xk)) return Tk;
        if (Sk.type.is(ek) && Tk.push(Sk.node), !Sk.nextSibling()) return null == Xk ? Tk : []
      }
    }

    function Rk(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ek.length - 1;
      for (let Xk = kk; Ck >= 0; Xk = Xk.parent) {
        if (!Xk) return !1;
        if (!Xk.type.isAnonymous) {
          if (ek[Ck] && ek[Ck] != Xk.name) return !1;
          Ck--
        }
      }
      return !0
    }
    class lk {
      constructor(kk, ek, Ck, Xk) {
        this.parent = kk, this.buffer = ek, this.index = Ck, this.start = Xk
      }
    }
    class pk extends Ak {
      get name() {
        return this.type.name
      }
      get from() {
        return this.context.start + this.context.buffer.buffer[this.index + 1]
      }
      get to() {
        return this.context.start + this.context.buffer.buffer[this.index + 2]
      }
      constructor(kk, ek, Ck) {
        super(), this.context = kk, this._parent = ek, this.index = Ck, this.type = kk.buffer.set.types[kk.buffer.buffer[Ck]]
      }
      child(kk, ek, Ck) {
        let {
          buffer: Xk
        } = this.context, Sk = Xk.findChild(this.index + 4, Xk.buffer[this.index + 3], kk, ek - this.context.start, Ck);
        return Sk < 0 ? null : new pk(this.context, this, Sk)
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
      enter(kk, ek) {
        if ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0) & Kk.ExcludeBuffers) return null;
        let {
          buffer: Ck
        } = this.context, Xk = Ck.findChild(this.index + 4, Ck.buffer[this.index + 3], ek > 0 ? 1 : -1, kk - this.context.start, ek);
        return Xk < 0 ? null : new pk(this.context, this, Xk)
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
        } = this.context, ek = kk.buffer[this.index + 3];
        return ek < (this._parent ? kk.buffer[this._parent.index + 3] : kk.buffer.length) ? new pk(this.context, this._parent, ek) : this.externalSibling(1)
      }
      get prevSibling() {
        let {
          buffer: kk
        } = this.context, ek = this._parent ? this._parent.index + 4 : 0;
        return this.index == ek ? this.externalSibling(-1) : new pk(this.context, this._parent, kk.findChild(ek, this.index, -1, 0, 4))
      }
      get tree() {
        return null
      }
      toTree() {
        let kk = [],
          ek = [],
          {
            buffer: Ck
          } = this.context,
          Xk = this.index + 4,
          Sk = Ck.buffer[this.index + 3];
        if (Sk > Xk) {
          let Tk = Ck.buffer[this.index + 1];
          kk.push(Ck.slice(Xk, Sk, Tk)), ek.push(0)
        }
        return new Qk(this.type, kk, ek, this.to - this.from)
      }
      toString() {
        return this.context.buffer.childString(this.index)
      }
    }

    function nk(kk) {
      if (!kk.length) return null;
      let ek = 0,
        Ck = kk[0];
      for (let Tk = 1; Tk < kk.length; Tk++) {
        let Xk = kk[Tk];
        (Xk.from > Ck.from || Xk.to < Ck.to) && (Ck = Xk, ek = Tk)
      }
      let Xk = Ck instanceof yk && Ck.index < 0 ? null : Ck.parent,
        Sk = kk.slice();
      return Xk ? Sk[ek] = Xk : Sk.splice(ek, 1), new fk(Sk, Ck)
    }
    class fk {
      constructor(kk, ek) {
        this.heads = kk, this.node = ek
      }
      get next() {
        return nk(this.heads)
      }
    }
    class Zk {
      get name() {
        return this.type.name
      }
      constructor(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = ek & ~Kk.EnterBracketed, kk instanceof yk) this.yieldNode(kk);
        else {
          this._tree = kk.context.parent, this.buffer = kk.context;
          for (let ek = kk._parent; ek; ek = ek._parent) this.stack.unshift(ek.index);
          this.bufferNode = kk, this.yieldBuf(kk.index)
        }
      }
      yieldNode(kk) {
        return !!kk && (this._tree = kk, this.type = kk.type, this.from = kk.from, this.to = kk.to, !0)
      }
      yieldBuf(kk, ek) {
        this.index = kk;
        let {
          start: Ck,
          buffer: Xk
        } = this.buffer;
        return this.type = ek || Xk.set.types[Xk.buffer[kk]], this.from = Ck + Xk.buffer[kk + 1], this.to = Ck + Xk.buffer[kk + 2], !0
      }
      yield(kk) {
        return !!kk && (kk instanceof yk ? (this.buffer = null, this.yieldNode(kk)) : (this.buffer = kk.context, this.yieldBuf(kk.index, kk.type)))
      }
      toString() {
        return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString()
      }
      enterChild(kk, ek, Ck) {
        if (!this.buffer) return this.yield(this._tree.nextChild(kk < 0 ? this._tree._tree.children.length - 1 : 0, kk, ek, Ck, this.mode));
        let {
          buffer: Xk
        } = this.buffer, Sk = Xk.findChild(this.index + 4, Xk.buffer[this.index + 3], kk, ek - this.buffer.start, Ck);
        return !(Sk < 0) && (this.stack.push(this.index), this.yieldBuf(Sk))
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
      enter(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.mode;
        return this.buffer ? !(Ck & Kk.ExcludeBuffers) && this.enterChild(1, kk, ek) : this.yield(this._tree.enter(kk, ek, Ck))
      }
      parent() {
        if (!this.buffer) return this.yieldNode(this.mode & Kk.IncludeAnonymous ? this._tree._parent : this._tree.parent);
        if (this.stack.length) return this.yieldBuf(this.stack.pop());
        let kk = this.mode & Kk.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
        return this.buffer = null, this.yieldNode(kk)
      }
      sibling(kk) {
        if (!this.buffer) return !!this._tree._parent && this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + kk, kk, 0, 4, this.mode));
        let {
          buffer: ek
        } = this.buffer, Ck = this.stack.length - 1;
        if (kk < 0) {
          let kk = Ck < 0 ? 0 : this.stack[Ck] + 4;
          if (this.index != kk) return this.yieldBuf(ek.findChild(kk, this.index, -1, 0, 4))
        } else {
          let kk = ek.buffer[this.index + 3];
          if (kk < (Ck < 0 ? ek.buffer.length : ek.buffer[this.stack[Ck] + 3])) return this.yieldBuf(kk)
        }
        return Ck < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + kk, kk, 0, 4, this.mode))
      }
      nextSibling() {
        return this.sibling(1)
      }
      prevSibling() {
        return this.sibling(-1)
      }
      atLastNode(kk) {
        let ek, Ck, {
          buffer: Xk
        } = this;
        if (Xk) {
          if (kk > 0) {
            if (this.index < Xk.buffer.buffer.length) return !1
          } else
            for (let kk = 0; kk < this.index; kk++)
              if (Xk.buffer.buffer[kk + 3] < this.index) return !1;
          ({
            index: ek,
            parent: Ck
          } = Xk)
        } else({
          index: ek,
          _parent: Ck
        } = this._tree);
        for (; Ck;
          ({
            index: ek,
            _parent: Ck
          } = Ck))
          if (ek > -1)
            for (let Xk = ek + kk, Sk = kk < 0 ? -1 : Ck._tree.children.length; Xk != Sk; Xk += kk) {
              let kk = Ck._tree.children[Xk];
              if (this.mode & Kk.IncludeAnonymous || kk instanceof Pk || !kk.type.isAnonymous || ak(kk)) return !1
            }
        return !0
      }
      move(kk, ek) {
        if (ek && this.enterChild(kk, 0, 4)) return !0;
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
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        for (;
          (this.from == this.to || (ek < 1 ? this.from >= kk : this.from > kk) || (ek > -1 ? this.to <= kk : this.to < kk)) && this.parent(););
        for (; this.enterChild(1, kk, ek););
        return this
      }
      get node() {
        if (!this.buffer) return this._tree;
        let kk = this.bufferNode,
          ek = null,
          Ck = 0;
        if (kk && kk.context == this.buffer) kk: for (let Xk = this.index, Sk = this.stack.length; Sk >= 0;) {
          for (let Tk = kk; Tk; Tk = Tk._parent)
            if (Tk.index == Xk) {
              if (Xk == this.index) return Tk;
              ek = Tk, Ck = Sk + 1;
              break kk
            } Xk = this.stack[--Sk]
        }
        for (let Xk = Ck; Xk < this.stack.length; Xk++) ek = new pk(this.buffer, ek, this.stack[Xk]);
        return this.bufferNode = new pk(this.buffer, ek, this.index)
      }
      get tree() {
        return this.buffer ? null : this._tree._tree
      }
      iterate(kk, ek) {
        for (let Ck = 0;;) {
          let Xk = !1;
          if (this.type.isAnonymous || !1 !== kk(this)) {
            if (this.firstChild()) {
              Ck++;
              continue
            }
            this.type.isAnonymous || (Xk = !0)
          }
          for (;;) {
            if (Xk && ek && ek(this), Xk = this.type.isAnonymous, !Ck) return;
            if (this.nextSibling()) break;
            this.parent(), Ck--, Xk = !0
          }
        }
      }
      matchContext(kk) {
        if (!this.buffer) return Rk(this.node.parent, kk);
        let {
          buffer: ek
        } = this.buffer, {
          types: Ck
        } = ek.set;
        for (let Xk = kk.length - 1, Sk = this.stack.length - 1; Xk >= 0; Sk--) {
          if (Sk < 0) return Rk(this._tree, kk, Xk);
          let Tk = Ck[ek.buffer[this.stack[Sk]]];
          if (!Tk.isAnonymous) {
            if (kk[Xk] && kk[Xk] != Tk.name) return !1;
            Xk--
          }
        }
        return !0
      }
    }

    function ak(kk) {
      return kk.children.some((kk => kk instanceof Pk || !kk.type.isAnonymous || ak(kk)))
    }
    const qk = new WeakMap;

    function bk(kk, ek) {
      if (!kk.isAnonymous || ek instanceof Pk || ek.type != kk) return 1;
      let Ck = qk.get(ek);
      if (null == Ck) {
        Ck = 1;
        for (let Xk of ek.children) {
          if (Xk.type != kk || !(Xk instanceof Qk)) {
            Ck = 1;
            break
          }
          Ck += bk(kk, Xk)
        }
        qk.set(ek, Ck)
      }
      return Ck
    }

    function rk(kk, ek, Ck, Xk, Sk, Tk, wk, ik, Gk) {
      let Vk = 0;
      for (let Kk = Xk; Kk < Sk; Kk++) Vk += bk(kk, ek[Kk]);
      let Yk = Math.ceil(1.5 * Vk / 8),
        dk = [],
        uk = [];
      return function ek(Ck, Xk, Sk, wk, ik) {
        for (let Vk = Sk; Vk < wk;) {
          let Sk = Vk,
            Kk = Xk[Vk],
            Qk = bk(kk, Ck[Vk]);
          for (Vk++; Vk < wk; Vk++) {
            let ek = bk(kk, Ck[Vk]);
            if (Qk + ek >= Yk) break;
            Qk += ek
          }
          if (Vk == Sk + 1) {
            if (Qk > Yk) {
              let kk = Ck[Sk];
              ek(kk.children, kk.positions, 0, kk.children.length, Xk[Sk] + ik);
              continue
            }
            dk.push(Ck[Sk])
          } else {
            let ek = Xk[Vk - 1] + Ck[Vk - 1].length - Kk;
            dk.push(rk(kk, Ck, Xk, Sk, Vk, Kk, ek, null, Gk))
          }
          uk.push(Kk + ik - Tk)
        }
      }(ek, Ck, Xk, Sk, 0), (ik || Gk)(dk, uk, wk)
    }
    class Mk {
      constructor() {
        this.map = new WeakMap
      }
      setBuffer(kk, ek, Ck) {
        let Xk = this.map.get(kk);
        Xk || this.map.set(kk, Xk = new Map), Xk.set(ek, Ck)
      }
      getBuffer(kk, ek) {
        let Ck = this.map.get(kk);
        return Ck && Ck.get(ek)
      }
      set(kk, ek) {
        kk instanceof pk ? this.setBuffer(kk.context.buffer, kk.index, ek) : kk instanceof yk && this.map.set(kk.tree, ek)
      }
      get(kk) {
        return kk instanceof pk ? this.getBuffer(kk.context.buffer, kk.index) : kk instanceof yk ? this.map.get(kk.tree) : void 0
      }
      cursorSet(kk, ek) {
        kk.buffer ? this.setBuffer(kk.buffer.buffer, kk.index, ek) : this.map.set(kk.tree, ek)
      }
      cursorGet(kk) {
        return kk.buffer ? this.getBuffer(kk.buffer.buffer, kk.index) : this.map.get(kk.tree)
      }
    }
    class jk {
      constructor(kk, ek, Ck, Xk) {
        let Sk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Tk = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.from = kk, this.to = ek, this.tree = Ck, this.offset = Xk, this.open = (Sk ? 1 : 0) | (Tk ? 2 : 0)
      }
      get openStart() {
        return (1 & this.open) > 0
      }
      get openEnd() {
        return (2 & this.open) > 0
      }
      static addTree(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          Ck = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Xk = [new jk(0, kk.length, kk, 0, !1, Ck)];
        for (let Sk of ek) Sk.to > kk.length && Xk.push(Sk);
        return Xk
      }
      static applyChanges(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 128;
        if (!ek.length) return kk;
        let Xk = [],
          Sk = 1,
          Tk = kk.length ? kk[0] : null;
        for (let wk = 0, ik = 0, Gk = 0;; wk++) {
          let Vk = wk < ek.length ? ek[wk] : null,
            Yk = Vk ? Vk.fromA : 1e9;
          if (Yk - ik >= Ck)
            for (; Tk && Tk.from < Yk;) {
              let ek = Tk;
              if (ik >= ek.from || Yk <= ek.to || Gk) {
                let kk = Math.max(ek.from, ik) - Gk,
                  Ck = Math.min(ek.to, Yk) - Gk;
                ek = kk >= Ck ? null : new jk(kk, Ck, ek.tree, ek.offset + Gk, wk > 0, !!Vk)
              }
              if (ek && Xk.push(ek), Tk.to > Yk) break;
              Tk = Sk < kk.length ? kk[Sk++] : null
            }
          if (!Vk) break;
          ik = Vk.toA, Gk = Vk.toA - Vk.toB
        }
        return Xk
      }
    }
    class Lk {
      startParse(kk, ek, Ck) {
        return "string" == typeof kk && (kk = new zk(kk)), Ck = Ck ? Ck.length ? Ck.map((kk => new Tk(kk.from, kk.to))) : [new Tk(0, 0)] : [new Tk(0, kk.length)], this.createParse(kk, ek || [], Ck)
      }
      parse(kk, ek, Ck) {
        let Xk = this.startParse(kk, ek, Ck);
        for (;;) {
          let kk = Xk.advance();
          if (kk) return kk
        }
      }
    }
    class zk {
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
      read(kk, ek) {
        return this.string.slice(kk, ek)
      }
    }
    new wk({
      perNode: !0
    })
  },
  55404: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => uk,
      f: () => Gk,
      i: () => dk,
      j: () => qk
    });
    var Xk = Ck(55401);
    let Sk = 0;
    class Tk {
      constructor(kk, ek, Ck, Xk) {
        this.name = kk, this.set = ek, this.base = Ck, this.modified = Xk, this.id = Sk++
      }
      toString() {
        let {
          name: kk
        } = this;
        for (let ek of this.modified) ek.name && (kk = `${ek.name}(${kk})`);
        return kk
      }
      static define(kk, ek) {
        let Ck = "string" == typeof kk ? kk : "?";
        if (kk instanceof Tk && (ek = kk), null === ek || void 0 === ek ? void 0 : ek.base) throw new Error("Can not derive from a modified tag");
        let Xk = new Tk(Ck, [], null, []);
        if (Xk.set.push(Xk), ek)
          for (let Sk of ek.set) Xk.set.push(Sk);
        return Xk
      }
      static defineModifier(kk) {
        let ek = new ik(kk);
        return kk => kk.modified.indexOf(ek) > -1 ? kk : ik.get(kk.base || kk, kk.modified.concat(ek).sort(((kk, ek) => kk.id - ek.id)))
      }
    }
    let wk = 0;
    class ik {
      constructor(kk) {
        this.name = kk, this.instances = [], this.id = wk++
      }
      static get(kk, ek) {
        if (!ek.length) return kk;
        let Ck = ek[0].instances.find((Ck => {
          return Ck.base == kk && (Xk = ek, Sk = Ck.modified, Xk.length == Sk.length && Xk.every(((kk, ek) => kk == Sk[ek])));
          var Xk, Sk
        }));
        if (Ck) return Ck;
        let Xk = [],
          Sk = new Tk(kk.name, Xk, kk, ek);
        for (let Tk of ek) Tk.instances.push(Sk);
        let wk = function(kk) {
          let ek = [
            []
          ];
          for (let Ck = 0; Ck < kk.length; Ck++)
            for (let Xk = 0, Sk = ek.length; Xk < Sk; Xk++) ek.push(ek[Xk].concat(kk[Ck]));
          return ek.sort(((kk, ek) => ek.length - kk.length))
        }(ek);
        for (let Tk of kk.set)
          if (!Tk.modified.length)
            for (let kk of wk) Xk.push(ik.get(Tk, kk));
        return Sk
      }
    }

    function Gk(kk) {
      let ek = Object.create(null);
      for (let Ck in kk) {
        let Xk = kk[Ck];
        Array.isArray(Xk) || (Xk = [Xk]);
        for (let kk of Ck.split(" "))
          if (kk) {
            let Ck = [],
              Sk = 2,
              Tk = kk;
            for (let ek = 0;;) {
              if ("..." == Tk && ek > 0 && ek + 3 == kk.length) {
                Sk = 1;
                break
              }
              let Xk = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(Tk);
              if (!Xk) throw new RangeError("Invalid path: " + kk);
              if (Ck.push("*" == Xk[0] ? "" : '"' == Xk[0][0] ? JSON.parse(Xk[0]) : Xk[0]), ek += Xk[0].length, ek == kk.length) break;
              let wk = kk[ek++];
              if (ek == kk.length && "!" == wk) {
                Sk = 0;
                break
              }
              if ("/" != wk) throw new RangeError("Invalid path: " + kk);
              Tk = kk.slice(ek)
            }
            let wk = Ck.length - 1,
              ik = Ck[wk];
            if (!ik) throw new RangeError("Invalid path: " + kk);
            let Gk = new Yk(Xk, Sk, wk > 0 ? Ck.slice(0, wk) : null);
            ek[ik] = Gk.sort(ek[ik])
          }
      }
      return Vk.add(ek)
    }
    const Vk = new Xk.h({
      combine(kk, ek) {
        let Ck, Xk, Sk;
        for (; kk || ek;) {
          if (!kk || ek && kk.depth >= ek.depth ? (Sk = ek, ek = ek.next) : (Sk = kk, kk = kk.next), Ck && Ck.mode == Sk.mode && !Sk.context && !Ck.context) continue;
          let Tk = new Yk(Sk.tags, Sk.mode, Sk.context);
          Ck ? Ck.next = Tk : Xk = Tk, Ck = Tk
        }
        return Xk
      }
    });
    class Yk {
      constructor(kk, ek, Ck, Xk) {
        this.tags = kk, this.mode = ek, this.context = Ck, this.next = Xk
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

    function dk(kk, ek) {
      let Ck = Object.create(null);
      for (let Tk of kk)
        if (Array.isArray(Tk.tag))
          for (let kk of Tk.tag) Ck[kk.id] = Tk.class;
        else Ck[Tk.tag.id] = Tk.class;
      let {
        scope: Xk,
        all: Sk = null
      } = ek || {};
      return {
        style: kk => {
          let ek = Sk;
          for (let Xk of kk)
            for (let kk of Xk.set) {
              let Xk = Ck[kk.id];
              if (Xk) {
                ek = ek ? ek + " " + Xk : Xk;
                break
              }
            }
          return ek
        },
        scope: Xk
      }
    }

    function uk(kk, ek, Ck) {
      let Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Sk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : kk.length,
        Tk = new Kk(Xk, Array.isArray(ek) ? ek : [ek], Ck);
      Tk.highlightRange(kk.cursor(), Xk, Sk, "", Tk.highlighters), Tk.flush(Sk)
    }
    Yk.empty = new Yk([], 2, null);
    class Kk {
      constructor(kk, ek, Ck) {
        this.at = kk, this.highlighters = ek, this.span = Ck, this.class = ""
      }
      startSpan(kk, ek) {
        ek != this.class && (this.flush(kk), kk > this.at && (this.at = kk), this.class = ek)
      }
      flush(kk) {
        kk > this.at && this.class && this.span(this.at, kk, this.class)
      }
      highlightRange(kk, ek, Ck, Sk, Tk) {
        let {
          type: wk,
          from: ik,
          to: Gk
        } = kk;
        if (ik >= Ck || Gk <= ek) return;
        wk.isTop && (Tk = this.highlighters.filter((kk => !kk.scope || kk.scope(wk))));
        let dk = Sk,
          uk = function(kk) {
            let ek = kk.type.prop(Vk);
            for (; ek && ek.context && !kk.matchContext(ek.context);) ek = ek.next;
            return ek || null
          }(kk) || Yk.empty,
          Kk = function(kk, ek) {
            let Ck = null;
            for (let Xk of kk) {
              let kk = Xk.style(ek);
              kk && (Ck = Ck ? Ck + " " + kk : kk)
            }
            return Ck
          }(Tk, uk.tags);
        if (Kk && (dk && (dk += " "), dk += Kk, 1 == uk.mode && (Sk += (Sk ? " " : "") + Kk)), this.startSpan(Math.max(ek, ik), dk), uk.opaque) return;
        let Qk = kk.tree && kk.tree.prop(Xk.h.mounted);
        if (Qk && Qk.overlay) {
          let Xk = kk.node.enter(Qk.overlay[0].from + ik, 1),
            wk = this.highlighters.filter((kk => !kk.scope || kk.scope(Qk.tree.type))),
            Vk = kk.firstChild();
          for (let Yk = 0, uk = ik;; Yk++) {
            let Kk = Yk < Qk.overlay.length ? Qk.overlay[Yk] : null,
              Jk = Kk ? Kk.from + ik : Gk,
              Pk = Math.max(ek, uk),
              xk = Math.min(Ck, Jk);
            if (Pk < xk && Vk)
              for (; kk.from < xk && (this.highlightRange(kk, Pk, xk, Sk, Tk), this.startSpan(Math.min(xk, kk.to), dk), !(kk.to >= Jk) && kk.nextSibling()););
            if (!Kk || Jk > Ck) break;
            uk = Kk.to + ik, uk > ek && (this.highlightRange(Xk.cursor(), Math.max(ek, Kk.from + ik), Math.min(Ck, uk), "", wk), this.startSpan(Math.min(Ck, uk), dk))
          }
          Vk && kk.parent()
        } else if (kk.firstChild()) {
          Qk && (Sk = "");
          do {
            if (!(kk.to <= ek)) {
              if (kk.from >= Ck) break;
              this.highlightRange(kk, ek, Ck, Sk, Tk), this.startSpan(Math.min(Ck, kk.to), dk)
            }
          } while (kk.nextSibling());
          kk.parent()
        }
      }
    }
    const Qk = Tk.define,
      Jk = Qk(),
      Pk = Qk(),
      xk = Qk(Pk),
      ck = Qk(Pk),
      Ak = Qk(),
      yk = Qk(Ak),
      Uk = Qk(Ak),
      Rk = Qk(),
      lk = Qk(Rk),
      pk = Qk(),
      nk = Qk(),
      fk = Qk(),
      Zk = Qk(fk),
      ak = Qk(),
      qk = {
        comment: Jk,
        lineComment: Qk(Jk),
        blockComment: Qk(Jk),
        docComment: Qk(Jk),
        name: Pk,
        variableName: Qk(Pk),
        typeName: xk,
        tagName: Qk(xk),
        propertyName: ck,
        attributeName: Qk(ck),
        className: Qk(Pk),
        labelName: Qk(Pk),
        namespace: Qk(Pk),
        macroName: Qk(Pk),
        literal: Ak,
        string: yk,
        docString: Qk(yk),
        character: Qk(yk),
        attributeValue: Qk(yk),
        number: Uk,
        integer: Qk(Uk),
        float: Qk(Uk),
        bool: Qk(Ak),
        regexp: Qk(Ak),
        escape: Qk(Ak),
        color: Qk(Ak),
        url: Qk(Ak),
        keyword: pk,
        self: Qk(pk),
        null: Qk(pk),
        atom: Qk(pk),
        unit: Qk(pk),
        modifier: Qk(pk),
        operatorKeyword: Qk(pk),
        controlKeyword: Qk(pk),
        definitionKeyword: Qk(pk),
        moduleKeyword: Qk(pk),
        operator: nk,
        derefOperator: Qk(nk),
        arithmeticOperator: Qk(nk),
        logicOperator: Qk(nk),
        bitwiseOperator: Qk(nk),
        compareOperator: Qk(nk),
        updateOperator: Qk(nk),
        definitionOperator: Qk(nk),
        typeOperator: Qk(nk),
        controlOperator: Qk(nk),
        punctuation: fk,
        separator: Qk(fk),
        bracket: Zk,
        angleBracket: Qk(Zk),
        squareBracket: Qk(Zk),
        paren: Qk(Zk),
        brace: Qk(Zk),
        content: Rk,
        heading: lk,
        heading1: Qk(lk),
        heading2: Qk(lk),
        heading3: Qk(lk),
        heading4: Qk(lk),
        heading5: Qk(lk),
        heading6: Qk(lk),
        contentSeparator: Qk(Rk),
        list: Qk(Rk),
        quote: Qk(Rk),
        emphasis: Qk(Rk),
        strong: Qk(Rk),
        link: Qk(Rk),
        monospace: Qk(Rk),
        strikethrough: Qk(Rk),
        inserted: Qk(),
        deleted: Qk(),
        changed: Qk(),
        invalid: Qk(),
        meta: ak,
        documentMeta: Qk(ak),
        annotation: Qk(ak),
        processingInstruction: Qk(ak),
        definition: Tk.defineModifier("definition"),
        constant: Tk.defineModifier("constant"),
        function: Tk.defineModifier("function"),
        standard: Tk.defineModifier("standard"),
        local: Tk.defineModifier("local"),
        special: Tk.defineModifier("special")
      };
    for (let bk in qk) {
      let kk = qk[bk];
      kk instanceof Tk && (kk.name = bk)
    }
    dk([{
      tag: qk.link,
      class: "tok-link"
    }, {
      tag: qk.heading,
      class: "tok-heading"
    }, {
      tag: qk.emphasis,
      class: "tok-emphasis"
    }, {
      tag: qk.strong,
      class: "tok-strong"
    }, {
      tag: qk.keyword,
      class: "tok-keyword"
    }, {
      tag: qk.atom,
      class: "tok-atom"
    }, {
      tag: qk.bool,
      class: "tok-bool"
    }, {
      tag: qk.url,
      class: "tok-url"
    }, {
      tag: qk.labelName,
      class: "tok-labelName"
    }, {
      tag: qk.inserted,
      class: "tok-inserted"
    }, {
      tag: qk.deleted,
      class: "tok-deleted"
    }, {
      tag: qk.literal,
      class: "tok-literal"
    }, {
      tag: qk.string,
      class: "tok-string"
    }, {
      tag: qk.number,
      class: "tok-number"
    }, {
      tag: [qk.regexp, qk.escape, qk.special(qk.string)],
      class: "tok-string2"
    }, {
      tag: qk.variableName,
      class: "tok-variableName"
    }, {
      tag: qk.local(qk.variableName),
      class: "tok-variableName tok-local"
    }, {
      tag: qk.definition(qk.variableName),
      class: "tok-variableName tok-definition"
    }, {
      tag: qk.special(qk.variableName),
      class: "tok-variableName2"
    }, {
      tag: qk.definition(qk.propertyName),
      class: "tok-propertyName tok-definition"
    }, {
      tag: qk.typeName,
      class: "tok-typeName"
    }, {
      tag: qk.namespace,
      class: "tok-namespace"
    }, {
      tag: qk.className,
      class: "tok-className"
    }, {
      tag: qk.macroName,
      class: "tok-macroName"
    }, {
      tag: qk.propertyName,
      class: "tok-propertyName"
    }, {
      tag: qk.operator,
      class: "tok-operator"
    }, {
      tag: qk.comment,
      class: "tok-comment"
    }, {
      tag: qk.meta,
      class: "tok-meta"
    }, {
      tag: qk.invalid,
      class: "tok-invalid"
    }, {
      tag: qk.punctuation,
      class: "tok-punctuation"
    }])
  },
  55411: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => ik.j,
      e: () => wk.v,
      f: () => wk.C,
      g: () => wk.D,
      j: () => ik.m,
      n: () => lC,
      o: () => ik.O,
      r: () => ik.jb
    });
    var Xk = Ck(1902),
      Sk = Ck(1898),
      Tk = Ck(62),
      wk = Ck(55367),
      ik = Ck(55372),
      Gk = Ck(55392),
      Vk = Ck(55401);

    function Yk(kk, ek) {
      return Ck => {
        let {
          state: Xk,
          dispatch: Sk
        } = Ck;
        if (Xk.readOnly) return !1;
        let Tk = kk(ek, Xk);
        return !!Tk && (Sk(Xk.update(Tk)), !0)
      }
    }
    const dk = Yk(xk, 0),
      uk = Yk(Pk, 0),
      Kk = Yk(((kk, ek) => Pk(kk, ek, function(kk) {
        let ek = [];
        for (let Ck of kk.selection.Ld) {
          let Xk = kk.doc.lineAt(Ck.from),
            Sk = Ck.to <= Xk.to ? Xk : kk.doc.lineAt(Ck.to);
          Sk.from > Xk.from && Sk.from == Ck.to && (Sk = Ck.to == Xk.to + 1 ? Xk : kk.doc.lineAt(Ck.to - 1));
          let Tk = ek.length - 1;
          Tk >= 0 && ek[Tk].to > Xk.from ? ek[Tk].to = Sk.to : ek.push({
            from: Xk.from + /^\s*/.exec(Xk.text)[0].length,
            to: Sk.to
          })
        }
        return ek
      }(ek))), 0);

    function Qk(kk, ek) {
      let Ck = kk.languageDataAt("commentTokens", ek, 1);
      return Ck.length ? Ck[0] : {}
    }
    const Jk = 50;

    function Pk(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ek.selection.Ld,
        Xk = Ck.map((kk => Qk(ek, kk.from).block));
      if (!Xk.every((kk => kk))) return null;
      let Sk = Ck.map(((kk, Ck) => function(kk, ek, Ck, Xk) {
        let Sk, Tk, {
            open: wk,
            close: ik
          } = ek,
          Gk = kk.sliceDoc(Ck - Jk, Ck),
          Vk = kk.sliceDoc(Xk, Xk + Jk),
          Yk = /\s*$/.exec(Gk)[0].length,
          dk = /^\s*/.exec(Vk)[0].length,
          uk = Gk.length - Yk;
        if (Gk.slice(uk - wk.length, uk) == wk && Vk.slice(dk, dk + ik.length) == ik) return {
          open: {
            pos: Ck - Yk,
            margin: Yk && 1
          },
          close: {
            pos: Xk + dk,
            margin: dk && 1
          }
        };
        Xk - Ck <= 2 * Jk ? Sk = Tk = kk.sliceDoc(Ck, Xk) : (Sk = kk.sliceDoc(Ck, Ck + Jk), Tk = kk.sliceDoc(Xk - Jk, Xk));
        let Kk = /^\s*/.exec(Sk)[0].length,
          Qk = /\s*$/.exec(Tk)[0].length,
          Pk = Tk.length - Qk - ik.length;
        return Sk.slice(Kk, Kk + wk.length) == wk && Tk.slice(Pk, Pk + ik.length) == ik ? {
          open: {
            pos: Ck + Kk + wk.length,
            margin: /\s/.test(Sk.charAt(Kk + wk.length)) ? 1 : 0
          },
          close: {
            pos: Xk - Qk - ik.length,
            margin: /\s/.test(Tk.charAt(Pk - 1)) ? 1 : 0
          }
        } : null
      }(ek, Xk[Ck], kk.from, kk.to)));
      if (2 != kk && !Sk.every((kk => kk))) return {
        changes: ek.changes(Ck.map(((kk, ek) => Sk[ek] ? [] : [{
          from: kk.from,
          insert: Xk[ek].open + " "
        }, {
          from: kk.to,
          insert: " " + Xk[ek].close
        }])))
      };
      if (1 != kk && Sk.some((kk => kk))) {
        let kk = [];
        for (let ek, Ck = 0; Ck < Sk.length; Ck++)
          if (ek = Sk[Ck]) {
            let Sk = Xk[Ck],
              {
                open: Tk,
                close: wk
              } = ek;
            kk.push({
              from: Tk.pos - Sk.open.length,
              to: Tk.pos + Tk.margin
            }, {
              from: wk.pos - wk.margin,
              to: wk.pos + Sk.close.length
            })
          } return {
          changes: kk
        }
      }
      return null
    }

    function xk(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ek.selection.Ld,
        Xk = [],
        Sk = -1;
      kk: for (let {
          from: Tk,
          to: wk
        }
        of Ck) {
        let kk, Ck = Xk.length,
          ik = 1e9;
        for (let Gk = Tk; Gk <= wk;) {
          let Ck = ek.doc.lineAt(Gk);
          if (void 0 == kk && (kk = Qk(ek, Ck.from).line, !kk)) continue kk;
          if (Ck.from > Sk && (Tk == wk || wk > Ck.from)) {
            Sk = Ck.from;
            let ek = /^\s*/.exec(Ck.text)[0].length,
              Tk = ek == Ck.length,
              wk = Ck.text.slice(ek, ek + kk.length) == kk ? ek : -1;
            ek < Ck.text.length && ek < ik && (ik = ek), Xk.push({
              line: Ck,
              comment: wk,
              token: kk,
              indent: ek,
              empty: Tk,
              single: !1
            })
          }
          Gk = Ck.to + 1
        }
        if (ik < 1e9)
          for (let ek = Ck; ek < Xk.length; ek++) Xk[ek].indent < Xk[ek].line.text.length && (Xk[ek].indent = ik);
        Xk.length == Ck + 1 && (Xk[Ck].single = !0)
      }
      if (2 != kk && Xk.some((kk => kk.comment < 0 && (!kk.empty || kk.single)))) {
        let kk = [];
        for (let {
            line: ek,
            token: Sk,
            indent: Tk,
            empty: wk,
            single: ik
          }
          of Xk) !ik && wk || kk.push({
          from: ek.from + Tk,
          insert: Sk + " "
        });
        let Ck = ek.changes(kk);
        return {
          changes: Ck,
          selection: ek.selection.map(Ck, 1)
        }
      }
      if (1 != kk && Xk.some((kk => kk.comment >= 0))) {
        let kk = [];
        for (let {
            line: ek,
            comment: Ck,
            token: Sk
          }
          of Xk)
          if (Ck >= 0) {
            let Xk = ek.from + Ck,
              Tk = Xk + Sk.length;
            " " == ek.text[Tk - ek.from] && Tk++, kk.push({
              from: Xk,
              to: Tk
            })
          } return {
          changes: kk
        }
      }
      return null
    }
    const ck = wk.b.define(),
      Ak = wk.b.define(),
      yk = wk.o.define(),
      Uk = wk.o.define({
        combine: kk => (0, wk.R)(kk, {
          minDepth: 100,
          newGroupDelay: 500,
          joinToEvent: (kk, ek) => ek
        }, {
          minDepth: Math.max,
          newGroupDelay: Math.min,
          joinToEvent: (kk, ek) => (Ck, Xk) => kk(Ck, Xk) || ek(Ck, Xk)
        })
      }),
      Rk = wk.D.define({
        create: () => Ek.empty,
        update(kk, ek) {
          let Ck = ek.state.facet(Uk),
            Xk = ek.annotation(ck);
          if (Xk) {
            let Sk = ak.fromTransaction(ek, Xk.selection),
              Tk = Xk.side,
              wk = 0 == Tk ? kk.undone : kk.done;
            return wk = Sk ? qk(wk, wk.length, Ck.minDepth, Sk) : jk(wk, ek.startState.selection), new Ek(0 == Tk ? Xk.rest : wk, 0 == Tk ? wk : Xk.rest)
          }
          let Sk = ek.annotation(Ak);
          if ("full" != Sk && "before" != Sk || (kk = kk.isolate()), !1 === ek.annotation(wk.J.addToHistory)) return ek.changes.empty ? kk : kk.addMapping(ek.changes.desc);
          let Tk = ak.fromTransaction(ek),
            ik = ek.annotation(wk.J.time),
            Gk = ek.annotation(wk.J.userEvent);
          return Tk ? kk = kk.addChanges(Tk, ik, Gk, Ck, ek) : ek.selection && (kk = kk.addSelection(ek.startState.selection, ik, Gk, Ck.newGroupDelay)), "full" != Sk && "after" != Sk || (kk = kk.isolate()), kk
        },
        toJSON: kk => ({
          done: kk.done.map((kk => kk.toJSON())),
          undone: kk.undone.map((kk => kk.toJSON()))
        }),
        fromJSON: kk => new Ek(kk.done.map(ak.fromJSON), kk.undone.map(ak.fromJSON))
      });

    function lk(kk, ek) {
      return function(Ck) {
        let {
          state: Xk,
          dispatch: Sk
        } = Ck;
        if (!ek && Xk.readOnly) return !1;
        let Tk = Xk.field(Rk, !1);
        if (!Tk) return !1;
        let wk = Tk.pop(kk, Xk, ek);
        return !!wk && (Sk(wk), !0)
      }
    }
    const pk = lk(0, !1),
      nk = lk(1, !1),
      fk = lk(0, !0),
      Zk = lk(1, !0);
    class ak {
      constructor(kk, ek, Ck, Xk, Sk) {
        this.changes = kk, this.effects = ek, this.mapped = Ck, this.startSelection = Xk, this.selectionsAfter = Sk
      }
      setSelAfter(kk) {
        return new ak(this.changes, this.effects, this.mapped, this.startSelection, kk)
      }
      toJSON() {
        var kk, ek, Ck;
        return {
          changes: null === (kk = this.changes) || void 0 === kk ? void 0 : kk.toJSON(),
          mapped: null === (ek = this.mapped) || void 0 === ek ? void 0 : ek.toJSON(),
          startSelection: null === (Ck = this.startSelection) || void 0 === Ck ? void 0 : Ck.toJSON(),
          selectionsAfter: this.selectionsAfter.map((kk => kk.toJSON()))
        }
      }
      static fromJSON(kk) {
        return new ak(kk.changes && wk.ChangeSet.fromJSON(kk.changes), [], kk.mapped && wk.e.fromJSON(kk.mapped), kk.startSelection && wk.j.fromJSON(kk.startSelection), kk.selectionsAfter.map(wk.j.fromJSON))
      }
      static fromTransaction(kk, ek) {
        let Ck = rk;
        for (let Xk of kk.startState.facet(yk)) {
          let ek = Xk(kk);
          ek.length && (Ck = Ck.concat(ek))
        }
        return !Ck.length && kk.changes.empty ? null : new ak(kk.changes.invert(kk.startState.doc), Ck, void 0, ek || kk.startState.selection, rk)
      }
      static selection(kk) {
        return new ak(void 0, rk, void 0, void 0, kk)
      }
    }

    function qk(kk, ek, Ck, Xk) {
      let Sk = ek + 1 > Ck + 20 ? ek - Ck - 1 : 0,
        Tk = kk.slice(Sk, ek);
      return Tk.push(Xk), Tk
    }

    function bk(kk, ek) {
      return kk.length ? ek.length ? kk.concat(ek) : kk : ek
    }
    const rk = [],
      Mk = 200;

    function jk(kk, ek) {
      if (kk.length) {
        let Ck = kk[kk.length - 1],
          Xk = Ck.selectionsAfter.slice(Math.max(0, Ck.selectionsAfter.length - Mk));
        return Xk.length && Xk[Xk.length - 1].eq(ek) ? kk : (Xk.push(ek), qk(kk, kk.length - 1, 1e9, Ck.setSelAfter(Xk)))
      }
      return [ak.selection([ek])]
    }

    function Lk(kk) {
      let ek = kk[kk.length - 1],
        Ck = kk.slice();
      return Ck[kk.length - 1] = ek.setSelAfter(ek.selectionsAfter.slice(0, ek.selectionsAfter.length - 1)), Ck
    }

    function zk(kk, ek) {
      if (!kk.length) return kk;
      let Ck = kk.length,
        Xk = rk;
      for (; Ck;) {
        let Sk = hk(kk[Ck - 1], ek, Xk);
        if (Sk.changes && !Sk.changes.empty || Sk.effects.length) {
          let ek = kk.slice(0, Ck);
          return ek[Ck - 1] = Sk, ek
        }
        ek = Sk.mapped, Ck--, Xk = Sk.selectionsAfter
      }
      return Xk.length ? [ak.selection(Xk)] : rk
    }

    function hk(kk, ek, Ck) {
      let Xk = bk(kk.selectionsAfter.length ? kk.selectionsAfter.map((kk => kk.map(ek))) : rk, Ck);
      if (!kk.changes) return ak.selection(Xk);
      let Sk = kk.changes.map(ek),
        Tk = ek.mapDesc(kk.changes, !0),
        ik = kk.mapped ? kk.mapped.composeDesc(Tk) : Tk;
      return new ak(Sk, wk.C.mapEffects(kk.effects, ek), ik, kk.startSelection.map(Tk), Xk)
    }
    const Dk = /^(input\.type|delete)($|\.)/;
    class Ek {
      constructor(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
        this.done = kk, this.undone = ek, this.prevTime = Ck, this.prevUserEvent = Xk
      }
      isolate() {
        return this.prevTime ? new Ek(this.done, this.undone) : this
      }
      addChanges(kk, ek, Ck, Xk, Sk) {
        let Tk = this.done,
          ik = Tk[Tk.length - 1];
        return Tk = ik && ik.changes && !ik.changes.empty && kk.changes && (!Ck || Dk.test(Ck)) && (!ik.selectionsAfter.length && ek - this.prevTime < Xk.newGroupDelay && Xk.joinToEvent(Sk, function(kk, ek) {
          let Ck = [],
            Xk = !1;
          return kk.iterChangedRanges(((kk, ek) => Ck.push(kk, ek))), ek.iterChangedRanges(((kk, ek, Sk, Tk) => {
            for (let wk = 0; wk < Ck.length;) {
              let kk = Ck[wk++],
                ek = Ck[wk++];
              Tk >= kk && Sk <= ek && (Xk = !0)
            }
          })), Xk
        }(ik.changes, kk.changes)) || "input.type.compose" == Ck) ? qk(Tk, Tk.length - 1, Xk.minDepth, new ak(kk.changes.compose(ik.changes), bk(wk.C.mapEffects(kk.effects, ik.changes), ik.effects), ik.mapped, ik.startSelection, rk)) : qk(Tk, Tk.length, Xk.minDepth, kk), new Ek(Tk, rk, ek, Ck)
      }
      addSelection(kk, ek, Ck, Xk) {
        let Sk = this.done.length ? this.done[this.done.length - 1].selectionsAfter : rk;
        return Sk.length > 0 && ek - this.prevTime < Xk && Ck == this.prevUserEvent && Ck && /^select($|\.)/.test(Ck) && (Tk = Sk[Sk.length - 1], wk = kk, Tk.Ld.length == wk.Ld.length && 0 === Tk.Ld.filter(((kk, ek) => kk.empty != wk.Ld[ek].empty)).length) ? this : new Ek(jk(this.done, kk), this.undone, ek, Ck);
        var Tk, wk
      }
      addMapping(kk) {
        return new Ek(zk(this.done, kk), zk(this.undone, kk), this.prevTime, this.prevUserEvent)
      }
      pop(kk, ek, Ck) {
        let Xk = 0 == kk ? this.done : this.undone;
        if (0 == Xk.length) return null;
        let Sk = Xk[Xk.length - 1],
          Tk = Sk.selectionsAfter[0] || (Sk.startSelection ? Sk.startSelection.map(Sk.changes.invertedDesc, 1) : ek.selection);
        if (Ck && Sk.selectionsAfter.length) return ek.update({
          selection: Sk.selectionsAfter[Sk.selectionsAfter.length - 1],
          annotations: ck.of({
            side: kk,
            rest: Lk(Xk),
            selection: Tk
          }),
          userEvent: 0 == kk ? "select.undo" : "select.redo",
          scrollIntoView: !0
        });
        if (Sk.changes) {
          let Ck = 1 == Xk.length ? rk : Xk.slice(0, Xk.length - 1);
          return Sk.mapped && (Ck = zk(Ck, Sk.mapped)), ek.update({
            changes: Sk.changes,
            selection: Sk.startSelection,
            effects: Sk.effects,
            annotations: ck.of({
              side: kk,
              rest: Ck,
              selection: Tk
            }),
            filter: !1,
            userEvent: 0 == kk ? "undo" : "redo",
            scrollIntoView: !0
          })
        }
        return null
      }
    }
    Ek.empty = new Ek(rk, rk);
    const sk = [{
      key: "Mod-z",
      run: pk,
      preventDefault: !0
    }, {
      key: "Mod-y",
      mac: "Mod-Shift-z",
      run: nk,
      preventDefault: !0
    }, {
      linux: "Ctrl-Shift-z",
      run: nk,
      preventDefault: !0
    }, {
      key: "Mod-u",
      run: fk,
      preventDefault: !0
    }, {
      key: "Alt-u",
      mac: "Mod-Shift-u",
      run: Zk,
      preventDefault: !0
    }];

    function Ik(kk, ek) {
      return wk.j.create(kk.Ld.map(ek), kk.mainIndex)
    }

    function tk(kk, ek) {
      return kk.update({
        selection: ek,
        scrollIntoView: !0,
        userEvent: "select"
      })
    }

    function Wk(kk, ek) {
      let {
        state: Ck,
        dispatch: Xk
      } = kk, Sk = Ik(Ck.selection, ek);
      return !Sk.eq(Ck.selection, !0) && (Xk(tk(Ck, Sk)), !0)
    }

    function Hk(kk, ek) {
      return wk.j.cursor(ek ? kk.to : kk.from)
    }

    function vk(kk, ek) {
      return Wk(kk, (Ck => Ck.empty ? kk.moveByChar(Ck, ek) : Hk(Ck, ek)))
    }

    function mk(kk) {
      return kk.textDirectionAt(kk.state.selection.main.head) == ik.f.LTR
    }
    const Ok = kk => vk(kk, !mk(kk)),
      gk = kk => vk(kk, mk(kk));

    function Nk(kk, ek) {
      return Wk(kk, (Ck => Ck.empty ? kk.moveByGroup(Ck, ek) : Hk(Ck, ek)))
    }
    "undefined" != typeof Intl && Intl.Segmenter;

    function Bk(kk, ek, Ck) {
      if (ek.type.prop(Ck)) return !0;
      let Xk = ek.to - ek.from;
      return Xk && (Xk > 2 || /[^\s,.;:]/.test(kk.sliceDoc(ek.from, ek.to))) || ek.firstChild
    }

    function Fk(kk, ek, Ck) {
      let Xk, Sk, Tk = (0, Gk.bb)(kk).resolveInner(ek.head),
        ik = Ck ? Vk.h.closedBy : Vk.h.openedBy;
      for (let wk = ek.head;;) {
        let ek = Ck ? Tk.childAfter(wk) : Tk.childBefore(wk);
        if (!ek) break;
        Bk(kk, ek, ik) ? Tk = ek : wk = Ck ? ek.to : ek.from
      }
      return Sk = Tk.type.prop(ik) && (Xk = Ck ? (0, Gk.V)(kk, Tk.from, 1) : (0, Gk.V)(kk, Tk.to, -1)) && Xk.matched ? Ck ? Xk.end.to : Xk.end.from : Ck ? Tk.to : Tk.from, wk.j.cursor(Sk, Ck ? -1 : 1)
    }

    function ke(kk, ek) {
      return Wk(kk, (Ck => {
        if (!Ck.empty) return Hk(Ck, ek);
        let Xk = kk.moveVertically(Ck, ek);
        return Xk.head != Ck.head ? Xk : kk.moveToLineBoundary(Ck, ek)
      }))
    }
    const ee = kk => ke(kk, !1),
      Ce = kk => ke(kk, !0);

    function Xe(kk) {
      let ek, Ck = kk.scrollDOM.clientHeight < kk.scrollDOM.scrollHeight - 2,
        Xk = 0,
        Sk = 0;
      if (Ck) {
        for (let ek of kk.state.facet(ik.j.scrollMargins)) {
          let Ck = ek(kk);
          (null === Ck || void 0 === Ck ? void 0 : Ck.top) && (Xk = Math.max(null === Ck || void 0 === Ck ? void 0 : Ck.top, Xk)), (null === Ck || void 0 === Ck ? void 0 : Ck.bottom) && (Sk = Math.max(null === Ck || void 0 === Ck ? void 0 : Ck.bottom, Sk))
        }
        ek = kk.scrollDOM.clientHeight - Xk - Sk
      } else ek = (kk.dom.ownerDocument.defaultView || window).innerHeight;
      return {
        marginTop: Xk,
        marginBottom: Sk,
        selfScroll: Ck,
        height: Math.max(kk.defaultLineHeight, ek - 5)
      }
    }

    function Se(kk, ek) {
      let Ck, Xk = Xe(kk),
        {
          state: Sk
        } = kk,
        Tk = Ik(Sk.selection, (Ck => Ck.empty ? kk.moveVertically(Ck, ek, Xk.height) : Hk(Ck, ek)));
      if (Tk.eq(Sk.selection)) return !1;
      if (Xk.selfScroll) {
        let ek = kk.coordsAtPos(Sk.selection.main.head),
          wk = kk.scrollDOM.getBoundingClientRect(),
          Gk = wk.top + Xk.marginTop,
          Vk = wk.bottom - Xk.marginBottom;
        ek && ek.top > Gk && ek.bottom < Vk && (Ck = ik.j.scrollIntoView(Tk.main.head, {
          y: "start",
          yMargin: ek.top - Gk
        }))
      }
      return kk.dispatch(tk(Sk, Tk), {
        effects: Ck
      }), !0
    }
    const oe = kk => Se(kk, !1),
      Te = kk => Se(kk, !0);

    function we(kk, ek, Ck) {
      let Xk = kk.lineBlockAt(ek.head),
        Sk = kk.moveToLineBoundary(ek, Ck);
      if (Sk.head == ek.head && Sk.head != (Ck ? Xk.to : Xk.from) && (Sk = kk.moveToLineBoundary(ek, Ck, !1)), !Ck && Sk.head == Xk.from && Xk.length) {
        let Ck = /^\s*/.exec(kk.state.sliceDoc(Xk.from, Math.min(Xk.from + 100, Xk.to)))[0].length;
        Ck && ek.head != Xk.from + Ck && (Sk = wk.j.cursor(Xk.from + Ck))
      }
      return Sk
    }

    function ie(kk, ek, Ck) {
      let Xk = !1,
        Sk = Ik(kk.selection, (ek => {
          let Sk = (0, Gk.V)(kk, ek.head, -1) || (0, Gk.V)(kk, ek.head, 1) || ek.head > 0 && (0, Gk.V)(kk, ek.head - 1, 1) || ek.head < kk.doc.length && (0, Gk.V)(kk, ek.head + 1, -1);
          if (!Sk || !Sk.end) return ek;
          Xk = !0;
          let Tk = Sk.start.from == ek.head ? Sk.end.to : Sk.end.from;
          return Ck ? wk.j.range(ek.anchor, Tk) : wk.j.cursor(Tk)
        }));
      return !!Xk && (ek(tk(kk, Sk)), !0)
    }

    function Ge(kk, ek) {
      let Ck = Ik(kk.state.selection, (kk => {
        let Ck = ek(kk);
        return wk.j.range(kk.anchor, Ck.head, Ck.goalColumn, Ck.bidiLevel || void 0, Ck.assoc)
      }));
      return !Ck.eq(kk.state.selection) && (kk.dispatch(tk(kk.state, Ck)), !0)
    }

    function Ve(kk, ek) {
      return Ge(kk, (Ck => kk.moveByChar(Ck, ek)))
    }
    const Ye = kk => Ve(kk, !mk(kk)),
      de = kk => Ve(kk, mk(kk));

    function ue(kk, ek) {
      return Ge(kk, (Ck => kk.moveByGroup(Ck, ek)))
    }

    function Ke(kk, ek) {
      return Ge(kk, (Ck => kk.moveVertically(Ck, ek)))
    }
    const Qe = kk => Ke(kk, !1),
      Je = kk => Ke(kk, !0);

    function Pe(kk, ek) {
      return Ge(kk, (Ck => kk.moveVertically(Ck, ek, Xe(kk).height)))
    }
    const xe = kk => Pe(kk, !1),
      ce = kk => Pe(kk, !0),
      Ae = kk => {
        let {
          state: ek,
          dispatch: Ck
        } = kk;
        return Ck(tk(ek, {
          anchor: 0
        })), !0
      },
      ye = kk => {
        let {
          state: ek,
          dispatch: Ck
        } = kk;
        return Ck(tk(ek, {
          anchor: ek.doc.length
        })), !0
      },
      Ue = kk => {
        let {
          state: ek,
          dispatch: Ck
        } = kk;
        return Ck(tk(ek, {
          anchor: ek.selection.main.anchor,
          head: 0
        })), !0
      },
      Re = kk => {
        let {
          state: ek,
          dispatch: Ck
        } = kk;
        return Ck(tk(ek, {
          anchor: ek.selection.main.anchor,
          head: ek.doc.length
        })), !0
      };

    function le(kk, ek) {
      let {
        state: Ck
      } = kk, Xk = Ck.selection, Sk = Ck.selection.Ld.slice();
      for (let Tk of Ck.selection.Ld) {
        let Xk = Ck.doc.lineAt(Tk.head);
        if (ek ? Xk.to < kk.state.doc.length : Xk.from > 0)
          for (let Ck = Tk;;) {
            let Tk = kk.moveVertically(Ck, ek);
            if (Tk.head < Xk.from || Tk.head > Xk.to) {
              Sk.some((kk => kk.head == Tk.head)) || Sk.push(Tk);
              break
            }
            if (Tk.head == Ck.head) break;
            Ck = Tk
          }
      }
      return Sk.length != Xk.Ld.length && (kk.dispatch(tk(Ck, wk.j.create(Sk, Sk.length - 1))), !0)
    }

    function pe(kk, ek) {
      if (kk.state.readOnly) return !1;
      let Ck = "delete.selection",
        {
          state: Xk
        } = kk,
        Sk = Xk.changeByRange((Xk => {
          let {
            from: Sk,
            to: Tk
          } = Xk;
          if (Sk == Tk) {
            let wk = ek(Xk);
            wk < Sk ? (Ck = "delete.backward", wk = ne(kk, wk, !1)) : wk > Sk && (Ck = "delete.forward", wk = ne(kk, wk, !0)), Sk = Math.min(Sk, wk), Tk = Math.max(Tk, wk)
          } else Sk = ne(kk, Sk, !1), Tk = ne(kk, Tk, !0);
          return Sk == Tk ? {
            range: Xk
          } : {
            changes: {
              from: Sk,
              to: Tk
            },
            range: wk.j.cursor(Sk, Sk < Xk.head ? -1 : 1)
          }
        }));
      return !Sk.changes.empty && (kk.dispatch(Xk.update(Sk, {
        scrollIntoView: !0,
        userEvent: Ck,
        effects: "delete.selection" == Ck ? ik.j.announce.of(Xk.phrase("Selection deleted")) : void 0
      })), !0)
    }

    function ne(kk, ek, Ck) {
      if (kk instanceof ik.j)
        for (let Xk of kk.state.facet(ik.j.atomicRanges).map((ek => ek(kk)))) Xk.between(ek, ek, ((kk, Xk) => {
          kk < ek && Xk > ek && (ek = Ck ? Xk : kk)
        }));
      return ek
    }
    const fe = (kk, ek, Ck) => pe(kk, (Xk => {
        let Sk, Tk, ik = Xk.from,
          {
            state: Vk
          } = kk,
          Yk = Vk.doc.lineAt(ik);
        if (Ck && !ek && ik > Yk.from && ik < Yk.from + 200 && !/[^ \t]/.test(Sk = Yk.text.slice(0, ik - Yk.from))) {
          if ("\t" == Sk[Sk.length - 1]) return ik - 1;
          let kk = (0, wk.S)(Sk, Vk.tabSize) % (0, Gk.J)(Vk) || (0, Gk.J)(Vk);
          for (let ek = 0; ek < kk && " " == Sk[Sk.length - 1 - ek]; ek++) ik--;
          Tk = ik
        } else Tk = (0, wk.W)(Yk.text, ik - Yk.from, ek, ek) + Yk.from, Tk == ik && Yk.number != (ek ? Vk.doc.lines : 1) ? Tk += ek ? 1 : -1 : !ek && /[\ufe00-\ufe0f]/.test(Yk.text.slice(Tk - Yk.from, ik - Yk.from)) && (Tk = (0, wk.W)(Yk.text, Tk - Yk.from, !1, !1) + Yk.from);
        return Tk
      })),
      Ze = kk => fe(kk, !1, !0),
      ae = kk => fe(kk, !0, !1),
      qe = (kk, ek) => pe(kk, (Ck => {
        let Xk = Ck.head,
          {
            state: Sk
          } = kk,
          Tk = Sk.doc.lineAt(Xk),
          ik = Sk.charCategorizer(Xk);
        for (let kk = null;;) {
          if (Xk == (ek ? Tk.to : Tk.from)) {
            Xk == Ck.head && Tk.number != (ek ? Sk.doc.lines : 1) && (Xk += ek ? 1 : -1);
            break
          }
          let Gk = (0, wk.W)(Tk.text, Xk - Tk.from, ek) + Tk.from,
            Vk = Tk.text.slice(Math.min(Xk, Gk) - Tk.from, Math.max(Xk, Gk) - Tk.from),
            Yk = ik(Vk);
          if (null != kk && Yk != kk) break;
          " " == Vk && Xk == Ck.head || (kk = Yk), Xk = Gk
        }
        return Xk
      })),
      be = kk => qe(kk, !1);

    function re(kk) {
      let ek = [],
        Ck = -1;
      for (let Xk of kk.selection.Ld) {
        let Sk = kk.doc.lineAt(Xk.from),
          Tk = kk.doc.lineAt(Xk.to);
        if (Xk.empty || Xk.to != Tk.from || (Tk = kk.doc.lineAt(Xk.to - 1)), Ck >= Sk.number) {
          let kk = ek[ek.length - 1];
          kk.to = Tk.to, kk.Ld.push(Xk)
        } else ek.push({
          from: Sk.from,
          to: Tk.to,
          Ld: [Xk]
        });
        Ck = Tk.number + 1
      }
      return ek
    }

    function Me(kk, ek, Ck) {
      if (kk.readOnly) return !1;
      let Xk = [],
        Sk = [];
      for (let Tk of re(kk)) {
        if (Ck ? Tk.to == kk.doc.length : 0 == Tk.from) continue;
        let ek = kk.doc.lineAt(Ck ? Tk.to + 1 : Tk.from - 1),
          ik = ek.length + 1;
        if (Ck) {
          Xk.push({
            from: Tk.to,
            to: ek.to
          }, {
            from: Tk.from,
            insert: ek.text + kk.lineBreak
          });
          for (let ek of Tk.Ld) Sk.push(wk.j.range(Math.min(kk.doc.length, ek.anchor + ik), Math.min(kk.doc.length, ek.head + ik)))
        } else {
          Xk.push({
            from: ek.from,
            to: Tk.from
          }, {
            from: Tk.to,
            insert: kk.lineBreak + ek.text
          });
          for (let kk of Tk.Ld) Sk.push(wk.j.range(kk.anchor - ik, kk.head - ik))
        }
      }
      return !!Xk.length && (ek(kk.update({
        changes: Xk,
        scrollIntoView: !0,
        selection: wk.j.create(Sk, kk.selection.mainIndex),
        userEvent: "move.line"
      })), !0)
    }

    function je(kk, ek, Ck) {
      if (kk.readOnly) return !1;
      let Xk = [];
      for (let Tk of re(kk)) Ck ? Xk.push({
        from: Tk.from,
        insert: kk.doc.slice(Tk.from, Tk.to) + kk.lineBreak
      }) : Xk.push({
        from: Tk.to,
        insert: kk.lineBreak + kk.doc.slice(Tk.from, Tk.to)
      });
      let Sk = kk.changes(Xk);
      return ek(kk.update({
        changes: Sk,
        selection: kk.selection.map(Sk, Ck ? 1 : -1),
        scrollIntoView: !0,
        userEvent: "input.copyline"
      })), !0
    }
    const Le = ze(!1);

    function ze(kk) {
      return ek => {
        let {
          state: Ck,
          dispatch: Xk
        } = ek;
        if (Ck.readOnly) return !1;
        let Sk = Ck.changeByRange((ek => {
          let {
            from: Xk,
            to: Sk
          } = ek, Tk = Ck.doc.lineAt(Xk), ik = !kk && Xk == Sk && function(kk, ek) {
            if (/\(\)|\[\]|\{\}/.test(kk.sliceDoc(ek - 1, ek + 1))) return {
              from: ek,
              to: ek
            };
            let Ck, Xk = (0, Gk.bb)(kk).resolveInner(ek),
              Sk = Xk.childBefore(ek),
              Tk = Xk.childAfter(ek);
            return Sk && Tk && Sk.to <= ek && Tk.from >= ek && (Ck = Sk.type.prop(Vk.h.closedBy)) && Ck.indexOf(Tk.name) > -1 && kk.doc.lineAt(Sk.to).from == kk.doc.lineAt(Tk.from).from && !/\S/.test(kk.sliceDoc(Sk.to, Tk.from)) ? {
              from: Sk.to,
              to: Tk.from
            } : null
          }(Ck, Xk);
          kk && (Xk = Sk = (Sk <= Tk.to ? Tk : Ck.doc.lineAt(Sk)).to);
          let Yk = new Gk.d(Ck, {
              simulateBreak: Xk,
              simulateDoubleBreak: !!ik
            }),
            dk = (0, Gk.K)(Yk, Xk);
          for (null == dk && (dk = (0, wk.S)(/^\s*/.exec(Ck.doc.lineAt(Xk).text)[0], Ck.tabSize)); Sk < Tk.to && /\s/.test(Tk.text[Sk - Tk.from]);) Sk++;
          ik ? ({
            from: Xk,
            to: Sk
          } = ik) : Xk > Tk.from && Xk < Tk.from + 100 && !/\S/.test(Tk.text.slice(0, Xk)) && (Xk = Tk.from);
          let uk = ["", (0, Gk.R)(Ck, dk)];
          return ik && uk.push((0, Gk.R)(Ck, Yk.lineIndent(Tk.from, -1))), {
            changes: {
              from: Xk,
              to: Sk,
              insert: wk.F.of(uk)
            },
            range: wk.j.cursor(Xk + 1 + uk[1].length)
          }
        }));
        return Xk(Ck.update(Sk, {
          scrollIntoView: !0,
          userEvent: "input"
        })), !0
      }
    }

    function he(kk, ek) {
      let Ck = -1;
      return kk.changeByRange((Xk => {
        let Sk = [];
        for (let wk = Xk.from; wk <= Xk.to;) {
          let Tk = kk.doc.lineAt(wk);
          Tk.number > Ck && (Xk.empty || Xk.to > Tk.from) && (ek(Tk, Sk, Xk), Ck = Tk.number), wk = Tk.to + 1
        }
        let Tk = kk.changes(Sk);
        return {
          changes: Sk,
          range: wk.j.range(Tk.mapPos(Xk.anchor, 1), Tk.mapPos(Xk.head, 1))
        }
      }))
    }
    const De = kk => {
        let {
          state: ek,
          dispatch: Ck
        } = kk;
        return !ek.readOnly && (Ck(ek.update(he(ek, ((kk, Ck) => {
          Ck.push({
            from: kk.from,
            insert: ek.facet(Gk.S)
          })
        })), {
          userEvent: "input.indent"
        })), !0)
      },
      Ee = kk => {
        let {
          state: ek,
          dispatch: Ck
        } = kk;
        return !ek.readOnly && (Ck(ek.update(he(ek, ((kk, Ck) => {
          let Xk = /^\s*/.exec(kk.text)[0];
          if (!Xk) return;
          let Sk = (0, wk.S)(Xk, ek.tabSize),
            Tk = 0,
            ik = (0, Gk.R)(ek, Math.max(0, Sk - (0, Gk.J)(ek)));
          for (; Tk < Xk.length && Tk < ik.length && Xk.charCodeAt(Tk) == ik.charCodeAt(Tk);) Tk++;
          Ck.push({
            from: kk.from + Tk,
            to: kk.from + Xk.length,
            insert: ik.slice(Tk)
          })
        })), {
          userEvent: "delete.dedent"
        })), !0)
      },
      se = [{
        key: "Alt-ArrowLeft",
        mac: "Ctrl-ArrowLeft",
        run: kk => Wk(kk, (ek => Fk(kk.state, ek, !mk(kk)))),
        shift: kk => Ge(kk, (ek => Fk(kk.state, ek, !mk(kk))))
      }, {
        key: "Alt-ArrowRight",
        mac: "Ctrl-ArrowRight",
        run: kk => Wk(kk, (ek => Fk(kk.state, ek, mk(kk)))),
        shift: kk => Ge(kk, (ek => Fk(kk.state, ek, mk(kk))))
      }, {
        key: "Alt-ArrowUp",
        run: kk => {
          let {
            state: ek,
            dispatch: Ck
          } = kk;
          return Me(ek, Ck, !1)
        }
      }, {
        key: "Shift-Alt-ArrowUp",
        run: kk => {
          let {
            state: ek,
            dispatch: Ck
          } = kk;
          return je(ek, Ck, !1)
        }
      }, {
        key: "Alt-ArrowDown",
        run: kk => {
          let {
            state: ek,
            dispatch: Ck
          } = kk;
          return Me(ek, Ck, !0)
        }
      }, {
        key: "Shift-Alt-ArrowDown",
        run: kk => {
          let {
            state: ek,
            dispatch: Ck
          } = kk;
          return je(ek, Ck, !0)
        }
      }, {
        key: "Mod-Alt-ArrowUp",
        run: kk => le(kk, !1)
      }, {
        key: "Mod-Alt-ArrowDown",
        run: kk => le(kk, !0)
      }, {
        key: "Escape",
        run: kk => {
          let {
            state: ek,
            dispatch: Ck
          } = kk, Xk = ek.selection, Sk = null;
          return Xk.Ld.length > 1 ? Sk = wk.j.create([Xk.main]) : Xk.main.empty || (Sk = wk.j.create([wk.j.cursor(Xk.main.head)])), !!Sk && (Ck(tk(ek, Sk)), !0)
        }
      }, {
        key: "Mod-Enter",
        run: ze(!0)
      }, {
        key: "Alt-l",
        mac: "Ctrl-l",
        run: kk => {
          let {
            state: ek,
            dispatch: Ck
          } = kk, Xk = re(ek).map((kk => {
            let {
              from: Ck,
              to: Xk
            } = kk;
            return wk.j.range(Ck, Math.min(Xk + 1, ek.doc.length))
          }));
          return Ck(ek.update({
            selection: wk.j.create(Xk),
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Mod-i",
        run: kk => {
          let {
            state: ek,
            dispatch: Ck
          } = kk, Xk = Ik(ek.selection, (kk => {
            let Ck = (0, Gk.bb)(ek),
              Xk = Ck.resolveStack(kk.from, 1);
            if (kk.empty) {
              let ek = Ck.resolveStack(kk.from, -1);
              ek.node.from >= Xk.node.from && ek.node.to <= Xk.node.to && (Xk = ek)
            }
            for (let ek = Xk; ek; ek = ek.next) {
              let {
                node: Ck
              } = ek;
              if ((Ck.from < kk.from && Ck.to >= kk.to || Ck.to > kk.to && Ck.from <= kk.from) && ek.next) return wk.j.range(Ck.to, Ck.from)
            }
            return kk
          }));
          return !Xk.eq(ek.selection) && (Ck(tk(ek, Xk)), !0)
        },
        preventDefault: !0
      }, {
        key: "Mod-[",
        run: Ee
      }, {
        key: "Mod-]",
        run: De
      }, {
        key: "Mod-Alt-\\",
        run: kk => {
          let {
            state: ek,
            dispatch: Ck
          } = kk;
          if (ek.readOnly) return !1;
          let Xk = Object.create(null),
            Sk = new Gk.d(ek, {
              overrideIndentation: kk => {
                let ek = Xk[kk];
                return null == ek ? -1 : ek
              }
            }),
            Tk = he(ek, ((kk, Ck, Tk) => {
              let wk = (0, Gk.K)(Sk, kk.from);
              if (null == wk) return;
              /\S/.test(kk.text) || (wk = 0);
              let ik = /^\s*/.exec(kk.text)[0],
                Vk = (0, Gk.R)(ek, wk);
              (ik != Vk || Tk.from < kk.from + ik.length) && (Xk[kk.from] = wk, Ck.push({
                from: kk.from,
                to: kk.from + ik.length,
                insert: Vk
              }))
            }));
          return Tk.changes.empty || Ck(ek.update(Tk, {
            userEvent: "indent"
          })), !0
        }
      }, {
        key: "Shift-Mod-k",
        run: kk => {
          if (kk.state.readOnly) return !1;
          let {
            state: ek
          } = kk, Ck = ek.changes(re(ek).map((kk => {
            let {
              from: Ck,
              to: Xk
            } = kk;
            return Ck > 0 ? Ck-- : Xk < ek.doc.length && Xk++, {
              from: Ck,
              to: Xk
            }
          }))), Xk = Ik(ek.selection, (ek => {
            let Ck;
            if (kk.lineWrapping) {
              let Xk = kk.lineBlockAt(ek.head),
                Sk = kk.coordsAtPos(ek.head, ek.assoc || 1);
              Sk && (Ck = Xk.bottom + kk.documentTop - Sk.bottom + kk.defaultLineHeight / 2)
            }
            return kk.moveVertically(ek, !0, Ck)
          })).map(Ck);
          return kk.dispatch({
            changes: Ck,
            selection: Xk,
            scrollIntoView: !0,
            userEvent: "delete.line"
          }), !0
        }
      }, {
        key: "Shift-Mod-\\",
        run: kk => {
          let {
            state: ek,
            dispatch: Ck
          } = kk;
          return ie(ek, Ck, !1)
        }
      }, {
        key: "Mod-/",
        run: kk => {
          let {
            state: ek
          } = kk, Ck = ek.doc.lineAt(ek.selection.main.from), Xk = Qk(kk.state, Ck.from);
          return Xk.line ? dk(kk) : !!Xk.block && Kk(kk)
        }
      }, {
        key: "Alt-A",
        run: uk
      }, {
        key: "Ctrl-m",
        mac: "Shift-Alt-m",
        run: kk => (kk.setTabFocusMode(), !0)
      }].concat([{
        key: "ArrowLeft",
        run: Ok,
        shift: Ye,
        preventDefault: !0
      }, {
        key: "Mod-ArrowLeft",
        mac: "Alt-ArrowLeft",
        run: kk => Nk(kk, !mk(kk)),
        shift: kk => ue(kk, !mk(kk)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowLeft",
        run: kk => Wk(kk, (ek => we(kk, ek, !mk(kk)))),
        shift: kk => Ge(kk, (ek => we(kk, ek, !mk(kk)))),
        preventDefault: !0
      }, {
        key: "ArrowRight",
        run: gk,
        shift: de,
        preventDefault: !0
      }, {
        key: "Mod-ArrowRight",
        mac: "Alt-ArrowRight",
        run: kk => Nk(kk, mk(kk)),
        shift: kk => ue(kk, mk(kk)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowRight",
        run: kk => Wk(kk, (ek => we(kk, ek, mk(kk)))),
        shift: kk => Ge(kk, (ek => we(kk, ek, mk(kk)))),
        preventDefault: !0
      }, {
        key: "ArrowUp",
        run: ee,
        shift: Qe,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowUp",
        run: Ae,
        shift: Ue
      }, {
        mac: "Ctrl-ArrowUp",
        run: oe,
        shift: xe
      }, {
        key: "ArrowDown",
        run: Ce,
        shift: Je,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowDown",
        run: ye,
        shift: Re
      }, {
        mac: "Ctrl-ArrowDown",
        run: Te,
        shift: ce
      }, {
        key: "PageUp",
        run: oe,
        shift: xe
      }, {
        key: "PageDown",
        run: Te,
        shift: ce
      }, {
        key: "Home",
        run: kk => Wk(kk, (ek => we(kk, ek, !1))),
        shift: kk => Ge(kk, (ek => we(kk, ek, !1))),
        preventDefault: !0
      }, {
        key: "Mod-Home",
        run: Ae,
        shift: Ue
      }, {
        key: "End",
        run: kk => Wk(kk, (ek => we(kk, ek, !0))),
        shift: kk => Ge(kk, (ek => we(kk, ek, !0))),
        preventDefault: !0
      }, {
        key: "Mod-End",
        run: ye,
        shift: Re
      }, {
        key: "Enter",
        run: Le,
        shift: Le
      }, {
        key: "Mod-a",
        run: kk => {
          let {
            state: ek,
            dispatch: Ck
          } = kk;
          return Ck(ek.update({
            selection: {
              anchor: 0,
              head: ek.doc.length
            },
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Backspace",
        run: Ze,
        shift: Ze,
        preventDefault: !0
      }, {
        key: "Delete",
        run: ae,
        preventDefault: !0
      }, {
        key: "Mod-Backspace",
        mac: "Alt-Backspace",
        run: be,
        preventDefault: !0
      }, {
        key: "Mod-Delete",
        mac: "Alt-Delete",
        run: kk => qe(kk, !0),
        preventDefault: !0
      }, {
        mac: "Mod-Backspace",
        run: kk => pe(kk, (ek => {
          let Ck = kk.moveToLineBoundary(ek, !1).head;
          return ek.head > Ck ? Ck : Math.max(0, ek.head - 1)
        })),
        preventDefault: !0
      }, {
        mac: "Mod-Delete",
        run: kk => pe(kk, (ek => {
          let Ck = kk.moveToLineBoundary(ek, !0).head;
          return ek.head < Ck ? Ck : Math.min(kk.state.doc.length, ek.head + 1)
        })),
        preventDefault: !0
      }].concat([{
        key: "Ctrl-b",
        run: Ok,
        shift: Ye,
        preventDefault: !0
      }, {
        key: "Ctrl-f",
        run: gk,
        shift: de
      }, {
        key: "Ctrl-p",
        run: ee,
        shift: Qe
      }, {
        key: "Ctrl-n",
        run: Ce,
        shift: Je
      }, {
        key: "Ctrl-a",
        run: kk => Wk(kk, (ek => wk.j.cursor(kk.lineBlockAt(ek.head).from, 1))),
        shift: kk => Ge(kk, (ek => wk.j.cursor(kk.lineBlockAt(ek.head).from)))
      }, {
        key: "Ctrl-e",
        run: kk => Wk(kk, (ek => wk.j.cursor(kk.lineBlockAt(ek.head).to, -1))),
        shift: kk => Ge(kk, (ek => wk.j.cursor(kk.lineBlockAt(ek.head).to)))
      }, {
        key: "Ctrl-d",
        run: ae
      }, {
        key: "Ctrl-h",
        run: Ze
      }, {
        key: "Ctrl-k",
        run: kk => pe(kk, (ek => {
          let Ck = kk.lineBlockAt(ek.head).to;
          return ek.head < Ck ? Ck : Math.min(kk.state.doc.length, ek.head + 1)
        }))
      }, {
        key: "Ctrl-Alt-h",
        run: be
      }, {
        key: "Ctrl-o",
        run: kk => {
          let {
            state: ek,
            dispatch: Ck
          } = kk;
          if (ek.readOnly) return !1;
          let Xk = ek.changeByRange((kk => ({
            changes: {
              from: kk.from,
              to: kk.to,
              insert: wk.F.of(["", ""])
            },
            range: wk.j.cursor(kk.from)
          })));
          return Ck(ek.update(Xk, {
            scrollIntoView: !0,
            userEvent: "input"
          })), !0
        }
      }, {
        key: "Ctrl-t",
        run: kk => {
          let {
            state: ek,
            dispatch: Ck
          } = kk;
          if (ek.readOnly) return !1;
          let Xk = ek.changeByRange((kk => {
            if (!kk.empty || 0 == kk.from || kk.from == ek.doc.length) return {
              range: kk
            };
            let Ck = kk.from,
              Xk = ek.doc.lineAt(Ck),
              Sk = Ck == Xk.from ? Ck - 1 : (0, wk.W)(Xk.text, Ck - Xk.from, !1) + Xk.from,
              Tk = Ck == Xk.to ? Ck + 1 : (0, wk.W)(Xk.text, Ck - Xk.from, !0) + Xk.from;
            return {
              changes: {
                from: Sk,
                to: Tk,
                insert: ek.doc.slice(Ck, Tk).append(ek.doc.slice(Sk, Ck))
              },
              range: wk.j.cursor(Tk)
            }
          }));
          return !Xk.changes.empty && (Ck(ek.update(Xk, {
            scrollIntoView: !0,
            userEvent: "move.character"
          })), !0)
        }
      }, {
        key: "Ctrl-v",
        run: Te
      }].map((kk => ({
        mac: kk.key,
        run: kk.run,
        shift: kk.shift
      }))))),
      Ie = {
        key: "Tab",
        run: De,
        shift: Ee
      };
    var te = Ck(55417),
      We = Ck(55360),
      He = Ck(55420),
      ve = function(kk) {
        void 0 === kk && (kk = {});
        var {
          crosshairCursor: ek = !1
        } = kk, Ck = [];
        !1 !== kk.closeBracketsKeymap && (Ck = Ck.concat(We.g)), !1 !== kk.defaultKeymap && (Ck = Ck.concat(se)), !1 !== kk.searchKeymap && (Ck = Ck.concat(te.j)), !1 !== kk.historyKeymap && (Ck = Ck.concat(sk)), !1 !== kk.foldKeymap && (Ck = Ck.concat(Gk.B)), !1 !== kk.completionKeymap && (Ck = Ck.concat(We.q)), !1 !== kk.lintKeymap && (Ck = Ck.concat(He.c));
        var Xk = [];
        return !1 !== kk.lineNumbers && Xk.push((0, ik.R)()), !1 !== kk.highlightActiveLineGutter && Xk.push((0, ik.H)()), !1 !== kk.highlightSpecialChars && Xk.push((0, ik.K)()), !1 !== kk.history && Xk.push(function() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return [Rk, Uk.of(kk), ik.j.domEventHandlers({
            beforeinput(kk, ek) {
              let Ck = "historyUndo" == kk.inputType ? pk : "historyRedo" == kk.inputType ? nk : null;
              return !!Ck && (kk.preventDefault(), Ck(ek))
            }
          })]
        }()), !1 !== kk.foldGutter && Xk.push((0, Gk.x)()), !1 !== kk.drawSelection && Xk.push((0, ik.w)()), !1 !== kk.dropCursor && Xk.push((0, ik.A)()), !1 !== kk.allowMultipleSelections && Xk.push(wk.n.allowMultipleSelections.of(!0)), !1 !== kk.indentOnInput && Xk.push((0, Gk.O)()), !1 !== kk.syntaxHighlighting && Xk.push((0, Gk._)(Gk.n, {
          fallback: !0
        })), !1 !== kk.bracketMatching && Xk.push((0, Gk.l)()), !1 !== kk.closeBrackets && Xk.push((0, We.k)()), !1 !== kk.autocompletion && Xk.push((0, We.e)()), !1 !== kk.rectangularSelection && Xk.push((0, ik.Z)()), !1 !== ek && Xk.push((0, ik.t)()), !1 !== kk.highlightActiveLine && Xk.push((0, ik.I)()), !1 !== kk.highlightSelectionMatches && Xk.push((0, te.g)()), kk.tabSize && "number" === typeof kk.tabSize && Xk.push(Gk.S.of(" ".repeat(kk.tabSize))), Xk.concat([ik.P.of(Ck.flat())]).filter(Boolean)
      },
      me = Ck(55404);
    const Oe = "#e5c07b",
      ge = "#e06c75",
      Ne = "#56b6c2",
      Be = "#ffffff",
      Fe = "#abb2bf",
      kC = "#7d8799",
      eC = "#61afef",
      CC = "#98c379",
      XC = "#d19a66",
      SC = "#c678dd",
      oC = "#21252b",
      TC = "#2c313a",
      wC = "#282c34",
      iC = "#353a42",
      GC = "#3E4451",
      VC = "#528bff",
      YC = ik.j.theme({
        "&": {
          color: Fe,
          backgroundColor: wC
        },
        ".cm-content": {
          caretColor: VC
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: VC
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: GC
        },
        ".cm-panels": {
          backgroundColor: oC,
          color: Fe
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
          backgroundColor: wC,
          color: kC,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: TC
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#ddd"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: iC
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: iC,
          borderBottomColor: iC
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: TC,
            color: Fe
          }
        }
      }, {
        dark: !0
      }),
      dC = Gk.c.define([{
        tag: me.j.keyword,
        color: SC
      }, {
        tag: [me.j.name, me.j.deleted, me.j.character, me.j.propertyName, me.j.macroName],
        color: ge
      }, {
        tag: [me.j.function(me.j.variableName), me.j.labelName],
        color: eC
      }, {
        tag: [me.j.color, me.j.constant(me.j.name), me.j.standard(me.j.name)],
        color: XC
      }, {
        tag: [me.j.definition(me.j.name), me.j.separator],
        color: Fe
      }, {
        tag: [me.j.typeName, me.j.className, me.j.number, me.j.changed, me.j.annotation, me.j.modifier, me.j.self, me.j.namespace],
        color: Oe
      }, {
        tag: [me.j.operator, me.j.operatorKeyword, me.j.url, me.j.escape, me.j.regexp, me.j.link, me.j.special(me.j.string)],
        color: Ne
      }, {
        tag: [me.j.meta, me.j.comment],
        color: kC
      }, {
        tag: me.j.strong,
        fontWeight: "bold"
      }, {
        tag: me.j.emphasis,
        fontStyle: "italic"
      }, {
        tag: me.j.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: me.j.link,
        color: kC,
        textDecoration: "underline"
      }, {
        tag: me.j.heading,
        fontWeight: "bold",
        color: ge
      }, {
        tag: [me.j.atom, me.j.bool, me.j.special(me.j.variableName)],
        color: XC
      }, {
        tag: [me.j.processingInstruction, me.j.string, me.j.inserted],
        color: CC
      }, {
        tag: me.j.invalid,
        color: Be
      }]),
      uC = [YC, (0, Gk._)(dC)];
    var KC = ik.j.theme({
      "&": {
        backgroundColor: "#fff"
      }
    }, {
      dark: !1
    });
    class QC {
      constructor(kk, ek) {
        this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = ek, this.timeoutMS = ek, this.callbacks.push(kk)
      }
      pd() {
        if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
          this.isTimeExhausted = !0;
          var kk = this.callbacks.slice();
          this.callbacks.length = 0, kk.forEach((kk => {
            try {
              kk()
            } catch (ek) {
              console.error("TimeoutLatch callback error:", ek)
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
    class JC {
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
            kk.pd(), kk.isDone && this.remove(kk)
          }))
        }), 1))
      }
      stop() {
        null !== this.interval && (clearInterval(this.interval), this.interval = null)
      }
    }
    var PC = null,
      xC = wk.b.define(),
      cC = [];

    function AC(kk) {
      var {
        value: ek,
        selection: Ck,
        onChange: Xk,
        onStatistics: Sk,
        onCreateEditor: Gk,
        onUpdate: Vk,
        extensions: Yk = cC,
        autoFocus: dk,
        theme: uk = "light",
        height: Kk = null,
        minHeight: Qk = null,
        maxHeight: Jk = null,
        width: Pk = null,
        minWidth: xk = null,
        maxWidth: ck = null,
        placeholder: Ak = "",
        editable: yk = !0,
        readOnly: Uk = !1,
        indentWithTab: Rk = !0,
        basicSetup: lk = !0,
        root: pk,
        initialState: nk
      } = kk, [fk, Zk] = (0, Tk.useState)(), [ak, qk] = (0, Tk.useState)(), [bk, rk] = (0, Tk.useState)(), Mk = (0, Tk.useState)((() => ({
        current: null
      })))[0], jk = (0, Tk.useState)((() => ({
        current: null
      })))[0], Lk = ik.j.theme({
        "&": {
          height: Kk,
          minHeight: Qk,
          maxHeight: Jk,
          width: Pk,
          minWidth: xk,
          maxWidth: ck
        },
        "& .cm-scroller": {
          height: "100% !important"
        }
      }), zk = ik.j.updateListener.of((kk => {
        if (kk.docChanged && "function" === typeof Xk && !kk.transactions.some((kk => kk.annotation(xC)))) {
          Mk.current ? Mk.current.reset() : (Mk.current = new QC((() => {
            if (jk.current) {
              var kk = jk.current;
              jk.current = null, kk()
            }
            Mk.current = null
          }), 200), ("undefined" === typeof window ? new JC : (PC || (PC = new JC), PC)).add(Mk.current));
          var ek = kk.state.doc.toString();
          Xk(ek, kk)
        }
        Sk && Sk((kk => ({
          line: kk.state.doc.lineAt(kk.state.selection.main.from),
          lineCount: kk.state.doc.lines,
          lineBreak: kk.state.lineBreak,
          length: kk.state.doc.length,
          readOnly: kk.state.readOnly,
          tabSize: kk.state.tabSize,
          selection: kk.state.selection,
          selectionAsSingle: kk.state.selection.asSingle().main,
          Ld: kk.state.selection.Ld,
          selectionCode: kk.state.sliceDoc(kk.state.selection.main.from, kk.state.selection.main.to),
          selections: kk.state.selection.Ld.map((ek => kk.state.sliceDoc(ek.from, ek.to))),
          selectedText: kk.state.selection.Ld.some((kk => !kk.empty))
        }))(kk))
      })), hk = function(kk) {
        void 0 === kk && (kk = {});
        var {
          indentWithTab: ek = !0,
          editable: Ck = !0,
          readOnly: Xk = !1,
          theme: Sk = "light",
          placeholder: Tk = "",
          basicSetup: Gk = !0
        } = kk, Vk = [];
        switch (ek && Vk.unshift(ik.P.of([Ie])), Gk && ("boolean" === typeof Gk ? Vk.unshift(ve()) : Vk.unshift(ve(Gk))), Tk && Vk.unshift((0, ik.X)(Tk)), Sk) {
          case "light":
            Vk.push(KC);
            break;
          case "dark":
            Vk.push(uC);
            break;
          case "none":
            break;
          default:
            Vk.push(Sk)
        }
        return !1 === Ck && Vk.push(ik.j.editable.of(!1)), Xk && Vk.push(wk.n.readOnly.of(!0)), [...Vk]
      }({
        theme: uk,
        editable: yk,
        readOnly: Uk,
        placeholder: Ak,
        indentWithTab: Rk,
        basicSetup: lk
      }), Dk = [zk, Lk, ...hk];
      return Vk && "function" === typeof Vk && Dk.push(ik.j.updateListener.of(Vk)), Dk = Dk.concat(Yk), (0, Tk.useLayoutEffect)((() => {
        if (fk && !bk) {
          var kk = {
              doc: ek,
              selection: Ck,
              extensions: Dk
            },
            Xk = nk ? wk.n.fromJSON(nk.json, kk, nk.fields) : wk.n.create(kk);
          if (rk(Xk), !ak) {
            var Sk = new ik.j({
              state: Xk,
              parent: fk,
              root: pk
            });
            qk(Sk), Gk && Gk(Sk, Xk)
          }
        }
        return () => {
          ak && (rk(void 0), qk(void 0))
        }
      }), [fk, bk]), (0, Tk.useEffect)((() => {
        kk.container && Zk(kk.container)
      }), [kk.container]), (0, Tk.useEffect)((() => () => {
        ak && (ak.destroy(), qk(void 0)), Mk.current && (Mk.current.cancel(), Mk.current = null)
      }), [ak]), (0, Tk.useEffect)((() => {
        dk && ak && ak.focus()
      }), [dk, ak]), (0, Tk.useEffect)((() => {
        ak && ak.dispatch({
          effects: wk.C.reconfigure.of(Dk)
        })
      }), [uk, Yk, Kk, Qk, Jk, Pk, xk, ck, Ak, yk, Uk, Rk, lk, Xk, Vk]), (0, Tk.useEffect)((() => {
        if (void 0 !== ek) {
          var kk = ak ? ak.state.doc.toString() : "";
          if (ak && ek !== kk) {
            var Ck = () => {
              ak && ek !== ak.state.doc.toString() && ak.dispatch({
                changes: {
                  from: 0,
                  to: ak.state.doc.toString().length,
                  insert: ek || ""
                },
                annotations: [xC.of(!0)]
              })
            };
            Mk.current && !Mk.current.isDone ? jk.current = Ck : Ck()
          }
        }
      }), [ek, ak]), {
        state: bk,
        setState: rk,
        view: ak,
        setView: qk,
        container: fk,
        setContainer: Zk
      }
    }
    var yC = Ck(1402),
      UC = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly", "root", "initialState"],
      RC = (0, Tk.forwardRef)(((kk, ek) => {
        var {
          className: Ck,
          value: wk = "",
          selection: ik,
          extensions: Gk = [],
          onChange: Vk,
          onStatistics: Yk,
          onCreateEditor: dk,
          onUpdate: uk,
          autoFocus: Kk,
          theme: Qk = "light",
          height: Jk,
          minHeight: Pk,
          maxHeight: xk,
          width: ck,
          minWidth: Ak,
          maxWidth: yk,
          basicSetup: Uk,
          placeholder: Rk,
          indentWithTab: lk,
          editable: pk,
          readOnly: nk,
          root: fk,
          initialState: Zk
        } = kk, ak = (0, Sk.d)(kk, UC), qk = (0, Tk.useRef)(null), {
          state: bk,
          view: rk,
          container: Mk,
          setContainer: jk
        } = AC({
          root: fk,
          value: wk,
          autoFocus: Kk,
          theme: Qk,
          height: Jk,
          minHeight: Pk,
          maxHeight: xk,
          width: ck,
          minWidth: Ak,
          maxWidth: yk,
          basicSetup: Uk,
          placeholder: Rk,
          indentWithTab: lk,
          editable: pk,
          readOnly: nk,
          selection: ik,
          onChange: Vk,
          onStatistics: Yk,
          onCreateEditor: dk,
          onUpdate: uk,
          extensions: Gk,
          initialState: Zk
        });
        (0, Tk.useImperativeHandle)(ek, (() => ({
          editor: qk.current,
          state: bk,
          view: rk
        })), [qk, Mk, bk, rk]);
        var Lk = (0, Tk.useCallback)((kk => {
          qk.current = kk, jk(kk)
        }), [jk]);
        if ("string" !== typeof wk) throw new Error("value must be typeof string but got " + typeof wk);
        var zk = "string" === typeof Qk ? "cm-theme-" + Qk : "cm-theme";
        return (0, yC.jsx)("div", (0, Xk.d)({
          ref: Lk,
          className: zk + (Ck ? " " + Ck : "")
        }, ak))
      }));
    RC.displayName = "CodeMirror";
    const lC = RC
  },
  55383: (kk, ek, Ck) => {
    function Xk() {
      var kk = arguments[0];
      "string" == typeof kk && (kk = document.createElement(kk));
      var ek = 1,
        Ck = arguments[1];
      if (Ck && "object" == typeof Ck && null == Ck.nodeType && !Array.isArray(Ck)) {
        for (var Xk in Ck)
          if (Object.prototype.hasOwnProperty.call(Ck, Xk)) {
            var Tk = Ck[Xk];
            "string" == typeof Tk ? kk.setAttribute(Xk, Tk) : null != Tk && (kk[Xk] = Tk)
          } ek++
      }
      for (; ek < arguments.length; ek++) Sk(kk, arguments[ek]);
      return kk
    }

    function Sk(kk, ek) {
      if ("string" == typeof ek) kk.appendChild(document.createTextNode(ek));
      else if (null == ek);
      else if (null != ek.nodeType) kk.appendChild(ek);
      else {
        if (!Array.isArray(ek)) throw new RangeError("Unsupported child node: " + ek);
        for (var Ck = 0; Ck < ek.length; Ck++) Sk(kk, ek[Ck])
      }
    }
    Ck.d(ek, {
      c: () => Xk
    })
  },
  55381: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => wk
    });
    const Xk = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
      Sk = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
      Tk = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
    class wk {
      constructor(kk, ek) {
        this.rules = [];
        let {
          finish: Ck
        } = ek || {};

        function Xk(kk) {
          return /^@/.test(kk) ? [kk] : kk.split(/,\s*/)
        }

        function Sk(kk, ek, Tk, wk) {
          let ik = [],
            Gk = /^@(\w+)\b/.exec(kk[0]),
            Vk = Gk && "keyframes" == Gk[1];
          if (Gk && null == ek) return Tk.push(kk[0] + ";");
          for (let Ck in ek) {
            let wk = ek[Ck];
            if (/&/.test(Ck)) Sk(Ck.split(/,\s*/).map((ek => kk.map((kk => ek.replace(/&/, kk))))).reduce(((kk, ek) => kk.concat(ek))), wk, Tk);
            else if (wk && "object" == typeof wk) {
              if (!Gk) throw new RangeError("The value of a property (" + Ck + ") should be a primitive value.");
              Sk(Xk(Ck), wk, ik, Vk)
            } else null != wk && ik.push(Ck.replace(/_.*/, "").replace(/[A-Z]/g, (kk => "-" + kk.toLowerCase())) + ": " + wk + ";")
          }(ik.length || Vk) && Tk.push((!Ck || Gk || wk ? kk : kk.map(Ck)).join(", ") + " {" + ik.join(" ") + "}")
        }
        for (let Tk in kk) Sk(Xk(Tk), kk[Tk], this.rules)
      }
      getRules() {
        return this.rules.join("\n")
      }
      static newName() {
        let kk = Tk[Xk] || 1;
        return Tk[Xk] = kk + 1, "\u037c" + kk.toString(36)
      }
      static mount(kk, ek, Ck) {
        let Xk = kk[Sk],
          Tk = Ck && Ck.nonce;
        Xk ? Tk && Xk.setNonce(Tk) : Xk = new Gk(kk, Tk), Xk.mount(Array.isArray(ek) ? ek : [ek], kk)
      }
    }
    let ik = new Map;
    class Gk {
      constructor(kk, ek) {
        let Ck = kk.ownerDocument || kk,
          Xk = Ck.defaultView;
        if (!kk.head && kk.adoptedStyleSheets && Xk.CSSStyleSheet) {
          let ek = ik.get(Ck);
          if (ek) return kk[Sk] = ek;
          this.sheet = new Xk.CSSStyleSheet, ik.set(Ck, this)
        } else this.styleTag = Ck.createElement("style"), ek && this.styleTag.setAttribute("nonce", ek);
        this.modules = [], kk[Sk] = this
      }
      mount(kk, ek) {
        let Ck = this.sheet,
          Xk = 0,
          Sk = 0;
        for (let Tk = 0; Tk < kk.length; Tk++) {
          let ek = kk[Tk],
            wk = this.modules.indexOf(ek);
          if (wk < Sk && wk > -1 && (this.modules.splice(wk, 1), Sk--, wk = -1), -1 == wk) {
            if (this.modules.splice(Sk++, 0, ek), Ck)
              for (let kk = 0; kk < ek.rules.length; kk++) Ck.insertRule(ek.rules[kk], Xk++)
          } else {
            for (; Sk < wk;) Xk += this.modules[Sk++].rules.length;
            Xk += ek.rules.length, Sk++
          }
        }
        if (Ck) ek.adoptedStyleSheets.indexOf(this.sheet) < 0 && (ek.adoptedStyleSheets = [this.sheet, ...ek.adoptedStyleSheets]);
        else {
          let kk = "";
          for (let ek = 0; ek < this.modules.length; ek++) kk += this.modules[ek].getRules() + "\n";
          this.styleTag.textContent = kk;
          let Ck = ek.head || ek;
          this.styleTag.parentNode != Ck && Ck.insertBefore(this.styleTag, Ck.firstChild)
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